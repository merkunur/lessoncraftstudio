/**
 * What the lessons of the language year of groep 3 hand out (batch nl-units-1, 2026-12-22): lesson id -> tool, activity, pages.
 *  - `prefer` names pages in the order: for everyone, easier, harder, check-up, screen; `core` 1 = the level-1 page is the page for everyone.
 *  - Before the turn of the year no activity that asks for letters the class has not had (activity null).
 *  - Pages of the older types were read one by one: no page with a letter or spelling pattern before its lesson, no page without its zip.
 */
'use strict';
const TILES = 'letter-tiles', STUDIO = 'letter-studio';
module.exports = {
  // 1
  'schrijfpatronen-in-groep-3': { prefer: ['tekeningen-overtrekken-g1429', 'tekeningen-overtrekken-makkelijk-g1429-3', 'tekeningen-overtrekken-moeilijk-g1429-13', 'tekeningen-overtrekken-g1429-8', 'tekeningen-overtrekken-g1433', 'tekeningen-overtrekken-makkelijk-g1433-3', 'tekeningen-overtrekken-moeilijk-g1433-13'], avoid: ['tekeningen-overtrekken-g1429-11', 'tekeningen-overtrekken-moeilijk-g1429-12'] },
  // 2
  'de-letters-i-en-k': { tool: STUDIO }, 'de-letters-m-en-aa': { tool: TILES }, 'de-letters-s-en-v': { tool: STUDIO }, 'de-letters-e-en-r': { tool: TILES },
  'hakken-een-vakje-per-klank': { tool: 'sound-boxes', activity: 'sound-boxes.phoneme-position.rf-k-2-d', core: { 'G1-312': 1 }, noEasy: ['G1-312'], noHard: ['G1-312'], prefer: ['hakken-en-plakken-makkelijk-rond-het-huis-g1312-2', 'hakken-en-plakken-makkelijk-kamperen-g1312-4'], avoid: ['hakken-en-plakken-makkelijk-accessoires-g1312-5', 'hakken-en-plakken-makkelijk-boswezens-g1312'] },
  // 3
  'de-letters-oo-en-n': { tool: STUDIO }, 'de-letters-p-en-t': { tool: TILES }, 'de-letters-ee-en-b': { tool: STUDIO }, 'de-letters-oe-en-a': { tool: TILES },
  'leeswoordjes-in-een-keer-de-een-het': { tool: 'heart-words', core: { 'K-392': 1 }, prefer: ['flitswoorden-makkelijk-k392-3-de', 'flitswoorden-k392-105-een', 'flitswoorden-makkelijk-k392-4-het'] },
  'hakken-en-plakken-nog-een-keer': { tool: 'sound-boxes', activity: 'choice-board.onset-rime-blend.rf-k-2-c', core: { 'G1-312': 1 }, noEasy: ['G1-312'], noHard: ['G1-312'], prefer: ['hakken-en-plakken-makkelijk-accessoires-g1312-5', 'hakken-en-plakken-makkelijk-boswezens-g1312'] },
  // 4
  'romp-stok-en-staart-letters-op-de': { tool: STUDIO },
  'kleine-letters-overtrekken-en-zelf-schrijven': { tool: STUDIO, prefer: ['kleine-letters-overtrekken-k279', 'kleine-letters-overtrekken-k280'], activity: 'snippy.letter-formation.l-k-1-a' },
  'woorden-overtrekken-en-zelf-schrijven': { core: { 'K-290': 1, 'K-284': 1 }, noEasy: ['K-290', 'K-284'], noHard: ['K-290', 'K-284'], exitType: 'K-284', activity: 'penny-alphabet-trace.letter-formation.l-k-1-a', prefer: ['woorden-overtrekken-makkelijk-lichaamsdelen-k290-26', 'woorden-overtrekken-makkelijk-klaslokaal-k284-30', 'woorden-overtrekken-makkelijk-kleding-k284-33'] },
  // 5
  'de-letters-d-en-z': { tool: STUDIO }, 'de-letters-ie-en-h': { tool: TILES }, 'de-letters-o-en-l': { tool: STUDIO }, 'de-letters-w-en-ij': { tool: TILES },
  'mkm-woorden-lezen-in-rijtjes': { tool: 'blending-board', prefer: ['mkm-woorden-lezen-g1330-2', 'mkm-woorden-lezen-makkelijk-g1330-11', 'mkm-woorden-lezen-moeilijk-g1330-16-o', 'mkm-woorden-lezen-g1330-3', 'mkm-woorden-lezen-g1306-5', 'mkm-woorden-lezen-makkelijk-g1306-8', 'mkm-woorden-lezen-moeilijk-g1306-13', 'mkm-woorden-lezen-g1330-5'] },
  'rijmwoorden-lezen-en-schrijven': { activity: 'rhyme-shop.rhyme.rf-k-2-a', core: { 'G1-309': 1, 'G1-343': 1 }, noEasy: ['G1-309', 'G1-343'], noHard: ['G1-309', 'G1-343'], prefer: ['rijmwoorden-makkelijk-g1309-7', 'rijmwoorden-makkelijk-g1343-10-as', 'rijmwoorden-makkelijk-g1309-8-as'] },
  // 7
  'de-letters-u-en-j': { tool: STUDIO }, 'de-letters-g-en-ui': { tool: TILES }, 'de-letters-uu-f-en-ou': { tool: STUDIO }, 'de-letters-eu-ei-en-au': { tool: TILES },
  'woorden-bouwen-met-letters': { tool: TILES, prefer: ['woorden-bouwen-k231-2', 'woorden-bouwen-k224-4', 'mkm-woorden-lezen-g1332', 'mkm-woorden-lezen-makkelijk-g1332-10', 'mkm-woorden-lezen-moeilijk-g1332-12', 'woorden-bouwen-k231-5', 'mkm-woorden-lezen-g1332-6'] },
  'tweetekenklanken-oe-ui-of-oo': { titles: { 'G1-380': 'Tweetekenklanken: welke klank hoor je?', 'G1-392': 'Tweetekenklanken invullen' }, tool: 'dictation-desk', activity: 'sound-boxes.phoneme-position.rf-k-2-d', noHard: ['G1-380'], prefer: ['tweetekenklanken-g1380', 'tweetekenklanken-makkelijk-g1380-10', 'tweetekenklanken-g1380-2', 'tweetekenklanken-g1392', 'tweetekenklanken-makkelijk-g1392-10', 'tweetekenklanken-moeilijk-g1392-19'] },
  'korte-of-lange-klank-man-of-maan': { activity: 'stretch-giraffe.long-short-vowel.rf-1-2-a' },
  'woorden-lezen-zoek-het-plaatje': { tool: 'picture-word-wall', activity: 'choice-board.read-cvc-word.rf-k-3', prefer: ['woordkaartjes-boerderijdieren-k324-140', 'woordkaartjes-makkelijk-boerderijdieren-k324-42', 'woordkaartjes-moeilijk-boerderijdieren-k324-233', 'woordkaartjes-boerderijdieren-zw-k324-141'] },
  // 8
  'schrijf-het-woord-elke-klank-een-hokje': { tool: TILES, activity: 'cvc-builder.build-cvc-word.rf-k-3', core: { 'G1-303': 1 }, noEasy: ['G1-303'], noHard: ['G1-301'], exitType: 'G1-303', prefer: ['schrijf-het-woord-boerderijdieren-g1301-3', 'schrijf-het-woord-makkelijk-lichaamsdelen-g1301-3', 'schrijf-het-woord-makkelijk-natuur-zw-g1303-2', 'schrijf-het-woord-lichaamsdelen-g1303-3', 'schrijf-het-woord-makkelijk-klaslokaal-g1303'] },
  'schrijf-het-woord-bij-het-plaatje': { activity: 'word-clinic.spell-by-ear.l-1-2-e', core: { 'G1-258': 1 }, noEasy: ['G1-258'], noHard: ['G1-259'], prefer: ['schrijf-het-woord-makkelijk-huis-en-natuur-zw-g1258-2', 'schrijf-het-woord-boswezens-g1258-3', 'schrijf-het-woord-makkelijk-strand-g1258-3', 'schrijf-het-woord-huis-en-natuur-zw-g1259-2', 'schrijf-het-woord-makkelijk-dieren-g1259-5'] },
  'zelf-schrijven-zonder-woordbank': { tool: 'dictation-desk', core: { 'G1-260': 1, 'G1-291': 1 }, noEasy: ['G1-260', 'G1-291'], noHard: ['G1-260', 'G1-291'], prefer: ['schrijf-het-woord-makkelijk-boswezens-g1260', 'schrijf-het-woord-makkelijk-voertuigen-zw-g1291-4', 'schrijf-het-woord-makkelijk-oceaanleven-g1260-3'] },
  // 9
  'twee-medeklinkers-vooraan-stoel-krab-vlag': { activity: 'cvc-builder.build-blend-word.rf-1-3' },
  'lezen-stap-kast-en-plant': { tool: 'blending-board', activity: 'bingo-word-hunt.read-match.rf-k-3-d', core: { 'G1-314': 1 }, noEasy: ['G1-314'], noHard: ['G1-314'], prefer: ['mkm-woorden-lezen-g1333', 'mkm-woorden-lezen-makkelijk-g1333-11', 'mkm-woorden-lezen-moeilijk-g1333-12', 'mkm-woorden-lezen-g1333-4', 'hakken-en-plakken-makkelijk-keukengerei-g1314-2'] },
  // 10
  'grote-en-kleine-letter-bij-elkaar': { activity: 'choice-board.letter-case.rf-k-1-d', prefer: ['letterkennis-k222-5', 'letterkennis-k222'] },
  'hoofdletters-schrijven-ook-de-ij': { tool: STUDIO, activity: 'penny-alphabet-trace.letter-formation.l-k-1-a', prefer: ['letters-overtrekken-k238', 'letters-overtrekken-makkelijk-k238-29-a', 'letters-overtrekken-moeilijk-k238-56-a', 'letters-overtrekken-k238-28-ij'] },
  'het-alfabet-van-a-tot-z': { prefer: ['letterkennis-k223', 'letterkennis-k223-3', 'van-stip-naar-stip-k309', 'van-stip-naar-stip-makkelijk-k309-5', 'van-stip-naar-stip-moeilijk-k309-10'] },
  'woorden-op-alfabetische-volgorde': { prefer: ['alfabetische-volgorde-kleding-zw-g1262-6', 'alfabetische-volgorde-makkelijk-dieren-g1262-3', 'alfabetische-volgorde-moeilijk-strand-zw-g1262-4', 'alfabetische-volgorde-speelgoed-zw-g1262-2', 'alfabetische-volgorde-dieren-g1245', 'alfabetische-volgorde-makkelijk-vogels-2-g1245', 'alfabetische-volgorde-moeilijk-klaslokaal-2-z-w-g1245-2', 'alfabetische-volgorde-voertuigen-zw-2-g1262-4'] },
  // 12
  'ik-lees-een-boekje-en-teken-erbij': { titles: { 'K-628': 'Leesboekje om zelf te lezen' }, prefer: ['leesboekjes-k628-dekraaiendenoot', 'leesboekjes-k628-eenvlekopmijnmouw', 'leesboekjes-k628-stop'] },
  'zoek-het-antwoord-in-het-verhaal': { activity: 'picture-story.read.rl-k-1' },
  'wat-gebeurt-er-daarna': { tool: 'story-line', activity: 'wake-up-pip.retell-story.rl-k-2', prefer: ['verhaal-op-volgorde-g1400', 'verhaal-op-volgorde-makkelijk-g1400-7', 'verhaal-op-volgorde-moeilijk-g1400-12', 'verhaal-op-volgorde-g1400-2', 'verhaal-op-volgorde-g1402', 'verhaal-op-volgorde-makkelijk-g1402-10', 'verhaal-op-volgorde-moeilijk-g1402-12'] },
  'begin-midden-en-eind-van-een-verhaal': { tool: 'story-line', activity: 'story-spine.role.rl-k-3', prefer: ['verhaal-op-volgorde-g1401-2', 'verhaal-op-volgorde-makkelijk-g1401-8', 'verhaal-op-volgorde-moeilijk-g1401-12', 'verhaal-op-volgorde-g1401-3'] },
  // 13
  'woorden-in-lettergrepen-verdelen': { tool: 'syllable-splitter', prefer: ['lettergrepen-verdelen-dieren-g1305', 'lettergrepen-verdelen-makkelijk-keukengerei-g1305-5', 'lettergrepen-verdelen-moeilijk-rond-het-huis-g1305-5', 'lettergrepen-verdelen-kamperen-g1305-4', 'lettergrepen-verdelen-dierentuindieren-g1325', 'lettergrepen-verdelen-makkelijk-strand-g1325-3', 'lettergrepen-verdelen-moeilijk-huisdieren-g1325-3', 'lettergrepen-verdelen-oceaanleven-g1305-3'] },
  'elke-lettergreep-heeft-een-klinker': { prefer: ['lettergrepen-verdelen-ontbijt-g1329-6', 'lettergrepen-verdelen-makkelijk-boerderijdieren-g1329-5', 'lettergrepen-verdelen-moeilijk-klaslokaal-g1329-4', 'lettergrepen-verdelen-dingen-die-vliegen-g1329-4', 'lettergrepen-verdelen-groenten-g1329-2'] },
  'welke-lettergreep-ontbreekt': { prefer: ['lettergrepen-verdelen-lente-g1326-4', 'lettergrepen-verdelen-makkelijk-dieren-g1326-5', 'lettergrepen-verdelen-moeilijk-kamperen-g1326', 'lettergrepen-verdelen-dierentuindieren-g1326-6', 'lettergrepen-verdelen-strand-g1327-5', 'lettergrepen-verdelen-makkelijk-kamperen-g1327-4', 'lettergrepen-verdelen-moeilijk-lente-g1327-4', 'lettergrepen-verdelen-desserts-en-snoep-g1326-5'] },
  'lettergrepen-plakken-en-lezen': { tool: 'syllable-splitter', prefer: ['mkm-woorden-lezen-g1331-4', 'mkm-woorden-lezen-makkelijk-g1331-8', 'mkm-woorden-lezen-g1331-2', 'mkm-woorden-lezen-g1334-3', 'mkm-woorden-lezen-makkelijk-g1334-7', 'mkm-woorden-lezen-moeilijk-g1334-13', 'mkm-woorden-lezen-g1331-3'] },
  'lange-woorden-in-twee-stukken-voet-bal': { activity: 'domino-two-part.two-syllable.rf-1-3-e' },
  // 14
  'lees-en-kleur-lees-en-omcirkel': { activity: 'otto-picture-book.which-picture.rl-k-7', noHard: ['G1-251'], prefer: ['lees-en-doe-boerderijdieren-g1338-3', 'lees-en-doe-makkelijk-boerderijdieren-g1338-5', 'lees-en-doe-moeilijk-boerderijdieren-g1338-4', 'lees-en-doe-dierentuindieren-g1338', 'lees-en-kleur-speelgoed-zw-g1251-2', 'lees-en-kleur-makkelijk-huis-en-natuur-zw-g1251-2'] },
  'welk-woord-past-in-de-zin': { prefer: ['zinnen-aanvullen-g1350', 'zinnen-aanvullen-makkelijk-g1350-6', 'zinnen-aanvullen-moeilijk-g1350-9', 'zinnen-aanvullen-g1350-4', 'zinnen-aanvullen-g1368-3', 'zinnen-aanvullen-makkelijk-g1368-9', 'zinnen-aanvullen-moeilijk-g1368-14', 'zinnen-aanvullen-g1350-5'] },
  'waar-of-niet-waar-lees-en-controleer': { activity: 'mending-basket.mend-page.rf-1-4-a', prefer: ['lees-en-doe-dieren-g1341-2', 'lees-en-doe-makkelijk-boerderijdieren-g1341', 'lees-en-doe-moeilijk-boerderijdieren-g1341-2', 'lees-en-doe-boswezens-g1341-4', 'lees-en-doe-dieren-g1308', 'lees-en-doe-makkelijk-boswezens-g1308'] },
  'husselzinnen-zet-de-woorden-goed': { activity: 'sentence-builder.build-a-sentence.l-1-1-j', prefer: ['husselzinnen-boerderijdieren-g1282-3', 'husselzinnen-makkelijk-vogels-g1282-3', 'husselzinnen-moeilijk-dieren-zw-g1282-2', 'husselzinnen-oceaanleven-g1282-5', 'husselzinnen-dieren-g1249', 'husselzinnen-makkelijk-boswezens-g1249-3', 'husselzinnen-moeilijk-accessoires-g1249-3'] },
  'wie-wat-of-waar': { activity: 'wren-question-window.question-words.l-k-1-d', prefer: ['vraagwoorden-g1353', 'vraagwoorden-makkelijk-g1353-7', 'vraagwoorden-moeilijk-g1353-12', 'vraagwoorden-g1353-2', 'vraagwoorden-g1373', 'vraagwoorden-makkelijk-g1373-7', 'vraagwoorden-moeilijk-g1373-12'] },
  'zinnen-aanvullen': { exitType: 'G1-367', prefer: ['zinnen-aanvullen-g1367-4', 'zinnen-aanvullen-makkelijk-g1367-7', 'zinnen-aanvullen-g1367', 'zinnen-aanvullen-g1366-5', 'zinnen-aanvullen-makkelijk-g1366-10', 'zinnen-aanvullen-moeilijk-g1366-11', 'zinnen-aanvullen-g1367-2', 'flitswoorden-k389-104-het', 'flitswoorden-makkelijk-k389-3-de', 'flitswoorden-moeilijk-k389-205-een'] },
  // 15
  'de-of-het-sorteer-de-woorden': { noHard: ['G1-292'], prefer: ['de-of-het-gezichten-zw-g1292-2', 'de-of-het-makkelijk-boswezens-g1292', 'de-of-het-speelgoed-g1292', 'de-of-het-ontbijt-g1292-5'] },
  'een-en-meer-enkelvoud-en-meervoud': { activity: 'daisy-plate-stack.plurals.l-k-1-c', prefer: ['enkelvoud-en-meervoud-boerderijdieren-zw-k287-6', 'enkelvoud-en-meervoud-makkelijk-lichaamsdelen-k287', 'enkelvoud-en-meervoud-moeilijk-klaslokaal-2-z-w-k287-2', 'enkelvoud-en-meervoud-kleding-zw-k287-2', 'enkelvoud-en-meervoud-huis-en-natuur-zw-k303-2', 'enkelvoud-en-meervoud-makkelijk-dieren-k303-5', 'enkelvoud-en-meervoud-moeilijk-kamperen-k303'] },
  'tegenstellingen-groot-en-klein': { activity: 'opposites.antonyms.k-l-5-b', prefer: ['tegenstellingen-g1307', 'tegenstellingen-makkelijk-g1307-8', 'tegenstellingen-moeilijk-g1307-12', 'tegenstellingen-g1307-5', 'tegenstellingen-g1337', 'tegenstellingen-makkelijk-g1337-9', 'tegenstellingen-moeilijk-g1337-11'] },
  'twee-woorden-een-plaatje': { prefer: ['synoniemen-g1395', 'synoniemen-makkelijk-g1395-3', 'synoniemen-moeilijk-g1395-8', 'synoniemen-g1395-2'] },
  'een-merel-is-een-vogel-die-zingt': { activity: 'olive-kind-of.category-attribute.l-1-5-b' },
  // 16
  'zoek-het-antwoord-in-de-weetjestekst': { activity: 'atlas-fact-files.key-detail.ri-k-1' },
  // 17
  'maak-zelf-een-rijmpje': { prefer: ['rijmwoorden-g1344', 'rijmwoorden-makkelijk-g1344-7', 'rijmwoorden-g1344-4', 'rijmwoorden-g1345', 'rijmwoorden-makkelijk-g1345-7', 'rijmwoorden-moeilijk-g1345-12', 'rijmwoorden-g1344-6'] },
};
