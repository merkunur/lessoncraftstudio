/**
 * lit-de-litb.js — the factory of Batch DE-LIT-B (German Deutsch Klasse 1-3, Daily Teaching System G5b, 2026-12-16):
 * the German pages of the Klasse 1-3 additions of the adapted German year (docs/daily-teaching-system/year/
 * YEAR-ADAPT.de.literacy.md §3-§5, frontend/content/units/lists/de-literacy-add.json):
 *   German twins of English/Swedish pages (one German page per lesson; the English page teaches a US text kind or
 *   spelling): G1-903 Wortabstände · G2-887 Geschichte oder Sachtext · G2-888 Anfang und Schluss · G2-889 zwei Fassungen
 *   eines Märchens · G2-890 Wörterbuch · G3-970 Redensarten · G3-971 Bindewörter · G3-972 Abc bis zum dritten Buchstaben ·
 *   G3-973 Wörter klären · G3-974 Stichwörter · G3-975 Karte, Schaubild, Text · G3-976 Zuhören · G3-977 Satzanfänge ·
 *   G3-978 Fabeln · G3-979 Märchen, Fabel oder Sage · G3-980 Orte · G3-981 zwei Bücher · G3-982 Lesetagebuch;
 *   the new German lessons (NEEDS de-lit-6 … de-lit-11): G2-891 -el/-er/-en · G2-892 Erweiterungsprobe · G3-983 Elfchen ·
 *   G3-984 -ig/-lich · G3-985 Nomentreppe · G3-986 Sprachen vergleichen.
 * The modes live in lit-de-litb-1.js (G1-903 … G3-974) and lit-de-litb-2.js (G3-975 … G3-986); every text and fact in
 * data/literacy/lit-de-litb.js. The page kit is the DE-3c kit (lit-de-3c-kit.js, lit-de-3c-1.js), required read-only (no
 * file of DE-3c is edited); the root carries data-dk="c3-lb-<mode>", so DE-3c's in-page check (one right option per
 * closed item, texts inside their boxes, the teacher's page) and dk-kinder's (the stack 620-740, no collisions) both run.
 * German only (another locale refuses); themeless; PDF only (no screen version). Gate: qa/verify-de-lit-b.js.
 */
'use strict';
const DK = require('./dk-kinder.js');
const K = require('./lit-de-3c-kit.js');
const M3 = require('./lit-de-3c-1.js');
const L1 = require('./lit-de-litb-1.js');
const L2 = require('./lit-de-litb-2.js');

const MODES = Object.assign({}, L1.MODES, L2.MODES);
/** the planner pages (no closed item; the same on every copy of a level) */
const TEMPLATE_MODES = new Set(['buecher', 'lesetagebuch']);

/** makeLitDeLitbType({ id, slug, mode, gradeBand, exerciseType, i18n, printTitle }) */
function makeLitDeLitbType({ id, slug, mode, gradeBand, exerciseType, i18n, printTitle }) {
  if (!MODES[mode]) throw new Error('lit-de-litb: unknown mode ' + mode);
  return {
    id, slug, gradeBand: gradeBand || id.split('-')[0], assetClass: 'icon-placement', exerciseType,
    themeAxis: { applicable: false },
    onlyLocales: ['de'],
    difficulty: { 1: {}, 2: {}, 3: {} },
    i18n,
    ...(printTitle ? { printTitle } : {}),
    lbMode: mode,
    build({ difficulty: lv, locale }, ctx) {
      const L = String(locale || 'en').slice(0, 2);
      if (L !== 'de') throw new Error(`${id}: printed in German only (no ${locale} page; the type teaches a German Deutsch lesson)`);
      const level = Number(lv) || 2;
      // a page whose answers stand three times running in one place is drawn again (a child could read the place off)
      let out;
      for (let t = 0; t < 80; t++) { out = MODES[mode](level, ctx.rng, ctx); if (!placeRun(out.html)) break; }
      out.html = germanAlt(out.html);
      if (out.extraPages) out.extraPages = out.extraPages.map((p) => ({ ...p, bodyHtml: germanAlt(p.bodyHtml) }));
      return {
        bodyHtml: `<style>${DK.CSS}${K.CSS}${M3.CSS}${L1.CSS}</style><div class="dk-root" data-ws-content data-dk="c3-lb-${mode}" data-lb-level="${level}" style="justify-content:space-between;gap:9px">${out.html}</div>`,
        meta: { mode, level, ...out.meta },
        ...(out.extraPages ? { extraPages: out.extraPages } : {}),
      };
    },
    levelSetWords(meta) { return Object.entries(meta).filter(([k]) => !['mode', 'level'].includes(k)).flatMap(([k, v]) => [].concat(v).map((x) => k + ':' + x)); },
    async verify(page) {
      return [].concat(await page.evaluate(DK.dkVerifyInPage), await page.evaluate(K.c3VerifyInPage), await page.evaluate(L1.lbVerifyInPage));
    },
  };
}

/** the German word of a library picture (the vocabulary's singular; a picture the vocabulary does not name has its own) */
const ALT_OWN = { 'summer/ice_cream': 'Eis' };
let VOC = null;
function germanWord(p) {
  if (ALT_OWN[p]) return ALT_OWN[p];
  if (!VOC) VOC = require('../../lib/b2-common.js').vocab();
  const n = p.slice(p.lastIndexOf('/') + 1); const e = VOC[n] || VOC[n.replace(/_\d+$/, '')];
  if (!e || !e.de) throw new Error('lit-de-litb: the picture ' + p + ' has no German word');
  return e.de[0];
}
/** every <img alt="" data-c3-pic="p"> gets the German word of its picture */
function germanAlt(html) { return String(html).replace(/alt="" data-c3-pic="([^"]+)"/g, (m, p) => `alt="${germanWord(p.replace(/&amp;/g, '&'))}" data-c3-pic="${p}"`); }

/** true when the right options of the page's closed items (of one size) stand in the same place three times running */
function placeRun(html) {
  const byK = {};
  for (const chunk of String(html).split('data-c3-item=').slice(1)) {
    if (/^"[^"]*"[^>]*data-c3-multi/.test(chunk)) continue;
    const r = [...chunk.matchAll(/data-c3-right="([01])"/g)].map((m) => m[1]);
    if (r.length < 2) continue;
    (byK[r.length] = byK[r.length] || []).push(r.indexOf('1'));
  }
  return Object.values(byK).some((q) => q.some((p, i) => i >= 2 && p === q[i - 1] && p === q[i - 2]));
}

module.exports = { makeLitDeLitbType, MODES, TEMPLATE_MODES, placeRun, germanAlt };
