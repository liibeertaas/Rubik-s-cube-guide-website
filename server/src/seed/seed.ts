import mongoose from 'mongoose';
import { connectDb } from '../config/db.js';
import { invertAlg } from '../lib/cubeAlg.js';
import { AlgCaseModel } from '../models/AlgCase.js';
import { MethodModel } from '../models/Method.js';
import { StageModel } from '../models/Stage.js';
import { CFOP_STAGES } from './cfopStages.js';
import { F2L_CASES } from './f2lData.js';
import { LBL_CASES, LBL_STAGES } from './lblData.js';
import { OLL_CASES } from './ollData.js';
import { PLL_CASES } from './pllData.js';

async function seedMethods() {
  await MethodModel.findOneAndUpdate(
    { slug: 'lbl' },
    {
      slug: 'lbl',
      name: { uk: 'Пошаровий метод', en: 'Layer-by-Layer' },
      summary: {
        uk: "Найпростіший спосіб зібрати кубик пошарово — знизу вгору, без запам'ятовування великої кількості алгоритмів.",
        en: 'The simplest way to solve the cube layer by layer, without memorizing many algorithms.',
      },
      order: 1,
    },
    { upsert: true, setDefaultsOnInsert: true },
  );

  await MethodModel.findOneAndUpdate(
    { slug: 'cfop' },
    {
      slug: 'cfop',
      name: { uk: 'CFOP (Фрідріх)', en: 'CFOP (Fridrich)' },
      summary: {
        uk: 'Швидкісний метод: Хрест, F2L, OLL, PLL. Вимагає запам\'ятовування алгоритмів.',
        en: 'A speedsolving method: Cross, F2L, OLL, PLL. Requires memorizing algorithms.',
      },
      order: 2,
      prerequisiteSlug: 'lbl',
    },
    { upsert: true, setDefaultsOnInsert: true },
  );
}

async function seedPllStage() {
  await StageModel.findOneAndUpdate(
    { methodSlug: 'cfop', slug: 'pll' },
    {
      methodSlug: 'cfop',
      slug: 'pll',
      title: { uk: 'PLL — перестановка останнього шару', en: 'PLL — Permute Last Layer' },
      order: 4,
      theory: {
        uk: '## PLL\n\nОстанній крок CFOP: після орієнтації останнього шару (OLL) потрібно переставити кути й ребра верхньої грані на свої місця. Існує 21 випадок PLL. Більшість кейсів вимагає розпізнати, які кути/ребра вже на місці, і, за потреби, зробити AUF (поворот верхньої грані) перед стартом та після завершення алгоритму.',
        en: '## PLL\n\nThe final CFOP step: after orienting the last layer (OLL), permute its corners and edges into place. There are 21 PLL cases. Most cases require recognizing which pieces are already correct, and applying an AUF (top-face turn) before and/or after the algorithm.',
      },
      tips: {
        uk: 'Групуй кейси за типом: лише ребра (Ua, Ub, H, Z), лише кути (Aa, Ab, E), решта — комбіновані. Це спрощує розпізнавання.',
        en: 'Group cases by type: edges-only (Ua, Ub, H, Z), corners-only (Aa, Ab, E), the rest are combined swaps. This makes recognition easier.',
      },
    },
    { upsert: true, setDefaultsOnInsert: true },
  );
}

async function seedPllCases() {
  for (const [index, seed] of PLL_CASES.entries()) {
    const setupAlg = await invertAlg(seed.alg);

    await AlgCaseModel.findOneAndUpdate(
      { caseId: seed.caseId },
      {
        methodSlug: 'cfop',
        stageSlug: 'pll',
        group: 'PLL',
        caseId: seed.caseId,
        name: seed.name,
        order: index + 1,
        algs: [{ notation: seed.alg, isRecommended: true }],
        setupAlg,
        setupAnchor: 'end',
        stickering: 'PLL',
        visualization: '2D-LL',
        recognition: seed.recognition,
        difficulty: seed.difficulty,
        tags: seed.tags,
      },
      { upsert: true, setDefaultsOnInsert: true },
    );
  }
}

