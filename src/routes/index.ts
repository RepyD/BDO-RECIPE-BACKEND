import { Router as createRouter } from 'express';
import type { AuthController } from '../controllers/AuthController';
import type { AlchemyBrewingController } from '../controllers/AlchemyBrewingController';
import type { AuthService } from '../services/AuthService';
import { createAuthRoutes } from './authRoutes';
import { createAlchemyRoutes } from './alchemyRoutes';
import { healthRouter } from './healthRoutes';
import { createJwtAuthMiddleware } from '../middlewares/jwtAuth';

export function createApiRouter(
  authController: AuthController,
  authService: AuthService,
  alchemyBrewingController: AlchemyBrewingController,
) {
  const api = createRouter();

  api.use(healthRouter);
  api.use('/auth', createAuthRoutes(authController, authService));

  const requireJwt = createJwtAuthMiddleware(authService);
  api.use('/alchemy', requireJwt, createAlchemyRoutes(alchemyBrewingController));

  api.get('/private/ping', requireJwt, (_req, res) => {
    res.json({ message: 'pong', scope: 'jwt' });
  });

  return api;
}
