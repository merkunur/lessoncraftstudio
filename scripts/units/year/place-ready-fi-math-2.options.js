'use strict';
// Matematiikka ja ajattelutaidot, 2. luokka (2026-12-25). What the batch decides: words, hours, levels, tools. See place-ready-fi-units.js.
const U = {
  'fi2-ma-kertaus-ja-luvut-0-100': { metaDescription: 'Toisen luokan aloitus: päässälaskut 0–20, kymmenet ja ykköset, satataulu, lukusuora sekä parilliset ja parittomat luvut. {L} oppituntia ja tulostettavat tehtävät.' },
  'fi2-ma-paassalasku-0-100': { metaDescription: 'Päässälaskua lukualueella 0–100: täydet kymmenet, parit sataan, kymmenylitys, tyhjä lukusuora ja kymmenen rikkominen. {L} oppituntia, 2. luokka.' },
  'fi2-ma-sanalliset-tehtavat': { metaDescription: 'Sanallisia tehtäviä lukualueella 0–100: palkkimalli, vertailu, kaksi vaihetta ja kokonainen vastaus. {L} oppituntia ja tulostettavat tehtävät 2. luokalle.' },
  'fi2-ma-kappaleet-ja-kuviot': { metaDescription: 'Kappaleiden tahkot, särmät ja kärjet, rakennussuunnitelma kuutioista ja kuvioiden piirtäminen ruutupaperille. {L} oppituntia ja tulostettavat tehtävät.' },
  // the order of the factors before the tables: the harder sheets of the tables ask 2 · 9 as well as 9 · 2
  'fi2-ma-kertolasku-alkaa': { order: ['2:equal-groups-times', '2:arrays', '3:commutative', '3:times-tables', 'kymmenen-ja-viiden-kertotaulu'], metaDescription: 'Kertolaskun alku: yhteenlaskusta kertolaskuun, rivit ja sarakkeet, vaihdannaisuus sekä kertotaulut 2, 5 ja 10. {L} oppituntia ja tulostettavat tehtävät.' },
  'fi2-ma-taulukot-ja-diagrammit': { metaDescription: 'Kerää tietoa, merkitse tukkimiehen kirjanpidolla, tee taulukko ja pylväsdiagrammi ja kerro, mitä diagrammi näyttää. {L} oppituntia, 2. luokka.' },
  'fi2-ma-kertotaulut-3-ja-4': { metaDescription: 'Kertotaulut 3 ja 4, helpot laskut vaikeiden apuna, nolla ja yksi kertojana sekä kaikki taulut 1–5 ja 10 sekaisin. {L} oppituntia ja tulostettavat tehtävät.' },
  'fi2-ma-jakolasku': { metaDescription: 'Jakolaskun alku: jaa tasan, tee yhtä suuria ryhmiä, kerto- ja jakolaskun yhteys sekä oikean laskutoimituksen valinta. {L} oppituntia ja tulostettavat tehtävät.' },
  'fi2-ma-murto-osat': { metaDescription: 'Murtoluvun pohja 2. luokalla: yhtä suuret osat, puolikas, kolmasosa, neljäsosa ja osa joukosta. {L} oppituntia ja tulostettavat tehtävät.' },
  'fi2-ma-kello-ja-aika': { metaDescription: 'Kello 2. luokalla: varttia vaille, vartti yli, viiden minuutin välit, kellonajat 0–24, kalenteri ja ajan kesto. {L} oppituntia ja tulostettavat tehtävät.' },
  'fi2-ma-pituus-massa-tilavuus': { metaDescription: 'Mittaaminen 2. luokalla: metri ja senttimetri, gramma ja kilogramma, litra ja desilitra sekä sopivan yksikön valinta. {L} oppituntia ja tulostettavat tehtävät.' },
  'fi2-ma-raha': { metaDescription: 'Rahalaskuja kaupassa: maksa tasarahalla, laske ostokset ja vaihtoraha, käytä seteleitä ja muunna eurot senteiksi. {L} oppituntia, 2. luokka.' },
  'fi2-ma-luvut-0-1000': { metaDescription: 'Kurkistus isoihin lukuihin: sadat, kymmenet ja ykköset, lukujen hajotelmat, vertailu ja sata enemmän tai vähemmän. {L} oppituntia, 2. luokka.' },
  'fi2-ma-ohjelmointi': { metaDescription: 'Ohjelmoinnin alkeita 2. luokalla: kuvaa reitti, ohjaa robotti, etsi ohjelman virhe ja lue ruutukoordinaatit. {L} oppituntia ja tulostettavat tehtävät.' },
  'fi2-aj-paattely': { metaDescription: 'Ongelmanratkaisua 2. luokalle: päättelyruudukko, arvaa ja kokeile, kaikki vaihtoehdot järjestyksessä ja omat laskukysymykset. {L} oppituntia.' },
};
module.exports = {
  lists: ['fi-math', 'fi-thinking'], grade: '2', UNITS: U,
  PLANS: [{
    id: 'plan-2-math', slug: 'vuosisuunnitelma-matematiikka-2-luokka', grade: '2', subject: 'math',
    title: 'Matematiikka, 2. luokka: vuosisuunnitelma {weeks} kouluviikolle',
    metaTitle: 'Matematiikan vuosisuunnitelma, 2. luokka',
    metaDescription: 'Matematiikan vuosisuunnitelma 2. luokalle: {units} jaksoa järjestyksessä syksystä kevääseen, noin {weeks} kouluviikkoa, kertotaulut, jakolasku, kello ja raha.',
    // programming stands before Christmas, so that no unit runs over week 19; the numbers to 1 000 come before 265 cm, 700 g and 410 snt
    units: ['fi2-ma-kertaus-ja-luvut-0-100', 'fi2-ma-paassalasku-0-100', 'fi2-ma-sanalliset-tehtavat', 'fi2-ma-kappaleet-ja-kuviot', 'fi2-ma-kertolasku-alkaa', 'fi2-ma-taulukot-ja-diagrammit', 'fi2-ma-ohjelmointi', 'fi2-ma-kertotaulut-3-ja-4', 'fi2-ma-jakolasku', 'fi2-ma-murto-osat', 'fi2-ma-kello-ja-aika', 'fi2-ma-luvut-0-1000', 'fi2-ma-pituus-massa-tilavuus', 'fi2-ma-raha'],
    free: [{ week: 1, what: 'start' }, { week: 19, what: 'middle' }, { week: 37, what: 'end' }, { week: 38, what: 'spare' }],
  }],
  OPT: {
    // kertaus ja luvut 0–100: no sheet goes over 100
    'paassalaskut-0-20': { tool: 'rekenrek', activity: 'ten-stones.add-sub-within-20.1-oa-c-6' },
    'tuplaa-ja-puolita-tuplakone': { tool: 'doubling-mirror' },
    '2:bundle-ten-ones': { tool: 'counting-cups', activity: 'bundle-bot.bundle-machine.1-nbt-b-2-a' },
    'lukusanat-sataan-asti': { tool: 'place-value-lab' },
    '2:hundreds-chart-moves': { planDays: 2, noHard: ['G2-321', 'G2-322'], tool: 'number-hotel', activity: 'choice-board.ten-more-less.1-nbt-c-5' },
    '2:number-line-not-from-zero': { noHard: ['G2-395'], prefer: ['lukusuora-g2395-2'], tool: 'landing-strip' },
    '2:odd-even': { noHard: ['G2-218'], tool: 'pair-gate', activity: 'choice-board.even-odd.2-oa-c-3' },
    // yhteen- ja vähennyslasku 0–100
    '1:mental-math-to-100': { core: { 'G1-558': 3 }, tool: 'place-value-lab' },
    'yhteenlasku-seuraavan-kymmenen-yli': { tool: 'open-number-line' },
    '1:open-number-line': { tool: 'open-number-line' },
    'kymmenet-ja-ykkoset-erikseen': { tool: 'place-value-lab' },
    '2:add-with-blocks': { planDays: 2, activity: 'place-value-regroup.add-compose-ten.1-nbt-c-4' },
    '2:subtract-with-blocks': { planDays: 2, tool: 'exchange-machine' },
    // sanalliset tehtävät
    '2:two-step-word-problems': { tool: 'missing-question' },
    'vertaa-kuinka-paljon-enemman': { tool: 'comparison-planks' },
    'kaksi-vaihetta': { types: ['G2-511'], planDays: 2 },
    // kappaleet ja tasokuviot
    '2:solids-in-real-life': { activity: 'choice-board.flat-solid.k-g-a-3' },
    '2:3d-faces-edges-vertices': { planDays: 2 },
    // kertolasku
    '2:equal-groups-times': { planDays: 2, activity: 'array.equal-groups.2-oa-c-4' },
    '2:arrays': { tool: 'baking-tray', activity: 'array.build-array.2-oa-c-4' },
    '3:times-tables': { planDays: 2, tool: 'baking-tray' },
    'kymmenen-ja-viiden-kertotaulu': { planDays: 2, tool: 'baking-tray' },
    // taulukot ja diagrammit
    'tukkimiehen-kirjanpidosta-pylvasdiagrammiin': { tool: 'class-graph', activity: 'graph-it.bar-graph.2-md-d-10' },
    '2:what-the-graph-tells': { planDays: 2 },
    // ohjelmointi
    '2:program-a-path': { planDays: 2 },
    'etsi-virhe-ohjelmasta': { tool: 'arrow-strip' },
    // kertotaulut 3 ja 4: the hard sheets of the number sequences leave the table (37, 40, 43)
    '2:skip-count-3-4': { noHard: ['G2-207', 'G2-208'], tool: 'choral-counting' },
    'kolmen-kertotaulu': { planDays: 2, tool: 'baking-tray' },
    'neljan-kertotaulu': { planDays: 2, tool: 'folding-wall' },
    '2:tables-1-to-5-and-10-mixed': { types: ['G2-145'], planDays: 2 },
    // jakolasku
    '2:share-and-group': { planDays: 2, activity: 'winter-piles.draw-partition.2-oa-c-4' },
    'montako-ryhmaa-tulee': { tool: 'lids' },
    '3:mult-div-relationship': { planDays: 2 },
    '2:choose-the-operation': { types: ['G2-146'], planDays: 2 },
    // murto-osat
    '2:equal-shares-shapes': { tool: 'fraction-kitchen', activity: 'fractions.partition-equal-shares.1-g-a-3' },
    'kolmasosat-ja-neljasosat': { planDays: 2, tool: 'fraction-kitchen', activity: 'fractions.partition-thirds.2-g-a-3' },
    // kello ja aika
    'viisarit-vartit-ja-viiden-minuutin-valit': { tool: 'learning-clock' },
    '2:time-5-min-quarter': { planDays: 2, tool: 'learning-clock', activity: 'clock-digital.read-quarter-hour.2-md-c-7' },
    '3:time-12-24': { activity: 'clock-convert.12-24.2-md-c-7' },
    '2:calendar': { tool: 'calendar-wall' },
    // luvut 0–1 000
    '2:read-build-3-digit': { planDays: 2, tool: 'place-value-lab', activity: 'place-value.hundreds-tens-and-ones.2-nbt-a-1' },
    '2:expanded-form-digit-value': { activity: 'match-pairs.three-ways-to-show-a-number.2-nbt-a-3' },
    '2:compare-order-3-digit': { activity: 'match-pairs.compare-three-digit-numbers.2-nbt-a-4' },
    '2:hundred-more-less': { activity: 'comet-kangaroo.tens-hundreds.2-nbt-b-8' },
    // pituus, massa ja tilavuus
    '2:estimate-lengths': { planDays: 2, tool: 'ruler' },
    '2:compare-lengths': { activity: 'span-length-gap.how-much-longer.2-md-a-4' },
    '2:mass-grams': { tool: 'measurement-bench' },
    '2:read-jugs': { tool: 'measurement-bench' },
    '2:litre-and-decilitre': { types: ['G2-147'], planDays: 2 },
    // raha
    'maksa-tasarahalla-ja-laske-ostokset': { tool: 'money-mat', activity: 'money.count-out.2-md-c-8' },
    'riittaako-raha-paljonko-saa-takaisin': { tool: 'money-mat', activity: 'money.make-change.2-md-c-8' },
    'setelit-ja-vaihtoraha': { planDays: 2, tool: 'money-mat' },
  },
};

