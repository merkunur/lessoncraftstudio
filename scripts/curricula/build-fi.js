#!/usr/bin/env node
/**
 * The Finnish registry (Daily Teaching System, Part 2): the Perusopetuksen opetussuunnitelman perusteet 2014 — the
 * objectives of instruction (tavoitteet, T1 …) and the content areas (sisältöalueet, S1 …) of mathematics, Finnish
 * language and literature, environmental studies and visual arts, for vuosiluokat 1–2 and 3–6.
 * (2026-12-24, fi-c1) also uskonto and elämänkatsomustieto, and the preschool bands: Varhaiskasvatussuunnitelman perusteet
 * 2022 (P) and Esiopetuksen opetussuunnitelman perusteet 2014 (K), read by scripts/curricula/vasu-fi.js (see there which
 * lines are objectives and which edition is in force). Their crosswalks are written by hand in files of their own
 * (crosswalk-preschool-authored.json, crosswalk-katsomus-authored.json); the rows are added after a point's earlier rows.
 *
 * USKONTO AND ELÄMÄNKATSOMUSTIETO ARE OWED, as KRLE is in the Norwegian registry: every Finnish pupil has one of the two
 * from 1. luokka, and both are world subjects (families, feasts, right and wrong, the rights of the child, living together,
 * care for nature). The core curriculum sets one list of objectives and content areas for uskonto and repeats it for each
 * of its religions; that common list is read (the builder checks that it is the same in all). What a lesson of the site may
 * teach is what every child of a mixed class can learn; an objective on the practice of the pupil's own religion is for the
 * planners to rule out with a reason. YHTEISKUNTAOPPI AND HISTORIA ARE NOT OWED: the document itself heads yhteiskuntaoppi
 * "vuosiluokilla 4–6" (the service files the goals of both under the unit 3–6), and history builds on it; neither reaches
 * 3. luokka. Money, work, home region and rules reach P–3 through esiopetus, matematiikka, ympäristöoppi and
 * elämänkatsomustieto. Also not registered: the transversal competences L1–L7 (every objective of a subject carries them; they are no
 * objectives of their own), the A1 language, suomi toisena kielenä, musiikki, käsityö and liikunta (not the site's subjects).
 *
 *   node scripts/curricula/build-fi.js            → frontend/content/curricula/fi/framework.json (+ crosswalk.json when
 *                                                   crosswalk-authored.json exists)
 *   node scripts/curricula/build-fi.js --check | --list
 *
 * Nothing is written from memory: the wording is read from the Finnish National Agency for Education's own service
 * (ePerusteet, eperusteet.opintopolku.fi; the answer is kept in out/curricula/fi/). The national core curriculum is
 * published there as data: for each subject and each unit of grades its numbered objectives and content areas.
 *
 *   Matematiikka, vuosiluokat 1–2                      → node MA.1-2        (kind area)
 *   T6 tukea oppilasta lukukäsitteen kehittymisessä …  → node MA.1-2.T6     (kind standard: an objective of instruction)
 *   S2 Luvut ja laskutoimitukset: Varmistetaan, että … → node MA.1-2.S2     (kind content: what is taught toward it)
 *
 * T6 and S2 are the curriculum's own numbers. The core curriculum plans in units of grades (1–2, then 3–6) and places
 * nothing in a single year: every node carries "1-2" or "3-6".
 *
 * Checks: the document is the one in force (no end date); within each subject and unit the objectives run T1, T2 …
 * and the content areas S1, S2 … without a gap; every objective names content areas that exist.
 */
