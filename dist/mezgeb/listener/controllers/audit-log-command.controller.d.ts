import { AuditLogCommandService } from '../services/audit-log-command.service';
import { ChangeEventDTO, CreateEventDTO } from '../../mezgeb.dto';
export declare class AuditLogCommandController {
    private readonly auditLogService;
    constructor(auditLogService: AuditLogCommandService);
    handleAuditLog(data: CreateEventDTO): Promise<void>;
    handleApproveTransaction(payload: ChangeEventDTO): Promise<void>;
    handleRollbackTransaction(payload: ChangeEventDTO): Promise<void>;
    getAuditLogs(entityId: string, application: string, skip: number, take: number): Promise<{
        count: number;
        items: import("../entities/audit-log-command.entity").AuditLogCommand[];
    }>;
}
//# sourceMappingURL=audit-log-command.controller.d.ts.map