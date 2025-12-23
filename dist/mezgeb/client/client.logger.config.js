"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.auditLoggerConfig = void 0;
const microservices_1 = require("@nestjs/microservices");
const mezgeb_enum_1 = require("../mezgeb.enum");
exports.auditLoggerConfig = {
    name: mezgeb_enum_1.ClientLoggerInterceptor,
    transport: microservices_1.Transport.RMQ,
    options: {
        urls: [process.env.RMQ_URL],
        queue: mezgeb_enum_1.AuditLoggerRMQQueue,
        prefetchCount: 1,
        noAck: false,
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
