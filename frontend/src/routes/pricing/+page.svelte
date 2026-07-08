<script>
  export let data;

  const pricingVariant = 'conversion';
  const variantConfig = {
    headline: 'Flexible, low-friction pricing.',
    subline: 'Start small, upgrade anytime.',
    packs: [
      { credits: 10, price: 2.49, note: 'Great for trying BeforeGo' },
      { credits: 25, price: 4.99, note: 'A few trips covered' },
      { credits: 50, price: 9.49, note: 'Most picked starter pack', badge: 'Most Popular' },
      { credits: 100, price: 18.99, note: 'Better value per checklist' },
      { credits: 250, price: 44.99, note: 'Best for heavy planners' }
    ]
  };
  let selectedCreditIndex = 2;

  const creditOptions = variantConfig.packs;
  $: selectedCreditIndex = Math.min(selectedCreditIndex, creditOptions.length - 1);
  $: selectedPack = creditOptions[selectedCreditIndex];
  $: selectedCredits = selectedPack.credits;
  $: selectedPrice = selectedPack.price;
</script>

<svelte:head>
  <title>Pricing | BeforeGo</title>
  <meta
    name="description"
    content="Choose Free, Credits, or Founder's Lifetime access for BeforeGo smart checklist plans."
  />
</svelte:head>

