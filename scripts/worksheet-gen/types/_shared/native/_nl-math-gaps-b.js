/**
 * _nl-math-gaps-b.js: meten, tijd en geld voor groep 1-2 (batch nl-math-gaps, 2026-12-22): K-133 to K-139.
 * SLO aanbodsdoelen jonge kind JK.K.REK.9.1 to 9.4, 10.6, 12.1, 12.5, 12.6, 13.5 to 13.9, 14.4 and 14.5.
 */
'use strict';
const N = require('./_nl-math-gaps-kit.js');
const { A, T, W } = N;
const { svg, txt, line, rect, circ, C } = A;
const PA = require('./_sv-p-themes-art.js');
/** a class scene in a rounded frame (h = 3/4 w) */
const scene = (id, w, h, v) => N.box(A.TAFREEL[id] ? A.tafreel(id, w, h, v) : PA.scene(id, w, h, v), w, h, 'border-radius:12px;overflow:hidden');
const fitScene = (id, v, max = 210) => (w, h) => { const q = Math.min(w, max, Math.floor(((h - 6) * 4) / 3)); return scene(id, q, Math.floor(q * 0.75), v); };
const thumb = (sg, z, ok, lead) => ({ sign: sg, lead, opts: N.thumbs(ok) });
const tel = (n) => ['nul', 'één', 'twee', 'drie', 'vier', 'vijf', 'zes', 'zeven', 'acht', 'negen', 'tien'][n];
const yn = (ok) => (ok ? 'dat klopt, duim omhoog' : 'dat klopt niet, duim omlaag');
const plek = (at, k) => (k === 2 ? ['linker', 'rechter'] : ['linker', 'middelste', 'rechter'])[at];

/* ------------------------------------------------------------------ K-133 welk kleed is het grootst (9.1 to 9.4) */
const R0 = (w, h, x = 0, y = 0) => Array.from({ length: w * h }, (_, i) => [x + (i % w), y + Math.floor(i / w)]);
const KLEED = { 6: [R0(6, 1), R0(3, 2), R0(2, 1).concat(R0(2, 2, 0, 1))], 4: [R0(4, 1), R0(2, 2), R0(3, 1).concat(R0(1, 1, 0, 1))], 8: [R0(4, 2), R0(4, 1).concat(R0(2, 2, 0, 1)), R0(2, 1).concat(R0(3, 2, 0, 1))], 9: [R0(3, 3), R0(5, 1).concat(R0(4, 1, 0, 1)), R0(3, 2).concat(R0(3, 1, 1, 2))], 12: [R0(4, 3), R0(6, 2)], 5: [R0(5, 1), R0(3, 1).concat(R0(2, 1, 0, 1)), R0(3, 1).concat(R0(1, 2, 1, 1))], 10: [R0(5, 2), R0(4, 1).concat(R0(3, 2, 0, 1))], 3: [R0(3, 1), R0(2, 1).concat(R0(1, 1, 0, 1))] };
const KLEUR = ['#F2C14E', '#7FB9E6', '#F09A8C', '#8CC98A', '#C3A3DC'];
const kleedOp = (cells, f, s) => (w, h) => { const c = Math.max(...cells.map((q) => q[0])) + 1, r = Math.max(...cells.map((q) => q[1])) + 1; return A.kleed(cells, Math.min(s, (w - 8) / c, (h - 8) / r), { f }); };
const kleed = {
  mode: 'kleed', title: 'Welk kleed is groter? Oppervlakte vergelijken',
  need: 'Vellen papier of vierkante kaartjes van gelijke grootte, twee doeken of vloerkleden.',
  how: {
    1: 'Leg twee doeken in de kring. Op welk doek kunnen de meeste kinderen zitten? Leg de doeken op elkaar of bedek ze met vellen papier. Op het blad zijn de kleden van gelijke tegels gemaakt. Let op: het langste kleed is niet altijd het grootst.',
    2: 'Bedek eerst drie dienbladen met vierkante kaartjes en zet ze op volgorde. Op het blad telt het kind de tegels en schrijft 1 bij het kleinste kleed, 3 bij het grootste en 2 bij het kleed dat ertussen zit.',
    3: 'Bedek eerst een dienblad met kaartjes en laat een stuk open. Hoeveel passen er nog bij? Op het blad telt het kind de lege plekken met de stippellijn. Bij de onderste twee rijen kijkt het of twee kleden even groot zijn, ook als ze een andere vorm hebben.',
  },
  talk: { 1: 'Welke tafel in de klas is het grootst? Hoe kun je dat uitzoeken? Wat past er niet op een klein kleed?', 2: 'Welk kleed is langer? Is het dan ook groter? Leg het uit.', 3: 'Hoe kunnen twee kleden er anders uitzien en toch even groot zijn? Leg het na met tegels.' },
  fn(lv, R, ctx) {
    const col = R.shuffle(KLEUR), at3 = (i, j) => col[(i + j * 2) % 5];
    if (lv === 1) {
      const n = 4, sg = N.signsOf(n, ctx, 'kleed1'), at = N.spots(n, 2, ctx, 'kleed1'), big = [true, true, false, false];
      const PR = N.walk([[4, 6], [5, 8], [6, 9], [5, 9], [6, 10], [4, 9], [6, 12], [8, 12], [3, 6], [4, 8]], n, ctx, 'kleed1');
      const L = PR.map(([a, b]) => ({ a, b, sa: R.next() < 0.7 ? KLEED[a][0] : R.pick(KLEED[a]), sb: R.next() < 0.6 ? KLEED[b][KLEED[b].length > 2 ? 2 : 0] : R.pick(KLEED[b]) }));
      return {
        html: N.rows(L.map((x, i) => { const g = { w: String(x.b), right: big[i], c: x.sb }, k = { w: String(x.a), right: !big[i], c: x.sa }, [q, r] = big[i] ? [g, k] : [k, g]; return { sign: sg[i], opts: N.seat(q, [r], at[i]).map((o, j) => ({ ...o, html: kleedOp(o.c, at3(i, j), 38) })) }; }), { avail: 690 }),
        say: N.zeg(sg, big.map((b) => (b ? 'Welk kleed is het grootst?' : 'Welk kleed is het kleinst?'))), key: N.zeg(sg, L.map((x, i) => `het ${plek(at[i], 2)} kleed (${big[i] ? x.b : x.a} tegels; het andere heeft er ${big[i] ? x.a : x.b})`)), meta: { rij: L.map((x) => `${x.a}<${x.b}`) },
      };
    }
    if (lv === 2) {
      const n = 3, sg = N.signsOf(n, ctx, 'kleed2'), S = N.walk([[3, 5, 8], [4, 6, 9], [4, 5, 9], [5, 6, 8], [3, 6, 10], [5, 8, 12], [6, 9, 12], [4, 8, 10]], n, ctx, 'kleed2'), O = N.walk([[0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]], n, ctx, 'kleed2o', 2);
      return {
        html: N.rows(S.map((s, i) => ({ sign: sg[i], opts: O[i].map((q, j) => ({ w: String(s[q]), order: q + 1, html: (w, h) => N.colm([N.box(kleedOp(R.pick(KLEED[s[q]]), at3(i, j), 34)(w, h - 70), w, h - 70), `<span data-vk-numbox="1">${N.wbox(q + 1, 52, 52)}</span>`], 6) })) })), { avail: 690 }),
        say: ['Schrijf 1 bij het kleinste kleed, 3 bij het grootste kleed en 2 bij het kleed dat ertussen zit.'], key: N.zeg(sg, S.map((s, i) => `van links naar rechts ${O[i].map((q) => q + 1).join(', ')} (${O[i].map((q) => s[q]).join(', ')} tegels)`)), meta: { rij: S.map((s, i) => O[i].map((q) => s[q]).join('/')) },
      };
    }
    const n = 2, sg = N.signsOf(4, ctx, 'kleed3'), at = N.spots(n, 3, ctx, 'kleed3'), G = N.walk([[4, 3], [5, 2], [3, 3], [4, 2], [5, 3], [6, 2]], n, ctx, 'kleed3'), op = N.walk([2, 3, 4, 5], n, ctx, 'kleed3o', 1), ok = N.yesNo(2, ctx, 'kleed3');
    const L = G.map(([w, h], i) => { const c = R0(w, h), k = op[i], kind = R.int(0, 1), o = kind ? c.slice(-k) : c.filter(([x, y]) => x >= w - Math.ceil(k / h)).sort((a, b) => b[1] - a[1] || b[0] - a[0]).slice(0, k); return { c, o, k: o.length, w, h }; });
    const Z = ok.map((g, i) => { const [a, b] = g ? N.walk([[6, 6], [8, 8], [9, 9], [4, 4], [5, 5]], 2, ctx, 'kleed3e')[i] : N.walk([[6, 8], [8, 10], [5, 6], [9, 8], [4, 6]], 2, ctx, 'kleed3u')[i], x = R.shuffle(KLEED[a].slice()), y = a === b ? x[1] : R.pick(KLEED[b]); return { a, b, s: [x[0], y] }; });
    return {
      html: N.rows(L.map((x, i) => ({ sign: sg[i], lead: (w, h) => A.kleed(x.c, Math.min(34, (h - 8) / x.h), { f: col[i], open: x.o }), opts: N.numOpts(R, x.k, 3, at[i], 1, 8) })).concat(Z.map((z, i) => ({ sign: sg[2 + i], lead: (w, h) => N.flex(z.s.map((s, j) => N.box(kleedOp(s, at3(i + 2, j), 28)(156, h), 158, h)), 8), opts: N.thumbs(ok[i]) }))), { avail: 690, leadW: 330 }),
      say: N.zeg(sg, L.map(() => 'Het kleed is nog niet af. Hoeveel tegels passen er nog bij?').concat(Z.map(() => 'Zijn deze twee kleden even groot?'))), key: N.zeg(sg, L.map((x) => `${x.k} tegels`).concat(Z.map((z, i) => (ok[i] ? `ja, duim omhoog: allebei ${z.a} tegels` : `nee, duim omlaag: ${z.a} en ${z.b} tegels`)))), meta: { rij: L.map((x) => `${x.w}x${x.h}-${x.k}`).concat(Z.map((z) => `${z.a}=${z.b}`)) },
    };
  },
};

