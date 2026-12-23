/**
 * Everything the Dutch sub lessons (invallessen) decide for themselves (2026-12-21); read by the engines _lesson-defs.js
 * and _lesson-weeks.js. The words: stage-p/platform/TERMS.nl.md. A pack is ONE lesson of 45 minutes of one subject; an
 * invaller takes the rekenen and the taal lesson of the same week into one day. Ids: rek3-begin, taal4-week-12 (the number is
 * the groep); slugs: invalles-rekenen-groep-3-week-12.
 */
'use strict';
const SUBJECTS = {
  math: { id: 'rek', word: 'rekenen', slug: 'rekenen' },
  literacy: { id: 'taal', word: 'taal', slug: 'taal' },
  science: { id: 'nt', word: 'natuur en techniek', slug: 'natuur-en-techniek' },
  social: { id: 'wo', word: 'mens en maatschappij', slug: 'mens-en-maatschappij' },
};
const GRADES = {
  K: { id: '2', word: 'groep 2', slug: 'groep-2' },
  1: { id: '3', word: 'groep 3', slug: 'groep-3' },
  2: { id: '4', word: 'groep 4', slug: 'groep-4' },
  3: { id: '5', word: 'groep 5', slug: 'groep-5' },
};
const POSITIONS = {
  early: { word: 'begin van het schooljaar', short: 'begin schooljaar', meta: 'aan het begin van het schooljaar', slug: 'begin-van-het-schooljaar' },
  middle: { word: 'midden van het schooljaar', short: 'midden schooljaar', meta: 'halverwege het schooljaar', slug: 'midden-van-het-schooljaar' },
  late: { word: 'eind van het schooljaar', short: 'eind schooljaar', meta: 'aan het eind van het schooljaar', slug: 'eind-van-het-schooljaar' },
};
/** a search description of 120 to 160 characters: the longest of the texts that fits */
const fit = (...texts) => texts.find((t) => t.length <= 160) || texts[texts.length - 1];
/** (nl-units-world-1) the description of a lesson natuur en techniek or mens en maatschappij: two sheets, two spare sheets */
const worldMeta = (S, G, when, end) => 'Invalles ' + S.word + (S.id === 'wo' ? ' (wereldoriëntatie)' : '') + ' voor ' + G.word + when + ': 2 werkbladen en 2 extra bladen ' + end + ', 45 minuten' + (S.id === 'wo' || when.length > 12 ? '' : ', met draaiboek voor de invaller') + '.';
module.exports = {
  locale: 'nl', SUBJECTS, GRADES, POSITIONS,
  weekSlug: 'week',
  // het Nederlandse schooljaar heeft hooguit 40 lesweken
  schoolWeeks: 40,
  slug: (S, G) => 'invalles-' + S.slug + '-' + G.slug,
  week: (S, G, w, n) => ({
    title: 'Invalles ' + S.word + ', ' + G.word + ': week ' + w,
    metaTitle: 'Invalles ' + S.word + ' ' + G.word + ', week ' + w + ': herhaling',
    metaDescription: S.id === 'nt' || S.id === 'wo' ? worldMeta(S, G, ', week ' + w, 'met herhaling') : fit(...[' van het schooljaar', ''].map((of) => 'Invalles ' + S.word + ' voor ' + G.word + ', week ' + w + of + ': 2 werkbladen en 2 extra bladen die alleen herhalen wat de groep al kan, 45 minuten, met draaiboek voor de invaller.')),
  }),
  fixed: (S, G, P, n) => ({
    title: 'Invalles ' + S.word + ', ' + G.word + ': ' + P.word,
    metaTitle: 'Invalles ' + S.word + ' ' + G.word + ': ' + P.short,
    metaDescription: S.id === 'nt' || S.id === 'wo' ? worldMeta(S, G, ' ' + P.meta, 'met herhaling') : 'Invalles ' + S.word + ' voor ' + G.word + ' ' + P.meta + ': 2 werkbladen en 2 extra bladen om te herhalen, 45 minuten, met draaiboek voor de invaller.',
  }),
  // rekenen (nakijkronde 2026-12-22): twee bladen voor iedereen in 45 minuten. Tien minuten samen beginnen, twee keer een kwartier met een
  // blad, vijf minuten samen afsluiten; het blad van begin en eind is een reserveblad (lists/nl-rings-rekenen.js)
  SLOTS: { ...require('./_lesson-slots.js'), math: [['morning', false, 10], ['math', true, 15], ['numbers|problems|logic', false, 15], ['closing', false, 5]] },
  // (nl-units-world-1) een rustig reserveblad heeft steeds een nieuwe tekening
  capClosing: (g, s) => (g === 'K' ? 12 : g === '3' && /^(science|social)$/.test(s) ? 5 : g === '2' && /^(science|social)$/.test(s) ? 5 : g === '1' && /^(science|social)$/.test(s) ? 5 : 0),
  typeCap: (g, s) => (g === '3' && /^(science|social)$/.test(s) ? 0 : g === '2' && /^(science|social)$/.test(s) ? 0 : g === '1' && /^(science|social)$/.test(s) ? 0 : s === 'math' ? 5 : 0),
  preferFresh: (g, s) => (s === 'math' ? 230 : 0),
  pause: (grade, subject, week, key) => require('./nl-rings-wereld-2.js').pause(grade, subject, week, key) || require('./nl-rings-taal-2.js').pause(grade, subject, week, key) || require('./nl-rings-rekenen.js').pause(grade, subject, week, key),
  oral: (grade, subject, week, key) => require('./nl-rings-wereld-2.js')(grade, subject, week, key) || require('./nl-rings-wereld-5.js')(grade, subject, week, key) || require('./nl-rings-wereld-4.js')(grade, subject, week, key) || require('./nl-rings-wereld-3.js')(grade, subject, week, key) || require('./nl-rings-taal-5.js')(grade, subject, week, key) || require('./nl-rings-taal-2.js')(grade, subject, week, key) || require('./nl-rings-taal-4.js')(grade, subject, week, key) || (subject === 'literacy' ? require('./nl-rings.js')(grade, subject, week, key) : require('./nl-rings-rekenen.js').oral(grade, subject, week, key)),
  // taal groep 3: a task with pictures only is not called Lezen (ui.nl.json block_sprache)
  keyOf: (s, e) => (s === 'literacy' && require('./nl-rings-taal-2.js').KEY[e.type]) || (s === 'literacy' && e.kind === 'reading' && ['K-043', 'K-235', 'K-351', 'K-379', 'K-288'].includes(e.type) ? 'sprache' : null),
  // The order of the file. 'fixed' = the three times of year (LESSONS below), 'weeks' = the weeks of the plan. A group whose
  // plan, lessons or pool do not exist yet is skipped; a NEW group goes at the END, so the lessons before it keep their pages.
  ORDER: [
    ...['K', '1', '2', '3'].flatMap((g) => [['fixed', g, 'math'], ['fixed', g, 'literacy']]).filter(([, g, s]) => !(g === '1' && s === 'literacy')).filter(([, g, s]) => !(g === '2' && s === 'literacy')).filter(([, g, s]) => !(g === 'K' && s === 'literacy')).filter(([, g, s]) => !(g === '3' && s === 'literacy')),
    ...['K', '1', '2', '3'].flatMap((g) => [['weeks', g, 'literacy'], ['weeks', g, 'math']]).filter(([, g, s]) => !(g === '1' && s === 'literacy')).filter(([, g, s]) => !(g === '2' && s === 'literacy')).filter(([, g, s]) => !(g === 'K' && s === 'literacy')).filter(([, g, s]) => !(g === '3' && s === 'literacy')),
    // (nl-units-1) taal of groep 3 came later: at the end, so the lessons before it keep their pages
    ['fixed', '1', 'literacy'], ['weeks', '1', 'literacy'],
    // (nl-units-2) taal van groep 4 kwam later: achteraan, zodat de lessen ervoor hun bladen houden
    ['fixed', '2', 'literacy'], ['weeks', '2', 'literacy'],
    // (nl-units-k) taal van groep 2 kwam later: achteraan, zodat de lessen ervoor hun bladen houden
    ['fixed', 'K', 'literacy'], ['weeks', 'K', 'literacy'],
    // (nl-units-3) taal van groep 5 kwam later: achteraan, zodat de lessen ervoor hun bladen houden
    ['fixed', '3', 'literacy'], ['weeks', '3', 'literacy'],
    // (nl-units-world-1) natuur en techniek en mens en maatschappij van groep 3 kwamen later: achteraan, zodat de lessen ervoor hun bladen houden
    ['fixed', '1', 'science'], ['weeks', '1', 'science'], ['fixed', '1', 'social'], ['weeks', '1', 'social'],
    // (nl-units-world-2) natuur en techniek en mens en maatschappij van groep 4 kwamen later: achteraan, zodat de lessen ervoor hun bladen houden
    ['fixed', '2', 'science'], ['weeks', '2', 'science'], ['fixed', '2', 'social'], ['weeks', '2', 'social'],
    // (nl-units-world-3) natuur en techniek en mens en maatschappij van groep 5 kwamen later: achteraan, zodat de lessen ervoor hun bladen houden
    ['fixed', '3', 'science'], ['weeks', '3', 'science'], ['fixed', '3', 'social'], ['weeks', '3', 'social'],
    // (nl-units-world-k) natuur en techniek en mens en maatschappij van groep 2 kwamen later: achteraan, zodat de lessen ervoor hun bladen houden
    ['fixed', 'K', 'science'], ['weeks', 'K', 'science'], ['fixed', 'K', 'social'], ['weeks', 'K', 'social'],
  ],
  EXCLUDED: { ...require('./_lesson-excluded.js') },
  // LESSONS[school year][subject][early|middle|late] = [[kind, minutes, teaching point, worksheet type] × 4]; the first block
  // opens the lesson, the last one closes it, 35 to 45 minutes. Every block is review (scripts/sub-plans/position.js). Model:
  // LESSONS in lists/build-sv-defs.js
  LESSONS: {
    K: { science: {
      early: [['morning', 10, 'K:what-is-in-the-wrong-place', 'K-140'], ['science', 15, 'P:birds-that-leave', 'K-158'], ['logic', 10, 'K:five-senses', 'K-355'], ['closing', 10, 'K:pre-writing-strokes', 'K-431']],
      middle: [['morning', 10, 'K:what-is-missing', 'K-768'], ['science', 15, 'K:weather-ready', 'K-690'], ['logic', 10, 'K:sleep-play', 'K-706'], ['closing', 10, 'K:pre-writing-strokes', 'K-431']],
      late: [['morning', 10, 'K:draw-shapes', 'K-372'], ['science', 15, 'K:garden-minibeasts', 'K-973'], ['logic', 10, 'K:repair-not-throw-away', 'K-976'], ['closing', 10, 'K:pre-writing-strokes', 'K-424']],
    }, social: {
      early: [['morning', 10, 'P:how-many-are-we', 'K-157'], ['social', 15, 'K:kita-group-rules', 'K-960'], ['logic', 10, 'K:picture-signs-for-order', 'K-782'], ['closing', 10, 'K:pre-writing-strokes', 'K-419']],
      middle: [['morning', 10, 'K:arrow-code-paths', 'K-958'], ['social', 15, 'K:feelings-and-what-helps', 'K-872'], ['logic', 10, 'K:long-ago-today', 'K-716'], ['closing', 10, 'K:pre-writing-strokes', 'K-422']],
      late: [['morning', 10, 'K:draw-shapes', 'K-372'], ['social', 15, 'K:road-safety', 'K-369'], ['logic', 10, 'K:town-and-country', 'K-777'], ['closing', 10, 'K:pre-writing-strokes', 'K-423']],
    }, literacy: {
      early: [['morning', 10, 'K:what-is-missing', 'K-768'], ['reading', 15, 'K:talk-rules', 'K-923'], ['writing', 10, 'K:pre-writing-strokes', 'K-387'], ['closing', 10, 'K:pre-writing-strokes', 'K-420']],
      middle: [['morning', 10, 'K:mazes', 'K-413'], ['phonics', 15, 'K:long-and-short-words', 'K-904'], ['reading', 10, 'K:category-sort', 'K-235'], ['closing', 10, 'K:pre-writing-strokes', 'K-418']],
      late: [['morning', 10, 'K:dot-to-dot-sequence', 'K-285'], ['reading', 15, 'K:retell-beginning-middle-end', 'K-941'], ['phonics', 10, 'K:onset-rime-blend', 'K-908'], ['closing', 10, 'K:pre-writing-strokes', 'K-425']],
    }, math: {
      early: [['morning', 10, 'K:same-different-visual', 'K-039'], ['math', 15, 'K:count-how-many', 'K-004'], ['numbers', 15, 'K:position-words', 'K-067'], ['closing', 5, 'K:mazes', 'K-405']],
      middle: [['morning', 10, 'K:compare-size-extremes', 'K-035'], ['math', 15, 'K:compare-groups', 'K-010'], ['numbers', 15, 'K:count-sides', 'K-075'], ['closing', 5, 'K:mazes', 'K-413']],
      late: [['morning', 10, 'K:before-after-back', 'K-021'], ['math', 15, 'K:one-more-one-less', 'K-443'], ['numbers', 15, 'K:compare-groups', 'K-641'], ['closing', 5, 'K:patterns', 'K-049']],
    } },
    1: { science: {
      early: [['morning', 10, 'K:weather-temperature', 'K-211'], ['science', 15, 'K:animal-groups-homes', 'K-209'], ['logic', 10, 'K:hygiene-habits', 'K-380'], ['closing', 10, 'K:pre-writing-strokes', 'K-428']],
      middle: [['morning', 10, '1:mirrors-bounce-light', 'G1-631'], ['science', 15, '1:habitats-needs', 'G1-202'], ['logic', 10, '1:animal-classes-coverings', 'G1-205'], ['closing', 10, '1:find-the-differences', 'G1-412']],
      late: [['morning', 10, '1:tree-parts', 'G1-754'], ['science', 15, '1:light-inventions', 'G1-870'], ['logic', 10, '2:quiet-loud-sounds', 'G2-859'], ['closing', 10, '1:mazes', 'G1-425']],
    }, social: {
      early: [['morning', 10, 'K:read-a-day-plan', 'K-110'], ['social', 15, 'K:wants-needs', 'K-212'], ['logic', 10, 'K:simple-calendar', 'K-137'], ['closing', 10, 'K:mazes', 'K-409']],
      middle: [['morning', 10, 'K:feelings', 'K-331'], ['social', 15, '1:where-in-the-classroom', 'G1-852'], ['logic', 10, '1:good-citizen', 'G1-654'], ['closing', 10, 'K:pre-writing-strokes', 'K-430']],
      late: [['morning', 10, '1:grown-ups-phone-number', 'G1-950'], ['social', 15, '1:festivals-of-the-year', 'G1-933'], ['logic', 10, '1:media-in-my-day', 'G1-958'], ['closing', 10, '1:logic-picture-clues', 'G1-349']],
    }, literacy: {"early":[["morning",10,"K:letter-identification","K-229"],["phonics",15,"K:segment-phonemes","K-329"],["writing",10,"K:pre-writing-strokes","K-246"],["closing",10,"K:mazes","K-405"]],"middle":[["morning",10,"K:word-picture-match","K-225"],["phonics",15,"1:similar-sounds","G1-699"],["writing",10,"1:word-families-syllable-reading","G1-306"],["closing",10,"K:pre-writing-strokes","K-424"]],"late":[["morning",10,"K:letter-case","K-222"],["reading",15,"1:story-key-details","G1-579"],["writing",10,"1:unscramble-sentence","G1-282"],["closing",10,"1:read-and-follow","G1-252"]]},
    math: {
      early: [['morning', 10, 'K:before-after-back', 'K-021'], ['math', 15, 'K:number-bonds-k', 'K-274'], ['numbers', 15, 'K:count-sides', 'K-076'], ['closing', 5, 'K:mazes', 'K-411']],
      middle: [['morning', 10, '1:fluency-within-20', 'G1-214'], ['math', 15, '1:fact-families', 'G1-219'], ['numbers', 15, '1:number-line-placement', 'G1-275'], ['closing', 5, '1:find-the-differences', 'G1-413']],
      late: [['morning', 10, '1:fluency-within-20', 'G1-216'], ['math', 15, '1:fact-families', 'G1-221'], ['problems', 15, '1:word-problems', 'G1-567'], ['closing', 5, '1:make-10', 'G1-427']],
    } },
    2: { science: {
      early: [['morning', 10, '1:tree-parts', 'G1-754'], ['science', 15, '1:habitats-needs', 'G1-202'], ['logic', 10, '1:food-chains', 'G1-877'], ['closing', 10, '1:find-the-differences', 'G1-412']],
      middle: [['morning', 10, '2:small-animals-in-the-grass', 'G2-743'], ['science', 15, '2:food-chains', 'G2-698'], ['logic', 10, '2:thermometer-celsius', 'G2-902'], ['closing', 10, '1:mazes', 'G1-425']],
      late: [['morning', 10, '2:meadow-and-hedge-adaptations', 'G2-414'], ['science', 15, '2:describe-materials', 'G2-584'], ['logic', 10, '2:melt-freeze-back', 'G2-596'], ['closing', 10, '1:find-the-differences', 'G1-414']],
    }, social: {
      early: [['morning', 10, '1:rules-in-places', 'G1-653'], ['social', 15, '1:where-in-the-classroom', 'G1-852'], ['logic', 10, '1:good-citizen', 'G1-654'], ['closing', 10, '1:read-and-follow', 'G1-251']],
      middle: [['morning', 10, '2:good-friends-fix-a-friendship', 'G2-810'], ['social', 15, '2:map-key-route', 'G2-833'], ['logic', 10, '2:majority-decides-vote', 'G2-747'], ['closing', 10, '1:read-and-follow', 'G1-340']],
      late: [['morning', 10, '1:city-suburb-town', 'G2-679'], ['social', 15, '2:make-a-timeline', 'G2-912'], ['logic', 10, '2:tools-and-skills', 'G2-627'], ['closing', 10, '1:read-and-follow', 'G1-308']],
    }, literacy: {
      early: [['morning', 10, '1:alphabetical-order', 'G1-245'], ['phonics', 15, '1:ch-words', 'G1-171'], ['writing', 10, '1:compound-and-two-part-words', 'G1-602'], ['closing', 10, '1:find-the-differences', 'G1-412']],
      middle: [['morning', 10, '1:syllables-split', 'G1-328'], ['phonics', 15, '2:open-or-closed', 'G2-109'], ['writing', 10, '2:sentence-types', 'G2-638'], ['closing', 10, '1:read-and-follow', 'G1-252']],
      late: [['morning', 10, '1:word-classes', 'G1-293'], ['reading', 15, '2:read-and-answer', 'G2-270'], ['writing', 10, '2:verb-forms', 'G2-335'], ['closing', 10, '2:find-differences', 'G2-389']],
    }, math: {
      early: [['morning', 10, '1:fluency-within-20', 'G1-216'], ['math', 15, '1:fact-families', 'G1-220'], ['numbers', 15, '1:time-read', 'G1-149'], ['closing', 5, '1:mazes', 'G1-420']],
      middle: [['morning', 10, '1:mental-math-to-100', 'G1-558'], ['math', 15, '1:open-number-line', 'G2-500'], ['numbers', 15, '2:number-line-not-from-zero', 'G2-305'], ['closing', 5, '1:find-the-differences', 'G1-413']],
      late: [['morning', 10, '3:times-tables', 'G3-365'], ['math', 15, '1:coins', 'G1-229'], ['numbers', 15, '2:equal-shares-shapes', 'G2-232'], ['closing', 5, '2:grid-coordinates', 'G2-279']],
    } },
    3: { science: {
      early: [['morning', 10, '2:small-animals-in-the-grass', 'G2-743'], ['science', 15, '2:food-chains', 'G2-698'], ['logic', 10, '2:meadow-and-hedge-adaptations', 'G2-414'], ['closing', 10, '1:find-the-differences', 'G1-412']],
      middle: [['morning', 10, '2:habitats-adaptations', 'G3-712'], ['science', 15, '3:weather-data', 'G3-864'], ['logic', 10, '3:camouflage', 'G3-598'], ['closing', 10, '2:logic-grid', 'G2-345']],
      late: [['morning', 10, '3:water-cycle', 'G3-720'], ['science', 15, '3:skeleton-muscles', 'G3-215'], ['logic', 10, '3:magnet-poles', 'G3-722'], ['closing', 10, '1:find-the-differences', 'G1-413']],
    }, social: {
      early: [['morning', 10, '2:map-key-route', 'G2-833'], ['social', 15, '2:make-a-timeline', 'G2-912'], ['logic', 10, '2:tools-and-skills', 'G2-627'], ['closing', 10, '1:find-the-differences', 'G1-414']],
      middle: [['morning', 10, '3:civic-virtues', 'G3-612'], ['social', 15, '3:primary-secondary', 'G3-735'], ['logic', 10, '3:timeline-decades', 'G3-733'], ['closing', 10, '2:grid-coordinates', 'G2-303']],
      late: [['morning', 10, '3:grid-map', 'G3-616'], ['social', 15, '3:polder-and-mill', 'G3-074'], ['logic', 10, '3:map-types', 'G3-888'], ['closing', 10, '2:find-differences', 'G2-389']],
    }, literacy: {
      early: [['morning', 10, '2:word-classes', 'G2-286'], ['reading', 15, '2:read-and-answer', 'G2-270'], ['writing', 10, '2:sentence-boundaries', 'G2-307'], ['closing', 10, '2:describe-a-picture', 'G2-300']],
      middle: [['morning', 10, '3:subject', 'G3-661'], ['phonics', 15, '2:lengthen-to-spell', 'G3-448'], ['reading', 10, '3:check-statements-against-text', 'G3-465'], ['closing', 10, '2:synonyms~doing-stage', 'G2-374']],
      late: [['morning', 10, '3:comparing-adjectives-adverbs', 'G3-657'], ['reading', 15, '3:main-idea-key-details', 'G3-672'], ['writing', 10, '3:dialogue-and-description', 'G3-663'], ['closing', 10, '3:superordinate-words', 'G3-442']],
    }, math: {
      early: [['morning', 10, '3:times-tables', 'G3-365'], ['math', 15, '1:open-number-line', 'G2-501'], ['numbers', 15, '2:shopping-money', 'G2-293'], ['closing', 5, '1:mazes', 'G1-422']],
      middle: [['morning', 10, '3:times-tables', 'G3-358'], ['math', 15, '3:mult-div-relationship', 'G3-312'], ['numbers', 15, '3:rounding', 'G3-388'], ['closing', 5, '2:find-differences', 'G2-389']],
      late: [['morning', 10, '3:times-tables', 'G3-358'], ['math', 15, '3:division-remainder', 'G3-377'], ['numbers', 15, '3:thermometer', 'G3-345'], ['closing', 5, '2:grid-coordinates', 'G2-279']],
    } },
  },
};
