import type { Router } from 'express';
import { Router as createRouter } from 'express';
import type { AuthController } from '../controllers/AuthController';
import type { AuthService } from '../services/AuthService';
import { createJwtAuthMiddleware } from '../middlewares/jwtAuth';

export function createAuthRoutes(controller: AuthController, authService: AuthService): Router {
  const router = createRouter();
  const requireJwt = createJwtAuthMiddleware(authService);

  router.post('/login', (req, res) => void controller.login(req, res));
  router.post('/logout', (req, res) => controller.logout(req, res));
  router.get('/me', requireJwt, (req, res) => controller.me(req, res));

  return router;
}
