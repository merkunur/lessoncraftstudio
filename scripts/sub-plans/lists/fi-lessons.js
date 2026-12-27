/**
 * Everything the Finnish sub lessons (sijaistunnit) decide for themselves (2026-12-24); read by the engines _lesson-defs.js
 * and _lesson-weeks.js. The words: stage-p/platform/TERMS.fi.md. A pack is ONE lesson of 45 minutes of one subject (in
 * esiopetus a sijaistuokio, a short moment with a small group). Ids: mat1-early, aik2-viikko-12, mate-viikko-3 (no other language
 * uses these prefixes: subPackSiblings pairs packs by id); slugs: sijaistunti-matematiikka-1-luokka-viikko-12.
 *
 * FINNISH INFLECTS: a subject and a grade carry every case form a text needs. "Minä ja yhteisö" is a name of several words: it
 * stands before the hyphen of the compound with a space ("Minä ja yhteisö -sijaistunti").
 */
'use strict';
const SUBJECTS = {
  math: { id: 'mat', word: 'matematiikka', of: 'Matematiikan ', slug: 'matematiikka' },
  literacy: { id: 'aik', word: 'äidinkieli', of: 'Äidinkielen ', slug: 'aidinkieli' },
  science: { id: 'ymp', word: 'ympäristöoppi', of: 'Ympäristöopin ', slug: 'ymparistooppi' },
  social: { id: 'yht', word: 'yhteiskunta, historia ja katsomusaineet', of: 'Yhteiskunnan ja katsomusaineiden ', short: 'Yhteiskunnan ja katsomuksen ', slug: 'yhteiskunta-ja-katsomusaineet' },
};
// the areas of esiopetus in a teacher's words, not the school subjects ("Tutkin ja toimin ympäristössäni" holds matematiikka too)
const AREA = { aik: { word: 'kieli', of: 'Kielen ', slug: 'kieli' }, ymp: { word: 'ympäristö ja luonto', of: 'Ympäristö ja luonto -', slug: 'ymparisto-ja-luonto' }, yht: { word: 'minä ja yhteisö', of: 'Minä ja yhteisö -', slug: 'mina-ja-yhteiso' } };
const GRADES = {
  K: { id: 'e', word: 'esiopetus', forIt: 'esiopetukseen', slug: 'esiopetus' },
  1: { id: '1', word: '1. luokka', forIt: '1. luokalle', slug: '1-luokka' },
  2: { id: '2', word: '2. luokka', forIt: '2. luokalle', slug: '2-luokka' },
  3: { id: '3', word: '3. luokka', forIt: '3. luokalle', slug: '3-luokka' },
};
const POSITIONS = {
  early: { word: 'syksy', slug: 'syksy' },
  middle: { word: 'talvi', slug: 'talvi' },
  late: { word: 'kevät', slug: 'kevat' },
};
const area = (S, G) => (G.id === 'e' && AREA[S.id]) || S;
// esiopetus has a toimintavuosi and tuokiot, the school kouluviikot and tunnit; "viikko 36" is the calendar week for a Finnish teacher
const what = (S, G) => area(S, G).of + (G.id === 'e' ? 'sijaistuokio' : 'sijaistunti');
// search titles and descriptions: the long name of "social" in a shorter form, so that luokka and viikko still fit
const brief = (S, G) => (G.id !== 'e' && S.short ? S.short + 'sijaistunti' : what(S, G));
const weekWord = (G) => (G.id === 'e' ? 'toimintaviikko ' : 'kouluviikko ');
// in the first three weeks of 1. luokka nothing has been taught yet, so nothing is "kertausta"
const known = (G, w) => (G.id === 'e' || (G.id === '1' && w <= 3) ? 'vain tuttua asiaa' : 'vain jo opittua');
const sheets = (n) => '2 tehtäväarkkia ja ' + (n - 2) + ' lisäarkkia';
/** the longest of the texts that fits (search titles 60, descriptions 160 characters) */
const fit = (max, ...texts) => texts.find((t) => t.length <= max) || texts[texts.length - 1];
const minutes = (G) => (G.id === 'e' ? '' : '45 minuuttia, ');
module.exports = {
  locale: 'fi', SUBJECTS, GRADES, POSITIONS, schoolWeeks: 38,
  weekSlug: 'viikko',
  slug: (S, G) => (G.id === 'e' ? 'sijaistuokio-' : 'sijaistunti-') + area(S, G).slug + '-' + G.slug,
  week: (S, G, w, n) => ({
    title: what(S, G) + ', ' + G.word + ': ' + weekWord(G) + w,
    metaTitle: fit(60, brief(S, G) + ' ' + G.forIt + ', ' + weekWord(G) + w, brief(S, G) + ', ' + G.word + ', viikko ' + w, brief(S, G) + ', ' + G.id + '. lk, viikko ' + w),
    metaDescription: fit(160,
      brief(S, G) + ' ' + G.forIt + ', ' + weekWord(G) + w + ': ' + minutes(G) + sheets(n) + ', ' + known(G, w) + ', mukana sijaisen ohjeet vaihe vaiheelta. Tulosta ja jaa.',
      brief(S, G) + ' ' + G.forIt + ', ' + weekWord(G) + w + ': ' + minutes(G) + sheets(n) + ', ' + known(G, w) + ', mukana sijaisen ohjeet vaihe vaiheelta.',
      brief(S, G) + ' ' + G.forIt + ', ' + weekWord(G) + w + ': ' + minutes(G) + sheets(n) + ', ' + known(G, w) + ', mukana sijaisen ohjeet.'),
  }),
  fixed: (S, G, P, n) => ({
    title: what(S, G) + ', ' + G.word + ': ' + P.word,
    metaTitle: fit(60, brief(S, G) + ' ' + G.forIt + ', ' + P.word, brief(S, G) + ', ' + G.word + ', ' + P.word, brief(S, G) + ', ' + G.id + '. lk, ' + P.word),
    metaDescription: fit(160,
      brief(S, G) + ' ' + G.forIt + ', ' + P.word + ': ' + minutes(G) + sheets(n) + ', ' + known(G, 9) + ', mukana sijaisen ohjeet vaihe vaiheelta. Tulosta ja jaa' + (G.id === 'e' ? '.' : ' oppilaille.'),
      brief(S, G) + ' ' + G.forIt + ', ' + P.word + ': ' + minutes(G) + sheets(n) + ', ' + known(G, 9) + ', mukana sijaisen ohjeet vaihe vaiheelta.',
      brief(S, G) + ' ' + G.forIt + ', ' + P.word + ': ' + minutes(G) + sheets(n) + ', ' + known(G, 9) + ', mukana sijaisen ohjeet.'),
  }),
  SLOTS: require('./_lesson-slots.js'),
  // The order of the file. 'fixed' = the three times of year (LESSONS below), 'weeks' = the weeks of the plan. A group whose
  // plan, lessons or pool do not exist yet is skipped; a NEW group goes at the END, so the lessons before it keep their pages.
  ORDER: ['math', 'literacy', 'science', 'social'].flatMap((s) => ['K', '1', '2', '3'].flatMap((g) => [['fixed', g, s], ['weeks', g, s]])),
  EXCLUDED: { ...require('./_lesson-excluded.js') },
  // LESSONS[school year][subject][early|middle|late] = [[kind, minutes, teaching point, worksheet type] × 4]; the first block
  // opens the lesson, the last one closes it, 35 to 45 minutes. Every block is review (scripts/sub-plans/position.js). Model:
  // LESSONS in lists/build-sv-defs.js
  LESSONS: {},
};

