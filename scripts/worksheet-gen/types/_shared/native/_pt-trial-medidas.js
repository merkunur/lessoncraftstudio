/** _pt-trial-medidas.js: the four Brazilian pages on measuring, 1º ano (batch pt-trial): K-164, G1-675, G1-911, K-885. Kit: _pt-trial-kit.js; words: data/math/pt-trial-medidas.js.
 *  Every length, weight and amount a page prints stands in the attributes too, so that the gate works the answers out again. */
'use strict';
const K = require('./_pt-trial-kit.js');
const B = require('../../../data/math/pt-trial-medidas.js');
const { T, W, part, lab, card, cols, col, row, text, box, choice, pics, draw, svg, tx, look, pic, spots, deal, ri, pick, mix, seat, until, many, note, page, up, A, fact, flex } = K;
const E2 = new Proxy({}, { get: (_, k) => require('../e2-math-art.js')[k] });
const VA = new Proxy({}, { get: (_, k) => require('./_da-math-k1-art.js')[k] });
const INK = T.ink, MM = 96 / 25.4;
const PAGES = {};
const src = (p) => A.src(Array.isArray(p) ? p.join('/') : p);
const cp = () => (page().v - 1) % 5;
const wt = (s, fs = 18, st = '') => { page().printed.push(s); return `<span data-pm-box style="font-weight:800;font-size:${fs}px;line-height:${fs + 7}px;${st}">${K.esc(K.tie(s))}</span>`; };
/** a library picture or, as e2:<name>, a drawing with the side to measure */
const any = (p, px) => (/^e2:/.test(p) ? E2.thingArt(p.slice(3), px, Math.round(px * 0.7)) : pic(p, px));
const QC = '<span style="flex:1"></span>';
const AB = (s) => `<b style="font-family:'Baloo 2',cursive;font-size:20px;line-height:24px;width:18px;text-align:center;flex-shrink:0">${s}</b>`;

