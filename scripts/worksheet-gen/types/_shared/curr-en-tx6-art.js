/**
 * curr-en-tx6-art.js — the drawings of the English Texas batch TX6 (pre-K pages K-870 … K-891, Daily Teaching System,
 * 2026-12-15; factory curr-en-tx6.js). Pure functions that return SVG markup; nothing here reads a picture or the cache
 * while the module loads (library pictures are placed only through lib() at build time).
 *
 * People are the SK figures (dk-social-k-art.js person(), armTo()): every drawing that shows people takes its looks
 * (skin, hair, clothes) from the caller, so a page varies them. The Texas flag is TX2's drawing (curr-en-tx2-art.js,
 * Texas Government Code §3100.002), imported and never changed; the United States flag is drawn here with its 50 stars
 * in nine rows (6 and 5 alternating) and 13 stripes, the blue field over the top seven.
 */
'use strict';
const P = require('./dk-social-k-art.js');
const T4A = require('./curr-en-t4-art.js');
const TX2A = require('./curr-en-tx2-art.js');
const { f1, OUT, person, armTo, motion } = P;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const lib = (p, x, y, w, h) => T4A.lib(p, x, y, w, h);
const svg = (w, h, vb, body, name, attrs = '') => `<svg xmlns="http://www.w3.org/2000/svg" width="${f1(w)}" height="${f1(h)}" viewBox="${vb}" style="display:block;overflow:hidden" data-lcs-prim="sk-art" data-tx6-art="${name}"${attrs ? ' ' + attrs : ''}>${body}</svg>`;
const kid = (look, o) => person(Object.assign({ age: 'child', skin: look.skin, hair: look.hair, hairColor: look.hairColor, top: look.top, bottom: look.bottom || 'pants', bottomColor: look.bottomColor || 'denim' }, o));
const adult = (look, o) => person(Object.assign({ age: 'adult', skin: look.skin, hair: look.hair, hairColor: look.hairColor, top: look.top, bottom: look.bottom || 'pants', bottomColor: look.bottomColor || 'navy' }, o));
const floor = (y, w = 100) => `<rect x="0" y="${f1(y)}" width="${w}" height="${f1(100 - y + 40)}" fill="#F4EBD9"/><line x1="0" y1="${f1(y)}" x2="${w}" y2="${f1(y)}" stroke="#E0D3BC" stroke-width="1"/>`;
const BLOCK = ['#D9534F', '#4A7BD0', '#F4C542', '#6BB36B', '#F39C40', '#8E6CC5'];
const block = (x, y, w, h, c, rot = 0) => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="1" fill="${c}" stroke="${OUT}" stroke-width="1"${rot ? ` transform="rotate(${rot} ${f1(x + w / 2)} ${f1(y + h / 2)})"` : ''}/>`;

/* ================================================================ K-870 the try-again stories (4 steps each) */
/** one picture of a story: step 1 builds, 2 it falls (a sad face), 3 tries another way, 4 it works (a smile) */
function tryFrame(story, step, look, w = 140) {
  const fl = 86;
  let s = `<rect x="0" y="0" width="100" height="100" fill="#FFFFFF"/>` + floor(fl);
  const mood = step === 2 ? 'sad' : step === 4 ? 'smile' : 'calm';
  const kx = story === 'puzzle' ? 16 : 22;
  if (story === 'tower') {
    if (step === 1) for (let i = 0; i < 6; i++) s += block(58, fl - 9 * (i + 1), 10, 9, BLOCK[i % 6]);
    if (step === 2) [[46, fl - 8, 12, 25], [60, fl - 8, 12, -15], [74, fl - 8, 12, 40], [55, fl - 16, 12, 70], [84, fl - 8, 10, 10], [68, fl - 15, 10, -50]].forEach(([x, y, a, r], i) => { s += block(x, y, 10, 8, BLOCK[i % 6], r); });
    if (step === 3 || step === 4) {
      const rows = step === 3 ? [[46, 4, 9], [51, 3, 8]] : [[46, 4, 9], [51, 3, 8], [55, 2, 8], [59, 1, 8], [59, 1, 8]];
      let y = fl;
      rows.forEach(([x, n, h], r) => { y -= h; for (let i = 0; i < n; i++) s += block(x + i * 10, y, 10, h, BLOCK[(r + i) % 6]); });
    }
  }
  if (story === 'bridge') {
    const car = (x, y) => lib('toys/car', x, y, 22, 14);
    const pill = (x, n) => { let t = ''; for (let i = 0; i < n; i++) t += block(x, fl - 8 * (i + 1), 9, 8, BLOCK[(i + (x > 70 ? 3 : 0)) % 6]); return t; };
    if (step === 1) s += pill(44, 3) + pill(84, 3) + car(56, fl - 14);
    if (step === 2) s += pill(44, 3) + pill(84, 3) + block(58, fl - 7, 28, 6, '#8E6CC5', 18) + car(54, fl - 14);
    // step 3: Leo pushes the left pile closer (its old place dashed, an arrow over it); the plank waits on the floor
    if (step === 3) s += [0, 1, 2].map((i) => `<rect x="42" y="${fl - 8 * (i + 1)}" width="9" height="8" fill="none" stroke="#9A9184" stroke-width="0.9" stroke-dasharray="1.8 1.4"/>`).join('') + pill(52, 3) + pill(76, 3) +
      `<path d="M40,${fl - 32} H58" stroke="#2A9D8F" stroke-width="3" stroke-linecap="round"/><path d="M57,${fl - 37} L65,${fl - 32} L57,${fl - 27} Z" fill="#2A9D8F"/>` + block(58, fl + 3, 36, 6, '#8E6CC5');
    if (step === 4) s += pill(52, 3) + pill(76, 3) + block(50, fl - 30, 36, 6, '#8E6CC5') + car(56, fl - 44);
  }
  if (story === 'bridge' && step === 3) {
    const o = { x: 34, y: fl, s: 1.05, mood: 'calm', turn: 1, look: 1 };
    o.ra = armTo(o, 'r', 53, fl - 14); o.la = armTo(o, 'l', 52, fl - 20);
    return svg(w, w, '0 0 100 100', s + kid(look, o).svg, `try-${story}-${step}`, `data-tx6-step="${step}"`);
  }
  if (story === 'puzzle') {
    // a 2 x 2 puzzle on the floor; the last piece is held beside it (step 2: the wrong way round, step 3: turning it)
    const bx = 58, by = fl - 34, c = ['#4A7BD0', '#6BB36B', '#F4C542', '#D9534F'];
    s += `<rect x="${bx - 2}" y="${by - 2}" width="38" height="38" rx="2" fill="#FFF7E6" stroke="${OUT}" stroke-width="1"/>`;
    const piece = (i, x, y, rot = 0) => `<g transform="rotate(${rot} ${f1(x + 8.5)} ${f1(y + 8.5)})"><rect x="${f1(x)}" y="${f1(y)}" width="17" height="17" fill="${c[i]}" stroke="${OUT}" stroke-width="1"/><circle cx="${f1(x + 17)}" cy="${f1(y + 8.5)}" r="3.4" fill="${c[i]}" stroke="${OUT}" stroke-width="1"/></g>`;
    s += piece(0, bx, by) + piece(1, bx + 17, by) + piece(2, bx, by + 17);
    if (step === 1 || step === 4) s += step === 4 ? piece(3, bx + 17, by + 17, 180) : `<rect x="${bx + 17}" y="${by + 17}" width="17" height="17" fill="#FFFFFF" stroke="${OUT}" stroke-width="1" stroke-dasharray="2 2"/>` + piece(3, 36, fl - 18, 0);
    if (step === 2) s += `<rect x="${bx + 17}" y="${by + 17}" width="17" height="17" fill="#FFFFFF" stroke="${OUT}" stroke-width="1" stroke-dasharray="2 2"/>` + piece(3, bx + 22, by + 24, 0) + `<path d="M${bx + 40},${by + 18} l6,6 m0,-6 l-6,6" stroke="#D9534F" stroke-width="2.4" stroke-linecap="round"/>`;
    if (step === 3) s += `<rect x="${bx + 17}" y="${by + 17}" width="17" height="17" fill="#FFFFFF" stroke="${OUT}" stroke-width="1" stroke-dasharray="2 2"/>` + piece(3, 36, fl - 20, 90) + `<path d="M34,${fl - 26} a9,9 0 1,1 14,0" fill="none" stroke="${OUT}" stroke-width="1.6"/><path d="M48,${fl - 26} l-1,-5 l-4,3 z" fill="${OUT}"/>`;
  }
  const k = kid(look, { x: kx, y: fl, s: 1.05, mood, turn: 1, look: 1, ...(step === 4 ? { la: [-7, -6, -11, -15], ra: [7, -6, 11, -15] } : {}), tear: step === 2 });
  s += k.svg;
  return svg(w, w, '0 0 100 100', s, `try-${story}-${step}`, `data-tx6-step="${step}"`);
}

/* ================================================================ same / different (K-876, K-887) */
function sameIcon(kind, px = 70) {
  const a = `<circle cx="28" cy="30" r="15" fill="#4A7BD0" stroke="${OUT}" stroke-width="2"/>`;
  const b = kind === 'same' ? `<circle cx="72" cy="30" r="15" fill="#4A7BD0" stroke="${OUT}" stroke-width="2"/>` : `<path d="M72,14 L88,44 L56,44 Z" fill="#F39C40" stroke="${OUT}" stroke-width="2" stroke-linejoin="round"/>`;
  return svg(px, px * 0.5, '0 0 100 50', a + b, 'icon-' + kind);
}

/* ================================================================ K-872 feelings: what to do (one child, an action) */
function actionCard(kind, look, grown, w = 130) {
  const fl = 92;
  let s = `<rect x="0" y="0" width="100" height="100" fill="#FFFFFF"/>` + floor(fl);
  // a speech bubble: the child talks (the words are on the card's caption, big enough to read)
  const bubble = (x, y) => `<rect x="${f1(x)}" y="${f1(y)}" width="30" height="14" rx="6" fill="#FFFFFF" stroke="${OUT}" stroke-width="1.2"/><path d="M${f1(x + 20)},${f1(y + 14)} l4,6 l1,-6" fill="#FFFFFF" stroke="${OUT}" stroke-width="1.2" stroke-linejoin="round"/>` + [8, 15, 22].map((d) => `<circle cx="${f1(x + d)}" cy="${f1(y + 7)}" r="2" fill="${OUT}"/>`).join('');
  if (kind === 'breathe') {
    const o = { x: 40, y: fl, s: 1.15, mood: 'calm' };
    s += kid(look, Object.assign(o, { la: armTo(o, 'l', 34, fl - 38), ra: armTo(o, 'r', 46, fl - 38) })).svg;
    s += `<path d="M58,40 q8,-6 16,0 q8,6 16,0" fill="none" stroke="#7EC8E3" stroke-width="2.4" stroke-linecap="round"/><path d="M60,48 q7,-5 14,0" fill="none" stroke="#7EC8E3" stroke-width="2" stroke-linecap="round"/>` + bubble(52, 8, 'I am mad.');
  }
  if (kind === 'knock') {
    const o = { x: 30, y: fl, s: 1.15, mood: 'open', turn: 1, look: 1 };
    s += kid(look, Object.assign(o, { ra: armTo(o, 'r', 58, fl - 40) })).svg;
    [[60, fl - 8, 25], [72, fl - 20, -30], [82, fl - 8, 60], [66, fl - 34, 40], [86, fl - 26, -20]].forEach(([x, y, r], i) => { s += block(x, y, 10, 8, BLOCK[i % 6], r); });
    s += motion(58, fl - 46, -1, 3, 8);
  }
  if (kind === 'tell') {
    const g = { x: 70, y: fl, s: 0.78, mood: 'smile', turn: -1, look: -1 };
    s += adult(grown, g).svg;
    const o = { x: 30, y: fl, s: 1.05, mood: 'sad', turn: 1, look: 1 };
    s += kid(look, o).svg + bubble(4, 8, 'I feel sad.');
  }
  if (kind === 'throw') {
    const o = { x: 34, y: fl, s: 1.15, mood: 'open', turn: 1, look: 1 };
    s += kid(look, Object.assign(o, { ra: [6, -8, 10, -20] })).svg;
    s += lib('toys/teddy_bear', 62, 8, 18, 18) + lib('toys/ball', 80, 30, 14, 14) + lib('toys/car', 66, 44, 18, 12) + motion(60, 30, -1, 3, 8);
  }
  if (kind === 'hold') {
    const g = { x: 66, y: fl, s: 0.8, mood: 'smile', turn: -1, look: -1 };
    const o = { x: 34, y: fl, s: 1.05, mood: 'calm', turn: 1, look: 1 };
    P.linkHands([o, g]);
    s += adult(grown, g).svg + kid(look, o).svg;
  }
  if (kind === 'run') {
    const g = { x: 18, y: fl, s: 0.8, mood: 'open', turn: 1, look: 1 };
    s += adult(grown, Object.assign(g, { ra: [8, 2, 16, -4] })).svg;
    const o = { x: 68, y: fl, s: 1.05, mood: 'open', turn: 1, look: 1, ll: [-6, 10, -12, 22], rl: [6, 8, 8, 24], la: [-8, 4, -14, 6], ra: [8, 4, 14, -2] };
    s += kid(look, o).svg + motion(48, fl - 50, -1, 3, 12);
  }
  return svg(w, w, '0 0 100 100', s, 'act-' + kind, `data-tx6-act="${kind}"`);
}

/* ================================================================ K-873 two friends, one toy */
function hourglass(x, y, h) {
  const w = h * 0.62;
  return `<g data-tx6-drawn="sand-timer"><rect x="${f1(x - w / 2 - 2)}" y="${f1(y)}" width="${f1(w + 4)}" height="${f1(h * 0.08)}" rx="1" fill="#8B5E3C" stroke="${OUT}" stroke-width="1"/><rect x="${f1(x - w / 2 - 2)}" y="${f1(y + h * 0.92)}" width="${f1(w + 4)}" height="${f1(h * 0.08)}" rx="1" fill="#8B5E3C" stroke="${OUT}" stroke-width="1"/>` +
    `<path d="M${f1(x - w / 2)},${f1(y + h * 0.08)} L${f1(x + w / 2)},${f1(y + h * 0.08)} L${f1(x + 2)},${f1(y + h * 0.5)} L${f1(x + w / 2)},${f1(y + h * 0.92)} L${f1(x - w / 2)},${f1(y + h * 0.92)} L${f1(x - 2)},${f1(y + h * 0.5)} Z" fill="#EEF6F8" stroke="${OUT}" stroke-width="1"/>` +
    `<path d="M${f1(x - w * 0.3)},${f1(y + h * 0.2)} L${f1(x + w * 0.3)},${f1(y + h * 0.2)} L${f1(x)},${f1(y + h * 0.46)} Z" fill="#F4C542"/><path d="M${f1(x - w * 0.42)},${f1(y + h * 0.9)} Q${f1(x)},${f1(y + h * 0.66)} ${f1(x + w * 0.42)},${f1(y + h * 0.9)} Z" fill="#F4C542"/><line x1="${f1(x)}" y1="${f1(y + h * 0.5)}" x2="${f1(x)}" y2="${f1(y + h * 0.86)}" stroke="#F4C542" stroke-width="1.2" stroke-dasharray="1.5 1.5"/></g>`;
}
/** the problem: two children reach for one toy */
function conflictScene(toy, looks, w = 200) {
  const fl = 88;
  let s = `<rect x="0" y="0" width="140" height="100" fill="#FFFFFF"/>` + floor(fl, 140);
  s += lib(toy, 54, fl - 34, 32, 32);
  const a = { x: 28, y: fl, s: 1.1, mood: 'open', turn: 1, look: 1 }, b = { x: 112, y: fl, s: 1.1, mood: 'open', turn: -1, look: -1 };
  s += kid(looks[0], Object.assign(a, { ra: armTo(a, 'r', 56, fl - 22) })).svg + kid(looks[1], Object.assign(b, { la: armTo(b, 'l', 84, fl - 22) })).svg;
  return svg(w, w * 100 / 140, '0 0 140 100', s, 'conflict', `data-tx6-toy="${esc(toy)}"`);
}
/** a way to solve it, drawn with the toy */
function fixCard(id, toy, looks, grown, w = 120) {
  const fl = 92;
  let s = `<rect x="0" y="0" width="100" height="100" fill="#FFFFFF"/>` + floor(fl);
  const A = looks[0], B = looks[1];
  if (id === 'turns') {
    s += lib(toy, 18, fl - 26, 24, 24) + kid(A, { x: 24, y: fl, s: 0.95, mood: 'smile', turn: 1, look: 1 }).svg + kid(B, { x: 76, y: fl, s: 0.95, mood: 'smile', turn: -1, look: -1 }).svg;
    s += `<path d="M38,22 A14,10 0 0,1 62,22" fill="none" stroke="#2A9D8F" stroke-width="2.6"/><path d="M62,22 l-1,-6 l-5,4 z" fill="#2A9D8F"/><path d="M62,34 A14,10 0 0,1 38,34" fill="none" stroke="#2A9D8F" stroke-width="2.6"/><path d="M38,34 l1,6 l5,-4 z" fill="#2A9D8F"/>`;
  }
  // the timer: one friend plays with the toy, the other sits by the sand timer and watches it (her turn is next)
  if (id === 'timer') {
    const a = { x: 16, y: fl, s: 0.82, mood: 'smile', turn: 1, look: 1 }, b = { x: 84, y: fl, s: 0.82, mood: 'calm', turn: -1, look: -1 };
    a.ra = armTo(a, 'r', 30, fl - 18);
    b.la = armTo(b, 'l', 68, fl - 26);
    s += lib(toy, 24, fl - 26, 22, 22) + hourglass(58, fl - 40, 40) + kid(A, a).svg + kid(B, b).svg;
  }
  if (id === 'adult') s += adult(grown, { x: 66, y: fl, s: 0.8, mood: 'smile', turn: -1, look: -1 }).svg + kid(A, { x: 28, y: fl, s: 0.95, mood: 'calm', turn: 1, look: 1 }).svg + lib(toy, 2, fl - 20, 18, 18);
  if (id === 'grab') {
    // the child who grabs: a plain child's face with a frown; the arm and the toy at chest height, never across the face
    const a = { x: 26, y: fl, s: 0.95, mood: 'sad', turn: 1, look: 1 }, b = { x: 76, y: fl, s: 0.95, mood: 'sad', turn: -1, look: -1, tear: true };
    s += kid(B, Object.assign(b, { la: armTo(b, 'l', 54, fl - 26) })).svg + kid(A, Object.assign(a, { ra: armTo(a, 'r', 42, fl - 24) })).svg + lib(toy, 38, fl - 36, 20, 20);
  }
  if (id === 'mine') {
    const a = { x: 30, y: fl, s: 0.95, mood: 'open', turn: 1, look: 1 };
    s += kid(A, Object.assign(a, { ra: armTo(a, 'r', 40, fl - 26), la: armTo(a, 'l', 30, fl - 25) })).svg + lib(toy, 25, fl - 38, 20, 20) + kid(B, { x: 80, y: fl, s: 0.9, mood: 'sad', turn: -1, look: -1 }).svg;
    s += `<rect x="40" y="4" width="34" height="16" rx="6" fill="#FFFFFF" stroke="${OUT}" stroke-width="1"/><text x="57" y="16" font-family="Nunito, sans-serif" font-weight="900" font-size="10" text-anchor="middle" fill="#D9534F">Mine!</text>`;
  }
  return svg(w, w, '0 0 100 100', s, 'fix-' + id, `data-tx6-fix="${id}"`);
}

/* ================================================================ K-874 voice levels */
function voiceIcon(kind, px = 60) {
  const n = kind === 'whisper' ? 1 : kind === 'inside voice' ? 2 : 3;
  let s = `<circle cx="30" cy="40" r="22" fill="#F4C542" stroke="${OUT}" stroke-width="2"/><circle cx="23" cy="34" r="2.4" fill="${OUT}"/><circle cx="37" cy="34" r="2.4" fill="${OUT}"/>`;
  s += kind === 'whisper' ? `<ellipse cx="30" cy="49" rx="3" ry="2.4" fill="#8C2F2B"/><line x1="18" y1="58" x2="18" y2="40" stroke="${OUT}" stroke-width="3" stroke-linecap="round"/>` : `<ellipse cx="30" cy="49" rx="${kind === 'inside voice' ? 5 : 8}" ry="${kind === 'inside voice' ? 4 : 7}" fill="#8C2F2B"/>`;
  for (let i = 0; i < n; i++) s += `<path d="M${58 + i * 11},${26 - i * 4} Q${66 + i * 13},40 ${58 + i * 11},${54 + i * 4}" fill="none" stroke="#2A9D8F" stroke-width="3.2" stroke-linecap="round"/>`;
  return svg(px * 1.6, px, '0 0 96 80', s, 'voice-' + kind.replace(/ /g, '-'));
}
/** the zzz of a sleeping baby, laid over a picture */
const zzz = (px) => svg(px, px, '0 0 40 40', `<text x="22" y="16" font-family="Baloo 2, cursive" font-weight="800" font-size="14" fill="#4A7BD0">z</text><text x="28" y="9" font-family="Baloo 2, cursive" font-weight="800" font-size="10" fill="#4A7BD0">z</text><text x="12" y="24" font-family="Baloo 2, cursive" font-weight="800" font-size="17" fill="#4A7BD0">Z</text>`, 'zzz');
/** a baby asleep in a crib (side view: the headboard bars behind, the low front rail below the mattress, so the baby
 *  shows), with a zzz */
function babyAsleep(w = 90, skinKey = 's2') {
  const skin = (P.SKIN && P.SKIN[skinKey]) || '#F2C9A0', wood = '#B9844F';
  let s = `<rect x="0" y="0" width="100" height="100" fill="#FFFFFF"/>`;
  // the back: a headboard with bars, between two posts
  s += `<rect x="12" y="34" width="76" height="28" fill="#FBF3E4" stroke="${OUT}" stroke-width="1.2"/>` + [20, 28, 36, 44, 52, 60, 68, 76].map((x) => `<line x1="${x}" y1="34" x2="${x}" y2="62" stroke="${wood}" stroke-width="2.2"/>`).join('') +
    `<rect x="10" y="31" width="80" height="5" rx="2" fill="${wood}" stroke="${OUT}" stroke-width="1.2"/>`;
  // the mattress and the pillow
  s += `<rect x="11" y="60" width="78" height="9" rx="2" fill="#FFFFFF" stroke="${OUT}" stroke-width="1.2"/><ellipse cx="25" cy="58" rx="11" ry="5" fill="#FFFFFF" stroke="${OUT}" stroke-width="1.2"/>`;
  // the baby: its head on the pillow, eyes shut, under a blanket
  s += `<path d="M36,61 C36,46 50,43 62,47 C72,44 84,48 86,61 Z" fill="#9CC9EE" stroke="${OUT}" stroke-width="1.3" stroke-linejoin="round"/>` + [[48, 54], [60, 52], [72, 55], [56, 58], [78, 59]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="#FFFFFF"/>`).join('') +
    `<path d="M34,51 Q44,47 44,58" fill="#9CC9EE" stroke="${OUT}" stroke-width="1.3"/>`;
  s += `<circle cx="27" cy="51" r="9.5" fill="${skin}" stroke="${OUT}" stroke-width="1.3"/><path d="M24,42.5 q3,-3 5,0" fill="none" stroke="#7B4A26" stroke-width="1.6" stroke-linecap="round"/>` +
    `<path d="M22,50 q2,2 4,0 M29,50 q2,2 4,0" fill="none" stroke="${OUT}" stroke-width="1.3" stroke-linecap="round"/><circle cx="22" cy="54" r="1.8" fill="#F2A0A0" opacity="0.8"/><circle cx="33" cy="54" r="1.8" fill="#F2A0A0" opacity="0.8"/><path d="M26,56 q1.6,1.2 3,0" fill="none" stroke="${OUT}" stroke-width="1.1" stroke-linecap="round"/>`;
  // the posts and the low front rail with its bars
  s += `<rect x="6" y="26" width="7" height="68" rx="2" fill="${wood}" stroke="${OUT}" stroke-width="1.2"/><circle cx="9.5" cy="25" r="4" fill="${wood}" stroke="${OUT}" stroke-width="1.2"/><rect x="87" y="26" width="7" height="68" rx="2" fill="${wood}" stroke="${OUT}" stroke-width="1.2"/><circle cx="90.5" cy="25" r="4" fill="${wood}" stroke="${OUT}" stroke-width="1.2"/>` +
    `<rect x="12" y="68" width="76" height="5" rx="2" fill="${wood}" stroke="${OUT}" stroke-width="1.2"/>` + [20, 28, 36, 44, 52, 60, 68, 76].map((x) => `<rect x="${x - 1.4}" y="73" width="2.8" height="13" fill="${wood}" stroke="${OUT}" stroke-width="0.6"/>`).join('') +
    `<rect x="12" y="85" width="76" height="5" rx="2" fill="${wood}" stroke="${OUT}" stroke-width="1.2"/>`;
  s += `<text x="58" y="26" font-family="Baloo 2, cursive" font-weight="800" font-size="17" fill="#4A7BD0">Z</text><text x="70" y="17" font-family="Baloo 2, cursive" font-weight="800" font-size="13" fill="#4A7BD0">z</text><text x="79" y="10" font-family="Baloo 2, cursive" font-weight="800" font-size="10" fill="#4A7BD0">z</text>`;
  return svg(w, w, '0 0 100 100', s, 'baby-asleep');
}
/** two children side by side at the library shelves, one with a book */
function libraryFriends(looks, w = 90) {
  const fl = 96;
  let s = `<rect x="0" y="0" width="100" height="100" fill="#FFFFFF"/>` + lib('furniture/bookcase', 0, 2, 50, 88) + lib('furniture/bookcase', 50, 2, 50, 88) + floor(fl);
  const a = { x: 28, y: fl, s: 1.08, mood: 'smile', turn: 1, look: 1 }, b = { x: 74, y: fl, s: 1.08, mood: 'smile', turn: -1, look: -1 };
  a.ra = armTo(a, 'r', 42, fl - 32);
  s += kid(looks[0], a).svg + kid(looks[1], b).svg + lib('classroom/book', 38, fl - 40, 16, 14);
  return svg(w, w, '0 0 100 100', s, 'library-friends');
}
/** the drawing of a place card whose picture is a drawing ('art:baby-asleep', 'art:library-friends') */
function placeArt(name, looks, w = 90) {
  if (name === 'art:baby-asleep') return babyAsleep(w, looks[0].skin);
  if (name === 'art:library-friends') return libraryFriends(looks, w);
  throw new Error('curr-en-tx6-art: no place drawing ' + name);
}
/** a listener: a friend (a child) or the principal (a grown-up with a name badge) */
function listener(kind, look, w = 110) {
  const fl = 96;
  let s = `<rect x="0" y="0" width="100" height="100" fill="#FFFFFF"/>`;
  if (kind === 'friend') s += kid(look, { x: 50, y: fl, s: 1.3, mood: 'smile', la: [-7, -6, -11, -15] }).svg;
  else s += adult(look, { x: 50, y: fl, s: 0.92, mood: 'smile' }).svg + `<rect x="51" y="36" width="12" height="7" rx="1" fill="#FFFFFF" stroke="${OUT}" stroke-width="0.8"/><line x1="53" y1="39.5" x2="61" y2="39.5" stroke="#2A9D8F" stroke-width="1.4"/>`;
  return svg(w, w, '0 0 100 100', s, 'listener-' + kind);
}

