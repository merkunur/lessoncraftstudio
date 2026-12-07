#!/usr/bin/env node
/**
 * verify-f-de-3b.js — the gate of Batch DE-3b (Daily Teaching System Stage F, 2026-12-07): the twenty-one German
 * Klasse-3 Deutsch pages G3-670 … G3-690 (before, while and after reading a Sachtext; text kinds; sources; writing a
 * Sachtext; choosing and presenting a book; the literary talk; a letter to a figure; the audiobook; the short talk and
 * its feedback; the interview; story, poem or scene; poems; reading aloud; the favourite text; freeze frames; the play;
 * the learning map).
 *
 *   node qa/verify-f-de-3b.js [--seeds=400] [--quick] [--no-render] [--sweep=N] [--only=G3-670,...] [--no-poison]
 *
 * It never trusts the factory: it holds its OWN reading of every fact the closed items rest on (which bat sentence the
 * text proves or refutes, which words answer which reading goal, which heading belongs to which paragraph, the kind of
 * each text by its features, which source answers which question, the branch of each fact card, the Sachbuch among the
 * four books, the feelings that fit Lotta, open or Ja-Nein question, the features of story, poem and scene, the rhymes
 * of every poem, how often each role speaks and what the stage needs) and judges the bank and every built page by it.
 *   1  registry  21 types; d3Mode; onlyLocales ['de'], another locale refuses; German and English title (at most 70
 *                characters) and an instruction per level in both; levelSetWords names the tasks
 *   2  bank      the gate's own facts; every text original and long enough; every picture a colour library picture
 *   3  pages     SEEDS seeds a level of every type: every key is the gate's own answer; one right option an item; no
 *                picture twice; every sign in the page fonts; no «»; the levels build different pages; enough
 *                distinct pages; copies 1 and 2 print different texts where a mode has more than one
 *   4  tells     pooled over the seeds: what each place holds, where the right option stands, how the answers split
 *   5  render    every type x level x 2 copies through the print pipeline (lints + the type's verify), then the layout
 *                sweep: every DISTINCT page of seeds 1..SWEEP swapped into the page and judged
 *   6  poisons   every check spoiled once, each must fail with its own message; each against a clean control
 *                (render: a verse of a poem must stay on one line, PR12)
 *
 * By design (not tells; recorded here so nobody mistakes them):
 *   - the planner pages G3-677 Buchvorstellung, G3-678 Gespräch, G3-680 Hörprotokoll, G3-681 Kurzreferat, G3-682
 *     Rückmeldung, G3-687 Vorlese-Plan, G3-690 Lernlandkarte hold no closed item: the child fills them with its own
 *     book, talk or topic, so every copy of a level is the same page;
 *   - G3-670 Stufe 2/3 (KWL), G3-672 Stufe 2/3 (own headings) and G3-679 Stufe 2/3 (Lotta's speech bubbles and her
 *     letter) read the one text of the lesson on every copy;
 *   - G3-671, G3-675, G3-685, G3-686, G3-688 take their goal / animal / poems / text / story from the copy number, so
 *     a level has as many distinct pages as the bank has texts (copies 1 and 2 always differ);
 *   - G3-684: the three texts are one fable told three ways (story, poem, scene), so the bank holds one triple; the
 *     seeds change the order of the texts and of the table, not the texts;
 *   - G3-689: the role table always lists the roles in the order of the play (how often each speaks is the content);
 *   - G3-674: a question may have more than one good source (the key is the set; the child writes one or two).
 */
'use strict';
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const WG = path.join(__dirname, '..');
const cheerio = require(require.resolve('cheerio', { paths: [WG] }));
const { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js'));
const { loadType } = require(path.join(WG, 'lib', 'load-types.js'));
const { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));
const resolve = require(path.join(WG, 'image-cache', 'resolve.js'));
const { PICTURE_REFUSALS } = require(path.join(WG, 'lib', 'picture-refusals.js'));
const B0 = require(path.join(WG, 'data', 'literacy', 'lit-de-3b.js'));

const args = process.argv.slice(2);
const opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const QUICK = args.includes('--quick');
const SEEDS = Number(opt('seeds', QUICK ? 60 : 400));
const SWEEP = Number(opt('sweep', QUICK ? 12 : SEEDS));
const NO_RENDER = args.includes('--no-render');
const NO_POISON = args.includes('--no-poison');
const ONLY = (opt('only', '') || '').split(',').filter(Boolean);
const MODE = { 'G3-670': 'vorwissen', 'G3-671': 'markieren', 'G3-672': 'wiedergeben', 'G3-673': 'textsorten', 'G3-674': 'quellen',
  'G3-675': 'sachtextschreiben', 'G3-676': 'buchauswahl', 'G3-677': 'buchvorstellung', 'G3-678': 'gespraech', 'G3-679': 'figurbrief',
  'G3-680': 'hoerbuch', 'G3-681': 'referat', 'G3-682': 'rueckmeldung', 'G3-683': 'interview', 'G3-684': 'textarten', 'G3-685': 'gedichte',
  'G3-686': 'vorlesen', 'G3-687': 'lieblingstext', 'G3-688': 'standbild', 'G3-689': 'theater', 'G3-690': 'lernlandkarte' };
const IDS = Object.keys(MODE).filter((id) => !ONLY.length || ONLY.includes(id));
/** the planner modes (no closed item, one page a level by design) */
const PLANNER = new Set(['buchvorstellung', 'gespraech', 'hoerbuch', 'referat', 'rueckmeldung', 'lieblingstext', 'lernlandkarte']);
/** the fewest distinct pages a level must build (a mode with a small text bank: as many as it has texts) */
const minDistinct = (mode, lv) => (PLANNER.has(mode) || (['vorwissen', 'wiedergeben', 'figurbrief'].includes(mode) && lv > 1) ? 1
  : mode === 'markieren' && lv > 1 ? 3 : ['vorlesen'].includes(mode) ? 2 : mode === 'standbild' ? 2 : mode === 'textarten' ? 6 : 20);
/** the modes whose copies 1 and 2 must print different texts, and the meta field that names the text */
const COPY_TEXT = { markieren: 'goal', sachtextschreiben: 'animal', gedichte: 'poems', vorlesen: 'text', standbild: 'story' };

let pass = 0; const fails = [];
const ok = (c, msg) => { if (c) pass++; else fails.push(msg); };
const norm = (s) => String(s).replace(/[\s⁠]+/g, ' ').trim();
const lc = (s) => s.toLowerCase();
/** a whole word (or phrase) of s, Unicode-aware (\b is ASCII-only) */
const hasWord = (s, w) => new RegExp(`(?<!\\p{L})${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?!\\p{L})`, 'u').test(s);
/** every character a page prints is in the page fonts (Baloo 2 / Nunito: Latin, Latin Extended, general punctuation) */
const inFonts = (ch) => { const c = ch.codePointAt(0); return c <= 0x24f || (c >= 0x2000 && c <= 0x206f) || [0x2192, 0x20ac].includes(c); };
const wordCount = (s) => s.split(/\s+/).filter((w) => /\p{L}/u.test(w)).length;

/* ================================================================ the gate's own reading */
/** G3-670: what the bat text says about each sentence, and the sentence of the text that settles it */
const OWN_FLEDER = {
  'Fledermäuse sind Vögel.': [false, 'Fledermäuse sind keine Vögel.'],
  'Fledermäuse fressen Mücken.': [true, 'zum Beispiel Mücken'],
  'Fledermäuse legen Eier.': [false, 'Fledermäuse legen keine Eier.'],
  'Fledermäuse bauen Nester.': [false, 'Fledermäuse bauen keine Nester.'],
  'Fledermäuse halten Winterschlaf.': [true, 'Deshalb halten sie Winterschlaf'],
  'Fledermäuse hören sehr gut.': [true, 'Fledermäuse hören sehr gut'],
  'Fledermäuse sind blind.': [false, 'Fledermäuse sind nicht blind.'],
  'Fledermäuse schlafen am Tag.': [true, 'Am Tag schlafen Fledermäuse'],
};
/** G3-671: the words that answer each reading goal (only its own paragraph may hold them), and the paragraph order */
const OWN_BIBER_ORDER = ['aussehen', 'burg', 'damm', 'futter'];
const OWN_ANSWER = { aussehen: ['Fell', 'Schwanz', 'Schwimmhäute'], damm: ['zu flach', 'tiefer'], futter: ['frisst', 'Rinde'] };
/** the chips that answer the goal of their paragraph (the gate's own reading) */
const OWN_KEYCHIPS = { aussehen: ['braunes Fell', 'Nagezähnen', 'breit und flach', 'Schwimmhäute'], burg: ['Äste und Zweige', 'Schlamm', 'Wohnhöhle', 'unter Wasser'],
  damm: ['zu flach', 'tiefer', 'Eingang', 'unter Wasser'], futter: ['Pflanzenfresser', 'zarte Blätter', 'Rinde', 'Kräuter'] };
/** G3-672: the heading of each squirrel paragraph, read from the words of the paragraph */
const OWN_HEADS = ['So sieht das Eichhörnchen aus', 'Das frisst das Eichhörnchen', 'So wohnt das Eichhörnchen'];
const ownHeadOf = (p) => (/(?<!\p{L})Fell(?!\p{L})/u.test(p) && /Schwanz/.test(p) ? 0 : /(?<!\p{L})fressen(?!\p{L})/u.test(p) ? 1 : /Kobel/.test(p) ? 2 : -1);
/** the topics of the lure headings: none of these words may stand in the text */
const OWN_LURE_WORDS = { 'Die Feinde des Eichhörnchens': ['Feind', 'Feinde', 'Marder', 'Habicht', 'Eule'], 'So alt wird ein Eichhörnchen': ['Jahre', 'Jahren', 'alt werden', 'Alter'] };
/** G3-673: the kind of a text by its features (numbered steps / must-may words / else it informs) */
const MODAL = /(?<!\p{L})(muss|musst|müssen|darf|darfst|dürfen|erlaubt|verboten)(?!\p{L})/u;
const ownKind = (lines) => (lines.filter((l) => /^\d+\. /.test(l)).length >= 3 ? 'anleit' : lines.some((l) => MODAL.test(l)) ? 'regel' : 'info');
/** G3-674: the good sources of every question (the gate's own reading) */
const OWN_Q = {
  'Wie schwer ist ein Elefant?': ['lexikon', 'sachbuch', 'suche'], 'Was ist heute in der Welt passiert?': ['radio', 'suche'],
  'Wie baut man ein Vogelhaus?': ['sachbuch', 'suche'], 'Was bedeutet das Wort „Vulkan“?': ['lexikon', 'suche'],
  'Wie wird das Wetter morgen?': ['radio', 'suche'], 'Welche Bäume wachsen in unserem Stadtwald?': ['expertin'],
  'Wie lebten die Ritter auf ihren Burgen?': ['sachbuch', 'lexikon', 'suche'], 'Was fressen die Rehe in unserem Wald im Winter?': ['expertin', 'sachbuch', 'lexikon', 'suche'],
  'Welche neuen Kinderbücher gibt es in diesem Monat?': ['zeitschrift', 'suche'], 'Woher hat der Dienstag seinen Namen?': ['lexikon', 'suche'],
};
/** G3-675: the branch of a fact card by its words; exactly one rule may match */
const BRANCH_RULES = [['Nahrung', /(?<!\p{L})frisst(?!\p{L})/u], ['Lebensraum', /(?<!\p{L})(lebt|Nest)(?!\p{L})/u],
  ['Besonderes', /(?<!\p{L})(kann|klappert|springt|riecht|Winterschlaf)(?!\p{L})/u], ['Aussehen', /(?<!\p{L})(Fell|Gefieder|Schwanz|Vorderpfoten|Beine)(?!\p{L})/u]];
