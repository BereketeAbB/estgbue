export type TActivityAudit = {
    eventTimestamp: Date;
    eventType: string;
    objectType: string;
    objectId: string;
    payload: Record<string, any>;
    metadata?: Record<string, any>;
    user?: Record<string, any>;
    organization?: Record<string, any>;
};
export declare const ActivityAuditRmqClient = "Activity_Audit_Rmq_Client";
export declare const ActivityAuditRmqQueue = "activity-audit";
export declare const ActivityAuditRmqPattern = "create-activity-audit";
export declare const ActivityAuditDeadLetterExchange = "dead_letter_exchange";
export declare const ActivityAuditActivityAuditDeadLetterExchangeKey = "activity-audit.dead";
export declare const ActivityAuditKey = "activityAudit";
//# sourceMappingURL=activity-audit.type.d.ts.map