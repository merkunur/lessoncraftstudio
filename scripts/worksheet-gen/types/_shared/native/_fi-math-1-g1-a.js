/** _fi-math-1-g1-a.js: 1. luokka, part a (batch fi-math-1): G1-988, K-168, G1-673, G1-989, G1-914, G1-916, G1-674, G1-677. Kit: _fi-math-1-kit.js. */
'use strict';
const K = require('./_fi-math-1-kit.js');
const { walk, grid2, T, W, NB, A, D, D4, SK, SP, part, lab, card, cols, col, row, text, read, fact, box, eq, choice, pics, lines, draw, svg, tx, flex, colm, rows, look, num, nOpt, pic, pOpt, dOpt, spots, yesNo, near, numOpts, deal, ri, pick, mix, seat, until, many, THING, n1, NUMS, note, say, page, up, kid, KIDS } = K;
const { solid } = require('./_fi-math-1-k-a.js');
const INK = T.ink, CO = T.coral, GR = '#8FB3C9';
const PAGES = {};
const mid = (html, st = '') => `<div style="display:flex;align-items:center;justify-content:center;line-height:0;${st}">${html}</div>`;

/* ------------------------------------------------------------------ the squared exercise book */
const dgl = () => { const { FORMS, BOX } = require('../../../data/tracing/digit-strokes.js'); return { F: FORMS.continental, B: BOX }; };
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
const inBook = (d, how, s = 40) => svg(3 * s + 4, s * 1.8, [0, 1, 2].map((i) => sq(2 + i * s, s * 0.4, s)).join('') + glyph(d, 2 + s, s * 0.4, s, { how }), { attr: ` data-fy-digit="${d}" data-fy-how="${how}"` });
const wr = (n, s, key) => `<div data-fy-write="1" data-fy-key="${key}" style="line-height:0">${strip(n, s)}</div>`;
const HOW = { ok: 'oikein', mirror: 'peilikuva', lying: 'kaatunut', big: 'liian iso', small: 'liian pieni' };
PAGES['G1-988'] = {
  mode: 'ruutuvihko', title: 'Numerot 0–9 ruutuvihkoon',
  how: {
    1: 'Kirjoittakaa numerot ensin isoina ilmaan ja taululle. Lapsi ympyröi sitten numeron, joka on kirjoitettu ruutuun oikein, ja kirjoittaa numeroita ruutuihin. Oranssi piste näyttää, mistä kynä lähtee.',
    2: 'Lapsi täydentää numerorivit ja kopioi laskut ruutuihin: yksi merkki yhteen ruutuun. Ruutuja on muutama liikaa, jotta lapsi miettii itse, montako hän tarvitsee.',
    3: 'Vihkon laskuissa on yksi huono kohta joka rivillä. Lapsi ympyröi sen ja kirjoittaa saman laskun oikein alla oleviin ruutuihin. Lopuksi sanelette numeroita.',
  },
  need: 'Kynä ja ruutuvihko, jossa jatketaan samalla tavalla.',
  know: 'Nykyisessä mallissa ykkösessä on lyhyt lähtöviiva ja seitsemässä poikkiviiva. Yksi numero täyttää yhden ruudun, ja plus, miinus ja yhtä suuri kuin saavat kukin oman ruutunsa.',
  talk: { 1: 'Mikä numero on sinulle vaikein? Mistä se alkaa?', 2: 'Miksi on helpompi laskea, kun numerot ovat omissa ruuduissaan?', 3: 'Millaista virhettä on vaikein huomata?' },
  fn(lv) {
    const S = 36;
    if (lv === 1) {
      const L = deal([2, 3, 4, 5, 6, 7, 9], 4, 'numero'), at = spots(4, 3), W0 = [['mirror', 'big'], ['lying', 'mirror'], ['small', 'mirror'], ['big', 'mirror']], R = deal([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], 5, 'rivi', false);
      return { html: [
        part('Mikä on kirjoitettu ruutuun oikein? Ympyröi.', () => cols(L.map((d, i) => card(lab(i) + pics(seat('ok', mix(W0[(i + page().v) % 4]), at[i]).map((h) => ({ w: HOW[h], right: h === 'ok', html: inBook(d, h, 36) })), { h: 72, gap: 10, st: 'flex:1', key: `${d}: ${['ensimmäinen', 'keskimmäinen', 'viimeinen'][at[i]]}`, fact: { t: 'digit' } }), { h: 86 })), 1, 8)),
        part('Kirjoita sama numero jokaiseen ruutuun.', () => { note('oma kirjoitus: yksi numero joka ruudussa'); return col(R.map((d) => `<div data-fy-task="1" data-fy-model="${d}" style="line-height:0">${strip(16, 41, [{ d, dot: 1 }, { d, c: '#B9C6D2', dot: 1 }, { d, c: '#B9C6D2', dot: 1 }])}</div>`), 9); }, { gap: 8 }),
      ] };
    }
    if (lv === 2) {
      const a = ri(0, 1), open = many(4, () => ri(1, 8)).sort(), down = many(5, () => ri(1, 8)).sort(), seq = (f, op) => Array.from({ length: 10 }, (_, i) => { const x = f(i); return op.includes(i) ? null : x; });
      const C = many(4, (i) => { const p = i % 2 === a, x = p ? ri(1, 8) : ri(3, 9), y = p ? ri(1, 9 - x) : ri(1, x - 1); return [x, p ? '+' : '−', y, p ? x + y : x - y]; }), Q = many(4, () => ri(3, 9)), F = deal(['kapy', 'omena', 'pallo', 'lehti', 'kukka', 'tammenterho', 'kala', 'mansikka'], 4, 'kuva');
      return { html: [
        part('Täydennä numerorivit: eteenpäin ja taaksepäin.', () => [[seq((i) => i, open), open.map((i) => i)], [seq((i) => 9 - i, down), down.map((i) => 9 - i)]].map(([s, k], i) => { const l = lab(i); note(k.join(', ')); return row([l, `<div data-fy-write="1" data-fy-key="${k.join()}" data-fy-fact='${JSON.stringify({ t: 'seq', s })}' style="line-height:0">${strip(10, 56, s)}</div>`], 14); })),
        part('Kopioi lasku. Kirjoita yksi merkki yhteen ruutuun. Ruutuja voi jäädä tyhjäksi.', () => cols(C.map((c, i) => card(`${lab(i)}<div style="display:flex;flex-direction:column;gap:9px">${eq(`${c[0]} ${c[1]} ${c[2]} = ${c[3]}`)}${wr(7, S, c.join(''))}</div>`, { h: 104 })), 2)),
        part('Laske kuvat. Kirjoita numero ruutuun.', () => cols(F.map((k, i) => { const l = lab(i); note(String(Q[i])); return card(l + mid(A.many(THING[k][0], Q[i], { per: 5, s: 34, gx: 4 }).replace('<svg', `<svg data-fy-n="${Q[i]}"`), 'flex:1') + wr(1, 46, Q[i]), { h: 92 }); }), 2)),
      ] };
    }
    const KIN = ['mirror', 'big', 'small', 'two'], ks = deal(KIN.concat(KIN), 4, 'virhe');
    const C = many(4, (i) => { const p = (i + page().v) % 2, x = p ? ri(2, 7) : ri(4, 9), y = p ? ri(2, 9 - x) : ri(2, x - 1); const z = p ? x + y : x - y, bad = [0, 2, 4].filter((j) => [2, 3, 4, 5, 6, 7, 9].includes([x, 0, y, 0, z][j])); return bad.length && y > 1 ? [[x, p ? '+' : '−', y, '=', z], ks[i] === 'two' ? pick([0, 2]) : pick(bad)] : null; }, (x) => x[0].join());
    const nm = deal(KIDS.map((k) => k[1]), 1, 'nimi')[0], Lx = many(8, () => ri(0, 9)), own = page().v % 2;
    const strip2 = (c, b, kind) => { const cell = c.map((x, j) => ({ x, how: j === b && kind !== 'two' ? kind : 'ok' })), g = [], wd = []; cell.forEach((q, j) => { if (kind === 'two' && j === b + 1) return; g.push([q, kind === 'two' && j === b ? cell[j + 1] : null, j]); }); void wd; return `<div data-fy-item="q" data-fy-need="1" data-fy-fact='{"t":"book"}' style="display:flex;line-height:0">${g.map(([q, q2, j]) => { const s = 50, bad = j === b; const ch = (z, x, ss, y = 2) => (typeof z.x === 'number' ? glyph(z.x, x, y, ss, { how: z.how, sw: 3.2 }) : signIn(z.x, x, y, ss)); return `<span data-fy-opt="${j + 1}. ruutu" data-fy-right="${bad ? 1 : 0}" style="display:inline-block;width:${s}px;height:${s + 30}px;overflow:visible">${svg(s, s + 30, `<g transform="translate(0 13)">${sq(0.8, 2, s)}</g><g transform="translate(0 13)">${q2 ? ch(q, -3, s * 0.72, 9) + ch(q2, s * 0.42, s * 0.6, 12) : ch(q, 0, s)}</g>`)}</span>`; }).join('')}</div>`; };
    return { html: [
      part(`${nm} vihko: mikä kohta on pielessä? Ympyröi. Kirjoita lasku oikein. Ruutuja voi jäädä tyhjäksi.`, () => cols(C.map(([c, b], i) => { const l = lab(i); note(`${c.join(' ')} (${{ mirror: `${c[b]} on väärin päin`, big: `${c[b]} on liian iso`, small: `${c[b]} on liian pieni`, two: 'kaksi merkkiä on samassa ruudussa' }[ks[i]]})`); return card(`${l}<div style="display:flex;flex-direction:column;gap:7px">${strip2(c, b, ks[i])}${wr(6, 43, c.join(''))}</div>`, { h: 166 }); }), 2)),
      part('Kirjoita numerot, jotka opettaja sanelee.', () => { say('Sanele numerot yksi kerrallaan: ' + Lx.map((x) => NUMS[x]).join(', ') + '.'); note(Lx.join(', ')); return row([`<div data-fy-write="1" data-fy-key="${Lx.join()}" style="line-height:0">${strip(8, 72)}</div>`]); }),
      part(own ? 'Keksi kaksi laskua ja kirjoita ne ruutuihin. Ruutuja voi jäädä tyhjäksi.' : 'Kirjoita ruutuihin kaksi laskua, joiden vastaus on sama. Ruutuja voi jäädä tyhjäksi.', () => { note('lapsen omat laskut'); return cols([0, 1].map((i) => `<div data-fy-own="1" style="line-height:0">${strip(7, 46)}</div>`), 2); }),
    ] };
  },
};

