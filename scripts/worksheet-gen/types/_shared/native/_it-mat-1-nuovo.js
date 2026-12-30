/**
 * _it-mat-1-nuovo.js: the two new types of batch it-mat-1 (Daily Teaching System, 2026-12-30), Italian classe prima only:
 * G1-187 linee aperte e chiuse, dentro e fuori · G1-188 l'abaco, decine e unità.
 */
'use strict';
const K = require('./_it-mat-1-kit.js');
const { T, W, part, lab, card, cols, row, text, fact, box, eq, choice, pics, lines, draw, svg, tx, flex, colm, pic, src, spots, pick, mix, seat, note, page } = K;
const INK = T.ink, CO = T.coral;
const PAGES = {}, V = () => (page().v - 1) % 5 + 1, th = (L) => L[V() - 1], CAP = (s) => s.toUpperCase();
const mid = (html, st = '') => `<div style="display:flex;align-items:center;justify-content:center;line-height:0;${st}">${html}</div>`;

/* ------------------------------------------------------------------ G1-187: every line is a list of points; a closed one joins its ends */
const R2 = (x) => +x.toFixed(1), giro = (n, f) => Array.from({ length: n }, (_, i) => f(i / n)), passo = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n)), P2 = Math.PI * 2;
/** the drawn lines, on a sheet of 180 x 116: [closed, points] */
const LINEE = {
  corda: [1, giro(40, (t) => [90 + 50 * Math.cos(P2 * t), 58 + 44 * Math.sin(P2 * t)])],
  spirale: [0, passo(70, (t) => [90 + (6 + 46 * t) * Math.cos(P2 * 2.6 * t), 58 + (5 + 40 * t) * Math.sin(P2 * 2.6 * t)])],
  onda: [0, passo(50, (t) => [16 + 148 * t, 58 + 30 * Math.sin(P2 * 2 * t)])],
  fagiolo: [1, giro(60, (t) => { const a = P2 * t, r = 42 + 9 * Math.cos(2 * a) - 13 * Math.sin(a); return [90 + 1.35 * r * Math.cos(a), 64 + 0.95 * r * Math.sin(a)]; })],
  zigzag: [0, [[14, 84], [40, 28], [66, 88], [92, 28], [118, 88], [144, 28], [168, 80]]],
  triangolo: [1, [[28, 92], [70, 16], [156, 78]]],
  stella: [1, giro(10, (t) => { const i = Math.round(t * 10), r = i % 2 ? 23 : 52; return [90 + r * Math.sin(P2 * t), 60 - r * Math.cos(P2 * t)]; })],
  ferro: [0, passo(20, (t) => [90 + 42 * Math.cos(Math.PI * 0.86 + Math.PI * 1.28 * t), 60 + 42 * Math.sin(Math.PI * 0.86 + Math.PI * 1.28 * t)])],
  scala: [0, [[20, 96], [20, 72], [54, 72], [54, 48], [90, 48], [90, 24], [126, 24], [160, 24]]],
  nuvola: [1, giro(72, (t) => { const a = P2 * t, r = 1 + 0.16 * Math.abs(Math.sin(3 * a)); return [90 + 60 * r * Math.cos(a), 58 + 36 * r * Math.sin(a)]; })],
  casa: [1, [[50, 98], [50, 48], [90, 14], [130, 48], [130, 98]]],
  gancio: [0, passo(40, (t) => (t < 0.5 ? [58, 14 + 124 * t] : [90 - 32 * Math.cos(Math.PI * (t - 0.5) * 2), 76 + 28 * Math.sin(Math.PI * (t - 0.5) * 2)]))],
  goccia: [1, giro(50, (t) => { const a = P2 * t; return [90 + 40 * Math.sin(a) * Math.pow(Math.sin(a / 2), 1.2), 60 - 46 * Math.cos(a)]; })],
};
const path = ([c, p]) => `M${p.map(([x, y]) => `${R2(x)} ${R2(y)}`).join(' L')}${c ? ' Z' : ''}`;
const linea = (k, px) => svg(180, 116, `<path d="${path(LINEE[k])}" fill="${LINEE[k][0] ? '#FFFFFF' : 'none'}" stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>`, { px, attr: ` data-im-line="${k}"` });
const LQ = [['corda', 'spirale', 'onda', 'fagiolo', 'zigzag', 'triangolo'], ['zigzag', 'stella', 'nuvola', 'gancio', 'triangolo', 'ferro'], ['fagiolo', 'scala', 'casa', 'spirale', 'onda', 'goccia'], ['ferro', 'corda', 'gancio', 'casa', 'nuvola', 'scala'], ['stella', 'onda', 'zigzag', 'goccia', 'ferro', 'fagiolo']], LN = { corda: 'il cerchio di corda', spirale: 'la spirale', onda: 'l’onda', fagiolo: 'il fagiolo', zigzag: 'lo zigzag', triangolo: 'il triangolo storto', stella: 'la stella', ferro: 'l’arco', scala: 'la scala', nuvola: 'la nuvola', casa: 'la casetta', gancio: 'il gancio', goccia: 'la goccia' };
/** is the point inside the polygon: the crossings of a ray to the right */
const inside = (p, [x, y]) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [a, b] = p[i], [d, e] = p[j]; if ((b > y) !== (e > y) && x < ((d - a) * (y - b)) / (e - b) + a) c = !c; } return c; };
/** level 2: a fence of posts; gap = the part of it that is open */
const REC = [[4, 3], [5, 2], [3, 5], [6, 3], [4, 5]], BST = [['farm animals/sheep', 'pecore', 'f'], ['farm animals/cow', 'mucche', 'f'], ['farm animals/horse', 'cavalli', 'm'], ['farm animals/goat', 'capre', 'f'], ['farm animals/pig', 'maiali', 'm']];
const campo = (w, h, n, m, art, gap) => {
  const x0 = Math.round(w * 0.24), x1 = Math.round(w * 0.76), y0 = 26, y1 = h - 20, s = 52, fence = [[x0, y0], [x1, y0 - 6], [x1 + 14, (y0 + y1) / 2], [x1 - 6, y1], [x0 + 8, y1 + 4], [x0 - 14, (y0 + y1) / 2]];
  const IN = [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]].map(([c, r]) => [x0 + 14 + c * ((x1 - x0 - 28) / 3) + 12, y0 + 12 + r * ((y1 - y0 - 24) / 2)]), OUT = [[8, 20], [w - s - 10, 24], [16, h - s - 14], [w - s - 14, h - s - 10], [6, h / 2 - 30]].map(([a, b]) => [a, b]);
  const A1 = IN.slice(0, n), B1 = OUT.slice(0, m); for (const [x, y] of A1) if (!inside(fence, [x + s / 2, y + s / 2])) throw new Error('G1-187 fence in'); for (const [x, y] of B1) if (inside(fence, [x + s / 2, y + s / 2])) throw new Error('G1-187 fence out');
  const p = fence.concat([fence[0]]); let d = ''; if (gap) { const a = p[gap[0]], b = p[gap[0] + 1], at = (t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], L = [at(0.68), ...p.slice(gap[0] + 1, 6), ...p.slice(0, gap[0] + 1), at(0.32)]; d = path([0, L]); } else d = path([1, fence]);
  return svg(w, h, `<rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="12" fill="#E4F0D8" stroke="#C9BFAE" stroke-width="2"/><path d="${d}" fill="${gap ? 'none' : '#D3E6BF'}" stroke="#8A5A34" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>` + [...A1, ...B1].map(([x, y]) => `<image href="${src(art)}" x="${R2(x)}" y="${R2(y)}" width="${s}" height="${s}"/>`).join(''), { attr: ` data-im-fence="${n},${m},${gap ? 'open' : 'closed'}"` });
};
/** level 2, second exercise: a small fence with three animals in it; gap = the side with the opening, null = closed */
const recinto = (art, gap, x) => { const w = 331, h = 214, s = 56, f = [[40, 28], [286, 22], [306, 108], [290, 190], [44, 194], [22, 110]], p = f.concat([f[0]]), at = (t) => { const a = p[gap], b = p[gap + 1]; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; }; const d = gap === null ? path([1, f]) : path([0, [at(0.72), ...p.slice(gap + 1, 6), ...p.slice(0, gap + 1), at(0.28)]]); return svg(w, h, `<rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="12" fill="#E4F0D8" stroke="#C9BFAE" stroke-width="2"/><path d="${d}" fill="none" stroke="#8A5A34" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>` + [[66, 44], [206, 52], [134, 118]].map(([a, b]) => `<image href="${src(art)}" x="${a}" y="${b}" width="${s}" height="${s}"/>`).join(''), { attr: ` data-im-fence="3,0,${gap === null ? 'closed' : 'open'}" data-im-letter="${x}"` }); };
/** level 3: a closed winding line and an animal; the straight way to the edge crosses it so many times */
const RIC = [[150, 14], [520, 14], [520, 160], [404, 160], [404, 58], [330, 58], [330, 160], [214, 160], [214, 110], [280, 110], [280, 62], [150, 62]];
const GI = { d1: [462, 96], f2: [367, 124], d3: [242, 134], f0: [80, 90], d2: [180, 38], f4: [226, 84] };
/** crossings of the ray from p to the right with the closed line */
const incroci = (p, [x, y]) => { let n = 0; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [a, b] = p[i], [d, e] = p[j]; if ((b > y) !== (e > y) && x < ((d - a) * (y - b)) / (e - b) + a) n++; } return n; };
const labirinto = (flip, giu, who, pt) => { const w = 640, X = (x) => (flip ? w - x : x), Y = (y) => (giu ? 174 - y : y), poly = RIC.map(([a, b]) => [X(a), Y(b)]), [px, py] = [X(GI[pt][0]), Y(GI[pt][1])], n = incroci(RIC, GI[pt]); return [svg(w, 176, `<rect x="1" y="1" width="${w - 2}" height="174" rx="12" fill="#FBF6EA" stroke="#C9BFAE" stroke-width="2"/><path d="${path([1, poly])}" fill="none" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M${px} ${py} H${flip ? 10 : w - 10}" stroke="${CO}" stroke-width="3" stroke-dasharray="9 7"/><image href="${src(who)}" x="${px - 21}" y="${py - 21}" width="42" height="42"/>`, { attr: ` data-im-maze="${pt},${n}"` }), n]; };
const L3P = [['d1', 'f2', 'd3'], ['f2', 'd3', 'd1'], ['d3', 'd1', 'f2'], ['d1', 'd3', 'f2'], ['f2', 'd1', 'd3']], CH = [['pets/cat', 'il gatto'], ['pets/rabbit', 'il coniglio'], ['pets/dog', 'il cane'], ['zoo animals/monkey', 'la scimmia'], ['forest creatures/hedgehog', 'il riccio']];
const croci = (v) => { const P3 = th([[[150, 60], [240, 104], [330, 58], [480, 66], [560, 116]], [[330, 64], [420, 110], [510, 60], [110, 58], [180, 116]], [[250, 50], [320, 112], [400, 66], [90, 100], [560, 60]], [[120, 58], [200, 112], [290, 70], [440, 112], [540, 54]], [[380, 112], [460, 56], [550, 104], [110, 108], [220, 54]]]); return svg(W, 160, P3.map(([x, y], i) => { const c = i < 3 ? '#2F6FA3' : CO; return `<path d="M${x - 9} ${y - 9} L${x + 9} ${y + 9} M${x + 9} ${y - 9} L${x - 9} ${y + 9}" stroke="${c}" stroke-width="4.4" stroke-linecap="round"/>`; }).join('') + `<rect x="2" y="2" width="${W - 4}" height="156" rx="12" fill="none" stroke="${CO}" stroke-width="2" stroke-dasharray="7 5"/>`, { attr: ` data-im-crosses="${P3.map((p) => p.join(':')).join()}"` }); };
PAGES['G1-187'] = {
  mode: 'linee', title: 'Linee aperte, linee chiuse, dentro e fuori',
  how: {
    1: 'Prima camminiamo su una corda per terra: se i due capi si toccano, la linea è chiusa. Il bambino segue ogni linea con il dito, poi cerchia A per aperta o C per chiusa e colora dentro le linee chiuse.',
    2: 'Il recinto è una linea chiusa: è il confine tra la regione interna e la regione esterna. Il bambino conta gli animali dentro e fuori. Poi trova il recinto con il buco e lo chiude con la matita.',
    3: 'Il bambino segue la strada tratteggiata dall’animale al bordo e conta quante volte passa il confine. Poi decide: dentro o fuori? Alla fine disegna due linee sue.',
  },
  need: { 1: 'Una matita, un colore e una corda.', 2: 'Una matita.', 3: 'Una matita e due colori.' },
  know: { 1: 'Una linea chiusa non ha né inizio né fine. Solo una linea chiusa divide il foglio in un dentro e un fuori.', 2: 'Regione interna vuol dire la parte dentro il confine, regione esterna la parte fuori.', 3: 'Se passo il confine una o tre volte, ero dentro. Se lo passo due volte, ero fuori. Il bambino può controllare colorando la regione interna.' },
  talk: { 1: 'Che cosa succede, se apro una linea chiusa?', 2: 'Dove vediamo dei confini a scuola o al parco?', 3: 'Come puoi essere sicuro che l’animale è dentro?' },
  fn(lv) {
    const v = V();
    if (lv === 1) return { html: [part('Segui la linea con il dito. Cerchia A (aperta) o C (chiusa).', () => cols(LQ[v - 1].map((k, i) => { const l = lab(i), r = LINEE[k][0] ? 'C' : 'A'; note(`${LN[k]}: ${r}`); return card(`<div style="display:flex;flex-direction:column;gap:9px;width:100%"><div style="display:flex">${l}${mid(linea(k), 'flex:1')}</div><div style="display:flex;justify-content:center">${choice(['A', 'C'], r, { nokey: 1, gap: 22, nw: 1, minW: 60, fs: 21, fact: { t: 'closed', k } })}</div></div>`, { h: 190 }); }), 2)),
      part('Colora dentro le linee chiuse. Quante sono?', () => { const n = LQ[v - 1].filter((k) => LINEE[k][0]).length; note(String(n)); return row([text('Linee chiuse:'), box(String(n), { w: 58, h: 46, fact: { t: 'nclosed', L: LQ[v - 1] } })], 10); })] };
    if (lv === 2) {
      const [n, m] = REC[v - 1], [art, nm, g] = BST[v - 1], q = g === 'f' ? 'Quante' : 'Quanti', gg = [1, 4, 2, 5, 0][v - 1];
      const r = (i, s, k, f) => { const l = lab(i); note(`${s.replace(/^.*regione/, 'regione').replace('?', '')}: ${k}`); return card(l + `<div style="flex:1">${text(s, { w: 206, fs: 17 })}</div>` + box(String(k), { w: 56, h: 50, fact: f }), { h: 78 }); };
      return { html: [
        part(`Il recinto è una linea chiusa. Conta ${g === 'f' ? 'le' : 'i'} ${nm}.`, () => [svgBox(campo(W, 226, n, m, art, null)), cols([r(0, `${q} sono nella regione interna?`, n, { t: 'in', n, m }), r(1, `${q} sono nella regione esterna?`, m, { t: 'out', n, m })], 2)]),
        part(`Da quale recinto possono uscire ${g === 'f' ? 'le' : 'i'} ${nm}? Cerchia A o B. Poi chiudilo.`, () => { const r = ['B', 'A', 'A', 'B', 'A'][v - 1]; note(`recinto ${r}: è una linea aperta; con la matita diventa una linea chiusa`); return [`<div style="display:flex;justify-content:space-between;width:${W}px;line-height:0">${['A', 'B'].map((x) => recinto(art, x === r ? gg : null, x)).join('')}</div>`, row([choice(['A', 'B'], r, { nokey: 1, gap: 266, nw: 1, minW: 78, fs: 21, fact: { t: 'exit' } })], 10, 'justify-content:center;width:100%')]; }),
      ] };
    }
    const at = L3P[v - 1], fl = [[0, 0], [1, 1], [0, 1]].map(([a, b]) => [(a + v) % 2, b]);
    return { html: [
      part('Quante volte la strada tratteggiata passa il confine? Dentro o fuori?', () => at.map((pt, i) => { const l = lab(i), [d, n] = labirinto(...fl[i], CH[v - 1][0], pt), r = n % 2 ? 'DENTRO' : 'FUORI'; note(`${n} ${n === 1 ? 'volta' : 'volte'}, ${CH[v - 1][1]} è ${r.toLowerCase()}`); return `<div style="display:flex;gap:5px;align-items:center;width:${W}px">${l}<div style="width:466px;line-height:0">${d.replace('<svg ', '<svg style="width:466px;height:128px" ')}</div>${box(String(n), { w: 48, h: 48, fact: { t: 'cross', pt } })}${choice(['DENTRO', 'FUORI'], r, { nokey: 1, gap: 7, nw: 1, fs: 14, stack: 1, fact: { t: 'inout', pt } })}</div>`; }), { gap: 9 }),
      part('Disegna una linea chiusa: 3 croci blu dentro, 2 croci arancioni fuori.', () => { note('una linea chiusa intorno alle tre croci blu'); note('una linea aperta ha due capi che non si toccano'); return text('Poi disegna una linea aperta che tocca una croce blu e una croce arancione.', { w: W, fs: 17 }) + `<div data-im-own="1" data-im-write="1" style="line-height:0">${croci(v)}</div>`; }),
    ] };
  },
};
const svgBox = (s) => `<div style="width:${W}px;line-height:0">${s}</div>`;

