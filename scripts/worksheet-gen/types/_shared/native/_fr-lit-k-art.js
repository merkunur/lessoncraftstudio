/**
 * _fr-lit-k-art.js: the drawings of the French grande section pages (batch fr-lit-k, Daily Teaching System, 2026-12-22):
 * the seven children of the class, scenes of school life, the three little pigs, steps of recipes and handicraft, texts in
 * miniature, the tools on the classroom wall, French shop signs. Pure functions that return markup; library pictures are
 * placed only when a page is built. People are person() of dk-social-k-art.js.
 */
'use strict';
const A = require('./_sv-lit-k-art2.js');
const S = require('../dk-social-k-art.js');
const SVB = require('../sv-b-art.js');
const V2 = require('../vk-de-lit2-art.js');
const { T, OUT, svg, sq, panel, src } = A;
const f1 = S.f1, circ = S.circ;
/** person() of dk-social-k-art.js draws long hair over the body and closes it under the chin: at print size it reads as a
 *  beard. Here long hair falls BEHIND the body, over the shoulders: the face, the chin and the neck stay free. */
const LONGS = { child: { r: 9.6, hy: -56.4, sh: 8.2 }, adult: { r: 9.5, hy: -90.5, sh: 11.5 } };
function person(o0) {
  if (o0.hair !== 'long' || o0.back) return A.person(o0);
  const g = LONGS[o0.age || 'adult'], out = A.person({ ...o0, hair: 'short' }), { r, hy } = g, end = hy + 2.5 * r, w = g.sh * 1.22 + 1.6, c = S.HAIR[o0.hairColor] || o0.hairColor || S.HAIR.dark;
  const d = `M${f1(-1.02 * r)},${f1(hy - 0.35 * r)} Q${f1(-1.42 * r)},${f1(hy + 0.8 * r)} ${f1(-w)},${f1(end - 3)} Q${f1(-w * 0.6)},${f1(end + 2.4)} 0,${f1(end)} Q${f1(w * 0.6)},${f1(end + 2.4)} ${f1(w)},${f1(end - 3)} Q${f1(1.42 * r)},${f1(hy + 0.8 * r)} ${f1(1.02 * r)},${f1(hy - 0.35 * r)} Z`;
  const tag = /<g transform="rotate\([^)]*\)">/.exec(out.svg); if (!tag) throw new Error('fr-lit-k-art: the drawing of the figure has changed');
  const i = tag.index + tag[0].length;
  return { ...out, svg: out.svg.slice(0, i) + `<path data-flk-hair="behind" d="${d}" fill="${c}" stroke="${OUT}" stroke-width="1.2" stroke-linejoin="round"/>` + out.svg.slice(i) };
}
const R = (x, y, w, h, c, rx = 0, sw = 1.6) => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${rx}" fill="${c}"${sw ? ` stroke="${OUT}" stroke-width="${sw}"` : ''}/>`;
const E = (x, y, rx, ry, c, sw = 1.6) => `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(rx)}" ry="${f1(ry)}" fill="${c}"${sw ? ` stroke="${OUT}" stroke-width="${sw}"` : ''}/>`;
const L = (d, c = OUT, w = 2, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const F = (d, c, sw = 1.6) => `<path d="${d}" fill="${c}"${sw ? ` stroke="${OUT}" stroke-width="${sw}" stroke-linejoin="round"` : ''}/>`;
const TX = (x, y, s, px, c = OUT, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" font-family="'Nunito',sans-serif" font-weight="800" font-size="${px}" fill="${c}">${s}</text>`;

/* ================================================================ the children of the class, always with the same look */
const KIDS = {
  ines: { w: 'Inès', g: 'f', skin: 's3', hair: 'pony', hairColor: 'dark', top: 'purple', bottomColor: 'denim' },
  malo: { w: 'Malo', g: 'm', skin: 's1', hair: 'short', hairColor: 'blond', top: 'teal', bottomColor: 'navy' },
  lea: { w: 'Léa', g: 'f', skin: 's1', hair: 'long', hairColor: 'red', top: 'green', bottomColor: 'denim' },
  karim: { w: 'Karim', g: 'm', skin: 's3', hair: 'short', hairColor: 'dark', top: 'blue', bottomColor: 'khaki' },
  jeanne: { w: 'Jeanne', g: 'f', skin: 's2', hair: 'braids', hairColor: 'brown', top: 'pink', bottomColor: 'navy' },
  noe: { w: 'Noé', g: 'm', skin: 's2', hair: 'spiky', hairColor: 'brown', top: 'orange', bottomColor: 'denim' },
  awa: { w: 'Awa', g: 'f', skin: 's5', hair: 'puffs', hairColor: 'black', top: 'yellow', bottomColor: 'navy' },
};
const ki = (id, o) => { const { w, g, ...k } = KIDS[id]; return person({ age: 'child', ...k, ...o }).svg; };
const maitresse = (o) => person({ age: 'adult', skin: 's2', hair: 'bun', hairColor: 'brown', top: 'coral', bottomColor: 'navy', glasses: true, ...o }).svg;
const adulte = (o) => person({ age: 'adult', skin: 's3', hair: 'short', hairColor: 'dark', top: 'khaki', bottomColor: 'denim', ...o }).svg;
const HEAD = (id, px) => { const p = KIDS[id], { w, g, ...k } = p, o = person({ age: 'child', ...k, x: 50, y: 142, s: 2 }); return svg(px, px, '8 2 84 84', o.svg); };

const wall = (H, c = '#F9EFDD') => `<rect width="300" height="${f1(H)}" fill="${c}"/><rect y="${f1(H - 24)}" width="300" height="24" fill="#E3CFAE"/>` + L(`M0,${f1(H - 24)} H300`, '#C6AC83', 1.4);
const yard = (H, g = 40) => `<rect width="300" height="${f1(H)}" fill="#DDF0FA"/><path d="M0,${f1(H - g)} Q80,${f1(H - g - 12)} 160,${f1(H - g)} T300,${f1(H - g - 4)} V${f1(H)} H0 Z" fill="#BFE0A8"/>`;
const door = (x, H, open) => R(x, H - 104, 52, 82, '#8FB9D0', 0, 2) + (open ? `<rect x="${x + 6}" y="${f1(H - 98)}" width="40" height="76" fill="#EAF7FD"/>` : circ(x + 43, H - 62, 2.6, '#F4C542'));
const table = (x, w, H, h = 40) => R(x, H - h, w, 7, '#C98F4C', 2, 1.8) + R(x + 8, H - h + 7, 6, h - 15, '#A8743A', 0, 1.4) + R(x + w - 14, H - h + 7, 6, h - 15, '#A8743A', 0, 1.4);
const UP = [9, -7, 11, -17], upL = [-9, -7, -11, -17], OUTR = [8, 2, 17, 0], outL = [-8, 2, -17, 0], CHEST = [-5, 8, 5, 7], chestR = [5, 8, -5, 7];
const say = (x, y, w = 62, h = 34, dir = -1) => `<g data-flk-say="1"><path d="M${f1(x + dir * 10)},${f1(y + h - 4)} l${dir * 14},15 l${-dir * 2},-17 Z" fill="#FFFFFF" stroke="${OUT}" stroke-width="1.6" stroke-linejoin="round"/><rect x="${f1(x - w / 2)}" y="${f1(y)}" width="${w}" height="${h}" rx="15" fill="#FFFFFF" stroke="${OUT}" stroke-width="1.6"/>${[0.36, 0.62].map((q) => L(`M${f1(x - w / 2 + 13)},${f1(y + h * q)} H${f1(x + w / 2 - 13)}`, '#8B8479', 2.2)).join('')}</div>`.replace('</div>', '</g>');

/* ================================================================ scenes (300 wide, H high) */
/** a bed seen from the front: the board, the pillow, the head, the blanket up to the chin */
const asleep = (H, k, cx, awake) => (awake ? ki(k, { x: cx, y: H + 14, s: 1.35 }).replace(/^/, `<svg x="0" y="-60" width="300" height="${f1(H + 16)}" viewBox="0 -60 300 ${f1(H + 16)}">`) + '</svg>' : `<svg x="0" y="-60" width="300" height="${f1(H + 16)}" viewBox="0 -60 300 ${f1(H + 16)}">` + ki(k, { x: cx, y: H + 14, s: 1.35, mood: 'calm' }).replace(/<ellipse[^>]*fill="#FFFFFF"[^>]*\/><circle[^>]*\/>/g, '') + [-5, 5].map((q) => L(`M${f1(cx + q - 3)},${f1(H - 62.6)} q3,3.4 6,0`, OUT, 1.7)).join('') + '</svg>');
const bed = (H, k, x = 60, w = 104, blanket = '#7EA2E6', awake = false) => R(x, H - 96, w, 70, '#A8743A', 6, 2) + E(x + w / 2, H - 58, w * 0.4, 14, '#FFFFFF', 1.8) + asleep(H, k, x + w / 2, awake) + R(x + 5, H - 48, w - 10, 40, blanket, 7, 2) + `<rect x="${x + 6}" y="${f1(H - 47)}" width="${w - 12}" height="9" fill="#FFFFFF"/>` + L(`M${x + 5},${f1(H - 37)} H${x + w - 5}`, OUT, 1.4) + R(x - 2, H - 34, 8, 30, '#A8743A', 2, 1.8) + R(x + w - 6, H - 34, 8, 30, '#A8743A', 2, 1.8);
const ouvert = (x, y, k = 1) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${k})">` + F('M0,-13 Q-11,-19 -22,-14 V7 Q-11,2 0,8 Q11,2 22,7 V-14 Q11,-19 0,-13 Z', '#FFFFFF', 1.8) + F('M0,-13 V8', 'none') + L('M-17,-9 q6,-2 12,1 M-17,-3 q6,-2 12,1 M6,-8 q6,-3 12,-1 M6,-2 q6,-3 12,-1', '#A79F93', 1.6) + '</g>';
const SC = {
  /* greeting, asking, thanking */
  bonjour: (H) => wall(H) + door(16, H, true) + ki('malo', { x: 98, y: H - 10, s: 1.35, backpack: 'red', ra: UP, turn: 1 }) + maitresse({ x: 218, y: H - 8, s: 1.02, la: [-9, -9, -13, -22], turn: -1 }),
  aurevoir: (H) => yard(H, 30) + R(0, H - 112, 58, 86, '#F1D9B5', 0, 2) + R(16, H - 84, 30, 58, '#8FB9D0', 0, 2) + maitresse({ x: 72, y: H - 14, s: 0.92, ra: [9, -9, 13, -22], turn: 1 }) + adulte({ x: 262, y: H - 8, s: 1.02, back: true }) + ki('ines', { x: 218, y: H - 8, s: 1.3, backpack: 'red', la: upL, ra: [7, 4, 15, -2], turn: -1 }),
  merci: (H) => [wall(H, '#EAF5F2') + ki('noe', { x: 78, y: H - 10, s: 1.4, ra: [8, 5, 17, 3], turn: 1 }) + ki('awa', { x: 222, y: H - 10, s: 1.4, la: [-8, 5, -17, 3], turn: -1 }), [['christmas/present', 124, H - 82, 52]]],
  pardon: (H) => wall(H) + ki('karim', { x: 70, y: H - 10, s: 1.4, ra: CHEST, mood: 'sad', turn: 1 }) + ki('lea', { x: 238, y: H - 10, s: 1.4, mood: 'sad', turn: -1 }) + [[124, 22, '#D9534F', 10], [152, 34, '#F4C542', -14], [176, 20, '#4A7BD0', 26], [146, 14, '#6BB36B', 0], [196, 16, '#8E6CC5', 40]].map(([x, y, c, a]) => `<g transform="rotate(${a} ${x} ${f1(H - y)})">${R(x - 10, H - y - 10, 20, 20, c, 2, 1.8)}</g>`).join(''),
  bonnenuit: (H) => `<rect width="300" height="${f1(H)}" fill="#C9D3EA"/><rect y="${f1(H - 24)}" width="300" height="24" fill="#B49A78"/>` + R(196, 14, 58, 44, '#34466B', 3, 2.4) + `<path d="M232,24 a12,12 0 1 0 6,22 a14,14 0 0 1 -6,-22" fill="#F7E08A"/>` + bed(H, 'jeanne', 60, 104, '#7EA2E6', true) + adulte({ x: 262, y: H - 8, s: 1.02, la: [-9, -6, -15, -14], turn: -1 }),
  bonappetit: (H) => [wall(H) + ki('ines', { x: 90, y: H - 4, s: 1.4 }) + ki('noe', { x: 210, y: H - 4, s: 1.4 }) + table(38, 224, H, 46), [['sachunterricht/suppe', 64, H - 80, 46], ['sachunterricht/suppe', 188, H - 80, 46]]],
  anniversaire: (H) => [wall(H, '#FBEFF3') + ki('karim', { x: 70, y: H - 6, s: 1.35, ra: UP }) + ki('jeanne', { x: 232, y: H - 6, s: 1.35, la: upL }) + table(94, 112, H, 44), [['sachunterricht/geburtstagstorte', 116, H - 104, 68]], L('M8,8 Q80,34 150,14 T292,8', '#8B8479', 1.6) + [28, 72, 116, 176, 222, 266].map((x, i) => F(`M${x - 8},${[17, 24, 20, 13, 19, 17][i]} h16 l-8,16 Z`, ['#D9534F', '#F4C542', '#4A7BD0', '#6BB36B', '#8E6CC5', '#F2784B'][i], 1.4)).join('')],
  svp: (H) => [wall(H, '#EAF5F2') + ki('awa', { x: 84, y: H - 10, s: 1.4, ra: [9, -3, 17, -8], turn: 1 }) + maitresse({ x: 224, y: H - 8, s: 1.02, la: [-10, 6, -20, -6], turn: -1 }), [['classroom/glue', 146, H - 88, 40]]],
  atchoum: (H) => [wall(H) + ki('malo', { x: 86, y: H - 10, s: 1.4, mood: 'open', la: [-6, 6, 1, -4], ra: [6, 6, 0, -4] }) + ki('lea', { x: 224, y: H - 10, s: 1.4, turn: -1, la: [-7, 6, -14, 4] }) + L(`M112,${f1(H - 84)} l16,-9 M114,${f1(H - 74)} l20,0 M112,${f1(H - 64)} l16,8`, T.coral, 3.4), [['hospital/tissue', 124, H - 46, 38]]],
  jemappelle: (H) => yard(H) + ki('ines', { x: 92, y: H - 10, s: 1.45, ra: [5, 8, -4, 8], turn: 1 }) + ki('karim', { x: 214, y: H - 10, s: 1.45, la: upL, turn: -1 }) + say(150, 10, 58, 30, -1),
  /* rules for talking */
  doigt: (H) => wall(H, '#EAF5F2') + ki('noe', { x: 60, y: H - 10, s: 1.3, turn: 1 }) + say(104, 8, 58, 30, -1) + ki('ines', { x: 168, y: H - 10, s: 1.3, ra: [5, -9, 5, -20] }) + ki('awa', { x: 240, y: H - 10, s: 1.3, turn: -1 }),
  ecoute: (H) => wall(H) + ki('lea', { x: 74, y: H - 10, s: 1.4, turn: 1, mood: 'open' }) + say(128, 8, 62, 32, -1) + ki('karim', { x: 220, y: H - 10, s: 1.4, turn: -1, la: [-8, 0, -9, -13] }),
  attend: (H) => wall(H, '#F3EFFA') + ki('malo', { x: 58, y: H - 10, s: 1.3, turn: 1, mood: 'open' }) + say(106, 8, 58, 30, -1) + ki('jeanne', { x: 168, y: H - 10, s: 1.3, turn: -1, la: CHEST, ra: chestR }) + ki('noe', { x: 240, y: H - 10, s: 1.3, turn: -1, la: CHEST, ra: chestR }),
  regarde: (H) => wall(H, '#EAF5F2') + maitresse({ x: 74, y: H - 8, s: 1.02, turn: 1, mood: 'open' }) + say(132, 8, 62, 32, -1) + ki('awa', { x: 190, y: H - 10, s: 1.3, turn: -1 }) + ki('malo', { x: 250, y: H - 10, s: 1.3, turn: -1 }),
  coupe: (H) => wall(H, '#EAF5F2') + ki('lea', { x: 92, y: H - 10, s: 1.4, turn: 1, mood: 'open' }) + say(66, 6, 56, 28, 1) + ki('noe', { x: 212, y: H - 10, s: 1.4, turn: -1, mood: 'open', la: OUTR.map((x, i) => (i % 2 ? x : -x)) }) + say(240, 6, 56, 28, -1),
  crie: (H) => wall(H) + ki('karim', { x: 98, y: H - 10, s: 1.4, turn: 1, mood: 'open', la: [-9, 0, -8, -10] }) + L(`M130,${f1(H - 96)} l20,-10 M134,${f1(H - 82)} l24,0 M130,${f1(H - 68)} l20,10`, T.coral, 4.4) + ki('awa', { x: 224, y: H - 10, s: 1.4, mood: 'sad', la: [-9, -3, -4, -16], ra: [9, -3, 4, -16] }),
  dos: (H) => wall(H, '#F3EFFA') + ki('jeanne', { x: 82, y: H - 10, s: 1.4, turn: 1, mood: 'open' }) + say(134, 8, 62, 32, -1) + ki('malo', { x: 224, y: H - 10, s: 1.4, back: true }),
  jouet: (H) => [wall(H) + ki('ines', { x: 74, y: H - 10, s: 1.4, turn: 1, mood: 'open' }) + say(128, 8, 62, 32, -1) + ki('noe', { x: 214, y: H - 10, s: 1.4, turn: 1, la: [4, 6, 10, 2], ra: [8, 6, 15, 2] }), [['toys/car', 236, H - 76, 44]]],
  /* one, two, him, her: made by WHO below */
};
/* he, she, they: the same action, one child or two */
const HOLD = {
  dort: { one: 'dort', two: 'dorment', what: 'dormir' }, lit: { one: 'lit un livre', two: 'lisent un livre', book: true }, boit: { one: 'boit de l’eau', two: 'boivent de l’eau', p: 'sachunterricht/glas' },
  met: { one: 'met un chapeau', two: 'mettent un chapeau', hat: 'accessories/hat' }, prend: { one: 'prend une pomme', two: 'prennent une pomme', p: 'fruits/apple' }, ecrit: { one: 'écrit', two: 'écrivent', p: 'classroom/pencil' },
  tient: { one: 'tient un ballon', two: 'tiennent un ballon', p: '4th of July/balloon', high: true }, sort: { one: 'sort de la classe', two: 'sortent de la classe', door: true },
};
const DUO = { il: ['karim'], elle: ['lea'], ils: ['noe', 'malo'], elles: ['jeanne', 'awa'], ils2: ['karim', 'ines'] };
function who(id, act) {
  const ks = DUO[id], h = HOLD[act];
  return (H) => {
    const xs = ks.length === 1 ? [150] : [92, 208], s = Math.min(1.9, (H - 16) / 74), q = s / 1.5, pics = [];
    if (act === 'dort') {
      const one = (k, x) => bed(H, k, x, 98, k === 'lea' || k === 'awa' ? '#F2A0B5' : '#7EA2E6') + TX(x + 107, f1(H - 62), 'z', 18, '#5B6C8F') + TX(x + 119, f1(H - 76), 'z', 23, '#5B6C8F');
      return `<rect width="300" height="${f1(H)}" fill="#DDE4F3"/><rect y="${f1(H - 14)}" width="300" height="14" fill="#C6AC83"/>` + `<g transform="translate(150 ${f1(H)}) scale(${H > 200 ? (ks.length === 1 ? 1.45 : 1) : 1}) translate(-150 ${f1(-H)})">` + (ks.length === 1 ? one(ks[0], 100) : one(ks[0], 32) + one(ks[1], 168)) + '</g>';
    }
    let out = wall(H, id === 'il' || id === 'ils' ? '#F9EFDD' : '#EAF5F2');
    if (h.door) out += door(24, H, true);
    ks.forEach((k, i) => {
      const x = h.door ? (ks.length === 1 ? 150 : [140, 226][i]) : xs[i];
      out += ki(k, { x, y: H - 8, s, ...(h.door ? { turn: 1, ll: [-5, 11, -10, 21], rl: [6, 11, 9, 21], backpack: 'red' } : h.hat ? { la: [-9, -6, -6, -17], ra: [9, -6, 6, -17] } : h.high ? { ra: [8, -4, 13, -12] } : { la: [-7, 6, -3, 5], ra: [7, 6, 5, 4] }) });
      if (h.book) out += ouvert(x, H - 8 - s * 27, 1.15 * q);
      if (h.p) pics.push(h.high ? [h.p, x + 8 * q, H - 8 - s * 44 - 48 * q, 44 * q] : [h.p, x - 17 * q, H - 8 - s * 40, 34 * q]);
      if (h.hat) pics.push([h.hat, x - 26 * q, H - 8 - s * 66 - 28 * q, 52 * q]);
    });
    if (h.door) out += L(ks.length === 1 ? `M196,${f1(H - 60)} h40 l-9,-7 M236,${f1(H - 60)} l-9,7` : `M262,${f1(H - 60)} h24 l-8,-6 M286,${f1(H - 60)} l-8,6`, T.coral, 4);
    return [out, pics];
  };
}
/** who is speaking, and about whom: the child with the bubble points at itself, at a friend, at the group, at the others */
const PZ = (H) => Math.min(1.85, (H - 58) / 74), PY = (H) => H - 8 - PZ(H) * 74 - 32, PA = (H) => H - 8 - PZ(H) * 47;
const PR = {
  je: (a) => (H) => yard(H) + ki(a[0], { x: 160, y: H - 8, s: PZ(H), ra: [5, 8, -5, 6] }) + say(112, PY(H), 58, 30, 1),
  tu: (a) => (H) => yard(H) + ki(a[0], { x: 92, y: H - 8, s: PZ(H), ra: [8, 1, 18, -1], turn: 1 }) + say(42, PY(H), 56, 28, 1) + ki(a[1], { x: 226, y: H - 8, s: PZ(H), turn: -1 }) + L(`M150,${f1(PA(H))} h28 l-8,-6 M178,${f1(PA(H))} l-8,6`, T.coral, 4),
  nous: (a) => (H) => yard(H) + ki(a[1], { x: 172, y: H - 8, s: PZ(H), la: [-9, -1, -18, -1] }) + ki(a[2], { x: 232, y: H - 8, s: PZ(H), la: [-9, -1, -18, -1] }) + ki(a[0], { x: 112, y: H - 8, s: PZ(H), la: [5, 9, 4, 6] }) + say(60, PY(H), 56, 28, 1) + L(`M64,${f1(H - 6)} Q172,${f1(H + 2)} 280,${f1(H - 6)}`, T.coral, 4),
  vous: (a) => (H) => yard(H) + ki(a[0], { x: 70, y: H - 8, s: PZ(H), ra: [8, 1, 18, -1], turn: 1 }) + say(34, PY(H), 56, 28, 1) + ki(a[1], { x: 194, y: H - 8, s: PZ(H), turn: -1 }) + ki(a[2], { x: 258, y: H - 8, s: PZ(H), turn: -1 }) + L(`M124,${f1(PA(H))} h28 l-8,-6 M152,${f1(PA(H))} l-8,6`, T.coral, 4),
};
/** how to hold the sheet: the free hand rests on it, or hangs down */
const FEUILLE = {
  tient: (H) => `<rect width="300" height="${f1(H)}" fill="#E9CFA6"/>` + `<g transform="translate(150 ${f1(H / 2)}) rotate(-12)">${R(-56, -46, 112, 84, '#FFFFFF', 2, 2)}${L('M-42,-26 q8,-12 16,0 t16,0 t16,0', '#4A7BD0', 3.4)}</g>` + mainX(212, H * 0.62, -20, true) + mainX(92, H * 0.7, 18, false),
  glisse: (H) => `<rect width="300" height="${f1(H)}" fill="#E9CFA6"/>` + `<g transform="translate(146 ${f1(H / 2 - 4)}) rotate(24)">${R(-56, -46, 112, 84, '#FFFFFF', 2, 2)}${L('M-42,-26 q8,-12 14,4 t18,-10 t12,14', '#4A7BD0', 3.4)}</g>` + mainX(206, H * 0.6, -20, true) + L(`M52,${f1(H * 0.3)} q-14,16 -6,34 M66,${f1(H * 0.24)} q-18,20 -8,46`, T.coral, 4),
};
const mainX = (x, y, a, pen) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${a})">` + (pen ? L('M-30,-14 L22,-44', '#F4C542', 8) + L('M-30,-14 l-8,4', OUT, 4) : '') + F('M-26,-6 Q-22,-22 -4,-20 L18,-16 Q30,-12 30,4 L36,60 H4 L-4,14 Q-20,14 -26,-6 Z', '#F6D2B0', 2) + (pen ? '' : L('M-12,-18 v14 M-1,-19 v14 M10,-17 v13', '#B98A62', 1.8)) + F('M2,44 H38 L40,72 H2 Z', '#D9534F', 2) + '</g>';
const princesse = (px) => svg(px, px, '0 0 100 100', person({ age: 'adult', skin: 's5', hair: 'bun', hairColor: 'black', top: 'pink', bottom: 'dress', bottomColor: 'pink', x: 50, y: 98, s: 0.88, ra: [7, 7, 9, 16], la: [-7, 7, -9, 16] }).svg + F('M40,12 L38,1 L45,7 L50,-1 L55,7 L62,1 L60,12 Z', '#F4C542', 1.6));
const GENS = {
  mamie: () => person({ age: 'elder', skin: 's1', hair: 'bun', hairColor: 'grey', top: 'lilac', bottom: 'skirt', bottomColor: 'navy', glasses: true, x: 50, y: 98, s: 0.95 }).svg,
  papi: () => person({ age: 'elder', skin: 's1', hair: 'bald', hairColor: 'grey', top: 'teal', bottomColor: 'brown', glasses: true, x: 50, y: 98, s: 0.95 }).svg,
  maman: () => person({ age: 'adult', skin: 's2', hair: 'long', hairColor: 'brown', top: 'teal', bottomColor: 'denim', x: 50, y: 98, s: 0.92, ra: [6, -8, 9, -18] }).svg,
  rouge: () => person({ age: 'child', skin: 's1', hair: 'hijab', hairColor: '#D9363B', top: 'red', bottom: 'skirt', bottomColor: '#D9363B', x: 50, y: 98, s: 1.42 }).svg,
  herbe: () => E(50, 88, 44, 7, '#BFE0A8', 0) + [14, 24, 34, 44, 54, 64, 74, 84].map((x, i) => F(`M${x - 4},88 Q${x + (i % 2 ? 8 : -8)},${54 - (i % 3) * 10} ${x + (i % 2 ? 14 : -14)},${36 - (i % 3) * 10} Q${x + (i % 2 ? 14 : -4)},${62} ${x + 5},88 Z`, i % 2 ? '#7CC576' : '#5FAF5B', 1.6)).join(''),
};
const gens = (id, px) => sq(px, GENS[id]());
/** things that the picture library shows in another way than the story: a stall at the market, a stick of chalk, stones */
const stone = (x, y, k, c) => `<g transform="translate(${x} ${y}) scale(${k})">` + F('M-22,10 Q-26,-6 -12,-13 Q4,-20 17,-10 Q27,0 21,11 Q0,18 -22,10 Z', c, 2 / k) + L('M-12,-4 Q-4,-11 7,-9', '#FFFFFF', 2.6, ' opacity="0.7"') + '</g>';
const CHOSES = {
  etal: { d: () => R(10, 30, 5, 64, '#A8743A', 0, 1.6) + R(85, 30, 5, 64, '#A8743A', 0, 1.6) + [0, 1, 2, 3, 4, 5].map((i) => F(`M${8 + i * 14},8 h14 l${(i - 2.5) * 1.6 + 1},22 q-7.5,9 -15,0 Z`, i % 2 ? '#FFFFFF' : '#D9534F', 1.8)).join('') + R(6, 62, 88, 12, '#C98F4C', 1, 2) + R(11, 74, 78, 20, '#E3C08E', 0, 1.8) + L('M30,74 V94 M50,74 V94 M70,74 V94', '#A8743A', 1.6), pics: [['At the Supermarket/tomato', 9, 41, 21], ['At the Supermarket/carrot', 29, 40, 23], ['fruits/apple', 51, 41, 21], ['vegetables/cauliflower', 70, 41, 21]] },
  craie: { d: () => R(6, 12, 88, 66, '#8B5E3C', 4, 2) + `<rect x="12" y="18" width="76" height="54" fill="#2F4A44"/>` + L('M20,58 q7,-26 14,0 t14,0 t10,-12', '#FFFFFF', 4) + `<g transform="translate(60 44) rotate(42)">${R(0, -7, 40, 14, '#FFFFFF', 4, 2)}${E(38, 0, 3.4, 7, '#E3E7EA', 1.8)}</g>` + L('M18,86 h7 M31,89 h4 M42,85 h8', '#C9CFD3', 3) },
  bouee: { d: () => circ(50, 50, 40, '#FFFFFF', '') + [0, 90, 180, 270].map((a) => `<path d="M22,22 A40,40 0 0 1 50,10 V30 A20,20 0 0 0 36,36 Z" transform="rotate(${a + 22} 50 50)" fill="#D9534F"/>`).join('') + `<circle cx="50" cy="50" r="40" fill="none" stroke="${OUT}" stroke-width="2.4"/><circle cx="50" cy="50" r="20" fill="#CFE9F5" stroke="${OUT}" stroke-width="2.4"/>` },
  pierres: { d: () => E(50, 88, 46, 7, '#E6DBC6', 0) + stone(26, 76, 0.98, '#9AA5AE') + stone(73, 77, 0.92, '#B6A994') + stone(50, 82, 0.8, '#7F8B95') + stone(48, 54, 0.95, '#A7B3BE') },
};
const chose = (id, px) => { const t = CHOSES[id], k = px / 100; return `<div data-svk-panel="1" data-flk-chose="${id}" style="position:relative;width:${px}px;height:${px}px;line-height:0;flex-shrink:0">${sq(px, t.d())}${(t.pics || []).map(([p, x, y, z]) => `<img src="${src(p)}" alt="" data-svk-inpic="${p}" style="position:absolute;left:${f1(x * k)}px;top:${f1(y * k)}px;width:${f1(z * k)}px;height:${f1(z * k)}px;object-fit:contain">`).join('')}</div>`; };
const scene = (id, w, h) => { const q = /^pr-(\w+)-(.+)$/.exec(id); if (q) return panel(w, h, PR[q[1]](q[2].split('.'))); if (/^feuille-/.test(id)) return panel(w, h, FEUILLE[id.slice(8)]); const m = /^qui-(\w+)-(\w+)$/.exec(id); return panel(w, h, m ? who(m[1], m[2]) : SC[id]); };

