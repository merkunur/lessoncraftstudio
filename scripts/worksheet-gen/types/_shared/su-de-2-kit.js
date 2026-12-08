/**
 * su-de-2-kit.js — Batch SU-2 (German Sachunterricht Klasse 2, 2026-12-08): what the SU-2 pages add to SU-1's kit
 * (su-de-1-kit.js, imported unchanged): the names of the SU-2 drawings in code (su-de-2-art.js) a bank may give as
 * { svg: name } (registered into the kit's SVG map under names that start with s2-, which no SU-1 bank uses), and four
 * helpers: a row of picture cards to tick one of (picChoice), a card with a sentence and a box to write a number in
 * (numRow), a choice question whose options are shuffled (choose), and the in-page check for Klasse 2.
 */
'use strict';
const S = require('./su-de-1-kit.js');
const A2 = require('./su-de-2-art.js');

const { K, W, esc } = S;
const reg = {
  's2-haltestelle': (s) => A2.haltestelle(Math.round(s * 0.8)),
  's2-slalom': (s) => A2.parcours('slalom', Math.round(s * 0.9)),
  's2-bremsen': (s) => A2.parcours('bremsen', Math.round(s * 0.9)),
  's2-engstelle': (s) => A2.parcours('engstelle', Math.round(s * 0.9)),
  's2-luft-glas': (s) => A2.luft('glas', s),
  's2-luft-ballon': (s) => A2.luft('ballon', s),
  's2-luft-blasen': (s) => A2.luft('blasen', s),
  's2-rauchmelder': (s) => A2.rauchmelder(Math.round(s * 0.9)),
  's2-feuerloescher': (s) => A2.feuerloescher(Math.round(s * 0.85)),
  's2-notausgang': (s) => A2.notausgang(Math.round(s * 0.95)),
  's2-sammelstelle': (s) => A2.sammelstelle(Math.round(s * 0.85)),
  's2-ghs-flamme': (s) => A2.ghs('flamme', Math.round(s * 0.85)),
  's2-ghs-totenkopf': (s) => A2.ghs('totenkopf', Math.round(s * 0.85)),
  's2-ghs-ausrufezeichen': (s) => A2.ghs('ausrufezeichen', Math.round(s * 0.85)),
  's2-turm-breit': (s) => A2.turm('breit', s), 's2-turm-schmal': (s) => A2.turm('schmal', s),
  's2-turm-versetzt': (s) => A2.turm('versetzt', s), 's2-turm-gerade': (s) => A2.turm('gerade', s),
  schule: (s) => S.A.school(Math.round(s * 0.92)),
  ...Object.fromEntries(Object.keys(A2.LEGENDE).map((k) => ['s2-legende-' + k, (s) => A2.legende(k, Math.round(s * 0.9))])),
};
for (const k of ['wasser', 'saft', 'tee']) reg['s2-flasche-' + k] = (s) => A2.flasche({ drink: k }, s);
for (const k of ['ausrufezeichen', 'flamme', 'totenkopf']) reg['s2-flasche-' + k] = (s) => A2.flasche({ ghs: k }, s);
for (const [k, f] of Object.entries(reg)) { if (S.SVG[k] && !k.startsWith('s2-') && k !== 'schule') throw new Error('su-de-2-kit: ' + k + ' is an SU-1 drawing'); S.SVG[k] = f; }

/** a drawing in code placed as it is (its own size), as a picture of the page */
const art = (svg, style = '') => `<div data-dk-box style="line-height:0;flex-shrink:0${style ? ';' + style : ''}">${svg}</div>`;

/** a row of picture cards; the child ticks the one that is right. cards: [{ f?, html?, name, right }] in the order shown */
function picChoice({ cards, id, cardW, cardH, size, caption = true }) {
  const right = cards.find((c) => c.right);
  const inner = cards.map((c) => K.card(`${c.html || S.fig(c.f, size)}${caption ? S.word(c.name) : ''}${S.tickOpt(c.name, c.right, 28)}`,
    cardW, cardH, '', 'display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:8px 6px 10px;')).join('');
  return `<div data-c3-item="${id}" data-c3-key="${esc(right.name)}" style="display:flex;justify-content:space-between;width:${W}px">${inner}</div>`;
}
/** a card: a sentence (or html) on the left, a box for a number on the right; key = the number */
function numRow(html, key, id, h = 54, unit = '') {
  return K.card(`<div style="flex:1;display:flex;align-items:center;gap:10px">${html}</div><div data-c3-item="${id}" data-c3-key="${key}" style="display:flex;align-items:center;gap:6px">${S.numBox(40)}${unit ? S.word(unit) : ''}</div>`,
    W, h, '', 'display:flex;align-items:center;gap:10px;padding:0 14px;');
}
/** a question with its options as ticked words in a column or a row; the options are shuffled (right = index in opts) */
function choose(q, opts, right, id, rng, dir = 'row', size = 22, w = W) {
  const order = rng.shuffle(opts.map((o, i) => i));
  const long = opts.some((o) => o.length > 24);
  const d = long || dir === 'col' ? 'column' : 'row';
  return K.card(`<div style="display:flex;flex-direction:column;gap:7px">${S.sent(q, w - 40)}<div data-c3-item="${id}" data-c3-key="${esc(opts[right])}" style="display:flex;flex-direction:${d};gap:${d === 'row' ? 26 : 5}px;flex-wrap:wrap">${order.map((i) => K.opt(opts[i], i === right, '', size)).join('')}</div></div>`,
    w, 'auto', '', 'padding:9px 14px;');
}

module.exports = { ...S, A2, art, picChoice, numRow, choose };
