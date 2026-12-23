/**
 * _no-world-k-sam-d.js: the Norwegian pages of batch no-world-k (last year of barnehage), society part d: the neighbourhood, town and
 * country, land and sea, the pretend bakery, 17 May, on the way to school, I can, and goodbye.
 */
'use strict';
const K = require('./_no-world-k-kit.js');
const { kies, tabel, oordeel, klopt, hoor, orde, alle, lijn, proef, teken, vrij, plaat, eigen, add, pic, cell, wOf, V } = K;
const Z = require('./_no-world-k-blok.js'), FA = require('./_no-world-k-art-4.js');
add(require('../../../data/sach/no-world-k.js').D);
const LIST = [], T = K.T;
const p = (id, mode, title, lv, doel, spec, nieuw) => LIST.push({ id, mode, title, lv, doel, spec: { doel, ...spec }, ...(nieuw ? { nieuw } : {}) });
const nr = (env) => K.SV.noOf(env.ctx);

/* ================================================================ 13. nabolaget, by og bygd, verden */
const HUSB = { skole: ['skolen', 'm:skolen'], butikk: ['butikken', 'w:affar'], bibliotek: ['biblioteket', 'm:bibliotek'], lege: ['legekontoret', 'm:legekontor'], brann: ['brannstasjonen', 'm:brannstasjon'], kirke: ['kirka', 'w:kyrkan'], bakeri: ['bakeriet', 'o:ville-boulangerie'], blokk: ['blokka', 'o:hab-tour'], idrett: ['fotballbanen', 'm:idrettsplass'] };
const mellom = (r, i) => ({ say: `Hva er mellom ${HUSB[r[i - 1]][0]} og ${HUSB[r[i + 1]][0]}?`, r: r[i], x: Object.keys(HUSB).filter((q) => q !== r[i - 1] && q !== r[i + 1]) });
const gaa = (r, i, st) => ({ say: `Sett fingeren på ${HUSB[r[i]][0]}. Gå ${st === 1 ? 'ett skritt' : st === 2 ? 'to skritt' : 'tre skritt'} videre dit pila peker. Hvor er du?`, r: r[i + st], x: Object.keys(HUSB).filter((q) => q !== r[i]) });
p('K-723', 'nabolag', 'Et kart over nabolaget: Hva er hvor?',
  ['Se på gata. Hva er i midten? Sett ring rundt det.', 'Gå med fingeren langs gata. Hvor havner du? Sett ring rundt det.', 'Gå med fingeren langs gata, og sett ring rundt stedet. Tegn gata eller veien der du bor.'],
  'Finne fram på et enkelt kart over ei gate og fortelle hva som er hvor.',
  {
    weten: 'Gå en tur i nabolaget, og bygg gata etterpå med esker og klosser. Da er kartet noe barna kjenner igjen.',
    lv: [
      { zo: 'Se på gata sammen, og si navnet på bygningene. Barnet legger én finger på hver av de to bygningene du sier. Hva er mellom dem?', b: [Z.straat({ geb: HUSB, k: 5, n: 3, h: 690, hs: 190, vragen: (r, rng) => rng.shuffle([1, 2, 3]).map((i) => mellom(r, i)) })], praat: 'Hva er ved siden av barnehagen vår?' },
      { zo: 'Se på gata sammen. Pila viser hvilken vei vi går. Barnet setter fingeren på den første bygningen og teller skrittene høyt: Hver bygning er ett skritt.', b: [Z.straat({ geb: HUSB, k: 6, n: 4, h: 700, hs: 170, vragen: (r, rng) => rng.shuffle([gaa(r, 0, 2), gaa(r, 1, 3), gaa(r, 2, 1), gaa(r, 3, 2)]) })], praat: 'Hvilken vei går vi når vi skal på tur?' },
      { zo: 'Øverst går barnet med fingeren langs gata; hver bygning er ett skritt. I ruta tegner barnet gata eller veien der det bor, og det som er der: hus, trær, vann eller dyr.', b: [Z.straat({ geb: HUSB, k: 6, n: 2, h: 400, hs: 150, vragen: (r, rng) => rng.shuffle([rng.shuffle([gaa(r, 0, 3), gaa(r, 2, 3), gaa(r, 1, 2)])[0], mellom(r, 3)]) }), teken({ h: 276 })], praat: 'Hva ville du bygget i nabolaget vårt?' },
    ],
  });

const BY = [['høye blokker tett i tett', 'x:blokker'], ['en T-bane', 'x:tbane'], ['en trikk', 'x:tram'], ['mange trafikklys', 'x:lyskryss'], ['en stor togstasjon', 'x:togstasjon'], ['et parkeringshus', 'x:parkeergarage']];
const BYGD = [['en gård', 'o:hab-ferme'], ['ei ku på beite', 'x:koewei'], ['en traktor', 'vehicles/tractor'], ['en saueflokk', 'x:saueflokk'], ['en kornåker', 'x:graanveld'], ['høye fjell og store skoger', 'm:landfor']];
const BEGGE = [['en sykkel', 'vehicles/bicycle'], ['et tre', 'o:rep-arbre'], ['en hund', 'pets/dog'], ['en skole', 'm:skolen'], ['ei postkasse', 'x:postkasse'], ['en bil', 'vehicles/car'], ['en butikk', 'w:affar']];
p('K-777', 'bybygd', 'By eller bygd?',
  ['Hvor ser vi dette mest? Fargelegg ringen under byen eller bygda.', 'Mest i byen, mest på bygda, eller begge steder? Fargelegg ringen.', 'Hvor vil du bo? Fargelegg ringen under det du vil ha der. Tegn stedet.'],
  'Fortelle hva som er forskjellig i en by og på bygda, og hva som er likt.',
  {
    weten: 'Det er kort vei fra by til bygd mange steder i Norge, og et tettsted ligger midt imellom: med butikker og hus, og med skogen like ved. Ta gjerne med bilder fra stedet der dere bor.',
    lv: [
      { zo: 'Se på de to bildene øverst: til venstre byen, der husene står tett, til høyre bygda, der det er langt mellom husene. Hvor ser vi dette mest?', b: [tabel({ n: 6, h: 690, headH: 128, colPx: 100, leadW: 160, kop: [['by', 'i byen', 'o:hab-ville'], ['bygd', 'på bygda', 's:pays-campagne']], bak: [BY, BYGD] })], praat: 'Hvordan er det der vi bor?' },
      { zo: 'Bildet i midten er for ting vi ser både i byen og på bygda. La barnet fortelle hvor det har sett tingen.', b: [tabel({ n: 6, h: 690, headH: 128, colPx: 92, leadW: 140, kop: [['by', 'mest i byen', 'o:hab-ville'], ['begge', 'begge steder', 'x:beide'], ['bygd', 'mest på bygda', 's:pays-campagne']], bak: [BY, BEGGE, BYGD] })], praat: 'Hvilke lyder er det i en by? Hvilke lyder er det på bygda?' },
      { zo: 'Les spørsmålene. Barnet fargelegger ringen under det det vil ha. I ruta tegner barnet stedet der det helst vil bo.', b: [eigen({ rijen: [{ lead: 'o:hab-pavillon', say: 'Hvor vil du bo?', o: [['i ei blokk', 'o:hab-tour'], ['på en gård', 'o:hab-ferme'], ['i et rødt hus', 'x:hus#rod'], ['i et hus ved fjellet', 's:pays-montagne']] }, { lead: 'x:kijk', say: 'Hva vil du se der?', o: [['kuer', 'x:koewei'], ['trikker', 'x:tram'], ['en butikk', 'w:affar'], ['en fjord', 'q:ls-fjord'], ['trær', 'o:rep-arbre'], ['andre barn', 'a:leker']] }, { lead: 'o:rg-ecoute', say: 'Hva vil du høre der?', o: [['fugler', 'o:talgoxe'], ['en trikk', 'x:tram'], ['en traktor', 'vehicles/tractor'], ['musikk', 'music/accordion'], ['ei ku', 'x:koewei']] }], n: 2, k: 4, h: 330, leadW: 110 }), teken({ h: 342 })], key: 'Alt er riktig. Spør: Hvorfor vil du bo der?', praat: 'Hva er fint i en by? Hva er fint på bygda?' },
    ],
  });

