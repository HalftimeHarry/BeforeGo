<script>
  import { onMount } from 'svelte';
  import { checklistScenarios } from '$lib/checklist-scenarios';

  export let data;

  const LIST_OPEN_STORAGE_KEY = 'beforego_guest_preview_list_open';
  const examples = checklistScenarios.map((scenario) => scenario.label).slice(0, 8);
  let isListOpen = true;
  let hasLoadedListPreference = false;
  let activityInput = data.activity;

  onMount(() => {
    const storedValue = window.localStorage.getItem(LIST_OPEN_STORAGE_KEY);

    if (storedValue === '0') {
      isListOpen = false;
    } else if (storedValue === '1') {
      isListOpen = true;
    }

    hasLoadedListPreference = true;
  });

  $: if (hasLoadedListPreference) {
    window.localStorage.setItem(LIST_OPEN_STORAGE_KEY, isListOpen ? '1' : '0');
  }

  /** @param {string} example */
  function chooseExample(example) {
    activityInput = example;
  }
</script>

<svelte:head>
  <title>{data.activity} preview</title>
  <meta
    name="description"
    content="A generic BeforeGo checklist preview for guests."
  />
</svelte:head>

<main class="checklist-shell" class:list-collapsed={!isListOpen}>
  <section class="checklist-panel preview-panel">
    <div class="compose-top">
      <h2>What are you doing today?</h2>

      <form method="POST" action="/?/create" class="inline-activity-form">
        <label for="previewActivity">Describe the activity</label>
        <div class="inline-activity-controls">
          <input
            id="previewActivity"
            name="activity"
            type="text"
            bind:value={activityInput}
            autocomplete="off"
            placeholder="Camping, Disneyland, bus ride..."
            required
          />
          <button type="submit">Continue</button>
        </div>
      </form>

      <div class="examples">
        <div class="chips">
          {#each examples as example}
            <button
              type="button"
              class:selected={activityInput === example}
              on:click={() => chooseExample(example)}
            >
              {example}
            </button>
          {/each}
        </div>
      </div>
    </div>

    <p class="eyebrow">Guest preview</p>
    <p class="lede">Only your latest guest preview is shown.</p>

    <div class="preview-banner">
      <p>
        This generic preview is not saved.
        {#if data.guestQuota.remaining > 0}
          You have {data.guestQuota.remaining} of {data.guestQuota.limit} guest previews left.
        {:else}
          Create an account to keep going.
        {/if}
      </p>
      <a href={`/auth?intent=generate&activity=${encodeURIComponent(data.activity)}`}>Create account to save it</a>
    </div>

    <div class="meta-row">
      <span class="meta-pill">{data.scenario.category || 'custom activity'}</span>
      <span class="meta-pill">{data.scenario.checklist.length} items</span>
    </div>

    <details class="list-card" bind:open={isListOpen}>
      <summary class="list-summary">
        <span>{data.activity} preview</span>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </summary>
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
    </details>

    <div class="actions-row">
      <a href="/">Back to home</a>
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

  .checklist-shell.list-collapsed {
    place-items: start center;
    padding-top: 12px;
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

  .lede {
    margin: 14px 0 0;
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

  .compose-top {
    display: grid;
    gap: 14px;
    margin-bottom: 24px;
  }

  .actions-row {
    margin-top: 16px;
    display: grid;
    gap: 14px;
  }

  .compose-top h2 {
    margin: 0;
    font-size: clamp(1.4rem, 4vw, 2rem);
    color: rgba(255, 240, 210, 0.95);
  }

  .inline-activity-form {
    display: grid;
    gap: 10px;
  }

  .inline-activity-form label {
    font-size: 0.9rem;
    font-weight: 700;
    color: rgba(255, 239, 203, 0.9);
  }

  .inline-activity-controls {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }

  .inline-activity-controls input {
    flex: 1 1 260px;
    min-width: 0;
    padding: 12px 14px;
    border-radius: 12px;
    border: 1px solid rgba(255, 255, 255, 0.16);
    background: rgba(255, 255, 255, 0.07);
    color: inherit;
  }

  .inline-activity-controls button {
    padding: 12px 16px;
    border: 0;
    border-radius: 999px;
    background: linear-gradient(135deg, #3fbe6d, #97e6a1);
    color: #0f2a1a;
    font-weight: 700;
    cursor: pointer;
  }

  .examples {
    margin-top: 2px;
  }

  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }

  .chips button {
    padding: 10px 14px;
    border-radius: 999px;
    border: 1px solid transparent;
    background: rgba(255, 255, 255, 0.08);
    color: #f4efe4;
    font-weight: 600;
    cursor: pointer;
    white-space: nowrap;
    max-width: 220px;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .chips button.selected {
    border-color: rgba(151, 230, 161, 0.55);
    background: rgba(151, 230, 161, 0.2);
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

  .list-summary {
    cursor: pointer;
    font-size: clamp(1.8rem, 5vw, 3.2rem);
    font-weight: 800;
    line-height: 1;
    text-transform: capitalize;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 14px;
    color: rgba(255, 228, 171, 0.95);
    margin-bottom: 12px;
    list-style: none;
  }

  .list-summary::-webkit-details-marker {
    display: none;
  }

  .list-summary svg {
    width: 22px;
    height: 22px;
    stroke: currentColor;
    fill: none;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
    transition: transform 160ms ease;
  }

  .list-card[open] .list-summary svg {
    transform: rotate(180deg);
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

  @media (max-width: 640px) {
    .checklist-panel {
      padding: 30px 22px;
    }

    .preview-banner {
      align-items: flex-start;
    }
  }
</style>