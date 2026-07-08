<script>
  export let data;
</script>

<svelte:head>
  <title>Pricing | BeforeGo</title>
  <meta
    name="description"
    content="Choose Free, Basic credits, or Pro lifetime for BeforeGo checklist generation."
  />
</svelte:head>

<main class="pricing-shell">
  <section class="pricing-hero">
    <p class="eyebrow">Pricing</p>
    <h1>Pick your checklist plan</h1>
    <p>
      Start free with 10 prompts, scale with credits, or unlock unlimited lifetime access.
    </p>
  </section>

  <section class="plan-grid" aria-label="Pricing plans">
    <article class="plan-card" id="free">
      <p class="plan-label">Free</p>
      <h2>$0</h2>
      <p class="plan-copy">Best for trying BeforeGo.</p>
      <ul>
        <li>10 total prompts included</li>
        <li>Checklist history and account save</li>
        <li>Upgrade anytime</li>
      </ul>

      <a class="plan-action secondary" href="/auth">
        {#if data.user}
          Continue with Free
        {:else}
          Create free account
        {/if}
      </a>
    </article>

    <article class="plan-card" id="basic">
      <p class="plan-label">Basic</p>
      <h2>Credits</h2>
      <p class="plan-copy">Pay as you go for extra prompts.</p>
      <ul>
        <li>Buy prompt credit packs</li>
        <li>Great for occasional usage spikes</li>
        <li>Keep your free account and add credits only when needed</li>
      </ul>

      <a class="plan-action" href="/billing?product=credits&tier=basic">Buy credits</a>
    </article>

    <article class="plan-card featured" id="pro">
      <p class="plan-label">Pro</p>
      <h2>Unlimited for life</h2>
      <p class="plan-copy">One purchase, no prompt cap.</p>
      <ul>
        <li>Unlimited prompt generations</li>
        <li>Priority for future premium features</li>
        <li>No recurring billing for this tier</li>
      </ul>

      <a class="plan-action" href="/billing?product=subscription&tier=pro">Get Pro lifetime</a>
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

  ul {
    margin: 0;
    padding: 0 0 0 18px;
    display: grid;
    gap: 8px;
    color: rgba(244, 239, 228, 0.88);
  }

  .plan-action {
    margin-top: 8px;
    min-height: 44px;
    border-radius: 999px;
    padding: 0 16px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    text-decoration: none;
    font-weight: 700;
    background: linear-gradient(135deg, #f2b24f, #ffdb96);
    color: #10212d;
  }

  .plan-action.secondary {
    background: rgba(255, 255, 255, 0.08);
    border: 1px solid rgba(255, 255, 255, 0.14);
    color: #f4efe4;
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