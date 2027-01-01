
# Algorithm Training Management Platform

## Complete Business Rules

---

## 1. Organization Structure

The platform will support **one organization only**. It will not support multiple organizations or companies.

The organization has four permanent roles:

1. Owner
2. Admin
3. Manager
4. Trainee

**Team Lead is not a permanent organizational role.** It is a temporary project-level responsibility assigned to a Trainee for a Group Project.

A Trainee remains a Trainee in the organization even when assigned as a Team Lead.

---

## 2. Roles and Responsibilities

### 2.1 Owner

The Owner is the head of the organization and has full administrative control.

The Owner can:

- Manage all users and their roles.
- Add, remove, and manage Admins.
- Add, remove, and manage Managers.
- Invite, add, and remove Trainees.
- Change a Trainee's organizational role to Manager.
- View all Trainee and Manager performance details.
- View daily standups and weekly/monthly progress.
- Add or review organizational performance information.
- Approve or reject permission requests submitted by Managers.
- Delete unnecessary Solo and Group Projects.
- Manage projects and other organizational responsibilities.
- Delete the organization.

**Restriction:**

- Only the Owner can remove an Admin.

### 2.2 Admin

Admins are senior developers who help manage the organization.

Admins can:

- Invite, add, and remove Trainees.
- Add and remove Managers.
- Change a Trainee's organizational role to Manager.
- View all Trainee and Manager performance details.
- View daily standups and weekly/monthly progress.
- Approve or reject permission requests submitted by Managers.
- Delete unnecessary Solo and Group Projects.
- Manage projects and other organizational responsibilities.

Admins cannot:

- Remove the Owner.
- Remove another Admin.
- Delete the organization.

### 2.3 Manager

Managers are responsible for managing and monitoring Trainees.

Managers can:

- Invite and add Trainees.
- Remove Trainees.
- Create and manage projects.
- Delete unnecessary Solo and Group Projects.
- Assign tasks to Trainees.
- Monitor Trainee progress.
- View all Trainee daily standups and progress.
- Review Solo Project submissions.
- Assign Solo Project submissions to another Trainee for review.
- Add performance remarks to Trainee records.
- Select a Team Lead for a Group Project.
- Reassign open tasks.
- Approve completed projects and mark them as Completed.
- Request additional permissions from an Owner or Admin.

**Restriction:**

- Managers cannot remove other Managers.

### 2.4 Trainee

Trainees are the people participating in the training program.

Trainees can:

- View and update their assigned tasks.
- Create Solo Projects.
- Create Group Projects.
- Add other Trainees to their Group Projects.
- Leave a project without approval, subject to the Team Lead restriction.
- Submit their work using a GitHub Pull Request or repository link.
- Update and resubmit work when improvements are requested.
- View other Trainees' daily standups.
- Submit their own daily standups.
- View their own progress and performance information.

Trainees cannot:

- Approve their own submissions.
- Delete Solo or Group Projects.
- Join another active project while already participating in one.
- Assign themselves as a Team Lead.

### 2.5 Team Lead

A Team Lead is a Trainee temporarily assigned to lead a Group Project.

The Team Lead can:

- Assign tasks to active members of their own project.
- Monitor the progress of their project members.
- Review submissions from active members of their own project.
- Approve submissions or request improvements.
- Reassign open tasks within their own project.
- Mark the Group Project as ready for final management approval.

The Team Lead cannot:

- Assign tasks to Trainees outside their project.
- Manage other projects.
- Reassign tasks belonging to another project.
- Review submissions from another project.
- Leave the project while they are still its assigned Team Lead.

If a Team Lead wants to leave the project:

1. Management must first assign a replacement Team Lead.
2. The previous Team Lead becomes a normal project member.
3. The previous Team Lead can then leave the project.

The Team Lead responsibility ends when:

- The project is completed.
- Management replaces the Team Lead.

After the role ends, the person continues as a normal Trainee.

---

## 3. User Invitations and Management

- Owner, Admin, and Manager can invite Trainees.
- Owner and Admin can add or remove Managers.
- Only Owner can add or remove Admins.
- Admins cannot remove other Admins.
- Managers cannot remove other Managers.
- Owner and Admin can change a Trainee's organizational role to Manager.
- Users should join the organization through an invitation rather than unrestricted public registration.
- Invitation tokens must be validated before registration.
- Invitations should have an expiry date and a status.
- Only authorized users can create, revoke, or manage invitations.