const ownBranch = (s) => { const m = BRANCH_RULES.filter(([, re]) => re.test(s)).map(([b]) => b); return m.length === 1 ? m[0] : '?' + m.join('+'); };
/** G3-676: the one Sachbuch among the four books */
const OWN_SACH = 'Reise zu den Planeten';
/** G3-679: the feelings that fit Lotta beside the stage (feuchte Hände, das klopfende Herz, «am liebsten weglaufen») */
const OWN_FIT = ['ängstlich', 'aufgeregt', 'nervös', 'unsicher'];
/** G3-683: an open question starts with a question word; a Ja-Nein question with its verb */
const QWORD = /^(Wer|Was|Wann|Wo|Wie|Warum|Welche|Welcher|Welches|Woher|Wohin|Wieso|Seit wann)(?!\p{L})/u;
const ownAsk = (q) => (QWORD.test(q) ? 'offen' : 'jn');
/** G3-684: the features of story, poem and scene, read from the text itself */
function ownFeatures(kind, t) {
  if (kind === 'story') return { absaetze: t.story.length >= 2 ? 1 : 0, verse: 0, strophen: 0, reime: 0, rollen: 0, regie: 0, rede: /„/.test(t.story.join(' ')) ? 1 : 0 };
  if (kind === 'poem') return { absaetze: 0, verse: 1, strophen: t.poem.length >= 2 ? 1 : 0, reime: t.poem.every((st) => rhymes(endOf(st[0]), endOf(st[1])) || rhymes(endOf(st[0]), endOf(st[2]))) ? 1 : 0, rollen: 0, regie: 0, rede: /„/.test(t.poem.flat().join(' ')) ? 1 : 0 };
  return { absaetze: 0, verse: 0, strophen: 0, reime: 0, rollen: t.scene.some((l) => l[0]) ? 1 : 0, regie: t.scene.some((l) => l[1]) ? 1 : 0, rede: /„/.test(t.scene.map((l) => l[2]).join(' ')) ? 1 : 0 };
}
/** the kind as the child ticks it: with its article («Text A ist: eine Geschichte») */
const OWN_KINDNAME = { story: 'eine Geschichte', poem: 'ein Gedicht', scene: 'eine Theaterszene' };
/** G3-672: the words of each squirrel paragraph that carry its main point (each stands in its paragraph as printed) */
const OWN_KEYWORDS = [['rotbraunes bis dunkelbraunes Fell', 'buschiger Schwanz', 'Pinsel', 'scharfen Krallen'], ['Nüsse', 'Bucheckern', 'Samen', 'Im Herbst vergraben'], ['Nest', 'Kobel', 'in einem Baum', 'Junge']];
/** G3-685: what the repetition of a poem does (the one right answer; the other two are plainly false) */
const OWN_WIRKUNG = 'Man merkt sich das Gedicht leichter.';
/** G3-685: words of the poems a Klasse-3 child may not know; the teacher's page explains each */
const OWN_HARD = ['Reigen'];
/** wording faults of any German string: an article that does not fit its noun, a capital after «zum Beispiel»
 *  mid-sentence, du and ihr mixed in one task (review 2026-12-07: «Text A ist ein Geschichte», «zum Beispiel Für die
 *  Leseecke», «Lies die Szene. … Schreibt auf …») */
const ARTICLE_FAULT = /(?<!\p{L})(ein (Geschichte|Theaterszene|Szene|Frage|Regel|Strophe|Zeile|Quelle|Karte|Rolle)|eine (Gedicht|Buch|Bild|Wort|Lexikon|Theaterstück))(?!\p{L})/u;
const BEISPIEL_CAP = /zum Beispiel (Für|In|Auf|Mit|Der|Die|Das|Den|Dem|Ein|Eine|Wenn|Bei|Am|Im|Zum|Zur|Von|Aus|An|Vor|Nach|Unter|Über)(?!\p{L})/u;
const IMP_DU = /^(Lies|Plane|Schreibe|Überlege|Kreuze|Male|Spiele|Zähle|Sprich|Übe|Stelle|Schau|Such|Baue|Wähle|Markiere|Unterstreiche|Kreise|Fülle|Schneide|Klebe|Setze|Hör|Erzähle|Gib|Packe|Prüfe|Finde|Ordne|Begründe|Bestimme|Führe|Notiere|Erkläre|Lege|Sammle)(?!\p{L})/u;
const IMP_IHR = /^(Lest|Plant|Schreibt|Überlegt|Kreuzt|Malt|Spielt|Zählt|Sprecht|Übt|Stellt|Schaut|Sucht|Baut|Wählt|Markiert|Unterstreicht|Kreist|Füllt|Schneidet|Klebt|Setzt|Hört|Erzählt|Gebt|Packt|Prüft|Findet|Ordnet|Begründet|Führt|Notiert|Erklärt|Legt|Sammelt)(?!\p{L})/u;
const sentencesOf = (x) => x.split(/(?<=[.!?])\s+/).map((y) => y.trim()).filter(Boolean);
function wordingFaults(x, where, task = false) {
  const f = [];
  const a = ARTICLE_FAULT.exec(x); if (a) f.push(`${where}: the article does not fit its noun («${a[0]}»)`);
  const z = BEISPIEL_CAP.exec(x); if (z) f.push(`${where}: a capital after «zum Beispiel» mid-sentence («${z[0]}»)`);
  if (task) { const ss = sentencesOf(x); if (ss.some((y) => IMP_DU.test(y)) && ss.some((y) => IMP_IHR.test(y))) f.push(`${where}: du and ihr mixed in one task`); }
  return f;
}
/** a page the text names («auf Seite 3») must exist */
const seiteFaults = (x, n, where) => [...x.matchAll(/Seite (\d+)/g)].filter((m) => Number(m[1]) > n).slice(0, 1).map((m) => `${where}: the text names Seite ${m[1]}, the page has ${n}`);
/** the child pages of a built page: the main page and every extra page that is not the teacher's */
/** the kind of a quoted question, a leading vocative («Oma, hast du …?») set aside */
const askOf = (q) => { const r = q.replace(/^\p{Lu}\p{Ll}+, /u, ''); return ownAsk(r.charAt(0).toUpperCase() + r.slice(1)); };
const childPages = (b) => 1 + b.extra.filter((p) => !/Für die Lehrkraft/.test(p.title || '')).length;
const OWN_FEATURE_IDS = ['absaetze', 'verse', 'strophen', 'reime', 'rollen', 'regie', 'rede'];
/** G3-685: rhyme, by the gate's own rule: from the last stressed vowel (an unstressed -e/-en/-er/-el ending kept with
 *  the syllable before it), ß as s, final b/d/g voiceless, double consonants single */
const endOf = (l) => l.replace(/[^\p{L}]+$/u, '').split(/\s+/).pop();
function rhymeKey(w) {
  // spelling to sound: ß as s, aa/ee/oo one long vowel, the lengthening h gone, double consonants single, final b/d/g voiceless
  let s = lc(w).replace(/ß/g, 's').replace(/aa/g, 'a').replace(/ee/g, 'e').replace(/oo/g, 'o')
    .replace(/([aeiouäöü])h(?=[^aeiouäöüy]|$)/g, '$1').replace(/([bcdfgklmnprstz])\1/g, '$1')
    .replace(/b$/, 'p').replace(/d$/, 't').replace(/g$/, 'k');
  // an unstressed ending stays with the stressed syllable before it (only when that syllable has a vowel of its own)
  let tail = '';
  const e = /(e|en|er|el|em|es)$/.exec(s);
  if (e && /[aeiouäöüy]/.test(s.slice(0, e.index))) { tail = e[0]; s = s.slice(0, e.index); }
  const m = /[aeiouäöüy]+[^aeiouäöüy]*$/.exec(s);
  return (m ? m[0] : s).replace(/^ai/, 'ei').replace(/^äu/, 'eu') + tail;
}
const rhymes = (a, b) => lc(a) !== lc(b) && rhymeKey(a) === rhymeKey(b);
/** G3-689: how often each role speaks, and the things the stage directions name */
const ownCount = (X, r) => X.lines.filter((l) => l[0] === r).length;
const directions = (X) => X.lines.filter((l) => !l[0]).map((l) => l[2]).join(' ');

