import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger } from '@nestjs/common';
import { setupSwagger } from './config/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Setup Swagger
  setupSwagger(app);

  await app.listen(process.env.PORT ?? 3000);
  Logger.log(
    `Application is running on PORT ${process.env.PORT} on ${process.env.NODE_ENV} environment`,
  );
}
bootstrap();
