/**
 * curr-en-tx6.js — the factory of the English Texas batch TX6 (Daily Teaching System, 2026-12-15): 22 pre-K pages for the
 * Texas Prekindergarten Guidelines (TEA 2022, PK4) that no pre-K lesson taught yet (lcs-stage-d/stage-f/curr-en/tx6/
 * LINES-TX6.md, 33 outcomes, the Texas pre-K lead teacher's triage). Ids K-870 … K-891: Kindergarten-family types that
 * the pre-K theme units hand out (as K-768 … K-776 of batch T4 already are). American English only (another locale
 * refuses); themeless; PDF only.
 *
 * A pre-K page: the teacher reads every word; the child answers by circling, drawing a line, coloring, drawing, saying,
 * or writing one letter, a number or its own name. Big pictures (64 px or more), big options (70 px or more), few items,
 * crayon-sized spaces. Teacher-led outcomes (shared writing, the author's chair, the gallery walk, dramatic play, tablet
 * time, looking something up with an adult) get a page the child uses DURING the activity, and the teacher's page says
 * what the teacher does. The modes live in curr-en-tx6-modes.js, the drawings in curr-en-tx6-art.js, every word and
 * picture in data/curr-en/tx6.js.
 *
 * Built by import on the T4 kit (curr-en-t4-kit.js → curr-en-t3-kit.js → curr-en-t2-kit.js → lit-de-3c-kit.js,
 * su-de-1-kit.js) and dk-kinder.js; none of these files is changed. Every page runs dk-kinder's page check (the stack
 * 620-740 px, nothing colliding or running out of its card), the DE-3c check and tx6VerifyInPage below.
 *
 * Marks (never printed): data-c3-item + data-c3-key on every closed item, data-c3-opt + data-c3-right on its options,
 * data-c3-multi where several options are right (the key is the 1/0 string); an item with no options is a box the child
 * writes or colors in (its key is the answer); data-t2-record on a part with no right or wrong answer; data-tx6-q on an
 * item: what the item asks about (the gate works its own answer out from it). Gate: qa/verify-curr-en-tx6.js.
 */
'use strict';
const DK = require('./dk-kinder.js');
const X = require('./curr-en-t4-kit.js');
const M = require('./curr-en-tx6-modes.js');
const B = require('../../data/curr-en/tx6.js');

