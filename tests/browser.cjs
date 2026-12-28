// Run from the repository root with the optional tools described in docs/Pruefbericht.md.
const { MongoMemoryReplSet } = require('mongodb-memory-server-core');
const { chromium } = require('playwright-core');
const { execFileSync, spawn } = require('node:child_process');
const { once } = require('node:events');
const assert = require('node:assert/strict');
const { setTimeout: wait } = require('node:timers/promises');
const path = require('node:path');

async function exercise(browser, base) {
  const p = await browser.newPage({ locale: 'de-CH', timezoneId: 'Europe/Zurich' });
  p.setDefaultTimeout(7000);
  const errors = [];
  p.on('pageerror', error => errors.push(error.message));
  await p.clock.setFixedTime(new Date('2027-04-12T08:00:00Z'));
  const go = async route => {
    const response = await p.goto(base + route, { waitUntil: 'networkidle' });
    assert.equal(response.status(), 200);
  };
  const button = name => p.getByRole('button', { name, exact: true });
  const field = name => p.locator('[name="' + name + '"]');
  async function shot(name, width = 1440, height = 1000) {
    await p.setViewportSize({ width, height });
    await p.mouse.move(0, 0);
    await p.evaluate(async () => {
      document.activeElement.blur();
      document.querySelector('.shell').scrollTop = 0;
      scrollTo(0, 0);
      await document.fonts.ready;
    });
    await wait(200);
    if (await p.locator('.sowing-filters').count()) {
      const heights = await p.locator('.sowing-filters input, .sowing-filters select').evaluateAll(fields => fields.map(f => f.offsetHeight));
      assert.deepEqual(heights, Array(5).fill(heights[0]));
    }
    if (process.env.AXE) {
      if (!await p.evaluate(() => !!window.axe)) await p.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
      const violations = await p.evaluate(async () => {
        const result = await window.axe.run({runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa']});
        return result.violations.map(item => [item.id, item.nodes.length, item.nodes[0].target, item.nodes[0].failureSummary]);
      });
      console.log('axe', name, JSON.stringify(violations));
      if (violations.length) errors.push({ name, violations });
    }
    assert.equal(await p.evaluate(() => document.body.scrollWidth <= innerWidth &&
      document.querySelector('main').scrollWidth <= document.querySelector('main').clientWidth + 1), true, name);
    if (process.env.SHOT_DIR) await p.screenshot({ path: path.join(process.env.SHOT_DIR, name + '.png') });
  }

  await go('?view=sowing');
  const filters = p.locator('.sowing-filters select');
  await filters.nth(0).selectOption({ label: 'Gemüse' });
  await filters.nth(1).selectOption({ label: 'Apr' });
  await filters.nth(2).selectOption({ label: 'Direktsaat' });
  const names = await p.locator('.seed-name').allTextContents();
  for (const name of ['Karotte', 'Radieschen']) assert(names.some(text => text.includes(name)));
  await shot('04-saatkalender', 1440, 1050);
  await shot('16-mobil-aussaat', 375, 1010);
  await filters.nth(1).selectOption({ label: 'Sep' });
  await wait(100);
  const sept = await p.locator('thead th.highlight').boundingBox();
  assert(sept.x > 120 && sept.x + sept.width < 375);
  await filters.nth(1).selectOption({ label: 'Apr' });
  const checkApril = async () => {
    await p.waitForURL('**/?view=sowing');
    await filters.last().waitFor();
    assert.deepEqual(await filters.locator('option:checked').allTextContents(), ['Gemüse', 'Apr', 'Direktsaat', 'Name A–Z']);
    assert.deepEqual(await p.locator('.seed-name').allTextContents(), names);
  };
  await p.locator('.seed-name').filter({hasText:'Radieschen'}).locator('button').click();
  assert.match(await p.locator('.harvest-start').innerText(), /Juni/);
  await shot('17-mobil-ernte', 375, 1290);
  await button('Zurück zum Saatkalender').click();
  await checkApril();
  await shot('tablet', 820, 1100);
  await p.locator('.seed-name').filter({hasText:'Radieschen'}).locator('button').click();
  await p.locator('.harvest-start').waitFor();
  await p.goBack();
  await checkApril();
  await p.locator('button[aria-label^="Radieschen · Direktsaat"]').first().click();
  await p.locator('.appointment-fields').waitFor();
  assert.equal(await p.locator('.appointment-fields select').inputValue(), 'Direktsaat');
  await button('Zurück zum Saatkalender').click();
  await checkApril();
  await p.locator('button[aria-label^="Radieschen · Direktsaat"]').first().click();
  await p.locator('.appointment-fields input[type=date]').fill('2027-04-12');
  await button('Zum Kalender hinzufügen').click();
  await p.locator('.calendar-filter select').selectOption({ label: 'Radieschen' });
  await button('＋ Termin hinzufügen').click();
  assert.equal(await p.locator('.appointment-fields select').inputValue(), 'Direktsaat');
  assert.equal(await button('Zurück zum Saatkalender').count(), 0);
  await p.locator('.appointment-fields input[type=date]').fill('2027-04-19');
  await shot('23-terminvorschlag', 1440, 1000);
  await shot('24-mobil-termin', 375, 1100);
  await button('Abbrechen').click();
  await button('Als erledigt markieren').click();
  await button('Wieder öffnen').click();
  await button('Als erledigt markieren').waitFor();
  await button('Bearbeiten').click();
  await p.locator('.appointment-fields input[type=date]').fill('2027-04-13');
  await button('Änderungen speichern').click();
  await p.locator('.entries time[datetime="2027-04-13"]').waitFor();
  p.once('dialog', dialog => dialog.accept());
  await p.locator('.entries button[aria-label^="Termin löschen"]').click();
  await p.locator('.entries').waitFor({state:'detached'});
  await go('?view=plants');
  const open = async name => {
    await p.locator('article').filter({has: p.getByRole('heading', {name, exact:true})}).locator('button').click();
    await p.waitForURL('**/*view=detail*');
  };
  await open('Tomate');
  await p.reload({waitUntil:'networkidle'});
  await shot('03-pflanzendetail', 1440, 1400);
  await go('?view=plants');
  await open('Radieschen');
  assert.match(await p.locator('.harvest-start').innerText(), /Juni/);
  await button('Zur Pflanzenbibliothek').waitFor();
  await p.setViewportSize({ width: 375, height: 1290 });
  await p.locator('.season-scroll[tabindex="0"]').focus();
  await p.keyboard.press('ArrowRight');
  await p.waitForFunction(() => document.querySelector('.season-scroll').scrollLeft > 0, null, { timeout: 2000 });
  console.log('OK · Monatsfilter, Planung, Verlauf, Ernte, drei Breiten');

  await go('?view=calculator');
  await p.locator('.harvest-inputs select').selectOption({label:'Radieschen'});
  await field('yieldUnit').last().check();
  const amount = p.locator('.harvest-inputs input[type=number]');
  await amount.fill('1.5');
  assert(await p.locator('.add-yield').isDisabled());
  const invalid = await p.request.post(base + 'api/yield-plan', {
    headers: { origin: new URL(base).origin },
    data: { username: null, add: { name: 'Radieschen', quantity: 1.5, unit: 'plant', range: { lowKg: 0.02, highKg: 0.05 } } }
  });
  assert.equal(invalid.status(), 400);
  await amount.fill('40');
  assert.match(await p.locator('.harvest-value').innerText(), /0[.,]6–1[.,]4 kg/);
  await amount.fill('20');
  assert.match(await p.locator('.harvest-value').innerText(), /300–700 g/);
  assert.doesNotMatch(await p.locator('.harvest-estimate').innerText(), /Doppelte Menge|Beetfläche|600–1.?400 g/);
  assert.equal(await p.locator('.harvest-estimate > h2:first-child').innerText(), 'Geschätzte Ernte');
  await shot('06-ertragsrechner', 1440, 900);
  await shot('18-mobil-ertrag', 375, 1150);
  await p.locator('.add-yield').click();
  await p.locator('.yield-plan').waitFor();
  await p.reload({waitUntil:'networkidle'});
  assert.equal(await p.locator('.yield-plan li').count(), 1);
  await p.locator('.account-trigger').click();
  await shot('19-gastzugang', 1440, 920);
  console.log('OK · Einzelschätzung, eine gespeicherte Position');

  await go('plants/new');
  for (const [width, rows] of [[375, 4], [1024, 2], [1280, 1], [1440, 1]]) {
    await p.setViewportSize({ width, height: 1500 });
    const positions = await p.locator('.season-fields fieldset').evaluateAll(groups =>
      groups.map(group => group.getBoundingClientRect().top));
    assert.equal(positions.length, 4);
    assert.equal(new Set(positions).size, rows, 'Saisonzeilen bei ' + width);
    assert.equal(await p.locator('.month-options label').evaluateAll(labels =>
      labels.length === 48 && labels.every(l => l.scrollWidth <= l.clientWidth)), true);
    assert(await p.evaluate(() => document.body.scrollWidth <= innerWidth));
    if (width === 375 && process.env.SHOT_DIR) {
      await p.locator('.season-fields').screenshot({path: path.join(process.env.SHOT_DIR, '22-mobil-saison.png')});
    }
  }
  await shot('07-pflanze-hinzufuegen', 1440, 1450);
  const fill = async (name, value) => field(name).fill(value);
  await fill('name', 'Balkontomate');
  await field('category').selectOption('Gemüse');
  await fill('sunlight', 'Sonnig');
  await fill('watering', 'Regelmässig');
  await fill('care', 'Gleichmässig feucht halten und Triebe stützen.');
  await field('balcony').selectOption('yes');
  await fill('liters','20');
  await fill('lowKg','1');
  await fill('highKg','2');
  await fill('areaPerPlant','0.5');
  await field('harvestMonths').nth(6).check();
  await field('plantingMonths').nth(4).check();
  const upload = async slug => {
    const image = await p.evaluate(async url => {
      const img = new Image();
      img.src = url;
      await img.decode();
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = 300;
      canvas.getContext('2d').drawImage(img, 0, 0, 300, 300);
      return canvas.toDataURL().split(',')[1];
    }, '/plants/' + slug + '.svg');
    await field('photo').setInputFiles({name:'beispiel.png',mimeType:'image/png',buffer:Buffer.from(image,'base64')});
    await p.getByAltText('Bildvorschau').waitFor();
  };
  await upload('tomate');
  await button('Pflanze speichern').click();
  await p.waitForURL('**/*added=1');
  await open('Balkontomate');
  const detail = p.url();
  const photo = () => p.locator('.detail-art img').getAttribute('src');
  const original = await photo();
  assert(original.startsWith('/api/plant-images/'));
  await p.locator('input[type=date]').fill('2027-05-22');
  await button('Zum Kalender hinzufügen').click();
  await p.waitForURL('**/?view=calendar');
  await go(detail.slice(base.length));
  await p.getByRole('link',{name:'Bearbeiten'}).click();
  await field('name').waitFor();
  const editURL = p.url();
  const other = await browser.newPage();
  assert.equal((await other.goto(editURL)).status(),404);
  assert.equal((await other.request.get(new URL(original, base).href)).status(),404);
  await other.close();
  await shot('20-pflanze-bearbeiten', 1440, 1700);
  await fill('name','Tomate');
  await button('Änderungen speichern').click();
  await p.getByText(/bereits vorhanden/).waitFor();
  await fill('name','Terrassentomate');
  await button('Änderungen speichern').click();
  await p.waitForURL('**/*updated=1');
  assert.equal(await photo(),original);
  assert.equal(p.url().split('&updated')[0],detail);
  await go(editURL.slice(base.length));
  await upload('cocktailtomate');
  await fill('lowKg','');
  await fill('highKg','');
  await fill('areaPerPlant','');
  await button('Änderungen speichern').click();
  await p.waitForURL('**/*updated=1');
  assert.notEqual(await photo(), original);
  assert.equal(await p.locator('.detail-yield').count(),0);
  await shot('21-mobil-bearbeitet',375,1400);
  await go('?view=calendar');
  assert.match(await p.locator('.calendar-filter').innerText(),/Terrassentomate/);
  console.log('OK · Anlegen, Gasttrennung, Duplikat, Umbenennen, Foto, Ertragswerte und Terminbindung');
  const credentials = { name: 'Testgarten', password: crypto.randomUUID() };
  const account = async action => {
    const response = await p.request.post(base + 'api/account', {
      headers: { origin: new URL(base).origin }, data: { ...credentials, action }
    });
    assert.equal(response.status(), 200, action);
  };
  await account('register');
  await go(editURL.slice(base.length));
  assert.equal(await field('name').inputValue(), 'Terrassentomate');
  await account('logout');
  assert.equal((await p.request.get(editURL)).status(), 404);
  await account('login');
  await go('?view=calendar');
  assert.match(await p.locator('.calendar-filter').innerText(), /Terrassentomate/);
  await go('?view=calculator');
  assert.equal(await p.locator('.yield-plan li').count(), 1);
  await account('logout');
  console.log('OK · Registrierung, Übernahme, Abmelden und erneute Anmeldung');
  assert.deepEqual(errors, []);
}

(async () => {
  const mongo = await MongoMemoryReplSet.create({replSet:{count:1}});
  let server, browser;
  try {
    const env = {...process.env, DB_URI:mongo.getUri()};
    assert.match(env.DB_URI, /^mongodb:\/\/127\.0\.0\.1:/);
    execFileSync(process.execPath,['data/plants/import-plants.mjs'],{env});
    server = spawn(process.execPath,['node_modules/vite/bin/vite.js','dev','--host','127.0.0.1','--port','5187','--strictPort'],{env,stdio:'inherit'});
    const base = 'http://127.0.0.1:5187/';
    for (let i=0; i<50; i++) {
      await wait(200);
      assert.equal(server.exitCode,null);
      if ((await fetch(base).catch(()=>null))?.ok) break;
      if (i===49) throw Error('Lokaler Testserver nicht bereit');
    }
    browser = await chromium.launch({channel:'chrome',headless:true});
    await exercise(browser,base);
  } finally {
    await browser?.close();
    if (server && server.exitCode === null) {
      const done = once(server,'exit');
      server.kill();
      await done;
    }
    await mongo.stop();
  }
})().catch(error => {console.error(error);process.exitCode = 1});
