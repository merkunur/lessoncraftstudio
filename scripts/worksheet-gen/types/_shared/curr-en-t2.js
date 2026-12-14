/**
 * curr-en-t2.js — the factory of the English C3 batch T2 (Daily Teaching System, curriculum lines of
 * lcs-stage-d/stage-f/curr-en/t2/LINES-T2.md, 2026-12-14): Kindergarten K-753 … K-767 and Grade 1 G1-779 … G1-801.
 * American English only (another locale refuses); themeless; PDF only. The modes live in curr-en-t2-k.js (K) and
 * curr-en-t2-g1.js (G1), the kit and the in-page check in curr-en-t2-kit.js, the drawings in curr-en-t2-art.js, every
 * text and fact in data/curr-en/t2.js. Every page fills its body (dk-kinder.js: the stack 620-740 px, no collisions);
 * the teacher's page (how to use it, the text to read aloud, the key) follows the child's page. Gate:
 * qa/verify-curr-en-t2.js.
 *
 * Built on the DE-3c kit (lit-de-3c-kit.js) and the SU-1 kit (su-de-1-kit.js), imported and never changed.
 */
'use strict';
const DK = require('./dk-kinder.js');
const X = require('./curr-en-t2-kit.js');
const MK = require('./curr-en-t2-k.js').MODES;
const MG = require('./curr-en-t2-g1.js').MODES;
const B = require('../../data/curr-en/t2.js');

/** mode 'name' or 'name:arg' → the builder */
const GRADE_OF = (id) => (id.startsWith('K-') ? 'k' : 'g1');
function builder(mode) {
  const [name, arg] = mode.split(':');
  const fn = MK[name] || MG[name];
  if (!fn) throw new Error('curr-en-t2: unknown mode ' + mode);
  return (lv, rng, ctx) => fn(lv, rng, ctx, arg);
}

/* ================================================================ the bank's own faults, at load */
let HAVE_PICTURES = true;
try { require('../../image-cache/resolve.js').manifest(); } catch (e) { HAVE_PICTURES = false; }
function bankFaults() {
  const f = [];
  const distinct = (where, list) => { if (new Set(list).size !== list.length) f.push(`${where}: an option twice (${list.join(' / ')})`); };
  for (const x of B.NEWWORD_STORY.concat(B.NEWWORD_FACT)) { distinct('newword ' + x.id, [x.right, ...x.wrong]); if (x.close) distinct('newword close ' + x.id, [x.right, ...x.close]); if (!new RegExp(`\\b${x.word}\\b`, 'i').test(x.text)) f.push(`newword ${x.id}: the word is not in the text`); }
  for (const x of B.WORDMEANING) { distinct('meaning ' + x.id, [x.right, ...x.wrong]); if (!x.text.some((l) => new RegExp(`\\b${x.word}\\b`, 'i').test(l))) f.push(`meaning ${x.id}: the word is not in the text`); }
  for (const x of B.ASKHELP) { distinct('askhelp ' + x.id, [x.who, ...x.whoWrong]); distinct('askhelp q ' + x.id, [x.q, ...x.qWrong]); }
  for (const x of B.PREPS.concat(B.PREPS_TIME)) distinct('prep ' + x.id, [x.right, ...x.wrong]);
  for (const x of B.CLARIFY) { distinct('clarify ' + x.id, [x.right, ...x.wrong]); distinct('clarify near ' + x.id, [x.right, ...x.near]); }
  for (const x of B.AFFIXES) { distinct('affix ' + x.word, [x.means, ...x.foils]); if (!x.foils.every((m) => m.includes(x.base))) f.push(`affix ${x.word}: a foil without the base word`); }
  for (const x of B.LISTEN) for (const q of x.qs) distinct('listen ' + x.id, [q[1], ...q[2]]);
  for (const x of B.CONNECT) for (const l of x.links) { distinct('connect ' + x.id, [l.right, ...l.wrong]); if (!l.a.endsWith(l.word)) f.push(`connect ${x.id}: the frame does not end in "${l.word}"`); }
  for (const x of B.SENTENCES.fix.concat(B.SENTENCES.fixL3)) distinct('fix', [x.right, ...x.wrong]);
  for (const x of B.RESEARCH) if (!(x.answer >= 0 && x.answer < x.facts.length)) f.push(`research ${x.id}: no answer fact`);
  for (const x of B.RESEARCH_G1) if (!(x.answer >= 0 && x.answer < x.facts.length)) f.push(`research ${x.id}: no answer fact`);
  for (const x of B.KEYIDEA) distinct('keyidea ' + x.id, x.pages.map((p) => p.key));
  for (const x of B.POINTS) if (x.reasons.length !== 2 || x.others.length < 2) f.push(`point ${x.id}: two reasons and two others`);
  for (const x of B.TWOSTORIES.concat(B.TWOTEXTS, B.TWOSTORIES_L3, B.TWOTEXTS_L3)) for (const t of ['a', 'b', 'both']) if (!x.s.some((s) => s[1] === t)) f.push(`compare ${x.id}: no statement for ${t}`);
  for (const x of B.HOWTO) if (x.a.length !== 4) f.push(`howto ${x.id}: four steps`);
  if (HAVE_PICTURES) {
    const { fileUri } = require('../../image-cache/resolve.js');
    const seen = new Set();
    const walk = (v) => { if (typeof v === 'string') { const m = /^(?:one:|many:)?([A-Za-z][A-Za-z0-9 ]*)\/([a-z0-9_]+)$/.exec(v); if (m && !seen.has(m[1] + '/' + m[2])) { seen.add(m[1] + '/' + m[2]); try { fileUri(m[1], m[2]); } catch (e) { f.push('no library picture ' + m[1] + '/' + m[2]); } } } else if (v && typeof v === 'object') Object.values(v).forEach(walk); };
    walk(B);
  }
  return f;
}
const FAULTS = bankFaults();
if (FAULTS.length) throw new Error('curr-en-t2 bank: ' + FAULTS.slice(0, 6).join('; '));

/** makeCurrEnT2Type({ id, slug, mode, exerciseType, i18n, printTitle }) */
function makeCurrEnT2Type({ id, slug, mode, exerciseType, i18n, printTitle }) {
  const build = builder(mode);
  const grade = GRADE_OF(id);
  return {
    id, slug, gradeBand: grade === 'k' ? 'K' : 'G1', assetClass: 'icon-placement', exerciseType,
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
        bodyHtml: `<style>${DK.CSS}${X.CSS}</style><div class="dk-root" data-ws-content data-dk="c3-t2-${mode.replace(':', '-')}" data-c3-level="${level}" data-t2-grade="${grade}" style="justify-content:space-between;gap:9px">${out.html}</div>`,
        meta: { mode, level, ...out.meta },
        extraPages: [X.teacherPage(title, out.teacher)],
      };
    },
    levelSetWords(meta) { return Object.entries(meta).filter(([k]) => !['mode', 'level'].includes(k)).flatMap(([k, v]) => [].concat(v).map((x) => k + ':' + x)); },
    async verify(page) {
      return [].concat(await page.evaluate(DK.dkVerifyInPage), await page.evaluate(X.K.c3VerifyInPage), await page.evaluate(X.t2VerifyInPage));
    },
  };
}

module.exports = { makeCurrEnT2Type, bankFaults, MODES: Object.assign({}, MK, MG) };
