#!/usr/bin/env node
/**
 * The pictures of the class-links page (frontend/app/[locale]/class-links): REAL screenshots of the real screens, taken
 * on the local class preview (dev-server.js: the real teacher screen, the real children's page, the real button, the
 * real rules, an in-memory database) in each language, with a numbers-only class (no child's name anywhere, as every
 * teacher is at launch) and results played through the rules.
 *
 *   node scripts/class-results/class-links-shots.js                 all 11 languages
 *   node scripts/class-results/class-links-shots.js --locales=en,de
 *
 * Writes out/class-links-looks/<loc>/<shot>.<hash>.webp and frontend/content/class-links/looks.json (src under
 * /teaching-looks/classes/<loc>/, served by nginx once scripts/class-results/upload-class-looks.sh has uploaded them).
 * Seven shots per language, one per step of the page: new (the new-class form), seats (the children's places),
 * assign (the "Assign to my class" button, open), link (the class link and its QR code), child (the children's page),
 * results (the results by child), settings (the delete buttons and the 14-month rule).
 */
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const REPO = path.join(__dirname, '..', '..');
const puppeteer = require(path.join(REPO, 'node_modules', 'puppeteer'));
const sharp = require(path.join(REPO, 'node_modules', 'sharp'));
const { start, DECKS, LADDERS } = require('./dev-server.js');
const ALL = ['en', 'de', 'fr', 'es', 'pt', 'it', 'nl', 'sv', 'da', 'no', 'fi'];
const arg = process.argv.find((a) => a.startsWith('--locales='));
const LOCS = arg ? arg.split('=')[1].split(',').filter((l) => ALL.includes(l)) : ALL;
const OUT = path.join(REPO, 'out', 'class-links-looks');
const LOOKS = path.join(REPO, 'frontend', 'content', 'class-links', 'looks.json');
const DPR = 2;

