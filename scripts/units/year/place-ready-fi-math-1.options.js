'use strict';
// Matematiikka ja ajattelutaidot, 1. luokka (2026-12-25). What the batch decides: words, hours, levels, tools. See place-ready-fi-units.js.
const U = {
  'fi1-ma-luvut-0-10-hajotelmat': { metaDescription: 'Ensimmäisen luokan matematiikan alku: numerot, vertailu, lukujen 5–10 hajotelmat ja kymppiparit. {L} oppituntia, noin {W} viikkoa, tulostettavat tehtävät.' },
  'fi1-ma-yhteen-vahennys-0-10': { metaDescription: 'Yhteen- ja vähennyslasku 0–10: kuvat, lukusuora, nolla, laskuperheet ja puuttuva luku. {L} oppituntia ja tulostettavat tehtävät 1. luokalle.' },
  'fi1-ma-laskutarinat-ja-diagrammit': { metaDescription: 'Laskutarinoita kuvista, luokittelua ja ensimmäinen pylväsdiagrammi: lajittele, laske, väritä ja kysy luokalta. {L} oppituntia ja tulostettavat tehtävät.' },
  'fi1-ma-luvut-0-20': { metaDescription: 'Luvut 11–20: kymmenen ja ykköset, lukusanat, lukusuora, parilliset luvut ja järjestysluvut. {L} oppituntia ja tulostettavat tehtävät 1. luokalle.' },
  'fi1-ma-kuviot-ja-kappaleet': { metaDescription: 'Geometrian alku 1. luokalla: missä se on, tasokuviot, tangram, kappaleet ja rakentelu kuutioista. {L} oppituntia ja tulostettavat tehtävät.' },
  'fi1-ma-kymmenylitys': { metaTitle: 'Kymmenylitys yhteenlaskussa: matematiikka, 1. luokka', metaDescription: 'Kymmenylitys yhteenlaskussa: tuplat ja melkein tuplat, ensin kymmeneen, kolme yhteenlaskettavaa ja omat laskutavat. {L} oppituntia ja tehtävät.' },
  'fi1-ma-kymmenalitus': { metaDescription: 'Vähennyslasku 0–20: kymmenalitus, erotus, puolittaminen, laskuperheet ja yhtäsuuruusmerkki. {L} oppituntia ja tulostettavat tehtävät 1. luokalle.' },
  'fi1-ma-sanalliset-tehtavat': { metaDescription: 'Sanallisia tehtäviä 0–20: mikä osa puuttuu, mitä tapahtui, kuinka monta enemmän, oma kysymys ja tarkistus. {L} oppituntia ja tulostettavat tehtävät.' },
  'fi1-ma-kello-ja-kalenteri': { metaDescription: 'Kello ja kalenteri 1. luokalla: viikonpäivät, kuukaudet, tasatunnit, puolitunnit ja kellonajat sanoina. {L} oppituntia ja tulostettavat tehtävät.' },
  'fi1-ma-mittaaminen-ja-raha': { metaDescription: 'Pituuden mittaaminen ruuduilla ja senttimetreillä, painavampi ja kevyempi sekä sentit ja eurot kaupassa. {L} oppituntia ja tulostettavat tehtävät.' },
  'fi1-ma-luvut-0-100': { metaDescription: 'Lukujono 100:aan, satataulu, täydet kymmenet, kymmenet ja ykköset sekä vertailu. {L} oppituntia ja tulostettavat tehtävät 1. luokalle.' },
  'fi1-ma-ohjelmointi': { metaTitle: 'Ohjelmoinnin alkeet: matematiikka, 1. luokka', metaDescription: 'Ohjelmoinnin alkeet ilman laitteita: tarkka ohje, robotin komennot, aarrejahti ja toistuva jono. {L} oppituntia ja tulostettavat tehtävät 1. luokalle.' },
  'fi1-aj-pulmat': { metaDescription: 'Ongelmanratkaisua 1. luokalle: etsi virheet, lyhin reitti, kuvasudoku, vihjepulma ja salakirjoitus. {L} oppituntia ja tulostettavat tehtävät.' },
};
module.exports = {
  lists: ['fi-math', 'fi-thinking'], grade: '1', UNITS: U,
  PLANS: [{
    id: 'plan-1-math', slug: 'vuosisuunnitelma-matematiikka-1-luokka', grade: '1', subject: 'math',
    title: 'Matematiikka, 1. luokka: vuosisuunnitelma {weeks} kouluviikolle',
    metaTitle: 'Matematiikan vuosisuunnitelma, 1. luokka',
    metaDescription: 'Matematiikan vuosisuunnitelma 1. luokalle: {units} jaksoa järjestyksessä syksystä kevääseen, noin {weeks} kouluviikkoa, oppitunnit ja tehtävät jaksoittain.',
    // the clock and the calendar stand in December, so that kymmenylitys starts after Christmas in one piece; the numbers to 100 come before cents
    units: ['fi1-ma-luvut-0-10-hajotelmat', 'fi1-ma-yhteen-vahennys-0-10', 'fi1-ma-laskutarinat-ja-diagrammit', 'fi1-ma-luvut-0-20', 'fi1-ma-kuviot-ja-kappaleet', 'fi1-ma-kello-ja-kalenteri', 'fi1-ma-kymmenylitys', 'fi1-ma-kymmenalitus', 'fi1-ma-sanalliset-tehtavat', 'fi1-ma-luvut-0-100', 'fi1-ma-mittaaminen-ja-raha', 'fi1-ma-ohjelmointi'],
    free: [{ week: 1, what: 'start' }, { week: 19, what: 'middle' }, { week: 37, what: 'end' }, { week: 38, what: 'spare' }],
  }],
  OPT: {
    // luvut 0–10 ja hajotelmat
    '1:write-digits-clearly': { planDays: 2 },
    '1:compare-order-two-digit': { activity: 'friendship-bridge.compare-balance.k-cc-c-6' },
    'K:number-bonds-k': { exitType: 'K-414', tool: 'part-whole-frame', activity: 'chuffer.rail-decompose.k-oa-a-3' },
    'lukujen-7-ja-8-hajotelmat': { tool: 'rekenrek', activity: 'clunks-lost-lunch.make-total.k-oa-a-3' },
    'luvun-9-hajotelmat-ja-lukutalot': { activity: 'match-pairs.make-the-number.k-oa-a-3' },
    '1:make-10': { planDays: 2, exitType: 'G1-427', tool: 'ten-frame', activity: 'numberbond.make-ten.k-oa-a-4' },
    // yhteen- ja vähennyslasku 0–10: a number line of 0–10 (level 1), sums inside 10
    '1:add-within-10-models': { prefer: ['g1110-2', 'g1110-4', 'g1110-6'], noHard: ['G1-110'], activity: 'numberbond.find-the-total.1-oa-a-1' },
    '1:subtract-cross-out': { activity: 'ten-frame.show-the-operation.k-oa-a-1' },
    '1:count-on-back-hops': { core: { 'G1-116': 1, 'G1-117': 1 }, noHard: ['G1-116', 'G1-117'], tool: 'number-line' },
    '1:fact-families': { planDays: 2, tool: 'number-balance', activity: 'match-pairs.addition-and-subtraction-pairs.1-oa-d-7' },
    '1:missing-number-equations': { planDays: 2, tool: 'lids', activity: 'match-pairs.find-the-missing-number.1-oa-d-8' },
    // laskutarinat ja diagrammit
    '1:word-problems': { noHard: ['G1-213'], tool: 'part-whole-frame', activity: 'ten-frame.solve-the-story.k-oa-a-2' },
    '1:sort-three-groups': { activity: 'mims-baskets.category-sort.l-k-5-a' },
    '1:picture-graphs-sort-count': { activity: 'choice-board.sort-count.k-md-b-3' },
    '2:bar-graphs': { tool: 'class-graph' },
    // luvut 0–20
    '1:tens-and-ones': { planDays: 2, tool: 'place-value-lab', activity: 'bundle-bot.bundle-machine.1-nbt-b-2-a' },
    '1:number-line-placement': { tool: 'landing-strip' },
    '1:fluency-within-20': { tool: 'rekenrek' },
    'laske-lukusuoralla-0-20': { planDays: 2, tool: 'number-line' },
    '1:odd-even-pairs': { tool: 'pair-gate', activity: 'choice-board.even-odd.2-oa-c-3' },
    '1:ordinal-numbers': { tool: 'the-queue' },
    // kuviot ja kappaleet
    '1:shape-attributes': { planDays: 2, tool: 'shape-stretcher', activity: 'sort-bins.defining-attributes.1-g-a-1' },
    '1:tangram-compose': { activity: 'shapeforge.compose.1-g-a-2' },
    '1:solids-and-their-faces': { planDays: 2 },
    '1:build-from-a-model': { planDays: 2 },
    // kello ja kalenteri: half hours and whole hours; quarters are the harder sheet
    '1:days-months-seasons': { exitType: 'G1-322', noHard: ['G1-322'], tool: 'calendar-wall' },
    'vuoden-kuukaudet': { planDays: 2, tool: 'calendar-wall' },
    '1:time-read': { tool: 'learning-clock', activity: 'clock-digital.read-hour.1-md-b-3' },
    'puolitunnit-puoli-kolme-on-2-30': { planDays: 2, noEasy: ['G1-150'], tool: 'learning-clock', activity: 'clock-digital.read-half-hour.1-md-b-3' },
    '1:time-set-hands': { planDays: 2, activity: 'clock.set-clock.1-md-b-3' },
    'kellonajat-sanoina': { core: { 'G1-477': 1 }, tool: 'learning-clock' },
    // kymmenylitys
    '1:doubles-halves': { planDays: 2, tool: 'doubling-mirror' },
    '1:near-doubles': { planDays: 2 },
    '1:add-three-addends': { planDays: 2, activity: 'numberbond.add-three.1-oa-a-2' },
    'kymmenylitys-laske-ensin-kymmeneen': { planDays: 2, core: { 'G1-439': 1 }, noHard: ['G1-439'], tool: 'open-number-line', activity: 'numberbond.make-ten-to-add.1-oa-c-6' },
    'miten-sina-laskit-7-8-vertaa': { planDays: 2, tool: 'rekenrek' },
    'vaihda-lukujen-paikkaa-summa-pysyy-samana': { planDays: 2, core: { 'G1-562': 3 }, tool: 'number-balance', activity: 'match-pairs.add-it-both-ways.1-oa-b-3' },
    // kymmenalitus
    'kymmenalitus-ensin-takaisin-kymmeneen': { planDays: 2, noHard: ['G1-556'], tool: 'open-number-line', activity: 'ten-stones.add-sub-within-20.1-oa-c-6' },
    'vahenna-yhteenlaskun-avulla': { activity: 'numberbond.subtraction-unknown-addend.1-oa-b-4' },
    'erotus-laske-ylospain': { planDays: 2, tool: 'number-line' },
    'puolittaminen-20-een-asti': { tool: 'doubling-mirror' },
    '1:true-false-equations': { tool: 'number-balance' },
    'puuttuva-luku-0-20': { tool: 'lids', activity: 'fix-it-corner.missing-part.1-oa-d-8' },
    // sanalliset tehtävät
    'mika-osa-puuttuu': { noHard: ['G1-567'], tool: 'part-whole-frame' },
    'mita-valissa-tapahtui': { noHard: ['G1-568'], tool: 'the-gap', activity: 'vet-diagnosis.word-problems.1-oa-a-1' },
    'kuinka-monta-enemman-kuinka-monta-vahemman': { tool: 'comparison-planks' },
    'keksi-kysymys-piirra-ja-laske': { tool: 'missing-question' },
    '1:check-answers': { noHard: ['G1-447'] },
    // luvut 0–100
    'K:count-forward-missing': { tool: 'choral-counting', activity: 'star-stitcher.connect-sequence.k-cc-a-2' },
    '1:hundreds-chart': { planDays: 2, tool: 'number-hotel' },
    'taydet-kymmenet-10-90': { tool: 'counting-cups' },
    'kymmenet-ja-ykkoset': { planDays: 2, tool: 'place-value-lab', activity: 'bos-berry-pantry.slingshot-tens.1-nbt-b-2' },
    '1:skip-counting': { tool: 'choral-counting', activity: 'posy-egg-cartons.count-tens.k-cc-a-1', avoid: ['lukutaulu-vaikea-leirielama-g1123', 'lukutaulu-vaikea-tyokalut-mv-g1123-2', 'lukutaulu-vaikea-maatilan-elaimet-g1123-3', 'lukutaulu-vaikea-elaintarhan-elaimet-mv-g1123-4'] },
    'vertaa-ja-jarjesta-lukuja': { activity: 'choice-board.compare-two-digit.1-nbt-b-3' },
    // mittaaminen ja raha
    '1:measure-length-units': { tool: 'measurement-bench', activity: 'lay-units.measure.1-md-a-2' },
    'senttimetri-mittaa-ja-piirra-viivaimella': { planDays: 2 },
    '1:coins': { tool: 'money-mat' },
    '2:shopping-money': { planDays: 2, tool: 'money-mat' },
    // ohjelmointi: left/right/up/down; the compass belongs to a later year
    '1:step-by-step-instructions': { types: ['G1-185'] },
    '1:code-a-path': { planDays: 2 },
    '1:map-key': { avoid: ['kartat-ja-ilmansuunnat-leirielama-g1528'], noHard: ['G1-528', 'G1-529'], tool: 'arrow-strip' },
    '1:patterns-missing': { tool: 'pattern-bench' },
  },
};
