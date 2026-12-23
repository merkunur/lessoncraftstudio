/**
 * _nl-world-k-mens-d.js: the Dutch groep 2 pages of batch nl-world-k, mens en maatschappij, part d: onze buurt, op reis.
 */
'use strict';
const K = require('./_nl-world-k-kit.js'), Z = require('./_nl-world-k-blok.js'), MY = require('./_nl-world-k-art.js');
const { kies, tabel, oordeel, klopt, hoor, orde, alle, lijn, eigen, proef, teken, vrij, wissel, plaat, add, wOf, pic, cell, V, cap } = K;
const LIST = [], { D } = require('../../../data/sach/nl-world-k.js');
add(D);
const p = (id, mode, title, lv, doel, spec, nieuw) => LIST.push({ id, mode, title, lv, doel, spec: { doel, ...spec }, ...(nieuw ? { nieuw } : {}) });

/* ================================================================ 9. onze buurt */
const GEBOUW = { school: ['de school', 'n:school'], winkel: ['de supermarkt', 'n:supermarkt'], bieb: ['de bibliotheek', 'n:bieb'], dokter: ['de huisarts', 'n:huisarts'], stadhuis: ['het gemeentehuis', 'n:gemeentehuis'], kerk: ['de kerk', 'n:kerktoren'], molen: ['de molen', 'n:korenmolen'], bakker: ['de bakker', 'o:ville-boulangerie'], flat: ['de flat', 'o:hab-tour'] };
const tussen = (r, i) => ({ say: `Wat staat er tussen ${GEBOUW[r[i - 1]][0]} en ${GEBOUW[r[i + 1]][0]}?`, r: r[i] });
const loop = (r, i, st) => ({ say: `Zet je vinger op ${GEBOUW[r[i]][0]}. Loop ${st === 1 ? 'één gebouw' : st === 2 ? 'twee gebouwen' : 'drie gebouwen'} verder, de kant op van de pijl. Waar ben je?`, r: r[i + st] });
p('K-723', 'buurt', 'Een kaart van onze buurt: wat staat waar?',
  ['Kijk naar de straat. Wat staat ertussen? Omcirkel het.', 'Loop met je vinger door de straat. Waar kom je uit? Omcirkel het.', 'Loop met je vinger door de straat. Teken daarna jouw eigen straat.'],
  'De weg vinden op een eenvoudige kaart van een straat of een buurt.',
  {
    weten: 'Maak een wandeling door de buurt en bouw daarna samen de straat na met dozen en blokken. Daarna is een kaart geen puzzel meer, maar iets wat je herkent.',
    lv: [
      { zo: 'Bekijk eerst samen de straat en noem de gebouwen. Het kind legt bij elke vraag een vinger op de twee gebouwen die je noemt.', b: [Z.straat({ geb: GEBOUW, k: 5, n: 3, h: 690, hs: 190, vragen: (r, rng) => rng.shuffle([1, 2, 3]).map((i) => tussen(r, i)) })], praat: 'Wat staat er naast onze school?' },
      { zo: 'Bekijk samen de straat. Rechts staat een pijl: die kant lopen we op. Het kind zet een vinger op het eerste gebouw en telt hardop de stappen.', b: [Z.straat({ geb: GEBOUW, k: 6, n: 4, h: 700, hs: 170, vragen: (r, rng) => rng.shuffle([loop(r, 0, 2), loop(r, 1, 3), loop(r, 2, 1), loop(r, 3, 2)]) })], praat: 'Hoeveel huizen staan er tussen jouw huis en de hoek?' },
      { zo: 'Boven loopt het kind met een vinger door de straat. In het vak tekent het de eigen straat, met het eigen huis en wat er in de buurt staat.', b: [Z.straat({ geb: GEBOUW, k: 6, n: 2, h: 400, hs: 150, vragen: (r, rng) => rng.shuffle([rng.shuffle([loop(r, 0, 3), loop(r, 2, 3), loop(r, 1, 2)])[0], tussen(r, 3)]) }), teken({ h: 276 })], praat: 'Wat zou jij in onze buurt erbij willen bouwen?' },
    ],
  });

