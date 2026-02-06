import { Repository } from 'typeorm';
import { ActivityAudit } from 'src/entities/activity-audit.entity';
import { TActivityAudit } from '../dtos/activity-audit.type';
import { CollectionQuery } from 'megp-shared-be';
export declare class ActivityAuditService {
    private auditLogRepository;
    constructor(auditLogRepository: Repository<ActivityAudit>);
    createAuditLog(data: TActivityAudit): Promise<void>;
    getActivityAudit(id: string): Promise<any>;
    getLatestActivityAuditLog(objectId: string): Promise<any>;
    getActivityAuditLogHistory(objectId: string, query: CollectionQuery): Promise<any>;
}
//# sourceMappingURL=activity-audit.service.d.ts.map