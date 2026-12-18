import { Router } from 'express';
import mongoose from 'mongoose';
import { ContactMessage } from '../models/ContactMessage.js';
import { validateContactPayload } from '../utils/validators.js';

export const contactRouter = Router();

contactRouter.post('/', async (req, res, next) => {
  try {
    const validation = validateContactPayload(req.body);
    if (!validation.valid) {
      return res.status(400).json({
        ok: false,
        message: 'Validation failed.',
        errors: validation.errors,
      });
    }

    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        ok: false,
        message:
          'Database connection is unavailable. Configure MONGODB_URI to save messages.',
      });
    }

    const saved = await ContactMessage.create(validation.data);

    return res.status(201).json({
      ok: true,
      message: 'Contact message received.',
      contact: {
        id: saved._id,
        name: saved.name,
        email: saved.email,
        subject: saved.subject,
        message: saved.message,
        createdAt: saved.createdAt,
      },
    });
  } catch (error) {
    return next(error);
  }
});
