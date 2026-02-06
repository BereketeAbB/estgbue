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
exports.AuditLogController = void 0;
const common_1 = require("@nestjs/common");
const microservices_1 = require("@nestjs/microservices");
const audit_log_service_1 = require("../services/audit-log.service");
const event_nack_interceptor_1 = require("../interceptor/event-nack.interceptor");
const mezgeb_enum_1 = require("../../mezgeb.enum");
let AuditLogController = class AuditLogController {
    constructor(auditLogService) {
        this.auditLogService = auditLogService;
    }
    handleAuditLog(data) {
        return __awaiter(this, void 0, void 0, function* () {
            yield this.auditLogService.createAuditLog(data);
        });
    }
    handleApproveTransaction(payload) {
        return __awaiter(this, void 0, void 0, function* () {
            yield this.auditLogService.commitTransaction(payload);
        });
    }
    handleRollbackTransaction(payload) {
        return __awaiter(this, void 0, void 0, function* () {
            yield this.auditLogService.rollbackTransaction(payload);
        });
    }
};
exports.AuditLogController = AuditLogController;
__decorate([
    (0, microservices_1.EventPattern)(mezgeb_enum_1.RegisterRequestAudit),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuditLogController.prototype, "handleAuditLog", null);
__decorate([
    (0, microservices_1.EventPattern)(mezgeb_enum_1.CommitRequestAudit),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuditLogController.prototype, "handleApproveTransaction", null);
__decorate([
    (0, microservices_1.EventPattern)(mezgeb_enum_1.RollbackRequestAudit),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuditLogController.prototype, "handleRollbackTransaction", null);
exports.AuditLogController = AuditLogController = __decorate([
    (0, common_1.Controller)(),
    (0, common_1.UseInterceptors)(event_nack_interceptor_1.EventAcknowledgmentInterceptor),
    __metadata("design:paramtypes", [audit_log_service_1.AuditLogService])
], AuditLogController);