/* ------------------------------------------------------------------ G1-188 */
/** the abacus: two upright rods on a wooden bar, room for nine, the letters under the rods; empty = only the rods */
const abaco = (d, u, o = {}) => { const r = 8.6, H = 9 * 2 * r + 12, w = 156, X = [48, 108], b = [d, u]; return svg(w, H + 48, X.map((x, i) => `<path d="M${x} ${H + 4} V8" stroke="#8A7B66" stroke-width="5" stroke-linecap="round"/>` + Array.from({ length: b[i] }, (_, k) => `<ellipse cx="${x}" cy="${R2(H + 4 - r - k * 2 * r)}" rx="15" ry="${r - 0.6}" fill="#7FA8C9" stroke="${INK}" stroke-width="1.8"/>`).join('')).join('') + `<rect x="10" y="${H + 4}" width="${w - 20}" height="13" rx="4" fill="#C98D52" stroke="${INK}" stroke-width="2"/>` + tx(X[0], H + 40, 'da', 20) + tx(X[1], H + 40, 'u', 20), { attr: ` data-im-abaco="${d},${u}"`, ...(o.px ? { px: o.px } : {}) }); };
const AB1 = [[13, 16, 10, 8, 19, 21], [12, 18, 20, 6, 15, 23], [17, 14, 9, 30, 11, 25], [19, 12, 7, 20, 24, 16], [15, 10, 18, 5, 22, 27]], AB2 = [[[12, 17, 20, 15], 14], [[13, 18, 10, 21], 16], [[11, 19, 30, 14], 12], [[16, 20, 9, 23], 15], [[14, 10, 22, 17], 13]], AB3 = [[[9, 19], 3], [[19, 29], 2], [[9, 29], 3], [[19, 9], 2], [[29, 19], 3]];
const con = (n) => Array.from({ length: n + 1 }, (_, k) => [n - k, k]).map(([d, u]) => d * 10 + u).filter((x) => x <= 30);
const du = (x) => [Math.floor(x / 10), x % 10], cont = (x) => { const [d, u] = du(x); return `da ${d}, u ${u}`; };
/** the digits under the rods */
const dau = (x, f) => { const [d, u] = du(x); return `<div${fact(f)} style="display:flex;gap:10px;justify-content:center">${box(d ? String(d) : null, { w: 50, h: 48 })}${box(String(u), { w: 50, h: 48 })}</div>`; };
PAGES['G1-188'] = {
  mode: 'abaco', title: 'L’abaco: unità e decine',
  how: {
    1: 'Guardiamo l’abaco della classe: a destra le unità (u), a sinistra le decine (da). Il bambino conta le palline di ogni asta e scrive la cifra sotto l’asta. Se l’asta delle decine è vuota, non si scrive niente davanti.',
    2: 'Il bambino disegna le palline sull’asta giusta: prima le decine, poi le unità. Poi trova l’abaco che mostra il numero.',
    3: 'Sull’asta delle unità c’è posto solo per nove palline. Quando ne arriva un’altra, le 10 unità diventano una decina: il bambino cancella le palline delle unità e disegna una pallina sulle decine.',
  },
  need: { 1: 'L’abaco della classe, se c’è.', 2: 'L’abaco della classe, se c’è.', 3: 'L’abaco della classe e tre palline.' },
  know: { 1: 'Una pallina sull’asta da vale 10, una pallina sull’asta u vale 1. Le palline hanno tutte lo stesso colore: conta il posto, non il colore.', 2: 'Nel 20 l’asta delle unità resta vuota e si scrive zero.', 3: 'In queste pagine contiamo fino a 30. Con tre palline sull’abaco i numeri sono 30, 21, 12 e 3; con due palline 20, 11 e 2.' },
  talk: { 1: 'Che cosa vale di più: una pallina delle decine o nove palline delle unità?', 2: 'Che cosa ci dice lo zero nel 20?', 3: 'Perché 21 e 12 non sono uguali, anche se hanno tre palline tutti e due?' },
  fn(lv) {
    const v = V();
    if (lv === 1) return { html: [part('Conta le palline. Scrivi le cifre sotto le aste.', () => cols(AB1[v - 1].map((x, i) => { const l = lab(i); note(`${x} (${cont(x)})`); return card(`<div style="display:flex;flex-direction:column;gap:9px;width:100%;align-items:center"><div style="display:flex;width:100%"><div style="margin-right:-24px">${l}</div>${mid(abaco(...du(x)), 'flex:1')}</div>${dau(x, { t: 'abaco', x })}</div>`, { h: 308 }); }), 3))] };
    if (lv === 2) {
      const [L, q] = AB2[v - 1], [d, u] = du(q), O = seat(q, mix([u * 10 + d, d + u]), spots(1, 3)[0]);
      return { html: [
        part('Disegna le palline sulle aste.', () => cols(L.map((x, i) => { const l = lab(i); note(`${x}: ${cont(x)}`); return card(`<div data-im-write="1"${fact({ t: 'drawab', x })} style="display:flex;flex-direction:column;gap:6px;width:100%;align-items:center"><div style="display:flex;width:100%;align-items:center;gap:6px">${l}${text(String(x), { fs: 27 })}</div>${abaco(0, 0, { px: 132 })}</div>`, { h: 246 }); }), 4)),
        part(`Quale abaco mostra ${q}? Cerchialo.`, () => pics(O.map((x) => { const [a, b] = x === u * 10 + d ? [u, d] : x === d + u ? [0, d + u] : [d, u]; return { w: cont(a * 10 + b), right: x === q, html: abaco(a, b, { px: 150 }) }; }), { h: 224, gap: 14, fact: { t: 'which', q } })),
        part('Completa la tabella.', () => { note([q, L[0], L[2]].map((x) => `${x}: da ${Math.floor(x / 10)}, u ${x % 10}`).join('; ')); return tabella([q, L[0], L[2]]); }),
      ] };
    }
    const [L, n] = AB3[v - 1], N = con(n);
    return { html: [
      part('Arriva ancora una pallina sulle unità. Cancella, disegna e scrivi.', () => cols(L.map((x, i) => { const l = lab(i); note(`${x} + 1 = ${x + 1}: cancello le palline delle unità e ne disegno una sulle decine (${cont(x + 1)})`); return card(`<div data-im-write="1"${fact({ t: 'change', x })} style="display:flex;flex-direction:column;gap:9px;width:100%;align-items:center"><div style="display:flex;width:100%">${l}${mid(abaco(...du(x)), 'flex:1')}</div>${eq(`${x} + 1 = [${x + 1}]`, { nokey: 1, fs: 24, w: 62, h: 48 })}</div>`, { h: 292 }); }), 2)),
      part(`Quali numeri puoi fare con ${n === 3 ? 'tre' : 'due'} palline? Disegnali e scrivili. Quanti sono?`, () => { note(`${N.join(', ')}: ${N.length} numeri`); return `<div data-im-write="1"${fact({ t: 'combi', n, N })} style="display:flex;justify-content:space-between;width:${W}px">${[...N, null].map((x) => `<div style="display:flex;flex-direction:column;align-items:center;gap:8px">${abaco(0, 0, { px: 130 })}${box(x === null ? null : String(x), { w: 66, h: 46 })}</div>`).join('')}</div>` + `<div style="display:flex;align-items:center;gap:10px">${text('Non servono tutti gli abachi. I numeri sono')}${box(String(N.length), { w: 54, h: 44 })}</div>`; }),
    ] };
  },
};
/** the table da / u */
const tabella = (L) => `<div${fact({ t: 'table', L })} style="display:grid;grid-template-columns:150px repeat(${L.length},120px);margin:0 auto;width:max-content;border:2px solid ${INK}">${['numero', ...L.map(String)].map((x, i) => `<span style="font-weight:800;font-size:${i ? 23 : 17}px;line-height:34px;text-align:center;border-right:${i === L.length ? 0 : 1.4}px solid ${INK};background:#E3F1EE">${(page().printed.push(x), x)}</span>`).join('')}${['da', 'u'].map((h, r) => `<span style="font-weight:800;font-size:19px;line-height:44px;text-align:center;border-right:1.4px solid ${INK};border-top:1.4px solid ${INK}">${h}</span>` + L.map((x, k) => `<span style="display:flex;align-items:center;justify-content:center;border-right:1.4px solid ${INK};${k === L.length - 1 ? 'border-right:0;' : ''}border-top:1.4px solid ${INK};height:44px">${box(String(du(x)[r]), { w: 48, h: 38 })}</span>`).join('')).join('')}</div>`;

