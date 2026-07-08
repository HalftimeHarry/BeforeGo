# Database

## Naming direction

Use `activities` as the primary domain concept instead of `trips`.

This keeps the product flexible for travel and non-travel use cases.

## Initial collections

- `users`
- `user_profile`
- `user_settings`
- `activities`
- `activity_templates`
- `checklists`
- `checklist_items`
- `forgotten_items`
- `prompt_generations`
- `partner_products`
- `partner_clicks`

## Collection intent

### users

- Authentication identity
- Ownership of user-generated data
- Initial fields: email and password system fields, plus `name` and `preferences_json`
- Monetization fields: `prompt_generation_count`, `free_prompt_limit`, `subscription_status`, `billing_customer_id`
- Access-control fields: `app_role`, `partnership_status`

### user_profile

- One record per user for stable context the AI should consider
- Initial fields: `user`, `home_environment`, `climate_notes`, `region`, `terrain_notes`, `seasonal_context`

### user_settings

- One record per user for preference knobs that shape checklist generation
- Initial fields: `user`, `checklist_detail`, `packing_style`, `ai_tone`, `climate_sensitivity`, `priority_notes`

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

### partner_products

- Admin-managed affiliate catalog that powers recommendation cards on checklist pages
- Initial fields: `name`, `partner_name`, `target_category`, `description`, `price_note`, `affiliate_url`, `commission_model`, `is_active`, `priority`, `created_by`

### partner_clicks

- Attribution events for outbound partner clicks
- Initial fields: `user`, `product`, `activity_category`, `placement`

## Data modeling rules

- Start normalized enough to avoid duplication, but do not over-model.
- Prefer explicit fields over opaque JSON blobs for important product data.
- Add relations only when they reflect real product behavior.
- Split durable profile context from mutable generation preferences when the AI should use both.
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