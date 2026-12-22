/**
 * _nl-lit-k-modes-b.js: Dutch groep 2 pages, part 2 (batch nl-lit-k, 2026-12-22): writing on the street, a card, telling while
 * the adult writes, words in a sentence, long and short words, klankgroepen, kinds of text, retelling, puppets, first sounds.
 * mode(level, rng, ctx) -> [html, meta, o].
 */
'use strict';
const K = require('./_nl-lit-k-kit.js');
const X = require('../../../data/literacy/nl-lit-k-teksten.js');
const { NA, D, T, W, esc, cell, choose, tableOf, order, heard, multi, deal, spots, queue, pairOf, nth, rows, draw, drawRow, label, small, optCell, withRight, pic, box, dot, wp, P, print, aline, lines, field, ring } = K;
const FA = NA.FA, M = {};
const num = (k) => K.SV.num(k), byPair = (list, ctx, step = 1, add = 0) => list[(pairOf(ctx).p * step + add) % list.length];
const cap = (s) => s[0].toUpperCase() + s.slice(1), hap = (px) => px;

/* ---------------------------------------------------------------- K-905 overal staat iets */
/** "Rij 1: a, b, c." for the line "Noem eerst samen de plaatjes"; a word a child says in another way gets a note */
const nms = (L) => L.map((r, i) => `Rij ${i + 1}: ${r.opts.map((o) => o.w).join(', ')}.`).join(' ') + zeepaard(L.flatMap((r) => r.opts.map((o) => o.w)));
const zeepaard = (l) => (l.some((w) => /zeepaard/.test(w)) ? ' Meestal zeg je zeepaardje. Dat is ook goed.' : '');
const LETTER = [{ id: 'ja', w: 'letters', html: (px) => cell(print('abc', Math.round(px * 0.44)), `width:${px}px;height:${Math.round(px * 0.8)}px`) }, { id: 'nee', w: 'alleen een plaatje', html: (px) => cell(NA.ICON.houseSign(Math.round(px * 0.62)), `width:${px}px;height:${Math.round(px * 0.8)}px`) }];
M.overal = (lv, rng, ctx) => {
  const all = X.OPSCHRIFT.map(([id, q, l]) => ({ id, q, l, w: NA.WR[id].w, p: 'd:bord-' + id })), weten = 'De borden en winkels op dit blad zijn getekend zonder merk. In jouw straat kunnen ze er iets anders uitzien.';
  if (lv === 1) {
    const f = (l) => all.filter((z) => z.l === l).map((z) => ({ say: 'Staan hier letters op of alleen een plaatje?', w: z.w, pic: z.p })), t = tableOf({ tag: 'overal1', ctx, cols: LETTER, pools: [f(1), f(0)], n: 6, headH: 112, leadW: 118 });
    return [t.html, { items: t.key }, { doel: 'Het kind ziet dat er overal iets te lezen valt en maakt verschil tussen letters en een plaatje.', namen: t.picked.map((q) => q.x.w).join(', ') + '.', zo: 'Bekijk elk bord. Zie je letters? Dan kleurt het kind het rondje onder de letters. Zie je alleen een plaatje? Dan onder het plaatje. Lees de woorden voor en zeg waar je zo’n bord tegenkomt.', lees: ['Staan hier letters op of alleen een plaatje? Waar heb je dit wel eens gezien?'], leesL: 'Vraag bij elke rij', key: t.key, weten, daarna: 'Loop een rondje door de school. Hoeveel woorden vinden jullie? En hoeveel plaatjes die iets zeggen?' }];
  }
  if (lv === 2) {
    const b = choose({ tag: 'overal2', ctx, rng, bank: all.map((z) => ({ say: z.q, r: [z.w, z.p], x: all.filter((q) => q !== z).map((q) => [q.w, q.p]) })), n: 4, k: 3, picMax: 124 });
    return [b.html, { items: b.key }, { doel: 'Het kind weet dat een bord of een woord op straat je helpt om iets te vinden of te doen.', namen: b.namen, zo: 'Lees de vraag voor. Welk bord, pak of gebouw helpt je? Het kind zet een kring en vertelt hoe het dat weet.', lees: b.say, key: b.key, weten, daarna: 'Speel winkeltje. Welke borden hebben jullie nodig?' }];
  }
  const six = deal(all, 6, ctx, 'overal3'), cells = six.map((z) => cell(pic(z.p, 104) + dot, 'height:170px;flex-direction:column;gap:8px', `data-nlk-zoek="${z.id}"`)).join('');
  return [`<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;width:${W}px;flex-shrink:0">${cells}</div>` + draw('Mijn eigen bord: voor welke deur is het?', 320), { items: six.map((z) => z.w) }, { doel: 'Het kind let onderweg op borden en woorden en maakt er zelf een.', namen: six.map((z) => z.w).join(', ') + '.', zo: 'Neem het blad mee op een wandeling, of kijk op weg naar huis. Bij elk bord dat het kind ziet, kleurt het het rondje. Niet alles hoeft gevonden te worden. Daarna maakt het kind een bord voor een deur of een hoek in de klas, met een plaatje, letters of allebei.', leesL: 'Vragen', lees: ['Wat zegt dit bord tegen je?', 'Voor wie is jouw bord? Wat moet iemand doen die het ziet?'], key: 'Elk bord is goed als het kind kan vertellen wat het zegt.', weten }];
};

/* ---------------------------------------------------------------- K-879 een kaart voor iemand */
const WENS = [['Beterschap', 'spring/tulip'], ['Gefeliciteerd', 'taart'], ['Zomaar', 'shapes/heart']];
const kaart = (inner, h, extra = '') => `<div data-dk-box data-nlk-kaart="1" style="box-sizing:border-box;width:${W}px;height:${h}px;flex-shrink:0;background:#FFFFFF;border:2.5px solid ${T.ink};border-radius:10px;padding:12px 16px;display:flex;flex-direction:column;gap:8px;${extra}">${inner}</div>`;
M.kaart = (lv, rng, ctx) => {
  const voor = nth(['iemand die ziek is', 'iemand die jarig is', 'iemand die je lief vindt', 'iemand die ver weg woont', 'iemand die je wilt bedanken'], ctx), doel = 'Het kind schrijft een kaart aan iemand die echt bestaat, op zijn eigen manier: met een tekening, krabbels, letters en zijn naam.', key = 'Alles wat het kind met een bedoeling opschrijft, telt als schrijven: krabbels, losse letters en woorden zoals ze klinken. Verbeter niets op de kaart zelf.', tip = `Een idee voor deze keer: een kaart voor ${voor}. Een ander idee van het kind is altijd goed.`, W2 = W - 38;
  const vv = field('Voor', W2, 54) + field('Van', W2, 54);
  if (lv === 1) return [draw('De voorkant van mijn kaart', 420) + kaart(vv, 160), { items: ['kaart', voor] }, { doel, zo: 'Voor wie is de kaart? Praat daar eerst over. Het kind tekent de voorkant. Bij ‘Voor’ schrijft het de naam van wie de kaart krijgt en bij ‘Van’ zijn eigen naam. Lukt dat nog niet, dan leg je de naam erbij om na te schrijven.', leesL: 'Vragen', lees: ['Voor wie maak je de kaart?', 'Waar wordt die ander blij van?'], key, weten: tip, daarna: 'Knip de kaart uit en geef hem echt, of doe hem op de post.' }];
  if (lv === 2) {
    const wens = `<div class="vk-row" style="width:${W}px;height:142px;flex-shrink:0">${WENS.map(([w, p]) => cell(pic(p.includes('/') ? p : P(p), 66) + `<div style="display:flex;align-items:center;gap:8px">${dot}${print(w, 19)}</div>`, 'flex:1 1 0;flex-direction:column;gap:6px')).join('')}</div>`;
    return [wens + draw('De voorkant van mijn kaart', 270) + kaart(field('Voor', W2, 54) + lines(2, 46, W2) + field('Van', W2, 54), 268), { items: ['wens', voor] }, { doel, zo: 'Lees de drie wensen voor: beterschap, gefeliciteerd, zomaar. Het kind kleurt het rondje bij de wens die past en tekent de voorkant. Op de lijnen schrijft het de wens op zijn eigen manier. Vertelt het kind liever? Dan schrijf jij erbij wat het zegt.', leesL: 'Vragen', lees: ['Wat wil je zeggen: beterschap, gefeliciteerd of zomaar een groet?', 'Lees je kaart eens voor. Wat staat er?'], key, weten: tip }];
  }
  const zegel = `<div data-dk-box style="position:relative;width:104px;height:120px;border:3px dotted ${T.ink};box-sizing:border-box;flex-shrink:0;display:flex;align-items:flex-end;justify-content:flex-end;padding:4px 8px">${print('1', 26)}</div>`;
  return [draw('De voorkant van mijn kaart', 184) + kaart(field('Hoi', W2, 48) + lines(3, 48, W2) + field('Van', W2, 48), 308) + kaart(`<div style="display:flex;gap:18px;align-items:flex-start"><div style="flex:1 1 0;min-width:0;padding-top:6px">${field('Voor', W2 - 130, 50)}${field('Straat', W2 - 130, 50)}${field('Plaats', W2 - 130, 50)}</div>${zegel}</div>`, 192, 'background:#FFF6DA'), { items: ['envelop', voor] }, { doel: 'Het kind schrijft een bericht en weet wat er op de envelop staat: voor wie het is, waar die ander woont, en een postzegel.', zo: 'Boven tekent het kind de voorkant. In het midden schrijft het een bericht op zijn eigen manier. Onder staat de envelop: het kind schrijft voor wie de kaart is, jij schrijft de straat en de plaats erbij, en in het vakje tekent het kind een eigen postzegel.', leesL: 'Vragen', lees: ['Wat wil je vertellen?', 'Hoe weet de postbode waar hij moet zijn?', 'Wat staat er op jouw postzegel?'], key, weten: tip }];
};

