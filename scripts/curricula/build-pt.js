#!/usr/bin/env node
/**
 * The Brazilian registry (Daily Teaching System, Part 2): the Base Nacional Comum Curricular (BNCC) — the learning
 * objectives of the pré-escola (Educação Infantil, crianças pequenas) and the habilidades of the Ensino Fundamental,
 * anos iniciais (1º to 5º ano), for Língua Portuguesa, Matemática, Ciências, Geografia, História and Arte.
 * Since 28 December 2026 also: the crianças bem pequenas (EI02, 1 ano e 7 meses a 3 anos e 11 meses: our 3-year-olds),
 * Educação Física (listed, not owed), Ensino Religioso, and the BNCC Computação, the complement of 2022 (Resolução
 * CNE/CEB 1/2022, to be taught from 2026 on: Resolução CNE/CEB 2/2025, art. 36): EI03CO, EF01CO to EF05CO, and EF15CO,
 * the same content ordered for the stage 1º ao 5º ano as a whole. Left out: the babies (EI01, zero a 1 ano e 6 meses),
 * whom the site does not serve, and everything from the 6º ano on.
 * Arte is still the BNCC's: the Resolução CNE/CEB 5/2026 adds norms for its teaching, to be in place by the end of the
 * plan 2026-2036.
 *
 *   node scripts/curricula/build-pt.js            → frontend/content/curricula/pt/framework.json (+ crosswalk.json when
 *                                                   crosswalk-authored.json exists)
 *   node scripts/curricula/build-pt.js --check | --list
 *
 * Nothing is written from memory: the wording is read from the Ministry's own PDF of the BNCC (fetched into
 * out/curricula/pt/), that of Computação from its annex, in the copy the Internet Archive took of the BNCC's site. Every objective carries its official code in the document, and the code says where it belongs:
 *
 *   (EF01MA06) Construir fatos básicos da adição …    Ensino Fundamental, 1º ano, Matemática, the 6th   → node EF01MA06
 *   (EF15LP03) Localizar informações explícitas …     1º ao 5º ano, Língua Portuguesa                    → node EF15LP03
 *   (EI03ET07) Relacionar números às suas …           Educação Infantil, crianças pequenas (4 anos a 5 anos e 11
 *                                                      meses), campo "Espaços, tempos, quantidades, …"   → node EI03ET07
 *
 * The codes are the BNCC's own and are what Brazilian teachers write in their plans. A block of years in a code
 * (12 = 1º e 2º anos, 15 = 1º ao 5º, 35 = 3º ao 5º) is kept as the node's band.
 *
 * The PDF prints the objectives in tables of one or three columns. The builder reads every word with its place on
 * the page (scripts/curricula/pdf-words.py, Python with PyMuPDF): the wording of a code is what stands in its own
 * column below it, down to the next code. Checks: within each group the codes run 01, 02, 03 … without a gap; every
 * wording ends as a sentence; a code printed twice has the same wording both times; every wording stands in one piece,
 * right after its code, in a second reading of the PDF; no wording holds a trace of a broken line (FAULTS).
 *
 * The crosswalk = crosswalk-authored.json (the first reviewers) + crosswalk-2026-authored.json (every point they had
 * not read, and the rows to the documents added in December 2026).
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { REPO, ROOT, sha256, crosswalkFromAuthored, writeRegistry, fetchRaw } = require('./lib.js');
const REG = 'pt';
const ACCESSED = '2026-11-11';
const URL = 'https://cdn.mec.gov.br/basenacionalcomum.mec.gov.br/images/BNCC_EI_EF_110518_versaofinal_site.pdf';
const FILE = 'bncc.pdf';
const DIR = path.join(REPO, 'out', 'curricula', REG);
const CODE = /^\((E[FI]\d{2}[A-Z]{2}\d{2,3})\)[.,;:]?$/;
const WANTED = /^(?:EI0[23](?:EO|CG|TS|EF|ET)|EF(?:01|02|03|04|05|12|15|35)(?:LP|MA|CI|GE|HI|AR|EF|ER))\d{2}$/;
// Computação: published in 2022 as the annex of Parecer CNE/CEB 2/2022. The BNCC's site refuses programs, and its host answers with a
// picture code, so the file is read from the Internet Archive's copy of the site's own address (two copies of 2025 are the same file).
const CO_URL = 'https://basenacionalcomum.mec.gov.br/images/historico/anexo_parecer_cneceb_n_2_2022_bncc_computacao.pdf';
const CO_COPY = 'https://web.archive.org/web/20250518195405id_/' + CO_URL;
const CO_FILE = 'bncc-computacao.pdf';
const CO_WANTED = /^(?:EI03CO|EF(?:01|02|03|04|05|15)CO)\d{2,3}$/;
const CO_ACCESSED = '2026-12-28';
const FRAMEWORKS = {
  EI: { key: 'bncc-educacao-infantil', subject: 'preschool' }, LP: { key: 'bncc-lingua-portuguesa', subject: 'ela' }, MA: { key: 'bncc-matematica', subject: 'math' },
  CI: { key: 'bncc-ciencias', subject: 'science' }, GE: { key: 'bncc-geografia', subject: 'social' }, HI: { key: 'bncc-historia', subject: 'social' }, AR: { key: 'bncc-arte', subject: 'arts' },
  EI02: { key: 'bncc-educacao-infantil-bem-pequenas', subject: 'preschool' }, EF: { key: 'bncc-educacao-fisica', subject: 'pe' }, ER: { key: 'bncc-ensino-religioso', subject: 'social' },
  EICO: { key: 'bncc-computacao-educacao-infantil', subject: 'preschool', co: true }, CO: { key: 'bncc-computacao', subject: 'science', co: true },
};
const LATER = (id) => /^(?:EI02|E[FI]\d\d(?:CO|ER)|EF\d\dEF)/.test(id);   // the documents added in December 2026 stand after the first ones
const AGES = { '02': 'crianças bem pequenas (1 ano e 7 meses a 3 anos e 11 meses)', '03': 'crianças pequenas (4 anos a 5 anos e 11 meses)' };
// what a line broken by the reading would leave behind; none may stand in a wording
const FAULTS = [
  ['a hyphen and a space', /\p{L}- [\p{L}-]|--/u], ['a space before a mark', / [,.;:!?)”’]/], ['a space after an opening mark', /[(“‘] /], ['a slash with a space', /\/ | \/(?=\p{L})/u],
  ['no space after a mark', /[,;:](?=\p{L})|\p{Ll}\.(?=\p{L})/u], ['a capital inside a word', /\p{Ll}\p{Lu}/u], ['a small letter after a full stop', /(?<!etc)\. \p{Ll}/u], ['a word twice', /(?<!\p{L})(\p{L}{2,}) \1(?!\p{L})/iu],
  ['a code inside', /E[FI]\d\d/], ['a sign that is no letter', /[^\x20-\x7eÀ-ÿ–“”‘’º°ª]/], ['no capital at the start', /^[^\p{Lu}]/u],
];
const mendLine = (t) => t.replace(/(\p{Ll})- -?(?=\p{Ll})/gu, '$1-').replace(/\/ (?=\p{L})/gu, '/');   // a line that ends in the hyphen (which the next line may repeat) or the slash of a compound
const YEARS = { '01': ['1', '1º ano'], '02': ['2', '2º ano'], '03': ['3', '3º ano'], '04': ['4', '4º ano'], '05': ['5', '5º ano'], 12: ['1-2', '1º e 2º anos'], 15: ['1-5', '1º ao 5º ano'], 35: ['3-5', '3º ao 5º ano'] };

function words(file) {
  const f = path.join(DIR, file.replace(/\.pdf$/, '.words.json'));
  if (!fs.existsSync(f)) require('child_process').execFileSync('python', ['-I', path.join(__dirname, 'pdf-words.py'), path.join(DIR, file), f], { stdio: 'ignore' });
  return JSON.parse(fs.readFileSync(f, 'utf8')).pages;
}
/** a second reading of the same PDF: its plain text, in the PDF's own order of blocks */
function plain(file) {
  const f = path.join(DIR, file.replace(/\.pdf$/, '.plain.txt'));
  if (!fs.existsSync(f)) require('child_process').execFileSync('python', ['-I', '-c', 'import pymupdf,sys\nd=pymupdf.open(sys.argv[1])\nopen(sys.argv[2],"w",encoding="utf-8").write("\\n".join(p.get_text() for p in d))', path.join(DIR, file), f], { stdio: 'ignore' });
  return mendLine(fs.readFileSync(f, 'utf8').replace(/\s+/g, ' '));
}

