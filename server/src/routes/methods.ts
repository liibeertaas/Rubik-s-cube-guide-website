import { Router } from 'express';
import type { MethodDTO, StageDTO } from '@cubic/shared';
import { parseLang, stripMongoFields } from '../lib/localize.js';
import { MethodModel } from '../models/Method.js';
import { StageModel } from '../models/Stage.js';
import { localizeStage } from './stages.js';

export const methodsRouter = Router();

function toMethodDTO(doc: MethodDTO): MethodDTO {
  return {
    slug: doc.slug,
    name: doc.name,
    summary: doc.summary,
    order: doc.order,
    prerequisiteSlug: doc.prerequisiteSlug,
  };
}

function localizeMethod(method: MethodDTO, lang: ReturnType<typeof parseLang>) {
  if (!lang) return method;
  return { ...method, name: method.name[lang], summary: method.summary[lang] };
}

methodsRouter.get('/', async (req, res) => {
  const lang = parseLang(req.query.lang);
  const methods = await MethodModel.find().sort({ order: 1 }).lean<MethodDTO[]>();
  res.json(methods.map((m) => localizeMethod(toMethodDTO(m), lang)));
});

methodsRouter.get('/:slug', async (req, res) => {
  const lang = parseLang(req.query.lang);
  const method = await MethodModel.findOne({ slug: req.params.slug }).lean<MethodDTO | null>();
  if (!method) {
    res.status(404).json({ error: `Method not found: ${req.params.slug}` });
    return;
  }
  res.json(localizeMethod(toMethodDTO(method), lang));
});

methodsRouter.get('/:slug/stages', async (req, res) => {
  const lang = parseLang(req.query.lang);
  const stages = await StageModel.find({ methodSlug: req.params.slug })
    .sort({ order: 1 })
    .lean<StageDTO[]>();
  res.json(stages.map((stage) => localizeStage(stripMongoFields(stage), lang)));
});
