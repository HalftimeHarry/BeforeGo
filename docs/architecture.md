# Architecture

## Current stack

- Frontend: SvelteKit web client in `frontend/`
- Backend: PocketBase service in `backend/`
- Local orchestration: Docker Compose

## Architectural direction

The system should stay simple until the core checklist workflow proves value.

## Core domains

- Identity
- Activities
- Checklists
- Templates
- History
- Premium
- Usage metering

## Boundaries

### Frontend

- Owns UI, form handling, optimistic interactions, and client-side state.
- Should not embed business rules that belong to data or domain services.
- Should organize code by feature instead of by file type once the app grows.
- Uses SvelteKit form actions for server round-trips and Zod-backed Superforms for validation.
- Should read auth state and free-tier quota from SvelteKit server data instead of duplicating billing logic in the browser.

### PocketBase

- Owns persistence, authentication, file storage, and simple backend rules.
- Collection names and field names should stay stable and explicit.
- Hooks or migrations should be added only when client logic is insufficient.
- Owns account-level prompt usage tracking for free-tier enforcement.

## Auth and quota direction

- Authentication should exist, but it should not block the first product impression.
- Guests can generate 3 generic checklist previews before they must create an account.
- Prompt generation is the metered action.
- The initial quota is 10 free prompt generations per account.
- Subscription state should be stored with the user and used to bypass the free limit once billing is active.

## Feature architecture guidelines

- Build vertical slices: UI, data access, and domain behavior for one feature at a time.
- Prefer small modules with clear ownership.
- Keep shared utilities limited and intentional.
- Avoid creating abstractions before two real use cases need them.

## Suggested app structure

As the frontend grows, prefer a structure similar to:

```text
frontend/
  src/
    features/
      activities/
      checklists/
      templates/
      history/
      auth/
    lib/
      pocketbase/
      ui/
      utils/
```

## Non-goals for early architecture

- Microservices
- Premature event systems
- Over-general plugin models
- Heavy state management before the data flow is proven

## Decision rules

- Choose the simpler solution unless scale or product needs clearly require more.
- Optimize for maintainability and speed of iteration.
- Prefer explicit naming over clever abstractions.