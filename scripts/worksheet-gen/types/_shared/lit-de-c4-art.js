/**
 * lit-de-c4-art.js — the drawings in code of Batch DE-LIT-C4 (German Deutsch Klasse 1-3 and Kita/Vorschule, Daily
 * Teaching System G5 C4, 2026-12-17). Every drawing is stamped with what it shows, so the gate reads the page, not the
 * generator: faces of four feelings, signs and notes, paper strips, dot cards to ten, a balance, a swing row, a room
 * plan, a library plan, columns of a reading passport, a song card gap. Registered for the kit as 'svg:<key>' too.
 */
'use strict';
const KIT = require('./lit-de-c2-kit.js');

const { T, esc } = KIT;
const INK = T.ink;

/** a face of a feeling: froh | traurig | wuetend | aengstlich (one colour for all, so the colour never tells) */
function feelFace(kind, size = 56) {
  const s = size, z = (k) => (s * k).toFixed(1);
  const eyes = kind === 'aengstlich'
    ? `<circle cx="${z(0.36)}" cy="${z(0.42)}" r="${z(0.085)}" fill="#fff" stroke="${INK}" stroke-width="2"/><circle cx="${z(0.64)}" cy="${z(0.42)}" r="${z(0.085)}" fill="#fff" stroke="${INK}" stroke-width="2"/><circle cx="${z(0.36)}" cy="${z(0.43)}" r="${z(0.035)}" fill="${INK}"/><circle cx="${z(0.64)}" cy="${z(0.43)}" r="${z(0.035)}" fill="${INK}"/>`
    : `<circle cx="${z(0.36)}" cy="${z(0.42)}" r="${z(0.055)}" fill="${INK}"/><circle cx="${z(0.64)}" cy="${z(0.42)}" r="${z(0.055)}" fill="${INK}"/>`;
  const brows = kind === 'wuetend' ? `<path d="M${z(0.24)} ${z(0.27)} L${z(0.44)} ${z(0.34)} M${z(0.76)} ${z(0.27)} L${z(0.56)} ${z(0.34)}" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`
    : kind === 'aengstlich' ? `<path d="M${z(0.26)} ${z(0.3)} Q${z(0.35)} ${z(0.22)} ${z(0.44)} ${z(0.27)} M${z(0.74)} ${z(0.3)} Q${z(0.65)} ${z(0.22)} ${z(0.56)} ${z(0.27)}" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>`
      : kind === 'traurig' ? `<path d="M${z(0.26)} ${z(0.3)} L${z(0.44)} ${z(0.26)} M${z(0.74)} ${z(0.3)} L${z(0.56)} ${z(0.26)}" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>` : '';
  const mouth = kind === 'froh' ? `<path d="M${z(0.3)} ${z(0.62)} Q${z(0.5)} ${z(0.82)} ${z(0.7)} ${z(0.62)}" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`
    : kind === 'traurig' ? `<path d="M${z(0.32)} ${z(0.76)} Q${z(0.5)} ${z(0.6)} ${z(0.68)} ${z(0.76)}" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/><path d="M${z(0.3)} ${z(0.52)} q${z(0.02)} ${z(0.06)} 0 ${z(0.09)} q${z(-0.03)} ${z(-0.02)} 0 ${z(-0.09)}" fill="#7FB3D5"/>`
      : kind === 'wuetend' ? `<path d="M${z(0.32)} ${z(0.72)} L${z(0.68)} ${z(0.72)}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><path d="M${z(0.36)} ${z(0.72)} L${z(0.36)} ${z(0.68)} M${z(0.5)} ${z(0.72)} L${z(0.5)} ${z(0.68)} M${z(0.64)} ${z(0.72)} L${z(0.64)} ${z(0.68)}" stroke="${INK}" stroke-width="1.6"/>`
        : `<ellipse cx="${z(0.5)}" cy="${z(0.7)}" rx="${z(0.07)}" ry="${z(0.09)}" fill="none" stroke="${INK}" stroke-width="2.4"/>`;
  return `<svg width="${s}" height="${s}" viewBox="0 0 ${s} ${s}" data-c3-icon="gefuehl-${kind}" data-lc-feel="${kind}"><circle cx="${s / 2}" cy="${s / 2}" r="${s / 2 - 2}" fill="#FBF3E4" stroke="#B5651D" stroke-width="2.5"/>${brows}${eyes}${mouth}</svg>`;
}

