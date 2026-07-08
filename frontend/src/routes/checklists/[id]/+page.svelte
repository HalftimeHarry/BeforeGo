<script>
  export let data;
</script>

<svelte:head>
  <title>{data.checklist.title}</title>
  <meta
    name="description"
    content="Your generated BeforeGo checklist is ready."
  />
</svelte:head>

<main class="checklist-shell">
  <section class="checklist-panel">
    <p class="eyebrow">Generated checklist</p>
    <h1>{data.activity.title}</h1>
    <p class="lede">
      {data.activity.summary || 'Starter checklist ready to review and edit.'}
    </p>

    {#if data.activity.locationLabel}
      <p class="location-note">Place details: {data.activity.locationLabel}</p>
    {/if}

    <div class="meta-row">
      <span class="meta-pill">{data.activity.category || 'custom activity'}</span>
      <span class="meta-pill">{data.items.length} items</span>
      <span class="meta-pill">{data.checklist.status}</span>
    </div>

    <div class="list-card">
      <ul>
        {#each data.items as item}
          <li>
            <label>
              <input type="checkbox" checked={item.checked} disabled />
              <span>{item.label}</span>
            </label>
            {#if item.notes}
              <p>{item.notes}</p>
            {/if}
          </li>
        {/each}
      </ul>
    </div>

    <div class="actions-row">
      <a href="/">Generate another checklist</a>
    </div>
  </section>
</main>

<style>
  .checklist-shell {
    min-height: calc(100vh - 88px);
    display: grid;
    place-items: center;
    padding: 24px;
  }

  .checklist-panel {
    width: min(860px, 100%);
    padding: 40px;
    border-radius: 28px;
    background: rgba(7, 19, 25, 0.72);
    border: 1px solid rgba(255, 255, 255, 0.1);
    box-shadow: 0 30px 90px rgba(0, 0, 0, 0.28);
    backdrop-filter: blur(14px);
  }

  .eyebrow {
    margin: 0;
    text-transform: uppercase;
    letter-spacing: 0.14em;
    font-size: 0.76rem;
    color: rgba(255, 217, 151, 0.86);
  }

  h1 {
    margin: 14px 0 0;
    font-size: clamp(2.4rem, 6vw, 4.2rem);
    line-height: 0.95;
  }

  .lede {
    margin: 16px 0 0;
    color: rgba(244, 239, 228, 0.84);
  }

  .location-note {
    margin: 10px 0 0;
    color: rgba(255, 238, 201, 0.9);
  }

  .meta-row {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 22px;
  }

  .meta-pill {
    padding: 8px 12px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.08);
    color: #ffe3a3;
    font-size: 0.9rem;
    font-weight: 700;
    text-transform: capitalize;
  }

  .list-card {
    margin-top: 24px;
    padding: 20px;
    border-radius: 22px;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.08);
  }

  ul {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: 14px;
  }

  li {
    padding-bottom: 14px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  }

  li:last-child {
    border-bottom: 0;
    padding-bottom: 0;
  }

  label {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 1rem;
    font-weight: 600;
  }

  input[type='checkbox'] {
    width: 18px;
    height: 18px;
    accent-color: #f2b24f;
  }

  li p {
    margin: 8px 0 0 30px;
    color: rgba(244, 239, 228, 0.7);
  }

  .actions-row {
    margin-top: 24px;
  }

  .actions-row a {
    color: #ffe3a3;
    text-decoration: none;
    font-weight: 700;
  }

  @media (max-width: 640px) {
    .checklist-panel {
      padding: 30px 22px;
    }
  }
</style>