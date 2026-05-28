# Test Specs: Release History & Metrics

These test specs are **framework-agnostic**. Adapt them to your testing setup.

## Overview

Testing the release archive and performance visualization dashboard.

---

## User Flow Tests

### Flow 1: Creating a New Release

**Scenario:** Starting a new release cycle (e.g., v2.5.0-rc1).

#### Success Path

**Setup:**
- App is on the History page.

**Steps:**
1. User clicks the "Create New Release" button.
2. User enters "v2.5.0-rc1" in the version field.
3. User enters "Final stabilization for May release" in notes.
4. User clicks "Create Release".

**Expected Results:**
- [ ] `onCreateRelease` is called with version and notes.
- [ ] New release appears at the top of the history table with "Active" status.

---

## Empty State Tests

### No Historical Data

**Scenario:** Brand new installation with no past releases.

**Setup:**
- `releases` array is empty `[]`.
- `metrics` values are zero/empty.

**Expected Results:**
- [ ] Metrics cards show `0` or `N/A`.
- [ ] Trend charts show an empty or "No Data" state.
- [ ] History table shows "No past releases recorded".

---

## Component Interaction Tests

### ReleaseHistory

**Renders correctly:**
- [ ] Metrics show "Avg Cycle Time", "Success Rate", etc.
- [ ] Table rows show color-coded status badges (Active, Completed, Rolled Back).
- [ ] Trend charts render for Blocker Resolution and Bugs per Sprint.

**User interactions:**
- [ ] Clicking "View Details" (eye icon) triggers `onViewDetails`.
- [ ] Clicking "Mark Completed" triggers `onMarkCompleted`.

---

## Edge Cases

- [ ] Handles multiple "Active" releases (though business logic should prevent it).
- [ ] Handles version strings with special characters or long names.
- [ ] Charts handle single data point vs multiple data points.

---

## Sample Test Data

```typescript
const mockRelease = {
  version: "v2.4.0-rc3",
  status: "Active",
  releaseDate: "2024-05-28T14:32:00Z",
  issueCount: 42
};

const mockTrends = {
  blockerResolutionTime: [
    { release: "v2.3.6", hours: 4.1 },
    { release: "v2.3.7", hours: 3.2 }
  ],
  bugsPerSprint: [
    { release: "v2.3.6", count: 112 },
    { release: "v2.3.7", count: 88 }
  ]
};
```