/* ---------------------------------------------------------------- K-907 ik vertel, jij schrijft */
const ONDER = [['Vanmorgen, voor school', 'Wat deed je het eerst toen je wakker werd?'], ['Buiten gespeeld', 'Waar was je? Wie was erbij?'], ['Samen een boodschap doen', 'Waar gingen jullie naartoe? Wat moest er mee?'], ['Iets lekkers klaarmaken', 'Wat maakten jullie? Wat moest er het eerst in?'], ['Bij iemand logeren of op bezoek', 'Bij wie was je? Wat is daar anders dan thuis?'], ['Iets wat misging', 'Wat ging er mis? Hoe kwam het weer goed?']];
M.dicteren = (lv, rng, ctx) => {
  const o = nth(ONDER, ctx, 1, lv * 2), doel = 'Het kind merkt dat wat je zegt, opgeschreven kan worden, en dat er later precies hetzelfde staat.', zo = 'Praat eerst samen over het onderwerp. Het kind tekent en vertelt dan rustig een zin. Jij schrijft die zin op, woord voor woord zoals het kind hem zegt, in losse kleine letters. Zeg hardop wat je schrijft. Lees de zin daarna voor en wijs elk woord aan.', weten = 'Zegt het kind ‘ik heb gevald’? Schrijf dan wat het bedoelt en zeg de goede vorm: ‘Je bent gevallen. Dat schrijf ik op.’ Verbeteren hoeft verder niet.', vragen = [`Onderwerp: ${o[0].toLowerCase()}.`, o[1]];
  if (lv === 1) return [draw('Mijn tekening', 470) + `<div style="width:${W}px;flex-shrink:0">${label('Ik vertel:')}${lines(3, 56)}</div>`, { items: [o[0]] }, { doel, zo, leesL: 'Zo begin je het gesprek', lees: vragen, key: 'Elke zin van het kind is goed.', weten, daarna: 'Laat het kind morgen zijn zin nog eens ‘lezen’. Weet het nog wat er staat?' }];
  const st = lv === 2 ? ['Eerst', 'Toen'] : ['Eerst', 'Toen', 'Daarna'], h = Math.floor((690 - (st.length - 1) * 12) / st.length);
  return [st.map((s) => `<div class="vk-row" data-nlk-deel="${s}" style="width:${W}px;height:${h}px;flex-shrink:0">${draw('', h, 100, 'flex:0 0 280px;')}${cell(`<div style="width:100%;padding:0 12px;box-sizing:border-box">${print(s + ' …', 25)}${lines(lv === 2 ? 4 : 3, lv === 2 ? 58 : 46, W)}</div>`, 'flex:1 1 0;overflow:hidden')}</div>`).join(''), { items: [o[0]] }, { doel: 'Het kind vertelt in de goede volgorde wat er gebeurde en ziet zijn eigen zinnen op papier komen.', zo: zo + ` Elk vak is een stukje van het verhaal: ${st.map((s) => s.toLowerCase()).join(', ')}.`, leesL: 'Zo begin je het gesprek', lees: vragen.concat(st.slice(1).map((s) => `En ${s.toLowerCase()}?`)), key: 'De volgorde klopt als een ander het verhaal kan navertellen.', weten }];
};

/* ---------------------------------------------------------------- K-911 hoeveel woorden heeft de zin */
const stippen = (n, px) => { const h = Math.round(px * 0.5), step = 100 / n; return NA.svg(px, h, '0 0 100 50', Array.from({ length: n }, (_, i) => `<circle cx="${(i + 0.5) * step}" cy="25" r="7.6" fill="${T.teal}"/>`).join('')); };
M.zinwoorden = (lv, rng, ctx) => {
  const fits = (x, o) => !o.some((q) => q.pic === x.pic), doel = 'Het kind hoort losse woorden in een gesproken zin en telt ze.', weten = 'Kleuters tellen vaak klankstukjes in plaats van woorden: ‘kikker’ telt dan als twee. Leg voor elk woord een blokje neer, dan zie je het verschil. De, het en een zijn ook woorden.';
  if (lv === 1) {
    const L0 = deal(D.ZINNEN.filter((z) => z.m.length <= 4), 4, ctx, 'zin1', (x, o) => fits(x, o) && o.filter((q) => q.m.length === x.m.length).length < 2), at = spots(4, 3, ctx, 'zin1');
    const L = L0.map((z, i) => ({ lead: K.leadOf(z.pic), opts: withRight({ w: String(z.m.length), html: (px) => stippen(z.m.length, 150) }, rng.shuffle([2, 3, 4, 5].filter((c) => c !== z.m.length)).slice(0, 2).map((c) => ({ w: String(c), html: () => stippen(c, 150) })), at[i]) }));
    return [rows(L, { k: 3, leadW: 128 }), { items: L0.map((z) => z.z) }, { doel, zo: 'Zeg de zin gewoon, en daarna langzaam, met een kleine stilte na elk woord. Het kind legt voor elk woord een blokje neer en zoekt het kaartje met evenveel stippen.', lees: L0.map((z, i) => `Rij ${i + 1}: ${z.z}`), key: L0.map((z) => `${K.tel(z.m.length)} woorden: ${z.m.join(' | ')}`), weten, daarna: 'Zeg een zin over het kind zelf. Hoeveel woorden zijn dat?' }];
  }
  if (lv === 2) {
    const L0 = deal(D.ZINNEN.filter((z) => z.m.length >= 3 && z.m.length <= 6), 5, ctx, 'zin2', (x, o) => fits(x, o) && o.filter((q) => q.m.length === x.m.length).length < 2);
    return [L0.map((z, i) => `<div class="vk-row" data-nlk-tel="${z.m.length}" style="width:${W}px;height:130px;flex-shrink:0">${num(i + 1)}<div style="width:126px;display:flex;flex-shrink:0">${K.leadOf(z.pic)(104)}</div>${cell(`<div style="display:flex;gap:20px">${Array(7).fill(dot).join('')}</div>`, 'flex:1 1 0')}</div>`).join(''), { items: L0.map((z) => z.z) }, { doel, zo: 'Zeg de zin twee keer. Bij de tweede keer kleurt het kind voor elk woord een rondje, van links naar rechts. Zeg de zin dan nog een keer en wijs mee: klopt het?', lees: L0.map((z, i) => `Rij ${i + 1}: ${z.z}`), key: L0.map((z) => `${K.tel(z.m.length)} rondjes: ${z.m.join(' | ')}`), weten, daarna: 'Wie kan een zin zeggen met precies vier woorden?' }];
  }
  const q = queue(D.ZINNEN, ctx, 'zin3'), left = q.slice(), ps = []; while (ps.length < 4) { const a = left.shift(), j = left.findIndex((z) => Math.abs(z.m.length - a.m.length) >= 2 && z.pic !== a.pic && !ps.flat().some((y) => y.pic === z.pic)); if (j < 0 || ps.flat().some((y) => y.pic === a.pic)) continue; ps.push([a, left.splice(j, 1)[0]]); }
  const at = spots(4, 2, ctx, 'zin3'), L = ps.map(([a, b], i) => { const [l, s] = a.m.length > b.m.length ? [a, b] : [b, a], f = (z) => ({ w: z.z, pic: z.pic }); return { z: at[i] ? [s, l] : [l, s], opts: withRight(f(l), [f(s)], at[i]) }; });
  return [rows(L, { k: 2, picMax: 140 }), { items: L.flatMap((r) => r.z.map((z) => z.z)) }, { doel: 'Het kind vergelijkt twee zinnen en hoort welke meer woorden heeft.', zo: 'Zeg de zin bij het linkerplaatje en dan de zin bij het rechterplaatje. Het kind legt voor elk woord een blokje neer, twee rijtjes onder elkaar. Welke zin heeft meer woorden? Zet daar een kring om het plaatje.', lees: L.map((r, i) => `Rij ${i + 1}: ${r.z[0].z} – ${r.z[1].z}`), key: L.map((r) => { const l = r.z.slice().sort((a, b) => b.m.length - a.m.length); return `${l[0].z.replace(/\.$/, '')} (${K.tel(l[0].m.length)} tegen ${K.tel(l[1].m.length)})`; }), weten }];
};

