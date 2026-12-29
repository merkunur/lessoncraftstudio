#!/usr/bin/env node
/**
 * The gates of units and sub packs (Daily Teaching System, Parts 3–5). They read COMMITTED files only, so they run
 * on the server too (deploy.sh). What needs the published catalogue (does every page exist?) is checked where the
 * catalogue table is: scripts/units/assemble.js and scripts/sub-plans/assemble.js with --check, and check-live.js.
 *
 *   node scripts/units/gates.js            exit 1 on any failure
 *   node scripts/units/gates.js --warn     report, exit 0
 *   node scripts/units/gates.js --poison   every gate must FAIL on a file spoiled for it, and pass on the real files
 *
 *   P1  shape      ids and slugs unique and url-safe per language; status pilot | live; title, metadata present;
 *                  meta description 110–170 characters, meta title at most 70
 *   P2  points     every lesson and block names a teaching point of the content graph
 *   P3  no filler  a unit has at least 4 lessons; a lesson at least two real assets (worksheet types, a tool, practice on screen that is not the handed-out page);
 *                  a teacher note says a mistake, gives WORDS (something in quotation marks) and what to watch for;
 *                  no two teaching points share a note (word 3-grams, Jaccard 0.5 or more);
 *                  a lesson hands out no level its definition keeps out (defs/<loc>.json, per type: `noEasy` no level-1
 *                  page, `noHard` no level-3 page; 2026-12-16: the Vorschule lessons whose level 3 asks a five-year-old
 *                  to write words, or whose level 1 does not build)
 *   P4  scripts    a sub pack has at least 5 blocks with reading, writing and math; every block's script has what to
 *                  say (in quotation marks), how to start together and what to do when a child is stuck; a week day's
 *                  script names only things its page shows (scripts/sub-plans/picture-words.js: a picture word of the library
 *                  must be a picture of the page or a word it prints, or an example of the point's rule); the direction a
 *                  block quotes is printed on its page (2026-12-22: the proofs of scripts/sub-plans/page-directions.js, in
 *                  the languages that file holds) and no title, direction or script holds an unfilled {…}
 *   P5  tier truth no visible string says the material is free (the plan's name comes from the pricing catalogue)
 *   P6  strings    every language's ui file holds exactly the keys of the English one
 *   P8  review     a sub pack takes nothing the plans of its grade teach after the pack's time of year (start: the first
 *                  third of the plan's class days; middle: two thirds; a week day: what is taught by the end of its week,
 *                  and no point in the day of the week before; no worksheet family twice in a week day, except a story and
 *                  an informational text; an End-of-the-day type at most 3 times in a grade's week days; in Grade 3 a type of
 *                  a lower grade at most twice in one kind of block),
 *                  the packs of a grade share no page, no page belongs to a holiday or to the list of pages no pack hands out;
 *                  a preschool theme day takes only the points and the pages of its own theme unit (a holiday theme's own
 *                  pages are its theme); a version of a day (half day, single lesson) is blocks of the day in order, its
 *                  minutes add up, at least 30, with a page
 *   P9  pacing     every lesson says the class days it carries by what it holds (scripts/units/pacing.js), a unit its
 *                  days and weeks counted from them, and no unit description names another number of weeks
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..');
const C = path.join(REPO, 'frontend', 'content');
const LOCALES = ['en', 'de', 'fr', 'es', 'pt', 'it', 'nl', 'sv', 'da', 'no', 'fi'];
// P5 exemptions, an auditable list (never a loosened pattern): a lesson whose PAGE teaches a trick that is named with the
// word, where the word is about the ad on the page and never about our material. Only the phrase is taken out before the
// test; any other "free" in the same text still fails. 2026-11-24: G2-607 Ad Detective prints the trick "a free prize" and
// a cereal box with a "FREE TOY" burst (2:ad-detective, NHES 2.2.2).
const FREE_ON_THE_PAGE = { en: { '2:ad-detective': /\bfree (prize|prizes|toy|toys)\b/gi } };
const freeIn = (l, point, s) => { const ex = FREE_ON_THE_PAGE[l] && FREE_ON_THE_PAGE[l][point]; return FREE[l].test(ex ? s.replace(ex, '') : s); };
const NEWER = require('../daily/languages.js');   // (2026-12-28) the rules of da, it, es and pt, one file for every program
const FREE = { en: /\bfree\b/i, de: /\b(kostenlos|gratis|umsonst)\b/i, fr: /\b(gratuit|gratuite|gratuits|gratuites|gratuitement)\b/i, nl: /\b(gratis|kosteloos)\b/i, sv: /\b(gratis|kostnadsfri\w*)\b/i, no: /\b(gratis)\b/i, fi: require('../assessments/lib/lang.js').FREE_FI, ...NEWER.each('free') };
// strings a language may still lack while its teacher has not read them (the page leaves the sentence out where the
// key is missing); empty since the day plan of Part 4.8 was read in German and Swedish
// strings of a product that exists in English only so far: German and Swedish get them with that product
// (slotScreenBook: the readers, whose books exist in English only, 2026-11-22)
// (the preschool theme units, Stage D-4, 2026-11-25: English only so far; German and Swedish get them with their themes)
const ENGLISH_FIRST = new Set(['slotScreenBook', 'subject_theme', 'strand_literacy', 'strand_math', 'strand_science', 'strand_motor', 'weekdays', 'themeWeekTitle', 'themeWeekDay', 'pageOpen', 'noteCheck', 'themeUnitEnd', 'checklistBtn', 'guideChecklist', 'guideChecklistLead', 'themePlanLead', 'themePlanHonest', 'insidePagesTheme', 'themeTeacherLead']);
// the label of a subject that exists in one language only (2026-12-08: German Sachunterricht, one subject that holds
// science, social studies and health): that language's units/ui file has the key, the others never need it
const ONE_LANGUAGE_SUBJECT = { subject_sachunterricht: 'de' };
// units/ui keys a language holds only when its plans need them (2026-12-17): the texts of a plan of further units to
// choose from (German Sachunterricht), and the honest line of a plan longer than a school year (40 weeks)
const CHOICE_KEYS = ['hubChoicePlanLink', 'choicePlanEyebrow', 'choicePlanLead', 'choicePlanHonest', 'choicePlanTableTitle'];
const NEEDED_KEYS = { planHonestOver: (plans) => plans.some((p) => !p.choice && p.subject !== 'theme' && p.weeks > 40) };
// the texts of a planned school year of 40 weeks and of its lessons (2026-12-22, Dutch rekenen first)
const YEAR_KEYS = ['planLeadYear', 'planHonestYear', 'freeStart', 'freeMiddle', 'freeEnd', 'freeSpare', 'factExtra', 'lessonExtra', 'lessonWith', 'lessonHasWith', 'unitEnd_1', 'unitEnd_2', 'unitEnd_4', 'planExtra', 'planStart', 'planPair', 'dayPair'];
for (const k of YEAR_KEYS) NEEDED_KEYS[k] = (plans) => plans.some((p) => p.free);
for (const k of CHOICE_KEYS) NEEDED_KEYS[k] = (plans) => plans.some((p) => p.choice);
// (2026-12-17) a language with a preschool THEME plan needs the theme strings (German had none: its guides stopped at
// themeWeekDay and its theme pages would have shown empty strand labels)
const THEME_KEYS = ['subject_theme', 'strand_literacy', 'strand_math', 'strand_science', 'strand_motor', 'weekdays', 'themeWeekTitle', 'themeWeekDay', 'pageOpen', 'noteCheck', 'themeUnitEnd', 'checklistBtn', 'guideChecklist', 'guideChecklistLead', 'themePlanLead', 'themePlanHonest', 'insidePagesTheme', 'themeTeacherLead'];
for (const k of THEME_KEYS) NEEDED_KEYS[k] = (plans) => plans.some((p) => p.subject === 'theme');
// the sub-plan strings of the week days and the sub binder pages (Part 5.4), which exist in English only so far
// (2026-12-14: the versions of a day, ver…, and the preschool theme days, pk…, block_circle … position_theme)
const SUB_ENGLISH_FIRST = /^(week[A-Z]|hubWeek|binder[A-Z]|block_(social|sprache)$|ver[A-Z]|pk[A-Z]|block_(circle|story|table|movement|art|calm)$|position_theme$|gradeName_[PK123]$|verRing(Title|Page)_K$)/;
// words by which a plan would claim to fill the school year (a plan of ours fills some weeks of it)
const WHOLE_YEAR = { en: /(?<!not a )\b(whole|full|entire|complete)[- ](school[- ])?year\b|\byear[- ]long\b|\b(36|40) weeks\b/i,
  de: /(?<!kein )(?<!keinem )\b(ganze[sn]?|gesamte[sn]?|komplette[sn]?|volle[sn]?) (Schul)?jahr\b|\bfürs ganze Jahr\b|\b(36|38|40) Wochen\b/i,
  // "årsplanering" names the plan of a whole school year: a plan of ours never carries that name (it may say that it
  // goes INTO the teacher's own årsplanering)
  sv: /(?<!inte ett )(?<![\p{L}])(hela|helt) (läsår|läsåret|skolår|skolåret|året)(?![\p{L}])|(?<![\p{L}])(läsårsplanering|helårsplanering)(?![\p{L}])|(?<!din egen )(?<!din )(?<![\p{L}])årsplanering(?![\p{L}])|(?<![0-9])(36|38|40) veckor/iu,
  // French, Dutch, Norwegian (2026-12-21). A plan of theirs may name its own number of weeks («environ 42 semaines»); it never
  // says that it fills the year. "Jaarplanning", "årsplan" and "progression annuelle" name the KIND of plan and stay allowed
  fr: /(?<!pas )(?<!pas pour )(?<![\p{L}])(toute l['’]année|toute une année|(?:l['’]|une )année (?:scolaire )?(?:entière|complète))(?![\p{L}])/iu,
  nl: /(?<!geen )(?<!niet het )(?<![\p{L}])(?:hele?|heel het|volledige?|complete?|compleet) (?:school)?jaar(?![\p{L}])/iu,
  no: /(?<!ikke et )(?<!ikke hele )(?<![\p{L}])(?:hele|helt|fullt|komplett) (?:skoleåret|skoleår|året|år)(?![\p{L}])/iu,
  // Finnish (2026-12-24): "vuosisuunnitelma" names the KIND of plan and stays allowed; "koko lukuvuosi" is the claim, unless "ei" stands before it
  fi: /(?<!(?<!\p{L})(?:ei|eivät)(?: \p{L}+)? )(?<!\p{L})(?:koko|täyde\p{L}*) (?:luku|koulu|toiminta)?vuo(?:si|den|tta|teen|deksi|delle|dessa)(?!\p{L})/iu,
  ...NEWER.each('wholeYear') };
const readJson = (f) => (fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : null);
const QUOTED = /["“„«»”][^"“”„«»]{3,}["”“»«]/;

const { planWeeks, refused, holidayPage, SKIP_PAGE, packShape } = require('../sub-plans/position.js');
const { mismatches: pictureMismatches, LANG: PICTURE_LANG } = require('../sub-plans/picture-words.js');
const { proofOf } = require('../sub-plans/page-directions.js');
const SUB_DIR = path.join(REPO, 'scripts', 'sub-plans');
// (fr-units-world-k, 2026-12-22) the years whose substitute lessons never hand out a copy the class gets in a lesson (fresh-copies.json never: "fr K science")
const NO_LESSON_COPY = new Set(readJson(path.join(SUB_DIR, 'fresh-copies.json')).never || []);
const PACE = require('./pacing.js');
// the week count a description names in words (the three languages that have units), for P9
const WEEK_WORDS = { en: ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'], de: ['', 'eine', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn'], sv: ['', 'en', 'två', 'tre', 'fyra', 'fem', 'sex', 'sju', 'åtta', 'nio', 'tio'],
  // French, Dutch, Norwegian and Finnish descriptions write the number in digits: «sur 4 semaines», "in 3 weken", "over 5 uker", "4 viikon jakso"
  ...Object.fromEntries(['fr', 'nl', 'no', 'fi', ...NEWER.LOCS].map((l) => [l, ['', ...Array.from({ length: 40 }, (_, i) => String(i + 1))]])) };
const WEEK_RE = { en: /\b(?:an?) (one|two|three|four|five|six|seven|eight|nine|ten)-week\b/i, de: /^(eine) Woche\b|^(zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn) Wochen\b/i, sv: /cirka (en) vecka|cirka (två|tre|fyra|fem|sex|sju|åtta|nio|tio) veckor/i, fr: /\bsur (\d+) semaines?\b/i, nl: /\bin (\d+) we(?:ek|ken)\b/i, no: /\bover (\d+) uker?\b/i, fi: /\b(\d+) viiko(?:n|ssa|ksi)(?!\p{L})/iu, ...NEWER.each('week', (w) => w.re) };
// what a language's pages call the sheet everybody gets: a week lesson hands out another page of its type every week, so its
// script never speaks of it as if it knew that page's answers
const PAGE_FOR_ALL = { fr: /fiche (?:commune|pour tous|de tout le monde)/i, nl: /blad voor (?:iedereen|allemaal)/i, no: /ark(?:et)? (?:for|til) alle/i, fi: /ark(?:ki|in|kia|issa|illa|ista) kaikille|kaikille yhtei\p{L}* ark/iu, ...NEWER.each('pageForAll') };
function load() {
  const all = readJson(path.join(C, 'teaching-graph', 'points.json')).points;
  const d = { points: new Set(all.map((p) => p.id)), pointById: new Map(all.map((p) => [p.id, p])), loc: {} };
  // the week days (Part 5.4): the worksheet family of each type, and what each English page shows
  d.subFamily = (readJson(path.join(SUB_DIR, 'type-families.json')) || { types: {} }).types;
  d.subPages = (readJson(path.join(SUB_DIR, 'page-pictures.json')) || { pages: {} }).pages;
  // the pages whose printed text was seen to hold the direction their pack quotes, by language (page-directions.js)
  d.subProofs = Object.fromEntries(Object.entries(readJson(path.join(SUB_DIR, 'page-directions.json')) || {}).filter(([l]) => l !== '$comment').map(([l, x]) => [l, new Set(x.split(' '))]));
  for (const l of LOCALES) {
    const units = readJson(path.join(C, 'units', 'units.' + l + '.json'));
    const packs = readJson(path.join(C, 'sub-plans', 'packs.' + l + '.json'));
    if (!units && !packs) continue;
    // the unit definitions: which levels of a type a lesson keeps out (`noEasy`, `noHard`), by unit id and lesson key
    const defs = readJson(path.join(C, 'units', 'defs', l + '.json'));
    const keepOut = new Map();
    for (const u of (defs && defs.units) || []) for (const x of u.lessons || []) if (x.noEasy || x.noHard) keepOut.set(u.id + ' ' + (x.id || x.point), { noEasy: x.noEasy || [], noHard: x.noHard || [] });
    d.loc[l] = { keepOut, units: units ? units.units : [], plans: units && units.plans ? units.plans : [], packs: packs ? packs.packs : [], uiU: readJson(path.join(C, 'units', 'ui.' + l + '.json')), uiS: readJson(path.join(C, 'sub-plans', 'ui.' + l + '.json')) };
  }
  return d;
}
const grams = (s) => { const w = s.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter(Boolean); const g = new Set(); for (let i = 0; i + 2 < w.length; i++) g.add(w[i] + ' ' + w[i + 1] + ' ' + w[i + 2]); return g; };
const jaccard = (a, b) => { let n = 0; for (const x of a) if (b.has(x)) n++; return n / (a.size + b.size - n || 1); };

function run(d) {
  const fails = [];
  const fail = (g, m) => fails.push(g + '  ' + m);
  for (const [l, L] of Object.entries(d.loc)) {
    for (const [kind, list] of [['unit', L.units], ['pack', L.packs]]) {
      const ids = new Set(), slugs = new Set();
      for (const x of list) {
        const w = l + ' ' + kind + ' ' + x.id;
        if (ids.has(x.id)) fail('P1', w + ': id used twice'); ids.add(x.id);
        if (slugs.has(x.slug)) fail('P1', w + ': slug used twice'); slugs.add(x.slug);
        if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(x.slug || '')) fail('P1', w + ': slug is not url-safe');
        if (!['pilot', 'live'].includes(x.status)) fail('P1', w + ': status "' + x.status + '"');
        if (/\{\w+\}/.test([x.title, x.metaTitle, x.metaDescription].join(' '))) fail('P1', w + ': a placeholder stands unfilled in the title or metadata');
        if (!x.title || !x.metaTitle || !x.metaDescription) fail('P1', w + ': title or metadata missing');
        else {
          if (x.metaTitle.length > 70) fail('P1', w + ': meta title has ' + x.metaTitle.length + ' characters (70 at most)');
          if (x.metaDescription.length < 110 || x.metaDescription.length > 170) fail('P1', w + ': meta description has ' + x.metaDescription.length + ' characters (110 to 170)');
        }
        for (const s of [x.title, x.metaTitle, x.metaDescription]) if (s && FREE[l].test(s)) fail('P5', w + ': "' + s.slice(0, 60) + '" says free');
      }
    }
    // units
    const notes = new Map();
    const lessonKeys = new Map();
    for (const u of L.units) {
      const w = l + ' unit ' + u.id;
      if (u.lessons.length < 4) fail('P3', w + ': ' + u.lessons.length + ' lessons (at least 4)');
      // P9: the days and the weeks are the counted ones
      for (const x of u.lessons) if (x.writeDays != null && (x.writeDays !== 3 || x.paper.length < 2 || String(u.grade) === 'K' || String(u.grade) === 'P')) fail('P9', w + ' lesson ' + x.n + ': claims three days for its writing without two page types from Grade 1 on');
      // an investigation's third session (2026-11-24): only in a content area, from Grade 1 on, for a lesson with a hands-on routine
      for (const x of u.lessons) if (x.investigateDays != null && (x.investigateDays !== 3 || !['science', 'social', 'health', 'sachunterricht'].includes(u.subject) || !x.routine || x.led || String(u.grade) === 'K' || String(u.grade) === 'P')) fail('P9', w + ' lesson ' + x.n + ': claims a third session for an investigation outside a content area, without a hands-on routine or below Grade 1');
      if (u.subject === PACE.THEME_SUBJECT) {
        // a PRESCHOOL THEME (Stage D-4): one or two weeks of five days, every block runs every day and says what it does
        // on each of them, and every block has its line on the observation checklist (the theme's measure: no check)
        if (String(u.grade) !== 'P' || ![1, 2].includes(u.weeks)) fail('P9', w + ': a theme is a preschool unit of one or two weeks (grade ' + u.grade + ', ' + u.weeks + ' weeks)');
        if (u.days !== PACE.themeDays(u.weeks)) fail('P9', w + ': says ' + u.days + ' days, a theme of ' + u.weeks + ' week(s) has ' + PACE.themeDays(u.weeks));
        for (const x of u.lessons) {
          if (x.days !== PACE.themeDays(u.weeks)) fail('P9', w + ' lesson ' + x.n + ': says ' + x.days + ' days, a block of the theme runs ' + PACE.themeDays(u.weeks));
          if (!Array.isArray(x.week) || x.week.length !== PACE.themeDays(u.weeks)) fail('P9', w + ' lesson ' + x.n + ': its week says ' + (x.week || []).length + ' days, not ' + PACE.themeDays(u.weeks));
          if (!x.check || x.check.length > 90) fail('P9', w + ' lesson ' + x.n + ': no line for the observation checklist (90 characters at most)');
        }
      } else {
        for (const x of u.lessons) if (x.days !== PACE.lessonDays(u.grade, x, { loc: l, subject: u.subject })) fail('P9', w + ' lesson ' + x.n + ': says ' + x.days + ' class days, its material carries ' + PACE.lessonDays(u.grade, x, { loc: l, subject: u.subject }));
        // a planned school year (pacing.js, Dutch rekenen 2026-12-22): one role a lesson, one to four days, a pair with a lesson that is taught
        for (const x of u.lessons) if ([x.planDays, x.withLesson, x.extra, x.start].filter((y) => y != null).length > 1 || (x.planDays != null && ![1, 2, 3, 4].includes(x.planDays))) fail('P9', w + ' lesson ' + x.n + ': more than one place in the year, or not one to four days');
        for (const x of u.lessons) if (x.withLesson && !u.lessons.some((y) => y.n === x.withLesson && y.days > 0)) fail('P9', w + ' lesson ' + x.n + ': is taught together with lesson ' + x.withLesson + ', which has no class days');
        if (L.plans.some((p) => p.free && p.units.some((r) => r.id === u.id)) && u.days > Math.max(5, Math.ceil(PACE.sessionsAWeek(u.grade, { loc: l, subject: u.subject }))) * u.weeks) fail('P9', w + ': ' + u.days + ' days do not fit its ' + u.weeks + ' weeks of a planned school year');
        if (u.days !== PACE.unitDays(u.grade, u.lessons, { loc: l, subject: u.subject, endDays: u.endDays })) fail('P9', w + ': says ' + u.days + ' days, its lessons carry ' + PACE.unitDays(u.grade, u.lessons, { loc: l, subject: u.subject }));
        const counted = PACE.unitWeeks(u.grade, u.lessons, { loc: l, subject: u.subject, id: u.id, endDays: u.endDays });
        if (u.weeks !== counted) fail('P9', w + ': says ' + u.weeks + ' weeks, counted ' + counted);
      }
      if (WEEK_RE[l]) { const m = WEEK_RE[l].exec(u.metaDescription || ''); const named = m ? WEEK_WORDS[l].indexOf((m[1] || m[2]).toLowerCase()) : null; if (named != null && named !== u.weeks) fail('P9', w + ': the description names ' + named + ' week(s), the unit takes ' + u.weeks); }
      for (const x of u.lessons) {
        const lw = w + ' lesson ' + x.n;
        if (!d.points.has(x.point)) fail('P2', lw + ': ' + x.point + ' is no teaching point');
        // practice on screen counts when it is an activity, or a page other than the pages handed out on paper
        // a lesson the teacher leads has no page: its routine (what the class does) is an asset, and it must be there
        if (x.led ? x.paper.length > 0 || !x.routine || x.routine.length < 120 : x.paper.length === 0) fail('P3', lw + ': ' + (x.led ? 'a lesson the teacher leads has a routine and no worksheet' : 'no worksheet (only a lesson the teacher leads has none)'));
        const real = x.paper.length + (x.tool ? 1 : 0) + (x.screen && (x.screen.kind === 'activity' || !x.paper.some((r) => r.core === x.screen.slug)) ? 1 : 0) + (x.routine && x.routine.length >= 120 ? 1 : 0);   // a led lesson's routine, or a hands-on routine beside the pages (2026-11-23)
        if (real < 2) fail('P3', lw + ': fewer than two real assets');
        const n = x.note || {};
        if (!n.mistake || n.mistake.length < 60) fail('P3', lw + ': the note names no mistake');
        if (!n.words || !QUOTED.test(n.words)) fail('P3', lw + ': the note gives no words to use (nothing in quotation marks)');
        if (!n.watch || n.watch.length < 40) fail('P3', lw + ': the note does not say what to watch for');
        // (2026-11-25) the routine too: the unit page prints it under "What the class does" (deploy 58 found one there)
        // (2026-11-25, Stage D-4) a preschool theme block's day lines and its checklist line are printed too
        for (const s of [x.title, x.objective, x.routine, n.mistake, n.words, n.watch, x.check, ...(x.week || [])]) if (s && freeIn(l, x.point, s)) fail('P5', lw + ': "' + s.slice(0, 60) + '" says free');
        // a lesson stands once in a language: by its id where it has one (a further lesson on a point), else by its point
        const key = x.id || x.point;
        if (x.id != null && !(typeof x.id === 'string' && x.id.startsWith(x.point + '#'))) fail('P2', lw + ': the lesson id "' + x.id + '" does not begin with its point');
        if (lessonKeys.has(key)) fail('P3', lw + ': ' + key + ' is taught by ' + lessonKeys.get(key) + ' as well (two lessons on one point need two ids, two titles and two notes)');
        lessonKeys.set(key, w + ' lesson ' + x.n);
        const ko = L.keepOut && L.keepOut.get(u.id + ' ' + key);
        if (ko) for (const r of x.paper || []) {
          if (r.easy && ko.noEasy.includes(r.type)) fail('P3', lw + ': hands out a level-1 page of ' + r.type + ' (' + r.easy + '), which its definition keeps out (noEasy)');
          if (r.hard && ko.noHard.includes(r.type)) fail('P3', lw + ': hands out a level-3 page of ' + r.type + ' (' + r.hard + '), which its definition keeps out (noHard)');
        }
        if (n.mistake && !notes.has(key)) notes.set(key, grams([n.mistake, n.words, n.watch].join(' ')));
      }
    }
    const ps = [...notes];
    for (let i = 0; i < ps.length; i++) for (let j = i + 1; j < ps.length; j++) { const s = jaccard(ps[i][1], ps[j][1]); if (s >= 0.5) fail('P3', l + ': the notes of ' + ps[i][0] + ' and ' + ps[j][0] + ' are nearly the same (' + s.toFixed(2) + ')'); }
    // year plans (scope and sequence): P7
    const unitSlugs = new Set(L.units.map((u) => u.slug));
    const inPlan = new Map();
    const planIds = new Set(), planSlugs = new Set();
    for (const p of L.plans) {
      const w = l + ' plan ' + p.id;
      if (planIds.has(p.id)) fail('P7', w + ': id used twice'); planIds.add(p.id);
      if (planSlugs.has(p.slug) || unitSlugs.has(p.slug)) fail('P7', w + ': its slug is the slug of another page'); planSlugs.add(p.slug);
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(p.slug || '')) fail('P7', w + ': slug is not url-safe');
      if (!/^plan-[a-z0-9]+(?:-[a-z0-9]+)*$/.test(p.id || '')) fail('P7', w + ': id is not "plan-…" in lower-case letters, digits and hyphens (it names a Teacher-only file)');
      if (!p.title || !p.metaTitle || !p.metaDescription) fail('P7', w + ': title or metadata missing');
      else {
        if (p.metaTitle.length > 70) fail('P7', w + ': meta title has ' + p.metaTitle.length + ' characters (70 at most)');
        if (p.metaDescription.length < 110 || p.metaDescription.length > 170) fail('P7', w + ': meta description has ' + p.metaDescription.length + ' characters (110 to 170)');
      }
      for (const t of [p.title, p.metaTitle, p.metaDescription]) {
        if (t && FREE[l].test(t)) fail('P5', w + ': "' + t.slice(0, 60) + '" says free');
        // a plan says how many weeks its lessons take; it never claims the school year
        if (t && WHOLE_YEAR[l] && WHOLE_YEAR[l].test(t)) fail('P7', w + ': "' + t.slice(0, 60) + '" claims a whole school year');
      }
      if (p.units.length < 3) fail('P7', w + ': ' + p.units.length + ' units (at least 3)');
      let week = 0, lastFrom = 0;
      // social studies (two sessions a week) shares the half week where one unit ends and the next begins: its rows are
      // counted from the sessions (scripts/units/assemble.js, 2026-11-24); every other plan counts whole-unit weeks
      const shared = p.subject === 'social' || p.subject === 'sachunterricht';   // German Sachunterricht: three sessions a week (assemble.js)
      const spw = PACE.sessionsAWeek(p.grade, { loc: l, subject: p.subject });
      let sessions = 0;
      for (const r of p.units) {
        const u = L.units.find((x) => x.id === r.id);
        if (!u) { fail('P7', w + ': ' + r.id + ' is no unit'); continue; }
        if (u.grade !== p.grade || u.subject !== p.subject) fail('P7', w + ': ' + r.id + ' is a unit of another grade or subject');
        if (inPlan.has(r.id)) fail('P7', w + ': ' + r.id + ' is in two plans'); inPlan.set(r.id, p.id);
        if (r.slug !== u.slug || r.title !== u.title || r.weeks !== u.weeks || r.lessons.join('|') !== u.lessons.map((x) => x.title).join('|')) fail('P7', w + ': the row of ' + r.id + ' is not what the unit says');
        // units that run side by side name their weeks (pacing.js CALENDAR): in order of their first week, no week without a unit
        const cal = PACE.CALENDAR[r.id];
        if (cal && (r.from > week + 1 || r.from < lastFrom)) fail('P7', w + ': the calendar of ' + r.id + ' leaves a week empty or goes back');
        lastFrom = r.from;
        const from = cal ? cal[0] : p.free ? PACE.startWeek(p.free, week, r.weeks) : shared ? Math.floor(sessions / spw) + 1 : week + 1;
        const to = cal ? cal[1] : p.free ? from + r.weeks - 1 : shared ? Math.ceil((sessions + u.days) / spw) : week + r.weeks;
        if (r.from !== from || r.to !== to) fail('P7', w + ': the weeks of ' + r.id + ' do not follow the unit before it');
        sessions += u.days;
        week = cal ? Math.max(week, r.to) : r.to;
        if (p.status === 'live' && u.status !== 'live') fail('P7', w + ': the plan is live and its unit ' + r.id + ' is not');
      }
      // a planned school year: its free weeks are named weeks, every week is a unit's or free, and a year has at most 40
      if (p.free) {
        for (const f of p.free) week = Math.max(week, f.week);
        const taken = new Set(p.free.map((f) => f.week)); for (const r of p.units) for (let n = r.from; n <= r.to; n++) taken.add(n);
        if (p.free.some((f) => !['start', 'middle', 'end', 'spare'].includes(f.what)) || ['start', 'middle', 'end'].some((k) => p.free.filter((f) => f.what === k).length !== 1)) fail('P7', w + ': its free weeks are not one start, one middle, one end and spare weeks');
        if (taken.size !== week) fail('P7', w + ': a week of the year has neither a unit nor a name');
        if (week > 40) fail('P7', w + ': ' + week + ' weeks, and a school year has 40');
      }
      if (p.weeks !== week) fail('P7', w + ': ' + p.weeks + ' weeks, its units add up to ' + week);
      // every unit of the grade and subject stands in a plan of that grade and subject (this one, or its plan of further
      // units to choose from, choice: true)
      for (const u of L.units) if (u.grade === p.grade && u.subject === p.subject && !L.plans.some((q) => q.grade === p.grade && q.subject === p.subject && q.units.some((r) => r.id === u.id))) fail('P7', w + ': the unit ' + u.id + ' of this grade and subject is missing');
    }
    // sub packs: a day of review takes nothing the plans of its grade teach after the pack's time of year (P8), and a
    // grade's packs share no page (a teacher who is out twice gets a second day, not the same pages)
    const weeks = planWeeks({ units: L.units, plans: L.plans });
    const typeOf = new Map(), handed = new Map();
    if ([...NO_LESSON_COPY].some((x) => x.startsWith(l + ' '))) for (const u of L.units) for (const x of u.lessons || []) for (const slug of [...(x.paper || []).flatMap((y) => [y.core, y.easy, y.hard]), (x.exit || {}).slug, (x.screen || {}).slug]) if (slug && !handed.has(u.grade + ' ' + slug)) handed.set(u.grade + ' ' + slug, u.id + ' lesson ' + x.n);
    for (const p of L.packs) {
      const w = l + ' pack ' + p.id;
      // a preschool theme day (2026-12-14) reviews its own theme unit: its points and its pages
      const unit = p.position === 'theme' ? L.units.find((u) => u.id === p.unit) || null : null;
      const unitPages = new Set(unit ? unit.lessons.flatMap((x) => (x.paper || []).map((y) => y.core)) : []);
      for (const b of p.blocks) {
        const pt = d.pointById.get(b.point);
        // a week day (Part 5.4) reviews what its grade's plans teach by the END of its week
        const no = pt ? refused(pt, p.grade, p.position, weeks, p.week, unit) : p.position === 'theme' && !unit ? 'a theme day without its theme unit' : null;
        if (no) fail('P8', w + ' block ' + b.key + ' (' + b.point + '): ' + no);
        if (p.position === 'theme' && b.core && !unitPages.has(b.core)) fail('P8', w + ' block ' + b.key + ': the page ' + b.core + ' is not a page of the theme unit ' + p.unit);
        for (const slug of [b.core, b.easy, b.hard].filter(Boolean)) {
          const k = p.grade + ' ' + slug;
          if (NO_LESSON_COPY.has(l + ' ' + p.grade + ' ' + p.subject) && handed.has(k)) fail('P8', w + ' block ' + b.key + ': the page ' + slug + ' is the copy the class gets in ' + handed.get(k));
          if (holidayPage(l, slug) && !(p.position === 'theme' && unitPages.has(slug))) fail('P8', w + ' block ' + b.key + ': the page ' + slug + ' belongs to a holiday');
          if (SKIP_PAGE.has(slug)) fail('P8', w + ' block ' + b.key + ': the page ' + slug + ' is on the list of pages no pack hands out (scripts/sub-plans/skip-pages.json)');
          if (typeOf.has(k)) fail('P8', w + ' block ' + b.key + ': the page ' + slug + ' is also in pack ' + typeOf.get(k) + ' of the same grade'); else typeOf.set(k, p.id);
        }
      }
      // the week days of a grade (Part 5.4): no point in two neighbouring weeks (of one subject, where a pack has one)
      if (p.week) { const prev = L.packs.find((x) => x.grade === p.grade && x.week === p.week - 1 && (x.subject || '') === (p.subject || ''));   /* a German lesson: the lesson of the same subject (Stage F-5) */ if (prev) for (const b of p.blocks) if (prev.blocks.some((x) => x.point === b.point)) fail('P8', w + ' block ' + b.key + ' (' + b.point + '): the point is also in week ' + prev.week + ' of the grade'); }
      // ... and no worksheet family twice in one week day; two reading pages only when one is a story and one an
      // informational text (review of Part 5.4: two mental-math pages, two spot-the-difference puzzles in one day)
      if (p.week) p.blocks.forEach((b, i) => {
        const a = d.subFamily[b.type];
        if (!a) { fail('P8', w + ' block ' + b.key + ': ' + b.type + ' has no family in scripts/sub-plans/type-families.json'); return; }
        for (const c of p.blocks.slice(0, i)) {
          const o = d.subFamily[c.type];
          const shared = o && [a.family, a.topic].filter(Boolean).find((k) => [o.family, o.topic].includes(k));
          if (!shared) continue;
          if (a.family === 'reading-comprehension' && o.family === a.family && [a.kind, o.kind].sort().join() === 'info,story') continue;
          fail('P8', w + ' blocks ' + c.key + ' and ' + b.key + ': two pages of the worksheet family ' + shared + ' in one day');
        }
      });
      const shape = packShape(p.form, p.blocks);
      if (shape) fail('P4', w + ': ' + shape);
      for (const b of p.blocks) {
        const bw = w + ' block ' + b.key;
        // a block of a preschool day that the guest teacher leads without a page (a story, a movement game) has no point
        if (!(p.form === 'preschool' && !b.point && !b.core) && !d.points.has(b.point)) fail('P2', bw + ': ' + b.point + ' is no teaching point');
        const s = b.script || {};
        if (!s.say || !QUOTED.test(s.say)) fail('P4', bw + ': the script does not give what to say (nothing in quotation marks)');
        if (!s.first || s.first.length < 40) fail('P4', bw + ': the script does not say how to start together');
        if (!s.stuck || s.stuck.length < 40) fail('P4', bw + ': the script does not say what to do when a child is stuck');
        for (const t of [b.title, b.instruction, b.together, s.say, s.first, s.stuck]) if (/[{}]/.test(t || '')) fail('P4', bw + ': an unfilled place in "' + t.slice(0, 80) + '"');
        if (/LessonCraftStudio/.test([b.title, b.instruction].join(' '))) fail('P4', bw + ': the foot line of the page stands in the direction');   // (2026-12-25: 8 fi, 10 nl)
        if (b.core && d.subProofs[l] && !d.subProofs[l].has(proofOf(l, b.core, b.instruction))) fail('P4', bw + ': the page ' + b.core + ' was not seen to print "' + String(b.instruction).slice(0, 80) + '" (scripts/sub-plans/page-directions.js --loc=' + l + ' says how to put it right)');
        for (const t of [s.say, s.first, s.stuck]) if (t && FREE[l].test(t)) fail('P5', bw + ': "' + t.slice(0, 60) + '" says free');
        if (L.uiS && !L.uiS['block_' + b.key]) fail('P6', bw + ': the ui file has no name for this kind of block');
      }
      // the versions of a day (half days, single lessons; scripts/sub-plans/versions.js): blocks of the day in its
      // order, minutes that add up (with a lesson's opening and closing), at least 30, at least one page, and a name
      for (const v of p.versions || []) {
        const vw = w + ' version ' + v.id;
        const ok = Array.isArray(v.blocks) && v.blocks.length && v.blocks.every((i, j) => Number.isInteger(i) && i >= 0 && i < p.blocks.length && (j === 0 || i > v.blocks[j - 1]));
        if (!ok) { fail('P4', vw + ': its blocks are not blocks of the day in order'); continue; }
        const m = v.blocks.reduce((n, i) => n + p.blocks[i].minutes, 0) + (v.open || 0) + (v.close || 0);
        if (m !== v.minutes) fail('P4', vw + ': says ' + v.minutes + ' minutes, its blocks add up to ' + m);
        if (v.minutes < 30 || !v.blocks.some((i) => p.blocks[i].core)) fail('P4', vw + ': under 30 minutes or without a page');
        if (L.uiS && !L.uiS['verLabel_' + v.id]) fail('P6', vw + ': the ui file has no name for this version');
      }
    }
    // the week days across the year (review of Part 5.4): an End-of-the-day type at most 3 times in a grade; in Grade 3
    // a type of a lower grade at most twice in one kind of block
    const useOf = new Map();
    for (const p of L.packs.filter((x) => x.week)) for (const b of p.blocks) {
      // a spare page (the class ends together, the page is for who finishes early; the Swedish NO and SO lessons, four
      // lessons a week in a grade, 2026-12-22): at most 5, counted with the closings of the other lessons
      if (b.key === 'closing') { const k = p.grade + ' closing ' + b.type, own = k + ' own'; useOf.set(k, (useOf.get(k) || 0) + 1); if (!b.spare) useOf.set(own, (useOf.get(own) || 0) + 1); if (b.spare ? useOf.get(k) === 6 : useOf.get(own) === 4) fail('P8', l + ' grade ' + p.grade + ': the End-of-the-day type ' + b.type + ' in more than ' + (b.spare ? 5 : 3) + ' week days'); }
      if (String(p.grade) === '3' && !/^G3-/.test(b.type)) { const k = 'low 3 ' + b.key + ' ' + b.type, max = b.spare ? 5 : l === 'sv' && ['science', 'social'].includes(p.subject) ? 3 : 2; useOf.set(k, (useOf.get(k) || 0) + 1); if (useOf.get(k) === max + 1) fail('P8', l + ' grade 3: the lower-grade type ' + b.type + ' in more than ' + max + ' ' + b.key + ' blocks'); }
    }
    // a week day's script names only things its page shows (scripts/sub-plans/picture-words.js)
    // ... and gives no answers of another page: "the page for everyone" is a page of the 24 days (Part 5.2)
    for (const p of L.packs.filter((x) => x.week)) for (const b of p.blocks) if (/page for everyone/i.test([b.script.say, b.script.first, b.script.stuck].join(' '))) fail('P4', l + ' pack ' + p.id + ' block ' + b.key + ': the script speaks of "the page for everyone", a page of another day');
    // ... in German too (Stage F-5): a German week lesson hands out another page than the 18 lessons, so its script gives
    // no answers "zur Kontrolle auf dem Blatt für alle" (the 18 lessons' scripts print the answers of their one page)
    if (l === 'de') for (const p of L.packs.filter((x) => x.week)) for (const b of p.blocks) if (/Blatt für alle/i.test([b.script.say, b.script.first, b.script.stuck].join(' '))) fail('P4', l + ' pack ' + p.id + ' block ' + b.key + ': the script gives the answers of "the page for everyone", another page');
    // ... and in Swedish (Stage F, 2026-12-09): a Swedish lesson hands out another page of its type every week, so its
    // script never speaks of "bladet för alla" as if it knew that page's answers
    if (l === 'sv') for (const p of L.packs.filter((x) => x.week)) for (const b of p.blocks) if (/blad(et)? för alla/i.test([b.script.say, b.script.first, b.script.stuck].join(' '))) fail('P4', l + ' pack ' + p.id + ' block ' + b.key + ': the script speaks of "bladet för alla" as if it knew that page');
    // ... and in every other language whose packs are lessons (French, Dutch, Norwegian, 2026-12-21)
    if (PAGE_FOR_ALL[l]) for (const p of L.packs.filter((x) => x.week)) for (const b of p.blocks) if (PAGE_FOR_ALL[l].test([b.script.say, b.script.first, b.script.stuck].join(' '))) fail('P4', l + ' pack ' + p.id + ' block ' + b.key + ': the script speaks of the page for everyone as if it knew that page');
    if (L.packs.some((x) => x.week) && !PICTURE_LANG[l]) fail('P4', l + ': week lessons and no picture-word lists (scripts/sub-plans/words/' + l + '.js)');
    else for (const m of pictureMismatches(L.packs, d.subPages, l)) fail('P4', l + ' pack ' + m.pack + ' block ' + m.block + ' (' + m.point + ', ' + m.core + '): the script names "' + m.word + '", which the page does not show');
    // the pages' own strings
    for (const [name, ui, base] of [['units/ui', L.uiU, d.loc.en && d.loc.en.uiU], ['sub-plans/ui', L.uiS, d.loc.en && d.loc.en.uiS]]) {
      if (!ui) { if ((name === 'units/ui' ? L.units : L.packs).length) fail('P6', l + ': no ' + name + ' file'); continue; }
      // a language with week packs has every string the week pages, the hub's weeks and the binder show (2026-12-21)
      if (name === 'sub-plans/ui' && l !== 'en' && L.packs.some((x) => x.week)) for (const k of Object.keys((d.loc.sv && d.loc.sv.uiS) || {})) if ((/^(week[A-Z]|hubWeek(?!sSubject))/.test(k) || (ui.binderBtn && /^binder[A-Z]/.test(k))) && !ui[k]) fail('P6', l + ' sub-plans/ui: no "' + k + '", which its week lessons show');
      if (name === 'units/ui') for (const [k, needed] of Object.entries(NEEDED_KEYS)) if (needed(L.plans || []) && !ui[k]) fail('P6', l + ' units/ui: its plans need "' + k + '"');
      for (const [k, v] of Object.entries(ui)) { if (typeof v !== 'string' || !v.trim()) fail('P6', l + ' ' + name + ': "' + k + '" is empty'); else if (FREE[l].test(v)) fail('P5', l + ' ' + name + ': "' + k + '" says free'); }
      if (base && l !== 'en') { const keys = (o) => Object.keys(o).filter((k) => !ENGLISH_FIRST.has(k) && !(name === 'sub-plans/ui' && /^block_[a-z]+_(science|social)_[PK123]$/.test(k)) && !(name === 'units/ui' && /_[PK]$/.test(k) && (o[k.slice(0, -2)] || /^guideColStandards_[PK]$/.test(k) || k === 'gradeName_K' || k === 'gradeName_P')) && !(name === 'units/ui' && /^gradeName_[123]$/.test(k)) && !(name === 'units/ui' && k === 'guideChecklistCols') && !(name === 'units/ui' && /^(unitEnd|planHonest)_K$/.test(k) && NEWER.LOCS.includes(l)) && !(name === 'units/ui' && k === 'unitEnd_K' && (l === 'fr' || l === 'nl')) && !(name === 'units/ui' && l === 'fr' && /^subject_(science|social)_K$/.test(k)) && !(name === 'units/ui' && k === 'planHonest_K' && l === 'nl') &&!(name === 'units/ui' && ONE_LANGUAGE_SUBJECT[k] === l) && !(name === 'units/ui' && NEEDED_KEYS[k]) && !(name === 'units/ui' && /^(hubChoicePlanLink|choicePlan[A-Za-z]+|planHonestOver)_(P|K|[1-3])$/.test(k)) && !(name === 'sub-plans/ui' && /_K$/.test(k) && (l === 'de' || l === 'sv' || l === 'nl' || l === 'no' || l === 'fr' || l === 'fi' || NEWER.LOCS.includes(l)) && o[k.slice(0, -2)]) && !(name === 'sub-plans/ui' && /_K_math$/.test(k) && l === 'no' && o[k.slice(0, -7)]) && !(name === 'sub-plans/ui' && SUB_ENGLISH_FIRST.test(k))).sort().join('|'); const a = keys(base), b = keys(ui); if (a !== b) fail('P6', l + ' ' + name + ': its keys are not the keys of the English file'); }
    }
  }
  return fails;
}

