#!/usr/bin/env node
/**
 * The Mexican registry (Daily Teaching System, Part 2; Spanish on this site is Mexican Spanish): the Plan de Estudio
 * 2022 of the Secretaría de Educación Pública — the Programas Sintéticos of Fase 2 (preescolar), Fase 3 (1° and 2° de
 * primaria) and Fase 4 (3° and 4°): for each Campo formativo its Contenidos and, grade by grade, the Procesos de
 * desarrollo de aprendizaje. In force in the school year 2026-2027 (IN_FORCE below; the evidence: no acuerdo in the
 * Diario Oficial changed them up to 23 December 2026). The wording is read from the SEP's edition of June 2024 and
 * compared, line by line, with its newest edition ("Primera edición, 2025"): the same words.
 *
 *   node scripts/curricula/build-es.js            → frontend/content/curricula/es/framework.json (+ crosswalk.json when
 *                                                   crosswalk-authored.json exists)
 *   node scripts/curricula/build-es.js --check | --list
 *
 * The crosswalk = crosswalk-authored.json (the first reviewers, against primaria) + crosswalk-2026-authored.json
 * (28 December 2026: every point that was not yet read, and the goals no point had been laid beside; rows are only
 * added, a reviewed row is never changed).
 *
 * Nothing is written from memory: the wording is read from the SEP's own PDFs (fetched into out/curricula/es/). Each
 * Campo formativo has a table of three columns:
 *
 *   | Contenidos                         | Procesos … Primer grado          | Procesos … Segundo grado         |
 *   | Escritura de nombres en la lengua  | Escribe su nombre y lo compara … | Escribe su nombre y apellidos …  |
 *   | materna.                           | Identifica nombres más largos …  | Compara características de …     |
 *
 *   the Contenido                                  → node F3.LEN.1       (kind content, years 1-2)
 *   a Proceso de desarrollo de aprendizaje, 1°     → node F3.LEN.1.G1.2  (kind standard, year 1; the second of that cell)
 *
 * The programme numbers nothing: the ids are this registry's (fase, campo, the contenido's place, grade, the
 * process's place in its cell). LEN = Lenguajes, SPC = Saberes y Pensamiento Científico, ENS = Ética, Naturaleza y
 * Sociedades, HC = De lo Humano y lo Comunitario.
 *
 * The columns are told apart by where each word stands on the page (scripts/curricula/pdf-words.py, Python with
 * PyMuPDF); a process is a paragraph of its cell (the cells separate their processes by a blank line). Checks:
 * every campo of every fase holds contenidos; every contenido holds a process in at least one grade; every process
 * opens with a capital and ends as a sentence; the number of contenidos per campo is the one the programme's own
 * overview ("Panorama de los Contenidos") prints.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { REPO, ROOT, sha256, crosswalkFromAuthored, writeRegistry, fetchRaw } = require('./lib.js');
const REG = 'es';
const ACCESSED = '2026-11-11';
const DIR = path.join(REPO, 'out', 'curricula', REG);
const FASES = [
  { no: 2, grades: ['P1', 'P2', 'P3'], stage: '1°, 2° y 3° de preescolar', file: 'fase2.pdf', url: 'https://educacionbasica.sep.gob.mx/wp-content/uploads/2024/06/Programa_Sintetico_Fase-2.pdf' },
  { no: 3, grades: ['1', '2'], file: 'fase3.pdf', url: 'https://educacionbasica.sep.gob.mx/wp-content/uploads/2024/06/Programa_Sintetico_Fase_3.pdf' },
  { no: 4, grades: ['3', '4'], file: 'fase4.pdf', url: 'https://educacionbasica.sep.gob.mx/wp-content/uploads/2024/06/Programa_Sintetico_Fase_4.pdf' },
];
/** the acuerdos that hold in 2026-2027 and the newest edition of the three programmes, read as a second witness */
const CHECKED = '2026-12-28';
const EDITION = {
  2: { file: 'fase2-2025.pdf', url: 'https://educacionbasica.sep.gob.mx/wp-content/uploads/2025/Plan_y_programas_de_estudio_2025/WEB%20FASE%202-2025.pdf' },
  3: { file: 'fase3-2025.pdf', url: 'https://educacionbasica.sep.gob.mx/wp-content/uploads/2025/Plan_y_programas_de_estudio_2025/WEB%20FASE%203-2025.pdf' },
  4: { file: 'fase4-2025.pdf', url: 'https://educacionbasica.sep.gob.mx/wp-content/uploads/2025/Plan_y_programas_de_estudio_2025/WEB%20FASE%204-2025.pdf' },
};
const IN_FORCE = {
  years: '2026/27', checked: CHECKED,
  acuerdos: 'Plan de Estudio: Acuerdo 14/08/22 (DOF 19-08-2022), modified by Acuerdo 06/08/23 (DOF 15-08-2023); Programas Sintéticos, Fases 2 a 6: Acuerdo 08/08/23 (DOF 15-08-2023)',
  note: 'no acuerdo in the Diario Oficial de la Federación from 16-08-2023 to 23-12-2026 changes the plan or the programmes of preescolar and primaria',
};
const CAMPOS = [
  { code: 'LEN', name: 'Lenguajes', key: 'nem-lenguajes', subject: 'ela' },
  { code: 'SPC', name: 'Saberes y Pensamiento Científico', key: 'nem-saberes-y-pensamiento-cientifico', subject: 'math-science' },
  { code: 'ENS', name: 'Ética, Naturaleza y Sociedades', key: 'nem-etica-naturaleza-y-sociedades', subject: 'social' },
  { code: 'HC', name: 'De lo Humano y lo Comunitario', key: 'nem-de-lo-humano-y-lo-comunitario', subject: 'health' },
];
const GRADE_ROW = /^(?:Primer|Segundo|Tercer|Cuarto) grado(?: (?:Primer|Segundo|Tercer|Cuarto) grado)?$|^1° 2° 3°$/;
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z]/g, '');

