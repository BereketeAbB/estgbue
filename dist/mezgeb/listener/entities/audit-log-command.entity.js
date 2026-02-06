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
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuditLogCommand = void 0;
const typeorm_1 = require("typeorm");
const audit_log_entity_1 = require("./audit-log.entity");
const mezgeb_enum_1 = require("../../mezgeb.enum");
let AuditLogCommand = class AuditLogCommand {
};
exports.AuditLogCommand = AuditLogCommand;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], AuditLogCommand.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP', name: 'created_at' }),
    __metadata("design:type", Date)
], AuditLogCommand.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamptz', nullable: true, name: 'deleted_at' }),
    __metadata("design:type", Date)
], AuditLogCommand.prototype, "deletedAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb' }),
    __metadata("design:type", Object)
], AuditLogCommand.prototype, "entity", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', name: 'entity_id' }),
    __metadata("design:type", String)
], AuditLogCommand.prototype, "entityId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'entity_name' }),
    __metadata("design:type", String)
], AuditLogCommand.prototype, "entityName", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb', nullable: true }),
    __metadata("design:type", Object)
], AuditLogCommand.prototype, "payload", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb', nullable: true }),
    __metadata("design:type", Object)
], AuditLogCommand.prototype, "changes", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', name: 'query_method' }),
    __metadata("design:type", String)
], AuditLogCommand.prototype, "queryMethod", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], AuditLogCommand.prototype, "query", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', array: true, nullable: true }),
    __metadata("design:type", Array)
], AuditLogCommand.prototype, "parameters", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: 'Draft' }),
    __metadata("design:type", String)
], AuditLogCommand.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true, name: 'parent_id' }),
    __metadata("design:type", String)
], AuditLogCommand.prototype, "parentId", void 0);
__decorate([
    (0, typeorm_1.OneToOne)(() => AuditLogCommand, (auditLog) => auditLog.parent),
    (0, typeorm_1.JoinColumn)({ name: 'parent_id' }),
    __metadata("design:type", AuditLogCommand)
], AuditLogCommand.prototype, "parent", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true, name: 'audit_log_id' }),
    __metadata("design:type", String)
], AuditLogCommand.prototype, "auditLogId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => audit_log_entity_1.AuditLog, (auditLog) => auditLog.commands, {
        onDelete: 'CASCADE',
    }),
    (0, typeorm_1.JoinColumn)({ name: 'audit_log_id' }),
    __metadata("design:type", audit_log_entity_1.AuditLog)
], AuditLogCommand.prototype, "auditLog", void 0);
exports.AuditLogCommand = AuditLogCommand = __decorate([
    (0, typeorm_1.Entity)({ name: mezgeb_enum_1.AuditCommandTableName, schema: mezgeb_enum_1.AuditTableSchema })
], AuditLogCommand);
