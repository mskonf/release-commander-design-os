# Active Release Management

## Overview

The primary "war room" for the current release cycle. It allows the team to track, prioritize, and resolve issues discovered after the code freeze to reach a "Go for Release" state.

## User Flows

- **Monitoring Release Readiness:** Users review top-level summary cards (Blockers, Pending, Unassigned) to gauge the status of the release.
- **Reporting Bugs:** Users click the "Report Bug" CTA to open a modal where they can quickly file a new issue with a title, description, priority, and reporter.
- **Issue Discovery & Filtering:** Users use fuzzy search (title/description) and multi-select filters (priority, status, assignee) to find specific bugs.
- **Lifecycle Management:** Users progress issues through the workflow.
- **External Synchronization:** Users push issue updates to Discord threads or create Jira tickets for items deferred to the "Next Sprint".

## Design Decisions

- **Summary Cards:** Immediate feedback on key metrics.
- **High-Density Table:** Optimized for scanning large numbers of issues.
- **Fuzzy Search & Filters:** Rapid discovery of specific items.
- **Side Panel Detail:** Review issues without losing list context.

## Data Shapes

**Entities:** `Issue`, `User`, `Activity`, `IssuePriority`, `IssueStatus`

## Components Provided

- `IssueDashboard` — Main list view with stats and filters.
- `IssueDetail` — Detail panel for a specific issue.
- `CreateIssueModal` — Modal for reporting new bugs.

## Callback Props

| Callback | Triggered When |
|----------|---------------|
| `onStatusChange` | User updates an issue's status |
| `onAssign` | User assigns an issue to a team member |
| `onCreateJiraTicket` | User clicks to export a deferred item to JIRA |
| `onPushToDiscord` | User clicks to sync an update to Discord |
| `onSearch` | User types in the fuzzy search bar |
