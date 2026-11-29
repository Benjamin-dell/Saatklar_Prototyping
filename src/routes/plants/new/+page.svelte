<script lang="ts">
  import { untrack } from 'svelte';
  import { enhance } from '$app/forms';
  import { categoryEmoji, plantCategories } from '#lib/plant-categories.ts';
  import Shell from '#lib/Shell.svelte';
  import { phases, months, monthLabels } from '#lib/calendar.ts';
  import type { PageProps } from './$types';

  let { form }: PageProps = $props();
  let emoji = $state(untrack(() => form?.fields?.emoji ?? '🌱'));
  let balcony = $state(untrack(() => form?.fields?.balcony ?? ''));
  const emojis = ['🌱', '🍅', '🥬', '🌿', '🍓', '🌶️', '🥕', '🫑', '🌻', '🍏', '🫐', '🪴'];

  $effect(() => {
    if (form?.fields) {
      emoji = form.fields.emoji;
      balcony = form.fields.balcony;
    }
  });
</script>

<svelte:head><title>Pflanze hinzufügen · Saatklar</title></svelte:head>

<Shell active="plants">
  <header>
    <a class="back" href="/?view=plants">Zur Pflanzenbibliothek</a>
    <h1>Pflanze hinzufügen</h1>
    <p>Ergänze den Katalog um eine Pflanze. Wähle die Monate, die für deinen Anbau ungefähr passen.</p>
  </header>
  {#if form?.message}<p class="notice form-error" role="alert">{form.message}</p>{/if}
  <form method="POST" use:enhance class="panel plant-form">
    <div class="form-grid">
      <label>Name <input name="name" value={form?.fields?.name ?? ''} required maxlength="100" /></label>
      <label>Kategorie
        <select name="category" value={form?.fields?.category ?? ''} required>
          <option value="" disabled>Bitte wählen</option>
          {#each plantCategories as category}<option value={category}>{categoryEmoji[category]} {category}</option>{/each}
        </select>
      </label>
      <label>Standort / Sonne <input name="sunlight" value={form?.fields?.sunlight ?? ''} placeholder="z. B. sonnig" required maxlength="100" /></label>
      <label>Bewässerung <input name="watering" value={form?.fields?.watering ?? ''} placeholder="z. B. regelmässig" required maxlength="100" /></label>
    </div>
    <div class="emoji-settings">
      <label>Pflanzen-Emoji <input name="emoji" bind:value={emoji} required maxlength="24" /></label>
      <span class="emoji-preview" aria-label="Emoji-Vorschau">{emoji || '–'}</span>
      <div class="emoji-options" role="group" aria-label="Emoji auswählen">
        {#each emojis as option}
          <button type="button" class="secondary" aria-pressed={emoji === option} aria-label={`Emoji ${option} auswählen`}
            onclick={() => { emoji = option; }}>{option}</button>
        {/each}
      </div>
    </div>
    <div class="form-grid">
      {#each phases as { label, field }}
        <fieldset>
          <legend>{label}</legend>
          <div class="month-options">
            {#each months as month}
              <label>
                <input type="checkbox" name={field} value={month} checked={form?.season?.[field]?.includes(month) ?? false} />
                {monthLabels[month - 1]}
              </label>
            {/each}
          </div>
        </fieldset>
      {/each}
    </div>
    <p>Monatsfenster sind optional. Lass eine Phase leer, wenn sie für die Pflanze nicht zutrifft oder du sie noch nicht kennst.</p>
    <label>Pflegehinweis <textarea name="care" rows="3" required maxlength="1500">{form?.fields?.care ?? ''}</textarea></label>
    <div class="form-grid">
      <label>Für Balkon / Kübel geeignet?
        <select name="balcony" required bind:value={balcony}>
          <option value="" disabled>Bitte wählen</option><option value="yes">Ja</option><option value="no">Nein</option>
        </select>
      </label>
      {#if balcony === 'yes'}
        <label>Kübelgrösse in Litern (optional)
          <input name="liters" type="number" min="1" max="1000" step="1" value={form?.fields?.liters ?? ''} />
        </label>
      {/if}
    </div>
    <div class="entry-actions">
      <button type="submit" class="primary">Pflanze speichern</button>
      <a class="secondary button-link" href="/?view=plants">Abbrechen</a>
    </div>
  </form>
</Shell>
