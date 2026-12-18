import crypto from 'node:crypto';
import mongoose from 'mongoose';
import { SERVICES_MAP, TIME_SLOTS } from '../config/services.js';

function generateBookingReference() {
  const year = new Date().getFullYear();
  const suffix = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `MP-${year}-${suffix}`;
}

const bookingSchema = new mongoose.Schema(
  {
    bookingReference: {
      type: String,
      required: true,
      unique: true,
      default: generateBookingReference,
    },
    fullName: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 120,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      maxlength: 254,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
      maxlength: 25,
    },
    service: {
      type: String,
      required: true,
      enum: Object.keys(SERVICES_MAP),
    },
    serviceName: {
      type: String,
      required: true,
      trim: true,
    },
    amount: {
      type: Number,
      required: true,
      min: 0,
    },
    currency: {
      type: String,
      default: 'INR',
      enum: ['INR'],
    },
    bookingDate: {
      type: String,
      required: true,
      match: /^\d{4}-\d{2}-\d{2}$/,
    },
    preferredTime: {
      type: String,
      required: true,
      enum: TIME_SLOTS,
    },
    description: {
      type: String,
      trim: true,
      default: '',
      maxlength: 2000,
    },
    paymentStatus: {
      type: String,
      default: 'pending',
      enum: ['pending', 'paid', 'failed'],
    },
    razorpayOrderId: {
      type: String,
      trim: true,
      index: true,
    },
    razorpayPaymentId: {
      type: String,
      trim: true,
      unique: true,
      sparse: true,
    },
    razorpaySignature: {
      type: String,
      trim: true,
      select: false,
    },
    paymentFailureReason: {
      type: String,
      trim: true,
      default: '',
      maxlength: 500,
    },
    paidAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

export const Booking = mongoose.model('Booking', bookingSchema);

export function serializeBooking(booking) {
  return {
    id: booking._id.toString(),
    bookingReference: booking.bookingReference,
    fullName: booking.fullName,
    email: booking.email,
    phone: booking.phone,
    service: booking.service,
    serviceName: booking.serviceName,
    amount: booking.amount,
    currency: booking.currency,
    bookingDate: booking.bookingDate,
    preferredTime: booking.preferredTime,
    description: booking.description,
    paymentStatus: booking.paymentStatus,
    razorpayOrderId: booking.razorpayOrderId || null,
    paidAt: booking.paidAt || null,
    createdAt: booking.createdAt,
  };
}
