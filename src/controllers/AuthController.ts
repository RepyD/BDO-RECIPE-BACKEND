import type { Request, Response } from 'express';
import { AuthService } from '../services/AuthService';

export class AuthController {
  constructor(private readonly auth: AuthService) {}

  login = async (req: Request, res: Response): Promise<void> => {
    const passkey = (req.body as { passkey?: string }).passkey;
    if (!passkey || typeof passkey !== 'string') {
      res.status(400).json({ message: 'passkey is required' });
      return;
    }

    try {
      const result = await this.auth.loginWithPasskey(passkey);
      if (!result) {
        res.status(401).json({ message: 'Invalid passkey' });
        return;
      }

      req.session.regenerate((err) => {
        if (err) {
          res.status(500).json({ message: 'Could not create session' });
          return;
        }
        req.session.authenticated = true;
        req.session.userId = result.user.id;
        req.session.username = result.user.username;
        res.status(200).json({
          token: result.token,
          expiresIn: result.expiresIn,
          authenticated: result.authenticated,
          user: result.user,
        });
      });
    } catch (e) {
      res.status(500).json({ message: e instanceof Error ? e.message : 'Login failed' });
    }
  };

  logout = (req: Request, res: Response): void => {
    req.session.destroy((err) => {
      if (err) {
        res.status(500).json({ message: 'Could not log out' });
        return;
      }
      res.clearCookie('bdo.sid');
      res.status(204).send();
    });
  };

  me = (req: Request, res: Response): void => {
    const auth = req.auth;
    if (!auth) {
      res.status(401).json({ message: 'Unauthorized' });
      return;
    }
    res.status(200).json({
      user: {
        id: auth.userId,
        username: auth.username,
      },
    });
  };
}
