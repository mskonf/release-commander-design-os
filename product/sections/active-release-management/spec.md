# Active Release Management Specification

## Overview
The primary "war room" for the current release cycle. It allows the team to track, prioritize, and resolve issues discovered after the code freeze to reach a "Go for Release" state.

## User Flows
- **Monitoring Release Readiness:** Users review top-level summary cards (Blockers, Pending, Unassigned) to gauge the status of the release.
- **Reporting Bugs:** Users click the "Report Bug" CTA to open a modal where they can quickly file a new issue with a title, description, priority, and reporter.
- **Issue Discovery & Filtering:** Users use fuzzy search (title/description) and multi-select filters (priority, status, assignee) to find specific bugs.
- **Lifecycle Management:** Users progress issues through the workflow: Open -> In-Progress -> Code Review -> DevTesting -> QA -> Verified In Dev -> Verified In Staging/Done.
- **External Synchronization:** Users push issue updates to Discord threads or create Jira tickets for items deferred to the "Next Sprint".
- **Detail Review:** Users drill into specific issues to see reproduction steps, environment data, and the activity audit log.

## UI Requirements
- **Create Issue Modal:** A high-fidelity dialog with fields for:
  - Issue Title (Text)
  - Bug Type (Dropdown: UI, Functional, Performance, Security, etc.)
  - Module (Dropdown: Admin Dashboard, Checkout, Attendee App, Check-In App)
  - Status (Default: Open)
  - Detected Stage (Dev, Staging, Prod)
  - Should Detect In (Development, DevTesting, Dev, Staging, Prod)
  - Description (Textarea)
  - Severity (Blocker, High, Medium, Low)
  - Artifacts/Link (Text)
  - Assignee (Multi-select dropdown)
  - Attachments (File upload placeholder)
  - Dual-action CTA: [Create & Push to Discord] or [Create] (Dropdown menu)
  - Cancel CTA
- **Summary Cards:** Top-level metrics for Total Issues, Blockers, Pending (various statuses), and Unassigned.
- **Issue Table:** A high-density list showing Priority (P0-P3), ID, Title, Reporter, Assignees (multi-avatar), and Status.
- **Fuzzy Search:** Search bar targeting Title and Description fields.
- **Filter Bar:** Multi-select dropdowns for Priority, Assignee, and Status.
- **Issue Detail Panel:** A comprehensive view with description, reproduction steps, JSON environment data, and Discord thread link.
- **Activity Feed:** A chronological stream of updates (status changes, assignments, etc.).

## Configuration
- shell: true
