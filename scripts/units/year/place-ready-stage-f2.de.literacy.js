#!/usr/bin/env node
/**
 * Daily Teaching System, Stage F-4 (2026-12-07): German Deutsch Klasse 2 to the whole year. The 43 new lessons of the
 * German year design (scripts/units/year/design.de.literacy.json, grade 2) whose pages are published: 17 on the pages
 * of batch DE-2a (Level Set yfd, G2-638 … G2-654), 21 on the pages of batch DE-2b (Level Set yfe, G2-655 … G2-675) and
 * 5 on pages that were already published in German (the "exact" matches of match.de.literacy.json: G2-343, G2-342,
 * G2-387, G3-401, K-350).
 *
 * Where a lesson goes (the Stage E rule, PLAN.md 2026-11-26): into the unit of its design. A design unit that is not
 * live becomes a NEW unit (each has at least four lessons and takes no lesson out of a live unit): "Miteinander sprechen
 * und zuhören", "Bücher, Bücherei und Märchen", "Die Schreibschrift", "Rechtschreibstrategien", "Erzählen, einladen und
 * Briefe schreiben", "Gedichte und flüssig lesen". The three live units of the design keep every lesson where it is
 * and get theirs appended (a live unit's check names its lessons by number: no number moves); their descriptions
 * change only their count of Stunden (scripts/units/apply-pacing-to-defs.js puts in the counted weeks).
 * Every lesson has two real assets (units/gates.js P3): a page and the classroom tool that models its point, or a page
 * and the hands-on routine of its teacher note (routine: true; notes/de-literacy-f2.js). A lesson hands out only pages
 * of its own point. A tool is added to a point here only where no live lesson of any language stands on that point
 * without a tool of its own (it would change that lesson): the Sinnschritt-Tafel for reading in phrases, the
 * Bilder-Wortwand (der, die, das in colour) for the articles. The points come first:
 * scripts/units/year/add-points-f3d.literacy.js (DE-2a) and add-points-f3e.literacy.js (DE-2b).
 *
 *   node scripts/units/year/place-ready-stage-f2.de.literacy.js            (refuses to run twice)
 *   node scripts/units/year/place-ready-stage-f2.de.literacy.js --list     (the lessons as JSON, for the note writer)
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
const GRADE = '2';
// L(key, types, tool, opts): key = point or point#id; tool = a key of tools.json or null (then routine: true)
const L = (key, types, tool, o = {}) => ({ key, types, tool, ...o });
const R = (key, types, design, o = {}) => L(key, types, null, { routine: true, design, ...o });

// the live units: lessons appended at the END, in design order
const PLACE = {
  'g2-sentences-and-grammar': [
    R('2:sentence-types', ['G2-638'], 'Satzarten: Aussagesatz, Fragesatz und Ausrufesatz'),
    L('2:articles-definite-indefinite', ['G2-639'], 'picture-word-wall', { design: 'Der Begleiter: der, die, das und ein, eine' }),
  ],
  'g2-stories-facts-and-writing': [
    R('2:mystery-animal', ['G2-343'], 'Wer bin ich? Das Rätseltier'),
    R('2:compare-two-animals', ['G2-342'], 'Zwei Tiere vergleichen'),
    R('2:text-features', ['G2-660'], 'Ein Sachtext: Überschriften und Bilder helfen'),
    R('2:animal-poster', ['G2-661'], 'Ein Tierplakat gestalten'),
    R('2:present-with-cue-cards', ['G2-662'], 'Mein Tier vorstellen: frei sprechen mit Stichwortkarten'),
  ],
  'de2-wortschatz': [
    R('1:words-by-category', ['G2-651'], 'Oberbegriffe: Was gehört zusammen?'),
    R('K:two-meanings', ['G2-652'], 'Teekesselchen: ein Wort, zwei Bedeutungen'),
    R('K:bilingual-cards', ['K-350'], 'Wörter in vielen Sprachen', { titles: { 'K-350': 'Zweisprachige Bildkarten: Deutsch und Englisch' } }),
  ],
};
const NEW_UNITS = [
  { before: 'g2-sentences-and-grammar', unit: { id: 'de2-miteinander-sprechen', slug: 'miteinander-sprechen-und-zuhoeren-klasse-2', status: 'live', grade: GRADE, subject: 'literacy',
    title: 'Miteinander sprechen und zuhören', metaTitle: 'Deutsch Klasse 2: Miteinander sprechen und zuhören',
    metaDescription: 'Drei Wochen Deutsch Klasse 2: 5 Stunden zu Rückfragen, Zuhören mit Hörauftrag, Gesprächsrollen, Stimme und Wirkung und höflichen Bitten, jede mit Lehrerhinweis.', weeks: 3 },
    lessons: [
      R('2:ask-to-clarify', ['G2-655'], 'Nachfragen, wenn ich etwas nicht verstehe'),
      R('2:listen-with-a-purpose', ['G2-656'], 'Mit einem Hörauftrag zuhören'),
      R('2:discussion-roles', ['G2-657'], 'Gesprächsrollen: Gesprächsleitung, Zeitwächter und Regelwächter'),
      R('2:voice-and-effect', ['G2-658'], 'So klingt meine Stimme: laut, leise, schnell, langsam'),
      R('2:polite-requests', ['G2-659'], 'Höflich bitten: Wie wirkt mein Satz?'),
    ] },
  { before: 'de2-wortschatz', unit: { id: 'de2-buecher-und-maerchen', slug: 'buecher-buecherei-und-maerchen-klasse-2', status: 'live', grade: GRADE, subject: 'literacy',
    title: 'Bücher, Bücherei und Märchen', metaTitle: 'Deutsch Klasse 2: Bücher, Bücherei und Märchen',
    metaDescription: 'Drei Wochen Deutsch Klasse 2: 6 Stunden zum Büchereibesuch, zum Buch-Steckbrief, zum Lesetagebuch, zu Märchenmerkmalen, zum Nacherzählen und zur eigenen Meinung.', weeks: 3 },
    lessons: [
      R('2:library-visit', ['G2-663'], 'Wir besuchen die Bücherei'),
      R('2:book-profile', ['G2-664'], 'Bücher aus der Klassenbücherei: Titel, Autorin und Figuren'),
      R('2:reading-journal', ['G2-665'], 'Mein Lesetagebuch'),
      R('2:fairy-tale-features', ['G2-666'], 'Märchen erkennen: Es war einmal …'),
      L('2:retell-with-starters#maerchen-nacherzaehlen', ['G2-667'], 'story-line', { design: 'Ein Märchen nacherzählen' }),
      R('1:opinion-and-reason', ['G2-668'], 'Wie hat dir die Geschichte gefallen? Meine Meinung'),
    ] },
  { before: 'de2-wortschatz', unit: { id: 'de2-schreibschrift', slug: 'schreibschrift-buchstaben-woerter-und-saetze-klasse-2', status: 'live', grade: GRADE, subject: 'literacy',
    title: 'Die Schreibschrift: Buchstaben, Wörter und Sätze verbunden schreiben', metaTitle: 'Deutsch Klasse 2: Schreibschrift – Buchstaben, Wörter und Sätze',
    metaDescription: 'Drei Wochen Deutsch Klasse 2: 5 Stunden Schreibschrift: kleine und große Buchstaben, eine zweite Schrift lesen, Sätze abschreiben und Abschreiben in fünf Schritten.', weeks: 3 },
    lessons: [
      R('2:cursive-writing#kleine-buchstaben', ['G2-640'], 'Schreibschrift: die kleinen Buchstaben'),
      R('2:cursive-writing#grosse-buchstaben', ['G2-641'], 'Schreibschrift: die großen Buchstaben'),
      R('2:read-cursive', ['G2-387'], 'Schreibschrift lesen', { titles: { 'G2-387': 'Schreibschrift lesen: Wörter in Lateinischer Ausgangsschrift' } }),
      R('3:cursive-sentences', ['G3-401'], 'Sätze in Schreibschrift abschreiben', { titles: { 'G3-401': 'Sätze in Vereinfachter Ausgangsschrift abschreiben' } }),
      R('2:copy-correctly', ['G2-642'], 'Richtig abschreiben in fünf Schritten'),
    ] },
  { before: 'de2-wortschatz', unit: { id: 'de2-rechtschreibstrategien', slug: 'rechtschreibstrategien-nachdenken-und-merken-klasse-2', status: 'live', grade: GRADE, subject: 'literacy',
    title: 'Rechtschreibstrategien: nachdenken und merken', metaTitle: 'Deutsch Klasse 2: Rechtschreibstrategien – nachdenken und merken',
    metaDescription: 'Vier Wochen Deutsch Klasse 2: 8 Stunden zu Verlängern und Ableiten, doppelten Mitlauten, ck und tz, ie, Dehnungs-h, ß und dem Rechtschreibgespräch.', weeks: 4 },
    lessons: [
      R('2:lengthen-to-spell', ['G2-643'], 'Verlängern: Hund oder Hunt?'),
      R('2:derive-to-spell', ['G2-644'], 'Ableiten: Bäume kommt von Baum'),
      R('2:spelling-rules#doppelte-mitlaute', ['G2-645'], 'Doppelte Mitlaute nach kurzem Selbstlaut'),
      R('2:spelling-rules#ck-und-tz', ['G2-646'], 'ck und tz nach kurzem Selbstlaut'),
      R('2:spelling-rules#langes-ie', ['G2-647'], 'Langes i: Wörter mit ie'),
      L('2:tricky-words-could-would-should', ['G2-648'], 'heart-words', { design: 'Merkwörter mit Dehnungs-h' }),
      R('2:spelling-rules#eszett', ['G2-649'], 'Wörter mit ß'),
      R('2:spelling-talk', ['G2-650'], 'Das Rechtschreibgespräch: Wie schreibt man das?'),
    ] },
  { before: 'g3-words-and-their-meanings', unit: { id: 'de2-erzaehlen-und-briefe', slug: 'erzaehlen-einladen-und-briefe-schreiben-klasse-2', status: 'live', grade: GRADE, subject: 'literacy',
    title: 'Erzählen, einladen und Briefe schreiben', metaTitle: 'Deutsch Klasse 2: Erzählen, einladen und Briefe schreiben',
    metaDescription: 'Drei Wochen Deutsch Klasse 2: 5 Stunden zum Erzählen eines Erlebnisses, zum Überarbeiten, zur Rückmeldung in der Schreibkonferenz, zur Einladung und zum Brief.', weeks: 3 },
    lessons: [
      R('2:true-story-plan-draft', ['G2-669'], 'Ein Erlebnis erzählen und aufschreiben'),
      R('2:revise-edit-story', ['G2-670'], 'Meinen Text laut vorlesen und verbessern'),
      R('2:revise-edit-story#rueckmeldung-geben', ['G2-671'], 'Was mir an deinem Text gefällt: Rückmeldung geben'),
      R('2:write-an-invitation', ['G2-672'], 'Eine Einladung schreiben'),
      R('2:friendly-letter', ['G2-673'], 'Einen Brief schreiben'),
    ] },
  { before: 'g3-words-and-their-meanings', unit: { id: 'de2-gedichte-und-fluessig-lesen', slug: 'gedichte-und-fluessig-lesen-klasse-2', status: 'live', grade: GRADE, subject: 'literacy',
    title: 'Gedichte und flüssig lesen', metaTitle: 'Deutsch Klasse 2: Gedichte und flüssig lesen',
    metaDescription: 'Zwei Wochen Deutsch Klasse 2: 4 Stunden zu Strophe, Vers und Reim, zum Auswendiglernen eines Gedichts, zum Lesen in Sinnschritten und zum Lesetandem.', weeks: 2 },
    lessons: [
      R('2:poem-parts', ['G2-674'], 'Ein Gedicht: Strophe, Vers und Reim'),
      R('1:recite-poem#gedicht-auswendig-lernen', ['G2-675'], 'Ein Gedicht auswendig lernen'),
      L('2:reading-in-phrases', ['G2-653'], 'reading-easel', { design: 'Über das Zeilenende lesen: Sinnschritte und Satzgrenzen' }),
      R('2:partner-reading', ['G2-654'], 'Lesetandem: zu zweit flüssiger lesen'),
    ] },
];
// the order of the plan's units after placing: the live units keep their live order (sentences, spelling, wortschatz,
// stories), so the middle-of-the-year sub pack still reviews only what is taught by then (units gate P8)
const PLAN_ORDER = ['de2-miteinander-sprechen', 'g2-sentences-and-grammar', 'g2-spelling-and-word-building', 'de2-wortschatz',
  'g2-stories-facts-and-writing', 'de2-buecher-und-maerchen', 'de2-schreibschrift', 'de2-rechtschreibstrategien', 'de2-erzaehlen-und-briefe',
  'de2-gedichte-und-fluessig-lesen'];
// the tools that model a point they did not model before (no live lesson of any language stands on these points)
const TOOLS = { 'reading-easel': ['2:reading-in-phrases'], 'picture-word-wall': ['2:articles-definite-indefinite'] };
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
  for (const [k, ps] of Object.entries(TOOLS)) { if (!j.tools[k]) throw new Error('no tool ' + k); for (const p of ps) { if (j.tools[k].points.includes(p)) throw new Error(k + ' models ' + p + ' already: this script ran before'); j.tools[k].points.push(p); } }
  out.push([f, raw, j]);
}
// a tool added to a point must not reach a live lesson that takes the first tool of its point (no `tool` field)
for (const df of fs.readdirSync(file('frontend/content/units/defs'))) {
  const d = JSON.parse(read('frontend/content/units/defs/' + df));
  for (const u of d.units) for (const l of u.lessons) for (const ps of Object.values(TOOLS)) if (ps.includes(l.point) && !('tool' in l)) throw new Error(df + ' ' + u.id + ': a lesson on ' + l.point + ' would get a new tool');
}
const f = 'frontend/content/units/defs/' + LOC + '.json'; const raw = read(f); const defs = JSON.parse(raw);
const keyOf = (l) => l.id || l.point;
const all = new Set(defs.units.flatMap((u) => u.lessons.map(keyOf)));
const fresh = (l) => {
  if (all.has(keyOf(l))) throw new Error(keyOf(l) + ' is placed already: this script ran before'); all.add(keyOf(l));
  const p = points.get(l.point); if (!p) throw new Error(l.point + ' is no teaching point (run add-points-f3e.literacy.js first)');
  for (const t of l.types) if (!p.types.includes(t)) throw new Error(keyOf(l) + ': ' + t + ' is no page of ' + l.point + ' (a lesson hands out only pages of its own point)');
  return l;
};
for (const [uid, list] of Object.entries(PLACE)) {
  const u = defs.units.find((x) => x.id === uid); if (!u) throw new Error('no unit ' + uid);
  for (const x of list) u.lessons.push(fresh(toLesson(x)));
  const t = u.metaDescription.replace(COUNT_RE, '$1' + u.lessons.length + '$2');
  if (t === u.metaDescription || !t.includes(' ' + u.lessons.length + ' ')) throw new Error(uid + ': the count of "' + u.metaDescription + '" did not change');
  if (t.length < 110 || t.length > 170) throw new Error(uid + ': a description of ' + t.length + ' characters: ' + t);
  u.metaDescription = t;
}
for (const n of NEW_UNITS) {
  if (defs.units.some((x) => x.id === n.unit.id || x.slug === n.unit.slug)) throw new Error(n.unit.id + ' exists: this script ran before');
  const u = { ...n.unit, lessons: n.lessons.map((x) => fresh(toLesson(x))) };
  if (u.lessons.length < 4) throw new Error(u.id + ': fewer than four lessons');
  const m = u.metaDescription;
  if (!m.includes(' ' + u.lessons.length + ' Stunden') || m.length < 110 || m.length > 170 || u.metaTitle.length > 70) throw new Error(u.id + ': its description (' + m.length + ') or meta title (' + u.metaTitle.length + ')');
  const at = defs.units.findIndex((x) => x.id === n.before); if (at < 0) throw new Error('no unit ' + n.before);
  defs.units.splice(at, 0, u);
}
const plan = defs.plans.find((p) => p.subject === 'literacy' && p.grade === GRADE); if (!plan) throw new Error('no literacy plan of Klasse 2');
for (const id of plan.units) if (!PLAN_ORDER.includes(id)) throw new Error('plan unit ' + id + ' is not in PLAN_ORDER');
for (const id of PLAN_ORDER) if (!defs.units.some((u) => u.id === id)) throw new Error('PLAN_ORDER names no unit ' + id);
plan.units = PLAN_ORDER.slice();
out.push([f, raw, defs]);
// the design rows
const marks = new Map(allLessons().map((x) => [x.design, x.key]));
const df = 'scripts/units/year/design.' + LOC + '.literacy.json'; const draw = read(df); const d = JSON.parse(draw);
let marked = 0;
for (const u of d[GRADE].units) for (const l of u.lessons) if (l.new && !l.placed && marks.has(l.title)) { l.placed = marks.get(l.title); marked++; }
if (marked !== marks.size) throw new Error('marked ' + marked + ' design rows of ' + marks.size + ' (a design title differs)');
const left = d[GRADE].units.flatMap((u) => u.lessons.filter((l) => l.new && !l.placed).map((l) => l.title));
out.push([df, draw, d]);
for (const [ff, r, obj] of out) writeJsonLike(ff, r, obj);
console.log(LOC + ': ' + defs.units.reduce((n, u) => n + u.lessons.length, 0) + ' lessons in ' + defs.units.length + ' units; Klasse 2 Deutsch: ' + plan.units.length + ' units, ' + plan.units.reduce((n, id) => n + defs.units.find((x) => x.id === id).lessons.length, 0) + ' lessons; design rows of Klasse 2 not placed: ' + (left.length ? left.join(' · ') : 'none'));