/* ================================================================ the three little pigs, in own drawings */
const hut = (kind, x, y, k = 1) => {
  const wallC = { paille: '#F2D37A', bois: '#C58B52', briques: '#C9604C' }[kind], roof = { paille: '#E0B64A', bois: '#8B5E3C', briques: '#6E4A56' }[kind];
  let s = R(0, 0, 90, 58, wallC, 1, 2);
  if (kind === 'paille') s += Array.from({ length: 11 }, (_, i) => L(`M${6 + i * 8},3 l${i % 2 ? 3 : -3},52`, '#D9AE3E', 1.6)).join('');
  if (kind === 'bois') s += [14, 28, 42].map((q) => L(`M1,${q} H89`, '#8B5E3C', 1.8)).join('');
  if (kind === 'briques') s += [12, 24, 36, 48].map((q, r) => L(`M1,${q} H89`, '#F1D9C8', 1.6) + [0, 1, 2, 3, 4].map((c) => L(`M${(r % 2 ? 12 : 22) + c * 20 - 10},${q - 11} v10`, '#F1D9C8', 1.6)).join('')).join('') + R(62, -46, 13, 26, '#A84C3B', 0, 1.8);
  s += F(kind === 'paille' ? 'M-10,2 Q20,-38 45,-40 Q70,-38 100,2 Z' : 'M-9,2 L45,-38 L99,2 Z', roof, 2) + R(34, 22, 22, 36, '#7A4A2A', kind === 'paille' ? 11 : 1, 2) + circ(51, 42, 1.8, '#F4C542') + R(8, 20, 17, 16, '#CFE9F5', 1, 1.8) + R(65, 20, 17, 16, '#CFE9F5', 1, 1.8);
  return `<g transform="translate(${f1(x)} ${f1(y - 58 * k)}) scale(${k})" data-flk-hut="${kind}">${s}</g>`;
};
const PIG = 'animals/pig', WOLF = 'animals/wolf';
const puff = (x, y) => L(`M${x},${y} q16,-10 34,0 M${x},${y + 14} q20,-8 42,2 M${x},${y + 28} q14,-4 30,4`, '#7F93A6', 4);
const TALE = [
  { id: 'depart', w: 'les trois cochons quittent la maison', part: 'début', draw: (H) => [yard(H, 46) + L(`M0,${f1(H - 14)} Q150,${f1(H - 34)} 300,${f1(H - 16)}`, '#E9D8AE', 16), [[PIG, 24, H - 88, 66], [PIG, 112, H - 94, 66], [PIG, 202, H - 88, 66]]] },
  { id: 'paille', w: 'le premier construit une maison de paille', part: 'début', draw: (H) => [yard(H, 46) + hut('paille', 150, H - 14, 1.3), [[PIG, 40, H - 82, 70]]] },
  { id: 'bois', w: 'le deuxième construit une maison de bois', part: 'milieu', draw: (H) => [yard(H, 46) + hut('bois', 34, H - 14, 1.3), [[PIG, 192, H - 82, 70, true]]] },
  { id: 'souffle', w: 'le loup souffle et la paille s’envole', part: 'milieu', draw: (H) => [yard(H, 46) + puff(112, H - 82) + Array.from({ length: 16 }, (_, i) => L(`M${182 + (i * 37) % 104},${f1(H - 22 - (i * 29) % 82)} l${10 - (i % 5) * 4},${6 - (i % 3) * 8}`, '#D9AE3E', 4)).join('') + F(`M176,${f1(H - 12)} h70 v-16 l-14,8 l-12,-10 l-16,10 l-14,-8 Z`, '#F2D37A', 2), [[WOLF, 16, H - 100, 88, true]]] },
  { id: 'briques', w: 'le loup souffle, mais les briques tiennent bon', part: 'milieu', draw: (H) => [yard(H, 46) + puff(106, H - 82) + hut('briques', 164, H - 14, 1.35), [[WOLF, 12, H - 100, 88, true]]] },
  { id: 'fuite', w: 'le loup s’enfuit et les trois cochons dansent', part: 'fin', draw: (H) => [yard(H, 46) + L(`M196,${f1(H - 24)} h-22 M200,${f1(H - 38)} h-28 M196,${f1(H - 52)} h-20`, '#7F93A6', 4), [[PIG, 4, H - 76, 54], [PIG, 54, H - 90, 54], [PIG, 106, H - 76, 54], [WOLF, 210, H - 96, 78]]] },
];
const talePanel = (id, w, h) => panel(w, h, TALE.find((x) => x.id === id).draw);
/** a pig or the wolf of the tale beside the sign that tells which one */
const actor = (id, px) => (id === 'loup' ? svgPic(WOLF, px) : pigAt(id, px));
const svgPic = (p, px) => `<img src="${src(p)}" alt="" data-svk-inpic="${p}" style="width:${Math.round(px)}px;height:${Math.round(px)}px;object-fit:contain;display:block">`;
const pigAt = (kind, px) => `<div data-svk-panel="1" style="position:relative;width:${px}px;height:${px}px;line-height:0">${sq(px, hut(kind, 20, 62, 0.62))}<img src="${src(PIG)}" alt="" data-svk-inpic="${PIG}" style="position:absolute;left:${f1(px * 0.22)}px;top:${f1(px * 0.46)}px;width:${f1(px * 0.54)}px;height:${f1(px * 0.54)}px;object-fit:contain"></div>`;

