#!/usr/bin/env node
/**
 * The gates of the curriculum pages (Daily Teaching System, Part 6). HARD in deploy.sh.
 *
 *   Q1  generated   pages.<loc>.json is what assemble.js writes from the registry and the units
 *   Q2  links       every lesson a line names is a lesson of a LIVE unit of the language; every worksheet is published
 *   Q3  no quotation  no line and no page string holds the wording of an objective of its registry (40 characters
 *                   or more of it): a page shows the official code and OUR description, never the official text
 *   Q4  not thin    a page has at least MIN_TAUGHT taught objectives, every line has a description and a lesson or a
 *                   worksheet
 *   Q5  tier truth  no visible string says the material is free
 *   Q8  strings     a language has every string its pages read
 *   Q6  no claim    no string says the pages are approved, endorsed or published by the authors of a framework
 *                   (the one sentence that says they are NOT is the hub note)
 *
 *   node scripts/curriculum-pages/gates.js            every language that has curriculum pages
 *   node scripts/curriculum-pages/gates.js --poison   also proves that each gate fails on a broken copy
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..');
const { assemble, fileText, thin, thinParts } = require('./assemble.js');
const { pagesOf } = require('../units/catalog.js');
const C = path.join(REPO, 'frontend', 'content');
// The worksheet half of Q2 reads the catalogue dump (out/teaching-graph/decks.tsv, written on the PC by
// scripts/teaching-graph/pull-decks.sh). The server has no such file: there this half is NOT run and the gate says
// so; after the deploy scripts/curriculum-pages/live-check.js asks the live site for every worksheet a page links.
const DUMP = path.join(REPO, 'out', 'teaching-graph', 'decks.tsv');
const haveDump = () => fs.existsSync(DUMP);
const readJson = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const NEWER = require('../daily/languages.js');   // (2026-12-28) da, it, es, pt
// (en: 'a free prize' is the trick of a pretend ad the health lesson takes apart, not a claim about our material)
const FREE = { en: /\bfree\b(?! prizes?\b)/i, de: /\b(kostenlos|gratis|umsonst)\b/i, sv: /\b(gratis|kostnadsfri\w*)\b/i, fr: /\b(gratuit\w*|gratis)\b/i, nl: /\b(gratis|kosteloos)\b/i, no: /\b(gratis|kostnadsfri\w*|vederlagsfri\w*)\b/i, fi: require('../assessments/lib/lang.js').FREE_FI, ...NEWER.each('free') };
// one official code as the name of a page: K.CC.A.1, 2.NBT.B.5, RF.1.3.a, 1.2.B
const ONE_CODE = /(^|[\s(])(?:[K1-5]\.[A-Z]{1,3}\.[A-Z]\.\d+|[A-Z]{1,2}\.[K1-5]\.\d+(?:\.[a-z])?|[K1-5]\.\d+\.[A-Z])(?=$|[\s),:])/;
const CLAIM = NEWER.anyOf('claim', /\b(approved|endorsed|certified|published|authorized) by\b|\b(genehmigt|geprüft|zugelassen|anerkannt|empfohlen|herausgegeben) (von|vom|durch)\b|\b(godkän\w+|granskad\w*|rekommendera\w+|utgiv\w+) av\b|(?<![\p{L}])(approuvée?s?|validée?s?|agréée?s?|recommandée?s?|publiée?s?|certifiée?s?) par(?![\p{L}])|\b(goedgekeurd|erkend|aanbevolen|gecertificeerd|uitgegeven|vastgesteld) door\b|\b(godkjent|anbefalt|sertifisert|utgitt|kvalitetssikret) av\b|(?<![\p{L}])(?:opetushallituksen|oph:n|ministeriön|opetusministeriön) (?:hyväksym|laati|suosittele|julkaise|tarkista|vahvista)\p{L}*|(?<![\p{L}])(?:opetushallitus|oph) (?:on )?(?:hyväksy|suosittele|vahvista|tarkasta|tarkista)\p{L}*/iu);
// the hub note says that the pages are NOT the publishers' (the word that says so, per language)
const NOT = { en: /\bnot\b/i, de: /\bnicht\b/i, sv: /\binte\b/i, fr: /\bne\b|\bn['’]|\bni\b/i, nl: /\b(niet|geen)\b/i, no: /\bikke\b/i, fi: /(?<!\p{L})(?:ei|eivät)(?!\p{L})/iu, ...NEWER.each('not') };
// the strings a page of parts reads (a framework without public codes), besides the ones every page reads
const PARTS_KEYS = ['factParts', 'factObjectives', 'partCount', 'unitLine', 'hubPageFactsParts'];
const norm = (s) => String(s).toLowerCase().replace(/[^a-z0-9äöüßåéèáíóúñçàâêëîïôùûœæø]+/gi, ' ').trim();
const { frSpaces } = require('../daily/fr-spaces.js');

function load() {
  const d = {};
  const dir = path.join(C, 'curriculum-pages');
  // every language with strings; one without pages yet has its strings checked all the same (2026-12-21)
  for (const u of fs.readdirSync(dir).filter((x) => /^ui\.[a-z]{2}\.json$/.test(x))) {
    const loc = u.split('.')[1], f = 'pages.' + loc + '.json';
    if (!fs.existsSync(path.join(dir, f))) { d[loc] = { text: null, pages: [], ui: readJson(path.join(dir, u)), units: [] }; continue; }
    d[loc] = { text: fs.readFileSync(path.join(dir, f), 'utf8').replace(/\r\n/g, '\n'), pages: readJson(path.join(dir, f)).pages, ui: readJson(path.join(dir, 'ui.' + loc + '.json')), units: readJson(path.join(C, 'units', 'units.' + loc + '.json')).units };
  }
  for (const f of fs.readdirSync(dir)) { const m = /^pages\.([a-z]{2})\.json$/.exec(f); if (m && !d[m[1]]) d[m[1]] = { text: '', pages: [], ui: {}, units: [] }; }   // pages without strings: Q1 and Q8 say so
  return d;
}
const wordings = new Map();
function wordingOf(reg) {
  if (!wordings.has(reg)) wordings.set(reg, readJson(path.join(C, 'curricula', reg, 'framework.json')).nodes.filter((n) => n.kind !== 'domain' && n.kind !== 'topic').map((n) => norm(n.text)).filter((t) => t.length >= 40));
  return wordings.get(reg);
}

// a numbered goal (the Dutch kerndoelen) is named by its number and a short name of ours, never by its own wording
const texts = new Map();
function objectiveTexts(reg) {
  if (!texts.has(reg)) texts.set(reg, new Set(readJson(path.join(C, 'curricula', reg, 'framework.json')).nodes.filter((n) => ['standard', 'component'].includes(n.kind)).map((n) => norm(n.text))));
  return texts.get(reg);
}

const headings = new Map();
function headingsOf(reg) {
  if (!headings.has(reg)) headings.set(reg, new Set(readJson(path.join(C, 'curricula', reg, 'framework.json')).nodes.filter((n) => ['domain', 'cluster', 'strand', 'topic', 'area', 'subarea'].includes(n.kind)).map((n) => n.text).concat(readJson(path.join(C, 'curricula', reg, 'framework.json')).nodes.flatMap((n) => (n.domain ? n.domain.split(' › ') : []))).flatMap((t) => [t, frSpaces('fr', t)])));   // a French page shows the heading with its no-break spaces
  return headings.get(reg);
}

function run(d, opt = {}) {
  const fails = [];
  const titles = new Map();
  const fail = (gate, what) => fails.push(gate + '  ' + what);
  for (const [loc, L] of Object.entries(d)) {
    if (!FREE[loc] || !NOT[loc]) fail('Q5', loc + ': no word rules for this language (FREE, NOT and CLAIM above)');
    if (!opt.skipGenerated && L.text !== null) { const a = assemble(loc); if (a.problems.length) fail('Q1', loc + ': ' + a.problems[0]); else if (fileText(a.file) !== L.text) fail('Q1', loc + ': pages.' + loc + '.json is not what assemble.js writes'); }
    const lessons = new Set();
    for (const u of L.units) if (u.status === 'live') for (const l of u.lessons) lessons.add(u.slug + '#' + l.n);
    const slugs = haveDump() ? new Set() : null;
    if (slugs) for (const [, pg] of pagesOf(loc)) for (const r of ['core', 'easy', 'hard']) for (const x of pg[r] || []) slugs.add(x.slug);
    for (const [k, v] of Object.entries(L.ui)) {
      if (FREE[loc] && FREE[loc].test(v)) fail('Q5', loc + ' ui.' + k + ' says free');
      if (CLAIM.test(v) && k !== 'hubNote') fail('Q6', loc + ' ui.' + k + ' claims an approval');
    }
    if (!L.ui.hubNote || (NOT[loc] && !NOT[loc].test(L.ui.hubNote))) fail('Q6', loc + ' ui.hubNote does not say that the pages are NOT approved');
    // Q8: a language has every string its pages read (a missing one renders an empty heading or button)
    for (const k of Object.keys(d.en ? d.en.ui : {})) if (!/_[a-z0-9]+(-[a-z0-9]+)*$/.test(k) && !(k in L.ui)) fail('Q8', loc + ' ui.' + k + ' is missing');
    if (L.pages.some((p) => p.mode === 'parts') || loc !== 'en') { for (const k of PARTS_KEYS) if (!L.ui[k]) fail('Q8', loc + ' ui.' + k + ' is missing (a page of parts reads it)'); for (const r of new Set(L.pages.filter((p) => p.mode === 'parts').map((p) => p.registry))) if (!L.ui['set_' + r]) fail('Q8', loc + ' ui.set_' + r + ' is missing'); }
    for (const p of L.pages) {
      const w = loc + ' page ' + p.id;
      const official = wordingOf(p.registry);
      if (p.mode === 'parts' ? thinParts(p.fewGoals ? 'label' : p.partBy, p.counts) : thin(p.counts.taught, p.counts.taught + p.counts.near + p.counts.open)) fail('Q4', w + ': ' + p.counts.taught + ' taught objectives');
      // Q7: the per-code pages (/standards/<code>) own the search for one code; a checklist is named by framework,
      // grade and subject, and no two checklists share a title
      for (const s of [p.title, p.metaTitle]) { if (ONE_CODE.test(s)) fail('Q7', w + ': "' + s.slice(0, 50) + '" is titled with one code'); }
      if (titles.has(loc + ' ' + p.metaTitle)) fail('Q7', w + ': the title of ' + titles.get(loc + ' ' + p.metaTitle)); else titles.set(loc + ' ' + p.metaTitle, p.id);
      for (const s of [p.title, p.metaTitle, p.metaDescription]) { if (FREE[loc] && FREE[loc].test(s)) fail('Q5', w + ': "' + s.slice(0, 50) + '" says free'); if (CLAIM.test(s)) fail('Q6', w + ': "' + s.slice(0, 50) + '" claims an approval'); }
      for (const g of p.groups) for (const it of g.items) {
        const parts = p.mode === 'parts';
        const iw = w + ' ' + (parts ? it.key : it.code);
        if (!parts && !it.text) fail('Q4', iw + ': no description');
        // a page of parts: the line is named by a HEADING of the document, never by the wording of an objective
        if (parts) { if (!it.title || !it.key) fail('Q4', iw + ': a part without its title or anchor'); else if (it.numbered ? objectiveTexts(p.registry).has(norm(it.title)) : !headingsOf(p.registry).has(it.title)) fail('Q3', iw + ': "' + it.title.slice(0, 40) + '" is ' + (it.numbered ? 'the wording of an objective' : 'not a heading of the document')); }
        const itemLessons = parts ? (it.units || []).flatMap((u) => u.lessons.map((l) => ({ unit: u.unit, n: l.n }))) : it.lessons || [];
        if (!itemLessons.length && !(it.papers && it.papers.length)) fail('Q4', iw + ': neither a lesson nor a worksheet');
        for (const l of itemLessons) if (!lessons.has(l.unit + '#' + l.n)) fail('Q2', iw + ': lesson ' + l.n + ' of ' + l.unit + ' is no lesson of a live unit');
        if (slugs) for (const x of it.papers || []) if (!slugs.has(x.core)) fail('Q2', iw + ': the worksheet ' + x.core + ' is not published');
        const t = norm(it.text || '');
        if (t.length >= 40 && official.some((o) => o.includes(t) || t.includes(o))) fail('Q3', iw + ': the description is the wording of an objective');
        if (FREE[loc] && FREE[loc].test(it.text || '')) fail('Q5', iw + ': the description says free');
      }
    }
  }
  return fails;
}

const clone = (x) => JSON.parse(JSON.stringify(x));
const POISONS = [
  ['a pages file edited by hand', 'Q1', (d) => { d.en.text = d.en.text.replace('"taught"', '"Taught"'); }, {}],
  ['a lesson that does not exist', 'Q2', (d) => { const it = d.en.pages[0].groups.flatMap((g) => g.items).find((i) => i.lessons); it.lessons[0].n = 99; }, { skipGenerated: true }],
  ['a worksheet that is not published', 'Q2', (d) => { const it = d.en.pages.flatMap((p) => p.groups.flatMap((g) => g.items)).find((i) => i.papers) || d.en.pages[0].groups[0].items[0]; it.papers = [{ title: 'x', core: 'no-such-page-k999' }]; }, { skipGenerated: true }],
  ['the official wording as a description', 'Q3', (d) => { const p = d.en.pages[0]; const n = readJson(path.join(C, 'curricula', p.registry, 'framework.json')).nodes.find((x) => x.kind === 'standard' && x.text.length > 60); p.groups[0].items[0].text = n.text; }, { skipGenerated: true }],
  ['a thin page', 'Q4', (d) => { d.en.pages[0].counts.taught = 3; }, { skipGenerated: true }],
  ['a line with nothing behind it', 'Q4', (d) => { const it = d.en.pages[0].groups[0].items[0]; delete it.lessons; delete it.papers; }, { skipGenerated: true }],
  ['a title that says free', 'Q5', (d) => { d.en.pages[0].metaTitle = 'Free ' + d.en.pages[0].metaTitle; }, { skipGenerated: true }],
  ['a title that names one code', 'Q7', (d) => { d.en.pages[0].metaTitle = 'K.CC.A.1 Activities and Worksheets'; }, { skipGenerated: true }],
  ['two checklists with one title', 'Q7', (d) => { d.en.pages[1].metaTitle = d.en.pages[0].metaTitle; }, { skipGenerated: true }],
  ['the wording of an objective as the title of a part', 'Q3', (d) => { if (!d.de) return 'skip'; const p = d.de.pages[0]; const n = readJson(path.join(C, 'curricula', p.registry, 'framework.json')).nodes.find((x) => x.kind === 'standard'); p.groups[0].items[0].title = n.text; }, { skipGenerated: true }],
  ['a part with nothing behind it', 'Q4', (d) => { if (!d.de) return 'skip'; const it = d.de.pages[0].groups[0].items[0]; delete it.units; delete it.papers; }, { skipGenerated: true }],
  ['a lesson of a part that does not exist', 'Q2', (d) => { if (!d.de) return 'skip'; d.de.pages[0].groups.flatMap((g) => g.items).find((i) => i.units).units[0].lessons[0].n = 99; }, { skipGenerated: true }],
  ['a missing string', 'Q8', (d) => { if (!d.de) return 'skip'; delete d.de.ui.partCount; }, { skipGenerated: true }],
  ['a hub note that does not say not', 'Q6', (d) => { d.en.ui.hubNote = 'These checklists match lessons to standards.'; }, { skipGenerated: true }],
  // French, Dutch, Norwegian (2026-12-21) and Finnish, each in its own words; the numbered goals of the kerndoelen
  ...Object.entries({ fr: [' Page gratuite.', ' Validée par le ministère.', 'Ces listes relient les leçons au programme.'], nl: [' Gratis te printen.', ' Goedgekeurd door SLO.', 'Deze overzichten koppelen lessen aan de kerndoelen.'], no: [' Helt gratis.', ' Godkjent av Utdanningsdirektoratet.', 'Oversiktene kobler økter til kompetansemålene.'], fi: [' Ilmaiseksi tulostettavissa.', ' Opetushallituksen hyväksymä.', 'Sivut yhdistävät oppitunnit tavoitteisiin.'], ...NEWER.each('poison', (p) => [' ' + p.free, ' ' + p.claim, p.yes]) }).flatMap(([l, W]) => [
    [l + ': a string that says free', 'Q5', (d) => { d[l].ui.hubLead += W[0]; }, { skipGenerated: true }],
    [l + ': a string that claims an approval', 'Q6', (d) => { d[l].ui.hubLead += W[1]; }, { skipGenerated: true }],
    [l + ': a hub note that does not say not', 'Q6', (d) => { d[l].ui.hubNote = W[2]; }, { skipGenerated: true }],
    [l + ': a missing string', 'Q8', (d) => { delete d[l].ui.partCount; }, { skipGenerated: true }],
  ]),
  ['nl: a kerndoel named by its own wording', 'Q3', (d) => { const n = readJson(path.join(C, 'curricula', 'nl', 'framework.json')).nodes.find((x) => x.label && x.kind === 'standard'); const p = clone(d.de.pages.find((x) => x.mode === 'parts')); p.registry = 'nl'; p.groups[0].items[0].numbered = true; p.groups[0].items[0].title = n.text; d.nl.pages = [p]; }, { skipGenerated: true }],
  ['a string that claims an approval', 'Q6', (d) => { d.en.ui.hubLead += ' Approved by the state.'; }, { skipGenerated: true }],
];

if (require.main === module) {
  const d = load();
  const fails = run(d);
  for (const f of fails) console.log('FAIL  ' + f);
  if (fails.length) { console.log(fails.length + ' problem(s)'); process.exit(1); }
  let pages = 0; for (const L of Object.values(d)) pages += L.pages.length;
  if (!haveDump()) console.log('curriculum pages: the worksheet half of Q2 was NOT run (this machine has no catalogue dump; it runs on the PC before a deploy, and the live check follows every worksheet link)');
  if (process.argv.includes('--poison')) {
    if (!haveDump()) { console.log('the poisons need the catalogue dump (PC only)'); process.exit(1); }
    for (const [name, gate, breakIt, opt] of POISONS) {
      const copy = load();
      if (breakIt(copy) === 'skip') { console.log('POISON SKIPPED  ' + name + ' (no page of that kind)'); continue; }
      const got = run(copy, opt);
      if (!got.some((f) => f.startsWith(gate + ' '))) { console.log('POISON NOT CAUGHT  ' + name + ' (' + gate + ')'); process.exit(1); }
    }
    console.log('curriculum pages: ' + POISONS.length + ' poisons, each caught by its gate');
  }
  console.log('curriculum pages: ' + pages + ' page(s) in ' + Object.values(d).filter((L) => L.pages.length).length + ' language(s); all gates pass');
}
module.exports = { run, load };