/* ------------------------------------------------------------------ K-164: ribbons and strips at real size */
const COR = [['#7FA7D9', '#2F5F96'], ['#E58B7B', '#A23F2E'], ['#8CC084', '#3F7A36'], ['#B48CD9', '#6A479A'], ['#F2B65A', '#A8691A']];
const TIRA = { f: '#FFF0A8', c: '#9A7A14' };
const len = (P) => P.reduce((a, p, i) => (i ? a + Math.hypot(p[0] - P[i - 1][0], p[1] - P[i - 1][1]) : 0), 0);
/** a ribbon of mm that waves over a span: the fewest half waves that stay inside the box, as high as it takes for the line to be as long as it says */
function onda(mm, span, k, w, h, n = 3) {
  const L = mm * MM, S = 160, pts = (a) => Array.from({ length: S + 1 }, (_, i) => [w / 2 - span / 2 + (span * i) / S, h / 2 + a * Math.sin((Math.PI * n * i) / S)]);
  let lo = 0, hi = 60; if (L < span) throw new Error('pt-trial: ribbon shorter than its span'); for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (len(pts(m)) < L) lo = m; else hi = m; }
  if (hi > h / 2 - 7) { if (n > 12) throw new Error('pt-trial: too many waves'); return onda(mm, span, k, w, h, n + 1); }
  const d = 'M' + pts(hi).map((p) => p.map((x) => x.toFixed(1)).join(' ')).join(' L');
  return svg(w, h, `<path d="${d}" fill="none" stroke="${COR[k][1]}" stroke-width="10" stroke-linecap="butt"/><path d="${d}" fill="none" stroke="${COR[k][0]}" stroke-width="6.5" stroke-linecap="butt"/>`, { attr: ` data-pm-wave="${mm}"` });
}
/** a straight ribbon of mm at an angle */
const fita = (mm, ang, k, w, h) => { const L = mm * MM; return svg(w, h, `<g transform="translate(${w / 2} ${h / 2}) rotate(${ang})"><rect x="${(-L / 2).toFixed(2)}" y="-7" width="${L.toFixed(2)}" height="14" rx="2" fill="${COR[k][0]}" stroke="${COR[k][1]}" stroke-width="1.8"/></g>`, { attr: ` data-pm-rib="${mm}"` }); };
const tira = (mm, w, h = 24) => svg(w, h, `<rect x="2" y="${h / 2 - 8}" width="${(mm * MM).toFixed(2)}" height="16" rx="1.5" fill="${TIRA.f}" stroke="${TIRA.c}" stroke-width="1.8"/>`, { attr: ` data-pm-strip="${mm}"` });
/** a gap between two walls; on the floor before it the strip with its mark (the width of the thing), laid from the left wall */
const vao = (gap, mark) => {
  const w = 336, X = 30, s = 1.18, g = gap * s, m = mark * s, wall = (x, ww) => `<rect x="${x.toFixed(1)}" y="3" width="${ww.toFixed(1)}" height="54" fill="#D9C7AE" stroke="${INK}" stroke-width="2"/>` + Array.from({ length: Math.floor(ww / 13) }, (_, i) => `<path d="M${(x + 6 + i * 13).toFixed(1)} 57 l6 -54" stroke="#B79F7F" stroke-width="1"/>`).join('');
  return svg(w, 94, wall(1, X - 1) + wall(X + g, w - X - g - 1) + `<path d="M1 57 H${w - 1}" stroke="${INK}" stroke-width="2.4"/><rect x="${X}" y="65" width="${w - X - 8}" height="18" rx="1.5" fill="${TIRA.f}" stroke="${TIRA.c}" stroke-width="1.8"/><path d="M${(X + m).toFixed(1)} 60 V88" stroke="#B3261E" stroke-width="4"/>` + `<path d="M${X} 57 V92" stroke="${INK}" stroke-width="1.6" stroke-dasharray="4 3"/><path d="M${(X + g).toFixed(1)} 57 V92" stroke="${INK}" stroke-width="1.6" stroke-dasharray="4 3"/>`, { attr: ` data-pm-gap="${gap}" data-pm-mark="${mark}"` });
};
/** one long strip with three lettered marks; s = px for one centimetre */
const marcas = (M) => { const w = 610, s = 590 / 320; return svg(w, 52, `<rect x="4" y="24" width="${w - 8}" height="22" rx="2" fill="${TIRA.f}" stroke="${TIRA.c}" stroke-width="2"/>` + M.map(([l, cm]) => `<path d="M${(4 + cm * s).toFixed(1)} 20 V50" stroke="#B3261E" stroke-width="4"/>${tx((4 + cm * s).toFixed(1), 16, l, 18, { f: "'Baloo 2'", b: 700 })}`).join(''), { attr: ` data-pm-marks="${M.map((x) => x.join(':')).join(',')}"` }); };
/** how a strip was laid beside a ribbon: 0 well, 1 it begins too late, 2 it begins too early, 3 it lies askew */
const deitou = (how, mm, k, w = 196, h = 92) => { const L = mm * 1.5, x = (w - L) / 2, y = 22, sx = [0, 26, -20, 0][how], a = how === 3 ? 10 : 0; return svg(w, h, `<rect x="${x}" y="${y}" width="${L}" height="13" rx="2" fill="${COR[k][0]}" stroke="${COR[k][1]}" stroke-width="1.8"/><g transform="translate(${x + sx} ${y + 21}) rotate(${a})"><rect width="${Math.min(L + 26, w - x - sx - 4)}" height="16" rx="1.5" fill="${TIRA.f}" stroke="${TIRA.c}" stroke-width="1.8"/></g><path d="M${x} ${y - 9} V${y + 45}" stroke="${INK}" stroke-width="1.5" stroke-dasharray="4 3"/>`, { attr: ` data-pm-laid="${how}"` }); };
PAGES['K-164'] = {
  mode: 'tira-de-papel', title: 'Comparar comprimentos com uma tira de papel',
  how: {
    1: 'Mostre como funciona: encoste a ponta da tira no começo da fita, marque com o lápis onde a fita termina e leve a tira até a outra fita. No primeiro exercício, isso já foi feito: ao lado de cada fita há uma tira com o comprimento dela. No segundo, cada aluno usa a sua própria tira.',
    2: 'No primeiro exercício, a marca vermelha mostra a largura da coisa desenhada ao lado. A tira foi levada até o espaço entre as duas paredes: se a marca fica antes da outra parede, sobra espaço; se fica bem na linha da parede, cabe certinho; se passa da parede, não cabe. No segundo exercício, cada aluno compara as fitas com a sua tira.',
    3: 'A tira começa sempre no lado esquerdo. Cada letra marca uma medida. Os alunos leem primeiro qual letra pertence a cada coisa e só depois numeram. No terceiro exercício não há desenho: quem precisar desenha três riscos no verso da folha.',
  },
  need: { 1: 'Uma tira de papel de cerca de 15 cm e um lápis para cada aluno.', 2: 'Uma tira de papel de cerca de 15 cm e um lápis para cada aluno.', 3: 'Um lápis. Para experimentar depois: uma tira comprida de papel ou um barbante.' },
  know: { 1: 'Imprima em 100%, sem ajustar à página. A fita que ocupa mais espaço na folha nem sempre é a mais comprida: conta o comprimento quando ela está esticada.', 2: 'Imprima em 100%, sem ajustar à página. No espaço entre as paredes, o desenho é menor que as coisas de verdade.', 3: 'O desenho é menor que as coisas de verdade. As medidas são comuns, mas na sua sala podem ser outras.' },
  talk: { 1: 'Por que a fita que faz muitas ondas pode ser a mais comprida?', 2: 'Como saber, antes de empurrar uma estante, se ela vai caber no lugar?', 3: 'O que acontece se a tira não começa na ponta?' },
  fn(lv) {
    if (lv === 1) {
      const ask = [['mais comprida', 'mais curta'], ['mais curta', 'mais comprida'], ['mais comprida', 'mais comprida'], ['mais curta', 'mais curta'], ['mais comprida', 'mais curta']][cp()], at = spots(2, 3), used = new Set();
      const Q = ask.map((q, i) => until(() => { const L = [ri(46, 56), ri(60, 70), ri(74, 86)], r = q === 'mais comprida' ? L[2] : L[0], o = seat(r, mix(L.filter((x) => x !== r)), at[i]), sp = o.map((mm) => Math.round(mm * MM * pick([0.6, 0.72, 0.86]))), wide = o[sp.indexOf(Math.max(...sp))]; if (L.some((x) => used.has(x)) || new Set(sp.map((x) => Math.round(x / 8))).size < 3 || (q === 'mais comprida' ? wide === r : o[sp.indexOf(Math.min(...sp))] === r)) return null; L.forEach((x) => used.add(x)); return { q, o, sp, r }; }, 'fitas'));
      const base = [58, 54, 61, 56, 60][cp()], pat = [[1, 0, 2], [2, 1, 0], [0, 2, 1], [2, 0, 1], [1, 2, 0]][cp()], cs = mix([1, 2, 3, 4]), ang = mix([-6, 5, -4]), WORD = ['mais curta', 'igual', 'mais comprida'];
      return { html: [
        part('Ao lado de cada fita há uma tira com o comprimento dela.', () => Q.map((x, i) => { const l = lab(i), c = mix([0, 1, 2, 3, 4]); return card(`<div style="display:flex;flex-direction:column;gap:3px;flex:1"><div style="display:flex;align-items:center;gap:8px">${l}${text(`Qual fita é ${x.q}? Circule a letra.`)}${QC}${choice(['A', 'B', 'C'], 'ABC'[x.o.indexOf(x.r)], { fs: 19, gap: 10, minW: 50, fact: { t: 'onda' } })}</div>${x.o.map((mm, j) => `<div style="display:flex;align-items:center;gap:8px;line-height:0">${AB('ABC'[j])}${onda(mm, x.sp[j], c[j], 280, 42)}${tira(mm, 336)}</div>`).join('')}</div>`, { h: 176, st: 'padding-top:6px;padding-bottom:4px' }); })),
        part('Marque na sua tira o comprimento da fita X. Compare e circule.', () => [card(`${AB('X')}${fita(base, 0, 0, 330, 24)}`, { h: 42, st: 'padding-top:4px;padding-bottom:4px' })].concat(pat.map((k, i) => { const l = lab(i), mm = base + [-13, 0, 13][k]; return card(`${l}${fita(mm, ang[i], cs[i], 292, 52)}${QC}${choice(WORD, WORD[k], { fs: 15, gap: 5, nw: 1, fact: { t: 'fitaX' } })}`, { h: 66, st: 'padding:4px 8px;gap:4px' }); })), { gap: 7 }),
      ] };
    }
    if (lv === 2) {
      const pat = [[0, 2, 1], [2, 0, 1], [1, 2, 0], [2, 1, 0], [0, 1, 2]][cp()], M = deal(B.MOVEL, 3, 'moveis'), WORD = ['sobra espaço', 'cabe certinho', 'não cabe'];
      const kind = [[0, 1], [1, 2], [2, 0], [1, 0], [0, 2]][cp()], a0 = mix([-16, 13, -11, 15]), cs = mix([0, 1, 2, 3, 4]), L = many(2, (i) => { const a = ri(50, 68), d = pick([9, 11, 13]); return kind[i] === 2 ? [a, a] : kind[i] === 0 ? (a - d < 42 ? null : [a, a - d]) : a + d > 72 ? null : [a, a + d]; }, (x) => ['m' + Math.max(...x)]).map((x) => x.map((y) => y - 6));
      return { html: [
        part('A marca mostra a largura. Cabe entre as duas paredes? Circule.', () => M.map(([p, w, of, cm], i) => { const l = lab(i), gap = cm + [ri(24, 40), 0, -ri(16, 24)][pat[i]]; note(up(w) + ': ' + WORD[pat[i]]); return card(`${l}<div style="display:flex;flex-direction:column;align-items:center;gap:3px;width:104px;line-height:0">${pic(p, 66)}<span data-pm-box style="font-weight:800;font-size:16px;line-height:19px;text-align:center">${(page().printed.push(up(w)), up(w))}</span></div>${vao(gap, cm)}${QC}${choice(WORD, WORD[pat[i]], { stack: 1, fs: 15, nokey: 1, fact: { t: 'vao' } })}`, { h: 108, st: 'padding:3px 9px;gap:7px' }); })),
        part('Qual fita é mais comprida? Compare com a sua tira. Circule.', () => L.map(([a, b], i) => { const l = lab(i), k = kind[i]; return card(`${l}<div style="display:flex;align-items:center;gap:2px;flex:1;line-height:0">${AB('A')}${fita(a, a0[i], cs[i], 246, 96)}${AB('B')}${fita(b, a0[i + 2], cs[i + 2], 246, 96)}</div>${choice(['A', 'B', 'iguais'], ['A', 'B', 'iguais'][k], { stack: 1, fs: 15, fact: { t: 'fitaAB' } })}`, { h: 110, st: 'padding:3px 6px;gap:3px' }); })),
      ] };
    }
    const ks = Object.keys(B.TIRA), S = until(() => { const s = many(2, () => { const t = mix(ks).slice(0, 3).sort((a, b) => B.TIRA[a][3] - B.TIRA[b][3]); return t.every((x, i) => !i || B.TIRA[x][3] / B.TIRA[t[i - 1]][3] >= 1.22) ? t : null; }, (t) => t.join()); return s[0].filter((x) => s[1].includes(x)).length < 2 ? s : null; }, 'marcas');
    const ord = [[[1, 0, 2], [2, 0, 1]], [[2, 1, 0], [0, 2, 1]], [[0, 2, 1], [1, 2, 0]], [[2, 0, 1], [1, 0, 2]], [[1, 2, 0], [2, 1, 0]]][cp()], good = [0, 2, 1, 2, 0][cp()], bad = [[1, 3], [2, 1], [3, 2], [1, 2], [2, 3]][cp()], R = deal(B.TRES, 2, 'tres'), mm = [78, 86, 70, 90, 82][cp()], kc = mix([0, 1, 2, 3])[0], letters = [['A', 'C', 'B'], ['B', 'A', 'C'], ['C', 'B', 'A'], ['B', 'C', 'A'], ['C', 'A', 'B']];
    return { html: [
      part('Leia as marcas da tira. Escreva 1 na menor medida, depois 2 e 3.', () => S.map((t, i) => { const l = lab(i), L = letters[(cp() + i * 2) % 5], O = ord[i].map((j) => t[j]); note(t.map((x, j) => `${j + 1} ${B.TIRA[x][1]}`).join(', ')); return card(`${l}<div style="display:flex;flex-direction:column;gap:5px;flex:1">${marcas(t.map((x, j) => [L[j], B.TIRA[x][3]]))}<div${fact({ t: 'marcas' })} style="display:flex;justify-content:space-between;gap:6px">${O.map((x) => { const [d, w, side] = B.TIRA[x]; page().printed.push(`${w}, ${side}`); return `<span data-pm-own="${x}" style="display:flex;align-items:center;gap:4px">${AB(L[t.indexOf(x)])}${E2.thingArt(d, 56, 46)}<span style="width:80px;font-size:14px;line-height:17px"><b>${up(w)}</b><br>${side}</span>${box(String(t.indexOf(x) + 1), { w: 38, h: 38, round: 1 })}</span>`; }).join('')}</div></div>`, { h: 128, st: 'padding:5px 8px;gap:4px' }); })),
      part('Em qual desenho a tira foi colocada do jeito certo? Circule.', () => pics(seat({ w: 'certo', right: true, how: 0 }, bad.map((h) => ({ w: 'errado ' + h, right: false, how: h })), good).map((x) => ({ ...x, html: deitou(x.how, mm, kc) })), { h: 102, key: `o ${['primeiro', 'segundo', 'terceiro'][good]} desenho: a tira começa junto com a fita e fica bem ao lado dela`, fact: { t: 'jeito' } })),
      part('Pense e circule a resposta.', () => R.map(([s, q, o, k, f], i) => card(`${lab(i)}<div style="display:flex;flex-direction:column;gap:5px;flex:1">${text(s)}<div style="display:flex;align-items:center;gap:10px">${text(q, { w: o.join('').length > 22 ? 270 : 318 })}${QC}${choice(o, k, { fs: 17, gap: 7, nw: 1, fact: { t: 'tres', ...f } })}</div></div>`, { h: 92, st: 'padding-top:6px;padding-bottom:6px' }))),
    ] };
  },
};

