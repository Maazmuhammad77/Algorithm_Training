
# Algorithm Training Management Platform
# Database Design and Schema Specification

## 1. Database Overview

**Database:** PostgreSQL  
**ORM:** Sequelize  
**Primary Key:** UUID  
**Architecture:** Single organization, not multi-tenant.

The database consists of 14 main tables:

1. Users
2. Invitations
3. Projects
4. ProjectMembers
5. Tasks
6. TaskAssignmentHistories
7. Submissions
8. ReviewAssignments
9. Reviews
10. DailyStandups
11. PermissionRequests
12. PerformanceRemarks
13. ChatRooms
14. ChatMessages

### General Database Rules

- Use UUID primary keys for all tables.
- Use appropriate foreign keys for relationships.
- Use PostgreSQL ENUM types for fixed status and role values.
- Use JSONB for flexible permission scope data.
- Use timestamps where historical tracking is required.
- Apply database constraints and indexes for important business rules.
- Preserve historical records instead of permanently deleting them.
- Use database transactions for operations that modify multiple related tables.
- Use Sequelize migrations to create and modify the schema.
- Do not create an Organizations table because the platform supports one organization only.

---

## 2. Database Enums

Use the following enum values consistently.

### UserRole

- OWNER
- ADMIN
- MANAGER
- TRAINEE

Team Lead is not an organizational role. It is represented by `ProjectMembers.projectRole`.

### InvitationRole

- ADMIN
- MANAGER
- TRAINEE

### InvitationStatus

- PENDING
- ACCEPTED
- EXPIRED
- REVOKED

### ProjectType

- SOLO
- GROUP

### ProjectStatus

- IN_PROGRESS
- PENDING_APPROVAL
- COMPLETED

### ProjectRole

- MEMBER
- TEAM_LEAD

### ProjectMemberStatus

- ACTIVE
- LEFT
- REMOVED
- COMPLETED

### TaskStatus

- ASSIGNED
- IN_PROGRESS
- SUBMITTED
- IN_REVIEW
- APPROVED
- NEEDS_IMPROVEMENT
- OPEN_FOR_REASSIGNMENT

### TaskAssignmentAction

- ASSIGNED
- REASSIGNED
- UNASSIGNED

### ReviewAssignmentStatus

- PENDING
- COMPLETED
- CANCELLED

### CodeQuality

- EXCELLENT
- GOOD
- NEEDS_IMPROVEMENT

### RequirementStatus

- ALL_COMPLETED
- PARTIALLY_COMPLETED
- NOT_COMPLETED

### ReviewDecision

- APPROVED
- NEEDS_IMPROVEMENT

### PermissionRequestStatus

- PENDING
- APPROVED
- REJECTED
- EXPIRED
- REVOKED

### ChatRoomType

- GENERAL
- PROJECT

---

# 3. Database Tables

## 3.1 Users

**Purpose:** Stores all organization users and their permanent organizational roles.

| Field | Data Type | Constraints |
|---|---|---|
| id | UUID | Primary Key |
| name | VARCHAR(100) | NOT NULL |
| email | VARCHAR(150) | UNIQUE, NOT NULL |
| password | VARCHAR(255) | NOT NULL |
| role | ENUM(UserRole) | NOT NULL |
| isActive | BOOLEAN | DEFAULT TRUE |
| createdAt | TIMESTAMP | NOT NULL |
| updatedAt | TIMESTAMP | NOT NULL |

**Rules:**

- Only one Owner can exist.
- Email addresses must be unique.
- Passwords must be stored as bcrypt hashes.
- Team Lead must not be added to the UserRole enum.
- Inactive users cannot access the application.
- Users are deactivated rather than permanently deleted when historical records depend on them.

---

## 3.2 Invitations

**Purpose:** Stores invitations for users who are allowed to join the organization.

| Field | Data Type | Constraints |
|---|---|---|
| id | UUID | Primary Key |
| email | VARCHAR(150) | NOT NULL |
| role | ENUM(InvitationRole) | NOT NULL |
| invitedById | UUID | FK → Users.id, NOT NULL |
| tokenHash | VARCHAR(255) | UNIQUE, NOT NULL |
| status | ENUM(InvitationStatus) | DEFAULT PENDING |
| expiresAt | TIMESTAMP | NOT NULL |
| acceptedAt | TIMESTAMP | NULL |
| createdAt | TIMESTAMP | NOT NULL |
| updatedAt | TIMESTAMP | NOT NULL |

**Rules:**

