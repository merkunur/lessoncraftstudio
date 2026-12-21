/**
 * Batch NOSO-2 (Daily Teaching System, Swedish NO/SO åk 2, 2026-12-10): the Swedish texts of the seven English åk 2 types
 * that are the only page of a Swedish lesson (types/_shared/noso-sv-2.js swedify2). By type id:
 *   { labels: { English text: Swedish text }, swap?: () => restoreFn }
 * A Swedish build replaces every text of the English page; a text with no Swedish here refuses the build.
 * Git-ignored (data/), so it travels with the release pack.
 */
'use strict';
const path = require('path');

// G2-618: Sweden has no desert. A Swedish page never deals the desert pair (the English bank is restored at once).
const S2B = () => require(path.join(__dirname, '..', 'social', 'dk-social-2.js'));
const PLACES_SV = {
  'A hill in winter and in spring: the trees grow new leaves.': 'En kulle på vintern och på våren: träden får nya löv.',
  'A pond in winter and in spring: the ice melts.': 'En damm på vintern och på våren: isen smälter.',
  'A beach long ago and today: the waves washed sand away.': 'En strand förr och i dag: vågorna har spolat bort sand.',
  'A fishing village long ago and today: it became a city.': 'Ett fiskeläge förr och i dag: det har blivit en stad.',
  'A field long ago and today: it became a neighborhood.': 'En åker förr och i dag: det har blivit ett bostadsområde.',
  'An empty lot in spring and in summer: neighbors planted a garden.': 'En tom plats på våren och på sommaren: grannarna odlar där.',
};
const numbered = {};
for (const [en, sv] of Object.entries(PLACES_SV)) for (const n of [1, 2, 3]) numbered[`${n}. ${en}`] = `${n}. ${sv}`;

