# Release History & Metrics Specification

## Overview
A comprehensive archive of all past release cycles, providing management tools for release statuses and high-level performance metrics to track team efficiency over time.

## User Flows
- **Creating a New Release:** Users use the "Create New Release" CTA to open a modal where they provide the Version and Release Notes. Upon creation, this becomes the current "Active" release.
- **Browsing Release History:** Users use the release table to view past versions, their statuses, and key metadata like issue counts and completion dates.
- **Managing Release Lifecycle:** Users use quick actions to mark a release as "Active" or "Completed." Only one release can be active at a time.
- **Deep-Dive Analysis:** Users click the "View" icon to drill into a historical release, seeing its issues in the standard stabilization view.
- **Performance Tracking:** Users review top-level metrics (Total Completed, Avg Cycle Time) and trend visualizations for blocker resolution and bug density.
- **Filtering & Search:** Users search by version string or filter the list by status (Active, Completed, Hotfix, etc.).

## UI Requirements
- **Create New Release CTA:** A prominent, high-visibility button to initiate a new release cycle.
- **New Release Modal:** A dialog with inputs for "Release Version" and "Release Notes," plus "Create Release" and "Cancel" actions.
- **Summary Metrics Cards:** Top-level KPIs for Releases Completed, Avg Cycle Time, and Success Rate.
- **Release Table:** Columns for Version, Status (with color coding), Release Date, and Issue Count.
- **Trend Visualizations:** Charts for "Avg Time to Fix Blocker" and "Bugs per Sprint" over historical cycles.
- **Action Toolbar:** Search input for versioning and status filters.
- **Quick Actions:** Icons for "View Details," "Set as Active," and "Mark Completed" for each row.

## Configuration
- shell: true
