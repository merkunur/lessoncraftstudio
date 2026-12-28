/** _da-math-k1-g1-a.js: pages of 1. klasse, part a (batch da-math-k1): G1-988, G1-673, G1-989, G1-914, G1-916, G1-674, G1-677. Kit: _da-math-k1-kit.js. */
'use strict';
const K = require('./_da-math-k1-kit.js');
const { walk, grid2, T, W, NB, A, D, D4, SK, SP, part, lab, card, cols, col, row, text, read, fact, box, eq, choice, pics, lines, draw, svg, tx, flex, colm, rows, look, num, nOpt, pic, pOpt, dOpt, spots, yesNo, near, numOpts, deal, ri, pick, mix, seat, until, many, THING, n1, w1, ord, NUMS, note, say, page, up, kid, KIDS } = K;
const { solid } = require('./_da-math-k1-k-a.js');
const INK = T.ink, CO = T.coral, GR = '#8FB3C9';
const PAGES = {};
const mid = (html, st = '') => `<div style="display:flex;align-items:center;justify-content:center;line-height:0;${st}">${html}</div>`;

/* ------------------------------------------------------------------ the squared exercise book */
const dgl = () => { const { FORMS, BOX } = require('../../../data/tracing/digit-strokes.js'); return { F: FORMS.dutch, B: BOX }; };
/** the strokes of a digit in a square with its corner at x, y; how: ok | mirror | lying | big | small */
const glyph = (d, x, y, s, o = {}) => {
  const { F, B } = dgl(), how = o.how || 'ok', k = (how === 'big' ? 1.72 : how === 'small' ? 0.42 : 0.86) * s / B.h, w = B.w * k, h = B.h * k, ox = x + (s - w) / 2, oy = how === 'small' ? y + s * 0.06 : y + (s - h) / 2;
  const tr = how === 'mirror' ? `translate(${(ox + w).toFixed(2)} ${oy.toFixed(2)}) scale(${(-k).toFixed(4)} ${k.toFixed(4)})` : how === 'lying' ? `rotate(90 ${x + s / 2} ${y + s / 2}) translate(${ox.toFixed(2)} ${oy.toFixed(2)}) scale(${k.toFixed(4)})` : `translate(${ox.toFixed(2)} ${oy.toFixed(2)}) scale(${k.toFixed(4)})`;
  return `<g transform="${tr}" fill="none" stroke="${o.c || INK}" stroke-width="${(o.sw || 3.4) / k}" stroke-linecap="round" stroke-linejoin="round"${o.dash ? ` stroke-dasharray="${1 / k} ${6 / k}"` : ''}>${F[d].map((q) => `<path d="${q.d}"/>`).join('')}</g>` + (o.dot ? (() => { const m = /M ([\d.]+) ([\d.]+)/.exec(F[d][0].d); return `<circle cx="${(ox + m[1] * k).toFixed(1)}" cy="${(oy + m[2] * k).toFixed(1)}" r="3.6" fill="${CO}"/>`; })() : '');
};
const signIn = (c, x, y, s) => { const m = x + s / 2, n = y + s / 2, r = s * 0.24, L = (a, b, e, f) => `<path d="M${a} ${b} L${e} ${f}" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>`; return c === '+' ? L(m - r, n, m + r, n) + L(m, n - r, m, n + r) : c === '−' ? L(m - r, n, m + r, n) : L(m - r, n - r * 0.45, m + r, n - r * 0.45) + L(m - r, n + r * 0.45, m + r, n + r * 0.45); };
const sq = (x, y, s) => `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="#FFFFFF" stroke="${GR}" stroke-width="1.6"/>`;
/** a strip of n squares; cells = [{ d | c, how, c, dash, dot }] */
const strip = (n, s, cells = [], o = {}) => svg(n * s + 4, s + 4, Array.from({ length: n }, (_, i) => sq(2 + i * s, 2, s)).join('') + cells.map((c, i) => (c === null || c === undefined ? '' : typeof c === 'object' ? glyph(c.d, 2 + i * s, 2, s, c) : /\d/.test(c) ? glyph(c, 2 + i * s, 2, s) : signIn(c, 2 + i * s, 2, s))).join(''), { attr: o.attr || '' });
/** one digit in the middle of three squares: a digit that is too big runs into its neighbours */
const inBook = (d, how, s = 40) => svg(3 * s + 4, s * 1.8, [0, 1, 2].map((i) => sq(2 + i * s, s * 0.4, s)).join('') + glyph(d, 2 + s, s * 0.4, s, { how }), { attr: ` data-dm-digit="${d}" data-dm-how="${how}"` });
const wr = (n, s, key) => `<div data-dm-write="1" data-dm-key="${key}" style="line-height:0">${strip(n, s)}</div>`;
const HOW = { ok: 'rigtigt', mirror: 'spejlvendt', lying: 'væltet', big: 'for stort', small: 'for lille' };
/** the five digits of each copy: 1 + 2 and 3 + 4 give all ten (fix round) */
const CIFRE = { 1: [6, 4, 9, 0, 5], 2: [3, 8, 1, 7, 2], 3: [8, 1, 9, 4, 7], 4: [3, 0, 6, 2, 5], 5: [7, 3, 9, 1, 5] };
PAGES['G1-988'] = {
  mode: 'ternet-haefte', title: 'Skriv tallene 0 til 9 i et ternet hæfte',
  how: {
    1: 'Skriv først tallene stort i luften og på tavlen. Barnet sætter ring om det tal, der er skrevet rigtigt i feltet, og skriver så selv tal i felterne. Den orange prik viser, hvor blyanten begynder. Arket øver fem af tallene. De andre fem øver barnet i hæftet på samme måde.',
    2: 'Barnet fylder talrækkerne ud og skriver regnestykkerne af: ét tegn i hvert felt. Der er et par felter for meget, så barnet selv må finde ud af, hvor mange der skal bruges.',
    3: 'I hvert regnestykke er der ét felt, der ikke er godt nok. Barnet sætter ring om det og skriver regnestykket rigtigt i felterne nedenunder. Læs til sidst otte tal op.',
  },
  need: 'En blyant og et ternet hæfte, hvor I kan øve videre på samme måde.',
  know: 'Et tal fylder ét felt, og plus, minus og lighedstegn får hver sit felt. I modellen har ettallet en kort streg op, og syvtallet har ingen tværstreg. Et ettal uden streg og et syvtal med tværstreg er også rigtige.',
  talk: { 1: 'Hvilket tal er sværest for dig? Hvor begynder det?', 2: 'Hvorfor er det lettere at regne, når tallene står i hver sit felt?', 3: 'Hvilken fejl er sværest at få øje på?' },
  fn(lv) {
    const S = 36;
    if (lv === 1) {
      const L = deal([2, 3, 4, 5, 6, 7, 9], 4, 'numero'), at = spots(4, 3), W0 = [['mirror', 'big'], ['lying', 'mirror'], ['small', 'mirror'], ['big', 'mirror']], R = CIFRE[page().v] || deal([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], 5, 'rivi', false);
      return { html: [
        part('Hvilket tal er skrevet rigtigt? Sæt ring om det.', () => cols(L.map((d, i) => card(lab(i) + pics(seat('ok', mix(W0[(i + page().v) % 4]), at[i]).map((h) => ({ w: HOW[h], right: h === 'ok', html: inBook(d, h, 36) })), { h: 72, gap: 10, st: 'flex:1', key: `${d}: ${['det første', 'det midterste', 'det sidste'][at[i]]}`, fact: { t: 'digit' } }), { h: 86 })), 1, 8)),
        part('Skriv det samme tal i alle felterne.', () => { note('barnets egen skrift: ét tal i hvert felt'); return col(R.map((d) => `<div data-dm-task="1" data-dm-model="${d}" style="line-height:0">${strip(16, 41, [{ d, dot: 1 }, { d, c: '#B9C6D2', dot: 1 }, { d, c: '#B9C6D2', dot: 1 }])}</div>`), 9); }, { gap: 8 }),
      ] };
    }
    if (lv === 2) {
      const a = ri(0, 1), open = many(4, () => ri(1, 8)).sort(), down = many(5, () => ri(1, 8)).sort(), seq = (f, op) => Array.from({ length: 10 }, (_, i) => { const x = f(i); return op.includes(i) ? null : x; });
      const C = many(4, (i) => { const p = i % 2 === a, x = p ? ri(1, 8) : ri(3, 9), y = p ? ri(1, 9 - x) : ri(1, x - 1); return [x, p ? '+' : '−', y, p ? x + y : x - y]; }), Q = many(4, () => ri(3, 9)), F = deal(['kogle', 'aeble', 'bold', 'blad', 'blomst', 'agern', 'fisk', 'jordbaer'], 4, 'billede');
      return { html: [
        part('Fyld talrækkerne ud: forlæns og baglæns.', () => [[seq((i) => i, open), open.map((i) => i)], [seq((i) => 9 - i, down), down.map((i) => 9 - i)]].map(([s, k], i) => { const l = lab(i); note(k.join(', ')); return row([l, `<div data-dm-write="1" data-dm-key="${k.join()}" data-dm-fact='${JSON.stringify({ t: 'seq', s })}' style="line-height:0">${strip(10, 56, s)}</div>`], 14); })),
        part('Skriv regnestykket af. Skriv ét tegn i hvert felt. Der må gerne være tomme felter til sidst.', () => cols(C.map((c, i) => card(`${lab(i)}<div style="display:flex;flex-direction:column;gap:9px">${eq(`${c[0]} ${c[1]} ${c[2]} = ${c[3]}`)}${wr(7, S, c.join(''))}</div>`, { h: 104 })), 2)),
        part('Tæl billederne. Skriv tallet i feltet.', () => cols(F.map((k, i) => { const l = lab(i); note(String(Q[i])); return card(l + mid(A.many(THING[k][0], Q[i], { per: 5, s: 34, gx: 4 }).replace('<svg', `<svg data-dm-n="${Q[i]}"`), 'flex:1') + wr(1, 46, Q[i]), { h: 92 }); }), 2)),
      ] };
    }
    const KIN = ['mirror', 'big', 'small', 'two'], ks = deal(KIN.concat(KIN), 4, 'virhe');
    const C = many(4, (i) => { const p = (i + page().v) % 2, x = p ? ri(2, 7) : ri(4, 9), y = p ? ri(2, 9 - x) : ri(2, x - 1); const z = p ? x + y : x - y, bad = [0, 2, 4].filter((j) => [2, 3, 4, 5, 6, 7, 9].includes([x, 0, y, 0, z][j])); return bad.length && y > 1 ? [[x, p ? '+' : '−', y, '=', z], ks[i] === 'two' ? pick([0, 2]) : pick(bad)] : null; }, (x) => x[0].join());
    const nm = deal(KIDS.map((k) => k + 's'), 1, 'nimi')[0], Lx = many(8, () => ri(0, 9)), own = page().v % 2;
    const strip2 = (c, b, kind) => { const cell = c.map((x, j) => ({ x, how: j === b && kind !== 'two' ? kind : 'ok' })), g = [], wd = []; cell.forEach((q, j) => { if (kind === 'two' && j === b + 1) return; g.push([q, kind === 'two' && j === b ? cell[j + 1] : null, j]); }); void wd; return `<div data-dm-item="q" data-dm-need="1" data-dm-fact='{"t":"book"}' style="display:flex;line-height:0">${g.map(([q, q2, j]) => { const s = 50, bad = j === b; const ch = (z, x, ss, y = 2) => (typeof z.x === 'number' ? glyph(z.x, x, y, ss, { how: z.how, sw: 3.2 }) : signIn(z.x, x, y, ss)); return `<span data-dm-opt="${j + 1}. felt" data-dm-right="${bad ? 1 : 0}" style="display:inline-block;width:${s}px;height:${s + 30}px;overflow:visible">${svg(s, s + 30, `<g transform="translate(0 13)">${sq(0.8, 2, s)}</g><g transform="translate(0 13)">${q2 ? ch(q, -3, s * 0.72, 9) + ch(q2, s * 0.42, s * 0.6, 12) : ch(q, 0, s)}</g>`)}</span>`; }).join('')}<span style="width:1.6px;height:50px;margin-top:15px;background:${GR}"></span></div>`; };
    return { html: [
      part(`${nm} hæfte: Hvilket felt er ikke skrevet rigtigt? Sæt ring om det. Skriv regnestykket rigtigt.`, () => cols(C.map(([c, b], i) => { const l = lab(i); note(`${c.join(' ')} (${{ mirror: `${c[b]} er spejlvendt`, big: `${c[b]} er for stort`, small: `${c[b]} er for lille`, two: 'to tegn står i samme felt' }[ks[i]]})`); return card(`${l}<div style="display:flex;flex-direction:column;gap:7px">${strip2(c, b, ks[i])}${wr(6, 43, c.join(''))}</div>`, { h: 166 }); }), 2)),
      part('Skriv de tal, din lærer siger.', () => { say('Læs tallene op ét ad gangen: ' + Lx.map((x) => NUMS[x]).join(', ') + '.'); note(Lx.join(', ')); return row([`<div data-dm-write="1" data-dm-key="${Lx.join()}" style="line-height:0">${strip(8, 72)}</div>`]); }),
      part(own ? 'Find på to regnestykker, og skriv dem i felterne. Der må gerne være tomme felter til sidst.' : 'Skriv to regnestykker, der giver det samme. Der må gerne være tomme felter til sidst.', () => { note('barnets egne regnestykker'); return cols([0, 1].map((i) => `<div data-dm-own="1" style="line-height:0">${strip(7, 46)}</div>`), 2); }),
    ] };
  },
};

