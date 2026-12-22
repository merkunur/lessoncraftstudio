/**
 * _nl-math-gaps-a.js: getallen, hoeveelheden, delen en verhoudingen for groep 1-2 (batch nl-math-gaps, 2026-12-22): K-126 to K-132.
 * SLO aanbodsdoelen jonge kind JK.K.REK.1.5, 1.7, 2.10, 3.7, 4.3, 6.3 and 7.1 to 7.3.
 */
'use strict';
const N = require('./_nl-math-gaps-kit.js');
const { P, A, T, W, DING, pl, up, NAMES } = N;
const { svg, txt, line, rect, circ, C } = A;
const dp = (d) => DING[d][0];

/* ------------------------------------------------------------------ K-126 dichtbij of ver weg (1.5) */
const dichtbij = {
  mode: 'dichtbij', title: 'Dichtbij of ver weg? Getallen op de telrij',
  need: 'Een getallenlijn op de vloer (krijt, tegels of kaartjes van 1 tot en met 10, later 20) en een pion of een beer.',
  how: {
    1: 'Zet de getallenlijn eerst op de vloer. Een kind gaat bij een getal staan, twee andere kinderen kiezen ook een getal. Wie staat er het dichtst bij? Tel samen de stappen. Daarna het blad: zoek in elke rij eerst het getal op het gele kaartje op en wijs het aan in de telrij bovenaan.',
    2: 'Speel eerst op de getallenlijn op de vloer. Op het blad wijst het kind het getal van het gele kaartje aan in de telrij bovenaan, daarna de drie andere getallen, en telt de stappen ertussen.',
    3: 'Bespreek eerst de twee tekens: een korte sprong betekent dichtbij, een lange sprong betekent ver weg. De bovenste twee rijen gaan over dichtbij, de onderste twee over ver weg.',
  },
  talk: { 1: 'Hoe weet je dat? Hoeveel stappen zijn het? Welke getallen staan er vlak naast?', 2: 'Zijn er nog meer getallen die zo dichtbij liggen? Aan welke kant?', 3: 'Welk getal van de telrij ligt het verst weg van 1? En van 20? Welk getal ligt ver weg van 10?' },
  fn(lv, R, ctx) {
    const max = lv === 3 ? 20 : 10, n = 4, k = lv === 1 ? 2 : 3, sg = N.signsOf(n, ctx, 'dichtbij' + lv), at = N.spots(n, k, ctx, 'dichtbij' + lv);
    const L = N.many(n, (i) => {
      const far = lv === 3 && i > 1, t = R.int(1, max), D = far ? [R.int(lv === 3 ? 9 : 6, 17), R.int(1, 3), R.int(4, 6)] : [R.int(1, 2), R.int(lv === 1 ? 4 : 4, lv === 3 ? 7 : 5), lv === 3 ? R.int(9, 14) : R.int(6, 8)];
      const v = D.slice(0, k).map((d) => { const o = R.shuffle([t - d, t + d]).filter((x) => x >= 1 && x <= max); return o[0]; }); if (v.some((x) => !x) || new Set(v).size < k) return null;
      return { t, v, far };
    }, (x) => x.t, 'dichtbij');
    const list = L.map((x, i) => ({ sign: sg[i], lead: (w, h) => N.flex([lv === 3 ? (x.far ? A.far(66) : A.near(66)) : '', A.card(x.t, Math.min(72, h), { f: '#FFE9A8', c: C.redD })], 8), opts: N.seat(N.nOpt(x.v[0], true), x.v.slice(1).map((q) => N.nOpt(q, false)), at[i]) }));
    return {
      html: N.box(A.track(1, max, W - 4), W, 56) + N.rows(list, { avail: 600, leadW: lv === 3 ? 152 : 92, max: 140 }),
      say: N.zeg(sg, L.map((x) => (x.far ? `Welk getal ligt het verst weg van ${x.t}?` : `Welk getal ligt het dichtst bij ${x.t}?`))),
      key: N.zeg(sg, L.map((x) => `${x.v[0]} (${Math.abs(x.v[0] - x.t)} ${Math.abs(x.v[0] - x.t) === 1 ? 'stap' : 'stappen'} van ${x.t})`)),
      meta: { rij: L.map((x) => `${x.t}:${x.v.join(',')}`) },
    };
  },
};

