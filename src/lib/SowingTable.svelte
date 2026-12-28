<script lang="ts" generics="Plant extends Season & { _id: string; name: string; category?: string; image?: string }">
  import { seasonSegments, type PhaseFilter } from './season.ts';
  import { months, monthLabels, phases, type Activity, type Season } from './calendar.ts';

  let { sowingRows, sowingMonth, sowingPhase, planFromTable, showPlant, plantSymbol }: {
    sowingRows: Plant[];
    sowingMonth: number;
    sowingPhase: PhaseFilter;
    planFromTable: (plant: Plant, phase: Activity) => void;
    showPlant: (id: string) => void;
    plantSymbol: (plant: Plant) => string;
  } = $props();

  let scroller = $state<HTMLDivElement>();
  let width = $state(0);
  $effect(() => {
    if (!scroller || !width) return;
    const sticky = scroller.querySelector('thead th');
    const month = scroller.querySelector('thead th.highlight');
    const available = width - (sticky?.clientWidth ?? 0);
    scroller.scrollLeft = month ? (sowingMonth - .5) * month.getBoundingClientRect().width - available / 2 : 0;
  });
</script>

<div class="phase-key">
  {#each phases.filter(item => !sowingPhase || item.field === sowingPhase) as phase}
    <span data-phase={phase.field}>{phase.label}{phase.label === 'Auspflanzen' ? ' · Jungpflanzen ins Freie setzen' : ''}</span>
  {/each}
</div>
{#if sowingRows.length}
  <div class="sowing-scroll" bind:this={scroller} bind:clientWidth={width}>
    <table class="sowing-table" aria-label="Saisonzeiten aller Pflanzen">
      <thead><tr>
        <th scope="col">Pflanze</th>
        {#each months as m}
          <th scope="col" class:highlight={m === sowingMonth}>{monthLabels[m - 1]}</th>
        {/each}
      </tr></thead>
      <tbody>
        {#each sowingRows as plant (plant._id)}
          {@const segments = seasonSegments(plant, sowingPhase)}
          <tr>
            <th scope="row" class="seed-name">
              <button onclick={() => showPlant(plant._id)}>
                <span class="seed-thumb" aria-hidden="true">
                  {#if plant.image}
                    <img src={plant.image} alt="" loading="lazy" onerror={(e) => e.currentTarget.setAttribute('hidden','')} />
                  {/if}
                  <span>{plantSymbol(plant)}</span>
                </span>
                <span><span class="visually-hidden">Details zu </span>{plant.name}<small>{plant.category}</small></span>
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
