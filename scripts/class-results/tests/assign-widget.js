#!/usr/bin/env node
/**
 * The "Assign to my class" button (frontend/lib/class-results/assign-widget.ts), pressed by a robot on the local class
 * preview (/__class/assign?ref=…): the real button, the real rules, an in-memory database.
 *
 *   node scripts/class-results/tests/assign-widget.js [--poison]
 *
 * Every answer the server can give the button:
 *   signed out             one sentence + sign in (back to this page) + the class-links page; nothing assigned
 *   a plan that ended      the lapsed sentence + the plan + the class-links page; nothing assigned
 *   a teacher with classes pick a class → the page's OWN address is assigned (the Level Set view's ?set= form, a deck page)
 *                          → the class link to copy; the same page again says it is already there
 *   a print-only page      the workspace's own refusal, nothing assigned
 *   no class yet           the inline form: refuses an empty name, asks for the one-time confirmation, makes a
 *                          numbers-only class, assigns the page, shows the class link
 *   switched off           the button removes itself (every class route 404, as on the website without the switch)
 * And: phone width (360 px) has no sideways scroll and every control is ≥ 40 px high; Escape closes the panel;
 * every text key the button asks for is written in the 11 languages.
 *
 * --poison: the button is served with two planted faults: it assigns a fixed address instead of the page's own, and it
 *           stays when the server says the feature is off. Both checks must fail.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..', '..');
const puppeteer = require(path.join(REPO, 'node_modules', 'puppeteer'));
const { start } = require('../dev-server.js');
const POISON = process.argv.includes('--poison');
const LOCALES = ['en', 'de', 'fr', 'es', 'pt', 'it', 'nl', 'sv', 'da', 'no', 'fi'];
const UI_KEYS = ['assignBtn', 'assignTitle', 'assignGo', 'assignDone', 'assignNoClass', 'assignMake', 'assignOut', 'assignLapsed', 'assignLearn', 'assignSignIn', 'assignOpen', 'assignClose', 'planCta'];

let fails = 0;
const check = (name, ok, extra) => { if (!ok) fails++; console.log((ok ? 'ok    ' : 'FAIL  ') + name + (ok || extra === undefined ? '' : ' — ' + JSON.stringify(extra).slice(0, 600))); };

(async () => {
  // ── the words the button asks for exist in every language ──
  const src = fs.readFileSync(path.join(REPO, 'frontend', 'lib', 'class-results', 'assign-widget.ts'), 'utf8');
  const askedUi = new Set([...src.matchAll(/\bu\('([A-Za-z]+)'/g)].map((m) => m[1]));
  const askedT = new Set([...src.matchAll(/\bt\('([A-Za-z]+)'/g)].map((m) => m[1]));
  const listT = JSON.parse('[' + /ASSIGN_TEACHER_KEYS = \[([\s\S]*?)\] as const/.exec(src)[1].replace(/'/g, '"').replace(/,\s*$/, '') + ']');
  const listUi = JSON.parse('[' + /ASSIGN_UI_KEYS = \[([\s\S]*?)\] as const/.exec(src)[1].replace(/'/g, '"').replace(/,\s*$/, '') + ']');
  check('every word the button shows is in its key lists', [...askedUi].every((k) => listUi.includes(k)) && [...askedT].every((k) => listT.includes(k)), { ui: [...askedUi].filter((k) => !listUi.includes(k)), t: [...askedT].filter((k) => !listT.includes(k)) });
  const gaps = [];
  for (const l of LOCALES) {
    const ui = JSON.parse(fs.readFileSync(path.join(REPO, 'frontend', 'content', 'class-links', 'ui.' + l + '.json'), 'utf8'));
    const tm = JSON.parse(fs.readFileSync(path.join(REPO, 'frontend', 'messages', 'classes', l + '.json'), 'utf8'));
    for (const k of listUi) if (!ui[k]) gaps.push(l + ' ui.' + k);
    for (const k of listT) if (!tm[k]) gaps.push(l + ' classes.' + k);
  }
  check('every key the button uses is written in the 11 languages', !gaps.length, gaps);

  const S = await start({ seed: true });
  const { base } = S;
  const as = (q) => fetch(base + '/__class/as?' + q);
  const assignments = async () => (await (await fetch(base + '/__class/state')).json()).assignments;
  const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox'] });
  await browser.defaultBrowserContext().overridePermissions(base, ['clipboard-read', 'clipboard-write']);

  async function open(ref, { width = 1366, lang = 'en', compact = false } = {}) {
    const page = await browser.newPage();
    await page.setViewport({ width, height: 900, deviceScaleFactor: 1 });
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push(m.text()); });
    if (POISON) {
      await page.setRequestInterception(true);
      page.on('request', (r) => {
        if (r.url().endsWith('/__class/assign-widget.js')) {
          const js = fs.readFileSync(path.join(REPO, 'out', 'class-results', '_dev', 'assign-widget.js'), 'utf8')
            .replace(/link: o\.pageRef/g, 'link: "/en/decks/telling-time-easy-g1148-2/"')
            .replace(/r\.status === 404/g, 'r.status === 999');
          return r.respond({ status: 200, contentType: 'text/javascript', body: js });
        }
        r.continue();
      });
    }
    await page.goto(base + '/__class/assign?lang=' + lang + '&ref=' + encodeURIComponent(ref) + (compact ? '&compact=1' : ''), { waitUntil: 'networkidle0' });
    await page.waitForSelector('[data-lcs-assign] .lcsa-btn');
    return { page, errors };
  }
  const press = async (page) => { await page.click('.lcsa-btn'); await page.waitForFunction(() => { const p = document.querySelector('.lcsa-panel'); return !p || (!p.hidden && !/^\s*$/.test(p.textContent) && !p.querySelector('.lcsa-muted:only-of-type:not(:has(*))')) || document.querySelector('[data-lcs-assign]').hidden; }, { timeout: 8000 }).catch(() => {}); await new Promise((r) => setTimeout(r, 250)); };
  const stateOf = (page) => page.$$eval('[data-assign-state]', (els) => els.map((e) => e.getAttribute('data-assign-state')));

  try {
    // signed out
    await as('who=anon');
    let k = await open('/en/worksheets?set=g1116');
    const before = (await assignments()).length;
    await press(k.page);
    check('signed out: the sentence about class links', (await stateOf(k.page)).includes('signin'));
    const signIn = await k.page.$eval('.lcsa-panel a.lcsa-go', (a) => a.getAttribute('href')).catch(() => null);
    check('signed out: sign in comes back to this page', signIn === '/en/auth/signin?redirect=' + encodeURIComponent('/__class/assign?lang=en&ref=' + encodeURIComponent('/en/worksheets?set=g1116')), signIn);
    check('signed out: the class-links page is offered', await k.page.$eval('.lcsa-panel', (p) => !!p.querySelector('a[href="/en/class-links"]')));
    check('signed out: nothing assigned', (await assignments()).length === before);
    await k.page.close();

    // a plan that ended (has a class)
    await as('who=free');
    k = await open('/en/worksheets?set=g1116');
    await press(k.page);
    check('plan ended: the lapsed sentence and the plan', (await stateOf(k.page)).includes('lapsed') && !!(await k.page.$('.lcsa-panel a[href="/en/pricing"]')));
    check('plan ended: nothing assigned', (await assignments()).length === before);
    await k.page.close();

    // a teacher with a class: a deck page (the seeded class has Number Lines, Telling Time, the maze)
    await as('who=sub');
    k = await open('/en/decks/number-words-easy-g1210-10/');
    await press(k.page);
    check('with classes: the pick lists the class', (await k.page.$$eval('.lcsa-opt b', (b) => b.map((x) => x.textContent))).join() === 'Class 1B');
    await k.page.click('[data-act="assign"]');
    await k.page.waitForSelector('[data-assign-state="done"],[data-assign-state="existing"]', { timeout: 8000 }).catch(() => {});
    let a = await assignments();
    check('with classes: the page\'s own address is assigned', a.length === before + 1 && a.some((x) => x.content && x.content.slug === 'number-words-easy-g1210-10'), a.map((x) => x.content && (x.content.slug || x.content.code)));
    check('done: "Added to “Class 1B”." and the class link', (await stateOf(k.page)).includes('done') && /^https:\/\/www\.lessoncraftstudio\.com\/c\/[a-z0-9]{10}$/.test(await k.page.$eval('.lcsa-copy input', (i) => i.value).catch(() => '')));
    await k.page.click('[data-act="copy"]');
    check('done: the class link is copied', /\/c\//.test(await k.page.evaluate(() => navigator.clipboard.readText()).catch(() => '')));
    check('done: the way to the classes and the class-links page', !!(await k.page.$('.lcsa-panel a[href="/en/workspace/classes"]')) && !!(await k.page.$('.lcsa-panel a[href="/en/class-links"]')));
    await k.page.keyboard.press('Escape');
    check('Escape closes the panel', await k.page.$eval('.lcsa-panel', (p) => p.hidden));
    check('no script error (deck page)', !k.errors.length, k.errors);
    await k.page.close();

    // the Level Set view's address (?set=): already in the class
    k = await open('/en/worksheets?set=g1116', { width: 360 });
    await press(k.page);
    await k.page.click('[data-act="assign"]');
    await k.page.waitForSelector('[data-assign-state="existing"],[data-assign-state="done"]', { timeout: 8000 }).catch(() => {});
    check('the Level Set view\'s own address: already in the class, said so', (await stateOf(k.page)).includes('existing'));
    const m = await k.page.evaluate(() => ({ sw: document.documentElement.scrollWidth, small: [...document.querySelectorAll('.lcsa-panel button, .lcsa-panel a.lcsa-go, .lcsa-btn, .lcsa-panel input')].filter((e) => e.getBoundingClientRect().height && e.getBoundingClientRect().height < 40).map((e) => e.outerHTML.slice(0, 80)) }));
    check('phone (360 px): no sideways scroll', m.sw <= 360, m.sw);
    check('phone (360 px): every control at least 40 px high', !m.small.length, m.small);
    await k.page.close();

    // a print-only page: the workspace's own refusal
    const n0 = (await assignments()).length;
    k = await open('/en/decks/picture-tracing-k418/', { compact: true });
    await press(k.page);
    await k.page.click('[data-act="assign"]');
    await new Promise((r) => setTimeout(r, 800));
    const err = await k.page.$eval('.lcsa-err', (e) => e.textContent).catch(() => '');
    check('a page with no screen version: refused in the workspace\'s words, nothing assigned', !!err && (await assignments()).length === n0, err);
    await k.page.close();

    // switched off: the button removes itself
    await as('off=1');
    k = await open('/en/worksheets?set=g1116');
    await press(k.page);
    check('switched off: the button removes itself', await k.page.$eval('[data-lcs-assign]', (r) => r.hidden && !r.children.length).catch(() => true));
    await k.page.close();
    await as('off=0');
  } catch (e) { fails++; console.log('FAIL  the robot crashed: ' + (e.stack || e.message)); }
  await S.close();

  // no class yet: a fresh preview, a teacher who never confirmed
  const F = await start({ seed: false });
  try {
    await fetch(F.base + '/__class/as?who=sub&names=0&confirmed=0');
    const k = await (async () => { const page = await browser.newPage(); await page.setViewport({ width: 1366, height: 900 }); const errors = []; page.on('pageerror', (e) => errors.push(e.message));
      await page.goto(F.base + '/__class/assign?lang=de&ref=' + encodeURIComponent('/en/worksheets?set=g1116'), { waitUntil: 'networkidle0' }); return { page, errors }; })();
    await k.page.click('.lcsa-btn');
    await k.page.waitForSelector('[data-assign-state="new"]', { timeout: 8000 }).catch(() => {});
    check('no class yet: the inline form, in German', !!(await k.page.$('[data-assign-state="new"]')) && /Klasse/.test(await k.page.$eval('.lcsa-panel', (p) => p.textContent)));
    await k.page.click('[data-act="make"]');
    check('no class yet: an empty name is refused', !!(await k.page.$eval('.lcsa-err', (e) => e.textContent)));
    await k.page.type('.lcsa-panel input[type=text]', 'Klasse 1b');
    await k.page.type('.lcsa-panel input[type=number]', '12');
    await k.page.click('[data-act="make"]');
    check('no class yet: the one-time confirmation is asked for', /bestätig|Bestätig|zustimm|Zustimm|ankreuz|Häkchen/i.test(await k.page.$eval('.lcsa-err', (e) => e.textContent)) || !!(await k.page.$('.lcsa-tick')));
    await k.page.click('.lcsa-tick input');
    await k.page.click('[data-act="make"]');
    await k.page.waitForSelector('[data-assign-state="done"]', { timeout: 8000 }).catch(() => {});
    const st = await (await fetch(F.base + '/__class/state')).json();
    check('no class yet: a numbers-only class of 12 is made and the Level Set assigned', st.classes.length === 1 && st.classes[0].namesMode === 'numbers' && st.seats.length === 12 && st.assignments.length === 1 && st.assignments[0].kind === 'ladder', { classes: st.classes.length, seats: st.seats.length, a: st.assignments.map((x) => x.kind) });
    check('no class yet: done, with the class link', !!(await k.page.$('[data-assign-state="done"]')));
    check('no script error (new class)', !k.errors.length, k.errors);
    await k.page.close();
  } catch (e) { fails++; console.log('FAIL  the robot crashed: ' + (e.stack || e.message)); }
  await F.close();
  await browser.close();

  if (POISON) { console.log(fails ? `\npoison: the check FAILED ${fails} time(s), as it must` : '\npoison: the check did NOT fail — it proves nothing'); process.exit(fails ? 0 : 1); }
  console.log(fails ? `\n${fails} FAILURE(S)` : '\nassign-widget: no failures');
  process.exit(fails ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