/* ---------------------------------------------------------------- K-904 lange en korte woorden */
const TELK = [1, 2, 3].map((c) => ({ id: String(c), w: '', html: () => `<div style="display:flex;gap:8px">${Array(c).fill(`<span data-dk-box style="display:block;width:30px;height:30px;border-radius:8px;background:${T.coral};border:2px solid ${T.ink};box-sizing:border-box"></span>`).join('')}</div>` }));
M.langkort = (lv, rng, ctx) => {
  const doel = 'Het kind luistert naar het woord zelf en niet naar hoe groot het ding is: een trein is lang, maar het woord trein is kort.', p3 = D.LANG.filter((w) => w.n === 3);
  if (lv === 1) {
    const n = 5, a = deal(D.KORT, n, ctx, 'lang1a'), b = deal(D.LANG, n, ctx, 'lang1b'), at = spots(n, 2, ctx, 'lang1'), L = a.map((s, i) => ({ opts: withRight({ w: b[i].w, pic: b[i].pic }, [{ w: s.w, pic: s.pic }], at[i]) }));
    return [rows(L, { k: 2, picMax: 116 }), { items: b.map((x) => x.w) }, { doel, namen: nms(L), zo: 'Zeg de twee woorden en klap erbij. Welk woord duurt langer? Het kind zet een kring om dat plaatje.', lees: L.map((r, i) => `Rij ${i + 1}: ${r.opts.map((o) => o.w).join(' – ')}`), key: b.map((x, i) => `${x.w} (${K.tel(x.n)} klappen); ${a[i].w} heeft er één`), daarna: 'Bedenk samen een klein diertje met een lang woord. En een groot dier met een kort woord.' }];
  }
  if (lv === 2) {
    const f = (a) => a.map((x) => ({ say: x.w, w: x.w, pic: x.pic, key: `${x.d.replace(/-/g, ' – ')}: ${K.tel(x.n)}` })), t = tableOf({ tag: 'lang2', ctx, cols: TELK, pools: [f(D.KORT), f(D.MIDDEL), f(p3)], n: 6, headH: 70 });
    return [t.html, { items: t.picked.map((q) => q.x.w) }, { doel: 'Het kind klapt een woord in klankgroepen en telt de klappen.', namen: t.picked.map((q) => q.x.w).join(', ') + '.', zo: 'Zeg het woord en laat het kind het klappen. Bovenaan staan één, twee en drie blokjes. Het kind kleurt het rondje onder het goede aantal.', lees: t.say, key: t.key, daarna: 'Klap de namen van de klas. Wie heeft er één klap, wie twee, wie drie of meer?' }];
  }
  const n = 4, a = deal(D.KORT, n, ctx, 'lang3a'), m = deal(D.MIDDEL, n, ctx, 'lang3b'), b = deal(D.LANG, n, ctx, 'lang3c'), L = a.map((s, i) => { const three = [s, m[i], b[i]], o = nth(K.orders(3), ctx, 2, i * 3 + (i > 2 ? 1 : 0)); return { need: 3, opts: o.map((ix) => ({ w: three[ix].w, pic: three[ix].pic, right: true, order: ix + 1 })) }; });
  return [rows(L, { k: 3, need: 3, under: () => box, picMax: 100 }), { items: L.flatMap((r) => r.opts.map((o) => o.w)) }, { doel: 'Het kind zet drie woorden op volgorde van kort naar lang, op het gehoor.', namen: nms(L), zo: 'Zeg de drie woorden en klap ze. Het kind schrijft 1 bij het kortste woord, 2 bij het woord ertussenin en 3 bij het langste.', lees: L.map((r, i) => `Rij ${i + 1}: ${r.opts.map((o) => o.w).join(' – ')}`), key: a.map((s, i) => `1 ${s.w}, 2 ${m[i].d}, 3 ${b[i].d}`), daarna: 'Zoek in de klas naar het langste woord dat jullie kunnen vinden.' }];
};

/* ---------------------------------------------------------------- K-915 twee woorden, een nieuw woord */
const SM = D.SAMEN.map(({ a, b, s }) => ({ a, b, s }));
M.samenstelling = (lv, rng, ctx) => {
  const los = (x, o) => !o.some((q) => [q.a[1], q.b[1], q.s[1]].some((p) => [x.a[1], x.b[1], x.s[1]].includes(p))), doel = 'Het kind plakt twee woorden aan elkaar en hoort een nieuw woord met een eigen betekenis.';
  if (lv === 1) {
    const got = deal(SM, 4, ctx, 'samen1', los), at = spots(4, 3, ctx, 'samen1'), used = new Set(got.flatMap((g) => [g.a[1], g.b[1], g.s[1]])), xs = rng.shuffle(SM.map((g) => g.s).filter((s) => !used.has(s[1])).concat(D.RESTX.filter((s) => !used.has(s[1])).slice(0, 8)));
    const L = got.map((g, i) => ({ lead: K.leadPair(g.a[1], g.b[1]), opts: withRight({ w: g.s[0], pic: g.s[1] }, xs.splice(0, 2).map((s) => ({ w: s[0], pic: s[1] })), at[i]) }));
    return [rows(L, { k: 3, leadW: 230 }), { items: got.map((g) => g.s[0]) }, { doel, namen: nms(L), zo: 'Noem de twee plaatjes links, met een stilte ertussen. Schuif ze dan aan elkaar. Welk nieuw woord hoor je? Het kind zet een kring om het plaatje rechts.', lees: got.map((g, i) => `Rij ${i + 1}: ${g.a[0]} … ${g.b[0]}. Samen is dat …`), key: got.map((g) => g.s[0]), daarna: 'Een regenjas is een jas voor de regen. Wat is een handtas? En een zandkasteel?' }];
  }
  if (lv === 2) {
    const got = deal(SM, 4, ctx, 'samen2', los), at = spots(4, 4, ctx, 'samen2'), st = spots(4, 3, ctx, 'samen2b'), used = new Set(got.flatMap((g) => [g.a[1], g.b[1], g.s[1]])), xs = rng.shuffle(D.RESTX.concat(SM.flatMap((g) => [g.a, g.b])).filter((s, i, a) => !used.has(s[1]) && a.findIndex((z) => z[1] === s[1]) === i));
    const L = got.map((g, i) => { const c = Array(4).fill(null), o = (z, right) => ({ w: z[0], pic: z[1], right }); c[at[i]] = o(g.a, true); c[(at[i] + 1 + st[i]) % 4] = o(g.b, true); return { need: 2, lead: K.leadOf(g.s[1]), opts: c.map((z) => z || o(xs.shift(), false)) }; });
    return [rows(L, { k: 4, need: 2, leadW: 134 }), { items: got.map((g) => g.s[0]) }, { doel: 'Het kind haalt een samengesteld woord uit elkaar en hoort de twee woorden die erin zitten.', namen: nms(L).replace(/ Meestal zeg.*$/, '') + zeepaard(got.map((g) => g.s[0])), zo: 'Zeg het woord bij het plaatje links, eerst gewoon en dan langzaam. Welke twee woorden hoor je? Het kind zet er twee kringen om.', lees: got.map((g, i) => `Rij ${i + 1}: ${g.s[0]}. Welke twee woorden zitten erin?`), key: got.map((g) => `${g.a[0]} en ${g.b[0]}`), daarna: 'Zit er in een zeehond echt een hond? En in een zeepaard een paard? Praat erover.' }];
  }
  const { p } = pairOf(ctx), bank = SM.map((g, i) => { const s = (p + i) % 2, [weg, r] = s ? [g.b, g.a] : [g.a, g.b]; return { say: `Zeg ${g.s[0]}. Zeg het nog eens, maar nu zonder ${weg[0]}.`, r, x: [weg].concat(D.RESTX.filter((z) => z[1] !== r[1])), key: `${g.s[0]} zonder ${weg[0]} is ${r[0]}` }; }), got = deal(bank, 4, ctx, 'samen3', (x, o) => !o.some((q) => [q.r[1], q.x[0][1]].some((z) => [x.r[1], x.x[0][1]].includes(z)))), at = spots(4, 3, ctx, 'samen3'), used = new Set(got.flatMap((g) => [g.r[1], g.x[0][1]])), xs = rng.shuffle(D.RESTX.filter((z) => !used.has(z[1]))), sg = K.signs(4, ctx, 'samen3', got.flatMap((g) => [g.r[0], g.x[0][0]]).concat(xs.slice(0, 4).map((z) => z[0])));
  const L = got.map((g, i) => ({ lead: K.leadSign(sg[i]), opts: withRight({ w: g.r[0], pic: g.r[1] }, rng.shuffle([g.x[0], xs.shift()]).map((z) => ({ w: z[0], pic: z[1] })), at[i]) }));
  return [rows(L, { k: 3, leadW: 78 }), { items: got.map((g) => g.key) }, { doel: 'Het kind laat in gedachten een deel van een woord weg en hoort wat er overblijft.', namen: L.map((r, i) => `Bij ${K.SIGNW[sg[i]]}: ${r.opts.map((o) => o.w).join(', ')}.`).join(' ') + zeepaard(got.map((g) => g.key)), zo: 'Zeg het hele woord; het kind zegt het na. Zeg dan welk deel weg mag. Het kind zegt wat er overblijft en zoekt het plaatje. Het plaatje van het deel dat weg is, staat er ook bij, dus goed luisteren.', lees: got.map((g, i) => K.signSay(sg[i], g.say)), key: got.map((g) => g.key) }];
};

