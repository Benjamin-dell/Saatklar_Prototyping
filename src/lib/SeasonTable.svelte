<script lang="ts">
  import { phases, months, monthLabels, type Season } from '#lib/calendar.ts';
  let { season, selectedMonth, onMonth }: {
    season: Season;
    selectedMonth?: number;
    onMonth?: (month: number) => void;
  } = $props();
  let viewport = $state(0);
  let tableWidth = $state(0);
  const rows = $derived(phases.filter(({ field }) => season[field]?.length));
</script>

<!-- svelte-ignore a11y_no_noninteractive_tabindex (Nur bei Überbreite zum Scrollen mit Pfeiltasten fokussierbar.) -->
<div class="season-scroll" bind:clientWidth={viewport} tabindex={tableWidth > viewport ? 0 : undefined} role="region" aria-label="Saisonmonate">
  <table bind:offsetWidth={tableWidth} class="season-table" aria-label="Ungefähre Saisonfenster">
    <thead>
      <tr>
        <th scope="col">Phase</th>
        {#each months as month}
          <th scope="col" class:chosen={month === selectedMonth}>
            {#if onMonth}
              <button type="button" aria-pressed={month === selectedMonth} onclick={() => onMonth?.(month)}>{monthLabels[month - 1]}</button>
            {:else}
              {monthLabels[month - 1]}
            {/if}
          </th>
        {/each}
      </tr>
    </thead>
    <tbody>
      {#each rows as { label, field }}
        <tr>
          <th scope="row">{label}</th>
          {#each months as month}
            {@const active = season[field]?.includes(month)}
          <td class:chosen={month === selectedMonth}>
            {#if active}
              <span class="season-bar"
                class:joins-before={month > 1 && season[field]?.includes(month - 1)}
                class:joins-after={month < 12 && season[field]?.includes(month + 1)}>
                <span class="visually-hidden">Im Zeitfenster</span>
              </span>
            {/if}
          </td>
          {/each}
        </tr>
      {/each}
    </tbody>
  </table>
</div>
{#if rows.length === 0}
  <p>Für diese Pflanze sind noch keine Saisonmonate eingetragen.</p>
{/if}
