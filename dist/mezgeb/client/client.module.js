"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ClientModule = void 0;
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const microservices_1 = require("@nestjs/microservices");
const client_logger_config_1 = require("./client.logger.config");
const client_audit_interceptor_1 = require("./client-audit.interceptor");
const client_subscriber_1 = require("./client.subscriber");
let ClientModule = class ClientModule {
};
exports.ClientModule = ClientModule;
exports.ClientModule = ClientModule = __decorate([
    (0, common_1.Module)({
        imports: [microservices_1.ClientsModule.register([client_logger_config_1.auditLoggerConfig])],
        providers: [
            {
                provide: core_1.APP_INTERCEPTOR,
                useClass: client_audit_interceptor_1.ClientLoggerInterceptor,
            },
            client_subscriber_1.ClientSubscriber,
        ],
    })
], ClientModule);