/* ================================================================ K-871 the classroom: bins, carrying scissors */
/** a bin with its label (the same picture as what lives in it) and the things inside */
function bin(label, inside, w = 150) {
  const h = w * 0.8;
  let s = '';
  inside.forEach((p, i) => { s += lib(p, 14 + i * 38, 4, 34, 34); });
  s += `<path d="M6,30 L94,30 L88,78 L12,78 Z" fill="#7EC8E3" stroke="${OUT}" stroke-width="1.6" stroke-linejoin="round"/><rect x="34" y="42" width="32" height="30" rx="3" fill="#FFFFFF" stroke="${OUT}" stroke-width="1"/>` + lib(label, 36, 44, 28, 26);
  return svg(w, h, '0 0 100 80', s, 'bin', `data-tx6-bin="${esc(label)}"`);
}
/** a bin seen from the front, its label only (the picture of what lives in it) */
function binLabel(label, w = 100) {
  const s = `<path d="M6,30 L94,30 L88,78 L12,78 Z" fill="#7EC8E3" stroke="${OUT}" stroke-width="1.6" stroke-linejoin="round"/><rect x="27" y="33" width="46" height="43" rx="4" fill="#FFFFFF" stroke="${OUT}" stroke-width="1.2"/>` + lib(label, 29, 35, 42, 39);
  return svg(w, w * 52 / 100, '0 28 100 52', s, 'bin', `data-tx6-bin="${esc(label)}"`);
}
/** one child standing, a calm face (the feeling is the child's to tell, never drawn) */
function standKid(look, w = 80, mood = 'calm') {
  const s = `<rect x="0" y="0" width="60" height="80" fill="#FFFFFF"/>` + kid(look, { x: 30, y: 78, s: 1.08, mood }).svg;
  return svg(w, w * 80 / 60, '0 0 60 80', s, 'stand-kid');
}
function carryScissors(safe, look, w = 130) {
  const fl = 94;
  let s = `<rect x="0" y="0" width="100" height="100" fill="#FFFFFF"/>` + floor(fl);
  if (safe) {
    const o = { x: 46, y: fl, s: 1.15, mood: 'calm', turn: 1, look: 1 };
    o.ra = armTo(o, 'r', 60, fl - 40);
    s += kid(look, o).svg + `<g transform="translate(62 ${fl - 44}) rotate(90)">${lib('classroom/scissors', -4, -16, 48, 32)}</g>`;
  } else {
    const o = { x: 40, y: fl, s: 1.1, mood: 'open', turn: 1, look: 1, ll: [-6, 10, -12, 22], rl: [6, 8, 8, 24], la: [-8, 4, -14, 6] };
    o.ra = [8, -8, 12, -22];
    s += kid(look, o).svg + `<g transform="translate(62 16) rotate(-90)">${lib('classroom/scissors', -24, -16, 48, 32)}</g>` + motion(18, fl - 56, -1, 3, 12);
  }
  return svg(w, w, '0 0 100 100', s, 'scissors-' + (safe ? 'safe' : 'unsafe'), `data-tx6-safe="${safe ? 1 : 0}"`);
}

