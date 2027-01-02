/**
 * The substitute lessons of a language written by several teams at once (2026-12-28: da, it, es, pt). Until Finnish every team
 * wired its files into <loc>-lessons.js and <loc>-weeks-pools.js by hand, so two teams wrote one file. Here a team writes files of
 * its own and nobody touches a shared one; what does not exist yet is simply not there.
 *
 * A LANE is a class and a group of subjects: math-1 math-2 math-3 lit-1 lit-2 lit-3 world-1 world-2 world-3 math-k lit-k world-k
 * (world = science and social; k = the last year before school). Files of a lane, all optional:
 *
 *   sub-pool.<loc>-<lane>.js      the worksheet types of each phase for the weeks:
 *                                 module.exports = { math: { morning: '1:fluency-within-20 G1-214; …', math: '…', numbers: '…', closing: '…' } };
 *                                 'point type [from<week>] [to<week>] [in:<when>] [once] [last] [pg:<end of the address>]', separated by ';'.
 *                                 in:<month or season> = only in the school weeks of that month or season in the language's own country
 *                                 (in:winter, in:June, in:March+April; scripts/daily/languages.js holds the school year: in Brazil winter is June to
 *                                 August and week 1 is February). A page with snow or a beach takes in:, never from<week> copied from another country.
 *   sub-lessons.<loc>-<lane>.js   the three lessons for any day of a third of the year, and how this lane's weeks are chosen:
 *                                 module.exports = { LESSONS: { math: { early: [[kind, minutes, point, type] × 4], middle: …, late: … } },
 *                                   typeCap: 4, capClosing: 5, capLowerG3: 6, preferFresh: 30, easyFor, lastResort, workshop, keyOf, text };
 *                                 a number, or a function with the arguments _lesson-weeks.js gives it; `text(t, S, G)` may change the three texts
 *                                 of its lessons; beforePlan: true (2026-12-29) lets the three lessons for any day stand while the class has no plan of the year yet
 *                                 (its first unit alone; a plan has at least 3 units): take it out when the plan is placed; late: true puts the lane at the end of the order (its class's other lanes keep their pages).
 *   <loc>-rings-<lane>.js         module.exports = (grade, subject, week or time of year, kind) => what the class does together without a sheet
 *                                 in that phase, or null (its sheet becomes a spare one); module.exports.pause the same for a movement break.
 *   sub-hand.<loc>-<lane>.js      address of a page → the direction it prints, where page-instructions.js cannot read it.
 *   sub-words.<loc>-<lane>.js     { examples: { point: { word: 'why' } }, drawn: { type: ['thing'] }, homographs: ['word'] } for the picture-word
 *                                 rule (picture-words.js; the common words of the language stand in words/<loc>.js).
 *
 * ORDER decides who takes a page first inside a class: math, literacy, science, social. Fill the lanes of a class in that order.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const LANES = ['math-k', 'math-1', 'math-2', 'math-3', 'lit-k', 'lit-1', 'lit-2', 'lit-3', 'world-k', 'world-1', 'world-2', 'world-3'];
const SUBJECT_OF = { math: ['math'], lit: ['literacy'], world: ['science', 'social'] };
const gradeOf = (lane) => lane.split('-')[1].toUpperCase();
const laneOf = (grade, subject) => LANES.find((x) => gradeOf(x) === String(grade) && SUBJECT_OF[x.split('-')[0]].includes(subject));
const own = (name) => (fs.existsSync(path.join(__dirname, name)) ? require('./' + name) : null);

/** <loc>-weeks-pools.js: grade → subject → kind → text */
function pools(loc) {
  const out = {};
  for (const lane of LANES) {
    const P = own('sub-pool.' + loc + '-' + lane + '.js'); if (!P) continue;
    for (const s of Object.keys(P)) if (!SUBJECT_OF[lane.split('-')[0]].includes(s)) throw new Error('sub-pool.' + loc + '-' + lane + '.js: ' + s + ' is not a subject of the lane');
    if (Object.keys(P).length) out[gradeOf(lane)] = { ...(out[gradeOf(lane)] || {}), ...P };
  }
  return out;
}
/** sub-hand.<loc>-*.js: address → printed direction */
const hand = (loc) => Object.assign({}, ...LANES.map((lane) => own('sub-hand.' + loc + '-' + lane + '.js') || {}));