const LAND = [['en traktor', 'vehicles/tractor'], ['en bil', 'vehicles/car'], ['et tre', 'o:rep-arbre'], ['en hest', 'farm animals/horse'], ['et hus', 'x:hus#gul'], ['et fjell', 's:pays-montagne']], HAV = [['en hval', 'animals/whale'], ['et skip', 'vehicles/ship'], ['en torsk', 'x:torsk'], ['ei sjøstjerne', 'ocean life/starfish'], ['en ubåt', 'vehicles/submarine'], ['ei manet', 'ocean life/jellyfish']];
const NAAL = [['957.206', 'i Europa'], ['1050.405', 'i Afrika'], ['1388.215', 'i Asia'], ['446.211', 'i Nord-Amerika'], ['637.590', 'i Sør-Amerika'], ['1695.674', 'i Australia']], NAALH = [['747.409', 'i Atlanterhavet'], ['170.473', 'i Stillehavet'], ['1364.647', 'i Indiahavet'], ['330.660', 'langt sør i Stillehavet']];
const naal = (l, k) => l.map(([q, w]) => ({ t: [`nåla ${w}`, 'x:speld#' + q], say: 'Hvor er spissen av nåla: på land eller i havet?', key: k }));
const FORM = [{ g: 'oy', say: 'Vann på alle kanter. Hvilket sted er det?', r: ['ei øy', 'o:ile'] }, { g: 'fjell', say: 'Høyt oppe, med snø på toppen. Hvilket sted er det?', r: ['et fjell', 'q:ls-fjell'] }, { g: 'elv', say: 'Vannet renner nedover mot havet. Hvilket sted er det?', r: ['ei elv', 's:pays-riviere'] }, { g: 'strand', say: 'Sand helt ute ved havet. Hvilket sted er det?', r: ['ei strand', 's:plage'] }, { g: 'fjord', say: 'Havet går langt inn mellom bratte fjell. Hvilket sted er det?', r: ['en fjord', 'q:ls-fjord'] }, { g: 'skog', say: 'Mange trær tett sammen. Hvilket sted er det?', r: ['en skog', 'a:skogen'] }];
const UTENF = { oy: ['strand', 'fjord'], strand: ['oy', 'fjord'], fjord: ['oy', 'elv', 'fjell', 'strand'], fjell: ['fjord'], elv: ['fjord'], skog: ['elv'] };
p('K-980', 'landhav', 'Land og hav på globusen',
  ['Hører det til på land eller i havet? Fargelegg riktig ring.', 'Hvor er spissen av nåla: på land eller i havet? Fargelegg ringen.', 'Lytt. Hvilket sted er det? Sett ring rundt det. Tegn di egen øy.'],
  'Se hva som er land, og hva som er hav på globusen, og kjenne igjen steder.',
  {
    weten: 'Snurr en globus sammen, lukk øynene og sett en finger på den: land eller hav? Det er mye mer hav enn land på jorda, så fingeren havner oftest på blått. Vis hvor Norge er.',
    lv: [
      { zo: 'Se på bildene øverst: til venstre land, til høyre hav. Hvor hører tingen eller dyret til?', b: [tabel({ n: 6, h: 690, headH: 124, colPx: 100, leadW: 150, kop: [['land', 'på land', 'o:ico-terre'], ['hav', 'i eller på havet', 'o:ico-mer']], bak: [LAND, HAV] })], praat: 'Hvilke dyr kan være både på land og i vann?' },
      { zo: 'Hvert bilde er en del av verdenskartet. Grønt er land, blått er hav. Se nøye på spissen av nåla.', b: [tabel({ n: 6, h: 700, headH: 118, colPx: 90, leadW: 210, kop: [['land', 'på land', 'o:ico-terre'], ['hav', 'i havet', 'o:ico-mer']], bak: [naal(NAAL, 'land'), naal(NAALH, 'hav')] })], praat: 'Hvordan kan vi reise fra ett land til et annet når det er hav imellom?' },
      { zo: 'Les setningen. Barnet finner stedet. I ruta tegner barnet sin egen øy: Hva er på øya, og hvordan kommer vi dit?', b: [kies({ n: 3, k: 3, h: 450, picMax: 130, free: true, bank: FORM.map((q) => ({ g: q.g, say: q.say, r: q.r, x: FORM.filter((z) => z !== q && !UTENF[q.g].includes(z.g)).map((z) => z.r) })) }), teken({ h: 226 })], praat: 'Hvilket av stedene har du vært på?' },
    ],
  });