/* ------------------------------------------------------------------ G1-675 */
/** the shared foot reaches above its box (it was made for a taller row): here it is fitted inside w x h */
const unitArt = (u, w, h) => { if (u !== 'pe') return E2.unitArt({ palmo: 'span', passo: 'step' }[u], src, w, h); const w2 = Math.min(w * 0.84, h - 4) / 0.84; return `<span style="display:inline-block;width:${w}px;height:${h}px;line-height:0;text-align:center">${E2.unitArt('foot', src, w2, h)}</span>`; };
/** a thing n units long with the hands (thumb at little finger) or the feet (heel at toe) laid along its edge */
const deitado = (k, n, wide) => {
  const [, c, legs, u] = B.DEITADO[k], hand = u === 'palmo', P = hand ? { p: 'body parts/hand', a: 0.14, b: 0.86, h: 0.98 } : { p: 'body parts/foot', a: 0.05, b: 0.985, h: 0.98 };
  const st = Math.min(wide / n, hand ? 46 : 52), s = st / (P.b - P.a), w = st * n, X = 22, y = s * P.h + 4;
  let b = Array.from({ length: n }, (_, i) => A.im(P.p, X + i * st - P.a * s, 2, s)).join('');
  b += `<rect x="${X}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${legs ? 12 : 16}" rx="2.5" fill="${c}" stroke="${INK}" stroke-width="2"/>`;
  if (legs) for (const x of [X + 10, X + w - 10]) b += `<rect x="${(x - 3.5).toFixed(1)}" y="${(y + 12).toFixed(1)}" width="7" height="20" fill="${c}" stroke="${INK}" stroke-width="1.8"/>`;
  return svg(w + 2 * X, y + (legs ? 35 : 19), b, { attr: ` data-pm-along="${n}" data-pm-unit="${u}"` });
};
const th = (s, w) => `<span style="width:${w}px;font-weight:800;font-size:16px;line-height:19px;text-align:center">${s}</span>`;
/** the table of guesses: rows of [unit, drawing, name, side, how many about]; pickUnit = the child rings the unit; diff = one column more */
const tabela = (R, o = {}) => {
  const cw = o.diff ? 82 : 100, heads = ['Eu acho', 'Eu medi'].concat(o.diff ? ['Diferença'] : []); page().printed.push(...heads); note(o.pickUnit ? 'os números do aluno: dependem da mão, do pé e do passo dele' : `os números do aluno. Em geral, mais ou menos: ${R.map(([u, , name, side, n]) => `${name}, ${side}: ${n} ${B.UNIDADE[u][1]}`).join('; ')}`);
  const h = o.h || 78;
  return `<div style="display:flex;align-items:flex-end;padding:0 14px;gap:10px"><span style="flex:1"></span>${heads.map((x) => th(x, cw)).join('')}</div>` + R.map(([u, d, name, side]) => {
    page().printed.push(`${name}: ${side}`);
    const left = `${E2.thingArt(d, 92, 62)}<div style="width:${o.diff ? 128 : 150}px"><div class="pm-t" data-pm-box>${K.esc(up(name))}</div><div style="font-weight:600;font-size:16px;line-height:20px">${side}</div></div>`;
    const unit = o.pickUnit ? `<div data-pm-own="1" style="display:flex;gap:4px;width:138px;justify-content:center;line-height:0">${['palmo', 'pe', 'passo'].map((x) => unitArt(x, 44, 32)).join('')}</div>` : (page().printed.push(B.UNIDADE[u][1]), `<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;line-height:0;width:92px">${h < 70 ? unitArt(u, 64, 38) : unitArt(u, 74, 50)}<span style="font-weight:700;font-size:16px;line-height:19px">${B.UNIDADE[u][1]}</span></div>`);
    return card(left + QC + unit + QC + heads.map(() => `<span style="width:${cw}px;display:flex;justify-content:center">${box(null, { w: 66, h: 46 })}</span>`).join(''), { h, st: 'padding-top:4px;padding-bottom:4px' });
  }).join('');
};
const LEGENDA = () => { const L = Object.entries(B.UNIDADE); L.forEach(([, x]) => page().printed.push(`${x[0]}: ${x[2]}`)); return look(L.map(([u, x]) => row([unitArt(u, 84, 62), col([`<span style="font-weight:800;font-size:18px;line-height:22px">${x[0]}</span>`, `<span style="font-weight:600;font-size:14px;line-height:17px;width:116px">${x[2]}</span>`], 1)], 8)).join(''), 84, { gap: 8 }); };
/** the three units with their sizes side by side, the bars at one scale (levels 2 and 3 compare units): hand 14 cm, foot 20 cm, step 50 cm of a child of six or seven */
const CM = { palmo: 14, pe: 20, passo: 50 };
/** the unit above its bar: hand and foot as they are, the two shoes of the step as far apart as the bar is long; the short arrow of the small drawing goes, the bar tells the size */
const medida = (u, w) => { const h = unitArt(u, 54, 36); if (u === 'palmo') return h; const g = h.replace(/<g data-e2-measure="1">[\s\S]*?<\/g>/, ''); if (g === h) throw new Error('pt-trial: no arrow to take away'); if (u === 'pe') return g; const x = (2 + w / 0.9).toFixed(1), t = g.replace('translate(36 ', `translate(${x} `).replace('x1="36"', `x1="${x}"`).replace('x2="36"', `x2="${x}"`).replace('width="54"', `width="${w + 24}"`).replace('viewBox="0 0 54 36"', `viewBox="0 0 ${w + 24} 36"`); return t; };
const ESCALA = () => look(Object.entries(B.UNIDADE).map(([u, x]) => { const w = CM[u] * 2; page().printed.push(`${x[0]}: ${x[2]}`); return row([`<div style="display:flex;flex-direction:column;align-items:${u === 'passo' ? 'flex-start' : 'center'};gap:2px;line-height:0">${medida(u, w)}${svg(w + 4, 11, `<path d="M2 1 V10 M${w + 2} 1 V10 M2 5.5 H${w + 2}" stroke="#B3261E" stroke-width="2.4" fill="none"/>`, { attr: ` data-pm-size="${u}:${w}"` })}</div>`, col([`<span style="font-weight:800;font-size:16px;line-height:19px">${x[0]}</span>`, `<span style="font-weight:600;font-size:13px;line-height:15px;width:106px">${x[2]}</span>`], 1)], 7); }).join(''), 66, { gap: 8 });
const coisas = (us, salt) => { const n = {}; us.forEach((u) => { n[u] = (n[u] || 0) + 1; }); const L = {}; for (const u of Object.keys(n)) L[u] = deal(B.SALA[u], n[u], salt + u); return us.map((u) => [u, ...L[u].pop()]); };
PAGES['G1-675'] = {
  mode: 'palmos-pes-passos', title: 'Medir com palmos, pés e passos',
  how: {
    1: 'Mostre para a turma o palmo com a mão bem aberta, o pé e o passo. No primeiro exercício, os alunos contam as mãos ou os pés do desenho. No segundo, cada um pensa antes em um número e escreve em “Eu acho”; depois mede de verdade e escreve em “Eu medi”. As mãos e os pés ficam um logo depois do outro, sem espaço.',
    2: 'Primeiro os alunos escolhem: uma coisa curta se mede bem com palmos; uma comprida, com passos. Depois medem em duplas: um mede e o outro conta. No último exercício eles pensam: quem tem a mão ou o pé maior precisa de menos palmos ou menos pés.',
    3: 'Para cada coisa, o aluno circula a unidade que prefere, escreve o número que acha e o número que mediu. Para a sala e o corredor, sugira passos: com palmos o número fica bem maior que 20. A diferença é o número maior menos o menor: se acho 7 e meço 9, a diferença é 2. No último exercício ninguém mede, só pensa.',
  },
  need: { 1: 'Lápis e espaço para andar. Se a sala não tem alguma das coisas, escolha outra.', 2: 'Lápis, um colega e espaço para andar. Se a sala não tem alguma das coisas, escolha outra.', 3: 'Lápis e espaço para andar. Se a sala não tem alguma das coisas, escolha outra.' },
  know: 'O número que pensamos antes de medir se chama estimativa. Uma estimativa não está errada: ela serve para chegar perto, e na próxima vez se chega mais perto ainda.',
  talk: { 1: 'Por que medimos a sala com passos e a carteira com palmos?', 2: 'A carteira é a mesma: por que os números podem ser diferentes?', 3: 'O que podemos fazer para todo mundo achar o mesmo número?' },
  fn(lv) {
    if (lv === 1) {
      const ks = [['carteira', 'tapete'], ['mesa', 'tabua'], ['prateleira', 'tapete'], ['tabua', 'carteira'], ['tapete', 'mesa']][cp()], N = ks.map((k, i) => { const [, , , , a, b] = B.DEITADO[k], L = K.makeRng(`pm|deitado|${k}`).shuffle(Array.from({ length: b - a + 1 }, (_, x) => a + x)); return L[(page().v + i) % L.length]; });
      if (N[0] === N[1]) N[1] += N[1] < B.DEITADO[ks[1]][5] ? 1 : -1;
      const R = coisas(mix(['palmo', 'pe', 'passo']), 'um');
      return { html: [LEGENDA(),
        part('Conte e escreva o número.', () => ks.map((k, i) => { const l = lab(i), [, , , u, , , q] = B.DEITADO[k]; note(`${N[i]} ${B.UNIDADE[u][1]}`); return card(`${l}<div style="width:326px;display:flex;justify-content:center;line-height:0">${deitado(k, N[i], 290)}</div>${text(q, { w: 166 })}${QC}${box(String(N[i]), { w: 54, h: 44, fact: { t: 'along', k } })}`, { h: 96, st: 'padding-top:4px;padding-bottom:4px' }); })),
        part('Quanto você acha que mede? Escreva o número. Depois meça.', () => tabela(R)),
      ] };
    }
    if (lv === 2) {
      const half = [[1, 1, 0, 0], [0, 0, 1, 1], [1, 0, 0, 0], [0, 1, 1, 0], [1, 1, 0, 1]][cp()], of = (u, l) => l.map((q) => B.MELHOR.filter((x) => x[2] === u)[q]), c = of('palmos', [[0, 1], [2, 3], [4, 5, 0], [1, 2], [3]][cp()]), l = of('passos', [[5, 1], [2, 3], [4], [0, 5], [1, 2, 3]][cp()]), Q = half.map((x) => (x ? l : c).pop());
      const R = coisas([['palmo', 'pe', 'passo'], ['passo', 'palmo', 'palmo'], ['pe', 'passo', 'palmo'], ['palmo', 'passo', 'pe'], ['palmo', 'pe', 'palmo']][cp()], 'dois'), [s, a, n, b, m, q, r] = B.MAOS[cp()];
      return { html: [
        ESCALA(), part('Com o que é melhor medir? Pense nas coisas de verdade e circule.', () => cols(Q.map(([p, w, r0], i) => card(`${lab(i)}${any(p, 58)}<div style="flex:1;display:flex;flex-direction:column;gap:6px">${text(up(w))}${choice(['palmos', 'passos'], r0, { fs: 17, gap: 8, fact: { t: 'melhor' } })}</div>`, { h: 76, st: 'padding-top:4px;padding-bottom:4px' })), 2)),
        part('Quanto você acha que mede? Escreva o número. Depois meça.', () => tabela(R, { h: 66 })),
        part('Pense e circule o nome.', () => card(`${text(`${s} ${q}`, { w: 424 })}${QC}${choice([a, b], r, { gap: 8, fact: { t: 'maos', n: { [a]: n, [b]: m } } })}`, { h: 68, st: 'padding-top:4px;padding-bottom:4px' })),
      ] };
    }
    const R = coisas([['palmo', 'passo', 'pe'], ['pe', 'palmo', 'passo'], ['palmo', 'palmo', 'passo'], ['passo', 'pe', 'palmo'], ['palmo', 'passo', 'passo']][cp()], 'tres'), G = B.PENSO, v = cp(), S = [G.numero[v], G.conta[(v + 2) % 5], G.adulto[(v + 1) % 5]];
    return { html: [
      ESCALA(), part('Circule com o que você vai medir. Pense em um número. Depois meça.', () => tabela(R, { diff: 1, pickUnit: 1, h: 76 })),
      part('Pense e responda.', () => [[0, 1, 2], [1, 2, 0], [2, 0, 1], [0, 2, 1], [2, 1, 0]][v].map((j, i) => {
        const l = lab(i), [s, o, k, f] = S[j];
        if (!o) { note(`${f.calc} = ${k} ${f.u}`); return card(`${l}${text(s, { w: 430 })}${QC}${box(String(k), { w: 58, h: 44, fact: { t: 'conta', ...f } })}${wt(f.u, 17)}`, { h: 84, st: 'padding-top:4px;padding-bottom:4px' }); }
        const w = o.find((x) => x !== k), a = [[0, 1, 1, 0, 1], [], [1, 0, 1, 1, 0]][j][v];
        return card(`${l}${text(s, { w: 412 })}${QC}${choice(seat(k, [w], a), k, { stack: 1, fs: 17, fact: { t: j === 0 ? 'numero' : 'adulto', ...f } })}`, { h: 84, st: 'padding-top:4px;padding-bottom:4px' });
      })),
    ] };
  },
};

