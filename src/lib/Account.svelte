<script lang="ts">
  import { onMount } from 'svelte';
  import { page } from '$app/state';
  let dialog: HTMLDialogElement;
  let register = $state(false);
  let pending = $state(false);
  let message = $state('');
  let name = $state('');
  let password = $state('');
  let confirmation = $state('');
  const username = $derived(page.data.username);

  let changes: BroadcastChannel | undefined;
  onMount(() => {
    if (typeof BroadcastChannel === 'undefined') return;
    changes = new BroadcastChannel('saatklar-account');
    changes.onmessage = () => window.location.reload();
    return () => changes?.close();
  });

  function reset() {
    message = password = confirmation = '';
  }

  async function submit(event: SubmitEvent) {
    event.preventDefault();
    if (pending) return;
    if (register && password !== confirmation) {
      message = 'Die Passwörter stimmen nicht überein.';
      return;
    }
    pending = true;
    message = '';
    try {
      const action = username ? 'logout' : register ? 'register' : 'login';
      const response = await fetch('/api/account', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, name, password })
      });
      const result = await response.json();
      if (!response.ok || !result.ok) {
        message = result.message || 'Bitte versuche es erneut.';
        return;
      }
      changes?.postMessage('changed');
      window.location.reload();
    } catch {
      message = 'Verbindung fehlgeschlagen. Bitte versuche es erneut.';
    } finally {
      pending = false;
    }
  }
</script>

<button class="account-trigger" aria-haspopup="dialog" onclick={() => { register = false; dialog.showModal(); }}>
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
    <circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 6 0 0 1 16 0v2"/>
  </svg>
  <span>{username || 'Anmelden'}</span>
</button>
<dialog bind:this={dialog} aria-labelledby="account-title" onclose={reset}>
  <button class="close" aria-label="Schliessen" disabled={pending} onclick={() => dialog.close()}>×</button>
  <h2 id="account-title">{username ? 'Mein Konto' : register ? 'Konto erstellen' : 'Anmelden'}</h2>
  <form onsubmit={submit}>
    {#if username}
      <p>Angemeldet als <strong>{username}</strong>. Deine Termine und deine Ertragsplanung bleiben nach dem Abmelden gespeichert.</p>
    {:else}
      <p>{register
        ? 'Deine Gasttermine, deine Ertragsplanung und deine eigenen Pflanzen aus diesem Browser werden in dein Konto übernommen.'
        : 'Als Gast siehst du deine Daten nur in diesem Browserprofil. Wenn du die Cookies löschst, verlierst du den Zugriff. Ein neues Konto übernimmt deine Gastdaten. Bei der Anmeldung in ein bestehendes Konto bleiben sie getrennt.'}</p>
      <label>Benutzername
        <input name="username" required minlength="3" maxlength="32" autocomplete="username" bind:value={name} />
      </label>
      <label>Passwort
        <input name="password" type="password" required minlength="12" maxlength="128"
          autocomplete={register ? 'new-password' : 'current-password'} bind:value={password} />
      </label>
      {#if register}
        <label>Passwort wiederholen
          <input type="password" autocomplete="new-password" required bind:value={confirmation} />
        </label>
        <small>Mindestens 12 Zeichen. Bewahre deine Zugangsdaten gut auf. Ein Zurücksetzen ist derzeit nicht möglich.</small>
      {/if}
    {/if}
    {#if page.url.pathname === '/plants/new'}<small>Die Seite wird neu geladen. Ungespeicherte Eingaben gehen verloren.</small>{/if}
    {#if message}<p role="alert">{message}</p>{/if}
    <button class="primary" disabled={pending}>{pending ? 'Bitte warten …' : username ? 'Abmelden' : register ? 'Konto erstellen' : 'Anmelden'}</button>
    {#if !username}
      <button type="button" class="secondary" disabled={pending} onclick={() => { register = !register; reset(); }}>
        {register ? 'Zur Anmeldung' : 'Neues Konto erstellen'}
      </button>
    {/if}
  </form>
</dialog>

<style>
  .account-trigger { display: flex; gap: .6rem; align-items: center; position: fixed; bottom: 1rem; left: 1rem;
    max-width: 12rem; background: var(--soft); border: 1px solid var(--line); z-index: 5; }
  .account-trigger:hover { background: #d9e8d6; }
  svg { flex: none; }
  span { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
  dialog { width: min(25rem, 94vw); padding: 1.6rem; color: var(--ink); border: 0; border-radius: 1rem; overflow-wrap: anywhere; }
  dialog::backdrop { background: #14271cb0; }
  h2 { padding-right: 2rem; }
  .close { position: absolute; right: .4rem; top: .3rem; font-size: 1.5rem; }
  form { display: grid; gap: .8rem; }
  small { color: var(--muted); }
  [role="alert"] { color: #963324; }
</style>
