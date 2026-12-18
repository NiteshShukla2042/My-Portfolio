import mongoose from 'mongoose';

const READY_STATE_LABELS = {
  0: 'disconnected',
  1: 'connected',
  2: 'connecting',
  3: 'disconnecting',
};

/**
 * Return current Mongoose connection state without exposing credentials.
 */
export function getDatabaseStatus(isConfigured) {
  const readyState = mongoose.connection.readyState;
  return {
    configured: Boolean(isConfigured),
    connected: readyState === 1,
    state: READY_STATE_LABELS[readyState] || 'unknown',
  };
}

/**
 * Connect to MongoDB Atlas using MONGODB_URI.
 * Returns true when connected, false when skipped or failed.
 */
export async function connectDatabase(mongodbUri) {
  if (!mongodbUri) {
    console.warn('[db] MONGODB_URI is not set. Server running without database connection.');
    return false;
  }

  mongoose.set('bufferCommands', false);

  try {
    await mongoose.connect(mongodbUri, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log('[db] Connected to MongoDB.');
    return true;
  } catch (error) {
    console.error('[db] MongoDB connection failed:', error.message);
    return false;
  }
}

export async function disconnectDatabase() {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
}
