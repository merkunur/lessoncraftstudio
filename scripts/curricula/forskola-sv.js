/**
 * The Swedish PRESCHOOL band (sv-c1, 2026-12-21): Lpfö 18, the Läroplan för förskolan, read into the Swedish registry
 * beside Lgr22. Used by build-sv.js.
 *
 *   lpfo18-forskolan        Läroplan för förskolan, Lpfö 18: annex to the regulation SKOLFS 2018:50 in its latest wording
 *                           (changed by SKOLFS 2025:23 from 1 July 2025 and by SKOLFS 2025:354 from 1 August 2025; on
 *                           2026-12-21 Skolverket's service and its register both give 2025:354 as the last change, so
 *                           this is the text of the school year 2026-2027)
 *   lpfo18-forskolan-arts   its goal for the aesthetic forms of expression: listed, not owed
 *   lpfo18-forskolan-pe     its two sentences on movement: listed, not owed
 *
 * SOURCES. The wording is read from Skolverket's open-data service (the Syllabus API, curriculum FÖ2011, the same
 * service that gives Lgr22), and every line is found again, whole, in the regulation as it was printed: SKOLFS 2025:23
 * (the whole curriculum in its new wording) or SKOLFS 2025:354 (its first section, the only one that one changed).
 * NOT used as a check: the register's consolidated PDF ("Senaste lydelse av SKOLFS 2018:50"). Read on 2026-12-21 it still
 * asks for "adekvat digital kompetens", the words SKOLFS 2025:23 took out, and has a slip of the pen in the goal on
 * letters ("kan används"); the service and the printed regulation agree with each other in both places.
 *
 * GRADE. The curriculum sets one set of goals for all children of the förskola (ages 1-5) and none per age: every goal
 * has grade "P". The year before årskurs 1 is the förskoleklass, a school form of its own under Lgr22
 * (lgr22-forskoleklass, band F): Lpfö 18 has no goals for it, and none for under-threes alone.
 *
 * WHICH LINES ARE OBJECTIVES (what the curriculum states for the CHILD):
 *  1. Chapter 2: every item of the three lists "Mål: Förskolan ska ge varje barn förutsättningar att utveckla" (2.1, 2.2
 *     and 2.3; the other sections of chapter 2 have no "Mål"), all of them, in the order of the text.
 *  2. The prose of chapter 1 and the opening of 2.3: the sentences that name something the child is to meet, learn or
 *     experience which no goal of chapter 2 says (its rights; the national minorities; being read to; the cultural
 *     heritage; technology in daily life; care for nature; being out in nature; movement; what keeps one well; making
 *     progress; trying ideas out; what democracy is). They are listed below by their first words, each read whole.
 * Left out: every "Riktlinjer" (what förskollärare, arbetslaget and rektor shall do, also where a guideline names the
 * children, e.g. "lära känna sin närmiljö"); the sentences of chapter 1 about staff, rooms, care, support and play
 * time; and the sentences of chapter 1 that a goal of chapter 2 repeats (empathy, questions of life, the value of
 * diversity, spoken language and play with words, mathematics for everyday problems, the forms of expression, making
 * things, choices for a sustainable development, curiosity, working alone and together).
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { ROOT, sha256, fetchRaw, pdfText, flat } = require('./lib.js');
const REG = 'sv';
const ACCESSED = '2026-12-21';
const KEY = 'lpfo18-forskolan';
const API = 'https://api.skolverket.se/syllabus/v1/curriculums/F%C3%962011';
const REGISTER = 'https://skolfs.skolverket.se/api/document/ANDRINGSFORFATTNING/';
const PDFS = [
  { no: '2025:23', file: 'skolfs-2025-23.pdf', inForce: 'Förordningen träder i kraft den 1 juli 2025' },
  { no: '2025:354', file: 'skolfs-2025-354.pdf', inForce: 'Förordningen träder i kraft den 1 augusti 2025' },
];
const EDITION = '2025:354';
const GOALS = 'Förskolan ska ge varje barn förutsättningar att utveckla';
const SUBJECT = { '': 'preschool', arts: 'arts', pe: 'pe' };
const keyOf = (part) => (part ? KEY + '-' + part : KEY);

// [number, heading, items of its list "Mål" (0 = the section has none), { number of a list item: its part },
//  the prose sentences: first words, or [first words, part]]
// Chapter 2 is numbered by the curriculum. Chapter 1 is not: 1.1 … are the places of its headings, those inside
// "Förskolans uppdrag" (Helhetssyn is 1.5) counted on.
const SECTIONS = [
  ['1.1', 'Grundläggande värden', 0, {}, ['Utbildningen ska därför utgå från vad som bedöms']],
  ['1.2', 'Förståelse och medmänsklighet', 0, {}, ['Utbildningen i förskolan ska lägga grunden för barnens förståelse för olika språk']],
  ['1.7', 'Språk, kommunikation och skapande', 0, {}, ['De ska få lyssna till högläsning', 'I förskolans uppdrag ingår att överföra', 'Utbildningen ska också ge barnen förutsättningar att utveckla en förståelse för den teknikutveckling']],
  ['1.8', 'Hållbar utveckling samt hälsa och välbefinnande', 0, {}, ['Utbildningen ska ge barnen möjlighet att tillägna sig ett ekologiskt', ['Barnen ska få förutsättningar att utveckla sin motorik', 'pe'], 'De ska även regelbundet få vistas', ['Utbildningen ska ge barnen möjlighet att uppleva rörelseglädje', 'pe'], 'När fysisk aktivitet, näringsriktiga måltider']],
  ['1.9', 'Omsorg, utveckling och lärande', 0, {}, ['Alla barn ska få uppleva den tillfredsställelse', 'Utbildningen ska uppmuntra och utmana barnen att pröva']],
  ['2.1', 'Normer och värden', 5, {}, []],
  ['2.2', 'Omsorg, utveckling och lärande', 25, { 9: 'arts' }, []],
  ['2.3', 'Barns delaktighet och inflytande', 3, {}, ['Utbildningen i förskolan ska lägga grunden för att barnen ska förstå vad demokrati']],
];

const plainOf = (h) => h.replace(/<[^>]+>/g, ' ').replace(/&shy;|\u00ad/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#(\d+);/g, (m, c) => String.fromCharCode(Number(c))).replace(/\s+/g, ' ').trim();
/** the end of the sentence that begins at `from` */
function sentenceEnd(t, from) { const m = /[.!?](?=\s+[A-ZÅÄÖ]|$)/.exec(t.slice(from)); return m ? from + m.index + 1 : t.length; }

