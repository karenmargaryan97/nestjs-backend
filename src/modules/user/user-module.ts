import { Module } from '@nestjs/common';
import { UserService } from './user-service';
import { UserController } from './user-controller';
import { USER_REPOSITORY } from '@database/constants';
import { DataSource } from 'typeorm';
import { UserEntity } from '@database/entities';

@Module({
  controllers: [UserController],
  providers: [
    UserService,
    {
      provide: USER_REPOSITORY,
      useFactory: (dataSource: DataSource) =>
        dataSource.getRepository(UserEntity),
      inject: [DataSource],
    },
  ],
})
export class UserModule {}
