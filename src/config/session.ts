import session from 'express-session';
import type { Env } from './env';

export function createSessionMiddleware(env: Env): session.SessionOptions {
  return {
    name: 'bdo.sid',
    secret: env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: env.NODE_ENV === 'production',
      sameSite: env.NODE_ENV === 'production' ? 'strict' : 'lax',
      maxAge: 1000 * 60 * 60 * 24 * 7, // 7 days
    },
  };
}
