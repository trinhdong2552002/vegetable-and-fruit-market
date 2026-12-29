import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';

// The bootstrap function initializes and starts the NestJS application.
async function initializeApplication() {
  // The application is created using the AppModule as the root module.
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: ['http://localhost:3001', 'http://localhost:3002'],
    credentials: true,
  });

  // Swagger configuration for API documentation
  const configSwagger = new DocumentBuilder()
    .setTitle('Vegetable and Fruit Market API')
    .setDescription(
      'Admin (/api/*) and Portal (/portal/*) APIs for Vegetable and Fruit Market.',
    )
    .setVersion('1.0')
    .build();

  // Create Swagger document
  const documentFactory = () =>
    SwaggerModule.createDocument(app, configSwagger);

  SwaggerModule.setup('api/docs', app, documentFactory());

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // The application listens on the specified port (default is 3000).
  await app.listen(process.env.PORT ?? 3000);
}
initializeApplication();
