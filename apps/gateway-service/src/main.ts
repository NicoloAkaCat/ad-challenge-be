import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const configService = app.get(ConfigService);
  const port = configService.getOrThrow<number>('GATEWAY_SERVICE_PORT');

  const swaggerConfig = new DocumentBuilder()
    .setTitle('AD Challenge')
    .setDescription('APIs that satisfy the challenge requests')
    .setVersion('1.0')
    .build();
  const documentFactory = () =>
    SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('swagger', app, documentFactory);

  await app.listen(port);
  Logger.log(`Gateway service listening on port ${port}`);
}
bootstrap();
