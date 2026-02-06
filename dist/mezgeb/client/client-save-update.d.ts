import { Repository, FindOptionsWhere, ObjectLiteral } from "typeorm";
export declare const safeSave: <T extends ObjectLiteral>(repo: Repository<T>, conditions: FindOptionsWhere<T>, patch: Partial<T>) => Promise<T | undefined>;
export declare const safeRemove: <T extends ObjectLiteral>(repo: Repository<T>, conditions: FindOptionsWhere<T>) => Promise<T | undefined>;
//# sourceMappingURL=client-save-update.d.ts.map