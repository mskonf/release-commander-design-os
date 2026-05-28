# Release History & Metrics

## Overview

A comprehensive archive of all past release cycles, providing management tools for release statuses and high-level performance metrics to track team efficiency over time.

## User Flows

- **Creating a New Release:** Users use the "Create New Release" CTA to open a modal where they provide the Version and Release Notes.
- **Browsing Release History:** Users use the release table to view past versions and statuses.
- **Managing Release Lifecycle:** Users use quick actions to mark a release as "Active" or "Completed."
- **Deep-Dive Analysis:** Users click the "View" icon to drill into a historical release.
- **Performance Tracking:** Users review resolution trends and efficiency KPIs.

## Design Decisions

- **Trend Visualizations:** Clear charting of blocker resolution time and bug density.
- **Quick Actions:** Row-level actions for lifecycle management.

## Data Shapes

**Entities:** `ReleaseRecord`, `ReleaseStatus`, `TrendPoint`

## Components Provided

- `ReleaseHistory` — Main history view with metrics and charts.

## Callback Props

| Callback | Triggered When |
|----------|---------------|
| `onCreateRelease` | User creates a new version cycle |
| `onViewDetails` | User views issues from a past release |
| `onSetActive` | User marks a release as the active RC |
| `onMarkCompleted` | User marks a release as stable/shipped |
