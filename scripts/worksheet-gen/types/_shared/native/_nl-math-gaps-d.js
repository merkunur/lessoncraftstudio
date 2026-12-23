/**
 * _nl-math-gaps-d.js: the Dutch pages (groep 1-2) of nine worksheet types that exist in another language (batch nl-math-gaps,
 * 2026-12-22): K-820, K-955, K-956, K-180, K-727, K-849, K-958, K-823 and K-886. SLO aanbodsdoelen jonge kind JK.K.REK.3.2,
 * 3.4, 3.6, 8.1, 8.6, 8.7, 10.1 to 10.5, 13.2, 13.3, 14.1, 14.2, 15.5, 18.1 and 18.2.
 */
'use strict';
const N = require('./_nl-math-gaps-kit.js');
const { A, T, W } = N;
const { svg, txt, line, rect, circ, C } = A;
const { fitScene, plek, yn, VAT, inhoud, WAAR } = require('./_nl-math-gaps-b.js');
const { DO, hoek } = require('./_nl-math-gaps-c.js');
const denk = (px = 48) => svg(px, px * 0.88, `<g transform="scale(${px / 48})">` + A.path('M12 30 C0 30 0 16 11 16 C11 4 29 4 31 13 C44 11 46 30 33 30 Z', '#FFFFFF', T.ink, 2.4) + circ(11, 36, 3, { f: '#FFFFFF' }) + circ(5, 40, 1.6, { f: '#FFFFFF' }) + '</g>');
const vink = (px = 40) => svg(px, px, A.path(`M${px * 0.16} ${px * 0.54} L${px * 0.4} ${px * 0.8} L${px * 0.86} ${px * 0.2}`, 'none', '#3E8E5A', 5));
const kaart = (v, f) => (w, h) => A.card(v, Math.min(w, h, 84), f ? { f } : {});
/** three or more numbers to put into 1, 2, 3: opts with a box under the picture */
const orde = (list, html, w0) => list.map(([o, x], j) => ({ w: w0(x), order: o, html: (w, h) => N.colm([N.box(html(x, w, h - 66, j), w, h - 66), `<span data-vk-numbox="1">${N.wbox(o, 52, 52)}</span>`], 6) }));
const ORD = [[0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
const lijst = (o) => o.map((q) => q + 1).join(', ');

/* ------------------------------------------------------------------ K-820 getallen vergelijken en ordenen (3.2, 3.4) */
const getal = {
  mode: 'getal', title: 'Groter, kleiner of gelijk? Getallen vergelijken',
  need: 'Getalkaartjes van 1 tot en met 20 en een waslijn met knijpers.',
  how: {
    1: 'Hang de getallen op een waslijn. Twee kinderen pakken een kaartje: wie heeft het grootste getal? Op het blad zoekt het kind bij de bovenste twee rijen het grootste getal, bij de onderste twee het kleinste. De stippen onder het getal helpen.',
    2: 'Deel drie kaartjes uit en laat de kinderen op volgorde gaan staan, van klein naar groot. Op het blad schrijft het kind 1 bij het kleinste getal, 3 bij het grootste en 2 bij het getal dat ertussen zit.',
    3: 'Hang de waslijn vol en haal er kaartjes af. Op het blad zoekt het kind eerst het getal dat op de lege plek hoort. Daarna lees je een zin voor over twee getallen: klopt het, dan de duim omhoog, klopt het niet, dan de duim omlaag.',
  },
  talk: { 1: 'Hoe weet je dat? Waar hangt dat getal op de waslijn: meer vooraan of meer achteraan?', 2: 'Welk getal past er nog tussen? Welk getal is nog groter?', 3: 'Wanneer zijn twee getallen gelijk? Bedenk zelf een zin die niet klopt.' },
  fn(lv, R, ctx) {
    if (lv === 1) {
      const n = 4, sg = N.signsOf(n, ctx, 'get1'), at = N.spots(n, 3, ctx, 'get1'), L = N.many(n, (i) => { const s = R.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]).slice(0, 3).sort((a, b) => a - b); return s; }, (s) => s.join(), 'get1');
      return {
        html: N.rows(L.map((s, i) => { const r = i < 2 ? s[2] : s[0], w0 = R.shuffle(s.filter((x) => x !== r)); return { sign: sg[i], opts: N.seat(r, w0, at[i]).map((v) => ({ w: String(v), right: v === r, html: (w, h) => A.card(v, 88, { dots: true }) })) }; }), { avail: 690 }),
        say: N.zeg(sg, L.map((_, i) => (i < 2 ? 'Welk getal is het grootst?' : 'Welk getal is het kleinst?'))), key: N.zeg(sg, L.map((s, i) => String(i < 2 ? s[2] : s[0]))), meta: { rij: L.map((s) => s.join()) },
      };
    }
    if (lv === 2) {
      const n = 4, sg = N.signsOf(n, ctx, 'get2'), O = N.walk(ORD, n, ctx, 'get2', 1), L = N.many(n, (i) => { const s = R.shuffle(Array.from({ length: i < 2 ? 10 : 20 }, (_, q) => q + 1)).slice(0, 3).sort((a, b) => a - b); return i > 1 && s[2] < 11 ? null : s; }, (s) => s.join(), 'get2');
      return {
        html: N.rows(L.map((s, i) => ({ sign: sg[i], opts: orde(O[i].map((q) => [q + 1, s[q]]), (v, w, h) => A.card(v, Math.min(h, 76)), String) })), { avail: 690 }),
        say: ['Van klein naar groot: schrijf 1 bij het kleinste getal, 3 bij het grootste getal en 2 bij het getal dat ertussen zit.'], key: N.zeg(sg, L.map((s, i) => `van links naar rechts ${lijst(O[i])} (${s.join(', ')})`)), meta: { rij: L.map((s, i) => O[i].map((q) => s[q]).join('/')) },
      };
    }
    const sg = N.signsOf(5, ctx, 'get3'), at = N.spots(3, 3, ctx, 'get3'), L = N.many(3, (i) => { const a = i ? R.int(7, 15) : R.int(1, 6), g = R.int(1, 3); return { a, g, v: a + g }; }, (x) => x.v, 'get3'), ok = N.yesNo(2, ctx, 'get3'), kind = R.shuffle(['groter', 'kleiner', 'gelijk']).slice(0, 2);
    const Z = kind.map((k, i) => { const a = R.int(5, 20), b = N.until(() => { const x = R.int(5, 20); return x !== a && Math.abs(x - a) < 8 ? x : null; }, 'get'), hi = Math.max(a, b), lo = Math.min(a, b); if (k === 'gelijk') return ok[i] ? [a, a, `${a} en ${a} zijn gelijk.`] : [a, b, `${a} en ${b} zijn gelijk.`]; const p = (k === 'groter') === ok[i] ? [hi, lo] : [lo, hi]; return [...p, `${p[0]} is ${k} dan ${p[1]}.`]; });
    const strook = (x) => `<div data-nlg-seq="${[0, 1, 2, 3, 4].map((q) => (q === x.g ? '_' : x.a + q)).join(',')}" style="display:flex;gap:5px;line-height:0">${[0, 1, 2, 3, 4].map((q) => (q === x.g ? svg(58, 58, rect(2, 2, 54, 54, { f: '#FFFFFF', c: C.red, w: 2.6, r: 9, dash: '6 5' })) : A.card(x.a + q, 58))).join('')}</div>`;
    return {
      html: N.rows(L.map((x, i) => ({ sign: sg[i], lead: () => strook(x), opts: N.numOpts(R, x.v, 3, at[i], 1, 20, [x.a, x.a + 1, x.a + 2, x.a + 3, x.a + 4].filter((q) => q !== x.v)) })), { avail: 420, leadW: 322 }) + N.rows(Z.map((z, i) => ({ sign: sg[3 + i], lead: () => N.flex([A.card(z[0], 78), A.card(z[1], 78)], 20), opts: N.thumbs(ok[i]) })), { avail: 256, leadW: 240, first: 3 }),
      say: N.zeg(sg, L.map(() => 'Welk getal hoort op de lege plek?').concat(Z.map((z) => `${z[2]} Klopt dat?`))), key: N.zeg(sg, L.map((x) => String(x.v)).concat(ok.map(yn))), meta: { rij: L.map((x) => `${x.a}+${x.g}`), zin: Z.map((z) => z[2]) },
    };
  },
};

