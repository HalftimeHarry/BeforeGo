<script>
  export let data;

  let copyState = 'Copy checklist text';

  const itemIcon = 'M7 12l3 3 7-7';
  const copyIcon = 'M9 9V6a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-3';
  const arrowIcon = 'M5 12h12M13 6l6 6-6 6';

  function buildChecklistCopy() {
    const lines = [
      `# ${data.activity.title}`,
      data.activity.summary || 'Starter checklist ready to review and edit.',
      '',
      `Status: ${data.checklist.status}`,
      `Items: ${data.items.length}`
    ];

    if (data.activity.locationLabel) {
      lines.push(`Place details: ${data.activity.locationLabel}`);
    }

    lines.push('', 'Checklist');

    for (const item of data.items) {
      lines.push(`- ${item.label}`);

      if (item.notes) {
        lines.push(`  ${item.notes}`);
      }
    }

    lines.push('', 'Powered by BeforeGo');

    return lines.join('\n');
  }

  async function copyChecklistText() {
    const text = buildChecklistCopy();

    try {
      await navigator.clipboard.writeText(text);
      copyState = 'Copied';
      window.setTimeout(() => {
        copyState = 'Copy checklist text';
      }, 1800);
    } catch {
      copyState = 'Copy failed';
      window.setTimeout(() => {
        copyState = 'Copy checklist text';
      }, 1800);
    }
  }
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
    <h1>
      <span class="title-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <path d="M12 3.5 14.2 8l4.8.7-3.5 3.4.8 4.9-4.3-2.3-4.3 2.3.8-4.9L5 8.7 9.8 8Z" />
        </svg>
      </span>
      <span>{data.activity.title}</span>
    </h1>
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

    {#if data.checklistSaved}
      <p class="feedback success">Checklist updates saved.</p>
    {/if}

    {#if data.checklistVisibilityChanged}
      <p class="feedback success">
        {data.checklist.status === 'archived'
          ? 'Checklist hidden from your dashboard.'
          : 'Checklist restored to your dashboard.'}
      </p>
    {/if}

    <form method="POST" action="?/save" class="checklist-form">
      <div class="list-card">
        <table>
          <thead>
            <tr>
              <th scope="col">Done</th>
              <th scope="col">Checklist item</th>
            </tr>
          </thead>
          <tbody>
            {#each data.items as item, index}
              <tr class:checked={item.checked}>
                <td class="status-cell">
                  <span class="row-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d={itemIcon} />
                    </svg>
                  </span>
                </td>
                <td>
                  <label>
                    <input type="checkbox" name="checkedItem" value={item.id} checked={item.checked} />
                    <span>{index + 1}. {item.label}</span>
                  </label>
                </td>
                <td class="note-cell">
                  <details {... item.notes ? { open: true } : {}}>
                    <summary>Add note</summary>
                    <textarea
                      name={`notes:${item.id}`}
                      rows="2"
                      placeholder="Add your own note"
                    >{item.notes}</textarea>
                  </details>
                </td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>

      <div class="actions-row">
        <button type="submit" class="save-button">Save checklist</button>
        <button type="button" class="copy-button" on:click={copyChecklistText}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d={copyIcon} />
          </svg>
          <span>{copyState}</span>
        </button>
        <a href="/">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d={arrowIcon} />
          </svg>
          <span>Generate another checklist</span>
        </a>
      </div>
    </form>

    <form method="POST" action="?/visibility" class="secondary-actions">
      <button type="submit" class="secondary-button">
        {data.checklist.status === 'archived' ? 'Show on dashboard' : 'Hide from dashboard'}
      </button>
    </form>

    {#if data.recommendations?.length}
      <section class="recommendation-section" aria-label="Partner recommendations">
        <div class="recommendation-header">
          <p class="eyebrow">Recommended products</p>
          <p>Partner picks for this checklist category, including exclusive coupons you can print.</p>
        </div>

        <div class="recommendation-grid">
          {#each data.recommendations as product}
            <article class="recommendation-card">
              <div>
                <p class="partner-name">{product.partnerName}</p>
                <h3>{product.name}</h3>
                <p class="recommendation-copy">{product.description}</p>
              </div>

              <div class="recommendation-meta">
                {#if product.priceNote}
                  <span class="meta-pill">{product.priceNote}</span>
                {/if}

                <a
                  href={`/partners/click/${product.id}?category=${encodeURIComponent(data.activity.category || 'custom')}`}
                >
                  View offer and print coupon
                </a>
              </div>
            </article>
          {/each}
        </div>
      </section>
    {/if}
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
    display: flex;
    align-items: center;
    gap: 14px;
  }

  .title-icon {
    width: 44px;
    height: 44px;
    border-radius: 14px;
    display: inline-grid;
    place-items: center;
    background: rgba(255, 217, 151, 0.12);
    border: 1px solid rgba(255, 217, 151, 0.18);
    color: #ffe3a3;
    flex: 0 0 auto;
  }

  .title-icon svg,
  .row-icon svg,
  .actions-row svg {
    width: 18px;
    height: 18px;
    fill: none;
    stroke: currentColor;
    stroke-width: 2.25;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .title-icon svg {
    width: 20px;
    height: 20px;
  }

  .lede {
    color: rgba(244, 239, 228, 0.84);
  }

  .list-card {
    margin-top: 18px;
  }

  .location-note {
    margin: 10px 0 0;
    color: rgba(255, 238, 201, 0.9);
  }

  .feedback {
    margin: 14px 0 0;
    font-size: 0.95rem;
  }

  .feedback.success {
    color: #b8f3c6;
  }

  .checklist-form {
    display: grid;
    gap: 20px;
  }

  table {
    width: 100%;
    border-collapse: collapse;
  }

  thead th {
    text-align: left;
    padding: 0 14px 12px;
    font-size: 0.78rem;
    text-transform: uppercase;
    letter-spacing: 0.12em;
    color: rgba(255, 227, 163, 0.72);
  }

  tbody tr {
    background: rgba(255, 255, 255, 0.02);
  }

  tbody tr:nth-child(even) {
    background: rgba(255, 255, 255, 0.06);
  }

  tbody tr.checked {
    background: rgba(242, 178, 79, 0.08);
  }

  td {
    padding: 14px;
    vertical-align: top;
    border-top: 1px solid rgba(255, 255, 255, 0.08);
    color: rgba(244, 239, 228, 0.92);
  }

  .status-cell {
    width: 56px;
    padding-right: 0;
  }

  .row-icon {
    width: 28px;
    height: 28px;
    border-radius: 10px;
    display: inline-grid;
    place-items: center;
    background: rgba(255, 217, 151, 0.1);
    border: 1px solid rgba(255, 217, 151, 0.16);
    color: #ffe3a3;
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
    flex: 0 0 auto;
  }

  .note-cell {
    color: rgba(244, 239, 228, 0.72);
    padding-top: 8px;
    padding-bottom: 8px;
  }

  details summary {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 0.8rem;
    color: rgba(255, 227, 163, 0.6);
    cursor: pointer;
    list-style: none;
    user-select: none;
    padding: 2px 0;
  }

  details summary::-webkit-details-marker { display: none; }

  details summary::before {
    content: '+';
    font-size: 1rem;
    font-weight: 700;
    color: rgba(255, 227, 163, 0.6);
    transition: transform 0.15s;
    display: inline-block;
  }

  details[open] summary::before {
    content: '−';
  }

  details[open] summary {
    color: rgba(255, 227, 163, 0.9);
    margin-bottom: 6px;
  }

  textarea {
    width: 100%;
    min-height: 64px;
    padding: 10px 12px;
    border-radius: 12px;
    border: 1px solid rgba(255, 255, 255, 0.12);
    background: rgba(255, 255, 255, 0.05);
    color: inherit;
    font: inherit;
    resize: vertical;
  }

  .actions-row {
    margin-top: 24px;
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    align-items: center;
  }

  .save-button,
  .secondary-button,
  .copy-button {
    font: inherit;
    cursor: pointer;
  }

  .actions-row a {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 48px;
    padding: 0 18px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.07);
    color: #ffe3a3;
    text-decoration: none;
    font-weight: 700;
    gap: 10px;
  }

  .copy-button {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    min-height: 48px;
    padding: 0 18px;
    border-radius: 999px;
    border: 1px solid rgba(255, 217, 151, 0.2);
    background: rgba(255, 217, 151, 0.1);
    color: #ffe3a3;
    font: inherit;
    font-weight: 700;
  }

  .save-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 48px;
    padding: 0 18px;
    border-radius: 999px;
    border: 0;
    background: linear-gradient(135deg, #f2b24f, #ffdb96);
    color: #10212d;
    font-weight: 700;
  }

  .secondary-actions {
    margin-top: 12px;
  }

  .secondary-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 44px;
    padding: 0 16px;
    border-radius: 999px;
    border: 1px solid rgba(255, 255, 255, 0.14);
    background: rgba(255, 255, 255, 0.06);
    color: #f4efe4;
  }

  .copy-button:hover,
  .actions-row a:hover {
    background: rgba(255, 217, 151, 0.16);
  }

  .recommendation-section {
    margin-top: 28px;
    display: grid;
    gap: 14px;
  }

  .recommendation-header p {
    margin: 8px 0 0;
    color: rgba(244, 239, 228, 0.7);
  }

  .recommendation-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }

  .recommendation-card {
    padding: 16px;
    border-radius: 16px;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.08);
    display: grid;
    gap: 12px;
  }

  .partner-name {
    margin: 0;
    text-transform: uppercase;
    letter-spacing: 0.11em;
    font-size: 0.72rem;
    color: rgba(255, 227, 163, 0.76);
  }

  h3 {
    margin: 8px 0 0;
    font-size: 1.14rem;
  }

  .recommendation-copy {
    margin: 10px 0 0;
    color: rgba(244, 239, 228, 0.8);
  }

  .recommendation-meta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
  }

  .recommendation-meta a {
    min-height: 38px;
    padding: 0 14px;
    border-radius: 999px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    text-decoration: none;
    font-weight: 700;
    color: #10212d;
    background: linear-gradient(135deg, #f2b24f, #ffdb96);
  }

  @media (max-width: 640px) {
    .checklist-panel {
      padding: 30px 22px;
    }

    .recommendation-grid {
      grid-template-columns: 1fr;
    }

    /* Stack table rows: icon + label on top, textarea below */
    table, thead, tbody, tr, td {
      display: block;
    }

    thead {
      display: none;
    }

    tbody tr {
      padding: 10px 0;
    }

    td {
      border-top: none;
      padding: 4px 14px;
    }

    .status-cell {
      display: inline-block;
      width: auto;
      vertical-align: middle;
      padding-right: 0;
    }

    /* Item label cell sits inline next to the icon */
    tbody td:nth-child(2) {
      display: inline-block;
      width: calc(100% - 70px);
      vertical-align: middle;
      padding-left: 8px;
    }

    /* Textarea drops to its own full-width row */
    tbody td.note-cell {
      display: block;
      width: 100%;
      padding-top: 8px;
      border-top: none;
    }

    tbody tr {
      border-top: 1px solid rgba(255, 255, 255, 0.08);
    }
  }
</style>