const gev = (n) => [`het huis met nummer ${n}`, 'x:gevel#' + n], GW = { 1: 'één', 2: 'twee', 3: 'drie', 4: 'vier', 5: 'vijf', 6: 'zes', 7: 'zeven', 8: 'acht', 9: 'negen', 10: 'tien', 11: 'elf', 12: 'twaalf' };
p('K-983', 'adres', 'Mijn adres: waar woon ik?',
  ['Luister naar het huisnummer. Welk huis is het? Omcirkel het.', 'Zet de huizen op volgorde, van het kleinste naar het grootste nummer.', 'Een brief aan jou! Vul samen je naam en adres in. Teken je voordeur.'],
  'Vertellen in welke straat, op welk nummer en in welke plaats je woont.',
  {
    letop: 'Bewaar een ingevuld blad binnen de klas of geef het mee naar huis: een adres is privé. Woont een kind op twee plekken, dan heeft het twee adressen.',
    lv: [
      { zo: 'Lees het nummer voor. Het kind zoekt het huis met dat nummer naast de deur.', b: [kies({ n: 4, k: 3, h: 690, picMax: 150, free: true, namen: false, bank: [[3, 8, 5], [6, 9, 4], [7, 1, 2], [9, 6, 8], [4, 7, 1], [5, 2, 3], [8, 3, 6], [2, 5, 7]].map(([n, a, b], i) => ({ g: i, say: `De brief is voor nummer ${GW[n]}. Welk huis is dat?`, r: gev(n), x: [gev(a), gev(b)] })) })], praat: 'Welk nummer staat er bij jullie op de deur?' },
      { zo: 'Lees samen de nummers. In een echte straat staan de even nummers vaak aan de ene kant en de oneven nummers aan de andere kant. Het kind schrijft 1 bij het kleinste nummer.', b: [orde({ cols: 2, h: 690, rijen: [[3, 5, 7, 9], [2, 4, 6, 8], [1, 4, 8, 12], [5, 6, 9, 11], [2, 7, 10, 12]].map((l) => l.map((n) => ({ w: 'nummer ' + n, p: 'x:gevel#' + n }))) })], praat: 'Hoe weet de postbode waar jouw brief naartoe moet?' },
      { zo: 'Het kind noemt de naam, de straat met het nummer en de plaats. Schrijf het op de lijnen; wat het kind zelf kan schrijven, schrijft het zelf. Onder tekent het de eigen voordeur met het nummer erbij.', b: [kies({ n: 1, k: 4, h: 170, picMax: 120, free: true, namen: false, bank: [[12, 2, 11, 10], [10, 1, 12, 11], [11, 1, 10, 12], [9, 6, 10, 8], [12, 10, 2, 11]].map(([n, ...x], i) => ({ g: i, say: `Welk huis heeft nummer ${GW[n]}?`, r: gev(n), x: x.map(gev) })) }), Z.regels({ h: 240, rijen: ['o:ico-moi', 'n:rijtjeshuis', 'n:kerktoren'] }), teken({ h: 256 })], key: 'Op de lijnen: naam, straat en huisnummer, plaats. Oefen het adres als een versje.', praat: 'Waarom is het handig om je adres uit je hoofd te kennen?' },
    ],
  });