/* ------------------------------------------------------------------ K-955 getallen om ons heen (3.6) */
const plaat = (x, y, w, h, n, f = '#FFFFFF', k = 0.72) => rect(x, y, w, h, { f, c: T.ink, w: 2, r: 5 }) + txt(x + w / 2, y + h * 0.53, String(n), Math.round(h * k));
const OM = {
  deur: ['het huisnummer', (n, p) => svg(p, p, rect(p * 0.22, p * 0.06, p * 0.56, p * 0.9, { f: '#3E8E5A', r: 4 }) + rect(p * 0.32, p * 0.5, p * 0.36, p * 0.36, { f: '#54A471' }) + circ(p * 0.7, p * 0.62, p * 0.03, { f: '#F2C14E' }) + plaat(p * 0.31, p * 0.14, p * 0.38, p * 0.27, n))],
  bus: ['het nummer van de bus', (n, p) => svg(p, p, A.path(`M${p * 0.05} ${p * 0.78} V${p * 0.3} Q${p * 0.05} ${p * 0.2} ${p * 0.15} ${p * 0.2} H${p * 0.9} Q${p * 0.96} ${p * 0.2} ${p * 0.96} ${p * 0.3} V${p * 0.78} Z`, '#F2C14E') + [0.12, 0.32, 0.52].map((x) => rect(p * x, p * 0.44, p * 0.16, p * 0.16, { f: '#CFE6F2' })).join('') + rect(p * 0.74, p * 0.44, p * 0.15, p * 0.33, { f: '#CFE6F2' }) + plaat(p * 0.12, p * 0.235, p * 0.36, p * 0.18, n, '#FFFFFF', 0.92) + [0.26, 0.72].map((x) => circ(p * x, p * 0.79, p * 0.09, { f: '#4A4A4A' }) + circ(p * x, p * 0.79, p * 0.035, { f: '#CFCFCF' })).join(''))],
  shirt: ['het rugnummer', (n, p) => svg(p, p, A.path(`M${p * 0.33} ${p * 0.12} L${p * 0.08} ${p * 0.27} L${p * 0.17} ${p * 0.47} L${p * 0.27} ${p * 0.41} V${p * 0.92} H${p * 0.73} V${p * 0.41} L${p * 0.83} ${p * 0.47} L${p * 0.92} ${p * 0.27} L${p * 0.67} ${p * 0.12} Q${p * 0.5} ${p * 0.24} ${p * 0.33} ${p * 0.12} Z`, '#E58A3A') + txt(p * 0.5, p * 0.58, String(n), Math.round(p * (n > 9 ? 0.32 : 0.4)), { fill: '#FFFFFF' }))],
  taart: ['de leeftijd', (n, p) => svg(p, p, txt(p * 0.5, p * 0.27, String(n), Math.round(p * 0.42), { fill: C.red }) + line(p * 0.5, p * 0.44, p * 0.5, p * 0.54, { c: '#B98A2E', w: 3 }) + A.path(`M${p * 0.14} ${p * 0.56} V${p * 0.82} A${p * 0.36} ${p * 0.09} 0 0 0 ${p * 0.86} ${p * 0.82} V${p * 0.56} Z`, '#F6D9A8') + A.ell(p * 0.5, p * 0.56, p * 0.36, p * 0.09, '#FBE8EE'))],
  prijs: ['de prijs', (n, p) => svg(p, p, A.im('toys/ball', p * 0.22, p * 0.02, p * 0.54) + A.path(`M${p * 0.24} ${p * 0.6} H${p * 0.95} V${p * 0.94} H${p * 0.24} L${p * 0.06} ${p * 0.77} Z`, '#FFF3C4', '#B4752A', 2) + txt(p * 0.6, p * 0.785, '€ ' + n, Math.round(p * 0.25)))],
  klok: ['de tijd', (n, p) => `<div style="line-height:0">${A.klok(n, p * 0.94)}</div>`],
  lift: ['de verdieping', (n, p) => svg(p, p, rect(p * 0.18, p * 0.2, p * 0.64, p * 0.76, { f: '#C9D3DA', r: 3 }) + line(p * 0.5, p * 0.2, p * 0.5, p * 0.96, { w: 2.2 }) + plaat(p * 0.35, p * 0.02, p * 0.3, p * 0.17, n, '#FFF3C4', 0.88) + circ(p * 0.91, p * 0.58, p * 0.045, { f: C.red }))],
};
const WELK = [['deur', 'waar iemand woont'], ['bus', 'welke bus je moet nemen'], ['taart', 'hoe oud iemand wordt'], ['prijs', 'hoeveel iets kost'], ['klok', 'hoe laat het is'], ['shirt', 'welke speler het is'], ['lift', 'op welke verdieping je bent']];
const BET = [['deur', (n) => `Op deze deur staat ${n}. Dat betekent: hier wonen ${n} mensen.`, false, 'het is een nummer: zo vind je het huis'], ['bus', (n) => `Dit is bus ${n}. Er kunnen dus maar ${n} mensen in.`, false, 'het is het nummer van de lijn'], ['taart', (n) => `Op de taart staat ${n}. Iemand wordt ${n} jaar.`, true, 'het getal vertelt de leeftijd'], ['prijs', (n) => `Bij de bal staat ${n} euro. Je betaalt dus ${n} euro.`, true, 'het getal vertelt de prijs'], ['shirt', (n) => `Op het shirt staat ${n}. Dus de speler heeft ${n} doelpunten gemaakt.`, false, 'het is het nummer van de speler'], ['klok', (n) => `De kleine wijzer wijst naar ${n}. Het is ${n} uur.`, true, 'het getal vertelt de tijd'], ['lift', (n) => `Bij de lift staat ${n}. Je bent op verdieping ${n}.`, true, 'het getal vertelt op welke verdieping je bent'], ['deur', (n) => `Op deze deur staat ${n}. Zo vindt de postbode het goede huis.`, true, 'het is een huisnummer'], ['shirt', (n) => `Op het shirt staat ${n}. Dus er zijn ${n} spelers in de zaal.`, false, 'het is het nummer van één speler'], ['prijs', (n) => `Bij de bal staat ${n} euro. Er liggen dus ${n} ballen.`, false, 'het getal vertelt de prijs, niet hoeveel er zijn']];
const omons = {
  mode: 'omons', title: 'Getallen om ons heen: wat vertelt het getal?',
  need: 'Een rondje door de school of de buurt.',
  how: {
    1: 'Ga op getallenjacht in de school of op het plein: waar zie je een getal? Wat vertelt dat getal? Op het blad staan plaatjes met een getal erop. Lees de vraag voor; het kind zoekt het plaatje dat daarbij hoort.',
    2: 'Een getal kan vertellen hoeveel er zijn, maar het kan ook een nummer zijn, zoals op een bus. Lees de zin voor. Klopt het wat er over het getal wordt gezegd, dan de duim omhoog, klopt het niet, dan de duim omlaag.',
    3: 'Praat over getallen die bij jezelf horen. Het kind schrijft ze op of zegt ze en jij schrijft. Bij de onderste twee rijen lees je de zin voor en kiest het kind een duim.',
  },
  talk: { 1: 'Waar heb jij vandaag al een getal gezien?', 2: 'Wat zou er gebeuren als alle huizen hetzelfde nummer hadden?', 3: 'Welk getal van jou blijft altijd gelijk en welk getal verandert?' },
  fn(lv, R, ctx) {
    const f = (k, n) => (w, h) => OM[k][1](n, Math.min(w, h, 134));
    if (lv === 1) {
      const n = 4, sg = N.signsOf(n, ctx, 'om1'), at = N.spots(n, 3, ctx, 'om1'), Q = N.walk(WELK, n, ctx, 'om1'), L = Q.map(([k, q]) => ({ k, q, n: R.int(3, 12), w: R.shuffle(WELK.map((x) => x[0]).filter((x) => x !== k)).slice(0, 2) }));
      return {
        html: N.rows(L.map((x, i) => ({ sign: sg[i], opts: N.seat(x.k, x.w, at[i]).map((k) => ({ w: OM[k][0], right: k === x.k, html: f(k, x.n) })) })), { avail: 690 }),
        say: N.zeg(sg, L.map((x) => `Welk getal vertelt ${x.q}?`)), key: N.zeg(sg, L.map((x) => OM[x.k][0])), meta: { rij: L.map((x) => x.k + x.n) },
      };
    }
    const kies = (m, salt) => { const ok = N.yesNo(m, ctx, salt), j = N.walk(BET.filter((b) => b[2]), 5, ctx, salt + 'j', 2), z = N.walk(BET.filter((b) => !b[2]), 5, ctx, salt + 'n', 2); const u = new Set(); return ok.map((o) => { const b = (o ? j : z).find((x) => !u.has(x[0])) ; u.add(b[0]); return [b, R.int(3, 12)]; }); };
    if (lv === 2) {
      const n = 4, sg = N.signsOf(n, ctx, 'om2'), L = kies(n, 'om2');
      return {
        html: N.rows(L.map(([b, q], i) => ({ sign: sg[i], lead: f(b[0], q), opts: N.thumbs(b[2]) })), { avail: 690, leadW: 240 }),
        say: N.zeg(sg, L.map(([b, q]) => `${b[1](q)} Klopt dat?`)), key: N.zeg(sg, L.map(([b]) => `${yn(b[2])}; ${b[3]}`)), meta: { rij: L.map(([b, q]) => BET.indexOf(b) + ':' + q) },
      };
    }
    const sg = N.signsOf(6, ctx, 'om3'), MIJ = [['taart', 'hoe oud ben je'], ['schoen', 'welke schoenmaat heb je'], ['naam', 'hoeveel letters heeft je naam'], ['tafel', 'hoeveel kinderen zitten er aan jouw tafel'], ['tel', 'wat is je lievelingsgetal'], ['hoog', 'hoeveel blokken kun jij opstapelen'], ['bed', 'hoeveel knuffels liggen er in je bed']], v0 = R.int(0, 30), Q = N.walk(MIJ, 4, ctx, 'om3', 3), L = kies(2, 'om3b');
    // a question about the child itself: no picture shows a number that can be counted, every one has a question mark
    const vr = (h) => N.flex([h, svg(26, 50, txt(13, 26, '?', 36, { fill: C.red }))], 2);
    const IC = { taart: () => svg(96, 96, A.path('M14 54 V78 A34 9 0 0 0 82 78 V54 Z', '#F6D9A8') + A.ell(48, 54, 34, 9, '#FBE8EE') + txt(48, 28, '?', 34, { fill: C.red }) + line(48, 45, 48, 54, { c: '#B98A2E', w: 3 }), 'data-nlg-taart="?"'), schoen: () => vr(N.pic('clothing/boots', 84)), naam: () => svg(112, 84, rect(3, 8, 106, 68, { f: '#FFFFFF', c: '#3F78C8', w: 4, r: 10 }) + rect(3, 8, 106, 20, { f: '#3F78C8', c: '#3F78C8', w: 4, r: 8 }) + txt(56, 19, 'abc', 14, { fill: '#FFFFFF' }) + txt(56, 53, '?', 34, { fill: C.red })), tafel: () => vr(N.pic('furniture/table', 88)), tel: () => A.card('?', 80), hoog: () => vr(svg(60, 90, rect(8, 56, 28, 28, { f: C.red, c: '#7E241B', w: 2.4, r: 3 }) + A.path('M50 82 V20 M42 32 L50 18 L58 32', 'none', T.ink, 3.4))), bed: () => vr(N.pic(N.BEER, 84)) };
    return {
      html: `<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;width:${W}px">${Q.map((q, i) => DO(hoek(sg[i]) + N.flex([N.box(IC[q[0]](), 128, 104), N.wbox('', 92, 82)], 14, 'padding-left:44px'), 'height:196px')).join('')}</div>` + N.rows(L.map(([b, q], i) => ({ sign: sg[4 + i], lead: f(b[0], q), opts: N.thumbs(b[2]) })), { avail: 272, leadW: 220 }),
      say: Q.map((q, i) => `Bij ${N.SIGNW[sg[i]]}: ${N.up(q[1])}? Schrijf het getal.`).concat(L.map(([b, q], i) => `Rij met ${N.SIGNW[sg[4 + i]]}: ${b[1](q)} Klopt dat?`)), key: ['De vier vakken: eigen getallen van het kind'].concat(L.map(([b], i) => `Rij met ${N.SIGNW[sg[4 + i]]}: ${yn(b[2])}; ${b[3]}`)), how: Q.some((q) => q[0] === 'schoen') ? { 3: omons.how[3].replace(' Bij de onderste', ' De schoenmaat staat vaak onder of binnen in de schoen. Bij de onderste') } : undefined, meta: { mij: Q.map((q) => q[0]), rij: L.map(([b, q]) => BET.indexOf(b) + ':' + q) },
    };
  },
};