/* ------------------------------------------------------------------ K-134 hoog glas, breed glas (10.6) */
const VAT = { hoog: 'het hoge glas', breed: 'de brede bak', glas: 'het gewone glas', pot: 'de pot', schaal: 'de schaal', bak: 'de rechte bak' };
const U = 118;
/** the water of n cups in a vessel; one cup is the same everywhere on the page */
const CUP = 0.036, inhoud = (k, n, u = U, o = {}) => A.water(k, A.levelFor(k, n * CUP), u, o);
const kan = (k, n) => n * CUP <= A.volume(k) * 0.93;
const glas = {
  mode: 'glas', title: 'Hoog glas, breed glas: waar zit het meeste in?',
  need: 'Een bak water of zand, een beker om mee te scheppen, een hoog smal glas en een lage brede bak van doorzichtig plastic, een handdoek.',
  how: {
    1: 'Giet in de kring in een hoog glas en in een lage bak evenveel bekers water en tel hardop mee. Waar zit het meeste in? Veel kinderen wijzen naar het hoge glas. Soms klopt dat en soms niet: het hoogste water is niet altijd het meeste water. Giet het terug en tel nog eens. Op het blad telt het kind de bekers die in elk glas gingen en omcirkelt dan het glas met het meeste water. Is het evenveel, dan omcirkelt het de twee gelijke strepen in het midden.',
    2: 'Giet het water van een hoog glas over in een brede bak. Is het nu meer, minder of nog evenveel? Doe het echt voor. Op het blad giet een kind water over, van links naar rechts, en zegt er iets over. Soms komt er een volle beker bij: die staat dan boven de pijl. Klopt het, dan de duim omhoog.',
    3: 'Tel in de bovenste twee rijen de bekers. Daarna gaat het blad mee naar de watertafel. Het kind kleurt eerst op de rij met het denkwolkje hoeveel bekers er volgens het kind in gaan, meet dan met water of zand, en kleurt op de rij met de beker hoeveel het er waren. Verkeerd gedacht is niet erg.',
  },
  talk: { 1: 'Waarom staat het water in het hoge glas zo hoog? Hoe kun je zeker weten dat het evenveel is?', 2: 'Hoe kun je laten zien dat het nog evenveel is? Wat gebeurt er als je het teruggiet?', 3: 'Waar ging het meeste in? Klopte het met wat je dacht? Waarom was het anders?' },
  fn(lv, R, ctx) {
    const keys = Object.keys(VAT), v0 = R.int(0, 40), who = [0, 1, 2, 3].map((i) => N.kidName(v0 + i));
    if (lv === 1) {
      const n = 4, sg = N.signsOf(n, ctx, 'glas1'), kind = N.nthOf([[0, 1, 2, 1], [1, 0, 1, 2], [2, 1, 0, 1], [1, 2, 1, 0], [0, 1, 1, 2], [2, 0, 1, 1], [0, 2, 1, 0], [2, 1, 0, 2]], ctx);
      // on every page the tall glass has the most once and has the least once: "tall is never the most" would be a false rule
      const hoogWint = R.shuffle([true, false, R.next() < 0.5]).slice(0, kind.filter((k) => k !== 1).length), wint = kind.map((k) => (k === 1 ? null : hoogWint.shift())); if (new Set(wint.filter((x) => x !== null)).size < 2) { const j = wint.lastIndexOf(wint.find((x) => x !== null)); wint[j] = !wint[j]; }
      const L = N.many(n, (i) => { const [a, b] = R.shuffle(['hoog', R.pick(['breed', 'schaal', 'bak'])]), t = R.int(1, 4), d = R.int(1, 2), x = kind[i] === 0 ? t + d : t, y = kind[i] === 2 ? t + d : t; if (!kan(a, x) || !kan(b, y)) return null; if (kind[i] !== 1 && ((kind[i] === 0 ? a : b) === 'hoog') !== wint[i]) return null; return { a, b, x, y }; }, (x) => `${x.a}${x.b}${x.x}${x.y}`, 'glas1');
      const vat = (k, q) => (w, h) => N.colm([N.box(inhoud(k, q, h - 50), w, h - 40), A.bekers(q, { s: q > 5 ? 0.68 : 0.8, per: 6 })], 6);
      return {
        html: N.rows(L.map((x, i) => ({ sign: sg[i], opts: [{ w: VAT[x.a], right: kind[i] === 0, html: vat(x.a, x.x) }, { w: 'evenveel', right: kind[i] === 1, html: (w, h) => A.same(Math.min(96, h)) }, { w: VAT[x.b], right: kind[i] === 2, html: vat(x.b, x.y) }] })), { avail: 690 }),
        say: ['Onder elk glas zie je hoeveel bekers water erin gingen. Waar zit het meeste water in? Of is het evenveel?'], key: N.zeg(sg, L.map((x, i) => (kind[i] === 1 ? `evenveel, ${x.x} en ${x.y}: omcirkel de twee strepen` : `${VAT[kind[i] ? x.b : x.a]} (${Math.max(x.x, x.y)} bekers; in ${VAT[kind[i] ? x.a : x.b]} ${Math.min(x.x, x.y) === 1 ? 'zit er 1' : `zitten er ${Math.min(x.x, x.y)}`})`))), meta: { rij: L.map((x) => `${x.a}${x.x}/${x.b}${x.y}`) },
      };
    }
    if (lv === 2) {
      const n = 4, sg = N.signsOf(n, ctx, 'glas2'), ok = N.yesNo(n, ctx, 'glas2'), extra = R.shuffle([0, 0, 0, 1]);
      const L = N.many(n, (i) => { const [a, b] = R.shuffle(keys).slice(0, 2), q = R.int(2, 5), e = extra[i]; if (!kan(a, q) || !kan(b, q + e)) return null; const la = A.levelFor(a, q * CUP) * A.SHAPE[a].h, lb = A.levelFor(b, (q + e) * CUP) * A.SHAPE[b].h; if (Math.abs(la - lb) < 0.12) return null; const zin = e ? (ok[i] ? 'Nu is het meer water.' : 'Het is nog evenveel water.') : ok[i] ? 'Het is nog evenveel water.' : lb > la ? 'Nu is het meer water.' : 'Nu is het minder water.'; return { a, b, q, e, zin }; }, (x) => x.a + x.b, 'glas2');
      const giet = (e) => svg(84, 104, (e ? A.g(24, 2, 0.9, A.beker(0, 0, 1)) : '') + A.path('M8 66 Q42 44 70 62 M56 48 L72 63 L52 70', 'none', T.ink, 4), `data-nlg-pour="${e}"`);
      return {
        html: N.rows(L.map((x, i) => ({ sign: sg[i], lead: (w, h) => N.flex([N.kid(v0 + i, 68), N.box(inhoud(x.a, x.q, 104), 116, h), giet(x.e), N.box(inhoud(x.b, x.q + x.e, 104), 116, h)], 2), opts: N.thumbs(ok[i]) })), { avail: 690, leadW: 410 }),
        say: N.zeg(sg, L.map((x, i) => `${who[i]} giet al het water over${x.e ? ' en doet er nog een volle beker bij' : ''}. ${who[i]} zegt: ‘${x.zin}’ Klopt dat?`)), key: N.zeg(sg, L.map((x, i) => `${yn(ok[i])}; ${x.e ? 'er kwam een beker bij, dus het is meer' : 'er kwam niets bij en er ging niets af, dus het is evenveel'}`)), meta: { rij: L.map((x, i) => `${x.a}>${x.b}${x.e}${ok[i] ? 'j' : 'n'}`) },
      };
    }
    const n = 2, sg = N.signsOf(4, ctx, 'glas3'), at = N.spots(n, 3, ctx, 'glas3'), top = R.int(0, 1);   // the row in which the tall glass has the most
    const L = N.many(n, (i) => { const t = R.int(2, i === top ? 3 : 4), V = R.shuffle(keys).slice(0, 3); if (!V.includes('hoog') || (V[at[i]] === 'hoog') !== (i === top)) return null; const q = V.map((_, j) => (j === at[i] ? t + 1 : j === (at[i] + 1) % 3 ? t : R.int(Math.max(1, t - 1), t))); if (i === top) return V.every((k, j) => kan(k, q[j])) ? { V, q } : null; return V.every((k, j) => kan(k, q[j])) && A.levelFor('hoog', q[V.indexOf('hoog')] * CUP) > A.levelFor(V[at[i]], (t + 1) * CUP) * A.SHAPE[V[at[i]]].h ? { V, q } : null; }, (x) => x.V.join() + x.q.join(), 'glas3');
    const ding = N.walk([['kitchen tools/bowl', 'kom', 'een echte kom'], ['kitchen tools/pot', 'pan', 'een echte pan'], ['nlg:pot', 'pot', 'een doorzichtige plastic pot'], ['nlg:emmer', 'zandemmertje', 'een leeg zandemmertje'], ['nlg:kan', 'kan', 'een echte kan']], 2, ctx, 'glas3d'), denk = svg(48, 42, A.path('M12 30 C0 30 0 16 11 16 C11 4 29 4 31 13 C44 11 46 30 33 30 Z', '#FFFFFF', T.ink, 2.4) + circ(11, 36, 3, { f: '#FFFFFF' }) + circ(5, 40, 1.6, { f: '#FFFFFF' })), meet = svg(48, 42, A.beker(4, 2, 1));
    const verslag = (d, s) => `<div data-dk-box style="display:flex;gap:10px;align-items:center;width:${W}px;height:142px;box-sizing:border-box;border:2.5px solid ${T.tealSoft};border-radius:16px;padding:8px;background:#FFFFFF">${N.svgSign(s, 50)}${N.pic(d[0], 108)}<div style="display:flex;flex-direction:column;gap:14px">${[denk, meet].map((x) => N.flex([x, N.rings(8, 42)], 8)).join('')}</div></div>`;
    return {
      html: N.rows(L.map((x, i) => ({ sign: sg[i], opts: x.V.map((k, j) => ({ w: VAT[k], right: j === at[i], html: (w, h) => N.colm([N.box(inhoud(k, x.q[j], h - 50), w, h - 40), A.bekers(x.q[j], { s: 0.8, per: 5 })], 6) })) })), { avail: 372 }) + ding.map((d, i) => verslag(d, sg[2 + i])).join(''),
      say: N.zeg(sg, L.map(() => 'Tel de bekers. Waar zit het meeste water in?').concat(ding.map((d) => `Zet ${d[2]} klaar. Hoeveel bekers passen erin? Kleur eerst wat je denkt. Meet dan en kleur wat het echt is.`))), key: N.zeg(sg, L.map((x, i) => `${VAT[x.V[at[i]]]} (${x.q.join(', ').replace(/, (\d+)$/, ' en $1')})`).concat(ding.map(() => 'eigen meting; gaan er meer dan acht bekers in, neem dan een grotere beker'))), meta: { rij: L.map((x) => x.V.map((k, j) => k + x.q[j]).join('/')), ding: ding.map((d) => d[1]) },
    };
  },
};

