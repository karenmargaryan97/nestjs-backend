import { NestFactory } from '@nestjs/core';
import { AppModule } from '@modules/app-module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ConfigService } from '@modules/config/config-service';
import { Logger, PinoLogger } from 'nestjs-pino';
import { ExceptionFilter } from '@common/exceptions/exception-filter';
import { ValidationPipe } from '@common/pipes/validation-pipe';

export const swaggerOptions = new DocumentBuilder()
  .setTitle('Universal Nest.js Boilerplate')
  .setDescription('API layer of the application')
  .setVersion('0.1.0')
  .setExternalDoc('For more information', 'http://swagger.io')
  .addTag('api', 'application purpose')
  .addTag('Nest.js', 'Framework')
  .build();

void (async () => {
  const app = await NestFactory.create(AppModule, {
    bufferLogs: true,
  });

  app.useLogger(app.get(Logger));
  app.useGlobalFilters(new ExceptionFilter());
  app.useGlobalPipes(new ValidationPipe());

  app.setGlobalPrefix('api');
  app.enableCors({
    origin: '*',
    allowedHeaders: ['Content-Type', 'Authorization'],
  });

  SwaggerModule.setup(
    '/api/swagger',
    app,
    SwaggerModule.createDocument(app, swaggerOptions),
  );

  const config = app.get(ConfigService);
  const logger = await app.resolve(PinoLogger);
  await app.listen(config.port ?? 3000);

  logger.info(`Server is running on port ${config.port}`);
})();
