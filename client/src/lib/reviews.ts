import type { ReviewStateDTO } from '@cubic/shared';

export function isReviewDue(review: ReviewStateDTO): boolean {
  return new Date(review.dueAt).getTime() <= Date.now();
}

/** Earliest upcoming (not yet due) review among the given states, if any. */
export function nextDueDate(reviews: Iterable<ReviewStateDTO>): Date | undefined {
  let min: number | undefined;
  for (const review of reviews) {
    if (isReviewDue(review)) continue;
    const time = new Date(review.dueAt).getTime();
    if (min === undefined || time < min) min = time;
  }
  return min !== undefined ? new Date(min) : undefined;
}