/* ------------------------------------------------------------------ K-956 eerlijk meten, lengte en omtrek (8.1, 8.7) */
const LANGDING = ['potlood', 'lint', 'slang', 'trein', 'stok'];
/** a long thing n blocks long, block = u px */
function lang(k, n, u) {
  const L = n * u, h = 44; let b = '';
  if (k === 'potlood') b = rect(0, 10, L - 26, 24, { f: '#F2C14E' }) + rect(0, 10, 16, 24, { f: '#F09A8C' }) + A.poly([[L - 26, 10], [L, 22], [L - 26, 34]], { f: '#F6E2C0' }) + A.poly([[L - 9, 18], [L, 22], [L - 9, 26]], { f: T.ink });
  else if (k === 'lint') b = rect(0, 13, L, 18, { f: '#E4577E' }) + Array.from({ length: Math.floor(L / 24) }, (_, i) => circ(12 + i * 24, 22, 3.4, { f: '#FFFFFF', c: 'none', w: 0 })).join('');
  else if (k === 'slang') b = A.path(`M2 22 Q2 10 14 10 H${L - 22} Q${L} 10 ${L} 22 Q${L} 34 ${L - 22} 34 H14 Q2 34 2 22 Z`, '#8CC98A') + Array.from({ length: Math.floor((L - 60) / 30) }, (_, i) => A.path(`M${24 + i * 30} 12 l8 10 l-8 10`, 'none', '#3E7E46', 3)).join('') + circ(L - 16, 18, 2.6, { f: T.ink });
  else if (k === 'trein') { const m = Math.max(2, Math.round(L / 74)), s = L / m; for (let i = 0; i < m; i++) b += rect(i * s + 2, 6, s - 4, 26, { f: i === m - 1 ? '#D9483B' : ['#3F78C8', '#5FA35A'][i % 2] }) + rect(i * s + s * 0.3, 11, s * 0.4, 10, { f: '#CFE6F2', w: 1.4 }) + circ(i * s + s * 0.28, 36, 6, { f: '#4A4A4A', w: 1.4 }) + circ(i * s + s * 0.72, 36, 6, { f: '#4A4A4A', w: 1.4 }); } else b = A.path(`M0 26 L6 16 H${L * 0.6} L${L * 0.66} 6 L${L * 0.7} 8 L${L * 0.67} 17 L${L} 19 V28 L8 32 Z`, '#A9743F');
  return b;
}
/** the thing with a row of blocks below; kind goed | gat | over | kort */
function meetrij(k, n, u, kind) {
  const w = n * u + 34, B = [], bs = u - 3; if (kind === 'gat') { const g = (n * u - (n - 1) * u) / 1; for (let i = 0; i < n - 1; i++) B.push(i * (u + g / Math.max(1, n - 2))); } else if (kind === 'over') { const st = (n * u - bs) / n; for (let i = 0; i <= n; i++) B.push(i * st); } else if (kind === 'kort') { for (let i = 0; i < n - 1; i++) B.push(i * u); } else for (let i = 0; i < n; i++) B.push(i * u);
  return svg(w, 100, `<g transform="translate(4 4)">${lang(k, n, u)}</g><g transform="translate(4 54)">${B.map((x, i) => rect(x + 1, 0, bs, bs, { f: ['#7FB9E6', '#F2C14E'][i % 2], r: 3 })).join('')}</g>`, `data-nlg-meet="${kind}" data-nlg-long="${n}" data-nlg-blocks="${B.length}"`);
}
/** a garden c x r with its fence: every side of a tile is one piece of fence */
const tuin = (c, r, s) => { let b = rect(8, 8, c * s, r * s, { f: '#BFE0B0', c: 'none', w: 0 }); const paal = (x, y) => circ(x, y, 4.6, { f: '#8E5F31', w: 1.4 }), hk = (x1, y1, x2, y2) => line(x1, y1, x2, y2, { c: '#C98F55', w: 6 }); for (let i = 0; i < c; i++) b += hk(8 + i * s + 6, 8, 8 + (i + 1) * s - 6, 8) + hk(8 + i * s + 6, 8 + r * s, 8 + (i + 1) * s - 6, 8 + r * s); for (let i = 0; i < r; i++) b += hk(8, 8 + i * s + 6, 8, 8 + (i + 1) * s - 6) + hk(8 + c * s, 8 + i * s + 6, 8 + c * s, 8 + (i + 1) * s - 6); for (let i = 0; i <= c; i++) b += paal(8 + i * s, 8) + paal(8 + i * s, 8 + r * s); for (let i = 1; i < r; i++) b += paal(8, 8 + i * s) + paal(8 + c * s, 8 + i * s); return svg(c * s + 16, r * s + 16, b, `data-nlg-fence="${2 * (c + r)}"`); };
const FOUT = { gat: 'er zitten gaten tussen de blokjes', over: 'de blokjes liggen over elkaar', kort: 'de rij blokjes is te kort' };
const meten = {
  mode: 'meten', title: 'Eerlijk meten met blokjes: hoe lang is het?',
  need: 'Blokjes van gelijke grootte, een touwtje en dingen uit de klas.',
  how: {
    1: 'Meet een boek met blokjes en doe het expres verkeerd: laat gaten, begin te laat, stop te vroeg. De kinderen zeggen wat er niet eerlijk is. Eerlijk meten betekent: blokjes van gelijke grootte, netjes tegen elkaar, van het begin tot het eind. Op het blad kiest het kind een duim.',
    2: 'Het kind telt hoeveel blokjes lang elk ding is en omcirkelt het getal. In de laatste rij liggen twee dingen; het langste is niet altijd het ding dat het verst uitsteekt. Kijk dus waar de dingen beginnen en tel de blokjes.',
    3: 'Omtrek is hoe lang het is als je er helemaal omheen gaat. Loop samen om een tafel en leg er een touw omheen. Op het blad telt het kind de stukken hek rondom de tuin. Onderaan leggen jullie een touwtje om drie echte dingen, knippen het af en leggen de touwtjes naast elkaar.',
  },
  talk: { 1: 'Hoe kun je het wel eerlijk meten? Leg het eens goed neer.', 2: 'Wat gebeurt er als je met grotere blokken meet? Heb je er dan meer of minder nodig?', 3: 'Waar kun je nog meer omheen meten: een beker, een emmer, een boom? Is iets wat hoog is ook altijd dik?' },
  fn(lv, R, ctx) {
    const u = 40;
    if (lv === 1) {
      const n = 4, sg = N.signsOf(n, ctx, 'meet1'), ok = N.yesNo(n, ctx, 'meet1'), K = N.walk(LANGDING, n, ctx, 'meet1', 1), f = R.shuffle(['gat', 'over', 'kort', 'gat']), L = N.many(n, () => R.int(5, 9), String, 'meet1');
      return {
        html: N.rows(K.map((k, i) => ({ sign: sg[i], lead: () => meetrij(k, L[i], u, ok[i] ? 'goed' : f[i]), opts: N.thumbs(ok[i]) })), { avail: 690, leadW: 400 }),
        say: ['Is dit eerlijk gemeten? Duim omhoog of duim omlaag.'], key: N.zeg(sg, K.map((k, i) => (ok[i] ? 'eerlijk gemeten, duim omhoog' : `niet eerlijk, duim omlaag: ${FOUT[f[i]]}`))), meta: { rij: K.map((k, i) => k + L[i] + (ok[i] ? 'goed' : f[i])) },
      };
    }
    if (lv === 2) {
      const sg = N.signsOf(4, ctx, 'meet2'), at = N.spots(4, 3, ctx, 'meet2'), K = N.walk(LANGDING, 5, ctx, 'meet2', 1), L = N.many(3, () => R.int(3, 8), String, 'meet2'), p = R.int(4, 6), q = p + R.pick([-1, 1]), top = p > q, off = top ? [0, 2] : [2, 0], at4 = R.int(0, 1), au = 30;
      const twee = (w, h) => svg(30 * 9 + 10, 176, [[K[3], p, off[0], 0], [K[4], q, off[1], 88]].map(([k, m, o, y]) => `<g transform="translate(${4 + o * au} ${y})">${lang(k, m, au)}<g transform="translate(0 46)">${Array.from({ length: m }, (_, i) => rect(i * au + 1, 0, au - 3, au - 3, { f: ['#7FB9E6', '#F2C14E'][i % 2], r: 3 })).join('')}</g></g>`).join(''), `data-nlg-two="${p},${q}"`);
      const los = (k) => (w, h) => svg(150, 50, `<g transform="translate(3 3)">${lang(k, 144 / au, au)}</g>`);
      return {
        html: N.rows(L.map((m, i) => ({ sign: sg[i], lead: () => meetrij(K[i], m, u, 'goed'), opts: N.numOpts(R, m, 3, at[i], 1, 10) })), { avail: 462, leadW: 356 }) + N.rows([{ sign: sg[3], lead: twee, opts: N.seat({ k: top ? K[3] : K[4], right: true }, [{ k: top ? K[4] : K[3], right: false }], at4).map((o) => ({ w: o.k, right: o.right, html: (w, h) => N.box(svg(112, 40, `<g transform="translate(3 2) scale(0.78)">${lang(o.k, 4.5, au)}</g>`), w, h) })) }], { avail: 216, leadW: 290, first: 3 }),
        say: N.zeg(sg, L.map((_, i) => `Hoeveel blokjes lang is ${K[i] === 'lint' || K[i] === 'potlood' ? 'het' : 'de'} ${K[i]}?`).concat(['Tel de blokjes. Wat is het langst?'])), key: N.zeg(sg, L.map((m) => `${m} blokjes`).concat([`${(top ? K[3] : K[4]) === 'lint' || (top ? K[3] : K[4]) === 'potlood' ? 'het' : 'de'} ${top ? K[3] : K[4]} (${Math.max(p, q)} blokjes; het andere is ${Math.min(p, q)} blokjes lang)`])), meta: { rij: L.map((m, i) => K[i] + m), twee: `${K[3]}${p}/${K[4]}${q}` },
      };
    }
    const sg = N.signsOf(3, ctx, 'meet3'), at = N.spots(2, 3, ctx, 'meet3'), g1 = N.nthOf([[2, 1], [2, 2], [3, 1], [3, 2], [4, 1]], ctx), g2 = N.nthOf([[3, 3], [4, 2], [5, 2], [4, 3]], ctx), G = N.no(ctx) % 2 ? [g1, g2] : [g2, g1], D = N.walk([['kitchen tools/mug', 'een beker'], ['toys/ball', 'een bal'], ['nlg:emmer', 'een emmer'], ['kitchen tools/pot', 'een pan'], ['classroom/book', 'een boek'], ['vegetables/pumpkin', 'een pompoen'], ['kitchen tools/plate', 'een bord'], ['furniture/cushion', 'een kussen']], 3, ctx, 'meet3d');
    return {
      html: N.rows(G.map(([c, r], i) => ({ sign: sg[i], lead: () => tuin(c, r, 44), opts: N.seat(N.nOpt(2 * (c + r), true), R.shuffle([...new Set([c * r, 2 * (c + r) - 1, 2 * (c + r) + 1, c + r])].filter((x) => x !== 2 * (c + r))).slice(0, 2).map((x) => N.nOpt(x, false)), at[i]) })), { avail: 400, leadW: 230 })
        + DO(hoek(sg[2]) + N.flex(D.map((d) => N.colm([N.box(N.pic(d[0], 118) + '', 130, 124), svg(130, 26, A.path('M6 14 Q30 -4 56 12 T124 12', 'none', '#C8604A', 4)), N.wbox('', 58, 58)], 6)), 34, 'padding-left:40px'), `width:${W}px;height:274px`, 'data-nlg-touw="1"'),
      say: N.zeg(sg, G.map(() => 'Hoeveel stukken hek staan er rondom de tuin?')).concat([`Bij ${N.SIGNW[sg[2]]}: Leg een touwtje om ${D.map((d) => d[1]).join(', om ').replace(/, om ([^,]*)$/, ' en om $1')}. Leg de touwtjes naast elkaar. Schrijf 1 bij het kortste touwtje, dan 2, en 3 bij het langste.`]), key: N.zeg(sg, G.map(([c, r]) => `${2 * (c + r)} stukken hek`)).concat([`Bij ${N.SIGNW[sg[2]]}: eigen meting; het langste touwtje hoort bij de grootste omtrek`]), meta: { rij: G.map((g) => g.join('x')), touw: D.map((d) => d[1]) },
    };
  },
};

