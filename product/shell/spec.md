# Application Shell Specification

## Overview
A high-energy, dark-themed command center shell designed for rapid release management and tracking.

## Navigation Structure
- **Overview** → Operations Dashboard
- **Active Release** → Active Release Management
- **Bug Backlog** → Bug Backlog & Integrations
- **Releases** → Release History & Metrics

## User Menu & Utilities
- **Top Right:** User Avatar, User Name, and Settings Icon.
- **Bottom Sidebar:** Logout Action.

## Layout Pattern
**Sidebar Navigation:** A fixed vertical navigation bar on the left with a top header for utilities and a main content area for sections.

## Responsive Behavior
- **Desktop:** Fixed sidebar (expanded) with top-right utilities.
- **Tablet:** Collapsible sidebar.
- **Mobile:** Sidebar becomes a hamburger-menu drawer; utilities remain in a condensed top bar.

## Design Notes
- **Theme:** Dark mode by default to match the "Command Center" aesthetic.
- **Accents:** Cyan for active navigation and primary actions.
- **Typography:** Space Grotesk for navigation labels and headings; Inter for status info.
- **Radius:** Standard Round (Fillet) for all components.
