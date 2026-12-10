/**
 * sv-3b.js — the bank of Batch SV-3b (Daily Teaching System Stage F-3, 2026-12-09), Swedish årskurs 3: spelling, word
 * formation and word choice, fact texts and information search, punctuation, oral presentations and conversation, texts
 * for different readers (G3-759 … G3-784). The longer texts live in sv-3b-texts.js. Git-ignored (data/).
 *
 * Every text a child reads is at the end of the reading scope (stage 15): no ch, no c spoken k, no -tion, no é.
 * Pictures: colour library pictures already read and passed by the Swedish batches before this one (SV-A … SV-3a), and
 * four read on this batch's own contact sheets: vegetables/cabbage (kål: a cabbage with a cut half), classroom/backpack
 * (ryggsäck), miscellaneous/computer_keyboard (tangentbord), classroom/eraser (sudd). Refused here: christmas/tree (a
 * plain tree with snow, not a Christmas tree), space/earth (jorden, the planet: it would be read for jord, soil).
 */
'use strict';
const TX = require('./sv-3b-texts.js');

/** every type of the batch reads at stage 15 (the end of the scope: åk 3) */
const STAGE = {};
for (let i = 759; i <= 784; i++) STAGE['G3-' + i] = 15;

/** word → theme/noun (colour library pictures) */
const PICS = {
  baka: 'activities/baking', bröd: 'At the Supermarket/bread', cykel: 'toys/bicycle', hund: 'pets/dog', måla: 'activities/painting',
  mössa: 'accessories/beanie', dörr: 'around the house/door', kanin: 'farm animals/rabbit', bok: 'classroom/book', glass: 'desserts and sweets/ice_cream',
  hus: 'miscellaneous/house', stekpanna: 'kitchen tools/pan', trumma: 'music/drum', äpple: 'fruits/apple', tandborste: 'around the house/toothbrush',
  sjunga: 'activities/singing', bord: 'classroom/table', uggla: 'forest creatures/owl', säng: 'furniture/bed', jacka: 'clothing/jacket',
  gitarr: 'music/guitar', strand: 'summer/beach', blomma: 'spring/flower', banan: 'fruits/banana', skidor: 'activities/skiing',
  häst: 'farm animals/horse', telefon: 'around the house/telephone', sax: 'classroom/scissors', båt: 'vehicles/boat', fiskespö: 'activities/fishing',
  ros: 'flowers/rose', ljus: 'christmas/candle',
  päron: 'fruits/pear', ko: 'farm animals/cow', gris: 'farm animals/pig', får: 'farm animals/sheep', lim: 'classroom/glue', penna: 'classroom/pencil',
  morot: 'vegetables/carrot', gurka: 'vegetables/cucumber', tomat: 'vegetables/tomato', kopp: 'kitchen tools/cup', skål: 'kitchen tools/bowl',
  glas: 'kitchen tools/glass', snäcka: 'beach/seashell', sjöstjärna: 'beach/starfish', manet: 'beach/jellyfish', räv: 'animals/fox',
  ekorre: 'camping/squirrel', rädisa: 'vegetables/radish', pumpa: 'vegetables/pumpkin', mjölk: 'At the Supermarket/milk', ost: 'At the Supermarket/cheese',
  ägg: 'At the Supermarket/egg', kjol: 'clothing/skirt', tröja: 'winter/sweater', höna: 'farm animals/hen', tupp: 'farm animals/rooster',
  kyckling: 'farm animals/chick', gaffel: 'kitchen tools/fork', kniv: 'kitchen tools/knife', sked: 'kitchen tools/spoon', piano: 'music/piano',
  haj: 'ocean life/shark', säl: 'ocean life/seal', delfin: 'ocean life/dolphin',
  ryggsäck: 'classroom/backpack', ficklampa: 'camping/flashlight', kikare: 'camping/binoculars', vattenmelon: 'fruits/watermelon', kamera: 'activities/photography',
  kål: 'vegetables/cabbage', igelkott: 'forest creatures/hedgehog', mås: 'beach/seagull', katt: 'pets/cat', kök: 'around the house/kitchen',
  berg: 'camping/mountain', våffla: 'bakery/waffle', korv: 'breakfast/sausage', pingvin: 'animals/penguin', grävling: 'forest creatures/badger', isbjörn: 'zoo animals/polar_bear',
  hav: 'beach/wave', fisk: 'pets/fish', älg: 'zoo animals/moose', groda: 'forest creatures/frog', myra: 'forest creatures/ant',
  tangentbord: 'miscellaneous/computer_keyboard', sudd: 'classroom/eraser', skata: 'birds 2/magpie', robot: 'toys/robot', drake: 'toys/kite',
};

