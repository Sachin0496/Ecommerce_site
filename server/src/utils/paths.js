import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { env } from '../config/env.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// server/ root (one level up from src/)
export const SERVER_ROOT = path.resolve(__dirname, '..', '..');

// Absolute upload directory; subfolders: products/, combos/, banners/
export const UPLOAD_ROOT = path.isAbsolute(env.uploadDir)
  ? env.uploadDir
  : path.resolve(SERVER_ROOT, env.uploadDir);

// Built frontend served in production
export const CLIENT_DIST = path.resolve(SERVER_ROOT, '..', 'client', 'dist');
