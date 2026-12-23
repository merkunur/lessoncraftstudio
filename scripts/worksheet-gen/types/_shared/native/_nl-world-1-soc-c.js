/**
 * _nl-world-1-soc-c.js: groep 3: kaarten en plattegronden, de buurt, landschappen, werk, geld, de wereld. New type: G1-935 (the
 * map of the Netherlands).
 */
'use strict';
const D = require('./_nl-world-1-art.js');
module.exports = (K) => {
  const P = [], JN = ['ja', 'nee'];

  /* ================= 7. kaart en plattegrond */
  P.push({ id: 'K-563', replaces: true, per: 3, title: 'De kamer van bovenaf', but: 'Zien hoe een ding er van bovenaf uitziet en een plattegrond lezen.',
    ins: ['Hoe ziet het er van bovenaf uit? Trek een lijn. Teken je eigen kamer.', 'Trek een lijn. Kijk naar de plattegrond en kruis aan.', 'Lees de plattegrond. Kruis aan. Teken jouw kamer van bovenaf.'],
    how: 'Leg een mok, een boek en een doos op de grond. Laat de kinderen erboven staan en tekenen wat ze zien. Vertel dan: zo is een plattegrond gemaakt, alsof je aan het plafond hangt.',
    know: 'Van bovenaf zie je geen poten en geen deurtjes, alleen de vorm van de bovenkant. Een rond kleed blijft rond, een tafel wordt een rechthoek.',
    lv: (lv, c) => {
      const A = [['furniture/bed', 'het bed', '!b-bed', '', 'bed'], ['furniture/table', 'de tafel', '!b-tafel', '', 'tafel'], ['kitchen tools/mug', 'de mok', '!b-mok', '', 'mok'], ['toys/ball', 'de bal', '!b-bal', '', 'bal'], ['furniture/chair', 'de stoel', '!b-stoel', '', 'stoel']];
      const o = c.un([['bed', 'kast', 'bureau', 'stoel'], ['kast', 'bureau', 'stoel', 'bed'], ['bureau', 'bed', 'kast', 'stoel'], ['stoel', 'bed', 'bureau', 'kast'], ['bed', 'bureau', 'kast', 'stoel']]), N = { bed: 'het bed', kast: 'de kast', bureau: 'het bureau', stoel: 'de stoel' }, H = (x) => N[x][0].toUpperCase() + N[x].slice(1);
      const plan = { ...c.grand('Een kamer van bovenaf.', 'kamer', [640, 250], () => D.kamer(o), { min: 240, max: 260, words: o }), plain: true };
      // corners: 0 left top, 1 right top, 2 left bottom, 3 right bottom; the door is at the bottom, the window at the top
      const Q = [{ q: 'Wat ligt er in het midden?', a: 'het kleed', w: [N[o[0]], N[o[3]]] }, { q: `Wat staat links bij het raam?`, a: N[o[0]], w: [N[o[1]], N[o[3]]] }, { q: 'Wat staat rechts bij het raam?', a: N[o[1]], w: [N[o[0]], N[o[2]]] }, { q: 'Wat staat links van de deur?', a: N[o[2]], w: [N[o[3]], N[o[1]]] }, { q: 'Wat staat rechts van de deur?', a: N[o[3]], w: [N[o[2]], N[o[0]]] }];
      if (lv === 1) return [c.relie('Hoe ziet het er van bovenaf uit? Trek een lijn.', A, 4, { min: 78, max: 100, lw: 240, rw: 160, figMax: 90 }), c.dessine('Teken jouw kamer of de klas van bovenaf.', '', { min: 170, max: 260 })];
      if (lv === 2) return [c.relie('Hoe ziet het er van bovenaf uit? Trek een lijn.', A, 3, { min: 64, max: 78, lw: 240, rw: 150, figMax: 72 }), plan, c.S.ask('Lees de plattegrond. Kruis aan.', c.S.Q(Q.slice(0, 3), 1, c.ctx, c.key()))];
      return [plan, c.S.ask('Lees de plattegrond. Kruis aan.', c.S.Q(Q, 2, c.ctx, c.key())), c.dessine('Teken jouw kamer van bovenaf. Schrijf erbij wat het is.', '', { min: 130, max: 230 })];
    } });

  const TEK = [['6:toboggan', 'de speeltuin', '!t-speeltuin', '', 'speeltuin'], ['!brug', 'de brug', '!t-brug', '', 'brug'], ['!bushalte', 'de bushalte', '!t-bus', '', 'bushalte'], ['!brievenbus', 'de brievenbus', '!t-brief', '', 'brievenbus'], ['!bieb', 'de bieb', '!t-bieb', '', 'bieb']];
  P.push({ id: 'G1-778', per: 2, title: 'Op pad in de buurt: de kijkkaart', but: 'Tijdens een wandeling kijken, aankruisen en tellen wat er in de buurt is.',
    ins: ['Neem het blad mee naar buiten. Wat zie je? Kruis aan. Teken één ding.', 'Welk teken hoort erbij? Trek een lijn. Tel buiten wat je ziet.', 'Lees de kaart van de buurt. Kruis aan. Schrijf op wat je buiten zag.'],
    how: 'Loop de route eerst zelf. Neem klemborden mee. Stop op vier vaste plekken en geef steeds een minuut om te kijken. Zoek in de klas de plekken samen op een echte kaart van jullie buurt.',
    know: 'Op een kaart staan tekens in plaats van plaatjes. De uitleg van de tekens heet de legenda.',
    safe: 'Loop met genoeg begeleiders, twee aan twee, en steek samen over. Blijf bij sloten en vijvers van de kant.',
    lv: (lv, c) => {
      const B = c.prends([['!brievenbus', 'een brievenbus'], ['!brug', 'een brug'], ['!slootje', 'een sloot'], ['!bushalte', 'een bushalte'], ['6:toboggan', 'een speeltuin'], ['vehicles/bicycle', 'een fiets'], ['!kerktoren', 'een kerktoren'], ['su/moske', 'een moskee'], ['tree/oak', 'een boom'], ['P:blames', 'een vogel']], 8);
      const w = D.wijkBouw(c.no), kaart = { ...c.grand('De kaart van de buurt.', 'wijk', [640, 250], () => D.wijk(w.v), { min: 225, max: 262, words: w.words }), plain: true };
      if (lv === 1) return [c.choix('Wat zie je buiten? Kruis aan.', B, { cols: 4, max: 134 }), c.dessine('Teken het mooiste dat je zag.', '', { min: 170, max: 300 })];
      if (lv === 2) return [c.relie('Welk teken op de kaart hoort erbij? Trek een lijn.', TEK, 4, { min: 66, max: 82, lw: 260, rw: 150, figMax: 76 }), D.turf(K, 'Hoeveel zie je er buiten? Zet streepjes.', c.un([[['fietsen', 'vehicles/bicycle'], ['bomen', 'tree/oak']], [['vogels', 'P:blames'], ['brievenbussen', '!brievenbus']], [['auto’s', 'vehicles/car'], ['bomen', 'tree/oak']], [['fietsen', 'vehicles/bicycle'], ['honden', 'animals/dog']], [['vogels', 'P:blames'], ['bruggen', '!brug']]]).map(([t, f]) => [t, c.fig(f)]))];
      return [kaart, c.S.ask('Lees de kaart. Kruis aan.', c.S.Q(w.kort, 2, c.ctx, c.key())), c.ecris('Wat zag jij in de buurt van de school?', 3, 'Ik zag')];
    } });

  P.push({ id: 'G1-959', per: 2, title: 'Waar moet je zijn? Bieb, huisarts, gemeentehuis', but: 'Vertellen waar je in de buurt naartoe gaat voor wat je nodig hebt.',
    ins: ['Waar ga je naartoe? Trek een lijn. Teken een plek in jouw buurt.', 'Waar ga je naartoe? Trek een lijn. Lees en kruis aan.', 'Lees de kaart en kruis aan. Waar moet je zijn? Schrijf over jouw buurt.'],
    how: 'Speel om de beurt: “ik heb koorts, waar ga ik heen?”. Wijs de plekken aan op een kaart van jullie eigen dorp of stad.',
    know: 'Bij het gemeentehuis haal je een paspoort en meld je een pasgeboren baby aan. In de bieb kun je boeken lenen: voor kinderen is dat gratis. Op straat kun je post in de brievenbus doen; een postzegel koop je vaak in een winkel.',
    lv: (lv, c) => {
      const A = [['!huisarts', 'de huisarts', '', 'Ik heb al lang pijn in mijn oor.', 'huisarts'], ['!bieb', 'de bieb', '', 'Ik wil een boek lenen.', 'bieb'], ['!supermarkt', 'de supermarkt', '', 'De melk is op.', 'supermarkt'], ['!station', 'het station', '', 'We gaan met de trein naar opa.', 'station'], ['!gemeentehuis', 'het gemeentehuis', '', 'Mama haalt een paspoort.', 'gemeentehuis']];
      const q = [['Papa heeft een nieuw paspoort nodig. Waar moet hij zijn?', 'bij het gemeentehuis', ['bij de bieb', 'bij de bakker']], ['Je wilt een boek over haaien lenen. Waar ga je heen?', 'naar de bieb', ['naar de huisarts', 'naar het station']], ['Je hebt koorts en je oor doet pijn. Waar ga je heen?', 'naar de huisarts', ['naar het gemeentehuis', 'naar het zwembad']], ['De fiets van mama is gestolen. Waar vertelt ze dat?', 'bij de politie', ['bij de bieb', 'bij de huisarts']], ['Er is een baby geboren. Waar schrijven ze zijn naam op?', 'bij het gemeentehuis', ['bij de bieb', 'bij de politie']]];
      const w = D.wijkBouw(c.no + 2), kaart = { ...c.grand('De kaart van de buurt.', 'wijk', [640, 250], () => D.wijk(w.v), { min: 214, max: 250, words: w.words }), plain: true };
      if (lv === 1) return [c.relie('Waar ga je naartoe? Trek een lijn.', A, 4, { min: 76, max: 96, lw: 260, rw: 330, figMax: 88 }), c.dessine('Teken een plek waar jij vaak komt.', '', { min: 160, max: 260 })];
      if (lv === 2) return [c.relie('Waar ga je naartoe? Trek een lijn.', A, 4, { min: 60, max: 72, lw: 260, rw: 330, figMax: 66 }), c.q('Waar moet je zijn? Kruis aan.', q, 2, { stack: true })];
      return [kaart, c.S.ask('Lees de kaart. Kruis aan.', c.S.Q(w.kort, 1, c.ctx, c.key())), c.q('Waar moet je zijn? Kruis aan.', q, 1, { stack: true }), c.ecris('Waar ga jij in je buurt vaak naartoe? Wat doe je daar?', 1, 'Ik ga naar')];
    } });

  P.push({ id: 'G1-530', replaces: true, per: 2, title: 'Teken je eigen kaart', but: 'Zelf een kaart tekenen met straten, tekens en een legenda.',
    ins: ['Welk teken hoort erbij? Trek een lijn. Maak de kaart af.', 'Trek een lijn. Teken je eigen kaart met tekens.', 'Lees de kaart. Teken je eigen kaart en maak een legenda.'],
    how: 'Bouw eerst met blokken een straatje op de grond en kijk er van bovenaf op. Teken daarna wat je ziet. Klopt de volgorde van de huizen, dan is de kaart goed; mooi hoeft niet.',
    know: 'Een legenda legt uit wat de tekens en kleuren betekenen. Op bijna elke kaart is water blauw en gras of bos groen.',
    lv: (lv, c) => {
      const w = D.wijkBouw(c.no + 3), kaart = { ...c.grand('Zo ziet een kaart eruit.', 'wijk', [640, 250], () => D.wijk(w.v), { min: 200, max: 220, words: w.words }), plain: true };
      const start = c.un(['een winkel en drie huizen', 'een school en een boom', 'jouw huis en een speeltuin', 'een bieb en een fietspad', 'een bushalte en een park']);
      const leeg = (mn, mx) => ({ ...c.grand(`Maak de kaart af. Teken ${start}.`, 'kaartleeg', [640, 270], () => D.kaartLeeg(c.no), { min: mn, max: mx }) });
      if (lv === 1) return [c.relie('Welk teken hoort erbij? Trek een lijn.', TEK, 4, { min: 66, max: 84, lw: 260, rw: 150, figMax: 78 }), leeg(230, 280)];
      if (lv === 2) return [c.relie('Welk teken hoort erbij? Trek een lijn.', TEK, 3, { min: 58, max: 70, lw: 260, rw: 150, figMax: 66 }), c.dessine(`Teken een kaart van ${c.un(['jouw straat', 'het schoolplein', 'de speeltuin', 'jouw eigen kamer', 'de straat van de school'])}.`, '', { min: 280, max: 380 })];
      return [kaart, c.S.ask('Lees de kaart. Kruis aan.', c.S.Q(w.kort, 1, c.ctx, c.key())), c.dessine('Teken jouw kaart. Zet er een legenda bij.', ['mijn kaart', 'legenda'], { min: 200, max: 300 })];
    } });

  P.push({ id: 'G1-661', replaces: true, per: 4, title: 'Zorgen voor het park', but: 'Vertellen wat mag in het park en wat je zelf kunt doen.',
    ins: ['Mag dat in het park? Kruis aan. Teken wat jij doet voor het park.', 'Mag dat in het park? Kruis aan. Waar hoort het afval? Kruis aan.', 'Lees. Wat kun je doen? Kruis aan. Schrijf een bordje voor het park.'],
    how: 'Ga met handschoenen en prikkers een halfuur zwerfafval rapen. Tel in de klas wat je vond en bedenk waar het vandaan kwam.',
    know: 'Een blikje ligt er na tientallen jaren nog. Dieren kunnen zich snijden aan glas of vastraken in plastic. In Nederland zit er statiegeld op flesjes en blikjes.',
    safe: 'Raap nooit glas, naalden of batterijen op: roep een volwassene. Was daarna je handen.',
    lv: (lv, c) => {
      const G = [['!prikker', 'afval prikken'], ['6:jette', 'afval in de bak gooien'], ['1:arrose', 'planten water geven'], ['!bankje', 'op het bankje zitten']], S = [['6:dechetparc', 'afval in het gras laten liggen'], ['!takbreken', 'takken van de boom breken'], ['!blikjesloot', 'een blikje in de sloot gooien']];
      const GFT = ['een klokhuis', 'een bananenschil', 'een aardappelschil'], PAP = ['een oude krant', 'een kartonnen doos', 'een oude tekening'], STA = ['een leeg blikje fris', 'een leeg waterflesje', 'een grote colafles'];
      const q = [['Er ligt een lege chipszak in het gras. Wat doe je?', 'Ik breng hem naar de afvalbak.', ['Ik schop hem in de sloot.', 'Ik duw hem onder het bankje.']], ['Er ligt gebroken glas bij de glijbaan. Wat doe je?', 'Ik raak het niet aan en roep een volwassene.', ['Ik raap het op met mijn hand.', 'Ik gooi er zand over.']], ['De afvalbak is vol. Wat doe je?', 'Ik neem mijn afval mee naar huis.', ['Ik leg het ernaast.', 'Ik gooi het in de struiken.']], ['Je hond poept op het gras. Wat doe je?', 'Ik ruim het op met een zakje.', ['Ik loop snel door.', 'Ik leg er een blad op.']]];
      const W = c.un(['Bij de vijver', 'Bij de speeltuin', 'Bij het bankje', 'Bij de bloemen', 'Op het grasveld']);
      if (lv === 1) return [c.vf('Mag dat in het park? Kruis aan.', G, S, 5, { labels: JN, min: 66, max: 84, figMax: 78 }), c.dessine('Teken wat jij doet voor het park.', '', { min: 150, max: 250 })];
      if (lv === 2) return [c.vf('Mag dat in het park? Kruis aan.', G, S, 3, { labels: JN, min: 58, max: 70 }), c.tri('Waar hoort het? Kruis aan.', ['groente en fruit', 'papier', 'statiegeld'], [GFT, PAP, STA], 5, { colW: 106, min: 44, max: 54, sizes: c.un([[2, 1, 2], [1, 2, 2], [2, 2, 1]]) })];
      return [c.q('Wat doe je? Kruis aan.', q, 3, { stack: true, max: 130 }), c.ecris(`Schrijf een bordje. ${W} staat:`, 3, '')];
    } });

  /* ================= 8. landschappen, werk, geld */
  const LAND = [['!l-duin', 'strand en duin'], ['!l-polder', 'de polder'], ['!l-rivier', 'de rivier'], ['!l-heuvel', 'de heuvels']];
  P.push({ id: 'G1-854', per: 2, title: 'Duin, polder, rivier, heuvel', but: 'Vier landschappen van Nederland herkennen en de woorden gebruiken.',
    ins: ['Wat zie je? Schrijf de letter. Teken hoe het er bij jou uitziet.', 'Welk landschap is het? Schrijf de letter. Lees en kruis aan.', 'Bij welk landschap hoort de zin? Kruis aan. Schrijf over het land bij jou.'],
    how: 'Bouw de vier landschappen in de zandtafel: duinen van droog zand, sloten met een vinger, een bochtige rivier met een dijk. Wijs ze aan op de kaart van Nederland.',
    know: 'Een polder is land met dijken eromheen, waar het water uit wordt gepompt. Veel polders liggen lager dan de zee. Het hoogste punt van het vasteland is de Vaalserberg in Zuid-Limburg: 322 meter. Bij hoog water mag een rivier over de uiterwaarden stromen.',
    lv: (lv, c) => {
      const L = c.melange(LAND), at = L.map(([f, t], i) => [f, t, 'ABCD'[i]]), pl = D.vier(K, 'Kijk naar de landschappen.', at.map(([f, , l]) => [f, l]), c.fig, lv === 1 ? 150 : 128);
      const T = [['Je loopt er door het zand naar zee.', 'De wind blaast het zand tot hoge bulten.', 'Er groeit helm, een soort taai gras.'], ['Het land is heel vlak, met rechte sloten.', 'Pompen of molens halen het water weg.', 'De koeien staan tussen de sloten.'], ['Er varen lange schepen langs.', 'Het water stroomt naar zee.', 'Een hoge brug gaat over het brede water.'], ['Je fietst omhoog en dan omlaag.', 'De weg gaat steil naar boven.', 'Boven kijk je ver over het dal.']];
      const vf = [['In een polder liggen sloten.', 'Het water in een rivier stroomt.', 'Duinen zijn van zand.', 'In Zuid-Limburg zijn heuvels.'], ['Een duin is van sneeuw.', 'Een polder is steil.', 'Een rivier staat stil.', 'Bij zee zijn geen duinen in Nederland.']];
      if (lv === 1) return [pl, c.lettres('Welke letter hoort erbij? Schrijf op.', at.map(([, t, l]) => [t, l]), { cols: 2, min: 46 }), c.dessine('Hoe ziet het er bij jou in de buurt uit? Teken.', '', { min: 90, max: 280 })];
      if (lv === 2) return [pl, c.lettres('Welke letter hoort erbij? Schrijf op.', at.map(([, t, l]) => [t, l]), { cols: 2, min: 42 }), c.vf('Klopt het? Kruis aan.', vf[0], vf[1], 4, { labels: ['klopt', 'klopt niet'], min: 42, max: 68 })];
      return [c.tri('Bij welk landschap hoort de zin? Kruis aan.', LAND.map(([f, t]) => [f, t.replace(/^de |strand en /, '').replace('heuvels', 'heuvel')]), T, 6, { colW: 84, min: 50, max: 60, sizes: c.un([[2, 2, 1, 1], [1, 2, 2, 1], [1, 1, 2, 2], [2, 1, 1, 2], [2, 1, 2, 1]]) }), c.ecris('Hoe ziet het land er bij jou uit? Vlak of hoog? Is er water?', 3, 'Bij ons')];
    } });

  P.push({ id: 'G1-660', replaces: true, per: 2, title: 'Werk dat bij de plek past', but: 'Uitleggen waarom mensen op een plek juist dat werk doen.',
    ins: ['Wie werkt waar? Trek een lijn. Teken werk in jouw buurt.', 'Wie werkt waar? Trek een lijn. Lees en kruis aan.', 'Lees. Waarom werkt iemand daar? Kruis aan. Schrijf over werk bij jou.'],
    how: 'Vraag: kan een visser midden in het bos werken? Waarom niet? Maak een rijtje van werk dat overal kan (juf, kapper) en werk dat bij een plek hoort (visser, boswachter).',
    know: 'Bollen groeien goed in de zandgrond achter de duinen. In de haven komen schepen, dus daar is veel werk met laden en lossen. Vrouwen en mannen doen al dit werk.',
    lv: (lv, c) => {
      const OPW = c.un(['visser', 'schipper', 'visser', 'schipper', 'visser']), NIET = OPW === 'visser' ? 'schipper' : 'visser';   // never both on one page: a schipper also sails at sea
      const A = [['!visser', 'de visser', '!l-zee', 'op zee', 'visser'], ['!boswachter', 'de boswachter', '6:reg-foret', 'in het bos', 'boswachter'], ['!bollenkweker', 'de bollenkweker', '!l-bollen', 'op het bollenveld', 'bollenkweker'], ['!schipper', 'de schipper', '!l-rivier', 'op de rivier', 'schipper'], ['!boer', 'de boer', '!l-polder', 'in de polder', 'boer']].filter((r) => r[4] !== NIET);
      const q = [['Waarom woont een visser vaak bij zee?', 'Zijn schip ligt in de haven.', ['Daar is het altijd lekker warm.', 'Daar zijn geen huizen.']], ['Waarom staan de koeien in de polder?', 'Er groeit veel gras.', ['Koeien kunnen goed zwemmen.', 'Het is er lekker warm.']], ['Waarom groeien er bollen achter de duinen?', 'De zandgrond is goed voor bollen.', ['Bollen houden van zout zeewater.', 'Er wonen daar weinig mensen.']], ['Waarom werkt een boswachter in het bos?', 'Hij zorgt voor de bomen.', ['Hij is graag buiten.', 'Hij zoekt paddenstoelen voor de winkel.']], ['Waarom vaart de schipper op de rivier?', 'Met een schip kun je veel vervoeren.', ['Op de weg mag je niet rijden.', 'Een schip gaat harder dan een auto.']]].filter((r) => !r[0].includes(NIET));
      if (lv === 1) return [c.relie('Wie werkt waar? Trek een lijn.', A, 4, { min: 78, max: 98, lw: 292, rw: 270, figMax: 82 }), c.dessine('Teken iemand die bij jou in de buurt werkt.', '', { min: 150, max: 250 })];
      if (lv === 2) return [c.relie('Wie werkt waar? Trek een lijn.', A, 4, { min: 64, max: 102, lw: 292, rw: 270, figMax: 82 }), c.q('Waarom? Kruis aan.', q, 1, { stack: true, max: 150 })];
      return [c.q('Waarom? Kruis aan.', q, 3, { stack: true, max: 134 }), c.ecris('Welk werk doen mensen bij jou in de buurt? Past het bij de plek?', 3, 'Bij ons')];
    } });

  const SAGE = [['!sta1', 'Een rijke vrouw woont in Stavoren.', 'rijke vrouw'], ['!sta2', 'De schipper brengt graan mee.', 'schip met graan'], ['!sta3', 'Boos laat zij het graan in zee gooien.', 'graan in zee'], ['!sta4', 'Haar ring komt terug in een vis.', 'ring in de vis'], ['!sta5', 'Zand houdt de schepen tegen. Zij wordt arm.', 'zand en arm']];
  P.push({ id: 'G2-907', per: 3, title: 'Het vrouwtje van Stavoren: een sage', but: 'Een sage navertellen en zeggen wat echt kan zijn en wat verzonnen is.',
    ins: ['Luister naar de sage. Schrijf 1 tot en met 5 bij de plaatjes.', 'Schrijf 1 tot en met 5. Lees en kruis het goede antwoord aan.', 'Lees de sage. Schrijf 1 tot en met 5. Echt of verzonnen? Kruis aan.'],
    how: 'Vertel de sage met een graankorrel en een ring in je hand. Laat de kinderen na het gooien van de ring raden wat er gebeurt.',
    know: 'Een sage is een oud verhaal over een echte plek, waarin dingen gebeuren die niet echt zijn. Stavoren in Friesland bestaat echt en was in de middeleeuwen een rijke handelsstad met een haven. Er staat nu een beeld van het vrouwtje.',
    lv: (lv, c) => {
      const T = ['Lang geleden woonde er in Stavoren een heel rijke vrouw. Ze wilde het mooiste van de wereld hebben.', 'Haar schipper zocht en zocht. Hij kwam terug met een schip vol graan. “Hier kun je brood van bakken voor iedereen”, zei hij.', 'De vrouw werd boos. “Gooi alles in zee!” Een oude man zei: “Straks heeft u zelf honger.”', 'Ze gooide haar ring in het water. “Pas als ik die terugzie, word ik arm!”', 'De volgende dag lag er een vis op haar bord. In de vis zat de ring.', 'In zee groeide het zand. Er kon geen schip meer in de haven. De rijke vrouw werd arm.'];
      const kort = ['Een rijke vrouw in Stavoren wil het mooiste van de wereld. Haar schipper brengt graan mee.', 'Ze wordt boos en laat het graan in zee gooien. Ze gooit ook haar ring weg. “Pas als ik die terugzie, word ik arm!”', 'De ring zit in een vis op haar bord. Zand sluit de haven af. Ze wordt arm.'];
      const q = [['Wat brengt de schipper mee?', 'graan', ['goud', 'zijde']], ['Wat doet de vrouw met het graan?', 'Ze laat het in zee gooien.', ['Ze bakt er brood van.', 'Ze geeft het aan de armen.']], ['Waar komt haar ring terug?', 'in een vis', ['op het strand', 'in het graan']], ['Waarom kunnen er geen schepen meer komen?', 'Er ligt zand voor de haven.', ['Het water is te koud.', 'Er is geen wind meer.']]];
      const vf = [['Stavoren is een stad in Friesland.', 'Stavoren had vroeger een haven.', 'Van graan maak je meel voor brood.'], ['Een zandbank groeide omdat de vrouw gemeen was.', 'De ring kwam precies in haar eigen vis terug.']];
      if (lv === 1) return { read: T, parts: [c.ordre('Luister. Schrijf 1 tot en met 5.', SAGE.map(([f, , s]) => [f, '', s]), { cols: 3, min: 150, max: 190, figMax: 116 }), c.dessine('Teken wat de vrouw had kunnen doen met het graan.', '', { min: 140, max: 240 })] };
      if (lv === 2) return { read: T, parts: [c.etapes('Wat gebeurt er eerst? Schrijf 1 tot en met 5.', SAGE, { min: 66, max: 92, figMax: 84 }), c.q('Lees en kruis aan.', q, 1)] };
      return { read: T, parts: [c.lis('Lees de sage.', kort), c.etapes('Schrijf 1 tot en met 5.', SAGE.map(([, , s]) => ['', s, s]), { min: 42, max: 46 }), c.vf('Echt of verzonnen? Kruis aan.', vf[0], vf[1], 2, { labels: ['echt', 'verzonnen'], min: 42 })] };
    } });

  P.push({ id: 'G1-666', replaces: true, per: 3, title: 'Iets maken of iets doen voor een ander?', but: 'Zeggen of iemand met zijn werk iets maakt of iets doet voor een ander.',
    ins: ['Iets maken of iets doen voor een ander? Kruis aan. Teken.', 'Maken of doen? Kruis aan. Wie maakt of kweekt wat? Trek een lijn.', 'Maken of doen? Kruis aan. Lees en kruis aan. Schrijf over werk.'],
    how: 'Vraag bij elk beroep: wat heb je in je hand als het klaar is? Een brood, een stoel? Dan is er iets gemaakt. Ben je geknipt, gebracht of beter geworden? Dan deed iemand iets voor jou.',
    know: 'Alles wat je koopt, is door mensen gemaakt of het is iets wat mensen voor je doen. Sommige mensen doen allebei: een kok maakt eten en brengt het soms ook naar je tafel.',
    lv: (lv, c) => {
      const M = [['occupations/baker', 'De bakker bakt brood.', 'bakker'], ['occupations/carpenter', 'De timmerman timmert een kast.', 'timmerman'], ['occupations/tailor', 'De kleermaker naait een jas.', 'kleermaker'], ['occupations/artist', 'De schilder schildert een portret.', 'schilder']], DO = [['!kapper', 'De kapper knipt je haar.', 'kapper'], ['!buschauffeur', 'De buschauffeur brengt je weg.', 'buschauffeur'], ['occupations/doctor', 'De dokter luistert naar je hart.', 'dokter'], ['occupations/mail_carrier', 'De postbode brengt de post.', 'postbode']];
      const R = [['occupations/baker', 'de bakker', 'bakery/bread', 'het brood', 'bakker'], ['occupations/carpenter', 'de timmerman', 'furniture/table', 'de tafel', 'timmerman'], ['occupations/tailor', 'de kleermaker', 'clothing/coat', 'de jas', 'kleermaker'], ['!bollenkweker', 'de bollenkweker', '!tulpenbos', 'de tulpen', 'bollenkweker']];
      const q = [['Je haar is te lang. Wie doet iets voor jou?', 'de kapper', ['de bakker', 'de timmerman']], ['Wat koop je bij de bakker?', 'iets wat hij heeft gemaakt', ['een busrit', 'een pleister']], ['De buschauffeur brengt je weg. Waar betaal je voor?', 'voor de rit', ['voor de hele bus', 'voor een brood']], ['Wat maakt een timmerman?', 'dingen van hout', ['pillen', 'taart']]];
      if (lv === 1) return [c.tri('Iets maken of iets doen? Kruis aan.', ['maken', 'doen'], [M, DO], 5, { colW: 104, min: 68, max: 86, sizes: c.no % 2 ? [3, 2] : [2, 3] }), c.dessine('Teken iets wat iemand voor jou heeft gedaan.', '', { min: 140, max: 240 })];
      if (lv === 2) return [c.tri('Iets maken of iets doen? Kruis aan.', ['maken', 'doen'], [M, DO], 4, { colW: 104, min: 60, max: 70, sizes: [2, 2] }), c.relie('Wie maakt of kweekt wat? Trek een lijn.', R, 3, { min: 62, max: 76, lw: 260, rw: 250, figMax: 70 })];
      return [c.tri('Iets maken of iets doen? Kruis aan.', ['maken', 'doen'], [M.map((x) => x[1]), DO.map((x) => x[1])], 4, { colW: 104, min: 42, max: 54, sizes: [2, 2] }), c.q('Lees en kruis aan.', q, 2), c.ecris('Wat wil jij later doen? Maak je iets of doe je iets?', 2, 'Ik wil')];
    } });

  P.push({ id: 'G1-855', per: 3, title: 'Hoeveel mensen maken één brood?', but: 'Vertellen welke mensen er nodig zijn voor een brood, van graan tot winkel.',
    ins: ['Wie werkt er aan het brood? Schrijf 1, 2, 3, 4. Teken jouw boterham.', 'Schrijf 1 tot en met 5. Wat gebeurt er met het graan? Kruis aan.', 'Schrijf 1 tot en met 5. Lees en kruis aan. Bedenk wie er nog meer helpt.'],
    how: 'Laat graankorrels fijnmalen tussen twee stenen. Zeef het meel en bak er samen broodjes van. Tel aan het eind alle mensen: ook wie de oven maakte.',
    know: 'Tarwe wordt in de zomer geoogst. De molenaar maalt de korrels tot meel; dat gebeurt nu meestal in een fabriek, soms nog in een windmolen. De keten kan ook anders lopen, bijvoorbeeld als de bakker zelf een winkel heeft.',
    lv: (lv, c) => {
      const S = [['!boer', 'De boer oogst het graan.', 'boer'], ['!molenaar', 'De molenaar maalt het graan tot meel.', 'molenaar'], ['occupations/baker', 'De bakker bakt er brood van.', 'bakker'], ['!vrachtwagen', 'De chauffeur brengt het brood naar de winkel.', 'chauffeur'], ['occupations/cashier', 'De kassière verkoopt het brood.', 'winkel']];
      const q = [['Wat maakt de molenaar?', 'meel', ['melk', 'boter']], ['Waar groeit graan?', 'op de akker', ['in de winkel', 'in de molen']], ['Wat doet de bakker met het meel?', 'Hij maakt er deeg van.', ['Hij brengt het naar de molen.', 'Hij geeft het aan de kippen.']], ['Wat gebeurt er als de boer niet oogst?', 'Dan is er geen graan voor meel.', ['Dan komt er meer brood.', 'Dan maalt de winkel zelf.']], ['Waar gaat het brood heen na de bakker?', 'naar de winkel', ['naar de molen', 'naar de akker']]];
      const vier = S.slice(0, 3).concat([S[c.no % 2 ? 4 : 3]]);
      if (lv === 1) return [c.ordre('Wie werkt eerst aan het brood? Schrijf 1, 2, 3, 4.', vier.map(([f, , s]) => [f, '', s]), { cols: 4, min: 170, max: 210, figMax: 134 }), c.dessine(c.un(['Teken jouw lekkerste boterham.', 'Teken wat jij op je brood doet.', 'Teken een brood met een gek gezicht.', 'Teken je broodtrommel.', 'Teken jezelf met een boterham.']), '', { min: 220, max: 340 })];
      if (lv === 2) return [c.etapes('Van graan tot brood. Schrijf 1 tot en met 5.', S, { min: 66, max: 92, figMax: 84 }), c.q('Lees en kruis aan.', q, 1)];
      return [c.etapes('Van graan tot brood. Schrijf 1 tot en met 5.', S.map(([, t, s]) => ['', t, s]), { min: 42, max: 58 }), c.q('Lees en kruis aan.', q, 1), c.ecris('Wie helpt er nog meer mee aan het brood?', 2, 'Ook')];
    } });

  P.push({ id: 'G1-667', replaces: true, per: 3, title: 'Werken voor geld, helpen als vrijwilliger', but: 'Het verschil uitleggen tussen betaald werk en vrijwilligerswerk.',
    ins: ['Krijgt hij of zij geld voor dit werk? Luister en kruis aan. Teken.', 'Betaald werk of vrijwilliger? Lees en kruis aan. Klopt het? Kruis aan.', 'Betaald werk of vrijwilliger? Kruis aan. Klopt het? Schrijf op waarom.'],
    how: 'Lees de zinnen voor: daarin staat of iemand geld krijgt. Aan een plaatje kun je dat niet zien. Vraag wie er een vrijwilliger kent.',
    know: 'Met geld van je werk betaal je je huis en je eten. Een vrijwilliger werkt zonder loon, omdat hij het fijn of belangrijk vindt. Thuis zorgen voor kinderen of voor oma is ook werk, zonder loon.',
    lv: (lv, c) => {
      const B = [['occupations/teacher', 'De juf krijgt elke maand loon.', 'de juf'], ['!buschauffeur', 'De chauffeur verdient geld met rijden.', 'de chauffeur'], ['occupations/cashier', 'De kassière krijgt loon van de winkel.', 'de kassière'], ['occupations/nurse', 'De verpleegkundige krijgt loon van het ziekenhuis.', 'de verpleegkundige']], V = [['!trainer', 'Joop traint ons team. Hij krijgt er geen geld voor.', 'Joop'], ['!voorleesoma', 'Oma Ans leest voor op school. Zij doet het gratis.', 'oma Ans'], ['!prikker', 'Noor raapt afval in het park. Zij krijgt er geen geld voor.', 'Noor'], ['1:distribue', 'Ali deelt eten uit bij de voedselbank. Hij doet het gratis.', 'Ali']];
      const vf = [['Een vrijwilliger helpt zonder loon.', 'Met loon betaal je je eten en je huis.', 'Iemand kan werken en ook vrijwilliger zijn.'], ['Een vrijwilliger verdient het meest.', 'Een vrijwilliger krijgt veel geld.', 'Helpen zonder geld is geen echt werk.']];
      if (lv === 1) return [c.tri('Krijgt hij of zij geld voor dit werk? Kruis aan.', ['wel geld', 'geen geld'], [B, V], 5, { colW: 96, min: 66, max: 84, sizes: c.no % 2 ? [3, 2] : [2, 3] }), c.dessine('Teken hoe jij iemand helpt, zomaar.', '', { min: 130, max: 230 })];
      if (lv === 2) return [c.tri('Betaald werk of vrijwilliger? Kruis aan.', ['betaald', 'vrijwilliger'], [B, V], 4, { colW: 100, min: 62, max: 88, sizes: [2, 2] }), c.vf('Klopt het? Kruis aan.', vf[0], vf[1], 3, { labels: ['klopt', 'klopt niet'], min: 44, max: 56 })];
      return [c.tri('Betaald werk of vrijwilliger? Kruis aan.', ['betaald', 'vrijwilliger'], [B.map((x) => x[1]), V.map((x) => x[1])], 4, { colW: 100, min: 46, max: 56, sizes: [2, 2] }), c.vf('Klopt het? Kruis aan.', vf[0], vf[1], 2, { labels: ['klopt', 'klopt niet'], min: 42, max: 50 }), c.ecris('Waarom helpt iemand zonder dat hij geld krijgt?', 2, 'Omdat'), c.ecris('Welk vrijwilligerswerk zou jij willen doen?', 1, 'Ik zou')];
    } });

  const WAAR = [['meloen', 'fruits/watermelon', 'de meloen', [3, 4, 5]], ['kaas', '!kaas', 'de kaas', [6, 7, 8, 9]], ['haring', '!haring', 'de haring', [3, 4]], ['bloemen', '!tulpenbos', 'de bloemen', [5, 6, 7]], ['ananas', 'fruits/pineapple', 'de ananas', [2, 3]], ['brood', 'bakery/bread', 'het brood', [3, 4]]];
  P.push({ id: 'G2-905', per: 3, title: 'Op de markt: prijzen in euro’s', but: 'Prijzen lezen, vergelijken en optellen op de markt.',
    ins: ['Lees de prijs. Wat kost het? Schrijf het getal. Wat is het duurst?', 'Lees de prijzen. Kruis aan. Reken uit wat je samen betaalt.', 'Reken uit wat je betaalt en wat je terugkrijgt. Kruis aan.'],
    how: 'Speel markt in de klas met kistjes, prijskaartjes en speelgeld. Laat de koper eerst zeggen wat hij wil en daarna gepast betalen.',
    know: 'De prijzen zijn voorbeelden; op de echte markt verschillen ze per week. Duur betekent: je betaalt veel euro’s. Het duurste is niet altijd het grootste of het beste.',
    lv: (lv, c) => {
      const n = lv === 1 ? 4 : 5, rot5 = c.no - 1; let L = WAAR.map((w, i) => [...w, w[3][(rot5 + i) % w[3].length]]); L = c.melange(L); const uit = [], ps = new Set(); for (const w of L) { const p = w[3].find((v) => !ps.has(v) && (v === w[4] || !w[3].includes(w[4]) || ps.has(w[4]))) || (w[3].find((v) => !ps.has(v))); if (p && uit.length < n) { ps.add(p); uit.push({ f: w[1], t: w[2], p }); } }
      const markt = { ...c.art('Op de markt.', () => D.markt(uit.map((x) => [x.f, x.t, x.p]), c.fig), { min: 158, max: 158, words: uit.map((x) => x.t + ' ' + x.p) }), plain: true };
      const S2 = [...uit].sort((a, b) => a.p - b.p), duur = S2[S2.length - 1], goed = S2[0], mid = S2[1], T = (x) => x.t, E = (p) => `${p} euro`;
      const Q = [{ q: 'Wat is het duurst?', a: T(duur), w: [T(goed), T(mid)] }, { q: 'Wat is het goedkoopst?', a: T(goed), w: [T(duur), T(mid)] }, { q: `Je hebt ${mid.p} euro. Wat kun je niet kopen?`, a: T(duur), w: [T(goed), T(mid)] }];
      const paar = [[0, 1], [2, 3], [1, 2], [0, 3]].filter(([a, b]) => uit[a].p + uit[b].p <= 20);
      if (lv === 1) return [markt, c.mots('Wat kost het? Schrijf het getal.', uit.map((x) => [x.f, `${x.t[0].toUpperCase() + x.t.slice(1)} kosten … euro.`.replace(/^(De kaas|De haring|Het brood|De meloen|De ananas) kosten/, '$1 kost'), String(x.p)]), 4, { nobank: true, fixe: true, min: 60, max: 76 }), c.S.ask('Kruis aan.', c.S.Q(Q.slice(0, 2), 1, c.ctx, c.key()))];
      if (lv === 2) return [markt, c.S.ask('Lees de prijzen. Kruis aan.', c.S.Q(Q, 2, c.ctx, c.key())), c.mots('Reken uit wat je samen betaalt.', paar.slice(0, 3).map(([a, b]) => ['', `${uit[a].t} en ${uit[b].t}: … euro`, String(uit[a].p + uit[b].p)]), 3, { nobank: true, fixe: true, min: 50, max: 62 })];
      const terug = [[duur, 10], [mid, 10], [goed, 5]].filter(([x, b]) => x.p < b);
      return [markt, c.mots('Wat betaal je samen?', paar.slice(0, 2).map(([a, b]) => ['', `${uit[a].t} en ${uit[b].t}: … euro`, String(uit[a].p + uit[b].p)]), 2, { nobank: true, fixe: true, min: 48 }), c.mots('Wat krijg je terug?', terug.map(([x, b]) => ['', `Je koopt ${x.t} en betaalt met ${b} euro. Terug: … euro`, String(b - x.p)]).slice(0, 2), 2, { nobank: true, fixe: true, min: 48 }), c.S.ask('Lees en kruis aan.', c.S.Q([{ q: 'De nectarines kosten € 2,50. Hoeveel is dat?', a: 'twee euro en vijftig cent', w: ['twintig euro en vijf cent', 'vijf euro en twee cent'] }, { q: 'Een bos rozen kost € 4,50. Hoeveel is dat?', a: 'vier euro en vijftig cent', w: ['vijfenveertig euro', 'vijf euro en vier cent'] }, { q: 'Een zakje noten kost € 3,50. Hoeveel is dat?', a: 'drie euro en vijftig cent', w: ['vijfendertig euro', 'vijf euro en drie cent'] }], 1, c.ctx, c.key(), 0), { stack: true })];
    } });

  P.push({ id: 'G2-914', per: 3, title: 'Goed kiezen: wat hebben we nodig?', but: 'Zeggen wat je nodig hebt en wat je alleen graag wilt hebben.',
    ins: ['Heb je dit echt nodig? Kruis aan. Teken iets wat jij graag wilt.', 'Nodig of leuk om te hebben? Kruis aan. Wat koop je? Kruis aan.', 'Lees. Wat koop je eerst? Kruis aan. Kies zelf en schrijf waarom.'],
    how: 'Leg plaatjes in twee hoepels: nodig en leuk om te hebben. Bij twijfel praten: een fiets is voor de een leuk en voor de ander nodig om op school te komen.',
    know: 'Iedereen heeft eten, water, kleren, een huis, slaap en zorg nodig. Niet elk gezin kan alles kopen wat het graag wil; praat daar gewoon over, zonder te vergelijken.',
    lv: (lv, c) => {
      const N = [['o:glasvatten', 'water'], ['bakery/bread', 'brood'], ['winter/coat', 'een warme jas in de winter'], ['furniture/bed', 'een bed'], ['6:medicament', 'medicijnen als je ziek bent']], L = [['toys/robot', 'een robot'], ['toys/balloon', 'een ballon'], ['desserts and sweets/ice_cream', 'een ijsje'], ['toys/kite', 'een vlieger'], ['desserts and sweets/lollipop', 'een lolly']];
      const q = [['Er is geld voor één ding. Het regent en je krijgt natte voeten. Wat koop je?', 'nieuwe laarzen', ['een vlieger', 'stickers']], ['Je gaat morgen kamperen. Er is nog niets te eten. Wat koop je eerst?', 'brood en kaas', ['een ballon', 'een spel']], ['Je hebt al drie ballen. Je ziet nog een mooie. Wat is slim?', 'Ik speel met de ballen die ik heb.', ['Ik koop er nog twee.', 'Ik gooi mijn oude ballen weg.']], ['Je zusje is ziek. Papa heeft tien euro. Wat koopt hij eerst?', 'haar medicijn', ['een puzzel', 'snoep']]];
      const paar = c.un([['een muts', 'een zak snoep'], ['een schrift', 'een glitterpen'], ['een fietslamp', 'een bel met een draak'], ['een regenjas', 'een zonnebril met sterren'], ['een tandenborstel', 'een speelgoedauto']]);
      if (lv === 1) return [c.vf('Heeft iedereen dit nodig? Kruis aan.', N, L, 5, { labels: JN, min: 62, max: 80 }), c.dessine('Teken iets wat jij graag wilt hebben.', '', { min: 160, max: 270 })];
      if (lv === 2) return [c.tri('Nodig of leuk om te hebben? Kruis aan.', ['nodig', 'leuk om te hebben'], [N, L], 5, { colW: 118, min: 60, max: 76, sizes: c.no % 2 ? [3, 2] : [2, 3] }), c.q('Lees en kruis aan.', q, 1, { stack: true })];
      return [c.q('Lees en kruis aan.', q, 3, { stack: true, max: 150 }), c.ecris(`Je mag één ding kopen: ${paar[0]} of ${paar[1]}. Wat kies je? Waarom?`, 2, 'Ik kies')];
    } });

  P.push({ id: 'G2-915', per: 3, title: 'Sparen voor iets groots', but: 'Uitrekenen hoeveel weken je spaart voor iets wat meer kost.',
    ins: ['Kleur voor elke euro in de pot een vakje. Hoeveel nog? Schrijf op.', 'Hoeveel euro na elke week? Schrijf op. Lees en kruis aan.', 'Reken uit hoeveel weken je spaart. Schrijf een plan voor jezelf.'],
    how: 'Speel sparen met een pot en fiches: elke dag komt er een of twee bij. Teken op het bord hoe de balk groeit.',
    know: 'Sparen is geld bewaren voor later. Niet elk kind krijgt zakgeld; sparen kan ook met punten, knikkers of lege flessen voor het statiegeld.',
    lv: (lv, c) => {
      const X = c.un([['een step', 'vehicles/scooter', 20, 2, 12], ['een vlieger', 'toys/kite', 12, 2, 7], ['een bal', 'toys/ball', 15, 3, 9], ['een puzzel', '!puzzel', 10, 2, 6], ['een knuffel', 'toys/teddy_bear', 16, 4, 11]]), [wat, f, prijs, per, nu] = X, wk = prijs / per, Aap = wat;
      if (lv === 1) return [D.spaar(K, `Je wilt ${wat} kopen voor ${prijs} euro.`, f, c.fig, prijs, nu), c.mots('Kijk in de pot. Schrijf het getal.', [['', 'In de pot zit … euro.', String(nu)], ['', `${wat[0].toUpperCase() + wat.slice(1)} kost … euro.`, String(prijs)], ['', 'Er moet nog … euro bij.', String(prijs - nu)]], 3, { nobank: true, fixe: true, min: 48, max: 60 }), c.dessine('Waar wil jij voor sparen? Teken.', '', { min: 110, max: 220 })];
      const N = ['week 1', 'week 2', 'week 3', 'week 4'];
      const rij = c.mots(`Je spaart ${per} euro per week. Hoeveel heb je na elke week?`, N.map((t, i) => ['', `${t}: … euro`, String(per * (i + 1))]), 4, { cols: 2, nobank: true, fixe: true, min: 46, max: 56 });
      const Q = [{ q: `Je wilt ${wat} van ${prijs} euro. Hoeveel weken spaar je?`, a: `${wk} weken`, w: [`${wk - 1} weken`, `${wk + 2} weken`] }], q = [['Je spaart, maar je ziet een ijsje. Wat gebeurt er als je het koopt?', 'Dan duurt het sparen langer.', ['Dan ben je eerder klaar.', 'Dan wordt de pot voller.']], ['Waar bewaar je spaargeld goed?', 'in een spaarpot of op de bank', ['in een la op school', 'in je open jaszak']], ['Hoe kun je meer sparen?', 'lege flessen inleveren voor statiegeld', ['geld uit mama’s tas pakken', 'alles meteen uitgeven']]];
      if (lv === 2) return [D.spaar(K, `Je wilt ${wat} kopen voor ${prijs} euro.`, f, c.fig, prijs, per), rij, c.S.ask('Kruis aan.', c.S.Q(Q, 1, c.ctx, c.key())), c.q('Lees en kruis aan.', q, 1, { stack: true })];
      return [rij, c.mots('Reken uit.', [['', `Je wilt ${wat} van ${prijs} euro. Je spaart … weken.`, String(wk)], ['', `Je hebt al ${nu} euro. Er moet nog … euro bij.`, String(prijs - nu)]], 2, { nobank: true, fixe: true, min: 50, max: 60 }), c.q('Lees en kruis aan.', q, 1, { stack: true }), c.ecris('Waar wil jij voor sparen? Wat is je plan?', 3, 'Ik spaar voor')];
    } });

  /* ================= 9. de wereld */
  P.push({ id: 'G1-846', per: 3, title: 'Overal nodig: eten, een huis, water', but: 'Vertellen wat kinderen overal nodig hebben en hoe dat kan verschillen.',
    ins: ['Wat heeft een kind overal nodig? Kruis aan. Teken jouw huis.', 'Lees over drie kinderen. Wie is het? Kruis aan.', 'Lees over drie kinderen. Kruis aan. Wat is hetzelfde? Schrijf over jezelf.'],
    how: 'Zoek de drie landen op de wereldbol. Vraag steeds eerst: wat is hetzelfde als bij jou? Kinderen met familie in een ander land mogen vertellen, maar hoeven niet.',
    know: 'De drie kinderen zijn verzonnen. In elk land wonen mensen in flats, in rijtjeshuizen en in vrijstaande huizen, in de stad en op het platteland. Eén kind staat nooit voor een heel land.',
    lv: (lv, c) => {
      const G = [['o:glasvatten', 'schoon water'], ['bakery/bread', 'eten'], ['!rijtjeshuis', 'een huis'], ['clothing/shirt', 'kleren'], ['k:kram', 'iemand die voor je zorgt'], ['k:sover', 'slaap']], N = [['toys/robot', 'een robot'], ['desserts and sweets/lollipop', 'een lolly'], ['vehicles/race_car', 'een raceauto']];
      const T = ['Bo woont in Nederland, in een rijtjeshuis in Zwolle. Ze eet ’s avonds vaak aardappels of pasta. Water komt uit de kraan.', 'Jairo woont in Suriname, in een huis in Paramaribo. Hij eet graag roti. Water komt uit de kraan. Het is er het hele jaar warm.', 'Elif woont in Turkije, in een flat in Ankara. Ze eet graag soep met brood. In de winter kan er sneeuw liggen.'];
      const q = [['Wie woont in een flat?', 'Elif', ['Bo', 'Jairo']], ['Waar is het het hele jaar warm?', 'bij Jairo', ['bij Bo', 'bij Elif']], ['Wie woont in Zwolle?', 'Bo', ['Jairo', 'Elif']], ['Wat hebben alle drie de kinderen?', 'een huis en eten', ['een flat', 'sneeuw']], ['Wie eet graag roti?', 'Jairo', ['Elif', 'Bo']]];
      if (lv === 1) return [c.coche('Wat heeft elk kind nodig, waar het ook woont? Kruis vier dingen aan.', G, N, 4, 2, { cols: 3, min: 118, max: 146 }), c.dessine('Teken jouw huis en wie daar woont.', '', { min: 190, max: 320 })];
      if (lv === 2) return [c.lis('Lees over Bo, Jairo en Elif.', T), c.q('Lees en kruis aan.', q, 4)];
      return [c.lis('Lees over Bo, Jairo en Elif.', T), c.q('Lees en kruis aan.', q, 3), c.ecris('Waar woon jij? Wat eet jij graag? Is het er warm of koud?', 3, 'Ik woon')];
    } });

  P.push({ id: 'K-779', per: 3, title: 'Lepel, stokjes of je hand: zo eet je', but: 'Vertellen waarmee mensen eten en dat elke manier netjes kan zijn.',
    ins: ['Waarmee eten ze? Trek een lijn. Teken wat jij graag eet.', 'Waarmee eet je dit handig? Kruis aan. Is dat aardig? Kruis aan.', 'Lees en kruis aan. Is dat aardig? Kruis aan. Schrijf over eten bij jou thuis.'],
    how: 'Laat de kinderen met stokjes kurken of watjes optillen. Vertel erbij: dit is niet makkelijk, wie het elke dag doet, kan het heel goed.',
    know: 'Roti eet je vaak met je hand: je pakt groente en kip met een stukje van de platte pannenkoek. In China, Japan en Vietnam eten veel mensen met stokjes. Ook wij eten van alles met de hand: brood, frietjes, fruit. Vraag wat een kind thuis eet, maar laat nooit iets “raar” noemen.',
    lv: (lv, c) => {
      const A = [['!roti', 'roti', 'o:fingrar', 'met je hand', 'roti'], ['o:nudlar', 'noedels', 'o:pinnar', 'met stokjes', 'noedels'], ['su/suppe', 'soep', 'o:sked', 'met een lepel', 'soep'], ['su/spaghetti', 'pasta', 'o:gaffel', 'met een vork', 'pasta']];
      const L = ['soep', 'yoghurt', 'pap'], H = ['een appel', 'een boterham', 'roti'], V = ['aardappels', 'pasta', 'broccoli'];
      const vf = [['“Wat eet jij? Mag ik eens kijken?”', '“Dat ken ik niet. Hoe smaakt het?”', '“Wil jij leren hoe je met stokjes eet?”', '“Nee, dank je. Ik lust het niet.”'], ['“Bah, wat stinkt dat!”', '“Met je hand eten is vies.”', '“Zo eet je toch niet, gek!”', '“Jouw eten is raar.”']];
      const q = [['Jip eet noedels met stokjes. Waarom kan hij dat zo goed?', 'Hij heeft veel geoefend.', ['Zijn stokjes plakken een beetje.', 'Noedels zijn plat.']], ['Je gaat eten zonder bestek. Wat doe je eerst?', 'mijn handen wassen', ['mijn mond afvegen', 'vast een hap nemen']], ['Je weet niet hoe je iets eet. Wat doe je?', 'Ik kijk en vraag hoe het moet.', ['Ik zeg dat het vies is.', 'Ik loop van tafel.']], ['Waarmee eet jij een banaan?', 'met mijn hand', ['met een soeplepel', 'met een rietje']]];
      if (lv === 1) return [c.relie('Waarmee eten ze dit vaak? Trek een lijn.', A, 4, { min: 78, max: 98, lw: 240, rw: 270, figMax: 88 }), c.dessine('Teken jouw lievelingseten en waarmee je het eet.', '', { min: 150, max: 250 })];
      if (lv === 2) return [c.tri('Waarmee eet je het handigst? Kruis aan.', [['o:sked', 'lepel'], ['o:gaffel', 'vork'], ['o:fingrar', 'hand']], [L, V, H], 5, { colW: 104, min: 44, max: 54, sizes: c.un([[2, 1, 2], [1, 2, 2], [2, 2, 1]]) }), c.vf('Is het aardig om dit te zeggen? Kruis aan.', vf[0], vf[1], 4, { labels: JN, min: 44, max: 56 })];
      return [c.q('Lees en kruis aan.', q, 2, { stack: true }), c.vf('Is het aardig om dit te zeggen? Kruis aan.', vf[0], vf[1], 3, { labels: JN, min: 42, max: 52 }), c.ecris('Wat eten jullie thuis graag? Waarmee eet je het?', 2, 'Wij eten')];
    } });

  P.push({ id: 'K-724', replaces: true, per: 3, title: 'Warme plek, koude plek', but: 'Vertellen hoe het leven is op een warme plek en op een koude plek.',
    ins: ['Hoort het bij een warme of bij een koude plek? Kruis aan. Teken.', 'Warme of koude plek? Kruis aan. Waarom is dat handig? Kruis aan.', 'Lees en kruis aan. Klopt het? Kruis aan. Schrijf waar jij wilt wonen.'],
    how: 'Pak samen een koffer in voor de woestijn en een voor het ijs. Bespreek bij elk ding waarom het meegaat. Wijs op de wereldbol de evenaar en de polen aan.',
    know: 'IJsberen leven op het ijs in het noorden, pinguïns in het zuiden. In het wild komen ze elkaar niet tegen. Een dromedaris heeft één bult, een kameel twee. In de woestijn is het overdag heet en ’s nachts vaak koud. Mensen wonen ook daar in gewone huizen.',
    lv: (lv, c) => {
      const W = [['zoo animals/camel', 'een dromedaris', 'dromedaris'], ['tree/palm', 'een palmboom', 'palm'], ['6:reg-desert', 'zand en veel zon', 'woestijn'], ['!cactus', 'een hoge cactus', 'cactus']], Z = [['winter/polar_bear', 'een ijsbeer', 'ijsbeer'], ['winter/penguin', 'een pinguïn', 'pinguïn'], ['6:reg-banquise', 'ijs en sneeuw', 'ijs'], ['!walrus', 'een walrus', 'walrus']];
      const q = [['Waarom heeft een ijsbeer een dikke vacht?', 'Dan blijft hij warm.', ['Dan is hij snel nat.', 'Dan ziet hij beter.']], ['Waarom draag je in de woestijn dunne, lange kleren?', 'tegen de zon', ['tegen de regen', 'tegen de sneeuw']], ['Wat neem je mee naar het ijs?', 'een dikke jas en wanten', ['een zwembroek', 'slippers']], ['Waarom drink je veel op een warme plek?', 'Omdat je zweet.', ['Er is daar meer water.', 'Je krijgt dan minder honger.']]];
      const vf = [['In de woestijn valt weinig regen.', 'Op het ijs is het koud.', 'Mensen wonen op warme en op koude plekken.'], ['Een ijsbeer woont in de woestijn.', 'In de woestijn heb je een slee nodig.', 'Op warme plekken heb je geen water nodig.']];
      if (lv === 1) return [c.tri('Warm of koud? Kruis aan.', ['warme plek', 'koude plek'], [W, Z], 6, { colW: 100, min: 62, max: 78, sizes: [3, 3] }), c.dessine('Teken jezelf op een koude plek. Wat trek je aan?', '', { min: 120, max: 210 })];
      if (lv === 2) return [c.tri('Warm of koud? Kruis aan.', ['warme plek', 'koude plek'], [W, Z], 4, { colW: 100, min: 58, max: 68, sizes: [2, 2] }), c.q('Lees en kruis aan.', q, 2)];
      return [c.q('Lees en kruis aan.', q, 1), c.vf('Klopt het? Kruis aan.', vf[0], vf[1], 4, { labels: ['klopt', 'klopt niet'], min: 42, max: 60 }), c.ecris('Waar zou jij liever wonen: op een warme of een koude plek? Waarom?', 3, 'Ik woon liever')];
    } });

  P.push({ id: 'G1-935', slug: 'netherlands-on-the-map-first-map', type: 'maps', point: '1:nederland-on-the-map', strand: 'Social Studies', skillEn: 'Find the Netherlands, the sea, the neighbouring countries and one’s own place on a map.',
    en: ['The Netherlands on the Map', 'Colour land and sea. Put a dot where you live. Listen and tick.', 'Read the map. Write the number of the sea and the neighbours. Tick.', 'Read the map. Write the numbers. What is right? Tick.'],
    per: 2, title: 'Nederland op de kaart', but: 'Nederland, de zee, de buurlanden en je eigen plek op de kaart vinden.',
    ins: ['Kleur de zee blauw en Nederland groen. Zet een stip. Luister en kruis aan.', 'Zoek op de kaart. Schrijf het cijfer. Zet een stip. Lees en kruis aan.', 'Zoek op de kaart. Schrijf het cijfer. Klopt het? Kruis aan.'],
    how: 'Leg een grote kaart van Nederland op de grond, met het noorden naar het noorden. Laat elk kind gaan staan waar het woont, waar opa en oma wonen of waar het op vakantie was.',
    know: 'Bovenaan de kaart is het noorden. Nederland ligt aan de Noordzee en grenst aan Duitsland in het oosten en België in het zuiden. Het blauwe water binnenin is het IJsselmeer. Deze kaart is eenvoudig gemaakt: kleine eilanden en rivieren staan er niet op. Wijs het kind de goede plek van de stip.',
    lv: (lv, c) => {
      const A = lv === 3 ? ['Duitsland', 'België', 'de Noordzee', 'Amsterdam', 'een eiland'] : ['Duitsland', 'België', 'de Noordzee'], O = c.melange(A), nr = Object.fromEntries(O.map((x, i) => [x, i + 1]));
      const kaart = (mn, mx, h) => ({ ...c.grand(h, 'nlkaart', [440, 400], () => D.nlkaart(lv === 1 ? {} : nr, lv === 1), { min: mn, max: mx, words: O }), ...(lv === 1 ? { key: 'Nederland groen, de zee en het IJsselmeer blauw; de stip op de eigen woonplaats' } : { plain: true }) });
      const cijfer = c.lettres('Welk cijfer is het? Schrijf op.', A.map((t) => [t, String(nr[t])]), { cols: lv === 3 ? 3 : 3, min: 42 });
      const Q = [['Welk land ligt rechts van Nederland op de kaart?', 'Duitsland', ['België', 'Frankrijk']], ['Welk land ligt onder Nederland op de kaart?', 'België', ['Duitsland', 'Denemarken']], ['Wat ligt links van Nederland op de kaart?', 'de zee', ['Duitsland', 'België']]];
      const vf = [['Nederland ligt aan zee.', 'België is een buurland.', 'Duitsland is een buurland.', 'Amsterdam ligt in Nederland.', 'De Waddeneilanden staan bovenaan.'], ['Rondom Nederland is zee.', 'Amsterdam ligt in Duitsland.', 'België ligt boven Nederland.', 'Nederland is een eiland.', 'Turkije is een buurland.']];
      if (lv === 1) return [kaart(380, 430, 'Kleur de zee blauw en Nederland groen. Zet een stip waar jij woont.'), c.vf('Luister. Klopt het? Kruis aan.', vf[0], vf[1], 2, { labels: ['klopt', 'klopt niet'], min: 42, max: 52 }), c.ecris('Hier woon ik:', 1, '')];
      if (lv === 2) return [kaart(350, 400, 'De kaart. Zet een stip waar jij woont.'), cijfer, c.q('Lees de kaart. Kruis aan.', Q, 1)];
      return [kaart(310, 340, 'De kaart. Zet een stip waar jij woont.'), cijfer, c.vf('Klopt het? Kruis aan.', vf[0], vf[1], 3, { labels: ['klopt', 'klopt niet'], min: 42, max: 48 })];
    } });
  return P;
};