const VH = ['inpakken', 'de verhuiswagen rijdt', 'aankomen bij het nieuwe huis', 'mijn nieuwe kamer'];
const vh = (l, v) => l.map((i) => ({ w: VH[i - 1], p: `x:verhuis#${i}${v}` }));
const MEE = [['mijn beer', 'toys/teddy_bear'], ['mijn bed', 'around the house/bed'], ['mijn boeken', 'o:livres'], ['mijn fiets', 'vehicles/bicycle'], ['de kat', 'pets/cat'], ['mijn blokken', 'toys/blocks'], ['een stoel', 'classroom/chair']], BLIJFT = [['het huis', 'n:rijtjeshuis'], ['de boom op straat', 'o:rep-arbre'], ['de school', 'n:school'], ['de speeltuin', 'o:ville-parc'], ['de brievenbus', 'n:brievenbus'], ['de lantaarnpaal', 'n:lantaarn']];
const VOEL = [['blij', 'emotions/happy'], ['verdrietig', 'emotions/sad'], ['bang', 'emotions/scared'], ['boos', 'emotions/angry'], ['verbaasd', 'emotions/surprised']];
p('K-305', 'verhuizen', 'Verhuizen: een nieuw huis, een nieuwe buurt',
  ['Wat gebeurt er eerst? Schrijf 1, 2 en 3. Omcirkel wat er meegaat.', 'Schrijf 1, 2, 3 en 4. Omcirkel wat er meegaat in de verhuiswagen.', 'Schrijf 1 tot en met 5. Hoe voelt dat? Kleur het. Teken je oude en je nieuwe huis.'],
  'Weten wat er bij verhuizen gebeurt en vertellen hoe dat kan voelen.',
  {
    letop: 'Mensen verhuizen om allerlei redenen: een groter huis, werk, ouders die uit elkaar gaan, of omdat het ergens niet veilig was. Vraag niet door naar de reden. Laat een kind dat verhuisd is alleen vertellen als het dat wil.',
    lv: [
      { zo: 'Vertel het verhaal: een kind pakt in, rijdt naar het nieuwe huis en komt aan. Het kind schrijft de nummers. Onderaan omcirkelt het wat er in de verhuiswagen mee kan.', b: [orde({ cols: 3, h: 230, nr: true, rijen: [vh([1, 2, 3], 0), vh([1, 3, 4], 3), vh([2, 3, 4], 5), vh([1, 2, 4], 1), vh([1, 2, 3], 6)] }), alle({ need: 3, n: 6, cols: 3, h: 450, vol: true, picMax: 170, say: 'Wat gaat er mee in de verhuiswagen?', ja: MEE.filter((q) => q[0] !== 'de kat'), nee: BLIJFT })], praat: 'Wat zou jij het eerst inpakken?' },
      { zo: 'Het kind zet het hele verhaal op volgorde. Daarna omcirkelt het wat er kan worden meegenomen. De rest blijft in de oude straat staan.', b: [orde({ cols: 4, h: 220, nr: true, rijen: [0, 3, 5, 1, 7].map((v) => vh([1, 2, 3, 4], v)) }), alle({ need: 5, n: 10, cols: 5, h: 450, vol: true, picMax: 120, say: 'Wat gaat er mee in de verhuiswagen?', ja: MEE.filter((q) => q[0] !== 'de kat'), nee: BLIJFT })], praat: 'De kat gaat ook mee. Hoe neem je een kat veilig mee?' },
      { zo: 'Boven zet het kind het hele verhaal op volgorde, tot het buiten speelt met nieuwe buurkinderen. Lees dan de vraag voor: het mogen ook twee gevoelens zijn. In het vak tekent het links wat je achterlaat en rechts wat er nieuw is.', b: [orde({ cols: 5, h: 190, nr: true, rijen: [2, 4, 6, 0, 5].map((v) => vh([1, 2, 3, 4], v).concat([{ w: 'spelen met de nieuwe buurkinderen', p: 'a:leker' }])) }), eigen({ rijen: [{ lead: 'x:verhuis#10', say: 'Je pakt alles in. Hoe voelt dat?', o: VOEL }, { lead: 'x:verhuis#33', say: 'Je ziet je nieuwe huis. Hoe voelt dat?', o: VOEL }, { lead: 'x:verhuis#45', say: 'De eerste nacht in je nieuwe kamer. Hoe voelt dat?', o: VOEL }, { lead: 'o:bj-main', say: 'Je zegt je vrienden gedag. Hoe voelt dat?', o: VOEL }], n: 1, k: 5, h: 180, leadW: 120 }), teken({ n: 2, h: 290, bij: ['x:oudhuis', 'x:nieuwhuis'] })], key: 'Alle gevoelens zijn goed.', praat: 'Hoe kunnen wij een nieuw kind in de groep welkom heten?' },
    ],
  }, { slug: 'moving-house', name: 'Moving to a New House' });