/* ================================================================ things that change: before, while, after; steps of a recipe */
const pot = (inner = '') => F('M26,56 H74 L68,92 H32 Z', '#D0784E', 2) + R(22, 48, 56, 10, '#E08F63', 2, 2) + inner;
const plate = (inner = '') => E(50, 74, 44, 12, '#FFFFFF', 2) + E(50, 72, 30, 7, '#F1F4F6', 1) + inner;
const saladier = (inner) => F('M12,48 H88 Q86,88 50,88 Q14,88 12,48 Z', '#CFE9F5', 2.2) + inner;
const bits = (ys = 48) => [[26, '#D9534F'], [38, '#F4C542'], [50, '#6BB36B'], [62, '#F2994B'], [74, '#D9534F'], [32, '#F2994B'], [56, '#F4C542'], [68, '#6BB36B']].map(([x, c], i) => R(x - 6, ys - 8 - (i % 3) * 5, 12, 12, c, 3, 1.4)).join('');
/** a hand holds the bean over the hole in the earth; the arrow points down */
const HOLE = E(50, 49, 9, 2.6, '#3E2A1C', 0);
const HANDBEAN = F('M98,2 L74,4 Q62,6 56,13 L48,20 Q45,24 49,26 Q53,27 57,23 L62,20 Q58,26 57,30 Q57,34 61,33 Q66,30 70,24 L82,22 L98,20 Z', '#F6D2B0', 1.8) + F('M98,0 H84 V24 H98 Z', '#4A7BD0', 1.8) + E(53, 28, 6.4, 4.6, '#8E4A3A', 1.8) + L('M30,16 V36 M22,29 L30,38 L38,29', T.coral, 4.4);
const cubes = (n) => Array.from({ length: n }, (_, i) => R(38, 78 - i * 14.6, 24, 14.6, ['#D9534F', '#F4C542', '#4A7BD0', '#6BB36B', '#8E6CC5'][i], 2, 1.8)).join('');
const mask = (inner = '') => F('M18,34 Q50,18 82,34 Q86,74 50,86 Q14,74 18,34 Z', '#FFFFFF', 2.2) + E(36, 50, 8, 6, '#3A3530', 0) + E(64, 50, 8, 6, '#3A3530', 0) + inner;
const PS = {
  haricot1: [() => pot() + E(26, 28, 9, 6, '#8E4A3A', 1.8) + E(44, 22, 9, 6, '#8E4A3A', 1.8) + E(70, 28, 9, 6, '#8E4A3A', 1.8)],
  haricot2: [() => pot(`<rect x="26" y="46" width="48" height="6" fill="#6B4A32"/>`) + HOLE + HANDBEAN],
  haricot3: [() => L('M50,48 Q46,30 52,10', '#4F9A54', 4) + F('M50,32 Q30,30 26,16 Q44,14 50,32 Z', '#7CC576') + F('M52,20 Q70,20 76,6 Q58,4 52,20 Z', '#7CC576') + pot(`<rect x="26" y="46" width="48" height="6" fill="#6B4A32"/>`)],
  tour1: [() => [[14, 74, '#D9534F'], [40, 78, '#F4C542'], [68, 74, '#4A7BD0'], [26, 54, '#6BB36B'], [58, 52, '#8E6CC5']].map(([x, y, c], i) => `<g transform="rotate(${[-8, 12, 6, 20, -16][i]} ${x + 9} ${y + 9})">${R(x, y, 18, 18, c, 2, 1.8)}</g>`).join('')],
  tour2: [() => cubes(3) + R(70, 78, 18, 15, '#6BB36B', 2, 1.8) + R(12, 78, 18, 15, '#8E6CC5', 2, 1.8)],
  tour3: [() => cubes(5) + F('M50,2 v18 M50,3 l18,5 l-18,6 Z', '#D9534F', 1.8)],
  masque1: [() => mask()],
  masque2: [() => mask(E(28, 64, 6, 4, '#F08F86', 0) + F('M26,40 q10,-8 20,0', 'none', 0)) + `<path d="M19,35 Q50,20 81,35 L81,44 Q50,30 19,44 Z" fill="#F4C542"/>` + `<g transform="translate(76 34) rotate(40)">${R(-3, -34, 6, 34, '#C98F4C', 2, 1.6)}${F('M-4,0 Q-5,10 0,16 Q5,10 4,0 Z', '#F4C542', 1.6)}</g>`],
  masque3: [() => F('M18,34 Q50,18 82,34 Q86,74 50,86 Q14,74 18,34 Z', '#F4C542', 2.2) + E(36, 50, 8, 6, '#3A3530', 0) + E(64, 50, 8, 6, '#3A3530', 0) + F('M22,32 L28,6 L42,26 Z', '#F4C542', 2) + F('M78,32 L72,6 L58,26 Z', '#F4C542', 2) + F('M46,60 h8 l-4,6 Z', '#D9534F', 1.4) + L('M50,66 q-8,8 -16,2 M50,66 q8,8 16,2 M20,62 l-14,-3 M20,68 l-14,4 M80,62 l14,-3 M80,68 l14,4', OUT, 2.2)],
  salade0: [null, [['fruits/apple', 4, 30, 34], ['fruits/banana', 36, 10, 36], ['fruits/orange', 62, 38, 32], ['fruits/strawberry', 30, 54, 28]]],
  salade1: [() => R(44, 2, 26, 9, '#A7B3BE', 3, 1.8) + R(62, 8, 9, 12, '#A7B3BE', 2, 1.8) + L('M66,22 v20 M60,24 v14 M72,24 v14', '#5FA8D8', 4) + E(50, 90, 36, 6, '#CFE3EE', 1.4), [['fruits/apple', 40, 42, 44]]],
  salade2: [() => R(8, 66, 84, 14, '#D9B27C', 4, 2) + [[22, '#F6E3A1'], [36, '#F6E3A1'], [50, '#F6E3A1']].map(([x, c]) => circ(x, 60, 8, c)).join('') + `<g transform="translate(70 24) rotate(28)">${R(-5, 0, 10, 36, '#C9D3DA', 4, 1.8)}${R(-5, -22, 10, 24, '#8B5E3C', 4, 1.8)}</g>`],
  salade3: [() => bits(50) + saladier('')],
  salade4: [() => E(50, 90, 26, 5, '#E6DBC6', 0) + F('M22,46 H78 Q76,76 54,80 V88 H46 V80 Q24,76 22,46 Z', '#CFE9F5', 2.2) + bits(48).replace(/x="(\d+)"/g, 'x="$1"') + L('M74,40 L92,10', '#A7B3BE', 5) + L('M22,46 H78', OUT, 2.2)],
  gateau1: [() => saladier('') + E(50, 52, 30, 5, '#FFFFFF', 0), [['breakfast/yoghurt', 46, -2, 46]]],
  gateau2: [() => saladier('') + F('M54,8 h28 l5,26 h-38 Z', '#FBF6EA', 2) + TX(68, 25, 'farine', 9.5, '#8B5E3C') + L('M56,36 q-6,6 -6,14 M62,38 q-6,6 -6,12', '#E6DBC6', 4), [['SUPER/egg', 4, 6, 34]]],
  gateau3: [() => saladier(E(50, 54, 30, 6, '#F6DE9A', 1.4)) + L('M56,52 L78,8', '#C98F4C', 7) + L('M34,40 q14,-14 30,-4 l-3,-9 M64,36 l-9,2', T.coral, 3.4)],
  gateau4: [null, [['around the house/oven', 6, 4, 88]]],
  gateau5: [() => E(50, 82, 44, 9, '#FFFFFF', 2) + F('M18,76 V52 Q18,38 50,38 Q82,38 82,52 V76 Q50,88 18,76 Z', '#E9B65C', 2.2) + F('M18,52 Q18,38 50,38 Q82,38 82,52 Q66,60 50,58 Q32,60 18,52 Z', '#C98F4C', 1.6)],
  neige0: [() => `<rect x="2" y="2" width="96" height="96" rx="10" fill="#CFE6F3"/><path d="M2,70 Q50,60 98,72 V88 Q98,98 88,98 H12 Q2,98 2,88 Z" fill="#FFFFFF"/>` + E(30, 84, 5, 4, '#3A3530', 0) + E(42, 88, 5, 4, '#3A3530', 0) + L('M12,52 L36,40 M26,45 l-3,-9', '#7A5230', 3.4), [['At the Supermarket/carrot', 58, 62, 32]]],
  collier0: [() => L('M10,30 q18,-14 34,2 t40,-4', '#8B5E3C', 3.4) + [[20, 60, '#D9534F'], [38, 70, '#F4C542'], [56, 58, '#4A7BD0'], [74, 68, '#6BB36B'], [28, 84, '#8E6CC5'], [50, 86, '#F2784B'], [70, 86, '#D9534F']].map(([x, y, c]) => circ(x, y, 7, c)).join('')],
  chat0: [() => R(12, 14, 66, 74, '#FFFDF2', 3, 2) + `<g transform="translate(80 40) rotate(24)">${R(-4, -28, 8, 42, '#F4C542', 1, 1.8)}${F('M-4,14 L0,25 L4,14 Z', '#F6D9B0', 1.6)}</g>`],
};
PS.gateau2[1] = [['bakery/egg', 4, 6, 34]];
const fromSv = { bouture1: 'krasse1', bouture2: 'krasse2', bouture3: 'krasse3', bouture4: 'krasse4', sirop1: 'saft1', sirop2: 'saft2', sirop3: 'saft3', sirop4: 'saft4', tartine1: 'macka1', tartine2: 'macka2', tartine3: 'macka3', tartine4: 'macka4', neige1: 'sno1', neige2: 'sno2', neige3: 'sno3', neige4: 'sno4', collier1: 'band1', collier2: 'band2', collier3: 'band3', collier4: 'band4', chat1: 'katt1', chat2: 'katt2', chat3: 'katt3', chat4: 'katt4' };
/** a step on a square of px; pictures of the library may lie in it */
function step(id, px) {
  if (fromSv[id]) return A.step(fromSv[id], px);
  const [d, pics = []] = PS[id], k = px / 100;
  return `<div data-svk-panel="1" style="position:relative;width:${px}px;height:${px}px;line-height:0;flex-shrink:0">${d ? sq(px, d()) : ''}${pics.map(([p, x, y, z]) => `<img src="${src(p)}" alt="" data-svk-inpic="${p}" style="position:absolute;left:${f1(x * k)}px;top:${f1(y * k)}px;width:${f1(z * k)}px;height:${f1(z * k)}px;object-fit:contain">`).join('')}</div>`;
}