/* ------------------------------------------------------------------ K-127 telt Beer goed? (1.7, 3.7) */
const cards = (l, h, o = {}) => `<div data-nlg-seq="${l.join(',')}" style="display:flex;gap:${o.gap || 5}px;line-height:0">${l.map((x) => A.card(x, h)).join('')}</div>`;
const UITSPRAAK = (R) => {
  const a = R.int(3, 18), b = N.until(() => { const x = R.int(3, 18); return Math.abs(x - a) > 2 ? x : null; }, 'zin'), q = R.int(4, 18);
  return R.shuffle([[`${Math.max(a, b)} is meer dan ${Math.min(a, b)}.`, true], [`${Math.min(a, b)} is meer dan ${Math.max(a, b)}.`, false], [`Na ${q} komt ${q + 1}.`, true], [`Na ${q} komt ${q + 2}.`, false], [`Als ik tel, zeg ik ${Math.min(a, b)} eerder dan ${Math.max(a, b)}.`, true], [`Als ik tel, zeg ik ${Math.max(a, b)} eerder dan ${Math.min(a, b)}.`, false], [`Als ik terugtel, komt na ${q} het getal ${q - 1}.`, true], [`Als ik terugtel, komt na ${q} het getal ${q + 1}.`, false]]);
};
const beertelt = {
  mode: 'beertelt', title: 'Telt Beer goed? Zoek de fout in de telrij',
  need: 'Een handpop of knuffelbeer en getalkaartjes.',
  how: {
    1: 'Beer (een handpop of knuffel) telt hardop en maakt soms een fout. De kinderen luisteren en helpen hem. Leg ook de kaartjes neer. Op het blad: tel de rij hardop en wijs elk kaartje aan. Klopt de rij, dan de duim omhoog. Klopt de rij niet, dan de duim omlaag.',
    2: 'Laat Beer in de kring tellen en één verkeerd getal zeggen. Op het blad ligt in elke rij één kaartje dat daar niet hoort. Het kind telt hardop mee, wijst aan en omcirkelt het verkeerde kaartje. Let op: in één rij telt Beer terug.',
    3: 'In de bovenste drie rijen is Beer één getal vergeten; er is geen gat te zien. Het kind telt hardop en merkt waar het misgaat. Bij de onderste twee rijen lees je voor wat Beer zegt: klopt het, dan de duim omhoog, klopt het niet, dan de duim omlaag.',
  },
  talk: { 1: 'Hoe kun je Beer helpen? Leg de rij goed neer. Waar ging het mis?', 2: 'Welk getal had daar moeten liggen? Hoe weet je dat?', 3: 'Leg aan Beer uit waarom het niet klopt. Kun je het laten zien op de getallenlijn?' },
  fn(lv, R, ctx) {
    if (lv === 1) {
      const n = 4, sg = N.signsOf(n, ctx, 'telt1'), ok = N.yesNo(n, ctx, 'telt1');
      const L = N.many(n, (i) => { const a = R.int(1, 6), g = [0, 1, 2, 3, 4].map((x) => a + x), l = g.slice(); let m = null; if (!ok[i]) { m = R.int(0, 3); [l[m], l[m + 1]] = [l[m + 1], l[m]]; } return { l, g, a, m }; }, (x) => x.a, 'telt1');
      return {
        html: N.rows(L.map((x, i) => ({ sign: sg[i], lead: () => cards(x.l, 72), opts: N.thumbs(ok[i]) })), { avail: 660, leadW: 392 }),
        say: ['Beer legt de getallen op een rij. Tel de rij. Ligt de rij goed?'], key: N.zeg(sg, L.map((x, i) => (ok[i] ? `goed, duim omhoog (${x.g.join(', ')})` : `niet goed, duim omlaag; het moet zijn ${x.g.join(', ')}`))), meta: { rij: L.map((x) => x.l.join(',')) },
      };
    }
    if (lv === 2) {
      const n = 4, sg = N.signsOf(n, ctx, 'telt2'), at = N.walk([0, 1, 2, 3, 4, 5], n, ctx, 'telt2', 1), back = N.no(ctx) % n;
      const L = N.many(n, (i) => { const a = R.int(1, 7), g = [0, 1, 2, 3, 4, 5].map((x) => a + x); if (i === back) g.reverse(); const m = at[i], bad = N.until(() => { const x = R.int(1, 15); return g.includes(x) || [g[m] - 1, g[m] + 1].includes(x) ? null : x; }, 'fout'), l = g.slice(); l[m] = bad; return { g, l, m, a }; }, (x) => x.a, 'telt2');
      return {
        html: N.rows(L.map((x, i) => ({ sign: sg[i], opts: x.l.map((v, j) => N.nOpt(v, j === x.m, 0.72)), need: 1 })), { avail: 660 }),
        say: ['In elke rij ligt één kaartje verkeerd. Tel de rij en omcirkel het kaartje dat niet klopt.', `Bij de rij met ${N.SIGNW[sg[back]]} telt Beer terug.`],
        key: N.zeg(sg, L.map((x) => `${x.l[x.m]} klopt niet; daar hoort ${x.g[x.m]}`)), meta: { rij: L.map((x) => x.l.join(',')) },
      };
    }
    const n = 3, sg = N.signsOf(5, ctx, 'telt3'), at = N.spots(n, 3, ctx, 'telt3'), ok = N.yesNo(2, ctx, 'telt3');
    const L = N.many(n, (i) => { const a = i === 2 ? R.int(4, 9) : R.int(8, 15), g = [0, 1, 2, 3, 4].map((x) => a + x), m = R.int(1, 3), q = i === 2 && N.no(ctx) % 2 ? g.slice().reverse() : g; return { g: q, m, l: q.filter((_, j) => j !== m), a }; }, (x) => x.g[x.m], 'telt3');
    const S = UITSPRAAK(R), Z = [0, 1].map((i) => S.filter((s) => s[1] === ok[i])[i]);
    return {
      html: N.rows(L.map((x, i) => ({ sign: sg[i], lead: () => cards(x.l, 66), opts: N.seat(N.nOpt(x.g[x.m], true), N.near(R, x.g[x.m], 2, 1, 20, x.l).map((v) => N.nOpt(v, false)), at[i]) })), { avail: 420, leadW: 288 })
        + N.rows(Z.map((z, i) => ({ sign: sg[3 + i], lead: (w, h) => N.beer(Math.min(h, 96)), opts: N.thumbs(z[1]) })), { avail: 236, leadW: 200, first: 3 }),
      say: N.zeg(sg, L.map(() => 'Welk getal is Beer vergeten?').concat(Z.map((z) => `Beer zegt: ‘${z[0]}’ Klopt dat?`))),
      key: N.zeg(sg, L.map((x) => `${x.g[x.m]} (${x.g.join(', ')})`).concat(Z.map((z) => (z[1] ? 'dat klopt, duim omhoog' : 'dat klopt niet, duim omlaag')))), meta: { rij: L.map((x) => x.l.join(',')), zin: Z.map((z) => z[0]) },
    };
  },
};

