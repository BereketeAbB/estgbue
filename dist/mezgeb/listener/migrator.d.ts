import { QueryRunner } from "typeorm";
export declare class AuditLogMigrator {
    private schema;
    private auditLogCommandsTable;
    private auditLogsTable;
    up(queryRunner: QueryRunner): Promise<void>;
    down(queryRunner: QueryRunner): Promise<void>;
}
//# sourceMappingURL=migrator.d.ts.map