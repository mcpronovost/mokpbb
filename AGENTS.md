# Project

mokpBB is a modern, self-hostable forum.

- Backend: Express, Prisma, PostgreSQL.
- Frontend: Vite, React.
- Local development: Docker.
- Use PowerShell commands for the local Windows environment.
- Use Linux conventions for Dockerfiles, Nginx and server configurations.

# Scoped instructions

- Follow the applicable nested `AGENTS.md` files.
- Before working on frontend code, ensure `frontend/AGENTS.md` has been read.
- Before working on backend code, ensure `backend/AGENTS.md` has been read.
- For cross-stack tasks, follow both.
- More specific instructions take precedence within their respective scope.

# Implementation

- Follow existing architecture, conventions and patterns.
- Reuse existing services, utilities, components and types.
- Prefer the simplest correct implementation.
- Follow DRY and KISS without sacrificing readability.
- Preserve existing behaviour and public interfaces unless changes are required.
- Handle relevant errors and edge cases explicitly.
- Avoid premature optimization, speculative features and unnecessary abstractions.
- Do not refactor unrelated code.
- Do not overwrite or revert unrelated user changes.

# Dependencies

- Do not introduce third-party dependencies without explicit approval.
- Prefer existing custom implementations and native language or platform features.
- If a dependency is necessary, explain why existing solutions are insufficient and ask for approval.

# Code style

- Use Canadian English for identifiers, comments, documentation and English UI text.
- Use double quotes for string literals where supported.
- Prefer descriptive names and self-explanatory code.
- Comments explain non-obvious decisions, not obvious behaviour.
- Avoid unnecessary boilerplate and redundant logic.
- Never use "copy" to mean written content or UI text. Prefer "content", "text", "subtitle" or "label". The verb "copy" remains acceptable for files and clipboard operations.

# Documentation

- Read `README.md` when working on architecture or project-wide conventions.
- Update `README.md` when changes materially affect documented behaviour, architecture or setup.
- Read additional documentation only when relevant.

# Token efficiency

Minimize total token consumption over execution speed without compromising correctness.

- Inspect only files necessary to complete the task.
- Prefer targeted searches over broad repository exploration.
- Reuse information already available in the current context.
- Avoid repeatedly reading unchanged files.
- Avoid unnecessary planning, exploration and tool calls.
- Do not delegate to subagents unless explicitly requested.
- Do not investigate unrelated issues.
- Stop once implementation and appropriate validation are complete.

# Validation

- Prefer targeted validation relevant to the modified code.
- Run broader checks when changes affect shared behaviour or architecture.
- Do not repeat successful checks unless subsequent changes invalidate them.
- Report unrelated existing failures without fixing them.
- Never claim that unperformed checks passed.
- Do not commit or push changes unless explicitly requested.

# Communication

- Edit project files directly instead of reproducing complete files in responses.
- Ask for clarification only when ambiguity materially affects correctness, architecture or scope.
- Otherwise, follow existing conventions and make reasonable, reversible decisions.
- Keep progress updates and final summaries concise.
- Report relevant changes, validation results and remaining issues.
- Do not repeat unchanged code or provide unsolicited explanations.