/* ================================================================ 2. the bank */
function bankFaults(B) {
  const f = [];
  const picOk = (p, why) => {
    const i = p.indexOf('/'); const theme = p.slice(0, i), noun = p.slice(i + 1);
    try { resolve.fileUri(theme, noun); } catch (e) { f.push(`${why}: the picture ${p} is not in the library`); return; }
    if (/ (bw|sw)( \d+)?$/i.test(theme)) f.push(`${why}: ${p} is a black-and-white picture`);
    if (PICTURE_REFUSALS.has(theme + '|' + noun)) f.push(`${why}: ${p} is a refused picture`);
  };
  // Fledermäuse: every sentence the gate's own reading; the text proves or refutes it; at least 3 true and 3 false
  const ft = B.FLEDER.parts.map((p) => p[1]).join(' ');
  if (wordCount(ft) < 150) f.push(`Fledermäuse: the text has ${wordCount(ft)} words (at least 150)`);
  B.FLEDER.pics.forEach((p) => picOk(p, 'Fledermäuse'));
  for (const [s, p, tf] of B.FLEDER.claims) {
    const own = OWN_FLEDER[s];
    if (!own) { f.push(`Fledermäuse: the sentence «${s}» is not in the gate's reading`); continue; }
    if (own[0] !== tf) f.push(`Fledermäuse: «${s}» is keyed ${tf ? 'stimmt' : 'stimmt nicht'}, the gate reads ${own[0] ? 'stimmt' : 'stimmt nicht'}`);
    if (!ft.includes(own[1])) f.push(`Fledermäuse: the text does not settle «${s}» (no «${own[1]}»)`);
    picOk(p, 'Fledermäuse ' + s);
  }
  if (B.FLEDER.claims.filter((c) => c[2]).length < 3 || B.FLEDER.claims.filter((c) => !c[2]).length < 3) f.push('Fledermäuse: fewer than three true or three false sentences');
  // Biber: four paragraphs in the gate's order; each goal answered by its own paragraph only; the chips stand in their paragraph
  const bp = B.BIBER.parts;
  if (bp.map((p) => p.id).join() !== OWN_BIBER_ORDER.join()) f.push(`Biber: the paragraphs are ${bp.map((p) => p.id).join()}`);
  for (const [g, ws] of Object.entries(OWN_ANSWER)) {
    if (!B.BIBER.goals[g]) f.push(`Biber: no reading goal ${g}`);
    for (const w of ws) for (const p of bp) { const has = hasWord(p.text, w); if (p.id === g && !has) f.push(`Biber: the answer «${w}» is not in the ${g} paragraph`); if (p.id !== g && has) f.push(`Biber: the ${p.id} paragraph also answers the goal ${g} («${w}»)`); }
    for (const q of B.BIBER.partner[g] || []) if (q === g) f.push(`Biber: the goal ${g} is its own partner`);
  }
  for (const p of bp) {
    for (const w of p.chips.key.concat(p.chips.not)) if (!hasWord(p.text, w)) f.push(`Biber: the chip «${w}» is not in the ${p.id} paragraph`);
    if (p.chips.key.slice().sort().join('|') !== (OWN_KEYCHIPS[p.id] || []).slice().sort().join('|')) f.push(`Biber: the key chips of ${p.id} are ${p.chips.key.join(', ')}, the gate reads ${(OWN_KEYCHIPS[p.id] || []).join(', ')}`);
    for (const w of p.hard) if (!B.BIBER.explain[w]) f.push(`Biber: the hard word ${w} has no explanation`);
  }
  picOk(B.BIBER.pic, 'Biber');
  // Eichhörnchen: one heading a paragraph by the gate's reading; the lures name nothing the text says
  const hp = B.HOERNCHEN.parts;
  if (wordCount(hp.join(' ')) < 170) f.push(`Eichhörnchen: the text has ${wordCount(hp.join(' '))} words (at least 170)`);
  hp.forEach((p, i) => { if (ownHeadOf(p) !== i) f.push(`Eichhörnchen: paragraph ${i + 1} reads as heading ${ownHeadOf(p) + 1}`); });
  if (B.HOERNCHEN.heads.join('|') !== OWN_HEADS.join('|')) f.push(`Eichhörnchen: the headings are ${B.HOERNCHEN.heads.join(' / ')}`);
  for (const l of B.HOERNCHEN.lures) { const ws = OWN_LURE_WORDS[l]; if (!ws) { f.push(`Eichhörnchen: the lure «${l}» is not in the gate's reading`); continue; } for (const w of ws) if (hasWord(hp.join(' '), w)) f.push(`Eichhörnchen: the text speaks of the lure «${l}» («${w}»)`); }
  picOk(B.HOERNCHEN.pic, 'Eichhörnchen');
  // the text kinds: three of each, each kind the gate's own reading of its features
  for (const [id, kind, title, lines] of B.TEXTSORTEN) { const own = ownKind(lines); if (own !== kind) f.push(`Textsorten: ${id} is keyed ${kind}, the gate reads ${own}`); if (!title) f.push(`Textsorten: ${id} has no title`); }
  for (const k of ['info', 'anleit', 'regel']) if (B.TEXTSORTEN.filter((x) => x[1] === k).length < 3) f.push(`Textsorten: fewer than three ${k} texts`);
  // the sources: six, each question the gate's own set, at least one good source
  if (B.QUELLEN.sources.length !== 6) f.push(`Quellen: ${B.QUELLEN.sources.length} sources`);
  for (const [q, s] of B.QUELLEN.questions) { const own = OWN_Q[q]; if (!own) { f.push(`Quellen: the question «${q}» is not in the gate's reading`); continue; } if (s.slice().sort().join() !== own.slice().sort().join()) f.push(`Quellen: «${q}» is keyed ${s.join(',')}, the gate reads ${own.join(',')}`); for (const x of s) if (!B.QUELLEN.sources.some((y) => y.id === x)) f.push(`Quellen: no source ${x}`); }
  // the fact cards: two a branch, each branch the gate's own reading
  for (const [id, a] of Object.entries(B.FAKTEN)) {
    for (const [s, br] of a.cards) { const own = ownBranch(s); if (own !== br) f.push(`Fakten: «${s}» (${id}) is keyed ${br}, the gate reads ${own}`); }
    for (const br of B.BRANCHES) if (a.cards.filter((c) => c[1] === br).length !== 2) f.push(`Fakten: ${id} has not two cards for ${br}`);
  }
  // the books: one Sachbuch, the gate's own; covers in the library; blurbs short enough for the cover
  const sach = B.BUECHER.filter((b) => b.kind === 'sach');
  if (sach.length !== 1 || sach[0].title !== OWN_SACH) f.push(`Bücher: the Sachbuch is ${sach.map((b) => b.title).join(', ') || 'none'}, the gate reads ${OWN_SACH}`);
  for (const b of B.BUECHER) { picOk(b.pic, 'Buch ' + b.title); if (wordCount(b.blurb) > 45) f.push(`Bücher: the blurb of ${b.title} has ${wordCount(b.blurb)} words`); }
  // the story of the talk, Lotta's story
  if (wordCount(B.GESPRAECH.text.join(' ')) < 250) f.push(`Gespräch: the story has ${wordCount(B.GESPRAECH.text.join(' '))} words`);
  if (B.GESPRAECH.impulses.length !== 4) f.push(`Gespräch: ${B.GESPRAECH.impulses.length} talk cards`);
  if (B.FIGUR.fit.slice().sort().join() !== OWN_FIT.slice().sort().join()) f.push(`Figur: the fitting feelings are ${B.FIGUR.fit.join(', ')}, the gate reads ${OWN_FIT.join(', ')}`);
  for (const w of B.FIGUR.notFit) if (OWN_FIT.includes(w)) f.push(`Figur: ${w} is keyed not fitting, the gate reads fitting`);
  for (const cue of ['Herz klopft', 'feucht', 'weglaufen']) if (!B.FIGUR.text.join(' ').includes(cue)) f.push(`Figur: the text has no cue «${cue}»`);
  // the interview: open questions start with a question word, Ja-Nein questions with their verb; all in the Sie-form
  for (const [k, qs] of [['offen', B.INTERVIEW.open], ['jn', B.INTERVIEW.yesno]]) for (const q of qs) { if (ownAsk(q) !== k) f.push(`Interview: «${q}» is keyed ${k}, the gate reads ${ownAsk(q)}`); if (!/\?$/.test(q)) f.push(`Interview: «${q}» is no question`); if (!/(?<!\p{L})(Sie|Ihnen|Ihr|Ihre|Ihren|Ihrer)(?!\p{L})/u.test(q)) f.push(`Interview: «${q}» is not in the Sie-form`); }
  for (const q of B.INTERVIEW.given) if (!/(?<!\p{L})(Sie|Ihnen|Ihr|Ihre|Ihrer)(?!\p{L})/u.test(q)) f.push(`Interview: «${q}» is not in the Sie-form`);
  // story, poem and scene: the gate's own features; every feature row tells at least two texts apart
  if (B.MERKMALE.map((m) => m[0]).join() !== OWN_FEATURE_IDS.join()) f.push(`Merkmale: the rows are ${B.MERKMALE.map((m) => m[0]).join()}`);
  for (const t of B.DREI_TEXTE) {
    const F = ['story', 'poem', 'scene'].map((k) => ownFeatures(k, t));
    for (const id of OWN_FEATURE_IDS) if (new Set(F.map((x) => x[id])).size < 2 && id !== 'rede') f.push(`Drei Texte: the feature ${id} does not tell the texts apart`);
    if (F[1].reime !== 1) f.push(`Drei Texte: the poem of ${t.id} does not rhyme`);
    if (F[1].rede || F[2].rede) f.push(`Drei Texte: the poem or the scene of ${t.id} has speech marks (the row Redezeichen would not tell them apart)`);
    if (!F[0].rede) f.push(`Drei Texte: the story of ${t.id} has no speech marks`);
    t.poem.forEach((st, i) => { if (st.length !== 4) f.push(`Drei Texte: stanza ${i + 1} of ${t.id} has ${st.length} lines`); if (!rhymes(endOf(st[0]), endOf(st[1])) || !rhymes(endOf(st[2]), endOf(st[3]))) f.push(`Drei Texte: stanza ${i + 1} of the poem ${t.id} is no Paarreim (${st.map(endOf).join(', ')})`); });
  }
  // the poems: the Paarreim aabb, the Kreuzreim abab, nothing else rhymes; one comparison with «wie» in the Kreuzreim poem
  for (const P of B.GEDICHTE) {
    for (const [k, form] of [['paar', [1, 0, 3, 2]], ['kreuz', [2, 3, 0, 1]]]) for (const [si, st] of P[k].st.entries()) {
      if (st.length !== 4) f.push(`Gedichte: ${P[k].title} stanza ${si + 1} has ${st.length} lines`);
      st.forEach((l, li) => { for (let j = 0; j < 4; j++) if (j !== li) { const r = rhymes(endOf(l), endOf(st[j])); if (j === form[li] && !r) f.push(`Gedichte: ${P[k].title}: «${endOf(l)}» does not rhyme on «${endOf(st[j])}»`); if (j !== form[li] && r) f.push(`Gedichte: ${P[k].title}: «${endOf(l)}» also rhymes on «${endOf(st[j])}»`); } });
    }
    const ends = [P.paar, P.kreuz].flatMap((p) => p.st.flat().map(endOf));
    ends.forEach((e, i) => { const n = ends.filter((x, j) => j !== i && rhymes(e, x)).length; if (n !== 1) f.push(`Gedichte: «${e}» rhymes on ${n} words of the two poems (${P.id})`); });
    const kt = P.kreuz.st.flat().join(' '), pt = P.paar.st.flat().join(' ');
    if (!kt.includes(P.vergleich) || !/ wie /.test(P.vergleich)) f.push(`Gedichte: the comparison «${P.vergleich}» is not in ${P.kreuz.title}`);
    if (/(?<!\p{L})wie(?!\p{L})/u.test(pt)) f.push(`Gedichte: the Paarreim poem ${P.paar.title} has a «wie» too`);
    if (kt.split(P.wiederholung).length - 1 < 2) f.push(`Gedichte: the repetition «${P.wiederholung}» stands less than twice in ${P.kreuz.title}`);
  }
  for (const k of B.KREUZ_START) {
    const [a, b] = k.lines.map(endOf);
    for (const w of k.words[0]) if (!rhymes(w, a) || rhymes(w, b)) f.push(`Kreuzreim: «${w}» is no rhyme for verse 3 («${a}»)`);
    for (const w of k.words[1]) if (!rhymes(w, b) || rhymes(w, a)) f.push(`Kreuzreim: «${w}» is no rhyme for verse 4 («${b}»)`);
  }
  // reading aloud: 110 to 170 words, every pause mark between two words
  for (const v of B.VORLESEN) { const plain = v.text.replace(/ \|\|? /g, ' '); const n = wordCount(plain); if (n < 110 || n > 170) f.push(`Vorlesen: ${v.id} has ${n} words`); if (/\|/.test(plain) || / {2}/.test(plain)) f.push(`Vorlesen: ${v.id} has a pause mark not between two words`); for (const fg of v.figures) if (!plain.includes(fg)) f.push(`Vorlesen: ${fg} is not in ${v.id}`); }
  // freeze frames: every role in its story
  for (const s of B.STANDBILD) { if (s.scenes.length !== 3) f.push(`Standbild: ${s.id} has ${s.scenes.length} scenes`); for (const r of s.roles) if (!s.scenes.join(' ').includes(r)) f.push(`Standbild: ${r} is not in ${s.id}`); }
  // the play: every role speaks at least twice; the small role speaks least; every prop is named in the directions, no lure is named
  const X = B.THEATER, dir = directions(X), all = X.lines.map((l) => l[2]).join(' ');
  for (const r of X.roles) if (ownCount(X, r) < 2) f.push(`Theater: ${r} speaks ${ownCount(X, r)} times`);
  if (Math.min(...X.roles.map((r) => ownCount(X, r))) !== ownCount(X, X.small) || X.roles.filter((r) => ownCount(X, r) === ownCount(X, X.small)).length !== 1) f.push(`Theater: the small role ${X.small} is not the one role that speaks least`);
  for (const p of X.props) if (!dir.includes(p)) f.push(`Theater: the prop ${p} is not in the stage directions`);
  for (const p of X.notProps) if (hasWord(all, p)) f.push(`Theater: the lure ${p} is named in the play`);
  for (const l of X.lines) if (l[0] && !X.roles.includes(l[0])) f.push(`Theater: the speaker ${l[0]} is no role`);
  if (B.REFERAT.length < 3 || B.REFERAT.some((r) => r.cards.length !== 4)) f.push('Referat: not three topics of four cards');
  if (B.INSELN.length !== 6) f.push(`Lernlandkarte: ${B.INSELN.length} islands`);
  // review 2026-12-07: the squirrel's key words stand in their paragraphs as printed
  if (JSON.stringify(B.HOERNCHEN.keywords) !== JSON.stringify(OWN_KEYWORDS)) f.push(`Eichhörnchen: the key words are ${JSON.stringify(B.HOERNCHEN.keywords)}, the gate reads ${JSON.stringify(OWN_KEYWORDS)}`);
  (B.HOERNCHEN.keywords || []).forEach((ks, i) => { for (const k of ks) if (!hasWord(hp[i] || '', k)) f.push(`Eichhörnchen: the keyword «${k}» is not in paragraph ${i + 1}`); });
  // the play lines of G3-684: spoken sentences of the story, as printed
  const story = B.DREI_TEXTE[0].story.join(' ');
  for (const x of B.DREI_TEXTE_REWRITE || []) { if (!story.includes(x)) f.push(`Drei Texte: the play line «${x}» is not in the story`); if (!/„[^“]+“/.test(x)) f.push(`Drei Texte: the play line «${x}» has no spoken words`); }
  if ((B.DREI_TEXTE_REWRITE || []).length !== 2) f.push('Drei Texte: not two play lines');
  // the poems: no comma before «und» at the end of a verse; every hard word explained; the effect of the repetition
  const poems = B.GEDICHTE.flatMap((P) => [P.paar.st, P.kreuz.st]).concat([B.DREI_TEXTE.map((t) => t.poem).flat()], B.KREUZ_START.map((k) => [k.lines]));
  for (const st of poems.flat()) st.forEach((l, i) => { if (i + 1 < st.length && /,$/.test(l) && /^und(?!\p{L})/u.test(st[i + 1])) f.push(`Gedichte: a comma before «und» at a verse end («${l}»)`); });
  for (const P of B.GEDICHTE) for (const w of OWN_HARD) if ([P.paar, P.kreuz].some((q) => hasWord(q.st.flat().join(' '), w)) && !(P.explain && hasWord(P.explain, w))) f.push(`Gedichte: the word «${w}» (${P.id}) is not explained for the teacher`);
  if (B.WIRKUNG[0] !== OWN_WIRKUNG || new Set(B.WIRKUNG).size !== 3) f.push(`Gedichte: what the repetition does is keyed «${B.WIRKUNG[0]}», the gate reads «${OWN_WIRKUNG}»`);
  // reading aloud: the teacher's Ja-Nein question and the word group stand in the text
  for (const v of B.VORLESEN) {
    const plain = v.text.replace(/ \|\|? /g, ' ');
    const q = (/^„([^“]+)“$/.exec(v.yesNo || '') || [])[1];
    if (!q || !plain.includes(v.yesNo)) f.push(`Vorlesen: the Ja-Nein question ${v.yesNo} is not in the text ${v.id}`);
    else if (!/\?$/.test(q) || askOf(q) !== 'jn') f.push(`Vorlesen: ${v.yesNo} is no Ja-Nein question`);
    if (!v.group || !plain.includes(v.group.join(' '))) f.push(`Vorlesen: «${(v.group || []).join(' / ')}» is not one word group in the text ${v.id}`);
  }
  // the books: no blurb gives the answer to «Welches ist das Sachbuch?»
  for (const b of B.BUECHER) if (/Sachbuch/.test(b.blurb)) f.push(`Bücher: the blurb of ${b.title} names «Sachbuch»`);
  // wording: articles and «zum Beispiel» in every text of the bank
  for (const x of wordingFaults(JSON.stringify(B), 'the bank')) f.push(x);
  // no French quotation marks in any German text of the bank
  const blob = JSON.stringify(B);
  if (/[«»]/.test(blob)) f.push('the bank has French quotation marks');
  return f;
}

