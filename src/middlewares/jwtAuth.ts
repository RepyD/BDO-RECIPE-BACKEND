import type { NextFunction, Request, Response } from 'express';
import { AuthService } from '../services/AuthService';

export function createJwtAuthMiddleware(authService: AuthService) {
  return (req: Request, res: Response, next: NextFunction): void => {
    const header = req.headers.authorization;
    if (!header?.startsWith('Bearer ')) {
      res.status(401).json({ message: 'Missing or invalid Authorization header' });
      return;
    }

    const token = header.slice('Bearer '.length).trim();
    if (!token) {
      res.status(401).json({ message: 'Missing token' });
      return;
    }

    try {
      const { userId, username } = authService.verifyAccessToken(token);
      req.auth = { userId, username };
      next();
    } catch {
      res.status(401).json({ message: 'Invalid or expired token' });
    }
  };
}
