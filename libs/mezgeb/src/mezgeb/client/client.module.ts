import { Logger, Module } from '@nestjs/common';
import { APP_INTERCEPTOR, Reflector } from '@nestjs/core';
import { ClientsModule } from '@nestjs/microservices';
import { TypeOrmModule, getDataSourceToken } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { AuditDatasource } from '../mezgeb.enum';
import { ClientLoggerInterceptor } from './client-audit.interceptor';
import { auditLoggerConfig } from './client.logger.config';
import { ClientSubscriber } from './client.subscriber';

@Module({
  imports: [
    ClientsModule.register([auditLoggerConfig]),
    TypeOrmModule.forFeature([]), // 👈 required even if no entities

  ],
  providers: [
    Reflector,
    {
      provide: APP_INTERCEPTOR,
      useClass: ClientLoggerInterceptor,
    },
    {
      provide: AuditDatasource,

      useFactory: (dataSource: DataSource) => dataSource,
      inject: [getDataSourceToken()],
    },
    ClientSubscriber,
  ],
})
export class AuditClientModule {
  constructor() {
    Logger.log('Audit Client Module initialized');
  }
 }
