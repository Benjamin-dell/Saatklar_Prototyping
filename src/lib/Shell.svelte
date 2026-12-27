<script lang="ts">
  import Account from './Account.svelte';
  import type { Snippet } from 'svelte';
  type Section = 'home' | 'plants' | 'sowing' | 'calendar' | 'calculator';
  let { active, onNavigate, children }: {
    active: Section;
    onNavigate?: (section: Section) => void;
    children: Snippet;
  } = $props();
  const sections = [
    { id: 'home', label: 'Übersicht' },
    { id: 'sowing', label: 'Saatkalender' },
    { id: 'plants', label: 'Pflanzenbibliothek' },
    { id: 'calendar', label: 'Mein Kalender' },
    { id: 'calculator', label: 'Ertragsrechner' }
  ] as const;

  function follow(event: MouseEvent, section: Section) {
    if (!onNavigate || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(section);
  }
</script>

<div class="shell" lang="de-CH">
  <aside>
    <a class="brand" href="/" onclick={(event) => follow(event, 'home')}><span aria-hidden="true">✿</span> Saatklar</a>
    <nav aria-label="Hauptnavigation">
      {#each sections as { id, label }}
        <a href={id === 'home' ? '/' : '/?view=' + id} class:active={id === active}
          aria-current={id === active ? 'page' : undefined} onclick={(event) => follow(event, id)}>{label}</a>
      {/each}
    </nav>
    <Account />
  </aside>
  <main>{@render children()}</main>
</div>
