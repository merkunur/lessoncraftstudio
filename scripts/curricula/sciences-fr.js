'use strict';
/**
 * The cycle 2 programme "Sciences et technologie" (France, 2026), read for build-fr.js. In force in CP from the rentrée
 * 2026, in CE1 and CE2 from the rentrée 2027; until then CE1 and CE2 keep the 2020 text (QM.* in build-fr.js).
 *
 * The first PDF of the Ministry (BO n° 24 of 11 June 2026) was a scan; this one holds its text. The layout is regular:
 * a theme (bold, 11 points), the year and the part (bold, 10 points), then a table with the binding "Objectifs
 * d'apprentissage" on the left and "Propositions de démarches et d'activités" (open, not binding: not read) on the right.
 *
 * Ids are this registry's: ST, the year, the letter of the theme (M matière, V vivant, S corps et santé, O objets) and the
 * place in that year and theme. The text prints them in this order; docs/daily-teaching-system/year/YEAR-ADAPT.fr.science.md
 * §9 uses the same ids.
 */
const { sha256, fetchRaw, flat } = require('./lib.js');
const DOC = { key: 'programme-2026-sciences-technologie-cycle2', letter: 'ST', file: 'c2-sciences.pdf', title: 'Programme de sciences et technologie du cycle 2',
  url: 'https://bulletin-officiel-dsfr.education.gouv.fr/sites/default/files/2026-07/ensel650_annexe1ok.pdf' };
const THEMES = [[/^La matière, les mesures, l’électricité$/, 'M'], [/^Les êtres vivants dans leur environnement$/, 'V'], [/^Le corps humain et la santé$/, 'S'], [/^Les objets techniques au cœur de la société$/, 'O']];
const YEARS = [[/^Cours préparatoire$/, 'CP', '1'], [/^Cours élémentaire première année$/, 'CE1', '2'], [/^Cours élémentaire deuxième année$/, 'CE2', '3']];
const RIGHT = 298;   // the right column begins at 301 on every page

