export declare enum EAuditLogRequestMethod {
    GET = "GET",
    POST = "POST",
    PUT = "PUT",
    DELETE = "DELETE",
    PATCH = "PATCH",
    EVENT = "EVENT"
}
export declare const AuditDatasource = "AUDIT_DATASOURCE";
export declare const ClientLoggerInterceptorKey = "AUDIT_LOGGER_RMQ_CLIENT";
export declare const AuditLoggerRMQQueue = "audit";
export declare const AuditLoggerRMQTopic = "audit-log-topic";
export declare const AuditDeadLetterExchange = "dead_letter_exchange";
export declare const DeadAuditRoutingKey = "audit.dead";
export declare const RegisterRequestAudit = "register-request-audit";
export declare const CommitRequestAudit = "commit-request-audit";
export declare const RollbackRequestAudit = "rollback-request-audit";
export declare const RecordInsertion = "record-insertion";
export declare const RecordUpdate = "record-update";
export declare const RecordDeletion = "record-delete";
export declare const AuditTableName: string;
export declare const AuditCommandTableName: string;
export declare const AuditTableSchema: string;
export declare const AuditDatabaseName: string;
//# sourceMappingURL=mezgeb.enum.d.ts.map