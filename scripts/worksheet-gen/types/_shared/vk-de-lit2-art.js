/**
 * vk-de-lit2-art.js — the drawings of Batch DE-LIT-A2 (German Vorschule Deutsch, Daily Teaching System G5b, 2026-12-16):
 * the views of a book (front cover, back, spine, open pages), a book cover with a library picture, the three voices
 * (whisper, room voice, loud voice), headphones (the Hörbuch), a poster, the signs of a story / a poster / a fact book /
 * a poem, the explaining pictures of a flower and a tree with numbered arrows, the colouring scene of the Mal-Diktat
 * (house, tree, sky, meadow: outlines only), and the talk scenes of the Morgenkreis without their cue marks plus the two
 * scenes where a rule is NOT kept (a child talks over another; a child turns away).
 * People are the figure set of dk-social-k-art.js person() through sv-b-art.js child() and lit-de-2b-art.js (none is
 * edited). Pure functions returning SVG strings; nothing reads a picture or the cache while the module loads. Every svg
 * is marked data-lcs-prim="sk-art".
 */
'use strict';
const TOK = require('../../primitives/_tokens.js');
const K = require('./dk-social-k-art.js');
const SV = require('./sv-b-art.js');
const A = require('./lit-de-2b-art.js');
const T = TOK.color, C = K.CLOTH;
const f1 = (n) => (Math.round(n * 10) / 10).toString();
const OUT = K.OUT;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const svg = (w, h, body, attrs = '') => `<svg xmlns="http://www.w3.org/2000/svg" width="${f1(w)}" height="${f1(h)}" viewBox="0 0 ${f1(w)} ${f1(h)}" style="display:block;overflow:visible" data-lcs-prim="sk-art"${attrs ? ' ' + attrs : ''}>${body}</svg>`;
const txt = (x, y, s, size, fill = OUT, anchor = 'middle', weight = 800) => `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${anchor}" font-family="Nunito, sans-serif" font-weight="${weight}" font-size="${f1(size)}" fill="${fill}">${esc(s)}</text>`;
const lines = (x, y, w, n, gap, c = '#9C9488', sw = 2) => Array.from({ length: n }, (_, i) => `<path d="M${f1(x)} ${f1(y + i * gap)} L${f1(x + w * (i === n - 1 ? 0.6 : 1))} ${f1(y + i * gap)}" stroke="${c}" stroke-width="${sw}" stroke-linecap="round"/>`).join('');

/* ================================================================ books */
/** a small cover picture: a sun over a green hill with a little house (the "Titelbild") in a box x, y, w, h */
function coverPicture(x, y, w, h) {
  return `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="3" fill="#CFE9F7"/>` +
    `<path d="M${f1(x)} ${f1(y + h * 0.72)} Q${f1(x + w * 0.45)} ${f1(y + h * 0.42)} ${f1(x + w)} ${f1(y + h * 0.7)} L${f1(x + w)} ${f1(y + h)} L${f1(x)} ${f1(y + h)} Z" fill="#8CC084"/>` +
    `<circle cx="${f1(x + w * 0.78)}" cy="${f1(y + h * 0.25)}" r="${f1(Math.min(w, h) * 0.12)}" fill="#F6C945"/>` +
    `<rect x="${f1(x + w * 0.2)}" y="${f1(y + h * 0.5)}" width="${f1(w * 0.22)}" height="${f1(h * 0.2)}" fill="#F2784B" stroke="${OUT}" stroke-width="1.2"/><path d="M${f1(x + w * 0.17)} ${f1(y + h * 0.5)} L${f1(x + w * 0.31)} ${f1(y + h * 0.36)} L${f1(x + w * 0.45)} ${f1(y + h * 0.5)} Z" fill="#B5462B" stroke="${OUT}" stroke-width="1.2"/>` +
    `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="3" fill="none" stroke="${OUT}" stroke-width="1.2"/>`;
}
/**
 * One view of the same picture book (a teal cover), drawn in a w x h box:
 *   vorn    the front cover: the title over the cover picture, the names at the bottom
 *   hinten  the back: a short text (lines), a small picture, the bar code
 *   ruecken the spine: a narrow upright book seen from the side, the title running down it
 *   seiten  the book lying open: two pages with lines of text and a picture
 */
function bookView(kind, w, h) {
  const cov = '#2A9D8F', covD = '#1E7A6F';
  let b = '';
  if (kind === 'vorn' || kind === 'hinten') {
    const bw = Math.min(w * 0.7, h * 0.72), bh = bw * 1.28 > h * 0.94 ? h * 0.94 : bw * 1.28, x = (w - bw) / 2, y = (h - bh) / 2;
    b += `<rect x="${f1(x + 4)}" y="${f1(y + 4)}" width="${f1(bw)}" height="${f1(bh)}" rx="4" fill="#E8E0D0"/>`;
    b += `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(bw)}" height="${f1(bh)}" rx="4" fill="${kind === 'vorn' ? cov : '#BFE3DD'}" stroke="${OUT}" stroke-width="2"/>`;
    if (kind === 'vorn') {
      b += `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(bw * 0.07)}" height="${f1(bh)}" fill="${covD}"/>`;
      b += `<rect x="${f1(x + bw * 0.16)}" y="${f1(y + bh * 0.07)}" width="${f1(bw * 0.72)}" height="${f1(bh * 0.16)}" rx="3" fill="#FFFFFF"/>` + lines(x + bw * 0.24, y + bh * 0.13, bw * 0.56, 2, bh * 0.055, '#2A9D8F', 3);
      b += coverPicture(x + bw * 0.16, y + bh * 0.28, bw * 0.72, bh * 0.5);
      b += lines(x + bw * 0.3, y + bh * 0.88, bw * 0.45, 1, 0, '#FFFFFF', 2.4);
    } else {
      b += lines(x + bw * 0.12, y + bh * 0.12, bw * 0.76, 5, bh * 0.075, '#3F5372', 2);
      b += coverPicture(x + bw * 0.3, y + bh * 0.52, bw * 0.4, bh * 0.2);
      // the bar code
      const bx = x + bw * 0.52, by = y + bh * 0.8, bbw = bw * 0.36, bbh = bh * 0.13;
      b += `<rect x="${f1(bx)}" y="${f1(by)}" width="${f1(bbw)}" height="${f1(bbh)}" fill="#FFFFFF" stroke="${OUT}" stroke-width="1"/>`;
      for (let i = 0; i < 14; i++) b += `<rect x="${f1(bx + 3 + i * (bbw - 6) / 14)}" y="${f1(by + 3)}" width="${f1(i % 3 === 0 ? 2.2 : 1.1)}" height="${f1(bbh - 6)}" fill="${OUT}"/>`;
    }
  } else if (kind === 'ruecken') {
    const sw = Math.min(w * 0.22, 44), sh = h * 0.9, x = (w - sw) / 2, y = (h - sh) / 2;
    b += `<rect x="${f1(x - sw * 0.9)}" y="${f1(y + 6)}" width="${f1(sw * 0.8)}" height="${f1(sh - 6)}" rx="3" fill="#F4C542" stroke="${OUT}" stroke-width="1.6"/>`;
    b += `<rect x="${f1(x + sw * 1.1)}" y="${f1(y + 12)}" width="${f1(sw * 0.75)}" height="${f1(sh - 12)}" rx="3" fill="#E98AB0" stroke="${OUT}" stroke-width="1.6"/>`;
    b += `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(sw)}" height="${f1(sh)}" rx="4" fill="${cov}" stroke="${OUT}" stroke-width="2"/>`;
    b += `<rect x="${f1(x + sw * 0.36)}" y="${f1(y + sh * 0.12)}" width="${f1(sw * 0.28)}" height="${f1(sh * 0.6)}" rx="2" fill="#FFFFFF"/>`;
    b += `<rect x="${f1(x)}" y="${f1(y + sh * 0.82)}" width="${f1(sw)}" height="${f1(sh * 0.05)}" fill="${covD}"/>`;
    b += `<path d="M${f1(x - sw * 1.3)} ${f1(y + sh)} L${f1(x + sw * 2.3)} ${f1(y + sh)}" stroke="#A0703F" stroke-width="5"/>`;
  } else {
    // open: two pages
    const pw = Math.min(w * 0.44, h * 0.8), ph = pw * 1.05 > h * 0.86 ? h * 0.86 : pw * 1.05, cx = w / 2, y = (h - ph) / 2;
    b += `<path d="M${f1(cx)} ${f1(y + 6)} Q${f1(cx - pw * 0.5)} ${f1(y - 4)} ${f1(cx - pw)} ${f1(y + 4)} L${f1(cx - pw)} ${f1(y + ph)} Q${f1(cx - pw * 0.5)} ${f1(y + ph - 8)} ${f1(cx)} ${f1(y + ph + 4)} Z" fill="#FFFFFF" stroke="${OUT}" stroke-width="2"/>`;
    b += `<path d="M${f1(cx)} ${f1(y + 6)} Q${f1(cx + pw * 0.5)} ${f1(y - 4)} ${f1(cx + pw)} ${f1(y + 4)} L${f1(cx + pw)} ${f1(y + ph)} Q${f1(cx + pw * 0.5)} ${f1(y + ph - 8)} ${f1(cx)} ${f1(y + ph + 4)} Z" fill="#FFFFFF" stroke="${OUT}" stroke-width="2"/>`;
    b += coverPicture(cx - pw * 0.86, y + ph * 0.14, pw * 0.72, ph * 0.42) + lines(cx - pw * 0.86, y + ph * 0.7, pw * 0.72, 3, ph * 0.09);
    b += lines(cx + pw * 0.14, y + ph * 0.18, pw * 0.72, 7, ph * 0.1);
  }
  return svg(w, h, b, `data-vk2-book="${kind}"`);
}

