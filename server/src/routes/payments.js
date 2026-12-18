import { Router } from 'express';
import mongoose from 'mongoose';
import { env } from '../config/env.js';
import {
  getRazorpayClient,
  isRazorpayConfigured,
  verifyRazorpaySignature,
} from '../config/razorpay.js';
import { resolveService } from '../config/services.js';
import { Booking, serializeBooking } from '../models/Booking.js';

export const paymentsRouter = Router();

function cleanString(value) {
  return typeof value === 'string' ? value.trim() : '';
}

/**
 * Expose only public Razorpay configuration (Key ID, never Key Secret).
 */
paymentsRouter.get('/config', (_req, res) => {
  res.status(200).json({
    ok: true,
    razorpayConfigured: isRazorpayConfigured(),
    keyId: env.razorpayKeyId || null,
  });
});

/**
 * Create a Razorpay order using server-side pricing for an existing pending booking.
 */
paymentsRouter.post('/create-order', async (req, res, next) => {
  try {
    const bookingId = cleanString(req.body?.bookingId);
    if (!bookingId || !mongoose.isValidObjectId(bookingId)) {
      return res.status(400).json({
        ok: false,
        message: 'A valid bookingId is required.',
      });
    }

    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        ok: false,
        message:
          'Database connection is unavailable. Configure MONGODB_URI in server/.env.',
      });
    }

    if (!isRazorpayConfigured()) {
      return res.status(503).json({
        ok: false,
        message:
          'Razorpay credentials are not configured. Set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in server/.env.',
      });
    }

    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({
        ok: false,
        message: 'Booking not found.',
      });
    }

    if (booking.paymentStatus === 'paid') {
      return res.status(409).json({
        ok: false,
        alreadyPaid: true,
        message: 'This booking has already been paid.',
        booking: serializeBooking(booking),
      });
    }

    const service = resolveService(booking.service);
    if (!service) {
      return res.status(400).json({
        ok: false,
        message: 'Booking references an unsupported service.',
      });
    }

    const amountInPaise = service.amount * 100;
    const razorpay = getRazorpayClient();

    const order = await razorpay.orders.create({
      amount: amountInPaise,
      currency: service.currency,
      receipt: booking.bookingReference,
      notes: {
        bookingId: booking._id.toString(),
        service: service.id,
      },
    });

    booking.amount = service.amount;
    booking.serviceName = service.name;
    booking.razorpayOrderId = order.id;
    booking.paymentStatus = 'pending';
    booking.paymentFailureReason = '';
    await booking.save();

    return res.status(200).json({
      ok: true,
      keyId: env.razorpayKeyId,
      order: {
        id: order.id,
        amount: order.amount,
        currency: order.currency,
        receipt: order.receipt,
      },
      booking: serializeBooking(booking),
    });
  } catch (error) {
    return next(error);
  }
});

/**
 * Verify Razorpay HMAC SHA-256 signature and mark booking as paid atomically.
 */
paymentsRouter.post('/verify', async (req, res, next) => {
  try {
    const bookingId = cleanString(req.body?.bookingId);
    const orderId = cleanString(req.body?.razorpay_order_id);
    const paymentId = cleanString(req.body?.razorpay_payment_id);
    const signature = cleanString(req.body?.razorpay_signature);

    if (!bookingId || !mongoose.isValidObjectId(bookingId)) {
      return res.status(400).json({
        ok: false,
        message: 'A valid bookingId is required.',
      });
    }

    if (!orderId || !paymentId || !signature) {
      return res.status(400).json({
        ok: false,
        message:
          'razorpay_order_id, razorpay_payment_id, and razorpay_signature are required.',
      });
    }

    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        ok: false,
        message:
          'Database connection is unavailable. Configure MONGODB_URI in server/.env.',
      });
    }

    if (!isRazorpayConfigured()) {
      return res.status(503).json({
        ok: false,
        message:
          'Razorpay credentials are not configured. Set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in server/.env.',
      });
    }

    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({
        ok: false,
        message: 'Booking not found.',
      });
    }

    if (booking.paymentStatus === 'paid') {
      return res.status(409).json({
        ok: false,
        alreadyPaid: true,
        message: 'Payment has already been verified for this booking.',
        booking: serializeBooking(booking),
      });
    }

    if (!booking.razorpayOrderId || booking.razorpayOrderId !== orderId) {
      return res.status(400).json({
        ok: false,
        message: 'Order ID does not match this booking.',
      });
    }

    const isValidSignature = verifyRazorpaySignature({
      orderId,
      paymentId,
      signature,
    });

    if (!isValidSignature) {
      booking.paymentStatus = 'failed';
      booking.paymentFailureReason = 'Invalid payment signature.';
      await booking.save();

      return res.status(400).json({
        ok: false,
        message:
          'Payment signature verification failed. Booking has not been confirmed.',
      });
    }

    const duplicatePayment = await Booking.findOne({
      razorpayPaymentId: paymentId,
      _id: { $ne: booking._id },
    });

    if (duplicatePayment) {
      return res.status(409).json({
        ok: false,
        message: 'This Razorpay payment ID is already linked to another booking.',
      });
    }

    const updatedBooking = await Booking.findOneAndUpdate(
      {
        _id: booking._id,
        paymentStatus: { $ne: 'paid' },
        razorpayOrderId: orderId,
      },
      {
        $set: {
          paymentStatus: 'paid',
          razorpayPaymentId: paymentId,
          razorpaySignature: signature,
          paymentFailureReason: '',
          paidAt: new Date(),
        },
      },
      { new: true }
    );

    if (!updatedBooking) {
      return res.status(409).json({
        ok: false,
        alreadyPaid: true,
        message: 'Booking payment state changed concurrently. Please refresh.',
      });
    }

    return res.status(200).json({
      ok: true,
      message: 'Payment verified and booking confirmed.',
      booking: serializeBooking(updatedBooking),
    });
  } catch (error) {
    return next(error);
  }
});

/**
 * Record failed or cancelled checkout attempts without downgrading paid bookings.
 */
paymentsRouter.post('/failure', async (req, res, next) => {
  try {
    const bookingId = cleanString(req.body?.bookingId);
    const reason = cleanString(req.body?.reason).slice(0, 500);
    const orderId = cleanString(req.body?.orderId);

    if (!bookingId || !mongoose.isValidObjectId(bookingId)) {
      return res.status(400).json({
        ok: false,
        message: 'A valid bookingId is required.',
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

    if (booking.paymentStatus === 'paid') {
      return res.status(409).json({
        ok: false,
        alreadyPaid: true,
        message: 'Booking is already paid and cannot be marked as failed.',
        booking: serializeBooking(booking),
      });
    }

    if (orderId && booking.razorpayOrderId && booking.razorpayOrderId !== orderId) {
      return res.status(400).json({
        ok: false,
        message: 'Order ID does not match this booking.',
      });
    }

    booking.paymentStatus = 'failed';
    booking.paymentFailureReason = reason || 'Payment was cancelled or failed.';
    await booking.save();

    return res.status(200).json({
      ok: true,
      message: 'Payment failure recorded. You can safely retry checkout.',
      booking: serializeBooking(booking),
    });
  } catch (error) {
    return next(error);
  }
});
