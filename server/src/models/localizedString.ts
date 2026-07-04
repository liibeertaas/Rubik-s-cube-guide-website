import { Schema } from 'mongoose';
import type { LocalizedString } from '@cubic/shared';

export const localizedStringSchema = new Schema<LocalizedString>(
  {
    uk: { type: String, required: true },
    en: { type: String, required: true },
  },
  { _id: false },
);