---

## 4. Project Management

Trainees can create projects without getting prior approval.

There are two types of projects:

### 4.1 Solo Project

A Solo Project belongs to one Trainee.

Rules:

- A Trainee can create their own Solo Project.
- The Trainee works independently on the project.
- A Trainee cannot delete their own Solo Project.
- Only Manager, Admin, or Owner can delete a Solo Project.
- The Manager can review submissions directly.
- Alternatively, the Manager can assign a submission review to any Trainee.
- The assigned Trainee becomes responsible for reviewing that particular submission.
- An assigned reviewer can belong to another active project.
- Reviewing a submission does not count as project membership.
- An assigned reviewer cannot decline the review.
- The Manager can cancel or reassign a pending review.
- A Trainee cannot review their own submission.

### 4.2 Group Project

A Group Project involves multiple Trainees working together.

Rules:

- A Trainee can create a Group Project.
- The creator can add other Trainees as project members.
- Only Manager, Admin, or Owner can select an active project member as Team Lead.
- Only one active Team Lead can exist per Group Project.
- A Trainee cannot delete a Group Project.
- Only Manager, Admin, or Owner can delete a Group Project.
- The Team Lead can assign tasks only to active members of their own project.
- The Team Lead can review submissions from active members of their own project.
- The Team Lead can reassign open tasks within their project.
- Every Group Project must have its own Project ChatRoom, created automatically by the system.

### 4.3 Project Membership

- A Trainee can participate in only one active project at a time.
- A Trainee can leave a project without approval.
- A Team Lead cannot leave while still assigned as Team Lead. Management must replace them first.
- When a Trainee leaves, their unfinished tasks become available for reassignment to another active member of the same Group Project.
- When a Team Lead is replaced, their unfinished tasks must also be handled according to the task reassignment rules.
- Leaving a project must not delete the Trainee's previous project activity, submissions, tasks, or reviews.
- A Trainee can join another project after leaving their previous project or after their previous project is completed.
- Reviewing a Solo Project submission does not count as active project membership.

### 4.4 Project Status

Projects have three statuses:

1. **IN_PROGRESS:** The project is currently being developed.
2. **PENDING_APPROVAL:** The project has been marked as ready for final approval.
3. **COMPLETED:** The Manager has approved the project and marked it as completed.

Project completion workflow:

1. Trainees complete their project work.
2. Project members mark their work as ready for approval.
3. The Team Lead marks the Group Project as ready for final approval.
4. The project moves to `PENDING_APPROVAL`.
5. The Manager checks the completed project.
6. The Manager approves it and changes its status to `COMPLETED`.
7. Trainees can then join another project.
8. The Team Lead responsibility ends.
9. All previous project records and activity history remain available.

**Important:** The exact rule for whether every Group Project member must individually mark their work as ready before the Team Lead submits the project for approval must be finalized before implementation.

---

## 5. Task Management

Tasks are individual pieces of work assigned to Trainees.

Each task should contain:

- Title
- Description
- Requirements
- Deadline
- Assigned To
- Assigned By
- Project
- Status

### 5.1 Task Assignment

- Managers can assign tasks to Trainees.
- Team Leads can assign tasks only to active members of their own Group Project.
- Team Leads cannot assign tasks to people outside their project.
- A Trainee should not receive project tasks from a project they are not a member of.
- Tasks must have a clear description and requirements so the Trainee understands what needs to be completed.
- Every assignment and reassignment should record who performed the action and when.

### 5.2 Task Status

Tasks have the following statuses:

1. **ASSIGNED:** The task has been assigned but work has not started.
2. **IN_PROGRESS:** The Trainee is working on the task.
3. **SUBMITTED:** The Trainee has submitted their work.
4. **IN_REVIEW:** The authorized reviewer has started reviewing the submission.
5. **APPROVED:** The submission has been approved.
6. **NEEDS_IMPROVEMENT:** The reviewer has requested changes.
7. **OPEN_FOR_REASSIGNMENT:** The task is available to be assigned to another Trainee.