const TL = { 1: 'ett', 2: 'to', 3: 'tre', 4: 'fire', 5: 'fem', 6: 'seks' };
const bak = (k, n) => [`${TL[n]} ${{ bol: 'rundstykker', croissant: 'croissanter', koek: 'kjeks' }[k]}`, `x:bol#${k}-${n}`];
const BUT = ['komme inn og si hei', 'si hva du vil ha', 'betale', 'gå ut med brødet'], but = (l, v) => l.map((i) => ({ w: BUT[i - 1], p: `x:winkel#${i}${v}` }));
const mynt = (n) => [`${n === 1 ? 'én mynt' : TL[n] + ' mynter'}`, 'x:muntjes#' + n];
p('K-888', 'bakeri', 'Vi leker bakeri: Hva skal det være?',
  ['Hva vil kunden ha? Lytt, og sett ring rundt riktig brett.', 'Hvor mange mynter koster det? Tell prikkene, og sett ring rundt myntene.', 'Hva skjer i bakeriet? Skriv 1, 2, 3 og 4. Hva koster det? Sett ring rundt myntene.'],
  'Leke butikk: spørre hva kunden vil ha, telle riktig, betale og takke.',
  {
    weten: 'Lag trolldeig sammen (mel, salt og vann), og form rundstykker til leken. En voksen steker dem. Knapper kan være mynter. Trolldeig er veldig salt og skal ikke spises.',
    lv: [
      { zo: 'Du er kunden og sier setningen. Barnet er bakeren og finner riktig brett. Det må lytte til både hva du vil ha, og hvor mange.', b: [kies({ n: 4, k: 3, h: 690, picMax: 150, free: true, namen: false, bank: [['bol', 3], ['croissant', 2], ['koek', 5], ['bol', 4], ['croissant', 5], ['koek', 2], ['bol', 2], ['croissant', 4]].map(([k, n], i) => ({ g: i, say: `Hei! Jeg vil gjerne ha ${bak(k, n)[0]}, takk.`, r: bak(k, n), x: [bak(k, n === 5 ? 4 : n + 1), bak({ bol: 'croissant', croissant: 'koek', koek: 'bol' }[k], n)] })) })], praat: 'Hva sier den som arbeider i butikken, når du kommer og når du går?' },
      { zo: 'Prikkene under brødet viser hva det koster: Én prikk er én mynt. Barnet teller prikkene og finner like mange mynter.', b: [kies({ n: 4, k: 3, h: 690, leadW: 150, picMax: 130, free: true, dubbel: 2, namen: false, bank: [['taart', 5, 4, 6], ['brood', 3, 2, 4], ['croissant', 2, 1, 3], ['koek', 1, 2, 3], ['taart', 6, 5, 4], ['brood', 4, 3, 5], ['koek', 2, 4, 1], ['croissant', 3, 2, 5]].map(([k, n, a, b], i) => ({ g: i, say: 'Hvor mange mynter koster det?', lead: `x:koop#${k}-${n}`, r: mynt(n), x: [mynt(a), mynt(b)] })) })], praat: 'Hva koster mest i bakeriet vårt?' },
      { zo: 'Øverst skriver barnet tallene til fortellingen: komme inn, si hva du vil ha, betale, gå ut. Nederst kjøper vi to ting. Tell prikkene under begge; så mange mynter må vi betale. Bruk gjerne knapper.', b: [orde({ cols: 2, h: 400, nr: true, rijen: [0, 2, 5, 7, 4].map((v) => but([1, 2, 3, 4], v)) }), kies({ n: 2, k: 3, h: 280, leadW: 210, picMax: 104, free: true, dubbel: 2, namen: false, bank: [['bol', 1, 'koek', 1], ['croissant', 2, 'koek', 1], ['brood', 3, 'koek', 1], ['taart', 4, 'koek', 1], ['brood', 3, 'croissant', 2], ['taart', 4, 'croissant', 2], ['croissant', 2, 'bol', 1]].map(([a, n, b, m], i) => { const s = n + m; return { g: i, say: 'Hvor mange mynter koster det til sammen?', lead: `x:samenkoop#${a}-${n}-${b}-${m}`, r: mynt(s), x: [s === 6 ? 4 : s + 1, s === 2 ? 1 : s - 1].map(mynt) }; }) })], praat: 'Hva kan du si når det er tomt for brød?' },
    ],
  });

/* ================================================================ 14. 17. mai */
/** the parade: so many flags, drums and ice creams on each copy */
const TOG = { 2: ['4-2-3-0', '5-3-2-1', '3-1-4-2', '6-2-2-3', '4-3-3-4'], 3: ['5-2-4-5', '6-3-3-0', '4-2-6-1', '6-1-5-2', '5-4-3-3'] }, HVA = [['flagg', 'x:flagglite', 0], ['trommer', 'music/drum', 1], ['is', 'x:iskrem', 2]];
/** tell: a picture and six rings; the child counts in the parade and colours as many rings */
const tell = ({ lv, h, max }) => vrij((env) => { const c = TOG[lv][(nr(env) - 1) % 5].split('-').map(Number), o = K.sorted ? HVA.slice() : HVA, gap = 8, rh = Math.floor((h - 2 * gap) / 3);
  return { rows: 3, say: o.map(([w]) => `Hvor mange ${w} ser du i barnetoget?`), key: o.map(([w, , i]) => `${w}: ${c[i]} ringer`), words: [c.slice(0, 3).join('-')], html: `<div style="display:flex;flex-direction:column;gap:${gap}px;width:${V}px;flex-shrink:0">${o.map(([, q], i) => `<div style="display:flex;align-items:center;gap:10px;height:${rh}px">${K.num(i + 1 + env.first)}${cell(pic(q, rh - 12, rh - 12, K.again), `width:${rh + 20}px;height:${rh}px;padding:4px;background:${T.tealSoft};border-color:${T.tealSoft};flex-shrink:0`)}<div data-dk-box style="flex:1;height:${rh}px;display:flex;align-items:center;justify-content:space-evenly">${Array.from({ length: max }, () => K.RING(T.ink)).join('')}</div></div>`).join('')}</div>` }; });