/** code → { text, page, head, campo, eixo }: every wanted code of the PDF with its wording */
function readCodes(pages, wanted, problems) {
  const found = new Map();
  for (const p of pages) {
    // twice the PDF joins a code to the word after it with a no-break space: they are two words
    for (const w of p.words.slice()) {
      const m = /^(\(E[FI]\d{2}[A-Z]{2}\d{2}\))\s+(\S.*)$/.exec(w[4]);
      if (m) { const cut = w[0] + (w[2] - w[0]) * (m[1].length / w[4].length); p.words.push([cut + 1, w[1], w[2], w[3], m[2], w[5]]); w[4] = m[1]; w[2] = cut; }
    }
    const codes = p.words.filter((w) => CODE.test(w[4]));
    if (!codes.length) continue;
    const cols = [...new Set(codes.map((w) => Math.round(w[0])))].sort((a, b) => a - b);
    const head = p.words.filter((w) => w[1] < 45).sort((a, b) => a[1] - b[1] || a[0] - b[0]).map((w) => w[4]).join(' ');
    // an Educação Infantil page names its campo de experiências in quotation marks under the page's title
    const top = p.words.filter((w) => w[1] < 135).sort((a, b) => a[1] - b[1] || a[0] - b[0]).map((w) => w[4]).join(' ');
    const campo = (/CAMPO DE EXPERIÊNCIAS\s+[“"]([^”"]+)[”"]/.exec(top) || [])[1] || null;
    // In a table of two year columns (Língua Portuguesa: 1º ano | 2º ano) an objective for both years is printed
    // in one cell ACROSS the columns. Such a cell is known by its first line: it runs on past the place where the
    // next column begins, and no code stands in that column on the same line.
    const nextCol = (col) => cols.find((x) => x > col + 20) || null;
    const spans = (c) => { const r = nextCol(Math.round(c[0])); return r !== null && !codes.some((o) => o !== c && Math.abs(o[1] - c[1]) < 3 && o[0] >= r - 3) && p.words.some((w) => Math.abs(w[1] - c[1]) < 3 && w[0] >= r - 3); };
    const wide = codes.filter(spans);
    for (const c of codes) {
      const code = CODE.exec(c[4])[1];
      if (!wanted.test(code)) continue;
      const col = Math.round(c[0]);
      const right = wide.includes(c) ? p.width : nextCol(col) || p.width;
      // the cell ends at the next code of its own column, or at the next cell that runs across the columns
      const below = codes.filter((o) => o[1] > c[1] + 2 && (wide.includes(c) || Math.abs(Math.round(o[0]) - col) < 4 || wide.includes(o))).map((o) => o[1]).sort((a, b) => a - b)[0] || p.height - 45;
      const mine = p.words.filter((w) => w !== c && w[0] >= c[0] - 3 && w[0] < right - 3 && w[1] >= c[1] - 2 && w[1] < below - 2 && w[1] < p.height - 45).sort((a, b) => a[1] - b[1] || a[0] - b[0]);
      // lines of the cell, top to bottom; what follows a wide vertical gap is no longer this objective
      const lines = [];
      let y = null;
      for (const w of mine) {
        if (y === null || Math.abs(w[1] - y) > 3) { if (y !== null && w[1] - y > 24) break; lines.push([]); y = w[1]; }
        lines[lines.length - 1].push(w);
      }
      // within a line the words go left to right (a word in italics stands a hair lower and would sort last)
      const text = mendLine(lines.map((l) => l.sort((a, b) => a[0] - b[0]).map((w) => w[4]).join(' ')).join(' ').replace(/\s+/g, ' ').trim());
      const prev = found.get(code);
      // The introduction shows a few codes inside a figure (cut off there); the table further on is the objective.
      // Printed twice, a code keeps the wording that ends as a sentence; two full wordings must be the same.
      const whole = (t) => /[.!?:;)]$/.test(t);
      if (prev) {
        if (prev.text === text || (whole(prev.text) && !whole(text))) continue;
        if (whole(prev.text) && whole(text)) { problems.push(code + ' is printed twice with different wording (pages ' + prev.page + ' and ' + p.n + ')'); continue; }
      }
      found.set(code, { text, page: p.n, head, campo, eixo: eixoOf(code) });
    }
  }
  return found;
}
/** Computação: the eixo is printed once beside its rows, turned by 90°. Read by eye from the tables: the last code of Pensamento Computacional, the last of Mundo Digital; the rest is Cultura Digital */
const EIXOS = { EI03CO: [6, 9], EF01CO: [3, 5], EF02CO: [2, 4], EF03CO: [3, 6], EF04CO: [3, 5], EF05CO: [4, 7], EF15CO: [4, 7] };
const eixoOf = (code) => { const e = EIXOS[code.slice(0, 6)], n = Number(code.slice(6)); return !e ? null : n <= e[0] ? 'Pensamento Computacional' : n <= e[1] ? 'Mundo Digital' : 'Cultura Digital'; };

