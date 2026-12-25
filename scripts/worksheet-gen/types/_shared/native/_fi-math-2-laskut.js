/**
 * _fi-math-2-laskut.js: laskutoimitukset (batch fi-math-2, 2026-12-24).
 *   2. luokka: nimet2 G2-973 · taulut G2-145 (new) · valitse G2-146 (new)
 *   3. luokka: vaiheet G3-291 · tarkista G3-292 · nimet3 G3-297 · osissa G3-636 · kerto G3-989 · jarjestys G3-853 · nelja G3-008
 */
'use strict';
const K = require('./_fi-math-2-kit.js'), G = require('./_fi-math-2-art.js');
const { TARINAT, KAKSI } = require('../../../data/math/fi-math-2-tarinat.js');
const { T, W, part, lab, card, cols, col, row, text, read, mid, box, eq, choice, lines, vast, grid, svg, tx, shows, pic, taulu, pysty, nimi, ri, pick, shuffle, many, deal, kopio, spot, joo, seat, nf, note, page, tie, esc } = K;

/* ------------------------------------------------------------------ G2-973, G3-297: the names */
const SANAT = { '+': 'summa', '−': 'erotus', '·': 'tulo', ':': 'osamäärä' };
const OSAT = { '+': ['yhteenlaskettava', 'yhteenlaskettava', 'summa'], '−': ['vähennettävä', 'vähentäjä', 'erotus'], '·': ['kertoja', 'kerrottava', 'tulo'], ':': ['jaettava', 'jakaja', 'osamäärä'] };
const LASKE = { '+': (a, b) => a + b, '−': (a, b) => a - b, '·': (a, b) => a * b, ':': (a, b) => a / b };
function lasku(op, lk) {
  const h = lk === 3;
  return many(1, () => {
    if (op === '+') { const a = h ? ri(24, 68) : ri(5, 14), b = h ? ri(13, 29) : ri(3, 9); return a === b ? null : [a, op, b, a + b]; }
    if (op === '−') { const a = h ? ri(45, 96) : ri(11, 19), b = h ? ri(12, 38) : ri(3, 8); return a - b === b || a - b < 2 ? null : [a, op, b, a - b]; }
    const a = h ? ri(3, 9) : ri(2, 5), b = h ? ri(3, 9) : pick([2, 3, 4, 5, 10]); if (a === b || a * b < 6) return null; return op === '·' ? [a, op, b, a * b] : [a * b, op, a, b];
  })[0];
}
/** n calculations, all their numbers of one kind different */
const laskut = (ops, lk) => many(ops.length, (i) => lasku(ops[i], lk), ([a, o, b, s]) => [`${a}${o}${b}`, 's' + s + o]);
function nimiSivu(mode, title, lk, own) {
  const OPS = lk === 3 ? ['+', '−', '·', ':'] : ['+', '−', '·'];
  const def = {
    mode, title, ...own,
    fn(level) {
      const six = shuffle(lk === 3 ? [...OPS, pick(['+', '−']), pick(['·', ':'])] : [...OPS, ...OPS]);
      if (level === 1) {
        const A = laskut(six, lk);
        const p1 = part('Mikä on laskun vastauksen nimi? Ympyröi.', () => col(A.map(([a, o, b, s], i) => { const L = lab(i), w = shuffle(OPS.filter((x) => x !== o)).slice(0, 2).map((x) => SANAT[x]); page().printed.push(`${a} ${o} ${b} = ${s}`); return card([L, `<span data-m2-box style="font-size:21px;font-weight:700;width:190px;flex-shrink:0;white-space:nowrap">${a} ${o} ${b} = <b style="font-weight:900;color:${T.teal};font-size:24px">${s}</b></span>`, choice(seat(SANAT[o], w, spot(i, 3, 'nimi')), SANAT[o], { w: 108, fact: { nimi: o } })], { h: 50 }); }), 7));
        const Q = many(3, (i) => { const z = lasku(OPS[(i + page().v) % OPS.length], lk); return A.some((q) => q[3] === z[3] && q[1] === z[1]) ? null : z; }, ([a, , b, s]) => [s, a + 'x' + b]);
        const p2 = part('Etsi oikea lasku. Ympyröi.', () => col(Q.map(([a, o, b, s], i) => {
          const L = lab(i), w = many(2, (k) => { const op = OPS[(OPS.indexOf(o) + 1 + k) % OPS.length], z = lasku(op, lk); return z[3] === s || A.some((q) => q[3] === z[3]) ? null : z; }, (z) => z[1]);
          const f = (z) => `${z[0]} ${z[1]} ${z[2]}`; return card([L, text(`${SANAT[o]} on ${s}`, { w: 170 }), choice(seat(f([a, o, b]), w.map(f), spot(i, 3, 'lasku')), f([a, o, b]), { w: 108, fs: 19, why: `${f([a, o, b])} = ${s}` })], { h: 54 });
        }), 7));
        return { html: [p1, p2] };
      }
      if (level === 2) {
        const A = laskut(lk === 3 ? [':', '−', '·'] : ['+', '−', '·'], lk);
        const p1 = part('Kirjoita laskun luvut taulukkoon.', () => col(shuffle(A).map(([a, o, b, s], i) => { const L = lab(i), N = OSAT[o]; page().printed.push(`${a} ${o} ${b} = ${s}`); note(o === '+' ? `yhteenlaskettavat ${a} ja ${b}, ${N[2]} ${s}` : `${N[0]} ${a}, ${N[1]} ${b}, ${N[2]} ${s}`); const order = [[0, 1, 2], [2, 0, 1], [1, 2, 0]][(i + page().v) % 3].filter((k) => !(o === '+' && k === 1)); return card([L, `<span data-m2-box style="font-size:21px;font-weight:700;width:142px;flex-shrink:0;white-space:nowrap">${a} ${o} ${b} = ${s}</span>`, taulu([order.map((k) => (o === '+' && k === 0 ? 'yhteenlaskettavat' : N[k])), order.map((k) => (o === '+' && k === 0 ? row([box(null, { w: 60, h: 32 }), text('ja'), box(null, { w: 60, h: 32 })], 8, 'justify-content:center') : box(String([a, b, s][k]), { w: 60, h: 32, why: `${a} ${o} ${b} = ${s}` })))], { fs: 16, fact: { osat: order.map((k) => N[k]), lasku: [a, o, b, s] } })], { st: 'padding:8px 10px' }); }), 8));
        const Q = laskut(shuffle(lk === 3 ? ['+', '−', '·', ':', pick(['+', '−'])] : ['+', '−', '·', '·', '−']), lk), S = many(1, () => Q)[0];
        const p2 = part('Laske.', () => col(S.map(([a, o, b, s], i) => card([lab(i), text(`Lukujen ${a} ja ${b} ${SANAT[o]} on`, { w: 270 }), eq(`[${s}]`, { plain: 1, w: 64, key: `${a} ${o} ${b} = ${s}`, why: `${a} ${o} ${b} = ${s}` })], { h: 48 })), 6));
        return { html: [p1, p2] };
      }
      const A = laskut(lk === 3 ? [':', '·', '−', '+'] : ['·', '−', '+'], lk), GEN = { yhteenlaskettava: 'Yhteenlaskettavat ovat', kertoja: 'Kertoja on', kerrottava: 'kerrottava on', jaettava: 'Jaettava on', jakaja: 'jakaja on', 'vähennettävä': 'Vähennettävä on', 'vähentäjä': 'vähentäjä on' };
      const p1 = part('Kirjoita lasku ja laske vastaus.', () => col(A.map(([a, o, b, s], i) => card([lab(i), text(o === '+' ? `Yhteenlaskettavat ovat ${a} ja ${b}. Mikä on summa?` : `${GEN[OSAT[o][0]]} ${a} ja ${GEN[OSAT[o][1]]} ${b}. Mikä on ${SANAT[o]}?`, { w: 350 }), eq(`[${a}] [${o}] [${b}] = [${s}]`, { w: 50, fs: 20 })], { st: 'padding:8px 9px;gap:6px', h: 60 })), 7));
      const R = kopio(lk === 3 ? [[[2, 5], [5, 6]], [[4, 8], [2, 9]], [[3, 9], [6, 7]], [[4, 9], [3, 5]], [[8, 9], [4, 5]]] : [[[4, 6], [3, 5]], [[2, 6], [2, 5]], [[4, 5], [3, 8]], [[3, 4], [2, 3]], [[3, 6], [2, 10]]]);
      const p2 = part('Keksi kaksi lukua, jotka sopivat vihjeisiin.', () => cols(R.map(([a, b], i) => card(col([row([lab(i), text(`Summa on ${a + b}.`)]), text(`Tulo on ${a * b}.`), row([text('Luvut ovat'), box(String(a), { w: 46, why: `${a} · ${b} = ${a * b}` }), text('ja'), box(String(b), { w: 46, why: `${a} + ${b} = ${a + b}` })], 8), (note(`${a} ja ${b} (järjestys voi vaihdella)`), '')], 6))), 2));
      let eka = lk === 2;
      const t = many(1, () => { let a = ri(3, lk === 3 ? 9 : 5), b = lk === 3 ? kopio([6, 4, 8, 7, 9]) : pick([4, 5, 10]); if (eka) { eka = false; [a, b] = K.yksi([[3, 4], [3, 5], [4, 5], [3, 10], [4, 10]], 'tulo'); } return a === b || A.some((r) => r[0] * r[2] === a * b || r[0] === a * b) || R.some((r) => r[0] * r[1] === a * b) ? null : [a, b]; })[0], o3 = lk === 3 ? ':' : '·', q3 = lk === 3 ? `Kirjoita jakolasku, jonka osamäärä on ${t[1]}. Nimeä sen luvut.` : `Kirjoita kertolasku, jonka tulo on ${t[0] * t[1]}. Nimeä sen luvut.`;
      const p3 = part(q3, () => lines(3, '', o3 === ':' ? `esimerkiksi ${t[0] * t[1]} : ${t[0]} = ${t[1]}: jaettava ${t[0] * t[1]}, jakaja ${t[0]}, osamäärä ${t[1]}` : `esimerkiksi ${t[0]} · ${t[1]} = ${t[0] * t[1]}: kertoja ${t[0]}, kerrottava ${t[1]}, tulo ${t[0] * t[1]}`));
      return { html: [p1, p2, p3] };
    },
  };
  return def;
}
const nimet2 = nimiSivu('nimet2', 'Kertoja, kerrottava ja tulo: laskujen sanat', 2, {
  how: {
    1: 'Kirjoita taululle yksi yhteenlasku, vähennyslasku ja kertolasku ja nimeä vastaukset: summa, erotus, tulo. Pyyhi nimet pois ennen kuin lapsi aloittaa.',
    2: 'Sanokaa laskut ääneen nimien kanssa: kertoja, kerrottava, tulo. Yhteenlaskussa molemmat laskettavat luvut ovat yhteenlaskettavia, joten niiden järjestys taulukossa on vapaa.',
    3: 'Lapsi lukee lauseen kaksi kertaa ja alleviivaa laskusanan ennen kuin kirjoittaa laskun. Arvoituksessa voi kokeilla lukupareja: ensin tulo, sitten summa.',
  },
  know: 'Kertolaskussa ensimmäinen luku on kertoja: se kertoo, kuinka monta kertaa kerrottava otetaan. Lasku 2 · 9 tarkoittaa 9 + 9.',
});
const nimet3 = nimiSivu('nimet3', 'Summa, erotus, tulo ja osamäärä', 3, {
  how: {
    1: 'Kirjoita taululle yksi lasku jokaisesta laskutoimituksesta ja nimeä vastaukset. Pyyhi nimet pois ennen kuin lapsi aloittaa.',
    2: 'Lukekaa laskut ääneen nimien kanssa: jaettava, jakaja, osamäärä. Vähennyslaskussa ja jakolaskussa lukujen järjestyksellä on väliä.',
    3: 'Lapsi alleviivaa ensin laskun nimen, sitten hän kirjoittaa laskun. Arvoituksessa kannattaa etsiä ensin lukuparit, joiden tulo sopii.',
  },
  know: 'Yhteenlaskun vastaus on summa, vähennyslaskun erotus, kertolaskun tulo ja jakolaskun osamäärä. Jakolaskussa ensin sanotaan jaettava, sitten jakaja.',
});

