/**
 * Batch DE-SU-C (German Sachunterricht Klasse 2 additions, G5c, 2026-12-17): the German texts of the English (and
 * Swedish) types made German for the Klasse-2 Sachunterricht year, and of their German-only twins (G2-910 upward)
 * (types/_shared/su-de-k-german.js germanK / germanTwin; that module reads this file for a G1/G2/G3 id that neither
 * su-de-k-german.js nor su-de-1b-german.js has). The contract is the one of su-de-k-german.js: a page text missing here
 * makes the German page refuse, never print English or Swedish. Titles and instructions live in i18n/strings.de.json and
 * level-instructions.json. The bank-driven types (curr-en tx1, tx2, tx3, tx7b) take their German bank entry from
 * su-de-2c-banks.js and the factory frames of the Vorschule batch (su-de-k-german.js: TX1F …); the dk, t1 and noso types
 * take labels collected over 300 seeds a level (lcs-stage-d/stage-f/vorschule-de/suc/work/collect.js).
 * Every page (spec.post): the teacher page's head «Für die Lehrkraft»; the box read aloud only where the level has one;
 * a page without a teacher page gets one with the answer of every closed item and what counts on the open ones.
 */
'use strict';
const path = require('path');
const K = require('./su-de-k-german.js');
const BK = require('./su-de-2c-banks.js');

const WGD = path.join(__dirname, '..', '..');
const GERMAN = {};
const TX1 = 'data/curr-en/tx1.js', TX2 = 'data/curr-en/tx2.js', TX3 = 'data/curr-en/tx3.js', TX7B = 'data/curr-en/tx7b.js';
/** the lead lines a grade-1/2 page prints (as su-de-1b-german.js) */
const G2L = {
  'Read each problem. Check the best answer.': 'Lies jede Aufgabe. Kreuze die beste Antwort an.',
  'Read each problem. Circle the best answer.': 'Lies jede Aufgabe. Kreise die beste Antwort ein.',
  'Read each one. Check the better answer.': 'Lies jede Aufgabe. Kreuze die bessere Antwort an.',
};
/** the names of the library pictures a page of this batch prints (the Vorschule PIC map has the rest) */
Object.assign(G2L, {
  milk: 'Milch', cucumber: 'Gurke', lettuce: 'Salat', grapes: 'Weintrauben', tissue: 'Taschentuch', tablet: 'Tablet', spinach: 'Spinat', yoghurt: 'Joghurt', ham: 'Schinken',
  rice: 'Reis', pasta: 'Nudeln', strawberry: 'Erdbeere',
});
/** what counts on an open part: never «there is no wrong answer» where the key expects a content (review DE-SU-B) */
const OWN = [[/^There is no wrong answer here: accept (.+)\.$/, 'Es zählt: $1.']];
/** an order part's key (review DE-SU-C row 25): the cards in their right order, then the numbers as the boxes read them
 * («Nahrungskette: 1 Das Gras … 2 … 3 … (in den Kästchen von oben nach unten: 3, 1, 2)»), not the bare numbers after the
 * task line; one rule per list of the banks (a head names one list of its type) */
const reEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const ORDER_KEYS = [];
for (const grp of Object.values(BK)) for (const e of Object.values(grp)) if (e && typeof e === 'object') for (const p of Object.values(e)) if (p && Array.isArray(p.lists)) for (const L of p.lists) if (L.steps) ORDER_KEYS.push(L);
const ORDER = ORDER_KEYS.map((L) => [new RegExp(reEsc(L.head) + ':? ((?:\\d+, )+\\d+) \\(top to bottom\\)', 'g'),
  (m, nums) => `${L.what ? L.what + ':' : L.head} ${L.steps.map((s, i) => `${i + 1} ${s}`).join(' ')} (in den Kästchen von oben nach unten: ${nums})`]);