const clone = (x) => JSON.parse(JSON.stringify(x));
// (2026-12-21) the rules of French, Dutch and Norwegian, each proved in its own words. They have no lessons at first, so a
// Swedish week lesson lends its pages, with a clean script of the language; that clean lesson must pass P4 and P5 (WORD_CLEAN)
const WORD_LESSON = {
  fr: { say: '« Regardez votre fiche : voici la première ligne. »', first: 'Faites la première ligne au tableau avec toute la classe, puis laissez les élèves continuer.', stuck: 'Montrez encore une fois la première ligne et faites la suivante avec l\'élève.', picture: ' Montrez le morse.', all: ' Les réponses de la fiche pour tous : 3 et 4.', free: ' La fiche est gratuite.', year: ' pour toute l\'année', weeks: ' sur 19 semaines' },
  nl: { say: '„Kijk naar je blad: dit is de eerste regel.”', first: 'Maak de eerste regel samen op het bord en laat de kinderen daarna zelf verdergaan.', stuck: 'Laat de eerste regel nog een keer zien en maak de volgende samen met het kind.', picture: ' Wijs de walrus aan.', all: ' De antwoorden van het blad voor iedereen: 3 en 4.', free: ' Het blad is gratis.', year: ' voor het hele schooljaar', weeks: ' in 19 weken' },
  no: { say: '«Se på arket ditt: Her er den første linja.»', first: 'Gjør den første linja på tavla sammen med klassen, og la elevene fortsette på egen hånd.', stuck: 'Vis den første linja en gang til, og gjør den neste sammen med eleven.', picture: ' Pek på hvalrossen, en hvalross.', all: ' Svarene på arket for alle: 3 og 4.', free: ' Arket er gratis.', year: ' for hele skoleåret', weeks: ' over 19 uker' },
  fi: { say: '”Katsokaa arkkianne: tässä on ensimmäinen rivi.”', first: 'Tehkää ensimmäinen rivi taululla yhdessä, ja anna oppilaiden sitten jatkaa itse.', stuck: 'Näytä ensimmäinen rivi vielä kerran, ja tee seuraava yhdessä oppilaan kanssa.', picture: ' Osoita mursua.', all: ' Kaikille yhteisen arkin vastaukset: 3 ja 4.', free: ' Arkki on ilmainen.', year: ' koko lukuvuodeksi', weeks: ' 19 viikon jakso' },
  ...NEWER.each('poison'),
};
const lend = (d, l) => { const p = clone(d.loc.sv.packs.filter((x) => x.week).find((x) => x.blocks.every((b) => !((d.subPages[b.core] || { pictures: ['walrus'] }).pictures.includes('walrus'))))); const W = WORD_LESSON[l]; p.id = 'lent-' + l; for (const b of p.blocks) b.script = { say: W.say, first: W.first, stuck: W.stuck }; if (d.subProofs[l]) for (const b of p.blocks) d.subProofs[l].add(proofOf(l, b.core, b.instruction)); d.loc[l].packs = [p]; return p; };
const WORD_LOCS = Object.keys(WORD_LESSON);
// a language whose units are not placed yet (Finnish, 2026-12-24): a Swedish unit and plan stand in for the two poisons below
const own = (d, l, key) => { if (!d.loc[l][key].length) d.loc[l][key] = [clone(d.loc.sv[key][0])]; return d.loc[l][key][0]; };
const WORD_CLEAN = WORD_LOCS.map((l) => [l + ': a clean lesson of its own words', (d) => { lend(d, l); }, (f) => new RegExp('^P[456]  ' + l + ' (pack lent-|sub-plans/ui)').test(f)]);
const WORD_POISONS = WORD_LOCS.flatMap((l) => [
  [l + ': a script that names a picture its page does not show', 'P4', (d) => { lend(d, l).blocks[1].script.stuck += WORD_LESSON[l].picture; }],
  [l + ': a script with the answers of the page for everyone', 'P4', (d) => { lend(d, l).blocks[1].script.stuck += WORD_LESSON[l].all; }],
  [l + ': a script that says free', 'P5', (d) => { lend(d, l).blocks[1].script.stuck += WORD_LESSON[l].free; }],
  [l + ': a string of the sub-plan pages that says free', 'P5', (d) => { d.loc[l].uiS.hubLead += WORD_LESSON[l].free; }],
  [l + ': a missing string of the sub-plan pages', 'P6', (d) => { delete d.loc[l].uiS.pdfIntro; }],
  [l + ': a missing string of the week lessons', 'P6', (d) => { lend(d, l); delete d.loc[l].uiS.weekFact; }],
  [l + ': a year plan that claims the whole year', 'P7', (d) => { own(d, l, 'plans').metaTitle += WORD_LESSON[l].year; }],
  [l + ': a description that names another length', 'P9', (d) => { const u = own(d, l, 'units'); u.metaDescription = u.metaDescription.replace(WEEK_RE[l], '') + WORD_LESSON[l].weeks; }],
]);
const POISONS = [
  ['two units with one slug', 'P1', (d) => { const u = clone(d.loc.en.units[0]); u.id += '-b'; d.loc.en.units.push(u); }],
  ['a placeholder that nobody filled', 'P1', (d) => { d.loc.en.units[0].metaDescription = '{L} lessons. ' + d.loc.en.units[0].metaDescription.slice(0, 140); }],
  ['a meta description of 60 characters', 'P1', (d) => { d.loc.en.units[0].metaDescription = 'A unit about adding and subtracting for the first grade here.'; }],
  ['a lesson on a teaching point that does not exist', 'P2', (d) => { d.loc.en.units[0].lessons[0].point = '9:nothing'; }],
  ['a block on a teaching point that does not exist', 'P2', (d) => { d.loc.en.packs[0].blocks[0].point = '9:nothing'; }],
  ['a unit of three lessons', 'P3', (d) => { d.loc.en.units[0].lessons.length = 3; }],
  ['a second lesson on a point without an id of its own', 'P3', (d) => { const u = d.loc.en.units[0]; const c = clone(u.lessons[0]); c.n = u.lessons.length + 1; u.lessons.push(c); }],
  ['a lesson id that does not belong to its point', 'P2', (d) => { d.loc.en.units[0].lessons[0].id = '9:other#again'; }],
  ['a lesson that claims a third day without the material', 'P9', (d) => { const x = d.loc.en.units.flatMap((u) => u.lessons).find((y) => y.days === 2); x.days = 3; }],
  ['a math lesson that claims a third session for an investigation', 'P9', (d) => { const x = d.loc.en.units.filter((u) => u.subject === 'math' && u.grade !== 'K').flatMap((u) => u.lessons).find((y) => y.days === 2); x.investigateDays = 3; x.days = 3; }],
  ['an investigation lesson whose routine is gone', 'P9', (d) => { const x = d.loc.en.units.flatMap((u) => u.lessons).find((y) => y.investigateDays === 3); delete x.routine; }],
  ['a lesson with one page that claims three days for its writing', 'P9', (d) => { const x = d.loc.en.units.flatMap((u) => u.lessons).find((y) => y.days === 2 && y.paper.length === 1); x.writeDays = 3; x.days = 3; }],
  ['a unit that says two weeks', 'P9', (d) => { const u = d.loc.en.units.find((y) => y.weeks > 2); u.weeks = 2; }],
  // the preschool theme units (Stage D-4, 2026-11-25)
  ['a theme block without its checklist line', 'P9', (d) => { delete d.loc.en.units.find((u) => u.subject === 'theme').lessons[0].check; }],
  ['a theme block whose week lost a day', 'P9', (d) => { const x = d.loc.en.units.find((u) => u.subject === 'theme').lessons[1]; x.week = x.week.slice(1); }],
  ['a theme that says three weeks', 'P9', (d) => { d.loc.en.units.find((u) => u.subject === 'theme').weeks = 3; }],
  ['a theme day line that says free', 'P5', (d) => { d.loc.en.units.find((u) => u.subject === 'theme').lessons[2].week[0] = 'Hand out the free page.'; }],
  ['a description that names the old length', 'P9', (d) => { const u = d.loc.en.units.find((y) => /\b[Aa]n? \w+-week\b/.test(y.metaDescription) && y.weeks !== 2); u.metaDescription = u.metaDescription.replace(/\b([Aa])n? \w+-week\b/, '$1 two-week'); }],
  ['a lesson without a worksheet that the teacher does not lead', 'P3', (d) => { const x = d.loc.en.units[0].lessons[0]; x.paper.length = 0; }],
  ['a one-page lesson whose hands-on routine is too short', 'P3', (d) => { const x = d.loc.en.units[0].lessons[0]; x.paper.length = 1; delete x.tool; delete x.screen; delete x.led; x.routine = 'Short.'; }],
  ['a one-page lesson with no second asset', 'P3', (d) => { const x = d.loc.en.units[0].lessons[0]; x.paper.length = 1; delete x.tool; delete x.screen; delete x.led; delete x.routine; }],
  ['a lesson the teacher leads without its routine', 'P3', (d) => { const x = d.loc.en.units[0].lessons[0]; x.paper.length = 0; x.led = true; delete x.routine; }],
  ['a lesson with one worksheet and nothing else', 'P3', (d) => { const x = d.loc.en.units[0].lessons[0]; x.paper.length = 1; delete x.tool; delete x.screen; }],
  ['a lesson whose only screen practice is the very page it hands out', 'P3', (d) => { const x = d.loc.en.units[0].lessons[0]; x.paper.length = 1; delete x.tool; x.screen = { kind: 'page', slug: x.paper[0].core, title: x.paper[0].title }; }],
  ['a note whose words to use quote nothing', 'P3', (d) => { d.loc.en.units[0].lessons[1].note.words = 'Use clear language and encourage the children to explain their thinking.'; }],
  ['a lesson that hands out a level-3 page its definition keeps out', 'P3', (d) => { for (const L of Object.values(d.loc)) for (const u of L.units) for (const x of u.lessons) for (const r of x.paper || []) { const ko = L.keepOut.get(u.id + ' ' + (x.id || x.point)); if (ko && ko.noHard.includes(r.type)) { r.hard = r.core + '-poison'; return; } } throw new Error('no lesson keeps a level out'); }],
  ['a lesson that hands out a level-1 page its definition keeps out', 'P3', (d) => { for (const L of Object.values(d.loc)) for (const u of L.units) for (const x of u.lessons) for (const r of x.paper || []) { const ko = L.keepOut.get(u.id + ' ' + (x.id || x.point)); if (ko && ko.noEasy.includes(r.type)) { r.easy = r.core + '-poison'; return; } } throw new Error('no lesson keeps a level out'); }],
  ['two points with the same note', 'P3', (d) => { const a = d.loc.en.units[0].lessons; a[2].note = clone(a[3].note); }],
  ['a year plan with a unit of another grade', 'P7', (d) => { const p = d.loc.en.plans[0]; const other = d.loc.en.plans[1].units[0]; p.units[1] = clone(other); }],
  ['a year plan of two units', 'P7', (d) => { d.loc.en.plans[0].units.length = 2; }],
  ['a planned year of 41 weeks', 'P7', (d) => { const p = d.loc.nl.plans.find((x) => x.free); p.free.push({ week: 41, what: 'spare' }); p.weeks = 41; }],
  ['a planned year with a week nobody names', 'P7', (d) => { const p = d.loc.nl.plans.find((x) => x.free); p.free = p.free.filter((f) => f !== p.free.find((g) => g.what === 'spare')); }],
  ['a planned unit with more days than its weeks', 'P9', (d) => { const p = d.loc.nl.plans.find((x) => x.free && x.grade === '2'), u = d.loc.nl.units.find((x) => x.id === p.units[0].id); u.endDays = u.days + 9; u.days = PACE.unitDays(u.grade, u.lessons, { loc: 'nl', subject: 'math', endDays: u.endDays }); }],
  ['a lesson taught together with an extra lesson', 'P9', (d) => { const u = d.loc.nl.units.find((x) => x.lessons.some((y) => y.withLesson) && x.lessons.some((y) => y.extra)); u.lessons.find((y) => y.withLesson).withLesson = u.lessons.find((y) => y.extra).n; }],
  ['a week lesson on a point that only an extra lesson teaches', 'P8', (d) => { const p = d.loc.nl.packs.find((x) => x.grade === '2' && x.week === 30), u = d.loc.nl.units.find((x) => x.grade === '2' && x.lessons.some((y) => y.extra)); const l = u.lessons.find((y) => y.extra); for (const x of d.loc.nl.units) for (const y of x.lessons) if (y.point === l.point) { y.extra = true; } p.blocks[0].point = l.point; }],
  ['a calendar plan with an empty week', 'P7', (d) => { const p = d.loc.fr.plans.find((x) => PACE.CALENDAR[x.units[0].id]); p.units.splice(1, 1); }],
  ['a calendar plan whose row says other weeks', 'P7', (d) => { const p = d.loc.fr.plans.find((x) => PACE.CALENDAR[x.units[0].id]); p.units[3].to += 1; }],
  ['a year plan whose weeks skip one', 'P7', (d) => { const r = d.loc.en.plans[0].units[1]; r.from += 1; r.to += 1; }],
  ['a year plan with the slug of a unit', 'P7', (d) => { d.loc.en.plans[0].slug = d.loc.en.units[0].slug; }],
  ['a live year plan with a unit that is not live', 'P7', (d) => { const p = d.loc.en.plans[0]; p.status = 'live'; d.loc.en.units.find((u) => u.id === p.units[0].id).status = 'pilot'; }],
  ['a year plan that leaves a unit of its grade out', 'P7', (d) => { d.loc.en.plans[0].units.pop(); d.loc.en.plans[0].weeks = d.loc.en.plans[0].units.reduce((n, r) => n + r.weeks, 0); }],
  ['a year plan that claims the whole year', 'P7', (d) => { d.loc.en.plans[0].metaTitle = 'Kindergarten Math Curriculum Map for the Whole Year'; }],
  ['a year plan that claims a full year in its description', 'P7', (d) => { d.loc.en.plans[0].metaDescription = d.loc.en.plans[0].metaDescription.replace(/\.$/, ', for a full year.'); }],   /* 2026-12-09: the descriptions no longer say "(not a full year)" (SEO pass of 2026-12-08), so the old replace bit nothing */
  ['a year plan row that is not what its unit says', 'P7', (d) => { d.loc.en.plans[0].units[0].lessons[0] += ' again'; }],
  ['a pack that reviews what its grade teaches later in the year', 'P8', (d) => { const p = d.loc.en.packs.find((x) => x.grade === 'K' && x.position === 'early'); p.blocks[0].point = 'K:combine-groups'; }],
  ['fr: a substitute lesson with the copy of a lesson', 'P8', (d) => { const p = d.loc.fr.packs.find((x) => x.id === 'scgs-semaine-18'), u = d.loc.fr.units.find((x) => x.id === 'frk-soc-vivre-ensemble-a-l-ecole'); p.blocks[0].core = u.lessons[0].paper[0].core; }, /is the copy the class gets in/],
  ['fr: a substitute lesson with the copy a lesson shows on the screen', 'P8', (d) => { const p = d.loc.fr.packs.find((x) => x.id === 'hggs-semaine-24'), x = d.loc.fr.units.filter((y) => y.grade === 'K').flatMap((y) => y.lessons).find((y) => y.screen && y.screen.kind === 'page'); p.blocks[0].core = x.screen.slug; }, /is the copy the class gets in/],
  ['a holiday page in a pack', 'P8', (d) => { d.loc.en.packs[0].blocks[0].core = 'word-problems-easy-christmas-g1213'; }],
  ['a week day that reviews what its grade teaches after its week', 'P8', (d) => { const p = d.loc.en.packs.find((x) => x.grade === 'K' && x.week === 1); p.blocks[0].point = 'K:combine-groups'; }],
  ['a point in two neighbouring week days of a grade', 'P8', (d) => { const a = d.loc.en.packs.find((x) => x.grade === '1' && x.week === 1), b = d.loc.en.packs.find((x) => x.grade === '1' && x.week === 2); b.blocks[0].point = a.blocks[0].point; }],
  ['a week day without its week', 'P8', (d) => { const p = d.loc.en.packs.find((x) => x.week); delete p.week; }],
  ['two pages of one worksheet family in a week day', 'P8', (d) => { const p = d.loc.en.packs.find((x) => x.week); p.blocks[1].type = p.blocks[0].type; }],
  ['two stories in a week day', 'P8', (d) => { const p = d.loc.en.packs.find((x) => x.grade === '2' && x.week); p.blocks[0].type = 'G2-269'; p.blocks[1].type = 'G2-270'; }],
  ['an End-of-the-day type in four week days of a grade', 'P8', (d) => { const ps = d.loc.en.packs.filter((x) => x.grade === '2' && x.week).slice(0, 4); for (const p of ps) p.blocks.find((b) => b.key === 'closing').type = 'G1-148'; }],
  ['a spare page in six lessons of a grade', 'P8', (d) => { const ps = d.loc.sv.packs.filter((x) => x.blocks.some((b) => b.spare) && x.grade === '2').slice(0, 6); for (const p of ps) p.blocks.find((b) => b.spare).type = 'G1-148'; }],
  ['a lower-grade type in three Grade 3 blocks of one kind', 'P8', (d) => { const ps = d.loc.en.packs.filter((x) => x.grade === '3' && x.week).slice(0, 3); for (const p of ps) p.blocks.find((b) => b.key === 'logic').type = 'G1-420'; }],
  ['a script that names a picture its page does not show', 'P4', (d) => { const p = d.loc.en.packs.find((x) => x.week); const b = p.blocks.find((x) => !(d.subPages[x.core].pictures.includes('walrus'))); b.script.stuck += ' Point to the walrus.'; }],
  ['a page that does not show what its script names', 'P4', (d) => { const { named, GENERIC, EXAMPLES, DRAWN } = require('../sub-plans/picture-words.js'); for (const p of d.loc.en.packs.filter((x) => x.week)) for (const b of p.blocks) { const pg = d.subPages[b.core]; /* a word the gate also accepts another way (generic, a lesson example, drawn by the type) cannot bite (2026-11-23) */ const w = named([b.script.say, b.script.first, b.script.stuck].join(' ')).find((x) => pg.pictures.includes(x) && !GENERIC[x] && !(EXAMPLES[b.point] || {})[x] && !(DRAWN[b.type] || []).includes(x) && pg.pictures.filter((k) => k === x).length === 1); if (w) { const same = (x) => x === w || x === w + 's' || x === w + 'es' || w === x + 's' || w === x + 'es';   /* the word in every number form (2026-11-23: a page printing "cats" kept the poison from biting) */ d.subPages[b.core] = { pictures: pg.pictures.filter((x) => !same(x)), words: pg.words.filter((x) => !same(x)) }; return; } } throw new Error('no script names a picture of its page'); }],
  ['a German week lesson that names a picture its page does not show', 'P4', (d) => { const p = d.loc.de.packs.find((x) => x.week); const b = p.blocks.find((x) => !(d.subPages[x.core].pictures.includes('walrus'))); b.script.stuck += ' Zeigen Sie auf das Walross.'; }],
  ['a German week lesson with the answers of another page', 'P4', (d) => { const p = d.loc.de.packs.find((x) => x.week); p.blocks[1].script.stuck += ' Zur Kontrolle auf dem Blatt für alle: 3 und 4.'; }],
  // the Swedish week lessons (Stage F, 2026-12-09): the same three checks over the Swedish files
  ['a Swedish week lesson that names a picture its page does not show', 'P4', (d) => { const p = d.loc.sv.packs.find((x) => x.week); const b = p.blocks.find((x) => !(d.subPages[x.core].pictures.includes('walrus'))); b.script.stuck += ' Peka på valrossen och säg: ”Där är en valross.”'; }],
  ['a Swedish week lesson with the answers of another page', 'P4', (d) => { const p = d.loc.sv.packs.find((x) => x.week); p.blocks[1].script.stuck += ' Facit på bladet för alla: 3 och 4.'; }],
  ['a Swedish week lesson in two neighbouring weeks of one subject', 'P8', (d) => { const a = d.loc.sv.packs.find((x) => x.grade === '2' && x.week === 5 && x.subject === 'literacy'), b = d.loc.sv.packs.find((x) => x.grade === '2' && x.week === 6 && x.subject === 'literacy'); b.blocks[0].point = a.blocks[0].point; }],
  ['a Swedish script that says free', 'P5', (d) => { d.loc.sv.packs.find((x) => x.week).blocks[0].script.stuck += ' Bladet är gratis för alla.'; }],
  ['a German week lesson in two neighbouring weeks of one subject', 'P8', (d) => { const a = d.loc.de.packs.find((x) => x.grade === '2' && x.week === 5 && x.subject === 'literacy'), b = d.loc.de.packs.find((x) => x.grade === '2' && x.week === 6 && x.subject === 'literacy'); b.blocks[0].point = a.blocks[0].point; }],
  ['a plan of units to choose from without its texts', 'P6', (d) => { delete d.loc.de.uiU.choicePlanLead; }],
  ['a week lesson that reviews what only a plan to choose from teaches', 'P8', (d) => { d.loc.de.plans.find((p) => p.id === 'plan-1-math').choice = true; }],
  ['a unit of a choice plan in no plan of its grade', 'P7', (d) => { const p = d.loc.de.plans.find((x) => x.choice); p.units = p.units.slice(1); }],
  ['a week-day script with the answers of the page of another day', 'P4', (d) => { const p = d.loc.en.packs.find((x) => x.week); p.blocks[2].script.stuck += ' For your own reference, on the page for everyone the answers are 3 and 4.'; }],
  ['a page no pack may hand out', 'P8', (d) => { d.loc.en.packs[0].blocks[0].core = [...SKIP_PAGE][0]; }],
  ['a page in two packs of one grade', 'P8', (d) => { const ps = d.loc.en.packs.filter((x) => x.grade === 'K'); ps[1].blocks[0].core = ps[0].blocks[0].core; }],
  ['a pack without a math block', 'P4', (d) => { d.loc.en.packs[0].blocks = d.loc.en.packs[0].blocks.filter((b) => b.key !== 'math'); }],
  ['a script that says nothing aloud', 'P4', (d) => { d.loc.en.packs[0].blocks[1].script.say = 'Introduce the page and explain the task to the class.'; }],
  ['a string that says free', 'P5', (d) => { d.loc.en.uiU.teacherLead = 'Download the whole unit free.'; }],
  ['an ad lesson that says free beside its trick', 'P5', (d) => { const x = d.loc.en.units.flatMap((u) => u.lessons).find((y) => y.point === '2:ad-detective'); x.note.watch += ' This lesson is free.'; }],
  ['a free prize outside the ad lesson', 'P5', (d) => { const x = d.loc.en.units.flatMap((u) => u.lessons).find((y) => y.point && y.point !== '2:ad-detective'); x.note.watch += ' Every child gets a free prize.'; }],
  ['a script that says free', 'P5', (d) => { d.loc.en.packs[0].blocks[0].script.stuck += ' This page is free for everyone.'; }],
  ['an empty string of the page', 'P6', (d) => { d.loc.en.uiS.bundleBtn = ' '; }],
  ['a block kind the ui file does not name', 'P6', (d) => { delete d.loc.en.uiS.block_logic; }],
  ['a preschool theme day on a point its theme unit does not teach', 'P8', (d) => { const p = d.loc.en.packs.find((x) => x.position === 'theme'); p.blocks.find((b) => b.point).point = 'K:combine-groups'; }],
  ['a preschool theme day with a page of another theme', 'P8', (d) => { const ps = d.loc.en.packs.filter((x) => x.position === 'theme'); ps[1].blocks.find((b) => b.key === 'table').core = ps[0].blocks.find((b) => b.key === 'table').core; }],
  ['a version whose minutes do not add up', 'P4', (d) => { d.loc.en.packs.find((x) => x.versions).versions[0].minutes += 5; }],
  ['a version with blocks out of the order of the day', 'P4', (d) => { const v = d.loc.en.packs.find((x) => x.versions).versions[0]; v.blocks = v.blocks.slice().reverse(); }],
  ['a direction that is not on the page', 'P4  sv', (d) => { const p = d.loc.sv.packs.find((x) => x.blocks.some((b) => b.core && /^Hjälp /.test(b.instruction))); const b = p.blocks.find((x) => x.core && /^Hjälp /.test(x.instruction)); b.instruction = 'Hjälp igelkotten till äppelträdet. Rita en linje längs vägen.'; }],
  ['another page under the direction of a block', 'P4  en', (d) => { const b = d.loc.en.packs.find((x) => x.week).blocks.find((x) => x.core); b.core += '-2'; }],
  ['a direction with an unfilled place', 'P4  de', (d) => { const b = d.loc.de.packs.find((x) => x.week).blocks.find((x) => x.core); b.instruction = b.instruction + ' {UNIT}'; }],
  ['a direction with the foot line of the page', 'P4  nl', (d) => { d.loc.nl.packs[0].blocks[0].title += ' Gemaakt met LessonCraftStudio.'; }],
  ['a title with an unfilled place in a language without proofs', 'P4  nl', (d) => { d.loc.nl.packs[0].blocks[0].title += ' {LAST}'; }],
  ...WORD_POISONS,
];

