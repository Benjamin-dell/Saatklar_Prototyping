// Rebuild the standalone review from the exact original UI, without server code or .env.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, copyFileSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';
import { build } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

const revision = '717a0247c9d9bbf80ab3f85d061166aafc902db7';
const root = mkdtempSync(resolve('.review-build-'));
const source = path => execFileSync('git', ['show', revision + ':' + path], { encoding: 'utf8' });
const write = (file, text) => writeFileSync(resolve(root, file), text);
try {
  for (const name of ['calendar.ts', 'plant-categories.ts', 'yield-estimates.ts', 'SeasonTable.svelte', 'Shell.svelte']) {
    const original = source('src/lib/' + name);
    write(name, name === 'Shell.svelte' ? original.replaceAll("'/", "'./").replace('href="/"', 'href="./"') : original);
  }
  write('favicon.svg', source('src/lib/assets/favicon.svg'));
  write('app.css', source('src/routes/app.css'));
  write('catalog.json', source('data/plants/Saatklar_Pflanzen_100.json'));
  write('Review.svelte', source('src/routes/+page.svelte')
    .replace("from '$app/navigation'", "from './local.js'")
    .replace("import { page } from '$app/state'", "import { page, localRequest } from './local.js'")
    .replaceAll('await fetch(', 'await localRequest(')
    .replace('saatklar.calendar.v1', 'review.717a0247.legacy')
    .replace('href="/plants/new"', 'href="./?new=1"'));
  write('New.svelte', source('src/routes/plants/new/+page.svelte')
    .replace("from '$app/forms'", "from './local.js'").replaceAll('href="/?', 'href="./?'));
  for (const name of ['index.html', 'local.js']) copyFileSync(resolve('tools/review', name), resolve(root, name));
  await build({
    root, configFile: false, envDir: false, publicDir: false, base: './',
    plugins: [svelte({ configFile: false })],
    resolve: { alias: { '#lib': root } },
    build: { outDir: resolve('static/review-717a0247'), emptyOutDir: true }
  });
} finally {
  rmSync(root, { recursive: true });
}