/* ================================================================ texts in miniature: what a text looks like */
const gl = (x, y, w, c = '#A79F93', sw = 3) => L(`M${x},${y} H${x + w}`, c, sw);
const sheet = (inner, bg = '#FFFFFF') => R(12, 4, 76, 92, bg, 3, 2) + inner;
const TXT = {
  lettre: { w: 'la lettre', d: () => sheet(gl(56, 15, 24, '#D9534F') + gl(20, 28, 22) + [40, 49, 58, 67].map((y, i) => gl(i ? 20 : 28, y, i === 3 ? 34 : i ? 58 : 50)).join('') + L('M52,82 q5,-10 9,0 q4,6 8,-3 q4,-6 10,2', '#4A7BD0', 2.6)) },
  recette: { w: 'la recette', d: () => sheet(gl(28, 14, 44, '#D9534F', 5) + [26, 34, 42].map((y) => circ(22, y, 2, '#6BB36B', '') + gl(28, y, 26)).join('') + [56, 69, 82].map((y, i) => circ(23, y, 5.4, '#FFF6DA') + TX(23, y + 3.2, i + 1, 9) + gl(33, y - 2, 46) + gl(33, y + 4, 34)).join(''), '#FFFDF5'), pics: [['At the Supermarket/pie', 58, 20, 26]] },
  conte: { w: 'le conte', d: () => sheet(gl(26, 14, 48, '#8E6CC5', 5) + F('M20,24 h11 v12 h-11 Z', '#F4C542', 1.4) + gl(36, 27, 44) + gl(36, 34, 44) + [43, 51, 82, 90].map((y) => gl(20, y, 60)).join('')), pics: [['sachunterricht/burg', 36, 53, 28]] },
  documentaire: { w: 'le documentaire', d: () => sheet(gl(22, 13, 38, '#1F7A6B', 5) + R(20, 20, 60, 36, '#DDF0FA', 0, 1.6) + gl(30, 61, 40, '#1F7A6B', 2) + [71, 79, 87].map((y) => gl(20, y, 26) + gl(54, y, 26)).join('')), pics: [['animals/wolf', 34, 21, 33]] },
  notice: { w: 'la notice de montage', d: () => sheet([[20, 10], [54, 10], [20, 53], [54, 53]].map(([x, y], i) => R(x, y, 28, 36, '#F3F7FA', 1, 1.4) + TX(x + 6, y + 10, i + 1, 9) + [0, 1, 2, 3].slice(0, i + 1).map((k) => R(x + 9, y + 27 - k * 6, 11, 6, ['#D9534F', '#F4C542', '#4A7BD0', '#6BB36B'][k], 0, 1.2)).join('')).join('')) },
  poesie: { w: 'la poésie', d: () => sheet(gl(32, 15, 36, '#F2784B', 5) + [28, 36, 44, 52].map((y, i) => gl(26, y, [36, 42, 34, 40][i])).join('') + [66, 74, 82, 90].map((y, i) => gl(26, y, [40, 34, 42, 30][i])).join(''), '#FFFDF5'), pics: [['easter/tulip', 66, 58, 22]] },
  liste: { w: 'la liste de courses', d: () => sheet([18, 32, 46, 60, 74].map((y, i) => R(22, y - 5, 9, 9, '#FFFFFF', 1, 1.6) + gl(38, y, [34, 26, 38, 22, 30][i])).join(''), '#FFF9DC') },
  affiche: { w: 'l’affiche', d: () => R(10, 4, 80, 92, '#FFE28A', 2, 2) + gl(22, 17, 56, '#D9534F', 8) + gl(30, 82, 40, '#3A3530', 5) + gl(36, 90, 28, '#3A3530', 3), pics: [['toys/balloon', 32, 26, 38]] },
  carte: { w: 'la carte postale', d: () => R(3, 22, 94, 58, '#FFFFFF', 2, 2) + L('M52,28 V74', '#A79F93', 1.8) + [36, 44, 52, 60].map((y) => gl(10, y, 34)).join('') + R(78, 28, 13, 16, '#BFE0F2', 0, 1.6) + [54, 62, 70].map((y) => gl(60, y, 28)).join('') },
  message: { w: 'le message sur le téléphone', d: () => R(26, 2, 48, 96, '#3A3530', 8, 0) + `<rect x="30" y="10" width="40" height="78" rx="2" fill="#EAF5FA"/>` + R(33, 18, 28, 16, '#FFFFFF', 5, 1.2) + gl(37, 24, 18, '#A79F93', 2) + gl(37, 29, 12, '#A79F93', 2) + R(40, 42, 27, 16, '#BFE8CF', 5, 1.2) + gl(44, 48, 18, '#5C8A70', 2) + gl(44, 53, 12, '#5C8A70', 2) + R(33, 66, 24, 12, '#FFFFFF', 5, 1.2) + gl(37, 72, 14, '#A79F93', 2) },
};
const txt = (id, px) => { const t = TXT[id], k = px / 100; return `<div data-svk-panel="1" data-flk-txt="${id}" style="position:relative;width:${px}px;height:${px}px;line-height:0;flex-shrink:0">${sq(px, t.d())}${(t.pics || []).map(([p, x, y, z]) => `<img src="${src(p)}" alt="" data-svk-inpic="${p}" style="position:absolute;left:${f1(x * k)}px;top:${f1(y * k)}px;width:${f1(z * k)}px;height:${f1(z * k)}px;object-fit:contain">`).join('')}</div>`; };

