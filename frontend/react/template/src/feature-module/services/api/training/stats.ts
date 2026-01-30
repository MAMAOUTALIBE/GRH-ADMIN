import axios from "axios";

export interface TrainingStats {
  formations_total: number;
  sessions_active: number;
  enrollments_month: number;
  completion_rate: number;
  certificates_generated: number;
  budget_used: number;
  currency?: string;
  period_start?: string;
  period_end?: string;
}

const STATS_URL = "/api/v1/training/stats/";

export const getTrainingStats = (period: string = "month") =>
  axios.get<TrainingStats>(STATS_URL, { params: { period } }).then((res) => res.data);

export const trainingStatsApi = {
  getTrainingStats,
};