const flaggArk = (h) => vrij(() => { const w = Math.min(450, Math.floor((h - 20) * 226 / 166)); return { html: `<div style="display:flex;align-items:center;justify-content:center;gap:26px;width:${V}px;height:${h}px;flex-shrink:0">${cell(pic('x:flagglite', 130, 130, K.again), 'width:150px;height:150px;padding:6px', 'data-vk-look="1"')}<div data-dk-box style="padding:4px">${FA.flaggUte(w)}</div></div>`, words: [], namen: 'Flagget i farger. Et flagg til å fargelegge.' }; });
const ITOG = [['barnetoget', 'm:barnetog'], ['flagget som heises', 'm:flaggheis'], ['is i parken', 'm:is17'], ['frokost med flagg på bordet', 'm:frokost17'], ['en bunad', 'x:bunad'], ['en trompet fra korpset', 'music/trumpet']], IKKE17 = [['en snømann', 'winter/snowman'], ['et juletre', 'm:juletre'], ['et påskeegg', 'easter/egg'], ['ei bilpute i bilen', 'x:bilstol'], ['akebakken', 'a:backe'], ['ei seng', 'around the house/bed']].filter((q) => !/bilpute/.test(q[0]));
p('K-528', 'barnetog', '17. mai: Vi går i barnetog',
  ['Hva hører til på 17. mai? Sett ring rundt fire ting. Fargelegg flagget.', 'Se på barnetoget. Tell, og fargelegg like mange ringer.', 'Tell i barnetoget, og fargelegg like mange ringer. Tegn deg selv i toget.'],
  'Fortelle hva vi gjør på 17. mai, kjenne flagget og telle i barnetoget.',
  {
    weten: 'Den 17. mai 1814 ble Grunnloven skrevet under på Eidsvoll. Derfor er 17. mai nasjonaldagen, «bursdagen til Grunnloven». Barna går i tog med flagg, og i mange tog er det korps.',
    letop: 'Alle kan feire 17. mai: med bunad, med festklær fra et annet land eller med vanlige klær.',
    lv: [
      { zo: 'Snakk om hva dere gjør på 17. mai. Barnet setter ring rundt fire bilder. Se så på det lille flagget: rødt i de fire rutene, et hvitt kors og et blått kors inni det hvite. Barnet fargelegger det store.', b: [alle({ need: 4, n: 8, cols: 4, h: 360, picMax: 120, say: 'Hva hører til på 17. mai?', ja: ITOG, nee: IKKE17 }), flaggArk(384)], key: 'Flagget: rødt i de fire rutene, hvitt kors, blått kors inni det hvite.', praat: 'Hva roper vi når vi går i toget? «Hipp hipp hurra!»' },
      { zo: 'Se på barnetoget sammen. Barnet finner alle flaggene, peker på ett om gangen og fargelegger én ring for hvert flagg. Så gjør det det samme med trommene og isen. Flagget som står foran ringene, telles ikke med.', b: [plaat({ p: (v) => 'x:barnetog#' + TOG[2][(v - 1) % 5], h: 390 }), tell({ lv: 2, h: 290, max: 6 })], praat: 'Hvem går i toget der vi bor?' },
      { zo: 'Barnet teller flagg, trommer og is i toget og fargelegger like mange ringer. Bildene foran ringene telles ikke med. I ruta tegner barnet seg selv i barnetoget.', b: [plaat({ p: (v) => 'x:barnetog#' + TOG[3][(v - 1) % 5], h: 290 }), tell({ lv: 3, h: 210, max: 6 }), teken({ h: 170 })], praat: 'Hva har du på deg på 17. mai? Hva vil du holde i hånda?' },
    ],
  }, { slug: 'constitution-day-parade', name: '17 May: The Children\'s Parade' });

/* ================================================================ 15. på vei mot skolen */
const VEI = [['en butikk', 'w:affar'], ['ei bru', 'n:brug'], ['et gangfelt', 'x:straatje'], ['en lekeplass', 'a:parken'], ['en bussholdeplass', 'm:busskilt'], ['ei kirke', 'w:kyrkan'], ['en bekk', 's:pays-riviere'], ['ei postkasse', 'x:postkasse'], ['trær', 'o:rep-arbre'], ['trafikklys', 'x:stoplicht#1']];
const VT = [{ ok: true, p: 's:tv-attend', say: 'Se på lyset, og se hva de gjør.', key: 'rødt lys: De venter' }, { ok: true, p: 's:tv-passagevert', say: 'Se på lyset, og se hva de gjør.', key: 'grønt lys: De går sammen med en voksen' }, { ok: true, p: 's:tv-trottoir', say: 'Se hvor de går.', key: 'på fortauet' }, { ok: true, p: 's:tv-regarde', say: 'De skal over veien. Se hva de gjør.', key: 'ser til begge sider' }, { ok: true, p: 'm:kryssfelt', say: 'Se på skiltet, og se hvem som er med.', key: 'gangfelt, med en voksen' }, { ok: true, p: 's:eq-gilet', say: 'Gruppa går langs veien. Se på klærne.', key: 'refleksvester, med en voksen' }];
const VN = [{ ok: false, p: 'x:uro-tv-rougecourt', say: 'Se på lyset, og se hva barnet gjør.', key: 'løper på rødt lys' }, { ok: false, p: 'x:uro-tv-entrevoitures', say: 'Barnet vil over veien. Se hvor det er.', key: 'mellom to biler: Ingen ser barnet' }, { ok: false, p: 'x:uro-tv-telephone', say: 'Se hva den som går over, ser på.', key: 'ser på telefonen og ikke på bilene' }, { ok: false, p: 'x:uro-eq-sombre', say: 'Barna går langs veien. Se på klærne.', key: 'ingen refleks i mørket' }];
p('K-977', 'skolevei', 'Vi øver på skoleveien',
  ['Fargelegg ringen under det du ser på skoleveien. Tegn det fineste.', 'Er dette trygt? Sett ring rundt tommel opp eller tommel ned.', 'Tegn veien fra hjemmet ditt til skolen. Sett en rød prikk der du må se deg godt for.'],
  'Bli kjent med veien til skolen og vite hvor jeg må se meg godt for.',
  {
    letop: 'Gå skoleveien sammen mange ganger før skolen begynner. Barn på samme alder er ulike, og det er de voksne som avgjør når et barn er klart til å gå uten følge. Er det ikke fortau, går vi på venstre side av veien, så vi ser bilene som kommer mot oss.',
    lv: [
      { zo: 'Gå veien sammen først, og se dere godt rundt. Barnet fargelegger ringen under det det ser. I ruta tegner barnet det fineste på veien. Vet ikke barnet hvor det skal gå på skole, bruker dere veien til barnehagen.', b: [eigen({ rijen: [{ lead: 'x:kijk', say: 'Hva ser du på veien?', o: VEI.slice(0, 5) }, { lead: 'x:kijk', say: 'Hva mer ser du?', o: VEI.slice(5) }], k: 4, h: 400, leadW: 90 }), teken({ h: 272 })], key: 'Alt er riktig: Alle skoleveier er forskjellige.', praat: 'Hvordan kommer barn til skolen her: Går de, sykler de, eller tar de skolebuss?' },
      { zo: 'Les setningen, og se på bildet sammen. Er det trygt slik?', b: [oordeel({ n: 4, h: 690, bank: VT.concat(VN) })], praat: 'Hvor går vi over veien? Hvorfor akkurat der?' },
      { zo: 'Nede til venstre er et hus, oppe til høyre er skolen. Barnet tegner veien imellom. Bildene nederst er ting barnet kan tegne langs veien. Sett en rød prikk sammen der barnet må se seg godt for.', b: [Z.route({ h: 690, a: 'x:hus#rod', b: 'm:skolen', wat: VEI })], key: 'Alle veier er forskjellige. Snakk om de røde prikkene: Hva gjør du der?', praat: 'Hvem kan du gå sammen med?' },
    ],
  });

