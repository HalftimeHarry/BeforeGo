# Copilot Guide

## Working model

Use Copilot as a junior developer with a narrow brief.

Good prompts define:

- the feature being built
- the existing service or module to use
- the files or boundaries that must stay untouched
- the framework or pattern to follow
- the expected output and validation step

## Prompt pattern

Use prompts like:

"Build the activity intake page using the existing PocketBase service. Use SvelteKit form actions with Zod and Superforms. Do not modify unrelated files. Follow the current project structure. Add only the minimum code required and include a focused validation step."

## Branching and scope rules

- One feature branch per feature.
- One narrow task per prompt when possible.
- Do not mix architecture work, refactors, and features in a single change.
- Merge into `main` only after the feature has been validated.

## Coding standards

- Prefer small, explicit changes.
- Fix root causes instead of stacking patches.
- Preserve existing conventions unless the task explicitly changes them.
- Avoid editing unrelated files.
- Keep public naming aligned with product language: use `activities`, not `trips`, unless legacy code requires otherwise.
- Default to SvelteKit form actions plus `zod` and `sveltekit-superforms` for user-entered form flows.

## Definition of done for Copilot tasks

- The requested scope is implemented.
- Unrelated files are untouched.
- The narrowest possible validation has been run.
- Any new architectural or product decision is reflected in `docs/`.

## Documentation rule

If a change affects product language, architecture, schema, or API shape, update the relevant document in `docs/` in the same branch.

## Subscription rule

- Authentication and prompt-usage enforcement should be implemented together when touching monetization flows.
- The initial free tier is 10 prompt generations per account unless the relevant docs are updated intentionally.