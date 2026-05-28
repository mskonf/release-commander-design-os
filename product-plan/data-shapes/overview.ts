// =============================================================================
// UI Data Shapes — Combined Reference
//
// These types define the data that UI components expect to receive as props.
// They are a frontend contract, not a database schema. How you model, store,
// and fetch this data is an implementation decision.
// =============================================================================

// -----------------------------------------------------------------------------
// From: sections/operations-dashboard
// -----------------------------------------------------------------------------

export interface MetricItem {
  label: string;
  count: number;
  color: 'rose' | 'orange' | 'amber' | 'cyan' | 'slate';
}

// -----------------------------------------------------------------------------
// From: sections/active-release-management
// -----------------------------------------------------------------------------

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

// -----------------------------------------------------------------------------
// From: sections/bug-backlog-and-integrations
// -----------------------------------------------------------------------------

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

// -----------------------------------------------------------------------------
// From: sections/release-history-and-metrics
// -----------------------------------------------------------------------------

export type ReleaseStatus = 'Active' | 'Completed' | 'Rolled Back' | 'In Testing';

export interface ReleaseRecord {
  version: string;
  status: ReleaseStatus;
  releaseDate: string;
  issueCount: number;
}

export interface TrendPoint {
  release: string;
  hours?: number;
  count?: number;
}