/* ------------------------------------------------------------------ K-168: numbers in play, nature, music and tales */
const petal = (n, c = '#F2C14E', h = '#E58A3A') => (px) => svg(100, 100, `<g transform="translate(50 50)">${Array.from({ length: n }, (_, i) => `<path transform="rotate(${(360 / n) * i})" d="M0 -9 C-${Math.min(17, 66 / n + 4)} -18 -${Math.min(17, 66 / n + 4)} -46 0 -47 C${Math.min(17, 66 / n + 4)} -46 ${Math.min(17, 66 / n + 4)} -18 0 -9 Z" fill="${c}" stroke="${INK}" stroke-width="2"/>`).join('')}<circle r="10" fill="${h}" stroke="${INK}" stroke-width="2"/></g>`, { px, attr: ` data-fy-petals="${n}"` });
const kantele = (w) => svg(200, 96, `<path d="M10 74 L26 20 L186 8 L192 86 L14 88 Z" fill="#D8A25E" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>${[0, 1, 2, 3, 4].map((i) => `<path d="M${24 + i * 1} ${30 + i * 11} L${182 + i * 1.5} ${20 + i * 14}" stroke="#4A5560" stroke-width="2.2"/><circle cx="${182 + i * 1.5}" cy="${20 + i * 14}" r="3.4" fill="#F5F0E6" stroke="${INK}" stroke-width="1.4"/>`).join('')}`, { px: w, attr: ' data-fy-strings="5"' });
const lbug = (l, r) => (px) => svg(100, 100, `<path d="M20 34 L6 26 M16 54 L2 54 M20 72 L8 84 M80 34 L94 26 M84 54 L98 54 M80 72 L92 84" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="20" r="14" fill="${INK}"/><ellipse cx="50" cy="56" rx="36" ry="38" fill="#D9483B" stroke="${INK}" stroke-width="3"/><path d="M50 18 V94" stroke="${INK}" stroke-width="3"/>${[[l, -1], [r, 1]].map(([n, s]) => [[17, 38], [20, 60], [11, 78], [28, 48], [10, 52]].slice(0, n).map(([dx, y]) => `<circle cx="${50 + s * dx}" cy="${y}" r="4.6" fill="${INK}"/>`).join('')).join('')}`, { px, attr: ` data-fy-dots="${l},${r}"` });
const hop = (list, s = 46) => svg(s * 6 + 8, s * 2 + 8, list.map(([n, c, r], i) => `<rect x="${4 + c * s}" y="${4 + r * s}" width="${s}" height="${s}" fill="${n === null ? '#FFF7DE' : '#FFFFFF'}" stroke="${INK}" stroke-width="2.4"/>${n === null ? '' : tx(4 + (c + 0.5) * s, 4 + (r + 0.5) * s + 8, n, 23)}`).join(''), { attr: ` data-fy-hop="${list.map((x) => x[0] || '_').join()}"` });
/** a hopscotch from a on, with one square open: 1 single, 2 double, 1 single, 2 double, 1 single … */
const hopFrom = (a, open, s) => { const P2 = [[0, 0.5], [1, 0], [1, 1], [2, 0.5], [3, 0], [3, 1], [4, 0.5], [5, 0.5]]; return hop(P2.map(([c, r], i) => [open.includes(i) ? null : a + i, c, r]), s); };
const bowl = (c, px) => svg(100, 64, `<path d="M6 20 H94 Q90 58 50 60 Q10 58 6 20 Z" fill="${c}" stroke="${INK}" stroke-width="3"/><ellipse cx="50" cy="20" rx="44" ry="9" fill="#F7E3B5" stroke="${INK}" stroke-width="3"/>`, { px });
const chair = (px, c) => svg(60, 84, `<path d="M12 6 V78 M12 46 H48 V78" stroke="${INK}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 6 V78 M12 46 H48 V78" stroke="${c}" stroke-width="5.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="8" y="8" width="8" height="30" rx="3" fill="${c}" stroke="${INK}" stroke-width="2"/><rect x="8" y="41" width="44" height="10" rx="3" fill="${c}" stroke="${INK}" stroke-width="2.2"/>`, { px, attr: ' data-fy-chair="1"' });
const spoon = (px) => svg(24, 70, `<path d="M12 28 V64" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M12 28 V64" stroke="#C9D1D8" stroke-width="4" stroke-linecap="round"/><ellipse cx="12" cy="16" rx="8.5" ry="12.5" fill="#C9D1D8" stroke="${INK}" stroke-width="2.2"/>`, { px, attr: ' data-fy-spoon="1"' });
/** the three bears with their bowls and what else the question counts: 'tuoli' or 'lusikka' beside every bowl */
const bears = (w, h, extra) => flex([68, 54, 40].map((p, i) => { const c = ['#7FA8C9', '#E08A9A', '#8CBF7A'][i], b = bowl(c, p * 0.72); return colm([pic('forest creatures/bear', p), extra === 'tuoli' ? flex([b, chair(p * 0.52, c)], 4) : extra === 'lusikka' ? flex([b, spoon(p * 0.24)], 4) : b], 2); }), extra ? 12 : 6);
const beat = (list, s = 30) => svg(list.length * (s + 6) + 4, s + 6, list.map((b, i) => (b ? `<circle cx="${4 + s / 2 + i * (s + 6)}" cy="${3 + s / 2}" r="${s / 2 - 1}" fill="${CO}" stroke="${INK}" stroke-width="2"/>` : `<rect x="${5 + i * (s + 6)}" y="4" width="${s - 2}" height="${s - 2}" rx="3" fill="#7FA8C9" stroke="${INK}" stroke-width="2"/>`)).join(''), { attr: ` data-fy-beat="${list.join('')}"` });
const goats = (n, px = 58) => flex(Array.from({ length: n }, () => pic('farm animals/goat', px)), 4);
const NAT = [['niittyleinikki', 5, petal(5)], ['metsätähti', 7, petal(7, '#FFFFFF', '#F2C14E')]], TORM = ['rätvänä', 4, petal(4, '#F7D84A', '#F2A93D')];
/** two flowers for the sum: [sentence, petals, petals, drawings]; all sums stay within 10 */
const DUO = [['Kuvassa on niittyleinikki ja rätvänä.', NAT[0], TORM], ['Kuvassa on kaksi niittyleinikkiä.', NAT[0], NAT[0]], ['Kuvassa on kaksi rätvänää.', TORM, TORM]];
PAGES['K-168'] = {
  mode: 'luvut-ymparilla', title: 'Luvut ympärillämme: leikki, luonto, musiikki ja sadut',
  how: {
    1: 'Lue kysymys ääneen. Lapsi etsii luvun kuvasta ja ympyröi sen. Rivit kertovat vuorotellen leikistä, luonnosta, musiikista ja sadusta.',
    2: 'Lue kysymys ääneen. Lapsi laskee kuvasta ja kirjoittaa luvun ruutuun.',
    3: 'Nyt pitää laskea kahdessa vaiheessa. Lue kysymys kaksi kertaa ja anna lapsen laskea sormilla, piirtämällä tai päässä. Lopuksi lapsi etsii luvun omasta ympäristöstään.',
  },
  need: { 1: 'Kynä.', 2: 'Kynä. Halutessanne kantele tai rumpu ja liitua hyppyruudukkoon.', 3: 'Kynä ja värikynät.' },
  talk: { 1: 'Missä leikissä tarvitset lukuja?', 2: 'Missä lauluissa tai saduissa on luku?', 3: 'Minkä luvun löysit luokasta tai pihalta? Mitä se kertoo?' },
  know: 'Viisikielinen kantele on tuttu koulusoitin. Niittyleinikissä on viisi terälehteä, metsätähdessä tavallisesti seitsemän ja rätvänässä neljä.',
  fn(lv) {
    const v = page().v, avail = 704, a0 = lv === 3 ? ri(1, 4) : ri(1, 3);
    const at = spots(5, 3), nat = NAT[v % 2], l0 = ri(1, 4), r0 = until(() => { const x = ri(1, 4); return x !== l0 ? x : null; });
    if (lv === 1) {
      const o1 = ri(1, 6), bt = many(1, () => ri(3, 6))[0], blist = Array(bt).fill(1), Q = [
        { say: 'Hyppyruudukosta puuttuu luku. Mikä?', v: a0 + o1, lead: () => hopFrom(a0, [o1], 38), f: { t: 'hop', a: a0, o: o1 } },
        { say: `Tämä kukka on ${nat[0]}. Montako terälehteä siinä on?`, v: nat[1], lead: (w, h) => nat[2](Math.min(h, 112)), f: { t: 'petals' } },
        v % 2 ? { say: 'Montako kieltä kanteleessa on?', v: 5, lead: () => kantele(200), f: { t: 'strings' } } : { say: 'Jokainen oranssi pallo on yksi taputus. Montako kertaa taputat?', v: bt, lead: () => beat(blist, 34), f: { t: 'beat' } },
        v % 2 === 0 ? { say: 'Sadussa vuohet kulkevat sillan yli. Montako vuohta sadussa on?', v: 3, lead: () => goats(3, 74), f: { t: 'n', n: 3 } } : { say: 'Kolmella karhulla on puuroa kulhoissa. Montako kulhoa kuvassa on?', v: 3, lead: () => bears(), f: { t: 'n', n: 3 } },
        { say: 'Montako pistettä leppäkertulla on yhteensä?', v: l0 + r0, lead: (w, h) => lbug(l0, r0)(Math.min(h, 116)), f: { t: 'dots', a: l0, b: r0 } }];
      const order = mix([0, 1, 2, 3, 4]);
      return { html: [rows(order.map((j, i) => ({ say: Q[j].say, key: String(Q[j].v), fact: Q[j].f, lead: Q[j].lead, leadW: 252, opts: numOpts(Q[j].v, 3, at[i], 1, 10) })), { avail })] };
    }
    if (lv === 2) {
      const op = until(() => { const x = ri(1, 3), y = ri(4, 7); return [x, y]; }), bl = until(() => { const l = Array.from({ length: 8 }, () => ri(0, 1)); const n = l.filter(Boolean).length; return n >= 3 && n <= 5 && l[0] ? l : null; }), n1b = bl.filter(Boolean).length, kinds = deal([['vuohi', 'vuohta', 'farm animals/goat', 2, 'Kaksi vuohta on jo sillalla. Montako jalkaa niillä on yhteensä?', 8], ['karhu', 'karhua', 'forest creatures/bear', 3, 'Kolmella karhulla on omat kulhot ja omat tuolit. Montako kulhoa ja tuolia on yhteensä?', 6]], 1, 'satu')[0], duo = DUO[v % 3], bw = (x) => box(String(x), { w: 78, h: 74 });
      const Q = [
        { say: 'Hyppyruudukosta puuttuu kaksi lukua. Kirjoita ne.', key: `${a0 + op[0]} ja ${a0 + op[1]}`, f: { t: 'hop2', a: a0, o: op }, lead: () => hopFrom(a0, op, 44), t: () => flex([bw(a0 + op[0]), bw(a0 + op[1])], 12) },
        { say: `${duo[0]} Montako terälehteä niissä on yhteensä?`, key: String(duo[1][1] + duo[2][1]), f: { t: 'sum', a: duo[1][1], b: duo[2][1] }, lead: (w, h) => flex([duo[1][2](Math.min(h, 116)), duo[2][2](Math.min(h, 116))], 14), t: () => bw(duo[1][1] + duo[2][1]) },
        { say: 'Oranssi pallo on taputus, sininen neliö on polkaisu. Montako taputusta? Montako polkaisua?', key: `taputuksia ${n1b}, polkaisuja ${8 - n1b}`, f: { t: 'beat2', l: bl }, lead: () => beat(bl, 34), t: () => flex([svg(26, 26, `<circle cx="13" cy="13" r="11" fill="${CO}" stroke="${INK}" stroke-width="2"/>`), bw(n1b), svg(26, 26, `<rect x="2" y="2" width="22" height="22" rx="3" fill="#7FA8C9" stroke="${INK}" stroke-width="2"/>`), bw(8 - n1b)], 8) },
        { say: kinds[4], key: String(kinds[5]), f: { t: 'const', n: kinds[5] }, lead: () => (kinds[0] === 'vuohi' ? goats(2, 104) : bears(0, 0, 'tuoli')), t: () => bw(kinds[5]) }];
      const order = mix([0, 1, 2, 3]);
      return { html: [rows(order.map((j) => ({ say: Q[j].say, key: Q[j].key, fact: Q[j].f, lead: Q[j].lead, leadW: 336, tail: Q[j].t })), { avail })] };
    }
    const bw = (x) => box(String(x), { w: 84, h: 74 }), st = pick([2, 3]), sN = ri(2, 3), ptn = until(() => { const p = [1, ...Array.from({ length: 3 }, () => ri(0, 1))]; const n = p.filter(Boolean).length; return n > 0 && n < 4 ? p : null; }), rep = ri(3, 5), cl = ptn.filter(Boolean).length, el = v % 2;
    const Q = [
      { say: `Hyppää joka ${st === 2 ? 'toiseen' : 'kolmanteen'} ruutuun: ${[1, 2, 3].map((i) => a0 + (i - 1) * st).join(', ')}. Mikä luku tulee seuraavaksi?`, key: String(a0 + 3 * st), f: { t: 'const', n: a0 + 3 * st }, lead: () => svg(300, 76, [0, 1, 2, 3].map((i) => `<rect x="${6 + i * 74}" y="24" width="50" height="46" fill="#FFFFFF" stroke="${INK}" stroke-width="2.4"/>${i < 3 ? tx(31 + i * 74, 55, a0 + i * st, 23) + `<path d="M${34 + i * 74} 21 Q${68 + i * 74} -8 ${100 + i * 74} 18" fill="none" stroke="${CO}" stroke-width="2.6"/>` : ''}`).join('')), t: () => bw(a0 + 3 * st) },
      el ? { say: 'Leppäkertulla on kuusi jalkaa. Montako jalkaa on kahdella leppäkertulla?', key: '12', f: { t: 'const', n: 12 }, lead: (w, h) => flex([lbug(2, 2)(Math.min(h, 104)), lbug(3, 3)(Math.min(h, 104))], 14), t: () => bw(12) } : { say: 'Hämähäkillä on kahdeksan jalkaa. Montako jalkaa on kahdella hämähäkillä?', key: '16', f: { t: 'const', n: 16 }, lead: (w, h) => flex([pic('insects and bugs/spider', 104), pic('insects and bugs/spider', 104)], 14), t: () => bw(16) },
      { say: `Oranssi pallo on taputus. Taputa rytmi ${NUMS[rep]} kertaa. Montako taputusta tulee yhteensä?`, key: String(cl * rep), f: { t: 'rep', p: ptn, r: rep }, lead: () => flex([beat(ptn, 38), tx1(`${rep} kertaa`)], 12), t: () => bw(cl * rep) },
      { say: sN === 2 ? 'Kolme karhua syö puuroa. Jokaisella on kulho ja lusikka. Montako tavaraa pöydällä on?' : 'Kuvassa on seitsemän veljestä. Neljä heistä lähtee metsään. Montako jää kotiin?', key: sN === 2 ? '6' : '3', f: { t: 'const', n: sN === 2 ? 6 : 3 }, lead: () => (sN === 2 ? bears(0, 0, 'lusikka') : flex(Array.from({ length: 7 }, (_, i) => svg(34, 62, `<circle cx="17" cy="15" r="12" fill="#F3CBA5" stroke="${INK}" stroke-width="2"/><path d="M5 60 Q5 30 17 30 Q29 30 29 60 Z" fill="${['#7FA8C9', '#D9737A', '#8CBF7A', '#F2C14E', '#8E6CC5', '#E58A3A', '#5FA3A0'][i]}" stroke="${INK}" stroke-width="2"/>`)), 5)), t: () => bw(sN === 2 ? 6 : 3) }];
    const r = rows(mix([0, 1, 2, 3]).map((j) => ({ say: Q[j].say, key: Q[j].key, fact: Q[j].f, lead: Q[j].lead, leadW: 320, tail: Q[j].t })), { avail: 500 });
    page().lab = 'Alaosa'; say('Etsi luku ympäriltäsi. Piirrä, mistä sen löysit, ja kirjoita luku ruutuun.'); note('lapsen oma löytö'); page().lab = '';
    return { html: [r, `<div style="display:flex;gap:14px;align-items:center;width:${W}px">${draw(560, 170)}${box(null, { w: 96, h: 96 })}</div>`] };
  },
};
const tx1 = (s) => { page().printed.push(s); return `<span style="font-weight:800;font-size:22px;line-height:28px">${s}</span>`; };

