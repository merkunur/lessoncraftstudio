/** _da-math-k1-k-b.js: pages of 0. klasse, part b (batch da-math-k1): K-955, K-087, K-821, K-180, K-956, K-135, K-885. Kit: _da-math-k1-kit.js. */
'use strict';
const K = require('./_da-math-k1-kit.js');
const { walk, grid2, T, W, NB, A, SK, SP, D, D4, rows, num, nOpt, pic, pOpt, dOpt, spots, yesNo, numOpts, near, deal, ri, pick, mix, seat, many, until, THING, n1, w1, ord, NUMS, DA, KIDS, box, draw, flex, colm, svg, tx, up, note, say, page, tag, text, look } = K;
const INK = T.ink, CO = T.coral;
const PAGES = {};
const place3 = ['første', 'midterste', 'sidste'];

/* ------------------------------------------------------------------ K-955: things that carry a number */
const fontN = (x, y, s, fs, c = INK) => tx(x, y, s, fs, { f: "'Baloo 2'", b: 700, c });
const thingN = (id, n, px) => {
  const S = (inner) => svg(100, 100, inner, { px, attr: ` data-dm-thing="${id}" data-dm-value="${n}"` });
  const st = `stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"`, fs = String(n).length > 2 ? 22 : 27;
  if (id === 'hus') return S(`<path d="M8 46 L50 10 L92 46 Z" fill="#6B4A3A" ${st}/><rect x="16" y="46" width="68" height="48" fill="#C9503E" ${st}/><rect x="56" y="58" width="19" height="36" fill="#FFFFFF" ${st}/><rect x="21" y="54" width="31" height="26" rx="3" fill="#2F67A8" ${st}/>${fontN(36.5, 74, n, 20, '#FFFFFF')}`);
  if (id === 'bus') return S(`<rect x="10" y="12" width="80" height="72" rx="9" fill="#F2C230" ${st}/><rect x="18" y="38" width="64" height="26" rx="3" fill="#D6ECF7" ${st}/><rect x="22" y="16" width="56" height="19" rx="3" fill="#22262B"/>${tx(50, 32, n, 18, { c: '#FFC83D' })}<circle cx="22" cy="74" r="5" fill="#FFF3B0" ${st}/><circle cx="78" cy="74" r="5" fill="#FFF3B0" ${st}/><rect x="18" y="84" width="13" height="10" rx="3" fill="${INK}"/><rect x="69" y="84" width="13" height="10" rx="3" fill="${INK}"/>`);
  if (id === 'pris') return S(`<path d="M24 22 H95 V78 H24 L5 50 Z" fill="#FFF3C4" stroke="#B4752A" stroke-width="2.6" stroke-linejoin="round"/><circle cx="21" cy="50" r="4.4" fill="#FFFFFF" stroke="#B4752A" stroke-width="2"/>${tx(60, 60, `${n}${NB}kr.`, 25)}`);
  if (id === 'kalender') return S(`<rect x="14" y="14" width="72" height="78" rx="6" fill="#FFFFFF" ${st}/><path d="M14 20 q0 -6 6 -6 H80 q6 0 6 6 V36 H14 Z" fill="#D9483B" ${st}/><path d="M32 8 V22 M68 8 V22" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>${fontN(50, 78, n, 42)}`);
  if (id === 'troeje') return S(`<path d="M32 12 L10 24 L18 46 L27 42 V90 H73 V42 L82 46 L90 24 L68 12 Q50 26 32 12 Z" fill="#F4C542" ${st}/>${fontN(50, 74, n, 34)}`);
  if (id === 'elevator') return S(`<rect x="16" y="8" width="68" height="84" rx="8" fill="#D5DADF" ${st}/><circle cx="50" cy="60" r="21" fill="#FFF8DC" stroke="#E08A3C" stroke-width="5"/>${fontN(50, 70, n, 28)}<path d="M50 14 L60 28 H40 Z" fill="#E08A3C" stroke="${INK}" stroke-width="1.6"/>`);
  if (id === 'kage') return S(`<rect x="12" y="58" width="76" height="32" rx="6" fill="#F7D3DE" ${st}/><path d="M12 66 q9 10 19 0 q9 10 19 0 q9 10 19 0 q9 10 19 0 V62 q0 -6 -6 -6 H18 q-6 0 -6 6 Z" fill="#FFFFFF" ${st}/>${tx(50, 54, n, 46, { f: "'Baloo 2'", b: 800, c: '#2F67A8' })}<path d="M50 4 q6 8 0 13 q-6 -5 0 -13 Z" fill="#F2A03D" stroke="${INK}" stroke-width="1.4"/>`);
  if (id === 'sko') return S(`<image href="${K.src('sachunterricht/gympasko')}" x="3" y="0" width="50" height="50"/><image href="${K.src('sachunterricht/gympasko')}" x="46" y="0" width="50" height="50"/><rect x="8" y="50" width="84" height="44" rx="3" fill="#E9A15B" ${st}/><rect x="4" y="42" width="92" height="13" rx="3" fill="#D98A3F" ${st}/><rect x="28" y="60" width="44" height="28" rx="3" fill="#FFFFFF" ${st}/>${fontN(50, 83, n, 25)}`);
  if (id === 'telefon') return S(`<rect x="24" y="4" width="52" height="92" rx="9" fill="#2A2F36" ${st}/><rect x="29" y="13" width="42" height="72" rx="3" fill="#EAF5FA"/>${tx(50, 42, n, 22)}<circle cx="50" cy="66" r="11" fill="#3FA45B"/><path d="M45 61 q-2 6 3 9 q6 4 8 0 l-3 -3 l-3 1 q-2 -1 -2 -4 l2 -2 Z" fill="#FFFFFF"/>`);
  throw new Error('da-math-k1: thing ' + id);
};
const WHERE = {
  hus: ['på huset', 'Hvilket tal er der på huset?', 'hvor nogen bor', () => ri(2, 9)], bus: ['på bussen', 'Hvilket tal er der på bussen?', 'hvilken bus der kommer', () => ri(2, 9)], pris: ['på prisskiltet', 'Hvilket tal er der på prisskiltet?', 'hvad noget koster', () => ri(2, 9)],
  kalender: ['på kalenderen', 'Hvilket tal er der på kalenderen?', 'hvilken dato det er', () => ri(2, 9)], troeje: ['på spillertrøjen', 'Hvilket tal er der på trøjen?', 'hvilken spiller det er', () => ri(2, 9)], elevator: ['på knappen i elevatoren', 'Hvilket tal er der på knappen i elevatoren?', 'hvilken etage man kører til', () => ri(2, 6)],
  kage: ['på fødselsdagskagen', 'Hvilket tal er der på kagen?', 'hvor gammel nogen bliver', () => ri(4, 9)], sko: ['på skoæsken', 'Hvilket tal er der på skoæsken?', 'hvor store skoene er', () => ri(27, 34)],
};
PAGES['K-955'] = {
  mode: 'tal-omkring-os', title: 'Hvor er der tal omkring os?',
  how: {
    1: 'Se på billedet sammen, og sig, hvad det er. Barnet finder tallet på billedet, siger det højt og sætter ring om det samme tal i rækken.',
    2: 'Et tal kan fortælle noget. Læs spørgsmålet højt. Barnet finder det billede, hvor tallet fortæller netop det, og sætter ring om det.',
    3: 'Barnet finder alarmnummeret og den rigtige bus og skriver de datoer, der mangler. Til sidst tegner barnet steder på skolen, hvor der er tal. Øv alarmnummeret ved at sige det, ikke ved at ringe.',
  },
  need: { 1: 'En blyant. Gå bagefter på jagt efter tal på skolen.', 2: 'En blyant. Læg gerne rigtige ting med tal på bordet.', 3: 'En blyant og farveblyanter.' },
  talk: { 1: 'Hvad ville der ske, hvis husene ikke havde numre?', 2: 'Fortæller tallet på en fodboldtrøje, hvor mange spillere der er?', 3: 'Hvornår ringer man 112? Hvem kan hjælpe dig med at ringe?' },
  fn(lv) {
    const ids = Object.keys(WHERE).filter((k) => lv === 2 || k !== 'sko');
    if (lv === 1) {
      const L = deal(ids, 5, 'paikka'), N = many(5, (i) => WHERE[L[i]][3]()), at = spots(5, 3);
      return { html: [rows(L.map((k, i) => ({ say: WHERE[k][1], key: String(N[i]), fact: { t: 'thing' }, lead: (w, h) => thingN(k, N[i], Math.min(h, 122)), opts: numOpts(N[i], 3, at[i], 1, 9) })), { avail: 704, leadW: 190 })] };
    }
    if (lv === 2) {
      const L = deal(ids, 4, 'paikka'), at = spots(4, 3);
      return { html: [rows(L.map((k, i) => { const o = mix(ids.filter((x) => x !== k && !(/hus|elevator/.test(k) && /hus|elevator/.test(x)) && !(/kalender|kage/.test(k) && /kalender|kage/.test(x)))).slice(0, 2); return { say: `På hvilket billede fortæller tallet, ${WHERE[k][2]}?`, key: `tallet ${WHERE[k][0]}`, fact: { t: 'tells', k }, opts: seat(k, o, at[i]).map((x) => dOpt(x, x === k, (w, h) => thingN(x, WHERE[x][3](), Math.min(w, h, 130)))) }; }), { avail: 704 })] };
    }
    const at = spots(2, 3), hat = seat('112', mix(['121', '211', '12', '111']).slice(0, 2), at[0]), c5 = page().v === 5, a = c5 ? [4, 7] : until(() => { const x = ri(1, 5), y = ri(1, 9); return x !== y ? [x, y] : null; }), b = `${a[0]}${a[1]}`, bus = seat(b, [`${a[1]}${a[0]}`, String(((x) => (c5 ? 4 : x))(pick(a)))], c5 ? 1 : at[1]), d0 = ri(1, 4) * 1, d = c5 ? 8 : d0 + ri(0, 2) * 7, open = c5 ? [4, 2] : mix([1, 2, 3, 4, 5]).slice(0, 2);
    const who = ri(0, 7), r = rows([
      { say: 'Der er sket en ulykke. Hvilket nummer skal man ringe til?', key: '112', fact: { t: 'sos' }, lead: () => pic('sachunterricht/ambulans-norden', 112), opts: hat.map((x) => dOpt(x, x === '112', (w, h) => thingN('telefon', x, Math.min(h, 122)))) },
      { say: `${KIDS[who]} venter på bus ${b}. Hvilken bus er det? (Sig cifrene ét for ét: ${NUMS[a[0]]}, ${NUMS[a[1]]}.)`, key: b, fact: { t: 'bus', b }, lead: () => K.kid(who, 96), opts: bus.map((x) => dOpt(x, x === b, (w, h) => thingN('bus', x, Math.min(w, h, 122)))) },
      { say: 'Hvilke datoer mangler i kalenderen? Skriv tallene.', key: open.slice().sort().map((i) => d + i).join(', '), fact: { t: 'week', d, open }, leadW: 0, tail: (w) => `<div data-dm-week="1" style="display:grid;grid-template-columns:repeat(7,79px);gap:4px">${['ma', 'ti', 'on', 'to', 'fr', 'lø', 'sø'].map((x) => `<div style="height:26px;border-radius:7px;background:${T.teal};color:#FFFFFF;font-weight:800;font-size:17px;line-height:26px;text-align:center">${x}</div>`).join('')}${[0, 1, 2, 3, 4, 5, 6].map((i) => (open.includes(i) ? box(String(d + i), { w: 79, h: 62 }) : `<div class="dm-o" style="height:62px">${num(d + i, 58, { k: 0.56 })}</div>`)).join('')}</div>` },
    ], { avail: 440, leadW: 118 });
    page().lab = 'Nederst'; say('Find tre tal på skolen. Tegn, hvor de er.'); note('barnets egne fund'); page().lab = '';
    return { html: [r, `<div style="display:flex;gap:10px;width:${W}px">${[0, 1, 2].map(() => draw(218, 240)).join('')}</div>`] };
  },
};

