/**
 * _sv-world-k-person.js: the figures of batch sv-world-k. person() of dk-social-k-art.js draws them; this file adds what the
 * Swedish pages need without touching the shared drawing: long hair that hangs BEHIND the shoulders (chin and neck free),
 * closed, tired and laughing eyes, a knitted hat, mittens, a cycle helmet, a long sleeve in front of the face, and arms that
 * reach a point of the picture. Everything is dressed.
 */
'use strict';
const S = require('../dk-social-k-art.js');
const { OUT, f1, SKIN, HAIR, CLOTH, BODY } = S;
const path = (d, c, sw = 1.2) => `<path d="${d}" fill="${c}"${sw ? ` stroke="${OUT}" stroke-width="${sw}" stroke-linejoin="round"` : ''}/>`;
const line = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${f1(w)}" stroke-linecap="round" stroke-linejoin="round"/>`;

function longBehind(B, c) {
  const r = B.r, hy = -B.H + r, end = hy + 2.55 * r, w = B.sh * 1.28 + 1.5;
  return path(`M${f1(-1.02 * r)},${f1(hy - 0.3 * r)} Q${f1(-1.3 * r)},${f1(hy + 0.9 * r)} ${f1(-w)},${f1(end - 3)} Q${f1(-w * 0.55)},${f1(end + 2)} 0,${f1(end)} Q${f1(w * 0.55)},${f1(end + 2)} ${f1(w)},${f1(end - 3)} Q${f1(1.3 * r)},${f1(hy + 0.9 * r)} ${f1(1.02 * r)},${f1(hy - 0.3 * r)} Z`, c);
}
const eyes = (kind, r, hy, skin, turn) => {
  const t = (turn || 0) * r * 0.36, at = [-1, 1].map((s) => s * r * (turn ? 0.3 : 0.36) + t), y = hy + r * 0.02;
  return at.map((x) => {
    if (kind === 'half') return `<path d="M${f1(x - r * 0.24)},${f1(y)} A${f1(r * 0.24)},${f1(r * 0.27)} 0 0 1 ${f1(x + r * 0.24)},${f1(y)} Z" fill="${skin}"/>` + line(`M${f1(x - r * 0.23)},${f1(y)} L${f1(x + r * 0.23)},${f1(y)}`, OUT, r * 0.09);
    const lid = kind === 'laugh' ? `M${f1(x - r * 0.21)},${f1(y + r * 0.1)} Q${f1(x)},${f1(y - r * 0.24)} ${f1(x + r * 0.21)},${f1(y + r * 0.1)}` : `M${f1(x - r * 0.21)},${f1(y)} Q${f1(x)},${f1(y + r * 0.2)} ${f1(x + r * 0.21)},${f1(y)}`;
    return `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(r * 0.26)}" ry="${f1(r * 0.27)}" fill="${skin}"/>` + line(lid, OUT, r * 0.11);
  }).join('');
};
const hat = (r, hy, c) => path(`M${f1(-1.08 * r)},${f1(hy - 0.42 * r)} Q${f1(-1.05 * r)},${f1(hy - 1.6 * r)} 0,${f1(hy - 1.6 * r)} Q${f1(1.05 * r)},${f1(hy - 1.6 * r)} ${f1(1.08 * r)},${f1(hy - 0.42 * r)} Z`, c) + `<rect x="${f1(-1.17 * r)}" y="${f1(hy - 0.7 * r)}" width="${f1(2.34 * r)}" height="${f1(0.4 * r)}" rx="${f1(0.18 * r)}" fill="#FFFFFF" stroke="${OUT}" stroke-width="1.1"/><circle cx="0" cy="${f1(hy - 1.68 * r)}" r="${f1(0.3 * r)}" fill="#FFFFFF" stroke="${OUT}" stroke-width="1.1"/>`;
const helmet = (r, hy, c) => line(`M${f1(-0.95 * r)},${f1(hy - 0.1 * r)} Q${f1(-0.8 * r)},${f1(hy + 0.95 * r)} 0,${f1(hy + 1.06 * r)} Q${f1(0.8 * r)},${f1(hy + 0.95 * r)} ${f1(0.95 * r)},${f1(hy - 0.1 * r)}`, OUT, r * 0.11) + path(`M${f1(-1.16 * r)},${f1(hy - 0.28 * r)} Q${f1(-1.16 * r)},${f1(hy - 1.48 * r)} 0,${f1(hy - 1.48 * r)} Q${f1(1.16 * r)},${f1(hy - 1.48 * r)} ${f1(1.16 * r)},${f1(hy - 0.28 * r)} Q0,${f1(hy - 0.62 * r)} ${f1(-1.16 * r)},${f1(hy - 0.28 * r)} Z`, c, 1.4) + [-0.5, 0, 0.5].map((x) => line(`M${f1(x * r)},${f1(hy - (1.24 - Math.abs(x) * 0.3) * r)} L${f1(x * r)},${f1(hy - 0.82 * r)}`, '#24406E', r * 0.2)).join('');