/* ---------------------------------------------------------------- K-912 klankgroepen */
M.klankgroepen = (lv, rng, ctx) => {
  const zeg = (d) => d.replace(/-/g, ' … ');
  if (lv === 1) {
    const b = choose({ tag: 'groep1', ctx, rng, bank: D.MIDDEL.map((w) => ({ say: `${zeg(w.d)}. Welk woord hoor je?`, r: [w.w, w.pic], x: D.MIDDEL.filter((z) => z !== w).map((z) => [z.w, z.pic]), key: `${w.d.replace('-', ' – ')} is ${w.w}` })), n: 4, k: 3 });
    return [b.html, { items: b.key }, { doel: 'Het kind plakt twee klankgroepen aan elkaar tot een woord.', namen: b.namen, zo: 'Zeg de twee stukjes met een stilte ertussen, op dezelfde toon. Het kind zegt het hele woord en zoekt het plaatje. Voor elk stukje mag je een blokje neerleggen en ze dan tegen elkaar schuiven.', lees: b.say, key: b.key, daarna: 'Praat de hele fruitpauze in stukjes: ‘Wie wil er een man-da-rijn?’' }];
  }
  if (lv === 2) {
    const b = choose({ tag: 'groep2', ctx, rng, bank: D.REST.map(([w, weg, , r]) => ({ say: `Zeg ${w}. Zeg het nog eens, maar laat ${weg} weg.`, r: wp(r), x: D.RESTX.filter((z) => z[0] !== r && !w.includes(z[0])), key: `${w} zonder ${weg} is ${r}` })), n: 4, k: 3 });
    return [b.html, { items: b.key }, { doel: 'Het kind laat een stuk van een woord weg en hoort dat er een ander woord overblijft.', namen: b.namen, zo: 'Zeg het hele woord. Het kind zegt het na en klapt het. Zeg dan welk stuk weg mag. Wat hoor je nu nog? Het kind zet een kring om dat plaatje.', lees: b.say, key: b.key, daarna: 'Doe het ook met namen: Yasmina zonder Yas is mina.' }];
  }
  const omg = SM.map((g) => ({ d: g.b[0] + ' … ' + g.a[0], w: g.s, not: [g.a[1], g.b[1]] })).concat(D.MIDDEL.map((w) => ({ d: w.d.split('-').reverse().join(' … '), w: [w.w, w.pic], not: [] }))), b = choose({ tag: 'groep3', ctx, rng, bank: omg.map((o) => ({ say: `${o.d}. Draai de stukjes om. Welk woord is het?`, r: o.w, x: omg.map((z) => z.w).filter((z) => z[1] !== o.w[1] && !o.not.includes(z[1])), key: `${o.d} wordt ${o.w[0]}` })), n: 5, k: 3 });
  return [b.html, { items: b.key }, { doel: 'Het kind houdt twee stukken van een woord vast en draait ze in gedachten om.', namen: b.namen + zeepaard([b.namen]), zo: 'De stukken staan verkeerd om. Leg voor elk stuk een blokje neer, zeg ze en wissel de blokjes dan. Het kind zegt het goede woord en zoekt het plaatje.', lees: b.say, key: b.key, daarna: 'Zeg je eigen naam eens achterstevoren in stukjes: No-ah wordt Ah-no.' }];
};

/* ---------------------------------------------------------------- K-938 verhaal, versje of weetjes */
const SRT = { verhaal: { id: 'verhaal', w: 'verhaal', html: (px) => pic('d:blad-conte', px) }, versje: { id: 'versje', w: 'versje', html: (px) => pic('d:blad-poesie', px) }, weetjes: { id: 'weetjes', w: 'weetjes', html: (px) => pic('d:blad-documentaire', px) } };
M.soorten = (lv, rng, ctx) => {
  const uitleg = 'Een verhaal is bedacht: er gebeurt iets met iemand. Een versje rijmt en heeft een maat. Een tekst met weetjes vertelt hoe iets echt is.';
  if (lv < 3) {
    const ids = lv === 1 ? nth([['verhaal', 'versje'], ['versje', 'weetjes'], ['verhaal', 'versje'], ['weetjes', 'verhaal'], ['versje', 'verhaal']], { ...ctx, seedVariant: pairOf(ctx).p + 1 }) : Object.keys(SRT), t = tableOf({ tag: 'soort' + lv + ids.join(''), ctx, cols: ids.map((k) => SRT[k]), pools: ids.map((k) => X.SOORT[k].map((say) => ({ say, key: SRT[k].w }))), n: lv === 1 ? 4 : 6 });
    return [t.html, { items: t.say }, { doel: 'Het kind hoort wat voor tekst er wordt voorgelezen.', zo: uitleg + ' Lees elk stukje voor zoals het bedoeld is: het versje op de maat, de weetjes rustig. Het kind kleurt het rondje eronder.', lees: t.say, klein: lv === 2, key: t.key, daarna: 'Zoek in de boekenhoek van elk soort één boek. Waaraan zie je het al aan de buitenkant?' }];
  }
  const { p, half } = pairOf(ctx), five = X.DRIEKEER, two = [five[(p * 2 + half) % 5], five[(p * 2 + half + 2) % 5]], ids = Object.keys(SRT), orders = nth(K.orders(3), ctx, 1), o2 = nth(K.orders(3), ctx, 1, 2), given = [[two[0], orders], [two[1], o2]].flatMap(([d, o]) => o.map((c) => ({ c, x: { say: d[1][c], key: `${SRT[ids[c]].w} over ${d[0] === 'vogel' ? 'een vogel' : 'de ' + d[0]}`, dier: d[0] } })));
  const t = tableOf({ tag: 'soort3', ctx, cols: ids.map((k) => SRT[k]), pools: [[], [], []], n: 6, given });
  return [t.html, { items: t.say }, { doel: 'Het kind merkt dat je over één dier een verhaal, een versje én weetjes kunt maken.', zo: uitleg + ` De eerste drie stukjes gaan over één dier (${two[0][0]}), de laatste drie over een ander (${two[1][0]}). Het kind luistert dus niet naar waar het over gaat, maar naar hoe het verteld wordt.`, lees: t.say, klein: true, key: t.key, daarna: 'Kies een ander dier. Maak er samen een versje van twee regels over. Welk weetje kennen jullie?' }];
};