/* ================================================================ K-875 a child with a thing (his / her) */
function childWith(look, thing, w = 120) {
  const fl = 96;
  let s = `<rect x="0" y="0" width="100" height="100" fill="#FFFFFF"/>` + floor(fl);
  const o = { x: 40, y: fl, s: 1.2, mood: 'smile', turn: 1, look: 1 };
  o.ra = armTo(o, 'r', 66, fl - 36);
  s += kid(look, o).svg + lib(thing, 62, fl - 52, 32, 32);
  return svg(w, w, '0 0 100 100', s, 'child-with', `data-tx6-thing="${esc(thing)}"`);
}
/** one or two children jumping (he jumps / they jump) */
function jumpers(n, looks, w = 120) {
  let s = `<rect x="0" y="0" width="100" height="100" fill="#FFFFFF"/>` + floor(94);
  const xs = n === 1 ? [50] : [30, 72];
  xs.forEach((x, i) => { s += kid(looks[i], { x, y: 84, s: n === 1 ? 1.05 : 0.95, mood: 'smile', la: [-7, -6, -11, -15], ra: [7, -6, 11, -15], ll: [-4, 8, -6, 14], rl: [4, 8, 6, 14] }).svg + `<ellipse cx="${x}" cy="94" rx="10" ry="2" fill="#D9CDB4"/>`; });
  return svg(w, w, '0 0 100 100', s, 'jumpers-' + n, `data-tx6-count="${n}"`);
}

