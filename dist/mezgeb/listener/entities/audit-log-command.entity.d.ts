import { AuditLog } from './audit-log.entity';
export declare class AuditLogCommand {
    id?: string;
    createdAt: Date;
    deletedAt?: Date;
    entity: any;
    entityId: string;
    entityName: string;
    payload?: {
        name?: string;
        id: string;
        description?: string;
    };
    changes?: {
        field: string;
        from: any;
        to: any;
    }[] | null;
    queryMethod: 'INSERT' | 'UPDATE' | 'DELETE' | 'INSERT_CHILD' | 'DELETE_CHILD';
    query?: string;
    parameters?: any[];
    status: 'Draft' | 'Commit' | 'Rollback';
    parentId?: string;
    parent?: AuditLogCommand;
    auditLogId?: string;
    auditLog?: AuditLog;
}
//# sourceMappingURL=audit-log-command.entity.d.ts.map