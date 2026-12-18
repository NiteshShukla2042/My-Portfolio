import 'dotenv/config';

const DEFAULT_ORIGINS = [
  'http://localhost:5173',
  'http://127.0.0.1:5173',
];

function parseClientOrigins(raw) {
  if (!raw || !raw.trim()) {
    return DEFAULT_ORIGINS;
  }

  return raw
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);
}

export const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT) || 5000,
  mongodbUri: (process.env.MONGODB_URI || '').trim(),
  clientOrigins: parseClientOrigins(process.env.CLIENT_ORIGIN),
  razorpayKeyId: (process.env.RAZORPAY_KEY_ID || '').trim(),
  razorpayKeySecret: (process.env.RAZORPAY_KEY_SECRET || '').trim(),
};