/* ---------------------------------------------------------------- K-939 sprookje, dierenverhaal of versje */
const SPR = { sprookje: { id: 'sprookje', w: 'sprookje', html: (px) => pic(P('kasteel'), px, 'data-svk-again="1"') }, dieren: { id: 'dieren', w: 'dierenverhaal', html: (px) => pic(P('vos'), px, 'data-svk-again="1"') }, versje: { id: 'versje', w: 'versje', html: (px) => pic('d:blad-poesie', px) } };
M.sprookje = (lv, rng, ctx) => {
  const uitleg = 'In een sprookje kan er getoverd worden en begint het vaak met ‘Er was eens’. In een dierenverhaal doen dieren alsof ze mensen zijn, en je leert er iets van. Een versje rijmt.';
  if (lv < 3) {
    const ids = lv === 1 ? nth([['sprookje', 'versje'], ['versje', 'dieren'], ['versje', 'sprookje']], { ...ctx, seedVariant: pairOf(ctx).p + 1 }) : Object.keys(SPR), t = tableOf({ tag: 'sprook' + lv + ids.join(''), ctx, cols: ids.map((k) => SPR[k]), pools: ids.map((k) => X.SPROOKJE[k].map((say) => ({ say, key: SPR[k].w }))), n: lv === 1 ? 4 : 6 });
    return [t.html, { items: t.say }, { doel: 'Het kind herkent een sprookje, een dierenverhaal en een versje aan hoe ze klinken en wat erin gebeurt.', zo: uitleg + ' Lees het stukje voor. Wat is het? Het kind kleurt het rondje.', lees: t.say, klein: lv === 2, key: t.key, daarna: 'Welk sprookje kennen jullie allemaal? Vraag ook naar sprookjes van thuis: elk land heeft ze.' }];
  }
  const b = choose({ tag: 'sprook3', ctx, rng, bank: X.WELK, n: 4, k: 3, free: true });
  return [b.html, { items: b.key }, { doel: 'Het kind herkent een bekend sprookje aan een klein stukje ervan.', namen: b.namen, zo: 'Lees het stukje voor, zonder de naam van het sprookje te noemen. Welk plaatje hoort erbij? Kent het kind het sprookje nog niet, lees het dan deze week een keer voor.', lees: b.say, key: b.key, daarna: 'Speel een van de sprookjes na met wat er in de verkleedkist ligt.' }];
};

/* ---------------------------------------------------------------- K-941 navertellen */
const BIG = { opweg: 'depart', stro: 'paille', takken: 'bois', blazen: 'souffle', steen: 'briques', wegrennen: 'fuite' };
const DRIETAL = [['opweg', 'blazen', 'wegrennen'], ['stro', 'blazen', 'steen'], ['takken', 'steen', 'wegrennen'], ['opweg', 'stro', 'blazen'], ['stro', 'steen', 'wegrennen'], ['opweg', 'takken', 'steen']], VIERTAL = [['opweg', 'stro', 'blazen', 'wegrennen'], ['opweg', 'takken', 'steen', 'wegrennen'], ['stro', 'takken', 'blazen', 'steen'], ['opweg', 'stro', 'steen', 'wegrennen'], ['stro', 'blazen', 'steen', 'wegrennen'], ['opweg', 'takken', 'blazen', 'wegrennen']];
M.navertellen = (lv, rng, ctx) => {
  const all = Object.keys(X.BIGGEN), ids = lv === 1 ? nth(DRIETAL, ctx) : lv === 2 ? nth(VIERTAL, ctx) : all, seq = ids.map((id) => ({ id, w: X.BIGGEN[id][0], html: (w, h) => NA.scene('big-' + BIG[id], w, h) })), o = order({ ctx, seq, cols: lv === 1 ? 3 : lv === 2 ? 2 : 3, ph: lv === 1 ? 190 : lv === 2 ? 276 : 190, step: lv === 3 ? 47 : 1, first: lv });
  return [o.html + (lv === 1 ? draw('Dit stuk vind ik het spannendst', 400) : lv === 3 ? draw('Wat gebeurt er de volgende dag?', 150) : ''), { items: ids.concat([o.shown.join('')]) }, { doel: 'Het kind vertelt een verhaal na met een begin, een midden en een eind.', zo: `Vertel het verhaal. Bekijk dan de plaatjes: ze staan door elkaar. Het kind schrijft de cijfers 1 tot en met ${ids.length} in de vakjes en vertelt het verhaal na, van plaatje naar plaatje.`, voor: [['De drie biggetjes', all.map((id) => X.BIGGEN[id][1])]], leesL: 'Helpen bij het navertellen', lees: ['Hoe begint het verhaal? Wat gebeurt er dan? Hoe loopt het af?'], key: o.key, weten: 'In deze versie wordt niemand opgegeten. Kent een kind een spannender versie? Laat het die vertellen: van een oud verhaal bestaan er altijd meer.' }];
};

/* ---------------------------------------------------------------- K-942 wat is het probleem */
M.probleem = (lv, rng, ctx) => {
  if (lv === 1) {
    const b = choose({ tag: 'prob1', ctx, rng, bank: X.PROBLEEM.map((q) => ({ say: q.say + ' Wat helpt?', r: q.r, x: q.x, key: q.r[0] })), n: 4, k: 3 });
    return [b.html, { items: b.key }, { doel: 'Het kind begrijpt wat er misgaat in een kort verhaal en bedenkt wat helpt.', namen: b.namen, zo: 'Lees het stukje voor. Laat het kind eerst zelf zeggen wat er aan de hand is en wat het zou doen. Daarna zet het een kring om het plaatje dat helpt.', lees: b.say, key: b.key, weten: 'Ligt er iets hoog? Een volwassene klimt, het kind haalt hulp.', daarna: 'Zijn er nog meer goede oplossingen? Je kunt ook iemand om hulp vragen!' }];
  }
  if (lv === 2) {
    const h = heard({ tag: 'prob2', ctx, rng, bank: X.PROBLEEM.map((q) => ({ say: q.say + ' Wat is het probleem?', right: q.p, wrong: q.wrong })), n: 4 });
    return [h.html, { items: h.key }, { doel: 'Het kind zegt in één zin wat het probleem is.', zo: 'Lees het stukje en dan de drie zinnen. Eén zin zegt wat er misgaat. Het kind zet een kring om het cijfer.', lees: h.say, klein: true, key: h.key, daarna: 'En hoe loopt het af? Verzin samen een eind bij elk stukje.' }];
  }
  const seq = X.RAAP.rij.map(([w, p]) => K.picSeq(w, w, p)), o = order({ ctx, seq, cols: 6, ph: 92, step: 53 });
  return [o.html + `<div class="vk-row" style="width:${W}px;flex:1 1 auto;min-height:440px">${draw('Het probleem', 440, 100)}${draw('Zo loopt het af', 440, 100)}</div>`, { items: ['raap', o.shown.join('')] }, { doel: 'Het kind vindt in een verhaal het probleem en de oplossing.', namen: o.shown.map((ix) => X.RAAP.rij[ix][0]).join(', ') + '.', zo: 'Lees het verhaal voor. Wie trekt het eerst, wie komt er dan? Het kind schrijft 1 tot en met 6. Daarna tekent het links wat het probleem is en rechts hoe het afloopt.', voor: [[X.RAAP.t, X.RAAP.s]], leesL: 'Vragen', lees: ['Wat is het probleem?', 'Lukt het met één? Wat doen ze dan?', 'Waarom lukt het pas als de muis meedoet?'], key: [...X.RAAP.rij.map((r, i) => `${i + 1}: ${r[0]}`)].join(', ') + '.\nHet probleem: de raap zit vast. De oplossing: ze trekken met z’n allen.', weten: 'Dit is een oud volksverhaal uit Rusland. Er bestaan veel versies van.' }];
};

