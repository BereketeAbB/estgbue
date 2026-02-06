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
var _a;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ActivityAuditController = void 0;
const common_1 = require("@nestjs/common");
const microservices_1 = require("@nestjs/microservices");
const activity_audit_type_1 = require("../dtos/activity-audit.type");
const activity_audit_service_1 = require("../services/activity-audit.service");
const swagger_1 = require("@nestjs/swagger");
const event_nack_interceptor_1 = require("../interceptor/event-nack.interceptor");
let ActivityAuditController = class ActivityAuditController {
    constructor(auditLogService) {
        this.auditLogService = auditLogService;
    }
    handleActivityAuditLog(data) {
        return __awaiter(this, void 0, void 0, function* () {
            yield this.auditLogService.createAuditLog(data);
        });
    }
    getActivityAuditLog(id) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield this.auditLogService.getActivityAudit(id);
        });
    }
    getLatestActivityAuditLog(objectId) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield this.auditLogService.getLatestActivityAuditLog(objectId);
        });
    }
    getActivityAuditLogHistory(objectId, q) {
        return __awaiter(this, void 0, void 0, function* () {
            const query = decodeCollectionQuery(q);
            return yield this.auditLogService.getActivityAuditLogHistory(objectId, query);
        });
    }
};
exports.ActivityAuditController = ActivityAuditController;
__decorate([
    (0, microservices_1.EventPattern)(activity_audit_type_1.ActivityAuditRmqPattern),
    (0, common_1.UseInterceptors)(event_nack_interceptor_1.EventAcknowledgmentInterceptor),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ActivityAuditController.prototype, "handleActivityAuditLog", null);
__decorate([
    (0, common_1.Get)('/:id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ActivityAuditController.prototype, "getActivityAuditLog", null);
__decorate([
    (0, common_1.Get)('/latest/:objectId'),
    __param(0, (0, common_1.Param)('objectId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ActivityAuditController.prototype, "getLatestActivityAuditLog", null);
__decorate([
    (0, common_1.Get)('/history/:objectId'),
    (0, swagger_1.ApiQuery)({
        name: 'q',
        type: String,
        description: 'Collection Query Parameter. Optional',
        required: false,
    }),
    __param(0, (0, common_1.Param)('objectId')),
    __param(1, (0, common_1.Query)('q')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], ActivityAuditController.prototype, "getActivityAuditLogHistory", null);
exports.ActivityAuditController = ActivityAuditController = __decorate([
    (0, common_1.Controller)(),
    (0, swagger_1.ApiTags)('Activity Audit'),
    (0, swagger_1.ApiBearerAuth)(),
    __metadata("design:paramtypes", [typeof (_a = typeof activity_audit_service_1.ActivityAuditService !== "undefined" && activity_audit_service_1.ActivityAuditService) === "function" ? _a : Object])
], ActivityAuditController);