/* ------------------------------------------------------------------ G1-673 */
const plateOf = (k, n, px = 104) => A.plate(THING[k][0], n, px).replace('<svg', `<svg data-dm-n="${n}"`);
const ALLAT = ['aeble', 'kiks', 'jordbaer', 'banan', 'gulerod', 'paere'];
/** the statements of copies 3 to 5, so that no copy says again what two others say (fix round) */
const CLM5 = {
  3: [['5 − 0 og 5 + 0 giver det samme.', 1], ['Tallet 0 er større end tallet 1.', 0], ['Når man trækker 3 fra 3, er svaret 3.', 0], ['0 + 0 giver 0.', 1]],
  4: [['Når man lægger nul til 8, er svaret 8.', 1], ['Når man lægger nul til 4, er svaret nul.', 0], ['9 − 0 og 0 + 9 giver det samme.', 1], ['Når man lægger nul til et tal, bliver tallet én større.', 0]],
  5: [['Når man trækker et tal fra sig selv, er svaret nul.', 1], ['4 − 4 og 4 + 0 giver det samme.', 0], ['Når man trækker nul fra 7, er svaret 7.', 1], ['0 + 6 er mindre end 6.', 0]],
};
PAGES['G1-673'] = {
  mode: 'nul', title: 'Nul i et regnestykke',
  how: {
    1: 'Vis det først med knapper: Der ligger fem knapper. Tag alle fem væk. Nu er der nul tilbage. Barnet bruger billederne og fylder regnestykkerne ud.',
    2: 'Barnet skriver de tal, der mangler, og finder det regnestykke, der passer til historien. Bed barnet fortælle, hvad nullet betyder i historien.',
    3: 'Læs sætningen sammen. Barnet afgør, om den er rigtig eller forkert, og sætter ring om svaret. Barnet kan prøve sætningen af med et regnestykke, det selv vælger.',
  },
  need: 'En blyant og ti knapper.',
  know: { 1: 'Nul betyder, at der ikke er nogen.', 2: 'Når man trækker nul fra et tal, ændrer tallet sig ikke. Når man trækker et tal fra sig selv, er svaret nul.', 3: 'Nul ændrer ikke tallet, hverken når man lægger det til, eller når man trækker det fra. Når man trækker et tal fra sig selv, er svaret nul.' },
  talk: { 1: 'Hvad betyder nul æbler?', 2: 'Fortæl en historie til regnestykket 6 − 0.', 3: 'Hvordan vil du forklare nul til en lillebror eller lillesøster?' },
  fn(lv) {
    const ks = ALLAT;
    if (lv === 1) {
      const N = deal([2, 3, 4, 5, 6], 4, 'n'), F = deal(ks, 4, 'k'), sw = page().v % 2, G = [['+', N[0], 0], ['+', 0, N[1]], ['−', N[2], N[2]], ['−', N[3], 0]].map((x, i) => [...x, F[i]]), O = mix(G);
      const S = mix([...many(4, () => { const a = ri(1, 9); return pick([[a, '−', a], [a, '+', 0], [0, '+', a], [a, '−', 0]]); }), ...many(4, () => { const a = ri(3, 9), b = ri(1, a - 1); return [a, '−', b]; })]);
      void sw;
      return { html: [
        part('Se på billedet, og fyld regnestykket ud.', () => cols(O.map(([op, a, b, k], i) => { const l = lab(i); return card(`${l}<div style="display:flex;flex-direction:column;align-items:center;gap:8px;flex:1">${op === '+' ? flex([plateOf(k, a, 112), plateOf(k, b, 112)], 10) : `<div style="line-height:0">${crossed(k, a, b)}</div>`}${eq(`${a} ${op} ${b} = [${op === '+' ? a + b : a - b}]`, { fact: { t: 'pic' } })}</div>`, { h: 184 }); }), 2)),
        part('Regn.', () => cols(S.map(([a, o, b], i) => card(lab(i) + eq(`${a} ${o} ${b} = [${o === '+' ? a + b : a - b}]`), { h: 54 })), 2)),
      ] };
    }
    if (lv === 2) {
      const M = deal([['a', 0], ['b', 0], ['c', 0], ['d', 0], ['e', 0], ['f', 0]], 6, 'm').map(([m]) => { const n = ri(3, 10); return { a: `${n} − [${n}] = 0`, b: `[0] + ${n} = ${n}`, c: `${n} − [0] = ${n}`, d: `${n} + [0] = ${n}`, e: `[${n}] − ${n} = 0`, f: `[${n}] + 0 = ${n}` }[m]; });
      const TL = deal([[(n, k) => `I skålen ligger der ${w1(k, n)}. Ingen tager af dem.`, '−0'], [(n, k) => `I skålen ligger der ${w1(k, n)}. Børnene spiser dem alle sammen.`, '−n'], [(n, k) => `Skålen er tom. Så lægger Freja ${w1(k, n)} i den.`, '0+'], [(n, k) => `I kurven ligger der ${w1(k, n)}. Der kommer ikke flere i.`, '+0']], 3, 'historie'), at = spots(3, 3), N = many(3, () => ri(4, 9)), F = deal(ks, 3, 'k');
      const calc = (n, m) => ({ '−0': `${n} − 0`, '−n': `${n} − ${n}`, '0+': `0 + ${n}`, '+0': `${n} + 0` })[m];
      return { html: [
        part('Skriv det tal, der mangler.', () => cols(M.map((m, i) => card(lab(i) + eq(m), { h: 60 })), 2)),
        part('Hvilket regnestykke passer til historien? Sæt ring om det, og regn.', () => TL.map(([f, m], i) => { const n = N[i], l = lab(i), wrong = { '−0': [`${n} − ${n}`, `${n} − 1`], '−n': [`${n} − 0`, `${n} − 1`], '0+': [`${n} − ${n}`, `${n} + 1`], '+0': [`${n} − ${n}`, `${n} + 1`] }[m], r = calc(n, m), ans = m === '−n' ? 0 : n; return card(`${l}${pic(THING[F[i]][0], 62)}<div style="display:flex;flex-direction:column;gap:9px;flex:1">${text(f(n, F[i]), { w: 520 })}<div style="display:flex;align-items:center;justify-content:space-between">${choice(seat(r, mix(wrong), at[i]), r, { fact: { t: 'zero', m, n } })}<span style="display:flex;align-items:center;gap:8px;font-weight:700;font-size:18px">Svar: ${(note(String(ans)), box(String(ans)))}</span></div></div>`, { h: 114 }); })),
      ] };
    }
    const CLM = [['Når man lægger nul til et tal, ændrer tallet sig ikke.', 1], ['Når man trækker nul fra 5, er svaret nul.', 0], ['Når man trækker et tal fra sig selv, er svaret nul.', 1], ['Nul og fem er fem tilsammen.', 1], ['Tallet 0 er større end tallet 1.', 0], ['7 + 0 og 0 + 7 giver det samme.', 1], ['6 − 6 og 9 − 9 giver det samme.', 1], ['8 − 0 og 8 − 8 giver det samme.', 0], ['Når man lægger nul til et tal, bliver tallet én større.', 0], ['Nul biler betyder, at der ikke er nogen biler.', 1], ['Når man lægger nul til 4, er svaret nul.', 0], ['Når man trækker nul fra et tal, bliver tallet én mindre.', 0]], nT = [2, 3, 1, 2, 3][(page().v - 1) % 5], ST0 = mix([...walk(CLM.filter((x) => x[1]), 3, 'sand').slice(0, nT), ...walk(CLM.filter((x) => !x[1]), 3, 'falsk').slice(0, 4 - nT)]), ST = CLM5[page().v] || ST0, E = many(4, () => { const a = ri(1, 6), b = ri(1, 6); return a + b <= 10 ? [a, b] : null; }), n = ri(5, 9), who = deal(KIDS, 1, 'k')[0];
    if (ST.every((x) => x[1]) || ST.every((x) => !x[1])) throw new Error('G1-673: sætninger');
    return { html: [
      part('Er det rigtigt eller forkert? Sæt ring om svaret.', () => ST.map(([s, t], i) => { return card(lab(i) + text(s, { w: 424 }) + choice(['rigtigt', 'forkert'], t ? 'rigtigt' : 'forkert', { gap: 6, nw: 1, fact: { t: 'claim', s } }), { h: 66, st: 'justify-content:space-between' }); })),
      part('Regn i to trin.', () => cols(E.map(([a, b], i) => card(lab(i) + eq([`${a} + ${b} − ${a + b} = [0]`, `${a + b} − ${a + b} + ${a} = [${a}]`, `${a} + 0 + ${b} = [${a + b}]`, `${a + b} − 0 − ${b} = [${a}]`][(i + page().v) % 4]), { h: 62 })), 2)),
      part(`${who} har fået svaret 0. Skriv tre regnestykker, der giver 0.`, () => { note(`for eksempel ${n} − ${n} = 0`); return cols([0, 1, 2].map(() => `<div data-dm-own="1">${card(eq('[?] − [?] = 0', { plain: 1, nokey: 1, w: 46, h: 44 }), { h: 76 })}</div>`), 3); }),
    ] };
  },
};
/** a things in a row, the last b crossed out */
const crossed = (k, a, b, s = 38) => svg(a * (s + 6) + 4, s + 8, Array.from({ length: a }, (_, i) => `<image href="${K.src(THING[k][0])}" x="${3 + i * (s + 6)}" y="4" width="${s}" height="${s}"/>${i >= a - b ? [['#FFFFFF', 4.2], [INK, 3]].map(([c, w]) => `<path d="M${5 + i * (s + 6)} 6 l${s - 4} ${s - 4} m0 ${4 - s} l${4 - s} ${s - 4}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`).join('') : ''}`).join(''), { attr: ` data-dm-n="${a}" data-dm-off="${b}"` });

/* ------------------------------------------------------------------ G1-989 */
const TOY = { bold: ['toys/ball', 'bold', 'bolden'], bil: ['toys/car', 'bil', 'bilen'], bamse: ['toys/teddy_bear', 'bamse', 'bamsen'], bog: ['classroom/book', 'bog', 'bogen'], tog: ['toys/train', 'tog', 'toget'], krus: ['kitchen tools/mug', 'krus', 'kruset'], robot: ['toys/robot', 'robot', 'robotten'], dukke: ['toys/doll', 'dukke', 'dukken'], saks: ['classroom/scissors', 'saks', 'saksen'], kat: ['pets/cat', 'kat', 'katten'], aeble: ['fruits/apple', 'æble', 'æblet'], hue: ['winter/hat', 'hue', 'huen'] };
const im = (p, x, y, s) => `<image href="${K.src(p)}" x="${x}" y="${y}" width="${s}" height="${s}"/>`;
const FURN = {
  bord: ['bordet', `<rect x="70" y="58" width="120" height="13" rx="3" fill="#C98F55" stroke="${INK}" stroke-width="2.4"/><path d="M82 71 V128 M178 71 V128" stroke="${INK}" stroke-width="10"/><path d="M82 71 V127 M178 71 V127" stroke="#C98F55" stroke-width="5.4"/>`, { 'oven på': [106, 8], under: [106, 78], 'ved siden af': [8, 76], 'foran': null }],
  kasse: ['kassen', `<path d="M78 70 L92 56 H190 L176 70 Z" fill="#E9BE82" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/><path d="M176 70 L190 56 V114 L176 128 Z" fill="#B9803F" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/><rect x="78" y="70" width="98" height="58" fill="#D9A15A" stroke="${INK}" stroke-width="2.4"/>`, { 'oven på': [106, 12], 'ved siden af': [14, 78], bag: [108, 26, 1], 'foran': [102, 88] }],
  skab: ['skabet', `<rect x="84" y="30" width="96" height="98" rx="3" fill="#7FA8C9" stroke="${INK}" stroke-width="2.6"/><path d="M132 30 V128" stroke="${INK}" stroke-width="2"/><circle cx="125" cy="80" r="3.6" fill="#F2C14E" stroke="${INK}"/><circle cx="139" cy="80" r="3.6" fill="#F2C14E" stroke="${INK}"/>`, { 'ved siden af': [22, 78], bag: [160, 76, 1], 'foran': [106, 86] }],
};
/** empty space under the thing in its picture (of 50), so that it stands on the table or the floor */
const LOW = { bil: 8, bog: 10.5, tog: 6, saks: 6 };
const place = (f, where, toy) => { const [, base, P] = FURN[f], q = P[where], s = 50, i = im(TOY[toy][0], q[0], q[1] + (q[2] ? 0 : LOW[toy] || 0), s); return svg(236, 140, (q[2] ? i + base : base + i) + `<path d="M4 129 H232" stroke="#C9BFAE" stroke-width="3"/>`, { px: 200, attr: ` data-dm-place="${f}|${where}|${toy}"` }); };
const COLN = 3;
const shelf3 = (g, s, o = {}) => svg(COLN * s + 12, g.length * (s + 8) + 12, `<rect x="2" y="2" width="${COLN * s + 8}" height="${g.length * (s + 8) + 6}" rx="6" fill="#FBF3E4" stroke="${INK}" stroke-width="2.6"/>` + g.map((r, i) => `<rect x="4" y="${s + 4 + i * (s + 8)}" width="${COLN * s + 4}" height="7" fill="#B07A4E"/>` + r.map((t, j) => (t ? im(TOY[t][0], 10 + j * s, 8 + i * (s + 8), s - 8) : o.open ? `<rect x="${11 + j * s}" y="${7 + i * (s + 8)}" width="${s - 10}" height="${s - 8}" rx="6" fill="#FFFFFF" stroke="${T.inkSoft}" stroke-width="2" stroke-dasharray="5 4"/>` : '')).join('')).join(''), { attr: ` data-dm-shelf="${g.map((r) => r.map((x) => x || '_').join()).join('/')}"` });
const REL = { vas: ['til venstre for', (a, b) => a[0] === b[0] && a[1] === b[1] - 1], oik: ['til højre for', (a, b) => a[0] === b[0] && a[1] === b[1] + 1], yla: ['over', (a, b) => a[1] === b[1] && a[0] === b[0] - 1], ala: ['under', (a, b) => a[1] === b[1] && a[0] === b[0] + 1] };
PAGES['G1-989'] = {
  mode: 'hvor-er-den', title: 'Hvor er den? Foran, bagved, til venstre for',
  how: {
    1: 'Læg først en bold oven på en stol, under den, ved siden af den, foran den og bag den, og sig højt, hvor bolden er. Læs så begge muligheder. Barnet sætter ring om den, der passer til billedet.',
    2: 'Løft først venstre hånd og så højre hånd. Barnet ser på hylderne forfra: Venstre er samme side som barnets egen venstre hånd. Lige over eller lige under betyder, at der ikke er noget imellem.',
    3: 'Barnet læser eller hører ledetrådene og finder ud af, hvor hver ting skal stå. Lige til venstre for betyder, at der ikke er noget imellem. Barnet skriver det første bogstav af tingens navn på den rigtige plads.',
  },
  need: 'En blyant. En bold og en stol, så I kan prøve stederne af.',
  talk: { 1: 'Hvor er din taske lige nu?', 2: 'Hvad er til venstre for dig? Hvad er til venstre for en, der sidder over for dig?', 3: 'Find selv på en ledetråd mere. Passer den?' },
  fn(lv) {
    if (lv === 1) {
      const all = []; for (const f of Object.keys(FURN)) for (const w of Object.keys(FURN[f][2])) if (FURN[f][2][w]) all.push([f, w]);
      const L = until(() => { const s = mix(all).slice(0, 6); const c = {}; s.forEach((x) => { c[x[1]] = (c[x[1]] || 0) + 1; }); return Object.values(c).every((x) => x <= 2) && s.some((x) => x[1] === 'foran') && s.some((x) => x[1] === 'bag') ? s : null; }), TY = deal(Object.keys(TOY).filter((x) => x !== 'kat' && x !== 'saks'), 6, 'ting'), at = spots(6, 2);
      return { html: [part('Hvor er tingen? Sæt ring om det rigtige.', () => cols(L.map(([f, w], i) => { const g = FURN[f][0], bad = pick({ 'oven på': ['under', 'foran'], under: ['oven på', 'ved siden af'], 'ved siden af': ['bag', 'foran'], bag: ['foran'], 'foran': ['bag', 'under'] }[w]), l = lab(i); return card(`<div style="display:flex;flex-direction:column;gap:8px;align-items:center;width:100%"><div style="display:flex;gap:6px;width:100%">${l}${mid(place(f, w, TY[i]), 'flex:1')}</div>${text(`Hvor er ${TOY[TY[i]][2]}?`, {})}${choice(seat(w, [bad], at[i]).map((x) => `${x} ${g}`), `${w} ${g}`, { gap: 5, fs: 15, nw: 1, fact: { t: 'place', w } })}</div>`, { h: 208 }); }), 2))] };
    }
    const names = deal(Object.keys(TOY), lv === 2 ? 9 : 6, 'hylde'), near1 = (k) => 'lige ';
    if (lv === 2) {
      const g = [0, 1, 2].map((r) => names.slice(r * 3, r * 3 + 3)), pos = (t) => { for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) if (g[r][c] === t) return [r, c]; return null; };
      const rel = Object.keys(REL), Q = many(4, (i) => { const k = rel[i], a = pick(names), b = pick(names); return a !== b && REL[k][1](pos(a), pos(b)) ? [a, b, k] : null; }, (x) => [x[0] + 'a', [x[0], x[1]].sort().join()]), at = spots(4, 2), opp = { vas: 'oik', oik: 'vas', yla: 'ala', ala: 'yla' }, Qm = mix(Q);
      const row0 = ri(0, 2), F = many(2, () => { const k = pick(rel), b = pick(names); const a = names.find((x) => REL[k][1](pos(x), pos(b))); return a && a !== g[row0][1] && !Q.some((q) => [q[0], q[1]].sort().join() === [a, b].sort().join()) ? [a, b, k] : null; }, (x) => [x[0], 'k' + x[2]]);
      return { html: [
        look(shelf3(g, 66), 246),
        part('Sæt ring om de rigtige ord.', () => Qm.map(([a, b, k], i) => card(lab(i) + text(`${up(TOY[a][2])} er`, { w: 124 }) + choice(seat(REL[k][0], [REL[opp[k]][0]], at[i]), REL[k][0], { gap: 8, fact: { t: 'rel', a, b } }) + text(`${TOY[b][2]}.`, {}), { h: 45 }))),
        part('Hvad er det? Skriv navnet.', () => [...F.map(([a, b, k], i) => { const l = lab(i); note(TOY[a][1]); return row([l, text(`Hvad er lige ${REL[k][0]} ${TOY[b][2]}?`, { w: 370 }), box(TOY[a][1], { w: 210, h: 35, fact: { t: 'find', b, k } })], 8); }), (() => { const l = lab(2), m = g[row0][1]; note(TOY[m][1]); return row([l, text(`Hvad er mellem ${TOY[g[row0][0]][2]} og ${TOY[g[row0][2]][2]}?`, { w: 370 }), box(TOY[m][1], { w: 210, h: 35, fact: { t: 'between', r: row0 } })], 8); })()]),
      ] };
    }
    const init = (t) => TOY[t][1][0];
    const mk = (salt, first) => until(() => {
      const nm = until(() => { const s = mix(Object.keys(TOY).filter((x) => x !== 'kat')).slice(0, 6); return new Set(s.map(init)).size === 6 ? s : null; }), g = [nm.slice(0, 3), nm.slice(3, 6)], pos = (t) => { const i = nm.indexOf(t); return [Math.floor(i / 3), i % 3]; }, st = nm[first ? 1 : pick([0, 2])];
      const cand = []; for (const a of nm) for (const b of nm) for (const k of Object.keys(REL)) if (a !== b && REL[k][1](pos(a), pos(b))) cand.push([a, b, k]);
      const cl = [], used = new Set(); for (const x of mix(cand)) { const u = [x[0], x[1]].sort().join(); if (used.has(u) || cl.length === 5) continue; used.add(u); cl.push(x); } const perms = []; const go = (l, left) => { if (!left.length) { perms.push(l); return; } left.forEach((x, i) => go([...l, x], left.filter((_, j) => j !== i))); }; go([], nm);
      const ok = perms.filter((p) => p.indexOf(st) === nm.indexOf(st) && cl.every(([a, b, k]) => { const P2 = (t) => { const i = p.indexOf(t); return [Math.floor(i / 3), i % 3]; }; return REL[k][1](P2(a), P2(b)); }));
      if (ok.length !== 1 || new Set(cl.map((x) => x[2])).size < 3) return null;
      const seen = new Set([st]); let L = cl.slice(), out = []; while (L.length) { const i = L.findIndex((x) => seen.has(x[0]) || seen.has(x[1])); if (i < 0) return null; const [x] = L.splice(i, 1); out.push(x); seen.add(x[0]); seen.add(x[1]); }
      return { g, st, cl: out, nm };
    }, salt);
    const one = (q, title) => part(title, () => { const l = ['øverste hylde: ' + q.g[0].map(init).join(', '), 'nederste hylde: ' + q.g[1].map(init).join(', ')]; note(l.join('; ')); return card(`<div data-dm-fact='${JSON.stringify({ t: 'clues', cl: q.cl, st: q.st, g: q.g })}' style="line-height:0">${shelf3(q.g.map((r) => r.map((x) => (x === q.st ? x : null))), 98, { open: 1 })}</div><div style="display:flex;flex-direction:column;gap:4px;flex:1">${q.cl.map(([a, b, k]) => text(`${up(TOY[a][2])} er ${near1(k)}${REL[k][0]} ${TOY[b][2]}.`, { fs: 17 })).join('')}<div style="display:flex;gap:7px;margin-top:4px">${mix(q.nm.filter((x) => x !== q.st)).map((x) => colm([pic(TOY[x][0], 42), `<span style="font-weight:800;font-size:18px;line-height:22px">${init(x)}</span>`], 2)).join('')}</div></div>`, { h: 246 }); });
    return { html: [one(mk('a', 1), 'Læs ledetrådene. Skriv tingenes første bogstav på hylderne.'), one(mk('b', 0), 'Gør det samme med de her hylder.'),
      part('Skriv en ledetråd: Hvor er din blyant lige nu?', () => lines(1, '', 'barnets egen sætning'))] };
  },
};

/* ------------------------------------------------------------------ G1-914 */
const SOL = { wuerfel: ['terning'], quader: ['kasse'], kugel: ['kugle'], zylinder: ['cylinder'], kegel: ['kegle'] };
const SOLP = { wuerfel: 'terninger', quader: 'kasser', kugel: 'kugler', zylinder: 'cylindre', kegel: 'kegler' };
const can = (px) => svg(80, 100, `<path d="M10 16 V84 A30 11 0 0 0 70 84 V16 Z" fill="#C9D1D8" stroke="${INK}" stroke-width="2.6"/><path d="M10 30 A30 11 0 0 0 70 30 V70 A30 11 0 0 1 10 70 Z" fill="#D9483B" stroke="${INK}" stroke-width="2"/><ellipse cx="40" cy="16" rx="30" ry="11" fill="#EEF2F5" stroke="${INK}" stroke-width="2.6"/>`, { px });
const parcel = (px) => svg(130, 80, `<path d="M6 28 L30 8 H124 L100 28 Z" fill="#F2C9A0" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/><path d="M100 28 L124 8 V54 L100 74 Z" fill="#B97F48" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/><rect x="6" y="28" width="94" height="46" fill="#DDA568" stroke="${INK}" stroke-width="2.6"/><path d="M46 28 V74 M60 28 V74" stroke="#C8553D" stroke-width="3"/>`, { px });
const REALS = [['spilleterning', 'wuerfel', (px) => pic('toys/dice', px)], ['bold', 'kugel', (px) => pic('toys/ball', px)], ['dåse', 'zylinder', (px) => can(px * 0.8)], ['festhat', 'kegel', (px) => pic('accessories/party_hat', px)], ['pakke', 'quader', (px) => parcel(px)], ['tromme', 'zylinder', (px) => pic('music/drum', px)], ['mursten', 'quader', (px) => solid('quader', px)], ['appelsin', 'kugel', (px) => pic('fruits/orange', px)]].filter((x) => x[0] !== 'mursten');
const RID = [['Jeg har ingen hjørner. Jeg kan trille i alle retninger.', 'kugel'], ['Jeg har seks sideflader, og de er alle sammen lige store kvadrater.', 'wuerfel'], ['Jeg har to cirkler. Jeg kan trille, når jeg ligger ned.', 'zylinder'], ['Jeg har én cirkel og en spids top.', 'kegel'], ['Jeg har otte hjørner, men mine sideflader er ikke alle sammen kvadrater.', 'quader']];
/** level 2: copy 1 has the figures themselves, the others real things (fix round) */
const TING = { 2: ['dåse', 'appelsin', 'pakke', 'festhat', 'terning'], 3: ['tromme', 'bold', 'terning', 'festhat', 'pakke'], 4: ['pakke', 'dåse', 'bold', 'terning', 'festhat'], 5: ['festhat', 'terning', 'tromme', 'pakke', 'appelsin'] };
PAGES['G1-914'] = {
  mode: 'rumlige-figurer', title: 'Terning, kasse, kugle, cylinder og kegle',
  how: {
    1: 'Læg fem rigtige ting frem, én af hver slags, og sig navnene. Barnet finder ud af, hvilken figur tingen på billedet ligner, og sætter ring om navnet.',
    2: 'Barnet prøver med rigtige ting: Kan den trille? Kan man stille noget oven på den? Barnet sætter ring om ja eller nej.',
    3: 'Barnet tæller på en terning og en kasse, som det har i hånden. Billedet hjælper, men en rigtig ting kan man vende. Så løser barnet gåderne.',
  },
  need: 'En terning, en kasse (for eksempel en pakke), en kugle eller bold, en cylinder (for eksempel en dåse) og en kegle (for eksempel en festhat).',
  know: 'En sideflade er en flad side på figuren. En kant er dér, hvor to sideflader mødes. Et hjørne er dér, hvor kanterne mødes. En terning er en særlig kasse, hvor alle sidefladerne er kvadrater.',
  talk: { 1: 'Hvor i klassen kan du finde en cylinder?', 2: 'Hvorfor er en kugle ikke god nederst i et tårn?', 3: 'Hvad er forskellen på en terning og en kasse?' },
  fn(lv) {
    const S5 = Object.keys(SOL);
    if (lv === 1) {
      const R = deal(REALS, 6, 'ting'), at = spots(6, 3), Q = mix([...deal(['kugel', 'zylinder', 'kegel'], 2, 'slags'), page().v % 2 ? 'wuerfel' : 'quader']), cnt = Q.map(() => 0);
      const heap = until(() => { const n = Q.map(() => ri(2, 5)); return new Set(n).size === 3 ? n : null; }), all = mix(Q.flatMap((q, i) => Array(heap[i]).fill(q))); void cnt;
      return { html: [
        part('Hvilken figur ligner tingen? Sæt ring om navnet.', () => cols(R.map(([w, k, f], i) => card(`${lab(i)}${mid(f(74), 'width:88px')}${choice(seat(SOL[k][0], mix(S5.filter((x) => x !== k && !(k === 'wuerfel' && x === 'quader'))).slice(0, 2).map((x) => SOL[x][0]), at[i]), SOL[k][0], { stack: 1, fs: 16, fact: { t: 'solid', w } })}`, { h: 106 })), 2)),
        part('Hvor mange er der af hver slags? Tæl, og skriv tallet.', () => [look(`<div data-dm-heap="${all.join()}" style="display:flex;flex-wrap:wrap;gap:6px 16px;align-items:center;justify-content:center;width:640px">${all.map((k) => solid(k, 40)).join('')}</div>`, 82), row(Q.map((q, i) => { const l = lab(i); note(`${heap[i]} ${heap[i] === 1 ? SOL[q][0] : SOLP[q]}`); return card(`${l}${text(SOLP[q], { fs: 17, w: 112 })}${box(String(heap[i]), { w: 44, h: 42, fact: { t: 'heap', q } })}`, { w: 219, h: 56 }); }), 9)]),
      ] };
    }
    if (lv === 2) {
      const prop = { wuerfel: ['nej', 'ja', 'kvadrat'], quader: ['nej', 'ja', 'rektangel'], kugel: ['ja', 'nej', 'ingen'], zylinder: ['ja', 'ja', 'cirkel'], kegel: ['ja', 'nej', 'cirkel'] }, O = (TING[page().v] || mix(S5)).map((q) => { const x = REALS.find((z) => z[0] === (q === 'terning' ? 'spilleterning' : q)); return x ? [x[1], q, x[2]] : [q, SOL[q][0], (px) => solid(q, px)]; }), th = !!TING[page().v], re = (w) => { const x = REALS.find((q) => q[0] === w); return [w, prop[x[1]][2], x[2], { t: 'base', w }]; }, so = (k) => [k, prop[k][2], (px) => solid(k, px), { t: 'base', k }],
        flat = [so('wuerfel'), so('quader'), re('spilleterning'), re('pakke')], P3 = mix([deal([so('zylinder'), so('kegel'), re('dåse'), re('tromme'), re('festhat')], 1, 'rund')[0], ...deal([[0, 1], [2, 3], [0, 3], [1, 2], [0, 2], [1, 3]], 1, 'kant')[0].map((i) => flat[i])]), at = spots(3, 3), hd = (s, w) => `<div style="width:${w}px;font-weight:800;font-size:16px;line-height:20px;text-align:center">${s}</div>`;
      return { html: [
        part('Prøv med rigtige ting. Sæt ring om ja eller nej.', () => `<div style="display:flex;flex-direction:column;gap:6px"><div style="display:flex;gap:10px;padding-left:12px">${hd(th ? 'Ting' : 'Figur', 254)}${hd('Kan den trille?', 176)}${hd('Kan man bygge oven på den?', 196)}</div>${O.map(([k, nm, art], i) => { const l = lab(i); note(`${nm}: ${prop[k][0]}, ${prop[k][1]}`); return card(`${l}${mid(art(52), 'width:74px')}${text(nm, { w: 126 })}<div style="width:176px;display:flex;justify-content:center">${choice(['ja', 'nej'], prop[k][0], { nokey: 1, gap: 12, fact: { t: 'prop', k, q: 'roll' } })}</div><div style="width:196px;display:flex;justify-content:center">${choice(['ja', 'nej'], prop[k][1], { nokey: 1, gap: 12, fact: { t: 'prop', k, q: 'stack' } })}</div>`, { h: 66 }); }).join('')}</div>`),
        part('Tryk bunden ned i modellervoks. Hvilket aftryk kommer der? Sæt ring om det.', () => cols(P3.map(([, s, art, f], i) => { const l = lab(i), o = seat(s, mix(['kvadrat', 'rektangel', 'cirkel', 'trekant'].filter((x) => x !== s && !(s === 'kvadrat' && x === 'rektangel') && !(s === 'rektangel' && x === 'kvadrat'))).slice(0, 2), at[i]); return card(`<div style="display:flex;flex-direction:column;gap:7px;width:100%;align-items:center"><div style="display:flex;width:100%">${l}${mid(art(62), 'flex:1')}</div>${pics(o.map((x) => ({ w: x, right: x === s, html: shape(x, 40) })), { w: 58, h: 56, gap: 6, fact: f })}</div>`, { h: 158 }); }), 3)),
      ] };
    }
    const TEL = page().v === 1 ? [['Sideflader', 6], ['Hjørner', 8]] : page().v % 2 ? [['Hjørner', 8], ['Kanter', 12]] : [['Sideflader', 6], ['Kanter', 12]], tw = TEL.map((x) => x[0].toLowerCase());
    const at = spots(4, 3), R = deal(RID, 4, 'gaade'), cu = page().v % 2, two = cu ? ['wuerfel', 'quader'] : ['quader', 'wuerfel'];
    return { html: [
      part(`Tag tingen i hånden. Tæl ${tw.map((x) => x + 'ne').join(' og ')}.`, () => cols(two.map((k, i) => { const l = lab(i); note(`${SOL[k][0]}: ${TEL.map(([w, n]) => `${n} ${w.toLowerCase()}`).join(', ')}`); K.page().printed.push(...TEL.map((x) => x[0])); return card(`${l}${mid(solid(k, 84), 'width:104px')}<div style="display:flex;flex-direction:column;gap:7px">${text(SOL[k][0], { fs: 17, w: 180 })}${TEL.map(([w, n]) => `<div style="display:flex;align-items:center;gap:8px;font-weight:700;font-size:17px"><span style="width:92px">${w}</span>${box(String(n), { w: 48, h: 38, fact: { t: 'const', n } })}</div>`).join('')}</div>`, { h: 142 }); }), 2)),
      part('Hvem er jeg? Læs gåden, og sæt ring om figuren.', () => R.map(([s, k], i) => card(`${lab(i)}${text(s, { w: 330 })}${pics(seat(k, mix(S5.filter((x) => x !== k)).slice(0, 2), at[i]).map((x) => ({ w: SOL[x][0], right: x === k, html: solid(x, 50) })), { w: 82, h: 66, gap: 8, fact: { t: 'riddle', s } })}`, { h: 84, st: 'justify-content:space-between' }))),
      part('Skriv en gåde om en af figurerne. En ven gætter.', () => lines(2, 'Jeg har', 'barnets egen gåde')),
    ] };
  },
};
const shape = (k, px) => svg(100, 100, { 'kvadrat': `<rect x="14" y="14" width="72" height="72"`, rektangel: `<rect x="6" y="26" width="88" height="46"`, 'cirkel': `<circle cx="50" cy="50" r="38"`, trekant: `<path d="M50 12 L90 84 H10 Z"` }[k] + ` fill="#F3E3C8" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`, { px });

/* ------------------------------------------------------------------ G1-916 */
const bld = (H, s) => D.building(H, s).svg;
const sumH = (H) => H.flat().reduce((a, b) => a + b, 0);
/** a building all of whose cubes can be seen: a cell behind never lower than the one before it */
const mkB = (cols1, rows1, lo, hi, mx, open) => until(() => { const H = Array.from({ length: rows1 }, () => Array.from({ length: cols1 }, () => ri(0, mx))); const n = sumH(H); if (n < lo || n > hi) return null; if (H.some((r) => r.every((x) => !x)) || Array.from({ length: cols1 }, (_, c) => H.every((r) => !r[c])).some(Boolean)) return null; for (let r = 1; r < rows1; r++) for (let c = 0; c < cols1; c++) if (H[r][c] && H[r - 1][c] < H[r][c]) return null; if (open && H.flat().filter(Boolean).length < 2) return null; return H; });
/** every column behind stands higher than the one in front of it, so that every cube shows */
const clear = (H) => H.every((r, i) => !i || r.every((x, c) => !x || H[i - 1][c] >= x + 1));
const turn = (H) => { const G = H.map((r) => r.slice()), cells = []; G.forEach((r, i) => r.forEach((x, j) => cells.push([i, j]))); const [i, j] = pick(cells), up1 = G[i][j] < 3 && pick([0, 1]); G[i][j] += up1 ? 1 : -1; return G[i][j] < 0 || JSON.stringify(G) === JSON.stringify(H) || sumH(G) < 2 ? null : G; };
const PLAN1 = 'Tallet viser, hvor mange terninger der står oven på hinanden. Den nederste række er forrest.';
PAGES['G1-916'] = {
  mode: 'byg-efter-model', title: 'Byg med terninger efter en model',
  how: {
    1: 'Barnet ser på modellen, bygger magen til med terninger og skriver, hvor mange terninger det brugte. Nederst finder barnet den bygning, der er helt magen til.',
    2: 'Planen viser bygningen ovenfra: Tallet i et felt fortæller, hvor mange terninger der står oven på hinanden dér. Den nederste række er forrest. Barnet bygger, tæller og finder den bygning, der passer til planen.',
    3: 'Barnet skriver selv tallene i planen: Den øverste række er bagest, og den nederste er forrest. Hvor der ikke står noget, bliver feltet tomt. Så finder barnet ud af, hvor mange terninger der mangler, før bygningen ligner den lille kasse ved siden af. Til sidst tegner barnet sin egen plan til en ven.',
  },
  need: 'Terninger, der er lige store, for eksempel centicubes. Cirka 20 til to børn.',
  talk: { 1: 'Hvordan kan du tælle terningerne, så du ikke glemmer nogen?', 2: 'Hvordan ser bygningen ud bagfra?', 3: 'Kan I bygge en anden kasse med lige så mange terninger?' },
  fn(lv) {
    const same = (H, k, plan) => until(() => { const L = [H]; for (let i = 0; i < 60 && L.length < k + 1; i++) { const t = turn(H); if (t && !L.some((x) => JSON.stringify(x) === JSON.stringify(t)) && (plan || clear(t)) && t.flat().filter(Boolean).length >= 2) L.push(t); } return L.length === k + 1 ? L.slice(1) : null; }, 'same');
    if (lv === 1) {
      const B = many(4, (i) => { const H = mkB(3, i < 2 ? 1 : 2, i < 2 ? 3 : 5, i < 2 ? 6 : 8, 3, 1); return clear(H) ? H : null; }, (H) => [JSON.stringify(H), 'n' + sumH(H)]), M = many(2, () => { const H = mkB(3, 2, 5, 7, 3, 1); return clear(H) ? H : null; }), at = spots(2, 3);
      return { html: [
        part('Byg magen til. Hvor mange terninger skal du bruge?', () => cols(B.map((H, i) => { const l = lab(i); note(String(sumH(H))); return card(`${l}${mid(bld(H, 34), 'flex:1')}${box(String(sumH(H)), { w: 58, h: 52, fact: { t: 'cubes', H } })}`, { h: 142 }); }), 2)),
        part('Find den bygning, der er magen til. Sæt ring om den.', () => M.map((H, i) => card(`${lab(i)}${mid(bld(H, 24), 'width:130px')}<span style="width:3px;height:92px;background:${T.creamDeep}"></span>${pics(seat(H, same(H, 2), at[i]).map((x) => ({ w: x.map((r) => r.join('')).join('/'), right: x === H, html: bld(x, 23) })), { h: 108, gap: 8, st: 'flex:1', key: `${['den første', 'den midterste', 'den sidste'][at[i]]}`, fact: { t: 'same', H } })}`, { h: 126 }))),
      ] };
    }
    if (lv === 2) {
      const B = many(3, () => { const H = mkB(3, 2, 5, 9, 3, 1); return clear(H) ? H : null; }, (H) => [JSON.stringify(H), 'n' + sumH(H)]), M = many(2, () => { const H = mkB(3, 2, 5, 8, 3, 1); return clear(H) ? H : null; }), at = spots(2, 3);
      return { html: [
        part('Byg efter planen. Hvor mange terninger skal du bruge?', () => text(PLAN1) + cols(B.map((H, i) => { const l = lab(i); note(String(sumH(H))); return card(`<div style="display:flex;flex-direction:column;align-items:center;gap:10px;width:100%"><div style="display:flex;width:100%">${l}${mid(D.planGrid(H, 56), 'flex:1')}</div>${box(String(sumH(H)), { w: 58, h: 48, fact: { t: 'cubes', H } })}</div>`, { h: 206 }); }), 3)),
        part('Hvilken bygning passer til planen? Sæt ring om den.', () => M.map((H, i) => card(`${lab(i)}${mid(D.planGrid(H, 38), 'width:130px')}<span style="width:3px;height:110px;background:${T.creamDeep}"></span>${pics(seat(H, same(H, 2), at[i]).map((x) => ({ w: x.map((r) => r.join('')).join('/'), right: x === H, html: bld(x, 27) })), { h: 146, gap: 8, st: 'flex:1', key: `${['den første', 'den midterste', 'den sidste'][at[i]]}`, fact: { t: 'same', H } })}`, { h: 164 }))),
      ] };
    }
    const B = many(2, (i) => { const H = mkB(3, 2, 6, 9, 3, 1); return clear(H) && H[1][(K.page().v + i) % 3] ? H : null; }, (H) => [JSON.stringify(H), 'n' + sumH(H)]), G = many(2, (i) => { const [c, r, h] = pick([[2, 2, 2], [3, 1, 3], [3, 2, 2], [4, 1, 3], [4, 1, 2]]); const H = Array.from({ length: r }, () => Array.from({ length: c }, () => ri(0, h))); if (r > 1 && !clear(H)) return null; if (!H.flat().includes(h) || H.some((q) => q.every((x) => !x)) || H[0].some((_, j) => H.every((q) => !q[j]))) return null; const m = c * r * h - sumH(H); return m >= 2 && m <= 6 ? [H, c, r, h, m] : null; }, (x) => ['m' + x[4], x.slice(1, 4).join()]);
    return { html: [
      part('Byg modellen. Skriv planen.', () => text(PLAN1 + ' Lad et felt være tomt, hvis der ikke står noget.') + cols(B.map((H, i) => { const l = lab(i); note(`bagest ${H[0].map((x) => x || 'tomt').join(', ')}; forrest ${H[1].map((x) => x || 'tomt').join(', ')}`); return card(`${l}${mid(bld(H, 37), 'flex:1')}<div data-dm-fact='${JSON.stringify({ t: 'plan', H })}' style="display:grid;grid-template-columns:repeat(3,40px);gap:0">${H.flat().map((x) => box(x ? String(x) : 'tomt', { w: 40, h: 42 })).join('')}</div>`, { h: 196 }); }), 2)),
      part('Byg videre, til bygningen ligner kassen ved siden af. Hvor mange terninger mangler der?', () => cols(G.map(([H, c, r, h, m], i) => { const l = lab(i); note(String(m)); return card(`${l}${mid(bld(H, 27), 'width:112px')}${mid(D.building(Array.from({ length: r }, () => Array(c).fill(h)), 17).svg, 'width:84px')}${box(String(m), { w: 52, h: 50, fact: { t: 'missing', H, c, r, h } })}`, { h: 138, st: 'justify-content:space-between' }); }), 2)),
      part('Lav din egen plan med tallene 1, 2 og 3. Lad gerne nogle felter være tomme. En ven bygger.', () => { note('barnets egen plan'); return row([`<div data-dm-own="1" style="display:grid;grid-template-columns:repeat(4,64px)">${Array.from({ length: 8 }, () => box(null, { w: 64, h: 64 })).join('')}</div>`, `<span style="font-weight:700;font-size:17px;line-height:24px">Terninger i alt:</span>`, box(null, { w: 66, h: 54 })], 18, 'padding-left:40px'); }),
    ] };
  },
};

/* ------------------------------------------------------------------ G1-674 */
/** two frames of ten: a filled red, b blue (the first of them fill up the ten) */
const frames = (a, b, s = 25) => svg(5 * s * 2 + 22, 2 * s + 6, [0, 1].map((f) => Array.from({ length: 10 }, (_, i) => { const x = 3 + f * (5 * s + 14) + (i % 5) * s, y = 3 + Math.floor(i / 5) * s, n = f * 10 + i + 1; return `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="#FFFFFF" stroke="${INK}" stroke-width="1.6"/>` + (n <= a + b ? `<circle cx="${x + s / 2}" cy="${y + s / 2}" r="${s * 0.37}" fill="${n <= a ? '#D9483B' : '#7FB2DE'}" stroke="${INK}" stroke-width="1.6"/>` : ''); }).join('')).join(''), { attr: ` data-dm-frames="${a},${b}"` });
const strat = (a, b, k) => { const s = a + b; if (k === 'tier') return [`${a} + ${10 - a} = [10]`, `10 + [${b - (10 - a)}] = [${s}]`]; if (k === 'dobbelt') { const m = Math.min(a, b); return [`${m} + ${m} = [${2 * m}]`, `${2 * m} + [${s - 2 * m}] = [${s}]`]; } return null; };
const hopOn = (a, b, w, o = {}) => { const s = a + b, lo = a - 1, hi = s + 1, st = (w - 40) / (hi - lo), X = (n) => 20 + (n - lo) * st; return svg(w, 66, `<path d="M8 46 H${w - 8}" stroke="${INK}" stroke-width="2.4"/>` + Array.from({ length: hi - lo + 1 }, (_, i) => { const n = lo + i; return `<path d="M${X(n)} 41 V51" stroke="${INK}" stroke-width="1.8"/>` + (o.hide && n > a ? '' : tx(X(n), 64, n, 14)); }).join('') + Array.from({ length: b }, (_, i) => `<path d="M${X(a + i)} 39 Q${X(a + i + 0.5)} ${12} ${X(a + i + 1)} 38" fill="none" stroke="${CO}" stroke-width="2.6"/>`).join('') + `<circle cx="${X(a)}" cy="46" r="5" fill="${CO}"/>`, { attr: ` data-dm-hops="${a},${b}"` }); };
const WAYN = { tier: 'op til tieren', dobbelt: 'med det dobbelte', videre: 'tæl videre' };
PAGES['G1-674'] = {
  mode: 'sammenlign-maader', title: 'Hvordan regnede du 7 + 8? Sammenlign måder',
  how: {
    1: 'Lad først alle regne 7 + 8 på deres egen måde og fortælle om det. Så prøver barnet tre måder: op til tieren, med det dobbelte og tæl videre på talrækken. Tierrammerne viser, hvad der sker.',
    2: 'Barnet regner det samme stykke på to måder og ser, at svaret er det samme. Nederst har tre børn regnet på hver sin måde. Barnet finder ud af, hvad de gjorde.',
    3: 'Barnet læser, hvordan tre børn har regnet, og finder den, der regnede forkert. Til sidst viser barnet sin egen måde og sammenligner med en ven.',
  },
  need: 'To tierrammer og 20 knapper i to farver.',
  know: { 1: 'Det dobbelte af 6 er 6 + 6.', 2: 'Det dobbelte af 6 er 6 + 6. Alle tre måder er lige gode. Barnet må bruge den, det er mest tryg ved.', 3: 'Alle måder, der giver det rigtige svar, er gode. Barnet må bruge den, det er mest tryg ved.' },
  talk: { 1: 'Hvilken måde kunne du bedst lide?', 2: 'Hvornår er det smart bare at tælle videre?', 3: 'Kan to forskellige måder være lige gode?' },
  fn(lv) {
    const near2 = () => { const m = ri(5, 9), s = pick([0, 1]); return m === 9 ? null : s ? [m, m + 1] : [m + 1, m]; }, big = () => { const a = pick([8, 9, 8, 9, 7]), b = ri(3, 7); return a + b > 10 && Math.abs(a - b) > 1 ? [a, b] : null; }, not78 = (x) => x && !(x[0] + x[1] === 15 && x.includes(7)) ? x : null, K2 = (x) => [x.slice().sort().join(), 's' + (x[0] + x[1])];
    if (lv === 1) {
      const T1 = walk(grid2(7, 9, 3, 7, (a, b) => a + b > 10 && a - b > 1), 2, 'tier', K2), T2 = walk(grid2(5, 9, 5, 9, (a, b) => Math.abs(a - b) === 1 && a + b > 10), 2, 'dobbelt', K2), H = walk(grid2(8, 16, 2, 4, (a, b) => a + b > 10 && a + b < 20), 2, 'videre', K2);
      return { html: [
        part('Regn op til tieren.', () => cols(T1.map(([a, b], i) => { const l = lab(i), [x, y] = strat(a, b, 'tier'); return card(`<div style="display:flex;flex-direction:column;gap:8px"><div style="display:flex;gap:8px;align-items:center">${l}${text(`${a} + ${b}`, { fs: 22 })}</div>${frames(a, b, 26)}${eq(x)}${eq(y)}</div>`, { h: 218 }); }), 2)),
        part('Regn med det dobbelte.', () => cols(T2.map(([a, b], i) => { const l = lab(i), [x, y] = strat(a, b, 'dobbelt'); return card(`<div style="display:flex;flex-direction:column;gap:8px"><div style="display:flex;gap:8px;align-items:center">${l}${text(`${a} + ${b}`, { fs: 22 })}</div>${eq(x)}${eq(y)}</div>`, { h: 144 }); }), 2)),
        part('Tæl videre på talrækken.', () => cols(H.map(([a, b], i) => card(`<div style="display:flex;flex-direction:column;gap:6px">${row([lab(i), eq(`${a} + ${b} = [${a + b}]`)], 8)}${hopOn(a, b, 300, { hide: 1 })}</div>`, { h: 124 })), 2)),
      ] };
    }
    if (lv === 2) {
      const B = walk(grid2(6, 9, 6, 9, (a, b) => Math.abs(a - b) === 1), 2, 'kaksi', K2), tens = walk(grid2(8, 9, 4, 7, (a, b) => a - b > 1), 1, 'tier')[0], tup = walk(grid2(3, 9, 3, 9, (a, b) => Math.abs(a - b) === 1 && Math.min(a, b) !== 5 && !B.some((x) => x[0] + x[1] === a + b)), 1, 'dobbelt')[0], hopp = walk(grid2(11, 17, 1, 2), 1, 'videre')[0], Q = mix([[tens, 'tier'], [tup, 'dobbelt'], [hopp, 'videre']]), WY = mix(['tier', 'dobbelt', 'videre']), who = deal([0, 1, 2, 3, 4, 5, 6, 7], 3, 'barn');
      return { html: [
        part('Regn det samme stykke på to måder.', () => cols(B.map(([a, b], i) => { const l = lab(i), [x, y] = strat(a, b, 'tier'), [z, q] = strat(a, b, 'dobbelt'); K.page().printed.push('op til tieren', 'med det dobbelte'); return card(`<div style="display:flex;flex-direction:column;gap:7px;width:100%"><div style="display:flex;gap:8px;align-items:center">${l}${text(`${a} + ${b}`, { fs: 23 })}</div>${sub('op til tieren')}${eq(x)}${eq(y)}${sub('med det dobbelte')}${eq(z)}${eq(q)}</div>`, { h: 284 }); }), 2)),
        part('Hvad gjorde børnene? Sæt ring om måden, og skriv svaret.', () => Q.map(([[a, b], w], i) => { const l = lab(i), k = who[i], s = a + b, m = Math.min(a, b); note(`${s}, ${WAYN[w]}`); return card(`${l}${kid(k, 66)}<div style="display:flex;flex-direction:column;gap:8px;flex:1"><div style="display:flex;align-items:center;gap:12px">${text(`${KIDS[k]}:`, {})}${eq(`${a} + ${b} = [${s}]`, { nokey: 1 })}<span style="flex:1"></span>${w === 'videre' ? hopOn(a, b, 170, { hide: 1 }) : text(w === 'tier' ? `Jeg regnede ${a} + ${10 - a} + ${b - 10 + a}.` : `Jeg regnede ${m} + ${m} + 1.`, {})}</div>${choice(WY.map((q) => WAYN[q]), WAYN[w], { nokey: 1, fs: 17, fact: { t: 'way', w: w === 'videre' ? 'hops' : w === 'tier' ? [a, 10 - a, b - 10 + a] : [m, m, 1] } })}</div>`, { h: 104 }); })),
      ] };
    }
    const c5 = page().v === 5, nm = c5 ? [2, 5, 3] : deal(KIDS.map((k, i) => i), 3, 'k'), err = c5 ? 1 : page().v % 3, [a, b] = c5 ? [8, 7] : until(() => { const x = not78(near2()); return x && Math.min(...x) >= 6 && x[0] <= 9 && x[1] <= 9 ? x : null; }), s = a + b, m = Math.min(a, b), W3 = [[`Jeg regnede ${a} + ${10 - a} = 10 og 10 + ${b - 10 + a} = ${s}.`, `Jeg regnede ${a} + ${10 - a} = 10 og 10 + ${b} = ${10 + b}.`], [`Jeg regnede ${m} + ${m} = ${2 * m} og ${2 * m} + 1 = ${s}.`, `Jeg regnede ${m} + ${m} = ${2 * m} og ${2 * m} − 1 = ${2 * m - 1}.`], [`Jeg talte ${b} videre fra ${a} og kom til ${s}.`, `Jeg talte ${b} videre fra ${a}, men jeg talte ${a} med. Jeg kom til ${s - 1}.`]], O = c5 ? [0, 1, 2] : mix([0, 1, 2]);
    if (c5) { W3[1][1] = 'Jeg regnede 8 + 8 = 16 og 16 + 1 = 17.'; W3[2][0] = 'Jeg regnede 7 + 7 = 14 og 14 + 1 = 15.'; }
    const own = c5 ? [9, 4] : until(() => { const x = big(); return x && x[0] + x[1] !== s ? x : null; });
    return { html: [
      part(`Tre børn har regnet ${a} + ${b}. Hvem har regnet forkert? Sæt ring om navnet.`, () => { const R = O.map((k, i) => [KIDS[nm[i]], k]); note(R.find((r) => r[1] === err)[0]); return `<div data-dm-item="q" data-dm-need="1" data-dm-fact='${JSON.stringify({ t: 'who', a, b, says: R.map(([n, k]) => [n, W3[k][k === err ? 1 : 0]]) })}' style="display:flex;flex-direction:column;gap:9px">${R.map(([n, k], i) => { K.page().printed.push(n); return card(`${kid(nm[i], 70)}<span class="dm-p" data-dm-opt="${n}" data-dm-right="${k === err ? 1 : 0}" data-dm-box style="font-size:18px;line-height:24px;min-width:70px">${n}</span>${text(W3[k][k === err ? 1 : 0], { w: 460 })}`, { h: 88 }); }).join('')}</div>`; }),
      part('Hvad gik galt? Skriv regnestykket rigtigt.', () => lines(1, `${a} + ${b} =`, `${s} (${['efter tieren skal man kun lægge resten til', c5 ? '8 + 8 er én for meget, så man skal trække én fra' : 'man skal lægge én til det dobbelte, ikke trække én fra', 'man skal ikke tælle det tal med, man begynder ved'][err]})`, W, 42)),
      part(`Hvordan regner du ${own[0]} + ${own[1]}? Tegn eller skriv.`, () => { note(`${own[0] + own[1]}, barnets egen måde`); return row([draw(560, 150), box(String(own[0] + own[1]), { w: 90, h: 64, fact: { t: 'const', n: own[0] + own[1] } })], 18); }),
      part('Sammenlign med en ven. Regnede I på samme måde?', () => { note('barnets eget svar'); return `<div data-dm-own="1">${row(['på samme måde', 'på hver sin måde'].map((x) => { K.page().printed.push(x); return `<span class="dm-p" style="font-size:18px;line-height:24px">${x}</span>`; }), 14)}</div>`; }),
    ] };
  },
};
const sub = (s) => `<div style="font-weight:800;font-size:16px;line-height:20px;color:${T.teal}">${s}</div>`;

/* ------------------------------------------------------------------ G1-677 */
const line20 = (lo, hi, w, o = {}) => { const st = (w - 44) / (hi - lo), X = (n) => 22 + (n - lo) * st, y = 48; return svg(w, 60, `<g transform="translate(0 -14)"><path d="M8 ${y} H${w - 6}" stroke="${INK}" stroke-width="2.4"/>` + Array.from({ length: hi - lo + 1 }, (_, i) => `<path d="M${X(lo + i)} ${y - 6} V${y + 6}" stroke="${INK}" stroke-width="1.8"/>` + tx(X(lo + i), y + 22, lo + i, 15)).join('') + (o.marks || []).map((m) => `<circle cx="${X(m)}" cy="${y}" r="6" fill="${CO}" stroke="${INK}" stroke-width="1.2"/>`).join('') + (o.hops || []).map(([a, b]) => `<path d="M${X(a)} ${y - 8} Q${(X(a) + X(b)) / 2} ${y - 8 - Math.min(34, 16 + (b - a) * 5)} ${X(b)} ${y - 8}" fill="none" stroke="${CO}" stroke-width="2.8"/>`).join('') + '</g>', { attr: ` data-dm-line20="${(o.marks || []).join()}"${o.hops ? ` data-dm-hopped="${o.hops.map((x) => x.join('-')).join()}"` : ''}` }); };
/** fix round: every sum in at most two of the five copies; level 1 (task 1, task 2), level 2 (three, three, the two hops), level 3 [place, a, b] */
const HOP1 = { 3: [[17, 13], [13, 11], [14, 11]], 4: [[17, 15], [13, 10], [12, 7]], 5: [[18, 14], [8, 6]] }, HOP2 = { 3: { 2: [8, 4], 3: [12, 10] } };
const TEN = { 1: [[12, 7], [16, 9], [15, 6], [14, 7], [17, 9], [14, 8], [13, 6]], 2: [[14, 6], [17, 8], [15, 9], [13, 9], [16, 7], [16, 8], [12, 6]], 3: [[13, 7], [13, 8], [14, 9], [17, 8], [13, 9], [14, 7], [13, 6]], 4: [[15, 6], [14, 8], [15, 9], [12, 7], [16, 9], [15, 8], [14, 9]], 5: [[12, 6], [16, 7], [15, 8], [17, 9], [16, 8], [14, 6], [15, 7]] };
const REST = { 3: [[0, 18, 3]], 4: [[1, 16, 3], [3, 19, 4]] };
PAGES['G1-677'] = {
  mode: 'forskel-taelop', title: 'Forskellen: tæl op fra 8 til 12',
  how: {
    1: 'Forskellen fortæller, hvor langt der er mellem to tal. Barnet hopper på talrækken fra det mindste tal til det største, tæller hoppene og fylder regnestykkerne ud.',
    2: 'Nu hopper barnet først op til 10 og så resten af vejen. Barnet skriver begge hop og lægger dem sammen.',
    3: 'Barnet regner på sin egen måde og sætter ring om den: at tælle op eller at trække fra. Så løser barnet tre historier om forskel. Læs dem højt, hvis barnet har brug for det.',
  },
  need: 'En blyant og en talrække fra 0 til 20 på gulvet eller bordet.',
  know: 'Svaret på 12 − 8 er forskellen mellem 12 og 8. Man kan også finde den ved at spørge: Hvor langt er der fra 8 op til 12?',
  talk: { 1: 'Hvordan ved du, hvor mange hop du skal bruge?', 2: 'Hvorfor er 10 et godt sted at holde en pause?', 3: 'Hvornår er det lettest at trække fra? Og hvornår er det lettest at tælle op?' },
  fn(lv) {
    const not = (a, b) => a === 12 && b === 8;
    if (lv === 1) {
      const S = many(3, () => { const b = ri(5, 15), d = ri(2, 5), a = b + d; return a <= 19 && !not(a, b) ? [a, b] : null; }, (x) => ['a' + x[0], 'b' + x[1], 'd' + (x[0] - x[1])]), Q0 = many(4, () => { const b = ri(4, 16), d = ri(1, 5), a = b + d; return a <= 20 && !not(a, b) && !S.some((s) => s[0] === a && s[1] === b) ? [a, b] : null; }, (x) => ['a' + x[0], 'b' + x[1]]), Q = Q0.map((x, i) => (HOP2[page().v] && HOP2[page().v][i]) || x); (HOP1[page().v] || []).forEach((x, i) => { if (x) S[i] = x; });
      return { html: [
        part('Tæl hoppene, og skriv forskellen.', () => S.map(([a, b], i) => { const lo = Math.max(0, b - 3), hi = lo + 11 > 20 ? 20 : lo + 11, l = lab(i); note(`${a - b} hop`); return card(`<div style="display:flex;flex-direction:column;gap:6px;width:100%"><div style="display:flex;align-items:center;gap:10px">${l}${text(`Fra ${b} til ${a} er der`, {})}${box(String(a - b), { fact: { t: 'const', n: a - b } })}${text('hop.', {})}<span style="flex:1"></span>${eq(`${a} − ${b} = [${a - b}]`)}</div>${line20(Math.min(lo, 9), Math.max(hi, 20 - 9 + 0), 630, { marks: [b, a], hops: Array.from({ length: a - b }, (_, j) => [b + j, b + j + 1]) })}</div>`, { h: 116 }); })),
        part('Tegn selv hoppene. Find forskellen.', () => cols(Q.map(([a, b], i) => card(`<div style="display:flex;flex-direction:column;gap:4px;width:100%">${row([lab(i), eq(`${a} − ${b} = [${a - b}]`)], 10)}${line20(Math.max(0, Math.min(b - 1, 11)), Math.max(0, Math.min(b - 1, 11)) + 8 > 20 ? 20 : Math.min(20, Math.max(a + 1, Math.min(b - 1, 11) + 8)), 296, {})}</div>`, { h: 112 })), 2)),
      ] };
    }
    if (lv === 2) {
      const S = until(() => { const q = many(6, () => { const b = ri(6, 9), a = ri(12, 17); return a - b >= 4 && a - b <= 9 && b !== 10 && !not(a, b) ? [a, b] : null; }, (x) => x.join()); return [q.slice(0, 3), q.slice(3)].every((g) => new Set(g.map((x) => x[1])).size === 3) ? q : null; }); if (TEN[page().v]) S.splice(0, 6, ...TEN[page().v].slice(0, 6)); const P2 = S.slice(0, 3), R = S.slice(3), at = spots(1, 3)[0];
      const why = TEN[page().v] ? TEN[page().v][6] : until(() => { const b = ri(6, 9), a = ri(12, 17); return a - b >= 4 && !S.some((s) => s[0] === a && s[1] === b) && 10 - b !== a - 10 ? [a, b] : null; });
      return { html: [
        part('Hop først til 10 og så resten af vejen.', () => P2.map(([a, b], i) => card(`<div style="display:flex;flex-direction:column;gap:6px;width:100%">${line20(5, 18, 630, { marks: [b, a], hops: [[b, 10], [10, a]] })}<div style="display:flex;align-items:center;gap:20px">${lab(i)}${eq(`[${10 - b}] + [${a - 10}] = [${a - b}]`)}${eq(`${a} − ${b} = [${a - b}]`)}</div></div>`, { h: 130 }))),
        part('Regn på samme måde.', () => cols(R.map(([a, b], i) => card(`<div style="display:flex;flex-direction:column;gap:9px">${row([lab(i), eq(`${a} − ${b} = [${a - b}]`)], 6)}${eq(`${b} + [${10 - b}] = 10`, { fs: 18 })}${eq(`10 + [${a - 10}] = ${a}`, { fs: 18 })}</div>`, { h: 138 })), 3)),
        part(`Hvilke to hop fører fra ${why[1]} til ${why[0]}? Sæt ring om dem.`, () => { const r = `${10 - why[1]} og ${why[0] - 10}`, p1 = 10 - why[1], p2 = why[0] - 10, w = mix([[p1, p2 + 1], [p1 + 1, p2], [p1, p2 - 1], [p1 - 1, p2]].filter((x) => x[0] > 0 && x[1] > 0 && x[0] !== x[1])).slice(0, 2).map((x) => x.join(' og ')); return choice(seat(r, mix(w), at), r, { fs: 20, gap: 18, fact: { t: 'twohops', a: why[0], b: why[1] } }); }),
      ] };
    }
    const small = many(2, () => { const a = ri(11, 19), b = ri(2, 3); return [a, b]; }), close = many(2, () => { const a = ri(11, 19), b = a - ri(1, 3); return b !== 10 && !not(a, b) ? [a, b] : null; }), Q = mix([...small.map((x) => [x, 'traek']), ...close.map((x) => [x, 'op'])]);
    (REST[page().v] || []).forEach(([i, a, b]) => { Q[i][0] = [a, b]; });
    /* the children of the series are in 0. and 1. klasse; the older children of the story have other names (fix round) */
    const [o1, o2] = [['Karl', 'Liv'], ['Sofie', 'Mads'], ['Mads', 'Liv'], ['Liv', 'Sofie'], ['Sofie', 'Karl']][(page().v - 1) % 5], nm = deal(KIDS, 4, 'k'), TL = deal([[(n, a, b) => `${o1} er ${a} år, og ${o2} er ${b} år. Hvor mange år ældre er ${o1}?`, 7, 14, 'år', 'v'], [(n, a, b) => `${n[2]} har ${b} klistermærker og vil gerne have ${a}. Hvor mange klistermærker mangler ${n[2]}?`, 11, 18, 'klistermærker', 't'], [(n, a, b) => `Bogen har ${a} sider. ${n[3]} har læst ${b} sider. Hvor mange sider er der tilbage?`, 12, 20, 'sider', 's'], [(n, a, b) => `Der er ${a} pladser i bussen. Der sidder ${b} mennesker. Hvor mange pladser er ledige?`, 13, 20, 'pladser', 'b'], [(n, a, b) => `Der er ${a} skridt hen til døren. ${n[2]} har gået ${b} skridt. Hvor mange skridt mangler ${n[2]}?`, 12, 19, 'skridt', 'a']], 3, 'historie');
    const NN = many(3, (i) => { const a = ri(TL[i][1], TL[i][2]), b = a - ri(2, 6); return b >= 5 && !not(a, b) ? [a, b] : null; }, (x) => ['d' + (x[0] - x[1]), 'a' + x[0]]);
    return { html: [
      part('Regn. Hvordan gjorde du? Sæt ring om din måde.', () => Q.map(([[a, b], w], i) => card(`${lab(i)}${eq(`${a} − ${b} = [${a - b}]`)}<span style="flex:1"></span><div data-dm-own="1">${flex(['Jeg talte op', 'Jeg trak fra'].map((x) => { K.page().printed.push(x); return `<span class="dm-p" data-dm-box style="font-size:17px;line-height:23px">${x}</span>`; }), 10)}</div>`, { h: 58 }))),
      part('Find forskellen, og skriv svaret.', () => TL.map((t, i) => { const [a, b] = NN[i], l = lab(i); note(`${a} − ${b} = ${a - b}, ${a - b} ${t[3]}`); return card(`${l}<div style="display:flex;flex-direction:column;gap:8px;flex:1">${text(t[0](nm, a, b), { w: 580 })}<div style="display:flex;align-items:center;gap:12px">${eq(`[${a}] − [${b}] = [${a - b}]`, { nokey: 1 })}<span style="flex:1"></span><span style="font-weight:700;font-size:18px">Svar:</span>${box(String(a - b), { fact: { t: 'const', n: a - b } })}<span style="font-weight:700;font-size:18px;width:120px">${t[3]}</span></div></div>`, { h: 104 }); })),
    ], key: 'Barnet må regne på begge måder.' };
  },
};
module.exports = { PAGES, SOL, RID, place, FURN, TOY, REL, frames, strat };
