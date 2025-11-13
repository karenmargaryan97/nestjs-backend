import { Injectable } from '@nestjs/common';
import { ConfigService as NestConfigService } from '@nestjs/config';
import { Environment } from '@domains/config';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';

// Narrow supported SQL database types to avoid union requirements for specialty drivers like aurora-mysql.
export type SupportedSqlDbType =
  | 'mysql'
  | 'postgres'
  | 'mariadb'
  | 'mssql'
  | 'sqlite'
  | 'better-sqlite3';

@Injectable()
export class ConfigService {
  constructor(private readonly nestConfig: NestConfigService) {}

  private getOrThrow(key: string): string {
    return this.nestConfig.getOrThrow<string>(key);
  }

  public get port(): number {
    const raw = this.nestConfig.get<string>('PORT');
    const parsed = Number(raw);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 3000;
  }

  public get environment(): Environment {
    return this.getOrThrow('NODE_ENV') as Environment;
  }

  /**
   * Universal TypeORM configuration for supported SQL databases.
   * Handles differences between file-based (sqlite, better-sqlite3) and server-based drivers.
   */
  public get typeOrmConfig(): TypeOrmModuleOptions {
    const type = this.getOrThrow('DB_TYPE') as SupportedSqlDbType;

    // Base config shared across all DB types
    // Do not load migrations at runtime to avoid requiring TS files in Node
    const common: Partial<TypeOrmModuleOptions> = { type };

    if (type === 'sqlite' || type === 'better-sqlite3') {
      return {
        ...common,
        database: this.getOrThrow('DB_DATABASE'),
      } as unknown as TypeOrmModuleOptions;
    }

    // Server-based SQL drivers
    return {
      ...common,
      host: this.getOrThrow('DB_HOST'),
      port: Number(this.getOrThrow('DB_PORT')),
      username: this.getOrThrow('DB_USERNAME'),
      password: this.getOrThrow('DB_PASSWORD'),
      database: this.getOrThrow('DB_DATABASE'),
    } as TypeOrmModuleOptions;
  }
}
