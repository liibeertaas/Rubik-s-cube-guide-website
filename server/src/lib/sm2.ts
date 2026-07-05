import type { ReviewGrade } from '@cubic/shared';

export interface Sm2State {
  repetitions: number;
  easiness: number;
  intervalDays: number;
}

const GRADE_QUALITY: Record<ReviewGrade, number> = {
  again: 2,
  hard: 3,
  good: 5,
};

const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * Classic SM-2, condensed to the three grades the trainer exposes.
 * A failed review ('again') resets repetitions and keeps the card due
 * immediately, so it stays in the session's pool until graded >= 'hard'.
 */
export function applySm2(state: Sm2State | undefined, grade: ReviewGrade): Sm2State & { dueAt: Date } {
  const quality = GRADE_QUALITY[grade];
  let { repetitions, easiness, intervalDays } = state ?? { repetitions: 0, easiness: 2.5, intervalDays: 0 };

  if (quality < 3) {
    repetitions = 0;
    intervalDays = 0;
  } else {
    repetitions += 1;
    if (repetitions === 1) intervalDays = 1;
    else if (repetitions === 2) intervalDays = 6;
    else intervalDays = Math.round(intervalDays * easiness);
  }

  easiness = Math.max(1.3, easiness + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)));

  return { repetitions, easiness, intervalDays, dueAt: new Date(Date.now() + intervalDays * DAY_MS) };
}
