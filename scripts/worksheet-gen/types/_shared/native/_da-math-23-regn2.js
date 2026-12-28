/**
 * _da-math-23-regn2.js: calculating and its words, own pages of batch da-math-23 (2026-12-28).
 *   svarnavne G3-297 · mellemregning G3-649 · metoder G2-635 · hjaelpemidler G3-990 · lommeregner G3-245 (new) · taldiktat G2-201 (new)
 * Several ways stand side by side and none is called the right one (Fælles Mål and its guidance ask for no fixed algorithm).
 */
'use strict';
const K = require('./_da-math-23-kit.js'), G = require('./_da-math-23-art.js'), { ord99 } = require('./_da-math-23-tal.js');
const { T, W, part, lab, card, cols, col, row, text, read, mid, box, eq, choice, lines, vast, svg, tx, shows, taulu, nimi, ri, pick, shuffle, many, deal, kopio, spot, joo, seat, nf, note, page, fact } = K;
const free = (w = 58, h = 36) => box(null, { w, h });
const D3 = (n) => String(n).padStart(3, '0').split('').map(Number);
const room = (w, h, inner = '') => `<div style="width:${w}px;height:${h}px;border:2px dashed ${T.grid};border-radius:8px;box-sizing:border-box;background:#FFFFFF;flex-shrink:0">${inner}</div>`;

/* ------------------------------------------------------------------ G3-297: the words for the four answers */
const NAVN = { '+': 'sum', '−': 'forskel', '·': 'produkt', ':': 'kvotient' }, SPOERG = { '+': 'summen', '−': 'forskellen', '·': 'produktet', ':': 'kvotienten' };
const AF = { '+': (a, b) => `Summen af ${a} og ${b} er`, '−': (a, b) => `Forskellen på ${a} og ${b} er`, '·': (a, b) => `Produktet af ${a} og ${b} er`, ':': (a, b) => `Divider ${a} med ${b}. Kvotienten er` };
const OPS = ['+', '−', '·', ':'];
const stykke = (op) => many(1, () => {
  if (op === '+') { const a = ri(24, 68), b = ri(13, 29); return a === b ? null : [a, op, b, a + b]; }
  if (op === '−') { const a = ri(45, 96), b = ri(12, 38); return a - b === b || a - b < 5 ? null : [a, op, b, a - b]; }
  const a = ri(3, 9), b = ri(3, 9); return a === b ? null : op === '·' ? [a, op, b, a * b] : [a * b, op, a, b];
})[0];
const stykker = (ops) => many(ops.length, (i) => stykke(ops[i]), ([a, o, b, s]) => [`${a}${o}${b}`, 's' + s + o]);
const vis4 = ([a, o, b, s], w = 168) => { page().printed.push(`${a} ${o} ${b} = ${s}`); return `<span data-dn-box style="font-size:21px;font-weight:700;width:${w}px;flex-shrink:0;white-space:nowrap">${a} ${o} ${b} = <b style="font-weight:900;color:${T.teal};font-size:24px">${s}</b></span>`; };
const svarnavne = {
  mode: 'svarnavne', title: 'Sum, forskel, produkt og kvotient',
  how: {
    1: 'Skriv et plusstykke, et minusstykke, et gangestykke og et delestykke på tavlen, og sig, hvad svarene hedder. Visk ordene ud, før barnet begynder.',
    2: 'Sig regnestykkerne højt med de nye ord. I hverdagen må I gerne blive ved med at sige plus, minus, gange og dele.',
    3: 'Barnet sætter først en streg under det ord, der fortæller, hvad der skal regnes. I gåden er det en hjælp at finde de tal, der passer til produktet, og så prøve summen.',
  },
  know: 'Svaret på et plusstykke er en sum, på et minusstykke en forskel (også kaldt differens), på et gangestykke et produkt og på et delestykke en kvotient. At dividere er det samme som at dele, og tegnet er et kolon: 12 : 4.',
  fn(level) {
    if (level === 1) {
      const A = stykker(shuffle([...OPS, pick(['+', '−']), pick(['·', ':'])]));
      const p1 = part('Hvad kalder man svaret? Sæt ring om ordet.', () => col(A.map((z, i) => { const L = lab(i), o = z[1], w = shuffle(OPS.filter((x) => x !== o)).slice(0, 2).map((x) => NAVN[x]); return card([L, vis4(z), choice(seat(NAVN[o], w, spot(i, 3, 'navn')), NAVN[o], { w: 106, fact: { nimi: o } })], { h: 50, st: 'gap:16px' }); }), 7));
      const Q = many(3, (i) => { const z = stykke(OPS[(i + page().v) % 4]); return A.some((q) => q[3] === z[3]) ? null : z; }, ([a, , b, s]) => [s, a + 'x' + b]);
      const p2 = part('Hvilket regnestykke passer? Sæt ring om det.', () => col(Q.map(([a, o, b, s], i) => { const L = lab(i), w = many(2, (k) => { const z = stykke(OPS[(OPS.indexOf(o) + 1 + k) % 4]); return z[3] === s ? null : z; }, (z) => z[1]), f = (z) => `${z[0]} ${z[1]} ${z[2]}`; return card([L, text(`${o === '·' ? 'Produktet' : o === '+' ? 'Summen' : o === '−' ? 'Forskellen' : 'Kvotienten'} er ${s}.`, { w: 180 }), choice(seat(f([a, o, b]), w.map(f), (spot(i, 3, 'stykke') + (i === 2 && [0, 1].every((j) => spot(j, 3, 'stykke') === spot(2, 3, 'stykke')) ? 1 : 0)) % 3), f([a, o, b]), { w: 106, fs: 19, why: `${f([a, o, b])} = ${s}` })], { h: 54 }); }), 7));
      return { html: [p1, p2] };
    }
    if (level === 2) {
      const A = stykker(shuffle(OPS)), bank = K.sekoita(['forskel', 'kvotient', 'produkt', 'sum']);
      const p1 = part(`Skriv, hvad svaret hedder: ${bank.slice(0, 3).join(', ')} eller ${bank[3]}.`, () => cols(A.map((z, i) => { const L = lab(i); note(NAVN[z[1]]); return card(col([row([L, vis4(z)], 6), row([text('Svaret er en/et'), box(NAVN[z[1]], { w: 118 }).replace('data-dn-key=', `${fact({ navn: z[1] })} data-dn-key=`)], 7)], 7), { st: 'padding:9px 12px' }); }), 2));
      const B = many(6, (i) => stykke([...OPS, '−', ':'][(i + page().v) % 6]), ([a, o, b, s]) => [`${a}${o}${b}`, 's' + s]).filter((z) => !A.some((q) => q[0] === z[0] && q[2] === z[2]));
      const p2 = part('Regn, og skriv svaret.', () => col(B.map(([a, o, b, s], i) => card([lab(i), text(AF[o](a, b), { w: 390 }), eq(`[${s}]`, { plain: 1, w: 64, key: `${a} ${o} ${b} = ${s}`, why: `${a} ${o} ${b} = ${s}` })], { h: 48, st: 'padding:6px 12px' })), 6));
      return { html: [p1, p2] };
    }
    const A = stykker(shuffle(OPS));
    const p1 = part('Skriv regnestykket, og regn det ud.', () => col(A.map(([a, o, b, s], i) => card([lab(i), text(`${o === ':' ? `Divider ${a} med ${b}.` : `Tallene er ${a} og ${b}.`} Hvad er ${SPOERG[o]}?`, { w: 350 }), eq(`[${a}] [${o}] [${b}] = [${s}]`, { w: 50, fs: 20 })], { st: 'padding:8px 9px;gap:6px', h: 60 })), 7));
    const R = kopio([[[2, 5], [5, 6]], [[4, 8], [2, 9]], [[3, 9], [6, 7]], [[4, 9], [3, 5]], [[8, 9], [4, 5]]]);
    const p2 = part('Find de to tal, der passer.', () => cols(R.map(([a, b], i) => card(col([row([lab(i), text(`Summen er ${a + b}.`)]), text(`Produktet er ${a * b}.`), row([text('Tallene er'), box(String(a), { w: 46, why: `${a} · ${b} = ${a * b}` }), text('og'), box(String(b), { w: 46, why: `${a} + ${b} = ${a + b}` })], 8), (note(`${a} og ${b} (begge rækkefølger er rigtige)`), '')], 6))), 2));
    const [x, y] = kopio([[7, 6], [3, 4], [5, 8], [6, 9], [4, 7]]), z = kopio(['en forskel på 25', 'en sum på 60', 'et produkt på 24', 'en forskel på 40', 'et produkt på 36']), ex = kopio(['65 − 40 = 25', '45 + 15 = 60', '4 · 6 = 24', '90 − 50 = 40', '4 · 9 = 36']);
    const p3 = part('Find selv på regnestykker.', () => col([card(col([text(`Et delestykke med kvotienten ${y}:`), lines(1, '', `for eksempel ${x * y} : ${x} = ${y}`, 640)], 2), { st: 'padding:8px 12px' }), card(col([text(`Et regnestykke med ${z}:`), lines(1, '', `for eksempel ${ex}`, 640)], 2), { st: 'padding:8px 12px' })], 7));
    return { html: [p1, p2, p3] };
  },
};