const ORDER_ALLOW = ['in den Kästchen von oben nach unten'];
const frame = (F, more = {}) => ({ ...F, labels: { ...F.labels, ...G2L, ...(more.labels || {}) }, rules: [...OWN, ...ORDER, ...(more.rules || []), ...F.rules], allow: [...(F.allow || []), ...ORDER_ALLOW, ...(more.allow || [])] });
const F1 = frame(K.TX1F), F3 = frame(K.TX3F), F7 = frame(K.TX7F);
/** curr-en-tx2: the map, the tally of a class vote, the timeline and the Venn diagram (the questions the factory writes) */
const F2 = frame(K.TX2F, {
  labels: {
    'Map key': 'Legende', 'Where does the route start?': 'Wo beginnt der Weg?', 'Where does the route end?': 'Wo endet der Weg?', 'Which place does the route go past on the way?': 'An welchem Ort führt der Weg vorbei?',
    Choice: 'Vorschlag', 'Votes (tally marks)': 'Stimmen (Strichliste)', VOTE: 'WAHL', 'Read the tally marks. Circle the right answer.': 'Lies die Strichliste. Kreise die richtige Antwort ein.',
    'Which choice got the most votes?': 'Welcher Vorschlag hat die meisten Stimmen bekommen?', 'Which choice got the fewest votes?': 'Welcher Vorschlag hat die wenigsten Stimmen bekommen?',
    'How many children voted in all?': 'Wie viele Kinder haben insgesamt abgestimmt?', yes: 'ja', no: 'nein',
    'Use the timeline. Circle the right answer.': 'Lies die Zeitleiste. Kreise die richtige Antwort ein.', 'Use the timeline. Check the right answer.': 'Lies die Zeitleiste. Kreuze die richtige Antwort an.',
    both: 'beide',
  },
  rules: [
    [/^How many votes did “(.+)” get\?$/, 'Wie viele Stimmen hat „$1“ bekommen?'],
    [/^How many more votes did “(.+)” get than “(.+)”\?$/, 'Wie viele Stimmen mehr hat „$1“ bekommen als „$2“?'],
    [/^Did “(.+)” get more than half of all the votes\?$/, 'Hat „$1“ mehr als die Hälfte aller Stimmen bekommen?'],
    [/^Which came first: “(.+)” or “(.+)”\?$/, 'Was war zuerst: „$1“ oder „$2“?'],
    [/^Which came later: “(.+)” or “(.+)”\?$/, 'Was war später: „$1“ oder „$2“?'],
    [/^In what year did this happen: “(.+)”\?$/, 'In welchem Jahr war das: „$1“?'],
    [/^How many years after “(.+)” did this happen: “(.+)”\?$/, 'Wie viele Jahre nach „$1“ war das: „$2“?'],
    [/\b(\d+) years\b/g, '$1 Jahre'],
  ],
  allow: ['Wie viele Stimmen hat bekommen mehr als die Hälfte aller Was war zuerst später oder In welchem Jahr das nach Jahre'],
});

/* ================================================================ curr-en tx1 */
Object.assign(GERMAN, {
  'G2-800': K.banked(TX1, BK.TX1['G2-800'], F1, 'How Germs Spread and How Vaccines Help', 'Wie Keime sich verbreiten und wie Impfen hilft'),
  'G2-802': K.banked(TX1, BK.TX1['G2-802'], F1, 'Ticks and Mosquitoes: Signs of Illness After a Bite', 'Zeckenstich: absuchen und Bescheid sagen'),
  'G1-831': K.banked(TX1, BK.TX1['G1-831'], F1, 'What Foods Give Us: Vitamins and Minerals', 'Vitamine und Mineralstoffe'),
  'G2-803': K.banked(TX1, BK.TX1['G2-803'], F1, 'Food Groups: Nutrients and the Healthier Choice', 'Die gesündere Wahl treffen'),
  'G1-834': K.banked(TX1, BK.TX1['G1-834'], F1, 'Common Food Allergies: Know Them, Respect Friends', 'Allergien kennen, Freunde schützen'),
  'G2-808': K.banked(TX1, BK.TX1['G2-808'], F1, 'Thoughts, Feelings and Saying What I Need', 'Ich-Botschaften: sagen, was ich brauche'),
  'G2-809': K.banked(TX1, BK.TX1['G2-809'], F1, 'Reading Feelings: Face, Body and Words', 'Gefühle erkennen: Gesicht, Körper, Worte'),
  'G2-810': K.banked(TX1, BK.TX1['G2-810'], F1, 'Good Friends and Fixing a Friendship', 'Gute Freunde und Streit wieder gutmachen'),
  'G2-817': K.banked(TX1, BK.TX1['G2-817'], F1, 'Bullying: Its Harm, and Reporting or Tattling', 'Petzen oder Hilfe holen?'),
  'G2-813': K.banked(TX1, BK.TX1['G2-813'], F1, 'Strangers and Unsafe Situations', 'Fremde und unsichere Situationen'),
  'G2-816': K.banked(TX1, BK.TX1['G2-816'], F1, 'Online Safety: Unsafe Requests and Asking an Adult', 'Online: komische Anfragen und Erwachsene fragen'),
});