### 5.3 Task Reassignment

- Manager, Admin, and Team Lead can reassign open tasks, subject to their project permissions.
- A Team Lead can reassign tasks only within their own project.
- If a Trainee leaves a Group Project, their unfinished tasks become `OPEN_FOR_REASSIGNMENT`.
- If a Team Lead is replaced or leaves after replacement, their unfinished tasks must also be handled according to the same reassignment rules.
- Open tasks can be assigned to another active member of the same Group Project.
- Reassigning a task must preserve its previous assignment and activity history.

---

## 6. Submission Management

Trainees must submit their work for review.

A submission can include:

- GitHub Pull Request URL.
- GitHub Repository URL.
- Submission description or notes.

Rules:

- A Trainee submits their completed task for review.
- At least one valid GitHub Pull Request URL or repository URL must be provided.
- When a Trainee submits work, the task status changes to `SUBMITTED`.
- The task does not automatically change to `IN_REVIEW`.
- The authorized reviewer must manually start the review.
- When the reviewer starts reviewing, the task status changes to `IN_REVIEW`.
- If improvements are requested, the Trainee updates their code and submits the work again.
- Every new submission must be recorded separately.
- Previous submissions must not be deleted or overwritten.
- Previous feedback and review records must remain available.
- A Trainee cannot approve their own submission.

---

## 7. Code Review Management

Code review rules depend on the project type.

### 7.1 Group Project Reviews

- Only the assigned Team Lead can officially review submissions from active members of their own project.
- The Team Lead checks the submitted code and requirements.
- The Team Lead can approve the submission or request improvements.
- A Team Lead cannot review submissions from another project.
- A Team Lead cannot review their own submission.

### 7.2 Solo Project Reviews

- The Manager can review Solo Project submissions directly.
- Alternatively, the Manager can assign a submission to any Trainee for review.
- The assigned Trainee becomes the reviewer for that particular submission.
- The assigned reviewer can belong to another active project.
- The assigned reviewer cannot decline the review.
- Only the currently assigned reviewer can complete the assigned review.
- The Manager can cancel or reassign a pending review.
- A Trainee cannot review their own submission.

### 7.3 Review Form

Every review should contain:

| Field | Options or Description |
|---|---|
| Code Quality | EXCELLENT, GOOD, NEEDS_IMPROVEMENT |
| Requirements | ALL_COMPLETED, PARTIALLY_COMPLETED, NOT_COMPLETED |
| Feedback | Written feedback from the reviewer |
| Final Decision | APPROVED, NEEDS_IMPROVEMENT |
| Reviewer ID | Person who performed the review |
| Submission ID | Submission being reviewed |

### 7.4 Review History

- Every review must record the reviewer.
- Every review must be connected to its submission.
- Previous reviews must remain available.
- If a Trainee resubmits work, the new submission can receive a new review.
- Old reviews and feedback must not be overwritten.
- A cancelled or reassigned review must remain in the assignment history.

---

## 8. Daily Standup Management

Daily standups are independent of projects.

Every Trainee should submit a daily standup containing:

1. What did I do today?
2. What do I plan to do next?

Each standup should contain:

- `id`
- `userId`
- `todayWorkDone`
- `nextPlan`
- `date`

Rules:

- Every Trainee can submit their own daily standup.
- Each Trainee can submit only one standup per date.
- Trainees can view other Trainees' daily standups.
- Owner, Admin, and Manager can view everyone's daily standups.
- Owner, Admin, and Manager can monitor weekly and monthly progress.
- Managers can add performance remarks about Trainees.
- Standup records should be maintained as progress history.
- Standup feedback and code review feedback should be handled separately.

---

## 9. Permission Request Management

Managers may sometimes need additional permissions to perform responsibilities that are not included in their normal role.

Rules:

- Managers can request additional permissions from Owner or Admin.
- A permission request must include a clear reason.
- Requests can relate to projects, policies, or other organizational responsibilities.
- Owner or Admin can approve or reject a request.
- Either an Owner or an Admin can make the decision.
- Managers can have multiple pending requests at the same time.
- Managers can have multiple approved temporary permissions at the same time.
- Approved permissions are temporary.
- Each approved permission must have a defined scope and an expiry date or usage limit.
- A rejected request cannot be used.
- An expired or revoked permission must stop working.
- The backend must verify the permission whenever the Manager performs an action that requires it.
- Pending requests must remain visible until they are approved or rejected.

