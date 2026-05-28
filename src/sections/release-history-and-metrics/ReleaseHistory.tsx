import data from '@/../product/sections/release-history-and-metrics/data.json';
import { ReleaseHistory } from './components/ReleaseHistory';

export default function ReleaseHistoryPreview() {
  return (
    <ReleaseHistory
      metrics={data.metrics}
      releases={data.releases as any}
      trends={data.trends as any}
      onCreateRelease={(v, n) => console.log(`Creating release ${v} with notes: ${n}`)}
      onViewDetails={(v) => console.log(`Viewing details for ${v}`)}
      onSetActive={(v) => console.log(`Setting ${v} as Active`)}
      onMarkCompleted={(v) => console.log(`Marking ${v} as Completed`)}
      onSearch={(q) => console.log(`Searching for: ${q}`)}
      onStatusFilter={(s) => console.log(`Filtering by status: ${s}`)}
    />
  );
}