/* ================================================================ K-879 a sign; a start dot and arrows */
const openSign = (px) => svg(px, px, '0 0 100 100', `<line x1="30" y1="6" x2="30" y2="28" stroke="${OUT}" stroke-width="2"/><line x1="70" y1="6" x2="70" y2="28" stroke="${OUT}" stroke-width="2"/><rect x="8" y="28" width="84" height="44" rx="6" fill="#F2784B" stroke="${OUT}" stroke-width="2"/><rect x="14" y="34" width="72" height="32" rx="4" fill="#FFFFFF"/><text x="50" y="58" font-family="Baloo 2, cursive" font-weight="800" font-size="22" text-anchor="middle" fill="#D9534F">OPEN</text>` + lib('bakery/bread', 36, 72, 28, 24), 'open-sign');
/** the start dot and the two arrows (left to right, top to bottom) */
const startArrows = (h = 40) => svg(70, h, '0 0 70 40', `<circle cx="9" cy="9" r="7" fill="#6BB36B" stroke="${OUT}" stroke-width="1.2"/><line x1="20" y1="9" x2="58" y2="9" stroke="${OUT}" stroke-width="2.4"/><path d="M58,4 L66,9 L58,14 Z" fill="${OUT}"/><line x1="9" y1="20" x2="9" y2="32" stroke="${OUT}" stroke-width="2.4"/><path d="M4,30 L9,38 L14,30 Z" fill="${OUT}"/>`, 'start-arrows', 'data-tx6-start="1"');
const startDot = () => svg(18, 18, '0 0 18 18', `<circle cx="9" cy="9" r="7" fill="#6BB36B" stroke="${OUT}" stroke-width="1.2"/>`, 'start-dot', 'data-tx6-start="1"');

