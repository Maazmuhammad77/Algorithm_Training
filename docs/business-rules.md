Algorithm Training Management Platform
Complete Business Rules
1. Organization Structure
The platform will support one organization only. It will not support multiple organizations or companies.

The organization has four permanent roles:

Owner
Admin
Manager
Trainee
Team Lead is not a permanent organizational role. It is a temporary project-level responsibility assigned to a Trainee for a Group Project.

A Trainee remains a Trainee in the organization even when assigned as a Team Lead.

2. Roles and Responsibilities
2.1 Owner
The Owner is the head of the organization and has full administrative control.

The Owner can:

Manage all users and their roles.
Add, remove, and manage Admins.
Add, remove, and manage Managers.
Invite, add, and remove Trainees.
Change a Trainee's organizational role to Manager.
View all Trainee and Manager performance details.
View daily standups and weekly/monthly progress.
Add or review organizational performance information.
Approve or reject permission requests submitted by Managers.
Delete unnecessary Solo and Group Projects.
Manage projects and other organizational responsibilities.
Delete the organization.
Restriction:

Only the Owner can remove an Admin.
2.2 Admin
Admins are senior developers who help manage the organization.

Admins can:

Invite, add, and remove Trainees.
Add and remove Managers.
Change a Trainee's organizational role to Manager.
View all Trainee and Manager performance details.
View daily standups and weekly/monthly progress.
Approve or reject permission requests submitted by Managers.
Delete unnecessary Solo and Group Projects.
Manage projects and other organizational responsibilities.
Admins cannot:

Remove the Owner.
Remove another Admin.
Delete the organization.
2.3 Manager
Managers are responsible for managing and monitoring Trainees.

Managers can:

Invite and add Trainees.
Remove Trainees.
Create and manage projects.
Delete unnecessary Solo and Group Projects.
Assign tasks to Trainees.
Monitor Trainee progress.
View all Trainee daily standups and progress.
Review Solo Project submissions.
Assign Solo Project submissions to another Trainee for review.
Add performance remarks to Trainee records.
Select a Team Lead for a Group Project.
Reassign open tasks.
Approve completed projects and mark them as Completed.
Request additional permissions from an Owner or Admin.
Restriction:

Managers cannot remove other Managers.
2.4 Trainee
Trainees are the people participating in the training program.

Trainees can:

View and update their assigned tasks.
Create Solo Projects.
Create Group Projects.
Add other Trainees to their Group Projects.
Leave a project without approval, subject to the Team Lead restriction.
Submit their work using a GitHub Pull Request or repository link.
Update and resubmit work when improvements are requested.
View other Trainees' daily standups.
Submit their own daily standups.
View their own progress and performance information.
Trainees cannot:

Approve their own submissions.
Delete Solo or Group Projects.
Join another active project while already participating in one.
Assign themselves as a Team Lead.
2.5 Team Lead
A Team Lead is a Trainee temporarily assigned to lead a Group Project.

The Team Lead can:

Assign tasks to active members of their own project.
Monitor the progress of their project members.
Review submissions from active members of their own project.
Approve submissions or request improvements.
Reassign open tasks within their own project.
Mark the Group Project as ready for final management approval.
The Team Lead cannot:

Assign tasks to Trainees outside their project.
Manage other projects.
Reassign tasks belonging to another project.
Review submissions from another project.
Leave the project while they are still its assigned Team Lead.
If a Team Lead wants to leave the project:

Management must first assign a replacement Team Lead.
The previous Team Lead becomes a normal project member.
The previous Team Lead can then leave the project.
The Team Lead responsibility ends when:

The project is completed.
Management replaces the Team Lead.
After the role ends, the person continues as a normal Trainee.

3. User Invitations and Management
Owner, Admin, and Manager can invite Trainees.
Owner and Admin can add or remove Managers.
Only Owner can add or remove Admins.
Admins cannot remove other Admins.
Managers cannot remove other Managers.
Owner and Admin can change a Trainee's organizational role to Manager.
Users should join the organization through an invitation rather than unrestricted public registration.
Invitation tokens must be validated before registration.
Invitations should have an expiry date and a status.
Only authorized users can create, revoke, or manage invitations.
4. Project Management
Trainees can create projects without getting prior approval.

