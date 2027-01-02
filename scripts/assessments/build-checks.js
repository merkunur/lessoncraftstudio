#!/usr/bin/env node
/**
 * Builds the UNIT CHECKS of a language (Daily Teaching System, Part 7.1; design: docs/daily-teaching-system/
 * PART-7-DESIGN.md): per unit two forms (A before the unit, B after it) from one blueprint, and their keys.
 *
 * The blueprint is the unit itself: for each lesson, in order, the cards of the first worksheet type the lesson hands
 * out that is built of cards carrying their answers (lib/cut-cards.js). A section is the cards of one lesson under the
 * worksheet's own instruction line. Form B is the same blueprint with another seed and another picture theme; no
 * card of B asks what a card of A asks. The key is the form's own markup with the answers shown.
 *
 *   node scripts/assessments/build-checks.js --loc=en [--subject=math] [--grades=K,1] [--unit=<id>] [--png]
 *     → out/assessments/<loc>/<unit id>/{check-a,check-b,key-a,key-b}.pdf   (+ page pictures with --png)
 *   … --reprint --to=<folder>     the published checks printed again, the same cards (see REPRINT); --no-says: a key that was printed without the picture names keeps none
 *     → out/assessments/<loc>/checks.json   what was built (read by the next steps: the teacher pages, the unit page)
 *
 * A unit gets a check when at least MIN_SECTIONS of its lessons have such a type; the others are named in checks.json.
 *
 * (Stage C-2, 2026-11-22) THE CHECKS OF THE YEAR: --year builds the checks of the beginning, middle and end of the year
 * from their blueprint (scripts/assessments/year/<loc>.json, written by year/draft.js). Each is a synthetic unit
 * { id: 'year-<grade>-<subject>-<time>', title, grade, subject, lessons } whose lessons are copies of their source
 * lessons carrying `unitId` (and taking only the worksheet type their unit check's part takes, at the blueprint's level).
 * Every ruling of a lesson is read from its SOURCE unit (rulesFor(l.unitId || u.id)); the seeds are the year check's
 * own (check|year-…|A), and no box may print what a box of a unit check prints (lib/task-print.js; the unit checks'
 * prints: year/unit-tasks.<loc>.json, written by assemble.js --unit-tasks); where the pool allows, a check also keeps
 * clear of the boxes of the checks of the year built before it (the order of the blueprint: end, middle, beginning).
 *   node scripts/assessments/build-checks.js --loc=en --year [--unit=<year check id>] [--png] [--debug]
 *     → out/assessments/<loc>/year/<id>/…, out/assessments/<loc>/year/checks.json, out/teacher-files/<loc>/checks/<id>/
 * A unit build (without --year) is byte for byte what it was.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const url = require('url');
const crypto = require('crypto');
const puppeteer = require('puppeteer');
const { PDFDocument } = require('pdf-lib');
const REPO = path.join(__dirname, '..', '..');
const WG = path.join(REPO, 'scripts', 'worksheet-gen');
const { buildPage } = require(path.join(WG, 'page', 'shell.js'));
const { apply: nativePages } = require(path.join(WG, 'lib', 'native-pages.js'));   // a language's own page and check cards of a type (types/_shared/native/)
const { cutCards } = require('./lib/cut-cards.js');
const { splitShared } = require('./lib/reads');
const arg = (k, d) => { const a = process.argv.find((x) => x.startsWith('--' + k + '=')); return a ? a.split('=').slice(1).join('=') : d; };
const has = (k) => process.argv.includes('--' + k);
const loc = arg('loc', 'en');
// (Stage C-2) the checks of the year; (Stage C-3) the placement checks: a synthetic check of lessons across grades, built
// by the same machinery (YEAR stands for both; PLACEMENT for what only the placement checks do)
const PLACEMENT = has('placement');
const YEAR = has('year') || PLACEMENT;
const { taskPrint } = require('./lib/task-print');
// (Stage F, T3, 2026-12-13) --screen: the forms on screen (lib/screen-form.js) of the PUBLISHED checks, nothing else: the
// cards are chosen as for print and must be the committed ones card for card; then each form's child page is read
// (answers out, beside it) into out/check-screens/<loc>/<check id>/<a|b>.json. No PDF, no list, no folder of out/assessments
// is written or removed.
const SCREEN = has('screen');
// (2026-12-23) --reprint --to=<folder>: the PDFs of the PUBLISHED checks printed again, card for card the committed ones (chosen as --screen
// chooses them), after a change of the page around the cards (its footer, its fonts). Writes <folder>/<check id>/{check,key}-{a,b}.pdf and nothing else;
// a check whose committed cards cannot all be cut today is named and not printed.
const REPRINT = has('reprint');
if (REPRINT && !arg('to')) throw new Error('--reprint needs --to=<folder>');
const PIN = SCREEN || REPRINT;
/** (--screen) a printed card that today's pool no longer cuts, from the cut cache (scripts/assessments/screen-recover-index.js);
 *  only while every picture it shows is still in the picture cache, and with the style sheet its cut had */
const RECOVER = PIN ? (() => { try { return JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'out', 'assessments', '_screen-recover.json'), 'utf8')); } catch (e) { return {}; } })() : {};
// (nl-units-world-2, 2026-12-23) _screen-paper.json: { "<loc>|<check>|<form>|<part>|<box>": { f, i, type } }, the printed card itself in the cut cache,
// for a box whose task is cut today with another drawing only (seven nectarines printed, seven papayas today)
const PAPER_CUT = PIN ? (() => { try { return JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'out', 'assessments', '_screen-paper.json'), 'utf8')); } catch (e) { return {}; } })() : {};
function recovered(sig, plan, form, own) {
  const r = own || RECOVER[loc + '|' + sig];
  if (!r || r.type !== plan.type) return null;
  let j; try { j = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'out', 'assessments', '_cut-cache', r.f), 'utf8')); } catch (e) { return null; }
  const c = j.cards && j.cards[r.i];
  if (!c) return null;
  const files = (c.html + (c.keyHtml || '')).match(/file:\/\/\/[^"')\s]+/g) || [];
  if (files.some((u) => !fs.existsSync(decodeURIComponent(u.slice(8))))) return null;
  const pool = form === 'A' ? plan.a : plan.b;
  for (const st of j.styles || []) if (!pool.styles.includes(st)) pool.styles.push(st);
  return c;
}
const { SCREEN_READ, webUrls, drawnWhy, eitherOrder } = require('./lib/screen-form');
const MIN_SECTIONS = 3;
// a page of another level than 2 may print a direction of its own (i18n/level-instructions.json): the check's part of a
// lesson that hands out that level says that line, not the type's general one
const LEVEL_LINES = JSON.parse(fs.readFileSync(path.join(WG, 'i18n', 'level-instructions.json'), 'utf8'));
// (an entry may be { title, instruction }: a level that also prints its own title — the direction is its instruction)
const levelLine = (p) => { const e = (p.level && p.level !== 2 && ((LEVEL_LINES[p.type] || {})[String(p.level)] || {})[loc]) || null; return e && typeof e === 'object' ? (e.instruction || null) : e; };
const CARD_MAX = 460;                         // a taller card is most of a page: not a task of a short check
const SECTION_MAX = 330;                      // the cards of a section are at most this tall together
const KEY_GROW = 120;                         // a part's row grows by at most this much for its key (the key prints the other right answers)
const SEEDS = 8;                              // worksheet pages built per form and type, to choose a section's cards from
const GAP = 12;                               // between two sections of a page
const AIR = 16;                               // added to a card's own height (cut-cards.js: nh), so that it does not stand tight
const tall = (c) => Math.min(c.h, (c.nh || c.h) + AIR);
const THEMES = { A: 'animals', B: 'fruits' };  // the picture theme of a form's themed cards
const ui = JSON.parse(fs.readFileSync(path.join(REPO, 'frontend', 'content', 'assessments', 'ui.' + loc + '.json'), 'utf8'));
// what a reader of the checks ruled: sections left out, directions reworded for cut cards, units without a check
const rulesFile = path.join(__dirname, 'lists', loc + '.json');
const baseRules = { drop: {}, instruction: {}, noCheck: {}, ...(fs.existsSync(rulesFile) ? JSON.parse(fs.readFileSync(rulesFile, 'utf8')) : {}) };
// (nl-units-1, 2026-12-22) one subject of a language may keep its rulings in a file of its own, lists/<loc>.<name>.json, so
// that two builders never write one file: tables and lists are added, a pattern of check ids is one more alternative
for (const f of fs.existsSync(path.dirname(rulesFile)) ? fs.readdirSync(path.dirname(rulesFile)).filter((n) => n.startsWith(loc + '.') && n.endsWith('.json') && n !== loc + '.json').sort() : []) {
  for (const [k, v] of Object.entries(JSON.parse(fs.readFileSync(path.join(path.dirname(rulesFile), f), 'utf8')))) {
    const had = baseRules[k];
    if (k.startsWith('$')) continue;
    if (had === undefined) baseRules[k] = v;
    else if (Array.isArray(had) && Array.isArray(v)) baseRules[k] = [...new Set([...had, ...v])];
    else if (had && v && typeof had === 'object' && typeof v === 'object') baseRules[k] = { ...had, ...v };
    else if (['listenMark', 'balancePages', 'otherOrder', 'otherKinds'].includes(k)) baseRules[k] = '(?:' + had + ')|(?:' + v + ')';
    else if (had !== v) throw new Error('lists/' + f + ': ' + k + ' has another value in lists/' + loc + '.json');
  }
}
// A ruling may hold for ONE unit only (`units: { <unit id>: { <kind>: … } }`): the same worksheet type can stand in the
// checks of two grades, and what is too easy for Grade 2 (4 + 5 as a near double) is right for Grade 1. Inside its unit
// the unit's rulings are laid over the language's: a map is merged key by key, a list is extended.
const rulesFor = (unitId) => {
  const own = (baseRules.units || {})[unitId]; if (!own) return baseRules;
  const out = { ...baseRules };
  for (const [kind, v] of Object.entries(own)) out[kind] = Array.isArray(v) ? [...(baseRules[kind] || []), ...v] : (v && typeof v === 'object') ? { ...(baseRules[kind] || {}), ...v } : v;
  return out;
};
let rules = baseRules;
// (2026-12-28) A LANGUAGE WHOSE FIRST READING IS IN CAPITALS (Italian stampato maiuscolo, Brazilian letra bastão: scripts/daily/languages.js,
// `capitals`, the grades): the cards of those grades print their words in capitals, on the form, the screen and the key; the data keep the
// small letters. Not in mathematics (3 cm is no 3 CM). The team turns it on or off, lists/<loc>.<lane>.json →
//   "capitals": { "<unit id or worksheet type>": "off: the task is about small letters" }      or "on: …"; a type counts before its unit
const { LANGUAGES: NEWER } = require('../daily/languages.js'), { gradeOf: gradeOfId } = require('./lib/lang');
const capsFor = (unit, unitId, typeId) => { const c = baseRules.capitals || {}, own = c[typeId] || c[unitId]; return own ? /^on\b/.test(own) : unit.subject !== 'math' && ((NEWER[loc] || {}).capitals || []).includes(gradeOfId(unitId)); };
// (fr-math-checks, 2026-12-22) cards a language wrote itself where a review asks for exact numbers (authored/<loc>.js; authored/kit.js):
// a language without that file builds as before
const AUTHORED = fs.existsSync(path.join(__dirname, 'authored', loc + '.js')) ? { kit: require('./authored/kit.js'), P: require('./authored/' + loc + '.js').P } : null;
const LEVEL = AUTHORED ? require('./authored/level.js') : null;
// (REVIEW-3, fr 2026-12-22) a box never asks the calculation the lesson works out or its sheet shows as the example (lib/worked-example.js),
// in a language that has the list of its sheets' examples (lists/examples.<loc>.json), in maths; gates.js T21 proves it on the committed forms
const EXAMPLES = (() => { const f = path.join(__dirname, 'lists', 'examples.' + loc + '.json'); return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : null; })();
const WE = EXAMPLES ? require('./lib/worked-example.js') : null;
const matching = (pool, res, why) => { const out = []; for (const re of res) { const c = pool.find((x) => !out.includes(x) && new RegExp(re).test(textOf(x) + ' → ' + x.ans)); if (!c) { why.push('no card like ' + re); return []; } out.push(c); } return out; };
// (Wave 4, 2026-11-19) the WRITING PART of a writing unit (scripts/assessments/rubrics/<loc>.json, one entry per unit):
// ONE part after the cut parts. Its direction is the entry's instruction; each form prints the task the entry names
// (taskA, taskB: ids of the type's own checkWrite at the entry's level) with its picture and the entry's writing lines,
// in the look of the writing pages; the key prints a short table of the entry's points to circle (0, 1, 2 each). A unit
// without an entry builds exactly as before.
const RUBRICS = (() => { const f = path.join(__dirname, 'rubrics', loc + '.json'); return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : {}; })();
const fill = (s, v) => s.replace(/\{(\w+)\}/g, (_, k) => (v[k] != null ? v[k] : '{' + k + '}'));
// a range of numbers in a title stays on one line ("0–" at the end of a line and "10" on the next: review sv.review-1)
const { frSpaces } = require('../daily/fr-spaces.js');
const tie = (s) => frSpaces(loc, s.replace(/(\d)\u2013(\d)/g, '$1\u2013\u2060$2'));
/** the title on the paper; a check of the year has its own form of words where the language gives one; «åk 1» stays on one line (Swedish) */
let CHECK_SUBJ = '';   // (nl-units-k) a subject of the year before school may have its own words: <key>_K_<subject>
let CHECK_K = false;   // (no, 2026-12-22) the year before school: its own words on the sheet too (<key>_K), where a language gives them
const formTitleOf = (unit, form) => fill((PLACEMENT && ui.placeFormTitle) || (YEAR && ui.yearFormTitle) || (CHECK_K && (ui['formTitle_K_' + CHECK_SUBJ] || ui.formTitle_K)) || ui.formTitle, { unit: (baseRules.sheetTitle || {})[unit] || unit /* (nl-units-2) a long unit title may stand shorter on the paper: list sheetTitle, title → title */, form }).replace(/(^|\s)åk (\d)/g, '$1åk\u00a0$2').replace(/\b([Gg]roep) (\d)/g, '$1\u00a0$2').replace(/\b(d|ei|au) of (t|ij|ou)\b/g, '$1\u00a0of\u00a0$2');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// the worksheet types by id, and their printed strings in the language
const typeFiles = new Map();
for (const g of fs.readdirSync(path.join(WG, 'types'))) { if (g.startsWith('_')) continue; for (const f of fs.readdirSync(path.join(WG, 'types', g))) { const m = /^((?:K|G\d)-\d{3})/.exec(f); if (m) typeFiles.set(m[1], path.join(WG, 'types', g, f)); } }
const strings = JSON.parse(fs.readFileSync(path.join(WG, 'i18n', 'strings.' + loc + '.json'), 'utf8'));

const STYLE = `<style>
.tc-wrap{display:flex;flex-direction:column;gap:${GAP}px;width:100%}
.tc-instr{display:flex;gap:10px;align-items:center;margin:0 0 8px;font-family:'Nunito',sans-serif;font-weight:700;font-size:15px;line-height:1.25;color:#3A3530}
.tc-part{flex:0 0 auto;min-width:28px;height:28px;padding:0 8px;border-radius:14px;background:#3A3530;color:#fff;font-family:'Baloo 2',cursive;font-weight:700;font-size:15px;display:inline-flex;align-items:center;justify-content:center}
.tc-cards{display:grid;gap:14px;justify-content:start}
.tc-wrap [fill="#DDEBE8"]{fill:#A3CCC3}
.tc-wrap [style*="background:#DDEBE8"]{background:#A3CCC3 !important}
.tc-key [data-lcs-correct]:not([data-lcs-correct="0"]):not([data-lcs-correct="false"]):not([data-tc-unit]){outline:3px solid #C9552E;outline-offset:2px;border-radius:8px}
.tc-key [data-tc-correct]{outline:3px solid #C9552E;outline-offset:2px;border-radius:8px}
.tc-key [data-lcs-key-ring],.tc-key [data-lcs-keyring]{outline:3px solid #C9552E;outline-offset:2px;border-radius:50%}
.tc-key .tc-ans{color:#C9552E;font-family:'Baloo 2',cursive;font-weight:800}
.tc-reads{margin:-2px 0 8px 38px;display:flex;flex-direction:column;gap:3px}
.tc-read{margin:0;font-family:'Nunito',sans-serif;font-weight:600;font-size:13.5px;line-height:1.35;color:#3A3530}
.tc-read b{color:#C9552E;font-weight:800}
/* the row number stands in a strip of its own at the card's left (the card clips what lies outside it; a corner badge
   was cut off, a badge over the content covered the picture box: final review 2026-11-19) */
[data-tc-row]{position:relative;padding-left:36px !important;box-sizing:border-box}
[data-tc-row]::before{content:attr(data-tc-row);position:absolute;left:6px;top:50%;transform:translateY(-50%);width:26px;height:26px;border-radius:50%;background:#fff;border:2px solid #146B5E;color:#146B5E;font:800 14px/22px 'Nunito',sans-serif;text-align:center;z-index:2}
.tc-keynote{margin:-2px 0 8px 38px;font-family:'Nunito',sans-serif;font-weight:700;font-size:12.5px;line-height:1.3;color:#C9552E}
.tc-key [data-tc-says]{position:relative}
.tc-key [data-tc-says]::before{content:attr(data-tc-says);position:absolute;right:8px;top:5px;z-index:3;font-family:'Nunito',sans-serif;font-weight:800;font-size:12.5px;color:#C9552E;background:#FFFFFFCC;border-radius:6px;padding:0 5px}
.tc-key [data-tc-row][data-tc-says]::before{content:attr(data-tc-row);left:6px;right:auto;top:50%;padding:0;border-radius:50%;background:#fff;color:#146B5E;font:800 14px/22px 'Nunito',sans-serif}
.tc-key [data-tc-row][data-tc-says]::after{content:attr(data-tc-says);position:absolute;right:8px;top:5px;z-index:3;font-family:'Nunito',sans-serif;font-weight:800;font-size:12.5px;color:#C9552E;background:#FFFFFFCC;border-radius:6px;padding:0 5px}
.tc-wrap [data-lcs-crossed] svg path{stroke:#3A3530}
.tc-key .ws-pattern-chip[data-lcs-key-badge]{position:relative}
.tc-key .ws-pattern-chip[data-lcs-key-badge]::after{content:attr(data-lcs-key-badge);position:absolute;right:-7px;top:-9px;min-width:22px;height:22px;box-sizing:border-box;padding:0 5px;border-radius:11px;background:#C9552E;color:#fff;font-family:'Baloo 2',cursive;font-weight:800;font-size:14px;line-height:22px;text-align:center}
.tc-key svg[data-lcs-mode="solution"] [data-lcs-tan]{stroke:#C9552E}
/* (2026-12-23) a rule with eight letter chips beside its two model words is wider than the 600 px of a check's rule box: closer
   together, and the dashed frame as wide as what stands in it */
.tc-wrap [data-lcs-rulebox]:has([data-lcs-chips]>:nth-child(8)){width:max-content !important;min-width:600px;max-width:100%;gap:10px !important}
.tc-wrap [data-lcs-rulebox] [data-lcs-chips]:has(>:nth-child(8)){gap:4px !important}
</style>`;
// (list saysBeside, no 2026-12-22) a card whose picture stands high in its middle: the names in a narrow column beside it, not over it
const BESIDE_CSS = (baseRules.saysBeside || []).length ? '<style>.tc-key [data-tc-beside][data-tc-says]::before{max-width:88px;text-align:right;line-height:1.28;background:none}</style>' : '';
// (review sv.review-1) crossed-out pictures: the cross is dark, an orange cross on an orange fruit is lost in a grey
// print; the picture that fills a gap of a pattern carries the number of its gap in the key; the lines of a figure
// built of pieces are drawn in the colour of the answers
// a picture without a printed word: the key names it (English: the file's name; another language whose list says
// sayWords: the word of the card's own sound boxes, else the vocabulary's word)
const vocab = loc === 'en' || !rules.sayWords ? null : require(path.join(WG, 'lib', 'platform', 'index.js')).vocab();
const wordOf = (c) => { const own = (/data-lcs-(?:word|chunks)="([^"]*)"/.exec(c.html) || [])[1]; if (own) return own.split('|').join(''); return allPics(c).map((p) => { const n = p.split('/')[1]; const e = vocab[n] || vocab[n.replace(/_/g, ' ')] || vocab[n.replace(/_/g, '-')]; return e && e[loc] ? e[loc][0] : ''; }).filter(Boolean).join(', '); };
// (nl-math-checks review, 2026-12-22) list `saysBelow`: the words stand under the cards on one grey line («Plaatjes: broek, aardbei, …»), not in
// red over the picture a child sorts; `sayAs`: another word than the vocabulary's ({ "Hen": "kip" })
// (a page of shapes keeps its own table in the same attribute, {"circle": …}: no words for the teacher)
const saidBelow = (c) => { const m = /data-lcs-names="([^"{]*)"/.exec(c.html); if (m && m[1]) return m[1]; if (!baseRules.saysBelow) return ''; const t = saidOf(c); return t ? esc([...new Set(t.split(', ').map((x) => (baseRules.sayAs || {})[x] || (loc === 'de' ? x : x.toLowerCase())))].join(', ')) : ''; };
const said = (c) => (baseRules.saysBelow && ui.keyPictures ? '' : saidOf(c));
const saidOf = (c) => (ui.keyPictures && /data-lcs-names="[^"{]/.test(c.html) ? '' : /^p:/.test(c.key) && !/[\p{L}\d]/u.test(textOf(c)) ? (loc === 'en' ? allPics(c).map((p) => p.split('/')[1].replace(/_/g, ' ')).join(', ') : vocab ? wordOf(c) : '') : '');
/** (2026-11-19) the words the teacher reads aloud before a card (a Kindergarten story or fact text): a card's root may carry
 *  data-lcs-teacher-reads. They stand on the key and on the teacher pages, never on the child's form. */
const unesc = (s) => String(s).replace(/&nbsp;/g, '\u00a0').replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const readsOf = (c) => { const m = /data-lcs-teacher-reads="([^"]*)"/.exec(c.html); return m && m[1].trim() ? unesc(m[1]).trim() : null; };
// a story the cards of a part share is printed once, then what each card adds (lib/reads.js, 2026-11-19)
// (sv-units-k review, 2026-12-22) a language whose list names `listenMark` (a pattern of check ids) prints a picture mark on every card
// the adult reads, on the form, the key and the teacher pages (lib/listen-marks.js); every other language as before
const MARKS = require('./lib/listen-marks.js');
const markLine = (s, i, t) => '<p class="tc-read" style="display:flex;gap:6px;align-items:center">' + MARKS.svg(s.marks[i], 20) + '<span><b>' + esc(ui.keyReadAloud) + '</b> ' + esc(t) + '</span></p>';
const readsHtml = (s) => { const r = s.cards.map(readsOf); if (!r.some(Boolean)) return ''; if (s.marks && s.marks.some(Boolean)) return '<div class="tc-reads">' + r.map((t, i) => (t ? markLine(s, i, t) : '')).join('') + '</div>'; const sp = splitShared(r);
  if (sp.shared) return '<div class="tc-reads">' + `<p class="tc-read"><b>${esc(ui.keyReadAloud)}</b> ${esc(sp.shared)}</p>` + sp.rest.map((t, i) => `<p class="tc-read"><b>(${i + 1})</b> ${esc(t)}</p>`).join('') + '</div>';
  return '<div class="tc-reads">' + r.map((t, i) => (t ? `<p class="tc-read"><b>${esc(ui.keyReadAloud)}${r.length > 1 ? ' (' + (i + 1) + ')' : ''}</b> ${esc(t)}</p>` : '')).join('') + '</div>'; };
