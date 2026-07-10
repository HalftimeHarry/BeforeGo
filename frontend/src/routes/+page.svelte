<script>
  import {
    checklistScenarios,
    defaultChecklistScenario
  } from '$lib/checklist-scenarios';
  import { superForm } from 'sveltekit-superforms/client';

  export let data;

  const examples = checklistScenarios.map((scenario) => scenario.label);
  /** @type {Record<string, string>} */
  const exampleIcons = {
    Camping: 'M12 4 5 10v10h14V10Zm0 4.2 3.9 3.1v5.7h-2.5v-3.3h-2.8v3.3H8.1v-5.7Z',
    'Going to Disneyland': 'M12 3.5 14.2 8l4.8.7-3.5 3.4.8 4.9-4.3-2.3-4.3 2.3.8-4.9L5 8.7 9.8 8Z',
    'DMV appointment': 'M7 4h10a2 2 0 0 1 2 2v12H5V6a2 2 0 0 1 2-2Zm2 3v2h6V7Zm0 4v2h6v-2Z',
    'Taking the bus': 'M7 4h10a2 2 0 0 1 2 2v8.5a2 2 0 0 1-2 2V18a1 1 0 1 1-2 0v-1H9v1a1 1 0 1 1-2 0v-1.5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm1 3v3h8V7Zm1.2 6.2a1 1 0 1 0 0 2 1 1 0 0 0 0-2Zm5.6 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z',
    'Beach day': 'M5 14.5a4.5 4.5 0 0 1 9 0H5Zm10.2 0a3.3 3.3 0 0 1 6.6 0h-6.6ZM12 5.5a1 1 0 0 1 1 1V8h1.5a1 1 0 1 1 0 2H13v1.5a1 1 0 1 1-2 0V10H9.5a1 1 0 1 1 0-2H11V6.5a1 1 0 0 1 1-1Z',
    'Flying for work': 'M20 11.2 13.8 12 10.6 18H8.8l1.5-5-4.2.5L5 12l5.7-2.3L8.8 5h1.8l3.2 4.2 6.2.8Z',
    'Soccer tournament': 'M12 4 17.5 7.2 16.4 13.8 12 17l-4.4-3.2-1.1-6.6Zm0 5.1 1.8 1.3-.4 2.2H10.6l-.4-2.2Zm-5.5 6.3 3.2-2.4 2.3 1.7 2.3-1.7 3.2 2.4L15.5 20h-7Z',
    'Road trip': 'M4 12l3-6h10l3 6v5H4Zm4.5 3a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Zm7 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Z',
    'Hiking day trip': 'M12 4 7.5 10h2.7L8 20h2.5l1.7-5 1.5 2.2V20h2v-5.4L13.8 11H16.5Z',
    'School field trip': 'M4 7.5 12 4l8 3.5-8 3.5Zm2 4.3 6 2.6 6-2.6V16l-6 2.6L6 16Z',
    'Doctor appointment': 'M11 5h2v4h4v2h-4v4h-2v-4H7V9h4Z',
    'Grocery run': 'M6 7h13l-1.3 6.2a2 2 0 0 1-2 1.6H9.4a2 2 0 0 1-2-1.5L6 7Zm2 10.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Zm8 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3ZM6 7 5 4H3',
    'Music festival': 'M12 4v10.2a2.8 2.8 0 1 1-2-2.7V6.2L18 4v8.2a2.8 2.8 0 1 1-2-2.7V5.8Z',
    'Picnic in the park': 'M6 18h12M8 18V9a4 4 0 1 1 8 0v9M9.5 6.5 8 5m6.5 1.5L16 5'
  };
  const genericChecklistIcon =
    'M7 4h10a2 2 0 0 1 2 2v12H5V6a2 2 0 0 1 2-2Zm2 3h6M9 11h6M9 15h4';

  const { enhance, errors, form, message, submitting } = superForm(data.form, {
    resetForm: false
  });

  $: normalizedActivity = ($form.activity || '').trim().toLowerCase();
  $: activeScenario =
    checklistScenarios.find(
      (scenario) => scenario.label.toLowerCase() === normalizedActivity
    ) ||
    defaultChecklistScenario ||
    checklistScenarios[0];

  $: previousRecentPage = Math.max((data.dashboard?.recentChecklistPage ?? 1) - 1, 1);
  $: nextRecentPage = Math.min(
    (data.dashboard?.recentChecklistPage ?? 1) + 1,
    data.dashboard?.recentChecklistPageCount ?? 1
  );

  /** @param {string} example */
  function chooseExample(example) {
    form.update(($form) => ({
      ...$form,
      activity: example
    }));
  }

  /** @param {string} example */
  function iconForExample(example) {
    return exampleIcons[example] || exampleIcons.Camping;
  }

  /** @param {string} activityTitle */
  function iconForActivity(activityTitle) {
    const normalizedActivity = String(activityTitle || '').trim().toLowerCase();

    const exactScenario = checklistScenarios.find(
      (scenario) => scenario.label.toLowerCase() === normalizedActivity
    );

    if (exactScenario) {
      return exampleIcons[exactScenario.label] || genericChecklistIcon;
    }

    const keywordScenario = checklistScenarios.find((scenario) =>
      scenario.keywords.some((keyword) => normalizedActivity.includes(keyword))
    );

    if (keywordScenario) {
      return exampleIcons[keywordScenario.label] || genericChecklistIcon;
    }

    return genericChecklistIcon;
  }
