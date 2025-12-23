"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuditRmqEvent = exports.AUDIT_RMQ_EVENT = void 0;
const common_1 = require("@nestjs/common");
exports.AUDIT_RMQ_EVENT = 'AuditRmqEvent';
const AuditRmqEvent = () => (0, common_1.SetMetadata)(exports.AUDIT_RMQ_EVENT, true);
exports.AuditRmqEvent = AuditRmqEvent;