/* ------------------------------------------------------------------ K-180 meten met handen en voeten (8.6) */
const MAATH = [['body parts/hand', 'handen'], ['body parts/foot', 'voeten']];
const afdruk = (p, n, s) => svg(n * s + 4, s + 4, Array.from({ length: n }, (_, i) => A.im(p, 2 + i * s, 2, s)).join(''), `data-nlg-n="${n}"`);
const plankje = (w, i) => svg(w, 26, rect(2, 4, w - 4, 18, { f: ['#D8A35C', '#8CC98A', '#7FB9E6', '#F09A8C'][i % 4], r: 5 }));
/** a thing in every classroom, its name, measured in hands (0) or feet (1), in which direction; always nine or fewer for a child of five */
const MEET = [['nlg:dienblad', 'het dienblad', 0, 'lang'], ['classroom/chair', 'de stoel', 0, 'hoog'], ['classroom/book', 'het grootste prentenboek', 0, 'lang'], ['furniture/rug', 'het vloerkleed in de speelhoek', 1, 'lang'], ['furniture/bookcase', 'de boekenkast', 1, 'breed'], ['around the house/door', 'de deur', 1, 'breed'], ['furniture/cushion', 'het kussen', 0, 'lang']];
const lijf = {
  mode: 'lijf', title: 'Meten met je handen en voeten',
  need: 'Je eigen handen en voeten, blokjes en een touwtje.',
  how: {
    1: 'Doe voor hoe je met je handen meet: de ene hand naast de andere, steeds tegen elkaar aan. Op het blad telt het kind eerst de handen of de voeten langs een plank. Daarna meet het twee echte dingen: eerst denken en kleuren bij het wolkje, dan meten en kleuren bij het vinkje.',
    2: 'Meet samen de bank in de gymzaal of een lange tafel: eerst jij met jouw voeten, dan een kind met zijn eigen voeten. Wie heeft de meeste voeten nodig? Grote voeten passen er minder vaak in. Op het blad staan de juf en een kind; lees de vraag voor. Onderaan meten jullie echt: eerst de juf of meester, dan het kind.',
    3: 'Nu meet het kind zijn eigen lijf. Werk in tweetallen: het ene kind ligt of staat stil, het andere meet met blokjes of een touwtje. Schrijf het getal in het vakje. Vergelijk de kinderen niet met elkaar; elk kind vergelijkt met wat het zelf dacht. Bij de onderste twee rijen lees je voor wat Beer zegt.',
  },
  talk: { 1: 'Klopte het met wat je dacht? Wat ging er makkelijk, wat niet?', 2: 'Waarom krijgen jullie niet hetzelfde getal? Hoe kun je ervoor zorgen dat iedereen hetzelfde meet?', 3: 'Wat is langer: je voet of je hand? Wat kun je meten met een vinger en wat met een stap?' },
  fn(lv, R, ctx) {
    const v0 = R.int(0, 40), verslag = (d, s, H) => DO(hoek(s) + N.flex([N.box(N.pic(d[0], Math.min(112, H - 40)), 116, H - 24), svg(48, 48, A.im(MAATH[d[2]][0], 2, 2, 44)), N.colm([denk(44), vink(40)].map((x) => N.flex([N.box(x, 46, 42), N.rings(9, 34, undefined, 5)], 6)), 14)], 8, 'padding-left:46px'), `width:${W}px;height:${H}px`);
    if (lv === 1) {
      const sg = N.signsOf(4, ctx, 'lijf1'), at = N.spots(2, 3, ctx, 'lijf1'), L = N.many(2, () => R.int(3, 8), String, 'lijf1'), k = R.shuffle([0, 1]), D = N.walk(MEET, 2, ctx, 'lijf1');
      return {
        html: N.rows(L.map((m, i) => ({ sign: sg[i], lead: () => N.colm([plankje(m * 40 + 4, i + v0), afdruk(MAATH[k[i]][0], m, 40)], 8), opts: N.numOpts(R, m, 3, at[i], 1, 10) })), { avail: 310, leadW: 336 }) + D.map((d, i) => verslag(d, sg[2 + i], 174)).join(''),
        say: N.zeg(sg, L.map((_, i) => `Hoeveel ${MAATH[k[i]][1]} lang is de plank?`)).concat(D.map((d, i) => `Bij ${N.SIGNW[sg[2 + i]]}: Hoeveel ${MAATH[d[2]][1]} ${d[3]} is ${d[1]}? Kleur wat je denkt. Meet dan en kleur wat het is.`)), key: N.zeg(sg, L.map((m, i) => `${m} ${MAATH[k[i]][1]}`)).concat(['Eigen metingen; is het meer dan negen, schrijf dan het getal erbij']), meta: { rij: L.map((m, i) => MAATH[k[i]][1] + m), ding: D.map((d) => d[1]) },
      };
    }
    if (lv === 2) {
      const sg = N.signsOf(4, ctx, 'lijf2'), at = N.spots(3, 2, ctx, 'lijf2'), L = N.many(3, () => { const a = R.int(3, 5); return [a, a + R.int(1, 3)]; }, (x) => x.join(), 'lijf2'), more = N.yesNo(3, ctx, 'lijf2'), k = R.shuffle([0, 1, 1]), D = N.walk(MEET.filter((d) => d[1] !== 'het grootste prentenboek'), 1, ctx, 'lijf2')[0];
      const mens = (big, i, h) => (big ? N.juf(v0 + i, Math.min(h, 84)) : N.kid(v0 + i, Math.min(h, 56)));
      return {
        html: N.rows(L.map(([a, b], i) => ({ sign: sg[i], opts: N.seat({ q: more[i] ? b : a, right: true }, [{ q: more[i] ? a : b, right: false }], at[i]).map((o) => { const big = o.q === a, P0 = 210; return { w: `${o.q}`, right: o.right, html: (w, h) => N.flex([`<div style="width:72px;height:${h - 12}px;display:flex;align-items:flex-end;justify-content:center">${mens(big, i, h - 16)}</div>`, N.colm([plankje(Math.min(P0, w - 82), i), svg(Math.min(P0, w - 82), 72, Array.from({ length: o.q }, (_, j) => { const s = Math.min(P0, w - 82) / o.q; return A.im(MAATH[k[i]][0], j * s, 0, Math.min(s, 66)); }).join(''), `data-nlg-n="${o.q}"`)], 6)], 4) }; }) })), { avail: 480 }) + DO(hoek(sg[3]) + N.flex([N.box(N.pic(D[0], 116), 120, 130), svg(48, 48, A.im(MAATH[D[2]][0], 2, 2, 44)), N.juf(v0 + 3, 104), N.wbox('', 74, 74), N.kid(v0 + 4, 60), N.wbox('', 74, 74)], 12, 'padding-left:44px'), `width:${W}px;height:196px`),
        say: N.zeg(sg, L.map((_, i) => `De juf en een kind meten dezelfde plank met hun ${MAATH[k[i]][1]}. Wie heeft de ${more[i] ? 'meeste' : 'minste'} ${MAATH[k[i]][1]} nodig?`)).concat([`Bij ${N.SIGNW[sg[3]]}: Hoeveel ${MAATH[D[2]][1]} ${D[3]} is ${D[1]}? Eerst meet de juf of meester, dan jij. Schrijf de twee getallen.`]), key: N.zeg(sg, L.map(([a, b], i) => (more[i] ? `het kind (${b}); kleine ${MAATH[k[i]][1]} passen er vaker in` : `de juf (${a}); grote ${MAATH[k[i]][1]} passen er minder vaak in`))).concat([`Bij ${N.SIGNW[sg[3]]}: eigen meting; het kind heeft er meer nodig dan de juf of meester`]), meta: { rij: L.map((x) => x.join('/')), ding: D[1] },
      };
    }
    const sg = N.signsOf(5, ctx, 'lijf3'), ok = N.yesNo(2, ctx, 'lijf3'), EIGEN = [['je voet', () => N.pic('body parts/foot', 104), 'blokjes'], ['je hand', () => N.pic('body parts/hand', 104), 'blokjes'], ['je arm', () => fitScene('villnej', v0, 140)(140, 110), 'blokjes'], ['een grote stap', () => fitScene('gaut', v0, 140)(140, 110), 'voeten'], ['je hele lijf als je ligt', () => fitScene('rulla', v0, 140)(140, 110), 'voeten']], Q = N.walk(EIGEN, 3, ctx, 'lijf3', 1);
    const ZIN = [['Mijn voet is langer dan mijn hand.', true], ['Een groot mens heeft grotere voeten dan ik. Dan heeft hij dus meer voeten nodig om de bank te meten.', false], ['Als ik groei, wordt mijn voet ook langer.', true], ['Mijn vinger is langer dan mijn arm.', false], ['Met kleine stapjes heb ik meer stappen nodig dan met grote stappen.', true], ['Als wij allebei met onze handen meten, krijgen we altijd hetzelfde getal.', false], ['Een muis heeft minder stappen nodig dan een olifant om door de klas te lopen.', false], ['Je kunt iets kleins beter met vingers meten dan met stappen.', true]], Z = ok.map((o, i) => N.walk(ZIN.filter((z) => z[1] === o), 2, ctx, 'lijf3z' + o)[i]);
    return {
      html: `<div style="display:flex;gap:10px;width:${W}px">${Q.map((q, i) => DO(hoek(sg[i]) + N.colm([N.box(q[1](), 150, 124), N.flex([q[2] === 'blokjes' ? svg(86, 34, [0, 1, 2].map((x) => rect(3 + x * 28, 4, 25, 25, { f: ['#7FB9E6', '#F2C14E'][x % 2], r: 3 })).join('')) : svg(86, 34, [0, 1].map((x) => A.im('body parts/foot', 6 + x * 40, 0, 34)).join(''))], 0), N.flex([denk(38), N.wbox('', 56, 56)], 8), N.flex([N.box(vink(34), 38, 36), N.wbox('', 56, 56)], 8)], 10, 'padding-top:34px'), 'flex:1 1 0;height:410px')).join('')}</div>` + N.rows(Z.map((z, i) => ({ sign: sg[3 + i], lead: (w, h) => N.beer(Math.min(h, 92)), opts: N.thumbs(z[1]) })), { avail: 262, leadW: 200 }),
      say: [`Hoeveel blokjes of voeten lang is het? ${Q.map((q, i) => `Bij ${N.SIGNW[sg[i]]}: ${q[0]}, meet met ${q[2]}`).join('. ')}. Schrijf eerst wat je denkt, dan wat het is.`].concat(N.zeg(sg.slice(3), Z.map((z) => `Beer zegt: ‘${z[0]}’ Klopt dat?`))), key: ['De drie vakken: eigen metingen'].concat(N.zeg(sg.slice(3), Z.map((z) => yn(z[1])))), meta: { meet: Q.map((q) => q[0]), zin: Z.map((z) => z[0]) },
    };
  },
};

/* ------------------------------------------------------------------ K-727 vol, leeg, meer en minder: inhoud (10.1 to 10.5) */
const ECHT = [['kitchen tools/spoon', 'een lepel', 1], ['kitchen tools/mug', 'een beker', 2], ['kitchen tools/pot', 'een pan', 3], ['nlg:emmer', 'een emmer', 4], ['around the house/bathtub', 'een badkuip', 5]];
const NIV = { vol: [0.92, 'vol'], half: [0.5, 'halfvol'], bijna: [0.12, 'bijna leeg'], leeg: [0, 'leeg'] };
const inh = {
  mode: 'inhoud', title: 'Vol of leeg? Waar kan het meeste in?',
  need: 'Een bak water of zand, bekers, flessen en bakjes van plastic, een handdoek.',
  how: {
    1: 'Giet aan de watertafel een beker vol, half vol en leeg, en geef steeds het goede woord: vol, halfvol, bijna leeg, leeg. Op het blad luistert het kind naar het woord en zoekt het de beker of pot die erbij hoort.',
    2: 'Zet drie gelijke bekers neer met weinig, meer en veel water, en zet ze op volgorde. In de eerste twee rijen schrijft het kind 1 bij het minste water, 3 bij het meeste en 2 bij wat ertussen zit. In de derde rij gaat het om echte dingen: waar kan het minste in, waar het meeste?',
    3: 'Schep een kan vol met een beker en tel hardop: hoeveel bekers gaan erin? Op het blad staan onder elke pot of kan de bekers die erin gingen. Het kind telt ze, omcirkelt het getal en kijkt daarna waar het meeste in kan, of het minste.',
  },
  talk: { 1: 'Wanneer noem je een beker vol? En kan een beker nog leger zijn dan leeg?', 2: 'Waar kan het meeste in? Hoe kun je dat uitproberen?', 3: 'Wat gebeurt er als je met een kleiner bekertje schept? Heb je er dan meer of minder nodig?' },
  fn(lv, R, ctx) {
    const kan = Object.keys(VAT);
    if (lv === 1) {
      const n = 4, sg = N.signsOf(n, ctx, 'inh1'), at = N.spots(n, 3, ctx, 'inh1'), V = N.walk(kan, n, ctx, 'inh1', 1), K = R.shuffle(Object.keys(NIV));
      return {
        html: N.rows(V.map((v, i) => ({ sign: sg[i], opts: N.seat(K[i], R.shuffle(Object.keys(NIV).filter((x) => x !== K[i])).slice(0, 2), at[i]).map((k) => ({ w: NIV[k][1], right: k === K[i], html: (w, h) => A.water(v, NIV[k][0], 120) })) })), { avail: 690 }),
        say: N.zeg(sg, K.map((k) => `Welke is ${NIV[k][1]}?`)), key: N.zeg(sg, K.map((k, i) => `de ${plek(at[i], 3)}: ${NIV[k][1]}`)), meta: { rij: V.map((v, i) => v + K[i]) },
      };
    }
    if (lv === 2) {
      const sg = N.signsOf(3, ctx, 'inh2'), O = N.walk(ORD, 3, ctx, 'inh2'), V = N.walk(kan, 2, ctx, 'inh2'), S = [0, 1].map(() => { const a = R.int(12, 30), b = a + R.int(18, 28); return [a, b, Math.min(94, b + R.int(18, 28))]; }), E = N.nthOf([[0, 1, 3], [1, 2, 4], [0, 1, 2], [1, 3, 4], [0, 2, 4], [0, 3, 4]], ctx).map((q) => ECHT[q]), minst = true;
      return {
        html: N.rows(V.map((v, i) => ({ sign: sg[i], opts: orde(O[i].map((q) => [q + 1, S[i][q]]), (t, w, h) => A.water(v, t / 100, Math.min(118, h - 8)), (t) => `${t}%`) })).concat([{ sign: sg[2], opts: orde(O[2].map((q) => [q + 1, E[q]]), (e, w, h) => N.pic(e[0], Math.min(h, 110)), (e) => e[1]) }]), { avail: 690 }),
        say: N.zeg(sg, ['Waar zit het minste water in? Schrijf 1. Schrijf 2 bij de volgende en 3 bij het meeste water.', 'Doe het nog een keer: 1 bij het minste water, 3 bij het meeste.', `Waar kan het minste in: ${O[2].map((q) => E[q][1]).join(', ').replace(/, ([^,]*)$/, ' of $1')}? Schrijf 1. Schrijf 3 bij het ding waar het meeste in kan.`]), key: N.zeg(sg, O.map((o, i) => `van links naar rechts ${lijst(o)}${i === 2 ? ` (${E.map((e) => e[1]).join(', ')})` : ''}`)), meta: { rij: V.map((v, i) => v + O[i].map((q) => S[i][q]).join('/')), echt: E.map((e) => e[1]) },
      };
    }
    // one thing holds one amount on the whole page, and the bucket holds the most: kom < pot < pan < kan < emmer
    const IN = N.nthOf([[2, 4, 6, 7, 9], [3, 4, 5, 7, 8], [3, 5, 6, 8, 9], [2, 3, 5, 6, 8], [3, 4, 6, 7, 9], [2, 4, 5, 7, 8]], ctx), D = [['kitchen tools/bowl', 'de kom'], ['nlg:pot', 'de doorzichtige plastic pot'], ['kitchen tools/pot', 'de pan'], ['nlg:kan', 'de kan'], ['nlg:emmer', 'het zandemmertje']].map((d, i) => [...d, IN[i]]);
    const sg = N.signsOf(4, ctx, 'inh3'), at = N.spots(4, 3, ctx, 'inh3'), L = N.walk([[1, 3], [4, 0], [2, 1], [3, 4], [0, 2], [4, 1], [2, 3]], 1, ctx, 'inh3')[0].map((q) => D[q]);
    const T3 = [N.walk([[0, 2, 3], [1, 2, 4], [0, 1, 2], [0, 3, 4], [1, 2, 3]], 1, ctx, 'inh3m')[0], N.walk([[1, 2, 3], [0, 2, 4], [2, 3, 4], [0, 1, 3], [1, 3, 4]], 1, ctx, 'inh3l')[0]].map((l, i) => { const s = l.map((q) => D[q]); return { s, r: i ? s[0] : s[2] }; });
    return {
      html: N.rows(L.map((d, i) => ({ sign: sg[i], lead: (w, h) => N.box(N.flex([N.pic(d[0], 104), A.bekers(d[2], { s: 0.8, per: 5 })], 10), w, h, '', `data-nlg-inhoud="${d[0]}=${d[2]}"`), opts: N.numOpts(R, d[2], 3, at[i], 1, 10) })), { avail: 300, leadW: 306 }) + N.rows(T3.map((t, i) => ({ sign: sg[2 + i], opts: N.seat(t.r, R.shuffle(t.s.filter((x) => x !== t.r)), at[2 + i]).map((d) => ({ w: d[1], right: d === t.r, html: (w, h) => N.box(N.colm([N.pic(d[0], h - 88), A.bekers(d[2], { s: 0.66, per: 5 })], 4), w, h, '', `data-nlg-inhoud="${d[0]}=${d[2]}"`) })) })), { avail: 378, first: 2 }),
      say: N.zeg(sg, L.map((d) => `Hoeveel bekers water gingen er in ${d[1]}?`).concat(['Tel de bekers. Waar kan het meeste in?', 'Tel de bekers. Waar kan het minste in?'])), key: N.zeg(sg, L.map((d) => `${d[2]} bekers`).concat(T3.map((t) => `${t.r[1]}: ${t.r[2]} bekers`))), meta: { rij: L.map((d) => d[1] + d[2]), drie: T3.map((t) => t.s.map((d) => d[1] + d[2]).join()) },
    };
  },
};