<main class="pricing-shell">
  <section class="pricing-hero">
    <p class="eyebrow">Pricing</p>
    <h1>Pick your checklist plan</h1>
    <p>
      Start free with 10 smart checklist generations, add credits when you need more, or lock in early-adopter lifetime access.
    </p>
  </section>

  <section class="plan-grid" aria-label="Pricing plans">
    <article class="plan-card" id="free">
      <p class="plan-label">Free</p>
      <h2>$0</h2>
      <p class="plan-copy">Perfect for discovering BeforeGo.</p>
      <ul>
        <li>10 smart checklist generations</li>
        <li>Save your checklist history</li>
        <li>Edit and customize lists</li>
        <li>Access from any device</li>
      </ul>

      <a class="plan-action secondary" href="/auth">
        {#if data.user}
          Continue Free
        {:else}
          Continue Free
        {/if}
      </a>
    </article>

    <article class="plan-card" id="basic">
      <p class="plan-label">Credits</p>
      <h2>Pay as you go</h2>
      <p class="plan-copy"><strong>{variantConfig.headline}</strong></p>
      <p class="plan-copy">{variantConfig.subline}</p>

      <div class="credit-picker" aria-label="Credit pack selector">
        <div class="credit-picker-header">
          <span class="credit-picker-label">Selected pack</span>
          <strong>{selectedCredits} credits · ${selectedPrice.toFixed(2)}</strong>
        </div>

        {#if selectedPack.badge}
          <span class="pack-badge">{selectedPack.badge}</span>
        {/if}

        <div
          class="credit-ticks credit-ticks-top"
          style={`grid-template-columns: repeat(${creditOptions.length}, minmax(0, 1fr));`}
          aria-hidden="true"
        >
          {#each creditOptions as pack, index}
            <span class:active={index === selectedCreditIndex}>{pack.credits} credits</span>
          {/each}
        </div>

        <input
          type="range"
          min="0"
          max={creditOptions.length - 1}
          step="1"
          bind:value={selectedCreditIndex}
          aria-label="Choose a credit pack"
        />

        <div
          class="credit-ticks credit-ticks-bottom"
          style={`grid-template-columns: repeat(${creditOptions.length}, minmax(0, 1fr));`}
          aria-hidden="true"
        >
          {#each creditOptions as pack, index}
            <span class:active={index === selectedCreditIndex}>${pack.price.toFixed(2)}</span>
          {/each}
        </div>

        <p class="credit-pack-note">{selectedPack.note}</p>
      </div>

      <ul>
        <li>Buy credits whenever you need them</li>
        <li>Credits never expire</li>
        <li>No recurring subscription</li>
        <li>Upgrade anytime</li>
      </ul>

      <a
        class="plan-action"
        href={`/billing?product=credits&tier=basic&credits=${selectedCredits}&variant=${pricingVariant}`}
      >
        Buy {selectedCredits} credits for ${selectedPrice.toFixed(2)}
      </a>
      <p class="plan-support-copy">One-time purchase. Credits never expire.</p>
    </article>

    <article class="plan-card featured" id="pro">
      <p class="plan-label">Founder's Lifetime</p>
      <h2>$79 one-time</h2>
      <p class="plan-copy">Limited offer for the first 50 customers.</p>
      <ul>
        <li>Unlimited checklist generations</li>
        <li>AI-powered personalized suggestions</li>
        <li>Smart history that learns from your trips</li>
        <li>Print exclusive coupons for recommended checklist items</li>
        <li>Priority access to new features</li>
        <li>No subscriptions. Ever.</li>
      </ul>

      <a class="plan-action" href="/billing?product=subscription&tier=pro">Claim Founder Pricing ($79)</a>
    </article>
  </section>
</main>

<style>
  .pricing-shell {
    min-height: calc(100vh - 88px);
    padding: 28px;
    display: grid;
    gap: 22px;
  }

  .pricing-hero,
  .plan-card {
    border-radius: 26px;
    background: rgba(7, 19, 25, 0.72);
    border: 1px solid rgba(255, 255, 255, 0.1);
    box-shadow: 0 30px 90px rgba(0, 0, 0, 0.28);
    backdrop-filter: blur(14px);
  }

  .pricing-hero {
    padding: 28px;
  }

  .eyebrow,
  .plan-label {
    margin: 0;
    text-transform: uppercase;
    letter-spacing: 0.14em;
    font-size: 0.76rem;
    color: rgba(255, 217, 151, 0.86);
  }

  h1 {
    margin: 12px 0 0;
    font-size: clamp(2.2rem, 4.8vw, 3.6rem);
    line-height: 0.96;
  }

  .pricing-hero p {
    margin: 14px 0 0;
    max-width: 42rem;
    color: rgba(244, 239, 228, 0.82);
  }

  .plan-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 16px;
  }

  .plan-card {
    padding: 22px;
    display: grid;
    gap: 12px;
    align-content: start;
  }

  .featured {
    background:
      linear-gradient(160deg, rgba(255, 217, 151, 0.12), rgba(255, 255, 255, 0.03)),
      rgba(7, 19, 25, 0.72);
    border-color: rgba(255, 217, 151, 0.24);
  }

  h2 {
    margin: 0;
    font-size: clamp(1.5rem, 3.2vw, 2.2rem);
    color: #fff0c9;
    line-height: 1.05;
  }

  .plan-copy {
    margin: 0;
    color: rgba(244, 239, 228, 0.8);
  }

  .credit-picker {
    margin-top: 4px;
    padding: 16px;
    border-radius: 18px;
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid rgba(255, 255, 255, 0.08);
    display: grid;
    gap: 12px;
  }

  .credit-picker-header {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
  }

  .credit-picker-label {
    font-size: 0.88rem;
    color: rgba(244, 239, 228, 0.72);
  }

  .credit-picker-header strong {
    color: #fff0c9;
    font-size: 1.2rem;
  }

  .pack-badge {
    width: fit-content;
    display: inline-flex;
    align-items: center;
    min-height: 24px;
    padding: 0 10px;
    border-radius: 999px;
    background: rgba(255, 217, 151, 0.18);
    border: 1px solid rgba(255, 217, 151, 0.32);
    color: #ffe3a3;
    font-size: 0.74rem;
    font-weight: 700;
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }

  .credit-picker input[type='range'] {
    width: 100%;
    accent-color: #f2b24f;
    margin: 0;
  }

  .credit-ticks {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 8px;
    font-size: 0.8rem;
    color: rgba(244, 239, 228, 0.58);
    text-align: center;
  }

  .credit-ticks span.active {
    color: #ffe3a3;
    font-weight: 700;
  }

  .credit-ticks-top {
    margin-bottom: -4px;
  }

  .credit-ticks-bottom {
    margin-top: -2px;
  }

  .credit-pack-note {
    margin: 0;
    font-size: 0.88rem;
    color: rgba(244, 239, 228, 0.74);
  }

  ul {
    margin: 0;
    padding: 0 0 0 18px;
    display: grid;
    gap: 8px;
    color: rgba(244, 239, 228, 0.88);
  }

  .plan-action {
    margin-top: 8px;
    min-height: 30px;
    border-radius: 7px;
    padding: 0 10px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    text-decoration: none;
    font-weight: 600;
    font-size: 0.88rem;
    background: rgba(255, 255, 255, 0.08);
    border: 1px solid rgba(255, 255, 255, 0.14);
    color: #f4efe4;
    transition: background 0.2s ease, border-color 0.2s ease;
  }

  .plan-action:hover {
    background: rgba(255, 255, 255, 0.12);
    border-color: rgba(255, 255, 255, 0.22);
  }

  .plan-action.secondary {
    background: rgba(255, 255, 255, 0.08);
    color: #f4efe4;
  }

  .plan-support-copy {
    margin: 0;
    font-size: 0.84rem;
    color: rgba(244, 239, 228, 0.64);
  }

  @media (max-width: 980px) {
    .plan-grid {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 640px) {
    .pricing-shell {
      padding: 18px;
    }
  }
</style>