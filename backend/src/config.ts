import dotenv from 'dotenv';
dotenv.config();

export const NODE_ENV = process.env.NODE_ENV || 'development';
export const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 5001;
export const MONGODB_URI = (process.env.MONGODB_URI || '').trim();
export const CLIENT_URL = (process.env.CLIENT_URL || 'http://localhost:5173').trim();

const DEV_JWT_FALLBACK = 'lifebridge_jwt_secret_dev_key_must_change_in_production_9941';

// Enforce strong JWT secret in production mode
if (NODE_ENV === 'production') {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.trim() === '' || secret === DEV_JWT_FALLBACK || secret.trim().length < 16) {
    throw new Error(
      '[Config Error] A secure, random JWT_SECRET environment variable (at least 16 characters) is required in production mode. Please configure JWT_SECRET in your Render Dashboard Environment settings.'
    );
  }
}

export const JWT_SECRET = process.env.JWT_SECRET || DEV_JWT_FALLBACK;
