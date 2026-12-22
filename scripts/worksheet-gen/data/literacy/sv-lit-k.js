/**
 * sv-lit-k.js: the word and text banks of the Swedish förskoleklass pages (batch sv-lit-k, 2026-12-21). Written in Swedish
 * for Swedish six-year-olds; nothing here is translated. Facts: SOURCES.md of the batch. Pictures looked at on contact
 * sheets; a picture is named by exactly one word.
 */
'use strict';
/* ---------------------------------------------------------------- K-903 Vad är det som låter?  g = sounds that are alike */
const SOUNDS = [
  { w: 'hund', pic: 'pets/dog', say: 'Vov, vov, vov!', g: 'vov' }, { w: 'katt', pic: 'pets/cat', say: 'Mjau, mjau!', g: 'mjau' },
  { w: 'ko', pic: 'farm animals/cow', say: 'Muu, muu! (Långt och mörkt.)', g: 'mu' }, { w: 'tupp', pic: 'farm animals/rooster', say: 'Kuckeliku!', g: 'kuck' },
  { w: 'får', pic: 'farm animals/sheep', say: 'Bää, bää!', g: 'ba' }, { w: 'anka', pic: 'farm animals/duck', say: 'Kvack, kvack!', g: 'kvack' },
  { w: 'gris', pic: 'farm animals/pig', say: 'Nöff, nöff!', g: 'noff' }, { w: 'häst', pic: 'farm animals/horse', say: 'Klipp, klopp, klipp, klopp! (Slå tungan mot gommen.)', g: 'klipp' },
  { w: 'uggla', pic: 'animals/owl', say: 'Ho-ho, ho-ho!', g: 'ho' }, { w: 'bi', pic: 'sachunterricht/honungsbi', say: 'Bzzzzz! (Ett litet surr.)', g: 'surr' },
  { w: 'orm', pic: 'zoo animals/snake', say: 'Ssssss! (Väs mellan tänderna.)', g: 'vas' }, { w: 'lejon', pic: 'zoo animals/lion', say: 'Roaaar! (Djupt nere i halsen.)', g: 'ryt' },
  { w: 'väckarklocka', pic: 'around the house/alarm_clock', say: 'Rrrrring! (Länge och gällt.)', g: 'ring' }, { w: 'cykel', pic: 'vehicles/bicycle', say: 'Pling, pling! (Kort och glatt.)', g: 'ring' },
  { w: 'regn', pic: 'weather/rainy', say: 'Smatter, smatter! (Trumma lätt med fingrarna på bordet.)', g: 'vatten' }, { w: 'kran', pic: 'around the house/faucet', say: 'Dropp … dropp … dropp …', g: 'vatten' },
  { w: 'dörr', pic: 'around the house/door', say: 'Knirrrr … knarrrr! (Långsamt och gnälligt.)', g: 'gnissel' }, { w: 'trumma', pic: 'music/drum', say: 'Bom, bom, bom!', g: 'slag' },
  { w: 'hammare', pic: 'tools/hammer', say: 'Bank, bank, bank!', g: 'slag' }, { w: 'tåg', pic: 'vehicles/train', say: 'Tuff, tuff, tuff, tuff! (Först sakta, sedan fortare.)', g: 'tuff' },
  { w: 'bebis', pic: 'toys/baby', say: 'Uäää, uäää!', g: 'grat' }, { w: 'sax', pic: 'classroom/scissors', say: 'Klipp, klipp, klipp!', g: 'klipp' },
  { w: 'ambulans', pic: 'sachunterricht/ambulans-norden', say: 'Tu-ta, tu-ta, tu-ta!', g: 'tut' }, { w: 'visselpipa', pic: 'accessories/whistle', say: 'Priiiit! (Kort och gällt.)', g: 'tut' },
  { w: 'mus', pic: 'farm animals/mouse', say: 'Pip, pip, pip!', g: 'pip' }, { w: 'dammsugare', pic: 'sachunterricht/dammsugare', say: 'Vuuuuum! (Ett långt, starkt brum.)', g: 'surr' },
];
/** living or not: on level 1 the other picture is of the other kind, on level 2 of the same kind */
const LIVING = new Set(['hund', 'katt', 'ko', 'tupp', 'får', 'anka', 'gris', 'häst', 'uggla', 'bi', 'orm', 'lejon', 'mus', 'bebis']);
SOUNDS.forEach((x) => { x.kind = LIVING.has(x.w) ? 'levande' : 'sak'; });
/* ---------------------------------------------------------------- K-934 Lyssna och gör: [bestämd form, bild] */
const THINGS = [
  ['bollen', 'toys/ball'], ['hatten', 'clothing/hat'], ['skon', 'sachunterricht/gympasko'], ['nyckeln', 'around the house/key'], ['äpplet', 'fruits/apple'], ['boken', 'classroom/book'], ['fisken', 'animals/fish'], ['bilen', 'vehicles/car'],
  ['katten', 'pets/cat'], ['paraplyet', 'accessories/umbrella'], ['blomman', 'spring/flower'], ['skjortan', 'clothing/shirt'], ['bananen', 'fruits/banana'], ['klockan', 'classroom/clock'], ['skeden', 'kitchen tools/spoon'], ['pennan', 'classroom/pencil'],
  ['svampen', 'vegetables/mushroom'], ['stolen', 'furniture/chair'], ['tomaten', 'vegetables/tomato'], ['båten', 'vehicles/sailboat'], ['ballongen', 'toys/balloon'], ['paketet', 'christmas/present'], ['moroten', 'vegetables/carrot'], ['trumman', 'music/drum'],
];
const MARKS = [
  { id: 'ring', say: (d) => `ringa in ${d}`, key: (d) => `ring runt ${d}` }, { id: 'kryss', say: (d) => `sätt ett kryss på ${d}`, key: (d) => `kryss på ${d}` },
  { id: 'streck', say: (d) => `dra ett streck i rutan under ${d}`, key: (d) => `streck i rutan under ${d}` }, { id: 'prick', say: (d) => `rita en prick i rutan under ${d}`, key: (d) => `prick i rutan under ${d}` },
];
const BODY3 = ['Ställ dig upp, klappa en gång och sätt dig igen.', 'Ta dig på näsan, snurra ett varv och stå stilla.', 'Räck upp en hand, vinka och ta ner handen.', 'Hoppa två gånger, nudda tårna och sätt dig.', 'Blunda, räkna till tre och öppna ögonen.', 'Stampa en gång, klappa två gånger och säg hej.', 'Gå till dörren, knacka på och gå tillbaka.', 'Sträck på dig, gäspa stort och viska god morgon.'];
const BODY2 = ['Ställ dig upp och klappa en gång.', 'Blunda och räkna till tre.', 'Nudda tårna och sätt dig.', 'Hoppa en gång och stå stilla.', 'Räck upp handen och vinka.', 'Stampa en gång och säg hej.'];
/* ---------------------------------------------------------------- K-910 Ramsor: r = the rhyme (never two of one r in a row) */
const RHYMES = [
  { lead: ['katt', 'pets/cat'], ans: ['hatt', 'clothing/hat'], r: 'att', v: ['Titta på vår lilla katt!', 'Han har fått en alldeles ny …'] },
  { lead: ['ko', 'farm animals/cow'], ans: ['sko', 'sachunterricht/gympasko'], r: 'o', v: ['På ängen står en tokig ko.', 'På ena foten har hon en …'] },
  { lead: ['mus', 'farm animals/mouse'], ans: ['hus', 'miscellaneous/house'], r: 'us', v: ['Pip, pip, säger en liten mus.', 'Jag bor i ett alldeles eget …'] },
  { lead: ['häst', 'farm animals/horse'], ans: ['väst', 'accessories/vest'], r: 'äst', v: ['Kom, nu går vi på kalas, min häst!', 'Då får du ha din gula …'] },
  { lead: ['banan', 'fruits/banana'], ans: ['svan', 'animals/swan'], r: 'an', v: ['Jag satt vid sjön och åt en banan.', 'Då kom det simmande en …'] },
  { lead: ['kam', 'around the house/comb'], ans: ['lamm', 'farm animals/lamb'], r: 'am', v: ['Har du sett min röda kam?', 'Jag ska kamma ett ulligt …'] },
  { lead: ['lök', 'vegetables/onion'], ans: ['kök', 'around the house/kitchen'], r: 'ök', v: ['Pappa steker en gul, fin lök.', 'Det luktar gott i hela vårt …'] },
  { lead: ['nyckel', 'around the house/key'], ans: ['cykel', 'vehicles/bicycle'], r: 'yckel', v: ['Titta, här är min lilla nyckel!', 'Den låser upp min snabba …'] },
  { lead: ['docka', 'toys/doll'], ans: ['klocka', 'classroom/clock'], r: 'ocka', v: ['Nu ska du sova, min lilla docka!', 'Det ser jag på vår runda …'] },
  { lead: ['paket', 'christmas/present'], ans: ['raket', 'vehicles/rocket'], r: 'et', v: ['Vad finns det i mitt röda paket?', 'Oj, det är ju en liten …'] },
  { lead: ['tand', 'body parts/tooth'], ans: ['hand', 'body parts/hand'], r: 'and', v: ['Hurra, jag har tappat en tand!', 'Jag håller den hårt i min …'] },
  { lead: ['sol', 'weather/sun'], ans: ['stol', 'furniture/chair'], r: 'ol', v: ['Ute lyser en varm, gul sol.', 'Jag sitter i skuggan på min …'] },
  { lead: ['pingvin', 'winter/penguin'], ans: ['delfin', 'ocean life/dolphin'], r: 'in', v: ['Vem simmar ikapp med en pingvin?', 'Jo, det gör en glad …'] },
  { lead: ['kanin', 'pets/rabbit'], ans: ['apelsin', 'fruits/orange'], r: 'in', v: ['Vad rullar där mot min kanin?', 'Jo, det är en rund …'] },
  { lead: ['gran', 'tree/spruce'], ans: ['kran', 'around the house/faucet'], r: 'an', v: ['Ute i skogen susar en gran.', 'Inne i köket droppar en …'] },
  { lead: ['tåg', 'vehicles/train'], ans: ['våg', 'beach/wave'], r: 'åg', v: ['Vi åkte till havet med ett tåg.', 'Plask! Där kom en jättestor …'] },
];
/** the old rhymes to clap: four beats a line */
const CLAP = [
  { t: 'Ole dole doff', lines: ['Ole dole doff,', 'kinke lane koff,', 'koffe lane, binke bane,', 'ole dole doff!'], about: 'en gammal räkneramsa' },
  { t: 'Rida, rida ranka', lines: ['Rida, rida ranka,', 'hästen heter Blanka.'], about: 'en gammal ridramsa för knät (H. H. Hallbäck efter Topelius)' },
  { t: 'Trippa, trappa, trull', lines: ['Trippa, trappa, trull,', 'mössan full av ull,', 'strumpan full av hål,', 'hoppla, ät din kål!'], about: 'en ny ramsa för den här sidan' },
];
/* ---------------------------------------------------------------- K-940 Vad händer sedan? */
/** lv: the level the story belongs to; the first wrong answer of level 2 and 3 fits one of the clues, but not all of them */
const PREDICT = [
  { lv: 1, clue: 'camping/backpack', read: 'Alma har packat smörgåsar, saft och en filt i ryggsäcken. Hela klassen har stövlar på sig.', q: 'Vad ska de göra?', right: ['ha utflykt', 'activities/picnic'], wrong: [['sova', 'furniture/bed'], ['bada i badkaret', 'around the house/bathtub'], ['titta på tv', 'sachunterricht/platt-tv']], hint: 'smörgåsarna, filten och stövlarna' },
  { lv: 1, clue: 'accessories/umbrella', read: 'Himlen blir mörkgrå och det börjar blåsa. Farmor tar med sig paraplyet.', q: 'Vad kommer snart?', right: ['regn', 'weather/rainy'], wrong: [['solsken', 'weather/sun'], ['månen', 'weather/moon']], hint: 'den mörka himlen och paraplyet' },
  { lv: 1, clue: 'sachunterricht/geburtstagstorte', read: 'Det hänger ballonger på dörren. På bordet står en tårta med sju ljus. Nu ringer det på dörren.', q: 'Vad har gästen med sig?', right: ['ett paket', 'christmas/present'], wrong: [['en säng', 'furniture/bed'], ['en stege', 'tools/ladder'], ['en gran', 'tree/spruce']], hint: 'ballongerna och tårtan: det är kalas' },
  { lv: 1, clue: 'clothing/beanie', read: 'Ute är allting vitt och mjukt. Ebbe tar på sig mössa och vantar och springer ut på gården.', q: 'Vad ska han bygga?', right: ['en snögubbe', 'christmas/snowman'], wrong: [['ett sandslott', 'beach/sandcastle'], ['ett fågelbo', 'spring/nest'], ['ett dockhus', 'sachunterricht/dockhus']], hint: 'det vita på marken, mössan och vantarna' },
  { lv: 1, clue: 'clothing/pajamas', read: 'Det är mörkt ute. Noa har borstat tänderna och tagit på sig pyjamasen.', q: 'Vart går han nu?', right: ['till sängen', 'around the house/bed'], wrong: [['till badhuset', 'activities/swimming'], ['till gungan', 'toys/swing'], ['till affären', 'At the Supermarket/cart']], hint: 'mörkret, tandborsten och pyjamasen' },
  { lv: 1, clue: 'kitchen tools/whisk', read: 'Pappa vispar mjölk, mjöl och ägg i en skål. Stekpannan är varm och smöret fräser.', q: 'Vad blir det för mat?', right: ['pannkakor', 'art:pannkakor'], wrong: [['en ost', 'breakfast/cheese'], ['glass', 'summer/ice_cream'], ['en sallad', 'vegetables/lettuce']], hint: 'mjölken, mjölet, äggen och stekpannan' },
  { lv: 1, clue: 'farm animals/hen', read: 'Hönan har legat på äggen i tre veckor. Nu knakar det i ett av skalen.', q: 'Vem kommer ut?', right: ['en kyckling', 'farm animals/chick'], wrong: [['en gris', 'farm animals/pig'], ['en fisk', 'animals/fish'], ['en katt', 'pets/cat']], hint: 'hönan, äggen och ljudet från skalet' },
  { lv: 1, clue: 'beach/beach_bag', read: 'Mamma lägger handdukar och baddräkter i väskan. Solen skiner och det är sommarlov.', q: 'Vad ska de göra?', right: ['bada', 'activities/swimming'], wrong: [['åka pulka', 'winter/sledding'], ['baka', 'activities/baking']], hint: 'handdukarna, baddräkterna och solen' },
  { lv: 2, clue: 'spring/watering_can', read: 'Farfar har lagt ett litet frö i jorden. Varje dag får det vatten och ljus. En dag sticker något grönt upp.', q: 'Vad blir det till slut?', right: ['en blomma', 'spring/flower'], wrong: [['en mask', 'insects and bugs/worm'], ['en regnbåge', 'weather/rainbow'], ['en sten', 'camping/rock']], hint: 'fröet, vattnet och det gröna' },
  { lv: 2, clue: 'weather/raindrop', read: 'Det har regnat hela natten. Nu är det stora pölar på gården. Lo ska gå ut och plaska.', q: 'Vad tar hon på fötterna?', right: ['stövlar', 'clothing/rain_boots'], wrong: [['ett paraply', 'accessories/umbrella'], ['tofflor', 'beach/flip-flops'], ['vantar', 'winter/mittens']], hint: 'pölarna, fötterna och att hon ska plaska' },
  { lv: 2, clue: 'forest creatures/caterpillar', read: 'Larven har ätit och ätit. Nu har den blivit en puppa som hänger alldeles stilla på en gren.', q: 'Vad kommer ut ur puppan?', right: ['en fjäril', 'insects and bugs/butterfly'], wrong: [['en snigel', 'forest creatures/snail'], ['en fågel', 'spring/bird'], ['ett blad', 'spring/leaf']], hint: 'larven och puppan' },
  { lv: 2, clue: 'tools/hammer', read: 'Farfar spikar ihop fyra brädor och ett tak. Mitt fram gör han ett runt hål, precis så stort att en talgoxe kommer in.', q: 'Vad bygger han?', right: ['en fågelholk', 'spring/birdhouse'], wrong: [['ett dockhus', 'sachunterricht/dockhus'], ['ett fågelbo', 'spring/nest'], ['en stol', 'furniture/chair']], hint: 'brädorna, taket och det runda hålet för talgoxen' },
  { lv: 2, clue: 'tools/ladder', read: 'Det jamar högt uppe i trädet. Pappa hämtar den långa stegen.', q: 'Vem hjälper han ner?', right: ['en katt', 'pets/cat'], wrong: [['en fågel', 'birds 2/crow'], ['en hund', 'pets/dog'], ['en ekorre', 'forest creatures/squirrel']], hint: 'ljudet uppe i trädet' },
  { lv: 2, clue: 'classroom/notebook', read: 'Mamma skriver en lista: mjölk, bröd och ost. Hon tar med sig två tomma kassar.', q: 'Vart ska hon gå?', right: ['till affären', 'At the Supermarket/cart'], wrong: [['till köket', 'around the house/kitchen'], ['till skolan', 'classroom/desk'], ['till badhuset', 'activities/swimming']], hint: 'listan och de tomma kassarna' },
  { lv: 2, clue: 'flowers/rose', read: 'Vi står på flygplatsen och har med oss en ros. Moster har rest långt över havet. Nu brummar det uppe i luften.', q: 'Vad landar snart?', right: ['ett flygplan', 'vehicles/airplane'], wrong: [['en båt', 'vehicles/boat'], ['en fågel', 'birds 2/stork'], ['ett tåg', 'vehicles/train']], hint: 'flygplatsen och brummandet i luften' },
  { lv: 2, clue: 'body parts/knee', read: 'Vera har ramlat på grusplanen. Det blöder lite från knät. Pappa har tvättat såret rent.', q: 'Vad sätter han på knät?', right: ['ett plåster', 'sachunterricht/pflaster'], wrong: [['en strumpa', 'accessories/sock'], ['en mössa', 'clothing/beanie'], ['en sko', 'sachunterricht/gympasko']], hint: 'knät som blöder och såret som är rent' },
  { lv: 3, read: 'Något i Kajs mun har vickat hela veckan. Nu biter han i ett äpple. Knak! Något litet, vitt och hårt hamnar på tungan.', q: 'Vad har lossnat?', right: ['en tand', 'sachunterricht/framtand'], wrong: [['ett äpple', 'fruits/apple'], ['en nyckel', 'around the house/key']], hint: 'det som har vickat i munnen och är vitt och hårt' },
  { lv: 3, read: 'Det är mörkt i trädgården. Något prasslar i löven. Farmor lyser med ficklampan och ser en liten rygg full av taggar.', q: 'Vem är det?', right: ['en igelkott', 'forest creatures/hedgehog'], wrong: [['en katt', 'pets/cat'], ['en mus', 'farm animals/mouse']], hint: 'taggarna, löven och mörkret' },
  { lv: 3, read: 'Alla väntar på perrongen. Mormor håller hårt i väskan och i min hand. Snart gnisslar det i rälsen.', q: 'Vad kommer?', right: ['ett tåg', 'vehicles/train'], wrong: [['en buss', 'vehicles/bus'], ['en båt', 'vehicles/boat']], hint: 'perrongen och rälsen' },
  { lv: 3, read: 'Amir fyller hinken och vänder den upp och ner, fyra gånger. Han gräver en vallgrav runt om och sätter en flagga i toppen. Vågorna låter bakom honom.', q: 'Vad har han byggt?', right: ['ett sandslott', 'beach/sandcastle'], wrong: [['ett dockhus', 'sachunterricht/dockhus'], ['en snögubbe', 'christmas/snowman']], hint: 'hinken, vallgraven och vågorna' },
  { lv: 3, read: 'Bagaren har knådat en stor deg. Den har vilat under en handduk och blivit dubbelt så stor. Nu är ugnen varm.', q: 'Vad kommer ut ur ugnen?', right: ['ett bröd', 'bakery/bread'], wrong: [['pannkakor', 'art:pannkakor'], ['en ost', 'breakfast/cheese']], hint: 'degen som har växt och ugnen' },
  { lv: 3, read: 'Snön har smält. Talgoxen flyger fram och tillbaka med strån och mossa i näbben. Snart ska hon lägga ägg.', q: 'Vad bygger hon?', right: ['ett bo', 'spring/nest'], wrong: [['ett tält', 'camping/tent'], ['ett hus', 'miscellaneous/house']], hint: 'stråna, mossan och äggen' },
];
/* ---------------------------------------------------------------- the two tales, retold for this batch */
const PANNKAKAN = `Det var en gång en gumma som gräddade en stor, rund pannkaka. Runt spisen stod hennes hungriga barn. ”Åh, vad det luktar gott!” sa barnen. Men pannkakan blev rädd. Hoppsan! Den hoppade ur stekpannan och rullade ut genom dörren. ”Stanna!” ropade gumman. ”Nej, jag rullar, jag rullar!” sjöng pannkakan.
Först mötte den tuppen. ”Kuckeliku, stanna, så jag får smaka!” gol tuppen. ”Jag rullar, jag rullar!” sjöng pannkakan. Sedan mötte den ankan vid dammen. ”Kvack, kvack, stanna, så jag får smaka!” sa ankan. ”Jag rullar, jag rullar!” sjöng pannkakan.
Till sist kom den till en bäck. Där stod grisen. ”Nöff, nöff”, sa grisen. ”Du kan ju inte simma. Sätt dig på mitt tryne, så bär jag dig över.” Pannkakan satte sig på trynet. Haps! Så åt grisen upp hela pannkakan. Snipp, snapp, snut, så var sagan slut.`;
const ROVAN = `Det var en gång en gubbe som satte ett frö i jorden. Fröet växte och blev en jättestor rova. Gubben drog och drog, men rovan satt fast. Då ropade han på gumman. De drog och drog. Gumman ropade på barnet, barnet ropade på hunden och hunden ropade på katten. Alla drog och drog, men rovan satt fast. Till sist kom den lilla musen. ”Jag kan hjälpa till”, pep musen. De drog alla på en gång, och plopp! Där kom rovan upp. Den kvällen åt alla rova tills de var mätta.`;
/* ---------------------------------------------------------------- K-943 Två sagor */
const COMPARE = [
  { w: 'stekpannan', pic: 'kitchen tools/frying_pan', in: 'P', why: 'gumman gräddar pannkakan i den' }, { w: 'tuppen', pic: 'farm animals/rooster', in: 'P', why: 'pannkakan möter tuppen' },
  { w: 'ankan', pic: 'farm animals/duck', in: 'P', why: 'pannkakan möter ankan vid dammen' }, { w: 'grisen', pic: 'farm animals/pig', in: 'P', why: 'grisen äter upp pannkakan' }, { w: 'bäcken', pic: 'art:back', in: 'P', why: 'pannkakan ska över bäcken' },
  { w: 'fröet i jorden', pic: 'sachunterricht/fro-i-jord', in: 'R', why: 'gubben sätter ett frö' }, { w: 'hunden', pic: 'pets/dog', in: 'R', why: 'hunden hjälper till att dra' }, { w: 'katten', pic: 'pets/cat', in: 'R', why: 'katten hjälper till att dra' }, { w: 'musen', pic: 'farm animals/mouse', in: 'R', why: 'musen hjälper till sist' }, { w: 'gubben', pic: 'art:gubbe', in: 'R', why: 'gubben sätter fröet; i vår berättelse om pannkakan finns ingen gubbe' },
  { w: 'gumman', pic: 'art:gumma', in: 'B', why: 'hon gräddar pannkakan, och hon drar i rovan' }, { w: 'ett barn', pic: 'art:barn', in: 'B', why: 'barnen är hungriga, och ett barn drar i rovan' },
];
/* ---------------------------------------------------------------- K-928 Gåtor: near = fits a part of the clues */
const RIDDLES = [
  { w: 'igelkotten', pic: 'forest creatures/hedgehog', clues: ['Hela vintern sover jag varmt och tryggt.', 'På natten letar jag mask och snigel.', 'Klappa mig inte, jag har taggar på min rygg!'], near: [['björnen', 'forest creatures/bear'], ['grävlingen', 'forest creatures/badger'], ['ugglan', 'animals/owl']] },
  { w: 'snigeln', pic: 'forest creatures/snail', clues: ['Jag har horn, men är ingen ko.', 'Jag kryper sakta fram, jag har ingen sko.', 'På ryggen bär jag mitt eget bo.'], near: [['kon', 'farm animals/cow'], ['sköldpaddan', 'animals/turtle'], ['masken', 'insects and bugs/worm']] },
  { w: 'ugglan', pic: 'animals/owl', clues: ['Jag har två vingar och bor i ett träd.', 'När du sover är jag vaken.', 'Ho-ho, ho-ho, ropar jag i natten.'], near: [['fågeln', 'spring/bird'], ['biet', 'sachunterricht/honungsbi'], ['kråkan', 'birds 2/crow']] },
  { w: 'kon', pic: 'farm animals/cow', clues: ['Jag går på ängen och äter gräs.', 'Jag har två horn och en svans.', 'Mu, säger jag, vill du ha ett glas mjölk?'], near: [['hästen', 'farm animals/horse'], ['fåret', 'farm animals/sheep'], ['geten', 'farm animals/goat']] },
  { w: 'cykeln', thing: true, pic: 'vehicles/bicycle', clues: ['Två hjul har jag, och jag rullar fram.', 'Jag har ingen motor.', 'Trampa på! Pling, pling, här kommer jag!'], near: [['motorcykeln', 'vehicles/motorcycle'], ['bilen', 'vehicles/car'], ['bussen', 'vehicles/bus']] },
  { w: 'paraplyet', thing: true, pic: 'accessories/umbrella', clues: ['Jag är bra att ha när det regnar.', 'Du håller mig i handen, inte på fötterna.', 'Fäll upp mig, så blir du inte våt.'], near: [['regnrocken', 'sachunterricht/regnjacka'], ['stövlarna', 'clothing/rain_boots'], ['hatten', 'clothing/hat']] },
  { w: 'månen', thing: true, pic: 'weather/moon', clues: ['Högt på himlen lyser jag.', 'Du ser mig bäst när det är natt.', 'Ibland är jag rund, ibland en skära så smal.'], near: [['solen', 'weather/sun'], ['stjärnan', 'christmas/star'], ['ficklampan', 'camping/flashlight']] },
  { w: 'tandborsten', thing: true, pic: 'around the house/toothbrush', clues: ['Jag har ett skaft.', 'Morgon och kväll åker jag in i din mun.', 'Skrubb, skrubb, nu blir alla tänder rena!'], near: [['skeden', 'kitchen tools/spoon'], ['kammen', 'around the house/comb'], ['kvasten', 'around the house/broom']] },
  { w: 'nyckeln', thing: true, pic: 'around the house/key', clues: ['Jag är hård och liten.', 'Jag kan bo i en ficka.', 'Vrid mig ett varv, så är dörren låst.'], near: [['ringen', 'accessories/ring'], ['spiken', 'tools/nail'], ['visselpipan', 'accessories/whistle']] },
  { w: 'grodan', pic: 'pets/frog', clues: ['Jag är grön och bor nära vatten.', 'Jag kan simma.', 'Men helst av allt tar jag stora hopp!'], near: [['sköldpaddan', 'animals/turtle'], ['fisken', 'animals/fish'], ['larven', 'insects and bugs/caterpillar']] },
  { w: 'ekorren', pic: 'forest creatures/squirrel', clues: ['Min päls är röd och svansen yvig.', 'Kottar och nötter är min mat.', 'Jag bor högt uppe i ett träd.'], near: [['räven', 'animals/fox'], ['musen', 'farm animals/mouse'], ['fågeln', 'Things That Fly/bird']] },
  { w: 'snögubben', pic: 'winter/snowman', clues: ['Jag är vit och kall och rund.', 'Mitt på gården står jag en stund.', 'När solen kommer blir jag till vatten.'], near: [['isbjörnen', 'zoo animals/polar_bear'], ['svanen', 'animals/swan'], ['snöflingan', 'winter/snowflake']] },
];
/* ---------------------------------------------------------------- K-944 Dockteater: Pannkakan */
/** lines: what the figure says, never with the sound of the animal: the words give the figure away */
const PLAYERS = [
  { id: 'pannkaka', w: 'pannkakan', pic: 'sachunterricht/pannkaka-rullande', lines: ['Nej, jag rullar, jag rullar!', 'Hoppsan! Nu hoppar jag ur stekpannan.', 'Ingen får äta upp mig!', 'Stekpannan är för varm. Jag rullar min väg!'] },
  { id: 'gumma', w: 'gumman', pic: 'sachunterricht/gumma-stekpanna', lines: ['Stanna! Kom tillbaka till stekpannan!', 'Mina barn är så hungriga. Nu gräddar jag något gott.', 'Vem lämnade dörren öppen? Min pannkaka rullade ut!', 'Vänta lite, barn. Snart är maten klar.'] },
  { id: 'tupp', w: 'tuppen', pic: 'farm animals/rooster', lines: ['Jag var den första som mötte dig!', 'Du kom rullande till mig först av alla!', 'Titta, jag har en röd kam på huvudet. Får jag smaka?', 'Jag väcker alla på gården. Stanna, så jag får smaka!'] },
  { id: 'anka', w: 'ankan', pic: 'farm animals/duck', lines: ['Kom hit till dammen, så jag får smaka!', 'Du mötte tuppen först, och sedan mig.', 'Jag simmar i min damm. Kom närmare!', 'Stanna vid min damm, lilla pannkaka!'] },
  { id: 'gris', w: 'grisen', pic: 'farm animals/pig', lines: ['Sätt dig på mitt tryne, så bär jag dig över.', 'Du kan ju inte simma. Jag kan ta dig över bäcken.', 'Haps! Nu finns det ingen pannkaka kvar.', 'Här vid bäcken står jag och väntar på dig.'] },
];
const NOT_PLAYERS = [['hästen', 'farm animals/horse'], ['kon', 'farm animals/cow'], ['fåret', 'farm animals/sheep'], ['kaninen', 'pets/rabbit'], ['hunden', 'pets/dog'], ['katten', 'pets/cat'], ['geten', 'farm animals/goat'], ['grodan', 'pets/frog']];
/* ---------------------------------------------------------------- K-904 Långa ord och korta ord: s = stavelser */
const WORDLEN = [
  ['tåg', 'vehicles/train', 1], ['buss', 'vehicles/bus', 1], ['ko', 'farm animals/cow', 1], ['val', 'animals/whale', 1], ['hus', 'miscellaneous/house', 1], ['älg', 'animals/moose', 1], ['gran', 'tree/spruce', 1], ['häst', 'farm animals/horse', 1], ['säng', 'furniture/bed', 1], ['båt', 'vehicles/boat', 1], ['tält', 'camping/tent', 1], ['bil', 'vehicles/car', 1], ['mus', 'farm animals/mouse', 1], ['bi', 'sachunterricht/honungsbi', 1], ['ring', 'accessories/ring', 1], ['ost', 'breakfast/cheese', 1],
  ['tiger', 'zoo animals/tiger', 2], ['zebra', 'zoo animals/zebra', 2], ['giraff', 'zoo animals/giraffe', 2], ['traktor', 'vehicles/tractor', 2], ['delfin', 'ocean life/dolphin', 2], ['banan', 'fruits/banana', 2], ['tomat', 'vegetables/tomato', 2], ['myra', 'sachunterricht/myra-ovan', 2], ['nyckel', 'around the house/key', 2], ['uggla', 'animals/owl', 2], ['docka', 'toys/doll', 2],
  ['elefant', 'zoo animals/elephant', 3], ['känguru', 'zoo animals/kangaroo', 3], ['jordgubbe', 'fruits/strawberry', 3], ['ananas', 'fruits/pineapple', 3], ['apelsin', 'fruits/orange', 3], ['paraply', 'accessories/umbrella', 3], ['tandborste', 'around the house/toothbrush', 3], ['grävmaskin', 'vehicles/excavator', 3],
  ['nyckelpiga', 'insects and bugs/ladybug', 4], ['helikopter', 'vehicles/helicopter', 4], ['kanelbulle', 'bakery/cinnamon_roll', 4], ['motorcykel', 'vehicles/motorcycle', 4], ['vattenmelon', 'fruits/watermelon', 4], ['vattenkanna', 'spring/watering_can', 4], ['tvättmaskin', 'around the house/washing_machine', 3],
].map(([w, pic, s]) => ({ w, pic, s }));
/* ---------------------------------------------------------------- K-915, K-912 Två ord blir ett: no letter between the parts */
const COMPOUNDS = [
  { w: 'tandborste', pic: 'around the house/toothbrush', a: ['tand', 'body parts/tooth'], b: ['borste', 'art:borste'] }, { w: 'solhatt', pic: 'beach/sun_hat', a: ['sol', 'weather/sun'], b: ['hatt', 'clothing/hat'] }, { w: 'solros', pic: 'flowers/sunflower', a: ['sol', 'weather/sun'], b: ['ros', 'flowers/rose'] }, { w: 'solstol', pic: 'beach/chair', a: ['sol', 'weather/sun'], b: ['stol', 'furniture/chair'] },
  { w: 'sjöhäst', pic: 'ocean life/sea_horse', a: ['sjö', 'camping/lake'], b: ['häst', 'farm animals/horse'] }, { w: 'sjöstjärna', pic: 'ocean life/starfish', a: ['sjö', 'camping/lake'], b: ['stjärna', 'christmas/star'] }, { w: 'sjölejon', pic: 'ocean life/sea_lion', a: ['sjö', 'camping/lake'], b: ['lejon', 'zoo animals/lion'] },
  { w: 'halsband', pic: 'accessories/necklace', a: ['hals', 'body parts/neck'], b: ['band', 'accessories/ribbon'] }, { w: 'armband', pic: 'accessories/bracelet', a: ['arm', 'body parts/arm'], b: ['band', 'accessories/ribbon'] },
  { w: 'fotboll', pic: 'art:fotboll', a: ['fot', 'body parts/foot'], b: ['boll', 'toys/ball'] }, { w: 'bokhylla', pic: 'around the house/bookshelf', a: ['bok', 'classroom/book'], b: ['hylla', 'furniture/shelf'] },
  { w: 'handväska', pic: 'accessories/handbag', a: ['hand', 'body parts/hand'], b: ['väska', 'beach/beach_bag'] }, { w: 'vattenmelon', pic: 'fruits/watermelon', a: ['vatten', 'art:glas'], b: ['melon', 'breakfast/melon'] },
  { w: 'vattenkanna', pic: 'spring/watering_can', a: ['vatten', 'art:glas'], b: ['kanna', 'kitchen tools/jug'] }, { w: 'snöstövlar', pic: 'clothing/snow_boots', a: ['snö', 'art:sno'], b: ['stövlar', 'clothing/rain_boots'] }, { w: 'regnjacka', pic: 'sachunterricht/regnjacka', a: ['regn', 'weather/rainy'], b: ['jacka', 'clothing/jacket'] }, { w: 'snögubbe', pic: 'winter/snowman', a: ['snö', 'art:sno'], b: ['gubbe', 'art:gubbe'] },
];
/** say A, take away x: left is y (all three have a picture) */
const TAKEAWAY = COMPOUNDS.flatMap((c) => [{ c, gone: c.a, left: c.b }, { c, gone: c.b, left: c.a }])
  .filter((t) => !['sjö', 'snö'].includes(t.left[0]));
