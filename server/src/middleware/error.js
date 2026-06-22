import { env } from '../config/env.js';

export function notFound(req, res, next) {
  if (req.path.startsWith('/api')) {
    return res.status(404).json({ error: 'Not found' });
  }
  next();
}

// Centralised error handler — never leak stack traces in production.
export function errorHandler(err, req, res, _next) {
  const status = err.status || 500;
  if (status >= 500) {
    console.error('[error]', err);
  }
  const body = { error: status >= 500 ? 'Something went wrong' : err.message };
  if (!env.isProd && status >= 500) body.detail = err.message;
  res.status(status).json(body);
}
