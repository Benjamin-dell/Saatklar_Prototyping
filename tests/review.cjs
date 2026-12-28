const { chromium } = require('playwright-core'), assert = require('node:assert/strict');
(async () => {
    const b = await chromium.launch({ channel: 'chrome' });
    try {
        const base = process.argv[2] + '/review-717a0247/';
        const ctx = await b.newContext({ viewport: { width: 1440, height: 980 }, locale: 'de-CH' });
        const p = await ctx.newPage();
        p.setDefaultTimeout(12000);
        const errors = [];
        p.on('pageerror', e => { console.log(e.message); errors.push(e.message); });
        // Netlify injects its toolbar into hosted HTML after the build.
        const toolbar = new URL('/.netlify/scripts/hud?variant=public', base).href;
        p.on('request', request => {
            const url = request.url();
            const platformScript = url === toolbar && request.resourceType() === 'script';
            if (request.method() !== 'GET' || (!url.startsWith(base) && !platformScript)) {
                errors.push(url);
            }
        });
        p.on('console', message => {
            if (message.type() === 'error') console.warn(message.text().slice(0, 140));
        });
        await p.goto(base);
        await p.locator('#archive').waitFor();
        const nav = label => p.locator('nav').getByText(label, { exact: true }).click();
        const btn = label => p.getByRole('button', { name: label, exact: true }).click();
        await nav('Pflanzen');
        assert.equal(await p.locator('article').count(), 100);
        if (process.argv[3] === 'shots')
            await p.screenshot({ path: 'docs/screenshots/27-review.png' });
        await p.setViewportSize({ width: 375, height: 950 });
        for (const name of ['Karotte', 'Radieschen']) {
            await p.locator('input[type=search]').fill(name);
            const card = p.locator('article').filter({ hasText: name }).first();
            assert.match(await card.innerText(), /Direktsaat[\s\S]*Apr/);
        }
        await btn('Details ansehen');
        await p.locator('.season-panel').waitFor();
        assert.match(await p.locator('.detail-facts').innerText(), /8 l/);
        const harvest = p.locator('.season-panel tbody tr').filter({ hasText: 'Ernte' });
        assert.equal(await harvest.locator('td').nth(5).locator('.season-bar').count(), 1);
        assert.equal(await harvest.locator('td:nth-child(-n+6) .season-bar').count(), 0);
        assert(await p.evaluate(() => document.body.scrollWidth <= innerWidth));
        if (process.argv[3] === 'shots')
            await p.screenshot({ fullPage: true, path: 'docs/screenshots/28-review-mobil.png' });
        await p.locator('.appointment-fields select').selectOption({ label: 'Direktsaat' });
        await p.locator('input[type=date]').fill('2027-04-12');
        await btn('Zum Kalender hinzufügen');
        await p.locator('time[datetime="2027-04-12"]').first().waitFor();
        await p.reload();
        assert.equal(await p.evaluate(() => JSON.parse(sessionStorage.getItem('review.717a0247')).entries.length), 1);
        await nav('Ertragsrechner');
        await p.locator('.harvest-inputs select').selectOption({ label: 'Radieschen' });
        await p.locator('input[name=yieldUnit]').last().check();
        for (const n of [20, 40]) {
            await p.locator('.harvest-inputs input[type=number]').fill(String(n));
            const v = await p.locator('.harvest-value').innerText();
            console.log(n, v);
            assert.match(v, n === 20 ? /300–700 g/ : /0.6–1.4 kg/);
        }
        await nav('Pflanzen');
        await p.getByText('Pflanze hinzufügen', { exact: true }).click();
        for (const [k, v] of Object.entries({ name: 'Testbohne', sunlight: 'Sonne', watering: 'Wasser', care: 'Pflege' }))
            await p.locator('[name=' + k + ']').fill(v);
        await p.locator('[name=category]').selectOption('Gemüse');
        await p.locator('[name=balcony]').selectOption('no');
        await btn('Pflanze speichern');
        await p.locator('input[type=search]').fill('Testbohne');
        await p.locator('article').getByText('Testbohne', { exact: true }).waitFor();
        const other = await p.context().newPage();
        await other.goto(base);
        assert.equal(await other.evaluate(() => sessionStorage.getItem('review.717a0247')), null);
        assert.deepEqual(errors, []);
        console.log('OK');
    }
    finally {
        await b.close();
    }
})();