/** the two chapters → [{ chapter, title, lists: [{ under, intro, items }], paras }], one entry for each heading of the text */
function sectionsOf(html, chapter) {
  const out = [];
  let cur = null, under = '', intro = '';
  for (const m of html.matchAll(/<h3>([\s\S]*?)<\/h3>|<p>([\s\S]*?)<\/p>|<ul>([\s\S]*?)<\/ul>/g)) {
    if (m[1] !== undefined) {
      const t = plainOf(m[1]);
      if (t === 'Mål' || t === 'Riktlinjer') { under = t; continue; }
      cur = { chapter, title: t.replace(/^\d\.\d\s+/, ''), no: (/^(\d\.\d)\s/.exec(t) || [])[1], lists: [], paras: [] };
      out.push(cur); under = '';
    } else if (m[2] !== undefined) {
      // inside "Förskolans uppdrag" the headings are paragraphs in italics
      const em = /^\s*<em>([\s\S]*?)<\/em>\s*$/.exec(m[2]);
      if (em) { cur = { chapter, title: plainOf(em[1]), lists: [], paras: [] }; out.push(cur); under = ''; continue; }
      intro = plainOf(m[2]);
      if (cur && !under) cur.paras.push(intro);
    } else if (cur) cur.lists.push({ under, intro, items: [...m[3].matchAll(/<li>([\s\S]*?)<\/li>/g)].map((x) => plainOf(x[1])) });
  }
  return out;
}

