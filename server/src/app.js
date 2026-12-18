import cors from 'cors';
import express from 'express';
import { env } from './config/env.js';
import { bookingsRouter } from './routes/bookings.js';
import { contactRouter } from './routes/contact.js';
import { healthRouter } from './routes/health.js';
import { paymentsRouter } from './routes/payments.js';

export function createApp() {
  const app = express();

  app.use(
    cors({
      origin(origin, callback) {
        if (!origin || env.clientOrigins.includes(origin)) {
          callback(null, true);
          return;
        }
        const error = new Error('CORS origin not allowed.');
        error.statusCode = 403;
        callback(error);
      },
      methods: ['GET', 'POST', 'OPTIONS'],
    })
  );

  app.use(express.json({ limit: '100kb' }));

  app.use('/api/health', healthRouter);
  app.use('/api/bookings', bookingsRouter);
  app.use('/api/contact', contactRouter);
  app.use('/api/payments', paymentsRouter);

  app.use((_req, res) => {
    res.status(404).json({
      ok: false,
      message: 'API route not found.',
    });
  });

  app.use((error, _req, res, _next) => {
    if (error?.type === 'entity.parse.failed') {
      return res.status(400).json({
        ok: false,
        message: 'Invalid JSON request body.',
      });
    }

    if (error?.name === 'ValidationError') {
      const errors = Object.fromEntries(
        Object.entries(error.errors || {}).map(([field, detail]) => [
          field,
          detail.message,
        ])
      );
      return res.status(400).json({
        ok: false,
        message: 'Validation failed.',
        errors,
      });
    }

    const statusCode = error?.statusCode || 500;
    const message =
      statusCode >= 500 ? 'Internal server error.' : error.message;

    if (statusCode >= 500) {
      console.error('[server] Unhandled error:', error);
    }

    return res.status(statusCode).json({
      ok: false,
      message,
    });
  });

  return app;
}