/* ------------------------------------------------------------------ K-128 klopt dat? hoeveelheden (2.10) */
const TEL = ['appel', 'peer', 'aardbei', 'koekje', 'auto', 'bal', 'bloem', 'vlinder', 'vis', 'eikel', 'dennenappel', 'dobbelsteen', 'paddenstoel', 'tomaat', 'sinaasappel'];
const kloptdat = {
  mode: 'kloptdat', title: 'Klopt dat? Meer, minder of evenveel',
  need: 'Kastanjes, blokjes of fiches om de rijen na te leggen, en een handpop of knuffelbeer.',
  how: {
    1: 'Leg eerst in de kring twee rijen blokjes neer. Beer zegt iets over de rijen en de kinderen controleren het door paren te maken. Op het blad trekken ze lijntjes van boven naar beneden en kiezen dan de duim.',
    2: 'Pas op: een lange rij heeft niet altijd meer. Laat het kind tellen of lijntjes trekken voordat het een duim kiest. Leg een rij die verrast na met blokjes, eerst wijd uit elkaar en dan dicht bij elkaar.',
    3: 'Twee kinderen hebben geteld en zeggen elk een getal. Eén van de twee heeft gelijk. Het kind telt zelf en zet een streepje bij elk ding, zodat het niets vergeet of dubbel telt. In het vak onderaan tekent het er zoveel bij dat er op beide plekken evenveel zijn.',
  },
  talk: { 1: 'Hoe heb je het ontdekt? Hoe kun je zorgen dat er evenveel liggen?', 2: 'Waarom lijkt het of er in de lange rij meer liggen? Hoe kun je het zeker weten?', 3: 'Hoe kan iemand zich vertellen? Wat kun jij doen om geen ding te vergeten?' },
  fn(lv, R, ctx) {
    if (lv < 3) {
      const n = 4, sg = N.signsOf(n, ctx, 'klopt' + lv), D = N.walk(TEL, n, ctx, 'klopt' + lv), ok = N.yesNo(n, ctx, 'klopt' + lv);
      // what the two rows look like: a = above, b = below, claim = what the bear says
      const kinds = R.shuffle(ok.includes(true) ? ['even', 'meer', 'minder', 'even'] : ['even', 'meer', 'minder', 'even']);
      const L = N.many(n, (i) => {
        const claim = kinds[i], good = ok[i], hi = lv === 1 ? 5 : 7, a = R.int(2, hi), b = claim === 'even' ? (good ? a : R.int(2, hi)) : R.int(2, hi);
        const real = a === b ? 'even' : a > b ? 'meer' : 'minder'; if ((real === claim) !== good || Math.abs(a - b) > 2) return null;
        if (lv === 2 && a !== b && Math.min(a, b) < 3) return null; if (lv === 2 && a === b && a < 4) return null;
        return { a, b, claim, good };
      }, (x) => `${x.a}/${x.b}`, 'klopt');
      const line2 = (x, d) => (w, h) => { const s = lv === 1 ? 56 : 42, step = lv === 1 ? 74 : Math.min(66, Math.floor((w - 50) / 6)), tight = 46; let pa = step, pb = step; if (lv === 2) { if (x.a === x.b) { if (R.next() < 0.5) pb = tight; else pa = tight; } else if (x.a > x.b) { pa = tight; pb = Math.min(74, Math.floor((w - 56) / Math.max(1, x.b - 1))); } else { pb = tight; pa = Math.min(74, Math.floor((w - 56) / Math.max(1, x.a - 1))); } } return N.colm([A.spread(dp(d), x.a, w, pa, s), A.spread(dp(d), x.b, w, pb, s)], lv === 1 ? 14 : 12); };
      const zin = { even: 'Boven en onder liggen er evenveel.', meer: 'Boven liggen er meer.', minder: 'Boven liggen er minder.' };
      return {
        html: N.rows(L.map((x, i) => ({ sign: sg[i], lead: line2(x, D[i]), opts: N.thumbs(x.good) })), { avail: 676, leadW: 390 }),
        say: N.zeg(sg, L.map((x) => `Beer zegt: ‘${zin[x.claim]}’ Klopt dat?`)), key: N.zeg(sg, L.map((x) => `boven ${x.a}, onder ${x.b}: ${x.good ? 'dat klopt, duim omhoog' : 'dat klopt niet, duim omlaag'}`)), meta: { rij: L.map((x, i) => `${D[i]}:${x.a}/${x.b}:${x.claim}`) },
      };
    }
    const n = 3, sg = N.signsOf(4, ctx, 'klopt3'), D = N.walk(TEL, 4, ctx, 'klopt3'), at = N.spots(n, 2, ctx, 'klopt3'), v0 = R.int(0, 40), names = N.walk(NAMES, 6, ctx, 'klopt3');
    const L = N.many(n, () => { const k = R.int(6, 10), w = k + R.shuffle([-1, 1])[0]; return { k, w }; }, (x) => x.k, 'klopt3');
    const a = R.int(5, 7), b = a - R.int(2, 3);
    return {
      html: N.rows(L.map((x, i) => ({ sign: sg[i], lead: (w, h) => A.loose(dp(D[i]), x.k, w, h, R, 38), opts: N.seat({ w: String(x.k), right: true }, [{ w: String(x.w), right: false }], at[i]).map((o, j) => ({ ...o, html: (w, h) => N.colm([N.kid(v0 + i * 2 + j, Math.min(72, h - 48)), A.num(o.w, 46)], 2) })) })), { avail: 520, leadW: 340 })
        + `<div style="display:flex;gap:10px;width:${W}px;align-items:center">${N.svgSign(sg[3], 50)}${N.box(A.many(dp(D[3]), a, { per: 4, s: 44 }), 270, 130, `border:2.5px solid ${T.tealSoft};border-radius:14px;background:#FFFFFF`)}<div data-nlg-do="1" data-nlg-more="${a - b}" class="vk-draw" data-dk-box style="flex:1 1 auto;height:130px;display:flex;align-items:flex-start;justify-content:flex-start;padding:6px">${A.many(dp(D[3]), b, { per: 4, s: 44, left: true })}</div></div>`,
      say: N.zeg(sg, L.map((x, i) => { const o = at[i] ? [x.w, x.k] : [x.k, x.w]; return `${names[i * 2]} telt er ${o[0]}, ${names[i * 2 + 1]} telt er ${o[1]}. Wie heeft gelijk?`; }).concat([`Teken er zoveel ${pl(D[3], 2)} bij dat er in beide vakken evenveel zijn.`])),
      key: N.zeg(sg, L.map((x, i) => `het zijn er ${x.k}; ${names[i * 2 + at[i]]} heeft gelijk`).concat([`${a - b} erbij (${b} en ${a - b} is ${a})`])), meta: { rij: L.map((x, i) => `${D[i]}:${x.k}/${x.w}`), bij: `${D[3]}:${a}/${b}` },
    };
  },
};

