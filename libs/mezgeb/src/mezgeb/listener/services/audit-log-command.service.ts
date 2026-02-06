import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AuditLog } from '../entities/audit-log.entity';
import { AuditLogCommand } from '../entities/audit-log-command.entity';
import { AuditChildDto, ChangeEventDTO, CreateEventDTO } from '../../mezgeb.dto';

@Injectable()
export class AuditLogCommandService {
  constructor(
    @InjectRepository(AuditLog)
    private auditLogRepository: Repository<AuditLog>,
    @InjectRepository(AuditLogCommand)
    private auditLogCommandRepository: Repository<AuditLogCommand>,
  ) {}

  async create(itemData: CreateEventDTO) {
    const auditItem = this.auditLogCommandRepository.create({
      ...itemData,
      auditLogId: itemData.requestId,
      queryMethod: 'INSERT',
    });
    Logger.log(`Creating insert audit log command for ${itemData.entityName} with ID ${itemData.entityId}`);
    await this.auditLogCommandRepository.insert(auditItem);
    await this.auditParents(
      itemData.entity,
      'INSERT_CHILD',
      itemData.entityName,
      itemData.requestId,
    );
  }

  async update(itemData: ChangeEventDTO) {
    const before = itemData.before ?? {};
    const after = itemData.after ?? {};
    const entityId =
      itemData.entityId ?? (before as any)?.id ?? (after as any)?.id;

      Logger.log({ entityId, before, after });
    if (!entityId || !itemData.entityName) return;

    const auditItem = await this.getAuditItemById(
      itemData.entityName,
      entityId,
    );

    if (!auditItem) return;

    const changes: {
      field: string;
      from: any;
      to: any;
    }[] = [];

    const keys = new Set([
      ...Object.keys(before || {}),
      ...Object.keys(after || {}),
    ]);

    for (const key of keys) {
      if (key === 'updatedAt' || key === 'amharicUpdatedAt') continue;

      const fromValue = (before as any)?.[key];
      const toValue = (after as any)?.[key];

      if (fromValue == toValue) continue;
      if (fromValue == '' && toValue == undefined) continue;
      if (fromValue == undefined && toValue == '') continue;

      changes.push({
        field: key,
        from: this.parseInput(fromValue),
        to: this.parseInput(toValue),
      });
    }

    if (changes.length === 0) return;

    const newAuditItem = this.auditLogCommandRepository.create({
      ...auditItem,
      entity: after,
      entityId,
      auditLogId: itemData.requestId,
      parentId: auditItem.id,
      id: undefined,
      createdAt: new Date(),
      queryMethod: 'UPDATE',
      changes,
    });

    console.log({ changes });
    Logger.log(`Creating update audit log command for ${itemData.entityName} with ID ${entityId} from ${itemData.before} to ${itemData.after}`);
    await this.auditLogCommandRepository.insert(newAuditItem);
  }

  async delete(itemData: ChangeEventDTO) {
    const before = itemData.before ?? {};
    const entityId = itemData.entityId ?? (before as any)?.id;
    Logger.log(`Creating delete audit log command for ${itemData.entityName} with ID ${entityId}`);
    if (!entityId || !itemData.entityName) return;

    const auditItem = await this.getAuditItemById(
      itemData.entityName,
      entityId,
    );

    if (!auditItem) return;

    const newAuditItem = this.auditLogCommandRepository.create({
      ...auditItem,
      entity: before,
      entityId,
      auditLogId: itemData.requestId,
      parentId: auditItem.id,
      id: undefined,
      createdAt: new Date(),
      queryMethod: 'DELETE',
    });

    await this.auditLogCommandRepository.insert(newAuditItem);
    await this.auditParents(
      auditItem.entity,
      'DELETE_CHILD',
      itemData.entityName,
      itemData.requestId,
    );
  }