GERMAN['G2-913'] = K.banked(TX1, BK.TX1['G2-913'], F1, 'How Big Is a Portion? The Hand as a Measure (German)', 'Wie groß ist eine Portion? Die Hand als Maß');

/* ================================================================ curr-en tx2 */
Object.assign(GERMAN, {
  'G2-910': K.banked(TX2, BK.TX2['G2-910'], F2, 'How Families Celebrate New Year’s Eve (German)', 'Wie Familien Silvester feiern'),
  'G1-846': K.banked(TX2, BK.TX2['G1-846'], F2, 'How Families Meet Their Needs', 'Was eine Familie zum Leben braucht'),
  'G2-826': K.banked(TX2, BK.TX2['G2-826'], F2, 'A Class Vote in Tally Marks', 'Abstimmen mit Strichliste'),
  'G2-835': K.banked(TX2, BK.TX2['G2-835'], F2, 'Producers and Consumers', 'Wer stellt her, wer kauft?'),
  'G2-911': K.banked(TX2, BK.TX2['G2-911'], F2, 'Past, Present and Future (German)', 'Früher, heute und morgen'),
  'G2-912': K.banked(TX2, BK.TX2['G2-912'], F2, 'Read and Make a Timeline (German)', 'Eine Zeitleiste lesen und anlegen'),
  'G2-833': K.banked(TX2, BK.TX2['G2-833'], F2, 'A Map With a Key and a Route', 'Eine Karte mit Legende und Weg'),
  'G2-830': K.banked(TX2, BK.TX2['G2-830'], F2, 'Technology Then and Now', 'Technik früher und heute'),
});

/* ================================================================ curr-en tx3 */
Object.assign(GERMAN, {
  'G2-856': K.banked(TX3, BK.TX3['G2-856'], F3, 'Build a Food Chain', 'Pflanze, Schnecke, Amsel: eine Nahrungskette'),
  'G2-858': K.banked(TX3, BK.TX3['G2-858'], F3, 'Pushes That Change Shape and Motion', 'Drücken und Stoßen: Form und Bewegung ändern'),
  'G2-850': K.banked(TX3, BK.TX3['G2-850'], F3, 'Safe Material Tests', 'Materialien sicher testen'),
  'G1-873': K.banked(TX3, BK.TX3['G1-873'], F3, 'Heat in Everyday Life', 'Wärme im Alltag'),
});

/* ================================================================ curr-en tx7b (the twin in euros: the factory writes «$») */
const EURO = [
  [/^(.+): \$(\d+)$/, '$1: $2 €'],
  [/\(\$(\d+) \+ \$(\d+) = \$(\d+), the family has \$(\d+)\)/g, '($1 € + $2 € = $3 €, die Familie hat $4 €)'],
  [/^The family has \$(\d+)\. Which two can they buy\?$/, 'Die Familie hat $1 €. Welche zwei Dinge kann sie kaufen?'],
  [/ and /g, ' und '],
];
Object.assign(GERMAN, {
  'G2-885': K.banked(TX7B, BK.TX7B['G2-885'], F7, 'Reduce, Reuse, Recycle, and Replant', 'Vermeiden, wiederverwenden, recyceln'),
  'G2-914': K.banked(TX7B, BK.TX7B['G2-914'], F7, 'Choices When We Buy (German)', 'Gut überlegt kaufen', { rules: EURO, allow: ['die Familie hat und € Welche zwei Dinge kann sie kaufen'] }),
});

