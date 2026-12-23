/**
 * _nl-world-1-sci-a.js: groep 3, natuur en techniek, August to January: het bos in de herfst, dieren dichtbij, licht en schaduw,
 * winter: weer en vogels.
 */
'use strict';
const D = require('./_nl-world-1-art.js');
module.exports = (K) => {
  const P = [];

  /* ================= 1. het bos in de herfst */
  P.push({ id: 'G1-754', per: 1, title: 'De boom: wortels, stam, takken en kroon', but: 'De delen van een boom aanwijzen, benoemen en opschrijven.',
    ins: ['Schrijf de letter bij elk deel van de boom. Hoort het bij een boom? Kruis aan.', 'Schrijf de letter bij elk deel. Wat doet het deel? Trek een lijn.', 'Schrijf het woord bij elke letter. Is het waar? Kruis aan. Teken een boom.'],
    how: 'Ga eerst naar een boom op het plein. Voel aan de stam, volg een tak met je ogen en zoek de wortels. Daarna pas het blad.',
    know: 'De wortels houden de boom vast en nemen water op. De stam draagt de kroon. De kroon is alles bovenaan: takken en bladeren samen.',
    lv: (lv, c) => {
      const PA = ['de wortels', 'de stam', 'een tak', 'de kroon'], L = c.melange(PA), at = Object.fromEntries(L.map((x, i) => [x, 'ABCD'[i]]));
      const boom = { ...c.grand('Kijk naar de boom.', 'boom', [440, 250], () => D.boom(at), { min: lv === 1 ? 200 : lv === 2 ? 180 : 156, max: 270 }), plain: true };
      const ja = [['su/eichenblatt', 'een blad'], ['1:ecorce', 'schors'], ['su/buchenzweig', 'een takje'], ['1:gland', 'een eikel'], ['su/kastanie', 'een kastanje']], nee = [['forest creatures/snail', 'een slak'], ['su/smasten', 'steentjes'], ['6:plume', 'een veer'], ['2:svamp', 'een paddenstoel']];
      const doet = [['', 'de wortels', '', 'nemen water op uit de grond'], ['', 'de stam', '', 'draagt de zware kroon'], ['', 'de bladeren', '', 'vangen het licht van de zon'], ['', 'de schors', '', 'beschermt het hout, als een jas']];
      if (lv === 1) return [boom, c.lettres('Welke letter hoort erbij? Schrijf op.', PA.map((t) => [t, at[t]])), c.vf('Komt het van een boom? Kruis aan.', ja, nee, 3, { labels: ['ja', 'nee'], min: 58, max: 72 })];
      if (lv === 2) return [boom, c.lettres('Welke letter hoort erbij? Schrijf op.', PA.map((t) => [t, at[t]]), { min: 44 }), c.relie('Wat doet het deel? Trek een lijn.', doet, 4, { min: 44, max: 58, lw: 220, rw: 350 })];
      return [boom, c.mots('Schrijf het woord bij de letter.', 'ABCD'.split('').map((l, i) => ['', l, L[i].replace(/^(de|een) /, '')]), 4, { cols: 2, min: 48, fixe: true }), c.vf('Is het waar? Kruis aan.', ['De wortels zitten in de grond.', 'De takken zitten aan de stam.', 'De schors zit om de stam.', 'De kroon zit boven aan de boom.'], ['De wortels zitten boven aan de boom.', 'De stam groeit aan een blad.', 'De schors zit om een blad.', 'De kroon zit onder de grond.'], 2, { min: 42 }), c.dessine('Teken een boom die je kent. Teken ook de wortels.', '', { min: 100, max: 200 })];
    } });

  const BOOM = [['1:gland', 'de eikel', 'su/eichenblatt', 'de eik', 'golven'], ['su/kastanie', 'de kastanje', 'su/kastanienblatt', 'de kastanjeboom', 'hand'], ['su/buchecker', 'het beukennootje', 'su/buchenblatt', 'de beuk', 'glad'], ['su/ahornfrucht', 'het neusje', '1:feuilleErable', 'de esdoorn', 'punten'], ['su/lindenfrucht', 'de lindevrucht', 'su/lindenblatt', 'de linde', 'hart']];
  P.push({ id: 'G1-764', per: 1, title: 'Eikel, kastanje, beukennootje: van welke boom?', but: 'Een blad en een vrucht uit het bos bij de goede boom zoeken.',
    ins: ['Welk blad hoort bij de vrucht? Trek een lijn. Plak of teken een blad.', 'Trek een lijn van de vrucht naar het blad. Welke boom is het? Kruis aan.', 'Schrijf op van welke boom het blad is. Lees en kruis aan. Teken je eigen blad.'],
    how: 'Zoek buiten bladeren en vruchten die op de grond liggen. Leg ze naast de plaatjes: kijk naar de vorm, de rand en de grootte. Noem de namen samen.',
    know: 'Een eikel groeit aan de eik, een beukennootje aan de beuk. De vrucht van de esdoorn heeft vleugels en draait als een propeller naar beneden: kinderen noemen hem vaak neusje of helikoptertje.',
    safe: 'Proef niets in het bos. De wilde kastanje is giftig; de tamme kastanje zit in een bolster met heel veel dunne stekels.',
    lv: (lv, c) => {
      const R = BOOM.map(([a, b, d, e]) => [a, b, d, '', b, 'blad van ' + e]);
      const q = [['Mijn blad lijkt op een hand. Wie ben ik?', 'de kastanjeboom', ['de eik', 'de beuk']], ['De rand van mijn blad golft. Mijn vrucht heeft een hoedje op.', 'de eik', ['de linde', 'de esdoorn']], ['Mijn vrucht draait als een propeller.', 'de esdoorn', ['de beuk', 'de kastanjeboom']], ['Mijn blad lijkt op een hart.', 'de linde', ['de eik', 'de esdoorn']], ['Mijn blad is glad en glanst. Mijn nootjes hebben drie kanten.', 'de beuk', ['de linde', 'de eik']]];
      if (lv === 1) return [c.relie('Welk blad hoort erbij? Trek een lijn.', R.slice(0, 4), 3, { min: 74, max: 104 }), c.dessine('Plak of teken een blad dat jij hebt gevonden.', '', { min: 190, max: 320 })];
      if (lv === 2) return [c.relie('Welk blad hoort erbij? Trek een lijn.', R, 5, { min: 58, max: 76 }), c.q('Welke boom is het? Lees en kruis aan.', q, 2)];
      return [c.mots('Van welke boom is het blad? Schrijf op.', BOOM.map((b) => [b[2], b[3].split(' ')[0], b[3].split(' ')[1]]), 4, { cols: 2, min: 58, plus: [] }), c.q('Welke boom is het? Lees en kruis aan.', q, 1), c.dessine('Teken jouw blad.', '', { min: 100, max: 180 }), c.ecris('Hoe ziet jouw blad eruit? Schrijf iets over de vorm of de kleur.', 2, 'Mijn blad is')];
    } });

  P.push({ id: 'G1-951', per: 1, title: 'Naaldbomen: spar, den en lariks', but: 'De spar, de den en de lariks herkennen aan hun naalden.',
    ins: ['Naald of blad? Kruis aan. Teken een tak met naalden.', 'Kijk naar de naalden. Welke boom is het? Trek een lijn. Is het waar? Kruis aan.', 'Lees over de naalden. Welke boom is het? Kruis aan. Schrijf het woord.'],
    how: 'Neem takjes mee van een spar, een den en een lariks. Tel samen: hoeveel naalden zitten er bij elkaar?',
    know: 'Bij de spar zit elke naald alleen aan de tak. Bij de grove den zitten ze met twee bij elkaar. Bij de lariks zitten ze in zachte bosjes. De lariks verliest zijn naalden in de herfst; de spar en de den blijven groen.',
    lv: (lv, c) => {
      const na = [['su/fichtenzweig', 'van de spar'], ['su/tallkvist', 'van de den'], ['!lariks', 'van de lariks']], bl = [['su/eichenblatt', 'van de eik'], ['su/buchenblatt', 'van de beuk'], ['su/lindenblatt', 'van de linde'], ['su/kastanienblatt', 'van de kastanje']];
      const tw = [['!naaldspar', '', '', 'de spar: naalden een voor een', 'spar'], ['!naaldden', '', '', 'de den: naalden met z’n tweeën', 'den'], ['!naaldlariks', '', '', 'de lariks: naalden in een bosje', 'lariks']];
      const vf = [['De spar blijft groen in de winter.', 'De lariks verliest zijn naalden.', 'Alle dennen hebben naalden en kegels.', 'Een naald is dun en smal.'], ['De spar heeft grote, ronde bladeren.', 'De den maakt eikels.', 'Een naald is zo breed als je hand.', 'De den is kaal in de winter.']];
      const q = [['Mijn naalden zitten met z’n tweeën bij elkaar.', 'de den', ['de spar', 'de lariks']], ['Mijn naalden zitten een voor een aan de tak. Ze prikken.', 'de spar', ['de den', 'de lariks']], ['Mijn naalden zijn zacht. In de winter ben ik kaal.', 'de lariks', ['de spar', 'de den']], ['Mijn naalden zitten in een bosje. In de herfst worden ze geel.', 'de lariks', ['de den', 'de spar']], ['Ik blijf groen. Mijn naalden zijn lang en zitten twee aan twee.', 'de den', ['de lariks', 'de spar']]];
      if (lv === 1) return [c.vf('Naald of blad? Kruis aan.', na, bl, 5, { labels: ['naald', 'blad'], min: 66, max: 88, figMax: 80 }), c.dessine('Teken een tak met veel naalden.', '', { min: 150, max: 300 })];
      if (lv === 2) return [c.relie('Kijk goed naar de naalden. Welke boom is het? Trek een lijn.', tw, 3, { min: 84, max: 112, lw: 200, rw: 360 }), c.vf('Is het waar? Kruis aan.', vf[0], vf[1], 4, { min: 42 })];
      return [c.q('Welke boom ben ik? Lees en kruis aan.', q, 2), c.mots('Schrijf de naam.', [['!naaldspar', 'de', 'spar'], ['!naaldden', 'de', 'den'], ['!naaldlariks', 'de', 'lariks']], 3, { cols: 1, min: 62, max: 84 }), c.ecris('Welke naaldboom vind jij mooi? Waarom?', 2, 'Ik kies')];
    } });

  P.push({ id: 'G1-769', per: 1, title: 'Paddenstoelen: kijken mag, eten niet', but: 'De delen van een paddenstoel noemen en veilig kijken in het bos.',
    ins: ['Schrijf de letter bij elk deel. Mag dat in het bos? Kruis aan.', 'Schrijf de letter bij elk deel. Is het waar? Kruis aan. Wat doe je? Kruis aan.', 'Schrijf het woord bij de letter. Is het waar? Kruis aan. Geef een goede raad.'],
    how: 'Kijk buiten met een spiegeltje onder de hoed. Zo zie je de plaatjes en plukt niemand iets. In de klas kan het ook met een champignon uit de winkel.',
    know: 'Een paddenstoel is geen plant en geen dier. Onder de grond leven lange, dunne draden: dat is de zwam. De paddenstoel is de vrucht. Zwammen ruimen dode bladeren en oud hout op.',
    safe: 'Sommige paddenstoelen zijn heel giftig en lijken op eetbare. Laat ze staan. Heeft een kind er toch een gegeten? Bel meteen de huisarts, of 112 als het kind ziek is.',
    lv: (lv, c) => {
      const PA = lv === 1 ? ['de hoed', 'de steel', 'de plaatjes'] : ['de hoed', 'de steel', 'de plaatjes', 'de draden in de grond'], L = c.melange(PA), at = Object.fromEntries(L.map((x, i) => [x, 'ABCD'[i]]));
      const tek = { ...c.grand('Kijk naar de paddenstoel.', 'paddenstoel', [440, 240], () => D.paddenstoel(at), { min: lv === 1 ? 200 : 164, max: 250 }), plain: true };
      const ok = [['P:svampvisa', 'Ik laat hem zien aan een volwassene.'], ['2:svamp', 'Ik kijk en laat hem staan.'], ['o:lupp', 'Ik kijk met een loep.'], ['classroom/pencil', 'Ik teken de paddenstoel.']], no = [['!proeven', 'Ik neem een hapje.'], ['!trappen', 'Ik trap hem om.'], ['w:kasse', 'Ik pluk een tas vol.']];
      const vf = [['De hoed zit boven op de steel.', 'In de grond zitten dunne draden.', 'Een paddenstoel is geen dier.', 'Een paddenstoel kan heel giftig zijn.'], ['Elke mooie paddenstoel kun je eten.', 'De steel zit boven op de hoed.', 'Een paddenstoel heeft groene blaadjes.', 'De draden groeien boven op de hoed.']];
      const q = [['Je ziet een rode hoed met witte stippen. Wat doe je?', 'Ik kijk en laat hem staan.', ['Ik pluk hem voor thuis.', 'Ik stop hem in mijn mond.']], ['Je broertje wil een paddenstoel eten. Wat doe je?', 'Ik zeg stop en roep een volwassene.', ['Ik proef eerst zelf.', 'Ik loop snel door.']], ['Je wilt weten hoe de paddenstoel heet. Wat doe je?', 'Ik zoek hem op in een boek.', ['Ik neem een hapje.', 'Ik trap hem kapot.']]];
      if (lv === 1) return [tek, c.lettres('Welke letter hoort erbij? Schrijf op.', PA.map((t) => [t, at[t]]), { cols: 3 }), c.vf('Mag dat in het bos? Kruis aan.', ok, no, 4, { labels: ['ja', 'nee'], min: 58, max: 72 })];
      if (lv === 2) return [tek, c.lettres('Welke letter hoort erbij? Schrijf op.', PA.map((t) => [t, at[t]]), { min: 42 }), c.vf('Is het waar? Kruis aan.', vf[0], vf[1], 2, { min: 42 }), c.q('Wat doe je? Kruis aan.', q, 1, { stack: true })];
      return [tek, c.mots('Schrijf het woord bij de letter.', 'ABCD'.split('').map((l, i) => ['', l, L[i].replace(/^de /, '').replace(' in de grond', '')]), 4, { cols: 2, min: 48, fixe: true }), c.vf('Is het waar? Kruis aan.', vf[0], vf[1], 3, { min: 42 }), c.ecris('Je vriend gaat naar het bos. Geef hem een goede raad.', 1, 'Laat')];
    } });

  P.push({ id: 'G1-763', per: 1, title: 'Wat oogst je wanneer? De oogstkalender', but: 'Op de oogstkalender aflezen wanneer je fruit en groente kunt oogsten.',
    ins: ['In welke tijd kun je het oogsten? Kijk op de kalender en kruis aan.', 'Kijk op de kalender en kruis aan. Klopt de zin met de kalender? Kruis aan.', 'Kijk op de kalender en beantwoord de vragen. Schrijf op wat jij oogst.'],
    how: 'Lees eerst samen de kalender: een gekleurd vak betekent dat je het in die maand buiten in Nederland kunt oogsten. Kijk daarna in de winkel of op de markt wat er nu uit Nederland komt.',
    know: 'De kalender gaat over telen in de volle grond. Hij laat de beste maanden zien: van bonen, aardbeien en prei zijn er ook vroege en late soorten, en uit een kas komt veel langer iets. Appels en pompoenen kun je bewaren, daarom liggen ze ook in de winter in de winkel.',
    lv: (lv, c) => {
      const O = [['fruits/strawberry', 'aardbeien', [5, 6, 7], 'zomer', [11, 12, 1, 2, 3]], ['fruits/cherry', 'kersen', [6, 7], 'zomer', [10, 11, 12, 1, 2, 3, 4]], ['vegetables/green_beans', 'bonen', [7, 8], 'zomer', [12, 1, 2, 3, 4]], ['fruits/apple', 'appels', [9, 10], 'herfst', [4, 5, 6]], ['vegetables/pumpkin', 'pompoenen', [9, 10], 'herfst', [4, 5, 6, 7]], ['fruits/pear', 'peren', [9, 10], 'herfst', [4, 5, 6]], ['su/gruenkohl', 'boerenkool', [11, 12, 1], 'winter', [5, 6, 7, 8]], ['vegetables/leek', 'prei', [9, 10, 11, 12, 1, 2, 3], 'winter', []], ['su/spargel', 'asperges', [4, 5, 6], 'lente', [9, 10, 11, 12, 1, 2]], ['vegetables/radish', 'radijsjes', [4, 5, 6, 7, 8, 9], 'lente', [12, 1, 2]]];
      const lijst = lv === 1 ? c.prends(O.filter((x) => x[3] === 'zomer'), 3).concat(c.prends(O.filter((x) => x[3] === 'herfst'), 2)) : [O[c.no % 3], O[3 + (c.no % 3)], O[6 + (c.no % 2)], O[8 + (c.no % 2)], O[(c.no + 1) % 3]];
      const kal = { ...c.art('De oogstkalender: nu kun je het oogsten.', () => D.oogst(K, lijst), { min: 40 + lijst.length * 50, words: lijst.map((x) => x[1]) }), plain: true };
      const MND = ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'];
      const row = (x) => [x[0], x[1]], sez = (s) => lijst.filter((x) => x[3] === s).map(row);
      if (lv === 1) return [kal, c.tri('In welke tijd kun je het oogsten? Kruis aan.', ['zomer', 'herfst'], [sez('zomer'), sez('herfst')], 4, { min: 58, max: 74, sizes: [2, 2] })];
      const vr = (a, b, d) => [`Wat kun je in ${MND[a - 1]} oogsten?`, b[1], d.map((y) => y[1])], heeft = (m) => lijst.filter((x) => x[2].includes(m)), niet = (m) => lijst.filter((x) => x[4].includes(m));
      const mm = c.melange([4, 5, 6, 7, 10, 11, 12, 1].filter((m) => heeft(m).length >= 1 && niet(m).length >= 2)), q = []; for (const m of mm) { const g = heeft(m).filter((x) => !q.some((y) => y[1] === x[1])), n = niet(m); if (q.length < 2 && g.length) q.push(vr(m, g[c.no % g.length], [n[c.no % n.length], n[(c.no + 1) % n.length]])); }
      const vast = lijst.map((x) => [`${x[1][0].toUpperCase() + x[1].slice(1)} kun je oogsten in ${MND[x[2][0] - 1]}.`, true]).concat(lijst.filter((x) => x[4].length).map((x) => [`${x[1][0].toUpperCase() + x[1].slice(1)} kun je oogsten in ${MND[x[4][c.no % x[4].length] - 1]}.`, false]));
      const wv = [vast.filter((x) => x[1]).map((x) => x[0]), vast.filter((x) => !x[1]).map((x) => x[0])];
      if (lv === 2) return [kal, c.q('Kijk op de kalender. Kruis aan.', q, 2), c.vf('Klopt het met de kalender? Kruis aan.', wv[0], wv[1], 2, { labels: ['klopt', 'klopt niet'], min: 42 })];
      return [kal, c.q('Kijk op de kalender. Kruis aan.', q, 2), c.ecris('Kies een maand. Wat oogst je dan? Wat maak je ervan?', 2, 'In')];
    } });

  P.push({ id: 'G1-753', per: 1, title: 'Dieren in de winter: slapen, blijven of vertrekken', but: 'Vertellen hoe dieren uit Nederland de winter doorkomen.',
    ins: ['Slaapt het dier de hele winter? Kruis aan. Teken een warm nest voor de egel.', 'Slaapt het dier, blijft het wakker of gaat het weg? Kruis aan.', 'Wat doet het dier in de winter? Kruis aan. Lees en kruis aan. Schrijf.'],
    how: 'Speel het na: wie een egel is, rolt zich op. Wie een zwaluw is, vliegt weg. Wie een koolmees is, zoekt eten.',
    know: 'De egel en de vleermuis houden een winterslaap: hun hart klopt langzaam en ze eten maanden niet. De eekhoorn slaapt niet door: hij zoekt zijn eikels en noten weer op. De boerenzwaluw en de meeste ooievaars vliegen naar het zuiden.',
    safe: 'Maak een slapende egel of vleermuis nooit wakker.',
    lv: (lv, c) => {
      const SL = [['forest creatures/hedgehog', 'de egel'], ['animals/bat', 'de vleermuis'], ['forest creatures/frog', 'de kikker'], ['forest creatures/snail', 'de huisjesslak']], BL = [['su/ekorre', 'de eekhoorn'], ['w:talgoxe', 'de koolmees'], ['su/hare', 'de haas'], ['forest creatures/fox', 'de vos'], ['su/amsel', 'de merel']], WG = [['P:svala', 'de boerenzwaluw'], ['w:tornseglare', 'de gierzwaluw'], ['su/kuckuck', 'de koekoek']];
      const q = [['Waarom gaat de zwaluw weg?', 'In de winter zijn hier weinig insecten.', ['Hij vindt sneeuw niet mooi.', 'Hier zijn dan te veel vogels.']], ['Hoe slaapt de egel in de winter?', 'Opgerold in een nest van bladeren.', ['Boven op een tak.', 'Onder water.']], ['Wat eet de eekhoorn in de winter?', 'Noten die hij heeft bewaard.', ['Verse aardbeien.', 'Muggen.']], ['Hoe hangt de vleermuis als hij slaapt?', 'Met zijn kop naar beneden.', ['Op één poot in het water.', 'Plat op de grond.']]];
      if (lv === 1) return [c.vf('Slaapt het dier de hele winter? Kruis aan.', SL.slice(0, 3), BL, 5, { labels: ['slaapt', 'is wakker'], min: 66, max: 86, figMax: 80 }), c.dessine('Teken een nest van bladeren voor de egel.', '', { min: 150, max: 260 })];
      if (lv === 2) return [c.tri('Wat doet het dier in de winter? Kruis aan.', ['slaapt', 'blijft wakker', 'gaat weg'], [SL, BL, WG], 6, { colW: 112, min: 58, max: 72, sizes: [2, 2, 2] }), c.q('Lees en kruis aan.', q, 1, { stack: true })];
      return [c.tri('Wat doet het dier in de winter? Kruis aan.', ['slaapt', 'blijft wakker', 'gaat weg'], [SL, BL, WG], 4, { colW: 112, min: 54, max: 64 }), c.q('Lees en kruis aan.', q, 1, { stack: true }), c.ecris('Welk dier zou jij in de winter willen zijn? Waarom?', 2, 'Ik wil')];
    } });

  /* ================= 2. dieren dichtbij */
  P.push({ id: 'G1-761', per: 2, title: 'Zorgen voor een huisdier', but: 'Opnoemen wat een huisdier elke dag nodig heeft en wie ervoor zorgt.',
    ins: ['Wat heeft het dier nodig? Kruis vier dingen aan. Is dat goed? Kruis aan.', 'Elke dag of elke week? Kruis aan. Is het waar? Kruis aan.', 'Elke dag of elke week? Kruis aan. Maak een plan voor de week en schrijf.'],
    how: 'Wie een huisdier heeft, mag vertellen. Wie er geen heeft, kiest het dier van het blad of een dier van iemand die hij kent.',
    know: 'Een konijn en een cavia zijn niet graag alleen: ze willen een soortgenoot. Ze eten vooral hooi. Een goudvis heeft een groot aquarium nodig, geen kom. Een kat wil kunnen klimmen en krabben.',
    safe: 'Til een dier niet op zonder een volwassene. Was je handen als je een dier hebt geaaid.',
    lv: (lv, c) => {
      const A = { 'het konijn': [['1:foin', 'hooi'], ['1:gamelle', 'schoon water'], ['1:enclos', 'ruimte om te rennen'], ['animals/rabbit', 'nog een konijn']], 'de kat': [['w:torrfoder', 'brokjes'], ['1:gamelle', 'schoon water'], ['w:kattlada', 'een schone kattenbak'], ['w:klosbrada', 'een krabpaal']], 'de goudvis': [['su/poisson-aquarium', 'een groot aquarium'], ['6:flocons', 'vissenvoer'], ['1:eau', 'schoon water'], ['P:nackros', 'planten in het water']], 'de cavia': [['1:foin', 'hooi'], ['1:gamelle', 'schoon water'], ['easter/carrot', 'verse groente'], ['1:cobaye', 'nog een cavia']] };
      const d = c.un(['het konijn', 'de kat', 'de goudvis', 'de cavia', 'het konijn']), nee = [['easter/chocolate', 'chocola'], ['clothing/shoe', 'schoenen'], ['1:smartphone', 'een telefoon'], ['classroom/scissors', 'een schaar'], ['At the Supermarket/cake', 'taart']];
      const DA = [['1:gamelle', 'vers water geven'], ['1:foin', 'hooi geven'], ['animals/rabbit', 'kijken of hij gezond is'], ['easter/carrot', 'groente geven']], WE = [['w:bur', 'het hele hok schoonmaken'], ['1:balance', 'het konijn wegen'], ['!konijnnagels', 'de nagels bekijken']];
      const vf = [['Ik aai het dier zacht.', 'Ik laat het dier slapen.', 'De dierenarts helpt een ziek dier.', 'Een dier wil elke dag eten en drinken.'], ['Ik trek aan de staart van de kat.', 'Een dier is speelgoed.', 'Een konijn kan een week zonder water.', 'Een goudvis woont graag in een kleine kom.']];
      if (lv === 1) return [c.coche(`Wat heeft ${d} nodig? Kruis vier dingen aan.`, A[d], nee, 4, 2, { cols: 3, min: 124, max: 160 }), c.vf('Is dat goed voor het dier? Kruis aan.', [['6:caresse', 'zacht aaien'], ['animals/cat', 'laten slapen'], ['1:gamelle', 'water geven'], ['occupations/veterinarian', 'naar de dierenarts gaan']], [['6:e-tape', 'tegen het glas tikken'], ['6:af-bruit', 'heel hard gillen'], ['easter/chocolate', 'chocola geven']], 4, { labels: ['ja', 'nee'], min: 58, max: 72 })];
      if (lv === 2) return [c.vf('Je hebt een konijn. Elke dag of elke week? Kruis aan.', DA, WE, 5, { labels: ['elke dag', 'elke week'], min: 58, max: 70 }), c.vf('Is het waar? Kruis aan.', vf[0], vf[1], 4, { min: 44 })];
      return [c.vf('Je hebt een konijn. Elke dag of elke week? Kruis aan.', DA, WE, 3, { labels: ['elke dag', 'elke week'], min: 54, max: 70 }), D.week(K, 'Wie zorgt voor het dier? Schrijf een naam of zet een kruis.', ['eten geven', 'water geven', 'spelen']), c.ecris(`Jij past op ${d} van de buren. Wat doe je?`, 3, 'Elke dag')];
    } });

  P.push({ id: 'G1-768', per: 2, title: 'Wat zegt de hond? Wat zegt de kat?', but: 'Aan het lijf van een hond of kat zien of hij rust wil of wil spelen.',
    ins: ['Is het dier blij of wil het rust? Kruis aan. Wat doe jij? Kruis aan.', 'Is het dier blij of wil het rust? Kruis aan. Lees dan twee vragen en kruis aan.', 'Wat zegt het dier? Trek een lijn. Wat doe jij? Kruis aan. Schrijf een tip.'],
    how: 'Doe de dieren na met je hele lijf: oren plat, rug bol, stijf staan. De anderen raden wat het dier wil zeggen.',
    know: 'Een hond waarschuwt: hij wordt stijf, laat zijn tanden zien en gromt. Een kat die blaast of haar oren platlegt, wil met rust gelaten worden.',
    safe: 'Vraag eerst aan de baas of je de hond mag aaien, en laat de hond zelf komen. Stoor nooit een hond die eet of slaapt. Een jong kind en een hond blijven nooit samen alleen.',
    lv: (lv, c) => {
      const BL = [['su/hund-freut-sich', 'De hond kwispelt. Zijn hele lijf beweegt mee.'], ['su/katze-schnurrt', 'De kat spint en knijpt haar ogen dicht.']], RU = [['su/hund-knurrt', 'De hond gromt.'], ['su/hund-hat-angst', 'De hond kruipt weg.'], ['su/katze-faucht', 'De kat blaast.'], ['su/katze-hat-angst', 'De kat legt haar oren plat.']];
      const q = [['Je wilt de hond van de buurvrouw aaien. Wat doe je eerst?', 'Ik vraag het aan de buurvrouw.', ['Ik ren naar de hond toe.', 'Ik pak de hond om zijn nek.']], ['De hond is aan het eten. Wat doe je?', 'Ik laat hem eten.', ['Ik pak zijn bak af.', 'Ik trek aan zijn staart.']], ['De kat slaapt in haar mand. Wat doe je?', 'Ik laat haar slapen.', ['Ik til haar op.', 'Ik maak haar wakker.']], ['Een hond die je niet kent, gromt. Wat doe je?', 'Ik ga rustig weg.', ['Ik ga gillen en rennen.', 'Ik aai hem over zijn kop.']]];
      const Z = [['su/hund-freut-sich', '', '', '“Kom, we gaan spelen!”', 'de hond die kwispelt'], ['su/hund-knurrt', '', '', '“Blijf daar! Ik ben boos.”', 'de hond die gromt'], ['su/katze-schnurrt', '', '', '“Wat lig ik hier lekker.”', 'de kat die spint'], ['su/hund-hat-angst', '', '', '“Ik ben bang. Kom niet dichterbij.”', 'de hond die wegkruipt']];
      if (lv === 1) return [c.vf('Is het dier blij of wil het rust? Kruis aan.', BL, RU, 4, { labels: ['blij', 'wil rust'], min: 78, max: 106, figMax: 98 }), c.q('Wat doe jij? Kruis aan.', q, 1, { stack: true })];
      if (lv === 2) return [c.vf('Is het dier blij of wil het rust? Kruis aan.', BL, RU, 4, { labels: ['blij', 'wil rust'], min: 58, max: 70 }), c.q('Wat doe jij? Kruis aan.', q, 2, { stack: true })];
      return [c.relie('Wat zegt het dier? Trek een lijn.', Z, 4, { min: 66, max: 84, lw: 200, rw: 350 }), c.q('Wat doe jij? Kruis aan.', q, 1, { stack: true }), c.ecris('Je vriend is bang voor honden. Geef hem een tip.', 2, 'Als je een hond ziet,')];
    } });

  P.push({ id: 'G1-751', per: 2, title: 'Wat krijgen we van dieren? Melk, ei, wol, honing', but: 'Melk, eieren, wol en honing bij het goede dier zoeken.',
    ins: ['Wat krijgen we van het dier? Trek een lijn. Is het waar? Kruis aan.', 'Wat krijgen we van het dier? Trek een lijn. Waar is het van gemaakt? Kruis aan.', 'Van schaap tot trui: schrijf 1, 2, 3, 4. Lees en kruis aan. Schrijf.'],
    how: 'Neem een plukje wol, een eierdoos en een melkpak mee. Laat de kinderen eerst zelf vertellen van welk dier het komt.',
    know: 'Van melk maken we kaas, boter en yoghurt. Een schaap wordt een keer per jaar geschoren; dat doet geen pijn. Bijen maken honing van nectar uit bloemen.',
    safe: 'Niet iedereen eet of drinkt dit. Sommige kinderen zijn allergisch, sommige gezinnen kiezen anders. We noemen het en proeven niet.',
    lv: (lv, c) => {
      const A = [['farm animals/cow', 'de koe', 'breakfast/milk', 'melk'], ['farm animals/hen', 'de kip', 'bakery/egg', 'een ei'], ['farm animals/sheep', 'het schaap', 'su/wollfaden', 'wol'], ['farm animals/bee', 'de bij', 'breakfast/honey', 'honing']];
      const q = [['Waar is kaas van gemaakt?', 'van melk', ['van honing', 'van wol'], 'At the Supermarket/cheese'], ['Waar is een warme trui van gemaakt?', 'van wol', ['van melk', 'van een ei'], 'winter/sweater'], ['Wie maakt honing?', 'de bij', ['de mier', 'de kip'], 'breakfast/honey'], ['Waar is boter van gemaakt?', 'van melk', ['van wol', 'van honing'], 'breakfast/butter']];
      const vf = [['De kip legt een ei.', 'De koe geeft melk.', 'De bij maakt honing.', 'Het schaap geeft wol.'], ['De koe legt een ei.', 'De bij geeft wol.', 'De kip geeft melk.', 'Het schaap maakt honing.']];
      const T = [['1:tonte', 'Het schaap wordt geschoren.', 'scheren'], ['1:laver', 'De wol wordt gewassen.', 'wassen'], ['su/wollfaden', 'Van wol komt een draad.', 'draad maken'], ['winter/sweater', 'Van de draad komt een trui.', 'trui breien']];
      if (lv === 1) return [c.relie('Wat krijgen we van het dier? Trek een lijn.', A, 4, { min: 66, max: 92 }), c.vf('Is het waar? Kruis aan.', vf[0], vf[1], 3)];
      if (lv === 2) return [c.relie('Wat krijgen we van het dier? Trek een lijn.', A.map(([a, , b, d], i) => [a, '', b, d, ['koe', 'kip', 'schaap', 'bij'][i]]), 4, { min: 58, max: 74 }), c.q('Lees en kruis aan.', q, 3)];
      return [c.ordre('Van schaap tot trui. Schrijf 1, 2, 3, 4.', T, { cols: 4, min: 180, max: 215, figMax: 120 }), c.q('Lees en kruis aan.', q, 2), c.ecris('Wat eet of draag jij dat van een dier komt? Van welk dier?', 2, '')];
    } });

  /* ================= 3. licht en schaduw */
  P.push({ id: 'G1-629', replaces: true, per: 2, title: 'De kijkdoos: kun je iets zien zonder licht?', but: 'Met een kijkdoos onderzoeken dat je licht nodig hebt om te zien.',
    ins: ['Wat zie je in de doos? Kruis aan. Kijk in je eigen doos en teken. Is het waar?', 'Schrijf 1, 2, 3. Kijk in de doos en teken wat je ziet. Is het waar? Kruis aan.', 'Kijk twee keer in de doos en teken. Maak de zin af. Lees en kruis aan.'],
    how: 'Neem een dichte schoenendoos. Prik een klein kijkgat in de korte kant en snij een luikje in het deksel. Zet er iets in. Kijk eerst met het luikje dicht en je oog tegen het gat, daarna met het luikje open.',
    know: 'Je ziet iets als er licht op valt en dat licht in je oog komt. In een doos die echt dicht is, zie je dus niets, ook niet als je lang wacht. Zie je toch iets? Dan komt er nog licht door een kier.',
    safe: 'Een volwassene snijdt de gaten. Schijn nooit met een lamp in een oog.',
    lv: (lv, c) => {
      const vf = [['Zonder licht zie je niets.', 'Valt er licht op het beertje? Dan zie je het.', 'Een lamp geeft licht.', 'Als het luikje open is, komt er licht in de doos.'], ['In het donker zie je kleuren beter.', 'Het beertje maakt zelf licht.', 'Met het luikje dicht zie je het best.', 'Een dichte doos is van binnen licht.']];
      const ST = [['1:boitefermee', 'Zet iets in de doos.', 'vullen'], ['c:lada0', 'Kijk eerst met het luikje dicht.', 'dicht'], ['c:lada1', 'Schijn daarna met de lamp door het luikje.', 'open']];
      const twee = (o) => c.dessine('Kijk in jouw doos. Teken wat je ziet.', ['luikje dicht', 'luikje open'], o);
      if (lv === 1) return [c.q('Kijk mee in de doos. Wat zie je? Kruis aan.', c.un([[['Het luikje is dicht.', 'niets', ['een beertje'], 'c:lada0'], ['De lamp schijnt naar binnen.', 'een beertje', ['niets'], 'c:lada1']], [['De lamp schijnt naar binnen.', 'een beertje', ['niets'], 'c:lada1'], ['Het luikje is dicht.', 'niets', ['een beertje'], 'c:lada0']]].concat([[['Het luikje is dicht.', 'niets', ['een beertje'], 'c:lada0'], ['De lamp schijnt naar binnen.', 'een beertje', ['niets'], 'c:lada1']]])), 2, { min: 92, max: 116 }), twee({ min: 230, max: 330 }), c.vf('Is het waar? Kruis aan.', vf[0].slice(0, 3), vf[1].slice(0, 3), 2, { min: 42 })];
      if (lv === 2) return [c.ordre('Wat doe je? Schrijf 1, 2, 3.', ST, { cols: 3, min: 176, max: 205, figMax: 110 }), twee({ min: 180, max: 260 }), c.vf('Is het waar? Kruis aan.', vf[0], vf[1], 3, { min: 42 })];
      return [twee({ min: 200, max: 280 }), c.vf('Is het waar? Kruis aan.', vf[0], vf[1], 4, { min: 42 }), c.ecris('Waarom zie je niets als het luikje dicht is?', 2, 'Ik zie niets, want')];
    } });

  P.push({ id: 'G1-630', replaces: true, per: 2, title: 'Gaat het licht erdoor?', but: 'Met een zaklamp testen of er licht door papier, glas of karton gaat.',
    ins: ['Gaat er licht door? Kruis aan. Test het zelf met een zaklamp.', 'Veel licht, een beetje licht of geen licht? Denk eerst, test dan en kruis aan.', 'Test vier dingen. Schrijf op wat je test en zet een kruis. Wat kies je? Kruis aan.'],
    how: 'Maak het lokaal een beetje donker. Schijn met de zaklamp op een wit vel. Houd steeds iets anders voor de lamp en kijk wat er op het vel gebeurt.',
    know: 'Door helder glas gaat bijna al het licht. Door dun papier gaat een beetje. Karton, hout en metaal houden het licht tegen: daarachter zie je een donkere schaduw.',
    safe: 'Kijk niet in de lamp. Gebruik een glas dat niet stuk is.',
    lv: (lv, c) => {
      const JA = [['6:verreeau', 'een glas water'], ['1:verre', 'een leeg glas'], ['6:vitre', 'een raam'], ['6:film', 'huishoudfolie']], NE = [['6:cartonplat', 'karton'], ['6:planchette', 'een plankje'], ['toys/teddy_bear', 'een knuffelbeer'], ['kitchen tools/pan', 'een pan'], ['6:brique1', 'een baksteen']];
      const BE = [['6:calque', 'overtrekpapier'], ['su/nasduk', 'een zakdoekje'], ['6:tissuleger', 'een dunne sjaal']];
      const q = [['Je wilt naar buiten kunnen kijken. Waar maak je het raam van?', 'van glas', ['van hout', 'van karton']], ['Je wilt lekker donker slapen. Waar maak je het gordijn van?', 'van dikke stof', ['van glas', 'van huishoudfolie']], ['Je maakt een lampion. Het licht moet zacht schijnen. Wat pak je?', 'dun papier', ['een plankje', 'dik karton']], ['Je wilt een donkere schaduw maken. Wat pak je?', 'een stuk karton', ['een glas water', 'huishoudfolie']]];
      if (lv === 1) return [c.vf('Gaat het licht erdoor? Kruis aan.', JA, NE, 5, { labels: ['ja', 'nee'], min: 62, max: 80 }), c.dessine('Test zelf met een zaklamp. Teken iets waar het licht door gaat en iets waar het niet door gaat.', ['wel licht', 'geen licht'], { min: 150, max: 260 })];
      const VIER = c.prends([['een leeg glas', '1:verre'], ['een zakdoekje', 'su/nasduk'], ['karton', '6:cartonplat'], ['een boek', 'P:bok'], ['overtrekpapier', '6:calque']], 4), hoort = (l) => VIER.map((x) => x[0]).filter((x) => l.includes(x)).join(', ');
      const test = D.test(K, lv === 2 ? 'Wat denk je? Test het daarna. Zet steeds een kruis.' : 'Test vier dingen. Schrijf op wat je test en zet een kruis.', lv === 2 ? VIER : [['', null], ['', null], ['', null], ['', null]], ['veel licht', 'een beetje', 'geen licht'], c.fig, lv === 2);
      if (lv === 2) return [{ ...test, key: [['veel licht', ['een leeg glas']], ['een beetje', ['overtrekpapier', 'een zakdoekje']], ['geen licht', ['een boek', 'karton']]].map(([k, l]) => [k, hoort(l)]).filter((x) => x[1]).map((x) => x.join(': ')).join(' · ') }, c.q('Lees en kruis aan.', q, 2)];
      return [test, c.q('Wat kies je? Kruis aan.', q, 2), c.ecris('Welk ding gaf de donkerste schaduw?', 1, 'De donkerste schaduw kwam van')];
    } });

  P.push({ id: 'G1-631', replaces: true, per: 2, title: 'Een spiegel kaatst het licht terug', but: 'Onderzoeken hoe een spiegel licht terugkaatst naar een andere plek.',
    ins: ['Zie je jezelf erin? Kruis aan. Schijn in een spiegel en teken waar het licht komt.', 'Zie je jezelf erin? Kruis aan. Waar komt het licht? Kruis aan.', 'Waar komt het licht? Is het waar? Kruis aan. Doe het zelf en teken het licht.'],
    how: 'Doe de gordijnen dicht. Eén kind schijnt met de zaklamp op een spiegel, een ander zoekt de lichtvlek. Draai de spiegel een klein beetje: de vlek verspringt.',
    know: 'Licht gaat recht vooruit. Op een glad, glimmend vlak kaatst het terug, zoals een bal die schuin tegen de muur komt. Op een ruw vlak gaat het licht alle kanten op: dan zie je jezelf niet.',
    safe: 'Schijn niet in ogen. Vang nooit zonlicht met een spiegel: dat is te fel. Plak tape om de rand van de spiegel.',
    lv: (lv, c) => {
      const JA = [['furniture/mirror', 'een spiegel'], ['o:sked', 'een nieuwe lepel'], ['5:tasseeau', 'stil water in een kop'], ['6:telnoir', 'een telefoon die uit is']], NE = [['6:cartonplat', 'karton'], ['clothing/sweater', 'een trui'], ['6:brique1', 'een baksteen'], ['6:planchette', 'een plankje'], ['w:kudde', 'een kussen']];
      const waar = c.un([0, 1, 2, 1, 0]), vf = [['Een spiegel kaatst het licht terug.', 'Licht gaat recht vooruit.', 'Draai je de spiegel? Dan gaat de vlek ook ergens anders heen.', 'Op een ruw blok hout zie je jezelf niet.'], ['Een spiegel geeft licht, net als een lamp.', 'Licht gaat met een bocht om de hoek.', 'De spiegel eet het licht op.', 'Draai je de spiegel? Dan blijft de vlek op dezelfde plek.']];
      const pic = (h, w, o, nm) => ({ ...c.art(h, () => D.spiegel(w), { min: 200, max: 200, words: ['s' + w] }), ...o });
      const vraag = { ...pic('Kijk naar de lamp en de spiegel.', waar), plain: true }, S = ['de ster', 'de maan', 'het hart'];
      const vq = c.S.ask('Waar komt het licht? Kruis aan.', [{ q: 'Leg een liniaal langs de pijl. Waar komt het licht?', f: null, o: S, r: waar }]);
      if (lv === 1) return [c.vf('Kun je jezelf erin zien? Kruis aan.', JA, NE, 5, { labels: ['ja', 'nee'], min: 62, max: 80 }), c.dessine('Schijn met een lamp in een spiegel. Teken waar het licht komt.', '', { min: 170, max: 300 })];
      if (lv === 2) return [c.vf('Kun je jezelf erin zien? Kruis aan.', JA, NE, 3, { labels: ['ja', 'nee'], min: 58, max: 70 }), vraag, vq];
      return [vraag, vq, c.vf('Is het waar? Kruis aan.', vf[0], vf[1], 1, { min: 42 }), c.dessine('Doe het zelf. Teken de lamp, de spiegel en de weg van het licht.', '', { min: 120, max: 200 })];
    } });

  P.push({ id: 'G1-633', replaces: true, per: 2, title: 'Een bericht seinen met de zaklamp', but: 'Met licht een afgesproken bericht sturen en een bericht lezen.',
    ins: ['Tel de flitsen. Wat betekent het? Trek een lijn. Sein zelf een bericht.', 'Lees de code. Welk bericht is het? Kruis aan. Schrijf een bericht in flitsen.', 'Lees de code. Schrijf op wat er staat. Maak een eigen code en sein.'],
    how: 'Spreek samen af wat de flitsen betekenen. Dan gaan de kinderen in tweetallen ver uit elkaar staan, zonder te praten. De een seint, de ander kijkt en zegt wat hij las.',
    know: 'Een vuurtoren seint ook: elke vuurtoren heeft zijn eigen ritme, zodat een schipper weet waar hij is. Een sein werkt alleen als je allebei dezelfde code kent.',
    safe: 'Schijn op het plafond of de muur, nooit in iemands ogen.',
    lv: (lv, c) => {
      const C = c.un([['ja', 'nee', 'kom hier', 'stop'], ['hoi', 'dag', 'stop', 'kom hier'], ['nee', 'ja', 'stop', 'ik zie je'], ['kom hier', 'hoi', 'ja', 'stop'], ['ik zie je', 'stop', 'hoi', 'nee']]);
      const code = { ...c.art('Dit is onze code.', () => D.code(C), { min: 104, words: C }), plain: true }, n = c.melange([0, 1, 2, 3]);
      if (lv === 1) return [c.relie('Dit is de code. Tel de flitsen. Trek een lijn.', C.slice(0, 4).map((w, i) => ['!flits' + (i + 1), '', '!cijfer' + (i + 1), w, (i + 1) + ' keer', w]), 4, { min: 64, max: 86, lw: 250, rw: 250 }), c.dessine('Sein een bericht naar je maatje. Teken jullie met de lamp.', '', { min: 180, max: 300 })];
      if (lv === 2) return [code, c.S.ask('Welk bericht zie je? Kruis aan.', n.slice(0, 3).map((k, i) => { const w = C.filter((x) => x !== C[k]).slice(0, 2), o = w.slice(); const p = (i + c.no) % 3; o.splice(p, 0, C[k]); return { q: '', f: c.fig('!flits' + (k + 1)), o, r: p, id: 'f' + k }; }), { min: 76 }), c.art('Schrijf een bericht. Kleur voor elke flits een rondje.', () => D.rondjes(K, 2), { min: 128, words: [] })];
      return [code, c.mots('Wat staat er? Schrijf het bericht.', n.slice(0, 3).map((k) => ['!flits' + (k + 1), '', C[k]]), 3, { nobank: true, min: 62, max: 80, fixe: true }), c.ecris('Maak een eigen code. Wat betekent één flits? En twee?', 3, 'Eén flits betekent'), c.ecris('Je maatje las iets anders dan jij seinde. Wat doen jullie?', 1, 'Wij')];
    } });

  P.push({ id: 'G1-870', per: 2, title: 'Lampen helpen ons: van kaars tot vuurtoren', but: 'Vertellen waarvoor mensen een lamp gebruiken: zien, werken, waarschuwen.',
    ins: ['Welke lamp gebruik je? Trek een lijn. Teken een lamp die jou helpt.', 'Waar helpt de lamp bij? Trek een lijn. Is het waar? Kruis aan.', 'Van vroeger naar nu: schrijf 1, 2, 3. Welke lamp kies je? Kruis aan. Schrijf.'],
    how: 'Doe in de klas alle lampen uit. Wat kun je nu niet meer goed? Zoek daarna alle lampen in de school en vraag steeds: waar helpt deze lamp bij?',
    know: 'Vroeger gaven kaarsen en olielampen licht. Dat was weinig licht en je moest oppassen voor brand. De elektrische gloeilamp kwam er rond 1880, maar pas veel later had elk huis er een. Nu gebruiken we vooral ledlampen: die geven veel licht en gebruiken weinig stroom.',
    safe: 'Een kaars steek je aan met een volwassene erbij, en je laat hem niet alleen branden.',
    lv: (lv, c) => {
      const L = [['camping/flashlight', 'de zaklamp', '', 'iets zoeken in een donkere tent'], ['5:lampebureau', 'de bureaulamp', '', 'lezen en schrijven aan tafel'], ['!vuurtoren', 'de vuurtoren', '', 'de weg wijzen aan schepen'], ['!fietslamp', 'de fietslamp', '', 'gezien worden op de fiets'], ['5:lampadaire3', 'de lantaarnpaal', '', 'de straat verlichten'], ['5:lampefront', 'de hoofdlamp', '', 'licht hebben met je handen vrij']];
      const pl = [['camping/flashlight', '', 'activities/camping', 'in de tent', 'zaklamp'], ['5:lampebureau', '', 'classroom/book', 'bij het lezen', 'bureaulamp'], ['!vuurtoren', '', 'vehicles/ship', 'voor de schepen', 'vuurtoren'], ['!fietslamp', '', 'vehicles/bicycle', 'op de fiets', 'fietslamp']];
      const vf = [['Een zaklamp werkt op een batterij.', 'Elke kaars kan brand maken.', 'De vuurtoren helpt schepen.', 'Achter op je fiets hoort een rood licht.'], ['Een vuurtoren staat in het bos.', 'Een kaars werkt op een stekker.', 'Een kaars geeft meer licht dan een lamp.', 'Voor op je fiets hoort een rood licht.']];
      const OUD = [['6:bougie', 'de kaars', 'kaars'], ['w:fotogen', 'de petroleumlamp', 'petroleumlamp'], ['5:lampebureau', 'de ledlamp', 'ledlamp']];
      const q = [['Je fietst naar huis en het wordt donker. Wat doe je aan?', 'mijn fietslampen', ['een kaars', 'de vuurtoren']], ['In de tent is het donker. Je zoekt je sok. Wat pak je?', 'een zaklamp', ['een lantaarnpaal', 'een kaars']], ['Een schip vaart in de nacht langs de kust. Wat wijst de weg?', 'de vuurtoren', ['de bureaulamp', 'de straatlamp']]];
      if (lv === 1) return [c.relie('Waar helpt de lamp? Trek een lijn.', pl, 4, { min: 74, max: 100 }), c.dessine('Teken een lamp die jou helpt.', '', { min: 170, max: 290 })];
      if (lv === 2) return [c.relie('Waar helpt de lamp bij? Trek een lijn.', L, 5, { min: 58, max: 74, lw: 230, rw: 350 }), c.vf('Is het waar? Kruis aan.', vf[0], vf[1], 4, { min: 42 })];
      return [c.ordre('Welke lamp was er het eerst? Schrijf 1, 2, 3.', OUD, { cols: 3, min: 176, max: 200, figMax: 110 }), c.q('Welke lamp kies je? Kruis aan.', q, 2), c.ecris('Stel: er is een dag geen stroom. Wat doe je als het donker wordt?', 3, 'Als er geen stroom is,')];
    } });

  /* ================= 4. winter: weer en vogels */
  P.push({ id: 'G1-162', per: 3, title: 'Het weer door het jaar', but: 'Aflezen hoe vaak het regent en hoe warm het is in elk seizoen.',
    ins: ['Bij welk seizoen hoort het weer? Trek een lijn. Lees de thermometer. Kruis aan.', 'Lees de tabel van het weer en kruis aan. Welk seizoen is het? Kruis aan.', 'Lees de tabel. Reken uit en kruis aan. Schrijf over het weer van vandaag.'],
    how: 'Houd een maand lang elke dag het weer bij: zon, wolken, regen of sneeuw. Tel aan het eind samen. De tabel op het blad is van een klas die we hebben verzonnen.',
    know: 'In Nederland kan het in elk seizoen regenen. In de zomer is het gemiddeld warmer en is het langer licht dan in de winter. Eén warme dag in de winter maakt nog geen zomer.',
    lv: (lv, c) => {
      const S = [['6:hiver', '', '', 'Het vriest. Er ligt sneeuw.', 'winter'], ['6:printemps', '', '', 'Het wordt warmer. De boom staat in bloei.', 'lente'], ['6:ete', '', '', 'Het is warm. We eten een ijsje.', 'zomer'], ['6:automne', '', '', 'Het waait. De bladeren vallen.', 'herfst']];
      const TT = c.un([[3, 6, 11, 7], [4, 7, 10, 8], [2, 8, 12, 6], [5, 9, 11, 6], [3, 7, 13, 5]]), RR = c.un([[9, 7, 6, 10], [8, 5, 4, 11], [10, 6, 5, 9], [7, 8, 5, 12], [11, 7, 4, 8]]), N = ['winter', 'lente', 'zomer', 'herfst'];
      const max = (a) => N[a.indexOf(Math.max(...a))], min = (a) => N[a.indexOf(Math.min(...a))], and = (a) => N.filter((x) => x !== a);
      const tab = { ...c.art('Dit telde een klas: in elk seizoen één maand lang.', () => D.weertabel(K, TT, RR), { min: 206, words: TT.concat(RR).map(String) }), plain: true };
      const q = [['Wanneer scheen de zon het vaakst?', max(TT), and(max(TT)).slice(0, 2)], ['Wanneer regende het het vaakst?', max(RR), and(max(RR)).slice(1, 3)], ['Wanneer regende het het minst?', min(RR), and(min(RR)).slice(0, 2)], ['Wanneer waren er de minste dagen met zon?', min(TT), and(min(TT)).slice(1, 3)]];
      const warm = c.S.ask('Kijk naar de thermometer. Wat trek je aan? Kruis aan.', c.S.Q([{ q: 'Het is 1 graad.', a: 'een dikke jas en een muts', w: ['een zwembroek'], f: c.fig('!therm1') }, { q: 'Het is 28 graden.', a: 'een T-shirt en een pet', w: ['een wollen trui'], f: c.fig('!therm28') }, { q: 'Het is 14 graden.', a: 'een trui', w: ['een zwembroek'], f: c.fig('!therm14') }], 2, c.ctx, c.key()));
      if (lv === 1) return [c.relie('Welk plaatje hoort bij het weer? Trek een lijn.', S, 4, { min: 78, max: 98, lw: 200, rw: 350 }), warm];
      if (lv === 2) return [tab, c.q('Lees de tabel. Kruis aan.', q, 3), c.S.ask('Lees en kruis aan.', c.S.Q([{ q: 'Er ligt ijs op de sloot. Welk seizoen is het?', a: 'winter', w: ['zomer', 'herfst'] }, { q: 'De bladeren worden bruin en vallen. Welk seizoen is het?', a: 'herfst', w: ['lente', 'winter'] }, { q: 'De krokussen komen op. Welk seizoen begint?', a: 'lente', w: ['herfst', 'zomer'] }], 1, c.ctx, c.key()))];
      const a = Math.max(...TT) - Math.min(...TT), i = TT.indexOf(Math.max(...TT)), j = TT.indexOf(Math.min(...TT));
      return [tab, c.q('Lees de tabel. Kruis aan.', q, 1), c.mots('Reken uit.', [['', `dagen met zon in de ${N[i]} en de ${N[j]} samen`, String(TT[i] + TT[j])], ['', `Hoeveel dagen meer zon in de ${N[i]} dan in de ${N[j]}?`, String(a)]], 2, { nobank: true, fixe: true, min: 50 }), c.ecris('Wat voor weer is het vandaag? Wat trek je aan?', 2, 'Vandaag')];
    } });

  const VO = [['w:talgoxe', 'de koolmees', 'Ik ben geel met een zwarte streep.'], ['su/meise', 'de pimpelmees', 'Ik heb een blauw petje.'], ['su/amsel', 'de merel', 'Ik ben zwart met een gele snavel.'], ['!roodborst', 'de roodborst', 'Mijn borst is oranjerood.'], ['!huismus', 'de huismus', 'Ik ben bruin met een grijs petje.'], ['P:skata', 'de ekster', 'Ik ben zwart met wit en heb een lange staart.']];
  P.push({ id: 'G1-957', per: 3, title: 'Vogels tellen bij de voederplank', but: 'Vogels bij de voederplank herkennen en tellen met streepjes.',
    ins: ['Hoeveel zie je er? Schrijf op. Luister en trek een lijn naar de vogel.', 'Lees en trek een lijn. Tel de vogels. Tel ook buiten, tien minuten lang.', 'Hoe heet de vogel? Schrijf op. Lees de telling en kruis aan. Tel zelf buiten.'],
    how: 'Kies een plek bij het raam en tel tien minuten. Zet voor elke vogel een streepje. Tel steeds hoeveel er tegelijk zijn, dan tel je niemand dubbel. In januari doet heel Nederland dit bij de Nationale Tuinvogeltelling.',
    know: 'Vogels eten in de winter graag zaden, vetbollen en stukjes appel. De roodborst eet het liefst van de grond.',
    safe: 'Geef geen zout eten en geen gewone pindakaas: daar worden vogels ziek van. Leg elke dag maar een beetje neer en maak de plank schoon.',
    lv: (lv, c) => {
      const R = VO.map(([f, n, s]) => [f, n, '', s, n]), g = c.un([[4, 2, 1], [3, 5, 2], [5, 1, 3], [2, 4, 3], [3, 1, 4]]), wie = c.prends(VO.slice(0, 5), 3);
      const plank = (h) => ({ ...c.art(h, () => D.plank(K, wie.map((x, i) => [x[0], g[i]])), { min: 206, words: wie.map((x, i) => x[1] + g[i]) }), plain: true });
      const tel = c.mots('Hoeveel zie je er? Schrijf het getal.', wie.map((x, i) => [x[0], '', String(g[i])]), 3, { cols: 3, nobank: true, fixe: true, min: 58, max: 76 }); tel.key = wie.map((x, i) => `${x[1]} ${g[i]}`).join(' · ');
      const turf = D.turf(K, 'Tel buiten, tien minuten lang. Zet streepjes.', VO.slice(0, 4).map((x) => [x[1], c.fig(x[0])]));
      if (lv === 1) return [plank('Kijk naar de voederplank.'), tel, c.relie('Luister. Welke vogel is het? Trek een lijn.', R, 3, { min: 58, max: 78, lw: 230, rw: 340 })];
      if (lv === 2) return [c.relie('Lees. Welke vogel is het? Trek een lijn.', R.map((x) => [x[0], '', '', x[3], x[4]]), 5, { min: 58, max: 68, lw: 190, rw: 380 }), turf];
      const T = c.un([[6, 4, 9, 2], [7, 3, 5, 8], [5, 9, 4, 3], [8, 6, 3, 5], [4, 7, 10, 6]]), nm = ['koolmees', 'merel', 'huismus', 'roodborst'], hi = nm[T.indexOf(Math.max(...T))], lo = nm[T.indexOf(Math.min(...T))];
      return [c.mots('Hoe heet de vogel? Schrijf de naam.', VO.map(([f, n]) => [f, 'de', n.slice(3)]), 4, { cols: 2, min: 58 }), { ...c.art('Dit telde groep 3.', () => D.telling(K, nm, T), { min: 104, words: T.map(String) }), plain: true }, c.q('Lees de telling. Kruis aan.', [['Welke vogel zagen ze het vaakst?', 'de ' + hi, nm.filter((x) => x !== hi).slice(0, 2).map((x) => 'de ' + x)], ['Welke vogel zagen ze het minst?', 'de ' + lo, nm.filter((x) => x !== lo).slice(-2).map((x) => 'de ' + x)], ['Hoeveel merels en roodborsten zagen ze samen?', String(T[1] + T[3]), [String(T[1] + T[3] + 2), String(Math.abs(T[1] - T[3]))]]], 2), c.ecris('Welke vogels zag jij? Hoeveel?', 1, 'Ik zag')];
    } });

  P.push({ id: 'G1-952', per: 3, title: 'Trekvogels en standvogels', but: 'Vogels verdelen in trekvogels en standvogels en zeggen waarom ze gaan.',
    ins: ['Blijft de vogel hier of gaat hij weg? Kruis aan. Teken de vogels op reis.', 'Trekvogel of standvogel? Kruis aan. Is het waar? Kruis aan.', 'Trekvogel of standvogel? Kruis aan. Zet de reis op volgorde en schrijf.'],
    how: 'Hang een wereldkaart op. Zoek Nederland en Afrika en leg een draad tussen die twee: zo ver vliegt een boerenzwaluw, twee keer per jaar.',
    know: 'Een trekvogel broedt hier en gaat in de herfst naar een warmer land. Een standvogel blijft het hele jaar. Er komen ook vogels juist hierheen voor de winter: veel ganzen uit het noorden. Bij de ooievaar blijven sommige dieren hier als ze genoeg eten vinden.',
    lv: (lv, c) => {
      const TR = [['P:svala', 'de boerenzwaluw'], ['w:tornseglare', 'de gierzwaluw'], ['su/kuckuck', 'de koekoek'], ['!grutto', 'de grutto']], ST = [['w:talgoxe', 'de koolmees'], ['!huismus', 'de huismus'], ['P:skata', 'de ekster'], ['su/meise', 'de pimpelmees'], ['Things That Fly/pigeon', 'de duif']];
      const vf = [['De zwaluw vliegt elke herfst naar Afrika.', 'De koolmees blijft de hele winter hier.', 'In de lente komt de zwaluw terug.', 'Een trekvogel vliegt heel ver.', 'In de winter zijn hier weinig muggen en vliegen.'], ['De huismus vliegt in de winter naar Afrika.', 'De zwaluw komt terug met Kerst.', 'Een standvogel gaat in de herfst op reis.', 'De merel gaat weg in de winter.']];
      const RE = [['', 'In de lente bouwt de zwaluw hier een nest.', 'nest bouwen'], ['', 'In de zomer vangt hij muggen voor zijn jongen.', 'jongen voeren'], ['', 'In de herfst vliegt hij naar Afrika.', 'naar Afrika'], ['', 'In de winter is hij in Afrika.', 'in Afrika']];
      if (lv === 1) return [c.vf('Blijft hij hier of gaat hij weg? Kruis aan.', [TR[0], TR[1], TR[2]], ST, 5, { labels: ['gaat weg', 'blijft hier'], min: 66, max: 88, figMax: 80 }), c.dessine('Teken zwaluwen die naar Afrika vliegen.', '', { min: 150, max: 260 })];
      if (lv === 2) return [c.vf('Trekvogel of standvogel? Kruis aan.', TR, ST, 5, { labels: ['trekvogel', 'standvogel'], min: 58, max: 72 }), c.vf('Is het waar? Kruis aan.', vf[0], vf[1], 4, { min: 42 })];
      return [c.vf('Trekvogel of standvogel? Kruis aan.', TR, ST, 4, { labels: ['trekvogel', 'standvogel'], min: 54, max: 64 }), c.etapes('Het jaar van de zwaluw. Schrijf 1, 2, 3, 4. Begin bij de lente.', RE, { min: 44, max: 54 }), c.ecris('Waarom gaat de zwaluw weg?', 2, 'De zwaluw gaat weg, want')];
    } });

  P.push({ id: 'G1-772', per: 3, title: 'Sporen: wie liep hier?', but: 'Een spoor in sneeuw of modder bij het goede dier zoeken.',
    ins: ['Wie liep hier? Trek een lijn. Maak een spoor van je eigen schoen.', 'Wie liep hier? Trek een lijn. Lees en kruis aan.', 'Lees over het spoor. Wie was het? Kruis aan. Zoek buiten sporen en schrijf.'],
    how: 'Zoek sporen in modder, zand of sneeuw. Tel de tenen en kijk of je nagels ziet. Leg er een liniaal naast en maak een foto.',
    know: 'Een vogel heeft drie tenen naar voren en vaak een naar achteren. Een ree heeft hoeven: twee halve vormen naast elkaar. Bij een kat zie je geen nagels, want die trekt ze in. Bij een hond of vos zie je ze wel.',
    lv: (lv, c) => {
      const S = [['4:trmerle', '', 'su/amsel', 'de merel', 'spoor met drie lange tenen', 'de merel'], ['4:trchevreuil', '', 'su/radjur', 'de ree', 'spoor van twee hoeven', 'de ree'], ['4:trchat', '', 'animals/cat', 'de kat', 'spoor zonder nagels', 'de kat'], ['4:trlievre', '', 'su/hare', 'de haas', 'spoor van vier poten bij elkaar', 'de haas'], ['!trmens', '', 'winter/boots', 'een mens met laarzen', 'spoor met een zool', 'een mens']];
      const q = [['Ik zie drie lange tenen naar voren. Wie liep hier?', 'een vogel', ['een kat', 'een ree']], ['Ik zie ronde kussentjes, maar geen nagels. Wie liep hier?', 'een kat', ['een hond', 'een merel']], ['Ik zie twee hoeven naast elkaar. Wie liep hier?', 'een ree', ['een haas', 'een kat']], ['Ik zie een zool met strepen. Wie liep hier?', 'een mens', ['een vos', 'een haas']], ['Ik zie kussentjes met nagels ervoor. Wie liep hier?', 'een hond', ['een kat', 'een ree']]];
      if (lv === 1) return [c.relie('Wie liep hier? Trek een lijn.', S.filter((_, i) => i !== 3), 3, { min: 86, max: 112, figMax: 100 }), c.dessine('Zet je schoen op papier. Trek hem om en teken de zool.', '', { min: 200, max: 320 })];
      if (lv === 2) return [c.relie('Wie liep hier? Trek een lijn.', S, 5, { min: 62, max: 82 }), c.q('Lees en kruis aan.', q, 2)];
      return [c.q('Lees over het spoor. Wie liep hier? Kruis aan.', q, 4), c.dessine('Zoek buiten een spoor. Teken het.', '', { min: 140, max: 230 }), c.ecris('Waar vond je het spoor? Wie liep daar, denk je?', 2, 'Ik vond het spoor')];
    } });

  return P;
};
