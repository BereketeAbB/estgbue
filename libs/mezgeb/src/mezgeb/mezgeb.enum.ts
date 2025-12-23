export enum EAuditLogRequestMethod {
  GET = 'GET',
  POST = 'POST',
  PUT = 'PUT',
  DELETE = 'DELETE',
  PATCH = 'PATCH',
  EVENT = 'EVENT',
}

export const ClientLoggerInterceptor = 'AUDIT_LOGGER_RMQ_CLIENT';
export const AuditLoggerRMQQueue = 'audit';
export const AuditLoggerRMQTopic = 'audit-log-topic';
export const AuditDeadLetterExchange = 'dead_letter_exchange';
export const DeadAuditRoutingKey = 'audit.dead';

export const RegisterRequestAudit = 'register-request-audit';
export const CommitRequestAudit = 'commit-request-audit';
export const RollbackRequestAudit = 'rollback-request-audit';
export const RecordInsertion = 'record-insertion';
export const RecordUpdate = 'record-update';
export const RecordDeletion = 'record-delete';