/* ================================================================ the tools of the classroom wall */
const TOOL = {
  calendrier: { w: 'le calendrier', d: () => R(10, 12, 80, 80, '#FFFFFF', 4, 2) + `<path d="M10,30 V16 Q10,12 14,12 H86 Q90,12 90,16 V30 Z" fill="#D9534F"/>` + L('M28,6 v12 M72,6 v12', OUT, 4) + Array.from({ length: 20 }, (_, i) => R(16 + (i % 5) * 14, 36 + Math.floor(i / 5) * 13.4, 11, 10, i === 7 ? '#F4C542' : i < 7 ? '#E3E7EA' : '#FFFFFF', 1, 1)).join('') },
  prenoms: { w: 'les étiquettes des prénoms', d: () => R(6, 8, 88, 84, '#D9B27C', 3, 2) + ['INÈS', 'MALO', 'AWA', 'NOÉ'].map((n, i) => R(12, 14 + i * 19, 76, 15, '#FFFFFF', 2, 1.4) + TX(58, 25.4 + i * 19, n, 12) + circ(22, 21.5 + i * 19, 5, ['#8E6CC5', '#2A9D8F', '#F4C542', '#F2784B'][i])).join('') },
  meteo: { w: 'le tableau de la météo', d: () => R(6, 8, 88, 84, '#EAF5FA', 3, 2) + L('M50,8 V92 M6,50 H94', '#8FB9D0', 2) + circ(28, 29, 10, '#F7C948') + F('M62,36 q-3,-11 8,-11 q5,-10 14,-3 q9,0 6,14 Z', '#C6D3DC', 1.6) + F('M17,68 q-3,-9 7,-9 q4,-8 12,-2 q8,0 5,11 Z', '#9FB2C1', 1.6) + L('M22,74 l-3,8 M30,74 l-3,8 M38,74 l-3,8', '#2F6F9E', 2.6) + L('M72,58 v26 M61,64.5 l22,13 M83,64.5 l-22,13', '#5FA8D8', 3) + L('M50,50 L36,38', '#D9534F', 4) },
  alphabet: { w: 'la frise de l’alphabet', d: () => [['A', 'a'], ['B', 'b'], ['C', 'c'], ['D', 'd'], ['E', 'e'], ['F', 'f']].map(([x, y], i) => R(4 + (i % 3) * 31, 14 + Math.floor(i / 3) * 38, 30, 36, i % 2 ? '#FFF6DA' : '#E4F3F0', 2, 1.6) + TX(19 + (i % 3) * 31, 34 + Math.floor(i / 3) * 38, x, 18) + TX(19 + (i % 3) * 31, 47 + Math.floor(i / 3) * 38, y, 13, '#1F7A6B')).join('') },
  boites: { w: 'les étiquettes des boîtes', d: () => [['#D9534F', 8], ['#4A7BD0', 54]].map(([c, x], i) => F(`M${x},46 h38 l-4,42 h-30 Z`, c, 2) + R(x + 5, 56, 28, 20, '#FFFFFF', 2, 1.4) + (i ? F(`M${x + 12},72 l10,-12 l4,3 l-10,12 Z`, '#F4C542', 1.2) : circ(x + 14, 62, 3.6, '#FFFFFF') + circ(x + 14, 70, 3.6, '#FFFFFF') + L(`M${x + 17},64 l12,7 M${x + 17},68 l12,-7`, OUT, 1.8)) + [0, 1, 2].map((k) => R(x + 6 + k * 10, 28, 5, 18, ['#F4C542', '#6BB36B', '#8E6CC5'][k], 1, 1.2)).join('')).join('') },
  services: { w: 'le tableau des services', d: () => R(6, 8, 88, 84, '#FFFFFF', 3, 2) + [0, 1, 2].map((i) => R(12, 15 + i * 26, 24, 21, ['#E4F3F0', '#FFF6DA', '#FBE3D8'][i], 2, 1.3) + circ(62, 21 + i * 26, 5.4, ['#F6D2B0', '#8D5A3B', '#F6D2B0'][i]) + F(`M53,${36 + i * 26} q9,-14 18,0 Z`, ['#8E6CC5', '#F4C542', '#2A9D8F'][i], 1.4)).join(''), pics: [['around the house/watering_can', 14, 16, 20], ['around the house/broom', 14, 42, 20], ['christmas/bell', 14, 68, 20]] },
};
const tool = (id, px) => { const t = TOOL[id], k = px / 100; return `<div data-svk-panel="1" data-flk-tool="${id}" style="position:relative;width:${px}px;height:${px}px;line-height:0;flex-shrink:0">${sq(px, t.d())}${(t.pics || []).map(([p, x, y, z]) => `<img src="${src(p)}" alt="" data-svk-inpic="${p}" style="position:absolute;left:${f1(x * k)}px;top:${f1(y * k)}px;width:${f1(z * k)}px;height:${f1(z * k)}px;object-fit:contain">`).join('')}</div>`; };