There are two types of projects:

4.1 Solo Project
A Solo Project belongs to one Trainee.

Rules:

A Trainee can create their own Solo Project.
The Trainee works independently on the project.
A Trainee cannot delete their own Solo Project.
Only Manager, Admin, or Owner can delete a Solo Project.
The Manager can review submissions directly.
Alternatively, the Manager can assign a submission review to any Trainee.
The assigned Trainee becomes responsible for reviewing that particular submission.
An assigned reviewer can belong to another active project.
Reviewing a submission does not count as project membership.
An assigned reviewer cannot decline the review.
The Manager can cancel or reassign a pending review.
A Trainee cannot review their own submission.
4.2 Group Project
A Group Project involves multiple Trainees working together.

Rules:

A Trainee can create a Group Project.
The creator can add other Trainees as project members.
Only Manager, Admin, or Owner can select an active project member as Team Lead.
Only one active Team Lead can exist per Group Project.
A Trainee cannot delete a Group Project.
Only Manager, Admin, or Owner can delete a Group Project.
The Team Lead can assign tasks only to active members of their own project.
The Team Lead can review submissions from active members of their own project.
The Team Lead can reassign open tasks within their project.
Every Group Project must have its own Project ChatRoom, created automatically by the system.
4.3 Project Membership
A Trainee can participate in only one active project at a time.
A Trainee can leave a project without approval.
A Team Lead cannot leave while still assigned as Team Lead. Management must replace them first.
When a Trainee leaves, their unfinished tasks become available for reassignment to another active member of the same Group Project.
When a Team Lead is replaced, their unfinished tasks must also be handled according to the task reassignment rules.
Leaving a project must not delete the Trainee's previous project activity, submissions, tasks, or reviews.
A Trainee can join another project after leaving their previous project or after their previous project is completed.
Reviewing a Solo Project submission does not count as active project membership.
4.4 Project Status
Projects have three statuses:

IN_PROGRESS: The project is currently being developed.
PENDING_APPROVAL: The project has been marked as ready for final approval.
COMPLETED: The Manager has approved the project and marked it as completed.
Project completion workflow:

Trainees complete their project work.
Project members mark their work as ready for approval.
The Team Lead marks the Group Project as ready for final approval.
The project moves to PENDING_APPROVAL.
The Manager checks the completed project.
The Manager approves it and changes its status to COMPLETED.
Trainees can then join another project.
The Team Lead responsibility ends.
All previous project records and activity history remain available.
Important: The exact rule for whether every Group Project member must individually mark their work as ready before the Team Lead submits the project for approval must be finalized before implementation.

5. Task Management
Tasks are individual pieces of work assigned to Trainees.

Each task should contain:

Title
Description
Requirements
Deadline
Assigned To
Assigned By
Project
Status
5.1 Task Assignment
Managers can assign tasks to Trainees.
Team Leads can assign tasks only to active members of their own Group Project.
Team Leads cannot assign tasks to people outside their project.
A Trainee should not receive project tasks from a project they are not a member of.
Tasks must have a clear description and requirements so the Trainee understands what needs to be completed.
Every assignment and reassignment should record who performed the action and when.
5.2 Task Status
Tasks have the following statuses:

ASSIGNED: The task has been assigned but work has not started.
IN_PROGRESS: The Trainee is working on the task.
SUBMITTED: The Trainee has submitted their work.
IN_REVIEW: The authorized reviewer has started reviewing the submission.
APPROVED: The submission has been approved.
NEEDS_IMPROVEMENT: The reviewer has requested changes.
OPEN_FOR_REASSIGNMENT: The task is available to be assigned to another Trainee.
5.3 Task Reassignment
Manager, Admin, and Team Lead can reassign open tasks, subject to their project permissions.
A Team Lead can reassign tasks only within their own project.
If a Trainee leaves a Group Project, their unfinished tasks become OPEN_FOR_REASSIGNMENT.
If a Team Lead is replaced or leaves after replacement, their unfinished tasks must also be handled according to the same reassignment rules.
Open tasks can be assigned to another active member of the same Group Project.
Reassigning a task must preserve its previous assignment and activity history.
6. Submission Management
Trainees must submit their work for review.

