/** Drawings of the checks of scienze and of storia, geografia, educazione civica, classe seconda (it-units-world-2, 2027-01-01): the pictures of the pages themselves (kits it-world-2s and it-civica-13: library pictures and the
 *  drawings of those batches) and five small schemes of this lane (thermometer, moon, compass rose, line of time). A key is the key of the page; C~ takes it from civica-13, I~ from italia-13, none from world-2s.
 *  Everything is drawn when a card is made, so the file loads without the picture cache. */
'use strict';
const KITS = { C: () => require('./_it-civica-13-kit.js'), I: () => require('./_it-italia-13-kit.js'), W: () => require('./_it-world-2s-kit.js'), '': () => require('./_it-world-2s-kit.js') };
const split = (k) => { const m = /^([CIW])~(.+)$/.exec(k); return m ? [KITS[m[1]](), m[2]] : [KITS[''](), k]; };
const box = (w, h, inner) => `<div style="width:${w}px;height:${h}px;display:flex;align-items:center;justify-content:center;line-height:0">${inner}</div>`;
/** the name of an answer is its caption, never a word drawn inside the picture: LATTE on the carton, OLIO, MIELE, z z are left out; a picture that needs its writing (STOP, calendar, thermometer) goes in as an image */
const DROP = /^(?:LATTE|OLIO|MIELE|z|WC)$/;
const quiet = (h) => h.replace(/<svg[^]*?<\/svg>/g, (v) => { v = v.replace(/<text\b[^>]*>([^<]*)<\/text>/g, (t, w) => (DROP.test(w.trim()) ? '' : t)); if (!/<text\b/.test(v)) return v; const w = /\swidth="([\d.]+)"/.exec(v.slice(0, v.indexOf('>'))), g = /\sheight="([\d.]+)"/.exec(v.slice(0, v.indexOf('>'))); if (!w || !g) return v; v = v.replace(/<text\b[^>]*>/g, (t) => t.replace(/font-family="[^"]*"/, '').replace('<text', '<text font-family="Arial, Helvetica, sans-serif"').replace(/font-size="([\d.]+)"/, (m, n) => 'font-size="' + (+n * 0.86).toFixed(2) + '"'));
  const x = (/\sxmlns=/.test(v.slice(0, v.indexOf('>'))) ? v : v.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"')); return `<img alt="" width="${w[1]}" height="${g[1]}" style="display:block" src="data:image/svg+xml;base64,${Buffer.from(x, 'utf8').toString('base64')}">`; });
const draw = (key, h) => { const [K, k] = split(key), f = K.fig(k), P = K.S || K; return { scene: P.isScene ? P.isScene(f) : !!(f.sc || f.osc), html: (x) => quiet((P.fig || K.fig)(f, x)) }; };
/** a thing in a square; a scene 4 : 3 as wide as the square allows */
const cosa = (key, px) => { const d = draw(key); return box(px, px, d.html(d.scene ? Math.round(px * 0.75) : px)); };
/** the same size for scenes and things in one row */
const mista = (key, w) => { const h = Math.round(w * 0.75); return box(w, h, draw(key).html(h)); };
const svg = (w, h, vb, inner) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${vb[0]} ${vb[1]}" data-lcs-prim="ns-art">${inner}</svg>`;
const B2 = () => require('./_it-world-2s-disegni.js').BIG, INK = '#33302B';
const T1 = (x, y, t, n, a = 'middle') => `<text x="${x}" y="${y}" font-size="${n}" text-anchor="${a}" font-weight="700" fill="${INK}">${t}</text>`;
/** one thermometer of the page: 0 to 40 degrees, a mark every two degrees */
const termometro = (g, px = 108) => { const inner = B2().termometri([g]).replace(/<rect width="440"[^>]*>/, '').replace(/ data-w2-gradi="\d+"/, '').replace(/<(text|path)[^>]*>(?:A<\/text>)/, ''); return quiet(svg(Math.round(px * 94 / 222), px, [0, 0], inner).replace('viewBox="0 0 0 0"', 'viewBox="198 0 94 222"')); };
/** the moon as we see it from Italy: first quarter lit on the right, last quarter on the left; the dark part stays visible */
const luna = (f, px = 72) => svg(px, px, [100, 100], `<rect width="100" height="100" rx="10" fill="#1F2A44"/><circle cx="50" cy="50" r="34" fill="${f === 'la luna piena' ? '#F6E9B8' : '#4A5672'}"/>` + (f === 'il primo quarto' ? '<path d="M50 16 A34 34 0 0 1 50 84z" fill="#F6E9B8"/>' : f === 'l’ultimo quarto' ? '<path d="M50 16 A34 34 0 0 0 50 84z" fill="#F6E9B8"/>' : ''));
/** a compass rose: the orange point is the north and carries its N, one other point carries the question mark */
const PT = { su: [0, -1], destra: [1, 0], 'giù': [0, 1], sinistra: [-1, 0] }, ORA = ['su', 'destra', 'giù', 'sinistra'];
const rosaDir = (nord, dove) => ['nord', 'est', 'sud', 'ovest'][(ORA.indexOf(dove) - ORA.indexOf(nord) + 4) % 4];
const rosa = (nord, dove, px = 150) => quiet(svg(px, px, [150, 150], ORA.map((d, i) => `<path d="M75 30 L87 75 L75 82 L63 75z" transform="rotate(${i * 90} 75 75)" fill="${d === nord ? '#F08A24' : '#CFE0EA'}" stroke="${INK}" stroke-width="1.6"/>`).join('') + `<circle cx="75" cy="75" r="6" fill="${INK}"/>` + [[nord, 'N'], [dove, '?']].map(([d, t]) => T1(75 + 60 * PT[d][0], 82 + 60 * PT[d][1], t, 21)).join('')));
/** a line of time from 1950 to 2020, a mark every ten years, with a red ball for each birth */
const linea = (l, w = 300) => { const x = (a) => 18 + (a - 1950) * (w - 36) / 70; return quiet(svg(w, 74, [w, 74], `<path d="M8 44 H${w - 4} M${w - 11} 38 L${w - 4} 44 L${w - 11} 50" stroke="${INK}" stroke-width="2" fill="none"/>` + Array.from({ length: 8 }, (_, i) => 1950 + 10 * i).map((a) => `<path d="M${x(a).toFixed(1)} 38 V50" stroke="${INK}" stroke-width="1.8"/>` + T1(x(a).toFixed(1), 64, a, 11)).join('') + l.map(([a, n]) => `<circle cx="${x(a).toFixed(1)}" cy="44" r="6" fill="#D9482B" stroke="${INK}" stroke-width="1.3"/>` + T1(Math.min(w - 16, Math.max(16, x(a))).toFixed(1), 28, n, 15)).join(''))); };
module.exports = { cosa, mista, termometro, luna, rosa, rosaDir, linea, draw };
