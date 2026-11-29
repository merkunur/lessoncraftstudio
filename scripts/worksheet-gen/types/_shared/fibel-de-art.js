/**
 * fibel-de-art.js — the drawings of the Batch DE-1 German Klasse-1 pages (Daily Teaching System Stage F-3, 2026-11-29):
 * the people the library has no picture for (Mama, Papa, Oma, Opa, a child to colour), small pictograms (a hand for the
 * empty Lautgebärde box, a pencil, an eye), the symbols of the print-concepts page, and the composed scenes of the
 * listening pages. Pure functions that return SVG markup; nothing here reads a picture or the cache while the module
 * loads. The people are the published figure set of dk-social-k-art.js (person()), which is NOT edited.
 */
'use strict';
const TOK = require('../../primitives/_tokens.js');
const K = require('./dk-social-k-art.js');
const T = TOK.color;
const f1 = (n) => (Math.round(n * 10) / 10).toString();
const OUT = K.OUT;

/** an svg of w x h holding a person-set group; the people stand on y = h - 2 */
const svg = (w, h, body, attrs = '') => `<svg xmlns="http://www.w3.org/2000/svg" width="${f1(w)}" height="${f1(h)}" viewBox="0 0 ${f1(w)} ${f1(h)}" style="display:block;overflow:visible"${attrs ? ' ' + attrs : ''}>${body}</svg>`;

/**
 * The people a word names. Each is drawn to fit w x h (feet on the bottom), with the cues a six-year-old reads:
 *   mama  a young woman holding a small child by the hand        papa  a young man holding a small child by the hand
 *   oma   an old woman: grey hair in a bun, glasses              opa   an old man: grey hair round a bald top, glasses, beard
 *   kind  one child (girl or boy by `o.boy`), any clothes        girl  a girl in a WHITE dress (a page asks to colour it)
 */
function people(kind, w, h, o = {}) {
  const ground = h - 2;
  const adultS = (h - 6) / 100, childS = (h - 6) / 100;
  let body = '';
  if (kind === 'mama' || kind === 'papa') {
    const s = adultS, cs = s * 0.92;
    const ax = w * 0.38, cx = w * 0.74;
    const adult = kind === 'mama'
      ? { age: 'adult', skin: o.skin || 's2', hair: 'long', hairColor: o.hairColor || 'brown', top: o.top || 'coral', bottom: 'skirt', bottomColor: 'navy', mood: 'smile', s, x: ax, y: ground }
      : { age: 'adult', skin: o.skin || 's3', hair: 'short', hairColor: o.hairColor || 'dark', top: o.top || 'blue', bottom: 'pants', bottomColor: 'denim', mood: 'smile', s, x: ax, y: ground };
    const kid = { age: 'child', skin: adult.skin, hair: o.kidHair || 'pony', hairColor: adult.hairColor, top: 'yellow', bottom: 'pants', bottomColor: 'denim', mood: 'smile', s: cs, x: cx, y: ground };
    // the two hold hands: the adult's right hand and the child's left hand meet between them
    const pa = K.person(adult), pk = K.person(kid);
    const meetX = (pa.shoulder('r')[0] + pk.shoulder('l')[0]) / 2, meetY = Math.max(pa.shoulder('r')[1], pk.shoulder('l')[1]) + 24 * s;
    adult.ra = K.reachTo({ ...pa, s }, 'r', meetX, meetY, 3);
    kid.la = K.reachTo({ ...pk, s: cs }, 'l', meetX, meetY, 3);
    body = K.person(kid).svg + K.person(adult).svg;
  } else if (kind === 'oma' || kind === 'opa') {
    const s = adultS * 1.02, x = w / 2;
    const p = kind === 'oma'
      ? { age: 'elder', skin: o.skin || 's1', hair: 'bun', hairColor: 'grey', glasses: true, top: o.top || 'lilac', bottom: 'skirt', bottomColor: 'brown', mood: 'smile', s, x, y: ground }
      : { age: 'elder', skin: o.skin || 's2', hair: 'bald', hairColor: 'grey', glasses: true, beard: true, top: o.top || 'green', bottom: 'pants', bottomColor: 'khaki', mood: 'smile', s, x, y: ground };
    body = K.person(p).svg;
  } else if (kind === 'girl') {
    const s = childS * 1.45, x = w / 2;
    body = K.person({ age: 'child', skin: o.skin || 's2', hair: 'braids', hairColor: o.hairColor || 'brown', top: '#FFFFFF', bottom: 'dress', mood: 'smile', s, x, y: ground }).svg;
  } else if (kind === 'kind') {
    const s = childS * 1.45, x = w / 2;
    body = K.person({ age: 'child', skin: o.skin || 's3', hair: o.boy ? 'short' : 'pony', hairColor: o.hairColor || 'dark', top: o.top || 'teal', bottom: o.boy ? 'pants' : 'skirt', bottomColor: o.boy ? 'denim' : 'navy', mood: o.mood || 'smile', s, x, y: ground, ...(o.la ? { la: o.la } : {}), ...(o.ra ? { ra: o.ra } : {}), ...(o.turn ? { turn: o.turn } : {}), ...(o.look ? { look: o.look } : {}) }).svg;
  } else throw new Error('fibel-de-art: no person ' + kind);
  return svg(w, h, body, `data-fd-people="${kind}" data-lcs-prim="sk-art"`);
}

