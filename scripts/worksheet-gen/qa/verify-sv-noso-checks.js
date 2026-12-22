/**
 * verify-sv-noso-checks.js — the check cards of the Swedish NO and SO units: no answer shows by its length or its place.
 *   node qa/verify-sv-noso-checks.js            every batch: the right words alone the longest in at most a third of the word
 *                                               questions, the places of the right answers even within each type and over all
 *   node qa/verify-sv-noso-checks.js --poison   the rules themselves are broken on purpose; each must be caught
 * The rules live in types/_shared/native/_sv-noso-check-kit.js and run when a batch is loaded.
 */
'use strict';
const fs = require('fs'), path = require('path');
const DIR = path.join(__dirname, '../types/_shared/native');
const K = require(path.join(DIR, '_sv-noso-check-kit.js'));
const { makeRng } = require('../lib/rng.js');
const files = fs.readdirSync(DIR).filter((f) => /^sv\.(noso|units-last)-checks-.*\.js$/.test(f));
let bad = 0;
const fail = (m) => { bad++; console.log('FAIL ' + m); };

/** where the right answer stands on the built card (0 = first), read from the markup, not from the item */
const nameOf = (f) => (f.startsWith('sv.noso-') ? f.slice('sv.noso-checks-'.length, -3) : f.slice(3, -3).replace('-checks-', '-'));
/** Words that give a statement away (native review 2026-12-22: 41 of 134 false statements said alltid, aldrig or måste, 3 of 134
 *  true ones): over the svenska batch they stand about equally often on both sides. */
const SAID = [];
const SURE = /(?<![\p{L}])(alltid|aldrig|måste)(?![\p{L}])/iu, ALL = /(?<![\p{L}])(alltid|aldrig|måste|bara|enda|alla|allt|ingen|inga|varje)(?![\p{L}])/iu;
const sureWords = (rows) => { const n = (re, v) => rows.filter((r) => r.yn === v && re.test(r.q)).length, t = rows.filter((r) => r.yn).length, f = rows.length - t;
  const c = { t, f, st: n(SURE, true), sf: n(SURE, false), at: n(ALL, true), af: n(ALL, false) };
  return Object.assign(c, { bad: t + f > 20 && (c.sf / f - c.st / t > 0.06 || c.af / f - c.at / t > 0.12) }); };
const placeOf = (html) => html.split(/(?=<[a-z]+ class="dec-o\b(?!pts))/).slice(1).findIndex((o) => /data-dk-answer="right"|data-lcs-correct="1"/.test(o));

if (process.argv.includes('--poison')) {
  const { Q, P } = K, ok = (i) => Q('Fråga ' + i + '?', 'lika långt', ['lika långa', 'kort']);
  const caught = (name, fn) => { try { fn(); fail('not caught: ' + name); } catch (e) { if (!/sv-noso-checks/.test(e.message)) fail(name + ' stopped for another reason: ' + e.message); else console.log('caught: ' + name); } };
  const st = (n, q, yn) => [...Array(n).keys()].map((i) => ({ q: q + i, yn })), even = st(20, 'Så är det ', true).concat(st(20, 'Det är det ', false));
  if (sureWords(even).bad) fail('even statements refused'); else if (!sureWords(even.concat(st(5, 'Det är alltid så ', false))).bad || !sureWords(even.concat(st(9, 'Det finns bara en ', false))).bad) fail('not caught: words that give the false statements away'); else console.log('caught: words that give the false statements away');
  const few = (n) => ({ 'K-0': { items: [...Array(12 - n).keys()].map(ok).concat([...Array(n).keys()].map((i) => Q('Lång ' + i + '?', 'det rätta svaret', ['fel svar', 'ett fel svar']))) } });
  K.lengthRules('poison', few(4));                                // a third is allowed
  caught('the right answer the longest in 5 of 12', () => K.lengthRules('poison', few(5)));
  caught('one right answer far longer than the wrong ones', () => K.lengthRules('poison', { 'K-0': { items: [Q('Vad?', 'för att huden ska hålla värmen', ['för kylan', 'nej'])] } }));
  caught('a batch with a tell', () => K.batch('poison', false, few(5)));
  const items = [...Array(7).keys()].map(ok).concat([P('Vilken?', ['a/b=c', 'd/e=f'])]), n = K.setPlaces('K-0', items);
  if (Math.max(...n[3]) - Math.min(...n[3]) > 1) fail('places not even: ' + n[3]);
  if (new Set(items.slice(0, 3).map((i) => i.place)).size !== 3) fail('three cards in a row, but not three places');
  const seen = items.slice(0, 6).map((it) => placeOf(K.card(makeRng('x' + it.q), it, false)));
  if (seen.join() !== items.slice(0, 6).map((it) => it.place).join()) fail('the card does not put the right answer at its place: ' + seen);
  else console.log('caught: the card follows the place of its item');
} else {
  const all = {}, said = SAID;
  for (const f of files) {
    require(path.join(DIR, f));
    const name = nameOf(f), defs = K.REG[name], r = K.lengthRules(name, defs);
    if (/^units-last-/.test(name)) for (const d of Object.values(defs)) said.push(...d.items.concat(d.more || []).filter((i) => typeof i.yn === 'boolean'));
    for (const [key, d] of Object.entries(defs)) {
      const c = K.setPlaces(key, d.items.concat(d.more || []));
      for (const [n, a] of Object.entries(c)) { if (Math.max(...a) - Math.min(...a) > 1) fail(name + ' ' + key + ': places ' + a); a.forEach((x, i) => { (all[n] = all[n] || Array(+n).fill(0))[i] += x; }); }
    }
    console.log(name + ': ' + r.words + ' word questions, the right answer alone the longest in ' + r.longest);
  }
  for (const [n, a] of Object.entries(all)) { console.log(n + ' options, places of the right answer: ' + a.join(' / ')); const s = a.reduce((x, y) => x + y, 0); if (s > 60 && Math.max(...a) > 1.25 * s / a.length) fail(n + ' options: one place too often'); }
}
if (!process.argv.includes('--poison') && SAID.length) {
  const w = sureWords(SAID); console.log('svenska, bild, problemlösning: alltid/aldrig/måste in ' + w.st + ' of ' + w.t + ' true and ' + w.sf + ' of ' + w.f + ' false statements; with alla, bara, ingen … ' + w.at + ' and ' + w.af);
  if (w.bad) fail('the words alltid, aldrig, måste (or alla, bara …) give the false statements away');
}
console.log(bad ? bad + ' problems' : 'ok');
process.exit(bad ? 1 : 0);