// (fi-units-math-1) matematiikka, 1. luokka: 38 weeks from 64 page types, so a type may return four times
module.exports.LESSONS[1] = { ...(module.exports.LESSONS[1] || {}), math: require('./sub-lessons.fi-math-1.js') };
module.exports.typeCap = ((was) => (g, s) => (g === '1' && s === 'math' ? 4 : was ? was(g, s) : 0))(module.exports.typeCap);

// (fi-units-math-2) matematiikka, 2. luokka: a type may return three times
module.exports.LESSONS[2] = { ...(module.exports.LESSONS[2] || {}), math: require('./sub-lessons.fi-math-2.js') };
module.exports.typeCap = ((was) => (g, s) => (g === '2' && s === 'math' ? 3 : was ? was(g, s) : 0))(module.exports.typeCap);

// (fi-units-math-3) matematiikka, 3. luokka: 38 weeks from few page types that need no material, so a type may return six times, as the closing page too
module.exports.LESSONS[3] = { ...(module.exports.LESSONS[3] || {}), math: require('./sub-lessons.fi-math-3.js') };
module.exports.typeCap = ((was) => (g, s) => (g === '3' && s === 'math' ? 6 : was ? was(g, s) : 0))(module.exports.typeCap);
for (const k of ['capClosing', 'capLowerG3']) module.exports[k] = ((was) => (g, s, e) => (g === '3' && s === 'math' ? 6 : was ? was(g, s, e) : 0))(module.exports[k]);

// (fi-units-lit-1) äidinkieli, 1. luokka: 38 weeks; the count holds the uses in matematiikka too, so a type may return six times in the school year
module.exports.LESSONS[1] = { ...(module.exports.LESSONS[1] || {}), literacy: require('./sub-lessons.fi-lit-1.js') };
module.exports.typeCap = ((was) => (g, s) => (g === '1' && s === 'literacy' ? 6 : was ? was(g, s) : 0))(module.exports.typeCap);

