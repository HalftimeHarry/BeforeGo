<script>
  import '../app.css';
  import { page } from '$app/stores';
  import { onMount } from 'svelte';

  export let data;

  let showBackToTop = false;
  let showMobileMenu = false;

  let sidebarProfileForm = {
    homeEnvironment: '',
    climateNotes: '',
    region: '',
    terrainNotes: '',
    seasonalContext: ''
  };

  let sidebarSettingsForm = {
    checklistDetail: 'balanced',
    packingStyle: 'balanced',
    aiTone: 'practical',
    climateSensitivity: 'standard',
    priorityNotes: ''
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

  onMount(() => {
    const updateVisibility = () => {
      showBackToTop = window.scrollY > 320;
    };

    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateVisibility);
    };
  });

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function toggleMobileMenu() {
    showMobileMenu = !showMobileMenu;
  }

  function closeMobileMenu() {
    showMobileMenu = false;
  }

  const signedInNav = [
    {
      label: 'Dashboard',
      href: '/',
      icon: 'M4 11.5 12 5l8 6.5V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1z'
    }
  ];

  $: canManagePartnerships =
    data.user?.effectiveRole === 'admin' || data.user?.effectiveRole === 'partner_manager';

  $: isAdmin = data.user?.effectiveRole === 'admin';

  $: dashboardNav = [
    ...signedInNav,
    ...(canManagePartnerships
      ? [
          {
            label: 'Partner catalog',
            href: '/admin/partners',
            icon: 'M4 6h16M4 12h16M4 18h10M18.5 14.5l2 2-4.5 4.5-2.2.2.2-2.2Z'
          }
        ]
      : []),
    ...(isAdmin
      ? [
          {
            label: 'User roles',
            href: '/admin/users',
            icon: 'M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2M9.5 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm9 10v-2a4 4 0 0 0-3-3.87M14 3.2a4 4 0 0 1 0 7.6'
          }
        ]
      : [])
  ];

  $: showDashboardSidebar = data.user && $page.url.pathname === '/';

  $: sidebarProfileForm = {
    homeEnvironment: $page.data.userProfile?.homeEnvironment || '',
    climateNotes: $page.data.userProfile?.climateNotes || '',
    region: $page.data.userProfile?.region || '',
    terrainNotes: $page.data.userProfile?.terrainNotes || '',
    seasonalContext: $page.data.userProfile?.seasonalContext || ''
  };

  $: sidebarSettingsForm = {
    checklistDetail: $page.data.userSettings?.checklistDetail || 'balanced',
    packingStyle: $page.data.userSettings?.packingStyle || 'balanced',
    aiTone: $page.data.userSettings?.aiTone || 'practical',
    climateSensitivity: $page.data.userSettings?.climateSensitivity || 'standard',
    priorityNotes: $page.data.userSettings?.priorityNotes || ''
  };
</script>