/* ---------------------------------------------------------------- K-943 twee verhalen vergelijken */
M.tweeverhalen = (lv, rng, ctx) => {
  const v = byPair(X.NAAST, ctx, 1, lv), px1 = (p, px) => pic(P(p), px, 'data-svk-again="1"'), C = { a: { id: 'een', w: v.t1, html: (px) => px1(v.p1, px) }, b: { id: 'twee', w: v.t2, html: (px) => px1(v.p2, px) }, ab: { id: 'allebei', w: 'allebei', html: (px) => `<div style="display:flex;gap:4px">${px1(v.p1, Math.round(px * 0.86))}${px1(v.p2, Math.round(px * 0.86))}</div>` } }, voor = [[v.t1, v.s1], [v.t2, v.s2]];
  const f = (a, w) => a.map((say) => ({ say, key: w })), doel = 'Het kind vergelijkt twee verhalen: wat is hetzelfde en wat is anders?', zo = 'Lees de twee verhalen na elkaar voor en vertel ze samen kort na. Lees dan een zin.';
  if (lv === 1) { const t = tableOf({ tag: 'naast1' + v.t1, ctx, cols: [C.a, C.b], pools: [f(v.a, v.t1), f(v.b, v.t2)], n: 4 }); return [t.html, { items: t.say }, { doel, zo: zo + ' Bij welk verhaal hoort die? Het kind kleurt het rondje.', voor, lees: t.say, key: t.key, daarna: 'Wat gebeurt er in allebei de verhalen?' }]; }
  if (lv === 2) { const t = tableOf({ tag: 'naast2' + v.t1, ctx, cols: [C.a, C.b, C.ab], pools: [f(v.a, v.t1), f(v.b, v.t2), f(v.ab, 'allebei')], n: 6 }); return [t.html, { items: t.say }, { doel, zo: zo + ' Hoort de zin bij het eerste verhaal, bij het tweede of bij allebei? Het kind kleurt het rondje.', voor, lees: t.say, klein: true, key: t.key }]; }
  const t = tableOf({ tag: 'naast3' + v.t1, ctx, cols: [C.a, C.b, C.ab], pools: [f(v.a, v.t1), f(v.b, v.t2), f(v.ab, 'allebei')], n: 3, avail: 360, headH: 116, opt: { sizes: [[1, 1, 1], [1, 1, 1]] } });
  return [t.html + drawRow(['Dit is hetzelfde', 'Dit is anders'], 300), { items: t.say }, { doel: 'Het kind vergelijkt twee verhalen en laat zelf zien wat hetzelfde is en wat anders.', zo: zo + ' Het kind kleurt het rondje. Daarna tekent het links iets wat in allebei de verhalen gebeurt en rechts iets wat maar in één verhaal voorkomt.', voor, lees: t.say, key: t.key.concat(['De tekeningen: elk ding dat klopt met de verhalen is goed.']), daarna: 'Welk verhaal vind jij het mooist? Waarom?' }];
};

/* ---------------------------------------------------------------- K-944 poppenkast */
const DIEREN4 = { ezel: 'animals/donkey', hond: null, kat: null, haan: null };
M.poppenkast = (lv, rng, ctx) => {
  const p = (d) => DIEREN4[d] || P(d), col = (d) => ({ id: d, w: d, html: (px) => pic(p(d), px, 'data-svk-again="1"') }), voor = [['De Bremer stadsmuzikanten', X.STAD.s]], stem = 'Geef elk dier een eigen stem: de ezel laag en langzaam, de hond stoer, de kat zacht, de haan hoog.';
  if (lv < 3) {
    const ids = lv === 1 ? nth([['ezel', 'haan'], ['kat', 'hond'], ['ezel', 'kat'], ['hond', 'haan']], { ...ctx, seedVariant: pairOf(ctx).p + 1 }) : ['ezel', 'hond', 'kat', 'haan'], t = tableOf({ tag: 'pop' + lv + ids.join(''), ctx, cols: ids.map(col), pools: ids.map((d) => X.STAD.lines[d].map((say) => ({ say: `‘${say}’`, key: 'de ' + d }))), n: lv === 1 ? 5 : 6, headH: 118 });
    return [t.html, { items: t.say }, { doel: 'Het kind hoort aan een zin welk dier er praat en speelt het daarna na.', zo: `Lees het verhaal voor. Lees dan de zinnen, zonder dierengeluid en met je gewone stem. Wie zegt dat? Het kind kleurt het rondje onder het dier. ${stem} Dat komt pas bij het naspelen.`, voor, leesL: 'Wie zegt dat?', lees: t.say, klein: lv === 2, key: t.key, daarna: 'Speel het verhaal met handpoppen of knuffels. Eén kind mag de verteller zijn.' }];
  }
  const seq = ['ezel', 'hond', 'kat', 'haan'].map((d) => K.picSeq(d, 'de ' + d, p(d))), o = order({ ctx, seq, cols: 4, ph: 120, step: 2 });
  return [o.html + `<div class="vk-row" style="width:${W}px;flex:1 1 auto;min-height:400px">${draw('Mijn stokpop', 400, 100)}${draw('Zo kijkt mijn pop als hij schrikt', 400, 100)}</div>`, { items: ['stapel', o.shown.join('')] }, { doel: 'Het kind maakt een pop bij een verhaal en laat hem praten.', namen: 'De ezel, de hond, de kat en de haan.', zo: 'Lees het verhaal voor. Hoe staan de dieren bij het raam? Het kind schrijft 1 bij het dier dat onderaan staat, 2 bij het dier daarop, en zo verder tot 4 bovenop. Daarna tekent het een pop: links zoals hij altijd kijkt, rechts als hij schrikt. Knip hem uit en plak hem op een stokje.', voor, leesL: 'Vragen', lees: ['Wie staat er onderaan? Wie staat er op zijn rug?', 'Wat zegt jouw pop als hij het licht in het huis ziet?'], key: o.key, daarna: stem }];
};

/* ---------------------------------------------------------------- K-908 robottaal */
const mk = D.MKM.map(D.mkm), rest = (w) => w.g.slice(1).join(''), begin = (w) => D.zeg(w.k[0], w.g[0]);
const MOEILIJK = ['net', 'riem', 'wiel', 'bel'];
M.robottaal = (lv, rng, ctx) => {
  const doel = 'Het kind plakt de eerste klank en de rest aan elkaar en hoort het woord.', zo = 'Praat als een robot: zeg de eerste klank, wacht even, en zeg dan de rest. Zeg de klank, niet de naam van de letter: mmm, niet em. Bij p, t, k en b zeg je alleen een kort plofje.', daarna = 'Laat het kind zelf robot zijn: b … aard, l … ach. Raad jij het?';
  if (lv < 3) {
    const pool = mk.filter((w) => !MOEILIJK.includes(w.w) && (lv === 2 || /^[mszvrlnf]$/.test(w.k[0]))), b = choose({ tag: 'robot' + lv, ctx, rng, bank: pool.map((w) => ({ say: `${begin(w)} … ${rest(w)}`, r: [w.w, w.pic], x: mk.filter((z) => z.k[0] !== w.k[0] && D.eind(z.w) !== D.eind(w.w)).map((z) => [z.w, z.pic]), key: w.w })), n: lv === 1 ? 4 : 5, k: lv === 1 ? 2 : 3, picMax: 130 });
    return [b.html, { items: b.key }, { doel, namen: b.namen, zo, lees: b.say, key: b.key, daarna }];
  }
  const { p } = pairOf(ctx), S = D.DRIE.filter((s) => s.every((z) => D.I[z[0]])).map((s, i) => { const r = s[(p + i) % 3], g = D.klank(r[0]), on = g.findIndex((x) => /^(aa|ee|oo|uu|ie|oe|eu|ui|ij|ei|ou|au|a|e|i|o|u)$/.test(x[0])); return { say: `${g.slice(0, on).map((x) => D.zeg(x[1], x[0])).join('')} … ${g.slice(on).map((x) => x[0]).join('')}`, r, x: s.filter((z) => z !== r) }; }), b = choose({ tag: 'robot3', ctx, rng, bank: S, n: 4, k: 3 });
  return [b.html, { items: b.key }, { doel, namen: b.namen, zo: zo + ' In elke rij lijken de woorden op elkaar, dus het kind moet precies luisteren.', lees: b.say, key: b.key, daarna }];
};

