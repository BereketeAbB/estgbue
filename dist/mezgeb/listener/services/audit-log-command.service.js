"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuditLogCommandService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const audit_log_entity_1 = require("../entities/audit-log.entity");
const audit_log_command_entity_1 = require("../entities/audit-log-command.entity");
let AuditLogCommandService = class AuditLogCommandService {
    constructor(auditLogRepository, auditLogCommandRepository) {
        this.auditLogRepository = auditLogRepository;
        this.auditLogCommandRepository = auditLogCommandRepository;
    }
    create(itemData) {
        return __awaiter(this, void 0, void 0, function* () {
            const auditItem = this.auditLogCommandRepository.create(Object.assign(Object.assign({}, itemData), { auditLogId: itemData.requestId, queryMethod: 'INSERT' }));
            common_1.Logger.log(`Creating insert audit log command for ${itemData.entityName} with ID ${itemData.entityId}`);
            yield this.auditLogCommandRepository.insert(auditItem);
            yield this.auditParents(itemData.entity, 'INSERT_CHILD', itemData.entityName, itemData.requestId);
        });
    }
    update(itemData) {
        return __awaiter(this, void 0, void 0, function* () {
            var _a, _b, _c, _d;
            const before = (_a = itemData.before) !== null && _a !== void 0 ? _a : {};
            const after = (_b = itemData.after) !== null && _b !== void 0 ? _b : {};
            const entityId = (_d = (_c = itemData.entityId) !== null && _c !== void 0 ? _c : before === null || before === void 0 ? void 0 : before.id) !== null && _d !== void 0 ? _d : after === null || after === void 0 ? void 0 : after.id;
            common_1.Logger.log({ entityId, before, after });
            if (!entityId || !itemData.entityName)
                return;
            const auditItem = yield this.getAuditItemById(itemData.entityName, entityId);
            if (!auditItem)
                return;
            const changes = [];
            const keys = new Set([
                ...Object.keys(before || {}),
                ...Object.keys(after || {}),
            ]);
            for (const key of keys) {
                if (key === 'updatedAt' || key === 'amharicUpdatedAt')
                    continue;
                const fromValue = before === null || before === void 0 ? void 0 : before[key];
                const toValue = after === null || after === void 0 ? void 0 : after[key];
                if (fromValue == toValue)
                    continue;
                if (fromValue == '' && toValue == undefined)
                    continue;
                if (fromValue == undefined && toValue == '')
                    continue;
                changes.push({
                    field: key,
                    from: this.parseInput(fromValue),
                    to: this.parseInput(toValue),
                });
            }
            if (changes.length === 0)
                return;
            const newAuditItem = this.auditLogCommandRepository.create(Object.assign(Object.assign({}, auditItem), { entity: after, entityId, auditLogId: itemData.requestId, parentId: auditItem.id, id: undefined, createdAt: new Date(), queryMethod: 'UPDATE', changes }));
            console.log({ changes });
            common_1.Logger.log(`Creating update audit log command for ${itemData.entityName} with ID ${entityId} from ${itemData.before} to ${itemData.after}`);
            yield this.auditLogCommandRepository.insert(newAuditItem);
        });
    }
    delete(itemData) {
        return __awaiter(this, void 0, void 0, function* () {
            var _a, _b;
            const before = (_a = itemData.before) !== null && _a !== void 0 ? _a : {};
            const entityId = (_b = itemData.entityId) !== null && _b !== void 0 ? _b : before === null || before === void 0 ? void 0 : before.id;
            common_1.Logger.log(`Creating delete audit log command for ${itemData.entityName} with ID ${entityId}`);
            if (!entityId || !itemData.entityName)
                return;
            const auditItem = yield this.getAuditItemById(itemData.entityName, entityId);
            if (!auditItem)
                return;
            const newAuditItem = this.auditLogCommandRepository.create(Object.assign(Object.assign({}, auditItem), { entity: before, entityId, auditLogId: itemData.requestId, parentId: auditItem.id, id: undefined, createdAt: new Date(), queryMethod: 'DELETE' }));
            yield this.auditLogCommandRepository.insert(newAuditItem);
            yield this.auditParents(auditItem.entity, 'DELETE_CHILD', itemData.entityName, itemData.requestId);
        });
    }
    auditParents(entity, method, childEntityName, auditLogId) {
        return __awaiter(this, void 0, void 0, function* () {
            const parents = Object.entries(entity)
                .filter(([key, value]) => key.endsWith('Id'))
                .map(([key, value]) => ({ key, parentId: value }));
            const parentAudits = [];
            const payload = {
                id: entity.id,
                name: entity === null || entity === void 0 ? void 0 : entity.name,
                description: entity === null || entity === void 0 ? void 0 : entity.description,
                objectType: entity === null || entity === void 0 ? void 0 : entity.objectType,
                type: entity === null || entity === void 0 ? void 0 : entity.type,
                title: entity === null || entity === void 0 ? void 0 : entity.title,
                entity: childEntityName,
            };
            for (const parent of parents) {
                const entityName = this.changeCamelToSnakeCase(parent.key.replace('Id', ''));
                if (entityName === 'tenant')
                    continue;
                parentAudits.push({
                    entityId: parent.parentId,
                    entity: {},
                    entityName: this.pluralizeAndChangeCase(entityName),
                    queryMethod: method,
                    auditLogId,
                    payload,
                });
            }
            if (!parentAudits.length)
                return;
            const auditItems = this.auditLogCommandRepository.create(parentAudits);
            yield this.auditLogCommandRepository.insert(auditItems);
        });
    }
    changeCamelToSnakeCase(str) {
        return str.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);
    }
    pluralizeAndChangeCase(word) {
        if (!word)
            return '';
        word = this.changeCamelToSnakeCase(word);
        word = word.replace(/rfx/g, 'rfq');
        if (word.match(/[^aeiou]y$/i)) {
            return word.replace(/y$/, 'ies');
        }
        if (word.match(/(s|x|z|ch|sh)$/i)) {
            return word + 'es';
        }
        if (word.match(/(f|fe)$/i)) {
            return word.replace(/(f|fe)$/, 'ves');
        }
        return word + 's';
    }
    getAuditLogs(entityId_1, application_1) {
        return __awaiter(this, arguments, void 0, function* (entityId, application, paginate = {}) {
            var _a, _b;
            const dataQuery = this.auditLogCommandRepository.createQueryBuilder('audit_log_commands');
            dataQuery
                .leftJoinAndSelect('audit_log_commands.auditLog', 'auditLog')
                .andWhere('(audit_log_commands.auditLogId IS NULL OR auditLog.application = :application)', { application })
                // .andWhere(
                //   `(audit_log_commands.auditLogId IS NULL OR ("auditLog"."user"->>'organizationId')::uuid = :organizationId)`,
                //   { organizationId: user.organization.id },
                // )
                .andWhere('(audit_log_commands.auditLogId IS NULL OR auditLog.status = :status)', { status: 'Commit' })
                .andWhere('audit_log_commands.entityId = :entityId', { entityId })
                .select([
                'audit_log_commands.id',
                'audit_log_commands.createdAt',
                'audit_log_commands.deletedAt',
                'audit_log_commands.entityName',
                'audit_log_commands.queryMethod',
                'audit_log_commands.changes',
                'audit_log_commands.payload',
                'auditLog.id',
                'auditLog.user',
            ])
                .addOrderBy('audit_log_commands.createdAt', 'DESC');
            if (paginate) {
                dataQuery.skip((_a = paginate.skip) !== null && _a !== void 0 ? _a : 0).take((_b = paginate.take) !== null && _b !== void 0 ? _b : 10);
            }
            const [items, count] = yield dataQuery.getManyAndCount();
            return { count, items };
        });
    }
    getAuditItemById(entityName, entityId) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield this.auditLogCommandRepository
                .createQueryBuilder('cmd')
                .select([
                'cmd.id',
                'cmd.entityId',
                'cmd.entity',
                'cmd.entityName',
                'cmd.createdAt',
            ])
                .where('cmd.entityName = :entityName', { entityName })
                .andWhere('cmd.entityId = :entityId', { entityId })
                .orderBy('cmd.createdAt', 'DESC')
                .getOne();
        });
    }
    parseInput(input) {
        try {
            const parsed = JSON.parse(input);
            if (typeof parsed === 'object' && parsed !== null) {
                return parsed;
            }
        }
        catch (error) { }
        return input;
    }
};
exports.AuditLogCommandService = AuditLogCommandService;
exports.AuditLogCommandService = AuditLogCommandService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(audit_log_entity_1.AuditLog)),
    __param(1, (0, typeorm_1.InjectRepository)(audit_log_command_entity_1.AuditLogCommand)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], AuditLogCommandService);
