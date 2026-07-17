import { NestFactory } from '@nestjs/core';

import { AppModule } from './app.module';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);

  const port = process.env.API_PORT ?? 4000;
  const host = process.env.API_HOST ?? '0.0.0.0';

  await app.listen(port, host);
}

void bootstrap();
