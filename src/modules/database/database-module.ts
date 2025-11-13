import { Module } from '@nestjs/common';
import { TypeOrmModule, type TypeOrmModuleOptions } from '@nestjs/typeorm';
import { ConfigService } from '../config/config-service';
import { UserEntity } from '@database/entities';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService): TypeOrmModuleOptions => ({
        ...configService.typeOrmConfig,
        synchronize: false,
        entities: [UserEntity],
      }),
    }),
  ],
})
export class DatabaseModule {}
