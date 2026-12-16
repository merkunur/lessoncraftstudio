/**
 * su-de-k.js — the factory of Batch DE-SU-A (German Vorschule Sachthemen, Daily Teaching System, 2026-12-16): eighteen
 * German Vorschule pages K-960 … K-977 for the NEEDS rows de-su-1 … de-su-18 of
 * docs/daily-teaching-system/year/YEAR-ADAPT.de.sachunterricht.md (the Vorschule lessons no German page taught). One mode
 * each (su-de-k-modes.js); the kit of batch SU-1 (su-de-1-kit.js), the drawings in code su-de-k-art.js, every word and
 * fact data/sach/su-de-k.js. German only; themeless; PDF; three levels that are three different pages; a page for the
 * adults ("Für die Erwachsenen") with the key, the facts and the safety rule follows. Gate: qa/verify-de-su-a.js.
 */
'use strict';
const DK = require('./dk-kinder.js');
const S = require('./su-de-1-kit.js');
const { MODES } = require('./su-de-k-modes.js');

function makeSuDeKType({ id, slug, mode, exerciseType, i18n }) {
  if (!MODES[mode]) throw new Error('su-de-k: unknown mode ' + mode);
  return {
    id, slug, gradeBand: 'K', assetClass: 'icon-placement', exerciseType,
    themeAxis: { applicable: false },
    onlyLocales: ['de'],
    difficulty: { 1: {}, 2: {}, 3: {} },
    i18n,
    skMode: mode,
    build({ difficulty: lv, locale }, ctx) {
      const L = String(locale || 'en').slice(0, 2);
      if (L !== 'de') throw new Error(`${id}: printed in German only (no ${locale} page; the type teaches a German Vorschule lesson)`);
      const level = Number(lv) || 2;
      S.startPage(ctx.seedVariant || ctx.variant || 1);
      const out = MODES[mode](level, ctx.rng, ctx);
      return {
        bodyHtml: `<style>${DK.CSS}${S.CSS}[data-dk^="c3-s1-k-"]>*{flex-shrink:0}</style><div class="dk-root" data-ws-content data-dk="c3-s1-k-${mode}" data-c3-level="${level}" style="justify-content:flex-start;gap:10px">${out.html}</div>`,
        meta: { mode, level, ...out.meta },
        ...(out.extraPages ? { extraPages: out.extraPages } : {}),
      };
    },
    levelSetWords(meta) { return Object.entries(meta).filter(([k]) => !['mode', 'level'].includes(k)).flatMap(([k, v]) => [].concat(v).map((x) => k + ':' + x)); },
    async verify(page) {
      return [].concat(await page.evaluate(DK.dkVerifyInPage), await page.evaluate(S.K.c3VerifyInPage), await page.evaluate(S.s1VerifyInPage));
    },
  };
}

module.exports = { makeSuDeKType, MODES };