/* ------------------------------------------------------------------ K-087 */
const FOOD = { pannkaka: 'pandekagen', smorgas: 'brødet', ost: 'osten', choklad: 'chokoladen', kaka: 'småkagen', melon: 'melonen', pizza: 'pizzaen', servett: 'servietten' };
const HALVE = ['aeble', 'kiks', 'paere', 'jordbaer', 'gulerod', 'banan', 'tomat'];
PAGES['K-087'] = {
  mode: 'halv', title: 'En hel og en halv',
  how: {
    1: 'Barnet finder i hver række det billede, hvor de to stykker er lige store. Så er hvert stykke en halv.',
    2: 'Barnet sætter ring om de former, der er delt i to lige store dele, og farver den ene halvdel. De andre former skal ikke farves. Der er flere rigtige.',
    3: 'To børn deler, så de får lige mange. Barnet tegner en streg fra hver ting til en af tallerkenerne og skriver, hvor mange hvert barn får. Sig sammen: Hvert barn får halvdelen.',
  },
  need: 'Begynd med noget rigtigt: et stykke brød eller et æble og en børnekniv. Del det i to lige store stykker.',
  talk: { 1: 'Er det to halve, hvis det ene stykke er størst? Hvorfor ikke?', 2: 'Hvordan kan du folde et stykke papir, så du får to halve?', 3: 'Hvad gør du, hvis der er én til overs?' },
  fn(lv) {
    if (lv === 1) {
      const L = deal(Object.keys(FOOD), 4, 'ruoka'), at = spots(4, 3);
      return { html: [rows(L.map((id, i) => { const c = [pick(['v', 'h']), pick(['v', 'h'])], o = mix([0.52, -0.52, 0.44, -0.44]); const wrong = [[c[0], o[0]], [c[0] === 'v' ? 'h' : 'v', o[1]]]; return { say: `På hvilket billede er ${FOOD[id]} delt i to lige store stykker?`, key: `det ${place3[at[i]]} billede`, fact: { t: 'half' }, opts: seat([c[1], 0], wrong, at[i]).map(([q, off]) => dOpt(off === 0 ? 'to halve' : `ikke lige store ${q}${off}`, off === 0, (w, h) => SK.cutFood(id, q, off, Math.min(w, h, 138)))) }; }), { avail: 704 })] };
    }
    if (lv === 2) {
      const S = many(6, () => ['cirkel', 'kvadrat', 'rektangel', 'oval'][ri(0, 3)] + '|' + pick(['v', 'h']), (x) => x), nR = 3 + (page().v % 2), pos = mix([0, 1, 2, 3, 4, 5].filter((x) => x !== (page().v * 2) % 6 && x !== (page().v * 2 + (page().v % 2)) % 6)).slice(0, nR), w = 212;
      const cells = S.map((s, i) => { const [id, c] = s.split('|'), ok = pos.includes(i); return `<div class="dm-o" data-dm-opt="${ok ? 'to halve ' : 'ikke lige store '}${i}" data-dm-right="${ok ? 1 : 0}" style="height:330px;flex-direction:column">${SK.cutShape(id, c, ok ? 0 : pick([0.5, -0.5]), 178)}</div>`; });
      say('Hvilke former er delt i to lige store dele? Sæt ring om dem. Farv den ene halvdel.'); note(`Der er ${nR} rigtige: ` + pos.slice().sort().map((i) => `${i < 3 ? 'øverste række, den' : 'nederste række, den'} ${place3[i % 3]}`).join('; '));
      return { html: [`<div data-dm-item="q" data-dm-need="${nR}" data-dm-fact='{"t":"half"}' style="display:grid;grid-template-columns:repeat(3,${w}px);gap:19px;width:${W}px">${cells.join('')}</div>`] };
    }
    const FN = walk(HALVE.flatMap((x) => [2, 3, 4, 5].map((y) => [x, y])), 3, 'jako', (x) => [x[0], 'n' + x[1]]), F = FN.map((x) => x[0]), N = FN.map((x) => x[1]);
    return { html: [rows(F.map((k, i) => ({ say: `Der er ${n1(k, N[i] * 2)}. To børn deler, så de får lige mange. Hvor mange får hvert barn?`, key: String(N[i]), fact: { t: 'share' }, lead: () => A.many(THING[k][0], N[i] * 2, { per: N[i] * 2 > 6 ? 5 : N[i], s: 46, gx: 6 }).replace('<svg', `<svg data-dm-n="${N[i] * 2}"`), tail: () => flex([colm([A.plate(THING[k][0], 0, 128), A.plate(THING[k][0], 0, 128)], 10), box(String(N[i]), { w: 68, h: 70 })], 22) })), { avail: 704, leadW: 270 })] };
  },
};

