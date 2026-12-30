// Checks the built copy in dist/ before it goes live, against the readable source. Only uses the page the way a player does,
// because the built copy has no readable names inside. Usage: node tests/smoke.mjs (after npm run build)
import {readFile} from 'node:fs/promises';
import {createServer} from 'node:http';
import {extname} from 'node:path';
import {chromium} from 'playwright';

const TYPES = {'.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.webmanifest': 'application/manifest+json'};
const START = Date.parse('2027-01-04T09:00:00Z'), HOUR = 36e5;
let failed = 0;
const ok = (name, pass, more = '') => { if (!pass) failed++; console.log(pass ? 'ok  ' : 'FAIL', name, pass ? '' : more); };

// A server whose folder can be swapped while a page is open, the way a deployment swaps it.
async function site(folder) {
  const at = {folder};
  const server = createServer(async (q, r) => {
    const path = new URL(q.url, 'http://x').pathname, file = path === '/' ? 'index.html' : path.slice(1);
    try { const body = await readFile(at.folder + file); r.setHeader('content-type', TYPES[extname(file)] ?? 'text/plain'); r.end(body); }
    catch { r.statusCode = 404; r.end(); }
  });
  await new Promise(done => server.listen(0, done));
  return Object.assign(at, {url: `http://localhost:${server.address().port}/`, close: () => server.close()});
}

setTimeout(() => { console.log('FAIL the test took over two minutes'); process.exit(1); }, 120e3).unref();
const browser = await chromium.launch();
async function player(url, errors) {
  const context = await browser.newContext({viewport: {width: 360, height: 780}, timezoneId: 'UTC', reducedMotion: 'reduce', acceptDownloads: true});
  await context.route('https://fonts.*/**', r => r.abort());
  // The same "random" numbers on every run, so that two copies of the game can be compared
  await context.addInitScript(() => { let n = 7; Math.random = () => (n = n * 16807 % 2147483647) / 2147483647; });
  const page = await context.newPage();
  page.setDefaultTimeout(8000);
  page.on('pageerror', e => errors.push(e.message));
  await page.clock.setFixedTime(START);
  await page.goto(url);
  await page.waitForSelector('#nav button');
  return page;
}
// The tutorial opens a moment after a page is first shown
async function go(page, name) {
  await page.click('#n-' + name);
  if (['pet', 'farm', 'col'].includes(name)) await skipTour(page);
}
async function skipTour(page) {
  const skip = page.locator('#mt-skip');
  if (await skip.waitFor({timeout: 400}).then(() => true, () => false)) await skip.click();
}
async function hatch(page) {
  await skipTour(page);
  await page.click('[data-egg]');
  await page.waitForSelector('#a-feed');
}
// Settings are folded into sections
async function unfold(page, name) {
  if (!await page.locator(`[data-sec=${name}][open]`).count()) await page.click(`[data-sec=${name}] > summary`);
}
async function backup(page) {
  await go(page, 'set'); await unfold(page, 'files');
  const [d] = await Promise.all([page.waitForEvent('download'), page.click('#v-set .main[data-do=export]')]);
  return {name: d.suggestedFilename(), mimeType: 'application/octet-stream', buffer: await readFile(await d.path())};
}
async function restore(page, file) {
  await go(page, 'set');
  await page.setInputFiles('#imp', file);
  await page.click('[data-do=ioin]');
  await page.waitForSelector('[data-do=ioin]', {state: 'detached'});
}
const saved = page => page.evaluate(() => new Promise((done, no) => {
  const open = indexedDB.open('pocket-kiln', 1);
  open.onerror = () => no(open.error);
  open.onsuccess = () => {
    try { const get = open.result.transaction('kv').objectStore('kv').get('save'); get.onsuccess = () => { open.result.close(); done(get.result); }; }
    catch (e) { no(e); }
  };
}));
const text = (page, id) => page.locator(id).textContent();

