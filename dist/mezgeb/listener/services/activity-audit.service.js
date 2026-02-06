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
exports.ActivityAuditService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const activity_audit_entity_1 = require("src/entities/activity-audit.entity");
const megp_shared_be_1 = require("megp-shared-be");
let ActivityAuditService = class ActivityAuditService {
    constructor(auditLogRepository) {
        this.auditLogRepository = auditLogRepository;
    }
    createAuditLog(data) {
        return __awaiter(this, void 0, void 0, function* () {
            const previous = yield this.auditLogRepository.findOne({
                where: {
                    objectId: data.objectId,
                },
                order: {
                    createdAt: 'DESC',
                },
                select: {
                    id: true,
                    createdAt: true,
                },
            });
            const auditItem = this.auditLogRepository.create(Object.assign(Object.assign({}, data), { parentId: previous === null || previous === void 0 ? void 0 : previous.id }));
            yield this.auditLogRepository.insert(auditItem);
        });
    }
    getActivityAudit(id) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield this.auditLogRepository.findOne({
                where: {
                    id,
                },
            });
        });
    }
    getLatestActivityAuditLog(objectId) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield this.auditLogRepository.findOne({
                where: { objectId },
                order: { createdAt: 'DESC' },
            });
        });
    }
    getActivityAuditLogHistory(objectId, query) {
        return __awaiter(this, void 0, void 0, function* () {
            const dataQuery = megp_shared_be_1.QueryConstructor.constructQuery(this.auditLogRepository, query)
                .andWhere('activity_audits.objectId = :objectId', { objectId })
                .orderBy('activity_audits.createdAt', 'DESC');
            const response = new megp_shared_be_1.DataResponseFormat();
            if (query.count) {
                response.total = yield dataQuery.getCount();
            }
            else {
                const [result, total] = yield dataQuery.getManyAndCount();
                response.total = total;
                response.items = result;
            }
            return response;
        });
    }
};
exports.ActivityAuditService = ActivityAuditService;
exports.ActivityAuditService = ActivityAuditService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(activity_audit_entity_1.ActivityAudit)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], ActivityAuditService);