/* ------------------------------------------------------------------ G2-145 */
const TAULUT = [1, 2, 3, 4, 5, 10];
const pisteet = (a, b, s = 17) => shows(svg(b * s + 6, a * s + 6, Array.from({ length: a * b }, (_, i) => `<circle cx="${3 + (i % b + 0.5) * s}" cy="${3 + (Math.floor(i / b) + 0.5) * s}" r="${s * 0.33}" fill="${T.coral}"/>`).join(''), { attr: ' data-lcs-prim="sk-art"' }), { pisteet: [a, b] });
const taulut = {
  mode: 'taulut', title: 'Kertotaulut 1–5 ja 10 sekaisin',
  how: {
    1: 'Lukekaa lukujonot yhdessä ääneen. Jos vastaus ei tule mieleen, lapsi laskee jonoa pitkin sormella: 4 · 5 on jonon neljäs luku.',
    2: 'Ensin lasketaan ne laskut, jotka osataan heti, sitten loput. Kysy, mikä tuttu lasku auttaa: kolme kertaa jokin luku on kaksi kertaa se luku ja vielä yksi kerta lisää.',
    3: 'Puuttuvan tekijän voi miettiä jakona tai kertotaulua luettelemalla. Vertailussa lasketaan ensin molemmat tulot.',
  },
  know: 'Ensimmäinen luku on kertoja: 2 · 7 = 7 + 7. Kun toinen luku on 0, tulo on aina 0. Kun kertoja on 1, tulo on sama kuin kerrottava.',
  fn(level) {
    const sarja = (n, bad) => many(n, () => { const b = pick(TAULUT), a = ri(1, 10); return bad(a, b) ? null : [a, b]; }, ([a, b]) => [[a, b].sort((x, y) => x - y).join('x')]);
    if (level === 1) {
      const jono = (k) => { const t = Array.from({ length: 10 }, (_, i) => (i + 1) * k); return row(t.map((n) => `<span data-m2-box style="box-sizing:border-box;width:46px;height:32px;border:2px solid ${T.grid};border-radius:8px;background:${T.cream};text-align:center;font-weight:800;font-size:18px;line-height:28px">${n}</span>`), 5); };
      const V = shuffle([...many(4, () => [ri(3, 9), 2], (x) => x[0]), ...many(4, () => [ri(3, 9), 5], (x) => x[0]), ...many(3, () => [ri(2, 9), 10], (x) => x[0]), [1, pick([6, 7, 8, 9])]]);
      const p1 = part('Lue lukujonot. Laske niiden avulla.', () => col([card(col([jono(2), jono(5)], 7), { st: 'justify-content:center' }), cols(V.map(([a, b], i) => card([lab(i), eq(`${a} · ${b} = [${a * b}]`, { w: 54 })], { h: 54 })), 3, 8)], 9));
      const P2 = many(3, (i) => { const a = ri(2, 4), b = i === 2 ? 10 : ri(3, 5); return a === b ? null : [a, b]; }, ([a, b]) => [a * b, 'b' + b]);
      const p2 = part('Kirjoita kuvasta kertolasku.', () => cols(shuffle(P2).map(([a, b], i) => card(col([row([lab(i), pisteet(a, b, b === 10 ? 14 : 19)], 5), eq(`[${a}] · [${b}] = [${a * b}]`, { w: 42, fs: 20 })], 9), { h: 146, st: 'justify-content:center;padding:8px 5px' })), 3));
      return { html: [p1, p2], know: 'Kuvassa rivien määrä on kertoja ja yhden rivin pisteiden määrä kerrottava. Jos lapsi lukee kuvan pystysuoraan, luvut ovat toisin päin ja tulo on sama: sekin on oikein.' };
    }
    if (level === 2) {
      const V = shuffle([[0, pick([3, 4])], [pick([2, 5]), 0], [1, pick([4, 5])], [pick([6, 7, 8]), 1], ...sarja(12, (a, b) => a < 2 || b < 2 || a === 10 || (b === 2 && a > 9))]);
      const p1 = part('Laske mahdollisimman monta ulkoa.', () => cols(V.map(([a, b], i) => card([lab(i), eq(`${a} · ${b} = [${a * b}]`, { w: 44, fs: 19, gap: 3 })], { h: 64, st: 'padding:6px 5px;gap:2px' })), 4, 7));
      const S = deal(TARINAT.filter((t) => t.op === '·'), 2, 't'), p2 = part('Laske ja kirjoita vastaus.', () => col(S.map((t, i) => { const x = many(1, () => { const z = t.g(ri, pick); return !z || V.some((q) => q[0] === z.a && q[1] === z.b) ? null : z; })[0], a = nimi(i * 3); return card(col([row([lab(i), text(nimeten(x.t, a, nimi(i * 3 + 1)), { w: 600 })]), row([eq(`[${x.a}] · [${x.b}] = [${x.a * x.b}]`, { w: 46 }), vast(x.a * x.b, x.u, `${x.a} · ${x.b} = ${x.a * x.b}`)], 30, 'padding-left:34px')], 7)); }), 8));
      return { html: [p1, p2] };
    }
    // one mistake per copy: one group too many, one too few, added instead of multiplied
    const z = kopio([[8, 3, 27], [8, 4, 36], [7, 4, 24], [4, 4, 8], [6, 3, 21]]), on = (a, b) => (a === z[0] && b === z[1]) || (a === z[1] && b === z[0]);
    const V = sarja(10, (a, b) => a < 2 || b < 2 || a === b || on(a, b));
    const p1 = part('Mikä luku puuttuu?', () => cols(V.map(([a, b], i) => card([lab(i), eq(i % 2 ? `[${a}] · ${b} = ${a * b}` : `${a} · [${b}] = ${a * b}`, { w: 50 })], { h: 48, st: 'padding:5px 12px' })), 2, 7));
    const Q = many(4, (i) => { const x = [ri(2, 9), pick([2, 3, 4, 5])], y = [ri(2, 9), pick([2, 3, 4, 5, 10])], p = x[0] * x[1], q = y[0] * y[1]; return x[1] === y[1] || on(...x) || on(...y) || Math.abs(p - q) > 6 || (i === 3 ? p !== q : p === q) ? null : [x, y]; }, ([x, y]) => [x.join(), y.join()]);
    const p2 = part('Kirjoita väliin <, > tai =.', () => cols(shuffle(Q).map(([x, y], i) => { const p = x[0] * x[1], q = y[0] * y[1]; return card([lab(i), eq(`${x[0]} · ${x[1]} [${p < q ? '<' : p > q ? '>' : '='}] ${y[0]} · ${y[1]}`)], { h: 50, st: 'padding:5px 12px' }); }), 2, 7));
    const a = nimi(0), bad = z[2], syy = bad === z[0] + z[1] ? `${bad} on ${z[0]} + ${z[1]}` : `${bad} on ${bad / z[1]} · ${z[1]}`;
    const p3 = part(`${a.n} laskee: ${z[0]} · ${z[1]} = ${bad}. Miten näytät, että vastaus on väärä?`, () => col([lines(2, '', z[0] > 5 ? `esimerkiksi: 5 · ${z[1]} = ${5 * z[1]} ja ${z[0] - 5} · ${z[1]} = ${(z[0] - 5) * z[1]}, siis ${z[0]} · ${z[1]} = ${z[0] * z[1]}; ${syy}` : `esimerkiksi: ${z[0]} · ${z[1]} = ${Array(z[0]).fill(z[1]).join(' + ')} = ${z[0] * z[1]}; ${syy}`), row([text('Oikea vastaus:'), eq(`[${z[0] * z[1]}]`, { plain: 1, w: 58, why: `${z[0]} · ${z[1]} = ${z[0] * z[1]}` })], 8)], 8));
    return { html: [p1, p2, p3] };
  },
};
function nimeten(t, a, b) { return t.replace(/\{N\}/g, a.n).replace(/\{G\}/g, a.g).replace(/\{L\}/g, a.l).replace(/\{E\}/g, a.e).replace(/\{M\}/g, b.n); }

