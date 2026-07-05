import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import { env } from './config/env.js';
import { authRouter } from './routes/auth.js';
import { casesRouter } from './routes/cases.js';
import { healthRouter } from './routes/health.js';
import { methodsRouter } from './routes/methods.js';
import { progressRouter } from './routes/progress.js';
import { sitemapRouter } from './routes/sitemap.js';
import { stagesRouter } from './routes/stages.js';

export function createApp() {
  const app = express();

  // Correct req.protocol/req.get('host') behind a reverse proxy (nginx,
  // Render, Railway, etc.) — needed for sitemap.xml to emit real URLs.
  app.set('trust proxy', 1);

  app.use(cors({ origin: env.clientUrl, credentials: true }));
  app.use(express.json());
  app.use(cookieParser());

  app.use('/api/health', healthRouter);
  app.use('/api/methods', methodsRouter);
  app.use('/api/stages', stagesRouter);
  app.use('/api/cases', casesRouter);
  app.use('/api/auth', authRouter);
  app.use('/api/progress', progressRouter);
  app.use('/', sitemapRouter);

  app.use((req, res) => {
    res.status(404).json({ error: `Not found: ${req.method} ${req.path}` });
  });

  return app;
}
