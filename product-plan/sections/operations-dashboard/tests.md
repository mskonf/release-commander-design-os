# Test Specs: Operations Dashboard

These test specs are **framework-agnostic**. Adapt them to your testing setup (Jest, Vitest, Playwright, Cypress, React Testing Library, etc.).

## Overview

Testing the release readiness command center to ensure accurate metric display and visual indicators.

---

## User Flow Tests

### Flow 1: Assessing Release Readiness

**Scenario:** User monitors the overall health of the release.

#### Success Path

**Setup:**
- Readiness score set to `88%`
- Status set to `OPTIMUM_FLOW_STABLE`

**Steps:**
1. User navigates to the Overview page.
2. User sees the circular gauge with `88%` text in the center.
3. User sees the status badge with text `OPTIMUM_FLOW_STABLE`.

**Expected Results:**
- [ ] Gauge progress matches the 88% value.
- [ ] Status text is clearly visible and correctly labeled.

---

## Empty State Tests

### Primary Empty State

**Scenario:** No metrics data available.

**Setup:**
- `readinessScore` set to `0`
- `metrics` counts set to `0`

**Expected Results:**
- [ ] Gauge shows 0% and empty progress.
- [ ] Status badge shows default or "No Data" state.

---

## Component Interaction Tests

### OperationsDashboard

**Renders correctly:**
- [ ] Displays Blocker count `04` (padded with zero).
- [ ] Displays Pending count correctly.
- [ ] Priority distribution bar shows segments for Blocker, High, Medium, Low.

**User interactions:**
- [ ] Clicking "Blockers" card triggers `onMetricClick('blockers')`.
- [ ] Clicking the refresh icon triggers `onRefresh()`.

---

## Edge Cases

- [ ] Handles 100% readiness with full progress circle.
- [ ] Handles 0% readiness with empty progress circle.
- [ ] Truncates or handles very long status strings.
- [ ] Correctly colors the priority segments based on the `color` prop.

---

## Sample Test Data

```typescript
const mockDashboardData = {
  readinessScore: 88,
  status: "OPTIMUM_FLOW_STABLE",
  metrics: {
    blockers: 4,
    pending: 12,
    unassigned: 8,
    totalItems: 142
  },
  priorityDistribution: [
    { label: "Blocker", count: 4, color: "rose" },
    { label: "High", count: 28, color: "orange" },
    { label: "Medium", count: 56, color: "amber" },
    { label: "Low", count: 54, color: "cyan" }
  ],
  history: [
    { timestamp: "2024-05-28T11:00:00Z", score: 88 }
  ]
};
```
