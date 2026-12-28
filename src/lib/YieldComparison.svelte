<script lang="ts">
  import { estimateYield, spaceEstimate, type YieldProfile, type YieldRange } from './yield-estimates.ts';

  let { source, quantity, unit, formatYield }: {
    source: string | YieldProfile;
    quantity: number;
    unit: 'plant' | 'area';
    formatYield: (range: YieldRange, grams: boolean) => string;
  } = $props();

  const decimal = new Intl.NumberFormat('de-CH', { maximumSignificantDigits: 5 });
  const space = $derived(spaceEstimate(source, unit, quantity));
  const comparison = $derived([quantity, quantity * 2].map(amount => ({
    amount, range: estimateYield(source, unit, amount)
  })));
</script>

<div class="comparison" aria-live="polite">
  {#if space}
    <p><strong>Platzbedarf</strong> · {decimal.format(space.perPlant)} m² pro Pflanze</p>
    {#if unit === 'plant'}
      <p>{decimal.format(quantity)} × {decimal.format(space.perPlant)} m² ≈ {decimal.format(space.area)} m² Beetfläche</p>
    {:else}
      <p>{decimal.format(quantity)} m² ÷ {decimal.format(space.perPlant)} m² ≈ {decimal.format(space.count)} {space.count === 1 ? 'Pflanze' : 'Pflanzen'}</p>
      {#if space.count < 1}
        <p>Für eine ganze Pflanze reicht die Fläche nach diesem Richtwert nicht aus.</p>
      {/if}
    {/if}
  {/if}
  {#if comparison[0].range && comparison[1].range}
    <dl>
      {#each comparison as item, i}
        {#if item.range}
          <div>
            <dt>{i ? 'Doppelte Menge' : 'Deine Eingabe'}<br />
              {decimal.format(item.amount)} {unit === 'area' ? 'm²' : item.amount === 1 ? 'Pflanze' : 'Pflanzen'}</dt>
            <dd>{formatYield(item.range, comparison[0].range.highKg < 1)}</dd>
          </div>
        {/if}
      {/each}
    </dl>
    <small>Nur deine Eingabe wird beim Hinzufügen gespeichert.</small>
  {/if}
</div>

<style>
  .comparison { margin: .8rem 0; font-size: .94rem; }
  p { margin: .25rem 0; }
  dl { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(9rem, 100%), 1fr)); gap: .5rem; margin: .75rem 0 .25rem; }
  dl div { background: white; border: 1px solid var(--line); border-radius: .75rem; padding: .65rem; overflow-wrap: anywhere; }
  dd { font-weight: 700; font-size: 1.1rem; margin: .2rem 0 0; color: #244731; }
</style>
