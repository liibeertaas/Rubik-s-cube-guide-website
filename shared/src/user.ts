export interface UserDTO {
  id: string;
  email: string;
  createdAt: string;
}

export interface ProgressGroupStat {
  learned: number;
  total: number;
}

export interface ProgressStatsDTO {
  totalLearned: number;
  totalCases: number;
  byMethod: Record<string, ProgressGroupStat>;
  byStage: Record<string, ProgressGroupStat>;
}

/** Self-assessment after a trainer review, mapped to SM-2 quality scores. */
export type ReviewGrade = 'again' | 'hard' | 'good';

export interface ReviewStateDTO {
  caseId: string;
  repetitions: number;
  intervalDays: number;
  /** ISO timestamp of when this case is next due for review. */
  dueAt: string;
}