A submission can include:

GitHub Pull Request URL.
GitHub Repository URL.
Submission description or notes.
Rules:

A Trainee submits their completed task for review.
At least one valid GitHub Pull Request URL or repository URL must be provided.
When a Trainee submits work, the task status changes to SUBMITTED.
The task does not automatically change to IN_REVIEW.
The authorized reviewer must manually start the review.
When the reviewer starts reviewing, the task status changes to IN_REVIEW.
If improvements are requested, the Trainee updates their code and submits the work again.
Every new submission must be recorded separately.
Previous submissions must not be deleted or overwritten.
Previous feedback and review records must remain available.
A Trainee cannot approve their own submission.
7. Code Review Management
Code review rules depend on the project type.

7.1 Group Project Reviews
Only the assigned Team Lead can officially review submissions from active members of their own project.
The Team Lead checks the submitted code and requirements.
The Team Lead can approve the submission or request improvements.
A Team Lead cannot review submissions from another project.
A Team Lead cannot review their own submission.
7.2 Solo Project Reviews
The Manager can review Solo Project submissions directly.
Alternatively, the Manager can assign a submission to any Trainee for review.
The assigned Trainee becomes the reviewer for that particular submission.
The assigned reviewer can belong to another active project.
The assigned reviewer cannot decline the review.
Only the currently assigned reviewer can complete the assigned review.
The Manager can cancel or reassign a pending review.
A Trainee cannot review their own submission.
7.3 Review Form
Every review should contain:

Field	Options or Description
Code Quality	EXCELLENT, GOOD, NEEDS_IMPROVEMENT
Requirements	ALL_COMPLETED, PARTIALLY_COMPLETED, NOT_COMPLETED
Feedback	Written feedback from the reviewer
Final Decision	APPROVED, NEEDS_IMPROVEMENT
Reviewer ID	Person who performed the review
Submission ID	Submission being reviewed
7.4 Review History
Every review must record the reviewer.
Every review must be connected to its submission.
Previous reviews must remain available.
If a Trainee resubmits work, the new submission can receive a new review.
Old reviews and feedback must not be overwritten.
A cancelled or reassigned review must remain in the assignment history.
8. Daily Standup Management
Daily standups are independent of projects.

Every Trainee should submit a daily standup containing:

What did I do today?
What do I plan to do next?
Each standup should contain:

id
userId
todayWorkDone
nextPlan
date
Rules:

Every Trainee can submit their own daily standup.
Each Trainee can submit only one standup per date.
Trainees can view other Trainees' daily standups.
Owner, Admin, and Manager can view everyone's daily standups.
Owner, Admin, and Manager can monitor weekly and monthly progress.
Managers can add performance remarks about Trainees.
Standup records should be maintained as progress history.
Standup feedback and code review feedback should be handled separately.
9. Permission Request Management
Managers may sometimes need additional permissions to perform responsibilities that are not included in their normal role.

Rules:

Managers can request additional permissions from Owner or Admin.
A permission request must include a clear reason.
Requests can relate to projects, policies, or other organizational responsibilities.
Owner or Admin can approve or reject a request.
Either an Owner or an Admin can make the decision.
Managers can have multiple pending requests at the same time.
Managers can have multiple approved temporary permissions at the same time.
Approved permissions are temporary.
Each approved permission must have a defined scope and an expiry date or usage limit.
A rejected request cannot be used.
An expired or revoked permission must stop working.
The backend must verify the permission whenever the Manager performs an action that requires it.
Pending requests must remain visible until they are approved or rejected.
The system should record:

Requester
Requested permission
Reason
Scope
Approver
Request status
Approval date
Expiry date or usage limit
Usage count, when applicable
10. Performance Monitoring
The platform should monitor Trainee performance through their actual activities.

Performance should be based on:

Number of tasks completed.
Number of tasks approved.
Number of late submissions.
Daily standup consistency.
Code review quality.
Project completion.
Rules:

The system should calculate performance using recorded activities.
Managers can view Trainee performance details.
Managers can add written performance remarks.
Owner and Admin can view Trainee performance.
Owner and Admin can view Manager performance.
Performance records should help management understand a Trainee's strengths, weaknesses, and progress.
Performance metrics should initially show actual activity counts rather than arbitrary performance percentages.
Important: Training is an ongoing process. The platform will monitor performance rather than automatically declaring a Trainee passed or failed.

