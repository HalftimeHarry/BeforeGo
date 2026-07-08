# API

## API direction

PocketBase is the primary application backend for the initial product stages.

The API surface should stay thin and aligned with product workflows.

## Core workflow endpoints or services

Early product flows should support:

- sign up and sign in
- sign out and session restore
- generate up to 3 guest preview checklists before account creation is required
- create an activity
- generate a checklist for an activity
- update checklist items
- save templates
- view activity history
- enforce free-tier prompt limits before premium upgrade
- recommend partner products by activity category for logged-in members
- track outbound partner clicks for attribution
- provide admin role tools for partner catalog and user role updates

## API design rules

- Design around user actions, not internal storage details.
- Keep request and response shapes predictable.
- Prefer stable field names over convenience aliases.
- Avoid exposing experimental fields to the UI until they are needed.

## PocketBase usage guidance

- Centralize PocketBase access in a small data access layer.
- Keep auth flows separate from feature-specific collection logic.
- Avoid scattering collection names across the UI.
- Treat prompt generation as a server-side metered event, not as a purely client-side counter.

## Future API expansion

If AI or third-party integrations require custom endpoints later:

- keep them isolated from basic CRUD behavior
- document request and response contracts before coding
- avoid breaking the frontend contract for existing flows