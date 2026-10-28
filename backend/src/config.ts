import dotenv from 'dotenv';
dotenv.config();

export const PORT = process.env.PORT || 5001;
export const MONGODB_URI = process.env.MONGODB_URI || '';
export const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173';
export const JWT_SECRET = process.env.JWT_SECRET || 'lifebridge_jwt_secret_dev_key_must_change_in_production_9941';
export const NODE_ENV = process.env.NODE_ENV || 'development';
