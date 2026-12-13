# Frontend

Vite + React + React Compiler. Follow existing architecture and custom services.

React Compiler handles automatic memoization. Prefer idiomatic, pure React code over manual performance optimizations.

All source paths below are relative to `frontend/src/`.

# Structure

- `components/ui/`: generic, presentation-only components such as Button, Card, Chip, Form and Modal. No business logic or application service calls.
- `components/common/`: reusable application-aware components. May consume services through hooks.
- `pages/`: one component per route. Compose existing components and keep page logic thin.
- `services/`: application services implemented as context, provider and hook within a single `index.tsx`, except `services/api/`.
- `services/api/`: plain HTTP client, not a provider. All HTTP requests go through this service.
- `utils/`: pure functions without React dependencies or side effects.
- `assets/styles/`: shared styles, variables, theme, and component styles.
- `assets/img/`: shared images and icons.

# Components

- Use function components and hooks only.
- Reuse existing UI and common components before creating new ones.
- Keep presentation separate from business logic.
- Keep state as local as possible.
- Use the store service only for genuinely shared state.
- Do not introduce abstractions for hypothetical reuse.
- Follow existing component interfaces and composition patterns.

# Services

- Use existing services: `router`, `store`, `auth`, `translation` and `api`.
- Do not introduce alternative routing, state management, translation, HTTP or validation libraries.
- Consume services through their public hooks, never by importing contexts directly.
- Import public service APIs from `@/services/<name>`.
- Register new providers in `components/Providers.tsx`.
- Preserve existing provider dependencies and composition order.
- Keep contexts private to their service implementation.
- Follow the existing service structure:
  - `index.tsx`: context, provider, public hook and state management.
  - `types.ts`: service-specific types and interfaces.
  - `utils.ts`: supporting functions, when needed.
  - Additional files for service-specific configuration or constants, when needed.
- Export the provider and public hook directly from `index.tsx`.
- Do not split contexts, providers and hooks into separate files.
- Do not create barrel files solely to re-export service implementations.
- Preserve existing Vite HMR context identity and fallback behaviour.
- Never call `fetch` directly outside `services/api/`.

# React

- React Compiler is enabled. Rely on automatic memoization.
- Do not introduce `useMemo`, `useCallback` or `React.memo` unless a specific requirement justifies manual memoization.
- Preserve existing manual memoization unless its removal is relevant to the task.
- Follow the Rules of React and the Rules of Hooks.
- Keep components and hooks pure.
- Never mutate props, state or hook arguments.
- Derive values directly during rendering instead of duplicating them in state.
- Use effects only to synchronize with external systems, not to derive state.
- Keep effect dependencies accurate. Do not suppress dependency warnings.
- Do not introduce compiler directives such as `"use no memo"` without explicit approval.
- Handle loading, empty and error states where applicable.
- Preserve existing accessibility and keyboard interactions.

# Translation

- All user-facing strings go through the translation service.
- Reuse existing translation keys when their meaning matches.
- Follow existing translation key naming conventions.
- Update all supported locale files when introducing new keys.
- Never hardcode user-facing text.

# Validation

- Use existing validators from `utils/validaters`.
- Extend existing validators when necessary.
- Do not introduce validation libraries.
- Client-side validation does not replace backend validation.

# Styling

- Styles belong in `assets/styles/`.
- Reuse existing classes, components, CSS variables and design tokens.
- Follow existing SCSS structure and naming conventions.
- Preserve the existing visual language.
- Avoid inline styles unless values must be computed dynamically.
- Do not introduce a new styling framework.
- Do not redesign unrelated components or layouts.

# TypeScript

- Prefer TypeScript for new files.
- Reuse existing types and interfaces.
- Avoid `any` unless unavoidable and justified.
- Existing JavaScript utilities may remain JavaScript unless modified.
- Do not perform unrelated JavaScript-to-TypeScript migrations.

# API integration

- Follow existing API service conventions and response types.
- Do not assume response shapes; inspect the relevant API contract.
- Preserve compatibility with existing backend endpoints.
- Do not expose sensitive information in client logs or UI.