// (fi-units-lit-2) äidinkieli, 2. luokka: 38 weeks; a type may return four times in the school year
module.exports.LESSONS[2] = { ...(module.exports.LESSONS[2] || {}), literacy: require('./sub-lessons.fi-lit-2.js') };
module.exports.typeCap = ((was) => (g, s) => (g === '2' && s === 'literacy' ? 4 : was ? was(g, s) : 0))(module.exports.typeCap);

// (fi-units-world-1) ympäristöoppi and yhteiskunta, 1. luokka: 38 weeks each; the count holds the uses in the other subjects too
module.exports.LESSONS[1] = { ...(module.exports.LESSONS[1] || {}), ...require('./sub-lessons.fi-world-1.js') };
module.exports.typeCap = ((was) => (g, s) => (g === '1' && s === 'science' ? 6 : g === '1' && s === 'social' ? 8 : was ? was(g, s) : 0))(module.exports.typeCap);
module.exports.capClosing = ((was) => (g, s, e) => (g === '1' && (s === 'science' || s === 'social') ? 5 : was ? was(g, s, e) : 0))(module.exports.capClosing);
// the opening and the end without a sheet, their sheets are spare ones
module.exports.oral = ((was) => (...a) => require('./fi-rings-world-1.js')(...a) || (was ? was(...a) : null))(module.exports.oral);

// (fi-units-world-2) ympäristöoppi and yhteiskunta, 2. luokka: 38 weeks each; the count holds the uses in the other subjects too
module.exports.LESSONS[2] = { ...(module.exports.LESSONS[2] || {}), ...require('./sub-lessons.fi-world-2.js') };
module.exports.typeCap = ((was) => (g, s) => (g === '2' && s === 'science' ? 6 : g === '2' && s === 'social' ? 8 : was ? was(g, s) : 0))(module.exports.typeCap);
module.exports.capClosing = ((was) => (g, s, e) => (g === '2' && (s === 'science' || s === 'social') ? 5 : was ? was(g, s, e) : 0))(module.exports.capClosing);
// the opening and the end without a sheet, their sheets are spare ones
module.exports.oral = ((was) => (...a) => require('./fi-rings-world-2.js')(...a) || (was ? was(...a) : null))(module.exports.oral);

// (fi-units-world-3) ympäristöoppi and yhteiskunta, 3. luokka: 38 weeks each; the count holds the uses in the other subjects too
module.exports.LESSONS[3] = { ...(module.exports.LESSONS[3] || {}), ...require('./sub-lessons.fi-world-3.js') };
module.exports.typeCap = ((was) => (g, s) => (g === '3' && s === 'science' ? 6 : g === '3' && s === 'social' ? 8 : was ? was(g, s) : 0))(module.exports.typeCap);
module.exports.capClosing = ((was) => (g, s, e) => (g === '3' && (s === 'science' || s === 'social') ? 5 : was ? was(g, s, e) : 0))(module.exports.capClosing);
module.exports.capLowerG3 = ((was) => (g, s, e) => (g === '3' && (s === 'science' || s === 'social') ? 6 : was ? was(g, s, e) : 0))(module.exports.capLowerG3);
// the opening and the end without a sheet, their sheets are spare ones
module.exports.oral = ((was) => (...a) => require('./fi-rings-world-3.js')(...a) || (was ? was(...a) : null))(module.exports.oral);

// (fi-units-math-k) matematiikka, esiopetus: 38 weeks; every week names its own sheets in the pool, so no cap (the count holds the sheets of the other areas too); the opening and the end without a sheet
// at the end of the order: the sessions reviewed before keep their pages
module.exports.ORDER = ((o) => { const mine = (x) => x[1] === 'K' && x[2] === 'math'; return [...o.filter((x) => !mine(x)), ...o.filter(mine)]; })(module.exports.ORDER);
module.exports.LESSONS.K = { ...(module.exports.LESSONS.K || {}), math: require('./sub-lessons.fi-math-k.js') };
module.exports.typeCap = ((was) => (g, s) => (g === 'K' && s === 'math' ? 99 : was ? was(g, s) : 0))(module.exports.typeCap);
module.exports.capClosing = ((was) => (g, s, e) => (g === 'K' && s === 'math' ? 99 : was ? was(g, s, e) : 0))(module.exports.capClosing);
// before the numbers 11–20 are taught the easier copy is the sheet for everyone (level 'easy' of assemble.js; read by _lesson-weeks.js)
module.exports.easyFor = ((was) => (g, s, w, type) => (g === 'K' && s === 'math' && require('./fi-rings-math-k.js').EASY[w + ' ' + type]) || (was ? was(g, s, w, type) : null))(module.exports.easyFor);
// the three areas of esiopetus share one store of quiet sheets (no sheet twice in a year): where it runs dry, a spare moment takes a sheet of strokes, a numeral or a queue
module.exports.lastResort = (g, s, kind) => (g === 'K' && (kind === 'morning' || kind === 'closing') ? 'K:pre-writing-strokes K-236 last; K:numeral-formation K-237 from18 last; K:ordinal-position K-320 from20 last' : '');
module.exports.oral = ((was) => (...a) => require('./fi-rings-math-k.js')(...a) || (was ? was(...a) : null))(module.exports.oral);

