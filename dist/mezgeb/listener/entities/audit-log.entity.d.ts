import { AuditLogCommand } from './audit-log-command.entity';
import { EAuditLogRequestMethod } from '../../mezgeb.enum';
export declare class AuditLog {
    id?: string;
    createdAt: Date;
    updatedAt: Date;
    requestMethod: EAuditLogRequestMethod;
    application: string;
    module: string;
    requestBody: any;
    requestHeader: any;
    statusCode: number;
    ipAddress: string;
    executionTime?: number;
    status: 'Draft' | 'Commit' | 'Rollback';
    user: any;
    commands?: AuditLogCommand[];
}
//# sourceMappingURL=audit-log.entity.d.ts.map