/** a small open hand (the empty Lautgebärde box carries it as its only sign) */
function hand(px) {
  const s = px / 40;
  const fingers = [[-11, -4, 13], [-4, -9, 17], [3, -9, 18], [10, -6, 15]].map(([x, y, l]) => `<rect x="${f1(x - 3)}" y="${f1(y - l)}" width="6" height="${f1(l + 6)}" rx="3" fill="#FFFFFF" stroke="${T.grid}" stroke-width="1.6"/>`).join('');
  const body = `<g transform="translate(${f1(px / 2)} ${f1(px * 0.72)}) scale(${f1(s)})">${fingers}<path d="M-15,-2 Q-17,14 -4,17 L8,17 Q16,14 15,-2 Z" fill="#FFFFFF" stroke="${T.grid}" stroke-width="1.6"/><path d="M-15,4 Q-24,-2 -21,-9 Q-17,-10 -12,-1" fill="#FFFFFF" stroke="${T.grid}" stroke-width="1.6"/></g>`;
  return svg(px, px, body, 'data-fd-hand="1"');
}

/** a dot the child starts a line from */
const dotSvg = (px = 12, c = T.coral) => svg(px, px, `<circle cx="${f1(px / 2)}" cy="${f1(px / 2)}" r="${f1(px / 2 - 1)}" fill="${c}"/>`);

/** the three print-concept symbols: a point (Buchstabe), a box (Wort), a train with wagons (Satz) */
function conceptSymbol(kind, px) {
  const h = px;
  if (kind === 'buchstabe') return svg(px, h, `<circle cx="${f1(px / 2)}" cy="${f1(h / 2)}" r="${f1(px * 0.16)}" fill="${T.ink}"/>`, 'data-fd-symbol="buchstabe"');
  if (kind === 'wort') return svg(px, h, `<rect x="${f1(px * 0.18)}" y="${f1(h * 0.28)}" width="${f1(px * 0.64)}" height="${f1(h * 0.44)}" rx="4" fill="#FFFFFF" stroke="${T.ink}" stroke-width="2.4"/>`, 'data-fd-symbol="wort"');
  // the train: an engine and two wagons on wheels (a sentence = words joined)
  const W = px * 2.2, y0 = h * 0.3, bh = h * 0.38;
  const car = (x, w, c) => `<rect x="${f1(x)}" y="${f1(y0)}" width="${f1(w)}" height="${f1(bh)}" rx="3" fill="${c}" stroke="${T.ink}" stroke-width="2"/>` + [x + w * 0.25, x + w * 0.75].map((cx) => `<circle cx="${f1(cx)}" cy="${f1(y0 + bh + 4)}" r="4" fill="${T.ink}"/>`).join('');
  return svg(W, h, car(2, W * 0.3, T.coral) + `<rect x="${f1(W * 0.16)}" y="${f1(y0 - 9)}" width="7" height="9" fill="${T.ink}"/>` + car(W * 0.36, W * 0.28, '#FFFFFF') + car(W * 0.69, W * 0.28, '#FFFFFF') + `<line x1="${f1(W * 0.32)}" y1="${f1(y0 + bh * 0.6)}" x2="${f1(W * 0.36)}" y2="${f1(y0 + bh * 0.6)}" stroke="${T.ink}" stroke-width="2"/><line x1="${f1(W * 0.64)}" y1="${f1(y0 + bh * 0.6)}" x2="${f1(W * 0.69)}" y2="${f1(y0 + bh * 0.6)}" stroke="${T.ink}" stroke-width="2"/>`, 'data-fd-symbol="satz"');
}

/**
 * A rose (G1-686: Die Ro-se ist ro-sa / li-la): a round head of petals in the colour, a green stem with two leaves.
 * pink = rosa, lilac = lila; the two differ only by their colour (the sentence decides which one is meant).
 */
