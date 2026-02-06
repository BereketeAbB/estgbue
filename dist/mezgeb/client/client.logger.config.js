"use strict";
var _a, _b;
Object.defineProperty(exports, "__esModule", { value: true });
exports.auditLoggerConfig = void 0;
const microservices_1 = require("@nestjs/microservices");
const mezgeb_enum_1 = require("../mezgeb.enum");
exports.auditLoggerConfig = {
    name: mezgeb_enum_1.ClientLoggerInterceptorKey,
    transport: microservices_1.Transport.RMQ,
    options: {
        urls: [(_b = (_a = process.env.RMQ_URL) !== null && _a !== void 0 ? _a : process.env.RABBITMQ_URL) !== null && _b !== void 0 ? _b : 'amqp://guest:guest@localhost:5672/'],
        queue: mezgeb_enum_1.AuditLoggerRMQQueue,
        prefetchCount: 1,
        noAck: true,
        isGlobalPrefetchCount: true,
        socketOptions: {
            frameMax: 16384,
            heartbeat: 60,
        },
        queueOptions: {
            durable: true,
            deadLetterExchange: mezgeb_enum_1.AuditDeadLetterExchange,
            deadLetterRoutingKey: mezgeb_enum_1.DeadAuditRoutingKey,
        },
    },
};