/** a book cover for the book corner (HTML): a coloured cover, a white title band (for the adult), a library picture */
function coverHtml(title, imgHtml, w, h, colour) {
  return `<div data-dk-box data-vk2-cover="1" style="box-sizing:border-box;position:relative;width:${w}px;height:${h}px;background:${colour};border:2px solid ${OUT};border-radius:4px 8px 8px 4px;box-shadow:3px 3px 0 #E2D9C8;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:6px 6px 8px 14px">` +
    `<div style="position:absolute;left:0;top:0;bottom:0;width:8px;background:rgba(0,0,0,0.18)"></div>` +
    `<span data-dk-box style="display:block;max-width:100%;background:#FFFFFF;border-radius:3px;padding:2px 5px;font-family:'Nunito',sans-serif;font-weight:800;font-size:13px;line-height:15px;color:${T.ink};text-align:center">${esc(title)}</span>${imgHtml}</div>`;
}

/* ================================================================ voices, media, signs */
/** the three voices: 1 Flüsterstimme (a mouth with a finger before it, «pst»), 2 Zimmerstimme (a speaker, two small
 * waves), 3 laute Stimme (a speaker, three big waves) */
function voiceSign(v, px) {
  const p = px / 100;
  if (v === 1) {
    // a face in profile is too small at 60 px: lips with a finger standing before them
    return svg(px, px, `<ellipse cx="${f1(50 * p)}" cy="${f1(56 * p)}" rx="${f1(30 * p)}" ry="${f1(13 * p)}" fill="#E8828A" stroke="${OUT}" stroke-width="${f1(2.4 * p * 1.2)}"/><path d="M${f1(22 * p)} ${f1(56 * p)} Q${f1(50 * p)} ${f1(63 * p)} ${f1(78 * p)} ${f1(56 * p)}" fill="none" stroke="${OUT}" stroke-width="${f1(2.2 * p * 1.2)}"/>` +
      `<rect x="${f1(43 * p)}" y="${f1(14 * p)}" width="${f1(14 * p)}" height="${f1(64 * p)}" rx="${f1(7 * p)}" fill="#F0C08F" stroke="${OUT}" stroke-width="${f1(2.2 * p * 1.2)}"/><path d="M${f1(45 * p)} ${f1(24 * p)} Q${f1(50 * p)} ${f1(20 * p)} ${f1(55 * p)} ${f1(24 * p)}" fill="none" stroke="${OUT}" stroke-width="${f1(1.6 * p)}"/>` +
      `<text x="${f1(84 * p)}" y="${f1(28 * p)}" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="${f1(20 * p)}" fill="${T.teal}">pst</text>`, 'data-vk2-voice="1"');
  }
  const box = `<path d="M${f1(8 * p)} ${f1(38 * p)} L${f1(24 * p)} ${f1(38 * p)} L${f1(46 * p)} ${f1(20 * p)} L${f1(46 * p)} ${f1(80 * p)} L${f1(24 * p)} ${f1(62 * p)} L${f1(8 * p)} ${f1(62 * p)} Z" fill="${T.teal}" stroke="${OUT}" stroke-width="${f1(2.6 * p * 1.2)}" stroke-linejoin="round"/>`;
  const wave = (r, sw) => `<path d="M${f1(54 * p)} ${f1((50 - r) * p)} Q${f1((54 + r * 0.9) * p)} ${f1(50 * p)} ${f1(54 * p)} ${f1((50 + r) * p)}" fill="none" stroke="${C.coral}" stroke-width="${f1(sw * p)}" stroke-linecap="round"/>`;
  const waves = v === 2 ? wave(9, 5) + wave(19, 5) : wave(10, 7) + wave(24, 7) + wave(38, 7);
  return svg(px, px, box + waves, `data-vk2-voice="${v}"`);
}
/** headphones (the Hörbuch) */
function headphones(px) {
  const p = px / 100;
  return svg(px, px, `<path d="M${f1(20 * p)} ${f1(62 * p)} L${f1(20 * p)} ${f1(48 * p)} A${f1(30 * p)} ${f1(30 * p)} 0 0 1 ${f1(80 * p)} ${f1(48 * p)} L${f1(80 * p)} ${f1(62 * p)}" fill="none" stroke="${OUT}" stroke-width="${f1(7 * p)}" stroke-linecap="round"/>` +
    `<path d="M${f1(20 * p)} ${f1(62 * p)} L${f1(20 * p)} ${f1(48 * p)} A${f1(30 * p)} ${f1(30 * p)} 0 0 1 ${f1(80 * p)} ${f1(48 * p)} L${f1(80 * p)} ${f1(62 * p)}" fill="none" stroke="${C.purple}" stroke-width="${f1(4 * p)}" stroke-linecap="round"/>` +
    [14, 70].map((x) => `<rect x="${f1(x * p)}" y="${f1(54 * p)}" width="${f1(16 * p)}" height="${f1(30 * p)}" rx="${f1(7 * p)}" fill="${C.coral}" stroke="${OUT}" stroke-width="${f1(2.6 * p)}"/>`).join('') +
    `<path d="M${f1(36 * p)} ${f1(70 * p)} q${f1(4 * p)} ${f1(-5 * p)} 0 ${f1(-10 * p)} M${f1(64 * p)} ${f1(70 * p)} q${f1(-4 * p)} ${f1(-5 * p)} 0 ${f1(-10 * p)}" fill="none" stroke="${T.teal}" stroke-width="${f1(2.6 * p)}" stroke-linecap="round"/>`, 'data-vk2-art="kopfhoerer"');
}
/** the sign of a story: an open book with a picture */
function storySign(px) { return bookView('seiten', px, px); }
/** the sign of a poster that wants something: a poster on the wall with a big «!» */
function posterSign(px) {
  const p = px / 100;
  return svg(px, px, `<rect x="${f1(18 * p)}" y="${f1(10 * p)}" width="${f1(64 * p)}" height="${f1(80 * p)}" rx="${f1(3 * p)}" fill="#FFF3C4" stroke="${OUT}" stroke-width="${f1(2.6 * p)}"/>` +
    `<rect x="${f1(40 * p)}" y="${f1(5 * p)}" width="${f1(20 * p)}" height="${f1(9 * p)}" fill="#BFE3F2" opacity="0.9"/>` +
    `<rect x="${f1(44 * p)}" y="${f1(22 * p)}" width="${f1(12 * p)}" height="${f1(38 * p)}" rx="${f1(5 * p)}" fill="${C.red}"/><circle cx="${f1(50 * p)}" cy="${f1(72 * p)}" r="${f1(7 * p)}" fill="${C.red}"/>`, 'data-vk2-art="plakat"');
}
/** a magnifying glass (the fact book: what things are really like) */
function magnifier(px) {
  const p = px / 100;
  return svg(px, px, `<path d="M${f1(62 * p)} ${f1(62 * p)} L${f1(88 * p)} ${f1(88 * p)}" stroke="#8B5A2B" stroke-width="${f1(12 * p)}" stroke-linecap="round"/><circle cx="${f1(42 * p)}" cy="${f1(42 * p)}" r="${f1(28 * p)}" fill="#DFF1FA" stroke="${OUT}" stroke-width="${f1(6 * p)}"/>` +
    `<path d="M${f1(28 * p)} ${f1(34 * p)} Q${f1(34 * p)} ${f1(24 * p)} ${f1(44 * p)} ${f1(22 * p)}" fill="none" stroke="#FFFFFF" stroke-width="${f1(4 * p)}" stroke-linecap="round"/>`, 'data-vk2-art="lupe"');
}
/** a poem: a sheet with short lines in two pairs; the ends of each pair carry the same colour (they rhyme) */
function poemSign(px) {
  const p = px / 100;
  const ln = (y, w, c) => `<path d="M${f1(26 * p)} ${f1(y * p)} L${f1((26 + w) * p)} ${f1(y * p)}" stroke="#9C9488" stroke-width="${f1(3 * p)}" stroke-linecap="round"/><circle cx="${f1((30 + w) * p)}" cy="${f1(y * p)}" r="${f1(4 * p)}" fill="${c}"/>`;
  return svg(px, px, `<rect x="${f1(16 * p)}" y="${f1(8 * p)}" width="${f1(68 * p)}" height="${f1(84 * p)}" rx="${f1(3 * p)}" fill="#FFFFFF" stroke="${OUT}" stroke-width="${f1(2.6 * p)}"/>` +
    ln(24, 40, C.coral) + ln(38, 34, C.coral) + ln(58, 42, C.teal) + ln(72, 30, C.teal), 'data-vk2-art="gedicht"');
}

