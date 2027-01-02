#!/usr/bin/env node
/**
 * Daily Teaching System: the MEASURED state of every content type the plan (PLAN.md §13 and the per-language Parts)
 * asks for, per language, plus the prepared work that already exists for each language. Written so a new session
 * starts from facts, not from a handoff's prose, and never redoes or skips planned work.
 *
 *   node scripts/daily/status.js            → prints and writes docs/daily-teaching-system/STATUS.md
 *   node scripts/daily/status.js --loc=sv   → prints one language
 *
 * Reads only files in the repository (frontend/content, scripts/readers) and the working folder
 * C:\Users\rkgen\lcs-stage-d (prepared briefs, batches). A language is COMPLETE only when every row is done.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const C = path.join(ROOT, 'frontend', 'content');
const STAGE = 'C:/Users/rkgen/lcs-stage-d';
const ORDER = ['en', 'de', 'sv', 'fr', 'no', 'nl', 'fi', 'da', 'it', 'es', 'pt'];
const NAME = { en: 'English', de: 'German', sv: 'Swedish', fr: 'French', no: 'Norwegian', nl: 'Dutch', fi: 'Finnish', da: 'Danish', it: 'Italian', es: 'Spanish (Mexico)', pt: 'Portuguese (Brazil)' };
const only = (process.argv.find((a) => a.startsWith('--loc=')) || '').slice(6);

const read = (p) => { try { return JSON.parse(fs.readFileSync(p, 'utf8')); } catch { return null; } };
const arr = (j) => (Array.isArray(j) ? j : j && (j.units || j.checks || j.packs || j.pages) || []);
const live = (a) => a.filter((x) => !x.status || x.status === 'live');
const count = (a, k) => a.reduce((m, x) => ((m[x[k] || '?'] = (m[x[k] || '?'] || 0) + 1), m), {});
const fmt = (m) => Object.entries(m).map(([k, v]) => `${k} ${v}`).join(', ') || '0';
const exists = (p) => fs.existsSync(p);

/** would a page of this framework pass the page rule in some grade? (true when it cannot be measured) */
function couldHavePage(loc, o, f) {
  try {
    const A = require(path.join(ROOT, 'scripts', 'curriculum-pages', 'assemble.js'));
    const grades = [...new Set(f.nodes.filter((n) => n.f === o.key && n.grade).map((n) => n.grade))];
    const defs = grades.map((g, i) => ({ id: 'probe-' + i, slug: 'probe-' + i, status: 'pilot', registry: o.reg, framework: o.key, grade: g, subject: o.subject, ...(o.reg === 'fr' ? { partBy: 'domain' } : /^kerndoelen/.test(o.key) ? { partBy: 'label', names: new Proxy({}, { get: () => 'x' }) } : {}), title: 'x', metaTitle: 'x', metaDescription: 'x', gradeLabel: 'x' }));
    const { file } = A.assemble(loc, { defs });
    return file.pages.some((p) => (p.mode === 'parts' ? !A.thinParts(p.partBy, p.counts) : !A.thin(p.counts.taught, p.counts.taught + p.counts.near + p.counts.open)));
  } catch (e) { return true; }
}

