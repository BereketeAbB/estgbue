import { CallHandler, ExecutionContext, NestInterceptor } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';
import { ClientProxy } from '@nestjs/microservices';
import { DataSource } from 'typeorm';
export declare class ClientLoggerInterceptor implements NestInterceptor {
    private reflector;
    private readonly connection;
    private readonly rmsRMQClient;
    constructor(reflector: Reflector, connection: DataSource, rmsRMQClient: ClientProxy);
    intercept(context: ExecutionContext, next: CallHandler): Observable<any>;
    private handleRequestAuditInitiation;
    private handleEventAuditInitiation;
    private handleTransaction;
    private mapHeaders;
    private mapCookies;
}
//# sourceMappingURL=client-audit.interceptor.d.ts.map