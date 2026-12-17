/**
 * lit-de-c2-art.js — the drawings in code of Batch DE-LIT-C2 (2026-12-17): a children's web page on paper (menu, search
 * field, picture with caption, text with links, back arrow), a hit list of a children's search engine, a tally
 * (Strichliste with bundles of five), handwriting samples in the VA school script with one fault each, comic panels.
 * All of them are HTML/SVG made here; no library picture is changed.
 */
'use strict';
const KIT = require('./lit-de-c2-kit.js');
const CW = require('../../templates/components-b6/cursive-writing.js');

const { T, esc } = KIT;
const BLUE = '#2E6DA4';

/** a magnifier glass (search) */
const lens = (s = 16) => `<svg width="${s}" height="${s}" viewBox="0 0 16 16" data-c3-icon="lupe"><circle cx="6.5" cy="6.5" r="4.6" fill="none" stroke="${T.ink}" stroke-width="2"/><path d="M10 10 L14.5 14.5" stroke="${T.ink}" stroke-width="2.4" stroke-linecap="round"/></svg>`;
/** the back arrow of a browser */
const backArrow = (s = 18) => `<svg width="${s}" height="${s}" viewBox="0 0 18 18" data-c3-icon="zurueck"><path d="M15 9 H4 M8.5 4 L3.5 9 L8.5 14" fill="none" stroke="${T.ink}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
/** a callout letter (A, B, C, D) in a circle, to name a part of the page */
const callout = (L, part = '') => `<span data-lc-callout="${L}" data-lc-part="${part}" style="display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:50%;background:#C0392B;color:#fff;font-family:'Baloo 2',cursive;font-weight:700;font-size:14px;flex-shrink:0">${L}</span>`;

/**
 * a page of a children's encyclopaedia on a screen. o: { site, title, menu: [..], search: '' | text, pic, caption,
 * paras: [[text | { link: text }] …], calls: { menu, search, caption, link } (letters), back: true, w }
 */
function webPage(o) {
  const w = o.w || KIT.W;
  const c = o.calls || {};
  const menu = `<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">${c.menu ? callout(c.menu, 'menu') : ''}${o.menu.map((m) => `<span style="font-family:'Nunito',sans-serif;font-weight:800;font-size:14px;line-height:18px;padding:2px 9px;border-radius:6px;background:${T.tealSoft || '#DDEBE8'};color:${T.ink}">${esc(m)}</span>`).join('')}</div>`;
  const search = `<div style="display:flex;align-items:center;gap:6px">${c.search ? callout(c.search, 'search') : ''}<div style="display:flex;align-items:center;gap:6px;border:2px solid ${T.ink};border-radius:14px;padding:1px 8px;width:${Math.min(210, w * 0.32)}px;height:24px;box-sizing:border-box;background:#fff"><span style="font-family:'Nunito',sans-serif;font-weight:700;font-size:13px;color:${o.search ? T.ink : '#8A8276'};white-space:nowrap;overflow:hidden">${esc(o.search || 'Suchen …')}</span><span style="margin-left:auto;line-height:0">${lens(15)}</span></div></div>`;
  const bar = `<div style="display:flex;align-items:center;gap:8px;padding:5px 10px;background:#F5E9D2;border-bottom:2px solid ${T.ink}">${o.back ? `<span style="line-height:0;display:inline-flex;align-items:center;gap:4px">${c.back ? callout(c.back, 'back') : ''}${backArrow()}</span>` : ''}<span style="font-family:'Nunito',sans-serif;font-weight:800;font-size:13px;color:#3A3530;background:#fff;border-radius:10px;padding:1px 10px">${esc(o.site)}</span></div>`;
  const para = (p) => p.map((x) => (typeof x === 'string' ? esc(x) : `<span data-lc-link="${esc(x.link)}" style="color:${BLUE};text-decoration:underline;font-weight:800">${esc(x.link)}</span>`)).join('');
  const textW = o.pic ? w - 16 - 120 - 24 : w - 24;
  const body = `<div style="display:flex;gap:12px;padding:8px 10px">${o.pic ? `<div style="display:flex;flex-direction:column;align-items:center;gap:3px;width:120px;flex-shrink:0">${KIT.fig(o.pic, o.picSize || 92)}<div style="display:flex;align-items:center;gap:4px">${c.caption ? callout(c.caption, 'caption') : ''}<span style="font-family:'Nunito',sans-serif;font-weight:700;font-style:italic;font-size:12px;line-height:15px;color:#3A3530">${esc(o.caption || '')}</span></div></div>` : ''}<div style="display:flex;flex-direction:column;gap:5px;width:${textW}px">${o.title ? `<div style="font-family:'Baloo 2',cursive;font-weight:700;font-size:19px;line-height:22px;color:${T.teal}">${esc(o.title)}</div>` : ''}${o.paras.map((p) => `<div style="font-family:'Nunito',sans-serif;font-weight:600;font-size:15px;line-height:21px;color:${T.ink}">${para(p)}</div>`).join('')}${c.link ? `<div style="display:flex;align-items:center;gap:6px">${callout(c.link, 'link')}<span style="font-family:'Nunito',sans-serif;font-weight:700;font-size:12px;color:#3A3530">(unterstrichenes, blaues Wort)</span></div>` : ''}</div></div>`;
  return `<div data-dk-box data-lc-web="1" style="width:${w}px;box-sizing:border-box;border:2px solid ${T.ink};border-radius:10px;overflow:hidden;background:#fff;flex-shrink:0">${bar}<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:5px 10px;border-bottom:1px solid #C8BFAE">${menu}${search}</div>${body}</div>`;
}

