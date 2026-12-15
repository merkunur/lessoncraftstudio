/**
 * curr-en-t3.js — the factory of the English C3 batch T3 (Daily Teaching System, curriculum lines of
 * lcs-stage-d/stage-f/curr-en/t3/LINES-T3.md, 2026-12-14): Grade 2 G2-760 … G2-776 and Grade 3 G3-821 … G3-840, the
 * Common Core ELA objectives of grades 2-3 the site had no page for. American English only (another locale refuses);
 * themeless; PDF only. The modes live in curr-en-t3-g2.js and curr-en-t3-g3.js, the kit and the in-page check in
 * curr-en-t3-kit.js, every text and fact in data/curr-en/t3-g2.js and t3-g3.js. Every page fills its body (dk-kinder.js:
 * the stack 620-740 px, no collisions); the teacher's page (how to use it, what to read aloud, the key) follows the
 * child's page. Gate: qa/verify-curr-en-t3.js.
 *
 * Built on the T2 kit (curr-en-t2-kit.js), the DE-3c kit and the SU-1 kit, imported and never changed.
 */
'use strict';
const DK = require('./dk-kinder.js');
const X = require('./curr-en-t3-kit.js');
const M2 = require('./curr-en-t3-g2.js').MODES;
const M3 = require('./curr-en-t3-g3.js').MODES;
const B2 = require('../../data/curr-en/t3-g2.js');
const B3 = require('../../data/curr-en/t3-g3.js');

const GRADE_OF = (id) => (id.startsWith('G2-') ? 'g2' : 'g3');
function builder(mode, grade) {
  const [name, arg] = mode.split(':');
  const fn = (grade === 'g2' ? M2 : M3)[name];
  if (!fn) throw new Error('curr-en-t3: unknown mode ' + mode + ' for ' + grade);
  return (lv, rng, ctx) => fn(lv, rng, ctx, arg);
}

/* ================================================================ the bank's own faults, at load */
let HAVE_PICTURES = true;
try { require('../../image-cache/resolve.js').manifest(); } catch (e) { HAVE_PICTURES = false; }
function bankFaults() {
  const f = [];
  const distinct = (where, list) => { if (new Set(list).size !== list.length) f.push(`${where}: an option twice (${list.join(' / ')})`); };
  for (const x of B2.COLLECTIVE) distinct('collective ' + x.noun, [x.right, ...x.wrong]);
  for (const x of B2.REGISTER) distinct('register ' + x.id, [x.formal, ...x.informal]);
  for (const lv of [1, 2, 3]) for (const t of B2.WH[lv]) for (const q of t.q) { distinct('wh ' + t.id, [q[2], ...q[3]]); if (!(q[4] >= 1 && q[4] <= t.s.length)) f.push(`wh ${t.id}: no sentence ${q[4]}`); }
  for (const lv of [1, 2, 3]) for (const t of B2.BOLD[lv]) for (const w of t.words) { if (!t.text.includes(`**${w[0]}**`)) f.push(`bold ${t.id}: ${w[0]} is not bold in the text`); if (!t.gloss[w[0]]) f.push(`bold ${t.id}: ${w[0]} has no glossary line`); distinct('bold ' + w[0], [w[1], ...w[2]]); }
  for (const x of B2.PURPOSE) distinct('purpose ' + x.id, [x.aim, ...x.other]);
  for (const x of B2.CLARIFY2.concat(B2.LISTENER2, B2.FULL2, B3.FULL3)) distinct('choice ' + x.id, [x.right, ...x.wrong]);
  for (const lv of [1, 2, 3]) for (const p of B2.POEMS[lv]) { if (p.lines.filter((l) => l.replace(/[.,!]$/, '') === p.refrain.replace(/[.,!]$/, '')).length < 2) f.push(`poem ${p.id}: the refrain does not come back`); for (const [a, b] of p.rhymes) if (!p.lines.some((l) => new RegExp(`\\b${a}\\b`, 'i').test(l)) || !p.lines.some((l) => new RegExp(`\\b${b}\\b`, 'i').test(l))) f.push(`poem ${p.id}: ${a}/${b} not in the poem`); }
  for (const lv of [1, 2, 3]) for (const d of B2.DICTSPELL[lv]) for (const [bad, good] of d.fix) { if (!d.draft.some((s) => s.includes(bad))) f.push(`dictspell ${d.id}: ${bad} not in the draft`); const words = d.dict || [].concat(...d.pages.map((p) => p.words)); if (!words.includes(good)) f.push(`dictspell ${d.id}: ${good} not in the dictionary`); }
  for (const lv of [1, 2, 3]) for (const t of B2.LOOKUP[lv]) for (const [w, n] of Object.entries(t.keys)) { if (!B2.DICT[w] || !(n >= 1 && n <= B2.DICT[w].length)) f.push(`lookup ${t.id}: ${w} ${n}`); if (!t.s.some((s) => s.includes(`**${w}**`))) f.push(`lookup ${t.id}: ${w} not bold`); }
  for (const x of B3.ABSTRACT.fill) distinct('abstract ' + x.right, [x.right, ...x.wrong]);
  for (const x of B3.TRAITS) distinct('trait ' + x.right, [x.right, ...x.wrong]);
  for (const x of B3.CERTAIN_FILL) distinct('certain ' + x.right, [x.right, ...x.wrong]);
  for (const x of B3.MISREAD) { distinct('misread ' + x.bad, [x.right, x.bad, ...x.alike]); if (!new RegExp(`\\b${x.bad}\\b`).test(x.s)) f.push(`misread: ${x.bad} not in "${x.s}"`); }
  for (const x of B3.MISREAD_PARA) x.bad.forEach((b) => { if (!new RegExp(`\\b${b}\\b`).test(x.text)) f.push(`misread ${x.title}: ${b} not in the text`); });
  for (const x of B3.ROOTS) { distinct('root ' + x.word, [x.right, ...x.wrong]); if (!x.word.includes(x.root.replace(/[ey]$/, ''))) f.push(`root ${x.word}: ${x.root} not inside`); if (!x.s.includes(x.word)) f.push(`root ${x.word}: not in its sentence`); }
  for (const x of B3.CLOSURE) if (x.endings.filter((e) => e[1] && e[2]).length !== 1) f.push(`closure ${x.id}: not one ending that settles and shows a feeling`);
  for (const x of B3.INTERVIEW.follow) distinct('follow', [x.right, ...x.wrong]);
  for (const lv of [1, 2, 3]) for (const x of B3.LISTEN3[lv]) distinct('listen ' + x.id, x.main.concat(x.said, x.notSaid));
  if (HAVE_PICTURES) {
    const { fileUri } = require('../../image-cache/resolve.js');
    const seen = new Set();
    const walk = (v) => { if (typeof v === 'string') { const m = /^(?:one:|many:)?([A-Za-z][A-Za-z0-9 ]*)\/([a-z0-9_-]+)$/.exec(v); if (m && !seen.has(m[1] + '/' + m[2])) { seen.add(m[1] + '/' + m[2]); try { fileUri(m[1], m[2]); } catch (e) { f.push('no library picture ' + m[1] + '/' + m[2]); } } } else if (v && typeof v === 'object') Object.values(v).forEach(walk); };
    for (const k of ['COLLECTIVE', 'REASONS', 'ILLUS2']) walk(B2[k]);
    walk(B3.ILLUS3);
  }
  return f;
}
const FAULTS = bankFaults();
if (FAULTS.length) throw new Error('curr-en-t3 bank: ' + FAULTS.slice(0, 6).join('; '));