/* ------------------------------------------------------------------ K-129 nul (4.3) */
const visKom = (n, px) => svg(px * 1.1, px, A.path(`M${px * 0.2} ${px * 0.12} H${px * 0.9} Q${px * 1.12} ${px * 0.55} ${px * 0.86} ${px * 0.94} H${px * 0.24} Q${px * -0.02} ${px * 0.55} ${px * 0.2} ${px * 0.12} Z`, '#D8EEF8', '#4C5B68', 2.6) + Array.from({ length: n }, (_, i) => A.im('pets/fish', px * [0.37, 0.16, 0.56][i], px * [0.22, 0.52, 0.54][i], px * 0.36)).join(''), `data-nlg-n="${n}"`);
const boom = (n, px) => svg(px * 1.1, px, rect(px * 0.48, px * 0.6, px * 0.14, px * 0.38, { f: '#A9743F' }) + circ(px * 0.55, px * 0.36, px * 0.34, { f: '#7DBB6E' }) + Array.from({ length: n }, (_, i) => circ(px * [0.42, 0.68, 0.55][i], px * [0.3, 0.32, 0.52][i], px * 0.075, { f: '#D9483B' })).join(''), `data-nlg-n="${n}"`);
const hek = (n, px) => svg(px * 1.3, px, [0.08, 0.34, 0.6, 0.86, 1.12].map((x) => rect(px * x, px * 0.42, px * 0.1, px * 0.55, { f: '#D8A35C' })).join('') + rect(px * 0.02, px * 0.56, px * 1.26, px * 0.08, { f: '#D8A35C' }) + Array.from({ length: n }, (_, i) => A.im('spring/bird', px * [0.02, 0.46, 0.88][i], px * 0.08, px * 0.4)).join(''), `data-nlg-n="${n}"`);
const vaas = (n, px) => svg(px * 0.9, px, Array.from({ length: n }, (_, i) => A.im('spring/tulip', px * [0.2, 0, 0.4][i], px * [0.0, 0.08, 0.08][i], px * 0.52)).join('') + A.path(`M${px * 0.24} ${px * 0.5} H${px * 0.68} Q${px * 0.84} ${px * 0.76} ${px * 0.62} ${px * 0.97} H${px * 0.3} Q${px * 0.08} ${px * 0.76} ${px * 0.24} ${px * 0.5} Z`, '#3F78C8', '#2C5A99', 2.4), `data-nlg-n="${n}"`);
const bord = (n, px) => A.plate(dp('koekje'), n, px * 1.35);
const HOUDER = [['Hoeveel vissen zwemmen er in de kom?', visKom, 'vissen'], ['Hoeveel appels hangen er in de boom?', boom, 'appels'], ['Hoeveel vogels zitten er op het hek?', hek, 'vogels'], ['Hoeveel tulpen staan er in de vaas?', vaas, 'tulpen'], ['Hoeveel koekjes liggen er op het bord?', bord, 'koekjes']];
const LEEG = [['Welk bord is leeg?', 'bord'], ['In welke kom zwemt geen vis?', 'kom'], ['In welke boom hangt geen appel?', 'boom'], ['Op welk hek zit geen vogel?', 'hek'], ['In welke vaas staat geen tulp?', 'vaas']];
const TEK = { bord, kom: visKom, boom, hek, vaas };
const OP = [['banaan', 'De aap eet er # op.', 'Er liggen @'], ['koekje', 'De kinderen eten er # op.', 'Er liggen @'], ['wortel', 'Het konijn eet er # op.', 'Er liggen @'], ['bal', 'Er rollen er # weg.', 'Er liggen @'], ['vlinder', 'Er vliegen er # weg.', 'Er zitten @'], ['appel', 'Het paard eet er # op.', 'Er liggen @'], ['aardbei', 'Papa eet er # op.', 'Er liggen @'], ['auto', 'Er rijden er # weg.', 'Er staan @'], ['vis', 'Er zwemmen er # weg.', 'Er zwemmen @'], ['bloem', 'Mama plukt er #.', 'Er staan @']];
const nulSpoor = (px) => svg(px * 0.8, px, `<ellipse data-nlg-guide="0" cx="${px * 0.4}" cy="${px / 2}" rx="${px * 0.27}" ry="${px * 0.4}" fill="none" stroke="#9AA4AE" stroke-width="5" stroke-dasharray="8 8" stroke-linecap="round"/>` + circ(px * 0.46, px * 0.1, 5, { f: C.red, c: C.redD, w: 1 }), 'data-nlg-trace="0"');
const nul = {
  mode: 'nul', title: 'Nul: er is er niet één',
  need: 'Een doosje of een bord en een paar knikkers of blokjes.',
  how: {
    1: 'Laat een doosje zien met drie blokjes en haal ze er één voor één uit. Hoeveel zitten er nu in? Geen één: dat noemen we nul. Zo schrijf je het: 0. Daarna het blad: het kind zoekt in elke rij het plaatje met nul en trekt de nullen onderaan na, te beginnen bij de rode stip.',
    2: 'Doe eerst het spelletje ‘Hoeveel zitten er in mijn hand?’, ook met een lege hand. Op het blad telt het kind en omcirkelt het getal. Is er niets te tellen, dan is het nul.',
    3: 'Speel een verhaaltje na met blokjes: er liggen er vier, er gaan er vier weg. Hoeveel zijn er nog? Op het blad zijn de dingen die weg zijn doorgestreept. Onderaan telt de raket af; het kind schrijft het laatste getal zelf.',
  },
  talk: { 1: 'Waarvan zijn er in onze klas nul? Bedenk iets geks: hoeveel olifanten zitten er in de kring?', 2: 'Hoe ziet nul koekjes eruit? Kun je nul tekenen?', 3: 'Welk getal komt vóór 1? Hoeveel jaar was je toen je net geboren was?' },
  fn(lv, R, ctx) {
    if (lv === 1) {
      const n = 4, sg = N.signsOf(n, ctx, 'nul1'), Q = N.walk(LEEG, n, ctx, 'nul1', 1), at = N.spots(n, 3, ctx, 'nul1');
      const L = Q.map(([q, k], i) => { const w = R.shuffle([1, 2, 3]).slice(0, 2); return { q, k, w, l: N.seat(0, w, at[i]) }; });
      return {
        html: N.rows(L.map((x, i) => ({ sign: sg[i], opts: x.l.map((v) => ({ w: String(v), right: v === 0, html: (w, h) => TEK[x.k](v, Math.min(x.k === 'bord' ? w / 1.4 : x.k === 'hek' ? w / 1.32 : w, h, 108)) })) })), { avail: 560 }) + `<div data-nlg-do="1" style="display:flex;justify-content:space-between;align-items:center;width:${W}px;height:110px;border:2.5px solid ${T.tealSoft};border-radius:16px;box-sizing:border-box;padding:6px 26px">${A.num(0, 98, { k: 0.72 })}${[0, 1, 2, 3].map(() => nulSpoor(92)).join('')}</div>`,
        say: N.zeg(sg, L.map((x) => x.q)).concat(['Trek de nullen na. Begin bij de rode stip.']), key: N.zeg(sg, L.map((x) => `het ${['eerste', 'tweede', 'derde'][x.l.indexOf(0)]} plaatje; dat is nul`)), meta: { rij: L.map((x) => x.k + x.l.join('')) },
      };
    }
    if (lv === 2) {
      const n = 5, sg = N.signsOf(n, ctx, 'nul2'), Q = N.walk(HOUDER, n, ctx, 'nul2', 1), at = N.spots(n, 3, ctx, 'nul2'), z = N.nthOf([[0, 2], [1, 3], [0, 3], [2, 4], [1, 4]], ctx), v = Q.map((_, i) => (z.includes(i) ? 0 : R.int(1, 3)));
      return {
        html: N.rows(Q.map(([, f], i) => ({ sign: sg[i], lead: (w, h) => f(v[i], h), opts: N.seat(N.nOpt(v[i], true), R.shuffle([0, 1, 2, 3].filter((x) => x !== v[i])).slice(0, 2).map((x) => N.nOpt(x, false)), at[i]) })), { avail: 690, leadW: 190 }),
        say: N.zeg(sg, Q.map((q) => q[0])), key: N.zeg(sg, v.map((x) => (x ? String(x) : '0, er is er niet één'))), meta: { rij: Q.map((q, i) => q[2] + v[i]) },
      };
    }
    const n = 4, sg = N.signsOf(5, ctx, 'nul3'), Q = N.walk(OP, n, ctx, 'nul3'), at = N.spots(n, 3, ctx, 'nul3'), z = N.nthOf([[0, 2], [1, 3], [0, 3], [1, 2], [2, 3]], ctx);
    const L = N.many(n, (i) => { const a = R.int(2, 5), left = z.includes(i) ? 0 : R.int(1, 2); if (left >= a) return null; return { a, left }; }, (x) => `${x.a}-${x.left}`, 'nul3'), start = R.int(4, 6), strip = Array.from({ length: start }, (_, i) => start - i);
    const g = ['nul', 'één', 'twee', 'drie', 'vier', 'vijf'];
    return {
      html: N.rows(L.map((x, i) => ({ sign: sg[i], lead: (w, h) => A.many(dp(Q[i][0]), x.a, { per: 5, s: 50, gx: 4, cross: x.a - x.left }), opts: N.seat(N.nOpt(x.left, true), (x.left === 0 ? R.shuffle([1, 2, 3]).slice(0, 2) : R.shuffle([0, R.shuffle([1, 2, 3].filter((q) => q !== x.left))[0]])).map((q) => N.nOpt(q, false)), at[i]) })), { avail: 540, leadW: 300 })
        + `<div style="display:flex;gap:12px;align-items:center;width:${W}px;height:116px;border:2.5px solid ${T.tealSoft};border-radius:16px;box-sizing:border-box;padding:6px 10px">${N.svgSign(sg[4], 50)}<div data-nlg-seq="${strip.join(',')}" style="display:flex;gap:7px;line-height:0;flex:1 1 auto;justify-content:center">${strip.map((x) => A.card(x, 56)).join('')}${N.wbox(0, 60, 60)}</div>${N.pic('toys/rocket', 92)}</div>`,
      say: N.zeg(sg, L.map((x, i) => `${Q[i][2].replace('@', `${g[x.a]} ${pl(Q[i][0], x.a)}`)}. ${Q[i][1].replace('#', g[x.a - x.left])} Hoeveel zijn er nog?`).concat(['We tellen af. Schrijf het laatste getal. Daar gaat de raket!'])),
      key: N.zeg(sg, L.map((x) => (x.left ? `${x.left}` : '0, er is er niet één meer')).concat(['0'])), meta: { rij: L.map((x, i) => `${Q[i][0]}${x.a}-${x.a - x.left}`), raket: String(start) },
    };
  },
};