/** a sun (for «how often»: one, two or three suns, no numerals) */
// drawn on a 22 grid, scaled to s inside the svg (the frame check measures in the svg's own units)
const sun = (s = 22) => `<svg width="${s}" height="${s}" viewBox="0 0 ${s} ${s}" data-c3-icon="sonne"><g transform="scale(${(s / 22).toFixed(4)})"><circle cx="11" cy="11" r="5" fill="#F4C430" stroke="${INK}" stroke-width="1.5"/>${[0, 45, 90, 135, 180, 225, 270, 315].map((d) => { const a = (d * Math.PI) / 180; return `<path d="M${(11 + 7 * Math.cos(a)).toFixed(1)} ${(11 + 7 * Math.sin(a)).toFixed(1)} L${(11 + 10 * Math.cos(a)).toFixed(1)} ${(11 + 10 * Math.sin(a)).toFixed(1)}" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/>`; }).join('')}</g></svg>`;

/** a sign or a note as it hangs in the world: kind board | hanger | note | invite; lines = its text */
function sign(kind, lines, w = 190) {
  const fsz = kind === 'note' ? 15 : 17;
  const body = lines.map((l, i) => `<div style="font-family:${kind === 'note' ? "'Nunito'" : "'Baloo 2',cursive"};font-weight:${kind === 'note' ? 700 : 700};font-size:${i === 0 ? fsz + 1 : fsz}px;line-height:${fsz + 4}px;color:${INK};white-space:nowrap">${esc(l)}</div>`).join('');
  const st = kind === 'note' ? `background:#FFFDF4;border:1.5px solid #C8BFAE;border-radius:2px;transform:rotate(-1.5deg);align-items:flex-start;padding:8px 12px;box-shadow:2px 2px 0 #E8DCC4`
    : kind === 'hanger' ? `background:#FFFFFF;border:3px solid ${INK};border-radius:14px 14px 8px 8px;padding:18px 10px 8px;position:relative`
      : kind === 'invite' ? `background:#FFF4EF;border:2.5px dashed #C0392B;border-radius:10px;padding:8px 10px`
        : `background:#FFFFFF;border:3px solid ${INK};border-radius:6px;padding:8px 10px`;
  const hole = kind === 'hanger' ? `<div style="position:absolute;top:5px;left:50%;margin-left:-8px;width:16px;height:10px;border:2.5px solid ${INK};border-radius:8px;box-sizing:border-box"></div>` : '';
  return `<div data-dk-box data-lc-sign="${esc(lines.join(' / '))}" style="width:${w}px;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;gap:2px;flex-shrink:0;${st}">${hole}${body}</div>`;
}

/** a paper chain of n rings (each ring one glued strip), all the same size, each ring hooked into the next: the ring
 *  is drawn as a band (ink outline, coloured strip), and the lower-right arc of every ring is drawn again over the next
 *  ring, so the rings go through each other. Stamped with n. (sw = the ring width; the step between rings is 0.7 sw) */