function lang(loc) {
  const units = live(arr(read(path.join(C, 'units', `units.${loc}.json`))));
  const subjects = [...new Set(units.map((u) => u.subject))];
  const checks = live(arr(read(path.join(C, 'assessments', `checks.${loc}.json`))));
  const year = live(arr(read(path.join(C, 'assessments', `year.${loc}.json`))));
  const place = live(arr(read(path.join(C, 'assessments', `placement.${loc}.json`))));
  const packs = live(arr(read(path.join(C, 'sub-plans', `packs.${loc}.json`))));
  const cpages = live(arr(read(path.join(C, 'curriculum-pages', `pages.${loc}.json`))));
  const unitIds = new Set(units.map((u) => u.id));
  const checked = new Set(checks.map((c) => c.unit).filter((u) => unitIds.has(u)));
  // a preschool theme unit is measured by its observation checklist, not by a unit check (PLAN.md Stage D-4)
  const owesCheck = units.filter((u) => u.subject !== 'theme');
  const checkedOwed = owesCheck.filter((u) => checked.has(u.id)).length;
  // checklist pages owed: every framework of the language's registries whose subject the live units teach
  const subjOf = (s) => ({ math: ['math'], ela: ['ela', 'literacy'], literacy: ['ela', 'literacy'], sachunterricht: ['science-social', 'science', 'social', 'health'], science: ['science', 'science-social'], social: ['social', 'science-social'], health: ['health'] }[s] || [s]);
  const taught = new Set(subjects.flatMap(subjOf));
  // (2 January 2027) one page may print several documents (one search = one page: the Italian 2012 and 2025 goals of a subject): its definition names them all
  const framesOf = Object.fromEntries(arr(read(path.join(C, 'curriculum-pages', 'defs', loc + '.json'))).map((d) => [d.id, d.frameworks || []]));
  const owed = [];
  const regDir = path.join(C, 'curricula');
  for (const r of fs.existsSync(regDir) ? fs.readdirSync(regDir) : []) {
    if (r !== loc && !r.startsWith(loc + '-')) continue;
    const f = read(path.join(regDir, r, 'framework.json'));
    for (const fw of (f && f.frameworks) || []) if (taught.has(fw.subject)) owed.push({ reg: r, key: fw.key, subject: fw.subject, has: cpages.some((p) => p.framework === fw.key || (framesOf[p.id] || []).includes(fw.key)) });
    // a framework without a live page is owed only when a page of it would pass the page rule (assemble.js thin():
    // 15 taught, or nearly all of a small grade): measured, by assembling each of its grades without writing anything
    for (const o of owed) if (!o.has && o.reg === r) o.owed = couldHavePage(loc, o, f);
  }
  const readersHub = exists(path.join(C, 'readers', `hubs.${loc}.json`));
  // PLAN §13 + §0 rule 9 (operator 2026-12-13): 300 books per language; the count is the language's book list
  let books = 0;
  const bf = path.join(ROOT, 'scripts', 'readers', `books.${loc}.js`);
  if (exists(bf)) { try { const b = require(bf); const a = Array.isArray(b) ? b : (b.BOOKS || b.books || Object.values(b).find(Array.isArray) || []); books = a.length; } catch { books = 0; } }
  // PLAN §0 rule 9b: zero coverage gaps; a frozen coverage-known list is open work (read from COVERAGE.<loc>.md, which
  // scripts/units/coverage.js --loc=<loc> writes; run it first)
  const covMd = path.join(ROOT, 'docs', 'daily-teaching-system', 'units', `COVERAGE.${loc}.md`);
  const covLine = exists(covMd) ? ((/^(\d+) gaps?[^\n]*/m.exec(fs.readFileSync(covMd, 'utf8')) || [])[0] || '') : '';
  const covGaps = covLine ? Number(covLine.split(' ')[0]) : null;
  // the books ONLINE (on the hubs), not the books written (2026-12-21: parts in work made Swedish look finished)
  const hubJson = readersHub ? JSON.parse(fs.readFileSync(path.join(C, 'readers', `hubs.${loc}.json`), 'utf8')) : { sets: [], levels: [] };
  const online = new Set([...hubJson.sets, ...hubJson.levels].flatMap((g) => g.books.map((b) => b.id))).size;
  const scope = exists(path.join(ROOT, 'scripts', 'readers', `scope.${loc}.js`));
  const ui118 = ['units', 'assessments', 'sub-plans', 'curriculum-pages'].filter((d) => exists(path.join(C, d, `ui.${loc}.json`)));
  const prepared = exists(path.join(STAGE, 'stage-f')) ? fs.readdirSync(path.join(STAGE, 'stage-f')).filter((n) => new RegExp(`(^|[-_.])${loc}([-_.]|$)`, 'i').test(n)) : [];
  // (operator 2026-12-14: "English has 158 units and 803 lessons. German has only 77 units and 443 lessons.") breadth
  // against English: every band English teaches (P preschool themes, K, grades 1-3) and, per band, each subject group
  // (math, literacy, the world subjects, thinking, themes) with at least 80 % of English's lessons. coverage.js only
  // measures a language against its own plan; this row measures the plan itself.
  const breadth = (() => {
    if (loc === 'en') return { text: `${units.length} units, ${units.reduce((n, u) => n + (u.lessons || []).length, 0)} lessons (the reference)`, ok: true };
    const en = live(arr(read(path.join(C, 'units', 'units.en.json'))));
    const grp = (s) => (['science', 'social', 'health', 'sachunterricht', 'noso', 'world'].includes(s) ? 'world' : s === 'ela' ? 'literacy' : s);
    const band = (g) => (g === 'P' || g === 'K' ? g : '1-3');
    const tally = (list) => { const t = {}; for (const u of list) { const k = band(String(u.grade)) + ' ' + grp(u.subject); t[k] = (t[k] || 0) + (u.lessons || []).length; } return t; };
    const te = tally(en), tl = tally(units);
    const short = Object.keys(te).filter((k) => (tl[k] || 0) < 0.8 * te[k]).map((k) => `${k} ${tl[k] || 0}/${te[k]}`);
    const nl = units.reduce((n, u) => n + (u.lessons || []).length, 0), ne = en.reduce((n, u) => n + (u.lessons || []).length, 0);
    return { text: `${units.length} of ${en.length} units, ${nl} of ${ne} lessons${short.length ? '; short (lessons, band subject): ' + short.join(', ') : ''}`, ok: !short.length };
  })();
  const rows = [
    ['Units (live, by subject)', fmt(count(units, 'subject')), units.length > 0],
    ['Breadth like English (bands P, K, 1-3; each subject group ≥ 80 % of English\'s lessons)', breadth.text, breadth.ok],
    // (operator 2026-12-14: "each language has the corresponding curriculum exhaustively") every owed framework of the
    // language's registries has units, and every objective of grades P-3 is taught or ruled out with a reason
    // (scripts/daily/curriculum-breadth.js; CURRICULUM-BREADTH.md lists the open lines)
    (() => {
      const cb = require(path.join(ROOT, 'scripts', 'daily', 'curriculum-breadth.js')).measure(loc, live(arr(read(path.join(C, 'units', 'units.en.json')))));
      const owed = cb.fws.filter((f) => f.owed);
      const noUnits = owed.filter((f) => !f.hasUnits).map((f) => f.key);
      const open = owed.reduce((n, f) => n + f.open.length + f.near, 0), all = owed.reduce((n, f) => n + f.n, 0);
      return ['Curriculum lines (every owed framework has units; every objective P-3 taught or ruled out)',
        `${all - open} of ${all} objectives taught or ruled out in ${owed.length} frameworks${noUnits.length ? '; no units: ' + noUnits.join(', ') : ''}`, owed.length > 0 && !noUnits.length && open === 0];
    })(),
    ['Unit checks (live units with a check; preschool themes: observation checklist)', `${checkedOwed} of ${owesCheck.length}`, owesCheck.length > 0 && checkedOwed === owesCheck.length],
    ['Checks of the year', fmt(count(year, 'subject')), year.length > 0],
    ['Placement checks', String(place.length), place.length > 0],
    ['Sub plans (Vertretung etc.)', packs.some((p) => p.subject) ? fmt(count(packs, 'subject')) : 'whole days by grade: ' + fmt(count(packs, 'grade')), packs.length > 0],
    ['Checklist / curriculum pages', `${cpages.length} live; owed by the taught subjects: ${owed.filter((o) => !o.has && o.owed).map((o) => `${o.reg}/${o.key}`).join(', ') || 'none'}${owed.some((o) => !o.has && !o.owed) ? ` (too few taught for a page: ${owed.filter((o) => !o.has && !o.owed).map((o) => `${o.reg}/${o.key}`).join(', ')})` : ''}`, cpages.length > 0 && owed.every((o) => o.has || !o.owed)],
    ['Year coverage (coverage.js: no empty week, every check, every sub day, placement)', covGaps === null ? 'not measured (no COVERAGE.' + loc + '.md)' : covLine, covGaps === 0],
    ['Readers (Part 8): 300 books', `${online} of 300 books online${readersHub ? ', hubs live' : ''}${books > online ? ` (${books} written)` : ''}${!books ? (scope ? ' — reading scope exists (scripts/readers/scope.' + loc + '.js)' : ' — no reading scope yet') : ''}`, readersHub && online >= 300],
    ['11.8 product-page strings (ui files)', ui118.join(', ') || 'none', ui118.length === 4],
  ];
  // the readers stand first (operator 2026-12-21: "sometimes you forget about the readers as if it is not a part of the transformation")
  rows.unshift(rows.splice(rows.findIndex((r) => r[0].startsWith('Readers')), 1)[0]);
  return { loc, rows, prepared, subjects };
}

