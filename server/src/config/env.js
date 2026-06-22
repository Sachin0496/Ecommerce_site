import dotenv from 'dotenv';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Load server/.env regardless of the process working directory.
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const required = ['JWT_SECRET'];
for (const key of required) {
  if (!process.env[key]) {
    // Fail loud in production, warn in dev.
    const msg = `Missing required env var: ${key}`;
    if (process.env.NODE_ENV === 'production') throw new Error(msg);
    console.warn(`[env] ${msg} — using insecure dev fallback.`);
  }
}

export const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  isProd: process.env.NODE_ENV === 'production',
  port: Number(process.env.PORT) || 5000,
  jwtSecret: process.env.JWT_SECRET || 'insecure-dev-secret',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  admin: {
    email: process.env.ADMIN_EMAIL || 'admin@shonagarments.com',
    username: process.env.ADMIN_USERNAME || 'admin',
    password: process.env.ADMIN_PASSWORD || 'ChangeMe!2024',
  },
  whatsappNumber: process.env.WHATSAPP_NUMBER || '',
  uploadDir: process.env.UPLOAD_DIR || './uploads',
  clientOrigin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
};
