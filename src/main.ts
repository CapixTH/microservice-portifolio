import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { Logger } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = new DocumentBuilder()
    .setTitle('Minha API')
    .setDescription('Documentação da API')
    .setVersion('1.0')
    // .addBearerAuth() // se usar JWT
    .build();

  const document = SwaggerModule.createDocument(app, config);

  SwaggerModule.setup('docs', app, document);

  await app.listen(3000);
  Logger.log(`Servidor rodando em http://localhost:3000`, 'NestApplication');
  Logger.log(
    `Swagger disponível em http://localhost:3000/docs`,
    'NestApplication',
  );
}
bootstrap();