/* ------------------------------------------------------------------ K-130 eerlijk verdeeld (6.3) */
const eerlijk = {
  mode: 'eerlijk', title: 'Is dat eerlijk verdeeld?',
  need: 'Bordjes en blokjes of kastanjes om uit te delen.',
  how: {
    1: 'Deel in de kring blokjes uit aan twee knuffels, soms eerlijk en soms niet. De kinderen roepen stop als het niet eerlijk is. Op het blad: hebben de twee kinderen evenveel, dan de duim omhoog; heeft er één meer, dan de duim omlaag.',
    2: 'Leg drie bordjes neer met blokjes erop. Op één bord ligt te veel. Laat de kinderen het eerlijk maken. Op het blad omcirkelt het kind in elke rij het bord waar te veel op ligt.',
    3: 'Leg het aantal koekjes uit de eerste kolom na met blokjes en verdeel ze echt: om de beurt één. Daarna zoekt het kind op het blad de borden waarop eerlijk is verdeeld. Bij het tekenvak blijft er één over: daar zijn veel goede oplossingen.',
  },
  talk: { 1: 'Hoe kun je het eerlijk maken? Is eerlijk altijd: ieder evenveel?', 2: 'Hoe maak je het eerlijk? Waar leg je het koekje dat te veel is? Kan het wel?', 3: 'Er is er één over. Wat zou jij doen? Kun je het delen met een auto? En met een koekje?' },
  fn(lv, R, ctx) {
    const D = N.walk(['koekje', 'aardbei', 'appel', 'banaan', 'tomaat', 'peer', 'wortel', 'sinaasappel', 'pannenkoek'], 4, ctx, 'eerlijk' + lv), v0 = R.int(0, 40), who = N.walk(NAMES, 8, ctx, 'eerlijk' + lv);
    if (lv === 1) {
      const n = 4, sg = N.signsOf(n, ctx, 'eerl1'), ok = N.yesNo(n, ctx, 'eerl1'), L = N.many(n, (i) => { const a = R.int(1, 5), b = ok[i] ? a : R.int(1, 5); return (a === b) === ok[i] && Math.abs(a - b) < 3 ? [a, b] : null; }, (x) => x.join(), 'eerl1');
      return {
        html: N.rows(L.map((x, i) => ({ sign: sg[i], lead: (w, h) => N.flex(x.map((q, j) => N.colm([N.kid(v0 + 2 * i + j, Math.min(66, h - 84)), A.plate(dp(D[i]), q, 168, { h: 78, s: 37 })], 0)), 8), opts: N.thumbs(ok[i]) })), { avail: 690, leadW: 370 }),
        say: N.zeg(sg, L.map((x, i) => `${who[2 * i]} en ${who[2 * i + 1]} delen ${pl(D[i], 2)}. Is dat eerlijk verdeeld?`)), key: N.zeg(sg, L.map((x, i) => `${x[0]} en ${x[1]}: ${ok[i] ? 'eerlijk, duim omhoog' : 'niet eerlijk, duim omlaag'}`)), meta: { rij: L.map((x, i) => D[i] + x.join('/')) },
      };
    }
    if (lv === 2) {
      const n = 4, sg = N.signsOf(n, ctx, 'eerl2'), at = N.spots(n, 3, ctx, 'eerl2'), L = N.many(n, () => { const a = R.int(1, 4), b = a + R.int(1, 2); return b < 7 ? { a, b } : null; }, (x) => `${x.a}${x.b}`, 'eerl2');
      return {
        html: N.rows(L.map((x, i) => ({ sign: sg[i], opts: N.seat({ w: String(x.b), right: true, q: x.b }, [{ w: String(x.a), right: false, q: x.a }, { w: String(x.a), right: false, q: x.a }], at[i]).map((o, j) => ({ ...o, html: (w, h) => N.colm([N.kid(v0 + 3 * i + j, 52), A.plate(dp(D[i]), o.q, Math.min(w, 176), { h: h - 60, s: 34 })], 0) })) })), { avail: 690 }),
        say: ['Drie kinderen delen. Op één bord ligt te veel. Omcirkel dat bord.'].concat(N.zeg(sg, D.map((d) => `de ${pl(d, 2)}.`))), key: N.zeg(sg, L.map((x, i) => `het ${['linker', 'middelste', 'rechter'][at[i]]} bord (${x.b}; op de andere borden liggen er ${x.a})`)), meta: { rij: L.map((x, i) => D[i] + x.a + x.b) },
      };
    }
    const n = 3, sg = N.signsOf(4, ctx, 'eerl3'), at = N.spots(n, 3, ctx, 'eerl3');
    const SPL = [[4, [2, 2], [[3, 1], [1, 3]]], [6, [3, 3], [[4, 2], [5, 1]]], [6, [2, 2, 2], [[3, 2, 1], [1, 4, 1]]], [8, [4, 4], [[5, 3], [6, 2]]], [9, [3, 3, 3], [[4, 3, 2], [2, 5, 2]]], [10, [5, 5], [[6, 4], [4, 6]]]], S = N.walk(SPL, n, ctx, 'eerl3'), rest = [3, 5, 7][R.int(0, 2)], d4 = N.walk(['koekje', 'appel', 'pannenkoek', 'peer', 'banaan'], 1, ctx, 'eerl3r')[0];
    return {
      html: N.rows(S.map(([t, good, bad], i) => ({ sign: sg[i], lead: (w, h) => A.many(dp(D[i]), t, { per: t > 6 ? 4 : 3, s: 30, gx: 3 }), opts: N.seat({ w: good.join(' en '), right: true, l: good }, R.shuffle(bad).map((b) => ({ w: b.join(' en '), right: false, l: b })), at[i]).map((o) => ({ ...o, html: (w, h) => (o.l.length === 3 ? N.colm([N.flex(o.l.slice(0, 2).map((q) => A.plate(dp(D[i]), q, w / 2 - 3, { h: h / 2 - 3, s: 18 })), 4), A.plate(dp(D[i]), o.l[2], w / 2 - 3, { h: h / 2 - 3, s: 18 })], 3) : N.colm(o.l.map((q) => A.plate(dp(D[i]), q, Math.min(w, 128), { h: h / 2 - 3, s: q > 4 ? 22 : 24 })), 4)) })) })), { avail: 480, leadW: 142 })
        + `<div style="display:flex;gap:10px;width:${W}px;align-items:center">${N.svgSign(sg[3], 50)}${N.box(N.colm([N.flex([N.kid(v0, 66), N.kid(v0 + 3, 66)], 12), A.many(dp(d4), rest, { per: 7, s: 34 })], 8), 290, 176, `border:2.5px solid ${T.tealSoft};border-radius:14px;background:#FFFFFF`)}${N.open(176, 306)}</div>`,
      say: N.zeg(sg, S.map(([t, good], i) => `Er zijn ${t} ${pl(D[i], 2)} voor ${good.length === 2 ? 'twee' : 'drie'} kinderen. Waar is het eerlijk verdeeld?`).concat([`${who[6]} en ${who[7]} willen ${rest} ${pl(d4, 2)} eerlijk delen. Teken wat ieder krijgt. Wat doe je met de laatste?`])),
      key: N.zeg(sg, S.map(([, good], i) => `het ${['linker', 'middelste', 'rechter'][at[i]]} vak: ieder ${good[0]}`).concat([`ieder ${(rest - 1) / 2} en er blijft er één over; doormidden delen, bewaren of aan een ander geven is allemaal goed`])), meta: { rij: S.map(([t, good], i) => D[i] + t + '/' + good.length), rest: d4 + rest },
    };
  },
};