const SWAP = [
  { from: ['solhatt', 'beach/sun_hat'], out: 'hatt', in: 'ros', to: ['solros', 'flowers/sunflower'], near: ['solstol', 'beach/chair'] }, { from: ['sjöhäst', 'ocean life/sea_horse'], out: 'häst', in: 'lejon', to: ['sjölejon', 'ocean life/sea_lion'], near: ['sjöstjärna', 'ocean life/starfish'] },
  { from: ['armband', 'accessories/bracelet'], out: 'arm', in: 'hals', to: ['halsband', 'accessories/necklace'], near: ['arm', 'body parts/arm'] }, { from: ['regnjacka', 'sachunterricht/regnjacka'], out: 'jacka', in: 'båge', to: ['regnbåge', 'weather/rainbow'], near: ['regn', 'weather/rainy'] },
  { from: ['badboll', 'beach/beach_ball'], out: 'bad', in: 'fot', to: ['fotboll', 'art:fotboll'], near: ['fot', 'body parts/foot'] }, { from: ['vattenmelon', 'fruits/watermelon'], out: 'melon', in: 'kanna', to: ['vattenkanna', 'spring/watering_can'], near: ['melon', 'breakfast/melon'] },
  { from: ['snögubbe', 'winter/snowman'], out: 'gubbe', in: 'flinga', to: ['snöflinga', 'winter/snowflake'], near: ['gubbe', 'art:gubbe'] }, { from: ['solstol', 'beach/chair'], out: 'stol', in: 'hatt', to: ['solhatt', 'accessories/sun_hat'], near: ['stol', 'furniture/chair'] },
];
/* ---------------------------------------------------------------- K-916 En kloss för varje ljud: ljudenliga ord */
const PHON = [
  ['sol', 'weather/sun'], ['mus', 'farm animals/mouse'], ['ros', 'flowers/rose'], ['bil', 'vehicles/car'], ['båt', 'vehicles/sailboat'], ['hus', 'miscellaneous/house'], ['bok', 'classroom/book'], ['val', 'animals/whale'], ['ost', 'breakfast/cheese'], ['fot', 'body parts/foot'], ['räv', 'animals/fox'],
  ['fisk', 'animals/fish'], ['gran', 'tree/spruce'], ['svan', 'animals/swan'], ['hand', 'body parts/hand'], ['tand', 'body parts/tooth'], ['tält', 'camping/tent'], ['hund', 'pets/dog'], ['larv', 'insects and bugs/caterpillar'], ['stol', 'furniture/chair'], ['myra', 'sachunterricht/myra-ovan'], ['måne', 'weather/moon'],
  ['lampa', 'around the house/lamp'], ['banan', 'fruits/banana'], ['tomat', 'vegetables/tomato'], ['tiger', 'zoo animals/tiger'], ['robot', 'toys/robot'], ['groda', 'pets/frog'], ['spade', 'toys/shovel'],
].map(([w, pic]) => ({ w, pic, n: w.length }));
/* ---------------------------------------------------------------- K-905 Skyltar */
const SIGNS = [
  { id: 'toalett', w: 'toalett', need: 'Du behöver gå på toaletten.', q: 'Vilken skylt letar du efter?' }, { id: 'utgang', w: 'utgång', need: 'Brandlarmet ringer.', q: 'Vilken skylt visar vägen ut?' },
  { id: 'atervinning', w: 'återvinning', need: 'Du har en tom mjölkkartong som kan bli något nytt.', q: 'Vilken skylt letar du efter?' }, { id: 'overgang', w: 'övergångsställe', need: 'Ni ska gå över gatan tillsammans.', q: 'Vilken skylt visar var?' },
  { id: 'stopp', w: 'stopp', need: 'Här måste alla bilar och cyklar stanna.', q: 'Vilken skylt säger det?' }, { id: 'hiss', w: 'hiss', need: 'Ni har en barnvagn och ska högst upp i huset.', q: 'Vilken skylt letar ni efter?' },
  { id: 'cykel', w: 'cykelbana', need: 'Du och mamma ska cykla till skolan.', q: 'Vilken skylt visar var ni ska cykla?' }, { id: 'buss', w: 'busshållplats', need: 'Ni ska åka buss till badhuset.', q: 'Vilken skylt visar var bussen stannar?' },
  { id: 'hjalp', w: 'första hjälpen', need: 'Någon har skurit sig och behöver ett plåster.', q: 'Vilken skylt letar ni efter?' }, { id: 'papper', w: 'papperskorg', need: 'Du har ätit upp glassen. Papperet är kvar.', q: 'Vilken skylt visar var du slänger det?' },
];
/* ---------------------------------------------------------------- K-879 En lapp och en lista */
const OCCASIONS = [
  { id: 'utflykten', w: 'utflykten', card: 'Inbjudan till utflykten', head: 'Till utflykten', list: [['ryggsäck', 'camping/backpack'], ['smörgås', 'art:none'], ['regnjacka', 'sachunterricht/regnjacka'], ['äpple', 'fruits/apple'], ['stövlar', 'clothing/rain_boots'], ['vatten', 'art:glas'], ['karta', 'camping/map']], note: 'Välkommen med på utflykt!' },
  { id: 'bakningen', w: 'fikat', plan: 'bakningen', card: 'Inbjudan till fikat', head: 'När vi ska baka', list: [['ägg', 'At the Supermarket/egg'], ['mjölk', 'breakfast/milk'], ['smör', 'breakfast/butter'], ['skål', 'kitchen tools/bowl'], ['visp', 'kitchen tools/whisk'], ['blåbär', 'fruits/blueberry']], note: 'Välkommen på fika hos oss!' },
  { id: 'kalaset', w: 'kalaset', card: 'Inbjudan till kalaset', head: 'Till kalaset', list: [['ballong', 'toys/balloon'], ['tårta', 'sachunterricht/geburtstagstorte'], ['saft', 'At the Supermarket/juice'], ['paket', 'christmas/present'], ['tallrik', 'kitchen tools/plate'], ['ljus', 'christmas/candle']], note: 'Välkommen på mitt kalas!' },
  { id: 'badet', w: 'badet', card: 'Inbjudan till badet', head: 'Till badet', list: [['badboll', 'beach/beach_ball'], ['solhatt', 'beach/sun_hat'], ['solglasögon', 'accessories/sunglasses'], ['hink', 'toys/bucket'], ['vattenmelon', 'fruits/watermelon'], ['badtofflor', 'beach/flip-flops']], note: 'Välkommen till stranden!' },
];
OCCASIONS[0].list = OCCASIONS[0].list.filter((x) => x[1] !== 'art:none');
/* ---------------------------------------------------------------- K-906 En sak, många språk */
const MANYLANG = [['boll', 'toys/ball'], ['katt', 'pets/cat'], ['hund', 'pets/dog'], ['sol', 'weather/sun'], ['äpple', 'fruits/apple'], ['bok', 'classroom/book'], ['fisk', 'animals/fish'], ['hus', 'miscellaneous/house'], ['blomma', 'spring/flower'], ['bröd', 'bakery/bread'], ['mjölk', 'breakfast/milk'], ['sko', 'sachunterricht/gympasko'], ['måne', 'weather/moon'], ['häst', 'farm animals/horse'], ['stol', 'furniture/chair'], ['fågel', 'spring/bird']];
/* ---------------------------------------------------------------- K-721 Vad är rättvist? */
/** talk: asked afterwards, never before the child has chosen */
const FAIR = {
  gunga: { ask: 'Två barn vill gunga. Bilden har två delar: först och sedan.', ok: 'de turas om', no: 'samma barn gungar hela tiden', talk: 'Hur kan man veta när det är dags att byta?' },
  frukt: { ask: 'Två barn ska dela frukten.', ok: 'båda får lika många', no: 'den ena får många och den andra få', talk: 'Hur kan de dela så att det blir rättvist?' },
  ko: { ask: 'Tre barn vill åka rutschkana.', ok: 'de står i kö', no: 'ett barn tränger sig före', talk: 'Vad kan man säga till den som tränger sig?' },
  kritor: { ask: 'Två barn vill rita med samma kritor.', ok: 'burken står mellan dem, så båda når kritorna', no: 'den ena har burken hos sig, och den andra når den inte', talk: 'Vad kan man säga när man vill låna en krita?' },
  stada: { ask: 'Två barn har lekt med klossarna. Nu ska de städa.', ok: 'båda städar', no: 'den ena städar, och den andra bara tittar på', talk: 'Hur delar ni upp städningen hos er?' },
  pall: { ask: 'Två barn vill ta en bok på hyllan. Det ena barnet är kort.', ok: 'den som inte når får en pall', no: 'den som inte når får ingen hjälp', talk: 'Behöver båda en pall?' },
  pall2: { ask: 'Två barn vill ta en bok på hyllan. Nu finns det pallar.', ok: 'den korta får en hög pall, och den långa når ändå', no: 'båda får likadana pallar, men den korta når ändå inte', talk: 'På den andra bilden fick båda lika höga pallar. Blev det rättvist?' },
  pussel: { ask: 'Två barn lägger pussel. Det ena barnet blir klart först.', ok: 'den som inte är klar får mer tid', no: 'pusslet tas bort från den som inte är klar', talk: 'På den andra bilden fick båda lika mycket tid. Blev det rättvist?' },
  vaska: { ask: 'En stor och en liten ska bära hem maten.', ok: 'den stora bär den tunga kassen, och den lilla bär den lätta', no: 'den lilla får bära den tyngsta kassen', talk: 'Måste alla bära lika mycket?' },
  plats: { ask: 'Två barn vill se bilden på tavlan. Det ena barnet är kort.', ok: 'den korta står framför, så båda ser', no: 'den långa står framför, och den korta ser ingenting', talk: 'Hur kan ni sitta så att alla ser när ni läser?' },
};
/* ---------------------------------------------------------------- K-929 Fråga vidare: off = questions about something else */
const TALK = [
  { pic: 'pets/cat', says: 'Jag har fått en kattunge!', fit: 'Vad heter den?', more: 'Jag har fått en kattunge! Den heter Sotis.', known: 'Vad heter den?', fit3: 'Får den sova i din säng?' },
  { pic: 'beach/wave', says: 'I lördags badade jag i havet.', fit: 'Var vattnet kallt?', more: 'I lördags badade jag i havet. Vattnet var iskallt!', known: 'Var vattnet kallt?', fit3: 'Vem badade du med?' },
  { pic: 'bakery/cinnamon_roll', says: 'Mormor och jag har bakat bullar.', fit: 'Fick du smaka på degen?', more: 'Mormor och jag har bakat bullar. Vi bakade tjugo stycken.', known: 'Hur många bakade ni?', fit3: 'Blev de goda?' },
  { pic: 'sachunterricht/framtand', says: 'Titta, jag har tappat en tand!', fit: 'Hur gick det till?', more: 'Jag har tappat en tand! Den lossnade när jag åt ett äpple.', known: 'Hur gick det till?', fit3: 'Gjorde det ont?' },
  { pic: 'vehicles/train', says: 'Vi ska åka tåg till min farfar.', not: ['Vad är klockan?'], fit: 'När åker ni?', more: 'Vi ska åka tåg till min farfar. Vi åker på fredag.', known: 'När åker ni?', fit3: 'Vad ska ni göra hos farfar?' },
  { pic: 'vehicles/bicycle', says: 'Jag kan cykla utan stödhjul!', fit: 'Vem lärde dig det?', more: 'Jag kan cykla utan stödhjul! Min storebror lärde mig.', known: 'Vem lärde dig det?', fit3: 'Ramlade du någon gång?' },
  { pic: 'forest creatures/hedgehog', says: 'Vi såg en igelkott i trädgården.', fit: 'Vad gjorde igelkotten?', more: 'Vi såg en igelkott i trädgården. Den gömde sig i lövhögen.', known: 'Var gömde den sig?', fit3: 'Var den stor eller liten?' },
  { pic: 'camping/forest', says: 'Jag har byggt en koja i skogen.', fit: 'Vad har du byggt den av?', more: 'Jag har byggt en koja i skogen. Den är av granris och pinnar.', known: 'Vad har du byggt den av?', fit3: 'Får jag se den någon gång?' },
  { pic: 'toys/dinosaur', says: 'Jag har lånat en bok om dinosaurier.', fit: 'Vilken dinosaurie tycker du bäst om?', more: 'Jag har lånat en bok om dinosaurier. Jag tycker bäst om den med den långa halsen.', known: 'Vilken dinosaurie tycker du bäst om?', fit3: 'Vad fick du veta i boken?' },
  { pic: 'toys/baby', says: 'Min lillasyster har lärt sig gå.', fit: 'Hur gammal är hon?', more: 'Min lillasyster har lärt sig gå. Hon är ett år.', known: 'Hur gammal är hon?', fit3: 'Kan hon springa också?' },
];
const OFFTOPIC = ['Får jag låna ditt sudd en stund?', 'Vem har tagit min stol?', 'Har du sett mina vantar någonstans?', 'Är det gympa i dag?', 'Kan du öppna dörren åt mig?', 'Ska vi städa nu?', 'Vad är klockan?', 'Vet du var min penna ligger?'];
/* ---------------------------------------------------------------- K-932 Vem kan hjälpa mig? */
/** lines: [what has happened, a small picture of it (never the grown-up, never the tool)] */
const HELPERS = [
  { id: 'skoterska', w: 'skolsköterskan', pic: 'sachunterricht/skolskoterska', job: 'kollar hur du växer, ser och hör, och kan hjälpa till om du har gjort dig illa', lines: [['Du har ramlat och det blöder från knät.', 'body parts/knee'], ['En geting har stuckit dig i handen.', 'insects and bugs/wasp'], ['Du ska få veta hur lång du är och hur bra du ser.', 'art:matt'], ['Du har plötsligt väldigt ont i örat.', 'body parts/ear']] },
  { id: 'vaktmastare', w: 'vaktmästaren', pic: 'sachunterricht/vaktmastare', job: 'lagar och ser till att allt fungerar i skolan', lines: [['Lampan i kapprummet är trasig.', 'art:taklampa'], ['En kran droppar hela tiden.', 'around the house/faucet'], ['Dörren till förrådet går inte att stänga.', 'art:dorr'], ['Ett bord har fått ett löst ben.', 'art:bordsben']] },
  { id: 'bibliotekarie', w: 'bibliotekarien', pic: 'classroom/librarian', job: 'hjälper dig att hitta böcker', lines: [['Du vill låna en bok om rymden.', 'art:rymdbok'], ['Du hittar inte hyllan med sagoböcker.', 'art:sagobok'], ['Du vill veta om det finns böcker på ditt modersmål.', 'art:sprakbok'], ['Du ska lämna tillbaka tre lånade böcker.', 'art:bockerna']] },
  { id: 'kock', w: 'kocken i matsalen', pic: 'occupations/chef', job: 'lagar skolmaten', lines: [['Du undrar vad det är i dagens soppa.', 'sachunterricht/suppe'], ['Du tål inte mjölk. Du och din lärare vill veta vad du kan äta i dag.', 'breakfast/milk'], ['Du vill veta vad som finns i brödet.', 'bakery/bread'], ['Du vill tacka för den goda maten.', 'art:tallrik']] },
];
const ASK = [
  { pic: 'clothing/jacket', sit: 'Dragkedjan i din jacka har fastnat.', right: 'Kan du hjälpa mig med dragkedjan?', wrong: ['Det går inte, det går aldrig att klä på sig!', 'Dumma jacka!'] },
  { pic: 'sachunterricht/gympasko', sit: 'Din ena sko är borta i hallen.', right: 'Kan du hjälpa mig att leta efter min sko?', wrong: ['Alla andra har ju redan gått ut utan mig, de väntar aldrig!', 'Var är den, var är den?'] },
  { pic: 'classroom/scissors', sit: 'Det är svårt att klippa i det tjocka papperet.', right: 'Kan du visa hur jag ska klippa?', wrong: ['Usch, vad tråkigt det är att klippa i dag!', 'Jag kan ingenting!'] },
  { pic: 'breakfast/milk', sit: 'Du har spillt mjölk på bordet.', right: 'Jag har spillt. Får jag en trasa?', wrong: ['Hoppsan, vad konstigt det blev överallt nu!', 'Det var inte jag!'] },
  { pic: 'toys/ball', sit: 'Bollen har fastnat uppe på taket.', right: 'Kan du ta ner bollen från taket?', wrong: ['Åh nej, nu är hela leken alldeles förstörd!', 'Kom hit, kom hit!'] },
  { pic: 'camping/backpack', sit: 'Du når inte din ryggsäck på hängaren.', right: 'Kan du ta ner min ryggsäck, är du snäll?', wrong: ['Vem har hängt den där så dumt?', 'Jag vill gå hem!'] },
  { pic: 'sachunterricht/penna-av', sit: 'Din penna gick av.', right: 'Min penna gick av. Får jag en ny?', wrong: ['Nu tänker jag inte rita något mer i dag!', 'Åh, inte nu igen!'] },
  { pic: 'At the Supermarket/water', sit: 'Locket på din vattenflaska sitter för hårt.', right: 'Kan du skruva av locket åt mig?', wrong: ['Den här flaskan är den dummaste i hela världen!', 'Öppna dig!'] },
  { pic: 'around the house/toilet', sit: 'Ni har samling, och du behöver gå på toaletten.', right: 'Får jag gå på toaletten?', wrong: ['Åh, vad länge vi ska sitta här i dag!', 'Oj, oj, oj!'] },
  { pic: 'classroom/paper', sit: 'Du förstår inte vad ni ska göra med papperet.', right: 'Kan du förklara en gång till?', wrong: ['Det här är alldeles för svårt för mig!', 'Jag gör ingenting!'] },
];
/* ---------------------------------------------------------------- K-945 Faktaboken (facts: SOURCES.md) */
const FACTS = [
  { id: 'ekorre', w: 'Ekorren', pic: 'forest creatures/squirrel', text: 'Ekorren bor i skogen. Högt uppe i ett träd bygger den ett bo av kvistar, mossa och gräs. Ekorren äter frön ur kottar, nötter och svamp. På hösten gömmer den mat på många ställen, till exempel svamp. Ekorren sover inte hela vintern. När det är kallt äter den maten som den har gömt.',
    qs: [{ q: 'Var bygger ekorren sitt bo?', a: 'i ett träd', right: ['träd', 'tree/spruce'], wrong: [['hål i marken', 'art:hal'], ['sjö', 'camping/lake']] }, { q: 'Vad äter ekorren?', a: 'frön ur kottar', right: ['kotte', 'winter/pinecone'], wrong: [['fisk', 'animals/fish'], ['ost', 'breakfast/cheese']] }, { q: 'Vad är boet byggt av?', a: 'kvistar (och mossa och gräs)', right: ['kvist', 'winter/pine'], wrong: [['sten', 'camping/rock'], ['sand', 'summer/sand']] }, { q: 'Vad gömmer ekorren på hösten?', a: 'mat, till exempel svamp', right: ['svamp', 'sachunterricht/karljohan'], wrong: [['fisk', 'animals/fish'], ['snäcka', 'beach/seashell']] }] },
  { id: 'myra', w: 'Myran', pic: 'sachunterricht/myra-ovan', text: 'Myran är liten, men stark. Den kan bära saker som väger mer än den själv. I skogen bor många, många tusen myror tillsammans i en stor stack. Stacken är byggd av barr, små kvistar och annat från marken. Myran är en insekt. Alla insekter har sex ben.',
    qs: [{ q: 'Var bor myrorna i sin stack?', a: 'i skogen', right: ['skog', 'camping/forest'], wrong: [['sjö', 'camping/lake'], ['hav', 'beach/wave']] }, { q: 'Vad är stacken byggd av?', a: 'barr (och små kvistar)', right: ['barr', 'winter/pine'], wrong: [['snäcka', 'beach/seashell'], ['snö', 'winter/snowflake']] }, { q: 'Hur många ben har myran?', a: 'sex', nums: [6, [2, 4, 8, 10]] }] },
  { id: 'igelkott', w: 'Igelkotten', pic: 'forest creatures/hedgehog', text: 'Igelkotten har vassa taggar på ryggen. När den blir rädd rullar den ihop sig, rund som en boll. På natten letar den mat. Den äter daggmaskar, sniglar och insekter. På hösten kryper igelkotten ner i en hög med löv. Där sover den hela vintern.',
    qs: [{ q: 'Hur ser igelkotten ut när den är rädd?', a: 'rund som en boll', right: ['boll', 'toys/ball'], wrong: [['orm', 'zoo animals/snake'], ['stjärna', 'christmas/star']] }, { q: 'Vad äter igelkotten?', a: 'sniglar (och daggmaskar och insekter)', right: ['snigel', 'forest creatures/snail'], wrong: [['kotte', 'winter/pinecone'], ['banan', 'fruits/banana']] }, { q: 'När letar igelkotten mat?', a: 'på natten', right: ['måne', 'weather/moon'], wrong: [['sol', 'weather/sun'], ['regnbåge', 'weather/rainbow']] }, { q: 'Var sover igelkotten på vintern?', a: 'i en hög med löv', right: ['lövhög', 'sachunterricht/lovhog'], wrong: [['sjö', 'camping/lake'], ['träd', 'tree/spruce']] }] },
  { id: 'bi', w: 'Honungsbiet', pic: 'sachunterricht/honungsbi', text: 'Honungsbiet flyger från blomma till blomma. Där hämtar det söt nektar. Biet bär hem nektarn till kupan, och där gör bina honung av den. Biet har fyra vingar. Biet är en insekt, precis som myran, och har sex ben.',
    qs: [{ q: 'Var hämtar biet nektar?', a: 'i blommor', right: ['blomma', 'spring/flower'], wrong: [['löv', 'miscellaneous/leaf'], ['vatten', 'weather/raindrop']] }, { q: 'Vad gör bina av nektarn?', a: 'honung', right: ['honung', 'breakfast/honey'], wrong: [['mjölk', 'breakfast/milk'], ['sylt', 'breakfast/jam']] }, { q: 'Vart bär biet nektarn?', a: 'hem till kupan', right: ['kupa', 'sachunterricht/bikupa'], wrong: [['fågelbo', 'spring/nest'], ['myrstack', 'sachunterricht/myrstack']] }, { q: 'Hur många vingar har biet?', a: 'fyra', nums: [4, [2, 3, 6, 8]] }] },
];
/* ---------------------------------------------------------------- K-947 Steg för steg */
const HOWTO = [
  { id: 'krasse', w: 'Så krasse', steps: [['Lägg bomull på ett fat och häll på vatten, så att bomullen blir våt.', 'krasse1'], ['Strö ut krassefrön på bomullen.', 'krasse2'], ['Håll bomullen våt. Vänta tills små gröna blad tittar fram.', 'krasse3'], ['Klipp krassen när den är några centimeter hög, efter en till två veckor.', 'krasse4']] },
  { id: 'saft', w: 'Blanda saft', steps: [['Häll lite saft i kannan.', 'saft1'], ['Fyll på med vatten.', 'saft2'], ['Rör om med en lång sked.', 'saft3'], ['Häll upp i ett glas och drick.', 'saft4']] },
  { id: 'macka', w: 'Gör en smörgås', steps: [['Ta fram en skiva bröd.', 'macka1'], ['Bred smör på brödet.', 'macka2'], ['Lägg på en skiva ost.', 'macka3'], ['Lägg gurka överst.', 'macka4']] },
  { id: 'sno', w: 'Bygg en snögubbe', steps: [['Rulla en stor snöboll.', 'sno1'], ['Lägg en mindre boll ovanpå.', 'sno2'], ['Lägg den minsta bollen högst upp.', 'sno3'], ['Sätt dit ögon, näsa, armar och hatt.', 'sno4']] },
  { id: 'band', w: 'Gör ett halsband av pärlor', steps: [['Klipp av en bit snöre.', 'band1'], ['Gör en stor knut i ena änden.', 'band2'], ['Trä på pärlor i olika färger.', 'band3'], ['Knyt ihop snöret. Halsbandet är klart!', 'band4']] },
  { id: 'katt', w: 'Rita en katt', steps: [['Rita en stor cirkel.', 'katt1'], ['Rita två spetsiga öron.', 'katt2'], ['Rita ögon, nos och mun.', 'katt3'], ['Rita morrhår på båda sidorna.', 'katt4']] },
];
/* ---------------------------------------------------------------- K-948 Bok, film eller ljudbok? */
const MEDIA_SAYS = {
  bok: ['Jag bläddrar från sida till sida.', 'Pappa läser högt, och jag pekar på bilderna på sidan.', 'Jag lägger i ett bokmärke, så att jag hittar tillbaka till sidan.', 'Sidorna är av papper, och jag vänder dem försiktigt.', 'Jag letar upp sidan med den stora draken.'],
  film: ['Vi sitter i soffan och ser hur draken flyger över skärmen.', 'Bilderna rör sig, och jag hör vad alla säger.', 'Jag ser hur hästarna galopperar på skärmen.', 'Vi trycker på paus, och då står bilden stilla.'],
  ljud: ['Jag blundar och lyssnar på sagan i hörlurarna.', 'En inspelad röst läser, och det finns inga sidor att bläddra i.', 'Vi lyssnar på en inspelad saga i bilens högtalare.', 'Jag trycker på play. Då hör jag en röst men ser inga bilder.', 'Högtalaren läser sagan för mig medan jag lägger pussel.'],
};
/* ---------------------------------------------------------------- K-949 Affischer */
const POSTERS = [
  { title: 'Borsta tänderna morgon och kväll!', pic: 'sachunterricht/leende-mun', do: ['borsta tänderna', 'around the house/toothbrush'] }, { title: 'Släng skräpet i soptunnan!', pic: 'art:skrap', do: ['slänga skräpet', 'around the house/trash_can'] },
  { title: 'Kom till skolans loppis!', pic: 'toys/teddy_bear', do: ['gå till loppisen och handla', 'accessories/purse'] }, { title: 'Låna en bok till lovet!', pic: 'around the house/bookshelf', do: ['låna och läsa en bok', 'activities/reading'] },
  { title: 'Sjung med oss i kören!', pic: 'music/note', do: ['sjunga', 'activities/singing'] }, { title: 'Välkommen till simskolan!', pic: 'beach/wave', do: ['simma', 'activities/swimming'] },
  { title: 'Hjälp till att vattna skolans blommor!', pic: 'spring/flower', do: ['vattna', 'spring/watering_can'] }, { title: 'Tvätta händerna före maten!', pic: 'body parts/hand', do: ['tvätta händerna', 'around the house/faucet'] },
  { title: 'Spela fotboll med oss!', pic: 'art:mal', do: ['spela fotboll', 'activities/soccer'] }, { title: 'Häng upp din jacka!', pic: 'clothing/jacket', do: ['hänga upp jackan', 'art:krok'] },
].filter((p) => p.do[1] !== 'art:krok');
const WANTS = {
  vill: ['Kom till skolans loppis på lördag!', 'Borsta tänderna morgon och kväll!', 'Släng skräpet i papperskorgen!', 'Låna en bok till sommarlovet!', 'Tvätta händerna före maten!', 'Var med och städa skolgården på torsdag!'],
  berattar: ['Det var en gång en liten mus som bodde i en sko.', 'I går hittade Ebba en igelkott under trappan.', 'Haren sprang över ängen och gömde sig i skogen.', 'När solen gick upp vaknade björnen.', 'Vi åkte till havet och letade snäckor.', 'Den gamla traktorn hade stått i ladan hela vintern.'],
};
/* ---------------------------------------------------------------- K-935 Smyga, skutta, kliva: also = others that move so too */
const MOVERS = { katt: 'pets/cat', kanin: 'pets/rabbit', anka: 'farm animals/duck', stork: 'birds 2/stork', orm: 'zoo animals/snake', krabba: 'ocean life/crab', snigel: 'forest creatures/snail', björn: 'forest creatures/bear', häst: 'farm animals/horse', fjäril: 'insects and bugs/butterfly', fisk: 'animals/fish', groda: 'pets/frog', örn: 'sachunterricht/havsorn', larv: 'insects and bugs/caterpillar', gris: 'farm animals/pig', räv: 'animals/fox', ko: 'farm animals/cow', älg: 'animals/moose', ekorre: 'forest creatures/squirrel', mus: 'farm animals/mouse', delfin: 'ocean life/dolphin' };
const VERBS = [
  { v: 'skutta', who: 'kanin', lv: [1, 3], q: 'Vem skuttar fram över gräset med långa öron?', also: ['groda', 'räv', 'häst', 'ekorre'] }, { v: 'vagga', who: 'anka', lv: [1, 3], q: 'Vem vaggar från sida till sida ner till dammen?', also: ['björn'] },
  { v: 'smyga', who: 'katt', lv: [1, 3], q: 'Vem smyger på mjuka tassar efter en fågel?', also: ['räv', 'orm', 'stork', 'mus'] }, { v: 'kliva', who: 'stork', lv: [1, 3], q: 'Vem kliver fram i vattnet på höga, smala ben?', also: ['häst', 'ko', 'älg'] },
  { v: 'slingra', who: 'orm', lv: [1, 3], q: 'Vem slingrar sig fram utan ben?', also: ['fisk', 'larv', 'snigel'] }, { v: 'simma', who: 'fisk', lv: [1], q: 'Vem simmar med fenor under vattnet?', also: ['anka', 'groda', 'krabba', 'orm', 'björn', 'häst', 'gris', 'älg', 'delfin'] },
  { v: 'klättra', who: 'ekorre', lv: [1, 3], q: 'Vem klättrar fort uppför trädet med sin yviga svans?', also: ['katt', 'björn', 'larv', 'orm', 'snigel', 'mus', 'krabba'] }, { v: 'fladdra', who: 'fjäril', lv: [1, 3], q: 'Vem fladdrar från blomma till blomma?', also: ['örn', 'anka', 'stork'] },
  { v: 'kravla', who: 'krabba', lv: [2, 3], q: 'Vem kravlar på många ben mellan stenarna på stranden?', also: ['larv'] }, { v: 'lunka', who: 'björn', lv: [2, 3], q: 'Vem lunkar långsamt och tungt genom skogen?', also: ['ko', 'gris', 'häst', 'räv', 'älg'] },
  { v: 'galoppera', who: 'häst', lv: [2, 3], q: 'Vem galopperar så att hovarna dundrar?', also: ['ko', 'gris', 'älg'] }, { v: 'hoppa', who: 'groda', lv: [2], q: 'Vem hoppar med långa bakben vid dammen?', also: ['kanin', 'katt', 'räv', 'häst', 'ekorre', 'mus', 'fisk', 'delfin'] },
  { v: 'krypa', who: 'snigel', lv: [2], q: 'Vem kryper så sakta att den lämnar ett blankt spår?', also: ['larv', 'krabba', 'orm', 'mus'] }, { v: 'sväva', who: 'örn', lv: [2, 3], q: 'Vem svävar högt i luften på breda vingar?', also: ['stork', 'fjäril', 'anka'] },
  { v: 'trampa', who: 'älg', lv: [2], q: 'Vem trampar tungt genom snön med stora horn på huvudet?', also: ['björn', 'häst', 'ko', 'gris'] }, { v: 'trippa', who: 'mus', lv: [2, 3], q: 'Vem trippar fram på pyttesmå fötter?', also: ['katt', 'krabba', 'ekorre', 'räv', 'anka', 'gris'] },
  { v: 'paddla', who: 'anka', lv: [2], q: 'Vem paddlar över dammen med sina breda fötter?', also: ['groda', 'häst', 'gris', 'älg', 'björn', 'delfin'] },
  { v: 'dyka', who: 'delfin', lv: [2], q: 'Vem dyker djupt och hoppar sedan högt över vågorna?', also: ['fisk', 'anka', 'groda', 'örn', 'krabba'] },
];
const DEF = { katt: 'katten', kanin: 'kaninen', anka: 'ankan', stork: 'storken', orm: 'ormen', krabba: 'krabban', snigel: 'snigeln', björn: 'björnen', häst: 'hästen', fjäril: 'fjärilen', fisk: 'fisken', örn: 'örnen', groda: 'grodan', älg: 'älgen', delfin: 'delfinen', ekorre: 'ekorren', mus: 'musen' };
/* ---------------------------------------------------------------- K-951 Jag väljer en bok: t = topics that would fit too */
const BOOKS = [
  { id: 'igel', title: 'Allt om igelkotten', pic: 'forest creatures/hedgehog', wish: 'Ebbe undrar vad igelkottar äter.', t: 'djur' }, { id: 'raket', title: 'Raketen till månen', pic: 'vehicles/rocket', wish: 'Lo älskar rymden.', t: 'rymd' },
  { id: 'baka', title: 'Vi bakar bullar', pic: 'bakery/cinnamon_roll', wish: 'Sami vill baka något gott med farmor.', t: 'mat' }, { id: 'fisk', title: 'Fiskarna i havet', pic: 'animals/fish', wish: 'Alma vill veta mer om dem som bor under vattnet.', t: 'hav' },
  { id: 'drake', title: 'Draken som blev snuvig', pic: 'Things That Fly/dragon', wish: 'Nils vill ha en saga om en drake.', t: 'saga' }, { id: 'solros', title: 'Så växer solrosen', pic: 'flowers/sunflower', wish: 'Iris vill så ett frö och se det växa.', t: 'odla' },
  { id: 'grav', title: 'Stora grävmaskiner', pic: 'vehicles/excavator', wish: 'Leo tycker om maskiner som gräver djupa hål.', t: 'maskin' }, { id: 'boll', title: 'Mål! Vi spelar fotboll', pic: 'art:fotboll', wish: 'Elsa vill bli bättre på att spela boll.', t: 'sport' },
  { id: 'sang', title: 'Våra roligaste sånger', pic: 'music/note', wish: 'Ali vill sjunga med sin lillebror.', t: 'musik' }, { id: 'dino', title: 'När dinosaurierna levde', pic: 'toys/dinosaur', wish: 'Vera undrar vilka djur som levde för länge sedan.', t: 'dino' },
  { id: 'mane', title: 'Nu sover alla djuren', pic: 'sachunterricht/bjorn-sover', wish: 'Hugo vill ha en lugn saga att somna till.', t: 'natt' }, { id: 'tag', title: 'Tåget som tog fel väg', pic: 'vehicles/train', wish: 'Maja vill ha en rolig bok om ett tåg.', t: 'tag' },
];
const REASONS = [{ w: 'Den är rolig.', pic: 'emotions/merry' }, { w: 'Den är spännande.', pic: 'emotions/surprised' }, { w: 'Den är fin att titta i.', pic: 'body parts/eye' }, { w: 'Jag lär mig något.', draw: 'bulb' }];
/* ---------------------------------------------------------------- K-907 Jag berättar, du skriver */
const TOPICS = [['utflykten', 'activities/hiking'], ['bakningen', 'activities/baking'], ['badet', 'activities/swimming'], ['snön', 'winter/sledding'], ['kalaset', 'sachunterricht/geburtstagstorte'], ['fotbollen', 'activities/soccer'], ['lekparken', 'activities/playground'], ['musiken', 'activities/singing'], ['skogen', 'camping/forest'], ['cykelturen', 'activities/biking']];
/* ---------------------------------------------------------------- K-821 Räknehändelser */
const COUNTERS = [
  { id: 'kottar', pic: 'winter/pinecone', add: (a, b) => `Vi samlar kottar i skogen. Alma hittar ${a} kottar. Nils hittar ${b === 1 ? '1 kotte' : b + ' kottar'}. Hur många kottar har de tillsammans?`, sub: (a, b) => `På bänken ligger ${a} kottar. Ekorren tar ${b} av dem. Hur många kottar är kvar?` },
  { id: 'bullar', pic: 'bakery/cinnamon_roll', add: (a, b) => `På fatet ligger ${a} bullar. Mormor lägger dit ${b} till. Hur många bullar ligger på fatet nu?`, sub: (a, b) => `På fatet ligger ${a} bullar. Vi äter upp ${b}. Hur många bullar är kvar?` },
  { id: 'fåglar', pic: 'spring/bird', add: (a, b) => `Vid fågelbordet sitter ${a} fåglar. Det kommer ${b} till. Hur många fåglar är det nu?`, sub: (a, b) => `Vid fågelbordet sitter ${a} fåglar. ${b} flyger sin väg. Hur många fåglar är kvar?` },
  { id: 'bilar', pic: 'vehicles/car', add: (a, b) => `I garaget står ${a} leksaksbilar. Leo kör in ${b} till. Hur många bilar står det i garaget?`, sub: (a, b) => `I garaget står ${a} leksaksbilar. Leo kör ut ${b}. Hur många bilar är kvar?` },
  { id: 'äpplen', pic: 'fruits/apple', add: (a, b) => `I korgen ligger ${a} äpplen. Vi plockar ${b} till. Hur många äpplen är det i korgen?`, sub: (a, b) => `I korgen ligger ${a} äpplen. Vi delar ut ${b}. Hur många äpplen är kvar?` },
  { id: 'ballonger', pic: 'toys/balloon', add: (a, b) => `På dörren hänger ${a} ballonger. Pappa hänger upp ${b} till. Hur många hänger det nu?`, sub: (a, b) => `På dörren hänger ${a} ballonger. ${b} går sönder. Hur många ballonger är kvar?` },
];
/* ================================================================ the new types */
/* K-081 Ord som värmer och ord som sårar */
/** level 1: plain sentences; level 2: the child has to think of how it sounds to the one who hears it */
const WARM = ['Vill du vara med och leka?', 'Vad fint du har ritat!', 'Jag saknade dig i går!', 'Tack för hjälpen!', 'Kom, du kan sitta bredvid mig!', 'Vad roligt att du är här!', 'Du är en bra kompis.', 'Vi väntar på dig!'];
const HURT = ['Du får inte vara med!', 'Din teckning är ful.', 'Du är jättedålig på det här!', 'Gå härifrån!', 'Du kan ju ingenting.', 'Ingen vill leka med dig.', 'Vilken larvig mössa du har!', 'Ha ha, du ramlade!'];
const WARM2 = ['Det gör inget att du spillde. Vi torkar upp det.', 'Du får välja lek i dag.', 'Jag tänkte på dig när du var sjuk.', 'Ska vi göra det tillsammans?', 'Jag har sparat en plats åt dig.', 'Ta den tid du behöver.'];
const HURT2 = ['Jaha, ska du också vara med?', 'Vi är redan tillräckligt många.', 'Det där kan till och med min lillebror.', 'Du är alltid sist.', 'Alla är bjudna på mitt kalas utom du.', 'Varför pratar du så konstigt?'];
/** ”Stopp!” and ”Sluta!” are never sentences to soften: a child may always say them */
const BETTER = [
  { bad: 'Flytta på dig!', good: 'Kan du flytta dig lite?', sour: ['Du sitter alltid i vägen för mig!', 'Stick härifrån!'] }, { bad: 'Ge mig den!', good: 'Får jag låna den när du är klar?', sour: ['Du har alltid allting, det är så orättvist!', 'Du är jättesnål!'] },
  { bad: 'Du gör fel!', good: 'Vill du att jag visar hur jag gör?', sour: ['Alla andra kan det här, men inte du!', 'Det blir aldrig bra!'] }, { bad: 'Tyst!', good: 'Kan du viska? Jag vill höra sagan.', sour: ['Du bara pratar och pratar hela tiden!', 'Håll tyst någon gång!'] },
  { bad: 'Du får inte vara med!', good: 'Vill du vara med i nästa omgång?', sour: ['Vi vill inte ha dig här när vi leker!', 'Du förstör för oss!'] }, { bad: 'Den är min!', good: 'Du får den när jag är klar.', sour: ['Du ska alltid ta alla mina saker!', 'Rör inte mina grejer!'] },
];
/* K-084 Vi spelar en ljudsaga: loud / fast */
/** in the order in which they can happen on the way home; until dry it rains */
const SOUNDSTORY = [
  { id: 'aska', w: 'åskan', pic: 'sachunterricht/askmoln', loud: true, t: 'Plötsligt mullrar åskan långt borta: BRRROOM!' }, { id: 'stampa', w: 'stövlarna', pic: 'clothing/rain_boots', loud: true, fast: false, t: 'Alva och Nils låtsas vara jättar i stövlar. De stampar långsamt: DUNK … DUNK …' },
  { id: 'lastbil', w: 'lastbilen', pic: 'vehicles/dump_truck', loud: true, t: 'En stor lastbil dundrar förbi: VROOOM!' }, { id: 'snigel', w: 'snigeln', pic: 'forest creatures/snail', loud: false, fast: false, t: 'På ett vått blad kryper en snigel, alldeles sakta: sss … sss …' },
  { id: 'mus', w: 'musen', pic: 'farm animals/mouse', loud: false, fast: true, t: 'En liten mus springer fort, fort över stigen: tipp tipp tipp.' }, { id: 'fjaril', dry: true, w: 'fjärilen', pic: 'insects and bugs/butterfly', loud: false, fast: true, t: 'En fjäril fladdrar snabbt med sina tunna vingar: fladder fladder fladder.' },
  { id: 'hast', dry: true, w: 'hästen', pic: 'farm animals/horse', loud: true, fast: true, t: 'Där galopperar en häst över ängen: KLAPP KLAPP KLAPP KLAPP!' }, { id: 'lov', dry: true, w: 'lövet', pic: 'miscellaneous/leaf', loud: false, fast: false, t: 'Ett löv faller sakta, sakta till marken: schhh …' },
  { id: 'tag', dry: true, w: 'tåget', pic: 'vehicles/train', loud: true, fast: true, t: 'Tåget rusar över bron: DUNKA DUNKA DUNKA DUNK!' }, { id: 'bjorn', dry: true, w: 'björnen', pic: 'toys/teddy_bear', loud: true, fast: false, t: 'Nu leker Nils att han är en stor björn. Han går långsamt: DOFF … DOFF …' },
  { id: 'katt', dry: true, w: 'katten', pic: 'pets/cat', loud: false, fast: false, t: 'Vid grinden smyger katten sakta på mjuka tassar: tass … tass …' }, { id: 'bebis', dry: true, w: 'bebisen som ska sova', pic: 'toys/baby', loud: false, t: 'Utanför huset står en barnvagn. Bebisen ska sova. Schh, viskar Alva och Nils.' },
];
/* K-086 Lär ut en lek: what do you need? */
const GAMES = [{ w: 'hoppa rep', need: 'rep', ask: 'Två snurrar och en hoppar. Vad behövs?' }, { w: 'ha dragkamp', s: 'dragkamp', need: 'rep', ask: 'Vi ska ha dragkamp. Vad behövs?' }, { w: 'spela fotboll', need: 'boll', ask: 'Vi ska skjuta i mål. Vad behövs?' }, { w: 'spela brännboll', need: 'boll', ask: 'Vi ska slå långt med slagträet och springa. Vad behövs?' }, { w: 'kasta prick mot en vägg', need: 'boll', ask: 'Vi ska kasta prick mot en vägg. Vad behövs?' }, { w: 'hoppa hage', need: 'krita', ask: 'Vi ska rita en hage och hoppa i den. Vad behövs?' }, { w: 'rita en bana på asfalten', need: 'krita', ask: 'Vi ska rita en bana på asfalten. Vad behövs?' }];
/* ---------------------------------------------------------------- G1-539 Hemligt meddelande */
/**
 * CODEPICS: a picture stands for the first sound of its name; every name is certain and its first sound is the plain sound of
 * the letter (never sj, tj, a soft g or k, or an o that sounds like å). N, O, U, Å, Ä, Ö and I have one picture each.
 * CODES: the messages of each level [ord, bild, ledtråd]: every letter is heard as it is written (no double letters, no ng).
 * Level 3: a colour and a thing that has that colour in its picture.
 */
