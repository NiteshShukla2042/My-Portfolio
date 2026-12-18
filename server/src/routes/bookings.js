import { Router } from 'express';
import mongoose from 'mongoose';
import { Booking, serializeBooking } from '../models/Booking.js';
import { validateBookingPayload } from '../utils/validators.js';

export const bookingsRouter = Router();

bookingsRouter.post('/', async (req, res, next) => {
  try {
    const validation = validateBookingPayload(req.body);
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
          'Database connection is unavailable. Configure MONGODB_URI in server/.env to save bookings.',
      });
    }

    const booking = await Booking.create({
      ...validation.data,
      paymentStatus: 'pending',
    });

    return res.status(201).json({
      ok: true,
      message: 'Booking created with pending payment.',
      booking: serializeBooking(booking),
    });
  } catch (error) {
    return next(error);
  }
});

bookingsRouter.get('/:bookingId', async (req, res, next) => {
  try {
    const { bookingId } = req.params;
    if (!mongoose.isValidObjectId(bookingId)) {
      return res.status(400).json({
        ok: false,
        message: 'Invalid booking ID.',
      });
    }

    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        ok: false,
        message:
          'Database connection is unavailable. Configure MONGODB_URI in server/.env.',
      });
    }

    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({
        ok: false,
        message: 'Booking not found.',
      });
    }

    return res.status(200).json({
      ok: true,
      booking: serializeBooking(booking),
    });
  } catch (error) {
    return next(error);
  }
});