/* ================================================================ explaining pictures */
/**
 * The explaining picture of a flower or a tree, w x h: the thing, and for each part an arrow from a number circle at the
 * side to the part. num: { partId: number }. Returns svg; each number circle carries data-vk2-num.
 */
function diagram(kind, w, h, num) {
  let b = '';
  const tips = {};
  const gy = h * 0.66;   // the ground line
  b += `<rect x="${f1(w * 0.18)}" y="${f1(gy)}" width="${f1(w * 0.64)}" height="${f1(h * 0.3)}" rx="6" fill="#E8D2B0"/><path d="M${f1(w * 0.18)} ${f1(gy)} L${f1(w * 0.82)} ${f1(gy)}" stroke="#7A5A3A" stroke-width="3"/>`;
  const cx = w / 2;
  if (kind === 'blume') {
    // roots
    b += [[-34, 40], [-12, 52], [10, 50], [30, 38]].map(([dx, dy]) => `<path d="M${f1(cx)} ${f1(gy)} Q${f1(cx + dx * 0.4)} ${f1(gy + dy * 0.6)} ${f1(cx + dx)} ${f1(gy + dy)}" fill="none" stroke="#8B5A2B" stroke-width="3" stroke-linecap="round"/>`).join('');
    // stem and leaves
    const top = h * 0.24;
    b += `<path d="M${f1(cx)} ${f1(gy)} L${f1(cx)} ${f1(top)}" stroke="#4E9A44" stroke-width="7" stroke-linecap="round"/>`;
    b += `<path d="M${f1(cx)} ${f1(gy - h * 0.12)} Q${f1(cx + w * 0.14)} ${f1(gy - h * 0.26)} ${f1(cx + w * 0.2)} ${f1(gy - h * 0.18)} Q${f1(cx + w * 0.1)} ${f1(gy - h * 0.08)} ${f1(cx)} ${f1(gy - h * 0.12)} Z" fill="#6BB36B" stroke="${OUT}" stroke-width="1.6"/>`;
    b += `<path d="M${f1(cx)} ${f1(gy - h * 0.2)} Q${f1(cx - w * 0.14)} ${f1(gy - h * 0.34)} ${f1(cx - w * 0.2)} ${f1(gy - h * 0.26)} Q${f1(cx - w * 0.1)} ${f1(gy - h * 0.16)} ${f1(cx)} ${f1(gy - h * 0.2)} Z" fill="#6BB36B" stroke="${OUT}" stroke-width="1.6"/>`;
    // blossom
    const r = Math.min(w, h) * 0.07;
    for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3; b += `<circle cx="${f1(cx + Math.cos(a) * r * 1.4)}" cy="${f1(top + Math.sin(a) * r * 1.4)}" r="${f1(r)}" fill="#FFFFFF" stroke="${OUT}" stroke-width="1.8"/>`; }
    b += `<circle cx="${f1(cx)}" cy="${f1(top)}" r="${f1(r * 0.9)}" fill="#F6D36B" stroke="${OUT}" stroke-width="1.8"/>`;
    tips.bluete = [cx + r * 2.2, top]; tips.blatt = [cx + w * 0.17, gy - h * 0.18]; tips['stängel'] = [cx + 4, gy - h * 0.04]; tips.wurzel = [cx + 26, gy + 34];
  } else {
    const top = h * 0.06, crownR = Math.min(w * 0.3, h * 0.24);
    // roots
    b += [[-48, 36], [-20, 50], [16, 50], [44, 34]].map(([dx, dy]) => `<path d="M${f1(cx)} ${f1(gy)} Q${f1(cx + dx * 0.4)} ${f1(gy + dy * 0.6)} ${f1(cx + dx)} ${f1(gy + dy)}" fill="none" stroke="#8B5A2B" stroke-width="4" stroke-linecap="round"/>`).join('');
    // trunk and a branch
    b += `<path d="M${f1(cx - 14)} ${f1(gy)} L${f1(cx - 9)} ${f1(top + crownR * 1.4)} L${f1(cx + 9)} ${f1(top + crownR * 1.4)} L${f1(cx + 14)} ${f1(gy)} Z" fill="#A0703F" stroke="${OUT}" stroke-width="1.8"/>`;
    // crown
    b += [[0, 0, 1], [-0.55, 0.25, 0.7], [0.55, 0.25, 0.7], [-0.3, 0.55, 0.65], [0.3, 0.55, 0.65]].map(([dx, dy, k]) => `<circle cx="${f1(cx + dx * crownR)}" cy="${f1(top + crownR * 0.75 + dy * crownR)}" r="${f1(crownR * k * 0.62)}" fill="#6BB36B" stroke="${OUT}" stroke-width="1.6"/>`).join('');
    // a branch that grows out below the crown, with two leaves at its end (drawn after the crown, so it shows)
    b += `<path d="M${f1(cx + 6)} ${f1(top + crownR * 1.78)} Q${f1(cx + w * 0.14)} ${f1(top + crownR * 1.7)} ${f1(cx + w * 0.24)} ${f1(top + crownR * 1.5)}" fill="none" stroke="#A0703F" stroke-width="7" stroke-linecap="round"/>` + [[0.24, 1.42], [0.27, 1.56]].map(([dx, dy]) => `<ellipse cx="${f1(cx + w * dx)}" cy="${f1(top + crownR * dy)}" rx="9" ry="5" fill="#6BB36B" stroke="${OUT}" stroke-width="1.2"/>`).join('');
    // apples
    const apples = [[-0.4, 0.5], [0.15, 0.8], [0.5, 0.35]].map(([dx, dy]) => [cx + dx * crownR, top + crownR * 0.6 + dy * crownR]);
    b += apples.map(([x, y]) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(crownR * 0.1)}" fill="#D9534F" stroke="${OUT}" stroke-width="1.2"/>`).join('');
    tips.krone = [cx - crownR * 0.9, top + crownR * 0.5]; tips.apfel = [apples[2][0] + 4, apples[2][1]]; tips.ast = [cx + w * 0.17, top + crownR * 1.68]; tips.stamm = [cx - 10, gy - h * 0.1]; tips.wurzel = [cx + 40, gy + 32];
  }
  // number circles: left column and right column, arrows to the tips
  const ids = Object.keys(num);
  const left = ids.filter((id) => tips[id][0] < cx).sort((a, b) => tips[a][1] - tips[b][1]);
  const right = ids.filter((id) => tips[id][0] >= cx).sort((a, b) => tips[a][1] - tips[b][1]);
  const place = (list, x) => list.forEach((id, i) => {
    const y = Math.max(24, Math.min(h - 24, tips[id][1] + (i - (list.length - 1) / 2) * 6));
    const [tx, ty] = tips[id];
    const ex = x < cx ? x + 20 : x - 20;
    b += A.arrow(ex, y, tx, ty, T.coral, 2.4);
    b += `<g data-vk2-num="${id}"><circle cx="${f1(x)}" cy="${f1(y)}" r="18" fill="#FFFFFF" stroke="${T.teal}" stroke-width="2.6"/>${txt(x, y + 7, String(num[id]), 20, T.teal)}</g>`;
  });
  place(left, 24); place(right, w - 24);
  return svg(w, h, b, `data-vk2-diagram="${kind}"`);
}