const STADQ = [['een hoge flat', 'o:hab-tour'], ['een metro', 'o:metro'], ['een tram', 'x:tram'], ['veel verkeerslichten', 'x:stoplicht#1'], ['een groot station', 'n:station'], ['een parkeergarage', 'x:parkeergarage']];
const LANDQ = [['een boerderij', 'o:hab-ferme'], ['een koe in de wei', 'x:koewei'], ['een trekker', 'vehicles/tractor'], ['een kudde schapen', 'farm animals/sheep'], ['een veld met graan', 'x:graanveld'], ['een molen in de polder', 'n:poldermolen']];
const BEIDE = [['een fiets', 'vehicles/bicycle'], ['een boom', 'o:rep-arbre'], ['een hond', 'pets/dog'], ['een school', 'n:school'], ['een brievenbus', 'n:brievenbus'], ['een auto', 'vehicles/car']];
p('K-777', 'stadenland', 'In de stad of op het platteland?',
  ['Waar zie je dit het meest? Kleur het rondje.', 'In de stad, op het platteland of allebei? Kleur het rondje.', 'Waar zou jij willen wonen? Kleur en teken het.'],
  'Vertellen hoe een stad en het platteland van elkaar verschillen.',
  {
    weten: 'In Nederland liggen stad en land dicht bij elkaar. Een dorp zit ertussenin: er zijn winkels en huizen, en toch ben je zo in de weilanden.',
    lv: [
      { zo: 'Bekijk eerst de twee plaatjes bovenaan: links de stad met veel huizen en mensen dicht bij elkaar, rechts het platteland met veel ruimte. Waar zie je dit het meest?', b: [tabel({ n: 6, h: 690, headH: 128, colPx: 100, leadW: 160, kop: [['stad', 'in de stad', 'o:hab-ville'], ['land', 'op het platteland', 's:pays-campagne']], bak: [STADQ, LANDQ] })], praat: 'Hoe ziet het eruit waar wij wonen?' },
      { zo: 'De derde kolom is voor dingen die je in de stad én op het platteland ziet. Laat het kind vertellen waar het zoiets heeft gezien.', b: [tabel({ n: 6, h: 690, headH: 128, colPx: 92, leadW: 140, kop: [['stad', 'vooral stad', 'o:hab-ville'], ['beide', 'allebei', 'x:beide'], ['land', 'vooral platteland', 's:pays-campagne']], bak: [STADQ, BEIDE, LANDQ] })], praat: 'Wat hoor je in de stad? En wat hoor je buiten bij de weilanden?' },
      { zo: 'Lees de vragen voor. Het kind kleurt wat het leuk zou vinden. Daarna tekent het de plek waar het het liefst zou wonen.', b: [eigen({ rijen: [{ lead: 'o:hab-pavillon', say: 'Waar zou je willen wonen?', o: [['in een flat', 'o:hab-tour'], ['op een boerderij', 'o:hab-ferme'], ['in een rijtjeshuis', 'n:rijtjeshuis'], ['op een woonboot', 'o:hab-peniche']] }, { lead: 'x:kijk', say: 'Wat zou je daar graag zien?', o: [['koeien', 'x:koewei'], ['trams', 'x:tram'], ['veel winkels', 'n:supermarkt'], ['water', 'n:slootje'], ['bomen', 'o:rep-arbre'], ['andere kinderen', 'a:leker']] }, { lead: 'o:rg-ecoute', say: 'Wat zou je daar graag horen?', o: [['vogels', 'n:kievit'], ['een tram', 'x:tram'], ['een trekker', 'vehicles/tractor'], ['muziek op straat', 'music/accordion'], ['een koe', 'x:koewei']] }], n: 2, k: 4, h: 330, leadW: 110 }), teken({ h: 342 })], key: 'Alles is goed. Vraag naar de reden.', praat: 'Wat is fijn aan een stad? Wat is fijn aan het platteland?' },
    ],
  });