function wordsOf(file) {
  const f = path.join(DIR, file.replace(/\.pdf$/, '.words.json'));
  let ok = fs.existsSync(f);
  if (ok) { const first = JSON.parse(fs.readFileSync(f, 'utf8')).pages.find((p) => p.words.length); ok = !!first && first.words[0].length >= 7; }
  if (!ok) require('child_process').execFileSync('python', ['-I', path.join(__dirname, 'pdf-words.py'), path.join(DIR, file), f], { stdio: 'ignore' });
  return JSON.parse(fs.readFileSync(f, 'utf8')).pages;
}
function rowsOf(words) {
  const rows = [];
  let row = null;
  for (const w of words.slice().sort((a, b) => a[1] - b[1] || a[0] - b[0])) {
    if (!row || Math.abs(w[1] - row.y) > 4) { row = { y: w[1], words: [] }; rows.push(row); }
    row.words.push(w);
  }
  for (const r of rows) { r.words.sort((a, b) => a[0] - b[0]); r.text = r.words.map((w) => w[4]).join(' '); }
  return rows;
}
/**
 * A word broken at a line end ("nom-" / "bres") is put together; the lines of a paragraph become one text. The
 * programmes also print real hyphens at a line end ("comparación-" / "contraste", "causa-" / "consecuencia"). The two
 * are told apart by the document's own words (VOCAB, every unbroken word of the PDFs): when the two pieces together
 * are a word the document prints elsewhere, the hyphen was a line break; when they are not, but each piece is such a
 * word, the hyphen is the text's own and stays.
 */
