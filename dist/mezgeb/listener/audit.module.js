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
exports.AuditListenerModule = void 0;
const common_1 = require("@nestjs/common");
const audit_log_controller_1 = require("./controllers/audit-log.controller");
const audit_log_service_1 = require("./services/audit-log.service");
const typeorm_1 = require("@nestjs/typeorm");
const audit_log_command_controller_1 = require("./controllers/audit-log-command.controller");
const audit_log_command_service_1 = require("./services/audit-log-command.service");
const audit_log_entity_1 = require("./entities/audit-log.entity");
const audit_log_command_entity_1 = require("./entities/audit-log-command.entity");
let AuditListenerModule = class AuditListenerModule {
    constructor() {
        common_1.Logger.log('Audit Listener Module initialized');
    }
};
exports.AuditListenerModule = AuditListenerModule;
exports.AuditListenerModule = AuditListenerModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([audit_log_entity_1.AuditLog, audit_log_command_entity_1.AuditLogCommand]),
        ],
        controllers: [
            audit_log_controller_1.AuditLogController,
            audit_log_command_controller_1.AuditLogCommandController,
        ],
        providers: [audit_log_service_1.AuditLogService, audit_log_command_service_1.AuditLogCommandService,],
    }),
    __metadata("design:paramtypes", [])
], AuditListenerModule);
