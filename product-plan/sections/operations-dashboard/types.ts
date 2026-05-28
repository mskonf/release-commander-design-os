export interface MetricItem {
  label: string;
  count: number;
  color: 'rose' | 'orange' | 'amber' | 'cyan' | 'slate';
}

export interface OperationsDashboardProps {
  readinessScore: number;
  status: string;
  metrics: {
    blockers: number;
    pending: number;
    unassigned: number;
    totalItems: number;
  };
  priorityDistribution: MetricItem[];
  history: { timestamp: string; score: number }[];
  
  /**
   * Callback when a specific metric card is clicked
   */
  onMetricClick?: (metric: string) => void;
  
  /**
   * Callback to refresh the dashboard data
   */
  onRefresh?: () => void;
}