/* ------------------------------------------------------------------ K-135 wegen met handen en balans (12.1, 12.5, 12.6) */
/** a thing, its name, about how many grams (only pairs that differ by a factor of two or more are used) */
const GEW = [['toys/balloon', 'de ballon', 3], ['spring/leaf', 'het boomblad', 1], ['accessories/sock', 'de sok', 25], ['classroom/pencil', 'het potlood', 6], ['fruits/strawberry', 'de aardbei', 15], ['toys/dice', 'de dobbelsteen', 5], ['classroom/eraser', 'de gum', 15], ['vegetables/carrot', 'de wortel', 75], ['fruits/apple', 'de appel', 160], ['fruits/orange', 'de sinaasappel', 200], ['classroom/book', 'het boek', 450], ['vegetables/pumpkin', 'de pompoen', 2500], ['tools/hammer', 'de hamer', 500], ['clothing/boots', 'de laarzen', 1000], ['fruits/lemon', 'de citroen', 100]];
const gw = (k) => GEW.find((q) => q[1].endsWith(' ' + k));
/** the laarzen are two: "de laarzen zijn", "de appel is" */
const isZijn = (w) => (/laarzen$/.test(w) ? 'zijn' : 'is'), gaat = (w) => (/laarzen$/.test(w) ? 'gaan' : 'gaat');
const VERRAS = [['ballon', 'gum'], ['ballon', 'citroen'], ['sok', 'hamer'], ['boomblad', 'aardbei'], ['ballon', 'appel'], ['sok', 'citroen'], ['ballon', 'wortel'], ['boomblad', 'dobbelsteen'], ['potlood', 'citroen'], ['ballon', 'aardbei']];
const BLOK = [['fruits/strawberry', 'de aardbei', 1], ['vegetables/carrot', 'de wortel', 3], ['fruits/lemon', 'de citroen', 4], ['fruits/banana', 'de banaan', 5], ['fruits/apple', 'de appel', 6], ['fruits/orange', 'de sinaasappel', 8]];
const wegen = {
  mode: 'wegen', title: 'Zwaar of licht? Wegen met een balans',
  need: 'Een balans, dingen uit de klas (een ballon, een sok, een appel, een boek) en houten blokjes.',
  how: {
    1: 'Laat de kinderen in elke hand één ding houden en hun armen als een balans gebruiken: de zware kant gaat omlaag. Leg de dingen daarna op de balans. Op het blad kijkt het kind welke kant omlaag is gegaan. Bij de bovenste twee rijen zoekt het wat het zwaarst is, bij de onderste twee wat het lichtst is.',
    2: 'Hier gaat het om iets groots dat licht is en iets kleins dat zwaar is. Voel eerst met de handen, zeg wat je denkt, en leg dan alles echt op de balans. Op het blad kiest het kind de balans die klopt.',
    3: 'Weeg een appel met houten blokjes: hoeveel blokjes moeten erbij tot de balans recht staat? In de eerste twee rijen telt het kind de blokjes. In de derde rij kijkt het naar twee balansen en denkt na. Daarna kiest het zelf twee dingen, tekent ze op de balans en zet er een kring om het zwaarste.',
  },
  talk: { 1: 'Welke kant gaat omlaag? Hoe voelt dat in je hand? Wat is het zwaarste ding dat jij kunt optillen?', 2: 'Is een groot ding altijd zwaar? Bedenk iets groots dat licht is.', 3: 'Wat dacht je voordat je ging wegen? Klopte het? Hoe weet je zeker welk ding het zwaarst is?' },
  fn(lv, R, ctx) {
    if (lv === 1) {
      const n = 4, sg = N.signsOf(n, ctx, 'weeg1'), at = N.spots(n, 2, ctx, 'weeg1'), dn = N.yesNo(n, ctx, 'weeg1');
      const L = N.many(n, () => { const [a, b] = R.shuffle(GEW).slice(0, 2).sort((x, y) => y[2] - x[2]); return a[2] >= 5 * b[2] && b[2] > 2 && !(a[1] === 'de pompoen' && b[2] < 50) ? { a, b } : null; }, (x) => x.a[1], 'weeg1');
      return {
        html: N.rows(L.map((x, i) => { const z = i < 2, [g, f] = z ? [x.a, x.b] : [x.b, x.a]; return { sign: sg[i], lead: (w, h) => A.weeg(dn[i] ? x.a[0] : x.b[0], dn[i] ? x.b[0] : x.a[0], dn[i] ? -1 : 1, { w: Math.min(w, 290), h: Math.min(h, 146), pic: 66 }), opts: N.seat(N.pOpt(g[0], g[1], true, 92), [N.pOpt(f[0], f[1], false, 92)], at[i]) }; }), { avail: 690, leadW: 310 }),
        say: N.zeg(sg, L.map((_, i) => (i < 2 ? 'Wat is het zwaarst?' : 'Wat is het lichtst?'))), key: N.zeg(sg, L.map((x, i) => (i < 2 ? x.a[1] : x.b[1]))), meta: { rij: L.map((x) => `${x.a[1]}>${x.b[1]}`) },
      };
    }
    if (lv === 2) {
      const n = 4, sg = N.signsOf(n, ctx, 'weeg2'), at = N.spots(n, 3, ctx, 'weeg2'), ev = N.no(ctx) % n, V = N.walk(VERRAS, n, ctx, 'weeg2'), links = N.yesNo(4, ctx, 'weeg2links'), same = N.nthOf([['toys/dice', 'dobbelstenen'], ['classroom/pencil', 'potloden'], ['accessories/sock', 'sokken'], ['classroom/book', 'boeken'], ['toys/balloon', 'ballonnen']], ctx);
      const L = V.map(([li, zw], i) => { if (i === ev) return { l: same[0], r: same[0], t: 0, q: `Links en rechts liggen twee dezelfde ${same[1]}. Welke balans klopt?`, k: 'die staat recht: allebei even zwaar' }; const a = gw(li), b = gw(zw), rest = [0, 1, 2, 3].filter((q) => q !== ev), sw = new Set(rest.map((q) => links[q])).size > 1 ? links[i] : rest.indexOf(i) % 2 === 0, [l, r] = sw ? [b, a] : [a, b]; return { l: l[0], r: r[0], t: sw ? -1 : 1, q: `Links ligt ${l[1]}, rechts ${r[1]}. Welke balans klopt?`, k: `${b[1]} ${isZijn(b[1])} zwaarder en ${gaat(b[1])} omlaag` }; });
      return {
        html: N.rows(L.map((x, i) => { const w3 = R.shuffle([-1, 0, 1].filter((t) => t !== x.t)); return { sign: sg[i], opts: N.seat(x.t, w3, at[i]).map((t) => ({ w: t ? (t < 0 ? 'links omlaag' : 'rechts omlaag') : 'recht', right: t === x.t, html: (w, h) => A.weeg(x.l, x.r, t, { w: Math.min(w, 190), h: Math.min(h, 136), pic: 50 }) })) }; }), { avail: 690 }),
        say: N.zeg(sg, L.map((x) => x.q)), key: N.zeg(sg, L.map((x, i) => `de ${plek(at[i], 3)} balans; ${x.k}`)), meta: { rij: L.map((x) => `${x.l}|${x.r}`) },
      };
    }
    const sg = N.signsOf(4, ctx, 'weeg3'), at = N.spots(3, 3, ctx, 'weeg3'), B = N.walk(BLOK, 2, ctx, 'weeg3'), tr = N.nthOf([['hamer', 'wortel', 'potlood'], ['boek', 'citroen', 'aardbei'], ['laarzen', 'appel', 'sok'], ['sinaasappel', 'wortel', 'dobbelsteen'], ['appel', 'sok', 'ballon'], ['boek', 'wortel', 'boomblad']], ctx).map(gw);
    const pairs = R.shuffle([[0, 1], [1, 2]]).map((p) => (R.next() < 0.5 ? p : [p[1], p[0]])), z = R.next() < 0.6 ? 0 : 2;
    const leeg = svg(300, 178, A.path('M104 172 H196 L163 124 H137 Z', '#D8A35C', '#8E5F31', 2.2) + line(56, 122, 244, 122, { c: '#4F6F87', w: 7 }) + circ(150, 122, 7, { f: '#F2C14E', c: '#8E5F31', w: 2 }) + [62, 238].map((x) => A.path(`M${x - 54} 98 H${x + 54} Q${x + 40} 113 ${x} 113 Q${x - 40} 113 ${x - 54} 98 Z`, '#CFE0EC', '#4F6F87', 2.2) + line(x, 113, x, 122, { c: '#4F6F87', w: 4 })).join(''), 'data-nlg-own="1"');
    return {
      html: N.rows(B.map((b, i) => ({ sign: sg[i], lead: (w, h) => A.weeg(b[0], { cubes: b[2] }, 0, { w: 250, h: Math.min(h, 112), pic: 54, cube: 19 }), opts: N.numOpts(R, b[2], 3, at[i], 1, 10) })).concat([{ sign: sg[2], lead: (w, h) => N.flex(pairs.map(([p, q]) => A.weeg(tr[p][0], tr[q][0], p < q ? -1 : 1, { w: 142, h: Math.min(h, 106), pic: 40 })), 4), opts: N.seat(z, R.shuffle([0, 1, 2].filter((q) => q !== z)), at[2]).map((q) => N.pOpt(tr[q][0], tr[q][1], q === z, 84)) }]), { avail: 456, leadW: 296 })
        + `<div class="vk-draw" data-dk-box data-vk-draw="1" style="display:flex;align-items:flex-end;justify-content:center;width:${W}px;height:222px;box-sizing:border-box;padding:8px;position:relative"><div style="position:absolute;left:14px;top:10px">${N.svgSign(sg[3], 50)}</div>${leeg}</div>`,
      say: N.zeg(sg, B.map((b) => `Hoeveel blokjes zijn even zwaar als ${b[1]}?`).concat([`Kijk naar de twee balansen. Wat is het ${z ? 'lichtst' : 'zwaarst'} van alle drie?`, 'Kies zelf twee dingen. Voel, denk en weeg. Teken ze op de balans en zet een kring om het zwaarste.'])), key: N.zeg(sg, B.map((b) => `${b[2]} ${b[2] === 1 ? 'blokje' : 'blokjes'}`).concat([`${tr[z][1]} (${tr[0][1]} ${isZijn(tr[0][1])} zwaarder dan ${tr[1][1]}, en ${tr[1][1]} ${isZijn(tr[1][1])} zwaarder dan ${tr[2][1]})`, 'eigen onderzoek'])), meta: { rij: B.map((b) => b[1]), drie: tr.map((q) => q[1]), vraag: String(z) },
    };
  },
};

