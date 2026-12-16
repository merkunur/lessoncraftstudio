/**
 * The German PRESCHOOL band (German C1, 2026-12-16): the Kita plans that govern the years from age 3 to school entry,
 * the Vorschuljahr included, read from the official documents into the German registries beside the school plans.
 * Every node carries grade "P". Used by build-de.js, build-de-nw.js and build-de-sn.js.
 *
 *   de     jfmk-gemeinsamer-rahmen    Gemeinsamer Rahmen der Länder für die frühe Bildung in Kindertageseinrichtungen
 *                                     (JMK/KMK 2004 in the version of 06.05.2021 (JFMK) and 24.03.2022 (KMK)), kmk.org
 *   de-nw  bildungsgrundsaetze-nrw    Bildungsgrundsätze für Kinder von 0 bis 10 Jahren in Kindertagesbetreuung und
 *                                     Schulen im Primarbereich in NRW (MKJFGFI and MSB, 1. Ausgabe, Stand 10/26)
 *   de-sn  saechsischer-bildungsplan  Der Sächsische Bildungsplan – ein Leitfaden für pädagogische Fachkräfte in Krippen,
 *                                     Kindergärten und Horten sowie für Kindertagespflege (SMK, 2011)
 *   (de-by: the Bayerischer Bildungs- und Erziehungsplan is NOT registered: its publisher, the IFP, offers the current
 *   edition (11th, 2024) only as an online flipbook, no PDF, and the imprint forbids digital copies and storage; the
 *   flipbook's vector text also drops every ligature. Nothing was substituted.)
 *
 * Each document is one framework per subject, as the BNCC is in build-pt.js: `<key>` (subject preschool, owed) holds
 * every Bildungsbereich except the aesthetic ones (`<key>-arts`, subject arts) and movement (`<key>-pe`, subject pe),
 * which are listed but not owed (scripts/daily/curriculum-breadth.js). Religion/values, media, health and the like
 * stay preschool.
 *
 * WHICH LINES ARE OBJECTIVES (the lines a plan states for the CHILD, never its questions or tasks for the educator):
 *  - Gemeinsamer Rahmen: the plan is prose; its section 3.2 names seven Bildungsbereiche (and, in its opening, the
 *    "Erfahrungsfeld Lebenspraxis"). The objectives are the sentences of each Bildungsbereich that state a content the
 *    child learns, does or develops (listed below by their first words, each read whole from the PDF); sentences about
 *    settings, staff, parents, cooperation or the reasons for a field are not objectives. The one sentence about
 *    infants (voices and faces of carers, pointing) is out of band; section 3.3.3 (children under three) is not read.
 *  - Bildungsgrundsätze NRW (edition 10/26): each Bildungsbereich has a summary (principles), a background (prose) and
 *    an "Umsetzung" of titled lists. The objectives are the Umsetzung bullets whose actor is the CHILD: a bullet
 *    opening with "Kinder" / "Alle Kinder" / "Ältere Kinder" / "Jedes Kind" (not "… werden …" / "… erhalten …" / "… haben …",
 *    what is done for the child), a bullet "Sie …" that continues such a bullet, and the infinitive bullets that name
 *    the child's own activity (Naturwissenschaft und Technik, Esskultur: listed in CHILD_INFINITIVE). The bullets that
 *    describe what adults do or provide (rooms, materials, "Fach- und Lehrkräfte …", passive voice) are not.
 *  - Sächsischer Bildungsplan: each Bildungsbereich's chapter "Inhalte des Bereichs" names its contents as headings
 *    (Körper, Bewegung, Gesundheit; … Messen, Wiegen, Vergleichen …): these content dimensions are the objectives; the
 *    plan states no lists of goals, its margin keywords mix child and educator, and its questions are addressed to the
 *    educator. The supplements for Kindertagespflege (x.x.5) and Hort (x.x.6, school age) are not read; the annex
 *    "Religiöse Grunderfahrungen und Werteentwicklung" is a Bildungsbereich of its own and is read the same way.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { REPO, ROOT, sha256, fetchRaw, pdfText, flat, inPdf } = require('./lib.js');
const ACCESSED = '2026-12-16';
const SUBJECT = { '': 'preschool', arts: 'arts', pe: 'pe' };
const keyOf = (base, s) => (s ? base + '-' + s : base);

/** the lines of a PDF with their font (pdf-lines.py, made once) */
function linesOf(reg, file) {
  const dir = path.join(REPO, 'out', 'curricula', reg);
  const f = path.join(dir, file.replace(/\.pdf$/, '.lines.json'));
  if (!fs.existsSync(f)) require('child_process').execFileSync('python', ['-I', path.join(__dirname, 'pdf-lines.py'), path.join(dir, file), f], { stdio: 'ignore' });
  return JSON.parse(fs.readFileSync(f, 'utf8')).pages;
}
/** the PDF's text in pdftotext's layout mode (each printed line kept, hyphens at line ends kept) */
function layoutText(reg, file) {
  const dir = path.join(REPO, 'out', 'curricula', reg);
  const f = path.join(dir, file.replace(/\.pdf$/, '.layout.txt'));
  if (!fs.existsSync(f)) require('child_process').execFileSync('pdftotext', ['-enc', 'UTF-8', '-layout', path.join(dir, file), f], { stdio: 'ignore' });
  return fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n');
}
/**
 * printed lines → one text: a word broken at a line end is put together again ("Bewegungs-" / "freude"), a hyphen
 * before a capital is kept ("MINT-" / "Bereich"), a suspended hyphen before "und"/"oder"/"bzw."/"sowie" keeps its
 * space ("Erzähl-" / "und Schriftkultur")
 */
