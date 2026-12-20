import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { rateLimit } from 'express-rate-limit';
import { z } from 'zod';
import { env } from '../config/env.js';
import { prisma } from '../lib/prisma.js';
import { ApiError, asyncHandler } from '../utils/http.js';

const credentials = z.object({
  identifier: z.string().trim().min(1).max(254),
  password: z.string().min(1).refine(value => Buffer.byteLength(value) <= 72),
}).strict();
const claims = { issuer: 'shona-garments', audience: 'admin' };
const publicFields = { id: true, username: true, email: true };

export const limitLogin = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  skipSuccessfulRequests: true,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many login attempts. Try again later.' },
});

export const login = asyncHandler(async (req, res) => {
  if (!env.jwtSecret) throw new ApiError(503, 'Configure JWT_SECRET to enable admin access');
  const input = credentials.safeParse(req.body);
  if (!input.success) throw new ApiError(400, 'Enter a valid username or email and password');
  const { identifier, password } = input.data;
  // This store has one owner. Check the password even on a wrong identifier.
  const account = await prisma.admin.findFirst({ orderBy: { id: 'asc' } });
  const matches = account && await bcrypt.compare(password, account.passwordHash);
  if (!matches || password === 'ChangeMe!2024' ||
      (identifier !== account.username && identifier.toLowerCase() !== account.email.toLowerCase())) {
    throw new ApiError(401, 'Invalid credentials');
  }
  const { id, username, email, updatedAt } = account;
  const token = jwt.sign({ version: updatedAt.getTime() }, env.jwtSecret, {
    ...claims, algorithm: 'HS256', subject: String(id), expiresIn: env.jwtExpiresIn,
  });
  res.json({ token, admin: { id, username, email } });
});

export const requireAdmin = asyncHandler(async (req, res, next) => {
  const token = /^Bearer ([^\s]+)$/i.exec(req.get('authorization') || '')?.[1];
  const unauthorized = new ApiError(401, 'Please sign in again');
  if (!token || !env.jwtSecret) throw unauthorized;
  let payload;
  try {
    payload = jwt.verify(token, env.jwtSecret, { ...claims, algorithms: ['HS256'] });
  } catch {
    throw unauthorized;
  }
  const id = Number(payload.sub);
  if (!Number.isSafeInteger(id) || id < 1 || id > 2147483647 || !payload.exp) throw unauthorized;
  const account = await prisma.admin.findUnique({
    where: { id }, select: { ...publicFields, updatedAt: true },
  });
  if (!account || account.updatedAt.getTime() !== payload.version) throw unauthorized;
  const { updatedAt, ...admin } = account;
  req.admin = admin;
  next();
});

// Rotating the single account's version invalidates its outstanding JWTs.
export const logout = asyncHandler(async (req, res) => {
  await prisma.admin.update({ where: { id: req.admin.id }, data: { updatedAt: new Date() } });
  res.json({ ok: true });
});
