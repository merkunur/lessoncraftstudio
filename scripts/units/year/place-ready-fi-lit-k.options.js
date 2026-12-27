'use strict';
// Kieli, esiopetus (2026-12-27): 17 units, 111 tuokiota. See place-ready-fi-units.js. Every choice was made with the text of the pages in view.
// Every tuokio is a common start and a small group (planDays 2, the words of the year plan). Letter and word pages stand only where the child may choose them.
const D2 = { planDays: 2 };
const OPT = {
  'kirjoitan-nimeni': { tool: 'letter-studio' },
  'tallainen-mina-olen': { prefer: ['mina-itse-k323', 'mina-itse-k323-3', 'mina-itse-k342', 'mina-itse-k342-2'] },
  'K:rhyme': { prefer: ['riimisanat-k352', 'riimisanat-k352-2-ikka', 'riimisanat-k352-3-ikka'] },
  // the spare sheet comes from the second type: ymparisto / mina ja yhteiso need the copies of K-244 and K-428 for their packs
  'siksakkia-vuorten-yli': { exitType: 'K-423' }, 'taydenna-kuvat': { exitType: 'K-247' },
  'K:count-syllables': { tool: 'syllable-splitter' },
  'ensin-sitten-ja-lopuksi': { tool: 'story-line' },
  'K:category-sort': { tool: 'sorting-hoops', prefer: ['lajittelu-lelut-k042', 'lajittelu-ajoneuvot-k042', 'kuvasanasto-k235-4', 'kuvasanasto-k235-3'] },   // K-235 copies 1, 2 and 5 show a foreign ambulance
  'K:category-odd-one-out': { tool: 'wodb', prefer: ['hahmottaminen-lelut-k043', 'hahmottaminen-muodot-k043'] },
  'K:opposites': { core: { 'K-551': 1 } },
  'kaksikieliset-kuvakortit': { titles: { 'K-350': 'Kaksikieliset kuvakortit: suomi ja englanti' }, prefer: ['kuvakortit-elaintarhan-elaimet-k350', 'kuvakortit-saa-k350-3-en', 'kuvakortit-helppo-vihannekset-k350-5-en', 'kuvakortit-helppo-metsan-elaimet-k350-en', 'kuvakortit-vaikea-ruumiinosat-k350-3-en'] },
  'montako-aannetta-kuulet': { tool: 'sound-boxes' },
  'missa-tavussa-aani-kuuluu': { titles: { 'K-326': 'Missä tavussa äänne kuuluu?' }, prefer: ['viikon-kirjain-k326-4-i', 'viikon-kirjain-helppo-k326-20-s', 'viikon-kirjain-vaikea-k326-27-t', 'viikon-kirjain-k326-5-p'] },   // copy 2 shows a foreign taxi
  kirjainjahti: { titles: { 'K-327': 'Etsi kirjain sanoista' }, prefer: ['kirjaintuntemus-k229-2', 'kirjaintuntemus-k229-3', 'viikon-kirjain-k327-3-a', 'viikon-kirjain-helppo-k327-15-i', 'viikon-kirjain-vaikea-k327-32-u'] },
  'viikon-kirjain-kirjainjahti': { titles: { 'K-317': 'Viikon kirjain S: kirjainjahti' }, noEasy: ['K-317'], noHard: ['K-317'], prefer: ['viikon-kirjain-k317-15-s', 'viikon-kirjain-k317-11-m', 'viikon-kirjain-k317-7-i'] },
  'jaljennan-isoja-kirjaimia': { tool: 'letter-studio', noHard: ['K-238', 'K-258'], prefer: ['kirjainten-kirjoittaminen-k238-2-a', 'kirjainten-kirjoittaminen-k238-20-s', 'kirjainten-kirjoittaminen-helppo-k238-39-i'] },
  'K:digraphs-k': { prefer: ['pitka-vokaali-k378', 'pitka-vokaali-k378-2', 'pitka-vokaali-helppo-k378-8', 'pitka-vokaali-vaikea-k378-16'] },   // copy 15 shows a foreign letter box
  'ensimmaisia-sanojani': { noHard: ['K-289', 'K-310'], prefer: ['sanojen-jaljentaminen-hedelmat-k289', 'sanojen-jaljentaminen-saa-k310-177'] },
  'kuvakortit-ja-sanakortit': { tool: 'picture-word-wall', prefer: ['kuvakortit-elaimet-k324', 'kuvakortit-helppo-asusteet-k324-8', 'kuvakortit-hedelmat-k347', 'kuvakortit-lelut-k347-5'], noHard: ['K-324', 'K-347'] },
  'aanteet-laatikoihin': { tool: 'sound-boxes', types: ['K-330', 'K-318'] },
  kuvabingo: { core: { 'K-574': 1 } },
  'varitan-ja-luen-oman-pikkukirjan': { titles: { 'K-630': 'Väritettävä minikirja: Kirja minusta' }, prefer: ['minikirjat-k630-kirjaminusta', 'minikirjat-k630-nalleonrakas', 'minikirjat-k630-missaolen'] },
};
const LIST = require('fs').existsSync(__dirname + '/../../../frontend/content/units/lists/fi-literacy-k.json') ? require('../../../frontend/content/units/lists/fi-literacy-k.json') : { units: [] };
for (const u of LIST.units) for (const p of u.points) { const k = p.id || p.point; OPT[k] = { ...D2, ...(OPT[k] || {}) }; }
const UNITS = Object.fromEntries(LIST.units.map((u) => [u.id, { endDays: 1 }]));
module.exports = {
  lists: ['fi-literacy-k'], grade: 'K', UNITS, OPT,
  PLANS: [{
    id: 'plan-k-literacy', slug: 'vuosisuunnitelma-kieli-esiopetus', grade: 'K', subject: 'literacy',
    title: 'Kieli esiopetuksessa: vuosisuunnitelma {weeks} toimintaviikolle',
    metaTitle: 'Esiopetuksen kieli: vuosisuunnitelma {units} jaksossa',
    metaDescription: 'Esiopetuksen vuosisuunnitelma kieleen: {units} jaksoa kuunteluleikeistä, loruista ja saduista omaan eskarikirjaan, {weeks} toimintaviikkoa, tuokiot viikoittain.',
    units: LIST.units.map((u) => u.id),
  }],
};
