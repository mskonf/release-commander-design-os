# Test Specs: Bug Backlog & Integrations

These test specs are **framework-agnostic**. Adapt them to your testing setup.

## Overview

Testing the backlog management and external integration workflows.

---

## User Flow Tests

### Flow 1: Exporting to JIRA

**Scenario:** User moves a deferred item to the official engineering backlog.

#### Success Path

**Setup:**
- Backlog has an item RLS-365 with `isSyncedToJira: false`.

**Steps:**
1. User finds RLS-365 in the table.
2. User clicks the "Sync to JIRA" icon button.

**Expected Results:**
- [ ] `onCreateJiraTicket` is called with issue ID.
- [ ] The sync button state updates (e.g., color change or checkmark) to show success.

---

### Flow 2: Re-activating a Bug

**Scenario:** A deferred bug is deemed necessary for the current release.

**Steps:**
1. User clicks the "Re-activate" button (Arrow/Undo icon) for an issue.

**Expected Results:**
- [ ] `onReactivate` is called with the issue ID.
- [ ] The issue is removed from the backlog list.

---

## Empty State Tests

### Empty Backlog

**Scenario:** No issues are currently deferred.

**Setup:**
- `issues` array is empty `[]`.

**Expected Results:**
- [ ] Shows a message like "No deferred issues found".
- [ ] Shows a link to return to the Active Release management view.

---

## Component Interaction Tests

### BugBacklog

**Renders correctly:**
- [ ] Displays priority and reporter for each item.
- [ ] Displays sync status icons for JIRA and Discord.

**User interactions:**
- [ ] Search bar correctly filters the table rows.
- [ ] Delete button triggers `onDelete` with confirmation.

---

## Edge Cases

- [ ] Transitioning an item from "Not Synced" to "Synced" should be immediate in the UI.
- [ ] Preventing multiple clicks on the sync button while a request is pending.

---

## Sample Test Data

```typescript
const mockBacklogIssue = {
  id: "RLS-365",
  title: "Minor UI alignment issue",
  priority: "P3-LOW",
  status: "Next Sprint",
  reporter: { name: "Sarah Chen", avatar: "..." },
  isSyncedToDiscord: true,
  isSyncedToJira: false,
  createdAt: "2024-05-25T14:20:00Z"
};
```