function ringGeom(n, sw, h) { const rx = sw / 2, ry = h / 2 - 1, step = Math.round(sw * 0.7); return { rx, ry, step, w: Math.round(2 * rx + (n - 1) * step + 10), H: Math.round(2 * ry + 9) }; }
function strips(n, sw = 44, h = 22, col = '#F4C430') {
  const g = ringGeom(n, sw, h), cy = g.H / 2, cx = (i) => 5 + g.rx + i * g.step;
  const band = (d, dash = '') => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="8.5"${dash}/><path d="${d}" fill="none" stroke="${col}" stroke-width="5"/>`;
  const ring = (i) => band(`M${(cx(i) - g.rx).toFixed(1)} ${cy} A${g.rx} ${g.ry} 0 1 1 ${(cx(i) + g.rx).toFixed(1)} ${cy} A${g.rx} ${g.ry} 0 1 1 ${(cx(i) - g.rx).toFixed(1)} ${cy}`);
  const hook = (i) => band(`M${(cx(i) + g.rx).toFixed(1)} ${cy} A${g.rx} ${g.ry} 0 0 1 ${cx(i).toFixed(1)} ${(cy + g.ry).toFixed(1)}`);
  return `<svg width="${g.w}" height="${g.H}" viewBox="0 0 ${g.w} ${g.H}" data-c3-icon="papierkette" data-lc-count="${n}">${Array.from({ length: n }, (_, i) => ring(i)).join('')}${Array.from({ length: n - 1 }, (_, i) => hook(i)).join('')}</svg>`;
}
/** a length to cover: n dashed empty ring places of the same size between two posts */
function stripGap(n, sw = 44, h = 22) {
  const g = ringGeom(n, sw, h), w = g.w + 20, cy = g.H / 2 + 3, cx = (i) => 15 + g.rx + i * g.step;
  return `<svg width="${w}" height="${g.H + 6}" viewBox="0 0 ${w} ${g.H + 6}" data-c3-icon="ketten-luecke" data-lc-count="${n}"><rect x="2" y="0" width="8" height="${g.H + 6}" fill="#8C5A2B"/><rect x="${w - 10}" y="0" width="8" height="${g.H + 6}" fill="#8C5A2B"/>${Array.from({ length: n }, (_, i) => `<ellipse cx="${cx(i).toFixed(1)}" cy="${cy}" rx="${g.rx}" ry="${g.ry}" fill="none" stroke="${INK}" stroke-width="2" stroke-dasharray="4 3"/>`).join('')}</svg>`;
}
/** a paper crown made of n strips standing side by side */
function crown(n, sw = 16) {
  const w = n * sw + 6, h = 46;
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" data-c3-icon="krone" data-lc-count="${n}">${Array.from({ length: n }, (_, i) => `<path d="M${3 + i * sw} ${h - 3} L${3 + i * sw} 14 L${3 + i * sw + sw / 2} 3 L${3 + (i + 1) * sw} 14 L${3 + (i + 1) * sw} ${h - 3} Z" fill="#F4C430" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`).join('')}</svg>`;
}
/** a dot card of n (1-10): up to five dots in a row, a second row below; no numerals */
function dots10(n, size = 64) {
  const cols = 5, r = size * 0.075, gap = size * 0.19, rows = n > 5 ? 2 : 1;
  const w = size + 18, h = rows === 2 ? size * 0.62 : size * 0.4;
  const pts = Array.from({ length: n }, (_, i) => [9 + r + 2 + (i % cols) * gap, (rows === 2 ? (i < 5 ? h * 0.3 : h * 0.72) : h / 2)]);
  return `<svg width="${w.toFixed(0)}" height="${h.toFixed(0)}" viewBox="0 0 ${w.toFixed(0)} ${h.toFixed(0)}" data-c3-icon="punktekarte" data-lc-dots="${n}"><rect x="1" y="1" width="${(w - 2).toFixed(0)}" height="${(h - 2).toFixed(0)}" rx="6" fill="#fff" stroke="${INK}" stroke-width="2"/>${pts.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="${INK}"/>`).join('')}</svg>`;
}
/** a balance with two pans; heavy = 'left' | 'right' (the lower pan) */
function balance(heavy, size = 150) {
  const tilt = heavy === 'left' ? 1 : -1, cx = size / 2, top = 22, half = size / 2 - 31; // the pans (28 wide each side) stay inside the frame
  const lx = cx - half, ly = top + 14 * tilt, rx = cx + half, ry = top - 14 * tilt;
  const pan = (x, y) => `<path d="M${x} ${y} L${x - 22} ${y + 30} M${x} ${y} L${x + 22} ${y + 30}" stroke="${INK}" stroke-width="1.6"/><path d="M${x - 28} ${y + 30} Q${x} ${y + 44} ${x + 28} ${y + 30} Z" fill="#E8DCC4" stroke="${INK}" stroke-width="2"/>`;
  return `<svg width="${size}" height="${top + 72}" viewBox="0 0 ${size} ${top + 72}" data-c3-icon="waage" data-lc-heavy="${heavy}"><path d="M${cx} ${top} L${cx} ${top + 66} M${cx - 20} ${top + 68} L${cx + 20} ${top + 68}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><path d="M${lx} ${ly} L${rx} ${ry}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><circle cx="${cx}" cy="${top}" r="4" fill="${INK}"/>${pan(lx, ly)}${pan(rx, ry)}</svg>`;
}
/** a cup full of flour (Becher Mehl): a blue cup with a handle, a white heap of flour piled high over the rim, flour
 *  dust on the heap and a little on the cup */
const flourCup = (s = 52) => `<svg width="${s}" height="${s}" viewBox="0 0 52 52" data-c3-icon="becher-mehl"><path d="M40 24 Q50 26 49 33 Q48 40 39 40" fill="none" stroke="${INK}" stroke-width="5"/><path d="M40 24 Q50 26 49 33 Q48 40 39 40" fill="none" stroke="#2E6DA4" stroke-width="2.4"/><path d="M9 22 L13 49 L39 49 L43 22 Z" fill="#2E6DA4" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/><path d="M13 30 L39 30" stroke="#7FB3D5" stroke-width="2.5"/><path d="M6 23 Q8 13 16 12 Q19 3 27 5 Q35 3 38 11 Q46 13 46 23 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/><circle cx="17" cy="17" r="1.3" fill="#C8BFAE"/><circle cx="25" cy="11" r="1.3" fill="#C8BFAE"/><circle cx="33" cy="16" r="1.3" fill="#C8BFAE"/><circle cx="40" cy="20" r="1.1" fill="#C8BFAE"/><path d="M15 25 Q17 28 19 25 M30 25 Q32 29 34 25" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="2"/></svg>`;
/** a ball seen from above, the same ball as the library's toys/ball (red, a yellow band, blue stars); col = the grey of
 *  a plan (then the band and the stars are a darker grey) */
