#!/usr/bin/env node
/**
 * Twelve activities that judge a child's tries THEMSELVES, played for real through a class link (Part 9 release 2,
 * PART-9-DESIGN §11), by a robot on the local class preview (dev-server.js: the real children's page, the real rules
 * over an in-memory database, the REAL class mode over the local working copies in "mini tools/"):
 *
 *   node scripts/class-results/tests/activity-tries-robot.js [--poison] [--only=<tool>,…]
 *
 * Each activity follows the contract since the retrofit of 2026-12-13: it says every try it judges
 * (api.track('task:try', { ok })), right or wrong, before it presses the shell's Check. The robot plays seven tasks at
 * 412 px with real taps (the browser marks each click as trusted) and gets the SECOND task wrong first (one wrong
 * try, then the right one): the sitting must arrive as 6 of 7 with the marks 1 0 1 1 1 1 1. The two activities with a
 * peek that shows the answer also peek in the FOURTH task before any try and then answer right: 5 of 7 with the marks
 * 1 0 1 0 1 1 1 (a task whose answer the child saw is not right at the first try). The twelve cover the retrofit's
 * five shapes: the _tries hook over the activity's own miss counter (skewer-plate, dough-press, merge-drops,
 * bond-basket, time-frames), over another counter (music-box: st.wrong, reset by each right punch), the
 * _resolve/_nudge activities whose Check the child presses (plural, clock-elapsed, wordclass, fraction-equiv), the
 * star path (constellation) and the letter round (letterbox).
 *
 * --poison: every task:try is dropped on its way to the class mode (the activities as they were before the
 * contract). A sitting then arrives as "finished" with no number (the activity presses the Check itself) or, worse,
 * as an invented 7 of 7 (the _resolve activities, whose Check the child presses once the task is solved: the wrong
 * try is never heard), so the run must FAIL.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..', '..');
const puppeteer = require(path.join(REPO, 'node_modules', 'puppeteer'));
const { start } = require('../dev-server.js');
const POISON = process.argv.includes('--poison');
const ONLY = ((process.argv.find((a) => a.startsWith('--only=')) || '').slice(7)).split(',').filter(Boolean);
const MT = path.join(REPO, 'mini tools');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let fails = 0;
const check = (name, ok, extra) => { if (!ok) fails++; console.log((ok ? 'ok    ' : 'FAIL  ') + name + (ok || extra === undefined ? '' : ' — ' + JSON.stringify(extra).slice(0, 600))); };

/** the activity row of a tool (its English address is what a teacher pastes) */
function rowOf(tool) {
  for (const f of fs.readdirSync(MT).filter((x) => /-activities\.json$/.test(x))) {
    const rows = JSON.parse(fs.readFileSync(path.join(MT, f), 'utf8'));
    const r = (Array.isArray(rows) ? rows : rows.activities || []).find((x) => x.tool === tool);
    if (r) return r;
  }
  throw new Error('no manifest row for ' + tool);
}

/* Each spec: the activity's global; prep (speed knobs only); plan(): the taps of the right answer from where the task
   stands now (re-asked after each round of taps; [] = nothing left but the shell's Check, which the child presses);
   wrong(): the taps of one wrong try; peek(): a peek that shows the answer (the two that have one). In-page code. */
