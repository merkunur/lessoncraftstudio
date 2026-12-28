/**
 * _da-math-23-data.js: tables, surveys and charts (batch da-math-23, 2026-12-28).
 *   tabel G2-940 · sporg G2-971 (2. klasse)      undersogelse G3-632 · toveje G3-183 (3. klasse)
 * All results on these pages are invented; the pages for the teacher say so.
 */
'use strict';
const K = require('./_da-math-23-kit.js'), G = require('./_da-math-23-art.js');
const { part, lab, card, cols, col, row, text, read, box, eq, choice, lines, mid, svg, shows, taulu, ri, shuffle, many, kopio, spot, joo, seat, note, page } = K;
const { pylvaat } = G, sum = (l) => l.reduce((a, b) => a + b, 0), FUND = 'Tallene på siden er fundet på til øvelsen.';
const fri = (w, h = 36) => box(null, { w, h });
/** the counts differ, so that « flest » and « færrest » have one answer */
const tal = (n, a, b, lo = 0, hi = 999) => many(1, () => { const l = Array.from({ length: n }, () => ri(a, b)); return new Set(l).size < n || sum(l) < lo || sum(l) > hi ? null : l; }, (x) => x.join())[0];
const sagt = (s) => `»${s}«`;

/* ------------------------------------------------------------------ G2-940 */
const T1 = [
  { t: 'Klassernes kæledyr', r: ['katte', 'hunde', 'kaniner'], c: ['2.A', '2.B', '2.C'], q: (r, c) => `Hvor mange ${r} er der i ${c}?`, a: (n, r) => `${n} ${r}`, y: 'kæledyr' },
  { t: 'Lånte bøger', r: ['eventyr', 'fagbøger', 'tegneserier'], c: ['man', 'tir', 'ons'], n: ['mandag', 'tirsdag', 'onsdag'], q: (r, c) => `Hvor mange ${r} blev der lånt ${c}?`, a: (n, r) => `${n} ${r}`, y: 'bøger' },
  { t: 'Frugt til turen', r: ['æbler', 'bananer', 'pærer'], c: ['2.A', '2.B', '2.C'], q: (r, c) => `Hvor mange ${r} har ${c} med?`, a: (n, r) => `${n} ${r}`, y: 'stykker frugt' },
  { t: 'Fritidsaktiviteter', r: ['fodbold', 'svømning', 'dans'], c: ['2.A', '2.B', '2.C'], q: (r, c) => `Hvor mange børn i ${c} går til ${r}?`, a: (n, r) => `${n} børn til ${r}`, i: (n, r) => `${n} børn i alt til ${r}`, y: 'børn' },
  { t: 'Salg på skolens marked', r: ['boller', 'muffins', 'småkager'], c: ['ons', 'tors', 'fre'], n: ['onsdag', 'torsdag', 'fredag'], q: (r, c) => `Hvor mange ${r} blev der solgt ${c}?`, a: (n, r) => `${n} ${r}`, y: 'stykker bagværk' },
];
const sp = (A, i, j) => A.q(A.r[i], (A.n || A.c)[j]);
const Tt = (A, M, o = {}) => mid(taulu([[A.t, ...A.c], ...A.r.map((x, i) => [x, ...M[i]])], { side: 1, w: o.w || 540, h: o.h || 42, fact: { taulu: M, rivit: A.r, sarakkeet: A.c } }));
const UGE = [['man', 'tir', 'ons', 'tors', 'fre'], ['mandag', 'tirsdag', 'onsdag', 'torsdag', 'fredag']];
const tabel = {
  mode: 'tabel', title: 'Tabel: række, kolonne og dit eget spørgsmål',
  how: {
    1: 'En række går fra venstre mod højre, og en kolonne går oppefra og ned. Barnet fører en finger langs rækken og en anden ned ad kolonnen, til de mødes.',
    2: 'Barnet læser først diagrammets titel og akserne. Først bagefter sammenligner I, hvor høje søjlerne er.',
    3: 'Et godt spørgsmål kan man svare på ved at se i tabellen eller ved at regne med tallene. Prøv spørgsmålene med en makker.',
  },
  know: `En række er vandret, og en kolonne er lodret. ${FUND}`,
  fn(level) {
    const A = T1[(page().v + level) % 5], hi = A.t === 'Fritidsaktiviteter' || A.t === 'Klassernes kæledyr' ? 9 : 14;
    if (level === 1) {
      const M = many(3, () => tal(3, 2, hi), (x) => x.join())  , r = ri(0, 2), c = ri(0, 2);
      const p1 = part(`Farv rækken »${A.r[r]}« blå og kolonnen »${A.c[c]}« gul.`, () => { note(`blå: ${A.r[r]}, ${M[r].join(', ')}; gul: ${A.c[c]}, ${M.map((x) => x[c]).join(', ')}`); return Tt(A, M, { h: 48 }); });
      const Q = many(4, () => [ri(0, 2), ri(0, 2)], (x) => x.join('-'));
      const p2 = part('Find svaret i tabellen.', () => cols(Q.map(([i, j], k) => card([lab(k), text(sp(A, i, j), { w: 218 }), eq(`[${M[i][j]}]`, { plain: 1, w: 48, why: `${M[i][j]} = ${M[i][j]}` })], { h: 68, st: 'padding:7px 9px;justify-content:space-between' })), 2));
      const a = ri(0, 2), b = ri(0, 2);
      const p3 = part('Læg tallene sammen.', () => col([card([lab(0), text(`Hvor meget er der i alt i rækken »${A.r[a]}«?`, { w: 420 }), eq(`[${sum(M[a])}]`, { plain: 1, w: 52, why: `${M[a].join(' + ')} = ${sum(M[a])}` })], { h: 54 }), card([lab(1), text(`Hvor meget er der i alt i kolonnen »${A.c[b]}«?`, { w: 420 }), eq(`[${sum(M.map((x) => x[b]))}]`, { plain: 1, w: 52, why: `${M.map((x) => x[b]).join(' + ')} = ${sum(M.map((x) => x[b]))}` })], { h: 54 })], 7));
      const p4 = part('Hvilket ord passer? Sæt ring.', () => cols((joo(0, 1, 'rs') ? [1, 0] : [0, 1]).map((q) => [['Den går oppefra og ned.', 'kolonne'], ['Den går fra venstre mod højre.', 'række']][q]).map(([t, k], i) => card([lab(i), col([text(t), choice(['række', 'kolonne'], k, { w: 88, fact: { sana: t } })], 6)], { st: 'padding:8px 9px' })), 2));
      return { html: [p1, p2, p3, p4] };
    }
    if (level === 2) {
      const V = tal(5, 2, 9), mx = V.indexOf(Math.max(...V)), mn = V.indexOf(Math.min(...V)), W = [['Lånte bøger', 'bøger', 'blev der lånt'], ['Glemte vanter på skolen', 'vanter', 'blev der glemt'], ['Samlede flasker', 'flasker', 'blev der samlet'], ['Solgte boller i boden', 'boller', 'blev der solgt'], ['Plantede løg i skolehaven', 'løg', 'blev der plantet']][page().v % 5], ax = `antal ${W[1]}`;
      const p1 = part(`Se på søjlediagrammet: ${W[0]}.`, () => { page().printed.push(...V.map(String)); return mid(pylvaat(V, UGE[0], { x: 'ugedag', y: ax, bw: 78, rh: 18, top: 10 })); });
      const p2 = part('Sæt ring om det rigtige svar.', () => col([card([lab(0), text('Hvad viser den lodrette akse?', { w: 236 }), choice(seat(ax, ['ugedag', 'klokkeslæt'], spot(0, 3, 'a')), ax, { gap: 6, fs: 16, fact: { akseli: 'y' } })], { h: 48, st: 'padding:6px 10px' }), card([lab(1), text('Hvilken søjle er højest?', { w: 210 }), choice(UGE[0], UGE[0][mx], { w: 58, gap: 6, fact: { korkein: V } })], { h: 48, st: 'padding:6px 10px' })], 6));
      const [a, b] = many(1, () => { const q = shuffle([0, 1, 2, 3, 4]).slice(0, 2); return V[q[0]] > V[q[1]] && !(q[0] === mx && q[1] === mn) ? q : null; }, () => 'ab')[0];
      const p3 = part('Se på diagrammet, og regn.', () => col([card([lab(0), text(`Hvor mange flere ${W[1]} ${W[2]} ${UGE[1][a]} end ${UGE[1][b]}?`, { w: 440 }), eq(`[${V[a]}] − [${V[b]}] = [${V[a] - V[b]}]`, { w: 42, fs: 20 })], { h: 56, st: 'padding:7px 10px' }), card([lab(1), text(`Hvor mange ${W[1]} ${W[2]} i hele ugen?`, { w: 440 }), eq(`[${sum(V)}]`, { plain: 1, w: 52, why: `${V.join(' + ')} = ${sum(V)}` })], { h: 56, st: 'padding:7px 10px' })], 7));
      const [own, exq, exa] = kopio([['Skriv dit eget spørgsmål til diagrammet, og svar på det.', 'Hvilken dag var der færrest?', UGE[1][mn]], ['Skriv et spørgsmål, hvor man skal lægge to tal sammen. Svar på det.', `Hvor mange ${W[1]} ${W[2]} i alt mandag og tirsdag?`, V[0] + V[1]], ['Skriv et spørgsmål, hvor man skal trække to tal fra hinanden. Svar på det.', `Hvor mange flere ${W[1]} ${W[2]} ${UGE[1][mx]} end ${UGE[1][mn]}?`, V[mx] - V[mn]], ['Skriv et spørgsmål, hvor svaret er en ugedag. Svar på det.', `Hvilken dag ${W[2]} flest ${W[1]}?`, UGE[1][mx]], ['Skriv et spørgsmål, der begynder med »Hvor mange«. Svar på det.', `Hvor mange ${W[1]} ${W[2]} onsdag?`, V[2]]]);
      const p4 = part(own, () => col([lines(1, 'Spørgsmål:', `for eksempel: ${exq}`), lines(1, 'Svar:', `svar på eksemplet: ${exa}`)], 2));
      return { html: [p1, p2, p3, p4] };
    }
    const M = many(3, () => tal(3, 3, hi + 3), (x) => x.join()), i = ri(0, 2), tot = sum(M[i]);
    const p1 = part('Se på tabellen.', () => Tt(A, M, { h: 38 }));
    const S = many(1, () => { const a = ri(0, 2), b = ri(0, 2); return a === i || M.flat().filter((x) => x === M[a][b]).length > 1 ? null : [a, b]; }, () => 's')[0];
    const p2 = part('Her er svaret. Hvilket spørgsmål passer? Skriv det.', () => col([card(col([row([lab(0), text(`Svar: ${A.a(M[S[0]][S[1]], A.r[S[0]])}`)], 6), lines(1, 'Spørgsmål:', `for eksempel: ${sp(A, S[0], S[1])}`, 630)], 2)), card(col([row([lab(1), text(`Svar: ${A.i ? A.i(tot, A.r[i]) : `${A.a(tot, A.r[i])} i alt`}`)], 6), lines(1, 'Spørgsmål:', `for eksempel: Hvor mange er der i alt i rækken »${A.r[i]}«?`, 630)], 2))], 8));
    const [q1, q2] = many(1, () => { const q = shuffle([0, 1, 2]).slice(0, 2), s = q.map((x) => sum(M.map((r) => r[x]))); return s[0] > s[1] ? q : null; }, () => 'q')[0], s1 = sum(M.map((r) => r[q1])), s2 = sum(M.map((r) => r[q2]));
    const p3 = part('Sammenlign to kolonner.', () => card(col([text(`Hvor mange flere ${A.y} er der i alt i kolonnen »${A.c[q1]}« end i kolonnen »${A.c[q2]}«?`, { w: 640 }), eq(`[${s1}] − [${s2}] = [${s1 - s2}]`, { w: 54, why: `${M.map((r) => r[q1]).join(' + ')} = ${s1}` })], 8), { st: 'padding:10px 12px' }));
    const [own, god] = kopio([['Skriv to spørgsmål til tabellen. Giv dem til din makker.', 'man kan finde svaret i tabellen eller regne det ud med tallene'], ['Skriv et spørgsmål om en række og et om en kolonne. Giv dem til din makker.', 'for eksempel hvor meget der er i alt i rækken, og hvor meget der er i alt i kolonnen'], ['Skriv to spørgsmål til tabellen, hvor man skal regne for at svare.', 'man skal lægge tal fra tabellen sammen eller trække dem fra hinanden'], ['Skriv et let og et svært spørgsmål til tabellen. Giv dem til din makker.', 'svaret på det lette står i et felt, og svaret på det svære skal regnes ud'], ['Skriv et spørgsmål med ordet »flest« og et med ordet »færrest«.', 'man finder svaret ved at sammenligne tallene i en række eller en kolonne']]);
    const p4 = part(own, () => col([lines(1, '1.', god), lines(1, '2.')], 5));
    return { html: [p1, p2, p3, p4] };
  },
};