async function lpfo(problems) {
  const P = (m) => problems.push(KEY + ': ' + m);
  const buf = await fetchRaw(REG, 'FO2011.json', API);
  const cur = JSON.parse(buf.toString('utf8')).curriculum;
  if (cur.skolfsAndring !== EDITION) P('the service gives another last change than SKOLFS ' + EDITION + ' (' + cur.skolfsAndring + '): read the new edition');
  const printed = [];
  for (const d of PDFS) {
    d.bytes = await fetchRaw(REG, d.file, REGISTER + d.no + '/pdf');
    // without the running heads and page numbers, which stand inside a sentence at a page break
    const plain = pdfText(REG, d.file).replace(/\f/g, '\n').split('\n').filter((l) => !/^\s*(\d{1,2}|SKOLFS 2025:\d+)\s*$/.test(l)).join('\n');
    const pf = flat(plain);
    if (!pf.includes(flat('om ändring i förordningen (SKOLFS 2018:50) om läroplan för förskolan')) || !pf.includes(flat(d.inForce))) P('the PDF of SKOLFS ' + d.no + ' is not the regulation that changes 2018:50');
    printed.push(pf);
  }
  const texts = cur.sections.slice().sort((a, b) => a.sortOrder - b.sortOrder);
  if (texts.length !== 2) P('the service gives ' + texts.length + ' chapters instead of two');
  const all = texts.flatMap((s, i) => sectionsOf(s.content, i + 1));
  const lists = all.flatMap((s) => s.lists.filter((l) => l.under === 'Mål'));
  if (lists.length !== SECTIONS.filter((s) => s[2]).length) P('the text holds ' + lists.length + ' lists of goals');
  // a goal cannot hide outside the headings "Mål": the sentence that opens the lists stands nowhere else before a list
  if (all.some((s) => s.lists.some((l) => l.under !== 'Mål' && l.intro === GOALS))) P('a list of goals stands outside a heading "Mål"');
  const nodes = [];
  let goals = 0, prose = 0;
  for (const [no, title, count, parts, starts] of SECTIONS) {
    const at = all.filter((s) => s.title === title && String(s.chapter) === no[0]);
    if (at.length !== 1) { P(no + ': the heading "' + title + '" stands ' + at.length + ' times in its chapter'); continue; }
    const s = at[0];
    if (s.no ? s.no !== no : all.filter((x) => x.chapter === 1 && x.title !== 'Förskolans uppdrag').indexOf(s) + 1 !== Number(no.slice(2))) P(no + ': "' + title + '" has another number or place in the text');
    const area = { id: 'LPFO.' + no, f: KEY, kind: 'area', grade: 'P', text: title };
    nodes.push(area);
    let n = 0;
    const add = (text, part) => {
      if (!printed.some((pf) => pf.includes(flat(text)))) P(no + ': "' + text.slice(0, 60) + '…" is not in the printed regulation');
      nodes.push({ id: area.id + '.' + (++n), f: keyOf(part), kind: 'standard', grade: 'P', parent: area.id, text });
    };
    const list = s.lists.filter((l) => l.under === 'Mål');
    if (list.length !== (count ? 1 : 0)) P(no + ': ' + list.length + ' lists of goals');
    if (count && list.length) {
      if (list[0].intro !== GOALS) P(no + ': the list of goals opens with "' + list[0].intro.slice(0, 60) + '"');
      if (list[0].items.length !== count) P(no + ': the list holds ' + list[0].items.length + ' goals, not ' + count);
      list[0].items.forEach((t, i) => { add(t.replace(/,(\s+och)?$|\.$/, ''), parts[i + 1] || ''); goals++; });
    }
    for (const x of starts) {
      const [words, part] = Array.isArray(x) ? x : [x, ''];
      const hit = s.paras.filter((p) => p.includes(words));
      if (hit.length !== 1 || hit[0].split(words).length !== 2) { P(no + ': the sentence "' + words + '…" stands in ' + hit.length + ' paragraphs'); continue; }
      const from = hit[0].indexOf(words);
      const t = hit[0].slice(from, sentenceEnd(hit[0], from)).trim();
      if (!/[.!?]$/.test(t) || t.length < 40) P(no + ': the sentence "' + words + '…" does not end as a sentence');
      add(t, part); prose++;
    }
  }
  const common = { short: 'Lpfö 18', title: 'Läroplan för förskolan, Lpfö 18', publisher: 'Skolverket (fastställd av regeringen som förordning)', year: '2018',
    officialDocument: REGISTER + PDFS[0].no + '/pdf', readFrom: API, accessed: ACCESSED, sha256: sha256(buf),
    version: 'SKOLFS 2018:50 as given its present wording by SKOLFS 2025:23 (in force from 2025-07-01) and last changed by SKOLFS ' + cur.skolfsAndring + '; version ' + cur.version + ' of the service, in force from ' + cur.startDate,
    band: 'one set of goals for all children of the förskola, ages 1-5 (none per age): grade P; the förskoleklass has its own content in Lgr22',
    ids: 'the numbers 2.1, 2.2 and 2.3 are the curriculum\'s own; the numbers of the headings of chapter 1 (their place) and of the goals inside a section are this registry\'s',
    objectives: 'every item of the three lists "Förskolan ska ge varje barn förutsättningar att utveckla" of chapter 2, and the sentences of chapter 1 and of the opening of 2.3 that name something the child is to meet, learn or experience which no goal of chapter 2 says; the guidelines for the staff ("Riktlinjer") are not objectives',
    citation: 'Läroplan för förskolan, Lpfö 18 (SKOLFS 2018:50, ändrad genom SKOLFS ' + cur.skolfsAndring + '). Skolverket.',
    checkedAgainstPdf: goals + ' goals (all items of the three lists) and ' + prose + ' sentences read from the service; each found again whole in the printed regulation (SKOLFS 2025:23 and 2025:354, PDF)' };
  const frameworks = ['', 'arts', 'pe'].map((s) => Object.assign({ key: keyOf(s) }, common, { subject: SUBJECT[s],
    part: s === 'arts' ? 'the goal of 2.2 for bild, form, drama, rörelse, sång, musik och dans: listed, not owed' : s === 'pe' ? 'the sentences of chapter 1 on motor skills and the joy of movement: listed, not owed' : 'every other goal' }));
  return { frameworks, nodes };
}