const SPECS = [
  { tool: 'skewer-plate-activity', g: 'SkewerPlateActivity', prep: 'a.FAST = true; a.OK_MS = 150;',
    plan: `var s = a.st, C = window.SkewerPlateCore, out = [], k, n, h, t; if (s.mode !== 'count') return null;
      n = C.skewers(s); h = String(C.holds(s)); t = String(s.r * s.c);
      var put = function (key, cur, want) { if (cur === want) return; out.push('[data-k="' + key + '"]'); for (var j = 0; j < cur.length; j++) out.push('[data-k="key-del"]'); want.split('').forEach(function (d) { out.push('[data-k="key-' + d + '"]'); }); };
      for (k = 0; k < n; k++) if (!C.isLifted(s, k)) out.push('[data-k="skew-' + k + '"]');
      for (k = 0; k < n; k++) put('box-' + k, String(s.boxes[k] || ''), h);
      put('total', String(s.totalBox || ''), t);
      out.push('[data-k="check"]'); return out;`,
    wrong: `var s = a.st, C = window.SkewerPlateCore, out = [], k, n = C.skewers(s), h = String(C.holds(s));
      for (k = 0; k < n; k++) out.push('[data-k="skew-' + k + '"]');
      for (k = 0; k < n; k++) { out.push('[data-k="box-' + k + '"]'); h.split('').forEach(function (d) { out.push('[data-k="key-' + d + '"]'); }); }
      out.push('[data-k="total"]'); String(s.r + s.c).split('').forEach(function (d) { out.push('[data-k="key-' + d + '"]'); }); out.push('[data-k="check"]'); return out;` },
  { tool: 'dough-press-activity', g: 'DoughPressActivity', prep: 'a.FAST = true; a.OK_MS = 150;',
    plan: `var s = a.st, C = window.DoughPressCore, i; if (s.board === 'fair') return null;
      for (i = 0; i < s.tiles.length; i++) if (C.tileRight(s, i)) return s.sel === i ? ['[data-k="check"]'] : ['[data-k="tile-' + i + '"]', '[data-k="check"]'];
      return null;`,
    wrong: `var s = a.st, C = window.DoughPressCore, i; for (i = 0; i < s.tiles.length; i++) if (!C.tileRight(s, i)) return ['[data-k="tile-' + i + '"]', '[data-k="check"]']; return null;` },
  { tool: 'merge-drops-activity', g: 'MergeDropsActivity', prep: 'a.FAST = true; a.OK_MS = 150;',
    plan: `var s = a.st, out = [], k; for (k = 0; k < (s.typed || '').length; k++) out.push('[data-k="key-del"]');
      String(s.r.total).split('').forEach(function (d) { out.push('[data-k="key-' + d + '"]'); }); out.push('[data-k="key-ok"]'); return out;`,
    wrong: `var s = a.st, out = []; String(s.r.total + 1).split('').forEach(function (d) { out.push('[data-k="key-' + d + '"]'); }); out.push('[data-k="key-ok"]'); return out;` },
  { tool: 'bond-basket-activity', g: 'BondBasketActivity', prep: 'a.FAST = true; a.OK_MS = 150;', peekTask: 3,
    plan: `var s = a.st, r = s.r, out = [], k;
      var other = function () { var b = Array.prototype.slice.call(document.querySelectorAll('[data-k^="bowl-"]')).filter(function (x) { return !x.disabled && x.getAttribute('data-side') !== s.poured; })[0]; return b ? '[data-k="' + b.getAttribute('data-k') + '"]' : null; };
      if (r.face !== 'whole' && !s.poured) return ['[data-k="bowl-L"]'];
      if ((r.face !== 'whole' && s.left > 0) || (r.face === 'whole' && s.under + s.posted < r.whole)) { var o = other(); return o ? [o] : null; }
      for (k = 0; k < (s.typed || '').length; k++) out.push('[data-k="key-del"]');
      String(r.answer).split('').forEach(function (d) { out.push('[data-k="key-' + d + '"]'); }); out.push('[data-k="key-ok"]'); return out;`,
    wrong: 'WRONG_AFTER_PLAN', wrongAnswer: `return String(a.st.r.answer + 1);`,
    peek: 'basket' },
  { tool: 'time-frames-activity', g: 'TimeFramesActivity', prep: 'a.FAST = true; a.OK_MS = 150;', peekTask: 3,
    plan: `var s = a.st, rd = s.rd; if (rd.kind !== 'pick') return null;
      return s.gap === rd.right ? ['[data-k="check"]'] : ['[data-k="card-' + rd.right + '"]', '[data-k="check"]'];`,
    wrong: `var s = a.st, rd = s.rd, w = rd.cards.map(function (c) { return c.tense; }).filter(function (t) { return t !== rd.right; })[0];
      return ['[data-k="card-' + w + '"]', '[data-k="check"]'];`,
    peek: 'develop' },
  { tool: 'music-box-activity', g: 'MusicBoxActivity', prep: 'a.FAST = true;',
    plan: `var s = a.st, C = window.MusicBoxCore; if (s.done) return [];
      if (s.full) return ['.mb-crank']; return ['.mb-bar[data-k="' + C.answerOf(C.fact(s)) + '"]'];`,
    wrong: `var s = a.st, C = window.MusicBoxCore, ans = C.answerOf(C.fact(s)), w = ans === 1 ? 2 : 1; return ['.mb-bar[data-k="' + w + '"]'];` },
  { tool: 'constellation-activity', g: 'ConstellationActivity', prep: '',
    plan: `var s = a.st; if (s.done) return []; return ['.sky-star[data-v="' + (s.cur + 1) + '"]'];`,
    wrong: `var s = a.st; return document.querySelector('.sky-star[data-v="' + (s.cur + 2) + '"]') ? ['.sky-star[data-v="' + (s.cur + 2) + '"]'] : null;` },
  { tool: 'letterbox-activity', g: 'LetterboxActivity', prep: '', wait: 520,
    plan: `var s = a.st; if (s.done) return []; return ['.lb-house[data-i="' + window.LetterboxCore.rightHouse(s) + '"]'];`,
    wrong: `var s = a.st, r = window.LetterboxCore.rightHouse(s), i; for (i = 0; i < s.houses.length; i++) if (i !== r && !s.houses[i].open) return ['.lb-house[data-i="' + i + '"]']; return null;` },
  { tool: 'plural-activity', g: 'PluralActivity', prep: '', shell: true,
    plan: `if (a._resolved) return []; var b = Array.prototype.slice.call(document.querySelectorAll('.pl-cand')).filter(function (x) { return window.PluralCore.isAnswer(a._round, x.getAttribute('data-str')); })[0]; return b ? ['.pl-cand[data-str="' + b.getAttribute('data-str') + '"]'] : null;`,
    wrong: `var b = Array.prototype.slice.call(document.querySelectorAll('.pl-cand')).filter(function (x) { return !window.PluralCore.isAnswer(a._round, x.getAttribute('data-str')); })[0]; return b ? ['.pl-cand[data-str="' + b.getAttribute('data-str') + '"]'] : null;` },
  { tool: 'clock-elapsed-activity', g: 'ClockElapsedActivity', prep: '', shell: true,
    plan: `if (a._resolved) return []; var b = Array.prototype.slice.call(document.querySelectorAll('.ce-choice')).filter(function (x) { return window.ClockElapsedCore.isAnswer(a._round, +x.getAttribute('data-oi')); })[0]; return b ? ['.ce-choice[data-oi="' + b.getAttribute('data-oi') + '"]'] : null;`,
    wrong: `var b = Array.prototype.slice.call(document.querySelectorAll('.ce-choice')).filter(function (x) { return !window.ClockElapsedCore.isAnswer(a._round, +x.getAttribute('data-oi')); })[0]; return b ? ['.ce-choice[data-oi="' + b.getAttribute('data-oi') + '"]'] : null;` },
  { tool: 'wordclass-activity', g: 'WordclassActivity', prep: '', shell: true,
    plan: `if (a._resolved) return []; var b = Array.prototype.slice.call(document.querySelectorAll('.wc-cand')).filter(function (x) { return window.WordclassCore.isAnswer(a._round, x.getAttribute('data-class')); })[0]; return b ? ['.wc-cand[data-class="' + b.getAttribute('data-class') + '"]'] : null;`,
    wrong: `var b = Array.prototype.slice.call(document.querySelectorAll('.wc-cand')).filter(function (x) { return !window.WordclassCore.isAnswer(a._round, x.getAttribute('data-class')); })[0]; return b ? ['.wc-cand[data-class="' + b.getAttribute('data-class') + '"]'] : null;` },
  { tool: 'fraction-equiv-activity', g: 'FractionEquivActivity', prep: '', shell: true,
    plan: `if (a._resolved) return []; var b = Array.prototype.slice.call(document.querySelectorAll('.fe-cand')).filter(function (x) { return window.FractionEquivCore.isAnswer(a._round, +x.getAttribute('data-ci')); })[0]; return b ? ['.fe-cand[data-ci="' + b.getAttribute('data-ci') + '"]'] : null;`,
    wrong: `var b = Array.prototype.slice.call(document.querySelectorAll('.fe-cand')).filter(function (x) { return !window.FractionEquivCore.isAnswer(a._round, +x.getAttribute('data-ci')); })[0]; return b ? ['.fe-cand[data-ci="' + b.getAttribute('data-ci') + '"]'] : null;` },
];

