export interface MetricSeriesPoint {
  x: number | string;
  y: number;
}

export interface Metric {
  id: string;
  name: string;
  currentDay: number;
  yesterday: number;
  weekDay: number;
  changePercent: number;
  trend: MetricSeriesPoint[];
}

