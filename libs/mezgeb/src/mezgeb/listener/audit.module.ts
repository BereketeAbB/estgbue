import { Logger, Module } from '@nestjs/common';
import { AuditLogController } from './controllers/audit-log.controller';
import { AuditLogService } from './services/audit-log.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuditLogCommandController } from './controllers/audit-log-command.controller';
import { AuditLogCommandService } from './services/audit-log-command.service';
import { AuditLog } from './entities/audit-log.entity';
import { AuditLogCommand } from './entities/audit-log-command.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([AuditLog, AuditLogCommand]),
  ],
  controllers: [
    AuditLogController,
    AuditLogCommandController,
  ],
  providers: [AuditLogService, AuditLogCommandService,],
})
export class AuditListenerModule {
  constructor() {
    Logger.log('Audit Listener Module initialized');
  }
}