const broodj = (k, n) => [`${GW[n]} ${{ bol: n === 1 ? 'broodje' : 'broodjes', croissant: n === 1 ? 'croissant' : 'croissants', koek: n === 1 ? 'koekje' : 'koekjes' }[k]}`, `x:bol#${k}-${n}`];
const WINK = ['binnenkomen en hoi zeggen', 'vertellen wat je wilt', 'betalen', 'met je brood naar buiten lopen'], wink = (l, v) => l.map((i) => ({ w: WINK[i - 1], p: `x:winkel#${i}${v}` }));
p('K-888', 'bakkertje', 'Bakkertje spelen: wat mag het zijn?',
  ['Wat wil de klant? Luister en omcirkel de goede schaal.', 'Hoeveel munten kost het? Tel de rondjes en omcirkel het.', 'Wat gebeurt er in de winkel? Schrijf 1 tot en met 4. Reken af.'],
  'Winkeltje spelen: vragen wat iemand wil, netjes antwoorden en betalen.',
  {
    weten: 'Maak van zoutdeeg broodjes voor de huishoek en gebruik knopen als munten. Eén kind is de bakker, de anderen zijn de klanten. Wissel na een paar minuten. Zoutdeeg is niet om te eten.',
    lv: [
      { zo: 'Speel de klant en zeg de zin. Het kind is de bakker en zoekt de goede schaal: let op wát je vraagt en hoevéél.', b: [kies({ n: 4, k: 3, h: 690, picMax: 150, free: true, namen: false, bank: [['bol', 3], ['croissant', 2], ['koek', 5], ['bol', 4], ['croissant', 5], ['koek', 2], ['bol', 2], ['croissant', 4]].map(([k, n], i) => ({ g: i, say: `Ik wil graag ${broodj(k, n)[0]}, alstublieft.`, r: broodj(k, n), x: [broodj(k, n === 5 ? 4 : n + 1), broodj({ bol: 'croissant', croissant: 'koek', koek: 'bol' }[k], n)] })) })], praat: 'Wat zegt de bakker als je binnenkomt? En als je weggaat?' },
      { zo: 'Onder het brood staan rondjes: zoveel munten kost het. Het kind telt ze en zoekt de goede munten.', b: [kies({ n: 4, k: 3, h: 690, leadW: 150, picMax: 130, free: true, dubbel: 2, bank: [['taart', 5, 4, 6], ['brood', 3, 2, 4], ['croissant', 2, 1, 3], ['koek', 1, 2, 3], ['taart', 6, 5, 4], ['brood', 4, 3, 5], ['koek', 2, 4, 1], ['croissant', 3, 2, 5]].map(([k, n, a, b], i) => ({ g: i, say: 'Hoeveel munten betaal je?', lead: `x:koop#${k}-${n}`, r: [`${n} ${n === 1 ? 'munt' : 'munten'}`, 'x:muntjes#' + n], x: [a, b].map((z) => [`${z} ${z === 1 ? 'munt' : 'munten'}`, 'x:muntjes#' + z]) })) })], praat: 'Wat is duurder: het koekje of de taart?' },
      { zo: 'Boven zet het kind het winkelverhaal op volgorde. Daaronder: je koopt twee dingen. Tel de rondjes bij elkaar op; zoveel munten betaal je. Leg eerst echte knopen neer.', b: [orde({ cols: 2, h: 400, nr: true, rijen: [0, 2, 5, 7, 4].map((v) => wink([1, 2, 3, 4], v)) }), kies({ n: 2, k: 3, h: 280, leadW: 210, picMax: 104, free: true, dubbel: 2, bank: [['bol', 1, 'koek', 1], ['croissant', 2, 'koek', 1], ['brood', 3, 'koek', 1], ['taart', 4, 'koek', 1], ['brood', 3, 'croissant', 2], ['taart', 4, 'croissant', 2], ['croissant', 2, 'bol', 1]].map(([a, n, b, m], i) => { const s = n + m; return { g: i, say: 'Hoeveel munten betaal je samen?', lead: `x:samenkoop#${a}-${n}-${b}-${m}`, r: [s + ' munten', 'x:muntjes#' + s], x: [s === 6 ? 4 : s + 1, s === 2 ? 1 : s - 1].map((z) => [`${z} ${z === 1 ? 'munt' : 'munten'}`, 'x:muntjes#' + z]) }; }) })], praat: 'Wat zeg je als het brood op is?' },
    ],
  });

