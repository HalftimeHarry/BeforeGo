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
    'Taking the bus': 'M7 4h10a2 2 0 0 1 2 2v8.5a2 2 0 0 1-2 2V18a1 1 0 1 1-2 0v-1H9v1a1 1 0 1 1-2 0v-1.5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm1 3v3h8V7Zm1.2 6.2a1 1 0 1 0 0 2 1 1 0 0 0 0-2Zm5.6 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z',
    'Beach day': 'M5 14.5a4.5 4.5 0 0 1 9 0H5Zm10.2 0a3.3 3.3 0 0 1 6.6 0h-6.6ZM12 5.5a1 1 0 0 1 1 1V8h1.5a1 1 0 1 1 0 2H13v1.5a1 1 0 1 1-2 0V10H9.5a1 1 0 1 1 0-2H11V6.5a1 1 0 0 1 1-1Z',
    'Flying for work': 'M20 11.2 13.8 12 10.6 18H8.8l1.5-5-4.2.5L5 12l5.7-2.3L8.8 5h1.8l3.2 4.2 6.2.8Z',
    'Soccer tournament': 'M12 4 17.5 7.2 16.4 13.8 12 17l-4.4-3.2-1.1-6.6Zm0 5.1 1.8 1.3-.4 2.2H10.6l-.4-2.2Zm-5.5 6.3 3.2-2.4 2.3 1.7 2.3-1.7 3.2 2.4L15.5 20h-7Z'
  };

  const { enhance, errors, form, message, submitting } = superForm(data.form, {
    resetForm: false
  });

  let profileForm = {
    homeEnvironment: data.userProfile?.homeEnvironment || '',
    climateNotes: data.userProfile?.climateNotes || '',
    region: data.userProfile?.region || '',
    terrainNotes: data.userProfile?.terrainNotes || '',
    seasonalContext: data.userProfile?.seasonalContext || ''
  };

  let settingsForm = {
    checklistDetail: data.userSettings?.checklistDetail || 'balanced',
    packingStyle: data.userSettings?.packingStyle || 'balanced',
    aiTone: data.userSettings?.aiTone || 'practical',
    climateSensitivity: data.userSettings?.climateSensitivity || 'standard',
    priorityNotes: data.userSettings?.priorityNotes || ''
  };

  const profileEnvironmentOptions = [
    'desert',
    'mountains',
    'coast',
    'forest',
    'urban',
    'suburban',
    'rural',
    'other'
  ];

  const detailLevelOptions = ['brief', 'balanced', 'thorough'];
  const packingStyleOptions = ['minimal', 'balanced', 'thorough'];
  const toneOptions = ['practical', 'friendly', 'upbeat', 'calm'];
  const climateSensitivityOptions = ['standard', 'high', 'very high'];

  $: normalizedActivity = ($form.activity || '').trim().toLowerCase();
  $: activeScenario =
    checklistScenarios.find(
      (scenario) => scenario.label.toLowerCase() === normalizedActivity
    ) ||
    defaultChecklistScenario ||
    checklistScenarios[0];

  $: displayName = data.user?.name || data.user?.email?.split('@')[0] || 'there';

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
</script>

<svelte:head>
  <title>{data.user ? 'BeforeGo Dashboard' : 'BeforeGo'}</title>
  <meta
    name="description"
    content="Everything you need before you go, starting with a simple activity prompt."
  />
</svelte:head>

