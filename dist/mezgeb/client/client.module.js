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
exports.AuditClientModule = void 0;
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const microservices_1 = require("@nestjs/microservices");
const typeorm_1 = require("@nestjs/typeorm");
const mezgeb_enum_1 = require("../mezgeb.enum");
const client_audit_interceptor_1 = require("./client-audit.interceptor");
const client_logger_config_1 = require("./client.logger.config");
const client_subscriber_1 = require("./client.subscriber");
let AuditClientModule = class AuditClientModule {
    constructor() {
        common_1.Logger.log('Audit Client Module initialized');
    }
};
exports.AuditClientModule = AuditClientModule;
exports.AuditClientModule = AuditClientModule = __decorate([
    (0, common_1.Module)({
        imports: [
            microservices_1.ClientsModule.register([client_logger_config_1.auditLoggerConfig]),
            typeorm_1.TypeOrmModule.forFeature([]), // 👈 required even if no entities
        ],
        providers: [
            core_1.Reflector,
            {
                provide: core_1.APP_INTERCEPTOR,
                useClass: client_audit_interceptor_1.ClientLoggerInterceptor,
            },
            {
                provide: mezgeb_enum_1.AuditDatasource,
                useFactory: (dataSource) => dataSource,
                inject: [(0, typeorm_1.getDataSourceToken)()],
            },
            client_subscriber_1.ClientSubscriber,
        ],
    }),
    __metadata("design:paramtypes", [])
], AuditClientModule);