/** a hit list: [{ t, site, s, ad }] with a letter for each hit */
function hitList(hits, w = KIT.W) {
  const one = (h, i) => `<div data-lc-hit="${h.kind || ''}" style="display:flex;gap:8px;align-items:flex-start;padding:5px 10px;${i ? 'border-top:1px solid #C8BFAE;' : ''}"><span style="font-family:'Baloo 2',cursive;font-weight:700;font-size:16px;color:${T.teal};width:16px">${'ABCD'[i]}</span><div style="display:flex;flex-direction:column;gap:1px;width:${w - 60}px">` +
    `<div style="display:flex;align-items:center;gap:6px">${h.ad ? `<span style="font-family:'Nunito',sans-serif;font-weight:800;font-size:11px;line-height:14px;border:1.5px solid #8A8276;border-radius:4px;padding:0 4px;color:#3A3530">Anzeige</span>` : ''}<span style="font-family:'Nunito',sans-serif;font-weight:800;font-size:15px;line-height:19px;color:${BLUE};text-decoration:underline">${esc(h.t)}</span></div>` +
    `<span style="font-family:'Nunito',sans-serif;font-weight:700;font-size:12px;line-height:15px;color:#4E8A3C">${esc(h.site)}</span><span style="font-family:'Nunito',sans-serif;font-weight:600;font-size:14px;line-height:18px;color:${T.ink}">${esc(h.s)}</span></div></div>`;
  return `<div data-dk-box data-lc-hits="1" style="width:${w}px;box-sizing:border-box;border:2px solid ${T.ink};border-radius:10px;background:#fff;flex-shrink:0">${hits.map(one).join('')}</div>`;
}

/** a tally of n (bundles of five), drawn; stamped with n */
function tally(n, h = 26) {
  const parts = []; let x = 6;
  for (let i = 0; i < n; i++) {
    const inB = i % 5;
    if (inB === 4) { parts.push(`<path d="M${x - 4 * 7 - 3} ${h - 4} L${x - 4} 4" stroke="${T.ink}" stroke-width="2.2" stroke-linecap="round"/>`); x += 10; continue; }
    parts.push(`<path d="M${x} 3 L${x} ${h - 3}" stroke="${T.ink}" stroke-width="2.2" stroke-linecap="round"/>`); x += 7;
  }
  const w = Math.max(20, x + 2);
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" data-c3-icon="strichliste" data-lc-tally="${n}">${parts.join('')}</svg>`;
}

