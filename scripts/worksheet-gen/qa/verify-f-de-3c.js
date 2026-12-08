#!/usr/bin/env node
/**
 * verify-f-de-3c.js — the gate of Batch DE-3c (Daily Teaching System Stage F-3, 2026-12-07): the seventeen German
 * Klasse-3 Deutsch pages G3-691 … G3-707 (the Klassenrat, I-messages, discussing, giving reasons, asking back, du or
 * Sie; the structure of a story, planning together, suspense, the checklist, the writing conference, the fair copy;
 * the report, the reader, the lost object, the procedure, spoken and written language).
 *
 *   node qa/verify-f-de-3c.js [--seeds=400] [--quick] [--no-render] [--sweep=N] [--only=G3-691,...] [--no-poison]
 *
 * It never trusts the factory or the bank: it holds its OWN reading of every fact a closed item rests on (the kind of
 * each concern, which brick names which scene's thing, on or off the topic of a discussion and who a contribution
 * answers, the side of each reason, the one summary that says only what the child said, du or Sie by the person, the
 * pairs dich/Sie, dir/Ihnen …, the order of every story and its turning point, the verb a sentence's cue asks for, what
 * the checklist finds in each draft, a helpful feedback, where a paragraph begins, the W-answers read off the teacher's
 * note, the words that do not belong in a report, the drawn features of every lost thing, the order of sowing cress,
 * the words only spoken language uses) and judges the bank and every built page by it.
 *   1  registry  17 types; c3Mode; onlyLocales ['de'], another locale refuses; German and English title (at most 70
 *                characters) and an instruction per level in both; levelSetWords names the tasks
 *   2  bank      the gate's own facts; every picture a colour library picture; the wording rules
 *   3  pages     SEEDS seeds a level of every type: every key is the gate's own answer; one right option an item; no
 *                picture twice; every sign in the page fonts; no «»; no space before a punctuation mark; the levels
 *                build different pages; enough distinct pages; copies 1 and 2 print different texts
 *   4  tells     pooled over the seeds: what each place holds, where the right option stands
 *   5  render    every type x level x 2 copies through the print pipeline (lints + the type's verify), then the layout
 *                sweep: every DISTINCT page of seeds 1..SWEEP swapped into the page and judged
 *   6  poisons   every check spoiled once, each must fail with its own message; each against a clean control
 *
 * By design (not tells; recorded here so nobody mistakes them):
 *   - G3-698 Schreibplan and G3-704 Leser hold no closed item: the page is the same on every copy except for the
 *     Reizwort or the class trip, which follow the copy number;
 *   - G3-691 Stufe 3 and G3-701 Stufe 3 hold no exercise: the child prepares its own concern / the conference fields,
 *     so every copy of the level is the same page;
 *   - G3-693, G3-694, G3-696, G3-697, G3-699, G3-702, G3-703, G3-704, G3-707 take their discussion / question /
 *     request / story / text / report / trip / child from the copy number, so copies 1 and 2 always differ;
 *   - G3-700 takes one of the four drafts per copy (the checklist keys are the draft's);
 *   - G3-697 Stufe 1: three slots and three cards, so the letters A, B, C can only be scrambled five ways.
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
const B0 = require(path.join(WG, 'data', 'literacy', 'lit-de-3c.js'));

const args = process.argv.slice(2);
const opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const QUICK = args.includes('--quick');
const SEEDS = Number(opt('seeds', QUICK ? 60 : 400));
const SWEEP = Number(opt('sweep', QUICK ? 12 : SEEDS));
const NO_RENDER = args.includes('--no-render');
const NO_POISON = args.includes('--no-poison');
const ONLY = (opt('only', '') || '').split(',').filter(Boolean);
const MODE = { 'G3-691': 'klassenrat', 'G3-692': 'ichbotschaft', 'G3-693': 'diskussion', 'G3-694': 'argument', 'G3-695': 'nachfragen',
  'G3-696': 'dusie', 'G3-697': 'aufbau', 'G3-698': 'schreibplan', 'G3-699': 'spannend', 'G3-700': 'checkliste', 'G3-701': 'schreibkonferenz',
  'G3-702': 'reinschrift', 'G3-703': 'bericht', 'G3-704': 'leser', 'G3-705': 'fundsache', 'G3-706': 'vorgang', 'G3-707': 'gesprochen' };
const IDS = Object.keys(MODE).filter((id) => !ONLY.length || ONLY.includes(id));
/** the fewest distinct pages a level must build (by design: see the header) */
function minDistinct(mode, lv) {
  if (mode === 'schreibplan') return 3;
  if (mode === 'leser') return 2;
  if (mode === 'checkliste') return 4;
  if ((mode === 'klassenrat' || mode === 'schreibkonferenz') && lv === 3) return 1;
  if (mode === 'diskussion' && lv === 3) return 3;
  if ((mode === 'argument' || mode === 'gesprochen' || mode === 'reinschrift') && lv > 1) return 3;
  if (mode === 'spannend' && lv === 1) return 3;
  if (mode === 'bericht' && lv === 3) return 4;
  if ((mode === 'aufbau' || mode === 'reinschrift') && lv === 1) return 12;
  return 20;
}
/** the modes whose copies 1 and 2 must print different texts, and the meta field that names the text */
const COPY_TEXT = { diskussion: 'frage', argument: 'frage', dusie: 'request', aufbau: 'story', schreibplan: 'reizwort', spannend: 'text',
  reinschrift: 'story', bericht: 'kind', leser: 'ausflug', gesprochen: 'kind' };

