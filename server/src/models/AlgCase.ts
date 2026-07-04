import { model, Schema } from 'mongoose';
import type { AlgCaseDTO, AlgVariant } from '@cubic/shared';
import { localizedStringSchema } from './localizedString.js';

const algVariantSchema = new Schema<AlgVariant>(
  {
    notation: { type: String, required: true },
    comment: { type: localizedStringSchema },
    isRecommended: { type: Boolean, required: true, default: false },
  },
  { _id: false },
);

const algCaseSchema = new Schema<AlgCaseDTO>({
  methodSlug: { type: String, required: true },
  stageSlug: { type: String, required: true },
  group: { type: String, required: true },
  caseId: { type: String, required: true, unique: true },
  name: { type: localizedStringSchema, required: true },
  order: { type: Number, required: true },
  algs: { type: [algVariantSchema], required: true, validate: (v: AlgVariant[]) => v.length > 0 },
  setupAlg: { type: String, required: true },
  setupAnchor: { type: String, enum: ['start', 'end'], required: true },
  stickering: { type: String, enum: ['OLL', 'PLL', 'F2L', 'Cross', 'full'], required: true },
  visualization: { type: String, enum: ['3D', '2D-LL'], required: true },
  imageFallbackUrl: { type: String },
  recognition: { type: localizedStringSchema, required: true },
  difficulty: { type: Number, required: true, min: 1, max: 5 },
  tags: { type: [String], default: [] },
});

algCaseSchema.index({ methodSlug: 1, stageSlug: 1, group: 1 });

export const AlgCaseModel = model<AlgCaseDTO>('AlgCase', algCaseSchema);
