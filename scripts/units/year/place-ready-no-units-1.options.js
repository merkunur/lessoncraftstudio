/**
 * What the lessons of the Norwegian year of 1. trinn hand out (batch no-units-1, 2026-12-22): lesson id -> tool, activity, pages.
 *  - `prefer` names pages in the order: for everyone, easier, harder, check-up, screen; `core` 1 = the level-1 page is the page for everyone.
 *  - Before all letters are taught (the unit d, g, ø …) no activity that asks for letters the class has not had (activity null).
 *  - Pages of the older types were read one by one: none asks a child to read alone what the class has not learned; where words are read aloud
 *    by the teacher, the lesson says so.
 */
'use strict';
const TILES = 'letter-tiles', STUDIO = 'letter-studio', HEART = 'heart-words';
module.exports = {
  // bokstaver 1
  '1:letter-sound-intro': { tool: STUDIO }, '1:handwriting-start-and-line': { tool: STUDIO }, 'e-r-og-m': { tool: TILES },
  'hvilken-lyd-begynner-ordet-med': { titles: { 'K-328': 'Førstelyden: velg riktig bokstav' }, noHard: ['K-328'], prefer: ['ukens-bokstav-k328-3-l', 'ukens-bokstav-lett-k328-18-l', 'ukens-bokstav-k328-6-r'] },
  'trekk-lydene-sammen-sol-ris-og': { tool: 'sound-boxes', activity: 'sound-boxes.phoneme-position.rf-k-2-d' },
  'les-de-forste-ordene': { tool: 'picture-word-wall' },
  '1:tricky-words-said-was-of-could': { tool: HEART },
  // bokstaver 2
  'a-t-og-n': { tool: STUDIO },
  'K:cvc-build': { tool: TILES, prefer: ['lydering-k732-4', 'lydering-lett-k732-8', 'lydering-vanskelig-k732-13', 'lydering-k732-5'], avoid: ['lydering-k732', 'lydering-k732-2', 'lydering-k732-3', 'lydering-lett-k732-6', 'lydering-vanskelig-k732-11'] },
  'a-v-og-b': { tool: TILES }, 'u-f-og-k': { tool: STUDIO }, 'hjerteordene-det-pa-her-ikke-har': { tool: HEART },
  'en-lyd-i-hver-rute': { tool: 'sound-boxes', core: { 'K-318': 1, 'K-330': 1 }, noEasy: ['K-318', 'K-330'], noHard: ['K-318', 'K-330'], prefer: ['lydering-lett-i-supermarkedet-k318-2', 'lydering-lett-rundt-i-huset-k330-3', 'lydering-lett-camping-k318-4'] },
  // rim og stavelser
  '1:rhyming': { activity: 'rhyme-shop.rhyme.rf-k-2-a', core: { 'G1-309': 1, 'G1-343': 1 }, noEasy: ['G1-309', 'G1-343'], noHard: ['G1-309', 'G1-343'], prefer: ['rimord-lett-g1309-9-att', 'rimord-lett-g1343-11-opp', 'rimord-lett-g1309-8-att'] },
  'rimkjeder': { core: { 'G1-344': 1, 'G1-345': 1 }, noEasy: ['G1-344', 'G1-345'], noHard: ['G1-344', 'G1-345'], prefer: ['rimord-lett-g1344-8', 'rimord-lett-g1345-11-us', 'rimord-lett-g1344-10'] },
  '1:syllables-split': { tool: 'syllable-splitter', prefer: ['dele-ord-i-stavelser-dyr-g1305', 'dele-ord-i-stavelser-lett-i-supermarkedet-g1305-2', 'dele-ord-i-stavelser-vanskelig-vinter-g1305', 'dele-ord-i-stavelser-leker-g1305-3'] },
  '1:syllable-vowel': { prefer: ['dele-ord-i-stavelser-musikk-g1329-3', 'dele-ord-i-stavelser-lett-fugler-2-g1329', 'dele-ord-i-stavelser-vanskelig-dyr-g1329-5', 'dele-ord-i-stavelser-leker-g1329'] },
  'stavelsen-som-mangler': { tool: 'syllable-splitter', core: { 'G1-326': 1 }, noEasy: ['G1-326'], prefer: ['dele-ord-i-stavelser-lett-kjoretoy-g1326', 'dele-ord-i-stavelser-strand-g1326-6', 'dele-ord-i-stavelser-lett-dyr-g1326-3'] },
  '1:phoneme-boxes': { tool: 'sound-boxes', core: { 'G1-312': 1, 'G1-314': 1 }, noEasy: ['G1-312', 'G1-314'], noHard: ['G1-312', 'G1-314'], prefer: ['lydering-lett-camping-g1312-2', 'lydering-lett-rundt-i-huset-g1314-4', 'lydering-lett-dyr-g1312'] },
  // bokstaver 3
  'd-g-og-o': { tool: STUDIO }, 'h-j-og-p': { tool: TILES }, 'y-og-ae': { tool: STUDIO }, 'c-q-w-x-og-z': { tool: TILES }, 'hjerteordene-han-hun-hva-hvor-vil': { tool: HEART },
  '1:word-families-syllable-reading': { tool: 'blending-board', activity: 'bingo-word-hunt.read-match.rf-k-3-d', prefer: ['lydrette-ord-g1330', 'lydrette-ord-lett-g1330-8', 'lydrette-ord-vanskelig-g1330-12-o', 'lydrette-ord-g1330-4-o', 'lydrette-ord-g1306-5-i', 'lydrette-ord-lett-g1306-6', 'lydrette-ord-vanskelig-g1306-11'] },
  'K:alphabet-order': { prefer: ['bokstavkjennskap-k223', 'bokstavkjennskap-k223-3', 'prikk-til-prikk-k309', 'prikk-til-prikk-lett-k309-6', 'prikk-til-prikk-vanskelig-k309-11'] },
  'K:vowels-consonants': { prefer: ['bokstavkjennskap-k230', 'bokstavkjennskap-k230-4'] },
  // høytlesing
  '1:story-sequencing': { tool: 'story-line' },
  // vokal, dobbel konsonant, diftong
  '1:long-or-short-vowel': { activity: 'stretch-giraffe.long-short-vowel.rf-1-2-a' },
  'leseteppet-konsonanter-som-horer-sammen': { tool: 'blending-board', activity: 'cvc-builder.build-blend-word.rf-1-3', prefer: ['lydrette-ord-g1333', 'lydrette-ord-lett-g1333-9', 'lydrette-ord-vanskelig-g1333-14-r3', 'lydrette-ord-g1333-4', 'lydrette-ord-g1332-2', 'lydrette-ord-lett-g1332-10', 'lydrette-ord-vanskelig-g1332-12'] },
  'ei-oy-og-au-to-vokaler': { tool: TILES }, 'ng-og-nk-seng-og-benk': { tool: TILES }, 'hjerteordene-meg-deg-seg-hvem-god': { tool: HEART },
  // ord
  'koble-ord-og-bilde': { tool: 'picture-word-wall', activity: 'choice-board.read-cvc-word.rf-k-3', prefer: ['bildeordforraad-k225-2', 'bildeordforraad-k225-5'] },
  '1:spell-picture-words': { tool: TILES, activity: 'cvc-builder.build-cvc-word.rf-k-3', exitType: 'G1-301', prefer: ['skriv-ordet-gardsdyr-sh-g1301-6', 'skriv-ordet-lett-frukter-g1301-3', 'skriv-ordet-vanskelig-utdanning-sh-g1301-2', 'skriv-ordet-kjoretoy-g1301', 'skriv-ordet-leker-g1303', 'skriv-ordet-lett-hjem-sh-2-g1303-4', 'skriv-ordet-vanskelig-mobler-g1303'] },
  'skriv-ordet-til-bildet': { activity: 'word-clinic.spell-by-ear.l-1-2-e', exitType: 'G1-258', prefer: ['skriv-ordet-var-g1258-5', 'skriv-ordet-lett-mobler-g1258-5', 'skriv-ordet-vanskelig-leker-g1258-3', 'skriv-ordet-musikk-g1258-3', 'skriv-ordet-leker-g1260', 'skriv-ordet-lett-ting-som-flyr-g1260-3', 'skriv-ordet-vanskelig-frukter-g1260-3'] },
  'K:sight-words-reading': { tool: HEART, prefer: ['hoyfrekvente-ord-k389-121-du', 'hoyfrekvente-ord-lett-k389-21-du', 'hoyfrekvente-ord-vanskelig-k389-221-du', 'hoyfrekvente-ord-k389-117-var', 'hoyfrekvente-ord-k392-117-var', 'hoyfrekvente-ord-lett-k392-17-var', 'hoyfrekvente-ord-vanskelig-k392-217-var'] },
  'dagens-ord-les-spor-og-skriv': { prefer: ['hoyfrekvente-ord-k388-184-far', 'hoyfrekvente-ord-lett-k388-84-far', 'hoyfrekvente-ord-vanskelig-k388-284-far', 'hoyfrekvente-ord-k388-154-fin'] },
  'les-ord-i-deler': { tool: 'syllable-splitter', activity: 'domino-two-part.two-syllable.rf-1-3-e', core: { 'G1-331': 1, 'G1-334': 1 }, noEasy: ['G1-331', 'G1-334'], noHard: ['G1-331', 'G1-334'], prefer: ['lydrette-ord-lett-g1331-7', 'lydrette-ord-lett-g1334-11', 'lydrette-ord-lett-g1331-8'] },
  'diktat-skriv-ordene-du-horer': { tool: 'dictation-desk' },
  // håndskrift
  'sma-bokstaver-begynn-riktig-og-stopp': { tool: STUDIO, activity: 'snippy.letter-formation.l-k-1-a', prefer: ['sma-bokstaver-k279', 'sma-bokstaver-k280', 'sma-bokstaver-k281'] },
  'store-bokstaver': { tool: STUDIO, activity: 'penny-alphabet-trace.letter-formation.l-k-1-a', prefer: ['bokstavskriving-k254', 'bokstavskriving-lett-k254-2', 'bokstavskriving-vanskelig-k254-3', 'bokstavskriving-k255', 'bokstavskriving-lett-k255-2', 'bokstavskriving-vanskelig-k255-3', 'bokstavskriving-k256', 'bokstavskriving-vanskelig-k256-2'] },
  'vokalene-med-ae-o-og-a': { tool: STUDIO, prefer: ['bokstavskriving-k257', 'bokstavskriving-lett-k257-2', 'bokstavskriving-vanskelig-k257-3', 'sma-bokstaver-k282'] },
  'skriv-av-ord': { exitType: 'K-311', prefer: ['spor-ord-dyr-k311', 'spor-ord-lett-skogsdyr-k311-46', 'spor-ord-vanskelig-vaer-k311-246', 'spor-ord-musikk-k311-154', 'spor-ord-kjoretoy-k290', 'spor-ord-lett-dyr-k290-10', 'spor-ord-vanskelig-gronnsaker-k290-240'] },
  'lange-ord-og-hele-setninger': { noHard: ['K-391'], prefer: ['hoyfrekvente-ord-k391-195-sol', 'hoyfrekvente-ord-lett-k391-95-sol', 'hoyfrekvente-ord-k391-153-liten', 'spor-ord-rundt-i-huset-k291-100', 'spor-ord-lett-gronnsaker-k291-75', 'spor-ord-vanskelig-mobler-k291-197'] },
  // setninger
  '1:read-and-follow': { activity: 'otto-picture-book.which-picture.rl-k-7', prefer: ['les-og-fargelegg-dyr-sh-g1251', 'les-og-fargelegg-lett-klaer-sh-g1251', 'les-og-fargelegg-vanskelig-leker-sh-2-g1251-3', 'les-og-fargelegg-kjoretoy-sh-3-g1251-2', 'les-og-gjor-i-supermarkedet-g1338-2', 'les-og-gjor-lett-gardsdyr-g1338-3', 'les-og-gjor-vanskelig-skogsdyr-g1338-4'] },
  'stemmer-det-les-og-svar': { prefer: ['les-og-gjor-dyrehagedyr-g1341-6', 'les-og-gjor-lett-gardsdyr-g1341', 'les-og-gjor-vanskelig-i-supermarkedet-g1341-4', 'les-og-gjor-fugler-2-g1341-5', 'les-og-gjor-kjoretoy-g1308-3', 'les-og-gjor-lett-leker-g1308-3', 'les-og-gjor-vanskelig-leker-g1308-2'] },
  'les-og-gjor-to-steg': { noHard: ['G1-339'], prefer: ['les-og-gjor-leker-g1339-2', 'les-og-gjor-lett-frukter-g1339-2', 'les-og-gjor-i-supermarkedet-g1339-4', 'les-og-gjor-dyrehagedyr-g1340-4', 'les-og-gjor-lett-dyrehagedyr-g1340-3', 'les-og-gjor-vanskelig-fugler-2-g1340'] },
  '1:cloze': { activity: 'mending-basket.mend-page.rf-1-4-a', prefer: ['sett-inn-riktig-ord-g1350-4', 'sett-inn-riktig-ord-lett-g1350-7', 'sett-inn-riktig-ord-vanskelig-g1350-14', 'sett-inn-riktig-ord-g1350', 'sett-inn-riktig-ord-g1368-5', 'sett-inn-riktig-ord-lett-g1368-11', 'sett-inn-riktig-ord-vanskelig-g1368-14'] },
  '1:unscramble-sentence': { activity: 'sentence-builder.build-a-sentence.l-1-1-j', prefer: ['setningsbygging-dyrehagedyr-sh-g1282-2', 'setningsbygging-lett-gronnsaker-sh-g1282-4', 'setningsbygging-vanskelig-tilbehor-g1282-5', 'setningsbygging-klasserom-s-h-g1282-6', 'setningsbygging-dyr-g1249', 'setningsbygging-lett-skogsdyr-g1249', 'setningsbygging-vanskelig-klasserom-g1249-5'] },
  '1:question-words': { activity: 'wren-question-window.question-words.l-k-1-d', prefer: ['sporreord-g1353-4', 'sporreord-lett-g1353-8', 'sporreord-vanskelig-g1353-16', 'sporreord-g1353', 'sporreord-g1373-2', 'sporreord-lett-g1373-7', 'sporreord-vanskelig-g1373-12'] },
  'pa-under-ved-siden-av-les': { activity: 'parking-tower.place-by-relation.k-g-a-1', prefer: ['plassering-ord-k546-5', 'plassering-ord-lett-k546-6', 'plassering-ord-vanskelig-k546-13', 'plassering-ord-k546-3'] },
  'K:read-decodable-text': { titles: { 'K-628': 'Småbok: Kongen sover ikke' }, exitType: 'G1-722', prefer: ['G1-722', 'smaboker-k628-kongensoverikke'] },
  // fortellinger
  'hva-skjer-etterpa': { tool: 'story-line', activity: 'wake-up-pip.retell-story.rl-k-2', prefer: ['bildeserier-g1400', 'bildeserier-lett-g1400-7', 'bildeserier-vanskelig-g1400-12', 'bildeserier-g1400-2', 'bildeserier-g1402', 'bildeserier-lett-g1402-8', 'bildeserier-vanskelig-g1402-12'] },
  'begynnelse-midt-og-slutt': { tool: 'story-line', activity: 'story-spine.role.rl-k-3', prefer: ['bildeserier-g1401', 'bildeserier-lett-g1401-7', 'bildeserier-vanskelig-g1401-12', 'bildeserier-g1401-2'] },
  '1:story-key-details': { activity: 'picture-story.read.rl-k-1' }, '1:retell-and-lesson': { activity: 'juniper-story-lantern.central-message.rl-1-2' }, '1:feeling-and-sense-words': { tool: 'feelings-check-in' },
  'K:read-picture-book': { titles: { 'K-629': 'Småbok å brette og lese', 'K-631': 'Småboka: les og snakk' }, exitType: 'K-629', prefer: ['smaboker-k629-pabiblioteket', 'smaboker-k631-pabiblioteket', 'smaboker-k629-undersofaen'] },
  // fakta
  '1:info-text-key-details': { activity: 'atlas-fact-files.key-detail.ri-k-1' },
  // ordene
  '1:opposites': { activity: 'opposites.antonyms.k-l-5-b', prefer: ['motsetninger-g1307', 'motsetninger-lett-g1307-9', 'motsetninger-vanskelig-g1307-13', 'motsetninger-g1307-5', 'motsetninger-g1337', 'motsetninger-lett-g1337-7', 'motsetninger-vanskelig-g1337-13'] },
  '1:synonyms': { prefer: ['synonymer-g1395-2', 'synonymer-lett-g1395-4', 'synonymer-vanskelig-g1395-12', 'synonymer-g1395'] },
  '1:shades-of-meaning': { activity: 'shades.pick.l-1-5-d', prefer: ['synonymer-g1396', 'synonymer-lett-g1396-7', 'synonymer-vanskelig-g1396-12', 'synonymer-g1396-5'] },
  '1:words-by-category': { activity: 'olive-kind-of.category-attribute.l-1-5-b' },
  'K:singular-plural': { activity: 'daisy-plate-stack.plurals.l-k-1-c', exitType: 'K-302', prefer: ['entall-og-flertall-dyr-k302', 'entall-og-flertall-lett-mobler-k302-5', 'entall-og-flertall-vanskelig-mat-sh-k302-4', 'entall-og-flertall-klaer-sh-k302-4', 'entall-og-flertall-gard-sh-k287-4', 'entall-og-flertall-lett-dyr-sh-3-k287-4', 'entall-og-flertall-vanskelig-vaer-k287'] },
  'K:articles': { noHard: ['K-288', 'K-306'], exitType: 'K-288', prefer: ['en-eller-et-frukter-k288', 'en-eller-et-lett-klasserom-s-h-k288-4', 'en-eller-et-hjem-og-natur-sh-k288-4', 'en-eller-et-var-k306-5', 'en-eller-et-lett-kroppsdeler-k306'] },
};