const VOCAB = new Set();
const LETTERS = 'a-záéíóúñüA-ZÁÉÍÓÚÑÜ';
function learn(pages) {
  const strip = new RegExp('[^' + LETTERS + '-]', 'g');
  for (const p of pages) for (const r of rowsOf(p.words)) r.words.forEach((w, i) => {
    const t = w[4].replace(strip, '').toLowerCase();
    if (!t) return;
    const initial = i === 0 || w[0] - r.words[i - 1][2] > 9;   // the first word of a line (of a column's line)
    const broken = t.endsWith('-');
    const parts = t.split('-').filter(Boolean);
    parts.forEach((part, k) => {
      if (broken && k === parts.length - 1) return;   // the beginning of a broken word
      if (k === 0 && initial) return;                 // may be the end of a broken word
      VOCAB.add(part);
    });
  });
}
const join = (lines) => lines.map((s) => s.trim()).join('\n')
  .replace(new RegExp('([' + LETTERS + ']+)-\\n([a-záéíóúñü]+)', 'g'), (m, a, b) => {
    if (VOCAB.has((a + b).toLowerCase())) return a + b;
    if (a.length >= 4 && b.length >= 4 && VOCAB.has(a.toLowerCase()) && VOCAB.has(b)) return a + '-' + b;
    return a + b;
  })
  // a word broken over a page WITHOUT its hyphen ("desa" / "rrollo"): the second piece is no word of the document
  // and the two together are one
  .replace(new RegExp('([' + LETTERS + ']+)\\n([a-záéíóúñü]+)', 'g'), (m, a, b) => (!VOCAB.has(b) && VOCAB.has((a + b).toLowerCase()) ? a + b : m))
  .replace(/\n/g, ' ').replace(/\s+/g, ' ')
  // a real hyphen at a line end whose second half is a number or a short word ("COVID-" / "19", "causa-" / "efecto"):
  // the text's own hyphen, no space after it
  .replace(/\b(COVID)- (?=\d)/g, '$1-').replace(/\b(causa)- (?=efecto)/g, '$1-').trim();