{#if data.user}
  <main class="dashboard-home">
    <section class="panel-card compose-hero" id="create">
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
          <p class="label">Quick starts</p>
          <div class="chips">
            {#each examples as example}
              <button
                type="button"
                class:selected={$form.activity === example}
                on:click={() => chooseExample(example)}
              >
                {example}
              </button>
            {/each}
          </div>
        </div>
      </article>
    </section>

    <section class="stats-grid">
      <article class="panel-card stat-card">
        <p class="label">Free prompts remaining</p>
        <strong>{data.quota?.remaining ?? 0}</strong>
        <span>Your current plan still includes {data.quota?.limit ?? 10} total prompts.</span>
      </article>

      <article class="panel-card stat-card">
        <p class="label">Activities planned</p>
        <strong>{data.dashboard?.activityCount ?? 0}</strong>
        <span>Every checklist starts from a real activity you describe.</span>
      </article>

      <article class="panel-card stat-card">
        <p class="label">Checklists created</p>
        <strong>{data.dashboard?.checklistCount ?? 0}</strong>
        <span>Generated checklists stay ready to reopen and edit.</span>
      </article>
    </section>

    <section class="metadata-grid">
      <details class="panel-card metadata-card">
        <summary class="metadata-summary">
          <div>
            <p class="label">User profile</p>
            <h2>Where do you live?</h2>
          </div>
          <span class="summary-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </span>
        </summary>

        <div class="metadata-body">
          {#if data.profileSaved}
            <p class="feedback success">Profile saved.</p>
          {/if}

          {#if data.profileSaveFailed}
            <p class="feedback error">Profile settings are not available yet. Run the PocketBase migrations and try again.</p>
          {/if}

          <form method="POST" action="?/profile" class="metadata-form">
            <label for="homeEnvironment">
              <span class="label">Home environment</span>
              <select id="homeEnvironment" name="homeEnvironment" bind:value={profileForm.homeEnvironment}>
                <option value="">Choose one</option>
                {#each profileEnvironmentOptions as option}
                  <option value={option}>{option}</option>
                {/each}
              </select>
            </label>

            <label for="region">
              <span class="label">Region</span>
              <input
                id="region"
                name="region"
                type="text"
                bind:value={profileForm.region}
                placeholder="Southwest US, Alps, Pacific Northwest"
              />
            </label>

            <label for="climateNotes">
              <span class="label">Climate notes</span>
              <textarea
                id="climateNotes"
                name="climateNotes"
                rows="3"
                bind:value={profileForm.climateNotes}
                placeholder="Dry heat, sudden storms, deep snow, high UV..."
              ></textarea>
            </label>

            <label for="terrainNotes">
              <span class="label">Terrain notes</span>
              <textarea
                id="terrainNotes"
                name="terrainNotes"
                rows="3"
                bind:value={profileForm.terrainNotes}
                placeholder="Mostly flat, steep hikes, loose sand, rocky roads..."
              ></textarea>
            </label>

            <label for="seasonalContext">
              <span class="label">Seasonal context</span>
              <input
                id="seasonalContext"
                name="seasonalContext"
                type="text"
                bind:value={profileForm.seasonalContext}
                placeholder="Hot summer afternoons, winter wind, rainy season"
              />
            </label>

            <button type="submit">Save profile</button>
          </form>
        </div>
      </details>

      <details class="panel-card metadata-card">
        <summary class="metadata-summary">
          <div>
            <p class="label">User settings</p>
            <h2>How should the AI think?</h2>
          </div>
          <span class="summary-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </span>
        </summary>

        <div class="metadata-body">
          {#if data.settingsSaved}
            <p class="feedback success">Settings saved.</p>
          {/if}

          {#if data.settingsSaveFailed}
            <p class="feedback error">AI settings are not available yet. Run the PocketBase migrations and try again.</p>
          {/if}

          <form method="POST" action="?/settings" class="metadata-form">
            <label for="checklistDetail">
              <span class="label">Checklist detail</span>
              <select id="checklistDetail" name="checklistDetail" bind:value={settingsForm.checklistDetail}>
                {#each detailLevelOptions as option}
                  <option value={option}>{option}</option>
                {/each}
              </select>
            </label>

            <label for="packingStyle">
              <span class="label">Packing style</span>
              <select id="packingStyle" name="packingStyle" bind:value={settingsForm.packingStyle}>
                {#each packingStyleOptions as option}
                  <option value={option}>{option}</option>
                {/each}
              </select>
            </label>

            <label for="aiTone">
              <span class="label">AI tone</span>
              <select id="aiTone" name="aiTone" bind:value={settingsForm.aiTone}>
                {#each toneOptions as option}
                  <option value={option}>{option}</option>
                {/each}
              </select>
            </label>

            <label for="climateSensitivity">
              <span class="label">Climate sensitivity</span>
              <select
                id="climateSensitivity"
                name="climateSensitivity"
                bind:value={settingsForm.climateSensitivity}
              >
                {#each climateSensitivityOptions as option}
                  <option value={option}>{option}</option>
                {/each}
              </select>
            </label>

            <label for="priorityNotes">
              <span class="label">Priority notes</span>
              <textarea
                id="priorityNotes"
                name="priorityNotes"
                rows="3"
                bind:value={settingsForm.priorityNotes}
                placeholder="Always include hydration, sun protection, traction, layers..."
              ></textarea>
            </label>

            <button type="submit">Save settings</button>
          </form>
        </div>
      </details>
    </section>

    <section class="dashboard-grid">
      <article class="panel-card promise-card">
        <p class="label">Product promise</p>
        <h2>Never forget what matters.</h2>
        <p class="preview-copy">
          One short prompt becomes a realistic checklist for the day ahead,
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
              Guests can preview generic checklists 3 times. After that, create an account to keep going and unlock 10 saved prompts.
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
            <p class="label label-row">
              <span class="section-icon inline-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M5 6h14M5 12h14M5 18h8" />
                </svg>
              </span>
              <span>Examples</span>
            </p>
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
                After that, create an account to unlock 10 free prompts for your own custom activities.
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
              One short prompt becomes a realistic checklist for the day ahead,
              with the practical items people actually forget when they're rushing
              out the door.
            </p>
          </div>
        </div>

        <div class="footer-links">
          <a href="/auth">Create account</a>
          <a href="/">Examples</a>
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

  .dashboard-column,
  .content-main,
  .content-visual {
    min-width: 0;
  }

  .dashboard-column,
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

  .compose-hero .compose-card {
    max-width: 880px;
  }

  .dashboard-hero {
    background:
      linear-gradient(135deg, rgba(255, 255, 255, 0.06), rgba(255, 255, 255, 0.03)),
      radial-gradient(circle at top right, rgba(242, 184, 75, 0.18), transparent 32%);
  }

  .stats-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 18px;
  }

  .metadata-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 18px;
  }

  .stat-card strong {
    display: block;
    margin-top: 10px;
    font-size: clamp(2rem, 4vw, 2.8rem);
    line-height: 1;
    color: #fff0c9;
  }

  .stat-card span {
    display: block;
    margin-top: 10px;
    color: rgba(244, 239, 228, 0.72);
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

  .metadata-card {
    display: grid;
    gap: 18px;
  }

  .metadata-summary {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 16px;
    cursor: pointer;
    list-style: none;
  }

  .metadata-summary::-webkit-details-marker {
    display: none;
  }

  .summary-icon {
    width: 34px;
    height: 34px;
    border-radius: 999px;
    display: grid;
    place-items: center;
    flex: 0 0 auto;
    background: rgba(255, 255, 255, 0.08);
    border: 1px solid rgba(255, 255, 255, 0.1);
    color: #ffe3a3;
    transition:
      transform 0.2s ease,
      background 0.2s ease,
      border-color 0.2s ease;
  }

  .summary-icon svg {
    width: 16px;
    height: 16px;
    stroke: currentColor;
    fill: none;
    stroke-width: 2.5;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  details[open] .summary-icon {
    transform: rotate(90deg);
    background: rgba(255, 217, 151, 0.14);
    border-color: rgba(255, 217, 151, 0.22);
  }

  .metadata-body {
    display: grid;
    gap: 16px;
  }

  .metadata-form {
    display: grid;
    gap: 14px;
  }

  .metadata-form label {
    display: grid;
    gap: 8px;
  }

  select,
  textarea {
    width: 100%;
    padding: 16px 18px;
    border: 1px solid rgba(255, 255, 255, 0.16);
    border-radius: 16px;
    background: rgba(10, 22, 28, 0.95);
    color: inherit;
    font: inherit;
  }

  select {
    color-scheme: dark;
  }

  select option {
    background: #08141a;
    color: #f4efe4;
  }

  textarea {
    resize: vertical;
    min-height: 92px;
  }

  select:focus,
  textarea:focus {
    outline: 2px solid rgba(255, 217, 151, 0.45);
    outline-offset: 2px;
  }

  .metadata-form button {
    width: fit-content;
  }

  .icon-badge {
    width: 56px;
    height: 56px;
    border-radius: 18px;
    display: grid;
    place-items: center;
    background: rgba(255, 255, 255, 0.06);
    border: 1px solid rgba(255, 255, 255, 0.08);
    flex: 0 0 auto;
  }

  .icon-badge img,
  .empty-state img {
    width: 32px;
    height: 32px;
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

  .workflow-card,
  .diagram-card {
    background:
      linear-gradient(180deg, rgba(255, 255, 255, 0.06), rgba(255, 255, 255, 0.03)),
      radial-gradient(circle at top right, rgba(242, 184, 75, 0.14), transparent 36%);
  }

  .workflow-grid,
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

  .workflow-stage,
  .diagram-step {
    padding: 18px;
    border-radius: 20px;
    background: rgba(9, 27, 35, 0.62);
    border: 1px solid rgba(255, 255, 255, 0.08);
  }

  .accent-stage {
    background: rgba(255, 217, 151, 0.08);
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

  .recent-item {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 16px;
    padding: 16px;
    border-radius: 20px;
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid rgba(255, 255, 255, 0.08);
    color: inherit;
    text-decoration: none;
  }

  .recent-item:hover {
    border-color: rgba(255, 217, 151, 0.24);
    background: rgba(255, 217, 151, 0.08);
  }

  .recent-activity,
  .recent-item span,
  .empty-state p {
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

  .empty-state {
    margin-top: 18px;
    display: grid;
    gap: 12px;
    justify-items: start;
    padding: 18px;
    border-radius: 20px;
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid rgba(255, 255, 255, 0.08);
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
    .stats-grid,
    .metadata-grid,
    .dashboard-grid,
    .content-grid {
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

  @media (max-width: 640px) {
    .dashboard-home {
      padding: 18px;
    }

    .panel,
    .panel-card {
      padding: 24px 20px;
    }

    h1 {
      font-size: 2.7rem;
    }

    .mobile-compose-logo {
      display: block;
      width: min(180px, 64vw);
      height: auto;
      margin: -6px 0 8px;
    }

    .page-footer {
      grid-template-columns: 1fr;
    }

    .footer-links {
      justify-content: flex-start;
    }

    .place-grid {
      grid-template-columns: 1fr;
    }
  }
</style>