'use strict';
const { sha256, crosswalkFromAuthored, writeRegistry, fetchRaw } = require('./lib.js');
const REG = 'fi';
const ACCESSED = '2026-12-24';
const ID = 419550;
const URL = 'https://eperusteet.opintopolku.fi/eperusteet-service/api/external/peruste/' + ID;
const SUBJECTS = [
  { key: 'ops2014-matematiikka', letter: 'MA', name: 'Matematiikka', subject: 'math' },
  { key: 'ops2014-aidinkieli', letter: 'AI', name: 'Äidinkieli ja kirjallisuus', syllabus: 'Suomen kieli ja kirjallisuus', subject: 'ela' },
  { key: 'ops2014-ymparistooppi', letter: 'YM', name: 'Ympäristöoppi', subject: 'science-social' },
  { key: 'ops2014-kuvataide', letter: 'KU', name: 'Kuvataide', subject: 'arts' },
  { key: 'ops2014-uskonto', letter: 'US', name: 'Uskonto', subject: 'social', sameInAll: true },
  { key: 'ops2014-elamankatsomustieto', letter: 'ET', name: 'Elämänkatsomustieto', subject: 'social' },
];
const ent = (s) => String(s || '').replace(/­/g, '').replace(/&shy;/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&ndash;/g, '–').replace(/&rdquo;/g, '”').replace(/&#(\d+);/g, (_, d) => String.fromCharCode(Number(d)));
const day = (ms) => new Date(ms).toLocaleDateString('sv-SE', { timeZone: 'Europe/Helsinki' });   // the service stores the midnight of Finland
const AMENDED = 'OPH-6013-2026 (11 September 2026)';
const txt = (s) => ent(String(s || '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();

(async () => {
  const frameworks = [], nodes = [], problems = [];
  const buf = await fetchRaw(REG, 'peruste-' + ID + '.json', URL);
  const doc = JSON.parse(buf.toString('utf8'));
  if (doc.voimassaoloLoppuu) problems.push('the document has an end date: it is no longer the one in force');
  if (!/Perusopetuksen opetussuunnitelman perusteet/.test((doc.nimi || {}).fi || '')) problems.push('the document is not the Perusopetuksen opetussuunnitelman perusteet');
  const po = doc.perusopetus;
  const units = new Map(po.vuosiluokkakokonaisuudet.map((v) => { const ys = v.vuosiluokat.map((y) => Number(y.replace('vuosiluokka_', ''))).sort((a, b) => a - b); return [String(v.id), ys[0] + '-' + ys[ys.length - 1]]; }));
  for (const s of SUBJECTS) {
    let sub = po.oppiaineet.find((o) => o.nimi && o.nimi.fi === s.name);
    if (sub && s.syllabus) sub = (sub.oppimaarat || []).find((o) => o.nimi && o.nimi.fi === s.syllabus);
    if (!sub) { problems.push(s.key + ': the subject "' + (s.syllabus || s.name) + '" was not found'); continue; }
    const goalsOf = (o) => JSON.stringify(['1-2', '3-6'].map((band) => { const v = (o.vuosiluokkakokonaisuudet || []).find((x) => units.get(String(x._vuosiluokkaKokonaisuus)) === band) || {}; return [(v.tavoitteet || []).map((t) => txt((t.tavoite || {}).fi).replace(/oppila(sta|ita|s)/g, 'oppilas').replace(/ sekä /g, ' ja ')).sort(), (v.sisaltoalueet || []).map((c) => txt((c.nimi || {}).fi).replace(/:$/, '')).sort()]; }));
    if (s.sameInAll) for (const o of sub.oppimaarat || []) if (goalsOf(o) !== goalsOf(sub)) problems.push(s.key + ': ' + o.nimi.fi + ' has other objectives than the common list');
    let goals = 0, contents = 0;
    for (const band of ['1-2', '3-6']) {
      const v = (sub.vuosiluokkakokonaisuudet || []).find((x) => units.get(String(x._vuosiluokkaKokonaisuus)) === band);
      if (!v) { problems.push(s.key + ': no unit for vuosiluokat ' + band); continue; }
      const area = { id: s.letter + '.' + band, f: s.key, kind: 'area', grade: band, text: (s.syllabus || s.name) + ', vuosiluokat ' + band.replace('-', '–') };
      nodes.push(area);
      const contentIds = new Map();
      const cs = [];
      for (const c of v.sisaltoalueet || []) {
        const name = txt((c.nimi || {}).fi), m = /^S(\d+)\s+(.*)$/.exec(name);
        if (!m) { problems.push(s.key + ' ' + band + ': a content area without its number: "' + name.slice(0, 50) + '"'); continue; }
        contentIds.set(String(c.id), 'S' + m[1]);
        cs.push({ no: Number(m[1]), node: { id: area.id + '.S' + m[1], f: s.key, kind: 'content', grade: band, parent: area.id, label: 'S' + m[1], text: m[2].replace(/:\s*$/, '') + ': ' + txt((c.kuvaus || {}).fi).replace(new RegExp('^S' + m[1] + '\\s+[^:]{3,60}:\\s*'), '') } });   // (the service's description sometimes repeats the heading, and a name may end in a colon)
      }
      const gs = [];
      for (const t of v.tavoitteet || []) {
        const name = txt((t.tavoite || {}).fi), m = /^T(\d+)\s+(.*)$/.exec(name);
        if (!m) { problems.push(s.key + ' ' + band + ': an objective without its number: "' + name.slice(0, 50) + '"'); continue; }
        const linked = (t.sisaltoalueet || []).map((id) => contentIds.get(String(id)));
        if (linked.some((x) => !x)) problems.push(s.key + ' ' + band + ' T' + m[1] + ': it names a content area that this unit does not hold');
        gs.push({ no: Number(m[1]), node: { id: area.id + '.T' + m[1], f: s.key, kind: 'standard', grade: band, parent: area.id, label: 'T' + m[1], contents: linked.filter(Boolean).sort((a, b) => Number(a.slice(1)) - Number(b.slice(1))), text: m[2] } });
      }
      for (const [list, what] of [[gs, 'objectives T'], [cs, 'content areas S']]) {
        list.sort((a, b) => a.no - b.no);
        if (!list.length) problems.push(s.key + ' ' + band + ': no ' + what);
        list.forEach((x, i) => { if (x.no !== i + 1) problems.push(s.key + ' ' + band + ': its ' + what + ' run ' + list.map((y) => y.no).join(' ')); });
      }
      nodes.push(...gs.map((x) => x.node), ...cs.map((x) => x.node));
      goals += gs.length; contents += cs.length;
    }
    frameworks.push({ key: s.key, short: 'OPS 2014', subject: s.subject, title: 'Perusopetuksen opetussuunnitelman perusteet 2014: ' + (s.syllabus || s.name), publisher: 'Opetushallitus', year: '2014', officialDocument: 'https://eperusteet.opintopolku.fi/#/fi/perusopetus/' + ID + '/tiedot', readFrom: URL, accessed: ACCESSED, sha256: sha256(buf),
      version: 'Määräys ' + doc.diaarinumero + ', in force since ' + day(doc.voimassaoloAlkaa) + ' (taken into use in grades 1–6 on 2016-08-01), with the amendments up to ' + AMENDED + '; the service\'s publication of ' + day(doc.viimeisinJulkaisuAika || doc.muokattu), band: 'units of grades: vuosiluokat 1–2 and 3–6',
      ids: 'T (tavoite) and S (sisältöalue) with their numbers are the curriculum\'s own; the subject letters and the band are this registry\'s', citation: 'Perusopetuksen opetussuunnitelman perusteet 2014. Opetushallitus. Määräykset ja ohjeet 2014:96.',
      checkedAgainstPdf: goals + ' objectives and ' + contents + ' content areas read; numbered without a gap in each unit; every objective names content areas of its own unit' });
  }
  // the preschool bands, after the school subjects
  const pre = require('./vasu-fi.js');
  const early = await pre.preschool(problems);
  frameworks.push(...early.frameworks); nodes.push(...early.nodes);
  const seen = new Set();
  for (const n of nodes) { if (seen.has(n.id)) problems.push('two nodes share the id ' + n.id); seen.add(n.id); if (!n.text || n.text.length < 5) problems.push(n.id + ': no wording'); if (/<|&[a-z]+;/.test(n.text)) problems.push(n.id + ': markup is left in the wording'); }
  if (process.argv.includes('--list')) for (const n of nodes) console.log((n.kind === 'area' ? '' : '    ') + n.id + ' [' + n.grade + ']  ' + n.text);
  const cw = crosswalkFromAuthored(REG, nodes);
  problems.push(...cw.problems);
  const katsomus = pre.addRows('crosswalk-katsomus-authored.json', ['ops2014-uskonto', 'ops2014-elamankatsomustieto'], cw.rows, nodes, problems);
  const preschool = pre.addRows('crosswalk-preschool-authored.json', pre.KEYS, cw.rows, nodes, problems);
  for (const m of problems.slice(0, 50)) console.log('FAIL  ' + m);
  const framework = { $comment: 'GENERATED by scripts/curricula/build-fi.js from the Finnish National Agency for Education\'s ePerusteet service (the document named under `frameworks`). The wording of every node is the core curriculum\'s own; it is stored for reference and is never shown to a visitor as a quotation. Do not edit by hand.', locale: 'fi', country: 'FI', frameworks, nodes };
  const crosswalk = cw.rows ? { $comment: 'GENERATED by scripts/curricula/build-fi.js from crosswalk-authored.json (written from the official text by reviewers who teach vuosiluokat 1–3 in Finland): every teaching point → the objectives and content areas it teaches, prepares or extends. The core curriculum places content in units of grades, never in a single year. The rows to uskonto and elämänkatsomustieto and to the preschool documents (grades P and K) come from crosswalk-katsomus-authored.json and crosswalk-preschool-authored.json and stand after the others; `noneSchool` = the point has no counterpart in the other school subjects.', locale: 'fi', points: cw.rows } : null;
  let diff = 0;
  if (!problems.length) diff = writeRegistry(REG, framework, crosswalk, process.argv.includes('--check'));
  const by = {};
  for (const n of nodes) by[n.f + ' ' + n.kind] = (by[n.f + ' ' + n.kind] || 0) + 1;
  console.log('fi framework: ' + nodes.length + ' nodes (' + Object.entries(by).map(([k, v]) => k + ' ' + v).join(', ') + ')');
  for (const f of frameworks) console.log('  ' + f.key + ': ' + f.checkedAgainstPdf + ' — ' + f.version);
  console.log(cw.rows ? 'fi crosswalk: ' + cw.authored + ' points mapped, ' + cw.none + ' with no counterpart' : 'fi: no crosswalk yet');
  for (const [k, c] of [['uskonto + elämänkatsomustieto', katsomus], ['Vasu + esiopetus', preschool]]) console.log('fi crosswalk ' + k + ': ' + c.points + ' points with ' + c.rows + ' rows (' + c.teaches + ' teaches, ' + c.prepares + ' prepares)');
  if (problems.length || diff) { console.log((problems.length + diff) + ' problem(s)'); process.exit(1); }
})().catch((e) => { console.error(e.message); process.exit(1); });
