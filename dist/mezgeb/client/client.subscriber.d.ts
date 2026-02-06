import { ClientProxy } from '@nestjs/microservices';
import { DataSource, EntitySubscriberInterface, InsertEvent, RemoveEvent, UpdateEvent } from 'typeorm';
export declare class ClientSubscriber implements EntitySubscriberInterface {
    private readonly dataSource;
    private readonly rmsRMQClient;
    constructor(dataSource: DataSource, rmsRMQClient: ClientProxy);
    afterInsert(event: InsertEvent<any>): Promise<any> | void;
    afterUpdate(event: UpdateEvent<any>): Promise<any> | void;
    afterRemove(event: RemoveEvent<any>): Promise<any> | void;
}
//# sourceMappingURL=client.subscriber.d.ts.map