// The objective each lesson names. OPS 2014 puts the tables 1–5 and 10, the commutative law of multiplication and the ground of division in years 1–2 (S2):
// the points are of grade 3, so without this their badges also show the objectives of years 3–6. Two lessons do more than the row of their point says:
// the addition and subtraction with blocks stay inside 0–100 (S2 itself), and "Etsi virhe ohjelmasta" tests and repairs a program (T12), it is no map lesson.
{
  const O = module.exports.OPT, set = (k, standards, standardsRel) => { O[k] = { ...(O[k] || {}), standards, ...(standardsRel ? { standardsRel } : {}) }; };
  set('3:commutative', ['MA.1-2.S2', 'MA.1-2.T7']);
  for (const k of ['3:times-tables', 'kymmenen-ja-viiden-kertotaulu', 'kolmen-kertotaulu', 'neljan-kertotaulu']) set(k, ['MA.1-2.S2', 'MA.1-2.T8']);
  for (const k of ['3:muldiv-word-problems', 'sanallisia-jakolaskuja']) set(k, ['MA.1-2.S2', 'MA.1-2.T4']);
  set('3:mult-div-relationship', ['MA.1-2.S2', 'MA.1-2.T7']);
  for (const k of ['2:share-and-group', 'montako-ryhmaa-tulee']) set(k, ['MA.1-2.S2', 'MA.1-2.T7']);
  for (const k of ['2:add-with-blocks', '2:subtract-with-blocks']) set(k, ['MA.1-2.S2'], { 'MA.1-2.S2': 'teaches' });
  set('etsi-virhe-ohjelmasta', ['MA.1-2.T12', 'MA.1-2.S3'], { 'MA.1-2.T12': 'teaches' });
}
