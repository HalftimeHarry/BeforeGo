# Database

## Naming direction

Use `activities` as the primary domain concept instead of `trips`.

This keeps the product flexible for travel and non-travel use cases.

## Initial collections

- `users`
- `activities`
- `activity_templates`
- `checklists`
- `checklist_items`
- `forgotten_items`
- `prompt_generations`

## Collection intent

### users

- Authentication identity
- Profile preferences
- Ownership of user-generated data
- Initial fields: email and password system fields, plus `name` and `preferences_json`
- Monetization fields: `prompt_generation_count`, `free_prompt_limit`, `subscription_status`, `billing_customer_id`

### activities

- The main user scenario or event
- Examples: camping, Disneyland, bus ride, concert, doctor appointment
- Stores title, category, date context, and ownership
- Initial fields: `user`, `title`, `category`, `activity_date`, `location_label`, `summary`, `status`, `remember_for_later`

### activity_templates

- Reusable starting points for common activities
- Can be system-provided or user-created later
- Initial fields: `user`, `name`, `category`, `prompt`, `description`, `is_favorite`

### checklists

- A checklist generated for a specific activity
- Stores status, timestamps, and origin metadata
- Initial fields: `user`, `activity`, `template`, `title`, `status`, `generation_source`, `notes`

### checklist_items

- Individual checklist rows
- Stores label, checked state, order, and optional notes
- Initial fields: `user`, `checklist`, `label`, `notes`, `sort_order`, `is_checked`, `source`

### forgotten_items

- Items the user forgot in past activities
- Used later for smarter suggestions and memory features
- Initial fields: `user`, `activity`, `label`, `notes`, `times_forgotten`, `last_forgotten_at`

### prompt_generations

- Metered checklist-generation events for free-tier enforcement and future analytics
- Initial fields: `user`, `activity_prompt`, `source`

## Data modeling rules

- Start normalized enough to avoid duplication, but do not over-model.
- Prefer explicit fields over opaque JSON blobs for important product data.
- Add relations only when they reflect real product behavior.
- Keep audit fields consistent across collections.

## Baseline fields to standardize

- `id`
- `created`
- `updated`
- `user`

## Migration guidance

- Treat schema changes as product decisions, not incidental edits.
- Document any new collection or field before implementing it.
- Keep collection names stable once client code depends on them.