(async () => {
  const S = await start({});
  const { base, db, store, teacher } = S;
  const sub = { userId: teacher, usable: true, names: true };
  const A = store.CODE_ALPHABET;
  const draw = (n) => () => { let s = ''; for (let i = 0; i < n; i++) s += A[Math.floor(Math.random() * A.length)]; return s; };
  const specs = SPECS.filter((s) => !ONLY.length || ONLY.includes(s.tool) || ONLY.includes(s.tool.replace(/-activity$/, '')));
  const names = specs.map((_, i) => 'Kid' + String.fromCharCode(65 + i)).join('\n');
  const made = await store.createClass(db, sub, { name: 'Class 2B', namesMode: 'names', locale: 'en', names }, draw(10));
  const cid = made.body.id, code = made.body.code;
  const seats = (await store.getClass(db, sub, cid)).body.seats;
  const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox'] });

  for (let n = 0; n < specs.length; n++) {
    const sp = specs[n], row = rowOf(sp.tool), seat = seats[n];
    const added = await store.addAssignment(db, sub, cid, { link: '/en/activities/' + row.slug.en }, new Date());
    if (added.status !== 201) { check(sp.tool + ': assigned by its address', false, added.body); continue; }
    const page = await browser.newPage();
    await page.setViewport({ width: 412, height: 740, deviceScaleFactor: 1 });
    const seen = { errors: [], reports: [] };
    page.on('pageerror', (e) => seen.errors.push(e.message));
    page.on('request', (r) => { if (r.url().includes('/api/class/report')) { let b = null; try { b = JSON.parse(r.postData() || 'null'); } catch (e) { /* not json */ } seen.reports.push(b); } });
    let f = null, playErr = null;
    try {
      await page.goto(base + '/c/' + code, { waitUntil: 'networkidle0' });
      await page.evaluate((id) => document.querySelector('.c-seat[data-seat="' + id + '"]').click(), seat.id);
      await page.waitForSelector('.c-work', { timeout: 15000 });
      await Promise.all([page.waitForNavigation({ waitUntil: 'load', timeout: 30000 }), page.evaluate((t) => { const w = [...document.querySelectorAll('.c-work')].find((b) => b.querySelector('.c-ttl').textContent === t); if (!w) throw new Error('no work titled ' + t + ' among ' + [...document.querySelectorAll('.c-ttl')].map((x) => x.textContent).join(' | ')); w.click(); }, added.body.title)]);
      for (let i = 0; i < 120 && !f; i++) {
        const fr = page.frames().find((x) => /\/mini-tools\//.test(x.url()));
        if (fr && await fr.evaluate((g) => !!(window[g] && document.querySelector('.lcs-activity-check')), sp.g).catch(() => false)) f = fr;
        else await sleep(150);
      }
      if (!f) throw new Error('the activity did not load');
      await f.evaluate((g, prep, poison) => {
        const a = window[g]; new Function('a', prep)(a);   // speed knobs only
        // (the shell hands the activity a FROZEN api: the poison swaps in a copy whose track drops task:try)
        if (poison) for (const k of ['api', '_api']) { const own = a[k]; if (own && own.track) a[k] = Object.assign({}, own, { track: function (ev) { if (ev === 'task:try') return; return own.track.apply(own, arguments); } }); }
      }, sp.g, sp.prep, POISON);
      const solvedNow = () => f.evaluate(() => { const p = document.querySelector('.lcs-activity-prompt'), x = document.querySelector('.lcs-activity-next'); return !!(p && p.classList.contains('celebrate') && x && !x.hidden && x.offsetParent !== null); });
      const ask = (code) => f.evaluate((g, c) => { try { return new Function('a', c)(window[g]); } catch (e) { return 'ERR ' + e.message; } }, sp.g, code);
      const tap = async (sel) => {
        // a REAL tap: the browser marks the click as trusted. An activity may redraw its buttons between the find and the
        // tap ("Node is detached from document"): then the button is found again, at most three times.
        for (let attempt = 0; ; attempt++) {
          const h = await f.waitForSelector(sel, { visible: true, timeout: 8000 });
          try { await h.click(); break; } catch (e) {
            if (attempt >= 2 || !/detached|not clickable|no longer/i.test(e.message)) throw e;
            await sleep(120);
          }
        }
        await sleep(sp.wait || 140);
      };
      const tapAll = async (sels) => { for (const s of sels) await tap(s); };
      const solve = async () => {
        for (let k = 0; k < 60; k++) {
          if (await solvedNow()) return;
          const plan = await ask(sp.plan);
          if (typeof plan === 'string') throw new Error('plan: ' + plan);
          if (plan === null) throw new Error('no plan for this task: ' + JSON.stringify(await f.evaluate((g) => { const a = window[g]; return a.st ? { mode: a.st.mode, board: a.st.board, kind: a.st.rd && a.st.rd.kind } : null; }, sp.g)));
          if (!plan.length) { if (sp.shell) await tap('.lcs-activity-check'); for (let w = 0; w < 40 && !(await solvedNow()); w++) await sleep(150); continue; }
          await tapAll(plan);
          for (let w = 0; w < 10 && !(await solvedNow()); w++) await sleep(120);
        }
        throw new Error('the task did not get solved');
      };
      const doWrong = async () => {
        if (sp.wrong === 'WRONG_AFTER_PLAN') {   // bond-basket: pour + post first (no try yet), then type a wrong total
          for (let k = 0; k < 40; k++) { const plan = await ask(sp.plan); if (plan && plan.some((s) => /key-/.test(s))) break; await tapAll(plan || []); }
          const w = await ask(sp.wrongAnswer);
          await tapAll(w.split('').map((d) => '[data-k="key-' + d + '"]').concat(['[data-k="key-ok"]']));
        } else {
          const w = await ask(sp.wrong);
          if (!Array.isArray(w)) throw new Error('no wrong try for this task: ' + w);
          await tapAll(w);
        }
        await sleep(400);
        if (await solvedNow()) throw new Error('the wrong try solved the task');
      };
      const doPeek = async () => {
        if (sp.peek === 'develop') { const r = await ask(`var rd = a.st.rd; return '[data-k="card-' + rd.right + '"]';`); await tap(r); await tap('[data-k="develop"]'); await sleep(300); return; }
        if (sp.peek === 'basket') {
          for (let k = 0; k < 40; k++) { const plan = await ask(sp.plan); if (plan && plan.some((s) => /key-/.test(s))) break; await tapAll(plan || []); }
          const h = await f.$('.bb-basket'); const b = await h.boundingBox();
          await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await page.mouse.down(); await sleep(450); await page.mouse.up(); await sleep(200);
        }
      };
      for (let i = 0; i < 7; i++) {
        if (i === 1) await doWrong();
        if (i === sp.peekTask) await doPeek();
        await solve();
        if (i < 6) { await tap('.lcs-activity-next'); await sleep(250); }
      }
      await page.waitForSelector('#lcs-class-go', { timeout: 10000 });
      await sleep(300);
    } catch (e) { playErr = e.message; }
    const body = seen.reports[0] || {};
    const want = sp.peekTask ? [1, 0, 1, 0, 1, 1, 1] : [1, 0, 1, 1, 1, 1, 1];
    const right = want.reduce((s, x) => s + x, 0);
    check(`${sp.tool}: played 7 tasks for real at 412 px${playErr ? '' : ''}`, !playErr, playErr);
    check(`${sp.tool}: ONE report with marks ${right} of 7, ${JSON.stringify(want)}${sp.peekTask ? ' (task 4 peeked at)' : ''}`,
      seen.reports.length === 1 && body.right === right && body.total === 7 && JSON.stringify(body.items) === JSON.stringify(want) && body.finished === true, seen.reports);
    if (!playErr) {
      const cell = (await store.classResults(db, sub, cid)).body.cells[seat.id][added.body.id];
      check(`${sp.tool}: the teacher's sheet shows ${right} of 7`, cell && cell.first.right === right && cell.first.total === 7, cell);
    }
    check(`${sp.tool}: no page error`, seen.errors.length === 0, seen.errors);
    await page.close();
  }

  await browser.close();
  await S.close();
  console.log(fails ? `activity-tries-robot: ${fails} checks FAILED` : `activity-tries-robot: all checks pass (${specs.length} activities)`);
  if (POISON) { console.log(fails ? 'poison caught' : 'the poison did NOT fail the run'); process.exit(fails ? 0 : 1); }
  process.exit(fails ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
