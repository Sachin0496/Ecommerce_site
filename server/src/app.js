import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import morgan from 'morgan';
import fs from 'node:fs';
import path from 'node:path';

import { env } from './config/env.js';
import { UPLOAD_ROOT, CLIENT_DIST } from './utils/paths.js';
import publicRoutes from './routes/public.js';
import adminRoutes from './routes/admin.js';
import { notFound, errorHandler } from './middleware/error.js';

export function createApp() {
  const app = express();
  app.set('trust proxy', 1);

  // Security headers. Disable CSP default that would block cross-origin images
  // in dev; configure a sensible cross-origin resource policy for /uploads.
  app.use(
    helmet({
      contentSecurityPolicy: false,
      crossOriginResourcePolicy: { policy: 'cross-origin' },
    })
  );

  app.use(
    cors({
      origin: env.isProd ? true : env.clientOrigin,
      credentials: true,
    })
  );

  app.use(express.json({ limit: '1mb' }));
  if (!env.isProd) app.use(morgan('dev'));

  // Serve uploaded images with long cache (filenames are content-unique).
  app.use(
    '/uploads',
    express.static(UPLOAD_ROOT, {
      maxAge: env.isProd ? '30d' : 0,
      index: false,
    })
  );

  // API
  app.get('/api/health', (req, res) => res.json({ ok: true }));
  app.use('/api', publicRoutes);
  app.use('/api/admin', adminRoutes);

  // 404 for unmatched /api routes
  app.use(notFound);

  // Production: serve built frontend + SPA fallback
  if (env.isProd && fs.existsSync(CLIENT_DIST)) {
    app.use(express.static(CLIENT_DIST, { maxAge: '7d', index: false }));
    app.get('*', (req, res) => {
      res.sendFile(path.join(CLIENT_DIST, 'index.html'));
    });
  }

  app.use(errorHandler);
  return app;
}