function ballTop(s = 64, col = null) {
  const c = s / 2, r = s * 0.4, b = s * 0.09, xw = Math.sqrt(r * r - b * b);
  const band = `M${(c - xw).toFixed(1)} ${(c - b).toFixed(1)} L${(c + xw).toFixed(1)} ${(c - b).toFixed(1)} A${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${(c + xw).toFixed(1)} ${(c + b).toFixed(1)} L${(c - xw).toFixed(1)} ${(c + b).toFixed(1)} A${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${(c - xw).toFixed(1)} ${(c - b).toFixed(1)} Z`;
  const star = (x, y, k) => { const pts = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? k * 0.45 : k; pts.push(`${(x + q * Math.cos(a)).toFixed(1)},${(y + q * Math.sin(a)).toFixed(1)}`); } return `<polygon points="${pts.join(' ')}" fill="${col ? '#8A8276' : '#2E6DA4'}"/>`; };
  return `<svg width="${s}" height="${s}" viewBox="0 0 ${s} ${s}" data-c3-icon="ball-von-oben"><circle cx="${c}" cy="${c}" r="${r.toFixed(1)}" fill="${col || '#C0392B'}" stroke="${INK}" stroke-width="2.5"/><path d="${band}" fill="${col ? '#C8BFAE' : '#F4C430'}" stroke="${INK}" stroke-width="1.5"/>${star(c - r * 0.35, c - r * 0.55, s * 0.07)}${star(c + r * 0.3, c + r * 0.55, s * 0.07)}</svg>`;
}
/** «ja» and «nein» of a yes/no row: a green tick and a red cross, the word under it (never a face: a face reads as a feeling) */
const yesNoMark = (yes, s = 24) => `<div data-lc-yn="${yes ? 'ja' : 'nein'}" style="display:flex;flex-direction:column;align-items:center;gap:1px"><svg width="${s}" height="${s}" viewBox="0 0 30 30" data-c3-icon="${yes ? 'haken' : 'kreuz'}">${yes ? `<path d="M6 16 L12 23 L25 7" fill="none" stroke="#4E8A3C" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>` : `<path d="M7 7 L23 23 M23 7 L7 23" fill="none" stroke="#C0392B" stroke-width="4.5" stroke-linecap="round"/>`}</svg><span style="font-family:'Baloo 2',cursive;font-weight:700;font-size:15px;line-height:15px;color:${INK}">${yes ? 'ja' : 'nein'}</span></div>`;
/** a dashed empty place in a song card (the missing picture) */
const gapBox = (s = 64) => `<div data-dk-box data-lc-gapbox="1" style="width:${s}px;height:${s}px;box-sizing:border-box;border:2.5px dashed #8A8276;border-radius:10px;background:#FFFDF4;flex-shrink:0"></div>`;
/** one swing row of the Schulausgangsschrift kind (garlands), dotted to trace */
function swingRow(w = 300, h = 40) {
  const n = Math.floor((w - 10) / 26); let d = `M5 ${h - 8}`;
  for (let i = 0; i < n; i++) { const x = 5 + i * 26; d += ` Q${x + 6} ${h + 2} ${x + 13} ${h - 8} Q${x + 18} ${8} ${x + 26} ${h - 8}`; }
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" data-c3-icon="schwungreihe"><path d="M0 ${h - 7} L${w} ${h - 7}" stroke="#C8BFAE" stroke-width="1.5"/><path d="${d}" fill="none" stroke="#8A8276" stroke-width="2.2" stroke-dasharray="2 4" stroke-linecap="round"/></svg>`;
}
/** a room plan from above: things at grid places (topView of lit-de-c2-art in grey), a cross at one of them */
function roomPlan(things, crossAt, W = 360, H = 200, TOPV) {
  const cell = 64;
  const items = things.map((t) => `<div data-lc-plan-thing="${esc(t.k)}" style="position:absolute;left:${t.x}px;top:${t.y}px;width:${cell}px;height:${cell}px">${TOPV(t.k, cell, '#D9D2C5')}${t.k === crossAt ? `<svg width="${cell}" height="${cell}" viewBox="0 0 64 64" data-lc-cross="${esc(t.k)}" style="position:absolute;left:0;top:0"><path d="M20 20 L44 44 M44 20 L20 44" stroke="#C0392B" stroke-width="6" stroke-linecap="round"/></svg>` : ''}</div>`).join('');
  return `<div data-dk-box data-lc-plan="1" style="position:relative;width:${W}px;height:${H}px;box-sizing:border-box;border:4px solid ${INK};background:#FFFDF4;flex-shrink:0"><div style="position:absolute;left:${W / 2 - 30}px;top:-4px;width:60px;height:4px;background:#FFFDF4"></div>${items}</div>`;
}
/** a library plan: shelves with their sign (code and what stands there); one is marked «Du bist hier» */
function libraryPlan(shelves, w = 520) {
  const cw = Math.floor((w - 16 - (shelves.length - 1) * 8) / shelves.length);
  return `<div data-dk-box data-lc-library="1" style="width:${w}px;box-sizing:border-box;border:3px solid ${INK};border-radius:8px;background:#FFFDF4;padding:8px;display:flex;gap:8px;flex-shrink:0">${shelves.map((s) => `<div data-lc-shelf="${esc(s.code)}" style="width:${cw}px;display:flex;flex-direction:column;align-items:center;gap:3px"><div style="width:${cw - 4}px;height:12px;background:#8C5A2B;border-radius:3px"></div><div style="font-family:'Baloo 2',cursive;font-weight:700;font-size:16px;line-height:18px;color:${T.teal}">${esc(s.code)}</div><div style="font-family:'Nunito',sans-serif;font-weight:700;font-size:12px;line-height:14px;color:${INK};text-align:center;white-space:normal">${esc(s.label)}</div><div style="font-family:'Baloo 2',cursive;font-weight:700;font-size:20px;line-height:20px;color:${INK}">${esc(s.letter)}</div></div>`).join('')}</div>`;
}
/** columns of a reading passport: values (words per minute) per week, a scale every 10 */
function columns(values, labels, w = 300, h = 150, max = 100) {
  const bw = Math.floor((w - 40) / values.length) - 10;
  const y = (v) => h - 20 - ((h - 30) * v) / max;
  const grid = Array.from({ length: max / 10 + 1 }, (_, i) => `<path d="M30 ${y(i * 10).toFixed(1)} L${w} ${y(i * 10).toFixed(1)}" stroke="#E8DCC4" stroke-width="1"/>${i % 2 === 0 ? `<text x="24" y="${(y(i * 10) + 4).toFixed(1)}" text-anchor="end" font-family="Nunito" font-weight="700" font-size="11" fill="${INK}">${i * 10}</text>` : ''}`).join('');
  const bars = values.map((v, i) => `<rect x="${36 + i * (bw + 10)}" y="${y(v).toFixed(1)}" width="${bw}" height="${(h - 20 - y(v)).toFixed(1)}" fill="#7FB3D5" stroke="${INK}" stroke-width="1.5" data-lc-bar="${v}"/><text x="${36 + i * (bw + 10) + bw / 2}" y="${h - 5}" text-anchor="middle" font-family="Nunito" font-weight="700" font-size="12" fill="${INK}">${esc(labels[i])}</text>`).join('');
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" data-c3-icon="saeulen" data-lc-columns="${values.join(',')}">${grid}<path d="M30 ${h - 20} L${w} ${h - 20}" stroke="${INK}" stroke-width="2"/>${bars}</svg>`;
}

module.exports = { feelFace, sun, sign, strips, stripGap, crown, dots10, balance, flourCup, ballTop, yesNoMark, gapBox, swingRow, roomPlan, libraryPlan, columns };