const ROM = { klasse: ['klasserommet', 's:salle-classe'], garderobe: ['garderoben', 'x:garderobe'], do: ['toalettet', 's:salle-toilettes'], bibliotek: ['biblioteket', 's:salle-biblio'], gym: ['gymsalen', 'x:gymsal'], ute: ['skolegården', 'x:skolegaard'], sfo: ['SFO', 'x:sforom'] };
const RSP = [['garderobe', 'Hvor henger du jakka?', ['ei jakke', 'x:boblejakke']], ['do', 'Hvor går du når du må tisse?', ['en dorull', 'x:dorull']], ['bibliotek', 'Hvor låner du ei bok?', ['mange bøker', 'x:bokstabel']], ['gym', 'Hvor hopper og klatrer du inne?', ['turnringer', 'x:turnringer']], ['ute', 'Hvor er du i friminuttet?', ['ei huske', 'x:keus#schommel']], ['sfo', 'Hvor spiller du spill når skoledagen er slutt?', ['et spill', 'toys/dice']], ['klasse', 'Hvor lærer du bokstaver?', ['en blyant og ei bok', 'x:skrive']]];

const RSK = Object.keys(ROM), romx = (k) => RSK.filter((q) => q !== k && !(k === 'gym' && q === 'ute') && !(k === 'ute' && ['gym', 'sfo'].includes(q)) && !(k === 'bibliotek' && ['klasse', 'sfo'].includes(q)) && !(k === 'sfo' && q === 'klasse') && !(k === 'klasse' && ['bibliotek', 'sfo'].includes(q))).map((q) => ROM[q]);
const romMellom = (r, i) => ({ say: `Se på gangen. Hva er mellom ${ROM[r[i - 1]][0]} og ${ROM[r[i + 1]][0]}?`, r: r[i], x: RSK.filter((q) => q !== 'ute' && q !== r[i - 1] && q !== r[i + 1]) }), romGaa = (r, i, st) => ({ say: `Sett fingeren på ${ROM[r[i]][0]}. Gå ${st === 1 ? 'én dør' : 'to dører'} videre dit pila peker. Hvor er du?`, r: r[i + st], x: RSK.filter((q) => q !== 'ute' && q !== r[i]) });
p('K-812', 'skolerom', 'Rommene på skolen',
  ['Hvor på skolen er det? Lytt, og sett ring rundt stedet.', 'Hva hører til hvor? Tegn en strek fra tingen til rommet.', 'Se på gangen. Finn riktig rom, og sett ring rundt det. Tegn rommet du vil se først.'],
  'Kjenne igjen rommene på en skole og vite hva vi gjør i hvert av dem.',
  {
    weten: 'Avtal et besøk på skolen, og ta bilder av rommene der. Bruk bildene til å lage deres eget kart. Rommene er ikke like på alle skoler.',
    lv: [
      { zo: 'Les spørsmålet, og se på de tre stedene. Barnet setter ring rundt stedet der vi gjør det.', b: [kies({ n: 4, k: 3, h: 690, picMax: 160, free: true, bank: RSP.map(([k, say]) => ({ g: k, say, r: ROM[k], x: romx(k) })) })], praat: 'Hvilket av rommene har vi i barnehagen også?' },
      { zo: 'Si navnet på tingene til venstre. Hvor på skolen bruker vi dem? Barnet tegner en strek.', b: [lijn({ n: 5, h: 700, picMax: 118, noem: true, paren: RSP.map(([k, , l]) => ({ say: `${K.cap(l[0])}: Hvor på skolen bruker vi dette?`, l, r: ROM[k] })) })], praat: 'Hva tror du vi har med i sekken på skolen?' },
      { zo: 'Øverst er gangen på en skole. Vi ser inn i fem rom. Pila viser hvilken vei vi går. Barnet finner rommet. I ruta tegner barnet rommet det har lyst til å se først.', b: [Z.straat({ geb: Object.fromEntries(['garderobe', 'do', 'bibliotek', 'gym', 'klasse', 'sfo'].map((k) => [k, ROM[k]])), k: 5, n: 2, h: 450, hs: 146, gang: true, vragen: (r, rng) => rng.shuffle([romMellom(r, 1 + rng.int(0, 2)), romGaa(r, rng.int(0, 2), 2)]) }), teken({ h: 236 })], praat: 'Hvem kan du spørre når du ikke finner fram?' },
    ],
  });

