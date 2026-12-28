#!/usr/bin/env node
/**
 * Assembles the units of one language from the content graph (Daily Teaching System, Parts 3 and 4).
 *
 * A unit is a list of lessons; a lesson is ONE teaching point. Nothing in a lesson is written here: every slot is
 * filled from a registry that already exists, and the only prose is what a teacher wrote for that teaching point
 * (frontend/content/units/points/<loc>.json: title, objective, note).
 *
 *   reads   frontend/content/units/defs/<loc>.json      the units: id, slug, grade, subject, title, metadata, and per
 *                                                        lesson the teaching point and the worksheet types to use
 *           frontend/content/units/points/<loc>.json    per teaching point: title, objective, the teacher note
 *           frontend/content/teaching-graph/…           points, assets/<loc>.json, tools.json
 *           frontend/content/curricula/<reg>/…          the national objective shown beside a lesson (show.js)
 *           scripts/worksheet-gen/i18n/strings.<loc>.json   worksheet titles
 *           out/teaching-graph/decks.tsv                the published pages (which page is which level)
 *   writes  frontend/content/units/units.<loc>.json     GENERATED; the pages render this file and nothing else
 *
 *   node scripts/units/assemble.js --loc=en            write
 *   node scripts/units/assemble.js --loc=en --check    exit 1 when the committed file is not what this would write
 *
 * A lesson slot that cannot be filled is left out (never "coming soon"). A lesson with fewer than two real assets
 * fails the build, as does a unit with fewer than four lessons (PLAN.md Part 4, the filler gate).
 */
'use strict';
// the content areas, whose investigation lessons may carry a third session (pacing.js); German Sachunterricht is one
// subject that holds all three (2026-12-08, docs/daily-teaching-system/year/YEAR-DESIGN.de.sachunterricht.md)
const CONTENT_AREAS = new Set(['science', 'social', 'health', 'sachunterricht']);
// German Sachunterricht has no national standards (the KMK registry holds Deutsch and Mathematik only): a lesson shows
// the lines of the Länder curricula its row of the year design cites (`cites` in the unit definition), one per Land,
// in this order: Nordrhein-Westfalen, Bayern, Sachsen (option (a) of the year design's record)
const LAENDER_OF = { sachunterricht: [['nw', 'de-nw'], ['by', 'de-by'], ['sn', 'de-sn']] };
// Swedish NO and SO (2026-12-21): the year designs cite the Lgr22 lines each lesson teaches (`cites.lgr22`, up to three):
// the lesson shows exactly those, not every line its teaching point touches in the crosswalk
const OWN_CITES = { 'sv:science': ['lgr22', 'sv'], 'sv:social': ['lgr22', 'sv'] };
// Norwegian barnehage (2026-12-23, native review): the years before school follow the Rammeplan for barnehagen. Their lessons
// show its fagområder (rows of grade P in the registry), never the school's competence aims (LK20)
const BARNEHAGE_PLAN = { 'no:P': 'rammeplan-barnehagen', 'no:K': 'rammeplan-barnehagen' };
/** the reader books with a page-turn screen (types/_shared/reader-book.js): on screen they are read, not checked */
const READER_BOOK_TYPES = new Set(['K-628', 'K-629']);
const fs = require('fs');
const path = require('path');
const { holds } = require('../curricula/in-force.js');   // two texts of one country side by side (Italy 2012 and 2025)
const REPO = path.join(__dirname, '..', '..');
const arg = (k, d) => { const a = process.argv.find((x) => x.startsWith('--' + k + '=')); return a ? a.split('=').slice(1).join('=') : d; };
const has = (k) => process.argv.includes('--' + k);
const readJson = (f, fallback) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { if (fallback !== undefined) return fallback; throw new Error('cannot read ' + path.relative(REPO, f) + ': ' + e.message); } };

/** the registry a language's pages cite (a state layer is chosen by the page, not here) */
const REGISTRY_OF = { en: 'en', de: 'de', fr: 'fr', es: 'es', pt: 'pt', it: 'it', nl: 'nl', sv: 'sv', da: 'da', no: 'no', fi: 'fi' };
const { pagesOf, codeOfSlug, typeIdOf } = require('./catalog.js');
const { CALENDAR, startWeek, lessonDays, unitDays, unitWeeks, sessionsAWeek, THEME_SUBJECT, themeDays } = require('./pacing.js');
/** the four daily blocks of a preschool theme week, in their order (Stage D-4, plan decision 5) */
const THEME_STRANDS = ['literacy', 'math', 'science', 'motor'];
// what a language's own rules say (2026-12-28: da, it, es, pt): its holidays, its grade names, the first month of its school year
const { monthsOf, gradeFree, heading, HOLIDAY: HOLIDAY_WORDS, LOCS: RULED } = require('../daily/languages.js');
const MIN_LESSONS = 4;
/** the picture themes of a holiday, as the pages' addresses name them in en, de, sv, fr, no and nl (fr/no/nl added 2026-12-07, fi 2026-12-24) */
const HOLIDAY_COPY = /(?:^|-)(?:christmas|easter|thanksgiving|valentine|halloween|4th-of-july|weihnachten|ostern|erntedankfest|valentinstag|4-juli|jul|pask|alla-hjartans-dag|noel|paques|action-de-grace|saint-valentin|4-juillet|paske|valentinsdag|kerstmis|pasen|joulu|joulun|paasiainen|paasiaisen|ystavanpaiva|kiitospaiva|heinakuun-4)(?:-|$)/;
const MIN_PLAN_UNITS = 3; // a year plan of one or two units is a thin page: those units are found on the hub