const VT = [[['een zwemtas', 'x:zwemtas'], ['het zwembad', 'n:zwembad']], [['een boek', 'classroom/book'], ['de bibliotheek', 'n:bieb']], [['een voetbal', 'x:keus#voetbal'], ['het voetbalveld', 'x:voetbalveld']], [['een schepje', 'toys/shovel'], ['de zandbak', 'o:rep-sable']], [['wandelschoenen', 'x:wandelschoen'], ['het bos', 'n:bos']], [['een trommel', 'music/drum'], ['de muziekschool', 'x:muziekschool']]];
const ACT = [['voetballen', 'x:keus#voetbal'], ['zwemmen', 'n:zwembad'], ['naar de speeltuin', 'o:ville-parc'], ['tekenen', 'o:kritburk'], ['lezen', 'classroom/book'], ['fietsen', 'vehicles/bicycle'], ['muziek maken', 'music/drum'], ['met de hond wandelen', 'pets/dog'], ['koken of bakken', 'o:ac-gateau'], ['een spel doen', 'toys/dice']];
p('K-982', 'vrijetijd', 'Vrije tijd in onze buurt: wat doe jij graag?',
  ['Waar kun je dit gebruiken? Trek een lijn.', 'Wat doe je als je vrij bent? Vraag vier kinderen. Teken hun gezicht en kleur.', 'Wat kun je in de buurt doen? Kleur het. Teken jullie uitje.'],
  'Vertellen wat je in je vrije tijd doet en wat er in de buurt te doen is.',
  {
    letop: 'Niet elk gezin heeft geld voor een club of een uitje. Houd het bij dingen die niets kosten: buiten spelen, de bibliotheek, het park. Kinderen worden in de bibliotheek gratis lid.',
    lv: [
      { zo: 'Links staat iets wat je meeneemt. Rechts staan plekken in de buurt. Waar ga je ermee naartoe?', b: [lijn({ n: 5, h: 700, picMax: 124, paren: VT.map(([l, r]) => ({ l, r })) })], praat: 'Welke van deze plekken zijn er bij ons in de buurt?' },
      { zo: 'Het kind loopt met het blad naar vier kinderen en vraagt: “Wat doe jij graag als je vrij bent?” Het tekent hun gezicht en kleurt een rondje.', b: [Z.groep({ n: 4, k: 4, h: 690, naam: false, acts: ACT })], key: 'Er is geen goed of fout. Vergelijk de bladen: wat komt het vaakst voor?', praat: 'Wat wil jij ook weleens proberen?' },
      { zo: 'Lees de vraag voor. Het kind kleurt wat het in de buurt kan doen; meer mag. Daarna tekent het een uitje dat het met iemand wil maken en vertelt het wie er mee mag.', b: [eigen({ rijen: [{ lead: 'weather/sunny', say: 'De zon schijnt. Wat ga je doen?', o: ACT.slice(0, 4).concat(ACT.slice(5, 8)) }, { lead: 'weather/rainy', say: 'Het regent. Wat ga je doen?', o: ACT.slice(3, 5).concat([ACT[6]], ACT.slice(8)) }], k: 4, h: 340, leadW: 110 }), teken({ h: 332 })], key: 'Alles is goed.', praat: 'Hoe nodig je iemand uit? “Ga je mee naar …?”' },
    ],
  });

