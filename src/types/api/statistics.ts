// Wire format — matches the live API exactly (confirmed against a real
// GET /api/statistics response). Only api/ should import this.
export interface ApiStatistics {
  total: number;
  idle: number;
  en_route: number;
  delivered: number;
  average_speed: number;
  timestamp: string;
}

export interface ApiStatisticsResponse {
  success: true;
  data: ApiStatistics;
}
