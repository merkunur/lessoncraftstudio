#!/usr/bin/env node
/**
 * Assembles the sub packs of one language (Daily Teaching System, Parts 3 and 5).
 *
 * A sub pack is one school day of REVIEW for one grade: a list of blocks, each with one worksheet type of one
 * teaching point. Every page comes from the published catalogue; the only writing is the guest teacher's script of
 * each teaching point (frontend/content/sub-plans/scripts/<loc>.json: say, first, stuck) and the pack's own forms
 * (ui.<loc>.json).
 *
 *   reads   frontend/content/sub-plans/defs/<loc>.json, scripts/<loc>.json, the content graph, the worksheet titles,
 *           out/teaching-graph/decks.tsv (the published pages)
 *   writes  frontend/content/sub-plans/packs.<loc>.json     GENERATED
 *
 *   node scripts/sub-plans/assemble.js --loc=en [--check]
 *
 * A block needs a published core page of its type; where the type also has a harder page it becomes the page for
 * early finishers, and an easier page the page for children who need one. A pack with fewer than five blocks or
 * with no reading, writing and math block fails. A pack of the form 'lesson' is ONE lesson of one subject (the form
 * the German market searches for): three or four blocks, 35 to 45 minutes, an opening block first and a closing
 * block last.
 *
 * A PRESCHOOL theme day (form 'preschool', position 'theme', 2026-12-14) reviews one theme unit of the preschool plan
 * (`unit`): its blocks take that unit's own pages (`page`, the page the unit hands out; `use` 'class' = a copy for every
 * child, 'show' = one copy the guest teacher holds up) or no page (a story read aloud, a movement game), and carry
 * their own script, written for that day (scripts/sub-plans/texts/en-p-days.js through lists/build-en-preschool.js).
 *
 * A block with `spare` (the Swedish NO and SO lessons, 2026-12-22) ends the lesson with the class together (`together`:
 * what to do, two or three minutes); its page is for children who finish early, so it has no harder or easier page.
 * Those lessons are held to "everything is review" by sv-taught.js: a live one that breaks it fails, a pilot waits outside packs.sv.json
 * (a note) until the units teach it.
 *
 * The full days of a language with versions (versions.js: half days and single lessons) get `versions`, the blocks of
 * each version; nothing of the day itself changes.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { pagesOf, REPO } = require('../units/catalog.js');
const arg = (k, d) => { const a = process.argv.find((x) => x.startsWith('--' + k + '=')); return a ? a.split('=').slice(1).join('=') : d; };
const has = (k) => process.argv.includes('--' + k);
const readJson = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const { planWeeks, refused, holidayPage, SKIP_PAGE, packShape, PRESCHOOL_BLOCKS } = require('./position.js');
const { LOCS: NEWER, inSeason } = require('../daily/languages.js');   // (2026-12-28) da, it, es, pt: a winter page only in the winter weeks of their own school year
const { versionsOf, VERSION_LOCALES } = require('./versions.js');
const BLOCKS = ['morning', 'reading', 'phonics', 'writing', 'math', 'numbers', 'problems', 'science', 'social', 'logic', 'drawing', 'closing', 'sprache', ...PRESCHOOL_BLOCKS];  // sprache: the German Vorschule language block (2026-12-20)
// pages that the lessons of ONE school year and subject of a language do not hand out (skip-pages-lessons.json,
// 2026-12-13): a page with a defect queued for the content-fix session that older lessons already hand out, so the
// global SKIP_PAGE would move their pages; the new lessons take the next copy instead
const SKIP_IN = (() => { const f = path.join(__dirname, 'skip-pages-lessons.json'); const out = {}; if (!fs.existsSync(f)) return out; const j = JSON.parse(fs.readFileSync(f, 'utf8')); for (const [loc, scopes] of Object.entries(j)) if (loc[0] !== '$') for (const [scope, list] of Object.entries(scopes)) out[loc + ' ' + scope] = new Set(list.map((x) => x.slug)); return out; })();
// (2026-12-22, the French CE1 reviewer) about half of the sheets of the substitute days were the very copy a lesson of the
// year hands out: the class had done it. In the languages of fresh-copies.json a pack takes a copy no lesson uses, the
// lessons' copy only when the type has no other. A language is switched on when its spoken texts (scripts, byPage) have
// been read against the new copies; the others keep their packs byte for byte.
const FRESH = new Set(readJson(path.join(__dirname, 'fresh-copies.json')).locales);
const NEVER = new Set(readJson(path.join(__dirname, 'fresh-copies.json')).never || []);   // (fr-units-world-k, 2026-12-22) never a copy of a lesson, not even when the type has no other; nor the page a lesson shows on the screen
const screenOf = new Map(), SCREENS = (loc, units) => { if (!screenOf.has(loc)) screenOf.set(loc, new Set((units || []).flatMap((u) => (u.lessons || []).map((l) => (l.screen || {}).slug)).filter(Boolean))); return screenOf.get(loc); };
const FRESH_YEARS = new Set(readJson(path.join(__dirname, 'fresh-copies.json')).years || []);   // one year of a language: "fr 2 literacy"
// (nl-math-checks review, 2026-12-22) languages where a school year takes a copy no other school year of the language hands out, while
// the type has one (fresh-copies.json acrossYears): the same children come back to the type a few weeks or a year later
const ACROSS = new Set(readJson(path.join(__dirname, 'fresh-copies.json')).acrossYears || []);
// what a page itself prints as its direction, where it is not the type's first page's (page-instructions.js): "help the pig to the mud"
const PAGE_TITLES = readJson(path.join(__dirname, 'page-titles.json')).titles;   // (with PRINTED: a lesson of the times of year names its own page, not the type's first one)
const PRINTED = (() => { const f = path.join(__dirname, 'page-instructions.json'); return fs.existsSync(f) ? readJson(f) : {}; })();
// (sub-directions, 2026-12-22) the languages whose page texts were all read again: a block is named by the title its own page prints, also
// where the definitions still carry the title of the page the block had before, or an older title of the page
const TITLE_READ = new Set(['no', 'sv', 'de', 'en', 'nl', 'fr', 'fi', ...NEWER]);
// (fr-units-world-k, 2026-12-22) French: the plan names the page it meant; when another copy of the type is handed out, its own title is printed
const TITLE_ROOT = (c) => c.replace(/-\d+$/, '');
const printedTitle = (loc, core, own, s) => { const type = s.printTitle || s.title; if (loc === 'fr' && PAGE_TITLES[core]) return PAGE_TITLES[core]; if (loc === 'fr' && own && Object.keys(PAGE_TITLES).some((c) => c !== core && TITLE_ROOT(c) === TITLE_ROOT(core) && PAGE_TITLES[c] === own) && !/\{[A-Za-z_]+\}/.test(type)) return type; return TITLE_READ.has(loc) ? PAGE_TITLES[core] || (/\{[A-Za-z_]+\}/.test(type) ? own || type : type) : own || (PRINTED[loc] && (loc !== 'fr' || PRINTED.fr[core]) && PAGE_TITLES[core]) || type; };
// a preschool day names its page with the words of the unit ("Farm Word Cards: Hen, Cow, Pig, Sheep"); when those words leave the page's
// printed title out, the guest teacher could look for another page: the printed title then (word cards all print "Picture Word Cards")
const plainWords = (x) => String(x || '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const dayTitle = (loc, b, s) => { const own = b.title || s.printTitle || s.title; if (!TITLE_READ.has(loc) || b.type === 'K-324') return own; const print = printedTitle(loc, b.page, null, s); return plainWords(own).includes(plainWords(print)) ? own : print; };
// (da-units-math-23, 2026-12-29) fresh-copies.json `beside`: units outside the year plan that were written after the substitute lessons of their class were live: those lessons keep their copies, so the sheets of these units do not count here
const BESIDE = new Set(readJson(path.join(__dirname, 'fresh-copies.json')).beside || []), planned = (units) => (units || []).filter((u) => !BESIDE.has(u.id));
// (fr-units-world-1, 2026-12-23) the copies and screen pages of the lessons of this school year and the years before it: the lessons of the CP came after the substitute lessons of the grande section, another class a year later
const upTo = new Map(), lessonsUpTo = (loc, units, grade) => { const k = loc + ' ' + grade; if (!upTo.has(k)) { const L = planned(units).filter((u) => !(loc === 'fr' && u.grade === 'P') && 'PK123'.indexOf(String(u.grade)) <= 'PK123'.indexOf(grade)); upTo.set(k, new Set([...lessonPages(L), ...L.flatMap((u) => (u.lessons || []).map((l) => (l.screen || {}).slug)).filter(Boolean)])); } return upTo.get(k); };
// (fr-last, 2026-12-23) fresh-copies.json `own`: never a copy or screen page of a lesson of the SAME school year (every subject); a copy of another school year's lesson only when the type has no other
const OWN = new Set(readJson(path.join(__dirname, 'fresh-copies.json')).own || []), ofYear = new Map(), lessonsOf = (loc, units, grade) => { const k = loc + ' ' + grade; if (!ofYear.has(k)) { const L = planned(units).filter((u) => String(u.grade) === grade); ofYear.set(k, new Set([...lessonPages(L), ...L.flatMap((u) => (u.lessons || []).map((l) => (l.screen || {}).slug)).filter(Boolean)])); } return ofYear.get(k); };
// (sv-fr-defects-3, 2026-12-23) fresh-copies.json `exit`: languages whose substitute lessons never hand out the exit sheet of a lesson of the same school year: such a copy gives way to the next one of the list. The blocks that had one are pinned in defs/<loc>.json (`pin`) to a copy no lesson of the class uses, so every other block keeps its copy
const EXIT = new Set(readJson(path.join(__dirname, 'fresh-copies.json')).exit || []), exitMap = new Map(), exitsOf = (loc, units, grade) => { const k = loc + ' ' + grade; if (!exitMap.has(k)) exitMap.set(k, new Set(planned(units).filter((u) => String(u.grade) === grade).flatMap((u) => (u.lessons || []).map((l) => l.exit && (l.exit.slug || l.exit))).filter((x) => typeof x === 'string'))); return exitMap.get(k); };
/** x, or the next free copy of the list when x is the exit sheet of a lesson of the class (null: the type has no other copy); used here and by the week builders in lists/ */
const notExit = (loc, units, grade, list, ok, x) => (!x || !EXIT.has(loc) || !exitsOf(loc, units, grade).has(x.slug) ? x : list.find((y) => ok(y) && !exitsOf(loc, units, grade).has(y.slug)) || null);
const lessonPages = (units) => { const out = new Set(); const add = (v) => { const x = v && (v.slug || v); if (typeof x === 'string') out.add(x); }; for (const u of planned(units)) for (const l of u.lessons || []) { for (const p of l.paper || []) for (const r of ['core', 'easy', 'hard']) add(p[r]); add(l.exit); } return out; };
const skippedIn = (loc, grade, subject, slug) => { const s = SKIP_IN[loc + ' ' + grade + ' ' + subject]; return !!(s && s.has(slug)); };