/**
 * The rows of crosswalk-2026-authored.json on top of the first crosswalk: { points: { id: { rows: [{ id, rel }], why } },
 * none: { id: reason } }. A row names one single objective; a reviewed row stays as it is; a point the first
 * reviewers found no line for (they had other documents) may get its rows here.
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

(async () => {
  const problems = [];
  const buf = await fetchRaw(REG, FILE, URL), coBuf = await fetchRaw(REG, CO_FILE, CO_COPY);
  const pages = words(FILE), coPages = words(CO_FILE);
  const found = new Map([...readCodes(pages, WANTED, problems), ...readCodes(coPages, CO_WANTED, problems)]);
  const second = { main: plain(FILE), co: plain(CO_FILE) };
  const nodes = [], groups = new Map();
  for (const [code, v] of [...found].sort((a, b) => LATER(a[0]) - LATER(b[0]) || a[0].slice(0, 6).localeCompare(b[0].slice(0, 6)) || Number(a[0].slice(6)) - Number(b[0].slice(6)))) {
    const prefix = code.slice(0, 6), no = Number(code.slice(6));
    if (!groups.has(prefix)) groups.set(prefix, []);
    groups.get(prefix).push(no);
    const stage = code.slice(0, 2), yy = code.slice(2, 4), comp = code.slice(4, 6);
    const fw = stage === 'EI' ? (comp === 'CO' ? FRAMEWORKS.EICO : yy === '02' ? FRAMEWORKS.EI02 : FRAMEWORKS.EI) : FRAMEWORKS[comp];
    const grade = stage === 'EI' ? 'P' : YEARS[yy][0];
    if (!/[.!?:;)]$/.test(v.text)) problems.push(code + ' (page ' + v.page + '): the wording does not end as a sentence: "…' + v.text.slice(-50) + '"');
    if (v.text.length < 20) problems.push(code + ' (page ' + v.page + '): wording too short: "' + v.text + '"');
    for (const [what, re] of FAULTS) if (re.test(v.text)) problems.push(code + ' (page ' + v.page + '): ' + what + ' in the wording: "' + v.text + '"');
    if (!second[fw.co ? 'co' : 'main'].includes('(' + code + ') ' + v.text)) problems.push(code + ' (page ' + v.page + '): a second reading of the PDF does not hold this wording in one piece after its code: "' + v.text + '"');
    if (fw.co && !v.eixo) problems.push(code + ' (page ' + v.page + '): no eixo read');
    nodes.push({ id: code, f: fw.key, kind: 'standard', grade, parent: prefix, ...(fw.co ? { domain: v.eixo } : {}), text: v.text, _head: v.head, _campo: v.campo });
  }
  // a group node per code prefix, named as the document names it
  const areas = [];
  for (const [prefix, list] of groups) {
    list.sort((a, b) => a - b);
    list.forEach((n, i) => { if (n !== i + 1) problems.push(prefix + ': its codes run ' + list.join(' ') + ' (a number is missing)'); });
    const first = nodes.find((n) => n.parent === prefix);
    const yy = prefix.slice(2, 4);
    let text;
    if (prefix.slice(4) === 'CO') text = 'Computação, ' + (prefix.startsWith('EI') ? 'Educação Infantil, ' + AGES[yy] : YEARS[yy][1]);
    else if (prefix.startsWith('EI')) {
      const campos = [...new Set(nodes.filter((n) => n.parent === prefix).map((n) => n._campo).filter(Boolean))];
      if (campos.length !== 1) problems.push(prefix + ': the campo de experiências was read as ' + JSON.stringify(campos));
      text = 'Educação Infantil, ' + AGES[yy] + ': campo de experiências “' + (campos[0] || '?') + '”';
    } else text = first._head.replace(/\s*ENSINO FUNDAMENTAL\s*/, ' ').replace(/\s+/g, ' ').trim() + ', ' + YEARS[yy][1];
    areas.push({ id: prefix, f: first.f, kind: 'area', grade: first.grade, text });
  }
  for (const n of nodes) { delete n._head; delete n._campo; }
  const all = [];
  for (const a of areas) { all.push(a); all.push(...nodes.filter((n) => n.parent === a.id)); }
  // what the document says of itself, read from its own first pages
  const front = pages.slice(0, 12).map((p) => p.words.map((w) => w[4]).join(' ')).join(' ');
  const said = (/BASE NACIONAL COMUM CURRICULAR/i.test(front) ? 'Base Nacional Comum Curricular' : null);
  if (!said) problems.push('the PDF\'s first pages do not name the Base Nacional Comum Curricular');
  if (!/COMPUTAÇÃO/.test(second.co) || !/Pensamento Computacional|PENSAMENTO/.test(second.co)) problems.push('the annex does not name Computação');
  const band = { 'bncc-educacao-infantil': 'crianças pequenas (4 anos a 5 anos e 11 meses): P', 'bncc-educacao-infantil-bem-pequenas': AGES['02'] + ': P, the 3-year-olds', 'bncc-computacao-educacao-infantil': AGES['03'] + ': P', 'bncc-educacao-fisica': 'the blocks 1-2 and 3-5 the code names', 'bncc-ensino-religioso': 'single years 1 to 5', 'bncc-computacao': 'single years 1 to 5, and the block 1-5 (EF15CO: the same content ordered for the stage as a whole)' };
  const frameworks = Object.values(FRAMEWORKS).map((f) => {
    const mine = all.filter((n) => n.f === f.key && n.kind === 'standard');
    if (!mine.length) problems.push(f.key + ': no objective read');
    const LATE = LATER(mine[0] ? mine[0].id : ''), read = mine.length + ' objectives read, each from its own column under its code; the codes of every group run without a gap; every wording ends as a sentence' + (LATE ? ', holds no trace of a broken line and stands in one piece after its code in a second reading of the PDF' : '');
    if (f.co) return { key: f.key, short: 'BNCC Computação', subject: f.subject, title: 'Computação na Educação Básica: complemento à Base Nacional Comum Curricular', publisher: 'Conselho Nacional de Educação / Ministério da Educação (Brasil)', year: '2022', officialDocument: CO_URL, readFrom: CO_COPY, accessed: CO_ACCESSED, sha256: sha256(coBuf),
      version: 'annex of Parecer CNE/CEB 2/2022 and of Resolução CNE/CEB 1/2022 (DOU 6 October 2022); to be taught from 2026 on (Resolução CNE/CEB 2/2025, art. 36)', band: band[f.key], ids: 'the codes of the annex; `domain` = its eixo',
      citation: 'BRASIL. Conselho Nacional de Educação. Câmara de Educação Básica. Resolução CNE/CEB nº 1, de 4 de outubro de 2022: normas sobre Computação na Educação Básica, complemento à BNCC. Brasília, 2022.', checkedAgainstPdf: read };
    return { key: f.key, short: 'BNCC', subject: f.subject, title: 'Base Nacional Comum Curricular (Educação Infantil e Ensino Fundamental)', publisher: 'Ministério da Educação (Brasil)', year: '2018', officialDocument: URL, readFrom: URL, accessed: LATE ? CO_ACCESSED : ACCESSED, sha256: sha256(buf),
      version: 'the final version published by the Ministry (file BNCC_EI_EF_110518_versaofinal_site.pdf)', band: band[f.key] || 'single years 1 to 5, and the blocks 1-2, 1-5 and 3-5 the code names', ids: 'the BNCC\'s own alphanumeric codes',
      citation: 'BRASIL. Ministério da Educação. Base Nacional Comum Curricular. Brasília, 2018.', checkedAgainstPdf: read };
  });
  const seen = new Set();
  for (const n of all) { if (seen.has(n.id)) problems.push('two nodes share the id ' + n.id); seen.add(n.id); }
  if (process.argv.includes('--list')) for (const n of all) console.log((n.kind === 'area' ? '' : '    ') + n.id + ' [' + n.grade + ']  ' + n.text);
  const cw = crosswalkFromAuthored(REG, all);
  problems.push(...cw.problems);
  const added = addRows('crosswalk-2026-authored.json', cw.rows, all, problems);
  for (const m of problems.slice(0, 60)) console.log('FAIL  ' + m);
  const framework = { $comment: 'GENERATED by scripts/curricula/build-pt.js from the Ministry\'s PDF of the BNCC named under `frameworks`. The wording of every node is the document\'s own; it is stored for reference and is never shown to a visitor as a quotation. Do not edit by hand.', locale: 'pt', country: 'BR', frameworks, nodes: all };
  const crosswalk = cw.rows ? { $comment: 'GENERATED by scripts/curricula/build-pt.js from crosswalk-authored.json (written from the official text by reviewers who teach the anos iniciais in Brazil) and crosswalk-2026-authored.json (every point they had not read, and the documents added in December 2026): every teaching point → the habilidades it teaches, prepares or extends, with the year of each.', locale: 'pt', points: cw.rows } : null;
  let diff = 0;
  if (!problems.length) diff = writeRegistry(REG, framework, crosswalk, process.argv.includes('--check'));
  const by = {};
  for (const n of all) by[n.f + ' ' + n.kind] = (by[n.f + ' ' + n.kind] || 0) + 1;
  console.log('pt framework: ' + all.length + ' nodes (' + Object.entries(by).map(([k, v]) => k + ' ' + v).join(', ') + ')');
  console.log(cw.rows ? 'pt crosswalk: ' + cw.authored + ' points mapped, ' + cw.none + ' with no counterpart; December 2026: rows on ' + added.points + ' points, ' + added.teaches + ' teaches, ' + added.prepares + ' prepares; without a row now ' + Object.values(cw.rows).filter((e) => e.none).length : 'pt: no crosswalk yet');
  if (problems.length || diff) { console.log((problems.length + diff) + ' problem(s)'); process.exit(1); }
})().catch((e) => { console.error(e.message); process.exit(1); });
