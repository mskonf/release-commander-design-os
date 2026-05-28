import data from '@/../product/sections/active-release-management/data.json';
import { IssueDashboard } from './components/IssueDashboard';
import type { IssueStatus } from '@/../product/sections/active-release-management/types';

export default function IssueDashboardPreview() {
  return (
    <IssueDashboard
      stats={data.stats}
      issues={data.issues as any}
      activities={data.activities as any}
      onStatusChange={(id, status) => console.log(`Status changed for ${id}: ${status}`)}
      onAssign={(id, userId) => console.log(`Assigned ${id} to ${userId}`)}
      onCreateJiraTicket={(id) => console.log(`Creating JIRA ticket for ${id}`)}
      onPushToDiscord={(id) => console.log(`Pushing ${id} to Discord`)}
      onSearch={(query) => console.log(`Searching for: ${query}`)}
    />
  );
}
