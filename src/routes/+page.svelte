<script lang="ts">
  import { onMount, tick } from 'svelte';
  import { estimateYield, type YieldRange } from '#lib/yield-estimates.ts';
  import type { PageProps } from './$types';

  let { data }: PageProps = $props();

  type View = 'home' | 'plants' | 'detail' | 'calendar' | 'calculator';
  type Activity = 'Aussaat' | 'Pflanzung' | 'Ernte';
  type Entry = { plantId: string; date: string; activity: Activity };

  const activities: Activity[] = ['Aussaat', 'Pflanzung', 'Ernte'];
  const storageKey = 'saatklar.calendar.v1';
  const dateFormat = new Intl.DateTimeFormat('de-CH', { dateStyle: 'long', timeZone: 'UTC' });
  const numberFormat = new Intl.NumberFormat('de-CH', { maximumFractionDigits: 2 });

  let view = $state<View>('home');
  let search = $state('');
  let category = $state('');
  let selectedId = $state('');
  let activity = $state<Activity>('Aussaat');
  let date = $state('');
  let month = $state('');
  let day = $state('');
  let today = $state('');
  let weekEnd = $state('');
  const weekdays = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];
  const monthFormat = new Intl.DateTimeFormat('de-CH', {
    month: 'long', year: 'numeric', timeZone: 'UTC'
  });
  let entries = $state<Entry[]>([]);
  let notice = $state('');
  let heading = $state<HTMLHeadingElement>();
  let editing = $state<Entry>();
  let area = $state<number | undefined>(1);
  let plantCount = $state<number | undefined>(1);
  type YieldLine = { id: number; name: string; quantity: number; unit: 'area' | 'plant'; range: YieldRange };
  let yieldLines = $state<YieldLine[]>([]);
  let nextYieldLineId = 1;
  let yieldUnit = $state<'area' | 'plant'>('area');

  const primaryCategories = ['Gemüse', 'Kräuter', 'Obst und Beeren'];
  const categories = $derived([...new Set([
    ...primaryCategories, ...data.plants.map((plant) => categoryGroup(plant.category)).filter(Boolean)
  ])]);
  const shortMonth = new Intl.DateTimeFormat('de-CH', { month: 'short', timeZone: 'UTC' });
  const longMonth = new Intl.DateTimeFormat('de-CH', { month: 'long', timeZone: 'UTC' });
  const visiblePlants = $derived(data.plants.filter((plant) =>
    (!category || categoryGroup(plant.category) === category) &&
    String(plant.name ?? '').toLocaleLowerCase('de-CH').includes(search.trim().toLocaleLowerCase('de-CH'))
  ));
  const selected = $derived(data.plants.find((plant) => plant._id === selectedId));
  const yieldQuantity = $derived(yieldUnit === 'area' ? area : plantCount);
  const validQuantity = $derived(yieldQuantity !== undefined && Number.isFinite(yieldQuantity) &&
    yieldQuantity > 0 && (yieldUnit === 'area' || Number.isInteger(yieldQuantity)));
  const yieldPerPlant = $derived(selected?.yieldSlug ? estimateYield(selected.yieldSlug, 'plant', 1) : undefined);
  const estimatedYield = $derived(selected?.yieldSlug && validQuantity && yieldQuantity !== undefined
    ? estimateYield(selected.yieldSlug, yieldUnit, yieldQuantity)
    : undefined);
  const totalYield = $derived(yieldLines.reduce((total, { range }) => ({
    lowKg: total.lowKg + range.lowKg,
    highKg: total.highKg + range.highKg
  }), { lowKg: 0, highKg: 0 }));
  const sortedEntries = $derived(entries.toSorted((first, second) => first.date.localeCompare(second.date)));
  const upcoming = $derived(sortedEntries.filter((entry) => entry.date >= today));
  const thisWeek = $derived(upcoming.filter((entry) => entry.date <= weekEnd).length);
  const plannedPlants = $derived(new Set(entries.map((entry) => entry.plantId)).size);
  const monthEntries = $derived(sortedEntries.filter((entry) => entry.date.startsWith(month)));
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

    try {
      const saved: unknown = JSON.parse(localStorage.getItem(storageKey) ?? '[]');
      if (Array.isArray(saved)) entries = saved.filter(validEntry);
    } catch {
      notice = 'Der gespeicherte Kalender konnte nicht geladen werden.';
    }
  });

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

  function validEntry(value: unknown): value is Entry {
    if (!value || typeof value !== 'object') return false;
    const entry = value as Partial<Entry>;
    return typeof entry.plantId === 'string' && typeof entry.date === 'string' &&
      validDate(entry.date) && activities.some((item) => item === entry.activity);
  }

  function validDate(value: string) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const parsed = new Date(value);
    return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
  }

  function categoryGroup(value: unknown) {
    if (typeof value !== 'string') return '';
    return value === 'Obst' ? 'Obst und Beeren' : value;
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
    if (tomato(plant.name)) return '🍅';
    if (categoryGroup(plant.category) === 'Obst und Beeren') return '🍓';
    if (plant.category === 'Gemüse') return '🥬';
    return '🌿';
  }

  function tomato(name: unknown) {
    return typeof name === 'string' && /tomat/i.test(name);
  }

  async function navigate(next: View) {
    view = next;
    await tick();
    heading?.focus();
  }

  function showPlant(id: string) {
    selectedId = id;
    editing = undefined;
    activity = 'Aussaat';
    date = '';
    notice = '';
    void navigate('detail');
  }

  function save(next: Entry[], message: string) {
    entries = next;
    notice = message;
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      notice += ' Dein Browser konnte die Änderung nicht dauerhaft speichern.';
    }
  }

  function sameEntry(first: Entry, second: Entry) {
    return first.plantId === second.plantId && first.date === second.date && first.activity === second.activity;
  }

  function editEntry(entry: Entry) {
    selectedId = entry.plantId;
    editing = entry;
    activity = entry.activity;
    date = entry.date;
    notice = '';
    void navigate('detail');
  }

  function addEntry(event: SubmitEvent) {
    event.preventDefault();
    if (!selected || !validDate(date)) return;
    const entry: Entry = { plantId: selected._id, date, activity };
    const original = editing;
    const otherEntries = original ? entries.filter((item) => !sameEntry(item, original)) : entries;
    if (otherEntries.some((existing) => sameEntry(existing, entry))) {
      notice = 'Dieser Termin ist bereits im Kalender.';
      return;
    }
    save([...otherEntries, entry], original ? 'Termin geändert.' : 'Termin zum Kalender hinzugefügt.');
    editing = undefined;
    month = date.slice(0, 7);
    day = '';
    void navigate('calendar');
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

<div class="shell" lang="de-CH">
  <aside>
    <button class="brand" onclick={() => navigate('home')}>
      <span aria-hidden="true">✿</span> Saatklar
    </button>
    <nav aria-label="Hauptnavigation">
      <button class:active={view === 'home'} aria-current={view === 'home' ? 'page' : undefined}
        onclick={() => navigate('home')}>Übersicht</button>
      <button class:active={view === 'plants' || view === 'detail'} onclick={() => navigate('plants')}>Pflanzen</button>
      <button class:active={view === 'calendar'} onclick={() => navigate('calendar')}>Kalender</button>
      <button class:active={view === 'calculator'} onclick={showCalculator}>Ertragsrechner</button>
    </nav>
  </aside>

  <main>
    {#if notice}
      <p class="notice" role="status">{notice}</p>
    {/if}

    {#if view === 'home'}
      <header>
        {#if today}<p class="today">{dateFormat.format(new Date(today))}</p>{/if}
        <h1 bind:this={heading} tabindex="-1">Mein Garten</h1>
      </header>
      <section class="hero">
        <div>
          <h2>Was wächst bei dir?</h2>
          <p>Finde Pflanzen für deinen Balkon oder Garten und plane deine nächste Aussaat.</p>
          <button class="primary" onclick={() => navigate('plants')}>Pflanzen entdecken</button>
        </div>
        <span aria-hidden="true">🪴</span>
      </section>
      <dl class="garden-stats">
        <div class="panel"><dt>Pflanzen im Plan</dt><dd>{plannedPlants}</dd></div>
        <div class="panel"><dt>Aufgaben bis Sonntag</dt><dd>{thisWeek}</dd></div>
      </dl>
      {@render nextTasks(true)}
    {:else if view === 'plants'}
      <header>
        <h1 bind:this={heading} tabindex="-1">Pflanzenbibliothek</h1>
        <p>Entdecke Pflanzen für deinen Balkon oder Garten.</p>
      </header>

      <div class="filters">
        <label>Pflanze suchen
          <input type="search" placeholder="z. B. Tomate" bind:value={search} />
        </label>
        <div class="category-filters" role="group" aria-label="Pflanzenkategorie">
          <button class="secondary" aria-pressed={category === ''} onclick={() => { category = ''; }}>Alle</button>
          {#each categories as item (item)}
            <button class="secondary" aria-pressed={category === item} onclick={() => { category = item; }}>{item}</button>
          {/each}
        </div>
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
              <div class="plant-art" aria-hidden="true">{plantSymbol(plant)}</div>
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
      <div class="detail">
        <div class="plant-art large" aria-hidden="true">{plantSymbol(selected)}</div>
        <section>
          <span class="tag">{selected.category || 'Pflanze'}</span>
          <h1 bind:this={heading} tabindex="-1">{selected.name || 'Pflanze ohne Namen'}</h1>
          <dl class="facts">
            <div><dt>Standort</dt><dd>{selected.sunlight || 'Keine Angabe'}</dd></div>
            <div><dt>Bewässerung</dt><dd>{selected.watering || 'Keine Angabe'}</dd></div>
            <div><dt>Vorkultur</dt><dd>{monthNames(selected.sowingIndoorMonths) || (selected.sowingIndoorMonths ? 'Nicht vorgesehen' : 'Keine Angabe')}</dd></div>
            <div><dt>Direktsaat</dt><dd>{monthNames(selected.directSowMonths) || (selected.directSowMonths ? 'Nicht vorgesehen' : 'Keine Angabe')}</dd></div>
            <div><dt>Pflanzung</dt><dd>{monthNames(selected.plantingMonths) || 'Keine Angabe'}</dd></div>
            <div><dt>Ernte</dt><dd>{monthNames(selected.harvestMonths) || 'Keine Angabe'}</dd></div>
            <div><dt>Balkon</dt><dd>{balconyHint(selected) || 'Keine Angabe'}</dd></div>
            {#if yieldPerPlant}
              <div><dt>Geschätzter Ertrag pro Pflanze und Saison</dt><dd>{formatYield(yieldPerPlant)}</dd></div>
            {/if}
            <div><dt>Pflege</dt><dd>{selected.care || 'Keine weiteren Angaben'}</dd></div>
          </dl>
          {#if yieldPerPlant}
            <button class="secondary detail-yield" onclick={showCalculator}>Ertrag für {selected.name || 'diese Pflanze'} berechnen</button>
          {/if}
          {#if selected.plantingNote || selected.region || selected.dataNote}
            <div class="notice">
              {#if selected.region}<p><strong>{selected.region}</strong></p>{/if}
              {#if yieldPerPlant}
            <button class="secondary detail-yield" onclick={showCalculator}>Ertrag für {selected.name || 'diese Pflanze'} berechnen</button>
          {/if}
          {#if selected.plantingNote}<p>{selected.plantingNote}</p>{/if}
              {#if selected.dataNote}<p>{selected.dataNote}</p>{/if}
            </div>
          {/if}
          <form class="panel" onsubmit={addEntry}>
            <h2>{editing ? 'Termin bearbeiten' : 'Termin planen'}</h2>
            <div class="filters">
              <label>Tätigkeit
                <select bind:value={activity}>
                  {#each activities as item}<option value={item}>{item}</option>{/each}
                </select>
              </label>
              <label>Datum <input type="date" bind:value={date} required /></label>
            </div>
            <button class="primary" type="submit">{editing ? 'Änderungen speichern' : 'Zum Kalender hinzufügen'}</button>
            {#if editing}
              <button type="button" class="secondary" onclick={() => navigate('calendar')}>Abbrechen</button>
            {/if}
          </form>
        </section>
      </div>
    {:else if view === 'calendar'}
      <header class="calendar-heading">
        <div>
          <h1 bind:this={heading} tabindex="-1">Dein Saatkalender</h1>
          <p>Plane Aussaat, Pflanzung und Ernte. Deine Termine bleiben in diesem Browser gespeichert.</p>
        </div>
        <button class="primary" onclick={() => navigate('plants')}>Pflanze hinzufügen</button>
      </header>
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
              {#each scheduled as entry (JSON.stringify(entry))}
                {@const plant = data.plants.find((item) => item._id === entry.plantId)}
                <li>
                  <div>
                    <strong>{entry.activity} · {plant?.name || 'Pflanze nicht im Katalog'}</strong>
                    <time datetime={entry.date}>{dateFormat.format(new Date(entry.date))}</time>
                  </div>
                  <div class="entry-actions">
                    {#if plant}
                      <button class="secondary" onclick={() => editEntry(entry)}>Bearbeiten</button>
                    {/if}
                    <button class="secondary" aria-label={`Termin entfernen: ${entry.activity}, ${plant?.name || 'Pflanze'}, ${dateFormat.format(new Date(entry.date))}`}
                      onclick={() => save(entries.filter((item) => !sameEntry(item, entry)), 'Termin entfernt.')}>Entfernen</button>
                  </div>
                </li>
              {/each}
            </ul>
          {:else}
            <p>In diesem Monat sind keine Termine geplant.</p>
          {/if}
        </section>
        <div class="calendar-sidebar">
          {@render nextTasks(false)}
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
      <section class="panel calculator">
        {#if data.plants.length}
          <div class="filters">
            <label>Pflanze
              <select bind:value={selectedId}>
                {#each data.plants as plant (plant._id)}
                  <option value={plant._id}>{plant.name || 'Pflanze ohne Namen'}</option>
                {/each}
              </select>
            </label>
            <label>Berechnung
              <select bind:value={yieldUnit}>
                <option value="area">Nach Anbaufläche</option>
                <option value="plant">Nach Anzahl Pflanzen</option>
              </select>
            </label>
            {#if yieldUnit === 'area'}
              <label>Anbaufläche (m²)
                <input type="number" min="0" step="any" bind:value={area} />
              </label>
            {:else}
              <label>Anzahl Pflanzen
                <input type="number" min="1" step="1" bind:value={plantCount} />
              </label>
            {/if}
          </div>
          {#if selected && balconyHint(selected)}
            <p>{balconyHint(selected)}</p>
          {/if}
          <div aria-live="polite">
            {#if estimatedYield}
              <p class="result"><strong>{formatYield(estimatedYield)}</strong> geschätzter Ertrag pro Saison für {selected?.name || 'diese Pflanze'}</p>
            {:else if !validQuantity}
              <p>{yieldUnit === 'area' ? 'Gib eine Anbaufläche grösser als 0 ein.' : 'Gib eine ganze Anzahl Pflanzen ab 1 ein.'}</p>
            {:else}
              <p>Für diese Pflanze oder Eingabemenge ist keine Schätzung verfügbar.</p>
            {/if}
          </div>
          <p>Grobe Planungswerte für eine Saison. Die Flächenschätzung nimmt einen typischen Pflanzabstand an. Für Kübel eignet sich die Berechnung pro Pflanze. Bei Obstgehölzen gilt der Wert für etablierte, tragende Pflanzen.</p>
          <button class="primary add-yield" onclick={addYieldLine}
            disabled={!estimatedYield || !Number.isFinite(totalYield.highKg + estimatedYield.highKg)}>Zur Ertragsplanung hinzufügen</button>
        {:else}
          <p>Im Pflanzenkatalog sind noch keine Pflanzen eingetragen.</p>
        {/if}
      </section>
      {#if yieldLines.length}
        <section class="panel calculator yield-plan">
          <h2>Deine Ertragsplanung</h2>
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
          <p class="result" aria-live="polite"><strong>{formatYield(totalYield)}</strong> insgesamt pro Saison</p>
        </section>
      {/if}
    {/if}
  </main>
</div>

{#snippet nextTasks(showCalendar: boolean)}
  <section class="panel tasks">
    <h2>Nächste Aufgaben</h2>
    {#if upcoming.length}
      <ul class="entries">
        {#each upcoming.slice(0, 3) as task (JSON.stringify(task))}
          {@const plant = data.plants.find((item) => item._id === task.plantId)}
          <li>
            <div>
              <strong>{task.activity} · {plant?.name || 'Pflanze nicht im Katalog'}</strong>
              <time datetime={task.date}>{dateFormat.format(new Date(task.date))}</time>
            </div>
            {#if showCalendar}
              <button class="secondary" onclick={() => {
                month = task.date.slice(0, 7);
                day = task.date;
                void navigate('calendar');
              }}>Im Kalender ansehen</button>
            {/if}
          </li>
        {/each}
      </ul>
    {:else}
      <p>Du hast keine anstehenden Aufgaben. Wähle eine Pflanze, um einen Termin zu planen.</p>
    {/if}
  </section>
{/snippet}

<style>
  :global(body) { margin: 0; }
  .shell {
    --green: #315d45;
    --ink: #23312a;
    --muted: #526557;
    --cream: #f5f7ef;
    --line: #dce5d9;
    --soft: #e8efe5;
    min-height: 100vh;
    display: grid;
    grid-template-columns: 14rem minmax(0, 1fr);
    background: var(--cream);
    color: var(--ink);
    font: 1rem/1.5 'DM Sans', system-ui, sans-serif;
  }
  .shell :global(*) { box-sizing: border-box; }
  aside { padding: 1.75rem 1rem; background: white; border-right: 1px solid var(--line); }
  .brand { display: flex; align-items: center; gap: .7rem; margin-bottom: 2.5rem; font-size: 1.3rem; }
  .brand span { display: grid; place-items: center; width: 2.1rem; height: 2.1rem; border-radius: .65rem; background: var(--green); color: white; }
  nav { display: grid; gap: .4rem; }
  button, input, select { font: inherit; }
  button { padding: .6rem .85rem; border: 1px solid transparent; border-radius: .65rem; color: var(--green); background: transparent; cursor: pointer; font-weight: 650; }
  nav button { text-align: left; }
  nav button:hover, .active, .secondary:hover { background: var(--soft); }
  .primary { background: var(--green); color: white; }
  .primary:hover { background: #254736; }
  .secondary { border-color: var(--line); background: white; }
  button:focus-visible, input:focus-visible, select:focus-visible { outline: 3px solid #46774f; outline-offset: 3px; }
  main { width: 100%; max-width: 76rem; margin: 0 auto; padding: clamp(1rem, 5vw, 4rem); }
  header { margin-bottom: 1.5rem; }
  h1, h2, p { margin: 0; }
  h1 { font-size: clamp(1.8rem, 4vw, 2.7rem); line-height: 1.15; letter-spacing: -.035em; margin-bottom: .5rem; overflow-wrap: anywhere; }
  h2 { font-size: 1.2rem; line-height: 1.25; margin-bottom: .65rem; overflow-wrap: anywhere; }
  p { color: var(--muted); }
  .filters { display: flex; flex-wrap: wrap; gap: .8rem; align-items: end; margin-bottom: 1.25rem; }
  .category-filters { display: flex; flex-wrap: wrap; gap: .4rem; }
  .category-filters button[aria-pressed='true'] { background: var(--soft); border-color: var(--green); }
  .catalog-count { margin-bottom: .75rem; font-size: .9rem; }
  .notice p + p { margin-top: .35rem; }
  label { display: grid; gap: .3rem; font-weight: 650; }
  input, select { min-height: 2.7rem; max-width: 100%; padding: .45rem .65rem; border: 1px solid #a8b8a8; border-radius: .6rem; background: white; color: var(--ink); min-width: 0; }
  input[type='number'] { width: 9rem; }
  .plant-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 14rem), 1fr)); gap: 1rem; }
  .card, .panel { background: white; border: 1px solid var(--line); border-radius: 1rem; }
  .card { overflow: hidden; display: flex; flex-direction: column; }
  .card:hover { box-shadow: 0 10px 30px #315d4512; }
  .card-body, .panel { padding: 1rem; }
  .card-body { display: flex; flex-direction: column; align-items: flex-start; flex: 1; }
  .card-body button { margin-top: auto; }
  .plant-art { display: grid; place-items: center; min-height: 8.5rem; background: linear-gradient(140deg, #eaf0dc, #d7e5ce); font-size: 3.5rem; }
  .tag { display: inline-block; border-radius: .5rem; background: var(--soft); color: var(--green); padding: .2rem .6rem; margin-bottom: .5rem; font-size: .875rem; font-weight: 650; }
  dl { display: grid; gap: .5rem; margin: 0 0 1rem; }
  dt { color: var(--muted); font-size: .9rem; }
  dd { margin: 0; overflow-wrap: anywhere; }
  .back { margin: 0 0 1rem; padding-left: 0; }
  .detail { display: grid; grid-template-columns: minmax(0, .85fr) minmax(0, 1.15fr); gap: 1.25rem; align-items: start; }
  .large { min-height: 17rem; border-radius: 1rem; font-size: 7rem; }
  .facts { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .facts div { padding: .65rem; background: white; border: 1px solid var(--line); border-radius: .65rem; }
  .notice, .result { border-radius: .65rem; background: var(--soft); padding: .75rem; margin-bottom: 1rem; color: var(--green); }
  .entries { list-style: none; margin: 0; padding: 0; }
  .entries li { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: .5rem; border-top: 1px solid var(--line); padding: .75rem 0; }
  .entry-actions { display: flex; gap: .4rem; flex-wrap: wrap; }
  time { display: block; color: var(--muted); }
  .calculator { max-width: 40rem; }
  .calculator .result { margin-top: .75rem; }
  .detail-yield { margin-bottom: 1rem; }
  .yield-plan, .add-yield { margin-top: 1rem; }
  .add-yield:disabled { opacity: .55; cursor: default; }
  .result strong { font-size: 1.35rem; }
  .today { margin-bottom: .25rem; font-size: .9rem; }
  .hero {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    background: #dfead4;
    border-radius: 1rem;
    padding: clamp(1rem, 4vw, 2rem);
    margin-bottom: 1rem;
  }
  .hero h2 { font-size: clamp(1.4rem, 2.5vw, 2rem); }
  .hero span { flex-shrink: 0; font-size: clamp(2.75rem, 10vw, 6rem); }
  .hero button, .calendar-sidebar button { margin-top: .75rem; }
  .garden-stats { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .75rem; }
  .garden-stats div { display: flex; flex-direction: column-reverse; }
  .garden-stats dd { color: var(--green); font-size: 1.65rem; font-weight: 700; }
  .calendar-heading, .month-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: .75rem;
  }
  .month-header h2 { margin: 0; }
  .calendar-layout { display: grid; grid-template-columns: minmax(0, 3fr) minmax(0, 2fr); gap: 1rem; align-items: start; }
  .calendar-sidebar { display: grid; gap: 1rem; }
  .month-grid { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: .2rem; margin: 1rem 0; }
  .weekday { text-align: center; color: var(--muted); font-size: .875rem; font-weight: 650; }
  .calendar-day {
    position: relative;
    display: grid;
    place-items: center;
    padding: .25rem .15rem .5rem;
    min-height: 2.5rem;
    border-radius: .5rem;
  }
  .marked { background: var(--soft); }
  .marked::after { content: ''; position: absolute; bottom: .28rem; width: .3rem; height: .3rem; border-radius: 50%; background: currentColor; }
  .current-day, .marked[aria-pressed='true'] { background: var(--green); color: white; font-weight: 700; }
  .marked[aria-pressed='true'] { box-shadow: inset 0 0 0 2px #f5f7ef, 0 0 0 1px var(--green); }
  .list-heading { margin-bottom: .75rem; }
  @media (max-width: 940px) { .calendar-layout { grid-template-columns: minmax(0, 1fr); } }
  @media (max-width: 760px) {
    .shell { grid-template-columns: 1fr; align-content: start; }
    aside { padding: .6rem .8rem; border-right: 0; border-bottom: 1px solid var(--line); }
    .brand { margin-bottom: .4rem; }
    nav { display: flex; flex-wrap: wrap; }
    .detail { grid-template-columns: 1fr; }
    .large { min-height: 10rem; font-size: 4.5rem; }
  }
</style>
