import {
  Repository,
  FindOptionsWhere,
  ObjectLiteral,
} from "typeorm";

export const safeSave = async <T extends ObjectLiteral>(
  repo: Repository<T>,
  conditions: FindOptionsWhere<T>,
  patch: Partial<T>,
): Promise<T|undefined> => {
  const entity = await repo.findOneBy(conditions);

  if(!entity) {
    return;
  }
  Object.assign(entity as ObjectLiteral, patch);

  return repo.save(entity);
}

export const safeRemove = async <T extends ObjectLiteral>(
  repo: Repository<T>,
  conditions: FindOptionsWhere<T>,
): Promise<T|undefined> => {
  const entity = await repo.findOneBy(conditions);

  if(!entity) {
    return;
  }

  return repo.remove(entity);
}