/** a handwriting sample: the sentence in the VA script with ONE fault (size | slant | gap | line | none), on a line */
let FACE = null;
/** the VA school font, once per page (before the first sample) */
const hwFace = () => { if (!FACE) FACE = CW.cwFontFace('de-va'); return FACE; };
function hwSample(sentence, fault, rng, w = 300) {
  const fam = CW.cwFamily('de-va');
  const words = sentence.split(' ');
  const sizes = [1, 1.45, 0.8, 1.3, 0.75, 1.35], rot = [-10, 9, -7, 12, -9, 8], dy = [-9, 7, -6, 9, -8, 6];
  const html = words.map((wd, i) => {
    let st = 'display:inline-block;';
    if (fault === 'size') st += `font-size:${Math.round(22 * sizes[i % 6])}px;`;
    if (fault === 'slant') st += `transform:skewX(${rot[i % 6]}deg);`;
    if (fault === 'line') st += `transform:translateY(${dy[i % 6]}px);`;
    return `<span style="${st}">${esc(wd)}</span>`;
  }).join(fault === 'gap' ? '' : '<span style="display:inline-block;width:12px"></span>');
  return `<div data-dk-box data-lc-hw="${fault}" style="width:${w}px;height:46px;box-sizing:border-box;border-bottom:2px solid #8A8276;display:flex;align-items:flex-end;padding:0 6px 4px;font-family:'${fam}',cursive;font-size:22px;line-height:30px;color:${T.ink};white-space:nowrap;overflow:hidden">${html}</div>`;
}

/** empty comic panels with a speech-bubble outline each, to draw in */
function panels(n, w, h) {
  const pw = Math.floor((w - (n - 1) * 8) / n);
  return `<div data-lc-open="1" style="display:flex;gap:8px">${Array.from({ length: n }, (_, i) => `<div data-dk-box style="position:relative;width:${pw}px;height:${h}px;box-sizing:border-box;border:2.5px solid ${T.ink};border-radius:6px;background:#fff"><span style="position:absolute;left:6px;top:3px;font-family:'Baloo 2',cursive;font-weight:700;font-size:14px;color:#8A8276">${i + 1}</span><svg width="${pw - 20}" height="40" style="position:absolute;left:10px;top:20px" data-c3-icon="blase"><path d="M6 4 H${pw - 32} Q${pw - 26} 4 ${pw - 26} 10 V24 Q${pw - 26} 30 ${pw - 32} 30 H30 L20 38 L22 30 H6 Q2 30 2 24 V10 Q2 4 6 4 Z" fill="none" stroke="#8A8276" stroke-width="1.8"/></svg></div>`).join('')}</div>`;
}

/** a dot card: n dots (1-6) in the pattern of a die; no numerals */
function dots(n, size = 60) {
  const P = { 1: [[2, 2]], 2: [[1, 1], [3, 3]], 3: [[1, 1], [2, 2], [3, 3]], 4: [[1, 1], [3, 1], [1, 3], [3, 3]], 5: [[1, 1], [3, 1], [2, 2], [1, 3], [3, 3]], 6: [[1, 1], [3, 1], [1, 2], [3, 2], [1, 3], [3, 3]] }[n];
  const u = size / 4;
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" data-c3-icon="dots" data-lc-dots="${n}"><rect x="1.5" y="1.5" width="${size - 3}" height="${size - 3}" rx="9" fill="#FFFFFF" stroke="${T.ink}" stroke-width="2"/>${P.map(([x, y]) => `<circle cx="${x * u}" cy="${y * u}" r="${size * 0.085}" fill="#C0392B"/>`).join('')}</svg>`;
}
/** a paper chain of n rings (alternating colours) */
function chain(n, ring = 26) {
  const step = ring * 0.72, w = Math.round(step * (n - 1) + ring + 4), h = Math.round(ring * 0.75 + 4);
  const cols = ['#C0392B', '#E0A800', '#2E6DA4', '#4E8A3C'];
  const r = Array.from({ length: n }, (_, i) => `<ellipse cx="${2 + ring / 2 + i * step}" cy="${h / 2}" rx="${ring / 2}" ry="${ring * 0.36}" fill="none" stroke="${cols[i % 4]}" stroke-width="4"/>`).join('');
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" data-c3-icon="kette" data-lc-rings="${n}">${r}</svg>`;
}
/**
 * a thing seen from above (Vogelperspektive): Tasse, Ball, Auto, Tisch, Topf, Bett. Every top view keeps the colours of
 * the library picture beside it (fix round 2026-12-17: a green car had a blue top view, a blue bed an orange one); its
 * main colour is stamped data-lc-col and the gate compares it with the colour it measures in the library picture. The
 * pot replaces the plate, which the library already draws from above.
 */