/* ------------------------------------------------------------------ K-821 */
const WAY = { alla: 'Jeg talte alle', vidare: 'Jeg talte videre', bakat: 'Jeg talte baglæns', fingrar: 'Jeg brugte fingrene', rita: 'Jeg tegnede' };
const signWay = (k, px) => (k === 'fingrar' ? D4.hand(px) : SK.countSign(k, px));
/** story: [the thing, the sentences (# = a things, % = b as a number word), plus?, the question] */
const TALES = {
  1: [['bil', 'Der holder # på parkeringspladsen. Så kommer der % til.', 1, 'Hvor mange biler holder der nu?'], ['sommerfugl', 'Der er # i haven. Så kommer der % flyvende.', 1, 'Hvor mange sommerfugle er der nu?'], ['kogle', 'Alma finder #. Så finder hun % mere.', 1, 'Hvor mange kogler har hun nu?'], ['bold', 'Der ligger # i kurven. Storm lægger % mere i.', 1, 'Hvor mange bolde er der nu i kurven?'], ['fisk', 'Klassen har # i akvariet. Så får de % mere.', 1, 'Hvor mange fisk har de nu?'], ['kiks', 'Der ligger # på fadet. Noah lægger % mere på.', 1, 'Hvor mange småkager er der nu på fadet?'], ['aeble', 'Der ligger # i skålen. Freja lægger % mere i.', 1, 'Hvor mange æbler er der nu i skålen?'], ['bog', 'Der står # på hylden. Yusuf stiller % mere op.', 1, 'Hvor mange bøger står der nu på hylden?'], ['agern', 'Ella har # i lommen. Så finder hun % mere.', 1, 'Hvor mange agern har hun nu?'], ['blomst', 'Der står # i vasen. Emil sætter % mere i.', 1, 'Hvor mange blomster er der nu i vasen?']],
  3: [['aeble', 'Der ligger # i skålen. Børnene spiser % af dem.', 0, 'Hvor mange æbler er der tilbage?'], ['bil', 'Der holder # på parkeringspladsen. Så kører % af dem væk.', 0, 'Hvor mange biler holder der nu?'], ['kiks', 'Der ligger # på fadet. Børnene spiser % af dem.', 0, 'Hvor mange småkager er der tilbage?'], ['kogle', 'Storm har #. Han giver % af dem til en ven.', 0, 'Hvor mange kogler har han nu?'], ['sommerfugl', 'Der er # i haven. Så flyver % af dem væk.', 0, 'Hvor mange sommerfugle er der tilbage?'], ['bold', 'Der ligger # i kurven. Børnene tager % af dem med ud.', 0, 'Hvor mange bolde er der tilbage i kurven?'], ['jordbaer', 'Der ligger # i skålen. Yusuf spiser % af dem.', 0, 'Hvor mange jordbær er der tilbage?'], ['bog', 'Der ligger # i kassen. Alma tager % af dem op.', 0, 'Hvor mange bøger er der tilbage i kassen?']],
};
const tale = ([k, s, , q], a, b) => `${s.replace('#', w1(k, a)).replace('%', ord(k, b))} ${q}`;
const ways = (ks) => `<div data-dm-own="1" style="display:flex;gap:9px;width:${W}px">${ks.map((k) => `<div class="dm-o" style="flex:1 1 0;height:112px;flex-direction:column;gap:3px;border-color:${T.tealSoft}">${signWay(k, 74)}<span style="font-weight:700;font-size:16px;line-height:20px">${WAY[k]}</span></div>`).join('')}</div>`;
PAGES['K-821'] = {
  mode: 'vis-og-fortael', title: 'Vis og fortæl, hvordan du fandt ud af det',
  how: {
    1: 'Læs historien højt to gange. Barnet tæller på billederne og sætter ring om tallet. Spørg så: Hvordan fandt du ud af det? Barnet sætter ring om sin egen måde nederst. Alle måder er gode, og barnet skal ikke skrive noget regnestykke.',
    2: 'Læs historien højt. Barnet lægger knapper i felterne eller tegner cirkler og skriver tallet eller lige så mange streger. Til sidst viser og fortæller barnet, hvordan det fandt ud af det.',
    3: 'Læs historien højt. Barnet tegner, hvad der sker, og skriver tallet. Så fortæller barnet det til en ven: Først gjorde jeg sådan, så gjorde jeg sådan. Sammenlign to forskellige måder.',
  },
  need: { 1: 'En blyant. Knapper eller kogler, så I kan vise historien.', 2: 'En blyant og ti knapper.', 3: 'En blyant og måske nogle knapper.' },
  talk: { 1: 'Fortæl det sådan: Først talte jeg …, så …', 2: 'Gjorde din ven det på samme måde? Hvad var anderledes?', 3: 'Hvilken måde var hurtigst? Hvilken var du mest sikker på?' },
  fn(lv) {
    const L = deal(lv === 2 ? TALES[1] : TALES[lv], 2, 'tarina', false), at = spots(2, 3);
    const S = L.map((q, i) => { const plus = q[2]; return until(() => { const a = plus ? ri(2, lv === 1 ? 4 : 6) : ri(5, 9), b = ri(lv === 1 ? 1 : 2, lv === 1 ? 3 : 4), x = plus ? a + b : a - b; return x <= (lv === 1 ? 6 : 10) && x > 0 && a !== b && (!i || true) ? [a, b, x] : null; }); });
    if (S[0][2] === S[1][2]) { if (L[1][2]) { S[1][0] += S[1][0] + 1 === S[1][1] ? -1 : 1; } else S[1][0] += S[1][0] === 9 ? -1 : 1; S[1][2] = L[1][2] ? S[1][0] + S[1][1] : S[1][0] - S[1][1]; }
    const W4 = lv < 3 ? ['alla', 'vidare', 'fingrar', 'rita'] : ['bakat', 'alla', 'fingrar', 'rita'];
    const r = rows(L.map((q, i) => { const [a, b, x] = S[i], p = THING[q[0]][0]; return {
      say: tale(q, a, b), key: String(x), fact: { t: 'story', a, b, p: q[2] },
      ...(lv === 1 ? { lead: () => flex([A.many(p, a, { per: 2, s: 50, gx: 6 }), `<span style="width:3px;height:110px;background:${T.creamDeep}"></span>`, A.many(p, b, { per: 2, s: 50, gx: 6 })], 14), opts: numOpts(x, 3, at[i], 1, 8), leadW: 290 }
        : lv === 2 ? { lead: () => pic(p, 84), leadW: 96, tail: () => flex([`<div data-dm-draw="1" style="display:grid;grid-template-columns:repeat(5,64px);border:2.4px solid ${INK}">${Array.from({ length: 10 }, () => `<span style="box-sizing:border-box;width:64px;height:64px;border:1.2px solid ${INK};background:#FFFFFF"></span>`).join('')}</div>`, box(String(x), { w: 72, h: 74 })], 20) }
          : { lead: () => pic(p, 84), leadW: 96, tail: (w, h) => flex([draw(360, h - 6), box(String(x), { w: 72, h: 74 })], 18) }) }; }), { avail: 530, optH: 130 });
    say('Hvordan fandt du ud af det? Sæt ring om din måde.');
    return { html: [r, `<div class="dm-t" style="width:${W}px">Sådan fandt jeg ud af det</div>`, ways(W4)], key: 'Måden: Alle barnets egne måder er rigtige.' };
  },
};