/* ------------------------------------------------------------------ K-136 hele uren (13.5, 13.6) */
const uurZin = (h) => `${['', 'één', 'twee', 'drie', 'vier', 'vijf', 'zes', 'zeven', 'acht', 'negen', 'tien', 'elf', 'twaalf'][h]} uur`;
const NEP = [['toys/ball', 'bal'], ['classroom/book', 'boek'], ['kitchen tools/plate', 'bord'], ['fruits/orange', 'sinaasappel'], ['classroom/scissors', 'schaar'], ['toys/car', 'auto'], ['winter/hat', 'muts'], ['furniture/lamp', 'lamp'], ['kitchen tools/pot', 'pan'], ['classroom/crayon', 'krijtje']];
const uurFout = (R, h) => { const L = [h === 12 ? 1 : h + 1, h === 1 ? 12 : h - 1, ((h + 5) % 12) + 1, ((h + 2) % 12) + 1].filter((x) => x !== h); return R.shuffle([...new Set(L)]); };
const uren = {
  mode: 'uren', title: 'Hoe laat is het? Hele uren op de klok',
  need: 'De klok in de klas, een oefenklok met wijzers en een digitale wekker.',
  how: {
    1: 'Loop met de kinderen door de klas en zoek alles waarop je kunt zien hoe laat het is. Waar gebruik je een klok voor? Kijk daarna naar de wijzers: staat de grote wijzer op de 12, dan is het een heel uur. De kleine wijzer wijst het uur aan. Op het blad omcirkelt het kind bovenaan alles waarop je de tijd kunt zien. Daaronder leest het hoe laat het is.',
    2: 'Zet de oefenklok en de wekker naast elkaar op hetzelfde uur. Bij een heel uur staan er op de wekker na de twee puntjes altijd twee nullen. Op het blad zoekt het kind bij elke wijzerklok de wekker die dezelfde tijd laat zien.',
    3: 'Nu andersom: het kind leest de wekker en zoekt de wijzerklok met dezelfde tijd. Daarna tekent het zelf de kleine wijzer in twee klokken. De grote wijzer staat al op de 12.',
  },
  talk: { 1: 'Waarom hebben we klokken? Wat doen we in de klas als de grote wijzer op de 12 staat?', 2: 'Welke klok vind jij gemakkelijker? Wat doe jij om zeven uur ’s avonds?', 3: 'Waar wijst de kleine wijzer één uur later naar? Welke wijzer gaat het langzaamst?' },
  fn(lv, R, ctx) {
    const H = N.walk([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], lv === 1 ? 3 : lv === 2 ? 4 : 5, ctx, 'uren' + lv);
    if (lv === 1) {
      const sg = N.signsOf(4, ctx, 'uren1'), at = N.spots(3, 3, ctx, 'uren1'), F = N.walk(NEP, 3, ctx, 'uren1n'), kl = [{ w: 'klok', right: true, html: (w, h) => A.klok(R.int(1, 12), Math.min(w, h, 100)) }, { w: 'wekker', right: true, html: (w, h) => A.digi(R.int(1, 12), Math.min(w / 1.5, 74)) }, { w: 'horloge', right: true, html: (w, h) => N.pic('accessories/watch', Math.min(w, h, 100)) }], top = N.until(() => { const s = R.shuffle(kl.concat(F.map(([p, w]) => N.pOpt(p, w, false, 96)))), q = s.slice(0, 3).filter((x) => x.right).length; return q > 0 && q < 3 ? s : null; }, 'klokken');
      return {
        html: [top.slice(0, 3), top.slice(3)].map((q, i) => `<div data-nlg-half="${i}">${N.rows([{ sign: i ? null : sg[0], opts: q }], { avail: 124, first: 0 })}</div>`).join('').replace(/data-vk-row="0"/g, (m, o, s) => (s.indexOf(m) === o ? 'data-vk-row="0"' : 'data-vk-row="1"')) + N.rows(H.map((h, i) => ({ sign: sg[1 + i], lead: (w, hh) => A.klok(h, Math.min(hh, 122)), opts: N.seat(N.nOpt(h, true), uurFout(R, h).slice(0, 2).map((x) => N.nOpt(x, false)), at[i]) })), { avail: 420, leadW: 150, first: 2 }),
        say: [`Bij ${N.SIGNW[sg[0]]}: Hier staan zes plaatjes. Waarop kun je zien hoe laat het is? Omcirkel die drie.`].concat(N.zeg(sg.slice(1), H.map(() => 'Hoe laat is het? Omcirkel het uur.'))), key: [`Bij ${N.SIGNW[sg[0]]}: de klok, de wekker en het horloge`].concat(N.zeg(sg.slice(1), H.map((h) => uurZin(h)))), meta: { nep: F.map((f) => f[1]), uur: H.join() },
      };
    }
    if (lv === 2) {
      const n = 4, sg = N.signsOf(n, ctx, 'uren2'), at = N.spots(n, 3, ctx, 'uren2');
      return {
        html: N.rows(H.map((h, i) => ({ sign: sg[i], lead: (w, hh) => A.klok(h, Math.min(hh, 138)), opts: N.seat(h, uurFout(R, h).slice(0, 2), at[i]).map((x) => ({ w: `${x}:00`, right: x === h, html: (w, hh) => A.digi(x, Math.min(w / 1.52, 104)) })) })), { avail: 690, leadW: 160 }),
        say: ['Kijk naar de klok met de wijzers. Welke wekker laat dezelfde tijd zien?'], key: N.zeg(sg, H.map((h) => `${uurZin(h)}, ${h}:00`)), meta: { uur: H.join() },
      };
    }
    const n = 3, sg = N.signsOf(5, ctx, 'uren3'), at = N.spots(n, 3, ctx, 'uren3');
    return {
      html: N.rows(H.slice(0, 3).map((h, i) => ({ sign: sg[i], lead: (w, hh) => A.digi(h, 100), opts: N.seat(h, uurFout(R, h).slice(0, 2), at[i]).map((x) => ({ w: uurZin(x), right: x === h, html: (w, hh) => A.klok(x, Math.min(w, hh, 118)) })) })), { avail: 430, leadW: 160 })
        + `<div style="display:flex;gap:12px;width:${W}px">${H.slice(3).map((h, i) => `<div data-dk-box data-nlg-do="1" data-nlg-hour="${h}" style="flex:1 1 0;height:246px;box-sizing:border-box;border:2.5px solid ${T.tealSoft};border-radius:16px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;position:relative"><div style="position:absolute;left:8px;top:8px">${N.svgSign(sg[3 + i], 46)}</div>${A.digi(h, 72)}${A.klokLeeg(160)}</div>`).join('')}</div>`,
      say: N.zeg(sg, H.slice(0, 3).map(() => 'Welke klok laat dezelfde tijd zien als de wekker?')).concat([`Bij ${N.SIGNW[sg[3]]} en ${N.SIGNW[sg[4]]}: Teken de kleine wijzer. De tijd staat op de wekker.`]), key: N.zeg(sg, H.slice(0, 3).map((h) => `${uurZin(h)}`)).concat(H.slice(3).map((h, i) => `Bij ${N.SIGNW[sg[3 + i]]}: de kleine wijzer wijst naar de ${h}`)), meta: { uur: H.join() },
    };
  },
};

