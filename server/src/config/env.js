import dotenv from 'dotenv';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Load server/.env regardless of the process working directory.
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const jwtSecret = process.env.JWT_SECRET?.trim() || '';
const hasSecureSecret = jwtSecret.length >= 32
  && !/^(replace-with-|change-?me|insecure-|test[-_]|example[-_])/i.test(jwtSecret)
  && new Set(jwtSecret).size >= 8;
if (!hasSecureSecret && process.env.NODE_ENV === 'production') {
  throw new Error('Set JWT_SECRET to a strong random value of at least 32 characters');
}

export const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  isProd: process.env.NODE_ENV === 'production',
  port: Number(process.env.PORT) || 5000,
  jwtSecret: hasSecureSecret ? jwtSecret : '',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  admin: {
    email: process.env.ADMIN_EMAIL || 'admin@shonagarments.com',
    username: process.env.ADMIN_USERNAME || 'admin',
  },
  whatsappNumber: process.env.WHATSAPP_NUMBER || '',
  uploadDir: process.env.UPLOAD_DIR || './uploads',
  clientOrigin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
};