/* ------------------------------------------------------------------ G3-649 */
const plus3 = (lo = 120, hi = 590) => { const a = ri(lo, hi), b = ri(112, 390), x = D3(a), y = D3(b), c = [x[1] + y[1] > 9, x[2] + y[2] > 9]; return x.includes(0) || y.includes(0) || c[0] === c[1] || a + b > 970 || a === b || (x[2] + y[2]) % 10 === 0 || (x[1] + y[1]) % 10 === 0 ? null : [a, b]; };
const dele = (a, b) => [100, 10, 1].map((u, i) => [D3(a)[i] * u, D3(b)[i] * u, (D3(a)[i] + D3(b)[i]) * u]);
const mellemregning = {
  mode: 'mellemregning', title: 'Skriv dine mellemregninger: 247 + 135',
  how: {
    1: 'Sig hver mellemregning højt: to hundrede plus et hundrede, fyrre plus tredive, syv plus fem. Læg til sidst de tre resultater sammen.',
    2: 'Barnet deler selv tallene op og vælger selv, om det begynder med hundrederne eller med enerne. Begge dele giver det samme svar.',
    3: 'Lad barnet regne på sin egen måde og skrive det ned, så en anden kan følge med. En mellemregning er god, når man kan se, hvordan man kom frem til svaret.',
  },
  know: 'En mellemregning er det, man skriver ned undervejs. 247 + 135 kan regnes som 200 + 100, 40 + 30 og 7 + 5. Det er lige rigtigt at begynde forfra og bagfra.',
  fn(level) {
    if (level === 1) {
      const A = many(4, () => plus3(120, 480), ([a, b]) => [a, b, a + b]);
      const p1 = part('Regn delene. Læg dem sammen til sidst.', () => cols(A.map(([a, b], i) => { const L = lab(i), D = dele(a, b); page().printed.push(`${a} + ${b}`); return card(col([row([L, text(`${a} + ${b}`, { fs: 22 })], 8), ...D.map(([x, y, z]) => `<div style="padding-left:32px">${eq(`${x} + ${y} = [${z}]`, { w: 60, h: 32, fs: 20 })}</div>`), `<div style="padding-left:32px">${row([text('I alt'), eq(`[${a + b}]`, { plain: 1, w: 66, h: 34, why: `${a} + ${b} = ${a + b}` })], 8)}</div>`], 6), { st: 'padding:10px 12px' }); }), 2));
      const B = many(3, () => { const q = plus3(120, 480); return q && !A.some((x) => x[0] === q[0]) ? q : null; }, ([a, b]) => [a, a + b]);
      const p2 = part('Læg mellemregningerne sammen.', () => col(B.map(([a, b], i) => card([lab(i), text(`${a} + ${b}:`, { w: 112, fs: 20 }), eq(`${dele(a, b).map((x) => x[2]).join(' + ')} = [${a + b}]`, { w: 66 })], { h: 52 })), 7));
      return { html: [p1, p2] };
    }
    if (level === 2) {
      const A = many(2, () => plus3(), ([a, b]) => [a, b, a + b]);
      const p1 = part('Del tallene op, og regn. Du vælger selv, hvor du begynder.', () => cols(A.map(([a, b], i) => { const L = lab(i), D = dele(a, b); page().printed.push(`${a} + ${b}`); return card(col([row([L, text(`${a} + ${b}`, { fs: 22 })], 8), ...D.map(([x, y, z]) => eq(`[${x}] + [${y}] = [${z}]`, { w: 60, h: 34, fs: 20 })), row([text('I alt'), eq(`[${a + b}]`, { plain: 1, w: 66, h: 34, why: `${a} + ${b} = ${a + b}` })], 8)], 8, 'padding-left:4px'), { st: 'padding:11px 12px' }); }), 2));
      const B = many(4, () => { const q = plus3(); return q && !A.some((x) => x[0] === q[0]) ? q : null; }, ([a, b]) => [a, a + b]);
      const p2 = part('Skriv hundreder, tiere og enere hver for sig. Læg dem sammen.', () => col(B.map(([a, b], i) => { const D = dele(a, b); return card([lab(i), eq(`${a} + ${b} = [${D[0][2]}] + [${D[1][2]}] + [${D[2][2]}] = [${a + b}]`, { w: 60, fs: 20 })], { h: 56 }); }), 7));
      return { html: [p1, p2] };
    }
    const A = many(2, () => plus3(), ([a, b]) => [a, b, a + b]);
    const p1 = part('Regn på din egen måde. Skriv alle dine mellemregninger.', () => cols(A.map(([a, b], i) => card(col([row([lab(i), text(`${a} + ${b}`, { fs: 22 })], 8), (note(`for eksempel ${dele(a, b).map((x) => x[2]).join(' + ')}`), room(300, 128)), vast(a + b, '', `${a} + ${b} = ${a + b}`)], 8), { st: 'padding:10px 12px' })), 2));
    const [a, b] = many(1, () => { const q = plus3(); return q && !A.some((x) => x[0] === q[0]) ? q : null; })[0], D = dele(a, b), w = spot(0, 3, 'fejl'), n = nimi(0), bad = D.map(([x, y, z], i) => `${x} + ${y} = ${i === w ? z + [100, 10, 1][i] * (page().v % 2 ? 1 : -1) : z}`), order = page().v % 2 ? [0, 1, 2] : [2, 1, 0];
    const p2 = part(`${n.n} har regnet ${a} + ${b}. Én mellemregning er forkert. Sæt ring om den.`, () => card([choice(order.map((i) => bad[i]), bad[w], { stack: true, w: 200, fact: { fejl: [a, b] } }), col([row([text('Den skal være'), eq(`[${D[w][0]}] + [${D[w][1]}] = [${D[w][2]}]`, { w: 58 })], 8), row([text('Det rigtige svar er'), eq(`[${a + b}]`, { plain: 1, w: 66, why: `${a} + ${b} = ${a + b}` })], 8)], 14)], { st: 'padding:11px 14px;gap:34px' }));
    const [h, t, e] = kopio([[500, 80, 13], [700, 60, 15], [400, 110, 8], [600, 90, 12], [800, 50, 16]]), ex = kopio([[236, 357], [327, 448], [154, 364], [246, 456], [538, 328]]);
    const p3 = part(`Hvilket regnestykke kan give mellemregningerne ${h} + ${t} + ${e}?`, () => card(col([row([free(86), text('+', { fs: 22 }), free(86), text('=', { fs: 22 }), eq(`[${h + t + e}]`, { plain: 1, w: 72, why: `${h} + ${t} + ${e} = ${h + t + e}`, key: `for eksempel ${ex[0]} + ${ex[1]} = ${h + t + e}` })], 9), text('Lad en makker tjekke dit regnestykke.', { fs: 17 })], 8)));
    return { html: [p1, p2, p3] };
  },
};

