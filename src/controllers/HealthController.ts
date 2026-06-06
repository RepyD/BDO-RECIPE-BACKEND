import type { Request, Response } from 'express';

export function health(_req: Request, res: Response): void {
  res.json({ status: 'ok' });
}

export function version(_req: Request, res: Response): void {
  res.json({ version: '1.0.0' });
}