/* ------------------------------------------------------------------ G2-146 */
const NIMI = { '+': 'yhteenlasku', '−': 'vähennyslasku', '·': 'kertolasku', ':': 'jakolasku' };
const valitse = {
  mode: 'valitse', title: 'Sanalliset tehtävät: plus, miinus, kerto vai jako?',
  how: {
    1: 'Lue tarina ääneen. Lapsi kertoo tai piirtää, mitä siinä tapahtuu, ja valitsee vasta sitten merkin. Kysy: Onko tarinassa monta yhtä suurta ryhmää vai kaksi eri määrää?',
    2: 'Lapsi alleviivaa kysymyksen ja kertoo tarinan omin sanoin. Yksi sana ei riitä vihjeeksi: sana ”yhteensä” voi olla sekä yhteenlaskussa että kertolaskussa.',
    3: 'Kahden vaiheen tehtävässä lapsi miettii ensin, mitä pitää tietää ennen kuin kysymykseen voi vastata. Oma tarina luetaan parille, joka laskee sen.',
  },
  know: 'Kertolaskun voi kirjoittaa myös yhteenlaskuna, sekin on oikein. Kertolaskussa on monta yhtä suurta ryhmää, jakolaskussa määrä jaetaan tasan.',
  fn(level) {
    const get = (ops, salt) => { const used = {}; return ops.map((op, i) => { const L = TARINAT.filter((t) => t.op === op); used[op] = used[op] || deal(L, 2, salt + op); const t = used[op].shift(), x = many(1, () => t.g(ri, pick))[0], a = nimi(i * 2); return { ...x, op, s: LASKE[op](x.a, x.b), t: nimeten(x.t, a, nimi(i * 2 + 1)) }; }); };
    const kortti = (x, i, opts, o = {}) => { const L = lab(i), sig = choice(opts, x.op, { fs: 22, w: 42, gap: 7, key: NIMI[x.op], fact: { tarina: [x.a, x.op, x.b] } }); return card([col([row([L, text(x.t, { w: x.p && o.pics ? 520 : 600 })], 8, 'align-items:flex-start'), row([sig, o.boxes ? eq(`[${x.a}] [${x.op}] [${x.b}] = [${x.s}]`, { w: 46, fs: 20, nokey: 1 }) : eq(`${x.a} ○ ${x.b} = [${x.s}]`.replace('○', `[${x.op}]`), { w: 52, nokey: 1 }), (note(`${x.a} ${x.op} ${x.b} = ${x.s} (${x.u})`), text(x.u))], 16, 'padding-left:32px')], o.pics ? 14 : 7), o.pics && x.p ? pic(x.p, 88) : ''], { h: o.pics ? 142 : 0, st: 'padding:8px 10px;justify-content:space-between' }); };
    if (level === 1) {
      const k = page().v % 2, S = get(shuffle(k ? ['+', '·', '·', '+'] : ['·', '+', '+', '·']), 'helppo');
      return { html: [part('Lue tarina. Ympyröi oikea merkki, kirjoita se laskuun ja laske.', () => col(S.map((x, i) => kortti(x, i, ['+', '·'], { pics: 1 })), 9))] };
    }
    if (level === 2) return { html: [part('Lue tarina. Ympyröi oikea merkki. Kirjoita lasku ja laske.', () => col(get(shuffle(['+', '−', '·', ':', pick(['·', ':', '−'])]), 'perus').map((x, i) => kortti(x, i, ['+', '−', '·', ':'], { boxes: 1 })), 8))] };
    const S = get(shuffle(['·', ':', pick(['+', '−'])]), 'vaativa'), d = deal(KAKSI, 1, 'kaksi')[0], z = many(1, () => d.g(ri))[0];
    const p1 = part('Lue tarina. Kirjoita lasku ja vastaus.', () => col(S.map((x, i) => card(col([row([lab(i), text(x.t, { w: 600 })], 8, 'align-items:flex-start'), row([eq(`[${x.a}] [${x.op}] [${x.b}] = [${x.s}]`, { w: 46, fs: 20 }), vast(x.s, x.u, `${x.a} ${x.op} ${x.b} = ${x.s}`)], 24, 'padding-left:32px')], 6), { st: 'padding:7px 10px' })), 7));
    const p2 = part('Tässä tarvitset kaksi laskua.', () => card(col([text(nimeten(z.t, nimi(7), nimi(8)), { w: 640 }), row([...z.s.map((s) => eq(s, { w: 44, fs: 20 }))], 34), vast(z.k, z.u, z.s[1].replace(/[[\]]/g, ''))], 6), { st: 'padding:7px 12px' }));
    const [a, b] = [0, 1, 2, 3, 4].map((i) => [[5, 10], [3, 5], [4, 10], [2, 10], [4, 5]][(page().v - 1 + i) % 5]).find((q) => !S.some((x) => x.a === q[0] && x.b === q[1]));
    const p3 = part(`Keksi oma tarina laskuun ${a} · ${b}. Anna se parille laskettavaksi.`, () => lines(3, '', `esimerkiksi: Pihalla on ${a} penkkiä. Joka penkillä istuu ${b} lasta. Kuinka monta lasta istuu? Tarinassa on ${a} yhtä suurta ryhmää, vastaus on ${a * b}`));
    return { html: [p1, p2, p3] };
  },
};

/* ------------------------------------------------------------------ G3-291 */
const D3 = (n) => String(n).padStart(3, '0').split('').map(Number);
/** a + b with one carry from the ones (k = 1) or from the tens (k = 2) or both (3) */
const summa = (k, lo = 120, hi = 580) => { const a = ri(lo, hi), b = ri(115, 390), x = D3(a), y = D3(b), c1 = x[2] + y[2] > 9 ? 1 : 0, c2 = x[1] + y[1] + c1 > 9 ? 1 : 0; if ((c1 ? 1 : 0) + (c2 ? 2 : 0) !== k || a + b > 980 || !x[1] || !y[1] || !x[2] || !y[2] || a === b || (x[2] + y[2]) % 10 === 0) return null; return [a, b, a + b]; };
const vaiheet = {
  mode: 'vaiheet', title: 'Yhteenlasku allekkain: selitä vaiheet ja etsi virhe',
  how: {
    1: 'Laskekaa yksi lasku yhdessä taululla ja sanokaa jokainen vaihe ääneen. Aloitetaan ykkösistä. Muistinumero kirjoitetaan seuraavan sarakkeen yläpuolelle.',
    2: 'Lapsi laskee jokaisen laskun itse vihkoon tai peittää vastauksen ja laskee uudelleen. Virheen nimi etsitään vasta sen jälkeen.',
    3: 'Selitystä voi harjoitella ensin suullisesti parin kanssa. Käyttäkää sanoja ykköset, kymmenet, sadat ja muistinumero.',
  },
  know: 'Kymmenen ykköstä vaihdetaan yhteen kymmeneen, siksi muistiin tulee 1. Muistinumero lisätään mukaan, kun seuraava sarake lasketaan.',
  fn(level) {
    const E = {
      muisti: { t: 'muistinumero unohtui', f: ([a, b, s]) => s - (D3(a)[2] + D3(b)[2] > 9 ? 10 : 100) },
      paikka: { t: 'numerot ovat väärissä sarakkeissa' },
      ykkoset: { t: 'ykköset on laskettu väärin', f: ([, , s]) => (s % 10 < 9 ? s + 1 : s - 1) },
    };
    if (level === 1) {
      const A = many(2, () => summa(1), ([a, b]) => [a % 10 + '+' + b % 10, a]);
      const p1 = part('Täydennä vaiheet. Kirjoita sitten vastaus laskuun.', () => cols(A.map(([a, b, s], i) => { const x = D3(a), y = D3(b), L = lab(i); return card(col([row([L, pysty(a, '+', b, s, { mem: 1, h: 34 })], 16), col([row([text('Ykköset:', { w: 100 }), eq(`${x[2]} + ${y[2]} = [${x[2] + y[2]}]`, { w: 46, h: 32, fs: 19 })], 4), text('Muistiin tulee 1.'), row([text('Kymmenet:', { w: 100 }), eq(`1 + ${x[1]} + ${y[1]} = [${1 + x[1] + y[1]}]`, { w: 46, h: 32, fs: 19 })], 4), row([text('Sadat:', { w: 100 }), eq(`${x[0]} + ${y[0]} = [${x[0] + y[0]}]`, { w: 46, h: 32, fs: 19 })], 4)], 6)], 12), { st: 'padding:11px 10px' }); }), 2));
      const B = many(6, (i) => summa([1, 0, 2][i % 3]), ([a, b, s]) => [a, s]);
      const p2 = part('Laske allekkain. Kirjoita muistinumero, jos tarvitset sitä.', () => cols(shuffle(B).map(([a, b, s], i) => card([lab(i), pysty(a, '+', b, s, { mem: 1 })], { st: 'padding:8px 8px;justify-content:center;gap:4px' })), 3));
      return { html: [p1, p2] };
    }
    if (level === 2) {
      const V = many(3, (i) => summa([1, 2, 1][i]), ([a, b, s]) => [a, s]), ok = V.map((_, i) => joo(i, 3, 'ok'));
      const p1 = part('Onko lasku oikein? Ympyröi. Korjaa väärä vastaus.', () => cols(V.map((x, i) => { const [a, b, s] = x, L = lab(i), sh = ok[i] ? s : E.muisti.f(x); return card(col([row([L, pysty(a, '+', b, s, { shown: String(sh) })], 6), choice(['oikein', 'väärin'], ok[i] ? 'oikein' : 'väärin', { w: 86, gap: 6, why: `${a} + ${b} ${sh === s ? '=' : '>'} ${sh}` }), ok[i] ? row([text('Oikein laskettuna:', { fs: 16 }), box(null, { w: 58, h: 32 })], 4) : row([text('Oikein laskettuna:', { fs: 16 }), eq(`[${s}]`, { plain: 1, w: 58, h: 32, why: `${a} + ${b} = ${s}` })], 4)], 9), { st: 'padding:9px 7px;justify-content:center' }); }), 3));
      const kinds = ['muisti', 'paikka', 'ykkoset'], K2 = many(2, (i) => kinds[(page().v + i + (i && page().v % 2 ? 1 : 0)) % 3], (x) => x);
      const p2 = part('Mikä meni väärin? Ympyröi.', () => col(K2.map((k, i) => {
        const L = lab(i); let d, x;
        if (k === 'paikka') { x = many(1, () => { const a = ri(210, 560), b = ri(21, 39), q = a + b * 10; return a % 10 === 0 || b % 10 === 0 || D3(a)[1] + (b % 10) > 9 || !D3(a)[1] ? null : [a, b, q]; })[0]; d = pysty(x[0], '+', x[1] + ' ', x[0] + x[1], { shown: String(x[2]) }); } else { x = many(1, () => { const q = summa(1); return q && !V.some((z) => z[0] === q[0]) ? q : null; })[0]; d = pysty(x[0], '+', x[1], x[2], { shown: String(E[k].f(x)) }); }
        return card([L, d, choice(seat(E[k].t, kinds.filter((z) => z !== k).map((z) => E[z].t), spot(i, 3, 'virhe')), E[k].t, { stack: true, fact: { virhe: k } }), col([text('Laske oikein:'), box(String(x[0] + x[1]), { w: 72, why: `${x[0]} + ${x[1]} = ${x[0] + x[1]}` }), (note(`${x[0]} + ${x[1]} = ${x[0] + x[1]}`), '')], 6)], { st: 'padding:9px 12px;gap:18px' });
      }), 9));
      return { html: [p1, p2] };
    }
    const H = many(3, (i) => summa([1, 2, 3][i]), ([a, b, s]) => [a, s]), holes = [{ a: [0], b: [1] }, { a: [1], b: [2] }, { b: [0], a: [2] }];
    const p1 = part('Mitkä numerot puuttuvat?', () => cols(H.map(([a, b, s], i) => card([lab(i), pysty(a, '+', b, s, { hole: holes[i] })], { st: 'padding:12px 8px;justify-content:center;gap:4px' })), 3));
    const a = nimi(0), x = many(1, () => { const q = summa(1); return q && !H.some((z) => z[0] === q[0]) ? q : null; })[0], k = page().v % 2 ? 'muisti' : 'ykkoset', bad = k === 'muisti' ? x[2] - 10 : +`${D3(x[0])[0] + D3(x[1])[0]}${D3(x[0])[1] + D3(x[1])[1]}${D3(x[0])[2] + D3(x[1])[2]}`;
    const p2 = part(`Selitä, mitä ${a.n} teki väärin.`, () => card([shows(pysty(x[0], '+', x[1], x[2], { shown: String(bad) }), { vaara: [x[0], x[1], bad] }), col([lines(3, '', k === 'muisti' ? 'muistinumero jäi lisäämättä kymmeniin' : `ykkösistä tuli ${D3(x[0])[2] + D3(x[1])[2]}, ja se kirjoitettiin kokonaan vastausriville; ykkösiin kuuluu vain ${x[2] % 10}, ja 1 siirtyy muistiin`, 430), row([text('Oikea vastaus:'), eq(`[${x[2]}]`, { plain: 1, w: 70, why: `${x[0]} + ${x[1]} = ${x[2]}` })], 8)], 8)], { st: 'padding:10px 14px;gap:24px' }));
    const y = many(1, () => { const q = summa(2); return q && !H.some((z) => z[0] === q[0]) ? q : null; })[0];
    const p3 = part('Laske. Kirjoita sitten ohje: mitä teet ensin, mitä sen jälkeen?', () => card([pysty(y[0], '+', y[1], y[2], { mem: 1 }), lines(4, '', 'ensin lasketaan ykköset, sitten kymmenet; niitä on yli yhdeksän, joten 1 siirtyy satojen muistiin; lopuksi lasketaan sadat ja muistinumero', 440)], { st: 'padding:10px 14px;gap:24px' }));
    return { html: [p1, p2, p3] };
  },
};