/* ------------------------------------------------------------------ K-180 */
const FURN = { poyta: ['bord', 'bordet', '#C98F55', 1, 'langt'], penkki: ['bænk', 'bænken', '#B07A4E', 1, 'lang'], matto: ['tæppe', 'tæppet', '#D9737A', 0, 'langt'], hylly: ['hylde', 'hylden', '#D8B98A', 1, 'lang'], lankku: ['planke', 'planken', '#C98F4C', 0, 'lang'], jakkara: ['skammel', 'skamlen', '#7FA8C9', 1, 'lang'], lauta: ['bræt', 'brættet', '#A9743F', 0, 'langt'] };
/** hands go on the furniture, feet on the floor: a tables and b things that lie down */
const furn = (a, b) => [...deal(Object.keys(FURN).filter((k) => FURN[k][3]), a, 'haand'), ...deal(Object.keys(FURN).filter((k) => !FURN[k][3]), b, 'fod')];
/** how many hands or feet: only a stool is as short as three or four hands */
const least = (k) => (FURN[k][3] && k !== 'jakkara' ? 5 : 3);
/** a thing n units long with units laid on it; shown = how many of them are drawn */
const measured = (k, unit, n, shown, u) => {
  const [, , c, legs] = FURN[k], w = n * u, H = u * (unit === 'haand' ? 1.36 : 0.62), body = `<rect x="3" y="${H + 6}" width="${w}" height="${legs ? 13 : 20}" rx="3" fill="${c}" stroke="${INK}" stroke-width="2.2"/>` + (legs ? `<path d="M${14} ${H + 19} V${H + 46} M${w - 8} ${H + 19} V${H + 46}" stroke="${INK}" stroke-width="9"/><path d="M${14} ${H + 19} V${H + 45} M${w - 8} ${H + 19} V${H + 45}" stroke="${c}" stroke-width="5"/>` : k === 'matto' ? `<path d="M3 ${H + 12} H${w + 3} M3 ${H + 20} H${w + 3}" stroke="#FFFFFF" stroke-width="2.4"/>` : '');
  const units = Array.from({ length: shown }, (_, i) => (unit === 'haand' ? `<g transform="translate(${3 + (i - 20 / 75) * u} 4)">${D4.hand(u * 4 / 3).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>` : `<g transform="translate(${3 + i * u} ${H + 3}) rotate(-90)">${D4.foot(u * 0.96).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>`)).join('');
  return svg(w + 8, H + (legs ? 50 : 30), body + units, { attr: ` data-dm-long="${n}" data-dm-shown="${shown}" data-dm-unit="${unit}"` });
};
PAGES['K-180'] = {
  mode: 'haender-foedder', title: 'Hvor mange fødder langt er tæppet?',
  how: {
    1: 'Hænderne ligger ved siden af hinanden, og fødderne står i en lang række, helt tæt. Barnet tæller dem og sætter ring om tallet.',
    2: 'På billedet er der kun én hånd eller én fod. Barnet gætter, hvor mange der er plads til helt hen til enden, og sætter ring om tallet. Mål så to rigtige ting: Gæt først, og mål bagefter.',
    3: 'Barnet gætter først og skriver sit gæt. Så måler barnet med sine egne fødder eller hænder og skriver tallet. Nederst sammenligner I: En voksen og et barn har målt den samme ting.',
  },
  need: { 1: 'En blyant. Mål et rigtigt bord på samme måde bagefter.', 2: 'En blyant og to ting, I kan måle, for eksempel et tæppe og et bord.', 3: 'En blyant, et bord, et tæppe og plads til at gå hæl mod tå.' },
  talk: { 1: 'Hvorfor må der ikke være huller mellem hænderne?', 2: 'Var gættet tæt på? Hvad hjalp dig med at gætte?', 3: 'Hvorfor får den voksne et mindre tal end barnet?' },
  fn(lv) {
    const unitW = { haand: ['hænder', 'hånd'], fod: ['fødder', 'fod'] };
    if (lv === 1) {
      const F = mix(furn(2, 2)), N = many(4, (i) => ri(least(F[i]), 8)), at = spots(4, 3), U = F.map((k) => (FURN[k][3] ? 'haand' : 'fod'));
      return { html: [rows(F.map((k, i) => ({ say: `Hvor mange ${unitW[U[i]][0]} ${FURN[k][4]} er ${FURN[k][1]}?`, key: `${N[i]} ${unitW[U[i]][0]}`, fact: { t: 'long' }, lead: () => measured(k, U[i], N[i], N[i], Math.min(U[i] === 'haand' ? 50 : 56, 306 / N[i])), opts: numOpts(N[i], 3, at[i], 2, 10) })), { avail: 704, leadW: 326 })] };
    }
    const own = (label, w) => `<div class="dm-c" style="width:${w}px;padding:10px 14px;justify-content:space-between;gap:14px">${draw(230, 104)}<div data-dm-own="1" style="display:flex;gap:16px;align-items:center;line-height:0">${D4.hand(66)}${D4.foot(66)}</div><div style="display:flex;gap:18px">${['Mit gæt', 'Jeg målte'].map((x) => colm([`<span style="font-weight:800;font-size:17px;line-height:22px">${x}</span>`, box(null, { w: 86, h: 74 })], 5)).join('')}</div></div>`;
    if (lv === 2) {
      const F = mix(page().v % 2 ? furn(2, 1) : furn(1, 2)), N = many(3, (i) => ri(least(F[i]), 7)), at = spots(3, 3), U = F.map((k) => (FURN[k][3] ? 'haand' : 'fod'));
      const far = (n, i) => { const o = [n * 2 + 1, Math.max(1, Math.round(n / 2) - 1), n * 3]; return n < 5 && i % 2 ? [o[0], o[2]] : [o[1], o[0]]; };
      const r = rows(F.map((k, i) => ({ say: `Her er ${U[i] === 'haand' ? 'én hånd' : 'én fod'}. Hvor mange ${unitW[U[i]][0]} er der plads til helt hen til den anden ende? Gæt.`, key: `ca. ${N[i]}`, fact: { t: 'guess' }, lead: () => measured(k, U[i], N[i], 1, Math.min(U[i] === 'haand' ? 44 : 60, 306 / N[i])), opts: seat(nOpt(N[i], true), mix(far(N[i], i + page().v)).map((x) => nOpt(x, false)), at[i]) })), { avail: 430, leadW: 326 });
      page().lab = 'Nederst'; say('Tegn to ting, du vil måle. Sæt ring om hånden eller foden. Skriv dit gæt. Mål, og skriv tallet.'); note('barnets egne tal'); page().lab = '';
      return { html: [r, own('', W), own('', W)] };
    }
    const F = deal(['matto', 'lankku', 'lauta'], 1, 'vertaa')[0], [n, m] = deal([[4, 6], [5, 8], [6, 9], [4, 7], [6, 10], [5, 7]], 1, 'luvut')[0], who = yesNo(1, 'kuka')[0], big = measured(F, 'fod', n, n, 300 / n), small = measured(F, 'fod', m, m, 300 / (m));
    page().lab = 'Øverst'; say('Vælg to ting i klassen, og tegn dem. Sæt ring om hånden eller foden. Skriv dit gæt. Mål, og skriv tallet.'); note('barnets egne tal'); page().lab = '';
    const top = [own('', W), own('', W)];
    const at = [0, 1, 1, 0, 1, 0, 0, 1, 1, 0][(page().v - 1) % 10] !== (who ? 1 : 0), q = who ? 'På hvilket billede er der målt med små fødder? Sæt ring om det.' : 'På hvilket billede er der målt med store fødder? Sæt ring om det.';
    const r = rows([{ say: `${FURN[F][4] === 'langt' ? 'Det samme' : 'Den samme'} ${FURN[F][0]} er målt to gange. ${q}`, key: `billedet med ${who ? m : n} fødder`, fact: { t: 'whose', small: who }, opts: (at ? [1, 0] : [0, 1]).map((j) => dOpt(j ? 'små fødder' : 'store fødder', (j === 1) === who, (w) => `<div style="width:${w}px;display:flex;justify-content:center;transform:scale(0.86)">${j ? small : big}</div>`)) },
      { say: 'Se på de to billeder i rækken ovenfor. Hvor mange store fødder er der? Hvor mange små fødder er der? Tæl, og skriv tallene. Hvilket tal er størst?', key: `store fødder ${n}, små fødder ${m}; ${m} er størst`, fact: { t: 'two', n, m }, tail: () => flex([D4.foot(92), box(String(n), { w: 76, h: 76 }), `<span style="width:40px"></span>`, D4.foot(56), box(String(m), { w: 76, h: 76 })], 14) }], { avail: 400 });
    return { html: [...top, r] };
  },
};

