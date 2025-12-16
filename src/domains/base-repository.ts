import { Injectable, NotFoundException } from '@nestjs/common';
import { PinoLogger } from 'nestjs-pino';
import {
  DeepPartial,
  EntityManager,
  EntityTarget,
  FindManyOptions,
  FindOneOptions,
  FindOptionsWhere,
  Repository,
} from 'typeorm';
import { BaseEntity } from './base-entity';

export interface PaginationResult<TEntity> {
  data: TEntity[];
  total: number;
  page: number;
  limit: number;
}

@Injectable()
export abstract class BaseRepository<
  TEntity extends BaseEntity,
> extends Repository<TEntity> {
  protected constructor(
    entity: EntityTarget<TEntity>,
    entityManager: EntityManager,
    protected readonly logger: PinoLogger,
  ) {
    super(entity, entityManager);
    this.logger.setContext(this.constructor.name);
  }

  protected get entityName(): string {
    return this.metadata.targetName ?? this.constructor.name;
  }

  async createAndSave(partial: DeepPartial<TEntity>): Promise<TEntity> {
    const entity = this.create(partial);
    return this.save(entity);
  }

  async findById(
    id: string,
    options?: FindOneOptions<TEntity>,
  ): Promise<TEntity | null> {
    return this.findOne({
      where: { id } as FindOptionsWhere<TEntity>,
      ...options,
    });
  }

  async findByIdOrFail(
    id: string,
    options?: FindOneOptions<TEntity>,
  ): Promise<TEntity> {
    const entity = await this.findById(id, options);

    if (!entity) {
      this.logger.warn({ id }, `${this.entityName} not found`);
      throw new NotFoundException(
        `${this.entityName} with id "${id}" was not found`,
      );
    }

    return entity;
  }

  async existsBy(where: FindOptionsWhere<TEntity>): Promise<boolean> {
    const count = await this.count({ where });
    return count > 0;
  }

  async paginate(
    options: FindManyOptions<TEntity>,
    page = 1,
    limit = 10,
  ): Promise<PaginationResult<TEntity>> {
    const [data, total] = await this.findAndCount({
      ...options,
      skip: (page - 1) * limit,
      take: limit,
    });

    return {
      data,
      total,
      page,
      limit,
    };
  }
}