/* ================================================================ G3-759 Och eller att? */
/** the sentences: the gap is _, the answer och or att (two pools: copy 1 and copy 2; each pool has eight of each) */
const OCHATT = [
  [['Mira tycker om _ baka.', 'att', 'baka'], ['Vi köpte bröd _ ost.', 'och', 'bröd'], ['Sam lär sig _ cykla.', 'att', 'cykel'],
    ['Hunden _ katten sover i soffan.', 'och', 'hund'], ['Det är roligt _ måla.', 'att', 'måla'], ['Jag tar på mig mössa _ vantar.', 'och', 'mössa'],
    ['Leo glömde _ stänga dörren.', 'att', 'dörr'], ['Mormor har en kanin _ en katt.', 'och', 'kanin'], ['Alva försöker _ läsa en tjock bok.', 'att', 'bok'],
    ['Vi åt glass _ drack saft.', 'och', 'glass'], ['Nu är det dags _ gå hem.', 'att', 'hus'], ['Pappa lagar mat _ lyssnar på radio.', 'och', 'stekpanna'],
    ['Omar älskar _ spela trumma.', 'att', 'trumma'], ['Vi plockade äpplen _ päron.', 'och', 'äpple'], ['Kom ihåg _ borsta tänderna.', 'att', 'tandborste'],
    ['Saga sjöng _ dansade på scenen.', 'och', 'sjunga']],
  [['Elias hjälper till _ duka bordet.', 'att', 'bord'], ['I skogen bor räven _ ugglan.', 'och', 'uggla'], ['Det är skönt _ sova länge.', 'att', 'säng'],
    ['Maja har en röd jacka _ en blå kjol.', 'och', 'jacka'], ['Hugo tycker om _ spela gitarr.', 'att', 'gitarr'], ['Vi badade _ solade på stranden.', 'och', 'strand'],
    ['Glöm inte _ vattna blommorna.', 'att', 'blomma'], ['Jag åt en banan _ ett äpple.', 'och', 'banan'], ['Det är svårt _ åka skidor.', 'att', 'skidor'],
    ['Hästen _ kon står i hagen.', 'och', 'häst'], ['Ines lovade _ ringa i kväll.', 'att', 'telefon'], ['Vi ritade _ klippte i papper.', 'och', 'sax'],
    ['Det är kul _ åka båt.', 'att', 'båt'], ['Morfar fiskar _ läser tidningen.', 'och', 'fiskespö'], ['Lisa bestämde sig för _ plantera en ros.', 'att', 'ros'],
    ['Vi tände ljus _ åt tårta.', 'och', 'ljus']],
];

/* ================================================================ G3-768 Kommatecken i uppräkningar */
/** the lists: [the sentence with its commas, the pictures of the things listed (three-item lists)] */
const LISTS3 = [
  [['Jag köpte äpplen, päron och bananer.', ['äpple', 'päron', 'banan']], ['Bonden har kor, grisar och får.', ['ko', 'gris', 'får']],
    ['I lådan ligger en sax, ett lim och en penna.', ['sax', 'lim', 'penna']], ['Vi åt morötter, gurka och tomater.', ['morot', 'gurka', 'tomat']],
    ['På bordet står en kopp, en skål och ett glas.', ['kopp', 'skål', 'glas']], ['På stranden hittade vi en snäcka, en sjöstjärna och en manet.', ['snäcka', 'sjöstjärna', 'manet']],
    ['I skogen såg vi en räv, en ekorre och en uggla.', ['räv', 'ekorre', 'uggla']]],
  [['Mormor odlar morötter, rädisor och pumpor.', ['morot', 'rädisa', 'pumpa']], ['I kylskåpet finns mjölk, ost och ägg.', ['mjölk', 'ost', 'ägg']],
    ['Jag har en jacka, en kjol och en tröja.', ['jacka', 'kjol', 'tröja']], ['På gården bor en höna, en tupp och en kyckling.', ['höna', 'tupp', 'kyckling']],
    ['I lådan finns en gaffel, en kniv och en sked.', ['gaffel', 'kniv', 'sked']], ['Vi spelade trumma, gitarr och piano.', ['trumma', 'gitarr', 'piano']],
    ['I havet simmar en haj, en säl och en delfin.', ['haj', 'säl', 'delfin']]],
];
/** longer lists (four or five things), no pictures */
const LISTS5 = [
  ['Till kalaset köpte vi ballonger, saft, tårta och glass.', 'I dag har vi svenska, matte, musik och bild.', 'I min väska finns en bok, en penna, ett sudd, en linjal och en matlåda.',
    'På stranden badade Ella, Omar, Leo och Saga.', 'Jag gillar hästar, hundar, katter och kaniner.', 'Vi åkte till Göteborg, Malmö, Lund och Ystad.'],
  ['Till frukost åt jag gröt, ett ägg, en smörgås och ett äpple.', 'I skogen växer granar, tallar, björkar och ekar.', 'Morfar har en båt, en bil, en cykel och en traktor.',
    'På bondgården finns kor, grisar, hästar, får och höns.', 'Vi packade tält, sovsäckar, ficklampor och mat.', 'Saga, Ali, Vera och Hugo spelar fotboll.'],
];
/** the backpack: things to pack (pictures), one set a copy */
const PACK = [['bok', 'penna', 'äpple', 'ficklampa', 'kikare', 'kamera'], ['bok', 'sudd', 'banan', 'ficklampa', 'kikare', 'vattenmelon']];