/** the title the sheet prints (printTitle: the page's own words), else the type's title: a lesson names a worksheet as the teacher finds it on the page (2026-12-24) */
const bare = (t) => t.replace(/\u2060/g, '').replace(/\u2011/g, '-').replace(/[\u00a0\u202f]/g, ' ').replace(/\s*\|\s*/g, ' ').replace(/\s+/g, ' ').trim();
const sheetTitle = (x) => {
  if (!x || !x.printTitle || (x.title && bare(x.printTitle) === bare(x.title))) return x && x.title;
  return x.printTitle.replace(/\u2060/g, '').replace(/\u2011/g, '-').replace(/\s*\|\s*/g, ' ').replace(/[\u00a0\u202f](?![?!:;»%€])/g, (m, i, all) => all[i - 1] === '«' ? m : ' ');
};
/** The name of a Swedish activity without the school year its page title carries (see the call). */
/** an activity's page title without its tag after " | " and without a trailing grade phrase (fr, no, nl) */
const GRADE_TAIL = {
  fr: '(?:maternelle|grande section|petite section|moyenne section|GS|MS|PS|CP|CE1|CE2|CM1|CM2|cycle [1-3])',
  no: '(?:[1-7]\\. trinn|skolestart|barnehage(?:n)?|småtrinnet)',
  nl: '(?:groep [1-8]|kleuters|onderbouw)',
  fi: '(?:[1-6]\\. ?luokan (?:matematiikkaa?|äidinkiel(?:i|tä))|[1-6]\\. ?luo(?:kka|kan|kalla|kalle|killa|kille|kkien)|(?:[1-6]\\. ?(?:ja|–|-) ?)[1-6]\\. ?luo(?:kka|kan|kalle|kille|kkien)|alkuope(?:tus|tukseen|tuksen)|esiope(?:tus|tukseen|tuksen|tuksessa)|esikoulu(?:un|n)?|eskari(?:in|n|ssa|laisille)?|esikoululaisille|varhaiskasvatu(?:s|kseen|ksen))',
};
function tailFreeActivityName(title, grade) {
  let t = String(title).split(' | ')[0];
  const em = t.split(' — ');
  if (em.length === 2 && new RegExp(grade, 'i').test(em[1])) t = em[0];
  t = t.replace(new RegExp('\\s*[–—,:]\\s*(?:en |pour |for |voor |in |i )?' + grade + '\\s*$', 'i'), '');
  // a grade word inside the name ("Problèmes de maths CE1", "tiervenner for barnehage og 1. trinn")
  t = t.replace(new RegExp('\\s+(?:(?:en|pour|for|voor|in|i|de|au|aux|à la|dès la|dès le)\\s+)?' + grade + '(?:\\s+(?:og|et|en)\\s+' + grade + ')?(?![\\p{L}0-9])', 'giu'), '');
  return t.replace(/\s{2,}/g, ' ').replace(/\s*[–—,:-]\s*$/, '').replace(/\s+(?:au|aux|en|de|for|i|voor|in)\s*(?=\s[–—-]|$)/g, '').replace(/\s*[–—,:-]\s*$/, '').trim();
}
function svActivityName(title) {
  const YEAR = '(?:åk|årskurs) ?[1-3]|förskoleklass(?:en)?';
  let t = String(title).split(' | ')[0];                                             // "… | Åk 1", "… | övning", "… | Tilda"
  const em = t.split(' — ');                                                         // "Räkna sidorna — Geometri i förskoleklass"
  if (em.length === 2 && new RegExp(YEAR, 'i').test(em[1])) t = em[0];
  t = t.replace(new RegExp('\\s*[–,]\\s*(?:' + YEAR + ')(?: matematik)?\\s*$', 'i'), '')   // "… – åk 1", "…, åk 2", "… – åk 1 matematik"
    .replace(new RegExp('\\s+(?:för|i)\\s+(?:' + YEAR + ')(?![\\p{L}0-9])', 'giu'), '')        // "… för åk 2", "Rim i förskoleklass – …"
    .replace(new RegExp('\\s+(?:' + YEAR + ')(?=\\s+[–—])', 'gi'), '');                      // "Läs vanliga ord åk 1 – …"
  return t.replace(/\s{2,}/g, ' ').replace(/\s*[–—,]\s*$/, '').trim();
}

