/**
 * su-de-3-kit.js — Batch SU-3 (German Sachunterricht Klasse 3, 2026-12-08): what the SU-3 pages add to the kit of SU-2
 * (su-de-2-kit.js, itself SU-1's kit; both imported unchanged): the names of the SU-3 drawings in code (su-de-3-art.js
 * and three bicycle signs of primitives/road-sign.js) a bank may give as { svg: name } (registered into the kit's SVG
 * map under names that start with s3-, which no SU-1 or SU-2 bank uses), a table of cells (grid), a box for a word or
 * a letter beside a sentence (letterRow) and the in-page check for Klasse 3.
 */
'use strict';
const S = require('./su-de-2-kit.js');
const A3 = require('./su-de-3-art.js');
const { roadSign } = require('../../primitives/road-sign.js');

const { K, W, esc } = S;
/** a road sign of the primitive, named for the page check and with a German label */
const sign = (o, name) => (s) => roadSign({ ...o, s: Math.round(s * 0.86) }).svg.replace('<svg ', `<svg data-s1-icon="${name}" `).replace('aria-label="road sign"', 'aria-label="Verkehrszeichen"');
const reg = {
  's3-muenze': (s) => S.A2.coin('1 €', (s * 0.82) / 23.25),
  's3-waschbrett': (s) => A3.waschbrett(s),
  's3-rauchverbot': (s) => A3.rauchverbot(Math.round(s * 0.9)),
  's3-zeichen-radweg': sign({ shape: 'circle', rim: 'white', field: 'blue', glyph: 'bicycle' }, 'zeichen-radweg'),
  's3-zeichen-radverbot': sign({ shape: 'circle', rim: 'red', field: 'white', glyph: 'bicycle' }, 'zeichen-radverbot'),
  's3-zeichen-radachtung': sign({ shape: 'triUp', field: 'white', glyph: 'bicycle' }, 'zeichen-radachtung'),
  ...Object.fromEntries(['batterie', 'lampe', 'schalter-auf', 'schalter-zu'].map((k) => ['s3-schalt-' + k, (s) => A3.zeichen(s, k)])),
  ...Object.fromEntries(['zu', 'auf', 'luecke', 'ohne'].map((k) => ['s3-kreis-' + k, (s) => A3.stromkreis(s, k)])),
  ...Object.fromEntries(['klein', 'gross'].map((k) => ['s3-auge-' + k, (s) => A3.augeKlein(s, k)])),
  ...Object.fromEntries(Object.keys(A3.ZEICHEN).map((k) => ['s3-karte-' + k, (s) => A3.kartenzeichen(Math.round(s * 0.8), k)])),
};
for (const [k, f] of Object.entries(reg)) { if (S.SVG[k]) throw new Error('su-de-3-kit: ' + k + ' is already a drawing'); S.SVG[k] = f; }

/** a table: a head row and rows of cells (html); widths in px */
function grid({ head, rows, widths, rowH = 50, headH = 40, attrs = '' }) {
  const cell = (h, w, bold) => `<div style="width:${w}px;display:flex;align-items:center;justify-content:center;text-align:center;${bold ? 'font-weight:800;' : ''}">${h}</div>`;
  const total = widths.reduce((a, b) => a + b, 0);
  const hd = K.card(head.map((h, i) => cell(h, widths[i], true)).join(''), total + 24, headH, '', 'display:flex;align-items:center;padding:0 12px;', 'l2-card l2-cream');
  return `<div ${attrs} style="display:flex;flex-direction:column;gap:5px">${hd}${rows.map((r) => K.card(r.map((h, i) => cell(h, widths[i], i === 0)).join(''), total + 24, rowH, '', 'display:flex;align-items:center;padding:0 12px;')).join('')}</div>`;
}
/** a card: a sentence on the left, a box to write a short answer (a letter, a word, a number) on the right */
function letterRow(text, key, id, h = 52, boxW = 44, unit = '') {
  return K.card(`<div style="flex:1;display:flex;align-items:center">${S.sent(text, W - boxW - 90)}</div><div data-c3-item="${id}" data-c3-key="${esc(String(key))}" style="display:flex;align-items:center;gap:6px"><div class="s1-numbox" data-dk-box data-s1-num="1" style="width:${boxW}px;height:40px"></div>${unit ? S.word(unit) : ''}</div>`,
    W, h, '', 'display:flex;align-items:center;gap:10px;padding:0 14px;');
}

module.exports = { ...S, A3, grid, letterRow };
