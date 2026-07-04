import { model, Schema } from 'mongoose';
import type { MethodDTO } from '@cubic/shared';
import { localizedStringSchema } from './localizedString.js';

const methodSchema = new Schema<MethodDTO>({
  slug: { type: String, required: true, unique: true },
  name: { type: localizedStringSchema, required: true },
  summary: { type: localizedStringSchema, required: true },
  order: { type: Number, required: true },
  prerequisiteSlug: { type: String },
});

export const MethodModel = model<MethodDTO>('Method', methodSchema);