async function seedCfopStages() {
  for (const stage of CFOP_STAGES) {
    await StageModel.findOneAndUpdate(
      { methodSlug: 'cfop', slug: stage.slug },
      { methodSlug: 'cfop', ...stage },
      { upsert: true, setDefaultsOnInsert: true },
    );
  }
}

async function seedF2lCases() {
  for (const [index, seed] of F2L_CASES.entries()) {
    const setupAlg = await invertAlg(seed.alg);

    await AlgCaseModel.findOneAndUpdate(
      { caseId: seed.caseId },
      {
        methodSlug: 'cfop',
        stageSlug: 'f2l',
        group: 'F2L',
        caseId: seed.caseId,
        name: seed.name,
        order: index + 1,
        algs: [{ notation: seed.alg, isRecommended: true }],
        setupAlg,
        setupAnchor: 'end',
        stickering: 'LS',
        visualization: '3D',
        recognition: seed.recognition,
        difficulty: seed.difficulty,
        tags: seed.tags,
      },
      { upsert: true, setDefaultsOnInsert: true },
    );
  }
}

async function seedOllCases() {
  for (const [index, seed] of OLL_CASES.entries()) {
    const setupAlg = await invertAlg(seed.alg);

    await AlgCaseModel.findOneAndUpdate(
      { caseId: seed.caseId },
      {
        methodSlug: 'cfop',
        stageSlug: 'oll',
        group: 'OLL',
        caseId: seed.caseId,
        name: seed.name,
        order: index + 1,
        algs: [{ notation: seed.alg, isRecommended: true }],
        setupAlg,
        setupAnchor: 'end',
        stickering: 'OLL',
        visualization: '2D-LL',
        recognition: seed.recognition,
        difficulty: seed.difficulty,
        tags: seed.tags,
      },
      { upsert: true, setDefaultsOnInsert: true },
    );
  }
}

async function seedLblStages() {
  for (const stage of LBL_STAGES) {
    await StageModel.findOneAndUpdate(
      { methodSlug: 'lbl', slug: stage.slug },
      { methodSlug: 'lbl', ...stage },
      { upsert: true, setDefaultsOnInsert: true },
    );
  }
}

async function seedLblCases() {
  const orderByStage = new Map<string, number>();

  for (const seed of LBL_CASES) {
    const order = (orderByStage.get(seed.stageSlug) ?? 0) + 1;
    orderByStage.set(seed.stageSlug, order);

    const setupAlg = seed.setupAlg ?? (await invertAlg(seed.alg));

    await AlgCaseModel.findOneAndUpdate(
      { caseId: seed.caseId },
      {
        methodSlug: 'lbl',
        stageSlug: seed.stageSlug,
        group: seed.group,
        caseId: seed.caseId,
        name: seed.name,
        order,
        algs: [{ notation: seed.alg, isRecommended: true }],
        setupAlg,
        setupAnchor: 'end',
        stickering: seed.stickering,
        visualization: seed.visualization,
        recognition: seed.recognition,
        difficulty: seed.difficulty,
        tags: seed.tags,
      },
      { upsert: true, setDefaultsOnInsert: true },
    );
  }
}

async function main() {
  await connectDb();
  console.log('Connected to MongoDB');

  await seedMethods();
  await seedPllStage();
  await seedPllCases();
  await seedCfopStages();
  await seedF2lCases();
  await seedOllCases();
  await seedLblStages();
  await seedLblCases();

  const totalStages = 1 + CFOP_STAGES.length + LBL_STAGES.length;
  const totalCases = PLL_CASES.length + F2L_CASES.length + OLL_CASES.length + LBL_CASES.length;
  console.log(`Seeded 2 methods, ${totalStages} stages, ${totalCases} cases.`);

  await mongoose.disconnect();
}

main().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