// (nl-units-1 review, 2026-12-22) the names of a part's pictures on the key, where a card carries them (data-lcs-names) and the language has
// the words for it (ui keyPictures): the teacher says them before the check, for a child may call a picture by another name
const namesHtml = (s) => { if (!ui.keyPictures) return ''; const r = s.cards.map(saidBelow).map((t, i) => (t ? (s.cards.length > 1 ? '(' + (i + 1) + ') ' : '') + t : '')).filter(Boolean); return r.length ? `<p class="tc-keynote"${baseRules.saysBelow ? ' style="color:#6B645C"' : ''}>${esc(ui.keyPictures)} ${r.join(' · ')}</p>` : ''; };
const sectionHtml = (s, n, key) => s.writing ? writingHtml(s, n, key) : `<section class="tc-section" data-tc-part="${n}"><p class="tc-instr"><span class="tc-part">${n}</span><span>${esc(frSpaces(loc, s.instruction))}</span></p>` +
  // (a check of the year: the key note of the part's SOURCE unit, kept on the section; a unit check: its unit's list)
  (key && (YEAR ? s.keyNote : (rules.keyNote || {})[s.type]) ? `<p class="tc-keynote">${esc(YEAR ? s.keyNote : rules.keyNote[s.type])}</p>` : '') + (key ? readsHtml(s) : '') + (key ? namesHtml(s) : '') +
  (s.styles || []).join('') + (key && (s.keyStyles || []).length ? '<style>' + s.keyStyles.map((r) => { const at = r.indexOf('{'); return r.slice(0, at).split(',').map((x) => '[data-tc-part="' + n + '"] ' + x.trim()).join(',') + r.slice(at); }).join('') + '</style>' : '') +                                                    // the style sheet a worksheet type carries in its page
  `<div class="tc-cards" style="grid-template-columns:repeat(${s.perRow},${s.w}px);grid-auto-rows:${s.h}px">${s.cards.map((c, i) => { const h0 = renumber(key && c.keyHtml ? c.keyHtml : c.html, i + 1); const h = s.marks && s.marks[i] ? MARKS.dress(h0, s.marks[i]) : s.cards.length > 1 && s.cards.some(readsOf) && !/ws-card-badge/.test(h0) ? h0.replace('data-tc-unit=""', 'data-tc-unit="" data-tc-row="' + (i + 1) + '"') : h0; return key && said(c) && !has('no-says') ? h.replace('data-tc-unit=""', 'data-tc-unit="" data-tc-says="' + esc(said(c)) + '"' + ((baseRules.saysBeside || []).includes(s.type) ? ' data-tc-beside=""' : '')) : h; }).join('')}</div></section>`;
const renumber = (html, n) => html.replace(/(<span class="ws-card-badge">)\d+(<\/span>)/, '$1' + n + '$2').replace(/data-lcs-card="\d+"/, 'data-lcs-card="' + n + '"')
  .replace(/(<[^>]*data-tc-badge[^>]*>)\s*\d+\s*(<)/, '$1' + n + '$2');          // the badge of a row (cut-cards.js marks it)
/** (Wave 4) the writing part (s.writing): the rubric's direction; the form's task in a box (its picture beside it); on the
 *  child's form the writing lines of the grade in the look of the writing pages (Kindergarten 112 px, Grade 1 89 px and
 *  Grade 2 44 px handwriting rows; Grade 3 single wide-ruled lines of 34 px) under a box to draw in for Kindergarten; on
 *  the key, instead of the lines, the rubric's points as a short table to circle and a pointer to the teacher pages. Its
 *  style sheet stands in the part itself (the pages of the other parts are not touched). */
