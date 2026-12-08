#!/usr/bin/env node
/**
 * Daily Teaching System, Stage F-4 (2026-12-08): German Deutsch Klasse 3 to the whole year. The 55 new lessons of the
 * German year design (scripts/units/year/design.de.literacy.json, grade 3), each on its own new German page: 17 on the
 * pages of batch DE-3a (Level Set yff, G3-653 … G3-669), 21 on the pages of batch DE-3b (Level Set yfg, G3-670 …
 * G3-690) and 17 on the pages of batch DE-3c (G3-691 … G3-707). No grade-3 lesson of the design stands on a page that
 * was published before (match.de.literacy.json has no "exact" match in grade 3).
 *
 * Where a lesson goes (the Stage E rule, PLAN.md 2026-11-26): into the unit of its design. The one live unit of the
 * design, "Wortfelder, Wortfamilien und Pronomen", keeps its five lessons where they are and gets its sixth appended (its
 * check names its lessons by number: no number moves); its description changes only its count of Stunden. The nine
 * design units that are not live become NEW units (each has at least five lessons and takes no lesson out of a live
 * unit). Klasse 3 Deutsch had one unit and so no plan (a plan has at least three units): it gets one, written like the
 * plans of Klasse 1 and 2 ({units} and {weeks} are filled in by assemble.js), its units in the design's order.
 * Every lesson has two real assets (units/gates.js P3): a page and the classroom tool that models its point, or a page
 * and the hands-on routine of its teacher note (routine: true; notes/de-literacy-f3.js). A lesson hands out only pages
 * of its own point. A tool is added only to a NEW point (no live lesson of any language stands on it): the
 * Sinnschritt-Tafel for the Umstellprobe (the words under one arc are one Satzglied) and for preparing a text to read
 * aloud, the Geschichtenleine for the parts of a story, the Gefühlswetter for the feeling an Ich-Botschaft names.
 * The points come first: scripts/units/year/add-points-f3f.literacy.js.
 *
 *   node scripts/units/year/place-ready-stage-f3.de.literacy.js            (refuses to run twice)
 *   node scripts/units/year/place-ready-stage-f3.de.literacy.js --list     (the lessons as JSON, for the note writer)
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..', '..');
const file = (f) => path.join(REPO, f);
const read = (f) => fs.readFileSync(file(f), 'utf8');
const writeJsonLike = (f, raw, obj) => {   // keeps the file's indent and line ends
  const indent = (/^\{\r?\n(\s+)"/.exec(raw) || [, ' '])[1];
  let out = JSON.stringify(obj, null, indent); if (raw.includes('\r\n')) out = out.replace(/\n/g, '\r\n');
  fs.writeFileSync(file(f), out + (raw.endsWith('\n') ? (raw.includes('\r\n') ? '\r\n' : '\n') : ''));
};
const LOC = 'de';
const GRADE = '3';
// L(key, types, tool, opts): key = point or point#id; tool = a key of tools.json or null (then routine: true)
const L = (key, types, tool, o = {}) => ({ key, types, tool, ...o });
const R = (key, types, design, o = {}) => L(key, types, null, { routine: true, design, ...o });

// the live unit: its lesson appended at the END
const PLACE = {
  'g3-words-and-their-meanings': [
    R('3:noun-suffixes-ung-heit-keit', ['G3-653'], 'Nachsilben -ung, -heit und -keit: aus Verben und Adjektiven werden Nomen'),
  ],
};
const U = (id, slug, title, metaTitle, metaDescription, weeks) => ({ id, slug, status: 'live', grade: GRADE, subject: 'literacy', title, metaTitle, metaDescription, weeks });
// in the design's order; `before`/`after` is where the unit stands among the definitions
const NEW_UNITS = [
  { before: 'g3-words-and-their-meanings', unit: U('de3-gespraeche-fuehren', 'gespraeche-fuehren-klassenrat-meinung-und-diskussion-klasse-3',
    'Gespräche führen: Klassenrat, Meinung und Diskussion', 'Deutsch Klasse 3: Gespräche führen – Klassenrat, Meinung, Diskussion',
    'Drei Wochen Deutsch Klasse 3: 6 Stunden zum Klassenrat, zu Ich-Botschaften, zum Diskutieren, zur begründeten Meinung, zum Zusammenfassen und zu „du“ oder „Sie“.', 3),
    lessons: [
      R('3:class-council', ['G3-691'], 'Der Klassenrat: ein Anliegen vorbereiten'),
      L('3:i-messages', ['G3-692'], 'feelings-check-in', { design: 'Auf andere eingehen: Ich-Botschaften' }),
      R('3:discussion-stay-on-topic', ['G3-693'], 'Diskutieren: beim Thema bleiben'),
      R('3:opinion-and-reasons', ['G3-694'], 'Meinung sagen und begründen'),
      R('3:ask-and-summarize', ['G3-695'], 'Nachfragen und zusammenfassen'),
      R('3:du-or-sie', ['G3-696'], 'Du oder Sie? So spreche ich mit wem'),
    ] },
  { after: 'g3-words-and-their-meanings', unit: U('de3-wortarten-genauer', 'wortarten-genauer-zeitformen-und-steigerung-klasse-3',
    'Wortarten genauer: Zeitformen und Steigerung', 'Deutsch Klasse 3: Wortarten genauer – Zeitformen und Steigerung',
    'Drei Wochen Deutsch Klasse 3: 5 Stunden zu Präsens und Präteritum, unregelmäßigen Verben, dem Perfekt, der Steigerung von Adjektiven und Nomen für Gefühle.', 3),
    lessons: [
      R('3:past-tense-verbs', ['G3-654'], 'Präsens und Präteritum: Was ist jetzt, was war?'),
      R('3:past-tense-verbs#unregelmaessige-verben', ['G3-655'], 'Unregelmäßige Verben: ging, sah, kam'),
      R('3:perfect-tense', ['G3-656'], 'Das Perfekt: ich habe gespielt, ich bin gelaufen'),
      R('3:comparing-adjectives-adverbs', ['G3-657'], 'Adjektive steigern: groß, größer, am größten'),
      R('3:abstract-nouns', ['G3-658'], 'Nomen, die man nicht anfassen kann'),
    ] },
  { after: 'de3-wortarten-genauer', unit: U('de3-saetze-untersuchen', 'saetze-untersuchen-satzglieder-komma-und-woertliche-rede-klasse-3',
    'Sätze untersuchen: Satzglieder, Komma und wörtliche Rede', 'Deutsch Klasse 3: Satzglieder, Komma und wörtliche Rede',
    'Drei Wochen Deutsch Klasse 3: 6 Stunden zur Umstellprobe, zu Prädikat und Subjekt, zum Komma bei Aufzählungen und zur wörtlichen Rede mit Begleitsatz.', 3),
    lessons: [
      L('3:sentence-parts', ['G3-659'], 'reading-easel', { design: 'Die Umstellprobe: Satzglieder finden' }),
      R('3:predicate', ['G3-660'], 'Das Prädikat: das Verb im Satz'),
      R('3:subject', ['G3-661'], 'Das Subjekt: Wer oder was?'),
      R('3:commas-in-lists', ['G3-662'], 'Das Komma bei Aufzählungen'),
      R('3:dialogue-and-description', ['G3-663'], 'Wörtliche Rede: Redezeichen setzen'),
      R('3:dialogue-and-description#begleitsatz-vorn-und-hinten', ['G3-664'], 'Wörtliche Rede: Begleitsatz vorn und hinten'),
    ] },
  { after: 'de3-saetze-untersuchen', unit: U('de3-woerterbuch-und-rechtschreibung', 'nachschlagen-und-richtig-schreiben-das-woerterbuch-klasse-3',
    'Nachschlagen und richtig schreiben: das Wörterbuch', 'Deutsch Klasse 3: Nachschlagen und richtig schreiben',
    'Drei Wochen Deutsch Klasse 3: 5 Stunden zum Wörterbuch nach dem Abc, zur Grundform beim Nachschlagen, zu Fremdwörtern, zum Fehlerdetektiv und zu ver- und vor-.', 3),
    lessons: [
      R('3:dictionary-glossary', ['G3-665'], 'Das Wörterbuch kennenlernen: nach dem Abc suchen'),
      R('3:look-up-base-form', ['G3-666'], 'Wörter in der Grundform nachschlagen'),
      R('3:tricky-words-enough-though-ocean', ['G3-667'], 'Fremdwörter richtig schreiben'),
      R('3:proofread-own-text', ['G3-668'], 'Meinen Text auf Fehler prüfen'),
      R('3:prefixes-ver-vor', ['G3-669'], 'Wörter mit ver- und vor-'),
    ] },
  { after: 'de3-woerterbuch-und-rechtschreibung', unit: U('de3-erzaehlung-schreiben', 'eine-erzaehlung-planen-schreiben-und-ueberarbeiten-klasse-3',
    'Eine Erzählung planen, schreiben und überarbeiten', 'Deutsch Klasse 3: Eine Erzählung planen, schreiben und überarbeiten',
    'Drei Wochen Deutsch Klasse 3: 6 Stunden zur Spannungskurve, zum gemeinsamen Planen, zum spannenden Erzählen, zur Checkliste, zur Schreibkonferenz und zur Reinschrift.', 3),
    lessons: [
      L('3:story-arc', ['G3-697'], 'story-line', { design: 'Der Aufbau einer Erzählung: Einleitung, Hauptteil, Schluss' }),
      R('3:plan-a-story', ['G3-698'], 'Gemeinsam eine Geschichte planen'),
      R('3:words-for-effect', ['G3-699'], 'Spannend erzählen: Satzanfänge und treffende Wörter'),
      R('3:revise-a-story', ['G3-700'], 'Die Checkliste für die Erzählung'),
      R('3:revise-a-story#schreibkonferenz', ['G3-701'], 'Die Schreibkonferenz'),
      R('3:final-copy', ['G3-702'], 'Die Reinschrift: Überschrift, Rand und Absätze'),
    ] },
  { after: 'de3-erzaehlung-schreiben', unit: U('de3-berichten-und-beschreiben', 'berichten-und-beschreiben-klasse-3',
    'Berichten und beschreiben', 'Deutsch Klasse 3: Berichten und beschreiben',
    'Drei Wochen Deutsch Klasse 3: 5 Stunden zum Bericht mit den W-Fragen, zum Schreiben für Leser, zur Suchanzeige, zur Vorgangsbeschreibung und zu gesprochener Sprache.', 3),
    lessons: [
      R('3:write-a-report', ['G3-703'], 'Ein Bericht: Wer? Was? Wann? Wo? Wie? Warum?'),
      R('3:write-for-a-reader', ['G3-704'], 'Für wen schreibe ich? Leser bedenken'),
      R('3:describe-an-object', ['G3-705'], 'Einen Gegenstand beschreiben: die Fundsache'),
      R('3:write-instructions', ['G3-706'], 'Eine Vorgangsbeschreibung: Schritt für Schritt'),
      R('3:spoken-and-written', ['G3-707'], 'Gesprochen und geschrieben: Was ist anders?'),
    ] },
  { after: 'de3-berichten-und-beschreiben', unit: U('de3-sachtexte-und-lesestrategien', 'sachtexte-erschliessen-lesestrategien-und-informationen-klasse-3',
    'Sachtexte erschließen: Lesestrategien und Informationen', 'Deutsch Klasse 3: Sachtexte erschließen – Lesestrategien',
    'Drei Wochen Deutsch Klasse 3: 6 Stunden zu Lesestrategien vor, beim und nach dem Lesen, zu Textsorten, zu Quellen und zum eigenen Sachtext vom Cluster aus.', 3),
    lessons: [
      R('3:prior-knowledge', ['G3-670'], 'Vor dem Lesen: Was weiß ich schon?'),
      R('3:mark-key-words', ['G3-671'], 'Beim Lesen: Wichtiges markieren, unbekannte Wörter klären'),
      R('3:main-idea-key-details', ['G3-672'], 'Nach dem Lesen: das Wichtigste wiedergeben'),
      R('3:text-purposes', ['G3-673'], 'Texte, die informieren, anleiten oder regeln'),
      R('3:information-sources', ['G3-674'], 'Wo finde ich Informationen?'),
      R('3:introduce-and-group', ['G3-675'], 'Einen Sachtext schreiben'),
    ] },
  { after: 'de3-sachtexte-und-lesestrategien', unit: U('de3-buecher-vorstellen', 'buecher-lesen-vorstellen-und-praesentieren-klasse-3',
    'Bücher lesen, vorstellen und präsentieren', 'Deutsch Klasse 3: Bücher lesen, vorstellen und präsentieren',
    'Vier Wochen Deutsch Klasse 3: 8 Stunden zur Buchauswahl, Buchvorstellung, zum literarischen Gespräch, zu Figuren, zum Hörbuch, zum Kurzreferat und zum Interview.', 4),
    lessons: [
      R('3:choose-a-book', ['G3-676'], 'Ein Buch auswählen: Cover und Klappentext'),
      R('3:book-presentation', ['G3-677'], 'Eine Buchvorstellung'),
      R('3:story-discussion', ['G3-678'], 'Das literarische Gespräch'),
      R('3:characters-actions', ['G3-679'], 'Wie fühlt sich die Figur? Ein Brief an eine Figur'),
      R('3:audiobook-log', ['G3-680'], 'Ein Hörbuch hören'),
      R('3:short-talk', ['G3-681'], 'Ein Kurzreferat planen und halten'),
      R('3:feedback-on-a-talk', ['G3-682'], 'Rückmeldung zum Vortrag geben'),
      R('3:interview', ['G3-683'], 'Ein Interview führen'),
    ] },
  { after: 'de3-buecher-vorstellen', unit: U('de3-gedichte-vorlesen-theater', 'gedichte-vorlesen-und-theater-klasse-3',
    'Gedichte, Vorlesen und Theater', 'Deutsch Klasse 3: Gedichte, Vorlesen und Theater',
    'Drei Wochen Deutsch Klasse 3: 7 Stunden zu Textarten, Reim und Vergleich im Gedicht, zum Vorlesen, zu Standbildern, zum Theaterstück und zur Lernlandkarte.', 3),
    lessons: [
      R('3:chapters-scenes-stanzas', ['G3-684'], 'Geschichte, Gedicht oder Theaterstück?'),
      R('3:poem-rhyme-simile-repetition', ['G3-685'], 'Gedichte untersuchen: Reim, Wiederholung und Vergleich'),
      L('3:prepare-reading-aloud', ['G3-686'], 'reading-easel', { design: 'Einen Text zum Vorlesen vorbereiten' }),
      R('3:read-aloud-to-an-audience', ['G3-687'], 'Meinen Lieblingstext vorlesen'),
      R('3:freeze-frames', ['G3-688'], 'Standbilder zu einer Geschichte'),
      R('3:perform-a-play', ['G3-689'], 'Ein kleines Theaterstück aufführen'),
      R('3:reflect-on-learning', ['G3-690'], 'Über das Lernen sprechen: Das kann ich jetzt'),
    ] },
];
// the plan's units in the design's order
const PLAN_ORDER = ['de3-gespraeche-fuehren', 'g3-words-and-their-meanings', 'de3-wortarten-genauer', 'de3-saetze-untersuchen',
  'de3-woerterbuch-und-rechtschreibung', 'de3-erzaehlung-schreiben', 'de3-berichten-und-beschreiben', 'de3-sachtexte-und-lesestrategien',
  'de3-buecher-vorstellen', 'de3-gedichte-vorlesen-theater'];
const NEW_PLAN = { after: 'plan-2-literacy', plan: { id: 'plan-3-literacy', slug: 'stoffverteilung-deutsch-klasse-3', grade: GRADE, subject: 'literacy',
  title: 'Deutsch Klasse 3: Stoffverteilung für {weeks} Wochen', metaTitle: 'Deutsch Klasse 3: Stoffverteilung für {weeks} Wochen ({units} Einheiten)',
  metaDescription: '{units} Unterrichtseinheiten für Deutsch Klasse 3 in Unterrichtsreihenfolge, etwa {weeks} Wochen (kein ganzes Schuljahr), mit den Stunden jeder Einheit.', units: [] } };
// the tools that model a NEW point (no live lesson of any language stands on these points)
const TOOLS = { 'reading-easel': ['3:sentence-parts', '3:prepare-reading-aloud'], 'story-line': ['3:story-arc'], 'feelings-check-in': ['3:i-messages'] };
const COUNT_RE = /(\b)\d+( Stunden\b)/;

const toLesson = (x) => {
  const [point] = x.key.split('#');
  const l = { point };
  if (x.key !== point) l.id = x.key;
  l.types = x.types;
  if (x.titles) l.titles = x.titles;
  if (x.prefer) l.prefer = x.prefer;
  l.tool = x.tool; l.activity = null;
  return l;
};
const allLessons = () => [...Object.entries(PLACE).flatMap(([u, list]) => list.map((x) => ({ loc: LOC, unit: u, ...x }))),
  ...NEW_UNITS.flatMap((n) => n.lessons.map((x) => ({ loc: LOC, unit: n.unit.id, newUnit: true, ...x })))];
if (process.argv.includes('--list')) { console.log(JSON.stringify(allLessons(), null, 1)); process.exit(0); }

const out = [];
const gpoints = JSON.parse(read('frontend/content/teaching-graph/points.json')).points;
const points = new Map(gpoints.map((p) => [p.id, p]));
{
  const f = 'frontend/content/teaching-graph/tools.json', raw = read(f), j = JSON.parse(raw);
  for (const [k, ps] of Object.entries(TOOLS)) { if (!j.tools[k]) throw new Error('no tool ' + k); for (const p of ps) { if (!points.has(p)) throw new Error(p + ' is no teaching point'); if (j.tools[k].points.includes(p)) throw new Error(k + ' models ' + p + ' already: this script ran before'); j.tools[k].points.push(p); } }
  out.push([f, raw, j]);
}
// a tool added to a point must not reach a live lesson of any language (only new points get one)
for (const df of fs.readdirSync(file('frontend/content/units/defs'))) {
  const d = JSON.parse(read('frontend/content/units/defs/' + df));
  for (const u of d.units) for (const l of u.lessons) for (const ps of Object.values(TOOLS)) if (ps.includes(l.point)) throw new Error(df + ' ' + u.id + ': a lesson stands on ' + l.point + ', which would get a new tool');
}
const f = 'frontend/content/units/defs/' + LOC + '.json'; const raw = read(f); const defs = JSON.parse(raw);
const keyOf = (l) => l.id || l.point;
const all = new Set(defs.units.flatMap((u) => u.lessons.map(keyOf)));
const fresh = (l) => {
  if (all.has(keyOf(l))) throw new Error(keyOf(l) + ' is placed already: this script ran before'); all.add(keyOf(l));
  const p = points.get(l.point); if (!p) throw new Error(l.point + ' is no teaching point (run add-points-f3f.literacy.js first)');
  for (const t of l.types) if (!p.types.includes(t)) throw new Error(keyOf(l) + ': ' + t + ' is no page of ' + l.point + ' (a lesson hands out only pages of its own point)');
  return l;
};
for (const [uid, list] of Object.entries(PLACE)) {
  const u = defs.units.find((x) => x.id === uid); if (!u) throw new Error('no unit ' + uid);
  if (u.status !== 'live' || u.subject !== 'literacy' || u.grade !== GRADE) throw new Error(uid + ' is not a live literacy unit of Klasse ' + GRADE);
  for (const x of list) u.lessons.push(fresh(toLesson(x)));
  const t = u.metaDescription.replace(COUNT_RE, '$1' + u.lessons.length + '$2');
  if (t === u.metaDescription || !t.includes(' ' + u.lessons.length + ' ')) throw new Error(uid + ': the count of "' + u.metaDescription + '" did not change');
  if (t.length < 110 || t.length > 170) throw new Error(uid + ': a description of ' + t.length + ' characters: ' + t);
  u.metaDescription = t;
}
for (const n of NEW_UNITS) {
  if (defs.units.some((x) => x.id === n.unit.id || x.slug === n.unit.slug)) throw new Error(n.unit.id + ' (or its slug) exists: this script ran before');
  const u = { ...n.unit, lessons: n.lessons.map((x) => fresh(toLesson(x))) };
  if (u.lessons.length < 4) throw new Error(u.id + ': fewer than four lessons');
  const m = u.metaDescription;
  if (!m.includes(' ' + u.lessons.length + ' Stunden') || m.length < 110 || m.length > 170 || u.metaTitle.length > 70) throw new Error(u.id + ': its description (' + m.length + ') or meta title (' + u.metaTitle.length + ')');
  if (/\b(kostenlos|gratis)\b/i.test(m + ' ' + u.metaTitle + ' ' + u.title)) throw new Error(u.id + ': a text says free');
  const anchor = n.before || n.after;
  const at = defs.units.findIndex((x) => x.id === anchor); if (at < 0) throw new Error('no unit ' + anchor);
  defs.units.splice(n.before ? at : at + 1, 0, u);
}
{
  let plan = defs.plans.find((p) => p.subject === 'literacy' && p.grade === GRADE);
  if (!plan) {
    if (defs.plans.some((p) => p.id === NEW_PLAN.plan.id || p.slug === NEW_PLAN.plan.slug)) throw new Error(NEW_PLAN.plan.id + ' exists');
    plan = { ...NEW_PLAN.plan, units: [] };
    const at = defs.plans.findIndex((p) => p.id === NEW_PLAN.after); if (at < 0) throw new Error('no plan ' + NEW_PLAN.after);
    defs.plans.splice(at + 1, 0, plan);
  }
  for (const id of plan.units) if (!PLAN_ORDER.includes(id)) throw new Error('plan unit ' + id + ' is not in PLAN_ORDER');
  const mine = defs.units.filter((u) => u.subject === 'literacy' && u.grade === GRADE).map((u) => u.id);
  for (const id of mine) if (!PLAN_ORDER.includes(id)) throw new Error('the unit ' + id + ' of Klasse ' + GRADE + ' is not in PLAN_ORDER');
  for (const id of PLAN_ORDER) if (!mine.includes(id)) throw new Error('PLAN_ORDER names ' + id + ', which is no literacy unit of Klasse ' + GRADE);
  plan.units = PLAN_ORDER.slice();
}
out.push([f, raw, defs]);
// the design rows
const marks = new Map(allLessons().map((x) => [x.design, x.key]));
if (marks.size !== allLessons().length) throw new Error('two lessons carry one design title');
const df = 'scripts/units/year/design.' + LOC + '.literacy.json'; const draw = read(df); const d = JSON.parse(draw);
let marked = 0;
for (const u of d[GRADE].units) for (const l of u.lessons) if (l.new && !l.placed && marks.has(l.title)) { l.placed = marks.get(l.title); marked++; }
if (marked !== marks.size) throw new Error('marked ' + marked + ' design rows of ' + marks.size + ' (a design title differs)');
const left = d[GRADE].units.flatMap((u) => u.lessons.filter((l) => l.new && !l.placed).map((l) => l.title));
out.push([df, draw, d]);
for (const [ff, r, obj] of out) writeJsonLike(ff, r, obj);
const plan = defs.plans.find((p) => p.subject === 'literacy' && p.grade === GRADE);
console.log(LOC + ': ' + defs.units.reduce((n, u) => n + u.lessons.length, 0) + ' lessons in ' + defs.units.length + ' units; Klasse 3 Deutsch: ' + plan.units.length + ' units, ' + plan.units.reduce((n, id) => n + defs.units.find((x) => x.id === id).lessons.length, 0) + ' lessons; design rows of Klasse 3 not placed: ' + (left.length ? left.join(' · ') : 'none'));
