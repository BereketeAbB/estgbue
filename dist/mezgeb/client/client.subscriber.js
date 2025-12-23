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
exports.ClientSubscriber = void 0;
const common_1 = require("@nestjs/common");
const microservices_1 = require("@nestjs/microservices");
const typeorm_1 = require("typeorm");
const mezgeb_enum_1 = require("../mezgeb.enum");
let ClientSubscriber = class ClientSubscriber {
    constructor(dataSource, rmsRMQClient) {
        this.dataSource = dataSource;
        this.rmsRMQClient = rmsRMQClient;
        dataSource.subscribers.push(this);
    }
    afterInsert(event) {
        const ds = this.dataSource;
        const payload = {
            user: ds.user,
            entityName: event.metadata.tableName,
            entityId: event.entity.id,
            entity: event.entity,
            requestId: ds.requestId,
            query: 'INSERT',
            createdAt: new Date(),
        };
        this.rmsRMQClient.emit(mezgeb_enum_1.RecordInsertion, payload);
    }
    afterQuery(event) {
        if (!event.success ||
            !(event.query.startsWith('DELETE') || event.query.startsWith('UPDATE'))) {
            return;
        }
        const ds = this.dataSource;
        const payload = {
            createdAt: new Date(),
            query: event.query,
            requestId: ds.requestId,
            parameters: event.parameters,
            user: ds.user,
        };
        this.rmsRMQClient.emit(event.query.startsWith('DELETE') ? mezgeb_enum_1.RecordDeletion : mezgeb_enum_1.RecordUpdate, payload);
    }
};
exports.ClientSubscriber = ClientSubscriber;
exports.ClientSubscriber = ClientSubscriber = __decorate([
    (0, typeorm_1.EventSubscriber)(),
    __param(1, (0, common_1.Inject)(mezgeb_enum_1.ClientLoggerInterceptor)),
    __metadata("design:paramtypes", [typeorm_1.DataSource,
        microservices_1.ClientProxy])
], ClientSubscriber);