/* ------------------------------------------------------------------ K-956 */
const LONGS = [['blyant', 'blyanten', (w) => `<path d="M0 0 H${w - 22} L${w} 11 L${w - 22} 22 H0 Z" fill="#F4C542" stroke="${INK}" stroke-width="2.2"/><path d="M${w - 9} 6.5 L${w} 11 L${w - 9} 15.5 Z" fill="${INK}"/><rect x="0" y="0" width="13" height="22" fill="#E98A8A" stroke="${INK}" stroke-width="2.2"/>`], ['bånd', 'båndet', (w) => `<path d="M0 0 H${w} V22 H0 Z" fill="#8E6CC5" stroke="${INK}" stroke-width="2.2"/><path d="M4 11 H${w - 4}" stroke="#D9CBF0" stroke-width="3" stroke-dasharray="7 6"/>`], ['ske', 'skeen', (w) => `<rect x="24" y="7" width="${w - 24}" height="8" rx="4" fill="#B9C3CC" stroke="${INK}" stroke-width="2"/><ellipse cx="17" cy="11" rx="17" ry="11" fill="#D5DDE3" stroke="${INK}" stroke-width="2.2"/>`], ['pind', 'pinden', (w) => `<rect x="0" y="5" width="${w}" height="12" rx="6" fill="#9A6A3E" stroke="${INK}" stroke-width="2.2"/><path d="M${w * 0.35} 11 h12 M${w * 0.68} 9 h9" stroke="#5E3E26" stroke-width="2"/>`], ['tog', 'toget', (w) => `<rect x="0" y="0" width="${w}" height="17" rx="7" fill="#3FA45B" stroke="${INK}" stroke-width="2.2"/>${Array.from({ length: Math.max(2, Math.floor(w / 26)) }, (_, i) => `<rect x="${7 + i * 24}" y="4" width="12" height="7" fill="#EAF5FA" stroke="${INK}" stroke-width="1.2"/>`).join('')}<path d="M10 20 H${w - 10}" stroke="${INK}" stroke-width="5" stroke-dasharray="1 13" stroke-linecap="round"/>`]];
const COLB = ['#D9483B', '#3F78C8', '#F2C14E', '#5FA35A'];
/** a thing n blocks long on a row of blocks; how: ok | huller (gaps) | start (does not begin at the end of the thing) | oven-paa (blocks overlap) */
const measuredBy = (t, n, how, u, room) => {
  const w = n * u, m = room || w, X = 4; let xs;
  if (how === 'ok') xs = Array.from({ length: n }, (_, i) => i * u); else if (how === 'huller') xs = Array.from({ length: n - 1 }, (_, i) => i * (w - u) / (n - 2)); else if (how === 'oven-paa') xs = Array.from({ length: n + 2 }, (_, i) => i * (w - u) / (n + 1)); else xs = Array.from({ length: n - 1 }, (_, i) => (i + 1.5) * u);
  const far = Math.max(w, ...xs.map((x) => x + u));
  /* blocks on top of each other: every second one lies across its two neighbours, tilted and higher, so that nobody can take it for a row */
  const over = how === 'oven-paa', y = over ? 40 : 30, block = (x, i) => `<rect x="${X + x}" y="${over && i % 2 ? y - 9 : y}" width="${u}" height="${u}" rx="2" fill="${COLB[i % 4]}" stroke="${INK}" stroke-width="2"${over && i % 2 ? ` transform="rotate(${i % 4 === 1 ? -14 : 14} ${X + x + u / 2} ${y - 9 + u / 2})"` : ''}/>`;
  return svg(Math.max(far, m) + 8, u + y + 6, `<g transform="translate(${X} 3)">${t[2](w)}</g>` + xs.map((x, i) => (over && i % 2 ? '' : block(x, i))).join('') + (over ? xs.map((x, i) => (i % 2 ? block(x, i) : '')).join('') : ''), { attr: ` data-dm-measure="${how}" data-dm-blocks="${xs.length}"` });
};
PAGES['K-956'] = {
  mode: 'maal-rigtigt', title: 'Mål rigtigt: klodserne skal ligge tæt',
  how: {
    1: 'Der er målt rigtigt, når klodserne ligger tæt, uden huller og helt fra den ene ende til den anden. Barnet finder det rigtige billede i hver række og sætter ring om det.',
    2: 'Barnet tæller klodserne under tingen og sætter ring om tallet. Klodserne ligger uden huller og helt fra den ene ende til den anden.',
    3: 'Barnet tæller klodserne under begge ting og skriver tallene. Så sætter barnet ring om den længste. I skal tælle, for tingene begynder ikke samme sted.',
  },
  need: 'Klodser, der er lige store, og ting at måle: en blyant, en ske, en pind, et bånd.',
  talk: { 1: 'Hvad er der galt på de andre billeder? Hvordan kan man rette det?', 2: 'Hvad sker der med tallet, hvis du måler med større klodser?', 3: 'Hvordan kan du sammenligne to ting, der ikke kan ligge ved siden af hinanden?' },
  fn(lv) {
    if (lv === 1) {
      const L = deal(LONGS, 4, 'esine'), at = spots(4, 3), S = many(4, () => ri(4, 6) + '|' + ri(0, 9), (x) => x).map((x) => Number(x[0])), P2 = [['huller', 'start'], ['start', 'oven-paa'], ['huller', 'oven-paa'], ['start', 'huller']];
      return { html: [rows(L.map((t, i) => ({ say: `På hvilket billede er ${t[1]} målt rigtigt?`, key: `det ${place3[at[i]]} billede`, fact: { t: 'fair' }, opts: seat('ok', mix(P2[(i + page().v) % 4]), at[i]).map((h) => dOpt(h, h === 'ok', () => measuredBy(t, S[i], h, Math.floor(148 / (S[i] + 0.6))))) })), { avail: 704 })] };
    }
    if (lv === 2) {
      const L = deal(LONGS, 4, 'esine'), N = many(4, () => ri(4, 9)), at = spots(4, 3);
      return { html: [rows(L.map((t, i) => ({ say: `Hvor mange klodser ${/bånd|tog/.test(t[0]) ? 'langt' : 'lang'} er ${t[1]}?`, key: `${N[i]} klodser`, fact: { t: 'blocks' }, lead: () => measuredBy(t, N[i], 'ok', Math.min(38, 318 / N[i])), opts: numOpts(N[i], 3, at[i], 3, 11) })), { avail: 704, leadW: 334 })] };
    }
    const U = 34, Q = many(3, () => { const a = ri(4, 9), b = ri(4, 9); return Math.abs(a - b) >= 1 && Math.abs(a - b) <= 2 ? [a, b] : null; }), up1 = yesNo(3, 'kumpi'), pair = deal([[0, 1], [2, 3], [4, 0], [1, 3], [3, 0], [2, 4], [1, 2], [4, 3]], 3, 'pari');
    return { html: [rows(Q.map(([a0, b0], i) => { const [a, b] = up1[i] ? [Math.max(a0, b0), Math.min(a0, b0)] : [Math.min(a0, b0), Math.max(a0, b0)], X = LONGS[pair[i][0]], Y = LONGS[pair[i][1]], sh = a > b ? [0, Math.max(0, (9 - b))] : [Math.max(0, 9 - a), 0];
      const line = (t, n, off, right) => `<div data-dm-opt="${t[0]}" data-dm-right="${right ? 1 : 0}" style="display:flex;align-items:center;width:416px;height:78px;border:2px solid ${T.grid};border-radius:14px;background:#FFFFFF;box-sizing:border-box;padding-left:${10 + Math.min(off * U, 386 - n * U)}px">${measuredBy(t, n, 'ok', U)}</div>`;
      return { say: `Hvad er længst: ${X[1]} eller ${Y[1]}? Tæl klodserne, og skriv tallene. Sæt ring om det længste.`, key: `${X[1]} ${a}, ${Y[1]} ${b}; ${a > b ? X[1] : Y[1]} er længst`, tail: () => `<div data-dm-item="q" data-dm-need="1" data-dm-fact='{"t":"longer"}' style="display:grid;grid-template-columns:416px 70px;gap:12px;align-items:center">${line(X, a, sh[0], a > b)}${box(String(a), { w: 66, h: 64 })}${line(Y, b, sh[1], b > a)}${box(String(b), { w: 66, h: 64 })}</div>` }; }), { avail: 704 })] };
  },
};