const ROSE = { pink: ['#F7BCD3', '#E98AB0', '#C9638F'], lilac: ['#D9C6EE', '#A88AD0', '#7F5FB0'] };
function rose(colour, px) {
  const [light, mid, dark] = ROSE[colour];
  const w = px, h = px, cx = w / 2, hy = h * 0.3, r = h * 0.22;
  const stem = `<path d="M${f1(cx)} ${f1(hy + r * 0.8)} C${f1(cx - w * 0.05)} ${f1(h * 0.62)} ${f1(cx + w * 0.04)} ${f1(h * 0.8)} ${f1(cx)} ${f1(h - 3)}" fill="none" stroke="#4E8B3A" stroke-width="${f1(w * 0.05)}" stroke-linecap="round"/>`;
  const leaf = (x, y, dir) => `<path d="M${f1(x)} ${f1(y)} q${f1(dir * w * 0.18)} ${f1(-h * 0.11)} ${f1(dir * w * 0.27)} ${f1(h * 0.01)} q${f1(-dir * w * 0.12)} ${f1(h * 0.1)} ${f1(-dir * w * 0.27)} ${f1(-h * 0.01)} Z" fill="#6BB36B" stroke="${OUT}" stroke-width="1.4" stroke-linejoin="round"/>`;
  const petals = [[-0.62, 0.12], [0.62, 0.12], [-0.4, -0.5], [0.4, -0.5], [0, 0.6]].map(([dx, dy]) => `<circle cx="${f1(cx + dx * r)}" cy="${f1(hy + dy * r)}" r="${f1(r * 0.64)}" fill="${mid}" stroke="${OUT}" stroke-width="1.4"/>`).join('');
  const heart = `<circle cx="${f1(cx)}" cy="${f1(hy)}" r="${f1(r * 0.62)}" fill="${light}" stroke="${OUT}" stroke-width="1.4"/><path d="M${f1(cx - r * 0.32)} ${f1(hy + r * 0.05)} q${f1(r * 0.3)} ${f1(-r * 0.45)} ${f1(r * 0.55)} ${f1(-r * 0.05)} q${f1(-r * 0.05)} ${f1(r * 0.3)} ${f1(-r * 0.34)} ${f1(r * 0.22)}" fill="none" stroke="${dark}" stroke-width="1.6" stroke-linecap="round"/>`;
  return svg(w, h, stem + leaf(cx, h * 0.64, -1) + leaf(cx, h * 0.76, 1) + petals + heart, `data-lcs-prim="sk-art" data-fd-rose="${colour}"`);
}
/** a snake for the s that hisses (G1-684): a green wavy body, a head with an eye and a forked tongue (px x px*0.62) */
function snake(px) {
  const w = px, h = px * 0.62;
  const body = `<path d="M${f1(w * 0.06)} ${f1(h * 0.72)} C${f1(w * 0.2)} ${f1(h * 0.2)} ${f1(w * 0.34)} ${f1(h * 1.0)} ${f1(w * 0.5)} ${f1(h * 0.5)} S${f1(w * 0.68)} ${f1(h * 0.18)} ${f1(w * 0.76)} ${f1(h * 0.46)}" fill="none" stroke="${OUT}" stroke-width="${f1(w * 0.15)}" stroke-linecap="round"/><path d="M${f1(w * 0.06)} ${f1(h * 0.72)} C${f1(w * 0.2)} ${f1(h * 0.2)} ${f1(w * 0.34)} ${f1(h * 1.0)} ${f1(w * 0.5)} ${f1(h * 0.5)} S${f1(w * 0.68)} ${f1(h * 0.18)} ${f1(w * 0.76)} ${f1(h * 0.46)}" fill="none" stroke="#6BB36B" stroke-width="${f1(w * 0.11)}" stroke-linecap="round"/>`;
  const head = `<ellipse cx="${f1(w * 0.8)}" cy="${f1(h * 0.42)}" rx="${f1(w * 0.11)}" ry="${f1(h * 0.15)}" fill="#6BB36B" stroke="${OUT}" stroke-width="1.4"/><circle cx="${f1(w * 0.83)}" cy="${f1(h * 0.36)}" r="${f1(w * 0.025)}" fill="${OUT}"/>`;
  const tongue = `<path d="M${f1(w * 0.9)} ${f1(h * 0.46)} L${f1(w * 0.97)} ${f1(h * 0.5)} M${f1(w * 0.97)} ${f1(h * 0.5)} L${f1(w * 0.99)} ${f1(h * 0.42)} M${f1(w * 0.97)} ${f1(h * 0.5)} L${f1(w * 0.99)} ${f1(h * 0.58)}" stroke="#D9534F" stroke-width="1.6" stroke-linecap="round"/>`;
  return svg(w, h, body + head + tongue, 'data-lcs-prim="sk-art" data-fd-snake="1"');
}
module.exports = { people, hand, dotSvg, conceptSymbol, rose, snake, svg, f1, OUT };
