/**
 * _da-math-23-maal.js: time, length, mass and volume of 2. klasse and the bus timetable of 3. klasse (batch da-math-23, 2026-12-28).
 *   tid G2-633 · meter G2-637 · kilo G2-632 · liter G2-147 · bus G3-850
 */
'use strict';
const K = require('./_da-math-23-kit.js'), G = require('./_da-math-23-art.js');
const { part, lab, card, cols, col, row, text, box, eq, choice, lines, vast, mid, shows, pic, src, taulu, nimi, ri, pick, shuffle, many, deal, kopio, joo, spot, seat, foran, note, page, fact } = K;
const { A, kelloVaaka, kannu } = G;
const kl = (m) => `${Math.floor(m / 60)}.${String(m % 60).padStart(2, '0')}`;
const klo = (m, why, w = 74) => eq(`[${kl(m)}]`, { plain: 1, w, key: `kl. ${kl(m)}`, why });
const min = (n, why, o = {}) => eq(`[${n}] min`, { plain: 1, w: o.w || 54, why, fs: o.fs });
const tom = (w = 110, h = 28) => box(null, { w, h });

/* ------------------------------------------------------------------ G2-633 */
const ENHED = [['Et nys tager cirka 1', 'sekund', 's'], ['At børste tænder tager 2', 'minutter', 'm'], ['En skoledag varer cirka 6', 'timer', 't'], ['En nats søvn varer cirka 10', 'timer', 't'], ['En lektion varer 45', 'minutter', 'm'], ['At binde sine sko tager cirka 15', 'sekunder', 's'], ['Et frikvarter varer 20', 'minutter', 'm'], ['At koge et æg tager cirka 8', 'minutter', 'm'], ['At tage en hue på tager cirka 5', 'sekunder', 's'], ['En tur i svømmehallen varer cirka 2', 'timer', 't'],
  ['At åbne en dør tager cirka 3', 'sekunder', 's'], ['At spise frokost tager cirka 20', 'minutter', 'm'], ['En lang biltur kan vare 3', 'timer', 't'], ['At klappe ti gange tager cirka 5', 'sekunder', 's'], ['At bage en kage tager cirka 45', 'minutter', 'm']];
const FORM = (r) => (r === 'sekund' ? ['sekund', 'minut', 'time'] : ['sekunder', 'minutter', 'timer']);
const LAENGST = [['at børste tænder', 'en lektion'], ['et nys', 'et frikvarter'], ['at tage en hue på', 'at spise frokost'], ['en skoledag', 'et frikvarter'], ['at bage en kage', 'at åbne en dør'], ['en nats søvn', 'en skoledag'], ['at klappe ti gange', 'at børste tænder'], ['en lektion', 'at binde sine sko'], ['at se en hel film', 'at spise en banan'], ['at tegne en streg', 'at gå i bad']];
const LANG_TID = ['en lektion', 'et frikvarter', 'at spise frokost', 'en skoledag', 'at bage en kage', 'en nats søvn', 'at børste tænder', 'en lektion', 'at se en hel film', 'at gå i bad'];
/** things a class can time in seconds, without any danger and without a race */
const PROEV = ['Hop 20 gange', 'Skriv dit navn 5 gange', 'Tæl til 50', 'Klap 30 gange', 'Tegn 10 stjerner', 'Gå rundt om bordet 5 gange', 'Skriv tallene fra 1 til 30', 'Sig alfabetet', 'Byg et tårn af 10 klodser', 'Rejs dig, og sæt dig 10 gange', 'Skriv alfabetet', 'Læg 20 blyanter i en bunke'];
const proev = (L, head) => mid(taulu([head, ...L.map((x) => [x, row([tom(74), text('sek.', { fs: 16 })], 6, 'justify-content:center'), row([tom(74), text('sek.', { fs: 16 })], 6, 'justify-content:center')])], { w: 660, h: 40, cw: [300, 170, 170] }));
const tid = {
  mode: 'tid', title: 'Hvor lang tid tager det? Gæt, og tag tid',
  how: {
    1: 'Lad barnet lukke øjnene og mærke, hvor længe et minut er. Til opgave 3 skal I bruge et stopur, for eksempel på en telefon. Barnet skriver sit gæt, før tiden tages.',
    2: 'Gæt først, og tag så tid. Sammenlign gættet med målingen, og gæt på den næste ting. De fleste gætter bedre, når de har prøvet et par gange.',
    3: 'Barnet finder selv på ting, der tager cirka et minut. Tal om, hvorfor den samme ting kan tage lidt kortere tid næste gang.',
  },
  know: 'Der er 60 sekunder på et minut og 60 minutter på en time. »Sek.« er en forkortelse for sekunder. Hverken et gæt eller en måling er et væddeløb.',
  fn(level) {
    const PR = deal(PROEV, level === 1 ? 3 : 4, 'proev');
    if (level === 1) {
      const p1 = part('Hvilket ord passer? Sæt ring om det.', () => col(deal(ENHED, 4, 'e').map(([t, r], i) => card([lab(i), text(t, { w: 300 }), choice(FORM(r), r, { w: 88, gap: 7, fs: 17, fact: { kesto: t } })], { h: 48, st: 'padding:6px 9px' })), 6));
      const p2 = part('Hvad tager længst tid? Sæt ring om det.', () => cols(deal(LAENGST.map((x, i) => [...x, LANG_TID[i]]), 4, 'l').map(([a, b, r], i) => { const L = lab(i), sw = joo(i, 4, 'l'), o = r === a ? b : a; return card([L, choice(sw ? [r, o] : [o, r], r, { stack: true, w: 214, fs: 17, fact: { laengst: [a, b] } })], { st: 'padding:8px 10px' }); }), 2));
      const p3 = part('Gæt først. Tag så tid med et stopur.', () => proev(PR, ['Det skal du gøre', 'Mit gæt', 'Det tog']));
      return { html: [p1, p2, p3] };
    }
    if (level === 2) {
      const p1 = part('Skriv sekunder, minutter eller timer.', () => cols(deal(ENHED.filter((x) => x[1] !== 'sekund'), 4, 'e2').map(([t, u], i) => { const L = lab(i); note(u); return card(col([row([L, text(t + '\u00a0…', { w: 288, fs: 17 })], 4), `<div style="padding-left:30px">${box(u, { w: 130 }).replace('data-dn-key=', `${fact({ yksikko: t })} data-dn-key=`)}</div>`], 5), { st: 'padding:8px 9px' }); }), 2));
      const [a, b, c] = kopio([[10, 20, 2], [15, 30, 3], [20, 10, 4], [25, 40, 2], [5, 50, 3]]), M = [`1 minut = [60] sek.`, `1 time = [60] min.`, `1 min. og ${a} sek. = [${60 + a}] sek.`, `1 time og ${b} min. = [${60 + b}] min.`, `${60 + b + 5} sek. = 1 min. og [${b + 5}] sek.`, `${c} min. = [${60 * c}] sek.`];
      const p2 = part('Skriv det tal, der mangler.', () => cols(M.map((s, i) => card([lab(i), eq(s, { w: 50, h: 32, fs: 18, gap: 4 })], { h: 41, st: 'padding:4px 9px;gap:6px' })), 2, 6));
      const p3 = part('Gæt først. Tag så tid med et stopur.', () => proev(PR, ['Det skal du gøre', 'Mit gæt', 'Det tog']));
      const p4 = part(kopio(['Hvilket gæt var tættest på? Fortæl.', 'Hvilket gæt var længst fra? Fortæl.', 'Gættede du for højt eller for lavt? Fortæl.', 'Hvad tog længst tid? Havde du gættet det?', 'Vælg en af tingene. Hvad vil du gætte næste gang? Forklar.']), () => lines(1, '', kopio(['barnets egen måling: den mindste forskel mellem gæt og tid', ...Array(4).fill('barnets egen måling')])));
      return { html: [p1, p2, p3, p4] };
    }
    const O = kopio([[['et frikvarter', 20], ['et nys', 1 / 60], ['en lektion', 45], ['at børste tænder', 2]], [['en skoledag', 360], ['at binde sine sko', 0.25], ['at koge et æg', 8], ['en nats søvn', 600]], [['at bage en kage', 45], ['at åbne en dør', 0.05], ['at børste tænder', 2], ['en skoledag', 360]], [['en lektion', 45], ['en nats søvn', 600], ['at tage en hue på', 0.1], ['at koge et æg', 8]], [['at klappe ti gange', 0.1], ['en hel film', 90], ['et frikvarter', 20], ['at børste tænder', 2]]]), so = O.slice().sort((x, y) => x[1] - y[1]);
    const p1 = part('Hvad tager kortest tid? Skriv 1, 2, 3 og 4. 1 er det korteste.', () => cols(O.map(([t, m], i) => { const L = lab(i), k = String(so.findIndex((x) => x[0] === t) + 1); note(k); return card([L, text(t, { w: 200 }), box(k, { w: 46 }).replace('data-dn-key=', `${fact({ raek: t, m })} data-dn-key=`)], { h: 44, st: 'padding:3px 9px' }); }), 2));
    const n = nimi(0), m = nimi(1), T3 = many(3, () => { const g = ri(4, 9) * 5, d = g + pick([-1, 1]) * ri(4, 19); return d < 16 || d > 48 ? null : [g, d]; }, ([g, d]) => [g, d, 'd' + Math.abs(g - d)]), ting = kopio([['Hop 20 gange', 'Tæl til 40', 'Tegn 5 stjerner'], ['Klap 40 gange', 'Skriv dit navn 4 gange', 'Tæl til 30'], ['Tegn 6 stjerner', 'Sig alfabetet', 'Hop 25 gange'], ['Tæl til 40', 'Byg et tårn', 'Klap 40 gange'], ['Skriv dit navn 4 gange', 'Hop 30 gange', 'Byg et tårn']]), D = T3.map(([g, d]) => Math.abs(g - d)), best = D.indexOf(Math.min(...D));
    const p2 = part(`${n.n} har gættet og taget tid. Hvor mange sekunder er der til forskel?`, () => col([mid(taulu([['', 'Gæt', 'Det tog', 'Forskel'], ...T3.map(([g, d], i) => { page().lab = `${ting[i]}:`; return [ting[i], `${g} sek.`, `${d} sek.`, eq(`[${D[i]}] sek.`, { plain: 1, w: 50, h: 30, fs: 18, why: `${Math.max(g, d)} − ${Math.min(g, d)} = ${D[i]}` })]; })], { w: 660, h: 34 })), (page().lab = '', row([text('Hvilket gæt var tættest på?'), choice(ting, ting[best], { fs: 16, gap: 6, fact: { mindst: D, af: ting } })], 8))], 9));
    const p3 = part('Find selv på tre ting, som tager cirka et minut. Gæt, og tag tid.', () => proev([tom(280), tom(280), tom(280)], ['Det vil jeg prøve', 'Mit gæt', 'Det tog']));
    const S = kopio([[`Mit frikvarter varede 20 sekunder.`, 'nej', 'nej: et frikvarter varer cirka 20 minutter'], ['Jeg har børstet tænder i 2 minutter.', 'ja', 'ja: tandlægen siger, at man skal børste i cirka 2 minutter'], ['Jeg sov i 10 minutter i nat.', 'nej', 'nej: man sover cirka 10 timer om natten'], ['Filmen varede halvanden time.', 'ja', 'ja: mange film varer cirka halvanden time'], ['Det tog mig 2 timer at tage huen på.', 'nej', 'nej: det tager kun nogle sekunder']]);
    const p4 = part(`${m.n} siger: »${S[0]}« Kan det passe? Forklar.`, () => col([choice(['ja', 'nej'], S[1], { w: 80, fact: { kanpasse: S[0] } }), lines(1, 'fordi', S[2])], 4));
    return { html: [p1, p2, p3, p4] };
  },
};