/* ------------------------------------------------------------------ K-135: things with a weight in grams (about) */
const WT = {
  ballon: ['toys/balloon', 'ballon', 3, 'ballonen', 'en', 'balloner'], blad: ['spring/leaf', 'blad', 1, 'bladet', 'et', 'blade'], sok: ['accessories/sock', 'sok', 25, 'sokken', 'en', 'sokker'], blyant: ['classroom/pencil', 'blyant', 6, 'blyanten', 'en', 'blyanter'], terning: ['toys/dice', 'terning', 5, 'terningen', 'en', 'terninger'], gulerod: ['vegetables/carrot', 'gulerod', 80, 'guleroden', 'en', 'gulerødder'], aeble: ['fruits/apple', 'æble', 160, 'æblet', 'et', 'æbler'], appelsin: ['fruits/orange', 'appelsin', 200, 'appelsinen', 'en', 'appelsiner'],
  bog: ['classroom/book', 'bog', 450, 'bogen', 'en', 'bøger'], graeskar: ['vegetables/pumpkin', 'græskar', 2500, 'græskarret', 'et', 'græskar'], hammer: ['tools/hammer', 'hammer', 600, 'hammeren', 'en', 'hamre'], kogle: ['miscellaneous/pinecone', 'kogle', 12, 'koglen', 'en', 'kogler'], krus: ['kitchen tools/mug', 'krus', 300, 'kruset', 'et', 'krus'], jordbaer: ['fruits/strawberry', 'jordbær', 15, 'jordbærret', 'et', 'jordbær'],
};
const bal = (l, r, tilt, w, h) => A.weeg(l, r, tilt, { w, h });
PAGES['K-135'] = {
  mode: 'skaalvaegt', title: 'Vægten med to skåle',
  how: {
    1: 'Skålen med den tungeste ting går ned. Barnet ser på vægten og sætter ring om tingen. Hør godt efter: Nogle gange spørger I efter det, der er lettest.',
    2: 'Vægten er tom. Barnet tænker over, hvad der sker, når tingene bliver lagt i skålene, og sætter ring om den vægt, der passer.',
    3: 'Vægten står lige, når det i de to skåle vejer lige meget. Barnet tæller, hvor mange klodser tingen vejer, og finder ud af, hvilken af de tre ting der er tungest eller lettest.',
  },
  need: 'En vægt med to skåle eller en bøjle med en pose i hver ende. Ting, I kan veje.',
  talk: { 1: 'Er store ting altid tungere end små ting? Prøv med en ballon og en sten.', 2: 'Hvordan får du vægten til at stå lige?', 3: 'Hvad gør vægten, hvis du tager én klods væk?' },
  fn(lv) {
    const pairs = []; const ks = Object.keys(WT); for (const a of ks) for (const b of ks) if (WT[a][2] >= WT[b][2] * 5) pairs.push([a, b]);
    if (lv === 1) {
      const S = pickPairs(pairs, 4), left = yesNo(4, 'puoli'), heavy = yesNo(4, 'kys');
      return { html: [rows(S.map(([h, l], i) => { const L = left[i] ? h : l, R = left[i] ? l : h, r = heavy[i] ? h : l; return { say: `Hvad er ${heavy[i] ? 'tungest' : 'lettest'}: ${WT[L][3]} eller ${WT[R][3]}? Sæt ring om det.`, key: WT[r][3], fact: { t: 'bal', q: heavy[i] ? 'heavy' : 'light', l: WT[L][1], r: WT[R][1] }, lead: (w, ih) => bal(WT[L][0], WT[R][0], left[i] ? -1 : 1, 270, ih), opts: (left[i] === (i % 2 === 0) ? [L, R] : [R, L]).map((k) => pOpt(WT[k][0], WT[k][1], k === r, 104)) }; }), { avail: 704, leadW: 276 })] };
    }
    if (lv === 2) {
      const S = pickPairs(pairs, 3), kind = deal([['L', '=', 'R'], ['R', 'L', '='], ['=', 'R', 'L'], ['L', 'R', '='], ['R', '=', 'L'], ['=', 'L', 'R']], 1, 'laji')[0], at = spots(3, 3);
      return { html: [rows(S.map(([h, l], i) => { const k = kind[i], L = k === 'R' ? l : h, R = k === 'L' ? l : h, t = { L: -1, '=': 0, R: 1 }[k]; return {
        say: k === '=' ? `Her er to ens ${WT[h][5]}. Du lægger ${WT[h][4] === 'et' ? 'ét' : 'én'} i hver skål. Hvordan står vægten?` : `Du lægger ${WT[L][3]} i den venstre skål og ${WT[R][3]} i den højre. Hvordan står vægten?`, key: k === '=' ? 'vægten står lige: de er lige tunge' : `skålen med ${WT[h][3]} går ned (${k === 'L' ? 'venstre' : 'højre'} side)`, fact: { t: 'tilt', l: WT[L][1], r: WT[R][1] },
        lead: () => flex([pic(WT[L][0], 78), pic(WT[R][0], 78)], 12), leadW: 172, opts: seat(t, [-1, 0, 1].filter((x) => x !== t), at[i]).map((x) => dOpt(['venstre ned', 'lige', 'højre ned'][x + 1], x === t, (w, ih) => bal(null, null, x, w - 2, 104))) }; }), { avail: 704, optH: 140 })] };
    }
    const CUB = deal([{ terning: 2, blyant: 3, kogle: 5 }, { gulerod: 2, aeble: 4, appelsin: 5 }, { blyant: 2, jordbaer: 5, sok: 8 }, { aeble: 3, appelsin: 4, krus: 6 }, { terning: 2, kogle: 4, jordbaer: 5 }, { gulerod: 2, appelsin: 5, krus: 8 }], 1, 'ting')[0], E = Object.keys(CUB), base = Object.values(CUB), O = mix([0, 1, 2]), at = page().v % 2;
    const r = rows([...O.map((j) => ({ say: `Hvor mange klodser vejer lige så meget som ${WT[E[j]][3]}? Skriv tallet.`, key: String(base[j]), fact: { t: 'cubes' }, lead: (w, ih) => bal(WT[E[j]][0], { cubes: base[j] }, 0, 300, ih).replace('<svg', `<svg data-dm-bal="${E[j]}|k${base[j]}|0"`), leadW: 320, tail: () => box(String(base[j]), { w: 84, h: 84 }) })),
      { say: at ? 'Hvilken af de tre ting er tungest? Sæt ring om den.' : 'Hvilken af de tre ting er lettest? Sæt ring om den.', key: WT[E[at ? 2 : 0]][3], fact: { t: 'most', q: at ? 'heavy' : 'light', n: Object.fromEntries(E.map((e, j) => [WT[e][1], base[j]])) }, opts: mix([0, 1, 2]).map((j) => pOpt(WT[E[j]][0], WT[E[j]][1], j === (at ? 2 : 0), 112)) }], { avail: 704 });
    return { html: [r] };
  },
};
/** n pairs [heavy, light] without a thing twice; the bigger thing is not always the heavier one */
function pickPairs(pairs, n) { return mix(walk(pairs, n, 'parit' + n, (p) => p)); }