/** the arm [ex, ey, hx, hy] that puts a hand on the point (X, Y) of the picture; side 'l' or 'r' */
function reach(o, side, [X, Y], bend = 3.5) {
  const B = BODY[o.age || 'adult'], s = o.s || 1, a = (-(o.lean || 0) * Math.PI) / 180, h = -B.hipY, px = (X - (o.x || 0)) / s, py = (Y - (o.y || 0)) / s - h;
  const qx = px * Math.cos(a) - py * Math.sin(a), qy = px * Math.sin(a) + py * Math.cos(a) + h, sx = (side === 'l' ? -1 : 1) * (B.sh - B.aw * 0.45), dx = qx - sx, dy = qy - (-B.shY + 2);
  return [dx / 2, dy / 2 + bend, dx, dy];
}
/** person() with: hat, mitt, helmet (a colour), eyes ('closed' | 'laugh' | 'half'), sleeve ('r' | 'l': the whole arm in cloth, over the face), toL / toR (points for the hands), over (markup in the figure's own measures) */
function person(o0) {
  const o = { ...o0 }, B = BODY[o.age || 'adult'], r = B.r, hy = -B.H + r, skin = SKIN[o.skin] || o.skin || SKIN.s2;
  if (o.toL) o.la = reach(o, 'l', o.toL); if (o.toR) o.ra = reach(o, 'r', o.toR);
  const long = o.hair === 'long' && !o.back && !['s4', 's5', 's6'].includes(o.skin);
  if (long) o.hair = 'short';
  const out = S.person(o); let svg = out.svg, over = '';
  if (long) { const tag = `<g transform="rotate(${f1(o.lean || 0)} 0 ${f1(-B.hipY)})">`, i = svg.indexOf(tag); if (i < 0) throw new Error('sv-world-k-person: the drawing of the figure has changed'); svg = svg.slice(0, i + tag.length) + longBehind(B, HAIR[o.hairColor] || o.hairColor || HAIR.dark) + svg.slice(i + tag.length); }
  if (o.eyes && !o.back) over += eyes(o.eyes, r, hy, skin, o.turn);
  if (o.hat) over += hat(r, hy, CLOTH[o.hat] || o.hat);
  if (o.helmet) over += helmet(r, hy, CLOTH[o.helmet] || o.helmet);
  const arm = (side) => { const a = side === 'l' ? o.la || [-2, 9.5, -3.5, 19] : o.ra || [2, 9.5, 3.5, 19], sx = (side === 'l' ? -1 : 1) * (B.sh - B.aw * 0.45), sy = -B.shY + 2; return { S: [sx, sy], E: [sx + a[0], sy + a[1]], H: [sx + a[2], sy + a[3]] }; };
  if (o.sleeve) { const a = arm(o.sleeve), d = `M${a.S.map(f1).join()} L${a.E.map(f1).join()} L${f1(a.E[0] + (a.H[0] - a.E[0]) * 0.86)},${f1(a.E[1] + (a.H[1] - a.E[1]) * 0.86)}`, c = CLOTH[o.coat || o.top] || o.coat || o.top; over += line(d, OUT, B.aw + 3.4) + line(d, c, B.aw + 1.2); }
  if (o.mitt && !o.back) over += ['l', 'r'].map((s) => { const { H } = arm(s); return `<circle cx="${f1(H[0])}" cy="${f1(H[1])}" r="${f1(B.aw * 0.78)}" fill="${CLOTH[o.mitt] || o.mitt}" stroke="${OUT}" stroke-width="1.2"/>`; }).join('');
  if (o.over) over += typeof o.over === 'function' ? o.over({ B, r, hy, arm }) : o.over;
  if (over) { if (!svg.endsWith('</g></g>')) throw new Error('sv-world-k-person: the drawing of the figure has changed'); svg = svg.slice(0, -8) + over + '</g></g>'; }
  return { ...out, svg };
}
/** a colour in the dark: natural skin, less light */
const inDark = (hex, by = 0.4) => { const a = hex.match(/\w\w/g).map((x) => parseInt(x, 16)), n = [48, 32, 28]; return '#' + a.map((x, i) => Math.round(x * (1 - by) + n[i] * by).toString(16).padStart(2, '0')).join(''); };
person.skin = (k) => SKIN[k] || k;
person.cloth = (k) => CLOTH[k] || k;
module.exports = { person, reach, inDark, SKIN, BODY };