/* ------------------------------------------------------------------ K-849 munten en briefjes (14.1, 14.2) */
const GN = { 1: 'de munt van 1 euro', 2: 'de munt van 2 euro', 5: 'het briefje van 5 euro', 10: 'het briefje van 10 euro' };
const munten = {
  mode: 'munten', title: 'Munten en briefjes: hoeveel euro is het?',
  need: 'Echte munten van 1 en 2 euro en briefjes van 5 en 10 euro om te bekijken, en speelgeld.',
  how: {
    1: 'Bekijk samen echt geld: wat staat erop, welke kleur heeft het, wat is een munt en wat een briefje? De munt van 1 euro is goud aan de rand en zilver in het midden; bij de munt van 2 euro is het andersom. Op het blad zoekt het kind de munt of het briefje dat je noemt.',
    2: 'Leg twee of drie munten en briefjes neer: waarvoor kun je het meeste kopen? Eén munt kan meer waard zijn dan twee andere samen. In de onderste rij schrijft het kind 1 bij het minste geld, 3 bij het meeste en 2 bij het middelste bedrag.',
    3: 'Praat over duur en goedkoop: voor een duur ding heb je meer geld nodig. In de bovenste twee rijen kijkt het kind naar de prijzen. Bij de onderste twee rijen lees je voor wat Beer zegt en kiest het kind een duim.',
  },
  talk: { 1: 'Waar heb je weleens geld gezien? Waarom betalen mensen ook met een pas?', 2: 'Wat kun je kopen voor 1 euro? En voor 10 euro?', 3: 'Wat vind jij duur? Is iets wat groot is altijd duur?' },
  fn(lv, R, ctx) {
    const G = (l, s) => (w, h) => A.beurs(l, w, h, { s }), som = (l) => l.reduce((a, b) => a + b, 0);
    if (lv === 1) {
      const n = 4, sg = N.signsOf(n, ctx, 'mun1'), at = N.spots(n, 3, ctx, 'mun1'), K = R.shuffle([1, 2, 5, 10]);
      return {
        html: N.rows(K.map((k, i) => ({ sign: sg[i], opts: N.seat(k, R.shuffle([1, 2, 5, 10].filter((x) => x !== k)).slice(0, 2), at[i]).map((v) => ({ w: GN[v], right: v === k, html: G([v], 1.42) })) })), { avail: 690 }),
        say: N.zeg(sg, K.map((k) => `Zoek ${GN[k]}.`)), key: N.zeg(sg, K.map((k, i) => `${GN[k]}, het ${plek(at[i], 3)} vak`)), meta: { rij: K.join() },
      };
    }
    if (lv === 2) {
      const sg = N.signsOf(4, ctx, 'mun2'), at = N.spots(3, 2, ctx, 'mun2'), PR = [[[2], [1]], [[5], [2, 2]], [[2, 2], [1, 1, 1]], [[10], [5, 2]], [[2], [1]], [[5], [1, 1, 1]], [[2, 1], [1, 1]], [[10], [5]], [[5, 1], [2, 2, 1]], [[10], [2, 2, 2]], [[2, 2], [2, 1]]], P3 = N.walk(PR.filter((_, i) => i !== 4), 3, ctx, 'mun2', 3), o = N.nthOf(ORD, ctx), dr = N.nthOf([[1, 2, 5], [2, 5, 10], [1, 5, 10], [1, 2, 10]], ctx);
      return {
        html: N.rows(P3.map(([a, b], i) => ({ sign: sg[i], opts: N.seat({ l: a, right: true }, [{ l: b, right: false }], at[i]).map((x) => ({ w: x.l.join('+'), right: x.right, html: G(x.l, 1.02) })) })), { avail: 470 }) + N.rows([{ sign: sg[3], opts: orde(o.map((q) => [q + 1, dr[q]]), (v, w, h) => A.beurs([v], w, h, { s: 1.2 }), (v) => GN[v]) }], { avail: 206, first: 3 }),
        say: N.zeg(sg, P3.map(() => 'Waar ligt het meeste geld?').concat(['Schrijf 1 bij het minste geld, 3 bij het meeste geld en 2 bij het middelste bedrag.'])), key: N.zeg(sg, P3.map(([a, b]) => `${a.join(' en ')} is ${som(a)} euro (het andere vak: ${som(b)} euro)`.replace(/^(\d+) is (\d+) euro/, '$2 euro')).concat([`van links naar rechts ${lijst(o)}`])), meta: { rij: P3.map((p) => p.map((x) => x.join('+')).join('>')), orde: o.map((q) => dr[q]).join() },
      };
    }
    const sg = N.signsOf(4, ctx, 'mun3'), at = N.spots(2, 3, ctx, 'mun3'), ok = N.yesNo(2, ctx, 'mun3'), duur = R.shuffle([true, false]);
    const S = N.many(2, () => { const s = R.shuffle(WAAR).slice(0, 3).sort((a, b) => a[2] - b[2]); return s[0][2] < s[1][2] && s[1][2] < s[2][2] ? s : null; }, (s) => s[0][1] + s[2][1], 'mun3');
    const ZIN = [['Een munt van 2 euro is meer waard dan een munt van 1 euro.', true, [2, 1]], ['Een briefje van 5 euro is meer waard dan een munt van 2 euro.', true, [5, 2]], ['Twee munten zijn altijd meer waard dan één briefje.', false, [1, 1, 5]], ['Voor een briefje van 5 euro krijg ik vijf munten van 1 euro.', true, [5]], ['Een munt van 1 euro is meer waard dan een munt van 2 euro.', false, [1, 2]], ['Een briefje van 10 euro is evenveel waard als twee briefjes van 5 euro.', true, [10]], ['Een briefje van 5 euro is meer waard dan een briefje van 10 euro.', false, [5, 10]], ['Voor een munt van 2 euro krijg ik drie munten van 1 euro.', false, [2]]], Z = ok.map((o, i) => N.walk(ZIN.filter((z) => z[1] === o), 2, ctx, 'mun3z' + o)[i]);
    return {
      html: N.rows(S.map((s, i) => { const r = duur[i] ? s[2] : s[0]; return { sign: sg[i], opts: N.seat(r, R.shuffle(s.filter((x) => x !== r)), at[i]).map((x) => ({ w: x[1], right: x === r, html: (w, h) => N.colm([N.pic(x[0], h - 62), A.prijs(x[2], 104)], 4) })) }; }), { avail: 420 }) + N.rows(Z.map((z, i) => ({ sign: sg[2 + i], lead: (w, h) => N.flex([N.beer(86), A.beurs(z[2], 196, h, { s: 0.84 })], 8), opts: N.thumbs(z[1]) })), { avail: 256, leadW: 300, first: 2 }),
      say: N.zeg(sg, duur.map((d) => (d ? 'Kijk naar de prijzen. Wat is het duurst?' : 'Kijk naar de prijzen. Wat is het goedkoopst?')).concat(Z.map((z) => `Beer zegt: ‘${z[0]}’ Klopt dat?`))), key: N.zeg(sg, S.map((s, i) => `${(duur[i] ? s[2] : s[0])[1]}, ${(duur[i] ? s[2] : s[0])[2]} euro`).concat(Z.map((z) => yn(z[1])))), meta: { rij: S.map((s) => s.map((x) => x[1]).join('<')), zin: Z.map((z) => z[0]) },
    };
  },
};

