/**
 * _nl-world-1-soc-b.js: groep 3: mijn lijf is van mij, veilig thuis en op het scherm, feesten in het jaar, tijd: mijn leven, de
 * dag, vroeger en nu. New types: G1-932 (Sint-Maarten, Sinterklaas, Kerst), G1-933 (feasts side by side), G1-934 (Koningsdag).
 */
'use strict';
const D = require('./_nl-world-1-art.js');
module.exports = (K) => {
  const P = [], JN = ['ja', 'nee'];
  const KT = 'Zorgen over een kind? Praat met de intern begeleider en gebruik de meldcode. Veilig Thuis (gratis, dag en nacht): 0800-2000. Kindertelefoon, vanaf acht jaar: 0800-0432.';

  /* ================= 4. mijn lijf en veilig thuis */
  P.push({ id: 'G1-953', per: 2, title: 'Mijn lijf is van mij', but: 'De delen van je lijf noemen en weten welke delen privé zijn.',
    ins: ['Schrijf de letter bij elk deel van het lijf. Is dat fijn of niet? Kruis aan.', 'Schrijf de letter. Welke delen zijn privé? Kruis aan. Wat is goed?', 'Welke delen zijn privé? Kruis aan. Is het waar? Kruis aan. Schrijf.'],
    how: 'Gebruik gewone woorden, zonder lachen of geheimzinnig doen. Vertel de ouders van tevoren waar de les over gaat. Lees alles voor en vraag niemand naar iets van zichzelf.',
    know: 'Privé zijn de delen onder je badpak of zwembroek: de piemel, de vulva, de billen en de borst. Niemand hoeft die te zien of aan te raken, behalve als je hulp nodig hebt bij het wassen of bij de dokter, en dan met iemand die je vertrouwt erbij.',
    safe: 'Vertelt een kind iets zorgelijks? Luister rustig, beloof geen geheim en vraag niet door. ' + KT,
    lv: (lv, c) => {
      const DE = lv === 1 ? ['het hoofd', 'de buik', 'de knie', 'de voet'] : ['het hoofd', 'de schouder', 'de borst', 'de buik', 'de knie', 'de voet'], L = c.melange(DE), at = Object.fromEntries(L.map((x, i) => [x, 'ABCDEF'[i]]));
      const tek = { ...c.grand('Kijk naar de kinderen.', 'lijf', [440, 250], () => D.lijf(at), { min: lv === 1 ? 230 : 182, max: 270 }), plain: true };
      const PR = ['de piemel', 'de vulva', 'de billen', 'de borst'], GW = ['de hand', 'de neus', 'de knie', 'de voet', 'het haar', 'het oor'];
      const F = [['k:kram', 'een knuffel die je zelf wilt'], ['k:high', 'een high five met je vriend'], ['k:knyt', 'een boks'], ['k:trostar', 'een hand op je schouder als je huilt']], N = [['k:kittlanej', 'kietelen als jij stop zegt'], ['k:knuffar', 'duwen'], ['k:haret', 'aan je haar trekken']];
      const q = [['Je tante wil een kus. Jij wilt dat niet. Wat zeg je?', 'Nee, liever niet. Ik zwaai wel.', ['Ik moet het doen.', 'Ik zeg niets en word boos.']], ['Iemand kietelt je en je vindt het niet leuk.', 'Stop, ik wil dit niet.', ['Ik mag geen stop zeggen.', 'Ik lach maar.']], ['Je bent bij de dokter voor je buik. Wie blijft erbij?', 'iemand die ik vertrouw', ['niemand', 'een kind dat ik niet ken']]];
      const vf = [['Mijn lijf is van mij.', 'Ik mag nee zeggen tegen een kus.', 'Een ander mag ook nee zeggen tegen mij.', 'Over mijn privédelen mag ik vragen stellen.'], ['Een volwassene mag altijd aan mij zitten.', 'Ik mag nooit nee zeggen.', 'Als iemand stop zegt, ga ik door.', 'Een naar geheim kan ik beter bewaren.']];
      if (lv === 1) return [tek, c.lettres('Welke letter hoort erbij? Schrijf op.', DE.map((t) => [t, at[t]])), c.vf('Is dat fijn? Kruis aan.', [['k:kram', 'een knuffel die ik zelf wil'], ['k:high', 'een high five'], ['k:knyt', 'een boks']], [['k:knuffar', 'duwen'], ['k:slar', 'slaan'], ['k:kittlanej', 'kietelen terwijl ik stop zeg']], 3, { labels: ['fijn', 'niet fijn'], min: 60, max: 74 })];
      if (lv === 2) return [tek, c.lettres('Welke letter hoort erbij? Schrijf op.', DE.map((t) => [t, at[t]]), { cols: 3, min: 42 }), c.coche('Welke delen zijn privé? Kruis ze aan.', PR, GW, 4, 2, { cols: 3, min: 40, max: 52 }), c.q('Wat is goed? Kruis aan.', q, 1, { stack: true })];
      return [c.coche('Welke delen zijn privé? Kruis ze aan.', PR, GW, 4, 4, { cols: 4, min: 42, max: 56 }), c.vf('Is het waar? Kruis aan.', vf[0], vf[1], 3, { min: 44, max: 58 }), c.q('Wat is goed? Kruis aan.', q, 1, { stack: true }), c.ecris('Bij wie kun jij terecht als iets niet goed voelt?', 2, 'Ik ga naar')];
    } });

  P.push({ id: 'G1-651', replaces: true, per: 2, title: 'Nee zeggen, weglopen, vertellen', but: 'Drie dingen doen als iets niet goed voelt: nee, weg, vertellen.',
    ins: ['Wat doe je als iets niet goed voelt? Schrijf 1, 2, 3. Teken wie jou helpt.', 'Schrijf 1, 2, 3. Goed of slecht geheim? Kruis aan. Wat doe je?', 'Goed of slecht geheim? Kruis aan. Wat doe je? Schrijf drie helpers op.'],
    how: 'Oefen staand: zeg hard en duidelijk nee, met je hand vooruit, en loop dan naar de juf. Oefen ook wat je zegt: “er is iets gebeurd en ik vind het niet goed”.',
    know: 'Een leuk geheim geeft een fijn gevoel en houdt vanzelf op, zoals een verrassing. Een slecht geheim geeft een naar gevoel in je buik. Dat mag je altijd vertellen.',
    safe: 'Het is nooit de schuld van het kind, ook niet als het geen nee durfde te zeggen. ' + KT,
    lv: (lv, c) => {
      const ST = [['k:sagerstopp', 'Ik zeg nee.', 'nee'], ['1:jepars', 'Ik loop weg.', 'weglopen'], ['k:berattar', 'Ik vertel het.', 'vertellen']];
      const G = ['Papa krijgt morgen een taart. Hij weet het nog niet.', 'We maken een tekening voor juf. Ze ziet hem vrijdag.', 'Ik weet wat er in het cadeautje voor oma zit.'], S = ['Een grote jongen slaat mij. Ik mag het niet zeggen.', 'Iemand raakt mij aan en zegt: “Niets zeggen, hoor.”', 'Iemand maakt een foto van mij zonder kleren. Dat is geheim.'];
      const q = [['Iemand op straat wil dat je meeloopt. Je kent hem niet.', 'Ik zeg nee en ga terug naar mijn groep.', ['Ik loop even mee om te kijken wat hij wil.', 'Ik geef hem mijn adres.']], ['De oppas zegt: “Dit is ons geheim.” Je buik doet raar.', 'Ik vertel het aan iemand die ik vertrouw.', ['Ik zeg er niets over.', 'Ik denk dat het mijn eigen schuld is.']], ['De eerste volwassene luistert niet goed. Wat doe je?', 'Ik vertel het aan iemand anders.', ['Ik vertel het nooit meer aan iemand.', 'Ik zeg dat ik loog.']], ['Een groot kind wil in het wc-hokje kijken.', 'Ik roep nee en haal de juf.', ['Ik doe de deur open.', 'Ik zeg er niets over.']]];
      if (lv === 1) return [c.ordre('Iets voelt niet goed. Wat doe je? Schrijf 1, 2, 3.', ST, { cols: 3, min: 230, max: 280, figMax: 140 }), c.dessine('Teken een volwassene die jou helpt.', ['op school', 'thuis of ergens anders'], { min: 210, max: 330 })];
      if (lv === 2) return [c.ordre('Iets voelt niet goed. Wat doe je? Schrijf 1, 2, 3.', ST, { cols: 3, min: 190, max: 220, figMax: 120 }), c.vf('Is dat een goed geheim of moet je het vertellen? Kruis aan.', G, S, 3, { labels: ['goed', 'vertellen'], min: 50, max: 62 }), c.q('Wat doe je? Kruis aan.', q, 1, { stack: true })];
      return [c.vf('Is dat een goed geheim of moet je het vertellen? Kruis aan.', G, S, 3, { labels: ['goed', 'vertellen'], min: 50, max: 76 }), c.q('Wat doe je? Kruis aan.', q, 1, { stack: true }), c.ecris('Schrijf drie mensen op aan wie jij alles kunt vertellen.', 3, '1.')];
    } });

  P.push({ id: 'G1-841', per: 2, title: 'Medicijnen: alleen van een volwassene', but: 'Weten van wie je een medicijn krijgt en wat gevaarlijk is in huis.',
    ins: ['Mag je er zelf aankomen? Kruis aan. Wie geeft een medicijn? Kruis aan.', 'Wat betekent het teken? Trek een lijn. Mag je het zelf pakken? Kruis aan.', 'Wat betekent het teken? Trek een lijn. Wat doe je? Kruis aan en schrijf.'],
    how: 'Laat lege verpakkingen zien en zoek samen de tekens. Neem geen echte medicijnen of schoonmaakmiddelen mee naar de klas.',
    know: 'Een pil kan op snoep lijken. Een medicijn maakt je beter als je de goede hoeveelheid krijgt, en ziek als je te veel krijgt. De rode ruiten met een zwart teken staan in heel Europa op gevaarlijke middelen.',
    safe: 'Heeft een kind iets ingenomen? Bel meteen de huisarts of de huisartsenpost, en 112 als het kind suf is of slecht ademt. Houd de verpakking bij de hand. Laat het kind niet overgeven.',
    lv: (lv, c) => {
      const JA = [['fruits/apple', 'een appel'], ['o:glasvatten', 'een glas water'], ['classroom/crayon', 'een krijtje'], ['toys/teddy_bear', 'een knuffel']], NE = [['6:sirop', 'hoestdrank'], ['6:medicament', 'pillen'], ['6:lessive', 'wasmiddel'], ['6:capsules', 'wascapsules']];
      const T = [['!g-doodshoofd', '', '', 'giftig: niet eten of drinken', 'giftig'], ['!g-vlam', '', '', 'brandt snel: weg van vuur', 'brandt snel'], ['!g-bijtend', '', '', 'bijt in je huid en je ogen', 'bijtend']];
      const q = [['Je vindt een pil op de grond. Wat doe je?', 'Ik laat hem liggen en haal een volwassene.', ['Ik proef of het snoep is.', 'Ik geef hem aan de hond.']], ['Je hebt hoofdpijn. Wat doe je?', 'Ik vertel het aan een volwassene.', ['Ik pak zelf een pil uit het doosje.', 'Ik drink de hoestdrank op.']], ['Je vriend is ziek en geeft jou zijn pil. Wat zeg je?', 'Nee, die is alleen voor jou.', ['Lekker, dank je wel voor je pil.', 'Geef me er nog een.']], ['Je zusje drinkt uit een fles schoonmaakmiddel. Wat doe je?', 'Ik haal meteen een volwassene.', ['Ik wacht af of ze er ziek van wordt.', 'Ik vertel het morgen.']]];
      const wie = { ...c.S.ask('Wie mag jou een medicijn geven? Kruis aan.', c.S.Q([{ q: 'Je bent ziek en ligt in bed.', a: 'papa, mama of de verzorger', w: ['je broertje', 'een kind uit de klas'] }, { q: 'Je hebt oorpijn.', a: 'de dokter', w: ['de buurjongen', 'je vriendin'] }], 1, c.ctx, c.key())) };
      if (lv === 1) return [c.vf('Mag je het zelf pakken? Kruis aan.', JA, NE, 4, { labels: JN, min: 62, max: 80 }), wie, c.dessine('Teken wie jou helpt als je ziek bent.', '', { min: 120, max: 220 })];
      if (lv === 2) return [c.relie('Wat betekent het teken? Trek een lijn.', T, 3, { min: 72, max: 92, lw: 180, rw: 360 }), c.vf('Mag je het zelf pakken? Kruis aan.', JA, NE, 4, { labels: JN, min: 58, max: 68 })];
      return [c.relie('Wat betekent het teken? Trek een lijn.', T, 3, { min: 64, max: 78, lw: 180, rw: 360 }), c.q('Wat doe je? Kruis aan.', q, 2, { stack: true }), c.ecris('Waar horen medicijnen thuis te liggen?', 1, 'Medicijnen liggen')];
    } });

  P.push({ id: 'G1-950', per: 2, title: 'Mijn noodkaart: het nummer van thuis en 112', but: 'Een noodkaart invullen en weten wanneer je 112 belt.',
    ins: ['Bel je 112? Kruis aan. Schrijf je naam en het nummer van thuis op.', 'Bel je 112? Kruis aan. Wat zeg je aan de telefoon? Vul je kaart in.', 'Wat zeg je aan de telefoon? Schrijf 1 tot en met 4. Vul je kaart in.'],
    how: 'Vraag het telefoonnummer van tevoren aan de ouders. Oefen het gesprek met een speelgoedtelefoon, nooit met een echte. Laat het kind de ingevulde kaart mee naar huis nemen.',
    know: '112 is voor als elke seconde telt: brand, een ongeluk, iemand die niet wakker wordt. De telefonist vraagt: politie, brandweer of ambulance? En: waar bent u? Hang niet zelf op.',
    safe: 'Is er een volwassene die kan bellen? Dan belt die. Ben je alleen, of kan de volwassene het niet, dan bel jij. Iemand in het ijs? Ga zelf nooit het ijs op. Bel nooit 112 voor de grap. Een ingevulde kaart met naam en nummer hang je niet zichtbaar in de klas.',
    lv: (lv, c) => {
      const G = [['6:feuappart', 'Er is brand in huis.'], ['k:medvetslos', 'Iemand wordt niet wakker.'], ['k:isvak', 'Iemand is door het ijs gezakt.'], ['!ongeluk', 'Er is een groot ongeluk op straat.']], S = [['k:tappat', 'Mijn beer is gevallen.'], ['k:hungrig', 'Ik heb honger.'], ['k:bruten', 'Mijn speelgoed is stuk.']];
      const GE = [['', 'Ik toets 112.', '112 toetsen'], ['', 'Ik zeg wie ik nodig heb: politie, brandweer of ambulance.', 'wie nodig'], ['', 'Ik zeg waar ik ben en wat er is gebeurd.', 'waar en wat'], ['', 'Ik luister en hang niet zelf op.', 'luisteren']];
      const q = [['Er komt rook uit het huis van de buren. Wie heb je nodig?', 'de brandweer', ['de huisarts', 'de postbode']], ['Iemand is van de trap gevallen en wordt niet wakker. Wie heb je nodig?', 'de ambulance', ['de politie', 'de brandweer']], ['De telefonist vraagt: “Waar ben je?” Wat zeg je?', 'de straat en de plaats', ['hoe laat het is', 'hoe oud je bent']]];
      const kaart = (n) => D.noodkaart(K, 'Mijn noodkaart', n);
      if (lv === 1) return [c.vf('Bel je 112? Kruis aan.', G, S, 4, { labels: JN, min: 70, max: 88, figMax: 82 }), kaart(1)];
      if (lv === 2) return [c.vf('Bel je 112? Kruis aan.', G, S, 2, { labels: JN, min: 62, max: 88 }), c.q('Lees en kruis aan.', q, 1), kaart(2)];
      return [c.etapes('Je belt 112. Schrijf 1, 2, 3, 4.', GE, { min: 48, max: 66 }), kaart(3)];
    } });

  P.push({ id: 'G1-958', per: 3, title: 'Boek, luisterverhaal, tablet: wat kies ik?', but: 'Kiezen tussen een boek, een luisterverhaal en een tablet en zeggen waarom.',
    ins: ['Luister. Wat doe je? Trek een lijn. Wat kies jij? Kruis aan en teken.', 'Wat past erbij? Kruis aan. Is dat slim gebruik van een tablet? Kruis aan.', 'Wat past erbij? Kruis aan. Is het slim? Kruis aan. Schrijf over jouw keuze.'],
    how: 'Neem van hetzelfde verhaal een boek en een luisterversie. Lees een stuk voor, laat een stuk horen en praat over het verschil: waar zie je de plaatjes?',
    know: 'Een boek lees je in je eigen tempo. Bij een luisterverhaal maak je zelf plaatjes in je hoofd. Op een tablet beweegt er veel; spreek vooraf af hoelang.',
    lv: (lv, c) => {
      const K3 = [['classroom/book', 'boek'], ['w:ljudbok', 'luisterverhaal'], ['su/tablet-klick', 'tablet']];
      const q = [['Je zit in de auto en wordt misselijk van lezen. Wat past?', 'een luisterverhaal', ['een boek met kleine letters']], ['Je wilt zien hoe een das een hol graaft. Wat past?', 'een filmpje op de tablet', ['een verhaal zonder plaatjes']], ['Je wilt zelf woorden lezen en bladzijden omslaan.', 'een boek', ['een luisterverhaal']], ['Het licht is uit en je ligt in bed. Je wilt nog een verhaal.', 'een luisterverhaal', ['een boek met veel plaatjes']], ['Je wilt opa in een ander land zien en spreken.', 'videobellen op de tablet', ['een boek over verre landen']]];
      const vf = [['Ik spreek af hoelang ik kijk.', 'Ik vraag eerst of het mag.', 'Ik stop als het tijd is.', 'Ik leg de tablet weg als ik ga slapen.'], ['Ik kijk de hele dag.', 'Ik druk op alles wat knippert.', 'Ik kijk stiekem onder mijn deken.', 'Ik vul mijn naam en adres in.']];
      const z = [['classroom/book', 'een boek', '', 'Ik kijk naar de letters en de plaatjes.'], ['w:ljudbok', 'een luisterverhaal', '', 'Ik hoor een stem. De plaatjes bedenk ik zelf.'], ['su/tablet-klick', 'een tablet', '', 'Ik kijk, luister en tik op het scherm.']];
      if (lv === 1) return [c.relie('Luister. Wat doe je? Trek een lijn.', z, 3, { min: 72, max: 94, lw: 250, rw: 340 }), c.choix('Waarmee wil jij vandaag een verhaal? Kruis aan.', K3, { cols: 3, max: 140 }), c.dessine('Teken jouw lievelingsverhaal.', '', { min: 120, max: 210 })];
      if (lv === 2) return [c.q('Wat past het best? Kruis aan.', q, 3), c.vf('Slim met de tablet? Kruis aan.', vf[0], vf[1], 4, { labels: ['slim', 'niet slim'], min: 44, max: 54 })];
      return [c.q('Wat past het best? Kruis aan.', q, 3), c.vf('Slim met de tablet? Kruis aan.', vf[0], vf[1], 2, { labels: ['slim', 'niet slim'], min: 42 }), c.ecris('Wat kies jij het liefst: boek, luisterverhaal of tablet? Waarom?', 3, 'Ik kies')];
    } });

  P.push({ id: 'G1-896', per: 3, title: 'Iets naars op het scherm: wat doe je?', but: 'Weten wat je doet als je op een scherm iets engs of naars ziet.',
    ins: ['Wat doe je? Schrijf 1, 2, 3. Is dat slim? Kruis aan.', 'Schrijf 1, 2, 3. Wat doe je? Kruis aan. Teken wie je erbij haalt.', 'Wat doe je? Kruis aan. Is het waar? Kruis aan. Schrijf een tip.'],
    how: 'Zeg steeds: je krijgt geen straf als je iets naars ziet en het vertelt. Oefen met een tablet zonder internet: omdraaien, wegleggen, een volwassene halen.',
    know: 'Een kind ziet zoiets meestal per ongeluk, door een filmpje dat vanzelf begint. Niet alles op een scherm is echt gebeurd: plaatjes en filmpjes kunnen nagemaakt zijn.',
    safe: 'Vraag wat het kind zag en hoe het zich voelt, zonder te laten schrikken. Vertel het aan de ouders.',
    lv: (lv, c) => {
      const ST = [['k:sk1', 'Ik schrik van iets op het scherm.', 'schrikken'], ['k:sk2', 'Ik leg de tablet weg.', 'wegleggen'], ['k:sk3', 'Ik ga naar een volwassene.', 'naar een volwassene']];
      const G = ['Ik leg de tablet weg.', 'Ik roep een volwassene.', 'Ik vertel wat ik zag.', 'Ik vraag of het echt is.'], S = ['Ik blijf kijken, ook al ben ik bang.', 'Ik laat het aan mijn kleine zusje zien.', 'Ik zeg er niets over.', 'Ik klik steeds verder.'];
      const q = [['Er komt een eng filmpje. Je hart bonst. Wat doe je?', 'Ik draai de tablet om en haal iemand.', ['Ik kijk tot het eind en zeg niets.', 'Ik zet het geluid harder.']], ['In een spel vraagt iemand: “Waar woon je?”', 'Ik zeg niets en roep een volwassene.', ['Ik typ de naam van mijn straat in.', 'Ik stuur een foto.']], ['Iemand typt iets gemeens over jou. Wat doe je?', 'Ik laat het aan een volwassene zien.', ['Ik typ iets gemeens terug.', 'Ik zeg dat er niets is.']], ['Er staat: “Klik hier! Je wint een fiets!”', 'Ik klik niet en vraag het thuis.', ['Ik klik meteen, voor het te laat is.', 'Ik vul mijn naam in.']]];
      const vf = [['Het is niet mijn schuld als ik iets naars zie.', 'Een plaatje kan nagemaakt zijn.', 'Ik mag altijd om hulp vragen.', 'Mijn adres vertel ik niet aan een onbekende.'], ['Alles op het scherm is echt gebeurd.', 'Wie iets engs ziet, krijgt straf.', 'Een volwassene hoeft het niet te weten.', 'In een spel mag een ander mijn adres weten.']];
      if (lv === 1) return [c.ordre('Wat doe je? Schrijf 1, 2, 3.', ST, { cols: 3, min: 230, max: 275, figMax: 140 }), c.vf('Is dat slim? Kruis aan.', G.slice(0, 3), S.slice(0, 3), 4, { labels: JN, min: 46, max: 62 })];
      if (lv === 2) return [c.ordre('Wat doe je? Schrijf 1, 2, 3.', ST, { cols: 3, min: 190, max: 220, figMax: 120 }), c.q('Wat doe je? Kruis aan.', q, 1, { stack: true }), c.dessine('Teken wie jij erbij haalt.', '', { min: 120, max: 200 })];
      return [c.q('Wat doe je? Kruis aan.', q, 2, { stack: true }), c.vf('Is het waar? Kruis aan.', vf[0], vf[1], 3, { min: 42, max: 52 }), c.ecris('Geef een kind uit groep 2 een tip.', 2, 'Als je iets engs ziet,')];
    } });

  /* ================= 5. feesten in het jaar */
  P.push({ id: 'G1-766', per: 2, title: 'Feesten in de jaarkring', but: 'Feesten in de kring van het jaar bij de goede maand zoeken.',
    ins: ['Kijk naar de kring. In welke maand is het feest? Kruis aan. Teken een feest.', 'Lees de kring. In welke maand is het feest? Kruis aan. Lees en kruis aan.', 'Lees de kring en kruis aan. Schrijf over een feest dat jullie thuis vieren.'],
    how: 'Hang de kring groot op en zet er elke maand een pijl bij. Vul de feesten en verjaardagen van de klas aan: elke familie viert andere dingen, en sommige families vieren weinig feesten.',
    know: 'Pasen, het Suikerfeest, Divali en Chanoeka hangen af van de stand van de maan. Daarom vallen ze elk jaar op een andere dag en staan ze samen in het vak naast de kring. Zoek op een kalender op wanneer ze dit jaar zijn.',
    lv: (lv, c) => {
      const F = { Dierendag: 'oktober', 'Sint-Maarten': 'november', Sinterklaas: 'december', Kerst: 'december', Koningsdag: 'april' }, M12 = ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'];
      const ring = { ...c.grand('De kring van het jaar.', 'jaarkring', [640, 280], () => D.jaarkring(), { min: lv === 1 ? 276 : 248, max: 290 }), plain: true };
      const w = (m, i) => [M12[(M12.indexOf(m) + 2 + i) % 12], M12[(M12.indexOf(m) + 6 + i) % 12]];
      const Q = Object.entries(F).map(([f, m], i) => ({ q: `In welke maand is ${f}?`, a: m, w: w(m, i), f: c.fig({ Dierendag: 'animals/dog', 'Sint-Maarten': 'su/martinslaterne', Sinterklaas: '!mijter', Kerst: 'o:jul', Koningsdag: 'su/oranje-kroon' }[f]) }));
      const Q2 = [{ q: 'Welk feest komt meteen na Dierendag?', a: 'Sint-Maarten', w: ['Koningsdag', 'Kerst'] }, { q: 'Welk feest komt meteen na Sinterklaas?', a: 'Kerst', w: ['Sint-Maarten', 'Dierendag'] }, { q: 'Welke twee feesten staan in dezelfde maand?', a: 'Sinterklaas en Kerst', w: ['Kerst en Koningsdag', 'Dierendag en Kerst'] }, ...c.un([[['Suikerfeest', 'Kerst', 'Dierendag'], ['Pasen', 'Sinterklaas', 'Sint-Maarten']], [['Divali', 'Dierendag', 'Kerst'], ['Chanoeka', 'Sinterklaas', 'Sint-Maarten']], [['Pasen', 'Kerst', 'Sint-Maarten'], ['Divali', 'Dierendag', 'Sinterklaas']], [['Chanoeka', 'Dierendag', 'Sinterklaas'], ['Suikerfeest', 'Kerst', 'Sint-Maarten']], [['Divali', 'Kerst', 'Sinterklaas'], ['Pasen', 'Dierendag', 'Sint-Maarten']]]).map(([a, ...w]) => ({ q: 'Welk feest valt elk jaar op een andere dag?', a, w }))];
      if (lv === 1) return [ring, c.S.ask('Zoek het feest in de kring. Kruis de maand aan.', c.S.Q(Q, 2, c.ctx, c.key())), c.dessine('Teken een feest dat jij leuk vindt.', '', { min: 120, max: 200 })];
      if (lv === 2) return [ring, c.S.ask('Kruis de maand aan.', c.S.Q(Q, 2, c.ctx, c.key())), c.S.ask('Lees de kring. Kruis aan.', c.S.Q(Q2, 1, c.ctx, c.key()))];
      return [ring, c.S.ask('Lees de kring. Kruis aan.', c.S.Q(Q2, 1, c.ctx, c.key())), c.ecris('Welk feest vieren jullie thuis? In welke maand? Wat doen jullie?', 3, 'Wij vieren')];
    } });

  const VLB = [['su/lampion', 'een lampion', 'lampion'], ['su/lampion-kind', 'langs de deuren zingen', 'langs de deuren'], ['fruits/clementine', 'een mandarijn aan de deur', 'mandarijn']], VLS = [['!chocoletter', 'een chocoladeletter', 'letter'], ['!schoen', 'een wortel in je schoen', 'schoen'], ['su/kruidnoten', 'kruidnoten', 'kruidnoten'], ['!gedicht', 'een gedicht bij een pakje', 'gedicht']], VLK = [['o:jul', 'een versierde boom', 'boom'], ['su/jul-stall', 'een stal met een kindje', 'stal'], ['christmas/ornament', 'een glimmende bal', 'bal']];
  P.push({ id: 'G1-932', slug: 'sint-maarten-sinterklaas-christmas-dutch', type: 'sorting-categories', point: '1:sint-maarten-sinterklaas-kerst', strand: 'Social Studies', skillEn: 'Tell what belongs to Sint-Maarten, Sinterklaas and Christmas in the Netherlands.',
    en: ['Sint-Maarten, Sinterklaas and Christmas', 'Which feast does it belong to? Tick.', 'Which feast does it belong to? Tick. Write 1, 2, 3: which feast comes first?', 'Read the words. Which feast? Tick. Which sentences are right?'],
    per: 2, title: 'Sint-Maarten, Sinterklaas en Kerst', but: 'Vertellen wat bij Sint-Maarten, Sinterklaas en Kerst hoort.',
    ins: ['Bij welk feest hoort het? Kruis aan. Kleur de lampion.', 'Bij welk feest hoort het? Kruis aan. Welk feest komt eerst? Schrijf 1, 2, 3.', 'Bij welk feest hoort de zin? Kruis aan. Klopt de zin? Kruis aan.'],
    how: 'Vraag de kinderen welke van deze feesten ze kennen. Niet iedereen viert ze; dan kun je er toch over vertellen. Zet de drie feesten samen op de kalender.',
    know: 'Sint-Maarten is op 11 november. Kinderen lopen dan met een lampion langs de deuren, maar niet overal in Nederland: vooral in het noorden, in Noord-Holland en in Limburg. Pakjesavond is op 5 december, Kerst op 25 en 26 december.',
    safe: 'Zeg niet wie de cadeautjes in de schoen doet: dat is thuis voor elk kind anders.',
    lv: (lv, c) => {
      const O = [['su/martinslaterne', 'Sint-Maarten, 11 november', 'Sint-Maarten'], ['!mijter', 'Sinterklaas, 5 december', 'Sinterklaas'], ['o:jul', 'Kerst, 25 december', 'Kerst']];
      const col = ['Sint-Maarten', 'Sinterklaas', 'Kerst'], T1 = [VLB, VLS, VLK].map((L) => L.map(([f, t]) => [f, t]));
      const TX = [['Ik loop met een lampion.', 'Ik zing aan de deur.', 'Ik krijg een mandarijn aan de deur.'], ['Ik zet mijn schoen.', 'Ik lees een gedicht bij een pakje.', 'Ik krijg een chocoladeletter.', 'We eten kruidnoten.'], ['We versieren een boom.', 'In de stal ligt een kindje.', 'Het is 25 december.']];
      const vf = [['Sint-Maarten is in november.', 'Pakjesavond is op 5 december.', 'Kerst komt na Sinterklaas.', 'Niet elk kind viert dezelfde feesten.'], ['Kerst is in de zomer.', 'Sinterklaas komt na Kerst.', 'Sint-Maarten is op 5 december.', 'Bij Sint-Maarten zet je je schoen.']];
      if (lv === 1) return [c.tri('Bij welk feest hoort het? Kruis aan.', [col[0], col[1]], [T1[0], T1[1]], 5, { colW: 124, min: 60, max: 76, sizes: c.no % 2 ? [2, 3] : [3, 2] }), { ...c.grand('Kleur de lampion.', 'lampion', [640, 200], () => D.lampion(c.no), { min: 170, max: 230 }) }];
      if (lv === 2) return [c.tri('Bij welk feest hoort het? Kruis aan.', col, T1, 6, { colW: 118, min: 58, max: 66, sizes: [2, 2, 2] }), c.ordre('Welk feest komt eerst in het jaar? Schrijf 1, 2, 3.', O, { cols: 3, min: 162, max: 190, figMax: 84 })];
      return [c.tri('Bij welk feest hoort de zin? Kruis aan.', col, TX, 6, { colW: 118, min: 42, max: 52, sizes: [2, 2, 2] }), c.vf('Klopt de zin? Kruis aan.', vf[0], vf[1], 3, { labels: ['klopt', 'klopt niet'], min: 42, max: 50 }), c.ecris('Welk feest ken jij goed? Wat doe je dan?', 1, '')];
    } });

  P.push({ id: 'G1-776', per: 2, title: 'Het kerstverhaal in de goede volgorde', but: 'Het kerstverhaal navertellen in de goede volgorde.',
    ins: ['Luister naar het verhaal. Schrijf 1, 2, 3, 4 bij de plaatjes.', 'Wat gebeurt er eerst? Schrijf 1 tot en met 5. Lees en kruis aan.', 'Lees de zinnen. Schrijf 1 tot en met 5. Lees en kruis aan. Vertel zelf.'],
    how: 'Vertel het verhaal eerst zelf, rustig en met de plaatjes erbij. Zeg erbij: dit verhaal vertellen christenen al heel lang aan elkaar; het staat in de Bijbel. Op een openbare school vertel je het als verhaal, niet als geloof van iedereen.',
    know: 'Kerst is voor christenen het feest van de geboorte van Jezus. Anderen vieren Kerst als feest van samen zijn en licht, of vieren het niet.',
    lv: (lv, c) => {
      const S = [['su/jul-angel', 'Een engel vertelt Maria dat ze een kindje krijgt.', 'de engel'], ['su/jul-resan', 'Maria en Jozef gaan op reis naar Betlehem.', 'de reis'], ['su/jul-stall', 'In een stal wordt Jezus geboren.', 'de stal'], ['su/jul-herdar', 'Een engel vertelt het aan de herders.', 'de herders'], ['su/jul-visemannen', 'Daarna komen wijzen uit het oosten met geschenken.', 'de wijzen']];
      const q = [['Waar gaan Maria en Jozef naartoe?', 'naar Betlehem', ['naar Amsterdam', 'naar zee']], ['Waar ligt het kindje?', 'in een stal', ['in een kasteel', 'in een boot']], ['Hoe heet het kindje?', 'Jezus', ['Jozef', 'Noach']], ['Wie passen op de schapen?', 'de herders', ['de wijzen', 'de engelen']], ['Wat brengen de wijzen mee?', 'geschenken', ['schapen', 'sneeuw']]];
      const lees = ['Lees het verhaal voor: Een engel vertelt Maria dat ze een kindje krijgt. Maria en Jozef gaan op reis naar Betlehem. Er is nergens plaats. In een stal wordt Jezus geboren. Een engel vertelt het aan de herders in het veld. Zij komen kijken. Daarna komen er wijzen uit het oosten, met geschenken.'];
      if (lv === 1) return { read: lees.map((x) => x.replace('Lees het verhaal voor: ', '')), parts: [c.ordre('Luister. Schrijf 1, 2, 3, 4.', S.slice(0, 4).map(([f, , s]) => [f, '', s]), { cols: 4, min: 180, max: 230, figMax: 140 }), c.dessine('Teken het stukje van het verhaal dat jij het mooist vindt.', '', { min: 200, max: 330 })] };
      if (lv === 2) return [c.etapes('Wat gebeurt er eerst? Schrijf 1 tot en met 5.', S, { min: 64, max: 80, figMax: 72 }), c.q('Lees en kruis aan.', q, 2)];
      return [c.etapes('Lees. Wat gebeurt er eerst? Schrijf 1 tot en met 5.', S.map(([, t, s]) => ['', t, s]), { min: 42, max: 54 }), c.q('Lees en kruis aan.', q, 2), c.ecris('Vertel in je eigen woorden wat er in de stal gebeurt.', 2, 'In de stal')];
    } });

  P.push({ id: 'G2-910', per: 2, title: 'Oud en nieuw bij twee families', but: 'Vergelijken hoe twee families oudejaarsavond vieren.',
    ins: ['Luister. Wat doen ze met oud en nieuw? Kruis aan. Teken jouw oud en nieuw.', 'Lees over Sem en Meryem. Wie doet wat? Kruis aan. Is het veilig?', 'Lees over Sem en Meryem. Kruis aan. Wat is hetzelfde? Schrijf over thuis.'],
    how: 'Lees de tekst voor en laat bij elke zin wijzen: Sem of Meryem? Vraag dan: wat doen ze allebei? Kinderen die thuis geen oud en nieuw vieren, vertellen wat ze die avond deden, of kiezen Sem of Meryem.',
    know: 'Op 31 december is het oudejaarsavond, op 1 januari begint het nieuwe jaar. De namen en families zijn verzonnen; ook binnen families gaat het elk jaar anders.',
    safe: 'Vuurwerk: kijk van ver, met een volwassene, en met oorkappen op. Raap nooit vuurwerk van de straat op, ook geen vuurwerk dat al is afgegaan.',
    lv: (lv, c) => {
      const T = ['Sem is bij opa. Ze bakken appelflappen en spelen kaart. Meryem is bij haar oma. Ze eten linzensoep en bellen met haar neefjes in Turkije.', 'Sem en Meryem eten allebei oliebollen. Om twaalf uur tellen ze af: drie, twee, één! Uit het raam kijken ze naar het vuurwerk.'];
      const cs = c.S.T([['appelflappen bakken', 'kaart spelen'], ['linzensoep eten', 'bellen met Turkije'], ['oliebollen eten', 'aftellen tot twaalf uur', 'naar het vuurwerk kijken']], lv === 3 ? 4 : 5, c.ctx, c.key(), lv === 3 ? [1, 1, 2] : c.un([[2, 1, 2], [1, 2, 2]]));
      const tab = c.S.sort('Wie doet het? Kruis aan.', ['Sem', 'Meryem', 'allebei'], cs.map(({ c: j, x }) => ({ text: x, key: j })), { colW: 100, min: 42, max: 52 });
      const V = [['Ik kijk van ver naar het vuurwerk.', 'Ik doe oorkappen op.', 'Een volwassene is erbij.', 'Ik laat vuurwerk op straat liggen.'], ['Ik raap vuurwerk van de grond op.', 'Ik houd een lucifer vast.', 'Ik sta vlak naast het vuurwerk.', 'Ik gooi met vuurwerk.']];
      if (lv === 1) return { read: T, parts: [c.vf('Luister. Doen ze dat met oud en nieuw? Kruis aan.', [['!oliebol', 'oliebollen eten'], ['c:nyar#4', 'naar het vuurwerk kijken'], ['!klok12', 'aftellen tot twaalf uur'], ['!appelflap', 'appelflappen bakken']], [['easter/egg', 'eieren zoeken'], ['!schoen', 'je schoen zetten'], ['su/lampion', 'met een lampion lopen']], 5, { labels: JN, min: 62, max: 80 }), c.dessine('Teken wat jij deed met oud en nieuw.', '', { min: 160, max: 270 })] };
      if (lv === 2) return [c.lis('Lees over Sem en Meryem.', T), tab, c.vf('Is dat veilig? Kruis aan.', V[0], V[1], 2, { labels: JN, min: 42 })];
      return [c.lis('Lees over Sem en Meryem.', T), tab, c.ecris('Wat is bij Sem en Meryem hetzelfde?', 1, 'Ze'), c.ecris('Wat doet jouw familie die avond?', 2, 'Wij')];
    } });

  /* several feasts side by side, equally: name, what is celebrated (one sentence of the Wereldmuseum), when; things only, no people */
  const FE = {
    Kerst: { f: 'o:jul', wat: 'Christenen vieren dat Jezus is geboren.', w: 'elk jaar op 25 december', vast: 'op 25 december' },
    Nieuwjaar: { f: '!klok12', wat: 'Het nieuwe jaar begint.', w: 'elk jaar op 1 januari', vast: 'op 1 januari' },
    Sinterklaas: { f: 'su/kruidnoten', wat: 'Kinderen vieren het feest van Sint-Nicolaas.', w: 'elk jaar op 5 december', vast: 'op 5 december' },
    Pasen: { f: 'easter/egg', wat: 'Christenen vieren dat Jezus uit de dood is opgestaan.', w: 'in de lente, elk jaar op een andere zondag' },
    Suikerfeest: { f: '!koekjesthee', wat: 'Moslims vieren het einde van de maand ramadan.', w: 'elk jaar op een andere dag' },
    Divali: { f: '!lampjes', wat: 'Hindoes vieren dat het licht wint van het donker.', w: 'in de herfst, elk jaar op een andere dag' },
    Chanoeka: { f: '!kaarsen8', wat: 'Joden vieren acht dagen dat hun tempel weer open ging.', w: 'in de donkere tijd, elk jaar op een andere dag' },
  };
  P.push({ id: 'G1-933', slug: 'feasts-side-by-side-what-and-when', type: 'reading-comprehension', point: '1:festivals-of-the-year', reuse: true, strand: 'Social Studies',
    en: ['Feasts Side by Side: What and When?', 'Listen. Is the feast on the same date every year, or on another day? Tick. Draw a feast you know.', 'Read about four feasts. Which feast is it? Tick. The same date every year? Tick.', 'Read about six feasts. Which feasts move? Tick. Write what is alike.'],
    per: 2, title: 'Feesten naast elkaar: wat en wanneer?', but: 'Vertellen wat er op een feest gevierd wordt en wanneer dat is.',
    ins: ['Luister. Is het feest elk jaar op dezelfde datum? Kruis aan. Teken een feest.', 'Lees over vier feesten. Welk feest is het? Is de datum elk jaar gelijk?', 'Lees over zes feesten. Welke zijn elk jaar op een andere dag? Kruis aan. Schrijf.'],
    how: 'Lees de kaartjes een voor een voor en laat meewijzen. Alle feesten krijgen evenveel tijd. Vraag niet aan een kind wat er bij hem thuis gebeurt; wie zelf iets wil vertellen, mag dat.',
    know: 'Pasen, het Suikerfeest, Divali en Chanoeka horen bij kalenders die naar de maan kijken. Daarom schuiven ze op onze kalender. Het Suikerfeest heet ook Eid al-Fitr en komt elk jaar ongeveer elf dagen vroeger. Op de kandelaar van Chanoeka staan negen kaarsen: acht voor de dagen en één om ze aan te steken. Koningsdag staat hier niet bij, want die dag schuift soms één dag, als 27 april een zondag is.',
    lv: (lv, c) => {
      const V2 = [['Kerst', 'Nieuwjaar'], ['Nieuwjaar', 'Sinterklaas'], ['Kerst', 'Sinterklaas'], ['Nieuwjaar', 'Kerst'], ['Sinterklaas', 'Nieuwjaar']], M2 = [['Suikerfeest', 'Divali'], ['Pasen', 'Chanoeka'], ['Suikerfeest', 'Chanoeka'], ['Pasen', 'Divali'], ['Divali', 'Chanoeka']];
      const N4 = c.melange(c.un(V2).concat(c.un(M2))), N6 = c.melange(['Pasen', 'Suikerfeest', 'Divali', 'Chanoeka'].concat(c.un([['Kerst', 'Nieuwjaar'], ['Kerst', 'Sinterklaas'], ['Nieuwjaar', 'Sinterklaas'], ['Kerst', 'Nieuwjaar'], ['Kerst', 'Sinterklaas']])));
      const kaarten = (h, L, hg) => ({ ...c.art(h, () => D.feesten(L.map((n) => [n, FE[n]]), c.fig, L.length > 4 ? 3 : 2, hg), { min: hg, max: hg, words: L.flatMap((n) => [n, FE[n].wat, FE[n].w]) }), plain: true });
      const JD = ['zelfde datum', 'andere dag'], vast = (L) => L.filter((n) => FE[n].vast), los = (L) => L.filter((n) => !FE[n].vast), row = (n) => [FE[n].f, n];
      if (lv === 1) return { read: N4.map((n) => `${n}. ${FE[n].wat} ${FE[n].w[0].toUpperCase() + FE[n].w.slice(1)}.`), parts: [kaarten('Kijk naar de feesten en luister.', N4, 240), c.vf('Is het elk jaar op dezelfde datum? Kruis aan.', vast(N4).map(row), los(N4).map(row), 3, { labels: JD, min: 50, max: 62 }), c.dessine('Teken een feest dat jij kent.', '', { min: 110, max: 200 })] };
      const W4 = (n) => N4.filter((x) => x !== n).slice(0, 3), WQ = { Kerst: 'Welk feest gaat over de geboorte van Jezus?', Pasen: 'Welk feest begint altijd op een zondag?', Suikerfeest: 'Welk feest komt na de maand ramadan?', Divali: 'Welk feest vieren hindoes?', Chanoeka: 'Welk feest duurt acht dagen?', Nieuwjaar: 'Welk feest is op 1 januari?', Sinterklaas: 'Welk feest is op 5 december?' };
      if (lv === 2) return [kaarten('Lees over vier feesten.', N4, 240), c.S.ask('Welk feest is het? Kruis aan.', c.S.Q(N4.map((n) => ({ q: WQ[n], a: n, w: W4(n).slice(0, 2) })), 1, c.ctx, c.key())), c.vf('Is de datum elk jaar gelijk? Kruis aan.', vast(N4).map((n) => ['', n]).map((x) => x[1]), los(N4), 4, { labels: ['gelijk', 'niet gelijk'], min: 44, max: 54 })];
      return [kaarten('Lees over zes feesten.', N6, 356), c.coche('Welke feesten zijn elk jaar op een andere dag? Kruis er vier aan.', los(N6), vast(N6), 4, 2, { cols: 3, min: 36, max: 48 }), c.ecris('Kies twee feesten. Schrijf op wat gelijk is.', 2, 'Bij')];
    } });

  P.push({ id: 'G1-934', slug: 'koningsdag-kings-day-netherlands', type: 'sorting-categories', point: '1:koningsdag', strand: 'Social Studies', skillEn: 'Tell why the Netherlands celebrates on 27 April and what belongs to the day.',
    en: ['Koningsdag: King’s Day in the Netherlands', 'Colour the flag. What belongs to Koningsdag? Tick.', 'Colour the flag. What belongs to it? Tick. Read and tick.', 'Read the words. What belongs to it? Tick. Write 1 to 4: selling at the free market.'],
    per: 4, title: 'Koningsdag: 27 april', but: 'Vertellen waarom het op 27 april feest is en wat erbij hoort.',
    ins: ['Kleur de vlag. Wat hoort bij Koningsdag? Kruis aan.', 'Kleur de vlag. Wat hoort bij Koningsdag? Kruis aan. Lees en kruis aan.', 'Wat hoort bij Koningsdag? Kruis aan. De vrijmarkt: schrijf 1, 2, 3, 4.'],
    how: 'Hang een echte vlag op en kijk samen: welke kleur is boven? Speel daarna vrijmarkt in de klas met oud speelgoed en speelgeld.',
    know: 'Koningsdag is de verjaardag van koning Willem-Alexander: 27 april. Valt die dag op een zondag, dan vieren we het op zaterdag 26 april. De familie van de koning heet Van Oranje; daarom hangt er een oranje wimpel boven de vlag. De koningin heet Máxima. In veel plaatsen opent de burgemeester het feest.',
    lv: (lv, c) => {
      const G = [['!vlagwimpel', 'de vlag met een wimpel', 'vlag'], ['!tompouce', 'een tompouce', 'tompouce'], ['!kleedje', 'de vrijmarkt', 'vrijmarkt'], ['!zaklopen', 'zaklopen', 'zaklopen'], ['su/oranje-kroon', 'een oranje kroon', 'kroon'], ['music/trumpet', 'muziek in de straat', 'muziek']], N = [['o:jul', 'een versierde boom'], ['!chocoletter', 'een letter van chocola'], ['!schoen', 'een wortel in je schoen'], ['easter/egg', 'een paasei']];
      const vlag = (mn) => ({ ...c.grand('Kleur: rood, wit, blauw. De wimpel is oranje.', 'vlag', [640, 200], () => D.vlagKleur(), { min: mn, max: 230 }), key: 'van boven naar beneden: rood, wit, blauw; de wimpel oranje' });
      const q = [['Wat is de vrijmarkt?', 'een markt waar je oude spullen verkoopt', ['een markt waar alles gratis is', 'een markt voor de koning']], ['Hoe heet de koning?', 'Willem-Alexander', ['Máxima', 'Sint-Maarten']], ['Welke kleur dragen veel mensen op Koningsdag?', 'oranje', ['paars', 'bruin']], ['Wat verkoop je op de vrijmarkt?', 'spullen die ik niet meer gebruik', ['spullen van de buren', 'nieuwe spullen uit de winkel']], ['Wat vieren we op Koningsdag?', 'de verjaardag van de koning', ['het begin van de lente', 'het einde van het schooljaar']]];
      const ST = [['', 'Ik rol mijn kleedje uit.', 'kleedje'], ['', 'Ik leg mijn spullen neer en bedenk een prijs.', 'prijs'], ['', 'Ik verkoop mijn oude speelgoed.', 'verkopen'], ['', 'Ik ruim alles weer op.', 'opruimen']];
      if (lv === 1) return [vlag(190), c.coche('Wat hoort bij Koningsdag? Kruis vier dingen aan.', G, N, 4, 2, { cols: 3, min: 116, max: 160 })];
      if (lv === 2) return [vlag(148), c.coche('Wat hoort bij Koningsdag? Kruis vijf dingen aan.', G, N, 5, 3, { cols: 4, min: 96, max: 150 }), c.q('Lees en kruis aan.', q, 1)];
      return [c.coche('Wat hoort bij Koningsdag? Kruis vijf woorden aan.', ['oranje', 'de vrijmarkt', 'zaklopen', 'de tompouce', 'de wimpel', 'de koning'], ['de letter van chocola', 'kruidnoten', 'de kerststal', 'eieren zoeken'], 5, 3, { cols: 4, min: 42, max: 56 }), c.etapes('Op de vrijmarkt. Schrijf 1, 2, 3, 4.', ST, { min: 42, max: 58 }), c.q('Lees en kruis aan.', q, 1), c.ecris('Wat zou jij verkopen? Voor hoeveel euro?', 1, 'Ik verkoop')];
    } });

  /* ================= 6. tijd: mijn leven, de dag, vroeger en nu */
  P.push({ id: 'G1-802', per: 3, title: 'Mijn levenslijn: van baby tot groep 3', but: 'Je eigen leven op volgorde zetten op een tijdlijn.',
    ins: ['Wat komt eerst? Schrijf 1, 2, 3, 4. Teken jezelf als baby en nu.', 'Schrijf 1 tot en met 4. Teken bij elk jaar iets op je levenslijn.', 'Maak je levenslijn: teken of schrijf bij elk jaar iets. Vertel erover.'],
    how: 'Vraag thuis wie iets wil vertellen over toen het kind klein was. Een foto mag, maar hoeft niet: niet elk kind heeft foto’s van vroeger. Wie iets niet weet, tekent iets wat elk kind van die leeftijd doet.',
    know: 'Op een tijdlijn staat vroeger links en nu rechts. Elk kind leert op zijn eigen tijd lopen en praten.',
    safe: 'Wees voorzichtig met kinderen die geadopteerd, gevlucht of verhuisd zijn of in een pleeggezin wonen: laat hen zelf kiezen waar hun lijn begint.',
    lv: (lv, c) => {
      const S = [['6:age-bebe', 'Ik ben een baby.', 'baby'], ['6:age-marche', 'Ik leer lopen.', 'lopen'], ['P:samling', 'Ik zit in groep 1.', 'groep 1'], ['k:lashorna', 'Ik leer lezen in groep 3.', 'groep 3']];
      const J = [['baby', '0 jaar'], ['peuter', '2 jaar'], ['groep 1', '4 jaar'], ['groep 3', '6 jaar']];
      if (lv === 1) return [c.ordre('Wat komt eerst? Schrijf 1, 2, 3, 4.', S, { cols: 4, min: 196, max: 220, figMax: 120 }), c.dessine('Teken jezelf.', ['toen ik klein was', 'nu'], { min: 250, max: 360 })];
      if (lv === 2) return [c.ordre('Wat komt eerst? Schrijf 1, 2, 3, 4.', S, { cols: 4, min: 196, max: 220, figMax: 120 }), D.levenslijn(K, 'Mijn levenslijn: teken bij elk vak iets.', J, 250), c.ecris('Wat kun je nu wat je als peuter nog niet kon?', 1, 'Nu kan ik')];
      return [D.levenslijn(K, 'Mijn levenslijn: teken bij elk vak iets.', c.un([J, [['baby', '0 jaar'], ['peuter', '3 jaar'], ['groep 2', '5 jaar'], ['groep 3', '6 jaar']], [['baby', '1 jaar'], ['peuter', '2 jaar'], ['groep 2', '5 jaar'], ['groep 3', '6 jaar']], [['baby', '1 jaar'], ['peuter', '3 jaar'], ['groep 1', '4 jaar'], ['groep 3', '6 jaar']], [['baby', '0 jaar'], ['peuter', '2 jaar'], ['groep 2', '5 jaar'], ['groep 3', '6 jaar']]]), 230), c.ecris('Wat weet je nog van toen je klein was? Of wat hoorde je erover?', 3, 'Toen ik klein was,'), c.ecris('Wat wil je kunnen als je tien bent?', 2, 'Als ik tien ben,')];
    } });

  P.push({ id: 'G1-755', per: 3, title: 'Mijn dag: ochtend, middag, avond', but: 'Vertellen wat je in de ochtend, de middag en de avond doet.',
    ins: ['Wat doet Milan eerst? Schrijf 1, 2, 3, 4. Teken jouw ochtend en jouw avond.', 'Ochtend, middag of avond? Kruis aan. Schrijf 1, 2, 3, 4.', 'Lees de dag van Milan. Kruis aan. Schrijf over jouw dag.'],
    how: 'Zet de dag op een lijn aan de muur: ochtend, middag, avond, nacht. Hang er de vaste momenten van de klas bij. Elke familie heeft andere tijden: sommige ouders werken ’s nachts of eten laat.',
    know: '’s Morgens, ’s middags, ’s avonds en ’s nachts: zo zeg je het in het Nederlands. Een dag begint om middernacht en duurt 24 uur.',
    lv: (lv, c) => {
      const S = [['6:j-reveil', 'Milan wordt wakker.', 'wakker'], ['6:j-ptitdej', 'Milan ontbijt.', 'ontbijt'], ['6:j-midi', 'Milan eet zijn brood om twaalf uur.', 'lunch'], ['6:j-bain', 'Milan gaat na het avondeten in bad.', 'in bad'], ['6:j-histoire', 'Papa leest voor in bed.', 'voorlezen']];
      const MI = ['Milan eet om twaalf uur zijn brood op.', 'Om half drie gaat de school uit.', 'Na school speelt hij met Noor.'], OC = ['Milan staat op.', 'Hij eet zijn ontbijt.', 'Hij fietst om acht uur naar school.'], AV = ['Milan gaat in bad en trekt zijn pyjama aan.', 'Papa leest voor in bed.', 'Het licht gaat uit en hij gaat slapen.'];
      const T = ['Om zeven uur wordt Milan wakker. Hij ontbijt en gaat naar school.', 'Om twaalf uur eet hij zijn brood. Na school speelt hij buiten.', 'Om zes uur eten ze samen. Dan gaat Milan in bad. Papa leest voor.'];
      const q = [['Wat doet Milan om zeven uur?', 'wakker worden', ['slapen', 'brood eten']], ['Wat doet Milan na school?', 'buiten spelen', ['ontbijten', 'slapen']], ['Hoe laat eten ze samen?', 'om zes uur', ['om zeven uur', 'om twaalf uur']], ['Wat doet Milan na het bad?', 'naar papa luisteren', ['naar school gaan', 'ontbijten']], ['Wat doet Milan na het ontbijt?', 'naar school gaan', ['in bad gaan', 'slapen']], ['Wat eet Milan om twaalf uur?', 'zijn brood', ['zijn ontbijt', 'het avondeten']]];
      const vier = c.un([[0, 1, 2, 4], [0, 1, 2, 3], [1, 2, 3, 4], [0, 2, 3, 4], [0, 1, 3, 4]]).map((i) => S[i]);
      if (lv === 1) return [c.ordre('De dag van Milan. Schrijf 1, 2, 3, 4.', vier.map(([f, , s]) => [f, s, s]), { cols: 4, min: 166, max: 200, figMax: 130 }), c.dessine('Teken wat jij doet.', ['’s morgens', '’s avonds'], { min: 250, max: 360 })];
      if (lv === 2) return [c.tri('Ochtend, middag of avond? Kruis aan.', ['ochtend', 'middag', 'avond'], [OC, MI, AV], 5, { colW: 96, min: 44, max: 70, sizes: c.un([[2, 1, 2], [1, 2, 2], [2, 2, 1]]) }), c.ordre('De dag van Milan. Schrijf 1, 2, 3, 4.', vier.map(([f, , s]) => [f, s, s]), { cols: 4, min: 136, max: 170, figMax: 104 })];
      return [c.lis('Lees over de dag van Milan.', T), c.q('Lees en kruis aan.', q, 2), c.ecris('Wat doe jij in de ochtend?', 1, '’s Morgens'), c.ecris('En in de middag, na school?', 1, '’s Middags'), c.ecris('En in de avond?', 1, '’s Avonds')];
    } });

  P.push({ id: 'G1-774', per: 3, title: 'Vraag het aan opa, oma of de buurvrouw', but: 'Aan iemand die ouder is vragen hoe het vroeger was en het antwoord bewaren.',
    ins: ['Is dat een vraag over vroeger? Kruis aan. Wat zeg je? Stel je vraag en teken.', 'Wat zeg je? Kruis aan. Stel drie vragen, schrijf het antwoord op en teken.', 'Bedenk zelf vragen over vroeger. Schrijf op wat je hoort. Vertel het aan de klas.'],
    how: 'Nodig iemand uit in de klas of laat de kinderen thuis of in de buurt iemand vragen: opa, oma, een buurvrouw, een oude juf. Wie niemand heeft, vraagt het aan jou of aan de conciërge.',
    know: 'Mensen zijn een bron: zij kunnen vertellen wat niet in een boek staat. Soms weten twee mensen het anders. Dat is geen liegen, zo werkt een herinnering.',
    lv: (lv, c) => {
      const G = ['Waar speelde u als kind mee?', 'Hoe ging u naar school?', 'Wat at u toen u zes was?', 'Had u vroeger een televisie?'], S = ['Wilt u een kopje thee?', 'Hoe laat gaat de bus?', 'Mag ik een koekje?', 'Regent het nu?'];
      const V = c.un([['Hoe ging u naar school?', 'Waar speelde u mee?', 'Wat vond u lekker?'], ['Hoe zag uw klas eruit?', 'Welk spel deed u buiten?', 'Wat deed u ’s avonds?'], ['Had u thuis een telefoon?', 'Wat droeg u naar school?', 'Welk liedje zong u?'], ['Waar speelde u met vrienden?', 'Hoe heette uw juf of meester?', 'Wat at u op zondag?'], ['Hoe ging u op vakantie?', 'Hoe werd de kamer warm?', 'Welk boek las u graag?']]);
      const q = [['Je belt aan bij de buurvrouw. Wat zeg je eerst?', 'Dag, mag ik u iets vragen?', ['Vertel snel wat.', 'Ik moet dit van juf.']], ['Je hebt het antwoord niet goed gehoord. Wat zeg je?', 'Wilt u het nog een keer zeggen?', ['Laat maar.', 'U praat raar.']], ['Je bent klaar met vragen. Wat zeg je?', 'Dank u wel voor het vertellen.', ['Doei, ik ga.', 'Is dat alles?']]];
      if (lv === 1) return [c.vf('Is dat een vraag over vroeger? Kruis aan.', G, S, 4, { labels: JN, min: 48, max: 62 }), c.q('Wat zeg je? Kruis aan.', q, 1, { stack: true }), c.dessine('Vraag: waar speelde u mee? Teken het antwoord.', '', { min: 150, max: 260 })];
      if (lv === 2) return [c.q('Wat zeg je? Kruis aan.', q, 1, { stack: true }), ...V.map((t, i) => c.ecris(t, i ? 1 : 2)), c.dessine('Teken iets van wat je hoorde.', '', { min: 100, max: 180 })];
      return [c.ecris('Aan wie stel je de vragen?', 1, 'Ik vraag het aan'), c.ecris('Bedenk een vraag over school vroeger. Wat is het antwoord?', 3, 'Mijn vraag:'), c.ecris('Bedenk een vraag over spelen vroeger. Wat is het antwoord?', 2, 'Mijn vraag:'), c.q('Wat zeg je? Kruis aan.', q, 1, { stack: true }), c.ecris('Wat vond je het mooist om te horen?', 1, '')];
    } });

  P.push({ id: 'G1-657', replaces: true, per: 3, title: 'Toen oma zes was: luister en vertel', but: 'Naar een verhaal van vroeger luisteren en vertellen wat anders was.',
    ins: ['Luister naar oma Riet. Wat hoort bij vroeger? Kruis aan. Teken.', 'Lees wat oma Riet vertelt. Kruis het goede antwoord aan. Klopt het? Kruis aan.', 'Lees wat oma Riet vertelt. Kruis aan. Wat is nu anders? Schrijf op.'],
    how: 'Lees het verhaal voor en speel een spel van vroeger: hoepelen, touwtjespringen, bikkelen of knikkeren. Vraag daarna: wat is nu nog hetzelfde?',
    know: 'Oma Riet is verzonnen; ze was zes in ongeveer 1960. Veel gezinnen hadden toen een kolenkachel en nog geen televisie of telefoon. Een kolenkachel verwarmde vaak maar één kamer.',
    lv: (lv, c) => {
      const T = ['Oma Riet vertelt: “Toen ik zes was, liep ik naar school. In de klas stond een grote kachel. We schreven met een kroontjespen.', 'Na school gingen we buiten knikkeren en hoepelen. We hadden geen telefoon.', '’s Avonds zaten we samen in één warme kamer. Vader las voor uit de krant.”'];
      const G = [['1:poele', 'een kachel in de klas'], ['!hoepel', 'hoepelen op straat'], ['1:billes', 'knikkeren'], ['1:porteplume', 'schrijven met een kroontjespen']], N = [['1:smartphone', 'een mobiele telefoon'], ['w:laptop', 'een laptop'], ['su/tablet-klick', 'een tablet']];
      const q = [['Hoe ging oma naar school?', 'lopend', ['met de auto', 'met de bus']], ['Wat stond er in de klas?', 'een kachel', ['een computer', 'een bed']], ['Waarmee speelde oma?', 'met knikkers', ['met een tablet', 'met een robot']], ['Wat hadden ze niet?', 'een telefoon', ['een krant', 'een kachel']], ['Wie las ’s avonds voor?', 'haar vader', ['haar juf', 'haar broer']]];
      const vf = [['Kinderen spelen nog steeds met knikkers.', 'Nu hebben veel mensen een telefoon.', 'Vroeger en nu wordt er voorgelezen.'], ['Oma had een tablet toen ze zes was.', 'Vroeger speelden kinderen niet.', 'Oma ging met een raket naar school.']];
      if (lv === 1) return { read: T, parts: [c.vf('Luister. Was dat er al toen oma zes was? Kruis aan.', G, N, 5, { labels: JN, min: 64, max: 82 }), c.dessine('Teken oma toen ze zes was. Wat doet ze?', '', { min: 160, max: 270 })] };
      if (lv === 2) return [c.lis('Lees wat oma vertelt.', T, '4:recit', { size: 88 }), c.q('Kruis het goede antwoord aan.', q, 2), c.vf('Klopt het? Kruis aan.', vf[0], vf[1], 2, { labels: ['klopt', 'klopt niet'], min: 42 })];
      return [c.lis('Lees wat oma vertelt.', T), c.q('Kruis het goede antwoord aan.', q, 2), c.ecris('Wat is er nu anders dan toen?', 2, 'Nu'), c.ecris('Wat is nog hetzelfde?', 1, 'Nog steeds')];
    } });

  P.push({ id: 'G1-658', per: 3, title: 'Naar school en spelen, vroeger en nu', but: 'Spullen en spelletjes van school vroeger en nu vergelijken.',
    ins: ['Is het van vroeger of van nu? Kruis aan. Teken een spel dat je kent.', 'Vroeger en nu: wat hoort bij elkaar? Trek een lijn. Lees en kruis aan.', 'Vroeger of nu? Kruis aan. Lees en kruis aan. Schrijf op wat er anders is.'],
    how: 'Leen spullen van vroeger bij een grootouder of een museum: een lei, een leesplankje, een griffel. Laat de kinderen ze voelen en raden waar ze voor zijn.',
    know: 'Zo’n honderd jaar geleden leerden kinderen lezen met het leesplankje van aap, noot, mies en schreven ze op een lei. Op het platteland liepen veel kinderen op klompen. Knikkeren, hinkelen en touwtjespringen doen kinderen al heel lang en nog steeds.',
    lv: (lv, c) => {
      const O = [['1:ardoise', 'een lei'], ['1:porteplume', 'een kroontjespen'], ['!leesplank', 'een leesplankje'], ['!klompen', 'klompen naar school'], ['1:poele', 'een kachel in de klas']], N = [['w:laptop', 'een laptop'], ['!digibord', 'een digibord'], ['su/tablet-klick', 'een tablet']];
      const R = [['1:porteplume', 'de kroontjespen', 'around the house/pen', 'de balpen'], ['1:poele', 'de kachel', '1:radiateur', 'de verwarming'], ['w:fotogen', 'de petroleumlamp', '5:lampebureau', 'de bureaulamp'], ['!klompen', 'de klompen', '!sneakers', 'de sneakers']];
      const q = [['Waarop schreven kinderen honderd jaar geleden?', 'op een lei', ['op een tablet', 'op het digibord']], ['Welk spel deden kinderen vroeger, en nu nog?', 'knikkeren', ['een spel op de computer', 'racen met een drone']], ['Waarmee werd de klas vroeger warm?', 'met een kachel', ['met een lamp', 'met een tablet']], ['Waarmee leerden kinderen vroeger lezen?', 'met een leesplankje', ['met een filmpje', 'met een robot']]];
      if (lv === 1) return [c.vf('Is het van vroeger of van nu? Kruis aan.', O, N, 5, { labels: ['vroeger', 'nu'], min: 64, max: 82 }), c.dessine('Teken een spel dat kinderen vroeger en nu doen.', '', { min: 160, max: 270 })];
      if (lv === 2) return [c.relie('Wat gebruiken we nu? Trek een lijn van vroeger naar nu.', R, 4, { min: 66, max: 86, lw: 260, rw: 260 }), c.q('Lees en kruis aan.', q, 3)];
      return [c.vf('Vroeger of nu? Kruis aan.', O, N, 3, { labels: ['vroeger', 'nu'], min: 58, max: 66 }), c.q('Lees en kruis aan.', q, 2), c.ecris('Wat is er op school anders dan honderd jaar geleden?', 2, 'Vroeger'), c.ecris('Wat had jij vroeger leuk gevonden? Waarom?', 1, '')];
    } });

  P.push({ id: 'G1-656', replaces: true, per: 3, title: 'Speuren op een oude ansichtkaart', but: 'Op een oude kaart zoeken naar aanwijzingen over vroeger.',
    ins: ['Wat zie je op de kaart? Kruis vier dingen aan. Teken zelf een kaart.', 'Kijk goed naar de kaart. Klopt het? Kruis aan. Teken jezelf op dat strand.', 'Lees de kaart. Kruis aan. Hoe weet je dat hij oud is? Schrijf een kaart.'],
    how: 'Bekijk de kaart eerst een minuut stil. Zeg dan om de beurt: “ik zie…”. Daarna pas: “ik denk…, want…”. Neem als het kan een echte oude kaart mee.',
    know: 'De kaart is door ons getekend en verzonnen. Ezeltje rijden op het strand was vroeger een bekend uitje; zoek samen echte kaarten van een badplaats. Op een oude kaart zie je een stempel met de datum. In die tijd betaalden we met guldens en centen, tot 2002.',
    lv: (lv, c) => {
      const plek = c.un(['Zandvoort', 'Scheveningen', 'Zandvoort', 'Scheveningen', 'Zandvoort']), kind = c.un(['Annie', 'Kees', 'Truus', 'Piet', 'Greet']), jaar = c.un([1954, 1956, 1953, 1957, 1955]), wie = c.un(['oma', 'tante Jo', 'opa', 'oom Jan', 'oma']);
      const voor = { ...c.grand('De voorkant van de kaart.', 'kaartvoor', [640, 240], () => D.kaartVoor(plek), { min: lv === 3 ? 190 : 230, max: 260, words: [plek] }), plain: true };
      const achter = { ...c.grand('De achterkant van de kaart.', 'kaartachter', [640, 200], () => D.kaartAchter(kind, wie, jaar, plek), { min: 182, max: 210, words: [kind, wie, String(jaar)] }), plain: true };
      const Z = ['een ezel', 'een badhokje', 'een strandstoel', 'de zee', 'een hoed'], NZ = ['een auto', 'een telefoon', 'een trein', 'een flat', 'een hond'];
      const vf = [['Er loopt een ezel op het strand.', 'Iemand draagt een hoed.', 'De kaart komt uit ' + plek + '.', 'Er staan badhokjes op het strand.'], ['Er staat een flat op de duinen.', 'Veel mensen kijken op een telefoon.', 'Het sneeuwt op het strand.', 'Er rijdt een trein door de zee.']];
      const Q = [{ q: 'Wie schreef de kaart?', a: kind, w: ['juf', 'de postbode'] }, { q: 'Voor wie is de kaart?', a: 'voor ' + wie, w: ['voor de dokter', 'voor de koning'] }, { q: 'Uit welk jaar is de kaart?', a: String(jaar), w: ['2024', '1600'] }, { q: 'Waar was ' + kind + '?', a: 'in ' + plek, w: ['in het bos', 'op school'] }];
      if (lv === 1) return [voor, c.coche('Wat zie je op de kaart? Kruis vier dingen aan.', Z, NZ, 4, 2, { cols: 3, min: 42, max: 58 }), c.dessine('Teken de voorkant van jouw kaart.', '', { min: 140, max: 250 })];
      if (lv === 2) return [voor, c.vf('Klopt het met de kaart? Kruis aan.', vf[0], vf[1], 4, { labels: ['klopt', 'klopt niet'], min: 44, max: 56 }), c.dessine('Teken jezelf op dat strand, in die tijd.', '', { min: 100, max: 180 })];
      return [achter, c.S.ask('Lees de kaart. Kruis aan.', c.S.Q(Q, 2, c.ctx, c.key())), c.ecris('Hoe zie je dat de kaart oud is?', 1, 'Dat zie ik aan'), c.ecris('Schrijf zelf een kaart. Aan wie? Waar ben je?', 2, 'Lieve')];
    } });

  P.push({ id: 'G1-757', per: 3, title: 'Echt gebeurd of verzonnen?', but: 'Uitleggen of een verhaal echt kan zijn of verzonnen is.',
    ins: ['Bestaat het echt? Kruis aan. Teken iets wat jij hebt verzonnen.', 'Kan dit echt? Kruis aan. Hoe weet je dat? Kruis aan.', 'Lees. Echt of verzonnen? Kruis aan. Schrijf iets echts en iets verzonnens.'],
    how: 'Speel “waar of verzonnen”: vertel drie dingen over jezelf, waarvan één niet waar is. De kinderen vragen door en kiezen. Laat ze het daarna zelf doen.',
    know: 'Een sprookje is verzonnen, maar er kan iets echts in zitten: kastelen bestaan, draken niet. Het Muiderslot is een echt kasteel van honderden jaren oud. Dinosaurussen hebben echt bestaan, maar er leefden toen nog geen mensen.',
    lv: (lv, c) => {
      const E = [['5:chateaufort', 'een kasteel'], ['animals/bat', 'een vleermuis'], ['!vuurtoren', 'een vuurtoren'], ['5:chevalierarmure', 'een ridder met een harnas'], ['zoo animals/elephant', 'een olifant']], V = [['!draak', 'een draak die vuur spuwt'], ['su/fee', 'een fee met een toverstok'], ['!eenhoorn', 'een eenhoorn']];
      const Z = [['Vroeger woonden er ridders in het Muiderslot.', 'Opa ging vroeger op klompen naar school.', 'Mijn tante werkt op een schip.', 'In Artis woont een olifant.'], ['De kikker werd na een kus een prins.', 'De wolf at oma in één hap op.', 'Mijn bed vloog vannacht naar de maan.', 'De beer kocht brood bij de bakker.']];
      const q = [['Hoe weet je of iets echt gebeurd is?', 'Ik vraag het of zoek het op.', ['Ik kies wat het leukst klinkt.', 'Ik gok maar wat.']], ['In een boek praat een vos met een haan. Wat is dat?', 'een verzonnen verhaal', ['het nieuws', 'een kaart']], ['In het museum ligt een oude helm. Wat vertelt die?', 'Er zijn echt ridders of soldaten geweest.', ['Vroeger waren er draken.', 'De helm is van een bouwvakker.']], ['Sem zegt: “Ik heb een dino.” Hoe weet je of het waar is?', 'Ik ga bij hem kijken.', ['Ik vraag hoe de dino heet.', 'Ik geloof het gewoon.']]];
      if (lv === 1) return [c.vf('Bestaat het echt, of heeft het echt bestaan? Kruis aan.', E, V, 5, { labels: ['echt', 'verzonnen'], min: 64, max: 82 }), c.dessine('Verzin een dier. Teken het.', '', { min: 160, max: 270 })];
      if (lv === 2) return [c.vf('Kan dit echt gebeurd zijn? Kruis aan.', Z[0], Z[1], 5, { labels: ['echt', 'verzonnen'], min: 44, max: 60 }), c.q('Kruis aan.', q, 2, { stack: true })];
      return [c.vf('Kan dit echt gebeurd zijn? Kruis aan.', Z[0], Z[1], 4, { labels: ['echt', 'verzonnen'], min: 42, max: 64 }), c.q('Kruis aan.', q, 1, { stack: true }), c.ecris('Schrijf iets op wat echt is gebeurd.', 1, 'Gisteren'), c.ecris('Schrijf nu iets op wat je verzint.', 1, 'Opeens')];
    } });
  return P;
};
