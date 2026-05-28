# Release Commander — Product Overview

## Summary

A unified release management platform that streamlines the bug-fixing phase post-code freeze, ensuring all critical issues are resolved before deployment through centralized tracking and automated integrations.

## Planned Sections

1. **Operations Dashboard** — A high-level command center showing the release readiness score, current status, and priority distribution of all issues.
2. **Active Release Management** — The core workspace for tracking and resolving Blockers, High, and Medium priority bugs to reach a "Go for Release" state.
3. **Bug Backlog & Integrations** — A management area for low-priority items with automated workflows to sync with Discord and export to JIRA.
4. **Release History & Metrics** — A historical archive of past releases providing cycle time, success rates, and resolution efficiency insights.

## Product Entities

- **Release** — Represents a specific release cycle (e.g., v2.4.0-rc1) including its current status, version, and scheduled dates.
- **Issue** — A specific bug or task reported during the release phase, carrying priority levels (Blocker, High, Medium, Low) and status.
- **User** — A team member who can report, assign, or resolve issues within the platform.
- **Activity** — An event log for an Issue, tracking its entire lifecycle including creation, status changes, assignments, and synchronization with Discord threads.

## Design System

**Colors:**
- Primary: cyan
- Secondary: teal
- Neutral: slate

**Typography:**
- Heading: Space Grotesk
- Body: Inter
- Mono: Space Grotesk

## Implementation Sequence

Build this product in milestones:

1. **Shell** — Set up design tokens and application shell
2. **Operations Dashboard** — Assessing Release Readiness
3. **Active Release Management** — Monitoring Release Readiness, Reporting Bugs, Issue Discovery & Filtering, Lifecycle Management, External Synchronization, Detail Review
4. **Bug Backlog & Integrations** — Reviewing Deferred Bugs, External Export, Priority Re-evaluation, Cleanup
5. **Release History & Metrics** — Creating a New Release, Browsing Release History, Managing Release Lifecycle, Deep-Dive Analysis, Performance Tracking

Each milestone has a dedicated instruction document in `product-plan/instructions/`.
