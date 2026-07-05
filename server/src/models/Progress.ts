import { model, Schema, type InferSchemaType } from 'mongoose';

const progressSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, required: true, ref: 'User' },
    caseId: { type: String, required: true },
    learned: { type: Boolean, required: true, default: true },
  },
  { timestamps: true },
);

progressSchema.index({ userId: 1, caseId: 1 }, { unique: true });

export type ProgressDoc = InferSchemaType<typeof progressSchema>;

export const ProgressModel = model('Progress', progressSchema);
