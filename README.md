# Roles & Responsibilities

---

## 1. Owner
- CEO and owner of the organization.
- Has full permissions and authority.
- Can create, update, and delete organizational resources.
- Can create and manage **Admins** and **Managers**.
- Can manage all projects, teams, and users.
- Can delete the entire organization.

## 2. Admin
- Senior developers of the organization.
- Have almost all organizational permissions.
- Can manage projects, teams, **Managers**, **Team Leads**, and **Trainees**.
- Can manage organizational resources.
- Cannot delete the organization or the **Owner**.

## 3. Manager
- Responsible for managing trainees and training activities.
- Can create, update, and delete projects.
- Can create teams and assign **Team Leads**.
- Can assign projects to teams.
- Can create and assign tasks.
- Can set deadlines and monitor trainee progress through daily standups.
- Can review task submissions.

## 4. Team Lead
- Responsible for leading and managing an assigned team.
- Can assign tasks to team members.
- Can monitor trainee progress.
- Can review task submissions and provide feedback.
- Can approve tasks or request improvements if authorized.
- Can guide and support trainees.

## 5. Trainee
- Participates in organizational training activities.
- Can view assigned projects and tasks.
- Can update task progress.
- Can submit completed tasks through GitHub PR or repository links.
- Can view feedback and resubmit tasks for improvement.
- Can submit daily standups and view their progress history.
- Cannot manage teams or assign tasks.






# Algorithm Training Management Platform — 3-Week Roadmap

---

## Week 1: Foundation, Authentication & Essential Workflows

**Goal:** Build the application foundation and deliver user access, organization management, teams, and daily standups.

| Day | Development Tasks | Expected Deliverable |
| :---: | :--- | :--- |
| **1** | Finalize requirements and business rules. Design ERD and database schema. Initialize Express.js, PostgreSQL, Sequelize, and React. Configure GitHub repository and development environment. | Project foundation |
| **2** | Create `Organization`, `User`, and `Invitation` models. Implement invitation creation, email-based registration, invitation token validation, JWT login, and bcrypt password hashing. Develop Login and Registration UI. | Private registration and authentication |
| **3** | Implement RBAC for `Owner`, `Admin`, `Manager`, `Team Lead`, and `Trainee`. Define role permissions. Develop user management APIs and frontend. Test unauthorized access. | User management and RBAC |
| **4** | Create `Team` and `Team Membership` models. Implement team creation, updating, deletion, trainee assignment, and membership validation. Develop Team Management UI. | Team management |
| **5** | Implement Team Lead assignment and replacement rules. Define team membership changes and task ownership behavior. Test team permissions and workflows. | Complete team management |
| **6** | Create `Daily Standup` model and APIs. Implement trainee daily progress submission, standup history, validation, and Manager monitoring. Develop Daily Standup UI. | Daily standup system |
| **7** | Implement Manager remarks on standups. Complete frontend and backend integration. Test all role workflows. Deploy the first working version. | First deployed MVP milestone |

> **Milestone 1:** Authentication, private registration, RBAC, user management, teams, and daily standups are working.

---

## Week 2: Projects, Tasks & Submission Workflow

**Goal:** Build the complete task lifecycle, from assignment to trainee submission and review.

| Day | Development Tasks | Expected Deliverable |
| :---: | :--- | :--- |
| **8** | Create `Project` model and CRUD APIs. Implement project creation, updating, deletion, team assignment, and deadlines. Develop Project Management UI. | Project management |
| **9** | Create `Task` model and CRUD APIs. Define task fields (`title`, `description`, `requirements`, `deadline`, `assignedTo`, `assignedBy`, `status`). Implement Manager and Team Lead task assignment permissions. Develop Task Management UI. | Task creation and assignment |
| **10** | Implement trainee task visibility, teammate task visibility, task details, and status updates (`Assigned`, `In Progress`, `Submitted`). Develop trainee task interface. | Trainee task management |
| **11** | Create `Submission` model. Implement GitHub PR or repository link submission, submission history, validation, and resubmission workflow. Develop Task Submission UI. | GitHub submission system |
| **12** | Create `Review` model. Implement structured review form (`Code Quality`, `Requirements`, `Feedback`, `Final Decision`). Allow authorized internal reviewers to review submissions. Store reviewer ID and review history. | Internal code review system |
| **13** | Implement review decisions (`Approved`, `Needs Improvement`). Connect resubmissions with new reviews while preserving previous review history. Enforce reviewer authorization and prevent duplicate reviews of the same submission. | Complete task review and approval workflow |

> **Milestone 2:** Projects, tasks, GitHub submissions, internal reviews, and resubmissions are working.

---

## Week 3: Dashboard, Testing & Deployment

**Goal:** Complete the management portal, verify business rules, and deliver the final MVP.

| Day | Development Tasks | Expected Deliverable |
| :---: | :--- | :--- |
| **14** | Develop role-based dashboards displaying projects, teams, assigned tasks, trainee progress, standup history, pending reviews, and approved tasks. Write unit, API, and end-to-end tests using the testing tools below. Configure GitHub Actions to run tests automatically on every push. Fix identified bugs. | Complete dashboard and automated testing |
| **15** | Perform complete integration and regression testing. Verify all five roles and their permissions. Test invitations, team workflows, task assignments, GitHub submissions, reviews, and resubmissions. Optimize APIs, fix remaining bugs, deploy the final application, and prepare documentation and demonstration. | Final deployed MVP |

> **Milestone 3:** Complete and deployed Algorithm Training Management Platform.

---

## Testing Tools & Their Purpose

| Tool | Purpose | Where We Will Use It |
| :--- | :--- | :--- |
| **Vitest or Jest** | Test individual business rules, functions, and application logic. For example, verify that a Trainee cannot assign tasks or that only authorized users can approve submissions. | Unit testing |
| **Supertest** | Test backend API routes by sending requests and checking responses, status codes, validation, and permissions. | API testing |
| **Playwright** | Test the application like a real user by opening pages, clicking buttons, filling forms, logging in, submitting tasks, and checking workflows. | End-to-end testing |
| **GitHub Actions** | Automatically run unit, API, and end-to-end tests whenever code is pushed to GitHub or a pull request is created. | Continuous Integration (CI) |

### How the Testing Workflow Will Work

1. **Vitest/Jest:** Verify that individual functions and business rules work correctly.
2. **Supertest:** Verify that backend APIs return the expected results and enforce permissions.
3. **Playwright:** Verify that complete user workflows work correctly through the frontend.
4. **GitHub Actions:** Automatically run the tests on every push and pull request to catch problems before merging.

> **Important:** We will write tests alongside each feature during development, not wait until Day 14. Day 14 and Day 15 will focus on complete integration, regression testing, and fixing issues.

---

## AI Development Tools

I will use the following AI tools to support development and problem-solving throughout this project.

| Tool | Purpose |
| :--- | :--- |
| **OpenCode** | Assist with writing code, implementing features, debugging errors, refactoring, and understanding the existing codebase. |
| **ChatGPT** | Help with system architecture, database design, business logic, planning, understanding concepts, reviewing code, and solving technical problems. |

**Approach:** I will use AI as a development assistant, not just copy and paste generated code. I will understand the requirements, review the generated code, test the implementation, and make sure each feature works as expected.