// 1. The same visit to the source and to the built copy must show the same pages and leave the same save
async function visit(folder) {
  const s = await site(folder), errors = [], seen = {}, page = await player(s.url, errors);
  const look = async name => { await page.waitForTimeout(120); seen[name] = (await page.evaluate(() => [...document.querySelectorAll('main > section:not([hidden]), #nav')].map(e => {
    // Where the creature stands and what it eats right now depend on the moment of the look, so leave them out
    e = e.cloneNode(true);
    e.querySelector('#prop')?.remove();
    const pet = e.querySelector('#spr'); for (const a of ['class', 'style', 'src']) pet?.removeAttribute(a);
    e.querySelector('#scr')?.style.removeProperty('--gy');
    return e.innerHTML;
  }).join('\n'))).replace(/blob:[^"')]+/g, 'blob:').replaceAll(s.url, '/').replace(/>\n+</g, '><'); };
  await skipTour(page);
  await look('eggs');
  await hatch(page);
  for (const hours of [1, 9, 30, 60]) {
    // Leave the game first: its clock ticks every second and could notice the new time before the reload
    await page.goto('about:blank');
    await page.clock.setFixedTime(START + hours * HOUR);
    await page.goto(s.url);
    await page.waitForSelector('#nav button');
    await skipTour(page);
    const feed = page.locator('#a-feed');
    if (await feed.isVisible() && await feed.isEnabled()) await feed.click();
    await look(`pet after ${hours} h`);
  }
  await go(page, 'farm'); await look('farm');
  await go(page, 'col'); await look('album');
  await go(page, 'set'); await unfold(page, 'more'); await page.click('#s-dev'); await look('settings');
  await go(page, 'mon');
  for (const tab of ['mons', 'trees', 'levels', 'traits', 'places']) { await page.click('#tab-' + tab); await look('build ' + tab); }
  const save = await saved(page);
  await page.context().close(); s.close();
  return {seen, save: JSON.stringify(save), errors};
}

async function same() {
  const [source, built] = await Promise.all([visit('./'), visit('dist/')]);
  for (const k in source.seen) {
    const a = source.seen[k], b = built.seen[k];
    let i = 0; while (i < a.length && a[i] === b[i]) i++;
    ok('same as the source: ' + k, a.length > 200 && a === b, `\n  source: ${a.slice(i - 60, i + 120)}\n  built:  ${b.slice(i - 60, i + 120)}`);
  }
  ok('same save as the source', source.save.length > 1000 && source.save === built.save);
  ok('no page errors', !source.errors.length && !built.errors.length, [...source.errors, ...built.errors].join('; '));
}

// 2. A player who already has a save gets the built copy; backups move both ways; the game opens offline
async function upgrade() {
  const s = await site('./'), errors = [], old = await player(s.url, errors);
  await hatch(old);
  const pet = await text(old, '#petname'), file = await backup(old), before = await saved(old);
  ok('backup is a .vtam', file.name.endsWith('.vtam') && file.buffer.length > 500, file.name);

  s.folder = 'dist/';
  await old.reload(); await old.waitForSelector('#a-feed');
  const now = await saved(old);
  // Headless Chromium has no phone bars, so the wrong dvh of an installed app cannot happen here: the page must not use dvh at all.
  ok('menu bar on screen after a reload', await old.evaluate(() => { const r = document.querySelector('#nav').getBoundingClientRect(); return r.height > 40 && r.bottom <= innerHeight; }) && !/\ddvh/.test(await readFile('dist/index.html', 'utf8')));
  ok('built copy is the one open', (await old.content()).length < (await readFile('index.html')).length);
  ok('old save opens', before.pet && now.pet?.id === before.pet.id && await text(old, '#petname') === pet, await text(old, '#petname'));

  const fresh = await player(s.url, errors);
  await skipTour(fresh);
  ok('new player starts with the eggs', await fresh.locator('[data-egg]').first().isVisible());
  await restore(fresh, file);
  await fresh.reload(); await fresh.waitForSelector('#a-feed');
  ok('imports a backup from the source', (await saved(fresh)).pet?.id === before.pet.id && await text(fresh, '#petname') === pet);

  const back = await backup(fresh), src = await site('./'), other = await player(src.url, errors);
  await skipTour(other); await restore(other, back);
  ok('its own backup opens in the source', (await saved(other)).pet?.id === before.pet.id);

  await fresh.evaluate(() => navigator.serviceWorker.ready);
  await fresh.reload(); await fresh.waitForFunction(() => navigator.serviceWorker.controller);
  await fresh.context().setOffline(true); s.close();
  await fresh.reload();
  ok('opens offline', await fresh.waitForSelector('#a-feed').then(() => true, () => false));
  ok('no page errors after updating', !errors.length, errors.join('; '));
  src.close();
}

// 3. The browser's back walks through the pages, closes an open window first, and leaves the game only from the first page
async function goBack() {
  const s = await site('dist/'), errors = [], page = await player(s.url, errors);
  const shown = () => page.evaluate(() => document.querySelector('main > section:not([hidden])').id + (document.querySelector('dialog[open]') ? ' with a window' : ''));
  const back = async () => { await page.evaluate(() => history.back()); await page.waitForTimeout(250); return shown(); };
  await hatch(page);
  await page.click('#n-farm'); await page.waitForSelector('#mt-skip');
  const seen = [await back()];
  await go(page, 'set'); await unfold(page, 'look'); await page.click('[data-do=skins]'); await page.click('[data-do=subback]'); await page.waitForTimeout(250);
  seen.push(await back(), await back());
  ok('back closes a window, then goes page by page', seen.join() === 'v-farm,v-farm,v-pet', seen.join());
  ok('no page errors going back', !errors.length, errors.join('; '));
  await page.context().close(); s.close();
}

// 4. A pack made in the built copy opens in the source, and holds one tree and no progress
async function packs() {
  const [s, src] = await Promise.all([site('dist/'), site('./')]), errors = [], page = await player(s.url, errors), other = await player(src.url, errors);
  await hatch(page);
  await go(page, 'set'); await unfold(page, 'more'); await page.click('#s-dev');
  await go(page, 'mon'); await page.click('#tab-trees'); await page.click('[data-do=topen]'); await page.click('[data-do=pkopen]');
  const [d] = await Promise.all([page.waitForEvent('download'), page.click('[data-do=pksave]')]);
  const buffer = await readFile(await d.path());
  ok('a pack is a .vtam without progress', d.suggestedFilename().endsWith('.vtam') && !buffer.includes('save.json'), d.suggestedFilename());
  await skipTour(other); await go(other, 'set');
  await other.setInputFiles('#imp', {name: d.suggestedFilename(), mimeType: 'application/octet-stream', buffer});
  await other.waitForSelector('[data-do=ioin]');
  ok('the pack opens in the source', (await text(other, '#v-set')).includes('Pack by') && await other.isEnabled('[data-do=ioin]'));
  // The same file, from a pretend GitHub repository
  const sha = 'a'.repeat(40), say = body => ({body, headers: {'access-control-allow-origin': '*'}});
  await page.route('https://api.github.com/**', r => r.fulfill(say(r.request().url().includes('/commits/') ? (r.request().headers().accept.endsWith('.sha') ? sha : '{}') : JSON.stringify({tree: [{path: 'packs/clay.vtam', mode: '100644', type: 'blob', size: buffer.length}]}))));
  await page.route(`https://raw.githubusercontent.com/me/packs/${sha}/packs/clay.vtam`, r => r.fulfill(say(buffer)));
  await go(page, 'set'); await page.click('[data-do=packspage]'); await skipTour(page); await page.click('[data-do=gitpage]');
  await page.fill('#git-link', 'https://github.com/me/packs'); await page.click('#git-go'); await page.click('[data-do=gitget]');
  await page.waitForSelector('[data-do=ioin]');
  ok('a pack opens from a GitHub link', (await text(page, '#v-set')).includes('Pack by') && await page.isEnabled('[data-do=ioin]'));
  // The pack is remembered, and a newer file in the repository is told on the pet page
  await page.click('[data-do=ioin]'); await page.waitForSelector('[data-do=ioin]', {state: 'detached'}); await page.waitForSelector('#mbusy', {state: 'hidden'});
  await page.unroute('https://api.github.com/**');
  await page.route('https://api.github.com/**', r => r.fulfill(say(r.request().url().includes('/commits/') ? 'b'.repeat(40) : JSON.stringify({tree: [{path: 'packs/clay.vtam', mode: '100644', type: 'blob', size: buffer.length, sha: 'newer'}]}))));
  await page.route(`https://raw.githubusercontent.com/me/packs/${'b'.repeat(40)}/packs/clay.vtam`, r => r.fulfill(say(buffer)));
  await go(page, 'set'); await page.click('[data-do=packspage]'); await page.click('[data-do=gitcheck]');
  await page.waitForSelector('[data-do=gitup]');
  await go(page, 'pet'); await page.waitForSelector('#git-news');
  ok('an update of a pack is told', (await text(page, '#git-news')).includes('1 pack has an update'));
  ok('no page errors with packs', !errors.length, errors.join('; '));
  s.close(); src.close();
}

// 5. Two players of the built copy meet through a pretend PeerJS server and play a round against each other
async function friends() {
  const s = await site('dist/'), errors = [], pages = await Promise.all([player(s.url, errors), player(s.url, errors)]), [a, c] = pages, lines = new Map;
  const meet = ws => {
    const id = new URL(ws.url()).searchParams.get('id');
    lines.set(id, ws); ws.send('{"type":"OPEN"}');
    ws.onMessage(d => { const f = JSON.parse(d); if (lines.has(f.dst)) lines.get(f.dst).send(JSON.stringify({...f, src: id})); });
  };
  for (const p of pages) {
    await p.routeWebSocket('wss://0.peerjs.com/**', meet);
    await hatch(p);
    await p.clock.setFixedTime(START + 3 * HOUR);
    await p.waitForTimeout(1500);
    await p.click('#a-battle');
    await p.click('[data-do=net]');
  }
  await a.click('[data-do=nethost]');
  await c.fill('#net-code', (await text(a, '.bigcode')).trim());
  await c.click('[data-do=netjoin]');
  await Promise.all(pages.map(p => p.click('[data-do=netready]', {timeout: 30000})));
  await Promise.all(pages.map((p, i) => p.click(`[data-do=move2][data-id=${['strike', 'feint'][i]}]`)));
  await Promise.all(pages.map(p => p.waitForFunction(() => /2/.test(document.querySelector('#fbtn .small')?.textContent), null, {timeout: 15000})));
  const health = (p, k) => p.evaluate(k => parseFloat(document.getElementById('hp-' + k).style.width), k);
  const [mine, foe, theirs, me] = await Promise.all([health(a, 'me'), health(a, 'foe'), health(c, 'foe'), health(c, 'me')]);
  ok('two friends see the same round', mine === 100 && foe < 100 && theirs === mine && me === foe, [mine, foe, theirs, me].join());
  await c.click('[data-do=arenaback]');
  await a.waitForSelector('#v-arena [role=alert]');
  ok('giving up is a win for the friend', (await text(a, '#v-arena')).includes('Your friend gave up, so you win'));
  ok('no page errors with a friend', !errors.length, errors.join('; '));
  s.close();
}

const results = await Promise.allSettled([same(), upgrade(), goBack(), packs(), friends()]);
for (const r of results) if (r.status === 'rejected') ok('test ran to the end', false, r.reason.stack);
await browser.close();
console.log(failed ? `${failed} checks failed` : 'All checks passed');
process.exit(failed ? 1 : 0);
