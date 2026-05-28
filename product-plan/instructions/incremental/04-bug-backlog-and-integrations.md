# Milestone 4: Bug Backlog & Integrations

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

Implement the Bug Backlog & Integrations feature — A management area for low-priority or deferred bugs.

## Overview

A management area for low-priority or deferred bugs that are not slated for immediate fixing. It provides tools to sync these items with external systems (JIRA/Discord) or pull them back into the active release cycle if priorities change.

**Key Functionality:**
- Reviewing Deferred Bugs: Browse low-priority items.
- External Export: Push bugs to Discord or create JIRA tickets.
- Priority Re-evaluation: "Re-activate" bugs back into Active Release.
- Cleanup: Permanently delete irrelevant items.
- Visual Sync Confirmation: See checkmarks once synced.

## Components Provided

Copy the section components from `product-plan/sections/bug-backlog-and-integrations/components/`:

- `BugBacklog.tsx` — Backlog table with integration actions.

## Props Reference

The components expect these data shapes (see `types.ts` for full definitions):

**Data props:**

```typescript
export interface BacklogIssue {
  id: string;
  title: string;
  description: string;
  priority: IssuePriority;
  status: string;
  reporter: User;
  isSyncedToDiscord: boolean;
  isSyncedToJira: boolean;
}
```

**Callback props:**

| Callback | Triggered When |
|----------|---------------|
| `onPushToDiscord` | User clicks to sync to Discord |
| `onCreateJiraTicket` | User clicks to export to JIRA |
| `onReactivate` | User moves bug to Active Release |
| `onDelete` | User permanently removes a bug |

## Expected User Flows

### Flow 1: Exporting to JIRA

1. User navigates to the Bug Backlog.
2. User identifies a bug that should be handled in a future sprint.
3. User clicks the "Create JIRA Ticket" button.
4. **Outcome:** The button shows a checkmark and the bug is recorded as synced to JIRA.

### Flow 2: Re-activating a Bug

1. User finds a bug in the backlog that has become critical.
2. User clicks the "Re-activate" button.
3. **Outcome:** The bug is removed from the backlog and appears in the Active Release section.

## Empty States

The components include empty state designs. Make sure to handle:

- **Empty Backlog:** Show "No deferred issues" message.
- **No Syncs:** Handle UI states for items with no previous integration activity.

## Testing

See `product-plan/sections/bug-backlog-and-integrations/tests.md` for UI behavior test specs.

## Files to Reference

- `product-plan/sections/bug-backlog-and-integrations/README.md` — Feature overview and design intent
- `product-plan/sections/bug-backlog-and-integrations/tests.md` — UI behavior test specs
- `product-plan/sections/bug-backlog-and-integrations/components/` — React components
- `product-plan/sections/bug-backlog-and-integrations/types.ts` — TypeScript interfaces
- `product-plan/sections/bug-backlog-and-integrations/sample-data.json` — Test data

## Done When

- [ ] Components render with real data
- [ ] Integration buttons show correct states (Synced/Not Synced)
- [ ] All callback props are wired to working functionality
- [ ] User can complete all expected flows end-to-end
- [ ] Responsive on mobile