/* ------------------------------------------------------------------ G3-292 */
function palkkimalli(koko, a, w = 280) {
  const h = 72, W2 = w - 4, k = Math.round(W2 * Math.min(0.68, Math.max(0.32, a / koko)));
  return shows(svg(w, h, `<rect x="2" y="2" width="${W2}" height="32" rx="6" fill="${T.tealSoft}" stroke="${T.teal}" stroke-width="2"/>${tx(w / 2, 25, koko, 20)}<rect x="2" y="38" width="${k}" height="32" rx="6" fill="${T.coralSoft}" stroke="${T.teal}" stroke-width="2"/>${tx(2 + k / 2, 61, a, 20)}<rect x="${k + 5}" y="38" width="${W2 - k - 3}" height="32" rx="6" fill="#FFFFFF" stroke="${T.teal}" stroke-width="2"/>${tx(k + 5 + (W2 - k - 3) / 2, 61, '?', 20)}`), { koko, osa: a });
}
const erotus = (lo = 420, hi = 960) => { const a = ri(lo, hi), b = ri(130, 380), x = D3(a), y = D3(b); return x[2] >= y[2] || x[1] <= y[1] || !x[1] || !y[1] || !y[2] || a - b < 110 ? null : [a, b, a - b]; };
const tarkista = {
  mode: 'tarkista', title: 'Tarkista vastakkaisella laskutoimituksella',
  how: {
    1: 'Katsokaa ensimmäistä palkkimallia yhdessä: ylhäällä on koko määrä, alla ovat sen osat. Lapsi laskee puuttuvan osan ja tarkistaa laskemalla osat yhteen. Osat voi laskea yhteen kummassa järjestyksessä tahansa.',
    2: 'Peitä ensimmäisen laskun vastaus ja kysy: millä laskulla voimme tarkistaa sen? Lapsi laskee tarkistuksen ensin ja ympyröi vasta sitten.',
    3: 'Lapsi kertoo ensin, mitä puuttuu: koko määrä vai osa. Sen jälkeen hän valitsee laskun. Selitys sanotaan ääneen parille ennen kuin se kirjoitetaan.',
  },
  know: 'Yhteenlasku ja vähennyslasku ovat vastakkaisia, samoin kertolasku ja jakolasku. Siksi toisella voi tarkistaa toisen.',
  fn(level) {
    if (level === 1) {
      const B = many(4, () => { const a = ri(12, 48) * 10, b = ri(12, 48) * 10; return a === b || a % 100 === 0 || b % 100 === 0 || (a % 100) + (b % 100) > 90 || a + b > 990 ? null : [a, b]; }, ([a, b]) => ['n' + a, 'n' + b, 'n' + (a + b)]);
      const p1 = part('Mikä luku puuttuu? Vähennä ja tarkista yhteenlaskulla.', () => cols(B.map(([a, b], i) => card(col([row([lab(i), palkkimalli(a + b, a, 262)], 4), row([text('Laske:', { w: 76 }), eq(`${a + b} − ${a} = [${b}]`, { fs: 19, w: 56, h: 34 })], 4), row([text('Tarkista:', { w: 76 }), eq(`[${b}] + ${a} = [${a + b}]`, { fs: 19, w: 56, h: 34 })], 4)], 9), { st: 'justify-content:center;padding:10px 8px' })), 2));
      const S = many(2, (i) => { const a = ri(31, 68) * 10, b = ri(12, 28) * 10; return a % 100 === 0 || b % 100 === 0 || (a % 100) < (b % 100) || a - b <= b || (a % 100) + (b % 100) > 90 || B.flat().includes(a) || a + 2 * b > 990 ? null : [a, b]; }, ([a, b]) => ['n' + a, 'n' + b]);
      const p2 = part('Millä laskulla tarkistat vastauksen? Ympyröi.', () => col(S.map(([a, b], i) => { const m = (page().v + i) % 2 === 0, L = lab(i), q = m ? `${a} − ${b} = ${a - b}` : `${a} + ${b} = ${a + b}`, right = m ? `${a - b} + ${b} = ${a}` : `${a + b} − ${b} = ${a}`, wrong = m ? [`${a} + ${b} = ${a + b}`, `${a - b} − ${b} = ${a - 2 * b}`] : [`${a} − ${b} = ${a - b}`, `${a + b} + ${b} = ${a + 2 * b}`]; return card(col([row([L, text(q, { fs: 21 })]), choice(seat(right, wrong, spot(i, 3, 'p2')), right, { fact: { tarkistaa: q }, w: 190 })], 7), { st: 'padding:9px 12px' }); }), 9));
      return { html: [p1, p2] };
    }
    if (level === 2) {
      const M = many(2, () => erotus(), ([a, b, s]) => [a, b, s]), A = many(2, () => summa(1), ([a, b, s]) => [a, b, s]), L4 = shuffle([[...M[0], '−'], [...M[1], '−'], [...A[0], '+'], [...A[1], '+']]);
      const p1 = part('Onko vastaus oikein? Tarkista ja ympyröi.', () => cols(L4.map(([a, b, s, op], i) => { const L = lab(i), ok = joo(i, 4, 'ok'), sh = ok ? s : op === '−' ? s + 10 : s - 10; return card(col([row([L, pysty(a, op, b, s, { shown: String(sh), w: 28 }), choice(['oikein', 'väärin'], ok ? 'oikein' : 'väärin', { stack: true, w: 90, why: `${a} ${op} ${b} ${ok ? '=' : op === '−' ? '<' : '>'} ${sh}` })], 12), row([text('Tarkista:'), eq(op === '−' ? `${sh} + ${b} = [${sh + b}]` : `${sh} − ${b} = [${sh - b}]`, { fs: 19, w: 60, h: 34 })], 6)], 9), { st: 'padding:9px 8px' }); }), 2));
      const Q = kopio([[[9, 4], [3, 5], [6, 8], [8, 3]], [[6, 7], [9, 6], [5, 6], [4, 7]], [[7, 3], [8, 5], [4, 3], [8, 9]], [[5, 4], [7, 7], [3, 8], [7, 9]], [[4, 8], [9, 5], [7, 8], [3, 6]]]);
      const p2 = part('Tarkista jakolasku kertolaskulla.', () => cols(Q.map(([a, b], i) => card([lab(i), eq(`${a * b} : ${a} = [${b}]`, { w: 42, fs: 20 }), eq(`[${b}] · ${a} = [${a * b}]`, { w: 46, fs: 20 })], { h: 60, st: 'padding:8px 7px;gap:18px' })), 2));
      return { html: [p1, p2] };
    }
    const F = many(4, () => { const a = ri(135, 480), b = ri(135, 480); return a % 10 === 0 || b % 10 === 0 || (a % 10) + (b % 10) < 11 || Math.abs(a - b) < 20 || a + b > 980 ? null : [a, b, a + b]; }, ([a, b, s]) => ['n' + a, 'n' + b, 'n' + s]), kinds = shuffle(['a', 'b', 'c', ['a', 'b', 'c'][page().v % 3]]);
    const p1 = part('Mikä luku puuttuu? Kirjoita lasku, joka auttaa.', () => col(F.map(([a, b, s], i) => { const k = kinds[i], Q = k === 'a' ? `[${a}] + ${b} = ${s}` : k === 'b' ? `${s} − [${a}] = ${b}` : `[${s}] − ${a} = ${b}`, H = k === 'c' ? `[${b}] [+] [${a}] = [${s}]` : `[${s}] [−] [${b}] = [${a}]`; return card(row([lab(i), `<div style="width:225px">${eq(Q, { w: 60 })}</div>`, text('Lasken:'), eq(H, { fs: 20, w: 56 })], 10), { h: 52, st: 'padding:6px 12px' }); }), 7));
    const n = nimi(1), [t, off, esine] = kopio([[[72, 9, 8], -1, 'korttia'], [[24, 6, 4], -1, 'mansikkaa'], [[56, 7, 8], 1, 'tarraa'], [[32, 8, 4], 1, 'keksiä'], [[63, 9, 7], -1, 'helmeä']]);
    const p2 = part('Lue ja tarkista.', () => card(col([text(`${n.n} jakaa ${t[0]} ${esine} tasan ${t[1]} lapselle. Hän laskee: ${t[0]} : ${t[1]} = ${t[2] + off}.`, { w: 640 }), row([text('Tarkista:'), eq(`${t[2] + off} · ${t[1]} = [${(t[2] + off) * t[1]}]`, { w: 54 })], 10), row([text('Oikea vastaus: yksi lapsi saa'), eq(`[${t[2]}]`, { plain: 1, w: 50, why: `${t[0]} : ${t[1]} = ${t[2]}` }), text(`${esine}.`)], 7)], 7)));
    const z = many(1, () => { const q = erotus(); return q && !F.flat().includes(q[0]) ? q : null; })[0];
    const p3 = part(`Miksi yhteenlasku kelpaa laskun ${z[0]} − ${z[1]} tarkistamiseen? Selitä.`, () => lines(4, '', `esimerkiksi: ${z[0]} on koko määrä ja ${z[1]} on sen osa. Kun osat ${z[2]} ja ${z[1]} lasketaan yhteen, saadaan taas ${z[0]}`));
    return { html: [p1, p2, p3] };
  },
};