/** makeCurrEnT3Type({ id, slug, mode, exerciseType, i18n, printTitle }) */
/** the words a page teaches, for a mode whose meta names none: its keys, else its headed words, else its title */
function pageWords(html) {
  const keys = [...html.matchAll(/data-c3-key="([^"]+)"/g)].map((m) => m[1]).filter((k) => !/^(\d+|a fact|the author thinks|checks|links|off topic|gets details|gets yes or no|how we talk|how we write|compare|cause and effect|order)$/.test(k));
  const words = [...html.matchAll(/class="t2-word"[^>]*>([^<]+)</g)].map((m) => m[1]);
  const heads = [...html.matchAll(/class="(?:t2-title|l2-head)"[^>]*>([^<]+)</g)].map((m) => m[1]);
  const asks = [...html.matchAll(/“([^”]{3,80})”/g)].map((m) => m[1]);
  return [...new Set((keys.length ? keys : words.length ? words : asks.length ? asks : heads).map((w) => w.trim()))].slice(0, 8);
}
function makeCurrEnT3Type({ id, slug, mode, exerciseType, i18n, printTitle }) {
  const grade = GRADE_OF(id);
  const build = builder(mode, grade);
  return {
    id, slug, gradeBand: grade === 'g2' ? 'G2' : 'G3', assetClass: 'icon-placement', exerciseType,
    themeAxis: { applicable: false },
    onlyLocales: ['en'],
    difficulty: { 1: {}, 2: {}, 3: {} },
    i18n,
    ...(printTitle ? { printTitle } : {}),
    c3Mode: mode,
    build({ difficulty: lv, locale }, ctx) {
      const L = String(locale || 'en').slice(0, 2);
      if (L !== 'en') throw new Error(`${id}: printed in American English only (no ${locale} page; the type teaches an English curriculum line)`);
      const level = Number(lv) || 2;
      const out = build(level, ctx.rng, ctx);
      const title = (i18n.en && i18n.en.title) || id;
      return {
        bodyHtml: `<style>${DK.CSS}${X.CSS}</style><div class="dk-root" data-ws-content data-dk="c3-t3-${mode.replace(':', '-')}" data-c3-level="${level}" data-t3-grade="${grade}" style="justify-content:space-between;gap:9px">${out.html}</div>`,
        meta: { mode, level, ...out.meta, ...(Object.keys(out.meta || {}).some((k) => k !== 'level') ? {} : { words: pageWords(out.html) }) },
        extraPages: [X.teacherPage(title, out.teacher)],
      };
    },
    levelSetWords(meta) { return Object.entries(meta).filter(([k]) => !['mode', 'level'].includes(k)).flatMap(([k, v]) => [].concat(v).map((x) => k + ':' + x)); },
    async verify(page) {
      return [].concat(await page.evaluate(DK.dkVerifyInPage), await page.evaluate(X.K.c3VerifyInPage), await page.evaluate(X.t3VerifyInPage));
    },
  };
}

module.exports = { makeCurrEnT3Type, bankFaults, MODES2: M2, MODES3: M3 };