/* ================================================================ writing around us in a French street and at home */
const shop = (name, c, goods, px2 = 12.4) => R(6, 24, 88, 70, '#F6E7CF', 0, 2) + R(4, 8, 92, 19, c, 2, 2) + TX(50, 21.8, name, px2, '#FFFFFF') + R(12, 40, 46, 36, '#DDF0FA', 1, 1.8) + R(64, 40, 24, 54, '#8FB9D0', 1, 1.8) + goods;
const WR = {
  boulangerie: { w: 'la boulangerie', d: () => shop('BOULANGERIE', '#8B5E3C', '', 11.4), pics: [['bakery/baguette', 15, 40, 38]] },
  ecole: { w: 'l’école', d: () => R(6, 34, 88, 58, '#F6E7CF', 0, 2) + F('M2,35 L50,8 L98,35 Z', '#6E7F96', 2) + R(28, 38, 44, 15, '#FFFFFF', 1, 1.6) + TX(50, 49.4, 'ÉCOLE', 12) + R(40, 60, 20, 32, '#4A7BD0', 0, 1.8) + R(13, 60, 17, 17, '#DDF0FA', 0, 1.8) + R(70, 60, 17, 17, '#DDF0FA', 0, 1.8) },
  poste: { w: 'la boîte aux lettres', d: () => R(44, 64, 12, 32, '#6B7280', 0, 1.8) + R(18, 12, 64, 56, '#F7C81E', 5, 2.2) + R(27, 22, 46, 7, '#3A3530', 2, 0) + R(30, 37, 40, 20, '#FFFFFF', 1, 1.6) + gl(35, 43, 30) + gl(35, 51, 22) },
  pharmacie: { w: 'la pharmacie', d: () => R(14, 14, 72, 72, '#0F8A4B', 4, 2) + `<path d="M39,24 h22 v15 h15 v22 h-15 v15 h-22 v-15 h-15 v-22 h15 Z" fill="#FFFFFF"/>` },
  lait: { w: 'la brique de lait', d: () => F('M28,30 L38,10 H70 L74,30 Z', '#EAF5FA', 2) + R(38, 3, 32, 8, '#4A7BD0', 1, 1.8) + R(28, 30, 46, 64, '#FFFFFF', 0, 2) + `<rect x="29" y="70" width="44" height="23" fill="#8CC47A"/>` + TX(51, 56, 'LAIT', 18, '#2F5FA8') },
  farine: { w: 'le paquet de farine', d: () => R(24, 14, 52, 80, '#F6E7CF', 2, 2) + F('M24,14 L30,5 H70 L76,14 Z', '#E9D3AE', 2) + TX(50, 44, 'FARINE', 13.4, '#8B5E3C') + L('M50,84 V56 M50,62 q-10,-1 -11,-10 M50,62 q10,-1 11,-10 M50,73 q-10,-1 -11,-10 M50,73 q10,-1 11,-10', '#C98F4C', 2.6) },
  metro: { w: 'l’arrêt de bus', d: () => R(46, 30, 7, 66, '#6B7280', 0, 1.8) + R(16, 6, 68, 40, '#1F5FA8', 4, 2) + R(25, 14, 50, 21, '#FFFFFF', 4, 1.4) + [29, 40, 51, 62].map((x) => `<rect x="${x}" y="18" width="9" height="8" fill="#1F5FA8"/>`).join('') + circ(35, 36, 4, '#3A3530') + circ(65, 36, 4, '#3A3530') + R(58, 52, 26, 26, '#FFFFFF', 1, 1.6) + [58, 64, 70].map((y) => gl(62, y, 18, '#A79F93', 2)).join('') },
};
const FROMSIGN = { sortie: ['la sortie', 'utgang'], toilettes: ['les toilettes', 'toalett'], tri: ['le bac de tri', 'atervinning'], pieton: ['le passage piéton', 'overgang'], stop: ['le panneau STOP', 'stopp'], ascenseur: ['l’ascenseur', 'hiss'], velo: ['la piste cyclable', 'cykel'], poubelle: ['la poubelle', 'papper'] };
const wrName = (id) => (WR[id] ? WR[id].w : FROMSIGN[id][0]);
const written = (id, px) => { if (FROMSIGN[id]) return A.sign(FROMSIGN[id][1], px); const t = WR[id], k = px / 100; return `<div data-svk-panel="1" data-flk-written="${id}" style="position:relative;width:${px}px;height:${px}px;line-height:0;flex-shrink:0">${sq(px, t.d())}${(t.pics || []).map(([p, x, y, z]) => `<img src="${src(p)}" alt="" data-svk-inpic="${p}" style="position:absolute;left:${f1(x * k)}px;top:${f1(y * k)}px;width:${f1(z * k)}px;height:${f1(z * k)}px;object-fit:contain">`).join('')}</div>`; };