/* ------------------------------------------------------------------ G3-636 */
const osissa = {
  mode: 'osissa', title: 'Kertolasku osissa: 4 · 37',
  how: {
    1: 'Rakentakaa ensimmäinen lasku kymmensauvoilla ja ykköskuutioilla. Lapsi laskee ensin kaikki sauvat, sitten kaikki kuutiot ja lopuksi osat yhteen.',
    2: 'Lapsi sanoo ensin, mistä osista kerrottava koostuu. Osatulot kirjoitetaan näkyviin, niin ne eivät unohdu päässä laskiessa.',
    3: 'Verratkaa tapoja: joskus on helpompi kertoa seuraava täysi kymmenen ja vähentää ylimääräinen. Kumpikin tapa on oikein.',
  },
  know: 'Luvun voi jakaa osiin, kertoa osat erikseen ja laskea tulot yhteen. Samaa tarvitaan myöhemmin, kun kertolasku lasketaan allekkain.',
  fn(level) {
    if (level === 1) {
      const A = kopio([[[2, 14], [3, 12], [4, 26], [3, 25]], [[2, 23], [4, 12], [3, 17], [4, 19]], [[2, 24], [3, 14], [4, 16], [3, 27]], [[2, 13], [3, 22], [4, 17], [2, 26]], [[2, 21], [4, 22], [3, 24], [4, 15]]]);
      const p1 = part('Laske ensin sauvat, sitten kuutiot. Laske osat yhteen.', () => cols(A.map(([k, n], i) => { const t = n - n % 10, y = n % 10, L = lab(i); page().printed.push(`${k} · ${n}`); return card(col([row([L, text(`${k} · ${n}`, { fs: 22, w: 72 }), shows(`<div style="display:flex;flex-direction:column;gap:3px">${Array.from({ length: k }, () => `<div style="display:flex;gap:7px;align-items:center">${vaaka(t / 10, y)}</div>`).join('')}</div>`, { sauvat: [k, t / 10, y] })], 8), eq(`${k} · ${t} = [${k * t}]`, { w: 52, fs: 19, h: 34 }), eq(`${k} · ${y} = [${k * y}]`, { w: 52, fs: 19, h: 34 }), eq(`${k} · ${n} = [${k * n}]`, { w: 52, fs: 20, h: 34 })], 7), { st: 'padding:10px 9px' }); }), 2));
      const B = many(6, () => { const k = ri(2, 5), n = ri(1, 3) * 10 + ri(1, 9); return n % 10 === k || A.some((x) => x[1] === n) || k * n > 99 ? null : [k, n]; }, ([k, n]) => [n, k * n]);
      const p2 = part('Laske osissa.', () => cols(B.map(([k, n], i) => card([lab(i), eq(`${k} · ${n} = [${k * (n - n % 10)}] + [${k * (n % 10)}] = [${k * n}]`, { w: 46, fs: 19, gap: 4 })], { h: 56, st: 'padding:7px 7px;gap:3px' })), 2));
      return { html: [p1, p2] };
    }
    if (level === 2) {
      const A = many(5, () => { const k = ri(3, 8), n = ri(2, 6) * 10 + ri(3, 9); return n % 10 === k || k * n > 400 || n === 37 ? null : [k, n]; }, ([k, n]) => [n, k * n]);
      const p1 = part('Jaa kerrottava kymmeniin ja ykkösiin. Kerro osat.', () => col(A.map(([k, n], i) => { const t = n - n % 10, y = n % 10; return card([lab(i), eq(`${k} · ${n} = ${k} · [${t}] + ${k} · [${y}] = [${k * t}] + [${k * y}] = [${k * n}]`, { w: 50, fs: 19, gap: 4 })], { h: 58, st: 'padding:8px 10px;gap:5px' }); }), 8));
      const S = [(k, n) => [`Teatterissa on ${k} riviä. Joka rivillä on ${n} paikkaa. Kuinka monta paikkaa teatterissa on?`, 'paikkaa'], (k, n) => [`Yhdessä pussissa on ${n} helmeä. {N} ostaa ${k} pussia. Kuinka monta helmeä hän saa?`, 'helmeä'], (k, n) => [`Kirjastoauto käy koululla ${k} kertaa. Joka kerta lapset lainaavat ${n} kirjaa. Kuinka monta kirjaa lapset lainaavat?`, 'kirjaa'], (k, n) => [`{N} juoksee ${k} kierrosta. Yksi kierros kestää ${n} sekuntia. Kuinka monta sekuntia {N} juoksee?`, 'sekuntia'], (k, n) => [`Junassa on ${k} vaunua. Joka vaunussa on ${n} matkustajaa. Kuinka monta matkustajaa junassa on?`, 'matkustajaa'], (k, n) => [`{N} lukee ${k} iltana. Joka ilta hän lukee ${n} minuuttia. Kuinka monta minuuttia {N} lukee?`, 'minuuttia'], (k, n) => [`Tarravihkossa on ${k} sivua. Joka sivulla on ${n} tarraa. Kuinka monta tarraa vihkossa on?`, 'tarraa'], (k, n) => [`Yksi lauta on ${n} cm pitkä. {N} laittaa ${k} lautaa peräkkäin. Kuinka pitkä rivistä tulee?`, 'cm'], (k, n) => [`Kaupassa on ${k} laatikkoa appelsiineja. Yhdessä laatikossa on ${n} appelsiinia. Kuinka monta appelsiinia laatikoissa on?`, 'appelsiinia'], (k, n) => [`Huvipuistoon ostetaan ${k} lippua. Yksi lippu maksaa ${n} €. Kuinka paljon liput maksavat?`, '€']];
      const Z = many(2, () => { const k = ri(3, 6), n = ri(2, 5) * 10 + ri(2, 8); return A.some((x) => x[1] === n || x[0] * x[1] === k * n) ? null : [k, n]; }, ([k, n]) => [k, n]), D = deal(S, 2, 's');
      const p2 = part('Laske ja kirjoita vastaus.', () => col(Z.map(([k, n], i) => { const [t, u] = D[i](k, n); return card(col([row([lab(i), text(t.replace(/\{N\}/g, nimi(i).n), { w: 600 })]), row([eq(`[${k}] · [${n}] = [${k * n}]`, { w: 54 }), vast(k * n, u, `${k} · ${n} = ${k * n}`)], 26, 'padding-left:34px')], 7)); }), 8));
      return { html: [p1, p2] };
    }
    const x = kopio([[5, 47], [5, 64], [3, 36], [6, 28], [4, 35]]), z = kopio([[5, 31, 38], [4, 29, 24], [6, 21, 17], [5, 19, 25], [4, 41, 42]]);
    const A = many(3, () => { const k = ri(3, 7), n = ri(2, 6) * 10 + 9 - ri(0, 1); return n === x[1] || n === z[1] || k * n === x[0] * x[1] ? null : [k, n]; }, ([k, n]) => [n, 'k' + k]);
    const p1 = part('Kerro seuraava täysi kymmenen. Vähennä sitten ylimääräinen.', () => col(A.map(([k, n], i) => { const t = n + 10 - n % 10, y = t - n; return card([lab(i), eq(`${k} · ${n} = ${k} · ${t} − ${k} · [${y}] = [${k * t}] − [${k * y}] = [${k * n}]`, { w: 50, fs: 19, gap: 4 })], { h: 58, st: 'padding:8px 10px;gap:5px' }); }), 8));
    const a = nimi(0), [k, n] = x, t = n - n % 10, y = n % 10;
    const p2 = part(`${a.n} laskee: ${k} · ${n} = ${k * t} + ${y} = ${k * t + y}. Mitä unohtui?`, () => col([lines(2, '', `myös ykköset pitää kertoa: ${k} · ${y} = ${k * y}`), row([text('Oikea vastaus:'), eq(`${k} · ${n} = [${k * n}]`, { w: 66 })], 10)], 8));
    const zp = z[0] * z[1] - z[2], zt = K.yksi([[`Koulu tilaa ${z[0]} laatikkoa popcornia. Yhdessä laatikossa on ${z[1]} pussia. Myyjäisissä myydään ${zp} pussia. Kuinka monta pussia jää?`, 'pussia'], [`Juhlasaliin tuodaan ${z[0]} riviä tuoleja. Yhdessä rivissä on ${z[1]} tuolia. Vieraita tulee ${zp}, ja jokainen istuu. Kuinka monta tuolia jää tyhjäksi?`, 'tuolia'], [`Tarravihkossa on ${z[0]} sivua. Yhdelle sivulle mahtuu ${z[1]} tarraa. ${nimi(3).n} on liimannut vihkoon ${zp} tarraa. Kuinka monta tarraa vihkoon mahtuu vielä?`, 'tarraa'], [`Kirjastoon tulee ${z[0]} laatikkoa kirjoja. Yhdessä laatikossa on ${z[1]} kirjaa. Heti samana päivänä lainataan ${zp} kirjaa. Kuinka monta kirjaa jää hyllyyn?`, 'kirjaa'], [`Puutarhassa on ${z[0]} laatikkoa taimia. Yhdessä laatikossa on ${z[1]} tainta. Lapset istuttavat ${zp} tainta. Kuinka monta tainta on vielä istuttamatta?`, 'tainta']], 'jaa');
    const p3 = part('Ratkaise. Kirjoita kaikki laskut.', () => card(col([text(zt[0], { w: 640 }), row([grid(20, 5), vast(z[2], zt[1], `${z[0]} · ${z[1]} − ${z[0] * z[1] - z[2]} = ${z[2]}`)], 16), (note(`${z[0]} · ${z[1]} = ${z[0] * z[1]}, ${z[0] * z[1]} − ${z[0] * z[1] - z[2]} = ${z[2]}`), '')], 8)));
    return { html: [p1, p2, p3] };
  },
};
/** t rods lying down and y cubes: one row */
function vaaka(t, y, u = 5.8) { const w = t * (10 * u + 4) + y * (u + 4) + 2; let b = ''; for (let i = 0; i < t; i++) { const X = 1 + i * (10 * u + 4); b += `<rect x="${X}" y="1" width="${10 * u}" height="${u + 2}" fill="#F6E2A8" stroke="#8E5F31" stroke-width="1.3"/>`; for (let k = 1; k < 10; k++) b += `<line x1="${X + k * u}" y1="1" x2="${X + k * u}" y2="${u + 3}" stroke="#8E5F31" stroke-width="0.8"/>`; } for (let i = 0; i < y; i++) b += `<rect x="${1 + t * (10 * u + 4) + i * (u + 4)}" y="1" width="${u + 1}" height="${u + 2}" fill="#F6E2A8" stroke="#8E5F31" stroke-width="1.3"/>`; return svg(w + 1, u + 4, b, { attr: ' data-lcs-prim="sk-art"' }); }

