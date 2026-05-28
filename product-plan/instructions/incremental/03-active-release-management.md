# Milestone 3: Active Release Management

> **Provide alongside:** `product-overview.md`
> **Prerequisites:** Milestone 1 (Shell) complete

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

## Goal

Implement the Active Release Management feature — The primary "war room" for the current release cycle.

## Overview

The primary "war room" for the current release cycle. It allows the team to track, prioritize, and resolve issues discovered after the code freeze to reach a "Go for Release" state.

**Key Functionality:**
- Monitoring Release Readiness: Review top-level summary cards.
- Reporting Bugs: Create new issues with detailed metadata.
- Issue Discovery & Filtering: Fuzzy search and multi-select filtering.
- Lifecycle Management: Progress issues through the stabilization workflow.
- External Synchronization: Push updates to Discord or export to Jira.
- Detail Review: Inspect reproduction steps and environment data.

## Components Provided

Copy the section components from `product-plan/sections/active-release-management/components/`:

- `IssueDashboard.tsx` — Main list view with stats and filters.
- `IssueDetail.tsx` — Detail panel for a specific issue.
- `CreateIssueModal.tsx` — Modal for reporting new bugs.

## Props Reference

The components expect these data shapes (see `types.ts` for full definitions):

**Data props:**

```typescript
export interface Issue {
  id: string;
  title: string;
  description: string;
  priority: IssuePriority;
  status: IssueStatus;
  reporter: User;
  assignees: User[];
  // ... environment data, reproduction steps, etc.
}
```

**Callback props:**

| Callback | Triggered When |
|----------|---------------|
| `onStatusChange` | User updates an issue's status |
| `onAssign` | User assigns an issue to a team member |
| `onCreateJiraTicket` | User clicks to export a deferred item to JIRA |
| `onPushToDiscord` | User clicks to sync an update to Discord |
| `onSearch` | User types in the fuzzy search bar |

## Expected User Flows

### Flow 1: Reporting a Bug

1. User clicks the "Report Bug" button.
2. User fills in the Title, Priority, Module, and Description in the modal.
3. User clicks "Create" or "Create & Push to Discord".
4. **Outcome:** New issue is added to the list and synchronized if requested.

### Flow 2: Resolving a Blocker

1. User filters the list by "Blocker" priority.
2. User selects a P0 issue and reviews the detail panel.
3. User updates the status to "In-Progress", then "QA", then "Verified In Dev".
4. **Outcome:** The readiness score increases and the issue moves through the workflow.

## Empty States

The components include empty state designs. Make sure to handle:

- **No issues found:** Show a "No issues match your filters" message.
- **First release:** Show a "Welcome to your first release cycle" empty state when no issues exist.

## Testing

See `product-plan/sections/active-release-management/tests.md` for UI behavior test specs.

## Files to Reference

- `product-plan/sections/active-release-management/README.md` — Feature overview and design intent
- `product-plan/sections/active-release-management/tests.md` — UI behavior test specs
- `product-plan/sections/active-release-management/components/` — React components
- `product-plan/sections/active-release-management/types.ts` — TypeScript interfaces
- `product-plan/sections/active-release-management/sample-data.json` — Test data

## Done When

- [ ] Components render with real data
- [ ] Empty states display properly when no records exist
- [ ] All callback props are wired to working functionality
- [ ] User can complete all expected flows end-to-end
- [ ] Responsive on mobile
