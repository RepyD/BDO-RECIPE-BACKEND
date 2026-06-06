import { Router as createRouter } from 'express';
import { health, version } from '../controllers/HealthController';

export const healthRouter = createRouter();

healthRouter.get('/health', health);
healthRouter.get('/version', version);
