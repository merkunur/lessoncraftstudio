/**
 * su-de-2.js — the factory of Batch SU-2 (German Sachunterricht Klasse 2, Daily Teaching System, 2026-12-08): 27 German
 * pages G2-676 … G2-702 for the Klasse-2 lessons of scripts/units/year/design.de.sachunterricht.json that no
 * German-published type teaches. One mode each: su-de-2-modes.js + su-de-2-modes-3.js (pictures all exist) and
 * su-de-2-modes-2.js (they waited for drawings; since art batch B, 2026-12-08, they draw the page drawings of the
 * colour-art overlay, and WAITS is empty). The kit is
 * su-de-2-kit.js (SU-1's kit, imported unchanged, plus the SU-2 drawings in code su-de-2-art.js); every word and fact is
 * in data/sach/su-de-2.js. German only; themeless; PDF; three levels; a teacher's page with the key and the facts
 * follows. Gate: qa/verify-su-de-2.js.
 */
'use strict';
const DK = require('./dk-kinder.js');
const S = require('./su-de-2-kit.js');
const M1 = require('./su-de-2-modes.js');
const M2 = require('./su-de-2-modes-2.js');
const M3 = require('./su-de-2-modes-3.js');

const MODES = Object.assign({}, M1.MODES, M3.MODES, M2.MODES);
/** the modes whose pages carry drawing slots (never published before the drawings exist). Empty since art batch B
 *  (2026-12-08): medien, ort, parcours, loesen, muell, wiese and bauen draw their page drawings (su-de-1-kit.js fig { art }) */
const WAITS = new Set([]);

function makeSuDe2Type({ id, slug, mode, exerciseType, i18n, printTitle }) {
  if (!MODES[mode]) throw new Error('su-de-2: unknown mode ' + mode);
  return {
    id, slug, gradeBand: 'G2', assetClass: 'icon-placement', exerciseType,
    themeAxis: { applicable: false },
    onlyLocales: ['de'],
    difficulty: { 1: {}, 2: {}, 3: {} },
    i18n,
    ...(printTitle ? { printTitle } : {}),
    s1Mode: mode,
    s1Waits: WAITS.has(mode),
    // (the Sachunterricht check cards: scripts/assessments builds each unit check from them; the page itself is untouched)
    ...require('./de-checks.js').hooks(id),
    build({ difficulty: lv, locale }, ctx) {
      const L = String(locale || 'en').slice(0, 2);
      if (L !== 'de') throw new Error(`${id}: printed in German only (no ${locale} page; the type teaches a German Sachunterricht lesson)`);
      const level = Number(lv) || 2;
      S.startPage(ctx.seedVariant || ctx.variant || 1);
      const out = MODES[mode](level, ctx.rng, ctx);
      return {
        bodyHtml: `<style>${DK.CSS}${S.CSS}</style><div class="dk-root" data-ws-content data-dk="c3-s1-${mode}" data-c3-level="${level}" style="justify-content:space-between;gap:9px">${out.html}</div>`,
        meta: { mode, level, ...out.meta },
        ...(out.extraPages ? { extraPages: out.extraPages } : {}),
      };
    },
    levelSetWords(meta) { return Object.entries(meta).filter(([k]) => !['mode', 'level', 'slots', 'art'].includes(k)).flatMap(([k, v]) => [].concat(v).map((x) => k + ':' + x)); },
    async verify(page) {
      return [].concat(await page.evaluate(DK.dkVerifyInPage), await page.evaluate(S.K.c3VerifyInPage), await page.evaluate(S.s1VerifyInPage));
    },
  };
}

module.exports = { makeSuDe2Type, MODES, WAITS };
