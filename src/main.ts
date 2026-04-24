import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { PrismaExceptionFilter } from './common/filters/prisma-exception.filter';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalFilters(new PrismaExceptionFilter); //registro global para capturar erros do prisma
  
  app.useGlobalPipes( //validação global
    new ValidationPipe({
      transform: true,
      whitelist: true
    })
  );

  app.enableCors({
    "origin": "*",
    "methods": "GET,HEAD,PUT,PATCH,POST,DELETE",
    "preflightContinue": false,
    "optionsSuccessStatus": 204,
  });


  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