/* ================================================================ the Mal-Diktat scene (outlines only) */
function malScene(w, h) {
  const gy = h * 0.72, sw = 2.6, o = `stroke="${OUT}" stroke-width="${sw}" fill="#FFFFFF" stroke-linejoin="round"`;
  const hx = w * 0.12, hw = w * 0.34, hh = h * 0.3, roof = h * 0.16;
  let b = `<rect x="1" y="1" width="${f1(w - 2)}" height="${f1(h - 2)}" rx="8" fill="#FFFFFF" stroke="${OUT}" stroke-width="2"/>`;
  b += `<path d="M2 ${f1(gy)} Q${f1(w * 0.3)} ${f1(gy - 10)} ${f1(w * 0.55)} ${f1(gy)} T${f1(w - 2)} ${f1(gy - 4)}" fill="none" stroke="${OUT}" stroke-width="${sw}"/>`;
  b += `<rect x="${f1(hx)}" y="${f1(gy - hh)}" width="${f1(hw)}" height="${f1(hh)}" ${o}/>`;
  b += `<path d="M${f1(hx - 12)} ${f1(gy - hh)} L${f1(hx + hw / 2)} ${f1(gy - hh - roof)} L${f1(hx + hw + 12)} ${f1(gy - hh)} Z" ${o}/>`;
  b += `<rect x="${f1(hx + hw * 0.6)}" y="${f1(gy - hh * 0.62)}" width="${f1(hw * 0.26)}" height="${f1(hh * 0.62)}" ${o}/><circle cx="${f1(hx + hw * 0.66)}" cy="${f1(gy - hh * 0.3)}" r="2.6" fill="${OUT}"/>`;
  b += `<rect x="${f1(hx + hw * 0.12)}" y="${f1(gy - hh * 0.78)}" width="${f1(hw * 0.32)}" height="${f1(hh * 0.34)}" ${o}/><path d="M${f1(hx + hw * 0.28)} ${f1(gy - hh * 0.78)} L${f1(hx + hw * 0.28)} ${f1(gy - hh * 0.44)} M${f1(hx + hw * 0.12)} ${f1(gy - hh * 0.61)} L${f1(hx + hw * 0.44)} ${f1(gy - hh * 0.61)}" stroke="${OUT}" stroke-width="2"/>`;
  // the tree
  const tx = w * 0.78, tr = Math.min(w, h) * 0.15;
  b += `<path d="M${f1(tx - 12)} ${f1(gy + 2)} L${f1(tx - 8)} ${f1(gy - h * 0.26)} L${f1(tx + 8)} ${f1(gy - h * 0.26)} L${f1(tx + 12)} ${f1(gy + 2)} Z" ${o}/>`;
  b += `<path d="M${f1(tx - tr)} ${f1(gy - h * 0.3)} C${f1(tx - tr * 1.5)} ${f1(gy - h * 0.3 - tr * 1.3)} ${f1(tx - tr * 0.2)} ${f1(gy - h * 0.3 - tr * 2.1)} ${f1(tx + tr * 0.4)} ${f1(gy - h * 0.3 - tr * 1.7)} C${f1(tx + tr * 1.6)} ${f1(gy - h * 0.3 - tr * 1.6)} ${f1(tx + tr * 1.4)} ${f1(gy - h * 0.26)} ${f1(tx + tr * 0.6)} ${f1(gy - h * 0.26)} Z" ${o}/>`;
  return svg(w, h, b, 'data-vk2-malscene="1"');
}

/* ================================================================ talk scenes */
/** remove every <g data-svb-cue …>…</g> (nesting counted) */
function stripCues(s) {
  let out = s, i;
  while ((i = out.indexOf('<g data-svb-cue')) >= 0) {
    let depth = 0, j = i;
    for (; j < out.length; j++) {
      if (out.startsWith('<g', j) && /[\s>]/.test(out[j + 2])) depth++;
      else if (out.startsWith('</g>', j)) { depth--; if (depth === 0) { j += 4; break; } }
    }
    out = out.slice(0, i) + out.slice(j);
  }
  return out;
}
/**
 * A Morgenkreis scene of w x h, two children, the LEFT one tells (open mouth, a bubble):
 *   listen / hand / look   the right child keeps a rule (cups its ear / puts a hand up / looks at the talker) — the
 *                          cue marks of sv-b-art.js are taken away, so the child reads the behaviour, not a sign
 *   interrupt              the right child talks at the same time (its own bubble, open mouth)
 *   away                   the right child turns its back on the talker
 */
function ruleScene(kind, w, h, v = 0) {
  if (kind === 'toy') return toyScene(w, h, v);
  if (['listen', 'hand', 'look', 'wait'].includes(kind)) return stripCues(SV.talkScene(kind, w, h, v)).replace('data-svb-scene=', `data-vk2-scene="${kind}" data-svb-scene=`);
  const gy = h - 3;
  const L = (i) => (v + i * 3) % SV.LOOKS.length;
  let s = Math.min((h - 5) / 80, (w - 2 * Math.min(w * 0.27, h * 0.5) - 16) / 60);
  const half = 17 * s, xl = w / 2 - half, xr = w / 2 + half;
  const bw = Math.min(w * 0.27, h * 0.5), bh = bw * 0.62;
  const left = SV.child(xl, gy, s, L(0), { mood: 'open', look: 1 });
  const right = kind === 'away' ? SV.child(xr, gy, s, L(1), { back: true }) : SV.child(xr, gy, s, L(1), { mood: 'open', look: -1, turn: -1 });
  const side = (k, dir, loud) => {
    const hh = k.head;
    const cx = Math.max(bw / 2 + 2, Math.min(w - bw / 2 - 2, hh.x + dir * (hh.r * 1.25 + bw / 2)));
    const cy = Math.max(bh / 2 + 2, hh.y - hh.r * 0.5);
    const mx = hh.x + dir * hh.r * 0.7, my = hh.y + hh.r * 0.35;
    const tail = `<path d="M${f1(cx - dir * bw * 0.28)} ${f1(cy + bh * 0.26)} L${f1(mx)} ${f1(my)} L${f1(cx - dir * bw * 0.1)} ${f1(cy + bh * 0.4)}" fill="#FFFFFF" stroke="${OUT}" stroke-width="1.6" stroke-linejoin="round"/>`;
    const inner = loud
      ? `<text x="${f1(cx)}" y="${f1(cy + bh * 0.26)}" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="${f1(bh * 0.72)}" fill="${C.red}">!</text>` + [-1, 1].map((q) => `<path d="M${f1(cx + q * bw * 0.22)} ${f1(cy - bh * 0.1)} q${f1(q * bw * 0.06)} ${f1(bh * 0.12)} 0 ${f1(bh * 0.24)}" fill="none" stroke="${OUT}" stroke-width="1.6" stroke-linecap="round"/>`).join('')
      : [-1, 0, 1].map((q) => { const yy = cy + q * bh * 0.22, x0 = cx - bw * 0.3, x1 = cx + bw * 0.3; return `<path d="M${f1(x0)} ${f1(yy)} q${f1((x1 - x0) / 4)} ${f1(-bh * 0.07)} ${f1((x1 - x0) / 2)} 0 t${f1((x1 - x0) / 2)} 0" fill="none" stroke="${OUT}" stroke-width="1.6" stroke-linecap="round"/>`; }).join('');
    return `<g data-svb-bubble="${loud ? 'loud' : 'talk'}">${tail}<ellipse cx="${f1(cx)}" cy="${f1(cy)}" rx="${f1(bw / 2)}" ry="${f1(bh / 2)}" fill="#FFFFFF" stroke="${OUT}" stroke-width="1.6"/>${tail.replace('stroke="' + OUT + '"', 'stroke="none"')}${inner}</g>`;
  };
  let over = side(left, -1, false);
  if (kind === 'interrupt') over += side(right, 1, true);
  return svg(w, h, left.svg + right.svg + over, `data-vk2-scene="${kind}"`);
}

/* ================================================================ soft, hard, moving */
/** weich: a puffy pink cushion with a finger pressing a dent into it */
function softSign(px) {
  const p = px / 100;
  return svg(px, px, `<path d="M${f1(12 * p)} ${f1(52 * p)} Q${f1(10 * p)} ${f1(30 * p)} ${f1(30 * p)} ${f1(32 * p)} Q${f1(40 * p)} ${f1(46 * p)} ${f1(50 * p)} ${f1(46 * p)} Q${f1(60 * p)} ${f1(46 * p)} ${f1(70 * p)} ${f1(32 * p)} Q${f1(90 * p)} ${f1(30 * p)} ${f1(88 * p)} ${f1(52 * p)} Q${f1(92 * p)} ${f1(78 * p)} ${f1(70 * p)} ${f1(80 * p)} L${f1(30 * p)} ${f1(80 * p)} Q${f1(8 * p)} ${f1(78 * p)} ${f1(12 * p)} ${f1(52 * p)} Z" fill="#F7B6CF" stroke="${OUT}" stroke-width="${f1(2.8 * p)}" stroke-linejoin="round"/>` +
    `<rect x="${f1(43 * p)}" y="${f1(4 * p)}" width="${f1(14 * p)}" height="${f1(40 * p)}" rx="${f1(7 * p)}" fill="#F0C08F" stroke="${OUT}" stroke-width="${f1(2.4 * p)}"/>` +
    `<path d="M${f1(24 * p)} ${f1(62 * p)} q${f1(6 * p)} ${f1(4 * p)} ${f1(12 * p)} 0 M${f1(64 * p)} ${f1(62 * p)} q${f1(6 * p)} ${f1(4 * p)} ${f1(12 * p)} 0" fill="none" stroke="#C2577F" stroke-width="${f1(2.2 * p)}" stroke-linecap="round"/>`, 'data-vk2-art="weich"');
}
/** hart: a grey stone */
function hardSign(px) {
  const p = px / 100;
  return svg(px, px, `<path d="M${f1(10 * p)} ${f1(74 * p)} L${f1(20 * p)} ${f1(38 * p)} L${f1(44 * p)} ${f1(22 * p)} L${f1(72 * p)} ${f1(26 * p)} L${f1(90 * p)} ${f1(52 * p)} L${f1(86 * p)} ${f1(80 * p)} L${f1(18 * p)} ${f1(84 * p)} Z" fill="#A7A39B" stroke="${OUT}" stroke-width="${f1(2.8 * p)}" stroke-linejoin="round"/>` +
    `<path d="M${f1(44 * p)} ${f1(22 * p)} L${f1(50 * p)} ${f1(48 * p)} L${f1(90 * p)} ${f1(52 * p)} M${f1(50 * p)} ${f1(48 * p)} L${f1(34 * p)} ${f1(84 * p)}" fill="none" stroke="#6E6A63" stroke-width="${f1(2 * p)}"/>`, 'data-vk2-art="hart"');
}
/** bewegte Bilder: a ball flying with motion lines */
function motionSign(px) {
  const p = px / 100;
  return svg(px, px, [30, 46, 62].map((y, i) => `<path d="M${f1((8 + i * 4) * p)} ${f1(y * p)} L${f1((44 + i * 2) * p)} ${f1(y * p)}" stroke="${T.teal}" stroke-width="${f1(5 * p)}" stroke-linecap="round"/>`).join('') +
    `<circle cx="${f1(68 * p)}" cy="${f1(46 * p)}" r="${f1(20 * p)}" fill="${C.red}" stroke="${OUT}" stroke-width="${f1(2.6 * p)}"/><path d="M${f1(50 * p)} ${f1(40 * p)} Q${f1(68 * p)} ${f1(52 * p)} ${f1(86 * p)} ${f1(40 * p)}" fill="none" stroke="#FFFFFF" stroke-width="${f1(3 * p)}"/>`, 'data-vk2-art="bewegt"');
}
/** a number in a circle (for numbered choices) */
function numSign(k, px) {
  return svg(px, px, `<circle cx="${f1(px / 2)}" cy="${f1(px / 2)}" r="${f1(px * 0.44)}" fill="#FFFFFF" stroke="${T.teal}" stroke-width="${f1(px * 0.06)}"/>${txt(px / 2, px * 0.66, String(k), px * 0.48, T.teal)}`, `data-vk2-numsign="${k}"`);
}

