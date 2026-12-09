#!/usr/bin/env node
/**
 * Checks a YEAR DESIGN (Daily Teaching System, Part 12.1): the teacher-reviewer's order of the units through the year
 * with every missing lesson placed (scripts/units/year/design.<loc>.<subject>.json). A design is the specification
 * the new lessons of Part 12.2 are built from, so nothing in it is taken on trust:
 *
 *   D1  every live lesson of the grade stands in the design exactly once, or is named in leftOut
 *   D2  the class days are RECOUNTED (existing lessons by the units file, new ones by the design, 3 per unit) and
 *       fill 95% to 100% of the grade's class days (teaching weeks of the pacing rule × 5); the design's own
 *       totalDays must be the recount
 *   D3  a new lesson has a title, an objective that starts with "Children", a standard of the framework for that
 *       grade (or a grade below, for review), 2 or 3 days (Kindergarten 2), a known source; `new` and `teacher-led`
 *       describe their page
 *   D4  a tool is one the site has, by its exact name; a `point:` source is a teaching point that exists and stands
 *       in no unit; a `reuse:` source names a page a live lesson hands out
 *   D5  no two lessons of a grade share a title; every unit has at least 4 lessons; a new unit has a kebab id
 *   D6  the non-teaching weeks are whole school weeks, do not overlap, and together with the teaching weeks make 36
 *   D7  (a content area, Stage D) every NGSS performance expectation of the grade is the standard of a lesson of the
 *       grade, or stands in the grade's notCovered with a reason
 *   D8  (a content area) every point of the area in the grade that stands in no unit is the source of a lesson of the
 *       grade, or stands in leftOut; a content area's design is counted in its own sessions per week (pacing.daysPerWeek)
 *   D9  (a band curriculum for literacy: German KMK Deutsch, Swedish Lgr22 svenska and förskoleklass F.1) every line
 *       no live lesson teaches is the standard of a lesson of some grade, or stands in a grade's notCovered with a reason
 *       (KMK lines of Klasse 4: "Klasse 4"); notCovered names only such lines
 *   D10 (German Sachunterricht: no national standards, three Länder curricula) a new lesson cites lines of NRW, Bayern
 *       and Sachsen in a band its Klasse may teach; every line of 1-2 is cited in Klasse 1 or 2, every line of 3-4 (3 in
 *       Sachsen) in Klasse 3, or stands in notCovered ({ land, code, why }) with a reason
 *   D11 (Swedish NO and SO: Lgr22 states the centralt innehåll once for åk 1-3) a new lesson cites Lgr22 lines of its
 *       subject (`cites: { lgr22: [...] }`), the förskoleklass only lines of F, åk 1-3 only lines of 1-3; every line the
 *       subject owns is cited in its band, or stands in a grade's notCovered ({ code, why }) with a reason
 *
 *   node scripts/units/year/check-design.js --loc=en [--subject=math] [--file=<path>] [--poison]
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..', '..');
const arg = (k, d) => { const a = process.argv.find((x) => x.startsWith('--' + k + '=')); return a ? a.split('=').slice(1).join('=') : d; };
const loc = arg('loc', 'en'), subject = arg('subject', 'math');
const file = arg('file', path.join(__dirname, 'design.' + loc + '.' + subject + '.json'));
const readJson = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const C = path.join(REPO, 'frontend', 'content');
const AREA = { science: ['science'], social: ['social'], health: ['health', 'sel'], thinking: ['thinking'] };
const CHILDREN = { en: /^Children\b/, de: /^Die Kinder\b/, sv: /^Eleverna\b/ };
const MATH_FRAMEWORKS = { de: ['kmk-mathematik'], sv: ['lgr22-matematik', 'lgr22-forskoleklass'] };
// (Stage F, 2026-11-29) the literacy frameworks of a band curriculum: German KMK Deutsch (Klasse 1 to 4), Swedish Lgr22
// svenska (åk 1-3) and the language area of förskoleklass (F.1 Språk och kommunikation)
const LITERACY_FRAMEWORKS = { de: ['kmk-deutsch'], sv: ['lgr22-svenska', 'lgr22-forskoleklass'] };
const FRAMEWORKS_OF = (s) => (s === 'literacy' ? LITERACY_FRAMEWORKS : MATH_FRAMEWORKS);
// (2026-12-08) German Sachunterricht has no national standards (the KMK set none, and the GDSU Perspektivrahmen is a
// framework without an official text we can cite), so a design cites the lines of the three Länder curricula in the
// registry: NRW (de-nw), Bayern LehrplanPLUS HSU (de-by) and Sachsen (de-sn). A new lesson names them in `cites`
// ({ nw: [...], by: [...], sn: [...] }) and its `standard` is one of them. D10 is the coverage gate (see run()).
const SU_LANDER = { nw: ['de-nw', 'lp-nrw-sachunterricht'], by: ['de-by', 'lpplus-hsu'], sn: ['de-sn', 'lp-sn-sachunterricht'] };
const isSU = () => loc === 'de' && subject === 'sachunterricht';
// the band a Klasse may cite: Klasse 1 and 2 the lines of 1-2; Klasse 3 those of 1-2 (review), 3-4 (NRW, Bayern) or 3
// (Sachsen); a line of Klasse 4 alone is never cited
const SU_FITS = { 1: ['1-2'], 2: ['1-2'], 3: ['1-2', '3-4', '3'] };
// (2026-12-09) Swedish NO and SO: two subjects as Swedish schools timetable them. Lgr22 states the centralt innehåll
// once for åk 1-3: NO = biologi, fysik och kemi (lgr22-no) with teknik (lgr22-teknik, taught inside NO in åk 1-3);
// SO = geografi, historia, religionskunskap och samhällskunskap (lgr22-so). The förskoleklass (grade K) cites the lines
// of del 3 its NO or SO themes teach: area F.4 Natur, teknik och samhälle, and for NO two lines of F.5 (F.5.3 säkerhet
// och hänsyn i naturmiljöer, F.5.4 kost, sömn och fysisk aktivitet). A new lesson names its lines in `cites`
// ({ lgr22: [...] }) and its `standard` is one of them; K cites only F lines, åk 1-3 only lines of the band 1-3.
// D11 is the coverage gate (see run()): every line a subject owns is cited, or stands in notCovered ({ code, why }).
const NOSO = {
  no: { fw: ['lgr22-no', 'lgr22-teknik'], fOwn: ['F.4.1', 'F.4.7', 'F.4.8', 'F.4.9', 'F.4.10', 'F.4.11', 'F.5.3', 'F.5.4'], fMay: [] },
  so: { fw: ['lgr22-so'], fOwn: ['F.4.2', 'F.4.3', 'F.4.4', 'F.4.5', 'F.4.6'], fMay: ['F.4.1', 'F.4.11'] },
};
const isNOSO = () => loc === 'sv' && !!NOSO[subject];
// a line of förskoleklass counts for literacy only under F.1, for mathematics only under F.3 (the other areas are
// science, art and play)
const F_AREA = { literacy: 'F.1', math: 'F.3' };

function load() {
  const unitsFile = readJson(path.join(C, 'units', 'units.' + loc + '.json'));
  const pts = readJson(path.join(C, 'teaching-graph', 'points.json'));
  const pointList = Array.isArray(pts) ? pts : (pts.points || Object.values(pts));
  const fw = readJson(path.join(C, 'curricula', loc, 'framework.json'));
  // the standards of the framework by their own codes (a node's id); a domain or a cluster ("1.OA", "1.OA.A") is no
  // standard a lesson can teach. A curriculum without codes (German, Swedish): the id of a line of the curriculum, or
  // the heading of the area a live lesson already stands under.
  // (Sachunterricht) the standard lines of the three Länder, below Klasse 4
  const suLines = {};
  if (isSU()) for (const [land, [reg, f]] of Object.entries(SU_LANDER)) {
    const lf = readJson(path.join(C, 'curricula', reg, 'framework.json'));
    suLines[land] = new Map(lf.nodes.filter((n) => n.f === f && n.kind === 'standard' && !/^4/.test(String(n.grade))).map((n) => [String(n.id), String(n.grade)]));
    if (suLines[land].size < 20) throw new Error('the Sachunterricht curriculum of ' + reg + ' gave only ' + suLines[land].size + ' lines: D10 would measure nothing');
  }
  // (NO/SO) the lines a subject owns: its 1-3 content lines (grade '1-3'), and its förskoleklass lines (grade 'F');
  // the lines it may also cite (fMay) are codes but need no coverage
  const nosoLines = new Map();
  if (isNOSO()) {
    const S = NOSO[subject];
    for (const n of fw.nodes) if (S.fw.includes(n.f) && n.kind === 'content' && String(n.grade) === '1-3') nosoLines.set(String(n.id), '1-3');
    for (const id of S.fOwn) { if (!fw.nodes.some((n) => n.id === id && n.f === 'lgr22-forskoleklass')) throw new Error('the förskoleklass line ' + id + ' is not in the sv registry'); nosoLines.set(id, 'F'); }
    if ([...nosoLines.values()].filter((b) => b === '1-3').length < 13) throw new Error('the ' + subject + ' curriculum of sv gave only ' + nosoLines.size + ' lines: D11 would measure nothing');
  }
  const nosoMay = isNOSO() ? new Set(NOSO[subject].fMay) : new Set();
  const codes = isNOSO() ? new Set([...nosoLines.keys(), ...nosoMay]) : isSU() ? new Set(Object.values(suLines).flatMap((m) => [...m.keys()])) : loc === 'en'
    ? new Set(fw.nodes.map((n) => String(n.id)).filter((id) => /^(K|\d)\.[A-Z]+\.[A-Z]\.\d+(\.[a-z])?$/.test(id) || /^(RL|RI|RF|W|SL|L)\.(K|\d)\.\d+(\.[a-z])?$/.test(id) || /^(K|\d)-(PS|LS|ESS)\d-\d+$/.test(id) || /^(K-2|3-5)-ETS1-\d+$/.test(id) || /^D2\.(Civ|Eco|Geo|His)\.\d+\.(K-2|3-5)$/.test(id) || /^NHES\.\d+\.(2|5)\.\d+$/.test(id)))   // (2026-11-15: the English language arts codes name the strand first: RF.1.3.c; 2026-11-23: NGSS performance expectations, K-PS2-1, K-2-ETS1-1)
    : new Set([...fw.nodes.filter((n) => (FRAMEWORKS_OF(subject)[loc] || []).includes(n.f) && (n.kind === 'standard' || n.kind === 'content')).map((n) => String(n.id)), ...unitsFile.units.flatMap((u) => u.lessons.flatMap((l) => l.standards.map((x) => x.title).filter(Boolean)))]);
  if (codes.size < (isNOSO() ? 20 : 50)) throw new Error('the framework of ' + loc + ' gave only ' + codes.size + ' standard codes: the design cannot be checked against it');
  const src = fs.readFileSync(path.join(REPO, 'frontend', 'lib', 'manipulatives.ts'), 'utf8');
  const tools = new Set(); const re = /id:\s*"([a-z0-9-]+)"/g; let m;
  while ((m = re.exec(src))) { const b = /title:\s*\{([\s\S]*?)\}/.exec(src.slice(m.index, m.index + 4000)); if (!b) continue; const t = new RegExp('\\b' + loc + ':\\s*"([^"]+)"').exec(b[1]) || /\ben:\s*"([^"]+)"/.exec(b[1]); if (t) tools.add(t[1]); }
  const design = readJson(file);
  const answersFile = path.join(__dirname, 'answers.' + loc + '.json');
  // the pacing: the design's own where the teacher of the country ruled it there, else the rulings file of the language
  const pacing = design.pacing || (fs.existsSync(answersFile) ? readJson(answersFile).pacing : null);
  if (!pacing || !pacing.teachingWeeks) throw new Error('no pacing for ' + loc + ': neither in the design nor in ' + path.relative(REPO, answersFile));
  const assetsFile = path.join(C, 'teaching-graph', 'assets', loc + '.json');
  const assets = fs.existsSync(assetsFile) ? readJson(assetsFile) : null;
  const published = (p) => !assets || !assets.types || (p.types || []).some((t) => assets.types[t] && assets.types[t].p.some(Boolean));
  // (Stage D) a content area: the NGSS performance expectations of each grade (science), the points of the area
  // (Stage D) the K-2 band of a banded framework: every indicator is taught somewhere in Kindergarten to Grade 2, or named
  const band = subject === 'social' ? fw.nodes.filter((n) => n.f === 'c3' && n.kind === 'standard' && n.grade === 'K-2').map((n) => String(n.id))
    : subject === 'health' ? fw.nodes.filter((n) => n.f === 'nhes' && n.kind === 'standard' && n.grade === 'P-2').map((n) => String(n.id)) : [];
  const pes = subject === 'science' ? fw.nodes.filter((n) => n.f === 'ngss' && n.kind === 'standard').map((n) => ({ id: String(n.id), grade: String(n.grade) })) : [];
  // (Stage F) D9: the lines of a band curriculum (German, Swedish literacy) that no live lesson teaches, read as
  // dump-for-order.js reads them (a line is taught when a point of a live lesson has a "teaches" row to it); a band
  // above the grades we teach (4-6) is not ours, and förskoleklass counts only in its language area
  let bandLines = [];
  if (loc !== 'en' && subject === 'literacy') {
    const cw = readJson(path.join(C, 'curricula', loc, 'crosswalk.json')).points;
    const liveTaught = new Set(unitsFile.units.filter((u) => u.status === 'live').flatMap((u) => u.lessons.map((l) => l.point)));
    const taughtLine = new Set();
    for (const [pid, v] of Object.entries(cw)) for (const r of (v.rows || [])) if (r.rel === 'teaches' && liveTaught.has(pid)) taughtLine.add(r.id);
    const byId = new Map(fw.nodes.map((n) => [n.id, n]));
    const under = (n, top) => { let p = n; while (p) { if (p.id === top) return true; p = byId.get(p.parent); } return false; };
    const allBand = fw.nodes.filter((n) => (LITERACY_FRAMEWORKS[loc] || []).includes(n.f) && (n.kind === 'standard' || n.kind === 'content') && !/^[4-9]/.test(String(n.grade))
      && (n.f !== 'lgr22-forskoleklass' || under(n, F_AREA.literacy))).map((n) => String(n.id));
    // 2026-11-30: the guard counts the band READ, not the lines still untaught. Untaught lines shrink to zero as the
    // year's lessons go live (sv after F-4 of förskoleklass and åk 1: 6), and that is the goal, not a vacuous read.
    if (allBand.length < 10) throw new Error('the band curriculum of ' + loc + ' literacy gave only ' + allBand.length + ' lines: D9 would measure nothing');
    bandLines = allBand.filter((id) => !taughtLine.has(id));
  }
  return { unitsFile, pointList, codes, tools, pacing, design, published, pes, band, bandLines, suLines, nosoLines, nosoMay, yearWeeks: pacing.yearWeeks || 36 };
}

function run(d) {
  const fails = []; const fail = (g, t) => fails.push(g + '  ' + t);
  const live = d.unitsFile.units.filter((u) => u.status === 'live' && u.subject === subject);
  const taught = new Set(d.unitsFile.units.filter((u) => u.status === 'live').flatMap((u) => u.lessons.map((l) => l.point)));
  const allIds = new Set(d.unitsFile.units.map((u) => u.id));
  const pageTitles = new Set(d.unitsFile.units.flatMap((u) => u.lessons.flatMap((l) => l.paper.map((p) => p.title))));
  for (const grade of Object.keys(d.pacing.teachingWeeks)) {
    const g = d.design[grade]; const w = 'grade ' + grade;
    if (!g) { fail('D1', w + ': not in the design'); continue; }
    const mine = live.filter((u) => String(u.grade) === grade);
    // a lesson of today is named by its KEY (its id, or its teaching point): its number in the unit moves as the
    // designed lessons are placed, its key does not
    const have = new Map(); for (const u of mine) for (const l of u.lessons) have.set(l.id || l.point, l);
    const seen = new Map(); const titles = new Map(); let days = 0;
    const leftOut = (g.leftOut || []).map((x) => String(x.what));
    const leftKeys = new Set((g.leftOut || []).map((x) => x.lesson).filter(Boolean));
    if (!Array.isArray(g.units) || !g.units.length) { fail('D1', w + ': no units'); continue; }
    const unitIds = new Set();
    for (const u of g.units) {
      const uw = w + ' unit ' + u.id;
      if (!u.id || !u.title) fail('D5', uw + ': id or title missing');
      if (unitIds.has(u.id)) fail('D5', uw + ': the unit stands twice'); unitIds.add(u.id);
      const isNew = /^new:/.test(u.id || '');
      if (isNew) { if (!/^new:[a-z0-9]+(?:-[a-z0-9]+)*$/.test(u.id)) fail('D5', uw + ': not a kebab id'); }
      else if (!mine.some((x) => x.id === u.id)) fail('D5', uw + ': no live ' + subject + ' unit of this grade has that id');
      // a new unit that has been opened names the live unit it became
      if (u.opened != null && (!isNew || !mine.some((x) => x.id === u.opened))) fail('D5', uw + ': opened as "' + u.opened + '", which is no live ' + subject + ' unit of this grade');
      if ((u.lessons || []).length < 4) { fail('D5', uw + ': a unit of ' + (u.lessons || []).length + ' lessons (a unit has at least 4, or it cannot be published)'); if (!(u.lessons || []).length) continue; }
      days += 3;
      for (const [i, l] of u.lessons.entries()) {
        const lw = uw + ' lesson ' + (i + 1);
        if (l.existing) {
          const x = have.get(l.existing);
          if (!x) { fail('D1', lw + ': "' + l.existing + '" is no live lesson of this grade'); continue; }
          if (seen.has(l.existing)) fail('D1', lw + ': ' + l.existing + ' stands twice'); seen.set(l.existing, true);
          days += x.days || 2;
          const t = x.title.toLowerCase(); if (titles.has(t)) fail('D5', lw + ': the title "' + x.title + '" stands twice'); titles.set(t, true);
          continue;
        }
        if (!l.new) { fail('D3', lw + ': neither existing nor new'); continue; }
        // a new lesson that has been written and placed in a unit names the live lesson it became; it still counts
        // with the days the design gave it
        if (l.placed != null) { if (!have.has(l.placed)) fail('D1', lw + ' "' + l.title + '": placed as "' + l.placed + '", which is no live lesson of this grade'); else if (seen.has(l.placed)) fail('D1', lw + ': ' + l.placed + ' stands twice'); seen.set(l.placed, true); }
        if (!l.title || l.title.length < 4) fail('D3', lw + ': no title');
        else { const t = l.title.toLowerCase(); if (titles.has(t)) fail('D5', lw + ': the title "' + l.title + '" stands twice'); titles.set(t, true); }
        if (!(CHILDREN[loc] || CHILDREN.en).test(l.objective || '') || (l.objective || '').length < 40) fail('D3', lw + ' "' + l.title + '": the objective does not start with the children (' + (CHILDREN[loc] || CHILDREN.en).source + ') or is too short to say what they do');
        if (!d.codes.has(l.standard)) fail('D3', lw + ' "' + l.title + '": ' + l.standard + ' is no code of the framework');
        else if (loc === 'en') { const banded = /^NHES\./.test(l.standard) || /^D2\./.test(l.standard); const cg = banded ? null : (/^(K|\d)\./.exec(l.standard) || /^[A-Z]+\.(K|\d)\./.exec(l.standard) || /^(K|\d)-/.exec(l.standard)); const order = ['K', '1', '2', '3', '4', '5']; if (cg && order.indexOf(cg[1]) > order.indexOf(grade)) fail('D3', lw + ' "' + l.title + '": ' + l.standard + ' is a standard of a later grade'); if ((/\.3-5$/.test(l.standard) || /^NHES\.\d+\.5\./.test(l.standard)) && ['K', '1', '2'].includes(grade)) fail('D3', lw + ' "' + l.title + '": ' + l.standard + ' is an indicator of the grades 3-5 band'); }
        // (Sachunterricht) every cited line is a line of that Land in a band the Klasse may teach, and the standard is
        // one of the cited lines
        if (isSU()) {
          const cites = l.cites || {}; let n = 0;
          for (const [land, ids] of Object.entries(cites)) {
            if (!d.suLines[land]) { fail('D3', lw + ' "' + l.title + '": cites "' + land + '", which is no Land of the design (nw, by, sn)'); continue; }
            for (const id of ids || []) { n++; const band = d.suLines[land].get(id); if (!band) fail('D3', lw + ' "' + l.title + '": ' + id + ' is no line of the ' + land + ' Sachunterricht curriculum below Klasse 4'); else if (!(SU_FITS[grade] || []).includes(band)) fail('D3', lw + ' "' + l.title + '": ' + id + ' is a line of ' + band + ', not for Klasse ' + grade); }
          }
          if (!n) fail('D3', lw + ' "' + l.title + '": cites no line of a Land curriculum');
          if (!Object.values(cites).some((ids) => (ids || []).includes(l.standard))) fail('D3', lw + ' "' + l.title + '": its standard ' + l.standard + ' is none of the lines it cites');
        }
        // (NO/SO) every cited line is a line of the subject in the band of the grade (K: förskoleklass; åk 1-3: 1-3), and
        // the standard is one of the cited lines
        if (isNOSO()) {
          const cites = l.cites || {}; const ids = Array.isArray(cites.lgr22) ? cites.lgr22 : [];
          for (const k of Object.keys(cites)) if (k !== 'lgr22') fail('D3', lw + ' "' + l.title + '": cites "' + k + '", which is no curriculum of the design (lgr22)');
          if (!ids.length) fail('D3', lw + ' "' + l.title + '": cites no line of Lgr22');
          for (const id of ids) {
            const band = d.nosoLines.get(id) || (d.nosoMay.has(id) ? 'F' : null);
            if (!band) fail('D3', lw + ' "' + l.title + '": ' + id + ' is no Lgr22 line of ' + subject.toUpperCase() + ' for åk 1-3 or the förskoleklass');
            else if ((grade === 'K') !== (band === 'F')) fail('D3', lw + ' "' + l.title + '": ' + id + ' is a line of ' + (band === 'F' ? 'the förskoleklass' : 'åk 1-3') + ', not for grade ' + grade);
          }
          if (!ids.includes(l.standard)) fail('D3', lw + ' "' + l.title + '": its standard ' + l.standard + ' is none of the lines it cites');
        }
        if (![2, 3].includes(l.days) || (grade === 'K' && l.days !== 2)) fail('D3', lw + ' "' + l.title + '": ' + l.days + ' days');
        days += [2, 3].includes(l.days) ? l.days : 2;
        if (l.tool != null && !d.tools.has(l.tool)) fail('D4', lw + ' "' + l.title + '": the site has no tool named "' + l.tool + '"');
        const s = String(l.source || '');
        if (s.startsWith('point:')) { const p = d.pointList.find((x) => x.id === s.slice(6)); if (!p) fail('D4', lw + ' "' + l.title + '": ' + s + ' is no teaching point'); else if (taught.has(p.id) && l.placed == null) fail('D4', lw + ' "' + l.title + '": ' + s + ' is taught by a live lesson already'); else if (!d.published(p)) fail('D4', lw + ' "' + l.title + '": ' + s + ' has no published page in this language (it is a new page to make, not ready material)'); }
        else if (s.startsWith('reuse:')) { if (!pageTitles.has(s.slice(6))) fail('D4', lw + ' "' + l.title + '": no live lesson hands out a page named "' + s.slice(6) + '"'); }
        else if (s === 'new' || s === 'teacher-led') { if (!l.page || l.page.length < 60) fail('D3', lw + ' "' + l.title + '": a ' + s + ' lesson must describe its page or routine (at least 60 characters)'); }
        else fail('D3', lw + ' "' + l.title + '": source "' + s + '"');
      }
    }
    // (Stage D) D7: every NGSS performance expectation of the grade is the standard of a lesson of the grade, or stands in
    // notCovered with a reason. D8: every point of the area in this grade that stands in no unit is the source of a lesson
    // of the grade, or stands in leftOut (a point judged out of scope by the content graph is not asked for)
    if (AREA[subject]) {
      const stds = new Set(g.units.flatMap((u) => (u.lessons || []).map((l) => l.standard)));
      const notCovered = new Map((g.notCovered || []).map((x) => [x.code, x.why]));
      for (const pe of d.pes.filter((x) => x.grade === grade)) if (!stds.has(pe.id) && !(notCovered.get(pe.id) || '').trim()) fail('D7', w + ': ' + pe.id + ' is the standard of no lesson and is not in notCovered with a reason');
      for (const [code] of notCovered) if (!d.pes.some((x) => x.id === code) && !(d.band || []).includes(code)) fail('D7', w + ': notCovered names ' + code + ', which is no performance expectation');
      const sources = new Set(g.units.flatMap((u) => (u.lessons || []).map((l) => String(l.source || ''))));
      for (const pt of d.pointList.filter((x) => x.grade === grade && AREA[subject].includes(x.subject) && x.verdict !== 'out-of-scope' && !taught.has(x.id))) if (!sources.has('point:' + pt.id) && !leftOut.includes(pt.id)) fail('D8', w + ': the point ' + pt.id + ' is the source of no lesson and is not in leftOut');
    }
    for (const [key, x] of have) if (!seen.has(key) && !leftKeys.has(key) && !leftOut.some((t) => t.includes(key) || t.toLowerCase().includes(x.title.toLowerCase()))) fail('D1', w + ': the live lesson ' + key + ' "' + x.title + '" is neither in the design nor in leftOut');
    // class days = teaching weeks × the sessions of mathematics in a week (5; the Swedish förskoleklass has 3)
    const total = d.pacing.teachingWeeks[grade] * ((d.pacing.daysPerWeek || {})[grade] || 5);
    if (days < Math.ceil(total * 0.95) || days > total) fail('D2', w + ': ' + days + ' class days counted; the year has ' + total + ' (95% to 100%: ' + Math.ceil(total * 0.95) + ' to ' + total + ')');
    if (g.totalDays !== days) fail('D2', w + ': the design says ' + g.totalDays + ' days, the recount is ' + days);
    // D6
    const used = new Set(); let nonTeaching = 0;
    for (const n of g.nonTeachingWeeks || []) {
      const m = /^(\d+)(?:-(\d+))?$/.exec(String(n.weeks || ''));
      if (!m || !n.what) { fail('D6', w + ': non-teaching weeks "' + n.weeks + '"'); continue; }
      for (let k = +m[1]; k <= +(m[2] || m[1]); k++) { if (k < 1 || k > d.yearWeeks) fail('D6', w + ': week ' + k + ' is outside the year'); if (used.has(k)) fail('D6', w + ': week ' + k + ' is named twice'); used.add(k); nonTeaching++; }
    }
    if (nonTeaching + d.pacing.teachingWeeks[grade] !== d.yearWeeks) fail('D6', w + ': ' + nonTeaching + ' non-teaching weeks and ' + d.pacing.teachingWeeks[grade] + ' teaching weeks do not make ' + d.yearWeeks);
  }
  // D7 (a banded framework): every K-2 indicator is the standard of a lesson of Kindergarten, Grade 1 or Grade 2, or stands in
  // the notCovered of one of those grades with a reason
  if (d.band && d.band.length) {
    const early = ['K', '1', '2'].map((k) => d.design[k]).filter(Boolean);
    const stds = new Set(early.flatMap((g) => (g.units || []).flatMap((u) => (u.lessons || []).map((l) => l.standard))));
    const named = new Set(early.flatMap((g) => (g.notCovered || []).filter((x) => String(x.why || '').trim()).map((x) => x.code)));
    for (const id of d.band) if (!stds.has(id) && !named.has(id)) fail('D7', 'band K-2: ' + id + ' is the standard of no lesson of K to Grade 2 and is not in notCovered with a reason');
  }
  // D9 (Stage F, a band curriculum for literacy): every line no live lesson teaches is the standard of a new lesson of
  // some grade, or stands in the notCovered of a grade with a reason; notCovered names only lines of the band
  if (d.bandLines && d.bandLines.length) {
    const all = gradesOf(d.design);
    const stds = new Set(all.flatMap((g) => (g.units || []).flatMap((u) => (u.lessons || []).map((l) => l.standard))));
    const named = new Set(all.flatMap((g) => (g.notCovered || []).filter((x) => String(x.why || '').trim().length >= 10).map((x) => x.code)));
    for (const id of d.bandLines) if (!stds.has(id) && !named.has(id)) fail('D9', 'band: ' + id + ' is the standard of no lesson and is not in notCovered with a reason');
    const known = new Set(d.bandLines);
    for (const g of all) for (const x of (g.notCovered || [])) if (!known.has(x.code)) fail('D9', 'notCovered names ' + x.code + ', which is no untaught line of the band curriculum');
  }
  // D10 (Sachunterricht): per Land, every line of 1-2 is cited by a lesson of Klasse 1 or 2, every line of 3-4 (NRW,
  // Bayern) or 3 (Sachsen) by a lesson of Klasse 3, or the line stands in the notCovered of such a Klasse with a reason;
  // notCovered names only lines of a Land in a band of its Klasse
  if (isSU()) {
    const lessonsOf = (gs) => gs.map((k) => d.design[k]).filter(Boolean).flatMap((g) => (g.units || []).flatMap((u) => u.lessons || []));
    const named = (gs) => new Set(gs.map((k) => d.design[k]).filter(Boolean).flatMap((g) => (g.notCovered || []).filter((x) => String(x.why || '').trim().length >= 10).map((x) => x.land + ':' + x.code)));
    const groups = [[['1', '2'], ['1-2']], [['3'], ['3-4', '3']]];
    for (const [gs, bands] of groups) {
      const cited = new Set(lessonsOf(gs).flatMap((l) => Object.entries(l.cites || {}).flatMap(([land, ids]) => (ids || []).map((id) => land + ':' + id))));
      const nc = named(gs);
      for (const [land, lines] of Object.entries(d.suLines)) for (const [id, band] of lines) if (bands.includes(band) && !cited.has(land + ':' + id) && !nc.has(land + ':' + id)) fail('D10', 'Klasse ' + gs.join('/') + ': ' + land + ' ' + id + ' (' + band + ') is cited by no lesson and is not in notCovered with a reason');
    }
    for (const k of ['1', '2', '3']) for (const x of ((d.design[k] || {}).notCovered || [])) { const band = d.suLines[x.land] && d.suLines[x.land].get(x.code); if (!band || !(SU_FITS[k] || []).includes(band) || (k === '3' && band === '1-2')) fail('D10', 'Klasse ' + k + ': notCovered names ' + x.land + ' ' + x.code + ', which is no line of that Land for this Klasse'); }
  }
  // D11 (Swedish NO/SO): every line the subject owns is cited by a lesson of its band (F: the förskoleklass; 1-3: åk 1,
  // 2 or 3), or stands in the notCovered of such a grade with a reason; notCovered names only owned lines of its band
  if (isNOSO()) {
    const bandOf = (k) => (k === 'K' ? 'F' : '1-3');
    const cited = new Set(); const named = new Set();
    for (const [k, g] of Object.entries(d.design).filter(([x]) => x !== 'pacing')) {
      for (const u of g.units || []) for (const l of u.lessons || []) for (const id of ((l.cites || {}).lgr22 || [])) cited.add(bandOf(k) + ':' + id);
      for (const x of (g.notCovered || [])) {
        if (d.nosoLines.get(x.code) !== bandOf(k)) fail('D11', 'grade ' + k + ': notCovered names ' + x.code + ', which is no ' + subject.toUpperCase() + ' line of this grade\'s band');
        else if (String(x.why || '').trim().length >= 10) named.add(bandOf(k) + ':' + x.code);
      }
    }
    const grades = Object.keys(d.pacing.teachingWeeks);
    for (const [id, band] of d.nosoLines) {
      if (band === 'F' && !grades.includes('K')) continue;   // a design without förskoleklass owes no F line
      if (!cited.has(band + ':' + id) && !named.has(band + ':' + id)) fail('D11', (band === 'F' ? 'förskoleklass' : 'åk 1-3') + ': ' + id + ' is cited by no lesson and is not in notCovered with a reason');
    }
  }
  return fails;
}

const clone = (o) => JSON.parse(JSON.stringify(o));
const gradesOf = (design) => Object.entries(design).filter(([k]) => k !== 'pacing').map(([, v]) => v);
const firstNew = (d) => { for (const g of gradesOf(d.design)) for (const u of g.units || []) for (const l of u.lessons || []) if (l.new) return { g, u, l }; return null; };
const POISONS = [
  ['a live lesson dropped from the design', 'D1', (d) => { const g = gradesOf(d.design)[0]; const u = g.units.find((x) => x.lessons.some((l) => l.existing)); u.lessons.splice(u.lessons.findIndex((l) => l.existing), 1); g.totalDays -= 2; }],
  ['a live lesson placed twice', 'D1', (d) => { const g = gradesOf(d.design)[0]; const u = g.units.find((x) => x.lessons.some((l) => l.existing)); u.lessons.push(clone(u.lessons.find((l) => l.existing))); }],
  ['a year of too few days', 'D2', (d) => { const g = gradesOf(d.design)[0]; g.units = g.units.slice(0, Math.max(1, Math.min(2, g.units.length - 1))); }],
  ['a total the recount does not confirm', 'D2', (d) => { gradesOf(d.design)[0].totalDays += 1; }],
  ['a new lesson without what children do', 'D3', (d) => { firstNew(d).l.objective = 'Adding.'; }],
  ['a new lesson on a code that does not exist', 'D3', (d) => { firstNew(d).l.standard = 'K.ZZ.A.9'; }],
  ['a teaching point with no published page in the language', 'D4', (d) => { const p = d.pointList.find((x) => !new Set(d.unitsFile.units.flatMap((u) => u.lessons.map((l) => l.point))).has(x.id)); firstNew(d).l.source = 'point:' + p.id; d.published = () => false; }],
  ['a new page nobody described', 'D3', (d) => { for (const g of gradesOf(d.design)) for (const u of g.units) for (const l of u.lessons) if (l.new && l.source === 'new') { l.page = 'A page.'; return; } throw new Error('no new-page lesson to spoil'); }],
  ['a tool the site does not have', 'D4', (d) => { firstNew(d).l.tool = 'Magic Abacus'; }],
  ['a teaching point that does not exist', 'D4', (d) => { firstNew(d).l.source = 'point:K:nothing'; }],
  ['a unit of three lessons', 'D5', (d) => { const u = gradesOf(d.design)[0].units[0]; u.lessons.length = 3; }],
  ['two lessons with one title', 'D5', (d) => { const { u, l } = firstNew(d); const c = clone(l); u.lessons.push(c); }],
  ['a week that is not in the year', 'D6', (d) => { gradesOf(d.design)[0].nonTeachingWeeks[0].weeks = '99'; }],
];

// (Stage D) a content area has no live lesson yet: the two poisons of live lessons give way to two of its own
const gradeEntries = (d) => Object.entries(d.design).filter(([k]) => k !== 'pacing');
const AREA_POISONS = [
  ['a point of the area dropped from the design', 'D8', (d) => { for (const [, g] of gradeEntries(d)) { const all = g.units.flatMap((u) => u.lessons); for (const l of all) { const s = String(l.source || ''); if (s.startsWith('point:') && all.filter((x) => x.source === s).length === 1 && !(g.leftOut || []).some((x) => x.what === s.slice(6))) { l.source = 'new'; l.page = 'A recording page for this lesson: the child predicts, tests and draws what happened, at three levels of help.'; return; } } } throw new Error('no point lesson to spoil'); }],
  ['a performance expectation taught by no lesson', 'D7', (d) => { for (const [grade, g] of gradeEntries(d)) for (const u of g.units) for (const l of u.lessons) { const code = l.standard; const pe = d.pes.find((x) => x.id === code); if (pe && pe.grade === grade) { for (const u2 of g.units) for (const l2 of u2.lessons) if (l2.standard === code) l2.standard = null; g.notCovered = (g.notCovered || []).filter((x) => x.code !== code); return; } } throw new Error('no performance expectation to spoil'); }],
];
if (!fs.existsSync(file)) { console.error('no design at ' + path.relative(REPO, file)); process.exit(1); }
const d0BandLines = () => loc !== 'en' && subject === 'literacy';
if (process.argv.includes('--poison')) {
  const real = run(load()); let bad = real.length ? 1 : 0;
  if (real.length) console.log('FAIL  the real design does not pass: ' + real[0]);
  // science checks its performance expectations per grade; social studies and health their K-2 band
  const BAND_POISON = ['a K-2 indicator taught by no lesson', 'D7', (d) => { for (const k of ['K', '1', '2']) { const g = d.design[k]; if (!g) continue; for (const u of g.units) for (const l of u.lessons) if ((d.band || []).includes(l.standard)) { const code = l.standard; for (const kk of ['K', '1', '2']) { const gg = d.design[kk]; if (!gg) continue; for (const u2 of gg.units) for (const l2 of u2.lessons) if (l2.standard === code) l2.standard = null; gg.notCovered = (gg.notCovered || []).filter((x) => x.code !== code); } return; } } throw new Error('no band indicator to spoil'); }];
  // (Stage F) a band curriculum for literacy: D9 in both directions (a line nobody teaches, a notCovered of no line);
  // the real design is the control
  const LIT_BAND_POISONS = [
    ['a band line taught by no lesson and named nowhere', 'D9', (d) => { const all = gradesOf(d.design); const stds = new Set(all.flatMap((g) => g.units.flatMap((u) => u.lessons.map((l) => l.standard)))); const id = d.bandLines.find((x) => stds.has(x)); if (!id) throw new Error('no band line is a lesson standard'); for (const g of all) { for (const u of g.units) for (const l of u.lessons) if (l.standard === id) l.standard = [...d.codes].find((c) => !d.bandLines.includes(c)); g.notCovered = (g.notCovered || []).filter((x) => x.code !== id); } }],
    ['a notCovered that names no line of the band', 'D9', (d) => { const g = gradesOf(d.design)[0]; g.notCovered = (g.notCovered || []).concat([{ code: 'D.9.9.9', why: 'a line that does not exist in the band' }]); }],
  ];
  // (Sachunterricht) no live lesson yet: the poisons of new lessons, and D10 and the Länder citations in both directions
  const SU_POISONS = [
    ['a Länder line cited by no lesson and named nowhere', 'D10', (d) => { for (const k of ['1', '2']) for (const u of d.design[k].units) for (const l of u.lessons) for (const [land, ids] of Object.entries(l.cites || {})) for (const id of ids) { for (const kk of ['1', '2']) { for (const u2 of d.design[kk].units) for (const l2 of u2.lessons) if (l2.cites && l2.cites[land]) l2.cites[land] = l2.cites[land].filter((x) => x !== id); d.design[kk].notCovered = (d.design[kk].notCovered || []).filter((x) => !(x.land === land && x.code === id)); } return; } throw new Error('no cited line to spoil'); }],
    ['a notCovered that names no line of a Land', 'D10', (d) => { d.design['3'].notCovered = (d.design['3'].notCovered || []).concat([{ land: 'nw', code: 'SU.9.9.k9', why: 'a line that does not exist in the curriculum' }]); }],
    ['a Klasse 1 lesson that cites a line of Klasse 3-4', 'D3', (d) => { const k3 = [...d.suLines.nw].find(([, b]) => b === '3-4')[0]; const l = d.design['1'].units[0].lessons[0]; l.cites = Object.assign({}, l.cites, { nw: (l.cites.nw || []).concat([k3]) }); }],
    ['a cited line that is in no Land curriculum', 'D3', (d) => { const l = d.design['2'].units[0].lessons[0]; l.cites = Object.assign({}, l.cites, { by: (l.cites.by || []).concat(['HSU9/9.9.9.9']) }); }],
    ['a standard that the lesson does not cite', 'D3', (d) => { const l = d.design['1'].units[0].lessons[0]; const other = [...d.suLines.sn.keys()].find((id) => !Object.values(l.cites).some((ids) => ids.includes(id)) && d.suLines.sn.get(id) === '1-2'); l.standard = other; }],
  ];
  // (NO/SO) no live lesson yet: the poisons of new lessons, and D11 and the Lgr22 citations in both directions
  const spoilCite = (d, band) => { for (const [k, g] of gradeEntries(d)) { if ((k === 'K') !== (band === 'F')) continue; for (const u of g.units) for (const l of u.lessons) for (const id of ((l.cites || {}).lgr22 || [])) { if (d.nosoLines.get(id) !== band) continue; for (const [k2, g2] of gradeEntries(d)) { if ((k2 === 'K') !== (band === 'F')) continue; for (const u2 of g2.units) for (const l2 of u2.lessons) if (l2.cites && l2.cites.lgr22) { l2.cites.lgr22 = l2.cites.lgr22.filter((x) => x !== id); if (l2.standard === id) l2.cites.lgr22.push(l2.standard = [...d.nosoMay][0] || l2.cites.lgr22[0]); } g2.notCovered = (g2.notCovered || []).filter((x) => x.code !== id); } return; } } throw new Error('no cited line of ' + band + ' to spoil'); };
  const NOSO_POISONS = [
    ['an åk 1-3 line cited by no lesson and named nowhere', 'D11', (d) => spoilCite(d, '1-3')],
    ['a förskoleklass line cited by no lesson and named nowhere', 'D11', (d) => spoilCite(d, 'F')],
    ['a notCovered that names no line of the subject', 'D11', (d) => { d.design['3'].notCovered = (d.design['3'].notCovered || []).concat([{ code: 'XX.1-3.9.9', why: 'a line that does not exist in the curriculum' }]); }],
    ['an åk 1 lesson that cites a förskoleklass line', 'D3', (d) => { const l = d.design['1'].units[0].lessons[0]; l.cites = { lgr22: l.cites.lgr22.concat([[...d.nosoLines].find(([, b]) => b === 'F')[0]]) }; }],
    ['a förskoleklass lesson that cites an åk 1-3 line', 'D3', (d) => { const l = d.design.K.units[0].lessons[0]; l.cites = { lgr22: l.cites.lgr22.concat([[...d.nosoLines].find(([, b]) => b === '1-3')[0]]) }; }],
    ['a cited line of the other subject', 'D3', (d) => { const l = d.design['2'].units[0].lessons[0]; l.cites = { lgr22: l.cites.lgr22.concat([subject === 'no' ? 'SO.1-3.1.5' : 'NO.1-3.1.1']) }; }],
    ['a standard that the lesson does not cite', 'D3', (d) => { const l = d.design['1'].units[0].lessons[0]; l.standard = [...d.nosoLines].find(([id, b]) => b === '1-3' && !l.cites.lgr22.includes(id))[0]; }],
  ];
  const poisons = isNOSO() ? POISONS.slice(2).concat(NOSO_POISONS) : isSU() ? POISONS.slice(2).concat(SU_POISONS) : !AREA[subject] ? POISONS.concat(d0BandLines() ? LIT_BAND_POISONS : []) : POISONS.slice(2).concat(subject === 'science' ? AREA_POISONS : [AREA_POISONS[0], BAND_POISON]);
  for (const [name, gate, spoil] of poisons) { const d = load(); spoil(d); if (!run(d).some((f) => f.startsWith(gate))) { bad++; console.log('FAIL  poison not caught by ' + gate + ': ' + name); } }
  console.log(bad ? bad + ' poison problem(s)' : 'all ' + poisons.length + ' poisons caught, the real design passes');
  process.exit(bad ? 1 : 0);
}
const d = load(); const fails = run(d);
for (const f of fails) console.log('FAIL  ' + f);
if (!fails.length) {
  for (const [grade, g] of Object.entries(d.design).filter(([k]) => k !== 'pacing')) { const n = g.units.reduce((a, u) => a + u.lessons.filter((l) => l.new).length, 0), e = g.units.reduce((a, u) => a + u.lessons.filter((l) => l.existing).length, 0); console.log('grade ' + grade + ': ' + g.units.length + ' units, ' + e + ' lessons of today, ' + n + ' new, ' + g.totalDays + ' of ' + d.pacing.teachingWeeks[grade] * ((d.pacing.daysPerWeek || {})[grade] || 5) + ' class days'); }
  console.log('year design ' + loc + ' ' + subject + ': passes');
} else console.log(fails.length + ' problem(s)');
process.exit(fails.length ? 1 : 0);