function parse(fase, pages) {
  const nodes = [], problems = [];
  learn(pages);
  let campo = null, inTables = false, contenido = null, cNo = 0;
  const N = fase.grades.length + 1;   // the contenidos column and one column per grade (two in primaria, three in preescolar)
  const last = new Array(N).fill(null);   // the paragraph each column is still writing, with the y of its last line
  const knownCols = {};   // where the columns stand on left pages and on right pages
  const counts = {};
  for (const p of pages) {
    const rows = rowsOf(p.words).filter((r) => r.y < p.height - 45);
    // the headings of the programme: a campo (18 pt), "Contenidos y Procesos … del Campo formativo" (14 pt) opens its tables
    const body = [], gradeRows = [];
    for (const r of rows) {
      const first = r.words[0];
      if (first[6] >= 17 && first[5]) { const c = CAMPOS.find((x) => norm(r.text) === norm(x.name)); campo = c || null; inTables = false; contenido = null; cNo = 0; last.fill(null); continue; }
      if (first[6] >= 13 && first[5]) { if (/^Contenidos y Procesos de desarrollo/.test(r.text)) inTables = !!campo; else if (!/^del Campo formativo/.test(r.text)) inTables = false; continue; }
      if (r.words.every((w) => w[5]) || GRADE_ROW.test(r.text)) { if (GRADE_ROW.test(r.text)) gradeRows.push(r.y); continue; }   // the table's own header (bold; in Fase 4 the line of the two grades is not)
      if (inTables && campo) body.push(r);
    }
    // every page repeats the table's header; what a page prints ABOVE it (a note to the teacher) is not in the table
    const header = rows.filter((r) => r.words.every((w) => w[5]) && /Procesos|Contenidos|grado/.test(r.text)).map((r) => r.y).concat(gradeRows);
    if (header.length) { const top = Math.max(...header); for (let i = body.length - 1; i >= 0; i--) if (body[i].y < top) body.splice(i, 1); }
    if (!body.length) continue;
    // where the columns begin on this page: the places where most line pieces start (counted in bins of 3 points)
    const starts = new Map();
    for (const r of body) r.words.forEach((w, i) => { if (i === 0 || w[0] - r.words[i - 1][2] > 9) { const k = Math.round(w[0] / 3) * 3; starts.set(k, (starts.get(k) || 0) + 1); } });
    let cols = [...starts].sort((a, b) => b[1] - a[1]).slice(0, N).map((x) => x[0]).sort((a, b) => a - b);
    // A page that holds little (the end of a table) does not show every column, or shows the indent of a list more
    // often than a column: the table stands at the same place as on the page before it of the same side (left or
    // right page), so that page's columns are used when this one's are not all there or do not agree with them.
    const known = knownCols[p.n % 2] || knownCols[(p.n + 1) % 2];
    const agrees = known && cols.length === N && cols.every((x, i) => Math.abs(x - known[i]) <= 8);
    if (cols.length === N && (!known || agrees)) knownCols[p.n % 2] = cols;
    else if (knownCols[p.n % 2]) cols = knownCols[p.n % 2];
    else if (cols.length < N && known) cols = known;
    if (cols.length < N) { problems.push('fase ' + fase.no + ' page ' + p.n + ': the ' + N + ' columns of the table were not found'); continue; }
    // a word stands in the last column that begins at or left of it; the beginnings are known to about 5 points
    const colOf = (x) => { let c = 0; for (let i = 1; i < N; i++) if (x >= cols[i] - 5) c = i; return c; };
    // every row gives a line piece per column; a contenido opens when the first column starts a new paragraph
    for (const r of body) {
      const placed = cols.map(() => []);
      for (const w of r.words) placed[colOf(w[0])].push(w);
      // One case the 5 points get wrong: a full line of the cell to the left whose LAST word ("y", "o", "de") ends up
      // just left of the next column's beginning and is taken for that column. It is known by standing a normal
      // word space after the left cell's last word (the gutter between two columns is far wider), left of where the
      // column really begins. The next column may print a line of its own on the same row: that line then begins
      // MORE than a word space after the stray word (where the column begins), which tells it from a column's own
      // first word followed by its second ("Valora su …").
      for (let c = 1; c < N; c++) {
        const head = placed[c][0], next = placed[c][1], left = placed[c - 1];
        if (head && head[0] < cols[c] - 0.8 && left.length && head[0] - left[left.length - 1][2] <= 4 && (!next || next[0] - head[2] > 3.5)) { left.push(head); placed[c].shift(); }
      }
      const pieces = placed.map((ws) => ws.map((w) => w[4]));
      for (let c = 0; c < N; c++) {
        if (!pieces[c].length) continue;
        const text = pieces[c].join(' ');
        const prev = last[c];
        const cont = prev && prev.page === p.n ? r.y - prev.y < 18 : prev && !/[.:;!?]$/.test(prev.node._lines[prev.node._lines.length - 1].trim()) && /^[a-záéíóúñü(]/.test(text);   // the same paragraph: the next line, or a sentence that runs on over the page
        // a process may hold a list of its own ("Expone sobre diversos temas, considerando:" / "-Planear su exposición …"):
        // what follows a colon, what opens with a dash or a small letter, and what follows a line that is not yet a
        // finished sentence still belongs to the process before it
        const prevLine = prev ? prev.node._lines[prev.node._lines.length - 1].trim() : '';
        const inner = c > 0 && prev && prev.node.parent === (contenido && contenido.id) && (/:$/.test(prevLine) || /^[-–•]/.test(text) || /^[a-záéíóúñü]/.test(text) || !/[.;!?)]$/.test(prevLine));
        if (cont || inner) { prev.node._lines.push(text); prev.y = r.y; prev.page = p.n; continue; }
        if (c === 0) {
          contenido = { id: 'F' + fase.no + '.' + campo.code + '.' + (++cNo), f: campo.key, kind: 'content', grade: fase.grades[0] + '-' + fase.grades[fase.grades.length - 1], parent: 'F' + fase.no + '.' + campo.code, text: '', _lines: [text] };
          nodes.push(contenido); counts[contenido.id] = new Array(N).fill(0);
          last[0] = { node: contenido, y: r.y, page: p.n };
          // a new contenido is a new row of the table: every grade's cell begins anew on this line, however close the
          // line stands to the last line of the row above (a process of the next contenido is no continuation)
          for (let k = 1; k < N; k++) last[k] = null;
        } else {
          if (!contenido) { problems.push('fase ' + fase.no + ' page ' + p.n + ': a process before any contenido: "' + text.slice(0, 50) + '"'); continue; }
          const node = { id: contenido.id + '.G' + fase.grades[c - 1] + '.' + (++counts[contenido.id][c]), f: campo.key, kind: 'standard', grade: fase.grades[c - 1], parent: contenido.id, text: '', _lines: [text] };
          nodes.push(node);
          last[c] = { node, y: r.y, page: p.n };
        }
      }
    }
  }
  for (const n of nodes) { n.text = join(n._lines); delete n._lines; }
  return { nodes, problems };
}

