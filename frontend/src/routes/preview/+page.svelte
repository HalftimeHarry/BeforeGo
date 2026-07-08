<script>
  export let data;
</script>

<svelte:head>
  <title>{data.activity} preview</title>
  <meta
    name="description"
    content="A generic BeforeGo checklist preview for guests."
  />
</svelte:head>

<main class="checklist-shell">
  <section class="checklist-panel preview-panel">
    <p class="eyebrow">Guest preview</p>
    <h1>{data.activity}</h1>
    <p class="lede">
      {data.scenario.weatherLabel || 'Generic checklist preview ready to review.'}
    </p>

    <div class="preview-banner">
      <p>
        This is a generic preview and is not saved yet.
        {#if data.guestQuota.remaining > 0}
          You have {data.guestQuota.remaining} guest preview{data.guestQuota.remaining === 1 ? '' : 's'} left.
        {:else}
          Create an account to keep going.
        {/if}
      </p>
      <a href={`/auth?intent=generate&activity=${encodeURIComponent(data.activity)}`}>Create account to save it</a>
    </div>

    <div class="meta-row">
      <span class="meta-pill">{data.scenario.category || 'custom activity'}</span>
      <span class="meta-pill">{data.scenario.checklist.length} items</span>
      <span class="meta-pill">generic preview</span>
    </div>

    <div class="list-card">
      <ul>
        {#each data.scenario.checklist as item}
          <li>
            <label>
              <input type="checkbox" disabled />
              <span>{item}</span>
            </label>
          </li>
        {/each}
      </ul>
    </div>

    <div class="actions-row">
      <a href="/">Try another activity</a>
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

  .preview-panel {
    background:
      linear-gradient(180deg, rgba(7, 19, 25, 0.76), rgba(7, 19, 25, 0.72)),
      radial-gradient(circle at top right, rgba(242, 178, 79, 0.2), transparent 32%);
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
    text-transform: capitalize;
  }

  .lede {
    margin: 16px 0 0;
    color: rgba(244, 239, 228, 0.84);
  }

  .preview-banner {
    margin-top: 22px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 14px;
    flex-wrap: wrap;
    padding: 16px 18px;
    border-radius: 18px;
    background: rgba(255, 217, 151, 0.12);
    border: 1px solid rgba(255, 217, 151, 0.22);
  }

  .preview-banner p {
    margin: 0;
    color: rgba(255, 244, 216, 0.94);
  }

  .preview-banner a,
  .actions-row a {
    color: #ffe3a3;
    text-decoration: none;
    font-weight: 700;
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

  .actions-row {
    margin-top: 24px;
  }

  @media (max-width: 640px) {
    .checklist-panel {
      padding: 30px 22px;
    }

    .preview-banner {
      align-items: flex-start;
    }
  }
</style>