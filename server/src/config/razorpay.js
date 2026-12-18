import crypto from 'node:crypto';
import Razorpay from 'razorpay';
import { env } from './env.js';

let cachedClient = null;
let cachedKeyId = '';
let cachedKeySecret = '';

export function isRazorpayConfigured() {
  return Boolean(env.razorpayKeyId && env.razorpayKeySecret);
}

/**
 * Lazily instantiate the official Razorpay SDK client from environment variables.
 * Throws a 503 error when credentials are missing.
 */
export function getRazorpayClient() {
  if (!isRazorpayConfigured()) {
    const error = new Error(
      'Razorpay credentials are not configured. Set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in server/.env.'
    );
    error.statusCode = 503;
    throw error;
  }

  if (
    !cachedClient ||
    cachedKeyId !== env.razorpayKeyId ||
    cachedKeySecret !== env.razorpayKeySecret
  ) {
    cachedClient = new Razorpay({
      key_id: env.razorpayKeyId,
      key_secret: env.razorpayKeySecret,
    });
    cachedKeyId = env.razorpayKeyId;
    cachedKeySecret = env.razorpayKeySecret;
  }

  return cachedClient;
}

/**
 * Verify Razorpay Checkout signature using HMAC SHA-256 and timing-safe comparison.
 */
export function verifyRazorpaySignature({
  orderId,
  paymentId,
  signature,
  secret = env.razorpayKeySecret,
}) {
  if (
    typeof orderId !== 'string' ||
    typeof paymentId !== 'string' ||
    typeof signature !== 'string' ||
    typeof secret !== 'string' ||
    !orderId.trim() ||
    !paymentId.trim() ||
    !signature.trim() ||
    !secret.trim()
  ) {
    return false;
  }

  const normalizedSignature = signature.trim().toLowerCase();
  if (!/^[0-9a-f]{64}$/.test(normalizedSignature)) {
    return false;
  }

  const expectedHex = crypto
    .createHmac('sha256', secret.trim())
    .update(`${orderId.trim()}|${paymentId.trim()}`)
    .digest('hex');

  const expectedBuf = Buffer.from(expectedHex, 'hex');
  const receivedBuf = Buffer.from(normalizedSignature, 'hex');

  if (expectedBuf.length !== receivedBuf.length) {
    return false;
  }

  return crypto.timingSafeEqual(expectedBuf, receivedBuf);
}