The system should record:

- Requester
- Requested permission
- Reason
- Scope
- Approver
- Request status
- Approval date
- Expiry date or usage limit
- Usage count, when applicable

---

## 10. Performance Monitoring

The platform should monitor Trainee performance through their actual activities.

Performance should be based on:

1. Number of tasks completed.
2. Number of tasks approved.
3. Number of late submissions.
4. Daily standup consistency.
5. Code review quality.
6. Project completion.

Rules:

- The system should calculate performance using recorded activities.
- Managers can view Trainee performance details.
- Managers can add written performance remarks.
- Owner and Admin can view Trainee performance.
- Owner and Admin can view Manager performance.
- Performance records should help management understand a Trainee's strengths, weaknesses, and progress.
- Performance metrics should initially show actual activity counts rather than arbitrary performance percentages.

**Important:** Training is an ongoing process. The platform will monitor performance rather than automatically declaring a Trainee passed or failed.

---

## 11. Data and History Management

The system should preserve important activity history.

- Leaving a project must not delete previous membership records.
- Reassigning a task must not erase previous assignment history.
- Resubmitting work must not overwrite earlier submissions.
- New reviews must not overwrite previous reviews.
- Daily standups must remain available as progress history.
- Permission requests and their decisions must be recorded.
- Project completion should preserve the project's previous activity.
- Chat messages must remain stored even when a member leaves a project.
- Important actions should record who performed them and when.
- Historical records should not be permanently deleted as part of ordinary workflow operations.

---

## 12. Chat Management

The platform will provide two types of chat for communication: General Chat and Project Chat.

### 12.1 General Chat

General Chat is used for organization-wide communication.

Rules:

- Only Owner, Admin, or Manager can create the General ChatRoom.
- Only one General ChatRoom can exist for the organization.
- All active organization users can access the General ChatRoom.
- Owner, Admin, Manager, and Trainee can send and receive messages.
- All authorized users can view previous messages and chat history.
- The General ChatRoom is independent of projects and remains available for organization-wide communication.

### 12.2 Project Chat

Project Chat is used for communication between members of a particular project.

Rules:

- Whenever a new project is created, its Project ChatRoom must be created automatically by the system.
- Users do not need to create a Project ChatRoom manually.
- Every project must have exactly one Project ChatRoom.
- Only active members of that particular project can access its chat.
- All active project members, including the Team Lead, can send and receive messages.
- Members cannot access or send messages in other projects' chats unless they are active members of those projects.
- When a member leaves a project, they lose access to that project's chat.
- Previous messages must remain available to the remaining authorized project members.

### 12.3 Chat Messages and History

- Every message must be stored in the database.
- Every message must have a sender and belong to a ChatRoom.
- Users can view previous messages whenever they reopen a chat.
- Chat history must remain available after one week, several months, or longer.
- Messages must not automatically disappear.
- Messages should be displayed in chronological order.
- Users should be able to load older messages through pagination.
- Leaving a project must not delete messages previously sent by that member.
- Only authenticated and authorized users can send messages.
- The first version will support text messages only. Attachments, typing indicators, read receipts, and reactions can be added later.

### 12.4 Chat Access Rules

| Chat Type | Who Can Create? | Who Can Access and Send Messages? |
|---|---|---|
| General Chat | Owner, Admin, Manager | All active organization users |
| Project Chat | Automatically created with Project | Only active members of that project |

---

## 13. Important Business Constraints

The following rules must always be enforced by the system:

