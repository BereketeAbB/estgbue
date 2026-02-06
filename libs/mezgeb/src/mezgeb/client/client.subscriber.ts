import { Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import {
  DataSource,
  EntitySubscriberInterface,
  EventSubscriber,
  InsertEvent,
  RemoveEvent,
  UpdateEvent,
} from 'typeorm';
import { ChangeEventDTO, CreateEventDTO } from '../mezgeb.dto';
import { AuditDatasource, ClientLoggerInterceptorKey, RecordDeletion, RecordInsertion, RecordUpdate } from '../mezgeb.enum';


@EventSubscriber()
export class ClientSubscriber implements EntitySubscriberInterface {
  constructor(
    @Inject(AuditDatasource)
    private readonly dataSource: DataSource,
    @Inject(ClientLoggerInterceptorKey)
    private readonly rmsRMQClient: ClientProxy,
  ) {
    dataSource.subscribers.push(this);
  }

  afterInsert(event: InsertEvent<any>): Promise<any> | void {
    const ds: any = this.dataSource;
    const payload: CreateEventDTO = {
      user: ds.user,
      entityName: event.metadata.tableName,
      entityId: event.entity.id,
      entity: event.entity,
      requestId: ds.requestId,
      query: 'INSERT',
      createdAt: new Date(),
    };
    this.rmsRMQClient.emit(RecordInsertion, payload);
  }

  afterUpdate(event: UpdateEvent<any>): Promise<any> | void {
    if (!event.databaseEntity || !event.entity) return;

    const ds: any = this.dataSource;
    const payload: ChangeEventDTO = {
      user: ds.user,
      entityName: event.metadata.tableName,
      entityId: (event.entity as any)?.id ?? (event.databaseEntity as any)?.id,
      requestId: ds.requestId,
      createdAt: new Date(),
      before: event.databaseEntity,
      after: event.entity,
    };

    this.rmsRMQClient.emit(RecordUpdate, payload);
  }

  afterRemove(event: RemoveEvent<any>): Promise<any> | void {
    const before = event.databaseEntity ?? event.entity;
    if (!before) return;

    const ds: any = this.dataSource;
    const payload: ChangeEventDTO = {
      user: ds.user,
      entityName: event.metadata.tableName,
      entityId: (before as any)?.id,
      requestId: ds.requestId,
      createdAt: new Date(),
      before,
      after: null,
    };

    this.rmsRMQClient.emit(RecordDeletion, payload);
  }
}
