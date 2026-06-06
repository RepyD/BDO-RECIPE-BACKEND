import { timingSafeEqual } from 'crypto';
import jwt, { type Secret, type SignOptions } from 'jsonwebtoken';
import type { Env } from '../config/env';
import { UserRepository } from '../repositories/UserRepository';

export type LoginResult = {
  token: string;
  expiresIn: string;
  authenticated: true;
  user: {
    id: number;
    username: string;
    createdAt: Date;
    updatedAt: Date;
  };
};

export class AuthService {
  constructor(
    private readonly env: Env,
    private readonly users: UserRepository,
  ) {}

  private safePasskeyEqual(provided: string, expected: string): boolean {
    const a = Buffer.from(provided, 'utf8');
    const b = Buffer.from(expected, 'utf8');
    if (a.length !== b.length) {
      return false;
    }
    return timingSafeEqual(a, b);
  }

  async loginWithPasskey(passkey: string): Promise<LoginResult | null> {
    if (!this.safePasskeyEqual(passkey, this.env.APP_PASSKEY)) {
      return null;
    }

    const user =
      (await this.users.findByUsername('Adventurer')) ??
      (await this.users.findById(1));

    if (!user) {
      throw new Error('Default user not found. Run database migrations.');
    }

    const secret: Secret = this.env.JWT_SECRET;
    const options: SignOptions = {
      expiresIn: this.env.JWT_EXPIRES_IN as NonNullable<SignOptions['expiresIn']>,
    };
    const token = jwt.sign({ sub: String(user.id), username: user.username }, secret, options);

    return {
      token,
      expiresIn: this.env.JWT_EXPIRES_IN,
      authenticated: true,
      user: {
        id: user.id,
        username: user.username,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
    };
  }

  verifyAccessToken(token: string): { userId: number; username: string } {
    const decoded = jwt.verify(token, this.env.JWT_SECRET) as jwt.JwtPayload;
    const userId = Number(decoded.sub);
    if (!Number.isFinite(userId) || !decoded.username || typeof decoded.username !== 'string') {
      throw new Error('Invalid token payload');
    }
    return { userId, username: decoded.username };
  }
}