/* ------------------------------------------------------------------ K-885: what goes in (litres, about) and the size of the thing in cm */
const VOL = { ske: ['skeen', 0.015, 15], kop: ['koppen', 0.2, 10], glas: ['glasset', 0.25, 13], skaal: ['skålen', 1, 20], kande: ['kanden', 1.8, 25], gryde: ['gryden', 5, 30], spand: ['spanden', 10, 32], balje: ['baljen', 40, 55] };
const VWORD = { ske: 'ske', kop: 'kop', glas: 'glas', skaal: 'skål', kande: 'kande', gryde: 'gryde', spand: 'spand', balje: 'balje' };
/** the vessels of one row in the sizes they have, the smallest never too small to see */
const vesOpt = (ks, k, r) => { const mx = Math.max(...ks.filter((q) => q !== 'ske').map((q) => VOL[q][2])); return dOpt(VWORD[k], k === r, (w, h) => DA.vessel(k, k === 'ske' ? 62 : Math.max(62, Math.round(Math.min(w, h, 150) * VOL[k][2] / mx)))); };
const cups = (n) => A.bekers(n, { s: 0.9, per: 4, of: 4 }).replace('<svg', `<svg data-dm-cups="${n}"`);
PAGES['K-885'] = {
  mode: 'plads-til-vand', title: 'Hvor er der plads til mest vand?',
  how: {
    1: 'Forestil jer, at begge ting bliver fyldt med vand. Barnet sætter ring om den, der er plads til mest vand i. Prøv det bagefter: Fyld den lille, og hæld vandet over i den store. Er der stadig plads, har I svaret.',
    2: 'Nu er der tre ting i hver række. Barnet sætter ring om den, der er plads til mest eller mindst i. Hør godt efter, hvad der bliver spurgt om.',
    3: 'Vandet fra hver ting er hældt op i kopper. Barnet tæller kopperne, skriver tallene og sætter ring om den, der var plads til mest i. En høj ting kan snyde: Det er kopperne, der afgør det.',
  },
  need: { 1: 'Vand, en kop, en skål og en spand. En voksen er med hele tiden og hælder vandet ud bagefter.', 2: 'Vand og tre ting, I kan fylde, for eksempel et glas, en kande og en gryde. En voksen er med hele tiden.', 3: 'Vand eller ris, en kop og to ting, I kan fylde. En voksen er med hele tiden.' },
  talk: { 1: 'Hvordan kan vi finde ud af, om det passer?', 2: 'Hvad ville du hente vand i, hvis du skulle fylde en balje? Hvorfor?', 3: 'Kan der være mere vand i noget lavt end i noget højt? Hvordan kan det være?' },
  fn(lv) {
    const ks = Object.keys(VOL), apart = (t) => { const s = t.map((k) => VOL[k][1]).sort((a, b) => a - b); return s.every((x, i) => !i || x / s[i - 1] >= 2.4); };
    if (lv === 1) {
      const all = []; for (const a of ks) for (const b of ks) if (VOL[a][1] > VOL[b][1] && apart([a, b])) all.push([a, b]);
      const S = until(() => { const s = mix(all).slice(0, 4); return K.mixed(s) ? s : null; }), at = spots(4, 2);
      return { html: [rows(S.map(([a, b], i) => ({ say: `Hvor er der plads til mest vand: i ${VOL[at[i] ? b : a][0]} eller i ${VOL[at[i] ? a : b][0]}?`, key: VOL[a][0], fact: { t: 'holds', q: 'max' }, opts: seat(a, [b], at[i]).map((k) => vesOpt([a, b], k, a)) })), { avail: 704 })] };
    }
    if (lv === 2) {
      const all = []; ks.forEach((a, i) => ks.forEach((b, j) => ks.forEach((c, m) => { if (i < j && j < m && apart([a, b, c])) all.push([a, b, c]); })));
      /* the jug is drawn as tall as the pot: where the most is asked, the two never stand together (fix round) */
      const S = until(() => { const s = mix(all).slice(0, 4); return K.mixed(s) ? s : null; }).map((t, i) => (yesNo(4, 'mest')[i] && t.includes('kande') && t.includes('gryde') ? t.map((k) => (k === 'kande' ? (t.includes('glas') ? 'skaal' : 'glas') : k)) : t)), most = yesNo(4, 'mest'), at = spots(4, 3);
      return { html: [rows(S.map((t, i) => { const o = t.slice().sort((a, b) => VOL[b][1] - VOL[a][1]), r = most[i] ? o[0] : o[2]; return { say: `Hvor er der plads til ${most[i] ? 'mest' : 'mindst'} vand?`, key: VOL[r][0], fact: { t: 'holds', q: most[i] ? 'max' : 'min' }, opts: seat(r, mix(o.filter((x) => x !== r)), at[i]).map((k) => vesOpt(t, k, r)) }; }), { avail: 704 })] };
    }
    const high = ['hoog', 'smal', 'glas'], low = ['breed', 'schaal', 'pot'], vis = (k, n) => A.water(k, 0.97, 23 * Math.cbrt(n / A.volume(k)), {}), tall = yesNo(4, 'hoej'), at = spots(4, 2);
    const N = many(4, () => { const a = ri(4, 8), b = ri(2, 7); return a > b && a - b <= 3 ? [a, b] : null; }), H = [...deal(high, 3, 'hoej'), pick(high)], L = [...deal(low, 3, 'lav'), pick(low)];
    return { html: [rows(N.map(([a, b], i) => { const big = tall[i] ? H[i] : L[i], small = tall[i] ? L[i] : H[i], o = seat([big, a, true], [[small, b, false]], at[i]); return { say: 'Hvor mange kopper vand er der plads til? Tæl, og skriv tallene. Hvor er der plads til mest vand? Sæt ring om det.', key: `${o.map((x) => x[1]).join(' og ')} kopper; der er plads til mest, hvor der er ${a} kopper`, fact: { t: 'cups', q: 'max' },
      opts: o.map(([k, n, r]) => dOpt(`${n} kopper`, r, () => flex([vis(k, n), colm([cups(n), box(String(n), { w: 62, h: 50 })], 8)], 10))) }; }), { avail: 704 })] };
  },
};
module.exports = { PAGES, thingN, WT, VOL };
