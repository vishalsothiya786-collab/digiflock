import mongoose from 'mongoose';

let connected = false;

/**
 * Tries to connect once, quickly. The site must keep working without MongoDB,
 * so a failure is logged and reported by /api/health — it never crashes the API.
 */
export async function connectDB(uri) {
  if (!uri) {
    console.warn('[db] MONGODB_URI not set — contact form will use the file fallback.');
    return false;
  }
  try {
    mongoose.set('strictQuery', true);
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
    connected = true;
    console.log('[db] MongoDB connected');
    mongoose.connection.on('disconnected', () => {
      connected = false;
      console.warn('[db] MongoDB disconnected — falling back to file storage.');
    });
    mongoose.connection.on('connected', () => {
      connected = true;
    });
  } catch (err) {
    connected = false;
    console.warn(`[db] MongoDB unavailable (${err.message.split('\n')[0]}). Using file fallback.`);
  }
  return connected;
}

export const isDBConnected = () => connected && mongoose.connection.readyState === 1;
