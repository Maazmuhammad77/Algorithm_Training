
# Project Instructions for OpenCode

## 1. Project Context

This is an Algorithm Training Management Platform.

Before generating, modifying, or deleting any code, understand the project's business rules and existing architecture.

## 2. Important Documentation

These files are the source of truth:

- docs/project-overview.md
- docs/business-rules.md
- docs/database-design.md

Always read the relevant documentation before implementing a feature.

Never invent business rules or change existing rules based on your own assumptions.

## 3. Mandatory Workflow Before Coding

Whenever I request a feature or modification:

1. Read the relevant business rules.
2. Inspect the existing code and architecture.
3. Identify the models, routes, controllers, services, and middleware involved.
4. Explain your understanding of the requirements.
5. Identify any missing information or conflicting business rules.
6. Propose a short implementation plan.
7. Wait for my approval before implementing substantial changes.

## 4. Coding Rules

- Follow the existing project architecture.
- Reuse existing code wherever possible.
- Do not create unnecessary files, models, or functions.
- Keep controllers, services, models, and routes properly separated.
- Validate all incoming data.
- Implement proper authentication and authorization.
- Never trust frontend role or permission information.
- Enforce permissions on the backend.
- Follow the database design and relationships.
- Do not duplicate business logic.
- Do not silently change existing functionality.

## 5. Business Rules Are Mandatory

- Business rules always take priority over assumptions.
- Never implement a feature that violates documented business rules.
- If a requested feature conflicts with existing rules, explain the conflict first.
- If documentation is unclear, ask me before making decisions.
- Do not remove or modify existing business rules without my approval.

## 6. Testing Requirements

After implementing a feature:

1. Test the business logic.
2. Test API validation.
3. Test authentication and authorization.
4. Test important success and failure scenarios.
5. Run relevant existing tests.
6. Fix errors caused by your changes.

Use the testing tools configured in the project.

## 7. Code Explanation

After completing each task, explain:

- What you implemented.
- Which files you created or modified.
- Which business rules you followed.
- How the implementation works.
- Which tests you performed.
- Any remaining issues.

## 8. Important Restrictions

Do not:

- Make up business requirements.
- Skip authorization checks.
- Modify unrelated functionality.
- Delete existing code without justification.
- Assume that a Trainee, Manager, Admin, or Owner has permissions without checking the documented rules.
- Generate the entire application in one step.

Work incrementally, one feature at a time.



## 9. Mandatory Business Rule Verification

Before every implementation:

- Identify the relevant business rules.
- Verify that the implementation follows those rules.
- Check whether existing functionality could be affected.

After every implementation:

- Verify the generated code against the documented business rules.
- Check role-based access permissions.
- Check edge cases.
- Report any business rule that was not fully implemented.

Never claim that an implementation follows all business rules without verifying it.


## Project Context

This project manages one organization's algorithm training program.

## Technology Stack

- Frontend: React
- Backend: Node.js + Express.js
- Database: Neon PostgreSQL
- ORM: Sequelize
- Authentication: JWT
- Password hashing: bcrypt
- Frontend hosting: Cloudflare
- Backend hosting: Vercel

## Documentation

Before implementing a feature, read the relevant documentation:

- `docs/project-overview.md`: Understand the overall project.
- `docs/business-rules.md`: Understand application behavior and permissions.
- `docs/database-design.md`: Understand database models and relationships.

These documents are the source of truth. Never invent or change business rules.

## Development Rules

1. Inspect the existing code before making changes.
2. Read only the documentation relevant to the current task.
3. Follow the existing project architecture and coding style.
4. Never create or modify database models without checking the database design.
5. Always enforce permissions on the backend, not just the frontend.
6. Do not implement unrelated features.
7. Explain your implementation plan before making significant changes.
8. Test the implemented functionality before finishing.
9. If a business rule is unclear or conflicting, ask me before implementing it.
10. Do not repeat entire documentation files in your responses.

## Token Efficiency

- Do not read all documentation files for every task.
- Read only the specific sections needed.
- Avoid repeatedly explaining information already available in the project.
- Keep responses concise and focused.
- Do not generate unnecessary files or code.
- Work on one feature at a time.