1. One organization only.
2. A Trainee can have only one active project membership at a time.
3. Team Lead is a temporary project-level responsibility, not an organizational role.
4. Only an active project member can be selected as that project's Team Lead.
5. Only one active Team Lead can exist per Group Project.
6. A Team Lead can manage tasks and reviews only within their own Group Project.
7. A Trainee cannot review their own submission.
8. Only Manager, Admin, and Owner can delete Solo and Group Projects.
9. A Trainee can leave a project without approval, except when they are still its assigned Team Lead.
10. A Team Lead must be replaced before leaving their project.
11. Unfinished tasks must become available for reassignment when their assigned Trainee leaves the project.
12. A Manager is responsible for approving and marking a project Completed.
13. Solo Project reviews can be performed by the Manager or a Trainee assigned by the Manager.
14. Group Project reviews are performed by the assigned Team Lead.
15. Task status changes to `IN_REVIEW` only when the authorized reviewer manually starts the review.
16. Historical submissions, reviews, memberships, and task assignments must be preserved.
17. Approved additional permissions are temporary and must have a defined scope.
18. General Chat is accessible to all active organization users.
19. Project Chat is accessible only to active members of its project.
20. Every project must have exactly one automatically created Project ChatRoom.
21. Performance monitoring does not automatically determine whether a Trainee passes or fails training.

---

## 14. Development Notes

These rules define the expected system behavior and should guide database design, backend implementation, frontend development, and testing.

Before implementing each module:

1. Understand the related business rules.
2. Identify the required database models and relationships.
3. Define who can perform each action.
4. Define the expected result of each action.
5. Identify invalid actions that the system must prevent.
6. Implement backend validation and authorization.
7. Test the business logic and API behavior.
8. Verify the complete user workflow through the frontend.

**Important:** Frontend restrictions alone are not sufficient. All business rules and permissions must also be enforced by the backend.





## 3-Week Development Roadmap

---

# Week 1: Foundation, Authentication, User Management & Daily Standups

**Goal:** Establish the application foundation, implement secure authentication and role-based access, and allow the organization to manage users and daily trainee progress.

| Day | Expected User Outcome | Development Tasks & Proof |
|:---:|---|---|
| **1** | The application has a clear structure and database design that supports the organization's workflow. | - Finalize requirements and business rules.<br>- Finalize ERD and database schema.<br>- Initialize Express.js, PostgreSQL, Sequelize, and React.<br>- Configure GitHub repository, project structure, and development environment. |
| **2** | An invited person can register securely and log in, while unauthorized people cannot access the organization. | - Create `User` and `Invitation` models.<br>- Implement invitation creation, email-based registration, invitation token validation, JWT authentication, and bcrypt password hashing.<br>- Develop Login and Registration UI.<br>- Test invitation validation, registration, and login. |
| **3** | Each member can access only the features allowed by their organizational role. | - Implement RBAC for `Owner`, `Admin`, `Manager`, and `Trainee`.<br>- Define role permissions.<br>- Implement user management APIs, invitation management, role changes, and account management.<br>- Develop User Management UI.<br>- Test role permissions and unauthorized access. |
| **4** | Trainees can create Solo and Group Projects, and the organization can manage project membership. | - Create `Project` and `ProjectMember` models.<br>- Implement Solo and Group Project creation, project membership, project updates, and project deletion permissions.<br>- Enforce one active project per Trainee.<br>- Develop Project Creation and Membership UI.<br>- Test project creation and membership restrictions. |
| **5** | Managers can assign or replace Team Leads in Group Projects, and Team Leads can manage only their own project members. | - Implement project-level Team Lead assignment and replacement.<br>- Enforce one active Team Lead per Group Project.<br>- Prevent Team Leads from leaving before replacement.<br>- Implement project membership leaving and removal rules.<br>- Test Team Lead permissions and project membership scenarios. |
| **6** | Trainees can submit daily progress, while Managers, Admins, and Owners can monitor trainee activity. | - Create `DailyStandup` model and APIs.<br>- Implement daily standup submission, history, date validation, and one-standup-per-day restriction.<br>- Develop Daily Standup UI.<br>- Implement Manager remarks and standup visibility permissions.<br>- Test submission, history, and access rules. |
| **7** | The organization can use the first working version to manage members, projects, and daily standups. | - Complete frontend and backend integration.<br>- Test all four organizational roles and project-level Team Lead permissions.<br>- Run unit, API, and essential frontend tests.<br>- Deploy the application.<br>- Invite a small group of real users to try it.<br>- Collect feedback and fix critical issues. |

> **Milestone 1:** A deployed platform where users can register through invitations, access role-based features, manage Solo and Group Projects, assign Team Leads, and submit or monitor daily standups.

---

# Week 2: Tasks, Submissions, Code Reviews & Project Completion