/* ------------------------------------------------------------------ G2-635 */
/** an empty number line with two jumps from a; the landing places are boxes */
function hop(a, j1, j2, o = {}) {
  const w = 306, h = 98, X = [26, 176, 262], y = 56, arc = (x1, x2, s) => `<path d="M${x1} ${y} Q${(x1 + x2) / 2} ${y - 44} ${x2} ${y}" fill="none" stroke="${T.coral}" stroke-width="2.6"/>${tx((x1 + x2) / 2, 21, s, 18, { c: T.coral })}`;
  const s1 = `${a} + ${j1} = ${a + j1}`, s2 = `${a + j1} + ${j2} = ${a + j1 + j2}`; if (!o.nokey) { note(s1); note(s2); }
  const at = (x, html) => `<div style="position:absolute;left:${x}px;top:62px">${html}</div>`;
  return shows(`<div style="position:relative;width:${w}px;height:${h}px">${svg(w, h, `<line x1="6" y1="${y}" x2="${w - 6}" y2="${y}" stroke="${T.ink}" stroke-width="2.6"/>${X.map((x) => `<line x1="${x}" y1="${y - 7}" x2="${x}" y2="${y + 5}" stroke="${T.ink}" stroke-width="2.4"/>`).join('')}${arc(X[0], X[1], `+ ${j1}`)}${arc(X[1], X[2], `+ ${j2}`)}${tx(X[0], y + 27, a, 20)}`)}${at(X[1] - 25, box(String(a + j1), { w: 50, h: 32, why: s1 }))}${at(X[2] - 25, box(String(a + j1 + j2), { w: 50, h: 32, why: s2 }))}</div>`, { hop: [a, j1, j2] });
}
const over10 = (lo = 2, hi = 5) => { const a = ri(lo, hi) * 10 + ri(5, 8), b = ri(1, 3) * 10 + ri(3, 8); return (a % 10) + (b % 10) < 11 || a + b > 95 || a % 10 === b % 10 ? null : [a, b]; };
const maaden = (t, inner) => card(col([text(t, { fs: 17 }), inner], 7), { st: 'padding:9px 10px;align-items:flex-start' });
const stil = (a, b, k) => { const t = [a - a % 10, b - b % 10], e = [a % 10, b % 10], S = [`${t[0]} + ${t[1]} = [${t[0] + t[1]}]`, `${e[0]} + ${e[1]} = [${e[0] + e[1]}]`, k > 1 ? `[${t[0] + t[1]}] + [${e[0] + e[1]}] = [${a + b}]` : `${t[0] + t[1]} + ${e[0] + e[1]} = [${a + b}]`]; return col(S.map((s) => eq(s, { w: 48, h: 32, fs: 20 })), 5); };
const metoder = {
  mode: 'metoder', title: 'Min måde og din måde: sammenlign metoder',
  how: {
    1: 'Regn det samme stykke på begge måder. Spørg: Hvor kan man se de 20 på tallinjen, og hvor kan man se dem i den anden måde?',
    2: 'Lad to børn forklare hver sin måde for hinanden. Når der er en fejl, leder I efter det trin, hvor den er. Selve måden kan godt være rigtig.',
    3: 'Snak om, hvornår en måde er smart. Tæt på en hel tier er det nemt at flytte lidt. Barnet må gerne vælge noget andet end jer.',
  },
  know: 'Der er flere rigtige måder at regne 47 + 28 på. En god måde er en, som barnet selv kan forklare. Hør på forklaringen, også når svaret er rigtigt.',
  fn(level) {
    const n = nimi(0), m = nimi(1), E = nimi(2);
    if (level === 1) {
      const A = many(2, () => over10(), ([a, b]) => [a, b, a + b]);
      const P = A.map(([a, b], i) => part(`${a} + ${b} på to måder. Regn begge.`, () => cols([maaden(`${(i ? m : n).n} hopper på tallinjen:`, hop(a, b - b % 10, b % 10)), maaden(`${(i ? n : m).n} tager tiere og enere hver for sig:`, stil(a, b, 1))], 2)));
      const [c, d] = many(1, () => { const q = over10(); return q && !A.some((x) => x[0] === q[0] || x[1] === q[1]) ? q : null; })[0];
      const p3 = part(`Hvordan vil du regne ${c} + ${d}? Vis det.`, () => col([row([room(430, 104), vast(c + d, '', `${c} + ${d} = ${c + d}`)], 18), lines(1, 'Jeg begyndte med', 'barnets egen måde')], 8));
      return { html: [...P, p3] };
    }
    if (level === 2) {
      const [a, b] = many(1, () => over10())[0], u = b - b % 10;
      const p1 = part(`To måder at regne ${a} + ${b} på. Regn begge.`, () => cols([maaden(`${n.n} hopper på tallinjen:`, hop(a, u, b % 10)), maaden(`${m.n} tager tiere og enere hver for sig:`, stil(a, b, 2))], 2));
      const [c, d] = many(1, () => { const q = over10(3, 6); return q && q[0] !== a && q[1] !== b ? q : null; })[0], ct = c - c % 10, dt = d - d % 10, es = c % 10 + d % 10, kind = page().v % 3, bad = kind === 1 ? [`${ct} + ${dt} = ${ct + dt - 10}`, `${c % 10} + ${d % 10} = ${es}`, `${ct + dt - 10} + ${es} = ${ct + dt + es - 10}`] : kind === 2 ? [`${ct} + ${dt} = ${ct + dt}`, `${c % 10} + ${d % 10} = ${es}`, `${ct + dt} + ${es} = ${ct + dt + es - 10}`] : [`${ct} + ${dt} = ${ct + dt}`, `${c % 10} + ${d % 10} = ${es - 1}`, `${ct + dt} + ${es - 1} = ${ct + dt + es - 1}`], w = kind === 1 ? 0 : kind === 2 ? 2 : 1;
      const p2 = part(`${E.n} har regnet ${c} + ${d}. I hvilket trin er der en fejl? Sæt ring om det.`, () => card([choice(bad, bad[w], { stack: true, w: 176, fact: { trin: [c, d] } }), col([text('Det rigtige trin er:'), eq(kind === 1 ? `[${ct}] + [${dt}] = [${ct + dt}]` : kind === 2 ? `[${ct + dt}] + [${es}] = [${c + d}]` : `[${c % 10}] + [${d % 10}] = [${es}]`, { w: 54 }), row([text(`Så er ${c} + ${d}`), eq(`= [${c + d}]`, { plain: 1, w: 54, why: `${c} + ${d} = ${c + d}`, key: `${c} + ${d} = ${c + d}` })], 6)], 9)], { st: 'padding:10px 14px;gap:40px' }));
      const [e, f] = many(1, () => { const q = over10(); return q && ![a, c].includes(q[0]) && ![b, d].includes(q[1]) ? q : null; })[0];
      const p3 = part(`Regn ${e} + ${f} på din måde. Fortæl så, hvad du gjorde.`, () => col([row([room(430, 110), vast(e + f, '', `${e} + ${f} = ${e + f}`)], 18), lines(2, 'Jeg begyndte med', 'barnets egen måde')], 8));
      return { html: [p1, p2, p3] };
    }
    const [a, b] = many(1, () => { const a = ri(1, 5) * 10 + 9, b = ri(1, 3) * 10 + ri(4, 7); return a + b > 95 ? null : [a, b]; })[0];
    const p1 = part(`Tre måder at regne ${a} + ${b} på. Regn dem alle.`, () => col([cols([maaden(`${n.n} hopper på tallinjen:`, hop(a, b - b % 10, b % 10)), maaden(`${m.n} tager tiere og enere hver for sig:`, stil(a, b, 2))], 2), card([text(`${E.n} flytter 1 fra ${b} over til ${a}:`, { w: 270 }), eq(`[${a + 1}] + [${b - 1}] = [${a + b}]`, { w: 52 })], { h: 54 })], 8));
    const Q = many(2, (i) => { const x = i ? over10() : [ri(2, 5) * 10 + 9, ri(1, 3) * 10 + ri(3, 7)]; return !x || x[0] + x[1] > 96 || x[0] === a || x[1] === b ? null : x; }, ([x, y]) => ['x' + x, 'y' + y]);
    const p2 = part('Hvilken måde vil du bruge her? Regn, og forklar hvorfor.', () => col(Q.map(([x, y], i) => card(col([row([lab(i), eq(`${x} + ${y} = [${x + y}]`, { w: 56 })], 8), lines(2, 'Jeg vælger', 'barnets eget valg', 640)], 3), { st: 'padding:8px 12px' })), 8));
    const [q3, k3] = kopio([['Det er nemmest at hoppe på tallinjen, når …', 'når det andet tal er lille, eller når man kan se tallinjen for sig'], ['Det er nemmest at tage tiere og enere hver for sig, når …', 'når begge tal er store'], ['Det er nemmest at flytte 1, når …', 'når det ene tal slutter på 9'], ['Jeg vil helst ikke hoppe på tallinjen, når …', 'når der skal mange hop til'], ['Hvis to måder ikke giver det samme svar, så …', 'så er der en fejl, og jeg regner igen']]), p3 = part(`Skriv færdig: ${q3}`, () => lines(2, '', `for eksempel: ${k3}`, W));
    return { html: [p1, p2, p3] };
  },
};