- Owner can invite Admins, Managers, and Trainees.
- Admin can invite Managers and Trainees.
- Manager can invite Trainees.
- Invitation email must match the registration email.
- Invitation tokens must be securely generated and stored as hashes.
- Expired or revoked invitations cannot be used.
- Registration must require a valid invitation.

---

## 3.3 Projects

**Purpose:** Stores Solo and Group Projects.

| Field | Data Type | Constraints |
|---|---|---|
| id | UUID | Primary Key |
| title | VARCHAR(200) | NOT NULL |
| description | TEXT | NULL |
| type | ENUM(ProjectType) | NOT NULL |
| status | ENUM(ProjectStatus) | DEFAULT IN_PROGRESS |
| createdById | UUID | FK → Users.id, NOT NULL |
| approvedById | UUID | FK → Users.id, NULL |
| approvedAt | TIMESTAMP | NULL |
| completedAt | TIMESTAMP | NULL |
| createdAt | TIMESTAMP | NOT NULL |
| updatedAt | TIMESTAMP | NOT NULL |

**Rules:**

- Trainees can create projects without prior approval.
- Solo and Group Projects start with `IN_PROGRESS`.
- A Solo Project belongs to one active Trainee.
- A Group Project can have multiple active Trainees.
- Only a Manager can approve final project completion.
- Only Manager, Admin, or Owner can delete projects.
- Project creation and automatic Project ChatRoom creation must happen in one database transaction.

---

## 3.4 ProjectMembers

**Purpose:** Stores project membership and temporary Team Lead responsibilities.

| Field | Data Type | Constraints |
|---|---|---|
| id | UUID | Primary Key |
| projectId | UUID | FK → Projects.id, NOT NULL |
| userId | UUID | FK → Users.id, NOT NULL |
| projectRole | ENUM(ProjectRole) | DEFAULT MEMBER |
| status | ENUM(ProjectMemberStatus) | DEFAULT ACTIVE |
| workReadyAt | TIMESTAMP | NULL |
| joinedAt | TIMESTAMP | NOT NULL |
| leftAt | TIMESTAMP | NULL |
| createdAt | TIMESTAMP | NOT NULL |
| updatedAt | TIMESTAMP | NOT NULL |

**Rules:**

- Only Trainees can become project members.
- A Trainee can have only one active project membership at a time.
- Only active Group Project members can become Team Leads.
- Only one active Team Lead can exist per Group Project.
- Solo Projects cannot have a Team Lead.
- Replacing a Team Lead changes the previous Team Lead's projectRole to MEMBER.
- Leaving a project updates membership status instead of deleting the record.
- A Team Lead cannot leave before management assigns a replacement.
- `workReadyAt` records when a member marks their work ready for final project approval.
- The exact requirement for individual member readiness before final Group Project submission must be confirmed before implementation.

---

## 3.5 Tasks

**Purpose:** Stores tasks assigned to Trainees within projects.

| Field | Data Type | Constraints |
|---|---|---|
| id | UUID | Primary Key |
| projectId | UUID | FK → Projects.id, NOT NULL |
| title | VARCHAR(200) | NOT NULL |
| description | TEXT | NULL |
| requirements | TEXT | NULL |
| assignedToId | UUID | FK → Users.id, NULL |
| assignedById | UUID | FK → Users.id, NOT NULL |
| deadline | TIMESTAMP | NULL |
| status | ENUM(TaskStatus) | DEFAULT ASSIGNED |
| createdAt | TIMESTAMP | NOT NULL |
| updatedAt | TIMESTAMP | NOT NULL |

**Rules:**

- Managers can assign tasks to Trainees.
- Team Leads can assign tasks only to active members of their own Group Project.
- A Trainee must be an active member of the task's project.
- `assignedToId` can be NULL when a task is open for reassignment.
- Unfinished tasks become `OPEN_FOR_REASSIGNMENT` when their assigned Trainee leaves the project.
- Task status becomes `SUBMITTED` when a Trainee submits work.
- Task status changes to `IN_REVIEW` only when an authorized reviewer manually starts reviewing.
- Reassignment must preserve assignment history.

---

## 3.6 TaskAssignmentHistories

**Purpose:** Preserves every task assignment, reassignment, and unassignment.

