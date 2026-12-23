/**
 * _gaps-nl-paginas.js: twee Nederlandse bladen (batch gaps-nl-no, 2026-12-23).
 *   robot    G2-167  groep 4: een stappenplan volgen, aanvullen, verbeteren en zelf schrijven (kerndoel K15.C, algoritmes)
 *   stempel  K-822   groep 2: welke platte vorm hoort bij welk blok (aanbodsdoel JK.K.REK.17.2)
 */
'use strict';
const K = require('./_gaps-nl-no-kit.js');
const { T, C, W, part, lab, card, cols, col, row, text, read, eq, box, choice, lines, svg, tx, ri, many, spot, seat, note, esc } = K;
const S = (w, c = T.ink) => `stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;

/* ================================================================== G2-167: de robot */
const DV = [[0, -1], [1, 0], [0, 1], [-1, 0]];   // omhoog, rechts, omlaag, links
const LR = { L: 'draai naar links', R: 'draai naar rechts' };
const zeg = (s) => (typeof s === 'number' ? `vooruit ${s}` : LR[s]);
/** voert een plan uit: geeft de plek, de richting en alle vakjes van de weg */
function loop(start, plan) { let [x, y, d] = start; const weg = [[x, y]]; for (const s of plan) { if (typeof s === 'number') for (let i = 0; i < s; i++) { x += DV[d][0]; y += DV[d][1]; weg.push([x, y]); } else d = (d + (s === 'R' ? 1 : 3)) % 4; } return { x, y, d, weg }; }
const binnen = (weg, n, muur = []) => weg.every(([x, y]) => x >= 0 && y >= 0 && x < n && y < n && !muur.some((m) => m[0] === x && m[1] === y));
const zelfde = (a, b) => a[0] === b[0] && a[1] === b[1];
const robot = (cx, cy, d, z) => `<g transform="translate(${cx},${cy}) rotate(${d * 90}) scale(${z / 40})"><rect x="-13" y="-11" width="26" height="25" rx="6" fill="${C.codeBlue}" ${S(2.2)}/><path d="M0,-18 L8,-10 H-8 Z" fill="${C.codeRed}" ${S(1.8)}/><circle cx="-5" cy="-3" r="3" fill="#FFFFFF"/><circle cx="5" cy="-3" r="3" fill="#FFFFFF"/><rect x="-17" y="-5" width="4" height="13" rx="2" fill="${T.ink}"/><rect x="13" y="-5" width="4" height="13" rx="2" fill="${T.ink}"/></g>`;
const vlag = (cx, cy, z) => `<g transform="translate(${cx},${cy}) scale(${z / 40})"><path d="M-8,15 V-15" ${S(3)}/><path d="M-7,-15 L13,-8 L-7,0 Z" fill="${C.codeRed}" ${S(1.8)}/></g>`;
/** het veld: n bij n vakjes, robot op start, letters in vakjes, muren, een getekende weg */
function veld(n, c, o) {
  const w = n * c + 4, m = (v) => 2 + v * c + c / 2; let s = '';
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const muur = (o.muur || []).some((q) => q[0] === x && q[1] === y); s += `<rect x="${2 + x * c}" y="${2 + y * c}" width="${c}" height="${c}" fill="${muur ? T.inkSoft : '#FFFFFF'}" stroke="${T.grid}" stroke-width="1.6"/>`; }
  if (o.weg) s += `<path d="M${o.weg.map(([x, y]) => `${m(x)},${m(y)}`).join(' L')}" fill="none" stroke="${C.codeOrange}" stroke-width="4" stroke-dasharray="3 8" stroke-linecap="round"/>`;
  s += robot(m(o.start[0]), m(o.start[1]), o.start[2], c) + Object.entries(o.letters || {}).map(([l, [x, y]]) => tx(m(x), m(y) + 7, l, 21, { c: T.teal })).join('') + (o.vlag ? vlag(m(o.vlag[0]), m(o.vlag[1]), c) : '');
  return svg(w, w, s + `<rect x="2" y="2" width="${n * c}" height="${n * c}" fill="none" stroke="${T.ink}" stroke-width="2.6"/>`, { attr: ` data-gn-fact="${esc(JSON.stringify({ n, start: o.start, letters: o.letters, vlag: o.vlag, muur: o.muur, weg: o.weg }))}"` });
}
const plan = (P, o = {}) => read(P.map((s, i) => `${i + 1}. ${zeg(s)}`).join('\n'), { w: o.w || 200, st: 'padding:7px 13px;font-size:17px;line-height:24px' });
const alle = (P) => P.flatMap((s, i) => (typeof s === 'number' ? [1, 2, 3, 4, 5, 6].filter((k) => k !== s) : [s === 'L' ? 'R' : 'L']).concat(typeof s === 'number' ? ['L', 'R'] : [1, 2, 3, 4, 5, 6]).map((k) => ({ i, k, P: P.map((x, j) => (j === i ? k : x)) })));
const TEL = 'Vooruit 2 is 2 vakjes verder. Het vakje waar de robot staat, telt niet mee.';
const robotPagina = {
  mode: 'robot', loc: 'nl', title: 'Programmeer de robot: maak een stappenplan',
  how: {
    1: 'Speel het eerst na: een kind is de robot en voert precies uit wat de klas zegt. Draaien is een kwartslag op de plaats, de robot gaat dan nog niet vooruit. Op het blad volgen de kinderen het plan met een gum of een pionnetje dat ze echt meedraaien.',
    2: 'Laat de kinderen het blad meedraaien met de robot, dan blijven links en rechts kloppen. Bij opdracht 2 voeren ze het foute plan eerst helemaal uit. Pas daarna zoeken ze de stap waar het misgaat.',
    3: 'De kinderen schrijven eerst zelf een plan, een klasgenoot voert het uit zonder iets te vragen. Gaat het mis, dan verbeteren ze samen één stap en proberen het opnieuw. Er zijn meer goede plannen dan dat in de antwoorden.',
  },
  know: 'Een stappenplan dat iedereen op dezelfde manier uitvoert, heet een algoritme. Met dezelfde start en dezelfde stappen kom je altijd op dezelfde plek uit. Een recept en een bouwtekening werken ook zo.',
  fn(level, v) {
    const pick = K.page().rng.pick;
    if (level === 1) {
      const n = 6, mk = (len) => many(1, () => { const st = [ri(0, n - 1), ri(0, n - 1), ri(0, 3)], P = len === 3 ? [ri(2, 4), pick(['L', 'R']), ri(1, 4)] : [ri(1, 4), pick(['L', 'R']), ri(1, 4), pick(['L', 'R']), ri(1, 3)]; const e = loop(st, P); if (!binnen(e.weg, n) || P[0] === P[2] || P[2] === P[4] || new Set(e.weg.map(String)).size !== e.weg.length) return null;
        const goed = [e.x, e.y], W0 = [loop(st, P.map((s) => (s === 'L' ? 'R' : s === 'R' ? 'L' : s))), loop(st, P.map((s, i) => (i === 0 ? s + 1 : s))), loop(st, P.map((s, i) => (i === 1 ? (s === 'L' ? 'R' : 'L') : s))), loop(st, P.map((s, i) => (i === 0 ? P[2] : i === 2 ? P[0] : s))), loop(st, P.map((s, i) => (i === P.length - 1 ? s + 1 : s)))].filter((q) => binnen([[q.x, q.y]], n)).map((q) => [q.x, q.y]);
        const fout = []; for (const q of W0) if (!e.weg.some((z) => zelfde(z, q)) && !fout.some((z) => zelfde(z, q))) fout.push(q); return fout.length < 2 ? null : { st, P, goed, fout: fout.slice(0, 2) }; })[0];
      const R = [mk(3), mk(5)];
      const p1 = part('Volg het stappenplan. Waar komt de robot uit?', () => col([text(TEL, { fs: 16 }), cols(R.map((r, i) => { const at = seat(r.goed, r.fout, spot(i, 3)), L = Object.fromEntries(at.map((q, k) => ['ABC'[k], q])), g = 'ABC'[at.indexOf(r.goed)]; const l = lab(i); return card(col([row([l, veld(n, 43, { start: r.st, letters: L })], 4, 'align-items:flex-start'), `<div style="min-height:138px;display:flex;align-items:flex-start;margin-left:28px">${plan(r.P, { w: 240 })}</div>`, `<div style="margin-left:28px">${choice(['A', 'B', 'C'], g, { fact: { plan: r.P }, gap: 26 })}</div>`], 10), { st: 'padding:10px 7px' }); }), 2)], 7));
      // the same plan ends at the same place, another plan somewhere else: both come
      const zo = v % 2 === 1, goed = zo ? 'op dezelfde plek' : 'op een andere plek', o = seat(goed, [zo ? 'op een andere plek' : 'op dezelfde plek'], Math.floor(v / 2) % 2);
      const p2 = part(zo ? 'Zet de robot terug op de start. Voer plan a nog een keer uit.' : 'Zet de robot terug op de start. Voer plan a uit, maar sla de laatste stap over.', () => col([card(row([text('Waar komt hij nu uit?'), choice(o, goed, { fact: { vast: zo ? 1 : 0 } })], 18), { h: 54 }), row([text('Hoe weet je dat?'), lines(1, '', zo ? 'de start en de stappen zijn hetzelfde, dus de plek ook' : 'er is een stap minder, dus de robot stopt ergens anders', 510)], 12)], 6));
      return { html: [p1, p2] };
    }
    if (level === 2) {
      const n = 6;
      const A = many(2, () => { const st = [ri(0, n - 1), ri(0, n - 1), ri(0, 3)], P = [ri(1, 4), pick(['L', 'R']), ri(1, 4), pick(['L', 'R']), ri(1, 4)], e = loop(st, P); return !binnen(e.weg, n) || new Set([P[0], P[2], P[4]]).size < 3 || new Set(e.weg.map(String)).size !== e.weg.length ? null : { st, P, e }; }, (x) => x.P.join());
      const gat = [[[0, 1, 4], [1, 2, 3]], [[1, 2, 4], [0, 1, 3]], [[0, 2, 3], [1, 3, 4]], [[1, 3, 4], [0, 2, 3]], [[0, 1, 2], [2, 3, 4]]][(v - 1) % 5];
      const p1 = part('De robot rijdt langs de stippellijn naar de vlag. Vul het stappenplan aan.', () => col([text(TEL, { fs: 16 }), ...A.map((r, i) => { const l = lab(i); return card(row([l, veld(n, 29, { start: r.st, weg: r.e.weg, vlag: [r.e.x, r.e.y] }), col(r.P.map((s, j) => { const h = gat[i].includes(j); return eq(`${j + 1}. ${typeof s === 'number' ? (h ? `vooruit [${s}]` : `vooruit ${s}`) : h ? `draai naar [${LR[s].slice(11)}]` : LR[s]}`, { plain: 1, fs: 18, h: 31, w: typeof s === 'number' ? 46 : 104, nokey: !h }); }), 4)], 24, 'align-items:center'), { st: 'padding:7px 13px' }); })], 8));
      const F = many(1, () => { const st = [ri(0, n - 1), ri(0, n - 1), ri(0, 3)], P = [ri(1, 4), pick(['L', 'R']), ri(1, 4)], g = loop(st, P); if (!binnen(g.weg, n) || P[0] === P[2]) return null; const w = v % 3, B = P.slice(); B[w] = typeof P[w] === 'number' ? P[w] + pick([-1, 1, 2]) : P[w] === 'L' ? 'R' : 'L'; if (typeof B[w] === 'number' && B[w] < 1) return null;
        const e = loop(st, B); if (!binnen(e.weg, n)) return null; const fix = alle(B).filter((q) => { const z = loop(st, q.P); return z.x === g.x && z.y === g.y; }); return fix.length === 1 && fix[0].i === w ? { st, P, B, w, g, e } : null; })[0];
      const p2 = part('Hier klopt één stap niet. De robot moet naar de vlag.', () => row([veld(n, 36, { start: F.st, vlag: [F.g.x, F.g.y] }), col([plan(F.B, { w: 240 }), row([text('Welke stap is fout?'), choice(['1', '2', '3'], String(F.w + 1), { fact: { plan: F.B }, gap: 16, key: `stap ${F.w + 1} is fout` })], 12), row([text('Zo is het goed:'), eq(`[${zeg(F.P[F.w])}]`, { plain: 1, w: 210 })], 10), text('Voer het plan nog eens uit. Klopt het nu?', { fs: 17 })], 13)], 20, 'align-items:center'));
      return { html: [p1, p2] };
    }
    const n = 7;
    const Q = many(1, () => { const st = [ri(0, n - 1), ri(0, n - 1), ri(0, 3)], P = [ri(1, 4), pick(['L', 'R']), ri(2, 4), pick(['L', 'R']), ri(1, 4)], e = loop(st, P); if (!binnen(e.weg, n) || Math.abs(e.x - st[0]) + Math.abs(e.y - st[1]) < 5 || new Set(e.weg.map(String)).size !== e.weg.length) return null;
      const vrij = (x, y) => !e.weg.some((q) => zelfde(q, [x, y])), mu = []; for (let i = 0; i < 60 && mu.length < 8; i++) { const q = [ri(0, n - 1), ri(0, n - 1)]; if (vrij(...q) && !mu.some((z) => zelfde(z, q))) mu.push(q); }
      // geen kortere weg: met één draai mag het niet kunnen
      for (const t of ['L', 'R']) for (let a = 1; a < n; a++) for (let b = 1; b < n; b++) { const z = loop(st, [a, t, b]); if (binnen(z.weg, n, mu) && z.x === e.x && z.y === e.y) return null; }
      return { st, P, e, mu }; })[0];
    const p1 = part('Breng de robot naar de vlag. Hij kan niet door een grijs vakje. Schrijf een stappenplan.', () => { note('bijvoorbeeld: ' + Q.P.map((s, i) => `${i + 1}. ${zeg(s)}`).join('; ')); return row([veld(n, 41, { start: Q.st, vlag: [Q.e.x, Q.e.y], muur: Q.mu }), col([text('vooruit … · draai naar links · draai naar rechts', { fs: 16, w: 340, st: `color:${T.teal}` }), ...[1, 2, 3, 4, 5, 6, 7].map((i) => `<div data-gn-write="1" style="display:flex;gap:8px;width:340px">${text(i + '.', { fs: 17 })}<div class="gn-w" style="flex:1 1 auto;height:31px"></div></div>`)], 4)], 18, 'align-items:center'); });
    const p2 = part('Ruil met een klasgenoot. Die voert jouw plan uit. Wat moest er beter?', () => lines(2, '', 'eigen antwoord: welke stap is veranderd, en waarom'));
    const vier = v % 2 === 1, a = vier ? ri(2, 5) : ri(3, 5), b = vier ? a : a - ri(1, 2), t = pick(['L', 'R']), rechts = vier ? 'een vierkant' : 'een rechthoek', opts = seat(rechts, vier ? ['een driehoek', 'een cirkel'] : ['een driehoek', 'een vierkant'], spot(0, 3));
    const p3 = part('De robot tekent terwijl hij rijdt. Welke figuur komt er op het papier?', () => row([read(vier ? `Herhaal 4 keer:\nvooruit ${a}\n${LR[t]}` : `Herhaal 2 keer:\nvooruit ${a}\n${LR[t]}\nvooruit ${b}\n${LR[t]}`, { w: 230, st: 'padding:7px 13px;font-size:17px;line-height:23px' }), col([choice(opts, rechts, { fact: { herhaal: vier ? 4 : 2, plan: vier ? [a, t] : [a, t, b, t] }, gap: 18 }), row([text(vier ? 'De robot eindigt op dezelfde plek als waar hij begon.' : 'De robot eindigt op een andere plek dan waar hij begon.', { fs: 17, w: 230 }), choice(v % 3 ? ['waar', 'niet waar'] : ['niet waar', 'waar'], vier ? 'waar' : 'niet waar', { fact: { rond: 1 }, stack: true })], 10)], 14)], 18, 'align-items:center'));
    return { html: [p1, p2, p3] };
  },
};

/* ================================================================== K-822: stempelen met blokken */
const kl = [T.tealSoft, T.creamDeep, T.coralSoft];
/** de blokken: 120 × 110 */
const BLOK = {
  kubus: { n: 'kubus', f: { vierkant: 6 }, onder: 'vierkant', s: `<path d="M20,38 H80 V98 H20 Z" fill="${kl[0]}" ${S(3)}/><path d="M20,38 L42,16 H102 L80,38 Z" fill="${T.white}" ${S(3)}/><path d="M80,38 L102,16 V76 L80,98 Z" fill="${kl[1]}" ${S(3)}/>` },
  balk: { n: 'balk', f: { rechthoek: 6 }, onder: 'rechthoek', s: `<path d="M8,62 H88 V98 H8 Z" fill="${kl[2]}" ${S(3)}/><path d="M8,62 L30,42 H110 L88,62 Z" fill="${T.white}" ${S(3)}/><path d="M88,62 L110,42 V78 L88,98 Z" fill="${kl[1]}" ${S(3)}/>` },
  cilinder: { n: 'cilinder', f: { cirkel: 2 }, onder: 'cirkel', s: `<path d="M28,28 V86 A32,13 0 0 0 92,86 V28 Z" fill="${kl[0]}" ${S(3)}/><ellipse cx="60" cy="28" rx="32" ry="13" fill="${T.white}" ${S(3)}/>` },
  kegel: { n: 'kegel', f: { cirkel: 1 }, onder: 'cirkel', s: `<path d="M60,10 L24,86 A36,13 0 0 0 96,86 Z" fill="${kl[2]}" ${S(3)}/>` },
  piramide: { n: 'piramide', f: { vierkant: 1, driehoek: 4 }, onder: 'vierkant', s: `<path d="M62,10 L14,82 L72,102 Z" fill="${kl[0]}" ${S(3)}/><path d="M62,10 L72,102 L108,74 Z" fill="${kl[1]}" ${S(3)}/>` },
  dak: { n: 'dakblok', f: { driehoek: 2, rechthoek: 3 }, onder: 'rechthoek', s: `<path d="M34,28 L8,92 H60 Z" fill="${kl[2]}" ${S(3)}/><path d="M34,28 L86,18 L112,82 L60,92 Z" fill="${kl[1]}" ${S(3)}/>` },
};
const VORM = { cirkel: `<circle cx="40" cy="40" r="27" fill="${T.teal}"/>`, vierkant: `<rect x="14" y="14" width="52" height="52" fill="${T.teal}"/>`, rechthoek: `<rect x="7" y="24" width="66" height="32" fill="${T.teal}"/>`, driehoek: `<path d="M40,13 L70,65 H10 Z" fill="${T.teal}"/>` };
const TEKEN = { ster: ['de ster', `<path d="M20,3 L25,15 L38,16 L28,24 L31,37 L20,30 L9,37 L12,24 L2,16 L15,15 Z" fill="${C.codeYellow}" ${S(2)}/>`], hart: ['het hart', `<path d="M20,36 C2,22 3,7 12,7 C17,7 20,11 20,14 C20,11 23,7 28,7 C37,7 38,22 20,36 Z" fill="${C.codeRed}" ${S(2)}/>`], maan: ['de maan', `<path d="M27,4 A17,17 0 1 0 36,28 A14,14 0 0 1 27,4 Z" fill="${C.codeYellow}" ${S(2)}/>`], wolk: ['de wolk', `<path d="M10,31 A7,7 0 0 1 9,17 A9,9 0 0 1 25,12 A8,8 0 0 1 32,18 A7,7 0 0 1 31,31 Z" fill="${T.tealSoft}" ${S(2)}/>`] };
const blok = (k, px) => svg(120, 110, BLOK[k].s, { px, attr: ` data-gn-blok="${k}"` });
const vorm = (k, px) => svg(80, 80, VORM[k], { px, attr: ` data-gn-vorm="${k}"` });
/** drie plaatjes, één is goed; het kind omcirkelt */
const keus = (L, goed, teken, o = {}) => `<div data-gn-item="omcirkel" data-gn-fact="${esc(JSON.stringify(o.fact || {}))}" style="display:flex;gap:12px">${L.map((k) => `<span data-gn-opt="${k}" data-gn-right="${k === goed ? 1 : 0}" data-gn-box style="box-sizing:border-box;width:${o.w || 122}px;height:${o.h || 118}px;border:2px solid ${T.grid};border-radius:16px;background:#FFFFFF;display:flex;align-items:center;justify-content:center">${teken(k)}</span>`).join('')}</div>`;
const pijl = svg(38, 26, `<path d="M3,13 H26" ${S(4, T.inkSoft)}/><path d="M35,13 L23,5 V21 Z" fill="${T.inkSoft}"/>`);
const stempel = {
  mode: 'stempel', loc: 'nl', title: 'Blokken stempelen: welke vorm hoort erbij?',
  how: {
    1: 'Begin met echte blokken en een stempelkussen of een dun laagje verf. Laat de kinderen eerst voorspellen welke vorm de onderkant maakt en dan stempelen. Op het blad omcirkelen ze de afdruk van de onderkant.',
    2: 'Leg vier afdrukken op tafel en zet de blokken ernaast. Welk blok heeft dit gemaakt? De kinderen draaien het blok rond en voelen aan elke kant. Op het blad omcirkelen ze het blok dat de afdruk kan maken.',
    3: 'Laat de kinderen een doosje openknippen en alle kanten neerleggen. Op het blad zien ze alle afdrukken van één blok. Ze tellen de vormen en omcirkelen het blok dat erbij hoort.',
  },
  know: 'Een vierkant, een cirkel, een driehoek en een rechthoek zijn plat: je kunt ze tekenen en stempelen. Een blok kun je vastpakken en omdraaien. De kanten van een blok zijn platte vormen; de ronde kant van een cilinder of kegel rolt.',
  fn(level, v) {
    const ST = [['ster', 'hart', 'maan', 'wolk'], ['maan', 'wolk', 'ster', 'hart'], ['wolk', 'ster', 'hart', 'maan'], ['hart', 'maan', 'wolk', 'ster'], ['ster', 'wolk', 'maan', 'hart']][(v - 1) % 5], say = [];
    const PL = [[0, 2, 1, 1], [2, 1, 0, 2], [1, 0, 2, 0], [2, 0, 1, 2], [1, 2, 0, 1]][(v - 1 + level) % 5];
    const rij = (i, links, rechts, key, vraag, h) => { K.page().lab = `Rij met ${TEKEN[ST[i]][0]}: `; note(key); say.push(`Rij met ${TEKEN[ST[i]][0]}: ${vraag}`); return card(row([svg(40, 40, TEKEN[ST[i]][1], { px: 42 }), links, pijl, rechts], 14, 'justify-content:space-between;width:100%'), { h, st: 'background:' + T.cream }); };
    if (level === 1) {
      const sets = [['cilinder', 'kubus', 'balk', 'kegel'], ['piramide', 'cilinder', 'balk', 'kubus'], ['kegel', 'balk', 'kubus', 'cilinder'], ['balk', 'kegel', 'cilinder', 'piramide'], ['kubus', 'balk', 'piramide', 'kegel']][(v - 1) % 5];
      const fout = { kubus: [['cirkel', 'driehoek'], ['driehoek', 'cirkel']], balk: [['cirkel', 'driehoek'], ['driehoek', 'cirkel']], cilinder: [['rechthoek', 'driehoek'], ['vierkant', 'driehoek']], kegel: [['driehoek', 'vierkant'], ['driehoek', 'rechthoek']], piramide: [['driehoek', 'cirkel'], ['cirkel', 'driehoek']] };
      const p = part(null, () => col(sets.map((k, i) => { const g = BLOK[k].onder; return rij(i, blok(k, 124), keus(seat(g, fout[k][(v + i) % 2], PL[i]), g, (x) => vorm(x, 88), { fact: { blok: k } }), `${BLOK[k].n}, onderkant: ${g}`, 'Kijk naar het blok. Stel je voor dat je de onderkant op papier stempelt. Welke vorm komt er dan?', 146); }), 11));
      return { html: [p], say };
    }
    if (level === 2) {
      // a square: no balk and no dakblok beside it (their ends can be square, or look it); a rectangle: no cilinder (it leaves one when it rolls)
      const opg = {
        cirkel: [['cilinder', ['kubus', 'piramide']], ['kegel', ['balk', 'dak']], ['cilinder', ['dak', 'balk']], ['kegel', ['piramide', 'kubus']], ['cilinder', ['dak', 'kubus']]],
        vierkant: [['kubus', ['cilinder', 'kegel']], ['piramide', ['kegel', 'cilinder']], ['kubus', ['kegel', 'cilinder']], ['piramide', ['cilinder', 'kegel']], ['kubus', ['cilinder', 'kegel']]],
        rechthoek: [['balk', ['kegel', 'piramide']], ['dak', ['piramide', 'kegel']], ['balk', ['piramide', 'kegel']], ['dak', ['kegel', 'piramide']], ['balk', ['kegel', 'piramide']]],
        driehoek: [['piramide', ['kubus', 'cilinder']], ['dak', ['cilinder', 'balk']], ['piramide', ['balk', 'kegel']], ['dak', ['kegel', 'kubus']], ['piramide', ['balk', 'kubus']]],
      };
      const vs = [['cirkel', 'driehoek', 'vierkant', 'rechthoek'], ['vierkant', 'rechthoek', 'cirkel', 'driehoek'], ['driehoek', 'cirkel', 'rechthoek', 'vierkant'], ['rechthoek', 'vierkant', 'driehoek', 'cirkel'], ['cirkel', 'rechthoek', 'driehoek', 'vierkant']][(v - 1) % 5];
      const p = part(null, () => col(vs.map((f, i) => { const [g, w] = opg[f][(v + ['cirkel', 'vierkant', 'rechthoek', 'driehoek'].indexOf(f)) % 5]; return rij(i, vorm(f, 100), keus(seat(g, w, PL[i]), g, (x) => blok(x, 104), { fact: { vorm: f }, w: 130 }), `${f}: ${BLOK[g].n}`, 'Kijk naar de afdruk. Welk blok kan die maken?', 146); }), 11));
      return { html: [p], say };
    }
    const F = (k) => Object.entries(BLOK[k].f).flatMap(([f, n]) => Array.from({ length: n }, () => f));
    // each block comes on three or four of the five copies, every time beside two other blocks: [block, the two others]
    const sets = [
      [['piramide', ['dak', 'kubus']], ['cilinder', ['kegel', 'kubus']], ['dak', ['piramide', 'balk']], ['kubus', ['piramide', 'cilinder']]],
      [['dak', ['balk', 'kubus']], ['balk', ['dak', 'cilinder']], ['piramide', ['kubus', 'kegel']], ['cilinder', ['balk', 'kegel']]],
      [['cilinder', ['kegel', 'piramide']], ['kegel', ['cilinder', 'dak']], ['kubus', ['balk', 'kegel']], ['dak', ['piramide', 'kubus']]],
      [['balk', ['kubus', 'kegel']], ['dak', ['kegel', 'piramide']], ['kegel', ['piramide', 'cilinder']], ['piramide', ['dak', 'balk']]],
      [['kubus', ['dak', 'balk']], ['kegel', ['cilinder', 'kubus']], ['piramide', ['kegel', 'dak']], ['balk', ['kubus', 'dak']]],
    ][(v - 1) % 5];
    const p = part(null, () => col(sets.map(([k, fout], i) => { const L = F(k); return rij(i, `<div data-gn-afdruk="${esc(JSON.stringify(BLOK[k].f))}" style="width:150px;display:flex;flex-wrap:wrap;gap:3px;justify-content:center">${L.map((f) => vorm(f, L.length > 2 ? 46 : 66)).join('')}</div>`, keus(seat(k, fout, PL[i]), k, (x) => blok(x, 96), { fact: { alle: 1 }, w: 116 }), `${Object.entries(BLOK[k].f).map(([f, n]) => `${n} × ${f}`).join(' en ')}: ${BLOK[k].n}`, 'Tel de vormen. Welk blok heeft precies deze kanten?', 146); }), 11));
    return { html: [p], say: say.concat('Een dakblok lijkt op het dak van een huis.') };
  },
};
module.exports = { PAGES: { 'G2-167': robotPagina, 'K-822': stempel }, loop, binnen, alle, BLOK };
