/**
 * Everything the Norwegian sub lessons (vikartimer) decide for themselves (2026-12-21); read by the engines _lesson-defs.js
 * and _lesson-weeks.js. The words: stage-p/platform/TERMS.no.md. A pack is ONE lesson of 45 minutes of one subject (en
 * vikartime with its whole vikaropplegg). Ids: ma1-start, no2-uke-12; slugs: vikartime-matematikk-1-trinn-uke-12.
 */
'use strict';
const SUBJECTS = {
  math: { id: 'ma', word: 'matematikk', slug: 'matematikk' },
  literacy: { id: 'no', word: 'norsk', slug: 'norsk' },
  science: { id: 'nf', word: 'naturfag', slug: 'naturfag' },
  social: { id: 'sf', word: 'samfunnsfag', slug: 'samfunnsfag' },
};
const GRADES = {
  K: { id: 's', word: 'før skolestart', forIt: 'året før skolestart', slug: 'skolestart' }, // «Skolestart» is August of 1. trinn: the texts say «før skolestart»
  1: { id: '1', word: '1. trinn', forIt: '1. trinn', slug: '1-trinn' },
  2: { id: '2', word: '2. trinn', forIt: '2. trinn', slug: '2-trinn' },
  3: { id: '3', word: '3. trinn', forIt: '3. trinn', slug: '3-trinn' },
};
const POSITIONS = {
  early: { word: 'starten av skoleåret', meta: 'tidlig i skoleåret', slug: 'starten-av-skolearet' },
  middle: { word: 'midten av skoleåret', meta: 'midt i skoleåret', slug: 'midten-av-skolearet' },
  late: { word: 'slutten av skoleåret', meta: 'mot slutten av skoleåret', slug: 'slutten-av-skolearet' },
};
// i barnehagen er det ingen time og ingen klasse: «Vikaropplegg», ellers «Vikartime».
// The first three weeks of 1. trinn: nothing has been taught yet, so nothing is «repetisjon» (Rammeplanen sets no goals for the single child)
const firstWeeks = (G, w) => G.id === '1' && w <= 3;
const sheets = (n) => '2 arbeidsark og ' + (n - 2) + ' i reserve';
// (no-units-k) the area of the barnehage is «språk», the subject of the school «norsk»
// (no-units-world-k) and the areas «natur» and «nærmiljø og samfunn», not naturfag and samfunnsfag
const AREA = { no: ['språk', 'sprak'], nf: ['natur', 'natur'], sf: ['nærmiljø og samfunn', 'naermiljo-og-samfunn'] };
const area = (S, G) => (G.id === 's' && AREA[S.id] ? AREA[S.id][0] : S.word), areaSlug = (S, G) => (G.id === 's' && AREA[S.id] ? AREA[S.id][1] : S.slug);
module.exports = {
  locale: 'no', SUBJECTS, GRADES, POSITIONS, schoolWeeks: 38, typeCap: (g, s) => (g === 'K' && s !== 'math' ? 9 : ['2', '3'].includes(g) && s === 'literacy' ? 3 : g === '2' && s === 'science' ? 6 : g === '3' && /^(science|social)$/.test(s) ? 6 : 4), preferFresh: (g, s) => (['2', '3'].includes(g) && s === 'literacy' ? 5000 : 0),
  weekSlug: 'uke',
  slug: (S, G) => 'vikartime-' + areaSlug(S, G) + '-' + G.slug,
  // «uke 36» is the calendar week for a Norwegian teacher: the weeks are counted as «skoleuke» (barnehagen: «uke n i barnehageåret»)
  week: (S, G, w, n) => (G.id === 's' ? {
    title: 'Vikaropplegg i ' + area(S, G) + ' før skolestart: uke ' + w,
    metaTitle: S.id === 'sf' ? 'Vikaropplegg ' + area(S, G) + ', barnehage: uke ' + w : 'Vikaropplegg ' + area(S, G) + ' før skolestart, uke ' + w + ': ' + (S.id === 'no' ? 'språklek' : S.id === 'nf' ? 'kjent stoff' : 'repetisjon'),
    metaDescription: 'Vikaropplegg i ' + area(S, G) + ' for året før skolestart, uke ' + w + ' i barnehageåret: ' + sheets(n) + ', bare kjent stoff, med gjennomgang' + (S.id === 'sf' ? '.' : ' til vikaren.'),
  } : {
    title: 'Vikartime i ' + S.word + ', ' + G.word + ': skoleuke ' + w,
    metaTitle: 'Vikartime ' + S.word + ' ' + G.word + ', skoleuke ' + w + ': ' + (firstWeeks(G, w) ? 'kjent stoff' : 'repetisjon'),
    metaDescription: 'Vikartime i ' + S.word + ' for ' + G.forIt + ', skoleuke ' + w + ': 45 minutter, ' + sheets(n) + ', ' + (firstWeeks(G, w) ? 'bare kjent stoff' : 'bare det klassen har lært') + ', med gjennomgang til vikaren.',
  }),
  fixed: (S, G, P, n) => (G.id === 's' ? {
    title: 'Vikaropplegg i ' + area(S, G) + ' før skolestart: ' + P.word.replace('skoleåret', 'barnehageåret'),
    metaTitle: 'Vikaropplegg ' + area(S, G) + (S.id === 'sf' ? ', barnehage: ' : ' før skolestart: ') + P.word.replace('skoleåret', 'året'),
    metaDescription: 'Vikaropplegg i ' + area(S, G) + ' for året før skolestart, ' + P.meta.replace('skoleåret', 'barnehageåret') + ': ' + sheets(n) + ', bare kjent stoff, med gjennomgang' + (S.id === 'sf' ? '.' : ' til vikaren.'),
  } : {
    title: 'Vikartime i ' + S.word + ', ' + G.word + ': ' + P.word,
    metaTitle: 'Vikartime ' + S.word + ' ' + G.word + ': ' + P.word,
    metaDescription: 'Vikartime i ' + S.word + ' for ' + G.forIt + ' ' + P.meta + ': 45 minutter, ' + sheets(n) + ', bare kjent stoff, med gjennomgang til vikaren.',
  }),
  SLOTS: require('./_lesson-slots.js'),
  // The order of the file. 'fixed' = the three times of year (LESSONS below), 'weeks' = the weeks of the plan. A group whose
  // plan, lessons or pool do not exist yet is skipped; a NEW group goes at the END, so the lessons before it keep their pages.
  // (no-units-world-1) the spare sheet of the closing moment has a new drawing every time: it may come back more often
  capClosing: (g, s) => (g === 'K' && s !== 'math' ? 9 : /^[123]$/.test(g) && /^(science|social)$/.test(s) ? (g === '3' ? 5 : 6) : 0),
  capLowerG3: (g, s, e) => (/^(science|social)$/.test(s) ? (/^(closing|morning)$/.test(e.kind) ? 5 : 2) : 0),   // 3. trinn, naturfag and samfunnsfag: a calm sheet with a new picture every time
  ORDER: [
    ...['K', '1', '2', '3'].flatMap((g) => [['fixed', g, 'math'], ['fixed', g, 'literacy']]).filter(([, g, s]) => !(['K', '1', '2', '3'].includes(g) && s === 'literacy')),
    ...['K', '1', '2', '3'].flatMap((g) => [['weeks', g, 'literacy'], ['weeks', g, 'math']]).filter(([, g, s]) => !(['K', '1', '2', '3'].includes(g) && s === 'literacy')),
    // (no-units-1) norsk of 1. trinn came after the mathematics: at the end, so the lessons before it keep their pages
    ['fixed', '1', 'literacy'], ['weeks', '1', 'literacy'],
    ['fixed', '2', 'literacy'], ['weeks', '2', 'literacy'],   // (no-units-2)
    ['fixed', 'K', 'literacy'], ['weeks', 'K', 'literacy'],   // (no-units-k) språk of barnehage: at the end, so the lessons before it keep their pages
    ['fixed', '3', 'literacy'], ['weeks', '3', 'literacy'],   // (no-units-3)
    // naturfag and samfunnsfag of 1. trinn: at the end (no-units-world-1)
    ['fixed', '1', 'science'], ['weeks', '1', 'science'], ['fixed', '1', 'social'], ['weeks', '1', 'social'],
    // naturfag and samfunnsfag of 2. trinn: at the end (no-units-world-2)
    ['fixed', '2', 'science'], ['weeks', '2', 'science'], ['fixed', '2', 'social'], ['weeks', '2', 'social'],
    // natur and nærmiljø og samfunn of the last year in barnehage: at the end (no-units-world-k)
    ['fixed', 'K', 'science'], ['weeks', 'K', 'science'], ['fixed', 'K', 'social'], ['weeks', 'K', 'social'],
    // naturfag and samfunnsfag of 3. trinn: at the end (no-units-world-3)
    ['fixed', '3', 'science'], ['weeks', '3', 'science'], ['fixed', '3', 'social'], ['weeks', '3', 'social'],
  ],
  // (no-units-1) norsk of 1. trinn: a game in the ring and an ending together, two sheets between them, two spare ones
  oral: (...a) => require('./no-rings-k.js')(...a) || require('./no-rings.js')(...a) || require('./no-rings-2.js')(...a) || require('./no-rings-3.js')(...a) || require('./no-rings-world-1.js')(...a) || require('./no-rings-world-2.js')(...a) || require('./no-rings-world-k.js')(...a) || require('./no-rings-world-3.js')(...a),   // norsk of 2. trinn: no-units-2
  pause: (...a) => require('./no-rings-k.js').pause(...a) || require('./no-rings-world-k.js').pause(...a),   // (no-units-k) half a minute of movement between the two sheets
  // a picture task stands under «Ord og språk», not under «Lesing» (review 2026-12-22)
  keyOf: (subject, e) => (subject === 'literacy' && e.kind === 'reading' && ['K:category-sort', 'K:opposites', 'K:story-sequencing'].includes(e.point) ? 'phonics' : e.kind),
  EXCLUDED: { ...require('./_lesson-excluded.js') },
  // LESSONS[school year][subject][early|middle|late] = [[kind, minutes, teaching point, worksheet type] × 4]; the first block
  // opens the lesson, the last one closes it, 35 to 45 minutes. Every block is review (scripts/sub-plans/position.js). Model:
  // LESSONS in lists/build-sv-defs.js
  LESSONS: {
    K: { science: {
      early: [['morning', 10, 'P:harvest-table-count', 'K-984'], ['science', 15, 'P:birds-that-leave', 'K-158'], ['logic', 10, 'K:what-is-missing', 'K-768'], ['closing', 10, 'K:mazes', 'K-271']],
      middle: [['morning', 10, 'K:weather-ready', 'K-690'], ['science', 15, 'K:sleep-play', 'K-706'], ['logic', 10, 'K:fish-to-table', 'K-312'], ['closing', 10, 'K:pre-writing-strokes', 'K-423']],
      late: [['morning', 10, 'K:school-way-practice', 'K-977'], ['science', 15, 'K:repair-not-throw-away', 'K-976'], ['logic', 10, 'K:caring-for-animals', 'K-971'], ['closing', 10, 'K:pre-writing-strokes', 'K-422']],
    }, social: {
      early: [['morning', 10, 'P:fire-brigade-kit', 'K-994'], ['social', 15, 'K:picture-signs-for-order', 'K-782'], ['logic', 10, 'P:bonfire-distance', 'K-146'], ['closing', 10, 'K:same-different-visual', 'K-078']],
      middle: [['morning', 10, 'K:pre-writing-strokes', 'K-386'], ['social', 15, 'K:rights-of-every-child', 'K-751'], ['reading', 10, 'K:kind-words', 'K-709'], ['closing', 10, 'K:real-life-word-connections', 'K-936']],
      late: [['morning', 10, 'K:pre-writing-strokes', 'K-419'], ['social', 15, 'K:pretend-bakery', 'K-888'], ['logic', 10, 'K:school-helpers', 'K-725'], ['closing', 10, 'K:places-on-the-school-map', 'K-812']],
    }, literacy: {
      early: [['morning', 10, 'K:fruit-vegetable', 'K-202'], ['reading', 15, 'K:talk-rules', 'K-735'], ['writing', 10, 'K:pre-writing-strokes', 'K-387'], ['closing', 10, 'K:feelings', 'K-331']],
      middle: [['morning', 10, 'K:fruit-vegetable', 'K-202'], ['phonics', 15, 'K:long-and-short-words', 'K-904'], ['reading', 10, 'K:two-meanings', 'K-909'], ['closing', 10, 'K:pre-writing-strokes', 'K-418']],
      late: [['morning', 10, 'K:fruit-vegetable', 'K-202'], ['reading', 15, 'K:retell-beginning-middle-end', 'K-941'], ['phonics', 10, 'K:listening-to-noises', 'K-903'], ['closing', 10, 'K:pre-writing-strokes', 'K-425']],
    }, math: {
      early: [['morning', 10, 'K:same-different-visual', 'K-039'], ['math', 15, 'K:count-how-many', 'K-002'], ['numbers', 10, 'K:position-words', 'K-065'], ['closing', 10, 'K:mazes', 'K-405']],
      middle: [['morning', 10, 'K:compare-size-extremes', 'K-032'], ['math', 15, 'K:count-out-n', 'K-011'], ['numbers', 10, 'K:count-sides', 'K-075'], ['closing', 10, 'K:mazes', 'K-413']],
      late: [['morning', 10, 'K:before-after-back', 'K-021'], ['math', 15, 'K:combine-groups', 'K-028'], ['numbers', 10, 'K:compare-groups', 'K-008'], ['closing', 10, 'K:patterns', 'K-049']],
    } },
    1: { science: {
      early: [['morning', 10, 'K:five-senses', 'K-355'], ['science', 15, 'K:animal-groups-homes', 'K-204'], ['logic', 10, 'K:fruit-vegetable', 'K-202'], ['closing', 10, 'K:spot-the-difference', 'K-399']],
      middle: [['morning', 10, '1:body-parts', 'G1-356'], ['science', 15, '1:animal-products', 'G1-751'], ['logic', 10, '1:food-groups', 'G1-207'], ['closing', 10, '1:find-the-differences', 'G1-414']],
      late: [['morning', 10, '1:sink-float', 'G1-204'], ['science', 15, '1:animal-classes-coverings', 'G1-201'], ['reading', 10, '1:weather', 'G1-363'], ['closing', 10, '1:mazes', 'G1-425']],
    }, social: {
      early: [['morning', 10, 'K:day-night', 'K-208'], ['social', 15, 'K:transport-flying', 'K-210'], ['logic', 10, 'K:talk-rules', 'K-735'], ['closing', 10, 'K:mazes', 'K-411']],
      middle: [['morning', 10, 'K:road-safety', 'K-369'], ['social', 15, '1:good-citizen', 'G1-654'], ['reading', 10, '1:festivals-of-the-year', 'G1-766'], ['closing', 10, '1:picture-sudoku', 'G1-158']],
      late: [['morning', 10, '1:family-generations', 'G1-385'], ['social', 15, '1:school-play-long-ago', 'G1-658'], ['writing', 10, '1:map-key', 'G1-379'], ['closing', 10, '1:find-the-differences', 'G1-412']],
    }, literacy: {
      early: [['morning', 10, 'K:shadow-closure', 'K-069'], ['phonics', 15, 'K:rhyme', 'K-232'], ['writing', 10, 'K:pre-writing-strokes', 'K-245'], ['closing', 10, 'K:grid-copy', 'K-286']],
      middle: [['morning', 10, 'K:letter-case', 'K-222'], ['phonics', 15, 'K:segment-phonemes', 'K-318'], ['writing', 10, 'K:cvc-build', 'K-224'], ['closing', 10, 'K:pre-writing-strokes', 'K-424']],
      late: [['morning', 10, 'K:alphabet-order', 'K-223'], ['reading', 15, '1:story-key-details', 'G1-739'], ['writing', 10, '1:unscramble-sentence', 'G1-282'], ['closing', 10, '1:read-and-follow', 'G1-252']],
    }, math: {
      early: [['morning', 10, 'K:count-how-many', 'K-002'], ['math', 15, 'K:count-out-n', 'K-011'], ['numbers', 10, 'K:compare-groups', 'K-008'], ['closing', 10, 'K:same-different-visual', 'K-039']],
      middle: [['morning', 10, '1:doubles-halves', 'G1-287'], ['math', 15, '1:fact-families', 'G1-220'], ['numbers', 10, '1:number-line-placement', 'G1-275'], ['closing', 10, '1:find-the-differences', 'G1-413']],
      late: [['morning', 10, '1:missing-number-equations', 'G1-215'], ['math', 15, '1:word-problems', 'G1-238'], ['numbers', 10, '1:hundreds-chart', 'K-633'], ['closing', 10, '1:mazes', 'G1-421']],
    } },
    2: { science: {
      early: [['morning', 10, 'K:seasons', 'K-322'], ['science', 15, '1:habitats-needs', 'G1-398'], ['reading', 10, '1:animal-classes-coverings', 'G1-205'], ['closing', 10, '1:find-the-differences', 'G1-412']],
      middle: [['morning', 10, '1:weather', 'G1-363'], ['science', 15, '2:food-chains', 'G2-698'], ['reading', 10, '2:where-it-comes-from', 'G3-718'], ['closing', 10, '1:mazes', 'G1-424']],
      late: [['morning', 10, '2:from-milk-to-cheese', 'G2-123'], ['science', 15, '3:changes-of-state', 'G3-719'], ['reading', 10, '2:save-water-energy', 'G2-694'], ['closing', 10, '1:read-and-follow', 'G1-411']],
    }, social: {
      early: [['morning', 10, '1:map-key', 'G1-528'], ['social', 15, 'K:road-safety', 'G1-767'], ['reading', 10, '1:our-town-places', 'G1-959'], ['closing', 10, 'K:spot-the-difference', 'K-399']],
      middle: [['morning', 10, '1:alphabetical-order', 'G1-245'], ['social', 15, '2:community-laws', 'G2-615'], ['reading', 10, '2:who-does-what-in-town', 'G2-757'], ['closing', 10, '1:read-and-follow', 'G1-242']],
      late: [['morning', 10, '1:family-generations', 'G1-386'], ['social', 15, '2:continents', 'G2-370'], ['reading', 10, '2:home-in-the-1960s', 'G2-139'], ['closing', 10, '1:find-the-differences', 'G1-413']],
    }, literacy: {
      early: [['morning', 10, '1:opposites', 'G1-336'], ['reading', 15, '1:story-key-details', 'G1-739'], ['writing', 10, '1:unscramble-sentence', 'G1-282'], ['closing', 10, '1:find-the-differences', 'G1-413']],
      middle: [['morning', 10, '1:alphabetical-order', 'G1-245'], ['reading', 15, '2:questions-on-and-between-lines', 'G2-714'], ['writing', 10, '2:sentence-boundaries', 'G2-307'], ['closing', 10, '1:read-and-follow', 'G1-409']],
      late: [['morning', 10, '1:pronouns', 'G1-371'], ['reading', 15, '2:read-and-answer', 'G2-272'], ['writing', 10, '2:compare-with-adjectives', 'G2-718'], ['closing', 10, '1:mazes', 'G1-424']],
    }, math: {
      early: [['morning', 10, '1:missing-number-equations', 'G1-215'], ['math', 15, '1:fact-families', 'G1-220'], ['numbers', 10, '1:time-read', 'G1-149'], ['closing', 10, '1:mazes', 'G1-420']],
      middle: [['morning', 10, '1:one-ten-more-less', 'G1-131'], ['math', 15, '1:mental-math-to-100', 'G1-558'], ['numbers', 10, '2:number-line-not-from-zero', 'G2-305'], ['closing', 10, '1:find-the-differences', 'G1-413']],
      late: [['morning', 10, '1:mental-math-to-100', 'G1-559'], ['math', 15, '1:coins', 'G1-229'], ['numbers', 10, '2:2d-attributes', 'G2-241'], ['closing', 10, '2:skip-count-5-10-100', 'G2-304']],
    } },
    3: { science: {
      early: [['morning', 10, '2:mass-grams', 'G2-262'], ['science', 15, '2:simple-machines', 'G2-746'], ['reading', 10, '2:describe-materials', 'G2-584'], ['closing', 10, '1:find-the-differences', 'G1-415']],
      middle: [['morning', 10, '2:line-plots', 'G2-240'], ['science', 15, '3:camouflage', 'G3-598'], ['reading', 10, '3:wolf-and-dog', 'G3-928'], ['closing', 10, '1:find-the-differences', 'G1-412']],
      late: [['morning', 10, '2:bar-graphs', 'G2-239'], ['science', 15, '3:friction', 'G3-583'], ['reading', 10, '3:migration-hibernation-dormancy', 'G3-924'], ['closing', 10, '1:spell-picture-words', 'G1-244']],
    }, social: {
      early: [['morning', 10, '2:calendar', 'G2-297'], ['social', 15, '2:natural-cultural-landscape', 'G2-753'], ['reading', 10, '2:money-then-now', 'G2-754'], ['closing', 10, '2:describe-a-picture', 'G2-278']],
      middle: [['morning', 10, '2:cardinal-directions', 'G2-371'], ['social', 15, '3:childrens-rights', 'G3-708'], ['reading', 10, '3:where-people-live-sweden', 'G3-240'], ['closing', 10, '1:read-and-follow', 'G1-242']],
      late: [['morning', 10, '2:technology-then-now', 'G2-830'], ['social', 15, '3:primary-secondary', 'G3-735'], ['reading', 10, '3:stone-age', 'G3-734'], ['closing', 10, '1:find-the-differences', 'G1-415']],
    }, literacy: {
      early: [['morning', 10, '2:word-classes', 'G2-285'], ['reading', 15, '2:read-and-answer', 'G2-273'], ['writing', 10, '2:sentence-boundaries', 'G2-282'], ['closing', 10, '2:describe-a-picture', 'G2-278']],
      middle: [['morning', 10, '3:noun-four-forms', 'G3-151'], ['reading', 15, '3:main-idea-key-details', 'G3-672'], ['writing', 10, '3:sin-or-hans', 'G3-001'], ['closing', 10, '3:describe-the-setting', 'G3-745']],
      late: [['morning', 10, '3:capital-or-small-letter', 'G3-769'], ['reading', 15, '3:answer-with-evidence', 'G3-760'], ['writing', 10, '3:joining-words', 'G3-971'], ['closing', 10, '3:cursive-sentences', 'G3-401']],
    }, math: {
      early: [['morning', 10, '1:mental-math-to-100', 'G1-559'], ['math', 15, '1:open-number-line', 'G2-501'], ['numbers', 10, '2:shopping-money', 'G2-293'], ['closing', 10, '1:mazes', 'G1-422']],
      middle: [['morning', 10, '3:times-tables', 'G3-365'], ['math', 15, '2:column-method', 'G2-255'], ['numbers', 10, '3:rounding', 'G3-388'], ['closing', 10, '2:find-differences', 'G2-389']],
      late: [['morning', 10, '3:times-tables', 'G3-358'], ['math', 15, '3:division-sharing', 'G3-309'], ['numbers', 10, '3:perimeter', 'G3-337'], ['closing', 10, '2:symmetry-complete', 'G2-266']],
    } },
  },
};
