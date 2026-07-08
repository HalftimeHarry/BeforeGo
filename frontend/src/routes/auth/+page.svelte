<script>
  import { superForm } from 'sveltekit-superforms/client';

  export let data;

  const { form, errors, enhance, message, submitting } = superForm(data.form, {
    resetForm: false
  });

  $: isSignup = $form.mode === 'signup';

  /** @param {'login' | 'signup'} mode */
  function switchMode(mode) {
    form.update(($form) => ({
      ...$form,
      mode
    }));
  }
</script>

<svelte:head>
  <title>BeforeGo Auth</title>
  <meta
    name="description"
    content="Create your BeforeGo account and keep your first 10 checklist generations."
  />
</svelte:head>

<main class="auth-shell">
  <section class="auth-panel">
    <p class="eyebrow">Account</p>
    <h1>{isSignup ? 'Create your BeforeGo account' : 'Welcome back'}</h1>
    <p class="lede">
      Save your checklist history, keep your first 10 checklist generations, and unlock more
      when premium is ready.
    </p>

    {#if data.pendingActivity}
      <p class="pending-copy">
        Sign in to generate and save your checklist for
        <strong>{data.pendingActivity}</strong>.
      </p>
    {/if}

    {#if data.reason === 'guest_limit'}
      <p class="limit-copy">
        You have used all 3 guest previews. Create an account to keep going and unlock 10 custom checklist generations.
      </p>
    {/if}

    <div class="mode-switcher">
      <button
        type="button"
        class:active={isSignup}
        on:click={() => switchMode('signup')}
      >
        Create account
      </button>
      <button
        type="button"
        class:active={!isSignup}
        on:click={() => switchMode('login')}
      >
        Sign in
      </button>
    </div>

    <form method="POST" class="auth-form" use:enhance>
      <input type="hidden" name="mode" bind:value={$form.mode} />

      {#if isSignup}
        <label>
          <span class="label">Name</span>
          <input name="name" bind:value={$form.name} autocomplete="name" />
          {#if $errors.name?.[0]}
            <p class="error">{$errors.name[0]}</p>
          {/if}
        </label>
      {/if}

      <label>
        <span class="label">Email</span>
        <input
          name="email"
          type="email"
          bind:value={$form.email}
          autocomplete="email"
        />
        {#if $errors.email?.[0]}
          <p class="error">{$errors.email[0]}</p>
        {/if}
      </label>

      <label>
        <span class="label">Password</span>
        <input
          name="password"
          type="password"
          bind:value={$form.password}
          autocomplete={isSignup ? 'new-password' : 'current-password'}
        />
        {#if $errors.password?.[0]}
          <p class="error">{$errors.password[0]}</p>
        {/if}
      </label>

      {#if isSignup}
        <label>
          <span class="label">Confirm password</span>
          <input
            name="confirmPassword"
            type="password"
            bind:value={$form.confirmPassword}
            autocomplete="new-password"
          />
          {#if $errors.confirmPassword?.[0]}
            <p class="error">{$errors.confirmPassword[0]}</p>
          {/if}
        </label>
      {/if}

      {#if $message}
        <p class="success">{$message}</p>
      {/if}

      <button type="submit" disabled={$submitting}>
        {$submitting
          ? 'Saving...'
          : isSignup
            ? 'Create account'
            : 'Sign in'}
      </button>
    </form>
  </section>
</main>

<style>
  .auth-shell {
    min-height: calc(100vh - 88px);
    display: grid;
    place-items: center;
    padding: 24px;
  }

  .auth-panel {
    width: min(620px, 100%);
    padding: 40px;
    border-radius: 28px;
    background: rgba(7, 19, 25, 0.72);
    border: 1px solid rgba(255, 255, 255, 0.1);
    box-shadow: 0 30px 90px rgba(0, 0, 0, 0.28);
    backdrop-filter: blur(14px);
  }

  .eyebrow,
  .label {
    margin: 0;
    text-transform: uppercase;
    letter-spacing: 0.14em;
    font-size: 0.76rem;
    color: rgba(255, 217, 151, 0.86);
  }

  h1 {
    margin: 14px 0 0;
    font-size: clamp(2.4rem, 6vw, 3.8rem);
    line-height: 0.96;
  }

  .lede {
    margin: 16px 0 0;
    color: rgba(244, 239, 228, 0.84);
  }

  .mode-switcher {
    margin-top: 26px;
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
  }

  .pending-copy {
    margin: 14px 0 0;
    color: rgba(255, 238, 201, 0.92);
  }

  .limit-copy {
    margin: 14px 0 0;
    padding: 14px 16px;
    border-radius: 18px;
    background: rgba(255, 217, 151, 0.12);
    border: 1px solid rgba(255, 217, 151, 0.22);
    color: rgba(255, 244, 216, 0.94);
  }

  .pending-copy strong {
    color: #ffe3a3;
  }

  .mode-switcher button,
  .auth-form button {
    border: 0;
    border-radius: 999px;
    padding: 14px 18px;
    font-weight: 700;
    cursor: pointer;
  }

  .mode-switcher button {
    background: rgba(255, 255, 255, 0.08);
    color: #f4efe4;
  }

  .mode-switcher button.active {
    background: linear-gradient(135deg, #f2b24f, #ffdb96);
    color: #10212d;
  }

  .auth-form {
    margin-top: 26px;
    display: grid;
    gap: 14px;
  }

  label {
    display: grid;
    gap: 8px;
  }

  input {
    width: 100%;
    padding: 16px 18px;
    border: 1px solid rgba(255, 255, 255, 0.16);
    border-radius: 16px;
    background: rgba(255, 255, 255, 0.07);
    color: inherit;
  }

  .auth-form > button {
    width: fit-content;
    background: linear-gradient(135deg, #f2b24f, #ffdb96);
    color: #10212d;
  }

  .error,
  .success {
    margin: 0;
    font-size: 0.95rem;
  }

  .error {
    color: #ffb4a6;
  }

  .success {
    color: #b8f3c6;
  }

  @media (max-width: 640px) {
    .auth-panel {
      padding: 30px 22px;
    }
  }
</style>