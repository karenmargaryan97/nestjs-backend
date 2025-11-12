import { Injectable } from '@nestjs/common';
import { ConfigService as NestConfigService } from '@nestjs/config';
import { DbType, Environment, TypeormConfig } from '@domains/config';

@Injectable()
export class ConfigService {
  constructor(private readonly nestConfig: NestConfigService) {}

  private getOrThrow(key: string): string {
    return this.nestConfig.getOrThrow<string>(key);
  }

  public get(key: string): string | undefined {
    return this.nestConfig.getOrThrow<string>(key);
  }

  public get port(): number {
    return Number(this.getOrThrow('PORT'));
  }

  public get environment(): Environment {
    return this.getOrThrow('NODE_ENV') as Environment;
  }

  public get typeOrmConfig(): TypeormConfig {
    return {
      type: this.getOrThrow('DB_TYPE') as DbType,
      host: this.getOrThrow('DB_HOST'),
      port: Number(this.getOrThrow('DB_PORT')),
      username: this.getOrThrow('DB_USERNAME'),
      password: this.getOrThrow('DB_PASSWORD'),
      database: this.getOrThrow('DB_DATABASE'),
    };
  }
}
