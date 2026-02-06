import { Transport } from '@nestjs/microservices';
import { AuditDeadLetterExchange, ClientLoggerInterceptorKey, AuditLoggerRMQQueue, DeadAuditRoutingKey } from '../mezgeb.enum';


export const auditLoggerConfig: any = {
  name: ClientLoggerInterceptorKey,
  transport: Transport.RMQ,
  options: {
    urls: [process.env.RMQ_URL ?? process.env.RABBITMQ_URL ?? 'amqp://guest:guest@localhost:5672/'],
    queue: AuditLoggerRMQQueue,
    prefetchCount: 1,
    noAck: true,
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