/* ================================================================ the bank's own faults, at load */
let HAVE_PICTURES = true;
try { require('../../image-cache/resolve.js').manifest(); } catch (e) { HAVE_PICTURES = false; }
function bankFaults(b = B) {
  const f = [];
  const distinct = (where, list) => { if (new Set(list).size !== list.length) f.push(`${where}: an item twice`); };
  distinct('MATERIALS', b.MATERIALS.map((x) => x[0])); distinct('MATERIALS bins', b.MATERIALS.map((x) => x[2]));
  for (const s of b.SCENES) { if (s.kids.length !== 2 || s.kids[0].feel === s.kids[1].feel) f.push(`SCENES ${s.id}: not two children who feel differently`); for (const k of s.kids) if (!b.FEEL_FACES[k.feel]) f.push(`SCENES ${s.id}: no face for ${k.feel}`); }
  if (b.FIXES.filter((x) => x.fair).length < 3 || b.FIXES.filter((x) => !x.fair).length < 2) f.push('FIXES: too few of a kind');
  for (const v of b.VOICES) { if (!b.VOICE_PLACES.some((p) => p.key === v)) f.push('VOICE_PLACES: no ' + v); if (!b.VOICE_WHO_WHERE.some((p) => p.key === v)) f.push('VOICE_WHO_WHERE: no ' + v); }
  for (const p of b.VOICE_PLACES.concat(b.VOICE_WHO_WHERE)) if (!b.VOICES.includes(p.key)) f.push('a voice ' + p.key);
  for (const [, one, more] of b.PLURALS) if (one === more) f.push('PLURALS: ' + one + ' is the same in the plural');
  for (const [a, c] of b.DIFF_PAIRS) if (a === c || a.length !== c.length && Math.abs(a.length - c.length) > 1) f.push('DIFF_PAIRS ' + a + '/' + c);
  for (const [a, , c, , w] of b.COMPOUNDS) if (a + c !== w) f.push(`COMPOUNDS: ${a} + ${c} is not ${w}`);
  distinct('COMPOUNDS', b.COMPOUNDS.map((x) => x[4])); distinct('SOUND_WORDS', b.SOUND_WORDS.map((x) => x[1]));
  for (const [, w, ph] of b.SOUND_WORDS) if (ph.length < 2 || ph.length > 3) f.push('SOUND_WORDS ' + w + ': ' + ph.length + ' sounds');
  for (const [s, m] of b.END_SENTENCES) if (/[.?!]$/.test(s) || !['.', '?'].includes(m)) f.push('END_SENTENCES ' + s);
  for (const [, w, a, z] of b.SPACE_WORDS) if (w[0].toUpperCase() !== a || w[w.length - 1].toUpperCase() !== z) f.push('SPACE_WORDS ' + w);
  for (const t of b.TIMES) if (b.DAY.filter((d) => d[2] === t).length < 2) f.push('DAY: too few for ' + t);
  for (const x of b.BAKERY) if (x[2] < 1 || x[2] > 3 || !['need', 'want'].includes(x[3])) f.push('BAKERY ' + x[1]);
  if (HAVE_PICTURES) {
    const { fileUri } = require('../../image-cache/resolve.js');
    const seen = new Set();
    const walk = (v) => { if (typeof v === 'string') { const m = /^([A-Za-z][A-Za-z0-9 ]*)\/([a-z0-9_-]+)$/.exec(v); if (m && !seen.has(v)) { seen.add(v); try { fileUri(m[1], m[2]); } catch (e) { f.push('no library picture ' + v); } } if (/ bw\//.test(v)) f.push('a black-and-white picture ' + v); } else if (v && typeof v === 'object') Object.values(v).forEach(walk); };
    walk(b);
  }
  return f;
}
const FAULTS = bankFaults();
if (FAULTS.length) throw new Error('curr-en-tx6 bank: ' + FAULTS.slice(0, 6).join('; '));

/* ================================================================ the in-page check */
function tx6VerifyInPage() {
  const f = [];
  const R = document.querySelector('[data-dk^="c3-tx6-"]');
  if (!R) return ['no curr-en-tx6 root'];
  const rect = (e) => e.getBoundingClientRect();
  // pictures a four-year-old names: 60 px or more; a drawing that is an option 70 px or more
  R.querySelectorAll('img').forEach((im) => { const w = rect(im).width; if (w < 60) f.push(`a picture ${Math.round(w)} px wide (pre-K: 60 or more)`); });
  // an option the child circles: 60 x 44 px or more (a crayon circle goes round it)
  R.querySelectorAll('.t2-pick').forEach((s) => { const r = rect(s); if (r.width < 60 || r.height < 44) f.push(`an option ${Math.round(r.width)} x ${Math.round(r.height)} px (pre-K: 60 x 44 or more)`); });
  // words: 14 px or more; a line the teacher reads 15 px or more
  R.querySelectorAll('.t2-word, .c3-optw, .c3-chip, .t2-ask, .t4-cap, .c3-wrap, .l2-head').forEach((e) => { if (parseFloat(getComputedStyle(e).fontSize) < 14) f.push(`a word below 14 px: "${e.textContent.slice(0, 30)}"`); });
  R.querySelectorAll('.t2-read').forEach((e) => { if (parseFloat(getComputedStyle(e).fontSize) < 15) f.push(`a reading line below 15 px: "${e.textContent.slice(0, 30)}"`); });
  // spaces: a drawing box 90 px tall or more, a writing row 44 px or more, a box for a number or a letter 40 px or more
  R.querySelectorAll('[data-c3-draw]').forEach((d) => { if (rect(d).height < 90) f.push(`a drawing box ${Math.round(rect(d).height)} px tall (90 or more)`); });
  R.querySelectorAll('[data-dk-writerow]').forEach((s) => { if (rect(s).height < 43.5) f.push(`a writing row ${Math.round(rect(s).height)} px tall (44 or more)`); });
  R.querySelectorAll('.c3-box').forEach((s) => { if (rect(s).height < 40 || rect(s).width < 40) f.push(`a number box ${Math.round(rect(s).width)} px (40 or more)`); });
  // a closed item has at least two options and no option twice; a record part carries no key
  R.querySelectorAll('[data-c3-item]').forEach((it) => { const o = [...it.querySelectorAll('[data-c3-opt]')].map((x) => x.dataset.c3Opt); if (o.length && o.length < 2) f.push(`${it.dataset.c3Item}: one option only`); if (new Set(o).size !== o.length) f.push(`${it.dataset.c3Item}: an option twice`); });
  R.querySelectorAll('[data-t2-record] [data-c3-right], [data-t2-record][data-c3-right]').forEach(() => f.push('a record part carries a right answer'));
  // a writing space starts at a green dot in its top-left corner, with the arrows left to right and top to bottom
  R.querySelectorAll('[data-tx6-area]').forEach((a) => { const s = a.querySelector('[data-tx6-start]'); if (!s) { f.push('a writing space without its start dot'); return; } const ar = rect(a), sr = rect(s); if (sr.left - ar.left > ar.width * 0.25 || sr.top - ar.top > ar.height * 0.3) f.push('the start dot is not in the top-left corner'); });
  // the counting path: its segments numbered 1, 2, 3 … with none missing, each 40 px or more
  R.querySelectorAll('svg[data-tx6-path]').forEach((p) => { const n = Number(p.dataset.tx6Path); const segs = [...p.querySelectorAll('[data-tx6-seg]')].map((c) => Number(c.dataset.tx6Seg)); if (segs.length !== n || segs.some((v, i) => v !== i + 1)) f.push('the counting path does not run 1 to ' + n); p.querySelectorAll('[data-tx6-seg]').forEach((c) => { if (rect(c).width < 40) f.push(`a counting step ${Math.round(rect(c).width)} px (40 or more)`); }); });
  // a picture pair to compare: the one that holds more is drawn bigger
  R.querySelectorAll('[data-tx6-rank]').forEach((it) => { const o = [...it.querySelectorAll('[data-tx6-r]')]; for (let i = 0; i < o.length; i++) for (let j = 0; j < o.length; j++) { const a = Number(o[i].dataset.tx6R), b = Number(o[j].dataset.tx6R); if (a > b && rect(o[i].querySelector('img')).width <= rect(o[j].querySelector('img')).width) f.push(`${it.dataset.c3Item}: the one that holds more is not drawn bigger`); } });
  return f;
}

/** makeTx6Type({ id, slug, mode, exerciseType, i18n }) */
function makeTx6Type({ id, slug, mode, exerciseType, i18n }) {
  const fn = M.MODES[mode];
  if (!fn) throw new Error('curr-en-tx6: unknown mode ' + mode + ' for ' + id);
  return {
    id, slug, gradeBand: 'K', assetClass: 'icon-placement', exerciseType,
    themeAxis: { applicable: false },
    onlyLocales: ['en'],
    difficulty: { 1: {}, 2: {}, 3: {} },
    i18n,
    c3Mode: mode,
    build({ difficulty: lv, locale }, ctx) {
      const L = String(locale || 'en').slice(0, 2);
      if (L !== 'en') throw new Error(`${id}: printed in American English only (no ${locale} page; the type teaches a Texas pre-K outcome)`);
      const level = Number(lv) || 2;
      const out = fn(level, ctx.rng, ctx);
      const title = (i18n.en && i18n.en.title) || id;
      return {
        bodyHtml: `<style>${DK.CSS}${X.CSS}${M.CSS}</style><div class="dk-root" data-ws-content data-dk="c3-tx6-${mode}" data-c3-level="${level}" data-t2-grade="k" style="justify-content:space-between;gap:9px">${out.html}</div>`,
        meta: { mode, level, ...out.meta },
        extraPages: [X.teacherPage(title, out.teacher)],
      };
    },
    levelSetWords(meta) { return Object.entries(meta).filter(([k]) => !['mode', 'level'].includes(k)).flatMap(([k, v]) => [].concat(v).map((x) => k + ':' + x)); },
    async verify(page) {
      return [].concat(await page.evaluate(DK.dkVerifyInPage), await page.evaluate(X.K.c3VerifyInPage), await page.evaluate(tx6VerifyInPage));
    },
  };
}

module.exports = { makeTx6Type, bankFaults, tx6VerifyInPage, MODES: M.MODES };