/* ------------------------------------------------------------------ K-137 de kalender (13.7) */
const DAG = ['maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag', 'zondag'], DK = ['ma', 'di', 'wo', 'do', 'vr', 'za', 'zo'];
const FEEST = [['At the Supermarket/cake', 'het feest', 'any'], ['vehicles/bus', 'het schoolreisje', 'school'], ['classroom/book', 'de voorleesdag', 'school'], ['toys/ball', 'de sportdag', 'school'], ['zoo animals/elephant', 'het uitje naar de dierentuin', 'any'], ['christmas/present', 'de verjaardag', 'any'], ['toys/kite', 'het vliegerfeest', 'any'], ['pets/dog', 'de dierendag', 'x']].filter((x) => x[2] !== 'x');
const FE = (() => { let L = null; return () => L || (L = FEEST.filter(([p]) => { try { return !!A.src(p); } catch (e) { return false; } })); })();
const vandaag = (w, h) => rect(2, 2, w - 4, h - 4, { f: 'none', c: C.red, w: 4, r: 8 });
/** a strip of one week: today in a red frame, the feast with its picture */
const week = (t, d, p, w) => { const s = w / 7, h = s + 26; return svg(w, h, DK.map((k, i) => `<g transform="translate(${A.f1(i * s)} 0)">${rect(2, 2, s - 4, h - 4, { f: i > 4 ? '#FFF3D6' : '#FFFFFF', c: T.teal, w: 2, r: 7 })}${txt(s / 2, 15, k, 17)}${i === d ? A.im(p, 5, 24, s - 10) : ''}${i === t ? vandaag(s, h) : ''}</g>`).join(''), `data-nlg-week="${t}>${d}"`); };
const MAAND = [['januari', 31], ['februari', 28], ['maart', 31], ['april', 30], ['mei', 31], ['juni', 30], ['september', 30], ['oktober', 31], ['november', 30], ['december', 31]];
/** a sheet of a month; ev = { day: picture }, t = today */
function maand(m, start, ev, t, w, o = {}) {
  const n = Math.ceil((start + m[1]) / 7), s = w / 7, r = o.r || 46, h = 62 + n * r; let b = rect(1, 1, w - 2, h - 2, { f: '#FFFFFF', c: T.teal, w: 2.4, r: 12 }) + rect(1, 1, w - 2, 34, { f: '#D9EEEA', c: T.teal, w: 2.4, r: 12 }) + txt(w / 2, 18, m[0], 23) + DK.map((k, i) => txt((i + 0.5) * s, 48, k, 16, { fill: T.teal })).join('');
  for (let d = 1; d <= m[1]; d++) { const q = start + d - 1, x = (q % 7) * s, y = 60 + Math.floor(q / 7) * r; b += rect(x + 3, y, s - 6, r - 3, { f: q % 7 > 4 ? '#FFF3D6' : '#FBFDFC', c: '#C9D9D6', w: 1.2, r: 5 }) + txt(ev[d] ? x + 18 : x + s / 2, y + (r - 3) / 2, String(d), 20) + (ev[d] ? A.im(ev[d], x + s - r - 1, y + 2, r - 7) : '') + (d === t ? `<g transform="translate(${A.f1(x + 1)} ${y - 2})">${vandaag(s - 2, r + 1)}</g>` : ''); }
  return svg(w, h, b, `data-nlg-month="${m[0]}" data-nlg-today="${t || ''}" data-nlg-start="${start}" data-nlg-events="${Object.entries(ev || {}).map(([d, p]) => d + '=' + p).join(';')}"`);
}
const kalender = {
  mode: 'kalender', title: 'De kalender: hoeveel nachtjes slapen?',
  need: 'De kalender van de klas en een knijper of magneet voor vandaag.',
  how: {
    1: 'Kijk elke ochtend samen op de weekkalender: welke dag is het vandaag, wat gebeurt er deze week? Op het blad heeft vandaag een rode rand. Het kind zet zijn vinger op vandaag en springt van dag tot dag naar het plaatje. Elke sprong is één nachtje slapen.',
    2: 'Bekijk samen een maandblad: bovenaan staan de dagen, elke rij is een week. Zoek vandaag, de dag met de rode rand. Wijs dan het plaatje aan en lees de datum. Bij de laatste twee rijen telt het kind de nachtjes door met sprongen.',
    3: 'Nu gaan de sprongen over het einde van de week heen: na zondag ga je op de volgende rij verder bij maandag. Laat het kind de sprongen aanwijzen en tellen. In de laatste rij kijkt het bovenaan welke dag het is.',
  },
  talk: { 1: 'Welke dag komt er na vandaag? Op welke dagen is er geen school?', 2: 'Hoeveel dagen heeft deze maand? Wanneer ben jij jarig? Zoek het op de kalender.', 3: 'Wat is al geweest en wat komt nog? Hoeveel weken zijn het tot je verjaardag?' },
  fn(lv, R, ctx) {
    const EV = N.walk(FE(), 3, ctx, 'kal' + lv, 1);
    if (lv === 1) {
      const n = 3, sg = N.signsOf(n, ctx, 'kal1'), at = N.spots(n, 3, ctx, 'kal1'), k = N.walk([1, 2, 3, 4], n, ctx, 'kal1k', 1), L = k.map((q, i) => until2(R, () => { const t = R.int(0, 6 - q), d = t + q; return EV[i][2] === 'school' && d > 4 ? null : { t, d, q }; }));
      return {
        html: N.rows(L.map((x, i) => ({ sign: sg[i], lead: (w) => week(x.t, x.d, EV[i][0], w), opts: N.numOpts(R, x.q, 3, at[i], 1, 6) })), { avail: 640, leadW: 396 }),
        say: ['Vandaag heeft een rode rand.'].concat(N.zeg(sg, EV.map((e, i) => `Vandaag is het ${DAG[L[i].t]}. Nog hoeveel nachtjes slapen tot ${e[1]}?`))), key: N.zeg(sg, L.map((x) => `${x.q} ${x.q === 1 ? 'nachtje' : 'nachtjes'} (van ${DAG[x.t]} tot ${DAG[x.d]})`)), meta: { rij: L.map((x, i) => `${x.t}>${x.d}${EV[i][1]}`) },
      };
    }
    const m = N.nthOf(MAAND, ctx), start = R.int(0, 6), wd = (d) => (start + d - 1) % 7, n = 4, sg = N.signsOf(n, ctx, 'kal' + lv), at = N.spots(n, 3, ctx, 'kal' + lv);
    const D = until2(R, () => { const t = R.int(3, lv === 2 ? 20 : 14), d1 = t + (lv === 2 ? R.int(2, 4) : R.int(4, 6)), d2 = t + (lv === 2 ? R.int(5, 6) : R.int(8, 10)), d3 = d2 + R.int(2, 5); if (d3 > m[1] - 1) return null; const d = [d1, d2, d3]; if (d.some((x, i) => EV[i][2] === 'school' && wd(x) > 4)) return null; if (wd(t) > 4) return null; if (lv === 3 && wd(d1) > wd(t)) return null; return { t, d }; });
    const ev = Object.fromEntries(D.d.map((d, i) => [d, EV[i][0]])), kal = N.box(maand(m, start, ev, D.t, 560, { r: Math.ceil((start + m[1]) / 7) > 5 ? 38 : 45 }), W, 62 + Math.ceil((start + m[1]) / 7) * (Math.ceil((start + m[1]) / 7) > 5 ? 38 : 45) + 2);
    const datum = (i, row) => ({ sign: sg[row], lead: (w, h) => N.pic(EV[i][0], Math.min(h, 72)), opts: N.numOpts(R, D.d[i], 3, at[row], 1, m[1]), say: `Op welke datum is ${EV[i][1]}?`, key: `${D.d[i]} ${m[0]}` });
    const nacht = (i, row) => { const q = D.d[i] - D.t; return { sign: sg[row], lead: (w, h) => N.flex([svg(46, 46, A.im('furniture/bed', 0, 0, 46)), N.pic(EV[i][0], Math.min(h, 72))], 6), opts: N.numOpts(R, q, 3, at[row], 1, 12), say: `Nog hoeveel nachtjes slapen tot ${EV[i][1]}?`, key: `${q} nachtjes (van ${D.t} tot ${D.d[i]} ${m[0]})` }; };
    const dag = (i, row) => { const g = wd(D.d[i]), f = R.shuffle([0, 1, 2, 3, 4, 5, 6].filter((x) => x !== g)).slice(0, 2); return { sign: sg[row], lead: (w, h) => N.pic(EV[i][0], Math.min(h, 72)), opts: N.seat(g, f, at[row]).map((x) => ({ w: DAG[x], right: x === g, html: (w, h) => N.box(svg(90, 60, txt(45, 31, DK[x], 38)), 90, 60) })), say: `Op welke dag van de week is ${EV[i][1]}? Lees de dagen voor: ${N.seat(g, f, at[row]).map((x) => DAG[x]).join(', ')}.`, key: `op ${DAG[g]} (${DK[g]})` }; };
    const Q = lv === 2 ? [datum(0, 0), datum(2, 1), nacht(0, 2), nacht(1, 3)] : [nacht(0, 0), nacht(1, 1), datum(2, 2), dag(N.no(ctx) % 3, 3)];
    return { html: kal + N.rows(Q, { avail: 392, leadW: 140 }), say: [`Dit is de maand ${m[0]}. Vandaag heeft een rode rand: het is ${DAG[wd(D.t)]} ${D.t} ${m[0]}.`].concat(N.zeg(sg, Q.map((q) => q.say))), key: N.zeg(sg, Q.map((q) => q.key)), meta: { maand: m[0], start: String(start), dagen: [D.t, ...D.d].join(), ev: EV.map((e) => e[1]) } };
  },
};
function until2(R, f) { return N.until(f, 'kalender'); }