/**
 * The authored crosswalk of the preschool band (frontend/content/curricula/sv/crosswalk-preschool-authored.json, written
 * point by point from the curriculum's text) → rows added after the point's earlier rows. A row names an objective of
 * Lpfö 18, `teaches` or `prepares`; each point says why in one line. A point without a counterpart in Lgr22 keeps that
 * reason as `noneSchool`.
 */
function addRows(rows, nodes, problems) {
  const file = 'crosswalk-preschool-authored.json', keys = Object.keys(SUBJECT).map(keyOf);
  const count = { points: 0, rows: 0, teaches: 0, prepares: 0 };
  const f = path.join(ROOT, REG, file);
  if (!rows || !fs.existsSync(f)) return count;
  const byId = new Map(nodes.map((n) => [n.id, n]));
  for (const [pid, a] of Object.entries(JSON.parse(fs.readFileSync(f, 'utf8')).points || {})) {
    const W = file + ': ' + pid;
    if (!rows[pid]) { problems.push(W + ' is not a teaching point'); continue; }
    if (typeof a.why !== 'string' || a.why.trim().length < 30) problems.push(W + ' has no one-line `why`');
    if (!(a.rows || []).length) { problems.push(W + ' has no row'); continue; }
    const add = [];
    for (const r of a.rows) {
      const n = byId.get(r.id);
      if (!n || !keys.includes(n.f) || n.kind !== 'standard') { problems.push(W + ' names ' + r.id + ', which is not an objective of ' + keys.join(', ')); continue; }
      if (!['teaches', 'prepares'].includes(r.rel)) problems.push(W + ' → ' + r.id + ' has the relation "' + r.rel + '"');
      if (add.some((x) => x.id === r.id)) problems.push(W + ' names ' + r.id + ' twice');
      add.push({ id: r.id, rel: r.rel, grade: n.grade });
      count[r.rel]++;
    }
    const e = rows[pid];
    if (e.none) rows[pid] = { rows: add, by: e.by, noneSchool: e.none };
    else e.rows = e.rows.concat(add);
    count.points++; count.rows += add.length;
  }
  return count;
}

module.exports = { lpfo, addRows, KEYS: Object.keys(SUBJECT).map(keyOf), ACCESSED };