/* ================================================================ K-880 the revision icons */
function reviseIcon(kind, px = 56) {
  const card = (x, y, t, c = '#FFFFFF') => `<rect x="${x}" y="${y}" width="26" height="16" rx="3" fill="${c}" stroke="${OUT}" stroke-width="1.4"/><text x="${x + 13}" y="${y + 12}" font-family="Nunito, sans-serif" font-weight="800" font-size="9" text-anchor="middle" fill="${OUT}">${t}</text>`;
  let s = '';
  if (kind === 'add') s = card(6, 30, 'big') + `<circle cx="60" cy="38" r="14" fill="#6BB36B" stroke="${OUT}" stroke-width="1.4"/><path d="M60,30 v16 M52,38 h16" stroke="#FFFFFF" stroke-width="3.4" stroke-linecap="round"/>`;
  if (kind === 'out') s = card(6, 30, 'big') + `<path d="M4,28 L34,48 M34,28 L4,48" stroke="#D9534F" stroke-width="3" stroke-linecap="round"/><circle cx="60" cy="38" r="14" fill="#D9534F" stroke="${OUT}" stroke-width="1.4"/><path d="M52,38 h16" stroke="#FFFFFF" stroke-width="3.4" stroke-linecap="round"/>`;
  if (kind === 'order') s = card(4, 30, 'red') + card(40, 30, 'hat') + `<path d="M17,26 Q36,8 53,26" fill="none" stroke="#2A9D8F" stroke-width="2.4"/><path d="M53,26 l-6,-1 l3,-5 z" fill="#2A9D8F"/><path d="M53,50 Q36,68 17,50" fill="none" stroke="#2A9D8F" stroke-width="2.4"/><path d="M17,50 l6,1 l-3,5 z" fill="#2A9D8F"/>`;
  if (kind === 'capital') s = `<text x="16" y="52" font-family="Baloo 2, cursive" font-weight="800" font-size="26" text-anchor="middle" fill="${OUT}">t</text><path d="M28,40 h12" stroke="#2A9D8F" stroke-width="2.6"/><path d="M40,35 l7,5 l-7,5 z" fill="#2A9D8F"/><text x="60" y="54" font-family="Baloo 2, cursive" font-weight="800" font-size="34" text-anchor="middle" fill="#D9534F">T</text>`;
  return svg(px * 1.25, px, '0 0 76 70', s, 'revise-' + kind);
}

