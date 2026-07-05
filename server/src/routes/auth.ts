import bcrypt from 'bcryptjs';
import { Router, type Response } from 'express';
import rateLimit from 'express-rate-limit';
import { z } from 'zod';
import type { UserDTO } from '@cubic/shared';
import { env } from '../config/env.js';
import { logAudit } from '../lib/auditLog.js';
import { signToken, verifyToken } from '../lib/jwt.js';
import { requireAuth } from '../middleware/requireAuth.js';
import { UserModel, type UserDoc } from '../models/User.js';

export const authRouter = Router();

const credentialsSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(8).max(200),
});

// Generous but real: slows down credential-stuffing/brute-force without
// getting in the way of a normal person mistyping their password a few times.
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,
});

const COOKIE_NAME = 'token';
const COOKIE_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;

function setAuthCookie(res: Response, token: string) {
  res.cookie(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: env.isProduction,
    maxAge: COOKIE_MAX_AGE_MS,
  });
}

function toUserDTO(user: UserDoc & { _id: unknown; createdAt: Date }): UserDTO {
  return { id: String(user._id), email: user.email, createdAt: user.createdAt.toISOString() };
}

authRouter.post('/register', authLimiter, async (req, res) => {
  const parsed = credentialsSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.flatten() });
    return;
  }
  const { email, password } = parsed.data;

  const existing = await UserModel.findOne({ email });
  if (existing) {
    res.status(409).json({ error: 'Email already registered' });
    return;
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const user = await UserModel.create({ email, passwordHash });

  const token = signToken({ userId: user._id.toString() });
  setAuthCookie(res, token);
  await logAudit('register', req, user._id.toString());

  res.status(201).json(toUserDTO(user));
});

authRouter.post('/login', authLimiter, async (req, res) => {
  const parsed = credentialsSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.flatten() });
    return;
  }
  const { email, password } = parsed.data;

  const user = await UserModel.findOne({ email });
  const valid = user ? await bcrypt.compare(password, user.passwordHash) : false;

  if (!user || !valid) {
    await logAudit('login_failed', req, undefined, { email });
    res.status(401).json({ error: 'Invalid email or password' });
    return;
  }

  const token = signToken({ userId: user._id.toString() });
  setAuthCookie(res, token);
  await logAudit('login', req, user._id.toString());

  res.json(toUserDTO(user));
});

// Deliberately not behind requireAuth: clearing a cookie is idempotent, and a
// user whose token already expired must still be able to log out (a 401 here
// would strand the client in a logged-in-looking state).
authRouter.post('/logout', async (req, res) => {
  const token = req.cookies?.token as string | undefined;
  const payload = token ? verifyToken(token) : null;
  res.clearCookie(COOKIE_NAME);
  if (payload) await logAudit('logout', req, payload.userId);
  res.status(204).send();
});

authRouter.get('/me', requireAuth, async (req, res) => {
  const user = await UserModel.findById(req.userId);
  if (!user) {
    res.status(401).json({ error: 'User not found' });
    return;
  }
  res.json(toUserDTO(user));
});
