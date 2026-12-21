/**
 * noso-sv-3.js — Batch NOSO-3 (Swedish NO and SO, åk 3, Daily Teaching System, 2026-12-21). The NOSO-2 page contract
 * (noso-sv-2.js) with the åk 3 pages:
 *   makeNoso3Type({ id, slug, mode, exerciseType, gradeBand, i18n })   a new Swedish-only type
 *   withSwedish3(type, mode)   an existing German/English type gets a Swedish page; every other build is unchanged
 *   swedify3(type)             the English page, every text replaced from data/noso/noso-sv-3-swedish.js
 * Pages: noso-sv-3-no.js (NO, teknik, energi) and noso-sv-3-so.js (SO), each { MODES, WAITS }; banks data/noso/
 * noso-sv-3-no.js and noso-sv-3-so.js (git-ignored: git add -f). The parts: PARTS of noso-sv-2-modes.js.
 */
'use strict';
const path = require('path');
const DK = require('./dk-kinder.js');
const N = require('./noso-sv-2-kit.js');
const { setCopy } = require('./noso-sv-2-modes.js');
const WG = path.join(__dirname, '..', '..');
const NO = require('./noso-sv-3-no.js');
const SO = require('./noso-sv-3-so.js');
const MODES = { ...NO.MODES, ...SO.MODES };
for (const k of Object.keys(NO.MODES)) if (SO.MODES[k]) throw new Error('noso-sv-3: the mode ' + k + ' exists twice');
const WAITS = new Set([...(NO.WAITS || []), ...(SO.WAITS || [])]);
const isSv = (locale) => String(locale || 'en').slice(0, 2) === 'sv';

function buildSv(id, mode, lv, ctx) {
  const level = Number(lv) || 2;
  const v = Number(ctx.seedVariant || ctx.variant || 1);
  N.S.startPage((v - 1) * 3 + level);
  setCopy(v, level);
  const out = MODES[mode](level, ctx.rng, ctx);
  return {
    bodyHtml: `<style>${DK.CSS}${N.S.CSS}</style><div class="dk-root" data-ws-content data-dk="c3-s1-noso-${mode}" data-c3-level="${level}" data-noso3="1" lang="sv" style="justify-content:space-between;gap:9px">${out.html}</div>`,
    meta: { mode, level, nosoSv: true, ...out.meta },
    ...(out.extraPages ? { extraPages: out.extraPages } : {}),
  };
}
async function verifySv(page) {
  const s1 = (await page.evaluate(N.S.s1VerifyInPage)).filter((m) => !/a drawing slot without its name/.test(String(m)));
  return [].concat(await page.evaluate(DK.dkVerifyInPage), await page.evaluate(N.K.c3VerifyInPage), s1, await page.evaluate(N.nsVerifyInPage));
}
const levelWords = (meta) => Object.entries(meta).filter(([k]) => !['mode', 'level', 'slots', 'nosoSv'].includes(k)).flatMap(([k, v]) => [].concat(v).map((x) => k + ':' + x));

function makeNoso3Type({ id, slug, mode, exerciseType, gradeBand = 'G3', i18n }) {
  if (!MODES[mode]) throw new Error('noso-sv-3: unknown mode ' + mode);
  return {
    id, slug, gradeBand, assetClass: 'icon-placement', exerciseType,
    themeAxis: { applicable: false },
    onlyLocales: ['sv'],
    difficulty: { 1: {}, 2: {}, 3: {} },
    i18n, nosoMode: mode, noso3: true, nosoWaits: WAITS.has(mode),
    build({ difficulty: lv, locale }, ctx) {
      if (!isSv(locale)) throw new Error(`${id}: printed in Swedish only (no ${locale} page; the type teaches a Swedish NO/SO lesson)`);
      return buildSv(id, mode, lv, ctx);
    },
    levelSetWords: levelWords,
    verify: verifySv,
  };
}
function withSwedish3(type, mode) {
  if (!MODES[mode]) throw new Error('noso-sv-3: unknown mode ' + mode);
  const build = type.build, verify = type.verify, words = type.levelSetWords;
  const add = type.onlyLocales ? { onlyLocales: [...new Set([...type.onlyLocales, 'sv'])] } : {};
  return Object.assign(type, add, {
    nosoMode: mode, noso3: true, nosoWaits: WAITS.has(mode),
    build(args, ctx) { return isSv(args && args.locale) ? buildSv(type.id, mode, args.difficulty, ctx) : build.call(this, args, ctx); },
    levelSetWords(meta) { return meta && meta.nosoSv && String(meta.mode || '') === mode ? levelWords(meta) : (words ? words.call(this, meta) : levelWords(meta)); },
    async verify(page) { return (await page.evaluate(() => !!document.querySelector('[data-dk^="c3-s1-noso-"]'))) ? verifySv(page) : verify.call(this, page); },
  });
}
/** the English page in Swedish: { labels: { English: Swedish }, html?(h, lv) } per id in data/noso/noso-sv-3-swedish.js */
const specOf = (id) => { const s = require(path.join(WG, 'data', 'noso', 'noso-sv-3-swedish.js')).SWEDISH[id]; if (!s) throw new Error(id + ': no Swedish texts'); return s; };
function swedify3(type) {
  const build = type.build;
  const { translateHtml } = require('./su-de-1-german.js');
  const tr = (html, labels) => translateHtml(html, labels, type.id).replace(/ data-su-german="1"/, ' data-noso-sv="1"');
  const add = type.onlyLocales ? { onlyLocales: [...new Set([...type.onlyLocales, 'sv'])] } : {};
  return Object.assign(type, add, {
    nosoSwedish: true, noso3: true,
    build(args, ctx) {
      if (!isSv(args && args.locale)) return build.call(this, args, ctx);
      const spec = specOf(type.id), look = spec.html || ((h) => h), lv = Number(args.difficulty) || 2;
      const out = build.call(this, { ...args, locale: 'en' }, ctx);
      const sv = { ...out, bodyHtml: look(tr(out.bodyHtml, spec.labels), lv) };
      if (out.extraPages) sv.extraPages = out.extraPages.map((p) => ({ ...p, bodyHtml: look(tr(p.bodyHtml, spec.labels), 0), ...(p.title ? { title: spec.labels[String(p.title).replace(/\s+/g, ' ').trim()] || p.title } : {}) }));
      return sv;
    },
  });
}
module.exports = { makeNoso3Type, withSwedish3, swedify3, MODES, WAITS };
