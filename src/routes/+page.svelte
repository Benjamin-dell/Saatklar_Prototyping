<script lang="ts">
  import { onMount, tick, untrack } from 'svelte';
  import { afterNavigate, goto, invalidateAll } from '$app/navigation';
  import { page } from '$app/state';
  import Shell from '#lib/Shell.svelte';
  import SeasonTable from '#lib/SeasonTable.svelte';
  import { categoryEmoji, plantCategories } from '#lib/plant-categories.ts';
  import { calendarProgress, followingWindows, months, monthLabels, phases, validAppointment, type Activity, type Appointment, type CalendarEntry } from '#lib/calendar.ts';
  import { estimateYield, type YieldRange } from '#lib/yield-estimates.ts';
  import type { PageProps } from './$types';

  let { data }: PageProps = $props();

  type View = 'home' | 'plants' | 'detail' | 'sowing' | 'calendar' | 'calculator';
  const activities = phases.map(({ label }) => label);
  const storageKey = 'saatklar.calendar.v1';
  const dateFormat = new Intl.DateTimeFormat('de-CH', { dateStyle: 'long', timeZone: 'UTC' });
  const numberFormat = new Intl.NumberFormat('de-CH', { maximumFractionDigits: 2 });

  let view = $state<View>(untrack(() => sectionFromUrl(page.url)));
  let seasonPlantId = $state('');
  let calendarPlanHeading = $state<HTMLHeadingElement>();
  let planning = $state(false);
  let sowingSearch = $state('');
  let sowingCategory = $state('');
  let sowingMonth = $state(0);
  let byCategory = $state(false);
  type Plant = PageProps['data']['plants'][number];
  const collator = new Intl.Collator('de-CH', { sensitivity: 'base' });
  const sowingRows = $derived(data.plants.filter(plant =>
    (!sowingCategory || plant.category === sowingCategory) &&
    String(plant.name ?? '').toLowerCase().includes(sowingSearch.trim().toLowerCase()) &&
    (!sowingMonth || seasonSegments(plant).some(({ start, end }) => start <= sowingMonth && sowingMonth <= end))
  ).sort((a, b) => (byCategory ? collator.compare(a.category ?? '', b.category ?? '') : 0)
    || collator.compare(a.name ?? '', b.name ?? '')));

  function monthRanges(values: number[] = []) {
    const ranges: { start: number; end: number; label: string }[] = [];
    for (let i = 0; i < values.length; i++) {
      const start = values[i];
      while (values[i + 1] === values[i] + 1) i++;
      const end = values[i];
      const label = monthLabels[start - 1] + (end === start ? '' : '–' + monthLabels[end - 1]);
      ranges.push({ start, end, label });
    }
    return ranges;
  }

  function seasonSegments(plant: Plant) {
    const [indoor, direct, planting, harvest] = phases;
    const route = plant.sowingIndoorMonths?.length ? [indoor, planting, harvest]
      : plant.directSowMonths?.length ? [direct, harvest] : [planting, harvest];
    const segments: { phase: typeof phases[number]; start: number; end: number }[] = [];
    for (const phase of route) {
      const previous = segments.at(-1);
      // Pro Phase nur das erste passende Fenster. Gemeinsame Monate aufteilen.
      const window = monthRanges(plant[phase.field]).find(range => range.end > (previous?.start ?? 0));
      if (!window) continue;
      let { start, end } = window;
      if (previous && start <= previous.end) {
        const overlapStart = Math.max(start, previous.start);
        const overlapEnd = Math.min(previous.end, end);
        previous.end = Math.floor((overlapStart + overlapEnd) / 2);
        start = previous.end + 1;
      }
      segments.push({ phase, start, end });
    }
    return segments;
  }

  function planFromTable(plant: Plant, phase?: Activity) {
    selectedId = plant._id;
    editing = suggestedWindow = undefined;
    notice = date = '';
    activity = phase ?? seasonSegments(plant).find(({ start, end }) =>
      !sowingMonth || (start <= sowingMonth && sowingMonth <= end))?.phase.label ?? 'Vorzucht';
    planning = true;
    void navigate('calendar');
  }

  let search = $state('');
  let category = $state('');
  let selectedId = $state('');
  let activity = $state<Activity>('Vorzucht');
  let date = $state('');
  let suggestedWindow = $state<ReturnType<typeof followingWindows>[number]>();
  let month = $state('');
  let day = $state('');
  let today = $state('');
  let weekEnd = $state('');
  const weekdays = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];
  const monthFormat = new Intl.DateTimeFormat('de-CH', {
    month: 'long', year: 'numeric', timeZone: 'UTC'
  });
  let entries = $state<CalendarEntry[]>([]);
  let legacyEntries = $state<Appointment[]>([]);
  let calendarReady = $state(false);
  let calendarBusy = $state(false);
  let deletingPlant = $state(false);
  let notice = $state(untrack(() => page.url.searchParams.has('added') ? 'Die Pflanze wurde hinzugefügt.' : ''));
  let heading = $state<HTMLHeadingElement>();
  let editing = $state<CalendarEntry>();
  let area = $state<number | undefined>(1);
  let plantCount = $state<number | undefined>(1);
  type YieldLine = { id: number; name: string; quantity: number; unit: 'area' | 'plant'; range: YieldRange };
  let yieldLines = $state<YieldLine[]>([]);
  let nextYieldLineId = 1;
  let yieldUnit = $state<'area' | 'plant'>('area');

  const shortMonth = new Intl.DateTimeFormat('de-CH', { month: 'short', timeZone: 'UTC' });
  const longMonth = new Intl.DateTimeFormat('de-CH', { month: 'long', timeZone: 'UTC' });
  const visiblePlants = $derived(data.plants.filter((plant) =>
    (!category || plant.category === category) &&
    String(plant.name ?? '').toLocaleLowerCase('de-CH').includes(search.trim().toLocaleLowerCase('de-CH'))
  ));
  const selected = $derived(data.plants.find((plant) => plant._id === selectedId));
  const yieldQuantity = $derived(yieldUnit === 'area' ? area : plantCount);
  const validQuantity = $derived(yieldQuantity !== undefined && Number.isFinite(yieldQuantity) &&
    yieldQuantity > 0 && (yieldUnit === 'area' || Number.isInteger(yieldQuantity)));
  const yieldPerPlant = $derived(selected?.yieldSource ? estimateYield(selected.yieldSource, 'plant', 1) : undefined);
  const estimatedYield = $derived(selected?.yieldSource && validQuantity && yieldQuantity !== undefined
    ? estimateYield(selected.yieldSource, yieldUnit, yieldQuantity)
    : undefined);
  const totalYield = $derived(yieldLines.reduce((total, { range }) => ({
    lowKg: total.lowKg + range.lowKg,
    highKg: total.highKg + range.highKg
  }), { lowKg: 0, highKg: 0 }));
  const sortedEntries = $derived(entries.toSorted((first, second) => first.date.localeCompare(second.date)));
  const upcoming = $derived(sortedEntries.filter((entry) => !entry.completed));
  const thisWeek = $derived(upcoming.filter((entry) => entry.date <= weekEnd).length);
  const plannedPlantIds = $derived([...new Set(entries.map((entry) => entry.plantId))]);
  const plannedPlants = $derived(plannedPlantIds.length);
  const plantProgress = $derived.by(() => {
    const byPlant = Map.groupBy(sortedEntries, (entry) => entry.plantId);
    const catalog = new Map(data.plants.map((plant) => [plant._id, plant]));
    return [...byPlant].map(([id, appointments]) => {
      const plant = catalog.get(id);
      const lastDone = appointments.findLast((entry) => entry.completed);
      const nextOpen = appointments.find((entry) => !entry.completed);
      const nextStep = plant ? calendarProgress(plant, appointments).steps[0] : undefined;
      return { id, plant, name: plant?.name || 'Pflanze nicht im Katalog', lastDone, nextOpen, nextStep };
    }).sort((first, second) =>
      (first.nextOpen?.date ?? '9999').localeCompare(second.nextOpen?.date ?? '9999') ||
      first.name.localeCompare(second.name, 'de-CH'));
  });
  const selectedCalendarId = $derived(plannedPlantIds.includes(seasonPlantId) ? seasonPlantId : '');
  const seasonPlant = $derived(data.plants.find((plant) =>
    plant._id === (selectedCalendarId || (plannedPlants === 1 ? plannedPlantIds[0] : ''))));
  const seasonPlan = $derived(seasonPlant
    ? calendarProgress(seasonPlant, sortedEntries.filter((entry) => entry.plantId === seasonPlant._id))
    : undefined);
  const calendarEntries = $derived(sortedEntries.filter((entry) => !selectedCalendarId || entry.plantId === selectedCalendarId));
  const calendarTasks = $derived(calendarEntries.filter((entry) => !entry.completed));
  const draft = $derived({ plantId: selectedId, date, activity });
  const detailWindows = $derived(selected && validAppointment(draft) ? followingWindows(selected, draft) : []);
  const monthEntries = $derived(calendarEntries.filter((entry) => entry.date.startsWith(month)));
  const markedDays = $derived(new Set(monthEntries.map((entry) => entry.date)));
  const scheduled = $derived(day ? monthEntries.filter((entry) => entry.date === day) : monthEntries);
  const monthStart = $derived(month ? new Date(`${month}-01T00:00:00Z`) : undefined);
  const monthLabel = $derived(monthStart ? monthFormat.format(monthStart) : '');
  const monthDays = $derived(monthStart ? daysInMonth(monthStart) : []);

  onMount(() => {
    const now = new Date();
    const sunday = new Date(now);
    sunday.setDate(now.getDate() + (7 - now.getDay()) % 7);
    today = localDate(now);
    weekEnd = localDate(sunday);
    month = today.slice(0, 7);

    if (view === 'calculator' && !selected) selectedId = data.plants[0]?._id ?? '';
    void loadCalendar();
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(storageKey) ?? '[]');
      if (Array.isArray(saved) && !localStorage.getItem(storageKey + '.imported')) {
        legacyEntries = saved.filter(validAppointment);
        if (saved.length !== legacyEntries.length) notice = 'Einige alte Termine konnten nicht gelesen werden. Die Browserkopie bleibt erhalten.';
      }
    } catch {
      notice = 'Die alten Browsertermine konnten nicht gelesen werden.';
    }
  });

  afterNavigate(({ to, from }) => {
    if (!from || !to) return;
    view = sectionFromUrl(to.url);
    if (view === 'calculator' && !selected) selectedId = data.plants[0]?._id ?? '';
    if (to.url.searchParams.has('added')) notice = 'Die Pflanze wurde hinzugefügt.';
  });

  function sectionFromUrl(url: { searchParams: Pick<URLSearchParams, 'get'> }) {
    const section = url.searchParams.get('view');
    return section === 'sowing' || section === 'plants' || section === 'calendar' || section === 'calculator' ? section : 'home';
  }

  async function loadCalendar() {
    calendarBusy = true;
    try {
      const result = await fetch('/api/calendar');
      if (!result.ok) throw new Error();
      entries = (await result.json()).entries;
      calendarReady = true;
    } catch {
      notice = 'Der Kalender konnte nicht geladen werden. Versuche es im Kalender erneut.';
    } finally {
      calendarBusy = false;
    }
  }

  async function calendarChange(action: object, message: string) {
    if (calendarBusy || !calendarReady) return false;
    calendarBusy = true;
    try {
      const response = await fetch('/api/calendar', {
        method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(action)
      });
      const result = await response.json();
      if (!response.ok) {
        notice = result.message ?? 'Die Kalenderänderung konnte nicht gespeichert werden.';
        return false;
      }
      entries = result.entries;
      notice = message;
      return true;
    } catch {
      notice = 'Der Kalender konnte die Änderung nicht bestätigen. Lade die Seite neu.';
      return false;
    } finally {
      calendarBusy = false;
    }
  }

  async function importLegacyEntries() {
    if (!await calendarChange({ action: 'import', entries: legacyEntries }, 'Die bisherigen Browsertermine wurden in den Kalender übernommen.')) return;
    legacyEntries = [];
    try {
      localStorage.setItem(storageKey + '.imported', '1');
    } catch {
      notice += ' Die ursprüngliche Browserkopie bleibt erhalten.';
    }
  }

  function localDate(value: Date) {
    const year = value.getFullYear();
    const month = String(value.getMonth() + 1).padStart(2, '0');
    const day = String(value.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  function daysInMonth(start: Date) {
    const leadingDays = (start.getUTCDay() + 6) % 7;
    const last = new Date(start);
    last.setUTCMonth(last.getUTCMonth() + 1, 0);
    return Array.from({ length: leadingDays + last.getUTCDate() }, (_, index) => {
      if (index < leadingDays) return '';
      const cell = new Date(start);
      cell.setUTCDate(index - leadingDays + 1);
      return cell.toISOString().slice(0, 10);
    });
  }

  function stepMonth(offset: number) {
    if (!monthStart) return;
    const next = new Date(monthStart);
    next.setUTCMonth(next.getUTCMonth() + offset);
    month = next.toISOString().slice(0, 7);
    day = '';
  }

  function monthNames(months: number[] | undefined, format = longMonth) {
    return months?.map((month) => format.format(new Date(Date.UTC(2026, month - 1, 1)))).join(', ');
  }

  function balconyHint(plant: PageProps['data']['plants'][number]) {
    if (plant.balconySuitable === false) return 'Für den Balkon ungeeignet';
    if (plant.minimumContainerLiters) return `Kübel ab ${plant.minimumContainerLiters} l`;
    return plant.balconySuitable ? 'Für den Balkon geeignet' : '';
  }

  function plantSymbol(plant: PageProps['data']['plants'][number]) {
    const category = plantCategories.find((item) => item === plant.category);
    return plant.emoji || (category ? categoryEmoji[category] : '🌱');
  }

  async function navigate(next: View) {
    if (next !== 'calendar') planning = false;
    view = next;
    if (next !== 'detail') {
      const url = next === 'home' ? '/' : '/?view=' + next;
      if (page.url.pathname + page.url.search !== url) await goto(url, { state: page.state, shallow: true, replace: true });
    }
    await tick();
    heading?.focus();
  }

  function showPlant(id: string) {
    selectedId = id;
    suggestedWindow = undefined;
    editing = undefined;
    const plant = data.plants.find((item) => item._id === id);
    activity = phases.find(({ field }) => plant?.[field]?.length)?.label ?? 'Vorzucht';
    date = '';
    notice = '';
    void navigate('detail');
  }

  async function removePlant(plant: PageProps['data']['plants'][number]) {
    if (deletingPlant || !plant.canDelete ||
      !confirm(`${plant.name} aus der Bibliothek löschen? Bestehende Kalendertermine bleiben erhalten.`)) return;
    deletingPlant = true;
    try {
      const response = await fetch('/api/plants/' + encodeURIComponent(plant._id), { method: 'DELETE' });
      const result = await response.json();
      notice = result.message;
      if (response.ok) {
        selectedId = '';
        await navigate('plants');
        await invalidateAll();
      }
    } catch {
      notice = 'Die Löschung konnte nicht bestätigt werden. Lade die Bibliothek neu.';
    } finally {
      deletingPlant = false;
    }
  }

  async function removeCalendarPlant(id: string, name: string) {
    if (calendarBusy || !confirm(`${name} aus deinem Kalender entfernen? Dabei werden alle zugehörigen Termine gelöscht.`)) return;
    if (await calendarChange({ action: 'removePlant', plantId: id }, `${name} wurde aus dem Kalender entfernt.`) &&
      seasonPlantId === id) {
      seasonPlantId = '';
      day = '';
    }
  }

  async function showPlantPlan(id: string) {
    seasonPlantId = id;
    day = '';
    await tick();
    calendarPlanHeading?.focus();
  }

  function showCalendarEntry(entry: CalendarEntry) {
    seasonPlantId = entry.plantId;
    month = entry.date.slice(0, 7);
    day = entry.date;
    void navigate('calendar');
  }

  async function toggleCompleted(entry: CalendarEntry) {
    const completed = !entry.completed;
    if (await calendarChange({ action: 'complete', id: entry.id, completed },
      completed ? `${entry.activity} als erledigt markiert.` : `${entry.activity} wieder geöffnet.`)) {
      if (completed) seasonPlantId = entry.plantId;
    }
  }

  function formatWindow(from: number, to: number) {
    const dateFor = (slot: number) => new Date(Date.UTC(Math.floor(slot / 12), slot % 12, 1));
    return from === to ? monthFormat.format(dateFor(from)) : monthFormat.formatRange(dateFor(from), dateFor(to));
  }

  function editEntry(entry: CalendarEntry) {
    selectedId = entry.plantId;
    suggestedWindow = undefined;
    editing = entry;
    activity = entry.activity;
    date = entry.date;
    notice = '';
    void navigate('detail');
  }

  async function addEntry(event: SubmitEvent) {
    event.preventDefault();
    if (!selected) return;
    const entry = { plantId: selected._id, date, activity };
    if (!validAppointment(entry)) {
      notice = 'Wähle eine Tätigkeit und ein gültiges Datum.';
      return;
    }
    const id = editing?.id;
    if (!await calendarChange({ action: 'save', id, entry }, id ? 'Termin geändert.' : 'Termin zum Kalender hinzugefügt.')) return;
    planning = false;
    editing = undefined;
    seasonPlantId = entry.plantId;
    month = entry.date.slice(0, 7);
    day = '';
    void navigate('calendar');
  }

  function chooseSeasonMonth(value: number) {
    const year = month.slice(0, 4) || today.slice(0, 4);
    if (!year) return;
    month = year + '-' + String(value).padStart(2, '0');
    day = '';
  }

  function formatYield(range: YieldRange) {
    const grams = range.highKg < 1;
    const multiplier = grams ? 1000 : 1;
    const low = numberFormat.format(range.lowKg * multiplier);
    const high = numberFormat.format(range.highKg * multiplier);
    const unit = grams ? 'g' : 'kg';
    if (range.highKg * multiplier < 0.01) return `unter 0,01 ${unit}`;
    return `${low === high ? high : `${low}–${high}`} ${unit}`;
  }

  function addYieldLine() {
    if (!selected || !estimatedYield || yieldQuantity === undefined ||
      !Number.isFinite(totalYield.highKg + estimatedYield.highKg)) return;
    yieldLines = [...yieldLines, {
      id: nextYieldLineId++,
      name: selected.name || 'Pflanze',
      quantity: yieldQuantity,
      unit: yieldUnit,
      range: estimatedYield
    }];
  }

  function showCalculator() {
    if (!selected) selectedId = data.plants[0]?._id ?? '';
    void navigate('calculator');
  }
</script>

<svelte:head>
  <title>Saatklar · Pflanzen und Kalender</title>
  <meta name="description" content="Pflanzen entdecken und Aussaat, Pflanzung und Ernte planen." />
  <meta name="theme-color" content="#f5f7ef" />
</svelte:head>

{#snippet appointmentForm()}
      <form class="panel appointment-panel" onsubmit={addEntry}>
        <h2>{editing ? 'Termin bearbeiten' : planning ? 'Termin für ' + selected?.name + ' planen' : 'Termin planen'}</h2>
        <div class="appointment-fields">
          <label>Tätigkeit
            <select bind:value={activity}>
              {#each activities as item}<option value={item}>{item}</option>{/each}
              {#if editing?.activity === 'Aussaat' || editing?.activity === 'Pflanzung'}
                <option value={editing.activity}>{editing.activity} (bisherige Tätigkeit)</option>
              {/if}
            </select>
          </label>
          <label>Datum <input type="date" bind:value={date} required /></label>
          <div class="entry-actions appointment-actions">
            <button class="primary" type="submit" disabled={!calendarReady || calendarBusy}>{editing ? 'Änderungen speichern' : 'Zum Kalender hinzufügen'}</button>
            {#if editing}
              <button type="button" class="secondary" onclick={() => navigate('calendar')}>Abbrechen</button>
            {/if}
          </div>
        </div>
        {#if planning && selected}
          {@const field = phases.find(phase => phase.label === activity)?.field}
          <p>{field && selected[field]?.length ? 'Empfohlene Monate für ' + activity + ' · ' + monthRanges(selected[field]).map(range => range.label).join(', ') : 'Keine Monate für diese Tätigkeit hinterlegt.'}</p>
          <button type="button" class="secondary" onclick={() => navigate('sowing')}>Zurück zum Saatkalender</button>
        {/if}
        {#if suggestedWindow?.label === activity}
          <p class="notice">Ungefähres Zeitfenster für {activity}: {formatWindow(suggestedWindow.from, suggestedWindow.to)}.</p>
        {/if}
        {#if detailWindows.length}
          <div class="phase-guidance">
            <h3>Danach ungefähr</h3>
            <ul>
              {#each detailWindows as window}
                <li>{window.label}: {formatWindow(window.from, window.to)}</li>
              {/each}
            </ul>
          </div>
        {/if}
      </form>
{/snippet}

<Shell active={view === 'detail' ? 'plants' : view}
  onNavigate={(section) => section === 'calculator' ? showCalculator() : void navigate(section)}>
    {#if notice}
      <p class="notice" role="status">{notice}</p>
    {/if}

    {#if view === 'home'}
      <header class="hero garden-hero">
        <div>
          {#if today}<time class="today" datetime={today}>{dateFormat.format(new Date(today))}</time>{/if}
          <h1 bind:this={heading} tabindex="-1">Mein Garten</h1>
          <p>Plane, was auf deinem Balkon oder im Garten wachsen soll, und behalte die nächsten Aufgaben im Blick.</p>
          <div class="entry-actions garden-actions">
            <button class="primary" onclick={() => navigate('plants')}>Pflanzen entdecken</button>
            <button class="secondary" onclick={() => navigate('calendar')}>Zum Kalender</button>
          </div>
        </div>
        <span class="garden-illustration" aria-hidden="true">🪴</span>
      </header>
      <dl class="garden-stats">
        <div class="panel"><dt>Pflanzen im Plan</dt><dd>{plannedPlants}</dd></div>
        <div class="panel"><dt>Offene Aufgaben bis Sonntag</dt><dd>{thisWeek}</dd></div>
        <div class="panel"><dt>Erledigte Termine</dt><dd>{entries.length - upcoming.length}</dd></div>
      </dl>
      <div class="garden-content">
        {@render nextTasks(upcoming, true)}
        <section class="panel garden-harvest">
          <span class="harvest-icon" aria-hidden="true">🧺</span>
          <h2>Deine Ernte planen</h2>
          <p>Schätze ab, was auf deiner Fläche oder in deinen Kübeln wachsen könnte.</p>
          <button class="secondary" onclick={showCalculator}>Ertragsrechner öffnen</button>
        </section>
      </div>
    {:else if view === 'plants'}
      <header>
        <h1 bind:this={heading} tabindex="-1">Pflanzenbibliothek</h1>
        <p>Entdecke Pflanzen für deinen Balkon oder Garten.</p>
      </header>

      <div class="filters catalog-toolbar">
        <label>Pflanze suchen
          <input type="search" placeholder="z. B. Tomate" bind:value={search} />
        </label>
        <div class="category-filters" role="group" aria-label="Pflanzenkategorie">
          <button class="secondary" aria-pressed={category === ''} onclick={() => { category = ''; }}>Alle</button>
          {#each plantCategories as item (item)}
            <button class="secondary" aria-pressed={category === item} onclick={() => { category = item; }}>
              <span aria-hidden="true">{categoryEmoji[item]}</span> {item}
            </button>
          {/each}
        </div>
        <a class="primary button-link" href="/plants/new">Pflanze hinzufügen</a>
      </div>

      <p class="catalog-count" role="status">{visiblePlants.length} von {data.plants.length} Pflanzen</p>

      {#if data.plants.length === 0}
        <p class="panel">Im Pflanzenkatalog sind noch keine Pflanzen eingetragen.</p>
      {:else if visiblePlants.length === 0}
        <p class="panel">Keine Pflanzen gefunden. Versuche einen anderen Suchbegriff oder eine andere Kategorie.</p>
      {:else}
        <div class="plant-grid">
          {#each visiblePlants as plant (plant._id)}
            <article class="card">
              <div class="plant-art" aria-hidden="true">
            {#if plant.image}
              <img src={plant.image} alt="" loading="lazy" class:photo={plant.image.startsWith('/api/')}
                onerror={(event) => { event.currentTarget.setAttribute('hidden', ''); }} />
            {/if}
            <span>{plantSymbol(plant)}</span>
          </div>
              <div class="card-body">
                <span class="tag">{plant.category || 'Pflanze'}</span>
                <h2>{plant.name || 'Pflanze ohne Namen'}</h2>
                <dl>
                  <div><dt>Standort</dt><dd>{plant.sunlight || 'Keine Angabe'}</dd></div>
                  <div><dt>Bewässerung</dt><dd>{plant.watering || 'Keine Angabe'}</dd></div>
                  {#if plant.sowingIndoorMonths?.length}
                    <div><dt>Vorkultur</dt><dd>{monthNames(plant.sowingIndoorMonths, shortMonth)}</dd></div>
                  {/if}
                  {#if plant.directSowMonths?.length}
                    <div><dt>Direktsaat</dt><dd>{monthNames(plant.directSowMonths, shortMonth)}</dd></div>
                  {/if}
                  {#if balconyHint(plant)}
                    <div><dt>Balkon</dt><dd>{balconyHint(plant)}</dd></div>
                  {/if}
                </dl>
                <button class="secondary" onclick={() => showPlant(plant._id)}>Details ansehen</button>
              </div>
            </article>
          {/each}
        </div>
      {/if}
    {:else if view === 'detail' && selected}
      <button class="back" onclick={() => navigate('plants')}>Zur Pflanzenübersicht</button>
      <header class="plant-detail-heading">
        <div>
          <span class="tag">{selected.category || 'Pflanze'}</span>
          <h1 bind:this={heading} tabindex="-1">{selected.name || 'Pflanze ohne Namen'}</h1>
        </div>
        {#if selected.canDelete}
          <button class="primary remove-plant" disabled={deletingPlant} onclick={() => removePlant(selected)}>Pflanze löschen</button>
        {/if}
      </header>
      <div class="detail-overview">
        <div class="plant-art detail-art" aria-hidden="true">
            {#if selected.image}
              <img src={selected.image} alt="" loading="lazy" class:photo={selected.image.startsWith('/api/')}
                onerror={(event) => { event.currentTarget.setAttribute('hidden', ''); }} />
            {/if}
            <span>{plantSymbol(selected)}</span>
          </div>
        <dl class="facts detail-facts">
          <div><dt>Standort</dt><dd>{selected.sunlight || 'Keine Angabe'}</dd></div>
          <div><dt>Bewässerung</dt><dd>{selected.watering || 'Keine Angabe'}</dd></div>
          <div><dt>Balkon-Eignung</dt><dd>{balconyHint(selected) || 'Keine Angabe'}</dd></div>
          <div><dt>Pflege</dt><dd>{selected.care || 'Keine weiteren Angaben'}</dd></div>
        </dl>
      </div>

      <section class="panel detail-panel season-panel">
        <h2>Saisonablauf</h2>
        <p>Die grünen Balken zeigen ungefähre Zeitfenster. Das konkrete Datum wählst du bei der Terminplanung.</p>
        <SeasonTable season={selected} />
      </section>

      {@render appointmentForm()}

      {#if selected.plantingNote || selected.region || selected.dataNote}
        <div class="notice detail-note">
          {#if selected.region}<p><strong>{selected.region}</strong></p>{/if}
          {#if selected.plantingNote}<p>{selected.plantingNote}</p>{/if}
          {#if selected.dataNote}<p>{selected.dataNote}</p>{/if}
        </div>
      {/if}
      {#if yieldPerPlant}
        <section class="panel detail-panel detail-yield">
          <div>
            <h2>Geschätzter Ertrag</h2>
            <p><strong>{formatYield(yieldPerPlant)}</strong> pro Pflanze und Saison</p>
          </div>
          <button class="secondary" onclick={showCalculator}>Ertrag für {selected.name || 'diese Pflanze'} berechnen</button>
        </section>
      {/if}
    {:else if view === 'sowing'}
      <header>
        <h1 bind:this={heading} tabindex="-1">Saatkalender</h1>
        <p>Jede Zeile zeigt einen möglichen Saisonablauf. Klicke auf einen Farbbalken, um einen Termin zu planen.</p>
      </header>
      <div class="filters sowing-filters">
        <label>Pflanze suchen<input type="search" placeholder="z. B. Tomate" bind:value={sowingSearch} /></label>
        <label>Kategorie
          <select bind:value={sowingCategory}>
            <option value="">Alle Kategorien</option>
            {#each plantCategories as item}<option value={item}>{item}</option>{/each}
          </select>
        </label>
        <label>Monat
          <select bind:value={sowingMonth}>
            <option value={0}>Ganzes Jahr</option>
            {#each months as m}<option value={m}>{monthLabels[m - 1]}</option>{/each}
          </select>
        </label>
        <label>Sortieren nach
          <select bind:value={byCategory}>
            <option value={false}>Name A–Z</option>
            <option value={true}>Kategorie, dann Name</option>
          </select>
        </label>
      </div>
      <p class="catalog-count" role="status">{sowingRows.length} von {data.plants.length} Pflanzen</p>
      <div class="phase-key">
        {#each phases as phase}
          <span data-phase={phase.field}>{phase.label}</span>
        {/each}
      </div>
      {#if sowingRows.length}
        <div class="sowing-scroll">
          <table class="sowing-table" aria-label="Saisonzeiten aller Pflanzen">
            <thead><tr>
              <th scope="col">Pflanze</th>
              {#each months as m}
                <th scope="col" class:highlight={m === sowingMonth}>{monthLabels[m - 1]}</th>
              {/each}
            </tr></thead>
            <tbody>
              {#each sowingRows as plant (plant._id)}
                {@const segments = seasonSegments(plant)}
                <tr>
                  <th scope="row" class="seed-name">
                    <button onclick={() => planFromTable(plant)}>
                      <span class="seed-thumb" aria-hidden="true">
                        {#if plant.image}
                          <img src={plant.image} alt="" loading="lazy" onerror={(e) => e.currentTarget.setAttribute('hidden','')} />
                        {/if}
                        <span>{plantSymbol(plant)}</span>
                      </span>
                      <span>{plant.name}<small>{plant.category}</small></span>
                    </button>
                  </th>
                  {#if segments.length}
                    <td colspan="12">
                      <div class="month-track">
                        {#if sowingMonth}
                          <span class="highlight" style:grid-column={sowingMonth + ' / span 1'}></span>
                        {/if}
                        {#each segments as { phase, start, end }}
                          {@const label = monthLabels[start - 1] + (start === end ? '' : '–' + monthLabels[end - 1])}
                          {@const description = phase.label + ' · ' + label}
                          <button data-phase={phase.field} style:grid-column={start + ' / ' + (end + 1)}
                            class:rounded-start={!segments.some(other => other.end === start - 1)}
                            class:rounded-end={!segments.some(other => other.start === end + 1)}
                            aria-label={plant.name + ' · ' + description} title={description}
                            onclick={() => planFromTable(plant, phase.label)}></button>
                        {/each}
                      </div>
                    </td>
                  {:else}
                    <td colspan="12" class="missing-season">Noch keine Saisonmonate</td>
                  {/if}
                </tr>
              {/each}
            </tbody>
          </table>
        </div>
      {:else}
        <p class="panel">Keine passenden Pflanzen gefunden. Versuche einen anderen Filter.</p>
      {/if}
    {:else if view === 'calendar'}
      <header class="calendar-heading">
        <div>
          <h1 bind:this={heading} tabindex="-1">Mein Kalender</h1>
          <p>Plane Vorzucht, Direktsaat, Auspflanzen und Ernte. Deine Termine werden für dieses Browserprofil gespeichert.</p>
        </div>
        <button class="primary" onclick={() => navigate('sowing')}>Pflanze auswählen</button>
      </header>
      {#if planning && selected}{@render appointmentForm()}{/if}
      {#if !calendarReady && !calendarBusy}
        <p class="notice">Der Kalender ist nicht verbunden. <button class="secondary" onclick={loadCalendar}>Erneut laden</button></p>
      {/if}
      {#if legacyEntries.length}
        <section class="panel legacy-panel">
          <h2>Bisherige Browsertermine</h2>
          <p>{legacyEntries.length} Termine können übernommen werden. Die ursprüngliche Browserkopie bleibt erhalten.</p>
          <button class="secondary" disabled={!calendarReady || calendarBusy} onclick={importLegacyEntries}>Browsertermine übernehmen</button>
        </section>
      {/if}
      {#if plannedPlants}
        <section class="panel season-panel calendar-overview">
          <h2>Alle Pflanzen im Kalender</h2>
          <ul class="plant-progress">
            {#each plantProgress as item (item.id)}
              <li>
                <div class="progress-plant">
                  {#if item.plant}<span aria-hidden="true">{plantSymbol(item.plant)}</span>{/if}
                  <strong>{item.name}</strong>
                </div>
                <dl>
                  <div>
                    <dt>Phase laut Plan</dt>
                    <dd>
                      {#if item.lastDone}
                        <span class="calendar-status done">{item.lastDone.activity} erledigt</span>
                      {:else if item.nextOpen}
                        <span class="calendar-status">{item.nextOpen.activity} geplant</span>
                      {/if}
                    </dd>
                  </div>
                  <div>
                    <dt>Nächster Schritt</dt>
                    <dd>
                      {#if item.nextOpen}
                        {item.nextOpen.activity} · <time datetime={item.nextOpen.date}>{dateFormat.format(new Date(item.nextOpen.date))}</time>
                      {:else if item.nextStep}
                        {item.nextStep.label} · ca. {formatWindow(item.nextStep.from, item.nextStep.to)}
                      {:else}
                        Kein offener Termin
                      {/if}
                    </dd>
                  </div>
                </dl>
                <div class="entry-actions">
                  <button class="secondary" onclick={() => showPlantPlan(item.id)}
                    aria-label={`Ablauf für ${item.name} ansehen`}>Ablauf ansehen</button>
                  <button class="calendar-remove" disabled={calendarBusy} onclick={() => removeCalendarPlant(item.id, item.name)}
                    aria-label={`${item.name} aus dem Kalender entfernen`} title="Aus dem Kalender entfernen">
                    <span aria-hidden="true">×</span>
                  </button>
                </div>
              </li>
            {/each}
          </ul>
        </section>
        <section class="panel season-panel calendar-plan">
          <h2 bind:this={calendarPlanHeading} tabindex="-1">Ablauf und Saisonfenster</h2>
          <label>Pflanze auswählen
            <select value={selectedCalendarId} onchange={(event) => { seasonPlantId = event.currentTarget.value; day = ''; }}>
              <option value="">Alle eingeplanten Pflanzen</option>
              {#each plannedPlantIds as id (id)}
                <option value={id}>{data.plants.find((plant) => plant._id === id)?.name || 'Pflanze nicht im Katalog'}</option>
              {/each}
            </select>
          </label>
          {#if seasonPlant && seasonPlan?.anchor}
            {@const anchor = seasonPlan.anchor}
            <div class="phase-guidance">
              <h3>Nächste Schritte für {seasonPlant.name}</h3>
              <p>{anchor.completed ? 'Erledigt' : 'Geplant'}: {anchor.activity} am {dateFormat.format(new Date(anchor.date))}.</p>
              {#if seasonPlan.steps.length}
                <ul>
                  {#each seasonPlan.steps as step}
                    <li>
                      <span><strong>{step.label}</strong> · {step.appointment
                        ? dateFormat.format(new Date(step.appointment.date))
                        : 'ungefähr ' + formatWindow(step.from, step.to)}</span>
                      {#if step.appointment}
                        <button class="secondary" onclick={() => step.appointment && showCalendarEntry(step.appointment)}>Zum Termin</button>
                      {:else}
                        <button class="secondary" onclick={() => { showPlant(seasonPlant._id); activity = step.label; suggestedWindow = step; }}>
                          {step.label} planen
                        </button>
                      {/if}
                    </li>
                  {/each}
                </ul>
              {:else}
                <p>{anchor.activity === 'Ernte'
                  ? (anchor.completed ? 'Die Ernte ist abgeschlossen.' : 'Die Ernte ist eingeplant.')
                  : 'Für spätere Phasen sind keine passenden Monatsfenster hinterlegt.'}</p>
              {/if}
            </div>
            <details class="calendar-season">
              <summary>Saisonfenster im Jahr {month.slice(0, 4)} anzeigen</summary>
              <SeasonTable season={seasonPlant} selectedMonth={Number(month.slice(5, 7))} onMonth={chooseSeasonMonth} />
            </details>
          {:else if !selectedCalendarId}
            <p>Wähle eine eingeplante Pflanze, um ihren Ablauf bis zur Ernte zu sehen.</p>
          {:else}
            <p>Für diese Pflanze ist der Katalogeintrag nicht mehr verfügbar. Deine Termine sind weiterhin sichtbar.</p>
          {/if}
        </section>
      {:else if calendarReady}
        <section class="panel season-panel">
          <h2>Dein Kalender ist noch leer</h2>
          <p>Öffne eine Pflanze in der Bibliothek und plane dort deinen ersten Termin.</p>
        </section>
      {/if}
      <div class="calendar-layout">
        <section class="panel">
          <div class="month-header">
            <h2 aria-live="polite">{monthLabel || 'Monatsübersicht'}</h2>
            <div class="entry-actions">
              <button class="secondary" aria-label="Vorheriger Monat" onclick={() => stepMonth(-1)}>‹</button>
              <button class="secondary" aria-label="Nächster Monat" onclick={() => stepMonth(1)}>›</button>
            </div>
          </div>
          <div class="month-grid" aria-label={monthLabel}>
            {#each weekdays as weekday}
              <span class="weekday">{weekday}</span>
            {/each}
            {#each monthDays as cell}
              {#if !cell}
                <span aria-hidden="true"></span>
              {:else if markedDays.has(cell)}
                <button class="calendar-day marked" class:current-day={cell === today}
                  aria-current={cell === today ? 'date' : undefined} aria-pressed={day === cell}
                  aria-label={dateFormat.format(new Date(cell)) + ', geplante Tätigkeiten'}
                  onclick={() => { day = day === cell ? '' : cell; }}>
                  {Number(cell.slice(-2))}
                </button>
              {:else}
                <span class="calendar-day" class:current-day={cell === today}
                  aria-current={cell === today ? 'date' : undefined}>{Number(cell.slice(-2))}</span>
              {/if}
            {/each}
          </div>
          <div class="month-header list-heading">
            <h2>{day ? dateFormat.format(new Date(day)) : 'Termine im Monat'}</h2>
            {#if day}<button class="secondary" onclick={() => { day = ''; }}>Ganzer Monat</button>{/if}
          </div>
          {#if scheduled.length}
            <ul class="entries">
              {#each scheduled as entry (entry.id)}
                {@const plant = data.plants.find((item) => item._id === entry.plantId)}
                <li>
                  <div>
                    <strong>{entry.activity} · {plant?.name || 'Pflanze nicht im Katalog'}</strong>
                    <time datetime={entry.date}>{dateFormat.format(new Date(entry.date))}</time>
                    <span class="calendar-status" class:done={entry.completed}>{entry.completed ? 'Erledigt' : 'Offen'}</span>
                  </div>
                  <div class="entry-actions">
                    <button class={entry.completed ? 'secondary' : 'primary'} disabled={calendarBusy}
                      onclick={() => toggleCompleted(entry)}>{entry.completed ? 'Wieder öffnen' : 'Als erledigt markieren'}</button>
                    {#if plant}
                      <button class="secondary" onclick={() => editEntry(entry)}>Bearbeiten</button>
                    {/if}
                  </div>
                </li>
              {/each}
            </ul>
          {:else}
            <p>In diesem Monat sind keine Termine geplant.</p>
          {/if}
        </section>
        <div class="calendar-sidebar">
          {@render nextTasks(calendarTasks, false)}
          <section class="panel">
            <h2>Ertrag grob planen</h2>
            <p>Schätze, wie viel auf deiner Fläche wachsen könnte.</p>
            <button class="secondary" onclick={showCalculator}>Ertragsrechner öffnen</button>
          </section>
        </div>
      </div>
    {:else}
      <header>
        <h1 bind:this={heading} tabindex="-1">Ertragsrechner</h1>
        <p>Schätze den Ertrag pro Saison für dein Beet oder deine Kübel.</p>
      </header>
      {#if data.plants.length}
        <div class="harvest-layout">
          <section class="panel harvest-inputs">
            <h2>Was möchtest du anbauen?</h2>
            <label>Pflanze
              <select bind:value={selectedId}>
                {#each data.plants as plant (plant._id)}
                  <option value={plant._id}>{plant.name || 'Pflanze ohne Namen'}</option>
                {/each}
              </select>
            </label>
            <fieldset class="harvest-method">
              <legend>Berechnen nach</legend>
              <div>
                <label><input type="radio" name="yieldUnit" value="area" bind:group={yieldUnit} /> Anbaufläche</label>
                <label><input type="radio" name="yieldUnit" value="plant" bind:group={yieldUnit} /> Anzahl Pflanzen</label>
              </div>
            </fieldset>
            {#if yieldUnit === 'area'}
              <label>Anbaufläche (m²)
                <input type="number" min="0" step="any" bind:value={area} />
              </label>
            {:else}
              <label>Anzahl Pflanzen
                <input type="number" min="1" step="1" bind:value={plantCount} />
              </label>
            {/if}
            {#if selected && balconyHint(selected)}
              <p class="harvest-hint">{balconyHint(selected)}</p>
            {/if}
          </section>
          <section class="panel harvest-estimate">
            <span class="harvest-icon" aria-hidden="true">{selected ? plantSymbol(selected) : '🌱'}</span>
            <h2>Geschätzte Ernte</h2>
            <div class="harvest-live" aria-live="polite">
              {#if estimatedYield}
                <p class="harvest-value">{formatYield(estimatedYield)}</p>
                <p>pro Saison für {selected?.name || 'diese Pflanze'}</p>
              {:else if !validQuantity}
                <p>{yieldUnit === 'area' ? 'Gib eine Anbaufläche grösser als 0 ein.' : 'Gib eine ganze Anzahl Pflanzen ab 1 ein.'}</p>
              {:else}
                <p>Für diese Pflanze oder Eingabemenge ist keine Schätzung verfügbar.</p>
              {/if}
            </div>
            <button class="primary add-yield" onclick={addYieldLine}
              disabled={!estimatedYield || !Number.isFinite(totalYield.highKg + estimatedYield.highKg)}>Zur Ertragsplanung hinzufügen</button>
            <details class="harvest-assumptions">
              <summary>Wie wird der Ertrag geschätzt?</summary>
              {#if typeof selected?.yieldSource === 'object'}
                <p>Die Rechnung verwendet die beim Anlegen gespeicherten Angaben von {formatYield(selected.yieldSource)} pro Pflanze und Saison und {selected.yieldSource.areaPerPlant} m² pro Pflanze.</p>
              {:else}
              <p>Für die Flächenschätzung nimmt Saatklar einen typischen Pflanzabstand an. Bei Kübeln kannst du nach Anzahl Pflanzen rechnen. Für Obstgehölze gelten die Richtwerte für etablierte, tragende Pflanzen.</p>
              {/if}
            </details>
          </section>
        </div>
      {:else}
        <p class="panel">Im Pflanzenkatalog sind noch keine Pflanzen eingetragen.</p>
      {/if}
      {#if yieldLines.length}
        <section class="panel yield-plan">
          <div class="yield-plan-heading">
            <h2>Deine Ertragsplanung</h2>
            <p aria-live="polite"><strong>{formatYield(totalYield)}</strong> insgesamt pro Saison</p>
          </div>
          <ul class="entries">
            {#each yieldLines as line (line.id)}
              <li>
                <div>
                  <strong>{line.name} · {formatYield(line.range)}</strong>
                  <p>{numberFormat.format(line.quantity)} {line.unit === 'area' ? 'm²' : line.quantity === 1 ? 'Pflanze' : 'Pflanzen'}</p>
                </div>
                <button class="secondary" aria-label={`${line.name} aus der Ertragsplanung entfernen`}
                  onclick={() => { yieldLines = yieldLines.filter((item) => item.id !== line.id); }}>Entfernen</button>
              </li>
            {/each}
          </ul>
        </section>
      {/if}
    {/if}
</Shell>

{#snippet nextTasks(tasks: CalendarEntry[], showCalendar: boolean)}
  <section class="panel tasks">
    <h2>Nächste Aufgaben</h2>
    {#if tasks.length}
      <ul class="entries">
        {#each tasks.slice(0, 3) as task (task.id)}
          {@const plant = data.plants.find((item) => item._id === task.plantId)}
          <li>
            <div>
              <strong>{task.activity} · {plant?.name || 'Pflanze nicht im Katalog'}</strong>
              <time datetime={task.date}>{dateFormat.format(new Date(task.date))}</time>
            </div>
            <button class="secondary" onclick={() => showCalendarEntry(task)}>
              {showCalendar ? 'Im Kalender ansehen' : 'Zum Termin'}
            </button>
          </li>
        {/each}
      </ul>
    {:else}
      <p>Du hast keine anstehenden Aufgaben. Wähle eine Pflanze, um einen Termin zu planen.</p>
    {/if}
  </section>
{/snippet}