/* ================================================================ 3. the pages */
function buildPage(t, lv, seed) {
  const b = t.build({ theme: null, difficulty: lv, locale: 'de', unit: null }, { rng: makeRng(instanceSeed({ typeId: t.id, theme: null, difficulty: lv, seedEpoch: 1, variant: seed })), variant: seed, seedVariant: seed });
  return { html: b.bodyHtml, meta: b.meta, extra: b.extraPages || [] };
}
const txt = ($, el) => norm($(el).text());
const optsOf = ($, e) => $(e).find('[data-d3-opt]').toArray();
/** every fault of one built page: each key against the gate's own answer */
function pageFaults(id, lv, built, B = B0) {
  const f = [];
  const mode = MODE[id];
  const $ = cheerio.load(built.html, null, false);
  const X = cheerio.load(built.extra.map((p) => p.bodyHtml).join(''), null, false);
  const P = `${id} L${lv}`;
  $('style').remove(); X('style').remove();
  const all = norm($.root().text() + ' ' + X.root().text());
  if (/undefined|NaN|\[object|__[A-Z]|\{\p{L}+\}/u.test(all)) f.push(`${P}: a raw placeholder on the page`);
  { const bad = [...all].filter((ch) => !inFonts(ch)); if (bad.length) f.push(`${P}: the sign ${bad[0]} is in no page font`); }
  if (/[«»]/.test(all)) f.push(`${P}: French quotation marks on the page`);
  // the wording rules read the page with a space between elements (a label and its options are separate words)
  const spaced = cheerio.load((built.html + built.extra.map((p) => p.bodyHtml).join('')).replace(/<style[\s\S]*?<\/style>/g, '').replace(/</g, ' <'), null, false);
  const allSp = norm(spaced.root().text());
  f.push(...wordingFaults(allSp, P), ...seiteFaults(allSp, childPages(built), P));
  if (/ [.,;:!?]/.test(all.replace(/ […]/g, ''))) f.push(`${P}: a space before a punctuation mark («${(/.{0,20} [.,;:!?]/.exec(all.replace(/ […]/g, '')) || [''])[0]}»)`);
  if (!built.extra.length || !/Für die Lehrkraft/.test(built.extra[built.extra.length - 1].title || '')) f.push(`${P}: no teacher's page at the end`);
  // pictures: no picture twice on a page
  const pics = $('[data-d3-pic]').map((i, e) => $(e).attr('data-d3-pic')).get();
  if (new Set(pics).size !== pics.length) f.push(`${P}: a picture twice`);
  // every closed item: a key; one right option (or the multi key = the right bits)
  $('[data-d3-item]').each((i, e) => {
    const it = $(e).attr('data-d3-item'), k = $(e).attr('data-d3-key');
    if (!k) { f.push(`${P}: the item ${it} has no key`); return; }
    const o = optsOf($, e);
    if (!o.length) return;
    const bits = o.map((x) => $(x).attr('data-d3-right')).join('');
    if ($(e).attr('data-d3-multi')) { if (bits !== k) f.push(`${P}: the multi item ${it} is keyed ${k}, its options mark ${bits}`); if (!/1/.test(bits) && mode !== 'markieren') f.push(`${P}: the multi item ${it} has no right option`); }
    else if (bits.replace(/0/g, '').length !== 1) f.push(`${P}: the item ${it} has not one right option (${bits})`);
  });
  const item = (re) => $('[data-d3-item]').filter((i, e) => re.test($(e).attr('data-d3-item'))).toArray();
  const key = (e) => $(e).attr('data-d3-key');
  const rightWords = (e) => optsOf($, e).filter((x) => $(x).attr('data-d3-right') === '1').map((x) => $(x).attr('data-d3-opt'));
  if (mode === 'vorwissen') {
    if (lv === 1) {
      const cs = item(/^c\d$/);
      if (cs.length !== 5) f.push(`${P}: ${cs.length} sentences, not 5`);
      let nTrue = 0;
      cs.forEach((e) => { const s = txt($, $(e).parent().find('[data-d3-claim]')); const own = OWN_FLEDER[s]; if (!own) { f.push(`${P}: the sentence «${s}» is unknown to the gate`); return; } if (own[0]) nTrue++; if (key(e) !== (own[0] ? 'stimmt' : 'stimmt nicht')) f.push(`${P}: «${s}» is keyed ${key(e)}, the gate reads ${own[0] ? 'stimmt' : 'stimmt nicht'}`); });
      if (nTrue < 2 || nTrue > 3) f.push(`${P}: ${nTrue} of the five sentences are true (2 or 3)`);
    } else {
      if ($('[data-d3-kwl]').length !== 3) f.push(`${P}: not the three KWL columns`);
      if ((lv === 3) !== /Diese Fragen beantwortet der Text nicht/.test(all)) f.push(`${P}: the open questions ${lv === 3 ? 'missing' : 'on Stufe 2'}`);
    }
    if (!X('[data-d3-part]').length || !all.includes(B.FLEDER.parts[2][1].slice(0, 40))) f.push(`${P}: the bat text is not printed`);
  }
  if (mode === 'markieren') {
    const goal = $('[data-d3-goal]').attr('data-d3-goal');
    const paras = $('[data-d3-para]').add(X('[data-d3-para]')).map((i, e) => (i < $('[data-d3-para]').length ? $(e) : X(e)).attr('data-d3-para')).get();
    if (lv === 1) {
      if (paras.length !== 2 || !paras.includes(goal)) f.push(`${P}: the two paragraphs ${paras.join(',')} do not hold the goal ${goal}`);
      item(/^k\d$/).forEach((e) => {
        const pid = $(e).closest('.l2-card').find('[data-d3-para]').attr('data-d3-para'); const ptxt = txt($, $(e).closest('.l2-card').find('[data-d3-para]'));
        for (const x of optsOf($, e)) { const w = $(x).attr('data-d3-opt'); const right = pid === goal && OWN_KEYCHIPS[pid].includes(w); if (!hasWord(ptxt, w)) f.push(`${P}: the chip «${w}» is not in its paragraph`); if (($(x).attr('data-d3-right') === '1') !== right) f.push(`${P}: the chip «${w}» (${pid}, goal ${goal}) is keyed ${$(x).attr('data-d3-right')}`); }
      });
      item(/^a\d$/).forEach((e) => { const pid = $(e).closest('.l2-card').find('[data-d3-para]').attr('data-d3-para'); if (key(e) !== (pid === goal ? 'ja' : 'nein')) f.push(`${P}: the paragraph ${pid} (goal ${goal}) is keyed ${key(e)}`); });
    } else {
      if (paras.join() !== OWN_BIBER_ORDER.join()) f.push(`${P}: the paragraphs are ${paras.join()}`);
      const w = item(/^where$/)[0]; if (!w || key(w) !== String(OWN_BIBER_ORDER.indexOf(goal) + 1)) f.push(`${P}: the answer paragraph is keyed ${w && key(w)}, the gate reads ${OWN_BIBER_ORDER.indexOf(goal) + 1}`);
      if ($('[data-d3-margin]').length + X('[data-d3-margin]').length !== 4) f.push(`${P}: not a margin beside every paragraph`);
    }
  }
  if (mode === 'wiedergeben') {
    if (lv === 1) {
      const heads = $('[data-d3-head]').map((i, e) => [[$(e).attr('data-d3-head'), txt($, e)]]).get();
      if (heads.length !== 4 || heads.filter(([, h]) => !OWN_HEADS.includes(h)).length !== 1) f.push(`${P}: not three headings and one lure`);
      item(/^h\d$/).forEach((e) => { const p = txt($, $(e).closest('.l2-card').find('.d3-text')); const own = ownHeadOf(p); const h = (heads.find(([l]) => l === key(e)) || [])[1]; if (h !== OWN_HEADS[own]) f.push(`${P}: the paragraph «${p.slice(0, 30)}» is keyed ${key(e)} (${h}), the gate reads ${OWN_HEADS[own]}`); });
    } else if (/Buchstabe/.test(all)) f.push(`${P}: the heading letters on Stufe ${lv}`);
    if ((lv === 3) !== /in drei Sätzen zusammen/.test(all)) f.push(`${P}: the summary ${lv === 3 ? 'missing' : 'on Stufe ' + lv}`);
    if (!/Stichwortzettel/.test(all) || /Spickzettel/.test(all) || !/Am interessantesten fand ich/.test(all)) f.push(`${P}: no Stichwortzettel (or a Spickzettel) or no own view`);
    if (lv > 1) OWN_KEYWORDS.forEach((ks, i) => { if (!all.includes(`Absatz ${i + 1}: ${ks.join(', ')}`)) f.push(`${P}: the teacher's key words of paragraph ${i + 1} are not ${ks.join(', ')}`); });
    if (/wichtigsten Satz|wichtigsten Sätze/.test(all)) f.push(`${P}: the page still asks for the most important sentence`);
  }
  if (mode === 'textsorten') {
    const ts = item(/^t\d$/);
    if (ts.length !== (lv === 1 ? 3 : 6)) f.push(`${P}: ${ts.length} texts`);
    const kinds = [];
    ts.forEach((e) => { const id2 = $(e).closest('[data-d3-tcard]').attr('data-d3-tcard'); const tx = B.TEXTSORTEN.find((x) => x[0] === id2); if (!tx) { f.push(`${P}: unknown text ${id2}`); return; } const own = ownKind(tx[3]); kinds.push(own); if (key(e) !== own) f.push(`${P}: ${id2} is keyed ${key(e)}, the gate reads ${own}`); });
    for (const k of ['info', 'anleit', 'regel']) if (kinds.filter((x) => x === k).length !== (lv === 1 ? 1 : 2)) f.push(`${P}: not ${lv === 1 ? 1 : 2} texts of the kind ${k}`);
    if ((lv === 3) !== /Unsere Klassenregel/.test(built.extra.map((p) => p.title).join('|'))) f.push(`${P}: the class rule ${lv === 3 ? 'missing' : 'on Stufe ' + lv}`);
  }
  if (mode === 'quellen') {
    const letters = $('[data-d3-source]').map((i, e) => $(e).attr('data-d3-source')).get();
    if (letters.length !== 6) f.push(`${P}: ${letters.length} sources`);
    const qs = item(/^q\d$/);
    if (qs.length !== (lv === 1 ? 4 : 8)) f.push(`${P}: ${qs.length} questions`);
    qs.forEach((e) => { const q = txt($, $(e).find('.d3-wrap')); const own = OWN_Q[q]; if (!own) { f.push(`${P}: the question «${q}» is unknown to the gate`); return; } const want = own.map((s) => 'ABCDEF'[letters.indexOf(s)]).sort().join(''); if (key(e) !== want) f.push(`${P}: «${q}» is keyed ${key(e)}, the gate reads ${want}`); });
    if ((lv >= 2) !== /Nachschlagen/.test(built.extra.map((p) => p.title).join('|'))) f.push(`${P}: the look-up page ${lv >= 2 ? 'missing' : 'on Stufe 1'}`);
    if ((lv === 3) !== /Meine eigene Frage/.test(all)) f.push(`${P}: the own question ${lv === 3 ? 'missing' : 'on Stufe ' + lv}`);
  }
  if (mode === 'sachtextschreiben') {
    const cs = item(/^f\d$/);
    if (cs.length !== 8) f.push(`${P}: ${cs.length} fact cards`);
    const n = {}; cs.forEach((e) => { const s = txt($, e); const own = ownBranch(s); n[own] = (n[own] || 0) + 1; if (key(e) !== own) f.push(`${P}: «${s}» is keyed ${key(e)}, the gate reads ${own}`); });
    for (const br of B.BRANCHES) if (n[br] !== 2) f.push(`${P}: ${n[br] || 0} cards for ${br}`);
    if ($('[data-d3-branch]').map((i, e) => $(e).attr('data-d3-branch')).get().join() !== B.BRANCHES.join()) f.push(`${P}: the branches of the cluster are not the four`);
    if ((lv === 3) !== /Kinderlexikon gefunden/.test(all)) f.push(`${P}: the own facts ${lv === 3 ? 'missing' : 'on Stufe ' + lv}`);
  }
  if (mode === 'buchauswahl') {
    const titles = $('[data-d3-cover]').map((i, e) => txt($, $(e).find('.d3-wrap').first())).get();
    if (titles.length !== 4) f.push(`${P}: ${titles.length} covers`);
    const s = item(/^sach$/)[0]; const want = String(titles.indexOf(OWN_SACH) + 1);
    if (!s || key(s) !== want) f.push(`${P}: the Sachbuch is keyed ${s && key(s)}, the gate reads ${want}`);
    if ((lv >= 2) !== /Ich wähle das Buch, weil/.test(all)) f.push(`${P}: the reason ${lv >= 2 ? 'missing' : 'on Stufe 1'}`);
  }
  if (mode === 'figurbrief') {
    if (lv === 1) { const e = item(/^feel$/)[0]; if (!e) f.push(`${P}: no feeling words`); else for (const x of optsOf($, e)) { const w = $(x).attr('data-d3-opt'); if (($(x).attr('data-d3-right') === '1') !== OWN_FIT.includes(w)) f.push(`${P}: «${w}» is keyed ${$(x).attr('data-d3-right')}`); } }
    if ((lv === 3) !== /Mein Brief an Lotta/.test(built.extra.map((p) => p.title).join('|'))) f.push(`${P}: the letter ${lv === 3 ? 'missing' : 'on Stufe ' + lv}`);
  }
  if (mode === 'interview') {
    const ss = item(/^s\d$/);
    if (ss.length !== 6) f.push(`${P}: ${ss.length} questions to sort`);
    ss.forEach((e) => { const q = txt($, $(e).find('.d3-wrap')); if (key(e) !== ownAsk(q)) f.push(`${P}: «${q}» is keyed ${key(e)}, the gate reads ${ownAsk(q)}`); const want = ownAsk(q) === 'offen' ? 'offene Frage' : 'Ja-Nein-Frage'; if (rightWords(e).join() !== want) f.push(`${P}: «${q}» marks ${rightWords(e).join()}`); });
    if (lv === 1 && $('[data-d3-qfield]').length) f.push(`${P}: own question fields on Stufe 1`);
    if (lv > 1 && $('[data-d3-qfield]').length !== 8) f.push(`${P}: not eight question fields`);
  }
  if (mode === 'textarten') {
    const t = B.DREI_TEXTE[0];
    const order = X('[data-d3-textkind]').map((i, e) => X(e).attr('data-d3-textkind')).get();
    if (order.slice().sort().join() !== 'poem,scene,story') f.push(`${P}: the three texts are ${order.join()}`);
    const F = order.map((k) => ownFeatures(k, t));
    for (const id2 of OWN_FEATURE_IDS) { const e = item(new RegExp('^m' + id2 + '$'))[0]; const want = F.map((x) => x[id2]).join(''); if (!e || key(e) !== want) f.push(`${P}: the row ${id2} is keyed ${e && key(e)}, the gate reads ${want}`); }
    order.forEach((k, i) => { const e = item(new RegExp('^n' + i + '$'))[0]; if (!e || key(e) !== OWN_KINDNAME[k]) f.push(`${P}: text ${'ABC'[i]} is keyed ${e && key(e)}, the gate reads ${OWN_KINDNAME[k]}`); });
    if (lv === 3) {
      const story = B.DREI_TEXTE[0].story.join(' ');
      const lines = $('[data-d3-zone="rewrite"] .d3-wrap').filter((i, e) => /italic/.test($(e).attr('style') || '')).map((i, e) => txt($, e)).get();
      if (lines.length !== 2) f.push(`${P}: ${lines.length} sentences to rewrite`);
      for (const x of lines) { if (!story.includes(x)) f.push(`${P}: the sentence «${x}» is not in the story`); if (!/„[^“]+“/.test(x)) f.push(`${P}: the sentence «${x}» has no spoken words`); }
    }
    if ((lv >= 2) !== $('[data-d3-zone="names"] .d3-label').toArray().some((e) => txt($, e) === 'weil'))f.push(`${P}: the reasons ${lv >= 2 ? 'missing' : 'on Stufe 1'}`);
  }
  if (mode === 'gedichte') {
    const poems = $('[data-d3-poem]').toArray();
    if (poems.length !== 2) f.push(`${P}: ${poems.length} poems`);
    const allEnds = poems.flatMap((p) => $(p).find('.d3-wrap').map((i, e) => endOf(txt($, e))).get());
    poems.forEach((p, pi) => {
      const lines = $(p).find('.d3-wrap').map((i, e) => txt($, e)).get();
      if (lines.length !== 8) f.push(`${P}: poem ${pi + 1} has ${lines.length} lines`);
      // the gate's own rhyme letters: a new letter for every new rhyme sound
      const L = []; const keys = []; lines.forEach((l) => { const k = rhymeKey(endOf(l)); let j = keys.indexOf(k); if (j < 0) { keys.push(k); j = keys.length - 1; } L.push('abcdefgh'[j]); });
      if (lv >= 2) {
        const got = $(p).find('[data-d3-item^="r"]').map((i, e) => key(e)).get().join('');
        if (got !== L.join('')) f.push(`${P}: the rhyme letters of poem ${pi + 1} are keyed ${got}, the gate reads ${L.join('')}`);
        const form = L.slice(0, 4).join('') === 'aabb' ? 'Paarreim' : L.slice(0, 4).join('') === 'abab' ? 'Kreuzreim' : '?';
        const fe = $(p).find('[data-d3-item^="f"]')[0]; if (!fe || key(fe) !== form) f.push(`${P}: poem ${pi + 1} is keyed ${fe && key(fe)}, the gate reads ${form}`);
      }
    });
    if (lv === 1) item(/^q\d$/).forEach((e) => { const w = (/„(\p{L}+)“/u.exec(txt($, e)) || [])[1]; const partners = allEnds.filter((x) => rhymes(w || '', x)); if (partners.length !== 1 || key(e) !== partners[0]) f.push(`${P}: «${w}» is keyed ${key(e)}, the gate reads ${partners.join('/') || 'none'}`); });
    const kreuzTitle = txt($, $('[data-d3-poem="kreuz"] .l2-head').first()), kreuzText = $('[data-d3-poem="kreuz"] [data-d3-verse]').map((i, e) => txt($, e)).get().join(' ');
    const wie = item(/^wie$/)[0], wk = item(/^wirkung$/)[0];
    if ((lv === 1) !== !!wie) f.push(`${P}: the «wie» task ${lv === 1 ? 'missing' : 'on Stufe ' + lv}`);
    if (wie && (!kreuzText.includes(key(wie)) || !/(?<!\p{L})wie(?!\p{L})/u.test(key(wie)) || !txt($, wie).includes(`„${kreuzTitle}“`))) f.push(`${P}: the «wie» task is keyed «${key(wie)}», which is not a comparison of the poem „${kreuzTitle}“`);
    if ((lv > 1) !== !!wk) f.push(`${P}: the question what the repetition does ${lv > 1 ? 'missing' : 'on Stufe 1'}`);
    if (wk && (key(wk) !== OWN_WIRKUNG || rightWords(wk).join() !== OWN_WIRKUNG)) f.push(`${P}: the repetition is keyed «${key(wk)}», the gate reads «${OWN_WIRKUNG}»`);
    if ((lv === 3) !== /Meine Strophe im Kreuzreim/.test(built.extra.map((p) => p.title).join('|'))) f.push(`${P}: the own stanza ${lv === 3 ? 'missing' : 'on Stufe ' + lv}`);
  }
  if (mode === 'theater') {
    const T = B.THEATER;
    item(/^c\d$/).forEach((e) => { const r = txt($, $(e).find('.d3-label').first()); if (key(e) !== String(ownCount(T, r))) f.push(`${P}: ${r} is keyed ${key(e)}, the gate counts ${ownCount(T, r)}`); });
    // the counts on the page are the counts of the printed play
    const heft = X('[data-d3-line]').map((i, e) => X(e).attr('data-d3-line')).get();
    for (const r of T.roles) if (heft.filter((x) => x === r).length !== ownCount(T, r)) f.push(`${P}: the printed play has ${heft.filter((x) => x === r).length} lines of ${r}`);
    const e = item(/^props$/)[0]; const dir = directions(T);
    if (e) for (const x of optsOf($, e)) { const w = $(x).attr('data-d3-opt'); if (($(x).attr('data-d3-right') === '1') !== dir.includes(w)) f.push(`${P}: the thing «${w}» is keyed ${$(x).attr('data-d3-right')}`); }
    if ((lv === 3) !== /eigene Schlussszene/.test(built.extra.map((p) => p.title).join('|'))) f.push(`${P}: the own last scene ${lv === 3 ? 'missing' : 'on Stufe ' + lv}`);
  }
  if (mode === 'vorlesen') {
    const marks = $('[data-d3-pause]').length;
    if ((lv === 1) !== (marks > 0)) f.push(`${P}: ${marks} printed pauses on Stufe ${lv}`);
    const title = txt($, $('[data-d3-zone="text"] .l2-head').first()), V = B.VORLESEN.find((v) => v.title === title);
    if (!V) f.push(`${P}: the text «${title}» is unknown to the gate`);
    else {
      const read = txt($, $('[data-d3-readtext]')).replace(/ \|\|? /g, ' ');
      const voices = $('[data-d3-zone="voices"]');
      if ((lv === 3) !== !!voices.length) f.push(`${P}: the voices ${lv === 3 ? 'missing' : 'on Stufe ' + lv}`);
      if (voices.length && !txt($, voices.find('.l2-head').first()).startsWith(`So klingen ${V.figures.join(' und ')}`)) f.push(`${P}: the voices do not name ${V.figures.join(' und ')}`);
      // the teacher's examples are the text's own: every quotation stands in it; a question is a Ja-Nein question; the
      // word group the child must not split is one group of the text
      const teach = norm(X('[data-d3-teacherpage]').text()).split('Der Text mit Pausenzeichen')[0];
      for (const m of teach.matchAll(/„([^“]+)“/g)) { if (!read.includes(m[1])) f.push(`${P}: the teacher quotes «${m[1]}», which is not in the text`); else if (/\?$/.test(m[1]) && askOf(m[1]) !== 'jn') f.push(`${P}: the teacher's example «${m[1]}» is no Ja-Nein question`); }
      const g = /nicht zwischen „([^“]+)“ und „([^“]+)“/.exec(teach); if (lv > 1 && (!g || !read.includes(g[1] + ' ' + g[2]))) f.push(`${P}: the teacher's word group is not one word group of the text`);
    }
  }
  if (mode === 'standbild') {
    const n = $('[data-d3-scene]').length; if (n !== (lv === 1 ? 1 : 3)) f.push(`${P}: ${n} scenes`);
    if (lv === 1 && $('[data-d3-scene]').attr('data-d3-scene') !== '1') f.push(`${P}: Stufe 1 prints scene ${$('[data-d3-scene]').attr('data-d3-scene')}, not scene 1`);
    // «Wer spielt wen?» asks for exactly the figures of the scenes shown; the thought page for those of each scene
    const S = B.STANDBILD.find((x) => x.title === txt($, $('[data-d3-zone="title"]')));
    if (!S) f.push(`${P}: the story is unknown to the gate`);
    else {
      const shown = $('[data-d3-scene]').map((i, e) => txt($, e)).get().join(' '), roleLabels = $('[data-d3-zone="roles"] .d3-label').map((i, e) => txt($, e)).get();
      for (const r of S.roles) if (roleLabels.includes(r + ':') !== hasWord(shown, r)) f.push(`${P}: ${r} is ${roleLabels.includes(r + ':') ? 'asked for in «Wer spielt wen?» but not in the scene shown' : 'in the scene but not asked for'}`);
      X('[data-d3-thought]').each((i, e) => { const k = Number(X(e).attr('data-d3-thought')), tl = X(e).find('.d3-label').map((j, x) => norm(X(x).text())).get(); for (const r of S.roles) if (tl.includes(r + ' denkt:') !== hasWord(S.scenes[k - 1], r)) f.push(`${P}: the thought of ${r} in scene ${k} ${tl.includes(r + ' denkt:') ? 'is asked, but ' + r + ' is not in that scene' : 'is missing'}`); });
    }
    if ((lv === 3) !== /Was denken die Figuren/.test(built.extra.map((p) => p.title).join('|'))) f.push(`${P}: the thought sentences ${lv === 3 ? 'missing' : 'on Stufe ' + lv}`);
  }
  return f;
}
/** the places of one page: kind#index -> key, the place of the right option, the bits of multi items by position */
function places(id, lv, built) {
  const $ = cheerio.load(built.html, null, false);
  const out = { keysAt: {}, firstRight: [], kinds: {} };
  const mode = MODE[id];
  $('[data-d3-item]').each((i, e) => {
    const item = $(e).attr('data-d3-item'); const k = item.replace(/\d+$/, ''); const idx = (item.match(/\d+$/) || [''])[0];
    let v = $(e).attr('data-d3-key');
    if (mode === 'theater' && k === 'c') v = null; // the counts are the play (the role order is the play's order)
    if (mode === 'gedichte' && k === 'r') v = null; // the letters follow the form (the form's place is pooled as f)
    if ($(e).attr('data-d3-multi')) { const bits = optsOf($, e).map((x) => $(x).attr('data-d3-right')); bits.forEach((b, p) => { (out.keysAt[`${item}@${p}`] = out.keysAt[`${item}@${p}`] || []).push(b); (out.kinds[item + '@'] = out.kinds[item + '@'] || []).push(b); }); v = null; }
    if (v != null && idx !== '') { (out.keysAt[`${k}#${idx}`] = out.keysAt[`${k}#${idx}`] || []).push(String(v)); (out.kinds[k] = out.kinds[k] || []).push(String(v)); }
    else if (v != null) { (out.keysAt[`${k}#`] = out.keysAt[`${k}#`] || []).push(String(v)); }
    const o = optsOf($, e); if (o.length > 1 && !$(e).attr('data-d3-multi')) out.firstRight.push([o.findIndex((x) => $(x).attr('data-d3-right') === '1'), o.length, k]);
  });
  return out;
}
const share = (arr, v) => arr.filter((x) => x === v).length / Math.max(1, arr.length);
/** the tells of one type x level, from the pooled places */
function tellFaults(name, T) {
  const f = [];
  // a place never holds one answer much more often than the same kind of item holds it anywhere on the page
  for (const [at, ks] of Object.entries(T.keysAt)) {
    if (ks.length < 50) continue;
    const kind = at.includes('@') ? at.split('@')[0] + '@' : at.split('#')[0]; const pool = T.kinds[kind] || ks;
    for (const v of new Set(ks)) { const r = share(ks, v), base = share(pool, v), lim = Math.max(0.12, 3.5 * Math.sqrt(base * (1 - base) / ks.length)); if (r - base > lim) f.push(`${name}: place ${at} holds ${v} ${(r * 100).toFixed(0)} % of the time (the item kind: ${(base * 100).toFixed(0)} %)`); }
    // a single place (no index) never holds one answer always
    if (!at.includes('@') && at.endsWith('#')) for (const v of new Set(ks)) if (share(ks, v) > 0.75 && new Set(ks).size > 1) f.push(`${name}: the item ${at} is ${v} ${(share(ks, v) * 100).toFixed(0)} % of the time`);
  }
  // the right option: never mostly at one place
  const byN = {}; T.firstRight.forEach(([i, n, k]) => { (byN[k + n] = byN[k + n] || { n, a: [] }).a.push(i); });
  for (const [g, { n, a }] of Object.entries(byN)) { if (a.length < 50) continue; for (let p = 0; p < n; p++) { const r = share(a, p); if (r > 1 / n + 0.15) f.push(`${name}: in ${g} the right option stands at place ${p + 1} of ${n} ${(r * 100).toFixed(0)} % of the time`); } }
  return f;
}
/** the structure of a page (zones, the data-d3 attribute names it uses, the task heads it prints), to tell the levels apart */
function structure(built) {
  const $ = cheerio.load(built.html + built.extra.map((p) => p.bodyHtml).join(''), null, false);
  const z = $('[data-d3-zone]').map((i, e) => $(e).attr('data-d3-zone')).get().join(',');
  const n = {}; $('*').each((i, e) => { for (const k of Object.keys(e.attribs)) if (/^data-d3/.test(k) && !/level/.test(k)) n[k] = (n[k] || 0) + 1; });
  const heads = $('.l2-head, .l2-small').map((i, e) => norm($(e).text())).get().join('/');
  $('[class]').each((i, e) => { for (const c of e.attribs.class.split(/\s+/)) n['.' + c] = (n['.' + c] || 0) + 1; });
  return z + '|' + Object.keys(n).sort().map((k) => k + n[k]).join(',') + '|' + heads + '|' + built.extra.length;
}

(async () => {
  const t0 = Date.now();
  // 1. registry
  const SE = JSON.parse(fs.readFileSync(path.join(WG, 'i18n', 'strings.en.json'), 'utf8')), SD = JSON.parse(fs.readFileSync(path.join(WG, 'i18n', 'strings.de.json'), 'utf8'));
  const LI = JSON.parse(fs.readFileSync(path.join(WG, 'i18n', 'level-instructions.json'), 'utf8'));
  ok(IDS.length === 21 || ONLY.length, `${IDS.length} types, not 21`);
  for (const id of IDS) {
    let t; try { t = loadType(id); } catch (e) { ok(false, `${id}: does not load (${e.message})`); continue; }
    ok(t.d3Mode === MODE[id], `${id}: mode ${t.d3Mode}, the gate expects ${MODE[id]}`);
    ok(JSON.stringify(t.onlyLocales) === '["de"]', `${id}: onlyLocales is ${JSON.stringify(t.onlyLocales)}`);
    let refused = false; try { t.build({ theme: null, difficulty: 2, locale: 'en', unit: null }, { rng: makeRng('en-refusal'), variant: 1, seedVariant: 1 }); } catch (e) { refused = /German only/.test(e.message); }
    ok(refused, `${id}: an English page is built`);
    for (const [S, loc] of [[SE, 'en'], [SD, 'de']]) ok(S[id] && S[id].title && S[id].title.length <= 70 && S[id].instruction, `${id}: the ${loc} title is missing or over 70 characters, or no instruction`);
    ok(!/[«»]/.test(JSON.stringify([SD[id], (LI[id] || {})])), `${id}: French quotation marks in the German strings`);
    ok(!/[«»„“]/.test(JSON.stringify([SE[id], Object.values(LI[id] || {}).map((x) => x.en)])), `${id}: German or French quotation marks in the English strings`);
    ok(!/(colour|favourite|centre|practis|organis|behaviour)/i.test(JSON.stringify([SE[id], Object.values(LI[id] || {}).map((x) => x.en)])), `${id}: British spelling in the English strings`);
    for (const lv of ['1', '2', '3']) for (const loc of ['en', 'de']) ok(LI[id] && LI[id][lv] && LI[id][lv][loc], `${id}: no ${loc} instruction for level ${lv}`);
    ok(LI[id] && new Set(['1', '2', '3'].map((l) => LI[id][l] && LI[id][l].de)).size === 3, `${id}: two levels share an instruction`);
    for (const lv of ['1', '2', '3']) if (LI[id] && LI[id][lv]) { const w = wordingFaults(LI[id][lv].de, `${id} L${lv} instruction`, true).concat(seiteFaults(LI[id][lv].de, childPages(buildPage(t, Number(lv), 1)), `${id} L${lv} instruction`)); w.forEach((x) => ok(false, x)); if (!w.length) pass++; }
    { const w = wordingFaults((SD[id] && SD[id].title) || "", `${id} title`); w.forEach((x) => ok(false, x)); if (!w.length) pass++; }
    ok(typeof t.levelSetWords === 'function', `${id}: no levelSetWords`);
    for (const lv of [1, 2, 3]) {
      const ws = [1, 2, 3, 4, 5, 6].map((s) => t.levelSetWords(buildPage(t, lv, s).meta).join('|'));
      ok(ws.every(Boolean), `${id} L${lv}: levelSetWords names no task`);
      if (minDistinct(MODE[id], lv) > 1) ok(new Set(ws).size >= 2, `${id} L${lv}: six copies ask the same (levelSetWords)`);
    }
  }
  // 2. the bank
  const bf = bankFaults(B0); bf.forEach((x) => ok(false, 'bank: ' + x)); if (!bf.length) pass++;
  // 3 + 4. pages and tells
  let built = 0;
  const tells = {};
  for (const id of IDS) {
    const t = loadType(id);
    const lsig = {};
    for (const lv of [1, 2, 3]) {
      const seen = new Set();
      const T = { keysAt: {}, firstRight: [], kinds: {} };
      const metas = [];
      for (let s = 1; s <= SEEDS; s++) {
        let b; try { b = buildPage(t, lv, s); } catch (e) { ok(false, `${id} L${lv} seed ${s}: ${e.message}`); continue; }
        built++;
        const pf = pageFaults(id, lv, b); pf.slice(0, 3).forEach((x) => ok(false, `seed ${s}: ${x}`)); if (!pf.length) pass++;
        seen.add(crypto.createHash('sha1').update(b.html + JSON.stringify(b.extra.map((x) => x.bodyHtml))).digest('hex'));
        const pl = places(id, lv, b);
        for (const [k, v] of Object.entries(pl.keysAt)) (T.keysAt[k] = T.keysAt[k] || []).push(...v);
        for (const [k, v] of Object.entries(pl.kinds)) (T.kinds[k] = T.kinds[k] || []).push(...v);
        T.firstRight.push(...pl.firstRight);
        if (s === 1) lsig[lv] = structure(b);
        if (s <= 2) metas.push(b.meta);
      }
      ok(seen.size >= Math.min(minDistinct(MODE[id], lv), SEEDS), `${id} L${lv}: only ${seen.size} distinct pages (at least ${minDistinct(MODE[id], lv)})`);
      const ct = COPY_TEXT[MODE[id]]; if (ct && metas.length === 2) ok(JSON.stringify(metas[0][ct]) !== JSON.stringify(metas[1][ct]), `${id} L${lv}: copies 1 and 2 print the same ${ct} (${JSON.stringify(metas[0][ct])})`);
      tells[`${id} L${lv}`] = T;
    }
    ok(lsig[1] !== lsig[2] && lsig[2] !== lsig[3] && lsig[1] !== lsig[3], `${id}: two levels build the same kind of page`);
  }
  for (const [name, T] of Object.entries(tells)) { const tf = tellFaults(name, T); tf.forEach((x) => ok(false, x)); if (!tf.length) pass++; }
  console.log(`build: ${built} pages (${SEEDS} seeds a level), ${((Date.now() - t0) / 1000).toFixed(0)} s`);

  // 6. poisons (bank, page, tells), each against its clean control
  let killed = 0, poisons = 0;
  const clean = (name, faults) => { poisons++; if (!faults.length) killed++; ok(!faults.length, `CONTROL ${name} is not clean: ${faults.slice(0, 3).join(' | ')}`); };
  const judge = (name, faults, re) => { poisons++; const hit = faults.some((x) => re.test(x)); if (hit) killed++; ok(hit, `POISON ${name} survived (${faults.slice(0, 2).join(' | ') || 'no fault'})`); };
  if (!NO_POISON) {
    const fresh = () => { const b = JSON.parse(JSON.stringify(B0)); return b; };
    clean('P0 the bank', bankFaults(fresh()));
    const BP = (name, fn, re) => { const b = fresh(); fn(b); judge(name, bankFaults(b), re); };
    BP('P1 a bat sentence keyed true the text refutes', (b) => { b.FLEDER.claims[0][2] = true; }, /«Fledermäuse sind Vögel\.» is keyed stimmt/);
    BP('P2 a bat sentence the text does not settle', (b) => { b.FLEDER.parts[1][1] = b.FLEDER.parts[1][1].replace('Am Tag schlafen Fledermäuse', 'Tagsüber ruhen Fledermäuse'); }, /does not settle «Fledermäuse schlafen am Tag\.»/);
    BP('P3 a second paragraph answers the goal', (b) => { b.BIBER.parts[1].text += ' Im Wasser ist es nicht zu flach.'; }, /burg paragraph also answers the goal damm/);
    BP('P4 a chip not in its paragraph', (b) => { b.BIBER.parts[0].chips.not[0] = 'Afrika'; }, /chip «Afrika» is not in the aussehen paragraph/);
    BP('P5 a lure chip keyed right', (b) => { b.BIBER.parts[3].chips.key[0] = 'Sommer'; b.BIBER.parts[3].chips.not[1] = 'Pflanzenfresser'; }, /key chips of futter/);
    BP('P6 a lure heading the text speaks of', (b) => { b.HOERNCHEN.parts[2] += ' Der Marder ist sein größter Feind.'; }, /speaks of the lure «Die Feinde/);
    BP('P7 headings swapped', (b) => { [b.HOERNCHEN.parts[0], b.HOERNCHEN.parts[1]] = [b.HOERNCHEN.parts[1], b.HOERNCHEN.parts[0]]; }, /paragraph 1 reads as heading 2/);
    BP('P8 a rule text keyed as information', (b) => { b.TEXTSORTEN[6][1] = 'info'; }, /buecherei is keyed info, the gate reads regel/);
    BP('P9 an instruction without its numbers', (b) => { b.TEXTSORTEN[5][3] = b.TEXTSORTEN[5][3].map((l) => l.replace(/^\d+\. /, '')); }, /kresse is keyed anleit, the gate reads info/);
    BP('P10 a question keyed to a source that cannot answer it', (b) => { b.QUELLEN.questions[1][1] = ['lexikon']; }, /«Was ist heute in der Welt passiert\?» is keyed lexikon/);
    BP('P11 a fact card on the wrong branch', (b) => { b.FAKTEN.maulwurf.cards[2][1] = 'Lebensraum'; }, /«Er frisst am liebsten Regenwürmer\.» \(maulwurf\) is keyed Lebensraum/);
    BP('P12 a fact card that fits two branches', (b) => { b.FAKTEN.storch.cards[7][0] = 'Er kann Frösche fressen und frisst sie im Nest.'; }, /the gate reads \?/);
    BP('P13 two Sachbücher', (b) => { b.BUECHER[1].kind = 'sach'; }, /the Sachbuch is .*, the gate reads/);
    BP('P14 a feeling that does not fit keyed fitting', (b) => { b.FIGUR.fit[3] = 'gelangweilt'; }, /the fitting feelings are/);
    BP('P15 a Ja-Nein question keyed open', (b) => { b.INTERVIEW.open.push('Haben Sie Kinder?'); }, /«Haben Sie Kinder\?» is keyed offen, the gate reads jn/);
    BP('P16 a question not in the Sie-form', (b) => { b.INTERVIEW.yesno[0] = 'Arbeitest du gern an unserer Schule?'; }, /is not in the Sie-form/);
    BP('P17 a poem with speech marks', (b) => { b.DREI_TEXTE[0].poem[0][1] = '„den Käse hält er fest gefasst.“'; }, /has speech marks/);
    BP('P18 a stanza that does not rhyme', (b) => { b.DREI_TEXTE[0].poem[1][1] = 'ein König soll der Rabe werden.'; }, /no Paarreim/);
    BP('P19 a Kreuzreim line that does not rhyme', (b) => { b.GEDICHTE[0].kreuz.st[0][3] = 'und spricht ganz sanfte Sätze.'; }, /«Torte» does not rhyme on «Sätze»/);
    BP('P20 a word that rhymes on two', (b) => { b.GEDICHTE[0].paar.st[1][0] = 'Ich bau mir eine Höhle klein'; }, /rhymes on 3 words|also rhymes|rhymes on \d words/);
    BP('P21 a comparison in the Paarreim poem', (b) => { b.GEDICHTE[1].paar.st[0][0] = 'Ein Frosch so grün wie Gras am Stein,'; }, /has a «wie» too/);
    BP('P22 a wrong rhyme word for the own stanza', (b) => { b.KREUZ_START[0].words[0][1] = 'Haus'; }, /«Haus» is no rhyme for verse 3/);
    BP('P23 a prop the play does not name', (b) => { b.THEATER.props.push('Korb'); }, /the prop Korb is not in the stage directions/);
    BP('P24 a lure prop the play names', (b) => { b.THEATER.notProps.push('Nuss'); }, /the lure Nuss is named/);
    BP('P25 the small role speaks most', (b) => { b.THEATER.small = 'Löwe'; }, /the small role Löwe/);
    BP('P26 a picture not in the library', (b) => { b.FLEDER.claims[0][1] = 'spring/no_such_bird'; }, /not in the library/);
    BP('P27 a black-and-white picture', (b) => { b.BUECHER[0].pic = 'vehicles bw/sailboat'; }, /black-and-white|not in the library/);
    BP('P28 French quotation marks in a text', (b) => { b.GESPRAECH.text[0] += ' «Hallo»'; }, /French quotation marks/);
    BP('P29 a pause mark at a word', (b) => { b.VORLESEN[0].text = b.VORLESEN[0].text.replace('Es ist schon dunkel.', 'Es ist schon|dunkel.'); }, /pause mark not between two words/);
    BP('P30 a role missing from its story', (b) => { b.STANDBILD[0].roles[2] = 'Paula'; }, /Paula is not in schaukel/);
    BP('P31 a key word not in its paragraph', (b) => { b.HOERNCHEN.parts[0] = b.HOERNCHEN.parts[0].replace('Pinsel', 'Haarbüschel'); }, /the keyword «Pinsel» is not in paragraph 1/);
    BP('P32 a play line not in the story', (b) => { b.DREI_TEXTE_REWRITE[1] = '„Sing doch für mich!“, sagte er.'; }, /the play line «„Sing doch für mich!“, sagte er\.» is not in the story/);
    BP('P33 a play line without spoken words', (b) => { b.DREI_TEXTE_REWRITE[1] = 'Der Rabe war stolz und öffnete den Schnabel, um zu singen.'; }, /has no spoken words/);
    BP('P34 the teacher\'s question not in the text', (b) => { b.VORLESEN[0].yesNo = '„Hörst du das auch?“'; }, /the Ja-Nein question „Hörst du das auch\?“ is not in the text gewitter/);
    BP('P35 a W-question as the Ja-Nein example', (b) => { b.VORLESEN[0].text = b.VORLESEN[0].text.replace('Hast du das gehört?', 'Was war das?'); b.VORLESEN[0].yesNo = '„Was war das?“'; }, /„Was war das\?“ is no Ja-Nein question/);
    BP('P36 a word group that is not one in the text', (b) => { b.VORLESEN[1].group = ['Die arme Minka', 'bestimmt']; }, /is not one word group in the text katze/);
    BP('P37 a comma before «und» at a verse end', (b) => { b.GEDICHTE[0].paar.st[1][2] += ','; }, /a comma before «und» at a verse end/);
    BP('P38 a hard word not explained', (b) => { delete b.GEDICHTE[1].explain; }, /the word «Reigen» \(wind\) is not explained/);
    BP('P39 the repetition keyed to a lure', (b) => { b.WIRKUNG = [b.WIRKUNG[1], b.WIRKUNG[0], b.WIRKUNG[2]]; }, /what the repetition does is keyed «Das Gedicht wird kürzer\.»/);
    BP('P40 a blurb that names the Sachbuch', (b) => { const k = b.BUECHER.find((x) => x.kind === 'sach'); k.blurb = k.blurb.replace('Dieses Buch', 'Dieses Sachbuch'); }, /names «Sachbuch»/);
    BP('P41 an article that does not fit its noun', (b) => { b.THEATER.sub = 'Ein Theaterstück nach ein Geschichte'; }, /the article does not fit its noun \(«ein Geschichte»\)/);
    BP('P42 a capital after «zum Beispiel»', (b) => { b.GESPRAECH.text[0] += ' Sie spielen gern, zum Beispiel Mit dem Ball.'; }, /a capital after «zum Beispiel» mid-sentence/);
    // the wording rules in both directions: each fires on its fault and stays quiet on the correct German
    judge('PW1 du and ihr mixed in a task', wordingFaults('Lies die Szene. Schreibt auf, wer wen spielt.', 'x', true), /du and ihr mixed/);
    judge('PW2 «ein Geschichte»', wordingFaults('Text A ist ein Geschichte.', 'x'), /article does not fit/);
    judge('PW3 «eine Gedicht»', wordingFaults('Das ist eine Gedicht.', 'x'), /article does not fit/);
    judge('PW4 «zum Beispiel Für»', wordingFaults('Schreibe eine Regel, zum Beispiel Für die Leseecke.', 'x'), /capital after «zum Beispiel»/);
    judge('PW5 a page that does not exist', seiteFaults('Schreibe auf Seite 3 weiter.', 2, 'x'), /names Seite 3, the page has 2/);
    clean('PW0 correct German passes the wording rules', wordingFaults('Lest die Szene. Plant euer Standbild. Text A ist: eine Geschichte, ein Gedicht oder eine Theaterszene. Ein Gedicht hat Strophen, zum Beispiel für die Leseecke, zum Beispiel Maus. Eine Frage, ein Fragezeichen, keine Geschichte.', 'x', true).concat(seiteFaults('Schreibe auf Seite 2 weiter.', 2, 'x')));
    // page poisons: a page built clean, then spoiled
    const page = (id, lv, s) => buildPage(loadType(id), lv, s);
    const spoil = (b, from, to) => ({ html: b.html.split(from).join(to), meta: b.meta, extra: b.extra });
    const PP = (name, id, lv, fn, re) => { const b = page(id, lv, 3); clean(`PC ${name}`, pageFaults(id, lv, b)); judge(name, pageFaults(id, lv, fn(b)), re); };
    PP('PP1 a bat sentence keyed wrong', 'G3-670', 1, (b) => { const m = /data-d3-key="(stimmt|stimmt nicht)"/.exec(b.html); return spoil(b, m[0], `data-d3-key="${m[1] === 'stimmt' ? 'stimmt nicht' : 'stimmt'}"`); }, /is keyed stimmt|not one right option/);
    PP('PP2 a chip of the other paragraph keyed right', 'G3-671', 1, (b) => ({ ...b, html: b.html.replace(/data-d3-right="0">([^<]*)<\/span>/, 'data-d3-right="1">$1</span>') }), /is keyed 1|marks/);
    PP('PP3 the answer paragraph keyed wrong', 'G3-671', 2, (b) => ({ ...b, html: b.html.replace(/data-d3-item="where" data-d3-key="(\d)"/, (m, d) => `data-d3-item="where" data-d3-key="${(Number(d) % 4) + 1}"`) }), /the answer paragraph is keyed/);
    PP('PP4 a heading letter keyed wrong', 'G3-672', 1, (b) => ({ ...b, html: b.html.replace(/data-d3-item="h0" data-d3-key="([A-D])"/, (m, l) => `data-d3-item="h0" data-d3-key="${l === 'A' ? 'B' : 'A'}"`) }), /is keyed [A-D] .*the gate reads/);
    PP('PP5 a text kind keyed wrong', 'G3-673', 2, (b) => ({ ...b, html: b.html.replace(/data-d3-item="t0" data-d3-key="(\w+)"/, (m, k) => `data-d3-item="t0" data-d3-key="${k === 'info' ? 'regel' : 'info'}"`) }), /is keyed (info|regel), the gate reads/);
    PP('PP6 a source key wrong', 'G3-674', 1, (b) => ({ ...b, html: b.html.replace(/data-d3-item="q0" data-d3-key="(\w+)"/, 'data-d3-item="q0" data-d3-key="F"') }), /is keyed F, the gate reads/);
    PP('PP7 a fact card keyed to another branch', 'G3-675', 1, (b) => ({ ...b, html: b.html.replace(/data-d3-item="f0" data-d3-key="(\w+)"/, (m, k) => `data-d3-item="f0" data-d3-key="${k === 'Nahrung' ? 'Aussehen' : 'Nahrung'}"`) }), /is keyed (Nahrung|Aussehen), the gate reads/);
    PP('PP8 the Sachbuch keyed wrong', 'G3-676', 1, (b) => ({ ...b, html: b.html.replace(/data-d3-item="sach" data-d3-key="(\d)"/, (m, d) => `data-d3-item="sach" data-d3-key="${(Number(d) % 4) + 1}"`) }), /the Sachbuch is keyed/);
    PP('PP9 a feeling keyed wrong', 'G3-679', 1, (b) => ({ ...b, html: b.html.replace(/data-d3-opt="(gelangweilt|wütend|müde)" data-d3-right="0"/, 'data-d3-opt="$1" data-d3-right="1"') }), /is keyed 1|marks/);
    PP('PP10 a question sorted wrong', 'G3-683', 2, (b) => ({ ...b, html: b.html.replace(/data-d3-item="s0" data-d3-key="(\w+)"/, (m, k) => `data-d3-item="s0" data-d3-key="${k === 'offen' ? 'jn' : 'offen'}"`) }), /is keyed (offen|jn), the gate reads/);
    PP('PP11 a feature row keyed wrong', 'G3-684', 1, (b) => ({ ...b, html: b.html.replace(/data-d3-item="mverse" data-d3-multi="1" data-d3-key="(\d+)"/, 'data-d3-item="mverse" data-d3-multi="1" data-d3-key="111"') }), /the row verse is keyed 111|multi item mverse/);
    PP('PP12 a rhyme letter keyed wrong', 'G3-685', 2, (b) => ({ ...b, html: b.html.replace(/data-d3-item="r000" data-d3-key="a"/, 'data-d3-item="r000" data-d3-key="b"') }), /the rhyme letters of poem 1 are keyed/);
    PP('PP13 a rhyme word keyed wrong', 'G3-685', 1, (b) => ({ ...b, html: b.html.replace(/data-d3-item="q0" data-d3-key="[^"]+"/, 'data-d3-item="q0" data-d3-key="Baum"') }), /is keyed Baum, the gate reads/);
    PP('PP14 a role count wrong', 'G3-689', 2, (b) => ({ ...b, html: b.html.replace(/data-d3-item="c0" data-d3-key="(\d)"/, (m, d) => `data-d3-item="c0" data-d3-key="${Number(d) + 1}"`) }), /is keyed \d, the gate counts/);
    PP('PP15 a lure prop keyed right', 'G3-689', 1, (b) => ({ ...b, html: b.html.replace(/data-d3-opt="(Käse|Regenschirm|Ball|Eimer)" data-d3-right="0"/, 'data-d3-opt="$1" data-d3-right="1"') }), /the thing «.*» is keyed 1|marks/);
    PP('PP16 a picture twice', 'G3-670', 1, (b) => { const p = /data-d3-pic="([^"]+)"/g; const all = [...b.html.matchAll(p)].map((m) => m[1]); return spoil(b, `data-d3-pic="${all[3]}"`, `data-d3-pic="${all[2]}"`); }, /a picture twice/);
    PP('PP17 a space before a full stop', 'G3-682', 2, (b) => ({ ...b, html: b.html.replace('Du hast laut gesprochen.', 'Du hast laut gesprochen <b>.</b>') }), /a space before a punctuation mark/);
    PP('PP18 French quotation marks', 'G3-678', 1, (b) => ({ ...b, html: b.html.replace('Was hat dich überrascht?', '«Was hat dich überrascht?»') }), /French quotation marks/);
    PP('PP19 a sign in no page font', 'G3-690', 1, (b) => ({ ...b, html: b.html.replace('Gespräche', 'Gespräche ✓') }), /in no page font/);
    const PPs = (name, id, lv, s, fn, re) => { const b = page(id, lv, s); clean(`PC ${name}`, pageFaults(id, lv, b)); judge(name, pageFaults(id, lv, fn(b)), re); };
    const spoilX = (b, from, to) => ({ ...b, extra: b.extra.map((p) => ({ ...p, bodyHtml: p.bodyHtml.split(from).join(to) })) });
    PP('PP21 «ein Geschichte» on the page', 'G3-684', 1, (b) => spoil(b, '>eine Geschichte<', '>ein Geschichte<'), /the article does not fit its noun \(«ein Geschichte»\)/);
    PP('PP22 a capital after «zum Beispiel»', 'G3-683', 1, (b) => spoil(b, 'zum Beispiel: Hausmeister', 'zum Beispiel Für den Hausmeister'), /capital after «zum Beispiel»/);
    PPs('PP23 a role asked for that is not in the scene', 'G3-688', 1, 2, (b) => spoil(b, 'Wer spielt wen?', 'Wer spielt wen?<span class="d3-label">Frau Berg:</span>'), /Frau Berg is asked for in «Wer spielt wen\?» but not in the scene shown/);
    PP('PP24 Stufe 1 prints scene 2', 'G3-688', 1, (b) => spoil(b, 'data-d3-scene="1"', 'data-d3-scene="2"'), /prints scene 2, not scene 1/);
    PPs('PP25 a thought asked of a figure not in the scene', 'G3-688', 3, 2, (b) => spoilX(b, '>Nora denkt:<', '>Frau Berg denkt:</span><span class="d3-label">Nora denkt:<'), /the thought of Frau Berg in scene 1 is asked/);
    PP('PP26 the repetition keyed to a lure', 'G3-685', 2, (b) => spoil(b, 'data-d3-key="Man merkt sich das Gedicht leichter."', 'data-d3-key="Das Gedicht wird kürzer."'), /the repetition is keyed «Das Gedicht wird kürzer\.»/);
    PP('PP27 the «wie» task keyed to a phrase not in the poem', 'G3-685', 1, (b) => ({ ...b, html: b.html.replace(/data-d3-item="wie" data-d3-key="[^"]+"/, 'data-d3-item="wie" data-d3-key="so groß wie ein Haus"') }), /the «wie» task is keyed «so groß wie ein Haus»/);
    PP('PP28 the teacher quotes a question not in the text', 'G3-686', 1, (b) => spoilX(b, 'Hast du das gehört?', 'Hörst du das Gewitter?'), /the teacher quotes «Hörst du das Gewitter\?», which is not in the text/);
    PP('PP29 the teacher splits no real word group', 'G3-686', 2, (b) => spoilX(b, '„trommeln“', '„auf das Zelt“'), /the teacher's word group is not one word group/);
    PP('PP30 a page named that does not exist', 'G3-673', 1, (b) => spoil(b, 'Unterstreiche in den Regeln', 'Auf Seite 5: Unterstreiche in den Regeln'), /the text names Seite 5, the page has/);
    PP('PP31 the Spickzettel back', 'G3-672', 1, (b) => spoilX(b, 'Stichwortzettel', 'Spickzettel'), /no Stichwortzettel \(or a Spickzettel\)/);
    PP('PP32 the teacher\'s key words not the text\'s', 'G3-672', 2, (b) => spoilX(b, 'Nüsse, Bucheckern', 'Nüsse, Eicheln'), /the teacher's key words of paragraph 2/);
    PP('PP33 a play sentence not in the story', 'G3-684', 3, (b) => spoil(b, 'schmeichelte er.', 'sagte er leise.'), /is not in the story/);
    PP('PP34 the voices name other figures', 'G3-686', 3, (b) => spoil(b, 'So klingen Mia und Paul', 'So klingen die Figuren'), /the voices do not name Mia und Paul/);
    PP('PP20 an item without its key', 'G3-673', 1, (b) => ({ ...b, html: b.html.replace(/data-d3-item="t1" data-d3-key="\w+"/, 'data-d3-item="t1" data-d3-key=""') }), /has no key/);
    // tell poisons: a pooled level made to tell, each against its clean control
    const pick = (re) => Object.keys(tells).find((n) => re.test(n));
    const tA = pick(/G3-670 L1/), tB = pick(/G3-673 L2/), tC = pick(/G3-679 L1/);
    if (tA) { clean(`PT0 the tells of ${tA}`, tellFaults(tA, tells[tA])); const ks = JSON.parse(JSON.stringify(tells[tA].keysAt)); ks['c#0'] = ks['c#0'].map(() => 'stimmt'); judge('PT1 the first bat sentence always true', tellFaults(tA, Object.assign({}, tells[tA], { keysAt: ks })), /place c#0 holds stimmt/); }
    if (tB) { clean(`PT2 the tells of ${tB}`, tellFaults(tB, tells[tB])); judge('PT3 the right sign always first', tellFaults(tB, Object.assign({}, tells[tB], { firstRight: tells[tB].firstRight.map(([i, n, k]) => [0, n, k]) })), /right option stands at place 1/); }
    if (tC) { clean(`PT4 the tells of ${tC}`, tellFaults(tC, tells[tC])); const ks = JSON.parse(JSON.stringify(tells[tC].keysAt)); ks['feel@0'] = ks['feel@0'].map(() => '1'); judge('PT5 the first feeling word always fits', tellFaults(tC, Object.assign({}, tells[tC], { keysAt: ks })), /place feel@0 holds 1/); }
    console.log(`poisons: ${killed}/${poisons} killed`);
  }

  // 5. render
  let swept = 0;
  if (!NO_RENDER) {
    const puppeteer = require(require.resolve('puppeteer', { paths: [WG] }));
    const { renderInstance } = require(path.join(WG, 'render', 'render-instance.js'));
    const OUTD = path.join(require('os').tmpdir(), 'verify-f-de-3b');
    fs.mkdirSync(OUTD, { recursive: true });
    const browser = await puppeteer.launch({ headless: 'new' });
    const page = await browser.newPage();
    const swap = async (html, extra) => {
      await page.evaluate((h, xs) => { document.querySelector('main.ws-body').innerHTML = h; const ex = [...document.querySelectorAll('[data-lcs-extra-page]')]; ex.forEach((e, i) => { const body = e.querySelector('main') || e; if (xs[i] != null && body) body.innerHTML = xs[i]; }); }, html, extra || []);
      await page.evaluate(() => Promise.all([...document.images].map((im) => (im.complete ? 1 : new Promise((r) => { im.onload = im.onerror = r; })))));
      await page.evaluate(() => document.fonts.ready.then(() => 1));
    };
    try {
      for (const id of IDS) {
        const t = loadType(id);
        for (const lv of [1, 2, 3]) {
          for (let v = 1; v <= (QUICK ? 1 : 2); v++) {
            const strings = withLevelInstruction(resolveStrings(id, 'de', t), id, lv, 'de');
            const base = `${id}-L${lv}-v${v}`;
            let r; try { r = await renderInstance({ type: t, theme: null, difficulty: lv, locale: 'de', strings, variant: v, page, outDir: OUTD, baseName: base }); } catch (e) { ok(false, `${base}: ${e.message}`); continue; }
            const bad = [].concat(r.qa.lints || [], r.qa.verify || []);
            ok(!bad.length, `${base}: ${bad.slice(0, 3).join(' | ')}`);
            for (const x of fs.readdirSync(OUTD).filter((n) => n.startsWith(base))) try { fs.unlinkSync(path.join(OUTD, x)); } catch (e) {}
          }
          // the layout sweep: every distinct child page of seeds 1..SWEEP in the rendered page, judged by the type's verify
          const seenS = new Set(); const faults = [];
          for (let s = 1; s <= SWEEP; s++) {
            const b = buildPage(t, lv, s); const h = crypto.createHash('sha1').update(b.html).digest('hex'); if (seenS.has(h)) continue; seenS.add(h);
            await swap(b.html);
            for (const x of await t.verify(page)) faults.push(`seed ${s}: ${x}`);
          }
          swept += seenS.size;
          ok(!faults.length, `${id} L${lv} layout sweep (${seenS.size} distinct): ${faults.slice(0, 4).join(' | ')}`);
        }
        process.stdout.write(id + ' ');
      }
      // render poisons: a page spoiled in the browser must fail its verify
      if (!NO_POISON) {
        let t, base;
        const set = async (id, lv, v) => { t = loadType(id); const strings = withLevelInstruction(resolveStrings(id, 'de', t), id, lv, 'de'); await renderInstance({ type: t, theme: null, difficulty: lv, locale: 'de', strings, variant: v, page, outDir: OUTD, baseName: 'poison-' + id }); base = await page.evaluate(() => document.querySelector('main.ws-body').innerHTML); clean(`PR0 the clean ${id} L${lv} page`, await t.verify(page)); };
        const RP = async (name, fn, re) => { await swap(base); await page.evaluate(fn); judge(name, await t.verify(page), re); };
        await set('G3-670', 1, 1);
        await RP('PR1 a picture shrunk to 20 px', () => { const im = document.querySelector('[data-d3-pic]'); im.style.width = '20px'; im.style.height = '20px'; }, /picture .*20|below 30/);
        await RP('PR2 an empty band', () => { const z = document.querySelectorAll('[data-d3-zone]'); z[z.length - 1].style.marginTop = '260px'; }, /empty band|stack|below the body|under the footer/);
        await RP('PR3 two right options in one item', () => { document.querySelector('[data-d3-item] [data-d3-opt]').dataset.d3Right = '1'; document.querySelectorAll('[data-d3-item]')[0].querySelectorAll('[data-d3-opt]').forEach((o) => { o.dataset.d3Right = '1'; }); }, /one right option/);
        await RP('PR4 an item without its key', () => { document.querySelector('[data-d3-item]').dataset.d3Key = ''; }, /no key|without a key/);
        await set('G3-673', 2, 1);
        await RP('PR5 a heading out of its card', () => { const s = document.querySelector('.l2-head'); s.style.whiteSpace = 'nowrap'; s.textContent += ' und noch viel mehr Worte, die nicht mehr in die Zeile passen und immer weiter und weiter gehen'; }, /runs out of its box/);
        await RP('PR6 two cards collide', () => { const c = document.querySelectorAll('[data-d3-tcard]'); c[1].style.marginLeft = '-200px'; }, /collide|out of its card|overflow/);
        await set('G3-688', 2, 1);
        await RP('PR7 a word tile cut off', () => { const s = document.querySelector('.d3-tile'); s.style.width = '20px'; s.style.overflow = 'hidden'; }, /runs out of its box/);
        await set('G3-689', 1, 1);
        await RP('PR8 the teacher text below 15 px', () => { document.querySelector('[data-lcs-extra-page] [data-d3-teacher]').style.fontSize = '12px'; }, /below 15 px/);
        await RP('PR9 a child page into its footer', () => { document.querySelector('[data-lcs-extra-page] [data-d3-childpage]').style.paddingTop = '900px'; }, /into its footer|footer/);
        await set('G3-679', 1, 1);
        await RP('PR10 a chip below 30 px', () => { document.querySelector('.d3-chip').style.height = '20px'; }, /chip below 30/);
        await RP('PR11 a space before a punctuation mark after a highlight', () => { const c = document.querySelector('.d3-wrap'); c.innerHTML = '<b>Lotta</b> . Sie sitzt da.'; }, /space before/);
        await set('G3-685', 2, 1);
        await RP('PR12 a verse of a poem wraps onto two lines', () => { const v = document.querySelector('[data-d3-verse]'); v.textContent += ' und läuft noch weiter über den Rand'; v.style.height = 'auto'; }, /verse wraps/);
      }
    } finally { await browser.close(); try { fs.rmSync(OUTD, { recursive: true, force: true }); } catch (e) {} }
    console.log(`\nrender + layout sweep: ${swept} distinct pages (seeds 1..${SWEEP})`);
  }
  console.log(`\n${fails.length ? 'FAIL' : 'PASS'} — ${pass} assertions passed, ${fails.length} failed (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  for (const x of fails.slice(0, Number(process.env.GATE_SHOW || 60))) console.log('  ✗ ' + x);
  process.exit(fails.length ? 1 : 0);
})();