// the three pages of the class, titled as the site titles them in each language
const TITLES = {
  ladder: { en: 'Number Lines', de: 'Zahlenstrahl', fr: 'Droites numériques', es: 'Rectas numéricas', pt: 'Retas numéricas', it: 'Linee dei numeri', nl: 'Getallenlijnen', sv: 'Tallinjer', da: 'Tallinjer', no: 'Tallinjer', fi: 'Lukusuorat' },
  time: { en: 'Telling Time', de: 'Uhrzeit lesen', fr: 'Lire l’heure', es: 'Leer el reloj', pt: 'Ver as horas', it: 'Leggere l’orologio', nl: 'Klokkijken', sv: 'Klockan', da: 'Klokken', no: 'Klokka', fi: 'Kellonajat' },
  maze: { en: 'Maze Puzzles', de: 'Labyrinthe', fr: 'Labyrinthes', es: 'Laberintos', pt: 'Labirintos', it: 'Labirinti', nl: 'Doolhoven', sv: 'Labyrinter', da: 'Labyrinter', no: 'Labyrinter', fi: 'Labyrintit' },
  words: { en: 'Number Words', de: 'Zahlwörter', fr: 'Les nombres en lettres', es: 'Números en palabras', pt: 'Números por extenso', it: 'I numeri in parole', nl: 'Getallen in woorden', sv: 'Talord', da: 'Talord', no: 'Tallord', fi: 'Lukusanat' },
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function shot(page, sel, opt = {}) {
  await page.evaluate(() => document.fonts && document.fonts.ready);
  await sleep(200);
  const el = await page.$(sel);
  if (!el) throw new Error('not on the screen: ' + sel);
  const box = await el.boundingBox();
  const pad = opt.pad == null ? 0 : opt.pad;
  let height = box.height + pad * 2;
  // untilRow: end the picture just under the n-th row of the card (a whole row, never half of one)
  if (opt.untilRow) { const [rowSel, n] = opt.untilRow; const bottom = await page.evaluate((s, n) => { const r = document.querySelectorAll(s)[n - 1]; return r ? r.getBoundingClientRect().bottom + window.scrollY : null; }, rowSel, n); if (bottom) height = Math.min(height, bottom - box.y + 6); }
  const clip = { x: Math.max(0, box.x - pad), y: Math.max(0, box.y - pad), width: box.width + pad * 2, height };
  return page.screenshot({ clip, captureBeyondViewport: true });
}

async function save(loc, name, png, looks) {
  const webp = await sharp(png).webp({ quality: 84, effort: 6 }).toBuffer();
  const meta = await sharp(webp).metadata();
  const hash = crypto.createHash('sha1').update(webp).digest('hex').slice(0, 10);
  const dir = path.join(OUT, loc);
  fs.mkdirSync(dir, { recursive: true });
  for (const f of fs.readdirSync(dir)) if (f.startsWith(name + '.') && f.endsWith('.webp')) fs.unlinkSync(path.join(dir, f));
  const file = name + '.' + hash + '.webp';
  fs.writeFileSync(path.join(dir, file), webp);
  (looks[loc] = looks[loc] || {})[name] = { src: '/teaching-looks/classes/' + loc + '/' + file, width: Math.round(meta.width / DPR), height: Math.round(meta.height / DPR) };
  console.log('  ' + loc + ' ' + name + ' ' + Math.round(meta.width / DPR) + '×' + Math.round(meta.height / DPR) + ' ' + Math.round(webp.length / 1024) + ' KB');
}

(async () => {
  const prior = fs.existsSync(LOOKS) ? JSON.parse(fs.readFileSync(LOOKS, 'utf8')) : { looks: {} };
  const looks = prior.looks || {};
  const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox'] });
  for (const loc of LOCS) {
    const T = JSON.parse(fs.readFileSync(path.join(REPO, 'frontend', 'messages', 'classes', loc + '.json'), 'utf8'));
    DECKS['en/telling-time-easy-g1148-2'].title = TITLES.time[loc];
    DECKS['en/maze-puzzles-easy-g1420-2'].title = TITLES.maze[loc];
    DECKS['en/number-words-easy-g1210-10'].title = TITLES.words[loc];
    LADDERS['en/g1116'].title = TITLES.ladder[loc];
    const S = await start({ seed: false });
    const { base, db, store } = S;
    await fetch(base + '/__class/as?who=sub&names=0&confirmed=1');
    const page = await browser.newPage();
    await page.setViewport({ width: 820, height: 900, deviceScaleFactor: DPR });
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));

    // 1 · the new-class form, filled in
    await page.goto(base + '/teacher?lang=' + loc, { waitUntil: 'networkidle0' });
    await page.waitForSelector('[data-act="new"]');
    await page.click('[data-act="new"]');
    await page.waitForSelector('[data-form="new"]');
    await page.type('#lcsc-name', T.formNamePlaceholder);
    const count = await page.$('[data-form="new"] input[type=number]');
    await count.click({ clickCount: 3 }); await count.type('10');
    await page.evaluate(() => document.activeElement && document.activeElement.blur());
    await save(loc, 'new', await shot(page, '[data-form="new"]'), looks);

    // 2 · the children's places (the class is made; the screen opens on its work, the children are one tab away)
    await page.click('[data-form="new"] button[type=submit]');
    await page.waitForSelector('[data-tab-button="children"]');
    await page.click('[data-tab-button="children"]');
    await page.waitForSelector('[data-tab="children"] .c-seatrow');
    await save(loc, 'seats', await shot(page, '[data-tab="children"] .c-card', { untilRow: ['[data-tab="children"] .c-seatrow', 5] }), looks);

    // the class's work, as the button adds it, and results played through the rules
    const sub = { userId: S.teacher, usable: true, names: false };
    const id = (await store.listClasses(db, sub)).body.items[0].id;
    const code = (await store.listClasses(db, sub)).body.items[0].code;
    const now = () => new Date();
    const add = async (link) => (await store.addAssignment(db, sub, id, { link }, now())).body.id;
    const set = await add('/en/worksheets?set=g1116');
    const time = await add('/en/decks/telling-time-easy-g1148-2/');
    const maze = await add('/en/decks/maze-puzzles-easy-g1420-2/');
    const seats = (await store.getClass(db, sub, id)).body.seats;
    const A = 'abcdefghijkmnpqrstuvwxyz23456789';
    const newToken = () => { let t = ''; for (let i = 0; i < 20; i++) t += A[Math.floor(Math.random() * A.length)]; return t; };
    const play = async (seat, assignment, marks) => {
      const st = await store.startAttempt(db, { code, seatId: seat.id, assignmentId: assignment }, newToken, now());
      if (st.body && st.body.url) await store.report(db, Object.assign({ token: st.body.url.split('#lcs=')[1] }, marks), newToken, now());
    };
    const L = [[5, 5, 6, 6], [6, 6, 5, 5], [2, 6, 5, 6], [5, 5, 4, 6], [4, 6], [5, 5, 2, 6], [6, 6, 6, 6], [3, 6, 5, 6]];
    for (let i = 0; i < L.length; i++) { const p = L[i]; await play(seats[i], set, { right: p[0], total: p[1] }); if (p.length > 2) await play(seats[i], set, { right: p[2], total: p[3] }); }
    const TIME = [6, 4, 3, 6, 5, 2, 6, null, 5];
    for (let i = 0; i < TIME.length; i++) if (TIME[i] != null) await play(seats[i], time, { right: TIME[i], total: 6 });
    for (const i of [0, 1, 2, 4, 6, 7]) await play(seats[i], maze, { finished: true });

    // 3 · the button, open on a page, the class to pick
    const b = await browser.newPage();
    await b.setViewport({ width: 1000, height: 900, deviceScaleFactor: DPR });
    b.on('pageerror', (e) => errors.push(e.message));
    await b.goto(base + '/__class/assign?lang=' + loc + '&ref=' + encodeURIComponent('/en/decks/number-words-easy-g1210-10/'), { waitUntil: 'networkidle0' });
    await b.click('.lcsa-btn');
    await b.waitForSelector('[data-act="assign"]');
    await b.evaluate(() => { document.activeElement && document.activeElement.blur(); const r = document.querySelector('[data-lcs-assign]'); r.style.padding = '2px'; r.style.width = 'fit-content'; });
    await save(loc, 'assign', await shot(b, '[data-lcs-assign]', { pad: 2 }), looks);
    await b.close();

    // 4 · the class link and its QR code; 7 · the settings (same tab)
    await page.goto(base + '/teacher?lang=' + loc, { waitUntil: 'networkidle0' });
    await page.waitForSelector('[data-class] button');
    await page.evaluate(() => { const el = document.querySelector('[data-class] button, [data-class] a, [data-act="open"]'); if (el) el.click(); });
    await page.waitForSelector('[data-tab-button="link"]');
    await page.click('[data-tab-button="link"]');
    await page.waitForSelector('[data-link] img.c-qr');
    await page.waitForFunction(() => { const i = document.querySelector('[data-link] img.c-qr'); return i && i.complete && i.naturalWidth > 0; }, { timeout: 8000 }).catch(() => {});
    // the address as the teacher's screen writes it on the site (here the preview's own address would show)
    await page.evaluate(() => { const b = document.querySelector('[data-class-link]'); b.textContent = b.textContent.replace(location.origin, 'https://www.lessoncraftstudio.com'); });
    await save(loc, 'link', await shot(page, '[data-link]'), looks);
    // the delete buttons and the 14-month rule; the three document links sit on the page itself (they are listed under step 7)
    await page.evaluate(() => { const d = document.querySelector('[data-class-docs]'); if (d) d.style.display = 'none'; });
    await save(loc, 'settings', await shot(page, '[data-settings]'), looks);

    // 6 · the results by child
    await page.click('[data-tab-button="results"]');
    await page.waitForSelector('[data-results]');
    await save(loc, 'results', await shot(page, '[data-tab="results"] .c-card', { untilRow: ['[data-tab="results"] .c-card tbody tr', 7] }), looks);

    // 5 · the children's page: a tablet, the class's own pictures
    const c = await browser.newPage();
    await c.setViewport({ width: 900, height: 520, deviceScaleFactor: DPR });
    c.on('pageerror', (e) => errors.push(e.message));
    await c.goto(base + '/c/' + code, { waitUntil: 'networkidle0' });
    await sleep(800);
    await c.evaluate(() => document.fonts && document.fonts.ready);
    await save(loc, 'child', await c.screenshot({ clip: { x: 0, y: 0, width: 900, height: 488 } }), looks);
    await c.close();

    await page.close();
    await S.close();
    if (errors.length) { console.log('FAIL  ' + loc + ': script errors ' + JSON.stringify(errors).slice(0, 400)); process.exitCode = 1; }
  }
  await browser.close();
  const out = { $comment: 'GENERATED by scripts/class-results/class-links-shots.js — real screenshots of the class screens per language, served from /teaching-looks/classes/<loc>/ (upload: scripts/class-results/upload-class-looks.sh). Do not edit by hand.', looks: {} };
  for (const l of ALL) if (looks[l]) out.looks[l] = looks[l];
  fs.writeFileSync(LOOKS, JSON.stringify(out, null, 2) + '\n');
  console.log('looks → ' + path.relative(REPO, LOOKS) + ' (' + Object.keys(out.looks).join(' ') + ')');
})().catch((e) => { console.error(e); process.exit(1); });
