# Roadmap

## Delivery model

Every feature should be developed on its own branch from `main` and merged only after validation.

Example branch names:

- `feature/authentication`
- `feature/dashboard`
- `feature/checklists`
- `feature/activities`
- `feature/history`
- `feature/ai`
- `feature/subscriptions`

## Phase 0 - Foundation

- Establish architecture and coding standards.
- Define PocketBase collections and naming conventions.
- Document API boundaries and product language.
- Keep `main` deployable.

## Phase 1 - MVP

- Authentication
- Dashboard
- Activities
- Checklists
- Templates
- History
- Free-tier usage tracking with account conversion

## Recommended first feature

Build the shortest path to user value before deeper platform work.

Primary flow:

1. User answers: "What are you doing today?"
2. User clicks Continue.
3. App generates a checklist.
4. User edits and saves the result.

This flow should be prioritized before premium, AI, or complex account management.

## Phase 2 - Smart Features

- AI-generated checklists
- Weather suggestions
- Location suggestions
- "Forgot last time"
- Duplicate previous activity

## Phase 3 - Premium

- Stripe subscriptions
- Family sharing
- Saved templates
- Offline mode
- Push notifications

## Phase 4 - Growth

- Affiliate links
- Public templates
- Community templates
- Ratings
- Reviews
- Brand partnerships

## Release policy

- `main` stays stable.
- Each feature branch must define a narrow scope before coding starts.
- Merge only after local validation and a review of touched files.
- Avoid bundling unrelated refactors into feature branches.

## Monetization policy

- The product should allow immediate exploration before a hard paywall.
- The initial free tier is 10 checklist-generation prompts per user account.
- Paid access should unlock additional prompt generations and premium features.