function assemble(loc, opt = {}) {
  const problems = [], notes = [];
  const bad = (m) => problems.push(m);
  const S = path.join(REPO, 'frontend', 'content', 'sub-plans');
  const defs = readJson(path.join(S, 'defs', loc + '.json')).packs;
  const scripts = readJson(path.join(S, 'scripts', loc + '.json')).points;
  const points = new Map(readJson(path.join(REPO, 'frontend', 'content', 'teaching-graph', 'points.json')).points.map((p) => [p.id, p]));
  const strings = readJson(path.join(REPO, 'scripts', 'worksheet-gen', 'i18n', 'strings.' + loc + '.json'));
  for (const x of Object.values(strings)) if (x && typeof x.printTitle === 'string') x.printTitle = x.printTitle.replace(/\s*\|\s*/g, ' ');   // (nl-units-world-1) a title of two lines is one line in a lesson
  const pages = pagesOf(loc, opt.decksText);
  // where in the year each point has been taught, by the plans of the language's units (position.js)
  const unitsPath = path.join(REPO, 'frontend', 'content', 'units', 'units.' + loc + '.json');
  const unitsFile = fs.existsSync(unitsPath) ? readJson(unitsPath) : {};
  const weeks = planWeeks(unitsFile);
  const unitById = new Map((unitsFile.units || []).map((u) => [u.id, u]));
  const packs = [], seen = new Set();
  const lessonCopies = (opt.fresh || FRESH.has(loc) || [...FRESH_YEARS].some((x) => x.startsWith(loc + ' '))) ? lessonPages(['fr', 'nl', 'fi', ...NEWER].includes(loc) ? unitsFile.units.filter((u) => u.grade !== 'P') : unitsFile.units) : null;   // (fr-units-p) a sheet of the theme year of petite and moyenne section is another class's sheet; (nl-themes-p) and of peuters and groep 1 for groep 2 to 5
  const schoolCopies = ['no', 'fi', ...NEWER].includes(loc) && lessonCopies ? lessonPages(unitsFile.units.filter((u) => (loc !== 'no' ? !/^[PK]$/.test(u.grade) : !/^nok-nor-/.test(u.id)))) : null;   // (fi-units-lit-k) and a sheet of esiopetus is one for 1. to 3. luokka
    // (no-units-k) a sheet of språk in barnehage is another class's sheet for 1. to 3. trinn
  // --units=<file> --out=<file>: a trial run, the Swedish NO and SO lessons judged by the units of a year being placed
  const trial = loc === 'sv' && opt.units ? readJson(opt.units) : unitsFile, weeksTrial = trial === unitsFile ? weeks : planWeeks(trial);
  const SV = loc === 'sv' ? require('./sv-taught.js') : null, svTaught = SV && SV.taught(trial);
  // a page is handed out once per grade: a worksheet type that two packs of a grade both use gives the second pack
  // its next published page (other letters, other numbers), never the same page again
  const usedByGrade = new Map();
  const across = ACROSS.has(loc) ? new Map() : null;   // page → the school year that has it
  const pagesScripted = new Set();
  for (const d of defs) {
    const where = loc + ' pack ' + d.id;
    if (seen.has(d.id) || seen.has('/' + d.slug)) bad(where + ': id or slug used twice');
    seen.add(d.id); seen.add('/' + d.slug);
    if (SV && d.position === 'week' && ['science', 'social'].includes(d.subject)) {
      const early = SV.judgeLesson(svTaught, d);
      for (const b of d.blocks) { const p = points.get(b.point), no = p && refused(p, d.grade, d.position, weeksTrial, d.week); if (no) early.push('block ' + b.key + ' (' + b.point + '): ' + no); }
      if (d.status === 'live') for (const no of early) problems.push(where + ' ' + no);
      // a pilot whose units do not teach it yet (a year that is being placed) stays out of the file until they do
      else if (early.length) { notes.push(where + ' waits for its units: ' + early[0]); continue; }
    }
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(d.slug || '')) bad(where + ': slug "' + d.slug + '" is not url-safe');
    for (const k of ['title', 'metaTitle', 'metaDescription', 'grade', 'position']) if (!d[k]) bad(where + ': no ' + k);
    if (!usedByGrade.has(String(d.grade))) usedByGrade.set(String(d.grade), new Set());
    const used = usedByGrade.get(String(d.grade)), blocks = [];
    if (d.form === 'preschool') {
      const unit = unitById.get(d.unit);
      if (d.position !== 'theme' || !unit || String(unit.grade) !== 'P') bad(where + ': a preschool day reviews a preschool theme unit (unit "' + d.unit + '")');
      for (const b of d.blocks) {
        const bw = where + ' block ' + b.key;
        if (!BLOCKS.includes(b.key)) { bad(bw + ': unknown kind of block'); continue; }
        const sc = b.script || {};
        if (!sc.say || !sc.first || !sc.stuck) { bad(bw + ': no full script (say, first, stuck)'); continue; }
        const block = { key: b.key, minutes: b.minutes };
        if (b.point) {
          const p = points.get(b.point);
          if (!p) { bad(bw + ': no such teaching point ' + b.point); continue; }
          const no = refused(p, d.grade, d.position, weeks, d.week, unit);
          if (no) bad(bw + ' (' + b.point + '): ' + no);
          block.point = b.point;
        }
        if (b.page) {
          // the unit's own page: the page a lesson of the unit on this point hands out
          const lesson = unit && unit.lessons.find((l) => l.point === b.point && (l.paper || []).some((x) => x.core === b.page && x.type === b.type));
          if (!lesson) bad(bw + ': the page ' + b.page + ' is not a page the unit hands out for ' + b.point);
          const pg = pages.get(b.type), s = strings[b.type];
          if (!pg || !['core', 'hard', 'easy'].some((r) => pg[r].some((y) => y.slug === b.page)) || !s || !s.title || !s.instruction) { bad(bw + ': ' + b.page + ' is no published page of type ' + b.type); continue; }
          if (used.has(b.page)) bad(bw + ': the page ' + b.page + ' is already in another pack of this grade');
          if (SKIP_PAGE.has(b.page)) bad(bw + ': the page ' + b.page + ' is on the list of pages no pack hands out');
          used.add(b.page);
          if (!['class', 'show'].includes(b.use)) bad(bw + ': a page is for every child (use "class") or for the guest teacher to show (use "show")');
          Object.assign(block, { type: b.type, title: dayTitle(loc, b, s), instruction: (PRINTED[loc] || {})[b.page] || s.instruction, core: b.page, use: b.use });
        } else {
          if (!b.title) bad(bw + ': a block without a page names what the guest teacher leads (title)');
          block.title = b.title;
        }
        block.script = { say: sc.say, first: sc.first, stuck: sc.stuck };
        blocks.push(block);
      }
    } else for (const b of d.blocks) {
      const bw = where + ' block ' + b.key;
      if (!BLOCKS.includes(b.key)) { bad(bw + ': unknown kind of block'); continue; }
      const p = points.get(b.point);
      if (!p) { bad(bw + ': no such teaching point ' + b.point); continue; }
      // a day of review: nothing from a later grade than the pack's, and nothing the grade's plan teaches after the
      // pack's time of year
      const no = refused(p, d.grade, d.position, SV && ['science', 'social'].includes(d.subject) ? weeksTrial : weeks, d.week);
      if (no) bad(bw + ' (' + b.point + '): ' + no);
      if (!p.types.includes(b.type) && !(p.sharedTypes || []).includes(b.type)) { bad(bw + ': type ' + b.type + ' does not belong to ' + b.point); continue; }
      // the point's script, with the sentences that are true of this worksheet type only
      const base = scripts[b.point];
      // level 'hard': the type's harder page is the page for everyone (a grade above the type's own), the standard
      // page is the easier one, and the block needs a script of its own for that page (byType key '<type>+')
      // level 'easy' (2026-12-23): the type's easier page is the page for everyone and its harder page waits for those who finish early (its standard pages are all with the class already); same task, same script
      const up = b.level === 'hard', soft = b.level === 'easy';
      if (b.level && !up && !soft) { bad(bw + ': unknown level ' + b.level); continue; }
      if (up && !(base && base.byType && base.byType[b.type + '+'])) { bad(bw + ': the harder page of ' + b.type + ' is the page for everyone and has no script of its own (' + b.type + '+)'); continue; }
      // a week day (Part 5.4) takes the type's week script ('<type>@w') where there is one: what is true of EVERY page
      // of the type, where the type's own script names something of the page a day of Parts 5.1-5.2 hands out
      const typeKey = b.type + (up ? '+' : '');
      const sc = base ? Object.assign({}, base, (base.byType || {})[typeKey] || {}, (d.position === 'week' && (base.byType || {})[typeKey + '@w']) || {}) : null;
      if (!sc || !sc.say || !sc.first || !sc.stuck) { bad(bw + ': the point has no full script (say, first, stuck) in scripts/' + loc + '.json'); continue; }
      // (nl-math-checks review, 2026-12-22) `for`: the worksheet types the point's own script was written beside. A type outside the list with no script of its own (byType) got the words of another task: refused where the list is there
      if (Array.isArray(base.for) && !base.for.includes(b.type) && !(base.byType && (base.byType[typeKey] || base.byType[typeKey + '@w']))) { bad(bw + ': the script of ' + b.point + ' was not written for ' + b.type + ' (scripts/' + loc + '.json: a byType script, or the type in `for` after reading its page)'); continue; }
      const pg = pages.get(b.type), s = strings[b.type];
      if (!pg || !pg.core.length || !s || !s.title || !s.instruction) { bad(bw + ': type ' + b.type + ' has no published core page, title or instruction in this language'); continue; }
      // (a block may carry the title printed on its own page: the drawing pages name their picture, 2026-12-22)
      if (!b.title && /\{[A-Za-z_]+\}/.test(s.printTitle || s.title)) { bad(bw + ': the title of type ' + b.type + ' carries a placeholder (' + (s.printTitle || s.title) + ')'); continue; }
      // (fr-units-1) pin: the block's page is one of a sound or a word taught by then (lists/<loc>-weeks-pools.js pg:)
      const pin = b.pin ? new RegExp(b.pin) : null;
      const free = (y) => (!pin || pin.test(y.slug)) && !(OWN.has(loc + ' ' + d.grade + ' ' + d.subject) && lessonsOf(loc, unitsFile.units, String(d.grade)).has(y.slug)) && !(lessonCopies && NEVER.has(loc + ' ' + d.grade + ' ' + d.subject) && lessonsUpTo(loc, unitsFile.units, String(d.grade)).has(y.slug)) && !used.has(y.slug) && !holidayPage(loc, y.slug) && inSeason(loc, y.slug, d.week) && !SKIP_PAGE.has(y.slug) && !skippedIn(loc, String(d.grade), d.subject, y.slug);
      const inLessons = (opt.fresh || FRESH.has(loc) || FRESH_YEARS.has(loc + ' ' + d.grade + ' ' + d.subject)) ? (NEVER.has(loc + ' ' + d.grade + ' ' + d.subject) ? lessonsUpTo(loc, unitsFile.units, String(d.grade)) : schoolCopies && String(d.grade) !== 'K' ? schoolCopies : lessonCopies) : null;
      const elsewhere = (y) => across && across.has(y.slug) && across.get(y.slug) !== String(d.grade);
      const pick = (r) => { let x = (inLessons && across && pg[r].find((y) => free(y) && !inLessons.has(y.slug) && !elsewhere(y))) || (inLessons && pg[r].find((y) => free(y) && !inLessons.has(y.slug))) || (across && pg[r].find((y) => free(y) && !elsewhere(y))) || pg[r].find(free); x = notExit(loc, unitsFile.units, String(d.grade), pg[r], free, x); if (x) { used.add(x.slug); if (across && !across.has(x.slug)) across.set(x.slug, String(d.grade)); } return x ? x.slug : null; };
      const core = pick(up ? 'hard' : soft ? 'easy' : 'core');
      if (!core) { bad(bw + ': every published page of type ' + b.type + ' is already in another pack of this grade'); continue; }
      // byPage: what is true of ONE page of the type (the picture words of a sound task, Part 5.4), over the type's script
      const own = base && base.byPage && base.byPage[core];
      if (own) { Object.assign(sc, own); pagesScripted.add(b.point + ' ' + core); }
      // byPack (2026-12-13): what is true of the point's block in ONE lesson (a page found wanting in review whose
      // script is shared with older lessons, a block that hands out fewer levels), over everything else
      const forPack = base && base.byPack && base.byPack[d.id];
      if (forPack) { Object.assign(sc, forPack); pagesScripted.add(b.point + ' #' + d.id); }
      const block = { key: b.key, minutes: b.minutes, point: b.point, type: b.type, title: printedTitle(loc, core, b.title, s), instruction: (PRINTED[loc] || {})[core] || s.instruction, core };
      if (up || soft) block.level = b.level;
      const hard = up || b.spare ? null : pick('hard'), easy = b.spare || soft ? null : pick(up ? 'core' : 'easy');
      if (b.spare && !b.together) bad(bw + ': a spare page, and no closing for the class (together)');
      if (b.spare) { block.spare = true; block.together = b.together; }
      if (b.workshop) { for (const k of ['kit', 'say', 'first', 'stuck']) if (!b.workshop[k]) bad(bw + ': a workshop without its ' + k); block.workshop = b.workshop; }   // a main block without a sheet (French grande section, REVIEW-3)
      if (b.group) block.group = true;                                     // an extra page the adult reads aloud to the children who are ready
      if (b.pause) block.pause = b.pause;                                  // the movement break after the page (förskoleklass sv)
      if (hard) block.hard = hard;
      if (easy) block.easy = easy;
      block.script = { say: sc.say, first: sc.first, stuck: sc.stuck };
      blocks.push(block);
    }
    const shape = packShape(d.form, blocks);
    if (shape) bad(where + ': ' + shape);
    if (d.position === 'week' && !(Number.isInteger(d.week) && d.week >= 1)) bad(where + ': a week day without its week');
    // the versions of a full day (half days, single lessons), in the languages that have their strings
    const versions = VERSION_LOCALES.includes(loc) && !d.form ? versionsOf(blocks, (id) => (points.get(id) || {}).subject) : [];
    packs.push({ id: d.id, slug: d.slug, status: d.status || 'pilot', grade: d.grade, position: d.position, ...(d.week ? { week: d.week } : {}), ...(d.form ? { form: d.form } : {}), ...(d.subject ? { subject: d.subject } : {}), ...(d.unit ? { unit: d.unit } : {}), title: d.title, metaTitle: d.metaTitle, metaDescription: d.metaDescription, minutes: blocks.reduce((n, b) => n + b.minutes, 0), blocks, ...(versions.length ? { versions } : {}) });
  }
  // a page's own script that no block hands out is text nobody reads (the page moved to another pack or left)
  for (const [id, sc] of Object.entries(scripts)) for (const slug of Object.keys(sc.byPage || {})) if (!pagesScripted.has(id + ' ' + slug)) bad(loc + ' scripts ' + id + ': the script of the page ' + slug + ' is for a page no pack hands out');
  for (const [id, sc] of Object.entries(scripts)) for (const pack of Object.keys(sc.byPack || {})) if (!pagesScripted.has(id + ' #' + pack)) bad(loc + ' scripts ' + id + ': the script for the lesson ' + pack + ' is for a lesson that has no block of the point');
  return { file: { $comment: 'GENERATED by scripts/sub-plans/assemble.js from defs/' + loc + '.json, scripts/' + loc + '.json, the content graph and the published catalogue. Do not edit by hand.', locale: loc, packs: loc === 'fr' ? packs.map((p) => frPack(p, ['K', 'P'].includes(String(p.grade)))) : packs }, problems, notes };
}
// (fr-last, 2026-12-23, native reviewer) French typography once, when the file is made: no-break spaces and the typographic apostrophe in
// every text of a pack; and in the grande section (and the petite and moyenne section) the script says « l’enfant », never « l’élève ».
// The sheet's own title and instruction only get their spaces and apostrophes.
const FR_SAID = new Set(['say', 'first', 'stuck', 'together', 'kit']), FR_SHOWN = new Set(['title', 'metaTitle', 'metaDescription', 'instruction']);
const enfant = (s) => s.replace(/élève(s?)(?!\p{L})/gu, 'enfant$1').replace(/Élève(s?)(?!\p{L})/gu, 'Enfant$1');
const frPack = (v, small, key) => { const { frSpaces } = require('../daily/fr-spaces.js'); return typeof v === 'string' ? (FR_SAID.has(key) ? frSpaces('fr', small ? enfant(v) : v) : FR_SHOWN.has(key) ? frSpaces('fr', v) : v) : Array.isArray(v) ? v.map((x) => frPack(x, small, key)) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, frPack(x, small, k)])) : v; };
const fileText = (f) => JSON.stringify(f, null, 1) + '\n';