/* ------------------------------------------------------------------ K-958 routes met pijlen (15.5) */
const ZET = { R: [1, 0], L: [-1, 0], U: [0, -1], D: [0, 1] }, RN = { R: 'rechts', L: 'links', U: 'omhoog', D: 'omlaag' };
const DOEL = [['spring/flower', 'de bloem'], ['spring/tulip', 'de tulp'], ['vegetables/mushroom', 'de paddenstoel'], ['spring/leaf', 'het boomblad'], ['fruits/strawberry', 'de aardbei'], ['spring/butterfly', 'de vlinder']];
/** a field c x r; things = { 'x,y': picture }; blok = squares with a stone */
const veld = (c, r, s, things, stenen = []) => svg(c * s + 6, r * s + 6, Array.from({ length: c * r }, (_, i) => rect(3 + (i % c) * s, 3 + Math.floor(i / c) * s, s, s, { f: (i % c + Math.floor(i / c)) % 2 ? '#EAF5E4' : '#F8FCF6', c: '#8FB98A', w: 1.8 })).join('') + stenen.map(([x, y]) => A.path(`M${3 + (x + 0.16) * s} ${3 + (y + 0.82) * s} Q${3 + (x + 0.12) * s} ${3 + (y + 0.3) * s} ${3 + (x + 0.5) * s} ${3 + (y + 0.24) * s} Q${3 + (x + 0.9) * s} ${3 + (y + 0.34) * s} ${3 + (x + 0.84) * s} ${3 + (y + 0.82) * s} Z`, '#A9B0B6')).join('') + Object.entries(things).map(([k, p]) => { const [x, y] = k.split(',').map(Number); return A.im(p, 3 + x * s + s * 0.09, 3 + y * s + s * 0.09, s * 0.82); }).join(''), `data-nlg-field="${c}x${r}" data-nlg-things="${Object.entries(things).map(([k, p]) => k + '=' + p.split('/')[1]).join(';')}" data-nlg-stones="${stenen.map((q) => q.join(',')).join(';')}"`);
const code = (l, px = 38) => `<div data-nlg-code="${l.join('')}" style="display:flex;gap:3px;line-height:0">${l.map((d) => A.pijl(d, px)).join('')}</div>`;
const loop = (x, y, l) => l.reduce(([a, b], d) => [a + ZET[d][0], b + ZET[d][1]], [x, y]);
/** a wrong row of arrows: it stays on the field, off the stone, and never touches the goal, not even on the way */
const naastDoel = (x, y, l, doel, st, c, r) => l.every((_, i) => { const [a, b] = loop(x, y, l.slice(0, i + 1)); return a >= 0 && b >= 0 && a < c && b < r && !(a === doel.a && b === doel.b) && !(a === st[0] && b === st[1]); });
const BIJ = 'spring/bee';
const route = {
  mode: 'route', title: 'De route van de bij: volg de pijlen',
  need: 'Een tegelveld op de vloer (krijt of tape), pijlen van karton; een programmeerbare vloerrobot mag ook.',
  how: {
    1: 'Maak op de vloer een veld van tegels. Eén kind is de bij, een ander kind legt de pijlen. Elke pijl is één stap. Op het blad zet het kind zijn vinger op de bij, volgt de pijlen in de rij en omcirkelt waar de bij aankomt.',
    2: 'Nu is het andersom: je ziet waar de bij heen wil. Welke rij pijlen brengt haar daar? Volg elke rij pijlen met je vinger: waar komt de bij aan het eind uit? De bij vliegt om de steen heen.',
    3: 'Het kind bedenkt zelf een route en tekent de pijlen in de vakjes, één pijl voor elke stap; er mogen vakjes leeg blijven. De bij vliegt om de stenen heen. Laat een ander kind de route volgen met een vinger: komt de bij aan?',
  },
  talk: { 1: 'Hoe leg je aan de bij uit hoe ze moet vliegen? Welke woorden heb je nodig?', 2: 'Wat gaat er mis bij de andere rij pijlen? Waar komt de bij dan uit?', 3: 'Kan het ook korter? Of met een omweg? Hoeveel pijlen heb je gebruikt?' },
  fn(lv, R, ctx) {
    const stap = (n, c, r, x, y, stop = []) => { const l = []; let a = x, b = y, last = ''; const seen = new Set([x + ',' + y]); for (let i = 0; i < n; i++) { const o = R.shuffle(['R', 'L', 'U', 'D']).filter((d) => { const p = a + ZET[d][0], q = b + ZET[d][1]; return p >= 0 && q >= 0 && p < c && q < r && !seen.has(p + ',' + q) && !stop.some((s) => s[0] === p && s[1] === q); }); if (!o.length) return null; const d = o[0]; l.push(d); a += ZET[d][0]; b += ZET[d][1]; seen.add(a + ',' + b); last = d; } return { l, a, b, seen }; };
    if (lv === 1) {
      const n = 3, sg = N.signsOf(n, ctx, 'rou1'), at = N.spots(n, 3, ctx, 'rou1'), Dn = N.walk(DOEL, 6, ctx, 'rou1', 1);
      const L = N.many(n, (i) => { const c = 4, r = 3, x = R.int(0, 3), y = R.int(0, 2), p = stap(i === 0 ? 2 : 3, c, r, x, y); if (!p) return null; const free = R.shuffle(Array.from({ length: c * r }, (_, q) => [q % c, Math.floor(q / c)]).filter(([a, b]) => !p.seen.has(a + ',' + b))).slice(0, 2), T3 = [Dn[i], Dn[(i + 2) % 6], Dn[(i + 4) % 6]]; return { x, y, p, T3, th: { [`${x},${y}`]: BIJ, [`${p.a},${p.b}`]: T3[0][0], [free[0].join()]: T3[1][0], [free[1].join()]: T3[2][0] } }; }, (q) => q.p.l.join(''), 'rou1');
      return {
        html: N.rows(L.map((q, i) => ({ sign: sg[i], lead: () => N.flex([veld(4, 3, 58, q.th), `<div style="width:120px;display:flex;justify-content:center">${code(q.p.l)}</div>`], 8), opts: N.seat(q.T3[0], [q.T3[1], q.T3[2]], at[i]).map((t) => N.pOpt(t[0], t[1], t === q.T3[0], 84)) })), { avail: 690, leadW: 372 }),
        say: ['Volg de pijlen met je vinger. Elke pijl is één stap. Waar komt de bij aan?'], key: N.zeg(sg, L.map((q) => `bij ${q.T3[0][1]} (${q.p.l.map((d) => RN[d]).join(', ')})`)), meta: { rij: L.map((q) => q.x + ',' + q.y + q.p.l.join('')) },
      };
    }
    if (lv === 2) {
      const n = 3, sg = N.signsOf(n, ctx, 'rou2'), at = N.spots(n, 3, ctx, 'rou2'), Dn = N.walk(DOEL, n, ctx, 'rou2');
      const L = N.many(n, () => { const c = 4, r = 3, x = R.int(0, 3), y = R.int(0, 2), st = [R.int(0, 3), R.int(0, 2)]; if (st[0] === x && st[1] === y) return null; const p = stap(R.int(3, 4), c, r, x, y, [st]); if (!p) return null; const m = p.l.length, bad = []; for (let t = 0; t < 90 && bad.length < 2; t++) { const l = p.l.slice(); for (const k of R.shuffle(l.map((_, q) => q)).slice(0, R.int(1, 2))) l[k] = R.pick(['R', 'L', 'U', 'D'].filter((d) => d !== l[k])); if (bad.some((b) => b.join() === l.join()) || !naastDoel(x, y, l, p, st, c, r)) continue; bad.push(l); } return bad.length === 2 ? { x, y, p, st, bad } : null; }, (q) => q.p.l.join('') + q.x, 'rou2');
      return {
        html: N.rows(L.map((q, i) => ({ sign: sg[i], lead: () => veld(4, 3, 62, { [`${q.x},${q.y}`]: BIJ, [`${q.p.a},${q.p.b}`]: Dn[i][0] }, [q.st]), opts: N.seat({ l: q.p.l, right: true }, q.bad.map((l) => ({ l, right: false })), at[i]).map((o) => ({ w: o.l.map((d) => RN[d]).join(', '), right: o.right, html: (w, h) => `<div data-nlg-code="${o.l.join('')}" style="display:flex;flex-direction:column;gap:3px;line-height:0">${o.l.map((d) => A.pijl(d, 42)).join('')}</div>` })) })), { avail: 690, leadW: 272 }),
        say: N.zeg(sg, Dn.map((d) => `De bij wil naar ${d[1]}. Volg elke rij pijlen, begin bovenaan. Waar komt zij aan het eind uit? Omcirkel de pijlen die haar naar ${d[1]} brengen.`)), key: N.zeg(sg, L.map((q, i) => `het ${plek(at[i], 3)} vak: ${q.p.l.map((d) => RN[d]).join(', ')}`)), meta: { rij: L.map((q) => q.x + ',' + q.y + q.p.l.join('')) },
      };
    }
    const n = 2, sg = N.signsOf(n, ctx, 'rou3'), Dn = N.walk(DOEL, n, ctx, 'rou3'), L = N.many(n, () => { const c = 5, r = 4, cells = R.shuffle(Array.from({ length: c * r }, (_, q) => [q % c, Math.floor(q / c)])), [a, b, ...s] = cells.slice(0, 6); const S = s.slice(0, 4), D = {}, Q = [[...a]]; D[a.join()] = []; while (Q.length) { const [x, y] = Q.shift(); for (const d of ['R', 'D', 'L', 'U']) { const p = x + ZET[d][0], q = y + ZET[d][1], k = p + ',' + q; if (p < 0 || q < 0 || p >= c || q >= r || D[k] || S.some((z) => z.join() === k)) continue; D[k] = D[x + ',' + y].concat(d); Q.push([p, q]); } } const k = D[b.join()]; return k && k.length > 3 && k.length < 7 ? { a, b, S, k } : null; }, (q) => q.a.join() + q.b.join(), 'rou3');
    return {
      html: L.map((q, i) => DO(hoek(sg[i]) + N.colm([veld(5, 4, 56, { [q.a.join()]: BIJ, [q.b.join()]: Dn[i][0] }, q.S), `<div data-nlg-route="${q.k.join('')}" style="display:flex;gap:7px;align-items:center;line-height:0">${svg(50, 50, A.im(BIJ, 2, 2, 46))}${Array.from({ length: 8 }, () => N.wbox('', 52, 52)).join('')}</div>`], 14), `width:${W}px;height:338px`)).join(''),
      say: ['Bedenk een route. De bij vliegt om de stenen heen. Teken de pijlen in de vakjes. Er mogen vakjes leeg blijven.'].concat(N.zeg(sg, Dn.map((d) => `De bij wil naar ${d[1]}.`)).map((s) => s.replace('Rij met', 'Bij'))), key: ['Er zijn meer goede routes. Een van de kortste:'].concat(L.map((q, i) => `Bij ${N.SIGNW[sg[i]]}: ${q.k.map((d) => RN[d]).join(', ')}`)), meta: { rij: L.map((q) => q.a.join() + '>' + q.b.join()) },
    };
  },
};

