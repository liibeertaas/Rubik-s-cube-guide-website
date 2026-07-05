import cors from 'cors';
import express from 'express';
import { env } from './config/env.js';
import { casesRouter } from './routes/cases.js';
import { healthRouter } from './routes/health.js';
import { methodsRouter } from './routes/methods.js';
import { sitemapRouter } from './routes/sitemap.js';
import { stagesRouter } from './routes/stages.js';

export function createApp() {
  const app = express();

  // Correct req.protocol/req.get('host') behind a reverse proxy (nginx,
  // Render, Railway, etc.) — needed for sitemap.xml to emit real URLs.
  app.set('trust proxy', 1);

  app.use(cors({ origin: env.clientUrl }));
  app.use(express.json());

  app.use('/api/health', healthRouter);
  app.use('/api/methods', methodsRouter);
  app.use('/api/stages', stagesRouter);
  app.use('/api/cases', casesRouter);
  app.use('/', sitemapRouter);

  app.use((req, res) => {
    res.status(404).json({ error: `Not found: ${req.method} ${req.path}` });
  });

  return app;
}
