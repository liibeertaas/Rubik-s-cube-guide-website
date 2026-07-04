import { model, Schema } from 'mongoose';
import type { StageDTO } from '@cubic/shared';
import { localizedStringSchema } from './localizedString.js';

const stageSchema = new Schema<StageDTO>({
  methodSlug: { type: String, required: true },
  slug: { type: String, required: true },
  title: { type: localizedStringSchema, required: true },
  order: { type: Number, required: true },
  theory: { type: localizedStringSchema, required: true },
  tips: { type: localizedStringSchema, required: true },
});

stageSchema.index({ methodSlug: 1, slug: 1 }, { unique: true });

export const StageModel = model<StageDTO>('Stage', stageSchema);