/** sub-words.<loc>-*.js put together */
function words(loc) {
  const out = { examples: {}, drawn: {}, homographs: [] };
  for (const lane of LANES) {
    const W = own('sub-words.' + loc + '-' + lane + '.js') || {};
    for (const [p, w] of Object.entries(W.examples || {})) out.examples[p] = { ...out.examples[p], ...w };
    for (const [t, w] of Object.entries(W.drawn || {})) out.drawn[t] = [...new Set([...(out.drawn[t] || []), ...w])];
    out.homographs.push(...(W.homographs || []));
  }
  return out;
}

/** the longest of the texts that fits, from the first one down */
const fit = (max, texts, what) => { const t = texts.find((x) => x.length <= max); if (!t) throw new Error(what + ': no text of at most ' + max + ' characters: ' + texts[texts.length - 1]); return t; };

/**
 * <loc>-lessons.js: words = { locale, SUBJECTS, GRADES, POSITIONS, weekSlug, slug(S, G), when(G, week), title(S, G, when),
 *   metaTitles(S, G, when, week) → texts, the best first, metaDescriptions(S, G, when, n, week) → texts, the best first (week undefined: a third of the year) }
 */
function language(words) {
  const loc = words.locale, { LANGUAGES } = require('../../daily/languages.js');
  const files = Object.fromEntries(LANES.map((lane) => [lane, { lessons: own('sub-lessons.' + loc + '-' + lane + '.js') || {}, rings: own(loc + '-rings-' + lane + '.js') }]));
  const at = (g, s) => files[laneOf(g, s)] || { lessons: {}, rings: null };
  const hook = (name) => (g, s, ...a) => { const v = at(g, s).lessons[name]; return (typeof v === 'function' ? v(g, s, ...a) : v) || 0; };
  const texts = (S, G, when, n, week) => ({
    title: words.title(S, G, when),
    metaTitle: fit(60, words.metaTitles(S, G, when, week), loc + ' ' + S.id + G.id),
    metaDescription: fit(160, words.metaDescriptions(S, G, when, n, week), loc + ' ' + S.id + G.id),
  });
  const gradeKey = (G) => Object.keys(words.GRADES).find((k) => words.GRADES[k] === G), subjectKey = (S) => Object.keys(words.SUBJECTS).find((k) => words.SUBJECTS[k] === S);
  const said = (t, S, G) => { const f = at(gradeKey(G), subjectKey(S)).lessons.text; return f ? f(t, S, G) : t; };
  const LESSONS = {};
  for (const lane of LANES) for (const [s, L] of Object.entries(files[lane].lessons.LESSONS || {})) (LESSONS[gradeOf(lane)] = LESSONS[gradeOf(lane)] || {})[s] = L;
  const order = ['math', 'literacy', 'science', 'social'].flatMap((s) => ['K', '1', '2', '3'].flatMap((g) => [['fixed', g, s], ['weeks', g, s]]));
  const late = ([, g, s]) => Number(at(g, s).lessons.late || 0);
  return {
    locale: loc, SUBJECTS: words.SUBJECTS, GRADES: words.GRADES, POSITIONS: words.POSITIONS, weekSlug: words.weekSlug, slug: words.slug,
    schoolWeeks: LANGUAGES[loc].year.weeks, weeksFor: hook('schoolWeeks'),   // (2027-01-02) a lane's own number of weeks: the scuola dell'infanzia ends later than the primaria
    week: (S, G, w, n) => said(texts(S, G, words.when(G, w), n, w), S, G),
    fixed: (S, G, P, n) => said(texts(S, G, P.word, n), S, G),
    SLOTS: require('./_lesson-slots.js'), EXCLUDED: { ...require('./_lesson-excluded.js') },
    ORDER: [...order].sort((a, b) => late(a) - late(b)),   // (da-units-world-k 2026-12-29) late: 2 = after the lanes with late: true
    LESSONS,
    typeCap: hook('typeCap'), capClosing: hook('capClosing'), capLowerG3: hook('capLowerG3'), preferFresh: hook('preferFresh'),
    beforePlan: (g, s) => !!at(g, s).lessons.beforePlan,
    easyFor: (...a) => hook('easyFor')(...a) || null, lastResort: (...a) => hook('lastResort')(...a) || '', workshop: (...a) => hook('workshop')(...a) || null,
    keyOf: (subject, e) => { const f = at(String(e.point).split(':')[0], subject).lessons.keyOf; return f ? f(subject, e) : null; },
    oral: (g, s, ...a) => { const r = at(g, s).rings; return (r && r(g, s, ...a)) || null; },
    pause: (g, s, ...a) => { const r = at(g, s).rings; return (r && r.pause && r.pause(g, s, ...a)) || null; },
  };
}
module.exports = { LANES, laneOf, pools, hand, words, language };
