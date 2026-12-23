#!/usr/bin/env node
/**
 * Daily Teaching System, 2026-12-23, batch crosswalk-new-9: the curriculum rows of the three research pages of the Norwegian
 * batch no-last5 (sources about the peoples of Norway, the status of the Sami, meal customs) in the 13 other country
 * registries and the English overrides. The Norwegian rows stand there already (review no-last5). A clone of crosswalk-new-8.js.
 *
 *   node scripts/daily/shared-put.js --batch=crosswalk-new-9 --exec -- node scripts/units/year/crosswalk-new-9.js [--check]
 */
'use strict';
const fs = require('fs');
const path = require('path');
const CONTENT = path.join(__dirname, '..', '..', '..', 'frontend', 'content');
const REVIEW = 'crosswalk-new-9, 2026-12-23';
/** old name -> new name of a point (its rows move, the old entries of this batch are taken out) */
const RENAME = {};

/** the registries that hold no plan of religion */
const RELIGION = '-religion is a subject of its own with a plan of its own, and that plan is not among the documents registered here';

const T = {
  '2:peoples-of-norway-research': { d: 'The class finds out about the Sami people and one more people of Norway from a source, writes who made it, and says what is alike for the children in two sources.', x: 'finding out about the peoples of a country from sources that they made themselves',
    nl: 'K2.C~', tx: 'SS.2.15.C', es: 'F3.LEN.8~', sv: 'SO.1-3.4.1~', fi: 'AI.1-2.T14~', en: 'D2.His.11.K-2~' },
  '3:sami-indigenous-status-research': { d: 'The class takes the reasons why the Sami have the status of an indigenous people from Sami sources, describes one side of life then and now and presents both with the source.', x: 'the status of an indigenous people, answered from its own sources',
    nl: 'K2.C~ KD51~', by: 'b.4.2.i2~', nw: 'D.3.3.k9~', sn: 'SU.3.1.3~', tx: 'SS.3.14.B~', es: 'F4.LEN.5.G3.2~', fi: 'YM.3-6.T14~', it: 'STO.3.1~', sv: 'SO.1-3.4.1', en: 'D2.His.10.3-5~ D2.His.13.3-5~' },
  '3:meal-customs-research': { d: 'The class compares a Norwegian, a Sami and another meal from three sources and agrees on two reasons why it is good to eat together.', x: 'meal customs of different cultures and the worth of eating together',
    nl: 'KD38~', by: 'b.1.1.8', tx: 'SS.3.2.B~', es: 'F4.ENS.7.G3.2~', fi: 'YM.3-6.S3~', pt: 'EF03GE01~', en: 'D2.Geo.4.3-5~' },
};

