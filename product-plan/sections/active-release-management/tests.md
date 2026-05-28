# Test Specs: Active Release Management

These test specs are **framework-agnostic**. Adapt them to your testing setup.

## Overview

Testing the primary issue tracking and resolution "war room".

---

## User Flow Tests

### Flow 1: Reporting a Bug

**Scenario:** User discovers and files a new critical bug.

#### Success Path

**Setup:**
- App is on the Active Release page.

**Steps:**
1. User clicks the "Report Bug" button.
2. User sees the "Report New Issue" modal.
3. User enters "Database timeout on login" in Title.
4. User selects "CRIT" (P0) priority.
5. User enters reproduction steps in Description.
6. User clicks "Create & Push to Discord".

**Expected Results:**
- [ ] Modal closes upon successful creation.
- [ ] New issue with ID (e.g., RLS-XXX) appears at the top of the list.
- [ ] Total Issues and Blockers counts increment.

---

### Flow 2: Filtering Issues

**Scenario:** Manager wants to see only critical blockers.

**Steps:**
1. User clicks the priority filter dropdown.
2. User selects "P0 - Critical".

**Expected Results:**
- [ ] Only issues with "P0-CRIT" priority are visible in the table.
- [ ] Search results reflect the count of blockers.

---

## Empty State Tests

### No Search Results

**Scenario:** User searches for a non-existent issue.

**Steps:**
1. User types "XYZ-999" in the search bar.

**Expected Results:**
- [ ] Table body is replaced with "No issues match your current filters" message.
- [ ] "Reset all filters" button is visible and functional.

---

## Component Interaction Tests

### IssueDashboard

**Renders correctly:**
- [ ] Shows priority badges with correct colors (rose for P0, orange for P1, etc.).
- [ ] Shows status badges with correct labels.
- [ ] Shows multiple assignees as a stack of avatars.

**User interactions:**
- [ ] Clicking an issue row triggers `onIssueSelect`.
- [ ] Clicking "Claim" on an unassigned issue triggers `onAssign`.

---

## Edge Cases

- [ ] Handles issues with 0 assignees (shows "Claim" CTA).
- [ ] Handles issues with many assignees (overflow behavior).
- [ ] Very long issue titles are truncated with ellipsis.
- [ ] Keyboard navigation: Escape key closes the Create Issue modal.

---

## Sample Test Data

```typescript
const mockIssue = {
  id: "RLS-402",
  title: "Payment Gateway Timeout",
  priority: "P0-CRIT",
  status: "In-Progress",
  reporter: { name: "Sarah Chen", avatar: "..." },
  assignees: [{ name: "Alex Rivera", avatar: "..." }],
  createdAt: "2024-05-28T09:00:00Z"
};
```