/* ------------------------------------------------------------------ G2-971 */
/** tally marks: every fifth stroke lies across the four before it */
const streger = (n) => { let b = '', x = 5; for (let i = 0; i < n; i++) { if (i % 5 === 4) { b += G.line(x - 34, 24, x - 2, 6, { w: 2.2 }); x += 9; } else { b += G.line(x, 4, x, 26, { w: 2.2 }); x += 8; } } return shows(svg(Math.max(20, x + 4), 30, b, { attr: ' data-lcs-prim="sk-art"' }), { tukki: n }); };
const KY = [
  { q: 'Hvad laver du helst i frikvarteret?', o: ['tagfat', 'fodbold', 'sjipning', 'gemmeleg'], t: 'Leg', no: 'Diagrammet viser, hvem der løber hurtigst.' },
  { q: 'Hvilken årstid kan du bedst lide?', o: ['forår', 'sommer', 'efterår', 'vinter'], t: 'Årstid', no: 'Diagrammet viser, hvordan vejret er i dag.' },
  { q: 'Hvilket kæledyr ville du helst have?', o: ['kat', 'hund', 'kanin', 'hamster'], t: 'Kæledyr', no: 'Diagrammet viser, hvad dyrene spiser.' },
  { q: 'Hvilken frugt kan du bedst lide?', o: ['æble', 'banan', 'pære', 'appelsin'], t: 'Frugt', no: 'Diagrammet viser, hvad frugten koster.' },
  { q: 'Hvilket instrument vil du gerne spille på?', o: ['guitar', 'klaver', 'trommer', 'fløjte'], t: 'Instrument', no: 'Diagrammet viser, hvilket instrument der er dyrest.' },
];
const sporg = {
  mode: 'sporg', title: 'Spørg klassen: hvad fortæller diagrammet?',
  how: {
    1: 'Tæl stregerne fem ad gangen: Den skrå streg er altid nummer fem. Barnet farver søjlerne nedefra og op.',
    2: 'Spørg til hver sætning: Hvor på diagrammet kan man se det? Diagrammet viser, hvor mange der har svaret hvad, men ikke hvorfor.',
    3: 'Barnet spørger mindst ti personer og sætter en streg for hvert svar. Alle svarer kun en gang.',
  },
  know: `I en undersøgelse får alle det samme spørgsmål, og man aftaler svarmulighederne på forhånd. ${FUND}`,
  fn(level) {
    const Y = KY[(page().v + level) % 5];
    if (level === 1) {
      const V = tal(4, 2, 9, 18, 26);
      const p1 = part(`En klasse fik spørgsmålet: »${Y.q}« Tæl stregerne.`, () => mid(taulu([[Y.t, 'Svar', 'Antal'], ...Y.o.map((o, i) => { page().lab = ''; return [o, streger(V[i]), eq(`[${V[i]}]`, { plain: 1, w: 50, h: 32, key: `${o} ${V[i]}`, why: `${V[i]} = ${V[i]}` })]; })], { w: 620, h: 44, cw: [200, 220, 200] })));
      const p2 = part('Farv søjlerne, så de passer.', () => { note(`søjlernes højde: ${Y.o.map((o, i) => `${o} ${V[i]}`).join(', ')}`); return mid(pylvaat(V, Y.o, { tyhja: 1, bw: 108, rh: 19, top: 10, y: 'antal svar' })); });
      const mx = V.indexOf(Math.max(...V)), p3 = part('Hvad fortæller diagrammet?', () => col([card([lab(0), text('Hvad fik flest svar?', { w: 214 }), choice(Y.o, Y.o[mx], { gap: 6, fs: 16, fact: { eniten: V } })], { h: 48, st: 'padding:6px 9px' }), card([lab(1), text('Hvor mange børn svarede?', { w: 214 }), eq(`[${sum(V)}]`, { plain: 1, w: 52, why: `${V.join(' + ')} = ${sum(V)}` })], { h: 48, st: 'padding:6px 9px' })], 6));
      return { html: [p1, p2, p3] };
    }
    if (level === 2) {
      const V = tal(4, 2, 10, 18, 27), mx = V.indexOf(Math.max(...V)), mn = V.indexOf(Math.min(...V));
      const p1 = part(`Spørgsmålet var: »${Y.q}« Se på diagrammet.`, () => { page().printed.push(...V.map(String)); return mid(pylvaat(V, Y.o, { bw: 108, rh: 18, top: 11, y: 'antal svar' })); });
      const [a, b] = many(1, () => { const q = shuffle([0, 1, 2, 3]).slice(0, 2); return V[q[0]] > V[q[1]] + 1 ? q : null; }, () => 'ab')[0], d = V[a] - V[b], t1 = joo(0, 4, 'd'), t2 = joo(1, 4, 'd'), t3 = !(t1 || t2) || !!kopio([1, 0, 1, 0, 1]), dx = t2 ? d : d + 1;
      const ST = [[`${sagt(Y.o[t1 ? mx : mn])} fik flest svar.`, t1, `${Math.max(...V)} > ${V[mn]}`], [`${sagt(Y.o[a])} fik ${dx} flere svar end ${sagt(Y.o[b])}.`, t2, `${V[a]} − ${V[b]} = ${d}`], [Y.no, false, null], [`${sum(V) + (t3 ? 0 : 3)} børn svarede.`, t3, `${V.join(' + ')} = ${sum(V)}`]];
      const p2 = part('Er det rigtigt? Sæt ring.', () => col(shuffle(ST).map(([t, k, w], i) => card([lab(i), text(t, { w: 420 }), choice(['ja', 'nej'], k ? 'ja' : 'nej', { w: 80, gap: 7, ...(w === null ? { fact: { syy: t } } : { why: w }) })], { h: 50, st: 'padding:6px 10px' })), 6));
      const [own, god] = kopio([['Skriv to ting, som man kan se i diagrammet.', `for eksempel: ${sagt(Y.o[mn])} fik færrest svar`], ['Skriv to spørgsmål, som diagrammet kan svare på.', `for eksempel: Hvor mange valgte ${Y.o[1]}?`], ['Skriv to ting, som diagrammet ikke fortæller.', 'for eksempel: hvorfor de valgte det'], ['Sammenlign to af søjlerne. Skriv to sætninger.', 'for eksempel: hvor mange flere eller færre den ene fik'], ['Skriv en rigtig og en forkert sætning om diagrammet. Lad en makker finde den forkerte.', 'barnets egne sætninger']]);
      const p3 = part(own, () => col([lines(1, '1.', god), lines(1, '2.')], 4));
      return { html: [p1, p2, p3] };
    }
    const Z = kopio([['børnenes yndlingsdyr', 'kat, hund, hest, andet'], ['yndlingsmad', 'pasta, pizza, frikadeller, andet'], ['det sjoveste om vinteren', 'kælke, skøjte, bygge snemand, andet'], ['yndlingsfarver', 'blå, rød, grøn, en anden'], ['det bedste legeredskab', 'gynge, rutsjebane, klatrestativ, andet']]);
    const p1 = part(`Lav en undersøgelse, for eksempel om ${Z[0]}. Skriv dit spørgsmål.`, () => lines(1, '', `et spørgsmål, som alle kan svare på med en af mulighederne, for eksempel ${Z[1]}`));
    const p2 = part('Spørg mindst ti personer. Sæt en streg for hvert svar.', () => mid(taulu([['Svarmulighed', 'Streger', 'Antal'], ...[0, 1, 2, 3].map(() => [fri(180, 26), fri(250, 26), fri(60, 26)])], { w: 640, h: 35 })));
    const p3 = part('Tegn et søjlediagram. Skriv svarmulighederne under søjlerne.', () => { note('søjlerne er lige så høje som tallene i tabellen'); return mid(pylvaat([0, 0, 0, 0], ['', '', '', ''], { tyhja: 1, bw: 112, rh: 18, top: 10, y: 'antal svar' })); });
    const p4 = part(kopio(['Hvad fandt du ud af? Hvad fortæller diagrammet ikke?', 'Hvad fandt du ud af? Hvad overraskede dig?', 'Hvor mange svarede i alt? Hvad fik flest svar?', 'Tror du, at en anden klasse ville svare det samme? Forklar.', 'Skriv et spørgsmål til dit diagram, og lad en makker svare.']), () => lines(3, '', kopio(['for eksempel: … fik flest svar, men diagrammet fortæller ikke hvorfor', ...Array(4).fill('barnets eget svar, som passer til diagrammet')])));
    return { html: [p1, p2, p3, p4] };
  },
};