/* ------------------------------------------------------------------ K-138 hoelang duurt het (13.8, 13.9) */
/** scene, what the child does, about how many minutes */
const DUUR = [['sover', 'een hele nacht slapen', 600], ['tvatta', 'je handen wassen', 0.7], ['borsta', 'je tanden poetsen', 2], ['kladerpa', 'je jas aandoen', 1], ['lunch', 'samen eten', 25], ['malar', 'een schilderij maken', 20], ['sandlada', 'spelen in de zandbak', 30], ['saga', 'luisteren naar een prentenboek', 10], ['cyklar', 'een fietstocht maken', 45], ['d_kedja', 'je rits dichtdoen', 0.2], ['vatten', 'een glas water drinken', 0.7], ['fotboll', 'een spelletje voetbal', 30]];
const DOE = [['kladerpa', 'zijn jas aan', 'haar jas aan', 'trekt', 6, 12], ['borsta', 'zijn tanden', 'haar tanden', 'poetst', 9, 14], ['bygga', 'een toren', 'een toren', 'bouwt', 5, 12], ['tvatta', 'zijn handen', 'haar handen', 'wast', 5, 10], ['balans', 'over de bank', 'over de bank', 'loopt', 4, 10], ['kryp', 'onder het touw door', 'onder het touw door', 'kruipt', 3, 8]];
/** one clap: a small bang */
const KLAP = (s) => A.poly(Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * 2 * Math.PI, r = s * (i % 2 ? 0.27 : 0.45); return [s / 2 + r * Math.cos(a), s / 2 + r * Math.sin(a)]; }), { f: '#F59A3C', c: '#B4521B', w: 1.6 });
const klaps = (n, s = 34) => { const per = 5, r = Math.ceil(n / per); return svg(per * s, r * s, Array.from({ length: n }, (_, i) => `<g transform="translate(${(i % per) * s} ${Math.floor(i / per) * s})">${KLAP(s)}</g>`).join(''), `data-nlg-claps="${n}"`); };
const hoelang = {
  mode: 'hoelang', title: 'Hoelang duurt het? Tijd meten',
  need: 'Een zandloper van één minuut, blokken en een jas.',
  how: {
    1: 'Doe eerst twee dingen echt: je handen in de lucht steken en een liedje zingen. Wat duurde langer? Op het blad praten jullie over de twee plaatjes in elke rij. Bij de bovenste twee rijen omcirkelt het kind wat het langst duurt, bij de onderste twee wat het kortst duurt.',
    2: 'Klap in een rustig, gelijk tempo terwijl een kind zijn jas aantrekt; de kring telt mee. Klap niet sneller als het spannend wordt. In de bovenste drie rijen telt het kind de klappen: elk oranje sterretje is één klap. Onderaan meten jullie zelf: eerst denken, dan doen, en kleuren hoeveel klappen het waren. Zijn het er meer dan de rondjes? Schrijf dan het getal erbij.',
    3: 'Zet een zandloper van één minuut om en wees samen stil tot hij leeg is. In de eerste twee rijen zijn drie gelijke zandlopers na elkaar omgedraaid; bij de zandloper met het minste zand boven is de tijd het eerst om. Lees daarna de zinnen van Beer voor. Onderaan proberen de kinderen het zelf: hoeveel keer lukt het in één minuut?',
  },
  talk: { 1: 'Wat duurt nog langer dan slapen? Wat is in één tel klaar?', 2: 'Wat gebeurt er als je sneller klapt? Is het dan nog eerlijk meten?', 3: 'Wanneer gaat de tijd langzaam? En wanneer snel? Is een minuut dan echt langer?' },
  fn(lv, R, ctx) {
    const v0 = R.int(0, 40);
    if (lv === 1) {
      const n = 4, sg = N.signsOf(n, ctx, 'lang1'), at = N.spots(n, 2, ctx, 'lang1'), L = until2(R, () => { const S = R.shuffle(DUUR).slice(0, 8), P = [0, 1, 2, 3].map((i) => [S[2 * i], S[2 * i + 1]].sort((a, b) => b[2] - a[2])); return P.every(([a, b]) => a[2] >= 8 * b[2]) ? P : null; });
      return {
        html: N.rows(L.map(([a, b], i) => { const [g, f] = i < 2 ? [a, b] : [b, a]; return { sign: sg[i], opts: N.seat({ s: g, right: true }, [{ s: f, right: false }], at[i]).map((o, j) => ({ w: o.s[1], right: o.right, html: fitScene(o.s[0], v0 + 2 * i + j, 200) })) }; }), { avail: 690 }),
        say: N.zeg(sg, L.map((p, i) => `${N.up(N.seat(p[i < 2 ? 0 : 1], [p[i < 2 ? 1 : 0]], at[i]).map((x) => x[1]).join(' of '))}: wat duurt het ${i < 2 ? 'langst' : 'kortst'}?`)), key: N.zeg(sg, L.map((p, i) => p[i < 2 ? 0 : 1][1])), meta: { rij: L.map((p) => p.map((x) => x[0]).join('>')) },
      };
    }
    if (lv === 2) {
      const n = 3, sg = N.signsOf(4, ctx, 'lang2'), at = N.spots(n, 2, ctx, 'lang2'), S = N.walk(DOE, n, ctx, 'lang2'), long = N.yesNo(3, ctx, 'lang2');
      const L = S.map((s, i) => { const a = R.int(s[4], s[5] - 2), b = Math.min(s[5], a + R.int(2, 4)); return { s, a, b }; }), eigen = N.nthOf([['je jas aantrekken', 'kladerpa'], ['een toren van vijf blokken bouwen', 'bygga'], ['je handen wassen', 'tvatta'], ['naar de deur en terug lopen', 'balans'], ['je jas aantrekken en dichtmaken', 'd_kedja']], ctx);
      const denk = svg(48, 42, A.path('M12 30 C0 30 0 16 11 16 C11 4 29 4 31 13 C44 11 46 30 33 30 Z', '#FFFFFF', T.ink, 2.4) + circ(11, 36, 3, { f: '#FFFFFF' }) + circ(5, 40, 1.6, { f: '#FFFFFF' }));
      return {
        html: N.rows(L.map((x, i) => ({ sign: sg[i], lead: (w, h) => fitScene(x.s[0], v0 + i, 170)(w, h), opts: N.seat({ q: long[i] ? x.b : x.a, right: true }, [{ q: long[i] ? x.a : x.b, right: false }], at[i]).map((o, j) => ({ w: String(o.q), right: o.right, html: (w, h) => N.flex([N.kid(v0 + 5 + 2 * i + j, 54), klaps(o.q, Math.min(27, Math.floor(h / 3)))], 4) })) })), { avail: 450, leadW: 168 })
          + `<div data-dk-box style="display:flex;gap:12px;align-items:center;width:${W}px;height:226px;box-sizing:border-box;border:2.5px solid ${T.tealSoft};border-radius:16px;padding:8px">${N.svgSign(sg[3], 50)}${scene(eigen[1], 160, 120, v0 + 9)}<div style="display:flex;flex-direction:column;gap:14px">${[denk, svg(48, 48, KLAP(48))].map((x) => N.flex([x, N.rings(16, 36, undefined, 6)], 8, 'width:404px')).join('')}</div></div>`,
        say: N.zeg(sg, L.map((x, i) => `Twee kinderen doen hetzelfde: ${{ trekt: 'ze doen hun jas aan', poetst: 'ze poetsen hun tanden', bouwt: 'ze bouwen een toren', wast: 'ze wassen hun handen', loopt: 'ze lopen over de bank', kruipt: 'ze kruipen onder het touw door' }[x.s[3]]}. De juf klapt. Bij wie duurt het het ${long[i] ? 'langst' : 'kortst'}?`).concat([`Hoeveel klappen duurt het bij jou: ${eigen[0]}? Kleur eerst wat je denkt. Meet dan en kleur wat het echt is. Zijn het er meer? Schrijf dan het getal erbij.`])),
        key: N.zeg(sg, L.map((x, i) => `het ${plek(at[i], 2)} kind: ${long[i] ? x.b : x.a} klappen (het andere ${long[i] ? x.a : x.b})`).concat(['eigen meting'])), meta: { rij: L.map((x) => `${x.s[0]}${x.a}/${x.b}`), eigen: eigen[1] },
      };
    }
    const sg = N.signsOf(5, ctx, 'lang3'), at = N.spots(2, 3, ctx, 'lang3'), ok = N.yesNo(2, ctx, 'lang3'), first = R.next() < 0.5;
    const ZIN = [['Als het zand boven op is, is de tijd om.', true], ['Een grote zandloper van vijf minuten is eerder leeg dan een kleine van één minuut.', false], ['Een nacht duurt langer dan een minuut.', true], ['Als ik langzaam klap, duurt het tandenpoetsen echt langer.', false], ['Als wij tegelijk beginnen en ik ben eerder klaar, dan was ik sneller.', true], ['Als ik heel stil zit, staat de tijd ook stil.', false], ['Je kunt de tijd meten met een klok of een zandloper.', true], ['Als ik sneller loop, ben ik later op school.', false], ['Een hele dag buiten spelen duurt langer dan je jas aandoen.', true], ['Als iets saai is, tikt de klok langzamer.', false]];
    const Z = ok.map((o, i) => N.walk(ZIN.filter((z) => z[1] === o), 2, ctx, 'lang3z' + o)[i]), niv = [[0.12, 0.45, 0.8], [0.2, 0.5, 0.9], [0.1, 0.6, 0.85], [0.25, 0.55, 0.88]], S = N.walk(niv, 2, ctx, 'lang3s', 1), wat = [true, false].map((x) => (first ? x : !x));
    // only things a child of five can count for one minute (no clapping, no skipping: far more than twenty)
    const PR = N.walk([['bygga', 'een blok op de toren zetten'], ['opstaan', 'opstaan en weer gaan zitten'], ['kasta', 'een bal in de mand gooien'], ['balans', 'over de bank lopen'], ['kryp', 'onder het touw door kruipen'], ['rakna', 'tot tien tellen']], 2, ctx, 'lang3p');
    return {
      html: N.rows(S.map((s, i) => ({ sign: sg[i], opts: N.seat(wat[i] ? s[0] : s[2], R.shuffle(wat[i] ? [s[1], s[2]] : [s[0], s[1]]), at[i]).map((t) => ({ w: `${Math.round(t * 100)}`, right: t === (wat[i] ? s[0] : s[2]), html: (w, h) => A.zand(Math.min(h, 104), t) })) })), { avail: 256 })
        + N.rows(Z.map((z, i) => ({ sign: sg[2 + i], lead: (w, h) => N.beer(Math.min(h, 84)), opts: N.thumbs(z[1]) })), { avail: 196, leadW: 200, first: 2 })
        + `<div data-dk-box style="display:flex;gap:10px;align-items:center;justify-content:space-between;width:${W}px;height:178px;box-sizing:border-box;border:2.5px solid ${T.tealSoft};border-radius:16px;padding:8px 12px">${N.svgSign(sg[4], 50)}${A.zand(110, 1)}${PR.map((p, i) => N.colm([scene(p[0], 128, 96, v0 + i), N.flex([svg(44, 40, A.path('M12 28 C0 28 0 15 11 15 C11 4 28 4 30 12 C42 11 44 28 32 28 Z', '#FFFFFF', T.ink, 2.4) + circ(11, 34, 3, { f: '#FFFFFF' })), N.wbox('', 54, 54), A.klap(34).replace('data-nlg-clap="1"', 'data-nlg-done="1"').replace(/<svg[^>]*>[\s\S]*<\/svg>/, svg(34, 34, A.path('M6 18 L14 27 L29 7', 'none', C.grn || '#3E8E5A', 5))), N.wbox('', 54, 54)], 5)], 6)).join('')}</div>`,
      say: N.zeg(sg, S.map((_, i) => (wat[i] ? 'Deze zandlopers zijn even groot. Welke is het eerst leeg?' : 'Deze zandlopers zijn even groot. Welke is het laatst leeg?')).concat(Z.map((z) => `Beer zegt: ‘${z[0]}’ Klopt dat?`)).concat([`Hoeveel keer lukt het in één minuut: ${PR.map((p) => p[1]).join(', en ')}? Schrijf eerst bij het wolkje wat je denkt. Doe het dan en schrijf bij het vinkje hoeveel het er waren.`])),
      key: N.zeg(sg, S.map((_, i) => `de ${plek(at[i], 3)} zandloper: daar zit boven het ${wat[i] ? 'minste' : 'meeste'} zand in`).concat(Z.map((z) => yn(z[1]))).concat(['eigen meting'])), meta: { rij: S.map((s) => s.join('/')), zin: Z.map((z) => z[0]), doe: PR.map((p) => p[0]) },
    };
  },
};