const HJ = { laerer: ['læreren', 'x:time#abc'], vakt: ['vaktmesteren', 'x:concierge'], helse: ['helsesykepleieren', 's:qui-infirmiere'], renhold: ['renholderen', 's:qui-entretien'], sfo: ['en voksen på SFO', 'x:sfovoksen'], rektor: ['rektoren', 's:qui-directeur'] };
const HSP = [['laerer', 'Hvem lærer deg bokstavene?', ['bokstaver', 'x:bokstavkort']], ['vakt', 'Hvem reparerer døra når den er i stykker?', ['verktøy', 'tools/hammer']], ['helse', 'Hvem snakker med deg om kropp og helse og kan sette vaksiner?', ['et plaster', 'x:plaster']], ['renhold', 'Hvem har som jobb å vaske gulvene?', ['en mopp', 'x:mopp']], ['sfo', 'Hvem er sammen med deg når skoledagen er slutt?', ['et spill', 'toys/dice']], ['rektor', 'Hvem er leder for hele skolen og sitter på kontoret?', ['en datamaskin', 'w:laptop']]];
p('K-725', 'skolefolk', 'Hvem møter jeg på skolen?',
  ['Hvem gjør dette på skolen? Lytt, og sett ring rundt den voksne.', 'Hvem bruker hva på jobben? Tegn en strek.', 'Hva kan du si til de voksne på skolen? Sett ring rundt 1, 2 eller 3. Tegn deg.'],
  'Vite hvem som arbeider på en skole, og hvordan jeg kan be om hjelp.',
  {
    weten: 'Spør skolen om et bilde av læreren og de voksne på SFO, og heng dem opp. Et kjent ansikt gjør den første dagen lettere.',
    lv: [
      { zo: 'Si navnet på de voksne på bildene først. Les så spørsmålet. Barnet setter ring rundt den som har dette som jobb.', b: [kies({ n: 4, k: 3, h: 690, picMax: 160, free: true, bank: HSP.map(([k, say]) => ({ g: k, say, r: HJ[k], x: Object.keys(HJ).filter((q) => q !== k && !(k === 'sfo' && q === 'laerer') && !(k === 'laerer' && q === 'sfo') && !(k === 'renhold' && q === 'vakt') && !(k === 'vakt' && q === 'renhold')).map((q) => HJ[q]) })) })], praat: 'Hvem har de samme jobbene i barnehagen vår?' },
      { zo: 'Se på tingene til høyre. Hvem trenger dem på jobben? Barnet tegner en strek.', b: [lijn({ n: 5, h: 700, picMax: 104, noem: true, paren: HSP.map(([k, , r]) => ({ say: `Hva bruker ${HJ[k][0]} på jobben?`, l: HJ[k], r })) })], praat: 'Hvilken av jobbene vil du prøve en dag?' },
      { zo: 'Les det som hender, og les så de tre setningene. Hvilken hjelper deg? I ruta tegner barnet seg selv sammen med en voksen på skolen.', b: [hoor({ n: 3, h: 450, leadW: 170, bank: [
        { v: 'Du finner ikke klasserommet.', lead: 's:couloir', r: 'Unnskyld, kan du vise meg veien?', x: ['Jeg setter meg og sier ingenting.', 'Jeg går hjem igjen alene.', 'Jeg roper til noen åpner ei dør.'] }, { v: 'Du må på do midt i timen.', lead: 's:salle-toilettes', r: 'Kan jeg gå på do?', x: ['Jeg venter til skoledagen er slutt.', 'Jeg går ut uten å si noe.', 'Jeg spør en av de andre barna om lov.'] },
        { v: 'Du har falt i skolegården.', lead: 's:genou', r: 'Jeg har slått meg. Kan du hjelpe meg?', x: ['Jeg sier at det ikke gjør vondt.', 'Jeg gjemmer meg bak et tre.', 'Jeg blir sint på den som er nærmest.'] }, { v: 'Du er alene i friminuttet.', lead: 'a:ensam', r: 'Kan du hjelpe meg å finne noen?', x: ['Jeg sier at jeg aldri vil leke mer.', 'Jeg tar ballen fra de andre.', 'Jeg går ut av skolegården.'] }, { v: 'Noe i timen er vanskelig.', lead: 'm:tenk', r: 'Kan du forklare det en gang til?', x: ['Jeg river i stykker arket.', 'Jeg later som jeg har skjønt det.', 'Jeg skriver av den som sitter ved siden av.'] },
      ] }), teken({ h: 226 })], praat: 'Øv på setningen med vanlig stemme. Hva svarer den voksne?' },
    ],
  });

const SKO = [{ t: ['bokstaver på tavla', 'x:time#abc'], say: 'Læreren viser oss bokstavene.' }, { t: ['tall på tavla', 'x:time#tall'], say: 'Læreren viser oss tallene.' }, { t: ['klokka som ringer', 'x:klokke'], say: 'Det ringer, og vi går inn til timen.' }, { t: ['rekke opp hånda i timen', 's:doigtleve'], say: 'Vi har time og rekker opp hånda.' }];
const SFO = [{ t: ['spill på teppet', 'x:sforom'], say: 'Alle timene er slutt. Vi spiller spill.' }, { t: ['mat om ettermiddagen', 's:sab-gouter'], say: 'Vi får litt mat om ettermiddagen.' }, { t: ['tegne det jeg vil', 's:du-dessin'], say: 'I dag velger jeg selv hva jeg vil tegne, til mamma henter meg.' }, { t: ['bygge med klosser', 'a:bygger'], say: 'Skoledagen er over. Vi bygger med klosser.' }];
const BEG = [{ t: ['leke ute', 'a:leker'], say: 'Vi leker ute sammen.' }, { t: ['vaske hendene', 'a:tvatta#1'], say: 'Vi vasker hendene før vi spiser.' }, { t: ['hjelpe en venn', 'a:hjalpupp'], say: 'Vi hjelper hverandre.' }, { t: ['si hei', 'a:hej'], say: 'Vi sier hei til hverandre.' }];
const DAG = [['gå hjemmefra med sekken', 'x:klokke'], ['ha time', 'x:time#abc'], ['være på SFO', 'x:sforom'], ['komme hjem', 'n:lopen']];
const SANT = [['På SFO kan jeg ofte velge hva jeg vil leke med.', true], ['I timen rekker jeg opp hånda når jeg vil si noe.', true], ['SFO er åpent før og etter skoletimene.', true], ['I friminuttet går vi ut i skolegården.', true], ['Noen barn går på SFO, og noen går hjem etter timene.', true], ['Jeg kan spørre en voksen når jeg ikke finner fram.', true], ['Alle må kunne lese før de begynner på skolen.', false], ['På SFO er det ingen voksne.', false], ['Skolen begynner når det er kveld.', false], ['På skolen har vi aldri friminutt.', false], ['På SFO må alle sitte stille hele dagen.', false]].map(([t, ok]) => ({ t, ok }));
p('K-559', 'skolesfo', 'Skole og SFO: Hva gjør vi hvor?',
  ['Er det i skoletimen eller på SFO? Lytt, og fargelegg riktig ring.', 'I skoletimen, på SFO eller begge steder? Fargelegg riktig ring.', 'Stemmer det? Lytt, og sett ring rundt tommelen. Skriv så 1, 2, 3 og 4.'],
  'Vite hva vi gjør i skoletimene, og hva vi gjør på SFO etter timene.',
  {
    weten: 'SFO er et frivillig tilbud før og etter skoletid for barn på 1. til 4. trinn. På 1., 2. og 3. trinn er 12 timer i uka gratis. Ikke alle barn går på SFO; noen går hjem når timene er slutt. I Oslo heter det Aktivitetsskolen.',
    lv: [
      { zo: 'Se på bildene øverst: til venstre skolen, der vi har timer, til høyre SFO, der vi er etter timene. Les setningen. Hvor er det?', b: [tabel({ n: 4, h: 690, headH: 128, colPx: 104, leadW: 200, kop: [['skole', 'i skoletimen', 'm:skolen'], ['sfo', 'på SFO', 'x:sforom']], bak: [SKO, SFO.slice(1)] })], praat: 'Hva har vi i barnehagen som de også har på SFO?' },
      { zo: 'Bildet i midten er for det vi gjør begge steder. Les setningen. La barnet fortelle hvorfor det velger ringen.', b: [tabel({ n: 6, h: 690, headH: 128, colPx: 92, leadW: 150, kop: [['skole', 'i skoletimen', 'm:skolen'], ['begge', 'begge steder', 'x:skolebegge'], ['sfo', 'på SFO', 'x:sforom']], bak: [SKO, BEG, SFO.slice(1)] })], praat: 'Hva har du lyst til å gjøre etter timene?' },
      { zo: 'Les setningen. Barnet setter ring rundt tommel opp eller tommel ned og forteller hvorfor. Nederst skriver barnet tallene til dagen: Først kommer barna til skolen, så er det time, så SFO, og til slutt går de hjem.', b: [klopt({ n: 5, h: 480, bank: SANT }), orde({ cols: 4, h: 200, nr: true, rijen: [DAG.map(([w, q]) => ({ w, p: q })).map((q, i) => (i === 0 ? { w: 'komme til skolen', p: q.p } : q))] })], praat: 'Hvordan er dagen i barnehagen? Hva kommer først, og hva kommer sist?' },
    ],
  }, { slug: 'school-and-after-school', name: 'School and After-School: What Happens Where?' });