// (fi-units-lit-k) kieli, esiopetus: 38 weeks and three lessons for any week; every week names its own sheets (sub-pool.fi-lit-k.js), so no cap: the count holds the sheets of the other subjects too
module.exports.LESSONS.K = { ...(module.exports.LESSONS.K || {}), literacy: require('./sub-pool.fi-lit-k.js').LESSONS };
// a new group goes to the end: the lessons of the other groups keep their pages
module.exports.ORDER = ((mine) => [...module.exports.ORDER.filter((x) => !mine(x)), ...module.exports.ORDER.filter(mine)])((x) => x[1] === 'K' && x[2] === 'literacy');
module.exports.typeCap = ((was) => (g, s) => (g === 'K' && s === 'literacy' ? 99 : was ? was(g, s) : 0))(module.exports.typeCap);
module.exports.capClosing = ((was) => (g, s, e) => (g === 'K' && s === 'literacy' ? 99 : was ? was(g, s, e) : 0))(module.exports.capClosing);
// the circle and the end without a sheet (their sheets are spare ones), and half a minute of movement after the first sheet
module.exports.oral = ((was) => (...a) => require('./fi-rings-lit-k.js')(...a) || (was ? was(...a) : null))(module.exports.oral);
module.exports.pause = ((was) => (...a) => require('./fi-rings-lit-k.js').pause(...a) || (was ? was(...a) : null))(module.exports.pause);

// (fi-units-world-k) ympäristö ja luonto and minä ja yhteisö, esiopetus: 38 weeks each; every week names its own sheets (sub-pool.fi-world-k.js)
module.exports.LESSONS.K = { ...(module.exports.LESSONS.K || {}), ...require('./sub-pool.fi-world-k.js').LESSONS };
// a new group goes to the end: the sessions of the other groups keep their pages
module.exports.ORDER = ((mine) => [...module.exports.ORDER.filter((x) => !mine(x)), ...module.exports.ORDER.filter(mine)])((x) => x[1] === 'K' && (x[2] === 'science' || x[2] === 'social'));
module.exports.typeCap = ((was) => (g, s) => (g === 'K' && (s === 'science' || s === 'social') ? 20 : was ? was(g, s) : 0))(module.exports.typeCap);
module.exports.capClosing = ((was) => (g, s, e) => (g === 'K' && (s === 'science' || s === 'social') ? 8 : was ? was(g, s, e) : 0))(module.exports.capClosing);
// the circle and the end without a sheet, their sheets are spare ones
module.exports.oral = ((was) => (...a) => (['science', 'social'].includes(a[1]) ? require('./fi-rings-world-k.js')(...a) : null) || (was ? was(...a) : null))(module.exports.oral);

// (fi-units-lit-3) äidinkieli, 3. luokka: 38 weeks; the count holds the uses in the other subjects too
module.exports.LESSONS[3] = { ...(module.exports.LESSONS[3] || {}), literacy: require('./sub-lessons.fi-lit-3.js') };
// the lessons that were live before keep their pages: every other group of 1. to 3. luokka first, then 3. luokka literacy, then esiopetus
module.exports.ORDER = ((o) => { const late = (x) => (x[1] === 'K' ? 2 : x[1] === '3' && x[2] === 'literacy' ? 1 : 0); return [0, 1, 2].flatMap((n) => o.filter((x) => late(x) === n)); })(module.exports.ORDER);
// three parts with a sheet and one spare one: the descriptions count them so
for (const k of ['week', 'fixed']) module.exports[k] = ((was) => (S, G, ...a) => { const t = was(S, G, ...a); return S.id === 'aik' && G.id === '3' ? { ...t, metaDescription: t.metaDescription.replace(/2 tehtäväarkkia ja \d+ lisäarkkia/, '3 tehtäväarkkia ja lisäarkki') } : t; })(module.exports[k]);
module.exports.typeCap = ((was) => (g, s) => (g === '3' && s === 'literacy' ? 4 : was ? was(g, s) : 0))(module.exports.typeCap);
module.exports.capLowerG3 = ((was) => (g, s, e) => (g === '3' && s === 'literacy' ? (e.kind === 'closing' ? 2 : 3) : was ? was(g, s, e) : 0))(module.exports.capLowerG3);
// the opening without a sheet, its sheet is a spare one
module.exports.oral = ((was) => (...a) => require('./fi-rings-lit-3.js')(...a) || (was ? was(...a) : null))(module.exports.oral);
