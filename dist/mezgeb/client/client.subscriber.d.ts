import { ClientProxy } from '@nestjs/microservices';
import { AfterQueryEvent, DataSource, EntitySubscriberInterface, InsertEvent } from 'typeorm';
export declare class ClientSubscriber implements EntitySubscriberInterface {
    private readonly dataSource;
    private readonly rmsRMQClient;
    constructor(dataSource: DataSource, rmsRMQClient: ClientProxy);
    afterInsert(event: InsertEvent<any>): Promise<any> | void;
    afterQuery(event: AfterQueryEvent<any>): Promise<any> | void;
}
//# sourceMappingURL=client.subscriber.d.ts.map