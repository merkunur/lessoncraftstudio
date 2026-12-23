/**
 * _nl-world-2-soc-c.js: groep 4, mens en maatschappij: werk, van melk tot kaas, geld en reclame, hulp en brand, de gemeente en
 * het schooljaar.
 */
'use strict';
module.exports = (K) => {
  const P = [], D = K.ART;

  /* ================= werk */
  P.push({ id: 'G2-687', title: 'Beroepen in onze buurt', but: 'Beroepen indelen: maken, telen of mensen helpen.',
    ins: ['Welk beroep zie je? Trek een lijn. Teken jezelf aan het werk.', 'Maken, telen of helpen? Kruis aan. Wat hoort bij welk beroep? Trek een lijn.', 'Interview iemand over het werk. Schrijf de antwoorden op.'],
    how: 'Nodig iemand uit de buurt uit om over het werk te vertellen, juist ook iemand met een beroep dat de kinderen niet kennen. Bedenk van tevoren samen vijf vragen.',
    know: 'Elk beroep kan door mannen en vrouwen worden gedaan. Mensen maken dingen, telen planten, verzorgen dieren of helpen anderen. Niet iedereen heeft betaald werk: ook wie thuis zorgt of vrijwilliger is, werkt. Vraag niet wat ouders verdienen.',
    lv: (lv, c) => {
      const B = [['!bollenkweker', 'de bollenkweker', 'Zij kweekt tulpen op het land.'], ['!buschauffeur', 'de buschauffeur', 'Zij rijdt reizigers door de stad.'], ['@lasser', 'de lasser', 'Hij maakt stalen delen aan elkaar vast.'], ['@thuiszorg', 'de thuiszorgmedewerker', 'Hij helpt een oude man met aankleden.'], ['!kapper', 'de kapper', 'De kapper knipt haren.'], ['!boer', 'de boer', 'De boer melkt de koeien.']];
      const mk = ['een stoel timmeren', 'brood bakken', 'een brug lassen', 'een jurk naaien'], tl = ['tulpen kweken', 'appels plukken in de boomgaard', 'aardappels poten', 'tomaten kweken in een kas'], hp = ['een zieke verzorgen', 'kinderen leren lezen', 'mensen met de bus wegbrengen', 'een brand blussen'];
      const N = [['', 'de lasser', '', 'een helm met donker glas'], ['', 'de bollenkweker', '', 'een spade en laarzen'], ['', 'de kapper', '', 'een schaar en een kam'], ['', 'de buschauffeur', '', 'een groot stuur en een rijbewijs'], ['', 'de bakker', '', 'meel en een oven']];
      if (lv === 1) return [c.relie('Welk beroep zie je? Trek een lijn.', B.map(([f, n]) => [f, '', '', n, n, n]), 4, { min: 76, max: 104, lw: 180, rw: 320, figMax: 92 }), c.dessine('Teken jezelf aan het werk als je groot bent.', '', { min: 120, max: 230 })];
      if (lv === 2) return [c.tri('Maken, telen of helpen? Kruis aan.', ['maken', 'telen', 'helpen'], [mk, tl, hp], 6, { min: 46, max: 58 }), c.relie('Wat heb je nodig bij dit werk? Trek een lijn.', N, 4, { min: 46, max: 60, lw: 260, rw: 330 })];
      return [c.tri('Maken, telen of helpen? Kruis aan.', ['maken', 'telen', 'helpen'], [mk, tl, hp], 3, { min: 44, max: 54 }), c.table('Interview iemand over het werk.', [['mijn vraag', 300], ['het antwoord', 350]], [['Wat is uw werk?', ''], ['Wat vindt u er leuk aan?', ''], ['Wat moest u ervoor leren?', '']], { min: 50, max: 66, key: 'eigen antwoord' }), c.ecris('Lijkt dit werk jou leuk? Waarom wel of waarom niet?', 3)];
    } });

  P.push({ id: 'G2-627', replaces: true, title: 'Gereedschap of vaardigheid?', but: 'Het verschil weten tussen een ding en iets wat je kunt.',
    ins: ['Een ding of iets wat je kunt? Kruis aan.', 'Een ding of iets wat je kunt? Kruis aan. Wie heeft wat nodig?', 'Kies een beroep. Schrijf op wat iemand nodig heeft en moet kunnen.'],
    how: 'Leg een schaar, een pan en een fluitje neer. Vraag: wat moet je kunnen om hier goed mee te werken? Het ding is er voor iedereen, de vaardigheid moet je oefenen.',
    know: 'Gereedschap kun je vastpakken. Een vaardigheid is iets wat je hebt geleerd, zoals knippen, rekenen of goed luisteren. Met alleen een zaag kun je nog geen tafel maken.',
    lv: (lv, c) => {
      const G = [['tools/hammer', 'een hamer'], ['kitchen tools/whisk', 'een garde'], ['classroom/ruler', 'een liniaal'], ['tools/saw', 'een zaag'], ['classroom/scissors', 'een schaar']], V = ['goed luisteren', 'haren knippen', 'een som uitrekenen', 'rustig blijven', 'zwemmen', 'noten lezen'];
      const B = [['', 'de zwemjuf', '', 'goed opletten en iemand uit het water halen'], ['', 'de kok', '', 'groente snijden en proeven'], ['', 'de timmerman of timmervrouw', '', 'precies meten en zagen'], ['', 'de muzikant', '', 'noten lezen en veel oefenen'], ['', 'de tandarts', '', 'heel voorzichtig in een mond werken']];
      const w = c.un(['de kok', 'de brandweerman of brandweervrouw', 'de kapper', 'de dierenarts', 'de bakker']);
      if (lv === 1) return [c.regle('Gereedschap kun je vastpakken. Een vaardigheid is iets wat je kunt.'), c.tri('Gereedschap of vaardigheid? Kruis aan.', ['gereedschap', 'vaardigheid'], [G.map((x) => x[1]), V], 6, { min: 46, max: 58, colW: 108 }), c.dessine('Teken jouw beste vaardigheid.', '', { min: 100, max: 190 })];
      if (lv === 2) return [c.tri('Gereedschap of vaardigheid? Kruis aan.', ['gereedschap', 'vaardigheid'], [G.map((x) => x[1]), V], 5, { min: 44, max: 56, colW: 108 }), c.relie('Wat moet deze persoon kunnen? Trek een lijn.', B, 5, { min: 48, max: 62, lw: 290, rw: 310 })];
      return [c.table(`Denk aan ${w}.`, [['Dit gereedschap is nodig', 325], ['Dit moet hij of zij kunnen', 325]], [['', ''], ['', ''], ['', '']], { min: 50, max: 64, key: 'eigen antwoord' }), c.relie('Wat moet deze persoon kunnen? Trek een lijn.', B, 3, { min: 46, max: 58, lw: 290, rw: 310 }), c.ecris('Welke vaardigheid wil jij leren? Hoe ga je oefenen?', 4, 'Ik wil')];
    } });

  P.push({ id: 'G2-123', slug: 'nl-from-milk-to-cheese', type: 'story-sequencing', point: '2:from-milk-to-cheese', strand: 'Social Studies', skillEn: 'Put the steps from milk to cheese in order and explain rind, whey and ripening', en: ['From milk to cheese', 'Put four pictures in order. True or false?', 'Put the steps in order. Match and answer.', 'Number six steps, read how long a cheese ripens and explain.'], title: 'Van melk tot kaas', but: 'De stappen van melk tot kaas op volgorde zetten en uitleggen.',
    ins: ['Zet de platen op volgorde. Is het waar? Kruis aan.', 'Zet de platen op volgorde. Wat betekent het woord? Trek een lijn.', 'Nummer de zes stappen. Lees hoelang kaas rijpt en leg uit.'],
    how: 'Doe een scheut citroensap in lauwe melk en roer: er komen vlokjes in en het vocht wordt helderder. Dat lijkt op stremmen. Zeef het door een doek en bekijk wat er overblijft.',
    know: 'De kaasmaker doet zuursel en stremsel in de melk: de melk wordt dik. De dikke stukjes heten wrongel, het vocht heet wei. De kaas gaat in een vorm onder de pers en daarna in zout water. Bij het rijpen verliest hij vocht en wordt hij harder.',
    lv: (lv, c) => {
      const st = [['@kaas1', 'De melk gaat in een grote ketel.'], ['@kaas2', 'De dikke melk wordt in stukjes gesneden.'], ['@kaas3', 'De stukjes worden in een vorm geperst.'], ['@kaas4', 'De kazen rijpen op een plank.']];
      const zes = ['De melk gaat in een grote ketel.', 'Er komt stremsel bij: de melk wordt dik.', 'De dikke melk wordt in stukjes gesneden.', 'De stukjes worden in een vorm geperst.', 'De kaas ligt in een bad met zout water.', 'De kaas rijpt op een plank.'];
      const wo = [['', 'stremsel', '', 'maakt de melk dik'], ['', 'wrongel', '', 'de dikke stukjes in de ketel'], ['', 'wei', '', 'het vocht dat overblijft'], ['', 'rijpen', '', 'wachten tot de kaas op smaak is'], ['', 'korst', '', 'de harde buitenkant']];
      const vf = [['Elke kaas is gemaakt van melk.', 'De kaas ligt een tijd in zout water.', 'Oude kaas is harder dan jonge kaas.', 'Ook van geitenmelk kun je kaas maken.'], ['Kaas wordt gemaakt van eieren.', 'De kaas krijgt een ronde vorm door de wind.', 'Een kaas rijpt in de vriezer.', 'De gaten in kaas zijn erin geboord.']];
      const tab = { ...c.table('Hoelang ligt de kaas te rijpen?', [['kaas', 280], ['tijd', 280]], [['jong', '4 weken'], ['belegen', '4 maanden'], ['oud', '10 maanden']], { min: 32, max: 44, key: '' }), plain: true };
      const q = [['Welke kaas is het hardst?', 'oude kaas', ['jonge kaas', 'belegen kaas']], ['Waarom is een oude kaas duurder?', 'Hij heeft lang gelegen en is vaak gekeerd.', ['Hij komt van een oude koe.', 'Hij is veel groter.']], ['Waarvoor is de korst?', 'De korst beschermt de kaas.', ['De korst maakt de kaas zoet als honing.', 'Aan de korst zie je hoe oud de koe is.']]];
      if (lv === 1) return [c.ordre('Van melk tot kaas. Zet op volgorde.', st, { max: 260 }), c.vf('Is het waar? Kruis aan.', ...vf, 4)];
      if (lv === 2) return [c.ordre('Van melk tot kaas. Zet op volgorde.', st, { max: 215 }), c.relie('Wat betekent het woord? Trek een lijn.', wo, 4, { min: 46, max: 60, lw: 180, rw: 400 }), c.q('Denk na. Kruis aan.', q.slice(1), 1)];
      return [c.numero('Van melk tot kaas. Nummer van 1 tot 6.', zes, { cols: 1, min: 36 }), tab, c.ecris(c.un(['Wat gebeurt er met kaas als hij lang ligt? Gebruik het woord vocht.', 'Waarom is oude kaas duurder dan jonge kaas?', 'Waarvoor is de korst van de kaas?', 'Hoeveel langer rijpt oude kaas dan belegen kaas? Wat verandert er?', 'Waarom keert de kaasmaker de kazen steeds om, denk je?']), 2)];
    } });

  P.push({ id: 'G2-835', title: 'Wie maakt het, wie gebruikt het?', but: 'Uitleggen wie iets maakt en wie het gebruikt.',
    ins: ['Wie maakt het? Wie gebruikt het? Kruis aan.', 'Van wie komt het? Trek een lijn. Denk na over kopen en maken.', 'Volg dingen uit de klas van maker naar gebruiker. Schrijf het op.'],
    how: 'Kies één potlood en ga terug: wie verkocht het, wie bracht het, wie maakte het, waar kwam het hout vandaan? Teken de weg op het bord.',
    know: 'Iemand die iets maakt of een dienst aanbiedt, heet een producent. Iemand die het koopt of gebruikt, heet een consument. Iedereen is vaak allebei: de bakker maakt brood en koopt zelf een fiets.',
    lv: (lv, c) => {
      const M = ['De bakker bakt brood.', 'De boer verbouwt aardappels.', 'De naaister naait een jas.', 'De schrijver schrijft een boek.', 'De timmervrouw timmert een kast.'], G = ['Jij eet een boterham.', 'Opa draagt een nieuwe jas.', 'Mijn zus leest een boek.', 'Papa rijdt op zijn fiets.', 'De kinderen eten soep.'];
      const R = [['At the Supermarket/bread', 'brood', '', 'gemaakt door de bakker', 'bakker'], ['furniture/chair', 'een stoel', '', 'gemaakt door de timmervrouw', 'timmervrouw'], ['flowers/tulip', 'een tulp', '', 'gekweekt door de bollenkweker', 'bollenkweker'], ['classroom/book', 'een boek', '', 'geschreven door de schrijver', 'schrijver'], ['At the Supermarket/milk', 'melk', '', 'komt van de boer en zijn koeien', 'boer']];
      const q = [['De bakker koopt een fiets. Wat is hij nu?', 'gebruiker', ['maker van de fiets', 'verkoper van de fiets']], ['Er komen geen klanten bij de bakker. Wat gebeurt er?', 'Er blijft brood over.', ['Er komt vanzelf meer geld.', 'De bakker krijgt minder werk en meer geld.']], ['Wie maakt een schooltas voordat jij hem gebruikt?', 'mensen in een fabriek of atelier', ['de juf', 'de brandweer']]];
      if (lv === 1) return [c.tri('Maakt of gebruikt deze persoon iets? Kruis aan.', ['maakt', 'gebruikt'], [M, G], 6, { min: 48, max: 62 }), c.dessine('Teken iets wat jij hebt gemaakt. Wie gebruikt het?', '', { min: 110, max: 200 })];
      if (lv === 2) return [c.relie('Van wie komt het? Trek een lijn.', R, 5, { min: 60, max: 76, lw: 230, rw: 370 }), c.q('Denk na. Kruis aan.', q, 3)];
      return [c.table('Volg drie dingen uit de klas.', [['ding', 170], ['Wie maakte het?', 240], ['Wie gebruikt het?', 240]], [['een schrift', '', ''], ['', '', ''], ['', '', '']], { min: 48, max: 62, key: 'eigen antwoord' }), c.q('Denk na. Kruis aan.', q, 2), c.ecris(c.un(['Wanneer ben jij een maker? Wanneer ben jij een gebruiker?', 'Kies een ding uit de tabel. Vertel hoe het van maker naar gebruiker gaat.', 'Wat heb je op school gemaakt? Wie gebruikt het nu?', 'Waarom heeft een maker gebruikers nodig? Geef een voorbeeld.', 'Wat zou jij willen maken? Wie gaat het gebruiken?']), 4)];
    } });

  /* ================= geld en reclame */
  P.push({ id: 'G2-676', title: 'Zakgeld: genoeg voor wat ik wil?', but: 'Uitrekenen of je genoeg geld hebt en slim kiezen.',
    ins: ['Heb je genoeg? Tel de munten en kruis aan.', 'Lees de prijzen. Reken uit hoeveel je tekortkomt of overhoudt.', 'Je hebt zakgeld en wensen. Maak een spaarplan en leg je keuze uit.'],
    how: 'Speel winkeltje met echte prijzen uit een folder. Geef elk kind vijf euro in fiches. Wat koop je? Wat laat je liggen? Vraag vooral naar het waarom.',
    know: 'Niet elk kind krijgt zakgeld; praat daarom over “als je zakgeld hebt”. Als iets te duur is, kun je wachten, sparen, iets goedkopers kiezen, lenen of ruilen. De prijzen op dit blad zijn bedachte voorbeelden.',
    lv: (lv, c) => {
      const G = c.un([[5, 3, 7, 6], [6, 4, 8, 5], [4, 3, 6, 5], [7, 5, 9, 6], [8, 6, 10, 9]]), [h, p1, p2, p3] = G, S3 = [['classroom/book', 'een stripboek', p1], ['toys/ball', 'een bal', p2], ['P:kritor', 'krijtjes', p3]];
      const beurs = D.munten(h);
      const jaNee = (list) => c.table('Heb je genoeg? Zet een kruisje bij ja of nee.', [['Dit wil ik', 300], ['prijs', 120], ['ja', 90], ['nee', 90]], list.map(([f, t, p]) => [['f', f, t], `€ ${p}`, ['o', p <= h], ['o', p > h]]), { min: 56, max: 66 });
      const w = c.un([[2, 12], [2, 10], [3, 15], [2, 8], [3, 12]]);
      const q = [['Je hebt net te weinig geld voor de bal. Wat kun je doen?', 'wachten en sparen', ['hem stiekem meenemen', 'de prijs doorstrepen']], ['Wat koop je het eerst?', 'iets wat je echt nodig hebt', ['het eerste wat je ziet', 'wat het duurst is']], ['Je hebt geld over. Wat is slim?', 'een deel bewaren', ['alles meteen uitgeven', 'het op straat leggen']]];
      if (lv === 1) return [{ ...c.art('Dit zit in je portemonnee.', () => beurs, { min: 76, max: 84 }), plain: true }, c.lettres('Tel de munten.', [['Hoeveel euro heb je?', String(h)]], { min: 46 }), jaNee(S3), c.q('Denk na. Kruis aan.', q, 2)];
      if (lv === 2) return [{ ...c.art(`Je hebt ${h} euro.`, () => beurs, { min: 72, max: 80 }), plain: true }, c.lettres('Reken uit. Schrijf het getal op.', [[`Een stripboek kost ${p1} euro. Hoeveel euro houd je over?`, String(h - p1)], [`Een bal kost ${p2} euro. Hoeveel euro kom je tekort?`, String(p2 - h)], [`Krijtjes kosten ${p3} euro. ${p3 <= h ? 'Hoeveel euro houd je over?' : 'Hoeveel euro kom je tekort?'}`, String(Math.abs(h - p3))]], { cols: 1, min: 50 }), c.q('Denk na. Kruis aan.', q, 3)];
      return [c.regle(`Je krijgt ${w[0]} euro per week. Je wilt een spel van ${w[1]} euro.`), c.lettres('Reken uit.', [['Hoeveel weken moet je sparen?', String(Math.ceil(w[1] / w[0]))], [`Hoeveel euro heb je na drie weken?`, String(3 * w[0])]], { min: 46 }), c.table('Maak je eigen plan.', [['Dit wil ik', 250], ['Heb ik het nodig?', 200], ['Zo kom ik eraan', 200]], [['', '', ''], ['', '', ''], ['', '', '']], { min: 48, max: 62, key: 'eigen antwoord' }), c.ecris('Welke wens stel je uit? Waarom?', 4, 'Ik wacht met')];
    } });

  P.push({ id: 'G2-836', title: 'Verdienen, uitgeven, sparen', but: 'Uitleggen wat verdienen, uitgeven en sparen is en ermee rekenen.',
    ins: ['Verdienen, uitgeven of sparen? Kruis aan.', 'Lees het kasboek. Reken uit wat er in de spaarpot zit.', 'Houd zelf een kasboek bij. Leg uit wat je met het geld doet.'],
    how: 'Zet drie potten neer: verdienen, uitgeven, sparen. Lees korte verhaaltjes voor. Een kind legt steeds een fiche in de goede pot en legt uit waarom.',
    know: 'Bij een heitje voor een karweitje deden kinderen vroeger een klusje voor een klein bedrag. Nu verdienen kinderen soms iets op de vrijmarkt. Volwassenen sparen meestal op een spaarrekening bij de bank.',
    lv: (lv, c) => {
      const V = ['Ik poets de auto van de buren voor twee euro.', 'Ik verkoop mijn oude puzzel op de vrijmarkt.', 'Papa krijgt loon voor zijn werk.'], U = ['Ik koop een ijsje.', 'Mama betaalt de boodschappen.', 'Ik koop een cadeautje voor oma.'], S = ['Ik doe elke week een euro in een potje.', 'Ik bewaar mijn geld voor een fiets.', 'Opa zet geld op de bank voor later.'];
      const k = c.un([[6, 4, 3, 2], [8, 3, 5, 1], [5, 5, 4, 3], [10, 2, 6, 2], [7, 6, 4, 5]]), e1 = k[0] + k[1], e2 = e1 - k[2], e3 = e2 + k[3];
      const kas = { ...c.table('Het kasboek van Jip', [['wat', 330], ['erbij', 150], ['eraf', 150]], [['in de spaarpot', `€ ${k[0]}`, ''], ['auto gepoetst', `€ ${k[1]}`, ''], ['boek gekocht', '', `€ ${k[2]}`], ['puzzel verkocht', `€ ${k[3]}`, '']], { min: 34, max: 44, key: '' }), plain: true };
      if (lv === 1) return [c.tri('Verdienen, uitgeven of sparen? Kruis aan.', ['verdienen', 'uitgeven', 'sparen'], [V, U, S], 6, { min: 52, max: 70, colW: 100 }), c.dessine('Teken waarvoor jij wilt sparen.', '', { min: 120, max: 220 })];
      if (lv === 2) return [kas, c.lettres('Reken uit. Schrijf het getal op.', [['Hoeveel euro heeft Jip na het poetsen van de auto?', String(e1)], ['Hoeveel euro heeft Jip nadat het boek is gekocht?', String(e2)], ['Hoeveel euro heeft Jip aan het eind?', String(e3)]], { cols: 1, min: 46 }), c.tri('Verdienen, uitgeven of sparen? Kruis aan.', ['verdienen', 'uitgeven', 'sparen'], [V, U, S], 3, { min: 48, max: 60, colW: 100 })];
      return [kas, c.lettres('Reken uit.', [['Hoeveel euro heeft Jip aan het eind?', String(e3)], ['Hoeveel euro kwam erbij door werken en verkopen?', String(k[1] + k[3])]], { min: 48 }), c.table('Maak je eigen kasboek. Je mag het verzinnen.', [['wat', 330], ['erbij', 150], ['eraf', 150]], [['', '', ''], ['', '', '']], { min: 38, max: 54, key: 'eigen antwoord' }), c.ecris('Je krijgt tien euro. Wat doe je ermee? Leg uit.', 3)];
    } });

  P.push({ id: 'G2-677', title: 'Reclamedetective: wat willen ze van mij?', but: 'Reclame herkennen en bedenken waarom die gemaakt is.',
    ins: ['Is het reclame of niet? Kruis aan.', 'Is het reclame? Kruis aan. Met welke truc wil de reclame je overhalen?', 'Onderzoek een echte reclame. Schrijf op wat je ziet en wat je mist.'],
    how: 'Loop met de klas door de straat of blader door een krant en tel alle reclame. Vraag bij elk stuk: wie heeft dit betaald en wat hoopt die?',
    know: 'Reclame wil dat je iets koopt of doet. Ze staat op een poster, in een spel, bij een filmpje of op een trui. Ook een vlogger kan betaald worden: dan hoort er reclame of advertentie bij te staan. De producten op dit blad zijn verzonnen.',
    lv: (lv, c) => {
      const ja = ['Een poster: “Koop nu Zoef-schoenen!”', 'Een vlogger krijgt geld om limonade te laten zien.', 'Een folder met aanbiedingen in de bus.', 'Een filmpje voor een spel dat je kunt kopen.'], nee = ['Een bord: “Pas op, spelende kinderen.”', 'De weersverwachting in de krant.', 'Een brief van school over de sportdag.', 'Een boek over dinosaurussen uit de bieb.'];
      const T = [['', '“Alleen vandaag!”', '', 'Je moet snel beslissen.'], ['', '“Iedereen heeft er al een.”', '', 'Je bent bang dat je er niet bij hoort.'], ['', '“Met een gratis sticker!”', '', 'Je krijgt er iets kleins bij.'], ['', 'Een beroemde voetballer lacht erbij.', '', 'Je wilt zijn zoals iemand die je bewondert.'], ['', 'Een vrolijk liedje dat blijft hangen.', '', 'Je onthoudt de naam vanzelf.']];
      const q = [['Wie betaalt voor een reclame?', 'het bedrijf dat iets wil verkopen', ['de brandweer', 'de kinderen op de foto']], ['Wat vertelt een reclame meestal niet?', 'wat er minder goed aan is', ['hoe het heet', 'dat het leuk is']], ['Je ziet een mooie reclame. Wat doe je eerst?', 'nadenken of ik het nodig heb', ['meteen op kopen drukken', 'huilen tot ik het krijg']]];
      if (lv === 1) return [c.vf('Wil iemand hier iets verkopen? Kruis aan.', ja, nee, 6, { labels: ['ja', 'nee'], min: 52, max: 70 }), c.q('Denk na. Kruis aan.', q, 1), c.regle('Vraag altijd: wat wil deze reclame van mij?')];
      if (lv === 2) return [c.vf('Is dit reclame? Kruis aan.', ja, nee, 3, { labels: ['ja', 'nee'] }), c.relie('Waarom werkt deze truc? Trek een lijn.', T, 5, { min: 50, max: 68, lw: 280, rw: 330 })];
      return [c.relie('Waarom werkt deze truc? Trek een lijn.', T, 3, { min: 48, max: 62, lw: 280, rw: 330 }), c.table('Zoek een echte reclame en onderzoek die.', [['', 260], ['mijn antwoord', 390]], [['Waarvoor is de reclame?', ''], ['Wat zie en lees je?', ''], ['Wat vertelt de reclame niet?', '']], { min: 50, max: 66, key: 'eigen antwoord' }), c.ecris('Welke truc werkt bij jou? Wat doe je ertegen?', 3)];
    } });

  P.push({ id: 'G2-607', replaces: true, title: 'Maak een reclame die eerlijk is', but: 'Een feit en een overdrijving in reclame uit elkaar houden.',
    ins: ['Kun je het controleren of is het overdreven? Kruis aan.', 'Feit of overdreven? Kruis aan. Maak de zin eerlijk.', 'Ontwerp een eerlijke reclame. Leg uit wat je wel en niet vertelt.'],
    how: 'Geef elk groepje een gewoon ding: een gum, een paperclip. Maak er eerst een overdreven reclame voor en daarna een eerlijke. Welke laat meer horen over het ding zelf?',
    know: 'Een feit in een reclame kun je nakijken: “weegt 300 gram”. Een overdrijving niet: “de lekkerste van de wereld”. De producten op dit blad bestaan niet echt.',
    lv: (lv, c) => {
      const f = ['Er zitten twaalf stiften in de doos.', 'De beker is van staal.', 'De bal is 20 centimeter breed.', 'De tas heeft drie vakken.', 'Het spel is voor twee tot vier spelers.'], o = ['De lekkerste limonade van de wereld!', 'Met deze schoenen vlieg je!', 'Wie dit eet, wordt nooit meer moe.', 'Zonder deze pet heb je geen vrienden.', 'Dit potlood maakt vanzelf je sommen.'];
      const E = [['', 'Met deze schoenen vlieg je!', '', 'In het echt: licht en fijn om op te lopen.'], ['', 'Dit potlood maakt vanzelf je sommen!', '', 'Je kunt er duidelijk mee schrijven.'], ['', 'De lekkerste limonade van de wereld!', '', 'Er zit aardbei in.'], ['', 'Deze jas houdt alles tegen!', '', 'Je blijft er droog in als het regent.']];
      const w = c.un(['een springtouw', 'een broodtrommel', 'een fietsbel', 'een zaklamp', 'een gum']);
      if (lv === 1) return [c.tri('Kun je het nakijken of is het overdreven? Kruis aan.', ['nakijken', 'overdreven'], [f, o], 6, { min: 48, max: 64, colW: 108 }), c.dessine('Teken een ding dat jij goed kent. Wat is er echt goed aan?', '', { min: 110, max: 200 })];
      if (lv === 2) return [c.tri('Kun je het nakijken of is het overdreven? Kruis aan.', ['nakijken', 'overdreven'], [f, o], 5, { min: 46, max: 60, colW: 108 }), c.relie('Welke zin is de eerlijke versie? Trek een lijn.', E, 4, { min: 50, max: 68, lw: 310, rw: 300 })];
      return [c.dessine(`Maak een eerlijke reclame voor ${w}.`, '', { min: 170, max: 300 }), c.table('Wat zet jij in de reclame?', [['', 230], ['voorbeeld', 420]], [['een feit', ''], ['Voor wie is het?', ''], ['Wat is minder goed?', '']], { min: 44, max: 56, key: 'eigen antwoord' }), c.ecris('Koopt iemand het ook als je eerlijk bent? Wat denk je?', 2)];
    } });

  /* ================= hulp, brand en de gemeente */
  P.push({ id: 'G2-686', title: '112 bellen: waar, wat, wie?', but: 'Weten wanneer je 112 belt en wat je dan zegt.',
    ins: ['Bel je 112 of niet? Kruis aan. Wie komt er helpen?', 'Wie komt er helpen? Trek een lijn. Zet het gesprek op volgorde.', 'Lees wat er gebeurt. Schrijf op wat je zegt als je 112 belt.'],
    how: 'Oefen met een nagemaakte telefoon van karton, nooit met een echte. Laat elk kind eerst het eigen adres hardop zeggen: straat, huisnummer en plaats.',
    know: 'De centrale vraagt: politie, brandweer of ambulance? En: in welke plaats? 112 is gratis en alleen voor spoed. Voor politie zonder spoed is er 0900-8844. Blijf aan de lijn tot de ander zegt dat je mag ophangen. Twijfel je, dan bel je 112.',
    safe: 'Eerst zelf veilig zijn, dan pas bellen. Is er een volwassene bij die kan bellen? Dan belt die. Ben je alleen, of kan de volwassene het niet, dan bel jij. Een kind dat voor de grap belt, houdt de lijn bezet voor iemand die hulp nodig heeft.',
    lv: (lv, c) => {
      const ja = ['Er komt vuur uit een raam.', 'Oma ligt op de grond en wordt niet wakker.', 'Er is een ongeluk met gewonden.', 'Iemand is door het ijs gezakt.'], nee = ['Mijn fiets heeft een lekke band.', 'Ik heb een schaafwond op mijn knie.', 'De tv doet het niet.', 'Mijn broer pakt mijn boek af.'];
      const W = [['@brandweer', 'de brandweer', '', 'Er komen vlammen uit een dak.', 'vlammen'], ['su/ziekenauto-nl', 'de ambulance', '', 'Iemand is erg gewond.', 'gewond'], ['@politieauto', 'de politie', '', 'Er wordt nu ingebroken.', 'inbraak']];
      const st = ['Ik ga naar een veilige plek.', 'Ik toets 112.', 'Ik zeg eerst wie er moet komen en waar ik ben.', 'Daarna vertel ik wat er is gebeurd.', 'Ik hang pas op als het mag.'];
      const w = c.un(['Je bent alleen met opa. Hij valt en antwoordt niet meer.', 'Je ziet rook uit de schuur van de buren komen. Er is niemand thuis.', 'Op de hoek van de straat is een fietser aangereden. Hij blijft liggen.', 'Je oppas heeft kokend water over zich heen gekregen en heeft heel veel pijn.', 'Je hoort glas breken. Er klimt iemand bij de buren naar binnen.']);
      if (lv === 1) return [c.tri('Bel je 112? Kruis aan.', ['ja', 'nee'], [ja, nee], 6, { min: 48, max: 62 }), c.relie('Wie komt er helpen? Trek een lijn.', W, 3, { min: 72, max: 92, lw: 260, rw: 310 })];
      if (lv === 2) return [c.relie('Wie komt er helpen? Trek een lijn.', W, 3, { min: 66, max: 82, lw: 260, rw: 310 }), c.etapes('Je belt 112. Zet op volgorde.', st, { min: 38, max: 58 })];
      return [c.lis('Lees wat er gebeurt.', [w]), c.table('Je belt 112. Wat zeg je?', [['De centrale vraagt', 290], ['Ik zeg', 360]], [['Politie, brandweer of ambulance?', ''], ['In welke plaats en straat?', ''], ['Wat is er gebeurd?', '']], { min: 46, max: 70, key: 'passend bij het verhaal; adres van het kind' }), c.tri('Bel je 112? Kruis aan.', ['ja', 'nee'], [ja, nee], 4, { min: 44, max: 54 }), c.ecris('Schrijf jouw adres op. Leer het uit je hoofd.', 1, '', { kort: true })];
    } });

  P.push({ id: 'G2-684', title: 'Vuur: handig en gevaarlijk', but: 'Vertellen waarvoor vuur handig is en hoe je veilig blijft.',
    ins: ['Handig of gevaarlijk vuur? Kruis aan. Wat doe je als je lucifers vindt?', 'Is dit veilig? Kruis aan. Waarvoor is de regel? Trek een lijn.', 'Lees wat er gebeurt en kies. Maak een vluchtplan voor thuis.'],
    how: 'Laat een rookmelder horen, zodat iedereen het geluid kent. Speel daarna laag blijven: kruip onder een laken door dat op tafelhoogte hangt.',
    know: 'Vuur heeft warmte, zuurstof en iets wat brandt nodig. Haal je er één weg, dan gaat het uit. In Nederland moet op elke verdieping van een huis een rookmelder hangen. Rook is vaak gevaarlijker dan de vlammen.',
    safe: 'Vertel het rustig: de meeste mensen maken nooit brand mee. Een kind heeft bij brand maar één taak: naar buiten gaan.',
    lv: (lv, c) => {
      const h = [['camping/campfire', 'een kampvuur met een volwassene erbij'], ['5:bougie3', 'een kaars op tafel met mama erbij'], ['@barbecue', 'een barbecue met een volwassene erbij'], ['@gasfornuis', 'een pan op het gasfornuis met papa erbij']], g = [['su/kerze-am-vorhang', 'een kaars vlak bij het gordijn'], ['su/streichhoelzer', 'lucifers op de grond in de speelhoek'], ['@pangordijn', 'een theedoek op het fornuis']];
      const ja = ['Lucifers aan een volwassene geven.', 'De kaars uitblazen voordat je weggaat.', 'Bij rook laag blijven en naar buiten gaan.', 'Buiten 112 bellen.', 'De rookmelder elke maand testen.'], nee = ['Bij brand onder je bed kruipen.', 'Teruggaan voor je knuffel.', 'Een kaars laten branden als je slaapt.', 'Met een aansteker spelen.', 'Een doek over een lamp hangen.'];
      const R = [['', 'Blijf laag bij de grond.', '', 'Daar is minder rook.'], ['', 'Ga niet terug naar binnen.', '', 'Het vuur wordt snel groter.'], ['', 'Hang een rookmelder op.', '', 'Die maakt je ’s nachts wakker.'], ['', 'Houd kaarsen weg van gordijnen.', '', 'Stof vliegt snel in brand.'], ['', 'Doe de deur achter je dicht.', '', 'Dan komt er minder rook in de gang.']];
      const q = [['De rookmelder piept hard. Je ruikt rook. Wat doe je?', 'Ik ga meteen naar buiten.', ['Ik zoek eerst mijn schoenen en mijn spelcomputer.', 'Ik ga kijken waar het brandt.']], ['Je vindt een aansteker op het plein. Wat doe je?', 'Ik breng hem naar een volwassene.', ['Ik kijk of hij het nog doet.', 'Ik stop hem in mijn tas.']], ['Je bent buiten. Je konijn is nog binnen. Wat doe je?', 'Ik vertel het aan de brandweer.', ['Ik ren terug.', 'Ik klim door het raam.']], ['Er komt rook onder de deur van de gang door. Wat doe je?', 'Ik houd de deur dicht en roep bij het raam om hulp.', ['Ik doe de deur open om te kijken.', 'Ik kruip in de kast.']]];
      if (lv === 1) return [c.tri('Is dit vuur handig of gevaarlijk? Kruis aan.', ['handig', 'gevaarlijk'], [h, g], 5, { min: 62, max: 82, colW: 108 }), c.q('Wat doe je? Kruis aan.', q, 1, { stack: true }), c.regle('Vind je lucifers of een aansteker? Geef ze aan een volwassene.')];
      if (lv === 2) return [c.vf('Is dit veilig? Kruis aan.', ja, nee, 5, { labels: ['ja', 'nee'] }), c.relie('Waarom is die regel er? Trek een lijn.', R, 4, { min: 48, max: 64, lw: 300, rw: 310 })];
      return [c.q('Wat doe je? Kruis aan.', q, 2, { stack: true }), c.dessine('Teken een plattegrond van je huis. Zet pijlen: zo ga je naar buiten.', '', { min: 150, max: 280 }), c.ecris('Waar spreken jullie buiten af? Waar hangt de rookmelder?', 2, 'Wij wachten')];
    } });

  P.push({ id: 'G2-685', title: 'Ontruimen: wat doen we op school?', but: 'Weten wat je doet als op school het alarm gaat.',
    ins: ['Zet de stappen op volgorde. Wat betekent het bord?', 'Wat doe je wel en wat doe je niet? Kruis aan. Zet op volgorde.', 'Teken de route bij jullie op school. Schrijf op waarom elke stap telt.'],
    how: 'Loop de vluchtroute eerst rustig, zonder alarm. Kijk samen naar de groene borden. Oefen daarna met het geluid erbij en meet hoelang het duurt.',
    know: 'Groene borden wijzen de weg naar buiten. Rode borden wijzen naar brandslang, blusser en alarmknop. In veel scholen klinkt een slow-whoop: een lang geluid dat steeds omhooggaat. Buiten telt de leerkracht of iedereen er is.',
    safe: 'Kondig een oefening aan bij kinderen die van harde geluiden schrikken en spreek af wie bij hen blijft.',
    lv: (lv, c) => {
      const st = ['Het alarm gaat.', 'We laten alles liggen.', 'We lopen in de rij naar buiten.', 'We gaan naar de verzamelplaats.', 'De juf of meester leest de namen op.'];
      const B = [['@nooduitgang', '', '', 'Hier is de uitgang.', 'uitgang'], ['@verzamelplaats', '', '', 'Hier wachten we met elkaar.', 'verzamelplaats'], ['@blusser', '', '', 'Hier hangt de brandblusser.', 'brandblusser']];
      const ja = ['Ik loop rustig achter de ander aan.', 'Ik laat mijn tas liggen.', 'Ik luister naar de juf of meester.', 'Ik blijf bij mijn groep.', 'Ik zeg het als ik iemand mis.'], nee = ['Ik verstop me op de wc.', 'Ik haal eerst mijn jas uit de gang.', 'Ik ren naar voren.', 'Ik ga alleen naar huis.', 'Ik loop terug om te kijken.'];
      if (lv === 1) return [c.etapes('Hoe gaat een ontruiming? Zet op volgorde.', st, { min: 44, max: 60 }), c.relie('Wat betekent het bord? Trek een lijn.', B, 3, { min: 74, max: 98, lw: 170, rw: 350 })];
      if (lv === 2) return [c.etapes('Hoe gaat een ontruiming? Zet op volgorde.', st, { min: 42, max: 54 }), c.vf('Is dat goed bij een ontruiming? Kruis aan.', ja, nee, 6, { labels: ['ja', 'nee'] })];
      return [c.dessine('Teken de route van jullie lokaal naar de verzamelplaats.', '', { min: 150, max: 300 }), c.vf('Is dat goed bij een ontruiming? Kruis aan.', ja, nee, 2, { labels: ['ja', 'nee'] }), c.ecris(c.un(['Waarom leest de juf of meester buiten de namen op?', 'Waarom laat je je spullen liggen?', 'Waarom loop je rustig en ren je niet?', 'Waarom oefenen we dit op school?', 'Waarom wacht iedereen op dezelfde plek?']), 2), c.ecris('Je bent op de wc als het alarm gaat. Wat doe je?', 2, 'Ik')];
    } });

  P.push({ id: 'G2-617', replaces: true, title: 'Wat doet de gemeente voor ons?', but: 'Vertellen wat de gemeente regelt en wie dat betaalt.',
    ins: ['Zorgt de gemeente hiervoor? Kruis aan.', 'Wat doe je dan? Trek een lijn. Wie beslist? Kruis aan.', 'Bedenk iets wat beter kan in de buurt. Schrijf een brief.'],
    how: 'Zoek op de website van jullie gemeente een foto van de burgemeester en het gemeentehuis. Wat kun je er melden? Meld samen iets echts, zoals een kapotte schommel.',
    know: 'De gemeenteraad wordt gekozen door de inwoners en beslist over plannen. De burgemeester en de wethouders voeren ze uit. Het geld komt van het Rijk en van belasting die inwoners en bedrijven betalen.',
    lv: (lv, c) => {
      const ja = [['!t-speeltuin', 'de speeltuin in de wijk'], ['5:lampadaire3', 'de lantaarns in de straat'], ['!bieb', 'de bibliotheek'], ['1:poubelle', 'het ophalen van het afval']], nee = [['clothing/pajamas', 'jouw pyjama'], ['around the house/television', 'jullie tv'], ['w:sang', 'jouw bed'], ['toys/doll', 'jouw pop']];
      const R = [['', 'Mijn vader heeft een nieuw paspoort nodig.', '', 'Dat vraag je aan bij de balie van het gemeentehuis.'], ['', 'De lantaarn in onze straat is stuk.', '', 'Je meldt het op de website van de gemeente.'], ['', 'Ik wil een boek lenen.', '', 'Je gaat naar de bibliotheek.'], ['', 'Er is een baby geboren.', '', 'De ouders laten de naam opschrijven bij de gemeente.']];
      const q = [['Wie kiest de gemeenteraad?', 'de inwoners die mogen stemmen', ['de koning', 'de politie']], ['Wie is de voorzitter van de gemeenteraad?', 'de burgemeester', ['de tandarts', 'de meester van groep 8']], ['Waar komt het geld van de gemeente vandaan?', 'onder andere uit belasting', ['uit een schatkist op zee', 'uit de geldautomaat op de hoek, elke dag opnieuw']], ['Er is geld voor een speeltuin of voor een fietspad. Wie beslist?', 'de gemeenteraad', ['het kind dat het hardst roept', 'de winkel op de hoek']], ['Wie voert de plannen van de gemeente uit?', 'de burgemeester en de wethouders', ['de juffen en meesters', 'de kinderen van groep 4']]];
      if (lv === 1) return [c.tri('Regelt de gemeente dit? Kruis aan.', ['ja', 'nee'], [ja, nee], 6, { sizes: [3, 3], min: 60, max: 80 }), c.dessine('Teken een nieuwe speeltuin voor jullie wijk.', '', { min: 100, max: 190 })];
      if (lv === 2) return [c.relie('Wat doe je dan? Trek een lijn.', R, 4, { min: 52, max: 70, lw: 310, rw: 300 }), c.q('Wie doet wat? Kruis aan.', q, 3)];
      return [c.q('Wie doet wat? Kruis aan.', q, 1), c.table('Wat kan er beter in jullie buurt?', [['', 200], ['mijn idee', 450]], [['Wat is er nu?', ''], ['Wat wil ik graag?', ''], ['Voor wie is het goed?', '']], { min: 46, max: 58, key: 'eigen antwoord' }), c.ecris('Schrijf een brief aan de burgemeester.', 5, 'Beste burgemeester,')];
    } });

  P.push({ id: 'G2-757', title: 'Wie doet wat? Samen een buurtfeest', but: 'Taken verdelen en zien dat iedereen nodig is.',
    ins: ['Welke taak hoort erbij? Trek een lijn. Is het waar? Kruis aan.', 'Wie doet wat? Trek een lijn. Zet de voorbereiding op volgorde.', 'Verdeel de taken voor iets leuks met de klas. Schrijf op wat bij jou past.'],
    how: 'Organiseer echt iets kleins: een koffieochtend of een voorleesuur. Laat elk kind een taak kiezen en na afloop vertellen wat er zonder die taak was misgegaan.',
    know: 'Bij een buurtfeest helpen vrijwilligers: ze krijgen er geen geld voor. Soms is er toestemming van de gemeente nodig, bijvoorbeeld om de straat af te zetten.',
    lv: (lv, c) => {
      const R = [['', 'Iedereen krijgt trek.', '', 'De een bakt, de ander schenkt limonade in.'], ['', 'Niemand weet wanneer het feest is.', '', 'Een groepje brengt uitnodigingen rond.'], ['', 'Er rijden auto’s door de straat.', '', 'Twee mensen zetten hekken neer.'], ['', 'Na afloop ligt er afval.', '', 'De ploeg met prikkers ruimt op.'], ['', 'Het is zo stil op het plein.', '', 'De buurvrouw speelt accordeon.']];
      const st = ['Kies samen een dag.', 'Vraag de gemeente of de straat dicht mag.', 'Het mag! Breng de uitnodigingen rond.', 'Zet de tafels klaar.', 'Vier het feest.', 'Ruim samen op.'];
      const vf = [['Iemand die opruimt is net zo belangrijk als iemand die muziek maakt.', 'Je kunt een taak met z’n tweeën doen.', 'Iedereen in de klas kan wel iets doen.'], ['De slimste van de groep doet het best alles zelf.', 'Kinderen zijn te jong om te helpen.', 'Een afspraak telt pas als hij op papier staat.']];
      if (lv === 1) return [c.relie('Wat is de oplossing? Trek een lijn.', R, 4, { min: 54, max: 74, lw: 280, rw: 330 }), c.vf('Is het waar? Kruis aan.', ...vf, 2), c.dessine('Teken wat jij op het feest doet.', '', { min: 110, max: 210 })];
      if (lv === 2) return [c.relie('Wat is de oplossing? Trek een lijn.', R, 4, { min: 54, max: 74, lw: 280, rw: 330 }), c.etapes('Het buurtfeest. Zet op volgorde.', st, { min: 40, max: 50 })];
      return [c.table(`Verdeel de taken voor ${c.un(['een feest met de klas', 'een picknick met de klas', 'een sportdag met de klas', 'een afscheid van de juf of meester', 'een open middag voor familie'])}.`, [['taak', 260], ['wie', 160], ['Wat gaat er mis zonder?', 230]], [['uitnodigen', '', ''], ['eten en drinken', '', ''], ['spelletjes', '', ''], ['opruimen', '', '']], { min: 43, max: 62, key: 'eigen antwoord' }), c.ecris('Welke taak past bij jou? Waarom?', 2, 'Ik kan goed'), c.ecris('Schrijf de uitnodiging. Zet erin: wat, waar en hoe laat.', 3)];
    } });

  /* ================= mijn week, ons jaar */
  P.push({ id: 'G2-413', title: 'Mijn week: wat doe ik na school?', but: 'Je week in een schema zetten en erover vertellen.',
    ins: ['Lees de week van een kind. Kruis aan. Vul jouw week in.', 'Lees het schema. Beantwoord de vragen en vul jouw week in.', 'Vul jouw week in. Schrijf op wat je wilt veranderen.'],
    how: 'Maak een groot weekschema op het bord en laat elk kind een plaatje plakken bij de drukste dag. Bespreek dat niks doen ook een plan is.',
    know: 'Sommige kinderen gaan naar de bso, anderen naar sport, en veel kinderen spelen gewoon thuis. Vergelijk niet wie de meeste clubs heeft: die kosten geld en tijd. Vrije tijd zonder plan is ook goed voor kinderen.',
    lv: (lv, c) => {
      const DG = ['maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag'], A = c.melange(['bso', 'zwemles', 'buiten spelen', 'naar de bieb', 'bij opa en oma']), nm = c.un(['Fien', 'Bilal', 'Teun', 'Zoë', 'Noah']);
      const tab = { ...c.table(`De week van ${nm}`, [['dag', 200], ['na school', 360]], DG.map((d, i) => [d, A[i]]), { min: 32, max: 42, key: '' }), plain: true };
      const ander = (i) => c.prends(DG.filter((_, j) => j !== i), 2), ix = c.prends([0, 1, 2, 3, 4], 4);
      const q = ix.map((i) => ({ bso: `Op welke dag gaat ${nm} naar de bso?`, zwemles: `Op welke dag heeft ${nm} zwemles?`, 'buiten spelen': `Op welke dag speelt ${nm} buiten?`, 'naar de bieb': `Op welke dag gaat ${nm} naar de bieb?`, 'bij opa en oma': `Op welke dag is ${nm} bij opa en oma?` })[A[i]]).map((t, k) => [t, DG[ix[k]], ander(ix[k])]);
      const j = c.un([1, 2, 3, 1, 2]), q2 = [[`Wat doet ${nm} op de dag na ${DG[j - 1]}?`, A[j], c.prends(A.filter((_, i) => i !== j), 2)], [`Wat doet ${nm} op de dag voor ${DG[j + 1]}?`, A[j], c.prends(A.filter((_, i) => i !== j), 2)]];
      const mijn = (mn, mx) => c.table('Dit is mijn week.', [['dag', 170], ['Dit doe ik na school', 300], ['met wie', 180]], DG.map((d) => [d, '', '']), { min: mn, max: mx, key: 'eigen antwoord' });
      if (lv === 1) return [tab, c.q('Lees het schema. Kruis aan.', q, 2), mijn(36, 46)];
      if (lv === 2) return [tab, c.suite('Lees het schema. Kruis aan.', [q[0], c.prends(q2, 1)[0]]), mijn(32, 44)];
      return [mijn(46, 62), c.ecris(c.un(['Welke dag is het drukst? Welke dag heb je de meeste vrije tijd?', 'Op welke dag speel je het langst buiten? Hoe komt dat?', 'Welke dag vind je het leukst? Waarom?', 'Op welke dag doe je iets samen met een ander? Wat?', 'Welke dag is het rustigst? Wat doe je dan?']), 2), c.ecris('Wat zou je willen veranderen aan jouw week? Waarom?', 3, 'Ik zou')];
    } });

  P.push({ id: 'G2-417', title: 'Ons jaar in groep 4: herinneringsboek', but: 'Terugkijken op het schooljaar en vertellen wat je hebt geleerd.',
    ins: ['Zet het schooljaar op volgorde. Teken je mooiste herinnering.', 'Zet het jaar op volgorde. Schrijf op wat je kunt en wat je leuk vond.', 'Maak een bladzijde voor het herinneringsboek van de klas.'],
    how: 'Leg foto’s, werkstukken en een lijst van uitstapjes neer. Laat kinderen eerst in tweetallen vertellen: “Weet je nog …?” Bundel alle bladen tot een boek.',
    know: 'Sinterklaas, de Koningsspelen, de schoolreis en de sportdag staan op veel scholen in de jaarkalender; de volgorde van reis en sportdag verschilt per school. Is een kind later in het jaar gekomen? Dan begint zijn verhaal daar.',
    lv: (lv, c) => {
      const J = c.un([['Het schooljaar begint.', 'De blaadjes vallen van de bomen.', 'Sinterklaas komt op school.', 'Het nieuwe jaar begint.', 'De zomervakantie begint.'], ['Het schooljaar begint.', 'Het is herfstvakantie.', 'We vieren Kerst op school.', 'We doen mee aan de Koningsspelen.', 'De zomervakantie begint.'], ['Het schooljaar begint.', 'De kinderen lopen met lampionnen.', 'Het is kerstvakantie.', 'De tulpen bloeien.', 'De zomervakantie begint.'], ['Het schooljaar begint.', 'Sinterklaas komt op school.', 'Het is kerstvakantie.', 'We doen mee aan de Koningsspelen.', 'De zomervakantie begint.'], ['Het schooljaar begint.', 'Het is herfstvakantie.', 'Het nieuwe jaar begint.', 'De tulpen bloeien.', 'De zomervakantie begint.']]);
      if (lv === 1) return [c.etapes('Ons schooljaar. Zet op volgorde.', J, { min: 42, max: 54 }), c.dessine('Teken je mooiste herinnering aan groep 4.', '', { min: 200, max: 330 }), c.ecris('Schrijf erbij wat je hebt getekend.', 1)];
      if (lv === 2) return [c.etapes('Ons schooljaar. Zet op volgorde.', J, { min: 40, max: 50 }), c.table('Vul in.', [['', 260], ['groep 4', 390]], [['Dit kan ik nu goed:', ''], ['Dit vond ik moeilijk:', ''], ['Hier moest ik om lachen:', '']], { min: 48, max: 62, key: 'eigen antwoord' }), c.dessine('Teken jezelf met iemand uit de klas.', '', { min: 120, max: 220 })];
      return [c.dessine(`Teken een moment ${c.un(['dat je nooit vergeet', 'waar je trots op bent', 'waar jullie hard om lachten', 'waarop je iets nieuws leerde', 'met een vriend of vriendin'])}.`, '', { min: 130, max: 260 }), c.ecris('Wat gebeurde er? Wie was erbij? Hoe voelde je je?', 4, 'Weet je nog'), c.ecris('Welke tip geef je aan de nieuwe groep 4?', 2, 'Beste groep 4,')];
    } });
  return P;
};
