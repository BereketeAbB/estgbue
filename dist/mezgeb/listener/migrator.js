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
exports.AuditLogMigrator = void 0;
const mezgeb_enum_1 = require("../mezgeb.enum");
class AuditLogMigrator {
    constructor() {
        // Schema and table names
        this.schema = mezgeb_enum_1.AuditTableSchema !== null && mezgeb_enum_1.AuditTableSchema !== void 0 ? mezgeb_enum_1.AuditTableSchema : "audit";
        this.auditLogCommandsTable = mezgeb_enum_1.AuditCommandTableName !== null && mezgeb_enum_1.AuditCommandTableName !== void 0 ? mezgeb_enum_1.AuditCommandTableName : "audit_log_commands";
        this.auditLogsTable = mezgeb_enum_1.AuditTableName !== null && mezgeb_enum_1.AuditTableName !== void 0 ? mezgeb_enum_1.AuditTableName : "audit_logs";
    }
    up(queryRunner) {
        return __awaiter(this, void 0, void 0, function* () {
            // Create schema if not exists
            yield queryRunner.query(`CREATE SCHEMA IF NOT EXISTS "${this.schema}"`);
            // Create audit_log_commands table
            yield queryRunner.query(`
            CREATE TABLE IF NOT EXISTS "${this.schema}"."${this.auditLogCommandsTable}" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
                "deleted_at" TIMESTAMP WITH TIME ZONE,
                "entity" jsonb NOT NULL,
                "entity_id" text NOT NULL,
                "entity_name" character varying NOT NULL,
                "payload" jsonb,
                "changes" jsonb,
                "query_method" character varying NOT NULL,
                "query" character varying,
                "parameters" character varying array,
                "status" character varying NOT NULL DEFAULT 'Draft',
                "parent_id" uuid,
                "audit_log_id" uuid,
                CONSTRAINT "REL_12094509e8bc3a6bb091f2f198" UNIQUE ("parent_id"),
                CONSTRAINT "PK_44241458edfa160fe415456abc6" PRIMARY KEY ("id")
            )
        `);
            // Create audit_logs table
            yield queryRunner.query(`
            CREATE TABLE IF NOT EXISTS "${this.schema}"."${this.auditLogsTable}" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
                "request_method" character varying NOT NULL,
                "application" character varying NOT NULL,
                "module" character varying NOT NULL,
                "request_body" jsonb,
                "request_header" jsonb,
                "status_code" integer NOT NULL,
                "ip_address" character varying NOT NULL,
                "execution_time" integer NOT NULL,
                "status" character varying NOT NULL DEFAULT 'Draft',
                "user" jsonb,
                CONSTRAINT "PK_1bb179d048bbc581caa3b013439" PRIMARY KEY ("id")
            )
        `);
            yield queryRunner.query(`
          DO $$
          BEGIN
            IF NOT EXISTS (
              SELECT 1
              FROM pg_constraint
              WHERE conname = 'FK_12094509e8bc3a6bb091f2f1987'
                AND conrelid = '"${this.schema}"."${this.auditLogCommandsTable}"'::regclass
            ) THEN
              ALTER TABLE "${this.schema}"."${this.auditLogCommandsTable}"
              ADD CONSTRAINT "FK_12094509e8bc3a6bb091f2f1987"
              FOREIGN KEY ("parent_id") REFERENCES "${this.schema}"."${this.auditLogCommandsTable}"("id")
              ON DELETE NO ACTION ON UPDATE NO ACTION;
            END IF;
          END
          $$;
        `);
            yield queryRunner.query(`
          DO $$
          BEGIN
            IF NOT EXISTS (
              SELECT 1
              FROM pg_constraint
              WHERE conname = 'FK_ec7bf138fb9f823c358f54e8ce7'
                AND conrelid = '"${this.schema}"."${this.auditLogCommandsTable}"'::regclass
            ) THEN
              ALTER TABLE "${this.schema}"."${this.auditLogCommandsTable}"
              ADD CONSTRAINT "FK_ec7bf138fb9f823c358f54e8ce7"
              FOREIGN KEY ("audit_log_id") REFERENCES "${this.schema}"."${this.auditLogsTable}"("id")
              ON DELETE CASCADE ON UPDATE NO ACTION;
            END IF;
          END
          $$;
        `);
        });
    }
    down(queryRunner) {
        return __awaiter(this, void 0, void 0, function* () {
            yield queryRunner.query(`ALTER TABLE "${this.schema}"."${this.auditLogCommandsTable}" DROP CONSTRAINT IF EXISTS "FK_ec7bf138fb9f823c358f54e8ce7"`);
            yield queryRunner.query(`ALTER TABLE "${this.schema}"."${this.auditLogCommandsTable}" DROP CONSTRAINT IF EXISTS "FK_12094509e8bc3a6bb091f2f1987"`);
            yield queryRunner.query(`DROP TABLE IF EXISTS "${this.schema}"."${this.auditLogsTable}"`);
            yield queryRunner.query(`DROP TABLE IF EXISTS "${this.schema}"."${this.auditLogCommandsTable}"`);
        });
    }
}
exports.AuditLogMigrator = AuditLogMigrator;