**Goal:** Allow Managers and Team Leads to assign work, Trainees to submit completed tasks, and authorized reviewers to evaluate submissions.

| Day | Expected User Outcome | Development Tasks & Proof |
|:---:|---|---|
| **8** | Managers and Team Leads can assign tasks to the correct Trainees within their authorized project scope. | - Create `Task` and `TaskAssignmentHistory` models.<br>- Implement task creation, updating, assignment, reassignment, and assignment history.<br>- Define task fields (`title`, `description`, `requirements`, `deadline`, `assignedTo`, `assignedBy`, `projectId`, `status`).<br>- Enforce Manager and Team Lead assignment permissions.<br>- Develop Task Management UI.<br>- Test task assignment and reassignment rules. |
| **9** | Trainees can view their assigned tasks, understand requirements, and track their progress. | - Implement task visibility, task details, and allowed status updates.<br>- Implement task statuses (`ASSIGNED`, `IN_PROGRESS`, `SUBMITTED`, `IN_REVIEW`, `APPROVED`, `NEEDS_IMPROVEMENT`, `OPEN_FOR_REASSIGNMENT`).<br>- Handle unfinished tasks when a Trainee leaves a Group Project.<br>- Develop Trainee Task UI.<br>- Test task visibility and status transitions. |
| **10** | Trainees can submit completed work through GitHub PR or repository links, and previous submissions remain available. | - Create `Submission` model.<br>- Implement GitHub PR and repository link submission, validation, submission versioning, and resubmission workflow.<br>- Store each submission as a separate record.<br>- Develop Task Submission UI.<br>- Test submission validation and submission history. |
| **11** | Authorized reviewers can evaluate submissions according to the project's review rules. | - Create `Review` and `ReviewAssignment` models.<br>- Implement Group Project reviews by the assigned Team Lead.<br>- Implement Solo Project reviews directly by Managers or through assigned Trainee reviewers.<br>- Add review assignment, cancellation, and reassignment.<br>- Develop Review UI.<br>- Test reviewer permissions and prevent self-review. |
| **12** | Trainees can understand review feedback, improve their work, and submit another version when required. | - Implement structured review fields (`Code Quality`, `Requirements`, `Feedback`, `Final Decision`).<br>- Implement `APPROVED` and `NEEDS_IMPROVEMENT` decisions.<br>- Add Start Review functionality, ensuring submission status changes to `IN_REVIEW` only when the authorized reviewer starts it.<br>- Preserve previous submissions and reviews.<br>- Test the complete submission and review lifecycle. |
| **13** | Trainees can mark their project work as ready, and Managers can approve completed projects. | - Implement project completion workflow.<br>- Support `IN_PROGRESS`, `PENDING_APPROVAL`, and `COMPLETED` statuses.<br>- Implement Team Lead's final readiness action for Group Projects and Manager approval.<br>- Implement Solo Project completion submission and Manager approval.<br>- Store approval details (`approvedById`, `approvedAt`, `completedAt`).<br>- Test project completion and approval permissions. |

> **Milestone 2:** Managers and Team Leads can assign tasks, Trainees can submit work, reviewers can evaluate submissions, and Managers can approve completed projects.

### Real User Validation

Ask the pilot users to try project creation, task assignment, submission, review, and project completion. Collect feedback and fix problems before expanding usage.

---

# Week 3: Chat, Permissions, Performance, Dashboards & Final Deployment

**Goal:** Complete organizational communication, temporary permissions, performance monitoring, role-based dashboards, and final application testing.