/* ================================================================ the dk / noso pages (data/sach/su-de-2c-dk.js) */
const DK = require('./su-de-2c-dk.js');
Object.assign(GERMAN, DK.GERMAN_DK);

/* ================================================================ every page of the batch (spec.post) */
const KIT = require(path.join(WGD, 'types', '_shared', 'lit-de-3c-kit.js'));
const titleOf = (id) => { const s = require(path.join(WGD, 'i18n', 'strings.de.json'))[id]; if (!s || !s.title) throw new Error('su-de-2c-german: no German title for ' + id); return s.title; };
const keyText = (pairs) => pairs.map(([a, b], i) => `${i + 1}. ${a}${/[.?!“]$/.test(a) ? ' –' : ':'} ${b}`).join('; ') + '.';
/** one more part at the end of the page's own teacher page (same markup as KIT.teacherPage) */
const addPart = (de, part) => {
  const inner = KIT.teacherPage('x', [part]).bodyHtml.replace(/^<div[^>]*>/, '').replace(/<\/div>$/, '');
  let done = false;
  de.extraPages = (de.extraPages || []).map((p) => { if (done || !/data-c3-teacherpage/.test(p.bodyHtml)) return p; done = true; return { ...p, bodyHtml: p.bodyHtml.replace(/<\/div>$/, inner + '</div>') }; });
  if (!done) throw new Error('su-de-2c-german: no teacher page to add to');
  return de;
};
const addPage = (de, id, parts) => { de.extraPages = [...(de.extraPages || []), KIT.teacherPage(titleOf(id), parts.filter((x) => x && x.text))]; return de; };
const HOW = /(data-c3-teacherlabel="1">So wird das Blatt genutzt<\/div><div [^>]*data-c3-teacher="1"[^>]*>)([^<]*)(<\/div>)/;
const how = (de, fn) => { de.extraPages = (de.extraPages || []).map((p) => ({ ...p, bodyHtml: p.bodyHtml.replace(HOW, (m, a, t, b) => a + fn(t) + b) })); return de; };
function common(de, lv, spec) {
  de.extraPages = (de.extraPages || []).map((p) => ({ ...p, title: p.title && p.title.replace(/^Für die Erwachsenen: /, 'Für die Lehrkraft: '), bodyHtml: p.bodyHtml.replace(/Hinweis für die Erwachsenen/g, 'Hinweis für die Lehrkraft') }));
  if (spec.bank) {
    const box = /data-tx-part="learn"/.test(de.bodyHtml);
    how(de, (t) => {
      let x = box ? t : t.replace(/ ?Lesen Sie den Kasten vor\.(?= |$)/g, '').trim();
      if (box && lv === 1 && !/Kasten vor/.test(x)) x = 'Lesen Sie den Kasten vor. ' + x;
      return x;
    });
  }
  return de;
}
/** the teacher page of a type that has none in its source language: (de, lv, source build) → parts */
const LOESUNG = Object.assign({}, DK.LOESUNG_DK);
const finish = () => {
  for (const [id, spec] of Object.entries(GERMAN)) {
    if (spec._post) continue;
    const own = spec.post;
    spec._post = true;
    spec.post = (de, lv, out) => {
      de = common(de, lv, spec);
      if (LOESUNG[id]) addPage(de, id, LOESUNG[id](de, lv, out));
      const own2 = DK.OWN_DK[id] && DK.OWN_DK[id](de, lv);
      if (own2) addPart(de, { label: 'Der eigene Teil des Kindes', text: own2 });
      return own ? own(de, lv, out) : de;
    };
  }
};
finish();

module.exports = { GERMAN, LOESUNG, keyText };
