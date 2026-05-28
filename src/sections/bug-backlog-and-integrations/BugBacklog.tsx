import data from '@/../product/sections/bug-backlog-and-integrations/data.json';
import { BugBacklog } from './components/BugBacklog';

export default function BugBacklogPreview() {
  return (
    <BugBacklog
      issues={data.issues as any}
      onPushToDiscord={(id) => console.log(`Pushing issue ${id} to Discord`)}
      onCreateJiraTicket={(id) => console.log(`Creating JIRA ticket for ${id}`)}
      onReactivate={(id) => console.log(`Re-activating issue ${id}`)}
      onDelete={(id) => console.log(`Deleting issue ${id}`)}
      onSearch={(q) => console.log(`Searching backlog for: ${q}`)}
    />
  );
}
