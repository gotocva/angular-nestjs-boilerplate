import { NestFactory } from '@nestjs/core';
import { Logger, ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AppModule } from './app.module';
import type { AppConfiguration } from './config';

async function bootstrap(): Promise<void> {
  const logger = new Logger('Bootstrap');

  const app = await NestFactory.create(AppModule, {
    logger: process.env.NODE_ENV === 'test' ? false : ['log', 'error', 'warn', 'debug', 'verbose'],
  });

  const configService = app.get(ConfigService<AppConfiguration, true>);
  const port = configService.get('port', { infer: true });
  const nodeEnv = configService.get('nodeEnv', { infer: true });
  const frontendUrl = configService.get('frontendUrl', { infer: true });

  // Enable CORS
  app.enableCors({
    origin: [frontendUrl],
    credentials: true,
  });

  // Enable graceful shutdown hooks
  app.enableShutdownHooks();

  // Global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  await app.listen(port);

  logger.log(`Application running on port ${port} in ${nodeEnv} mode`);
}

bootstrap().catch((error: Error) => {
  const logger = new Logger('Bootstrap');
  logger.error(`Failed to start application: ${error.message}`);
  process.exit(1);
});
