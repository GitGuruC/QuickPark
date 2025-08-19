import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({
    origin: 'http://localhost:3001',  // Разрешаем доступ только с фронтенда (локально на порту 3001)
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],  // Разрешаем основные методы
    allowedHeaders: ['Content-Type'],  // Разрешаем заголовок Content-Type
  });
  await app.listen(3000);
}
bootstrap();