/* ================================================================ people (wrappers) */
const grandmaArt = (px) => svg(px, px, A.grandma(px / 2, px - 3, (px - 8) / 100).svg, 'data-vk2-art="grossmutter"');
const hunterArt = (px) => svg(px, px, A.hunter(px / 2, px - 3, (px - 22) / 100).svg, 'data-vk2-art="jaeger"');
const rotGirlArt = (px) => svg(px, px, A.rotGirl(px / 2, px - 3, (px - 14) / 66).svg, 'data-vk2-art="rotkaeppchen"');

/* ================================================================ drawings of the German review (2026-12-16) */
/** an svg that clips what lies outside it (a figure cut at the shoulders) */
const svgClip = (w, h, body, attrs = '') => `<svg xmlns="http://www.w3.org/2000/svg" width="${f1(w)}" height="${f1(h)}" viewBox="0 0 ${f1(w)} ${f1(h)}" style="display:block;overflow:hidden" data-lcs-prim="sk-art"${attrs ? ' ' + attrs : ''}>${body}</svg>`;
/** der Jäger as head and shoulders (hat with a feather), filling the square */
function hunterHead(px) {
  const s = px / 46, gy = px * 2.32;
  return svgClip(px, px, A.hunter(px / 2, gy, s).svg, 'data-vk2-art="jaeger-kopf"');
}
/** a Standuhr: a tall wooden case, the clock face in the hood, the pendulum behind a glass door */
function standuhr(px) {
  const p = px / 100, wd = `fill="#A86F3C" stroke="${OUT}" stroke-width="${f1(2.4 * p)}" stroke-linejoin="round"`;
  let b = `<rect x="${f1(30 * p)}" y="${f1(88 * p)}" width="${f1(40 * p)}" height="${f1(9 * p)}" rx="${f1(2 * p)}" ${wd}/>`;
  b += `<rect x="${f1(34 * p)}" y="${f1(36 * p)}" width="${f1(32 * p)}" height="${f1(54 * p)}" ${wd}/>`;
  b += `<rect x="${f1(40 * p)}" y="${f1(42 * p)}" width="${f1(20 * p)}" height="${f1(42 * p)}" rx="${f1(3 * p)}" fill="#DCEFF5" stroke="${OUT}" stroke-width="${f1(1.8 * p)}"/>`;
  b += `<path d="M${f1(50 * p)} ${f1(44 * p)} L${f1(50 * p)} ${f1(70 * p)}" stroke="#8C6A2A" stroke-width="${f1(2 * p)}"/><circle cx="${f1(50 * p)}" cy="${f1(74 * p)}" r="${f1(6 * p)}" fill="#E8B83A" stroke="${OUT}" stroke-width="${f1(1.8 * p)}"/>`;
  b += `<path d="M${f1(28 * p)} ${f1(38 * p)} L${f1(28 * p)} ${f1(10 * p)} Q${f1(50 * p)} ${f1(0 * p)} ${f1(72 * p)} ${f1(10 * p)} L${f1(72 * p)} ${f1(38 * p)} Z" ${wd}/>`;
  b += `<circle cx="${f1(50 * p)}" cy="${f1(22 * p)}" r="${f1(12 * p)}" fill="#FFFFFF" stroke="${OUT}" stroke-width="${f1(2 * p)}"/>`;
  b += [0, 3, 6, 9].map((k) => { const a = (k / 12) * Math.PI * 2; return `<circle cx="${f1(50 * p + Math.sin(a) * 9.5 * p)}" cy="${f1(22 * p - Math.cos(a) * 9.5 * p)}" r="${f1(1.2 * p)}" fill="${OUT}"/>`; }).join('');
  b += `<path d="M${f1(50 * p)} ${f1(22 * p)} L${f1(50 * p)} ${f1(14 * p)} M${f1(50 * p)} ${f1(22 * p)} L${f1(56 * p)} ${f1(25 * p)}" stroke="${OUT}" stroke-width="${f1(2 * p)}" stroke-linecap="round"/>`;
  return svg(px, px, b, 'data-vk2-art="standuhr"');
}
/** a sheet of paper with a child's drawing (sun, house) and a pencil beside it: "Male einen Brief" */
function briefpapier(px) {
  const p = px / 100;
  let b = `<g transform="rotate(-6 ${f1(44 * p)} ${f1(50 * p)})"><rect x="${f1(14 * p)}" y="${f1(10 * p)}" width="${f1(60 * p)}" height="${f1(80 * p)}" rx="${f1(2 * p)}" fill="#FFFFFF" stroke="${OUT}" stroke-width="${f1(2.2 * p)}"/>`;
  b += `<circle cx="${f1(60 * p)}" cy="${f1(24 * p)}" r="${f1(7 * p)}" fill="#F6C945" stroke="${OUT}" stroke-width="${f1(1.4 * p)}"/>` + [0, 1, 2, 3, 4, 5].map((k) => { const a = (k / 6) * Math.PI * 2; return `<path d="M${f1(60 * p + Math.cos(a) * 9.5 * p)} ${f1(24 * p + Math.sin(a) * 9.5 * p)} L${f1(60 * p + Math.cos(a) * 13 * p)} ${f1(24 * p + Math.sin(a) * 13 * p)}" stroke="#E0A92A" stroke-width="${f1(1.6 * p)}" stroke-linecap="round"/>`; }).join('');
  b += `<rect x="${f1(24 * p)}" y="${f1(50 * p)}" width="${f1(24 * p)}" height="${f1(20 * p)}" fill="#F4A6A0" stroke="${OUT}" stroke-width="${f1(1.4 * p)}"/><path d="M${f1(21 * p)} ${f1(51 * p)} L${f1(36 * p)} ${f1(38 * p)} L${f1(51 * p)} ${f1(51 * p)} Z" fill="${C.red}" stroke="${OUT}" stroke-width="${f1(1.4 * p)}" stroke-linejoin="round"/><rect x="${f1(33 * p)}" y="${f1(59 * p)}" width="${f1(6 * p)}" height="${f1(11 * p)}" fill="#8C5A2B"/>`;
  b += `<path d="M${f1(20 * p)} ${f1(80 * p)} q${f1(8 * p)} ${f1(-4 * p)} ${f1(16 * p)} 0 t${f1(16 * p)} 0 t${f1(16 * p)} 0" fill="none" stroke="${T.teal}" stroke-width="${f1(1.8 * p)}" stroke-linecap="round"/></g>`;
  b += `<g transform="rotate(38 ${f1(80 * p)} ${f1(62 * p)})"><rect x="${f1(76 * p)}" y="${f1(28 * p)}" width="${f1(9 * p)}" height="${f1(52 * p)}" fill="#F2C14E" stroke="${OUT}" stroke-width="${f1(1.8 * p)}"/><rect x="${f1(76 * p)}" y="${f1(24 * p)}" width="${f1(9 * p)}" height="${f1(6 * p)}" fill="#E88A9A" stroke="${OUT}" stroke-width="${f1(1.6 * p)}"/><path d="M${f1(76 * p)} ${f1(80 * p)} L${f1(80.5 * p)} ${f1(92 * p)} L${f1(85 * p)} ${f1(80 * p)} Z" fill="#F3D9B0" stroke="${OUT}" stroke-width="${f1(1.6 * p)}" stroke-linejoin="round"/><path d="M${f1(79 * p)} ${f1(88 * p)} L${f1(80.5 * p)} ${f1(92 * p)} L${f1(82 * p)} ${f1(88 * p)} Z" fill="${OUT}"/></g>`;
  return svg(px, px, b, 'data-vk2-art="briefpapier"');
}
/** the yellow German post box on its post (no brand mark): a slanted lid over the slot, the emptying plate */
function briefkasten(px) {
  const p = px / 100, y = '#F7C500';
  let b = `<rect x="${f1(46 * p)}" y="${f1(70 * p)}" width="${f1(8 * p)}" height="${f1(27 * p)}" fill="#8E9399" stroke="${OUT}" stroke-width="${f1(2 * p)}"/>`;
  b += `<rect x="${f1(24 * p)}" y="${f1(22 * p)}" width="${f1(52 * p)}" height="${f1(50 * p)}" rx="${f1(4 * p)}" fill="${y}" stroke="${OUT}" stroke-width="${f1(2.6 * p)}"/>`;
  b += `<path d="M${f1(20 * p)} ${f1(26 * p)} L${f1(24 * p)} ${f1(10 * p)} L${f1(76 * p)} ${f1(10 * p)} L${f1(80 * p)} ${f1(26 * p)} Z" fill="${y}" stroke="${OUT}" stroke-width="${f1(2.6 * p)}" stroke-linejoin="round"/>`;
  b += `<rect x="${f1(32 * p)}" y="${f1(30 * p)}" width="${f1(36 * p)}" height="${f1(5 * p)}" rx="${f1(2.5 * p)}" fill="${OUT}"/>`;
  b += `<rect x="${f1(38 * p)}" y="${f1(46 * p)}" width="${f1(24 * p)}" height="${f1(14 * p)}" rx="${f1(1.5 * p)}" fill="#FFFFFF" stroke="${OUT}" stroke-width="${f1(1.6 * p)}"/>` + [50, 54].map((yy) => `<path d="M${f1(42 * p)} ${f1(yy * p)} L${f1(58 * p)} ${f1(yy * p)}" stroke="#9C9488" stroke-width="${f1(1.4 * p)}"/>`).join('');
  return svg(px, px, b, 'data-vk2-art="briefkasten"');
}
/** a child at the open door of the group room, waving hello (motion arcs at the raised hand) */
function winken(px) {
  const gy = px - 4, s = (px - 12) / 80;
  let b = `<rect x="0" y="0" width="${f1(px)}" height="${f1(px)}" fill="#FFF6E6"/><rect x="0" y="${f1(gy - 2)}" width="${f1(px)}" height="6" fill="#E8D2B0"/>`;
  const dx = px * 0.08, dw = px * 0.5;
  b += `<rect x="${f1(dx)}" y="${f1(px * 0.1)}" width="${f1(dw)}" height="${f1(gy - px * 0.1)}" fill="#FFFFFF" stroke="${OUT}" stroke-width="2"/><rect x="${f1(dx + 4)}" y="${f1(px * 0.1 + 4)}" width="${f1(dw - 8)}" height="${f1(gy - px * 0.1 - 4)}" fill="#E9F4FA"/>`;
  b += `<path d="M${f1(dx + dw)} ${f1(px * 0.1)} L${f1(dx + dw + px * 0.16)} ${f1(px * 0.16)} L${f1(dx + dw + px * 0.16)} ${f1(gy - 2)} L${f1(dx + dw)} ${f1(gy)} Z" fill="#C98A4E" stroke="${OUT}" stroke-width="2" stroke-linejoin="round"/><circle cx="${f1(dx + dw + px * 0.12)}" cy="${f1(gy - px * 0.4)}" r="2.4" fill="${OUT}"/>`;
  const k = SV.child(dx + dw * 0.5, gy, s, 3, { mood: 'smile', ra: [5, -7, 9, -16] });
  b += k.svg;
  const [hx, hy] = k.p.hand('r');
  b += [1, 1.7].map((m) => `<path d="M${f1(hx + 5 * m * s)} ${f1(hy - 4 * m * s)} q${f1(3 * m * s)} ${f1(4 * m * s)} 0 ${f1(8 * m * s)}" fill="none" stroke="${C.coral}" stroke-width="2.2" stroke-linecap="round"/>`).join('');
  return svg(px, px, b, 'data-vk2-art="winken"');
}
/** children sitting in a circle (the Stuhlkreis), one of them tells (open mouth, a speech bubble) */
function stuhlkreis(w, h) {
  const cx = w / 2;
  // a shallow arc of five chairs seen from the front: the middle one furthest back (the child who is talking), the rug
  // in the middle of the circle, every other child turned toward the one who talks
  let b = `<ellipse cx="${f1(cx)}" cy="${f1(h * 0.86)}" rx="${f1(w * 0.3)}" ry="${f1(h * 0.11)}" fill="#F3E3C4" stroke="#D9C29A" stroke-width="1.4"/>`;
  const X = [0.5, 0.3, 0.7, 0.1, 0.9], Y = [0.72, 0.78, 0.78, 0.97, 0.97], D = [0.78, 0.86, 0.86, 1, 1], ORD = [1, 2, 3, 0, 4];
  const seats = X.map((x, j) => ({ x: x * w, y: Y[j] * h - 10 * (h / 72) * D[j], d: D[j], i: ORD[j] }));
  const s0 = h / 72;
  let bubble = '';
  for (const st of seats) {
    const s = s0 * st.d, gy = st.y + 10 * s;
    const talk = st.i === 1;
    b += `<rect x="${f1(st.x - 11 * s)}" y="${f1(gy - 46 * s)}" width="${f1(22 * s)}" height="${f1(22 * s)}" rx="${f1(2 * s)}" fill="#C98A4E" stroke="${OUT}" stroke-width="1.2"/><rect x="${f1(st.x - 12 * s)}" y="${f1(gy - 26 * s)}" width="${f1(24 * s)}" height="${f1(5 * s)}" fill="#B07A44" stroke="${OUT}" stroke-width="1.2"/>`;
    const k = SV.child(st.x, gy - 4 * s, s, st.i + 1, { mood: talk ? 'open' : 'smile', look: talk ? 0 : (st.x < cx ? 1 : -1), ll: [-2, 9, -2, 18], rl: [2, 9, 2, 18] });
    b += k.svg;
    if (talk) {
      const hh = k.head, bw = 30 * s0, bh = bw * 0.62, bx = hh.x + hh.r + bw * 0.6, by = hh.y - hh.r * 0.9;
      bubble = `<g data-vk2-bubble="1"><path d="M${f1(bx - bw * 0.3)} ${f1(by + bh * 0.3)} L${f1(hh.x + hh.r * 0.7)} ${f1(hh.y + hh.r * 0.2)} L${f1(bx - bw * 0.1)} ${f1(by + bh * 0.42)}" fill="#FFFFFF" stroke="${OUT}" stroke-width="1.4" stroke-linejoin="round"/><ellipse cx="${f1(bx)}" cy="${f1(by)}" rx="${f1(bw / 2)}" ry="${f1(bh / 2)}" fill="#FFFFFF" stroke="${OUT}" stroke-width="1.4"/>` +
        [-1, 0, 1].map((q) => `<path d="M${f1(bx - bw * 0.28)} ${f1(by + q * bh * 0.22)} q${f1(bw * 0.14)} ${f1(-bh * 0.07)} ${f1(bw * 0.28)} 0 t${f1(bw * 0.28)} 0" fill="none" stroke="${OUT}" stroke-width="1.3" stroke-linecap="round"/>`).join('') + '</g>';
    }
  }
  return svg(w, h, b + bubble, 'data-vk2-art="stuhlkreis"');
}
/** the wolf's head lying on its right side toward the viewer's right: big ears, a long snout, the big mouth open (bett)
 * or the eyes shut (jaeger); r = the head radius */
