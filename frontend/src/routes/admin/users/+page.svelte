<script>
  export let data;
</script>

<svelte:head>
  <title>User Roles | BeforeGo</title>
</svelte:head>

<main class="admin-shell">
  <section class="panel-card">
    <p class="label">Admin</p>
    <h1>User role workflow</h1>
    <p class="sublede">
      Assign roles for subscriber support, partner management, and platform administration.
    </p>

    {#if data.updated}
      <p class="feedback">User role updated.</p>
    {/if}

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>User</th>
            <th>Prompts</th>
            <th>Role</th>
            <th>Subscription</th>
            <th>Partnership</th>
            <th>Save</th>
          </tr>
        </thead>
        <tbody>
          {#each data.users as user}
            <tr>
              <td>
                <strong>{user.name || 'Unnamed member'}</strong>
                <p>{user.email}</p>
              </td>
              <td>{user.promptGenerationCount}</td>
              <td>
                <select name="appRole" form={`user-role-${user.id}`}>
                  {#each data.roleOptions as role}
                    <option value={role} selected={user.appRole === role}>{role}</option>
                  {/each}
                </select>
              </td>
              <td>
                <select name="subscriptionStatus" form={`user-role-${user.id}`}>
                  {#each data.subscriptionOptions as status}
                    <option value={status} selected={user.subscriptionStatus === status}>{status}</option>
                  {/each}
                </select>
              </td>
              <td>
                <select name="partnershipStatus" form={`user-role-${user.id}`}>
                  <option value="none" selected={user.partnershipStatus === 'none'}>none</option>
                  <option value="pending" selected={user.partnershipStatus === 'pending'}>pending</option>
                  <option value="active" selected={user.partnershipStatus === 'active'}>active</option>
                  <option value="suspended" selected={user.partnershipStatus === 'suspended'}>suspended</option>
                </select>
              </td>
              <td>
                <form id={`user-role-${user.id}`} method="POST" action="?/updateRole" class="save-form">
                  <input type="hidden" name="userId" value={user.id} />
                  <button type="submit">Save</button>
                </form>
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  </section>
</main>

<style>
  .admin-shell {
    padding: 28px;
  }

  .panel-card {
    border-radius: 24px;
    background: rgba(7, 19, 25, 0.72);
    border: 1px solid rgba(255, 255, 255, 0.1);
    box-shadow: 0 30px 90px rgba(0, 0, 0, 0.28);
    backdrop-filter: blur(14px);
    padding: 24px;
  }

  .label {
    margin: 0;
    text-transform: uppercase;
    letter-spacing: 0.14em;
    font-size: 0.76rem;
    color: rgba(255, 217, 151, 0.86);
  }

  h1 {
    margin: 12px 0 0;
  }

  .sublede {
    margin-top: 10px;
    color: rgba(244, 239, 228, 0.82);
  }

  .feedback {
    margin-top: 12px;
    color: #adf0c4;
  }

  .table-wrap {
    margin-top: 14px;
    overflow-x: auto;
  }

  table {
    width: 100%;
    border-collapse: collapse;
  }

  th,
  td {
    text-align: left;
    padding: 10px;
    border-top: 1px solid rgba(255, 255, 255, 0.08);
    vertical-align: middle;
  }

  tbody tr:nth-child(odd) {
    background: rgba(255, 255, 255, 0.03);
  }

  tbody tr:nth-child(even) {
    background: rgba(255, 255, 255, 0.06);
  }

  td p {
    margin: 4px 0 0;
    color: rgba(244, 239, 228, 0.7);
    font-size: 0.9rem;
  }

  .save-form {
    margin: 0;
  }

  select,
  button {
    min-height: 36px;
    border-radius: 10px;
    border: 1px solid rgba(255, 255, 255, 0.14);
    background: rgba(10, 22, 28, 0.95);
    color: inherit;
    padding: 0 10px;
    font: inherit;
  }

  select {
    width: 100%;
    color-scheme: dark;
  }

  button {
    border-radius: 999px;
    background: linear-gradient(135deg, #f2b24f, #ffdb96);
    color: #10212d;
    font-weight: 700;
  }

  @media (max-width: 900px) {
    .admin-shell {
      padding: 18px;
    }
  }
</style>
