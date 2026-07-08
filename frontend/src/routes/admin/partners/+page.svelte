<script>
  export let data;
</script>

<svelte:head>
  <title>Partner Products | BeforeGo</title>
  <meta
    name="description"
    content="Manage affiliate products and recommendation placements for BeforeGo subscribers."
  />
</svelte:head>

<main class="admin-shell">
  <section class="panel-card admin-panel">
    <p class="label">Admin</p>
    <h1>Partnership products</h1>
    <p class="sublede">
      Add affiliate products to power a second revenue stream and map recommendations by activity type.
    </p>

    {#if data.created}
      <p class="feedback success">Product saved.</p>
    {/if}

    {#if data.failed}
      <p class="feedback error">Could not save the product. Check values and try again.</p>
    {/if}

    <form method="POST" action="?/create" class="admin-form">
      <label>
        <span class="label">Product name</span>
        <input name="name" type="text" required placeholder="Travel adapter kit" />
      </label>

      <label>
        <span class="label">Partner name</span>
        <input name="partnerName" type="text" required placeholder="Acme Travel Co" />
      </label>

      <label>
        <span class="label">Target category</span>
        <select name="targetCategory" required>
          {#each data.categoryOptions as option}
            <option value={option}>{option}</option>
          {/each}
        </select>
      </label>

      <label>
        <span class="label">Commission model</span>
        <select name="commissionModel" required>
          {#each data.commissionOptions as option}
            <option value={option}>{option}</option>
          {/each}
        </select>
      </label>

      <label>
        <span class="label">Price note</span>
        <input name="priceNote" type="text" placeholder="$39 one-time" />
      </label>

      <label>
        <span class="label">Priority</span>
        <input name="priority" type="number" min="0" step="1" value="0" />
      </label>

      <label class="full-row">
        <span class="label">Description</span>
        <textarea
          name="description"
          rows="3"
          required
          placeholder="Universal adapter + USB-C fast charging for airport and hotel use"
        ></textarea>
      </label>

      <label class="full-row">
        <span class="label">Affiliate URL</span>
        <input
          name="affiliateUrl"
          type="url"
          required
          placeholder="https://partner.example.com/product?ref=beforego"
        />
      </label>

      <label class="toggle-row full-row" for="isActive">
        <input id="isActive" name="isActive" type="checkbox" checked />
        <span>Active and ready to recommend</span>
      </label>

      <button type="submit">Save partner product</button>
    </form>
  </section>

  <section class="panel-card admin-panel">
    <h2>Current catalog</h2>

    {#if data.products.length}
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Category</th>
              <th>Commission</th>
              <th>Status</th>
              <th>Priority</th>
            </tr>
          </thead>
          <tbody>
            {#each data.products as product}
              <tr>
                <td>
                  <strong>{product.name}</strong>
                  <p>{product.partnerName}</p>
                </td>
                <td>{product.targetCategory}</td>
                <td>{product.commissionModel}</td>
                <td>{product.isActive ? 'active' : 'paused'}</td>
                <td>{product.priority}</td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
    {:else}
      <p class="empty">No partner products yet.</p>
    {/if}
  </section>
</main>

<style>
  .admin-shell {
    padding: 28px;
    display: grid;
    gap: 20px;
  }

  .panel-card {
    border-radius: 24px;
    background: rgba(7, 19, 25, 0.72);
    border: 1px solid rgba(255, 255, 255, 0.1);
    box-shadow: 0 30px 90px rgba(0, 0, 0, 0.28);
    backdrop-filter: blur(14px);
    padding: 24px;
  }

  h1,
  h2 {
    margin: 10px 0 0;
  }

  .label {
    margin: 0;
    text-transform: uppercase;
    letter-spacing: 0.14em;
    font-size: 0.76rem;
    color: rgba(255, 217, 151, 0.86);
  }

  .sublede {
    margin: 12px 0 0;
    color: rgba(244, 239, 228, 0.84);
  }

  .admin-form {
    margin-top: 18px;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
  }

  .admin-form label {
    display: grid;
    gap: 8px;
  }

  .full-row {
    grid-column: 1 / -1;
  }

  input,
  select,
  textarea {
    width: 100%;
    padding: 14px 16px;
    border: 1px solid rgba(255, 255, 255, 0.16);
    border-radius: 14px;
    background: rgba(10, 22, 28, 0.95);
    color: inherit;
    font: inherit;
  }

  select {
    color-scheme: dark;
  }

  textarea {
    resize: vertical;
    min-height: 88px;
  }

  .toggle-row {
    display: inline-flex;
    align-items: center;
    gap: 10px;
  }

  .toggle-row input {
    width: 16px;
    height: 16px;
    accent-color: #f2b24f;
  }

  button {
    width: fit-content;
    min-height: 44px;
    padding: 0 18px;
    border: 0;
    border-radius: 999px;
    background: linear-gradient(135deg, #f2b24f, #ffdb96);
    color: #10212d;
    font-weight: 700;
  }

  .feedback {
    margin-top: 14px;
    padding: 12px 14px;
    border-radius: 12px;
  }

  .feedback.success {
    background: rgba(120, 219, 154, 0.12);
    border: 1px solid rgba(120, 219, 154, 0.22);
    color: #adf0c4;
  }

  .feedback.error {
    background: rgba(255, 136, 136, 0.12);
    border: 1px solid rgba(255, 136, 136, 0.22);
    color: #ffc1c1;
  }

  .table-wrap {
    margin-top: 12px;
    overflow-x: auto;
  }

  table {
    width: 100%;
    border-collapse: collapse;
  }

  th,
  td {
    text-align: left;
    padding: 12px 10px;
    border-top: 1px solid rgba(255, 255, 255, 0.08);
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
  }

  .empty {
    margin-top: 8px;
    color: rgba(244, 239, 228, 0.7);
  }

  @media (max-width: 760px) {
    .admin-shell {
      padding: 18px;
    }

    .admin-form {
      grid-template-columns: 1fr;
    }
  }
</style>