/* ------------------------------------------------------------------ G3-990 */
const VEJ = ['i hovedet', 'på papir', 'lommeregner'];
/** the child's own choice: three words to circle, no key */
const valg = () => { page().printed.push(...VEJ); return `<div style="display:flex;gap:6px;flex-shrink:0">${VEJ.map((x) => `<span class="dn-o" data-dn-box data-dn-frit="1" style="font-size:16px;padding:4px 9px">${x}</span>`).join('')}</div>`; };
const runde = (i) => [[ri(2, 5) * 100, ri(2, 4) * 100], [ri(3, 8) * 100 + 50, 50], [ri(2, 6) * 100, ri(3, 8) * 10]][i % 3];
const skaeve = () => { const a = ri(234, 578), b = ri(156, 389); return a % 10 < 4 || b % 10 < 6 || Math.floor(a / 10) % 10 < 3 || Math.floor(b / 10) % 10 < 5 || a + b > 960 || a % 10 > 8 || b % 10 > 8 ? null : [a, b]; };
const hjaelpemidler = {
  mode: 'hjaelpemidler', title: 'Hoved, papir eller lommeregner?',
  how: {
    1: 'Lad børnene fortælle, hvilket regnestykke de kan svare på med det samme, og hvorfor. Der må gerne være en lommeregner på bordet.',
    2: 'Barnet vælger selv, sætter ring og regner. Sammenlign bagefter: Hvem valgte noget andet, og hvad gik hurtigst?',
    3: 'Bed om en grund, ikke bare et valg. »Det er hurtigst« er en god grund, når barnet kan vise det.',
  },
  know: 'Det er en dygtighed at vælge hjælpemiddel. 300 + 200 går hurtigere i hovedet end på en lommeregner. Der er sjældent kun ét rigtigt valg, så hør på begrundelsen.',
  fn(level) {
    if (level === 1) {
      const R = many(3, (i) => runde(i + page().v), ([a, b]) => [a, a + b]), X = many(6, () => skaeve(), ([a, b]) => [a, b]);
      const p1 = part('Hvilket stykke er nemmest i hovedet? Sæt ring, og skriv svaret.', () => col(R.map(([a, b], i) => { const L = lab(i), f = ([x, y]) => `${x} + ${y}`; return card([L, choice(seat(f([a, b]), [f(X[2 * i]), f(X[2 * i + 1])], kopio([spot(i, 3, 'let'), i, spot(i, 3, 'let'), spot(i, 3, 'let'), (i + 2) % 3])), f([a, b]), { w: 124, fact: { let: 1 } }), text('Svaret er', { fs: 17 }), eq(`[${a + b}]`, { plain: 1, w: 66, why: `${a} + ${b} = ${a + b}` })], { h: 78, st: 'padding:8px 10px;gap:9px' }); }), 8));
      const Y = shuffle([many(1, () => { const q = [ri(5, 9) * 100, ri(1, 4) * 100]; return R.some((x) => x[0] === q[0]) ? null : [q[0], '−', q[1]]; })[0], many(1, () => { const a = ri(41, 68), b = ri(13, 28); return (a % 10) + (b % 10) < 11 ? null : [a, '+', b]; })[0], many(1, () => { const q = skaeve(); return q && !X.some((x) => x[0] === q[0]) ? [q[0], '+', q[1]] : null; })[0], [ri(3, 9) * 10, '+', ri(2, 9)]]);
      const p2 = part('Hvad vil du bruge? Sæt ring om dit valg, og regn.', () => col(Y.map(([a, o, b], i) => card([lab(i), text(`${a} ${o} ${b}`, { w: 108, fs: 20 }), valg(), eq(`= [${o === '+' ? a + b : a - b}]`, { plain: 1, w: 66, why: `${a} ${o} ${b} = ${o === '+' ? a + b : a - b}`, key: `${a} ${o} ${b} = ${o === '+' ? a + b : a - b}` })], { h: 60, st: 'padding:8px 10px;gap:12px' })), 8));
      return { html: [p1, p2] };
    }
    const three = many(1, () => { const a = [ri(4, 8) * 100, '+', ri(1, 2) * 100 + (level > 2 ? 50 : 0)], b = skaeve(), c = skaeve(); return !b || !c || b[0] === c[0] ? null : [a, [b[0], '+', b[1]], [c[0] + c[1], '−', c[1]]]; })[0], res = ([a, o, b]) => (o === '+' ? a + b : a - b);
    if (level === 2) {
      const L5 = shuffle([...three, [ri(5, 9) * 100, '−', ri(1, 4) * 10], many(1, () => { const k = ri(3, 6), n = pick([20, 30, 40, 50]); return k * 10 === n ? null : [k, '·', n]; })[0]]), rs = ([a, o, b]) => (o === '·' ? a * b : res([a, o, b]));
      const p1 = part('Hvad vil du bruge? Sæt ring om dit valg, og regn.', () => col(L5.map((q, i) => card([lab(i), text(q.join(' '), { w: 116, fs: 20 }), valg(), eq(`= [${rs(q)}]`, { plain: 1, w: 66, why: `${q.join(' ')} = ${rs(q)}`, key: `${q.join(' ')} = ${rs(q)}` })], { h: 60, st: 'padding:8px 10px;gap:12px' })), 8));
      const [x, y] = kopio([[300, 200], [400, 500], [600, 300], [500, 200], [200, 700]]), n = nimi(0), m = nimi(1);
      const p2 = part('Hvem er først færdig? Forklar.', () => col([read(`${n.n} taster ${x} + ${y} = på en lommeregner. ${m.n} regner ${x} + ${y} i hovedet.`), lines(3, '', `${m.n}: ${x / 100} hundreder og ${y / 100} hundreder er ${(x + y) / 100} hundreder; ${n.n} skal trykke på otte taster`)], 7));
      const [q3, k3] = kopio([['Skriv et regnestykke, du ville bruge en lommeregner til.', 'et stykke med flere store tal'], ['Skriv et regnestykke, du helst vil regne på papir.', '376 + 258'], ['Skriv et regnestykke, du kan regne hurtigere i hovedet end på en lommeregner.', '400 + 200'], ['Hvornår er det godt at have en lommeregner? Giv et eksempel.', 'når man skal lægge mange priser sammen'], ['Skriv et minusstykke, du kan regne i hovedet.', '700 − 200']]), p3 = part(q3, () => lines(1, '', `for eksempel ${k3}`));
      return { html: [p1, p2, p3] };
    }
    const L3 = shuffle(three);
    const p1 = part('Vælg, regn, og skriv, hvorfor du valgte sådan.', () => col(L3.map((q, i) => card(col([row([lab(i), text(q.join(' '), { w: 116, fs: 20 }), valg(), eq(`= [${res(q)}]`, { plain: 1, w: 66, why: `${q.join(' ')} = ${res(q)}`, key: `${q.join(' ')} = ${res(q)}` })], 12), lines(1, 'fordi', '', 640)], 2), { st: 'padding:8px 10px' })), 8));
    const n = nimi(0), [c, d] = many(1, () => { const q = skaeve(); return q && !three.some((z) => z[0] === q[0]) && q[0] - q[1] > 60 ? q : null; })[0], ok = joo(0, 1, 'ov'), show = ok ? c + d : c - d, ov = Math.round(c / 100) * 100 + Math.round(d / 100) * 100;
    const p2 = part(`${n.n} taster ${c} + ${d}. Kan svaret passe?`, () => card([G.lommeregner(nf(show), { w: 104 }), col([row([text('Overslag:'), eq(`${Math.round(c / 100) * 100} + ${Math.round(d / 100) * 100} = [${ov}]`, { w: 66 })], 8), row([text(`Kan ${nf(show)} være rigtigt?`), choice(['ja', 'nej'], ok ? 'ja' : 'nej', { w: 62, why: `${c} + ${d} ${ok ? '=' : '>'} ${show}` })], 10), lines(2, 'fordi', ok ? `overslaget er ${ov}, og ${show} ligger tæt på` : `overslaget er ${ov}, og ${show} er alt for lidt; ${n.n} har nok tastet minus i stedet for plus`, 480)], 7)], { st: 'padding:9px 14px;gap:22px' }));
    const [q3, k3] = kopio([['regnestykke til hver', '400 + 300'], ['plusstykke til hver', '400 + 300'], ['minusstykke til hver', '800 − 300'], ['regnestykke til hver. Svaret skal være over 500', '500 + 200'], ['regnestykke om penge til hver', '200 kr. + 50 kr.']]), p3 = part(`Find selv på et ${q3}.`, () => col(['I hovedet:', 'På papir:', 'Lommeregner:'].map((s) => lines(1, s, '', W)), 0));
    note(`barnets egne regnestykker, for eksempel ${k3} i hovedet`);
    return { html: [p1, p2, p3] };
  },
};

