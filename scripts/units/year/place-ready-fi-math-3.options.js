'use strict';
// Matematiikka ja ajattelutaidot, 3. luokka (2026-12-25). What the batch decides: words, hours, levels, tools. See place-ready-fi-units.js.
const U = {
  'fi3-ma-luvut-0-1000-pyoristaminen': { metaDescription: 'Kolmannen luokan aloitus: tuhat on kymmenen sataa, lukujen lukeminen, sadat ja kymmenet päässä sekä pyöristäminen kymmeneen ja sataan. {L} oppituntia.' },
  'fi3-ma-yhteenlasku-allekkain': { metaDescription: 'Yhteenlasku allekkain: ykköset, kymmenet ja sadat omissa sarakkeissaan, muistinumero, vaiheiden selittäminen ja summan arviointi. {L} oppituntia, 3. luokka.' },
  'fi3-ma-vahennyslasku-allekkain': { metaDescription: 'Vähennyslasku allekkain: lainaaminen, lainaaminen nollan yli, tarkistus yhteenlaskulla ja kaksivaiheiset tehtävät. {L} oppituntia ja tulostettavat tehtävät.' },
  'fi3-ma-kertotaulut-6-9': { metaDescription: 'Kertotaulut 6, 7, 8 ja 9, laskuvinkkejä vaikeisiin laskuihin, koko kertotaulu ja sanallisia kertolaskuja. {L} oppituntia ja tulostettavat tehtävät 3. luokalle.' },
  'fi3-ma-jakolasku': { metaDescription: 'Jakolasku kertotaulujen avulla: kaksi tapaa jakaa, laskuperheet, jakojäännös ja laskusanat summa, erotus, tulo ja osamäärä. {L} oppituntia, 3. luokka.' },
  'fi3-ma-tilastot-ja-todennakoisyys': { metaDescription: 'Lue ja laadi pylväsdiagrammeja, tee oma pieni tutkimus, täydennä taulukko ja pohdi, onko tapahtuma varma, mahdollinen vai mahdoton. {L} oppituntia.' },
  'fi3-ma-aika-ja-lampotila': { metaDescription: 'Kello minuutin tarkkuudella, ajan kesto, bussin aikataulu sekä lämpömittari plussan ja pakkasen puolella. {L} oppituntia ja tulostettavat tehtävät 3. luokalle.' },
  'fi3-ma-kertolasku-allekkain': { metaDescription: 'Kertolasku isommilla luvuilla: täydet kymmenet, kertominen osissa, kertolasku allekkain ja laskujärjestys. {L} oppituntia ja tulostettavat tehtävät 3. luokalle.' },
  'fi3-ma-murtoluvut': { metaDescription: 'Murtoluvut: nimeäminen, vertailu, lukusuora, yhtä suuret murtoluvut ja samannimisten murtolukujen yhteenlasku. {L} oppituntia ja tulostettavat tehtävät.' },
  'fi3-ma-desimaaliluvut-ja-raha': { metaDescription: 'Kymmenesosat ja desimaalipilkku: 1/10 on 0,1, hinnat ja pituudet desimaalilukuina, hintojen laskeminen ja arviointi. {L} oppituntia, 3. luokka.' },
  'fi3-ma-yksikonmuunnokset': { metaDescription: 'Pituus, massa ja tilavuus: mm, cm, dm, m ja km, g ja kg sekä l ja dl. Arvioi, mittaa ja muunna yksiköitä. {L} oppituntia ja tulostettavat tehtävät.' },
  'fi3-ma-geometria': { metaDescription: 'Geometrian käsitteitä 3. luokalla: piste, jana, suora ja kulma, nelikulmiot, piiri, pinta-ala ja symmetria. {L} oppituntia ja tulostettavat tehtävät.' },
  'fi3-ma-luvut-0-10000-ja-saannot': { metaDescription: 'Luvut 10 000:een asti, vertailu ja järjestäminen, lukujonon sääntö, lukukoneet ja puuttuva luku yhtälössä. {L} oppituntia, 3. luokka.' },
  'fi3-ma-ohjelmointi': { metaDescription: 'Ohjelmointi 3. luokalla: robotin komennot, toistolohko, virheen etsiminen, piirto-ohje ja oman ajattelun näyttäminen. {L} oppituntia, 3. luokka.' },
  'fi3-aj-strategiat': { metaDescription: 'Ongelmanratkaisua 3. luokalle: valitse strategia, päättele vihjeistä, etsi kaikki vaihtoehdot ja perustele: aina, joskus vai ei koskaan? {L} oppituntia.' },
};
module.exports = {
  lists: ['fi-math', 'fi-thinking'], grade: '3', UNITS: U,
  PLANS: [{
    id: 'plan-3-math', slug: 'vuosisuunnitelma-matematiikka-3-luokka', grade: '3', subject: 'math',
    title: 'Matematiikka, 3. luokka: vuosisuunnitelma {weeks} kouluviikolle',
    metaTitle: 'Matematiikan vuosisuunnitelma, 3. luokka',
    metaDescription: 'Matematiikan vuosisuunnitelma 3. luokalle: {units} jaksoa järjestyksessä syksystä kevääseen, noin {weeks} kouluviikkoa, allekkainlaskut, kertotaulut ja murtoluvut.',
    units: ['fi3-ma-luvut-0-1000-pyoristaminen', 'fi3-ma-yhteenlasku-allekkain', 'fi3-ma-vahennyslasku-allekkain', 'fi3-ma-kertotaulut-6-9', 'fi3-ma-jakolasku', 'fi3-ma-tilastot-ja-todennakoisyys', 'fi3-ma-aika-ja-lampotila', 'fi3-ma-kertolasku-allekkain', 'fi3-ma-murtoluvut', 'fi3-ma-desimaaliluvut-ja-raha', 'fi3-ma-yksikonmuunnokset', 'fi3-ma-geometria', 'fi3-ma-luvut-0-10000-ja-saannot', 'fi3-ma-ohjelmointi'],
    free: [{ week: 1, what: 'start' }, { week: 19, what: 'middle' }, { week: 37, what: 'end' }, { week: 38, what: 'spare' }],
  }],
  OPT: {
    // luvut 0–1 000 ja pyöristäminen
    '3:thousand-bundled': { planDays: 2 },
    '3:represent-numbers-to-1000': { planDays: 2 },
    '3:mental-math-hundreds-tens': { planDays: 2, tool: 'place-value-lab' },
    '2:round-to-ten': { planDays: 2, tool: 'rounding-hill' },
    '3:rounding': { planDays: 2, tool: 'rounding-hill' },
    // yhteenlasku allekkain
    '2:column-method': { tool: 'exchange-machine' },
    '3:column-regrouping': { planDays: 2, tool: 'exchange-machine' },
    'kolminumeroiset-luvut-allekkain': { activity: 'place-value-regroup.add-compose-hundred.2-nbt-b-7' },
    // vähennyslasku allekkain
    'allekkain-ilman-lainaamista': { tool: 'exchange-machine' },
    'lainaaminen': { tool: 'exchange-machine', activity: 'place-value-regroup.subtract-decompose.2-nbt-b-7' },
    'lainaaminen-nollan-yli': { planDays: 2, tool: 'exchange-machine', activity: 'place-value-regroup.subtract-decompose-hundred.2-nbt-b-7' },
    '3:two-step-word-problems': {},
    // kertotaulut 6–9
    'kuuden-kertotaulu': { core: { 'G3-482': 1 }, noHard: ['G3-482'], tool: 'baking-tray' },
    'seitseman-kertotaulu': { types: ['G3-403', 'G3-482'], core: { 'G3-482': 3 }, noEasy: ['G3-482'], tool: 'folding-wall' },
    'kahdeksan-kertotaulu': { tool: 'baking-tray' },
    'yhdeksan-kertotaulu': { tool: 'folding-wall' },
    'kertotaulun-kikkoja': { planDays: 2, tool: 'folding-wall' },
    'pilko-vaikea-lasku-ja-tayta-koko': { planDays: 2, tool: 'folding-wall' },
    'kerro-vai-jaa-sanallisia-tehtavia': { planDays: 2, core: { 'G3-375': 3 }, prefer: ['sanalliset-tehtavat-vaikea-leipomo-g3375-3', 'sanalliset-tehtavat-hedelmat-g3375-5', 'sanalliset-tehtavat-vihannekset-mv-g3376-4', 'sanalliset-tehtavat-vaikea-vihannekset-g3375-5'] },
    // jakolasku
    '3:division-remainder': { planDays: 2, tool: 'lids', prefer: ['jakojaannos-helppo-vihannekset-g3380-5', 'jakojaannos-hedelmat-g3380', 'jakojaannos-ajoneuvot-g3380-3'], avoid: ['jakojaannos-luokkahuone-g3380-2'] },
    'meneeko-jako-tasan': { tool: 'pair-gate' },
    // tilastot
    '3:scaled-graphs': { prefer: ['kaaviot-elaintarhan-elaimet-g3334-2'], avoid: ['kaaviot-lelut-g3334'] },
    'oma-tutkimus-kysymyksesta-diagrammiin': { planDays: 2 },
    '2:chance-certain-possible': { planDays: 2, tool: 'draw-bag' },
    // aika ja lämpötila
    '3:time-to-minute': { tool: 'learning-clock', planDays: 2 },
    'kuinka-paljon-aikaa-kului': { planDays: 2 },
    '3:timetables': { planDays: 2 },
    '3:temperatures-below-zero': { types: ['G3-196'], planDays: 2 },
    // kertolasku allekkain
    'kerro-taysilla-kymmenilla': { tool: 'baking-tray' },
    '3:multiply-in-steps': { tool: 'baking-tray' },
    '3:written-multiplication': { planDays: 2 },
    // murtoluvut
    '3:fraction-unit-build': { planDays: 2, tool: 'fraction-kitchen' },
    '3:compare-fractions': { planDays: 2 },
    '3:fraction-number-line': { planDays: 2 },
    '3:equivalent-fractions': { planDays: 2, tool: 'fraction-kitchen' },
    // desimaaliluvut ja raha
    '3:tenths-and-decimals': { types: ['G3-195'], planDays: 2 },
    '3:comma-notation-money-length': { tool: 'money-mat' },
    '3:add-subtract-prices': { planDays: 2 },
    // yksiköt
    '2:measure-with-ruler': { tool: 'ruler' },
    '3:weights-benchmarks-weighing': { planDays: 2 },
    // geometria
    '2:lines-parallel-perpendicular': {},
    '3:right-angles': { tool: 'shape-stretcher' },
    '3:classify-quadrilaterals': { planDays: 2, tool: 'shape-stretcher' },
    '3:perimeter': { planDays: 2, tool: 'unroll-tape' },
    '3:area-model': { planDays: 2, tool: 'baking-tray' },
    '3:symmetry': { tool: 'folding-sheet' },
    '2:symmetry-complete': { tool: 'folding-sheet' },
    // luvut 0–10 000
    'tuhannet-sadat-kymmenet-ja-ykkoset': { planDays: 2 },
    '3:compare-4-digit': { planDays: 2 },
    '3:arithmetic-patterns': { planDays: 2, tool: 'choral-counting' },
    '3:input-output': { planDays: 2 },
    '3:balance-equations': { planDays: 2, tool: 'number-balance' },
    // ohjelmointi
    '3:block-program-repeat': { types: ['G3-197'], planDays: 2 },
    '3:construction-program': { planDays: 2 },
    // ajattelutaidot
    '3:two-attribute-sort': { tool: 'sorting-hoops', prefer: ['looginen-paattely-helppo-merielama-g3353-5', 'looginen-paattely-vaikea-keittiovalineet-g3353-4'] },
  },
};