/* ------------------------------------------------------------------ G3-632 */
/** the answers of each study stand from the most to the least that is believable; the page mixes the columns */
const TU = [
  { t: 'Hvilke fugle kommer til foderbrættet om vinteren?', o: ['musvit', 'blåmejse', 'solsort', 'skade'], y: 'antal fugle', e: ['Hvor mange æg lægger en blåmejse eller en musvit?', 'Hvor højt kan en skade flyve?'], f: 'Der kommer flest musvitter og færrest skader.', s: 'fugle' },
  { t: 'Hvilke bøger bliver der lånt flest af på skolens bibliotek?', o: ['tegneserier', 'spænding', 'fagbøger', 'digte'], y: 'antal lån', e: ['Hvem har skrevet bogen?', 'Hvor mange sider er der i en tegneserie fra biblioteket?'], f: 'Der bliver lånt flest tegneserier og færrest digte.', s: 'lån' },
  { t: 'Hvad kører forbi skolen på en time?', o: ['biler', 'cykler', 'lastbiler', 'busser'], y: 'antal', e: ['Hvor mange passagerer er der i bussen?', 'Hvor hurtigt kører en lastbil?'], f: 'Der kører flest biler og færrest busser forbi.', s: 'biler, cykler, lastbiler og busser' },
  { t: 'Hvilken sport går eleverne til?', o: ['fodbold', 'svømning', 'håndbold', 'tennis'], y: 'antal elever', e: ['Hvor stor er den svømmehal, vi bruger?', 'Hvor mange mål blev der i kampen?'], f: 'Flest går til fodbold, og færrest går til tennis.', s: 'elever' },
  { t: 'Hvilket affald ligger der på jorden ved skolen?', o: ['plastik', 'papir', 'metal', 'glas'], y: 'antal stykker', e: ['Hvem har smidt affaldet på jorden ved skolen?', 'Hvad vejer en glasflaske?'], f: 'Der er mest plastik og mindst glas.', s: 'stykker affald' },
];
const undersogelse = {
  mode: 'undersogelse', title: 'Min egen undersøgelse: fra spørgsmål til diagram',
  how: {
    1: 'Spørg først: Kan man svare på spørgsmålet ved at tælle de her ting? Se så på aksen, og find ud af, hvor meget et mellemrum er.',
    2: 'Barnet finder det største tal i tabellen og prøver, om det kan være på aksen. Når et mellemrum er 2, slutter søjlen for et ulige tal midt mellem to streger.',
    3: 'I en undersøgelse samler man oplysninger, før man svarer. Gættet må gerne være forkert: Sammenlign det med resultatet til sidst. Skriv bagefter den samme tabel i et regneark, og lad programmet tegne diagrammet.',
  },
  know: `En undersøgelse går fra spørgsmål til optælling, tabel, søjlediagram og svar. ${FUND}`,
  fn(level) {
    const Y0 = TU[(page().v + level) % 5], orden = kopio([[1, 0, 2, 3], [3, 1, 0, 2], [2, 3, 1, 0], [0, 2, 3, 1], [1, 3, 0, 2]]), Y = { ...Y0, o: orden.map((i) => Y0.o[i]) }, trolig = (V) => { const s = V.slice().sort((a, b) => b - a); return orden.map((i) => s[i]); };
    if (level === 1) {
      const V = many(1, () => { const l = Array.from({ length: 4 }, () => ri(2, 10) * 2); return new Set(l).size < 4 ? null : trolig(l); }, (x) => x.join())[0], h = shuffle([0, 1, 2, 3]).slice(0, 2).sort((a, b) => a - b);
      const p1 = part('Eleverne har talt og skrevet i en tabel. Hvad var deres spørgsmål? Sæt ring.', () => col([mid(taulu([Y.o, V.map(String)], { w: 600, h: 40, fact: { tiedot: V } })), choice(seat(Y.t, Y.e, spot(0, 3, 't')), Y.t, { stack: 1, w: 500, fs: 17, fact: { tutkimuskysymys: Y.o } })], 9));
      const p2 = part('Et mellemrum er 2. Tegn de søjler, der mangler.', () => { note(h.map((i) => `${Y.o[i]} ${V[i]}`).join(', ')); return mid(pylvaat(V, Y.o, { step: 2, top: 11, puuttuu: h, bw: 112, rh: 19, y: Y.y })); });
      const mx = V.indexOf(Math.max(...V)), mn = V.indexOf(Math.min(...V));
      const p3 = part('Se på diagrammet, og svar.', () => col([card([lab(0), text('Hvilken søjle er højest?', { w: 190 }), choice(Y.o, Y.o[mx], { gap: 6, fs: 16, fact: { eniten: V } })], { h: 48, st: 'padding:6px 9px' }), card([lab(1), text('Hvor stor er forskellen på det største og det mindste tal?', { w: 380 }), eq(`[${V[mx]}] − [${V[mn]}] = [${V[mx] - V[mn]}]`, { w: 42, fs: 20 })], { h: 58, st: 'padding:6px 9px' })], 6));
      return { html: [p1, p2, p3] };
    }
    if (level === 2) {
      const st = [2, 5, 10][page().v % 3], V = many(1, () => { const l = Array.from({ length: 4 }, () => ri(2, 9) * st); if (st === 2) l[ri(0, 3)] += 1; return new Set(l).size < 4 || Math.max(...l) < 7 * st || Math.max(...l) > 9 * st + 1 ? null : trolig(l); }, (x) => x.join())[0], opts = { 2: [['1', '2', '20'], ['2', '20', '50']], 5: [['1', '2', '5'], ['1', '5', '50'], ['5', '50', '100']], 10: [['1', '5', '10'], ['5', '10', '100'], ['10', '50', '100']] }[st][Math.floor(page().v / 3) % (st === 2 ? 2 : 3)];
      const p1 = part(`Spørgsmålet var: »${Y.t}«`, () => mid(taulu([Y.o, V.map(String)], { w: 640, h: 42, fact: { tiedot: V } })));
      const p2 = part('Der er 10 mellemrum på aksen. Hvor meget skal et mellemrum være? Sæt ring.', () => card([choice(opts, String(st), { w: 70, fact: { vali: V, st } }), text('Det største tal skal kunne være der, og man skal kunne se forskel på søjlerne.', { w: 390 })], { h: 58 }));
      const p3 = part('Skriv tallene på aksen, og tegn søjlediagrammet.', () => { note(`tallene på aksen: 0, ${st}, ${2 * st}, … ${10 * st}`); return mid(pylvaat(V, Y.o, { step: st, top: 10, tyhja: 1, every: 99, bw: 112, rh: 20, y: Y.y })); });
      const p4 = part('Hvad fandt eleverne ud af?', () => col([card([text('Hvor mange talte de i alt?', { w: 420 }), eq(`[${sum(V)}]`, { plain: 1, w: 56, why: `${V.join(' + ')} = ${sum(V)}` })], { h: 48, st: 'padding:6px 9px' }), lines(2, 'Svar på spørgsmålet:', `for eksempel: ${Y.f}`)], 4));
      return { html: [p1, p2, p3, p4] };
    }
    const [em, ex] = kopio([['fugle ved foderbrættet', 'Hvilke fugle kommer til foderbrættet?'], ['klassens fritidsaktiviteter', 'Hvad går vi til i fritiden?'], ['trafikken ved skolen', 'Hvad kører forbi skolen på ti minutter?'], ['jeres yndlingsfrugt', 'Hvilken frugt kan vi bedst lide?'], ['bøger i klassen', 'Hvilke slags bøger har vi flest af i klassen?']]);
    const p1 = part(`Vælg et emne, for eksempel ${em}. Skriv et spørgsmål og dit gæt.`, () => col([lines(1, 'Spørgsmål:', `for eksempel: ${ex}`), lines(1, 'Mit gæt:', 'barnets eget gæt, før det tæller')], 2));
    const p2 = part('Tæl, og skriv i tabellen.', () => mid(taulu([['Mulighed', ...[1, 2, 3, 4].map(() => fri(112, 28))], ['Streger', ...[1, 2, 3, 4].map(() => fri(112, 34))], ['Antal', ...[1, 2, 3, 4].map(() => fri(60, 28))]], { head: false, side: 1, w: 660, h: 42 })));
    const p3 = part('Vælg, hvor meget et mellemrum skal være. Tegn et søjlediagram.', () => { note('det største tal kan være på aksen, og søjlerne passer til tabellen'); return col([row([text('Et mellemrum er'), fri(60, 30)], 8), mid(pylvaat([0, 0, 0, 0], ['', '', '', ''], { tyhja: 1, every: 99, bw: 116, rh: 18, top: 10 }))], 4); });
    const p4 = part('Hvad er svaret på dit spørgsmål? ' + kopio(['Passede dit gæt?', 'Hvad overraskede dig?', 'Hvorfor blev det mon sådan?', 'Hvad vil du undersøge næste gang?', 'Hvem kan bruge det til noget?']), () => lines(2, '', kopio(['svaret på spørgsmålet og en sammenligning med gættet', ...Array(4).fill('svaret på spørgsmålet og barnets egen tanke')])));
    return { html: [p1, p2, p3, p4] };
  },
};

