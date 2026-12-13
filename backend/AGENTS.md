# Backend

Express + Prisma + PostgreSQL.

All source paths below are relative to `backend/` unless specified otherwise.

# Architecture

- `src/core/<module>/`: fundamental application functionality such as authentication, users and spaces.
- `src/shared/`: module-independent infrastructure, including middleware, errors, validators, configuration and the Prisma client.
- Each module owns its routes, controllers, services and domain-specific logic.
- Keep domain-specific logic within its owning module.

## Dependencies

- Shared never imports from core.
- Cross-domain business logic belongs in the appropriate core module when it represents fundamental application functionality.
- Shared infrastructure belongs in shared.
- Do not introduce circular dependencies.

# Responsibilities

- Routes define endpoints and compose middleware.
- Controllers handle HTTP input and output.
- Services contain business logic and database operations.
- Middleware handles reusable request processing, authentication and authorization.
- Keep controllers thin and services independent of Express.
- Do not pass Express request or response objects into services.
- Reuse existing middleware, validators, services and error types.

# File naming

- `<module>.controllers.ts`
- `<module>.inputs.ts`
- `<module>.outputs.ts`
- `<module>.routes.ts`
- `<module>.services.ts`

Follow existing naming, directory and module conventions.

# Database

- Prisma schemas in `prisma/schema/models/**.prisma` are the source of truth.
- Read relevant schema models before modifying database queries or schemas.
- Follow existing model, field, relation and database table naming conventions.
- Use Prisma Client for database operations.
- Avoid raw SQL unless Prisma cannot express the operation.
- Never interpolate untrusted input into raw SQL.
- Use `select` and `include` deliberately.
- Retrieve only fields and relations required by the operation.
- Never expose password hashes, tokens or other sensitive fields in API responses.
- Avoid N+1 queries and unnecessary database round trips.
- Use transactions for multi-step writes that must succeed or fail atomically.
- Enforce data integrity through appropriate database constraints.
- Preserve existing constraints, indexes and relations unless changes are required.

# Migrations

- Modify the relevant Prisma schema before creating a migration.
- Create migrations using `prisma migrate dev` in the local development environment.
- Never modify, merge or delete existing migrations.
- Never reset the database or perform destructive operations without explicit approval.
- Do not use `prisma db push` as a substitute for migrations.
- Follow existing Docker