/* ------------------------------------------------------------------ G3-245 (new): the calculator */
const TAST = [['+', 'plus'], ['−', 'minus'], ['=', 'er lig med'], ['C', 'slet'], ['·', 'gange'], [':', 'dividere']];
/** every number that one slip makes of a number */
const slip = { dobbelt: (n) => [...new Set(String(n).split('').map((c, i, L) => +[...L.slice(0, i + 1), ...L.slice(i)].join('')))], mangler: (n) => (n < 10 ? [] : [...new Set(String(n).split('').map((c, i, L) => +L.filter((_, j) => j !== i).join('')))]), byttet: (n) => { const L = String(n).split(''), out = []; for (let i = 0; i + 1 < L.length; i++) { const M = L.slice(); [M[i], M[i + 1]] = [M[i + 1], M[i]]; if (M.join('') !== L.join('')) out.push(+M.join('')); } return out; } };
/** every way in which ONE slip makes a + b into the display d: [kind, x, sign, y] */
function slips(a, b, d) { const out = []; if (a - b === d) out.push(['minus', a, '−', b]); for (const k of Object.keys(slip)) { for (const x of slip[k](a)) if (x + b === d) out.push([k, x, '+', b]); for (const y of slip[k](b)) if (a + y === d) out.push([k, a, '+', y]); } return out; }
const SKET = { minus: 'minus i stedet for plus', dobbelt: 'et ciffer tastet to gange', mangler: 'et ciffer mangler', byttet: 'to cifre byttet om' };
const lommeregner = {
  mode: 'lommeregner', title: 'Lommeregneren: gæt, tast og tjek',
  how: {
    1: 'Barnet gætter først og skriver sit gæt. Så taster det på en rigtig lommeregner og skriver tallet fra displayet. Gættet behøver ikke at være helt rigtigt. Spørg: Ligger de to tal tæt på hinanden?',
    2: 'Rund af til hele hundreder, og læg dem sammen i hovedet. Er displayet langt fra overslaget, er der nok tastet forkert.',
    3: 'Barnet regner først ud, hvad displayet skulle have vist. Så prøver det på en rigtig lommeregner, hvilken fejl der giver det forkerte tal.',
  },
  know: 'En lommeregner regner kun det, man taster. Derfor gætter man først. På mange lommeregnere hedder slettetasten C, på nogle AC eller CE.',
  fn(level) {
    if (level === 1) {
      const K5 = kopio([['+', '7', '=', 'C', '−'], ['C', '−', '4', '+', '='], ['=', '+', '−', '9', 'C'], ['−', 'C', '+', '=', '3'], ['6', '=', 'C', '−', '+']]), navn = (k) => (/\d/.test(k) ? 'tal' : TAST.find((x) => x[0] === k)[1]);
      const bank = kopio([['slet', 'tal', 'minus', 'er lig med', 'plus'], ['plus', 'slet', 'er lig med', 'tal', 'minus'], ['tal', 'minus', 'slet', 'plus', 'er lig med'], ['er lig med', 'plus', 'tal', 'minus', 'slet'], ['minus', 'er lig med', 'plus', 'slet', 'tal']]);
      const p1 = part('Hvad hedder tasterne? Skriv det rigtige ord under hver tast.', () => col([mid(row(bank.map((x) => text(x)), 34)), `<div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px">${K5.map((k, i) => { const L = lab(i), n = navn(k); note(n); return card(col([row([L, G.tast(k, 78)], 8), box(n, { w: 114, h: 46 }).replace('data-dn-key=', `${fact({ tast: k })} data-dn-key=`)], 16, 'align-items:center;width:100%'), { st: 'padding:16px 4px' }); }).join('')}</div>`], 16, 'padding-top:8px'));
      const A = many(5, (i) => { const a = ri(21, 68), b = ri(12, 35); return i % 2 ? (a - b < 8 || a % 10 === 0 ? null : [a, '−', b, a - b]) : a + b > 99 || b % 10 === 0 ? null : [a, '+', b, a + b]; }, ([a, , b, s]) => [a, b, s]);
      const p2 = part('Gæt først. Tast så, og skriv det tal, lommeregneren viser.', () => col(A.map(([a, o, b, s], i) => { const L = lab(i); page().printed.push(`${a} ${o} ${b}`); return card([L, row([...String(a), o, ...String(b), '='].map((k) => G.tast(k, 34)), 5, 'width:262px'), text('Mit gæt:', { fs: 17 }), free(60, 40), text('Den viser:', { fs: 17 }), eq(`[${s}]`, { plain: 1, w: 60, h: 40, why: `${a} ${o} ${b} = ${s}`, key: `${a} ${o} ${b} = ${s}` })], { h: 58, st: 'padding:7px 10px;gap:9px' }); }), 8));
      return { html: [p1, p2] };
    }
    const taet = (n) => { const r = n % 100; return r > 12 && r < 38 || r > 62 && r < 88; }, tal = () => many(1, () => { const a = ri(112, 588), b = ri(112, 388); return !taet(a) || !taet(b) || a + b > 960 || a % 10 === 0 || b % 10 === 0 || a === b || a - b < 60 ? null : [a, b]; })[0], hel = (n) => Math.round(n / 100) * 100;
    if (level === 2) {
      const kinds = kopio([[0, 1, 0, 1], [1, 0, 0, 1], [0, 0, 1, 1], [1, 0, 1, 0], [0, 1, 1, 0]]), A = many(4, () => tal(), ([a, b]) => [a, b, 'h' + (hel(a) + hel(b))]);
      const p1 = part('Lav et overslag i hele hundreder. Passer det, lommeregneren viser?', () => cols(A.map(([a, b], i) => { const L = lab(i), ok = kinds[i], sh = ok ? a + b : i % 2 ? a - b : a + b - hel(b) > 0 && Math.abs(a - hel(b)) > 0 ? +`${String(a).slice(0, 2)}` + b : a - b; return card([G.lommeregner(nf(sh), { w: 88 }), col([row([L, text(`${a} + ${b}`, { fs: 20 })], 4), eq(`[${hel(a)}] + [${hel(b)}] = [${hel(a) + hel(b)}]`, { w: 50, h: 32, fs: 18, gap: 3 }), choice(['passer', 'passer ikke'], ok ? 'passer' : 'passer ikke', { gap: 5, fs: 16, fact: { display: [a, b, sh] } })], 9)], { h: 150, st: 'padding:12px 8px;gap:8px' }); }), 2));
      const B = many(4, (i) => { const [a, b] = tal(); return A.some((x) => x[0] === a) ? null : i % 2 ? [a, '−', b, a - b] : [a, '+', b, a + b]; }, ([a, , b, s]) => [a, s]);
      const p2 = part('Gæt først. Tast så, og skriv det tal, lommeregneren viser.', () => cols(B.map(([a, o, b, s], i) => card(col([row([lab(i), text(`${a} ${o} ${b}`, { fs: 21 })], 6), row([text('Mit gæt:', { fs: 17, st: 'white-space:nowrap' }), free(58, 34), text('Den viser:', { fs: 17, st: 'white-space:nowrap' }), eq(`[${s}]`, { plain: 1, w: 62, h: 34, why: `${a} ${o} ${b} = ${s}`, key: `${a} ${o} ${b} = ${s}` })], 6)], 7), { st: 'padding:9px 9px' })), 2));
      return { html: [p1, p2] };
    }
    const kinds = kopio([['minus', 'dobbelt', 'byttet'], ['mangler', 'byttet', 'minus'], ['dobbelt', 'minus', 'mangler'], ['byttet', 'mangler', 'dobbelt'], ['minus', 'mangler', 'byttet']]);
    const F = many(3, (i) => { const k = kinds[i], two = k === 'dobbelt', a = two ? ri(23, 79) : ri(213, 578), b = two ? ri(12, 38) : ri(112, 288); if (a % 10 === 0 || b % 10 === 0 || a + b > 900 || a - b < 50) return null; const c = k === 'minus' ? [[k, a, '−', b]] : slip[k](a).map((x) => [k, x, '+', b]), z = pick(c); if (!z) return null; const d = z[2] === '−' ? a - b : z[1] + b; return d > 999 || d === a + b || slips(a, b, d).length !== 1 ? null : [a, b, d, z]; }, ([a, b]) => [a, b]);
    const p1 = part('Displayet kan ikke passe. Find ud af, hvad der er tastet.', () => col(F.map(([a, b, d, z], i) => { const L = lab(i), o = shuffle(Object.keys(SKET).filter((x) => x !== z[0])).slice(0, 2).map((x) => SKET[x]); return card([G.lommeregner(nf(d), { w: 96 }), col([row([L, text(`Regnestykket er ${a} + ${b}.`)], 6), choice(seat(SKET[z[0]], o, spot(i, 3, 'sket')), SKET[z[0]], { gap: 6, fs: 16, fact: { slip: [a, b, d] } }), row([text('Der er tastet'), eq(`[${z[1]}] [${z[2]}] [${z[3]}] = ${d}`, { w: 62 })], 8), row([text('Det skulle vise'), eq(`[${a + b}]`, { plain: 1, w: 66, why: `${a} + ${b} = ${a + b}`, key: `rigtigt: ${a + b}` })], 8)], 5)], { st: 'padding:7px 12px;gap:18px' }); }), 9));
    const n = nimi(0), [q, sv] = kopio([['Hvorfor skal man gætte, før man taster?', 'så opdager man, hvis man har tastet forkert'], [`${n.g} display viser 912, men gættet var 500. Hvad er en god idé nu?`, 'slet, og tast en gang til; se på hvert ciffer og på tegnet'], ['Hvilken fejl er nemmest at lave, når man taster? Fortæl.', 'man kommer til at trykke to gange på den samme tast'], [`${n.n} har tastet et forkert ciffer. Hvad kan ${n.n} gøre?`, 'tryk på C, og begynd forfra'], ['Hvordan kan du tjekke et svar fra en lommeregner?', 'man kan lave et overslag eller regne den anden vej: tjekke plus med minus']]), p2 = part(q, () => lines(2, '', `for eksempel: ${sv}`));
    return { html: [p1, p2] };
  },
};