function assemble(loc, opt = {}) {
  const problems = [];
  const bad = (m) => problems.push(m);
  const U = path.join(REPO, 'frontend', 'content', 'units');
  const G = path.join(REPO, 'frontend', 'content', 'teaching-graph');
  const C = path.join(REPO, 'frontend', 'content', 'curricula');
  const defsFile = readJson(path.join(U, 'defs', loc + '.json'));
  const defs = defsFile.units;
  const text = readJson(path.join(U, 'points', loc + '.json')).points;
  const points = new Map(readJson(path.join(G, 'points.json')).points.map((p) => [p.id, p]));
  const assets = readJson(path.join(G, 'assets', loc + '.json'));
  const toolPoints = readJson(path.join(G, 'tools.json')).tools;
  const strings = readJson(path.join(REPO, 'scripts', 'worksheet-gen', 'i18n', 'strings.' + loc + '.json'));
  const toolContent = readJson(path.join(REPO, 'frontend', 'messages', 'tool-content', loc + '.json'), {});
  const makerNames = (readJson(path.join(REPO, 'frontend', 'messages', 'makers', loc + '.json'), {}).makers) || {};
  // the title a copy prints when it is not its type's (page-names.js reads it from the live sheet)
  const PAGE_NAMES = (readJson(path.join(__dirname, 'page-names.json'), {}).names || {})[loc] || {};
  const makerCopy = readJson(path.join(REPO, 'frontend', 'content', 'maker-landings', 'copy.' + loc + '.json'), {});
  const reg = REGISTRY_OF[loc];
  const fw = readJson(path.join(C, reg, 'framework.json'));
  const cw = readJson(path.join(C, reg, 'crosswalk.json')).points;
  const registry = { framework: fw, display: readJson(path.join(C, 'display.json')).registries[reg] };
  const { shown: shownIn } = require('../curricula/show.js');
  const shown = (r, node) => { const s = shownIn(r, node); return { ...s, titles: s.titles.map((t) => heading(loc, t)) }; };
  const nodeById = new Map(fw.nodes.map((n) => [n.id, n]));

  // activities: id → { slug, title } in this language
  const acts = new Map();
  for (const f of fs.readdirSync(path.join(REPO, 'mini tools')).filter((x) => x.endsWith('-activities.json'))) {
    const j = readJson(path.join(REPO, 'mini tools', f));
    for (const e of (Array.isArray(j) ? j : j.activities || [])) {
      const slug = e.slug && typeof e.slug === 'object' ? e.slug[loc] : (loc === 'en' && typeof e.slug === 'string' ? e.slug : null);
      const title = e.page_title && typeof e.page_title === 'object' ? e.page_title[loc] : (loc === 'en' && typeof e.page_title === 'string' ? e.page_title : null);
      // an activity's page title often ends in its own grade ("… (Grade 2)"); inside a unit of another grade that reads wrong
      if (slug && title) acts.set(e.id, { slug, title: title.replace(/\s*\([^()]*\)\s*$/, '') });
    }
  }

  // the published pages of this language, per type and level, in copy order
  const pages = pagesOf(loc, opt.decksText);
  // A lesson is taught in any week of the year: a copy whose pictures belong to a holiday (a Christmas page in
  // October, a 4th of July page in a German class) is handed out only when the type has no other copy at that level.
  const ofHoliday = (x) => HOLIDAY_COPY.test(x.slug) || !!(HOLIDAY_WORDS[loc] && HOLIDAY_WORDS[loc].test(x.slug));
  for (const t of pages.values()) for (const r of ['easy', 'core', 'hard']) t[r] = t[r].filter((x) => !ofHoliday(x)).concat(t[r].filter(ofHoliday));

  // The national objective, at most three, shown as the site shows an objective. A row that says "teaches" is true
  // AT THE YEAR OF ITS OBJECTIVE: in a unit of another year it is shown for what it is there — an objective of an
  // earlier year is one the unit REVIEWS, an objective of a later year is one the lesson reaches AHEAD to (a
  // Kindergarten code in a Grade 1 unit is not that unit's alignment). Order: the unit's own year, then reviewed,
  // then ahead, then the rows that only prepare or extend.
  // the Länder registries a subject cites (LAENDER_OF), read when a unit of that subject is assembled
  const laender = new Map();
  const laenderRegistry = (reg) => {
    if (!laender.has(reg)) {
      const f = readJson(path.join(C, reg, 'framework.json'));
      laender.set(reg, { registry: { framework: f, display: readJson(path.join(C, 'display.json')).registries[reg] }, nodes: new Map(f.nodes.map((n) => [n.id, n])) });
    }
    return laender.get(reg);
  };
  function citedStandards(d, L, lw) {
    if (!L.cites || typeof L.cites !== 'object') { bad(lw + ': a ' + d.subject + ' lesson names the Länder lines of its design row (`cites`)'); return []; }
    const rows = [];
    for (const [land, reg] of LAENDER_OF[d.subject]) {
      const ids = L.cites[land] || [];
      if (!Array.isArray(ids)) { bad(lw + ': cites.' + land + ' is not a list'); continue; }
      const R = laenderRegistry(reg);
      for (const id of ids) if (!R.nodes.has(id)) bad(lw + ': ' + id + ' is not a line of ' + reg);
      const id = ids.find((x) => R.nodes.has(x));
      if (!id) continue;
      const s = shown(R.registry, R.nodes.get(id));
      rows.push({ rel: 'teaches', framework: s.framework, code: s.code, title: s.titles[s.titles.length - 1] || null });
    }
    if (!rows.length) bad(lw + ': no Länder line to show');
    return rows;
  }
  function ownStandards(d, L, lw) {
    const [key, reg2] = OWN_CITES[loc + ':' + d.subject], ids = (L.cites || {})[key] || [], R = laenderRegistry(reg2);
    // a lesson names the lines it only prepares for in `cites.prepares` (each a "prepares" row of the crosswalk; an empty
    // list: a lesson of everyday life with no line behind it), and the page says so (2026-12-22)
    const prep = (L.cites || {}).prepares;
    if (!ids.length && !Array.isArray(prep)) bad(lw + ': a ' + d.subject + ' lesson names the curriculum lines of its design row (`cites.' + key + '`)');
    for (const id of prep || []) if (!((cw[L.point] || {}).rows || []).some((r) => r.id === id && r.rel === 'prepares')) bad(lw + ': ' + id + ' is no line this point prepares for in the registry');
    for (const id of ids.concat(prep || [])) if (!R.nodes.has(id)) bad(lw + ': ' + id + ' is not a line of ' + reg2);
    const cited = ids.map((id) => [id, 'teaches']).concat((prep || []).map((id) => [id, 'prepares']));
    return cited.filter(([id]) => R.nodes.has(id)).slice(0, 4).map(([id, rel]) => { const s = shown(R.registry, R.nodes.get(id)); return { rel, framework: s.framework, code: s.code, title: s.titles[s.titles.length - 1] || null }; })
      .filter((x, i, all) => all.findIndex((y) => y.code === x.code && y.title === x.title) === i);
  }
  function lessonStandards(d, L, lw) {
    if (LAENDER_OF[d.subject]) return citedStandards(d, L, lw);
    if (OWN_CITES[loc + ':' + d.subject]) return ownStandards(d, L, lw);
    const e = cw[L.point] || {};
    const plan = BARNEHAGE_PLAN[loc + ':' + d.grade];
    if (plan) {
      // the fagområder (chapter 9) the lesson works with; else those it touches; else the other part of the plan it stands under
      // (no-themes-p) rows of the theme year (theme: true) are shown in the theme year only; its lessons name their own goals (`standards`), movement and art included
      const young = String(d.grade) === 'P', all = (e.rows || []).filter((r) => nodeById.has(r.id) && (nodeById.get(r.id).f === plan || (young && String(nodeById.get(r.id).f).startsWith(plan + '-'))) && (young || !r.theme)), area = all.filter((r) => /^RP\.9\./.test(r.id));
      const named = young && L.standards ? L.standards.map((id) => area.find((r) => r.id === id)).filter(Boolean) : [];
      const own = [named, area.filter((r) => r.rel === 'teaches'), area, all].find((x) => x.length) || [];
      const seen = [...new Map(own.map((r) => { const s = shown(registry, nodeById.get(r.id)), title = s.titles[s.titles.length - 1] || null; return [title, { rel: /^RP\.9\./.test(r.id) ? 'teaches' : 'extends', framework: s.framework, code: s.code, title }]; })).values()];
      return seen.slice(0, 2);
    }
    const YEARS = ['P', 'K', '1', '2', '3', '4', '5', '6'];
    // Danish børnehaveklasse "0"; Mexican preescolar P1 to P3 (P3 = the year before school)
    const YEAR_NAMES = { F: 'K', 0: 'K', P1: 'P', P2: 'P', P3: 'K' };
    // 2026-11-30: Lgr22's förskoleklass rows carry the grade "F" — the K year. Unknown, it read as "teaches" in every
    // unit, so an åk 1 lesson showed a förskoleklass area as its own objective (native review of Stage F-4 sv).
    const span = (g) => { if (loc === 'it' && g === 'P') g = 'P-K'; const xs = String(g || '').split('-').map((x) => YEARS.indexOf(YEAR_NAMES[x] || x)); return xs.length && xs.every((x) => x >= 0) ? [Math.min(...xs), Math.max(...xs)] : null; };
    const unitYear = YEARS.indexOf(String(d.grade));
    const relIn = (r) => { if (r.rel !== 'teaches') return r.rel; const s = span(gradeOf(r)); if (!s || unitYear < 0) return 'teaches'; return s[1] < unitYear ? 'reviews' : s[0] > unitYear ? 'ahead' : 'teaches'; };
    const RANK = { teaches: 0, reviews: 1, ahead: 2, prepares: 3, extends: 4 };
    // A row that only prepares for or extends an objective two or more years away is not shown (a Grade 4 code on a
    // Kindergarten lesson reads as a mistake). A lesson may also NAME the objectives its own pages teach (`standards`:
    // ids of the point's crosswalk rows), because a point is wider than the two or three pages one lesson hands out.
    // Brazil: EI03 (and the computing of educação infantil) is written for 4 AND 5 years, the preschool years and our K year; EI02 stays with the three-year-olds
    const gradeOf = (r) => { const n = loc === 'pt' && r.grade === 'P' ? nodeById.get(r.id) : null; return n && (n.f === 'bncc-educacao-infantil' || n.f === 'bncc-computacao-educacao-infantil') ? 'P-K' : r.grade; };
    const far = (r) => { if (r.rel === 'teaches') return false; const sp = span(gradeOf(r)); return !!sp && unitYear >= 0 && (sp[0] - unitYear >= 2 || unitYear - sp[1] >= 2); };
    // `standardsRel`: where a point of an earlier year is taught by a unit of a later one, the row that only
    // "prepares" for the later objective is, in THIS lesson, taught (the lesson says so; the registry row stays)
    if (L.standardsRel) for (const [id, rel] of Object.entries(L.standardsRel)) if (!['teaches', 'reviews', 'prepares', 'extends'].includes(rel) || !(L.standards || []).includes(id)) bad(lw + ': standardsRel ' + id + ' → ' + rel);
    if (L.standards) for (const id of L.standards) if (!(e.rows || []).some((r) => r.id === id)) bad(lw + ': ' + id + ' is not an objective of this teaching point in the registry');
    // (2026-12-14) a preschool objective (grade P: Head Start ELOF, BNCC educação infantil) is shown only in a preschool
    // unit: on a kindergarten lesson "reviews Head Start ELOF P-MATH 8" is noise beside the school standard it teaches
    const preschoolOnly = (r) => { if (r.theme && unitYear !== 0) return false; const sp = span(gradeOf(r)); return !(sp && sp[1] === 0 && unitYear !== 0 && !(loc === 'es' && unitYear === 1)); };   // Mexico: the three years of preescolar are one fase, the third may look back
    const rows = (e.rows || []).filter((r) => !nodeById.has(r.id) || holds(reg, nodeById.get(r.id).f, d.grade)).filter(preschoolOnly).filter((r) => (L.standards ? L.standards.includes(r.id) : !far(r))).map((r) => Object.assign({}, r, { shown: (L.standardsRel && L.standardsRel[r.id]) || relIn(r) })).sort((a, b) => RANK[a.shown] - RANK[b.shown]).slice(0, 3);
    return rows.filter((r) => nodeById.has(r.id)).map((r) => { const s = shown(registry, nodeById.get(r.id)); return { rel: r.shown, framework: s.framework, code: s.code, title: (L.headings && L.headings[r.id]) || s.titles[s.titles.length - 1] || null, ...(L.goal ? { goal: L.goal } : {}) }; })
      // two rows that read the same (two objectives under one heading, in a registry without codes) are shown once
      .filter((x, i, all) => all.findIndex((y) => y.rel === x.rel && y.framework === x.framework && y.code === x.code && y.title === x.title) === i);
  }

  // A lesson of a PRESCHOOL THEME unit (Stage D-4): a daily block of the theme week on a Kindergarten readiness point.
  // It hands out the EXACT pages its definition names (`pages`: live addresses, each looked at by the pre-K designer
  // for its pictures; a themed copy carries the theme in its address), never a page chosen for it. Its text says what
  // the class does with real things (`routine`), what this block does on each day of the week (`week`: five lines a
  // week), and the one thing the teacher watches for on the observation checklist (`check`). No exit page and no
  // check (a preschool theme has none); a classroom tool or a screen activity only where the definition names one.
  const themePages = new Map();   // page address → the theme unit that hands it out: a page is handed out once in the year
  function themeLesson(d, L, p, tx, lw, n) {
    const weeks = d.weeks || 1;
    if (!L.id) { bad(lw + ': a lesson of a theme unit names itself (id "' + L.point + '#<theme>")'); return null; }
    if (!Array.isArray(L.pages) || L.pages.length < 1 || L.pages.length > 3) { bad(lw + ': a theme lesson hands out 1 to 3 exact pages (`pages`)'); return null; }
    if (L.types || L.led || L.days != null) { bad(lw + ': a theme lesson names its pages (`pages`), never types, `led` or `days`'); return null; }
    if (!tx.routine || tx.routine.length < 120 || tx.routine.length > 450) { bad(lw + ': a theme lesson needs its hands-on routine, 120 to 450 characters (' + (tx.routine || '').length + ')'); return null; }
    if (!Array.isArray(tx.week) || tx.week.length !== 5 * weeks || tx.week.some((s) => !s || s.length > 110)) { bad(lw + ': a theme lesson needs ' + (5 * weeks) + ' day lines (`week`), each 110 characters or fewer'); return null; }
    if (!tx.check || tx.check.length > 90) { bad(lw + ': a theme lesson needs its checklist line (`check`), 90 characters or fewer'); return null; }
    const paper = [];
    for (const slug of L.pages) {
      const code = codeOfSlug(slug), typeId = code && typeIdOf(code);
      if (!typeId) { bad(lw + ': ' + slug + ' is not a worksheet page address'); continue; }
      if (!(p.types || []).includes(typeId) && !(p.sharedTypes || []).includes(typeId)) { bad(lw + ': ' + slug + ' is a page of ' + typeId + ', which does not belong to ' + L.point); continue; }
      const pg = pages.get(typeId);
      const rung = pg && ['easy', 'core', 'hard'].find((r) => pg[r].some((y) => y.slug === slug));
      if (!rung) { bad(lw + ': ' + slug + ' is not a published page in this language'); continue; }
      if (themePages.has(slug)) { bad(lw + ': ' + slug + ' is handed out by ' + themePages.get(slug) + ' too (a page is handed out once in the year)'); continue; }
      if (usedPagesOf(d).has(slug)) { bad(lw + ': ' + slug + ' is handed out twice in the unit'); continue; }
      themePages.set(slug, d.id); usedPagesOf(d).add(slug);
      const entry = pg[rung].find((y) => y.slug === slug);
      const label = L.titles && L.titles[slug];
      const title = label || PAGE_NAMES[slug] || (sheetTitle(strings[typeId]) && sheetTitle(strings[typeId]).replace(/\s*:\s*\{[A-Za-z_]+\}\s*$/, ''));
      if (!title || /\{[A-Za-z_]+\}/.test(title)) { bad(lw + ': the page ' + slug + ' has no title to show (give it one in `titles`)'); continue; }
      const level = { easy: 1, core: 2, hard: 3 }[rung];
      const row = { type: typeId, title, core: slug };
      if (level !== 2) row.level = level;
      if (entry.screen) row.screen = 1;
      // the landing page of a type shows its indexable level-2 page: only that very page links to it
      const a = assets.types[typeId] || {};
      if (a.landing && level === 2 && entry.base) row.landing = a.landing;
      paper.push(row);
    }
    for (const a of paper) if (paper.some((b) => b !== a && b.title === a.title)) { bad(lw + ': two pages carry the title "' + a.title + '" (give one a label of its own: `titles` in the definition)'); break; }
    if (paper.length !== L.pages.length) return null;
    let tool = null;
    if (L.tool) {
      const tc = toolContent[L.tool];
      if (!(toolPoints[L.tool] && (toolPoints[L.tool].points || []).includes(L.point))) bad(lw + ': tool ' + L.tool + ' does not model this teaching point (tools.json)');
      else if (tc && tc.slug && tc.name) tool = { key: L.tool, slug: tc.slug, name: tc.name };
      else bad(lw + ': tool ' + L.tool + ' has no page in this language');
    }
    let screen = null;
    if (L.activity) {
      if (!(p.activities || []).includes(L.activity)) bad(lw + ': activity ' + L.activity + ' does not belong to this teaching point');
      else if (acts.has(L.activity)) screen = Object.assign({ kind: 'activity', id: L.activity }, acts.get(L.activity));
      else bad(lw + ': activity ' + L.activity + ' is not live in this language');
    }
    let maker = null;
    const mk = assets.types[paper[0].type] && assets.types[paper[0].type].maker;
    if (mk && makerNames[mk] && makerCopy[mk]) maker = { id: mk, name: makerNames[mk], slug: makerCopy[mk].slug, template: paper[0].type };
    const lesson = { n, point: L.point, id: L.id, strand: L.strand, title: tx.title, objective: tx.objective, standards: lessonStandards(d, L, lw), paper };
    lesson.routine = tx.routine;
    if (tool) lesson.tool = tool;
    if (screen) lesson.screen = screen;
    if (maker) lesson.maker = maker;
    lesson.note = { mistake: tx.note.mistake, words: tx.note.words, watch: tx.note.watch };
    lesson.week = tx.week.slice();
    lesson.check = tx.check;
    lesson.days = themeDays(weeks);
    return lesson;
  }
  const unitPages = new Map();
  const usedPagesOf = (d) => { if (!unitPages.has(d.id)) unitPages.set(d.id, new Set()); return unitPages.get(d.id); };

  const seenSlug = new Set(), seenId = new Set();
  const seenLesson = new Map();   // lesson key (its id, or its point) → the unit that holds it: a key stands once in a language
  const units = [];
  for (const d of defs) {
    const where = loc + ' unit ' + d.id;
    if (seenId.has(d.id)) bad(where + ': id used twice'); seenId.add(d.id);
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(d.slug || '')) bad(where + ': slug "' + d.slug + '" is not url-safe');
    if (seenSlug.has(d.slug)) bad(where + ': slug used twice'); seenSlug.add(d.slug);
    for (const k of ['title', 'metaTitle', 'metaDescription', 'grade', 'subject']) if (!d[k]) bad(where + ': no ' + k);
    const lessons = [];
    const usedPages = new Set();
    // A PRESCHOOL THEME unit (Stage D-4): grade P, one or two weeks, a month of the school year, and exactly the four
    // daily blocks in their order, each a named lesson on a Kindergarten readiness point with its exact pages.
    // (2026-12-14, English curriculum E5: a preschool objective the theme week teaches too is a SECOND lesson of the
    // block it belongs to, right after that block's first lesson, e.g. literacy, literacy, math, science, motor: a short
    // second routine of the same daily block. Every block keeps its first lesson; the order of the blocks is unchanged.)
    // (2026-12-16, English Texas TX5: the Texas pre-K guidelines and the Letter of the Week give some blocks a THIRD
    // lesson, e.g. the literacy block of Bugs: word cards, first sound and the rest, Letter of the Week: Ll. A block
    // holds at most three lessons.)
    // (2026-12-16, English Texas TX6: the last Texas pre-K outcomes give five blocks a FOURTH lesson, e.g. the literacy
    // block of School: word cards, story questions, clap the words, inside and outside voices. A block holds at most
    // four lessons; a theme unit keeps its one or two weeks.)
    const themeUnit = d.subject === THEME_SUBJECT;
    if (themeUnit) {
      if (String(d.grade) !== 'P') bad(where + ': a theme unit is a preschool unit (grade P)');
      if (![1, 2].includes(d.weeks)) bad(where + ': a theme unit is one or two weeks (weeks ' + d.weeks + ')');
      if (!monthsOf(loc).includes(d.month)) bad(where + ': a theme unit names its month of the school year (' + d.month + ')');
      const strands = d.lessons.map((L) => L.strand), at = strands.map((s) => THEME_STRANDS.indexOf(s));
      const inOrder = at.every((x, i) => x >= 0 && (i === 0 || x >= at[i - 1])) && THEME_STRANDS.every((s) => strands.includes(s));
      const tooMany = THEME_STRANDS.some((s) => strands.filter((x) => x === s).length > 4);
      if (!inOrder || tooMany) bad(where + ': a theme unit has the four blocks ' + THEME_STRANDS.join(', ') + ' in this order, a block with at most four lessons (has ' + strands.join(', ') + ')');
    } else if (String(d.grade) === 'P') bad(where + ': a preschool unit is a theme unit');
    for (const [i, L] of d.lessons.entries()) {
      const lw = where + ' lesson ' + (i + 1) + ' (' + L.point + ')';
      const p = points.get(L.point);
      if (!p) { bad(lw + ': no such teaching point'); continue; }
      // A point may carry several lessons (Part 12.2: "this standard needs more than one lesson"). A further lesson
      // names itself: id = "<point>#<name>", and its title, objective and note stand under that id. The point's first
      // lesson has no id and reads the point's own texts.
      if (L.id != null && !(typeof L.id === 'string' && L.id.startsWith(L.point + '#') && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(L.id.slice(L.point.length + 1)))) { bad(lw + ': the lesson id "' + L.id + '" is not "' + L.point + '#<kebab-name>"'); continue; }
      const key = L.id || L.point;
      if (seenLesson.has(key)) { bad(lw + ': ' + key + ' is a lesson of ' + seenLesson.get(key) + ' already (a second lesson on a point needs an id of its own)'); continue; }
      seenLesson.set(key, d.id);
      const tx = text[key];
      if (!tx || !tx.title || !tx.objective || !tx.note || !tx.note.mistake || !tx.note.words || !tx.note.watch) { bad(lw + ': ' + (L.id ? 'the lesson ' + L.id : 'the point') + ' has no title, objective and full teacher note in points/' + loc + '.json'); continue; }
      if (themeUnit) { const tl = themeLesson(d, L, p, tx, lw, lessons.length + 1); if (tl) lessons.push(tl); continue; }

      // A lesson the teacher LEADS without a page (`led`: a routine with real objects, a number talk): it hands out no
      // worksheet, and its text says what the class does (`routine`). The routine is one of its two real assets; the
      // other is a tool or practice on screen.
      const led = !!L.led;
      if (led && (L.types || []).length) { bad(lw + ': a lesson the teacher leads names no worksheet type'); continue; }
      if (led && (!tx.routine || tx.routine.length < 120)) { bad(lw + ': a lesson the teacher leads needs its routine (what the class does, 120 characters or more) in points/' + loc + '.json'); continue; }
      if (!led && !(L.types || []).length) { bad(lw + ': no worksheet type (only a lesson the teacher leads, `led`, has none)'); continue; }
      // paper: the worksheet types the unit names, each with its core page and, where published, an easier and a harder one
      const paper = [];
      for (const typeId of L.types || []) {
        // a type at home in another point may serve this one too where the point names it (`sharedTypes`, build-points.js)
        if (!p.types.includes(typeId) && !(p.sharedTypes || []).includes(typeId)) { bad(lw + ': type ' + typeId + ' does not belong to this teaching point'); continue; }
        const pg = pages.get(typeId);
        // a type made per picture or per letter carries a placeholder in its title ("Color by Number: {UNIT}"): the unit
        // names the type, so a placeholder at the end is dropped; one in the middle of a title cannot be shown
        const label = L.titles && L.titles[typeId];
        const title = label || (sheetTitle(strings[typeId]) && sheetTitle(strings[typeId]).replace(/\s*:\s*\{[A-Za-z_]+\}\s*$/, ''));
        if (title && /\{[A-Za-z_]+\}/.test(title)) { bad(lw + ': the title of type ' + typeId + ' carries a placeholder (' + title + ')'); continue; }
        // the level the lesson hands out as its core page: 2 unless the lesson names another (`core`), because some
        // types teach a different step at each level (plus over the ten at level 1, plus and minus at level 2)
        const lv = (L.core && L.core[typeId]) || 2;
        if (![1, 2, 3].includes(lv)) { bad(lw + ': core level ' + lv + ' of type ' + typeId); continue; }
        const RUNG = { 1: 'easy', 2: 'core', 3: 'hard' };
        if (!pg || !pg[RUNG[lv]].length || !title) { bad(lw + ': type ' + typeId + ' has no published ' + (lv === 2 ? 'core page' : 'page at level ' + lv) + ' or no title in this language'); continue; }
        // `avoid`: a page the lesson does not hand out, by its address (a page known to print an error that waits for its
        // fix, e.g. a wrong plural of the picture vocabulary: the next page of the level is taken)
        // `prefer`: the pages the lesson hands out first, in its order (2026-11-20: new readers sorted before the Level A book)
        const free = (y) => !usedPages.has(y.slug) && !(L.avoid || []).includes(y.slug);
        const pick = (r) => { const x = (L.prefer || []).map((p) => pg[r].find((y) => y.slug === p && free(y))).find(Boolean) || pg[r].find(free); if (x) usedPages.add(x.slug); return x || null; };
        // `noHard`: the next level of a type can teach ANOTHER step (level 2 of Add and Subtract Tens is subtraction only): a
        // lesson that teaches only the step of its own level names the type there and offers no harder page of it
        const core = pick(RUNG[lv]), easy = lv > 1 && !(L.noEasy || []).includes(typeId) ? pick(RUNG[lv - 1]) : null,   /* `noEasy`: the level below can be ANOTHER kind of task too (Draw and Solve: level 1 some come, level 2 some go) */ hard = lv < 3 && !(L.noHard || []).includes(typeId) ? pick(RUNG[lv + 1]) : null;
        if (!core) { bad(lw + ': every page of type ' + typeId + ' at level ' + lv + ' is handed out by an earlier lesson of the unit'); continue; }
        const a = assets.types[typeId] || {};
        // a lesson may give a page a label of its own (`titles`), where two of its pages print the same title
        const row = { type: typeId, title: (L.titles && L.titles[typeId]) || PAGE_NAMES[core.slug] || title, core: core.slug };
        if (lv !== 2) row.level = lv;
        if (easy) row.easy = easy.slug;
        if (hard) row.hard = hard.slug;
        if (core.screen) row.screen = 1;
        // the landing page of a type shows its level-2 page: a lesson that hands out another level links to that page itself
        if (a.landing && lv === 2) row.landing = a.landing;
        paper.push(row);
      }
      for (const a of paper) if (paper.some((b) => b !== a && b.title === a.title)) { bad(lw + ': two worksheets carry the title "' + a.title + '" (give one a label of its own: `titles` in the definition)'); break; }
      // exit ticket: one more core page of the lesson's first type that the lesson has not handed out; a lesson whose
      // LAST worksheet is its aim names it (`exitType`: the open number houses after the half-filled ones)
      let exit = null;
      if (L.exitType && !paper.some((r) => r.type === L.exitType)) bad(lw + ': exitType ' + L.exitType + ' is not a worksheet of the lesson');
      if (paper.length) {
        const xr = (L.exitType && paper.find((r) => r.type === L.exitType)) || paper[0];
        const pg = pages.get(xr.type);
        // one more page of the SAME level as the lesson's core page
        // a page the lesson avoids is no exit ticket either (2026-11-16: a Level B little book after a Level A lesson)
        const xl = pg[{ 1: 'easy', 2: 'core', 3: 'hard' }[xr.level || 2]], xfree = (y) => !usedPages.has(y.slug) && !(L.avoid || []).includes(y.slug);
        const x = (L.prefer || []).map((p) => xl.find((y) => y.slug === p && xfree(y))).find(Boolean) || xl.find(xfree);
        if (x) { usedPages.add(x.slug); exit = { slug: x.slug, title: xr.title }; }
      }
      // the tool on the projector: the unit's choice, else the first tool that models this point
      const toolKey = L.tool === null ? null : (L.tool || Object.keys(toolPoints).find((k) => (toolPoints[k].points || []).includes(L.point)) || null);
      let tool = null;
      if (toolKey) {
        const tc = toolContent[toolKey];
        if (L.tool && !(toolPoints[toolKey] && (toolPoints[toolKey].points || []).includes(L.point))) bad(lw + ': tool ' + toolKey + ' does not model this teaching point (tools.json)');
        if (tc && tc.slug && tc.name) tool = { key: toolKey, slug: tc.slug, name: tc.name };
        else if (L.tool) bad(lw + ': tool ' + toolKey + ' has no page in this language');
      }
      // on screen: a live activity of the point (the unit's choice first), else a page of the lesson with a screen version
      const actId = L.activity === null ? null : (L.activity || (p.activities || []).find((a) => acts.has(a)) || null);
      let screen = null;
      if (actId) {
        if (!(p.activities || []).includes(actId)) bad(lw + ': activity ' + actId + ' does not belong to this teaching point');
        else if (acts.has(actId)) {
          screen = Object.assign({ kind: 'activity', id: actId }, acts.get(actId));
          // "Even or Odd? — Number Sense for Grade 2" in a Kindergarten unit: when the part after the dash names
          // another grade, only the activity's name is shown; the unit's own grade word is dropped as needless
          const cut = screen.title.split(' — ');
          const GW = { K: 'Kindergarten', 1: 'Grade 1', 2: 'Grade 2', 3: 'Grade 3' }[d.grade] || null;
          if (cut.length === 2 && /Kindergarten|Grade [0-9]/.test(cut[1])) screen.title = GW && cut[1].includes(GW) ? (cut[0] + ' — ' + cut[1].split(GW).join('').replace(/\s*\|\s*$|\s+for\s*$|^\s*\|\s*/g, '').replace(/\s{2,}/g, ' ').trim()).replace(/ — $/, '') : cut[0];
          // Swedish: an activity's page title carries a year ("… för åk 2", "… i förskoleklass", "| Åk 1"), and the
          // Swedish units place a lesson by Swedish practice, often in another year than that title names. The year
          // is on the unit page already, so the lesson shows the activity's name without it.
          if (loc === 'sv') screen.title = svActivityName(screen.title);
          // French, Norwegian, Dutch (2026-12-07): the same for "… | groep 3", "… | 1. trinn", "… | Maternelle"
          if (GRADE_TAIL[loc]) screen.title = tailFreeActivityName(screen.title, GRADE_TAIL[loc]);
          if (RULED.includes(loc)) screen.title = gradeFree(loc, screen.title);
        }
        else if (L.activity) bad(lw + ': activity ' + actId + ' is not live in this language');
      }
      // (the indexable page of a type is often print-only while its further copies have the Check button)
      if (!screen) {
        for (const r of paper) {
          // a page the lesson has not handed out comes first: it is something more to do, not the same page twice
          const pool = pages.get(r.type)[{ 1: 'easy', 2: 'core', 3: 'hard' }[r.level || 2]];   // the level the lesson hands out
          // a lesson that names its pages (`prefer`) keeps to them on screen too: the first of them not yet handed out,
          // else the lesson's own page again (the K Level A reading lesson, 2026-11-22: the first free page with a
          // screen was a Level C book); a lesson without `prefer` is unchanged
          const pref = (L.prefer || []).map((s) => pool.find((y) => y.slug === s && y.screen)).filter(Boolean);
          const x = pref.length
            ? pref.find((y) => !usedPages.has(y.slug)) || pool.find((y) => y.screen && y.slug === r.core) || pref[0]
            : pool.find((y) => y.screen && !usedPages.has(y.slug)) || pool.find((y) => y.screen && y.slug === r.core);
          // a reader book read on screen (K-628, K-629: the page-turn screen, 2026-11-22) is a book to read, not a page
          // that checks answers: the unit page and the guide say so (ui.slotScreenBook)
          if (x) { usedPages.add(x.slug); screen = { kind: 'page', slug: x.slug, title: r.title, ...(READER_BOOK_TYPES.has(r.type) ? { book: 1 } : {}) }; break; }
        }
      }
      // make more: the maker of the lesson's first type
      let maker = null;
      const mk = paper.length && assets.types[paper[0].type] && assets.types[paper[0].type].maker;
      if (mk && makerNames[mk] && makerCopy[mk]) maker = { id: mk, name: makerNames[mk], slug: makerCopy[mk].slug, template: paper[0].type };
      // the national objective, at most three (lessonStandards)
      const standards = lessonStandards(d, L, lw);

      // two real assets: worksheet types, a tool, practice on screen. Practice on screen is an activity, or a page with
      // a Check button that is NOT one of the pages the lesson hands out on paper (the same page twice is one asset).
      // A lesson that hands out pages may ALSO have a hands-on routine (2026-11-23, Stage D-3: a Kindergarten science
      // investigation, a role-play, a sort with real objects; the page records it). It is a real asset like a led lesson's,
      // with the same floor: what the class does, with what, 120 characters or more.
      const handsOn = !led && tx.routine ? tx.routine : null;
      if (handsOn && handsOn.length < 120) { bad(lw + ': a hands-on routine needs 120 characters or more'); continue; }
      const real = paper.length + (tool ? 1 : 0) + (screen && (screen.kind === 'activity' || !paper.some((r) => r.core === screen.slug)) ? 1 : 0) + (led ? 1 : 0) + (handsOn ? 1 : 0);
      if (real < 2) bad(lw + ': fewer than two real assets (' + real + ')');
      const lesson = { n: lessons.length + 1, point: L.point, title: tx.title, objective: tx.objective, standards, paper };
      if (L.id) lesson.id = L.id;
      if (led) { lesson.led = true; lesson.routine = tx.routine; } else if (handsOn) lesson.routine = handsOn;
      if (tool) lesson.tool = tool;
      if (screen) lesson.screen = screen;
      if (exit) lesson.exit = exit;
      if (maker) lesson.maker = maker;
      lesson.note = { mistake: tx.note.mistake, words: tx.note.words, watch: tx.note.watch };
      // a writing lesson whose pages take three class days says so in its definition (pacing.js)
      if (L.days != null && CONTENT_AREAS.has(d.subject)) {
        // an investigation of a content area: its third session is the rest of the investigation (pacing.js)
        if (L.days !== 3 || !lesson.routine || led || String(d.grade) === 'K' || String(d.grade) === 'P') bad(lw + ': a content-area definition may claim only a third session, from Grade 1 on, for a lesson with a hands-on routine');
        else lesson.investigateDays = 3;
      } else if (L.days != null) {
        if (L.days !== 3 || paper.length < 2 || String(d.grade) === 'K' || String(d.grade) === 'P') bad(lw + ': a definition may claim only a third day, from Grade 1 on, for a lesson with two page types');
        else lesson.writeDays = 3;
      }
      // a planned school year (pacing.js, Dutch rekenen 2026-12-22): what the definition says this lesson takes
      for (const k of ['planDays', 'withLesson', 'extra', 'start']) if (L[k] != null) lesson[k] = L[k];
      // the class days this lesson carries, by what it holds (scripts/units/pacing.js, Part 4.8)
      lesson.days = lessonDays(d.grade, lesson, { loc, subject: d.subject });
      lessons.push(lesson);
    }
    if (lessons.length < MIN_LESSONS) bad(where + ': ' + lessons.length + ' lessons (at least ' + MIN_LESSONS + ')');
    const unit = themeUnit
      // a theme unit is its week or two: five days a week, no end days (pacing.js)
      ? { id: d.id, slug: d.slug, status: d.status || 'pilot', grade: d.grade, subject: d.subject, title: d.title, metaTitle: d.metaTitle, metaDescription: d.metaDescription, month: d.month, days: themeDays(d.weeks || 1), weeks: d.weeks || 1, lessons }
      : { id: d.id, slug: d.slug, status: d.status || 'pilot', grade: d.grade, subject: d.subject, title: d.title, metaTitle: d.metaTitle, metaDescription: d.metaDescription, days: unitDays(d.grade, lessons, { loc, subject: d.subject, endDays: d.endDays }), weeks: unitWeeks(d.grade, lessons, { loc, subject: d.subject, id: d.id, endDays: d.endDays }), ...(d.endDays ? { endDays: d.endDays } : {}), ...(d.remark ? { remark: d.remark } : {}), lessons };
    // "{L}" and "{W}" in a description are the counted lessons and weeks (125 German pages showed them raw, 2026-12-22)
    for (const k of ['title', 'metaTitle', 'metaDescription']) if (typeof unit[k] === 'string') unit[k] = unit[k].split('{L}').join(String(lessons.filter((l) => !l.extra && !l.start).length)).split('{W}').join(String(unit.weeks));
    units.push(unit);
  }
  // YEAR PLANS (scope and sequence, Part 4.4): the units of one grade and subject in teaching order, with the weeks
  // each one takes. A plan says how many weeks its lessons fill; it never claims a whole school year.
  const plans = [];
  const planned = new Set();
  for (const p of defsFile.plans || []) {
    const where = 'plan ' + p.id;
    for (const k of ['id', 'slug', 'title', 'metaTitle', 'metaDescription', 'grade', 'subject']) if (!p[k]) bad(where + ': no ' + k);
    if ((p.units || []).length < MIN_PLAN_UNITS) bad(where + ': ' + (p.units || []).length + ' units (at least ' + MIN_PLAN_UNITS + ')');
    let week = 0;
    // SOCIAL STUDIES has two sessions a week (pacing.js), so a unit of four lessons (2 + 2 + 2 + 2 sessions and the three
    // of its end) is five and a half weeks: the next unit starts in the middle of that week, and the plan counts the weeks
    // its SESSIONS fill (2026-11-24, the Kindergarten social studies plan: 55 sessions are 28 weeks, not the 30 that five
    // rounded units would claim inside the year design's 28 teaching weeks). A unit still says "about N weeks" (its own
    // rounding). The other subjects keep whole-unit weeks: their live plans state their weeks in indexed titles.
    // German Sachunterricht (three sessions a week) counts its weeks the same way: its year design counts sessions
    // (Klasse 2: 99 sessions in 33 teaching weeks), while whole-unit weeks would make 36
    const sharedWeeks = p.subject === 'social' || p.subject === 'sachunterricht';
    let sessions = 0;
    const spw = sessionsAWeek(p.grade, { loc, subject: p.subject });
    const rows = [];
    for (const id of p.units || []) {
      const u = units.find((x) => x.id === id);
      if (!u) { bad(where + ': ' + id + ' is no unit'); continue; }
      if (u.grade !== p.grade || u.subject !== p.subject) bad(where + ': ' + id + ' is a unit of grade ' + u.grade + ' ' + u.subject);
      if (planned.has(id)) bad(where + ': ' + id + ' is in two plans');
      planned.add(id);
      // (fi-units-math-1, 2026-12-25) OPS 2014 numbers the goals of every subject from T1: a code of another subject carries its mark (a maths plan: YM T13)
      const MARK = { 'Matematiikka': 'MA', 'Ympäristöoppi': 'YM', 'Suomen kieli ja kirjallisuus': 'AI', 'Kuvataide': 'KU', 'Käsityö': 'KS', 'Liikunta': 'LI', 'Musiikki': 'MU', 'Uskonto': 'UE', 'Elämänkatsomustieto': 'ET' };
      const subjectMark = (x) => (loc === 'fi' && MARK[String(x.title).split(',')[0]]) || '', ownMark = { math: 'MA', thinking: 'MA', literacy: 'AI', science: 'YM', social: 'YM' }[u.subject];
      const standards = [...new Set(u.lessons.flatMap((l) => l.standards.filter((x) => x.rel === 'teaches' && x.code).map((x) => (subjectMark(x) && ownMark && subjectMark(x) !== ownMark ? subjectMark(x) + ' ' : '') + x.code)))];
      const cal = CALENDAR[u.id];   // units that run side by side name their own weeks (pacing.js)
      const start = p.free ? startWeek(p.free, week, u.weeks) : null;   // a planned school year steps over its free weeks
      if (p.free && !start) bad(where + ': ' + id + ' (' + u.weeks + ' weeks from week ' + (week + 1) + ') runs over a free week');
      const from = cal ? cal[0] : p.free ? start : sharedWeeks ? Math.floor(sessions / spw) + 1 : week + 1;
      const to = cal ? cal[1] : p.free ? start + u.weeks - 1 : sharedWeeks ? Math.ceil((sessions + u.days) / spw) : week + u.weeks;
      const row = { id: u.id, slug: u.slug, title: u.title, weeks: u.weeks, from, to, lessons: u.lessons.map((l) => l.title), standards };
      // the lessons outside the weeks, and the pairs taught as one lesson (lesson numbers)
      const outside = u.lessons.filter((l) => l.extra).map((l) => l.n), starts = u.lessons.filter((l) => l.start).map((l) => l.n), pairs = u.lessons.filter((l) => l.withLesson).map((l) => [l.withLesson, l.n]);
      if (outside.length) row.outside = outside;
      if (starts.length) row.starts = starts;
      if (pairs.length) row.pairs = pairs;
      // a theme plan runs through the months of the school year in order: the plan page groups its weeks by month
      if (u.month) {
        const prev = rows.length ? rows[rows.length - 1].month : null;
        if (prev && monthsOf(loc).indexOf(u.month) < monthsOf(loc).indexOf(prev)) bad(where + ': ' + u.id + ' (' + u.month + ') comes after a unit of ' + prev);
        row.month = u.month;
      }
      rows.push(row);
      sessions += u.days;
      week = cal ? Math.max(week, to) : sharedWeeks || p.free ? to : week + u.weeks;
    }
    for (const f of p.free || []) week = Math.max(week, f.week);
    // every unit of the grade and subject is in a plan of that grade and subject: in this one, or in its companion plan of
    // further units to choose from (German Sachunterricht, 2026-12-17: plan-<g>-sachunterricht-themen beside the year plan;
    // a unit is in one plan only, gate P7)
    const sameKind = (defsFile.plans || []).filter((q) => q.grade === p.grade && q.subject === p.subject);
    for (const u of units) if (u.grade === p.grade && u.subject === p.subject && !sameKind.some((q) => (q.units || []).includes(u.id))) bad(where + ': the unit ' + u.id + ' of this grade and subject is not in the plan');
    const live = rows.length > 0 && rows.every((r) => units.find((x) => x.id === r.id).status === 'live');
    // the plan is named after the framework most of its codes come from; the code of ANOTHER framework says its own name
    // (2026-12-23: German Sachunterricht has LehrplanPLUS and Lehrplan Sachsen, "Kl. 1/2, LB 1" stood under LehrplanPLUS)
    const taught = (id) => units.find((x) => x.id === id).lessons.flatMap((l) => l.standards).filter((x) => x.rel === 'teaches' && x.code);
    const many = new Map(); for (const r of rows) for (const x of taught(r.id)) many.set(x.framework, (many.get(x.framework) || 0) + 1);
    const framework = [...many.keys()].sort((x, y) => many.get(y) - many.get(x))[0] || null;
    if (many.size > 1) for (const r of rows) r.standards = [...new Set(taught(r.id).map((x) => (x.framework === framework ? '' : x.framework + ' ') + x.code))];
    // {units} and {weeks} in a plan's page title and description are filled in here, so they always say what the plan holds
    const said = (t) => String(t || '').replace('{units}', String(rows.length)).replace('{weeks}', String(week));
    for (const r of rows) r.standards.sort((x, y) => x.localeCompare(y, 'en', { numeric: true }));
    plans.push({ id: p.id, slug: p.slug, status: live ? 'live' : 'pilot', grade: p.grade, subject: p.subject, title: said(p.title), metaTitle: said(p.metaTitle), metaDescription: said(p.metaDescription), weeks: week, framework, ...(p.choice ? { choice: true } : {}), ...(p.free ? { free: p.free } : {}), units: rows });
  }
  return { file: { $comment: 'GENERATED by scripts/units/assemble.js from defs/' + loc + '.json, points/' + loc + '.json, the content graph and the curriculum registry. Do not edit by hand.', locale: loc, units: loc === 'fr' ? frTypo(units) : units, plans: loc === 'fr' ? frTypo(plans) : plans }, problems };
}

