# Bug Backlog & Integrations Specification

## Overview
A management area for low-priority or deferred bugs that are not slated for immediate fixing. It provides tools to sync these items with external systems (JIRA/Discord) or pull them back into the active release cycle if priorities change.

## User Flows
- **Reviewing Deferred Bugs:** Users browse the backlog using the same high-density table structure found in Active Release Management.
- **External Export:** Users selectively push bugs to Discord for discussion or create official JIRA tickets for long-term tracking.
- **Priority Re-evaluation:** Users can "Re-activate" a bug, moving it from the backlog back into the Active Release "war room."
- **Cleanup:** Users can permanently delete bugs that are no longer relevant or are duplicates.
- **Visual Sync Confirmation:** Users see immediate visual feedback (green checkmarks) once an integration action is performed, preventing duplicate syncs.

## UI Requirements
- **Issue Table:** High-density list matching the Active Release section (Priority, ID, Title, Reporter, Status).
- **Integration CTAs:** Action buttons for "Push to Discord" and "Create JIRA Ticket" that transform into "Synced" states with checkmarks after use.
- **Lifecycle Actions:** "Re-activate" (to move to Active Release) and "Delete" (permanent removal).
- **Filtering & Search:** Consistent fuzzy search and filtering by Priority and Reporter.

## Configuration
- shell: true
