/**
 * _nl-world-1-sci-b.js: groep 3, natuur en techniek, February to July: lichaam en gezond eten, van bol en zaad tot bloem,
 * dieren groeien op, geluid, materialen, drijven en zinken, zon, maan, bodem en water. New types: G1-930 (Schijf van Vijf) and
 * G1-931 (van bol tot tulp).
 */
'use strict';
const D = require('./_nl-world-1-art.js');
module.exports = (K) => {
  const P = [], JN = ['ja', 'nee'];

  /* ================= 5. mijn lichaam, zintuigen en gezond eten */
  P.push({ id: 'G1-770', per: 3, title: 'Proefjes: ruiken, voelen, proeven, horen', but: 'In een proefje één zintuig gebruiken en opschrijven wat je merkt.',
    ins: ['Welk zintuig gebruik je? Trek een lijn. Doe het voeldoosje en teken.', 'Welk zintuig gebruik je? Kruis aan. Doe drie proefjes en zet een kruis.', 'Doe vier proefjes. Schrijf op wat je merkt. Welk zintuig was het?'],
    how: 'Maak vier hoeken met een proefje: een doos om in te voelen, potjes om aan te ruiken, stukjes fruit om te proeven en busjes om mee te schudden. De kinderen lopen in kleine groepjes rond met een blinddoek of met hun ogen dicht.',
    know: 'Je tong proeft zoet, zuur, zout, bitter en umami (hartig). Voor de rest van de smaak heb je je neus nodig: met je neus dicht proef je veel minder. Voelen doe je met je hele huid.',
    safe: 'Vraag vooraf naar allergieën. Proef alleen wat de leerkracht geeft. Ruik nooit aan onbekende potjes in huis: daar kan een gevaarlijk middel in zitten.',
    lv: (lv, c) => {
      const Z = [['body parts/nose', 'de neus', '', 'ruiken aan een bloem'], ['body parts/tongue', 'de tong', '', 'proeven van een appel'], ['body parts/ear', 'het oor', '', 'luisteren naar een bel'], ['body parts/hand', 'de hand', '', 'voelen in een doos'], ['body parts/eye', 'het oog', '', 'kijken naar een plaatje']];
      const A = [['body parts/nose', '', 'flowers/rose', '', 'neus', 'bloem'], ['body parts/tongue', '', 'desserts and sweets/ice_cream', '', 'tong', 'ijsje'], ['body parts/ear', '', 'music/drum', '', 'oor', 'trommel'], ['body parts/hand', '', 'pets/hamster', '', 'hand', 'zacht dier']];
      const q = [['Is de appel zoet of zuur?', 'proeven', ['horen', 'kijken']], ['Is de steen glad of ruw? Je ogen zijn dicht.', 'voelen', ['ruiken', 'proeven']], ['Zit er rijst of een knoop in het dichte busje? Je schudt.', 'horen', ['kijken', 'proeven']], ['Zit er koffie of zeep in het dichte potje met gaatjes?', 'ruiken', ['horen', 'proeven']], ['Welke kleur heeft de bal?', 'kijken', ['ruiken', 'horen']]];
      if (lv === 1) return [c.relie('Welk plaatje hoort bij het zintuig? Trek een lijn.', A, 4, { min: 72, max: 96, lw: 200, rw: 200 }), c.dessine('Voel in de doos. Teken wat erin zit, denk je. Kijk daarna.', ['ik denk', 'het is'], { min: 180, max: 300 })];
      const t = D.test(K, lv === 2 ? 'Doe drie proefjes met je ogen dicht. Wat merkte je? Zet een kruis.' : 'Doe vier proefjes met je ogen dicht. Schrijf op wat het was.', lv === 2 ? [['voelen', 'body parts/hand'], ['ruiken', 'body parts/nose'], ['luisteren', 'body parts/ear']] : [['voelen', 'body parts/hand'], ['ruiken', 'body parts/nose'], ['luisteren', 'body parts/ear'], ['proeven', 'body parts/tongue']], lv === 2 ? ['wist ik meteen', 'was moeilijk'] : ['ik denk', 'het was'], c.fig, true, lv === 3);
      if (lv === 2) return [c.q('Hoe kom je erachter? Kruis aan.', q, 3), t];
      return [t, c.q('Hoe kom je erachter? Kruis aan.', q, 2), c.ecris('Welk proefje was het moeilijkst? Waarom?', 2, 'Ik vond')];
    } });

  P.push({ id: 'G2-884', per: 3, title: 'Zuinig op je ogen en oren', but: 'Kiezen wat goed is voor je ogen en je oren.',
    ins: ['Is het goed voor je ogen of oren? Kruis aan. Teken wat jij doet.', 'Is het goed voor je ogen en oren? Kruis aan. Wat doe je? Kruis aan.', 'Wat doe je? Kruis aan. Schrijf twee regels voor thuis.'],
    how: 'Luister samen een halve minuut met je ogen dicht. Wat hoor je? Praat daarna over geluid dat te hard is en over kijken naar een scherm.',
    know: 'Ogen worden moe van lang dichtbij kijken. Oogartsen raden aan: na twintig minuten dichtbij kijken even ver weg kijken, en elke dag twee uur naar buiten. Hard geluid kan je oor voor altijd beschadigen.',
    safe: 'Stop nooit iets in je oor, ook geen wattenstaafje. Kijk niet in de zon. Doet een oog of oor pijn? Vertel het aan een volwassene.',
    lv: (lv, c) => {
      const G = [['su/kopfhoerer-leise', 'zacht geluid op de koptelefoon'], ['summer/sunglasses', 'een zonnebril in de felle zon'], ['w:horselkapor', 'oorkappen bij veel lawaai'], ['su/junge-brille', 'je bril dragen'], ['6:toboggan', 'elke dag buiten spelen']], S = [['su/kopfhoerer-laut', 'heel hard geluid op de koptelefoon'], ['su/lautsprecher-nah', 'met je oor tegen de box'], ['3:tops', 'een wattenstaafje diep in je oor']];
      const q = [['Je kijkt al een poos op de tablet. Wat doe je?', 'Ik stop even en kijk naar buiten.', ['Ik ga er dichter op zitten.', 'Ik doe het licht uit.']], ['Er komt een ziekenwagen langs met een harde sirene.', 'Ik doe mijn handen op mijn oren.', ['Ik loop er dichter naartoe.', 'Ik ga nog harder gillen.']], ['Je oor doet pijn. Wat doe je?', 'Ik vertel het thuis.', ['Ik peuter erin met mijn vinger.', 'Ik zeg er niets over.']], ['Er zit zand in je oog. Wat doe je?', 'Ik vraag om water om te spoelen.', ['Ik wrijf heel hard.', 'Ik knijp mijn oog dicht en wacht.']], ['Je leest een boek in bed. Wat helpt je ogen?', 'een goede lamp', ['een donkere kamer', 'een zaklamp onder de deken']]];
      if (lv === 1) return [c.vf('Is het goed voor je ogen of oren? Kruis aan.', G, S, 5, { labels: ['goed', 'niet goed'], min: 64, max: 84 }), c.dessine('Wat doe jij voor je ogen of oren? Teken.', '', { min: 130, max: 260 })];
      if (lv === 2) return [c.vf('Is het goed voor je ogen en oren? Kruis aan.', G, S, 4, { labels: ['goed', 'niet goed'], min: 62, max: 66 }), c.q('Wat doe je? Kruis aan.', q, 2, { stack: true })];
      return [c.q('Wat doe je? Kruis aan.', q, 2, { stack: true, max: 126 }), c.ecris('Schrijf een regel voor thuis over je ogen.', 3, 'Voor mijn ogen'), c.ecris('Schrijf een regel voor thuis over je oren.', 3, 'Voor mijn oren')];
    } });

  P.push({ id: 'G1-752', per: 3, title: 'Tandenpoetsen: binnenkant, buitenkant, bovenkant', but: 'Tandenpoetsen in een vaste volgorde: binnen, buiten en boven.',
    ins: ['Waar poetst de borstel? Trek een lijn. Is het goed voor je tanden? Kruis aan.', 'Waar poetst de borstel? Schrijf op. Zet de stappen op volgorde.', 'Schrijf de drie B’s op. Lees en kruis aan. Houd een week bij hoe je poetst.'],
    how: 'Oefen zonder tandpasta, met een schone borstel of met je vinger, in de vaste volgorde: eerst de binnenkant, dan de buitenkant, dan de bovenkant. Zet een zandloper van twee minuten neer.',
    know: 'De drie B’s: binnenkant, buitenkant, bovenkant. Poets twee keer per dag twee minuten met fluoridetandpasta. Een volwassene poetst na tot een kind ongeveer tien jaar is.',
    lv: (lv, c) => {
      const B = [['!poetsbinnen', '', '', 'de binnenkant: bij je tong', 'binnenkant'], ['!poetsbuiten', '', '', 'de buitenkant: bij je wang', 'buitenkant'], ['!poetsboven', '', '', 'de bovenkant: waar je op kauwt', 'bovenkant']];
      const G = [['o:glasvatten', 'water drinken'], ['k:borsta', 'poetsen voor het slapen'], ['w:tandlak', 'naar de tandarts gaan'], ['k:borsta', 'poetsen na het ontbijt']], S = [['desserts and sweets/lollipop', 'de hele dag een lolly in je mond'], ['At the Supermarket/soda', 'steeds een slokje cola'], ['easter/candy', 'snoepen in bed']];
      const ST = [['k:smorjtandkram', 'Ik doe tandpasta op de borstel.', 'tandpasta'], ['k:borsta', 'Ik poets twee minuten.', 'poetsen'], ['k:spotta', 'Ik spuug de tandpasta uit.', 'spugen']];
      const q = [['Hoelang poets je?', 'twee minuten', ['twee tellen', 'twee uur']], ['Hoe vaak poets je?', 'twee keer op een dag', ['een keer in de week', 'als het regent']], ['Wie poetst je tanden nog een keer na?', 'een volwassene', ['ik zelf', 'mijn broertje']], ['Waar poets je bij de bovenkant?', 'waar je op kauwt', ['waar je tong ligt', 'waar je wang zit']]];
      if (lv === 1) return [c.relie('Waar poetst de borstel? Trek een lijn.', B, 3, { min: 84, max: 110, lw: 200, rw: 350 }), c.vf('Is het goed voor je tanden? Kruis aan.', G, S, 4, { labels: ['goed', 'niet goed'], min: 60, max: 76 })];
      if (lv === 2) return [c.mots('Waar poetst de borstel? Schrijf op.', B.map((x) => [x[0], 'de', x[4]]), 3, { min: 66, max: 94 }), c.ordre('Wat doe je eerst? Schrijf 1, 2, 3.', ST, { cols: 3, min: 176, max: 236, figMax: 130 })];
      return [c.mots('Schrijf de drie B’s op.', B.map((x) => [x[0], 'de', x[4]]), 3, { nobank: true, min: 58, max: 84 }), c.q('Kruis aan.', q, 1), D.week(K, 'Mijn poetsweek. Zet een kruis als je hebt gepoetst.', ['’s morgens', '’s avonds'])];
    } });

  const V5 = { 1: 'groente en fruit', 2: 'smeren en bakken', 3: 'vis, bonen, vlees, ei, noten, zuivel', 4: 'brood, granen, aardappelen', 5: 'drinken' };
  P.push({ id: 'G1-930', slug: 'schijf-van-vijf-dutch-food-groups', type: 'healthy-habits', point: '1:schijf-van-vijf', strand: 'Health', skillEn: 'Sort food and drink into the five parts of the Dutch food guide.',
    en: ['The Dutch Wheel of Five: Sort Food and Drink', 'Look at the wheel. Which part does the food belong to? Tick.', 'Write the number of the part at each food. Fill the lunch box.', 'Write the number. Which food is not in the wheel? Tick. Write your lunch.'],
    per: 3, title: 'De Schijf van Vijf: wat hoort in welk vak?', but: 'Eten en drinken indelen in de vakken van de Schijf van Vijf.',
    ins: ['Kijk naar de schijf. In welk vak hoort het? Kruis aan.', 'Schrijf het nummer van het vak. Vul je broodtrommel uit drie vakken.', 'Schrijf het nummer van het vak. Wat staat niet in de schijf? Kruis aan. Schrijf.'],
    how: 'Lees eerst de vakken voor en wijs ze aan. Laat de kinderen daarna hun eigen broodtrommel bekijken, zonder oordeel: welk vak zit erin?',
    know: 'De vakken komen van het Voedingscentrum; de tekening is van ons. De vernieuwde Schijf van april 2026 heeft dezelfde vijf vakken, met meer nadruk op bonen, noten en andere plantaardige producten. Koek, snoep en frisdrank staan er niet in: dat eet of drink je niet te veel en niet te vaak.',
    safe: 'Gezinnen eten verschillend: met of zonder vlees, halal, koosjer, met een allergie. Elk vak heeft genoeg om uit te kiezen. Zeg niets over wat een kind bij zich heeft of over zijn lijf.',
    lv: (lv, c) => {
      const E = { 1: [['vegetables/tomato', 'tomaat'], ['fruits/apple', 'appel'], ['vegetables/carrot', 'wortel'], ['fruits/banana', 'banaan'], ['fruits/strawberry', 'aardbei'], ['fruits/pear', 'peer']], 3: [['At the Supermarket/fish', 'vis'], ['bakery/egg', 'ei'], ['breakfast/yoghurt', 'yoghurt'], ['2:bonor', 'bonen'], ['breakfast/milk', 'melk'], ['4:poulet', 'kip'], ['su/walnuesse', 'noten']], 4: [['bakery/bread', 'brood'], ['vegetables/potato', 'aardappel'], ['su/schale-reis', 'rijst'], ['6:pates', 'pasta']], 5: [['o:glasvatten', 'water'], ['kitchen tools/teapot', 'thee zonder suiker']] };
      E[2] = [['!olie', 'olie'], ['!halvarine', 'halvarine']];
      const BUI = [['bakery/cookie', 'een koekje'], ['easter/candy', 'snoep'], ['At the Supermarket/soda', 'cola'], ['At the Supermarket/potato_chips', 'chips'], ['desserts and sweets/donut', 'een donut']];
      const schijf = (h) => ({ ...c.grand(h, 'schijf', [640, 250], () => D.schijf(V5, lv === 1 ? [1, 4, 5] : [1, 2, 3, 4, 5]), { min: lv === 3 ? 196 : 220, max: 270 }), plain: true });
      if (lv === 1) return [schijf('Dit zijn drie vakken van de Schijf van Vijf.'), c.tri('In welk vak hoort het? Kruis aan.', ['groente en fruit', 'brood, granen, aardappelen', 'drinken'], [E[1], E[4], E[5]], 5, { colW: 112, min: 58, max: 68, sizes: [2, 2, 1] })];
      const n = lv === 2 ? [[1, 2], [2, 1], [3, 3], [4, 2], [5, 1]] : [[1, 2], [2, 1], [3, 3], [4, 1], [5, 1]];
      const rij = n.flatMap(([v, k]) => c.prends(E[v], k).map(([f, t]) => [t, String(v), t, f]));
      if (lv === 2) return [schijf('Dit is de Schijf van Vijf.'), c.lettres('Schrijf het nummer van het vak.', rij.slice(0, 9), { cols: 3, min: 58, max: 66 }), c.dessine('Vul je broodtrommel. Teken iets uit vak 1, vak 4 en vak 5.', ['vak 1', 'vak 4', 'vak 5'], { min: 92, max: 180 })];
      return [schijf('Dit is de Schijf van Vijf.'), c.lettres('Schrijf het nummer van het vak.', rij.map(([t, v, s]) => [t, v, s]), { cols: 4, min: 44 }), c.coche('Wat staat niet in de schijf? Kruis drie dingen aan.', BUI.map(([, t]) => t.replace(/^een /, '')), ['vis', 'brood', 'peer', 'water', 'noten'], 3, 3, { cols: 3, min: 40, max: 54 }), c.ecris('Wat zou jij in je broodtrommel doen? Uit welke vakken komt het?', 1, 'Ik neem')];
    } });

  P.push({ id: 'G1-833', per: 3, title: 'Hoeveel suiker zit erin?', but: 'Suikerklontjes tellen en drinken met weinig suiker kiezen.',
    ins: ['Tel de suikerklontjes. Schrijf het getal. Wat drink je bij dorst? Kruis aan.', 'Tel de suikerklontjes. Schrijf het getal. Lees en kruis aan. Teken wat jij dronk.', 'Tel de suikerklontjes. Reken uit en kruis aan. Wat drink jij? Schrijf op.'],
    how: 'Zet een pak suikerklontjes klaar en stapel ze op bij een leeg pakje of flesje. De kinderen schatten eerst.',
    know: 'Een suikerklontje is ongeveer vier gram. In een glas cola van een kwart liter zit ruim 26 gram suiker: dat zijn bijna zeven klontjes. Vruchtensap bevat van zichzelf bijna evenveel suiker als frisdrank. In chocolademelk zit ook suiker van de melk zelf; die is meegeteld. Bij limonade hangt het ervan af hoeveel siroop je erin doet. In water zit geen suiker.',
    safe: 'Suiker is niet “slecht” en een kind ook niet als het snoept. Het gaat om niet te veel en niet te vaak, ook voor je tanden.',
    lv: (lv, c) => {
      const DR = [['!glascola', 'een glas cola', 7], ['!glasappel', 'een glas appelsap', 6], ['!limonade', 'een glas limonade', 5], ['!chocomel', 'een pakje chocolademelk', 6], ['o:glasvatten', 'een glas water', 0]];
      const k = c.melange([0, 1, 2, 3]).slice(0, 3), R = k.map((i) => DR[i]);
      const tel = { ...c.art(lv === 1 ? 'Tel de klontjes. Schrijf het getal erachter.' : 'Hoeveel klontjes suiker? Tel en schrijf het getal.', () => D.klontjes(K, R, c.fig), { min: R.length * 74, words: R.map((x) => x[1]) }), key: R.map((x) => `${x[1]}: ${x[2]}`).join(' · ') };
      const hi = R.reduce((a, b) => (b[2] > a[2] ? b : a)), lo = R.reduce((a, b) => (b[2] < a[2] ? b : a));
      const VR = lv === 2 ? c.un(['lo', 'nul', 'hi', 'lo', 'hi']) : c.un(['hi', 'lo', 'nul', 'hi', 'lo']), een = (x) => R.filter((y) => y[2] === x[2]).length === 1;   // no question about the most or the least when two are equal
      const qq = c.S.ask('Kijk naar de klontjes. Kruis aan.', c.S.Q([een(hi) && VR === 'hi' && { q: 'Waar zit de meeste suiker in?', a: hi[1], w: R.filter((x) => x !== hi).slice(0, 2).map((x) => x[1]) }, een(lo) && VR === 'lo' && { q: 'Waar zit de minste suiker in?', a: lo[1], w: R.filter((x) => x !== lo).slice(0, 2).map((x) => x[1]) }, !een(VR === 'hi' ? hi : lo) && VR !== 'nul' && { q: 'In welke twee zit evenveel suiker?', a: 'appelsap en chocolademelk', w: R.some((x) => x[1] === 'een glas cola') ? ['cola en appelsap', 'cola en chocolademelk'] : ['limonade en appelsap', 'limonade en chocolademelk'] }, VR === 'nul' && { q: 'Hoeveel klontjes zitten er in een glas water?', a: 'geen', w: ['drie', 'tien'] }].filter(Boolean), 1, c.ctx, c.key()));
      if (lv === 1) return [tel, c.coche('Wat drink je bij dorst? Kruis twee dingen aan zonder suiker.', [['o:glasvatten', 'water'], ['kitchen tools/teapot', 'thee zonder suiker']], [['!glascola', 'cola'], ['!limonade', 'limonade'], ['!glasappel', 'appelsap']], 2, 2, { cols: 4, min: 130, max: 160 }), c.dessine('Teken wat jij drinkt als je dorst hebt.', '', { min: 100, max: 210 })];
      if (lv === 2) return [tel, qq, c.dessine('Teken wat jij vandaag hebt gedronken.', '', { min: 110, max: 200 })];
      const [a, b] = R; return [tel, qq, c.mots('Reken uit.', [['', `${a[1]} en ${b[1]} samen`, String(a[2] + b[2])], ['', `twee keer ${lo[1]}`, String(2 * lo[2])]], 2, { nobank: true, fixe: true, min: 46 }), c.ecris('Wat drink jij op school? Zit er suiker in?', 1, 'Ik drink')];
    } });

  /* ================= 6. lente: van bol en zaad tot bloem */
  P.push({ id: 'G1-765', per: 4, title: 'Sneeuwklokje, krokus, narcis: voorjaarsbloemen', but: 'Voorjaarsbloemen herkennen aan hun kleur en vorm en hun naam schrijven.',
    ins: ['Luister: welke bloem is het? Trek een lijn. Kruis aan wat je doet. Teken.', 'Lees. Welke bloem is het? Trek een lijn. Wat doe je bij een bloem? Kruis aan.', 'Schrijf de naam van de bloem. Lees en kruis aan. Schrijf over jouw bloem.'],
    how: 'Zoek op het plein of in een perk welke bloemen al bloeien. Maak foto’s en vergelijk: de kleur, het aantal bloemblaadjes, het blad.',
    know: 'Eerst bloeit het sneeuwklokje, vaak al in januari of februari. Dan komen de krokus en de narcis, en in april de tulp. Ze groeien uit een bol of knol in de grond.',
    safe: 'Bollen zijn geen uien: narcis, tulp en sneeuwklokje zijn giftig om te eten. Was je handen na het aanraken.',
    lv: (lv, c) => {
      const F = [['su/schneegloeckchen', 'het sneeuwklokje', 'Ik ben klein en wit. Mijn kopje hangt naar beneden.'], ['su/krokus', 'de krokus', 'Ik sta laag bij de grond. Mijn bloem is paars.'], ['flowers/daffodil', 'de narcis', 'Ik ben geel met een toeter in het midden.'], ['flowers/tulip', 'de tulp', 'Ik sta op een lange steel. Mijn bloem lijkt op een beker.'], ['su/gaensebluemchen', 'het madeliefje', 'Ik sta in het gras. Ik ben geel in het midden en wit eromheen.']];
      const R = F.map((x) => [x[0], x[1], '', x[2], x[1]]), vf = [['Ik kijk er goed naar.', 'Ik teken de bloem.', 'Ik ruik voorzichtig aan de bloem.', 'Ik was daarna mijn handen.'], ['Ik eet de bol op.', 'Ik loop dwars door het perk.', 'Ik trek de plant uit de grond.', 'Ik geef de bloem aan mijn konijn te eten.']];
      if (lv === 1) return [c.relie('Luister. Wie ben ik? Trek een lijn.', R, 3, { min: 68, max: 90, lw: 240, rw: 340 }), c.vf('Wat doe je bij een bloem in het perk? Kruis aan.', vf[0].slice(0, 3), vf[1].slice(0, 3), 2, { labels: JN, min: 42, max: 52 }), c.dessine('Teken een bloem die nu buiten bloeit.', '', { min: 130, max: 270 })];
      if (lv === 2) return [c.relie('Lees. Wie ben ik? Trek een lijn.', R, 5, { min: 60, max: 76, lw: 240, rw: 340 }), c.vf('Wat doe je bij een bloem in het perk? Kruis aan.', vf[0], vf[1], 4, { labels: JN, min: 42, max: 54 })];
      return [c.mots('Schrijf de naam van de bloem.', F.map(([f, t]) => [f, t.split(' ')[0], t.split(' ')[1]]), 4, { cols: 2, min: 58, max: 74 }), c.q('Wie ben ik? Lees en kruis aan.', F.map(([, t, s], i) => [s, t, [F[(i + 1) % 5][1], F[(i + 3) % 5][1]]]), 2), c.ecris('Kies een bloem. Schrijf over de kleur, de steel en het blad.', 3, 'Mijn bloem is')];
    } });

  const TU = [['!tulp1', 'In de herfst gaat de bol in de grond.', 'bol planten'], ['!tulp2', 'In de winter groeien de wortels.', 'wortels'], ['!tulp3', 'In maart komt het blad boven de grond.', 'blad boven de grond'], ['!tulp4', 'In april bloeit de tulp.', 'bloem'], ['!tulp5', 'In de zomer komt de bol uit de grond.', 'bol eruit']];
  P.push({ id: 'G1-931', slug: 'from-bulb-to-tulip-year', type: 'science-sequence', point: '1:from-bulb-to-tulip', strand: 'Science', skillEn: 'Tell how a tulip grows from a bulb through the year.',
    en: ['From Bulb to Tulip: How a Tulip Grows', 'What comes first? Write 1 to 4. Draw a tulip.', 'What comes first? Write 1 to 5. Write the letter of each part.', 'Read and write 1 to 5. Write the word at each letter.'],
    per: 4, title: 'Van bol tot tulp', but: 'Vertellen hoe een tulp in een jaar uit een bol groeit.',
    ins: ['Wat komt eerst? Schrijf 1, 2, 3, 4. Is het waar? Kruis aan. Teken tulpen.', 'Wat komt eerst? Schrijf 1 tot en met 5. Schrijf de letter bij elk deel.', 'Lees en schrijf 1 tot en met 5. Schrijf het woord bij elke letter.'],
    how: 'Zet in november een bol op een glas met water, zodat je de wortels ziet, en plant er buiten ook een paar. Zet het glas een paar weken koud en donker. In de lente vergelijken jullie de bollen met de tekening.',
    know: 'Een tulpenbol heeft kou nodig om te kunnen bloeien. In de bol zit eten voor de nieuwe plant. Bollenkwekers halen de bloemkoppen eraf: dan gaat alle kracht naar de bol. In juni of juli worden de bollen gerooid, dat is: uit de grond gehaald.',
    safe: 'Een tulpenbol lijkt op een ui, maar je kunt er ziek van worden: niet opeten. Was je handen.',
    lv: (lv, c) => {
      const DE = ['de bloem', 'de stengel', 'het blad', 'de bol', 'de wortels'], L = c.melange(DE), at = Object.fromEntries(L.map((x, i) => [x, 'ABCDE'[i]]));
      const tek = (o) => ({ ...c.grand('Kijk naar de tulp.', 'tulp', [440, 260], () => D.tulp(at), o), plain: true });
      const vf = [['In de bol zit eten voor de plant.', 'De wortels groeien onder de grond.', 'De bloem zit boven aan de stengel.'], ['De bol is een soort ui om te eten.', 'De wortels groeien aan de bloem.', 'De tulp bloeit met Kerst buiten in de tuin.']];
      if (lv === 1) return [c.ordre('Wat komt eerst? Schrijf 1, 2, 3, 4.', TU.slice(0, 4), { cols: 4, min: 236, max: 270, figMax: 130 }), c.vf('Is het waar? Kruis aan.', vf[0].slice(0, 3), vf[1].slice(0, 3), 3, { min: 42 }), c.dessine('Teken een veld met tulpen. Kleur elke rij anders.', '', { min: 120, max: 220 })];
      if (lv === 2) return [c.etapes('Wat komt eerst? Schrijf 1 tot en met 5.', TU, { cols: 2, min: 66, max: 76, figMax: 66 }), tek({ min: 196, max: 230 }), c.lettres('Welke letter hoort erbij? Schrijf op.', DE.map((t) => [t, at[t]]), { cols: 3, min: 42 })];
      return [c.etapes('Lees. Wat komt eerst? Schrijf 1 tot en met 5.', TU.map(([, t, s]) => ['', t, s]), { min: 40, max: 48 }), tek({ min: 166, max: 230 }), c.mots('Schrijf het woord bij de letter.', 'ABCDE'.split('').map((l, i) => ['', l, L[i].replace(/^(de|het) /, '')]), 5, { cols: 3, min: 48, fixe: true })];
    } });

  P.push({ id: 'G1-760', per: 4, title: 'Proef met tuinkers: wat heeft een plant nodig?', but: 'Met tuinkers onderzoeken wat een plant nodig heeft om te groeien.',
    ins: ['Wat heb je nodig? Kruis vier dingen aan. Teken je tuinkers op dag 1 en dag 5.', 'Wat krijgen de bakjes? Kruis aan. Doe de proef en teken na vijf dagen.', 'Doe de proef met drie bakjes. Schrijf op wat je ziet en wat het betekent.'],
    how: 'Leg watten in drie bakjes en strooi er zaadjes op. Bakje A: water en licht. Bakje B: geen water, wel licht. Bakje C: water, maar in een donkere kast. Kijk elke dag op dezelfde tijd.',
    know: 'Zaad van tuinkers heeft water en warmte nodig om te kiemen. In het donker kiemt het ook, maar dan wordt de plant lang, slap en geel: om groen te worden en te blijven leven heeft een plant licht nodig. De uitkomst kan per klas verschillen; schrijf op wat jullie echt zien.',
    safe: 'Schimmel op de watten? Gooi het bakje weg en eet er niet van. Was de tuinkers voor je proeft.',
    lv: (lv, c) => {
      const NO = [['!zaadjes', 'zaadjes'], ['1:eau', 'water'], ['!watten', 'watten'], ['o:sol', 'licht']], NI = [['easter/chocolate', 'chocola'], ['classroom/glue', 'lijm'], ['toys/teddy_bear', 'een knuffelbeer'], ['toys/ball', 'een bal']];
      const q = [['Wat krijgt bakje A?', 'water en licht', ['geen water', 'geen licht'], '!bakA'], ['Wat krijgt bakje B niet?', 'water', ['licht', 'zaadjes'], '!bakB'], ['Wat krijgt bakje C niet?', 'licht', ['water', 'zaadjes'], '!bakC']];
      const vf = [['Een zaadje heeft water nodig om te kiemen.', 'Een groene plant heeft licht nodig.', 'Elk bakje krijgt evenveel zaadjes.', 'Bij een proef kijk je elke dag.'], ['Een plant groeit het best zonder water.', 'Een plant groeit het best in een kast.', 'Bij een proef kijk je maar één keer.', 'In elk bakje doe ik iets anders tegelijk: ander zaad, andere watten en ander water.']];
      const teken = (o) => c.dessine('Doe de proef. Teken na vijf dagen wat je ziet.', ['A: water en licht', 'B: geen water', 'C: geen licht'], o);
      if (lv === 1) return [c.coche('Wat heb je nodig voor de tuinkers? Kruis vier dingen aan.', NO, NI, 4, 2, { cols: 3, min: 116, max: 150 }), c.dessine('Teken jouw tuinkers.', ['dag 1', 'dag 5'], { min: 210, max: 330 })];
      if (lv === 2) return [c.q('Kijk naar de bakjes. Kruis aan.', q, 3, { min: 80, max: 96 }), teken({ min: 170, max: 260 }), c.vf('Is het waar? Kruis aan.', vf[0], vf[1].slice(0, 3), 2, { min: 42 })];
      return [c.q('Kijk naar de bakjes. Kruis aan.', q, 2, { min: 76, max: 90 }), teken({ min: 150, max: 230 }), c.ecris('Welk bakje deed het het best? Wat betekent dat?', 2, 'Bakje'), c.ecris('Wat zag je bij bakje C?', 1, 'Bij bakje C')];
    } });

  P.push({ id: 'G1-955', per: 4, title: 'Zaaien en planten: de stappen en het gereedschap', but: 'De stappen van het zaaien op volgorde zetten en tuingereedschap noemen.',
    ins: ['Hoe zaai je? Schrijf 1, 2, 3, 4. Wat heb je nodig? Kruis drie dingen aan.', 'Hoe zaai je? Schrijf 1 tot en met 5. Waarvoor is het? Trek een lijn.', 'Schrijf 1 tot en met 5. Schrijf de naam van het gereedschap. Schrijf zelf.'],
    how: 'Zaai in april radijsjes in de schooltuin of in een bak. Na een paar dagen zie je blaadjes; na vier tot zes weken kun je oogsten. Ieder kind geeft om de beurt water.',
    know: 'Een zaadje heeft water, lucht en warmte nodig om te kiemen. Daarna heeft de plant ook licht nodig.',
    safe: 'Draag een hark en een schep met de punt naar beneden en leg ze nooit met de tanden omhoog. Was je handen na het werken in de aarde.',
    lv: (lv, c) => {
      const ST = [['w:sa1', 'Ik maak een gleuf.', 'gleuf maken'], ['w:sa2', 'Ik leg de zaadjes erin.', 'zaaien'], ['w:sa3', 'Ik doe er aarde op.', 'aarde erop'], ['w:sa4', 'Ik geef water.', 'water geven'], ['w:sa5', 'Ik oogst de radijs.', 'oogsten']];
      const G = [['1:arrosoir', 'de gieter', '', 'water geven'], ['1:rateau', 'de hark', '', 'de aarde glad maken'], ['1:beche', 'de spade', '', 'de aarde omspitten'], ['1:plantoir', 'het pootstokje', '', 'een gaatje maken'], ['6:brouette', 'de kruiwagen', '', 'aarde of blad wegbrengen']];
      const ja = [['w:radisfro', 'zaadjes'], ['1:terre', 'aarde'], ['1:arrosoir', 'een gieter']], nee = [['easter/chocolate', 'chocola'], ['kitchen tools/salt_shaker', 'zout'], ['classroom/glue', 'lijm'], ['toys/ball', 'een bal'], ['winter/ice', 'ijs']];
      if (lv === 1) return [c.ordre('Hoe zaai je? Schrijf 1, 2, 3, 4.', ST.slice(0, 4), { cols: 4, min: 200, max: 250, figMax: 130 }), c.coche('Wat heb je nodig om te zaaien? Kruis drie dingen aan.', ja, nee, 3, 3, { cols: 3, min: 116, max: 150 })];
      if (lv === 2) return [c.etapes('Hoe zaai je? Schrijf 1 tot en met 5.', ST, { cols: 2, min: 66, max: 74, figMax: 66 }), c.relie('Waarvoor is het? Trek een lijn.', G, 5, { min: 54, max: 66, lw: 240, rw: 330 })];
      return [c.etapes('Hoe zaai je? Schrijf 1 tot en met 5.', ST, { cols: 2, min: 62, max: 68, figMax: 62 }), c.mots('Hoe heet het? Schrijf de naam.', G.map(([f, t]) => [f, t.split(' ')[0], t.split(' ')[1]]), 4, { cols: 2, min: 58 }), c.ecris('Wat doe je elke dag voor je plantjes?', 2, 'Elke dag')];
    } });

  /* ================= 7. dieren groeien op */
  P.push({ id: 'G1-900', per: 4, title: 'Vogel, zoogdier, vis: hoe groeien ze op?', but: 'Vergelijken hoe een vogel, een zoogdier en een vis geboren worden.',
    ins: ['Komt het jong uit een ei? Kruis aan. Schrijf 1, 2, 3 bij de merel.', 'Vogel, zoogdier of vis? Kruis aan. Hoe begint het leven? Trek een lijn.', 'Lees en kruis aan. Vergelijk de merel en het lam. Schrijf op wat anders is.'],
    how: 'Vertel over een jong dier dat je kent. Vraag steeds: kwam het uit een ei? Wie gaf het eten?',
    know: 'Een zoogdier groeit in de buik van de moeder en drinkt melk. Een vogel komt uit een ei met een harde schaal; veel jongen worden gevoerd. Bijna alle vissen leggen heel veel zachte eitjes in het water; de meeste jonge vissen zorgen meteen voor zichzelf.',
    lv: (lv, c) => {
      const EI = [['su/amsel', 'de merel'], ['farm animals/hen', 'de kip'], ['farm animals/duck', 'de eend'], ['su/gadda', 'de snoek']], ZO = [['farm animals/sheep', 'het schaap'], ['farm animals/cow', 'de koe'], ['animals/cat', 'de kat'], ['animals/rabbit', 'het konijn']], VI = [['su/gadda', 'de snoek'], ['su/abborre', 'de baars'], ['pets/goldfish', 'de goudvis']];
      const M = [['!nest1', 'Er liggen eitjes in het nest.', 'eitjes'], ['!nest2', 'De jongen krijgen wormen.', 'jongen'], ['su/amsel', 'De jonge vogel vliegt uit.', 'uitvliegen']];
      const BE = [['', 'een lam', '', 'groeit in de buik van het schaap'], ['', 'een kuiken', '', 'komt uit een ei met een harde schaal'], ['', 'een jonge vis', '', 'komt uit een zacht eitje in het water']];
      const q = [['Wie geeft het jong melk?', 'het schaap', ['de merel', 'de snoek']], ['Wie legt eitjes in het water?', 'de snoek', ['de kip', 'de kat']], ['Wie brengt wormen naar het nest?', 'de merel', ['de koe', 'de snoek']], ['Wie heeft een vacht?', 'de kat', ['de eend', 'de baars']], ['Wie krijgt jongen met veren?', 'de eend', ['het konijn', 'de goudvis']]];
      if (lv === 1) return [c.vf('Komt het jong uit een ei? Kruis aan.', EI, ZO, 5, { labels: JN, min: 62, max: 78 }), c.ordre('De merel wordt groot. Schrijf 1, 2, 3.', M, { cols: 3, min: 184, max: 215, figMax: 110 })];
      if (lv === 2) return [c.tri('Wat is het? Kruis aan.', ['vogel', 'zoogdier', 'vis'], [EI.slice(0, 3), ZO, VI], 6, { colW: 108, min: 56, max: 70, sizes: [2, 2, 2] }), c.relie('Hoe begint het leven? Trek een lijn.', BE, 3, { min: 46, max: 62, lw: 200, rw: 380 })];
      return [c.q('Lees en kruis aan.', q, 3), c.S.sort('Merel of lam? Kruis aan.', ['de merel', 'het lam'], c.S.T([['Hij komt uit een ei.', 'Hij krijgt veren.', 'Hij eet wormen in het nest.'], ['Het drinkt melk.', 'Het heeft een vacht.', 'Het kan snel na de geboorte staan.']], 4, c.ctx, c.key()).map(({ c: j, x }) => ({ text: x.replace(/^(Hij|Het) (komt|krijgt|eet|drinkt|heeft|kan)/, (m, a, w) => w[0].toUpperCase() + w.slice(1)), key: j, noLetter: false })), { min: 42 }), c.ecris('Wat is anders bij een vis?', 2, 'Een jonge vis')];
    } });

  P.push({ id: 'G1-640', replaces: true, per: 4, title: 'Lijkt het jong op zijn ouders?', but: 'Zien wat hetzelfde en wat anders is bij een jong en zijn ouders.',
    ins: ['Welk jong hoort bij welk dier? Trek een lijn. Teken een jong dier.', 'Welk jong hoort erbij? Trek een lijn. Wat is hetzelfde, wat is anders? Kruis aan.', 'Schrijf de naam van het jong. Vergelijk ouder en jong. Schrijf twee zinnen.'],
    how: 'Leg foto’s van dieren en hun jongen door elkaar. Laat de kinderen steeds zeggen wat hetzelfde is en wat anders.',
    know: 'Een jong lijkt vaak op zijn ouders, maar het is nooit precies hetzelfde: de kleur of de vlekken kunnen anders zijn. Bij sommige dieren lijkt het jong eerst helemaal niet: een kikkervisje heeft geen poten.',
    safe: 'Praat over dieren, niet over de families in de klas: niet elk kind woont bij zijn biologische ouders of lijkt op hen.',
    lv: (lv, c) => {
      const J = [['farm animals/cow', 'de koe', 'farm animals/calf', 'het kalf'], ['farm animals/hen', 'de kip', 'farm animals/chick', 'het kuiken'], ['farm animals/sheep', 'het schaap', 'farm animals/lamb', 'het lam'], ['farm animals/horse', 'het paard', 'w:fol', 'het veulen'], ['w:sugga', 'het varken', 'w:kulting', 'de big']];
      const zw = [['twee poten', 'een snavel', 'zwemvliezen aan de poten'], ['witte veren', 'een oranje snavel']], koe = [['vier poten', 'een staart', 'twee oren'], ['een uier met melk', 'zwaar en groot']], paard = [['vier hoeven', 'een staart', 'een lang hoofd'], ['heel groot en sterk', 'kan een mens dragen']];
      const w = c.un([['de zwaan', 'animals/swan', '!jongezwaan', zw, 'jonge zwaan'], ['de koe', 'farm animals/cow', 'farm animals/calf', koe, 'kalf'], ['het paard', 'farm animals/horse', 'w:fol', paard, 'veulen'], ['de koe', 'farm animals/cow', 'farm animals/calf', koe, 'kalf'], ['de zwaan', 'animals/swan', '!jongezwaan', zw, 'jonge zwaan']]);
      const verg = (n) => c.vf('Hebben ze het allebei? Kruis aan.', w[3][0], w[3][1], n, { labels: ['allebei', 'alleen de ouder'], min: 42, max: 54 });
      const duo = { ...c.art(`Kijk goed naar ${w[0]} en ${w[4] === 'jonge zwaan' ? 'de' : 'het'} ${w[4]}.`, () => D.duo(K, [[w[1], w[0]], [w[2], (w[4] === 'jonge zwaan' ? 'de ' : 'het ') + w[4]]], c.fig), { min: 84, words: [w[4]] }), plain: true };
      if (lv === 1) return [c.relie('Welk jong hoort erbij? Trek een lijn.', J, 4, { min: 76, max: 102, lw: 260, rw: 260 }), c.dessine('Teken een dier met zijn jong.', '', { min: 150, max: 270 })];
      if (lv === 2) return [c.relie('Welk jong hoort erbij? Trek een lijn.', J, 4, { min: 56, max: 78, lw: 260, rw: 260 }), duo, verg(3)];
      return [c.mots('Hoe heet het jong? Schrijf op.', J.map(([, , f, t]) => [f, t.split(' ')[0], t.split(' ')[1]]), 4, { cols: 2, min: 54, max: 74 }), duo, verg(3), c.ecris('Kies een ander dier met een jong. Wat is hetzelfde? Wat is anders?', 2, 'Ze hebben allebei')];
    } });

  P.push({ id: 'G1-877', per: 4, title: 'Wie eet wat? Een voedselketen', but: 'Een voedselketen maken die begint met een plant.',
    ins: ['Wie eet wat? Trek een lijn. Teken je eigen keten.', 'Zet de keten op volgorde: schrijf 1, 2, 3. Begin met de plant. Kruis aan.', 'Schrijf de keten op. Wat gebeurt er als er iets weg is? Kruis aan en schrijf.'],
    how: 'Speel de keten met kaartjes om de nek: gras, konijn, vos. Ieder pakt de hand van wie hij eet. Vraag dan: wat gebeurt er als er geen gras meer is?',
    know: 'Een voedselketen begint bij een plant: die maakt met zonlicht zijn eigen voedsel. In het echt eet bijna elk dier meer dan één ding, dus de ketens lopen door elkaar.',
    lv: (lv, c) => {
      const E = [['farm animals/rabbit', 'het konijn', 'spring/grass', 'gras'], ['w:talgoxe', 'de koolmees', 'forest creatures/caterpillar', 'een rups'], ['su/ekorre', 'de eekhoorn', '1:gland', 'een eikel'], ['6:heroncendre', 'de reiger', 'forest creatures/frog', 'een kikker'], ['forest creatures/hedgehog', 'de egel', 'su/snigel', 'een slak']];
      const KE = c.un([[['spring/grass', 'gras', 'gras'], ['animals/rabbit', 'konijn', 'konijn'], ['forest creatures/fox', 'vos', 'vos']], [['su/eichenblatt', 'eikenblad', 'eikenblad'], ['forest creatures/caterpillar', 'rups', 'rups'], ['w:talgoxe', 'koolmees', 'koolmees']], [['vegetables/lettuce', 'sla', 'sla'], ['su/snigel', 'slak', 'slak'], ['forest creatures/hedgehog', 'egel', 'egel']], [['1:gland', 'eikel', 'eikel'], ['farm animals/mouse', 'muis', 'muis'], ['forest creatures/owl', 'uil', 'uil']], [['spring/grass', 'gras', 'gras'], ['forest creatures/grasshopper', 'sprinkhaan', 'sprinkhaan'], ['forest creatures/frog', 'kikker', 'kikker']]]);
      const A = KE.map((x) => x[1]), LW = { gras: 'het gras', konijn: 'het konijn', vos: 'de vos', eikenblad: 'het eikenblad', rups: 'de rups', koolmees: 'de koolmees', sla: 'de sla', slak: 'de slak', egel: 'de egel', eikel: 'de eikel', muis: 'de muis', uil: 'de uil', sprinkhaan: 'de sprinkhaan', kikker: 'de kikker' }, W2 = A.map((x) => LW[x]);
      const q = [[`Wie eet ${W2[1]}?`, W2[2], [W2[0], 'niemand']], [`Wat eet ${W2[1]}?`, W2[0], [W2[2], 'een steen']], ['Wie staat aan het begin van de keten?', 'een plant', ['een dier dat dieren eet', 'een mens']]];
      const HL = (s) => s[0].toUpperCase() + s.slice(1), weg = c.S.ask('Denk na en kruis aan.', c.S.Q([{ q: `Stel: ${W2[0]} is er niet meer. Wat gebeurt er met ${W2[1]}?`, a: `${HL(W2[1])} heeft minder te eten.`, w: [`${HL(W2[1])} heeft meer te eten.`, 'Er verandert niets.'] }, { q: `Stel: ${W2[1]} is er niet meer. Wie krijgt er honger?`, a: W2[2], w: [W2[0], 'de zon'] }], 1, c.ctx, c.key(), 3), { stack: true });
      if (lv === 1) return [c.relie('Wie eet wat? Trek een lijn.', E, 4, { min: 74, max: 98, lw: 260, rw: 240 }), c.dessine('Maak een keten. Dier 1 eet de plant. Dier 2 eet dier 1. Teken.', ['plant', 'dier 1', 'dier 2'], { min: 150, max: 260 })];
      if (lv === 2) return [c.ordre('Maak de keten. Begin met de plant: schrijf 1, 2, 3.', KE, { cols: 3, min: 176, max: 210, figMax: 110 }), c.S.ask('Kijk naar de keten. Kruis aan.', c.S.Q(q.map(([a, b, d]) => ({ q: a, a: b, w: d })), 3, c.ctx, c.key()))];
      return [c.mots('Schrijf de keten op. Begin met de plant.', KE.map((x, i) => ['', ['1 (plant)', '2 (eet 1)', '3 (eet 2)'][i], x[2]]), 3, { fixe: true, min: 48, plus: [] }), weg, c.ecris('Bedenk een andere keten. Wie eet wat? Schrijf het op.', 2, '')];
    } });

  /* ================= 8. geluid */
  P.push({ id: 'G1-626', replaces: true, per: 5, title: 'Geluid trilt: voel je het?', but: 'Voelen en zien dat iets trilt als het geluid maakt.',
    ins: ['Wat trilt er? Trek een lijn. Voel aan je keel terwijl je zoemt. Teken.', 'Doe drie proefjes: trilt het? Zet een kruis. Is het waar? Kruis aan.', 'Doe de proefjes. Schrijf op wat er trilt. Trek een lijn. Maak de zin af.'],
    how: 'Zet drie proefjes klaar: een elastiek om een bakje, een liniaal die over de tafelrand steekt en een trommel met rijstkorrels. Laat de kinderen ook hun hand op hun keel leggen en “mmmm” zeggen.',
    know: 'Alles wat geluid maakt, trilt: het gaat heel snel heen en weer. Stopt het trillen, dan stopt het geluid. De lucht brengt de trilling naar je oor.',
    safe: 'Schiet geen elastiek weg. Houd de liniaal goed vast op de tafel.',
    lv: (lv, c) => {
      const T = [['music/drum', 'de trommel', '', 'het vel trilt'], ['music/guitar', 'de gitaar', '', 'de snaar trilt'], ['christmas/bell', 'de bel', '', 'het metaal trilt'], ['!liniaal', 'de liniaal', '', 'het stuk dat uitsteekt trilt'], ['k:hej', 'je stem', '', 'je keel trilt van binnen']];
      const vf = [['Als iets geluid maakt, trilt het.', 'Stopt de snaar met trillen? Dan stopt het geluid.', 'Je kunt je stem voelen in je keel.', 'Rijst op een trommel springt als je slaat.'], ['Een trommel maakt geluid zonder te trillen.', 'Een stille bel trilt het hardst.', 'Met je ogen dicht hoor je minder.', 'De rijst blijft stil liggen als je hard slaat.']];
      const ts = D.test(K, lv === 3 ? 'Doe de proefjes. Schrijf op wat er trilt.' : 'Doe de proefjes. Voel of zie je dat het trilt? Zet een kruis.', [['zoem “mmmm” met je hand op je keel', null], ['trek aan een elastiek om een bakje', null], ['sla op een trommel met rijst erop', null]], lv === 3 ? ['wat trilt er?'] : ['ik voel het', 'ik zie het', 'niets'], c.fig, true, lv === 3);
      if (lv === 1) return [c.relie('Wat trilt er? Trek een lijn.', T, 4, { min: 66, max: 90, lw: 240, rw: 300 }), c.dessine('Leg je hand op je keel en zoem. Teken jezelf. Waar voel je het?', '', { min: 180, max: 290 })];
      if (lv === 2) return [ts, c.vf('Is het waar? Kruis aan.', vf[0], vf[1], 5, { min: 44, max: 58 })];
      return [ts, c.relie('Wat trilt er? Trek een lijn.', T, 3, { min: 60, max: 68, lw: 240, rw: 300 }), c.ecris('Je slaat op een bel en houdt hem dan vast. Wat hoor je? Waarom?', 2, 'Als ik de bel vasthoud,')];
    } });

  P.push({ id: 'G1-627', replaces: true, per: 5, title: 'Geluid laat dingen bewegen', but: 'Met een proefje laten zien dat geluid iets kan laten bewegen.',
    ins: ['Schrijf 1, 2, 3 bij het proefje. Doe het en teken. Kruis aan.', 'Schrijf 1, 2, 3, 4. Doe het proefje: zacht en hard. Zet een kruis.', 'Doe het proefje zacht en hard. Schrijf op wat je ziet en leg het uit.'],
    how: 'Span plasticfolie strak over een kom en strooi er een paar rijstkorrels op. Sla vlak ernaast op een bakblik, zonder de kom of de tafel aan te raken. De korrels springen.',
    know: 'Geluid gaat door de lucht als een trilling. De trilling duwt tegen de folie, en de folie laat de korrels springen. Bij harder geluid springen ze hoger. Raakt iemand de tafel aan? Dan weet je niet zeker of het door het geluid komt.',
    safe: 'Sla niet vlak bij iemands oor op het bakblik.',
    lv: (lv, c) => {
      const ST = [['!kom1', 'Span folie over een kom.', 'folie'], ['!kom2', 'Leg rijst op de folie.', 'rijst'], ['!kom3', 'Maak geluid naast de kom.', 'geluid'], ['!kom4', 'Kijk: de rijst springt.', 'kijken']];
      const q = [['Wat laat de rijst springen?', 'het geluid', ['de wind', 'de kleur van de kom']], ['Je slaat harder. Wat doet de rijst?', 'De rijst springt hoger.', ['De rijst ligt stil.', 'De rijst springt minder hoog.']], ['Je bent stil. Wat doet de rijst?', 'De rijst blijft liggen.', ['De rijst springt het hoogst.', 'De rijst springt een beetje.']], ['Welk geluid laat de rijst het hoogst springen?', 'hard geluid', ['zacht geluid', 'geen geluid']], ['Waarmee maak je het geluid?', 'met een bakblik', ['met de rijst', 'met de folie']]];
      const t = D.test(K, lv === 3 ? 'Doe het proefje drie keer. Schrijf op wat de rijst doet.' : 'Doe het proefje drie keer. Wat doet de rijst? Zet een kruis.', [['stil', null], ['zacht geluid', null], ['hard geluid', null]], lv === 3 ? ['wat doet de rijst?'] : ['ligt stil', 'springt laag', 'springt hoog'], c.fig, true, lv === 3);
      if (lv === 1) return [c.ordre('Wat doe je eerst? Schrijf 1, 2, 3.', ST.slice(0, 3), { cols: 3, min: 190, max: 225, figMax: 120 }), c.dessine('Doe het proefje. Teken de rijst.', ['als het stil is', 'als je slaat'], { min: 170, max: 260 }), c.q('Kruis aan.', q, 1)];
      if (lv === 2) return [c.ordre('Wat doe je? Schrijf 1, 2, 3, 4.', ST, { cols: 4, min: 206, max: 230, figMax: 110 }), t, c.q('Kruis aan.', q, 1)];
      return [t, c.q('Kruis aan.', q, 1), c.ecris(...[['Je hebt de kom niet aangeraakt. Waarom springt de rijst dan toch?', 3, 'De rijst springt, want'], ['Wat is het verschil tussen zacht en hard geluid?', 3, 'Bij hard geluid'], ['Wat ging er door de lucht van het bakblik naar de kom?', 3, 'Door de lucht ging'], ['Wat gebeurt er als je de tafel aanraakt? Waarom mag dat niet?', 3, 'Als ik de tafel aanraak,'], ['Wat zou er gebeuren met zout in plaats van rijst?', 3, 'Ik denk dat zout']][(c.no - 1) % 5])];
    } });

  P.push({ id: 'G1-628', replaces: true, per: 5, title: 'De bekertelefoon', but: 'Een bekertelefoon maken, testen en opschrijven wanneer hij werkt.',
    ins: ['Hoe maak je hem? Schrijf 1, 2, 3, 4. Werkt het zo? Kruis aan.', 'Schrijf 1, 2, 3, 4. Test de telefoon. Kun je elkaar horen? Zet een kruis.', 'Test de telefoon drie keer. Schrijf op wat je hoort. Maak hem beter.'],
    how: 'Prik een gaatje in de bodem van twee papieren bekers, haal een touw van vijf meter erdoor en leg er een knoop in. Houd het touw strak; niemand raakt het aan. De een fluistert, de ander luistert.',
    know: 'Je stem laat de beker trillen, de beker laat het touw trillen, en het touw brengt de trilling naar de andere beker. Hangt het touw slap, dan komt de trilling er niet door.',
    safe: 'Een volwassene prikt de gaatjes. Span het touw niet waar iemand loopt. Niet hard in de beker roepen.',
    lv: (lv, c) => {
      const B = [['!beker1', 'Prik een gaatje in elke beker.', 'gaatje'], ['!beker2', 'Haal het touw erdoor.', 'touw'], ['!beker3', 'Leg een knoop in het touw.', 'knoop'], ['!beker4', 'Trek het touw strak en praat.', 'praten']];
      const W = [['!touwstrak', 'Het touw is strak.']], N = [['!touwslap', 'Het touw hangt slap.'], ['!touwvast', 'Iemand houdt het touw vast.']];
      const t = D.test(K, lv === 3 ? 'Test de telefoon drie keer. Schrijf op wat je hoort.' : 'Test de telefoon. Hoe hoor je elkaar? Zet een kruis.', [['het touw is strak', '!touwstrak'], ['het touw hangt slap', '!touwslap'], ['iemand houdt het touw vast', '!touwvast']], lv === 3 ? ['wat hoor je?'] : ['goed', 'een beetje', 'niet'], c.fig, true, lv === 3);
      const q = [['Wat brengt je stem naar de andere beker?', 'het touw', ['de tafel', 'het licht']], ['Hoe houd je het touw?', 'strak', ['slap', 'in een knoop om je arm']], ['Je hoort niets. Wat doe je eerst?', 'Ik kijk of het touw strak is.', ['Ik gooi de beker weg.', 'Ik schreeuw in het touw.']], ['Hoeveel bekers heb je nodig?', 'twee', ['één', 'vijf']], ['Jij praat in de beker. Wat doet de ander?', 'luisteren', ['ook praten', 'aan het touw schudden']]];
      if (lv === 1) return [c.ordre('Hoe maak je hem? Schrijf 1, 2, 3, 4.', B, { cols: 4, min: 226, max: 265, figMax: 120 }), c.vf('Werkt de telefoon zo goed? Kruis aan.', W.concat([['!beker4', 'We praten om de beurt.']]), N, 3, { labels: JN, min: 72, max: 96, figMax: 88 })];
      if (lv === 2) return [c.ordre('Hoe maak je hem? Schrijf 1, 2, 3, 4.', B, { cols: 4, min: 206, max: 310, figMax: 140 }), t];
      return [t, c.q('Kruis aan.', q, 1), c.dessine('Hoe kan jouw telefoon beter? Teken je plan.', '', { min: 100, max: 180 }), c.ecris('Wat verander je?', 1, 'Ik neem')];
    } });

  P.push({ id: 'G1-161', per: 5, title: 'Blazen en fluiten: geluid met lucht', but: 'Ontdekken hoe je met lucht geluid maakt en hoog en laag hoort.',
    ins: ['Maak je geluid door te blazen? Kruis aan. Maak een fluit van een rietje.', 'Blazen, slaan of tokkelen? Kruis aan. Blaas over drie flessen en kruis aan.', 'Blaas over drie flessen. Schrijf op wat je hoort. Leg het uit.'],
    how: 'Zet drie dezelfde glazen flessen klaar: met weinig, half en veel water. Blaas schuin over de rand. Zet ze samen op volgorde van laag naar hoog.',
    know: 'Als je over een fles blaast, trilt de lucht in de fles. Is er veel lucht (weinig water), dan klinkt het laag. Is er weinig lucht (veel water), dan klinkt het hoog. Tik je tegen het glas, dan is het juist andersom.',
    safe: 'Ieder kind heeft een eigen fles of rietje. Een glazen fles blijft op de tafel staan.',
    lv: (lv, c) => {
      const BL = [['music/flute', 'de fluit'], ['music/trumpet', 'de trompet'], ['o:visselpipa', 'het fluitje'], ['music/trombone', 'de trombone'], ['music/saxophone', 'de saxofoon']], SL = [['music/drum', 'de trommel'], ['music/cymbals', 'de bekkens'], ['music/xylophone', 'de xylofoon']], TO = [['music/guitar', 'de gitaar'], ['music/harp', 'de harp']];
      const q = [['Er zit veel lucht in de fles. Hoe klinkt hij als je blaast?', 'laag', ['hoog']], ['Er zit weinig lucht in de fles. Hoe klinkt hij als je blaast?', 'hoog', ['laag']], ['Wat trilt er als je over de fles blaast?', 'de lucht', ['de dop']]];
      const vf = [['Een fluit maakt geluid met lucht.', 'Een muis piept hoog.', 'Een grote toeter klinkt laag.', 'In een lege fles zit lucht.'], ['Een trommel maakt geluid door te blazen.', 'In een lege fles zit water.', 'Een fluit werkt zonder lucht.', 'Een muis bromt laag.']];
      const fl = D.test(K, lv === 3 ? 'Blaas over de flessen. Schrijf: laag, midden of hoog.' : 'Blaas over drie flessen. Hoe klinkt het? Zet een kruis.', [['weinig water', '2:flaska1'], ['half vol', '2:flaska2'], ['veel water', '2:flaska3']], lv === 3 ? ['zo klinkt het'] : ['laag', 'ertussenin', 'hoog'], c.fig, true, lv === 3);
      if (lv === 1) return [c.vf('Maak je geluid door te blazen? Kruis aan.', BL, SL.concat(TO), 5, { labels: JN, min: 62, max: 80 }), c.dessine('Knijp een rietje plat. Knip er een punt aan en blaas. Teken hoe jij geluid maakt.', '', { min: 150, max: 260 })];
      if (lv === 2) return [c.tri('Wat doe je? Kruis aan.', ['blazen', 'slaan', 'tokkelen'], [BL, SL, TO], 5, { colW: 108, min: 56, max: 68, sizes: [2, 2, 1] }), fl];
      return [fl, c.q('Kruis aan.', q, 1), c.vf('Is het waar? Kruis aan.', vf[0], vf[1], 2, { min: 42 }), c.ecris('Hoe laat je de fles lager klinken?', 2, 'Ik')];
    } });

  P.push({ id: 'G2-859', per: 5, title: 'Hard en zacht: pas op je oren', but: 'Geluiden ordenen van zacht naar hard en je oren beschermen.',
    ins: ['Zacht of hard? Kruis aan. Maak een zacht en een hard geluid en teken.', 'Zacht of hard? Kruis aan. Wat doe je voor je oren? Lees en kruis aan.', 'Zet de geluiden op volgorde van zacht naar hard. Wat doe je? Schrijf.'],
    how: 'Laat de klas een minuut luisteren met de ogen dicht. Zet de geluiden daarna in een rij van zacht naar hard. Speel dirigent: hand laag is zacht, hand hoog is hard.',
    know: 'Hoe hard een geluid voor jou is, hangt ook af van hoe dichtbij je bent. Heel hard geluid kan je oor beschadigen, en dat wordt niet meer beter. Piept je oor na afloop, dan was het te hard.',
    safe: 'Vuurwerk en harde muziek: houd afstand en draag oorkappen.',
    lv: (lv, c) => {
      const Z = [['2:lovbrunt', 'een blad dat valt'], ['c:viska', 'fluisteren'], ['insects and bugs/butterfly', 'een vlinder'], ['animals/cat', 'een kat die sluipt']], H = [['music/drum', 'slaan op een trommel'], ['tools/electric_drill', 'een boor'], ['vehicles/fire_truck', 'een sirene'], ['Things That Fly/jet', 'een vliegtuig dichtbij'], ['2:motorsag', 'een kettingzaag']];
      const R = c.un([[['', 'een blad dat valt', 'blad'], ['', 'praten in de klas', 'praten'], ['', 'een kettingzaag vlakbij', 'kettingzaag']], [['', 'fluisteren in een oor', 'fluisteren'], ['', 'een stofzuiger in de kamer', 'stofzuiger'], ['', 'een sirene naast je', 'sirene']], [['', 'een muis die loopt', 'muis'], ['', 'twee mensen die praten', 'praten'], ['', 'een vliegtuig dat naast je start', 'vliegtuig']], [['', 'je eigen adem', 'adem'], ['', 'een stofzuiger in de kamer', 'stofzuiger'], ['', 'vuurwerk vlakbij', 'vuurwerk']], [['', 'een veer die valt', 'veer'], ['', 'praten aan tafel', 'praten'], ['', 'een boor in de muur naast je', 'boor']]]);
      const q = [['Iemand boort vlak bij jou in de muur. Wat doe je?', 'Ik ga verder weg.', ['Ik blijf gewoon zitten.', 'Ik praat harder.']], ['Door je koptelefoon hoor je je zusje niet roepen. Wat doe je?', 'Ik zet het geluid zachter.', ['Ik zet het geluid harder.', 'Ik roep harder terug.']], ['Je gaat kijken bij de motorrace. Wat neem je mee?', 'oorkappen', ['een trommel', 'een zaklamp']]];
      if (lv === 1) return [c.vf('Zacht of hard? Kruis aan.', Z, H, 5, { labels: ['zacht', 'hard'], min: 62, max: 78 }), c.dessine('Maak zelf geluid. Teken wat je doet.', ['zacht', 'hard'], { min: 150, max: 260 })];
      if (lv === 2) return [c.vf('Zacht of hard? Kruis aan.', Z, H, 4, { labels: ['zacht', 'hard'], min: 58, max: 68 }), c.q('Wat doe je? Kruis aan.', q, 2, { stack: true })];
      return [c.etapes('Van zacht naar hard. Schrijf 1, 2, 3. Begin bij het zachtste.', R, { min: 46, max: 60 }), c.q('Wat doe je? Kruis aan.', q, 2, { stack: true }), c.ecris('Welk geluid vind jij te hard? Wat doe je dan?', 1, 'Ik vind')];
    } });

  /* ================= 9. materialen, drijven en zinken */
  P.push({ id: 'G1-898', per: 5, title: 'Sorteren: ruw of glad, zwaar of licht', but: 'Voorwerpen sorteren op een eigenschap die je kunt voelen of wegen.',
    ins: ['Ruw of glad? Zwaar of licht? Kruis aan. Zoek zelf iets en teken.', 'Ruw of glad? Kruis aan. Zwaar of licht? Denk na en kruis aan.', 'Sorteer vijf dingen uit de klas op twee manieren. Schrijf op en vergelijk.'],
    how: 'Leg twee hoepels op de grond en kies samen één eigenschap: ruw of glad. Leg dezelfde spullen daarna opnieuw neer op zwaar of licht. Zo zien de kinderen dat een ding meer dan één eigenschap heeft.',
    know: 'Groot is niet altijd zwaar: een grote ballon is lichter dan een klein steentje. Bij twijfel weeg je met een balans.',
    lv: (lv, c) => {
      const GL = [['6:vitre', 'een raam'], ['toys/balloon', 'een ballon'], ['6:billeacier', 'een ijzeren kogel'], ['5:tasseeau', 'een kop'], ['classroom/ruler', 'een liniaal']];
      const RUW = [['1:ecorce', 'boomschors'], ['w:tallkotte', 'een dennenappel'], ['6:brique1', 'een baksteen'], ['!schuurpapier', 'schuurpapier']];
      const ZW = [['6:brique1', 'een baksteen'], ['kitchen tools/pan', 'een volle pan'], ['6:seaueau', 'een emmer water'], ['vehicles/bicycle', 'een fiets']], LI = [['6:plume', 'een veer'], ['toys/balloon', 'een ballon'], ['su/nasduk', 'een zakdoekje'], ['2:lovbrunt', 'een blad']];
      const q = [['Een grote ballon en een kleine baksteen. Wat is zwaarder?', 'de baksteen', ['de ballon', 'even zwaar']], ['Een volle emmer en een lege emmer. Wat is zwaarder?', 'de volle emmer', ['de lege emmer', 'even zwaar']], ['Een veer en een appel. Wat is zwaarder?', 'de appel', ['de veer', 'even zwaar']], ['Een kussen vol veren en een zelfde kussen vol zand. Wat is zwaarder?', 'het kussen vol zand', ['het kussen vol veren', 'even zwaar']]];
      if (lv === 1) return [c.vf('Ruw of glad? Kruis aan.', RUW, GL, 4, { labels: ['ruw', 'glad'], min: 58, max: 72 }), c.vf('Zwaar of licht? Kruis aan.', ZW, LI, 3, { labels: ['zwaar', 'licht'], min: 58, max: 72 }), c.dessine('Zoek in de klas iets glads. Teken het.', '', { min: 100, max: 180 })];
      if (lv === 2) return [c.vf('Ruw of glad? Kruis aan.', RUW, GL, 5, { labels: ['ruw', 'glad'], min: 58, max: 68 }), c.q('Denk na en kruis aan.', q, 2)];
      const t = D.test(K, 'Kies vijf dingen uit de klas. Schrijf ze op. Voel en zet twee kruizen in elke rij.', Array(5).fill(['', null]), ['ruw', 'glad', 'zwaar', 'licht'], c.fig, false);
      return [t, c.q('Denk na en kruis aan.', q, 1), c.ecris('Welk ding is glad en ook zwaar? Of vond je er geen?', 2, '')];
    } });

  P.push({ id: 'G1-642', replaces: true, per: 5, title: 'Ik ontwerp een vlot', but: 'Een vlot tekenen, bouwen, testen en verbeteren.',
    ins: ['Drijft het? Kruis aan. Teken je vlot. Test het in het water en zet een kruis.', 'Drijft het? Kruis aan. Teken je vlot, bouw het en tel de munten.', 'Waar maak je het van? Kruis aan. Teken je plan. Bouw, test en maak het beter.'],
    how: 'Werk in groepjes van drie. Eerst tekenen, dan pas bouwen. Test in een bak water: leg de munten er een voor een op, in het midden.',
    know: 'Een breed, plat vlot van licht materiaal draagt meer dan een smal vlot. Karton wordt slap van water. Ingenieurs werken ook zo: ontwerpen, testen, verbeteren.',
    safe: 'Blijf bij de bak water en veeg natte plekken meteen droog. Drijven op een vlot in de sloot doe je niet.',
    lv: (lv, c) => {
      const JA = [['w:korkar', 'kurken'], ['w:pinnar', 'stokjes'], ['6:bouteillefermee', 'een lege, dichte fles'], ['6:planchette', 'een plankje']], NE = [['w:sten', 'een steen'], ['6:clefer', 'een sleutel'], ['6:billeacier', 'een ijzeren kogel'], ['tools/nail', 'een spijker'], ['6:cuilleremetal', 'een lepel']];
      const M = [['w:korkar', 'kurken'], ['w:pinnar', 'stokjes'], ['6:bouteillefermee', 'lege flessen'], ['w:snore', 'touw'], ['w:tejp', 'tape']];
      const rap = D.test(K, 'Test je vlot. Hoeveel munten draagt het? Schrijf het getal.', [['test 1', null], ['test 2', null]], ['zoveel munten'], c.fig, true, true);
      if (lv === 1) return [c.vf('Drijft het? Kruis aan. Test het daarna in water.', JA, NE, 4, { labels: JN, min: 58, max: 74 }), c.dessine('Teken jouw vlot.', '', { min: 190, max: 300 }), c.liste('Test je vlot in het water. Wat zag je?', ['Het vlot blijft drijven.', 'Het vlot zakt een beetje.', 'Het vlot zinkt.'], { cols: 3, min: 54, max: 64 })];
      if (lv === 2) return [c.vf('Drijft het? Kruis aan. Test het daarna in water.', JA, NE, 3, { labels: JN, min: 58, max: 66 }), c.dessine('Teken je vlot. Schrijf erbij waar je het van maakt.', '', { min: 160, max: 230 }), rap];
      return [c.liste('Waar maak je je vlot van? Kruis aan.', M, { cols: 5, min: 84, max: 96, figMax: 50 }), c.dessine(c.un(['Jouw opdracht: het vlot draagt tien munten. Teken je plan.', 'Jouw opdracht: een speelgoedpoppetje blijft droog. Teken je plan.', 'Jouw opdracht: gebruik geen tape. Teken je plan.', 'Jouw opdracht: het vlot is niet groter dan je hand. Teken je plan.', 'Jouw opdracht: gebruik maar twee soorten spullen. Teken je plan.']), '', { min: 134, max: 210 }), rap, c.ecris('Wat maak je anders, zodat het vlot meer draagt?', 2, 'Ik maak')];
    } });

  P.push({ id: 'G2-909', per: 5, title: 'Twee vlotten testen: hoeveel munten?', but: 'Twee vlotten eerlijk testen en de uitkomst in een tabel zetten.',
    ins: ['Tel de munten op elk vlot. Welk vlot draagt meer? Kruis aan. Teken.', 'Lees de tabel. Welk vlot is sterker? Is het een eerlijke test? Kruis aan.', 'Test zelf twee vlotten, drie keer. Schrijf de getallen op en trek een conclusie.'],
    how: 'Maak twee vlotten die maar in één ding verschillen, bijvoorbeeld vijf of tien stokjes. Gebruik bij allebei dezelfde bak, hetzelfde water en dezelfde munten. Test elk vlot drie keer.',
    know: 'Een test is eerlijk als je maar één ding verandert. De getallen op het blad komen van een klas die we hebben verzonnen; jullie eigen getallen kunnen anders zijn.',
    safe: 'Stop geen munten in je mond. Veeg water op de vloer meteen op.',
    lv: (lv, c) => {
      const G = c.un([[6, 9], [11, 7], [5, 8], [12, 9], [7, 10]]), T = c.un([[[6, 7, 6], [9, 10, 9]], [[12, 11, 12], [8, 7, 8]], [[5, 6, 5], [9, 8, 9]], [[13, 12, 12], [9, 10, 9]], [[7, 7, 8], [11, 10, 11]]]), so = (a) => a.reduce((x, y) => x + y, 0), sterk = so(T[0]) > so(T[1]) ? 'vlot A' : 'vlot B', zwak = sterk === 'vlot A' ? 'vlot B' : 'vlot A';
      const E = [['We nemen voor beide vlotten dezelfde munten.', 'We testen in dezelfde bak water.', 'We testen elk vlot drie keer.', 'We leggen de munten steeds zacht neer.'], ['Vlot A krijgt munten, vlot B krijgt stenen.', 'We gooien de munten op vlot B, maar leggen ze zacht op vlot A.', 'We testen vlot A in water en vlot B op tafel.', 'We tellen alleen bij vlot A.']];
      if (lv === 1) return [{ ...c.grand('Kijk naar de vlotten.', 'vlotten', [640, 220], () => D.vlotten(G), { min: 200, max: 230 }), plain: true }, c.mots('Hoeveel munten liggen erop? Schrijf het getal.', [['', 'vlot A', String(G[0])], ['', 'vlot B', String(G[1])]], 2, { cols: 2, nobank: true, fixe: true, min: 52, max: 64 }), c.S.ask('Kruis aan.', [{ q: 'Welk vlot draagt de meeste munten?', f: null, o: ['vlot A', 'vlot B'], r: G[0] > G[1] ? 0 : 1 }]), c.dessine('Hoe wordt een vlot sterker? Teken je idee.', '', { min: 130, max: 230 })];
      if (lv === 2) return [{ ...c.art('Een klas testte twee vlotten. Zoveel munten bleven erop.', () => D.vlottabel(K, T), { min: 132, words: T.flat().map(String) }), plain: true }, c.S.ask('Lees de tabel. Kruis aan.', c.S.Q([{ q: 'Welk vlot is het sterkst?', a: sterk, w: [zwak] }, { q: 'Hoeveel munten lagen er op vlot A bij test 1?', a: String(T[0][0]), w: [String(T[1][0])] }, { q: 'Hoeveel munten lagen er op vlot B bij test 3?', a: String(T[1][2]), w: [String(T[0][2])] }], 2, c.ctx, c.key(), 2)), c.vf('Is dit eerlijk testen? Kruis aan.', E[0], E[1], 4, { labels: ['eerlijk', 'niet eerlijk'], min: 46, max: 60 })];
      const t = D.test(K, 'Test twee vlotten, elk drie keer. Schrijf het aantal munten op.', [['vlot A', null], ['vlot B', null]], ['test 1', 'test 2', 'test 3'], c.fig, true, true);
      return [c.dessine('Teken je twee vlotten. Wat is er anders?', ['vlot A', 'vlot B'], { min: 130, max: 200 }), t, c.vf('Is dit eerlijk testen? Kruis aan.', E[0], E[1], 2, { labels: ['eerlijk', 'niet eerlijk'], min: 46 }), c.ecris('Welk vlot is sterker? Hoe weet je dat?', 2, 'Vlot')];
    } });

  /* ================= 10. zon, maan, bodem en water */
  P.push({ id: 'G1-634', replaces: true, per: 5, title: 'Mijn schaduw door de dag', but: 'Meten hoe een schaduw in de loop van de dag van lengte verandert.',
    ins: ['Welk plaatje hoort erbij? Trek een lijn. Is het waar? Kruis aan.', 'Schrijf 1, 2, 3. Meet je schaduw drie keer. Is het waar? Kruis aan.', 'Meet je schaduw drie keer. Schrijf op en leg uit wat je ziet.'],
    how: 'Ga op een zonnige dag drie keer naar buiten: ’s morgens om negen uur, rond half twee en aan het eind van de schooldag. Trek met stoepkrijt om de voeten en om de schaduw. Het kind staat steeds op dezelfde plek.',
    know: 'De schaduw valt altijd aan de kant tegenover de zon. In Nederland staat de zon in de zomertijd rond twintig voor twee het hoogst; dan is je schaduw het kortst. Op de plaatjes kijken we naar het zuiden: de zon komt links op en gaat rechts onder.',
    safe: 'Kijk nooit recht in de zon, ook niet met een zonnebril. Smeer je in en zet een pet op.',
    lv: (lv, c) => {
      const v = c.no % 4, OM = [['1:ombreMatin#' + v, 'in de ochtend'], ['1:ombreMidi#' + v, 'als de zon het hoogst staat'], ['1:ombreSoir#' + v, 'aan het eind van de middag']];
      const vf = [['Staat de zon hoog? Dan is mijn schaduw kort.', 'Mijn schaduw ligt aan de kant waar de zon niet staat.', 'Mijn schaduw verandert de hele dag.', 'Zonder licht heb ik geen schaduw.'], ['Staat de zon laag? Dan is mijn schaduw heel kort.', 'Mijn schaduw ligt tussen mij en de zon.', 'Mijn schaduw blijft de hele dag even lang.', 'Mijn schaduw heeft de kleur van mijn trui.']];
      const R = [['', 'De zon is net op, aan de linkerkant.', OM[0][0], '', '', 'ochtend'], ['', 'De zon staat heel hoog.', OM[1][0], '', '', 'zon hoog'], ['', 'De zon zakt, aan de rechterkant.', OM[2][0], '', '', 'eind van de middag']];
      const t = (h) => D.test(K, h, [['’s morgens', null], ['als de zon hoog staat', null], ['aan het eind van de dag', null]], ['hoe laat?', 'hoe lang?'], c.fig, true, true);
      if (lv === 1) return [c.relie('Welk plaatje hoort erbij? Trek een lijn.', R, 3, { min: 92, max: 118, lw: 330, rw: 220, figMax: 112 }), c.vf('Is het waar? Kruis aan.', vf[0], vf[1], 4, { min: 44 })];
      if (lv === 2) return [c.ordre('De zon komt links op. Zet de dag op volgorde: schrijf 1, 2, 3.', OM.map(([f, x]) => [f, '', x]), { cols: 3, min: 180, max: 215, figMax: 130 }), t('Meet je schaduw drie keer. Gebruik je voeten of een meetlint.'), c.vf('Is het waar? Kruis aan.', vf[0], vf[1], 2, { min: 42 })];
      return [t('Meet je schaduw drie keer op dezelfde dag.'), c.dessine(c.un(['Teken de zon, een boom en zijn schaduw.', 'Teken de zon, een kind en zijn schaduw.', 'Teken de zon, een paal en zijn schaduw.', 'Teken de zon, een huis en zijn schaduw.', 'Teken de zon, een kat en haar schaduw.']), '', { min: 120, max: 200 }), c.ecris('Wanneer was je schaduw het kortst? Hoe komt dat?', 2, 'Mijn schaduw was het kortst')];
    } });

  P.push({ id: 'G1-637', replaces: true, per: 5, title: 'Hoelang is het licht?', but: 'In een staafdiagram aflezen hoelang het licht is in elke maand.',
    ins: ['Tel de gele vakjes. Hoeveel uur is het licht? Schrijf op en kruis aan.', 'Kleur voor elk uur een vakje. Lees het diagram en kruis aan.', 'Kleur de vakjes. Lees het diagram, reken uit en schrijf op.'],
    how: 'Vraag in de klas: is het al licht als je opstaat? En als je gaat slapen? Vergelijk december en juni.',
    know: 'De getallen gelden voor ongeveer de 21e van de maand in het midden van Nederland, afgerond op hele uren. Rond 21 juni is het bijna 17 uur licht, rond 21 december nog geen 8 uur. Rond 20 maart en 23 september duren dag en nacht ongeveer even lang.',
    lv: (lv, c) => {
      const U = { december: 8, februari: 10, maart: 12, april: 14, juni: 17, augustus: 14, september: 12, oktober: 10 };
      const set = c.un([['december', 'maart', 'juni', 'oktober'], ['juni', 'september', 'december', 'april'], ['februari', 'juni', 'september', 'december'], ['december', 'april', 'juni', 'september'], ['juni', 'oktober', 'december', 'maart']]), L = lv === 1 ? set.slice(0, 3) : set;
      const gelijk = set.find((m) => U[m] === 12), hi = L.reduce((a, b) => (U[b] > U[a] ? b : a)), lo = L.reduce((a, b) => (U[b] < U[a] ? b : a)), an = (x) => L.filter((y) => y !== x);
      const dia = { ...c.art(lv === 1 ? 'Elk geel vakje is een uur licht. Tel en schrijf het getal.' : 'Kleur voor elk uur licht een vakje.', () => D.licht(K, L.map((m) => [m, U[m]]), lv === 1), { min: 40 + L.length * 52, words: L }), key: L.map((m) => `${m}: ${U[m]} uur`).join(' · ') };
      const q = [['In welke maand is het het langst licht?', hi, an(hi).slice(0, 2)], ['In welke maand is het het kortst licht?', lo, an(lo).slice(-2)], ['Hoeveel uur is het licht in ' + L[1] + '?', U[L[1]] + ' uur', [(U[L[1]] + 3) + ' uur', (U[L[1]] - 4) + ' uur']]];
      const D2 = c.S.ask('Lees en kruis aan.', c.S.Q([{ q: 'Je staat om zeven uur op en het is nog donker. Welke maand kan het zijn?', a: 'december', w: ['juni', 'juli'] }, { q: 'Het is negen uur ’s avonds en nog licht. Welke maand kan het zijn?', a: 'juni', w: ['december', 'januari'] }], 1, c.ctx, c.key()));
      if (lv === 1) return [dia, c.q('Kijk naar de vakjes. Kruis aan.', q, 2), c.dessine('Wat doe je buiten als het lang licht is? Teken.', '', { min: 110, max: 230 })];
      if (lv === 2) return [dia, c.q('Lees het diagram. Kruis aan.', q, 2), D2];
      return [dia, c.q('Lees het diagram. Kruis aan.', q, 1), c.mots('Reken uit. Een dag en een nacht zijn samen 24 uur.', [['', `zoveel uur langer licht in ${hi} dan in ${lo}`, String(U[hi] - U[lo])], ['', `uren donker in ${gelijk}`, String(24 - U[gelijk])]], 2, { nobank: true, fixe: true, min: 48 }), c.ecris('Vind je korte of lange dagen fijner? Waarom?', 1, '')];
    } });

  P.push({ id: 'G1-874', per: 5, title: 'Zand, klei en veen: bodemspeurders', but: 'Zand, klei en veen onderzoeken door te kijken, voelen en rollen.',
    ins: ['Welke grond is het? Trek een lijn. Voel aan de grond buiten en teken.', 'Lees en kruis aan: zand, klei of veen? Doe de rolproef en zet een kruis.', 'Onderzoek grond uit de buurt. Schrijf op. Welke grond is het?'],
    how: 'Zet drie bakjes neer met zand, klei en veen of potgrond. Maak de grond een beetje nat en probeer er een rolletje van te maken. Giet er dan water op: waar loopt het het snelst door?',
    know: 'Zand is korrelig en laat water snel door: de duinen en de Veluwe. Klei is vet en kleeft, je kunt er een worstje van rollen: langs de rivieren en in Zeeland. Veen is donker, licht en sponzig: het bestaat uit heel oude plantenresten en houdt veel water vast.',
    safe: 'Gebruik handschoenen of was je handen goed. Pas op voor glas in de grond.',
    lv: (lv, c) => {
      const G = [['!gzand', 'zand', '', 'Ik ben korrelig. Je bouwt er een kasteel van.'], ['!gklei', 'klei', '', 'Ik plak. Je kunt er een pot van maken.'], ['!gveen', 'veen', '', 'Ik ben donker en zacht als een spons.']];
      const q = [['Water loopt er snel doorheen. Welke grond is het?', 'zand', ['klei', 'veen']], ['Je kunt er een gladde worst van rollen. Welke grond is het?', 'klei', ['zand', 'veen']], ['Ik zie resten van oude planten. Welke grond is het?', 'veen', ['zand', 'klei']], ['In de duinen loop je op deze grond.', 'zand', ['klei', 'veen']], ['De boot vaart over een plas. Vroeger haalden mensen hier turf uit de grond.', 'veen', ['zand', 'klei']], ['De grond plakt aan je laarzen als een dikke koek.', 'klei', ['zand', 'veen']]];
      const t = D.test(K, lv === 3 ? 'Onderzoek grond van buiten. Schrijf op wat je merkt.' : 'Doe de rolproef. Kun je er een worstje van rollen? Zet een kruis.', lv === 3 ? [['welke kleur?', null], ['hoe voelt het?', null], ['kun je er een worstje van rollen?', null]] : [['zand', '!gzand'], ['klei', '!gklei'], ['potgrond', '1:terre']], lv === 3 ? ['mijn grond'] : ['ja', 'een beetje', 'nee'], c.fig, true, lv === 3);
      if (lv === 1) return [c.relie('Welke grond is het? Trek een lijn.', G, 3, { min: 84, max: 108, lw: 220, rw: 350 }), c.dessine('Voel aan de grond buiten. Teken wat je ziet: korrels, wortels, een worm?', '', { min: 200, max: 320 })];
      if (lv === 2) return [c.q('Zand, klei of veen? Kruis aan.', q, 3), t];
      return [t, c.q('Zand, klei of veen? Kruis aan.', q, 2), c.ecris('Welke grond heb jij, denk je? Hoe weet je dat?', 2, 'Ik denk')];
    } });

  P.push({ id: 'G1-899', per: 5, title: 'Van plas naar sloot, rivier en zee', but: 'Water in Nederland van klein naar groot ordenen en vergelijken.',
    ins: ['Hoe heet het water? Trek een lijn. Van klein naar groot: schrijf 1, 2, 3, 4.', 'Van klein naar groot: schrijf 1, 2, 3, 4. Lees over het water en kruis aan.', 'Schrijf de naam van het water. Volg de druppel: schrijf 1 tot en met 4. Schrijf.'],
    how: 'Maak buiten een plas en kijk waar het water heen gaat. Zoek daarna op de kaart de dichtstbijzijnde sloot, rivier en de zee.',
    know: 'In een sloot staat het water bijna stil; boeren voeren er water mee af. Een rivier stroomt naar zee. Zeewater is zout, het water in een sloot of rivier is zoet. De Rijn en de Maas komen uit het buitenland en stromen bij ons in de Noordzee.',
    safe: 'Speel nooit alleen bij het water. Ga niet op ijs zonder een volwassene.',
    lv: (lv, c) => {
      const W = [['c:pol', 'de plas', '', '', 'plas'], ['!sloot', 'de sloot', '', '', 'sloot'], ['!rivier', 'de rivier', '', '', 'rivier'], ['c:hav', 'de zee', '', '', 'zee']];
      const B = W.map((x, i) => [x[0], '', '', ['de plas: na de regen op straat', 'de sloot: smal, tussen twee weilanden', 'de rivier: breed, met schepen', 'de zee: je ziet geen overkant'][i], x[4]]);
      const O = W.map((x) => [x[0], '', x[4]]), OT = W.map((x) => [x[0], x[1], x[4]]);
      const q = [['Welk water is zout?', 'de zee', ['de sloot', 'de rivier']], ['Welk water is de volgende dag vaak weg?', 'de plas', ['de rivier', 'de zee']], ['Waar varen grote schepen naar de stad?', 'op de rivier', ['in de sloot', 'in de plas']], ['Waar grazen koeien vlak langs?', 'de sloot', ['de zee', 'de plas op het plein']]];
      const R = [['', 'De druppel valt als regen in de wei.', 'regen'], ['', 'De druppel loopt in de sloot.', 'sloot'], ['', 'De druppel stroomt met de rivier mee.', 'rivier'], ['', 'De druppel komt in de zee.', 'zee']];
      if (lv === 1) return [c.relie('Hoe heet het water? Trek een lijn.', B, 4, { min: 76, max: 96, lw: 200, rw: 370 }), c.ordre('Van klein naar groot. Schrijf 1, 2, 3, 4.', O, { cols: 4, min: 146, max: 180, figMax: 110 })];
      if (lv === 2) return [c.ordre('Van klein naar groot. Schrijf 1, 2, 3, 4.', OT, { cols: 4, min: 172, max: 205, figMax: 110 }), c.q('Lees en kruis aan.', q, 3)];
      return [c.mots('Hoe heet het water? Schrijf op.', W.map((x) => [x[0], 'de', x[4]]), 4, { cols: 2, min: 66, max: 80 }), c.etapes('De reis van een druppel. Schrijf 1, 2, 3, 4.', R, { min: 42, max: 52 }), c.ecris('Welk water is er bij jou in de buurt? Wat kun je er doen?', 2, 'Bij ons')];
    } });

  return P;
};