/* ------------------------------------------------------------------ G1-911 */
const PS = B.PESOS;
/** the balance with two pans; a side = { cubes: n } | { k: name, n: 1 | 2 }; tilt −1 left goes down, 0 level, 1 right goes down */
const balanca = (l, r, tilt, w = 216, h = 92) => {
  const { path, line, circ, rect, im, f1, svg: svgA, C } = A, cx = w / 2, py = h * 0.62, arm = w * 0.29, dy = tilt * h * 0.1; let b = path(`M${f1(cx - 40)} ${f1(h - 3)} H${f1(cx + 40)} L${f1(cx + 11)} ${f1(py + 22)} H${f1(cx - 11)} Z`, '#D8A35C', '#8E5F31', 2.2);
  const pan = (x, y, s) => { let q = path(`M${f1(x - w * 0.19)} ${f1(y)} H${f1(x + w * 0.19)} Q${f1(x + w * 0.13)} ${f1(y + 14)} ${f1(x)} ${f1(y + 14)} Q${f1(x - w * 0.13)} ${f1(y + 14)} ${f1(x - w * 0.19)} ${f1(y)} Z`, '#CFE0EC', '#4F6F87', 2.2) + line(x, y + 14, x, y + 21, { c: '#4F6F87', w: 4 });
    if (s.k) { const S = s.n === 2 ? Math.min(h * 0.4, w * 0.19) : h * 0.46, sk = PS[s.k][7]; for (let i = 0; i < s.n; i++) q = im(PS[s.k][0], x - (s.n * S) / 2 + i * S, y - S * (1 - sk) + 1, S) + q; }
    else { const c = Math.min(15, w * 0.075), per = 4; for (let i = 0; i < s.cubes; i++) { const k = i % per, rr = Math.floor(i / per), m = Math.min(per, s.cubes - rr * per); q = rect(x - (m * c) / 2 + k * c, y - (rr + 1) * c, c, c, { f: [C.yel, C.red, C.blue, C.grn][(i + rr) % 4], w: 1.4, r: 2 }) + q; } }
    return q; };
  b += line(cx - arm, py + 21 - dy, cx + arm, py + 21 + dy, { c: '#4F6F87', w: 6 }) + circ(cx, py + 21, 6.5, { f: '#F2C14E', c: '#8E5F31', w: 2 }) + pan(cx - arm, py - dy, l) + pan(cx + arm, py + dy, r);
  const id = (s) => (s.k ? `${s.n}:${s.k}` : `k:${s.cubes}`); return svgA(w, h, b, `data-pm-bal="${id(l)}|${id(r)}|${tilt}"`);
};
const uno = (k) => ({ k, n: 1 });
const pesad = (k) => (PS[k][3] === 'f' ? 'pesada' : 'pesado');
const forte = (a, b) => PS[a][4] >= 4 * PS[b][4];
PAGES['G1-911'] = {
  mode: 'balanca', title: 'Mais pesado ou mais leve? A balança de dois pratos',
  how: {
    1: 'Antes da ficha, os alunos seguram duas coisas de verdade, uma em cada mão: qual pesa mais? Depois olhem a balança: o prato com a coisa mais pesada desce. Se os pratos ficam na mesma altura, as duas coisas pesam o mesmo. O aluno circula as palavras que completam a frase.',
    2: 'As duas balanças comparam três coisas. A coisa que aparece nas duas balanças ajuda a achar a ordem. O aluno escreve 1 ao lado da mais leve, 2 ao lado da que fica no meio e 3 ao lado da mais pesada.',
    3: 'Olhem juntos as duas balanças e digam em voz alta o que elas mostram. Depois leia as frases com a turma: o aluno circula V se a frase é verdadeira e F se é falsa. Embaixo, ele conta os cubinhos e escreve quantos faltam no prato da direita para os pratos ficarem na mesma altura. Todos os cubinhos pesam o mesmo.',
  },
  need: { 1: 'Uma balança de dois pratos, ou um cabide com duas sacolas iguais, e algumas coisas para pesar.', 2: 'Uma balança de dois pratos, ou um cabide com duas sacolas iguais, e três coisas para pesar.', 3: 'Uma balança de dois pratos, ou um cabide com duas sacolas iguais, e cubinhos todos iguais.' },
  know: { 1: 'Uma coisa pequena pode pesar mais que uma grande: vale o que a balança mostra, não o tamanho do desenho. Na matemática, o que a balança compara se chama massa.', 2: 'As balanças desta ficha são desenhos. Na sala, duas frutas do mesmo tipo podem ter pesos diferentes. Na matemática, o que a balança compara se chama massa.', 3: 'Na ficha, duas coisas pequenas pesam o mesmo que uma grande: é assim nestas balanças. Na sala, experimentem e vejam. Na matemática, o que a balança compara se chama massa.' },
  talk: { 1: 'Você conhece uma coisa pequena que pesa mais que uma coisa grande?', 2: 'É preciso pesar também a mais leve com a mais pesada? Por que não?', 3: 'O que acontece se você tira um cubinho de cada prato?' },
  fn(lv) {
    const ks = Object.keys(PS);
    if (lv === 1) {
      const kind = [[1, 0, 2, 0, 1, 1], [0, 2, 1, 0, 2, 1], [2, 1, 0, 1, 0, 0], [0, 1, 1, 2, 0, 2], [1, 2, 0, 0, 1, 2]][cp()], eq = [[0], [3, 4], [1], [6, 5], [2, 0]][cp()].map((q) => B.IGUAIS[q]);   // 0 the left one is heavier, 1 lighter, 2 the same
      let e = 0; const pa = kind.map((k) => (k === 2 ? eq[e++] : null)), used = {}; eq.flat().forEach((x) => { used[x] = (used[x] || 0) + 1; });
      const Q = until(() => { const n = { ...used }, out = []; for (let i = 0; i < 6; i++) { if (pa[i]) { out.push([...pa[i], 2]); continue; } const L = ks.filter((x) => (n[x] || 0) < 2), a = pick(L), b = pick(L); if (a === b || !(kind[i] ? forte(b, a) : forte(a, b))) return null; n[a] = (n[a] || 0) + 1; n[b] = (n[b] || 0) + 1; if (n[a] > 2 || n[b] > 2) return null; out.push([a, b, kind[i]]); } return new Set(out.map((x) => x[0])).size === 6 && new Set(out.map((x) => x.slice(0, 2).sort().join())).size === 6 ? out : null; }, 'balanças'), at = spots(6, 2);
      return { html: [part('Olhe a balança. Circule as palavras certas.', () => cols(Q.map(([a, b, k], i) => { const l = lab(i), all = [`é mais ${pesad(a)} que ${PS[b][2]}`, `é mais leve que ${PS[b][2]}`, `pesa o mesmo que ${PS[b][2]}`], r = all[k], w = k === 2 ? all[(page().v + i) % 2] : (page().v + i) % 3 === 0 ? all[2] : all[1 - k]; page().printed.push(up(PS[a][2])); return card(`<div style="display:flex;flex-direction:column;gap:6px;width:100%;align-items:center"><div style="display:flex;width:100%">${l}<div style="flex:1;display:flex;justify-content:center;line-height:0">${balanca(uno(a), uno(b), [-1, 1, 0][k], 226, 97)}</div></div><div data-pm-subj="${a}" style="font-weight:800;font-size:18px;line-height:22px">${up(PS[a][2])} …</div>${choice(seat(r, [w], at[i]), r, { stack: 1, fs: 16, key: `${PS[a][2]} ${r}`, fact: { t: 'peso' } })}</div>`, { h: 218 }); }), 2))] };
    }
    if (lv === 2) {
      const TR = until(() => { const L = many(3, () => { const t = mix(ks).slice(0, 3).sort((a, b) => PS[a][4] - PS[b][4]); return forte(t[1], t[0]) && PS[t[2]][4] >= 2.4 * PS[t[1]][4] ? t : null; }, (t) => [t[2], 'm' + t[1], 'l' + t[0]]), n = {}; L.flat().forEach((x) => { n[x] = (n[x] || 0) + 1; }); return Math.max(...Object.values(n)) < 2 ? L : null; }, 'trios'), ord = [[1, 0, 2], [2, 0, 1], [0, 2, 1], [1, 2, 0], [2, 1, 0]];
      return { html: [part('Escreva 1 na coisa mais leve, depois 2 e 3.', () => TR.map((t, i) => { const l = lab(i), f = [(page().v + i) % 2, (page().v + i * 2 + 1) % 3 > 0 ? 1 : 0], pr = (page().v + i) % 2 ? [[t[2], t[1]], [t[1], t[0]]] : [[t[1], t[0]], [t[2], t[1]]], O = ord[(cp() + i * 2) % 5].map((j) => t[j]); note(`1 ${PS[t[0]][1]}, 2 ${PS[t[1]][1]}, 3 ${PS[t[2]][1]}`); return card(`${l}<div style="display:flex;flex-direction:column;gap:8px;align-items:center;flex:1"><div style="display:flex;gap:26px;line-height:0">${pr.map(([h, q], j) => (f[j] ? balanca(uno(h), uno(q), -1, 262, 126) : balanca(uno(q), uno(h), 1, 262, 126))).join('')}</div><div${fact({ t: 'trio' })} style="display:flex;gap:16px">${O.map((x) => `<span data-pm-own="${x}" style="display:flex;align-items:center;gap:6px">${pic(PS[x][0], 44)}${wt(PS[x][1], 16)}${box(String(t.indexOf(x) + 1), { w: 44, h: 44, round: 1 })}</span>`).join('')}</div></div>`, { h: 224 }); }))] };
    }
    const [s, g, h] = B.DUPLAS[cp()], S = PS[s], G = PS[g], H = PS[h], dois = (x, n) => `${n === 2 ? (x[3] === 'f' ? 'duas' : 'dois') : n === 3 ? 'três' : 'quatro'} ${x[5]}`;
    const V = [`${up(H[6])} é mais ${pesad(h)} que ${S[6]}.`, `${up(S[6])} é mais leve que ${G[6]}.`, `${up(dois(G, 2))} pesam o mesmo que ${dois(S, 4)}.`, `${up(dois(S, 3))} pesam mais que ${G[6]}.`, `${up(G[6])} pesa mais que ${S[6]}.`];
    const Fa = [`${up(dois(S, 2))} pesam mais que ${G[6]}.`, `${up(S[6])} pesa o mesmo que ${G[6]}.`, `${up(G[6])} é mais ${pesad(g)} que ${H[6]}.`, `${up(S[6])} pesa mais que ${H[6]}.`, `${up(dois(G, 2))} pesam o mesmo que ${dois(S, 2)}.`];
    const pat = [[1, 0, 0, 1], [0, 1, 1, 0], [0, 1, 0, 0], [1, 0, 1, 1], [0, 0, 1, 1]][cp()], nv = pat.filter(Boolean).length, a = deal(V, nv, 'v'), b = deal(Fa, 4 - nv, 'f'), Q = pat.map((x) => (x ? a : b).pop()), CB = [[[7, 4], [9, 7]], [[8, 3], [6, 5]], [[5, 1], [10, 7]], [[9, 3], [8, 6]], [[7, 6], [10, 5]]][cp()];
    return { html: [
      part('Olhe bem as duas balanças.', () => { page().printed.push(`${dois(S, 2)}, ${G[6]}`, `${G[6]}, ${H[6]}`); return card(`<div style="display:flex;justify-content:space-around;width:100%;line-height:0">${balanca({ k: s, n: 2 }, uno(g), 0, 286, 122)}${cp() % 2 ? balanca(uno(g), uno(h), 1, 286, 122) : balanca(uno(h), uno(g), -1, 286, 122)}</div>`, { h: 144 }); }),
      part('O que elas mostram? Circule V (verdadeiro) ou F (falso).', () => Q.map((x, i) => card(`${lab(i)}${text(x, { w: 450 })}${QC}${choice(['V', 'F'], pat[i] ? 'V' : 'F', { fs: 19, gap: 12, minW: 56, fact: { t: 'dizem' } })}`, { h: 58 }))),
      part('Quantos cubinhos faltam no prato da direita para os dois ficarem na mesma altura?', () => cols(CB.map(([l0, r0], i) => { const l = lab(i); note(`${l0} − ${r0} = ${l0 - r0}`); return card(`${l}<div style="flex:1;display:flex;justify-content:center;line-height:0">${balanca({ cubes: l0 }, { cubes: r0 }, -1, 200, 104)}</div>${box(String(l0 - r0), { w: 52, h: 48, fact: { t: 'cubinhos' } })}`, { h: 126 }); }), 2)),
    ] };
  },
};