/* ================================================================ K-881 what I like: colors, shapes, the story */
function likeIcon(kind, px = 60) {
  let s = '';
  if (kind === 'shapes') s = `<circle cx="24" cy="30" r="14" fill="#4A7BD0" stroke="${OUT}" stroke-width="1.4"/><path d="M58,14 L74,44 L42,44 Z" fill="#F4C542" stroke="${OUT}" stroke-width="1.4"/><rect x="34" y="50" width="26" height="26" fill="#D9534F" stroke="${OUT}" stroke-width="1.4"/>`;
  return svg(px, px, '0 0 84 84', s, 'like-' + kind);
}

/* ================================================================ K-882 a name tag; scribble to letters */
const nameTag = (px) => svg(px * 1.4, px, '0 0 140 100', `<rect x="6" y="10" width="128" height="84" rx="10" fill="#D9534F" stroke="${OUT}" stroke-width="2"/><text x="70" y="34" font-family="Baloo 2, cursive" font-weight="800" font-size="18" text-anchor="middle" fill="#FFFFFF">HELLO</text><rect x="16" y="42" width="108" height="44" rx="5" fill="#FFFFFF"/><text x="70" y="72" font-family="Baloo 2, cursive" font-weight="700" font-size="14" text-anchor="middle" fill="#8A8276">my name is</text>`, 'name-tag');
function writeStage(kind, px = 90) {
  let s = '';
  const ink = `fill="none" stroke="${OUT}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"`;
  if (kind === 'scribble') s = `<path d="M10,40 q8,-24 16,0 t16,0 t16,0 t16,0 M14,48 q10,10 22,-2 q12,-12 22,4 q10,12 24,-6" ${ink}/>`;
  if (kind === 'mock') s = `<path d="M10,52 l6,-22 l6,22 M30,30 v22 q10,-6 0,-11 M44,30 q-10,10 0,22 M58,52 v-22 l10,10 M74,30 q10,0 0,11 q12,4 0,11" ${ink}/>`;
  if (kind === 'letters') s = `<text x="50" y="56" font-family="Nunito, sans-serif" font-weight="800" font-size="30" text-anchor="middle" fill="${OUT}">A b T o</text>`;
  if (kind === 'name') s = `<text x="50" y="56" font-family="Nunito, sans-serif" font-weight="800" font-size="30" text-anchor="middle" fill="${OUT}">Tom</text>`;
  return svg(px, px * 0.7, '0 0 100 70', s, 'stage-' + kind);
}

/* ================================================================ K-884 the counting path */
/** a path of n round segments, numbered, in rows of ten (each row read left to right, the rows joined at the ends) */
function countPath(n, kind, w = 640, per = 10, rmax = 34) {
  const rows = Math.ceil(n / per), cw = (w - 60) / per, r = Math.min(cw * 0.42, rmax), rh = r * 2 + 30;
  const H = rows * rh + 10;
  let s = '';
  const pos = (i) => { const row = Math.floor(i / per), col = i % per; return [44 + col * cw + cw / 2, 10 + row * rh + r + 4]; };
  // the joins between rows (a curve down at the right end, then the row starts again at the left: every row left to right)
  for (let row = 0; row + 1 < rows; row++) { const [x1, y1] = pos(row * per + per - 1), [x2, y2] = pos((row + 1) * per); s += `<path d="M${f1(x1 + r)},${f1(y1)} C${f1(w - 4)},${f1(y1)} ${f1(w - 4)},${f1((y1 + y2) / 2)} ${f1(w / 2)},${f1((y1 + y2) / 2)} C${f1(8)},${f1((y1 + y2) / 2)} ${f1(8)},${f1(y2)} ${f1(x2 - r)},${f1(y2)}" fill="none" stroke="#C8BFAE" stroke-width="3" stroke-dasharray="6 5"/>`; }
  const fill = kind === 'snow' ? '#FFFFFF' : '#DCEEFA';
  for (let i = 0; i < n; i++) {
    const [x, y] = pos(i);
    s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${fill}" stroke="${kind === 'snow' ? '#7EA7C9' : '#3D7FB0'}" stroke-width="2.4" data-tx6-seg="${i + 1}"/><text x="${f1(x)}" y="${f1(y + (r > 30 ? 9 : 7))}" font-family="Nunito, sans-serif" font-weight="800" font-size="${r > 30 ? 26 : r > 22 ? 20 : 18}" text-anchor="middle" fill="${OUT}">${i + 1}</text>`;
  }
  const [hx, hy] = pos(0);
  const head = kind === 'snow' ? lib('winter/snowflake', 2, hy - 18, 36, 36) : lib('winter/penguin', 0, hy - 20, 40, 40);
  const [ex, ey] = pos(n - 1);
  const tail = lib(kind === 'snow' ? 'winter/snowman' : 'winter/igloo', Math.min(w - 44, ex + r + 2), ey - 26, 44, 52);
  return { svg: svg(w, H, `0 0 ${w} ${f1(H)}`, s + head + tail, 'count-path', `data-tx6-path="${n}"`), h: H };
}

/* ================================================================ K-886 the times of day */
function skyIcon(kind, px = 64) {
  let s = '';
  if (kind === 'morning') s = `<rect x="0" y="0" width="80" height="60" rx="8" fill="#FFE9C7"/><circle cx="40" cy="46" r="16" fill="#F4C542" stroke="${OUT}" stroke-width="1.4"/><rect x="0" y="46" width="80" height="14" fill="#9FD08C"/><line x1="0" y1="46" x2="80" y2="46" stroke="${OUT}" stroke-width="1.4"/>` + [-60, -30, 0, 30, 60].map((a) => `<line x1="${f1(40 + Math.sin(a * Math.PI / 180) * 20)}" y1="${f1(46 - Math.cos(a * Math.PI / 180) * 20)}" x2="${f1(40 + Math.sin(a * Math.PI / 180) * 27)}" y2="${f1(46 - Math.cos(a * Math.PI / 180) * 27)}" stroke="#F39C40" stroke-width="2.4" stroke-linecap="round"/>`).join('');
  if (kind === 'afternoon') s = `<rect x="0" y="0" width="80" height="60" rx="8" fill="#BFE3F2"/><rect x="0" y="48" width="80" height="12" fill="#9FD08C"/><circle cx="40" cy="20" r="11" fill="#F4C542" stroke="${OUT}" stroke-width="1.4"/>` + Array.from({ length: 8 }, (_, k) => { const a = k * Math.PI / 4; return `<line x1="${f1(40 + Math.cos(a) * 14)}" y1="${f1(20 + Math.sin(a) * 14)}" x2="${f1(40 + Math.cos(a) * 19)}" y2="${f1(20 + Math.sin(a) * 19)}" stroke="#F39C40" stroke-width="2.4" stroke-linecap="round"/>`; }).join('');
  if (kind === 'night') s = `<rect x="0" y="0" width="80" height="60" rx="8" fill="#2C3E66"/><path d="M46,10 a16,16 0 1,0 12,26 a12,12 0 1,1 -12,-26 Z" fill="#F4E3A1" stroke="${OUT}" stroke-width="1"/>` + [[16, 14], [24, 40], [66, 12], [70, 44]].map(([x, y]) => TX2A.star(x, y, 4, '#FFFFFF')).join('');
  return svg(px * 80 / 60, px, '0 0 80 60', s, 'sky-' + kind, `data-tx6-sky="${kind}"`);
}