const SWEDISH = {
  // no-2-046 Går ljuset igenom? (genomskinligt, halvgenomskinligt, ogenomskinligt material)
  'G1-630': {
    // the three Swedish words are twice as long as clear/cloudy/blocks: the word bank (level 3) prints them a size smaller
    html: (h) => h.split('<div class="dk-row" style="gap:18px;"><span class="dk-head" data-dk-box="">Ordbank:</span>').join('<style>.n2-bank .dk-word{font-size:15px}.n2-bank > .dk-row{gap:5px !important}</style><div class="dk-row n2-bank" style="gap:10px;"><span class="dk-head" data-dk-box="">Ordbank:</span>'),
    labels: {
    'all light': 'allt ljus', 'some light': 'lite ljus', 'no light': 'inget ljus',
    'thick cloth': 'tjock filt', foil: 'aluminiumfolie', 'plastic wrap': 'plastfolie', 'clear cup': 'dricksglas',
    'wax paper': 'bakplåtspapper', cardboard: 'kartong', 'Word bank:': 'Ordbank:',
    clear: 'genomskinlig', cloudy: 'halvgenomskinlig', blocks: 'ogenomskinlig',
    'draw it': 'rita den', 'my material:': 'mitt material:', 'the light:': 'ljuset:', 'writing lines': 'skrivrader',
  } },
  // no-2-047 Ljud uppstår när något darrar
  'G1-626': { labels: {
    'humming, fingers on my throat': 'nynna med fingrarna på halsen', 'I felt it shake': 'Jag kände det darra',
    'I saw it shake': 'Jag såg det darra', 'rubber bands on a box': 'gummiband på en låda',
    'a ruler on a desk': 'en linjal du knäpper mot bänken', 'a drum with rice on it': 'en trumma med riskorn på',
    'the part that moved': 'delen som rörde sig', 'The sound came when the': 'Ljudet kom när', 'shook.': 'darrade.',
    'writing lines': 'skrivrader',
  } },
  // no-2-055 Pollinering
  'G2-601': { labels: {
    'Our chalk is the pollen. A flower makes seeds only with pollen from a flower of the same kind.': 'Kritan är pollen. En blomma kan bara bilda frön med pollen från en blomma av samma sort.',
    'If a flower got chalk from another flower, color its circle with that chalk color.': 'Har blomman fått krita från en annan blomma? Måla då ringen i den kritans färg.',
    'our garden: 2 sunflowers': 'vår trädgård: 2 solrosor', 'our garden: 4 sunflowers': 'vår trädgård: 4 solrosor',
    'got pollen from another flower': 'fick pollen från en annan blomma',
    'Draw yellow dots of pollen on one flower. Write the word pollen here:': 'Rita gula prickar av pollen på en blomma. Skriv ordet pollen här:',
    'Many flowers need a visitor to make seeds because': 'Många blommor behöver bin för att få frön, eftersom',
    'writing lines': 'skrivrader',
  } },
  // no-2-056 Hur frön sprids
  'G2-600': { labels: {
    'our fur model': 'vår pälsmodell', 'Did the seed stick to the fur?': 'Fastnade fröet i pälsen?',
    burr: 'kardborre', stuck: 'fastnade', 'fell off': 'föll av', cherries: 'körsbär', 'maple seed': 'lönnfrö',
    'dandelion seeds': 'maskrosfrön', acorn: 'ekollon', 'cleavers seeds': 'frön av snärjmåra',
    'eaten or buried by animals': 'äts eller grävs ner av djur', 'sticks to fur': 'fastnar i pälsen',
    'blown by the wind': 'flyger med vinden', '✂ cut out': '✂ klipp ut',
    'The animal helps the plant by': 'Djuret hjälper växten genom att', 'writing lines': 'skrivrader',
  } },
  // so-2-047 Hur platser förändras
  'G2-618': {
    swap() {
      const B = S2B(); const all = B.PLACE_CHANGES;
      B.PLACE_CHANGES = all.filter((x) => x.id !== 'desert');
      return () => { B.PLACE_CHANGES = all; };
    },
    // levels 2 and 3 ask WHY it changed, so the caption no longer says it
    labelsAt: (lv) => (lv === 1 ? {} : Object.fromEntries(Object.entries(numbered).map(([k, v]) => [k, v.replace(/: .*$/, '.')]))),
    labels: {
      ...numbered, before: 'före', after: 'efter',
      'Nature changed this place.': 'Naturen ändrade platsen.', 'People changed this place.': 'Människor ändrade platsen.',
      'It changed because': 'Det berodde på att', 'a place near our school': 'en plats nära vår skola',
      'It changed:': 'Ändringen:', 'writing lines': 'skrivrader',
    },
  },
  // so-2-049 Frågor om en gammal bild (Storgatan omkring 1910)
  'G2-625': { labels: {
    HARDWARE: 'JÄRNHANDEL', BANK: 'BANK', 'Main Street, about 1910': 'Storgatan, omkring 1910',
    'Find these and circle them in the photo:': 'Hitta de här sakerna och ringa in dem på bilden:',
    'a streetcar': 'en spårvagn', 'a man in a hat': 'en man med hatt', 'an old car': 'en gammal bil', 'the bank': 'banken',
    'a horse and wagon': 'en häst och vagn', 'I wonder why': 'Jag undrar varför', 'I see': 'Jag ser',
    'things in the photo': 'saker på bilden', 'I think': 'Jag tror', 'what life was like then': 'hur livet var då',
    'I wonder': 'Jag undrar', 'two questions': 'två frågor', 'three questions': 'tre frågor',
    'How could we find out? We could': 'Hur kan vi ta reda på det? Vi kan', 'writing lines': 'skrivrader',
  } },
  // so-2-053 Yrken och lön
  'G1-667': {
    // level 3 (so-2-053: lön och skatt): what the tax pays for, a closed sentence with one right word
    html: (h, lv) => (lv === 3 ? h.replace(/<\/div>\s*$/, '<div class="dk-tile dk-tile--white" data-dk-box data-n2-skatt="1" style="padding:6px 14px;font-weight:700;font-size:15px;text-align:center">En del av lönen blir skatt. Skatten betalar till exempel skolor, sjukhus och vägar.</div></div>') : h),
    labels: {
    '“I am paid to check teeth.”': '”Jag får lön för att laga tänder.”',
    '“I am paid to bake bread.”': '”Jag får lön för att baka bröd.”',
    '“I am paid for the food I grow and sell.”': '”Jag får betalt för maten som jag odlar och säljer.”',
    '“I am paid to drive people.”': '”Jag får lön för att köra buss.”',
    'What can a family spend its pay on? Circle.': 'Vad kan en familj betala med sin lön? Ringa in.',
    food: 'mat', clothes: 'kläder', 'a hug': 'en kram', 'the sun': 'solen', shoes: 'skor',
    'rent for a home': 'hyran', 'a rainbow': 'en regnbåge',
    'I would like to be a': 'Jag skulle vilja bli', 'I would be paid to': 'Jag skulle få lön för att', 'writing lines': 'skrivrader',
  } },
};
module.exports = { SWEDISH };
