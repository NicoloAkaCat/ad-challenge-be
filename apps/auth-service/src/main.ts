import { NestFactory } from '@nestjs/core';
import { AuthServiceModule } from './auth-service.module';
import { ConfigService } from '@nestjs/config';
import { Logger } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AuthServiceModule);

  const configService = app.get(ConfigService);
  const port = configService.getOrThrow<number>('AUTH_SERVICE_PORT');

  await app.listen(port);
  Logger.log(`Auth service listening on port ${port}`);
}
bootstrap();