/* ================================================================ 10. op reis: Nederland en de wereld */
const OPLAND = [['een trekker', 'vehicles/tractor'], ['een auto', 'vehicles/car'], ['een boom', 'o:rep-arbre'], ['een paard', 'farm animals/horse'], ['een huis', 'n:rijtjeshuis'], ['een berg', 's:pays-montagne']], INZEE = [['een walvis', 'animals/whale'], ['een schip', 'vehicles/ship'], ['een vis', 'n:haring'], ['een zeester', 'ocean life/starfish'], ['een duikboot', 'vehicles/submarine'], ['een kwal', 'ocean life/jellyfish']];
const PINL = [['957.206', 'in Europa'], ['1050.405', 'in Afrika'], ['1388.215', 'in Azië'], ['446.211', 'in Noord-Amerika'], ['637.590', 'in Zuid-Amerika'], ['1695.674', 'in Australië']], PINZ = [['747.409', 'in de Atlantische Oceaan'], ['170.473', 'in de Stille Oceaan'], ['1364.647', 'in de Indische Oceaan'], ['330.660', 'in de Stille Oceaan']];
const pin = (l, z) => l.map(([k, w]) => ({ t: [`de speld ${w}`, 'x:speld#' + k], say: 'Waar staat de speld: op het land of in het water?', key: z }));
const VORM = [{ say: 'Land met water eromheen heet een eiland.', r: ['een eiland', 'o:ile'] }, { say: 'Een heel hoge berg met sneeuw op de top.', r: ['een berg', 's:pays-montagne'] }, { say: 'Water dat door het land naar de zee stroomt, heet een rivier.', r: ['een rivier', 's:pays-riviere'] }, { say: 'Zand aan de rand van de zee heet een strand.', r: ['een strand', 's:plage'] }, { say: 'Zoveel water dat je de overkant niet ziet: de zee.', r: ['de zee', 'n:l-zee'] }, { say: 'Een plek met veel bomen bij elkaar.', r: ['een bos', 'n:bos'] }];
const NIETBIJ = { 'een eiland': ['een strand', 'de zee'], 'een strand': ['de zee', 'een eiland'], 'de zee': ['een strand', 'een eiland'], 'een berg': [], 'een rivier': [], 'een bos': [] };
p('K-980', 'landenwater', 'Land en water op de wereldbol',
  ['Op het land of in het water? Kleur het goede rondje.', 'Waar staat de speld: op het land of in het water? Kleur het.', 'Luister. Welke plek is het? Omcirkel. Teken een eigen eiland.'],
  'Op de wereldbol zien wat land is en wat water is, en plekken herkennen.',
  {
    weten: 'Draai samen aan een echte wereldbol en leg er met dichte ogen een vinger op: land of water? Op de aarde is veel meer water dan land, dus je raakt vaker blauw. Wijs ook aan waar wij wonen.',
    lv: [
      { zo: 'Bekijk eerst de plaatjes bovenaan: links land, rechts water. Waar hoort het ding of het dier?', b: [tabel({ n: 6, h: 690, headH: 124, colPx: 100, leadW: 150, kop: [['land', 'op het land', 'o:ico-terre'], ['water', 'in of op het water', 'o:ico-mer']], bak: [OPLAND, INZEE] })], praat: 'Welk dier leeft op het land én in het water?' },
      { zo: 'Elk plaatje is een stukje van de wereldkaart. Groen is land, blauw is water. Kijk precies waar de punt van de speld staat.', b: [tabel({ n: 6, h: 700, headH: 118, colPx: 90, leadW: 210, kop: [['land', 'op het land', 'o:ico-terre'], ['water', 'in het water', 'o:ico-mer']], bak: [pin(PINL, 'land'), pin(PINZ, 'water')] })], praat: 'Hoe kom je van het ene stuk land naar het andere als er water tussen zit?' },
      { zo: 'Lees de zin voor. Het kind zoekt de plek. Onderaan tekent het een eigen eiland: wat staat erop en hoe kom je er?', b: [kies({ n: 3, k: 3, h: 450, picMax: 130, free: true, bank: VORM.map((q) => ({ ...q, x: VORM.map((z) => z.r).filter((z) => z !== q.r && !NIETBIJ[q.r[0]].includes(z[0])) })) }), teken({ h: 226 })], praat: 'Welke van deze plekken heb jij in het echt gezien?' },
    ],
  });

