# Milestone 2: Operations Dashboard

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

Implement the Operations Dashboard feature — A high-level command center providing a real-time overview of the current release's health and readiness.

## Overview

A high-level command center providing a real-time overview of the current release's health and readiness. It consolidates critical metrics and telemetry into a single, visual "at-a-glance" summary for decision-makers.

**Key Functionality:**
- Assessing Release Readiness: View calculated Readiness Score percentage.
- Monitoring Critical Blockers: Monitor count of P0-CRIT items.
- Visualizing Risk Distribution: Review priority distribution bar.
- Efficiency Insights: View trend analysis and historical score tracking.

## Components Provided

Copy the section components from `product-plan/sections/operations-dashboard/components/`:

- `OperationsDashboard.tsx` — Main dashboard component

## Props Reference

The components expect these data shapes (see `types.ts` for full definitions):

**Data props:**

```typescript
export interface MetricItem {
  label: string;
  count: number;
  color: 'rose' | 'orange' | 'amber' | 'cyan' | 'slate';
}

export interface OperationsDashboardProps {
  readinessScore: number;
  status: string;
  metrics: {
    blockers: number;
    pending: number;
    unassigned: number;
    totalItems: number;
  };
  priorityDistribution: MetricItem[];
  history: { timestamp: string; score: number }[];
}
```

**Callback props:**

| Callback | Triggered When |
|----------|---------------|
| `onMetricClick` | User clicks a specific metric card |
| `onRefresh` | User clicks to refresh the dashboard data |

## Expected User Flows

### Flow 1: Assessing Release Readiness

1. User navigates to the Overview page.
2. User sees the Readiness Gauge showing the current percentage score.
3. User reviews the status text (e.g., "OPTIMUM_FLOW_STABLE").
4. **Outcome:** User understands the overall health of the release cycle.

### Flow 2: Monitoring Critical Blockers

1. User looks at the top metrics row.
2. User identifies the number of "Blockers".
3. User clicks on the Blockers card.
4. **Outcome:** User is primed to navigate to the Active Release section to resolve these items.

## Empty States

The components include empty state designs. Make sure to handle:

- **No data yet:** Show a fallback or loading state when metrics are not yet calculated.
- **First-time experience:** Guide users on how the readiness score is derived from active issues.

## Testing

See `product-plan/sections/operations-dashboard/tests.md` for UI behavior test specs.

## Files to Reference

- `product-plan/sections/operations-dashboard/README.md` — Feature overview and design intent
- `product-plan/sections/operations-dashboard/tests.md` — UI behavior test specs
- `product-plan/sections/operations-dashboard/components/` — React components
- `product-plan/sections/operations-dashboard/types.ts` — TypeScript interfaces
- `product-plan/sections/operations-dashboard/sample-data.json` — Test data

## Done When

- [ ] Components render with real data
- [ ] Empty states display properly when no records exist
- [ ] All callback props are wired to working functionality
- [ ] User can complete all expected flows end-to-end
- [ ] Responsive on mobile