const CODEPICS = {
  A: [['apa', 'zoo animals/monkey'], ['ananas', 'fruits/pineapple']], B: [['banan', 'fruits/banana'], ['boll', 'toys/ball']], D: [['docka', 'toys/doll'], ['delfin', 'animals/dolphin']], E: [['elefant', 'animals/elephant'], ['ekorre', 'camping/squirrel']],
  F: [['fot', 'body parts/foot'], ['fisk', 'animals/fish']], G: [['gurka', 'vegetables/cucumber'], ['gaffel', 'kitchen tools/fork']], H: [['hatt', 'accessories/hat'], ['hund', 'pets/dog'], ['hus', 'miscellaneous/house']], I: [['igelkott', 'forest creatures/hedgehog']],
  K: [['katt', 'pets/cat'], ['kanin', 'farm animals/rabbit']], L: [['lejon', 'zoo animals/lion'], ['lampa', 'around the house/lamp']], M: [['mus', 'farm animals/mouse'], ['morot', 'vegetables/carrot'], ['måne', 'weather/moon']], N: [['nyckel', 'around the house/key']],
  O: [['orm', 'zoo animals/snake']], P: [['pingvin', 'animals/penguin'], ['päron', 'fruits/pear']], R: [['robot', 'toys/robot'], ['räv', 'animals/fox'], ['ros', 'flowers/rose']], S: [['sax', 'classroom/scissors'], ['sol', 'weather/sun']],
  T: [['tomat', 'vegetables/tomato'], ['tiger', 'zoo animals/tiger'], ['tåg', 'vehicles/train']], U: [['uggla', 'animals/owl']], V: [['vante', 'clothing/mitten']], Å: [['åsna', 'farm animals/donkey']], Ä: [['äpple', 'fruits/apple']], Ö: [['öga', 'body parts/eye']],
};
const CODES = {
  1: [['is', 'winter/ice', 'Det är kallt och hårt, och man kan åka skridskor på det.'], ['ko', 'farm animals/cow', 'Den äter gräs och ger mjölk.'], ['bi', 'sachunterricht/honungsbi', 'Det surrar och flyger från blomma till blomma.'], ['sol', 'weather/sun', 'Den lyser på dagen.'], ['ros', 'flowers/rose', 'Det är en blomma med taggar.'],
    ['hus', 'miscellaneous/house', 'Man bor i det.'], ['båt', 'vehicles/sailboat', 'Den flyter på vattnet.'], ['tåg', 'vehicles/train', 'Det åker på räls.'], ['räv', 'animals/fox', 'Den bor i skogen och har en yvig svans.'], ['säl', 'zoo animals/seal', 'Den simmar i havet och vilar på klipporna.']],
  2: [['fisk', 'animals/fish', 'Den har fenor och simmar.'], ['hand', 'body parts/hand', 'Den har fem fingrar.'], ['hund', 'pets/dog', 'Den skäller och viftar på svansen.'], ['måne', 'weather/moon', 'Den syns på himlen på natten.'], ['gris', 'farm animals/pig', 'Den bor på en bondgård och har tryne.'],
    ['stol', 'furniture/chair', 'Man sitter på den.'], ['larv', 'insects and bugs/caterpillar', 'Den äter blad och blir en fjäril.'], ['häst', 'farm animals/horse', 'Man kan rida på den.'], ['vas', 'around the house/vase', 'Man ställer blommor i den.'], ['fot', 'body parts/foot', 'Den har fem tår.']],
  3: [['grå mus', 'farm animals/mouse', 'ett litet djur med lång svans'], ['blå val', 'beach/whale', 'ett mycket stort djur som bor i havet'], ['röd bok', 'classroom/book', 'något som man läser i'], ['grön bil', 'vehicles/car', 'något som man åker i'], ['röd lök', 'At the Supermarket/onion', 'något som växer i jorden och svider i ögonen när man skär det'],
    ['brun apa', 'zoo animals/monkey', 'ett djur som klättrar i träd'], ['vit tand', 'body parts/tooth', 'något som man har i munnen'], ['vit svan', 'animals/swan', 'en stor fågel med lång hals'], ['grön gran', 'tree/spruce', 'något som växer i skogen och har barr']],
};
/* ---------------------------------------------------------------- K-613 Måla dagarna */
/** the twelve months in the order of the school year: what is the same every year. pic = something of the season outside, talk = asked about it */
const MONTHS = [
  { w: 'augusti', nr: 'åttonde', days: 31, pic: 'fruits/blueberry', talk: 'Bilden visar ett blåbär. Vilka bär har ni ätit i sommar?' }, { w: 'september', nr: 'nionde', days: 30, pic: 'fruits/apple', talk: 'Bilden visar ett äpple. Vad är moget ute nu?' },
  { w: 'oktober', nr: 'tionde', days: 31, pic: 'miscellaneous/leaf', talk: 'Bilden visar ett löv. Vilka färger har löven där ni bor?' }, { w: 'november', nr: 'elfte', days: 30, pic: 'clothing/rain_boots', talk: 'Bilden visar stövlar. Vilka kläder behövs ute nu?' },
  { w: 'december', nr: 'tolfte', days: 31, pic: 'weather/snowflake', talk: 'Bilden visar en snöflinga. Har det snöat hos er än?' }, { w: 'januari', nr: 'första', days: 31, pic: 'winter/snowman', talk: 'Bilden visar en snögubbe. Vad kan man göra ute när det är vinter?' },
  { w: 'februari', nr: 'andra', days: 28, pic: 'winter/sled', talk: 'Bilden visar en kälke. Var kan man åka kälke hos er?' }, { w: 'mars', nr: 'tredje', days: 31, pic: 'spring/bird', talk: 'Bilden visar en fågel. Vilka fåglar hör eller ser ni ute nu?' },
  { w: 'april', nr: 'fjärde', days: 30, pic: 'weather/umbrella', talk: 'Bilden visar ett paraply. Hur många sorters väder får ni den här månaden?' }, { w: 'maj', nr: 'femte', days: 31, pic: 'flowers/tulip', talk: 'Bilden visar en tulpan. Vad blommar ute nu?' },
  { w: 'juni', nr: 'sjätte', days: 30, pic: 'fruits/strawberry', talk: 'Bilden visar en jordgubbe. Hur länge är det ljust på kvällen nu?' }, { w: 'juli', nr: 'sjunde', days: 31, pic: 'beach/beach_ball', talk: 'Bilden visar en badboll. Vad gör ni när det är varmt ute?' },
];
const WEEKDAYS = ['måndag', 'tisdag', 'onsdag', 'torsdag', 'fredag', 'lördag', 'söndag'];
module.exports = { MONTHS, WEEKDAYS, CODEPICS, CODES, SOUNDS, THINGS, MARKS, BODY3, BODY2, RHYMES, CLAP, PREDICT, PANNKAKAN, ROVAN, COMPARE, RIDDLES, PLAYERS, NOT_PLAYERS, WORDLEN, COMPOUNDS, TAKEAWAY, SWAP, PHON, SIGNS, OCCASIONS, MANYLANG, FAIR, TALK, OFFTOPIC, HELPERS, ASK, FACTS, HOWTO, MEDIA_SAYS, POSTERS, WANTS, MOVERS, VERBS, DEF, BOOKS, REASONS, TOPICS, COUNTERS, WARM, HURT, WARM2, HURT2, BETTER, SOUNDSTORY, GAMES };