const WROWS = { K: 112, 1: 89, 2: 44 };
const writingHtml = (s, n, key) => {
  const R = s.rubric, t = s.task, g = s.grade;
  let picture = '';
  if (t.picture && t.picture.theme && t.picture.file) { const { fileUri } = require(path.join(WG, 'image-cache', 'resolve.js')); picture = `<img src="${fileUri(t.picture.theme, t.picture.file)}" alt="">`; }
  const rowOf = () => { if (!WROWS[g]) return '<div class="tc-wline"></div>'; const { rowSvg } = require(path.join(WG, 'types', '_shared', 'info-text.js'))._parts; return `<div class="tc-wrow">${rowSvg(660, WROWS[g])}</div>`; };
  const css = '<style>[data-tc-writing] .tc-wtask{display:flex;align-items:center;gap:14px;margin:0 0 10px;padding:6px 14px;border:2.5px solid #146B5E;border-radius:14px;background:#FFFFFF;font-family:\'Nunito\',sans-serif;font-weight:700;font-size:' + (g === '3' ? 16.5 : g === '2' ? 18 : 20) + 'px;line-height:1.3;color:#3A3530}'
    + '[data-tc-writing] .tc-wtask img{flex:0 0 auto;width:72px;height:72px;object-fit:contain}'
    + '[data-tc-writing] .tc-wdraw{height:230px;margin:0 0 4px;border:3px dashed #146B5E;border-radius:14px;background:#FFFFFF}'
    + '[data-tc-writing] .tc-wrow{line-height:0}[data-tc-writing] .tc-wline{height:34px;border-bottom:2px solid #8A8276}'
    + '[data-tc-writing] .tc-wkeyhead{margin:2px 0 6px;font-family:\'Baloo 2\',cursive;font-weight:700;font-size:17px;color:#C9552E}'
    + '[data-tc-writing] table{border-collapse:collapse;width:100%;font-family:\'Nunito\',sans-serif;color:#3A3530}'
    + '[data-tc-writing] th{padding:0 8px 4px 0;text-align:left;font-weight:800;font-size:12.5px;letter-spacing:0.03em;text-transform:uppercase;color:#46625b;border-bottom:1.5px solid #3A3530}'
    + '[data-tc-writing] th.lv,[data-tc-writing] td.lv{width:92px;text-align:center;padding-right:0}'
    + '[data-tc-writing] td{padding:5px 8px 5px 0;border-bottom:0.8px solid #8fa39e;font-weight:700;font-size:14.5px;line-height:1.25}'
    + '[data-tc-writing] td small{font-weight:600;font-size:12px;color:#46625b}'
    + '[data-tc-writing] td.lv span{display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;border:1.5px solid #8A8276;border-radius:13px;font-family:\'Baloo 2\',cursive;font-weight:800;font-size:15px}'
    + '[data-tc-writing] .tc-wnote{margin:6px 0 0;font-family:\'Nunito\',sans-serif;font-weight:700;font-size:13px;color:#C9552E}</style>';
  // (a task that brings its facts or notes: "Foxes. Facts: …": its topic stands as a title over them)
  const pm = /^(.+?)\. (Facts|Notes|Stichwörter|Notizen|Text): (.*)$/.exec(t.prompt);
  const words = pm ? `<b style="font-family:'Baloo 2',cursive;font-size:1.15em;color:#146B5E">${esc(pm[1])}</b><br><b>${esc(pm[2])}:</b> ${esc(pm[3])}` : (t.promptHtml || esc(t.prompt));   // (fr-units-1) promptHtml: a model in the cursive hand; linesHtml: the writing lines of the language (Seyès)
  const task = `<div class="tc-wtask" data-tc-task="${esc(t.id)}">${picture}<span>${words}</span></div>`;
  const NOFIG = R.observe && CHECK_K && ui['obsNoFigures_K_' + CHECK_SUBJ];   // (fr-ladders) a child of five: words to tick, no 0, 1, 2
  const lv = (k, v) => `<th class="lv">${esc((CHECK_K && ui[k + '_K_' + CHECK_SUBJ]) || ui[k])}${NOFIG ? '' : ' ' + v}</th>`;
  // (Stage F-5, 2026-12-08) an OBSERVATION part (the rubric's observe: the child speaks, the teacher scores while listening):
  // the child's form prints the task and the rubric's line for the child, no writing lines; the key the same table
  const kindOf = (p) => p.label || ui[p.kind === 'conventions' ? 'wrConventions' : 'wrContent'];
  const body = key
    ? `<p class="tc-wkeyhead">${esc((R.observe && ((R.ui || {}).obsScoreTitle || ui.obsScoreTitle)) || ui.wrScoreTitle)}</p><table><thead><tr><th>${esc((CHECK_K && ui['wrColPoint_K_' + CHECK_SUBJ]) || ui.wrColPoint)}</th>${lv('wrNotYet', 0)}${lv('wrNearly', 1)}${lv('wrSecure', 2)}</tr></thead><tbody>`
      + R.points.map((p) => `<tr data-tc-point="${esc(p.id)}"><td>${esc(p.name)} <small>${esc(kindOf(p))}</small></td>${[0, 1, 2].map((v) => `<td class="lv"><span>${NOFIG ? '' : v}</span></td>`).join('')}</tr>`).join('')
      + `</tbody></table><p class="tc-wnote">${esc((CHECK_K && ui['wrFullGuide_K_' + CHECK_SUBJ]) || ui.wrFullGuide)}</p>`
    : R.observe ? `<p class="tc-wnote" style="color:#46625b;font-size:15px">${esc(R.childNote || '')}</p>`
    : (g === 'K' ? '<div class="tc-wdraw"></div>' : '') + (t.linesHtml || Array.from({ length: R.lines }, rowOf).join(''));
  return `<section class="tc-section" data-tc-part="${n}" data-tc-writing="1"><p class="tc-instr"><span class="tc-part">${n}</span><span>${esc(frSpaces(loc, s.instruction))}</span></p>${css}${task}${body}</section>`;
};
/** (fr-ladders) the words the adult says for a step of a placement check (data-fp-names): printed on the teacher pages */
const fpNames = (a, b) => { const of = (s) => s.cards.map((c) => (/data-fp-names="([^"{]*)"/.exec(c.html) || [])[1]).filter(Boolean).map((t) => t.replace(/&#39;/g, '’').replace(/&amp;/g, '&')); const A = of(a), B = of(b); return A.length && B.length ? { namesA: A, namesB: B } : {}; };
/** (Wave 4) the writing part of a unit for both forms: the task each form asks (the type's checkWrite at the rubric's
 *  level); a rubric that names a type without checkWrite, a task the type does not hold, or one task for both forms stops
 *  the build */
function writingOf(u, R) {
  const file = typeFiles.get(R.type);
  if (!file) throw new Error(u.id + ': the rubric names the type ' + R.type + ', which does not exist');
  const type = nativePages(require(file));
  if (typeof type.checkWrite !== 'function') throw new Error(u.id + ': the rubric names ' + R.type + ', which has no checkWrite');
  const tasks = (type.checkWrite({ theme: null, difficulty: R.level, locale: loc, unit: null }, { check: true }) || {}).tasks || [];
  if (R.taskA === R.taskB) throw new Error(u.id + ': the rubric gives both forms the task ' + R.taskA);
  const pick = (id) => { const t = tasks.find((x) => x.id === id); if (!t) throw new Error(u.id + ': the rubric names the task ' + id + ', which ' + R.type + ' at level ' + R.level + ' does not hold'); return t; };
  // (a placement check spans grades: its rubric names the grade whose writing lines its part prints)
  const base = { writing: true, rubric: R, grade: String(R.grade || u.grade), type: R.type, instruction: R.instruction };
  return { A: Object.assign({ task: pick(R.taskA) }, base), B: Object.assign({ task: pick(R.taskB) }, base) };
}
// (fr-math-checks) a language that names its own attribution line (ui.madeWith) prints that; the shell's stands otherwise
const madeBy = (html) => (ui.madeWith ? html.split(require(path.join(WG, 'page', 'shell.js')).ATTRIBUTION).join(esc(ui.madeWith)) : html);
// (fr, REVIEW-3 2026-12-22) the words inside a card come from the worksheets and the authored parts with a straight apostrophe:
// the printed page and the screen show the typographic one, as the directions do (French only; attributes, drawings, styles stay)
const cardType = (html) => (loc === 'fr' ? html.replace(/<style[^]*?<\/style>|<svg[^]*?<\/svg>|data-tc-says="[^"]*"|>[^<]+/g, (m) => (m[1] === 's' ? m : m.replace(/(\p{L})'/gu, '$1\u2019'))) : html);
const withArrow = (html) => require('./lib/arrow-font').arrowFont(html) + html;   // the arrow in a typeface of the site
const pageHtml = (title, sections, first, opts) => madeBy(cardType(buildPage({
  title, instruction: PAGE_INSTR || ui.pageInstruction, locale: loc, pageSize: loc === 'en' || loc === 'es' ? 'letter' : 'a4', ...(opts || {}),
  bodyHtml: withArrow(STYLE + BESIDE_CSS + `<div class="tc-wrap${opts && opts.keyLabel ? ' tc-key' : ''}">` + sections.map((s, i) => sectionHtml(s, first + i, !!(opts && opts.keyLabel))).join('') + '</div>'),
})));
// the key: every answer the cards carry, written where the child writes it
const showAnswers = () => {
  const SVG = 'http://www.w3.org/2000/svg';
  let shown = 0;
  document.querySelectorAll('[data-lcs-answer]').forEach((el) => {
    // (fi, 2026-12-25) a time is written the way the language writes it: 3.00 in Finnish, 3 h in French, never the 3:00 a program reads
    const lang = document.documentElement.lang.slice(0, 2);
    const answer = el.dataset.lcsAnswer.replace(/^(\d{1,2}):(\d{2})$/, (m, h, x) => (lang === 'fi' || lang === 'da' ? h + '.' + x : lang === 'pt' ? +h + 'h' + (x === '00' ? '' : x) : lang === 'fr' ? +h + '\u00a0h' + (x === '00' ? '' : '\u00a0' + x) : m));
    if (answer === '') return;                                             // a box without an answer of its own (the type's key card fills it)
    if (el.namespaceURI === SVG) {
      // an answer that sits in a drawing (the empty circle of a number bond, the empty brick of a number wall): the
      // number is written into the middle of the shape; the shape itself is left as it is
      const box = el.getBBox();
      // (second review 2026-11-15) a graph the child colors box by box: the key colors the boxes up to the count (a row:
      // the boxes left of the marked one; a column: the boxes below it), as the child's page will look
      if (el.hasAttribute('data-lcs-emptycell')) {
        const cells = [...el.parentNode.querySelectorAll('rect[data-lcs-emptycell]')], x = Number(el.getAttribute('x')), y = Number(el.getAttribute('y'));
        const row = cells.filter((r) => Number(r.getAttribute('y')) === y), col = cells.filter((r) => Number(r.getAttribute('x')) === x);
        const fill = row.length > 1 ? row.filter((r) => Number(r.getAttribute('x')) <= x) : col.filter((r) => Number(r.getAttribute('y')) >= y);
        for (const r of fill) { r.setAttribute('fill', '#F6C9B5'); r.setAttribute('stroke', '#C9552E'); r.removeAttribute('stroke-dasharray'); }
      }
      const t = document.createElementNS(SVG, 'text');
      t.setAttribute('x', box.x + box.width / 2); t.setAttribute('y', box.y + box.height / 2);
      t.setAttribute('text-anchor', 'middle'); t.setAttribute('dominant-baseline', 'central');
      t.setAttribute('font-family', "'Baloo 2'"); t.setAttribute('font-weight', '800'); t.setAttribute('fill', '#C9552E');
      t.setAttribute('font-size', Math.max(12, Math.min(32, Math.floor(Math.min(box.height * 0.5, box.width / Math.max(1, answer.length) * 1.1)))));
      t.setAttribute('data-tc-shown', '1');
      t.textContent = answer;
      (el.tagName.toLowerCase() === 'g' ? el : el.parentNode).appendChild(t);
      shown++;
      return;
    }
    // a row that carries its answer itself (a sentence with a gap): the answer is written into its gap box
    const gap = el.querySelector('[data-lcs-gapbox]');
    const drawn = (x) => { const c = getComputedStyle(x, '::after').content; return !!c && c !== 'none' && c !== 'normal' && c !== '""'; };
    if (drawn(el) || (gap && drawn(gap))) { shown++; return; }
    if (gap && !(gap.textContent || '').trim()) el = gap;
    else if ((el.textContent || '').trim()) { shown++; return; }          // the card already prints it
    const r = el.getBoundingClientRect();
    const mark = document.createElement('span');
    mark.className = 'tc-ans'; mark.setAttribute('data-tc-shown', '1');
    mark.textContent = answer;
    mark.style.cssText = 'display:block;width:100%;text-align:center;line-height:' + Math.max(16, Math.floor(r.height) - 6) + 'px;font-size:' + Math.max(13, Math.min(28, Math.floor(r.height * 0.55))) + 'px';
    el.appendChild(mark);
    shown++;
  });
  // T1: the key shows every answer the cards carry (a choice is outlined by the style sheet)
  // a key that rings EVERY option of a box marks nothing (key rules carried from another page did that once)
  const ringAll = [...document.querySelectorAll('[data-tc-correct]')].filter((e) => { const sib = [...e.parentElement.children]; return sib.length >= 3 && sib.every((x) => x.hasAttribute('data-tc-correct')); }).length;   // (three or more: two digit boxes of a sum are both answers)
  return { ringAll, answers: [...document.querySelectorAll('[data-lcs-answer]')].filter((e) => e.dataset.lcsAnswer !== '').length, shown, hidden: [...document.querySelectorAll('[data-tc-shown]')].filter((e) => { const b = e.getBoundingClientRect(); return !(b.width > 2 && b.height > 2); }).length };
};


// ---- the cut pages are kept (out/assessments/_cut-cache): building 16 worksheet pages per lesson takes minutes, and a
// change of the CHOICE below needs none of them again. An entry is good while the type's file, the cutter, the
// strings and the page shell are the files it was made from (their time stamps are part of its name).
const CACHE = path.join(REPO, 'out', 'assessments', '_cut-cache');
const stamp = (f) => { try { return String(fs.statSync(f).mtimeMs); } catch (e) { return '0'; } };
// What an entry was made from is part of its name, PER TYPE (2026-11-14, second version):
//   - every file the type's own file requires, followed through the generator's folders (a type's file is often three
//     lines over a factory in types/_shared; the factory requires primitives, layouts, word tables and data files);
//   - the type's own texts (its title and instruction in this language and its level instructions), not the time
//     stamp of the whole strings file;
//   - the cutter, the page shell and its style sheet.
// Not followed: a data file a generator reads with fs.readFileSync (a story bank). After changing one, run once with
// --no-cache, or save the generator that reads it.
// The first version named the NEWEST factory of types/_shared and the strings file's time stamp: every batch of new
// page types (a new factory, new strings) threw away every card of every unit, about a hundred minutes of rebuilding.
// (And before that the factories were not in the name at all: a changed factory left the cards of its types as they
//  were, and a check showed a mat without its numbers.)
const DEPS = new Map();
function depsOf(file) {
  if (DEPS.has(file)) return DEPS.get(file);
  const seen = new Set(), todo = [file];
  // (2026-12-21) … and the batch files of THIS language that hold the type's own page or check cards (types/_shared/native/):
  // a changed item is cut again
  try { const np = require(path.join(WG, 'lib', 'native-pages.js')); for (const x of np.batches().get(require(file).id) || []) if (x.loc === loc) todo.push(path.join(np.DIR, x.loc + '.' + x.batch + '.js')); } catch (e) { /* refused where the type is built */ }
  while (todo.length) {
    const f = todo.pop(); if (seen.has(f)) continue; seen.add(f);
    if (!f.endsWith('.js')) continue;
    let src; try { src = fs.readFileSync(f, 'utf8'); } catch (e) { continue; }
    for (const m of src.matchAll(/require\(\s*['"](\.{1,2}\/[^'"]+)['"]\s*\)/g)) {
      let t = path.resolve(path.dirname(f), m[1]);
      if (!/\.(js|json)$/.test(t)) t = fs.existsSync(t + '.js') ? t + '.js' : fs.existsSync(t + '.json') ? t + '.json' : path.join(t, 'index.js');
      if (t.startsWith(WG) && !t.includes('node_modules') && fs.existsSync(t)) todo.push(t);
    }
  }
  // (2026-11-15) a family's bank of the language and its Level Set bank are read by a built path, not by a literal
  // require: they are found by the type's family name. (A corrected German syllable bank left its old card in a check
  // that a reviewer then read: the snake beside "ko / ke / ku".)
  try {
    const et = nativePages(require(file)).exerciseType;
    if (et) for (const b of fs.readdirSync(path.join(WG, 'data'))) for (const cand of [path.join(WG, 'data', b, 'locales', et + '.' + loc + '.json'), path.join(WG, 'data', b, et + '-levelset.json'), path.join(WG, 'data', b, et + '-levelset.js')]) if (fs.existsSync(cand)) seen.add(cand);
  } catch (e) { /* a type that cannot be loaded here is refused where it is built */ }
  // (the strings files and the level instructions are read through the type's own texts, below: their time stamps
  //  change with every batch)
  const list = [...seen].filter((f) => !/[\\/]i18n[\\/](strings\.[a-z]{2}|level-instructions)\.json$/.test(f)).sort();
  const v = { n: list.length, stamp: crypto.createHash('sha1').update(list.map((f) => path.relative(WG, f) + ':' + stamp(f)).join('|')).digest('hex').slice(0, 16), newest: Math.max(0, ...list.map((f) => Number(stamp(f)))) };
  DEPS.set(file, v); return v;
}
const textsOf = (typeId) => { const id = typeId.split('@')[0]; const lv = LEVEL_LINES[id] || {}; return crypto.createHash('sha1').update(JSON.stringify([strings[id] || null, Object.keys(lv).sort().map((k) => [k, lv[k] && lv[k][loc]])])).digest('hex').slice(0, 16); };
const FIXED = [path.join(__dirname, 'lib', 'cut-cards.js'), path.join(WG, 'page', 'shell.js'), path.join(WG, 'page', 'page.css')].map(stamp).join('|');
// The cards kept under the first version's names stay good where nothing they were made from has changed since: the
// name parts of the last run of that version, and every type's texts of that day, are kept in _legacy-shared.<loc>.json, and an entry found under its old
// name is written again under the new one. (Without this the change itself would cost one more full rebuild.)
const LEGACY = (() => { try { const j = JSON.parse(fs.readFileSync(path.join(CACHE, '_legacy-shared.' + loc + '.json'), 'utf8')); return j.texts ? j : null; } catch (e) { return null; } })();
// (--reprint --kept=<index>) the kept cut pages the committed cards of this part were printed from, in place of cutting the whole pool
// again. The index: { "<loc>|<check id>|<form>|<type>": [[cache file, [card numbers]], …] }, made by matching the cache with the text
// listing of the print. A part that is not in it is cut as ever.
const KEPT = REPRINT && arg('kept') ? JSON.parse(fs.readFileSync(arg('kept'), 'utf8')) : null;
function keptPage(o) {
  const m = KEPT && /^check\|(.+)\|([AB])(\d*)$/.exec(o.seed), L = m && KEPT[[loc, m[1], m[2], o.typeId.split('@')[0]].join('|')];
  if (!L || L.length > SEEDS) return null;
  const pages = L.map(([f, own]) => { const j = JSON.parse(fs.readFileSync(path.join(CACHE, f), 'utf8')); return Object.assign(j, { cards: own.map((i) => Object.assign(j.cards[i], { printed: 1 })).concat(j.cards.filter((c, i) => !own.includes(i))) }); });
  if (pages.some((j) => j.cols !== pages[0].cols || j.cards.some((c) => (c.html + (c.keyHtml || '')).match(/file:\/\/\/[^"')\s]+/g)?.some((u) => !fs.existsSync(decodeURIComponent(u.slice(8))))))) return null;
  return pages[(Number(m[3] || 1) - 1) % pages.length];
}
async function cached(o, make) {
  if (has('no-cache')) return make(o.seed);
  const kept = keptPage(o); if (kept) return kept;
  const deps = depsOf(o.file);
  const name = crypto.createHash('sha1').update(['v2', loc, o.typeId, o.seed, o.theme, deps.stamp, textsOf(o.typeId), FIXED].join('|')).digest('hex').slice(0, 24) + '.json';
  const at = path.join(CACHE, name);
  if (fs.existsSync(at)) return JSON.parse(fs.readFileSync(at, 'utf8'));
  if (LEGACY && deps.newest <= Number(LEGACY.factories) && LEGACY.texts[o.typeId.split('@')[0]] === textsOf(o.typeId)) {   // (nothing the entry was made from has changed: its files are older, its texts are the same)
    const old = path.join(CACHE, crypto.createHash('sha1').update([loc, o.typeId, o.seed, o.theme, stamp(o.file), LEGACY.shared].join('|')).digest('hex').slice(0, 24) + '.json');
    if (fs.existsSync(old)) { const r = JSON.parse(fs.readFileSync(old, 'utf8')); fs.writeFileSync(at, JSON.stringify(r)); return r; }
  }
  const r = await make(o.seed);
  fs.mkdirSync(CACHE, { recursive: true });
  fs.writeFileSync(at, JSON.stringify(r));
  return r;
}

// ---- which cards of a worksheet type a section takes (what two readers of the checks ruled, reviews/) ----
/** a FACT: the numbers of a task in any order. A fact stands once in a form, in whatever part, and in one form only. */
const fact = (c) => (c.key.startsWith('n:') ? c.key : null);
// … and the sum or difference a card LEADS with is a fact too, whatever the card asks after it: "8 + 9 = 8 + □ + □ = □"
// (to the ten first), "8 + 9 = □ + □ + 1 = □" (a near double) and "8 + 9 = □" are three keys and ONE task. Read on the
// German check of 2026-11-13, whose form B asked 8 + 9 in three parts.
const lead = (c) => { if (c._lead === undefined) { const m = /^\s*(\d+)\s*([+\u2212\u2013-])\s*(\d+)\s*=/.exec(textOf(c)); c._lead = m ? 'n:' + [...new Set([Number(m[1]), Number(m[3]), m[2] === '+' ? Number(m[1]) + Number(m[3]) : Number(m[1]) - Number(m[3])])].sort((x, y) => x - y).join(',') : null; } return c._lead; };
const facts = (c) => [fact(c), lead(c)].filter(Boolean);
const leadFact = lead;
// The sum a card leads with never stands twice in ONE form. Across the two forms it is kept apart as long as the
// pool allows (STRICT_LEAD); where a part could not be filled otherwise, form B may lead with a sum form A led with
// in ANOTHER shape of task (sums over the ten and near doubles are largely the same sums: 6 + 7, 7 + 8, 8 + 9). The
// forms are given weeks apart, and the same card (the same key) is never taken twice.
let STRICT_LEAD = true;
/** the one number of a card that has only one (count the pictures: 9): an answer once in a form, across its parts */
const solo = (c) => (/^[tp]:/.test(c.key) ? null : /^\d+$/.test(String(c.ans)) && !/[+\-−×÷=<>]/.test(c.kind) ? 'n:' + c.ans : new Set(c.nums).size === 1 ? 'n:' + c.nums[0] : null);   // … also when the child circles it among three numbers; a sum is not meant
/** a number a check can lean on: not 55, and of three digits not 262 or 774 (a child who writes the places in another
 *  order or twice the same digit goes unnoticed) */
const plain = (c) => (c.plain && !String(c.ans).split('|').some((a) => /^\d{3}$/.test(a) && new Set(a).size < 3) ? 1 : 0);
/** the drawings of a choice card whatever their order: three shapes in another order are the same box (list shapesOk,
 *  2026-11-19: a type whose drawings are the same furniture on every card — the chips sh / ch / th, the drawing of a
 *  back cover — is told apart by its picture word or its book, not by its drawings; the rule does not hold for it) */
const shapes = (c) => { const d = c.pos == null ? [] : (c.html.match(/<svg[^]*?<\/svg>/g) || []); return d.length >= 2 ? d.slice().sort().join('|') : null; };
/** how much drawing a card is (of a card without numbers: eight slices are more than two halves) */
const drawn = (c) => Number(String(c.look).split('.')[1]) || 0;
/** every picture of a card by name (folder/name), and what a card prints as text */
const allPics = (c) => c._all || (c._all = [...new Set([...c.html.matchAll(/src="[^"]*?([^"\/]+)\/([^"\/]+?)(?:@\dx)?\.(?:webp|png|svg)"/g)].map((m) => decodeURIComponent(m[1] + '/' + m[2])))]);
const textOf = (c) => { if (c._text == null) { const marked = /class="ws-card-badge"|data-tc-badge/.test(c.html); const t = c.html.replace(/<span class="ws-card-badge">[^<]*<\/span>/g, ' ').replace(/(<[^>]*data-tc-badge[^>]*>)[^<]*/g, '$1').replace(/<style[^]*?<\/style>/g, ' ').replace(/<svg[^]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/g, ' ').replace(/\s+/g, ' ').trim(); c._text = marked || !/^[tp]:/.test(c.key) ? t : t.replace(/^\d+\s+/, ''); } return c._text; };   // (a card of numbers without a badge starts with a number of its task)
/** the numbers a task of words or pictures prints, in order (23 ÷ 2 with foxes is 23 ÷ 2 with mangoes) */
const printed = (c) => (/^[tp]:/.test(c.key) ? (textOf(c).match(/\d+/g) || []).join(',') : '');
/** the words of a short card of words (two cards of a part do not share one: lists disjointWords) */
const wordsOf = (c) => textOf(c).toLowerCase().split(/[^\p{L}]+/u).filter((w) => w.length >= 3);
/** (lists distinctAnswers, Wave 4) a box that prints, among its words, the right answer of another box of its part (a wrong
 *  option of one sentence that is the word another sentence wants: the child could take it from there) */
const flatWords = (s) => ' ' + String(s).toLowerCase().replace(/[^\p{L}\p{N}' ]+/gu, ' ').replace(/\s+/g, ' ').trim() + ' ';
const offersAnswerOf = (c, x) => String(x.ans).split('|').map(flatWords).filter((a) => /\p{L}/u.test(a)).some((a) => flatWords(textOf(c)).includes(a));
const clash = (c, others) => others.some((x) => x !== c && (offersAnswerOf(c, x) || offersAnswerOf(x, c)));
/** (second review 2026-11-15, lists otherWords) the words of a card that are its own: not the ones every card of its
 *  type prints (the bin labels, "yesterday today tomorrow"). Form B's box shares as few of them with form A's as the pool allows. */
const ownWords = (plan, c) => wordsOf(c).filter((w) => !plan.common.has(w));
/** (lists kindRegroup) how often a column sum regroups: 217 + 144 once, 337 + 175 twice, 564 − 556 once */
const regroups = (c) => {
  const m = /(\d+)\s*([+−–-])\s*(\d+)/.exec(textOf(c).replace(/(\d)\s+(?=\d)/g, '$1')); if (!m) return 0;
  const x = [...m[1]].reverse().map(Number), y = [...m[3]].reverse().map(Number); let n = 0, carry = 0;
  for (let i = 0; i < Math.max(x.length, y.length); i++) { const a = x[i] || 0, b = y[i] || 0; carry = m[2] === '+' ? (a + b + carry >= 10 ? 1 : 0) : (a - carry < b ? 1 : 0); n += carry; }
  return n;
};
/** (Stage C-2) a box as the text listing of a check describes it (dump.json below: its words, its pictures, its answer),
 *  and its print (lib/task-print.js): a check of the year never prints a box a unit check or an earlier check of the year
 *  prints. The same text, pictures and answer as the listing writes them. */
const boxText = (h) => h.replace(/<style[^]*?<\/style>/g, ' ').replace(/<svg[^]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/g, ' ').replace(/\s+/g, ' ').trim();
const boxPics = (h) => [...h.matchAll(/src="[^"]*?([^"\/]+)\/([^"\/]+?)(?:@\dx)?\.(?:webp|png|svg)"/g)].map((m) => decodeURIComponent(m[1] + '/' + m[2]));
// (computed afresh each time and leaving no trace on the card: textOf keeps its text on the card, and a card's key may
// still change after the pool is filtered)
// (a box that is a drawing only is told apart by its worksheet type and the fingerprint of its key, as the forms keep it)
const sigOf = (c, type) => crypto.createHash('sha1').update(c.key.startsWith('n:') ? c.key : type + '|' + c.key).digest('hex').slice(0, 16);
const printOf = (c, type) => { const kept = c._text; c._text = null; const t = textOf(c); c._text = kept; return taskPrint({ text: t || boxText(c.html).replace(/^\d+\s*/, ''), pictures: boxPics(c.html), answer: String(c.ans) }, { type, sig: sigOf(c, type) }); };
// the prints a check of the year may not take: those of the unit checks always; those of the checks of the year built
// before it where the pool allows (a type of few tasks — ten shapes to count the sides of — would otherwise be used up
// by the unit check and the first check of the year; the forms of one check never share a task either way)
let YEAR_EXCLUDE = null, YEAR_STRICT = null, YEAR_LOOSE = null;
// (G1 2026-12-14) a placement check whose blueprint carries looseOfYear: its loose pass is clear of the unit checks' boxes only
let UNIT_ONLY_PRINTS = null;
/** (fix round 2026-11-23) THE NO-REPEAT RULE between related checks: the three checks of the year of one grade and subject,
 *  the end check of a grade and the beginning check of the next (the same subject), and every check of the year against
 *  every placement check. Besides the print and the typed fingerprint, two stronger fingerprints of a box count there:
 *  the same ITEM with the same WORD answer of the same worksheet type ("wa:", a card that prints words, without its options,
 *  and an answer of three letters or more: the opposite of true asked among other words is the same task) and the same TEXT read ("tx:", data-lcs-text: a story or a passage read again with
 *  another question). Kept hashed; gates.js (T19) reads them from the content files. */
/** the words of a card without the element that holds its options (the parent of its first right option): what a choice
 *  card asks, as text ("true" of "true: big, correct, false"; "Birds fly ___ in spring."); null for a card without options */
const VOID_TAGS = new Set(['img', 'br', 'hr', 'input', 'meta', 'link', 'area', 'base', 'col', 'embed', 'source', 'track', 'wbr']);
const askTextOf = (html) => {
  const re = /<\/?([a-zA-Z][\w-]*)[^>]*>/g, stack = [];
  let m, target = null;
  while ((m = re.exec(html))) {
    const name = m[1].toLowerCase();
    if (m[0][1] === '/') { const open = stack.pop(); if (target && open === target) return (html.slice(0, target.start) + ' ' + html.slice(re.lastIndex)).replace(/<style[^]*?<\/style>/g, ' ').replace(/<svg[^]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase(); continue; }
    if (!target && /\sdata-lcs-correct(?:[=\s>\/]|$)/.test(m[0]) && !/data-lcs-correct="(?:0|false)"/.test(m[0])) { target = stack[stack.length - 1] || null; if (!target) return null; }
    if (!/\/\s*>$/.test(m[0]) && !VOID_TAGS.has(name)) stack.push({ start: m.index });
  }
  return null;
};
/** (Stage F-5b) the box of a text listing (dump.json: text, pictures, answer) as one key whatever the order of its options */
// (a box of numbers is the same task whatever pictures stand for its numbers and whatever worksheet prints it: 22 : 5
// with avocados or with turtles, 4 · 2 on the times-table page or on the equal-groups page; a box the listing names by
// nothing but its answer, a ten-frame whose pictures it does not print, has no key: every 5 would be one box)
const tkOfListing = (type, text, pictures, ans) => { const toks = [...new Set(String(text || '').toLowerCase().split(/[^\p{L}\p{N}:]+/u).filter(Boolean))].sort(), nums = toks.some((x) => /\d/.test(x)); if (!toks.length && !(pictures || []).length) return null; return 'tk:' + crypto.createHash('sha1').update((nums ? '#' : type) + '|' + toks.join(' ') + '|' + (nums ? '' : (pictures || []).slice().sort().join(',')) + '|' + String(ans)).digest('hex').slice(0, 16); };
// (Stage F-5b) the right SENTENCE of a choice is the item, whatever options stand beside it: a question to ask back, a piece of
// feedback, a sentence of direct speech the child circles (for direct speech the words spoken: "Mia fragt: „Darf ich
// mitspielen?“" and "Amira fragt: …" are one task, three words or more; a quote that is no speech, „Dann“ in a piece of feedback, leaves the whole
// sentence). Four words or more: a label (offene Frage, Natur und Wetter) is no item
const saOf = (type, ans) => { const s = String(ans == null ? '' : ans).replace(/^\d+:/, '').trim(); if (!s || s.includes('|')) return null; const q = s.match(/^[^„:]+:\s*„([^“]+)“\s*$/u), v = (q ? q[1] : s).toLowerCase().replace(/\s+/g, ' ').trim(); return v.split(' ').length >= (q ? 3 : 4) ? 'sa:' + crypto.createHash('sha1').update(type + '|' + v).digest('hex').slice(0, 16) : null; };
const moreOf = (c, type) => {
  const out = [];
  const ans = String(c.ans).split('|').map((x) => x.replace(/^\d+:/, '').trim().toLowerCase()).join('|');
  // (the item, not the answer alone: a card that prints words, as text without the element that holds its options
  // (askTextOf; a card whose options the cutter does not mark: the SET of its words, in any order) and its answer; a closed set of answers — the names of four shapes, simple,
  // compound, complex — is many items)
  // (second fix round) a card that holds nothing but its options and its pictures: a picture the answer word names is that
  // word's item, whatever its drawing (rock: camping/rock and beach/rock); other pictures (seven apples: odd) are the item
  // with all their copies; a card that holds nothing but a drawing has no word item (its print and fingerprint compare it)
  const all = boxPics(c.html).slice().sort(), named = all.some((x) => x.split('/')[1].replace(/_\d+$/, '').replace(/_/g, ' ').toLowerCase() === ans);
  if (/\p{L}{3,}/u.test(ans) && /\p{L}/u.test(textOf(c))) { const item = askTextOf(c.html);
    const what = item == null ? [...new Set(textOf(c).toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean))].sort().join(' ') : item !== '' ? item : all.length ? (named ? '' : all.join(',')) : null;
    if (what != null) out.push('wa:' + crypto.createHash('sha1').update(type + '|' + what + '|' + ans).digest('hex').slice(0, 16)); }
  // (second fix round) the same TEXT is the same text whatever its paragraph or task: data-lcs-text names "<text>|<task>"
  const t = textId(c);
  if (t) out.push('tx:' + crypto.createHash('sha1').update(String(t).split('|')[0]).digest('hex').slice(0, 16));
  // … the same PICTURE with the same answer word is the same box, whatever its options and their order (log lock, lock log)
  // (every copy of a picture: seven apples are not nine apples)
  // (Stage F-5b) … and the same box whatever the ORDER of its options: the same worksheet type, the same set of words and
  // numbers on it, the same pictures and the same answer (7 + 6 and 6 + 7 asked by one doubling; a clock with its three
  // times in another order; a sentence with "laut, leise" or "leise, laut"). A check of the year reads it from the text
  // listings of the unit checks too (tkOfListing above)
  { const tk = tkOfListing(type, textOf(c) || boxText(c.html).replace(/^\d+\s*/, ''), all, c.ans); if (tk) out.push(tk); }
  { const sa = saOf(type, c.ans); if (sa) out.push(sa); }
  if (all.length && /\p{L}{2,}/u.test(ans)) out.push('pa:' + crypto.createHash('sha1').update(all.join(',') + '|' + ans).digest('hex').slice(0, 16));
  // (Stage F-5b) … and a box that shows one picture to put among the pictures of its options (the hat to sort into the box
  // of clothes): its first picture with its answer word is the item, whatever the pictures of its boxes
  { const first = boxPics(c.html)[0]; if (first && all.length >= 3 && /\p{L}{2,}/u.test(ans)) out.push('pf:' + crypto.createHash('sha1').update(type + '|' + first + '|' + ans).digest('hex').slice(0, 16)); }
  // … and a box of several sentences ("Every day Mia ___ in the park. (hop)"): every sentence with its verb is an item ('se:'),
  // and its frame without the verb ('fr:', for the two forms of one check only: the same frame with another verb)
  const sents = [...textOf(c).matchAll(/([^.?!()]*?[.?!])\s*\((\p{L}+)\)/gu)];
  if (sents.length >= 2) for (const m of sents) { const fr = m[1].toLowerCase().replace(/\s+/g, ' ').trim(); out.push('se:' + crypto.createHash('sha1').update(type + '|' + fr + '|' + m[2].toLowerCase()).digest('hex').slice(0, 16), 'fr:' + crypto.createHash('sha1').update(type + '|' + fr).digest('hex').slice(0, 16)); }
  return out;
};
/** (second fix round) the fingerprints that make two boxes ONE ITEM for a child taking form A and form B of one check: the
 *  item with its answer, the picture with its answer, a sentence, a sentence frame (not the text read: two parts of one form
 *  may read one text) */
const itemKeys = (c, type) => (c._items && c._itemsType === type ? c._items : (c._itemsType = type, c._items = moreOf(c, type).filter((k) => /^(wa|pa|se|fr|tk|pf|sa):/.test(k))));   // (Stage F-5b: and tk, the same box in another order of its options, and pf, the one picture to place)
let ITEMS_A = new Set(), ITEMS_B = new Set();
/** two checks of the year whose boxes the rule keeps apart (ids year-<k|1|2|3>-<subject>-<time>) */
const YEAR_ID = /^year-(k|\d)-([a-z]+)-(beginning|middle|end)$/;
const relatedYear = (a, b) => {
  const x = YEAR_ID.exec(a), y = YEAR_ID.exec(b), G = ['k', '1', '2', '3'];
  if (!x || !y || x[2] !== y[2] || a === b) return false;
  if (x[1] === y[1]) return true;
  const nx = G.indexOf(x[1]), ny = G.indexOf(y[1]);
  // (second fix round) the beginning check of a grade is kept apart from the end AND the middle check of the grade before
  return (ny === nx + 1 && x[3] !== 'beginning' && y[3] === 'beginning') || (nx === ny + 1 && y[3] !== 'beginning' && x[3] === 'beginning');
};
/** (a check of the year, for its reviewer) a key that draws its answer by a style (the sentence put in order, the person
 *  word in its socket) has no answer the listing can print: the answer the card's own markup names is given instead */
const keyReads = (c) => { if (!/^key:/.test(String(c.ans))) return {}; const v = [...c.html.matchAll(/data-lcs-(?:canonical|person)="([^"]+)"/g)].map((m) => unesc(m[1])); return v.length ? { keyReads: [...new Set(v)].join(' | ') } : {}; };
/** the pictures of a task of words or sounds (cut-cards.js: keys t: and p:), by name: a picture stands once in a form,
 *  whatever the part (the zebra of the sound boxes is not spelled two parts further down) */
const picsOf = (c) => (/^[tp]:/.test(c.key) ? (c._pics || (c._pics = [...new Set([...c.html.matchAll(/src="[^"]*?([^"\/]+)\/([^"\/]+?)(?:@\dx)?\.(?:webp|png|svg)"/g)].map((m) => decodeURIComponent(m[1] + '/' + m[2])))])) : []);
let PICS_A = new Set(), PICS_B = new Set();          // per unit (set where its plans are made)
// the texts a form has printed so far (data-lcs-text of a reading card): a later part prefers a text the child has not read
// in this form yet (2026-11-19: form A printed The Pony Express in three of its five parts). Only reading cards carry it.
let TEXTS_A = new Set(), TEXTS_B = new Set();
// the line under the title: K–1 children listen ("Listen to your teacher."); Grade 2–3 children read the parts themselves
// (2026-11-19, two US reading reviews): ui.pageInstructionReaders where the language has one
let PAGE_INSTR = null;
const textId = (c) => { if (c._tid === undefined) { const m = /data-lcs-text="([^"]*)"/.exec(c.html); c._tid = m && m[1] ? m[1] : null; } return c._tid; };
let WORDS_A = new Set(), WORDS_B = new Set();        // the words a form has printed in its parts of words (list disjointForm)
/** a word a form has printed, or a form of it (start and starta, slut and sluta: one word to a child; review sv.review-2) */
const inWords = (set, w) => { for (const x of set) if (x === w || (Math.min(x.length, w.length) >= 4 && (x.startsWith(w) || w.startsWith(x)))) return true; return false; };
/** the drawings of a card, each as its markup (lists otherDrawings: no figure of form A's box in form B's) */
const drawingsOf = (c) => c._svgs || (c._svgs = c.html.match(/<svg[^]*?<\/svg>/g) || []);
const shown = (c, set, others, small) => picsOf(c).some((p) => (!small && set.has(p)) || others.some((x) => picsOf(x).includes(p)));
/** a card that hides a number inside the task ("? + 3 = 7") and not at its end */
const inside = (c) => (/\?/.test(c.kind) && !/\?\s*$/.test(c.kind) ? 1 : 0);
/** the larger numbers of a task that are its own (not furniture): two cards of one part do not share one */
const own = (plan, c) => c.nums.filter((n) => n >= 11 && !plan.furniture.has(n));
const shares = (plan, c, chosen) => { const seen = new Set(chosen.flatMap((x) => own(plan, x))); return own(plan, c).some((n) => seen.has(n)); };
/** a task whose numbers lie ten or more apart (72 and 97) is not the task of two numbers in one ten (94 and 97) */
/** … and two equal numbers (65 and 65) are a third case: form B has it only where form A has it */
/** … and two numbers of three digits in ONE hundred (746 and 775) are a fourth: the hundreds do not decide */
const wide = (c) => { const lo = c.nums[0], hi = c.nums[c.nums.length - 1]; return c.nums.length < 2 ? 'one' : hi === lo ? 'equal' : lo >= 100 && Math.floor(lo / 100) === Math.floor(hi / 100) ? 'sameH' : hi - lo >= 10 ? 'far' : 'close'; };
/** where in the range of the type's sizes the cards of a section are taken: not all from the top (10 would be the
 *  answer everywhere), and both forms get the same spread because B follows A card by card */
const SPREAD = { 1: [0.6], 2: [0.75, 0.4], 3: [0.5, 0.9, 0.15] };   // (three: a middle, a large and a small one — 7, 6, 5 sides read as a countdown)
// (two apart at least: doubles and other tasks whose sizes go in steps of two have no neighbour one apart)
const near = (x, y) => Math.abs(x.mag - y.mag) <= Math.max(2, Math.round(y.mag * 0.2));
/** a card of form A needs a card of form B: the same kind, about the same size, another task */
const partner = (plan, c) => plan.b.cards.some((x) => x.kind === c.kind && x.key !== c.key && !x.twins && near(x, c) && wide(x) === wide(c));
function chooseA(plan, usedA, soloA) {
  let cands = plan.a.cards.filter((c) => !c.inOrder && !c.twins && !plan.avoid.includes(c.mag) && !facts(c).some((k) => usedA.has(k)) && !(c.fact2 && usedA.has(c.fact2)) && !(plan.disjointForm && wordsOf(c).some((w) => inWords(WORDS_A, w))) && !(plan.posA != null && c.pos !== plan.posA) && !(solo(c) && soloA.has(solo(c))) && !shown(c, PICS_A, [], plan.small));
  // a type that has pairs in one hundred: the part asks one pair the hundreds do not decide (taken first: they are
  // few) and one they do
  const pairs = plan.take >= 2 && cands.some((c) => wide(c) === 'sameH');
  if (new Set(cands.map(inside)).size > 1) cands = cands.filter(inside);       // a page that hides a number is about that
  const mags = [...new Set(cands.map((c) => c.mag))].sort((x, y) => x - y);
  const out = [];
  for (const [i, t] of ((rules.fourCards || []).includes(plan.type) && plan.take === 4 ? [0.5, 0.9, 0.15, 0.7] /* (nl-units-2) four kinds, one card of each */ : SPREAD[plan.take] || SPREAD[3]).entries()) {
    // a part blended of several worksheet types (lists: blend) takes its boxes from them in turn, and only cards
    // that form B can answer with a card of the same type and size
    const from = plan.sources > 1 ? cands.filter((c) => c.src === i % plan.sources && partner(plan, c))
      : plan.slotWide && plan.slotWide[i] ? cands.filter((c) => wide(c) === plan.slotWide[i] && partner(plan, c))
      : pairs && i < 2 ? cands.filter((c) => wide(c) === (i ? 'far' : 'sameH') && partner(plan, c)) : cands;
    const sizes = from !== cands ? [...new Set(from.map((c) => c.mag))].sort((x, y) => x - y) : mags;
    const want = sizes[Math.round(t * (sizes.length - 1))];
    const ok = from.filter((c) => !(plan.distinctAnswers && clash(c, out)) && !(plan.mixKinds && out.some((x) => x.kind === c.kind)) && !(plan.sameGiven && out.some((x) => (x.given || []).join() === (c.given || []).join())) && !(printed(c) && out.some((x) => printed(x) === printed(c))) && !shown(c, new Set(), out) && !(plan.disjoint && out.some((x) => wordsOf(x).some((w) => wordsOf(c).includes(w)))) && !out.some((x) => x.key === c.key || (x.ans === c.ans && !(/^[tp]:/.test(c.key) && /^\d+$/.test(String(c.ans)) && c.mag === 0)) || (x.ask && x.ask === c.ask) || (x.pos != null && x.pos === c.pos && i < 3) || (c.mag > 0 && x.mag === c.mag)) && !(!plan.sharesOk && shares(plan, c, out)));
    const seenA = (x) => (plan.small && picsOf(x).some((p) => PICS_A.has(p)) ? 1 : 0);
    const readA = (x) => (textId(x) && TEXTS_A.has(textId(x)) ? 1 : 0);
    ok.sort((x, y) => (readA(x) - readA(y)) || (seenA(x) - seenA(y)) || (plain(y) - plain(x)) || (Math.abs(x.mag - want) - Math.abs(y.mag - want)));
    if (ok[0]) out.push(ok[0]);
  }
  return out;
}
/** for each card of A a card of the SAME KIND (the unknown in the same place, the same sign) and of the same size,
 *  that is no fact of form A or of form B so far, shares no total and no larger number with the part's other cards,
 *  and whose right option, if it is a choice, does not sit where A has it when the pool offers that */
// (fr-units-world-k, 2026-12-23) list kindSets { "<sign>": <places> }: a part that sorts into three places or more (kindAttr
// "<sign>-<place>"). Form B asks first the places form A does not ask, so that the two forms together ask all of them and never
// have the same two answers turned round.
function chooseB(plan, cardsA, usedA, usedB, soloB) {
  const place = (c) => /·([\p{L}\d]+)-(\d+)/u.exec(String(c.kind)), sign = cardsA.length >= 2 && place(cardsA[0]) && (baseRules.kindSets || {})[place(cardsA[0])[1]];
  if (!sign || plan.kindsB) return chooseBPlain(plan, cardsA, usedA, usedB, soloB);
  const has = [...new Set(cardsA.map((c) => c.kind))], open = [...new Set(plan.b.cards.map((c) => c.kind))].filter((k) => !has.includes(k)).sort((x, y) => plan.b.cards.filter((c) => c.kind === y).length - plan.b.cards.filter((c) => c.kind === x).length || (x < y ? -1 : 1));
  const n = cardsA.length, tries = [], sets = (l, k) => (k === 0 ? [[]] : l.flatMap((x, i) => sets(l.slice(i + 1), k - 1).map((r) => [x].concat(r))));
  for (const o of sets(open, Math.min(open.length, n))) for (const h of sets(has, n - o.length)) tries.push(o.concat(h));
  let best = [];
  for (const t of tries) { plan.kindsB = t; const got = chooseBPlain(plan, cardsA, usedA, usedB, soloB); if (got.length > best.length) best = got; if (best.length === n) break; }
  delete plan.kindsB;
  return best;
}
function chooseBPlain(plan, cardsA, usedA, usedB, soloB) {
  STRICT_LEAD = true;
  const strict = chooseBOnce(plan, cardsA, usedA, usedB, soloB);
  if (strict.length >= cardsA.length) return strict;
  STRICT_LEAD = false;
  const loose = chooseBOnce(plan, cardsA, usedA, usedB, soloB);
  STRICT_LEAD = true;
  return loose.length > strict.length ? loose : strict;
}
function chooseBOnce(plan, cardsA, usedA, usedB, soloB) {
  const askedA = new Set(cardsA.map((x) => x.ask).filter(Boolean));
  const shownA = new Set(cardsA.map(shapes).filter(Boolean));
  // the cards form B may take for a box of form A, the best first, given the boxes of the part taken so far
  const candidates = (ca, out) => {
    // a number of three digits one or two away from form A's (262 and 263) reads as the same task: taken only
    // when the pool has nothing further away
    const twin = (x) => (ca.mag >= 100 && Math.abs(x.mag - ca.mag) < ca.mag * 0.05 ? 1 : 0);
    // … and in another hundred when the pool has one (262 and 246 both have 2 hundreds)
    // (list otherLead: also for numbers of two digits — 56 in form A and 58 in form B both show five tens)
    const lead = (x) => ((ca.mag >= 100 || (plan.otherLead && ca.mag >= 10)) && String(x.mag)[0] === String(ca.mag)[0] ? 1 : 0);
    // (list sameGap) two groups to compare: about as far apart as in form A (8 against 6 is counted, 8 against 3 is seen)
    const gap = (x) => (x.nums.length >= 2 ? x.nums[x.nums.length - 1] - x.nums[0] : 0);
    // (list otherRest) a division with a remainder: another number to divide and another remainder than in form A
    const rest = (x) => { const n = printed(x).split(',').map(Number); return n.length >= 2 && n[1] ? [n[0], n[0] % n[1]] : [NaN, NaN]; };
    // a type without numbers whose forms must be alike (lists: sameLook): the card with about as much drawing
    const looks = (x) => (plan.sameLook ? Math.abs(drawn(x) - drawn(ca)) : 0) + Math.abs((x.len || 0) - (ca.len || 0));
    const ok = plan.b.cards.filter((c) => c.kind === (plan.kindsB ? plan.kindsB[out.length] : ca.kind) && !(plan.distinctAnswers && clash(c, out)) && !c.inOrder && !c.twins && !(c.ask && askedA.has(c.ask) && !plan.askAgain) && !(shapes(c) && shownA.has(shapes(c)) && !plan.shapesOk) && !(solo(c) && soloB.has(solo(c))) && !(printed(c) && out.concat(cardsA).some((x) => printed(x) === printed(c))) && !shown(c, PICS_B, out, plan.small) && !(plan.disjoint && out.some((x) => wordsOf(x).some((w) => wordsOf(c).includes(w)))) && !(plan.sameGiven && (c.given || []).join() !== (ca.given || []).join()) && !(plan.sameAnswer && c.ans !== ca.ans) && !(plan.otherTask && cardsA.some((x) => x.kind === c.kind && x.ans === c.ans)) && !(plan.sameAnswerSet && (String(c.ans).split('|').sort().join('|') !== String(ca.ans).split('|').sort().join('|') || c.ans === ca.ans)) && near(c, ca) && wide(c) === wide(ca) && !plan.avoid.includes(c.mag)
      && !(fact(c) && (usedA.has(fact(c)) || usedB.has(fact(c)))) && !(leadFact(c) && (usedB.has(leadFact(c)) || (STRICT_LEAD && usedA.has(leadFact(c))))) && !(c.fact2 && (usedB.has(c.fact2) || cardsA.some((x) => x.fact2 === c.fact2))) && !cardsA.some((x) => x.key === c.key)
      // (review sv.review-2) a figure of form A's box does not stand in form B's box; a word of as many sounds as form A's
      && !(plan.otherDrawings && drawingsOf(c).some((d) => cardsA.some((x) => drawingsOf(x).includes(d)))) && !(plan.sameSize && c.mag !== ca.mag) && !(plan.otherFirst && (c.given || [])[0] === (ca.given || [])[0])
      && !(plan.sameGap && Math.abs(gap(c) - gap(ca)) > 1) && !(plan.otherRest && (rest(c)[0] === rest(ca)[0] || rest(c)[1] === rest(ca)[1])) && !(plan.disjointForm && wordsOf(c).some((w) => inWords(WORDS_B, w)))
      && !out.some((x) => x.key === c.key || (x.ans === c.ans && !(/^[tp]:/.test(c.key) && /^\d+$/.test(String(c.ans)) && c.mag === 0)) || (x.ask && x.ask === c.ask) || (c.mag > 0 && x.mag === c.mag)) && !(!plan.sharesOk && shares(plan, c, out.concat(cardsA))) && !(YEAR && textId(c) && cardsA.some((x) => textId(x) === textId(c))) && !itemKeys(c, plan.type).some((k) => ITEMS_A.has(k) || ITEMS_B.has(k) || cardsA.some((x) => itemKeys(x, plan.type).includes(k))) && !out.some((x) => itemKeys(x, plan.type).some((k) => itemKeys(c, plan.type).includes(k))));
    const asked = new Set(cardsA.map((x) => x.ans));
    const seenInA = (x) => (picsOf(x).some((p) => PICS_A.has(p)) ? 1 : 0);
    // (a task of sounds whose answer IS its size — four sounds — keeps that size in form B: another word of four sounds)
    const again = (x) => (/^[tp]:/.test(x.key) && String(x.mag) === String(x.ans) ? 0 : asked.has(x.ans) ? 1 : 0);
    const seenB = (x) => (plan.small && picsOf(x).some((p) => PICS_B.has(p)) ? 1 : 0);
    const readB = (x) => (textId(x) && TEXTS_B.has(textId(x)) ? 1 : 0);
    // … and a text form A printed: form B is read cold where the pool allows (second review 2026-11-19)
    const readInA = (x) => (textId(x) && TEXTS_A.has(textId(x)) ? 1 : 0);
    // (second review 2026-11-15) lists otherWords / otherNums: the box of form B that shares the fewest own words (numbers)
    // with the part's boxes of form A; list spreadPos: a right option where no box of the part has it yet in form B
    const overlap = (x) => (plan.otherWords ? ownWords(plan, x).filter((w) => cardsA.some((a) => ownWords(plan, a).includes(w))).length : 0)
      + (x.attrVals ? x.attrVals.filter((v) => cardsA.some((a) => (a.attrVals || []).includes(v))).length : 0);   // (list keyAttr: a bag of form A does not stand in form B)
    const numsShared = (x) => (plan.otherNums ? [...new Set(x.nums)].filter((n) => !plan.furniture.has(n) && cardsA.some((a) => a.nums.includes(n))).length : 0);
    const posTaken = (x) => (plan.spreadPos && x.pos != null && out.some((o) => o.pos === x.pos) ? 1 : 0);
    // (list askAgain) a place form A has not asked comes first, so that the two forms together ask all of them
    const askedInA = (x) => (plan.askAgain && x.ask && askedA.has(x.ask) ? 1 : 0);
    ok.sort((x, y) => (askedInA(x) - askedInA(y)) || (overlap(x) - overlap(y)) || (numsShared(x) - numsShared(y)) || (posTaken(x) - posTaken(y)) || (again(x) - again(y)) || (readInA(x) - readInA(y)) || (readB(x) - readB(y)) || (seenB(x) - seenB(y)) || (seenInA(x) - seenInA(y)) || (twin(x) - twin(y)) || (lead(x) - lead(y)) || ((ca.pos != null && x.pos === ca.pos) - (ca.pos != null && y.pos === ca.pos)) || (plain(y) - plain(x)) || (looks(x) - looks(y)) || (Math.abs(x.mag - ca.mag) - Math.abs(y.mag - ca.mag))
      // two candidates equally far from A's size: the larger one for the first box, the smaller for the second, so that
      // form B is not the easier form as a whole
      || (out.length % 2 === 0 ? y.mag - x.mag : x.mag - y.mag));
    return ok;
  };
  // the first choice of every box, and when that leaves a later box empty, the next one (six-sided shape: 5 or 7 sides
  // in form B; taking 7 leaves nothing for the eight-sided one)
  const out = [];
  const fillFrom = (i) => { if (i === cardsA.length) return true; for (const c of candidates(cardsA[i], out).slice(0, 8)) { out.push(c); if (fillFrom(i + 1)) return true; out.pop(); } return false; };
  if (!fillFrom(0)) {
    out.length = 0;
    for (const ca of cardsA) {
      const ok = candidates(ca, out);
      if (ok[0]) out.push(ok[0]);
      else if (has('debug')) { const P = plan.b.cards; console.log('      [form B of lesson ' + plan.lesson + ', ' + plan.type + '] no box for «' + String(ca.ans).slice(0, 30) + '» (kind ' + ca.kind + ', size ' + ca.mag + '): pool ' + P.length + ', same kind ' + P.filter((c) => c.kind === ca.kind).length + ', near ' + P.filter((c) => c.kind === ca.kind && near(c, ca) && wide(c) === wide(ca)).length + ', not a task of A ' + P.filter((c) => c.kind === ca.kind && near(c, ca) && !cardsA.some((x) => x.key === c.key)).length + ', picture free ' + P.filter((c) => c.kind === ca.kind && !cardsA.some((x) => x.key === c.key) && !shown(c, PICS_B, out)).length + '; kinds in the pool: ' + [...new Set(P.map((c) => c.kind))].join(' / ')); }
    }
  }
  return out;
}

(async () => {
  const unitsFile = JSON.parse(fs.readFileSync(path.join(REPO, 'frontend', 'content', 'units', 'units.' + loc + '.json'), 'utf8'));
  const grades = arg('grades', '') ? arg('grades', '').split(',') : null;
  const subject = arg('subject', '');
  const only = arg('unit', '');
  // (Stage C-2) --year: the checks of the year as synthetic units, in the order of their blueprint
  const blueprint = YEAR ? JSON.parse(fs.readFileSync(path.join(__dirname, PLACEMENT ? 'placement' : 'year', loc + '.json'), 'utf8')) : null;
  const yearUnit = (c) => {
    const copy = (p, n) => {
      const src = unitsFile.units.find((x) => x.id === p.unit), l = src && src.lessons.find((x) => (x.id || x.point) === p.lesson);
      if (!l) throw new Error(c.id + ': the unit ' + p.unit + ' has no lesson ' + p.lesson + ' (run year/draft.js)');
      const paper = (l.paper || []).map((x) => Object.assign({}, x)), own = paper.find((x) => x.type === p.type);
      if (!own) throw new Error(c.id + ': lesson ' + p.lesson + ' of ' + p.unit + ' hands out no ' + p.type + ' (run year/draft.js)');
      if (p.level) own.level = p.level;              // the Kindergarten entry check: the easy level
      return Object.assign({}, l, { n, srcN: l.n, startAt: p.startAt || null, unitId: p.unit, unitGrade: src.grade, unitTitle: src.title, unitSlug: src.slug, onlyType: p.type, paper: [own].concat(paper.filter((x) => x !== own)) });
    };
    // (a part's alternates: the other parts of its unit's check, best first, tried in its place when it gives no part)
    const lessons = c.parts.map((p, i) => Object.assign(copy(p, i + 1), { alts: (p.alts || []).map((a) => copy(Object.assign({ unit: p.unit }, a), i + 1)) }));
    const title = PLACEMENT ? fill(ui['placeCheckTitle_' + c.path] || ui.placeCheckTitle, { path: ui['placePath_' + c.path] }) : fill((String(c.grade) === 'K' && (ui['yearCheckTitle_K_' + c.subject] || ui.yearCheckTitle_K)) || (ui['yearCheckTitle_' + c.grade + '_' + c.subject] || ui.yearCheckTitle), { grade: ui['yearGrade_' + c.grade], subject: ui['yearSubject_' + c.subject], time: ui['yearTime_' + c.time + '_' + c.grade + '_' + c.subject] || ui['yearTime_' + c.time + '_' + c.grade] || ui['yearTime_' + c.time] });
    return { id: c.id, slug: c.slug, title, grade: c.grade, subject: c.subject, status: 'live', year: c, lessons };
  };
  const units = YEAR ? blueprint.checks.filter((c) => (!only || only.split(',').includes(c.id)) && (!subject || c.subject === subject) && (!grades || grades.includes(String(c.grade)))).map(yearUnit)
    // (nl-math-checks, 2026-12-22: --pilot builds the check of a unit that waits for its review too)
    // (a preschool theme, Stage D-4, has no unit check by design: its measure is the observation checklist of its guide)
    : unitsFile.units.filter((u) => (u.status === 'live' || (has('pilot') && u.status === 'pilot')) && u.subject !== 'theme' && (!only || only.split(',').includes(u.id)) && (!subject || u.subject === subject) && (!grades || grades.includes(String(u.grade))))
      // (list checkTitle, no 2026-12-22) a check that asks less, or more, than its unit's title says has a title of its own
      .map((u) => ((baseRules.checkTitle || {})[u.id] ? Object.assign({}, u, { title: baseRules.checkTitle[u.id] }) : u));
  const outRoot = YEAR ? path.join(REPO, 'out', 'assessments', loc, PLACEMENT ? 'placement' : 'year') : path.join(REPO, 'out', 'assessments', loc);
  // the prints no check of the year may take: every box of every unit check (both forms) and every box of the checks of
  // the year that come before it in the blueprint (built in this run, or in an earlier one)
  // … and the same TYPE with the same fingerprint of what a card asks ("ts:<type>|<sig>", from the committed checks file):
  // a story page reads the same story in a part of the same kind whatever the order of its options, and the same fact
  // of one type is one task
  const typedSigs = (parts, cards) => parts.flatMap((t, i) => (cards[i] || []).map((sig) => 'ts:' + t + '|' + sig));
  const unitPrints = YEAR ? (() => { const f = path.join(__dirname, 'year', 'unit-tasks.' + loc + '.json'); if (!fs.existsSync(f)) throw new Error('no ' + path.relative(REPO, f) + ' (run assemble.js --loc=' + loc + ' --unit-tasks first)'); const s = new Set(); for (const v of Object.values(JSON.parse(fs.readFileSync(f, 'utf8')).units)) for (const k of ['A', 'B']) for (const p of v[k].flat()) s.add(p);
    for (const c of JSON.parse(fs.readFileSync(path.join(REPO, 'frontend', 'content', 'assessments', 'checks.' + loc + '.json'), 'utf8')).checks) for (const k of ['A', 'B']) for (const x of typedSigs(c.parts.map((p) => p.type), c.forms[k].cards)) s.add(x);
    // (Stage F-5b) … and every box of a unit check as its text listing reads it (out/assessments/<loc>/<unit>/dump.json),
    // whatever the order of its options: the prints above compare the order too
    for (const c of JSON.parse(fs.readFileSync(path.join(REPO, 'frontend', 'content', 'assessments', 'checks.' + loc + '.json'), 'utf8')).checks) { const f = path.join(REPO, 'out', 'assessments', loc, c.unit, 'dump.json'); if (!fs.existsSync(f)) continue;
      const d = JSON.parse(fs.readFileSync(f, 'utf8')); for (const q of d.parts || []) for (const k of ['formA', 'formB']) for (const b of q[k] || []) { const tk = tkOfListing(q.type, b.text, b.pictures, b.answer); if (tk) s.add(tk); const sa = saOf(q.type, b.answer); if (sa) s.add(sa); } }
    // (a placement check) … and every box of the checks of the year (their prints and their typed fingerprints)
    UNIT_ONLY_PRINTS = new Set(s);
    if (PLACEMENT) { const yf = path.join(REPO, 'out', 'assessments', loc, 'year', 'checks.json'); if (!fs.existsSync(yf)) throw new Error('no ' + path.relative(REPO, yf) + ' (build the checks of the year first: a placement check keeps clear of their boxes)');
      for (const c of JSON.parse(fs.readFileSync(yf, 'utf8')).checks) for (const k of ['A', 'B']) for (const x of c.forms[k].tasks.flat().concat(typedSigs(c.sections.map((q) => q.type), c.forms[k].sigs), (c.forms[k].more || []).flat(2))) s.add(x); }
    return s; })() : null;
  const yearPrintsBefore = YEAR ? (() => { const f = path.join(outRoot, 'checks.json'); return fs.existsSync(f) ? new Map(JSON.parse(fs.readFileSync(f, 'utf8')).checks.map((c) => [c.unit, ['A', 'B'].flatMap((k) => c.forms[k].tasks.flat().concat(typedSigs(c.sections.map((s) => s.type), c.forms[k].sigs), (c.forms[k].more || []).flat(2)))])) : new Map(); })() : null;
  // (--screen) the committed checks of this kind: a screen form is written only for a live one, from its own cards
  const committed = PIN ? (() => { const f = path.join(REPO, 'frontend', 'content', 'assessments', (PLACEMENT ? 'placement' : YEAR ? 'year' : 'checks') + '.' + loc + '.json'); return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')).checks : []; })() : [];
  const published = (id) => committed.find((c) => (c.id || c.unit) === id && (c.status === 'live' || (has('pilot') && c.status === 'pilot'))) || null;   // (fr-units-1) --screen --pilot: also the checks that wait for their review, so their screen forms are ready the day they go live
  const screenStats = { written: 0, mismatch: [], parts: 0, onScreen: 0, why: {} };
  if (!PIN) fs.mkdirSync(outRoot, { recursive: true });
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  const built = [];
  const load = async (file, html) => { fs.writeFileSync(file, html, 'utf8'); await page.setViewport({ width: 703, height: 945, deviceScaleFactor: 2 }); await page.goto(url.pathToFileURL(file).href, { waitUntil: 'networkidle0' }); await page.evaluate(() => document.fonts.ready); };

  for (const u of units) {
    rules = rulesFor(u.id);
    if (rules.noCheck[u.id]) { console.log('--    ' + u.id + ': no check by a ruling: ' + rules.noCheck[u.id]); continue; }
    if (YEAR) {
      // (looseOfUnits, a check of facts learned by heart: its loose pass keeps clear of the earlier placement checks only)
      const looseOfUnits = !!(PLACEMENT && u.year && u.year.looseOfUnits), looseOfYear = looseOfUnits || !!(PLACEMENT && u.year && u.year.looseOfYear);
      YEAR_LOOSE = new Set(looseOfUnits ? [] : looseOfYear ? UNIT_ONLY_PRINTS : unitPrints);
      YEAR_STRICT = new Set(unitPrints);
      for (const c of blueprint.checks) { if (c.id === u.id) break; for (const p of yearPrintsBefore.get(c.id) || []) { YEAR_STRICT.add(p); if (looseOfYear || relatedYear(c.id, u.id)) YEAR_LOOSE.add(p); } }
    }
    const dir = PIN ? path.join(REPO, 'out', 'assessments', REPRINT ? '_reprint-tmp' : '_screen-tmp', loc, u.id) : path.join(outRoot, u.id);
    if (PIN && !published(u.id)) { console.log('--    ' + u.id + ': not a live published check; no ' + (REPRINT ? 'reprint' : 'screen form')); continue; }
    // (--screen) the committed cards are taken from today's pools by their fingerprints (a pool may have grown since the
    // build that was published: a fresh choice could differ); a card no longer in a pool leaves the normal choice, and the
    // gate below refuses the form
    const PUB = PIN ? published(u.id) : null;
    // (--screen) the committed part a built part stands for: a unit check by its lesson, a check of the year by its type
    // when every part of the printed form has its own type; else part for part
    const pubIndex = (pb, lesson, type, i) => {
      if (!Array.isArray(pb.parts)) return i;
      if (!YEAR) return pb.parts.findIndex((p) => p.lesson === lesson);
      const types = pb.parts.map((p) => p.type);
      return new Set(types).size === types.length ? types.indexOf(type) : i;
    };
    // (fr-units-world-k) list pickCards { "<check id>|<type>": { A: [patterns], B: [patterns] } } over "text → answer": the cards a review names
    const named = (plan, form, pool) => { const p = (baseRules.pickCards || {})[u.id + '|' + plan.type]; if (!p) return null; const no = [], got = matching(pool, p[form], no); if (!got.length) throw new Error(u.id + ' ' + plan.type + ' ' + form + ': ' + no.join('; ') + ' · there are: ' + pool.map((x) => textOf(x) + ' → ' + x.ans).join(' | ').slice(0, 3000)); return got; };
    // (nl-units-world-2, 2026-12-23) the listing of the printed check (dump.json of its paper): the box of a part, or nothing where it is not on this disk
    let printed_ = null; if (PUB) { try { printed_ = JSON.parse(fs.readFileSync(path.join(REPO, 'out', 'assessments', loc, PLACEMENT ? 'placement' : YEAR ? 'year' : '', u.id, 'dump.json'), 'utf8')); } catch (e) { printed_ = null; } }
    const paperBox = (form, k, type, j) => { const p = printed_ && (printed_.parts || [])[k]; return (p && p.type === type && (p['form' + form] || [])[j]) || null; };
    const forced = (plan, form, i, pool) => {
      if (!PUB) return null;
      // (a unit check) the committed part of the same lesson: a lesson that builds no part today must not shift the rest
      const k = pubIndex(PUB, plan.lesson, plan.type, i);
      const want = k >= 0 ? (PUB.forms[form].cards || [])[k] : null; if (!want) return null;
      const sigOfC = (c) => crypto.createHash('sha1').update(c.key.startsWith('n:') ? c.key : plan.type + '|' + c.key).digest('hex').slice(0, 16);
      // a card not cut today is taken from the cut cache, where the printed form's own cut still lies (screen-recover-index.js)
      // (nl-units-world-2, 2026-12-23) two cards may share a fingerprint: the numbers alone (14 − 8 and 8 + 6; double 4 and halve 8; 15 + ? = 19 and
      // ? + 15 = 19) or the picture alone (two bats, seven bats to count). The one of the printed task is taken — its task key where the published
      // form keeps one (more, tk:), its kind and place, for a part picked by patterns one the patterns name, looked for in the whole pool —
      // so that the screen shows the task of the paper; a kept card of another task is no card of it
      const P = PUB.forms[form], kinds = (P.kinds || [])[k] || [], poss = (P.pos || [])[k] || [], whole = ((form === 'A' ? plan.a : plan.b).whole || []).filter((c) => !pool.includes(c)), pats = plan.picks ? plan.picks[form] : null;
      const twin = (w, j) => {
        const tk = ((((P.more || [])[k] || [])[j]) || []).find((x) => x.startsWith('tk:')), none = (x) => (x == null ? null : x);
        const task = (c) => !tk || moreOf(c, plan.type).includes(tk), named = (c) => !pats || pats.some((re) => new RegExp(re).test(textOf(c) + ' → ' + c.ans));
        const kind = (c) => (pats ? LEVEL.levelOf(textOf(c), c.ans) : c.kind) === kinds[j], place = (c) => none(c.pos) === none(poss[j]);
        const l = pool.concat(whole).filter((c) => sigOfC(c) === w && (c.printed || (task(c) && named(c))));
        const kept = l.length ? null : recovered(w, plan, form);
        // … and where the listing of the printed check is on this disk, the card that prints its words, its answer and its pictures
        const told = paperBox(form, k, plan.type, j), says = (c) => told && String(c.ans) === String(told.answer) && (textOf(c) || boxText(c.html).replace(/^\d+\s*/, '')).replace(/\s/g, '') === String(told.text).replace(/\s/g, '');
        const same = told ? l.filter(says) : [], drawn = same.find((c) => c.printed && boxPics(c.html).join() === (told.pictures || []).join()) || same.find((c) => boxPics(c.html).join() === (told.pictures || []).join());
        // (--reprint) the fingerprint of a type may be counted otherwise since: the card with the words, the answer and the pictures of the print is the printed one
        if (REPRINT && !l.length && told) { const c = pool.concat(whole, plan.a.cards, plan.b.cards).find((c) => says(c) && boxPics(c.html).join() === (told.pictures || []).join()); if (c) return Object.assign({}, c); if (process.env.SCREEN_DEBUG) console.log('      [told] ' + JSON.stringify(told).slice(0, 200) + ' | ' + pool.concat(whole).slice(0, 6).map((c) => JSON.stringify([textOf(c) || boxText(c.html), c.ans, boxPics(c.html)]).slice(0, 160)).join(' | ')); }
        const own = drawn ? null : PAPER_CUT[[loc, u.id, form, k + 1, j + 1].join('|')], cut = own ? recovered(w, plan, form, own) : null;
        return drawn || cut || l.find((c) => c.printed) || same.find((c) => kind(c) && place(c)) || same[0] || l.find((c) => kind(c) && place(c)) || l.find(kind) || l[0] || (kept && task(kept) && named(kept) ? kept : null);
      };
      const got = want.map(twin);
      if (REPRINT) got.forEach((c, j) => { if (c) c.printedAs = want[j]; });   // (a type may count its fingerprints otherwise since)
      if (!got.every(Boolean) && process.env.SCREEN_DEBUG) console.log('      [screen] ' + form + ' part ' + (i + 1) + ' ' + plan.type + ': not found: ' + want.filter((w, j) => !got[j]).join(', '));
      return got.every(Boolean) ? got : null;
    };
    fs.rmSync(dir, { recursive: true, force: true });
    fs.mkdirSync(dir, { recursive: true });
    // ---- the blueprint: one section per lesson that has a type of answer-carrying cards ----
    let sections, left, plans, usedA, usedB, soloA, soloB;
    // (Stage C-2) a check of the year whose lesson gives no form B once every task of form A is known is chosen again from
    // the start, that lesson skipped: its place takes its next alternate. A unit check is chosen once, as before.
    const skip = new Set();
    for (let attempt = 0; ; attempt++) {
    sections = { A: [], B: [] }; left = []; plans = [];
    usedA = new Set(); usedB = new Set();                // the facts a form has asked (a fact stands once in a form, and in one form only)
    PICS_A = new Set(); PICS_B = new Set(); WORDS_A = new Set(); WORDS_B = new Set(); TEXTS_A = new Set(); TEXTS_B = new Set();
    ITEMS_A = new Set(); ITEMS_B = new Set();          // (second fix round) the items each form asks
    // (Swedish NO and SO, 2026-12-22) the check at the start of åk 2 asks åk 1 lessons, whose parts the teacher reads aloud
    const heard = YEAR && ui['pageInstructionReaders_' + u.subject] && u.lessons.every((l) => /^[K1]$/.test(String(l.unitGrade)));
    CHECK_K = !PLACEMENT && String(u.grade) === 'K';   // (2026-12-23) first of all: for grades 2 and 3 the line below never reached it, and a check printed after one of the kindergarten kept its title
    CHECK_SUBJ = u.subject; PAGE_INSTR = (!heard && /^[23]$/.test(String(u.grade)) && (ui['pageInstructionReaders_' + u.subject] || ui.pageInstructionReaders)) || (CHECK_K && (ui['pageInstruction_K_' + u.subject] || ui.pageInstruction_K)) || ui.pageInstruction;
    soloA = new Set(); soloB = new Set();                // the single numbers a form has asked (9 pictures: once in a form)
    const took = new Set();                              // (a check of the year: the lessons its parts are cut from)
    for (const l0 of u.lessons) {
      // (--screen, a unit check) only the lessons the printed form has a part for: a lesson that gained a worksheet
      // since then would add a part the paper form does not have
      if (PIN && !YEAR && PUB && Array.isArray(PUB.parts) && !PUB.parts.some((p) => p.lesson === l0.n)) continue;
      // (--screen, a check of the year) only the types the printed form has a part of (its blueprint may have grown since)
      // (2026-12-16) the printed part may be an ALTERNATE of this place (the print build took it when the first choice gave
      // no part): keep the place when the printed form has a part of its own type or of one of its alternates' types
      if (PIN && YEAR && PUB && Array.isArray(PUB.parts) && l0.onlyType && ![l0].concat(l0.alts || []).some((x) => x.onlyType && PUB.parts.some((p) => p.type === x.onlyType))) continue;
      let found = null, dropped = false;
      const why = [];
      // (Stage C-2) a part of a check of the year may name ALTERNATES: the other parts of its unit's check, best first. When
      // its lesson cannot give a part (a worksheet of few tasks whose every box the unit check already prints), the first
      // alternate that can stands in its place. A lesson of a unit check has none: one pass, as before.
      for (const l of [l0].concat(l0.alts || [])) {
      if (found) break;
      if (l !== l0 && took.has(l.unitId + '|' + (l.id || l.point))) continue;
      // (2026-12-16, --screen, a check of the year) only the lesson whose type the printed form has a part of
      if (PIN && YEAR && PUB && Array.isArray(PUB.parts) && l.onlyType && !PUB.parts.some((p) => p.type === l.onlyType)) continue;
      if (YEAR && skip.has(l.unitId + '|' + (l.id || l.point))) continue;
      // (Stage C-2) every ruling of a lesson is its SOURCE unit's (a lesson of a check of the year carries unitId; a lesson
      // of a unit check is its unit's own: the same rules as before)
      rules = rulesFor(l.unitId || u.id);
      // (a check of the year) the rulings for the checks of the year only (lists/<loc>.json → year), laid over the source
      // unit's as a unit's own are laid over the language's: a unit check never reads them
      // (Stage C-3: and for a placement check, the rulings for the placement checks only, lists/<loc>.json → placement)
      // (no-units-1, 2026-12-22: and for ONE check of the year or placement check, lists/<loc>.json → checks: { "<check id>": { … } }: the check of August asks the first sound by ear)
      for (const extra of [YEAR && baseRules.year, PLACEMENT && baseRules.placement, YEAR && (baseRules.checks || {})[u.id]]) if (extra) { const own = rules; rules = { ...own }; for (const [kind, v] of Object.entries(extra)) if (!kind.startsWith('$')) rules[kind] = Array.isArray(v) ? [...(own[kind] || []), ...v] : (v && typeof v === 'object') ? { ...(own[kind] || {}), ...v } : v; }
      // a ruling names a lesson by its key (its id, or its teaching point): the number of a lesson moves when lessons are added
      // (nl, 2026-12-22) a step of a placement check whose cards are written by hand for this very check stands, also where the unit check leaves its lesson out
      const dropWhy = REPRINT ? null : PLACEMENT && AUTHORED && AUTHORED.P[u.id + '|' + l.unitId + '|' + (l.id || l.point)] ? null : (rules.drop[l.unitId || u.id] || {})[l.id || l.point];
      if (dropWhy) { if (l === l0) { dropped = true; if (has('debug')) console.log('      lesson ' + l.n + ' is left out by a ruling: ' + dropWhy); } continue; }
      // (a check of the year: first clear of the boxes of the unit checks and of the earlier checks of the year, then, when that
      // leaves the lesson without a part, clear of the unit checks' boxes only. A unit check: one pass, as before)
      for (const excl of YEAR ? [YEAR_STRICT, YEAR_LOOSE] : [null]) {
      if (found) break;
      YEAR_EXCLUDE = excl;
      for (const p of l.paper || []) {
        if (l.onlyType && p.type !== l.onlyType) continue;   // (a lesson of a check of the year: the type its unit check takes)
        // (nl-math-checks) --screen, a placement check: only a worksheet the printed form has a step of
        if (PIN && PLACEMENT && PUB && Array.isArray(PUB.steps || PUB.parts) && !(PUB.steps || PUB.parts).some((x) => x.type === p.type)) continue;
        const file = typeFiles.get(p.type);
        if (!file || !strings[p.type]) continue;
        // (--reprint, a unit check) only the worksheet the printed part of this lesson is cut from
        if (REPRINT && !YEAR && !PLACEMENT && PUB && Array.isArray(PUB.parts) && !PUB.parts.some((x) => x.lesson === l.n && x.type === p.type)) continue;
        let own = AUTHORED ? AUTHORED.kit.partOf(AUTHORED.P, u.id, l.unitId || u.id, l.id || l.point, p.type) : null;
        if (own === 'skip') continue;
        if (own) rules = Object.assign(Object.fromEntries(Object.entries(rules).map(([k, v]) => [k, Array.isArray(v) ? [] : v && typeof v === 'object' ? {} : v])), { instruction: { [p.type]: own.instr || rules.instruction[p.type] }, instructionLesson: {}, keyNote: rules.keyNote || {}, noCheck: rules.noCheck, drop: rules.drop, avoidPicturesOf: own.A ? {} : rules.avoidPicturesOf || {}, seeds: own.seeds ? { [p.type]: own.seeds } : {}, level: own.level ? { [p.type]: own.level } : {}, theme: rules.theme || {}, take: { [p.type]: (own.A || own.pickA).length } });
        // (--reprint) a part picked by patterns whose printed cards are kept: the kept cards, not the patterns of today
        if (own && !own.A && KEPT && ['A', 'B'].every((f) => KEPT[[loc, u.id, f, p.type].join('|')])) own = null;
        if ((rules.dropType || {})[p.type] && !REPRINT) { why.push(p.type + ': left out by a ruling (' + rules.dropType[p.type].slice(0, 60) + '…)'); continue; }
        // the cards a form may choose from: the worksheet page of a type built with SEEDS seeds of the form
        const poolOf = async (typeId, form) => {
          const file = typeFiles.get(typeId), type = nativePages(require(file)), p = { type: typeId };
          // the level the lesson hands out to everyone (its page for everyone is level 2 unless the lesson names another)
          // (fix round 2026-11-23) a ruling `level` (checks of the year and placement only): the page of another level of the lesson's
          // own worksheet (its hard page, where the end of the year asks more than the lesson's first page)
          const caps = capsFor(u, l.unitId || u.id, typeId);
          const lv = (rules.level || {})[typeId] || ((l.paper || []).find((x) => x.type === typeId) || {}).level || 2;
          let cols = 0; const cards = [], seen = new Set(), styles = [], keyStyles = [];
          // (a ruling `seeds`, for the checks of the year only: a type whose pages hold few different tasks builds more pages to
          // choose from, once the unit check's boxes are taken out)
          for (let k = 1; k <= ((rules.seeds || {})[typeId] || SEEDS); k++) {
            const r = await cached({ file, typeId: type.id + (lv === 2 ? '' : '@' + lv) + (caps ? '@caps' : ''), seed: 'check|' + u.id + '|' + form + (k > 1 ? k : ''), theme: (rules.theme || {})[typeId] || THEMES[form] }, (seed) => cutCards(page, { type, strings: strings[p.type], locale: loc, seed, theme: (rules.theme || {})[typeId] || THEMES[form], outDir: dir, difficulty: lv, ...(caps ? { caps } : {}) }));
            if (r.refused) return r;
            if (cols && r.cols !== cols) return { refused: 'its page changes its columns' };
            cols = r.cols;
            for (const st of r.styles || []) if (!styles.includes(st)) styles.push(st);
            for (const st of r.keyStyles || []) if (!keyStyles.includes(st)) keyStyles.push(st);
            // (list keyAttr) a page of ONE card whose cards all look alike to the cutter (two bags of tiles): the values of an
            // attribute of its markup tell them apart, so the pool holds every seed's card and form B can take another one
            const ka = (rules.keyAttr || {})[typeId];
            for (const c of r.cards) { if (ka) { c.attrVals = [...c.html.matchAll(new RegExp('data-lcs-' + ka + '="([^"]*)"', 'g'))].map((m) => m[1]); c.key = 'a:' + c.attrVals.join('|'); }
              if (seen.has(c.key + '#' + c.kind)) { if (c.printed) { const i = cards.findIndex((y) => y.key === c.key && y.kind === c.kind); if (i >= 0 && !cards[i].printed) cards[i] = c; } continue; } seen.add(c.key + '#' + c.kind); cards.push(c); }
          }
          return { cols, cards, styles, keyStyles, instruction: strings[p.type].instruction, title: strings[p.type].printTitle || strings[p.type].title };
        };
        const pool = !own ? (form) => poolOf(p.type, form) : own.A
          ? async (form) => { const r = await cutCards(page, { type: AUTHORED.kit.pseudoType(own, form, p.type), strings: { instruction: own.instr || 'x', title: String(strings[p.type].title).replace(/\{[A-Za-z_]+\}/g, '') }, locale: loc, seed: 'authored', theme: null, outDir: dir, ...(capsFor(u, l.unitId || u.id, p.type) ? { caps: true } : {}) }); if (!r.refused) r.cards = r.cards.slice(0, own[form].length); if (r.refused || r.cards.length !== own[form].length) throw new Error(u.id + ' ' + p.type + ' ' + form + ': the authored cards were not cut (' + (r.refused || r.cards.length) + ')'); return Object.assign(r, { instruction: strings[p.type].instruction, title: strings[p.type].printTitle || strings[p.type].title }); }
          : (form) => poolOf(p.type, form);
        const a = await pool('A');
        if (a.refused) { why.push(p.type + ': ' + a.refused); continue; }
        const b = await pool('B');
        if (b.refused || b.cols !== a.cols) { why.push(p.type + ': form B ' + (b.refused || 'has other columns')); continue; }
        // a ruling (lists: blend): the lesson hands out several worksheets of one shape (the table of 2, the table of 5),
        // and its part takes its boxes from them in turn
        const more = (rules.blend || {})[p.type] || [];
        // (an authored part carries the name the lesson's own page has on the site, never a title with a {TOKEN}; `sheet` = its own name)
        const titles = [own && own.A ? own.sheet || ((l.paper || []).find((x) => x.type === p.type) || {}).title || a.title : a.title];
        if ((rules.typeTitle || {})[p.type]) titles[0] = rules.typeTitle[p.type];   // (list typeTitle, no 2026-12-22: the name a check gives the worksheet, where the native review wants another word)
        if (more.length) {
          for (const c of a.cards.concat(b.cards)) { c.src = 0; c.kind += ' ·0'; }
          for (const [k, id] of more.entries()) {
            const a2 = await poolOf(id, 'A'), b2 = await poolOf(id, 'B');
            // (the direction lines differ where the worksheets ask other things — 1 more, 10 more: then the list gives the part its own line)
            if (a2.refused || b2.refused || a2.cols !== a.cols || b2.cols !== a.cols || (a2.instruction !== a.instruction && !rules.instruction[p.type])) throw new Error(u.id + ' lesson ' + l.n + ': ' + id + ' cannot be blended into ' + p.type + ' (' + (a2.refused || b2.refused || 'another shape or another direction line') + ')');
            for (const c of a2.cards.concat(b2.cards)) { c.src = k + 1; c.kind += ' ·' + (k + 1); }
            a.cards.push(...a2.cards); b.cards.push(...b2.cards); titles.push(a2.title);
          }
        }
        // rulings on single types (lists): fractions only in lowest terms (2/4 is also 1/2); answers a part must not
        // have (the first mark of a number line); pairs of fractions by what they share (the top number, the bottom
        // number; a pair that shares neither is not taken)
        const listed = (name) => (rules[name] || []).includes(p.type);
        const gcd = (x, y) => (y ? gcd(y, x % y) : x);
        // (--reprint) the printed cards stay in the pool, also where a ruling made after the print would no longer take them
        const printed = REPRINT ? [a, b].map((x) => x.cards.filter((c) => c.printed)) : null;
        for (const pool of [a, b]) {
          // (Stage C-2) a check of the year never prints a box that a unit check or an earlier check of the year prints
          if (YEAR_EXCLUDE && !PIN) { const was0 = pool.cards, n0 = pool.cards.length;   // (--screen: the committed cards are taken by fingerprint, as printed)
           pool.cards = pool.cards.filter((c) => !YEAR_EXCLUDE.has(printOf(c, p.type)) && !YEAR_EXCLUDE.has('ts:' + p.type + '|' + sigOf(c, p.type)) && !moreOf(c, p.type).some((k) => YEAR_EXCLUDE.has(k))); if (has('debug') && pool.cards.length < n0) console.log('      [lesson ' + l.n + ', ' + p.type + '] ' + (n0 - pool.cards.length) + ' of ' + n0 + ' boxes of form ' + (pool === a ? 'A' : 'B') + '\'s pool are boxes of another check' + (own ? ': ' + was0.filter((c) => !pool.cards.includes(c)).map((c) => c.ans).join(' / ') : '')); }
          if (WE && !PIN && (u.subject === 'math' || PLACEMENT)) { const facts = WE.workedOf(l, EXAMPLES[p.type]);
            pool.cards = pool.cards.filter((c) => { const hit = WE.clashOf(facts, boxText(c.html.replace(/<span[^>]*ws-card-badge[^>]*>[^<]*<\/span>/g, ' ')) + ' | ' + c.ans); if (hit && own) throw new Error(u.id + ' lesson ' + l.n + ' ' + p.type + ': an authored box asks the worked example ' + hit.say + ' (' + c.ans + ')'); return !hit; }); }
          if (listed('lowestTerms')) pool.cards = pool.cards.filter((c) => { const f = String(c.ans).split('|').map(Number); return !(f.length === 2 && f.every(Number.isInteger) && gcd(f[0], f[1]) > 1); });
          if ((rules.avoidAns || {})[p.type]) { const re = new RegExp(rules.avoidAns[p.type]); pool.cards = pool.cards.filter((c) => !re.test(String(c.ans))); }
          // (second review 2026-11-15) avoidHtml: a card whose markup matches is not taken (a figure that is its own mirror
          // image, a shape whose answer is the number of its corners); kindOps: a card of several sums in a drawing is a
          // card of that many minus sums (form B has as many), and never one with two sums with a zero
          if ((rules.avoidHtml || {})[p.type]) { const re = new RegExp(rules.avoidHtml[p.type]); pool.cards = pool.cards.filter((c) => !re.test(c.html)); }
          if (listed('kindOps')) { const sums = (c) => [...c.html.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]).filter((x) => /\d\s*[+−-]\s*\d/.test(x));
            pool.cards = pool.cards.filter((c) => sums(c).filter((x) => /(^|\D)0(\D|$)/.test(x)).length <= 1);
            for (const c of pool.cards) if (!c.kinded) { c.kind += ' ·m' + sums(c).filter((x) => /[−-]/.test(x)).length; c.kinded = 1; } }
          // (review en.review-73) pictures no check shows; the pictures or the words a type is held to; a word no card may print;
          // a card whose answer is a number it prints (5 × ? = 25)
          const names = (c) => allPics(c).map((x) => x.split('/')[1]);
          if ((rules.avoidPictures || []).length) pool.cards = pool.cards.filter((c) => !/^[tp]:/.test(c.key) || !names(c).some((n) => rules.avoidPictures.includes(n)));
          if ((rules.onlyPictures || {})[p.type]) pool.cards = pool.cards.filter((c) => names(c).length > 0 && names(c).every((n) => rules.onlyPictures[p.type].includes(n)));
          if ((rules.avoidText || []).length) pool.cards = pool.cards.filter((c) => !/^[tp]:/.test(c.key) || !rules.avoidText.some((w) => textOf(c).toLowerCase().includes(w)));
          if ((rules.onlyText || {})[p.type]) { const re = new RegExp(rules.onlyText[p.type], 'i'); pool.cards = pool.cards.filter((c) => re.test(textOf(c))); }
          // (sv-noso-checks) onlyTextLesson: the cards of ONE lesson where two lessons of a unit hand out the same worksheet type
          { const lt = (rules.onlyTextLesson || {})[p.type + '@' + (l.id || l.point)]; if (lt) { const re = new RegExp(lt, 'i'); pool.cards = pool.cards.filter((c) => re.test(textOf(c))); } }
          // (fr-units-1, 2026-12-22) onlyHtmlLesson: the same, read from the card's markup (data-fl="…" names the lesson of a card); and its
          // direction (instructionLesson, below): one worksheet type serves many lessons of the French CP sounds, each with its own task
          { const lh = (rules.onlyHtmlLesson || {})[p.type + '@' + (l.id || l.point)]; if (lh) { const re = new RegExp(lh); pool.cards = pool.cards.filter((c) => re.test(c.html)); } }
          if (listed('avoidEcho')) pool.cards = pool.cards.filter((c) => !(/^\d+$/.test(String(c.ans)) && (c.given || []).includes(Number(c.ans))));
          // (review de.review-1) words spelled as they sound: one letter per sound, of a given length, without the letters a rule names
          if ((rules.plainChunks || {})[p.type]) { const pc = rules.plainChunks[p.type], not = pc.not ? new RegExp(pc.not, 'i') : null;
            const chunks = (c) => ((/data-lcs-chunks="([^"]*)"/.exec(c.html) || [])[1] || '').split('|').filter(Boolean);
            pool.cards = pool.cards.filter((c) => { const ch = chunks(c); return ch.length >= pc.min && ch.length <= pc.max && ch.every((x) => x.length === 1) && !(not && not.test(ch.join(''))); });
            for (const c of pool.cards) c.chunkCount = chunks(c).length; }
          // (list kindOnly, 2026-11-19) the cutter's kind REPLACED: "*" = every card of the type is one kind of task (G2-372:
          // count the sh in a sentence; the cutter took the word shape of each sentence for its kind, so form B never found
          // a card of form A's kind), or an attribute name whose value is the kind
          if ((rules.kindOnly || {})[p.type]) { const ko = rules.kindOnly[p.type]; for (const c of pool.cards) { if (c.kinded) continue; if (ko === '*') c.kind = 'one'; else { const m = new RegExp('data-lcs-' + ko + '="([^"]*)"').exec(c.html); if (!m) continue; c.kind = '·' + m[1]; } c.kinded = 1; } }
          // a kind of task named by an attribute of the card or by what its picture shows, or by its end mark
          if ((rules.kindAttr || {})[p.type]) for (const c of pool.cards) { const m = new RegExp('data-lcs-' + rules.kindAttr[p.type] + '="([^"]*)"').exec(c.html); if (m && !c.kinded) { c.kind += ' ·' + m[1]; c.kinded = 1; } }
          if (listed('kindFolder')) for (const c of pool.cards) if (!c.kinded) { const folder = (allPics(c)[0] || '').split('/')[0]; c.kind += /^(occupations|hospital|classroom)$/.test(folder) || /girl|boy/.test(allPics(c)[0] || '') ? ' ·person' : ' ·thing'; c.kinded = 1; }
          if (listed('kindRegroup')) for (const c of pool.cards) if (!c.kinded) { c.kind += ' ·r' + regroups(c); c.kinded = 1; }
          // (fix round 2026-11-23) needRegroup: only sums and differences that regroup (the end of Grade 2: within 100 WITH regrouping)
          if (listed('needRegroup')) pool.cards = pool.cards.filter((c) => regroups(c) > 0);
          // (list oneRegroup, no 2026-12-22) … exactly once: one carry or one exchange in each sum, so the two forms are equally hard
          if (listed('oneRegroup')) pool.cards = pool.cards.filter((c) => regroups(c) === 1);
          if (listed('endMark')) for (const c of pool.cards) if (!c.kinded) { c.kind += /\?/.test(textOf(c)) ? ' ·?' : ' ·.'; c.kinded = 1; }
          // (review sv.review-1) further rulings on single types: a picture a type does not show; numbers a type does not
          // print (a number another part of the unit already asks); a kind of task named by what the box prints and
          // answers (a rectangle among squares; a unit fraction); the three numbers on top of a number wall as a fact
          // of the form; a wrong choice that is close to the right one (an area one cannot tell by its size)
          if ((rules.avoidPicturesOf || {})[p.type]) pool.cards = pool.cards.filter((c) => !names(c).some((n) => rules.avoidPicturesOf[p.type].includes(n)));
          if ((rules.avoidNums || {})[p.type]) pool.cards = pool.cards.filter((c) => !(c.nums || []).some((n) => rules.avoidNums[p.type].includes(n)));
          if ((rules.kindText || {})[p.type]) { const re = new RegExp(rules.kindText[p.type], 'i'); for (const c of pool.cards) if (!c.kinded) { c.kind += re.test(textOf(c) + ' → ' + c.ans) ? ' ·1' : ' ·0'; c.kinded = 1; } }
          // (the top fact of a wall is compared with the facts the other parts of ITS form ask. It is not entered among
          // the facts — entered, it took 4 + 6 = 10 away from the part about partners of ten, which then asked 9 + 1 —
          // and it is not compared across the forms: held to that, form B was left with walls of doubles only)
          if (listed('topFact')) for (const c of pool.cards) { const n = [...new Set(String(c.ans).split('|').map(Number))].sort((x, y) => x - y); if (n.length >= 2 && n.every(Number.isInteger)) c.fact2 = 'n:' + n.join(','); }
          if ((rules.nearWrong || {})[p.type]) { const val = (s) => { const m = /(\d+) by (\d+)/.exec(s); return m ? (rules.nearWrong[p.type] === 'area' ? m[1] * m[2] : 2 * (Number(m[1]) + Number(m[2]))) : NaN; };
            pool.cards = pool.cards.filter((c) => { const v = [...c.html.matchAll(/aria-label="([^"]*)"/g)].map((m) => val(m[1])); if (v.length !== 3 || v.some(Number.isNaN)) return false; const wrong = v.slice(1).find((x) => x !== v[0]); return wrong != null && Math.abs(wrong - v[0]) <= Math.max(3, Math.round(v[0] * 0.4)); }); }
          // (review sv.review-2) a choice among strips of several lengths: the right one is never the longest, in either form
          // (a child who takes "the whole is the biggest" is otherwise right without reading the fraction)
          if (listed('notLongest')) pool.cards = pool.cards.filter((c) => { const lens = [...c.html.matchAll(/class="ws-pattern-chip"[^>]*data-lcs-len="(\d+)"/g)].map((m) => Number(m[1])); const den = Number((/data-lcs-den="(\d+)"/.exec(c.html) || [])[1]); return lens.length >= 3 && den < Math.max(...lens); });
          if (listed('pairKind')) { for (const c of pool.cards) { const g = c.given || []; c.pair = g.length === 4 ? (g[0] === g[2] ? 'top' : g[1] === g[3] ? 'bottom' : 'mixed') : 'mixed'; c.kind += ' ·' + c.pair; } pool.cards = pool.cards.filter((c) => c.pair !== 'mixed'); }
        }
        // (an authored part) its cards, in their order; a box another check prints is no card of it, and it says so
        if (own) {
          for (const [form, x] of [['A', a], ['B', b]]) { if (own.A) { if (x.cards.length < own[form].length) why.push(p.type + ' ' + form + ': an authored box stands in another check already'); } else { if (PIN) x.whole = x.cards; x.cards = matching(x.cards, own['pick' + form], why); } }
          if (a.cards.length !== (own.A || own.pickA).length || b.cards.length !== a.cards.length) { console.log('      [authored] ' + u.id + ' lesson ' + l.n + ' ' + p.type + (YEAR_EXCLUDE === YEAR_STRICT ? ' (first pass)' : '') + ': ' + why.slice(-2).join('; ')); continue; }
          // … its kind is its level (authored/level.js: its calculations with their digits and carries, its answers), form B
          // stands in the order that faces each card of form A with one of its level, and a drawing without words is told apart by its lines
          for (const c of a.cards.concat(b.cards)) { c.kind = LEVEL.levelOf(textOf(c), c.ans); c.mag = 0; }
          if (own.A) { const both = new Set(a.cards.map((c) => c.key).filter((k) => b.cards.some((y) => y.key === k))); for (const c of a.cards.concat(b.cards)) if (both.has(c.key)) c.key += '|' + crypto.createHash('sha1').update(c.html.replace(/\s(?:id|style)="[^"]*"|ws-card-badge"[^>]*>\d*/g, '')).digest('hex').slice(0, 10); }   // (the same box in both forms keeps one key and is refused)
          { const turned = LEVEL.inOrder(a.cards, b.cards); if (turned) b.cards = turned; else console.log('      [authored] ' + u.id + ' lesson ' + l.n + ' ' + p.type + ': the cards of form B are not at the level of form A: ' + [a, b].map((x) => x.cards.map((c) => c.kind).join(' ; ')).join(' <> ')); }
        }
        if (printed) [a, b].forEach((x, i) => x.cards.unshift(...printed[i].filter((c) => !x.cards.includes(c))));
        // (Stage C-2) a check of the year whose pool is emptied by the boxes of other checks has no part of this type
        if (YEAR_EXCLUDE && (a.cards.length < 1 || b.cards.length < 1)) { why.push(p.type + ': no box is left once the boxes of the unit checks (and of the earlier checks of the year) and the rulings are taken out'); continue; }
        if (!(printed && printed[0].length && printed[1].length) && (rules.onlyHtmlLesson || {})[p.type + '@' + (l.id || l.point)] && (a.cards.length < 2 || b.cards.length < 2)) { why.push(p.type + ': the rulings leave too few cards'); continue; }
        if (!(printed && printed[0].length && printed[1].length) && (listed('lowestTerms') || (rules.avoidAns || {})[p.type] || (rules.avoidPicturesOf || {})[p.type] || (rules.avoidNums || {})[p.type] || (rules.nearWrong || {})[p.type] || listed('pairKind') || (rules.onlyPictures || {})[p.type] || (rules.onlyText || {})[p.type] || (rules.plainChunks || {})[p.type] || listed('avoidEcho')) && !(own && (own.pickA || []).length === 1) && (a.cards.length < 2 || b.cards.length < 2)) { why.push(p.type + ': the rulings leave too few cards'); continue; }
        // a task of sounds whose answer is a number only the key writes (how many syllables, how many sounds): that
        // number is its size (a part does not ask the same count twice; form B asks about as many)
        { const all = a.cards.concat(b.cards), num = (c) => c.mag === 0 && /^[tp]:/.test(c.key) && /^\d+$/.test(String(c.ans));
          if (all.every(num) && new Set(all.map((c) => c.ans)).size >= 2) for (const c of all) c.mag = Number(c.ans);
          // … and a task of words that prints ONE number to work on (13 = _ + _ + _ left over): that number
          const one = (c) => { const m = textOf(c).match(/\d+/g) || []; return c.mag === 0 && /^[tp]:/.test(c.key) && m.length >= 1 ? Number(m[0]) : 0; };
          if (all.every((c) => one(c) > 0) && new Set(all.map(one)).size >= 2) for (const c of all) c.mag = one(c); }
        { const all = a.cards.concat(b.cards); if (all.every((c) => c.chunkCount) && new Set(all.map((c) => c.chunkCount)).size >= 2) for (const c of all) c.mag = c.chunkCount; }
        { const all = a.cards.concat(b.cards); if (all.every((c) => /^[tp]:/.test(c.key) && c.mag > 0 && c.mag === all[0].mag)) for (const c of all) c.mag = 0; }
        if (own) for (const c of a.cards.concat(b.cards)) c.mag = 0;   // (its level stands in its kind)
        if (listed('parity')) for (const c of a.cards.concat(b.cards)) if (c.mag > 0 && !/ (odd|even)$/.test(c.kind)) c.kind += c.mag % 2 ? ' odd' : ' even';
        // a task of words whose cards carry a count that differs from card to card (the syllables of the word to scoop):
        // the count is the size of the task, so that a part does not ask two words of one syllable and form B asks alike
        { const all = a.cards.concat(b.cards); const cnt = (c) => { const m = /data-lcs-count="(\d+)"/.exec(c.html); return m ? Number(m[1]) : 0; };
          if (all.every((c) => c.mag === 0 && /^[tp]:/.test(c.key)) && new Set(all.map(cnt)).size >= 2 && all.every((c) => cnt(c) > 0)) for (const c of all) c.mag = cnt(c); }
        // what every choice card of the type asks alike is no question (a legend all cards print)
        { const asks = a.cards.concat(b.cards).map((c) => c.ask); if (asks[0] && asks.every((x) => x === asks[0])) for (const c of a.cards.concat(b.cards)) c.ask = null; }
        if (new Set(a.cards.concat(b.cards).map((c) => c.key)).size <= 1) for (const c of a.cards.concat(b.cards)) c.key = 'v:' + c.look + '|' + c.ans;
        // how many cards a section takes: one row of a page of columns; of a one-column page two cards when two fit
        // in SECTION_MAX, else one (a check is two or three pages, not six)
        // (a ruling `takeYear`: fewer cards in the checks of the year and placement, where the unit check used most of a small table)
        const take = (YEAR && (rules.takeYear || {})[p.type]) || (rules.take || {})[p.type] || (a.cols === 1 ? (a.cards[0].h * 2 + 14 <= SECTION_MAX ? 2 : 1) : a.cols);
        // a card that fills most of a worksheet page (a page of two big cards) is not a task of a short check
        if (Math.max(...a.cards.concat(b.cards).map((c) => c.h)) > CARD_MAX) { why.push(p.type + ': its cards are taller than ' + CARD_MAX + ' px'); continue; }
        // numbers every card of the type prints (the labels of a number line) are furniture, not the task's numbers
        const every = a.cards.concat(b.cards);
        const furniture = new Set(every.length >= 4 ? every[0].nums.filter((n) => every.every((c) => c.nums.includes(n))) : []);
        // --dump-pool=<type>[,<type>]: what the two forms may choose from, for whoever writes a ruling (out/assessments/<loc>/_pool-<type>.json)
        if (arg('dump-pool', '').split(',').includes(p.type)) fs.writeFileSync(path.join(outRoot, '_pool-' + p.type + '.json'), JSON.stringify({ A: a.cards, B: b.cards, keyStyles: a.keyStyles, styles: a.styles }, null, 1));
        const plan = { also: (own && own.also) || null /* (nl-math-checks 2026-12-22) an authored part that asks of several lessons names them all: [{ lesson, title }] */, lesson: l.n, lessonTitle: l.title, point: l.point, type: p.type, typeTitle: titles.join(' · '), types: [p.type].concat(more), sources: 1 + more.length, instruction: (rules.instructionLesson || {})[p.type + '@' + (l.id || l.point)] || rules.instruction[p.type] || levelLine(p) || a.instruction, perRow: a.cols === 1 ? 1 : a.cols, cols: a.cols, take, a, b, furniture, distinctAnswers: listed('distinctAnswers'), small: !!((rules.onlyPictures || {})[p.type] || (rules.plainChunks || {})[p.type]), slotWide: (rules.slotWide || {})[p.type] || null, mixKinds: listed('mixKinds'), sameAnswer: listed('sameAnswer'), disjoint: listed('disjointWords'), sameGiven: listed('sameGiven'), sameLook: listed('sameLook'), sameGap: listed('sameGap'), otherRest: listed('otherRest'), otherLead: listed('otherLead'), otherDrawings: listed('otherDrawings'), sameSize: listed('sameSize'), otherFirst: listed('otherFirst'), posA: rules.posA && p.type in rules.posA ? rules.posA[p.type] : null, disjointForm: listed('disjointForm'), otherWords: listed('otherWords'), otherNums: listed('otherNums'), spreadPos: listed('spreadPos'), sameAnswerSet: listed('sameAnswerSet'), turnB: listed('turnB'), turnPos: listed('turnPos'), sharesOk: listed('sharesOk'), shapesOk: listed('shapesOk'), otherTask: listed('otherTask'), askAgain: listed('askAgain'), common: new Set(), avoid: rules.avoid && rules.avoid[p.type] ? rules.avoid[p.type] : [] };
        if (own && own.pickA) plan.picks = { A: own.pickA, B: own.pickB };
        // the words every card of the type prints are no words of a task (list otherWords)
        { const all = a.cards.concat(b.cards); if (all.length) for (const w of new Set(wordsOf(all[0]))) if (all.every((c) => wordsOf(c).includes(w))) plan.common.add(w); }
        // (Stage C-2) a part of a check of the year names its source unit and lesson; its key note is its source unit's
        if (YEAR) Object.assign(plan, { unitId: l.unitId, unitTitle: l.unitTitle, unitSlug: l.unitSlug, srcN: l.srcN, lessonKey: l.id || l.point, startAt: l.startAt || null, keyNote: (rules.keyNoteYear || {})[p.type] || (rules.keyNote || {})[p.type] || null });
        // (nl-math-checks) --screen: a part whose cards are picked by a pattern takes the printed ones too (forced() is null without --screen)
        const forcedA = own ? (own.pickA && forced(plan, 'A', plans.length, plan.a.cards)) || plan.a.cards.slice() : forced(plan, 'A', plans.length, plan.a.cards) || named(plan, 'A', plan.a.cards);
        plan.forcedB = own ? (own.pickA && forced(plan, 'B', plans.length, plan.b.cards)) || plan.b.cards.slice() : forcedA ? forced(plan, 'B', plans.length, plan.b.cards) || named(plan, 'B', plan.b.cards) : null;
        // (--reprint) a part written by hand: its cards are the printed ones when they say what the listing of the print says
        if (REPRINT && own && own.A && PUB) for (const [form, L] of [['A', forcedA], ['B', plan.forcedB]]) { const k = pubIndex(PUB, plan.lesson, plan.type, plans.length), w = k >= 0 ? (PUB.forms[form].cards || [])[k] || [] : [];
          L.forEach((c, j) => { const t = paperBox(form, k, plan.type, j); if (t && w[j] && String(c.ans) === String(t.answer) && (textOf(c) || boxText(c.html).replace(/^\d+\s*/, '')).replace(/\s/g, '') === String(t.text).replace(/\s/g, '') && boxPics(c.html).join() === (t.pictures || []).join()) c.printedAs = w[j]; }); }
        const cardsA = forcedA || chooseA(plan, usedA, soloA);
        if (!plan.forcedB && (!cardsA.length || chooseB(plan, cardsA, new Set([...usedA, ...cardsA.flatMap(facts)]), usedB, soloB).length < cardsA.length)) { why.push(p.type + ': the two forms cannot both be filled (the same kind and size, no task twice)'); continue; }
        for (const c of cardsA) { for (const k of itemKeys(c, p.type)) ITEMS_A.add(k); for (const k of facts(c)) usedA.add(k); if (solo(c)) soloA.add(solo(c)); for (const p of picsOf(c)) PICS_A.add(p); if (textId(c)) TEXTS_A.add(textId(c)); if (plan.disjointForm) for (const w of wordsOf(c)) WORDS_A.add(w); }
        plan.cardsA = cardsA;
        found = plan;
        plans.push(plan);
        break;
      }
      }
      if (found) took.add(l.unitId + '|' + (l.id || l.point));
      else if (l !== l0 && has('debug')) console.log('      (lesson ' + l0.n + ': the alternate ' + l.unitId + ' lesson ' + l.srcN + ' gives no part either)');
      }
      if (dropped && !found) { left.push(l0.n); continue; }
      if (!found) { left.push(l0.n); if (has('debug')) console.log('      lesson ' + l0.n + ' „' + l0.title + '“ has no section: ' + (why.join('; ') || 'no worksheet type')); }
    }
    // FORM B is chosen when every task of form A is known: no fact of A, of whatever part, is a task of B
    const failedB = [];
    for (const plan of plans) {
      const forcedB = plan.forcedB || forced(plan, 'B', plans.indexOf(plan), plan.b.cards);
      let cardsB = forcedB || chooseB(plan, plan.cardsA, usedA, usedB, soloB);
      // a part of words or sounds: form B stands in another order than form A (2, 3, 1 syllables in both forms is a pattern),
      // when every box still faces a box of its kind and size
      // (list turnB) … also a part whose two forms answered in one order (even, odd in both), whatever its kinds
      // (turned only when the two forms would answer alike: a blind turn put "an, a" back into form A's "a, an")
      if (forcedB) { /* the committed order */ }
      // (list turnPos, no 2026-12-22) … also a part whose right answers stood in the same places in both forms (left, right; left, right)
      else if (plan.turnPos && cardsB.length === plan.cardsA.length && cardsB.length >= 2 && cardsB.every((c, i) => c.pos === plan.cardsA[i].pos)) cardsB = cardsB.slice(1).concat(cardsB[0]);
      else if (plan.turnB && cardsB.length === plan.cardsA.length && cardsB.length >= 2) { const seq = (cs) => cs.map((c) => String(c.ans)).join('¦'); if (seq(cardsB) === seq(plan.cardsA)) cardsB = cardsB.slice(1).concat(cardsB[0]); }
      else if (cardsB.length === plan.cardsA.length && cardsB.length >= 2 && /^[tp]:/.test(cardsB[0].key)) { const turned = cardsB.slice(1).concat(cardsB[0]); if (turned.every((c, i) => c.kind === plan.cardsA[i].kind && near(c, plan.cardsA[i])) && !(plan.turnPos && turned.every((c, i) => c.pos === plan.cardsA[i].pos))) cardsB = turned; }
      // (no-units-1, 2026-12-22) list otherKinds (a pattern of check ids): form B asks the KINDS of tasks of a part in another order than
      // form A too (the sound s, then l; one thing, then several), with other answers one after the other and the right option in other
      // places where that can be had; list kindOrder { "<check id>|<type>": { A: [kinds], B: [kinds] } }: an order laid down by hand (two
      // checks of one year must not both clap 2, 3, 1). A part with several kinds that cannot be turned stops the build.
      if (!forcedB && cardsB.length === plan.cardsA.length && cardsB.length >= 2 && baseRules.otherKinds && new RegExp(baseRules.otherKinds).test(u.id)) {
        const kindOf = (c) => String(c.kind).replace(/^·/, '').replace(/ \d$/, ''), kinds = (cs) => cs.map(kindOf).join('¦'), answers = (cs) => cs.map((c) => String(c.ans)).join('¦');
        const laid = (cs, order) => { const rest = cs.slice(), out = order.map((k) => { const i = rest.findIndex((c) => kindOf(c) === k); if (i < 0) throw new Error(u.id + ' ' + plan.type + ': kindOrder asks for a card of kind ' + k + '; the form has ' + kinds(cs)); return rest.splice(i, 1)[0]; }); return out.concat(rest); };
        const by = (baseRules.kindOrder || {})[u.id + '|' + plan.type] || {};
        if (by.A) plan.cardsA = laid(plan.cardsA, by.A);
        if (by.B) cardsB = laid(cardsB, by.B);
        else {
          const orders = (l) => (l.length < 2 ? [l] : l.flatMap((x, i) => orders(l.filter((_, j) => j !== i)).map((r) => [x].concat(r))));
          const first = (cs) => String(cs[0].ans);
          const cost = (cs) => (kinds(cs) === kinds(plan.cardsA) && new Set(cs.map(kindOf)).size > 1 ? 100 : 0) + (answers(cs) === answers(plan.cardsA) ? 50 : 0) + (first(cs) === first(plan.cardsA) ? 40 : 0) /* a child who does B after A has the first answer for nothing */ + (cs.every((c, i) => c.pos != null && c.pos === plan.cardsA[i].pos) ? 5 : 0);
          cardsB = orders(cardsB).reduce((best, cs) => (cost(cs) < cost(best) ? cs : best));
        }
        if (new Set(cardsB.map(kindOf)).size > 1 && kinds(cardsB) === kinds(plan.cardsA)) throw new Error(u.id + ' ' + plan.type + ': form B asks the kinds in the order of form A: ' + kinds(cardsB));
      }
      if (cardsB.length < plan.cardsA.length) { left.push(plan.lesson); left.sort((x, y) => x - y); failedB.push(plan); if (has('debug')) console.log('      lesson ' + plan.lesson + ' has no section: form B cannot be filled once every task of form A is known'); continue; }
      for (const c of cardsB) { for (const k of itemKeys(c, plan.type)) ITEMS_B.add(k); for (const k of facts(c)) usedB.add(k); if (solo(c)) soloB.add(solo(c)); for (const p of picsOf(c)) PICS_B.add(p); if (textId(c)) TEXTS_B.add(textId(c)); if (plan.disjointForm) for (const w of wordsOf(c)) WORDS_B.add(w); }
      const meta = { styles: [...new Set(plan.a.styles.concat(plan.b.styles))], keyStyles: [...new Set(plan.a.keyStyles.concat(plan.b.keyStyles))], lesson: plan.lesson, lessonTitle: plan.lessonTitle, point: plan.point, type: plan.type, types: plan.types, typeTitle: plan.typeTitle, instruction: plan.instruction, perRow: plan.perRow, cols: plan.cols };
      if (plan.also) meta.also = plan.also;
      if (YEAR) Object.assign(meta, { unitId: plan.unitId, unitTitle: plan.unitTitle, unitSlug: plan.unitSlug, srcN: plan.srcN, lessonKey: plan.lessonKey, startAt: plan.startAt, keyNote: plan.keyNote });
      sections.A.push(Object.assign({}, meta, { cards: plan.cardsA, w: plan.cardsA[0].w, h: Math.max(...plan.cardsA.map(tall)) }));
      sections.B.push(Object.assign({}, meta, { cards: cardsB, w: cardsB[0].w, h: Math.max(...cardsB.map(tall)) }));
    }
    // (Stage C-2) a check of the year: a lesson that gave no form B is skipped and the check chosen again, while its place
    // still has an alternate to try
    if (!YEAR || !failedB.length || attempt >= 12) break;
    let more = false;
    for (const plan of failedB) {
      skip.add(plan.unitId + '|' + plan.lessonKey);
      const l0 = u.lessons.find((x) => x.n === plan.lesson);
      if ([l0].concat(l0.alts || []).some((x) => !skip.has(x.unitId + '|' + (x.id || x.point)))) more = true;
    }
    if (!more) break;
    if (has('debug')) console.log('      (chosen again: ' + failedB.map((x) => 'lesson ' + x.lesson + ' takes its next alternate').join(', ') + ')');
    }
    // (Wave 4) a writing unit's check has ONE writing part after its cut parts (rubrics/<loc>.json); it counts as a part, so
    // such a unit needs one cut part less (two cut parts and the writing part are three parts)
    const RW = RUBRICS[u.id] || null, writing = RW ? writingOf(u, RW) : null, minCut = MIN_SECTIONS - (writing ? 1 : 0);
    if (sections.A.length < minCut) { console.log('--    ' + u.id + ': ' + sections.A.length + ' lesson(s) with cards; no check'); fs.rmSync(dir, { recursive: true, force: true }); continue; }

    // ---- the pages: ONE packing for both forms (a part has the same number and the same page in A and in B) ----
    // how much a page holds (with the longer of the two titles) and how tall each section is in either form
    const measure = async (form) => {
      const title = tie(formTitleOf(u.title, form));
      await load(path.join(dir, '_probe.html'), pageHtml(title, [], 1));
      const cap = await page.evaluate(() => document.querySelector('[data-lcs-body]').clientHeight);
      // 2026-11-15: a part's slots are as wide as its WIDEST card (cards cut from two pages of a type can differ by a few
      // px: K-014 with nine pictures needed 334 where its first card had 327); when that many no longer stand side by
      // side on the page's row (gap 14), one fewer stands a row
      const rowW = await page.evaluate(() => document.querySelector('.tc-wrap').clientWidth);
      const fitRow = (s) => { while (s.perRow > 1 && s.perRow * s.w + (s.perRow - 1) * 14 > rowW) s.perRow--; };
      for (const s of sections[form]) {
        s.w = Math.max(...s.cards.map((c) => c.w));
        // a few px over the row is the difference between two pages' columns (331 + 14 + 331 on a 675 px row), not a
        // wider card: the slot is narrowed to what the row allows (the key below still widens it if a card needs more)
        const over = s.perRow * s.w + (s.perRow - 1) * 14 - rowW;
        if (s.perRow > 1 && over > 0 && over <= 4 * s.perRow) s.w = Math.floor((rowW - (s.perRow - 1) * 14) / s.perRow);
        fitRow(s);
      }
      // the key writes its answers into the boxes, and a box may grow with them (nine tally marks made a K-014 card 7 px
      // wider than on the form): the slot takes the width the key needs
      // (a flexible box grows with its slot, so the slot is widened by what still sticks out until nothing does)
      for (let round = 0; round < 6; round++) {
        await load(path.join(dir, '_probe.html'), pageHtml(title, sections[form], 1, { pageHeight: 9000, keyLabel: ui.keyLabel }));
        await page.evaluate(showAnswers);
        const outW = await page.evaluate(() => [...document.querySelectorAll('.tc-section')].map((sec) => Math.max(0, ...[...sec.querySelectorAll('[data-tc-unit]')].map((c) => c.scrollWidth - c.clientWidth))));
        if (!outW.some((x) => x > 2)) break;
        sections[form].forEach((s, i) => { if (outW[i] > 2) { s.w = Math.min(rowW, s.w + outW[i] + 1); fitRow(s); } });
      }
      const tallOf = () => page.evaluate(() => [...document.querySelectorAll('.tc-section')].map((s) => Math.ceil(s.getBoundingClientRect().height)));
      await load(path.join(dir, '_probe.html'), pageHtml(title, sections[form], 1, { pageHeight: 9000 }));
      // a box that does not fit the height it was measured at without its page (a line of choices that wraps) gets the
      // height it has on its worksheet; the part is then set again
      const cut = await page.evaluate(() => [...document.querySelectorAll('.tc-section')].map((sec) => [...sec.querySelectorAll('[data-tc-unit]')].some((c) => c.scrollHeight > c.clientHeight + 2 || c.scrollWidth > c.clientWidth + 2)));
      if (cut.some(Boolean)) {
        cut.forEach((is, i) => { if (is) for (const k of ['A', 'B']) sections[k][i].h = Math.max(...sections[k][i].cards.map((c) => c.h)); });
        await load(path.join(dir, '_probe.html'), pageHtml(title, sections[form], 1, { pageHeight: 9000 }));
        const still = await page.evaluate(() => [...document.querySelectorAll('.tc-section')].map((sec) => [...sec.querySelectorAll('[data-tc-unit]')].some((c) => c.scrollHeight > c.clientHeight + 2 || c.scrollWidth > c.clientWidth + 2)));
        if (still.some(Boolean)) return { cutOff: still.map((is, i) => (is ? i : -1)).filter((i) => i >= 0) };
      }
      const child = await tallOf();
      // the key of a part can be taller than the child's page (a note for the teacher under the direction): one packing serves both
      await load(path.join(dir, '_probe.html'), pageHtml(title, sections[form], 1, { pageHeight: 9000, keyLabel: ui.keyLabel }));
      let key = await tallOf();
      // … and the key card of a box can be TALLER than the box of the child (the key prints every other right answer under
      // the task, 2026-11-19: G3-501's "Also right" lines): the row of that part grows by what the key needs, on the child's
      // page too (one packing serves both), up to KEY_GROW px; then the key is measured again
      const keyOver = () => page.evaluate(() => [...document.querySelectorAll('.tc-section')].map((sec) => Math.max(0, ...[...sec.querySelectorAll('[data-tc-unit]')].map((c) => (c.scrollWidth > c.clientWidth + 2 ? -1 : c.scrollHeight - c.clientHeight)))));
      const over0 = await keyOver();
      if (over0.some((x) => x > 2) && !over0.some((x) => x < 0)) {
        let grew = false;
        over0.forEach((x, i) => { if (x > 2 && x <= KEY_GROW) { sections[form][i].h += x + 2; grew = true; } });
        if (grew) {
          await load(path.join(dir, '_probe.html'), pageHtml(title, sections[form], 1, { pageHeight: 9000 }));
          child.splice(0, child.length, ...(await tallOf()));
          await load(path.join(dir, '_probe.html'), pageHtml(title, sections[form], 1, { pageHeight: 9000, keyLabel: ui.keyLabel }));
          key = await tallOf();
        }
      }
      // … and the key card of a box can be wider than the box of the child (a written-in answer): a part cut off there is left out too
      const keyCut = await page.evaluate(() => [...document.querySelectorAll('.tc-section')].map((sec) => [...sec.querySelectorAll('[data-tc-unit]')].some((c) => c.scrollHeight > c.clientHeight + 2 || c.scrollWidth > c.clientWidth + 2)));
      if (keyCut.some(Boolean)) return { cutOff: keyCut.map((is, i) => (is ? i : -1)).filter((i) => i >= 0) };
      return { cap, heights: child.map((h, i) => Math.max(h, key[i])) };
    };
    let mA, mB;
    for (;;) {
      mA = await measure('A'); const hBefore = JSON.stringify(sections.A.map((x) => x.h)); mB = mA.cutOff ? mA : await measure('B');
      const off = mA.cutOff || mB.cutOff;
      if (off) {
        // (the part goes; its lesson joins the lessons that are not in the check)
        if (has('debug')) console.log('      cut off: ' + JSON.stringify(await page.evaluate(() => [...document.querySelectorAll('[data-tc-unit]')].filter((c) => c.scrollHeight > c.clientHeight + 2 || c.scrollWidth > c.clientWidth + 2).map((c) => [c.textContent.slice(0, 90), c.scrollHeight, c.clientHeight, c.scrollWidth, c.clientWidth]))));
        for (const i of off.slice().sort((x, y) => y - x)) { const gone = sections.A[i]; if (has('debug')) console.log('      lesson ' + gone.lesson + ' has no section: a box of ' + gone.type + ' is cut off inside its card even at the size it has on its worksheet'); left.push(gone.lesson); sections.A.splice(i, 1); sections.B.splice(i, 1); }
        left.sort((x, y) => x - y);
        if (sections.A.length < minCut) break;
        continue;
      }
      if (JSON.stringify(sections.A.map((x) => x.h)) !== hBefore) mA = await measure('A');
      break;
    }
    if (sections.A.length < minCut) { console.log('--    ' + u.id + ': ' + sections.A.length + ' lesson(s) with cards after a part was left out; no check'); fs.rmSync(dir, { recursive: true, force: true }); continue; }
    const cap = Math.min(mA.cap, mB.cap);
    if (baseRules.listenMark && new RegExp(baseRules.listenMark).test(u.id)) for (const k of ['A', 'B']) MARKS.assign(sections[k], readsOf);
    const heights = mA.heights.map((h, i) => Math.max(h, mB.heights[i]));
    if (has('debug')) console.log('      a page holds ' + cap + ' px; sections ' + heights.join(', ') + '\n      (' + sections.A.map((s, i) => s.type + ' ' + s.cards.length + '/' + sections.B[i].cards.length + ' cards, ' + s.perRow + '/' + sections.B[i].perRow + ' a row, ' + s.w + '/' + sections.B[i].w + ' px wide, ' + s.h + ' high').join(' · ') + ')');
    if (heights.some((x) => x > cap)) throw new Error(u.id + ': a section is taller than a page');
    // (Wave 4) the writing part: measured alone, in both forms and both keys; it stands after the cut parts on the page
    // where it fits (often a page of its own). It may not be taller than a page.
    if (writing) {
      let wh = 0;
      for (const form of ['A', 'B']) for (const asKey of [false, true]) {
        await load(path.join(dir, '_probe.html'), pageHtml(tie(formTitleOf(u.title, form)), [writing[form]], sections.A.length + 1, asKey ? { pageHeight: 9000, keyLabel: ui.keyLabel } : { pageHeight: 9000 }));
        wh = Math.max(wh, ...(await page.evaluate(() => [...document.querySelectorAll('.tc-section')].map((sec) => Math.ceil(sec.getBoundingClientRect().height)))));
      }
      if (wh > cap) throw new Error(u.id + ': the writing part (' + wh + ' px) is taller than a page (' + cap + ' px)');
      heights.push(wh);
    }
    // the parts stand in the order of the lessons; a page takes sections until the next one no longer fits
    const pages = []; { let cur = [], h = -GAP; heights.forEach((x, i) => { if (cur.length && h + GAP + x > cap) { pages.push(cur); cur = []; h = -GAP; } cur.push(i); h += GAP + x; }); if (cur.length) pages.push(cur); }
    // (fr-units-1, 2026-12-22) list balancePages (a pattern of check ids): the same number of pages, filled as evenly as the order of
    // the parts allows, so that the last page is not one small part on an empty sheet
    if (baseRules.balancePages && pages.length > 1 && new RegExp(baseRules.balancePages).test(u.id)) {
      const n = heights.length, sum = (i, j) => heights.slice(i, j).reduce((a, x) => a + x, 0) + GAP * (j - i - 1);
      const cut = (i, k) => { if (k === 1) return sum(i, n) <= cap ? { max: sum(i, n), sq: sum(i, n) ** 2, at: [] } : null; let best = null; for (let j = i + 1; j <= n - k + 1; j++) { if (sum(i, j) > cap) break; const r = cut(j, k - 1); if (r) { const m = Math.max(sum(i, j), r.max), sq = sum(i, j) ** 2 + r.sq; /* (fr-units-3) a full writing sheet sets the same max for every cut: then the other sheets decide */ if (!best || m < best.max || (m === best.max && sq < best.sq)) best = { max: m, sq, at: [j].concat(r.at) }; } } return best; };
      const b = cut(0, pages.length); if (b) { const at = [0].concat(b.at, n); pages.splice(0, pages.length, ...at.slice(0, -1).map((x, k) => Array.from({ length: at[k + 1] - x }, (_, m) => x + m))); }
    }

    // (fr-units-3, 2026-12-22) list otherOrder (a pattern of check ids): form B never has the answers of form A in the order of form A
    // (a neighbour with the other form, or a child who takes the check again, would know what comes next)
    if (baseRules.otherOrder && new RegExp(baseRules.otherOrder).test(u.id)) sections.A.forEach((s, i) => { const [x, y] = [s, sections.B[i]].map((z) => z.cards.map((c) => String(c.ans))); if (x.length > 1 && x.join('|') === y.join('|')) throw new Error(u.id + ' part ' + (i + 1) + ' (' + s.type + '): form B has the answers of form A in the same order: ' + x.join(' ; ')); });
    // (2026-11-19) what only the teacher reads never stands on the child's form: a card that carries a text to read aloud
    // and also prints a sentence of it (four words or more) stops the build
    for (const f of ['A', 'B']) for (const s of sections[f]) for (const c of s.cards) {
      const r = readsOf(c); if (!r) continue;
      const shown = ' ' + textOf(c).toLowerCase().replace(/[^\p{L}\p{N}' ]+/gu, ' ').replace(/\s+/g, ' ') + ' ';
      for (const sent of r.split(/(?<=[.!?])\s+/)) { const w = sent.toLowerCase().replace(/[^\p{L}\p{N}' ]+/gu, ' ').replace(/\s+/g, ' ').trim(); if (w.split(' ').length >= 4 && shown.includes(' ' + w + ' ')) throw new Error(u.id + ' form ' + f + ' part of ' + s.type + ': the child’s card prints what the teacher reads ("' + sent + '")'); }
    }
    if (SCREEN) {
      // the cards must be the committed ones, card for card (the same fingerprint as the published forms)
      const pub = published(u.id);
      const sigsOf = (form) => sections[form].map((s) => s.cards.map((c) => crypto.createHash('sha1').update(c.key.startsWith('n:') ? c.key : s.type + '|' + c.key).digest('hex').slice(0, 16)));
      // the same parts, or no screen form at all; a part whose cards are not the committed ones, card for card (its
      // worksheet changed since the paper form was printed and an old card could not be recovered), stays on paper
      // the committed part each built part stands for: a unit check by its lesson (a lesson that builds no part today
      // leaves its committed part on paper), a check of the year part for part
      const mapOf = (k) => sections[k].map((x, i) => pubIndex(pub, x.lesson, x.type, i));
      const pmap = mapOf('A'), nPub = pub.forms.A.cards.length;
      const aligned = JSON.stringify(pmap) === JSON.stringify(mapOf('B')) && pmap.every((x, i) => x >= 0 && (i === 0 || x > pmap[i - 1])) && pub.forms.B.cards.length === nPub;
      if (!aligned) { screenStats.mismatch.push(u.id); console.log('MISMATCH ' + u.id + ': the parts chosen now are not the committed ones; no screen form'); fs.rmSync(dir, { recursive: true, force: true }); continue; }
      const stale = { A: [], B: [] };
      for (const k of ['A', 'B']) sigsOf(k).forEach((x, i) => { if (JSON.stringify(x) !== JSON.stringify(pub.forms[k].cards[pmap[i]])) stale[k].push(i); });
      if (stale.A.length || stale.B.length) { screenStats.stale = (screenStats.stale || 0) + stale.A.length + stale.B.length; console.log('      ' + u.id + ': on paper because a card changed since print: ' + ['A', 'B'].map((k) => k + ' ' + (stale[k].map((i) => i + 1).join(',') || '-')).join(' · ')); }
      const read = {};
      for (const form of ['A', 'B']) {
        const title = tie(formTitleOf(u.title, form));
        await load(path.join(dir, '_screen.html'), pageHtml(title, writing ? sections[form].concat([writing[form]]) : sections[form], 1, { pageHeight: 9000 }));
        await page.addScriptTag({ content: SCREEN_READ });
        read[form] = await page.evaluate((p, k) => window.__scRead(p, k), stale[form], sections[form].map((x) => x.cards.map((c) => c.keyHtml || null)));
        read[form].title = title;
        // a drawing stays on paper; the two factors of an area stand in either order (lib/screen-form.js)
        read[form].sections.forEach((x, i) => { const sc = sections[form][i]; if (!sc) return; x.paper = x.paper || drawnWhy(sc.types || [sc.type], x.cards); if (!x.paper) eitherOrder(sc.type, x.cards); });
      }
      // the letters a write box may need: the language's alphabet, then what the answers of the part use beyond it
      const ALPHA = require('./lib/lang').langOf(loc).alphabet;
      const padOf = (cards) => { const ans = cards.flatMap((c) => c.boxes.filter((b) => b.k === 'w').map((b) => b.a)); if (!ans.length) return null; const all = ans.join('');
        return { digits: /\d/.test(all), lower: /\p{Ll}/u.test(all), upper: /\p{Lu}/u.test(all), letters: /\p{L}/u.test(all) ? ALPHA : '', extra: [...new Set(all.replace(/[\p{L}\d\s]/gu, ''))].join(''), space: /\S\s+\S/.test(ans.join('|')) }; };
      for (const form of ['A', 'B']) {
        const r = read[form], other = read[form === 'A' ? 'B' : 'A'];
        const secs = r.sections.map((x, i) => {
          const s = sections[form][i] || null;                 // (the writing part has no cut section)
          const sec = { part: s ? pmap[i] + 1 : nPub + 1 + (i - sections[form].length), type: s ? s.type : (writing ? writing[form].type : null), instruction: s ? s.instruction : writing[form].instruction, paper: x.paper || null };
          if (x.paper) { if (process.env.SCREEN_DEBUG && x.cards[0]) sec.debug = webUrls(x.cards[0].html).slice(0, 3000); return sec; }
          sec.perRow = s.perRow; sec.w = s.w;
          sec.styles = x.styles.map(webUrls);
          sec.cards = x.cards.map((c) => ({ html: webUrls(c.html), w: c.w, h: c.h }));
          sec.answers = x.cards.map((c) => c.boxes);
          sec.pad = padOf(x.cards);
          // (a placement check) a step of one task: a child who misses it does the matching task of the other form first
          // (the paper rule, ui placeStopOne); that card travels with the step
          const o = other.sections[i];
          if (PLACEMENT && x.cards.length === 1 && o && !o.paper && o.cards.length === 1) sec.alt = { html: webUrls(o.cards[0].html), w: o.cards[0].w, h: o.cards[0].h, answers: o.cards[0].boxes, pad: padOf(o.cards) };
          return sec;
        });
        // a committed part whose lesson builds no part today: on paper, in its place
        for (let k = 0; k < nPub; k++) if (!pmap.includes(k)) secs.push({ part: k + 1, type: (pub.parts && pub.parts[k] && pub.parts[k].type) || null, instruction: '', paper: 'changed since print' });
        secs.sort((x, y) => x.part - y.part);
        const leftFile = JSON.stringify(secs).match(/file:\/\/\/[^"'\s)]{0,80}/);
        if (leftFile) throw new Error(u.id + ' form ' + form + ': a file of the PC is still named in the screen form (' + leftFile[0] + ')');
        for (const x of secs) { screenStats.parts++; if (!x.paper) screenStats.onScreen++; else screenStats.why[x.paper] = (screenStats.why[x.paper] || 0) + 1; }
        const doc = { $comment: 'GENERATED by scripts/assessments/build-checks.js --screen (Stage F, T3). The child is served `sections` without `answers`; the server grades.', id: u.id, locale: loc, form, kind: PLACEMENT ? 'placement' : YEAR ? 'year' : 'unit', title: r.title, css: r.css.map(webUrls), sections: secs, cards: pub.forms[form].cards };
        const to = path.join(REPO, 'out', 'check-screens', loc, u.id);
        fs.mkdirSync(to, { recursive: true });
        fs.writeFileSync(path.join(to, form.toLowerCase() + '.json'), JSON.stringify(doc));
      }
      screenStats.written++;
      console.log('ok    ' + u.id + ': screen forms A, B — on screen ' + read.A.sections.filter((x) => !x.paper).length + ' of ' + read.A.sections.length + ' parts' + (read.A.sections.some((x) => x.paper) ? ' (on paper: ' + read.A.sections.map((x, i) => (x.paper ? (i + 1) + ' ' + x.paper : null)).filter(Boolean).join('; ') + ')' : ''));
      fs.rmSync(dir, { recursive: true, force: true });
      continue;
    }
    if (REPRINT) {
      const sigsNow = (k) => JSON.stringify(sections[k].map((s) => s.cards.map((c) => c.printedAs || crypto.createHash('sha1').update(c.key.startsWith('n:') ? c.key : s.type + '|' + c.key).digest('hex').slice(0, 16)))), pub = published(u.id);
      if (['A', 'B'].some((k) => sigsNow(k) !== JSON.stringify(pub.forms[k].cards))) { screenStats.mismatch.push(u.id); for (const k of ['A', 'B']) pub.forms[k].cards.forEach((w, i) => { const n = (JSON.parse(sigsNow(k)) || [])[i]; if (JSON.stringify(n) !== JSON.stringify(w)) console.log('      [reprint] ' + k + ' part ' + (i + 1) + ' ' + ((pub.parts || pub.steps || [])[i] || {}).type + ': printed ' + w.join(' ') + ', now ' + (n || []).join(' ')); }); console.log('MISMATCH ' + u.id + ': the cards of today are not the committed ones; not printed'); fs.rmSync(dir, { recursive: true, force: true }); continue; }
    }
    const entry = { unit: u.id, slug: u.slug, title: u.title, grade: String(u.grade), subject: u.subject, sections: sections.A.map((s, i) => ({ part: i + 1, lesson: s.lesson, lessonTitle: s.lessonTitle, point: s.point, type: s.type, types: s.types, typeTitle: s.typeTitle, cards: s.cards.length, answersA: s.cards.reduce((k, c) => k + c.answers, 0), answersB: sections.B[i].cards.reduce((k, c) => k + c.answers, 0), ...(s.cards.concat(sections.B[i].cards).some(readsOf) ? { readsA: s.cards.map(readsOf).filter(Boolean), readsB: sections.B[i].cards.map(readsOf).filter(Boolean) } : {}), ...((s.marks || []).some(Boolean) ? { marksA: s.marks, marksB: sections.B[i].marks, saysA: s.cards.map((c) => MARKS.saysOf(c.html, readsOf(c))), saysB: sections.B[i].cards.map((c) => MARKS.saysOf(c.html, readsOf(c))) } : {}), ...(s.also ? { also: s.also } : {}), ...(PLACEMENT && ui.tpPlaceNamesTitle ? fpNames(s, sections.B[i]) : {}) })), notCovered: YEAR ? left : left.filter((n) => !sections.A.some((s) => (s.also || []).some((x) => x.lesson === n))), forms: {} };
    for (const form of ['A', 'B']) {
      const title = tie(formTitleOf(u.title, form));
      for (const kind of ['check', 'key']) {
        const doc = await PDFDocument.create();
        for (let pi = 0; pi < pages.length; pi++) {
          const secs = pages[pi].map((i) => sections[form][i] || writing[form]);
          await load(path.join(dir, '_page.html'), pageHtml(title, secs, pages[pi][0] + 1, kind === 'key' ? { keyLabel: ui.keyLabel } : null));
          if (kind === 'key') { const k = await page.evaluate(showAnswers); if (k.ringAll && has('debug')) console.log('      (key ' + form + ' page ' + (pi + 1) + ': every one of three or more neighbours is marked; right for the digit boxes of a written sum, wrong for options)'); if (k.shown !== k.answers || k.hidden) throw new Error(u.id + ' key ' + form + ' page ' + (pi + 1) + ': ' + k.shown + ' of ' + k.answers + ' answers written, ' + k.hidden + ' not visible'); }
          // T4: nothing leaves its card, no card leaves the page (measured)
          const over = await page.evaluate(() => { const b = document.querySelector('[data-lcs-body]').getBoundingClientRect(); const out = []; document.querySelectorAll('.tc-section').forEach((s) => { const r = s.getBoundingClientRect(); if (r.bottom > b.bottom + 1 || r.right > b.right + 1) out.push('part ' + s.dataset.tcPart + ' leaves the page'); s.querySelectorAll('[data-tc-unit]').forEach((c, i) => { if (c.scrollHeight > c.clientHeight + 2 || c.scrollWidth > c.clientWidth + 2) out.push('part ' + s.dataset.tcPart + ' box ' + (i + 1) + ' is cut off inside its card (needs ' + c.scrollWidth + ' × ' + c.scrollHeight + ' px, has ' + c.clientWidth + ' × ' + c.clientHeight + ')'); }); }); return out; });
          if (over.length) throw new Error(u.id + ' form ' + form + ' page ' + (pi + 1) + ': ' + over.join('; '));
          const pdf = await page.pdf({ printBackground: true, preferCSSPageSize: true });
          const src = await PDFDocument.load(pdf);
          for (const p of await doc.copyPages(src, src.getPageIndices())) doc.addPage(p);
          if (has('png')) await (await page.$('[data-lcs-page]')).screenshot({ path: path.join(dir, kind + '-' + form.toLowerCase() + '-' + (pi + 1) + '.png') });
        }
        const bytes = await doc.save();
        fs.writeFileSync(path.join(dir, kind + '-' + form.toLowerCase() + '.pdf'), bytes);
        // where the site reads them from (uploaded by scripts/units/upload-teacher-files.sh; outside every served folder)
        const tf = REPRINT ? path.join(path.resolve(arg('to')), u.id) : path.join(REPO, 'out', 'teacher-files', loc, 'checks', u.id);
        fs.mkdirSync(tf, { recursive: true });
        fs.writeFileSync(path.join(tf, kind + '-' + form.toLowerCase() + '.pdf'), bytes);
      }
      for (const f of ['_probe.html', '_page.html']) fs.rmSync(path.join(dir, f), { force: true });
      entry.forms[form] = { pages: pages.length, cards: sections[form].reduce((k, s) => k + s.cards.length, 0), sigs: sections[form].map((s) => s.cards.map((c) => crypto.createHash('sha1').update(c.key.startsWith('n:') ? c.key : s.type + '|' + c.key).digest('hex').slice(0, 16))), kinds: sections[form].map((s) => s.cards.map((c) => c.kind)), mags: sections[form].map((s) => s.cards.map((c) => c.mag)), pos: sections[form].map((s) => s.cards.map((c) => c.pos)) };
      // (Stage C-2) the print of every box (lib/task-print.js): no box of a check of the year is a box of another check
      if (YEAR) entry.forms[form].tasks = sections[form].map((s) => s.cards.map((c) => printOf(c, s.type)));
      // (fix round 2026-11-23) … and the stronger fingerprints of the no-repeat rule (moreOf)
      if (YEAR) entry.forms[form].more = sections[form].map((s) => s.cards.map((c) => moreOf(c, s.type)));
    }
    // (Stage C-2) a check of the year: its time, its plan and its page; each part's source unit and lesson; the parts of the
    // blueprint that could not be built, by unit and lesson
    if (YEAR) {
      entry.year = PLACEMENT ? { time: 'placement', path: u.year.path, subject: u.year.subject, grades: u.year.grades, page: u.year.slug } : { time: u.year.time, plan: u.year.plan, page: u.year.slug };
      entry.sections.forEach((x, i) => { const s = sections.A[i]; Object.assign(x, { unit: s.unitId, unitTitle: s.unitTitle, unitSlug: s.unitSlug, unitLesson: s.srcN, lessonKey: s.lessonKey }, s.startAt ? { startAt: s.startAt } : {}); });
      entry.notBuilt = left.map((n) => { const l = u.lessons.find((x) => x.n === n); return { slot: n, unit: l.unitId, lesson: l.srcN, key: l.id || l.point, title: l.title }; });
      yearPrintsBefore.set(u.id, ['A', 'B'].flatMap((k) => entry.forms[k].tasks.flat().concat(typedSigs(entry.sections.map((s) => s.type), entry.forms[k].sigs), entry.forms[k].more.flat(2))));
    }
    // (Wave 4) the writing part in the list: its place, its task in each form, its points (2 each); the totals count them
    if (writing) {
      const R = writing.A.rubric, nPts = R.points.length;
      entry.writing = { part: sections.A.length + 1, type: R.type, level: R.level, taskA: R.taskA, taskB: R.taskB, promptA: writing.A.task.prompt, promptB: writing.B.task.prompt, lines: R.lines, points: R.points.map((p) => ({ id: p.id, name: p.name, kind: p.kind, max: 2, ...(p.label ? { label: p.label } : {}) })), max: 2 * nPts, ...(R.observe ? { observe: true } : {}), ...(R.observe && R.ui ? { ui: R.ui } : {}) };
      entry.total = { A: entry.forms.A.cards + 2 * nPts, B: entry.forms.B.cards + 2 * nPts };
    }
    built.push(entry);
    // what a reader of the check reads first (reviews/): every box as text — its words, its pictures by name, its answer
    {
      const text = (h) => h.replace(/<style[^]*?<\/style>/g, ' ').replace(/<svg[^]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/g, ' ').replace(/\s+/g, ' ').trim();
      const pics = (h) => [...h.matchAll(/src="[^"]*?([^"\/]+)\/([^"\/]+?)(?:@\dx)?\.(?:webp|png|svg)"/g)].map((m) => decodeURIComponent(m[1] + '/' + m[2]));
      const box = (c) => { const t = textOf(c) || text(c.html).replace(/^\d+\s*/, ''), k = c.keyHtml ? text(c.keyHtml).replace(/^\d+\s*/, '') : t; return Object.assign({ text: t, pictures: pics(c.html), answer: String(c.ans) }, k !== t ? { keyText: k } : {}, YEAR ? keyReads(c) : {}); };
      fs.writeFileSync(path.join(dir, 'dump.json'), JSON.stringify({ unit: u.id, title: u.title, grade: String(u.grade), subject: u.subject, notInTheCheck: left.map((n) => (u.lessons.find((l) => l.n === n) || {}).title),
        parts: sections.A.map((s, i) => ({ part: i + 1, lesson: s.lessonTitle, ...(YEAR ? { unit: s.unitTitle, unitId: s.unitId, unitLesson: s.srcN, keyNote: s.keyNote || undefined, readsA: s.cards.map(readsOf).filter(Boolean), readsB: sections.B[i].cards.map(readsOf).filter(Boolean) } : {}), worksheet: s.typeTitle, type: s.type, directionReadAloud: s.instruction, formA: s.cards.map(box), formB: sections.B[i].cards.map(box) })), ...(writing ? { writing: { part: sections.A.length + 1, type: writing.A.type, level: writing.A.rubric.level, directionReadAloud: writing.A.instruction, lines: writing.A.rubric.lines, formA: writing.A.task, formB: writing.B.task, rubric: writing.A.rubric.points } } : {}) }, null, 1) + '\n');
    }
    console.log('ok    ' + u.id + ': ' + entry.sections.length + ' parts of ' + u.lessons.length + ' lessons, ' + entry.forms.A.cards + ' cards, ' + entry.forms.A.pages + ' + ' + entry.forms.B.pages + ' page(s)' + (writing ? ', and a writing part' : '') + (left.length ? '; not in the check: lesson ' + left.join(', ') : ''));
  }
  await browser.close();
  if (SCREEN) {
    console.log(loc + (YEAR ? (PLACEMENT ? ' placement' : ' year') : '') + ': screen forms for ' + screenStats.written + ' check(s) → out/check-screens/' + loc + ' · parts on screen ' + screenStats.onScreen + ' of ' + screenStats.parts + (Object.keys(screenStats.why).length ? ' · on paper: ' + Object.entries(screenStats.why).map(([k, v]) => k + ' ' + v).join(', ') : '') + (screenStats.mismatch.length ? ' · NOT the committed cards (no screen form): ' + screenStats.mismatch.join(', ') : ''));
    process.exit(screenStats.mismatch.length ? 2 : 0);
  }
  if (REPRINT) { for (const b of built) fs.rmSync(path.join(REPO, 'out', 'assessments', '_reprint-tmp', loc, b.unit), { recursive: true, force: true }); console.log(loc + ': ' + built.length + ' check(s) printed again; not printed: ' + (screenStats.mismatch.join(', ') || 'none')); process.exit(screenStats.mismatch.length ? 2 : 0); }
  // a run over some units (a grade, one unit) keeps what earlier runs built for the others; a unit of this run that no
  // longer gets a check is taken out; the list stands in the order of the units file
  const listFile = path.join(outRoot, 'checks.json');
  const ran = new Set(units.map((u) => u.id));
  const kept = fs.existsSync(listFile) ? JSON.parse(fs.readFileSync(listFile, 'utf8')).checks.filter((c) => !ran.has(c.unit)) : [];
  // (a check of the year stands in the order of its blueprint)
  const orderOf = new Map(YEAR ? blueprint.checks.map((c, i) => [c.id, i]) : unitsFile.units.map((u, i) => [u.id, i]));
  const all = (YEAR ? kept.filter((c) => orderOf.has(c.unit)) : kept).concat(built).sort((x, y) => orderOf.get(x.unit) - orderOf.get(y.unit));
  fs.writeFileSync(listFile, JSON.stringify({ locale: loc, checks: all }, null, 1) + '\n');
  console.log(loc + ': ' + built.length + ' check(s) of ' + units.length + ' unit(s) → ' + path.relative(REPO, outRoot));
})().catch((e) => { console.error(String(e && e.stack || e)); process.exit(1); });