let next = null; // the first language of the order with an open row: said on the console
const out = ['# Daily Teaching System — measured status per language', '',
  `Generated by \`node scripts/daily/status.js\` on ${new Date().toISOString().slice(0, 10)}. Re-run it at the start of every session;`,
  'trust it over any prose. Then read PLAN.md §0 (one session = one whole language, quality before cost, the per-language recipe) and HANDOFF.md START HERE.',
  'A language is complete only when every row is ✅ (PLAN.md §13 + the per-language Parts),',
  'its science/health/social subject is built, and its DEFECT-QUEUE items are done. Order: ' + ORDER.join(' → ') + '.', ''];
for (const loc of ORDER) {
  if (only && loc !== only) continue;
  const s = lang(loc);
  const openRows = s.rows.filter((r) => !r[2]).map((r) => r[0].split(' (')[0].split(':')[0] + (r[0].startsWith('Readers') ? ' (' + r[1].split(',')[0] + ')' : ''));
  if (openRows.length && !next) next = `${NAME[loc]} is NOT complete. Open: ${openRows.join(' · ')}`;
  out.push(`## ${NAME[loc]} (${loc})`, '', openRows.length ? `**Not complete. Open: ${openRows.join(' · ')}**` : '**Complete.**', '', '| Content type | Measured | |', '|---|---|---|');
  for (const [k, v, ok] of s.rows) out.push(`| ${k} | ${v} | ${ok ? '✅' : '❌'} |`);
  out.push('', `Prepared work in lcs-stage-d/stage-f: ${s.prepared.join(', ') || 'none'}`, '');
}
// ---- Every planning document of the programme (the master plan was written in detail by a Fable model, 2026-11-11).
// READ_WHEN says when a file must be read; a planning file missing from it is flagged so it can never be overlooked.
const READ_WHEN = {
  'docs/daily-teaching-system/PLAN.md': 'ALWAYS §0 (cost discipline + per-language recipe, 2026-12-13) and §13 (what "complete" means); the other sections (Fable, 2026-11-11: §4 architecture, §5 SEO rules, Parts 0-13, §7 tier truth, §8 quality, §11 rulings) only for the part you build, read with offset/limit',
  'docs/daily-teaching-system/LOG.md': 'the progress log (append-only): read ONLY its last entry; append one entry of at most 10 lines per finished step with its measured units',
  'docs/daily-teaching-system/TRAPS.md': 'traps already paid for, by topic (republish chain, deploy, Level Sets, placing lessons, checks, pictures): read the topic of the step you are doing',
  'docs/daily-teaching-system/HANDOFF.md': 'ALWAYS: START HERE (current state and the next items; replaced at every milestone)',
  'docs/daily-teaching-system/HOLIDAY-RUN.md': 'ALWAYS until all of da, it, es, pt are complete: timetable, work packages, ready list and brakes of the holiday run (28 December 2026 on)',
  'docs/daily-teaching-system/STATUS.md': 'ALWAYS: this file (generated)',
  'docs/daily-teaching-system/CURRICULUM-PLAN.md': 'ALWAYS while a language owes curriculum lines (operator 2026-12-14): steps C1-C4 per language (register every framework, triage every objective P-3, build the open lines, place them) and their order',
  'docs/daily-teaching-system/CURRICULUM-BREADTH.md': 'the measure behind the "Curriculum lines" row (generated by scripts/daily/curriculum-breadth.js): read the rows of the language you are working on',
  'docs/daily-teaching-system/DEFECT-QUEUE.md': 'step 7 of every language (PLAN §0.3): its defect items, one republish batch as the last milestone of its session',
  'docs/daily-teaching-system/PART-3-DESIGN.md': 'shared delivery (teacher files, PDFs, the format pilots)',
  'docs/daily-teaching-system/PART-4-DESIGN.md': 'units and year plans at scale (any unit work)',
  'docs/daily-teaching-system/PART-5-DESIGN.md': 'sub packs / Vertretungsstunden (any sub-plan work)',
  'docs/daily-teaching-system/PART-6-DESIGN.md': 'curriculum/checklist pages and the school page (any checklist work)',
  'docs/daily-teaching-system/PART-7-DESIGN.md': 'assessments: unit checks, checks of the year, placement (any check work)',
  'docs/daily-teaching-system/PART-8-DESIGN.md': 'readers: the book engine, scope, lexicon, decodability gate, pilot (any readers work)',
  'docs/daily-teaching-system/PART-9-DESIGN.md': 'class links and results: LIVE since 2026-12-14; every new check needs its screen forms',
  'docs/daily-teaching-system/graph/README.md': 'the content graph (teaching points, tools) behind units, checks and coverage',
  'docs/daily-teaching-system/graph/COVERAGE.md': 'graph coverage', 'docs/daily-teaching-system/graph/FINDINGS.md': 'graph findings',
  'docs/daily-teaching-system/graph/REVIEW-NOTES.md': 'graph review notes',
  'docs/daily-teaching-system/curricula/README.md': 'the 15 national/state curriculum registries (checklists, crosswalks)',
  'docs/daily-teaching-system/curricula/STATUS.md': 'registry status per framework and subject (which checklist pages a language owes)',
  'docs/daily-teaching-system/legal/README.md': 'Part 9 legal (class data); read only for Part 9',
  'docs/SEO/daily-system-demand/FINDINGS.md': 'Part 0.3 demand harvest in 11 markets (the native words and page titles each market searches) — read before naming any page type in a language',
  'docs/SEO/daily-system-baseline/BASELINE.md': 'the SEO identity baseline (deploy compares against it)',
};
const planDocs = [];
const walk = (d) => { for (const n of fs.existsSync(d) ? fs.readdirSync(d) : []) { const p = path.join(d, n); if (fs.statSync(p).isDirectory()) walk(p); else if (/\.md$/i.test(n)) planDocs.push(path.relative(ROOT, p).replace(/\\/g, '/')); } };
walk(path.join(ROOT, 'docs', 'daily-teaching-system'));
for (const f of ['docs/SEO/daily-system-demand/FINDINGS.md', 'docs/SEO/daily-system-baseline/BASELINE.md']) if (exists(path.join(ROOT, f))) planDocs.push(f);
const groupOf = (f) => (/\/year\/YEAR-DESIGN\./.test(f) ? 'Year designs (per language and subject: read before building that language/subject)'
  : /\/year\/(ADAPT|NOTES|REVIEW|FIX|REVIEW-FIX)-BRIEF/.test(f) ? 'Copyable briefs for a new language (adapt → notes → review → fix)'
  : /\/year\//.test(f) ? 'Year maps, adaptations and type work lists (what content each subject still needs)'
  : /\/units\//.test(f) ? 'Unit coverage and gaps per language'
  : /curricula\/REVIEW-NOTES/.test(f) ? 'Curriculum registry review notes per country/state'
  : /\/legal\//.test(f) ? 'Part 9 legal (read only for Part 9)' : null);
out.push('## Planning documents (read the ALWAYS ones every session, the named sections only; the others before touching their area)', '');
const groups = {};
const unindexed = [];
for (const f of planDocs.sort()) {
  if (f.endsWith('STATUS.md') && f.startsWith('docs/daily-teaching-system/STATUS')) { out.push(`- \`${f}\` — ${READ_WHEN[f]}`); continue; }
  if (READ_WHEN[f]) { out.push(`- \`${f}\` — ${READ_WHEN[f]}`); continue; }
  const g = groupOf(f);
  if (g) (groups[g] = groups[g] || []).push(f); else unindexed.push(f);
}
for (const [g, fs_] of Object.entries(groups)) out.push('', `**${g}:** ` + fs_.map((f) => '`' + path.basename(f) + '`').join(', '));
const PLANS = 'C:/Users/rkgen/.claude/plans';
if (exists(PLANS)) {
  const approved = fs.readdirSync(PLANS).filter((n) => /\.md$/.test(n) && !/-agent-/.test(n)).filter((n) => /daily teaching system|daily-teaching-system|stage [ef]\b/i.test(fs.readFileSync(path.join(PLANS, n), 'utf8').slice(0, 3000)));
  out.push('', '**Earlier session plans (history; PLAN.md §0 supersedes their recipes where they differ)** (`C:\\Users\\rkgen\\.claude\\plans\\`): ' + approved.map((n) => '`' + n + '` (' + (fs.readFileSync(path.join(PLANS, n), 'utf8').split('\n')[0].replace(/^#\s*/, '').slice(0, 80)) + ')').join('; '));
}
out.push('', unindexed.length ? `⚠ **Planning files not yet in the index — read them and add them to READ_WHEN in scripts/daily/status.js:** ${unindexed.map((f) => '`' + f + '`').join(', ')}` : 'Every planning file is indexed.', '');
const text = out.join('\n') + '\n';
process.stdout.write(text);
if (next) console.log("NEXT LANGUAGE: " + next);
// every open language, not only the first (2026-12-23: Dutch was reported complete with 5 lines open)
for (const m of text.matchAll(/^## (.+)\r?\n(?:(?!^## )[\s\S])*?\*\*Not complete\. Open: (.+?)\*\*/gm)) console.log("OPEN " + m[1] + ": " + m[2].slice(0, 160));
if (!only) fs.writeFileSync(path.join(ROOT, 'docs', 'daily-teaching-system', 'STATUS.md'), text);
