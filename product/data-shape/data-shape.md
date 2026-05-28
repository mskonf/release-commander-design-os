# Data Shape

## Entities

### Release
Represents a specific release cycle (e.g., v2.4.0-rc1) including its current status, version, and scheduled dates.

### Issue
A specific bug or task reported during the release phase, carrying priority levels (Blocker, High, Medium, Low) and status.

### User
A team member who can report, assign, or resolve issues within the platform.

### Activity
An event log for an Issue, tracking its entire lifecycle including creation, status changes, assignments, and synchronization with Discord threads.

## Relationships

- Release has many Issues
- User reports many Issues
- User is assigned many Issues
- Issue belongs to a Release
- Issue has many Activities
- User triggers many Activities
