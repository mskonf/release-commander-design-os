# Release Commander — Complete Implementation Instructions

---

## About This Handoff

**What you're receiving:**
- Finished UI designs (React components with full styling)
- Product requirements and user flow specifications
- Design system tokens (colors, typography)
- Sample data showing the shape of data components expect
- Test specs focused on user-facing behavior

**Your job:**
- Integrate these components into your application
- Wire up callback props to your routing and business logic
- Replace sample data with real data from your backend
- Implement loading, error, and empty states

The components are props-based — they accept data and fire callbacks. How you architect the backend, data layer, and business logic is up to you.

---

## Testing

Each section includes a `tests.md` file with UI behavior test specs. These are **framework-agnostic** — adapt them to your testing setup.

**For each section:**
1. Read `product-plan/sections/[section-id]/tests.md`
2. Write tests for key user flows (success and failure paths)
3. Implement the feature to make tests pass
4. Refactor while keeping tests green

---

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

---

# Milestone 1: Shell

## Goal

Set up the design tokens and application shell — the persistent chrome that wraps all sections.

## What to Implement

### 1. Design Tokens

Configure your styling system with these tokens:

- See `product-plan/design-system/tokens.css` for CSS custom properties
- See `product-plan/design-system/tailwind-colors.md` for Tailwind configuration
- See `product-plan/design-system/fonts.md` for Google Fonts setup

### 2. Application Shell

Copy the shell components from `product-plan/shell/components/` to your project:

- `AppShell.tsx` — Main layout wrapper
- `MainNav.tsx` — Navigation component
- `UserMenu.tsx` — User menu with avatar

**Wire Up Navigation:**

Connect navigation to your routing:

- **Overview** → `/dashboard`
- **Active Release** → `/active-release`
- **Bug Backlog** → `/backlog`
- **Releases** → `/history`

---

# Milestone 2: Operations Dashboard

## Goal

Implement the Operations Dashboard feature.

## Overview

A high-level command center providing a real-time overview of the current release's health and readiness.

**Key Functionality:**
- Assessing Release Readiness
- Monitoring Critical Blockers
- Visualizing Risk Distribution
- Efficiency Insights

---

# Milestone 3: Active Release Management

## Goal

Implement the Active Release Management feature.

## Overview

The primary "war room" for the current release cycle.

**Key Functionality:**
- Monitoring Release Readiness
- Reporting Bugs
- Issue Discovery & Filtering
- Lifecycle Management
- External Synchronization
- Detail Review

---

# Milestone 4: Bug Backlog & Integrations

## Goal

Implement the Bug Backlog & Integrations feature.

## Overview

A management area for low-priority or deferred bugs.

**Key Functionality:**
- Reviewing Deferred Bugs
- External Export
- Priority Re-evaluation
- Cleanup
- Visual Sync Confirmation

---

# Milestone 5: Release History & Metrics

## Goal

Implement the Release History & Metrics feature.

## Overview

A comprehensive archive of all past release cycles.

**Key Functionality:**
- Creating a New Release
- Browsing Release History
- Managing Release Lifecycle
- Deep-Dive Analysis
- Performance Tracking