/* ================================================================ G3-769 Stor eller liten bokstav */
const CAPS = {
  stor: ['Ella', 'Omar', 'Maja', 'Hugo', 'Sverige', 'Norge', 'Stockholm', 'Göteborg', 'Malmö', 'Vänern', 'Gotland', 'Kiruna', 'Storgatan', 'Skolvägen', 'Kungsgatan', 'Parkvägen'],
  liten: ['måndag', 'tisdag', 'onsdag', 'torsdag', 'fredag', 'lördag', 'söndag', 'januari', 'mars', 'april', 'juli', 'oktober', 'december', 'jul', 'påsk', 'midsommar'],
};
/** the kind of each word (what the rule says): name, place, street, day, month, holiday */
const CAPS_KIND = {
  Ella: 'namn', Omar: 'namn', Maja: 'namn', Hugo: 'namn', Sverige: 'plats', Norge: 'plats', Stockholm: 'plats', Göteborg: 'plats', Malmö: 'plats', Vänern: 'plats',
  Gotland: 'plats', Kiruna: 'plats', Storgatan: 'gata', Skolvägen: 'gata', Kungsgatan: 'gata', Parkvägen: 'gata',
  måndag: 'dag', tisdag: 'dag', onsdag: 'dag', torsdag: 'dag', fredag: 'dag', lördag: 'dag', söndag: 'dag', januari: 'månad', mars: 'månad', april: 'månad',
  juli: 'månad', oktober: 'månad', december: 'månad', jul: 'högtid', påsk: 'högtid', midsommar: 'högtid',
};
/** sentences printed with wrong capitals: [printed, right]; two pools */
const CAP_SENTS = [
  [['vi åker till göteborg på Fredag.', 'Vi åker till Göteborg på fredag.'], ['i Juli badar Maja i vänern.', 'I juli badar Maja i Vänern.'],
    ['på Jul åker vi till mormor i malmö.', 'På jul åker vi till mormor i Malmö.'], ['omar fyller år i December.', 'Omar fyller år i december.']],
  [['ella bor på skolvägen i kiruna.', 'Ella bor på Skolvägen i Kiruna.'], ['efter Påsk börjar skolan på Tisdag.', 'Efter påsk börjar skolan på tisdag.'],
    ['i Mars åkte hugo till norge.', 'I mars åkte Hugo till Norge.'], ['vi firar Midsommar på gotland.', 'Vi firar midsommar på Gotland.']],
];

/* ================================================================ G3-770 Stava vanliga ord */
const SPELL = [
  ['också', 'någon', 'mycket', 'kanske', 'sedan', 'därför', 'alltid', 'aldrig', 'själv', 'skulle'],
  ['något', 'några', 'eftersom', 'varför', 'kunde', 'ville', 'gick', 'fick', 'hjälpa', 'tycker'],
];
/** sentences the teacher reads: the word in the gap (one sentence per word) */
const SPELL_SENTS = {
  också: 'Jag vill _ ha en glass.', någon: 'Är det _ hemma?', mycket: 'Det är _ snö ute i dag.', kanske: 'Vi går _ till parken i morgon.', sedan: 'Först äter vi, _ leker vi.',
  därför: 'Det regnar. _ tar jag på mig stövlar.', alltid: 'Mormor dricker _ kaffe på morgonen.', aldrig: 'Jag har _ sett en val.', själv: 'Jag kan knyta skorna _.',
  skulle: 'Vi _ åka till sjön, men det började regna.',
  något: 'Har du _ att äta?', några: 'Vi såg _ rådjur i skogen.', eftersom: 'Jag tog en jacka _ det var kallt.', varför: '_ är himlen blå?', kunde: 'Ella _ inte hitta sin mössa.',
  ville: 'Leo _ inte gå och lägga sig.', gick: 'Vi _ till skolan i morse.', fick: 'Jag _ en bok av mormor.', hjälpa: 'Kan du _ mig med läxan?', tycker: 'Jag _ om att läsa.',
};

