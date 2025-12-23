import { Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import {
  AfterQueryEvent,
  DataSource,
  EntitySubscriberInterface,
  EventSubscriber,
  InsertEvent,
} from 'typeorm';
import { CreateEventDTO, EmitQueryDTO } from '../mezgeb.dto';
import { ClientLoggerInterceptor, RecordDeletion, RecordInsertion, RecordUpdate } from '../mezgeb.enum';


@EventSubscriber()
export class ClientSubscriber implements EntitySubscriberInterface {
  constructor(
    private readonly dataSource: DataSource,
    @Inject(ClientLoggerInterceptor)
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

  afterQuery(event: AfterQueryEvent<any>): Promise<any> | void {
    if (
      !event.success ||
      !(event.query.startsWith('DELETE') || event.query.startsWith('UPDATE'))
    ) {
      return;
    }

    const ds: any = this.dataSource;
    const payload: EmitQueryDTO = {
      createdAt: new Date(),
      query: event.query,
      requestId: ds.requestId,
      parameters: event.parameters,
      user: ds.user,
    };

    this.rmsRMQClient.emit(
      event.query.startsWith('DELETE') ? RecordDeletion : RecordUpdate,
      payload,
    );
  }
}