{#if data.user}
  <div class="dashboard-shell">
    <button
      type="button"
      class="mobile-menu-toggle"
      on:click={toggleMobileMenu}
      aria-expanded={showMobileMenu}
      aria-controls="mobile-dashboard-menu"
      aria-label="Toggle dashboard menu"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 7h16M4 12h16M4 17h16" />
      </svg>
      <span>Menu</span>
    </button>

    {#if showMobileMenu}
      <div class="mobile-menu-panel" id="mobile-dashboard-menu">
        <nav class="mobile-menu-nav" aria-label="Mobile dashboard navigation">
          {#each dashboardNav as item}
            <a class="mobile-menu-link" href={item.href} on:click={closeMobileMenu}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d={item.icon} />
              </svg>
              <span>{item.label}</span>
            </a>
          {/each}
        </nav>

        <div class="mobile-menu-meta">
          <div class="quota-card">
            <p class="sidebar-label">Free plan</p>
            <strong>{data.quota?.remaining ?? 0} checklist generations left</strong>
            <span>{data.quota?.used ?? 0} of {data.quota?.limit ?? 10} used</span>

            <div class="quota-actions">
              <a class="quota-action" href="/pricing#pro" on:click={closeMobileMenu}>Upgrade plan</a>
            </div>
          </div>

          <form method="POST" action="/logout" on:submit={closeMobileMenu}>
            <button type="submit" class="sidebar-logout">Log out</button>
          </form>
        </div>
      </div>
    {/if}

    <aside class="sidebar">
      <a class="sidebar-brand" href="/">
        <img src="/beforego-logo.svg" alt="BeforeGo logo" />
      </a>

      <div class="account-card">
        <div class="account-avatar" aria-hidden="true">
          {(data.user.name || data.user.email).charAt(0).toUpperCase()}
        </div>
        <div class="account-copy">
          <div class="account-identity">
            <p>{data.user.name || 'BeforeGo member'}</p>
            <strong>{data.user.email}</strong>
          </div>

          <form method="POST" action="/logout" class="account-logout-form">
            <button type="submit" class="account-logout">Log out</button>
          </form>
        </div>
      </div>

      <nav class="sidebar-nav" aria-label="Dashboard navigation">
        {#each dashboardNav as item}
          <a class="sidebar-link" href={item.href}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d={item.icon} />
            </svg>
            <span>{item.label}</span>
          </a>
        {/each}
      </nav>

      <div class="sidebar-meta">
        <div class="quota-card">
          <p class="sidebar-label">Free plan</p>
          <strong>{data.quota?.remaining ?? 0} checklist generations left</strong>
          <span>{data.quota?.used ?? 0} of {data.quota?.limit ?? 10} used</span>

          <div class="quota-actions">
            <a class="quota-action" href="/pricing#pro">Upgrade plan</a>
          </div>
        </div>

        {#if showDashboardSidebar}
          <div class="sidebar-stats">
            <article class="sidebar-panel sidebar-stat-card">
              <p class="sidebar-label">Activities planned</p>
              <strong>{$page.data.dashboard?.activityCount ?? 0}</strong>
              <span>Every checklist starts from a real activity you describe.</span>
            </article>

            <article class="sidebar-panel sidebar-stat-card">
              <p class="sidebar-label">Checklists created</p>
              <strong>{$page.data.dashboard?.checklistCount ?? 0}</strong>
              <span>Generated checklists stay ready to reopen and edit.</span>
            </article>
          </div>

          <details class="sidebar-panel sidebar-details">
            <summary class="sidebar-summary">
              <div>
                <p class="sidebar-label">User profile</p>
                <strong>Where do you live?</strong>
              </div>
              <span class="sidebar-summary-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </summary>

            <div class="sidebar-details-body">
              {#if $page.data.profileSaved}
                <p class="sidebar-feedback success">Profile saved.</p>
              {/if}

              {#if $page.data.profileSaveFailed}
                <p class="sidebar-feedback error">Profile settings are not available yet. Run the PocketBase migrations and try again.</p>
              {/if}

              <form method="POST" action="/?/profile" class="sidebar-form">
                <label for="sidebarHomeEnvironment">
                  <span class="sidebar-label">Home environment</span>
                  <select
                    id="sidebarHomeEnvironment"
                    name="homeEnvironment"
                    bind:value={sidebarProfileForm.homeEnvironment}
                  >
                    <option value="">Choose one</option>
                    {#each profileEnvironmentOptions as option}
                      <option value={option}>{option}</option>
                    {/each}
                  </select>
                </label>

                <label for="sidebarRegion">
                  <span class="sidebar-label">Region</span>
                  <input
                    id="sidebarRegion"
                    name="region"
                    type="text"
                    bind:value={sidebarProfileForm.region}
                    placeholder="Southwest US, Alps, Pacific Northwest"
                  />
                </label>

                <label for="sidebarClimateNotes">
                  <span class="sidebar-label">Climate notes</span>
                  <textarea
                    id="sidebarClimateNotes"
                    name="climateNotes"
                    rows="3"
                    bind:value={sidebarProfileForm.climateNotes}
                    placeholder="Dry heat, sudden storms, deep snow, high UV..."
                  ></textarea>
                </label>

                <label for="sidebarTerrainNotes">
                  <span class="sidebar-label">Terrain notes</span>
                  <textarea
                    id="sidebarTerrainNotes"
                    name="terrainNotes"
                    rows="3"
                    bind:value={sidebarProfileForm.terrainNotes}
                    placeholder="Mostly flat, steep hikes, loose sand, rocky roads..."
                  ></textarea>
                </label>

                <label for="sidebarSeasonalContext">
                  <span class="sidebar-label">Seasonal context</span>
                  <input
                    id="sidebarSeasonalContext"
                    name="seasonalContext"
                    type="text"
                    bind:value={sidebarProfileForm.seasonalContext}
                    placeholder="Hot summer afternoons, winter wind, rainy season"
                  />
                </label>

                <button type="submit" class="sidebar-submit">Save profile</button>
              </form>
            </div>
          </details>

          <details class="sidebar-panel sidebar-details">
            <summary class="sidebar-summary">
              <div>
                <p class="sidebar-label">User settings</p>
                <strong>How should the AI think?</strong>
              </div>
              <span class="sidebar-summary-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </summary>

            <div class="sidebar-details-body">
              {#if $page.data.settingsSaved}
                <p class="sidebar-feedback success">Settings saved.</p>
              {/if}

              {#if $page.data.settingsSaveFailed}
                <p class="sidebar-feedback error">AI settings are not available yet. Run the PocketBase migrations and try again.</p>
              {/if}

              <form method="POST" action="/?/settings" class="sidebar-form">
                <label for="sidebarChecklistDetail">
                  <span class="sidebar-label">Checklist detail</span>
                  <select
                    id="sidebarChecklistDetail"
                    name="checklistDetail"
                    bind:value={sidebarSettingsForm.checklistDetail}
                  >
                    {#each detailLevelOptions as option}
                      <option value={option}>{option}</option>
                    {/each}
                  </select>
                </label>

                <label for="sidebarPackingStyle">
                  <span class="sidebar-label">Packing style</span>
                  <select
                    id="sidebarPackingStyle"
                    name="packingStyle"
                    bind:value={sidebarSettingsForm.packingStyle}
                  >
                    {#each packingStyleOptions as option}
                      <option value={option}>{option}</option>
                    {/each}
                  </select>
                </label>

                <label for="sidebarAiTone">
                  <span class="sidebar-label">AI tone</span>
                  <select id="sidebarAiTone" name="aiTone" bind:value={sidebarSettingsForm.aiTone}>
                    {#each toneOptions as option}
                      <option value={option}>{option}</option>
                    {/each}
                  </select>
                </label>

                <label for="sidebarClimateSensitivity">
                  <span class="sidebar-label">Climate sensitivity</span>
                  <select
                    id="sidebarClimateSensitivity"
                    name="climateSensitivity"
                    bind:value={sidebarSettingsForm.climateSensitivity}
                  >
                    {#each climateSensitivityOptions as option}
                      <option value={option}>{option}</option>
                    {/each}
                  </select>
                </label>

                <label for="sidebarPriorityNotes">
                  <span class="sidebar-label">Priority notes</span>
                  <textarea
                    id="sidebarPriorityNotes"
                    name="priorityNotes"
                    rows="3"
                    bind:value={sidebarSettingsForm.priorityNotes}
                    placeholder="Always include hydration, sun protection, traction, layers..."
                  ></textarea>
                </label>

                <button type="submit" class="sidebar-submit">Save settings</button>
              </form>
            </div>
          </details>
        {/if}

      </div>
    </aside>

    <div class="dashboard-content">
      <slot />
    </div>
  </div>
{:else}
  <div class="app-shell">
    <header class="topbar">
      <a class="brand" href="/">
        <img src="/beforego-logo.svg" alt="BeforeGo logo" />
      </a>

      <div class="topbar-actions">
        <details class="guest-toggle">
          <summary class="guest-toggle-summary">
            Guest preview details
            <span>{data.guestQuota?.remaining ?? 0} of {data.guestQuota?.limit ?? 3} left</span>
          </summary>

          <div class="guest-toggle-body">
            <a class="secondary link-button" href="/pricing">Pricing</a>

            <div class="quota-pill guest-pill">
              <span>{data.guestQuota?.remaining ?? 0} of {data.guestQuota?.limit ?? 3} guest previews left</span>
              <strong>Only your latest guest preview is shown.</strong>
            </div>

            <a class="secondary link-button" href="/auth">Sign in or create account</a>
          </div>
        </details>
      </div>
    </header>

    <slot />
  </div>
{/if}

{#if showBackToTop}
  <button
    type="button"
    class="back-to-top"
    on:click={scrollToTop}
    aria-label="Back to top"
    title="Back to top"
  >
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 19V5M5 12l7-7 7 7" />
    </svg>
  </button>
{/if}

<style>
  @keyframes pulse {
    0%, 100% {
      opacity: 1;
    }
    50% {
      opacity: 0.7;
    }
  }

  .app-shell {
    min-height: 100vh;
  }

  .dashboard-shell {
    min-height: 100vh;
    display: grid;
    grid-template-columns: 280px minmax(0, 1fr);
    position: relative;
  }

  .mobile-menu-toggle,
  .mobile-menu-panel {
    display: none;
  }

  .sidebar {
    padding: 22px 16px;
    border-right: 1px solid rgba(255, 255, 255, 0.1);
    background:
      linear-gradient(180deg, rgba(5, 16, 22, 0.88), rgba(10, 27, 35, 0.82)),
      radial-gradient(circle at top, rgba(242, 184, 75, 0.12), transparent 32%);
    display: flex;
    flex-direction: column;
    gap: 12px;
    overflow-y: auto;
    position: sticky;
    top: 0;
    height: 100vh;
  }

  .sidebar-brand img {
    width: min(210px, 100%);
    height: auto;
    display: block;
  }

  .sidebar-nav {
    display: grid;
    gap: 4px;
  }

  .sidebar form {
    margin: 0;
  }

  .sidebar-link {
    display: flex;
    align-items: center;
    gap: 7px;
    min-height: 30px;
    padding: 0 8px;
    border-radius: 7px;
    color: #f4efe4;
    text-decoration: none;
    background: #1d6fa4;
    border: 1px solid rgba(255, 255, 255, 0.14);
    box-shadow: none;
    font-weight: 600;
    font-size: 0.88rem;
    line-height: 1.1;
    transition: background 0.2s ease, border-color 0.2s ease;
  }

  .sidebar-link:hover {
    background: #1a5f8c;
    border-color: rgba(255, 255, 255, 0.22);
  }

  .sidebar-link svg {
    width: 14px;
    height: 14px;
    stroke: currentColor;
    fill: none;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
    flex: 0 0 auto;
  }

  .sidebar-meta {
    display: grid;
    gap: 14px;
  }

  .sidebar-stats {
    display: grid;
    gap: 12px;
  }

  .sidebar-label {
    margin: 0;
    text-transform: uppercase;
    letter-spacing: 0.14em;
    font-size: 0.72rem;
    color: rgba(255, 217, 151, 0.86);
  }

  .quota-card,
  .account-card {
    padding: 16px;
    border-radius: 18px;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.08);
  }

  .sidebar-panel {
    padding: 16px;
    border-radius: 18px;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.08);
  }

  .sidebar-stat-card strong,
  .sidebar-summary strong {
    display: block;
    margin-top: 6px;
    color: #fff0c9;
  }

  .sidebar-stat-card strong {
    font-size: 1.8rem;
    line-height: 1;
  }

  .sidebar-stat-card span {
    display: block;
    margin-top: 8px;
    color: rgba(244, 239, 228, 0.72);
    font-size: 0.9rem;
  }

  .sidebar-details {
    display: grid;
    gap: 14px;
  }

  .sidebar-summary {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
    cursor: pointer;
    list-style: none;
  }

  .sidebar-summary::-webkit-details-marker {
    display: none;
  }

  .sidebar-summary-icon {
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

  .sidebar-summary-icon svg {
    width: 16px;
    height: 16px;
    stroke: currentColor;
    fill: none;
    stroke-width: 2.5;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  details[open] .sidebar-summary-icon {
    transform: rotate(90deg);
    background: rgba(255, 217, 151, 0.14);
    border-color: rgba(255, 217, 151, 0.22);
  }

  .sidebar-details-body {
    display: grid;
    gap: 14px;
  }

  .sidebar-form {
    display: grid;
    gap: 12px;
  }

  .sidebar-form label {
    display: grid;
    gap: 8px;
  }

  .sidebar-form input,
  .sidebar-form select,
  .sidebar-form textarea {
    width: 100%;
    padding: 12px 14px;
    border: 1px solid rgba(255, 255, 255, 0.16);
    border-radius: 14px;
    background: rgba(10, 22, 28, 0.95);
    color: inherit;
    font: inherit;
  }

  .sidebar-form select {
    color-scheme: dark;
  }

  .sidebar-form select option {
    background: #08141a;
    color: #f4efe4;
  }

  .sidebar-form textarea {
    resize: vertical;
    min-height: 84px;
  }

  .sidebar-form input:focus,
  .sidebar-form select:focus,
  .sidebar-form textarea:focus {
    outline: 2px solid rgba(255, 217, 151, 0.45);
    outline-offset: 2px;
  }

  .sidebar-feedback {
    margin: 0;
    font-size: 0.92rem;
  }

  .sidebar-feedback.success {
    color: #b8f3c6;
  }

  .sidebar-feedback.error {
    color: #ffb4a6;
  }

  .sidebar-submit {
    width: fit-content;
    padding: 12px 16px;
    border: 0;
    border-radius: 999px;
    background: linear-gradient(135deg, #f2b24f, #ffdb96);
    color: #10212d;
    font-weight: 700;
    cursor: pointer;
  }

  .quota-card strong,
  .account-card strong {
    display: block;
    margin-top: 6px;
    color: #fff0c9;
    font-size: 1rem;
  }

  .quota-card span {
    display: block;
    margin-top: 6px;
    color: rgba(244, 239, 228, 0.7);
    font-size: 0.92rem;
  }

  .quota-actions {
    display: grid;
    gap: 8px;
    margin-top: 8px;
  }

  .quota-action {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 30px;
    padding: 0 10px;
    border-radius: 7px;
    text-decoration: none;
    font-weight: 600;
    font-size: 0.88rem;
    background: #4ade80;
    border: none;
    color: #0a1e1e;
    transition: background 0.2s ease;
    animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
  }

  .quota-action:hover {
    background: #22c55e;
    animation: none;
  }

  .account-card {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 10px;
    align-items: center;
    padding: 12px;
    border-radius: 14px;
  }

  .account-copy {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: 10px;
    min-width: 0;
  }

  .account-identity {
    min-width: 0;
  }

  .account-logout-form {
    margin: 0;
  }

  .account-logout {
    min-height: 30px;
    padding: 0 10px;
    border-radius: 999px;
    border: none;
    background: #ff5555;
    color: #fff;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.2s ease;
  }

  .account-logout:hover {
    background: #ff3333;
  }

  .account-card p {
    margin: 0;
    color: rgba(244, 239, 228, 0.72);
    font-size: 0.82rem;
    line-height: 1.2;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .account-card strong {
    margin-top: 2px;
    font-size: 0.86rem;
    line-height: 1.2;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .account-avatar {
    width: 34px;
    height: 34px;
    border-radius: 11px;
    display: grid;
    place-items: center;
    background: linear-gradient(135deg, #f2b24f, #ffdb96);
    color: #10212d;
    font-weight: 800;
    font-size: 0.86rem;
  }

  .sidebar-logout,
  .secondary,
  .link-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 40px;
    padding: 0 16px;
    border-radius: 999px;
    border: 1px solid rgba(255, 255, 255, 0.14);
    background: rgba(255, 255, 255, 0.06);
    color: #f4efe4;
    text-decoration: none;
    font-weight: 600;
  }

  .sidebar-logout {
    width: 100%;
    background: rgba(255, 255, 255, 0.08);
  }

  .back-to-top {
    position: fixed;
    right: 20px;
    bottom: 20px;
    width: 52px;
    height: 52px;
    border-radius: 999px;
    border: 1px solid rgba(255, 255, 255, 0.14);
    background: rgba(9, 24, 31, 0.92);
    color: #fff0c9;
    display: grid;
    place-items: center;
    box-shadow: 0 14px 34px rgba(0, 0, 0, 0.28);
    z-index: 40;
  }

  .back-to-top:hover {
    background: rgba(17, 38, 49, 0.98);
    border-color: rgba(255, 217, 151, 0.3);
  }

  .back-to-top svg {
    width: 22px;
    height: 22px;
    fill: none;
    stroke: currentColor;
    stroke-width: 2.2;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .dashboard-content {
    min-width: 0;
  }

  .topbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding: 20px 24px 0;
  }

  .brand img {
    width: min(220px, 46vw);
    height: auto;
    display: block;
  }

  .topbar-actions {
    display: flex;
    align-items: center;
    gap: 12px;
    flex-wrap: wrap;
    justify-content: flex-end;
  }

  .guest-toggle {
    min-width: min(360px, 100%);
  }

  .guest-toggle-summary {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    min-height: 40px;
    padding: 0 14px;
    border-radius: 999px;
    border: 1px solid rgba(255, 255, 255, 0.14);
    background: rgba(255, 255, 255, 0.06);
    color: #f4efe4;
    font-weight: 600;
    cursor: pointer;
    list-style: none;
  }

  .guest-toggle-summary::-webkit-details-marker {
    display: none;
  }

  .guest-toggle-summary span {
    font-size: 0.82rem;
    color: #ffe5ab;
  }

  .guest-toggle-body {
    margin-top: 10px;
    display: grid;
    justify-items: start;
    gap: 8px;
  }

  .quota-pill {
    display: grid;
    gap: 2px;
    padding: 10px 14px;
    border-radius: 16px;
    background: rgba(255, 255, 255, 0.08);
    color: rgba(244, 239, 228, 0.88);
    font-size: 0.9rem;
  }

  .quota-pill strong {
    font-size: 0.82rem;
    color: #ffe5ab;
  }

  .guest-pill {
    background: rgba(255, 217, 151, 0.1);
  }

  @media (max-width: 720px) {
    .topbar {
      padding: 16px 16px 0;
      align-items: flex-start;
      flex-direction: column;
    }

    .topbar-actions {
      width: 100%;
      justify-content: flex-start;
    }

    .guest-toggle {
      width: 100%;
      min-width: 0;
    }
  }

  @media (max-width: 980px) {
    .dashboard-shell {
      grid-template-columns: 1fr;
    }

    .mobile-menu-toggle {
      position: sticky;
      top: 12px;
      left: 12px;
      z-index: 45;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      margin: 12px 12px 0;
      min-height: 40px;
      padding: 0 14px;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.14);
      background: rgba(9, 24, 31, 0.92);
      color: #f4efe4;
      font-weight: 700;
      width: fit-content;
    }

    .mobile-menu-toggle svg {
      width: 18px;
      height: 18px;
      stroke: currentColor;
      fill: none;
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    .mobile-menu-panel {
      display: grid;
      gap: 14px;
      margin: 10px 12px 0;
      padding: 14px;
      border-radius: 18px;
      border: 1px solid rgba(255, 255, 255, 0.1);
      background:
        linear-gradient(180deg, rgba(5, 16, 22, 0.94), rgba(10, 27, 35, 0.9)),
        radial-gradient(circle at top, rgba(242, 184, 75, 0.12), transparent 32%);
      z-index: 44;
    }

    .mobile-menu-nav,
    .mobile-menu-meta {
      display: grid;
      gap: 10px;
    }

    .mobile-menu-link {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      min-height: 42px;
      padding: 0 12px;
      border-radius: 12px;
      text-decoration: none;
      color: #f4efe4;
      font-weight: 700;
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(255, 255, 255, 0.1);
    }

    .mobile-menu-link svg {
      width: 16px;
      height: 16px;
      stroke: currentColor;
      fill: none;
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    .sidebar {
      display: none;
    }

    .back-to-top {
      right: 16px;
      bottom: 16px;
    }
  }
</style>