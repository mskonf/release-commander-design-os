# Bug Backlog & Integrations

## Overview

A management area for low-priority or deferred bugs that are not slated for immediate fixing. It provides tools to sync these items with external systems (JIRA/Discord) or pull them back into the active release cycle if priorities change.

## User Flows

- **Reviewing Deferred Bugs:** Users browse the backlog using the same high-density table structure found in Active Release Management.
- **External Export:** Users selectively push bugs to Discord for discussion or create official JIRA tickets for long-term tracking.
- **Priority Re-evaluation:** Users can "Re-activate" a bug, moving it from the backlog back into the Active Release "war room."
- **Cleanup:** Users can permanently delete bugs that are no longer relevant or are duplicates.

## Design Decisions

- **Consistent Table:** Uses the same UI patterns as Active Release for familiarity.
- **Integration States:** Visual feedback (checkmarks) for synced items.

## Data Shapes

**Entities:** `BacklogIssue`, `IssuePriority`, `User`

## Components Provided

- `BugBacklog` — Backlog table with integration actions.

## Callback Props

| Callback | Triggered When |
|----------|---------------|
| `onPushToDiscord` | User clicks to sync an issue to Discord |
| `onCreateJiraTicket` | User clicks to create a JIRA ticket |
| `onReactivate` | User moves bug back to active release |
| `onDelete` | User permanently removes a bug |
