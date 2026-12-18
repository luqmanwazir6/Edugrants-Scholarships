import path from 'node:path';
import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import { connectDatabase } from './config/db.js';
import adminRoutes from './routes/adminRoutes.js';
import publicRoutes from './routes/publicRoutes.js';

if (!process.env.VERCEL) {
  dotenv.config();
}

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN ? process.env.CLIENT_ORIGIN.split(',') : true,
    credentials: true,
  }),
);
app.use(express.json({ limit: '15mb' }));
app.use(express.urlencoded({ extended: true, limit: '15mb' }));

if (!process.env.VERCEL) {
  app.use('/uploads', express.static(path.resolve(process.cwd(), 'uploads')));
}

app.use('/api', async (req, res, next) => {
  if (req.path === '/health' || req.path === '/uploads') {
    return next();
  }
  try {
    await connectDatabase();
    return next();
  } catch (err) {
    return next(err);
  }
});

app.use('/api', publicRoutes);
app.use('/api/admin', adminRoutes);

app.use((err, _req, res, _next) => {
  console.error('[API Error]', err);
  const status = err.status || 500;
  res.status(status).json({
    code: err.code || 'SERVER_ERROR',
    message: err.message || 'Internal server error',
  });
});

export default app;
