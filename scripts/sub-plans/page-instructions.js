#!/usr/bin/env node
/**
 * The direction printed on a page, where it is not its worksheet type's (nl-math-checks review, 2026-12-22): every maze has its own
 * animal and its own goal, "omcirkel het LICHTSTE" is a page of the type "omcirkel het ZWAARSTE". The guest teacher reads the direction in
 * the lesson plan and the class sees the sheet: they have to be the same sentence. Read from the printed text of the pages of the
 * language's lessons (fetch-pages.js --text) and written to scripts/sub-plans/page-instructions.json, which assemble.js reads;
 * the pages of another language stay as they are.
 *
 * Norwegian, Swedish, German and American English (sub-directions, 2026-12-22) are read from the finished packs, so the days without a
 * week and the preschool days are in too, and by rules of their own (READ below): the whole direction, and nothing after it.
 *
 *   node scripts/sub-plans/page-instructions.js --loc=nl
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..');
const loc = (process.argv.find((a) => a.startsWith('--loc=')) || '').split('=')[1];
if (!loc) { console.log('--loc=<language>'); process.exit(1); }
// (sub-directions, 2026-12-22) more: how many sentences the direction of a type has, where the page goes on in sentences right after it
// (a text to read, an information box, a first task without a number); every type here was read on its pages. note: the reminder some
// Norwegian pages print after the direction ("Les disse sammen først: ..."), a line for the child, not the direction.
const READ = {
  no: { note: / Les (?:dette ordet|disse) sammen først: .*$/u },
  sv: {},
  de: { more: { 'G1-833': 2, 'G1-837': 2, 'G3-639': 4, 'G3-882': 2 } },
  en: { more: { 'G1-668': 3 } },
}[loc];
const plan = READ ? JSON.parse(fs.readFileSync(path.join(REPO, 'frontend', 'content', 'sub-plans', 'packs.' + loc + '.json'), 'utf8')).packs.flatMap((p) => p.blocks.filter((b) => b.core))
  : JSON.parse(fs.readFileSync(path.join(REPO, 'out', 'sub-plans', 'weeks-plan-' + loc + '.json'), 'utf8'));
// (nl-units-world-2, 2026-12-23) the finished packs too: a day without a week (start, middle, end of the year) may hand out a copy the week plan does not list
// (it, 1 January 2027) also where the assembly takes another copy than the week plan: 12 Italian lessons quoted the type's sentence instead of the sheet's
const PACKS = path.join(REPO, 'frontend', 'content', 'sub-plans', 'packs.' + loc + '.json');
if (['nl', 'it', 'es', 'pt'].includes(loc) && fs.existsSync(PACKS)) plan.push(...JSON.parse(fs.readFileSync(PACKS, 'utf8')).packs.flatMap((p) => p.blocks.filter((b) => b.core)));
const strings = JSON.parse(fs.readFileSync(path.join(REPO, 'scripts', 'worksheet-gen', 'i18n', 'strings.' + loc + '.json'), 'utf8'));
const textName = require('./text-file.js');
const OUT = path.join(__dirname, 'page-instructions.json');
const all = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, 'utf8')) : {};
const flat = (s) => s.replace(/\s+/g, ' ').trim();
// (fr-units-p, 2026-12-22) French pages print "Date :" with a space, word joiners inside "t-il" and, on the grammar and reading pages, a
// reminder or the text itself right after the direction: the joiners go, the hyphen a line break hid does not count, and of the types
// named here only the first sentence is the direction (every one read on its page).
const FIRST = { fr: 'G2-052 G2-054 G2-056 G2-058 G2-060 G2-639 G2-643 G2-714 G2-734 G2-740 G2-887 G2-983 G3-442 G3-465 G3-661 G3-772'.split(' ') }[loc] || [];
// the same task in the type's older wording (the copies wait for the defect batch): the type's own sentence stays
const OLD = { fr: 'K-807 K-042 K-068 K-078 G1-116 G1-282 G2-210 G2-211 G2-212 G2-236 G2-239 G2-241 G2-244 G3-309 G3-314 G3-318 G3-320'.split(' ') }[loc] || [];
const clean = (s) => (loc !== 'fr' ? s : flat(s.replace(/[\u2060\u200b\u00ad]/g, '').replace(/^Date ?: ?/, '').replace(/(\p{L}) ?- ?(?=\p{L})/gu, '$1-').replace(/ — /g, ', ')));
const bare = (s) => s.toLowerCase().replace(/[^\p{L}\p{N}{}]/gu, '');
/** the direction as the page prints it: after the name and date lines (the date line may stand in the middle of it), or between the title and
 *  the name line; up to the first numbered task */
