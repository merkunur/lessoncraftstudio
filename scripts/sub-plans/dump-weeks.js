#!/usr/bin/env node
/**
 * The review dump of the week days (Part 5.4), for ONE reviewer (a US K-3 teacher, and a guest teacher who has only
 * these pages): per week day its blocks (kind, minutes, teaching point, page, printed title, instruction); then once
 * per teaching point the guest teacher's script: each of say / first / stuck once per distinct text, with the
 * worksheet types and pages that get it (a type's own sentences, or one page's picture words). Plain text.
 *
 *   node scripts/sub-plans/dump-weeks.js --loc=en|de|sv|fr|nl|no|fi --out=<file>
 *   --all: also the lessons of the beginning, the middle and the end of the year (nl, 2026-12-22: a review missed them)
 *   (de, Stage F-5: the German week lessons, one Mathe and one Deutsch per week; headed by the guest teacher pages' own
 *   strings, the overview and the class form, which every lesson shares)
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..');
const arg = (k, d) => { const a = process.argv.find((x) => x.startsWith('--' + k + '=')); return a ? a.split('=').slice(1).join('=') : d; };
const loc = arg('loc', 'en');
const out = arg('out', path.join(REPO, 'out', 'sub-plans', 'weeks-dump.txt'));
// --subjects=science,social: the lessons of these subjects only
const SUBJECTS = arg('subjects', '').split(',').filter(Boolean);
const S = path.join(REPO, 'frontend', 'content', 'sub-plans');
const packs = JSON.parse(fs.readFileSync(arg('packs', path.join(S, 'packs.' + loc + '.json')), 'utf8')).packs.filter((p) => (p.week || (process.argv.includes('--all') && p.grade !== 'P')) && (!SUBJECTS.length || SUBJECTS.includes(p.subject)));
const ui = JSON.parse(fs.readFileSync(path.join(S, 'ui.' + loc + '.json'), 'utf8'));
// what the reviewer reads as the names of the school years and subjects, per language (a language whose packs are lessons)
const NAMES = {
  fr: { grade: { K: 'Grande section', 1: 'CP', 2: 'CE1', 3: 'CE2' }, subject: { math: 'Mathématiques', literacy: 'Français', science: 'Questionner le monde', social: 'Questionner le monde: le temps et l’espace' }, head: 'FRENCH WEEK LESSONS (séances de remplacement, one Mathématiques and one Français per school week)' },
  nl: { grade: { K: 'Groep 2', 1: 'Groep 3', 2: 'Groep 4', 3: 'Groep 5' }, subject: { math: 'Rekenen', literacy: 'Taal', science: 'Natuur en techniek', social: 'Mens en samenleving' }, head: 'DUTCH WEEK LESSONS (invallessen, one Rekenen and one Taal per school week)' },
  no: { grade: { K: 'Skolestart', 1: '1. trinn', 2: '2. trinn', 3: '3. trinn' }, subject: { math: 'Matematikk', literacy: 'Norsk', science: 'Naturfag', social: 'Samfunnsfag' }, head: 'NORWEGIAN WEEK LESSONS (vikartimer, one Matematikk and one Norsk per school week)' },
  fi: { grade: { K: 'Esiopetus', 1: '1. luokka', 2: '2. luokka', 3: '3. luokka' }, subject: { math: 'Matematiikka', literacy: 'Äidinkieli', science: 'Ympäristöoppi', social: 'Yhteiskunta ja katsomusaineet' }, head: 'FINNISH WEEK LESSONS (sijaistunnit, esiopetus sijaistuokiot, one per subject and school week)' },
};
// (2026-12-28) da, it, es, pt: the names of <loc>-lessons.js; the words of a spare page stand in SPARE
if (require('../daily/languages.js').LOCS.includes(loc)) { const c = require('./lists/' + loc + '-lessons.js'), words = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, v.word])); NAMES[loc] = { grade: words(c.GRADES), subject: words(c.SUBJECTS), head: loc.toUpperCase() + ' WEEK LESSONS (one per subject and school week)' }; }
const SPARE = {
  da: { open: 'Fælles start ', close: 'Fælles afslutning ', pause: 'efter arket nedenfor) Bevægelsespause', extra: 'Ekstra ark (til dem, der er færdige)' },
  it: { open: 'Inizio insieme ', close: 'Chiusura insieme ', pause: 'dopo la scheda qui sotto) Pausa di movimento', extra: 'Scheda in più (per chi finisce prima)' },
  es: { open: 'Inicio con todo el grupo ', close: 'Cierre con todo el grupo ', pause: 'después de la ficha de abajo) Pausa activa', extra: 'Ficha extra (para quien termina antes)' },
  pt: { open: 'Começo com a turma toda ', close: 'Encerramento com a turma toda ', pause: 'depois da ficha abaixo) Pausa para se mexer', extra: 'Ficha extra (para quem termina antes)' },
}[loc];
const GRADE = NAMES[loc] ? NAMES[loc].grade : loc === 'de' ? { 1: 'Klasse 1', 2: 'Klasse 2', 3: 'Klasse 3' } : loc === 'sv' ? { K: 'Förskoleklass', 1: 'Åk 1', 2: 'Åk 2', 3: 'Åk 3' } : { K: 'Kindergarten', 1: 'Grade 1', 2: 'Grade 2', 3: 'Grade 3' };
const SUBJECT = NAMES[loc] ? NAMES[loc].subject : loc === 'sv' ? { math: 'Matematik', literacy: 'Svenska', science: 'NO', social: 'SO' } : { math: 'Mathe', literacy: 'Deutsch', sachunterricht: 'Sachunterricht' };
// point → field → text → set of "type (page)" that get it
const byPoint = new Map();
const L = [];
const LESSONS = loc !== 'en';
if (LESSONS) {
  L.push(NAMES[loc] ? NAMES[loc].head + ' — review dump (' + packs.length + ' lessons)' : loc === 'sv' ? 'SWEDISH WEEK LESSONS (vikarielektioner, one per subject and school week of the plans) — review dump (' + packs.length + ' lessons)' : 'GERMAN WEEK LESSONS (Vertretungsstunden, one Mathe and one Deutsch per school week) — review dump (' + packs.length + ' lessons)');
  L.push('');
  L.push('PART 0, what every lesson shares: the strings of the guest teacher pages (the overview, the class form, the report form) and of the web page.');
  for (const [k, v] of Object.entries(ui).filter(([k]) => /^(pdf|week|hubWeek|block_|ver[A-Z])/.test(k))) L.push('  ' + k + ': ' + v);
  L.push('');
} else L.push('WEEK DAYS OF THE ENGLISH (US) SUB PLANS — review dump (' + packs.length + ' days)');
L.push('');
L.push('PART 1, the days. A block line: kind, minutes, teaching point, worksheet type, the page for everyone (its address: www.lessoncraftstudio.com/' + loc + '/decks/<address>/), the title printed on it, and the instruction printed on it. A "+" after a type: its harder page is the page for everyone.');
L.push('PART 2, the scripts, once per teaching point: what the guest teacher SAYS, how to START TOGETHER (FIRST), and what to do when a child is STUCK. Where a type or a page has its own text, the text names the types and pages that get it.');
let grade = '';
for (const p of packs) {
  const head = GRADE[p.grade] + (p.subject ? ', ' + SUBJECT[p.subject] : '');
  if (head !== grade) { grade = head; L.push('', '=================== ' + head + ' ===================='); }
  L.push('', p.title + ' — ' + p.minutes + ' minutes, ' + p.blocks.length + ' blocks' + (LESSONS ? ' · meta title: ' + p.metaTitle + ' · meta description: ' + p.metaDescription : ''));
  for (const b of p.blocks) {
    const t = b.type + (b.level === 'hard' ? '+' : '');
    // the Swedish NO and SO lessons end with the class together; the page of that block is for children who finish early
    if (b.spare) L.push('  ' + (SPARE ? (b.key === 'morning' ? SPARE.open : SPARE.close) : loc === 'nl' ? (b.key === 'morning' ? 'Start met de hele groep ' : 'Samen afsluiten ') : loc === 'fi' ? (b.key === 'morning' ? 'Yhteinen aloitus ' : 'Yhteinen lopetus ') : b.key === 'morning' ? 'Lek i ringen ' : 'Avslutning tillsammans ') + b.minutes + ' min · ' + b.together);
    if (b.pause) L.push((SPARE ? '  (' + SPARE.pause + ' · ' : loc === 'nl' ? '  (na het blad hieronder) Even bewegen · ' : loc === 'fi' ? '  (alla olevan arkin jälkeen) Liikuntatauko · ' : '  (efter bladet nedan) Rörelsepaus · ') + b.pause);
    L.push('  ' + (b.spare ? (SPARE ? SPARE.extra : loc === 'nl' ? 'Extra blad (wie eerder klaar is)' : loc === 'fi' ? 'Lisäarkki (nopeille)' : 'Extra blad (den som blir klar tidigt)') : ui['block_' + b.key] + ' ' + b.minutes + ' min') + ' · ' + b.point + ' · ' + t + ' · ' + b.core + ' · "' + b.title + '" · ' + b.instruction);
    if (!byPoint.has(b.point)) byPoint.set(b.point, { say: new Map(), first: new Map(), stuck: new Map() });
    const P = byPoint.get(b.point);
    for (const k of ['say', 'first', 'stuck']) { const m = P[k]; if (!m.has(b.script[k])) m.set(b.script[k], new Set()); m.get(b.script[k]).add(t + ' ' + b.core); }
  }
}
L.push('', '', '=================== PART 2: THE GUEST TEACHER SCRIPTS (' + byPoint.size + ' teaching points) ====================');
for (const [point, P] of [...byPoint].sort()) {
  L.push('', '## ' + point);
  for (const k of ['say', 'first', 'stuck']) {
    const m = P[k];
    for (const [text, uses] of m) {
      // name who gets the text only when the point has more than one text for this part
      const who = m.size > 1 ? ' [' + [...new Set([...uses].map((u) => u.split(' ')[0]))].map((t) => { const pages = [...uses].filter((u) => u.split(' ')[0] === t).map((u) => u.split(' ')[1]); const all = [...m.values()].every((s) => [...s].every((u) => u.split(' ')[0] !== t) || s === uses); return all ? t : t + ' page ' + pages.join(', '); }).join('; ') + ']' : '';
      L.push('  ' + k.toUpperCase() + who + ': ' + text);
    }
  }
}
fs.writeFileSync(out, L.join('\n') + '\n');
console.log(out + ': ' + packs.length + ' days, ' + byPoint.size + ' points, ' + Math.round(L.join('\n').length / 1024) + ' KB');