if (process.argv.includes('--poison')) {
  const real = run(load());
  let bad = real.length ? 1 : 0;
  if (real.length) console.log('FAIL  the real files do not pass: ' + real[0]);
  const ONLY = (process.argv.find((a) => a.startsWith('--only=')) || '').slice(7);   // --only=fr: the poisons whose name starts so
  for (const [name, prepare, bites] of WORD_CLEAN.filter(([n]) => n.startsWith(ONLY))) {
    const d = load();
    prepare(d);
    const f = run(d).find(bites);
    if (f) { bad++; console.log('FAIL  ' + name + ' does not pass: ' + f); }
  }
  for (const [name, gate, spoil, says] of POISONS.filter(([n]) => n.startsWith(ONLY))) {
    const d = load();
    spoil(d);
    const hit = run(d).some((f) => f.startsWith(gate) && (!(says instanceof RegExp) || says.test(f)));
    if (!hit) { bad++; console.log('FAIL  poison not caught by ' + gate + ': ' + name); }
  }
  console.log(bad ? bad + ' poison problem(s)' : 'all ' + POISONS.length + ' poisons caught, the real files pass');
  process.exit(bad ? 1 : 0);
}
const d = load();
const fails = run(d);
for (const f of fails) console.log('FAIL  ' + f);
const n = Object.values(d.loc).reduce((a, L) => a + L.units.length, 0), m = Object.values(d.loc).reduce((a, L) => a + L.packs.length, 0);
console.log(fails.length ? fails.length + ' failure(s)' : 'units and sub packs: ' + n + ' unit(s), ' + m + ' pack(s) in ' + Object.keys(d.loc).length + ' language(s); all gates pass');
process.exit(fails.length && !process.argv.includes('--warn') ? 1 : 0);