const readDirection = (type, title, text) => {
  const t = text.replace(/[\u2060\u200b\u00ad]/g, '').replace(/ \p{Lu}\p{L}+ \p{L}+ LessonCraftStudio.*$/u, ''), parts = t.split(/(?:Navn|Namn|Name|Nimi|Nome|Nombre): ?/);
  const titles = [title, strings[type].printTitle, strings[type].title].filter(Boolean).map(flat);
  const head = titles.filter((x) => (parts[0] || '').startsWith(x)).sort((a, b) => b.length - a.length)[0];
  for (const part of [head ? parts[0].slice(head.length) : '', parts.slice(1).join(' ')]) {
    const p = flat(part.replace(/(?:^| )(?:Dato|Datum|Date|Data|Fecha|Päivämäärä|Päiväys|Pvm): ?/, ' ')).replace(/^(?:\d+ )+(?=\p{Lu})/u, '').replace(/ \d+ (?=\p{Lu}[^.!?]*[.!?:]).*$/u, '').replace(READ.note || /$^/, '');
    const m = p.match(/^(?:[\p{Lu}¡¿"“”„«][^.!?]*[.!?][”“"»)]*(?:\s+|$))+/u);
    if (!m) continue;
    const list = flat(m[0]).match(/[^.!?]*[.!?]+[”“"»)]*/gu).map((x) => x.trim());
    return list.slice(0, (READ.more || {})[type] || list.length).join(' ');
  }
  return null;
};
// (fr-units-world-k, 2026-12-22) read on the page by hand: the song of the page stands right after the direction
// fi-units-lit-2: the direction under the name line of the native Finnish pages (lists/sub-hand.fi-lit-2.js)
const HAND = { fi: require('./lists/sub-hand.fi-lit-2.js'), fr: { 'lecture-de-consignes-k086-2': 'Écoute le loup. Colorie un rond pour chaque habit qu’il met.', 'lecture-de-consignes-k086-4': 'Écoute le loup. Colorie un rond pour chaque habit qu’il met.', 'droite-numerique-k160-3': 'Compte les points du dé. Avance ou recule, puis colorie la case d’arrivée.', 'droite-numerique-k160-4': 'Compte les points du dé. Avance ou recule, puis colorie la case d’arrivée.', 'droite-numerique-k160-5': 'Compte les points du dé. Avance ou recule, puis colorie la case d’arrivée.' } }[loc] || {};
if (require('../daily/languages.js').LOCS.includes(loc)) Object.assign(HAND, require('./lists/_lanes.js').hand(loc));   // (2026-12-28) every lane file sub-hand.<loc>-<lane>.js of the language
if (loc === 'fi') Object.assign(HAND, require('./lists/sub-hand.fi-lit-3.js'));   // (fi-units-lit-3) the direction under the name line of the native pages of 3. luokka
if (loc === 'fi') Object.assign(HAND, require('./lists/sub-hand.fi-world-k.js')); // (fi-units-world-k)
// native pages with a direction in quite other words than the type's; each read on its printed page (2026-12-23)
const SEEN = { nl: 'G1-167 G1-168 G1-173 G1-591 G1-624 G1-882 K-664'.split(' ') }[loc] || [];
// (sv-fr-defects-3, 2026-12-23) the easier copies have a direction of their own (level-instructions.json, or an instruction of the type's strings) and an
// information box or a text right after it: a printed direction that begins with one of them ends where it ends
const LEVELS = JSON.parse(fs.readFileSync(path.join(REPO, 'scripts', 'worksheet-gen', 'i18n', 'level-instructions.json'), 'utf8'));
const levelOwn = (type, d) => { const list = [...Object.values(LEVELS[type] || {}).map((x) => x && x[loc]), ...Object.entries(strings[type]).filter(([k]) => /instruct/i.test(k)).map(([, v]) => v)].filter((x) => typeof x === 'string' && bare(x).length > 15 && bare(d).startsWith(bare(x))); return list.length ? flat(list.sort((a, b) => b.length - a.length)[0]) : d; };
const out = {}, bad = [];
for (const b of plan) {
  const f = path.join(REPO, 'out', 'sub-plans', 'thumbs', 'text', textName(loc, b.core) + '.txt');
  if (HAND[b.core]) { out[b.core] = HAND[b.core]; continue; }
  if (OLD.includes(b.type)) continue;
  if (out[b.core] || !fs.existsSync(f)) continue;
  const own = flat(strings[b.type].instruction), text = flat(fs.readFileSync(f, 'utf8')).replace(/-[⁠​]?t[⁠​]? [⁠​]?u(?!\p{L})/gu, '-tu').replace(/ \p{Lu}\p{L}+ \p{L}+ LessonCraftStudio.*$/u, '');
  if (READ && bare(text.replace(/[\u2060\u200b\u00ad]/g, '')).includes(bare(own))) continue;
  if (READ) { const d = readDirection(b.type, b.title, text); if (d) out[b.core] = levelOwn(b.type, d); else bad.push(b.type + ' ' + b.core + ': ' + text.slice(0, 160)); continue; }
  if (text.includes(own)) continue;
  // the sentences after the name and date lines, or after the title: from a capital to the last full stop before the first exercise
  let best = null;
  for (const part of [text.split(/(?:Datum|Dato|Date|Fecha|Data|Päivämäärä): ?/)[1], text.split(/(?:Naam|Navn|Namn|Name|Prénom|Nombre|Nome|Nimi) ?: ?/)[1], text.split(/(?:Naam|Navn|Namn|Name|Prénom|Nombre|Nome|Nimi) ?: ?/)[0]]) {
    if (!part) continue;
    const m = part.match(/(?:\p{Lu}[^.!?]*[.!?]\s*)+/u);
    if (m && flat(m[0]).split(' ').length >= 4) { best = flat(m[0]); break; }
  }
  if (best) best = clean(best);
  if (best && FIRST.includes(b.type)) { out[b.core] = b.type === 'G3-465' ? 'Vrai, faux ou « ? » : trouve la ligne qui prouve.' : best.match(/^[^.!?]*[.!?]/)[0]; if (bare(out[b.core]) === bare(own)) delete out[b.core]; continue; }
  if (best && loc === 'fr' && bare(best) === bare(own)) continue;
  // the same number of sentences and most of the words of the type's own direction, or it is no direction
  const w = new Set(own.toLowerCase().split(/\P{L}+/u)), n = best ? best.toLowerCase().split(/\P{L}+/u).filter((x) => x && w.has(x)).length : 0;
  if (!best || (n < 4 && !SEEN.includes(b.type))) bad.push(b.type + ' ' + b.core + ': ' + (best || text.slice(0, 120)));
  else out[b.core] = best;
}
all.$comment = 'The direction printed on a page where it is not its worksheet type\'s (written by scripts/sub-plans/page-instructions.js from the printed text of the pages; read by assemble.js).';
all[loc] = Object.fromEntries(Object.keys(out).sort().map((k) => [k, out[k]]));
fs.writeFileSync(OUT, JSON.stringify(all, null, 1) + '\n');
for (const x of bad) console.log('not found  ' + x);
console.log(Object.keys(out).length + ' pages with a direction of their own → ' + path.relative(REPO, OUT));
