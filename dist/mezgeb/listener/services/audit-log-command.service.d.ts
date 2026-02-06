import { Repository } from 'typeorm';
import { AuditLog } from '../entities/audit-log.entity';
import { AuditLogCommand } from '../entities/audit-log-command.entity';
import { ChangeEventDTO, CreateEventDTO } from '../../mezgeb.dto';
export declare class AuditLogCommandService {
    private auditLogRepository;
    private auditLogCommandRepository;
    constructor(auditLogRepository: Repository<AuditLog>, auditLogCommandRepository: Repository<AuditLogCommand>);
    create(itemData: CreateEventDTO): Promise<void>;
    update(itemData: ChangeEventDTO): Promise<void>;
    delete(itemData: ChangeEventDTO): Promise<void>;
    auditParents(entity: any, method: 'INSERT_CHILD' | 'DELETE_CHILD', childEntityName: string, auditLogId: string): Promise<void>;
    private changeCamelToSnakeCase;
    pluralizeAndChangeCase(word: string): string;
    getAuditLogs(entityId: string, application: string, paginate?: {
        skip?: number;
        take?: number;
    }): Promise<{
        count: number;
        items: AuditLogCommand[];
    }>;
    private getAuditItemById;
    private parseInput;
}
//# sourceMappingURL=audit-log-command.service.d.ts.map