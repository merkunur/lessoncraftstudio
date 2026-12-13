#!/usr/bin/env node
/**
 * The Swedish vikarielektioner of the three times of year, written into frontend/content/sub-plans/defs/sv.json
 * (Daily Teaching System, Part 5.3 in the lesson form; 2026-12-09).
 *
 * A Swedish school searches for ONE lesson for a vikarie ("vikarielektion matematik åk 2", "vikariepärm"), so a
 * Swedish pack has the form 'lesson': one 45-minute lesson of one subject (matematik or svenska) for one school year
 * (förskoleklass, åk 1, åk 2, åk 3) and one time of year (början, mitten and slutet av läsåret), four phases: uppstart
 * (an opening page), genomgång and eget arbete (two pages of work), avslutning (a closing page). Every block is REVIEW
 * by the Swedish units' own placement (scripts/sub-plans/position.js, frontend/content/units/units.sv.json, Lgr22).
 * These 21 lessons make the hub (/sv/sub-plans) what the German hub is: live lessons a teacher can open; the lessons
 * for every week of a plan come after them (lists/build-sv-weeks.js, which also puts the file in its final order).
 *
 * Svenska åk 3 got its three lessons on 2026-12-13 (its plan came 2026-12-10).
 * A plan that does not exist yet (the NO and SO plans on 2026-12-13) has no lessons here; when it
 * comes, add its three lessons and run this file and then lists/build-sv-weeks.js: the new lessons stand AFTER the
 * lessons that exist, so those keep their pages.
 *
 *   node scripts/sub-plans/lists/build-sv-defs.js    (then node scripts/sub-plans/lists/build-sv-weeks.js)
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..', '..');
const OUT = path.join(REPO, 'frontend', 'content', 'sub-plans', 'defs', 'sv.json');
const { planWeeks, refused, packShape } = require('../position.js');
const SUBJECTS = { math: { id: 'ma', word: 'matematik', slug: 'matematik' }, literacy: { id: 'sv', word: 'svenska', slug: 'svenska' } };
const GRADES = { K: { id: 'f', word: 'förskoleklass', slug: 'forskoleklass' }, 1: { id: '1', word: 'åk 1', slug: 'ak-1' }, 2: { id: '2', word: 'åk 2', slug: 'ak-2' }, 3: { id: '3', word: 'åk 3', slug: 'ak-3' } };
const POSITIONS = {
  early: { word: 'början av läsåret', slug: 'borjan-av-lasaret', meta: 'i början av läsåret' },
  middle: { word: 'mitten av läsåret', slug: 'mitten-av-lasaret', meta: 'mitt i läsåret' },
  late: { word: 'slutet av läsåret', slug: 'slutet-av-lasaret', meta: 'i slutet av läsåret' },
};
// [block kind, minutes, teaching point, worksheet type]; the first block opens the lesson (uppstart), the last one
// closes it (avslutning)
const LESSONS = {
  K: {
    math: {
      early: [['morning', 10, 'K:same-different-visual', 'K-039'], ['math', 15, 'K:position-words', 'K-064'], ['numbers', 10, 'K:scene-search', 'K-059'], ['closing', 10, 'K:mazes', 'K-405']],
      middle: [['morning', 10, 'K:numeral-formation', 'K-237'], ['math', 15, 'K:count-out-n', 'K-011'], ['numbers', 10, 'K:subitize', 'K-018'], ['closing', 10, 'K:patterns', 'K-047']],
      late: [['morning', 10, 'K:dot-to-dot-sequence', 'K-294'], ['math', 15, 'K:number-bonds-k', 'K-274'], ['numbers', 10, 'K:count-sides', 'K-075'], ['closing', 10, 'K:spot-the-difference', 'K-399']],
    },
    literacy: {
      early: [['morning', 10, 'K:same-different-visual', 'K-080'], ['phonics', 15, 'K:count-syllables', 'K-233'], ['logic', 10, 'K:shadow-closure', 'K-069'], ['closing', 10, 'K:mazes', 'K-406']],
      middle: [['morning', 10, 'K:pre-writing-strokes', 'K-245'], ['phonics', 15, 'K:beginning-sounds', 'K-228'], ['reading', 10, 'K:category-sort', 'K-235'], ['closing', 10, 'K:shadow-closure', 'K-057']],
      late: [['morning', 10, 'K:letter-identification', 'K-229'], ['phonics', 15, 'K:onset-rime-blend', 'K-729'], ['writing', 10, 'K:word-sentence-tracing', 'K-289'], ['closing', 10, 'K:mazes', 'K-412']],
    },
  },
  1: {
    math: {
      early: [['morning', 10, 'K:count-forward-missing', 'K-019'], ['math', 15, '1:add-within-10-models', 'G1-110'], ['numbers', 10, 'K:compare-groups', 'K-641'], ['closing', 10, 'K:mazes', 'K-411']],
      middle: [['morning', 10, '1:fluency-within-20', 'G1-214'], ['math', 15, '1:number-walls', 'G1-266'], ['problems', 10, '1:word-problems', 'G1-238'], ['closing', 10, '1:make-10', 'G1-427']],
      late: [['morning', 10, '1:fluency-within-20', 'G1-216'], ['math', 15, '1:time-read', 'G1-148'], ['numbers', 10, '1:odd-even-pairs', 'G1-370'], ['closing', 10, '1:patterns-missing', 'G1-155']],
    },
    literacy: {
      early: [['morning', 10, 'K:letter-formation', 'K-238'], ['phonics', 15, '1:letter-sound-intro', 'G1-711'], ['writing', 10, 'K:word-sentence-tracing', 'G1-430'], ['closing', 10, 'K:mazes', 'K-410']],
      middle: [['morning', 10, '1:rhyming', 'G1-309'], ['reading', 15, '1:word-families-syllable-reading', 'G1-330'], ['writing', 10, '1:spell-picture-words', 'G1-259'], ['closing', 10, 'K:spot-the-difference', 'K-399']],
      late: [['morning', 10, 'K:word-sentence-tracing', 'K-284'], ['reading', 15, '1:read-and-follow', 'G1-251'], ['writing', 10, '1:unscramble-sentence', 'G1-249'], ['closing', 10, '1:mazes', 'G1-424']],
    },
  },
  2: {
    math: {
      early: [['morning', 10, '1:fluency-within-20', 'G1-217'], ['math', 15, '1:tens-and-ones', 'G1-563'], ['numbers', 10, '1:compare-order-two-digit', 'G1-137'], ['closing', 10, '1:mazes', 'G1-420']],
      middle: [['morning', 10, '2:skip-count-5-10-100', 'G2-304'], ['math', 15, '2:shopping-money', 'G2-291'], ['problems', 10, '2:two-step-word-problems', 'G2-506'], ['closing', 10, '1:picture-sudoku', 'G1-158']],
      late: [['morning', 10, '3:times-tables', 'G3-364'], ['math', 15, '2:arrays', 'G2-211'], ['numbers', 10, '2:time-5-min-quarter', 'G2-250'], ['closing', 10, '2:symmetry-complete', 'G2-266']],
    },
    literacy: {
      early: [['morning', 10, '1:syllables-split', 'G1-326'], ['phonics', 15, '2:spelling-rules', 'G2-704'], ['writing', 10, '1:unscramble-sentence', 'G1-283'], ['closing', 10, '1:mazes', 'G1-421']],
      middle: [['morning', 10, '2:compound-words', 'G2-330'], ['reading', 15, '2:read-and-answer', 'G2-254'], ['writing', 10, '2:sentence-boundaries', 'G2-274'], ['closing', 10, '1:find-the-differences', 'G1-413']],
      late: [['morning', 10, '2:synonyms', 'G2-358'], ['reading', 15, '2:read-and-answer', 'G2-269'], ['writing', 10, '2:describe-a-picture', 'G2-299'], ['closing', 10, '1:find-the-differences', 'G1-415']],
    },
  },
  3: {
    math: {
      early: [['morning', 10, '3:times-tables', 'G3-364'], ['math', 15, '3:column-regrouping', 'G3-359'], ['problems', 10, '2:two-step-word-problems', 'G2-511'], ['closing', 10, '1:mazes', 'G1-422']],
      middle: [['morning', 10, '3:times-tables', 'G3-367'], ['math', 15, '3:mult-div-relationship', 'G3-311'], ['problems', 10, '3:muldiv-word-problems', 'G3-372'], ['closing', 10, '2:add-sub-within-100-practice', 'G2-393']],
      late: [['morning', 10, '3:times-tables', 'G3-405'], ['math', 15, '3:area-model', 'G3-313'], ['numbers', 10, '3:time-to-minute', 'G3-354'], ['closing', 10, '3:parity-of-sums', 'G3-386']],
    },
    // svenska åk 3 (plan-3-literacy, 2026-12-13)
    literacy: {
      early: [['morning', 10, '2:compound-words', 'G2-330'], ['reading', 15, '3:story-evidence', 'G3-738'], ['writing', 10, '3:story-opening', 'G3-744'], ['closing', 10, '1:find-the-differences', 'G1-413']],
      middle: [['morning', 10, '3:future-tense', 'G3-742'], ['reading', 15, '3:poem-rhyme-simile-repetition', 'G3-755'], ['writing', 10, '3:dialogue-and-description', 'G3-747'], ['closing', 10, '1:find-the-differences', 'G1-414']],
      late: [['morning', 10, '3:commas-in-lists', 'G3-768'], ['reading', 15, '3:maps-diagrams-photos', 'G3-765'], ['writing', 10, '3:write-a-letter-or-invitation', 'G3-779'], ['closing', 10, '1:find-the-differences', 'G1-415']],
    },
  },
};
const readJson = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const points = new Map(readJson(path.join(REPO, 'frontend', 'content', 'teaching-graph', 'points.json')).points.map((p) => [p.id, p]));
const unitsFile = readJson(path.join(REPO, 'frontend', 'content', 'units', 'units.sv.json'));
const weeks = planWeeks(unitsFile);
const before = fs.existsSync(OUT) ? readJson(OUT).packs : [];
const packs = [], problems = [];
for (const grade of Object.keys(GRADES)) for (const subject of Object.keys(SUBJECTS)) {
  const L = (LESSONS[grade] || {})[subject];
  if (!L) continue;
  if (!unitsFile.plans.some((p) => p.id === 'plan-' + grade.toLowerCase() + '-' + subject)) { problems.push(grade + ' ' + subject + ': no plan in units.sv.json'); continue; }
  for (const [position, P] of Object.entries(POSITIONS)) {
    const S = SUBJECTS[subject], G = GRADES[grade], blocks = L[position];
    const id = S.id + G.id + '-' + position;
    for (const [key, , point, type] of blocks) {
      const p = points.get(point);
      if (!p) { problems.push(id + ': no teaching point ' + point); continue; }
      if (!p.types.includes(type)) problems.push(id + ': ' + type + ' is no type of ' + point);
      const no = refused(p, grade, position, weeks);
      if (no) problems.push(id + ' ' + key + ' (' + point + '): ' + no);
    }
    const shape = packShape('lesson', blocks.map(([key, minutes]) => ({ key, minutes })));
    if (shape) problems.push(id + ': ' + shape);
    packs.push({
      id, slug: 'vikarielektion-' + S.slug + '-' + G.slug + '-' + P.slug, status: (before.find((x) => x.id === id) || {}).status || 'live', grade, position, form: 'lesson', subject,
      title: 'Vikarielektion i ' + S.word + ', ' + G.word + ': ' + P.word,
      metaTitle: 'Vikarielektion ' + S.word + ' ' + G.word + ': ' + P.word,
      metaDescription: 'Vikarielektion i ' + S.word + ' för ' + G.word + ' ' + P.meta + ': ' + blocks.length + ' arbetsblad som repeterar det klassen kan, 45 minuter, med lektionsplanering för vikarien.',
      blocks: blocks.map(([key, minutes, point, type]) => ({ key, minutes, point, type })),
    });
  }
}
for (const p of packs) { if (p.metaTitle.length > 60) problems.push(p.id + ': metaTitle has ' + p.metaTitle.length + ' characters'); if (p.metaDescription.length < 120 || p.metaDescription.length > 160) problems.push(p.id + ': the meta description has ' + p.metaDescription.length + ' characters'); }
if (problems.length) { for (const p of problems) console.log('FAIL  ' + p); console.log(problems.length + ' problem(s); nothing written'); process.exit(1); }
const comment = "The sub packs of this language: ONE 45-minute vikarielektion of REVIEW for one subject and one school year, for one time of year (written by scripts/sub-plans/lists/build-sv-defs.js) or for one week of a plan (position 'week', written by scripts/sub-plans/lists/build-sv-weeks.js, which also sets the order of this file). Everything else is filled by scripts/sub-plans/assemble.js. status 'pilot' = noindex, in no sitemap, linked from nowhere.";
// the week lessons stay as they are; lists/build-sv-weeks.js puts the file in its final order
const kept = before.filter((x) => x.position === 'week');
fs.writeFileSync(OUT, JSON.stringify({ $comment: comment, packs: packs.concat(kept) }, null, 1) + '\n');
console.log('sv: ' + packs.length + ' lessons (+ ' + kept.length + ' week lessons kept) → ' + path.relative(REPO, OUT) + '; now run lists/build-sv-weeks.js');