| Field | Data Type | Constraints |
|---|---|---|
| id | UUID | Primary Key |
| taskId | UUID | FK → Tasks.id, NOT NULL |
| previousAssignedToId | UUID | FK → Users.id, NULL |
| newAssignedToId | UUID | FK → Users.id, NULL |
| assignedById | UUID | FK → Users.id, NOT NULL |
| action | ENUM(TaskAssignmentAction) | NOT NULL |
| reason | TEXT | NULL |
| createdAt | TIMESTAMP | NOT NULL |

**Rules:**

- Every initial assignment creates a history record.
- Every reassignment creates a history record.
- Unassigning a task creates a history record.
- Previous assignment records must never be overwritten or deleted.

---

## 3.7 Submissions

**Purpose:** Stores submitted work. Each resubmission creates a separate record.

| Field | Data Type | Constraints |
|---|---|---|
| id | UUID | Primary Key |
| taskId | UUID | FK → Tasks.id, NOT NULL |
| submittedById | UUID | FK → Users.id, NOT NULL |
| githubPrUrl | VARCHAR(500) | NULL |
| repositoryUrl | VARCHAR(500) | NULL |
| description | TEXT | NULL |
| version | INTEGER | NOT NULL |
| submittedAt | TIMESTAMP | NOT NULL |
| createdAt | TIMESTAMP | NOT NULL |
| updatedAt | TIMESTAMP | NOT NULL |

**Rules:**

- At least one of `githubPrUrl` or `repositoryUrl` must be provided.
- Every new submission creates a new record.
- Previous submissions must never be overwritten.
- Version numbers increase for each task's new submission.
- Apply UNIQUE constraint on `(taskId, version)`.
- When a submission is created, the task status becomes `SUBMITTED`.

---

## 3.8 ReviewAssignments

**Purpose:** Stores who is responsible for reviewing a particular submission.

| Field | Data Type | Constraints |
|---|---|---|
| id | UUID | Primary Key |
| submissionId | UUID | FK → Submissions.id, NOT NULL |
| assignedById | UUID | FK → Users.id, NOT NULL |
| reviewerId | UUID | FK → Users.id, NOT NULL |
| status | ENUM(ReviewAssignmentStatus) | DEFAULT PENDING |
| assignedAt | TIMESTAMP | NOT NULL |
| completedAt | TIMESTAMP | NULL |
| createdAt | TIMESTAMP | NOT NULL |
| updatedAt | TIMESTAMP | NOT NULL |

**Rules:**

- For Solo Projects, a Manager can assign any Trainee as reviewer.
- A Solo Project reviewer does not need to be a project member.
- A reviewer can already belong to another active project.
- For Group Projects, the assigned Team Lead is responsible for reviewing submissions.
- A reviewer cannot review their own submission.
- Assigned Solo Project reviewers cannot decline the review.
- A Manager can cancel or reassign a pending Solo review.
- Reassignment creates a new ReviewAssignment record.
- The previous pending assignment becomes `CANCELLED`.
- Only the currently assigned reviewer can complete an assigned review.
- A completed assignment must remain in history.

---

## 3.9 Reviews

**Purpose:** Stores code review results and feedback.

| Field | Data Type | Constraints |
|---|---|---|
| id | UUID | Primary Key |
| submissionId | UUID | FK → Submissions.id, NOT NULL |
| reviewAssignmentId | UUID | FK → ReviewAssignments.id, UNIQUE, NULL |
| reviewerId | UUID | FK → Users.id, NOT NULL |
| codeQuality | ENUM(CodeQuality) | NOT NULL |
| requirements | ENUM(RequirementStatus) | NOT NULL |
| feedback | TEXT | NOT NULL |
| decision | ENUM(ReviewDecision) | NOT NULL |
| reviewedAt | TIMESTAMP | NOT NULL |
| createdAt | TIMESTAMP | NOT NULL |
| updatedAt | TIMESTAMP | NOT NULL |

**Rules:**

- Group Project submissions are reviewed by the assigned Team Lead.
- Solo Project submissions are reviewed by the Manager or a Trainee assigned by the Manager.
- Direct Manager reviews have `reviewAssignmentId = NULL`.
- Assigned reviews must reference their ReviewAssignment.
- Reviewer must match the assigned reviewer.
- A Trainee cannot review their own submission.
- A ReviewAssignment can have only one Review.
- Each submission can have at most one completed review.
- Resubmissions create new Submission records and receive new reviews.
- Previous reviews must never be overwritten.
- Approved reviews change task status to `APPROVED`.
- Improvement requests change task status to `NEEDS_IMPROVEMENT`.

---

## 3.10 DailyStandups

**Purpose:** Stores daily progress submitted by Trainees.