let pass = 0; const fails = [];
const ok = (c, msg) => { if (c) pass++; else fails.push(msg); };
const norm = (s) => String(s).replace(/[\s⁠]+/g, ' ').trim();
const esc = (w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
/** a whole word (or phrase) of s, Unicode-aware (\b is ASCII-only) */
const hasWord = (s, w) => new RegExp(`(?<!\\p{L})${esc(w)}(?!\\p{L})`, 'u').test(s);
const W_ = (alts) => new RegExp(`(?<!\\p{L})(${alts})(?!\\p{L})`, 'u');
/** every character a page prints is in the page fonts (Baloo 2 / Nunito: Latin, Latin Extended, general punctuation) */
const inFonts = (ch) => { const c = ch.codePointAt(0); return c <= 0x24f || (c >= 0x2000 && c <= 0x206f) || [0x2192, 0x20ac].includes(c); };
const wordCount = (s) => s.split(/\s+/).filter((w) => /\p{L}/u.test(w)).length;
const sentencesOf = (x) => x.split(/(?<=[.!?“])\s+/).map((y) => y.trim()).filter(Boolean);

/* ================================================================ the gate's own reading */
/** G3-691: the kind of each concern (by its first three words); a suggestion is also told by its form */
const OWN_ANLIEGEN = {
  'Elif hat mir': 'lob', 'Jonas hat mir': 'lob', 'Die Tischgruppe am': 'lob', 'Mats hat den': 'lob', 'Lea hat mir': 'lob', 'Unser Ordnungsdienst hat': 'lob',
  'In der Garderobe': 'problem', 'Beim Fußballspielen in': 'problem', 'In der Leseecke': 'problem', 'Mein Radiergummi ist': 'problem',
  'Beim Anstellen vor': 'problem', 'Die Stifte in': 'problem',
};
const ownAnliegen = (s) => { const k = OWN_ANLIEGEN[s.split(' ').slice(0, 3).join(' ')]; const v = /^(Wir könnten|Wie wäre es)(?!\p{L})/u.test(s); return v ? (k ? '?' : 'vorschlag') : (k || '?'); };
const OWN_KIND_NAME = { lob: 'Lob', problem: 'Problem', vorschlag: 'Vorschlag' };
/** G3-692: the thing of each quarrel scene; a brick fits the scene whose thing it names */
const OWN_BRICK = { 'Du nimmst immer meinen Stift!': /Stift/, 'Du lässt mich nie mitspielen!': /Ball/, 'Du lachst immer über meine Bilder!': /Bild/,
  'Du machst immer meinen Turm kaputt!': /Turm/, 'Du störst mich immer beim Lesen!': /Lese|lesen/, 'Du nimmst mir immer meinen Platz weg!': /Platz/,
  'Du versteckst immer meine Mütze!': /Mütze/ };
/** G3-693: the topic words of each question; a contribution is on the topic when it starts as a contribution does
 * (a starter of the ladder or a stated opinion) AND speaks of the topic; off the topic when it does neither */
const OWN_TOPIC = { 'Soll unsere Klasse eine Pausenspielkiste anschaffen?': /Spiel|Kiste|Pause/, 'Soll jede Klasse ein Beet im Schulgarten bekommen?': /Beet|Pflanze|gieß|Bohnen|Kresse|Garten/,
  'Soll es in unserer Klasse jeden Freitag eine Vorlesestunde geben?': /lesen|Lese|Bücher|Buch/ };
const OWN_STARTER = /^(Ich finde|Ich bin dafür|Ich bin dagegen|Ich stimme \p{Lu}\p{Ll}+ zu|Ich sehe das anders|Dazu möchte ich ergänzen|Ich habe eine Frage)(?!\p{L})/u;
const ownTopic = (frage, t) => { const re = OWN_TOPIC[frage]; if (!re) return '?'; const a = OWN_STARTER.test(t), b = re.test(t); return a && b ? 'thema' : !a && !b ? 'ab' : '?'; };
const refName = (t) => (/^Ich stimme (\p{Lu}\p{Ll}+) zu/u.exec(t) || [])[1];
/** G3-694: the side of every statement, per question */
const OWN_SIDE = {
  'Sollen am Freitag die Hausaufgaben ausfallen?': {
    'Am Wochenende haben wir dann mehr Zeit für unsere Familie.': 'dafuer', 'Nach einer langen Schulwoche sind viele Kinder müde.': 'dafuer',
    'Viele Kinder haben am Freitagnachmittag Sport oder Musik.': 'dafuer', 'Ohne Hausaufgaben vergessen wir über das Wochenende, was wir geübt haben.': 'dagegen',
    'Mit den Hausaufgaben üben wir noch einmal, was wir in der Woche gelernt haben.': 'dagegen', 'Am Montag müssen wir dann umso mehr üben.': 'dagegen',
    'In der Mensa gibt es am Freitag oft Nudeln.': 'kein', 'Mein Lieblingsfach ist Sport.': 'kein' },
  'Sollen wir in der Pause im Klassenzimmer bleiben dürfen, wenn es regnet?': {
    'Im Klassenzimmer werden unsere Sachen nicht nass.': 'dafuer', 'Bei Regen ist der Schulhof rutschig.': 'dafuer', 'Drinnen können wir in Ruhe Brettspiele spielen.': 'dafuer',
    'Nach dem Sitzen im Unterricht brauchen wir frische Luft und Bewegung.': 'dagegen', 'Mit Regenjacke und Gummistiefeln kann man auch draußen spielen.': 'dagegen',
    'Im Klassenzimmer wird es in der Pause schnell laut.': 'dagegen', 'Regenwürmer kommen bei Regen aus der Erde.': 'kein', 'Meine Gummistiefel sind gelb.': 'kein' },
  'Soll unsere Klasse ein Klassentier bekommen?': {
    'Wir lernen, für ein Tier zu sorgen.': 'dafuer', 'Ein Tier in der Klasse macht viele Kinder froh.': 'dafuer', 'Wir können jeden Tag beobachten, wie ein Tier lebt.': 'dafuer',
    'Manche Kinder sind gegen Tierhaare allergisch.': 'dagegen', 'In den Ferien ist niemand in der Schule, der das Tier füttert.': 'dagegen',
    'In einem Klassenzimmer ist es für ein Tier oft zu laut.': 'dagegen', 'Mein Onkel hat einen großen Garten.': 'kein', 'Elefanten sind die größten Landtiere.': 'kein' },
};
const OWN_SIDE_NAME = { dafuer: 'dafür', dagegen: 'dagegen', kein: 'kein Grund' };
/** G3-695: the words of the one summary that says what the child said (no other option may carry them), and the kind
 * of a contribution by how it starts */
const OWN_SUM = { Ole: 'Muscheln gesammelt', Hanna: 'Kälbchen gefüttert', Can: 'ein Vogelhaus gebaut', Lina: 'in den Kletterwald fahren',
  Theo: 'weil es zum Thema passt', Emma: 'beim Melken zuschauen', Malik: 'bei jedem Ruf etwas anderes', Jule: 'durch den ganzen Kreis', Ben: 'alle Sachen wiederholt' };
const ownBeitragKind = (t) => (/^(In den Ferien|Ich war in den Ferien)/.test(t) ? 'ferien' : /^(Ich schlage vor|Ich möchte, dass wir|Ich bin dafür, dass wir)/.test(t) ? 'ausflug' : /^(Ich erkläre|Bei „)/.test(t) ? 'spiel' : '?');
/** the start of a summary, by what the child did: told (ferien), proposed (ausflug), explained (spiel) */
const OWN_SUM_START = { ferien: /^Du hast also erzählt, dass [^?]*\.$/u, ausflug: /^Du meinst also, dass [^?]*\.$/u, spiel: /^Habe ich richtig verstanden, dass [^?]*\?$/u };
const OWN_SUM_FIELD = { ferien: 'Du hast also erzählt, dass', ausflug: 'Du meinst also, dass', spiel: 'Habe ich richtig verstanden, dass' };
const OWN_BEITRAG_LABEL = { ferien: 'erzählt von den Ferien', ausflug: 'macht einen Vorschlag für den Ausflug', spiel: 'erklärt ein Spiel' };
/** G3-696: du to the family and to friends («mein …»), Sie to an adult by office («der / die …»); the word pairs */
const OWN_ROLE = { Freundin: 'du', Freund: 'du', Opa: 'du', Bruder: 'du', Tante: 'du', Nachbarskind: 'du', Schulleiterin: 'Sie', Busfahrer: 'Sie', 'Verkäuferin': 'Sie', Kinderarzt: 'Sie', Lehrerin: 'Sie', Zahnarzt: 'Sie', Nachbarin: 'Sie' };
const ownForm = (label) => OWN_ROLE[(/\p{Lu}\p{Ll}+/u.exec(label) || [])[0]] || '?';
const cardForm = (label) => (/^(mein|meine)(?!\p{L})/u.test(label) ? 'mein' : /^(der|die|das)(?!\p{L})/u.test(label) ? 'artikel' : '?');
/** a page of persons where the form of the card (article or mein/meine) would tell du or Sie */
function formTellFaults(P, labels) {
  const by = {}; for (const l of labels) (by[cardForm(l)] = by[cardForm(l)] || new Set()).add(ownForm(l));
  return ['mein', 'artikel'].some((k) => !by[k] || by[k].size < 2) ? [`${P}: the form of the person card tells du or Sie (${['mein', 'artikel'].map((k) => k + ' → ' + [...(by[k] || [])].join('/')).join(', ')})`] : [];
}
const OWN_PAIR = { dich: 'Sie', dir: 'Ihnen', dein: 'Ihr', deine: 'Ihre' };
const ownAddress = (name) => (/^(Frau|Herr) /.test(name) ? 'Sie' : 'du');
/** G3-697: the openings of the six paragraphs of every story, in the order of the story; the turning point is the one
 * paragraph that starts with «Plötzlich» */
const OWN_OPENINGS = {
  'Der verschwundene Rucksack': ['Am Mittwoch machte', 'Am Bach machten', 'Als Frau Berg', 'Plötzlich zeigte Mia', 'Der Rucksack war nur', 'Auf dem Rückweg'],
  'Die freche Ziege': ['Am Freitag fuhr', 'Im Streichelzoo stellte', 'Nach einer Weile', 'Plötzlich hörte sie', 'Der Tierpfleger kam', 'Am Abend erzählte'],
  'Der Rucksack im Museum': ['Am Dienstag besuchte', 'Im Museum bestaunten', 'Ediz griff nach', 'Plötzlich klingelte das', 'Ediz lief mit', 'Beim Frühstück lachten'],
};
const ownPeak = (title) => { const o = OWN_OPENINGS[title] || []; const p = o.map((x, i) => (/^Plötzlich /.test(x) ? i : -1)).filter((i) => i >= 0); return p.length === 1 ? p[0] : -1; };
const OWN_REIZ = ['Gewitter', 'Zauberstein', 'verlaufen'];
/** G3-699: the verb a sentence asks for, by its cue: speaking quietly or loudly, moving quietly or fast */
const VERB_CLASS = { quietSpeak: ['flüsterte', 'murmelte'], loudSpeak: ['schrie', 'brüllte', 'rief', 'kreischte'], quietMove: ['schlich', 'schlichen', 'huschte'], fastMove: ['rannte', 'rannten', 'raste'] };
function ownVerbClass(s) {
  const speak = /„/.test(s) || /laut auf\./.test(s);
  const quiet = W_('leise|Ohr|Zehenspitzen|vorsichtig|Vorsichtig|niemand|Leise').test(s), loud = W_('laut|Schreck').test(s) && !W_('leise').test(s), fast = /schnell/.test(s);
  if (speak && quiet && !loud) return 'quietSpeak';
  if (speak && loud && !quiet) return 'loudSpeak';
  if (!speak && quiet && !fast) return 'quietMove';
  if (!speak && fast && !quiet) return 'fastMove';
  return '?';
}
/** G3-700: what the checklist finds in a draft, read from the draft itself (the Schluss by the gate's own reading) */
const OWN_SCHLUSS = { Nina: 'nn', Tarik: 'nn', Ella: 'ja', Mats: 'ja' };
const OWN_CHECK_Q = { 'Hat die Geschichte eine passende Überschrift?': 'ueber', 'Sagt die Einleitung, wer, wo und wann?': 'einl', 'Gibt es einen spannenden Höhepunkt?': 'hoeh', 'Ist der Schluss klar?': 'schluss',
  'Steht alles im Präteritum?': 'praet', 'Wechseln die Satzanfänge?': 'anf', 'Gibt es wörtliche Rede?': 'rede', 'Kommen Gefühle vor?': 'gef' };
const PRESENT = W_('reißt|treibt|bekomme|knackt|bricht|hört|findet|ruft|verstecke|ist|sind|hat|habe|geht|gehe|kommt|komme|spielt|spiele|sagt|sage|fährt|fahre|sieht|sehe|läuft|laufe');
const FEELING = W_('stolz|Angst|traurig|froh|ängstlich|aufgeregt|glücklich|wütend|erleichtert|erschrocken|fröhlich');
function ownCheck(author, title, text) {
  const ss = sentencesOf(text), first = ss[0] || '';
  const starts = ss.map((s) => s.replace(/^„/, '').split(/\s+/)[0]);
  const maxStart = Math.max(...starts.map((w) => starts.filter((x) => x === w).length));
  const noSpeech = text.replace(/„[^“]*“/g, '');
  return {
    ueber: title ? 'ja' : 'nn',
    einl: W_('Montag|Dienstag|Mittwoch|Donnerstag|Freitag|Samstag|Sonntag|Morgen|Abend|Ferien|Wochenende').test(first) && /(an den|auf dem|auf den|in den|im|in der|zum|zur) \p{Lu}/u.test(first) ? 'ja' : 'nn',
    hoeh: W_('Plötzlich|Auf einmal').test(text) ? 'ja' : 'nn',
    schluss: OWN_SCHLUSS[author] || '?',
    praet: PRESENT.test(noSpeech) ? 'nn' : 'ja',
    anf: maxStart >= 3 ? 'nn' : 'ja',
    rede: /„/.test(text) ? 'ja' : 'nn',
    gef: FEELING.test(text) ? 'ja' : 'nn',
  };
}
/** G3-701: a feedback helps when it says exactly what (a reason, a question, a tip) and is not unkind */
const ownHelps = (s) => { const spec = W_('weil|warum|Tipp|Probier').test(s) || /wie du|macht deine/.test(s), unkind = W_('doof|langweilig|viel besser|mag keine|ganz anders').test(s); return spec && !unkind ? 'hilft' : !spec && unkind ? 'hilft nicht' : '?'; };
/** G3-702: the first words of the Einleitung, the Hauptteil and the Schluss of every story */
const OWN_REIN_START = { 'Der Schneemann': ['Am Sonntag lag', 'Zuerst rollten', 'Am Abend stand'], 'Der Kuchen für Mama': ['Am Samstag hatte', 'Sie rührten', 'Am Nachmittag aß'],
  'Der Ring im Hallenbad': ['Am Freitag fuhr', 'Im Wasser übte', 'Auf der Rückfahrt'] };
/** G3-703: the note of the teacher on duty, read by the gate; the right answer to each W-question follows from it */
const NOTE_RE = /^(\p{L}+), große Pause, Schulhof: (\p{L}+) aus der (3[abc]) ist hingefallen\. (\p{L}+) hat mich geholt\. (Frau \p{L}+)$/u;
/** what happened afterwards (the consequences): never the answer to «Wie?» */
const FOLGEN = /Pflaster|holte|Krankenwagen|Krankenhaus|ins Klassenzimmer|nach Hause/;
function ownW(q, o, N) {
  if (q === 'Wer hat sich verletzt?') return o === N.kind;
  if (q === 'Was ist passiert?') return /hingefallen/.test(o) && /Knie/.test(o);
  if (q === 'Wie ist es passiert?') return /Schultasche/.test(o) && /gestolpert/.test(o) && !FOLGEN.test(o);
  if (q === 'Wann ist es passiert?') return o === `am ${N.tag} in der großen Pause`;
  if (q === 'Wo ist es passiert?') return o === 'auf dem Schulhof';
  if (q === 'Welche Folgen hatte der Unfall?') return o.includes(N.helfer) && o.includes(N.lehrerin) && /Pflaster/.test(o);
  if (q === `Warum ist ${N.kind} gestolpert?`) return /Schultasche lag/.test(o);
  return null;
}
const ownGaps = (N) => [N.tag, 'Schulhof', N.kind, 'Schultasche', 'Knie', N.helfer, N.lehrerin, 'Pflaster'];
const OWN_WEG = ['plötzlich', 'schrecklich', 'Ich hatte solche Angst!'];
/** G3-705: the features of a lost thing, read off its drawing (colour by hue, stripes, dots, the star, the pompom,
 * the size); and off a notice */
const hueOf = (hex) => { const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255); const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn; if (!d) return -1; let h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; return h < 0 ? h + 360 : h; };
const colourOf = (hex) => { const h = hueOf(hex); return h < 0 ? '?' : h < 20 || h >= 340 ? 'rot' : h >= 38 && h < 65 ? 'gelb' : h >= 80 && h < 160 ? 'grün' : h >= 190 && h < 250 ? 'blau' : '?'; };
function drawnThing(svgHtml) {
  const kind = /data-c3-figure="rucksack"/.test(svgHtml) ? 'rucksack' : /data-c3-figure="muetze"/.test(svgHtml) ? 'muetze' : '?';
  const fills = [...svgHtml.matchAll(/fill="(#[0-9A-Fa-f]{6})"/g)].map((m) => m[1].toUpperCase()).filter((h) => h !== '#FFFFFF' && h !== '#F7F4EE');
  const stripes = (svgHtml.match(/<rect [^>]*fill="#FFFFFF"[^>]*>/g) || []).length, dots = (svgHtml.match(/<circle (?![^>]*stroke=)[^>]*fill="#FFFFFF"[^>]*>/g) || []).length;
  const o = { kind, farbe: fills.length ? colourOf(fills[0]) : '?', muster: stripes >= 6 && !dots ? 'streifen' : dots >= 10 && !stripes ? 'punkte' : !stripes && !dots ? 'einfarbig' : '?' };
  if (kind === 'rucksack') {
    o.stern = [...svgHtml.matchAll(/<path d="(M[^"]*)"/g)].some((m) => (m[1].match(/L/g) || []).length === 9);
    const w = Number((/<svg[^>]*width="([\d.]+)"/.exec(svgHtml) || [])[1]);
    const body = [...svgHtml.matchAll(/<rect x="[\d.]+" y="[\d.]+" width="([\d.]+)" height="[\d.]+" rx="[\d.]+" fill="#/g)].map((m) => Number(m[1]))[0];
    o.gross = body / w > 0.53;
  } else o.bommel = /<circle [^>]*fill="#FFFFFF"[^>]*stroke=/.test(svgHtml);
  return o;
}
function noticeThing(t) {
  const o = { kind: /meinen Rucksack/.test(t) ? 'rucksack' : /meine Mütze/.test(t) ? 'muetze' : '?' };
  o.farbe = (/ist (rot|blau|grün|gelb)(?!\p{L})/u.exec(t) || [])[1] || '?';
  o.muster = /gestreift/.test(t) ? 'streifen' : /gepunktet/.test(t) ? 'punkte' : /einfarbig/.test(t) ? 'einfarbig' : '?';
  if (o.kind === 'rucksack') { o.stern = /hängt ein gelber Stern/.test(t) ? true : /hängt nichts/.test(t) ? false : '?'; o.gross = W_('groß').test(t) ? true : W_('klein').test(t) ? false : '?'; }
  else o.bommel = /einen weißen Bommel/.test(t) ? true : /keinen Bommel/.test(t) ? false : '?';
  return o;
}
const sameThing = (a, b) => ['kind', 'farbe', 'muster', 'stern', 'gross', 'bommel'].every((k) => a[k] === b[k]);
/** G3-706: the order of sowing cress (the drawing of each step) and the verb each brick starts with */
const OWN_KRESSE = ['watte', 'nass', 'samen', 'fenster', 'giessen', 'ernten'];
const OWN_KRESSE_START = ['Lege Watte', 'Gieße etwas Wasser', 'Streue die Kressesamen', 'Stelle die Schale', 'Gieße die kleinen Pflanzen', 'Schneide die Kresse'];
/** G3-707: the words only spoken language uses, and the gender of each child who tells */
const OWN_SPOKEN = ['äh', 'ähm', 'ham', 'is', 'halt', 'voll schnell', 'voll weit', 'voll lustig', '’ne'];
const OWN_GIRL = { Jonas: false, Sophie: true, Luis: false };

/** wording faults of any German string: an article that does not fit its noun, a capital after «zum Beispiel»
 * mid-sentence, du and ihr mixed in one task (a task starts with an imperative) */
const ARTICLE_FAULT = /(?<!\p{L})(ein (Geschichte|Theaterszene|Szene|Frage|Regel|Strophe|Zeile|Quelle|Karte|Rolle|Checkliste|Überschrift|Einleitung|Anzeige|Suchanzeige|Rückmeldung|Lösung|Diskussion)|eine (Gedicht|Buch|Bild|Wort|Lexikon|Theaterstück|Anliegen|Problem|Lob|Beitrag|Bericht|Absatz|Satz))(?!\p{L})/u;
const BEISPIEL_CAP = /zum Beispiel (Für|In|Auf|Mit|Der|Die|Das|Den|Dem|Ein|Eine|Wenn|Bei|Am|Im|Zum|Zur|Von|Aus|An|Vor|Nach|Unter|Über)(?!\p{L})/u;
const IMP_DU = /^(Lies|Plane|Schreibe|Überlege|Kreuze|Male|Spiele|Zähle|Sprich|Übe|Stelle|Schau|Such|Baue|Wähle|Markiere|Unterstreiche|Kreise|Fülle|Schneide|Klebe|Setze|Hör|Erzähle|Gib|Packe|Prüfe|Finde|Ordne|Begründe|Bestimme|Führe|Notiere|Erkläre|Lege|Sammle|Mach|Ersetze|Gieße|Streue|Forme|Beginne|Achte|Denke|Bringe|Beschreibe|Vergleiche|Fasse|Stimme|Nenne|Probiere|Lass|Nimm|Einige)(?!\p{L})/u;
const IMP_IHR = /^(Lest|Plant|Schreibt|Überlegt|Kreuzt|Malt|Spielt|Zählt|Sprecht|Übt|Stellt|Schaut|Sucht|Baut|Wählt|Markiert|Unterstreicht|Kreist|Füllt|Schneidet|Klebt|Setzt|Hört|Erzählt|Gebt|Packt|Prüft|Findet|Ordnet|Begründet|Führt|Notiert|Erklärt|Legt|Sammelt|Macht|Ersetzt|Gießt|Streut|Formt|Beginnt|Achtet|Denkt|Bringt|Beschreibt|Vergleicht|Fasst|Stimmt|Nennt|Probiert|Lasst|Nehmt|Einigt|Tragt)(?!\p{L})/u;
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
const childPages = (b) => 1 + b.extra.filter((p) => !/Für die Lehrkraft/.test(p.title || '')).length;
const SPACE_PUNCT = / [.,;:!?]/;
const strings = (o, out = []) => { if (typeof o === 'string') out.push(o); else if (o && typeof o === 'object') for (const v of Object.values(o)) strings(v, out); return out; };

/* ================================================================ 2. the bank */
function bankFaults(B) {
  const f = [];
  const picOk = (p, why) => {
    const i = p.indexOf('/'); const theme = p.slice(0, i), noun = p.slice(i + 1);
    try { resolve.fileUri(theme, noun); } catch (e) { f.push(`${why}: the picture ${p} is not in the library`); return; }
    if (/ (bw|sw)( \d+)?$/i.test(theme)) f.push(`${why}: ${p} is a black-and-white picture`);
    if (PICTURE_REFUSALS.has(theme + '|' + noun)) f.push(`${why}: ${p} is a refused picture`);
  };
  // G3-691
  for (const [s, k] of B.ANLIEGEN) { const own = ownAnliegen(s); if (own !== k) f.push(`Anliegen: «${s}» is keyed ${k}, the gate reads ${own}`); }
  for (const k of ['lob', 'problem', 'vorschlag']) if (B.ANLIEGEN.filter((a) => a[1] === k).length < 3) f.push(`Anliegen: fewer than three of the kind ${k}`);
  // G3-692: every brick names the thing of its own scene and of no other scene
  for (const s of B.STREIT) {
    const re = OWN_BRICK[s.du];
    if (!re) { f.push(`Streit: the Du-Botschaft «${s.du}» is unknown to the gate`); continue; }
    for (const b of [s.weil, s.wish]) {
      if (!re.test(b)) f.push(`Streit: the brick «${b}» does not name the thing of its scene (${s.id})`);
      for (const o of B.STREIT) if (o !== s && OWN_BRICK[o.du] && OWN_BRICK[o.du].test(b)) f.push(`Streit: the brick «${b}» (${s.id}) also fits the scene ${o.id}`);
    }
    if (s.pic) picOk(s.pic, 'Streit ' + s.id);
    if (!/^Du (?!.*\?)/.test(s.du) || !/!$/.test(s.du)) f.push(`Streit: «${s.du}» is no Du-Botschaft`);
  }
  if (B.STREIT.length < 4) f.push('Streit: fewer than four scenes (three and a lure)');
  // G3-693
  for (const D of B.DISKUSSION) {
    const names = D.beitraege.map((b) => b[0]);
    D.beitraege.forEach(([n, t, on], i) => {
      const own = ownTopic(D.frage, t);
      if (own !== (on ? 'thema' : 'ab')) f.push(`Diskussion: ${n} («${t}») is keyed ${on ? 'thema' : 'ab'}, the gate reads ${own}`);
      const r = refName(t); if (r && (!names.includes(r) || r === n)) f.push(`Diskussion: ${n} refers to ${r}, who does not speak in ${D.id}`);
      if (i === 0 && (!on || r)) f.push(`Diskussion: the opening contribution of ${D.id} is off the topic or answers someone`);
    });
    if (D.beitraege.slice(1).filter((b) => !b[2]).length < 2) f.push(`Diskussion: ${D.id} has fewer than two contributions off the topic`);
    if (new Set(names).size !== names.length) f.push(`Diskussion: a name twice in ${D.id}`);
  }
  // G3-694
  for (const M of B.MEINUNG) {
    const own = OWN_SIDE[M.frage];
    if (!own) { f.push(`Meinung: the question «${M.frage}» is unknown to the gate`); continue; }
    for (const [s, k] of M.saetze) if (own[s] !== k) f.push(`Meinung: «${s}» is keyed ${k}, the gate reads ${own[s] || 'nothing'}`);
    for (const k of ['dafuer', 'dagegen', 'kein']) if (M.saetze.filter((s) => s[1] === k).length < 2) f.push(`Meinung: fewer than two «${k}» for ${M.id}`);
  }
  // G3-695
  for (const b of B.BEITRAEGE) {
    const own = ownBeitragKind(b.text); if (own !== b.kind) f.push(`Beiträge: ${b.who} is of the kind ${b.kind}, the gate reads ${own}`);
    const w = OWN_SUM[b.who];
    if (!w) { f.push(`Beiträge: ${b.who} is unknown to the gate`); continue; }
    const carry = b.sums.filter((s) => s[0].includes(w));
    if (carry.length !== 1 || !carry[0][1] || b.sums.filter((s) => s[1]).length !== 1) f.push(`Beiträge: ${b.who} has not one right summary (the gate reads «${w}»)`);
    if (b.sums.some((s) => !OWN_SUM_START[b.kind].test(s[0]))) f.push(`Beiträge: a summary of ${b.who} does not start as a summary of ${b.kind} starts`);
  }
  for (const k of ['ferien', 'ausflug', 'spiel']) if (!B.BEITRAEGE.some((b) => b.kind === k)) f.push(`Beiträge: no contribution of the kind ${k}`);
  // G3-696
  for (const p of B.PERSONEN) { const own = ownForm(p.label); if (own !== p.form) f.push(`Personen: ${p.label} is keyed ${p.form}, the gate reads ${own}`); }
  for (const k of ['du', 'Sie']) if (B.PERSONEN.filter((p) => p.form === k).length < 4) f.push(`Personen: fewer than four persons for ${k}`);
  for (const r of B.BITTEN) if (r.sie !== r.du.replace('Hallo!', 'Guten Tag!').replace('Kannst du', 'Können Sie')) f.push(`Bitten: the Sie-form of «${r.du}» is not the same request («${r.sie}»)`);
  for (const [s, d, si] of B.LUECKEN) { if (OWN_PAIR[d] !== si) f.push(`Lücken: «${d}» and «${si}» are not a du/Sie pair`); if (s.split('_').length !== 2) f.push(`Lücken: «${s}» has not one gap`); }
  for (const n of B.ANREDE.du) if (ownAddress(n) !== 'du') f.push(`Anrede: ${n} is listed for du`);
  for (const n of B.ANREDE.sie) if (ownAddress(n) !== 'Sie') f.push(`Anrede: ${n} is listed for Sie`);
  // G3-697
  for (const G of B.GESCHICHTEN) {
    const o = OWN_OPENINGS[G.title];
    if (!o) { f.push(`Geschichten: «${G.title}» is unknown to the gate`); continue; }
    if (G.parts.length !== 6) f.push(`Geschichten: ${G.title} has ${G.parts.length} paragraphs`);
    G.parts.forEach((p, i) => { if (!p.startsWith(o[i])) f.push(`Geschichten: paragraph ${i + 1} of ${G.title} does not start «${o[i]}»`); if (wordCount(p) < 15) f.push(`Geschichten: paragraph ${i + 1} of ${G.title} is short`); });
    if (G.parts.filter((p) => /^Plötzlich /.test(p)).length !== 1) f.push(`Geschichten: ${G.title} has not one paragraph that starts «Plötzlich»`);
    { const n = G.parts.filter((pp, i) => i !== G.peak && /(?<!\p{L})[Pp]lötzlich(?!\p{L})/u.test(pp)).length; if (n !== 1) f.push(`Geschichten: ${G.title} has «plötzlich» in ${n} paragraphs besides the turning point (one)`); }
    if (ownPeak(G.title) !== G.peak) f.push(`Geschichten: the turning point of ${G.title} is keyed ${G.peak + 1}, the gate reads ${ownPeak(G.title) + 1}`);
  }
  // G3-698
  for (const R of B.REIZWOERTER) { if (!OWN_REIZ.includes(R.word)) f.push(`Reizwörter: ${R.word} is unknown to the gate`); R.figuren.concat(R.orte).forEach(([p]) => picOk(p, 'Reizwort ' + R.word)); if (R.figuren.length !== 3 || R.orte.length !== 3 || R.probleme.length !== 3) f.push(`Reizwörter: ${R.word} has not three figures, places and problems`); }
  // G3-699
  for (const L of B.LANGWEILIG) {
    for (const [n, s] of Object.entries(L.indirekt || {})) { if (!/^Dann /.test(s) || /„/.test(s)) f.push(`Langweilig: «${s}» is not said in reported speech`); if (!/„/.test(L.saetze[n - 1] || '') && !W_('sagte|sagten').test(L.saetze[n - 1] || '')) f.push(`Langweilig: sentence ${n} of ${L.title} has no speech to report`); }
    if (Object.values(L.indirekt || {}).filter((x) => /, (dass|ob) /.test(x)).length < 2) f.push(`Langweilig: ${L.title} has fewer than two sentences in reported speech`);
    for (const s of L.saetze) { if (!/^Dann /.test(s)) f.push(`Langweilig: «${s}» does not start with «Dann»`); if (!W_('ging|gingen|sagte|sagten').test(s)) f.push(`Langweilig: «${s}» has neither «gehen» nor «sagen»`); }
    for (const [s, r, lures] of L.verben) {
      const c = ownVerbClass(s); const fit = [r].concat(lures).filter((v) => (VERB_CLASS[c] || []).includes(v));
      if (fit.length !== 1 || fit[0] !== r) f.push(`Langweilig: «${s}» is keyed ${r}, the gate reads ${fit.join('/') || 'nothing'} (${c})`);
      if (s.split('___').length !== 2) f.push(`Langweilig: «${s}» has not one gap`);
      if (!B.WERKZEUG.verben.some((v) => v[1] === r) && !/n$/.test(r)) f.push(`Langweilig: the right verb ${r} is not in the toolbox`);
    }
  }
  // G3-700
  for (const E of B.ENTWUERFE) {
    const own = ownCheck(E.author, E.title, E.text);
    for (const [id] of B.CHECK) if (own[id] !== E.keys[id]) f.push(`Entwürfe: «${id}» of ${E.author} is keyed ${E.keys[id]}, the gate reads ${own[id]}`);
    if (new Set(B.CHECK.slice(0, 4).map(([id]) => E.keys[id])).size === 1) f.push(`Entwürfe: the first four questions of ${E.author} all have one answer`);
  }
  for (const [id] of B.CHECK) if (new Set(B.ENTWUERFE.map((E) => E.keys[id])).size !== 2) f.push(`Entwürfe: the question ${id} has the same answer in every draft`);
  for (const [q] of B.CHECK.map((c) => [c[1]])) if (!OWN_CHECK_Q[q]) f.push(`Checkliste: «${q}» is unknown to the gate`);
  // G3-701
  for (const [s, h] of B.RUECKMELDUNGEN) { const own = ownHelps(s); if (own !== (h ? 'hilft' : 'hilft nicht')) f.push(`Rückmeldungen: «${s}» is keyed ${h ? 'hilft' : 'hilft nicht'}, the gate reads ${own}`); }
  // G3-702
  for (const R of B.REIN) {
    const st = OWN_REIN_START[R.title];
    if (!st) { f.push(`Reinschrift: «${R.title}» is unknown to the gate`); continue; }
    const at = st.map((x) => R.saetze.findIndex((s) => s.startsWith(x)) + 1);
    if (at[0] !== 1 || at[1] !== R.breaks[0] || at[2] !== R.breaks[1]) f.push(`Reinschrift: the breaks of ${R.title} are ${R.breaks.join(', ')}, the gate reads ${at[1]}, ${at[2]}`);
  }
  // G3-703
  const fill = (s, V) => s.replace(/\{k\}/g, V.kind).replace(/\{h\}/g, V.helfer).replace(/\{l\}/g, V.lehrerin).replace(/\{t\}/g, V.tag).replace(/\{a\}/g, V.andererTag).replace(/\{c\}/g, V.klasse);
  for (const V of B.BERICHT_VARIANTEN) {
    const N = { kind: V.kind, tag: V.tag, helfer: V.helfer, lehrerin: V.lehrerin };
    for (const [w, q, r, lures] of B.W_FRAGEN) {
      const qq = fill(q, V); const all = [fill(r, V)].concat(lures.map((x) => fill(x, V)));
      const right = all.filter((o) => ownW(qq, o, N));
      if (ownW(qq, all[0], N) === null) f.push(`W-Fragen: «${qq}» is unknown to the gate`);
      else if (right.length !== 1 || right[0] !== all[0]) f.push(`W-Fragen: «${qq}» (${V.kind}) has ${right.length} right answers by the gate's reading`);
      if (w === 'Wie' && FOLGEN.test(all[0])) f.push(`W-Fragen: «Wie?» carries the consequences («${all[0]}»)`);
      if (w === 'Folgen' && !FOLGEN.test(all[0])) f.push(`W-Fragen: «Welche Folgen?» does not carry the consequences`);
    }
    const gaps = [...fill(B.LUECKENBERICHT, V).matchAll(/\[([^\]]+)\]/g)].map((m) => m[1]);
    if (gaps.join('|') !== ownGaps(N).join('|')) f.push(`Lückenbericht: the gaps are ${gaps.join(', ')}, the gate reads ${ownGaps(N).join(', ')}`);
    const mb = fill(B.MUSTERBERICHT, V);
    for (const w of B.STREICHEN.weg.concat(B.STREICHEN.bleibt)) if (!mb.includes(w)) f.push(`Musterbericht: «${w}» is not in the report`);
  }
  for (const k of ['Wie', 'Folgen']) if (!B.W_FRAGEN.some((x) => x[0] === k)) f.push(`W-Fragen: no question «${k}»`);
  if (B.STREICHEN.weg.slice().sort().join('|') !== OWN_WEG.slice().sort().join('|')) f.push(`Streichen: the words to circle are ${B.STREICHEN.weg.join(', ')}, the gate reads ${OWN_WEG.join(', ')}`);
  // G3-704
  for (const E of B.AUSFLUEGE) { E.pics.forEach((p) => picOk(p, 'Ausflug ' + E.id)); if (E.pics.length !== 4 || E.fakten.length < 4) f.push(`Ausflug: ${E.id} has not four pictures and four facts`); }
  // G3-706
  if (B.KRESSE.map((k) => k.id).join() !== OWN_KRESSE.join()) f.push(`Kresse: the steps are ${B.KRESSE.map((k) => k.id).join()}, the gate reads ${OWN_KRESSE.join()}`);
  B.KRESSE.forEach((k, i) => { if (!k.brick.startsWith(OWN_KRESSE_START[i])) f.push(`Kresse: step ${i + 1} reads «${k.brick}», the gate reads «${OWN_KRESSE_START[i]} …»`); });
  if (new Set(B.REIHENFOLGE).size !== 6) f.push('Kresse: the order words are not six different words');
  // G3-707
  for (const S of B.SPORTFEST) {
    const said = S.bubbles.join(' ');
    for (const w of S.spoken) { if (!hasWord(said.toLowerCase(), w.toLowerCase())) f.push(`Sportfest: the spoken word «${w}» is not in the bubbles of ${S.who}`); if (!OWN_SPOKEN.includes(w)) f.push(`Sportfest: «${w}» is keyed spoken, the gate reads written`); }
    for (const w of S.fine) { if (!hasWord(said, w)) f.push(`Sportfest: «${w}» is not in the bubbles of ${S.who}`); if (OWN_SPOKEN.includes(w)) f.push(`Sportfest: «${w}» is keyed written, the gate reads spoken`); }
    for (const r of S.rewrite) if (!said.includes(r)) f.push(`Sportfest: the sentence «${r}» is not in the bubbles of ${S.who}`);
    if (!!S.girl !== OWN_GIRL[S.who]) f.push(`Sportfest: ${S.who} is keyed ${S.girl ? 'a girl' : 'a boy'}`);
  }
  // wording, quotation marks, spaces before punctuation, in every text of the bank
  for (const x of wordingFaults(strings(B).join(' | '), 'the bank')) f.push(x);
  if (/[«»]/.test(strings(B).join(''))) f.push('the bank has French quotation marks');
  for (const s of strings(B)) if (SPACE_PUNCT.test(s.replace(/ …/g, ''))) f.push(`the bank: a space before a punctuation mark («${s.slice(0, 40)}»)`);
  for (const s of strings(B)) { const bad = [...s].find((ch) => !inFonts(ch)); if (bad) f.push(`the bank: the sign ${bad} is in no page font`); }
  return f;
}

/* ================================================================ 3. the pages */
function buildPage(t, lv, seed) {
  const b = t.build({ theme: null, difficulty: lv, locale: 'de', unit: null }, { rng: makeRng(instanceSeed({ typeId: t.id, theme: null, difficulty: lv, seedEpoch: 1, variant: seed })), variant: seed, seedVariant: seed });
  return { html: b.bodyHtml, meta: b.meta, extra: b.extraPages || [] };
}
const txt = ($, el) => norm($(el).text());
const optsOf = ($, e) => $(e).find('[data-c3-opt]').toArray();
/** every fault of one built page: each key against the gate's own answer */
function pageFaults(id, lv, built) {
  const f = [];
  const mode = MODE[id];
  const $ = cheerio.load(built.html, null, false);
  const X = cheerio.load(built.extra.map((p) => p.bodyHtml).join(''), null, false);
  const P = `${id} L${lv}`;
  $('style').remove(); X('style').remove();
  $('span[data-c3-item]').each((i, e) => { if (!$(e).text()) $(e).text('_'); });   // an empty gap of a gap text reads as a gap
  const all = norm($.root().text() + ' ' + X.root().text());
  const titles = built.extra.map((p) => p.title || '').join('|');
  if (/undefined|NaN|\[object|__[A-Z]|\{\p{L}+\}/u.test(all)) f.push(`${P}: a raw placeholder on the page`);
  { const bad = [...all].filter((ch) => !inFonts(ch)); if (bad.length) f.push(`${P}: the sign ${bad[0]} is in no page font`); }
  if (/[«»]/.test(all)) f.push(`${P}: French quotation marks on the page`);
  const spaced = cheerio.load((built.html + built.extra.map((p) => p.bodyHtml).join('')).replace(/<style[\s\S]*?<\/style>/g, '').replace(/</g, ' <'), null, false);
  const allSp = norm(spaced.root().text());
  f.push(...wordingFaults(allSp, P), ...seiteFaults(allSp, childPages(built), P));
  if (SPACE_PUNCT.test(all.replace(/ …/g, ''))) f.push(`${P}: a space before a punctuation mark («${(/.{0,20} [.,;:!?]/.exec(all.replace(/ …/g, '')) || [''])[0]}»)`);
  if (!built.extra.length || !/Für die Lehrkraft/.test(built.extra[built.extra.length - 1].title || '')) f.push(`${P}: no teacher's page at the end`);
  const pics = $('[data-c3-pic]').map((i, e) => $(e).attr('data-c3-pic')).get();
  if (new Set(pics).size !== pics.length) f.push(`${P}: a picture twice`);
  $('[data-c3-item]').each((i, e) => {
    const it = $(e).attr('data-c3-item'), k = $(e).attr('data-c3-key');
    if (!k) { f.push(`${P}: the item ${it} has no key`); return; }
    const o = optsOf($, e);
    if (!o.length) return;
    const bits = o.map((x) => $(x).attr('data-c3-right')).join('');
    if ($(e).attr('data-c3-multi')) { if (bits !== k) f.push(`${P}: the multi item ${it} is keyed ${k}, its options mark ${bits}`); }
    else if (bits.replace(/0/g, '').length !== 1) f.push(`${P}: the item ${it} has not one right option (${bits})`);
  });
  const item = (re) => $('[data-c3-item]').filter((i, e) => re.test($(e).attr('data-c3-item'))).toArray();
  const key = (e) => $(e).attr('data-c3-key');
  const rightWords = (e) => optsOf($, e).filter((x) => $(x).attr('data-c3-right') === '1').map((x) => $(x).attr('data-c3-opt'));
  const sentOf = (e) => txt($, $(e).parent().find('.c3-wrap').first());
  const want = (n, got, what) => { if (got !== n) f.push(`${P}: ${got} ${what}, not ${n}`); };

  if (mode === 'klassenrat') {
    const as = item(/^a\d$/);
    want(lv < 3 ? 3 : 0, as.length, 'concerns to sort');
    const kinds = new Set();
    as.forEach((e) => { const s = sentOf(e), own = ownAnliegen(s); kinds.add(own); if (key(e) !== own || rightWords(e).join() !== OWN_KIND_NAME[own]) f.push(`${P}: «${s}» is keyed ${key(e)}, the gate reads ${own}`); });
    if (as.length && kinds.size < 2) f.push(`${P}: the three concerns are of one kind`);
    if ((lv === 3) !== all.includes('Lösung 1:')) f.push(`${P}: the two solutions ${lv === 3 ? 'missing' : 'on Stufe ' + lv}`);
    if (lv < 3 && !as.some((e) => key(e) === 'lob')) f.push(`${P}: no Lob among the concerns`);
    if (all.includes('Was ist passiert?')) f.push(`${P}: the slip asks «Was ist passiert?» (a Lob or a suggestion has no event)`);
    if (/(?<!\p{L})Das Protokoll(?!\p{L})/u.test(all) || !all.includes('Protokollant')) f.push(`${P}: the role is not the Protokollant/in`);
    if ((lv === 1) !== all.includes('Mein Anliegen:')) f.push(`${P}: the one-sentence concern ${lv === 1 ? 'missing' : 'on Stufe ' + lv}`);
  }
  if (mode === 'ichbotschaft') {
    const scenes = $('[data-c3-scene]').toArray();
    want(lv === 3 ? 2 : 3, scenes.length, 'scenes');
    const res = scenes.map((sc) => { const du = txt($, $(sc).find('[data-c3-du]')); const re = OWN_BRICK[du]; if (!re) f.push(`${P}: the Du-Botschaft «${du}» is unknown to the gate`); return re; });
    if (lv === 1) {
      const weil = $('[data-c3-bricks] .c3-letter').map((i, e) => ({ L: txt($, e), t: txt($, $(e).parent().find('.c3-wrap')) })).get();
      const wish = $('[data-c3-bricks] .c3-num').map((i, e) => ({ L: txt($, e), t: txt($, $(e).parent().find('.c3-wrap')) })).get();
      want(4, weil.length, 'weil bricks'); want(4, wish.length, 'wish bricks');
      for (const [bricks, pre, what] of [[weil, 'w', 'weil'], [wish, 'n', 'wish']]) {
        scenes.forEach((sc, i) => {
          const re = res[i]; if (!re) return;
          const fit = bricks.filter((b) => re.test(b.t)); const e = $(sc).find(`[data-c3-item="${pre}${i}"]`)[0];
          if (fit.length !== 1 || !e || key(e) !== fit[0].L) f.push(`${P}: the ${what} brick of scene ${i + 1} is keyed ${e && key(e)}, the gate reads ${fit.map((b) => b.L).join('/') || 'none'}`);
        });
        if (bricks.filter((b) => !res.some((re) => re && re.test(b.t))).length !== 1) f.push(`${P}: not one ${what} brick that fits no scene`);
      }
    } else if ($('[data-c3-bricks]').length) f.push(`${P}: the bricks on Stufe ${lv}`);
    if ((lv === 3) !== all.includes('Das andere Kind antwortet:')) f.push(`${P}: the answer of the other child ${lv === 3 ? 'missing' : 'on Stufe ' + lv}`);
  }
  if (mode === 'diskussion') {
    const frage = txt($, $('[data-c3-frage]'));
    if (!OWN_TOPIC[frage]) f.push(`${P}: the question «${frage}» is unknown to the gate`);
    const bs = item(/^b\d$/);
    want(lv < 3 ? 4 : 0, bs.length, 'contributions to judge');
    if (lv < 3) {
      const Z = $('[data-c3-zone="beitraege"]');
      const names = Z.find('.c3-label').map((i, e) => txt($, e).replace(/:$/, '')).get(), texts = Z.find('.c3-wrap').map((i, e) => txt($, e)).get();
      if (names.length !== 5 || texts.length !== 5) f.push(`${P}: not the opening contribution and four more`);
      if (ownTopic(frage, texts[0]) !== 'thema' || refName(texts[0])) f.push(`${P}: the opening contribution is not a contribution on the topic`);
      let off = 0;
      bs.forEach((e, i) => {
        const t = texts[i + 1], own = ownTopic(frage, t); if (own === 'ab') off++;
        if (key(e) !== own || rightWords(e).join() !== (own === 'thema' ? 'bleibt beim Thema' : 'schweift ab')) f.push(`${P}: «${t}» is keyed ${key(e)}, the gate reads ${own}`);
        const r = refName(t); if (r && !names.slice(0, i + 1).includes(r)) f.push(`${P}: ${names[i + 1]} answers ${r}, who has not spoken yet`);
      });
      if (off < 1 || off > 2) f.push(`${P}: ${off} contributions off the topic (1 or 2)`);
    }
    if (!/Beobachtungsbogen/.test(titles)) f.push(`${P}: no observation sheet`);
    if (!X.root().text().includes('zusätzlich')) f.push(`${P}: the observation sheet does not mark «knüpft an» as an extra stroke`);
    if (lv > 1 && !norm($.root().text()).includes('In der Diskussion knüpfe ich an den Beitrag von')) f.push(`${P}: the link is not noted during the discussion`);
  }
  if (mode === 'argument') {
    const frage = txt($, $('[data-c3-frage]')); const own = OWN_SIDE[frage];
    if (!own) f.push(`${P}: the question «${frage}» is unknown to the gate`);
    const gs = item(/^g\d$/);
    want(lv === 1 ? 6 : 0, gs.length, 'statements to sort');
    const n = {};
    gs.forEach((e) => { const s = sentOf(e), k = own && own[s]; n[k] = (n[k] || 0) + 1; if (!k || key(e) !== k || rightWords(e).join() !== OWN_SIDE_NAME[k]) f.push(`${P}: «${s}» is keyed ${key(e)}, the gate reads ${k || 'nothing'}`); });
    if (lv === 1 && ['dafuer', 'dagegen', 'kein'].some((k) => n[k] !== 2)) f.push(`${P}: not two statements of each kind`);
    if ((lv === 3) !== all.includes('Gegengrund')) f.push(`${P}: the counter-reason ${lv === 3 ? 'missing' : 'on Stufe ' + lv}`);
  }
  if (mode === 'nachfragen') {
    const cards = $('[data-c3-card]').toArray();
    want(3, cards.length, 'contributions');
    const kinds = new Set();
    cards.forEach((c, i) => {
      const lab = txt($, $(c).find('.c3-label').first()), who = lab.split(' ')[0], t = txt($, $(c).find('[data-c3-beitrag]')), k = ownBeitragKind(t);
      kinds.add(k);
      if (lab !== `${who} ${OWN_BEITRAG_LABEL[k]}:`) f.push(`${P}: the label «${lab}» does not fit the contribution (${k})`);
      if (lv > 1 && !$(c).find('.c3-label').toArray().some((x) => txt($, x) === OWN_SUM_FIELD[k])) f.push(`${P}: the summary of ${who} does not start «${OWN_SUM_FIELD[k]}»`);
      if (lv === 1) {
        const e = $(c).find(`[data-c3-item="s${i}"]`)[0], w = OWN_SUM[who];
        const carry = e ? optsOf($, e).map((x) => $(x).attr('data-c3-opt')).filter((o) => w && o.includes(w)) : [];
        if (!e || carry.length !== 1 || key(e) !== carry[0] || rightWords(e).join() !== carry[0]) f.push(`${P}: the summary of ${who} is keyed «${e && key(e)}», the gate reads «${carry.join(' / ')}»`);
      }
    });
    if (kinds.size !== 3) f.push(`${P}: the three contributions are not of three kinds`);
    if (lv === 1 && item(/^s\d$/).length !== 3) f.push(`${P}: not three summaries to tick`);
    if (lv > 1 && item(/^s\d$/).length) f.push(`${P}: summaries to tick on Stufe ${lv}`);
    if (!all.includes('Meine Frage:')) f.push(`${P}: no own question`);
    if ((lv === 3) !== $('.c3-label').toArray().some((e) => txt($, e) === 'Ich finde gut, dass')) f.push(`${P}: the feedback ${lv === 3 ? 'missing' : 'on Stufe ' + lv}`);
  }
  if (mode === 'dusie') {
    const forms = $('[data-c3-form]').map((i, e) => [[$(e).attr('data-c3-form'), txt($, e)]]).get();
    const sie = forms.filter(([, t]) => hasWord(t, 'Sie')).map(([L]) => L), du = forms.filter(([, t]) => hasWord(t, 'du')).map(([L]) => L);
    if (forms.length !== 2 || sie.length !== 1 || du.length !== 1 || sie[0] === du[0]) f.push(`${P}: not one du and one Sie form`);
    const ps = $('[data-c3-person]').toArray();
    want(6, ps.length, 'persons');
    let nDu = 0;
    ps.forEach((p, i) => {
      const lab = txt($, $(p).find('.c3-wrap').first()), own = ownForm(lab); if (own === 'du') nDu++;
      const e = $(p).find(`[data-c3-item="p${i}"]`)[0], w = own === 'Sie' ? sie[0] : du[0];
      if (!e || key(e) !== w || rightWords(e).join() !== w) f.push(`${P}: ${lab} is keyed ${e && key(e)}, the gate reads ${w} (${own})`);
    });
    if (nDu < 2 || nDu > 4) f.push(`${P}: ${nDu} of six persons are spoken to with du (2 to 4)`);
    f.push(...formTellFaults(P, ps.map((p) => txt($, $(p).find('.c3-wrap').first()))));
    const gs = item(/^g\d$/);
    want(lv === 2 ? 4 : 0, gs.length, 'gap sentences');
    const fs2 = new Set();
    gs.forEach((e) => {
      const name = txt($, $(e).parent().find('.l2-sent').first()).split(',')[0], own = ownAddress(name); fs2.add(own);
      const o = optsOf($, e).map((x) => $(x).attr('data-c3-opt')); const d = o.find((w) => OWN_PAIR[w]), s = d && OWN_PAIR[d];
      if (o.length !== 2 || !d || !o.includes(s)) f.push(`${P}: the options ${o.join('/')} are not a du/Sie pair`);
      else if (key(e) !== (own === 'Sie' ? s : d) || rightWords(e).join() !== key(e)) f.push(`${P}: the gap to ${name} is keyed ${key(e)}, the gate reads ${own === 'Sie' ? s : d}`);
    });
    if (lv === 2 && fs2.size !== 2) f.push(`${P}: the gap sentences all speak to one form`);
    if ((lv === 3) !== /Eine Bitte an zwei Personen/.test(titles)) f.push(`${P}: the request to two persons ${lv === 3 ? 'missing' : 'on Stufe ' + lv}`);
  }
  if (mode === 'aufbau') {
    const title = txt($, $('[data-c3-zone="titel"] .l2-big')), o = OWN_OPENINGS[title], peak = ownPeak(title);
    if (!o) f.push(`${P}: the story «${title}» is unknown to the gate`);
    else {
      const cards = $('[data-c3-zone="abschnitte"] .c3-letter').map((i, e) => ({ L: txt($, e), k: o.findIndex((x) => txt($, $(e).parent().find('.c3-text')).startsWith(x)) })).get();
      const idx = lv === 1 ? [0, peak, 5] : lv === 2 ? [0, 1, 2, 3, 4, 5] : [1, 2, 3, 4, 5];
      if (cards.map((c) => c.k).slice().sort().join() !== idx.slice().sort().join()) f.push(`${P}: the paragraphs on the page are ${cards.map((c) => c.k + 1).join(',')}`);
      if (cards.map((c) => c.k).join() === idx.join()) f.push(`${P}: the paragraphs stand in the order of the story`);
      const letterOf = (k) => (cards.find((c) => c.k === k) || {}).L;
      const slots = lv === 1 ? [[0, 0], [1, peak], [2, 5]] : lv === 2 ? idx.map((k) => [k, k]) : idx.map((k) => [k, k]);
      for (const [s, k] of slots) { const e = item(new RegExp('^k' + s + '$'))[0]; if (!e || key(e) !== letterOf(k)) f.push(`${P}: slot ${s + 1} is keyed ${e && key(e)}, the gate reads ${letterOf(k)}`); }
      if ((lv === 3) !== !!$('[data-c3-own]').length || (lv === 3 && item(/^k0$/).length)) f.push(`${P}: the own Einleitung slot ${lv === 3 ? 'missing' : 'on Stufe ' + lv}`);
    }
    const parts = $('[data-c3-part]').map((i, e) => $(e).attr('data-c3-part')).get().join();
    if (parts !== (lv === 1 ? 'Einleitung,Höhepunkt,Schluss' : 'Einleitung,Hauptteil,Höhepunkt,Schluss')) f.push(`${P}: the part names are ${parts}`);
    if ((lv === 2) !== all.includes('Male einen Stern')) f.push(`${P}: the star task ${lv === 2 ? 'missing' : 'on Stufe ' + lv}`);
    if ((lv === 3) !== /Die fehlende Einleitung/.test(titles)) f.push(`${P}: the own Einleitung page ${lv === 3 ? 'missing' : 'on Stufe ' + lv}`);
  }
  if (mode === 'schreibplan') {
    if (!OWN_REIZ.includes(txt($, $('[data-c3-reizwort] .l2-big')))) f.push(`${P}: the Reizwort is unknown to the gate`);
    want(4, $('[data-c3-corner]').length, 'corners');
    want(5, X('[data-c3-field]').length, 'plan fields');
    want(lv === 1 ? 6 : 0, X('[data-c3-pic]').length, 'choice pictures');
    if ((lv === 3) !== !!X('[data-c3-endings]').length) f.push(`${P}: the two endings ${lv === 3 ? 'missing' : 'on Stufe ' + lv}`);
    if (item(/./).length) f.push(`${P}: a closed item on a planner`);
    if (!all.includes('Wer kommt in der Geschichte vor?') || all.includes('Wer spielt mit?')) f.push(`${P}: the figures field is not «Wer kommt in der Geschichte vor?»`);
    if ((lv === 3) !== all.includes('Wie wird das Problem gelöst?')) f.push(`${P}: the solution field ${lv === 3 ? 'still asks for the ending' : 'is the Stufe 3 field'}`);
  }
  if (mode === 'spannend') {
    const ss = $('[data-c3-satz]').map((i, e) => txt($, e).replace(/^\d+ /, '')).get();
    want(8, ss.length, 'sentences in the dull text');
    if (ss.some((s) => !/^Dann /.test(s))) f.push(`${P}: a sentence of the dull text does not start with «Dann»`);
    const vs = item(/^v\d$/);
    want(lv >= 2 ? 3 : 0, vs.length, 'verb items');
    vs.forEach((e) => {
      const s = sentOf(e), c = ownVerbClass(s), fit = optsOf($, e).map((x) => $(x).attr('data-c3-opt')).filter((v) => (VERB_CLASS[c] || []).includes(v));
      if (fit.length !== 1 || key(e) !== fit[0] || rightWords(e).join() !== fit[0]) f.push(`${P}: «${s}» is keyed ${key(e)}, the gate reads ${fit.join('/') || 'nothing'}`);
    });
    if ((lv === 1) !== all.includes('Satz 1:')) f.push(`${P}: the try with sentences 1 and 2 ${lv === 1 ? 'missing' : 'on Stufe ' + lv}`);
    if (!$('[data-c3-toolbox]').length) f.push(`${P}: no toolbox`);
    if (!/Mein spannender Text/.test(titles)) f.push(`${P}: no page for the rewrite`);
    { const rep = ss.filter((x) => /, (dass|ob) /.test(x) && W_('sagte|sagten|fragte').test(x)).length, dir = ss.filter((x) => /„/.test(x)).length; if (lv === 3 ? rep < 2 || dir : rep) f.push(`${P}: ${rep} sentences in reported speech, ${dir} in direct speech on Stufe ${lv}`); }
  }
  if (mode === 'checkliste') {
    const lab = txt($, $('[data-c3-draft] .c3-label').first()), author = (/^Der Entwurf von (\p{L}+):$/u.exec(lab) || [])[1];
    const title = $('[data-c3-draft] .l2-big').length ? txt($, $('[data-c3-draft] .l2-big')) : null, text = txt($, $('[data-c3-draft] .c3-text'));
    const own = ownCheck(author, title, text);
    const rows = $('[data-c3-q]').toArray();
    want(lv === 1 ? 4 : 8, rows.length, 'checklist questions');
    rows.forEach((r, i) => {
      const q = txt($, $(r).find('.c3-wrap').first()), id2 = OWN_CHECK_Q[q], e = $(r).find(`[data-c3-item="c${i}"]`)[0];
      if (!id2) { f.push(`${P}: the question «${q}» is unknown to the gate`); return; }
      if (!e || key(e) !== own[id2] || rightWords(e).join() !== (own[id2] === 'ja' ? 'ja' : 'noch nicht')) f.push(`${P}: «${q}» for ${author} is keyed ${e && key(e)}, the gate reads ${own[id2]}`);
    });
    if (X('[data-c3-own-q]').map((i, e) => X(e).attr('data-c3-own-q')).get().join() !== rows.map((r) => $(r).attr('data-c3-q')).join()) f.push(`${P}: page 2 checks ${X('[data-c3-own-q]').length} questions, the draft ${rows.length}`);
    if ((lv === 3) !== X.root().text().includes('Mein Ziel für die nächste Fassung')) f.push(`${P}: the goal ${lv === 3 ? 'missing' : 'on Stufe ' + lv}`);
  }
  if (mode === 'schreibkonferenz') {
    const rs = item(/^r\d$/);
    want(lv < 3 ? 4 : 0, rs.length, 'feedback sentences');
    let h = 0;
    rs.forEach((e) => { const s = sentOf(e), own = ownHelps(s); if (own === 'hilft') h++; if (key(e) !== own || rightWords(e).join() !== own) f.push(`${P}: «${s}» is keyed ${key(e)}, the gate reads ${own}`); });
    if (lv < 3 && (h < 2 || h > 3)) f.push(`${P}: ${h} helpful feedbacks (2 or 3)`);
    want(5, $('[data-c3-step]').length, 'steps');
    if ((lv === 3) !== all.includes('Wortwahl:')) f.push(`${P}: word choice ${lv === 3 ? 'missing' : 'on Stufe ' + lv}`);
    if ((lv > 1) !== all.includes('zum Teil')) f.push(`${P}: «zum Teil» ${lv > 1 ? 'missing' : 'on Stufe 1'} for the author`);
    if ((lv === 3) !== all.includes('Überarbeite deinen Text mit einer anderen Stiftfarbe')) f.push(`${P}: the author's other pen colour ${lv === 3 ? 'missing' : 'on Stufe ' + lv}`);
  }
  if (mode === 'reinschrift') {
    if (lv === 1) {
      const title = txt($, $('[data-c3-zone="titel"] .l2-big')), st = OWN_REIN_START[title];
      if (!st) f.push(`${P}: the story «${title}» is unknown to the gate`);
      else {
        const ps = $('[data-c3-para]').toArray(); want(3, ps.length, 'paragraphs');
        const got = ps.map((p, i) => { const t = txt($, $(p).find('.c3-text')), own = st.findIndex((x) => t.startsWith(x)) + 1; const e = $(p).find(`[data-c3-item="p${i}"]`)[0]; if (!e || key(e) !== String(own)) f.push(`${P}: the paragraph «${t.slice(0, 30)}» is keyed ${e && key(e)}, the gate reads ${own}`); return own; });
        if (got.join() === '1,2,3') f.push(`${P}: the paragraphs stand in order`);
      }
    } else {
      if (lv === 3) { if (!$('[data-c3-model]').length || $('[data-c3-run]').length || !all.includes('deine eigene Erzählung')) f.push(`${P}: Stufe 3 does not ask for the child's own revised story (the given story only a model)`); }
      const html = $('[data-c3-run] .c3-text').html() || '';
      const S = {}; for (const m of html.replace(/&nbsp;/g, ' ').matchAll(/<sup[^>]*>(\d+)<\/sup>([^<]*)/g)) S[Number(m[1])] = cheerio.load(m[2], null, false).root().text().trim();
      const st = Object.values(OWN_REIN_START).find((x) => S[1] && S[1].startsWith(x[0]));
      if (!st && lv === 2) f.push(`${P}: the story is unknown to the gate`);
      else if (lv === 2) {
        const at = st.map((x) => Number(Object.keys(S).find((n) => S[n].startsWith(x))));
        const h = item(/^h$/)[0], s = item(/^s$/)[0];
        if (!h || key(h) !== String(at[1]) || !s || key(s) !== String(at[2])) f.push(`${P}: the breaks are keyed ${h && key(h)}, ${s && key(s)}, the gate reads ${at[1]}, ${at[2]}`);
      }
      if (lv === 3 && (item(/^[hs]$/).length || !all.includes('Meine Überschrift:'))) f.push(`${P}: Stufe 3 asks for the breaks or has no own title`);
    }
    if (!/Meine Reinschrift/.test(titles) || !X('[data-c3-margin]').length) f.push(`${P}: no sheet with a margin`);
    if (all.includes('streiche nichts durch') || (lv > 1 && !all.includes('mit einem Strich durch'))) f.push(`${P}: the rule for a slip of the pen is not the school rule`);
  }
  if (mode === 'bericht') {
    const m = NOTE_RE.exec(txt($, $('[data-c3-note] .c3-text')));
    if (!m) f.push(`${P}: the note is not read by the gate («${txt($, $('[data-c3-note] .c3-text'))}»)`);
    const N = m ? { tag: m[1], kind: m[2], helfer: m[4], lehrerin: m[5] } : {};
    want(4, $('[data-c3-panel]').length, 'pictures');
    const ws = item(/^w\d$/);
    want(lv === 1 ? 3 : 0, ws.length, 'W-questions');
    if (m) ws.forEach((e) => {
      const q = txt($, $(e).parent().find('.c3-label').first()), o = optsOf($, e).map((x) => $(x).attr('data-c3-opt')), right = o.filter((x) => ownW(q, x, N));
      if (ownW(q, o[0], N) === null) f.push(`${P}: the question «${q}» is unknown to the gate`);
      else if (right.length !== 1 || key(e) !== right[0] || rightWords(e).join() !== right[0]) f.push(`${P}: «${q}» is keyed «${key(e)}», the gate reads «${right.join(' / ')}»`);
    });
    const ls = item(/^l\d$/);
    if (lv === 1 && m) {
      const got = ls.map(key); if (got.join('|') !== ownGaps(N).join('|')) f.push(`${P}: the gaps are keyed ${got.join(', ')}, the gate reads ${ownGaps(N).join(', ')}`);
      const box = $('[data-c3-gaps] .c3-tile').map((i, e) => txt($, e)).get();
      if (box.slice().sort().join('|') !== got.slice().sort().join('|')) f.push(`${P}: the word box is not the words of the gaps`);
      if (box.join('|') === got.join('|')) f.push(`${P}: the word box stands in the order of the gaps`);
    } else if (ls.length) f.push(`${P}: gaps on Stufe ${lv}`);
    const mm = item(/^m$/)[0];
    if ((lv === 2) !== !!mm) f.push(`${P}: the words to circle ${lv === 2 ? 'missing' : 'on Stufe ' + lv}`);
    if (mm) {
      const mb = txt($, $('[data-c3-muster]'));
      const bits = optsOf($, mm).map((x) => { const w = $(x).attr('data-c3-opt'); if (!mb.includes(w)) f.push(`${P}: «${w}» is not in the report`); return OWN_WEG.includes(w) ? 1 : 0; }).join('');
      if (key(mm) !== bits) f.push(`${P}: the words to circle are keyed ${key(mm)}, the gate reads ${bits}`);
    }
    if ((lv > 1) !== /Mein Bericht/.test(titles)) f.push(`${P}: the report page ${lv > 1 ? 'missing' : 'on Stufe 1'}`);
    if (lv > 1 && !['Wie?', 'Welche Folgen?'].every((x) => $('.c3-label').toArray().some((e) => txt($, e) === x))) f.push(`${P}: the keyword fields lack «Wie?» or «Welche Folgen?»`);
    if (all.includes('Wie ging es weiter?') || all.includes('sagt keine Gefühle')) f.push(`${P}: an old wording on the page`);
    { const sol = norm(X('[data-c3-teacher]').text()); const w = (/Die W-Fragen: .*?Wie\? (.*?) – /.exec(sol) || [])[1]; if (lv === 3 && (!w || FOLGEN.test(w))) f.push(`${P}: the teacher's «Wie?» ${w ? 'carries the consequences' : 'is missing'}`); }
  }
  if (mode === 'leser') {
    want(4, $('[data-c3-event] [data-c3-pic]').length, 'pictures of the trip');
    $('[data-c3-reader]').each((i, e) => { const t = txt($, e); for (const q of B0.LESER_FRAGEN) if (!t.includes(q)) f.push(`${P}: the reader card ${$(e).attr('data-c3-reader')} lacks «${q}»`); });
    want(2, $('[data-c3-reader]').length, 'readers');
    if ((lv > 1) !== /Zwei Texte für zwei Leser/.test(titles)) f.push(`${P}: the page for the two texts ${lv > 1 ? 'missing' : 'on Stufe 1'}`);
    if ((lv === 3) !== X.root().text().includes('Warum sind deine beiden Texte verschieden?')) f.push(`${P}: why the texts differ ${lv === 3 ? 'missing' : 'on Stufe ' + lv}`);
    const name = txt($, $('[data-c3-event] .l2-big'));
    if (lv > 1 && /Zoo/.test(name) !== X.root().text().includes('in den Zoo fahrt')) f.push(`${P}: the tip for the class 3c does not name the trip «${name}»`);
    if (item(/./).length) f.push(`${P}: a closed item on a planner`);
  }
  if (mode === 'fundsache') {
    const things = $('[data-c3-thing]').map((i, e) => ({ L: txt($, $(e).find('.c3-letter')), o: drawnThing($.html($(e).find('svg'))) })).get();
    want(6, things.length, 'lost things');
    for (const k of ['rucksack', 'muetze']) want(3, things.filter((t) => t.o.kind === k).length, k + 's');
    things.forEach((t) => { if (Object.values(t.o).includes('?')) f.push(`${P}: the drawing ${t.L} is not read by the gate (${JSON.stringify(t.o)})`); });
    for (let i = 0; i < things.length; i++) for (let j = i + 1; j < things.length; j++) if (sameThing(things[i].o, things[j].o)) f.push(`${P}: the drawings ${things[i].L} and ${things[j].L} are alike`);
    const ns = item(/^n\d$/);
    want(lv === 1 ? 2 : 0, ns.length, 'notices');
    ns.forEach((e, i) => {
      const o = noticeThing(txt($, $(`[data-c3-notice="${i}"]`))), fit = things.filter((t) => sameThing(t.o, o));
      if (fit.length !== 1 || key(e) !== fit[0].L) f.push(`${P}: notice ${i + 1} is keyed ${key(e)}, the gate reads ${fit.map((t) => t.L).join('/') || 'nothing'}`);
    });
    if (/Material|aus Stoff|aus Wolle/.test(all)) f.push(`${P}: the material asked or offered (a drawing cannot show it)`);
    if (lv === 1) {
      const m3 = /Warum passt (der Rucksack|die Mütze) ([A-F]) nicht zu/.exec(all), t3 = m3 && things.find((x) => x.L === m3[2]);
      const tg = ns.length ? things.find((x) => x.L === key(ns[0])) : null;
      if (!t3 || !tg || t3.o.kind !== tg.o.kind || sameThing(t3.o, tg.o) || ['farbe', 'muster', 'stern', 'gross', 'bommel'].filter((k) => t3.o[k] !== tg.o[k]).length !== 1) f.push(`${P}: the thing asked «why does it not fit» is not like the first notice's in all but one feature`);
    }
    if (lv > 1) {
      const m2 = /Du hast (den Rucksack|die Mütze) ([A-F]) verloren/.exec(all), t = m2 && things.find((x) => x.L === m2[2]);
      if (!t || t.o.kind !== (m2[1] === 'den Rucksack' ? 'rucksack' : 'muetze')) f.push(`${P}: the lost thing named on the page is not the drawing it names`);
    }
  }
  if (mode === 'vorgang') {
    const cards = $('[data-c3-kresse]').map((i, e) => ({ L: txt($, $(e).find('.c3-letter')), id: (/data-c3-figure="kresse-(\w+)"/.exec($.html($(e).find('svg'))) || [])[1] })).get();
    want(6, cards.length, 'pictures');
    if (cards.map((c) => c.id).join() === OWN_KRESSE.join()) f.push(`${P}: the pictures stand in order`);
    OWN_KRESSE.forEach((id2, i) => { const e = item(new RegExp('^o' + i + '$'))[0], L = (cards.find((c) => c.id === id2) || {}).L; if (!e || key(e) !== L) f.push(`${P}: step ${i + 1} is keyed ${e && key(e)}, the gate reads ${L}`); });
    if (lv === 1) { const ts = $('[data-c3-zone="saetze"] .c3-tile').map((i, e) => txt($, e)).get(); if (ts.length !== 6 || OWN_KRESSE_START.some((s) => !ts.some((x) => x.startsWith(s)))) f.push(`${P}: not the six sentence bricks`); if (OWN_KRESSE_START.every((s, i) => (ts[i] || '').startsWith(s))) f.push(`${P}: the bricks stand in order`); }
    else B0.REIHENFOLGE.forEach((w) => { if (!all.includes(w)) f.push(`${P}: the order word ${w} is missing`); });
    if ((lv === 3) !== /Eine Spielanleitung/.test(titles)) f.push(`${P}: the game description ${lv === 3 ? 'missing' : 'on Stufe ' + lv}`);
  }
  if (mode === 'gesprochen') {
    const lab = txt($, $('[data-c3-zone="sprechen"] .c3-label').first()), who = lab.split(' ')[0];
    if (!(who in OWN_GIRL)) f.push(`${P}: the child ${who} is unknown to the gate`);
    const said = $('[data-c3-bubble]').map((i, e) => txt($, e)).get().join(' ');
    const wl = txt($, $('[data-c3-written] .c3-label').first());
    if (wl !== `So schreibt ${who} es in ${OWN_GIRL[who] ? 'ihren' : 'seinen'} Bericht:`) f.push(`${P}: «${wl}» does not fit ${who}`);
    const w = item(/^w$/)[0];
    if ((lv === 1) !== !!w) f.push(`${P}: the words to circle ${lv === 1 ? 'missing' : 'on Stufe ' + lv}`);
    if (w) {
      const bits = optsOf($, w).map((x) => { const x2 = $(x).attr('data-c3-opt'); if (!hasWord(said.toLowerCase(), x2.toLowerCase())) f.push(`${P}: «${x2}» is not in the bubbles`); return OWN_SPOKEN.includes(x2) ? 1 : 0; }).join('');
      if (key(w) !== bits) f.push(`${P}: the spoken words are keyed ${key(w)}, the gate reads ${bits}`);
      const q = (/aufschreibt: „(.+)“$/.exec(txt($, $('[data-c3-zone="woerter"] .l2-head').last())) || [])[1];
      if (!q || !said.includes(q)) f.push(`${P}: the sentence to rewrite is not in the bubbles`);
    } else {
      const rs = $('[data-c3-zone="umschreiben"] .c3-wrap').map((i, e) => txt($, e)).get();
      if (rs.length !== 3 || rs.some((r) => !said.includes(r))) f.push(`${P}: not three sentences of the bubbles to rewrite`);
    }
    if ((lv === 3) !== /Gesprochen oder geschrieben/.test(titles)) f.push(`${P}: the table ${lv === 3 ? 'missing' : 'on Stufe ' + lv}`);
  }
  return f;
}
/** the tells of ONE page a child could use: the right option at the same place in every item of a kind; the right
 *  option the longest in every item of a kind (single-choice items with options, two or more items of a kind) */
function pageTellFaults(P, html) {
  const f = [];
  const $ = cheerio.load(html, null, false);
  const byKind = {};
  $('[data-c3-item]').each((i, e) => {
    if ($(e).attr('data-c3-multi')) return;
    const o = $(e).find('[data-c3-opt]').toArray(); if (o.length < 2) return;
    const k = $(e).attr('data-c3-item').replace(/\d+$/, '');
    const r = o.findIndex((x) => $(x).attr('data-c3-right') === '1'); if (r < 0) return;
    const len = o.map((x) => ($(x).attr('data-c3-opt') || '').length);
    (byKind[k] = byKind[k] || []).push({ r, n: o.length, longest: len.every((l, j) => j === r || l < len[r]) });
  });
  for (const [k, its] of Object.entries(byKind)) {
    if (its.length < 2) continue;
    if (its.every((x) => x.r === its[0].r)) f.push(`${P}: the right option stands at place ${its[0].r + 1} in every item ${k} of the page`);
    if (its.every((x) => x.longest)) f.push(`${P}: the right option is the longest in every item ${k} of the page`);
  }
  return f;
}
/** the key order of a page (every item's key, in the order of the page) */
const keyOrder = (html) => { const $ = cheerio.load(html, null, false); return $('[data-c3-item]').map((i, e) => $(e).attr('data-c3-item') + '=' + $(e).attr('data-c3-key')).get().join('|'); };
/** the places of one page: kind#index -> key, the place of the right option, the bits of multi items by position */
function places(id, lv, built) {
  const $ = cheerio.load(built.html, null, false);
  const out = { keysAt: {}, firstRight: [], kinds: {} };
  $('[data-c3-item]').each((i, e) => {
    const item = $(e).attr('data-c3-item'); const k = item.replace(/\d+$/, ''); const idx = (item.match(/\d+$/) || [''])[0];
    let v = $(e).attr('data-c3-key');
    const o = $(e).find('[data-c3-opt]').toArray();
    if ($(e).attr('data-c3-multi')) { o.map((x) => $(x).attr('data-c3-right')).forEach((b, p) => { (out.keysAt[`${item}@${p}`] = out.keysAt[`${item}@${p}`] || []).push(b); (out.kinds[item + '@'] = out.kinds[item + '@'] || []).push(b); }); v = null; }
    if ((MODE[id] === 'bericht' && k === 'l') || (MODE[id] === 'nachfragen' && k === 's')) v = null; // a gap word / a summary belongs to its own text: its place says nothing (the right option's place is pooled below) // the gap words follow the report's own order (the box is shuffled)
    if (v != null && idx !== '') { (out.keysAt[`${k}#${idx}`] = out.keysAt[`${k}#${idx}`] || []).push(String(v)); (out.kinds[k] = out.kinds[k] || []).push(String(v)); }
    else if (v != null) (out.keysAt[`${k}#`] = out.keysAt[`${k}#`] || []).push(String(v));
    if (o.length > 1 && !$(e).attr('data-c3-multi')) out.firstRight.push([o.findIndex((x) => $(x).attr('data-c3-right') === '1'), o.length, k]);
  });
  return out;
}
const share = (arr, v) => arr.filter((x) => x === v).length / Math.max(1, arr.length);
/** the tells of one type x level, from the pooled places */
function tellFaults(name, T) {
  const f = [];
  for (const [at, ks] of Object.entries(T.keysAt)) {
    if (ks.length < 50) continue;
    const kind = at.includes('@') ? at.split('@')[0] + '@' : at.split('#')[0]; const pool = T.kinds[kind] || ks;
    for (const v of new Set(ks)) { const r = share(ks, v), base = share(pool, v), lim = Math.max(0.12, 3.5 * Math.sqrt(base * (1 - base) / ks.length)); if (r - base > lim) f.push(`${name}: place ${at} holds ${v} ${(r * 100).toFixed(0)} % of the time (the item kind: ${(base * 100).toFixed(0)} %)`); }
    if (!at.includes('@') && at.endsWith('#')) for (const v of new Set(ks)) if (share(ks, v) > 0.75 && new Set(ks).size > 1) f.push(`${name}: the item ${at} is ${v} ${(share(ks, v) * 100).toFixed(0)} % of the time`);
  }
  const byN = {}; T.firstRight.forEach(([i, n, k]) => { (byN[k + n] = byN[k + n] || { n, a: [] }).a.push(i); });
  for (const [g, { n, a }] of Object.entries(byN)) { if (a.length < 50) continue; for (let p = 0; p < n; p++) { const r = share(a, p); if (r > 1 / n + 0.15) f.push(`${name}: in ${g} the right option stands at place ${p + 1} of ${n} ${(r * 100).toFixed(0)} % of the time`); } }
  return f;
}
/** the copies of one level (copies 1 … COPIES, the Level Set's copies) never share one key order */
const COPIES = 5;
/** the levels whose key order follows the copy number (all five copies differ); every other level: copies 1 and 2 differ */
const ALL_COPIES = new Set(['G3-697 L1', 'G3-701 L1', 'G3-701 L2', 'G3-702 L1']);
function copyFaults(name, keys) {
  const f = [];
  if (!keys.length || keys[0] === '') return f;
  const n = ALL_COPIES.has(name) ? keys.length : Math.min(2, keys.length);
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (keys[i] === keys[j]) f.push(`${name}: copies ${i + 1} and ${j + 1} share one key order (${keys[i].slice(0, 80)})`);
  return f;
}
/** the structure of a page, to tell the levels apart */
function structure(built) {
  const $ = cheerio.load(built.html + built.extra.map((p) => p.bodyHtml).join(''), null, false);
  const z = $('[data-c3-zone]').map((i, e) => $(e).attr('data-c3-zone')).get().join(',');
  const n = {}; $('*').each((i, e) => { for (const k of Object.keys(e.attribs)) if (/^data-c3/.test(k) && !/level/.test(k)) n[k] = (n[k] || 0) + 1; });
  const heads = $('.l2-head, .l2-small').map((i, e) => norm($(e).text())).get().join('/');
  $('[class]').each((i, e) => { for (const c of e.attribs.class.split(/ +/)) n['.' + c] = (n['.' + c] || 0) + 1; });
  return z + '|' + Object.keys(n).sort().map((k) => k + n[k]).join(',') + '|' + heads + '|' + built.extra.length;
}

(async () => {
  const t0 = Date.now();
  // 1. registry
  const SE = JSON.parse(fs.readFileSync(path.join(WG, 'i18n', 'strings.en.json'), 'utf8')), SD = JSON.parse(fs.readFileSync(path.join(WG, 'i18n', 'strings.de.json'), 'utf8'));
  const LI = JSON.parse(fs.readFileSync(path.join(WG, 'i18n', 'level-instructions.json'), 'utf8'));
  ok(IDS.length === 17 || ONLY.length, `${IDS.length} types, not 17`);
  for (const id of IDS) {
    let t; try { t = loadType(id); } catch (e) { ok(false, `${id}: does not load (${e.message})`); continue; }
    ok(t.c3Mode === MODE[id], `${id}: mode ${t.c3Mode}, the gate expects ${MODE[id]}`);
    ok(JSON.stringify(t.onlyLocales) === '["de"]', `${id}: onlyLocales is ${JSON.stringify(t.onlyLocales)}`);
    let refused = false; try { t.build({ theme: null, difficulty: 2, locale: 'en', unit: null }, { rng: makeRng('en-refusal'), variant: 1, seedVariant: 1 }); } catch (e) { refused = /German only/.test(e.message); }
    ok(refused, `${id}: an English page is built`);
    for (const [S, loc] of [[SE, 'en'], [SD, 'de']]) ok(S[id] && S[id].title && S[id].title.length <= 70 && S[id].instruction, `${id}: the ${loc} title is missing or over 70 characters, or no instruction`);
    ok(!/[«»]/.test(JSON.stringify([SD[id], (LI[id] || {})])), `${id}: French quotation marks in the German strings`);
    ok(!/[«»„“]/.test(JSON.stringify([SE[id], Object.values(LI[id] || {}).map((x) => x.en)])), `${id}: German or French quotation marks in the English strings`);
    ok(!/(colour|favourite|centre|practis|organis|behaviour|neighbour)/i.test(JSON.stringify([SE[id], Object.values(LI[id] || {}).map((x) => x.en)])), `${id}: British spelling in the English strings`);
    for (const lv of ['1', '2', '3']) for (const loc of ['en', 'de']) ok(LI[id] && LI[id][lv] && LI[id][lv][loc], `${id}: no ${loc} instruction for level ${lv}`);
    ok(LI[id] && new Set(['1', '2', '3'].map((l) => LI[id][l] && LI[id][l].de)).size === 3, `${id}: two levels share an instruction`);
    for (const lv of ['1', '2', '3']) if (LI[id] && LI[id][lv]) { const x = LI[id][lv].de; const w = wordingFaults(x, `${id} L${lv} instruction`, true).concat(seiteFaults(x, childPages(buildPage(t, Number(lv), 1)), `${id} L${lv} instruction`)); if (SPACE_PUNCT.test(x)) w.push(`${id} L${lv} instruction: a space before a punctuation mark`); w.forEach((y) => ok(false, y)); if (!w.length) pass++; }
    { const w = wordingFaults((SD[id] && SD[id].title) || '', `${id} title`); w.forEach((x) => ok(false, x)); if (!w.length) pass++; }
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
      const copyKeys = [];
      for (let s = 1; s <= SEEDS; s++) {
        let b; try { b = buildPage(t, lv, s); } catch (e) { ok(false, `${id} L${lv} seed ${s}: ${e.message}`); continue; }
        built++;
        const pf = pageFaults(id, lv, b).concat(pageTellFaults(`${id} L${lv}`, b.html)); pf.slice(0, 3).forEach((x) => ok(false, `seed ${s}: ${x}`)); if (!pf.length) pass++;
        if (s <= COPIES) copyKeys.push(keyOrder(b.html));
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
      { const cf = copyFaults(`${id} L${lv}`, copyKeys); cf.forEach((x) => ok(false, x)); if (!cf.length) pass++; }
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
    const fresh = () => JSON.parse(JSON.stringify(B0));
    clean('P0 the bank', bankFaults(fresh()));
    const BP = (name, fn, re) => { const b = fresh(); fn(b); judge(name, bankFaults(b), re); };
    BP('P1 a praise keyed as a problem', (b) => { b.ANLIEGEN[0][1] = 'problem'; }, /«Elif hat mir .*» is keyed problem, the gate reads lob/);
    BP('P2 a brick that names another scene\'s thing', (b) => { b.STREIT[0].weil += ' und meinen Ball'; }, /also fits the scene mitspielen/);
    BP('P3 an off-topic contribution keyed on the topic', (b) => { b.DISKUSSION[0].beitraege[2][2] = true; }, /Aylin .* is keyed thema, the gate reads ab/);
    BP('P4 a contribution answering a child who does not speak', (b) => { b.DISKUSSION[0].beitraege[1][1] = 'Ich stimme Paula zu, weil viele Kinder in der Pause nur herumstehen.'; }, /Ben refers to Paula/);
    BP('P5 a reason on the wrong side', (b) => { b.MEINUNG[0].saetze[0][1] = 'dagegen'; }, /«Am Wochenende haben wir .*» is keyed dagegen, the gate reads dafuer/);
    BP('P6 a second right summary', (b) => { b.BEITRAEGE[0].sums[1][1] = true; }, /Ole has not one right summary/);
    BP('P7 a family member keyed Sie', (b) => { b.PERSONEN[1].form = 'Sie'; }, /mein Opa is keyed Sie, the gate reads du/);
    BP('P8 a word pair that is not du/Sie', (b) => { b.LUECKEN[0][2] = 'Ihnen'; }, /«dich» and «Ihnen» are not a du\/Sie pair/);
    BP('P9 the turning point keyed wrong', (b) => { b.GESCHICHTEN[0].peak = 2; }, /the turning point of Der verschwundene Rucksack is keyed 3, the gate reads 4/);
    BP('P10 two paragraphs that start «Plötzlich»', (b) => { b.GESCHICHTEN[1].parts[2] = 'Plötzlich ' + b.GESCHICHTEN[1].parts[2]; }, /has not one paragraph that starts «Plötzlich»/);
    BP('P11 a dull sentence without «Dann»', (b) => { b.LANGWEILIG[0].saetze[0] = 'Am Abend ging Lea mit Tom in den Keller.'; }, /does not start with «Dann»/);
    BP('P12 a verb item with two fitting verbs', (b) => { b.LANGWEILIG[0].verben[0][2][0] = 'huschte'; }, /the gate reads schlich\/huschte|the gate reads huschte\/schlich/);
    BP('P13 a checklist key the draft refutes', (b) => { b.ENTWUERFE[0].keys.rede = 'ja'; }, /«rede» of Nina is keyed ja, the gate reads nn/);
    BP('P14 an unkind feedback keyed helpful', (b) => { b.RUECKMELDUNGEN[7][1] = true; }, /«Deine Geschichte ist doof\.» is keyed hilft, the gate reads hilft nicht/);
    BP('P15 a paragraph break in the wrong place', (b) => { b.REIN[0].breaks = [3, 6]; }, /the breaks of Der Schneemann are 3, 6/);
    BP('P16 a W lure that is also right', (b) => { b.W_FRAGEN[3][3][0] = 'auf dem Schulhof'; }, /«Wo ist es passiert\?» .* has 2 right answers/);
    BP('P17 a word to circle that is not in the report', (b) => { b.STREICHEN.weg[0] = 'leider'; }, /«leider» is not in the report/);
    BP('P18 two cress steps swapped', (b) => { [b.KRESSE[0], b.KRESSE[1]] = [b.KRESSE[1], b.KRESSE[0]]; }, /the steps are nass,watte/);
    BP('P19 a spoken word keyed written', (b) => { b.SPORTFEST[0].fine.push('halt'); }, /«halt» is keyed written, the gate reads spoken/);
    BP('P20 a spoken word not in the bubbles', (b) => { b.SPORTFEST[0].spoken.push('na'); }, /the spoken word «na» is not in the bubbles/);
    BP('P21 a girl keyed a boy', (b) => { b.SPORTFEST[1].girl = false; }, /Sophie is keyed a boy/);
    BP('P22 a picture not in the library', (b) => { b.REIZWOERTER[0].figuren[0][0] = 'pets/no_such_dog'; }, /not in the library/);
    BP('P23 a black-and-white picture', (b) => { b.AUSFLUEGE[0].pics[0] = 'zoo animals bw/elephant'; }, /black-and-white|not in the library/);
    BP('P24 French quotation marks in a text', (b) => { b.ANLIEGEN[0][0] += ' «Danke»'; }, /French quotation marks/);
    BP('P25 an article that does not fit its noun', (b) => { b.AUSFLUEGE[0].fakten[0] += ' Das war ein Geschichte.'; }, /the article does not fit its noun/);
    BP('P26 a space before a punctuation mark', (b) => { b.KRESSE_MATERIAL[1] = 'Watte .'; }, /a space before a punctuation mark/);
    BP('P27 a du name in the Sie list', (b) => { b.ANREDE.sie[0] = 'Lina'; }, /Lina is listed for Sie/);
    BP('P28 a Sie request that is not the same request', (b) => { b.BITTEN[0].sie = 'Guten Tag! Können Sie mir bitte etwas leihen?'; }, /is not the same request/);
    BP('P29 a gap list that is not the report\'s', (b) => { b.LUECKENBERICHT = b.LUECKENBERICHT.replace('[Knie]', 'Knie'); }, /Lückenbericht: the gaps are/);
    BP('P30 a sign in no page font', (b) => { b.ANLIEGEN[0][0] += ' ✓'; }, /in no page font/);
    BP('P32 «Wie?» carrying the consequences', (b) => { const w = b.W_FRAGEN.find((x) => x[0] === 'Wie'); w[2] = 'Beim Fangenspielen ist {k} über eine Schultasche gestolpert, und {h} holte {l}, die ein Pflaster klebte.'; }, /«Wie\?» carries the consequences/);
    BP('P33 «plötzlich» only at the turning point', (b) => { const G = b.GESCHICHTEN[1]; G.parts = G.parts.map((pp, i) => (i === G.peak ? pp : pp.replace(/Plötzlich drängten/, 'Sofort drängten').replace(/plötzlich /g, ''))); }, /«plötzlich» in 0 paragraphs besides the turning point/);
    BP('P34 a summary of a story that starts «Du meinst also»', (b) => { b.BEITRAEGE[0].sums[0][0] = b.BEITRAEGE[0].sums[0][0].replace(/^Du hast also erzählt, dass /, 'Du meinst also, dass '); }, /a summary of Ole does not start as a summary of ferien starts/);
    BP('P35 a Sie person whose role the gate reads du', (b) => { b.PERSONEN.find((x) => /Zahnarzt/.test(x.label)).label = 'mein Freund Dr. Sommer'; }, /mein Freund Dr\. Sommer is keyed Sie, the gate reads du/);
    BP('P31 a draft whose first four answers are one', (b) => { const E = b.ENTWUERFE[0]; E.text = E.text.replace('Plötzlich reißt', 'Dann riss'); E.keys.hoeh = 'nn'; E.keys.ueber = 'nn'; E.title = null; E.keys.einl = 'nn'; E.text = E.text.replace('Am Samstag fuhren Papa und ich an den Badesee.', 'Papa und ich fuhren los.'); }, /the first four questions of Nina all have one answer/);
    judge('PW1 du and ihr mixed in a task', wordingFaults('Lies die Bitte. Kreuzt an, wen ihr so ansprecht.', 'x', true), /du and ihr mixed/);
    judge('PW2 «ein Geschichte»', wordingFaults('Das ist ein Geschichte.', 'x'), /article does not fit/);
    judge('PW3 «eine Bericht»', wordingFaults('Schreibe eine Bericht.', 'x'), /article does not fit/);
    judge('PW4 «zum Beispiel Für»', wordingFaults('Schreibe einen Tipp, zum Beispiel Für den Anfang.', 'x'), /capital after «zum Beispiel»/);
    judge('PW5 a page that does not exist', seiteFaults('Schreibe auf Seite 3 weiter.', 2, 'x'), /names Seite 3, the page has 2/);
    clean('PW0 correct German passes the wording rules', wordingFaults('Jedes Kind schreibt zuerst seine Ideen in seine Ecke. Dann einigt ihr euch in der Gruppe. Lies den Bericht. Schreibe eine Geschichte, ein Gedicht, einen Bericht, zum Beispiel für die Schülerzeitung, zum Beispiel: Plötzlich.', 'x', true));
    // page poisons: a page built clean, then spoiled
    const page = (id, lv, s) => buildPage(loadType(id), lv, s);
    const PP = (name, id, lv, fn, re, s = 3) => { const b = page(id, lv, s); clean(`PC ${name}`, pageFaults(id, lv, b)); judge(name, pageFaults(id, lv, fn(b)), re); };
    const flipKey = (item, a, b2) => (b) => ({ ...b, html: b.html.replace(new RegExp(`data-c3-item="${item}" data-c3-key="([^"]*)"`), (m, k) => `data-c3-item="${item}" data-c3-key="${k === a ? b2 : a}"`) });
    PP('PP1 a concern keyed wrong', 'G3-691', 1, flipKey('a0', 'lob', 'problem'), /is keyed (lob|problem), the gate reads/);
    PP('PP2 a weil brick keyed wrong', 'G3-692', 1, flipKey('w0', 'A', 'B'), /the weil brick of scene 1 is keyed/);
    PP('PP3 a contribution keyed wrong', 'G3-693', 1, flipKey('b0', 'thema', 'ab'), /is keyed (thema|ab), the gate reads/);
    PP('PP4 a reason keyed to the wrong side', 'G3-694', 1, flipKey('g0', 'dafuer', 'kein'), /is keyed (dafuer|kein), the gate reads/);
    PP('PP5 a summary keyed wrong', 'G3-695', 1, (b) => ({ ...b, html: b.html.replace(/data-c3-item="s0" data-c3-key="[^"]*"/, 'data-c3-item="s0" data-c3-key="Du meinst also, dass nichts passiert ist."') }), /the summary of \p{L}+ is keyed/u);
    PP('PP6 a person keyed to the other form', 'G3-696', 1, flipKey('p0', 'A', 'B'), /is keyed [AB], the gate reads [AB]/);
    PP('PP7 a gap keyed to the other form', 'G3-696', 2, (b) => ({ ...b, html: b.html.replace(/data-c3-item="g0" data-c3-key="([^"]*)"/, (m, k) => `data-c3-item="g0" data-c3-key="${{ dich: 'Sie', Sie: 'dich', dir: 'Ihnen', Ihnen: 'dir', dein: 'Ihr', Ihr: 'dein', deine: 'Ihre', Ihre: 'deine' }[k]}"`) }), /the gap to .* is keyed/);
    PP('PP8 a slot of the curve keyed wrong', 'G3-697', 2, (b) => ({ ...b, html: b.html.replace(/data-c3-item="k0" data-c3-key="([A-F])"/, (m, l) => `data-c3-item="k0" data-c3-key="${l === 'A' ? 'B' : 'A'}"`) }), /slot 1 is keyed/);
    PP('PP9 a verb keyed to a lure', 'G3-699', 2, (b) => ({ ...b, html: b.html.replace(/data-c3-item="v0" data-c3-key="[^"]*"/, 'data-c3-item="v0" data-c3-key="stampfte"') }), /is keyed stampfte, the gate reads/);
    PP('PP10 a checklist answer flipped', 'G3-700', 2, flipKey('c0', 'ja', 'nn'), /is keyed (ja|nn), the gate reads/);
    PP('PP11 a feedback keyed wrong', 'G3-701', 1, flipKey('r0', 'hilft', 'hilft nicht'), /is keyed (hilft|hilft nicht), the gate reads/);
    PP('PP12 a paragraph number keyed wrong', 'G3-702', 1, (b) => ({ ...b, html: b.html.replace(/data-c3-item="p0" data-c3-key="(\d)"/, (m, d) => `data-c3-item="p0" data-c3-key="${(Number(d) % 3) + 1}"`) }), /the paragraph .* is keyed/);
    PP('PP13 the Hauptteil break keyed wrong', 'G3-702', 2, (b) => ({ ...b, html: b.html.replace(/data-c3-item="h" data-c3-key="(\d)"/, (m, d) => `data-c3-item="h" data-c3-key="${Number(d) + 1}"`) }), /the breaks are keyed/);
    PP('PP14 a W-answer keyed to a lure', 'G3-703', 1, (b) => ({ ...b, html: b.html.replace(/data-c3-item="w0" data-c3-key="[^"]*"/, 'data-c3-item="w0" data-c3-key="in der Turnhalle"') }), /is keyed «in der Turnhalle»/);
    PP('PP15 a gap keyed wrong', 'G3-703', 1, (b) => ({ ...b, html: b.html.replace(/data-c3-item="l1" data-c3-key="[^"]*"/, 'data-c3-item="l1" data-c3-key="Turnhalle"') }), /the gaps are keyed/);
    PP('PP16 a notice keyed to the wrong thing', 'G3-705', 1, (b) => ({ ...b, html: b.html.replace(/data-c3-item="n0" data-c3-key="([A-F])"/, (m, l) => `data-c3-item="n0" data-c3-key="${l === 'A' ? 'B' : 'A'}"`) }), /notice 1 is keyed/);
    PP('PP17 a drawn colour changed so no thing fits', 'G3-705', 1, (b) => { const L = (/data-c3-item="n0" data-c3-key="([A-F])"/.exec(b.html) || [])[1]; const i = b.html.indexOf(`data-c3-thing="${L}"`); const m = /fill="(#(?!FFFFFF)[0-9A-F]{6})"/i.exec(b.html.slice(i)); const j = i + m.index; return { ...b, html: b.html.slice(0, j) + `fill="${m[1].toUpperCase() === '#D9483B' ? '#3E7CC9' : '#D9483B'}"` + b.html.slice(j + m[0].length) }; }, /notice 1 is keyed .*, the gate reads (nothing|[A-F])/);
    PP('PP18 a cress step keyed wrong', 'G3-706', 1, (b) => ({ ...b, html: b.html.replace(/data-c3-item="o0" data-c3-key="([A-F])"/, (m, l) => `data-c3-item="o0" data-c3-key="${l === 'A' ? 'B' : 'A'}"`) }), /step 1 is keyed/);
    PP('PP19 a written word keyed spoken', 'G3-707', 1, (b) => ({ ...b, html: b.html.replace(/data-c3-item="w" data-c3-multi="1" data-c3-key="(\d+)"/, (m, k) => `data-c3-item="w" data-c3-multi="1" data-c3-key="${k.replace(/0/, '1')}"`).replace(/data-c3-right="0"/, 'data-c3-right="1"') }), /the spoken words are keyed/);
    PP('PP20 a picture twice', 'G3-704', 1, (b) => { const all = [...b.html.matchAll(/data-c3-pic="([^"]+)"/g)].map((m) => m[1]); return { ...b, html: b.html.split(`data-c3-pic="${all[1]}"`).join(`data-c3-pic="${all[0]}"`) }; }, /a picture twice/);
    PP('PP21 a space before a full stop', 'G3-701', 2, (b) => ({ ...b, html: b.html.replace('Das Autorenkind liest vor.', 'Das Autorenkind liest vor <b>.</b>') }), /a space before a punctuation mark/);
    PP('PP22 French quotation marks', 'G3-698', 1, (b) => ({ ...b, html: b.html.replace('Unser Reizwort:', '«Unser Reizwort:»') }), /French quotation marks/);
    PP('PP23 a sign in no page font', 'G3-705', 2, (b) => ({ ...b, html: b.html.replace('Fundkiste der Schule', 'Fundkiste der Schule ✓') }), /in no page font/);
    PP('PP24 an item without its key', 'G3-694', 1, (b) => ({ ...b, html: b.html.replace(/data-c3-item="g1" data-c3-key="\w+"/, 'data-c3-item="g1" data-c3-key=""') }), /has no key/);
    PP('PP25 a page named that does not exist', 'G3-702', 1, (b) => ({ ...b, html: b.html.replace('Die Absätze sind durcheinander.', 'Die Absätze sind durcheinander. Lies Seite 5.') }), /the text names Seite 5/);
    PP('PP26 a dull sentence that does not start «Dann»', 'G3-699', 1, (b) => ({ ...b, html: b.html.replace(/(data-c3-satz="1"><b[^>]*>1<\/b>&nbsp;)Dann /, '$1Zuerst ') }), /does not start with «Dann»/);
    PP('PP27 the opening contribution answers someone', 'G3-693', 2, (b) => { const $ = cheerio.load(b.html, null, false); const t = $('[data-c3-zone="beitraege"] .c3-wrap').first().html(); return { ...b, html: b.html.replace(t, 'Ich stimme Mia zu, weil ' + t) }; }, /the opening contribution is not a contribution on the topic/);
    PP('PP28 the written label of the wrong gender', 'G3-707', 2, (b) => ({ ...b, html: b.html.replace(/es in (ihren|seinen) Bericht/, (m, w) => `es in ${w === 'ihren' ? 'seinen' : 'ihren'} Bericht`) }), /does not fit/);
    // per-page tells and per-copy key orders: each against its clean control
    { const b = page('G3-703', 1, 3); clean('PC PP29/PP30 a W page', pageTellFaults('x', b.html));
      const $p = cheerio.load(b.html, null, false); $p('[data-c3-item]').each((i, e) => { const r = $p(e).find('[data-c3-right="1"]').first(); if (r.length) r.parent().prepend(r); });
      judge('PP29 the right option first in every item', pageTellFaults('x', $p.html()), /stands at place 1 in every item w/);
      const $q = cheerio.load(b.html, null, false); $q('[data-c3-right="1"]').each((i, e) => { $q(e).attr('data-c3-opt', $q(e).attr('data-c3-opt') + ' – und das ganz genau so, wie es war'); });
      judge('PP30 the right option the longest in every item', pageTellFaults('x', $q.html()), /the longest in every item w/); }
    for (const [id, lv] of [['G3-697', 1], ['G3-701', 2], ['G3-702', 1]]) { const ks = [1, 2, 3, 4, 5].map((s2) => keyOrder(page(id, lv, s2).html)); clean(`PC PP31 the copies of ${id} L${lv}`, copyFaults('x', ks)); judge(`PP31 copy 2 = copy 1 (${id} L${lv})`, copyFaults('x', [ks[0], ks[0]].concat(ks.slice(2))), /copies 1 and 2 share one key order/); }
    { const b = page('G3-696', 1, 3); const $p = cheerio.load(b.html, null, false); const labs = $p('[data-c3-person]').map((i, e) => txt($p, $p(e).find('.c3-wrap').first())).get(); clean('PC PP32 the person cards of a page', formTellFaults('x', labs));
      judge('PP32 every Sie card with an article, every du card with mein', formTellFaults('x', labs.map((l) => (ownForm(l) === 'Sie' ? l.replace(/^(mein|meine) /, 'die ') : l.replace(/^(der|die|das) /, 'mein ')))), /the form of the person card tells du or Sie/); }
    // tell poisons: a pooled level made to tell, each against its clean control
    const pick = (re) => Object.keys(tells).find((n) => re.test(n));
    const tA = pick(/G3-693 L1/), tB = pick(/G3-696 L1/), tC = pick(/G3-706 L1/);
    if (tA) { clean(`PT0 the tells of ${tA}`, tellFaults(tA, tells[tA])); judge('PT1 «bleibt beim Thema» always right', tellFaults(tA, Object.assign({}, tells[tA], { firstRight: tells[tA].firstRight.map(([i, n, k]) => [0, n, k]) })), /right option stands at place 1/); }
    if (tB) { clean(`PT2 the tells of ${tB}`, tellFaults(tB, tells[tB])); const ks = JSON.parse(JSON.stringify(tells[tB].keysAt)); ks['p#0'] = ks['p#0'].map(() => 'A'); judge('PT3 the first person always A', tellFaults(tB, Object.assign({}, tells[tB], { keysAt: ks })), /place p#0 holds A/); }
    if (tC) { clean(`PT4 the tells of ${tC}`, tellFaults(tC, tells[tC])); const ks = JSON.parse(JSON.stringify(tells[tC].keysAt)); ks['o#0'] = ks['o#0'].map(() => 'C'); judge('PT5 step 1 always picture C', tellFaults(tC, Object.assign({}, tells[tC], { keysAt: ks })), /place o#0 holds C/); }
    console.log(`poisons: ${killed}/${poisons} killed`);
  }

  // 5. render
  let swept = 0;
  if (!NO_RENDER) {
    const puppeteer = require(require.resolve('puppeteer', { paths: [WG] }));
    const { renderInstance } = require(path.join(WG, 'render', 'render-instance.js'));
    const OUTD = path.join(require('os').tmpdir(), 'verify-f-de-3c');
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
            const strs = withLevelInstruction(resolveStrings(id, 'de', t), id, lv, 'de');
            const base = `${id}-L${lv}-v${v}`;
            let r; try { r = await renderInstance({ type: t, theme: null, difficulty: lv, locale: 'de', strings: strs, variant: v, page, outDir: OUTD, baseName: base }); } catch (e) { ok(false, `${base}: ${e.message}`); continue; }
            const bad = [].concat(r.qa.lints || [], r.qa.verify || []);
            ok(!bad.length, `${base}: ${bad.slice(0, 3).join(' | ')}`);
            for (const x of fs.readdirSync(OUTD).filter((n) => n.startsWith(base))) try { fs.unlinkSync(path.join(OUTD, x)); } catch (e) {}
          }
          // the layout sweep: every distinct page (and its child pages) of seeds 1..SWEEP in the rendered page
          const seenS = new Set(); const faults = [];
          for (let s = 1; s <= SWEEP; s++) {
            const b = buildPage(t, lv, s); const h = crypto.createHash('sha1').update(b.html + JSON.stringify(b.extra.map((x) => x.bodyHtml))).digest('hex'); if (seenS.has(h)) continue; seenS.add(h);
            await swap(b.html, b.extra.map((x) => x.bodyHtml));
            for (const x of await t.verify(page)) faults.push(`seed ${s}: ${x}`);
          }
          swept += seenS.size;
          ok(!faults.length, `${id} L${lv} layout sweep (${seenS.size} distinct): ${faults.slice(0, 4).join(' | ')}`);
        }
        process.stdout.write(id + ' ');
      }
      // render poisons: a page spoiled in the browser must fail its verify
      if (!NO_POISON) {
        let t, base, baseX;
        const set = async (id, lv, v) => { t = loadType(id); const strs = withLevelInstruction(resolveStrings(id, 'de', t), id, lv, 'de'); await renderInstance({ type: t, theme: null, difficulty: lv, locale: 'de', strings: strs, variant: v, page, outDir: OUTD, baseName: 'poison-' + id }); base = await page.evaluate(() => document.querySelector('main.ws-body').innerHTML); baseX = await page.evaluate(() => [...document.querySelectorAll('[data-lcs-extra-page]')].map((e) => (e.querySelector('main') || e).innerHTML)); clean(`PR0 the clean ${id} L${lv} page`, await t.verify(page)); };
        const RP = async (name, fn, re) => { await swap(base, baseX); await page.evaluate(fn); judge(name, await t.verify(page), re); };
        await set('G3-692', 1, 1);
        await RP('PR1 a picture shrunk to 20 px', () => { const im = document.querySelector('[data-c3-pic]'); im.style.width = '20px'; im.style.height = '20px'; }, /picture 20 px wide/);
        await RP('PR2 an empty band', () => { const z = document.querySelectorAll('[data-c3-zone]'); z[z.length - 1].style.marginTop = '260px'; }, /empty band|stack|below the body|under the footer/);
        await RP('PR3 a drawing out of its frame', () => { const s = document.querySelector('svg[data-c3-figure]'); s.insertAdjacentHTML('beforeend', '<rect x="0" y="0" width="900" height="20"/>'); }, /runs out of its frame/);
        await RP('PR4 an item without its key', () => { document.querySelector('[data-c3-item]').dataset.c3Key = ''; }, /no key/);
        await set('G3-694', 1, 1);
        await RP('PR5 two right options in one item', () => { document.querySelectorAll('[data-c3-item]')[0].querySelectorAll('[data-c3-opt]').forEach((o) => { o.dataset.c3Right = '1'; }); }, /not one right option/);
        await RP('PR6 a word too long for its box', () => { const s = document.querySelector('[data-c3-fit]'); s.textContent += ' Donaudampfschifffahrtsgesellschaftskapitänsmützenabzeichensammlung'; }, /does not fit its box/);
        await RP('PR7 a label cut off', () => { const s = document.querySelector('.c3-label'); s.style.whiteSpace = 'nowrap'; s.textContent += ' und noch viel mehr Worte, die nicht mehr in die Zeile passen und immer weiter gehen'; }, /runs out of its box/);
        await set('G3-699', 2, 1);
        await RP('PR8 the teacher text below 15 px', () => { document.querySelector('[data-lcs-extra-page] [data-c3-teacher]').style.fontSize = '12px'; }, /below 15 px/);
        await RP('PR9 a child page into its footer', () => { document.querySelector('[data-lcs-extra-page] [data-c3-childpage]').style.paddingTop = '900px'; }, /into its footer/);
        await set('G3-707', 1, 1);
        await RP('PR10 a chip below 30 px', () => { document.querySelector('.c3-chip').style.height = '20px'; }, /chip below 30/);
        await RP('PR11 a space before a punctuation mark after a highlight', () => { const c = document.querySelector('.c3-text'); c.innerHTML = '<b>Jonas</b> . Er erzählt.'; }, /space before/);
      }
    } finally { await browser.close(); try { fs.rmSync(OUTD, { recursive: true, force: true }); } catch (e) {} }
    console.log(`\nrender + layout sweep: ${swept} distinct pages (seeds 1..${SWEEP})`);
  }
  console.log(`\n${fails.length ? 'FAIL' : 'PASS'} — ${pass} assertions passed, ${fails.length} failed (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  for (const x of fails.slice(0, Number(process.env.GATE_SHOW || 60))) console.log('  ✗ ' + x);
  process.exit(fails.length ? 1 : 0);
})();