const LVORM = ['Italië', 'Spanje', 'Verenigd Koninkrijk', 'Zweden', 'Frankrijk', 'Polen'], LNAAM = { Frankrijk: 'Frankrijk', Polen: 'Polen', Italië: 'Italië', Spanje: 'Spanje', 'Verenigd Koninkrijk': 'Groot-Brittannië', Zweden: 'Zweden' };
const NLK = [{ t: 'Nederland is een land.', ok: true }, { t: 'Nederland ligt aan zee.', ok: true }, { t: 'In Nederland zijn veel sloten en rivieren.', ok: true }, { t: 'Nederland ligt in Europa.', ok: true }, { t: 'Europa bestaat uit veel landen.', ok: true }, { t: 'Je kunt met de auto van Nederland naar België rijden.', ok: true }, { t: 'Nederland is het grootste land van de wereld.', ok: false }, { t: 'In Nederland zijn overal hoge bergen.', ok: false }, { t: 'Nederland is een eiland met rondom zee.', ok: false }, { t: 'In Nederland staan geen molens meer.', ok: false }, { t: 'Alle mensen op de wereld wonen in Nederland.', ok: false }, { t: 'In andere landen spreken mensen vaak een andere taal.', ok: true }, { t: 'Alle landen zijn even groot.', ok: false }], NLK2 = /zee\.$|is een land|in Europa|grootste|bergen|Alle mensen/;
const kaart = (fn, w, h) => vrij(() => ({ html: `<div data-dk-box style="display:flex;justify-content:center;width:${V}px;height:${h}px;flex-shrink:0">${MY.big[fn](w, h)}</div>`, words: [fn] }));
p('K-156', 'nederland', 'Nederland op de kaart: waar wonen wij?',
  ['Kleur Nederland oranje. Welke vorm is Nederland? Omcirkel hem.', 'Zoek Nederland op de kaart van Europa. Kleur het. Klopt het? Kleur een duim.', 'Van klein naar groot: schrijf 1 tot en met 4. Klopt het? Teken iets moois van Nederland.'],
  'Nederland op een kaart herkennen en weten dat er nog veel meer landen zijn.',
  {
    weten: 'Koninkrijk der Nederlanden: ook Aruba, Curaçao, Sint Maarten, Bonaire, Sint Eustatius en Saba horen erbij; die eilanden liggen in de Caribische Zee. Nederland heeft twaalf provincies.',
    lv: [
      { zo: 'Vertel: “Zo ziet Nederland eruit van heel hoog in de lucht.” Zoek samen de zee aan de linkerkant en het grote water in het midden. Het kind kleurt het land en zoekt daarna onderaan dezelfde vorm.', b: [kaart('kleurkaart', 372, 440), kies({ n: 1, k: 4, h: 240, picMax: 140, free: true, namen: false, bank: [[0, 1, 2], [3, 4, 5], [1, 4, 0], [2, 5, 3], [0, 4, 3], [1, 2, 5], [0, 5, 4], [1, 3, 2], [2, 4, 0], [5, 1, 3], [4, 2, 1], [3, 0, 5]].map((q, i) => ({ g: i, say: 'Welke vorm is Nederland?', r: ['Nederland', 'x:land#Nederland'], x: q.map((z) => LVORM[z]).map((z) => [LNAAM[z], 'x:land#' + z]) })) })], praat: 'Waar in Nederland wonen wij? Zet daar samen een stip.' },
      { zo: 'Wijs het rode pijltje aan: daar ligt Nederland. Het is klein! Het kind kleurt het oranje en noemt landen waar het weleens van gehoord heeft. Lees daarna de zinnen voor.', b: [kaart('europa', 460, 414), klopt({ n: 3, h: 270, bank: NLK.filter((q) => NLK2.test(q.t) && !/eiland/.test(q.t)) })], praat: 'Wie heeft familie in een ander land? Waar ligt dat?' },
      { zo: 'Een huis staat in een straat, de straat ligt in een land, het land ligt op de aarde. Wat is het kleinst en wat is het grootst? Dan de zinnen, en onderaan een tekening van iets dat het kind van Nederland aan iemand uit een ander land zou laten zien.', b: [orde({ cols: 4, h: 200, nr: true, rijen: [[['mijn bed', 'around the house/bed'], ['mijn huis', 'o:hab-pavillon'], ['Nederland', 'x:land#Nederland'], ['de aarde', 'o:globe']], [['mijn huis', 'o:hab-pavillon'], ['onze stad', 'o:hab-ville'], ['Nederland', 'x:land#Nederland'], ['de aarde', 'o:globe']], [['mijn stoel', 'classroom/chair'], ['de school', 'n:school'], ['onze stad', 'o:hab-ville'], ['Nederland', 'x:land#Nederland']], [['mijn beer', 'toys/teddy_bear'], ['mijn huis', 'o:hab-pavillon'], ['onze stad', 'o:hab-ville'], ['de aarde', 'o:globe']], [['mijn bed', 'around the house/bed'], ['de flat', 'o:hab-tour'], ['Nederland', 'x:land#Nederland'], ['de aarde', 'o:globe']]].map((l) => l.map(([w, q]) => ({ w, p: q }))) }), klopt({ n: 3, h: 270, bank: NLK.filter((q) => !NLK2.test(q.t) || /eiland/.test(q.t)) }), teken({ h: 200 })], praat: 'Wat vind jij mooi aan Nederland?' },
    ],
  });

module.exports = LIST;