| Field | Data Type | Constraints |
|---|---|---|
| id | UUID | Primary Key |
| userId | UUID | FK → Users.id, NOT NULL |
| todayWorkDone | TEXT | NOT NULL |
| nextPlan | TEXT | NOT NULL |
| date | DATE | NOT NULL |

**Rules:**

- One Trainee can submit only one standup per date.
- Apply UNIQUE constraint on `(userId, date)`.
- Trainees can view their own and other Trainees' standups.
- Owner, Admin, and Manager can view everyone's standups.
- Standups are independent of projects.
- Keep historical standups.
- Do not add separate `completedWork` or `blockers` fields.

---

## 3.11 PermissionRequests

**Purpose:** Stores additional permission requests submitted by Managers.

| Field | Data Type | Constraints |
|---|---|---|
| id | UUID | Primary Key |
| requestedById | UUID | FK → Users.id, NOT NULL |
| reviewedById | UUID | FK → Users.id, NULL |
| permissionName | VARCHAR(150) | NOT NULL |
| reason | TEXT | NOT NULL |
| scope | JSONB | NOT NULL |
| status | ENUM(PermissionRequestStatus) | DEFAULT PENDING |
| expiresAt | TIMESTAMP | NULL |
| usageLimit | INTEGER | NULL |
| usageCount | INTEGER | DEFAULT 0 |
| reviewedAt | TIMESTAMP | NULL |
| createdAt | TIMESTAMP | NOT NULL |
| updatedAt | TIMESTAMP | NOT NULL |

**Rules:**

- Only Managers can request additional permissions.
- Only Owner or Admin can approve or reject requests.
- Multiple pending requests can exist for one Manager.
- Multiple approved temporary permissions can exist for one Manager.
- Approved permissions must have a defined scope.
- Approved permissions must have an expiry date, usage limit, or both.
- Rejected requests cannot grant permissions.
- Expired or revoked permissions must stop working.
- The backend must check temporary permissions whenever an action requires them.
- Permission decisions must remain in the database.

**Example scope:**

```json
{
  "projectIds": ["project-uuid-1"],
  "actions": ["UPDATE_PROJECT", "REASSIGN_TASK"]
}
```

---

## 3.12 PerformanceRemarks

**Purpose:** Stores written performance remarks added by Managers.

| Field | Data Type | Constraints |
|---|---|---|
| id | UUID | Primary Key |
| traineeId | UUID | FK → Users.id, NOT NULL |
| managerId | UUID | FK → Users.id, NOT NULL |
| remark | TEXT | NOT NULL |
| createdAt | TIMESTAMP | NOT NULL |
| updatedAt | TIMESTAMP | NOT NULL |

**Rules:**

- Managers can add remarks to Trainee records.
- Owner and Admin can view performance remarks.
- Preserve the remark author and creation date.
- Performance metrics are calculated from existing tables, not stored in this table.

---

## 3.13 ChatRooms

**Purpose:** Stores General Chat and Project Chat rooms.

| Field | Data Type | Constraints |
|---|---|---|
| id | UUID | Primary Key |
| type | ENUM(ChatRoomType) | NOT NULL |
| projectId | UUID | FK → Projects.id, NULL |
| createdById | UUID | FK → Users.id, NULL |
| createdAt | TIMESTAMP | NOT NULL |
| updatedAt | TIMESTAMP | NOT NULL |

**Rules:**

### General Chat

- Only one General ChatRoom can exist.
- `type = GENERAL`.
- `projectId = NULL`.
- Owner, Admin, or Manager can create it.
- All active organization users can access and send messages.

### Project Chat

- Every project must have exactly one Project ChatRoom.
- `type = PROJECT`.
- `projectId` references the related project.
- Project ChatRoom is automatically created with its project.
- Only active members of that project can access it.
- When a member leaves, they lose access.
- Historical messages remain stored.

---

## 3.14 ChatMessages

**Purpose:** Stores all messages sent in General Chat and Project Chats.

| Field | Data Type | Constraints |
|---|---|---|
| id | UUID | Primary Key |
| chatRoomId | UUID | FK → ChatRooms.id, NOT NULL |
| senderId | UUID | FK → Users.id, NOT NULL |
| content | TEXT | NOT NULL |
| createdAt | TIMESTAMP | NOT NULL |
| updatedAt | TIMESTAMP | NOT NULL |

**Rules:**