function wolfHead(cx, cy, r, awake) {
  const g = '#8F8F98', lg = '#C9C9D0', o = `stroke="${OUT}" stroke-width="1.8" stroke-linejoin="round"`;
  let b = '';
  // ears behind the head
  b += `<path d="M${f1(cx - r * 0.75)} ${f1(cy - r * 0.35)} L${f1(cx - r * 0.95)} ${f1(cy - r * 1.55)} L${f1(cx - r * 0.15)} ${f1(cy - r * 0.75)} Z" fill="${g}" ${o}/><path d="M${f1(cx - r * 0.7)} ${f1(cy - r * 0.55)} L${f1(cx - r * 0.85)} ${f1(cy - r * 1.3)} L${f1(cx - r * 0.35)} ${f1(cy - r * 0.8)} Z" fill="#E9A9B4"/>`;
  b += `<path d="M${f1(cx - r * 0.05)} ${f1(cy - r * 0.7)} L${f1(cx + r * 0.25)} ${f1(cy - r * 1.75)} L${f1(cx + r * 0.65)} ${f1(cy - r * 0.55)} Z" fill="${g}" ${o}/><path d="M${f1(cx + r * 0.12)} ${f1(cy - r * 0.8)} L${f1(cx + r * 0.27)} ${f1(cy - r * 1.48)} L${f1(cx + r * 0.5)} ${f1(cy - r * 0.7)} Z" fill="#E9A9B4"/>`;
  // the jaws: lower jaw drops when the mouth is open
  const tipX = cx + r * 1.75, ty = cy + r * 0.05;
  if (awake) {
    b += `<path d="M${f1(cx + r * 0.35)} ${f1(cy + r * 0.25)} L${f1(tipX - r * 0.1)} ${f1(ty + r * 0.15)} L${f1(tipX - r * 0.25)} ${f1(ty + r * 0.75)} L${f1(cx + r * 0.3)} ${f1(cy + r * 0.7)} Z" fill="#8C2F2B" ${o}/>`;
    b += `<path d="M${f1(cx + r * 0.3)} ${f1(cy + r * 0.5)} L${f1(tipX - r * 0.25)} ${f1(ty + r * 0.75)} L${f1(tipX - r * 0.3)} ${f1(ty + r * 0.95)} L${f1(cx + r * 0.25)} ${f1(cy + r * 0.85)} Z" fill="${lg}" ${o}/>`;
    b += [0.2, 0.42, 0.64, 0.86].map((t) => { const x = cx + r * 0.5 + (tipX - r * 0.45 - cx - r * 0.5) * t, y = ty + r * 0.15 + (cy + r * 0.25 - ty - r * 0.15) * (1 - t) * 0.2; return `<path d="M${f1(x - r * 0.08)} ${f1(y)} L${f1(x)} ${f1(y + r * 0.2)} L${f1(x + r * 0.08)} ${f1(y)} Z" fill="#FFFFFF" stroke="${OUT}" stroke-width="1"/>`; }).join('');
    b += [0.3, 0.6].map((t) => { const x = cx + r * 0.5 + (tipX - r * 0.6 - cx - r * 0.5) * t, y = cy + r * 0.72 + (ty + r * 0.75 - cy - r * 0.72) * t; return `<path d="M${f1(x - r * 0.08)} ${f1(y)} L${f1(x)} ${f1(y - r * 0.18)} L${f1(x + r * 0.08)} ${f1(y)} Z" fill="#FFFFFF" stroke="${OUT}" stroke-width="1"/>`; }).join('');
  }
  // head and upper snout
  b += `<ellipse cx="${f1(cx)}" cy="${f1(cy)}" rx="${f1(r * 0.85)}" ry="${f1(r * 0.75)}" fill="${g}" ${o}/>`;
  b += `<path d="M${f1(cx + r * 0.3)} ${f1(cy - r * 0.45)} Q${f1(cx + r * 1.1)} ${f1(cy - r * 0.35)} ${f1(tipX)} ${f1(ty - r * 0.1)} Q${f1(tipX + r * 0.05)} ${f1(ty + r * 0.15)} ${f1(tipX - r * 0.1)} ${f1(ty + r * 0.2)} L${f1(cx + r * 0.35)} ${f1(cy + (awake ? r * 0.3 : r * 0.45))} Z" fill="${g}" ${o}/>`;
  if (!awake) b += `<path d="M${f1(cx + r * 0.45)} ${f1(cy + r * 0.42)} L${f1(tipX - r * 0.12)} ${f1(ty + r * 0.2)}" stroke="${OUT}" stroke-width="1.6" stroke-linecap="round"/>`;
  b += `<path d="M${f1(cx - r * 0.55)} ${f1(cy + r * 0.25)} Q${f1(cx)} ${f1(cy + r * 0.85)} ${f1(cx + r * 0.4)} ${f1(cy + r * 0.35)} Q${f1(cx)} ${f1(cy + r * 0.45)} ${f1(cx - r * 0.55)} ${f1(cy + r * 0.25)} Z" fill="${lg}"/>`;
  b += `<ellipse cx="${f1(tipX - r * 0.02)}" cy="${f1(ty - r * 0.02)}" rx="${f1(r * 0.17)}" ry="${f1(r * 0.13)}" fill="${OUT}"/>`;
  // the eye
  b += awake ? `<ellipse cx="${f1(cx + r * 0.3)}" cy="${f1(cy - r * 0.22)}" rx="${f1(r * 0.2)}" ry="${f1(r * 0.16)}" fill="#FFF3B0" stroke="${OUT}" stroke-width="1.4"/><circle cx="${f1(cx + r * 0.36)}" cy="${f1(cy - r * 0.22)}" r="${f1(r * 0.09)}" fill="${OUT}"/><path d="M${f1(cx + r * 0.08)} ${f1(cy - r * 0.42)} L${f1(cx + r * 0.52)} ${f1(cy - r * 0.36)}" stroke="${OUT}" stroke-width="2" stroke-linecap="round"/>`
    : `<path d="M${f1(cx + r * 0.12)} ${f1(cy - r * 0.2)} Q${f1(cx + r * 0.3)} ${f1(cy - r * 0.08)} ${f1(cx + r * 0.48)} ${f1(cy - r * 0.2)}" fill="none" stroke="${OUT}" stroke-width="2" stroke-linecap="round"/>`;
  return b;
}
/**
 * The two bed scenes of Rotkäppchen with the wolf's head LARGE on the pillow (big ears, the big mouth), the nightcap on:
 *   bett    the wolf awake, mouth wide open; Rotkäppchen stands at the right and wonders
 *   jaeger  the wolf asleep (zzz); the Jäger comes in at the right
 * Same frame as lit-de-2b.js rotScene (that module is not edited).
 */
