import { LoggerModule as PinoLoggerModule } from 'nestjs-pino';
import { Module } from '@nestjs/common';

@Module({
  imports: [PinoLoggerModule.forRoot()],
})
export class LoggerModule {}