/* ------------------------------------------------------------------ K-131 groeit het mee? (7.1, 7.3) */
const DIEREN = [['forest creatures/bear', 'beer', 'de beren'], ['pets/rabbit', 'konijn', 'de konijnen'], ['animals/cat', 'kat', 'de katten'], ['pets/dog', 'hond', 'de honden'], ['pets/mouse', 'muis', 'de muizen'], ['zoo animals/elephant', 'olifant', 'de olifanten'], ['zoo animals/monkey', 'aap', 'de apen']];
const SPUL = [['furniture/bed', 'bed', 'bed'], ['kitchen tools/bowl', 'kom', 'kom'], ['winter/sweater', 'trui', 'trui'], ['clothing/cap', 'pet', 'pet'], ['classroom/chair', 'stoel', 'stoel'], ['kitchen tools/mug', 'beker', 'beker'], ['classroom/backpack', 'rugzak', 'rugzak'], ['clothing/boots', 'laarzen', 'laarzen'], ['winter/hat', 'muts', 'muts'], ['bakery/cupcake', 'cakeje', 'cakeje']];
const HET = ['bed', 'cakeje'], art = (w) => (w === 'laarzen' ? 'Welke laarzen' : HET.includes(w) ? `Welk ${w}` : `Welke ${w}`);
const MAAT = ['kleine', 'middelste', 'grote'], SC = [0.46, 0.7, 1];
const pizza = (n, px, o = {}) => { const c = px / 2, r = c - 3; let b = circ(c, c, r, { f: '#F2C76B', c: '#A9743F', w: 4 }) + circ(c, c, r * 0.82, { f: '#F7DD8E', c: '#D98C3A', w: 1.4 }); for (const [a, q] of [[0.4, 0.5], [1.2, 0.6], [2.0, 0.45], [2.8, 0.62], [3.6, 0.5], [4.4, 0.62], [5.2, 0.48], [6.0, 0.62]]) b += circ(c + Math.cos(a) * r * q, c + Math.sin(a) * r * q, r * 0.1, { f: '#D9483B', c: '#A8342A', w: 1.2 }); for (let i = 0; i < n; i++) { const a = (i / n) * 2 * Math.PI - Math.PI / 2; b += line(c, c, c + Math.cos(a) * r, c + Math.sin(a) * r, { c: '#FFFFFF', w: 6 }) + line(c, c, c + Math.cos(a) * r, c + Math.sin(a) * r, { c: '#6B4A24', w: 2 }); } return svg(px, px, b, `data-nlg-parts="${n}"`); };
const GROEI = [['Als jij groeit, worden je schoenen te klein.', true], ['Als jij groeit, worden je schoenen te groot.', false], ['Als er meer kinderen komen eten, heb je meer borden nodig.', true], ['Als er meer kinderen komen eten, heb je minder borden nodig.', false], ['Een grote deur past in een heel klein poppenhuis.', false], ['Een groot dier heeft meer plek nodig om te slapen dan een klein dier.', true], ['De jas van papa is voor een baby veel te groot.', true], ['Als je meer pannenkoeken bakt, heb je minder melk nodig.', false], ['Als je een grotere toren bouwt, heb je meer blokken nodig.', true], ['Een groot konijn heeft een kleiner hok nodig dan een klein konijn.', false]];
const groeit = {
  mode: 'groeit', title: 'Groot, groter: groeit alles mee?',
  need: 'Schoenen, jassen en mutsen van een pop, een kind en een volwassene.',
  how: {
    1: 'Leg een poppenmuts, een kindermuts en een muts van een volwassene neer en pas ze. Wat past bij wie? Waarom? Kijk op het blad eerst samen naar de dieren bovenaan. Daarna zoekt het kind bij elk dier wat past: klein bij klein, groot bij groot.',
    2: 'Leg een poppenmuts, een kindermuts en een muts van een volwassene neer en pas ze. Kijk op het blad naar de drie dieren bovenaan: klein, middelste, groot. Alles groeit mee. Het kind kijkt in elke rij welk dier vooraan staat en kiest wat daarbij past.',
    3: 'Nu andersom: vooraan staat een ding, het kind zoekt van welk dier het is. Bij de pizza’s gaat het om de stukken: hoe meer kinderen, hoe kleiner het stuk. Bij de laatste twee rijen lees je voor wat Beer zegt en kiest het kind een duim.',
  },
  talk: { 1: 'Welke kleren zijn jou te klein geworden? Wat groeide er nog meer mee?', 2: 'Wat gebeurt er als de grote het kleine bed krijgt? En de kleine het grote bed?', 3: 'Met hoeveel kinderen wil jij de pizza delen? Waarom?' },
  fn(lv, R, ctx) {
    const [dp0, dn] = N.nthOf(DIEREN, ctx), k = lv === 1 ? [0, 2] : [0, 1, 2], H = 120;
    const lijn = N.look(k.map((s) => A.svg(H * SC[s] + 4, H - 8, A.im(dp0, 2, (H - 10) * (1 - SC[s]), (H - 10) * SC[s]))).join(''), H + 6);
    const S = N.walk(SPUL, 4, ctx, 'groeit' + lv), stand = (p, s, w, h, d) => { const q = Math.min(w, h) * SC[s]; return A.svg(Math.max(q, 40), h, A.im(p, (Math.max(q, 40) - q) / 2, h - q, q), `data-nlg-size="${s}"`); };
    if (lv < 3) {
      const n = 4, sg = N.signsOf(n, ctx, 'groeit' + lv), at = N.spots(n, k.length, ctx, 'groeit' + lv), z = lv === 1 ? N.yesNo(4, ctx, 'groei1').map((x) => (x ? 0 : 2)) : R.shuffle([0, 1, 2, R.int(0, 2)]);
      return {
        html: lijn + N.rows(S.map(([p, w0], i) => ({ sign: sg[i], lead: (w, h) => stand(dp0, z[i], w, h), opts: N.seat(z[i], R.shuffle(k.filter((q) => q !== z[i])), at[i]).map((q) => ({ w: `${MAAT[q]} ${w0}`, right: q === z[i], html: (w, h) => stand(p, q, Math.min(w, 118), h) })) })), { avail: 560, leadW: 122 }),
        say: N.zeg(sg, S.map(([, w0], i) => `Hier staat ${dn === 'konijn' ? 'het' : 'de'} ${MAAT[z[i]]} ${dn}. ${art(w0)} ${w0 === 'laarzen' ? 'passen' : 'past'} daarbij?`)), key: N.zeg(sg, S.map(([, w0], i) => `${w0 === 'laarzen' ? 'de' : HET.includes(w0) ? 'het' : 'de'} ${MAAT[z[i]]} ${w0}`)), meta: { dier: dn, rij: S.map(([, w0], i) => w0 + z[i]) },
      };
    }
    const sg = N.signsOf(5, ctx, 'groeit3'), at = N.spots(3, 3, ctx, 'groeit3'), z = R.shuffle([0, 1, 2]).slice(0, 2), most = R.next() < 0.5, PZ = [2, 4, 8], pr = most ? 2 : 8, ok = N.yesNo(2, ctx, 'groeit3'), Z = ok.map((o, i) => N.walk(GROEI.filter((g) => g[1] === o), 2, ctx, 'groei3z' + o)[i]);
    return {
      html: lijn + N.rows(z.map((q, i) => ({ sign: sg[i], lead: (w, h) => stand(S[i][0], q, w, h), opts: N.seat(q, R.shuffle(k.filter((x) => x !== q)), at[i]).map((x) => ({ w: `${MAAT[x]} ${dn}`, right: x === q, html: (w, h) => stand(dp0, x, Math.min(w, 110), h) })) })).concat([{ sign: sg[2], lead: (w, h) => N.colm([A.num(1, 40), N.kid(R.int(0, 30), h - 50)], 0), opts: N.seat(pr, R.shuffle(PZ.filter((x) => x !== pr)), at[2]).map((x) => ({ w: `pizza in ${x} stukken`, right: x === pr, html: (w, h) => pizza(x, Math.min(w, h, 112)) })) }]), { avail: 348, leadW: 116 })
        + N.rows(Z.map((g, i) => ({ sign: sg[3 + i], lead: (w, h) => N.beer(Math.min(h, 80)), opts: N.thumbs(g[1]) })), { avail: 194, leadW: 200, first: 3 }),
      say: N.zeg(sg, z.map((q, i) => `Van wie ${S[i][1] === 'laarzen' ? 'zijn deze laarzen' : `is ${HET.includes(S[i][1]) ? 'dit' : 'deze'} ${S[i][1]}`}?`).concat([`Elke pizza is eerlijk verdeeld. Je krijgt één stuk. Bij welke pizza krijg je het ${most ? 'grootste' : 'kleinste'} stuk?`]).concat(Z.map((g) => `Beer zegt: ‘${g[0]}’ Klopt dat?`))),
      key: N.zeg(sg, z.map((q) => `van ${dn === 'konijn' ? 'het' : 'de'} ${MAAT[q]} ${dn}`).concat([`de pizza in ${pr} stukken`]).concat(Z.map((g) => (g[1] ? 'dat klopt, duim omhoog' : 'dat klopt niet, duim omlaag')))), meta: { dier: dn, rij: z.map((q, i) => S[i][1] + q), pizza: String(pr), zin: Z.map((g) => g[0]) },
    };
  },
};

