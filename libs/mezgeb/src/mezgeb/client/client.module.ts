import { Module } from '@nestjs/common';
import { APP_INTERCEPTOR } from '@nestjs/core';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { auditLoggerConfig } from './client.logger.config';
import { ClientLoggerInterceptor } from './client-audit.interceptor';
import { ClientSubscriber } from './client.subscriber';

@Module({
  imports: [ClientsModule.register([auditLoggerConfig])],
  providers: [
    {
      provide: APP_INTERCEPTOR,
      useClass: ClientLoggerInterceptor,
    },
    ClientSubscriber,
  ],
})
export class AuditClientModule {}
