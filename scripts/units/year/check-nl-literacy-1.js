#!/usr/bin/env node
/**
 * The rules of the Dutch language year of groep 3 that a review found broken once (2026-12-22, batch nl-units-1) and that can be measured:
 *   1 calendar: at most 6 lesson days a week over any stretch of weeks (highest "Dag n" of a lesson's routine), and from week 2 on every week
 *     has letters, reading or spelling (the oral and handwriting units run beside them)
 *   2 notes: a short vowel is never stretched ("kaaa... kat")
 *   3 check cards: no word above the letters its unit has taught; the letters of a letter task are taught
 *   4 substitute lessons: no sheet the year's lessons hand out in a work block, none twice, no ng or ch before week 26, no alphabet path before week 27
 *
 *   node scripts/units/year/check-nl-literacy-1.js [--poison]
 */
'use strict';
const fs = require('fs'), path = require('path');
const REPO = path.join(__dirname, '..', '..', '..'), ROOT = process.env.LCS_ROOT || REPO;
const json = (...p) => JSON.parse(fs.readFileSync(path.join(ROOT, ...p), 'utf8'));
const { CALENDAR } = require(path.join(ROOT, 'scripts', 'units', 'pacing.js'));
const U = json('frontend', 'content', 'units', 'units.nl.json').units.filter((u) => u.grade === '1' && u.subject === 'literacy');
const PACKS = json('frontend', 'content', 'sub-plans', 'packs.nl.json').packs.filter((p) => p.grade === '1' && p.subject === 'literacy');
const LIST = json('scripts', 'assessments', 'lists', 'nl.1-literacy.json');
const DATA = process.env.LCS_CARDS || path.join(REPO, 'scripts', 'worksheet-gen', 'types', '_shared', 'native', '_nl-units-1-checks-data.js');
const ITEMS = require(DATA).ITEMS;
const G = require(path.join(REPO, 'scripts', 'readers', 'gate.nl.js'));
const BESIDE = ['start', 'letters-schrijven', 'luisteren-en-vertellen'];
const STEP = { 'eerste-letters': 2, 'nieuwe-letters': 4, 'letters-tot-de-kerst': 6, 'laatste-letters': 9, 'woorden-opschrijven': 9, 'medeklinkers-bij-elkaar': 12, 'hoofdletters-en-alfabet': 12, 'haai-beer-leeuw': 14, 'verhalen-lezen': 14, 'twee-lettergrepen': 16, 'zinnen-lezen': 16 };
const TAUGHT = ['', 'i k', 'm aa s v e r', 'oo n p t', 'ee b oe a', 'd z ie h', 'o l w ij', 'u j g ui', 'uu f ou', 'eu ei au'];
const NAMES = new Set('sam saar tim noor bas ming lot daan roos sem kim amal hassan tom zara lotte'.split(' '));
const key = (id) => id.replace('nl1-taal-', '');