- Only authenticated and authorized users can send messages.
- Every message belongs to a ChatRoom.
- Every message records its sender.
- Messages must be displayed chronologically.
- Older messages must be accessible through pagination.
- Messages must not automatically disappear.
- Leaving a project must not delete previously sent messages.
- The first version supports text messages only.

---

# 4. Model Relationships

Configure the following Sequelize associations.

| Parent Model | Relationship | Child Model |
|---|---|---|
| User | hasMany | Invitation |
| User | hasMany | Project (creator) |
| User | hasMany | Project (approver) |
| User | hasMany | ProjectMember |
| Project | hasMany | ProjectMember |
| Project | hasMany | Task |
| User | hasMany | Task (assignee) |
| User | hasMany | Task (assigner) |
| Task | hasMany | TaskAssignmentHistory |
| User | hasMany | TaskAssignmentHistory (previous assignee) |
| User | hasMany | TaskAssignmentHistory (new assignee) |
| User | hasMany | TaskAssignmentHistory (actor) |
| Task | hasMany | Submission |
| User | hasMany | Submission |
| Submission | hasMany | ReviewAssignment |
| User | hasMany | ReviewAssignment (reviewer) |
| User | hasMany | ReviewAssignment (assigner) |
| Submission | hasMany | Review |
| ReviewAssignment | hasOne | Review |
| User | hasMany | Review |
| User | hasMany | DailyStandup |
| User | hasMany | PermissionRequest (requester) |
| User | hasMany | PermissionRequest (approver) |
| User | hasMany | PerformanceRemark (trainee) |
| User | hasMany | PerformanceRemark (manager) |
| Project | hasOne | ChatRoom |
| ChatRoom | hasMany | ChatMessage |
| User | hasMany | ChatMessage |
| User | hasMany | ChatRoom (creator) |

Use explicit association aliases for relationships involving the same model more than once.

---

# 5. Critical Database Constraints and Indexes

The following constraints must be enforced by PostgreSQL.

### 5.1 One Owner

Only one Owner can exist.

```sql
CREATE UNIQUE INDEX unique_organization_owner
ON "Users" ("role")
WHERE "role" = 'OWNER';
```

### 5.2 One Active Project Per Trainee

```sql
CREATE UNIQUE INDEX unique_active_project_per_user
ON "ProjectMembers" ("userId")
WHERE "status" = 'ACTIVE';
```

### 5.3 One Active Team Lead Per Project

```sql
CREATE UNIQUE INDEX unique_active_team_lead_per_project
ON "ProjectMembers" ("projectId")
WHERE "projectRole" = 'TEAM_LEAD'
AND "status" = 'ACTIVE';
```

### 5.4 One General ChatRoom

```sql
CREATE UNIQUE INDEX unique_general_chatroom
ON "ChatRooms" ("type")
WHERE "type" = 'GENERAL';
```

### 5.5 One Project ChatRoom Per Project

```sql
CREATE UNIQUE INDEX unique_project_chatroom
ON "ChatRooms" ("projectId")
WHERE "type" = 'PROJECT';
```

### 5.6 One Standup Per Trainee Per Day

```sql
CREATE UNIQUE INDEX unique_daily_standup
ON "DailyStandups" ("userId", "date");
```

### 5.7 Unique Submission Versions

```sql
CREATE UNIQUE INDEX unique_submission_version
ON "Submissions" ("taskId", "version");
```

### 5.8 One Pending Review Assignment Per Submission

```sql
CREATE UNIQUE INDEX unique_pending_review_assignment
ON "ReviewAssignments" ("submissionId")
WHERE "status" = 'PENDING';
```

### 5.9 One Review Per Assignment

```sql
CREATE UNIQUE INDEX unique_review_assignment
ON "Reviews" ("reviewAssignmentId")
WHERE "reviewAssignmentId" IS NOT NULL;
```

### 5.10 Useful Additional Indexes

Create indexes for frequently queried fields:

- `Users.email`
- `Invitations.email`
- `Invitations.status`
- `Projects.createdById`
- `Projects.status`
- `ProjectMembers.userId`
- `ProjectMembers.projectId`
- `ProjectMembers.status`
- `Tasks.projectId`
- `Tasks.assignedToId`
- `Tasks.status`
- `TaskAssignmentHistories.taskId`
- `Submissions.taskId`
- `ReviewAssignments.reviewerId`
- `ReviewAssignments.status`
- `Reviews.submissionId`
- `DailyStandups.userId`
- `DailyStandups.date`
- `PermissionRequests.requestedById`
- `PermissionRequests.status`
- `ChatMessages.chatRoomId`
- `ChatMessages.createdAt`