/* ------------------------------------------------------------------ G2-201 (new): number dictation */
const byt = (n) => (n % 10) * 10 + Math.floor(n / 10);
const diktatBokse = (n) => { note(String(n)); const [t, e] = [Math.floor(n / 10), n % 10]; const B = (l, k) => col([text(l, { fs: 15 }), box(String(k), { w: 44, h: 42, why: `${t} · 10 + ${e} = ${n}` })], 2, 'align-items:center'); return row([B('tiere', t), B('enere', e)], 8); };
const klipKort = (navn, L) => `<div data-dn-box style="box-sizing:border-box;border:2.4px dashed ${T.inkSoft};border-radius:6px;padding:8px 14px;background:#FFFFFF">${col([text(`Kort ${navn}`, { fs: 17, st: `color:${T.teal}` }), ...L.map((n, i) => text(`${i + 1}. ${ord99(n)}`, { fs: 19 }))], 3)}</div>`;
const taldiktat = {
  mode: 'taldiktat', title: 'Taldiktat: hør tallet, skriv tallet',
  how: {
    1: 'Læs hvert tal højt to gange, langsomt. Barnet hører først enerne og så tierne, men skriver tierne først. Lad det gentage tallet, før det skriver.',
    2: 'Læs tallene i opgave 1 og 2 højt. Til opgave 3 klipper I de to kort ud. To børn får hver sit kort og læser op for hinanden uden at vise kortet.',
    3: 'Læs tallene i opgave 1 højt. Barnet skriver dem både med cifre og med ord. Tal om, hvor man kan høre, hvad der er tiere.',
  },
  know: 'På dansk siger man enerne før tierne: 58 hedder otteoghalvtreds. Derfor bytter mange børn om på cifrene. Tal under hundrede skrives i ét ord.',
  fn(level) {
    const say = [], alt = (n) => n % 10 !== 0 && n % 11 !== 0;
    if (level === 1) {
      const A = many(8, (i) => { const n = ri(21, 49); return i === kopio([4, 1, 7, 3, 6]) ? pick([20, 30, 40]) : alt(n) ? n : null; }, (n) => [n, byt(n)]);
      const p1 = part('Hør tallet. Skriv tiere og enere.', () => { say.push('1. ' + A.map((n, i) => `${K.abc(i)} ${ord99(n)}`).join(', ')); return cols(A.map((n, i) => card([lab(i), diktatBokse(n)], { h: 90, st: 'padding:8px 10px;gap:12px' })), 4); });
      const B = many(5, () => { const n = ri(23, 49); return alt(n) && !A.includes(n) && n % 10 > 1 ? n : null; }, (n) => [n, byt(n)]);
      const p2 = part('Hør tallet. Sæt ring om det.', () => { say.push('2. ' + B.map((n, i) => `${K.abc(i)} ${ord99(n)}`).join(', ')); return cols(B.map((n, i) => { const L = lab(i), t = Math.floor(n / 10), w = [byt(n), t === 4 ? n - 10 : n + 10]; return card([L, choice(seat(String(n), w.map(String), spot(i, 3, 'hoer')), String(n), { w: 64, gap: 9, fs: 20, fact: { hoer: ord99(n), n } })], { h: 58 }); }), 2); });
      const n = nimi(0), C = kopio([[24, 42], [37, 73], [26, 62], [35, 53], [28, 82]]), p3 = part(`${n.n} hører ${ord99(C[0])}. Hvordan skriver man det?`, () => card([choice(page().v % 2 ? [String(C[1]), String(C[0])] : [String(C[0]), String(C[1])], String(C[0]), { w: 76, fs: 21, fact: { hoer: ord99(C[0]), n: C[0] } }), text('Fortæl en makker, hvor i ordet man kan høre tierne.')], { h: 62, st: 'gap:26px' }));
      return { html: [p1, p2, p3], say };
    }
    if (level === 2) {
      const A = many(8, (i) => { const n = i === 3 ? pick([50, 60, 70, 80, 90]) : ri(51, 99); return i === 3 || alt(n) ? n : null; }, (n) => [n, byt(n)]);
      const p1 = part('Hør tallet. Skriv det med cifre.', () => { say.push('1. ' + A.map((n, i) => `${K.abc(i)} ${ord99(n)}`).join(', ')); return cols(A.map((n, i) => card([lab(i), eq(`[${n}]`, { plain: 1, w: 74, h: 42, why: `${n - n % 10} + ${n % 10} = ${n}` })], { h: 62 })), 4); });
      const PAR = { 5: 7, 6: 8, 7: 5, 8: 6, 9: 7 }, B = many(4, () => { const n = ri(52, 98); return alt(n) && !A.includes(n) ? n : null; }, (n) => [n, byt(n), 't' + Math.floor(n / 10)]);
      const p2 = part('Hør tallet. Sæt ring om det.', () => { say.push('2. ' + B.map((n, i) => `${K.abc(i)} ${ord99(n)}`).join(', ')); return cols(B.map((n, i) => { const L = lab(i), w = [byt(n), PAR[Math.floor(n / 10)] * 10 + n % 10]; return card([L, choice(seat(String(n), w.map(String), spot(i, 3, 'hoer2')), String(n), { w: 64, gap: 9, fs: 20, fact: { hoer: ord99(n), n } })], { h: 58 }); }), 2); });
      const M = many(8, () => { const n = ri(51, 99); return alt(n) && !A.includes(n) && !B.includes(n) ? n : null; }, (n) => [n, byt(n)]), a = M.slice(0, 4), b = M.slice(4);
      const p3 = part('Klip kortene ud. Læs op for din makker, som skriver tallene her.', () => col([cols([['A', a], ['B', b]].map(([k, L], j) => card(col([text(`Tallene fra kort ${k}`, { fs: 17 }), row(L.map((n, i) => { page().lab = `kort ${k}:`; return row([text(`${i + 1}.`, { fs: 17 }), eq(`[${n}]`, { plain: 1, w: 48, h: 38, why: `${n - n % 10} + ${n % 10} = ${n}` })], 4); }), 5)], 5), { st: 'padding:8px 8px' })), 2), cols([klipKort('A', a), klipKort('B', b)], 2)], 9));
      return { html: [p1, p2, p3], say };
    }
    const A = many(4, (i) => { const n = i === 0 ? ri(51, 69) : i === 1 ? ri(71, 99) : ri(31, 99); return alt(n) ? n : null; }, (n) => [n, byt(n), 't' + Math.floor(n / 10)]);
    const p1 = part('Hør tallet. Skriv det med cifre og med ord.', () => { say.push('1. ' + A.map((n, i) => `${K.abc(i)} ${ord99(n)}`).join(', ')); return col(A.map((n, i) => card([lab(i), eq(`[${n}]`, { plain: 1, w: 66, why: `${n - n % 10} + ${n % 10} = ${n}` }), lines(1, '', ord99(n), 500)], { h: 52, st: 'padding:5px 12px;gap:16px' })), 6); });
    const n = nimi(0), B = many(4, () => { const x = ri(42, 98); return alt(x) && !A.includes(x) && x % 10 > 1 ? x : null; }, (x) => [x, byt(x)]), ok = B.map((_, i) => joo(i, 4, 'dik')), ny = kopio([[0, 1, 3, 2], [0, 2, 1, 3], [1, 0, 2, 3], [1, 3, 0, 2], [0, 1, 3, 2]]); { const b0 = B.slice(), k0 = ok.slice(); ny.forEach((j, i) => { B[i] = b0[j]; ok[i] = k0[j]; }); }
    const p2 = part(`${n.g} taldiktat: Er tallet rigtigt? Ret dem, der er byttet om.`, () => col(B.map((x, i) => { const L = lab(i), sh = ok[i] ? x : byt(x); return card([L, text(ord99(x), { w: 178, fs: 19 }), text(String(sh), { w: 44, fs: 23 }), choice(['rigtigt', 'forkert'], ok[i] ? 'rigtigt' : 'forkert', { w: 88, fact: { hoert: ord99(x), skrevet: sh } }), text('Rettet:', { fs: 17 }), ok[i] ? free(62) : eq(`[${x}]`, { plain: 1, w: 62, why: `${x - x % 10} + ${x % 10} = ${x}` })], { h: 54, st: 'padding:7px 10px;gap:12px' }); }), 7));
    const [x, y] = kopio([[58, 85], [76, 67], [59, 95], [86, 68], [78, 87]]);
    const p3 = part(`Hvordan hører du forskel på ${x} og ${y}? Forklar.`, () => lines(3, '', `${x} hedder ${ord99(x)}, ${y} hedder ${ord99(y)}; enerne siges først, og det sidste i ordet er tierne`));
    return { html: [p1, p2, p3], say };
  },
};
module.exports = { PAGES: { 'G3-297': svarnavne, 'G3-649': mellemregning, 'G2-635': metoder, 'G3-990': hjaelpemidler, 'G3-245': lommeregner, 'G2-201': taldiktat }, slips };
