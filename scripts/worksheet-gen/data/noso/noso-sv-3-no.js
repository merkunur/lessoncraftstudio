/** Bank of Batch NOSO-3 (no), read by types/_shared/noso-sv-3-no.js: Swedish NO, teknik and energi, åk 3 (2026-12-21).
 *  A figure: P library picture, A page drawing, Y drawn in code (n3-… in the mode file). [text, true/false] = a statement. */
'use strict';
const P = (pic) => ({ pic });
const A = (art) => ({ art });
const Y = (sym) => ({ sym });

/* drawings of batch 3 (theme sachunterricht) */
const SKRADDARE = A('skraddare'), RYGGSIM = A('ryggsimmare'), TROLLARV = A('trollslandelarv'), NATTLARV = A('nattslandelarv'),
  IGEL = A('igel'), GRODYNGEL = A('grodyngel'), VATTENLOPPA = A('vattenloppa'), DAMMSNACKA = A('dammsnacka'),
  ABBORRE = A('abborre'), GADDA = A('gadda'), BLASTANG = A('blastang'), BLAMUSSLA = A('blamussla'), TANGLAKE = A('tanglake'), STRANDKRABBA = A('strandkrabba');

module.exports = {
  /* ---------------------------------------------------------------- G3-215 Skelettet och musklerna */
  // points on body parts/skeleton in % of its box: badge x, y, target x, y (the target lies on the bone)
  BEN: [
    { text: 'skallen', p: [84, 8, 57.5, 8] }, { text: 'revbenen', p: [84, 27, 56, 35] }, { text: 'ryggraden', p: [16, 40, 51.5, 44.5] },
    { text: 'bäckenet', p: [84, 56, 57, 50.5] }, { text: 'lårbenet', p: [16, 66, 44.3, 66] },
  ],
  BEN_SKYDDAR: [['skallen', 'hjärnan'], ['revbenen', 'hjärtat och lungorna'], ['ryggraden', 'ryggmärgen']],
  MUSKEL_FRAGOR: [
    { q: 'Armen böjs. Vilken muskel drar?', opts: ['biceps', 'triceps'], right: 0, bojd: true },
    { q: 'Armen sträcks. Vilken muskel drar?', opts: ['biceps', 'triceps'], right: 1, bojd: false },
  ],
  SKELETT_SANT: [
    ['En muskel kan dra, men den kan inte knuffa.', true], ['Lårbenet är kroppens längsta ben.', true], ['Ett brutet ben kan växa ihop igen.', true], ['En vuxen har ungefär 200 ben i kroppen.', true], ['Många muskler sitter fast i skelettet.', true],
    ['Skelettet är mjukt som gummi.', false], ['Ryggraden är ett enda långt ben.', false], ['Du har muskler bara i armarna.', false], ['Det finns inga ben i handen.', false], ['Skelettet slutar växa när man är fem år.', false],
  ],

  /* ---------------------------------------------------------------- G3-216 Hjärtat och pulsen */
  PULS_FRAGOR: [
    { q: 'Vad gör hjärtat?', opts: ['Det pumpar runt blodet.', 'Det tar in luft.', 'Det smälter maten.'], right: 0 },
    { q: 'Vad gör lungorna?', opts: ['De tar in syre från luften.', 'De pumpar runt blodet.', 'De böjer armarna.'], right: 0 },
  ],
  BLODETS_VAG: ['Blodet hämtar syre i lungorna.', 'Blodet med syre kommer till hjärtat.', 'Hjärtat pumpar ut blodet i kroppen.', 'Musklerna får syre från blodet.'],
  PULS_SANT: [
    ['Hjärtat är en muskel.', true], ['Hjärtat slår även när du sover.', true], ['Du kan känna pulsen på handleden.', true], ['Syret kommer in i blodet i lungorna.', true], ['Hjärtat är ungefär lika stort som din knutna hand.', true],
    ['Blodet står stilla när du sitter.', false], ['Bara vuxna har puls.', false], ['Hjärtat sitter i magen.', false], ['Hjärtat är ett ben i skelettet.', false], ['Du känner pulsen bäst i håret.', false],
  ],

  /* ---------------------------------------------------------------- G3-217 Matens väg */
  ORGAN: ['munnen', 'matstrupen', 'magsäcken', 'tunntarmen', 'tjocktarmen'],
  ORGAN_GOR: [
    ['munnen', 'Tänderna tuggar maten i små bitar.'], ['matstrupen', 'Maten trycks neråt när du har svalt.'], ['magsäcken', 'Maten blandas med sur magsaft.'],
    ['tunntarmen', 'Kroppen tar upp näring ur maten.'], ['tjocktarmen', 'Kroppen tar upp vatten ur det som är kvar.'],
  ],
  MAT_STEG: ['Du tuggar maten i munnen och sväljer.', 'Maten åker ner genom matstrupen.', 'Maten kommer till magsäcken.', 'Näringen tas upp i tunntarmen.', 'Vatten tas upp i tjocktarmen.', 'Det som blir kvar kommer ut när du bajsar.'],
  MAT_SANT: [
    ['Saliven gör maten blöt och lätt att svälja.', true], ['Tunntarmen är flera meter lång.', true], ['Det tar många timmar för maten att åka genom kroppen.', true], ['Maten ger dig energi.', true], ['Kroppen behöver näring för att växa.', true],
    ['Maten åker genom hjärtat.', false], ['Du sväljer maten med lungorna.', false], ['Du andas med magsäcken.', false], ['Allt du äter stannar i kroppen för alltid.', false], ['Tarmarna sitter i benen.', false],
  ],

  /* ---------------------------------------------------------------- G3-218 Tyngdkraften */
  FALLER: [{ text: 'äpple', f: P('fruits/apple') }, { text: 'boll', f: P('toys/ball') }, { text: 'nyckel', f: P('around the house/key') }, { text: 'bok', f: P('classroom/book') }, { text: 'sked', f: P('around the house/spoon') }, { text: 'linjal', f: P('classroom/ruler') }],
  TYNGD_SANT: [
    ['Tyngdkraften finns i hela världen.', true], ['Månen har svagare tyngdkraft än jorden.', true], ['På månen kan man hoppa högre än på jorden.', true], ['Även en lätt fjäder faller till marken.', true], ['Du skulle sväva i väg utan tyngdkraft.', true],
    ['Människor på andra sidan jorden faller av.', false], ['Tyngdkraften drar bara i tunga saker.', false], ['Tyngdkraften fungerar bara på dagen.', false], ['Bara runda saker kan falla.', false], ['Tyngdkraften finns bara inomhus.', false],
  ],
  TYNGD_FRAGA: { q: 'Åt vilket håll drar tyngdkraften?', opts: ['mot jordens mitt', 'mot solen', 'mot norr'], right: 0 },

  /* ---------------------------------------------------------------- G3-219 Rampen */
  // m[bok]: three measurements in cm; the middle one is not always in the middle column
  RAMP: [
    { namn: 'Elsa', m: [[58, 64, 61], [118, 110, 113], [165, 160, 172]] },
    { namn: 'Omar', m: [[49, 52, 45], [97, 92, 104], [151, 146, 143]] },
    { namn: 'Tuva', m: [[66, 71, 63], [121, 126, 129], [184, 176, 180]] },
    { namn: 'Ali', m: [[53, 47, 56], [105, 99, 101], [158, 149, 154]] },
  ],
  RATTVIST: [
    ['Vi använder samma bil varje gång.', true], ['Bilen startar högst upp på rampen varje gång.', true], ['Vi släpper bilen utan att knuffa den.', true], ['Bilen rullar på samma golv varje gång.', true], ['Vi mäter på samma sätt varje gång.', true],
    ['Vi byter bil till varje ny ramp.', false], ['Vi knuffar på bilen ibland.', false], ['Bilen rullar ibland på en matta och ibland på golvet.', false], ['Bilen startar ibland högst upp och ibland i mitten.', false], ['En grupp mäter i steg och en annan i centimeter.', false],
  ],

  /* ---------------------------------------------------------------- G3-220 Människan i rymden */
  RYMD: [
    { t: 'för tusentals år sedan', kort: 'För länge sedan: Sjöfarare följer stjärnorna.', text: 'Sjöfarare hittar vägen med hjälp av stjärnorna.', f: P('beach/sailboat') },
    { t: '1609', kort: '1609: Galilei tittar på månen i en kikare.', text: 'Galileo Galilei tittar på månen i en kikare.', f: P('space/telescope') },
    { t: '1961', kort: '1961: Jurij Gagarin åker runt jorden.', text: 'Jurij Gagarin blir den första människan i rymden.', f: P('space/rocket') },
    { t: '1969', kort: '1969: Två astronauter går på månen.', text: 'Två astronauter går på månen för första gången.', f: P('space/moon') },
    { t: '2006', kort: '2006: Christer Fuglesang åker till rymdstationen.', text: 'Christer Fuglesang blir den första svensken i rymden.', f: P('space/astronaut') },
  ],
  RYMD_FRAGOR: [
    { q: 'Vem var den första svensken i rymden?', opts: ['Christer Fuglesang', 'Jurij Gagarin', 'Galileo Galilei'], right: 0 },
    { q: 'Vad tittade Galilei på i sin kikare år 1609?', opts: ['månen', 'rymdstationen', 'Sverige'], right: 0 },
  ],
  RYMD_SANT: [
    ['Astronauterna gör experiment på rymdstationen.', true], ['Astronauterna tränar varje dag.', true], ['Astronauterna sover i sovsäckar som sitter fast.', true], ['Astronauterna sköter och lagar rymdstationen.', true], ['Rymdstationen åker runt jorden.', true],
    ['Rymdstationen står på månen.', false], ['Rymdstationen ligger på en hög bergstopp.', false], ['Astronauterna går till affären varje fredag.', false], ['Det bor människor på månen i dag.', false], ['Man åker till rymdstationen med flygplan.', false],
  ],

  /* ---------------------------------------------------------------- G3-221 Datorns delar */
  // k: 0 matar in, 1 matar ut, 2 lagrar
  DATOR: [
    { text: 'tangentbord', f: P('miscellaneous/computer_keyboard'), k: 0 }, { text: 'mus', f: Y('n3-mus'), k: 0 }, { text: 'mikrofon', f: Y('n3-mikrofon'), k: 0 }, { text: 'webbkamera', f: Y('n3-webbkamera'), k: 0 },
    { text: 'skärm utan pekfunktion', kort: 'skärm', f: Y('n3-skarm'), k: 1 }, { text: 'högtalare', f: Y('n3-hogtalare'), k: 1 }, { text: 'skrivare', f: Y('n3-skrivare'), k: 1 }, { text: 'hörlurar', f: Y('n3-horlurar'), k: 1 },
    { text: 'usb-minne', f: Y('n3-usb'), k: 2 }, { text: 'hårddisk', f: Y('n3-harddisk'), k: 2 }, { text: 'minneskort', f: Y('n3-minneskort'), k: 2 },
  ],
  DATOR_COLS: ['matar in', 'matar ut', 'lagrar'],
  DATOR_STEG: ['Du trycker på tangenten A.', 'Tangentbordet skickar en signal till datorn.', 'Datorns program tar emot signalen.', 'Bokstaven A syns på skärmen.'],
  DATOR_SANT: [
    ['En pekskärm både matar in och matar ut.', true], ['Datorn behöver program för att fungera.', true], ['En bild som du har sparat finns kvar när datorn är avstängd.', true], ['En mobil är också en dator.', true], ['Datorn följer instruktioner som människor har skrivit.', true],
    ['En dator fungerar utan ström och utan batteri.', false], ['Datorn bestämmer själv vad du ska skriva.', false], ['En dator förstår allt som en människa tänker.', false], ['En dator kan bara räkna till hundra.', false], ['En dator behöver äta och sova.', false],
  ],

  /* ---------------------------------------------------------------- G3-222 Saker som styrs av program */
  PROGRAM: [
    { text: 'tvättmaskin', f: P('around the house/washing_machine'), k: 0 }, { text: 'diskmaskin', f: P('around the house/dishwasher'), k: 0 }, { text: 'trafikljus', f: Y('n3-lj-r'), k: 0 }, { text: 'mobil', f: Y('mobil'), k: 0 },
    { text: 'robotgräsklippare', f: Y('n3-robotklippare'), k: 0 }, { text: 'surfplatta', f: P('classroom/tablet'), k: 0 }, { text: 'spelkonsol', f: P('toys/video_game'), k: 0 },
    { text: 'sax', f: P('classroom/scissors'), k: 1 }, { text: 'cykel', f: P('vehicles/bicycle'), k: 1 }, { text: 'hammare', f: P('tools/hammer'), k: 1 }, { text: 'spade', f: P('beach/shovel'), k: 1 }, { text: 'paraply', f: P('beach/umbrella'), k: 1 }, { text: 'sked', f: P('around the house/spoon'), k: 1 }, { text: 'stege', f: P('tools/ladder'), k: 1 },
  ],
  PROGRAM_COLS: ['styrs av ett program', 'inget program'],
  TVATT_STEG: ['Luckan låses.', 'Vatten och tvättmedel rinner in.', 'Trumman snurrar och tvättar kläderna.', 'Kläderna sköljs i rent vatten.', 'Trumman snurrar mycket fort så att vattnet pressas ut.'],
  PROGRAM_SANT: [
    ['Ett program är instruktioner som en maskin följer.', true], ['Människor skriver programmen.', true], ['En robotgräsklippare kan vända när den kommer till kanten.', true], ['Trafikljusets program bestämmer hur länge det är grönt.', true], ['Ett program kan ha fel, och då måste det rättas.', true],
    ['En hammare har ett program.', false], ['En maskin blir trött av att följa sitt program.', false], ['En maskin blir ledsen när programmet är slut.', false], ['Alla maskiner har samma program.', false], ['Ett program kan aldrig ändras.', false],
  ],

  /* ---------------------------------------------------------------- G3-223 Trafikljuset */
  LJUS: [{ text: 'rött', f: Y('n3-lj-r') }, { text: 'rött och gult', f: Y('n3-lj-ry') }, { text: 'grönt', f: Y('n3-lj-g') }, { text: 'gult', f: Y('n3-lj-y') }],
  LJUS_BETYDER: ['Stanna och vänta.', 'Stå kvar. Snart får du köra.', 'Kör om vägen är fri.', 'Stanna om du hinner.'],
  LJUS_STEG: ['Tänd rött. Vänta 20 sekunder.', 'Tänd gult också. Vänta 2 sekunder.', 'Släck rött och gult. Tänd grönt. Vänta 20 sekunder.', 'Släck grönt. Tänd gult. Vänta 4 sekunder.', 'Släck gult. Upprepa från steg 1.'],
  LJUS_RATT: ['Visa rött. Vänta 20 sekunder.', 'Visa rött och gult. Vänta 2 sekunder.', 'Visa grönt. Vänta 20 sekunder.', 'Visa gult. Vänta 4 sekunder.', 'Upprepa från steg 1.'],
  BUGGAR: [
    { namn: 'Alva', steg: 2, fel: 'Visa grönt och gult. Vänta 2 sekunder.' }, { namn: 'Noel', steg: 3, fel: 'Visa rött. Vänta 20 sekunder.' },
    { namn: 'Sara', steg: 4, fel: 'Visa rött och gult. Vänta 4 sekunder.' }, { namn: 'Liam', steg: 5, fel: 'Upprepa från steg 4.' },
  ],
  // robot maps, 6 columns x 4 rows: S start, M mål, # hinder
  ROBOT: [['S.....', '..#...', '..#..M', '......'], ['...#..', 'S..#..', '.....M', '..#...'], ['......', '.##..M', '......', 'S..#..'], ['..#..M', '..#...', 'S.....', '...#..']],

  /* ---------------------------------------------------------------- G3-224 Livet i sjön */
  // k: 0 växer vid stranden, 1 på vattenytan, 2 simmar i vattnet, 3 på botten (only what has one place)
  SJO: [
    { text: 'vass', f: Y('n3-vass'), k: 0 }, { text: 'kaveldun', f: Y('n3-kaveldun'), k: 0 }, { text: 'skräddare', f: SKRADDARE, k: 1 }, { text: 'näckrosblad', f: Y('n3-nackros'), k: 1 },
    { text: 'gädda', f: GADDA, k: 2 }, { text: 'abborre', f: ABBORRE, k: 2 }, { text: 'vattenloppa', f: VATTENLOPPA, k: 2 }, { text: 'nattsländelarv', f: NATTLARV, k: 3 }, { text: 'dammussla', f: Y('n3-dammussla'), k: 3 },
  ],
  SJO_COLS: ['växer vid stranden', 'på vattenytan', 'simmar i vattnet', 'på botten'],
  SJO_KEDJA: [{ text: 'växtplankton', f: Y('n3-plankton') }, { text: 'vattenloppa', f: VATTENLOPPA }, { text: 'abborre', f: ABBORRE }, { text: 'gädda', f: GADDA }],
  SJO_FRAGOR: [
    { q: 'Vad händer först med abborrarna om alla gäddor försvinner?', opts: ['De blir fler.', 'De blir färre.', 'De blir växter.'], right: 0 },
    { q: 'Vad behöver växtplankton för att växa?', opts: ['solljus', 'abborrar', 'mörker'], right: 0 },
  ],
  SJO_SANT: [
    ['Näckrosen har sina rötter i botten.', true], ['Trollsländans larv lever i vattnet.', true], ['Fiskar andas med gälar.', true], ['Grodor lägger sina ägg i vattnet.', true], ['Växtplankton är mycket små.', true],
    ['Vattenloppan är en fågel.', false], ['Alla djur i sjön är fiskar.', false], ['Vassen är ett djur.', false], ['Det finns inga växter i en sjö.', false], ['Vattnet i en sjö är lika salt som havet.', false],
  ],

  /* ---------------------------------------------------------------- G3-225 Livet vid havet */
  HAV: [
    { text: 'blåmussla', f: BLAMUSSLA, k: 0 }, { text: 'strandkrabba', f: STRANDKRABBA, k: 0 }, { text: 'tånglake', f: TANGLAKE, k: 0 }, { text: 'sjöstjärna', f: P('beach/starfish'), k: 0 }, { text: 'räka', f: P('ocean life/shrimp'), k: 0 }, { text: 'havstulpan', f: Y('n3-havstulpan'), k: 0 },
    { text: 'blåstång', f: BLASTANG, k: 1 }, { text: 'sockertång', f: A('sockertang'), k: 1 }, { text: 'havssallat', f: Y('n3-havssallat'), k: 1 }, { text: 'sågtång', f: Y('n3-sagtang'), k: 1 },
  ],
  HAV_COLS: ['djur', 'alg'],
  HAV_KEDJA: [{ text: 'växtplankton', f: Y('n3-plankton') }, { text: 'blåmussla', f: BLAMUSSLA }, { text: 'sjöstjärna', f: P('beach/starfish') }, { text: 'mås', f: P('beach/seagull') }],
  HAV_SANT: [
    ['Blåstången har blåsor fyllda med gas.', true], ['Tånglaken är en fisk.', true], ['Vattnet vid västkusten är salt.', true], ['Krabban har ett hårt skal.', true], ['Alger behöver ljus för att växa.', true], ['Räkan har många ben.', true],
    ['Sjöstjärnan är en fisk.', false], ['Krabban har två ben.', false], ['Havstulpanen är en blomma.', false], ['Musslan har fyra ben.', false], ['Blåstången äter krabbor.', false], ['Alla alger är gröna.', false],
  ],

  /* ---------------------------------------------------------------- G3-226 Håvning */
  // k: 0 insekt (larver också), 1 inte insekt
  HAVNING: [
    { text: 'skräddare', f: SKRADDARE, k: 0 }, { text: 'ryggsimmare', f: RYGGSIM, k: 0 }, { text: 'trollsländelarv', f: TROLLARV, k: 0 }, { text: 'nattsländelarv', f: NATTLARV, k: 0 },
    { text: 'igel', f: IGEL, k: 1 }, { text: 'grodyngel', f: GRODYNGEL, k: 1 }, { text: 'vattenloppa', f: VATTENLOPPA, k: 1 }, { text: 'dammsnäcka', f: DAMMSNACKA, k: 1 },
  ],
  HAVNING_COLS: ['insekt', 'inte insekt'],
  HAVNING_REGLER: [
    ['Vi släpper tillbaka djuren i samma sjö.', true], ['Vi har djuren i en hink med sjövatten medan vi tittar.', true], ['Vi för håven lugnt genom vattnet.', true], ['Vi ställer hinken i skuggan.', true], ['Vi tittar på djuren en kort stund.', true],
    ['Vi låter djuren ligga på land medan vi räknar.', false], ['Vi håller djuren länge i handen.', false], ['Vi tar med alla djur hem.', false], ['Vi stoppar djuren i en torr burk.', false], ['Vi häller ut djuren i gräset efteråt.', false],
  ],

  /* ---------------------------------------------------------------- G3-227 Matsvinn */
  DAGAR: ['måndag', 'tisdag', 'onsdag', 'torsdag', 'fredag'],
  // kg per day, always even (one square of the chart = 2 kg), one clear most and one clear least
  SVINN: [
    { skola: 'Ekskolan', kg: [14, 10, 18, 12, 6] }, { skola: 'Björkskolan', kg: [8, 16, 12, 4, 10] }, { skola: 'Sjöskolan', kg: [12, 6, 10, 20, 14] }, { skola: 'Bergskolan', kg: [18, 12, 4, 8, 14] },
  ],
  SVINN_SANT: [
    ['Det går åt vatten och energi för att odla och laga mat.', true], ['Matsvinn är mat som slängs fast den kunde ha ätits.', true], ['Skolan sparar pengar om mindre mat slängs.', true], ['Du kan lukta och smaka på mjölk när bäst före-datumet har gått ut.', true],
    ['Ett bananskal är matsvinn.', false], ['Mat som slängs kostar ingenting.', false], ['Mat som slängs är bra för miljön.', false], ['Bara skolor har matsvinn.', false],
  ],

  /* ---------------------------------------------------------------- G3-228 Miljöplan */
  PLAN: [
    ['Släcka lampan när vi går ut på rast.', true], ['Sortera papper och plast i klassrummet.', true], ['Skriva på båda sidor av pappret.', true], ['Plocka skräp på skolgården.', true], ['Stänga av surfplattorna när skoldagen är slut.', true], ['Ta bara så mycket mat som vi orkar äta.', true],
    ['Bygga ett vindkraftverk vid skolan.', false], ['Bestämma vad alla bussbiljetter i Sverige ska kosta.', false], ['Bygga en ny järnväg till Norge.', false], ['Bestämma hur alla fabriker ska arbeta.', false], ['Sätta solceller på alla hus i kommunen.', false], ['Stoppa alla bilar i hela världen.', false],
  ],
  PLAN_FRAGOR: [
    { q: 'Vilken plan är lättast att följa upp?', opts: ['Elin och Omar släcker lampan varje rast.', 'Vi ska tänka på miljön ibland.', 'Någon borde göra något åt elen.'], right: 0 },
    { q: 'Vilken plan säger både vad och vem?', opts: ['Ali och Tuva tömmer papperslådan på fredagar.', 'Papperslådan ska tömmas på fredagar.', 'Ali och Tuva ska hjälpa till på fredagar.'], right: 0 },
  ],

  /* ---------------------------------------------------------------- G3-422 Balans */
  // [left count, left place, right count, right place]; count x place decides
  GUNG1: [[2, 3, 1, 3], [1, 2, 3, 2], [2, 2, 2, 2], [3, 3, 1, 3], [1, 4, 2, 4], [1, 3, 1, 3], [3, 1, 2, 1], [1, 2, 2, 2]],
  GUNG2: [[1, 4, 1, 2], [1, 1, 1, 3], [2, 2, 1, 4], [1, 4, 1, 1], [2, 1, 1, 2], [2, 1, 1, 4], [3, 2, 1, 3], [1, 3, 3, 1], [1, 2, 2, 3]],
  // [left count, left place, right count] -> the right place
  GUNG_PLATS: [[2, 2, 1], [2, 1, 1], [3, 1, 1], [1, 4, 2], [1, 2, 2], [2, 3, 3], [3, 2, 2], [1, 3, 3]],
  BALANS_SANT: [
    ['Tyngdpunkten på en linjal ligger i mitten.', true], ['Du kan tappa balansen om du lutar dig långt åt sidan.', true], ['Det är lättare att stå på två ben än på ett.', true], ['En linjal kan balansera på ett finger.', true], ['En tung ryggsäck kan göra det svårare att hålla balansen.', true],
    ['En gungbräda väger alltid jämnt.', false], ['Det spelar ingen roll var klossarna står.', false], ['Sidan med flest klossar går alltid ner.', false], ['En linjal balanserar bäst på sin ena spets.', false], ['Bara tunga saker har en tyngdpunkt.', false],
  ],
  TYNGDPUNKT: { q: 'Var ska fingret vara för att linjalen ska ligga still?', opts: ['under mitten', 'under ena änden', 'halvvägs till änden'], right: 0 },

  /* ---------------------------------------------------------------- G3-583 Friktion */
  UNDERLAG: ['bänkskiva', 'papper', 'sandpapper', 'matta'],
  // cm the block slid: one push, four surfaces
  GLED: [{ namn: 'Elsa', cm: [86, 62, 17, 24] }, { namn: 'Omar', cm: [92, 70, 21, 33] }, { namn: 'Tuva', cm: [78, 55, 14, 26] }, { namn: 'Ali', cm: [95, 66, 19, 30] }],
  // k: 0 mycket friktion, 1 lite friktion
  FRIKTION: [
    { text: 'Du ska gå säkert på en isig trottoar.', f: P('clothing/boots'), k: 0 }, { text: 'Cykeln ska stanna när du bromsar.', f: P('vehicles/bicycle'), k: 0 }, { text: 'Bilen ska få fäste på en hal väg.', f: P('toys/car'), k: 0 }, { text: 'Hammaren ska sitta stadigt i handen.', f: P('tools/hammer'), k: 0 }, { text: 'Foten ska stå stadigt på stegen.', f: P('tools/ladder'), k: 0 },
    { text: 'Kälken ska åka fort nerför backen.', f: P('winter/sled'), k: 1 }, { text: 'Skridskorna ska glida över isen.', f: P('winter/skating'), k: 1 }, { text: 'Du ska åka fort i rutschkanan.', f: P('toys/slide'), k: 1 }, { text: 'Skidorna ska glida nerför backen.', f: P('winter/skiing'), k: 1 },
  ],
  FRIKTION_COLS: ['mycket friktion', 'lite friktion'],
  FRIKTION_SANT: [
    ['Friktion bromsar saker som glider.', true], ['Vatten på golvet kan göra det halt.', true], ['Olja på cykelkedjan minskar friktionen.', true], ['Händerna blir varma när du gnuggar dem mot varandra.', true], ['Cykelns bromsar fungerar med hjälp av friktion.', true],
    ['Is ger mer friktion än asfalt.', false], ['Klossen glider längst på den strävaste ytan.', false], ['Friktion finns bara på vintern.', false], ['En matta är halare än is.', false], ['Friktion finns bara i vatten.', false],
  ],

  /* ---------------------------------------------------------------- G3-724 Säker med el och på nätet */
  EL: [
    ['Du torkar händerna innan du tänder lampan.', true, P('around the house/lamp')], ['Du laddar mobilen på ett bord medan du är vaken.', true, Y('mobil')], ['Du säger till en vuxen att en sladd är trasig.', true, Y('n3-sladd')], ['En elektriker lagar vägguttaget som är trasigt.', true, Y('n3-uttag')], ['Du håller i stickkontakten när du drar ut den.', true, Y('n3-kontakt')],
    ['Du använder en elektrisk fön i badkaret.', false, P('around the house/bathtub')], ['Du laddar mobilen under kudden på natten.', false, Y('mobil')], ['Du stoppar in en gaffel i ett vägguttag.', false, Y('n3-uttag')], ['Du flyger drake bredvid en kraftledning.', false, P('toys/kite')], ['Du klättrar upp på en tågvagn.', false], ['Du använder en lampa med trasig sladd.', false, P('around the house/lamp')],
  ],
  NAT: [
    ['Du frågar en vuxen innan du lägger ut en bild.', true], ['Du berättar för en vuxen om någon är elak på nätet.', true], ['Du håller ditt lösenord hemligt för kompisarna.', true], ['Du väljer ett långt lösenord som är svårt att gissa.', true], ['Du frågar en vuxen innan du laddar ner ett spel.', true],
    ['Du ger ditt lösenord till en kompis i klassen.', false], ['Du klickar på en länk från någon du inte känner.', false], ['Du skickar din adress till någon du mött i ett spel.', false], ['Du har ditt eget namn som lösenord.', false], ['Du träffar en okänd från nätet utan att säga till.', false],
  ],
  EL_REGLER: [
    ['fönen i badrummet', 'Håll vatten borta från elektriska saker.'], ['en trasig sladd', 'Använd den inte. Säg till en vuxen.'], ['mobilen på laddning', 'Ladda på ett bord, inte i sängen.'], ['en nerfallen kraftledning', 'Håll dig långt borta. Ring 112.'], ['en tågvagn som står still', 'Klättra aldrig upp. Luftledningen har ström.'],
  ],

  /* ---------------------------------------------------------------- G3-725 Energi */
  KALLOR: [
    { text: 'solen', f: A('solaranlage'), k: 0 }, { text: 'vinden', f: A('windrad'), k: 0 }, { text: 'vattnet i en älv', f: A('wasserkraftwerk'), k: 0 },
    { text: 'kol', f: A('kohle'), k: 1 }, { text: 'olja', f: A('erdoel'), k: 1 }, { text: 'naturgas', f: A('erdgas'), k: 1 },
  ],
  KALL_COLS: ['förnybar', 'inte förnybar'],
  PLATSER: ['klassrummet', 'korridoren', 'toaletten', 'kapprummet', 'matsalen', 'biblioteket', 'gymnastiksalen', 'slöjdsalen', 'musiksalen', 'grupprummet'],
  KRAFT: [['vattenkraft', 'En älv får en turbin att snurra.'], ['vindkraft', 'Stora blad snurrar när det blåser.'], ['solkraft', 'Paneler på taket fångar ljus.'], ['kärnkraft', 'Uran ger värme som kokar vatten.']],
  SPAR: [
    ['Vi släcker lampan när vi går ut.', true], ['Jag duschar kort i stället för länge.', true], ['Vi stänger av datorn när dagen är slut.', true], ['Vi fyller diskmaskinen innan vi startar den.', true], ['Vi vädrar kort och stänger sedan fönstret på vintern.', true],
    ['Vi låter skärmen vara på hela natten.', false], ['Jag låter varmvattnet rinna medan jag tvålar in mig.', false], ['Vi har lampan tänd i ett tomt rum.', false], ['Vi har ett fönster öppet hela dagen på vintern.', false], ['Vi startar tvättmaskinen med en enda strumpa.', false],
  ],
  EL_SANT: [
    ['Mycket av Sveriges el kommer från vattenkraft.', true], ['Solceller ger mer el på sommaren än på vintern.', true], ['Vindkraft ger el till många hem i Sverige.', true], ['Det går åt energi för att värma vatten.', true], ['Elen kommer genom ledningar från kraftverket till skolan.', true],
    ['Nästan all el i Sverige kommer från olja.', false], ['Solceller ger mest el på natten.', false], ['Ett vindkraftverk ger mest el när det är vindstilla.', false], ['Elen bildas inne i vägguttaget.', false], ['Det blir slut på vind om vi har många vindkraftverk.', false],
  ],
};