/* ================================================================ K-887 two children side by side (for comparing) */
function twoKids(looks, w = 260) {
  const fl = 112;
  let s = `<rect x="0" y="0" width="160" height="120" fill="#FFFFFF"/>` + `<rect x="0" y="${fl}" width="160" height="8" fill="#F4EBD9"/>`;
  s += kid(looks[0], { x: 44, y: fl, s: 1.45, mood: 'smile', turn: 1, look: 1 }).svg + kid(looks[1], { x: 116, y: fl, s: 1.45, mood: 'smile', turn: -1, look: -1 }).svg;
  return svg(w, w * 120 / 160, '0 0 160 120', s, 'two-kids');
}

/* ================================================================ K-888 coins and prices */
const coin = (px = 34, attrs = '') => svg(px, px, '0 0 40 40', `<circle cx="20" cy="20" r="17" fill="#F4D58D" stroke="${OUT}" stroke-width="2"/><circle cx="20" cy="20" r="12" fill="none" stroke="#C9A24A" stroke-width="1.6"/>`, 'coin', attrs);
const coinBlank = (px = 34, attrs = '') => svg(px, px, '0 0 40 40', `<circle cx="20" cy="20" r="17" fill="#FFFFFF" stroke="${OUT}" stroke-width="2" stroke-dasharray="4 3"/>`, 'coin-blank', attrs);
/** a price tag: n dots (one coin for each dot) */
const priceTag = (n, px = 70) => svg(px, px * 0.55, '0 0 100 55', `<path d="M4,6 L78,6 L96,27 L78,49 L4,49 Z" fill="#FFF3C4" stroke="${OUT}" stroke-width="2" stroke-linejoin="round"/><circle cx="84" cy="27" r="4" fill="#FFFFFF" stroke="${OUT}" stroke-width="1.4"/>` + Array.from({ length: n }, (_, i) => `<circle cx="${f1(40 - (n - 1) * 10 + i * 20)}" cy="27" r="7.5" fill="${OUT}"/>`).join(''), 'price-' + n, `data-tx6-price="${n}"`);

/* ================================================================ K-889 digital tools and the tablet steps */
const headphones = (px) => svg(px, px, '0 0 100 100', `<path d="M20,62 V50 a30,30 0 0,1 60,0 V62" fill="none" stroke="#3F5372" stroke-width="7" stroke-linecap="round"/><rect x="10" y="56" width="20" height="30" rx="8" fill="#4A7BD0" stroke="${OUT}" stroke-width="2"/><rect x="70" y="56" width="20" height="30" rx="8" fill="#4A7BD0" stroke="${OUT}" stroke-width="2"/>`, 'headphones');
const tabletFrame = (inner) => `<rect x="14" y="10" width="72" height="80" rx="8" fill="#3F5372" stroke="${OUT}" stroke-width="2"/><rect x="20" y="18" width="60" height="64" rx="3" fill="#EEF6F8"/>${inner}`;
const finger = (x, y) => `<path d="M${x},${y} q-1,-14 4,-14 q5,0 4,14 l6,-2 q6,0 6,8 l-2,18 h-20 l-6,-16 q-2,-6 4,-6 z" fill="#F0C08F" stroke="${OUT}" stroke-width="1.6" stroke-linejoin="round"/>`;
function doIcon(kind, px = 70) {
  let s = '';
  // a learning game: puzzle pieces (never the tablet itself, the tool the child matches it to)
  if (kind === 'tap') s = lib('activities/puzzle', 8, 8, 84, 84);
  if (kind === 'photo') s = `<rect x="12" y="18" width="76" height="64" rx="4" fill="#FFFFFF" stroke="${OUT}" stroke-width="2.4"/><rect x="20" y="26" width="60" height="48" fill="#BFE3F2"/><rect x="20" y="62" width="60" height="12" fill="#9FD08C"/>` + lib('spring/flower', 38, 34, 26, 34);
  if (kind === 'type') s = `<rect x="10" y="20" width="80" height="54" rx="5" fill="#FFFFFF" stroke="${OUT}" stroke-width="2.4"/><text x="50" y="58" font-family="Nunito, sans-serif" font-weight="900" font-size="24" text-anchor="middle" fill="#2A9D8F">ABC</text>`;
  if (kind === 'listen') s = lib('body parts/ear', 8, 10, 60, 80) + `<path d="M70,34 q8,16 0,32 M80,26 q12,24 0,48" fill="none" stroke="#2A9D8F" stroke-width="3.4" stroke-linecap="round"/>`;
  return svg(px, px, '0 0 100 100', s, 'do-' + kind, `data-tx6-do="${kind}"`);
}
function stepIcon(kind, grown, look, px = 64) {
  let s = '';
  if (kind === 'ask') { s = `<rect x="0" y="0" width="100" height="100" fill="#FFFFFF"/>` + adult(grown, { x: 72, y: 98, s: 0.82, mood: 'smile', turn: -1, look: -1 }).svg + kid(look, { x: 30, y: 98, s: 1.0, mood: 'smile', turn: 1, look: 1 }).svg + `<rect x="2" y="4" width="44" height="16" rx="6" fill="#FFFFFF" stroke="${OUT}" stroke-width="1"/><text x="24" y="16" font-family="Nunito, sans-serif" font-weight="800" font-size="9.5" text-anchor="middle" fill="${OUT}">May I?</text>`; }
  if (kind === 'open') s = tabletFrame([[30, 30], [50, 30], [70, 30], [30, 52], [50, 52], [70, 52]].map(([x, y], i) => `<rect x="${x - 8}" y="${y - 8}" width="16" height="16" rx="3" fill="${i === 4 ? '#F4C542' : '#C8CED6'}" stroke="${OUT}" stroke-width="1"/>`).join('') + `<circle cx="50" cy="52" r="12" fill="none" stroke="#2A9D8F" stroke-width="2.6"/>`);
  if (kind === 'tap') s = tabletFrame(`<circle cx="36" cy="40" r="8" fill="#D9534F" stroke="${OUT}" stroke-width="1"/><path d="M44,40 h18" stroke="#2A9D8F" stroke-width="2.4" stroke-dasharray="3 2"/><path d="M62,35 l7,5 l-7,5 z" fill="#2A9D8F"/>`) + finger(36, 62);
  if (kind === 'close') s = tabletFrame(`<circle cx="50" cy="50" r="18" fill="#FFFFFF" stroke="${OUT}" stroke-width="2"/><path d="M50,36 v12" stroke="${OUT}" stroke-width="3" stroke-linecap="round"/><path d="M41,42 a13,13 0 1,0 18,0" fill="none" stroke="${OUT}" stroke-width="3" stroke-linecap="round"/>`);
  if (kind === 'tell') s = `<g transform="translate(-8 4) scale(0.7)">${tabletFrame(`<text x="50" y="62" font-family="Baloo 2, cursive" font-weight="900" font-size="40" text-anchor="middle" fill="#D9534F">!</text>`)}</g>` + adult(grown, { x: 78, y: 98, s: 0.72, mood: 'smile', turn: -1, look: -1 }).svg;
  if (kind === 'secret') s = `<circle cx="50" cy="52" r="36" fill="#F4C542" stroke="${OUT}" stroke-width="2.4"/><circle cx="38" cy="42" r="4" fill="${OUT}"/><circle cx="62" cy="42" r="4" fill="${OUT}"/><path d="M38,68 h24" stroke="${OUT}" stroke-width="3" stroke-linecap="round"/><rect x="45" y="52" width="10" height="32" rx="5" fill="#F0C08F" stroke="${OUT}" stroke-width="2"/><text x="86" y="18" font-family="Baloo 2, cursive" font-weight="800" font-size="16" text-anchor="middle" fill="#D9534F">Shh!</text>`;
  return svg(px, px, '0 0 100 100', s, 'step-' + kind, `data-tx6-stepicon="${kind}"`);
}

