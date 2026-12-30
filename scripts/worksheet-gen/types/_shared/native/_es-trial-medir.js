/** _es-trial-medir.js: the five Mexican pages on measuring, primer grado (batch es-trial): K-164, G1-675, G1-676, K-165, G1-911. Kit: _es-trial-kit.js;
 *  words: data/math/es-trial-medir.js. Every length and weight a page prints stands in the attributes too, so that the gate works the answers out again. */
'use strict';
const K = require('./_es-trial-kit.js');
const B = require('../../../data/math/es-trial-medir.js');
const { T, W, part, lab, card, cols, col, row, text, box, choice, pics, draw, svg, tx, look, pic, spots, deal, ri, pick, mix, seat, until, many, note, page, up, A, SW, fact, walk, colm } = K;
const E2 = new Proxy({}, { get: (_, k) => require('../e2-math-art.js')[k] });
const SV = new Proxy({}, { get: (_, k) => require('../e2-math-sv-art.js')[k] });
const PP = new Proxy({}, { get: (_, k) => require('../dk-social-k-art.js')[k] });
const INK = T.ink, MM = 96 / 25.4, YEL = '#F4C542', f1 = (x) => (Math.round(x * 10) / 10).toString();
const PAGES = {};
const src = (p) => A.src(Array.isArray(p) ? p.join('/') : p);
const cp = () => (page().v - 1) % 5;
const w800 = (s, fs = 18, st = '') => { page().printed.push(s); return `<span data-ez-box style="font-weight:800;font-size:${fs}px;line-height:${fs + 7}px;${st}">${K.esc(K.tie(s))}</span>`; };
const QC = '<span style="flex:1"></span>', bare = (s) => s.replace(/^(el|la) /, '');
const rects = (x, y, w, h, f, o = {}) => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${o.r === undefined ? 2 : o.r}" fill="${f}" stroke="${o.c || INK}" stroke-width="${o.w || 1.8}"/>`;

