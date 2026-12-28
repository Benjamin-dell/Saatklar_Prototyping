<script lang="ts">
  import { page } from '$app/state';
  const missing = $derived(page.status === 404);
</script>

<svelte:head><title>{page.status} · Saatklar</title></svelte:head>
<main>
  <strong>Saatklar · {page.status}</strong>
  <h1>{missing ? 'Seite nicht gefunden' : 'Saatklar ist gerade nicht verfügbar'}</h1>
  <p>{missing ? 'Prüfe die Adresse oder starte über die Übersicht.' : 'Bitte versuche es in ein paar Minuten erneut.'}</p>
  <a href="/" data-sveltekit-reload>Zur Übersicht</a>
</main>

<style>
  main { max-width: 34rem; margin: 12vh auto; padding: 2rem; font: 1rem/1.5 system-ui, sans-serif; color: #23312a; }
  strong { color: #315d45; }
  main h1 { margin: .65rem 0; }
  main a { display: inline-block; background: #315d45; color: white; border-radius: .6rem; padding: .7rem 1rem; text-decoration: none; }
  a { color: inherit; font-weight: bold; }
</style>