/* ------------------------------------------------------------------ G2-637 */
/** a strip of n cm above a ruler of N cm that starts at 0, the strip from x cm; real size */
const mittaus = (n, N, x = 0, f = '#F2C14E') => { const w = N * A.CM + 30; return shows(`<svg xmlns="http://www.w3.org/2000/svg" width="${w.toFixed(1)}" height="60" viewBox="0 0 ${w.toFixed(1)} 60" style="display:block" data-lcs-prim="sk-art"><rect x="${(8 + x * A.CM).toFixed(1)}" y="3" width="${(n * A.CM).toFixed(1)}" height="16" rx="2" fill="${f}" stroke="#8E5F31" stroke-width="1.4"/><g transform="translate(0 23)">${G.viivain(N, { mm: false })}</g></svg>`, { mitta: [x, x + n] }); };
const TING = [['motorcykel', 'over', 'vehicles/motorcycle'], ['seng', 'over', 'around the house/bed'], ['ske', 'under', 'kitchen tools/spoon'], ['blyant', 'under', 'classroom/pencil'], ['bus', 'over', 'vehicles/bus'], ['bog', 'under', 'classroom/book'], ['cykel', 'over', 'vehicles/bicycle'], ['saks', 'under', 'classroom/scissors'], ['banan', 'under', 'fruits/banana'], ['stige', 'over', 'tools/ladder'], ['sofa', 'over', 'furniture/sofa'], ['gaffel', 'under', 'kitchen tools/fork'], ['traktor', 'over', 'vehicles/tractor'], ['tandbørste', 'under', 'around the house/toothbrush'], ['lastbil', 'over', 'vehicles/truck'], ['lineal', 'under', 'classroom/ruler'], ['fly', 'over', 'vehicles/airplane'], ['ambulance', 'over', 'vehicles/ambulance'], ['gulerod', 'under', 'vegetables/carrot']];
const meter = {
  mode: 'meter', title: 'Meter og centimeter: gæt først, mål bagefter',
  how: {
    1: 'Vis med armene, hvor lang en meter er. Barnet sammenligner hver ting med den. Det er tingen i virkeligheden, der tæller, ikke hvor stor billedet er.',
    2: 'Barnet gætter længden, før det måler. Nullet på linealen skal ligge præcis, hvor båndet begynder.',
    3: 'Mål ting i klassen eller derhjemme med et målebånd. Gættet behøver ikke at være rigtigt. Ved at måle opdager barnet, hvor tæt på det var.',
  },
  know: 'En meter er 100 centimeter. Print siden uden at formindske den (100 %), så båndene har den rigtige længde.',
  fn(level) {
    if (level === 1) {
      const D = shuffle([...deal(TING.filter((e) => e[1] === 'over'), 3, 'y'), ...deal(TING.filter((e) => e[1] === 'under'), 3, 'a')]); if (D.every((q, i) => !i || q[1] !== D[i - 1][1])) D.push(D.splice(4, 1)[0]);
      const p1 = part('Hvor lang er tingen i virkeligheden? Sæt ring.', () => cols(D.map(([n, r, p], i) => card(col([row([lab(i), pic(p, 62), text(n, { fs: n.length > 9 ? 16 : 18 })], 8), choice(['under 1 m', 'over 1 m'], r + ' 1 m', { w: 98, gap: 4, fs: 16, fact: { esine: n } })], 7), { st: 'padding:9px 7px' })), 3));
      const L = many(3, () => ri(4, 12), (x) => x);
      const p2 = part('Hvor langt er båndet? Aflæs linealen.', () => col(L.map((n, i) => card([lab(i), mittaus(n, 13, 0, ['#F2C14E', '#7FB3E0', '#8CC98A'][i]), eq(`[${n}] cm`, { plain: 1, w: 46, why: `${n} cm − 0 cm = ${n} cm` })], { st: 'padding:8px 9px;gap:6px;justify-content:space-between' })), 7));
      return { html: [p1, p2] };
    }
    if (level === 2) {
      const U = kopio([
        [['En dør er cirka 2 … høj.', 'm'], ['En flagstang er cirka 10 … høj.', 'm'], ['En lillefinger er cirka 1 … bred.', 'cm'], ['Et bord er cirka 70 … højt.', 'cm']],
        [['Et klasseværelse er cirka 9 … langt.', 'm'], ['En bus er cirka 12 … lang.', 'm'], ['En blyant er cirka 15 … lang.', 'cm'], ['En bog er cirka 20 … bred.', 'cm']],
        [['Et fodboldmål er cirka 7 … bredt.', 'm'], ['Et højt grantræ er cirka 15 … højt.', 'm'], ['En tandbørste er cirka 18 … lang.', 'cm'], ['Et krus er cirka 10 … højt.', 'cm']],
        [['Et bassin i svømmehallen er 25 … langt.', 'm'], ['En bil er cirka 4 … lang.', 'm'], ['Et postkort er cirka 15 … langt.', 'cm'], ['En ske er cirka 20 … lang.', 'cm']],
        [['En høj ejendom er cirka 20 … høj.', 'm'], ['En basketkurv hænger cirka 3 … oppe.', 'm'], ['En tennisbold er cirka 7 … bred.', 'cm'], ['Sædet på en stol er cirka 40 … oppe.', 'cm']],
      ]), mc = { m: U.filter((x) => x[1] === 'm'), cm: U.filter((x) => x[1] === 'cm') }, D = K.yksi(['m cm cm m', 'cm m cm m', 'm m cm cm', 'cm cm m m', 'cm m m cm'], 'mcm').split(' ').map((u) => mc[u].shift());
      const p1 = part('Hvad mangler der: m eller cm?', () => cols(D.map(([t, u], i) => { const L = lab(i); note(u); return card([L, text(t.replace(' …', '\u00a0…'), { w: 228, fs: 17 }), box(u, { w: 48 }).replace('data-dn-key=', `${fact({ yksikko: t })} data-dn-key=`)], { h: 50, st: 'padding:6px 9px;gap:6px' }); }), 2));
      const H = deal([2, 3, 4, 5, 6, 7, 8, 9], 2, 'hel'), M = many(6, (i) => { const m = ri(1, 3), c = i === 1 ? ri(3, 9) : ri(2, 18) * 5; return [`${H[i / 3]} m = [${H[i / 3] * 100}] cm`, `${m} m ${c} cm = [${m * 100 + c}] cm`, `${m * 100 + c} cm = [${m}] m [${c}] cm`][i % 3]; }, (s) => s);
      const p2 = part('Skriv de tal, der mangler. 1 m = 100 cm', () => cols(shuffle(M).map((s, i) => card([lab(i), eq(s, { w: /cm = \[/.test(s) ? 46 : 58, fs: 20 })], { h: 52 })), 2));
      const L = kopio([[8, 14, 11], [12, 7, 9], [6, 13, 10], [15, 5, 12], [9, 11, 7]]);
      const p3 = part('Gæt først. Mål så med din lineal.', () => col(L.map((n, i) => card(col([row([lab(i), shows(A.strip(n * 10, { h: 13, f: ['#F2C14E', '#7FB3E0', '#8CC98A'][i], c: '#8E5F31' }), { nauha: n * 10 })], 8), row([text('Mit gæt: cirka'), box(null, { w: 50, h: 32 }), text('cm', { w: 60 }), text('Jeg målte:'), eq(`[${n}] cm`, { plain: 1, w: 50, h: 32, why: `${n * 10} mm = ${n} cm` })], 7, 'padding-left:30px')], 5), { st: 'padding:7px 10px' })), 6));
      return { html: [p1, p2, p3] };
    }
    const own = kopio([['dørens bredde', 'et skridt', 'rygsækkens højde'], ['stolens højde', 'en bogs længde', 'bordets højde'], ['bordets længde', 'vinduets bredde', 'din fods længde'], ['penalhusets længde', 'tavlens bredde', 'din arms længde'], ['din skos længde', 'skabets højde', 'din tommelfingers bredde']]);
    const p1 = part('Gæt først. Mål så med et målebånd.', () => mid(taulu([['Det skal du måle', 'Mit gæt', 'Jeg målte'], ...own.map((x) => [x, tom(), tom()])], { w: 640, h: 38 })));
    const V = many(4, (i) => { const m = ri(1, 3), c = ri(1, 9) * 10; return [[`${m} m ${c} cm`, `${m * 100 + c + pick([-20, 30, 40])} cm`], [`${m} m 5 cm`, `${m * 100 + 50} cm`], [`${m * 100 + c} cm`, `${m} m ${c} cm`], [`${m + 1} m`, `${m * 100 + c} cm`]][i]; }, (x) => x[0]);
    const cm = (s) => { const q = s.match(/\d+ c?m/g); return q.reduce((a, x) => a + parseInt(x, 10) * (/cm/.test(x) ? 1 : 100), 0); };
    const p2 = part('Sæt det rigtige tegn: <, > eller =.', () => cols(foran(shuffle(V), ([a, b]) => Math.sign(cm(a) - cm(b)) === kopio([1, -1, 0, 1, -1])).map(([a, b], i) => { const x = cm(a), y = cm(b); return card([lab(i), eq(`${a} [${x < y ? '<' : x > y ? '>' : '='}] ${b}`, { fs: 20 })], { h: 50 }); }), 2));
    const n = nimi(0), [len, x0] = K.yksi([[6, 4], [7, 2], [8, 4], [9, 2], [9, 4]], 'start');
    const p3 = part(`${n.n} siger: »Båndet er ${x0 + len} cm langt.« Hvad er gået galt?`, () => card(col([mittaus(len, 15, x0), lines(2, '', `båndet begynder ikke ved 0: ${x0 + len} − ${x0} = ${len}`, 640), row([text('Båndet er'), eq(`[${len}] cm`, { plain: 1, w: 50, why: `${x0 + len} − ${x0} = ${len}` }), text('langt.')], 8)], 7)));
    const q = nimi(1), [k, c, L] = kopio([[4, 20, 2], [2, 30, 2], [3, 40, 2], [3, 50, 2], [4, 30, 3]]);
    const p4 = part('Læs, regn, og skriv svaret.', () => card([text(K.yksi([['gavebånd', 'gavebånd'], ['snor', 'snor'], ['garn', 'garn'], ['reb', 'reb'], ['tape', 'tape']].map((w) => `${q.n} har ${L} meter ${w[0]}. ${q.n} klipper ${k} stykker af. Hvert stykke er ${c} cm langt. Hvor meget ${w[1]} er der tilbage?`), 'baand'), { w: 440 }), vast(L * 100 - k * c, 'cm', `${L} m − ${k} · ${c} cm = ${L * 100 - k * c} cm`)], { st: 'padding:9px 10px;justify-content:space-between' }));
    return { html: [p1, p2, p3, p4] };
  },
};

/* ------------------------------------------------------------------ G2-632 */
const P2 = [['æble', 'fjer', 'fruits/apple', 'easter/feather'], ['bog', 'blyant', 'classroom/book', 'classroom/pencil'], ['græskar', 'kartoffel', 'vegetables/pumpkin', 'At the Supermarket/potato'], ['kat', 'æble', 'animals/cat', 'fruits/apple'], ['løg', 'jordbær', 'At the Supermarket/onion', 'fruits/strawberry'], ['dukke', 'viskelæder', 'toys/doll', 'classroom/eraser'], ['ananas', 'banan', 'At the Supermarket/pineapple', 'fruits/banana'], ['hund', 'kat', 'animals/dog', 'animals/cat'], ['kanin', 'gulerod', 'animals/rabbit', 'vegetables/carrot'], ['bog', 'viskelæder', 'classroom/book', 'classroom/eraser'], ['græskar', 'æble', 'vegetables/pumpkin', 'fruits/apple'], ['ananas', 'kartoffel', 'At the Supermarket/pineapple', 'At the Supermarket/potato'], ['dukke', 'blyant', 'toys/doll', 'classroom/pencil'], ['banan', 'jordbær', 'fruits/banana', 'fruits/strawberry'], ['løg', 'fjer', 'At the Supermarket/onion', 'easter/feather']];
const kilo = {
  mode: 'kilo', title: 'Et kilo: vej, og sammenlign',
  how: {
    1: 'Hold en karton med 1 liter mælk i hånden. Den vejer cirka et kilo. På en skålvægt går den tungeste side ned.',
    2: 'Når vægten er i balance, er der lige mange kilo på begge sider. Læg tallene på lodderne sammen.',
    3: 'Barnet begynder med det tungeste lod, der kan bruges, og lægger de andre til. Lad det løfte rigtige ting: En stor ting er ikke altid tung.',
  },
  know: 'Kilogram forkortes kg, og til daglig siger man »kilo«. 1 liter mælk vejer cirka 1 kg.',
  fn(level) {
    if (level === 1) {
      const D = kopio([[0, 7, 5], [4, 10, 1], [2, 8, 6], [3, 9, 14], [11, 12, 13]]).map((k) => P2[k]);
      const p1 = part('Hvad er tungest? Se på vægten, og sæt ring.', () => cols(D.map(([h, l, ph, pl], i) => { const left = joo(i, 3, 'l'); return card(col([row([lab(i), shows(A.roberval(left ? ph : pl, left ? pl : ph, left ? -1 : 1, src, { w: 182, h: 140, pic: 52 }), { vaaka2: left ? 'venstre' : 'højre', painava: h })], 2), choice(left ? [h, l] : [l, h], h, { gap: 5, w: 98, fs: 16, fact: { painava: h } })], 6, 'align-items:center;width:100%'), { st: 'padding:8px 5px' }); }), 3));
      const V = many(3, () => ri(1, 9), (x) => x);
      const p2 = part('Hvor mange kilo viser vægten?', () => cols(V.map((v, i) => card(col([row([lab(i), kelloVaaka(v, 10, { w: 138 })], 4), eq(`[${v}] kg`, { plain: 1, w: 50, why: `${v} kg + 0 kg = ${v} kg` })], 8, 'align-items:center;width:100%'), { st: 'padding:9px 6px' })), 3));
      const E = kopio([[['1 liter mælk', 'cirka'], ['en blyant', 'under'], ['en cykel', 'over']], [['et æble', 'under'], ['en stor hund', 'over'], ['1 liter juice', 'cirka']], [['en pose sukker', 'cirka'], ['en sofa', 'over'], ['en ske', 'under']], [['en stol', 'over'], ['1 liter vand', 'cirka'], ['et viskelæder', 'under']], [['en banan', 'under'], ['1 liter kærnemælk', 'cirka'], ['en vaskemaskine', 'over']]]).map(([t, r]) => [t, r + ' 1 kg']);
      const p3 = part('Hvor meget vejer det i virkeligheden? Sæt ring.', () => col(deal(E, 3, 'e').map(([t, r], i) => card([lab(i), text(t, { w: 180 }), choice(['under 1 kg', 'cirka 1 kg', 'over 1 kg'], r, { w: 114, fact: { paino: t } })], { h: 46, st: 'padding:5px 10px' })), 5));
      return { html: [p1, p2, p3] };
    }
    if (level === 2) {
      const Wt = [[2, 1], [5, 1], [5, 2], [2, 2], [10, 5], [10, 2], [5, 5], [10, 1]], D = deal(Wt, 3, 'w');
      const p1 = part('Vægten er i balance. Hvor mange kilo vejer loddet med »?«', () => cols(D.map((w, i) => { const s = w.reduce((a, b) => a + b); return card(col([row([lab(i), shows(A.roberval({ s: 44, kg: '?' }, w.map((k) => ({ kg: k, s: 33 })), 0, src, { w: 182, h: 140 }), { punnukset: w })], 2), row([text('Det vejer', { fs: 17 }), eq(`[${s}] kg`, { plain: 1, w: 46, fs: 19, why: `${w.join(' + ')} = ${s}` })], 7)], 6, 'align-items:center;width:100%'), { st: 'padding:8px 5px' }); }), 3));
      const M = many(4, (i) => { const a = ri(3, 28), b = ri(2, 15); return i % 2 ? [`${a + b} kg − ${b} kg = [${a}] kg`, a] : [`${a} kg + ${b} kg = [${a + b}] kg`, a + b]; }, (x) => x[1]);
      const p2 = part('Regn.', () => cols(M.map(([s], i) => card([lab(i), eq(s, { w: 52, fs: 20 })], { h: 50 })), 2));
      const n = nimi(0), S = kopio([[['En hund vejer 33 kg. Dens hvalp vejer 4 kg. Hvor meget vejer de til sammen?', 37, '33 + 4 = 37'], ['Der er 17 kg æbler i en kasse. Der bliver solgt 5 kg. Hvor mange kilo æbler er der tilbage?', 12, '17 − 5 = 12']], [['En hvalp vejede 8 kg i foråret. Nu vejer den 9 kg mere. Hvor meget vejer den nu?', 17, '8 + 9 = 17'], ['12 kg gulerødder bliver delt i 3 lige tunge poser. Hvor meget vejer en pose?', 4, '12 : 3 = 4']], [['Der er 25 kg jord i en sæk. Gartneren bruger 9 kg. Hvor mange kilo jord er der tilbage?', 16, '25 − 9 = 16'], [`${n.g} far køber 4 poser kartofler. En pose vejer 2 kg. Hvor meget vejer de fire poser til sammen?`, 8, '4 · 2 = 8']], [['20 kg nødder bliver delt i 4 lige tunge sække. Hvor meget vejer en sæk?', 5, '20 : 4 = 5'], ['En kuffert vejer 18 kg. En rygsæk vejer 5 kg. Hvor meget vejer de til sammen?', 23, '18 + 5 = 23']], [['Der er 5 kg appelsiner i en kasse. Hvor mange kilo appelsiner er der i 3 kasser?', 15, '3 · 5 = 15'], ['Et græskar vejede 3 kg i august. I september vejer det 6 kg mere. Hvor meget vejer det i september?', 9, '3 + 6 = 9']]]);
      const p3 = part('Læs, regn, og skriv svaret.', () => col(S.map(([t, k, w], i) => card([lab(i), text(t, { w: 450 }), vast(k, 'kg', w)], { h: 76, st: 'padding:8px 10px;justify-content:space-between' })), 7));
      return { html: [p1, p2, p3] };
    }
    const few = (k) => { const o = []; for (const p of [10, 5, 2, 2, 1]) if (k >= p) { o.push(p); k -= p; } return k ? null : o; };
    /** every choice of the weights 10, 5, 2, 2, 1 that makes k: all of them stand in the key */
    const alle = (k) => { const W5 = [10, 5, 2, 2, 1], out = new Map(); for (let b = 1; b < 32; b++) { const L = W5.filter((_, i) => b & (1 << i)); if (L.reduce((x, y) => x + y) === k) out.set(L.join(), L); } return [...out.values()].sort((x, y) => x.length - y.length); };
    const T3 = many(4, () => { const k = ri(3, 19), f = few(k); return f && f.length > 1 ? [k, f] : null; }, (x) => x[0]);
    const p1 = part('Du har lodder på 10 kg, 5 kg, 2 kg, 2 kg og 1 kg. Hvilke lodder vælger du?', () => cols(T3.map(([k, f], i) => { const l = lab(i), F = alle(k); note(F.map((t) => t.map((x) => x + ' kg').join(' + ')).join(' eller ')); return card([l, text(`${k} kg`, { fs: 20, w: 62 }), `<div data-dn-box data-dn-free="1" style="flex:1;height:34px;border:2px solid ${K.T.ink};border-radius:9px;background:#fff"${fact({ punnitse: k, kaytto: f, kaikki: F })}></div>`], { h: 58 }); }), 2));
    const [a, d, e] = kopio([[4, 5, 1], [5, 8, 3], [3, 6, 1], [6, 12, 4], [4, 16, 2]]), n = nimi(0), kan = a - e, hun = a + d, alt = a + hun + kan;
    const p2 = part('Tænk dig om, og skriv vægten.', () => card(col([text(`En kat vejer ${a} kg. En hund vejer ${d} kg mere end katten. En kanin vejer ${e} kg mindre end katten.`, { w: 640 }), row([pic('animals/dog', 60), eq(`hunden [${hun}] kg`, { plain: 1, w: 48, why: `${a} + ${d} = ${hun}`, key: `hunden ${hun} kg` }), `<span style="width:20px"></span>`, pic('animals/rabbit', 56), eq(`kaninen [${kan}] kg`, { plain: 1, w: 48, why: `${a} − ${e} = ${kan}`, key: `kaninen ${kan} kg` })], 10), row([text('Hvor meget vejer de tre dyr til sammen?'), eq(`[${alt}] kg`, { plain: 1, w: 48, why: `${a} + ${hun} + ${kan} = ${alt}` })], 8)], 8)));
    const T4 = [['En stor ting vejer altid mere end en lille ting.', 'nej', 'nej: en stor ballon vejer for eksempel mindre end en lille sten'], ['Et kilo fjer vejer lige så meget som et kilo sten.', 'ja', 'ja: begge dele vejer 1 kg, men der er mange flere fjer'], ['To lige store kasser vejer altid lige meget.', 'nej', 'nej: det kommer an på, hvad der er i kasserne'], ['Et glas med vand vejer mere end det samme glas uden vand.', 'ja', 'ja: vandet vejer også noget'], ['En tom rygsæk vejer lige så meget som den samme rygsæk fuld af bøger.', 'nej', 'nej: bøgernes vægt kommer oven i rygsækkens vægt']][page().v % 5];
    const p3 = part(`${n.n} siger: »${T4[0]}« Er det rigtigt? Forklar.`, () => col([choice(['ja', 'nej'], T4[1], { w: 88, fact: { vaite: T4[0] } }), lines(3, '', T4[2])], 6));
    return { html: [p1, p2, p3] };
  },
};

/* ------------------------------------------------------------------ G2-147 */
/** the 1 litre jug with a scale from 1 to 10 dl; v = null: empty, the child colours it */
const kannuT = (v, o = {}) => kannu(v === null ? 0 : v, { w: 96, h: 146, ...o });
/** five Danish recipes: [name, for whom, liquid, dl, dry, dl, how many times, litres at home] */
const RET = [['pandekager', 'Pandekager til 4', 'mælk', 6, 'hvedemel', 3, 2, 2, '8 personer'], ['boller', '12 boller', 'mælk', 3, 'hvedemel', 8, 4, 1, '48 boller'], ['havregrød', 'Havregrød til 2', 'mælk', 4, 'havregryn', 2, 4, 1, '8 personer'], ['vafler', 'Vafler til 4', 'mælk', 5, 'hvedemel', 5, 3, 2, '12 personer'], ['pandekager', 'Pandekager til 6', 'mælk', 8, 'hvedemel', 4, 3, 3, '18 personer']];
const liter = {
  mode: 'liter', title: 'Liter og deciliter i køkkenet',
  how: {
    1: 'Prøv med vand: Hvor mange deciliter kan der være i en liter? Fyld et decilitermål, hæld det over i en kande, og tæl højt.',
    2: 'Barnet kan altid tænke på en liter som 10 deciliter. Tegn ti små decilitermål, når det er svært.',
    3: 'Når man laver mere, skal der ganges med det samme tal alle steder. Listen er kun en del af opskriften: Der skal også andre ting i, for eksempel æg og salt i pandekager.',
  },
  know: 'Liter forkortes l, og deciliter forkortes dl. En liter er 10 deciliter.',
  fn(level) {
    if (level === 1) {
      const D = kopio([[5, 3, 10], [10, 4, 9], [7, 1, 10], [2, 8, 5], [6, 2, 10]]);
      const p1 = part('Farv vandet i kanden.', () => cols(D.map((v, i) => { page().printed.push(`${v} dl`); const l = lab(i); note(`vand op til ${v} dl`); return card(col([row([l, text(`${v} dl`, { fs: 20 })], 8), shows(kannuT(null), { varita: v })], 5, 'align-items:center;width:100%'), { st: 'padding:8px 6px' }); }), 3));
      const R = many(3, () => { const x = ri(1, 9); return D.includes(x) ? null : x; }, (x) => x);
      const p2 = part('Hvor mange deciliter er der i kanden?', () => cols(R.map((v, i) => card(col([row([lab(i), kannuT(v)], 10), eq(`[${v}] dl`, { plain: 1, w: 50, why: `${v} dl + 0 dl = ${v} dl` })], 7, 'align-items:center;width:100%'), { st: 'padding:8px 7px' })), 3));
      const p3 = part('Skriv det tal, der mangler.', () => cols([card([lab(0), eq('1 l = [10] dl', { w: 50 })], { h: 48 }), card([lab(1), eq(`${R[0]} dl + [${10 - R[0]}] dl = 1 l`, { w: 50 })], { h: 48 })], 2));
      const EK = kopio([
        [['kaffekop', '1 dl', 'kitchen tools/cup'], ['kande', '1 l', 'kitchen tools/pitcher'], ['spand', '10 l', 'beach/bucket']], [['glas', '2 dl', 'kitchen tools/glass'], ['elkedel', '2 l', 'around the house/kettle'], ['badekar', '150 l', 'around the house/bathtub']],
        [['krus', '3 dl', 'kitchen tools/mug'], ['gryde', '3 l', 'kitchen tools/saucepan'], ['køkkenvask', '15 l', 'around the house/sink']], [['kaffekop', '1 dl', 'kitchen tools/cup'], ['tekande', '1 l', 'kitchen tools/teapot'], ['spand', '10 l', 'beach/bucket']],
        [['krus', '3 dl', 'kitchen tools/mug'], ['vandkande', '5 l', 'around the house/watering_can'], ['badekar', '150 l', 'around the house/bathtub']],
      ]), E = shuffle(EK);
      const p4 = part('Hvor meget kan der være i? Sæt ring.', () => cols(E.map(([t, r, p], i) => card(col([row([lab(i), pic(p, 46), text(t, { fs: 17 })], 6), choice(EK.map((x) => x[1]), r, { w: 58, gap: 4, fact: { tilavuus: t } })], 6), { st: 'padding:7px 6px' })), 3));
      return { html: [p1, p2, p3, p4] };
    }
    if (level === 2) {
      const H0 = deal([2, 3, 4, 5, 6, 7, 8, 9], 4, 'hel'), H = Math.floor((page().v - 1) / 2) % 2 ? H0.slice().reverse() : H0;
      const M = many(8, (i) => { const l = ri(1, 4), d = ri(1, 9), q = H[i >> 1] || 2; return [`${q} l = [${q * 10}] dl`, `${q * 10} dl = [${q}] l`, `${l * 10 + d} dl = [${l}] l [${d}] dl`, `${l} l ${d} dl = [${l * 10 + d}] dl`][i % 4]; }, (s) => 'x' + s.replace(/[[\]]/g, '').match(/\d+/g).join(''));
      const p1 = part('Skriv de tal, der mangler. 1 l = 10 dl', () => cols(shuffle(M).map((s, i) => card([lab(i), eq(s, { w: 48, fs: 20 })], { h: 54 })), 2));
      const V = many(6, (i) => { const l = ri(1, 3), d = ri(1, 9); return [[`${d} dl`, '1 l'], [`${(l + 1) * 10} dl`, `${l + 1} l`], [`${l * 10 + d} dl`, `${l} l`], [`${l} l ${d} dl`, `${l * 10 + (d > 5 ? d - 3 : d + 3)} dl`], [`${l + 1} l`, `${l + 1} dl`], [`${l * 10 + d} dl`, `${l} l ${d} dl`]][i]; }, (x) => x[0]);
      const dl = (s) => s.match(/\d+ d?l/g).reduce((a, x) => a + parseInt(x, 10) * (/dl/.test(x) ? 1 : 10), 0);
      const p2 = part('Sæt det rigtige tegn: <, > eller =.', () => cols(shuffle(V).map(([a, b], i) => { const x = dl(a), y = dl(b); return card([lab(i), eq(`${a} [${x < y ? '<' : x > y ? '>' : '='}] ${b}`, { fs: 20 })], { h: 50, st: 'padding:7px 8px;gap:6px' }); }), 3));
      const n = nimi(0), g = ri(3, 6), k = pick([2, 3]), S = [[`${n.n} hælder juice op i ${g} glas. Der skal ${k} dl i hvert glas. Hvor mange deciliter juice skal ${n.n} bruge?`, g * k, `${g} · ${k} = ${g * k}`], [`Der er 1 l mælk i en karton. ${n.n} drikker ${k} dl. Hvor meget mælk er der tilbage?`, 10 - k, `1 l − ${k} dl = ${10 - k} dl`], [`Der er ${g + 6} dl vand i en gryde. ${n.n} hælder ${k} dl mere i. Hvor meget vand er der nu?`, g + 6 + k, `${g + 6} + ${k} = ${g + 6 + k}`], [`Der er 1 l æblejuice i en flaske. ${n.n} hælder ${k} dl op i et glas. Hvor meget er der tilbage i flasken?`, 10 - k, `1 l − ${k} dl = ${10 - k} dl`], [`Der er ${g + 6} dl vand i en spand. Blomsterne får ${k} dl. Hvor meget vand er der tilbage i spanden?`, g + 6 - k, `${g + 6} − ${k} = ${g + 6 - k}`], [`${n.n} blander ${k} dl saft og ${g + 6} dl vand. Hvor mange deciliter saftevand bliver det?`, g + 6 + k, `${k} + ${g + 6} = ${g + 6 + k}`], [`Der kan være 5 dl vand i en drikkedunk. ${n.n} fylder ${g} drikkedunke. Hvor meget vand skal ${n.n} bruge?`, g * 5, `${g} · 5 = ${g * 5}`], [`Planterne får ${k} dl vand hver dag. Hvor meget vand får de på ${g} dage?`, g * k, `${g} · ${k} = ${g * k}`], [`Der er 1 l pandekagedej i en skål. ${n.n} bruger ${k} dl dej. Hvor meget dej er der tilbage?`, 10 - k, `1 l − ${k} dl = ${10 - k} dl`], [`Der er ${g + 6} dl kakao i en termokande. Børnene drikker ${k + 2} dl. Hvor meget kakao er der tilbage?`, g + 4 - k, `${g + 6} − ${k + 2} = ${g + 4 - k}`]];
      const p3 = part('Læs, regn, og skriv svaret.', () => col(((A2, B2) => shuffle([K.yksi(A2, 'fra'), K.yksi(B2, 'til')]))(S.filter((s) => /−/.test(s[2])), S.filter((s) => !/−/.test(s[2]))).map(([t, x, w], i) => card([lab(i), text(t, { w: 450 }), vast(x, 'dl', w)], { h: 72, st: 'padding:8px 10px;justify-content:space-between' })), 7));
      return { html: [p1, p2, p3] };
    }
    const z = (page().v - 1) % 5, [navn, til, vaad, mi, toer, ja, k, rum, nyt] = RET[z], n = nimi(0), tot = mi * k, ok = rum * 10 >= tot, diff = Math.abs(rum * 10 - tot), num = { 2: 'to', 3: 'tre', 4: 'fire' }[k];
    const p1 = part(`Læs listen. ${n.n} vil lave ${k === 2 ? 'dobbelt' : `${num} gange`} så meget: ${navn} til ${nyt}.`.replace('boller til 48 boller', '48 boller'), () => col([row([shows(taulu([[til, 'Mængde'], [vaad, `${mi} dl`], [toer, `${ja} dl`]], { w: 330, h: 42 }), { resepti: [mi, ja] }), pic('bakery/whisk', 96)], 40, 'padding:2px 8px'),
      card([lab(0), text(`Hvor meget ${vaad} skal ${n.n} bruge?`, { w: 300 }), eq(`[${tot}] dl = [${Math.floor(tot / 10)}] l [${tot % 10}] dl`, { w: 46, fs: 20, why: `${k} · ${mi} = ${tot}` })], { h: 54 }),
      card([lab(1), text(`Hvor ${toer === 'havregryn' ? 'mange deciliter' : 'meget'} ${toer} skal ${n.n} bruge?`, { w: 330 }), eq(`[${ja * k}] dl`, { plain: 1, w: 46, fs: 20, why: `${k} · ${ja} = ${ja * k}` })], { h: 54 }),
      card(col([row([lab(2), text(`Der er ${rum} l ${vaad} i køleskabet. Er det nok?`, { w: 350 }), choice(['ja', 'nej'], ok ? 'ja' : 'nej', { w: 66, gap: 6, why: `${rum} l ${ok ? (diff ? '>' : '=') : '<'} ${tot} dl` })]), row([text(`Hvor meget ${vaad} er til overs, eller hvor meget mangler?`, { w: 430 }), eq(`[${diff}] dl`, { plain: 1, w: 46, fs: 20, key: `${ok ? 'til overs' : 'mangler'}: ${diff} dl`, why: ok ? `${rum} l − ${tot} dl = ${diff} dl` : `${tot} dl − ${rum} l = ${diff} dl` })], 10, 'padding-left:34px')], 7))], 8));
    const [L0, g, dr, i1, i2] = kopio([[1, 2, 'juice', 'glas', 'et glas'], [2, 4, 'vand', 'flasker', 'en flaske'], [2, 5, 'mælk', 'flasker', 'en flaske'], [1, 5, 'kakao', 'termokrus', 'et termokrus'], [3, 3, 'saftevand', 'glas', 'et glas']]), L = L0 * 10;
    const p2 = part('Regn, og tegn, hvordan du fandt svaret.', () => card([col([text(`Der er ${L0} l ${dr}. Der skal ${g} dl i ${i2}. Hvor mange ${i1} kan man fylde?`, { w: 330 }), vast(L / g, i1, `${L} : ${g} = ${L / g}`)], 10), `<div style="width:288px;height:92px;border:2px dashed #C9BBA4;border-radius:9px"></div>`], { st: 'padding:10px 12px;justify-content:space-between' }));
    const m = nimi(1), x = K.yksi([2, 3, 4, 5, 6], 'litre'), yes = page().v % 2 === 0, y = yes ? x * 10 - ri(2, 5) : x * 10, p3 = part(`${m.n} siger: »${x} l er mere end ${y} dl.« Er det rigtigt? Forklar.`, () => col([choice(['ja', 'nej'], yes ? 'ja' : 'nej', { w: 88, why: `${x} l ${yes ? '>' : '='} ${y} dl` }), lines(2, '', yes ? `ja: ${x} l er ${x * 10} dl, og det er mere end ${y} dl` : `nej: 1 l er 10 dl, så ${x} l er præcis ${y} dl`)], 6));
    return { html: [p1, p2, p3] };
  },
};

/* ------------------------------------------------------------------ G3-850 */
/** the stops of the five copies (the last one = where the activity of level 3 is) */
const LINJER = [['Biblioteket', 'Lægehuset', 'Havnen', 'Skolen', 'Svømmehallen'], ['Banegården', 'Torvet', 'Museet', 'Sygehuset', 'Skøjtehallen'], ['Busterminalen', 'Apoteket', 'Parken', 'Dyreparken', 'Idrætshallen'], ['Forsamlingshuset', 'Købmanden', 'Møllen', 'Campingpladsen', 'Stranden'], ['Hotellet', 'Kirken', 'Brandstationen', 'Tennisbanen', 'Musikskolen']];
/** a timetable: stops, first departures, minutes between the stops */
function koereplan(k, n) { const st = shuffle(kopio(LINJER)).slice(0, k), gap = Array.from({ length: k - 1 }, () => ri(4, 14)), at = [0]; gap.forEach((g) => at.push(at[at.length - 1] + g)); const h0 = ri(13, 15), m0 = ri(1, 7) * 5, step = pick([25, 35, 40, 50]), dep = Array.from({ length: n }, (_, i) => h0 * 60 + m0 + i * step); return { st, gap, at, dep, t: (s, d) => dep[d] + at[s] }; }
const planT = (T, o = {}) => mid(taulu([['Stoppested', ...T.dep.map((_, d) => `Bus ${d + 1}`)], ...T.st.map((s, i) => [s, ...T.dep.map((_, d) => ((o.hole || []).some((h) => h[0] === i && h[1] === d) ? klo(T.t(i, d), `kl. ${kl(T.t(i, d - 1))} + ${T.dep[d] - T.dep[d - 1]} min = kl. ${kl(T.t(i, d))}`, 78) : kl(T.t(i, d))))])], { side: 1, w: 640, h: o.h || 40, fact: { aikataulu: T.st.map((s, i) => [s, ...T.dep.map((_, d) => T.t(i, d))]) } }));
const bus = {
  mode: 'bus', title: 'Hvornår kører bussen? Læs en køreplan',
  how: {
    1: 'Barnet finder først stoppestedets række og går så hen til den rigtige bus. En finger eller en lineal hjælper med at blive i rækken.',
    2: 'Rejsetiden finder man i den samme bus: fra afgang til ankomst. Tæl eventuelt først op til den næste hele time.',
    3: 'Barnet tænker først over, hvornår man skal være fremme, og finder så den bus, der passer. Tal om, hvorfor den næste bus ikke kan bruges.',
  },
  know: 'Køreplanen og stoppestederne er fundet på til denne side. »Afgang« er, når bussen kører, og »ankomst« er, når den er fremme. Kl. 14.20 er det samme som 20 minutter over to om eftermiddagen.',
  fn(level) {
    if (level === 1) {
      const T = koereplan(5, 3), DS = shuffle([0, 1, 2, ri(0, 2)]), Q = many(4, (i) => { const s = [0, 2, 4, 3][i], d = DS[i], N = T.st[s]; return [i === 3 ? `Hvornår holder bus ${d + 1} ved ${N}?` : s === 4 ? `Hvornår er bus ${d + 1} fremme ved ${N}?` : `Hvornår kører bus ${d + 1} fra ${N}?`, T.t(s, d)]; }, (x) => x[0]);
      const p1 = part('Læs køreplanen.', () => planT(T, { h: 36 }));
      const p2 = part('Find svaret i køreplanen.', () => col(shuffle(Q).map(([t, m], i) => card([lab(i), text(t, { w: 430 }), row([text('Kl.'), klo(m, `kl. ${kl(m)} + 0 min = kl. ${kl(m)}`)], 7)], { h: 48, st: 'padding:6px 10px' })), 6));
      const C = many(3, () => { const h = ri(13, 21), m = ri(1, 11) * 5, g = Math.abs(((h % 12) * 30 + m / 2 - m * 6 + 540) % 360 - 180); return g < 28 ? null : h * 60 + m; }, (x) => Math.floor(x / 60));
      const p3 = part('Det er eftermiddag eller aften. Skriv tiden som i køreplanen.', () => cols(C.map((m, i) => card(col([shows(row([lab(i), A.clock(Math.floor(m / 60) % 12 || 12, m % 60, 96)], 6), { kellot: [m % 720] }), row([text('kl.'), klo(m, `kl. ${kl(m - 720)} + 720 min = kl. ${kl(m)}`)], 6)], 6, 'align-items:center;width:100%'), { st: 'padding:8px 6px' })), 3));
      return { html: [p1, p2, p3] };
    }
    if (level === 2) {
      const T = koereplan(5, 4), J = many(3, () => { const a = ri(0, 3), b = ri(a + 1, 4), d = ri(0, 3); return [a, b, d]; }, ([a, b, d]) => [T.at[b] - T.at[a] + 'x', 'p' + a + b, 'd' + d]);
      const p1 = part('Læs køreplanen.', () => planT(T, { h: 36 }));
      const p2 = part('Hvor lang tid tager turen?', () => col(J.map(([a, b, d], i) => { const k = T.at[b] - T.at[a]; return card([lab(i), text(`Bus ${d + 1}: fra ${T.st[a]} til ${T.st[b]}`, { w: 390 }), min(k, `kl. ${kl(T.t(a, d))} + ${k} min = kl. ${kl(T.t(b, d))}`)], { h: 48, st: 'padding:6px 10px' }); }), 6));
      const s1 = ri(0, 2), d1 = ri(1, 3), w1 = ri(4, 14), t1 = T.t(s1, d1) - w1, s2 = (s1 + 1) % 4, d2 = d1 === 1 ? 2 : 1, w2 = ri(3, 12), n = nimi(0), m = nimi(1), t2 = T.t(s2, d2) + w2;
      const p3 = part('Læs, regn, og skriv svaret.', () => col([card(col([row([lab(0), text(`${n.n} står ved ${T.st[s1]} kl. ${kl(t1)}. Hvornår kører den næste bus? Hvor længe skal ${n.n} vente?`, { w: 600 })]), row([text('Bussen kører kl.'), klo(T.t(s1, d1), `kl. ${kl(t1)} + ${w1} min = kl. ${kl(T.t(s1, d1))}`), `<span style="width:14px"></span>`, text('Ventetid:'), min(w1, `kl. ${kl(t1)} + ${w1} min = kl. ${kl(T.t(s1, d1))}`)], 7, 'padding-left:32px')], 6)),
        card(col([row([lab(1), text(`${m.n} kom for sent. Klokken var ${kl(t2)} ved ${T.st[s2]}. Hvor mange minutter var der gået, siden bus ${d2 + 1} kørte?`, { w: 600 })]), row([min(w2, `kl. ${kl(T.t(s2, d2))} + ${w2} min = kl. ${kl(t2)}`)], 7, 'padding-left:32px')], 6))], 7));
      return { html: [p1, p2, p3] };
    }
    // first departure, minutes between the buses, minutes between the stops, the right bus, the activity starts, the walk, the missing times
    const [start, mel, gap, ds, dl, walk, holes] = kopio([
      [920, 25, [11, 10, 8, 5], 1, 990, 5, [[1, 2], [4, 2], [4, 3]]], [795, 35, [11, 5, 5, 7], 2, 900, 5, [[1, 2], [3, 2], [2, 3]]], [850, 30, [9, 14, 12, 5], 1, 930, 10, [[2, 2], [3, 2], [2, 3]]],
      [815, 25, [9, 5, 8, 9], 0, 850, 10, [[1, 2], [3, 2], [4, 3]]], [785, 50, [10, 7, 7, 9], 2, 930, 5, [[2, 2], [4, 2], [3, 3]]],
    ]), linje = kopio(LINJER), T = { st: [...shuffle(linje.slice(0, 4)), linje[4]], at: gap.reduce((a, g) => [...a, a[a.length - 1] + g], [0]), dep: [0, 1, 2, 3].map((i) => start + i * mel) }; T.t = (s, d) => T.dep[d] + T.at[s];
    const p1 = part('Alle busser er lige længe undervejs. Skriv de tider, der mangler.', () => planT(T, { h: 40, hole: holes }));
    const n = nimi(0), goal = T.t(4, ds), tr = T.at[4] - T.at[0], hvad = kopio(['svømning', 'skøjteløb', 'håndbold', 'beachvolley', 'kor']);
    const p2 = part('Planlæg turen.', () => card(col([text(`${n.n} går til ${hvad}. Det begynder ${kopio(['i svømmehallen', 'i skøjtehallen', 'i idrætshallen', 'på stranden', 'på musikskolen'])} kl. ${kl(dl)}. ${n.n} tager bussen fra ${T.st[0]}. Hvilken bus er den sidste, der når frem i tide?`, { w: 640 }),
      row([text('Bus'), eq(`[${ds + 1}]`, { plain: 1, w: 50, key: `bus ${ds + 1}`, why: `${ds} + 1 = ${ds + 1}` }), text('Den kører kl.'), klo(T.t(0, ds), `kl. ${kl(T.t(0, ds))} + ${tr} min = kl. ${kl(goal)}`)], 8),
      row([text(`Det tager ${walk} minutter at gå til bussen. ${n.n} skal senest gå hjemmefra kl.`, { w: 520 }), klo(T.t(0, ds) - walk, `kl. ${kl(T.t(0, ds) - walk)} + ${walk} min = kl. ${kl(T.t(0, ds))}`)], 8)], 8)));
    const sen = `bus ${ds + 2} er først fremme kl. ${kl(T.t(4, ds + 1))}, og det begynder kl. ${kl(dl)}`, [q3, k3] = kopio([['Hvorfor kan den næste bus ikke bruges? Forklar.', sen], ['Hvor mange minutter for sent kommer man med den næste bus? Forklar.', `${T.t(4, ds + 1) - dl} minutter: ${sen}`], ['Kan man også tage en bus før? Hvad er godt og dårligt ved det?', `ja, man er i god tid med bus ${ds}, men man skal vente længere, for det begynder først kl. ${kl(dl)}`], [`Hvad sker der, hvis ${n.n} kommer et minut for sent til bussen?`, `så må ${n.n} tage den næste bus og kommer for sent: ${sen}`], ['Hvordan fandt du den rigtige bus? Forklar.', `for eksempel: jeg så i den nederste række, hvornår busserne er fremme; ${sen}`]]), p3 = part(q3, () => lines(2, '', k3));
    const H = kopio([[[855, 'kvart over to om eftermiddagen'], [1185, 'kvart i otte om aftenen']], [[1170, 'halv otte om aftenen'], [990, 'halv fem om eftermiddagen']], [[945, 'kvart i fire om eftermiddagen'], [1095, 'kvart over seks om aftenen']], [[1215, 'kvart over otte om aftenen'], [810, 'halv to om eftermiddagen']], [[1125, 'kvart i syv om aftenen'], [870, 'halv tre om eftermiddagen']]]);
    const p4 = part('Skriv tiden med tal.', () => cols(H.map(([m, t], i) => card([lab(i), text(t, { w: 212, fs: 17 }), klo(m, `kl. ${kl(m)} + 0 min = kl. ${kl(m)}`, 70)], { h: 46, st: 'padding:4px 8px;gap:6px' }).replace('data-dn-plain', `${fact({ sanoin: t, on: m })} data-dn-plain`)), 2));
    return { html: [p1, p2, p3, p4] };
  },
};
module.exports = { PAGES: { 'G2-633': tid, 'G2-637': meter, 'G2-632': kilo, 'G2-147': liter, 'G3-850': bus }, kl, mittaus, ENHED, LAENGST, LANG_TID, TING };