11. Data and History Management
The system should preserve important activity history.

Leaving a project must not delete previous membership records.
Reassigning a task must not erase previous assignment history.
Resubmitting work must not overwrite earlier submissions.
New reviews must not overwrite previous reviews.
Daily standups must remain available as progress history.
Permission requests and their decisions must be recorded.
Project completion should preserve the project's previous activity.
Chat messages must remain stored even when a member leaves a project.
Important actions should record who performed them and when.
Historical records should not be permanently deleted as part of ordinary workflow operations.
12. Chat Management
The platform will provide two types of chat for communication: General Chat and Project Chat.

12.1 General Chat
General Chat is used for organization-wide communication.

Rules:

Only Owner, Admin, or Manager can create the General ChatRoom.
Only one General ChatRoom can exist for the organization.
All active organization users can access the General ChatRoom.
Owner, Admin, Manager, and Trainee can send and receive messages.
All authorized users can view previous messages and chat history.
The General ChatRoom is independent of projects and remains available for organization-wide communication.
12.2 Project Chat
Project Chat is used for communication between members of a particular project.

Rules:

Whenever a new project is created, its Project ChatRoom must be created automatically by the system.
Users do not need to create a Project ChatRoom manually.
Every project must have exactly one Project ChatRoom.
Only active members of that particular project can access its chat.
All active project members, including the Team Lead, can send and receive messages.
Members cannot access or send messages in other projects' chats unless they are active members of those projects.
When a member leaves a project, they lose access to that project's chat.
Previous messages must remain available to the remaining authorized project members.
12.3 Chat Messages and History
Every message must be stored in the database.
Every message must have a sender and belong to a ChatRoom.
Users can view previous messages whenever they reopen a chat.
Chat history must remain available after one week, several months, or longer.
Messages must not automatically disappear.
Messages should be displayed in chronological order.
Users should be able to load older messages through pagination.
Leaving a project must not delete messages previously sent by that member.
Only authenticated and authorized users can send messages.
The first version will support text messages only. Attachments, typing indicators, read receipts, and reactions can be added later.
12.4 Chat Access Rules
Chat Type	Who Can Create?	Who Can Access and Send Messages?
General Chat	Owner, Admin, Manager	All active organization users
Project Chat	Automatically created with Project	Only active members of that project
13. Important Business Constraints
The following rules must always be enforced by the system:

One organization only.
A Trainee can have only one active project membership at a time.
Team Lead is a temporary project-level responsibility, not an organizational role.
Only an active project member can be selected as that project's Team Lead.
Only one active Team Lead can exist per Group Project.
A Team Lead can manage tasks and reviews only within their own Group Project.
A Trainee cannot review their own submission.
Only Manager, Admin, and Owner can delete Solo and Group Projects.
A Trainee can leave a project without approval, except when they are still its assigned Team Lead.
A Team Lead must be replaced before leaving their project.
Unfinished tasks must become available for reassignment when their assigned Trainee leaves the project.
A Manager is responsible for approving and marking a project Completed.
Solo Project reviews can be performed by the Manager or a Trainee assigned by the Manager.
Group Project reviews are performed by the assigned Team Lead.
Task status changes to IN_REVIEW only when the authorized reviewer manually starts the review.
Historical submissions, reviews, memberships, and task assignments must be preserved.
Approved additional permissions are temporary and must have a defined scope.
General Chat is accessible to all active organization users.
Project Chat is accessible only to active members of its project.
Every project must have exactly one automatically created Project ChatRoom.
Performance monitoring does not automatically determine whether a Trainee passes or fails training.
14. Development Notes
These rules define the expected system behavior and should guide database design, backend implementation, frontend development, and testing.

Before implementing each module:

Understand the related business rules.
Identify the required database models and relationships.
Define who can perform each action.
Define the expected result of each action.
Identify invalid actions that the system must prevent.
Implement backend validation and authorization.
Test the business logic and API behavior.
Verify the complete user workflow through the frontend.
Important: Frontend restrictions alone are not sufficient. All business rules and permissions must also be enforced by the backend.