function bedScene(id, w, h) {
  const gy = h - 6, girlS = (h - 22) / 66 * 0.78, adS = (h - 16) / 100;
  const r = Math.min(h * 0.17, w * 0.15);
  const x0 = 6, x1 = w * 0.6, mat = gy - h * 0.24;
  let b = `<rect x="0" y="0" width="${f1(w)}" height="${f1(h)}" fill="#FFF6E6"/><rect x="0" y="${f1(gy - 2)}" width="${f1(w)}" height="${f1(h - gy + 2)}" fill="#E8D2B0"/>`;
  b += `<rect x="${f1(x0)}" y="${f1(mat - h * 0.36)}" width="12" height="${f1(gy - mat + h * 0.36)}" rx="3" fill="#A0703F" stroke="${OUT}" stroke-width="1.5"/><rect x="${f1(x1 - 8)}" y="${f1(mat - 8)}" width="10" height="${f1(gy - mat + 8)}" rx="3" fill="#A0703F" stroke="${OUT}" stroke-width="1.5"/>`;
  b += `<rect x="${f1(x0 + 10)}" y="${f1(mat)}" width="${f1(x1 - x0 - 16)}" height="18" fill="#FFFFFF" stroke="${OUT}" stroke-width="1.4"/>`;
  const hx = x0 + 12 + r * 0.95, hy = mat - r * 0.55;
  b += `<ellipse cx="${f1(hx - r * 0.1)}" cy="${f1(mat - r * 0.2)}" rx="${f1(r * 1.05)}" ry="${f1(r * 0.42)}" fill="#FFFFFF" stroke="${OUT}" stroke-width="1.4"/>`;
  // the blanket over the body, from the neck to the foot of the bed
  b += `<path d="M${f1(hx + r * 0.2)} ${f1(mat + 18)} L${f1(hx + r * 0.2)} ${f1(mat - r * 0.25)} Q${f1(hx + r * 1.2)} ${f1(mat - r * 0.7)} ${f1(x1 - 6)} ${f1(mat - r * 0.35)} L${f1(x1 - 6)} ${f1(mat + 18)} Z" fill="#7FB3E0" stroke="${OUT}" stroke-width="1.5"/>`;
  b += [0.45, 0.65, 0.85].map((t) => `<circle cx="${f1(hx + r * 0.3 + (x1 - hx - r * 0.3) * t)}" cy="${f1(mat + 6)}" r="2.6" fill="#FFFFFF"/>`).join('');
  b += wolfHead(hx, hy, r, id === 'bett');
  b += A.nightcap(hx - r * 0.25, hy - r * 0.5, r * 0.5);
  if (id === 'bett') b += A.rotGirl(w * 0.82, gy, girlS, { turn: -1, look: -1, mood: 'open' }).svg;
  else b += A.zzz(hx + r * 0.2, hy - r * 1.1, Math.max(12, r * 0.4)) + A.hunter(w * 0.84, gy, adS * 0.92, { turn: -1, look: -1 }).svg;
  return `<div data-dk-box data-b2-scene="${id}" data-vk2-bedscene="${id}" style="position:relative;width:${w}px;height:${h}px;overflow:hidden;border-radius:6px;flex-shrink:0">${svg(w, h, b, `data-vk2-art="bett-${id}"`)}</div>`;
}
/** a talk scene where the right child plays with a toy car and looks at it, not at the child who tells */
function toyScene(w, h, v = 0) {
  const gy = h - 3;
  const L = (i) => (v + i * 3) % SV.LOOKS.length;
  const s = Math.min((h - 5) / 80, (w - 2 * Math.min(w * 0.27, h * 0.5) - 16) / 60);
  const half = 17 * s, xl = w / 2 - half, xr = w / 2 + half;
  const bw = Math.min(w * 0.27, h * 0.5), bh = bw * 0.62;
  const left = SV.child(xl, gy, s, L(0), { mood: 'open', look: 1 });
  const right = SV.child(xr, gy, s, L(1), { mood: 'smile', look: 1, turn: 1, ra: [4, 7, 8, 12], la: [1, 8, 5, 13] });
  const [tx, ty] = right.p.hand('r');
  const cs = s * 1.1;
  const car = `<g data-vk2-toy="auto"><rect x="${f1(tx - 2 * cs)}" y="${f1(ty - 6 * cs)}" width="${f1(14 * cs)}" height="${f1(6 * cs)}" rx="${f1(2 * cs)}" fill="${C.red}" stroke="${OUT}" stroke-width="1.3"/><path d="M${f1(tx + 1 * cs)} ${f1(ty - 6 * cs)} L${f1(tx + 3 * cs)} ${f1(ty - 10 * cs)} L${f1(tx + 8 * cs)} ${f1(ty - 10 * cs)} L${f1(tx + 10 * cs)} ${f1(ty - 6 * cs)} Z" fill="#CFE8F5" stroke="${OUT}" stroke-width="1.3"/>` +
    [1, 9].map((dx) => `<circle cx="${f1(tx + dx * cs)}" cy="${f1(ty)}" r="${f1(2.2 * cs)}" fill="${OUT}"/>`).join('') + '</g>';
  const hh = left.head;
  const cx = Math.max(bw / 2 + 2, Math.min(w - bw / 2 - 2, hh.x - (hh.r * 1.25 + bw / 2))), cy = Math.max(bh / 2 + 2, hh.y - hh.r * 0.5);
  const mx = hh.x - hh.r * 0.7, my = hh.y + hh.r * 0.35;
  const tail = `<path d="M${f1(cx + bw * 0.28)} ${f1(cy + bh * 0.26)} L${f1(mx)} ${f1(my)} L${f1(cx + bw * 0.1)} ${f1(cy + bh * 0.4)}" fill="#FFFFFF" stroke="${OUT}" stroke-width="1.6" stroke-linejoin="round"/>`;
  const inner = [-1, 0, 1].map((q) => { const yy = cy + q * bh * 0.22, a = cx - bw * 0.3, z = cx + bw * 0.3; return `<path d="M${f1(a)} ${f1(yy)} q${f1((z - a) / 4)} ${f1(-bh * 0.07)} ${f1((z - a) / 2)} 0 t${f1((z - a) / 2)} 0" fill="none" stroke="${OUT}" stroke-width="1.6" stroke-linecap="round"/>`; }).join('');
  const bub = `<g data-svb-bubble="talk">${tail}<ellipse cx="${f1(cx)}" cy="${f1(cy)}" rx="${f1(bw / 2)}" ry="${f1(bh / 2)}" fill="#FFFFFF" stroke="${OUT}" stroke-width="1.6"/>${tail.replace('stroke="' + OUT + '"', 'stroke="none"')}${inner}</g>`;
  return svg(w, h, left.svg + right.svg + car + bub, 'data-vk2-scene="toy"');
}
/** the sleep letters over a face (müde), the speech bubble over an animal (Fabel), the ground under a dropped ice cream */
const zzzMark = (px) => svg(px * 0.42, px * 0.42, [0, 1, 2].map((k) => txt(px * (0.05 + k * 0.12), px * (0.4 - k * 0.13), 'z', px * (0.17 + k * 0.05), T.teal)).join(''), 'data-vk2-art="zzz"');
const talkBubble = (px) => { const w = px, h = px * 0.62; return svg(w, h, `<path d="M${f1(w * 0.2)} ${f1(h * 0.78)} L${f1(w * 0.02)} ${f1(h * 0.98)} L${f1(w * 0.36)} ${f1(h * 0.86)}" fill="#FFFFFF" stroke="${OUT}" stroke-width="1.6" stroke-linejoin="round"/><ellipse cx="${f1(w * 0.5)}" cy="${f1(h * 0.45)}" rx="${f1(w * 0.46)}" ry="${f1(h * 0.4)}" fill="#FFFFFF" stroke="${OUT}" stroke-width="1.6"/><path d="M${f1(w * 0.2)} ${f1(h * 0.8)} L${f1(w * 0.34)} ${f1(h * 0.74)}" stroke="#FFFFFF" stroke-width="3"/>` + [-1, 0, 1].map((q) => `<path d="M${f1(w * 0.24)} ${f1(h * (0.45 + q * 0.16))} q${f1(w * 0.13)} ${f1(-h * 0.06)} ${f1(w * 0.26)} 0 t${f1(w * 0.26)} 0" fill="none" stroke="${OUT}" stroke-width="1.5" stroke-linecap="round"/>`).join(''), 'data-vk2-art="sprechblase"'); };
const dropGround = (px) => svg(px, px, `<path d="M${f1(px * 0.02)} ${f1(px * 0.86)} L${f1(px * 0.98)} ${f1(px * 0.86)}" stroke="#9C8462" stroke-width="2.4" stroke-linecap="round"/><path d="M${f1(px * 0.2)} ${f1(px * 0.86)} Q${f1(px * 0.14)} ${f1(px * 0.8)} ${f1(px * 0.26)} ${f1(px * 0.78)} Q${f1(px * 0.4)} ${f1(px * 0.74)} ${f1(px * 0.56)} ${f1(px * 0.79)} Q${f1(px * 0.72)} ${f1(px * 0.8)} ${f1(px * 0.68)} ${f1(px * 0.86)} Z" fill="#F7C6D4" stroke="${OUT}" stroke-width="1.4"/>` +
  [[0.12, 0.8], [0.78, 0.82], [0.7, 0.76]].map(([x, y]) => `<circle cx="${f1(px * x)}" cy="${f1(px * y)}" r="${f1(px * 0.025)}" fill="#F7C6D4" stroke="${OUT}" stroke-width="1"/>`).join(''), 'data-vk2-art="eis-boden"');

