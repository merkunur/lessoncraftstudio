/**
 * What the lessons of the Norwegian year of 2. trinn hand out (batch no-units-2, 2026-12-22): lesson id -> tool, activity, pages.
 *  - `prefer` names pages in the order: for everyone, easier, harder, check-up, screen. The older types were read page by page;
 *    a page with an American feast is never named.
 *  - A lesson without a line here has one of the new types: copies 1, 6, 11, 2, 3.
 *  - The two reading lessons with small books (K-628) hand out one book in the lesson and another one as the check-up.
 */
'use strict';
const S = (base, core, rest) => rest.map(([lvl, n]) => base + (lvl ? '-' + lvl : '') + '-' + core + (n ? '-' + n : ''));
const les = (t, n1, n2) => S('leseforstaelse', t, [['', 0], ['lett', 7], ['vanskelig', 12]].concat(n1 ? [['', n1]] : [], n2 ? [['', n2]] : []));
module.exports = {
  // repetisjon
  'to-setninger-i-hver-rute': { activity: 'otto-picture-book.which-picture.rl-k-7', prefer: ['les-og-fargelegg-kjokken-sh-g1409-4', 'les-og-fargelegg-lett-natur-sh-g1409', 'les-og-fargelegg-vanskelig-verktoy-sh-g1409-2', 'les-og-fargelegg-strand-sh-g1409-5'] },
  'finn-pa-egne-rimord': { activity: 'rhyme-shop.rhyme.rf-k-2-a', prefer: ['rimord-g1346', 'rimord-lett-g1346-7', 'rimord-vanskelig-g1346-12', 'rimord-g1346-3-att'] },
  'to-eller-tre-stavelser': { tool: 'syllable-splitter', activity: 'domino-two-part.two-syllable.rf-1-3-e', prefer: ['dele-ord-i-stavelser-i-supermarkedet-g1328', 'dele-ord-i-stavelser-lett-yrker-g1328-3', 'dele-ord-i-stavelser-vanskelig-dyrehagedyr-g1328', 'dele-ord-i-stavelser-skogsdyr-g1328-4'] },
  '1:digraphs': { tool: 'dictation-desk', activity: 'cvc-builder.build-blend-word.rf-1-3', titles: { 'G1-311': 'Ukens lyd: ng' }, prefer: ['ukens-bokstav-g1311', 'ukens-bokstav-g1311-2-ll'] },
  'skriv-ordet-forste-bokstav': { tool: 'letter-tiles', activity: 'word-clinic.spell-by-ear.l-1-2-e', exitType: 'G1-259', prefer: ['skriv-ordet-kjoretoy-g1259', 'skriv-ordet-lett-dyr-g1259-3', 'skriv-ordet-vanskelig-skogsdyr-g1259', 'skriv-ordet-sport-sh-g1259-2', 'skriv-ordet-dyr-g1291', 'skriv-ordet-lett-skogsdyr-g1291', 'skriv-ordet-vanskelig-ting-som-flyr-g1291'] },
  '1:alphabetical-order': { prefer: ['alfabetisk-rekkefolge-frukter-g1262', 'alfabetisk-rekkefolge-lett-rundt-i-huset-g1262', 'alfabetisk-rekkefolge-vanskelig-yrker-g1262', 'alfabetisk-rekkefolge-sykehus-g1262-3'] },
  // muntlig
  '2:tell-an-event-orally': { tool: 'story-line' },
  // vokallengde
  'ukas-rettskrivingsregel': { exitType: 'G2-315', prefer: ['rettskriving-g2315', 'rettskriving-lett-g2315-7', 'rettskriving-vanskelig-g2315-12', 'rettskriving-g2315-3-dobbelkonsonant', 'rettskriving-g2326', 'rettskriving-lett-g2326-5', 'rettskriving-vanskelig-g2326-9'] },
  // setninger
  'finn-ordet-som-star-forst': { activity: 'sentence-builder.build-a-sentence.l-1-1-j', prefer: ['setningsbygging-frukter-g1302', 'setningsbygging-lett-havliv-g1302', 'setningsbygging-vanskelig-gardsdyr-g1302-3', 'setningsbygging-klasserom-g1302-5'] },
  '2:sentence-boundaries': { activity: 'sentence-clinic.fix-it.l-2-1', exitType: 'G2-274', noHard: ['G2-307'], prefer: ['stor-bokstav-og-punktum-kjoretoy-g2274', 'stor-bokstav-og-punktum-lett-dyrehagedyr-sh-g2274-2', 'stor-bokstav-og-punktum-vanskelig-vaer-g2274', 'stor-bokstav-og-punktum-ting-som-flyr-g2274-5', 'stor-bokstav-og-punktum-dyr-g2307', 'stor-bokstav-og-punktum-lett-havliv-g2307'] },
  'hvilket-tegn-passer-til-slutt': { exitType: 'G2-281', noEasy: ['G2-281'], prefer: ['stor-bokstav-og-punktum-dyr-g2281', 'stor-bokstav-og-punktum-vanskelig-blomster-g2281-4', 'stor-bokstav-og-punktum-i-supermarkedet-g2281-2', 'stor-bokstav-og-punktum-frukter-g2311', 'stor-bokstav-og-punktum-lett-gardsdyr-g2311', 'stor-bokstav-og-punktum-vanskelig-vinter-g2311'] },
  '2:question-words': { activity: 'wren-question-window.question-words.l-k-1-d', exitType: 'G2-356', prefer: ['sporreord-g2356', 'sporreord-lett-g2356-7', 'sporreord-vanskelig-g2356-12', 'sporreord-g2356-2', 'sporreord-g2357', 'sporreord-lett-g2357-7', 'sporreord-vanskelig-g2357-12'] },
  '1:joining-words': { activity: 'hazel-word-bridge.joining-words.l-1-1-g' },
  // lesestrategier
  '2:reading-in-phrases': { tool: 'reading-easel' },
  // sj og kj
  'regeldetektiven': { titles: { 'G2-324': 'Hvilken skrivemåte er riktig? t eller tt' }, exitType: 'G2-325', prefer: ['rettskriving-g2325', 'rettskriving-lett-g2325-7', 'rettskriving-vanskelig-g2325-15-sjlyden', 'rettskriving-g2325-2', 'rettskriving-g2324', 'rettskriving-lett-g2324-5', 'rettskriving-vanskelig-g2324-8'] },
  'smabok-med-sj-og-kj': { titles: { 'K-628': 'Småbok: Sjørøver Skjegg' }, prefer: ['smaboker-k628-sjoroverskjegg', 'smaboker-k628-tjuekjeks'] },
  // leseforståelse
  '2:read-and-answer': { activity: 'marlo-magnifier.trait-evidence.rl-1-3', titles: { 'G2-254': 'Les og svar: Oliver lærer å sykle', 'G2-269': 'Les og svar: Mia mater fuglene' }, exitType: 'G2-254', prefer: les('g2254', 2).concat(les('g2269')) },
  'les-og-svar-akebakken-og-bollene': { titles: { 'G2-270': 'Les og svar: Akedag i bakken', 'G2-271': 'Les og svar: Jakob baker boller' }, exitType: 'G2-270', prefer: les('g2270', 2).concat(les('g2271')) },
  'les-og-svar-biblioteket-og-fisketuren': { titles: { 'G2-272': 'Les og svar: På biblioteket', 'G2-273': 'Les og svar: Fisketur ved fjellvannet' }, exitType: 'G2-272', prefer: les('g2272', 2).concat(les('g2273')) },
  '2:cloze-context': { activity: 'mending-basket.mend-page.rf-1-4-a', prefer: ['sett-inn-riktig-ord-g2350', 'sett-inn-riktig-ord-lett-g2350-4', 'sett-inn-riktig-ord-vanskelig-g2350-7', 'sett-inn-riktig-ord-g2350-2'] },
  // ordklasser
  '1:word-classes': { exitType: 'G1-293', prefer: ['ordklasser-leker-g1293', 'ordklasser-lett-gardsdyr-g1293', 'ordklasser-vanskelig-bakeri-g1293-3', 'ordklasser-tilbehor-g1293-5', 'ordklasser-dyr-g1300', 'ordklasser-lett-fugler-g1300', 'ordklasser-vanskelig-skogsdyr-g1300-4'] },
  '1:articles': { noHard: ['G1-292'], prefer: ['en-eller-et-kroppsdeler-g1292-3', 'en-eller-et-lett-leker-g1292-3', 'en-eller-et-frukter-g1292'] },
  '2:articles-definite-indefinite': { tool: 'picture-word-wall' },
  '2:plural-nouns': { activity: 'daisy-plate-stack.plurals.l-k-1-c', prefer: ['sett-inn-riktig-ord-g2349', 'sett-inn-riktig-ord-lett-g2349-5', 'sett-inn-riktig-ord-vanskelig-g2349-10', 'sett-inn-riktig-ord-g2349-2'] },
  '2:word-classes': { prefer: ['ordklasser-dyr-g2285', 'ordklasser-lett-strand-g2285', 'ordklasser-vanskelig-postkontor-g2285', 'ordklasser-diverse-g2285-3'] },
  // skrive
  '2:describe-a-picture': { exitType: 'G2-299', prefer: ['skriv-til-bildet-dyr-g2299', 'skriv-til-bildet-lett-strand-g2299', 'skriv-til-bildet-vanskelig-leker-g2299-3', 'skriv-til-bildet-diverse-g2299-3', 'skriv-til-bildet-sykehus-g2300-5', 'skriv-til-bildet-lett-kjoretoy-g2300', 'skriv-til-bildet-vanskelig-gardsdyr-g2300'] },
  '2:retell-with-starters': { tool: 'story-line', activity: 'wake-up-pip.retell-story.rl-k-2', prefer: ['bildeserier-g2378', 'bildeserier-lett-g2378-7', 'bildeserier-vanskelig-g2378-12', 'bildeserier-g2378-3'] },
  // stumme bokstaver
  'smabok-med-stumme-bokstaver': { titles: { 'K-628': 'Småbok: Hvalen og den hvite båten' }, prefer: ['smaboker-k628-hvalenogdenhvitebaten', 'smaboker-k628-regnpagarden'] },
  // verb og pronomen
  '1:pronouns': { titles: { 'G1-352': 'Han, hun eller de? Ring rundt ordet' }, exitType: 'G1-352', prefer: ['personlige-pronomen-g1352', 'personlige-pronomen-lett-g1352-7', 'personlige-pronomen-vanskelig-g1352-12', 'personlige-pronomen-g1352-2', 'personlige-pronomen-g1371', 'personlige-pronomen-lett-g1371-7', 'personlige-pronomen-vanskelig-g1371-12'] },
  'hans-hennes-eller-deres': { activity: 'pronoun.case.l-1-1-d', prefer: ['personlige-pronomen-g2354', 'personlige-pronomen-lett-g2354-7', 'personlige-pronomen-vanskelig-g2354-12', 'personlige-pronomen-g2354-2'] },
  '2:verb-forms': { prefer: ['verb-presens-og-preteritum-g2338', 'verb-presens-og-preteritum-lett-g2338-6', 'verb-presens-og-preteritum-vanskelig-g2338-11', 'verb-presens-og-preteritum-g2338-3'] },
  'na-eller-i-gar': { activity: 'tense.past-present-future.l-1-1-e', prefer: ['verb-presens-og-preteritum-g2337', 'verb-presens-og-preteritum-lett-g2337-7', 'verb-presens-og-preteritum-vanskelig-g2337-12', 'verb-presens-og-preteritum-g2337-3'] },
  // ordkunnskap
  'samme-forste-bokstav': { prefer: ['alfabetisk-rekkefolge-leker-g1264', 'alfabetisk-rekkefolge-lett-diverse-g1264', 'alfabetisk-rekkefolge-vanskelig-klaer-g1264-3', 'alfabetisk-rekkefolge-i-supermarkedet-g1264-3'] },
  '2:synonyms': { exitType: 'G2-358', prefer: ['synonymer-g2358', 'synonymer-lett-g2358-7', 'synonymer-vanskelig-g2358-10', 'synonymer-g2358-2', 'synonymer-g2373', 'synonymer-lett-g2373-7', 'synonymer-vanskelig-g2373-12'] },
  '2:synonyms~doing-stage': { prefer: ['synonymer-g2374', 'synonymer-lett-g2374-7', 'synonymer-vanskelig-g2374-12', 'synonymer-g2374-2'] },
  '2:compound-words': { exitType: 'G2-330', noHard: ['G2-331'], prefer: ['sammensatte-ord-g2331', 'sammensatte-ord-lett-g2331-2', 'sammensatte-ord-g2330', 'sammensatte-ord-lett-g2330-7', 'sammensatte-ord-vanskelig-g2330-8', 'sammensatte-ord-g2330-2'] },
  'orddetektiven': { exitType: 'G2-332', noEasy: ['G2-332'], noHard: ['G2-333'], prefer: ['sammensatte-ord-g2332', 'sammensatte-ord-vanskelig-g2332-3', 'sammensatte-ord-g2332-2', 'sammensatte-ord-g2333', 'sammensatte-ord-lett-g2333-3'] },
  '1:root-words': { activity: 'syllable-builder.build-endings.rf-1-3-f', prefer: ['forstavelser-endelser-og-rotord-g1397-2', 'forstavelser-endelser-og-rotord-lett-g1397-7', 'forstavelser-endelser-og-rotord-vanskelig-g1397-12', 'forstavelser-endelser-og-rotord-g1397-3'] },
  // dyr: these older types have one page each
  '2:mystery-animal': { prefer: ['faktaark-om-dyr-skogsdyr-g2343'] },
  '2:animal-fact-file': { titles: { 'G2-339': 'Faktaark om pinnsvin: ring rundt det som stemmer', 'G2-340': 'Faktaark om pinnsvin med ordbank' }, activity: 'atlas-fact-files.key-detail.ri-k-1', prefer: ['faktaark-om-dyr-skogsdyr-g2339', 'faktaark-om-dyr-skogsdyr-g2340'] },
  'fra-faktaark-til-egne-setninger': { titles: { 'G2-341': 'Faktaark om pinnsvin: skriv tre setninger', 'G2-318': 'Tomt faktaark om pinnsvin' }, prefer: ['faktaark-om-dyr-skogsdyr-g2341', 'faktaark-om-dyr-skogsdyr-g2318'] },
  '2:compare-two-animals': { prefer: ['faktaark-om-dyr-skogsdyr-g2342'] },
};
