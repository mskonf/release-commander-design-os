import data from '@/../product/sections/operations-dashboard/data.json';
import { OperationsDashboard } from './components/OperationsDashboard';

export default function OperationsDashboardPreview() {
  return (
    <OperationsDashboard
      readinessScore={data.readinessScore}
      status={data.status}
      metrics={data.metrics}
      priorityDistribution={data.priorityDistribution as any}
      history={data.history}
      onMetricClick={(metric) => console.log(`Metric clicked: ${metric}`)}
      onRefresh={() => console.log('Refreshing dashboard data...')}
    />
  );
}