/* ================================================================ small signs */
const face = (x, mouth) => F(`M${x},14 Q${x + 26},8 ${x + 34},30 L${x + 42},46 L${x + 33},50 ${mouth} Q${x + 34},84 ${x + 16},82 L${x + 14},94 H${x - 12} Q${x - 22},60 ${x - 16},36 Q${x - 12},16 ${x},14 Z`, '#F0C49B', 2.2) + `<circle cx="${x + 20}" cy="36" r="3.2" fill="${OUT}"/>`;
const note = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">` + L('M6,0 V-24 L22,-28 V-5', OUT, 3) + E(1, 1, 6, 4.6, OUT, 0) + E(17, -4, 6, 4.6, OUT, 0) + '</g>';
const VOIX = {
  chuchoter: { w: 'chuchoter', d: () => face(28, 'L62,56 L60,62') + L('M70,54 q4,4 0,9', T.coral, 3.4) + R(66, 34, 8, 34, '#F0C49B', 4, 1.8) },
  parler: { w: 'parler', d: () => face(24, 'L58,57 L46,60 L58,66') + L('M66,50 q7,9 0,19 M75,45 q10,14 0,29', T.coral, 4) },
  chanter: { w: 'chanter', d: () => face(22, 'L56,56 L42,62 L55,70') + note(66, 50, 0.9) + note(72, 88, 0.8) },
  crier: { w: 'crier', d: () => face(16, 'L50,54 L32,62 L49,74') + L('M57,48 q9,14 0,28 M67,42 q13,20 0,40 M77,35 q17,27 0,54 M87,28 q21,34 0,68', T.coral, 4.6) },
};
const voix = (id, px) => sq(px, VOIX[id].d());
/** yesterday, today, tomorrow: a day card on a time line; past, now, still to come */
const JOUR = {
  hier: { w: 'hier', d: () => L('M94,78 H12', '#A79F93', 5) + F('M4,78 L18,68 V88 Z', T.coral, 1.8) + R(28, 12, 44, 48, '#E3E7EA', 4, 2) + `<path d="M28,24 V16 Q28,12 32,12 H68 Q72,12 72,16 V24 Z" fill="#8B8479"/>` + L('M38,34 L62,54 M62,34 L38,54', '#8B8479', 4) },
  aujourdhui: { w: 'aujourd’hui', d: () => L('M8,78 H92', '#A79F93', 5) + circ(50, 78, 9, T.coral) + R(28, 12, 44, 48, '#FFFFFF', 4, 2) + `<path d="M28,24 V16 Q28,12 32,12 H68 Q72,12 72,16 V24 Z" fill="#D9534F"/>` + circ(50, 42, 9, '#F7C948') },
  demain: { w: 'demain', d: () => L('M6,78 H88', '#A79F93', 5) + F('M96,78 L82,68 V88 Z', T.coral, 1.8) + `<rect x="28" y="12" width="44" height="48" rx="4" fill="#FFFFFF" stroke="${OUT}" stroke-width="2" stroke-dasharray="5 4"/>` + TX(50, 49, '?', 30, '#1F7A6B') },
};
const jour = (id, px) => sq(px, JOUR[id].d());
/** where in the word: the first or the last box is filled */
const place = (at, px, n = 2) => svg(px, px * 0.6, '0 0 100 60', Array.from({ length: n }, (_, i) => `<path d="M${6 + (i * 88) / n},14 Q${6 + ((i + 0.5) * 88) / n},50 ${6 + ((i + 1) * 88) / n},14" fill="none" stroke="${(at === 'debut' ? i === 0 : i === n - 1) ? T.coral : '#CFC7BA'}" stroke-width="${(at === 'debut' ? i === 0 : i === n - 1) ? 9 : 5}" stroke-linecap="round"/>`).join(''));
const lit = (px) => sq(px, `<rect x="2" y="2" width="96" height="96" rx="12" fill="#DDE4F3"/>` + R(14, 40, 7, 44, '#A8743A', 1, 1.8) + R(21, 58, 60, 16, '#F4E3C4', 2, 1.8) + E(33, 52, 11, 7, '#FFFFFF', 1.6) + F('M44,54 Q62,46 81,56 V74 H44 Z', '#D9534F', 1.8) + R(81, 50, 6, 34, '#A8743A', 1, 1.8));

