<script>
  import '../app.css';
  import { onMount } from 'svelte';

  export let data;

  let showBackToTop = false;
  let showMobileMenu = false;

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
    },
    {
      label: 'New checklist',
      href: '/#create',
      icon: 'M12 5v14M5 12h14'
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
            <p class="sidebar-label">Free tier</p>
            <strong>{data.quota?.remaining ?? 0} prompts left</strong>
            <span>{data.quota?.used ?? 0} of {data.quota?.limit ?? 10} used</span>

            <div class="quota-actions">
              <a class="quota-action" href="/pricing#pro" on:click={closeMobileMenu}>Upgrade plan</a>
              <a class="quota-action secondary-action" href="/pricing#basic" on:click={closeMobileMenu}
                >Buy credits</a
              >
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

      <form method="POST" action="/logout">
        <button type="submit" class="sidebar-logout">Log out</button>
      </form>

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
          <p class="sidebar-label">Free tier</p>
          <strong>{data.quota?.remaining ?? 0} prompts left</strong>
          <span>{data.quota?.used ?? 0} of {data.quota?.limit ?? 10} used</span>

          <div class="quota-actions">
            <a class="quota-action" href="/pricing#pro">Upgrade plan</a>
            <a class="quota-action secondary-action" href="/pricing#basic">Buy credits</a>
          </div>
        </div>

        <div class="account-card">
          <div class="account-avatar" aria-hidden="true">
            {(data.user.name || data.user.email).charAt(0).toUpperCase()}
          </div>
          <div class="account-copy">
            <div>
              <p>{data.user.name || 'BeforeGo member'}</p>
              <strong>{data.user.email}</strong>
            </div>

            <form method="POST" action="/logout" class="account-logout-form">
              <button type="submit" class="account-logout">Log out</button>
            </form>
          </div>
        </div>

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
        <a class="secondary link-button" href="/pricing">Pricing</a>

        <div class="quota-pill guest-pill">
          <span>{data.guestQuota?.remaining ?? 0} guest previews left</span>
          <strong>Create an account after 3 previews</strong>
        </div>

        <a class="secondary link-button" href="/auth">Sign in or create account</a>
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
  .app-shell {
    min-height: 100vh;
  }

  .dashboard-shell {
    min-height: 100vh;
    display: grid;
    grid-template-columns: 300px minmax(0, 1fr);
    position: relative;
  }

  .mobile-menu-toggle,
  .mobile-menu-panel {
    display: none;
  }

  .sidebar {
    padding: 26px 20px;
    border-right: 1px solid rgba(255, 255, 255, 0.1);
    background:
      linear-gradient(180deg, rgba(5, 16, 22, 0.88), rgba(10, 27, 35, 0.82)),
      radial-gradient(circle at top, rgba(242, 184, 75, 0.12), transparent 32%);
    display: grid;
    grid-template-rows: auto auto 1fr;
    gap: 24px;
  }

  .sidebar-brand img {
    width: min(210px, 100%);
    height: auto;
    display: block;
  }

  .sidebar-nav {
    display: grid;
    gap: 10px;
  }

  .sidebar form {
    margin: 0;
  }

  .sidebar-link {
    display: flex;
    align-items: center;
    gap: 12px;
    min-height: 46px;
    padding: 0 14px;
    border-radius: 14px;
    color: #f4efe4;
    text-decoration: none;
    background:
      linear-gradient(180deg, rgba(255, 255, 255, 0.11), rgba(255, 255, 255, 0.05)),
      rgba(8, 22, 29, 0.88);
    border: 1px solid rgba(255, 255, 255, 0.14);
    box-shadow: 0 7px 20px rgba(0, 0, 0, 0.22);
    font-weight: 700;
    line-height: 1.1;
    transition:
      transform 0.12s ease,
      box-shadow 0.2s ease,
      border-color 0.2s ease,
      background 0.2s ease;
  }

  .sidebar-link:hover {
    transform: translateY(-1px);
    background:
      linear-gradient(180deg, rgba(255, 217, 151, 0.26), rgba(255, 217, 151, 0.14)),
      rgba(8, 22, 29, 0.94);
    border-color: rgba(255, 217, 151, 0.34);
    box-shadow: 0 12px 24px rgba(0, 0, 0, 0.28);
  }

  .sidebar-link svg {
    width: 17px;
    height: 17px;
    stroke: currentColor;
    fill: none;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
    flex: 0 0 auto;
  }

  .sidebar-meta {
    align-self: end;
    display: grid;
    gap: 14px;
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
    margin-top: 14px;
  }

  .quota-action {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 40px;
    padding: 0 14px;
    border-radius: 999px;
    text-decoration: none;
    font-weight: 700;
    background: linear-gradient(135deg, #f2b24f, #ffdb96);
    color: #10212d;
  }

  .secondary-action {
    background: rgba(255, 255, 255, 0.06);
    color: #f4efe4;
    border: 1px solid rgba(255, 255, 255, 0.14);
  }

  .account-card {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 12px;
    align-items: center;
  }

  .account-copy {
    display: grid;
    gap: 12px;
  }

  .account-logout-form {
    margin: 0;
  }

  .account-logout {
    min-height: 36px;
    padding: 0 12px;
    border-radius: 999px;
    border: 1px solid rgba(255, 255, 255, 0.14);
    background: rgba(255, 255, 255, 0.06);
    color: #f4efe4;
    font-weight: 600;
  }

  .account-card p {
    margin: 0;
    color: rgba(244, 239, 228, 0.72);
  }

  .account-avatar {
    width: 42px;
    height: 42px;
    border-radius: 14px;
    display: grid;
    place-items: center;
    background: linear-gradient(135deg, #f2b24f, #ffdb96);
    color: #10212d;
    font-weight: 800;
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