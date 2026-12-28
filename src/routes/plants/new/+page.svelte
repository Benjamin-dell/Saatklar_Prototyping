<script lang="ts">
  import { untrack } from 'svelte';
  import { enhance } from '$app/forms';
  import { categoryEmoji, plantCategories } from '#lib/plant-categories.ts';
  import Shell from '#lib/Shell.svelte';
  import { phases, months, monthLabels } from '#lib/calendar.ts';
  import type { PageProps } from './$types';

  let { form, data }: PageProps = $props();
  const plant = untrack(() => data.plant);
  const title = plant ? 'Pflanze bearbeiten' : 'Pflanze hinzufügen';
  const back = plant ? '/?view=detail&plant=' + encodeURIComponent(plant._id) : '/?view=plants';
  const initial = untrack(() => form?.fields);
  let emoji = $state(initial?.emoji ?? plant?.emoji ?? '🌱');
  let balcony = $state(initial?.balcony ?? (plant ? (plant.balcony?.suitable ? 'yes' : 'no') : ''));
  const fields = $state({
    name: initial?.name ?? plant?.name ?? '',
    category: initial?.category ?? plant?.category ?? '',
    sunlight: initial?.sunlight ?? plant?.sunlight ?? '',
    watering: initial?.watering ?? plant?.watering ?? '',
    care: initial?.care ?? plant?.care ?? '',
    lowKg: initial?.lowKg ?? plant?.yieldProfile?.lowKg ?? '',
    highKg: initial?.highKg ?? plant?.yieldProfile?.highKg ?? '',
    areaPerPlant: initial?.areaPerPlant ?? plant?.yieldProfile?.areaPerPlant ?? '',
    liters: initial?.liters ?? plant?.balcony?.minimumContainerLiters ?? ''
  });
  let preview = $state('');
  let photo = $state<Blob>();
  let processing = $state(false);
  let imageError = $state('');
  let picker: HTMLInputElement;

  async function preparePhoto() {
    photo = undefined;
    preview = imageError = '';
    const file = picker.files?.[0];
    if (!file) return;
    processing = true;
    try {
      if (file.size > 12000000 || !['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
        throw new Error();
      }
      const bitmap = await createImageBitmap(file);
      const canvas = document.createElement('canvas');
      const scale = Math.min(1, 800 / Math.max(bitmap.width, bitmap.height));
      canvas.width = Math.max(1, Math.round(bitmap.width * scale));
      canvas.height = Math.max(1, Math.round(bitmap.height * scale));
      const context = canvas.getContext('2d')!;
      context.fillStyle = '#e3eadf';
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      bitmap.close();
      for (const quality of [0.88, 0.7, 0.5]) {
        const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/jpeg', quality));
        if (blob && blob.size <= 420000) {
          photo = blob;
          preview = canvas.toDataURL('image/jpeg', quality);
          return;
        }
      }
      throw new Error();
    } catch {
      picker.value = '';
      imageError = 'Bitte wähle ein lesbares JPG, PNG oder WebP bis 12 MB.';
    } finally {
      processing = false;
    }
  }

  const emojis = ['🌱', '🍅', '🥬', '🌿', '🍓', '🌶️', '🥕', '🫑', '🌻', '🍏', '🫐', '🪴'];

  $effect(() => {
    if (form?.fields) {
      emoji = form.fields.emoji;
      balcony = form.fields.balcony;
    }
  });
</script>

<svelte:head><title>{title} · Saatklar</title></svelte:head>

<Shell active="plants">
  <header>
    <a class="back" href="/?view=plants">Zur Pflanzenbibliothek</a>
    <h1>{title}</h1>
    <p>{data.username ? 'Diese Pflanze und ihr Bild sind nur in deinem Konto sichtbar.' : 'Deine Pflanze und ihr Bild sind nur in diesem Gastbrowser sichtbar. Erstelle ein Konto, um sie auf anderen Geräten zu nutzen.'}</p>
  </header>
  {#if form?.message}<p class="notice form-error" role="alert">{form.message}</p>{/if}
  <form method="POST" enctype="multipart/form-data" use:enhance={({ formData, cancel }) => {
    if (processing) return cancel();
    if (photo) formData.set('photo', photo, 'pflanze.jpg');
  }} class="panel plant-form">
    <input type="hidden" name="accountName" value={data.username ?? ''} />
    <div class="form-grid">
      <label>Name <input name="name" bind:value={fields.name} required maxlength="100" /></label>
      <label>Kategorie
        <select name="category" bind:value={fields.category} required>
          <option value="" disabled>Bitte wählen</option>
          {#each plantCategories as category}<option value={category}>{categoryEmoji[category]} {category}</option>{/each}
        </select>
      </label>
      <label>Standort / Sonne <input name="sunlight" bind:value={fields.sunlight} placeholder="z. B. sonnig" required maxlength="100" /></label>
      <label>Bewässerung <input name="watering" bind:value={fields.watering} placeholder="z. B. regelmässig" required maxlength="100" /></label>
    </div>
    <label>Pflanzenbild (optional)
      <input type="file" name="photo" accept="image/jpeg,image/png,image/webp" bind:this={picker}
        disabled={processing} onchange={preparePhoto} />
      <small>JPG, PNG oder WebP bis 12 MB. Verwende nur eigene oder freigegebene Bilder.</small>
    </label>
    {#if imageError}<p role="alert">{imageError}</p>{/if}
    {#if plant?.imageId && !preview}
      <img src={'/api/plant-images/' + plant.imageId} alt="Aktuelles Pflanzenbild" width="120" height="100" style="object-fit: contain" />
      <small>Ohne neues Foto bleibt das bisherige Bild erhalten.</small>
    {/if}
    {#if preview}
      <div class="entry-actions">
        <img src={preview} alt="Bildvorschau" width="120" height="100" style="object-fit: contain" />
        <button type="button" class="secondary" onclick={() => { picker.value = ''; void preparePhoto(); }}>Bild entfernen</button>
      </div>
    {/if}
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
    <div class="form-grid season-fields">
      {#each phases as { label, field }}
        <fieldset>
          <legend>{label}</legend>
          <div class="month-options">
            {#each months as month}
              <label>
                <input type="checkbox" name={field} value={month} checked={(form?.season?.[field] ?? plant?.[field])?.includes(month) ?? false} />
                {monthLabels[month - 1]}
              </label>
            {/each}
          </div>
        </fieldset>
      {/each}
    </div>
    <p>Monatsfenster sind optional. Lass eine Phase leer, wenn sie für die Pflanze nicht zutrifft oder du sie noch nicht kennst.</p>
    <fieldset>
      <legend>Ertrag pro Pflanze und Saison (optional)</legend>
      <p>Mit Ertrag und Platzbedarf kannst du im Ertragsrechner nach Pflanzenanzahl oder Fläche planen.</p>
      <div class="form-grid">
        <label>Ertrag in kg
          <input name="lowKg" type="number" min="0" step="any" placeholder="z. B. 0.5" bind:value={fields.lowKg} />
        </label>
        <label>Höchstertrag in kg (optional)
          <input name="highKg" type="number" min="0" step="any" placeholder="z. B. 1.2" bind:value={fields.highKg} />
        </label>
        <label>Platzbedarf pro Pflanze in m²
          <input name="areaPerPlant" type="number" min="0" step="any" placeholder="z. B. 0.25" bind:value={fields.areaPerPlant} />
        </label>
      </div>
      <small>Für einen festen Ertrag lass den Höchstertrag leer. Bei 50 × 50 cm Pflanzabstand beträgt der Platzbedarf 0.25 m².</small>
    </fieldset>
    <label>Pflegehinweis <textarea name="care" rows="3" required maxlength="1500" bind:value={fields.care}></textarea></label>
    <div class="form-grid">
      <label>Für Balkon / Kübel geeignet?
        <select name="balcony" required bind:value={balcony}>
          <option value="" disabled>Bitte wählen</option><option value="yes">Ja</option><option value="no">Nein</option>
        </select>
      </label>
      {#if balcony === 'yes'}
        <label>Kübelgrösse in Litern (optional)
          <input name="liters" type="number" min="1" max="1000" step="1" bind:value={fields.liters} />
        </label>
      {/if}
    </div>
    <div class="entry-actions">
      <button type="submit" disabled={processing} class="primary">{plant ? 'Änderungen speichern' : 'Pflanze speichern'}</button>
      <a class="secondary button-link" href={back}>Abbrechen</a>
    </div>
  </form>
</Shell>