  async auditParents(
    entity: any,
    method: 'INSERT_CHILD' | 'DELETE_CHILD',
    childEntityName: string,
    auditLogId: string,
  ) {
    const parents = Object.entries(entity)
      .filter(([key, value]) => key.endsWith('Id'))
      .map(
        ([key, value]) =>
          ({ key, parentId: value }) as { key: string; parentId: string },
      );

    const parentAudits: AuditChildDto[] = [];
    const payload = {
      id: entity.id,
      name: entity?.name,
      description: entity?.description,
      objectType: entity?.objectType,
      type: entity?.type,
      title: entity?.title,
      entity: childEntityName,
    };

    for (const parent of parents) {
      const entityName = this.changeCamelToSnakeCase(
        parent.key.replace('Id', ''),
      );
      if (entityName === 'tenant') continue;

      parentAudits.push({
        entityId: parent.parentId,
        entity: {},
        entityName: this.pluralizeAndChangeCase(entityName),
        queryMethod: method,
        auditLogId,
        payload,
      });
    }

    if (!parentAudits.length) return;

    const auditItems = this.auditLogCommandRepository.create(parentAudits);
    await this.auditLogCommandRepository.insert(auditItems);
  }

  private changeCamelToSnakeCase(str: string) {
    return str.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);
  }

  pluralizeAndChangeCase(word: string) {
    if (!word) return '';

    word = this.changeCamelToSnakeCase(word);

    word = word.replace(/rfx/g, 'rfq');

    if (word.match(/[^aeiou]y$/i)) {
      return word.replace(/y$/, 'ies');
    }

    if (word.match(/(s|x|z|ch|sh)$/i)) {
      return word + 'es';
    }

    if (word.match(/(f|fe)$/i)) {
      return word.replace(/(f|fe)$/, 'ves');
    }

    return word + 's';
  }

  async getAuditLogs(
    entityId: string,
    application: string,
    paginate: { skip?: number; take?: number } = {},
  ) {
    const dataQuery = this.auditLogCommandRepository.createQueryBuilder(
      'audit_log_commands',
    );
    dataQuery
      .leftJoinAndSelect('audit_log_commands.auditLog', 'auditLog')
      .andWhere(
        '(audit_log_commands.auditLogId IS NULL OR auditLog.application = :application)',
        { application },
      )
      // .andWhere(
      //   `(audit_log_commands.auditLogId IS NULL OR ("auditLog"."user"->>'organizationId')::uuid = :organizationId)`,
      //   { organizationId: user.organization.id },
      // )
      .andWhere(
        '(audit_log_commands.auditLogId IS NULL OR auditLog.status = :status)',
        { status: 'Commit' },
      )
      .andWhere('audit_log_commands.entityId = :entityId', { entityId })
      .select([
        'audit_log_commands.id',
        'audit_log_commands.createdAt',
        'audit_log_commands.deletedAt',
        'audit_log_commands.entityName',
        'audit_log_commands.queryMethod',
        'audit_log_commands.changes',
        'audit_log_commands.payload',
        'auditLog.id',
        'auditLog.user',
      ])
      .addOrderBy('audit_log_commands.createdAt', 'DESC');

    if (paginate) {
      dataQuery.skip(paginate.skip ?? 0).take(paginate.take ?? 10);
    }

    const [items, count] = await dataQuery.getManyAndCount();
    return { count, items };
  }

  private async getAuditItemById(entityName: string, entityId: string) {
    return await this.auditLogCommandRepository
      .createQueryBuilder('cmd')
      .select([
        'cmd.id',
        'cmd.entityId',
        'cmd.entity',
        'cmd.entityName',
        'cmd.createdAt',
      ])
      .where('cmd.entityName = :entityName', { entityName })
      .andWhere('cmd.entityId = :entityId', { entityId })
      .orderBy('cmd.createdAt', 'DESC')
      .getOne();
  }

  private parseInput(input: string): any {
    try {
      const parsed = JSON.parse(input);

      if (typeof parsed === 'object' && parsed !== null) {
        return parsed;
      }
    } catch (error) {}

    return input;
  }
}
