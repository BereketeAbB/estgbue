"use strict";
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
exports.safeRemove = exports.safeSave = void 0;
const safeSave = (repo, conditions, patch) => __awaiter(void 0, void 0, void 0, function* () {
    const entity = yield repo.findOneBy(conditions);
    if (!entity) {
        return;
    }
    Object.assign(entity, patch);
    return repo.save(entity);
});
exports.safeSave = safeSave;
const safeRemove = (repo, conditions) => __awaiter(void 0, void 0, void 0, function* () {
    const entity = yield repo.findOneBy(conditions);
    if (!entity) {
        return;
    }
    return repo.remove(entity);
});
exports.safeRemove = safeRemove;
