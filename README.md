# BeforeGo MVP Foundation

BeforeGo is a consumer subscription app that helps people remember what to bring before leaving home.

## Tech stack

- SvelteKit + TypeScript frontend
- PocketBase backend (local via Docker Compose)
- Netlify frontend deployment target

## Getting started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy env vars:
   ```bash
   cp .env.example .env
   ```
3. Start PocketBase locally:
   ```bash
   docker compose up -d
   ```
4. Run the frontend:
   ```bash
   npm run dev
   ```

## Routes

- `/`
- `/login`
- `/register`
- `/dashboard`
- `/trips`
- `/trips/[id]`
- `/checklists`
- `/settings`
- `/pricing`

## Frontend foundation

- Services: `authService`, `tripService`, `checklistService`, `aiService`
- Types: `user`, `trip`, `checklist`
- Components: `AppShell`, `TripForm`, `ChecklistCard`, `ChecklistItem`

## Validation

- Type check: `npm run check`
- Build: `npm run build`
