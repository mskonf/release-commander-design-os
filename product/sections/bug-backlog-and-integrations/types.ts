export type IssuePriority = 'P0-CRIT' | 'P1-HIGH' | 'P2-MED' | 'P3-LOW';

export interface User {
  name: string;
  avatar: string;
}

export interface BacklogIssue {
  id: string;
  title: string;
  description: string;
  priority: IssuePriority;
  status: string;
  reporter: User;
  isSyncedToDiscord: boolean;
  isSyncedToJira: boolean;
  createdAt: string;
}

export interface BugBacklogAndIntegrationsProps {
  issues: BacklogIssue[];
  
  /**
   * Callback to push an issue to Discord.
   * Button should show a checkmark and become disabled after success.
   */
  onPushToDiscord?: (issueId: string) => void;
  
  /**
   * Callback to create a JIRA ticket for an issue.
   * Button should show a checkmark and become disabled after success.
   */
  onCreateJiraTicket?: (issueId: string) => void;
  
  /**
   * Callback to move a bug back to the Active Release section.
   */
  onReactivate?: (issueId: string) => void;
  
  /**
   * Callback to permanently delete a bug from the backlog.
   */
  onDelete?: (issueId: string) => void;
  
  /**
   * Callback for fuzzy search query changes.
   */
  onSearch?: (query: string) => void;
}
