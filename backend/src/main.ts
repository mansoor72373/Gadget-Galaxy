import 'reflect-metadata';
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { appConfig } from './config/app.config';
import { ApiExceptionFilter } from './modules/shared/api-exception.filter';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api');
  app.enableCors({ origin: appConfig.frontendUrl, credentials: true });
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
  app.useGlobalFilters(new ApiExceptionFilter());
  const openApiConfig = new DocumentBuilder()
    .setTitle('Gadget Galaxy API')
    .setDescription('Catalog, customer accounts, verified product reviews, and order management for Gadget Galaxy.')
    .setVersion('1.0.0')
    .addBearerAuth({ type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }, 'bearer-session')
    .addCookieAuth('gadget_galaxy_session', { type: 'apiKey', in: 'cookie' }, 'cookie-session')
    .build();
  const openApiDocument = SwaggerModule.createDocument(app, openApiConfig, { deepScanRoutes: true });
  SwaggerModule.setup('docs', app, openApiDocument, {
    useGlobalPrefix: true,
    customSiteTitle: 'Gadget Galaxy API Docs',
    swaggerOptions: { persistAuthorization: true, displayRequestDuration: true, filter: true },
  });
  await app.listen(appConfig.port);
  console.log(`Gadget Galaxy API listening on http://localhost:${appConfig.port}/api`);
}

void bootstrap();
