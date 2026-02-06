import { EAuditLogRequestMethod } from "./mezgeb.enum";
export declare class CreateAuditLogDto {
    requestMethod: EAuditLogRequestMethod;
    id?: string;
    application: string;
    module: string;
    requestBody: any;
    requestHeader: any;
    statusCode: number;
    ipAddress: string;
    executionTime?: number;
    user: any;
}
export declare class UpdateEventDTO {
    entityId?: string;
    entityName: string;
    user: any;
    requestId: string;
    whereParams?: Record<string, any>;
    setParams: Record<string, any>;
    createdAt: Date;
}
export declare class CreateEventDTO {
    entity: any;
    entityId?: string;
    entityName: string;
    user: any;
    requestId: string;
    createdAt?: Date;
    query?: string;
    parameters?: any[];
}
export declare class ChangeEventDTO {
    entityName: string;
    entityId?: string;
    user: any;
    requestId: string;
    createdAt?: Date;
    before?: any;
    after?: any;
}
export declare class EmitQueryDTO {
    createdAt: Date;
    query: string;
    parameters: any[];
    requestId: string;
    user?: any;
}
export declare class AuditChildDto {
    entity: any;
    entityId: string;
    entityName: string;
    auditLogId: string;
    queryMethod: 'INSERT_CHILD' | 'DELETE_CHILD';
    payload?: {
        name?: string;
        description?: string;
        id: string;
    };
}
export declare class ApproveTransactionPayload {
    requestId: string;
    executionTime: number;
    statusCode: number;
    remark?: string;
}
//# sourceMappingURL=mezgeb.dto.d.ts.map