| Day | Expected User Outcome | Development Tasks & Proof |
|:---:|---|---|
| **14** | All organization members can communicate in General Chat and authorized project members can communicate in their Project Chats. | - Create `ChatRoom` and `ChatMessage` models.<br>- Implement one General Chat accessible to all active organization users.<br>- Implement automatic Project Chat creation when a project is created.<br>- Enforce project membership-based chat access.<br>- Implement text messaging, message history, and pagination.<br>- Develop General Chat and Project Chat UI.<br>- Test chat access, message sending, and membership restrictions. |
| **15** | Managers can request temporary permissions, management can approve them, and the organization can monitor trainee performance through dashboards. | - Create `PermissionRequest` and `PerformanceRemark` models.<br>- Implement permission requests, approval/rejection, scope, expiry, usage limits, and backend permission checks.<br>- Implement activity-based performance metrics.<br>- Develop Permission Requests and Performance UI.<br>- Test approval, expiry, and permission enforcement. |
| **16** | Every role can understand its responsibilities and progress through a dedicated dashboard. | - Develop role-based dashboards for Owner, Admin, Manager, and Trainee.<br>- Display relevant projects, tasks, submissions, reviews, standups, performance, permission requests, and recent activity.<br>- Implement navigation according to permissions.<br>- Test dashboard data and role-based visibility. |
| **17** | All major workflows work together, and users can use the application without encountering critical problems. | - Perform complete integration and regression testing.<br>- Test invitations, role permissions, project membership, Team Lead restrictions, task assignment, submissions, reviews, chat, standups, and permission requests.<br>- Fix bugs, improve API performance, and review frontend responsiveness. |
| **18** | The organization receives a stable deployed application with documentation and a working demonstration. | - Deploy the final MVP.<br>- Configure production environment variables and database.<br>- Verify authentication, database connections, API security, and frontend integration.<br>- Prepare basic user documentation and demonstration.<br>- Collect final feedback and fix critical issues. |

> **Milestone 3:** A deployed MVP with project management, task workflows, code reviews, chat, daily standups, performance monitoring, temporary permissions, and role-based dashboards.

---

# Development & Testing Workflow

Every module must follow this workflow:

1. Understand the business rules and expected user outcome.
2. Implement the backend functionality.
3. Write and run business logic tests.
4. Test API routes, validation, and authorization.
5. Connect the frontend and test the complete user workflow.
6. Deploy the feature when it is ready for real users.
7. Collect feedback and fix critical issues.

## Testing Tools

| Tool | Purpose |
|---|---|
| **Vitest** | Test business rules, functions, and application logic. |
| **Supertest** | Test backend API routes, responses, and authorization. |
| **Playwright** | Test frontend workflows by interacting with the application like a real user. |
| **GitHub Actions** | Automatically run configured tests on every push and pull request. |

**Important:** Testing is part of every development day. Do not wait until the final week to test the application.

## AI Development Tools

| Tool | Purpose |
|---|---|
| **OpenCode** | Help write code, debug errors, refactor code, and work across the project. |
| **ChatGPT** | Help with architecture, database design, business rules, planning, understanding concepts, and reviewing code. |

**My approach:** I will use AI tools to speed up development, but I will understand and decide the business rules, review the generated code, and verify every feature through testing.

---

# Definition of Done

A module is considered complete only when:

- [ ] The expected user outcome can be demonstrated.
- [ ] All related business rules are implemented.
- [ ] Business logic tests pass.
- [ ] API tests pass.
- [ ] Important frontend workflows are tested.
- [ ] Role-based permissions and restrictions are verified.
- [ ] The feature is deployed when ready.
- [ ] Real users have tested the feature and critical feedback has been addressed.

---

# Final Project Goal

By the end of these three weeks, the organization should have a working and deployed Algorithm Training Management Platform where:

- Users join through secure invitations.
- Every user has role-based access.
- Trainees can create and participate in projects.
- Managers can assign Team Leads and manage projects.
- Managers and Team Leads can assign tasks.
- Trainees can submit work and receive code reviews.
- Managers can approve project completion.
- Members can communicate through General Chat and Project Chats.
- Trainees can submit daily standups.
- Managers can request temporary permissions.
- Management can monitor trainee performance.
- Every role has a dedicated dashboard.

**The main objective is not just to complete the code. It is to build a working platform, test it continuously, deploy it early, and validate it with real users.**

### How the Testing Workflow Will Work

1. **Vitest/Jest:** Verify that individual functions and business rules work correctly.
2. **Supertest:** Verify that backend APIs return the expected results and enforce permissions.
3. **Playwright:** Verify that complete user workflows work correctly through the frontend.
4. **GitHub Actions:** Automatically run the tests on every push and pull request to catch problems before merging.

> **Important:** We will write tests alongside each feature during development, not wait until Day 14. Day 14 and Day 15 will focus on complete integration, regression testing, and fixing issues.