/* ================================================================ covers of albums, with invented titles */
const cover = ({ title, pic, bg = '#2A9D8F', by = '' }, w, h, { titleOn = true, mark = {} } = {}) => `<div data-svk-panel="1" data-flk-cover="${pic}" style="position:relative;box-sizing:border-box;width:${w}px;height:${h}px;background:${bg};border:2.5px solid ${OUT};border-left-width:7px;border-radius:4px 9px 9px 4px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:${Math.round(h * 0.05)}px ${Math.round(w * 0.06)}px;overflow:hidden">` +
  `<span style="display:block;background:#FFFFFF;border-radius:6px;padding:2px 7px;font-family:'Baloo 2',cursive;font-weight:700;font-size:${Math.max(11, Math.round(h * 0.085))}px;line-height:1.12;color:${OUT};text-align:center;text-wrap:balance;max-width:100%">${titleOn ? title : '&nbsp;'}</span>` +
  `<img src="${src(pic)}" alt="" data-svk-inpic="${pic}" style="width:${Math.round(Math.min(w * 0.72, h * 0.5))}px;height:${Math.round(h * 0.5)}px;object-fit:contain;display:block">` +
  `<span style="display:block;font-family:'Nunito',sans-serif;font-weight:800;font-size:${Math.max(9, Math.round(h * 0.058))}px;line-height:1.2;color:#FFFFFF">${by || '&nbsp;'}</span></div>`;

const livre = (vue, c, w, h) => {
  const bx = (inner) => svg(w, h, '0 0 100 120', inner), bg = c.bg || '#2A9D8F';
  if (vue === 'couverture') return cover(c, Math.round(h * 0.74), h);
  if (vue === 'quatrieme') return bx(R(10, 4, 78, 112, bg, 4, 2.2) + `<rect x="82" y="6" width="6" height="108" fill="#000000" opacity="0.16"/>` + [20, 30, 40, 50].map((y, i) => gl(20, y, [54, 54, 54, 34][i], '#FFFFFF', 3)).join('') + R(48, 86, 30, 19, '#FFFFFF', 1, 1.4) + [52, 55, 59, 62, 66, 70, 73].map((x, i) => L(`M${x},89 v13`, OUT, i % 2 ? 2 : 1.2)).join(''));
  if (vue === 'dos') return bx(R(14, 10, 18, 98, '#C9D3DA', 1, 2) + R(68, 16, 20, 92, '#E6DBC6', 1, 2) + R(36, 4, 28, 104, bg, 2, 2.4) + R(44, 16, 12, 62, '#FFFFFF', 2, 1.4) + gl(50, 24, 0.1, '#8B8479', 4) + L('M50,24 V68', '#8B8479', 3) + L('M4,109 H96', '#8B5E3C', 5) + F('M50,118 l-7,-7 h14 Z', T.coral, 1.2));
  return `<div data-svk-panel="1" style="position:relative;width:${w}px;height:${h}px;line-height:0">${bx(F('M50,28 Q28,14 4,22 V100 Q28,92 50,104 Q72,92 96,100 V22 Q72,14 50,28 Z', '#FFFFFF', 2.2) + L('M50,28 V104', OUT, 1.8) + [34, 44, 54, 64, 74, 84].map((y, i) => gl(58, y, i === 5 ? 18 : 30, '#A79F93', 2.6)).join(''))}<img src="${src(c.pic)}" alt="" data-svk-inpic="${c.pic}" style="position:absolute;left:${f1(w * 0.09)}px;top:${f1(h * 0.3)}px;width:${f1(w * 0.34)}px;height:${f1(h * 0.42)}px;object-fit:contain"></div>`;
};
/** a text with an empty place, and the piece that belongs there */
const hole = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#FFF6DA" stroke="${T.coral}" stroke-width="2.4" stroke-dasharray="5 4"/>` + TX(x + w / 2, y + h / 2 + 6, '?', 17, T.coral);
const TROU = {
  signature: { t: 'une lettre', piece: 'la signature', d: () => sheet(gl(56, 15, 24, '#D9534F') + gl(20, 28, 22) + [38, 47, 56].map((y, i) => gl(i ? 20 : 28, y, i === 2 ? 34 : i ? 58 : 50)).join('') + hole(44, 66, 40, 24)), p: () => L('M14,58 q12,-34 24,0 q10,18 20,-10 q10,-20 26,8', '#4A7BD0', 5) },
  ingredients: { t: 'une recette', piece: 'la liste des ingrédients', d: () => sheet(gl(28, 14, 44, '#D9534F', 5) + hole(18, 22, 64, 28) + [60, 72, 84].map((y, i) => circ(23, y, 5, '#FFF6DA') + TX(23, y + 3.6, i + 1, 10) + gl(33, y, 44)).join(''), '#FFFDF5'), p: () => '', pics: [['bakery/egg', 6, 8, 34], ['At the Supermarket/milk', 40, 4, 42], ['At the Supermarket/butter', 12, 52, 36], ['At the Supermarket/apple', 54, 52, 34]] },
  etapes: { t: 'une notice de montage', piece: 'les étapes numérotées', d: () => sheet(gl(24, 14, 52, '#4A7BD0', 5) + hole(18, 24, 64, 64)), p: () => [0, 1, 2].map((i) => R(4 + i * 32, 26, 28, 48, '#F3F7FA', 1, 1.6) + TX(11 + i * 32, 39, i + 1, 11) + [0, 1, 2].slice(0, i + 1).map((k) => R(12 + i * 32, 62 - k * 8, 12, 8, ['#D9534F', '#F4C542', '#4A7BD0'][k], 0, 1.2)).join('')).join('') },
  timbre: { t: 'une carte postale', piece: 'le timbre', d: () => R(3, 22, 94, 58, '#FFFFFF', 2, 2) + L('M50,28 V74', '#A79F93', 1.8) + [36, 44, 52, 60].map((y) => gl(10, y, 32)).join('') + hole(72, 26, 21, 24) + [58, 66].map((y) => gl(58, y, 28)).join(''), p: () => R(22, 12, 56, 74, '#FFFFFF', 1, 0) + `<rect x="22" y="12" width="56" height="74" fill="#FFFFFF" stroke="${OUT}" stroke-width="3" stroke-dasharray="3 4"/>` + R(29, 19, 42, 60, '#BFE0F2', 0, 1.4), pics: [['birds 2/rooster', 31, 28, 38]] },
  photo: { t: 'un documentaire', piece: 'la photo avec sa légende', d: () => sheet(gl(22, 13, 38, '#1F7A6B', 5) + hole(20, 21, 60, 40) + [71, 79, 87].map((y) => gl(20, y, 26) + gl(54, y, 26)).join('')), p: () => R(8, 12, 84, 62, '#DDF0FA', 1, 2) + gl(24, 84, 52, '#1F7A6B', 4), pics: [['forest creatures/hedgehog', 26, 18, 48]] },
  vers: { t: 'une poésie', piece: 'les vers', d: () => sheet(gl(32, 15, 36, '#F2784B', 5) + hole(20, 24, 58, 34) + [68, 76, 84].map((y, i) => gl(26, y, [40, 34, 42][i])).join(''), '#FFFDF5'), p: () => [24, 40, 56, 72].map((y, i) => gl(14, y, [62, 74, 58, 70][i], '#8B8479', 5)).join('') },
  titre: { t: 'un conte', piece: 'le titre', d: () => sheet(hole(18, 9, 64, 20) + gl(20, 40, 60) + gl(20, 48, 60) + [82, 90].map((y) => gl(20, y, 60)).join('')), pics2: [['sachunterricht/burg', 36, 50, 28]], p: () => R(4, 36, 92, 28, '#F3EFFA', 3, 1.6) + TX(50, 54.6, 'Le petit ogre', 12, '#6A4BB0') },
  date: { t: 'une lettre', piece: 'la date', d: () => sheet(hole(48, 8, 36, 17) + gl(20, 34, 22) + [44, 53, 62, 71].map((y, i) => gl(i ? 20 : 28, y, i === 3 ? 34 : i ? 58 : 50)).join('') + L('M52,86 q5,-10 9,0 q4,6 8,-3 q4,-6 10,2', '#4A7BD0', 2.6)), p: () => R(4, 36, 92, 28, '#FFFFFF', 3, 1.6) + TX(50, 55, 'Le 12 mai', 14.6, '#D9534F') },
};
const pin = (list, k) => (list || []).map(([p, x, y, z]) => `<img src="${src(p)}" alt="" data-svk-inpic="${p}" style="position:absolute;left:${f1(x * k)}px;top:${f1(y * k)}px;width:${f1(z * k)}px;height:${f1(z * k)}px;object-fit:contain">`).join('');
const trou = (id, part, px) => { const t = TROU[id]; return `<div data-svk-panel="1" data-flk-trou="${id}-${part}" style="position:relative;width:${px}px;height:${px}px;line-height:0;flex-shrink:0">${sq(px, part === 'texte' ? t.d() : t.p())}${pin(part === 'texte' ? t.pics2 : t.pics, px / 100)}</div>`; };

module.exports = { gens, chose, person, livre, TROU, trou, princesse, KIDS, ki, HEAD, maitresse, adulte, scene, SC, HOLD, DUO, TALE, talePanel, hut, actor, pigAt, PS, step, TXT, txt, TOOL, tool, WR, wrName, written, VOIX, voix, JOUR, jour, place, cover, lit, svgPic, panel, yard, wall, R, E, L, F, TX, circ, f1, sq, svg, src, OUT, SVB, V2 };
