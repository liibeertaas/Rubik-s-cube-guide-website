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
