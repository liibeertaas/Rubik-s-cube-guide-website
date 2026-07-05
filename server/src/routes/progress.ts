import { Router } from 'express';
import { z } from 'zod';
import type { ProgressGroupStat, ProgressStatsDTO } from '@cubic/shared';
import { logAudit } from '../lib/auditLog.js';
import { requireAuth } from '../middleware/requireAuth.js';
import { AlgCaseModel } from '../models/AlgCase.js';
import { ProgressModel } from '../models/Progress.js';

export const progressRouter = Router();

progressRouter.use(requireAuth);

progressRouter.get('/', async (req, res) => {
  const entries = await ProgressModel.find({ userId: req.userId, learned: true }).lean();
  res.json({ caseIds: entries.map((e) => e.caseId) });
});

const setLearnedSchema = z.object({ learned: z.boolean() });

progressRouter.put('/:caseId', async (req, res) => {
  const parsed = setLearnedSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.flatten() });
    return;
  }

  const { caseId } = req.params;
  const exists = await AlgCaseModel.exists({ caseId });
  if (!exists) {
    res.status(404).json({ error: `Case not found: ${caseId}` });
    return;
  }

  await ProgressModel.findOneAndUpdate(
    { userId: req.userId, caseId },
    { learned: parsed.data.learned },
    { upsert: true, setDefaultsOnInsert: true },
  );
  await logAudit('progress_update', req, req.userId, { caseId, learned: parsed.data.learned });

  res.status(204).send();
});

progressRouter.get('/stats', async (req, res) => {
  const [learnedEntries, allCases] = await Promise.all([
    ProgressModel.find({ userId: req.userId, learned: true }).lean(),
    AlgCaseModel.find().select('caseId methodSlug stageSlug').lean(),
  ]);
  const learnedIds = new Set(learnedEntries.map((e) => e.caseId));

  const byMethod: Record<string, ProgressGroupStat> = {};
  const byStage: Record<string, ProgressGroupStat> = {};

  for (const c of allCases) {
    byMethod[c.methodSlug] ??= { learned: 0, total: 0 };
    byMethod[c.methodSlug].total++;
    if (learnedIds.has(c.caseId)) byMethod[c.methodSlug].learned++;

    const stageKey = `${c.methodSlug}/${c.stageSlug}`;
    byStage[stageKey] ??= { learned: 0, total: 0 };
    byStage[stageKey].total++;
    if (learnedIds.has(c.caseId)) byStage[stageKey].learned++;
  }

  const stats: ProgressStatsDTO = {
    totalLearned: learnedIds.size,
    totalCases: allCases.length,
    byMethod,
    byStage,
  };
  res.json(stats);
});
