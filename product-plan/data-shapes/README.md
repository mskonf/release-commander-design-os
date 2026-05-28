# UI Data Shapes

These types define the shape of data that the UI components expect to receive as props. They represent the **frontend contract** — what the components need to render correctly.

How you model, store, and fetch this data on the backend is an implementation decision. You may combine, split, or extend these types to fit your architecture.

## Entities

- **ReleaseRecord** — A historical or current release cycle metadata. (used in: Release History & Metrics)
- **Issue** — A bug or task identified during stabilization. (used in: Active Release Management)
- **User** — A team member participating in the release. (used in: Active Release Management, Bug Backlog)
- **Activity** — A timestamped event tracking changes to an Issue. (used in: Active Release Management)
- **BacklogIssue** — A deferred bug stored for future tracking. (used in: Bug Backlog & Integrations)

## Per-Section Types

Each section includes its own `types.ts` with the full interface definitions:

- `sections/operations-dashboard/types.ts`
- `sections/active-release-management/types.ts`
- `sections/bug-backlog-and-integrations/types.ts`
- `sections/release-history-and-metrics/types.ts`

## Combined Reference

See `overview.ts` for all entity types aggregated in one file.
