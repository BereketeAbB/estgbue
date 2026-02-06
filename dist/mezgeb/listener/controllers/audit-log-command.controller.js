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
exports.AuditLogCommandController = void 0;
const common_1 = require("@nestjs/common");
const microservices_1 = require("@nestjs/microservices");
const audit_log_command_service_1 = require("../services/audit-log-command.service");
const swagger_1 = require("@nestjs/swagger");
const mezgeb_enum_1 = require("../../mezgeb.enum");
const event_nack_interceptor_1 = require("../interceptor/event-nack.interceptor");
const mezgeb_dto_1 = require("../../mezgeb.dto");
let AuditLogCommandController = class AuditLogCommandController {
    constructor(auditLogService) {
        this.auditLogService = auditLogService;
    }
    handleAuditLog(data) {
        return __awaiter(this, void 0, void 0, function* () {
            yield this.auditLogService.create(data);
        });
    }
    handleApproveTransaction(payload) {
        return __awaiter(this, void 0, void 0, function* () {
            yield this.auditLogService.update(payload);
        });
    }
    handleRollbackTransaction(payload) {
        return __awaiter(this, void 0, void 0, function* () {
            yield this.auditLogService.delete(payload);
        });
    }
    getAuditLogs(entityId, application, skip, take) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield this.auditLogService.getAuditLogs(entityId, application, { skip, take });
        });
    }
};
exports.AuditLogCommandController = AuditLogCommandController;
__decorate([
    (0, microservices_1.EventPattern)(mezgeb_enum_1.RecordInsertion),
    (0, common_1.UseInterceptors)(event_nack_interceptor_1.EventAcknowledgmentInterceptor),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [mezgeb_dto_1.CreateEventDTO]),
    __metadata("design:returntype", Promise)
], AuditLogCommandController.prototype, "handleAuditLog", null);
__decorate([
    (0, microservices_1.EventPattern)(mezgeb_enum_1.RecordUpdate),
    (0, common_1.UseInterceptors)(event_nack_interceptor_1.EventAcknowledgmentInterceptor),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [mezgeb_dto_1.ChangeEventDTO]),
    __metadata("design:returntype", Promise)
], AuditLogCommandController.prototype, "handleApproveTransaction", null);
__decorate([
    (0, microservices_1.EventPattern)(mezgeb_enum_1.RecordDeletion),
    (0, common_1.UseInterceptors)(event_nack_interceptor_1.EventAcknowledgmentInterceptor),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [mezgeb_dto_1.ChangeEventDTO]),
    __metadata("design:returntype", Promise)
], AuditLogCommandController.prototype, "handleRollbackTransaction", null);
__decorate([
    (0, common_1.Get)('/:entityId/:application'),
    (0, swagger_1.ApiQuery)({
        name: 'skip',
        type: Number,
        description: 'Number of records to skip for pagination. Optional',
        required: false,
    }),
    (0, swagger_1.ApiQuery)({
        name: 'take',
        type: Number,
        description: 'Number of records to take for pagination. Optional',
        required: false,
    }),
    __param(0, (0, common_1.Param)('entityId')),
    __param(1, (0, common_1.Param)('application')),
    __param(2, (0, common_1.Query)('skip')),
    __param(3, (0, common_1.Query)('take')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Number, Number]),
    __metadata("design:returntype", Promise)
], AuditLogCommandController.prototype, "getAuditLogs", null);
exports.AuditLogCommandController = AuditLogCommandController = __decorate([
    (0, common_1.Controller)('audit-log-commands'),
    (0, swagger_1.ApiTags)('Audit Log'),
    (0, swagger_1.ApiBearerAuth)(),
    __metadata("design:paramtypes", [audit_log_command_service_1.AuditLogCommandService])
], AuditLogCommandController);
