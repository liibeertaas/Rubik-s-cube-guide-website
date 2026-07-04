import cors from 'cors';
import express from 'express';
import { env } from './config/env.js';
import { casesRouter } from './routes/cases.js';
import { healthRouter } from './routes/health.js';
import { methodsRouter } from './routes/methods.js';
import { stagesRouter } from './routes/stages.js';

export function createApp() {
  const app = express();

  app.use(cors({ origin: env.clientUrl }));
  app.use(express.json());

  app.use('/api/health', healthRouter);
  app.use('/api/methods', methodsRouter);
  app.use('/api/stages', stagesRouter);
  app.use('/api/cases', casesRouter);

  app.use((req, res) => {
    res.status(404).json({ error: `Not found: ${req.method} ${req.path}` });
  });

  return app;
}
