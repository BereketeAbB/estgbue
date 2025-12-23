import { Transport } from '@nestjs/microservices';
import { AuditDeadLetterExchange, ClientLoggerInterceptor, AuditLoggerRMQQueue, DeadAuditRoutingKey } from '../mezgeb.enum';


export const auditLoggerConfig: any = {
  name: ClientLoggerInterceptor,
  transport: Transport.RMQ,
  options: {
    urls: [process.env.RMQ_URL],
    queue: AuditLoggerRMQQueue,
    prefetchCount: 1,
    noAck: false,
    isGlobalPrefetchCount: true,
    socketOptions: {
      frameMax: 16384,
      heartbeat: 60,
    },
    queueOptions: {
      durable: true,
      deadLetterExchange: AuditDeadLetterExchange,
      deadLetterRoutingKey: DeadAuditRoutingKey,
    },
  },
};