/* ------------------------------------------------------------------ G3-989 */
/** n · k below each other; carry 0 none, 1 from the ones only, 2 both */
const tuloL = (dig, c, bad = []) => { const k = ri(2, dig === 2 ? 8 : 5), n = dig === 2 ? ri(12, 89) : ri(112, 329), d = String(n).split('').map(Number), y = d[d.length - 1] * k, z = d[d.length - 2] * k + Math.floor(y / 10); if (d.includes(0) || d[d.length - 1] === k || n * k > 999 || bad.includes(n)) return null; const c1 = y > 9, c2 = d.length > 2 ? z > 9 : false; if (c === 0 && (c1 || c2 || (dig === 2 && z > 9))) return null; if (c === 1 && (!c1 || c2)) return null; if (c === 2 && !(c1 && c2)) return null; return [n, k, n * k]; };
const kerto = {
  mode: 'kerto', title: 'Kertolasku allekkain',
  how: {
    1: 'Näytä taululla, mihin luvut kirjoitetaan: kertoja tulee ykkösten alle ja kertomerkki sen vasemmalle puolelle. Aloitetaan ykkösistä. Muistinumero kirjoitetaan kymmenten yläpuolelle.',
    2: 'Lapsi sanoo vaiheet ääneen: ensin kerron ykköset, sitten kymmenet ja lisään muistinumeron, lopuksi sadat. Muistinumero lisätään vasta kertomisen jälkeen.',
    3: 'Lapsi laskee virheellisen laskun itse uudelleen ja vertaa. Puuttuvissa numeroissa aloitetaan ykkösistä ja mietitään kertotaulua.',
  },
  know: 'Allekkain kerrotaan samat osat kuin osissa kertoessa: ykköset, kymmenet ja sadat. Arvio etukäteen kertoo, onko vastaus järkevä.',
  fn(level) {
    if (level === 1) {
      const x = many(1, () => tuloL(2, 1))[0], [n, k, s] = x, y = n % 10, t = Math.floor(n / 10), m = Math.floor(y * k / 10);
      const p1 = part('Täydennä vaiheet. Kirjoita sitten vastaus laskuun.', () => card([pysty(n, '·', k, s, { mem: 1 }), col([row([text('1. Kerro ykköset:', { w: 220 }), eq(`${k} · ${y} = [${k * y}]`, { w: 50 })]), row([text('2. Kirjoita muistiin kymmenet:', { w: 270 }), eq(`[${m}]`, { plain: 1, w: 42, why: `(${k} · ${y} − ${k * y % 10}) : 10 = ${m}` })]), row([text('3. Kerro kymmenet ja lisää muistinumero:', { w: 350 })]), row([eq(`${k} · ${t} + [${m}] = [${k * t + m}]`, { w: 46 })], 0, 'padding-left:22px')], 8)], { st: 'padding:14px 18px;gap:34px' }));
      const A = many(3, () => tuloL(3, 0, [n]) || tuloL(2, 0, [n]), ([n, , s]) => [n, s]), B = many(3, () => tuloL(2, 1, [n]), ([n, k, s]) => [n, s, k + 'x' + n % 10]);
      const p2 = part('Laske allekkain. Muistinumeroa ei tarvita.', () => cols(A.map(([n, k, s], i) => card([lab(i), pysty(n, '·', k, s)], { st: 'padding:10px 8px;justify-content:center;gap:4px' })), 3));
      const p3 = part('Laske allekkain. Nyt tarvitset muistinumeron.', () => cols(B.map(([n, k, s], i) => card([lab(i), pysty(n, '·', k, s, { mem: 1 })], { st: 'padding:10px 8px;justify-content:center;gap:4px' })), 3));
      return { html: [p1, p2, p3] };
    }
    if (level === 2) {
      const A = shuffle([...many(3, () => tuloL(3, 1), ([n, , s]) => [n, s]), ...many(3, () => tuloL(3, 2), ([n, , s]) => [n, s])]);
      const p1 = part('Laske allekkain.', () => cols(A.map(([n, k, s], i) => card([lab(i), pysty(n, '·', k, s, { mem: 1 })], { st: 'padding:12px 8px;justify-content:center;gap:4px' })), 3));
      const S = [(k, n) => [`Yhdessä laatikossa on ${n} kynää. Koulu tilaa ${k} laatikkoa. Kuinka monta kynää koulu saa?`, 'kynää'], (k, n) => [`{N} pyöräilee ${k} päivänä ${n} minuuttia päivässä. Kuinka monta minuuttia hän pyöräilee?`, 'minuuttia'], (k, n) => [`Urheiluhallissa on ${k} katsomoa. Jokaisessa on ${n} paikkaa. Kuinka monta paikkaa hallissa on?`, 'paikkaa'], (k, n) => [`Kirjahyllyssä on ${k} hyllyä. Jokaisella hyllyllä on ${n} kirjaa. Kuinka monta kirjaa on yhteensä?`, 'kirjaa'], (k, n) => [`Bussiin mahtuu ${n} matkustajaa. Retkelle lähtee ${k} täyttä bussia. Kuinka monta matkustajaa lähtee retkelle?`, 'matkustajaa']];
      const Z = many(1, () => { const q = tuloL(2, 1); return q && q[1] > 2 && q[1] < 7 && q[0] > 22 && q[0] < 60 ? q : null; })[0], [t, u] = deal(S, 1, 's')[0](Z[1], Z[0]);
      const p2 = part('Laske allekkain ja kirjoita vastaus.', () => card([col([text(t.replace('{N}', nimi(0).n), { w: 420 }), vast(Z[2], u, `${Z[1]} · ${Z[0]} = ${Z[2]}`)], 9), shows(tyhjaPysty(3, '·'), { tyhja: 1 })], { st: 'padding:12px 16px;gap:30px' }));
      return { html: [p1, p2] };
    }
    const E = many(3, () => tuloL(2, 1), ([n, k, s]) => [n, s]);
    const err = (n, k) => { const y = (n % 10) * k, t = Math.floor(n / 10); return +`${t * k}${y % 10}`; };
    const p1 = part('Onko lasku oikein? Ympyröi. Korjaa väärä vastaus.', () => cols(E.map(([n, k, s], i) => { const L = lab(i), ok = joo(i, 3, 'ok'), sh = ok ? s : err(n, k); return card(col([row([L, pysty(n, '·', k, s, { shown: String(sh) })], 6), choice(['oikein', 'väärin'], ok ? 'oikein' : 'väärin', { w: 86, gap: 6, why: `${k} · ${n} ${ok ? '=' : '>'} ${sh}` }), row([text('Oikein laskettuna:', { fs: 16 }), ok ? box(null, { w: 58, h: 32 }) : eq(`[${s}]`, { plain: 1, w: 58, h: 32, why: `${k} · ${n} = ${s}` })], 4)], 9), { st: 'padding:9px 7px;justify-content:center' }); }), 3));
    const H = many(3, (i) => { const q = tuloL(2, 1, E.map((x) => x[0])); if (!q) return null; const [n, k, s] = q; if (i === 1) { const d = n % 10; if ([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter((x) => x !== d && (x * k) % 10 === s % 10).length) return null; } if (i === 2) { if (k === 2 || [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((x) => x !== k && String(x * n).length === String(s).length && String(x * n).replace(/.(?=.$)/, '') === String(s).replace(/.(?=.$)/, '')).length) return null; } return q; }, ([n, , s]) => [n, s]);
    const p2 = part('Mitkä numerot puuttuvat?', () => cols(H.map(([n, k, s], i) => card([lab(i), pysty(n, '·', k, s, { hole: [{ a: [1], s: [0] }, { a: [0], s: [String(s).length - 1] }, { b: [0], s: [1] }][i] })], { st: 'padding:10px 8px;justify-content:center;gap:4px' })), 3));
    const z = many(1, () => { const q = tuloL(3, 1); return q && q[1] < 5 ? q : null; })[0], r = Math.round(z[0] / 100) * 100;
    const p3 = part('Arvioi ensin satojen tarkkuudella. Laske sitten tarkasti.', () => card([shows(tyhjaPysty(3, '·'), { tyhja: 1 }), col([text(`${z[1]} · ${z[0]}`, { fs: 23 }), row([text('Arvio:', { w: 90 }), eq(`${z[1]} · [${r}] = [${z[1] * r}]`, { w: 62 })]), row([text('Tarkasti:', { w: 90 }), eq(`${z[1]} · ${z[0]} = [${z[2]}]`, { w: 66 })])], 9)], { st: 'padding:12px 16px;gap:34px' }));
    return { html: [p1, p2, p3] };
  },
};
/** an empty place to reckon below each other: squares for n digits, the line, the sign is the child's */
function tyhjaPysty(n) { const c = 34, w = (n + 1) * c; let b = ''; for (let r = 0; r < 4; r++) for (let i = 0; i <= n; i++) b += `<rect x="${1 + i * c}" y="${1 + r * c + (r === 3 ? 5 : 0)}" width="${c}" height="${c}" fill="none" stroke="#BFD3DA" stroke-width="1.2"/>`; b += `<line x1="1" y1="${3 * c + 3.5}" x2="${w + 1}" y2="${3 * c + 3.5}" stroke="${T.ink}" stroke-width="2.4"/>`; return svg(w + 2, 4 * c + 8, b, { attr: ' data-lcs-prim="sk-art"' }); }

/* ------------------------------------------------------------------ G3-853 */
const ORDER = {
  mul: () => { const a = ri(3, 40), b = ri(2, 9), c = ri(2, 9); return b === c || a === b * c ? null : [`${a} + ${b} · ${c}`, `${b} · ${c}`, a + b * c, `${a} + [${b * c}]`, `${a} + ${b}`]; },
  mul2: () => { const b = ri(3, 9), c = ri(2, 6), a = b * c + ri(6, 40); return b === c ? null : [`${a} − ${b} · ${c}`, `${b} · ${c}`, a - b * c, `${a} − [${b * c}]`, `${a} − ${b}`]; },
  div: () => { const c = ri(2, 6), k = ri(2, 8), b = c * k, a = ri(6, 40); return c === k || a === k ? null : [`${a} + ${b} : ${c}`, `${b} : ${c}`, a + k, `${a} + [${k}]`, `${a} + ${b}`]; },
  div2: () => { const c = ri(2, 6), k = ri(2, 8), b = c * k, a = k + ri(5, 30); return c === k || a <= b ? null : [`${a} − ${b} : ${c}`, `${b} : ${c}`, a - k, `${a} − [${k}]`, `${a} − ${b}`]; },
  lead: () => { const a = ri(2, 9), b = ri(2, 9), c = ri(3, 30); return a === b || c === a * b ? null : [`${a} · ${b} + ${c}`, `${a} · ${b}`, a * b + c, `[${a * b}] + ${c}`, `${b} + ${c}`]; },
};
const jarjestys = {
  mode: 'jarjestys', title: 'Laskujärjestys: ensin kerto- ja jakolasku',
  how: {
    1: 'Lapsi ympyröi tai alleviivaa ensin sen osan, joka lasketaan ensin, ja sanoo miksi. Sen jälkeen hän laskee loput.',
    2: 'Kysy joka laskussa: onko tässä kertolasku tai jakolasku? Vertailutehtävässä samat luvut antavat eri vastauksen, kun merkit vaihtavat paikkaa.',
    3: 'Sulkeet kertovat, että niiden sisällä oleva lasku lasketaan ensin. Lapsi voi kokeilla sulkeita kumpaankin paikkaan ja laskea molemmat.',
  },
  know: 'Sopimus on kaikkialla sama: ensin sulkeet, sitten kerto- ja jakolaskut, lopuksi yhteen- ja vähennyslaskut vasemmalta oikealle.',
  fn(level) {
    const get = (ks) => many(ks.length, (i) => ORDER[ks[i]](), (x) => [x[0], 'r' + x[2], x[1]]);
    if (level === 1) {
      const A = get(shuffle(['mul', 'lead', 'mul2', 'mul', 'mul2', 'lead'])), p1 = part('Ympyröi, mikä lasketaan ensin. Laske sitten.', () => cols(A.map(([q, first, s, mid1, w], i) => { const L = lab(i); return card(col([row([L, choice(first === q.slice(0, first.length) ? [first, w] : [w, first], first, { w: 92, fs: 19, gap: 6, nokey: 1, fact: { ensin: q } })], 6), eq(`${q} = ${mid1} = [${s}]`, { w: 48, fs: 20 })], 8, 'align-items:flex-start'), { h: 116, st: 'padding:10px 10px' }); }), 2));
      const S = [(a, b, c) => [`{N} ostaa lipun, joka maksaa ${a} €, ja ${b} mehua. Yksi mehu maksaa ${c} €.`, 'Paljonko ostokset maksavat?', '€'], (a, b, c) => [`Pihalla on ${a} lasta. Sinne tulee ${b} ryhmää, joissa jokaisessa on ${c} lasta.`, 'Kuinka monta lasta pihalla on sitten?', 'lasta'], (a, b, c) => [`{L} on ${a} irtotarraa ja ${b} arkkia, joissa jokaisessa on ${c} tarraa.`, 'Kuinka monta tarraa hänellä on?', 'tarraa'], (a, b, c) => [`{N} lukee maanantaina ${a} sivua ja sen jälkeen ${b} iltana ${c} sivua illassa.`, 'Kuinka monta sivua hän lukee?', 'sivua'], (a, b, c) => [`Kaupassa on ${a} purkkia maalia. Sinne tulee ${b} laatikkoa, joissa jokaisessa on ${c} purkkia.`, 'Kuinka monta purkkia kaupassa on sitten?', 'purkkia']];
      const [a, b, c] = many(1, () => { const a = ri(6, 12), b = ri(2, 5), c = ri(2, 4); return b === c || A.some((x) => x[2] === a + b * c) ? null : [a, b, c]; })[0], x = deal(S, 1, 's')[0](a, b, c), n = nimi(0);
      const p2 = part('Kirjoita yksi lasku ja vastaa.', () => card(col([text(`${x[0]} ${x[1]}`.replace('{N}', n.n).replace('{L}', n.l), { w: 640 }), row([eq(`[${a}] + [${b}] · [${c}] = [${a + b * c}]`, { w: 48 }), vast(a + b * c, x[2], `${a} + ${b} · ${c} = ${a + b * c}`)], 24)], 9), { h: 116 }));
      return { html: [p1, p2] };
    }
    if (level === 2) {
      const A = get(shuffle(['mul', 'div', 'lead', 'div2', 'mul2', 'div'])), p1 = part('Alleviivaa ensin laskettava osa. Laske.', () => cols(A.map(([q, , s], i) => card([lab(i), eq(`${q} = [${s}]`, { w: 56 })], { h: 66 })), 2));
      const B = many(3, () => { const a = ri(2, 6), b = ri(2, 6), c = ri(2, 9); return new Set([a, b, c]).size < 3 ? null : [a, b, c]; }, (x) => [x.join(), x[0] + x[1] * x[2]]);
      const p2 = part('Samat luvut, eri merkit. Laske molemmat.', () => cols(B.map(([a, b, c], i) => { const z = [`${a} + ${b} · ${c} = [${a + b * c}]`, `${a} · ${b} + ${c} = [${a * b + c}]`]; return card(col([row([lab(i), eq(z[0], { w: 48, fs: 19 })], 5), `<div style="padding-left:29px">${eq(z[1], { w: 48, fs: 19 })}</div>`], 8), { h: 96, st: 'padding:9px 8px' }); }), 3));
      const Q = many(2, () => { const a = ri(3, 9), b = ri(2, 6), c = ri(2, 6); return a + b === b * c || b === c || B.some((z) => z.join() === [a, b, c].join()) ? null : [a, b, c]; }, (x) => x[0]);
      const p3 = part('Onko lasku oikein? Ympyröi ja korjaa.', () => col(Q.map(([a, b, c], i) => { const L = lab(i), ok = joo(i, 2, 'ok'), s = a + b * c, bad = (a + b) * c; return card([L, text(`${a} + ${b} · ${c} = ${ok ? s : bad}`, { fs: 21, w: 150 }), choice(['oikein', 'väärin'], ok ? 'oikein' : 'väärin', { w: 80, why: `${a} + ${b} · ${c} ${ok ? '=' : '<'} ${ok ? s : bad}` }), text('Oikein laskettuna:', { w: 156 }), ok ? box(null, { w: 58 }) : box(String(s), { w: 58, why: `${a} + ${b} · ${c} = ${s}` }), ok ? '' : (note(String(s)), '')], { h: 56, st: 'gap:14px' }); }), 7));
      return { html: [p1, p2, p3] };
    }
    const A = many(6, (i) => { const a = ri(2, 9), b = ri(2, 9), c = ri(2, 6); if (new Set([a, b, c]).size < 3) return null; return [[`(${a} + ${b}) · ${c}`, (a + b) * c], a > b ? [`(${a + 10} − ${b}) · ${c}`, (a + 10 - b) * c] : null, (a + b) % c ? null : [`(${a} + ${b}) : ${c}`, (a + b) / c], [`${c} · (${a} + ${b})`, c * (a + b)], (a * c) % b || b === a || b === c ? null : [`${a * c} : ${b} + ${a}`, a * c / b + a], [`${a * b + 20 + c} − ${a} · ${b}`, 20 + c]][i]; }, (x) => [x[0], 'r' + x[1]]);
    const p1 = part('Laske. Sulkeet lasketaan ensin.', () => cols(shuffle(A).map(([q, s], i) => card([lab(i), eq(`${q} = [${s}]`, { w: 56 })], { h: 52 })), 2));
    const B = many(3, (i) => { const a = ri(2, 9), b = ri(2, 6), c = ri(2, 6), br = joo(i, 3, 'sul'); if (new Set([a, b, c]).size < 3) return null; return br ? [a, b, c, (a + b) * c, `(${a} + ${b}) · ${c}`, `${a} + ${b} · ${c}`] : [a, b, c, a + b * c, `${a} + ${b} · ${c}`, `(${a} + ${b}) · ${c}`]; }, (x) => [x[3], x[0]]);
    const p2 = part('Kumpi lasku antaa vastauksen? Ympyröi.', () => col(B.map(([, , , s, r, w], i) => card([lab(i), text(`Vastaus on ${s}.`, { w: 160 }), choice(spot(i, 2, 'sul') ? [w, r] : [r, w], r, { w: 150, fs: 20, why: `${r} = ${s}` })], { h: 50 })), 7));
    const n = nimi(0), [a, b, c] = many(1, () => { const a = ri(12, 28), b = ri(3, 6), c = ri(2, 4); return b === c || a - b * c < 3 ? null : [a, b, c]; })[0];
    const p3 = part(`${n.n} laskee: ${a} − ${b} · ${c} = ${(a - b) * c}. Mikä meni väärin?`, () => col([lines(3, '', `kertolasku lasketaan ensin: ${b} · ${c} = ${b * c}, vasta sitten vähennetään`), row([text('Oikea vastaus:'), eq(`${a} − ${b} · ${c} = [${a - b * c}]`, { w: 56 })], 10)], 8));
    return { html: [p1, p2, p3] };
  },
};

/* ------------------------------------------------------------------ G3-008 */
/** the same calculation in four ways: k groups of n */
const RYHMAT = [
  { id: 'munat', n: 6, s: (k, n, a) => `${a.l} on ${k} kennoa munia. Joka kennossa on ${n} munaa.`, q: 'Kuinka monta munaa on yhteensä?', u: 'munaa' },
  { s: (k, n) => `Pöydällä on ${k} lautasta. Joka lautasella on ${n} mansikkaa.`, q: 'Kuinka monta mansikkaa on yhteensä?', u: 'mansikkaa' },
  { s: (k, n, a) => `${a.n} lukee ${k} iltana. Joka ilta hän lukee ${n} sivua.`, q: 'Kuinka monta sivua hän lukee?', u: 'sivua' },
  { s: (k, n) => `Kilpailussa on ${k} joukkuetta. Joka joukkueessa on ${n} pelaajaa.`, q: 'Kuinka monta pelaajaa on yhteensä?', u: 'pelaajaa' },
  { s: (k, n, a) => `${a.n} täyttää ${k} pussia. Yhteen pussiin hän laittaa ${n} helmeä.`, q: 'Kuinka monta helmeä hän tarvitsee?', u: 'helmeä' },
  { s: (k, n) => `Kukkapenkissä on ${k} riviä. Joka rivissä on ${n} kukkaa.`, q: 'Kuinka monta kukkaa penkissä on?', u: 'kukkaa' },
  { s: (k, n) => `Hyllyssä on ${k} laatikkoa. Joka laatikossa on ${n} palloa.`, q: 'Kuinka monta palloa laatikoissa on?', u: 'palloa' },
  { s: (k, n) => `Retkellä on ${k} ryhmää. Joka ryhmässä on ${n} lasta.`, q: 'Kuinka monta lasta retkellä on?', u: 'lasta' },
  { s: (k, n, a) => `${a.n} tekee ${k} korttia. Joka korttiin hän liimaa ${n} tähteä.`, q: 'Kuinka monta tähteä hän liimaa?', u: 'tähteä' },
  { s: (k, n, a) => `${a.n} soittaa pianoa ${k} päivänä. Joka päivä hän soittaa ${n} kappaletta.`, q: 'Kuinka monta kappaletta hän soittaa?', u: 'kappaletta' },
];
const palkki4 = (k, n, w = 280) => { const u = (w - 4) / k; return shows(svg(w, 40, Array.from({ length: k }, (_, i) => `<rect x="${2 + i * u}" y="2" width="${u}" height="36" fill="${T.tealSoft}" stroke="${T.teal}" stroke-width="2"/>${tx(2 + (i + 0.5) * u, 27, n, 19)}`).join('')), { palkit: [k, n] }); };
const kasat = (k, n) => shows(`<div style="display:flex;flex-wrap:wrap;gap:7px;width:290px">${Array.from({ length: k }, () => { const per = n > 6 ? 4 : 3, rows = Math.ceil(n / per); return svg(per * 14 + 10, rows * 14 + 10, `<rect x="1" y="1" width="${per * 14 + 8}" height="${rows * 14 + 8}" rx="9" fill="#FFF7E2" stroke="${T.grid}" stroke-width="2"/>` + Array.from({ length: n }, (_, i) => `<rect x="${7 + (i % per) * 14}" y="${7 + Math.floor(i / per) * 14}" width="10" height="10" rx="2" fill="#3F78C8" stroke="#2C5A99" stroke-width="1"/>`).join(''), { attr: ' data-lcs-prim="sk-art"' }); }).join('')}</div>`, { kasat: [k, n] });
const TAVAT = ['Välineet', 'Kuva', 'Sanat', 'Lasku'];
const otsikko = (s) => `<div data-m2-box style="font-family:'Baloo 2',cursive;font-weight:700;font-size:19px;line-height:24px;color:${T.teal}">${s}</div>`;
/** a sentence with a box for every … */
const aukot = (s, keys, why) => { page().printed.push(s); note(keys.join(' ja ')); let i = 0; return `<div class="m2-t" data-m2-box style="width:304px;line-height:33px">${s.split('…').map((x) => esc(x)).reduce((a, x) => `${a}${box(String(keys[i++]), { w: 40, h: 29, why })}${x}`)}</div>`; };
const nelja = {
  mode: 'nelja', title: 'Kertolasku neljällä tavalla: välineet, kuva, sanat ja lasku',
  how: {
    1: 'Rakentakaa ensimmäinen lasku oikeilla palikoilla. Lapsi näyttää sormella saman ryhmien määrän jokaisessa ruudussa: palikoissa, palkeissa, tarinassa ja laskussa.',
    2: 'Lapsi aloittaa siitä ruudusta, joka tuntuu helpoimmalta. Välineiksi käyvät palikat, napit tai kävyt. Tarkistakaa lopuksi, että kaikissa ruuduissa on sama lasku.',
    3: 'Kysy, mistä lapsi tietää, että kuva ja tarina sopivat yhteen. Useampi kuin yksi piirros on oikein, kunhan ryhmien määrä ja koko näkyvät.',
  },
  know: 'Sama asia voidaan näyttää välineillä, kuvana, sanoina ja merkkeinä. Kun lapsi osaa siirtyä tavasta toiseen, hän ymmärtää laskun eikä vain muista vastausta.',
  fn(level) {
    if (level === 1) {
      const X = kopio([[[4, 3, 3], [3, 5, 2]], [[3, 8, 7], [5, 6, 6]], [[4, 6, 0], [5, 7, 5]], [[3, 4, 4], [4, 5, 9]], [[6, 4, 8], [4, 8, 1]]]), A = X.map((x) => x.slice(0, 2)), R = X.map((x) => RYHMAT[x[2]]);
      const p = A.map(([k, n], j) => part(j ? 'Tee samoin tästä laskusta.' : 'Kaikissa ruuduissa on sama lasku. Täydennä.', () => { const a = nimi(j); return `<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;width:${W}px">${[
        col([row([lab(0), otsikko(TAVAT[0])]), kasat(k, n), row([box(String(k), { w: 42, h: 32, why: `${k} · ${n} = ${k * n}` }), text('ryhmää, joka ryhmässä'), box(String(n), { w: 42, h: 32, why: `${k} · ${n} = ${k * n}` }), (note(`${k} ryhmää, ${n}`), '')], 6)], 6),
        col([row([lab(1), otsikko(TAVAT[1])]), palkki4(k, n), row([text('Yhteensä'), eq(`[${k * n}]`, { plain: 1, w: 54, h: 32, why: `${k} · ${n} = ${k * n}` })], 7)], 7),
        col([row([lab(2), otsikko(TAVAT[2])]), aukot(`${R[j].s('…', '…', a)} ${R[j].q}`, [k, n], `${k} · ${n} = ${k * n}`)], 6),
        col([row([lab(3), otsikko(TAVAT[3])]), eq(Array(k).fill(n).join(' + ') + ` = [${k * n}]`, { w: 50, h: 32, fs: 18, gap: 3 }), eq(`[${k}] · [${n}] = [${k * n}]`, { w: 48, h: 32 })], 8),
      ].map((x) => card(x, { st: 'padding:7px 10px;align-items:flex-start' })).join('')}</div>`; }));
      return { html: p };
    }
    if (level === 2) {
      const r = deal(RYHMAT, 1, 'r2')[0], [k, n] = many(1, () => { const k = ri(3, 6), n = r.n || ri(4, 9); return k === n ? null : [k, n]; })[0], g = page().v % 3, a = nimi(0), tyhja = (h) => `<div style="box-sizing:border-box;width:304px;height:${h}px;border:2px dashed ${T.grid};border-radius:8px"></div>`;
      const given = [kasat(k, n), palkki4(k, n), text(`${r.s(k, n, a)} ${r.q}`, { w: 304 })][g];
      const p1 = part('Yksi ruutu on valmis. Näytä sama lasku muilla tavoilla.', () => `<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;width:${W}px">${[0, 1, 2, 3].map((j) => { const L = lab(j), H = otsikko(['Välineet: piirrä palikat ryhminä', 'Kuva: piirrä palkkimalli', 'Sanat: kirjoita tarina', 'Lasku'][j].split(j === g ? ':' : '§')[0]); const inner = j === g ? given : j === 0 ? (note(`${k} ryhmää, joka ryhmässä ${n}`), tyhja(120)) : j === 1 ? (note(`${k} yhtä pitkää osaa, jokaisessa ${n}`), tyhja(120)) : j === 2 ? lines(4, '', `esimerkiksi: ${r.s(k, n, a)} ${r.q}`, 304) : col([row([text('Yhteenlasku:', { w: 112 }), box(null, { w: 184 })], 6), row([text('Kertolasku:', { w: 112 }), eq(`[${k}] · [${n}] = [${k * n}]`, { w: 44, fs: 19, gap: 4 })], 6)], 10); return card(col([row([L, H]), inner], 7), { st: 'padding:9px 10px;align-items:flex-start;min-height:190px' }); }).join('')}</div>`);
      const m = many(1, () => { const x = ri(3, 6), y = ri(3, 9); return x === y || x * y === k * n || x === k ? null : [x, y]; })[0], bad = m[1] + 1 > 9 ? m[1] - 1 : m[1] + 1, ok = joo(0, 1, 'sopii');
      const p2 = part('Sopiiko kuva laskuun? Ympyröi ja perustele.', () => card(col([row([text(`${m[0]} · ${m[1]}`, { fs: 23, w: 66 }), palkki4(m[0], ok ? m[1] : bad, 300), choice(['kyllä', 'ei'], ok ? 'kyllä' : 'ei', { w: 74, fact: { sopii: [m[0], m[1], m[0], ok ? m[1] : bad] } })], 16), lines(2, '', ok ? `kuvassa on ${m[0]} osaa ja jokaisessa ${m[1]}` : `kuvassa on ${m[0]} osaa, mutta jokaisessa ${bad} eikä ${m[1]}`, 645)], 6)));
      return { html: [p1, p2] };
    }
    const m = kopio([[3, 5], [3, 4], [4, 6], [3, 7], [4, 7]]), [k, n, e] = many(1, () => { const k = ri(3, 6), n = ri(4, 9), e = ri(3, 8); return k === n || e === n || e === k || k * n === m[0] * m[1] ? null : [k, n, e]; })[0], a = nimi(0);
    const S = [[`${a.n} ostaa ${k} pussia omenoita. Yhdessä pussissa on ${n} omenaa. Kotona on jo ${e} omenaa. Kuinka monta omenaa kotona on sitten?`, 'omenaa'], [`Retkellä on ${k} telttaa. Joka teltassa nukkuu ${n} lasta. Mökissä nukkuu vielä ${e} lasta. Kuinka monta lasta retkellä on?`, 'lasta'], [`${a.n} tekee ${k} kortin sarjan. Joka korttiin tulee ${n} tähteä. Pöydälle jää ${e} tähteä. Kuinka monta tähteä oli alussa?`, 'tähteä'], [`Kirjastossa on ${k} hyllyä sarjakuvia. Joka hyllyllä on ${n} kirjaa. Pöydällä on vielä ${e} sarjakuvakirjaa. Kuinka monta sarjakuvakirjaa kirjastossa on?`, 'kirjaa'], [`${a.n} kasvattaa ${k} riviä porkkanoita. Joka rivissä on ${n} porkkanaa. Ruukussa kasvaa vielä ${e} porkkanaa. Kuinka monta porkkanaa ${a.n} kasvattaa?`, 'porkkanaa']];
    const pickS = S[(page().v - 1) % 5], tot = k * n + e;
    const p1 = part('Lue tarina. Näytä se kuvana ja laskuna.', () => col([read(pickS[0]), cols([card(col([row([lab(0), otsikko('Kuva')]), `<div style="width:304px;height:132px;border:2px dashed ${T.grid};border-radius:8px;box-sizing:border-box"></div>`, (note(`${k} yhtä suurta osaa, jokaisessa ${n}, ja yksi osa, jossa ${e}`), '')], 7)), card(col([row([lab(1), otsikko('Lasku')]), eq(`[${k}] · [${n}] + [${e}] = [${tot}]`, { w: 46, fs: 20 }), vast(tot, pickS[1], `${k} · ${n} + ${e} = ${tot}`)], 14))], 2)], 9));
    const w = [[m[0] + 1, m[1]], [m[0], m[1] === 9 ? 8 : m[1] + 1]], at = spot(0, 3, 'kuva'), opts = seat(m, w, at), key = 'ABC'[at];
    const p2 = part(`Mikä kuva sopii laskuun ${m[0]} · ${m[1]} = ${m[0] * m[1]}? Ympyröi kirjain.`, () => card(col([...opts.map((o, i) => row([text('ABC'[i], { fs: 20, w: 24 }), palkki4(o[0], o[1], 420)], 10)), choice(['A', 'B', 'C'], key, { w: 50, fact: { kuvat: opts, lasku: m } })], 7)));
    const p3 = part(`Piirrä pisteitä riveihin. Selitä kuvan avulla, miksi ${m[0]} · ${m[1]} on yhtä paljon kuin ${m[1]} · ${m[0]}.`, () => row([`<div style="width:210px;height:100px;border:2px dashed ${T.grid};border-radius:8px;box-sizing:border-box;flex-shrink:0;background:#FFFFFF"></div>`, lines(3, '', `esimerkiksi: kun pisteet piirretään ${m[0]} riviin ja joka riviin ${m[1]}, samat pisteet voi lukea ${m[1]} sarakkeena, joissa on ${m[0]} pistettä`, W - 226)], 16));
    return { html: [p1, p2, p3] };
  },
};
module.exports = { PAGES: { 'G2-973': nimet2, 'G2-145': taulut, 'G2-146': valitse, 'G3-291': vaiheet, 'G3-292': tarkista, 'G3-297': nimet3, 'G3-636': osissa, 'G3-989': kerto, 'G3-853': jarjestys, 'G3-008': nelja } };
