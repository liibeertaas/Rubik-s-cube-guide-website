import { Router } from 'express';
import type { StageDTO } from '@cubic/shared';
import { parseLang, stripMongoFields } from '../lib/localize.js';
import { StageModel } from '../models/Stage.js';

export const stagesRouter = Router();

export function localizeStage(stage: StageDTO, lang: ReturnType<typeof parseLang>) {
  if (!lang) return stage;
  return { ...stage, title: stage.title[lang], theory: stage.theory[lang], tips: stage.tips[lang] };
}

stagesRouter.get('/:methodSlug/:stageSlug', async (req, res) => {
  const lang = parseLang(req.query.lang);
  const stage = await StageModel.findOne({
    methodSlug: req.params.methodSlug,
    slug: req.params.stageSlug,
  }).lean<StageDTO | null>();

  if (!stage) {
    res.status(404).json({ error: `Stage not found: ${req.params.methodSlug}/${req.params.stageSlug}` });
    return;
  }

  res.json(localizeStage(stripMongoFields(stage), lang));
});
