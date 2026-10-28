import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { PORT, CLIENT_URL, NODE_ENV } from './config';
import { connectDB, getDBStatus } from './db';
import { errorHandler } from './middleware/errorHandler';

import authRoutes from './routes/authRoutes';
import studentRoutes from './routes/studentRoutes';
import legalRoutes from './routes/legalRoutes';
import reportRoutes from './routes/reportRoutes';
import searchRoutes from './routes/searchRoutes';

const app = express();

// Trust reverse proxy headers (Render, Heroku, Nginx) for accurate protocol detection and secure cookies
app.set('trust proxy', 1);

// Security HTTP headers
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
    contentSecurityPolicy: false // Handled by frontend client
  })
);

// Allowed origins for local development
const devOrigins = [
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:3000',
  'http://localhost:5001'
];

// Parse CLIENT_URL (supports single origin or comma-separated origins, stripping trailing slashes)
const configuredClientOrigins = CLIENT_URL
  ? CLIENT_URL.split(',').map((u) => u.trim().replace(/\/+$/, '')).filter(Boolean)
  : [];

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (e.g. mobile apps, curl, Postman, health check monitoring)
      if (!origin) return callback(null, true);

      const normalizedOrigin = origin.trim().replace(/\/+$/, '');

      if (NODE_ENV === 'production') {
        // In production, allow exact frontend origin(s) configured via CLIENT_URL
        if (configuredClientOrigins.includes(normalizedOrigin)) {
          return callback(null, true);
        }
        return callback(null, false);
      }

      // In development / testing, allow configured CLIENT_URL or common localhost dev origins
      if (configuredClientOrigins.includes(normalizedOrigin) || devOrigins.includes(normalizedOrigin)) {
        return callback(null, true);
      }

      return callback(null, true);
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
  })
);

// Request parsers
app.use(cookieParser());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Health Check Endpoint (safe: never leaks credentials or internal secrets)
app.get('/api/health', (req, res) => {
  const dbStatus = getDBStatus();
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    environment: NODE_ENV,
    database: {
      connected: dbStatus.isConnected,
      source: dbStatus.dbSource
    },
    service: 'LifeBridge Full-Stack Platform API',
    version: '1.0.0'
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/students', studentRoutes);
app.use('/api/legal', legalRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/search', searchRoutes);

// Fallback 404 for unhandled API routes
app.use('/api/*', (req, res) => {
  res.status(404).json({
    success: false,
    message: `API endpoint '${req.originalUrl}' not found.`
  });
});

// Centralized error handler
app.use(errorHandler);

// Start server
async function startServer() {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`===============================================`);
      console.log(` LifeBridge API Server running on port ${PORT}`);
      console.log(` Environment: ${NODE_ENV}`);
      console.log(` Health check: http://localhost:${PORT}/api/health`);
      console.log(`===============================================`);
    });
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
}

startServer();
