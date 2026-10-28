import mongoose from 'mongoose';
import { MONGODB_URI, NODE_ENV } from './config';

let isConnected = false;
let dbSource = 'none';

export async function connectDB(): Promise<void> {
  if (isConnected) return;

  if (MONGODB_URI) {
    try {
      console.log('Connecting to provided MONGODB_URI...');
      await mongoose.connect(MONGODB_URI);
      isConnected = true;
      dbSource = 'MongoDB Atlas / External Database';
      console.log('Successfully connected to MongoDB Atlas / External Database');
      return;
    } catch (err: any) {
      console.error('Failed to connect to MONGODB_URI:', err?.message || err);
      if (NODE_ENV === 'production') {
        throw new Error(
          `[Database Error] Failed to connect to MongoDB Atlas in production: ${err?.message || err}. ` +
          `Please check your MONGODB_URI connection string and ensure Network Access in MongoDB Atlas permits 0.0.0.0/0.`
        );
      }
      console.log('Falling back to local in-memory database for seamless local development...');
    }
  } else {
    if (NODE_ENV === 'production') {
      throw new Error(
        '[Database Error] MONGODB_URI environment variable is required in production mode. ' +
        'Please configure your MongoDB Atlas connection string in the Render Dashboard Environment settings.'
      );
    }
    console.log('No MONGODB_URI provided in environment. Initializing local MongoDB storage...');
  }

  try {
    // @ts-ignore - optional development-only in-memory server
    const { MongoMemoryServer } = await import('mongodb-memory-server');
    const mongod = await MongoMemoryServer.create();
    const uri = mongod.getUri();
    await mongoose.connect(uri);
    isConnected = true;
    dbSource = 'Local In-Memory MongoDB (Development Mode)';
    console.log(`Connected to Local In-Memory MongoDB at ${uri}`);
  } catch (err) {
    console.error('Failed to initialize local MongoDB:', err);
    throw err;
  }
}

export function getDBStatus() {
  return {
    isConnected,
    readyState: mongoose.connection.readyState,
    dbSource,
    databaseName: mongoose.connection.name || 'lifebridge'
  };
}