/* ------------------------------------------------------------------ K-885 */
const VS = B.VASOS, XI = B.XICARAS;
const vaso = (p, px, k) => (/^dm:/.test(p) ? VA.vessel(p.slice(3), px).replace('<svg', `<svg data-pm-vessel="${k}"`) : `<span data-pm-vessel="${k}" style="line-height:0">${pic(p, px)}</span>`);
/** the two vessels of a pair in the sizes they have, the small one never too small to see */
const parVaso = (ks, k, max) => { const mx = Math.max(...ks.filter((q) => q !== 'colher').map((q) => VS[q][3])); return vaso(VS[k][0], k === 'colher' ? 60 : Math.max(58, Math.round(max * VS[k][3] / mx)), k); };
const xic = (n, o = {}) => A.bekers(n, { s: 0.82, per: 6, of: 6, ...o }).replace('<svg', `<svg data-pm-cups="${n}"`);
/** a small glass of water (level 3) */
const copos = (n, per = 4) => { const c = 27, h = 32, r = Math.ceil(n / per); return svg(per * c + 4, r * h + 3, Array.from({ length: n }, (_, i) => { const x = 3 + (i % per) * c, y = 2 + Math.floor(i / per) * h; return `<path d="M${x} ${y} L${x + 3} ${y + 26} H${x + 16} L${x + 19} ${y} Z" fill="#9CD0EE" stroke="#4C5B68" stroke-width="2" stroke-linejoin="round"/><path d="M${x + 1} ${y + 5} H${x + 18}" stroke="#3D88BC" stroke-width="1.8"/>`; }).join(''), { attr: ` data-pm-cups="${n}"` }); };
PAGES['K-885'] = {
  mode: 'onde-cabe-mais', title: 'Onde cabe mais? Comparar a capacidade',
  how: {
    1: 'Diga à turma: imaginem que os dois estão cheios de água. O aluno circula onde cabe mais e, embaixo, onde cabe menos. Depois confiram com água: encham o menor e despejem no maior. Se ainda sobrar lugar, no segundo cabe mais.',
    2: 'Cada recipiente cheio foi despejado em xícaras iguais. O aluno conta as xícaras, escreve o número e depois numera: 1 onde cabe menos, 4 onde cabe mais. As perguntas de baixo se respondem com os números que ele escreveu.',
    3: 'A água de cada recipiente foi despejada em copos iguais. O aluno conta os copos, escreve os números e circula onde cabe mais. Um recipiente alto engana: quem decide são os copos. No último exercício ele desenha para descobrir: primeiro os recipientes menores, depois os copos de cada um.',
  },
  need: { 1: 'Água, uma caneca, uma tigela e uma jarra. Faça perto da pia ou lá fora.', 2: 'Água, uma xícara e dois recipientes para encher. Faça perto da pia ou lá fora.', 3: 'Água, dois recipientes, um alto e um baixo, e copos iguais. Faça perto da pia ou lá fora.' },
  know: { 1: 'Use sempre recipientes de plástico ou de metal. Depois da aula, a água serve para regar as plantas.', 2: 'O número só vale para comparar se a xícara é sempre a mesma e está sempre cheia. Os números são os desta ficha: um bule ou uma panela de verdade podem ser maiores ou menores.', 3: 'Capacidade é o quanto cabe dentro. Ela não depende só da altura: a largura também conta.' },
  talk: { 1: 'O que você usaria para encher um balde: a colher, a caneca ou a jarra? Por quê?', 2: 'Por que as xícaras precisam ser todas iguais?', 3: 'Como pode caber mais água em um recipiente baixo do que em um alto?' },
  fn(lv) {
    if (lv === 1) {
      const S = B.PARES[cp()], at = [[0, 1, 1, 0, 1, 0], [1, 0, 1, 0, 0, 1], [0, 0, 1, 1, 0, 1], [1, 1, 0, 0, 1, 0], [1, 0, 0, 1, 0, 0]][cp()], ask = (i) => (i < 4 ? 'max' : 'min');
      const c = ([a, b], i) => { const l = lab(i), r = ask(i) === 'max' ? a : b, o = seat(r, [r === a ? b : a], at[i]); return card(`${l}${pics(o.map((k) => ({ w: VS[k][4], right: k === r, html: parVaso([a, b], k, 120) })), { w: 132, h: 172, gap: 10, key: VS[r][1], fact: { t: 'cabe', q: ask(i) } })}`, { h: 192, st: 'padding:6px 8px;gap:6px' }); };
      return { html: [part('Onde cabe mais água? Circule.', () => cols(S.slice(0, 4).map(c), 2)), part('Agora circule onde cabe menos água.', () => cols(S.slice(4).map((x, i) => c(x, i + 4)), 2))] };
    }
    if (lv === 2) {
      const C = B.CONTAGEM[cp()], N = Object.fromEntries(C.l), so = C.l.slice().sort((a, b) => a[1] - b[1]).map((x) => x[0]), [a, b] = C.mais, [c, d] = C.juntos;
      return { html: [
        part('Quantas xícaras de água cabem? Conte e escreva.', () => [`<div style="display:flex;padding:0 12px;gap:10px"><span style="flex:1"></span>${th('xícaras', 70)}${th('1, 2, 3, 4', 84)}</div>`].concat(C.l.map(([k, n], i) => { const l = lab(i); page().printed.push(up(XI[k][1]), 'xícaras'); note(`${n} xícaras, número ${so.indexOf(k) + 1}`); return card(`${l}<div style="width:92px;display:flex;justify-content:center;line-height:0">${vaso(XI[k][0], { tigela: 60, pote: 68, bule: 76, jarra: 80, chaleira: 84, panela: 90 }[k], k)}</div>${text(up(XI[k][1]), { w: 102 })}<div style="flex:1;line-height:0">${xic(n)}</div><span style="width:70px;display:flex;justify-content:center">${box(String(n), { w: 58, h: 46, fact: { t: 'conta-x' } })}</span><span style="width:84px;display:flex;justify-content:center">${box(String(so.indexOf(k) + 1), { w: 46, h: 46, round: 1, fact: { t: 'ordem' } })}</span>`, { h: 98, st: 'padding:4px 12px' }); })), { gap: 7 }),
        part('Agora numere os círculos: 1 onde cabe menos, 4 onde cabe mais.', () => []),
        part('Use os seus números e responda.', () => [[`Quantas xícaras cabem a mais ${XI[a][2]} do que ${XI[b][2]}?`, N[a] - N[b], `${N[a]} − ${N[b]}`], [`${up(XI[c][1])} e ${XI[d][1]} estão ${/^a /.test(XI[c][1]) && /^a /.test(XI[d][1]) ? 'cheias. Quantas xícaras enchemos com as duas' : 'cheios. Quantas xícaras enchemos com os dois'}?`, N[c] + N[d], `${N[c]} + ${N[d]}`]].map(([q, k, calc], i) => { const l = lab(i); note(`${calc} = ${k}`); return card(`${l}${text(q, { w: 520 })}${QC}${box(String(k), { w: 58, h: 44, fact: { t: 'pergunta' } })}`, { h: 62 }); })),
      ] };
    }
    const high = ['hoog', 'smal', 'glas'], low = ['breed', 'schaal', 'pot'], vis = (k, n) => A.water(k, 0.97, 25 * Math.cbrt(n / A.volume(k)), {}), kind = [[0, 1, 2], [1, 2, 0], [2, 1, 1], [1, 0, 1], [0, 2, 1]][cp()], at = [[0, 1, 1], [1, 0, 1], [0, 0, 1], [1, 0, 0], [1, 1, 0]][cp()];   // 0 the tall one holds more, 1 the low one, 2 the same
    // a row in which the LOW vessel holds more gets a really tall one beside a really low one (the last of each list, "glas" and "pot", stand almost level)
    const baixoVence = (list, salt, n) => { const good = deal(list.slice(0, n), n, salt), out = kind.map((k) => (k === 1 ? good.pop() : null)), rest = mix([...good, ...list.slice(n)]); return out.map((x) => x || rest.pop()); };
    const N = many(3, (i) => { const a = ri(5, 8), d = pick([1, 2, 3]); return kind[i] === 2 ? [a, a] : [a, a - d]; }, (x) => x.join() ), H = baixoVence(high, 'altos', 2), L = baixoVence(low, 'baixos', 2), [s, m, n, big, mid] = B.ENCHER[cp()], unit = /xícaras/.test(s) ? 'xícaras' : /copos/.test(s) ? 'copos' : 'jarras';
    return { html: [
      part('Quantos copos de água cabem? Escreva. Onde cabe mais? Circule.', () => N.map(([x, y], i) => { const l = lab(i), k = kind[i], t = k === 0 ? [H[i], x] : [H[i], k === 1 ? y : x], b = k === 0 ? [L[i], y] : [L[i], x], o = at[i] ? [b, t] : [t, b], r = k === 2 ? 'igual' : o[0][1] > o[1][1] ? 'A' : 'B'; note(`${o[0][1]} e ${o[1][1]} copos: ${r === 'igual' ? 'cabe igual nos dois' : 'cabe mais no ' + r}`); return card(`${l}${o.map(([v, q], j) => `<div style="display:flex;align-items:center;gap:4px;width:246px;line-height:0">${AB('AB'[j])}<div style="width:98px;height:126px;display:flex;align-items:flex-end;justify-content:center">${vis(v, q)}</div><div style="display:flex;flex-direction:column;align-items:center;gap:5px">${copos(q)}${box(String(q), { w: 52, h: 38, fact: { t: 'conta-x' } })}</div></div>`).join('')}${QC}${choice(['A', 'B', 'igual'], r, { stack: 1, fs: 16, minW: 62, nokey: 1, fact: { t: 'copos' } })}`, { h: 140, st: 'padding:5px 8px;gap:4px' }); })),
      part('Desenhe e descubra.', () => { note(`${Array(m).fill(n).join(' + ')} = ${m * n} ${unit}`); return card(`<div style="display:flex;flex-direction:column;gap:6px;width:100%"><div style="display:flex;align-items:center;gap:8px">${text(`${s} ${unit === 'copos' ? 'Quantos' : 'Quantas'} ${unit} ${/^(bacia|panela)$/.test(big) ? 'a' : 'o'} ${big} enche?`, { w: 520 })}${QC}${box(String(m * n), { w: 58, h: 44, fact: { t: 'vezes' } })}</div>${draw(646, 112)}</div>`, { h: 182, st: 'padding:6px 12px' }); }),
    ] };
  },
};
module.exports = { PAGES };