/* ------------------------------------------------------------------ K-132 het recept (7.2) */
const cake = (px) => svg(px, px * 0.72, A.path(`M${px * 0.06} ${px * 0.34} Q${px * 0.06} ${px * 0.1} ${px * 0.24} ${px * 0.12} H${px * 0.76} Q${px * 0.95} ${px * 0.1} ${px * 0.94} ${px * 0.34} L${px * 0.88} ${px * 0.66} H${px * 0.12} Z`, '#E9B872', '#9A6630', 2.6) + A.path(`M${px * 0.06} ${px * 0.34} Q${px * 0.5} ${px * 0.44} ${px * 0.94} ${px * 0.34} M${px * 0.36} ${px * 0.2} Q${px * 0.5} ${px * 0.28} ${px * 0.64} ${px * 0.2}`, 'none', '#9A6630', 2.4), 'data-nlg-cake="1"');
const ei = (x, y, s) => A.ell(x + s / 2, y + s * 0.54, s * 0.32, s * 0.42, '#F3D2AE', '#A9743F', 2);
const kop = (x, y, s) => A.im('kitchen tools/mug', x, y, s);
const ING = { ei: ['ei', 'eieren', ei], kopje: ['kopje meel', 'kopjes meel', (x, y, s) => A.path(`M${x + s * 0.12} ${y + s * 0.3} H${x + s * 0.72} L${x + s * 0.64} ${y + s * 0.9} H${x + s * 0.2} Z`, '#CFE0EC', '#4F6F87', 2) + A.path(`M${x + s * 0.14} ${y + s * 0.3} Q${x + s * 0.42} ${y} ${x + s * 0.7} ${y + s * 0.3} Z`, '#FFFFFF', '#4F6F87', 2) + A.path(`M${x + s * 0.71} ${y + s * 0.42} q${s * 0.2} 0 ${s * 0.16} ${s * 0.18} q${-s * 0.04} ${s * 0.14} ${-s * 0.19} ${s * 0.12}`, 'none', '#4F6F87', 2.4)] };
for (const d of Object.keys(DING)) ING[d] = [DING[d][1], DING[d][2], (x, y, s) => A.im(DING[d][0], x, y, s)];
const ings = (k, n, o = {}) => { const per = o.per || 3, s = o.s || 40, r = Math.ceil(n / per), w = o.w || Math.min(n, per) * (s + 2) + 2; return svg(w, r * (s + 2) + 2, Array.from({ length: n }, (_, i) => { const q = Math.floor(i / per), m = Math.min(per, n - q * per); return ING[k][2]((w - m * (s + 2)) / 2 + (i % per) * (s + 2), 1 + q * (s + 2), s); }).join(''), `data-nlg-n="${n}" data-nlg-ing="${k}"`); };
const pan2 = (p) => (px) => A.svg(px, px, A.im(p, 0, 0, px), 'data-nlg-dish="1"');
/** gerecht: naam, meervoud, tekening, wat erin gaat */
const GERECHT = [['cake', 'cakes', cake, ['ei', 'kopje', 'banaan'], 'Bak je echt? Proef geen beslag: er zitten rauwe eieren en rauwe bloem in. De oven is voor de leerkracht.'], ['pan soep', 'pannen soep', pan2('kitchen tools/pot'), ['wortel', 'tomaat', 'paddenstoel'], 'Kook je echt? Het fornuis en het scherpe mes zijn voor de leerkracht.'], ['pizza', 'pizza’s', (px) => pizza(0, px * 0.86), ['tomaat', 'paddenstoel', 'kopje'], 'Bak je echt? De oven is voor de leerkracht.'], ['kom fruitsalade', 'kommen fruitsalade', pan2('kitchen tools/bowl'), ['banaan', 'appel', 'aardbei'], 'Maak je echt fruitsalade? Was de handen en het fruit en vraag eerst naar allergieën.'], ['taart', 'taarten', (px) => svg(px, px * 0.76, A.ell(px / 2, px * 0.62, px * 0.46, px * 0.11, '#FFFFFF', '#6E8FA6', 2.4) + A.path(`M${px * 0.14} ${px * 0.28} V${px * 0.58} A${px * 0.36} ${px * 0.09} 0 0 0 ${px * 0.86} ${px * 0.58} V${px * 0.28} Z`, '#F6D9A8', '#9A6630', 2.4) + A.ell(px / 2, px * 0.28, px * 0.36, px * 0.1, '#FBE8EE', '#9A6630', 2.4)), ['ei', 'peer', 'aardbei'], 'Bak je echt? Proef geen beslag: er zitten rauwe eieren en rauwe bloem in. De oven is voor de leerkracht.']];
const tw = ['nul', 'één', 'twee', 'drie', 'vier'];
const recept = {
  mode: 'recept', title: 'Het recept: voor één en voor twee',
  need: 'Een kom of een pan uit de keukenhoek, bakjes en blokjes in plaats van de echte ingrediënten.',
  how: {
    1: 'Speel het recept na in de keukenhoek: voor één cake gaat er één bakje blokjes in de kom, voor twee cakes twee bakjes. Op het blad kijkt het kind wat er in één gaat. Daarna zoekt het: wat heb je nodig voor twee?',
    2: 'Lees samen het recept bovenaan. Leg het na met blokjes, eerst voor één en dan nog een keer hetzelfde ernaast. Het kind telt hoeveel het er samen zijn.',
    3: 'Lees samen het recept bovenaan. Laat het kind eerst met blokjes leggen wat er voor twee en voor drie nodig is. Dan omcirkelt het op het blad hoeveel het er zijn. Bij de laatste rij gaat het andersom: hoeveel kun je maken met wat er ligt?',
  },
  talk: { 1: 'Wat gebeurt er als je er twee maakt en te weinig in de kom doet?', 2: 'En voor drie? Hoeveel zijn het er dan?', 3: 'Hoe heb je dat uitgerekend? Hoe weet je zeker dat het klopt?' },
  fn(lv, R, ctx) {
    if (lv === 1) {
      const n = 3, sg = N.signsOf(n, ctx, 'rec1'), G0 = N.walk(GERECHT, n, ctx, 'rec1', 1), at = N.spots(n, 3, ctx, 'rec1'), v = R.shuffle([1, 2, R.int(2, 3)]);
      const Q = G0.map((x, i) => ({ g: x, k: x[3][(N.no(ctx) + i) % 3], v: v[i] }));
      const wr = (q) => (q === 1 ? [1, 3] : q === 2 ? [2, 3] : [3, R.pick([5, 7])]);
      return {
        html: N.rows(Q.map((x, i) => ({ sign: sg[i], lead: (w, h) => N.colm([N.flex([x.g[2](84), ings(x.k, x.v, { per: 3, s: 38 })], 10), N.flex([x.g[2](70), x.g[2](70)], 8, `border-top:2px dashed ${T.teal};padding-top:12px;width:${w - 10}px`)], 12), opts: N.seat(2 * x.v, R.shuffle(wr(x.v)), at[i]).map((q) => ({ w: String(q), right: q === 2 * x.v, html: (w, h) => ings(x.k, q, { per: 2, s: 36 }) })) })), { avail: 680, leadW: 234 }),
        say: N.zeg(sg, Q.map((x) => `Voor één ${x.g[0]} heb je ${tw[x.v]} ${x.v === 1 ? ING[x.k][0] : ING[x.k][1]} nodig. Hoeveel voor twee ${x.g[1]}?`)), key: N.zeg(sg, Q.map((x) => `${2 * x.v} ${ING[x.k][1]} (${x.v} en ${x.v})`)), need: { 1: recept.need }, meta: { rij: Q.map((x) => x.g[0] + x.k + x.v) },
      };
    }
    const G = N.nthOf(GERECHT, ctx), n = 4, at = N.spots(n, 3, ctx, 'rec' + lv), sg = N.signsOf(n, ctx, 'rec' + lv), ks = lv === 2 ? R.shuffle(G[3].slice()).slice(0, 2) : G[3], val = R.shuffle([1, 2, 3]).slice(0, ks.length), am = Object.fromEntries(ks.map((k, i) => [k, val[i]]));
    const kaart = N.look(N.flex([A.num(1, 54), G[2](104), ...ks.map((k) => N.box(ings(k, am[k], { per: 3, s: 42 }), Math.max(74, am[k] * 46 + 14), 84, `border:2.4px solid ${T.teal};border-radius:12px;background:#FFFFFF`))], 14), 116);
    const Q = lv === 2 ? [[ks[0], 2], [ks[1], 2], [ks[am[ks[0]] < 3 ? 0 : 1], 3], null] : [[ks[0], 2], [ks[1], 2], [ks.find((k) => am[k] === 2), 3], null];
    // the last row: how many of the dish can be made
    const back = lv === 3 ? ks.find((k) => am[k] === 3) || ks[0] : null, times = R.int(1, 3), L = Q.filter(Boolean).map(([k, t]) => ({ k, t, z: am[k] * t }));
    const bad = R.next() < 0.5, who = N.walk(NAMES, 1, ctx, 'rec')[0], kk = ks.find((k) => am[k] > 1) || ks[0];
    const wrong = (x) => { const c = [...new Set([am[x.k], x.z + 1, x.z - 1, x.z + 2, am[x.k] + x.t].filter((q) => q > 0 && q !== x.z && q <= 9))]; const k = R.shuffle(c.filter((q) => q < x.z)), g = R.shuffle(c.filter((q) => q > x.z)), w = R.int(0, 2); return w === 0 && g.length > 1 ? g.slice(0, 2) : w === 2 && k.length > 1 ? k.slice(0, 2) : [k[0], g[0]].filter((q) => q !== undefined).concat(k.slice(1), g.slice(1)).slice(0, 2); };
    const list = L.map((x, i) => ({ sign: sg[i], lead: (w, h) => N.flex(Array.from({ length: x.t }, () => G[2](x.t === 3 ? 62 : 80)), 6), opts: N.seat(x.z, wrong(x), at[i]).map((q) => ({ w: String(q), right: q === x.z, html: (w, h) => (lv === 2 ? ings(x.k, q, { per: q > 6 ? 4 : 3, s: q > 6 ? 26 : 34 }) : N.flex([A.num(q, 66), ings(x.k, 1, { s: 38 })], 2)) })) }));
    if (lv === 3) list.push({ sign: sg[3], lead: (w, h) => ings(back, am[back] * times, { per: 5, s: 34 }), opts: N.seat(times, [1, 2, 3].filter((q) => q !== times), at[3]).map((q) => ({ w: String(q), right: q === times, html: (w, h) => N.flex(Array.from({ length: q }, () => N.box(G[2](q === 3 ? 34 : 48), q === 3 ? 34 : 48, 50)), 2) })) });
    else list.push({ sign: sg[3], lead: (w, h) => N.flex([G[2](60), G[2](60), ings(kk, bad ? am[kk] : 2 * am[kk], { per: 3, s: 24 })], 5), opts: N.thumbs(!bad) });
    const g = (k, q) => `${q} ${q === 1 ? ING[k][0] : ING[k][1]}`;
    return {
      html: kaart + N.rows(list, { avail: 560, leadW: 218 }),
      say: [`Dit is het recept voor één ${G[0]}: ${ks.map((k) => g(k, am[k])).join(', ')}.`].concat(N.zeg(sg, L.map((x) => `Je maakt ${tw[x.t]} ${G[1]}. Hoeveel ${ING[x.k][1]} heb je nodig?`).concat([lv === 3 ? `Hier liggen ${g(back, am[back] * times)}. Hoeveel ${G[1]} kun je maken?` : `${who} maakt twee ${G[1]} en pakt ${g(kk, bad ? am[kk] : 2 * am[kk])}. Klopt dat?`]))),
      key: N.zeg(sg, L.map((x) => `${g(x.k, x.z)} (${Array(x.t).fill(am[x.k]).join(' en ')})`).concat([lv === 3 ? `${times} ${times === 1 ? G[0] : G[1]}` : bad ? `dat klopt niet, duim omlaag: voor twee ${G[1]} zijn het er ${2 * am[kk]}` : 'dat klopt, duim omhoog'])),
      need: { 2: recept.need, 3: recept.need }, how: { [lv]: `${recept.how[lv]} ${G[4]}` }, meta: { gerecht: G[0], am: ks.map((k) => k + am[k]), rij: L.map((x) => x.k + x.t), laatst: lv === 3 ? back + times : kk + bad },
    };
  },
};

module.exports = { PAGES: { 'K-126': dichtbij, 'K-127': beertelt, 'K-128': kloptdat, 'K-129': nul, 'K-130': eerlijk, 'K-131': groeit, 'K-132': recept }, pizza, cake, SPUL, DIEREN };
