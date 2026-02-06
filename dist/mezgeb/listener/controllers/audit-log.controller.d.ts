import { AuditLogService } from '../services/audit-log.service';
export declare class AuditLogController {
    private readonly auditLogService;
    constructor(auditLogService: AuditLogService);
    handleAuditLog(data: any): Promise<void>;
    handleApproveTransaction(payload: any): Promise<void>;
    handleRollbackTransaction(payload: any): Promise<void>;
}
//# sourceMappingURL=audit-log.controller.d.ts.map