import 'reflect-metadata';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import session from 'express-session';
import AppDataSource from './config/data-source';
import { getCorsOrigins, loadEnv } from './config/env';
import { createSessionMiddleware } from './config/session';
import { AuthController } from './controllers/AuthController';
import { AlchemyBrewingController } from './controllers/AlchemyBrewingController';
import { UserRepository } from './repositories/UserRepository';
import { AlchemyMasteryBuffRepository } from './repositories/AlchemyMasteryBuffRepository';
import { AlchemyRecipeRepository } from './repositories/AlchemyRecipeRepository';
import { BaseMaterialRepository } from './repositories/BaseMaterialRepository';
import { createApiRouter } from './routes';
import { AuthService } from './services/AuthService';
import { AlchemyBrewingService } from './services/AlchemyBrewingService';
import { errorHandler } from './middlewares/errorHandler';

async function bootstrap(): Promise<void> {
  const env = loadEnv();
  await AppDataSource.initialize();

  const userRepository = new UserRepository();
  const authService = new AuthService(env, userRepository);
  const authController = new AuthController(authService);
  const alchemyRecipeRepository = new AlchemyRecipeRepository();
  const alchemyMasteryBuffRepository = new AlchemyMasteryBuffRepository();
  const baseMaterialRepository = new BaseMaterialRepository();
  const alchemyBrewingService = new AlchemyBrewingService(
    alchemyRecipeRepository,
    alchemyMasteryBuffRepository,
    baseMaterialRepository,
  );
  const alchemyBrewingController = new AlchemyBrewingController(alchemyBrewingService);
  const apiRouter = createApiRouter(authController, authService, alchemyBrewingController);

  const app = express();
  app.set('trust proxy', 1);
  app.use(
    cors({
      origin: getCorsOrigins(),
      credentials: true,
    }),
  );
  app.use(express.json());
  app.use(cookieParser());
  app.use(session(createSessionMiddleware(env)));
  app.use('/api', apiRouter);
  app.use(errorHandler);

  app.listen(env.PORT, () => {
    console.log(`API listening on http://localhost:${env.PORT}/api`);
  });
}

bootstrap().catch((err: unknown) => {
  console.error('Failed to start server', err);
  process.exit(1);
});