/* ------------------------------------------------------------------ K-823 beelddiagram en staafdiagram (18.1, 18.2) */
const SETS = [['Welk fruit at de klas?', ['Hoeveel # zijn er gegeten?', 'Hoeveel meer # dan @ zijn er gegeten?'], [['fruits/apple', 'appels', '#D9483B'], ['fruits/banana', 'bananen', '#F2C14E'], ['fruits/pear', 'peren', '#8CC26A'], ['fruits/orange', 'sinaasappels', '#E58A3A']]], ['Hoe komen de kinderen naar school?', ['Hoeveel kinderen komen #?', 'Hoeveel meer kinderen komen er # dan @?'], [['vehicles/bicycle', 'met de fiets', '#D9483B'], ['toys/car', 'met de auto', '#5FA35A'], ['clothing/boots', 'lopend', '#A9743F'], ['vehicles/bus', 'met de bus', '#3F78C8']]], ['Welke dieren zagen we in het park?', ['Hoeveel # zagen we?', 'Hoeveel meer # dan @ zagen we?'], [['spring/bird', 'vogels', '#3F78C8'], ['spring/butterfly', 'vlinders', '#E58A3A'], ['spring/bee', 'bijen', '#F2C14E'], ['spring/ladybug', 'lieveheersbeestjes', '#D9483B']]], ['Welke huisdieren hebben de kinderen?', ['Hoeveel # zijn er?', 'Hoeveel meer # dan @ zijn er?'], [['pets/dog', 'honden', '#A9743F'], ['pets/cat', 'katten', '#E58A3A'], ['pets/fish', 'vissen', '#D9483B'], ['pets/rabbit', 'konijnen', '#C3A3DC']]], ['Waar speelde de klas mee?', ['Hoeveel kinderen speelden #?', 'Hoeveel meer kinderen speelden er # dan @?'], [['toys/ball', 'met de bal', '#D9483B'], ['toys/car', 'met de auto’s', '#5FA35A'], ['toys/blocks', 'met de blokken', '#3F78C8'], ['toys/doll', 'met de poppen', '#E4577E']]], ['Wat vonden we in het bos?', ['Hoeveel # vonden we?', 'Hoeveel meer # dan @ vonden we?'], [['miscellaneous/acorn', 'eikels', '#A9743F'], ['miscellaneous/pinecone', 'dennenappels', '#7A5230'], ['spring/leaf', 'bladeren', '#5FA35A'], ['vegetables/mushroom', 'paddenstoelen', '#E9D9C0']]]];
/** the way to school in the Netherlands: most children walk or cycle, the fewest come by bus */
const gewoon = (S, v) => { const w = S.slice(0, v.length).map((q) => q[1]), hi = w[v.indexOf(Math.max(...v))], bus = w.indexOf('met de bus'); return !w.includes('lopend') && !w.includes('met de fiets') ? true : ['lopend', 'met de fiets'].includes(hi) && (bus < 0 || v[bus] === Math.min(...v)); };
/** what a picture means when it does not show the thing itself */
const uitleg = (S, k) => (S.slice(0, k).some((q) => q[1] === 'lopend') ? ' De laarzen zijn de kinderen die lopen.' : '');
const setOk = (() => { let L = null; return () => L || (L = SETS.filter((s) => s[2].every(([p]) => { try { return !!A.src(p); } catch (e) { return false; } }))); })();
/** a chart with k columns and max cells; fill = 'beeld' (pictures), 'staaf' (coloured), 'leeg' (to colour) */
function grafiek(S, v, max, cw, ch, fill, open) {
  const k = S.length, w = k * (cw + 14) + 40, H = max * ch, h = H + 66; let b = line(34, 6, 34, H + 6, { w: 2.6 }) + line(34, H + 6, w - 2, H + 6, { w: 2.6 });
  for (let i = 1; i <= max; i++) b += txt(16, 6 + H - (i - 0.5) * ch, String(i), Math.min(20, ch * 0.7));
  S.forEach(([p, , f], i) => { const x = 44 + i * (cw + 14); for (let j = 0; j < max; j++) { const y = 6 + H - (j + 1) * ch, on = j < v[i]; if (fill === 'beeld') { if (on) b += A.im(p, x + (cw - ch + 4) / 2, y + 2, ch - 4); } else b += rect(x, y, cw, ch, { f: fill === 'staaf' && on ? f : '#FFFFFF', c: fill === 'staaf' && !on ? '#E4DED2' : '#6E675C', w: fill === 'staaf' && !on ? 1 : 1.8 }); } b += A.im(p, x + (cw - 52) / 2, H + 11, 52); });
  return svg(w, h, b, fill === 'leeg' ? `data-nlg-chart="${open ? 'open' : v.join(',')}" data-nlg-do="1"` : `data-nlg-graph="${v.join(',')}"`);
}
const diagram = {
  mode: 'diagram', title: 'Staafdiagram: tellen en vergelijken',
  need: 'Blokken in vier kleuren om een echt staafdiagram te bouwen.',
  how: {
    1: 'Stel de klas een vraag en laat elk kind een blok op de goede toren leggen: zo ontstaat een echt diagram. Op het blad staat zo’n diagram met plaatjes. Eén plaatje is één kind of één ding. Het kind kijkt welke stapel het hoogst is, en welke het laagst.',
    2: 'Hier maakt het kind zelf het staafdiagram. Het telt bovenaan elke soort plaatje, zet er een streepje bij en kleurt in de kolom evenveel vakjes, van onder naar boven. Daarna beantwoordt het de vragen onder het diagram.',
    3: 'Lees samen eerst het staafdiagram: hoe hoger de staaf, hoe meer. Daarna doen jullie een eigen onderzoek: ieder kind kiest, en voor elk antwoord kleurt het kind één vakje in het lege diagram. Vraag het in een kleine kring van ongeveer tien kinderen.',
  },
  talk: { 1: 'Wat zie je meteen, zonder te tellen? Hoeveel zijn het er in totaal?', 2: 'Hoeveel meer zijn het er? Waar kun je dat zien in het diagram?', 3: 'Wat hebben jullie ontdekt? Wat vraag je de volgende keer?' },
  fn(lv, R, ctx) {
    const [q0, wat, S0] = N.nthOf(setOk(), ctx), S = R.shuffle(S0), pick = (max, k) => N.until(() => { const v = Array.from({ length: k }, () => R.int(1, max)), s = v.slice().sort((a, b) => a - b); if (new Set(v).size !== k || s[k - 1] < max - 1) return null; return gewoon(S, v) ? v : null; }, 'diagram'), popt = (r, w0, at) => N.seat(r, w0, at).map((i) => N.pOpt(S[i][0], S[i][1], i === r, 96));
    const vraag = (v, soort, at, row, sg) => { const k = v.length, idx = v.map((_, i) => i), hi = v.indexOf(Math.max(...v)), lo = v.indexOf(Math.min(...v)); if (soort === 'meest' || soort === 'minst') { const r = soort === 'meest' ? hi : lo; return { row: { sign: sg, opts: popt(r, R.shuffle(idx.filter((i) => i !== r)).slice(0, 2), at) }, say: `Welke ${lv === 1 ? 'stapel plaatjes' : 'staaf'} is het ${soort === 'meest' ? 'hoogst' : 'laagst'}? Omcirkel het plaatje dat eronder staat.`, key: `${S[r][1]} (${v[r]})` }; } const i = R.pick(idx.filter((x) => x !== hi)); if (soort === 'meer') { const d = v[hi] - v[i]; return { row: { sign: sg, lead: (w, h) => N.flex([N.pic(S[hi][0], 72), N.pic(S[i][0], 72)], 6), opts: N.numOpts(R, d, 3, at, 1, 8) }, say: wat[1].replace('#', S[hi][1]).replace('@', S[i][1]), key: `${d} meer (${v[hi]} en ${v[i]})` }; } return { row: { sign: sg, lead: (w, h) => N.pic(S[i][0], Math.min(h, 90)), opts: N.numOpts(R, v[i], 3, at, 1, 8) }, say: wat[0].replace('#', S[i][1]), key: String(v[i]) }; };
    const los = (Q, avail, first = 0) => Q.map((q, i) => N.rows([q.row], { avail: (avail - (Q.length - 1) * 12) / Q.length, leadW: q.row.lead ? 160 : 0, first: first + i })).join('');
    if (lv === 1) {
      const v = pick(6, 3), sg = N.signsOf(3, ctx, 'dia1'), at = N.spots(3, 3, ctx, 'dia1'), Q = ['meest', 'minst', 'tel'].map((s, i) => vraag(v, s, at[i], i, sg[i]));
      return { html: N.box(grafiek(S.slice(0, 3), v, 6, 120, 45, 'beeld'), W, 338, `background:#FFFFFF;border:2.5px solid ${T.tealSoft};border-radius:16px`) + los(Q, 342), say: [q0 + ' Dit is het diagram.' + uitleg(S, 3)].concat(N.zeg(sg, Q.map((q) => q.say))), key: N.zeg(sg, Q.map((q) => q.key)), meta: { set: q0, kolommen: S.slice(0, v.length).map((x) => x[1]), v: v.join() } };
    }
    if (lv === 2) {
      const v = pick(6, 3), sg = N.signsOf(3, ctx, 'dia2'), at = N.spots(2, 3, ctx, 'dia2'), Q = [R.next() < 0.5 ? 'meest' : 'minst', 'meer'].map((s, i) => vraag(v, s, at[i], i, sg[1 + i]));
      const all = R.shuffle(v.flatMap((n, i) => Array(n).fill(i))), per = Math.ceil(all.length / 2), s = Math.min(52, Math.floor((W - 90) / per)), hoop = svg(per * s + 6, 2 * s + 6, all.map((i, j) => A.im(S[i][0], 3 + (j % per) * s, 3 + Math.floor(j / per) * s, s - 4)).join(''), `data-nlg-pile="${v.join(',')}"`);
      return { html: DO(hoek(sg[0]) + N.colm([`<div style="padding-left:40px">${hoop}</div>`, grafiek(S.slice(0, 3), v, 6, 110, 36, 'leeg')], 8), `width:${W}px;height:436px`) + los(Q, 244), say: [`Bij ${N.SIGNW[sg[0]]}: ${q0}${uitleg(S, 3)} Tel elke soort en kleur evenveel vakjes.`].concat(N.zeg(sg.slice(1), Q.map((q) => q.say))), key: [`Bij ${N.SIGNW[sg[0]]}: ${v.map((n, i) => `${S[i][1]} ${n}`).join(', ')}`].concat(N.zeg(sg.slice(1), Q.map((q) => q.key))), meta: { set: q0, kolommen: S.slice(0, v.length).map((x) => x[1]), v: v.join() } };
    }
    const v = pick(7, 4), sg = N.signsOf(3, ctx, 'dia3'), at = N.spots(2, 3, ctx, 'dia3'), Q = [R.next() < 0.5 ? 'tel' : 'minst', 'meer'].map((s, i) => vraag(v, s, at[i], i, sg[i])), E = N.nthOf([['Wat eet je het liefst?', ['fruits/apple', 'fruits/banana', 'fruits/strawberry']], ['Waar speel je het liefst mee?', ['toys/ball', 'toys/car', 'toys/blocks']], ['Welk dier vind je het leukst?', ['pets/dog', 'pets/cat', 'pets/rabbit']], ['Wat vind je het lekkerst op je boterham?', ['At the Supermarket/cheese', 'fruits/banana', 'At the Supermarket/jam']], ['Wat trek je het eerst aan als het koud is?', ['winter/hat', 'winter/mittens', 'winter/coat']]], ctx);
    return { html: N.box(grafiek(S, v, 7, 92, 25, 'staaf'), W, 248, `background:#FFFFFF;border:2.5px solid ${T.tealSoft};border-radius:16px`) + los(Q, 214) + DO(hoek(sg[2]) + grafiek(E[1].map((p) => [p, '', '']), [0, 0, 0], 5, 120, 27, 'leeg', true), `width:${W}px;height:214px`), say: [`${q0} Dit is het staafdiagram.${uitleg(S, 4)}`].concat(N.zeg(sg, Q.map((q) => q.say))).concat([`Bij ${N.SIGNW[sg[2]]}: Vraag aan andere kinderen: ${E[0]} Kleur voor elk antwoord één vakje.`]), key: N.zeg(sg, Q.map((q) => q.key)).concat([`Bij ${N.SIGNW[sg[2]]}: eigen onderzoek`]), meta: { set: q0, kolommen: S.slice(0, v.length).map((x) => x[1]), v: v.join(), eigen: E[0] } };
  },
};