/* ------------------------------------------------------------------ G1-673 */
const plateOf = (k, n, px = 104) => A.plate(THING[k][0], n, px);
const ALLAT = { omena: 'omenaa', keksi: 'keksiä', mansikka: 'mansikkaa', banaani: 'banaania', porkkana: 'porkkanaa', paaryna: 'päärynää' };
PAGES['G1-673'] = {
  mode: 'nolla', title: 'Nolla laskussa',
  how: {
    1: 'Näyttäkää ensin napeilla: viisi nappia, otetaan pois viisi, jäljelle jää nolla. Lapsi täydentää laskut kuvien avulla.',
    2: 'Lapsi täydentää laskut ja etsii tarinaan sopivan laskun. Pyydä häntä kertomaan, mitä nolla tarkoittaa tarinassa.',
    3: 'Lapsi merkitsee, pitääkö väite paikkansa: O tarkoittaa, että väite on oikein, ja V, että se on väärin. Hän kokeilee väitettä omalla laskulla.',
  },
  need: 'Kynä ja kymmenen nappia.',
  know: { 1: 'Nolla tarkoittaa, että ei ole yhtään.', 2: 'Kun luvusta vähennetään nolla, luku ei muutu. Kun luvusta vähennetään se itse, jää nolla.', 3: 'Kun lukuun lisätään nolla tai siitä vähennetään nolla, luku ei muutu. Kun luvusta vähennetään se itse, jää nolla.' },
  talk: { 1: 'Mitä nolla omenaa tarkoittaa?', 2: 'Keksi oma tarina laskusta 6 − 0.', 3: 'Miten selittäisit nollan pikkusisarukselle?' },
  fn(lv) {
    const ks = Object.keys(ALLAT);
    if (lv === 1) {
      const N = deal([2, 3, 4, 5, 6], 4, 'n'), F = deal(ks, 4, 'k'), sw = page().v % 2, G = [['+', N[0], 0], ['+', 0, N[1]], ['−', N[2], N[2]], ['−', N[3], 0]].map((x, i) => [...x, F[i]]), O = mix(G);
      const S = mix([...many(4, () => { const a = ri(1, 9); return pick([[a, '−', a], [a, '+', 0], [0, '+', a], [a, '−', 0]]); }), ...many(4, () => { const a = ri(3, 9), b = ri(1, a - 1); return [a, '−', b]; })]);
      void sw;
      return { html: [
        part('Katso kuvaa ja täydennä lasku.', () => cols(O.map(([op, a, b, k], i) => { const l = lab(i); return card(`${l}<div style="display:flex;flex-direction:column;align-items:center;gap:8px;flex:1">${op === '+' ? flex([plateOf(k, a, 112), plateOf(k, b, 112)], 10) : `<div style="line-height:0">${crossed(k, a, b)}</div>`}${eq(`${a} ${op} ${b} = [${op === '+' ? a + b : a - b}]`, { fact: { t: 'pic' } })}</div>`, { h: 184 }); }), 2)),
        part('Laske.', () => cols(S.map(([a, o, b], i) => card(lab(i) + eq(`${a} ${o} ${b} = [${o === '+' ? a + b : a - b}]`), { h: 54 })), 2)),
      ] };
    }
    if (lv === 2) {
      const M = deal([['a', 0], ['b', 0], ['c', 0], ['d', 0], ['e', 0], ['f', 0]], 6, 'm').map(([m]) => { const n = ri(3, 10); return { a: `${n} − [${n}] = 0`, b: `[0] + ${n} = ${n}`, c: `${n} − [0] = ${n}`, d: `${n} + [0] = ${n}`, e: `[${n}] − ${n} = 0`, f: `[${n}] + 0 = ${n}` }[m]; });
      const TL = deal([[(n, k) => `Kulhossa on ${NUMS[n]} ${ALLAT[k]}. Kukaan ei ota yhtään.`, '−0'], [(n, k) => `Kulhossa on ${NUMS[n]} ${ALLAT[k]}. Lapset syövät ne kaikki.`, '−n'], [(n, k) => `Kulho on tyhjä. Siihen laitetaan ${NUMS[n]} ${ALLAT[k]}.`, '0+'], [(n, k) => `Korissa on ${NUMS[n]} ${ALLAT[k]}. Koriin ei lisätä mitään.`, '+0']], 3, 'tarina'), at = spots(3, 3), N = many(3, () => ri(4, 9)), F = deal(ks, 3, 'k');
      const calc = (n, m) => ({ '−0': `${n} − 0`, '−n': `${n} − ${n}`, '0+': `0 + ${n}`, '+0': `${n} + 0` })[m];
      return { html: [
        part('Kirjoita puuttuva luku.', () => cols(M.map((m, i) => card(lab(i) + eq(m), { h: 56 })), 2)),
        part('Mikä lasku sopii tarinaan? Ympyröi ja laske.', () => TL.map(([f, m], i) => { const n = N[i], l = lab(i), wrong = { '−0': [`${n} − ${n}`, `${n} − 1`], '−n': [`${n} − 0`, `${n} − 1`], '0+': [`${n} − ${n}`, `${n} + 1`], '+0': [`${n} − ${n}`, `${n} + 1`] }[m], r = calc(n, m), ans = m === '−n' ? 0 : n; return card(`${l}${pic(THING[F[i]][0], 62)}<div style="display:flex;flex-direction:column;gap:9px;flex:1">${text(f(n, F[i]), { w: 520 })}<div style="display:flex;align-items:center;justify-content:space-between">${choice(seat(r, mix(wrong), at[i]), r, { fact: { t: 'zero', m, n } })}<span style="display:flex;align-items:center;gap:8px;font-weight:700;font-size:18px">Vastaus: ${(note(String(ans)), box(String(ans)))}</span></div></div>`, { h: 104 }); })),
      ] };
    }
    const CLM = [['Kun lukuun lisätään nolla, luku ei muutu.', 1], ['Kun luvusta vähennetään nolla, jää nolla.', 0], ['Kun luvusta vähennetään sama luku, jää nolla.', 1], ['Nolla ja viisi on yhteensä viisi.', 1], ['Luku 0 on suurempi kuin luku 1.', 0], ['Laskuissa 7 + 0 ja 0 + 7 on sama vastaus.', 1], ['Laskuissa 6 − 6 ja 9 − 9 on sama vastaus.', 1], ['Laskuissa 8 − 0 ja 8 − 8 on sama vastaus.', 0], ['Kun lukuun lisätään nolla, luku kasvaa yhdellä.', 0], ['Nolla autoa tarkoittaa, että autoja ei ole.', 1], ['Kun lukuun lisätään nolla, vastaus on nolla.', 0], ['Kun luvusta vähennetään nolla, luku pienenee yhdellä.', 0]], nT = [2, 3, 1, 2, 3][(page().v - 1) % 5], ST = mix([...walk(CLM.filter((x) => x[1]), 3, 'tosi').slice(0, nT), ...walk(CLM.filter((x) => !x[1]), 3, 'epa').slice(0, 4 - nT)]), E = many(4, () => { const a = ri(1, 6), b = ri(1, 6); return a + b <= 10 ? [a, b] : null; }), n = ri(5, 9), who = deal(KIDS, 1, 'k')[0];
    if (ST.every((x) => x[1]) || ST.every((x) => !x[1])) throw new Error('G1-673: väitteet');
    return { html: [
      part('Onko väite totta? Kirjoita ruutuun O (oikein) tai V (väärin).', () => ST.map(([s, t], i) => { const l = lab(i); note(t ? 'O' : 'V'); return card(l + text(s, { w: 530 }) + box(t ? 'O' : 'V', { w: 48, h: 44, fact: { t: 'claim', s } }), { h: 60, st: 'justify-content:space-between' }); })),
      part('Laske kahdessa vaiheessa.', () => cols(E.map(([a, b], i) => card(lab(i) + eq([`${a} + ${b} − ${a + b} = [0]`, `${a + b} − ${a + b} + ${a} = [${a}]`, `${a} + 0 + ${b} = [${a + b}]`, `${a + b} − 0 − ${b} = [${a}]`][(i + page().v) % 4]), { h: 56 })), 2)),
      part(`${who[0]} saa vastaukseksi nollan. Kirjoita kolme laskua, joiden vastaus on 0.`, () => { note(`esimerkiksi ${n} − ${n} = 0 ja 0 + 0 = 0`); return cols([0, 1, 2].map(() => `<div data-fy-own="1">${card(eq('[?] − [?] = 0', { plain: 1, nokey: 1, w: 46, h: 40 }), { h: 66 })}</div>`), 3); }),
    ] };
  },
};
/** a things in a row, the last b crossed out */
const crossed = (k, a, b, s = 38) => svg(a * (s + 6) + 4, s + 8, Array.from({ length: a }, (_, i) => `<image href="${K.src(THING[k][0])}" x="${3 + i * (s + 6)}" y="4" width="${s}" height="${s}"/>${i >= a - b ? [['#FFFFFF', 4.2], [INK, 3]].map(([c, w]) => `<path d="M${5 + i * (s + 6)} 6 l${s - 4} ${s - 4} m0 ${4 - s} l${4 - s} ${s - 4}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`).join('') : ''}`).join(''), { attr: ` data-fy-n="${a}" data-fy-off="${b}"` });

/* ------------------------------------------------------------------ G1-989 */
const TOY = { pallo: ['toys/ball', 'pallo', 'pallon'], auto: ['toys/car', 'auto', 'auton'], nalle: ['toys/teddy_bear', 'nalle', 'nallen'], kirja: ['classroom/book', 'kirja', 'kirjan'], juna: ['toys/train', 'juna', 'junan'], muki: ['kitchen tools/mug', 'muki', 'mukin'], robotti: ['toys/robot', 'robotti', 'robotin'], nukke: ['toys/doll', 'nukke', 'nuken'], vene: ['toys/boat', 'vene', 'veneen'], kissa: ['pets/cat', 'kissa', 'kissan'], omena: ['fruits/apple', 'omena', 'omenan'], pipo: ['winter/hat', 'pipo', 'pipon'] };
const im = (p, x, y, s) => `<image href="${K.src(p)}" x="${x}" y="${y}" width="${s}" height="${s}"/>`;
const FURN = {
  poyta: ['pöydän', `<rect x="70" y="58" width="120" height="13" rx="3" fill="#C98F55" stroke="${INK}" stroke-width="2.4"/><path d="M82 71 V128 M178 71 V128" stroke="${INK}" stroke-width="10"/><path d="M82 71 V127 M178 71 V127" stroke="#C98F55" stroke-width="5.4"/>`, { 'päällä': [106, 6], alla: [106, 78], 'vieressä': [8, 76], 'edessä': null }],
  laatikko: ['laatikon', `<path d="M78 70 L92 56 H190 L176 70 Z" fill="#E9BE82" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/><path d="M176 70 L190 56 V114 L176 128 Z" fill="#B9803F" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/><rect x="78" y="70" width="98" height="58" fill="#D9A15A" stroke="${INK}" stroke-width="2.4"/>`, { 'päällä': [106, 12], 'vieressä': [14, 78], takana: [108, 26, 1], 'edessä': [102, 88] }],
  kaappi: ['kaapin', `<rect x="84" y="30" width="96" height="98" rx="3" fill="#7FA8C9" stroke="${INK}" stroke-width="2.6"/><path d="M132 30 V128" stroke="${INK}" stroke-width="2"/><circle cx="125" cy="80" r="3.6" fill="#F2C14E" stroke="${INK}"/><circle cx="139" cy="80" r="3.6" fill="#F2C14E" stroke="${INK}"/>`, { 'vieressä': [22, 78], takana: [160, 76, 1], 'edessä': [106, 86] }],
};
const place = (f, where, toy) => { const [, base, P] = FURN[f], q = P[where], s = 50, i = im(TOY[toy][0], q[0], q[1], s); return svg(236, 140, (q[2] ? i + base : base + i) + `<path d="M4 129 H232" stroke="#C9BFAE" stroke-width="3"/>`, { px: 200, attr: ` data-fy-place="${f}|${where}|${toy}"` }); };
const COLN = 3;
const shelf3 = (g, s, o = {}) => svg(COLN * s + 12, g.length * (s + 8) + 12, `<rect x="2" y="2" width="${COLN * s + 8}" height="${g.length * (s + 8) + 6}" rx="6" fill="#FBF3E4" stroke="${INK}" stroke-width="2.6"/>` + g.map((r, i) => `<rect x="4" y="${s + 4 + i * (s + 8)}" width="${COLN * s + 4}" height="7" fill="#B07A4E"/>` + r.map((t, j) => (t ? im(TOY[t][0], 10 + j * s, 8 + i * (s + 8), s - 8) : o.open ? `<rect x="${11 + j * s}" y="${7 + i * (s + 8)}" width="${s - 10}" height="${s - 8}" rx="6" fill="#FFFFFF" stroke="${T.inkSoft}" stroke-width="2" stroke-dasharray="5 4"/>` : '')).join('')).join(''), { attr: ` data-fy-shelf="${g.map((r) => r.map((x) => x || '_').join()).join('/')}"` });
const REL = { vas: ['vasemmalla puolella', (a, b) => a[0] === b[0] && a[1] === b[1] - 1], oik: ['oikealla puolella', (a, b) => a[0] === b[0] && a[1] === b[1] + 1], yla: ['yläpuolella', (a, b) => a[1] === b[1] && a[0] === b[0] - 1], ala: ['alapuolella', (a, b) => a[1] === b[1] && a[0] === b[0] + 1] };
PAGES['G1-989'] = {
  mode: 'missa-on', title: 'Missä se on? Edessä, takana, vasemmalla, oikealla',
  how: {
    1: 'Asettakaa ensin pallo tuolin päälle, alle, viereen, eteen ja taakse ja sanokaa paikka ääneen. Lue vaihtoehdot. Lapsi ympyröi sanat, jotka sopivat kuvaan.',
    2: 'Nostakaa ensin vasen käsi, sitten oikea. Hyllyä katsotaan edestä: vasen on samalla puolella kuin lapsen vasen käsi. Lapsi valitsee sanat ja etsii vastaukset hyllyltä. Heti tarkoittaa: aivan vieressä, ei kauempana.',
    3: 'Lapsi lukee tai kuuntelee vihjeet ja päättelee, mihin jokainen tavara kuuluu. Heti vasemmalla tarkoittaa: aivan vieressä vasemmalla. Hän kirjoittaa tavaran alkukirjaimen oikeaan paikkaan.',
  },
  need: 'Kynä. Pallo ja tuoli paikkojen kokeilemiseen.',
  talk: { 1: 'Missä sinun reppusi on nyt?', 2: 'Mikä on sinun vasemmalla puolellasi? Entä kaverin, joka istuu sinua vastapäätä?', 3: 'Keksi itse yksi vihje lisää. Onko se totta?' },
  fn(lv) {
    if (lv === 1) {
      const all = []; for (const f of Object.keys(FURN)) for (const w of Object.keys(FURN[f][2])) if (FURN[f][2][w]) all.push([f, w]);
      const L = until(() => { const s = mix(all).slice(0, 6); const c = {}; s.forEach((x) => { c[x[1]] = (c[x[1]] || 0) + 1; }); return Object.values(c).every((x) => x <= 2) && s.filter((x) => x[1] === 'edessä').length && s.some((x) => x[1] === 'takana') ? s : null; }), TY = deal(Object.keys(TOY).filter((x) => x !== 'kissa'), 6, 'lelu'), at = spots(6, 2);
      return { html: [part('Missä se on? Ympyröi oikea paikka.', () => cols(L.map(([f, w], i) => { const g = FURN[f][0], bad = pick({ 'päällä': ['alla', 'takana'], alla: ['päällä', 'vieressä'], 'vieressä': ['takana', 'edessä'], takana: ['edessä', 'päällä'], 'edessä': ['takana', 'alla'] }[w]), l = lab(i); return card(`<div style="display:flex;flex-direction:column;gap:8px;align-items:center;width:100%"><div style="display:flex;gap:6px;width:100%">${l}${mid(place(f, w, TY[i]), 'flex:1')}</div>${text(`${up(TOY[TY[i]][1])} on ${g}`, {})}${choice(seat(w, [bad], at[i]), w, { gap: 12, fact: { t: 'place', w } })}</div>`, { h: 208 }); }), 2))] };
    }
    const names = deal(Object.keys(TOY), lv === 2 ? 9 : 6, 'hylly'), near1 = (k) => (k === 'vas' || k === 'oik' ? 'heti ' : '');
    if (lv === 2) {
      const g = [0, 1, 2].map((r) => names.slice(r * 3, r * 3 + 3)), pos = (t) => { for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) if (g[r][c] === t) return [r, c]; return null; };
      const rel = Object.keys(REL), Q = many(4, (i) => { const k = rel[i], a = pick(names), b = pick(names); return a !== b && REL[k][1](pos(a), pos(b)) ? [a, b, k] : null; }, (x) => [x[0] + 'a', [x[0], x[1]].sort().join()]), at = spots(4, 2), opp = { vas: 'oik', oik: 'vas', yla: 'ala', ala: 'yla' }, Qm = mix(Q);
      const row0 = ri(0, 2), F = many(2, () => { const k = pick(rel), b = pick(names); const a = names.find((x) => REL[k][1](pos(x), pos(b))); return a && !Q.some((q) => [q[0], q[1]].sort().join() === [a, b].sort().join()) ? [a, b, k] : null; }, (x) => [x[0], 'k' + x[2]]);
      return { html: [
        look(shelf3(g, 66), 246),
        part('Ympyröi oikeat sanat.', () => Qm.map(([a, b, k], i) => card(lab(i) + text(`${up(TOY[a][1])} on ${TOY[b][2]}`, {}) + choice(seat(REL[k][0], [REL[opp[k]][0]], at[i]), REL[k][0], { gap: 8, fact: { t: 'rel', a, b } }), { h: 45 }))),
        part('Mikä se on? Kirjoita nimi.', () => [...F.map(([a, b, k], i) => { const l = lab(i); note(TOY[a][1]); return row([l, text(`Se on heti ${TOY[b][2]} ${REL[k][0]}.`, { w: 370 }), box(TOY[a][1], { w: 210, h: 35, fact: { t: 'find', b, k } })], 8); }), (() => { const l = lab(2), m = g[row0][1]; note(TOY[m][1]); return row([l, text(`Se on ${TOY[g[row0][0]][2]} ja ${TOY[g[row0][2]][2]} välissä.`, { w: 370 }), box(TOY[m][1], { w: 210, h: 35, fact: { t: 'between', r: row0 } })], 8); })()]),
      ] };
    }
    const init = (t) => TOY[t][1][0].toUpperCase();
    const mk = (salt, first) => until(() => {
      const nm = until(() => { const s = mix(Object.keys(TOY).filter((x) => x !== 'kissa')).slice(0, 6); return new Set(s.map(init)).size === 6 ? s : null; }), g = [nm.slice(0, 3), nm.slice(3, 6)], pos = (t) => { const i = nm.indexOf(t); return [Math.floor(i / 3), i % 3]; }, st = nm[first ? 1 : pick([0, 2])];
      const cand = []; for (const a of nm) for (const b of nm) for (const k of Object.keys(REL)) if (a !== b && REL[k][1](pos(a), pos(b))) cand.push([a, b, k]);
      const cl = [], used = new Set(); for (const x of mix(cand)) { const u = [x[0], x[1]].sort().join(); if (used.has(u) || cl.length === 5) continue; used.add(u); cl.push(x); } const perms = []; const go = (l, left) => { if (!left.length) { perms.push(l); return; } left.forEach((x, i) => go([...l, x], left.filter((_, j) => j !== i))); }; go([], nm);
      const ok = perms.filter((p) => p.indexOf(st) === nm.indexOf(st) && cl.every(([a, b, k]) => { const P2 = (t) => { const i = p.indexOf(t); return [Math.floor(i / 3), i % 3]; }; return REL[k][1](P2(a), P2(b)); }));
      if (ok.length !== 1 || new Set(cl.map((x) => x[2])).size < 3) return null;
      const seen = new Set([st]); let L = cl.slice(), out = []; while (L.length) { const i = L.findIndex((x) => seen.has(x[0]) || seen.has(x[1])); if (i < 0) return null; const [x] = L.splice(i, 1); out.push(x); seen.add(x[0]); seen.add(x[1]); }
      return { g, st, cl: out, nm };
    }, salt);
    const one = (q, title) => part(title, () => { const l = ['ylähylly: ' + q.g[0].map(init).join(', '), 'alahylly: ' + q.g[1].map(init).join(', ')]; note(l.join('; ')); return card(`<div data-fy-fact='${JSON.stringify({ t: 'clues', cl: q.cl, st: q.st, g: q.g })}' style="line-height:0">${shelf3(q.g.map((r) => r.map((x) => (x === q.st ? x : null))), 98, { open: 1 })}</div><div style="display:flex;flex-direction:column;gap:4px;flex:1">${q.cl.map(([a, b, k]) => text(`${up(TOY[a][1])} on ${near1(k)}${TOY[b][2]} ${REL[k][0]}.`, { fs: 17 })).join('')}<div style="display:flex;gap:7px;margin-top:4px">${mix(q.nm.filter((x) => x !== q.st)).map((x) => colm([pic(TOY[x][0], 42), `<span style="font-weight:800;font-size:18px;line-height:22px">${init(x)}</span>`], 2)).join('')}</div></div>`, { h: 246 }); });
    return { html: [one(mk('a', 1), 'Lue vihjeet. Kirjoita hyllylle tavaroiden alkukirjaimet.'), one(mk('b', 0), 'Tee samoin tälle hyllylle.'),
      part('Kirjoita vihje: missä sinun kynäsi on nyt?', () => lines(1, '', 'lapsen oma lause'))] };
  },
};

/* ------------------------------------------------------------------ G1-914 */
const SOL = { wuerfel: ['kuutio', 'kuution'], quader: ['suorakulmainen särmiö', 'suorakulmaisen särmiön'], kugel: ['pallo', 'pallon'], zylinder: ['lieriö', 'lieriön'], kegel: ['kartio', 'kartion'] };
const can = (px) => svg(80, 100, `<path d="M10 16 V84 A30 11 0 0 0 70 84 V16 Z" fill="#C9D1D8" stroke="${INK}" stroke-width="2.6"/><path d="M10 30 A30 11 0 0 0 70 30 V70 A30 11 0 0 1 10 70 Z" fill="#D9483B" stroke="${INK}" stroke-width="2"/><ellipse cx="40" cy="16" rx="30" ry="11" fill="#EEF2F5" stroke="${INK}" stroke-width="2.6"/>`, { px });
const parcel = (px) => svg(130, 80, `<path d="M6 28 L30 8 H124 L100 28 Z" fill="#F2C9A0" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/><path d="M100 28 L124 8 V54 L100 74 Z" fill="#B97F48" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/><rect x="6" y="28" width="94" height="46" fill="#DDA568" stroke="${INK}" stroke-width="2.6"/><path d="M46 28 V74 M60 28 V74" stroke="#C8553D" stroke-width="3"/>`, { px });
const REALS = [['noppa', 'wuerfel', (px) => pic('toys/dice', px)], ['jalkapallo', 'kugel', (px) => pic('toys/ball', px)], ['säilyketölkki', 'zylinder', (px) => can(px * 0.8)], ['juhlahattu', 'kegel', (px) => pic('accessories/party_hat', px)], ['paketti', 'quader', (px) => parcel(px)], ['rumpu', 'zylinder', (px) => pic('music/drum', px)], ['tiili', 'quader', (px) => solid('quader', px)], ['appelsiini', 'kugel', (px) => pic('fruits/orange', px)]].filter((x) => x[0] !== 'tiili');
const RID = [['Minussa ei ole yhtään kärkeä. Vierin joka suuntaan.', 'kugel'], ['Minussa on kuusi samanlaista neliötä.', 'wuerfel'], ['Minussa on kaksi ympyrää, ja voin vieriä kyljelläni.', 'zylinder'], ['Minussa on yksi ympyrä ja terävä huippu.', 'kegel'], ['Minussa on kahdeksan kärkeä, mutta kaikki tahkoni eivät ole neliöitä.', 'quader']];
PAGES['G1-914'] = {
  mode: 'kappaleet', title: 'Kuutio, suorakulmainen särmiö, pallo, lieriö ja kartio',
  how: {
    1: 'Ottakaa esille viisi oikeaa kappaletta ja nimetkää ne. Lapsi etsii kuvasta, mikä kappale esine on, ja ympyröi nimen.',
    2: 'Lapsi kokeilee oikeilla esineillä: vieriikö kappale, ja voiko sen päälle asettaa toisen. Hän merkitsee K, jos vastaus on kyllä, ja E, jos vastaus on ei.',
    3: 'Lapsi laskee kuution ja särmiön tahkot ja kärjet kappaleesta, jota hän pitää kädessä. Kuva auttaa, mutta oikeaa kappaletta voi kääntää. Sitten hän ratkaisee arvoitukset.',
  },
  need: 'Kuutio, suorakulmainen särmiö (paketti), pallo, lieriö (säilyketölkki) ja kartio (juhlahattu tai tötterö).',
  know: 'Tahko on kappaleen tasainen pinta, ja kärki on kulma, jossa särmät kohtaavat. Lapselle riittää: tasainen puoli ja kärki.',
  talk: { 1: 'Mistä luokassa löydät lieriön?', 2: 'Miksi pallo ei sovi tornin alimmaksi?', 3: 'Miten kuutio ja suorakulmainen särmiö eroavat?' },
  fn(lv) {
    const S5 = Object.keys(SOL);
    if (lv === 1) {
      const R = deal(REALS, 6, 'esine'), at = spots(6, 3), Q = mix([...deal(['kugel', 'zylinder', 'kegel'], 2, 'laji'), page().v % 2 ? 'wuerfel' : 'quader']), cnt = Q.map(() => 0);
      const heap = until(() => { const n = Q.map(() => ri(2, 5)); return new Set(n).size === 3 ? n : null; }), all = mix(Q.flatMap((q, i) => Array(heap[i]).fill(q))); void cnt;
      return { html: [
        part('Mikä kappale esine on? Ympyröi.', () => cols(R.map(([w, k, f], i) => card(`${lab(i)}${mid(f(74), 'width:88px')}${choice(seat(SOL[k][0], mix(S5.filter((x) => x !== k && !(k === 'wuerfel' && x === 'quader'))).slice(0, 2).map((x) => SOL[x][0]), at[i]), SOL[k][0], { stack: 1, fs: 16, fact: { t: 'solid', w } })}`, { h: 106 })), 2)),
        part('Montako kappaletta kutakin on? Laske ja kirjoita.', () => [look(`<div data-fy-heap="${all.join()}" style="display:flex;flex-wrap:wrap;gap:6px 16px;align-items:center;justify-content:center;width:640px">${all.map((k) => solid(k, 40)).join('')}</div>`, 82), row(Q.map((q, i) => { const l = lab(i); note(`${SOL[q][0]} ${heap[i]}`); return card(`${l}${text(SOL[q][0], { fs: 15, w: 112 })}${box(String(heap[i]), { w: 44, h: 42, fact: { t: 'heap', q } })}`, { w: 219, h: 56 }); }), 9)]),
      ] };
    }
    if (lv === 2) {
      const prop = { wuerfel: ['E', 'K', 'neliö'], quader: ['E', 'K', 'suorakulmio'], kugel: ['K', 'E', 'ei mitään'], zylinder: ['K', 'K', 'ympyrä'], kegel: ['K', 'E', 'ympyrä'] }, O = mix(S5), re = (w) => { const x = REALS.find((q) => q[0] === w); return [w, prop[x[1]][2], x[2], { t: 'base', w }]; }, so = (k) => [k, prop[k][2], (px) => solid(k, px), { t: 'base', k }],
        flat = [so('wuerfel'), so('quader'), re('noppa'), re('paketti')], P3 = mix([deal([so('zylinder'), so('kegel'), re('säilyketölkki'), re('rumpu'), re('juhlahattu')], 1, 'pyorea')[0], ...deal([[0, 1], [2, 3], [0, 3], [1, 2], [0, 2], [1, 3]], 1, 'kulma')[0].map((i) => flat[i])]), at = spots(3, 3), hd = (s, w) => `<div style="width:${w}px;font-weight:800;font-size:16px;line-height:20px;text-align:center">${s}</div>`;
      K.page().printed.push('Vieriikö se?', 'Voiko päälle rakentaa?');
      return { html: [
        part('Kokeile oikeilla kappaleilla. Merkitse K (kyllä) tai E (ei).', () => `<div style="display:flex;flex-direction:column;gap:6px"><div style="display:flex;gap:10px;padding-left:12px">${hd('Kappale', 330)}${hd('Vieriikö se?', 140)}${hd('Voiko päälle rakentaa?', 140)}</div>${O.map((k, i) => { const l = lab(i); note(`${SOL[k][0]}: ${prop[k][0]}, ${prop[k][1]}`); return card(`${l}${mid(solid(k, 52), 'width:74px')}${text(SOL[k][0], { w: 208 })}<div style="width:140px;text-align:center">${box(prop[k][0], { w: 48, h: 42, fact: { t: 'prop', k, q: 'roll' } })}</div><div style="width:140px;text-align:center">${box(prop[k][1], { w: 48, h: 42, fact: { t: 'prop', k, q: 'stack' } })}</div>`, { h: 66 }); }).join('')}</div>`),
        part('Kappale tai esine painetaan pohjastaan savilevyyn. Millainen jälki tulee? Ympyröi.', () => cols(P3.map(([, s, art, f], i) => { const l = lab(i), o = seat(s, mix(['neliö', 'suorakulmio', 'ympyrä', 'kolmio'].filter((x) => x !== s && !(s === 'neliö' && x === 'suorakulmio') && !(s === 'suorakulmio' && x === 'neliö'))).slice(0, 2), at[i]); return card(`<div style="display:flex;flex-direction:column;gap:7px;width:100%;align-items:center"><div style="display:flex;width:100%">${l}${mid(art(62), 'flex:1')}</div>${pics(o.map((x) => ({ w: x, right: x === s, html: shape(x, 40) })), { w: 58, h: 56, gap: 6, fact: f })}</div>`, { h: 158 }); }), 3)),
      ] };
    }
    const at = spots(4, 3), R = deal(RID, 4, 'arvoitus'), cu = page().v % 2, two = cu ? ['wuerfel', 'quader'] : ['quader', 'wuerfel'];
    return { html: [
      part('Ota kappale käteen. Laske tasaiset puolet (tahkot) ja kärjet.', () => cols(two.map((k, i) => { const l = lab(i); note(`${SOL[k][0]}: tahkoja 6, kärkiä 8`); K.page().printed.push('Tahkoja', 'Kärkiä'); return card(`${l}${mid(solid(k, 84), 'width:104px')}<div style="display:flex;flex-direction:column;gap:7px">${text(SOL[k][0], { fs: 17, w: 180 })}${[['Tahkoja', 6], ['Kärkiä', 8]].map(([w, n]) => `<div style="display:flex;align-items:center;gap:8px;font-weight:700;font-size:17px"><span style="width:74px">${w}</span>${box(String(n), { w: 48, h: 38, fact: { t: 'const', n } })}</div>`).join('')}</div>`, { h: 142 }); }), 2)),
      part('Kuka minä olen? Lue arvoitus ja ympyröi kappale.', () => R.map(([s, k], i) => card(`${lab(i)}${text(s, { w: 330 })}${pics(seat(k, mix(S5.filter((x) => x !== k)).slice(0, 2), at[i]).map((x) => ({ w: SOL[x][0], right: x === k, html: solid(x, 50) })), { w: 82, h: 66, gap: 8, fact: { t: 'riddle', s } })}`, { h: 84, st: 'justify-content:space-between' }))),
      part('Keksi arvoitus yhdestä kappaleesta. Kaveri arvaa.', () => lines(2, 'Minussa on', 'lapsen oma arvoitus')),
    ] };
  },
};
const shape = (k, px) => svg(100, 100, { 'neliö': `<rect x="14" y="14" width="72" height="72"`, suorakulmio: `<rect x="6" y="26" width="88" height="46"`, 'ympyrä': `<circle cx="50" cy="50" r="38"`, kolmio: `<path d="M50 12 L90 84 H10 Z"` }[k] + ` fill="#F3E3C8" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`, { px });

/* ------------------------------------------------------------------ G1-916 */
const bld = (H, s) => D.building(H, s).svg;
const sumH = (H) => H.flat().reduce((a, b) => a + b, 0);
/** a building all of whose cubes can be seen: a cell behind never lower than the one before it */
const mkB = (cols1, rows1, lo, hi, mx, open) => until(() => { const H = Array.from({ length: rows1 }, () => Array.from({ length: cols1 }, () => ri(0, mx))); const n = sumH(H); if (n < lo || n > hi) return null; if (H.some((r) => r.every((x) => !x)) || Array.from({ length: cols1 }, (_, c) => H.every((r) => !r[c])).some(Boolean)) return null; for (let r = 1; r < rows1; r++) for (let c = 0; c < cols1; c++) if (H[r][c] && H[r - 1][c] < H[r][c]) return null; if (open && H.flat().filter(Boolean).length < 2) return null; return H; });
/** every column behind stands higher than the one in front of it, so that every cube shows */
const clear = (H) => H.every((r, i) => !i || r.every((x, c) => !x || H[i - 1][c] >= x + 1));
const turn = (H) => { const G = H.map((r) => r.slice()), cells = []; G.forEach((r, i) => r.forEach((x, j) => cells.push([i, j]))); const [i, j] = pick(cells), up1 = G[i][j] < 3 && pick([0, 1]); G[i][j] += up1 ? 1 : -1; return G[i][j] < 0 || JSON.stringify(G) === JSON.stringify(H) || sumH(G) < 2 ? null : G; };
const PLAN1 = 'Luku kertoo, montako kuutiota on päällekkäin. Alarivi on edessä.';
PAGES['G1-916'] = {
  mode: 'rakenna-mallista', title: 'Rakenna kuutioista mallin mukaan',
  how: {
    1: 'Lapsi katsoo mallia, rakentaa samanlaisen kuutioista ja kirjoittaa, montako kuutiota hän tarvitsi. Alhaalla hän etsii samanlaisen rakennelman.',
    2: 'Pohjapiirros näyttää rakennelman ylhäältä: ruudun luku kertoo, montako kuutiota siinä on päällekkäin. Alempi reuna on edessä. Lapsi rakentaa, laskee ja yhdistää piirroksen kuvaan.',
    3: 'Lapsi täyttää itse pohjapiirroksen luvut: ylempi rivi on takana ja alempi edessä. Tyhjään ruutuun tulee 0. Sitten hän miettii, montako kuutiota puuttuu, jotta rakennelmasta tulee täysi laatikko. Lopuksi hän suunnittelee oman rakennelman kaverille.',
  },
  need: 'Samankokoisia kuutioita, noin 15 jokaiselle parille.',
  talk: { 1: 'Oliko kuvassa kuutio, jota et nähnyt? Mistä tiedät, että se on siellä?', 2: 'Miltä rakennelma näyttää takaa?', 3: 'Voiko samasta määrästä kuutioita rakentaa toisen laatikon?' },
  fn(lv) {
    const same = (H, k, plan) => until(() => { const L = [H]; for (let i = 0; i < 60 && L.length < k + 1; i++) { const t = turn(H); if (t && !L.some((x) => JSON.stringify(x) === JSON.stringify(t)) && (plan || clear(t)) && t.flat().filter(Boolean).length >= 2) L.push(t); } return L.length === k + 1 ? L.slice(1) : null; }, 'same');
    if (lv === 1) {
      const B = many(4, (i) => { const H = mkB(3, i < 2 ? 1 : 2, i < 2 ? 3 : 5, i < 2 ? 6 : 8, 3, 1); return clear(H) ? H : null; }, (H) => [JSON.stringify(H), 'n' + sumH(H)]), M = many(2, () => { const H = mkB(3, 2, 5, 7, 3, 1); return clear(H) ? H : null; }), at = spots(2, 3);
      return { html: [
        part('Rakenna samanlainen. Montako kuutiota tarvitset?', () => cols(B.map((H, i) => { const l = lab(i); note(String(sumH(H))); return card(`${l}${mid(bld(H, 34), 'flex:1')}${box(String(sumH(H)), { w: 58, h: 52, fact: { t: 'cubes', H } })}`, { h: 142 }); }), 2)),
        part('Etsi samanlainen rakennelma. Ympyröi.', () => M.map((H, i) => card(`${lab(i)}${mid(bld(H, 24), 'width:130px')}<span style="width:3px;height:92px;background:${T.creamDeep}"></span>${pics(seat(H, same(H, 2), at[i]).map((x) => ({ w: x.map((r) => r.join('')).join('/'), right: x === H, html: bld(x, 23) })), { h: 108, gap: 8, st: 'flex:1', key: `${['ensimmäinen', 'keskimmäinen', 'viimeinen'][at[i]]}`, fact: { t: 'same', H } })}`, { h: 126 }))),
      ] };
    }
    if (lv === 2) {
      const B = many(3, () => { const H = mkB(3, 2, 5, 9, 3, 1); return clear(H) ? H : null; }, (H) => [JSON.stringify(H), 'n' + sumH(H)]), M = many(2, () => { const H = mkB(3, 2, 5, 8, 3, 1); return clear(H) ? H : null; }), at = spots(2, 3);
      return { html: [
        part('Rakenna pohjapiirroksen mukaan. Montako kuutiota tarvitset?', () => text(PLAN1) + cols(B.map((H, i) => { const l = lab(i); note(String(sumH(H))); return card(`<div style="display:flex;flex-direction:column;align-items:center;gap:10px;width:100%"><div style="display:flex;width:100%">${l}${mid(D.planGrid(H, 56), 'flex:1')}</div>${box(String(sumH(H)), { w: 58, h: 48, fact: { t: 'cubes', H } })}</div>`, { h: 206 }); }), 3)),
        part('Mikä rakennelma sopii pohjapiirrokseen? Ympyröi.', () => M.map((H, i) => card(`${lab(i)}${mid(D.planGrid(H, 38), 'width:130px')}<span style="width:3px;height:110px;background:${T.creamDeep}"></span>${pics(seat(H, same(H, 2), at[i]).map((x) => ({ w: x.map((r) => r.join('')).join('/'), right: x === H, html: bld(x, 27) })), { h: 146, gap: 8, st: 'flex:1', key: `${['ensimmäinen', 'keskimmäinen', 'viimeinen'][at[i]]}`, fact: { t: 'same', H } })}`, { h: 164 }))),
      ] };
    }
    const B = many(2, (i) => { const H = mkB(3, 2, 6, 9, 3, 1); return clear(H) && H[1][(K.page().v + i) % 3] ? H : null; }, (H) => [JSON.stringify(H), 'n' + sumH(H)]), G = many(2, (i) => { const [c, r, h] = pick([[2, 2, 2], [3, 1, 3], [3, 2, 2], [4, 1, 3], [4, 1, 2]]); const H = Array.from({ length: r }, () => Array.from({ length: c }, () => ri(0, h))); if (r > 1 && !clear(H)) return null; if (!H.flat().includes(h) || H.some((q) => q.every((x) => !x)) || H[0].some((_, j) => H.every((q) => !q[j]))) return null; const m = c * r * h - sumH(H); return m >= 2 && m <= 6 ? [H, c, r, h, m] : null; }, (x) => ['m' + x[4], x.slice(1, 4).join()]);
    return { html: [
      part('Rakenna malli. Kirjoita, montako kuutiota on päällekkäin.', () => text(PLAN1 + ' Kirjoita tyhjään ruutuun 0.') + cols(B.map((H, i) => { const l = lab(i); note(`takarivi ${H[0].join(', ')}; eturivi ${H[1].join(', ')}`); return card(`${l}${mid(bld(H, 37), 'flex:1')}<div data-fy-fact='${JSON.stringify({ t: 'plan', H })}' style="display:grid;grid-template-columns:repeat(3,40px);gap:0">${H.flat().map((x) => box(String(x), { w: 40, h: 42 })).join('')}</div>`, { h: 196 }); }), 2)),
      part('Täydennä täydeksi laatikoksi. Montako kuutiota puuttuu?', () => cols(G.map(([H, c, r, h, m], i) => { const l = lab(i); note(String(m)); return card(`${l}${mid(bld(H, 27), 'width:112px')}${mid(D.building(Array.from({ length: r }, () => Array(c).fill(h)), 17).svg, 'width:84px')}${box(String(m), { w: 52, h: 50, fact: { t: 'missing', H, c, r, h } })}`, { h: 138, st: 'justify-content:space-between' }); }), 2)),
      part('Suunnittele oma: kirjoita 0, 1, 2 tai 3. Kaveri rakentaa.', () => { note('lapsen oma suunnitelma'); return row([`<div data-fy-own="1" style="display:grid;grid-template-columns:repeat(4,64px)">${Array.from({ length: 8 }, () => box(null, { w: 64, h: 64 })).join('')}</div>`, `<span style="font-weight:700;font-size:17px;line-height:24px">Kuutioita yhteensä:</span>`, box(null, { w: 66, h: 54 })], 18, 'padding-left:40px'); }),
    ] };
  },
};

/* ------------------------------------------------------------------ G1-674 */
/** two frames of ten: a filled red, b blue (the first of them fill up the ten) */
const frames = (a, b, s = 25) => svg(5 * s * 2 + 22, 2 * s + 6, [0, 1].map((f) => Array.from({ length: 10 }, (_, i) => { const x = 3 + f * (5 * s + 14) + (i % 5) * s, y = 3 + Math.floor(i / 5) * s, n = f * 10 + i + 1; return `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="#FFFFFF" stroke="${INK}" stroke-width="1.6"/>` + (n <= a + b ? `<circle cx="${x + s / 2}" cy="${y + s / 2}" r="${s * 0.37}" fill="${n <= a ? '#D9483B' : '#7FB2DE'}" stroke="${INK}" stroke-width="1.6"/>` : ''); }).join('')).join(''), { attr: ` data-fy-frames="${a},${b}"` });
const strat = (a, b, k) => { const s = a + b; if (k === 'kymppi') return [`${a} + ${10 - a} = [10]`, `10 + [${b - (10 - a)}] = [${s}]`]; if (k === 'tupla') { const m = Math.min(a, b); return [`${m} + ${m} = [${2 * m}]`, `${2 * m} + [${s - 2 * m}] = [${s}]`]; } return null; };
const hopOn = (a, b, w, o = {}) => { const s = a + b, lo = a - 1, hi = s + 1, st = (w - 40) / (hi - lo), X = (n) => 20 + (n - lo) * st; return svg(w, 66, `<path d="M8 46 H${w - 8}" stroke="${INK}" stroke-width="2.4"/>` + Array.from({ length: hi - lo + 1 }, (_, i) => { const n = lo + i; return `<path d="M${X(n)} 41 V51" stroke="${INK}" stroke-width="1.8"/>` + (o.hide && n > a ? '' : tx(X(n), 64, n, 14)); }).join('') + Array.from({ length: b }, (_, i) => `<path d="M${X(a + i)} 39 Q${X(a + i + 0.5)} ${12} ${X(a + i + 1)} 38" fill="none" stroke="${CO}" stroke-width="2.6"/>`).join('') + `<circle cx="${X(a)}" cy="46" r="5" fill="${CO}"/>`, { attr: ` data-fy-hops="${a},${b}"` }); };
const WAYN = { kymppi: 'ensin kymmeneen', tupla: 'tuplan avulla', eteen: 'laske eteenpäin' };
PAGES['G1-674'] = {
  mode: 'vertaa-tapoja', title: 'Miten sinä laskit 7 + 8? Vertaa tapoja',
  how: {
    1: 'Antakaa ensin jokaisen laskea 7 + 8 omalla tavalla ja kertoa siitä. Sitten lapsi täydentää laskut kolmella tavalla: ensin kymmeneen, tuplan avulla ja lukusuoralla. Kymmenruutu näyttää, mitä tapahtuu.',
    2: 'Lapsi laskee saman laskun kahdella tavalla ja huomaa, että vastaus on sama. Sitten hän valitsee, mikä tapa on kätevä missäkin laskussa.',
    3: 'Lapsi lukee, miten toiset laskivat, ja etsii virheen. Lopuksi hän näyttää oman tapansa ja vertaa sitä kaverin tapaan.',
  },
  need: 'Kaksi kymmenruutua ja 20 nappia kahdessa värissä.',
  know: 'Tupla on kaksi samaa lukua yhteen laskettuna, esimerkiksi 6 + 6.',
  talk: { 1: 'Mikä tapa oli sinulle helpoin?', 2: 'Milloin on kätevää laskea vain eteenpäin?', 3: 'Voiko kaksi eri tapaa olla yhtä hyviä?' },
  fn(lv) {
    const near2 = () => { const m = ri(5, 9), s = pick([0, 1]); return m === 9 ? null : s ? [m, m + 1] : [m + 1, m]; }, big = () => { const a = pick([8, 9, 8, 9, 7]), b = ri(3, 7); return a + b > 10 && Math.abs(a - b) > 1 ? [a, b] : null; }, not78 = (x) => x && !(x[0] + x[1] === 15 && x.includes(7)) ? x : null, K2 = (x) => [x.slice().sort().join(), 's' + (x[0] + x[1])];
    if (lv === 1) {
      const T1 = walk(grid2(7, 9, 3, 7, (a, b) => a + b > 10 && a - b > 1), 2, 'kymppi', K2), T2 = walk(grid2(5, 9, 5, 9, (a, b) => Math.abs(a - b) === 1 && a + b > 10), 2, 'tupla', K2), H = walk(grid2(8, 16, 2, 4, (a, b) => a + b > 10 && a + b < 20), 2, 'eteen', K2);
      return { html: [
        part('Laske ensin kymmeneen.', () => cols(T1.map(([a, b], i) => { const l = lab(i), [x, y] = strat(a, b, 'kymppi'); return card(`<div style="display:flex;flex-direction:column;gap:8px"><div style="display:flex;gap:8px;align-items:center">${l}${text(`${a} + ${b}`, { fs: 22 })}</div>${frames(a, b, 26)}${eq(x)}${eq(y)}</div>`, { h: 218 }); }), 2)),
        part('Laske tuplan avulla.', () => cols(T2.map(([a, b], i) => { const l = lab(i), [x, y] = strat(a, b, 'tupla'); return card(`<div style="display:flex;flex-direction:column;gap:8px"><div style="display:flex;gap:8px;align-items:center">${l}${text(`${a} + ${b}`, { fs: 22 })}</div>${eq(x)}${eq(y)}</div>`, { h: 144 }); }), 2)),
        part('Laske eteenpäin lukusuoralla.', () => cols(H.map(([a, b], i) => card(`<div style="display:flex;flex-direction:column;gap:6px">${row([lab(i), eq(`${a} + ${b} = [${a + b}]`)], 8)}${hopOn(a, b, 300, { hide: 1 })}</div>`, { h: 124 })), 2)),
      ] };
    }
    if (lv === 2) {
      const B = walk(grid2(6, 9, 6, 9, (a, b) => Math.abs(a - b) === 1), 2, 'kaksi', K2), tens = walk(grid2(8, 9, 4, 7, (a, b) => a - b > 1), 1, 'kymppi')[0], tup = walk(grid2(5, 7, 5, 7, (a, b) => Math.abs(a - b) === 1).concat([[4, 5], [5, 4]]), 1, 'tupla')[0], hopp = walk(grid2(11, 17, 1, 2), 1, 'eteen')[0], Q = mix([[tens, 'kymppi'], [tup, 'tupla'], [hopp, 'eteen']]), WY = ['kymppi', 'tupla', 'eteen'];
      return { html: [
        part('Laske sama lasku kahdella tavalla.', () => cols(B.map(([a, b], i) => { const l = lab(i), [x, y] = strat(a, b, 'kymppi'), [z, q] = strat(a, b, 'tupla'); K.page().printed.push('ensin kymmeneen', 'tuplan avulla'); return card(`<div style="display:flex;flex-direction:column;gap:7px;width:100%"><div style="display:flex;gap:8px;align-items:center">${l}${text(`${a} + ${b}`, { fs: 23 })}</div>${sub('ensin kymmeneen')}${eq(x)}${eq(y)}${sub('tuplan avulla')}${eq(z)}${eq(q)}</div>`, { h: 284 }); }), 2)),
        part('Mikä tapa on tässä kätevin? Ympyröi ja laske.', () => Q.map(([[a, b], w], i) => card(`${lab(i)}<div style="display:flex;flex-direction:column;gap:8px;flex:1">${eq(`${a} + ${b} = [${a + b}]`)}${choice(WY.map((k) => WAYN[k]), WAYN[w], { fs: 17, fact: { t: 'way', a, b } })}</div>`, { h: 98 }))),
      ], key: 'Kätevin on ehdotus: jos lapsi perustelee toisen tavan hyvin, sekin kelpaa.' };
    }
    const nm = deal(KIDS.map((k, i) => i), 3, 'k'), err = page().v % 3, [a, b] = until(() => { const x = not78(near2()); return x && Math.min(...x) >= 6 && x[0] <= 9 && x[1] <= 9 ? x : null; }), s = a + b, m = Math.min(a, b), W3 = [[`Laskin ${a} + ${10 - a} = 10 ja 10 + ${b - 10 + a} = ${s}.`, `Laskin ${a} + ${10 - a} = 10 ja 10 + ${b} = ${10 + b}.`], [`Laskin ${m} + ${m} = ${2 * m} ja ${2 * m} + 1 = ${s}.`, `Laskin ${m} + ${m} = ${2 * m} ja ${2 * m} − 1 = ${2 * m - 1}.`], [`Laskin luvusta ${a} eteenpäin ${b} askelta: ${s}.`, `Laskin luvusta ${a} eteenpäin ja sanoin ensin ${a}. Sain ${s - 1}.`]], O = mix([0, 1, 2]);
    const own = until(() => { const x = big(); return x && x[0] + x[1] !== s ? x : null; });
    return { html: [
      part(`Kolme lasta laski ${a} + ${b}. Kuka laski väärin? Ympyröi nimi.`, () => { const R = O.map((k, i) => [KIDS[nm[i]][0], k]); note(R.find((r) => r[1] === err)[0]); return `<div data-fy-item="q" data-fy-need="1" data-fy-fact='${JSON.stringify({ t: 'who', a, b, says: R.map(([n, k]) => [n, W3[k][k === err ? 1 : 0]]) })}' style="display:flex;flex-direction:column;gap:9px">${R.map(([n, k], i) => { K.page().printed.push(n); return card(`${kid(nm[i], 70)}<span class="fy-p" data-fy-opt="${n}" data-fy-right="${k === err ? 1 : 0}" data-fy-box style="font-size:18px;line-height:24px;min-width:70px">${n}</span>${text(W3[k][k === err ? 1 : 0], { w: 460 })}`, { h: 88 }); }).join('')}</div>`; }),
      part('Mikä meni väärin? Kirjoita lasku oikein.', () => lines(1, `${a} + ${b} =`, `${s} (${['kymmenen jälkeen lisätään enää loput', 'tuplaan pitää lisätä yksi, ei vähentää', 'aloitusluku ei ole ensimmäinen askel'][err]})`, W, 42)),
      part(`Miten sinä lasket ${own[0]} + ${own[1]}? Piirrä tai kirjoita.`, () => { note(`${own[0] + own[1]}, lapsen oma tapa`); return row([draw(560, 150), box(String(own[0] + own[1]), { w: 90, h: 64, fact: { t: 'const', n: own[0] + own[1] } })], 18); }),
      part('Vertaa kaverin kanssa. Laskitteko samalla tavalla?', () => { note('oma vastaus'); return `<div data-fy-own="1">${row(['samalla tavalla', 'eri tavalla'].map((x) => { K.page().printed.push(x); return `<span class="fy-p" style="font-size:18px;line-height:24px">${x}</span>`; }), 14)}</div>`; }),
    ] };
  },
};
const sub = (s) => `<div style="font-weight:800;font-size:16px;line-height:20px;color:${T.teal}">${s}</div>`;

/* ------------------------------------------------------------------ G1-677 */
const line20 = (lo, hi, w, o = {}) => { const st = (w - 44) / (hi - lo), X = (n) => 22 + (n - lo) * st, y = 48; return svg(w, 74, `<path d="M8 ${y} H${w - 6}" stroke="${INK}" stroke-width="2.4"/>` + Array.from({ length: hi - lo + 1 }, (_, i) => `<path d="M${X(lo + i)} ${y - 6} V${y + 6}" stroke="${INK}" stroke-width="1.8"/>` + tx(X(lo + i), y + 22, lo + i, 15)).join('') + (o.marks || []).map((m) => `<circle cx="${X(m)}" cy="${y}" r="6" fill="${CO}" stroke="${INK}" stroke-width="1.2"/>`).join('') + (o.hops || []).map(([a, b]) => `<path d="M${X(a)} ${y - 8} Q${(X(a) + X(b)) / 2} ${y - 8 - Math.min(34, 16 + (b - a) * 5)} ${X(b)} ${y - 8}" fill="none" stroke="${CO}" stroke-width="2.8"/>`).join(''), { attr: ` data-fy-line20="${(o.marks || []).join()}"${o.hops ? ` data-fy-hopped="${o.hops.map((x) => x.join('-')).join()}"` : ''}` }); };
PAGES['G1-677'] = {
  mode: 'erotus-ylospain', title: 'Erotus: laske eteenpäin',
  how: {
    1: 'Erotus kertoo, kuinka kaukana kaksi lukua ovat toisistaan. Lapsi hyppää lukusuoralla pienemmästä luvusta suurempaan, laskee hypyt ja täydentää laskut.',
    2: 'Nyt hypätään ensin kymmeneen ja sitten perille. Lapsi kirjoittaa molemmat hypyt ja laskee ne yhteen.',
    3: 'Lapsi miettii ensin, kumpi on kätevämpää: laskea eteenpäin vai ottaa pois. Sitten hän ratkaisee tarinat.',
  },
  need: 'Kynä ja lukusuora 0–20 lattialla tai pöydällä.',
  know: 'Laskun 12 − 8 vastaus on erotus. Sen saa selville myös kysymällä: paljonko luvusta 8 on lukuun 12?',
  talk: { 1: 'Mistä tiedät, montako hyppyä tarvitset?', 2: 'Miksi kymmenen on hyvä pysähdyspaikka?', 3: 'Milloin on helpompi ottaa pois?' },
  fn(lv) {
    const not = (a, b) => a === 12 && b === 8;
    if (lv === 1) {
      const S = many(3, () => { const b = ri(5, 15), d = ri(2, 5), a = b + d; return a <= 19 && !not(a, b) ? [a, b] : null; }, (x) => ['a' + x[0], 'b' + x[1], 'd' + (x[0] - x[1])]), Q = many(4, () => { const b = ri(4, 16), d = ri(1, 5), a = b + d; return a <= 20 && !not(a, b) && !S.some((s) => s[0] === a && s[1] === b) ? [a, b] : null; }, (x) => ['a' + x[0], 'b' + x[1]]);
      return { html: [
        part('Laske hypyt ja kirjoita erotus.', () => S.map(([a, b], i) => { const lo = Math.max(0, b - 3), hi = lo + 11 > 20 ? 20 : lo + 11, l = lab(i); note(`hyppyjä ${a - b}`); return card(`<div style="display:flex;flex-direction:column;gap:6px;width:100%"><div style="display:flex;align-items:center;gap:10px">${l}${text(`Luvusta ${b} lukuun ${a}:`, {})}${box(String(a - b), { fact: { t: 'const', n: a - b } })}${text('hyppyä.', {})}<span style="flex:1"></span>${eq(`${a} − ${b} = [${a - b}]`)}</div>${line20(Math.min(lo, 9), Math.max(hi, 20 - 9 + 0), 630, { marks: [b, a], hops: Array.from({ length: a - b }, (_, j) => [b + j, b + j + 1]) })}</div>`, { h: 128 }); })),
        part('Piirrä hypyt itse. Laske erotus.', () => cols(Q.map(([a, b], i) => card(`<div style="display:flex;flex-direction:column;gap:4px;width:100%">${row([lab(i), eq(`${a} − ${b} = [${a - b}]`)], 10)}${line20(Math.max(0, Math.min(b - 1, 11)), Math.max(0, Math.min(b - 1, 11)) + 8 > 20 ? 20 : Math.max(a + 1, Math.min(b - 1, 11) + 8), 296, {})}</div>`, { h: 118 })), 2)),
      ] };
    }
    if (lv === 2) {
      const S = many(6, () => { const b = ri(6, 9), a = ri(12, 17); return a - b >= 4 && a - b <= 9 && b !== 10 && !not(a, b) ? [a, b] : null; }, (x) => x.join()), P2 = S.slice(0, 3), R = S.slice(3), at = spots(1, 3)[0];
      const why = until(() => { const b = ri(6, 9), a = ri(12, 17); return a - b >= 4 && !S.some((s) => s[0] === a && s[1] === b) && 10 - b !== a - 10 ? [a, b] : null; });
      return { html: [
        part('Hyppää ensin kymmeneen, sitten perille.', () => P2.map(([a, b], i) => card(`<div style="display:flex;flex-direction:column;gap:6px;width:100%">${line20(5, 18, 630, { marks: [b, a], hops: [[b, 10], [10, a]] })}<div style="display:flex;align-items:center;gap:20px">${lab(i)}${eq(`[${10 - b}] + [${a - 10}] = [${a - b}]`)}${eq(`${a} − ${b} = [${a - b}]`)}</div></div>`, { h: 130 }))),
        part('Laske samalla tavalla.', () => cols(R.map(([a, b], i) => card(`<div style="display:flex;flex-direction:column;gap:9px">${row([lab(i), eq(`${a} − ${b} = [${a - b}]`)], 6)}${eq(`${b} + [${10 - b}] = 10`, { fs: 18 })}${eq(`10 + [${a - 10}] = ${a}`, { fs: 18 })}</div>`, { h: 138 })), 3)),
        part(`Mitkä kaksi hyppyä vievät luvusta ${why[1]} lukuun ${why[0]}? Ympyröi.`, () => { const r = `${10 - why[1]} ja ${why[0] - 10}`, w = [`${why[0] - 10} ja ${why[0] - 10}`, `${10 - why[1]} ja ${10 - why[1]}`].map((x, i) => (x === r ? `${11 - why[1]} ja ${why[0] - 9 + i}` : x)); return choice(seat(r, mix(w), at), r, { fs: 20, gap: 18, fact: { t: 'twohops', a: why[0], b: why[1] } }); }),
      ] };
    }
    const small = many(2, () => { const a = ri(11, 19), b = ri(2, 3); return [a, b]; }), close = many(2, () => { const a = ri(11, 19), b = a - ri(1, 3); return b !== 10 && !not(a, b) ? [a, b] : null; }), Q = mix([...small.map((x) => [x, 'ota pois']), ...close.map((x) => [x, 'laske eteenpäin'])]);
    const nm = deal(KIDS, 4, 'k'), TL = deal([[(n, a, b) => `${n[0][0]} on ${a}-vuotias ja ${n[1][0]} on ${b}-vuotias. Kuinka monta vuotta vanhempi ${n[0][0]} on?`, 7, 14, 'vuotta', 'v'], [(n, a, b) => `${n[2][2]} on ${b} tarraa. Hän haluaa ${a} tarraa. Montako tarraa vielä puuttuu?`, 11, 18, 'tarraa', 't'], [(n, a, b) => `Kirjassa on ${a} sivua. ${n[3][0]} on lukenut ${b} sivua. Montako sivua on jäljellä?`, 12, 20, 'sivua', 's'], [(n, a, b) => `Bussissa on ${a} paikkaa. Matkustajia on ${b}. Montako paikkaa on vapaana?`, 13, 20, 'paikkaa', 'b'], [(n, a, b) => `Matka on ${a} askelta. ${n[2][0]} on ottanut ${b} askelta. Montako askelta on vielä?`, 12, 19, 'askelta', 'a']], 3, 'tarina');
    const NN = many(3, (i) => { const a = ri(TL[i][1], TL[i][2]), b = a - ri(2, 6); return b >= 5 && !not(a, b) ? [a, b] : null; }, (x) => ['d' + (x[0] - x[1]), 'a' + x[0]]);
    return { html: [
      part('Kumpi on kätevämpi tapa? Ympyröi ja laske.', () => Q.map(([[a, b], w], i) => card(`${lab(i)}${eq(`${a} − ${b} = [${a - b}]`)}<span style="flex:1"></span>${choice(['laske eteenpäin', 'ota pois'], w, { fact: { t: 'updown', a, b } })}`, { h: 58 }))),
      part('Laske erotus ja kirjoita vastaus.', () => TL.map((t, i) => { const [a, b] = NN[i], l = lab(i); note(`${a} − ${b} = ${a - b}, ${a - b} ${t[3]}`); return card(`${l}<div style="display:flex;flex-direction:column;gap:8px;flex:1">${text(t[0](nm, a, b), { w: 580 })}<div style="display:flex;align-items:center;gap:12px">${eq(`[${a}] − [${b}] = [${a - b}]`, { nokey: 1 })}<span style="flex:1"></span><span style="font-weight:700;font-size:18px">Vastaus:</span>${box(String(a - b), { fact: { t: 'const', n: a - b } })}<span style="font-weight:700;font-size:18px;width:74px">${t[3]}</span></div></div>`, { h: 104 }); })),
    ], key: 'Kätevämpi tapa on ehdotus: jos lapsi perustelee toisen tavan hyvin, sekin kelpaa.' };
  },
};
module.exports = { PAGES, SOL, RID, place, FURN, TOY, REL, frames, strat };