/* ---------------------------------------------------------------- K-916 klanken plakken met blokjes */
const blokjes = (n, px) => NA.svg(px, px * 0.36, '0 0 100 36', Array.from({ length: n }, (_, i) => `<rect x="${3 + i * 33}" y="4" width="28" height="28" rx="5" fill="${['#4A7BD0', T.coral, '#F4C542'][i]}" stroke="${NA.OUT}" stroke-width="2.4"/>`).join(''));
const PLEK = [{ id: 'begin', w: 'vooraan', html: (px) => NA.plek('begin', px) }, { id: 'eind', w: 'achteraan', html: (px) => NA.plek('eind', px) }];
const PLEKW = { s: ['sok,soep', 'vis,muis,bus,bos,kaas,huis,jas,mes'], m: ['maan,muis,mes,mier', 'boom,raam,duim,riem,kam'], k: ['kam,kip,kaas,koe', 'boek,sok,rok,hek'], t: ['tafel,tijger,tang,tas', 'kat,pet,boot,voet,noot'] };
M.klankenplakken = (lv, rng, ctx) => {
  if (lv === 1) {
    const b = choose({ tag: 'plak1', ctx, rng, bank: mk.filter((w) => !MOEILIJK.includes(w.w)).map((w) => ({ say: w.k.map((s, i) => D.zeg(s, w.g[i])).join(' … '), r: [w.w, w.pic], x: mk.filter((z) => z.k[0] !== w.k[0] && D.eind(z.w) !== D.eind(w.w)).map((z) => [z.w, z.pic]), key: w.w })), n: 4, k: 3, avail: 620 });
    return [`<div style="display:flex;justify-content:center;width:${W}px;height:56px;flex-shrink:0">${blokjes(3, 150)}</div>` + b.html, { items: b.key }, { doel: 'Het kind plakt drie klanken aan elkaar tot een woord.', namen: b.namen, zo: 'Leg drie blokjes neer. Zeg de drie klanken en tik bij elke klank een blokje aan. Schuif de blokjes tegen elkaar en zeg de klanken vlug na elkaar. Welk woord is het? Klanken als oo, aa, ui en ie zijn één klank en krijgen dus één blokje.', lees: b.say, key: b.key, daarna: 'Doe het onderweg: ‘Pak je t … a … s.’' }];
  }
  if (lv === 2) {
    const c = byPair(['s', 'm', 'k', 't'], ctx), half = pairOf(ctx).half, c2 = byPair(['m', 'k', 's', 'm'], ctx), one = half ? c2 : c, [a, b] = PLEKW[one].map((s) => s.split(',').map((w) => ({ say: `Waar hoor je de ${D.zeg(one)} in ${w}?`, w, pic: P(w) })));
    const n = Math.min(3, a.length), aa = queue(a, ctx, 'plek' + one).slice(0, n), bb = queue(b.filter((x) => !aa.some((y) => y.pic === x.pic)), ctx, 'plek2' + one).slice(0, 6 - n), seq = K.pairRng(ctx, 'plekorde' + one + half).shuffle(aa.map((x) => ({ c: 0, x })).concat(bb.map((x) => ({ c: 1, x })))), fix = (l) => { for (let i = 2; i < l.length; i++) if (l[i].c === l[i - 1].c && l[i].c === l[i - 2].c) { const j = l.findIndex((q, z) => z > i && q.c !== l[i].c), k = j < 0 ? l.findIndex((q, z) => z < i - 2 && q.c !== l[i].c && (z === 0 || true)) : j; if (k >= 0) [l[i - 1], l[k]] = [l[k], l[i - 1]]; } return l; }, t = tableOf({ tag: 'plak2', ctx, cols: PLEK, pools: [[], []], n: 6, given: fix(seq), headH: 96, colPx: 104 });
    return [t.html, { items: t.picked.map((q) => q.x.w) }, { doel: `Het kind hoort of de ${D.zeg(one)} vooraan of achteraan in een woord zit.`, namen: t.picked.map((q) => q.x.w).join(', ') + '.', zo: `Dit blad gaat over één klank: ${D.zeg(one)}. Zeg het woord en rek de klank een beetje. Zit hij vooraan, dan kleurt het kind het rondje onder het eerste blokje. Zit hij achteraan, dan onder het laatste.`, lees: t.say, key: t.key, daarna: `Wie heeft een ${D.zeg(one)} in zijn naam? Vooraan, achteraan of ergens in het midden?` }];
  }
  const RUIL = [['beer', 'peer'], ['tak', 'dak'], ['muis', 'huis'], ['rok', 'sok'], ['maan', 'haan'], ['roos', 'doos'], ['muur', 'vuur'], ['tas', 'jas'], ['kaas', 'vaas'], ['boek', 'koek'], ['hand', 'mand'], ['hond', 'mond'], ['pet', 'net']].filter(([a, b]) => { try { P(a); P(b); return true; } catch (e) { return false; } });
  const on = (w) => { const g = D.klank(w)[0]; return D.zeg(g[1], g[0]); }, b = choose({ tag: 'plak3', ctx, rng, bank: RUIL.map(([a, q]) => ({ say: `Dit is ${a}. Haal de ${on(a)} weg en zet er de ${on(q)} voor. Welk woord krijg je?`, lead: P(a), r: wp(q), x: D.RESTX.concat(mk.map((w) => [w.w, w.pic])).filter((z, i, l) => l.findIndex((y) => y[1] === z[1]) === i && z[0] !== q && z[0] !== a && D.eind(z[0]) !== D.eind(q)), key: `${a} wordt ${q}` })), n: 4, k: 3 });
  return [b.html, { items: b.key }, { doel: 'Het kind wisselt de eerste klank van een woord en hoort een nieuw woord.', namen: b.namen, zo: 'Leg voor elke klank een blokje neer: drie, en bij hond, mond, hand en mand vier. Zeg het woord bij het plaatje links. Pak het eerste blokje weg en leg er een andere kleur neer: dat is de nieuwe klank. Het kind zegt het nieuwe woord en zoekt het plaatje.', lees: b.say, key: b.key, weten: 'Bij hond en mond schrijf je een d, maar je hoort een t. Daarom doen we dit op het gehoor.', daarna: 'Doe het met een naam: Bas wordt Jas, Tim wordt Kim.' }];
};

/* ---------------------------------------------------------------- K-918 letter of woord */
const LW = [{ id: 'letter', w: 'één letter', html: () => cell(NA.svg(40, 40, '0 0 40 40', `<rect x="7" y="7" width="26" height="26" rx="5" fill="${T.coral}" stroke="${NA.OUT}" stroke-width="2.4"/>`), 'width:120px;height:62px') }, { id: 'woord', w: 'een woord', html: () => cell(NA.svg(110, 40, '0 0 110 40', [7, 41, 75].map((x) => `<rect x="${x}" y="7" width="28" height="26" rx="5" fill="${T.coral}" stroke="${NA.OUT}" stroke-width="2.4"/>`).join('')), 'width:120px;height:62px') }];
const LET = 'm,s,v,k,r,b,p,t,z,h,n,l,d,g'.split(','), WOORDJES = 'vis,maan,zon,roos,boom,kip,huis,koe,boek,muis,kat,sok,peer,neus,bal,schaap,brood,fiets'.split(',');
M.letterofwoord = (lv, rng, ctx) => {
  const weten = 'Een kind op deze leeftijd noemt een letter vaak een woord en andersom. ‘U’ en ‘o’ kunnen een woord zijn; daarom staan ze niet op dit blad.';
  if (lv === 1) {
    const f = (s) => ({ say: s, w: s, print: s }), left = [LET.map((c) => f(c)), WOORDJES.map(f)], n = 6, picked = K.SV.sorted(left, n, ctx, 'lw1'), L = picked.map(({ c, x }) => ({ right: c, w: x.w, lead: () => cell(print(x.w, 34), 'flex:1 1 0') }));
    return [K.SV.table(LW, L, { leadW: 170, headH: 118, colPx: 70 }), { items: picked.map((q) => q.x.w) }, { doel: 'Het kind ziet het verschil tussen één letter en een heel woord.', zo: 'Wijs aan wat er in het hokje staat en lees het voor: een letter bij zijn klank, een woord als woord. Is het één letter? Dan kleurt het kind het rondje onder het ene blokje. Is het een woord? Dan onder de drie blokjes.', lees: picked.map(({ c, x }, i) => `Rij ${i + 1}: ${c ? x.w : D.zeg(x.w)}`), key: picked.map(({ c, x }) => `${x.w}: ${c ? 'een woord' : 'één letter'}`), weten, daarna: 'Leg losse letters neer. Wanneer wordt het een woord?' }];
  }
  if (lv === 2) {
    const n = 5, k = 5, ws = deal(WOORDJES.filter((w) => w.length <= 5), n, ctx, 'lw2'), ws2 = queue(WOORDJES.filter((w) => !ws.includes(w) && w.length <= 5), ctx, 'lw2b').slice(0, n), at = spots(n, k, ctx, 'lw2'), st = spots(n, k - 1, ctx, 'lw2b'), ls = rng.shuffle(LET.slice());
    const L = ws.map((w, i) => { const c = Array(k).fill(null), o = (s, right) => ({ w: s, right, html: () => print(s, 31) }); c[at[i]] = o(w, true); c[(at[i] + 1 + st[i]) % k] = o(ws2[i], true); return { need: 2, opts: c.map((z, q) => z || o(ls[(i * 3 + q) % ls.length], false)) }; });
    return [rows(L, { k, need: 2, picMax: 130 }), { items: L.flatMap((r) => r.opts.filter((o) => o.right).map((o) => o.w)) }, { doel: 'Het kind vindt de woorden tussen losse letters.', zo: 'In elke rij staan losse letters en twee woorden. Het kind zet een kring om de twee woorden. Lees ze daarna samen; het kind hoeft ze niet zelf te lezen.', lees: L.map((r, i) => `Rij ${i + 1}: ${r.opts.map((o) => (o.right ? o.w : D.zeg(o.w))).join(', ')}`), key: L.map((r) => r.opts.filter((o) => o.right).map((o) => o.w).join(' en ')), weten, daarna: 'Zoek in een prentenboek een heel kort woord en een heel lang woord.' }];
  }
  const long = D.LANG.filter((w) => w.w.length >= 9), shrt = 'koe,vis,zon,kat,bus,kip,vos,bal,uil,mes,pen,mug'.split(','), n = 5, a = deal(long, n, ctx, 'lw3a'), b = deal(shrt, n, ctx, 'lw3b'), at = spots(n, 2, ctx, 'lw3'), kant = nth(Array.from({ length: 32 }, (_, m) => at.map((_, i) => (m >> i) & 1)).filter((s) => { const som = (z) => z.reduce((q, y) => q + y, 0), l = s.map((q, i) => (q === at[i] ? 1 : 0)); return [2, 3].includes(som(s)) && [2, 3].includes(som(l)); }), ctx, 3), wh = kant.map((q, i) => (q === at[i] ? 1 : 0)); /* kant: the side of the long word; wh: the picture is the long word */
  const L = a.map((l, i) => { const lw = l.w, sw = b[i], r = wh[i] ? lw : sw, q = wh[i] ? sw : lw, o = (s) => ({ w: s, html: () => print(s, s.length > 14 ? 21 : 27) }); return { say: r, lead: K.leadOf(wh[i] ? l.pic : P(sw)), opts: withRight(o(r), [o(q)], at[i]) }; });
  return [rows(L, { k: 2, leadW: 122 }), { items: L.map((r) => r.say) }, { doel: 'Het kind ontdekt dat een woord dat lang duurt als je het zegt, ook lang is als je het opschrijft.', zo: 'Noem het plaatje en klap het woord. Duurt het lang of kort? Het kind kijkt naar de twee geschreven woorden en zet een kring om het woord dat erbij past. Lezen hoeft niet: kijken naar de lengte is genoeg.', lees: L.map((r, i) => `Rij ${i + 1}: ${r.say}`), key: L.map((r) => r.say), weten: 'Dit gaat niet altijd op: ‘ei’ en ‘schaap’ duren even lang. Op dit blad is het verschil steeds groot.' }];
};

