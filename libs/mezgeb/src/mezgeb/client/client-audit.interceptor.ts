import {
  CallHandler,
  ExecutionContext,
  Inject,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { catchError, finalize, map, Observable } from 'rxjs';
import { ClientProxy } from '@nestjs/microservices';
import { DataSource } from 'typeorm';
import { randomUUID } from 'crypto';
import { AUDIT_RMQ_EVENT } from './event-audit.decorator';
import { IGNORE_AUDIT_LOGGER } from './ignore-logger.decorator';
import { ApproveTransactionPayload, CreateAuditLogDto } from '../mezgeb.dto';
import { AuditDatasource, ClientLoggerInterceptorKey, CommitRequestAudit, EAuditLogRequestMethod, RegisterRequestAudit, RollbackRequestAudit } from '../mezgeb.enum';
import { InjectDataSource } from '@nestjs/typeorm';

@Injectable()
export class ClientLoggerInterceptor implements NestInterceptor {
  constructor(
    private reflector: Reflector,
    // @InjectDataSource()
    private readonly connection: DataSource,
    @Inject(ClientLoggerInterceptorKey)
    private readonly rmsRMQClient: ClientProxy,
  ) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const auditRmqEvent = this.reflector.getAllAndOverride<boolean>(
      AUDIT_RMQ_EVENT,
      [context.getHandler(), context.getClass()],
    );

    const isAuditIgnored = this.reflector.getAllAndOverride<boolean>(
      IGNORE_AUDIT_LOGGER,
      [context.getHandler(), context.getClass()],
    );

    if (isAuditIgnored) return next.handle();

    if (
      !auditRmqEvent &&
      context.switchToHttp().getRequest().method == EAuditLogRequestMethod.GET
    )
      return next.handle();

      const ds: any = this.connection;
    const requestId: string = (ds.requestId = randomUUID());
    const startTime = Date.now();

    if (auditRmqEvent)
      this.handleEventAuditInitiation(context, next, requestId);
    else this.handleRequestAuditInitiation(context, next, requestId);

    return next.handle().pipe(
      map((resp) => {
        const { statusCode } = context.switchToHttp().getResponse();
        this.handleTransaction('Commit', statusCode, requestId, startTime);
        return resp;
      }),
      catchError((error) => {
        const statusCode = error.status ?? error.code;
        this.handleTransaction(
          'Rollback',
          statusCode,
          requestId,
          startTime,
          error?.message,
        );
        throw error;
      }),
      finalize(() => {
        const ds: any = this.connection;
        ds.user = null;
        ds.requestId = null;
      }),
    );
  }

  private handleRequestAuditInitiation(
    context: ExecutionContext,
    next: CallHandler,
    requestId: string,
  ) {
    const req = context.switchToHttp().getRequest();

    const { ip, ips, method, originalUrl, headers, body, params, auditUser, user } = req;

    const ds: any = this.connection;
    const userPayload = (ds.user = {
      id: auditUser?.id ?? user?.id,
      name: `${auditUser?.firstName ?? user?.firstName}  ${auditUser?.lastName ?? user?.lastName}`,
      organizationId: auditUser?.organization?.id ?? user?.organization?.id,
      organizationName: auditUser?.organization?.name ?? user?.organization?.name,
      ...(auditUser ?? user),
    });

    const log: CreateAuditLogDto = {
      id: requestId,
      requestMethod: method,
      application: process.env.APPLICATION_NAME! ?? process.env.APP_NAME! ?? 'DEFAULT',
      module: originalUrl.split('/')[2] ?? 'DEFAULT',
      requestBody: originalUrl.includes('/auth') ? {} : body,
      requestHeader: this.mapHeaders(headers),
      statusCode: 201,
      ipAddress: ips?.length ? ips[0] : ip,
      executionTime: 0,
      user: userPayload,
    };

    this.rmsRMQClient.emit(RegisterRequestAudit, log);
  }

  private handleEventAuditInitiation(
    context: any,
    next: CallHandler,
    requestId: string,
  ) {
    const eventPayload = context.getArgs()[0];
    const eventPattern = context.getArgs()[1].args[2];

    const ds: any = this.connection;
    const userPayload = (ds.user = {});

    const log: CreateAuditLogDto = {
      id: requestId,
      requestMethod: EAuditLogRequestMethod.EVENT,
      application: process.env.APPLICATION_NAME! ?? process.env.APP_NAME! ?? 'DEFAULT',
      module: eventPattern ?? 'DEFAULT',
      requestBody: eventPayload,
      requestHeader: {},
      statusCode: 201,
      ipAddress: '-',
      executionTime: 0,
      user: userPayload,
    };

    this.rmsRMQClient.emit(RegisterRequestAudit, log);
  }

  private handleTransaction(
    type: 'Commit' | 'Rollback',
    statusCode: number,
    requestId: string,
    startTime: number,
    remark?: string,
  ) {
    const executionTime = Date.now() - startTime;

    const approvePayload: ApproveTransactionPayload = {
      requestId,
      executionTime,
      statusCode,
      remark,
    };

    this.rmsRMQClient.emit(
      type == 'Commit' ? CommitRequestAudit : RollbackRequestAudit,
      approvePayload,
    );
  }

  private mapHeaders(headers: any) {
    return {
      ...headers,
      authorization: headers?.authorization ? 'Bearer [REDACTED]' : undefined,
      cookie: headers?.cookie ? this.mapCookies(headers.cookie) : undefined,
    };
  }

  private mapCookies(cookie: string): string[] {
    return cookie.split(';').reduce((acc: string[], c: string) => {
      const [key] = c.split('=').map((part) => part.trim());
      acc.push(key);
      return acc;
    }, []);
  }
}