if (require.main === module) {
  const loc = arg('loc', 'en');
  const { file, problems, notes } = assemble(loc, { units: arg('units', '') });
  for (const n of notes) console.log('note  ' + n);
  for (const p of problems) console.log('FAIL  ' + p);
  if (problems.length) { console.log(problems.length + ' problem(s); nothing written'); process.exit(1); }
  if (arg('units', '') && !arg('out', '')) { console.log('--units is a trial run: give --out=<file> too'); process.exit(1); }
  const out = arg('out', '') || path.join(REPO, 'frontend', 'content', 'sub-plans', 'packs.' + loc + '.json');
  if (has('check')) {
    const have = fs.existsSync(out) ? fs.readFileSync(out, 'utf8').replace(/\r\n/g, '\n') : '';
    if (have !== fileText(file)) { console.log('FAIL  ' + path.relative(REPO, out) + ' is not what assemble.js writes'); process.exit(1); }
    console.log(loc + ': sub packs file is current');
  } else {
    fs.writeFileSync(out, fileText(file));
    console.log(loc + ': ' + file.packs.length + ' pack(s), ' + file.packs.reduce((n, p) => n + p.blocks.length, 0) + ' blocks → ' + path.relative(REPO, out));
  }
}
module.exports = { SCREENS, lessonsUpTo, lessonsOf, exitsOf, notExit, EXIT, assemble, fileText, lessonPages };