/**
 * The newest edition says the same: every line of it, letters and figures only, is a line of the registry, and the
 * other way round. (Its layout runs two processes of Fase 3 together, F3.HC.20: a line may be the join of several.)
 */
function sameWords(fase, mine, theirs, problems) {
  const bare = (s) => s.toLowerCase().replace(/[^a-záéíóúñü0-9]/g, '');
  const cells = (list) => { const m = new Map(); for (const n of list) { const k = n.kind === 'content' ? n.id : n.parent + '.G' + n.grade; m.set(k, (m.get(k) || '') + bare(n.text)); } return m; };
  const a = cells(mine), b = cells(theirs);
  for (const [k, v] of a) if (b.get(k) !== v) problems.push('fase ' + fase.no + ' ' + k + ': the edition of 2025 reads otherwise');
  for (const k of b.keys()) if (!a.has(k)) problems.push('fase ' + fase.no + ' ' + k + ': only in the edition of 2025');
  return a.size;
}

/**
 * The rows of crosswalk-2026-authored.json on top of the first crosswalk: { points: { id: { rows: [{ id, rel }], why } },
 * none: { id: reason } }. A row names one single goal (a process); a reviewed row stays as it is; a point the first
 * reviewers found no line for (they read primaria only) gets its rows here.
 */
const UNREAD = 'not yet read against this curriculum';
function addRows(file, rows, nodes, problems) {
  const count = { points: 0, teaches: 0, prepares: 0 };
  const f = path.join(ROOT, REG, file);
  if (!rows || !fs.existsSync(f)) return count;
  const goals = new Map(nodes.filter((n) => n.kind === 'standard').map((n) => [n.id, n]));
  const authored = JSON.parse(fs.readFileSync(f, 'utf8'));
  for (const [pid, a] of Object.entries(authored.points || {})) {
    const W = file + ': ' + pid, e = rows[pid], add = [];
    if (!e) { problems.push(W + ' is not a teaching point'); continue; }
    if (typeof a.why !== 'string' || a.why.trim().length < 18) problems.push(W + ' has no one-line `why`');
    if (!(a.rows || []).length) { problems.push(W + ' has no row'); continue; }
    for (const r of a.rows) {
      const n = goals.get(r.id);
      if (!n) { problems.push(W + ' names ' + r.id + ', which is not a single goal'); continue; }
      if (!['teaches', 'prepares'].includes(r.rel)) problems.push(W + ' → ' + r.id + ' has the relation "' + r.rel + '"');
      if (add.concat(e.rows || []).some((x) => x.id === r.id)) problems.push(W + ' names ' + r.id + ' twice');
      add.push({ id: r.id, rel: r.rel, grade: n.grade }); count[r.rel]++;
    }
    if (e.none) rows[pid] = { rows: add, by: e.by }; else e.rows = e.rows.concat(add);
    count.points++;
  }
  // the reason of a point that no goal asks for takes the place of "not yet read" only
  for (const [pid, why] of Object.entries(authored.none || {})) {
    if (!rows[pid]) problems.push(file + ': none: ' + pid + ' is not a teaching point');
    else if (rows[pid].none === UNREAD) rows[pid] = { ...rows[pid], none: why };
  }
  for (const [pid, e] of Object.entries(rows)) if (e.none === UNREAD) problems.push(pid + ' is not yet read against this curriculum');
  return count;
}

