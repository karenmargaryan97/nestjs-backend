import { Module } from '@nestjs/common';
import { ConfigModule } from '@modules/config/config-module';
import { RestModule } from '@modules/rest/rest-module';
import { HealthModule } from '@modules/health/health-module';
import { LoggerModule } from '@modules/logger/logger-module';
import { DatabaseModule } from '@modules/database/database-module';
import { UserModule } from './user/user-module';

@Module({
  imports: [
    ConfigModule,
    RestModule,
    HealthModule,
    LoggerModule,
    DatabaseModule,
    UserModule,
  ],
})
export class AppModule {}
