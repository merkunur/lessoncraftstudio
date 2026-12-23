/**
 * Everything the French sub lessons (séances de remplacement) decide for themselves (2026-12-21); read by the engines
 * _lesson-defs.js and _lesson-weeks.js. The words: stage-p/platform/TERMS.fr.md. A French remplaçant takes the class for a
 * day, so the hub says that a lesson of maths and one of français of the same week go into one day; a pack is ONE lesson
 * of 45 minutes of one subject. Ids: ma1-debut, fr2-semaine-12; slugs: seance-de-remplacement-mathematiques-cp-semaine-12.
 */
'use strict';
const SUBJECTS = {
  math: { id: 'ma', word: 'mathématiques', short: 'maths', slug: 'mathematiques' },
  literacy: { id: 'fr', word: 'français', short: 'français', slug: 'francais' },
  science: { id: 'sc', word: 'sciences', short: 'sciences', slug: 'sciences' },
  social: { id: 'hg', word: 'histoire, géographie et EMC', short: 'histoire-géo', slug: 'histoire-geographie-emc' },
};
// word: in the title; short: in the search title (GS = grande section); forIt: "pour la grande section", "pour le CP"
const GRADES = {
  K: { id: 'gs', word: 'grande section', short: 'GS', forIt: 'la grande section', slug: 'grande-section' },
  1: { id: '1', word: 'CP', short: 'CP', forIt: 'le CP', slug: 'cp' },
  2: { id: '2', word: 'CE1', short: 'CE1', forIt: 'le CE1', slug: 'ce1' },
  3: { id: '3', word: 'CE2', short: 'CE2', forIt: 'le CE2', slug: 'ce2' },
};
const POSITIONS = {
  early: { word: "début d'année", meta: "en début d'année", slug: 'debut-d-annee' },
  middle: { word: "milieu d'année", meta: "en milieu d'année", slug: 'milieu-d-annee' },
  late: { word: "fin d'année", meta: "en fin d'année", slug: 'fin-d-annee' },
};
/** a search description of 120 to 160 characters: the longest of the texts that fits */
// the grande section, français: two sheets at most, the rest is talk, games and rhymes (fr-units-k, 2026-12-22)
const oralGs = (S, G) => S.id === 'fr' && G.id === 'gs';
// maths, GS to CE2: a counting game, two sheets, a quiet moment (fr-math-gaps, 2026-12-22)
const twoMath = (S) => S.id === 'ma';
// the grande section names its fields with the words of the programme de maternelle (fr-units-world-k, 2026-12-22)
const MAT = { sc: { word: 'explorer le monde', short: 'explorer le monde', slug: 'explorer-le-monde', full: 'pour explorer le monde' }, hg: { word: 'temps, espace et vivre ensemble', short: 'vivre ensemble', slug: 'temps-espace-vivre-ensemble', full: 'sur le temps, l\'espace et le vivre ensemble' } };
const mat = (S, G) => (G.id === 'gs' && MAT[S.id]) || null;
const matTitle = (S, G, tail) => 'Séance de remplacement en grande section : ' + mat(S, G).word + ', ' + tail;
const twoCe2 = (S, G) => S.id === 'fr' && G.word === 'CE2';   // as the CE1: two sheets, a word game before, a quiet moment after (fr-units-3, 2026-12-22)
const twoCe1 = (S, G) => S.id === 'fr' && G.word === 'CE1';   // two sheets, a word game before, a quiet moment after (fr-units-2, 2026-12-22)
// the CP, français: two sheets and two spare ones, the rest is said and played (fr-units-1, 2026-12-22)
const oralCp = (S, G) => S.id === 'fr' && G.id === '1';
const fit = (...texts) => texts.find((t) => t.length <= 160) || texts[texts.length - 1];
module.exports = {
  locale: 'fr', SUBJECTS, GRADES, POSITIONS,
  weekSlug: 'semaine',
  capClosing: (g, s, e) => (g === 'K' && /science|social/.test(s) && /how-to-draw|mazes|turn-a-shape|dot-to-dot/.test(e.point) ? 5 : 0),   // (fr-units-world-k)
  preferFresh: 150, // a type with a page of its own left comes first (fr-math-gaps, 2026-12-22)
  schoolWeeks: 36, // the French school year (calendrier scolaire); a plan may run longer
  slug: (S, G) => 'seance-de-remplacement-' + (mat(S, G) || S).slug + '-' + G.slug,
  week: (S, G, w, n, blocks) => ({
    title: mat(S, G) ? matTitle(S, G, 'semaine ' + w) : 'Séance de remplacement en ' + S.word + ', ' + G.word + ' : semaine ' + w,
    metaTitle: mat(S, G) ? 'Remplacement GS, ' + mat(S, G).short + ' : semaine ' + w : 'Séance de remplacement ' + S.short + ' ' + G.short + ' : semaine ' + w,
    metaDescription: mat(S, G) ? 'Séance de remplacement ' + mat(S, G).full + ' en grande section, semaine ' + w + ' : un jeu, deux fiches, un retour au calme. 45 minutes.' : (blocks || []).some((b) => b.workshop) ? 'Séance de remplacement en maths pour ' + G.forIt + ', semaine ' + w + ' : un jeu de nombres, un atelier sans fiche, une fiche, un retour au calme. 45 minutes.' : twoMath(S) ? fit('Séance de remplacement en mathématiques pour ' + G.forIt + ', semaine ' + w + ' : un jeu de calcul, deux fiches de révision, un retour au calme. Déroulé complet, 45 minutes.', 'Séance de remplacement en maths pour ' + G.forIt + ', semaine ' + w + ' : un jeu de nombres, deux fiches de révision, un retour au calme. 45 minutes.') : twoCe2(S, G) ? 'Séance de remplacement en français pour le CE2, semaine ' + w + ' : un jeu de mots, deux fiches de révision, un retour au calme. Déroulé complet, 45 minutes.' : twoCe1(S, G) ? 'Séance de remplacement en français pour le CE1, semaine ' + w + ' : un jeu de mots, deux fiches de révision, un retour au calme. Déroulé complet, 45 minutes.' : oralGs(S, G) ? 'Séance de remplacement en français pour la grande section, semaine ' + w + ' : jeux de langue, deux ateliers avec fiche, retour au calme. Déroulé complet, 45 minutes.' : oralCp(S, G) ? 'Séance de remplacement en français pour le CP, semaine ' + w + ' : 2 fiches de révision, 2 fiches de réserve et le déroulé pour le remplaçant. 45 minutes.' : fit(...[', sans notion nouvelle.', '.'].map((end) => 'Séance de remplacement en ' + S.word + ' pour ' + G.forIt + ', semaine ' + w + ' : ' + n + ' fiches de révision et le déroulé pour le remplaçant. 45 minutes' + end)),
  }),
  fixed: (S, G, P, n) => ({
    title: mat(S, G) ? matTitle(S, G, P.word) : 'Séance de remplacement en ' + S.word + ', ' + G.word + ' : ' + P.word,
    metaTitle: mat(S, G) ? 'Remplacement GS, ' + mat(S, G).short + ' : ' + P.word : 'Séance de remplacement ' + S.short + ' ' + G.short + ' : ' + P.word,
    metaDescription: mat(S, G) ? 'Séance de remplacement ' + mat(S, G).full + ' en grande section, ' + P.meta + ' : un jeu, deux fiches, un retour au calme. 45 minutes.' : twoMath(S) ? fit('Séance de remplacement en mathématiques pour ' + G.forIt + ' ' + P.meta + ' : un jeu de nombres, deux fiches de révision, un retour au calme. 45 minutes.') : twoCe2(S, G) ? 'Séance de remplacement en français pour le CE2 ' + P.meta + ' : un jeu de mots, deux fiches de révision, un retour au calme. 45 minutes.' : twoCe1(S, G) ? 'Séance de remplacement en français pour le CE1 ' + P.meta + ' : un jeu de mots, deux fiches de révision, un retour au calme. 45 minutes.' : oralGs(S, G) ? 'Séance de remplacement en français pour la grande section ' + P.meta + ' : jeux de langue, deux ateliers avec fiche, retour au calme. 45 minutes.' : oralCp(S, G) ? 'Séance de remplacement en français pour le CP ' + P.meta + ' : 2 fiches de révision, 2 fiches de réserve et le déroulé pour le remplaçant. 45 minutes.' : 'Séance de remplacement en ' + S.word + ' pour ' + G.forIt + ' ' + P.meta + ' : ' + n + ' fiches de révision et le déroulé pour le remplaçant. 45 minutes.',
  }),
  SLOTS: require('./_lesson-slots.js'),
  // the moments without a sheet: the grande section, français (fr-units-k, 2026-12-22)
  oral: (...a) => require('./fr-rings.js')(...a) || require('./fr-rings-2.js')(...a) || require('./fr-rings-3.js')(...a) || require('./fr-rings-math.js')(...a) || require('./fr-rings-world-k.js')(...a),
  // the main workshop without a sheet of four weeks of the grande section, maths (REVIEW-3, 2026-12-22)
  workshop: (...a) => require('./fr-rings-math.js').workshop(...a),
  // The order of the file. 'fixed' = the three times of year (LESSONS below), 'weeks' = the weeks of the plan. A group whose
  // plan, lessons or pool do not exist yet is skipped; a NEW group goes at the END, so the lessons before it keep their pages.
  ORDER: [
    ...['K', '1', '2', '3'].map((g) => ['fixed', g, 'math']), ...['K', '1', '2', '3'].map((g) => ['weeks', g, 'math']),
    // français: after the maths lessons, which keep their pages (fr-units-1, 2026-12-22)
    ...['1', 'K', '2', '3'].flatMap((g) => [['fixed', g, 'literacy'], ['weeks', g, 'literacy']]),
    // explorer le monde, vivre ensemble: at the end, so the lessons before keep their pages (fr-units-world-k, 2026-12-22)
    ...['fixed', 'weeks'].flatMap((x) => [[x, 'K', 'science'], [x, 'K', 'social']]),
  ],
  EXCLUDED: { ...require('./_lesson-excluded.js') },
  // LESSONS[school year][subject][early|middle|late] = [[kind, minutes, teaching point, worksheet type] × 4]; the first block
  // opens the lesson, the last one closes it, 35 to 45 minutes. Every block is review (scripts/sub-plans/position.js). Model:
  // LESSONS in lists/build-sv-defs.js
  LESSONS: {
    K: { science: {
      early: [["morning",10,"P:fire-brigade-kit","K-994"], ["science",15,"K:five-senses","K-355"], ["logic",10,"K:natural-made","K-214"], ["closing",10,"K:turn-a-shape-into-a-picture","K-770"]],
      middle: [["morning",10,"K:what-is-missing","K-768"], ["science",15,"K:what-things-are-for","K-748"], ["logic",10,"K:garden-minibeasts","K-973"], ["closing",10,"P:snow-tracks","K-990"]],
      late: [["morning",10,"P:safe-at-the-water","K-159"], ["science",15,"K:emergency-112","K-970"], ["logic",10,"K:animal-groups-homes","K-209"], ["closing",10,"P:flower-wreath-pattern","K-147"]],
    }, social: {
      early: [["morning",10,"P:my-coat-hook","K-149"], ["social",15,"K:class-rules","K-712"], ["logic",10,"K:put-materials-back","K-871"], ["closing",10,"P:how-many-are-we","K-157"]],
      middle: [["morning",10,"K:dot-to-dot-sequence","K-285"], ["social",15,"K:making-a-new-friend","K-807"], ["logic",10,"K:my-day","K-886"], ["closing",10,"P:bird-table-count","K-150"]],
      late: [["morning",10,"K:spot-the-difference","K-399"], ["social",15,"K:neighborhood-map","K-723"], ["logic",10,"K:road-safety","K-369"], ["closing",10,"K:mazes","K-406"]],
    }, math: {
      early: [['morning', 10, 'K:same-different-visual', 'K-039'], ['math', 15, 'K:count-how-many', 'K-027'], ['numbers', 10, 'K:shape-naming', 'K-368'], ['closing', 10, 'K:mazes', 'K-405']],
      middle: [['morning', 10, 'K:numeral-formation', 'K-237'], ['math', 15, 'K:number-bonds-k', 'K-274'], ['numbers', 10, 'K:compare-groups', 'K-606'], ['closing', 10, 'K:mazes', 'K-413']],
      late: [['morning', 10, 'K:dot-to-dot-sequence', 'K-294'], ['math', 15, 'K:count-on', 'K-444'], ['numbers', 10, 'K:count-sides', 'K-075'], ['closing', 10, 'K:patterns', 'K-049']],
    }, literacy: {
      early: [['morning', 10, 'K:category-sort', 'K-042'], ['phonics', 15, 'K:how-many-words', 'K-911'], ['reading', 10, 'K:voice-that-fits', 'K-930'], ['closing', 10, 'K:pre-writing-strokes', 'K-422']],
      middle: [['morning', 10, 'K:letter-identification', 'K-229'], ['reading', 15, 'K:story-who-where', 'K-742'], ['phonics', 10, 'K:rhyme', 'K-352'], ['closing', 10, 'K:pre-writing-strokes', 'K-424']],
      late: [['morning', 10, 'K:alphabet-order', 'K-223'], ['phonics', 15, 'K:beginning-sounds', 'K-535'], ['reading', 10, 'K:retell-beginning-middle-end', 'K-941'], ['closing', 10, 'K:pre-writing-strokes', 'K-424']],
    } },
    1: { math: {
      early: [['morning', 10, '1:fluency-within-20', 'G1-214'], ['math', 15, 'K:teen-numbers', 'K-448'], ['numbers', 10, 'K:shape-naming', 'K-368'], ['closing', 10, 'K:mazes', 'K-411']],
      middle: [['morning', 10, '1:number-line-placement', 'G1-275'], ['math', 15, '1:fact-families', 'G1-219'], ['numbers', 10, '1:shape-attributes', 'G1-382'], ['closing', 10, '1:make-10', 'G1-427']],
      late: [['morning', 10, '1:mental-math-to-100', 'G1-558'], ['math', 15, '1:coins', 'G1-921'], ['problems', 10, '1:word-problems', 'G1-240'], ['closing', 10, '1:mazes', 'G1-424']],



    }, literacy: { early: [['morning', 10, 'K:count-syllables', 'K-233'], ['phonics', 15, 'K:beginning-sounds', 'K-535'], ['reading', 10, 'K:story-sequencing', 'K-379'], ['closing', 10, 'K:pre-writing-strokes', 'K-247']],
      middle: [['morning', 10, 'K:letter-case', 'K-222'], ['phonics', 15, '1:silent-final-letters', 'G1-058'], ['writing', 10, 'K:spaces-between-words', 'G1-730'], ['closing', 10, 'K:alphabet-order', 'K-309']],
      late: [['morning', 10, 'K:word-picture-match', 'K-225'], ['reading', 15, '1:cloze', 'G1-368'], ['writing', 10, '1:spell-picture-words', 'G1-303'], ['closing', 10, '1:read-and-follow', 'G1-252']],
    } },
    2: { literacy: {
      early: [
        ["morning",10,"1:opposites","G1-336"],
        ["reading",15,"1:story-key-details","G1-739"],
        ["writing",10,"1:agreement-chain","G1-057"],
        ["closing",10,"1:find-the-differences","G1-413"],
      ],
      middle: [
        ["morning",10,"1:alphabetical-order","G1-245"],
        ["reading",15,"2:questions-on-and-between-lines","G2-714"],
        ["writing",10,"2:verb-forms","G2-337"],
        ["closing",10,"1:read-and-follow","G1-409"],
      ],
      late: [
        ["morning",10,"2:root-words","G2-375"],
        ["reading",15,"1:story-or-information","G2-887"],
        ["writing",10,"3:past-tense-verbs","G3-261"],
        ["closing",10,"1:mazes","G1-424"],
      ],
    }, math: {
      early: [['morning', 10, '1:fluency-within-20', 'G1-217'], ['math', 15, '2:expanded-form-digit-value', 'G2-401'], ['numbers', 10, '2:number-line-not-from-zero', 'G2-305'], ['closing', 10, '1:mazes', 'G1-420']],
      middle: [['morning', 10, '1:mental-math-to-100', 'G1-446'], ['math', 15, '2:equal-groups-times', 'G2-210'], ['problems', 10, '2:two-step-word-problems', 'G2-506'], ['closing', 10, '1:find-the-differences', 'G1-413']],
      late: [['morning', 10, '3:times-tables', 'G3-365'], ['math', 15, '2:shopping-money', 'G2-293'], ['numbers', 10, '2:equal-shares-shapes', 'G2-230'], ['closing', 10, '2:grid-coordinates', 'G2-279']],
    } },
    3: { literacy: {
      early: [
        ["morning",10,"2:synonyms","G2-373"],
        ["reading",15,"2:questions-on-and-between-lines","G2-714"],
        ["writing",10,"2:plural-nouns","G2-349"],
        ["closing",10,"3:logic-grids","G3-378"],
      ],
      middle: [
        ["morning",10,"2:digraphs","G2-372"],
        ["reading",15,"3:story-evidence","G3-738"],
        ["writing",10,"3:endings-that-agree","G3-452"],
        ["closing",10,"3:logic-grids","G3-379"],
      ],
      late: [
        ["morning",10,"3:superordinate-words","G3-442"],
        ["reading",15,"3:main-idea-key-details","G3-672"],
        ["writing",10,"3:perfect-tense","G3-656"],
        ["closing",10,"3:two-attribute-sort","G3-353"],
      ],
    }, math: {
      early: [['morning', 10, '3:times-tables', 'G3-358'], ['math', 15, '3:column-regrouping', 'G3-357'], ['numbers', 10, '3:rounding', 'G3-388'], ['closing', 10, '1:mazes', 'G1-422']],
      middle: [['morning', 10, '3:arithmetic-patterns', 'G3-326'], ['math', 15, '3:division-remainder', 'G3-377'], ['numbers', 10, '3:mental-math-hundreds-tens', 'G3-173'], ['closing', 10, '2:find-differences', 'G2-389']],
      late: [['morning', 10, '3:times-tables', 'G3-407'], ['math', 15, '3:perimeter', 'G3-337'], ['numbers', 10, '3:thermometer', 'G3-345'], ['closing', 10, '2:symmetry-complete', 'G1-432']],
    } },
  },
};
