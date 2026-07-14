import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import { SeedService } from './seed/seed.service';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api');
  app.enableCors({
    origin: process.env.CORS_ORIGIN?.split(',').map((v) => v.trim()) ?? true,
    credentials: true,
  });
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      transformOptions: { enableImplicitConversion: true },
    }),
  );

  const shouldSeed =
    process.env.SEED_ON_START !== 'false' &&
    process.env.SEED_ON_START !== '0';

  if (shouldSeed) {
    const seeder = app.get(SeedService);
    await seeder.seed();
  }

  const port = Number(process.env.PORT ?? 3001);
  await app.listen(port);
}

bootstrap();