/* ---------------------------------------------------------------- K-883 zet de eerste letter erbij */
/** what a child may also say at a picture (haan: kip): the first letter of that word is never among the choices */
const OOKK = { haan: 'k', kip: 'h', kat: 'p', pet: 'mh', hoed: 'pm', roos: 'b', soep: 'kb', sok: 'k', boot: 's', bal: 'v', pop: 'mb', muis: 'r', mand: 'k', taart: 'k', zand: 'sb', voet: 'tb', vuur: 'bk', vork: 'b', tent: 'k', riem: 'b', rok: 'j', raam: 'v', kam: 'bh', pen: 's', hek: 'p', koe: 'b', zebra: 'p', maan: 'n', mier: 'b', vis: '', vos: 'h' };
const EL = { m: 'maan,muis,mes,mier,mand', r: 'raam,roos,rok,riem,ring', s: 'sok,soep', v: 'vis,vos,voet,vuur,vork', t: 'tent,taart,tang,tafel,tijger', p: 'peer,pet,pen,pop,paard', k: 'kat,koe,kip,kaas,kam', z: 'zon,zaag,zebra,zand', b: 'boom,boek,bal,bus,bed,boot', h: 'huis,haan,hond,hek,hoed' };
const ELB = Object.entries(EL).flatMap(([c, l]) => l.split(',').map((w) => ({ c, w, pic: P(w) })));
M.eersteletter = (lv, rng, ctx) => {
  const zo0 = 'Noem het plaatje. Rek de eerste klank of zeg hem los. Noem een letter bij zijn klank: mmm, niet em.', one = (x, o) => !o.some((q) => q.c === x.c || ('sz'.includes(q.c) && 'sz'.includes(x.c)));
  if (lv === 1) {
    const n = 5, got = deal(ELB, n, ctx, 'eerste1', one), at = spots(n, 3, ctx, 'eerste1'), near = { b: 'phkr', p: 'bhtk', z: 'svmr', s: 'zvtm', v: 'fzwb', m: 'nrsb', r: 'mkbs', t: 'kpmv', k: 'tpbm', h: 'kmtr' };
    const L = got.map((g, i) => ({ lead: K.leadOf(g.pic), opts: withRight({ w: g.c, html: () => print(g.c, 46) }, rng.shuffle([...'mrsvtpkzbh'].filter((c) => c !== g.c && !(OOKK[g.w] || '').includes(c) && !(near[g.c].slice(0, 1) === c && 'bpzsv'.includes(c)) && !('sz'.includes(c) && 'sz'.includes(g.c)))).slice(0, 2).map((c) => ({ w: c, html: () => print(c, 46) })), at[i]) }));
    return [rows(L, { k: 3, leadW: 150 }), { items: got.map((g) => g.w) }, { doel: 'Het kind koppelt de eerste klank van een woord aan de letter.', namen: got.map((g) => g.w).join(', ') + '.', zo: zo0 + ' Welke letter hoort daarbij? Het kind zet een kring.', lees: got.map((g, i) => `Rij ${i + 1}: ${g.w}. Wat hoor je vooraan? Kies uit ${L[i].opts.map((o) => D.zeg(o.w)).join(', ')}.`), key: got.map((g) => `${g.w}: ${g.c}`), daarna: 'Leg bij spullen in de klas een kaartje met de eerste letter.' }];
  }
  if (lv === 2) {
    const got = deal(ELB, 6, ctx, 'eerste2', one), bar = K.pairRng(ctx, 'eerste2' + pairOf(ctx).half).shuffle(got.map((g) => g.c));
    return [`<div class="vk-row" data-nlk-balk="${bar.join('')}" style="width:${W}px;height:84px;flex-shrink:0">${bar.map((c) => cell(print(c, 42), `flex:1 1 0;background:${T.tealSoft};border-color:${T.tealSoft}`)).join('')}</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;width:${W}px;flex-shrink:0">${got.map((g) => cell(pic(g.pic, 138) + `<span class="vk-box" data-dk-box data-nlk-letter="${g.c}" style="width:76px;height:76px"></span>`, 'height:284px;flex-direction:column;gap:14px', `data-vk-look="1" data-nlk-w="${esc(g.w)}"`)).join('')}</div>`, { items: got.map((g) => g.w) }, { doel: 'Het kind schrijft bij een plaatje de letter van de eerste klank.', namen: got.map((g) => g.w).join(', ') + '.', zo: zo0 + ' Het kind zoekt de letter in de balk en schrijft hem in het vakje. Elke letter uit de balk komt één keer voor. Schrijven op je eigen manier is goed; plakken met letterstickers mag ook.', leesL: 'De plaatjes', lees: [got.map((g) => g.w).join(' – ')], key: got.map((g) => `${g.w}: ${g.c}`), daarna: 'Schrijf ook de eerste letter bij een tekening van het kind zelf.' }];
  }
  const got = deal(mk.filter((w) => w.g.length === 3 && w.g.join('') === w.w && !MOEILIJK.includes(w.w) && !/[dgjcqxyuw]/.test(w.g[0] + w.g[2]) && w.k.every((s, i) => i === 1 || s === w.g[i])), 4, ctx, 'eerste3', (x, o) => !o.some((q) => q.g[0] === x.g[0] || ('sz'.includes(q.g[0]) && 'sz'.includes(x.g[0]))));
  return [got.map((g, i) => `<div class="vk-row" data-nlk-klanken="${g.g.join('-')}" style="width:${W}px;height:162px;flex-shrink:0">${num(i + 1)}${cell(pic(g.pic, 126), 'flex:0 0 170px', 'data-vk-look="1"')}${cell(`<div style="display:flex;gap:20px">${g.g.map(() => '<span class="vk-box" data-dk-box style="width:82px;height:82px"></span>').join('')}</div>`, 'flex:1 1 0')}</div>`).join(''), { items: got.map((g) => g.w) }, { doel: 'Het kind schrijft op wat het hoort: de eerste klank, en wie kan ook de volgende.', namen: got.map((g) => g.w).join(', ') + '.', zo: 'Zeg het woord en hak het in drie klanken; tik bij elke klank een vakje aan. Het kind schrijft de letters die het al kent. Alleen de eerste letter is al goed. Een vakje mag ook leeg blijven of een kleur krijgen.', lees: got.map((g, i) => `Rij ${i + 1}: ${g.w}. ${g.k.map((s, q) => D.zeg(s, g.g[q])).join(' … ')}`), key: got.map((g) => g.g.join(' – ')), weten: 'Klanken als aa, oo, ui en ie schrijf je met twee letters, maar ze horen samen in één vakje.' }];
};
M.OOKK = OOKK;
module.exports = M;