// all from the page palette (primitives/_tokens.js; qa/lints.js refuses another hex)
const TOP_COL = { tasse: '#E0A800', ball: '#FFFFFF', auto: '#4E8A3C', tisch: '#8C5A2B', topf: '#C0392B', bett: '#2E6DA4' };
const pentagon = (cx, cy, r, rot) => Array.from({ length: 5 }, (_, i) => { const a = ((rot + i * 72) * Math.PI) / 180; return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`; }).join(' ');
/** col: draw the shape in another object's colour (K-783 gives every option the right answer's colour, so the shape decides) */
function topView(kind, size = 64, col) {
  const s2 = size / 2, ink = T.ink, c = col || TOP_COL[kind], z = (k) => size * k;
  const patches = [0, 1, 2, 3, 4].map((i) => { const deg = -54 + i * 72, a = (deg * Math.PI) / 180; return `<polygon points="${pentagon(s2 + z(0.31) * Math.cos(a), s2 + z(0.31) * Math.sin(a), z(0.08), deg + 180)}" fill="#3A3530"/>`; }).join('');
  const wheels = [[0.12, 0.24], [0.8, 0.24], [0.12, 0.64], [0.8, 0.64]].map(([x, y]) => `<rect x="${z(x)}" y="${z(y)}" width="${z(0.08)}" height="${z(0.13)}" rx="2" fill="#3A3530"/>`).join('');
  const dotsB = [[0.36, 0.48], [0.6, 0.56], [0.42, 0.7], [0.62, 0.8], [0.34, 0.84]].map(([x, y]) => `<circle cx="${z(x)}" cy="${z(y)}" r="${z(0.025)}" fill="#FFFFFF"/>`).join('');
  const D = {
    tasse: `<rect x="${s2 - 4 + z(0.28)}" y="${s2 - 6}" width="${z(0.2)}" height="12" rx="5" fill="${c}" stroke="${ink}" stroke-width="2.5"/><circle cx="${s2 - 4}" cy="${s2}" r="${z(0.33)}" fill="${c}" stroke="${ink}" stroke-width="2.5"/><circle cx="${s2 - 4}" cy="${s2}" r="${z(0.24)}" fill="#8C5A2B"/>`,
    ball: `<circle cx="${s2}" cy="${s2}" r="${z(0.4)}" fill="${c}" stroke="${ink}" stroke-width="2.5"/><polygon points="${pentagon(s2, s2, z(0.12), -90)}" fill="#3A3530"/>${patches}`,
    auto: `${wheels}<rect x="${z(0.18)}" y="${z(0.1)}" width="${z(0.64)}" height="${z(0.8)}" rx="${z(0.14)}" fill="${c}" stroke="${ink}" stroke-width="2.5"/><rect x="${z(0.26)}" y="${z(0.24)}" width="${z(0.48)}" height="${z(0.15)}" rx="3" fill="#DDEBE8" stroke="${ink}" stroke-width="1.5"/><rect x="${z(0.26)}" y="${z(0.42)}" width="${z(0.48)}" height="${z(0.22)}" rx="3" fill="${c}" stroke="#3A3530" stroke-width="1.5"/><rect x="${z(0.26)}" y="${z(0.68)}" width="${z(0.48)}" height="${z(0.1)}" rx="3" fill="#DDEBE8" stroke="${ink}" stroke-width="1.5"/>`,
    tisch: `<rect x="${z(0.1)}" y="${z(0.22)}" width="${z(0.8)}" height="${z(0.56)}" rx="3" fill="${c}" stroke="${ink}" stroke-width="2.5"/><path d="M${z(0.16)} ${z(0.34)} H${z(0.84)} M${z(0.16)} ${z(0.5)} H${z(0.84)} M${z(0.16)} ${z(0.66)} H${z(0.84)}" stroke="#D9661C" stroke-width="1.5"/>`,
    topf: `<rect x="${z(0.04)}" y="${s2 - 5}" width="${z(0.92)}" height="10" rx="5" fill="${c}" stroke="${ink}" stroke-width="2.5"/><circle cx="${s2}" cy="${s2}" r="${z(0.36)}" fill="${c}" stroke="${ink}" stroke-width="2.5"/><circle cx="${s2}" cy="${s2}" r="${z(0.26)}" fill="none" stroke="#F2784B" stroke-width="2"/><circle cx="${s2}" cy="${s2}" r="${z(0.08)}" fill="#3A3530" stroke="${ink}" stroke-width="2"/>`,
    bett: `<rect x="${z(0.2)}" y="${z(0.04)}" width="${z(0.6)}" height="${z(0.92)}" rx="4" fill="${c}" stroke="${ink}" stroke-width="2.5"/><rect x="${z(0.29)}" y="${z(0.1)}" width="${z(0.42)}" height="${z(0.16)}" rx="5" fill="#FFFFFF" stroke="${ink}" stroke-width="1.8"/><rect x="${z(0.25)}" y="${z(0.34)}" width="${z(0.5)}" height="${z(0.56)}" rx="3" fill="#2E6DA4" stroke="${ink}" stroke-width="1.8"/>${dotsB}`,
  };
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" data-c3-icon="von-oben" data-lc-top="${kind}" data-lc-col="${c}">${D[kind]}</svg>`;
}
/** a thumb up (ja) or down (nein) in code (fix round 2026-12-17: a sad face read as "ja, traurig") */
function thumb(up, size = 40) {
  const k = size / 40, col = up ? '#4E8A3C' : '#C0392B';
  const g = `<rect x="${11 * k}" y="${17 * k}" width="${19 * k}" height="${17 * k}" rx="${4 * k}" fill="#FBE3D8" stroke="${T.ink}" stroke-width="2"/><rect x="${11 * k}" y="${5 * k}" width="${8 * k}" height="${16 * k}" rx="${4 * k}" fill="#FBE3D8" stroke="${T.ink}" stroke-width="2"/><path d="M${19 * k} ${22.5 * k} H${30 * k} M${19 * k} ${28 * k} H${30 * k}" stroke="${T.ink}" stroke-width="1.6"/>`;
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" data-c3-icon="daumen-${up ? 'hoch' : 'runter'}"><circle cx="${size / 2}" cy="${size / 2}" r="${size / 2 - 1.5}" fill="#FBF3E4" stroke="${col}" stroke-width="2.5"/><g${up ? '' : ` transform="rotate(180 ${size / 2} ${size / 2})"`}>${g}</g></svg>`;
}
/** the Davidstern (the sign on a synagogue): two triangles */
function davidstern(size = 60) {
  const c = size / 2, r = size * 0.42;
  const tri = (rot) => [0, 1, 2].map((i) => { const a = ((rot + i * 120) * Math.PI) / 180; return `${(c + r * Math.cos(a)).toFixed(1)},${(c + r * Math.sin(a)).toFixed(1)}`; }).join(' ');
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" data-c3-icon="davidstern"><polygon points="${tri(-90)}" fill="none" stroke="#2E6DA4" stroke-width="${(size * 0.07).toFixed(1)}" stroke-linejoin="round"/><polygon points="${tri(90)}" fill="none" stroke="#2E6DA4" stroke-width="${(size * 0.07).toFixed(1)}" stroke-linejoin="round"/></svg>`;
}
KIT.addSvg('davidstern', davidstern);
/** a box with one rubber band over it: dick (thick) or dünn (thin); stamped data-lc-band */
function bandBox(kind, w = 96) {
  const h = Math.round(w * 0.62), sw = kind === 'dick' ? 9 : 2.5; // the band runs over the hole, as on a shoebox guitar
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" data-c3-icon="gummiband" data-lc-band="${kind}"><rect x="4" y="${h * 0.3}" width="${w - 8}" height="${h * 0.62}" rx="4" fill="#8C5A2B" stroke="${T.ink}" stroke-width="2.5"/><ellipse cx="${w / 2}" cy="${h * 0.6}" rx="${w * 0.16}" ry="${h * 0.14}" fill="#3A3530"/><path d="M7 ${h * 0.6} H${w - 7}" stroke="#E0A800" stroke-width="${sw}" stroke-linecap="round"/><circle cx="7" cy="${h * 0.6}" r="3" fill="#3A3530"/><circle cx="${w - 7}" cy="${h * 0.6}" r="3" fill="#3A3530"/></svg>`;
}
/** a paper chain of have rings that should reach the door: the missing rings are drawn dashed (the gate counts them) */
function chainToDoor(have, missing, ring = 26) {
  const step = ring * 0.72, n = have + missing, cw = Math.round(step * (n - 1) + ring + 4), w = cw + 34, h = Math.round(ring * 1.9);
  const cols = ['#C0392B', '#E0A800', '#2E6DA4', '#4E8A3C'], cy = h - ring * 0.6;
  const rings = Array.from({ length: n }, (_, i) => (i < have
    ? `<ellipse cx="${2 + ring / 2 + i * step}" cy="${cy}" rx="${ring / 2}" ry="${ring * 0.36}" fill="none" stroke="${cols[i % 4]}" stroke-width="4"/>`
    : `<ellipse data-lc-gap="1" cx="${2 + ring / 2 + i * step}" cy="${cy}" rx="${ring / 2}" ry="${ring * 0.36}" fill="none" stroke="#8A8276" stroke-width="2" stroke-dasharray="4 3"/>`)).join('');
  const door = `<rect x="${cw + 4}" y="2" width="26" height="${h - 4}" rx="2" fill="#8C5A2B" stroke="${T.ink}" stroke-width="2.5"/><circle cx="${cw + 10}" cy="${h / 2 + 2}" r="2.5" fill="${T.ink}"/>`;
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" data-c3-icon="kette-tuer" data-lc-rings="${have}">${rings}${door}</svg>`;
}
/** a shape for the precise-adjective riddles: form rund | viereckig | dreieckig, colour rot | blau | gelb | grün, size groß | klein */
function shape(form, colour, big, box = 64) {
  const c = { rot: '#C0392B', blau: '#2E6DA4', gelb: '#E0A800', grün: '#4E8A3C' }[colour];
  const z = big ? box * 0.86 : box * 0.46, o = (box - z) / 2;
  const el = form === 'rund' ? `<circle cx="${box / 2}" cy="${box / 2}" r="${z / 2}" fill="${c}" stroke="${T.ink}" stroke-width="2.5"/>` : form === 'viereckig' ? `<rect x="${o}" y="${o}" width="${z}" height="${z}" rx="2" fill="${c}" stroke="${T.ink}" stroke-width="2.5"/>` : `<path d="M${box / 2} ${o} L${o + z} ${o + z} L${o} ${o + z} Z" fill="${c}" stroke="${T.ink}" stroke-width="2.5" stroke-linejoin="round"/>`;
  return `<svg width="${box}" height="${box}" viewBox="0 0 ${box} ${box}" data-c3-icon="form" data-lc-attr="${big ? 'groß' : 'klein'},${colour},${form}">${el}</svg>`;
}
module.exports = { thumb, davidstern, bandBox, chainToDoor, TOP_COL, dots, chain, topView, shape, webPage, hitList, tally, hwSample, hwFace, panels, lens, backArrow, callout };
