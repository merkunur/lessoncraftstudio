/**
 * lit-de-c4.js — the factory of Batch DE-LIT-C4 (German Deutsch Klasse 1-3 and Kita/Vorschule, Daily Teaching System
 * G5 C4, 2026-12-17): the German pages for the 79 curriculum lines of
 * C:\Users\rkgen\lcs-stage-d\stage-f\vorschule-de\c4\NEEDS-lit.md, each at the grade the line names. See
 * C:\Users\rkgen\lcs-stage-d\stage-f\vorschule-de\c4\lit\DESIGN.md for the lines each page serves.
 *   modes  lit-de-c4-k.js (Kita/Vorschule, Klasse 1, read-cover-write) · lit-de-c4-2.js (Klasse 2) · lit-de-c4-3.js (Klasse 3)
 *   parts  lit-de-c4-parts.js · drawings lit-de-c4-art.js · the C2 kit, parts and drawings only imported
 *   words, texts and facts  data/literacy/lit-de-c4-k.js, lit-de-c4-2.js, lit-de-c4-3.js
 * German only (`onlyLocales: ['de']`); themeless; PDF; three levels; a page for the teacher ("Für die Lehrkraft") with the
 * Lösung of every closed item, the text to read aloud and what counts in every writing or drawing task. The root is
 * data-dk="c3-lc-<mode>", so the DE-3c, DK and C2 in-page checks run unchanged. Gate: qa/verify-de-lit-c4.js.
 */
'use strict';
const DK = require('./dk-kinder.js');
const KIT = require('./lit-de-c2-kit.js');

/** the colours the code drawings of this family may use. Their svgs carry data-lcs-prim="ns-art", so qa/lints.js
 *  leaves their fills to this list, which the in-page verify below enforces (a fill or stroke outside it fails the page) */
const C4_PAL = ["#146B5E","#2B2622","#2E2A26","#2E6DA4","#3A3530","#4A443D","#4E8A3C","#7FB3D5","#8A8276","#8C5A2B","#B5432F","#B5651D","#C0392B","#C8BFAE","#D9661C","#D9D2C5","#DDEBE8","#E0A800","#E8DCC4","#F0E4CB","#F2784B","#F4C430","#F5E9D2","#F7F3EA","#FBE3D8","#FBE7A6","#FBF3E4","#FFF4EF","#FFFDF4","#FFFFFF"];
const full = (h) => (h.length === 4 ? '#' + h[1] + h[1] + h[2] + h[2] + h[3] + h[3] : h).toUpperCase();
const tagArt = (html) => html.replace(/<svg(?![^>]*data-lcs-prim)/g, '<svg data-lcs-prim="ns-art"');
const MODES = Object.assign({}, require('./lit-de-c4-k.js').MODES, require('./lit-de-c4-2.js').MODES, require('./lit-de-c4-3.js').MODES);

function makeLitC4Type({ id, slug, mode, band, exerciseType, i18n, skillSentence }) {
  if (!MODES[mode]) throw new Error('lit-de-c4: unknown mode ' + mode);
  const t = {
    id, slug, gradeBand: band, assetClass: 'icon-placement', exerciseType,
    themeAxis: { applicable: false },
    onlyLocales: ['de'],
    difficulty: { 1: {}, 2: {}, 3: {} },
    i18n,
    lcMode: mode,
    build({ difficulty: lv, locale }, ctx) {
      const L = String(locale || 'en').slice(0, 2);
      if (L !== 'de') throw new Error(`${id}: printed in German only (no ${locale} page; the type teaches a German Deutsch or Kita lesson)`);
      const level = Number(lv) || 2;
      KIT.S.startPage(ctx.seedVariant || ctx.variant || 1);
      KIT.start(level, band, ctx.rng);
      const out = MODES[mode](level, ctx.rng, ctx);
      return {
        bodyHtml: tagArt(`<style>${DK.CSS}${KIT.CSS}[data-dk^="c3-lc-"]>*{flex-shrink:0}[data-dk^="c3-lc-"]>[data-lc-fill]{flex-shrink:1}</style><div class="dk-root" data-ws-content data-dk="c3-lc-${mode}" data-lc-band="${band}" data-c3-level="${level}" style="justify-content:flex-start;gap:${out.gap || 10}px">${out.html}</div>`),
        meta: { mode, level, tasks: KIT.page().tasks.slice() },
        extraPages: out.extraPages,
      };
    },
    levelSetWords(meta) { return (meta.tasks || []).map((x) => 'task:' + x); },
    async verify(page) {
      const pal = await page.evaluate((P) => { const ok = new Set(P), f = []; document.querySelectorAll('svg[data-lcs-prim="ns-art"] [fill], svg[data-lcs-prim="ns-art"] [stroke]').forEach((el) => { for (const a of ['fill', 'stroke']) { let v = (el.getAttribute(a) || '').toUpperCase(); if (/^#[0-9A-F]{3}$/.test(v)) v = '#' + v[1] + v[1] + v[2] + v[2] + v[3] + v[3]; if (v.startsWith('#') && !ok.has(v)) f.push(`a drawing colour outside the family palette: ${a} ${v}`); } }); return f; }, C4_PAL);
      return [].concat(pal, await page.evaluate(DK.dkVerifyInPage), await page.evaluate(KIT.K.c3VerifyInPage), await page.evaluate(KIT.lcVerifyInPage));
    },
  };
  if (skillSentence) t.skillSentence = skillSentence;
  return t;
}

module.exports = { makeLitC4Type, MODES };