const join = (ls) => ls.map((s) => s.trim()).join('\n')
  .replace(/([A-Za-zÄÖÜäöüß])[-‐]\n(und|oder|bzw\.|sowie)\b/g, '$1- $2')
  .replace(/([A-Za-zÄÖÜäöüß])[-‐]\n([A-ZÄÖÜ])/g, '$1-$2')
  .replace(/([a-zäöüß])[-‐]\n([a-zäöüß])/g, '$1$2').replace(/\n/g, ' ').replace(/\s+/g, ' ').trim();
/** one framework entry per subject the document's nodes use */
function metas(base, nodes, common) {
  return ['', 'arts', 'pe'].filter((s) => nodes.some((n) => n.f === keyOf(base, s))).map((s) => Object.assign({ key: keyOf(base, s) }, common, { subject: SUBJECT[s],
    part: s === 'arts' ? 'the aesthetic Bildungsbereiche (music, art, dance, theatre): listed, not owed' : s === 'pe' ? 'movement: listed, not owed' : 'every other Bildungsbereich' }));
}

// ───────────────────────────── Gemeinsamer Rahmen (registry de) ─────────────────────────────
const GR = {
  key: 'jfmk-gemeinsamer-rahmen', file: 'jfmk-gemeinsamer-rahmen.pdf',
  url: 'https://www.kmk.org/fileadmin/veroeffentlichungen_beschluesse/2004/2004_06_03-Fruehe-Bildung-Kindertageseinrichtungen.pdf',
  title: 'Gemeinsamer Rahmen der Länder für die frühe Bildung in Kindertageseinrichtungen',
  // section, its title (the 3.2 opening has none: the plan calls it "Erfahrungsfeld Lebenspraxis"), the subject part
  // ('' preschool, arts, pe) and the first words of each objective sentence ('pe:' marks one of another part)
  sections: [
    ['3.2.0', 'Erfahrungsfeld Lebenspraxis', '', ['Bei der Gestaltung des pädagogischen Alltags sollen die Kinder', 'Beispielhaft ist die Teilhabe', 'Lebenspraktische Kompetenzen sind auch außerhalb', 'Zu den lebenspraktischen Kompetenzbereichen zählen']],
    ['3.2.1', 'Alltagsintegrierte sprachliche Bildung und Kommunikation', '', ['Die entwicklungsgerechte Unterstützung des Spracherwerbs', 'Zentraler Bestandteil sprachlicher Bildung', 'Bevor in der Primarstufe', 'Dabei wird in der sprachlichen Interaktion']],
    ['3.2.2', 'Personale und sozial-emotionale Entwicklung, Werteorientierung und Religiösität, kultursensitive Kompetenzen', '', ['Zur Unterstützung der personalen Entwicklung', 'Um ein verantwortungsvolles Mitglied', 'Zur Wertebildung und -erziehung', 'Der Erwerb kultursensitiver Kompetenzen', 'Dazu zählt auch die Toleranz']],
    ['3.2.3', 'MINT – Mathematik, Informatik, Naturwissenschaft und Technik', '', ['Deshalb sollten die kindliche Neugier', 'Kinder hinterfragen Beobachtetes', 'Bereits früh entwickeln Kinder', 'Der entwicklungsangemessene Umgang begünstigt', 'Zum MINT-Bereich gehört auch', 'Im Umgang mit den klassischen', 'Kinder entwickeln ein positives Bewusstsein', 'Informationstechnische Geräte ermöglichen']],
    ['3.2.4', 'Medien und digitale Bildung', '', ['Zentrale Herausforderung ist es', 'Gleichzeitig ist die entwicklungsangemessene', 'Medien kompetent zu nutzen', 'Dabei geht es primär darum', 'Sie lernen dabei auch', 'Medienkompetenz in der Kindertageseinrichtung']],
    ['3.2.5', 'Ästhetische Bildung', 'arts', ['Von Beginn an nimmt das Kind', 'Ästhetische Bildung fördert Fantasie', 'Jedes Kind muss eigene', 'Auch die kulturelle Identität', 'Ästhetische Bildung umfasst insbesondere', 'Die vielfältigen Bereiche der ästhetischen']],
    ['3.2.6', 'Körper, Bewegung, Gesundheit, Prävention', '', ['Ausgehend vom eigenen Körper', 'Das Kind lernt, Verantwortung', 'pe:Darüber hinaus ist es ein Grundbedürfnis', 'pe:Bewegung und Bewegungserfahrungen sind', 'Hierbei ist ein Voneinander-', 'Kindertageseinrichtungen sind Orte, an denen Kinder']],
    ['3.2.7', 'Umweltbildung und Bildung für nachhaltige Entwicklung', '', ['Den Kindern ist die Begegnung', 'Zentrale Aspekte dabei sind', 'Die Vermittlung nachhaltiger Lebensweisen', 'Kinder, ihre Eltern und Fachkräfte werden']],
  ],
};
/** the end of the sentence that begins at `from`: a full stop outside brackets, not after a one-letter or a known abbreviation, before a capital or the end */
function sentenceEnd(t, from) {
  let depth = 0;
  for (let j = from; j < t.length; j++) {
    const c = t[j];
    if (c === '(') depth++;
    else if (c === ')') depth = Math.max(0, depth - 1);
    else if ((c === '.' || c === '!' || c === '?') && depth === 0) {
      if (/(?:^|[\s(])(?:[A-Za-zÄÖÜäöü]|bzw|vgl|ca|etc|ggf|usw)$/.test(t.slice(from, j))) continue;
      if (j === t.length - 1 || /^\s+[A-ZÄÖÜ„"]/.test(t.slice(j + 1, j + 4))) return j + 1;
    }
  }
  return t.length;
}
async function gemeinsamerRahmen(problems) {
  const reg = 'de';
  const buf = await fetchRaw(reg, GR.file, GR.url);
  const plain = pdfText(reg, GR.file);
  const P = (m) => problems.push(GR.key + ': ' + m);
  if (!plain.trim().startsWith(GR.title)) P('the PDF does not open with its title');
  const version = (/\(Beschluss der JMK[^\n]*?\)\)/.exec(plain.slice(0, 600)) || [''])[0].replace(/^\(|\)$/g, '');
  if (!/24\.03\.2022 \(KMK\)/.test(version)) P('the PDF does not name the version of 24.03.2022 (KMK): "' + version + '"');
  // the chapter is read from the layout reading, which keeps every printed line and its hyphen ("Erzähl-" / "und
  // Schriftkultur": the plain reading glues the two); the plain reading is the second, independent one
  const lines = layoutText(reg, GR.file).split('\n');
  const toc = flat(plain.slice(0, plain.indexOf('1. Vorbemerkung', 300) > 0 ? plain.indexOf('1. Vorbemerkung', 300) : 3000));
  // the chapter 3.2 (the table of contents names it with dots and a page number; the chapter's own line stands alone)
  const from = lines.findIndex((l) => /^3\.2 Bildungsbereiche$/.test(l.trim()));
  if (lines.findIndex((l, i) => i > from && /^3\.2 Bildungsbereiche$/.test(l.trim())) >= 0) P('the chapter 3.2 is named twice as a line of its own');
  const to = lines.findIndex((l, i) => i > from && /^3\.3 Gestaltung der pädagogischen Arbeit/.test(l.trim()));
  if (from < 0 || to < 0) { P('the chapter 3.2 was not found in the PDF\'s text'); return { frameworks: [], nodes: [] }; }
  const chapter = join(lines.slice(from + 1, to).map((l) => l.replace(/\f/g, '')).filter((l) => !/^\s*\d{1,2}\s*$/.test(l)));
  const lf = flat(plain);
  const nodes = [];
  let found = 0, partly = 0, count = 0;
  const heads = GR.sections.slice(1).map(([no, title]) => { const m = new RegExp(no.replace(/\./g, '\\.') + '\\.? ' + title.slice(0, 12)).exec(chapter); if (!m) P(no + ' "' + title + '": its heading is not in the chapter'); return m ? m.index : -1; });
  GR.sections.forEach(([no, title, part, starts], si) => {
    const a = si === 0 ? 0 : heads[si - 1], b = si < heads.length ? heads[si] : chapter.length;
    if (a < 0 || b < 0) return;
    let text = chapter.slice(a, b);
    if (si > 0) { text = text.replace(new RegExp('^' + no.replace(/\./g, '\\.') + '\\.? '), ''); if (!text.startsWith(title)) P(no + ': its heading does not read "' + title + '"'); text = text.slice(title.length).trim(); }
    else if (!/Das Erfahrungsfeld Lebenspraxis/.test(text)) P('3.2: the opening does not name the "Erfahrungsfeld Lebenspraxis"');
    if (si > 0 && !toc.includes(flat(no + title).slice(0, 30)) && !toc.includes(flat(title).slice(0, 30))) P(no + ': the table of contents does not list "' + title + '"');
    const area = { id: 'GR.' + no, f: keyOf(GR.key, part), kind: 'area', grade: 'P', text: title };
    nodes.push(area);
    let n = 0;
    for (const s of starts) {
      const [sp, words] = /^(pe|arts):/.test(s) ? [s.split(':')[0], s.slice(s.indexOf(':') + 1)] : [part, s];
      const at = text.indexOf(words);
      if (at < 0 || text.indexOf(words, at + 1) >= 0) { P(no + ': the sentence "' + words + '…" is ' + (at < 0 ? 'not in' : 'twice in') + ' the section'); continue; }
      const sentence = text.slice(at, sentenceEnd(text, at)).trim();
      if (!/[.!?]$/.test(sentence) || sentence.length < 40) P(no + ': the sentence "' + words + '…" does not end as a sentence');
      const hit = inPdf(lf, sentence);
      if (hit) { found++; if (hit === 1) partly++; } else P(no + ': "' + words + '…" is not found in the second reading of the PDF');
      nodes.push({ id: area.id + '.' + (++n), f: keyOf(GR.key, sp), kind: 'standard', grade: 'P', parent: area.id, text: sentence });
      count++;
    }
  });
  const common = { short: 'Gemeinsamer Rahmen (JFMK/KMK)', title: GR.title, publisher: 'Jugend- und Familienministerkonferenz (JFMK) und Kultusministerkonferenz (KMK); veröffentlicht vom Sekretariat der Kultusministerkonferenz', year: '2022',
    officialDocument: GR.url, readFrom: GR.url, accessed: ACCESSED, sha256: sha256(buf), version,
    band: 'the Kita years from age 3 to school entry, the Vorschuljahr included: grade P; the sentence on infants (3.2.1) and section 3.3.3 (children under three) are left out; the Hort is not read',
    ids: 'the section numbers 3.2.1 … 3.2.7 are the plan\'s own (3.2.0 = the opening of 3.2, the "Erfahrungsfeld Lebenspraxis"); the number of an objective inside its section is this registry\'s',
    objectives: 'the plan is prose: the sentences of each Bildungsbereich that state a content the child learns, does or develops, each read whole from the PDF; sentences about settings, staff, parents and reasons are not objectives',
    citation: 'Gemeinsamer Rahmen der Länder für die frühe Bildung in Kindertageseinrichtungen. ' + version + '. Kultusministerkonferenz.',
    checkedAgainstPdf: count + ' objective sentences read whole from chapter 3.2 of the PDF, each under the heading of its section (titles checked against the table of contents); ' + found + ' found again in a second reading of the PDF (pdftotext\'s plain mode)' + (partly ? ' (' + partly + ' by their beginning only)' : '') };
  return { frameworks: metas(GR.key, nodes, common), nodes };
}

// ───────────────────────────── Bildungsgrundsätze NRW (registry de-nw) ─────────────────────────────
const BG = {
  key: 'bildungsgrundsaetze-nrw', file: 'bildungsgrundsaetze.pdf', url: 'https://www.mkjfgfi.nrw/system/files/media/document/file/bildungsgrundsaetze.pdf',
  title: 'Bildungsgrundsätze für Kinder von 0 bis 10 Jahren in Kindertagesbetreuung und Schulen im Primarbereich in Nordrhein-Westfalen',
  // the ten Bildungsbereiche in the plan's order (its own numbers 1-10) and the part of each
  areas: [['Sprache und Kommunikation', ''], ['Bewegung', 'pe'], ['Körper und Gesundheit', ''], ['Gemeinschaft und Demokratie', ''], ['Kulturelle Bildung', 'arts'], ['Religion und Werteorientierung', ''], ['Mathematik', ''], ['Naturwissenschaft und Technik', ''], ['Umwelt und Nachhaltigkeit', ''], ['Medien und digitale Bildung', '']],
};
/** bullets without a subject that name the child's own activity (the first words of each) */
const CHILD_INFINITIVE = [
  'Internationale Esskulturen und vielfältige Gerichte kennenlernen',
  'Vorgänge in der Natur wahrnehmen', 'Unterschiede und Veränderungen beobachten', 'Langzeitbeobachtungen durchführen', 'Digitale Hilfsmittel nutzen: Mikroskope', 'Beobachtungen in Zeichnungen, Fotos oder Videos festhalten',
  'Eigene Fragen formulieren', 'Hypothesen bilden und einfache Wenn-dann-Beziehungen', 'In Forscherdialogen Hypothesen ausdrücken', 'Digitale Medien einsetzen, z. B. Sprachaufnahmen',
  'Alltagsnahe Versuche durchführen', 'Die Küche als Labor nutzen', 'Mit Alltagsmaterialien experimentieren', 'Digitale Werkzeuge erproben', 'Ergebnisse dokumentieren, z. B. mit Fotos',
  'Mit Bau- und Konstruktionsmaterialien Türme', 'Eigene Erfindungen mit Baukästen', 'Alte Geräte auseinandernehmen',
  'Beobachtungen und Ergebnisse in Zeichnungen', 'Bisherige Regeln und Annahmen von beobachtbaren Phänomenen hinterfragen',
];
const CHILD = /^(?:Alle |Ältere )?Kinder (?!werden\b|erhalten\b|haben\b)|^Jedes Kind (?!wird\b|erhält\b|hat\b)/;
const CHILD_SUBJECT = /^(?:Alle |Ältere )?Kinder\b|^Jedes Kind\b/;
async function bildungsgrundsaetzeNrw(problems) {
  const reg = 'de-nw';
  const buf = await fetchRaw(reg, BG.file, BG.url);
  const P = (m) => problems.push(BG.key + ': ' + m);
  const plain = pdfText(reg, BG.file);
  if (!flat(plain.slice(0, 400)).startsWith(flat(BG.title))) P('the PDF does not open with its title');
  const stand = (/(\d+)\. Ausgabe, Stand (\d{2}\/\d{2})/.exec(plain) || []);
  if (!stand[0]) P('the imprint does not name its edition ("… Ausgabe, Stand …")');
  const pages = linesOf(reg, BG.file);
  // reading order: page, half of the spread, column, line
  const all = [];
  for (const p of pages) for (const l of p.lines) {
    const half = l[0] < p.width / 2 ? 0 : 1, lx = l[0] - half * p.width / 2;
    all.push({ page: p.n, half, col: lx < 240 ? 0 : 1, x: l[0], y: l[1], text: l[4], font: l[5], size: l[6], bold: l[7] });
  }
  all.sort((a, b) => a.page - b.page || a.half - b.half || a.col - b.col || a.y - b.y || a.x - b.x);
  const overview = all.findIndex((r) => r.text === 'Die Bildungsbereiche im Überblick' && r.size >= 19);
  if (overview < 0) { P('the chapter "C. Inhalte und Themen: Die Bildungsbereiche" was not found'); return { frameworks: [], nodes: [] }; }
  const titleAt = [];
  for (let i = overview + 1; i < all.length; i++) if (all[i].size === 14 && all[i].bold) titleAt.push(i);
  const names = titleAt.map((i) => all[i].text);
  if (names.join('|') !== BG.areas.map((a) => a[0]).join('|')) P('the chapter\'s Bildungsbereiche read ' + names.join(', '));
  const nodes = [];
  let glyphs = 0, read = 0, kept = 0, starts = 0;
  const usedInf = new Set();
  BG.areas.forEach(([name, part], ai) => {
    const end = ai + 1 < titleAt.length ? titleAt[ai + 1] : all.findIndex((r) => r.text === 'Impressum' && r.size > 20);
    const u = all.findIndex((r, i) => i > titleAt[ai] && i < end && /^Umsetzung: Bildungsbereich /.test(r.text));
    if (u < 0) { P(name + ': no "Umsetzung" part'); return; }
    if (flat(all[u].text.replace('Umsetzung: Bildungsbereich ', '')).slice(0, 8) !== flat(name).slice(0, 8)) P(name + ': its Umsetzung is titled "' + all[u].text + '"');
    // (the background prose may fill the other column of the same half page above the Umsetzung's title)
    const U = all[u];
    const rows = all.slice(u + 1, end).filter((r) => !/^\d{1,3}$/.test(r.text) && !(r.page === U.page && r.half === U.half && r.y < U.y));
    // a bullet's glyph stands alone; its text stands 18 points to the right; a title stands where the glyphs stand
    const gx = rows.filter((r) => r.text === '•').map((r) => r.page + ':' + Math.round(r.x));
    const atGlyph = (r) => gx.some((g) => { const [pg, x] = g.split(':').map(Number); return pg === r.page && Math.abs(x - r.x) <= 3; });
    const area = { id: 'BG.' + (ai + 1), f: keyOf(BG.key, part), kind: 'area', grade: 'P', label: String(ai + 1), text: name };
    nodes.push(area);
    let head = null, cur = null, lastHead = null;
    const subs = [];
    for (const r of rows) {
      if (r.text === '•') { glyphs++; if (!head) { P(name + ' (page ' + r.page + '): a bullet before any title'); continue; } cur = { lines: [], page: r.page, x: r.x }; head.bullets.push(cur); continue; }
      if (atGlyph(r)) {
        if (lastHead && !cur && lastHead.page === r.page && r.y - lastHead.y < 20 && head) head.text += ' ' + r.text;
        else { head = { text: r.text, bullets: [] }; subs.push(head); }
        lastHead = r; cur = null; continue;
      }
      if (cur && cur.page === r.page && Math.abs(r.x - cur.x - 18) <= 4) { cur.lines.push(r.text); lastHead = null; continue; }
      if (cur && Math.abs(r.x - cur.x - 18) <= 4) { cur.lines.push(r.text); lastHead = null; continue; }   // a bullet that runs on to the next page
      P(name + ' (page ' + r.page + '): a line that is neither a title nor part of a bullet: "' + r.text.slice(0, 50) + '"');
    }
    subs.forEach((s, si) => {
      const sub = { id: area.id + '.' + (si + 1), f: area.f, kind: 'subarea', grade: 'P', parent: area.id, text: s.text };
      nodes.push(sub);
      if (!s.bullets.length) P(name + ' "' + s.text + '": a title without a bullet');
      let antecedent = null;
      s.bullets.forEach((b, bi) => {
        const t = join(b.lines);
        read++;
        if (!t) { P(sub.id + ': an empty bullet'); return; }
        if (/^Sie\b/.test(t) === false) antecedent = t;
        const inf = CHILD_INFINITIVE.find((w) => t.startsWith(w));
        if (inf) usedInf.add(inf);
        const child = CHILD.test(t) || !!inf || (/^Sie (?!werden\b|erhalten\b|haben\b)/.test(t) && antecedent !== null && (CHILD_SUBJECT.test(antecedent) || CHILD_INFINITIVE.some((w) => antecedent.startsWith(w))));
        if (!child) return;
        kept++;
        if (!flat(plain).includes(flat(t).slice(0, 20))) P(sub.id + '.' + (bi + 1) + ': does not begin as a line of the plain reading of the PDF');
        else starts++;
        nodes.push({ id: sub.id + '.' + (bi + 1), f: area.f, kind: 'standard', grade: 'P', parent: sub.id, text: t });
      });
    });
  });
  for (const w of CHILD_INFINITIVE) if (!usedInf.has(w)) P('the infinitive bullet "' + w + '…" was not found');
  if (glyphs !== read) P('the Umsetzung parts hold ' + glyphs + ' bullets, ' + read + ' were read');
  const common = { short: 'Bildungsgrundsätze NRW', title: BG.title, publisher: 'Ministerium für Kinder, Jugend, Familie, Gleichstellung, Flucht und Integration und Ministerium für Schule und Bildung des Landes Nordrhein-Westfalen', year: '2026',
    officialDocument: BG.url, readFrom: BG.url, accessed: ACCESSED, sha256: sha256(buf), version: (stand[0] || '?') + ' (the second revision of the Bildungsgrundsätze first published in 2010)',
    band: 'the plan covers ages 0 to 10; grade P is given to the Kita lines (ages 3 to school entry, the Vorschuljahr included); lines naming only the school or the under-threes were looked for: the child lines of the Umsetzung name neither alone',
    ids: 'the number of a Bildungsbereich (1-10) is the plan\'s own (shown as `label`); the number of a titled list inside its Umsetzung and of a bullet inside its list (counting every bullet, the adults\' too) are this registry\'s',
    objectives: 'the Umsetzung bullets whose actor is the child (opening with "Kinder", "Alle Kinder", "Ältere Kinder", "Jedes Kind", not passive; "Sie …" continuing such a bullet; the infinitive bullets naming the child\'s own activity); the bullets on what adults do or provide are not objectives, nor the summaries (principles) and the background prose',
    citation: BG.title + '. ' + (stand[0] || '') + '. Düsseldorf: MKJFGFI und MSB NRW. www.mkjfgfi.nrw',
    checkedAgainstPdf: kept + ' objectives from the ' + read + ' bullets of the ten Umsetzung parts (every bullet glyph read: ' + glyphs + '), each told apart by where it stands on the page; ' + starts + ' begin as a printed line of pdftotext\'s reading of the same PDF' };
  return { frameworks: metas(BG.key, nodes, common), nodes };
}

// ───────────────────────────── Sächsischer Bildungsplan (registry de-sn) ─────────────────────────────
const SN = {
  key: 'saechsischer-bildungsplan', file: 'saechsischer-bildungsplan.pdf',
  url: 'https://www.kita-bildungsserver.de/wp-content/themes/kita-bildungsserver.de/inc/dokumente_zum_download_ausliefern.inc.php?did=37',
  page: 'https://www.kita-bildungsserver.de/publikationen/dokumente-zum-download/download-starten/?did=37',
  title: 'Der Sächsische Bildungsplan – ein Leitfaden für pädagogische Fachkräfte in Krippen, Kindergärten und Horten sowie für Kindertagespflege',
  // the six Bildungsbereiche (chapter 2) and the annex's religious one; the part of each, and of a single content
  areas: [['2.1', 'Somatische Bildung', '', { Bewegung: 'pe' }], ['2.2', 'Soziale Bildung', ''], ['2.3', 'Kommunikative Bildung', ''], ['2.4', 'Ästhetische Bildung', 'arts'], ['2.5', 'Naturwissenschaftliche Bildung', ''], ['2.6', 'Mathematische Bildung', ''], ['Anhang', 'Religiöse Grunderfahrungen und Werteentwicklung', '']],
};
async function saechsischerBildungsplan(problems) {
  const reg = 'de-sn';
  const buf = await fetchRaw(reg, SN.file, SN.url);
  const P = (m) => problems.push(SN.key + ': ' + m);
  const plain = pdfText(reg, SN.file);
  if (!flat(plain.slice(0, 600)).includes(flat(SN.title))) P('the PDF\'s title page does not read "' + SN.title + '"');
  if (!/Herausgeber: Sächsisches Staatsministerium für Kultus/.test(plain.slice(0, 4000))) P('the PDF does not name the SMK as its editor');
  const year = (/© (\d{4}) verlag das netz/.exec(plain.slice(0, 4000)) || [])[1];
  if (!year) P('the PDF does not give the year of its edition');
  const plainFlat = flat(plain);
  const pages = linesOf(reg, SN.file);
  const all = [];
  for (const p of pages) for (const l of p.lines) all.push({ page: p.n, x: l[0], y: l[1], text: l[4], font: l[5], size: l[6] });
  all.sort((a, b) => a.page - b.page || a.y - b.y || a.x - b.x);
  const body = all.filter((r) => r.page > 10);   // after the table of contents
  const nodes = [];
  let count = 0;
  for (const [no, name, part, parts] of SN.areas) {
    // the area's title (24 pt; a long one runs over two lines), then its contents: from "<no>.3 Inhalte des Bereichs"
    // to "<no>.4"; in the annex from "Inhalte des Bereichs: Religiöse Bildung" to "Ausblick"
    const big = body.filter((r) => r.size === 24);
    const ti = big.findIndex((r, i) => (no === 'Anhang' ? r.text === 'Religiöse Grunderfahrungen' : r.text.startsWith(no + ' ')));
    if (ti < 0) { P(no + ' ' + name + ': its title was not found'); continue; }
    let title = big[ti].text.replace(/^2\.\d /, '');
    if (big[ti + 1] && big[ti + 1].page === big[ti].page && !/^\d/.test(big[ti + 1].text) && big[ti + 1].y - big[ti].y < 40) title += ' ' + big[ti + 1].text;
    if (title !== name) P(no + ': the title reads "' + title + '"');
    const isFrom = no === 'Anhang' ? (r) => r.text === 'Inhalte des Bereichs: Religiöse Bildung' : (r) => r.size === 12.5 && r.text === no + '.3 Inhalte des Bereichs';
    const isTo = no === 'Anhang' ? (r) => r.text === 'Ausblick' : (r) => r.size === 12.5 && r.text.startsWith(no + '.4');
    const a = body.findIndex(isFrom), b = body.findIndex((r, i) => i > a && isTo(r));
    if (a < 0 || b < 0) { P(no + ': the part "Inhalte des Bereichs" was not found'); continue; }
    const heads = [];
    for (const r of body.slice(a + 1, b)) {
      if (r.font !== 'Formata-Regular' || r.size !== 11 || /^\d{1,3}$/.test(r.text)) continue;
      const last = heads[heads.length - 1];
      if (last && last.page === r.page && r.y - last.y < 16) { last.text += ' ' + r.text; last.y = r.y; } else heads.push({ page: r.page, y: r.y, text: r.text });
    }
    if (heads.length < 2) P(no + ': ' + heads.length + ' content heading(s) read');
    const area = { id: 'SBP.' + (no === 'Anhang' ? 'A' : no), f: keyOf(SN.key, part), kind: 'area', grade: 'P', label: no, text: name };
    nodes.push(area);
    heads.forEach((h, i) => {
      const sp = (parts && parts[h.text]) || part;
      if (!plainFlat.includes(flat(h.text).slice(0, 20))) P(no + ' "' + h.text + '": not a line of the plain reading of the PDF');
      nodes.push({ id: area.id + (no === 'Anhang' ? '.' : '.3.') + (i + 1), f: keyOf(SN.key, sp), kind: 'standard', grade: 'P', parent: area.id, text: h.text });
      count++;
    });
    if (parts) for (const k of Object.keys(parts)) if (!heads.some((h) => h.text === k)) P(no + ': the content "' + k + '" was not read');
  }
  const common = { short: 'Sächsischer Bildungsplan', title: SN.title, publisher: 'Sächsisches Staatsministerium für Kultus (Herausgeber); verlag das netz, Weimar/Berlin', year: year || '?',
    officialDocument: SN.url, readFrom: SN.url, publisherPage: SN.page, accessed: ACCESSED, sha256: sha256(buf), version: 'the edition of ' + (year || '?') + ' (ISBN 978-3-86892-059-8), as the SMK\'s Kita-Bildungsserver serves it for download',
    band: 'Krippe, Kindergarten and Hort in one plan: grade P is given to the contents of the six Bildungsbereiche and the annex, which hold for the Kita years (ages 3 to school entry, the Vorschuljahr included); the supplements for Kindertagespflege (x.x.5) and for the Hort (x.x.6, school age) are left out',
    ids: 'the Bildungsbereich numbers 2.1 … 2.6 are the plan\'s own (shown as `label`; the annex\'s religious Bildungsbereich is labelled "Anhang"); SBP.2.6.3.n is the n-th content of section 2.6.3 "Inhalte des Bereichs", numbered by this registry',
    objectives: 'the content headings of each Bildungsbereich\'s "Inhalte des Bereichs" (the plan states no lists of goals for the child; its questions are addressed to the educator and its margin keywords mix both)',
    citation: 'Sächsisches Staatsministerium für Kultus (Hrsg.): ' + SN.title + '. Weimar/Berlin: verlag das netz, ' + (year || '') + '.',
    checkedAgainstPdf: count + ' contents read as the headings set in the plan\'s heading face inside each "Inhalte des Bereichs"; each begins as a line of pdftotext\'s reading of the same PDF; every Bildungsbereich holds two or more' };
  return { frameworks: metas(SN.key, nodes, common), nodes };
}

// ───────────────────────────── the authored preschool crosswalk ─────────────────────────────
/**
 * frontend/content/curricula/<reg>/crosswalk-preschool-authored.json → the rows added to the registry's crosswalk
 * (written by hand, point by point, from the Kita plan's text; read the file's $comment). A row names an objective
 * (kind standard) of the preschool frameworks, `teaches` or `prepares`; each point says why in one line. The rows are
 * added after the point's school rows; a point that had no school counterpart keeps that reason as `noneSchool`.
 */
function addPreschoolRows(reg, rows, nodes, problems) {
  const f = path.join(ROOT, reg, 'crosswalk-preschool-authored.json');
  if (!rows || !fs.existsSync(f)) return { points: 0, rows: 0, teaches: 0, prepares: 0 };
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const KEYS = new Set(nodes.filter((n) => n.grade === 'P').map((n) => n.f));
  let points = 0, added = 0, teaches = 0, prepares = 0;
  for (const [pid, a] of Object.entries(JSON.parse(fs.readFileSync(f, 'utf8')).points || {})) {
    const W = reg + ': crosswalk-preschool-authored.json: ' + pid;
    if (!rows[pid]) { problems.push(W + ' is not a teaching point'); continue; }
    if (typeof a.why !== 'string' || a.why.trim().length < 30) problems.push(W + ' has no one-line `why`');
    if (!(a.rows || []).length) { problems.push(W + ' has no row'); continue; }
    const add = [];
    for (const r of a.rows) {
      const n = byId.get(r.id);
      if (!n || !KEYS.has(n.f) || n.kind !== 'standard') { problems.push(W + ' names ' + r.id + ', which is not an objective of a preschool framework'); continue; }
      if (!['teaches', 'prepares'].includes(r.rel)) problems.push(W + ' → ' + r.id + ' has the relation "' + r.rel + '"');
      if (add.some((x) => x.id === r.id)) problems.push(W + ' names ' + r.id + ' twice');
      add.push({ id: r.id, rel: r.rel, grade: n.grade });
      if (r.rel === 'teaches') teaches++; else prepares++;
    }
    const e = rows[pid];
    if (e.none) rows[pid] = { rows: add, by: e.by, noneSchool: e.none };
    else e.rows = e.rows.concat(add);
    points++; added += add.length;
  }
  return { points, rows: added, teaches, prepares };
}

module.exports = { gemeinsamerRahmen, bildungsgrundsaetzeNrw, saechsischerBildungsplan, addPreschoolRows, ACCESSED };
