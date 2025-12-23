"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IgnoreLoggerAudit = exports.IGNORE_AUDIT_LOGGER = void 0;
const common_1 = require("@nestjs/common");
exports.IGNORE_AUDIT_LOGGER = 'ignoreAuditLogger';
const IgnoreLoggerAudit = () => (0, common_1.SetMetadata)(exports.IGNORE_AUDIT_LOGGER, true);
exports.IgnoreLoggerAudit = IgnoreLoggerAudit;
