import { Router } from 'express';
import { getDatabaseStatus } from '../config/db.js';
import { env } from '../config/env.js';
import { isRazorpayConfigured } from '../config/razorpay.js';

export const healthRouter = Router();

healthRouter.get('/', (_req, res) => {
  res.status(200).json({
    ok: true,
    status: 'ok',
    service: 'myportfolio-server',
    database: getDatabaseStatus(Boolean(env.mongodbUri)),
    razorpay: {
      configured: isRazorpayConfigured(),
    },
    timestamp: new Date().toISOString(),
  });
});