const ALL = ['nl', 'da', 'de', 'de-by', 'de-nw', 'de-sn', 'en-tx', 'es', 'fi', 'fr', 'it', 'pt', 'sv', 'en'];
const SHORT = { 'de-by': 'by', 'de-nw': 'nw', 'de-sn': 'sn', 'en-tx': 'tx' };
const NONE = {
  da: 'no Danish Common Goal registered here (Danish, mathematics, nature and technology, history, health, art, traffic) asks for ',
  de: 'the German standards registered here are for preschool, German and mathematics; none of them asks for ',
  'de-by': 'no expectation of the Bavarian plan for classes 1 to 4 asks for ',
  'de-nw': 'no expectation of the North Rhine-Westphalian plans registered here asks for ',
  'de-sn': 'no goal of the Saxon plans registered here asks for ',
  'en-tx': 'no Texas standard or prekindergarten guideline registered here asks for ',
  es: 'no content of the Mexican programme for these grades asks for ',
  fi: 'no goal of the Finnish syllabuses registered here asks for ',
  fr: 'no goal of the French programmes registered here asks for ',
  it: 'no goal of the Italian Indicazioni registered here asks for ',
  nl: 'no Dutch core goal or preschool goal registered here asks for ',
  no: 'no Norwegian competence goal registered here asks for ',
  pt: 'no skill of the BNCC registered here asks for ',
  sv: 'no content of the Swedish syllabuses registered here asks for ',
  en: 'no standard of the Common Core, the NGSS, the C3 framework, the health standards or Head Start asks for ',
};
const ELSEWHERE = 'its goals stand in a document of this registry (preschool, religion or civic education) that is mapped in a file of its own; no other goal asks for it';
const REL = { '~': 'prepares', '^': 'extends' };
/** the preschool, religion and civic files: [registry, goal ids, file] */
const SIDE = [
  ['no', /^RP\./, 'no/crosswalk-preschool-authored.json'], ['no', /^KM(1458[6-9]|1459[0-8])$/, 'no/crosswalk-krle-authored.json'],
  ['nl', /^JK\./, 'nl/crosswalk-preschool-authored.json'], ['de', /^GR\./, 'de/crosswalk-preschool-authored.json'],
  ['de-nw', /^BG\./, 'de-nw/crosswalk-preschool-authored.json'], ['de-sn', /^SBP\./, 'de-sn/crosswalk-preschool-authored.json'],
  ['sv', /^LPFO\./, 'sv/crosswalk-preschool-authored.json'], ['en', /^P-/, 'en/crosswalk-preschool-authored.json'],
  ['fr', /^(C1|ML|MM)\./, 'fr/crosswalk-preschool-authored.json'], ['fr', /^EMC\./, 'fr/crosswalk-emc-authored.json'], ['fr', /^EV\./, 'fr/crosswalk-evar-authored.json'],
];
/** the file of a registry that holds the rows of a goal */
function fileOf(reg, id) {
  const side = SIDE.find(([r, ids]) => r === reg && ids.test(id));
  return side ? side[2] : reg === 'en' ? 'en/crosswalk-overrides.json' : reg + '/crosswalk-authored.json';
}
/** may a page of this grade teach a goal of grade g? K = the last year before class 1 (goals of the preschool documents and of the reception class) */
function inBand(grade, g, id) {
  if (grade === 'K' && (/^(K|P|0|F|M5|P[123]|P1-P3|1-8)$/.test(g))) return true;
  const n = grade === 'K' ? 0 : Number(grade);
  if (/^K-2-ETS1/.test(id)) return n <= 2;
  if (g === grade || (/^[PK]-2$/.test(g) && n <= 2)) return true;
  const m = /^(\d)-(\d)$/.exec(g);
  return !!m && n >= Number(m[1]) && n <= Number(m[2]);
}
const why = (d, rows) => d + (rows.some((r) => r.rel === 'prepares') ? ' A goal marked as prepared comes later or asks for more than this page.' : '') + (rows.some((r) => r.rel === 'extends') ? ' A goal marked as extended is already passed: the page goes further.' : '');

/** the whole batch: [file, point, entry] and the lines of the report */
function build() {
  const problems = []; const entries = []; const lines = [];
  const known = new Set(JSON.parse(fs.readFileSync(path.join(CONTENT, 'teaching-graph', 'extra-points.json'), 'utf8')).points.map((p) => p.tp));
  for (const reg of ALL) {
    const f = JSON.parse(fs.readFileSync(path.join(CONTENT, 'curricula', reg, 'framework.json'), 'utf8'));
    const nodes = new Map((f.nodes || f).map((n) => [n.id, n]));
    for (const [name, e] of Object.entries(T)) {
      const p = RENAME[name] || name;
      if (reg === ALL[0] && !known.has(p)) problems.push(p + ' is not in extra-points.json');
      const v = e[SHORT[reg] || reg];
      const main = fileOf(reg, '');
      if (v === undefined || v[0] === '-') {
        const none = v === undefined ? NONE[reg] + e.x : v.slice(1);
        entries.push([main, p, { none, review: REVIEW }]); lines.push([p, reg, '', none, 'none']);
        continue;
      }
      const files = new Map();
      for (const t of v.split(/(?<!P-[A-Z]+) /)) { // the ids of Head Start hold a space: P-SCI 1
        const id = t.replace(/[~^]$/, '').replace(/^a\./, 'HSU1/2.').replace(/^b\./, 'HSU3/4.').replace(/^k\./, 'JK.K.').replace(/^g\./, 'GR.3.2.').replace(/^s\./, 'SBP.'); const rel = REL[t.slice(-1)] || 'teaches'; const n = nodes.get(id);
        if (!n) { problems.push(reg + ' ' + p + ': no goal ' + id); continue; }
        if (/area|strand|domain/.test(String(n.kind || ''))) problems.push(reg + ' ' + p + ': ' + id + ' is a heading (' + n.kind + ')');
        if (rel === 'teaches' && !inBand(p[0], String(n.grade), id)) problems.push(reg + ' ' + p + ': teaches ' + id + ' of grade ' + n.grade);
        const file = fileOf(reg, id);
        if (reg === 'fr' && rel === 'extends' && file !== main) problems.push(reg + ' ' + p + ': ' + id + ': the builder takes only teaches and prepares in ' + file);
        files.set(file, [...(files.get(file) || []), { id, rel }]);
        lines.push([p, reg, id, String(n.text || n.title || '').replace(/\s+/g, ' ').trim(), rel]);
      }
      if (!files.has(main)) entries.push([main, p, { none: ELSEWHERE, review: REVIEW }]);
      for (const [file, rows] of files) entries.push([file, p, file === main ? { rows, why: why(e.d, rows), review: REVIEW } : { rows, why: why(e.d, rows) }]);
    }
  }
  return { problems, entries, lines };
}