/* ------------------------------------------------------------------ K-164 */
/** a way of exactly L px in n equal steps that ends e px further right; wave = the steps go up and down, stairs = right and up in turn */
const camino = (L, n, e, w, h) => {
  const s = L / n, dx = e / n, dy = Math.sqrt(Math.max(0, s * s - dx * dx)), x0 = 14, pts = [[x0, 0]];
  for (let i = 0; i < n; i++) { const [x, y] = pts[pts.length - 1]; pts.push([x + dx, n === 1 ? -dy : i % 2 ? y + dy : y - dy]); }
  const lo = Math.min(...pts.map((p) => p[1])), hi = Math.max(...pts.map((p) => p[1])), off = (h - (hi - lo)) / 2 - lo;
  return `<path d="M${pts.map(([x, y]) => `${f1(x)} ${f1(y + off)}`).join(' L')}" fill="none" stroke="${INK}" stroke-width="9" stroke-linejoin="round" stroke-linecap="butt"/><path d="M${pts.map(([x, y]) => `${f1(x)} ${f1(y + off)}`).join(' L')}" fill="none" stroke="${YEL}" stroke-width="5.4" stroke-linejoin="round" stroke-linecap="butt"/>`;
};
/** three walkers with their ways above and their stretched ribbons below, all starting at the same line */
const caminata = (who, L, F) => {
  const w = 632, cw = w / 3; let b = '';
  who.forEach((x, i) => { const [n, e] = F[i]; b += `<g transform="translate(${f1(i * cw + 48)} 0)" data-ez-way="${L[i]}">${camino(L[i], n, L[i] * e, cw - 52, 88)}</g>` + `<image href="${src(x[0])}" x="${f1(i * cw + 4)}" y="22" width="44" height="44"/>`; });
  b += `<path d="M46 98 V186" stroke="${T.inkSoft}" stroke-width="1.4" stroke-dasharray="4 4"/>`;
  who.forEach((x, i) => { const y = 102 + i * 28; b += `<image href="${src(x[0])}" x="12" y="${y}" width="26" height="26"/><g data-ez-ribbon="${L[i]}">${rects(46, y + 7, L[i], 12, YEL, { r: 1 })}</g>`; });
  return svg(w, 188, b);
};
/** a piece of furniture seen from the front, w x h, standing on the floor */
const MUEBLE = {
  librero: (w, h) => rects(0, 0, w, h, '#C98F55') + [0, 1].map((k) => rects(5, 5 + k * (h / 2 - 1), w - 10, h / 2 - 8, '#F3E3C8', { w: 1.2 }) + Array.from({ length: Math.floor((w - 18) / 9) - k * 2 }, (_, i) => rects(8 + i * 9, 5 + k * (h / 2 - 1) + h / 2 - 8 - 20 - ((i * 7 + k * 3) % 5), 8, 20 + ((i * 7 + k * 3) % 5), ['#D9737A', '#6D9DC5', '#7DB36B', '#8E6CC5'][(i + k) % 4], { w: 1, r: 1 })).join('')).join(''),
  mesa: (w, h) => rects(0, h * 0.3, w, 9, '#C98F55') + [8, w - 15].map((x) => rects(x, h * 0.3 + 9, 7, h * 0.7 - 9, '#C98F55')).join(''),
  banca: (w, h) => [0.2, 0.36].map((y) => rects(0, h * y, w, 7, '#D8A35C')).join('') + rects(0, h * 0.62, w, 7, '#D8A35C') + [10, w - 17].map((x) => rects(x, h * 0.2, 7, h * 0.8, '#A9743F')).join(''),
  caja: (w, h) => rects(0, h * 0.35, w, h * 0.65, '#D9B07A') + rects(w / 2 - 7, h * 0.35, 14, h * 0.3, '#F0DDB8', { w: 1.2 }),
  ropero: (w, h) => rects(0, 0, w, h, '#B07B4A') + rects(5, 6, w / 2 - 7, h - 12, '#C98F55', { w: 1.3 }) + rects(w / 2 + 2, 6, w / 2 - 7, h - 12, '#C98F55', { w: 1.3 }) + [w / 2 - 8, w / 2 + 8].map((x) => `<circle cx="${f1(x)}" cy="${f1(h / 2)}" r="2.6" fill="${INK}"/>`).join(''),
  cama: (w, h) => rects(0, h * 0.12, 9, h * 0.88, '#8C6A46') + rects(w - 9, h * 0.38, 9, h * 0.62, '#8C6A46') + rects(9, h * 0.5, w - 18, h * 0.3, '#8FB4DC') + rects(12, h * 0.36, 28, h * 0.16, '#FFFFFF', { r: 5 }),
};
const FLOOR = (w, y) => `<path d="M0 ${y} H${w}" stroke="${INK}" stroke-width="2.4"/>`;
const mueble = (k, w0) => svg(190, 92, `<g data-ez-wide="${w0}"><g transform="translate(8 26)">${MUEBLE[k](w0, 62)}</g>${rects(8, 4, w0, 11, YEL, { r: 1 })}</g>` + FLOOR(190, 89));
const hueco = (gap, w0) => { const w = 250, x0 = 34; return svg(w, 92, rects(-6, 22, x0 + 6, 67, '#CFC8BC', { r: 0 }) + rects(x0 + gap, 22, w - x0 - gap + 6, 67, '#CFC8BC', { r: 0 }) + `<g data-ez-gap="${gap}" data-ez-in="${w0}">${rects(x0, 4, w0, 11, YEL, { r: 1 })}</g>` + `<path d="M${x0} 1 V22 M${x0 + gap} 1 V22" stroke="${INK}" stroke-width="1.4" stroke-dasharray="3 3"/>` + FLOOR(w, 89)); };
/** a line of mm at an angle, thick enough to lay a strip along it */
const linea = (mm, ang, w, h) => { const L = mm * MM; return svg(w, h, `<g transform="translate(${w / 2} ${h / 2}) rotate(${-ang})">${rects(-L / 2, -4, L, 8, '#6D9DC5', { r: 0 })}</g>`, { attr: ` data-ez-mm="${mm}"` }); };
/** a table with a ribbon laid on it: right, begun too late, slack, too long */
const PUESTO = {
  bien: ['de orilla a orilla', () => rects(20, 30, 160, 9, YEL, { r: 1 })], tarde: ['no empieza en la orilla', () => rects(58, 30, 122, 9, YEL, { r: 1 })],
  flojo: ['está flojo', () => { const d = 'M20 35 q13 -26 27 0 t27 0 t26 0 t27 0 t27 0 t26 0'; return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="9"/><path d="${d}" fill="none" stroke="${YEL}" stroke-width="5.4"/>`; }], corto: ['no llega a la otra orilla', () => rects(20, 30, 118, 9, YEL, { r: 1 })],
};
const puesto = (k) => svg(200, 86, PUESTO[k][1]() + rects(20, 40, 160, 10, '#C98F55') + [30, 163].map((x) => rects(x, 50, 7, 32, '#C98F55')).join('') + FLOOR(200, 83), { attr: ` data-ez-laid-how="${k}"` });
PAGES['K-164'] = {
  mode: 'liston', title: 'Comparar longitudes: el listón mensajero',
  how: {
    1: 'Antes de la hoja, pon un cordón sobre un camino con curvas dibujado en el piso, márcalo y estíralo: así se ve cuánto mide el camino. En la hoja, los tres listones estirados empiezan en la misma línea punteada; por eso basta con ver cuál llega más lejos. El camino que ocupa más lugar no siempre es el más largo.',
    2: 'En la primera parte el listón amarillo tiene el ancho del mueble. A la derecha, el mismo listón está puesto en el hueco: si pasa sobre la pared, el mueble no cabe. En la segunda parte cada niña o niño toma una tira de papel, marca con lápiz dónde termina A y lleva la tira a B.',
    3: 'Todas las marcas del listón se hicieron desde el mismo extremo: la marca más cercana al inicio es la de la medida más corta. En la segunda parte no hay dibujo: lean juntos las dos oraciones y, si hace falta, dibujen tres rayas. En la última, el listón debe estar estirado y cubrir la mesa de una orilla a la otra.',
  },
  need: { 1: 'Lápiz y un cordón o listón para probar en el piso.', 2: 'Lápiz y una tira de papel de unos 20 cm para cada quien.', 3: 'Lápiz. Para comprobar: un listón largo y un plumón.' },
  know: { 1: 'Un listón guarda una longitud: sirve para comparar cosas que no se pueden poner juntas. Todavía no hacen falta números ni centímetros.', 2: 'Las líneas inclinadas engañan a la vista. Por eso se comprueba con la tira.', 3: 'Los tamaños de la primera parte son de ejemplo. En su salón el orden puede ser otro: compruébenlo con un listón.' },
  talk: { 1: '¿Por qué un camino con muchas vueltas puede ser largo aunque quede en poco espacio?', 2: '¿Qué otra cosa de la casa conviene medir antes de moverla?', 3: '¿Qué pasa si el listón queda flojo?' },
  fn(lv) {
    if (lv === 1) {
      const kinds = [['mas', 'menos'], ['menos', 'igual'], ['igual', 'mas'], ['mas', 'igual'], ['menos', 'mas']][cp()], who = deal(B.CAMINAN, 6, 'quien'), at = [spots(2, 3, 'a'), spots(2, 3, 'b')][0];
      const H = { mas: '¿Quién caminó más? Encierra.', menos: '¿Quién caminó menos? Encierra.', igual: '¿Quiénes caminaron lo mismo? Encierra dos.' };
      return { html: [text('Cada camino se midió con un listón. Luego los listones se estiraron.', { fs: 17 })].concat(kinds.map((k, j) => part(H[k], () => {
        const w = who.slice(j * 3, j * 3 + 3), base = ri(150, 165), d = [26, 30, 34], L = k === 'igual' ? null : [base - pick(d), base, base + pick(d)];
        let R, len; if (k === 'igual') { const e = ri(150, 175), o = e + pick([-32, 28]); len = [e, e, e]; len[at[j]] = o; R = w.filter((_, i) => i !== at[j]).map((x) => x[1]); }
        else { const t = k === 'mas' ? 2 : 0, rest = mix([0, 1, 2].filter((x) => x !== t)); len = [0, 1, 2].map((i) => (i === at[j] ? L[t] : L[rest.pop()])); R = w[at[j]][1]; }
        // the longest way takes little room, the shortest one runs straight: the eye alone is not enough
        const srt = [0, 1, 2].sort((a, b) => len[a] - len[b]), F = []; const st = mix([2, 3, 4, 5, 6, 8]); srt.forEach((i, q) => { F[i] = [st[q], Math.min([0.9, 0.7, 0.52][q], 138 / len[i])]; }); if (srt.every((i, q) => !q || len[i] > len[srt[q - 1]]) && page().v % 2) F[srt[0]] = [1, Math.min(0.96, 142 / len[srt[0]])];
        return card(`<div style="display:flex;flex-direction:column;align-items:center;gap:8px;width:100%">${caminata(w, len, F)}${choice(w.map((x) => x[1]), R, { gap: 26, fact: { t: 'camino', k } })}</div>`, { h: 262 });
      }))) };
    }
    if (lv === 2) {
      const M = deal(B.MUEBLES, 3, 'muebles', false), kd = [[1, 0, -1], [-1, 1, 0], [0, 1, 1], [1, -1, 1], [-1, 0, -1]][cp()], O = ['sí, y sobra lugar', 'sí, queda justo', 'no cabe'];
      const P2 = [['A', 'iguales'], ['B', 'A'], ['iguales', 'B'], ['A', 'B'], ['B', 'iguales']][cp()], N = many(2, (i) => { const a = ri(45, 56), d = ri(7, 10); return P2[i] === 'iguales' ? [a, a] : P2[i] === 'A' ? [a, a - d] : [a - d, a]; }, (x) => 'm' + Math.max(...x));
      const AN = mix([[24, -12], [-16, 26], [20, 4], [-26, 14]]);
      return { html: [
        part('El listón mide lo mismo que el mueble. ¿Cabe en el hueco?', () => M.map(([k, w, a, b], i) => { const l = lab(i), w0 = ri(a, b), gap = w0 + (kd[i] > 0 ? ri(24, 36) : kd[i] < 0 ? -ri(20, 30) : 0); page().printed.push(w); return card(`${l}${mueble(k, w0)}${hueco(gap, w0)}${QC}${choice(O, O[1 - kd[i]], { stack: 1, fs: 15, key: `${w}: ${O[1 - kd[i]]}`, fact: { t: 'cabe' } })}`, { h: 104, st: 'padding-top:3px;padding-bottom:3px' }); })),
        part('Mide A con una tira de papel. Lleva la tira a B. ¿Cuál es más larga?', () => N.map(([a, b], i) => { const l = lab(i); return card(`${l}${[a, b].map((n, j) => `<b style="font-size:19px;line-height:24px">${'AB'[j]}</b>${linea(n, AN[i][j], 226, 116)}`).join('')}${QC}${choice(['A', 'B', 'iguales'], P2[i], { stack: 1, fs: 16, key: `${P2[i]} (A ${a} mm, B ${b} mm)`, fact: { t: 'tira' } })}`, { h: 124, st: 'padding:2px 10px;gap:6px' }); })),
      ] };
    }
    const M = until((k) => { const x = deal(B.MARCAS, 3, 'marcas' + (k || '')), c = x.map((q) => q[3]); return [0, 1, 2].every((i) => [0, 1, 2].every((j) => i === j || Math.abs(c[i] - c[j]) >= 25)) ? x : null; }, 'marcas'), so = M.map((x) => x[3]).sort((a, b) => a - b), Q = deal(B.TERNAS, 2, 'ternas'), as = [[2, 0], [0, 2], [2, 0], [0, 2], [2, 2]][cp()], first = [[0, 1], [1, 1], [0, 0], [1, 0], [0, 1]][cp()];
    const wr = deal(['tarde', 'flojo', 'corto'], 2, 'puesto', false), at = spots(1, 3, 'puesto')[0], LX = 2.45, ab = 'ABC';
    return { html: [
      part('Cada letra marca una medida. Pon 1 a la más corta, luego 2 y 3.', () => { note(so.map((c, i) => `${i + 1} ${M.find((x) => x[3] === c)[1]}`).join(', ')); return look(svg(650, 58, rects(12, 24, 626, 20, YEL, { r: 1 }) + tx(14, 16, 'inicio', 14, { a: 'start', b: 700 }) + M.map((x, i) => `<path d="M${f1(12 + x[3] * LX)} 20 V48" stroke="${INK}" stroke-width="3"/>` + tx(f1(12 + x[3] * LX), 16, ab[i], 17)).join(''), { attr: ` data-ez-marks="${M.map((x) => x[3]).join()}"` }), 70) + cols(M.map((x, i) => { page().printed.push(`${ab[i]}: ${x[1]}, ${x[2]}`); return card(`<b style="font-size:19px;line-height:24px">${ab[i]}</b>${pic(x[0], 52)}<div style="flex:1"><div class="ez-t" data-ez-box style="font-size:17px;line-height:21px">${up(x[1])}</div><div style="font-weight:600;font-size:15px;line-height:19px">${x[2]}</div></div>${box(String(so.indexOf(x[3]) + 1), { w: 42, h: 42, round: 1, fact: { t: 'marca', i } })}`, { h: 74, st: 'padding:6px 8px;gap:7px' }); }), 3); }),
      part('No hay dibujo. Lee, piensa y encierra el nombre.', () => Q.map(([th, a, b, c], i) => { const l = lab(i), S = first[i] ? [`El ${th} de ${b} es más largo que el de ${a}.`, `El de ${c} es más largo que el de ${b}.`] : [`El ${th} de ${c} es más largo que el de ${b}.`, `El de ${b} es más largo que el de ${a}.`], r = [a, , c][as[i]], ord = mix([a, b, c]); return card(`${l}${text(`${S.join(' ')} ¿Quién tiene el ${th} más ${as[i] ? 'largo' : 'corto'}?`, { w: 412, fs: 17 })}${QC}${choice(ord, r, { stack: 1, fs: 16, fact: { t: 'tres' } })}`, { h: 118 }); })),
      part('¿En qué dibujo se midió bien la mesa? Enciérralo.', () => pics(seat('bien', wr, at).map((k) => ({ w: PUESTO[k][0], right: k === 'bien', html: puesto(k) })), { h: 100, key: `el dibujo ${at + 1}: el listón va de orilla a orilla`, fact: { t: 'puesto' } })),
    ] };
  },
};

/* ------------------------------------------------------------------ G1-675 */
/** the shared foot reaches above its box (it was made for a taller row): here it is fitted inside w x h */
const unitArt = (u, w, h) => { if (u !== 'pie') return E2.unitArt({ cuarta: 'span', paso: 'step' }[u], src, w, h); const w2 = Math.min(w * 0.84, h - 4) / 0.84; return `<span style="display:inline-block;width:${w}px;height:${h}px;line-height:0;text-align:center">${E2.unitArt('foot', src, w2, h)}</span>`; };
/** a thing n units long with the hands (thumb at little finger) or the feet (heel at toe) laid along its edge */
const puestas = (k, n, wide) => {
  const [, c, legs, u] = B.LARGO[k], hand = u === 'cuarta', P = hand ? { p: 'body parts/hand', a: 0.14, b: 0.86, h: 0.98 } : { p: 'body parts/foot', a: 0.05, b: 0.985, h: 0.98 };
  const st = Math.min(wide / n, hand ? 46 : 52), s = st / (P.b - P.a), w = st * n, X = 22, y = s * P.h + 4;
  let b = Array.from({ length: n }, (_, i) => A.im(P.p, X + i * st - P.a * s, 2, s)).join('');
  b += `<rect x="${X}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${legs ? 12 : 16}" rx="2.5" fill="${c}" stroke="${INK}" stroke-width="2"/>`;
  if (legs) for (const x of [X + 10, X + w - 10]) b += `<rect x="${(x - 3.5).toFixed(1)}" y="${(y + 12).toFixed(1)}" width="7" height="20" fill="${c}" stroke="${INK}" stroke-width="1.8"/>`;
  return svg(w + 2 * X, y + (legs ? 35 : 19), b, { attr: ` data-ez-laid="${n}" data-ez-unit="${u}"` });
};
const th = (s, w) => `<span style="width:${w}px;font-weight:800;font-size:16px;line-height:19px;text-align:center">${s}</span>`;
/** the table of guesses: rows of [unit, drawing, name, side, how many about]; pickUnit = the child rings the unit; diff = one column more */
const tabla = (R, o = {}) => {
  const cw = o.diff ? 82 : 100, heads = ['Creo que mide', 'Medí'].concat(o.diff ? ['Diferencia'] : []); page().printed.push(...heads); note(o.pickUnit ? 'los números de cada quien: dependen de su mano, de su pie y de su paso' : `los números de cada quien: dependen de su mano, de su pie y de su paso. Más o menos: ${R.map(([u, , name, side, n]) => `${name}, ${side}: ${n} ${B.UNIDAD[u][1]}`).join('; ')}`);
  const h = o.h || 78;
  return `<div style="display:flex;align-items:flex-end;padding:0 14px;gap:10px"><span style="flex:1"></span>${heads.map((x) => th(x, cw)).join('')}</div>` + R.map(([u, d, name, side]) => {
    page().printed.push(`${name}: ${side}`);
    const left = `${E2.thingArt(d, 92, 62)}<div style="width:${o.diff ? 132 : 150}px"><div class="ez-t" data-ez-box>${K.esc(up(name))}</div><div style="font-weight:600;font-size:16px;line-height:20px">de ${side}</div></div>`;
    const unit = !o.pickUnit ? (page().printed.push(B.UNIDAD[u][1]), colm([unitArt(u, 74, 50), `<span style="font-weight:700;font-size:16px;line-height:19px">${B.UNIDAD[u][1]}</span>`], 1, 'width:92px')) : `<div data-ez-own="1" style="display:flex;gap:4px;width:138px;justify-content:center;line-height:0">${['cuarta', 'pie', 'paso'].map((x) => unitArt(x, 44, 32)).join('')}</div>`;
    return card(left + QC + unit + QC + heads.map(() => `<span style="width:${cw}px;display:flex;justify-content:center">${box(null, { w: 66, h: 46 })}</span>`).join(''), { h, st: 'padding-top:4px;padding-bottom:4px' });
  }).join('');
};
const LEYENDA = () => { const L = Object.entries(B.UNIDAD); L.forEach(([, x]) => page().printed.push(`${x[0]}: ${x[2]}`)); return look(L.map(([u, x]) => row([unitArt(u, 84, 62), col([`<span style="font-weight:800;font-size:18px;line-height:22px">${x[0]}</span>`, `<span style="font-weight:600;font-size:14px;line-height:17px;width:88px">${x[2]}</span>`], 1)], 8)).join(''), 84, { gap: 22 }); };
/** what this copy measures: level 1 one thing for each unit, levels 2 and 3 other mixtures */
const cosas = (us, salt) => { const n = {}; us.forEach((u) => { n[u] = (n[u] || 0) + 1; }); const L = {}; for (const u of Object.keys(n)) L[u] = deal(B.SALON[u], n[u], salt + u); return us.map((u) => [u, ...L[u].pop()]); };
PAGES['G1-675'] = {
  mode: 'cuartas-pies-pasos', title: 'Medir con cuartas, pies y pasos',
  how: {
    1: 'Muestra al grupo la cuarta, el pie y el paso. En la primera parte se cuentan las manos o los pies del dibujo. En la segunda cada quien piensa un número y lo escribe en “Creo que mide”; después mide de verdad y lo escribe en “Medí”. Las cuartas y los pies se ponen uno tras otro, sin dejar huecos.',
    2: 'Primero se escoge: algo corto se mide bien con cuartas; algo muy largo, con pasos. Después se mide en parejas: uno mide y el otro cuenta. En la última parte se razona: quien tiene la mano más grande necesita menos cuartas.',
    3: 'Para cada cosa la niña o el niño encierra la unidad que prefiere, escribe el número que cree y el que midió. Para el salón y el pasillo aconseja pasos: con cuartas los números pasan mucho de 20. La diferencia es el número mayor menos el menor: si creo que mide 7 y mido 9, la diferencia es 2. La última parte se resuelve pensando, sin medir.',
  },
  need: { 1: 'Lápiz y espacio para caminar. Si en el salón falta alguna de las cosas, escoge otra.', 2: 'Lápiz, una compañera o un compañero y espacio para caminar. Si en el salón falta alguna de las cosas, escoge otra.', 3: 'Lápiz y espacio para caminar. Si en el salón falta alguna de las cosas, escoge otra.' },
  know: 'El número que se piensa antes de medir se llama estimación. Una estimación no está mal: sirve para acercarse, y la próxima vez queda más cerca.',
  talk: { 1: '¿Por qué medimos el salón con pasos y la mesa con cuartas?', 2: 'La mesa es la misma: ¿por qué pueden salir números diferentes?', 3: '¿Qué podemos hacer para que a todos nos salga el mismo número?' },
  fn(lv) {
    if (lv === 1) {
      const ks = [['mesa', 'tapete'], ['escritorio', 'tabla'], ['repisa', 'tapete'], ['tabla', 'mesa'], ['tapete', 'escritorio']][cp()], N = ks.map((k, i) => { const [, , , , a, b] = B.LARGO[k], L = K.makeRng(`ez|puestas|${k}`).shuffle(Array.from({ length: b - a + 1 }, (_, x) => a + x)); return L[(page().v + i) % L.length]; });
      if (N[0] === N[1]) N[1] += N[1] < B.LARGO[ks[1]][5] ? 1 : -1;
      const R = cosas(mix(['cuarta', 'pie', 'paso']), 'uno');
      return { html: [LEYENDA(),
        part('Cuenta y escribe el número.', () => ks.map((k, i) => { const l = lab(i), [, , , u, , , q] = B.LARGO[k]; note(`${N[i]} ${B.UNIDAD[u][1]}`); return card(`${l}<div style="width:326px;display:flex;justify-content:center;line-height:0">${puestas(k, N[i], 290)}</div>${text(q, { w: 156 })}${QC}${box(String(N[i]), { w: 54, h: 44, fact: { t: 'laid', k } })}`, { h: 96, st: 'padding-top:4px;padding-bottom:4px' }); })),
        part('¿Cuánto crees que mide? Escribe el número. Luego mide.', () => tabla(R)),
      ] };
    }
    if (lv === 2) {
      const half = deal([[1, 1, 0, 0], [0, 1, 1, 0], [1, 0, 0, 0], [0, 0, 1, 1], [1, 1, 0, 1]], 1, 'conviene', false)[0], c = deal(B.CONVIENE.filter((x) => x[2] === 'cuartas'), half.filter((x) => !x).length, 'cortas'), l = deal(B.CONVIENE.filter((x) => x[2] === 'pasos'), half.filter(Boolean).length, 'largas'), Q = half.map((x) => (x ? l : c).pop());
      const R = cosas([['cuarta', 'pie', 'paso'], ['paso', 'cuarta', 'cuarta'], ['pie', 'paso', 'cuarta'], ['cuarta', 'paso', 'pie'], ['paso', 'pie', 'cuarta']][cp()], 'dos'), [a, k, n, b, m, q, r] = B.MANOS[cp()];
      return { html: [
        part('¿Con qué conviene medirlo? Piensa en las cosas de verdad y encierra.', () => cols(Q.map(([p, w, r0], i) => card(`${lab(i)}${/^e2:/.test(p) ? E2.thingArt(p.slice(3), 66, 54) : pic(p, 58)}<div style="flex:1;display:flex;flex-direction:column;gap:6px">${text(up(w))}${choice(['cuartas', 'pasos'], r0, { fs: 17, gap: 8, fact: { t: 'conviene' } })}</div>`, { h: 84 })), 2)),
        part('¿Cuánto crees que mide? Escribe el número. Luego mide.', () => tabla(R, { h: 74 })),
        part('Piensa y encierra el nombre.', () => card(`${text(`${a} mide ${k} y cuenta ${n} cuartas. ${b} mide ${/^la /.test(k) ? 'la misma' : 'el mismo'} ${bare(k)} y cuenta ${m} cuartas. ¿Quién tiene la mano ${q}?`, { w: 420 })}${QC}${choice([a, b], r, { gap: 6, fact: { t: 'manos', q } })}`, { h: 74 })),
      ] };
    }
    const R = cosas([['cuarta', 'paso', 'pie'], ['pie', 'cuarta', 'paso'], ['cuarta', 'cuarta', 'paso'], ['paso', 'pie', 'cuarta'], ['cuarta', 'paso', 'paso']][cp()], 'tres'), G = B.RAZONA, v = cp(), S = [G.numero[v], G.cuenta[(v + 2) % 5], G.adulto[(v + 1) % 5]];
    return { html: [
      part('Encierra con qué vas a medir. Piensa un número. Luego mide.', () => tabla(R, { diff: 1, pickUnit: 1, h: 92 })),
      part('Piensa y contesta.', () => [[0, 1, 2], [1, 2, 0], [2, 0, 1], [0, 2, 1], [2, 1, 0]][v].map((j, i) => {
        const l = lab(i), [s, o, k, f] = S[j];
        if (!o) { note(`${f.calc} = ${k} ${f.u}`); return card(`${l}${text(s, { w: 440 })}${QC}${box(String(k), { w: 58, h: 44, fact: { t: 'cuenta', ...f } })}${w800(f.u, 17)}`, { h: 92 }); }
        const w = o.find((x) => x !== k), a = [[0, 1, 1, 0, 1], [], [1, 0, 1, 1, 0]][j][v];
        return card(`${l}${text(s, { w: 390 })}${QC}${choice(seat(k, [w], a), k, { stack: 1, fs: 17, fact: { t: j === 0 ? 'numero' : 'adulto', ...f } })}`, { h: 92 });
      })),
    ] };
  },
};

/* ------------------------------------------------------------------ G1-676 */
const PZ = B.PZ;
/** one frijol, cubo or clip that fills exactly its length */
const pieza = (u, x, y, i) => (u === 'cubo' ? SV.unitShape('kloss', x, y, 56, i) : u === 'clip' ? SV.unitShape('gem', x, y + 3, 84, i) : `<g><ellipse cx="${x + 14}" cy="${y + 8}" rx="13.2" ry="7.6" fill="#5B3A34" stroke="${INK}" stroke-width="1.6"/><ellipse cx="${x + 14}" cy="${y + 11.6}" rx="4" ry="2" fill="#F1E6DA"/></g>`);
const ALTO = { frijol: 17, cubo: 25, clip: 20 };
const cosa = (k, x, y, L, h) => (k === 'popote' ? rects(x, y + 6, L, 13, '#F3F7FA', { r: 3 }) + Array.from({ length: Math.floor(L / 28) }, (_, i) => `<path d="M${x + 8 + i * 28} ${y + 7} l8 11" stroke="#D9534F" stroke-width="5"/>`).join('') : k === 'liston' ? rects(x, y + 5, L, 15, '#8E6CC5', { r: 1 }) : k === 'palito' ? rects(x, y + 7, L, 11, '#C98F4C', { r: 5 }) : SV.thingFlat(k, x, y, L, h));
/** a thing L px long and the rows of units under it, with guides at both ends */
const medida = (k, L, rows, w = 520) => { let y = 32, b = [8, 8 + L].map((x) => `<path d="M${x} 1 V${32 + rows.reduce((a, u) => a + ALTO[u] + 6, 0)}" stroke="${T.inkSoft}" stroke-width="1.2" stroke-dasharray="3 3"/>`).join('') + `<g data-ez-thing="${L}">${cosa(k, 8, 2, L, 24)}</g>`; for (const u of rows) { const n = L / PZ[u][2]; b += `<g data-ez-row="${u}">${Array.from({ length: n }, (_, i) => pieza(u, 8 + i * PZ[u][2], y, i)).join('')}</g>`; y += ALTO[u] + 6; } return svg(w, y, b); };
const cuenta = (n, u, o = {}) => row([box(String(n), { w: 50, h: 38, fact: { t: 'cuenta-u', u, ...o } }), w800(PZ[u][n === 1 ? 0 : 1], 17)], 6);
/** which things this copy measures and how long they are: pairs of units, every length once */
const mide = (ps, salt, max = 504) => until((q) => { const C = deal(B.COSAS, ps.length, salt + (q || '')), used = new Set(), out = []; for (let i = 0; i < ps.length; i++) { const st = ps[i].includes('clip') ? (ps[i].includes('cubo') ? 168 : 84) : 56, [, , a, b] = C[i], L = []; for (let x = st; x <= Math.min(b, max); x += st) if (x >= a && !used.has(x)) L.push(x); if (!L.length) return null; const x = pick(L); used.add(x); out.push([C[i][0], C[i][1], x]); } return out; }, 'cosas');
PAGES['G1-676'] = {
  mode: 'dos-unidades', title: 'Medir con clips y frijoles: ¿qué número sale?',
  how: {
    1: 'Antes de la hoja, midan un mismo lápiz con clips y luego con frijoles. En la hoja, cada cosa ya está medida dos veces: se cuentan las dos filas y se escriben los dos números. Al final se encierra de cuáles se usaron más.',
    2: 'Se cuentan las dos filas de cada cosa. Antes de la segunda parte pregunta: “¿Creció el lápiz?”. El largo es el mismo; lo que cambia es el tamaño de la pieza con que se mide.',
    3: 'Arriba se ve que un clip mide lo mismo que tres frijoles y un cubo, lo mismo que dos. Con eso se encuentra el otro número sin contar: se puede dibujar o sumar 3 + 3 + 3. En la segunda parte, los números solos no bastan: hay que saber con qué se midió. En la tercera el número es igual, así que decide el tamaño de la pieza.',
  },
  need: { 1: 'Lápiz. Para probar: 5 clips iguales y unos 15 frijoles para cada equipo.', 2: 'Lápiz. Para probar: clips iguales, frijoles y cubos.', 3: 'Lápiz. Para comprobar: clips y frijoles.' },
  know: { 1: 'Las piezas van en fila, sin huecos y sin encimarse, de una punta a la otra. Los frijoles se cuentan y se guardan en su bolsa: no van a la boca, la nariz ni los oídos.', 2: 'Cada fila tiene piezas del mismo tamaño. Si las piezas fueran desiguales, el número no serviría. Los frijoles no van a la boca, la nariz ni los oídos.', 3: 'Los clips y los frijoles de verdad tienen otros tamaños: en su salón, un clip puede medir dos o tres frijoles. En esta hoja son siempre tres, y un cubo mide siempre dos.' },
  talk: { 1: '¿De cuáles se usaron más para medir cada cosa? ¿Pasó siempre lo mismo?', 2: 'Si mides con algo todavía más corto, ¿el número sube o baja?', 3: '¿Cómo le dirías a alguien por teléfono cuánto mide tu lápiz?' },
  fn(lv) {
    if (lv === 1) {
      const ps = [['clip', 'frijol'], ['cubo', 'frijol'], ['clip', 'cubo']], O = [[0, 1, 2], [2, 0, 1], [1, 2, 0], [0, 2, 1], [1, 0, 2]][cp()].map((i) => ps[i]), top = [[0, 1, 0], [1, 0, 1], [0, 0, 1], [1, 1, 0], [0, 1, 1]][cp()], M = mide(O, 'uno');
      return { html: [part('Cuenta y escribe cuántos. Luego encierra de cuáles se usaron más.', () => M.map(([k, w, L], i) => {
        const l = lab(i), R = top[i] ? O[i].slice().reverse() : O[i]; page().printed.push(w); const n = R.map((u) => L / PZ[u][2]); note(`${w}: ${R.map((u, j) => `${n[j]} ${PZ[u][1]}`).join(' y ')}`);
        return card(`${l}<div style="flex:1;display:flex;flex-direction:column;gap:9px"><div style="display:flex;align-items:flex-start;gap:6px"><div class="ez-t" data-ez-box style="width:88px;font-size:17px">${up(w)}</div>${medida(k, L, R)}</div><div style="display:flex;align-items:center;gap:24px;padding-left:4px">${R.map((u, j) => cuenta(n[j], u)).join('')}${QC}${choice(R.map((u) => PZ[u][1]), PZ[R[n[0] > n[1] ? 0 : 1]][1], { fs: 17, key: `más ${PZ[R[n[0] > n[1] ? 0 : 1]][1]}`, fact: { t: 'mas-de' } })}</div></div>`, { h: 206 });
      }))] };
    }
    if (lv === 2) {
      const [q, r, x, y] = B.PORQUE[cp()], u2 = [...q.matchAll(/frijoles|clips|cubos/g)].map((m) => ({ frijoles: 'frijol', clips: 'clip', cubos: 'cubo' }[m[0]])), rest = [['clip', 'frijol'], ['cubo', 'frijol'], ['clip', 'cubo']].filter((p) => !(p.includes(u2[0]) && p.includes(u2[1])));
      const O = mix([u2, ...rest]), M = mide(O, 'dos'), at = spots(1, 3, 'porque')[0];
      return { html: [
        part('Cada cosa se midió dos veces. Escribe los dos números.', () => M.map(([k, w, L], i) => { const l = lab(i), R = O[i], n = R.map((u) => L / PZ[u][2]); page().printed.push(w); note(`${w}: ${R.map((u, j) => `${n[j]} ${PZ[u][1]}`).join(' y ')}`); return card(`${l}<div style="flex:1;display:flex;flex-direction:column;gap:7px"><div style="display:flex;align-items:flex-start;gap:6px"><div class="ez-t" data-ez-box style="width:88px;font-size:17px">${up(w)}</div>${medida(k, L, R)}</div><div style="display:flex;align-items:center;gap:40px;padding-left:94px">${R.map((u, j) => cuenta(n[j], u)).join('')}</div></div>`, { h: 144, st: 'padding-top:5px;padding-bottom:5px' }); })),
        part('Mides una misma cosa dos veces. Encierra la razón.', () => card(`${text(q, { w: 270 })}${QC}${choice(seat(r, mix([x, y]), at), r, { stack: 1, fs: 16, fact: { t: 'porque' } })}`, { h: 122 })),
      ] };
    }
    const v = cp(), kinds = [['clip', 'frijol'], ['frijol', 'clip']], n1 = [[4, 3], [2, 5], [5, 2], [3, 4], [6, 2]][v], C = deal(B.COSAS.filter((x) => x[3] >= 504 || x[3] === 420), 2, 'tres'), ord = v % 2 ? [1, 0] : [0, 1], [a, na, b, nb, w1] = B.SIN_UNIDAD[v], [c, uc, d, ud, n, w2] = B.MISMO_NUMERO[v];
    const fits = (L) => { const x = deal(B.COSAS, 8, 'tres').filter((q) => L >= Math.min(q[2], 168) && L <= q[3]); return x; }, used = new Set();
    void C;
    return { html: [
      look([['clip', 3], ['cubo', 2]].map(([u, n]) => row([svg(PZ[u][2] + 16, 52, pieza(u, 8, u === 'cubo' ? 1 : 4, 0) + Array.from({ length: n }, (_, i) => pieza('frijol', 8 + i * 28, 32, i)).join(''), { attr: ` data-ez-same="${u}:${n}"` }), text(`1 ${u} mide lo mismo que ${n} frijoles.`, { w: 178, fs: 17 })], 8)).join(''), 68, { gap: 30 }),
      part('Solo hay una fila. Escribe los dos números.', () => ord.map((q, i) => { const l = lab(i), [u, z] = kinds[q], L = n1[q] * 84, [k, w] = fits(L).find((x) => !used.has(x[0])); used.add(k); const nu = L / PZ[u][2], nz = L / PZ[z][2]; page().printed.push(w); note(`${w}: ${nu} ${PZ[u][1]} y ${nz} ${PZ[z][1]}`); return card(`${l}<div style="flex:1;display:flex;flex-direction:column;gap:7px"><div style="display:flex;align-items:flex-start;gap:6px"><div class="ez-t" data-ez-box style="width:88px;font-size:17px">${up(w)}</div>${medida(k, L, [u])}</div><div style="display:flex;align-items:center;gap:40px;padding-left:94px">${cuenta(nu, u)}${cuenta(nz, z, { hidden: 1 })}</div></div>`, { h: 118 }); })),
      part('¿Se puede saber? Encierra.', () => card(`${text(`${a} dice: “Mi ${w1} mide ${na}”. ${b} dice: “El mío mide ${nb}”. ¿Quién tiene el ${w1} más largo?`, { w: 430 })}${QC}${choice(seat('no se puede saber', [a, b], spots(1, 3, 'dato')[0]), 'no se puede saber', { stack: 1, fs: 16, key: `no se puede saber: no dicen con qué midieron`, fact: { t: 'sin-unidad' } })}`, { h: 116 })),
      part('El número es igual. ¿Y el largo? Encierra.', () => { const r = PZ[uc][2] > PZ[ud][2] ? c : d; return card(`${text(`${c} mide su ${w2} y cuenta ${n} ${PZ[uc][1]}. ${d} mide el suyo y cuenta ${n} ${PZ[ud][1]}. ¿Quién tiene el ${w2} más largo?`, { w: 430 })}${QC}${choice([c, d], r, { stack: 1, fs: 16, key: `${r}: el ${PZ[uc][2] > PZ[ud][2] ? uc : ud} es más largo que el ${PZ[uc][2] > PZ[ud][2] ? ud : uc}`, fact: { t: 'mismo-numero' } })}`, { h: 96 }); }),
    ] };
  },
};

/* ------------------------------------------------------------------ K-165 */
const PS = B.PESOS, uno = (k) => ({ k, n: 1 });
const SINK = { 'fruits/apple': 0.02, 'classroom/book': 0.24, 'vegetables/potato': 0.18, 'vegetables/pumpkin': 0.07, 'classroom/pencil': 0.05, 'vegetables/carrot': 0.05, 'kitchen tools/pot': 0.14 };
const LOOK = [{ skin: 's4', hair: 'curly', hairColor: 'black', top: 'yellow' }, { skin: 's2', hair: 'pony', hairColor: 'brown', top: 'purple' }, { skin: 's6', hair: 'puffs', hairColor: 'black', top: 'orange' }, { skin: 's3', hair: 'short', hairColor: 'dark', top: 'blue' }, { skin: 's2', hair: 'bun', hairColor: 'dark', top: 'pink' }, { skin: 's5', hair: 'short', hairColor: 'black', top: 'sky' }];
/** three boxes told apart by their pattern, not only by colour; big = twice as wide */
const CAJA = { puntos: '#E58B7B', rayas: '#8FB4E3', lisa: '#F1D9A4' };
const caja = (k, x, y, s) => { let b = rects(x, y, s, s * 0.8, CAJA[k], { w: 1.2, r: 1 }); if (k === 'puntos') b += [[0.25, 0.25], [0.75, 0.25], [0.5, 0.42], [0.25, 0.6], [0.75, 0.6]].map(([a, c]) => `<circle cx="${f1(x + a * s)}" cy="${f1(y + c * s)}" r="${f1(s * 0.06)}" fill="#FFFFFF" stroke="${INK}" stroke-width="0.6"/>`).join(''); if (k === 'rayas') b += [0.2, 0.4, 0.6, 0.8].map((a) => `<path d="M${f1(x + a * s)} ${f1(y)} V${f1(y + s * 0.8)}" stroke="#2F5D96" stroke-width="${f1(s * 0.06)}"/>`).join(''); return b; };
/** a child with a thing on each hand; tilt −1 the left hand (as we see it) goes down, 0 level, 1 the right one */
const carga = (who, l, r, tilt, w = 210) => {
  const y = (sd) => (tilt === 0 ? 3 : tilt === sd ? 14 : -7), arm = (sd) => { const h = y(sd); return [sd * 11, h / 2 + 3, sd * 24, h]; };
  const p = PP.person({ age: 'child', x: 0, y: 0, s: 1, ...LOOK[who % 6], bottomColor: 'denim', la: arm(-1), ra: arm(1) });
  const put = (t, sd) => { const [hx, hy] = p.hand(sd < 0 ? 'l' : 'r'), x = hx + sd * 3; if (t.caja) return caja(t.caja, x - t.s / 2, hy - 2.5 - t.s * 0.8, t.s); const pc = PS[t.k][0], s = 27; return A.im(pc, x - s / 2, hy - 2.5 - s * (1 - (SINK[pc] || 0.03)), s); };
  return svg(108, 72, `<g transform="translate(54 87)">${p.svg}${put(l, -1)}${put(r, 1)}</g>`, { px: w, attr: ` data-ez-carga="${l.caja ? 'caja:' + l.caja : l.k}|${r.caja ? 'caja:' + r.caja : r.k}|${tilt}"` });
};
const fuerte = (a, b) => PS[a][4] >= 4 * PS[b][4];
PAGES['K-165'] = {
  mode: 'cargar', title: '¿Cuál pesa más? Comparar con las manos',
  how: {
    1: 'Primero todos cargan cosas de verdad, una en cada mano, con los brazos estirados hacia los lados y los ojos cerrados: el brazo que carga más se cansa y baja. En la hoja se mira qué brazo bajó. Si los dos brazos están a la misma altura, las cosas pesan igual.',
    2: 'En la primera parte hay cosas grandes que pesan poco y cosas chicas que pesan mucho: se piensa en la cosa de verdad, no en el dibujo. En la segunda, las cajas están cerradas; el tamaño no dice nada y solo los brazos avisan cuál pesa más.',
    3: 'Las tres cajas son del mismo tamaño. La caja que aparece en los dos dibujos ayuda a encontrar el orden. Lee las oraciones en voz alta y pide un ejemplo antes de encerrar sí o no. Al final cada quien dibuja lo que se le ocurra y lo explica.',
  },
  need: { 1: 'Lápiz y colores. Para cargar: cosas del salón que no se rompan ni tengan punta.', 2: 'Lápiz. Para probar: un globo inflado, una esponja, un libro y una caja chica con piedras.', 3: 'Lápiz y colores. Para probar: tres cajas iguales y cerradas con diferente peso.' },
  know: { 1: 'Los brazos avisan cuando la diferencia es grande. Si dudan, cambien las cosas de mano y prueben otra vez. En el programa esta magnitud se llama masa; con el grupo basta decir peso.', 2: 'El globo y la pelota de playa están llenos de aire: por eso son grandes y pesan poco. Si algún alumno es alérgico al látex, usa solo la pelota. En el programa esta magnitud se llama masa; con el grupo basta decir peso.', 3: 'Decimos “pesado” y “ligero”. Para estar seguros cuando la diferencia es chica se usa una balanza. En el programa esta magnitud se llama masa; con el grupo basta decir peso.' },
  talk: { 1: '¿Qué cosa del salón parecía ligera y resultó pesada?', 2: '¿Por qué una caja grande puede pesar poco?', 3: '¿Cómo sabes cuál pesa más si las cajas están cerradas?' },
  fn(lv) {
    const ks = Object.keys(PS).filter((k) => !/calabaza|calcetín|dado|mandarina/.test(k)), nm = (k) => PS[k][2];
    if (lv === 1) {
      const kind = [[-1, 1, 0, 1], [0, -1, 1, -1], [1, 0, -1, 0], [1, -1, -1, 0], [-1, 0, 1, 1]][cp()], eq = deal(B.PARES.filter((x) => !x.includes('dado') && !x.includes('mandarina')), kind.filter((x) => !x).length, 'pares');
      let e = 0; const Q = until(() => { e = 0; const out = [], n = new Set(eq.flat()); for (const k of kind) { if (!k) { out.push(eq[e++]); continue; } const a = pick(ks), b = pick(ks); if (n.has(a) || n.has(b) || a === b || !fuerte(a, b) || (nm(a) + nm(b)).length > 19) return null; n.add(a); n.add(b); out.push(k < 0 ? [a, b] : [b, a]); } return out; }, 'carga'), who = mix([0, 1, 2, 3, 4, 5]);
      return { html: [
        part('Mira los brazos. Encierra lo que pesa más.', () => cols(Q.map(([a, b], i) => { const l = lab(i), k = kind[i], O = [nm(a), nm(b), 'pesan igual']; return card(`<div style="display:flex;flex-direction:column;align-items:center;gap:6px;width:100%"><div style="display:flex;width:100%">${l}<div style="flex:1;display:flex;justify-content:center;padding-right:24px">${carga(who[i], uno(a), uno(b), k, 206)}</div></div>${choice(O, O[k < 0 ? 0 : k > 0 ? 1 : 2], { fs: 15, gap: 5, fact: { t: 'brazos' } })}</div>`, { h: 216, st: 'padding:6px 5px' }); }), 2)),
        part('Carga dos cosas del salón. Dibújalas.', () => { note('las cosas que cargó cada quien; comprueben cargándolas otra vez'); return cols(['pesa más', 'pesa menos'].map((s) => col([w800(s, 17), draw(332, 104)], 4)), 2); }),
      ] };
    }
    if (lv === 2) {
      const L = mix(Object.values(B.GRANDE)), H = mix(Object.values(B.CHICA)), N = deal(B.NORMAL, 2, 'normal', false), tr = [[1, 0, 1, 1], [0, 1, 1, 0], [1, 1, 0, 1], [1, 0, 0, 1], [1, 1, 1, 0]][cp()], at = spots(4, 2, 'dos'), Q = tr.map((t) => (t ? [H.pop(), L.pop()] : N.pop()));   // [heavy, light]
      const kd = [['chica', 'igual'], ['grande', 'chica'], ['igual', 'chica'], ['chica', 'grande'], ['igual', 'grande']][cp()], sd = spots(2, 2, 'caja'), who = mix([0, 1, 2, 3, 4, 5]);
      return { html: [
        part('Piensa en las cosas de verdad. Encierra lo que pesa más.', () => cols(Q.map(([h, l], i) => { const lb = lab(i), O = seat({ x: h, r: true }, [{ x: l, r: false }], at[i]); O.forEach((o) => page().printed.push(o.x[1])); return card(`${lb}${pics(O.map((o) => ({ w: o.x[1], right: o.r, html: colm([`<div style="height:112px;display:flex;align-items:center">${pic(o.x[0], o.x[2])}</div>`, `<span style="font-weight:700;font-size:${o.x[1].length > 15 ? 14 : 15}px;line-height:19px;white-space:nowrap">${o.x[1]}</span>`], 2) })), { h: 148, w: 134, gap: 8, fact: { t: 'de-verdad' } })}`, { h: 166, st: 'padding:6px 8px;gap:4px' }); }), 2)),
        part('Las cajas están cerradas. Mira los brazos. ¿Cuál pesa más?', () => cols(kd.map((k, i) => { const l = lab(i), big = { caja: 'lisa', s: 32 }, sm = { caja: 'rayas', s: 17 }, a = sd[i] ? [big, sm] : [sm, big], down = k === 'igual' ? 0 : (k === 'grande') === (sd[i] === 1) ? -1 : 1, O = ['la grande', 'la chica', 'pesan igual']; return card(`<div style="display:flex;flex-direction:column;align-items:center;gap:7px;width:100%"><div style="display:flex;width:100%">${l}<div style="flex:1;display:flex;justify-content:center;padding-right:24px">${carga(who[i], a[0], a[1], down, 214)}</div></div>${choice(O, O[['grande', 'chica', 'igual'].indexOf(k)], { fs: 15, gap: 4, fact: { t: 'cajas' } })}</div>`, { h: 216, st: 'padding:6px 5px' }); }), 2)),
      ] };
    }
    const v = cp(), o = [['rayas', 'puntos', 'lisa'], ['lisa', 'rayas', 'puntos'], ['puntos', 'lisa', 'rayas'], ['rayas', 'lisa', 'puntos'], ['puntos', 'rayas', 'lisa']][v], pr = v % 2 ? [[o[1], o[0]], [o[2], o[1]]] : [[o[2], o[1]], [o[1], o[0]]], fl = [[0, 1], [1, 1], [1, 0], [0, 0], [0, 1]][v], show = mix(o), who = mix([0, 1, 2, 3, 4, 5]), C = (k) => ({ caja: k, s: 25 }), nom = { puntos: 'la de puntos', rayas: 'la de rayas', lisa: 'la lisa' };
    const pat = [[1, 0, 0], [0, 1, 1], [0, 1, 0], [1, 0, 1], [1, 1, 0]][v], [t, fa] = until((q) => { const t = deal(B.DICHO.filter((x) => x[1]), pat.filter(Boolean).length, 'si' + (q || ''), false), f = deal(B.DICHO.filter((x) => !x[1]), 3 - pat.filter(Boolean).length, 'no' + (q || ''), false), all = [...t, ...f].map((x) => x[0]).join(' '); return (all.match(/mismo tamaño/g) || []).length < 2 && (all.match(/El brazo/g) || []).length < 2 && (all.match(/grande/g) || []).length < 2 ? [t, f] : null; }, 'dicho'), S = pat.map((x) => (x ? t : fa).pop());
    return { html: [
      part('Mira los dos dibujos. Escribe 1 en la caja más ligera, luego 2 y 3.', () => { note(o.map((k, i) => `${i + 1} ${nom[k]}`).join(', ')); return card(`<div style="display:flex;flex-direction:column;align-items:center;gap:10px;width:100%"><div style="display:flex;gap:60px">${pr.map(([h, q], i) => (fl[i] ? carga(who[i], C(h), C(q), -1, 190) : carga(who[i], C(q), C(h), 1, 190))).join('')}</div><div${fact({ t: 'orden-cajas', o: show })} style="display:flex;gap:22px">${show.map((k) => `<span style="display:flex;align-items:center;gap:7px">${svg(40, 33, caja(k, 1, 1, 38))}${w800(nom[k], 17, 'white-space:nowrap')}${box(String(o.indexOf(k) + 1), { w: 42, h: 42, round: 1 })}</span>`).join('')}</div></div>`, { h: 196 }); }),
      part('¿Es cierto? Encierra sí o no.', () => S.map(([s, r], i) => card(`${lab(i)}${text(s, { w: 462 })}${QC}${choice(['sí', 'no'], r ? 'sí' : 'no', { fs: 18, gap: 10, minW: 58, fact: { t: 'dicho' } })}`, { h: 50, st: 'padding-top:4px;padding-bottom:4px' }))),
      part('Dibuja una cosa en cada cuadro.', () => { note('por ejemplo: una piedra y un globo; que cada quien explique'); return cols(['chica y pesada', 'grande y ligera'].map((s) => col([w800(s, 17), draw(332, 92)], 4)), 2); }),
    ] };
  },
};

/* ------------------------------------------------------------------ G1-911 */
/** the balance with two pans; a side = { cubes: n } | { k: name, n: 1 | 2 }; tilt −1 left goes down, 0 level, 1 right goes down */
const balanza = (l, r, tilt, w = 216, h = 92) => {
  const { path, line, circ, rect, im, svg: svgA, C } = A, cx = w / 2, py = h * 0.62, arm = w * 0.29, dy = tilt * h * 0.1; let b = path(`M${f1(cx - 40)} ${f1(h - 3)} H${f1(cx + 40)} L${f1(cx + 11)} ${f1(py + 22)} H${f1(cx - 11)} Z`, '#D8A35C', '#8E5F31', 2.2);
  const pan = (x, y, s) => { let q = path(`M${f1(x - w * 0.19)} ${f1(y)} H${f1(x + w * 0.19)} Q${f1(x + w * 0.13)} ${f1(y + 14)} ${f1(x)} ${f1(y + 14)} Q${f1(x - w * 0.13)} ${f1(y + 14)} ${f1(x - w * 0.19)} ${f1(y)} Z`, '#CFE0EC', '#4F6F87', 2.2) + line(x, y + 14, x, y + 21, { c: '#4F6F87', w: 4 });
    if (s.k) { const p = PS[s.k][0], S = s.n === 2 ? Math.min(h * 0.4, w * 0.19) : h * 0.46, sk = SINK[p] || 0.03; for (let i = 0; i < s.n; i++) q = im(p, x - (s.n * S) / 2 + i * S, y - S * (1 - sk) + 1, S) + q; }
    else { const c = Math.min(15, w * 0.075), per = 4; for (let i = 0; i < s.cubes; i++) { const k = i % per, rr = Math.floor(i / per), m = Math.min(per, s.cubes - rr * per); q = rect(x - (m * c) / 2 + k * c, y - (rr + 1) * c, c, c, { f: [C.yel, C.red, C.blue, C.grn][(i + rr) % 4], w: 1.4, r: 2 }) + q; } }
    return q; };
  b += line(cx - arm, py + 21 - dy, cx + arm, py + 21 + dy, { c: '#4F6F87', w: 6 }) + circ(cx, py + 21, 6.5, { f: '#F2C14E', c: '#8E5F31', w: 2 }) + pan(cx - arm, py - dy, l) + pan(cx + arm, py + dy, r);
  const id = (s) => (s.k ? `${s.n}:${s.k}` : `k:${s.cubes}`); return svgA(w, h, b, `data-ez-bal="${id(l)}|${id(r)}|${tilt}"`);
};
PAGES['G1-911'] = {
  mode: 'balanza', title: 'La balanza: pesa más, pesa menos, pesa igual',
  how: {
    1: 'Primero carguen dos cosas de verdad, una en cada mano, y digan cuál pesa más. Luego compruébenlo en una balanza: baja el plato de lo que pesa más. Si los platos quedan a la misma altura, las dos cosas pesan igual. En la hoja se encierran las palabras que completan la oración.',
    2: 'Dos balanzas hablan de tres cosas. La que aparece en las dos ayuda a encontrar el orden. Se escribe 1 junto a la más ligera, 2 junto a la de en medio y 3 junto a la más pesada.',
    3: 'Miren juntos las dos balanzas y digan en voz alta qué cuentan. Luego cada quien decide si la oración es cierta: sí o no. Abajo se cuentan los cubos y se escribe cuántos faltan a la derecha para que los platos queden parejos. Todos los cubos pesan igual.',
  },
  need: { 1: 'Una balanza de dos platos, o un gancho de ropa con dos bolsas iguales, y varias cosas para pesar.', 2: 'Una balanza de dos platos, o un gancho de ropa con dos bolsas iguales, y tres cosas para pesar.', 3: 'Una balanza de dos platos, o un gancho de ropa con dos bolsas iguales, y cubos iguales.' },
  know: { 1: 'Una cosa chica puede pesar más que una grande: cuenta la balanza, no el tamaño del dibujo. En el programa esta magnitud se llama masa; con el grupo basta decir peso.', 2: 'Son las balanzas de esta hoja. En el salón, dos cosas parecidas pueden tener otro peso. En el programa esta magnitud se llama masa; con el grupo basta decir peso.', 3: 'En esta hoja dos cosas chicas pesan lo mismo que una grande: así lo muestran estas balanzas. En el salón, prueben y vean. En el programa esta magnitud se llama masa; con el grupo basta decir peso.' },
  talk: { 1: '¿Encuentras una cosa chica que pese más que una grande?', 2: '¿Hace falta pesar juntas la más ligera y la más pesada? ¿Por qué?', 3: '¿Qué pasa si quitas un cubo de cada plato?' },
  fn(lv) {
    const ks = Object.keys(PS);
    if (lv === 1) {
      const kind = [[1, 0, 2, 0, 1, 1], [0, 2, 1, 0, 2, 1], [2, 1, 0, 1, 0, 0], [0, 1, 1, 2, 0, 2], [1, 2, 0, 0, 1, 2]][cp()], eq = deal(B.PARES, kind.filter((x) => x === 2).length, 'pares');   // 0 the left one is heavier, 1 lighter, 2 the same
      let e = 0; const pa = kind.map((k) => (k === 2 ? eq[e++] : null)), used = {}; eq.flat().forEach((x) => { used[x] = (used[x] || 0) + 1; });
      const Q = until(() => { const n = { ...used }, out = []; for (let i = 0; i < 6; i++) { if (pa[i]) { out.push([...pa[i], 2]); continue; } const L = ks.filter((x) => (n[x] || 0) < 2), a = pick(L), b = pick(L); if (a === b || !(kind[i] ? fuerte(b, a) : fuerte(a, b))) return null; n[a] = (n[a] || 0) + 1; n[b] = (n[b] || 0) + 1; if (n[a] > 2 || n[b] > 2) return null; out.push([a, b, kind[i]]); } return new Set(out.map((x) => x[0])).size === 6 && new Set(out.map((x) => x.slice(0, 2).sort().join())).size === 6 ? out : null; }, 'balanzas'), at = spots(6, 2);
      return { html: [part('Mira la balanza. Encierra las palabras correctas.', () => cols(Q.map(([a, b, k], i) => { const l = lab(i), all = ['más', 'menos', 'igual'].map((x) => `pesa ${x} que ${PS[b][2]}`), r = all[k], w = k === 2 ? all[(page().v + i) % 2] : (page().v + i) % 3 === 0 ? all[2] : all[1 - k]; page().printed.push(up(PS[a][2])); return card(`<div style="display:flex;flex-direction:column;gap:6px;width:100%;align-items:center"><div style="display:flex;width:100%">${l}<div style="flex:1;display:flex;justify-content:center;line-height:0">${balanza(uno(a), uno(b), [-1, 1, 0][k])}</div></div><div style="font-weight:800;font-size:18px;line-height:22px">${up(PS[a][2])}…</div>${choice(seat(r, [w], at[i]), r, { stack: 1, fs: 17, key: `${PS[a][2]} ${r}`, fact: { t: 'peso' } })}</div>`, { h: 212 }); }), 2))] };
    }
    if (lv === 2) {
      const TR = until(() => { const L = many(3, () => { const t = mix(ks).slice(0, 3).sort((a, b) => PS[a][4] - PS[b][4]); return fuerte(t[1], t[0]) && PS[t[2]][4] >= 2.4 * PS[t[1]][4] ? t : null; }, (t) => [t[2], 'm' + t[1], 'l' + t[0]]), n = {}; L.flat().forEach((x) => { n[x] = (n[x] || 0) + 1; }); return Math.max(...Object.values(n)) < 2 ? L : null; }, 'ternas'), ord = [[1, 0, 2], [2, 0, 1], [0, 2, 1], [1, 2, 0], [2, 1, 0]];
      return { html: [part('Escribe 1 junto a la cosa más ligera, luego 2 y 3.', () => TR.map((t, i) => { const l = lab(i), f = [(page().v + i) % 2, (page().v + i * 2 + 1) % 3 > 0 ? 1 : 0], pr = (page().v + i) % 2 ? [[t[2], t[1]], [t[1], t[0]]] : [[t[1], t[0]], [t[2], t[1]]], O = ord[(cp() + i * 2) % 5].map((j) => t[j]); note(`1 ${PS[t[0]][1]}, 2 ${PS[t[1]][1]}, 3 ${PS[t[2]][1]}`); return card(`${l}<div style="display:flex;flex-direction:column;gap:8px;align-items:center;flex:1"><div style="display:flex;gap:26px;line-height:0">${pr.map(([h, q], j) => (f[j] ? balanza(uno(h), uno(q), -1, 250, 112) : balanza(uno(q), uno(h), 1, 250, 112))).join('')}</div><div${fact({ t: 'terna', o: O })} style="display:flex;gap:20px">${O.map((x) => `<span style="display:flex;align-items:center;gap:6px">${pic(PS[x][0], 46)}${w800(PS[x][1], 16)}${box(String(t.indexOf(x) + 1), { w: 44, h: 44, round: 1 })}</span>`).join('')}</div></div>`, { h: 206 }); }))] };
    }
    const [s, g, h] = B.DOBLE[cp()], S = PS[s], G = PS[g], H = PS[h];
    const V = [[`${up(H[6])} pesa más que ${S[6]}.`], [`${up(S[6])} pesa menos que ${G[6]}.`], [`Dos ${G[5]} pesan igual que cuatro ${S[5]}.`], [`Tres ${S[5]} pesan más que ${G[6]}.`], [`${up(G[6])} pesa más que ${S[6]}.`]];
    const Fa = [[`Dos ${S[5]} pesan más que ${G[6]}.`], [`${up(S[6])} pesa igual que ${G[6]}.`], [`${up(G[6])} pesa más que ${H[6]}.`], [`${up(S[6])} pesa más que ${H[6]}.`], [`Dos ${G[5]} pesan igual que dos ${S[5]}.`]];
    const pat = [[1, 0, 0, 1], [0, 1, 1, 0], [0, 1, 0, 0], [1, 0, 1, 1], [0, 0, 1, 1]][cp()], nv = pat.filter(Boolean).length, a = deal(V, nv, 'v'), b = deal(Fa, 4 - nv, 'f'), Q = pat.map((x) => (x ? a : b).pop()), CB = [[[7, 4], [9, 7]], [[8, 3], [6, 5]], [[5, 1], [10, 7]], [[9, 3], [8, 6]], [[7, 6], [10, 5]]][cp()];
    return { html: [
      part('Mira bien las dos balanzas.', () => { page().printed.push(`dos ${S[5]}, ${G[6]}`, `${G[6]}, ${H[6]}`); return card(`<div style="display:flex;justify-content:space-around;width:100%;line-height:0">${balanza({ k: s, n: 2 }, uno(g), 0, 286, 122)}${cp() % 2 ? balanza(uno(g), uno(h), 1, 286, 122) : balanza(uno(h), uno(g), -1, 286, 122)}</div>`, { h: 144 }); }),
      part('¿Es cierto según estas balanzas? Encierra sí o no.', () => Q.map(([x], i) => card(`${lab(i)}${text(x, { w: 450 })}${QC}${choice(['sí', 'no'], pat[i] ? 'sí' : 'no', { fs: 19, gap: 12, minW: 60, fact: { t: 'dice' } })}`, { h: 58 }))),
      part('¿Cuántos cubos faltan a la derecha para emparejar la balanza?', () => cols(CB.map(([l0, r0], i) => { const l = lab(i); note(`${l0} − ${r0} = ${l0 - r0}`); return card(`${l}<div style="flex:1;display:flex;justify-content:center;line-height:0">${balanza({ cubes: l0 }, { cubes: r0 }, -1, 200, 104)}</div>${box(String(l0 - r0), { w: 52, h: 48, fact: { t: 'cubos' } })}`, { h: 126 }); }), 2)),
    ] };
  },
};
module.exports = { PAGES };
