import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

const DEFAULT_PORT = 3000;
const API_PREFIX = 'api';

async function initializeApplication(): Promise<void> {
  const application = await NestFactory.create(AppModule);
  
  application.setGlobalPrefix(API_PREFIX);
  
  const port = process.env.PORT || DEFAULT_PORT;
  await application.listen(port);
  
  console.log(`Application démarrée sur le port ${port}`);
}

initializeApplication();