function check(d) {
  const bad = [];
  const days = d.units.map((u) => ({ k: key(u.id), w: d.calendar[u.id], n: u.lessons.reduce((n, l) => n + Math.max(1, ...[...String(l.routine).matchAll(/\bdag (\d)/gi)].map((m) => +m[1])), 0) }));
  for (const u of days) if (!u.w) bad.push('calendar: ' + u.k + ' has no weeks');
  const own = days.filter((u) => u.w);
  for (let a = 1; a <= 40; a++) for (let b = a; b <= 40; b++) { const n = own.filter((u) => u.w[0] >= a && u.w[1] <= b).reduce((s, u) => s + u.n, 0); if (n > 6 * (b - a + 1)) bad.push('calendar: ' + n + ' lesson days in weeks ' + a + '-' + b); }
  for (let w = 2; w <= 40; w++) if (!own.some((u) => !BESIDE.includes(u.k) && u.w[0] <= w && w <= u.w[1])) bad.push('calendar: week ' + w + ' has no letters, reading or spelling');
  for (const u of d.units) for (const l of u.lessons) { const m = /([aeiou])\1{2,}/i.exec(JSON.stringify(l)); if (m && !/(aa|ee|oo|uu)/.test(m[0].slice(0, 2))) bad.push('note ' + l.id + ': ' + m[0]); const s = /\b[b-z]([aeou])\1{2,}[^”]{0,8}\b[b-z]\1[a-z]\b/i.exec(JSON.stringify(l)); if (s) bad.push('note ' + l.id + ': a short vowel stretched, ' + s[0]); }
  const tagOf = Object.entries(d.list.onlyHtmlLesson || {}).filter(([k]) => /@/.test(k)).map(([k, v]) => [k, (/data-nl="([^"]+)"/.exec(v) || [])[1]]).filter(([, t]) => t);
  for (const [k, tag] of tagOf) {
    const type = k.split('@')[0], lesson = k.slice(type.length + 1), u = d.units.find((x) => x.lessons.some((l) => l.id === lesson)), st = u && STEP[key(u.id)];
    if (!st) continue;
    for (const it of d.items) if (it.type === type && it.les === tag) {
      if (it.n > st) bad.push('check ' + key(u.id) + ', ' + type + ' ' + tag + ': a card of step ' + it.n);
      if ((it.groot && !it.cijfer) || it.lijn) for (const o of it.lijn ? [it.lijn] : it.opts) { const n = TAUGHT.findIndex((x) => x.split(' ').includes(o)); if ((n < 0 && st < 10) || n > st) bad.push('check ' + key(u.id) + ', ' + type + ': the letter ' + o); }
    }
  }
  for (const it of d.items) if (it.n) {
    const t = [it.mot, it.titel, ...(it.tekst || []), it.q, ...(it.zin || []), ...(it.vraag || []), ...(it.rijmpje || []), ...(it.groot || it.lijn /* a drawn letter: its options are places on the line, not words */ ? [] : it.kind === 'ruimte' ? it.opts.slice(0, 1) /* the others are spaced wrongly on purpose */ : it.opts || []), it.zingat ? it.zingat[0] + it.opts[0] + it.zingat[1] : '', ...(it.kaart || []).flat()].filter(Boolean).join(' ');
    for (const w of t.toLowerCase().replace(/[^a-zëéï' ]/g, ' ').split(/\s+/).filter(Boolean)) { if (NAMES.has(w)) continue; let s = G.heartStage.get(w); if (s === undefined) { const r = G.parse(w); s = r.parse ? G.stageOfParse(r.parse) : 99; } if (s > it.n) bad.push('card ' + it.type + ' ' + it.les + ': ' + w + ' is step ' + s + ', the card says ' + it.n); }
  }
  const lessonPages = new Set(d.units.flatMap((u) => u.lessons.flatMap((l) => l.paper.flatMap((p) => [p.core, p.easy, p.hard, p.check].filter(Boolean))))), given = new Map();
  for (const p of d.packs) for (const b of p.blocks) {
    if (!b.spare && lessonPages.has(b.core)) bad.push('substitute ' + p.id + ': ' + b.core + ' is the sheet of a lesson');
    if (given.has(b.core)) bad.push('substitute ' + p.id + ': ' + b.core + ' was given in ' + given.get(b.core)); given.set(b.core, p.id);
    if (['G1-392', 'G1-380', 'G1-393'].includes(b.type) && !(p.week >= 26)) bad.push('substitute ' + p.id + ': ' + b.type + ' prints ng or ch');
    if (['K-409', 'K-410', 'K-309', 'G1-426'].includes(b.type) && !(p.week >= 27 || p.position === 'late')) bad.push('substitute ' + p.id + ': ' + b.type + ' follows the alphabet, which is taught in weeks 25 to 27');
  }
  return bad;
}
const now = () => ({ units: JSON.parse(JSON.stringify(U)), calendar: { ...CALENDAR }, items: ITEMS.map((x) => ({ ...x })), packs: JSON.parse(JSON.stringify(PACKS)), list: LIST });
if (process.argv.includes('--poison')) {
  const base = check(now()).length, one = U[1].lessons[0];
  const P = {
    'ten letters in three weeks': (d) => { d.calendar['nl1-taal-laatste-letters'] = [17, 19]; },
    'three weeks without letters': (d) => { d.calendar['nl1-taal-letters-tot-de-kerst'] = [9, 11]; },
    'a short vowel stretched': (d) => { d.units[1].lessons[0].routine += ' Zeg “kaaa... kat”.'; },
    'a card above its unit': (d) => { const c = d.items.find((x) => x.type === 'G1-693' && x.n); c.n = 5; },
    'a word above its card': (d) => { const c = d.items.find((x) => x.type === 'G1-693' && x.n); c.q = 'schrijf'; },
    'a lesson sheet in a substitute lesson': (d) => { d.packs[8].blocks.find((b) => !b.spare).core = one.paper[0].core; },
    'the same sheet twice': (d) => { d.packs[9].blocks[1].core = d.packs[8].blocks[1].core; },
    'an alphabet maze in week 1': (d) => { d.packs.find((p) => p.week === 1).blocks[3].type = 'K-410'; },
    'ng and ch in week 21': (d) => { d.packs.find((p) => p.week === 21).blocks[1].type = 'G1-392'; },
  };
  let miss = 0;
  for (const k in P) { const d = now(); P[k](d); const n = check(d).length; if (n <= base) { miss++; console.log('NOT CAUGHT  ' + k); } }
  console.log(Object.keys(P).length + ' poisons, ' + miss + ' not caught'); process.exit(miss ? 1 : 0);
}
const bad = check(now());
for (const b of bad.slice(0, 30)) console.log('FAIL  ' + b);
console.log('nl groep 3 taal: ' + U.length + ' units, ' + PACKS.length + ' substitute lessons, ' + ITEMS.length + ' cards, ' + bad.length + ' faults');
process.exit(bad.length ? 1 : 0);