/** for proto.js: every drawing once */
function PROTO() {
  return [
    ['vorn', bookView('vorn', 120, 120)], ['hinten', bookView('hinten', 120, 120)], ['ruecken', bookView('ruecken', 120, 120)], ['seiten', bookView('seiten', 120, 120)],
    ['voice 1', voiceSign(1, 80)], ['voice 2', voiceSign(2, 80)], ['voice 3', voiceSign(3, 80)], ['kopfhörer', headphones(90)],
    ['plakat', posterSign(80)], ['lupe', magnifier(80)], ['gedicht', poemSign(80)], ['geschichte', storySign(80)],
    ['blume', diagram('blume', 300, 260, { bluete: 1, blatt: 3, 'stängel': 2, wurzel: 4 })], ['baum', diagram('baum', 300, 300, { krone: 2, apfel: 5, ast: 1, stamm: 3, wurzel: 4 })],
    ['malScene', malScene(400, 260)],
    ['listen', ruleScene('listen', 220, 130, 0)], ['hand', ruleScene('hand', 220, 130, 1)], ['look', ruleScene('look', 220, 130, 2)],
    ['interrupt', ruleScene('interrupt', 220, 130, 3)], ['away', ruleScene('away', 220, 130, 4)],
    ['grossmutter', grandmaArt(110)], ['jäger', hunterArt(110)], ['rotkäppchen', rotGirlArt(110)],
    ['weich', softSign(80)], ['hart', hardSign(80)], ['bewegt', motionSign(80)], ['num 2', numSign(2, 60)], ['thumb up', A.thumb('hoch', 70)], ['thumb down', A.thumb('runter', 70)],
    ['toy', toyScene(300, 150, 1)], ['jäger kopf', hunterHead(110)], ['standuhr', standuhr(110)], ['briefpapier', briefpapier(120)], ['briefkasten', briefkasten(120)], ['winken', winken(110)],
    ['stuhlkreis', stuhlkreis(144, 80)], ['stuhlkreis-gross', stuhlkreis(288, 160)], ['bett', bedScene('bett', 300, 250)], ['jaeger', bedScene('jaeger', 205, 250)], ['zzz', zzzMark(80)], ['blase', talkBubble(40)], ['eis boden', dropGround(100)],
  ];
}

/** the drawn pictures a bank entry names with art:<name> (px = the square it fills) */
const DRAWN = { fluestern: (px) => voiceSign(1, px), briefpapier, briefkasten, standuhr, winken, 'jaeger-kopf': hunterHead, stuhlkreis: (px) => stuhlkreis(Math.round(px * 1.8), px) };
const drawn = (name, px) => { if (!DRAWN[name]) throw new Error('vk-de-lit2-art: no drawing ' + name); return DRAWN[name](px); };

module.exports = { svg, esc, softSign, hardSign, motionSign, numSign, bookView, coverHtml, voiceSign, headphones, storySign, posterSign, magnifier, poemSign, diagram, malScene, ruleScene, stripCues, grandmaArt, hunterArt, rotGirlArt, PROTO,
  hunterHead, standuhr, briefpapier, briefkasten, winken, stuhlkreis, bedScene, toyScene, zzzMark, talkBubble, dropGround, drawn };
