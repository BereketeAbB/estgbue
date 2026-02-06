import { ActivityAuditService } from '../services/activity-audit.service';
export declare class ActivityAuditController {
    private readonly auditLogService;
    constructor(auditLogService: ActivityAuditService);
    handleActivityAuditLog(data: any): Promise<void>;
    getActivityAuditLog(id?: string): Promise<any>;
    getLatestActivityAuditLog(objectId?: string): Promise<any>;
    getActivityAuditLogHistory(objectId: string, q?: string): Promise<any>;
}
//# sourceMappingURL=activity-audit.controller.d.ts.map