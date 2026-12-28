# Algorithm_Training

# Role
# 1 Owner
- Owner of the organization.
- Acts as the CEO of the organization.
- Has all permissions and full authority.
- Can create, update and delete organizational resources.
- Can create and manage Admins and Managers.
- Can delete the entire organization.

# 2 Admin
- Senior developers of the organization.
- Have almost all permissions across the organization.
- Can manage projects, teams, trainees and Managers.
- Can manage organizational resources.
- Cannot delete the organization.
- Cannot delete the Owner.

# 3 Manager
- Responsible for managing trainees.
- Can create, update and delete projects.
- Can assign projects to teams.
- Can create teams and assign Team Leads.
- Can set project deadlines.
- Can monitor trainee progress through daily standups.

## 1- Month Roadmap
# Week 1: Backend Foundation
Goal: Set up the backend, database, authentication and authorization.
-  Initialize Node.js + Express.js project.
-  Set up PostgreSQL and Sequelize.
-  Design database schema and ERD.
-  Create User and Organization models.
-  Implement JWT authentication (Register/Login).
-  Implement password hashing using bcrypt.
-  Implement authentication middleware.
-  Implement RBAC (Owner, Admin, Manager).
-  Implement User Management APIs (CRUD).
-  Implement Organization Management APIs.
-  Test authentication and permissions using Postman.
Deliverable: Working backend foundation with authentication, organization and user management.

# Week 2: Core Backend Features
Goal: Develop project, team, task and progress management APIs.
-  Create Project model and CRUD APIs.
-  Create Team model and CRUD APIs.
-  Implement Team Member management.
-  Implement Team Lead assignment.
-  Implement Project-to-Team assignment.
-  Implement Project deadline management.
-  Create Task model and CRUD APIs.
-  Implement task assignment to trainees.
-  Allow trainees to view their assigned tasks.
-  Allow trainees to view teammate tasks.
-  Create Daily Standup model and APIs.
-  Implement trainee daily progress submission.
-  Implement Manager progress monitoring APIs.
-  Implement Manager remarks on standups.
-  Test all APIs using Postman.
Deliverable: Complete core backend business logic and APIs.

# Week 3: Frontend Development
Goal: Develop the Management Portal using React.
-  Initialize React project.
-  Set up Tailwind CSS.
-  Configure React Router.
-  Configure Axios and TanStack Query.
-  Create reusable layouts (Sidebar/Navbar).
-  Develop Login page.
-  Implement authentication integration.
-  Develop Dashboard.
-  Develop User Management interface.
-  Develop Project Management interface.
-  Develop Team Management interface.
-  Implement Team Lead assignment UI.
-  Implement Project deadline UI.
-  Develop Trainee Management interface.
-  Develop Task Management interface.
-  Display assigned tasks and teammate tasks.
Deliverable: Functional Management Portal connected to backend APIs.

# Week 4: Integration, Testing & Deployment
Goal: Complete the platform and prepare the MVP for use.
      Develop Daily Standup interface.
      Develop Trainee Progress Dashboard.
      Display trainee standup history.
      Implement Manager remarks interface.
      Implement role-based UI permissions.
      Complete frontend and backend integration.
      Test Owner permissions.
      Test Admin permissions.
      Test Manager permissions.
      Test trainee task visibility.
      Test project and team workflows.
      Fix bugs and optimize APIs.
      Test complete application.
      Deploy backend and frontend.
      Prepare final project documentation and demonstration.
Deliverable: Working and deployed Algorithm Training Management Platform MVP.