function main() {
  const { problems, entries, lines } = build();
  const files = new Map(); let written = 0; let same = 0; let out = 0;
  const open = (file) => { if (!files.has(file)) { const raw = fs.readFileSync(path.join(CONTENT, 'curricula', file), 'utf8'); files.set(file, { raw, j: JSON.parse(raw), n: 0 }); } return files.get(file); };
  const sentences = Object.fromEntries(Object.entries(T).flatMap(([p, e]) => [[p, e.d], [RENAME[p] || p, e.d]]));
  const mine = (p, e) => e.review === REVIEW || (!e.review && typeof e.why === 'string' && !!sentences[p] && e.why.startsWith(sentences[p]));
  const wanted = new Set(entries.map(([file, p]) => file + '|' + p));
  for (const [file, p, entry] of entries) {
    const f = open(file); const old = f.j.points[p];
    if (old && JSON.stringify(old) === JSON.stringify(entry)) { same++; continue; }
    if (old && !mine(p, old)) { problems.push(file + ': ' + p + ' is already there and not of this batch'); continue; }
    f.j.points[p] = entry; f.n++; written++;
  }
  // entries of this batch that the table no longer asks for: a renamed point, a side file that lost its last row
  for (const [from, to] of [...Object.entries(RENAME), ...Object.keys(T).map((p) => [p, p])]) {
    for (const file of [...SIDE.map((x) => x[2]), ...ALL.map((r) => fileOf(r, ''))]) {
      if (from === to && wanted.has(file + '|' + from)) continue;
      const f = open(file); const old = f.j.points[from];
      if (old && mine(from, old)) { delete f.j.points[from]; f.n++; out++; }
    }
  }
  if (problems.length) { console.error(problems.join('\n') + '\n' + problems.length + ' problems, nothing written'); process.exit(1); }
  const report = (process.argv.find((a) => a.startsWith('--report=')) || '').slice(9);
  if (report) {
    const cell = (s) => s.replace(/\|/g, '/');
    fs.writeFileSync(report, '| point | registry | goal id | goal text | rel |\n|---|---|---|---|---|\n' + lines.map((l) => '| ' + l.map(cell).join(' | ') + ' |').join('\n') + '\n');
  } else if (!process.argv.includes('--check')) {
    for (const [file, f] of files) if (f.n) {
      if (f.raw.replace(/\r\n/g, '\n') !== JSON.stringify(JSON.parse(f.raw), null, 1) + '\n') { console.error(file + ': unknown shape, nothing written'); process.exit(1); }
    }
    for (const [file, f] of files) if (f.n) {
      let t = JSON.stringify(f.j, null, 1) + '\n';
      if (f.raw.includes('\r\n')) t = t.replace(/\n/g, '\r\n');
      fs.writeFileSync(path.join(CONTENT, 'curricula', file), t);
    }
  }
  const count = (rel) => lines.filter((l) => l[4] === rel).length;
  console.log(Object.keys(T).length + ' points, ' + ALL.length + ' registries: teaches ' + count('teaches') + ', prepares ' + count('prepares') + ', extends ' + count('extends') + ', none ' + count('none') + '; entries ' + written + ' to write, ' + same + ' the same, ' + out + ' taken out' + (report ? ' (report only)' : process.argv.includes('--check') ? ' (check only)' : ''));
}
if (require.main === module) main();
module.exports = { T, ALL, build };
