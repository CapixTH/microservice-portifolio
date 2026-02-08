import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { Logger } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: '*',
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });

  const config = new DocumentBuilder()
    .setTitle('microservice-portifolio')
    .setDescription(
      'API para receber dados de formulário de contato e encaminhar, de forma formatada, para o e-mail configurado. Ideal para integração com portfólios e páginas pessoais.',
    )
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
