import { Router } from 'express';
import { z } from 'zod';
import { isLocale, type AlgCaseDTO } from '@cubic/shared';
import { parseLang, stripMongoFields } from '../lib/localize.js';
import { AlgCaseModel } from '../models/AlgCase.js';

export const casesRouter = Router();

const listQuerySchema = z.object({
  method: z.string().optional(),
  stage: z.string().optional(),
  group: z.string().optional(),
  /** Comma-separated caseIds — used by the global review page to fetch exactly the due cases. */
  ids: z.string().max(5000).optional(),
  lang: z.string().refine(isLocale).optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(200).default(50),
});

function localizeCase(algCase: AlgCaseDTO, lang: ReturnType<typeof parseLang>) {
  if (!lang) return algCase;
  return {
    ...algCase,
    name: algCase.name[lang],
    recognition: algCase.recognition[lang],
    algs: algCase.algs.map((variant) => ({
      ...variant,
      comment: variant.comment ? variant.comment[lang] : undefined,
    })),
  };
}

casesRouter.get('/', async (req, res) => {
  const parsed = listQuerySchema.safeParse(req.query);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.flatten() });
    return;
  }
  const { method, stage, group, ids, lang, page, limit } = parsed.data;

  const filter: Record<string, unknown> = {};
  if (method) filter.methodSlug = method;
  if (stage) filter.stageSlug = stage;
  if (group) filter.group = group;
  if (ids) filter.caseId = { $in: ids.split(',').slice(0, 200) };

  const [cases, total] = await Promise.all([
    AlgCaseModel.find(filter)
      .sort({ order: 1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean<AlgCaseDTO[]>(),
    AlgCaseModel.countDocuments(filter),
  ]);

  res.json({
    data: cases.map((c) => localizeCase(stripMongoFields(c), lang)),
    page,
    limit,
    total,
    totalPages: Math.ceil(total / limit),
  });
});

casesRouter.get('/:caseId', async (req, res) => {
  const lang = parseLang(req.query.lang);
  const algCase = await AlgCaseModel.findOne({ caseId: req.params.caseId }).lean<AlgCaseDTO | null>();
  if (!algCase) {
    res.status(404).json({ error: `Case not found: ${req.params.caseId}` });
    return;
  }
  res.json(localizeCase(stripMongoFields(algCase), lang));
});
