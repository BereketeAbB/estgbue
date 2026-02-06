import { Repository } from 'typeorm';
import { AuditLog } from '../entities/audit-log.entity';
import { AuditLogCommand } from '../entities/audit-log-command.entity';
import { CreateAuditLogDto, ApproveTransactionPayload } from '../../mezgeb.dto';
export declare class AuditLogService {
    private auditLogRepository;
    private auditLogCommandRepository;
    constructor(auditLogRepository: Repository<AuditLog>, auditLogCommandRepository: Repository<AuditLogCommand>);
    createAuditLog(data: CreateAuditLogDto): Promise<void>;
    commitTransaction(payload: ApproveTransactionPayload): Promise<void>;
    rollbackTransaction(payload: ApproveTransactionPayload): Promise<void>;
}
//# sourceMappingURL=audit-log.service.d.ts.map