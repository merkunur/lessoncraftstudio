/**
 * noso-sv-2.js — Batch NOSO-2 (Swedish NO and SO, åk 2, Daily Teaching System, 2026-12-10).
 *
 *   makeNoso2Type({ id, slug, mode, exerciseType, gradeBand, i18n })   a new Swedish-only type (onlyLocales ['sv'])
 *   withSwedish2(type, mode)   an existing type (M; and G3-585, whose English page has a US penny) gets a Swedish page: a
 *                              Swedish build runs the NOSO-2 mode; every other build is the type's own, unchanged (the
 *                              existing pages stay byte-identical)
 *   swedify2(type)             an existing English type (S): the English page, every text replaced by its Swedish text
 *                              from data/noso/noso-sv-2-swedish.js (refused when a text has no Swedish)
 * The same contract as NOSO-1 (noso-sv-1.js, which is not changed): the page root is data-dk="c3-s1-noso-<mode>", so the
 * NOSO-1 checks (verifySv, the gate's page parser) read a NOSO-2 page exactly as a NOSO-1 page.
 * The pages: types/_shared/noso-sv-2-modes.js; the parts: noso-sv-2-kit.js; the banks: data/noso/ (git-ignored).
 */
'use strict';
const path = require('path');
const DK = require('./dk-kinder.js');
const N = require('./noso-sv-2-kit.js');
const { MODES, WAITS, setCopy } = require('./noso-sv-2-modes.js');
const WG = path.join(__dirname, '..', '..');

const isSv = (locale) => String(locale || 'en').slice(0, 2) === 'sv';

function buildSv(id, mode, lv, ctx) {
  const level = Number(lv) || 2;
  // the mixed orders follow the copy AND the level, so no two pages of a lesson share an order
  const v = Number(ctx.seedVariant || ctx.variant || 1);
  N.S.startPage((v - 1) * 3 + level);
  setCopy(v, level);
  const out = MODES[mode](level, ctx.rng, ctx);
  return {
    bodyHtml: `<style>${DK.CSS}${N.S.CSS}</style><div class="dk-root" data-ws-content data-dk="c3-s1-noso-${mode}" data-c3-level="${level}" data-noso2="1" lang="sv" style="justify-content:space-between;gap:9px">${out.html}</div>`,
    meta: { mode, level, nosoSv: true, ...out.meta },
    ...(out.extraPages ? { extraPages: out.extraPages } : {}),
  };
}
/** the checks of a NOSO-2 page: the dk page checks (stack 620-740, fit, footer), the answer stamps (c3), the Klasse-1
 *  floors (s1) without its German slot-name test (a Swedish slot reads «Teckning kommer: …», checked by nsVerifyInPage) */
async function verifySv(page) {
  const s1 = (await page.evaluate(N.S.s1VerifyInPage)).filter((m) => !/a drawing slot without its name/.test(String(m)));
  return [].concat(await page.evaluate(DK.dkVerifyInPage), await page.evaluate(N.K.c3VerifyInPage), s1, await page.evaluate(N.nsVerifyInPage));
}
const levelWords = (meta) => Object.entries(meta).filter(([k]) => !['mode', 'level', 'slots'].includes(k)).flatMap(([k, v]) => [].concat(v).map((x) => k + ':' + x));

function makeNoso2Type({ id, slug, mode, exerciseType, gradeBand, i18n }) {
  if (!MODES[mode]) throw new Error('noso-sv-2: unknown mode ' + mode);
  return {
    id, slug, gradeBand, assetClass: 'icon-placement', exerciseType,
    themeAxis: { applicable: false },
    onlyLocales: ['sv'],
    difficulty: { 1: {}, 2: {}, 3: {} },
    i18n,
    nosoMode: mode,
    nosoWaits: WAITS.has(mode),
    build({ difficulty: lv, locale }, ctx) {
      if (!isSv(locale)) throw new Error(`${id}: printed in Swedish only (no ${locale} page; the type teaches a Swedish NO/SO lesson)`);
      return buildSv(id, mode, lv, ctx);
    },
    levelSetWords: levelWords,
    verify: verifySv,
  };
}

