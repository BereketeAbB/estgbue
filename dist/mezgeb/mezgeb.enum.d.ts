export declare enum EAuditLogRequestMethod {
    GET = "GET",
    POST = "POST",
    PUT = "PUT",
    DELETE = "DELETE",
    PATCH = "PATCH",
    EVENT = "EVENT"
}
export declare const ClientLoggerInterceptor = "AUDIT_LOGGER_RMQ_CLIENT";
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
//# sourceMappingURL=mezgeb.enum.d.ts.map