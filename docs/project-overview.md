
# Algorithm Training Management Platform

## Project Description

A platform for managing a single organization's algorithm training program. It supports user management, projects, tasks, submissions, code reviews, daily standups, performance monitoring, temporary permission requests, and communication through General Chat and Project Chats.

## Technology Stack

| Area | Technology |
|---|---|
| Frontend | React |
| Backend | Node.js + Express.js |
| Database | Neon PostgreSQL |
| ORM | Sequelize |
| Authentication | JWT |
| Password Hashing | bcrypt |

## Deployment

| Component | Hosting / Service |
|---|---|
| Frontend | Cloudflare |
| Backend | Vercel |
| Database | Neon PostgreSQL |

## Application Scope

- The platform supports one organization only.
- Organizational roles are Owner, Admin, Manager, and Trainee.
- Team Lead is a temporary project-level responsibility assigned to a Trainee for a Group Project.
- Users join through invitations rather than unrestricted public registration.

## Main Modules

- Authentication and invitation-based registration
- User and role management
- Solo and Group Project management
- Project membership and Team Lead assignment
- Task assignment and reassignment
- Work submissions and code reviews
- Daily standups and performance monitoring
- Temporary permission requests
- General Chat and Project Chats

## Development Guidance

- Follow `AGENTS.md` for project-specific instructions.
- Treat `docs/business-rules.md` as the source of truth for application behavior and permissions.
- Treat `docs/database-design.md` as the reference for database models and relationships.
- Inspect the existing codebase before making changes.
- Implement and test one feature at a time.