function withSwedish2(type, mode) {
  if (!MODES[mode]) throw new Error('noso-sv-2: unknown mode ' + mode);
  const build = type.build, verify = type.verify, words = type.levelSetWords;
  const add = type.onlyLocales ? { onlyLocales: [...new Set([...type.onlyLocales, 'sv'])] } : {};
  return Object.assign(type, add, {
    nosoMode: mode,
    nosoWaits: WAITS.has(mode),
    build(args, ctx) { return isSv(args && args.locale) ? buildSv(type.id, mode, args.difficulty, ctx) : build.call(this, args, ctx); },
    levelSetWords(meta) { return meta && String(meta.mode || '') === mode && meta.nosoSv ? levelWords(meta) : (words ? words.call(this, meta) : levelWords(meta)); },
    async verify(page) { return (await page.evaluate(() => !!document.querySelector('[data-dk^="c3-s1-noso-"]'))) ? verifySv(page) : verify.call(this, page); },
  });
}

/* ---------------------------------------------------------------- S: the English page in Swedish */
const specOf = (id) => { const s = require(path.join(WG, 'data', 'noso', 'noso-sv-2-swedish.js')).SWEDISH[id]; if (!s) throw new Error(id + ': no Swedish texts'); return s; };
function swedify2(type) {
  const build = type.build, verify = type.verify;
  const { translateHtml } = require('./su-de-1-german.js');
  // the translator marks a translated page data-su-german; a Swedish page carries data-noso-sv instead
  const tr = (html, labels) => translateHtml(html, labels, type.id).replace(/ data-su-german="1"/, ' data-noso-sv="1"');
  // a type without onlyLocales stays without it (its own build refuses the languages it has no page for; G1-630 and G2-600
  // print German pages too, so a list would drop them)
  const add = type.onlyLocales ? { onlyLocales: [...new Set([...type.onlyLocales, 'sv'])] } : {};
  return Object.assign(type, add, {
    nosoSwedish: true,
    async verify(page) {
      const f = await verify.call(this, page);
      if (!(await page.evaluate(() => !!document.querySelector('[data-noso-sv]')))) return f;
      const checks = specOf(type.id).textChecks || [];
      const out = f.filter((m) => !checks.some((c) => c.drop.test(String(m))));
      for (const c of checks) {
        const got = await page.evaluate((sel) => { const e = document.querySelector(sel); return e ? e.textContent.replace(/\s+/g, ' ').trim() : null; }, c.selector);
        if (got !== c.sv) out.push(`the Swedish line ${c.selector} is not «${c.sv}» (got «${got}»)`);
      }
      return out;
    },
    build(args, ctx) {
      if (!isSv(args && args.locale)) return build.call(this, args, ctx);
      const spec = specOf(type.id);
      const restore = spec.swap ? spec.swap() : null;
      let out;
      try { out = build.call(this, { ...args, locale: 'en' }, ctx); } finally { if (restore) restore(); }
      const look = spec.html || ((h) => h);
      const labels = spec.labelsAt ? { ...spec.labels, ...spec.labelsAt(Number(args.difficulty) || 2) } : spec.labels;
      const sv = { ...out, bodyHtml: look(tr(out.bodyHtml, labels), Number(args.difficulty) || 2) };
      if (out.extraPages) sv.extraPages = out.extraPages.map((p) => ({ ...p, bodyHtml: look(tr(p.bodyHtml, labels), 0), ...(p.title ? { title: spec.labels[String(p.title).replace(/\s+/g, ' ').trim()] || p.title } : {}) }));
      return sv;
    },
  });
}

module.exports = { makeNoso2Type, withSwedish2, swedify2, MODES, WAITS };