/* ------------------------------------------------------------------ K-139 het winkeltje (14.4, 14.5) */
const WAAR = [['fruits/banana', 'een banaan', 1], ['At the Supermarket/cookie', 'een koek', 1], ['fruits/apple', 'een appel', 1], ['classroom/eraser', 'een gum', 1], ['classroom/pencil', 'een potlood', 1], ['bakery/cupcake', 'een cakeje', 2], ['toys/balloon', 'een ballon', 2], ['At the Supermarket/bread', 'een brood', 3], ['At the Supermarket/cheese', 'een stuk kaas', 4], ['kitchen tools/mug', 'een beker', 4], ['classroom/scissors', 'een schaar', 3], ['toys/ball', 'een bal', 5], ['spring/tulip', 'een tulp', 1], ['toys/car', 'een speelgoedauto', 6], ['classroom/book', 'een prentenboek', 12], ['winter/hat', 'een muts', 8], ['toys/kite', 'een vlieger', 11], ['toys/doll', 'een pop', 15], ['toys/robot', 'een robot', 13], ['classroom/lunchbox', 'een broodtrommel', 7], ['winter/mittens', 'een paar wanten', 6], ['toys/dinosaur', 'een dinosaurus', 9], ['clothing/cap', 'een pet', 10]];
const winkel = {
  mode: 'winkel', title: 'Winkeltje spelen: betaal met hele euro’s',
  need: 'De winkelhoek met een kassa, speelgeld (munten van 1 en 2 euro, later briefjes van 5 en 10 euro) en prijskaartjes.',
  how: {
    1: 'Speel eerst in de winkelhoek met losse munten van 1 euro: leg voor elke euro van de prijs één munt neer en tel hardop. Op het blad kleurt het kind evenveel munten als het ding kost.',
    2: 'Leg een munt van 1 euro en een munt van 2 euro naast elkaar. Voor de munt van 2 euro krijg je evenveel als voor twee munten van 1 euro. Op het blad zoekt het kind de portemonnee waarmee je precies kunt betalen. Let op: meer munten is niet altijd meer geld.',
    3: 'Nu komen er briefjes van 5 en 10 euro bij. Laat het kind bij het grootste bedrag beginnen en doortellen. Bij de onderste twee rijen heeft een kind een portemonnee en wil het iets kopen: is het genoeg, dan de duim omhoog.',
  },
  talk: { 1: 'Wat zou jij kopen? Hoeveel munten heb je dan nodig? Wat is goedkoop, wat is duur?', 2: 'Kun je ook met andere munten precies betalen? Leg het op twee manieren neer.', 3: 'Hoeveel krijg je terug als je te veel betaalt? Wat kun je doen als je niet genoeg hebt?' },
  fn(lv, R, ctx) {
    const lees = (n) => `${n} euro`, samen = (l, p) => (l.length === 1 ? `${p} euro` : `${l.join(' en ')} is ${p} euro`);
    if (lv === 1) {
      const n = 4, sg = N.signsOf(n, ctx, 'win1'), S = until2(R, () => { const s = R.shuffle(WAAR.filter((w) => w[2] < 6)).slice(0, n); return new Set(s.map((w) => w[2])).size === n ? s : null; });
      return {
        html: S.map((s, i) => `<div data-dk-box style="display:flex;gap:12px;align-items:center;width:${W}px;height:162px;box-sizing:border-box;border:2.5px solid ${T.tealSoft};border-radius:16px;padding:8px 10px;background:#F4FAF9">${N.svgSign(sg[i], 50)}${N.pic(s[0], 118)}${A.prijs(s[2], 112)}<div data-nlg-colour="${s[2]}" data-nlg-of="6" style="display:grid;grid-template-columns:repeat(3,76px);gap:8px;justify-content:center;flex:1 1 auto;line-height:0">${Array.from({ length: 6 }, () => svg(66, 66, circ(33, 33, 30, { f: '#FFFFFF', c: '#7A7468', w: 2.6 }) + circ(33, 33, 21, { f: '#FFFFFF', c: '#B5AE9F', w: 1.6 }) + txt(33, 34, '€\u00a01', 21), 'data-nlg-coin="1"')).join('')}</div></div>`).join(''),
        say: ['Dit zijn munten van 1 euro. Kleur de munten die je nodig hebt.'].concat(N.zeg(sg, S.map((s) => `Je koopt ${s[1]}. De prijs is ${lees(s[2])}.`))), key: N.zeg(sg, S.map((s) => `${s[2]} ${s[2] === 1 ? 'munt' : 'munten'}`)), meta: { rij: S.map((s) => s[1]) },
      };
    }
    const som = (l) => l.reduce((a, b) => a + b, 0), LEG = { 2: [[2], [1, 1]], 3: [[2, 1], [1, 1, 1]], 4: [[2, 2], [2, 1, 1]], 5: [[2, 2, 1], [2, 1, 1, 1], [5]], 6: [[2, 2, 2], [2, 2, 1, 1], [5, 1]], 7: [[5, 2], [5, 1, 1]], 8: [[5, 2, 1], [5, 1, 1, 1]], 9: [[5, 2, 2], [5, 2, 1, 1]], 10: [[10], [5, 5]], 11: [[10, 1]], 12: [[10, 2], [10, 1, 1]], 13: [[10, 2, 1]], 15: [[10, 5], [10, 2, 2, 1]], 1: [[1]], 14: [[10, 2, 2]], 16: [[10, 5, 1]], 17: [[10, 5, 2]] };
    if (lv === 2) {
      const n = 4, sg = N.signsOf(n, ctx, 'win2'), at = N.spots(n, 3, ctx, 'win2'), coin = (v) => LEG[v].filter((l) => l.every((x) => x < 5)), S = until2(R, () => { const s = R.shuffle(WAAR.filter((w) => w[2] > 1 && w[2] < 7)).slice(0, n); return new Set(s.map((w) => w[2])).size === n ? s : null; });
      const L = S.map((s) => { const p = s[2], good = R.pick(coin(p)); return { s, good, bad: R.shuffle([p - 1, p + 1].filter((x) => x > 0 && x < 7)).concat(p === 6 ? [4] : []).slice(0, 2).map((x) => (x === 1 ? [1] : R.pick(coin(x)))) }; });
      return {
        html: N.rows(L.map((x, i) => ({ sign: sg[i], lead: (w, h) => N.flex([N.pic(x.s[0], 92), A.prijs(x.s[2], 86)], 6), opts: N.seat({ l: x.good, right: true }, x.bad.map((l) => ({ l, right: false })), at[i]).map((o) => ({ w: o.l.join('+'), right: o.right, html: (w, h) => A.beurs(o.l, w, h, { s: 0.84 }) })) })), { avail: 690, leadW: 190 }),
        say: ['Met welke munten betaal je precies?'].concat(N.zeg(sg, L.map((x) => `${N.up(x.s[1])} kost ${lees(x.s[2])}.`))), key: N.zeg(sg, L.map((x, i) => `het ${plek(at[i], 3)} vak: ${samen(x.good, x.s[2])}`)), meta: { rij: L.map((x) => `${x.s[1]}:${x.good.join('+')}`) },
      };
    }
    const n = 3, sg = N.signsOf(5, ctx, 'win3'), at = N.spots(n, 3, ctx, 'win3'), ok = N.yesNo(2, ctx, 'win3'), v0 = R.int(0, 30), who = [0, 1].map((i) => N.kidName(v0 + i)), S = until2(R, () => { const s = R.shuffle(WAAR.filter((w) => w[2] > 5)).slice(0, 5); return new Set(s.map((w) => w[2])).size === 5 ? s : null; });
    const L = S.slice(0, 3).map((s) => { const p = s[2], good = R.pick(LEG[p]), bad = R.shuffle([p - 1, p + 1, p + 2, p - 2].filter((x) => LEG[x] && x > 4)).slice(0, 2); return { s, good, bad: bad.map((x) => R.pick(LEG[x])) }; });
    const G = S.slice(3).map((s, i) => { const p = s[2], q = until2(R, () => { const d = ok[i] ? R.int(0, 2) : -R.int(1, 2); return LEG[p + d] ? p + d : null; }), l = LEG[q].slice().sort((a, b) => (ok[i] ? a.length - b.length : b.length - a.length))[0]; return { s, q, l }; });
    return {
      html: N.rows(L.map((x, i) => ({ sign: sg[i], lead: (w, h) => N.colm([N.pic(x.s[0], 70), A.prijs(x.s[2], 78)], 2), opts: N.seat({ l: x.good, right: true }, x.bad.map((l) => ({ l, right: false })), at[i]).map((o) => ({ w: o.l.join('+'), right: o.right, html: (w, h) => A.beurs(o.l, w, h, { s: 0.65 }) })) })), { avail: 436, leadW: 150 })
        + N.rows(G.map((x, i) => ({ sign: sg[3 + i], lead: (w, h) => N.flex([N.kid(v0 + i, 74), A.beurs(x.l, 170, h, { s: 0.74 }), N.pic(x.s[0], 78), A.prijs(x.s[2], 78)], 6), opts: N.thumbs(ok[i]) })), { avail: 248, leadW: 424, first: 3 }),
      say: N.zeg(sg, L.map((x) => `${N.up(x.s[1])} kost ${lees(x.s[2])}. Waarmee betaal je precies?`).concat(G.map((x, i) => `${who[i]} wil ${x.s[1]} kopen voor ${lees(x.s[2])}. Is er genoeg geld?`))), key: N.zeg(sg, L.map((x, i) => `het ${plek(at[i], 3)} vak: ${samen(x.good, x.s[2])}`).concat(G.map((x, i) => (ok[i] ? `ja, duim omhoog: ${x.q} euro${x.q > x.s[2] ? `, er blijft ${x.q - x.s[2]} euro over` : ' is precies genoeg'}` : `nee, duim omlaag: ${x.q} euro, dat is ${x.s[2] - x.q} euro te weinig`)))), meta: { rij: L.map((x) => `${x.s[1]}:${x.good.join('+')}`), genoeg: G.map((x) => `${x.s[1]}:${x.q}`) },
    };
  },
};

module.exports = { PAGES: { 'K-133': kleed, 'K-134': glas, 'K-135': wegen, 'K-136': uren, 'K-137': kalender, 'K-138': hoelang, 'K-139': winkel }, scene, fitScene, klaps, kleedOp, inhoud, VAT, GEW, WAAR, thumb, tel, plek, yn };
