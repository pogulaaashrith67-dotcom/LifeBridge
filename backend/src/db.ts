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
    } catch (err) {
      console.error('Failed to connect to MONGODB_URI:', err);
      console.log('Falling back to local in-memory database for seamless local development...');
    }
  } else {
    console.log('No MONGODB_URI provided in environment. Initializing local MongoDB storage...');
  }

  try {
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