// FRENCH TYPOGRAPHY (2026-12-22, native reviewer): written once, when the file is made. A no-break space (U+00A0) inside « »
// and before a colon, a narrow one (U+202F) before ? ! and ;, and the typographic apostrophe. Only a space that is there
// changes its kind: none is added, so 8:30, an address or an id stays as it is; and only the running-text fields are read.
const FR_TEXT = new Set(['title', 'metaTitle', 'metaDescription', 'objective', 'routine', 'mistake', 'words', 'watch', 'name', 'lessons', 'week', 'check']);
const frText = (s) => require('../daily/fr-spaces.js').frSums(s).replace(/«[ \u00a0\u202f]/g, '«\u00a0').replace(/[ \u00a0\u202f]»/g, '\u00a0»').replace(/(?<!«)[ \u00a0\u202f]:/g, '\u00a0:').replace(/(?<!«)[ \u00a0\u202f](?=[?!;])/g, '\u202f').replace(/'/g, '\u2019');
const frTypo = (v, key) => (typeof v === 'string' ? (FR_TEXT.has(key) ? frText(v) : v) : Array.isArray(v) ? v.map((x) => frTypo(x, key)) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, frTypo(x, k)])) : v);

const fileText = (f) => JSON.stringify(f, null, 1) + '\n';

if (require.main === module) {
  const loc = arg('loc', 'en');
  const { file, problems } = assemble(loc);
  for (const p of problems) console.log('FAIL  ' + p);
  if (problems.length) { console.log(problems.length + ' problem(s); nothing written'); process.exit(1); }
  const out = path.join(REPO, 'frontend', 'content', 'units', 'units.' + loc + '.json');
  if (has('check')) {
    const have = fs.existsSync(out) ? fs.readFileSync(out, 'utf8').replace(/\r\n/g, '\n') : '';
    if (have !== fileText(file)) { console.log('FAIL  ' + path.relative(REPO, out) + ' is not what assemble.js writes'); process.exit(1); }
    console.log(loc + ': units file is current');
  } else {
    fs.writeFileSync(out, fileText(file));
    console.log(loc + ': ' + file.units.length + ' unit(s), ' + file.units.reduce((n, u) => n + u.lessons.length, 0) + ' lessons, ' + file.plans.length + ' year plan(s) → ' + path.relative(REPO, out));
  }
}
module.exports = { assemble, fileText, frText };