const STR = {
  'G1-187': ['6-8', ['La linea è aperta o chiusa? Cerchia A o C. Poi colora dentro.', 'Conta dentro e fuori dal recinto. Poi chiudi il recinto aperto.', 'Dentro o fuori? Conta quante volte passi il confine. Poi disegna.'], 'Riconoscere linee aperte e chiuse e dire chi è dentro e chi è fuori.', ['Linee aperte, linee chiuse,', 'dentro e fuori'],
    { title: 'Open and closed lines, inside and outside (Italian)', instruction: 'Is the line open or closed? Circle A or C. Then colour the inside.', l: ['Is the line open or closed? Circle A or C. Then colour the inside.', 'Count inside and outside the fence. Then close the open fence.', 'Inside or outside? Count how often you cross the border. Then draw.'] }],
  'G1-188': ['6-8', ['Conta le palline sull’abaco e scrivi il numero.', 'Disegna le palline sull’abaco. Poi trova il numero giusto.', 'Dieci unità diventano una decina: cambia sull’abaco e scrivi.'], 'Leggere e disegnare numeri fino a 30 sull’abaco: decine e unità.', undefined,
    { title: 'The abacus: tens and ones (Italian)', instruction: 'Count the beads on the abacus and write the number.', l: ['Count the beads on the abacus and write the number.', 'Draw the beads on the abacus. Then find the right number.', 'Ten ones become one ten: change them on the abacus and write.'] }],
};
/** the type files types/g1/G1-187 and G1-188 */
function makeType(def) {
  if (!PAGES[def.id]) throw new Error('it-mat-1-nuovo: no page ' + def.id);
  const [age, l, k] = STR[def.id], E = K.entry(PAGES[def.id], age, k);
  return {
    id: def.id, slug: def.slug, gradeBand: 'G1', assetClass: 'worksheet', exerciseType: def.exerciseType, themeAxis: { applicable: false }, onlyLocales: ['it'],
    difficulty: { 1: {}, 2: {}, 3: {} }, i18n: { ...def.i18n, it: { title: PAGES[def.id].title, instruction: l[0] } },
    skillSentence: { it: { full: k, short: k } }, ageRangeByLocale: { it: age }, build: E.build, verify: E.verify, levelSetWords: E.levelSetWords,
  };
}
module.exports = { PAGES, STR, makeType, LINEE, inside, incroci, RIC, GI, con, REC };
