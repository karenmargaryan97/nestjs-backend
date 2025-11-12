import { Controller, Get } from '@nestjs/common';
import { ConfigService } from '@modules/config/config-service';

@Controller('rest')
export class RestController {
  constructor(private readonly configService: ConfigService) {}

  @Get()
  getMockData() {
    const someEnv = this.configService.environment;

    return {
      environment: someEnv,
      port: this.configService.typeOrmConfig,
      message: 'This is mock data',
      data: [1, 2, 3, 4, 5],
    };
  }
}
