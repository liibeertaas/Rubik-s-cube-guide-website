import { Router } from 'express';
import { z } from 'zod';
import type { ProgressGroupStat, ProgressStatsDTO, ReviewStateDTO } from '@cubic/shared';
import { logAudit } from '../lib/auditLog.js';
import { applySm2 } from '../lib/sm2.js';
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

progressRouter.get('/reviews', async (req, res) => {
  const entries = await ProgressModel.find({ userId: req.userId, srs: { $exists: true } }).lean();
  const reviews: ReviewStateDTO[] = entries.map((e) => ({
    caseId: e.caseId,
    repetitions: e.srs!.repetitions,
    intervalDays: e.srs!.intervalDays,
    dueAt: e.srs!.dueAt.toISOString(),
  }));
  res.json({ reviews });
});

const reviewSchema = z.object({ grade: z.enum(['again', 'hard', 'good']) });

progressRouter.post('/:caseId/review', async (req, res) => {
  const parsed = reviewSchema.safeParse(req.body);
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

  const entry = await ProgressModel.findOne({ userId: req.userId, caseId });
  const next = applySm2(entry?.srs ?? undefined, parsed.data.grade);

  await ProgressModel.findOneAndUpdate(
    { userId: req.userId, caseId },
    {
      $set: { srs: next },
      // Reviewing a case must not implicitly mark it "learned" — that flag
      // stays a deliberate user action on the stage page.
      $setOnInsert: { learned: false },
    },
    { upsert: true },
  );
  await logAudit('review', req, req.userId, { caseId, grade: parsed.data.grade });

  const state: ReviewStateDTO = {
    caseId,
    repetitions: next.repetitions,
    intervalDays: next.intervalDays,
    dueAt: next.dueAt.toISOString(),
  };
  res.json(state);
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
