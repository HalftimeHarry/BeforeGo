<script>
  import '../app.css';

  export let data;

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
    },
    {
      label: 'Recent checklists',
      href: '/#recent',
      icon: 'M8 6.5h8M8 12h8M8 17.5h5M5 4h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z'
    }
  ];
</script>

{#if data.user}
  <div class="dashboard-shell">
    <aside class="sidebar">
      <a class="sidebar-brand" href="/">
        <img src="/beforego-logo.svg" alt="BeforeGo logo" />
      </a>

      <nav class="sidebar-nav" aria-label="Dashboard navigation">
        {#each signedInNav as item}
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
        </div>

        <div class="account-card">
          <div class="account-avatar" aria-hidden="true">
            {(data.user.name || data.user.email).charAt(0).toUpperCase()}
          </div>
          <div>
            <p>{data.user.name || 'BeforeGo member'}</p>
            <strong>{data.user.email}</strong>
          </div>
        </div>

        <form method="POST" action="/logout">
          <button type="submit" class="sidebar-logout">Log out</button>
        </form>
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

<style>
  .app-shell {
    min-height: 100vh;
  }

  .dashboard-shell {
    min-height: 100vh;
    display: grid;
    grid-template-columns: 300px minmax(0, 1fr);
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

  .sidebar-link {
    display: flex;
    align-items: center;
    gap: 12px;
    min-height: 50px;
    padding: 0 14px;
    border-radius: 16px;
    color: #f4efe4;
    text-decoration: none;
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid rgba(255, 255, 255, 0.06);
    font-weight: 600;
  }

  .sidebar-link:hover {
    background: rgba(255, 217, 151, 0.12);
    border-color: rgba(255, 217, 151, 0.18);
  }

  .sidebar-link svg {
    width: 18px;
    height: 18px;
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

  .account-card {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 12px;
    align-items: center;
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
    min-height: 44px;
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

    .sidebar {
      border-right: 0;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      grid-template-rows: auto;
    }

    .sidebar-meta {
      align-self: start;
    }
  }
</style>