---

# 6. Important Database Workflows

All workflows that modify multiple related records must use Sequelize transactions.

## Workflow 1: Create Project

1. Create the Project record.
2. Create the creator's ProjectMember record.
3. If it is a Group Project, create the required membership records.
4. Automatically create its Project ChatRoom.
5. Commit the transaction.

## Workflow 2: Assign Team Lead

1. Verify that the project is a Group Project.
2. Verify that the selected Trainee is an active project member.
3. Verify that there is no other active Team Lead.
4. Change the selected member's `projectRole` to `TEAM_LEAD`.
5. If replacing a Team Lead, first change the previous Team Lead's role to `MEMBER`.
6. Commit the transaction.

## Workflow 3: Assign Task

1. Validate the project and assignee.
2. Verify the assigning user's permissions.
3. Create the Task record.
4. Create the TaskAssignmentHistory record.
5. Commit the transaction.

## Workflow 4: Submit Work

1. Validate the task and assigned Trainee.
2. Validate the GitHub PR or repository URL.
3. Determine the next submission version.
4. Create a new Submission record.
5. Update the task status to `SUBMITTED`.
6. Commit the transaction.

## Workflow 5: Start Code Review

1. Validate the submission.
2. Verify the reviewer is authorized.
3. Verify the reviewer is not the submitter.
4. Verify the submission has not already received a completed review.
5. Change task status to `IN_REVIEW`.
6. Commit the transaction.

## Workflow 6: Complete Code Review

1. Validate the review assignment, if applicable.
2. Verify the reviewer is authorized.
3. Create the Review record.
4. Mark ReviewAssignment as `COMPLETED`, if applicable.
5. Update Task status to `APPROVED` or `NEEDS_IMPROVEMENT`.
6. Commit the transaction.

## Workflow 7: Trainee Leaves Project

1. Verify the Trainee is allowed to leave.
2. If the Trainee is Team Lead, require management to replace them first.
3. Update ProjectMember status to `LEFT`.
4. Set `leftAt`.
5. Find unfinished tasks assigned to the Trainee in that project.
6. Set those tasks to `OPEN_FOR_REASSIGNMENT`.
7. Set their `assignedToId` to NULL.
8. Create TaskAssignmentHistory records.
9. Preserve submissions, reviews, and chat messages.
10. Commit the transaction.

## Workflow 8: Send Chat Message

1. Verify that the user is authenticated and active.
2. Find the ChatRoom.
3. For General Chat, verify active organization access.
4. For Project Chat, verify active membership in its project.
5. Create the ChatMessage record.

---

# 7. Performance Data Sources

Do not create a separate Performance table in the first version.

Calculate performance from existing records.

| Metric | Source |
|---|---|
| Tasks Completed | Tasks |
| Tasks Approved | Tasks |
| Late Submissions | Tasks and Submissions |
| Standup Consistency | DailyStandups |
| Code Review Quality | Reviews |
| Project Completion | Projects |

Performance monitoring must be based on actual recorded activities. The platform must not automatically declare a Trainee passed or failed.

---

# 8. Data Integrity and Deletion Policy

- Never delete historical submissions when a Trainee resubmits.
- Never delete previous reviews.
- Never delete task assignment history.
- Never delete project membership history when a Trainee leaves.
- Never delete historical standups.
- Never delete permission request decisions.
- Never delete chat messages when a member leaves.
- Preserve project history after completion.
- Deactivate users instead of deleting accounts with historical relationships.
- Use foreign key restrictions and controlled deletion policies to prevent accidental data loss.

---

# 9. Implementation Requirements for the AI Coding Agent

When generating database code:

1. Follow this document as the source of truth for database structure.
2. Do not invent additional tables or fields without explaining why they are necessary.
3. Do not change enum values or business relationships without approval.
4. Create separate Sequelize model files for each table.
5. Define all associations with clear aliases.
6. Use migrations for schema creation and changes.
7. Add database constraints and indexes through migrations.
8. Keep business logic and authorization checks in the backend, not only in the frontend.
9. Use transactions for multi-table operations.
10. Preserve historical records.
11. Validate foreign key relationships and user permissions before modifying records.
12. Write tests for database constraints and business rules.
13. If a requirement is unclear or conflicts with this document, ask before making an architectural decision.
14. Do not implement all models in one large file. Keep the project structure modular and maintainable.

**This document defines the expected database design. All generated Sequelize models, migrations, associations, and database-related services must follow it.**