</script>

<svelte:head>
  <title>{data.user ? 'BeforeGo Dashboard' : 'BeforeGo'}</title>
  <meta
    name="description"
    content="Everything you need before you go, starting with a smart checklist plan for your activity."
  />
</svelte:head>

{#if data.user}
  <main class="dashboard-home">
    <section class="panel-card compose-hero" id="create">
      <div class="compose-grid">
        <article class="compose-card">
          <div class="card-header">
            <div>
              <img class="mobile-compose-logo" src="/beforego-logo.svg" alt="BeforeGo logo" />
              <h1>What are you doing today?</h1>
            </div>
          </div>

          <form method="POST" action="?/create" class="composer" use:enhance>
            <label class="label" for="activity">Describe the activity</label>
            <input
              id="activity"
              name="activity"
              type="text"
              bind:value={$form.activity}
              placeholder="Camping, Disneyland, bus ride, beach day..."
              autocomplete="off"
            />

            <label class="place-toggle" for="includePlaceRecord">
              <input
                id="includePlaceRecord"
                name="includePlaceRecord"
                type="checkbox"
                bind:checked={$form.includePlaceRecord}
              />
              <span>Add place details for directions, contacts, and access notes</span>
            </label>

            {#if $form.includePlaceRecord}
              <div class="place-grid">
                <label for="placeAddress">
                  <span class="label">Address</span>
                  <input
                    id="placeAddress"
                    name="placeAddress"
                    type="text"
                    bind:value={$form.placeAddress}
                    placeholder="123 Main St, Suite 201"
                    autocomplete="street-address"
                  />
                </label>

                <label for="placeContact">
                  <span class="label">Contact</span>
                  <input
                    id="placeContact"
                    name="placeContact"
                    type="text"
                    bind:value={$form.placeContact}
                    placeholder="Front desk 555-123-4567"
                    autocomplete="off"
                  />
                </label>

                <label class="place-full" for="accessNotes">
                  <span class="label">Access notes</span>
                  <input
                    id="accessNotes"
                    name="accessNotes"
                    type="text"
                    bind:value={$form.accessNotes}
                    placeholder="Gate code, parking instructions, door code"
                    autocomplete="off"
                  />
                </label>
              </div>

              {#if $errors.placeAddress?.[0]}
                <p class="feedback error">{$errors.placeAddress[0]}</p>
              {/if}

              {#if $errors.placeContact?.[0]}
                <p class="feedback error">{$errors.placeContact[0]}</p>
              {/if}

              {#if $errors.accessNotes?.[0]}
                <p class="feedback error">{$errors.accessNotes[0]}</p>
              {/if}
            {/if}

            {#if $errors.activity?.[0]}
              <p class="feedback error">{$errors.activity[0]}</p>
            {/if}

            {#if $message}
              <p class="feedback success">{$message}</p>
            {/if}

            <button type="submit" disabled={$submitting}>
              {$submitting ? 'Building checklist...' : 'Generate checklist'}
            </button>
          </form>

          <div class="examples">
            <div class="chips">
              {#each examples as example}
                <button
                  type="button"
                  class:selected={$form.activity === example}
                  on:click={() => chooseExample(example)}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d={iconForExample(example)} />
                  </svg>
                  <span>{example}</span>
                </button>
              {/each}
            </div>
          </div>
        </article>

        <aside class="compose-preview">
          <p class="label">
            {#if data.dashboard?.recentChecklists?.length}
              Recent checklists
            {:else}
              Example checklist
            {/if}
          </p>
          <div class="diagram-card">
            {#if data.dashboard?.recentChecklists?.length}
              <div class="recent-list-header">
                <strong>{data.dashboard?.recentChecklistTotal ?? 0} saved</strong>
                <span>
                  Page {data.dashboard?.recentChecklistPage ?? 1} of {data.dashboard?.recentChecklistPageCount ?? 1}
                </span>
              </div>

              <div class="recent-list recent-list-compact">
                {#each data.dashboard.recentChecklists as checklist}
                  <a class="recent-item" href={`/checklists/${checklist.id}`}>
                    <div class="recent-item-icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path d={iconForActivity(checklist.activityTitle)} />
                      </svg>
                    </div>

                    <div>
                      <p class="recent-activity">{checklist.activityTitle}</p>
                      <strong>{checklist.title}</strong>
                      <span>{checklist.notes || 'Open the checklist to review, edit, or complete it.'}</span>
                    </div>

                    <span class="recent-status">{checklist.status}</span>
                  </a>
                {/each}
              </div>

              {#if (data.dashboard?.recentChecklistPageCount ?? 1) > 1}
                <div class="recent-pagination">
                  <a
                    class:disabled={(data.dashboard?.recentChecklistPage ?? 1) <= 1}
                    href={`/?recentPage=${previousRecentPage}#create`}
                    aria-disabled={(data.dashboard?.recentChecklistPage ?? 1) <= 1}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M15 6 9 12l6 6" />
                    </svg>
                    <span>Previous</span>
                  </a>
                  <a
                    class:disabled={(data.dashboard?.recentChecklistPage ?? 1) >= (data.dashboard?.recentChecklistPageCount ?? 1)}
                    href={`/?recentPage=${nextRecentPage}#create`}
                    aria-disabled={(data.dashboard?.recentChecklistPage ?? 1) >= (data.dashboard?.recentChecklistPageCount ?? 1)}
                  >
                    <span>Next</span>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="m9 6 6 6-6 6" />
                    </svg>
                  </a>
                </div>
              {/if}
            {:else}
              <div class="example-preview">
                <div class="diagram-step">
                  <span class="step-tag">1</span>
                  <p class="step-title">Current plan</p>
                  <p class="step-copy">{activeScenario.prompt}</p>
                </div>

                <div class="diagram-arrow" aria-hidden="true"></div>

                <div class="diagram-step">
                  <span class="step-tag">2</span>
                  <p class="step-title">Checklist preview</p>
                  <p class="weather-chip">{activeScenario.weatherLabel}</p>
                  <ul>
                    {#each activeScenario.checklist as item}
                      <li>{item}</li>
                    {/each}
                  </ul>
                </div>
              </div>
            {/if}
          </div>
        </aside>
      </div>
    </section>

    <section class="dashboard-grid">
      <article class="panel-card promise-card">
        <p class="label">Product promise</p>
        <h2>Never forget what matters.</h2>
        <p class="preview-copy">
          One short plan becomes a realistic checklist for the day ahead,
          with the practical items people actually forget when they are rushing
          out the door.
        </p>
      </article>
    </section>
  </main>
{:else}
  <main class="shell">
    <section class="panel">
      <div class="content-grid">
        <div class="content-main">
          <div class="guest-hero-mark">
            <span class="section-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12 3.5 14.2 8l4.8.7-3.5 3.4.8 4.9-4.3-2.3-4.3 2.3.8-4.9L5 8.7 9.8 8Z" />
              </svg>
            </span>
            <h1>What are you doing today?</h1>
          </div>
          <p class="sublede">Everything you need. Before you go.</p>

          <div class="guest-note">
            <span class="section-icon note-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12 3 4.5 6v5.4c0 4.4 3.1 8.4 7.5 9.6 4.4-1.2 7.5-5.2 7.5-9.6V6Zm0 4 3.8 1.5v2.9c0 2.9-1.9 5.6-4.8 6.6-2.9-1-4.8-3.7-4.8-6.6V8.5Z" />
              </svg>
            </span>
            <p>
              Guests can preview generic checklists 3 times. After that, create an account to keep going and unlock 10 custom checklist generations.
            </p>
          </div>

          <form method="POST" action="?/create" class="composer" use:enhance>
            <label class="label label-row" for="activity">
              <span class="section-icon inline-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M4 17.2V20h2.8l8.3-8.3-2.8-2.8Zm12.8-7.7a.9.9 0 0 0 0-1.3l-1.9-1.9a.9.9 0 0 0-1.3 0l-1.5 1.5 2.8 2.8Z" />
                </svg>
              </span>
              <span>Describe the activity</span>
            </label>
            <input
              id="activity"
              name="activity"
              type="text"
              bind:value={$form.activity}
              placeholder="Camping, Disneyland, bus ride, beach day..."
              autocomplete="off"
            />

            {#if $errors.activity?.[0]}
              <p class="feedback error">{$errors.activity[0]}</p>
            {/if}

            {#if $message}
              <p class="feedback success">{$message}</p>
            {/if}

            <button type="submit" disabled={$submitting}>
              <span>{$submitting ? 'Checking...' : 'Continue'}</span>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h12M13 6l6 6-6 6" />
              </svg>
            </button>
          </form>

          <div class="examples">
            <div class="chips">
              {#each examples as example}
                <button
                  type="button"
                  class:selected={$form.activity === example}
                  on:click={() => chooseExample(example)}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d={iconForExample(example)} />
                  </svg>
                  <span>{example}</span>
                </button>
              {/each}
            </div>

            <div class="access-card">
              <p class="access-title label-row">
                <span class="section-icon inline-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M12 4a6 6 0 0 1 6 6v2h1a1 1 0 0 1 1 1v5.5A2.5 2.5 0 0 1 17.5 21h-11A2.5 2.5 0 0 1 4 18.5V13a1 1 0 0 1 1-1h1v-2a6 6 0 0 1 6-6Zm-4 8h8v-2a4 4 0 0 0-8 0Zm4 3a1.5 1.5 0 0 0-.7 2.8v1.2h1.4v-1.2A1.5 1.5 0 0 0 12 15Z" />
                  </svg>
                </span>
                <span>How access works</span>
              </p>
              <p class="access-copy">
                Anonymous visitors get 3 tries using the example activities above.
                After that, create an account to unlock 10 free checklist generations for your own custom activities.
              </p>
            </div>
          </div>
        </div>

        <aside class="content-visual">
          <p class="label">How it works</p>
          <div class="diagram-card">
            <div class="diagram-step">
              <span class="step-tag">1</span>
              <p class="step-title">Tell BeforeGo the plan</p>
              <p class="step-copy">{activeScenario.prompt}</p>
            </div>

            <div class="diagram-arrow" aria-hidden="true"></div>

            <div class="diagram-step">
              <span class="step-tag">2</span>
              <p class="step-title">BeforeGo builds the checklist</p>
              <p class="weather-chip">{activeScenario.weatherLabel}</p>
              <ul>
                {#each activeScenario.checklist as item}
                  <li>{item}</li>
                {/each}
              </ul>
            </div>

            <div class="diagram-arrow" aria-hidden="true"></div>

            <div class="diagram-step">
              <span class="step-tag">3</span>
              <p class="step-title">It gets smarter next time</p>
              <p class="step-copy">"{activeScenario.memory}"</p>
            </div>
          </div>
        </aside>
      </div>

      <footer class="page-footer">
        <div class="footer-main">
          <div class="footer-brand">
            <img src="/favicon.svg" alt="BeforeGo check mark" class="footer-mark" />
            <div>
              <p class="footer-title">BeforeGo</p>
              <p class="footer-copy">Leave prepared. Every time.</p>
            </div>
          </div>

          <div class="footer-promise">
            <p class="label">Product promise</p>
            <p class="preview-title">Never forget what matters.</p>
            <p class="preview-copy">
              One short plan becomes a realistic checklist for the day ahead,
              with the practical items people actually forget when they're rushing
              out the door.
            </p>
          </div>
        </div>

        <div class="footer-links">
          <a href="/auth">Create account</a>
        </div>
      </footer>
    </section>
  </main>
{/if}

<style>
  .shell {
    min-height: 100vh;
    display: grid;
    place-items: center;
    padding: 24px;
  }

  .dashboard-home {
    padding: 28px;
    display: grid;
    gap: 22px;
  }

  .panel,
  .panel-card {
    border-radius: 28px;
    background: rgba(7, 19, 25, 0.72);
    border: 1px solid rgba(255, 255, 255, 0.1);
    box-shadow: 0 30px 90px rgba(0, 0, 0, 0.28);
    backdrop-filter: blur(14px);
  }

  .panel {
    width: min(1180px, 100%);
    padding: 48px;
  }

  .panel-card {
    padding: 28px;
  }

  .content-grid {
    display: grid;
    grid-template-columns: minmax(0, 1.1fr) minmax(320px, 0.9fr);
    gap: 36px;
    align-items: start;
  }

  .dashboard-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 22px;
    align-items: start;
  }

  .content-main,
  .content-visual {
    min-width: 0;
  }

  .content-visual {
    display: grid;
    gap: 20px;
  }

  .guest-hero-mark {
    display: flex;
    align-items: center;
    gap: 14px;
  }

  .section-icon {
    width: 42px;
    height: 42px;
    border-radius: 14px;
    display: inline-grid;
    place-items: center;
    background: rgba(255, 217, 151, 0.12);
    border: 1px solid rgba(255, 217, 151, 0.18);
    color: #ffe3a3;
    flex: 0 0 auto;
  }

  .section-icon svg {
    width: 20px;
    height: 20px;
    fill: currentColor;
    stroke: none;
  }

  .inline-icon {
    width: 28px;
    height: 28px;
    border-radius: 10px;
  }

  .inline-icon svg {
    width: 16px;
    height: 16px;
  }

  .label {
    margin: 0;
    text-transform: uppercase;
    letter-spacing: 0.14em;
    font-size: 0.76rem;
    color: rgba(255, 217, 151, 0.86);
  }

  h1 {
    margin: 14px 0 0;
    font-size: clamp(2.9rem, 8vw, 5.2rem);
    line-height: 0.94;
  }

  h2 {
    margin: 10px 0 0;
    font-size: clamp(1.7rem, 3vw, 2.2rem);
    line-height: 0.98;
  }

  .sublede {
    margin: 18px 0 0;
    max-width: 32rem;
    font-size: 1.12rem;
    color: rgba(244, 239, 228, 0.82);
  }

  .compose-hero {
    min-height: calc(100vh - 76px);
    display: grid;
    align-content: center;
  }

  .compose-grid {
    display: grid;
    grid-template-columns: minmax(0, 1.15fr) minmax(320px, 0.85fr);
    gap: 32px;
    align-items: start;
  }

  .compose-hero .compose-card,
  .compose-preview {
    min-width: 0;
  }

  .compose-preview {
    display: grid;
    gap: 14px;
  }

  .card-header {
    display: flex;
    align-items: start;
    justify-content: space-between;
    gap: 18px;
  }

  .mobile-compose-logo {
    display: none;
  }

  .composer {
    margin-top: 34px;
    display: grid;
    gap: 12px;
  }

  .place-toggle {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    font-size: 0.94rem;
    color: rgba(244, 239, 228, 0.84);
  }

  .place-toggle input {
    width: 16px;
    height: 16px;
    accent-color: #f2b24f;
  }

  .place-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }

  .place-full {
    grid-column: 1 / -1;
  }

  .label-row {
    display: inline-flex;
    align-items: center;
    gap: 10px;
  }

  .guest-note {
    margin: 16px 0 0;
    max-width: 34rem;
    display: flex;
    align-items: flex-start;
    gap: 12px;
    color: rgba(255, 238, 201, 0.9);
  }

  .guest-note p {
    margin: 0;
  }

  .note-icon {
    margin-top: 2px;
    width: 36px;
    height: 36px;
    border-radius: 12px;
  }

  input {
    width: 100%;
    padding: 18px 20px;
    border: 1px solid rgba(255, 255, 255, 0.16);
    border-radius: 18px;
    background: rgba(255, 255, 255, 0.07);
    color: inherit;
  }

  input::placeholder {
    color: rgba(244, 239, 228, 0.48);
  }

  input:focus {
    outline: 2px solid rgba(255, 217, 151, 0.45);
    outline-offset: 2px;
  }

  button {
    width: fit-content;
    padding: 14px 18px;
    border: 0;
    border-radius: 999px;
    background: linear-gradient(135deg, #f2b24f, #ffdb96);
    color: #10212d;
    font-weight: 700;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 10px;
  }

  button svg {
    width: 18px;
    height: 18px;
    stroke: currentColor;
    fill: none;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  button:disabled {
    opacity: 0.7;
    cursor: progress;
  }

  .feedback {
    margin: 0;
    font-size: 0.95rem;
  }

  .feedback.error {
    color: #ffb4a6;
  }

  .feedback.success {
    color: #b8f3c6;
  }

  .examples {
    margin-top: 30px;
  }

  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 12px;
  }

  .chips button {
    padding: 11px 14px;
    background: rgba(255, 255, 255, 0.08);
    color: #f4efe4;
    border: 1px solid transparent;
    font-weight: 500;
    align-items: center;
  }

  .chips button svg {
    width: 16px;
    height: 16px;
    fill: currentColor;
    stroke: none;
  }

  .chips button.selected {
    border-color: rgba(255, 217, 151, 0.65);
    background: rgba(255, 217, 151, 0.16);
  }

  .access-card {
    margin-top: 16px;
    padding: 16px 18px;
    border-radius: 20px;
    background: rgba(255, 217, 151, 0.08);
    border: 1px solid rgba(255, 217, 151, 0.18);
  }

  .access-title {
    margin: 0;
    font-size: 0.98rem;
    font-weight: 700;
    color: #fff0c9;
  }

  .access-copy {
    margin: 8px 0 0;
    color: rgba(244, 239, 228, 0.82);
  }

  .diagram-card {
    background:
      linear-gradient(180deg, rgba(255, 255, 255, 0.06), rgba(255, 255, 255, 0.03)),
      radial-gradient(circle at top right, rgba(242, 184, 75, 0.14), transparent 36%);
  }

  .diagram-card {
    display: grid;
    gap: 14px;
    margin-top: 18px;
  }

  .diagram-card {
    margin-top: 0;
    padding: 18px 20px;
    border-radius: 20px;
    border: 1px solid rgba(255, 255, 255, 0.08);
  }

  .diagram-step {
    padding: 18px;
    border-radius: 20px;
    background: rgba(9, 27, 35, 0.62);
    border: 1px solid rgba(255, 255, 255, 0.08);
  }

  .step-tag {
    display: inline-grid;
    place-items: center;
    width: 30px;
    height: 30px;
    border-radius: 999px;
    background: rgba(242, 184, 75, 0.2);
    color: #ffe3a3;
    font-size: 0.8rem;
    font-weight: 800;
  }

  .step-title {
    margin: 12px 0 6px;
    font-size: 1.05rem;
    font-weight: 700;
  }

  .step-copy,
  .preview-copy {
    margin: 0;
    color: rgba(244, 239, 228, 0.82);
  }

  .weather-chip {
    display: inline-flex;
    align-items: center;
    margin: 0 0 14px;
    padding: 8px 12px;
    border-radius: 999px;
    background: rgba(242, 184, 75, 0.14);
    color: #ffe3a3;
    font-size: 0.85rem;
    font-weight: 700;
    letter-spacing: 0.02em;
  }

  .diagram-arrow {
    width: 2px;
    height: 22px;
    margin-left: 14px;
    background: linear-gradient(180deg, rgba(242, 184, 75, 0.9), rgba(242, 184, 75, 0));
    position: relative;
  }

  .diagram-arrow::after {
    content: '';
    position: absolute;
    left: -4px;
    bottom: -3px;
    width: 10px;
    height: 10px;
    border-right: 2px solid rgba(242, 184, 75, 0.9);
    border-bottom: 2px solid rgba(242, 184, 75, 0.9);
    transform: rotate(45deg);
  }

  ul {
    margin: 0;
    padding-left: 20px;
    display: grid;
    gap: 8px;
    color: rgba(244, 239, 228, 0.88);
  }

  .recent-list {
    display: grid;
    gap: 12px;
    margin-top: 18px;
  }

  .recent-list-header {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    color: rgba(244, 239, 228, 0.78);
  }

  .recent-list-header strong {
    color: #fff0c9;
    font-size: 1rem;
  }

  .recent-list-header span {
    font-size: 0.88rem;
  }

  .recent-list-compact {
    margin-top: 0;
  }

  .example-preview {
    display: grid;
    gap: 14px;
  }

  .recent-item {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto;
    gap: 16px;
    padding: 16px;
    border-radius: 20px;
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid rgba(255, 255, 255, 0.08);
    color: inherit;
    text-decoration: none;
  }

  .recent-item-icon {
    width: 40px;
    height: 40px;
    border-radius: 12px;
    display: grid;
    place-items: center;
    background: rgba(255, 217, 151, 0.1);
    border: 1px solid rgba(255, 217, 151, 0.18);
    color: #ffe3a3;
    flex: 0 0 auto;
  }

  .recent-item-icon svg {
    width: 18px;
    height: 18px;
    stroke: currentColor;
    fill: none;
    stroke-width: 1.9;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .recent-item:hover {
    border-color: rgba(255, 217, 151, 0.24);
    background: rgba(255, 217, 151, 0.08);
  }

  .recent-activity,
  .recent-item span {
    margin: 0;
    color: rgba(244, 239, 228, 0.72);
  }

  .recent-item strong {
    display: block;
    margin: 5px 0 6px;
    font-size: 1rem;
    color: #fff0c9;
  }

  .recent-status {
    align-self: start;
    padding: 8px 10px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.08);
    color: #ffe3a3;
    font-size: 0.8rem;
    font-weight: 700;
    text-transform: capitalize;
    white-space: nowrap;
  }

  .recent-pagination {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    margin-top: 16px;
  }

  .recent-pagination a {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 38px;
    padding: 0 14px;
    border-radius: 999px;
    border: 1px solid rgba(255, 255, 255, 0.14);
    background: rgba(255, 255, 255, 0.06);
    color: #f4efe4;
    text-decoration: none;
    font-weight: 600;
  }

  .recent-pagination a.disabled {
    opacity: 0.45;
    pointer-events: none;
  }

  .page-footer {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: start;
    gap: 20px 28px;
    margin-top: 36px;
    padding-top: 24px;
    border-top: 1px solid rgba(255, 255, 255, 0.12);
  }

  .footer-main {
    display: grid;
    gap: 16px;
  }

  .footer-promise {
    max-width: 34rem;
  }

  .footer-brand {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .footer-title {
    margin: 0;
    font-size: 1rem;
    font-weight: 700;
    color: #fff0c9;
  }

  .footer-mark {
    width: 38px;
    height: 38px;
    flex: 0 0 auto;
    border-radius: 10px;
    box-shadow: 0 10px 24px rgba(0, 0, 0, 0.18);
  }

  .footer-copy {
    margin: 6px 0 0;
    color: rgba(244, 239, 228, 0.72);
  }

  .footer-links {
    display: flex;
    gap: 14px;
    flex-wrap: wrap;
    align-items: flex-start;
    justify-content: flex-end;
  }

  .footer-links a {
    color: #ffe3a3;
    text-decoration: none;
    font-weight: 600;
  }

  @media (max-width: 960px) {
    .dashboard-grid,
    .content-grid,
    .compose-grid {
      grid-template-columns: 1fr;
    }

    .mobile-compose-logo {
      display: block;
      width: min(220px, 48vw);
      height: auto;
      margin: -6px 0 8px;
    }

    .content-visual {
      order: -1;
    }

  }

  @media (max-width: 768px) {
    .panel {
      padding: 28px 20px;
    }

    .shell {
      padding: 16px;
    }

    .page-footer {
      grid-template-columns: 1fr;
      gap: 20px 14px;
      margin-top: 24px;
    }

    .footer-links {
      justify-content: flex-start;
    }

    .diagram-arrow {
      display: none;
    }

    .guest-note {
      max-width: 100%;
      margin: 12px 0 0;
    }

    .access-card {
      margin-top: 14px;
    }

    h1 {
      font-size: 2rem;
    }

    .chips {
      gap: 8px;
      margin-top: 10px;
    }

    .chips button {
      padding: 10px 12px;
      font-size: 0.85rem;
    }

    .chips button span {
      display: none;
    }

    .chips button svg {
      width: 18px;
      height: 18px;
    }
  }

  @media (max-width: 640px) {
    .dashboard-home {
      padding: 14px;
      gap: 16px;
    }

    .panel,
    .panel-card {
      padding: 20px 16px;
      border-radius: 20px;
    }

    .shell {
      padding: 12px;
    }

    h1 {
      font-size: 1.6rem;
      margin: 0;
    }

    .sublede {
      font-size: 0.9rem;
      margin: 4px 0 12px;
    }

    .mobile-compose-logo {
      display: block;
      width: min(140px, 50vw);
      height: auto;
      margin: -4px 0 6px;
    }

    .composer {
      margin-top: 20px;
      gap: 10px;
    }

    input {
      padding: 14px 16px;
      font-size: 0.95rem;
    }

    button {
      padding: 12px 16px;
      font-size: 0.9rem;
    }

    .label {
      font-size: 0.85rem;
    }

    .place-grid {
      grid-template-columns: 1fr;
      gap: 10px;
    }

    .examples {
      margin-top: 18px;
    }

    .chips {
      gap: 6px;
      margin-top: 8px;
    }

    .chips button {
      padding: 8px 10px;
      font-size: 0.75rem;
    }

    .chips button span {
      display: none;
    }

    .diagram-card {
      padding: 14px 16px;
      gap: 12px;
    }

    .diagram-step {
      padding: 14px;
    }

    .step-title {
      margin: 10px 0 4px;
      font-size: 0.9rem;
    }

    .step-copy {
      font-size: 0.85rem;
    }

    .weather-chip {
      font-size: 0.75rem;
      padding: 6px 10px;
      margin: 0 0 10px;
    }

    .step-tag {
      width: 24px;
      height: 24px;
      font-size: 0.7rem;
    }

    ul {
      padding-left: 18px;
      gap: 6px;
      font-size: 0.85rem;
    }

    .guest-note {
      margin: 10px 0 0;
      gap: 10px;
      font-size: 0.85rem;
    }

    .note-icon {
      width: 28px;
      height: 28px;
      flex-shrink: 0;
    }

    .access-card {
      margin-top: 12px;
      padding: 12px 14px;
      border-radius: 16px;
    }

    .access-title {
      font-size: 0.85rem;
      margin: 0;
    }

    .access-copy {
      margin: 6px 0 0;
      font-size: 0.8rem;
    }

    .page-footer {
      grid-template-columns: 1fr;
      gap: 16px 12px;
      margin-top: 16px;
      padding-top: 16px;
    }

    .footer-main {
      gap: 12px;
    }

    .footer-brand {
      gap: 10px;
    }

    .footer-mark {
      width: 32px;
      height: 32px;
    }

    .footer-title {
      font-size: 0.9rem;
    }

    .footer-copy {
      font-size: 0.8rem;
      margin: 4px 0 0;
    }

    .footer-promise {
      max-width: 100%;
    }

    .preview-title {
      font-size: 0.95rem;
      margin: 0 0 4px;
    }

    .preview-copy {
      font-size: 0.8rem;
    }

    .recent-item {
      gap: 12px;
      padding: 12px;
      border-radius: 16px;
    }

    .recent-item-icon {
      width: 36px;
      height: 36px;
      border-radius: 10px;
    }

    .recent-item strong {
      font-size: 0.9rem;
      margin: 4px 0 4px;
    }

    .recent-activity,
    .recent-item span {
      font-size: 0.75rem;
    }

    .recent-status {
      padding: 6px 8px;
      font-size: 0.7rem;
    }

    .place-toggle {
      font-size: 0.85rem;
    }
  }
</style>
