import { model, Schema, type InferSchemaType } from 'mongoose';

const progressSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, required: true, ref: 'User' },
    caseId: { type: String, required: true },
    learned: { type: Boolean, required: true, default: true },
    // SM-2 spaced-repetition state; absent until the case is first reviewed
    // in the trainer. Kept separate from `learned`, which stays a manual flag.
    srs: {
      type: new Schema(
        {
          repetitions: { type: Number, required: true },
          easiness: { type: Number, required: true },
          intervalDays: { type: Number, required: true },
          dueAt: { type: Date, required: true },
        },
        { _id: false },
      ),
      required: false,
    },
  },
  { timestamps: true },
);

progressSchema.index({ userId: 1, caseId: 1 }, { unique: true });

export type ProgressDoc = InferSchemaType<typeof progressSchema>;

export const ProgressModel = model('Progress', progressSchema);