/* ------------------------------------------------------------------ K-886 dag, week en jaar (13.2, 13.3) */
const lucht = (k, w, h) => { const s = Math.min(w, h * 1.35), H = s / 1.35, sky = { ochtend: '#FCE3C4', middag: '#CDE9F7', avond: '#F3B28A', nacht: '#2F3E66' }[k], grond = k === 'nacht' ? '#24452F' : '#9CCB86'; let b = rect(1, 1, s - 2, H - 2, { f: sky, w: 2.4, r: 10 }); const zon = (x, y, r) => circ(x, y, r, { f: '#F2C14E', c: '#C98A1E', w: 2 }) + (k === 'middag' ? Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4; return line(x + (r + 4) * Math.cos(a), y + (r + 4) * Math.sin(a), x + (r + 11) * Math.cos(a), y + (r + 11) * Math.sin(a), { c: '#C98A1E', w: 3 }); }).join('') : ''); b += k === 'ochtend' ? zon(s * 0.22, H * 0.66, H * 0.15) + A.path(`M${s * 0.22} ${H * 0.44} V${H * 0.24} M${s * 0.17} ${H * 0.31} L${s * 0.22} ${H * 0.22} L${s * 0.27} ${H * 0.31}`, 'none', '#C8604A', 3) : k === 'middag' ? zon(s * 0.5, H * 0.32, H * 0.14) : k === 'avond' ? zon(s * 0.8, H * 0.66, H * 0.15) + A.path(`M${s * 0.8} ${H * 0.2} V${H * 0.42} M${s * 0.75} ${H * 0.35} L${s * 0.8} ${H * 0.44} L${s * 0.85} ${H * 0.35}`, 'none', '#8C3B2A', 3) : A.maan(s * 0.7, H * 0.3, H * 0.34) + [[0.18, 0.2], [0.36, 0.4], [0.5, 0.16], [0.88, 0.5]].map(([x, y]) => circ(s * x, H * y, 2.6, { f: '#FFFFFF', c: 'none', w: 0 })).join(''); b += A.path(`M2 ${H * 0.72} Q${s * 0.5} ${H * 0.6} ${s - 2} ${H * 0.72} V${H - 10} Q${s - 2} ${H - 2} ${s - 10} ${H - 2} H10 Q2 ${H - 2} 2 ${H - 10} Z`, grond, T.ink, 1.6); return svg(s, H, b, `data-nlg-dagdeel="${k}"`); };
const DD = ['ochtend', 'middag', 'avond', 'nacht'], DDN = { ochtend: ['de ochtend', 's ochtends'], middag: ['de middag', 's middags'], avond: ['de avond', 's avonds'], nacht: ['de nacht', 's nachts'] };
const WANNEER = [['sover', 'Het kind slaapt. Buiten is het donker.', 'nacht'], ['samling', 'De schooldag begint met de kring.', 'ochtend'], ['saga', 'Vlak voor het slapengaan wordt er voorgelezen.', 'avond'], ['hamtning', 'De school is uit. Het kind wordt opgehaald.', 'middag'], ['mellanmal', 'De kinderen eten fruit in de pauze. Daarna duurt het nog even tot het middageten.', 'ochtend'], ['borsta', 'Het kind poetst zijn tanden en gaat dan slapen.', 'avond'], ['sandlada', 'Na schooltijd spelen de kinderen in de zandbak.', 'middag']];
const seizoen = (k, px) => { const p = px / 100, kr = { lente: '#F7C6D6', zomer: '#6DB06A', herfst: '#E58A3A', winter: 'none' }[k]; let b = rect(1, 1, px - 2, px - 2, { f: { lente: '#E9F6E2', zomer: '#D9F0FA', herfst: '#FBEBD3', winter: '#E6EEF5' }[k], w: 2.2, r: 10 }) + rect(3, px * 0.82, px - 6, px * 0.15, { f: k === 'winter' ? '#FFFFFF' : '#9CCB86', c: 'none', w: 0 }) + A.path(`M${45 * p} ${84 * p} L${47 * p} ${50 * p} L${30 * p} ${34 * p} M${47 * p} ${56 * p} L${68 * p} ${32 * p} M${48 * p} ${50 * p} L${50 * p} ${22 * p} M${54 * p} ${84 * p} L${52 * p} ${50 * p}`, 'none', '#8E5F31', 6 * p); if (k !== 'winter') b += [[34, 34, 16], [52, 24, 17], [68, 36, 16], [50, 42, 17]].map(([x, y, r]) => circ(x * p, y * p, r * p, { f: kr, c: { lente: '#D98AA5', zomer: '#3E7E46', herfst: '#B4602A' }[k], w: 1.6 })).join(''); if (k === 'winter') b += [[20, 20], [80, 24], [70, 60], [18, 58], [88, 70], [34, 12]].map(([x, y]) => circ(x * p, y * p, 3 * p, { f: '#FFFFFF', c: '#9DB4C6', w: 1.2 })).join(''); if (k === 'herfst') b += [[24, 80], [70, 86], [82, 66], [38, 90]].map(([x, y]) => A.ell(x * p, y * p, 5 * p, 3 * p, '#D9483B', '#8C3B2A', 1.2)).join(''); if (k === 'lente') b += [[20, 82], [78, 84]].map(([x, y]) => circ(x * p, y * p, 4 * p, { f: '#F2C14E', c: '#B4752A', w: 1.2 }) + line(x * p, (y + 4) * p, x * p, (y + 11) * p, { c: '#3E7E46', w: 2 })).join(''); if (k === 'zomer') b += circ(84 * p, 16 * p, 9 * p, { f: '#F2C14E', c: '#C98A1E', w: 1.8 }); return svg(px, px, b, `data-nlg-seizoen="${k}"`); };
const SZ = ['lente', 'zomer', 'herfst', 'winter'], DAG = ['maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag', 'zondag'], DK = ['ma', 'di', 'wo', 'do', 'vr', 'za', 'zo'];
const dagkaart = (i, px = 74, wit = false) => svg(px, px * 0.8, rect(2, 2, px - 4, px * 0.8 - 4, { f: i > 4 && !wit ? '#FFF3D6' : '#FFFFFF', c: T.teal, w: 2.4, r: 9 }) + txt(px / 2, px * 0.42, DK[i], Math.round(px * 0.4)), `data-nlg-dag="${i}"`);
const dagritme = {
  mode: 'dagritme', title: 'Dagritme, weekritme en jaarritme',
  need: 'Dagritmekaarten en de weekkalender van de klas.',
  how: {
    1: 'Vertel een dag van opstaan tot slapen en laat de kinderen mee uitbeelden. Bekijk samen de vier plaatjes: de zon komt op, de zon staat hoog, de zon gaat onder, de maan schijnt. Lees dan de vraag van elke rij voor. Het kind omcirkelt het goede deel van de dag.',
    2: 'In de eerste rij zet het kind de delen van de dag op volgorde. Begin bij de ochtend. Daaronder kijkt het naar vandaag, de dag met de rode rand, en zoekt het gisteren of morgen. Zeg samen eerst de dagen van de week op.',
    3: 'Na zondag begint de week opnieuw bij maandag, en na de winter komt weer de lente. In de eerste twee rijen zoekt het kind de dag die ontbreekt of die volgt. Daaronder zet het de seizoenen op volgorde en luistert het naar een zin van Beer.',
  },
  talk: { 1: 'Wat doe jij ’s avonds? Wie werkt er ’s nachts?', 2: 'Wat deed je gisteren? Wat ga je morgen doen?', 3: 'In welk seizoen ben jij jarig? Hoe zie je buiten welk seizoen het is?' },
  fn(lv, R, ctx) {
    const v0 = R.int(0, 40);
    if (lv === 1) {
      const n = 4, sg = N.signsOf(n, ctx, 'dgr1'), at = N.spots(n, 3, ctx, 'dgr1'), Q = N.until(() => { const s = R.shuffle(WANNEER).slice(0, n); return new Set(s.map((x) => x[2])).size > 2 ? s : null; }, 'dagritme');
      return {
        html: N.rows(Q.map((q, i) => ({ sign: sg[i], lead: fitScene(q[0], v0 + i, 180), opts: N.seat(q[2], R.shuffle(DD.filter((x) => x !== q[2])).slice(0, 2), at[i]).map((k) => ({ w: DDN[k][0], right: k === q[2], html: (w, h) => lucht(k, w - 4, h - 4) })) })), { avail: 690, leadW: 186 }),
        say: N.zeg(sg, Q.map((q) => `${q[1]} Welk deel van de dag is het?`)), key: N.zeg(sg, Q.map((q) => DDN[q[2]][0])), meta: { rij: Q.map((q) => q[0]) },
      };
    }
    if (lv === 2) {
      const sg = N.signsOf(4, ctx, 'dgr2'), at = N.spots(3, 3, ctx, 'dgr2'), o = N.nthOf([[2, 0, 3, 1], [1, 3, 0, 2], [3, 1, 2, 0], [2, 3, 1, 0], [1, 2, 0, 3], [3, 0, 2, 1]], ctx), t = N.walk([1, 2, 3, 4, 5], 3, ctx, 'dgr2', 1), wh = R.shuffle([1, -1, R.pick([1, -1])]);
      const strook = (i) => svg(294, 62, DK.map((k, j) => `<g transform="translate(${j * 42} 0)">${rect(2, 8, 38, 46, { f: j > 4 ? '#FFF3D6' : '#FFFFFF', c: T.teal, w: 2, r: 7 })}${txt(21, 32, k, 18)}${j === i ? rect(1, 5, 40, 52, { f: 'none', c: C.red, w: 4, r: 8 }) : ''}</g>`).join(''), `data-nlg-weekstrook="${i}"`);
      return {
        html: N.rows([{ sign: sg[0], opts: o.map((q) => ({ w: DDN[DD[q]][0], order: q + 1, html: (w, h) => N.colm([lucht(DD[q], w - 4, h - 66), `<span data-vk-numbox="1">${N.wbox(q + 1, 52, 52)}</span>`], 8) })) }], { avail: 212 }) + N.rows(t.map((d, i) => ({ sign: sg[1 + i], lead: () => strook(d), opts: N.seat(d + wh[i], R.shuffle([d - wh[i], d, d + 2 * wh[i]].filter((x) => x >= 0 && x < 7 && x !== d + wh[i])).slice(0, 2), at[i]).map((x) => ({ w: DAG[x], right: x === d + wh[i], html: () => dagkaart(x, 76, true) })) })), { avail: 460, leadW: 300, first: 1 }),
        say: [`Rij met ${N.SIGNW[sg[0]]}: Wat komt eerst? Schrijf 1 bij de ochtend. Schrijf dan 2, 3 en 4.`].concat(N.zeg(sg.slice(1), t.map((d, i) => `Vandaag is het ${DAG[d]}. ${wh[i] > 0 ? 'Welke dag is het morgen?' : 'Welke dag was het gisteren?'}`))), key: [`Rij met ${N.SIGNW[sg[0]]}: van links naar rechts ${lijst(o)}`].concat(N.zeg(sg.slice(1), t.map((d, i) => DAG[d + wh[i]]))), meta: { orde: o.join(), dag: t.map((d, i) => d + (wh[i] > 0 ? '+' : '-')) },
      };
    }
    const sg = N.signsOf(4, ctx, 'dgr3'), at = N.spots(2, 3, ctx, 'dgr3'), t = N.nthOf([4, 5, 3, 6, 2], ctx), gat = R.int(1, 3), nx = N.nthOf([5, 6, 4, 6, 5], ctx), rij = [0, 1, 2, 3, 4].map((x) => (t + x) % 7), m = rij[gat], v = (nx + 1) % 7, o = N.nthOf([[2, 0, 3, 1], [1, 3, 0, 2], [3, 1, 2, 0], [2, 3, 1, 0], [1, 2, 0, 3], [3, 0, 2, 1]], ctx);
    const ZIN = [['Na de winter komt de lente.', true], ['Na zondag komt maandag.', true], ['Na de zomer komt de lente.', false], ['Een week heeft zeven dagen.', true], ['Als het vandaag vrijdag is, was het gisteren zaterdag.', false], ['Na de nacht komt een nieuwe ochtend.', true], ['In de herfst vallen er veel bladeren van de bomen.', true], ['Een week duurt langer dan een jaar.', false], ['Morgen is al voorbij.', false], ['Na de middag komt de ochtend van dezelfde dag.', false]], ok = N.no(ctx) % 2 === 1, z = N.nthOf(ZIN.filter((q) => q[1] === ok), ctx);
    const strk = (l, g) => `<div data-nlg-dagen="${l.map((x, i) => (i === g ? '_' : x)).join(',')}" style="display:flex;gap:5px;line-height:0">${l.map((x, i) => (i === g ? svg(60, 48, rect(2, 2, 56, 44, { f: '#FFFFFF', c: C.red, w: 2.6, r: 9, dash: '6 5' })) : dagkaart(x, 60))).join('')}</div>`;
    const dopt = (r, a, not) => N.seat(r, R.shuffle([0, 1, 2, 3, 4, 5, 6].filter((x) => x !== r && !not.includes(x))).slice(0, 2), a).map((x) => ({ w: DAG[x], right: x === r, html: () => dagkaart(x, 68, true) }));
    return {
      html: N.rows([{ sign: sg[0], lead: () => strk(rij, gat), opts: dopt(m, at[0], rij) }, { sign: sg[1], lead: () => strk([(nx + 5) % 7, (nx + 6) % 7, nx, v].slice(0, 4), 3), opts: dopt(v, at[1], [nx, (nx + 6) % 7, (nx + 5) % 7]) }], { avail: 274, leadW: 330 }) + N.rows([{ sign: sg[2], opts: o.map((q) => ({ w: SZ[q], order: q + 1, html: (w, h) => N.colm([seizoen(SZ[q], Math.min(w - 8, h - 68)), `<span data-vk-numbox="1">${N.wbox(q + 1, 52, 52)}</span>`], 8) })) }], { avail: 256, first: 2 }) + N.rows([{ sign: sg[3], lead: (w, h) => N.beer(Math.min(h, 100)), opts: N.thumbs(z[1]) }], { avail: 130, leadW: 200, first: 3 }),
      say: N.zeg(sg, ['Welke dag ontbreekt er?', 'Welke dag komt daarna?', 'We beginnen bij de lente. Schrijf 1 bij de lente. Schrijf dan 2, 3 en 4 bij de seizoenen die daarna komen.', `Beer zegt: ‘${z[0]}’ Klopt dat?`]), key: N.zeg(sg, [DAG[m], DAG[v], `van links naar rechts ${lijst(o)} (lente, zomer, herfst, winter)`, yn(z[1])]), meta: { rij: rij.join() + '-' + gat, na: String(nx), orde: o.join(), zin: z[0] },
    };
  },
};

module.exports = { PAGES: { 'K-820': getal, 'K-955': omons, 'K-956': meten, 'K-180': lijf, 'K-727': inh, 'K-849': munten, 'K-958': route, 'K-823': diagram, 'K-886': dagritme }, lucht, meetrij };