/** how many contenidos the programme's own overview prints for each campo (its table "Panorama de los Contenidos") */
function panorama(pages) {
  const out = {};
  let on = false;
  for (const p of pages) {
    const rows = rowsOf(p.words);
    if (rows.some((r) => r.words[0][6] >= 13 && /^Panorama de los Contenidos/.test(r.text))) on = true;
    else if (on && rows.some((r) => r.words[0][6] >= 17 && r.words[0][5])) { on = false; }
    if (!on) continue;
    out.pages = (out.pages || []).concat(p.n);
  }
  return out;
}

(async () => {
  const frameworks = [], nodes = [], problems = [];
  const perCampo = new Map(CAMPOS.map((c) => [c.key, { fases: [], hashes: [], urls: [], contents: 0, processes: 0 }]));
  for (const fase of FASES) {
    const buf = await fetchRaw(REG, fase.file, fase.url);
    const pages = wordsOf(fase.file);
    const title = pages[0].words.map((w) => w[4]).join(' ');
    if (!new RegExp('FASE ' + fase.no).test(title)) problems.push('fase ' + fase.no + ': the PDF\'s first page does not say FASE ' + fase.no + ' ("' + title.slice(0, 80) + '")');
    const r = parse(fase, pages);
    problems.push(...r.problems);
    for (const c of CAMPOS) {
      const area = { id: 'F' + fase.no + '.' + c.code, f: c.key, kind: 'area', grade: fase.grades[0] + '-' + fase.grades[fase.grades.length - 1], text: c.name + ' — Fase ' + fase.no + ' (' + (fase.stage || fase.grades.map((g) => g + '°').join(' y ') + ' de primaria') + ')' };
      const mine = r.nodes.filter((n) => n.f === c.key);
      const contents = mine.filter((n) => n.kind === 'content');
      if (contents.length < 3) problems.push('fase ' + fase.no + ' ' + c.name + ': ' + contents.length + ' contenidos read');
      for (const k of contents) if (!mine.some((n) => n.parent === k.id)) problems.push(k.id + ' ("' + k.text.slice(0, 50) + '"): no process read in any grade');
      nodes.push(area, ...mine);
      const pc = perCampo.get(c.key);
      pc.fases.push(fase.no); pc.hashes.push(sha256(buf)); pc.urls.push(fase.url); pc.contents += contents.length; pc.processes += mine.length - contents.length;
    }
    for (const n of r.nodes) {
      if (n.kind === 'standard' && !/^[A-ZÁÉÍÓÚÑ¿¡(]/.test(n.text)) problems.push(n.id + ': a process that does not open with a capital: "' + n.text.slice(0, 50) + '"');
      if (n.kind === 'standard' && !/[.!?)]$/.test(n.text)) problems.push(n.id + ': a process that does not end as a sentence: "…' + n.text.slice(-40) + '"');
      if (n.text.length < 8) problems.push(n.id + ': wording too short: "' + n.text + '"');
    }
  }
  // the newest edition is read after the three of 2024, so that its words change nothing in how those were put together
  const editionHash = [];
  let cellsSame = 0;
  for (const fase of FASES) {
    const e = EDITION[fase.no];
    editionHash.push(sha256(await fetchRaw(REG, e.file, e.url)));
    const again = parse(fase, wordsOf(e.file));
    problems.push(...again.problems.map((m) => 'edition 2025: ' + m));
    cellsSame += sameWords(fase, nodes.filter((n) => n.kind !== 'area' && n.id.startsWith('F' + fase.no + '.')), again.nodes, problems);
  }
  for (const c of CAMPOS) {
    const pc = perCampo.get(c.key);
    frameworks.push({ key: c.key, short: 'Plan de Estudio 2022', subject: c.subject, title: 'Programa Sintético, Campo formativo ' + c.name + ' (Fases 2, 3 y 4)', publisher: 'Secretaría de Educación Pública (México)', year: '2024', officialDocument: pc.urls.join(' '), readFrom: pc.urls.join(' '), accessed: ACCESSED, sha256: pc.hashes.join(' '),
      version: 'Plan de Estudio para la educación preescolar, primaria y secundaria 2022; Programas Sintéticos as published by the SEP in June 2024', band: 'Fase 2 = preescolar (P1, P2, P3), Fase 3 = 1° and 2° de primaria, Fase 4 = 3° and 4°; a contenido belongs to the fase, a process to one grade', ids: 'this registry\'s own (the programme numbers nothing): fase, campo, contenido, grade, process',
      citation: 'Secretaría de Educación Pública (2024). Programa Sintético de la Fase 2 (preescolar), de la Fase 3 y de la Fase 4 (primaria).', checkedAgainstPdf: pc.contents + ' contenidos and ' + pc.processes + ' procesos de desarrollo de aprendizaje read; every contenido holds a process; every process is a full sentence',
      inForce: IN_FORCE, newestEdition: { name: 'Programa Sintético, Primera edición, 2025', urls: FASES.map((f) => EDITION[f.no].url).join(' '), sha256: editionHash.join(' '), compared: 'the same words in every contenido and every grade\'s cell (' + CHECKED + ')' } });
  }
  const seen = new Set();
  for (const n of nodes) { if (seen.has(n.id)) problems.push('two nodes share the id ' + n.id); seen.add(n.id); }
  if (process.argv.includes('--list')) for (const n of nodes) console.log((n.kind === 'area' ? '' : n.kind === 'content' ? '  ' : '      ') + n.id + ' [' + n.grade + ']  ' + n.text);
  const cw = crosswalkFromAuthored(REG, nodes);
  problems.push(...cw.problems);
  const added = addRows('crosswalk-2026-authored.json', cw.rows, nodes, problems);
  for (const m of problems.slice(0, 60)) console.log('FAIL  ' + m);
  const framework = { $comment: 'GENERATED by scripts/curricula/build-es.js from the SEP\'s Programas Sintéticos named under `frameworks`. The wording of every node is the programme\'s own; it is stored for reference and is never shown to a visitor as a quotation. The ids are this registry\'s. Do not edit by hand.', locale: 'es', country: 'MX', frameworks, nodes };
  const crosswalk = cw.rows ? { $comment: 'GENERATED by scripts/curricula/build-es.js from crosswalk-authored.json (written from the official text by reviewers who teach primaria in Mexico) and crosswalk-2026-authored.json (every point and goal that had not been read, December 2026): every teaching point → the contenidos and processes it teaches, prepares or extends, with the grade of each.', locale: 'es', points: cw.rows } : null;
  let diff = 0;
  if (!problems.length) diff = writeRegistry(REG, framework, crosswalk, process.argv.includes('--check'));
  const by = {};
  for (const n of nodes) by[n.f + ' ' + n.kind] = (by[n.f + ' ' + n.kind] || 0) + 1;
  console.log('es framework: ' + nodes.length + ' nodes (' + Object.entries(by).map(([k, v]) => k + ' ' + v).join(', ') + ')');
  console.log('edition 2025: ' + cellsSame + ' contenidos and cells compared');
  const mapped = cw.rows ? Object.values(cw.rows).filter((e) => !e.none).length : 0;
  console.log(cw.rows ? 'es crosswalk: ' + mapped + ' points mapped, ' + (Object.keys(cw.rows).length - mapped) + ' with no counterpart (rows added in December 2026: ' + added.teaches + ' teaches, ' + added.prepares + ' prepares, on ' + added.points + ' points)' : 'es: no crosswalk yet');
  if (problems.length || diff) { console.log((problems.length + diff) + ' problem(s) (' + problems.length + ' found)'); process.exit(1); }
})().catch((e) => { console.error(e.stack || e.message); process.exit(1); });
void panorama;