const KAN = [['ta på meg jakka selv', 'a:kladerpa'], ['klippe med saks', 's:act-coupe'], ['sykle', 'a:cyklar'], ['pusse tennene', 'a:borsta'], ['helle i et glass', 'a:haller'], ['rydde', 's:range-caisse'], ['hoppe tau', 'a:mRep'], ['være i vannet med en voksen', 'o:brassards'], ['dekke bordet', 's:metlatable'], ['bygge et tårn', 'a:bygga'], ['gå på en bjelke', 'w:balansera'], ['ta imot en ball', 'w:fanga']];
p('K-705', 'kan', 'Dette kan jeg! Og det øver jeg på',
  ['Får du det til, eller øver du på det? Fargelegg én ring.', 'Alene, med hjelp, eller øver du? Fargelegg én ring.', 'Tegn deg før og nå. Fargelegg ringen under én ting du vil lære.'],
  'Fortelle med stolthet hva jeg kan, og hva jeg har lyst til å lære.',
  {
    letop: 'Her er det ikke noe riktig svar. Barn lærer i sin egen takt. Sammenlign aldri to barn; si heller: «Husker du hvordan det var i høst?»',
    lv: [
      { zo: 'Snakk om hvert bilde. Ringen under det glade ansiktet betyr «det får jeg til». Ringen under planten betyr «det vokser, jeg øver».', b: [proef({ n: 4, h: 690, headH: 104, leadW: 220, keer: ['x:kijk'], kop: [['det får jeg til', 'w:hallermed'], ['det øver jeg på', 'o:planta']], bank: KAN })], praat: 'Hvem lærte deg det?' },
      { zo: 'Nå er det tre ringer: Det glade ansiktet betyr «det får jeg til alene», bildet med den voksne betyr «med hjelp», og planten betyr «det øver jeg på».', b: [proef({ n: 5, h: 690, headH: 96, leadW: 190, keer: ['x:kijk'], kop: [['det får jeg til alene', 'w:hallermed'], ['med hjelp', 'o:ico-avec'], ['det øver jeg på', 'o:planta']], bank: KAN })], praat: 'Hva vil du lære før sommeren? Hvem kan hjelpe deg?' },
      { zo: 'Se på gamle bilder, eller spør hjemme: Hva kunne ikke barnet i fjor? I ruta med babyen tegner barnet seg selv før, i den andre ruta seg selv nå. Nederst velger barnet én ting det vil lære, og fargelegger ringen under.', b: [teken({ n: 2, h: 440, bij: ['o:ico-bebe', 'o:ico-aujourdhui'] }), eigen({ rijen: [{ lead: 'o:planta', say: 'Hva har du lyst til å lære?', o: KAN }], k: 4, h: 230 })], key: 'Alt er riktig.', praat: 'Hvordan kjennes det når du får til noe for første gang?' },
    ],
  });

