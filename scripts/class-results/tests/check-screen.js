#!/usr/bin/env node
/**
 * (Stage F, T3, 2026-12-13) A CHECK ON SCREEN through a class link, played by a robot on the local class preview
 * (dev-server.js): the real check page (lib/class-results/check-page.ts), the real rules, an in-memory database and the
 * screen form of a published unit check (tests/fixtures/check-screens: en, "Addition and Subtraction Within 10", form A
 * and B, as build-checks.js --screen writes them).
 *
 *   node scripts/class-results/tests/check-screen.js [--poison] [--shots]
 *
 * A child (412 px wide) taps their picture, taps Check A and answers it by taps on the boxes and the keys at the foot of
 * the screen: every card right except TWO (part 1, card 1 and the one card of part 3). What is checked:
 *   - how the page is served (noindex, no-store, no referrer, nothing from another site) and that the form the page
 *     receives carries no answer (not in its reply, not in its markup);
 *   - one part at a time with the worksheet's instruction, every card inside the screen, no sideways scroll, keys a
 *     child can hit; no score, no mark of right or wrong, no timer anywhere on the child's screen; a calm "All done!";
 *   - the class page then shows the check as done and does not hand it out again;
 *   - the teacher's sheet "By check": per child the points per part (1/2 and 0/1 marked to look at again, the rest full),
 *     the total 9/11, Form A and Form B side by side for a child who took both, the lesson of each part and the check's
 *     own "what next" (teach again, easier page, practice on screen) for the parts below the guidance;
 *   - with the switch off nothing of it is reachable.
 * --poison: the form reply is served WITH its answers — the leak check must fail.
 * --shots: renders of the child's screen and the sheet at 360 and 1366 px (out/class-results/_tests/check-*.png).
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..', '..');
const puppeteer = require(path.join(REPO, 'node_modules', 'puppeteer'));
const { start } = require('../dev-server.js');
const POISON = process.argv.includes('--poison'), SHOTS_ON = process.argv.includes('--shots');
const SHOTS = path.join(REPO, 'out', 'class-results', '_tests');
const CHECK = 'g1-add-subtract-within-10';
const FIX = (f) => JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', 'check-screens', 'en', CHECK, f + '.json'), 'utf8'));
const EN = JSON.parse(fs.readFileSync(path.join(REPO, 'frontend', 'messages', 'classes', 'en.json'), 'utf8'));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let fails = 0;
const failed = [];
const check = (name, ok, extra) => { if (!ok) { fails++; failed.push(name); } console.log((ok ? 'ok    ' : 'FAIL  ') + name + (ok || extra === undefined ? '' : ' — ' + JSON.stringify(extra).slice(0, 600))); };

(async () => {
  fs.mkdirSync(SHOTS, { recursive: true });
  const S = await start({});
  const { base, db, store, teacher, state } = S;
  const sub = { userId: teacher, usable: true, names: true };
  const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox'] });
  const now = () => new Date();
  const draw = (n) => () => { let x = ''; for (let i = 0; i < n; i++) x += store.CODE_ALPHABET[Math.floor(Math.random() * store.CODE_ALPHABET.length)]; return x; };
  const tok = draw(20);
  try {
    // ── a class with four children and both forms of the check ──
    const made = await store.createClass(db, sub, { name: 'Class 1B', namesMode: 'names', locale: 'en', names: 'Max\nAna\nTom\nLena' }, draw(10));
    const cid = made.body.id, code = made.body.code;
    const add = async (form) => store.addAssignment(db, sub, cid, { link: 'https://www.lessoncraftstudio.com/en/assessments?check=' + CHECK + '&form=' + form }, now());
    const a1 = await add('a'), b1 = await add('b'), a2 = await add('a');
    check('a check form is assigned by its link; the same form twice is the one assignment; A and B are two', a1.status === 201 && a1.body.kind === 'check' && b1.status === 201 && a2.status === 200 && a2.body.existing === true && a2.body.id === a1.body.id, [a1, b1, a2]);
    const missing = await store.addAssignment(db, sub, cid, { link: '/en/assessments?check=no-such-check&form=a' }, now());
    check('a check that does not exist is refused (404 link_not_found)', missing.status === 404 && missing.body.error === 'link_not_found', missing);
    const A = a1.body.id, B = b1.body.id;
    const seats = (await store.getClass(db, sub, cid)).body.seats;
    const seatOf = (n) => seats.find((s) => s.displayName === n);

    // ── how the page is served ──
    const res = await fetch(base + '/c/check/en/' + CHECK + '/a');
    const html = await res.text();
    check('the check page: 200, noindex + nofollow, no-store, Referrer-Policy no-referrer, lang="en"', res.status === 200 && /noindex/.test(res.headers.get('x-robots-tag') || '') && res.headers.get('cache-control') === 'no-store' && res.headers.get('referrer-policy') === 'no-referrer' && /<html lang="en">/.test(html), [...res.headers]);
    check('the page itself names no other site and holds no answer', !/https?:\/\/(?!www\.w3\.org)/.test(html.replace(/"https:\/\/www\.lessoncraftstudio\.com[^"]*"/g, '')) && !/data-lcs-answer="[^"]/.test(html));

    // ── the child: picture, the check, every part ──
    const page = await browser.newPage();
    await page.setViewport({ width: 412, height: 915, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
    const seen = { other: [], errors: [], forms: [] };
    page.on('pageerror', (e) => seen.errors.push(e.message));
    page.on('request', (r) => { const x = r.url(); if (!x.startsWith(base) && !x.startsWith('data:')) seen.other.push(x.slice(0, 80)); });
    page.on('response', async (r) => { if (r.url().endsWith('/api/class/check') && r.request().method() === 'POST') { try { seen.forms.push(await r.text()); } catch (e) { /* gone */ } } });
    if (POISON) {
      await page.setRequestInterception(true);
      page.on('request', async (r) => {
        if (r.url().endsWith('/api/class/check') && !(r.postData() || '').includes('"step"')) {
          const rr = await fetch(r.url(), { method: 'POST', headers: { 'content-type': 'application/json' }, body: r.postData() });
          const j = await rr.json();
          if (j.sections) j.sections.forEach((s, i) => { s.answers = FIX('a').sections.filter((x) => !x.paper)[i].answers; });
          return r.respond({ status: 200, contentType: 'application/json', body: JSON.stringify(j) });
        }
        r.continue();
      });
    }
    await page.goto(base + '/c/' + code, { waitUntil: 'networkidle0' });
    await page.evaluate(() => [...document.querySelectorAll('.c-seat')].find((b) => b.getAttribute('aria-label') === 'Max').click());
    await page.waitForSelector('.c-work');
    const works = await page.evaluate(() => [...document.querySelectorAll('.c-work .c-ttl')].map((x) => x.textContent));
    check('the child\'s list names both forms of the check', works.length === 2 && /Check A$/.test(works[0]) && /Check B$/.test(works[1]), works);
    await Promise.all([page.waitForNavigation({ waitUntil: 'networkidle0' }), page.evaluate(() => document.querySelectorAll('.c-work')[0].click())]);
    await page.waitForSelector('.k-card');
    check('the check opens under /c/check/ with its token after #lcs=', /\/c\/check\/en\/g1-add-subtract-within-10\/a#lcs=[a-z2-9]{20}$/.test(page.url()), page.url());

    const form = FIX('a');
    const screenParts = form.sections.filter((s) => !s.paper);
    const reply = seen.forms[0] || '';
    check('the form the page receives carries no answer (no "answers", no filled data-lcs-answer, no data-lcs-correct)', reply.length > 1000 && !/"answers"/.test(reply) && !/data-lcs-answer=\\"[^\\]/.test(reply) && !/data-lcs-correct/.test(reply), reply.slice(0, 200));

    const WRONG = [[0, 0], [2, 0]];     // part 1 card 1, part 3 card 1
    const parts = [];
    for (let pi = 0; pi < screenParts.length; pi++) {
      const sp = screenParts[pi];
      await page.waitForSelector('.k-card');
      await sleep(250);
      const look = await page.evaluate(() => {
        const cards = [...document.querySelectorAll('.k-card')].map((c) => { const r = c.getBoundingClientRect(); return { l: Math.round(r.left), r: Math.round(r.right), w: Math.round(r.width) }; });
        const boxes = [...document.querySelectorAll('.k-card > div')].flatMap((h) => [...h.shadowRoot.querySelectorAll('.sc-w, .sc-o')].map((b) => { const r = b.getBoundingClientRect(); return { w: Math.round(r.width), h: Math.round(r.height) }; }));
        const imgs = [...document.querySelectorAll('.k-card > div')].flatMap((h) => [...h.shadowRoot.querySelectorAll('img')].map((i) => i.complete && i.naturalWidth > 0));
        return { instr: document.querySelector('.k-instr').textContent, dots: document.querySelectorAll('.k-dots li').length, on: [...document.querySelectorAll('.k-dots li')].findIndex((d) => d.classList.contains('k-on')), cards, boxes, imgs, scroll: document.documentElement.scrollWidth, text: document.body.innerText };
      });
      parts.push(look);
      check('part ' + (pi + 1) + ': its instruction, its ' + sp.cards.length + ' card(s) inside the screen, its pictures loaded, boxes big enough to tap', look.instr.endsWith(sp.instruction) && look.on === pi && look.dots === screenParts.length && look.cards.length === sp.cards.length && look.cards.every((c) => c.l >= 0 && c.r <= 412) && look.scroll <= 412 && look.imgs.every(Boolean) && look.boxes.length > 0 && look.boxes.every((b) => b.w >= 24 && b.h >= 24), look);
      // answer every box by taps: the right answer, or a wrong one where the plan says so
      for (let ci = 0; ci < sp.cards.length; ci++) {
        const wrong = WRONG.some(([p, c]) => p === pi && c === ci);
        for (let bi = 0; bi < sp.answers[ci].length; bi++) {
          const b = sp.answers[ci][bi];
          if (b.k !== 'w') throw new Error('this check has write boxes only');
          const value = wrong && bi === 0 ? String((Number(b.a) + 1) % 10) : b.a;
          await page.evaluate((c, k) => { const host = document.querySelectorAll('.k-card > div')[c]; host.shadowRoot.querySelectorAll('.sc-w')[k].click(); }, ci, bi);
          await page.waitForSelector('#k-pad:not([hidden])');
          for (const ch of value) await page.evaluate((x) => [...document.querySelectorAll('#k-pad .k-key')].find((k) => k.textContent === x).click(), ch);
        }
      }
      if (pi === 0) {
        const pad = await page.evaluate(() => { const keys = [...document.querySelectorAll('#k-pad .k-key')].map((k) => { const r = k.getBoundingClientRect(); return { t: k.textContent, w: Math.round(r.width), h: Math.round(r.height), r: Math.round(r.right) }; }); const shown = document.querySelector('.k-card > div').shadowRoot.querySelector('.sc-w').textContent; return { keys, shown }; });
        check('the keys: digits 0-9, erase and OK, each at least 44 px tall and inside the screen; the box shows what was typed', pad.keys.filter((k) => /^\d$/.test(k.t)).length === 10 && pad.keys.every((k) => k.h >= 44 && k.r <= 412) && pad.shown === String((Number(sp.answers[0][0].a) + 1) % 10), pad);
        if (SHOTS_ON) await page.screenshot({ path: path.join(SHOTS, 'check-child-412-keys.png') });
      }
      await page.evaluate(() => document.querySelector('.k-go').click());
    }
    await page.waitForSelector('.k-cardmsg h1');
    await sleep(300);
    const end = await page.evaluate(() => ({ title: document.querySelector('.k-cardmsg h1').textContent, body: document.querySelector('.k-cardmsg p').textContent, btn: document.querySelector('.k-cardmsg button').textContent }));
    check('a calm end: "All done!", a thank-you, the way back to the class', end.title === 'All done!' && /teacher will look/.test(end.body) && end.btn === 'Back to my class', end);
    const childText = parts.map((p) => p.text).join(' ') + ' ' + end.title + ' ' + end.body;
    check('nothing on the child\'s screen gives a score, a mark, a streak or a timer', !/\b\d+\s*(\/|of|von|av)\s*\d+\b|score|points?|correct|wrong|right!|streak|seconds|timer|%/i.test(childText), childText.slice(0, 300));
    check('the page talked to this site only, without an error', seen.other.length === 0 && seen.errors.length === 0, seen);

    // ── stored: per card, and the class page closes the check ──
    const att = [...db.attempts.values()].find((x) => x.assignmentId === A);
    const total = screenParts.reduce((k, s) => k + s.answers.length, 0);
    check('stored: one item per card, the two planted cards wrong, ' + (total - 2) + ' of ' + total, !!att && att.total === total && att.right === total - 2 && att.items[0] === 0 && att.items.filter((x) => x === 0).length === 2, att);
    await Promise.all([page.waitForNavigation({ waitUntil: 'networkidle0' }), page.evaluate(() => document.querySelector('.k-cardmsg button').click())]);
    await page.waitForSelector('.c-work');
    const after = await page.evaluate(() => [...document.querySelectorAll('.c-work')].map((b) => b.querySelector('.c-st').getAttribute('data-state')));
    check('back on the class page: Check A shows done', after[0] === 'done', after);
    const again = await store.startAttempt(db, { code, seatId: seatOf('Max').id, assignmentId: A }, tok, now());
    check('a check is taken once: it is not handed out again', again.status === 200 && again.body.done === 'taken', again);

    // ── more children through the rules: Ana all right on A; Max B with only part 3 wrong; Tom started A, not finished ──
    const takeVia = async (name, aid, f, wrongParts) => {
      const st = await store.startAttempt(db, { code, seatId: seatOf(name).id, assignmentId: aid }, tok, now());
      const t0 = st.body.url.split('#lcs=')[1];
      const responses = f.sections.filter((s) => !s.paper).map((s, pi) => s.answers.map((boxes) => boxes.map((b) => (wrongParts.includes(pi) ? '0' + b.a : b.a))));
      return store.report(db, { token: t0, responses }, () => 'x', now());
    };
    await takeVia('Ana', A, FIX('a'), []);
    await takeVia('Max', B, FIX('b'), [2]);
    await store.startAttempt(db, { code, seatId: seatOf('Tom').id, assignmentId: A }, tok, now());

    // ── the teacher's sheet ──
    const tp = await browser.newPage();
    await tp.setViewport({ width: 1366, height: 900, deviceScaleFactor: 1 });
    const terr = [];
    tp.on('pageerror', (e) => terr.push(e.message));
    await tp.goto(base + '/teacher', { waitUntil: 'networkidle0' });
    await tp.waitForSelector('[data-class]');
    await tp.evaluate(() => document.querySelector('[data-class] button').click());
    await tp.waitForSelector('[data-results] [data-mode=check]');
    const chip = await tp.evaluate(() => { const r = [...document.querySelectorAll('tr[data-seat]')][0]; return [...r.querySelectorAll('td')].map((x) => x.textContent); });
    check('the table by child: Max\'s Check A cell shows 9/11; the kind is "' + EN.kindCheck + '"', chip.some((x) => x === '9/11') && (await tp.evaluate(() => document.querySelector('thead').textContent)).includes(EN.kindCheck), chip);
    await tp.click('[data-mode=check]');
    await tp.waitForSelector('[data-by-check]');
    await sleep(300);
    const sheet = await tp.evaluate(() => {
      const row = (n) => { const r = [...document.querySelectorAll('[data-by-check] tr[data-seat]')].find((x) => x.textContent.includes(n)); return r ? [...r.querySelectorAll('td[data-cell]')].map((td) => ({ cell: td.getAttribute('data-cell'), chips: [...td.querySelectorAll('.c-chip, .c-ab')].map((c) => c.textContent + (c.getAttribute('data-look') ? '!' : '')) })) : null; };
      const heads = [...document.querySelectorAll('[data-by-check] thead th')].map((th) => th.textContent);
      const next = [...document.querySelectorAll('[data-next-part]')].map((d) => ({ part: d.getAttribute('data-next-part'), text: d.textContent, links: [...d.querySelectorAll('a')].map((a) => ({ kind: a.getAttribute('data-next'), href: a.getAttribute('href') })) }));
      return { max: row('Max'), ana: row('Ana'), tom: row('Tom'), lena: row('Lena'), heads, next, guide: (document.querySelector('[data-check-next] p') || {}).textContent };
    });
    const cellOf = (r, part) => (r || []).find((x) => x.cell === String(part));
    check('By check: a column per part with its lesson, then the total', sheet.heads.length === 1 + form.sections.length + 1 && /^Part 1Lesson \d+: /.test(sheet.heads[1]), sheet.heads);
    check('Max: Form A and Form B side by side — part 1 A 1/2 (look again) and B 2/2; part 3 A 0/1 and B 0/1 (both to look again); totals A 9/11 · B 10/11',
      JSON.stringify(cellOf(sheet.max, 1).chips) === JSON.stringify(['A 1/2!', 'B 2/2']) && JSON.stringify(cellOf(sheet.max, 3).chips) === JSON.stringify(['A 0/1!', 'B 0/1!']) && JSON.stringify(cellOf(sheet.max, 2).chips) === JSON.stringify(['A 1/1', 'B 1/1']) && JSON.stringify(cellOf(sheet.max, 'total').chips) === JSON.stringify(['A 9/11', 'B 10/11']), sheet.max);
    check('Ana: all of Form A right, Form B not taken; Tom: started, nothing reported; Lena: nothing yet', cellOf(sheet.ana, 1).chips[0] === 'A 2/2' && cellOf(sheet.ana, 'total').chips.join() === 'A 11/11,B –' && cellOf(sheet.tom, 'total').chips.length === 0 && cellOf(sheet.lena, 1).chips.length === 0, [sheet.ana, sheet.tom, sheet.lena]);
    const p3 = sheet.next.find((n) => n.part === '3');
    check('what to do next: only part 3 (part 1 is full on Max\'s latest form), naming Max, with the lesson to teach again, an easier or the same page, and screen practice when the lesson has one',
      sheet.next.length === 1 && !!p3 && p3.text.includes('Max') && !p3.text.includes('Ana') && p3.links[0].kind === 'lesson' && /^\/en\/units\/[a-z0-9-]+#lesson-\d+$/.test(p3.links[0].href) && p3.links.some((l) => l.kind === 'easier' && /^\/en\/(worksheets|decks)\//.test(l.href)) && sheet.guide === EN.checkGuide, sheet.next);
    // the child's own lines: open Max in the table by child
    await tp.click('[data-mode=child]'); await sleep(200);
    await tp.evaluate(() => [...document.querySelectorAll('td.c-who button')].find((b) => b.textContent.includes('Max')).click()); await sleep(300);
    const det = await tp.evaluate(() => { const d = document.querySelector('[data-check-detail]'); return d ? { text: d.textContent, parts: d.querySelectorAll('li[data-part]').length, links: [...d.querySelectorAll('a[data-next]')].map((a) => a.getAttribute('data-next')) } : null; });
    check('a child\'s detail: every part with its lesson and points, Form B beside Form A, and the next steps for the parts below', !!det && det.parts === form.sections.length && /A 1\/2B 2\/2/.test(det.text) && det.links.includes('lesson') && det.links.includes('easier'), det);
    check('the teacher screen ran without an error', terr.length === 0, terr);
    if (SHOTS_ON) {
      await tp.click('[data-mode=check]'); await sleep(300);
      await tp.screenshot({ path: path.join(SHOTS, 'check-sheet-en-1366.png'), fullPage: true });
      await tp.setViewport({ width: 360, height: 800, deviceScaleFactor: 1 }); await sleep(300);
      await tp.screenshot({ path: path.join(SHOTS, 'check-sheet-en-360.png'), fullPage: true });
    }

    // ── a form that changed since it was assigned (a republished screen form) is refused, the child's answers untouched ──
    const C = db.assignments.get(B);
    const keep = JSON.stringify(C.content.layout);
    C.content.layout.parts[0].n += 1;
    const lenaTok = tok();
    const st2 = await store.startAttempt(db, { code, seatId: seatOf('Lena').id, assignmentId: B }, () => lenaTok, now());
    const f2 = await store.checkForm(db, { token: lenaTok });
    check('a form whose parts changed since it was assigned answers 409 (the child is told the check is not open)', st2.status === 200 && f2.status === 409, f2);
    C.content.layout = JSON.parse(keep);

    // ── the switch ──
    state.off = true;
    const offPage = await fetch(base + '/c/check/en/' + CHECK + '/a'), offApi = await fetch(base + '/api/class/check', { method: 'POST', body: '{}' });
    check('switch off: the check page and its API answer 404', offPage.status === 404 && offApi.status === 404, [offPage.status, offApi.status]);
    state.off = false;
  } catch (e) {
    fails++; console.log('FAIL  the robot stopped: ' + (e && e.stack ? e.stack.split('\n').slice(0, 3).join(' | ') : e));
  } finally {
    await browser.close();
    await S.close();
  }
  if (POISON) {
    // the planted leak must be what fails (a crash or another failure proves nothing about the leak check)
    const caught = failed.some((n) => /^the form the page receives carries no answer/.test(n));
    console.log(caught ? `\npoison: the leak check FAILED, as it must` : '\npoison: the leak check did NOT fail — it proves nothing');
    process.exit(caught ? 0 : 1);
  }
  console.log(fails ? `\n${fails} FAILURE(S)` : '\ncheck-screen: no failures');
  process.exit(fails ? 1 : 0);
})();
