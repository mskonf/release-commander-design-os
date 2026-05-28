export type IssuePriority = 'P0-CRIT' | 'P1-HIGH' | 'P2-MED' | 'P3-LOW';

export type IssueStatus = 
  | 'Open' 
  | 'In-Progress' 
  | 'Code Review' 
  | 'DevTesting' 
  | 'QA' 
  | 'Verified In Dev' 
  | 'Verified In Staging/Done'
  | 'Not a Bug'
  | 'Next Sprint';

export interface User {
  name: string;
  avatar: string;
}

export interface Activity {
  id: string;
  issueId: string;
  type: 'status_change' | 'assignment' | 'discord_sync' | 'jira_export' | 'comment';
  user: string;
  details: string;
  timestamp: string;
}

export interface Issue {
  id: string;
  title: string;
  description: string;
  priority: IssuePriority;
  status: IssueStatus;
  reporter: User;
  assignees: User[];
  type?: 'UI' | 'Functional' | 'Performance' | 'Security' | 'Logic';
  module?: 'Admin Dashboard' | 'Checkout' | 'Attendee App' | 'Check-In App';
  detectedStage?: 'Dev' | 'Staging' | 'Prod';
  expectedDetectionStage?: 'Development' | 'DevTesting' | 'Dev' | 'Staging' | 'Prod';
  artifactsLink?: string;
  stepsToReproduce?: string[];
  environmentData?: Record<string, any>;
  discordThreadUrl?: string;
  createdAt: string;
}

export interface ActiveReleaseManagementProps {
  stats: {
    totalIssues: number;
    blockers: number;
    pending: number;
    unassigned: number;
  };
  issues: Issue[];
  activities: Activity[];
  
  /**
   * Callback when an issue's status is updated
   */
  onStatusChange?: (issueId: string, newStatus: IssueStatus) => void;
  
  /**
   * Callback to assign an issue to a user
   */
  onAssign?: (issueId: string, userId: string) => void;
  
  /**
   * Callback to create a JIRA ticket for an issue
   */
  onCreateJiraTicket?: (issueId: string) => void;
  
  /**
   * Callback to push an update to Discord
   */
  onPushToDiscord?: (issueId: string) => void;
  
  /**
   * Callback for the fuzzy search input
   */
  onSearch?: (query: string) => void;
}