/* ================================================================ G3-771 Ord som låter lika */
/** the pairs (both words sound the same) and sentences for each word */
const HOMO = [['jul', 'hjul'], ['kål', 'kol'], ['jord', 'gjord'], ['jag', 'ja']];
const HOMO_SENTS = [
  ['Vi firar _ i december.', 'jul'], ['Bilen har fyra _.', 'hjul'], ['Mormor odlar _ i sin trädgård.', 'kål'], ['Pappa tänder _ i grillen.', 'kol'],
  ['Maskarna bor i _.', 'jord'], ['Glassen är _ av mjölk.', 'gjord'], ['Vill du ha saft? _, tack!', 'ja'], ['Saga och _ spelar fotboll.', 'jag'],
  ['Tomten kommer på _.', 'jul'], ['Ett _ har lossnat från cykeln.', 'hjul'], ['Soppan är _ av morötter.', 'gjord'], ['Vi planterade fröna i _.', 'jord'],
];
/** sentences with one word spelled wrong (level 3): [printed, the wrong word, the right word] */
const HOMO_WRONG = [
  ['Vi firar hjul hos farmor i år.', 'hjul', 'jul'], ['Ett jul på bilen var trasigt.', 'jul', 'hjul'], ['Kaninen äter kol och morötter.', 'kol', 'kål'],
  ['Pappa tände kål i grillen.', 'kål', 'kol'], ['Blommorna växer i gjord.', 'gjord', 'jord'], ['Kakan är jord av havre.', 'jord', 'gjord'],
  ['Ja tycker om att läsa.', 'Ja', 'Jag'], ['Vill du följa med? Jag, gärna!', 'Jag', 'Ja'],
];

/* ================================================================ G3-772 Slå upp ord i en ordlista */
const DICT = TX.DICT;

/* ================================================================ G3-773 Åsikt och skäl i samtal */
const OPINION = [
  { q: 'Ska man få ha med sig leksaker till skolan?', reasons: [['Man kan leka med sin leksak på rasten.', 'för'], ['Leksaken kan gå sönder eller försvinna.', 'emot'],
    ['Det är roligt att visa sina saker.', 'för'], ['Det kan bli bråk om vem som får låna.', 'emot'], ['Man kan lära sig att dela med sig.', 'för'], ['Leksaker kan störa när vi arbetar.', 'emot']] },
  { q: 'Ska rasten vara längre?', reasons: [['Man hinner leka mer med sina kompisar.', 'för'], ['Skoldagen blir längre.', 'emot'], ['Man orkar lyssna bättre efter en lång rast.', 'för'],
    ['Det kan bli kallt att vara ute länge.', 'emot'], ['Man får röra på sig mer.', 'för'], ['Man hinner lära sig mindre i skolan.', 'emot']] },
];
const TALK = ['Jag tycker att … eftersom …', 'Jag håller med dig eftersom …', 'Jag håller inte med dig eftersom …', 'Jag håller med, men …', 'Kan du förklara hur du menar?'];

/* ================================================================ G3-778 Samma mening på olika sätt */
const TONE_SENTS = ['Vad gör du?', 'Kom hit.', 'Jaha.', 'Det var ju bra.', 'Nu går vi.', 'Titta där.'];
const FEELINGS = ['glad', 'arg', 'ledsen', 'rädd', 'förvånad', 'trött'];

/* ================================================================ G3-784 Tänk på mottagaren på nätet */
/** messages on the class blog: [text, kind] (vänlig: kind and clear, oklar: can be misunderstood, elak: hurtful) */
const BLOG = [
  [['Jag gillar din bild på hästen. Färgerna är fina!', 'vänlig'], ['Tack för att du hjälpte mig med läxan i dag.', 'vänlig'],
    ['Din berättelse var spännande. Jag vill veta hur det slutar!', 'vänlig'], ['Haha, din teckning!', 'oklar'], ['Jaha.', 'oklar'],
    ['Din teckning är ful.', 'elak'], ['Ingen vill läsa det du skriver.', 'elak'], ['Du är dålig på att rita.', 'elak']],
  [['Bra jobbat med din text om ekorrar!', 'vänlig'], ['Vill du vara med och spela fotboll på rasten i morgon?', 'vänlig'],
    ['Din dikt fick mig att tänka på sommaren. Fint!', 'vänlig'], ['Haha, din dikt!', 'oklar'], ['Okej då.', 'oklar'], ['Vi får väl se.', 'oklar'],
    ['Vilken dum dikt.', 'elak'], ['Du kan inte skriva.', 'elak'], ['Ingen gillar dina bilder.', 'elak']],
];

module.exports = {
  STAGE, PICS, OCHATT, LISTS3, LISTS5, PACK, CAPS, CAPS_KIND, CAP_SENTS, SPELL, SPELL_SENTS, HOMO, HOMO_SENTS, HOMO_WRONG, DICT, OPINION, TALK,
  TONE_SENTS, FEELINGS, BLOG,
  ...TX,
};