async function sciences({ sources, rowsOf }, problems) {
  const buf = await fetchRaw('fr', DOC.file, DOC.url);
  const { pages, plain } = sources(DOC.file);
  const areas = [], mine = [], counts = {};
  let theme = null, year = null, part = null, inTable = false, cur = null, tables = 0, printed = 0;
  const empty = [];
  let since = 0;
  const close = () => { if (inTable && !since) empty.push([theme && theme[1], year && year[1], part].join(' ')); inTable = false; cur = null; };
  for (const p of pages) for (const r of rowsOf({ ...p, words: p.words.filter((w) => w[0] < RIGHT) })) {
    if (r.y > p.height - 30) continue;
    const first = r.words[0], bold = r.words.every((w) => w[5]);
    if (bold && /^Objectifs d’apprentissage/.test(r.text)) { close(); if (!theme || !year) { problems.push(DOC.key + ': a table stands under no theme or year'); continue; } inTable = true; since = 0; tables++; continue; }
    if (first[0] < 37.5) {
      close();
      if (!bold) continue;                                    // a paragraph
      if (first[6] >= 10.6 && first[6] < 12) { theme = THEMES.find(([re]) => re.test(r.text)) || null; year = null; part = null; continue; }
      if (!theme) continue;
      const y = YEARS.find(([re]) => re.test(r.text));
      if (y) { year = y; part = null; const id = 'ST.' + y[1]; if (!areas.some((a) => a.id === id)) areas.push({ id, f: DOC.key, kind: 'area', grade: y[2], text: DOC.title + ' — ' + y[1] }); } else part = r.text;
      continue;
    }
    if (!inTable) continue;
    const dash = /^[-–]$/.test(first[4]);
    const text = r.words.slice(dash ? 1 : 0).map((w) => w[4]).join(' ');
    if (dash) {
      const k = year[1] + '.' + theme[1], n = (counts[k] = (counts[k] || 0) + 1);
      cur = { id: 'ST.' + k + n, f: DOC.key, kind: 'standard', grade: year[2], parent: 'ST.' + year[1], domain: [theme[0].source.replace(/^\^|\$$/g, ''), part].filter(Boolean).join(' › '), text: '', _l: [text] };
      mine.push(cur); since++;
    } else if (cur) cur._l.push(text);
  }
  close();
  for (const n of mine) { n.text = n._l.map((s) => s.trim()).join(' ').replace(/\s+/g, ' ').replace(/ ([.,;])/g, '$1').trim(); delete n._l; }
  for (const p of pages) printed += p.words.filter((w) => /^[-–]$/.test(w[4]) && w[0] > 37.5 && w[0] < 45).length;
  if (printed !== mine.length) problems.push(DOC.key + ': the left column prints ' + printed + ' dashes, ' + mine.length + ' objectives were read');
  for (const e of empty) problems.push(DOC.key + ': a table gave no objective (' + e + ')');
  for (const [, code] of YEARS) for (const [, t] of THEMES) if (!mine.some((n) => n.id.startsWith('ST.' + code + '.' + t))) problems.push(DOC.key + ': nothing read for ' + code + ' ' + t);
  const pf = flat(plain);
  for (const n of mine) {
    if (n.text.length < 12 || !/^[A-ZÉÈÀÂÊÎÔÛÇ]/.test(n.text)) problems.push(n.id + ': not a full statement: "' + n.text.slice(0, 50) + '"');
    else if (!pf.includes(flat(n.text).slice(0, 14))) problems.push(n.id + ': does not begin as any line of a second reading');
  }
  const nodes = areas.flatMap((a) => [a, ...mine.filter((n) => n.parent === a.id)]);
  return { nodes, frameworks: [{ key: DOC.key, short: 'Programmes', subject: 'science', title: DOC.title, publisher: 'Ministère de l’Éducation nationale (Bulletin officiel de l’éducation nationale)', year: '2026', officialDocument: DOC.url, readFrom: DOC.url, accessed: '2026-12-22', sha256: sha256(buf),
    version: 'BO n° 24 du 11 juin 2026, annexe 1 (the file of July 2026, which holds its text); in force in CP from the rentrée 2026, in CE1 and CE2 from the rentrée 2027', band: 'single years: CP (1), CE1 (2), CE2 (3)', ids: 'this registry\'s own: year, theme (M matière, V vivant, S corps et santé, O objets techniques), place',
    citation: DOC.title + '. BO n° 24 du 11 juin 2026, annexe 1.', checkedAgainstPdf: mine.length + ' objectives read from the left column of ' + tables + ' tables ("Propositions de démarches et d’activités" are not read); the count equals the dashes printed in that column; every year holds all four themes; each objective begins as a printed line of a second reading of the PDF' }] };
}
/**
 * Teaching points → these objectives. The French science year (frontend/content/units/lists/fr-science-{1,2,3}.json) was planned
 * on this text by a French teacher: each lesson names its point and, in `line`, the objectives it teaches. They are read
 * from there, so the crosswalk follows the year. A point that is not registered yet (its page is still to be built) is skipped.
 */
function addStRows(rows, nodes, problems) {
  const out = { points: 0, teaches: 0, waiting: 0 };
  if (!rows) return out;
  const byId = new Map(nodes.filter((n) => n.f === DOC.key && n.kind === 'standard').map((n) => [n.id, n]));
  // the two objectives about masses belong to the mathematics year: they are not in the science lists
  const got = new Map([['2:mass-grams', new Set(['ST.CE1.M1'])], ['3:weights-benchmarks-weighing', new Set(['ST.CE2.M1'])], ['3:weight-word-problems', new Set(['ST.CE2.M1'])]]);
  for (const g of ['1', '2', '3']) {
    for (const u of require('../../frontend/content/units/lists/fr-science-' + g + '.json').units) for (const l of u.points) {
      for (const id of (l.line || '').match(/ST\.CE?[P12]\.[MVSO]\d+/g) || []) {
        if (!byId.has(id)) { problems.push('fr-science-' + g + '.json: ' + l.id + ' names ' + id + ', which is not an objective of this programme'); continue; }
        if (!got.has(l.point)) got.set(l.point, new Set());
        got.get(l.point).add(id);
      }
    }
  }
  for (const [pid, ids] of got) {
    if (!rows[pid]) { out.waiting++; continue; }
    const e = rows[pid];
    const add = [...ids].filter((id) => !(e.rows || []).some((r) => r.id === id)).map((id) => ({ id, rel: 'teaches', grade: byId.get(id).grade }));   // (fr-units-world-1) a line another file has already given is not written twice
    if (e.none) rows[pid] = { rows: add, by: e.by, noneSchool: e.none }; else e.rows = e.rows.concat(add);
    out.points++; out.teaches += add.length;
  }
  return out;
}
module.exports = { sciences, addStRows };
