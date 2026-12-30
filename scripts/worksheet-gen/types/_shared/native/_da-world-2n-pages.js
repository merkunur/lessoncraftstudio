/**
 * _da-world-2n-pages.js: the register of batch da-world-2n (Danish 2. klasse, natur/teknologi). NATIVE: types that exist and get a Danish
 * page of their own. NEW: G2-199, which no language had. The pages themselves (title, instructions, what the class does, facts, the three
 * levels) are in _da-world-2n-{skov,mad,krop,himmel,sund,vand,teknik,foraar,kyst,danmark}.js.
 */
'use strict';
const fs = require('fs'), path = require('path');
const K = require('./_da-world-2n-kit.js');
const ALL = {};
for (const x of ['skov', 'mad', 'krop', 'himmel', 'sund', 'vand', 'teknik', 'foraar', 'kyst', 'danmark']) {
  const f = `./_da-world-2n-${x}.js`; if (!fs.existsSync(path.join(__dirname, f))) continue;
  for (const p of require(f)(K)) { if (ALL[p.id]) throw new Error('da-world-2n: twice ' + p.id); ALL[p.id] = { ...p, file: x, full: p.but, short: p.but }; }
}
/** where the printed heading breaks: between phrases, never inside one */
const LINES = {
  'G2-742': 'Artsjagt i skoven:|Hvem finder vi?',
  'G2-017': 'Hvem har været her?|Gnavede kogler|og andre spor',
  'G2-698': 'Hvem spiser hvem?|Fødekæder i skoven',
  'G2-023': 'Hvad rådner?|Vi graver ned|og graver op',
  'G3-718': 'Hvad er i sæson?|Danske råvarer|året rundt',
  'G2-018': 'Hjerne, hjerte,|lunger og mave:|Hvor sidder de?',
  'G2-064': 'Mælketænder og|blivende tænder',
  'G2-065': 'Inde i en tand:|emalje og nerve',
  'G2-063': 'Jeg måler mig selv:|højde, fod og hånd',
  'G2-067': 'Øje, øre, knurhår|og følehorn:|dyrenes sanser',
  'G1-635': 'Min månedagbog:|Hvordan ser den|ud i aften?',
  'G2-133': 'Forkølet,|ondt i maven eller|skoldkopper?',
  'G2-019': 'Derfor sover vi:|min søvn i en uge',
  'G2-605': 'Rask på tre måder:|krop, tanker og venner',
  'G2-904': 'Læge, lægevagt,|tandlæge eller|sundhedsplejerske?',
  'G2-595': 'Hvor smelter|isterningen hurtigst?',
  'G2-071': 'Vindfløj:|Hvor kommer vinden fra?',
  'G2-746': 'Enkle maskiner:|vægtstang, hjul|og skråplan',
  'G2-701': 'Vi bygger en bil,|der kan rulle',
  'G2-903': 'Karseforsøget:|Har planter brug|for lys og vand?',
  'G2-601': 'Humlebien og blomsten:|bestøvning',
  'G2-696': 'Planter på engen|og i vejkanten',
  'G2-066': 'Vådt eller tørt?|Bænkebideren vælger',
  'G2-602': 'Hvor mange arter|finder vi ved skolen?',
  'G2-116': 'Vi bygger et dige:|Hold havet ude',
  'G2-885': 'Brug mindre,|brug igen, sortér',
  'G2-753': 'Natur eller|menneskers værk?|Vi læser et landskab',
  'G2-199': 'Danmarks landsdele,|byer og broer',
};
for (const [id, l] of Object.entries(LINES)) { const p = ALL[id], a = l.split('|'); if (!p || a.join(' ') !== p.title) throw new Error('da-world-2n: heading of ' + id); p.lines = a; }
const NEW = Object.fromEntries(Object.entries(ALL).filter(([, p]) => p.slug).sort()), NATIVE = Object.fromEntries(Object.entries(ALL).filter(([, p]) => !p.slug).sort());
module.exports = { ALL, NATIVE, NEW };
