#!/usr/bin/env node
/**
 * Assembles the curriculum pages of a language (Daily Teaching System, Part 6): for one framework, one grade and one
 * subject, the list of the framework's objectives with what the site has for each line.
 *
 *   reads   frontend/content/curriculum-pages/defs/<loc>.json   which pages exist (written by lists/build-<loc>-defs.js)
 *           frontend/content/curricula/<reg>/{framework,crosswalk}.json, display.json   the registry (Part 2)
 *           frontend/content/units/{units,defs/}<loc>.json      the lessons that teach a point (Part 4)
 *           frontend/content/teaching-graph/{points.json,assets/<loc>.json}   a point's own skill and worksheet types
 *           frontend/content/curriculum-pages/lines/<loc>.json   the page reviewer's rulings on single lines
 *   writes  frontend/content/curriculum-pages/pages.<loc>.json  GENERATED
 *
 *   node scripts/curriculum-pages/assemble.js --loc=en [--check]
 *
 * Two kinds of page. A framework with public codes (Common Core, TEKS): a line is an objective, shown by its code.
 * A framework without them (the German Bildungsstandards and state plans): a line is a PART of the document with the
 * lessons under it (see partsPage below).
 *
 * How a framework without codes is cut into parts is said by the page definition (`partBy`, 2026-12-21): by its headings
 * (default: Germany, Sweden, Norway, the Dutch goals for the youngest), by the headings the registry keeps in `domain`
 * ('domain': the French programmes, one area per school year), or by its numbered goals ('label': the Dutch kerndoelen, each
 * named by its number and by a short name of OURS, `names` in the definition). `areas` keeps only the parts of these top
 * nodes (one framework that holds every subject: the Dutch goals for the youngest, one area per subject).
 *
 * What a line shows (Part 2 rule, scripts/curricula/show.js): the objective's own official code, never its wording.
 * The description of a line is OURS: the objective of the first lesson that teaches it, or the skill of the teaching
 * point. A line is "taught" when a crosswalk row says `teaches`, "near" when the content only prepares for it or goes
 * beyond it; an objective with nothing is listed by its code under "not covered". A lesson belongs to a line when its
 * teaching point has a row for the objective, unless the lesson names its own objectives (defs: `standards`) and
 * leaves this one out. A page with fewer than MIN_TAUGHT taught objectives fails (no page ships thin), unless its grade
 * has fewer lines than that and we teach nearly all of them (thin() below).
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..');
const { shown } = require('../curricula/show.js');
const { heading } = require('../daily/languages.js');
const arg = (k, d) => { const a = process.argv.find((x) => x.startsWith('--' + k + '=')); return a ? a.split('=').slice(1).join('=') : d; };
const has = (k) => process.argv.includes('--' + k);
const readJson = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const MIN_TAUGHT = 15;
// (2026-12-09) a grade whose framework has fewer than 15 objectives (NGSS Kindergarten has 13) is not thin when we teach
// nearly all of it: a page also ships with at least MIN_COMPLETE taught objectives that are COMPLETE_SHARE of its lines
const MIN_COMPLETE = 8, COMPLETE_SHARE = 0.8;
const thin = (taught, lines) => taught < MIN_TAUGHT && !(taught >= MIN_COMPLETE && taught >= COMPLETE_SHARE * lines);
// a page of numbered goals (the Dutch kerndoelen: 15 to 20 broad goals for the whole primary school) is measured by the
// goals we teach AND the lessons that stand under them
// (da, 2026-12-28: `fewGoals` in the page's definition says the same of Fælles Mål: 6 to 13 broad goals a subject)
const MIN_NUMBERED = 6, MIN_LESSONS = 30;
const thinParts = (partBy, c) => (partBy === 'label' ? c.taught < MIN_NUMBERED || c.lessons < MIN_LESSONS 
  // (no, 2026-12-22) … or a whole area of a document that has few points: every one of its points has lessons (the fagområde of the Rammeplan: 7 of 7)
  : thin(c.taught, c.objectives) && !(c.objectives >= 7 && c.taught === c.objectives && c.lessons >= MIN_LESSONS));
// the strand names of the Common Core ELA standards by the letters their codes begin with (the site's own strand
// labels, frontend/lib/seo/strand-names.ts, where the same names are keys)
const ELA_STRANDS = { RL: 'Reading: Literature', RI: 'Reading: Informational Text', RF: 'Reading: Foundational Skills', W: 'Writing', SL: 'Speaking and Listening', L: 'Language' };
// the order of the parts in the documents themselves (the registry lists nodes by id): the domains of Common Core
// Math by the letters their ids end with, the strands of Common Core ELA by the letters their codes begin with
const MATH_DOMAINS = ['CC', 'OA', 'NBT', 'NF', 'MD', 'G'];
// the strands of the TEKS for science (K-5, 2021: by the number of the knowledge and skills statement) and for ELAR
// (K-3, 2017: by the statement's wording)
const TEKS_SCIENCE_STRANDS = [[4, 'Scientific and engineering practices'], [5, 'Recurring themes and concepts'], [6, 'Matter and energy'], [8, 'Force, motion, and energy'], [11, 'Earth and space'], [99, 'Organisms and environments']];
const TEKS_ELAR_STRANDS = [
  [/develops oral language|develops word structure knowledge|newly acquired vocabulary|with fluency|texts independently/, 'Foundational language skills'],
  [/metacognitive skills/, 'Comprehension skills'],
  [/responds to an increasingly/, 'Response skills'],
  [/literary elements|genre-specific characteristics/, 'Multiple genres'],
  [/critical inquiry to analyze the authors/, "Author's purpose and craft"],
  [/writing process recursively|genre characteristics and craft to compose/, 'Composition'],
  [/recursive inquiry processes/, 'Inquiry and research'],
];
const HEADINGS = new Set(['domain', 'cluster', 'strand', 'topic', 'area', 'subarea']);
// codes in the order a teacher reads them: K.CC.A.2 before K.CC.A.10, 1.2.B before 1.10.A
const natural = (a, b) => { const x = a.split(/[.\-]/), y = b.split(/[.\-]/); for (let i = 0; i < Math.max(x.length, y.length); i++) { const p = x[i] || '', q = y[i] || ''; if (p === q) continue; const R = { i: 1, ii: 2, iii: 3, iv: 4, v: 5, vi: 6, vii: 7, viii: 8, ix: 9, x: 10, xi: 11, xii: 12 }; if (R[p] && R[q]) return R[p] - R[q]; const n = Number(p), m = Number(q); if (p !== '' && q !== '' && !Number.isNaN(n) && !Number.isNaN(m)) return n - m; return p < q ? -1 : 1; } return 0; };

function assemble(loc, opts = {}) {
  const problems = [];
  const bad = (m) => problems.push(m);
  const C = path.join(REPO, 'frontend', 'content');
  // (opts.defs: pages measured without writing them — scripts/daily/status.js asks which frameworks could have a page)
  const defs = opts.defs || readJson(path.join(C, 'curriculum-pages', 'defs', loc + '.json')).pages;
  const display = readJson(path.join(C, 'curricula', 'display.json')).registries;
  const unitsFile = readJson(path.join(C, 'units', 'units.' + loc + '.json'));
  const unitDefs = new Map(readJson(path.join(C, 'units', 'defs', loc + '.json')).units.map((u) => [u.id, u]));
  const points = new Map(readJson(path.join(C, 'teaching-graph', 'points.json')).points.map((p) => [p.id, p]));
  const assets = readJson(path.join(C, 'teaching-graph', 'assets', loc + '.json'));
  const strings = readJson(path.join(REPO, 'scripts', 'worksheet-gen', 'i18n', 'strings.' + loc + '.json'));
  // what the reviewer of the pages ruled about single lines (frontend/content/curriculum-pages/lines/<loc>.json):
  // drop = the lessons do not address the objective (it is listed as not covered); prepares / extends = they only
  // lead up to it or go beyond it; describe = the claim is fair and the sentence is the reviewer's
  const linesPath = path.join(C, 'curriculum-pages', 'lines', loc + '.json');
  const rulings = fs.existsSync(linesPath) ? readJson(linesPath).lines : {};
  const usedRulings = new Set();
  const strandNames = fs.readFileSync(path.join(REPO, 'frontend', 'lib', 'seo', 'strand-names.ts'), 'utf8');

  // the lessons of the live units, by teaching point; a lesson that names its own objectives keeps that list
  const lessonsOf = new Map();
  // (2026-12-16) the PRESCHOOL theme lessons, kept apart: they are the lessons of a pre-K checklist (a page whose grade is
  // P, e.g. the Texas Prekindergarten Guidelines), never of a Kindergarten or later one (the rule just below)
  const themeLessonsOf = new Map();
  const LAENDER_REG = { nw: 'de-nw', by: 'de-by', sn: 'de-sn' };
  const citedLessons = new Map();
  for (const u of unitsFile.units) {
    if (u.status !== 'live') continue;
    // a PRESCHOOL THEME block (Stage D-4) practises the earliest step of a Kindergarten readiness point; it does not
    // teach the Kindergarten objective (its own page shows that row as "Later grade"), so it is no lesson of a
    // standards checklist: a Kindergarten line keeps its Kindergarten lessons
    if (u.subject === 'theme') {
      const td = unitDefs.get(u.id);
      for (const l of u.lessons) {
        const dl = td && td.lessons ? td.lessons.find((x) => (x.id || x.point) === (l.id || l.point)) || {} : {};
        if (!themeLessonsOf.has(l.point)) themeLessonsOf.set(l.point, []);
        themeLessonsOf.get(l.point).push({ unit: u.slug, unitTitle: u.title, unitGrade: String(u.grade), n: l.n, title: l.title, objective: l.objective, papers: (l.paper || []).length, own: dl.standards || null });
      }
      continue;
    }
    const d = unitDefs.get(u.id);
    for (const l of u.lessons) {
      // (the definition of THIS lesson: by its id where a point carries several lessons)
      const dl = d && d.lessons ? d.lessons.find((x) => (x.id || x.point) === (l.id || l.point)) || {} : {};
      const own = dl.standards || null;
      if (!lessonsOf.has(l.point)) lessonsOf.set(l.point, []);
      const rec = { unit: u.slug, unitTitle: u.title, unitGrade: String(u.grade), n: l.n, title: l.title, objective: l.objective, papers: (l.paper || []).length, own };
      lessonsOf.get(l.point).push(rec);
      // a German Sachunterricht lesson names the lines of the Länder plans its year-design row teaches (`cites`, the
      // same claim its own lesson page shows as "teaches"; scripts/units/assemble.js LAENDER_OF): those lines count here
      // as taught by the lesson (2026-12-09; Sachunterricht has no national standards and no crosswalk rows)
      if (dl.cites && typeof dl.cites === 'object') for (const [land, ids] of Object.entries(dl.cites)) {
        const reg = LAENDER_REG[land];
        if (!reg || !Array.isArray(ids)) continue;
        for (const id of ids) { const k = reg + '|' + id; if (!citedLessons.has(k)) citedLessons.set(k, []); citedLessons.get(k).push(rec); }
      }
    }
  }
  const regs = new Map();
  const registryOf = (reg) => {
    if (!regs.has(reg)) {
      const fw = readJson(path.join(C, 'curricula', reg, 'framework.json'));
      const cw = readJson(path.join(C, 'curricula', reg, 'crosswalk.json')).points;
      const rowsOf = new Map();
      for (const [pt, v] of Object.entries(cw)) for (const r of v.rows || []) { if (!rowsOf.has(r.id)) rowsOf.set(r.id, []); rowsOf.get(r.id).push({ point: pt, rel: r.rel }); }
      regs.set(reg, { fw, rowsOf, registry: { framework: fw, display: display[reg] }, byId: new Map(fw.nodes.map((n) => [n.id, n])), hasChild: new Set(fw.nodes.map((n) => n.parent).filter(Boolean)) });
    }
    return regs.get(reg);
  };


  // ---- A FRAMEWORK WITHOUT PUBLIC CODES (show = area or label: the German Bildungsstandards and state plans) ----
  // A line of such a page is a PART of the document (the lowest heading the objectives stand under: a
  // Kompetenzbereich, a Lernbereich), named by its own title and, where the plan numbers its parts, by that number.
  // An objective itself is never a line: it has no code to stand for it, and its wording is not ours to print. Under
  // a part stand the lessons whose teaching point has a `teaches` row for an objective of the part, by unit, and a
  // count of the part's objectives that such a row names. A page covers one or more grade bands of the registry
  // (defs: `grades`).
  const partKey = (id) => 'part-' + id.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const partsPage = (d, R, meta, where) => {
    const grades = (d.grades || [d.grade]).map(String);
    // (no, 2026-12-22) `notGoals`: { id: why }: lines of the registry that are no goal of the document (a sentence of its introduction)
    for (const k of Object.keys(d.notGoals || {})) if (!R.byId.has(k) || !d.notGoals[k]) bad(where + ': notGoals names ' + k + ', which is not in the registry, or gives no reason');
    const nodes = R.fw.nodes.filter((n) => (n.f === d.framework || (d.frameworks || []).includes(n.f)) && grades.includes(String(n.grade)) && !(d.notGoals || {})[n.id]);   // (fi-units-themes-a) `frameworks`: the further parts of the same document (Vasu: arts, movement)
    const up = (n) => (n.parent ? R.byId.get(n.parent) : null);
    const headOf = (n) => { for (let x = up(n), g = 0; x && g < 12; x = up(x), g++) if (HEADINGS.has(x.kind)) return x; return null; };
    const topOf = (n) => { let t = n; for (let g = 0; up(t) && g < 12; g++) t = up(t); return t; };
    const order = new Map(R.fw.nodes.map((n, i) => [n.id, i]));
    const unitIndex = new Map(unitsFile.units.map((u, i) => [u.slug, i]));
    // the parts, in the order of the document, each with the objectives that stand under it in these grades
    const parts = new Map();
    // parts that are no node of the registry: a heading kept in `domain` (its first two steps; "en fin d'année" below them
    // is a time, not a part), or a numbered goal, whose members are its own components
    const ascii = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/œ/g, 'oe').replace(/æ/g, 'ae');
    const made = (n) => {
      // `domainOf` (fr-units-world-k): an objective the document prints under a heading about something else (safety under « états de la matière ») stands under its part’s own title
      if (d.partBy === 'domain' && (n.domain || (d.domainOf || {})[n.id])) { const [a, b] = ((d.domainOf || {})[n.id] || n.domain).split(' › '); return { id: ascii(a + (b ? '-' + b : '')), kind: d.ownNames ? 'numbered' : 'subarea', f: n.f, text: b || a, group: b ? a : null }; }   // (it) `ownNames`: the document numbers its goals and gives them no heading; the names are ours
      // (fr-units-world-k, 2026-12-22) objectives that stand under no competence of their own (French programme 2026, « Se repérer dans le temps ») take the name of their part
      if (d.partBy === 'domain') { const h = headOf(n); return h ? { id: ascii(h.text), kind: 'subarea', f: n.f, text: h.text, group: null } : null; }
      if (d.partBy === 'label') { let g = n; while (!g.label && up(g)) g = up(g); if (!g.label) return null; const name = (d.names || {})[g.id]; if (!name) { bad(where + ': no short name (names) for ' + g.id); return null; } return { id: g.id, kind: 'numbered', f: g.f, label: g.label[0].toUpperCase() + g.label.slice(1), text: name, group: g.domain ? g.domain[0].toUpperCase() + g.domain.slice(1) : null, own: g }; }
      return null;
    };
    if (d.partBy && !['domain', 'label'].includes(d.partBy)) bad(where + ': unknown partBy "' + d.partBy + '"');
    for (const n of nodes) {
      if (HEADINGS.has(n.kind)) continue;
      if (d.partBy) {
        const m = made(n);
        if (!m) { if (d.partBy === 'domain') bad(where + ': ' + n.id + ' has no heading (domain)'); continue; }
        if (!parts.has(m.id)) { parts.set(m.id, { node: m, members: [], group: m.group }); if (!order.has(m.id)) order.set(m.id, order.get(n.id)); }
        parts.get(m.id).members.push(n);
        continue;
      }
      const h = headOf(n);
      if (h && d.areas && !d.areas.includes(topOf(h).id)) continue;
      if (!h) { bad(where + ': ' + n.id + ' stands under no part of the document'); continue; }
      if (!parts.has(h.id)) parts.set(h.id, { node: h, members: [] });
      parts.get(h.id).members.push(n);
    }
    // a row may name a part itself (the whole Kompetenzbereich): it counts for the part, not for an objective
    for (const n of R.fw.nodes) if (n.f === d.framework && HEADINGS.has(n.kind) && parts.has(n.id) && (R.rowsOf.get(n.id) || []).length) parts.get(n.id).own = true;
    // (2026-12-22, the French pages) what the reviewer placed by lesson, where the crosswalk speaks only of teaching points:
    // `place`: [unit id, lesson, objective, rel, why] (teaches = the lesson stands under the part and the objective counts;
    // with = it stands there and nothing counts; prepares = it leads up to the part); `omit`: [unit id, lesson, part key, why]
    const lessonAt = (unit, n) => { const u = unitsFile.units.find((x) => x.id === unit && x.status === 'live'), l = u && u.lessons.find((x) => x.n === n); if (!l) { bad(where + ': place/omit names ' + unit + ' lesson ' + n + ', which is not live'); return null; } return { unit: u.slug, unitTitle: u.title, unitGrade: String(u.grade), n: l.n, title: l.title }; };
    const placed = (d.place || []).map(([unit, n, obj, rel, why]) => { if (!why || !['teaches', 'with', 'prepares'].includes(rel) || !nodes.some((x) => x.id === obj)) bad(where + ': a place without a reason, a known rel or an objective of this page: ' + unit + ' ' + n + ' ' + obj); return { l: lessonAt(unit, n), obj, rel }; }).filter((x) => x.l);
    const omitted = new Set((d.omit || []).map(([unit, n, key, why]) => { const l = lessonAt(unit, n); if (!why) bad(where + ': an omit without a reason'); return l && key + '|' + l.unit + '#' + l.n; }));
    const usedOmits = new Set();
    const groups = [], byKey = new Map();
    let objectives = 0, taught = 0, nTaught = 0, nNear = 0, nOpen = 0;
    const lessonKeys = new Set();
    // (it, 2 Jan 2027) `order: 'frameworks'`: two documents in force side by side stand in the order the page names them, not in the order of the registry
    const frameNo = (p) => (d.order === 'frameworks' ? [d.framework, ...(d.frameworks || [])].indexOf(p.node.f) : 0);
    for (const part of [...parts.values()].sort((a, b) => frameNo(a) - frameNo(b) || order.get(a.node.id) - order.get(b.node.id))) {
      // groupBy 'domain' (2026-12-23): the parts stand under their own subject heading (French histoire-géographie: Histoire, Géographie, each with its Thème 1)
      const top = d.partBy ? { id: part.group, text: part.group } : d.groupBy === 'domain' && part.node.domain ? { id: 'domain ' + part.node.domain, text: part.node.domain } : topOf(part.node);
      const gKey = (d.partBy ? !part.group : top.id === part.node.id) ? '_own' : top.id;
      if (!byKey.has(gKey)) { const g = { title: gKey === '_own' ? d.partsTitle || meta.short : top.text, items: [], open: [] }; byKey.set(gKey, g); groups.push(g); }
      const g = byKey.get(gKey);
      const s = shown(R.registry, part.node);
      const leaves = part.members.filter((n) => !R.hasChild.has(n.id));
      objectives += leaves.length;
      const found = { teaches: new Map(), near: new Map() }, papers = [];
      let nearRel = null, partTaught = 0;
      for (const n of [part.node, ...part.members]) {
        let leafTaught = false;
        for (const r of R.rowsOf.get(n.id) || []) {
          const p = points.get(r.point);
          if (!p) { bad(where + ': ' + n.id + ' names the point ' + r.point + ', which the graph does not have'); continue; }
          // (nl, 2026-12-22) `unitGrades`: only the lessons of these school years stand on the page (a page for groep 1-2 shows no lesson of groep 4)
          const ls = ((d.themes ? themeLessonsOf : lessonsOf).get(r.point) || []).filter((l) => !d.unitGrades || d.unitGrades.includes(String(l.unitGrade))).filter((l) => !l.own || d.registry !== loc || l.own.includes(n.id)).filter((l) => { const k = partKey(part.node.id) + '|' + l.unit + '#' + l.n; if (omitted.has(k)) usedOmits.add(k); return !omitted.has(k); });
          const into = r.rel === 'teaches' ? found.teaches : found.near;
          for (const l of ls) into.set(l.unit + '#' + l.n, { unit: l.unit, unitTitle: l.unitTitle, unitGrade: l.unitGrade, n: l.n, title: l.title });
          if (r.rel !== 'teaches' && ls.length && !nearRel) nearRel = r.rel;
          let paper = false;
          if (!ls.length && r.rel === 'teaches') for (const t of p.types) { const a = assets.types[t], st = strings[t]; if (a && a.p && a.p[1] > 0 && a.base && st && st.title && !/\{[A-Za-z_]+\}/.test(st.printTitle || st.title)) { paper = true; if (papers.length < 4 && !papers.some((x) => x.core === a.base)) papers.push({ title: st.printTitle || st.title, core: a.base }); } }
          // the count a part shows is "lessons for N of M": an objective that only a worksheet stands for is not in
          // it (the page shows a part's worksheets only when the part has no lesson, and then without a count)
          if (r.rel === 'teaches' && ls.length) leafTaught = true;
        }
        for (const x of placed) if (x.obj === n.id) { (x.rel === 'prepares' ? found.near : found.teaches).set(x.l.unit + '#' + x.l.n, x.l); if (x.rel === 'teaches') leafTaught = true; if (x.rel === 'prepares' && !nearRel) nearRel = 'prepares'; }
        // a cited Lernziel teaches its own dash lines (Sachsen: the leaves under it), so a line counts when it or a
        // line above it inside this part is cited
        const citedHere = [];
        for (let x = n, g = 0; x && g < 12; x = x === part.node ? null : up(x), g++) citedHere.push(...(citedLessons.get(d.registry + '|' + x.id) || []));
        for (const l of citedHere) {
          found.teaches.set(l.unit + '#' + l.n, { unit: l.unit, unitTitle: l.unitTitle, unitGrade: l.unitGrade, n: l.n, title: l.title });
          leafTaught = true;
        }
        if (leafTaught && n !== part.node && !R.hasChild.has(n.id)) partTaught++;
      }
      const rKey = d.id + ' / ' + partKey(part.node.id);
      const ruling = rulings[rKey];
      if (ruling) usedRulings.add(rKey);
      // a lesson the reviewer took out of a part (the claim itself is corrected in the registry by apply-review.js;
      // this only holds until the registry is rebuilt)
      const dropped = (k) => { const r = rulings[rKey + ' / ' + k]; if (r) usedRulings.add(rKey + ' / ' + k); return !!r && r.verdict === 'drop'; };
      for (const k of [...found.teaches.keys()]) if (dropped(k)) found.teaches.delete(k);
      for (const k of [...found.near.keys()]) if (dropped(k) || found.teaches.has(k)) found.near.delete(k);
      const label = { code: s.code || '', title: part.node.text, key: partKey(part.node.id), ...(d.frameworkShort ? { frame: (R.fw.frameworks.find((f) => f.key === part.node.f) || meta).short } : {}) };
      const state = ruling && ruling.verdict === 'drop' ? null : found.teaches.size || papers.length ? 'taught' : found.near.size ? 'near' : null;
      if (!state) { g.open.push(label); nOpen++; continue; }
      const use = state === 'taught' ? found.teaches : found.near;
      const units = [];
      for (const l of [...use.values()].sort((a, b) => unitIndex.get(a.unit) - unitIndex.get(b.unit) || a.n - b.n)) {
        let u = units.find((x) => x.unit === l.unit);
        if (!u) { u = { unit: l.unit, unitTitle: l.unitTitle, unitGrade: l.unitGrade, lessons: [] }; units.push(u); }
        u.lessons.push({ n: l.n, title: l.title });
        lessonKeys.add(l.unit + '#' + l.n);
      }
      const item = Object.assign({}, label, part.node.kind === 'numbered' ? { numbered: true } : {}, { state, counts: { objectives: leaves.length, taught: state === 'taught' ? partTaught : 0 } });
      if (state === 'near') item.rel = nearRel === 'extends' ? 'extends' : 'prepares';
      if (ruling && ruling.text) item.text = ruling.text;
      if (units.length) item.units = units;
      if (papers.length && !units.length) item.papers = papers;
      g.items.push(item);
      if (state === 'taught') { nTaught++; taught += partTaught; } else nNear++;
    }
    for (const k of omitted) if (k && !usedOmits.has(k)) bad(where + ': the omit ' + k + ' takes nothing out');
    const kept = groups.filter((g) => g.items.length || g.open.length).map((g) => { const o = { title: g.title, items: g.items }; if (g.open.length) o.openParts = g.open; return o; });
    const measured = d.fewGoals ? 'label' : d.partBy;
    if (thinParts(measured, { taught, objectives, lessons: lessonKeys.size })) bad(where + ': ' + taught + ' taught objectives with ' + lessonKeys.size + ' lessons (a page needs ' + (measured === 'label' ? MIN_NUMBERED + ' and ' + MIN_LESSONS + ' lessons' : MIN_TAUGHT) + ')');
    for (const k of ['gradeLabel']) if (!d[k]) bad(where + ': no ' + k);
    // the other documents of a page that joins two (`frameworkShort` names both): each gets its own link
    const moreDocuments = [];
    if (d.frameworkShort) for (const k of d.frameworks || []) { const f = R.fw.frameworks.find((x) => x.key === k); if (f && ![meta, ...moreDocuments].some((x) => x.officialDocument === f.officialDocument)) moreDocuments.push({ title: f.title, year: f.year, officialDocument: f.officialDocument }); }
    return {
      id: d.id, slug: d.slug, status: d.status || 'pilot', mode: 'parts', ...(d.partBy ? { partBy: d.partBy } : {}), ...(d.fewGoals ? { fewGoals: true } : {}), ...(d.byGrade ? { byGrade: true } : {}), registry: d.registry, framework: d.framework, frameworkShort: d.frameworkShort || meta.short, frameworkTitle: meta.title, publisher: meta.publisher, year: meta.year, officialDocument: String(meta.officialDocument).split(' ')[grades.length === 1 && d.documentIndex ? d.documentIndex : 0], ...(moreDocuments.length ? { moreDocuments } : {}),
      grade: grades.join(','), gradeLabel: d.gradeLabel, subject: d.subject, title: d.title, metaTitle: d.metaTitle, metaDescription: d.metaDescription,
      counts: { objectives, taught, near: nNear, open: nOpen, lessons: lessonKeys.size, parts: nTaught + nNear + nOpen, partsTaught: nTaught }, groups: kept,
    };
  };

  const pages = [], seen = new Set();
  for (const d of defs) {
    const where = loc + ' page ' + d.id;
    if (seen.has(d.id) || seen.has('/' + d.slug)) bad(where + ': id or slug used twice');
    seen.add(d.id); seen.add('/' + d.slug);
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(d.slug || '')) bad(where + ': slug "' + d.slug + '" is not url-safe');
    for (const k of ['title', 'metaTitle', 'metaDescription', 'registry', 'framework', 'subject']) if (!d[k]) bad(where + ': no ' + k);
    if (!d.grade && !d.grades) bad(where + ': no grade');
    if (!display[d.registry]) { bad(where + ': no registry ' + d.registry); continue; }
    const R = registryOf(d.registry);
    const meta = R.fw.frameworks.find((f) => f.key === d.framework);
    if (!meta) { bad(where + ': the registry has no framework ' + d.framework); continue; }
    if ((display[d.registry].frameworks[d.framework] || {}).show !== 'code') { pages.push(partsPage(d, R, meta, where)); continue; }
    // (pt, 2026-12-28) the codes of the BNCC name one year or several (EF01, EF12, EF15): such a page lists its `grades`, may join
    // `frameworks` (história, geografia), shows only the lessons of its own school years (`unitGrades`), and stands them under the
    // document's own headings
    const frames = [d.framework, ...(d.frameworks || [])], years = (d.grades || [d.grade]).map(String);
    const nodes = R.fw.nodes.filter((n) => frames.includes(n.f) && years.includes(String(n.grade)));
    // a pre-K page: its own theme lessons first, then the Kindergarten lessons that also teach a line
    const LO = d.grades ? { get: (pt) => [...(themeLessonsOf.get(pt) || []), ...(lessonsOf.get(pt) || [])].filter((l) => (d.unitGrades || years).includes(String(l.unitGrade))) } : String(d.grade) !== 'P' ? lessonsOf : { get: (pt) => [...(themeLessonsOf.get(pt) || []), ...(lessonsOf.get(pt) || [])] };
    const groups = [], byTitle = new Map();
    const groupOf = (n) => {
      let title = null, order = 0;
      if (d.framework === 'ccss-ela') { const pre = n.id.split('.')[0]; title = ELA_STRANDS[pre] || pre; order = Object.keys(ELA_STRANDS).indexOf(pre); }
      // (2026-12-09) NGSS: a performance expectation stands under its disciplinary core idea, whose node is its own id
      // without the last number (K-PS2-1 → K-PS2 "Motion and Stability: Forces and Interactions"); in the order PS, LS,
      // ESS, ETS of the standards' own arrangement
      else if (d.framework === 'ngss') {
        const tid = n.id.replace(/-\d+$/, ''), t = R.byId.get(tid), disc = (tid.match(/-(PS|LS|ESS|ETS)\d*$/) || [])[1];
        title = t ? t.text : tid; order = ['PS', 'LS', 'ESS', 'ETS'].indexOf(disc) * 10 + Number((tid.match(/(\d+)$/) || [])[1] || 0);
      }
      // C3: the discipline (Civics, Economics, Geography, History); NHES: the numbered standard the indicator serves
      else if (d.framework === 'c3' || d.framework === 'nhes') {
        let top = n; for (let g = 0; top.parent && g < 12; g++) top = R.byId.get(top.parent);
        if (d.framework === 'c3') { title = top.text; order = ['Civ', 'Eco', 'Geo', 'His'].indexOf(top.id.split('.')[1]); }
        else { const k = Number(top.id.split('.')[1]); title = 'Standard ' + k + ': ' + top.text.replace(/\.$/, ''); order = k; }
      }
      else if (d.grades) {
        let top = n; for (let g = 0; top.parent && g < 12; g++) top = R.byId.get(top.parent);
        title = heading(loc, top.text); order = frames.indexOf(n.f) * 100 + years.indexOf(String(n.grade)) + (years.length === 1 ? nodes.indexOf(n) / 1000 : 0);
      }
      else {
        let top = n; for (let g = 0; top.parent && g < 12; g++) top = R.byId.get(top.parent);
        const number = Number(shown(R.registry, top).code.split('.').pop());
        // the Texas Prekindergarten Guidelines: the domain by its own name, in the document's order (I … X)
        if (top.kind === 'domain' && d.framework === 'tx-prek') { title = top.text; order = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'].indexOf(top.id.split('.').pop()); }
        else if (top.kind === 'domain') { title = top.text; order = MATH_DOMAINS.indexOf(top.id.split('.').pop()); }
        // TEKS Math: the document's own title of the strand (several numbered statements share one)
        else if (d.framework === 'teks-math') { title = top.text.split('.')[0]; order = number; }
        // (2026-12-15) TEKS social studies and health: the document's own strand label before the first period
        // ("History.", "Physical health and hygiene--body systems."); TEKS science and ELAR: the strands the TEKS
        // introductions name (science K-5: six strands by statement number; ELAR: seven strands, by the statement's
        // wording, since Kindergarten has no fluency statement and its numbers shift)
        else if (d.framework === 'teks-social-studies' || d.framework === 'teks-health') { title = top.text.split(/\.\s/)[0].replace(/--/g, ': '); order = number; }
        else if (d.framework === 'teks-science') { title = TEKS_SCIENCE_STRANDS.find(([to]) => number <= to)[1]; order = number; }
        else if (d.framework === 'teks-elar' && TEKS_ELAR_STRANDS.some(([re]) => re.test(top.text))) { title = TEKS_ELAR_STRANDS.find(([re]) => re.test(top.text))[1]; order = number; }
        // TEKS ELAR: the numbered "knowledge and skills" statement the expectation stands under (the registry holds
        // no short title for it, and none is invented)
        else { title = (d.statementWord || 'Knowledge and skills') + ' (' + number + ')'; order = number; }
      }
      if (!byTitle.has(title)) { const g = { title, order, items: [], open: [] }; byTitle.set(title, g); groups.push(g); }
      return byTitle.get(title);
    };
    let taught = 0, near = 0, open = 0;
    const usedText = new Map();
    const lessonKeys = new Set();
    for (const n of nodes) {
      if (HEADINGS.has(n.kind)) continue;                                     // a part of the document, never a line
      const rows = R.rowsOf.get(n.id) || [];
      const isLeaf = !R.hasChild.has(n.id);
      if (!rows.length && !isLeaf) continue;                                  // an objective that only holds its parts
      const g = groupOf(n);
      const code = shown(R.registry, n).code;
      if (!rows.length) { g.open.push(code); open++; continue; }              // nothing of ours names this objective
      // (2026-12-15) a `teaches` row counts only where its point has something in this language: a lesson, or a printed
      // page of one of its types (a German or Swedish point's row in an English registry teaches nothing on an English
      // page; the line then stands with the rows that prepare or extend it)
      const shows = (pt) => { const p = points.get(pt); if (!p) return true; if ((LO.get(pt) || []).some((l) => !l.own || d.registry !== loc || l.own.includes(n.id))) return true; return p.types.some((t) => { const a = assets.types[t], s = strings[t]; return a && a.p && a.p[1] > 0 && a.base && s && s.title; }); };
      const state = rows.some((r) => r.rel === 'teaches' && shows(r.point)) ? 'taught' : 'near';
      const use = rows.filter((r) => (state === 'taught' ? r.rel === 'teaches' : true));
      const lessons = [], papers = [];
      // the description is the objective of the first lesson; the skill of the teaching point where no lesson exists
      // (of several lessons, the one whose objective the page has used least: three codes that one unit teaches should
      // not all carry the same sentence)
      let skillText = null;
      const cands = [];
      for (const r of use) {
        const p = points.get(r.point);
        if (!p) { bad(where + ': ' + n.id + ' names the point ' + r.point + ', which the graph does not have'); continue; }
        const ls = (LO.get(r.point) || []).filter((l) => !l.own || d.registry !== loc || l.own.includes(n.id));
        for (const l of ls) { const k = l.unit + '#' + l.n; if (lessons.some((x) => x.unit + '#' + x.n === k)) continue; lessons.push({ unit: l.unit, unitTitle: l.unitTitle, unitGrade: l.unitGrade, n: l.n, title: l.title }); lessonKeys.add(k); cands.push(l.objective); }
        if (!ls.length) for (const t of p.types) { const a = assets.types[t], s = strings[t]; if (a && a.p && a.p[1] > 0 && a.base && s && s.title && !/\{[A-Za-z_]+\}/.test(s.printTitle || s.title) && papers.length < 3 && !papers.some((x) => x.core === a.base)) papers.push({ title: s.printTitle || s.title, core: a.base }); }
        // the skill of a teaching point is written in English: a line without a lesson gets its text in lines/<loc>.json (verdict "describe")
        if (!skillText && !ls.length && loc === 'en') skillText = p.skill.replace(/[.]?$/, '.');
      }
      if (!lessons.length && !papers.length) { g.open.push(code); open++; continue; }   // a row, and nothing published for it in this language
      let lessonText = null;
      if (cands.length) { lessonText = cands.reduce((best, c) => ((usedText.get(c) || 0) < (usedText.get(best) || 0) ? c : best), cands[0]); usedText.set(lessonText, (usedText.get(lessonText) || 0) + 1); }
      const ruling = rulings[d.id + ' / ' + code];
      if (ruling) usedRulings.add(d.id + ' / ' + code);
      if (ruling && ruling.verdict === 'drop') { g.open.push(code); open++; continue; }
      const item = { code, state: ruling && (ruling.verdict === 'prepares' || ruling.verdict === 'extends') ? 'near' : ruling && ruling.verdict === 'teaches' ? 'taught' : state, text: (ruling && ruling.text) || lessonText || skillText };
      if (item.state === 'near') item.rel = ruling && (ruling.verdict === 'prepares' || ruling.verdict === 'extends') ? ruling.verdict : rows.some((r) => r.rel === 'prepares') ? 'prepares' : 'extends';
      // the lessons of one unit in the order of the unit; the units in the order they were found
      const unitOrder = [...new Set(lessons.map((l) => l.unit))];
      lessons.sort((a, b) => unitOrder.indexOf(a.unit) - unitOrder.indexOf(b.unit) || a.n - b.n);
      if (lessons.length) item.lessons = lessons.slice(0, 4);
      if (papers.length && !lessons.length) item.papers = papers;
      g.items.push(item);
      if (item.state === 'taught') taught++; else near++;
    }
    groups.sort((a, b) => a.order - b.order);
    for (const g of groups) { g.items.sort((a, b) => natural(a.code, b.code)); g.open.sort(natural); }
    const kept = groups.filter((g) => g.items.length || g.open.length).map((g) => { const o = { title: g.title, items: g.items }; if (g.open.length) o.open = g.open; return o; });
    if (thin(taught, taught + near + open)) bad(where + ': ' + taught + ' taught objectives of ' + (taught + near + open) + ' (a page needs ' + MIN_TAUGHT + ', or ' + MIN_COMPLETE + ' that are ' + COMPLETE_SHARE * 100 + '% of its lines)');
    for (const g of kept) for (const it of g.items) if (!it.text) bad(where + ': ' + it.code + ' has no description' + (loc === 'en' ? '' : ' (worksheets but no lesson: describe it in lines/' + loc + '.json, "' + d.id + ' / ' + it.code + '")'));
    pages.push({
      id: d.id, slug: d.slug, status: d.status || 'pilot', registry: d.registry, framework: d.framework, frameworkShort: meta.short, frameworkTitle: meta.title, publisher: meta.publisher, year: meta.year, officialDocument: meta.officialDocument,
      grade: d.grades ? (d.unitGrades || years).join(',') : String(d.grade), ...(d.gradeLabel ? { gradeLabel: d.gradeLabel } : {}), subject: d.subject, title: d.title, metaTitle: d.metaTitle, metaDescription: d.metaDescription,
      counts: { objectives: taught + near + open, taught, near, open, lessons: lessonKeys.size }, groups: kept,
    });
  }
  for (const k of Object.keys(rulings)) { if (!usedRulings.has(k)) bad(loc + ': the ruling for ' + k + ' names no line of a page'); const v = rulings[k]; if (!['drop', 'prepares', 'extends', 'teaches', 'describe'].includes(v.verdict) || (v.verdict === 'describe' && !v.text) || !v.why) bad(loc + ': the ruling for ' + k + ' is not a verdict with its reason'); }
  return { file: { $comment: 'GENERATED by scripts/curriculum-pages/assemble.js from defs/' + loc + '.json, the curriculum registry, the units and the content graph. Do not edit by hand.', locale: loc, pages: loc === 'fr' ? frPages(pages) : pages }, problems };
}
// French typography once, when the file is made: no-break spaces and the typographic apostrophe in the texts a page shows (2026-12-23)
const FR_SHOWN = new Set(['title', 'metaTitle', 'metaDescription', 'text', 'unitTitle', 'frameworkTitle', 'frameworkShort', 'gradeLabel']);
const frPages = (v, key) => (typeof v === 'string' ? (FR_SHOWN.has(key) ? require('../daily/fr-spaces.js').frSpaces('fr', v) : v) : Array.isArray(v) ? v.map((x) => frPages(x, key)) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, frPages(x, k)])) : v);
const fileText = (f) => JSON.stringify(f, null, 1) + '\n';

if (require.main === module) {
  const loc = arg('loc', 'en');
  const { file, problems } = assemble(loc);
  for (const p of problems) console.log('FAIL  ' + p);
  if (problems.length) { console.log(problems.length + ' problem(s); nothing written'); process.exit(1); }
  const out = path.join(REPO, 'frontend', 'content', 'curriculum-pages', 'pages.' + loc + '.json');
  if (has('check')) {
    const have = fs.existsSync(out) ? fs.readFileSync(out, 'utf8').replace(/\r\n/g, '\n') : '';
    if (have !== fileText(file)) { console.log('FAIL  ' + path.relative(REPO, out) + ' is not what assemble.js writes'); process.exit(1); }
    console.log(loc + ': curriculum pages file is current');
  } else {
    fs.writeFileSync(out, fileText(file));
    console.log(loc + ': ' + file.pages.length + ' page(s) → ' + path.relative(REPO, out));
    for (const p of file.pages) console.log('  ' + p.id.padEnd(16) + (p.mode === 'parts' ? ' parts ' + String(p.counts.partsTaught).padStart(2) + '/' + String(p.counts.parts).padEnd(3) : '') + ' taught ' + String(p.counts.taught).padStart(3) + ' · near ' + String(p.counts.near).padStart(2) + ' · open ' + String(p.counts.open).padStart(3) + ' · lessons ' + p.counts.lessons);
  }
}
module.exports = { thinParts, assemble, fileText, MIN_TAUGHT, thin };