/* ================================================================ K-891 the flags */
const TX_BLUE = '#002868', TX_RED = '#BF0A30';
/** the United States flag: 13 stripes (red outermost), the blue field over seven, 50 stars in nine rows (6, 5, 6 …) */
function usFlagBody(x, y, w, h) {
  const sh = h / 13, cw = w * 0.4, ch = sh * 7;
  let s = '<g data-tx-flag="us">';
  for (let i = 0; i < 13; i++) s += `<rect x="${f1(x)}" y="${f1(y + i * sh)}" width="${f1(w)}" height="${f1(sh + 0.05)}" fill="${i % 2 ? '#FFFFFF' : TX_RED}"/>`;
  s += `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(cw)}" height="${f1(ch)}" fill="${TX_BLUE}"/>`;
  let n = 0;
  for (let r = 0; r < 9; r++) { const k = r % 2 ? 5 : 6; for (let c = 0; c < k; c++) { const cx = x + cw * ((r % 2 ? 2 : 1) + c * 2) / 12, cy = y + ch * (r + 1) / 10; s += TX2A.star(cx, cy, ch / 10 * 0.42, '#FFFFFF'); n++; } }
  if (n !== 50) throw new Error('curr-en-tx6-art: the United States flag drew ' + n + ' stars');
  return s + `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" fill="none" stroke="${OUT}" stroke-width="1.2"/></g>`;
}
const pole = '<rect x="6" y="6" width="4" height="90" rx="2" fill="#8A6A4A"/><circle cx="8" cy="6" r="3.4" fill="#D9B44A"/>';
function flag(kind, px = 120) {
  if (kind === 'texas') return TX2A.drawArt('art:texas-flag', px).replace('data-tx-art="texas-flag"', 'data-tx-art="texas-flag" data-tx6-flag="texas"');
  let s = pole;
  if (kind === 'us') s += usFlagBody(10, 14, 84, 84 * 10 / 19);
  if (kind === 'checkered') { for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) s += `<rect x="${f1(10 + c * 14)}" y="${f1(14 + r * 14)}" width="14" height="14" fill="${(r + c) % 2 ? '#FFFFFF' : '#2B2522'}"/>`; s += `<rect x="10" y="14" width="84" height="56" fill="none" stroke="${OUT}" stroke-width="1.2"/>`; }
  if (kind === 'pennant') s += `<path d="M10,14 L94,40 L10,66 Z" fill="#8E6CC5" stroke="${OUT}" stroke-width="1.2"/><circle cx="32" cy="40" r="7" fill="#F4C542"/>`;
  return svg(px, px, '0 0 100 100', s, 'flag-' + kind, `data-tx6-flag="${kind}"`);
}
/** the Texas flag to color: its outline, the star drawn, nothing filled */
function texasOutline(w = 300) {
  const x = 10, y = 14, fw = 84, fh = 56;
  const s = pole + `<g data-tx6-color="texas"><rect x="${x}" y="${y}" width="${fw}" height="${fh}" fill="#FFFFFF" stroke="${OUT}" stroke-width="1.2"/><line x1="${f1(x + fw / 3)}" y1="${y}" x2="${f1(x + fw / 3)}" y2="${y + fh}" stroke="${OUT}" stroke-width="1.2"/><line x1="${f1(x + fw / 3)}" y1="${y + fh / 2}" x2="${x + fw}" y2="${y + fh / 2}" stroke="${OUT}" stroke-width="1.2"/>` +
    TX2A.star(x + fw / 6, y + fh / 2, fw / 6 * 0.75, '#FFFFFF').replace('/>', ` stroke="${OUT}" stroke-width="1"/>`) + '</g>';
  return svg(w, w * 0.8, '0 8 100 80', s, 'texas-outline');
}

/* ================================================================ looks: skins, hair, clothes for a page */
const SKINS = P.SKIN ? Object.keys(P.SKIN) : ['s1', 's2', 's3', 's4', 's5', 's6'];
const HAIRS = ['black', 'dark', 'brown', 'blond', 'red'];
const STYLES = ['short', 'long', 'curly', 'bun', 'puffs', 'pony', 'braids'];
const TOPS = ['teal', 'coral', 'yellow', 'blue', 'purple', 'green', 'orange', 'pink', 'sky', 'lilac'];
/** n looks, no two with the same skin and the same top; a girl look (long, pony, bun, puffs, braids) with a skirt sometimes */
function looks(rng, n) {
  const sk = rng.shuffle(SKINS.slice()), hc = rng.shuffle(HAIRS.slice()), tp = rng.shuffle(TOPS.slice()), st = rng.shuffle(STYLES.slice());
  return Array.from({ length: n }, (_, i) => ({ skin: sk[i % sk.length], hairColor: hc[i % hc.length], hair: st[i % st.length], top: tp[i % tp.length] }));
}
/** looks for named children: 'f' (long, pony, puffs, braids or bun; a skirt half the time) or 'm' (short hair or a cap,
 *  pants), so the drawing matches the name and the he / she the teacher reads */
const GIRL = ['long', 'pony', 'puffs', 'braids', 'bun'], BOY = ['short', 'short', 'cap'];
function looksFor(rng, genders) {
  const L = looks(rng, genders.length);
  return L.map((l, i) => (genders[i] === 'f' ? Object.assign(l, { hair: rng.pick(GIRL) }, rng.int(0, 1) ? { bottom: 'skirt', bottomColor: rng.pick(['navy', 'purple', 'denim']) } : {}) : Object.assign(l, { hair: rng.pick(BOY), bottom: 'pants' })));
}
const grownLook = (rng) => ({ skin: rng.pick(SKINS), hairColor: rng.pick(['black', 'dark', 'brown', 'grey']), hair: rng.pick(['short', 'bun', 'long', 'curly']), top: rng.pick(['navy', 'teal', 'purple', 'green']) });

module.exports = { svg, lib, tryFrame, sameIcon, actionCard, hourglass, conflictScene, fixCard, voiceIcon, zzz, babyAsleep, libraryFriends, placeArt, listener, bin, binLabel, standKid, carryScissors, childWith, jumpers, openSign, startArrows, startDot,
  reviseIcon, likeIcon, nameTag, writeStage, countPath, skyIcon, twoKids, coin, coinBlank, priceTag, headphones, doIcon, stepIcon, flag, texasOutline, usFlagBody, looks, looksFor, GIRL, BOY, grownLook, SKINS, HAIRS, STYLES, TOPS };