/* ================================================================ 16. jeg gleder meg, og takk for barnehagetida */
const GLED = [['nye venner', 'a:hej'], ['skolesekken', 'accessories/backpack'], ['friminuttet', 'x:skolegaard'], ['å lære å lese', 'a:lashorna'], ['å lære tall', 'x:time#tall'], ['gymsalen', 'x:gymsal'], ['biblioteket', 's:salle-biblio'], ['SFO', 'x:sforom'], ['å tegne og male', 'o:ac-peinture'], ['å synge', 'a:sjunger']];
const LURER = [['hvor toalettet er', 's:salle-toilettes'], ['hvem læreren er', 'x:time#abc'], ['hva jeg skal ha i matboksen', 'w:matlada'], ['hvor jeg henger jakka', 'x:garderobe'], ['hvordan jeg kommer til skolen', 's:tv-trottoir'], ['hvem jeg kan leke med', 'a:ser']];
p('K-589', 'gledermeg', 'Jeg gleder meg, og jeg lurer på',
  ['Hva gleder du deg til på skolen? Fargelegg ringene under det. Tegn det beste.', 'Hva gleder du deg til? Hva lurer du på? Fargelegg ringene. Tegn noe du lurer på.', 'Skriv navnet ditt. Hva lurer du på? Fargelegg ringen. Tegn en hilsen til skolen.'],
  'Fortelle hva jeg gleder meg til på skolen, og stille et spørsmål om den.',
  {
    letop: 'Det er greit å grue seg også. Si: «Mange både gleder seg og gruer seg.» Ikke lov at alt blir gøy, men fortell hvem som hjelper.',
    lv: [
      { zo: 'Se på bildene sammen. Barnet fargelegger ringen under alt det gleder seg til, så mange det vil. I ruta tegner barnet det det gleder seg mest til.', b: [eigen({ rijen: [{ lead: 'm:skolen', say: 'Hva gleder du deg til?', o: GLED.slice(0, 5) }, { lead: 'm:skolen', say: 'Hva mer gleder du deg til?', o: GLED.slice(5) }], k: 4, h: 360 }), teken({ h: 310 })], key: 'Alt er riktig. Skriv ned det barnet forteller.', praat: 'Hvem kjenner du som går på skolen?' },
      { zo: 'Først fargelegger barnet ringen under det det gleder seg til. I raden med spørsmålstegnet fargelegger det ringen under det det lurer på. I ruta tegner barnet spørsmålet sitt; en voksen skriver det ned.', b: [eigen({ rijen: [{ lead: 'm:skolen', say: 'Hva gleder du deg til?', o: GLED }, { lead: 'o:ico-pense', say: 'Hva lurer du på?', o: LURER }], k: 4, h: 360 }), teken({ h: 310, bij: ['o:ico-pense'] })], key: 'Alt er riktig. Samle spørsmålene, og finn svarene sammen.', praat: 'Hvem kan svare på det du lurer på?' },
      { zo: 'Barnet skriver navnet sitt, så godt det vil. Så velger det noe det lurer på. I ruta tegner barnet en hilsen til skolen, og en voksen skriver spørsmålet barnet sier. Send arkene til skolen når foreldrene har sagt ja.', b: [Z.naam({ h: 96, p: 'o:ico-moi' }), eigen({ rijen: [{ lead: 'o:ico-pense', say: 'Hva lurer du på?', o: LURER }], k: 4, h: 190 }), teken({ h: 380, bij: ['m:skolen'] })], key: 'Alt er riktig. Heng opp svarene når skolen har svart.', praat: 'Hva kan de store barna fortelle oss?' },
    ],
  }, { slug: 'looking-forward-to-school', name: 'Looking Forward to School' });

/* minner: which frames on which copy; every frame has its small sign, and the adult reads what goes into it */
const MINNE = { sted: ['o:rep-arbre', 'det beste stedet i barnehagen'], venn: ['o:ico-avec', 'noen jeg er glad i her'], laert: ['o:planta', 'noe jeg har lært'], lek: ['toys/ball', 'den fineste leken'], tur: ['a:gaut', 'en tur vi var på'], mat: ['o:couvert', 'noe godt vi spiste'], sang: ['music/note', 'en sang vi sang'], haand: ['o:bj-main', 'et avtrykk av hånda mi'] };
const RAMME = { 1: [['sted', 'venn'], ['lek', 'venn'], ['tur', 'laert'], ['sted', 'sang'], ['mat', 'venn']], 2: [['sted', 'venn', 'laert'], ['lek', 'venn', 'tur'], ['sang', 'sted', 'laert'], ['tur', 'mat', 'venn'], ['lek', 'laert', 'sted']], 3: [['sted', 'venn', 'laert', 'haand'], ['lek', 'tur', 'venn', 'haand'], ['mat', 'sted', 'laert', 'haand'], ['sang', 'venn', 'tur', 'haand'], ['laert', 'lek', 'sted', 'haand']] };
const rammer = ({ lv, h }) => vrij((env) => { const L = RAMME[lv][(nr(env) - 1) % 5], c = lv === 3 ? 2 : 1, rw = Math.ceil(L.length / c), g = 12, w = Math.floor((V - (c - 1) * g) / c), rh = Math.floor((h - (rw - 1) * g) / rw);
  return { rows: L.length, words: [L.join('+')], say: L.map((k) => `Tegn ${MINNE[k][1]}.`.replace('Tegn et avtrykk av hånda mi', 'Lag et avtrykk av hånda di').replace('jeg er glad i', 'du er glad i').replace('jeg har lært', 'du har lært').replace('vi var på', 'vi var på').replace('vi spiste', 'vi spiste')), html: `<div style="display:grid;grid-template-columns:repeat(${c},${w}px);gap:${g}px;width:${V}px;flex-shrink:0">${L.map((k, i) => `<div class="vk-draw" data-dk-box data-vk-draw="1" style="position:relative;width:${w}px;height:${rh}px"><div style="position:absolute;left:8px;top:8px;display:flex;align-items:center;gap:8px">${K.num(i + 1 + env.first)}${pic(MINNE[k][0], 66, 58, K.again)}</div></div>`).join('')}</div>` }; });
p('K-590', 'takk', 'Takk for barnehagetida: minnearket mitt',
  ['Lytt til hva du skal tegne i hver ramme. Bildet i hjørnet hjelper deg.', 'Tre minner: Lytt, og tegn i hver ramme. Bildet i hjørnet hjelper deg.', 'Lytt, og tegn i tre rammer. Lag et avtrykk av hånda i den siste.'],
  'Huske og fortelle om tida i barnehagen og ta avskjed på en god måte.',
  {
    letop: 'Avskjed er både fint og trist. Noen barn flytter, eller har gått her bare en kort stund; deres minner teller like mye.',
    lv: [
      { zo: 'Se på bilder fra året først. Les hva barnet skal tegne i hver ramme. Skriv ordene til barnet under tegningen, akkurat slik barnet sier dem.', b: [rammer({ lv: 1, h: 690 })], key: 'Alt er riktig. Ta vare på arket i permen til barnet.', praat: 'Hva var gøy? Hva var vanskelig i starten?' },
      { zo: 'Les hva barnet skal tegne i hver ramme, én om gangen; bruk gjerne tre dager. Skriv ordene til barnet ved tegningen.', b: [rammer({ lv: 2, h: 690 })], key: 'Alt er riktig. Ta vare på arket i permen til barnet.', praat: 'Hvem har du lyst til å si takk til?' },
      { zo: 'Les hva barnet skal tegne i de tre første rammene. I den siste maler dere hånda til barnet og trykker den på arket, eller tegner rundt den. Skriv dato og ordene til barnet.', b: [rammer({ lv: 3, h: 690 })], key: 'Alt er riktig. Ta vare på arket i permen til barnet.', praat: 'Hva vil du fortelle til barna som begynner i barnehagen til høsten?' },
    ],
  }, { slug: 'goodbye-kindergarten', name: 'Goodbye, Kindergarten: My Memory Page' });

module.exports = LIST;