/* ------------------------------------------------------------------ G3-183 */
const T2 = [
  { t: 'Besøg på biblioteket', r: ['børn', 'unge', 'voksne'], c: ['mandag', 'tirsdag'], y: 'besøg' },
  { t: 'Solgte billetter', r: ['børn', 'voksne'], c: ['fredag', 'lørdag', 'søndag'], y: 'billetter' },
  { t: 'Fritidsaktiviteter', r: ['2. klasse', '3. klasse', '4. klasse'], c: ['fodbold', 'svømning'], y: 'børn' },
  { t: 'Høst i skolehaven (kg)', r: ['gulerødder', 'kartofler', 'løg'], c: ['august', 'september'], y: 'kg' },
  { t: 'Lånte bøger', r: ['3.A', '3.B', '3.C'], c: ['efterår', 'forår'], y: 'bøger' },
];
/** a two-way table with sums; hole = the cells to fill, « r,c » ; the last row and column are the sums */
function kaksi(A, M, hole, o = {}) {
  const full = [...M.map((r) => [...r, sum(r)]), [...M[0].map((_, c) => sum(M.map((r) => r[c]))), sum(M.flat())]], R = A.r.length, Cn = A.c.length, L = [...A.r, 'i alt'];
  const why = (i, j) => (i === R && j === Cn ? `${M.flat().join(' + ')} = ${sum(M.flat())}` : i === R ? `${M.map((r) => r[j]).join(' + ')} = ${full[i][j]}` : j === Cn ? `${M[i].join(' + ')} = ${full[i][j]}` : `${full[i][Cn]} − ${M[i].filter((_, k) => k !== j).join(' − ')} = ${M[i][j]}`);
  page().lab = o.lab || ''; return mid(taulu([[A.t, ...A.c, 'i alt'], ...full.map((r, i) => [L[i], ...r.map((x, j) => (hole.includes(`${i},${j}`) ? eq(`[${x}]`, { plain: 1, w: 58, h: 32, key: `${L[i]}/${[...A.c, 'i alt'][j]} ${x}`, why: why(i, j) }) : String(x)))])], { side: 1, w: o.w || 580, h: o.h || 42, fact: { kaksi: full, aukot: hole } }));
}
/** can the holes be filled one after the other from the sums? */
const loeses = (R, Cn, hole) => { const h = new Set(hole); let go = true; const lin = []; for (let i = 0; i <= R; i++) lin.push(Array.from({ length: Cn + 1 }, (_, j) => `${i},${j}`)); for (let j = 0; j <= Cn; j++) lin.push(Array.from({ length: R + 1 }, (_, i) => `${i},${j}`)); while (go) { go = false; for (const l of lin) { const m = l.filter((x) => h.has(x)); if (m.length === 1) { h.delete(m[0]); go = true; } } } return h.size === 0; };
const huller = (R, Cn, n, indre) => many(1, () => { const all = []; for (let i = 0; i <= R; i++) for (let j = 0; j <= Cn; j++) all.push(`${i},${j}`); const h = shuffle(all).slice(0, n); return loeses(R, Cn, h) && (!indre || h.some((x) => +x.split(',')[0] < R && +x.split(',')[1] < Cn)) ? h : null; }, () => 'h')[0];
const toveje = {
  mode: 'toveje', title: 'Aflæs en tabel med rækker og kolonner',
  how: {
    1: 'Barnet læser først rækkens navn og så kolonnens navn. I den sidste kolonne står rækkens sum, og i den nederste række står kolonnernes summer.',
    2: 'Begynd med en række eller en kolonne, hvor der kun mangler et tal. Det tal finder man ved at trække fra det, der står under i alt.',
    3: 'Barnet skriver først tallene fra teksten i de rigtige felter og regner så resten ud. Til sidst skal rækkerne og kolonnerne give det samme tal i hjørnet.',
  },
  know: `Tallet nederst til højre kan man regne ud på to måder: ved at lægge rækkernes summer sammen eller ved at lægge kolonnernes summer sammen. ${FUND}`,
  fn(level) {
    const A = T2[(page().v + level) % 5], R = A.r.length, Cn = A.c.length, mk = (a, b, r = R, c = Cn) => many(1, () => { const l = Array.from({ length: r }, () => Array.from({ length: c }, () => ri(a, b))); return new Set(l.flat()).size < r * c ? null : l; }, () => 'm')[0], hm = (B) => (B.y === 'kg' ? 'Hvor mange kg' : `Hvor mange ${B.y}`);
    if (level === 1) {
      const M = many(1, () => { const m = mk(4, 19), cs = m[0].map((_, j) => sum(m.map((r) => r[j]))); return new Set(cs).size < cs.length ? null : m; }, () => 'M')[0], hole = A.r.map((_, i) => `${i},${Cn}`), cs = M[0].map((_, j) => sum(M.map((r) => r[j]))), mx = cs.indexOf(Math.max(...cs));
      const p1 = part('Læg tallene i hver række sammen. Skriv, hvad der mangler.', () => kaksi(A, M, hole, { h: 46 }));
      const Q = many(3, () => [ri(0, R - 1), ri(0, Cn - 1)], (x) => x.join('-'));
      const p2 = part('Find tallet i tabellen.', () => cols(Q.map(([i, j], k) => card(col([row([lab(k), col([text(`række: ${A.r[i]}`), text(`kolonne: ${A.c[j]}`)], 1)], 8), eq(`[${M[i][j]}] ${A.y}`, { plain: 1, w: 52, why: `${M[i][j]} = ${M[i][j]}` })], 8), { st: 'padding:9px 10px' })), 3));
      const p3 = part('Brug den nederste række.', () => col([card([lab(0), text('Hvilken kolonne har det største tal?', { w: 300 }), choice(A.c, A.c[mx], { w: 104, fact: { suurin: cs } })], { h: 52 }), card([lab(1), text(`${hm(A)} er der i alt i hele tabellen?`, { w: 400 }), eq(`[${sum(cs)}]`, { plain: 1, w: 58, why: `${cs.join(' + ')} = ${sum(cs)}` })], { h: 52 })], 7));
      return { html: [p1, p2, p3] };
    }
    if (level === 2) {
      const M = mk(12, 48), B = T2[(page().v + level + 1) % 5], Rb = B.r.length, Cb = B.c.length, Mb = many(1, () => { const m = mk(15, 60, Rb, Cb); return sum(m.map((r) => r[0])) === sum(m.map((r) => r[1])) ? null : m; }, () => 'b')[0], hb = huller(Rb, Cb, 5), ha = huller(R, Cn, 4, 1);
      const p1 = part('Skriv de tal, der mangler.', () => kaksi(A, M, ha, { h: 44 }));
      const p2 = part('Skriv også dem her. Begynd, hvor der kun mangler et tal i rækken eller kolonnen.', () => kaksi(B, Mb, hb, { h: 44 }));
      const cs = Mb[0].map((_, j) => sum(Mb.map((r) => r[j]))), [a, b] = cs[0] > cs[1] ? [0, 1] : [1, 0];
      const p3 = part('Sammenlign to kolonner i den nederste tabel.', () => card([text(`${B.y === 'kg' ? 'Hvor mange kg mere' : `Hvor mange flere ${B.y}`} er der i alt i kolonnen »${B.c[a]}« end i kolonnen »${B.c[b]}«?`, { w: 380 }), eq(`[${cs[a]}] − [${cs[b]}] = [${cs[a] - cs[b]}]`, { w: 54, fs: 20 })], { h: 66, st: 'padding:9px 10px;justify-content:space-between' }));
      return { html: [p1, p2, p3] };
    }
    const M = many(1, () => { const m = [[ri(6, 14), ri(6, 14)], [ri(5, 13), ri(6, 14)]]; return m[0][0] === m[1][0] || m.some((r) => sum(r) < 18 || sum(r) > 26) ? null : m; }, (x) => x.flat().join())[0], a3 = sum(M[0]), tot = sum(M.flat()), [ja, nej] = kopio([['går til fodbold', 'går ikke til fodbold'], ['går til svømning', 'går ikke til svømning'], ['går til dans', 'går ikke til dans'], ['synger i kor', 'synger ikke i kor'], ['cykler til skole', 'cykler ikke til skole']]);
    const V = { r: ['3.A', '3.B'], c: [ja, nej], t: 'Klasse' }, nb = tot - a3;
    const p1 = part('Læs, og udfyld tabellen.', () => col([read(`Der er ${a3} børn i 3.A. ${M[0][0]} af dem ${ja}. I 3.A og 3.B er der ${tot} børn i alt. I 3.B er der ${M[1][0]} børn, der ${ja}.`), kaksi(V, M, ['0,0', '0,1', '0,2', '1,0', '1,1', '1,2', '2,0', '2,1', '2,2'], { h: 44, w: 640 })], 9));
    const up = joo(0, 2, 'st'), f2 = joo(1, 2, 'st'), more = M[0][0] > M[1][0], [ca, cb] = more === up ? ['3.A', '3.B'] : ['3.B', '3.A'], sd = kopio([2, 3, 4, 5, 1]);
    const p2 = part('Er det rigtigt? Se i tabellen, og sæt ring.', () => col([[`Der er flere i ${ca} end i ${cb}, der ${ja}.`, up, `${M[0][0]} ${more ? '>' : '<'} ${M[1][0]}`], [`Der er ${f2 ? nb : nb + sd} børn i 3.B.`, f2, `${tot} − ${a3} = ${nb}`]].map(([t, ok, w], i) => card([lab(i), text(t, { w: 420 }), choice(['ja', 'nej'], ok ? 'ja' : 'nej', { w: 80, gap: 7, why: w })], { h: 54, st: 'padding:6px 10px' })), 6));
    const cs2 = [M[0][0] + M[1][0], M[0][1] + M[1][1]], [q3, k3] = kopio([['Hvordan kan du tjekke, at tabellen er rigtig? Forklar.', 'rækkernes summer og kolonnernes summer skal give det samme tal i hjørnet'], ['Regn tallet i hjørnet ud på to måder. Skriv begge regnestykker.', `de to rækkesummer lagt sammen og de to kolonnesummer lagt sammen: ${a3} + ${nb} = ${tot} og ${cs2[0]} + ${cs2[1]} = ${tot}`], ['Hvilket tal fandt du først? Hvordan?', 'barnets egen måde'], ['Et tal i tabellen er forkert. Hvordan kan man opdage det?', 'så giver rækkerne og kolonnerne ikke det samme tal i hjørnet'], ['Hvorfor er der kun ét tal i hjørnet?', 'det er alle børn i alt, og dem kan man tælle på to måder']]), p3 = part(q3, () => lines(3, '', k3));
    const flere = `for eksempel: Hvor mange flere børn er der i 3.${a3 >= nb ? 'A' : 'B'} end i 3.${a3 >= nb ? 'B' : 'A'}?`, [q4, k4] = kopio([['man skal regne for at svare', flere], ['man skal lægge to tal sammen', `for eksempel: Hvor mange børn ${ja} i alt i de to klasser?`], ['man skal trække to tal fra hinanden', flere], ['man skal sammenligne 3.A og 3.B', `for eksempel: I hvilken klasse er der flest børn, der ${ja}?`], ['svaret er tallet i hjørnet', 'for eksempel: Hvor mange børn er der i alt i de to klasser?']]), p4 = part(`Skriv et spørgsmål til tabellen, hvor ${q4}.`, () => lines(2, '', k4));
    return { html: [p1, p2, p3, p4] };
  },
};
module.exports = { PAGES: { 'G2-940': tabel, 'G2-971': sporg, 'G3-632': undersogelse, 'G3-183': toveje }, loeses };
