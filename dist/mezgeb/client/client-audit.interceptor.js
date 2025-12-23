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
Object.defineProperty(exports, "__esModule", { value: true });
exports.ClientLoggerInterceptor = void 0;
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const rxjs_1 = require("rxjs");
const microservices_1 = require("@nestjs/microservices");
const typeorm_1 = require("typeorm");
const crypto_1 = require("crypto");
const event_audit_decorator_1 = require("./event-audit.decorator");
const ignore_logger_decorator_1 = require("./ignore-logger.decorator");
const mezgeb_enum_1 = require("../mezgeb.enum");
let ClientLoggerInterceptor = class ClientLoggerInterceptor {
    constructor(reflector, connection, rmsRMQClient) {
        this.reflector = reflector;
        this.connection = connection;
        this.rmsRMQClient = rmsRMQClient;
    }
    intercept(context, next) {
        const auditRmqEvent = this.reflector.getAllAndOverride(event_audit_decorator_1.AUDIT_RMQ_EVENT, [context.getHandler(), context.getClass()]);
        const isAuditIgnored = this.reflector.getAllAndOverride(ignore_logger_decorator_1.IGNORE_AUDIT_LOGGER, [context.getHandler(), context.getClass()]);
        if (isAuditIgnored)
            return next.handle();
        if (!auditRmqEvent &&
            context.switchToHttp().getRequest().method == mezgeb_enum_1.EAuditLogRequestMethod.GET)
            return next.handle();
        const ds = this.connection;
        const requestId = (ds.requestId = (0, crypto_1.randomUUID)());
        const startTime = Date.now();
        if (auditRmqEvent)
            this.handleEventAuditInitiation(context, next, requestId);
        else
            this.handleRequestAuditInitiation(context, next, requestId);
        return next.handle().pipe((0, rxjs_1.map)((resp) => {
            const { statusCode } = context.switchToHttp().getResponse();
            this.handleTransaction('Commit', statusCode, requestId, startTime);
            return resp;
        }), (0, rxjs_1.catchError)((error) => {
            var _a;
            const statusCode = (_a = error.status) !== null && _a !== void 0 ? _a : error.code;
            this.handleTransaction('Rollback', statusCode, requestId, startTime, error === null || error === void 0 ? void 0 : error.message);
            throw error;
        }), (0, rxjs_1.finalize)(() => {
            const ds = this.connection;
            ds.user = null;
            ds.requestId = null;
        }));
    }
    handleRequestAuditInitiation(context, next, requestId) {
        var _a, _b;
        const req = context.switchToHttp().getRequest();
        const { ip, ips, method, originalUrl, headers, body, params, user } = req;
        const ds = this.connection;
        const userPayload = (ds.user = {
            id: user === null || user === void 0 ? void 0 : user.id,
            name: `${user === null || user === void 0 ? void 0 : user.firstName}  ${user === null || user === void 0 ? void 0 : user.lastName}`,
            organizationId: (_a = user === null || user === void 0 ? void 0 : user.organization) === null || _a === void 0 ? void 0 : _a.id,
            organizationName: (_b = user === null || user === void 0 ? void 0 : user.organization) === null || _b === void 0 ? void 0 : _b.name,
        });
        const log = {
            id: requestId,
            requestMethod: method,
            application: process.env.APPLICATION_NAME,
            module: originalUrl.split('/')[2],
            requestBody: originalUrl.includes('/auth') ? {} : body,
            requestHeader: this.mapHeaders(headers),
            statusCode: 201,
            ipAddress: (ips === null || ips === void 0 ? void 0 : ips.length) ? ips[0] : ip,
            executionTime: 0,
            user: userPayload,
        };
        this.rmsRMQClient.emit(mezgeb_enum_1.RegisterRequestAudit, log);
    }
    handleEventAuditInitiation(context, next, requestId) {
        const eventPayload = context.getArgs()[0];
        const eventPattern = context.getArgs()[1].args[2];
        const ds = this.connection;
        const userPayload = (ds.user = {});
        const log = {
            id: requestId,
            requestMethod: mezgeb_enum_1.EAuditLogRequestMethod.EVENT,
            application: process.env.APPLICATION_NAME,
            module: eventPattern,
            requestBody: eventPayload,
            requestHeader: {},
            statusCode: 201,
            ipAddress: '-',
            executionTime: 0,
            user: userPayload,
        };
        this.rmsRMQClient.emit(mezgeb_enum_1.RegisterRequestAudit, log);
    }
    handleTransaction(type, statusCode, requestId, startTime, remark) {
        const executionTime = Date.now() - startTime;
        const approvePayload = {
            requestId,
            executionTime,
            statusCode,
            remark,
        };
        this.rmsRMQClient.emit(type == 'Commit' ? mezgeb_enum_1.CommitRequestAudit : mezgeb_enum_1.RollbackRequestAudit, approvePayload);
    }
    mapHeaders(headers) {
        return Object.assign(Object.assign({}, headers), { authorization: (headers === null || headers === void 0 ? void 0 : headers.authorization) ? 'Bearer [REDACTED]' : undefined, cookie: (headers === null || headers === void 0 ? void 0 : headers.cookie) ? this.mapCookies(headers.cookie) : undefined });
    }
    mapCookies(cookie) {
        return cookie.split(';').reduce((acc, c) => {
            const [key] = c.split('=').map((part) => part.trim());
            acc.push(key);
            return acc;
        }, []);
    }
};
exports.ClientLoggerInterceptor = ClientLoggerInterceptor;
exports.ClientLoggerInterceptor = ClientLoggerInterceptor = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(ClientLoggerInterceptor)),
    __metadata("design:paramtypes", [core_1.Reflector,
        typeorm_1.DataSource,
        microservices_1.ClientProxy])
], ClientLoggerInterceptor);
