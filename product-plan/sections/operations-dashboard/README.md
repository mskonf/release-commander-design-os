# Operations Dashboard

## Overview

A high-level command center providing a real-time overview of the current release's health and readiness. It consolidates critical metrics and telemetry into a single, visual "at-a-glance" summary for decision-makers.

## User Flows

- **Assessing Release Readiness:** Users immediately see the calculated Readiness Score percentage to determine if the release is on track.
- **Monitoring Critical Blockers:** Users monitor the count of P0-CRIT items that must be resolved before deployment.
- **Visualizing Risk Distribution:** Users review the priority distribution bar to understand the balance of remaining work.

## Design Decisions

- **Readiness Gauge:** Uses a large, central visual indicator (SVG-based) for high impact.
- **Priority Distribution Bar:** Multi-segment horizontal bar for quick risk assessment.
- **Efficiency Insights:** Trend analysis for historical score tracking.

## Data Shapes

**Entities:** `MetricItem`, `OperationsDashboardProps`

## Components Provided

- `OperationsDashboard` — Main dashboard view.

## Callback Props

| Callback | Triggered When |
|----------|---------------|
| `onMetricClick` | User clicks a specific metric card |
| `onRefresh` | User clicks to refresh the dashboard data |
