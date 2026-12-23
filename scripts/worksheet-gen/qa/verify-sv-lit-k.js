#!/usr/bin/env node
/**
 * verify-sv-lit-k.js: the gate of batch sv-lit-k (Swedish förskoleklass, Daily Teaching System, 2026-12-21): the 27 native
 * pages of types/_shared/native/sv.lit-k.js and the new types K-081 to K-088.
 *
 *   node qa/verify-sv-lit-k.js [--seeds=400] [--sweep=12] [--no-render] [--no-poison] [--only=K-903,...]
 *
 *   1  registry  every type loads and prints Swedish; the new ones refuse other languages; title ≤ 70 and used once in the
 *                Swedish strings; three different level instructions; skill sentence 120-170 characters
 *   2  pages     SEEDS seeds a level, read from the finished page and its page "Till läraren": every row has the right answers
 *                it needs, and the answer is worked out again here from the words the teacher reads (sounds, order words, rhymes,
 *                compounds, syllables = vowels, tales, sums, halves …), never taken from the key; the text is whole; five
 *                copies in a row differ; the two copies of a pair (1 and 2, 3 and 4 …) share no row and no order of answers
 *   3  tells     over the seeds: every place holds the answer in its share; the right spoken sentence is not the longest one
 *   4  render    every type x level through the print pipeline (lints + the kit's verify), then SWEEP more seeds swapped in
 *   5  poisons   spoiled pages must fail with their own message, beside a clean control
 */
'use strict';
const path = require('path'), fs = require('fs'), os = require('os');
const WG = path.join(__dirname, '..');
const cheerio = require(require.resolve('cheerio', { paths: [WG] }));
const { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js'));
const { loadType } = require(path.join(WG, 'lib', 'load-types.js'));
const { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));
const { NATIVE, NEW, CODE } = require(path.join(WG, 'types/_shared/native/_sv-lit-k-pages.js'));
const B = require(path.join(WG, 'data/literacy/sv-lit-k.js'));
const args = process.argv.slice(2), opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', 400)), SWEEP = Number(opt('sweep', 12)), ONLY = opt('only', '').split(',').filter(Boolean);
const REG = { ...NATIVE, ...NEW, ...CODE }, LV = (id) => (REG[id].only ? [REG[id].only] : [1, 2, 3]), IDS = Object.keys(REG).filter((x) => !ONLY.length || ONLY.includes(x));
let pass = 0; const fails = []; const ok = (c, m) => { if (c) pass++; else fails.push(m); return c; };
const build = (t, lv, s) => t.build({ theme: null, difficulty: lv, locale: 'sv' }, { rng: makeRng(instanceSeed({ typeId: t.id, theme: null, difficulty: lv, seedEpoch: 1, variant: s })), variant: s, seedVariant: s });

/* ---------------------------------------------------------------- Swedish, worked out here */
const syll = (w) => (w.match(/[aeiouyåäö]/g) || []).length;
const plain = (w) => w.toLowerCase().replace(/ck/g, 'k').replace(/(.)\1/g, '$1');
/** from the stressed vowel on: the last vowel, or the one before when the word ends in -a or -el */
const rhyme = (w) => { const p = plain(w), m = [...p.matchAll(/[aeiouyåäö]/g)].map((x) => x.index); return p.slice(m[/(a|el)$/.test(p) && m.length > 1 ? m.length - 2 : m.length - 1]); };
const NUMWORD = { två: 2, tre: 3, fyra: 4, fem: 5, sex: 6, åtta: 8, tio: 10 };
const stem = (w) => ({ 'fröet i jorden': 'frö i jorden', 'ett barn': 'barn', kon: 'kon?[^a-zåäö]' }[w] || w.replace(/(en|n)$/, ''));
const inTale = (t, w) => new RegExp('(^|[^a-zåäö])' + stem(w), 'i').test(t);
const quoted = (s) => [...s.matchAll(/(Ett|Två|Tre): ”([^”]*)”/g)].map((m) => m[2]);
const quoted2 = (s) => (s.match(/”([^”]*)”/) || ['', s])[1];
const cap = (s) => s[0].toUpperCase() + s.slice(1);

function read(html, extra) {
  const $ = cheerio.load(`<div id="c">${html}</div><div id="t">${extra}</div>`), root = $('#c [data-dk]');
  const parts = $('#t [data-svk-part]').map((_, e) => ({ label: $(e).children().eq(0).text(), text: $(e).children().eq(1).text() })).get();
  const part = (re) => (parts.find((p) => re.test(p.label)) || { text: '' }).text;
  const items = (txt) => txt.split(/\n(?=\d+\. )/).filter((l) => /^\d+\. /.test(l)).map((l) => l.replace(/^\d+\. /, '').replace(/^Raden med [a-zåäö]+: /, '').replace(/\nNu slutar det att regna\.$/, ''));
  const rows = root.find('[data-vk-row]').map((_, r) => { const o = $(r).find('[data-vk-opt]').map((__, x) => ({ w: $(x).attr('data-vk-w'), right: $(x).attr('data-vk-right') === '1', order: Number($(x).attr('data-vk-order') || 0), pic: $(x).find('img').first().attr('data-vk-pic') })).get(); return [{ need: Number($(r).attr('data-vk-need')), w: $(r).attr('data-vk-w'), opts: o, art: $(r).find('[data-svk-drawn]').first().attr('data-svk-drawn'), lead: $(r).find('[data-vk-look] img').map((__, x) => $(x).attr('data-vk-pic')).get() }]; }).get();
  return { $, root, mode: String(root.attr('data-dk') || '').replace('svk-', ''), lv: Number(root.attr('data-vk-level')), rows, parts, say: items(part(/^Läs högt/)), key: items(part(/^(Facit|Så kan det bli|Att tänka på|Se efter)/)), facit: part(/^(Facit|Så kan det bli|Att tänka på|Se efter)/)/* an open task has no Facit: "Så kan det bli" or "Se efter" (2026-12-22) */, part, teacher: parts.map((x) => x.label + ' ¶ ' + x.text).join(' ¶ '), child: root.text() };
}
/* ---------------------------------------------------------------- one check a mode: (p, bad) */
const only = (r) => r.opts.filter((o) => o.right), right = (r) => only(r)[0] || {}, inOrder = (r) => only(r).slice().sort((a, b) => a.order - b.order).map((o) => o.w);
const CLOSE = ['BP', 'DT', 'GK', 'MN', 'ÅO', 'ÄE', 'ÖU', 'FV'], isClose = (a, b) => CLOSE.some((x) => x.includes(a) && x.includes(b));
const C = {
  /** the message is worked out again from the pictures: the first letter of the name the teacher reads for each */
  kod(p, bad) {
    const $ = p.$, on = (n) => p.root.find(`[data-svk-${n}]`).map((_, e) => ({ c: $(e).attr('data-svk-' + n), w: $(e).attr('data-vk-w'), pic: $(e).find('img').attr('data-vk-pic'), open: $(e).find('[data-svk-keybox]').length > 0, says: $(e).find('[data-svk-keyletter]').text() })).get();
    const first = (w) => w[0].toUpperCase(), code = on('code'), key = on('key'), loose = on('loose').map((x) => x.c), choice = on('choice').map((x) => x.c), words = p.root.find('[data-svk-word]').map((_, e) => $(e).find('[data-svk-code]').map((__, x) => first($(x).attr('data-vk-w'))).get().join('')).get(), text = words.join(' ').toLowerCase();
    const row = B.CODES[p.lv].find((x) => x[0] === text); if (!row) return bad('the pictures do not spell a message of this level: ' + text);
    const need = [...new Set(words.join(''))], names = Object.values(B.CODEPICS).flat(), card = $('#t [data-svk-card]').attr('data-svk-card');
    if (p.lv === 1 ? words.length !== 1 || text.length > 3 : p.lv === 2 ? words.length !== 1 || text.length < 3 || text.length > 4 : words.length !== 2 || words.some((w) => w.length > 4)) bad('the message has the wrong length: ' + text);
    for (const x of code.concat(key)) { if (first(x.w) !== x.c) bad(`${x.w} is not ${x.c}`); if (!names.some(([w, pic]) => w === x.w && pic === x.pic)) bad('the picture is not the word: ' + x.w); if (text.split(' ').includes(x.w) || x.pic === row[1]) bad('the answer stands on the page: ' + x.w); }
    const by = {}; code.concat(key).forEach((x) => { if ((by[x.c] = by[x.c] || x.pic) !== x.pic) bad('two pictures for ' + x.c); }); const pics = Object.values(by); if (new Set(pics).size !== pics.length) bad('one picture for two letters'); if (pics.length > 7) bad(pics.length + ' picture letters');
    if ((p.lv === 3) !== (p.root.find('[data-svk-own]').length === 4)) bad('the code of her own');
    if (p.root.find('[data-svk-write]').length !== code.length) bad('a box to write in is missing');
    const kc = key.map((x) => x.c);
    if (p.lv < 3) { if (new Set(kc).size !== kc.length || need.some((c) => !kc.includes(c))) bad('the key does not hold every letter once'); if (kc.length <= need.length) bad('the key holds only the letters of the word'); key.forEach((x) => { if (x.open ? x.says : x.says !== x.c) bad('the key says something else: ' + x.c); }); } else if (key.length) bad('level 3 has a key');
    const open = key.filter((x) => x.open).map((x) => x.c);
    if (p.lv === 1 && open.length) bad('level 1 has an open key'); if (p.lv === 2) { if (open.length !== 3 || open.slice().sort().join() !== loose.slice().sort().join()) bad('the loose letters are not the open ones'); if (open.join() === loose.join()) bad('the loose letters stand in the order of the key'); if (open.every((c) => need.includes(c)) || open.filter((c) => need.includes(c)).length !== 2) bad('the open letters are the letters of the word'); }
    if (p.lv === 3 && (new Set(choice).size !== choice.length || need.some((c) => !choice.includes(c)) || choice.length !== need.length + 2 || choice.join() !== choice.slice().sort((a, b) => a.localeCompare(b, 'sv')).join())) bad('the letters to choose from');
    (p.lv < 3 ? kc : choice).filter((c) => !need.includes(c)).forEach((c) => { if (need.some((n) => isClose(n, c))) bad(`${c} sounds like a letter of the word`); });
    if (/^[A-ZÅÄÖ]+$/.test(p.lv < 3 ? kc.join('') : choice.join('')) && (p.lv < 3 ? kc.join('') : choice.join('')).includes(words.join(''))) bad('the letters spell the answer in the key');
    const low = p.root.text().toLowerCase(); if (text.split(' ').some((w) => new RegExp('(^|[^a-zåäö])' + w + '([^a-zåäö]|$)').test(low))) bad('the answer is written on the page');
    if (p.root.find(`img[data-vk-pic="${row[1]}"]`).length) bad('the answer is drawn on the page');
    const aloud = p.part(/^Läs högt/).toLowerCase(), listed = [...new Set(code.concat(key).map((x) => x.w))]; if (listed.some((w) => !aloud.includes(w))) bad('a picture is not named'); if (text.split(' ').some((w) => aloud.split(/[^a-zåäö]+/).includes(w))) bad('the teacher reads the answer aloud');
    const hint = p.part(/^Om någon/).toLowerCase(); if (!hint.includes('ledtråd') || text.split(' ').some((w) => hint.replace(/klipp.*?koden\. /, '').split(/[^a-zåäö]+/).includes(w))) bad('the clue says the answer');
    if (!p.facit.includes(words.join(' ') + '.') || need.some((c) => !p.facit.includes(`${code.find((x) => x.c === c).w} = ${c}`))) bad('Facit is not the message'); if ([...p.facit.matchAll(/([a-zåäö]+) = ([^,.]*)/g)].some((x) => x[2] !== first(x[1]))) bad('a wrong letter in Facit'); if (card !== text || $('#t [data-svk-card] img').attr('data-vk-pic') !== row[1]) bad('the card shows another word');
    if ((p.lv > 1) !== ($('#t [data-svk-helpkey]').length === 1)) bad('the whole key to cut out');
    p.say = [text];
  },
  /** a month is the same every year: its length is asked of the calendar, and no number stands under a weekday */
  manad(p, bad) {
    const $ = p.$, m = p.root.find('[data-svk-month]').attr('data-svk-month'), all = Array.from({ length: 12 }, (_, i) => new Date(2027, i, 1).toLocaleDateString('sv-SE', { month: 'long' })), i = all.indexOf(m); if (i < 0) return bad('not a month: ' + m);
    const len = new Date(2027, i + 1, 0).getDate(), days = p.root.find('[data-svk-day]').map((_, e) => Number($(e).attr('data-svk-day'))).get(), leap = p.root.find('[data-svk-leap]').length, want = Array.from({ length: len + (i === 1 ? 1 : 0) }, (_, k) => k + 1);
    if (days.join() !== want.join()) bad(`${m} has ${days.length} numbers`); if (leap !== (i === 1 ? 1 : 0)) bad('the leap day'); if (p.root.find('[data-svk-month]').text().toLowerCase() !== m) bad('the heading');
    if (p.root.find('[data-svk-weekday]').map((_, e) => $(e).text()).get().join() !== Array.from({ length: 7 }, (_, k) => new Date(2027, 0, 4 + k).toLocaleDateString('sv-SE', { weekday: 'long' })).join()) bad('the weekdays from Monday to Sunday');
    if (/\b(19|20)\d\d\b/.test(p.child + ' ' + p.teacher)) bad('a year on the page'); if (/jul(?!i)|påsk|pingst|advent|lucia|ramadan|\beid\b|kristi/i.test(p.child + ' ' + p.teacher)) bad('a feast of one religion'); if (!p.child.includes('i ' + m)) bad('the box to draw in');
    const ORD = ['första', 'andra', 'tredje', 'fjärde', 'femte', 'sjätte', 'sjunde', 'åttonde', 'nionde', 'tionde', 'elfte', 'tolfte']; if (!p.facit.includes(`har ${len} dagar`) || !p.facit.includes(`den ${ORD[i]} månaden`) || !p.facit.includes(`kommer ${all[(i + 1) % 12]}.`)) bad('Facit of the month');
    if (new RegExp(`(^|[^a-zåäö])(${all.filter((x) => x !== m && x !== all[(i + 1) % 12]).join('|')})([^a-zåäö]|$)`, 'i').test(p.teacher)) bad('another month in the text'); p.say = [m];
  },
  ljud(p, bad) { const S = (w) => B.SOUNDS.find((x) => x.w === w); p.rows.forEach((r, i) => { const gs = r.opts.map((o) => S(o.w).g); if (new Set(gs).size !== gs.length) bad('two pictures sound alike'); const want = p.lv === 3 ? `Först: ${S(inOrder(r)[0]).say} Sedan: ${S(inOrder(r)[1]).say}` : S(right(r).w).say; if (p.say[i] !== want) bad('the sound read is not the answer'); if (r.opts.some((o) => new RegExp('(^|[^a-zåäö])' + o.w, 'i').test(p.say[i]) && !['trumma', 'orm', 'häst', 'lejon', 'ko'].includes(o.w))) bad('the sound line names the thing'); }); },
  steg(p, bad) { p.rows.forEach((r, i) => { const cl = p.say[i].split(/(?:Först|Sedan|Sist): /).filter(Boolean), o = inOrder(r); if (cl.length !== r.need) bad('steps read and steps asked differ'); cl.forEach((c, j) => { if (!c.includes(o[j])) bad('a step does not name its picture'); if (r.opts.some((x) => x.w !== o[j] && c.replace(/[.]/g, '').split(' ').includes(x.w))) bad('a step names another picture'); }); }); },
  ramsor(p, bad) { p.rows.forEach((r, i) => { const m = p.say[i].match(/([a-zåäö]+)[.!?] /i), lead = B.RHYMES.find((x) => x.lead[1] === r.lead[0]); if (!lead) return bad('no verse for the picture'); const w = lead.lead[0]; if (!new RegExp('[^a-zåäö]' + w + '[.!?] ').test(p.say[i])) bad('the verse does not end its line with the picture word'); if (rhyme(w) !== rhyme(right(r).w)) bad(`does not rhyme: ${w}, ${right(r).w}`); r.opts.filter((o) => !o.right).forEach((o) => { if (rhyme(o.w) === rhyme(w)) bad(`rhymes too: ${w}, ${o.w}`); }); if (!/ …$/.test(p.say[i]) || !m) bad('the last word is not left out'); }); },
  gissa(p, bad) { p.rows.forEach((r, i) => { const q = B.PREDICT.find((x) => p.say[i] === `${x.read} ${x.q}`); if (!q) return bad('no story'); if (p.lv < 3 && q.clue !== r.lead[0]) bad('the clue belongs to another story'); if (right(r).w !== q.right[0]) bad('the answer belongs to another story'); if (new RegExp(right(r).w.split(' ').pop(), 'i').test(p.say[i])) bad('the story says the answer: ' + right(r).w); }); },
  saga(p, bad) { const mark = { gradda: 'gräddade', rymmer: 'hoppade ur', tupp: 'mötte den tuppen', anka: 'mötte den ankan', back: 'satte sig på trynet', slut: 'åt grisen upp' }, at = inOrder(p.rows[0]).map((id) => B.PANNKAKAN.indexOf(mark[id])); if (at.some((x) => x < 0) || at.some((x, i) => i && x <= at[i - 1])) bad('the numbers do not follow the tale'); },
  tvasagor(p, bad) { p.rows.forEach((r) => { const a = inTale(B.PANNKAKAN, r.w), b = inTale(B.ROVAN, r.w), want = a && b ? 'B' : a ? 'P' : b ? 'R' : '?'; if (right(r).w !== want) bad(`wrong tale for ${r.w}: ${right(r).w}, not ${want}`); }); },
  gator(p, bad) { p.rows.forEach((r, i) => { const x = B.RIDDLES.find((q) => q.w === right(r).w); if (!x || !p.say[i].startsWith(x.clues[0])) return bad('the riddle is another one'); if (p.say[i].toLowerCase().includes(x.w.toLowerCase())) bad('the riddle says its answer'); const thing = ['cykeln', 'paraplyet', 'månen', 'tandborsten', 'nyckeln'].includes(x.w); if (!p.say[i].trim().endsWith(thing ? 'Vad är jag?' : 'Vem är jag?')) bad('vem or vad'); }); },
  dockteater(p, bad) { if (p.lv === 1) { p.rows[0].opts.forEach((o) => { if (inTale(B.PANNKAKAN, o.w) !== o.right) bad('in the tale or not: ' + o.w); }); return; } p.rows.forEach((r, i) => { const line = quoted2(p.say[i]), who = B.PLAYERS.filter((x) => x.lines.some((l) => p.say[i].includes(l))); if (who.length !== 1 || right(r).w !== who[0].id) bad(`the line belongs to ${who.map((x) => x.id)}`); if (/kuckeliku|kvack|nöff/i.test(line)) bad('the sound of the animal gives the answer away'); }); },
  ordlangd(p, bad) { p.rows.forEach((r, i) => { if (p.say[i] !== r.opts.map((o) => o.w).join(', ')) bad('the words read are not the row'); if (p.lv === 3) { const n = inOrder(r).map(syll); if (n.some((x, j) => j && x <= n[j - 1])) bad('not from short to long: ' + inOrder(r)); } else if (r.opts.some((o) => !o.right && syll(o.w) >= syll(right(r).w))) bad('another word is as long: ' + r.opts.map((o) => o.w)); }); },
  sammansatt(p, bad) { p.rows.forEach((r, i) => { const m = p.say[i].match(/^(\S+) … (\S+)\. Vad blir det\?$/); if (!m || m[1] + m[2] !== right(r).w) bad('the two words do not make ' + right(r).w); if (r.opts.filter((o) => m && o.w === m[1] + m[2]).length !== 1) bad('more than one answer'); if (r.lead.length + p.$('[data-svk-drawn]').length < 1) bad('no parts'); }); },
  stavelser(p, bad) { p.rows.forEach((r, i) => { let want; if (p.lv === 3) { const m = p.say[i].match(/^Säg (\S+)\. Byt ut (\S+) mot (\S+)\./); want = m && m[1].replace(m[2], m[3]); } else { const m = p.say[i].match(/^Säg (\S+)\. .* utan (\S+)\. Vad/); want = m && m[1].replace(m[2], ''); if (p.lv === 1 && m && !m[1].startsWith(m[2])) bad('level 1 takes away the end'); } if (want !== right(r).w) bad(`left is ${want}, not ${right(r).w}`); if (r.opts.filter((o) => o.w === want).length !== 1) bad('more than one answer'); }); },
  klossar(p, bad) { const odd = /(.)\1|sj|tj|stj|skj|ng|nk|rd|rt|rs|rn|rl|ck|x|c|q|z|sk(?=[eiyäö])|g(?=[eiyäö])|^k(?=[eiyäö])/; if (p.lv !== 2) { const rs = p.$('#c [data-svk-soundrow]'); if (rs.length !== p.say.length) bad('rows and words differ'); rs.each((i, e) => { const w = p.$(e).attr('data-vk-w'); if (p.say[i] !== w || Number(p.$(e).attr('data-svk-count')) !== w.length || odd.test(w.replace('tiger', 'tier'))) bad('not one letter a sound: ' + w); if (p.$(e).find('[data-svk-sound]').length < w.length) bad('too few boxes'); if (!p.key[i].includes(`${w.length} ljud`)) bad('the key counts otherwise'); }); } else p.rows.forEach((r, i) => { const m = p.say[i].match(/^(\S+)\. Var hör du (.)/), at = r.opts.findIndex((o) => o.right); if (!m || r.opts.length !== m[1].length || m[1][at] !== m[2] || m[1].split(m[2]).length !== 2) bad('the sound is not there alone: ' + p.say[i]); }); },
  skyltar(p, bad) { p.rows.forEach((r, i) => { const s = B.SIGNS.find((x) => p.say[i] === `${x.need} ${x.q}`); if (!s || s.w !== right(r).w) bad('the sign is another one'); if (['återvinning', 'papperskorg'].includes(right(r).w) && ['återvinning', 'papperskorg'].every((w) => r.opts.some((o) => o.w === w))) bad('two bins in one row'); }); },
  skriva(p, bad) { const o = B.OCCASIONS.filter((x) => p.child.includes(x.card) || p.child.includes(x.head)); if (o.length !== 1) bad('occasion unclear'); else { const have = p.$('#c [data-vk-look] img').map((_, e) => p.$(e).attr('data-vk-pic')).get(); if (have.some((x) => !o[0].list.some((y) => y[1] === x))) bad('an idea of another occasion'); } if (p.$('#c [data-vk-line]').length < (p.lv === 1 ? 4 : 5)) bad('too few lines'); },
  sprak(p, bad) { const n = p.$('#c [data-svk-langcard]').length; if (n !== [4, 6, 3][p.lv - 1]) bad('cards missing'); },
  rattvist(p, bad) { p.rows.forEach((r, i) => { if (!/-rattvist$/.test(right(r).w)) bad('the unfair picture is right'); if (!p.key[i].startsWith('bilden till ' + (r.opts[0].right ? 'vänster' : 'höger'))) bad('the key says the other side'); }); },
  fraga(p, bad) { p.rows.forEach((r, i) => { const q = quoted(p.say[i]), t = B.TALK.find((x) => p.say[i].startsWith(`”${p.lv === 3 ? x.more : x.says}”`)), at = r.opts.findIndex((o) => o.right); if (!t || q.length !== r.opts.length) return bad('the talk is not whole'); if (q[at] !== (p.lv === 3 ? t.fit3 : t.fit)) bad('the number points at another question'); if (p.lv === 3 && !q.includes(t.known)) bad('the answered question is missing'); if (new Set(q).size !== q.length) bad('a question twice'); }); },
  hjalp(p, bad) { p.rows.forEach((r, i) => { if (p.lv === 3) { const q = quoted(p.say[i]), x = B.ASK.find((a) => p.say[i].startsWith(a.sit)); if (!x || q[r.opts.findIndex((o) => o.right)] !== x.right) bad('the number points at another sentence'); return; } const h = B.HELPERS.filter((x) => x.lines.some((l) => l[0] === p.say[i])); if (h.length !== 1 || h[0].id !== right(r).w) bad('another helper'); else if ((r.lead[0] || 'art:' + r.art) !== h[0].lines.find((l) => l[0] === p.say[i])[1]) bad('the picture of the row belongs to another line'); }); },
  fakta(p, bad) { const all = p.part(/^Läs texten/).toLowerCase().split('\n'); p.rows.forEach((r, i) => { const who = (p.key[i].match(/\(([A-ZÅÄÖ][a-zåäö]+)\)$/) || [0, '?'])[1].toLowerCase(), txt = all.find((x) => x.startsWith(who)) || '', w = right(r).w, st = { kvist: 'kvistar', kotte: 'kottar', svamp: 'svamp', snigel: 'sniglar', måne: 'natten', träd: 'träd', skog: 'skogen', barr: 'barr', boll: 'boll', lövhög: 'hög med löv', kupa: 'kupan', löv: 'löv', blomma: 'blomma', honung: 'honung', 6: 'sex ben', 4: 'fyra vingar' }[w]; if (!st || !txt.includes(st)) bad('the text does not say it: ' + w); if (/^\d/.test(w) && NUMWORD[p.key[i].split(' ')[0]] !== Number(w)) bad('the key has another number'); r.opts.filter((o) => !o.right && !/^\d/.test(o.w)).forEach((o) => { if (new RegExp('[^a-zåäö]' + o.w + '(en|n|et|t|ar|or)?[^a-zåäö]').test(txt)) bad(`the text says ${o.w} too`); }); if (!p.key[i]) bad('no key'); }); },
  stegforsteg(p, bad) { p.rows.forEach((r) => { const n = inOrder(r).map((w) => Number(w.slice(-1))); if (n.some((x, i) => i && x <= n[i - 1])) bad('the steps are out of order'); if (r.opts.every((o, i) => o.order === i + 1)) bad('the pictures already stand in order'); }); },
  medier(p, bad) { const re = { bok: /sid(a|an|orna)\b/, film: /skärm|rör sig|på paus/, ljud: /hörlur|inga bilder|lyssnar|högtalaren läser|inspelad röst/ }; p.rows.forEach((r, i) => { const hit = Object.keys(re).filter((k) => re[k].test(p.say[i].toLowerCase())); if (hit.length !== 1 || hit[0] !== right(r).w) bad(`line fits ${hit}: ${p.say[i]}`); }); },
  affisch(p, bad) { p.rows.forEach((r, i) => { if (p.lv === 1) { if ((/!$/.test(p.say[i]) ? 'vill' : 'berattar') !== right(r).w) bad('poster or story'); return; } const x = B.POSTERS.find((q) => p.say[i].includes(`”${q.title}”`)); if (!x || x.do[0] !== right(r).w) bad('another poster'); const T = ['vattna', 'tvätta händerna']; if (T.includes(right(r).w) && T.every((w) => r.opts.some((o) => o.w === w))) bad('the tap waters flowers too'); }); },
  rorelse(p, bad) { const V = (v) => B.VERBS.find((x) => x.v === v); p.rows.forEach((r, i) => { const vs = p.lv === 3 ? p.say[i].match(/^Först (\S+), sedan (\S+)\.$/).slice(1).map(V) : [V(p.say[i].split('.')[0].toLowerCase())], o = p.lv === 3 ? inOrder(r) : [right(r).w]; vs.forEach((v, j) => { if (v.who !== o[j]) bad('another animal'); r.opts.filter((x) => x.w !== v.who).forEach((x) => { if (v.also.includes(x.w)) bad(`${x.w} can ${v.v} too`); }); }); }); },
  valjabok(p, bad) { p.rows.forEach((r, i) => { const b = B.BOOKS.find((x) => p.say[i].startsWith(x.wish)); if (!b || b.title !== right(r).w) bad('another book'); r.opts.forEach((o) => { if (!p.say[i].includes(`”${o.w}”`)) bad('a title is not read'); }); }); },
  favoritbok(p, bad) { if (p.$('#c [data-svk-reason]').length !== 4) bad('four reasons'); if (p.$('#c [data-vk-draw]').length !== (p.lv === 1 ? 1 : 2)) bad('drawing boxes'); },
  bok(p, bad) { if (p.$('#c [data-vk-draw]').length !== p.lv) bad('drawing boxes'); },
  rakna(p, bad) { p.$('#c [data-svk-story]').each((i, e) => { const n = (p.say[i].match(/\d+/g) || []).map(Number), less = /kvar\?$/.test(p.say[i]), t = less ? n[0] - n[1] : n[0] + n[1]; if (n.length !== 2 || t < 1 || t > 10) bad('the numbers of the story'); if (!p.key[i].split('\n')[0].endsWith(`= ${t}`)) bad('the key counts otherwise'); const a = p.$(e).find('[data-svk-answer]').attr('data-svk-answer'), q = p.$(e).find('[data-svk-eq]').attr('data-svk-eq'); if (p.lv < 3 ? Number(a) !== t : q !== `${n[0]}${less ? '-' : '+'}${n[1]}=${t}`) bad('the page counts otherwise'); if (p.lv === 1) { const g = p.$(e).find('[data-svk-group]').map((_, x) => p.$(x).find('img').length).get(); if (g.join() !== n.join()) bad('the pictures are not the numbers'); } }); if (p.$('#c [data-svk-story]').length !== 2) bad('two stories'); },
  vanligaord(p, bad) { p.rows.forEach((r, i) => { if (p.lv === 3) { const q = quoted(p.say[i]), x = B.BETTER.find((b) => p.say[i].includes(`Någon säger: ”${b.bad}”`)); if (!x || q[r.opts.findIndex((o) => o.right)] !== x.good || x.sour.includes(x.good)) bad('the kind sentence is another one'); if (/sluta|stopp/i.test(x.bad)) bad('stop may always be said'); return; } const s = p.say[i].replace(/”/g, ''), g = B.WARM.concat(B.WARM2).includes(s), h = B.HURT.concat(B.HURT2).includes(s); if (g === h || right(r).w !== (g ? 'glad' : 'ledsen')) bad('glad or ledsen: ' + s); }); if (!/116 111/.test(p.teacher)) bad('no helpline'); },
  material(p, bad) { if (p.lv === 3) { if (p.$('#c [data-svk-mat]').length !== 8) bad('eight materials'); return; } const l = p.$('#c [data-svk-left]').map((_, e) => p.$(e).attr('data-svk-left')).get(), r = p.$('#c [data-svk-rightcol]').map((_, e) => p.$(e).attr('data-svk-rightcol')).get(); if (l.slice().sort().join() !== r.slice().sort().join() || new Set(l).size !== l.length) bad('left and right do not pair'); l.forEach((x, i) => { if (r[i] === x) bad('a pair straight across'); if (!p.key[i].includes(`(rad ${r.indexOf(x) + 1} till höger)`)) bad('the key names another row'); }); },
  bildsamtal(p, bad) { const S = { vinter: 'vinter', var: 'vår', sommar: 'sommar', host: 'höst' }; if (p.lv < 3) { const s = p.$('#c [data-svk-scene]').attr('data-svk-scene').split('-')[1]; if (right(p.rows[0]).w !== S[s]) bad('another season'); if (!p.key[0].startsWith(S[s])) bad('the key names another season'); return; } p.rows.forEach((r, i) => { if (!p.key[i].startsWith('bilden till ' + (r.opts[1].right ? 'höger' : 'vänster'))) bad('the key says the other side'); }); const dark = p.$('#c [data-svk-scene]').map((_, e) => p.$(e).html().length).get(); if (dark.length !== 2 || dark[0] === dark[1]) bad('two different pictures'); },
  ljudsaga(p, bad) { const st = p.part(/^Ljudsagan/).split('\n').filter((l) => /^\d+\. /.test(l)); if (st.length !== p.rows.length) bad('story and rows differ'); p.rows.forEach((r, i) => { const s = st[i], loud = /[A-ZÅÄÖ]{4}/.test(s), want = [loud ? 'starkt' : 'svagt']; if (p.lv === 3) want.push(/fort, fort|snabbt|galopp|rusar/.test(s) ? 'snabbt' : /sakta|långsamt/.test(s) ? 'langsamt' : '?'); if (only(r).map((o) => o.w).join() !== want.join()) bad(`${r.w}: ${only(r).map((o) => o.w)} for ${want}`); }); },
  film(p, bad) { if (p.lv === 3) { if (p.$('#c [data-svk-frame]').length !== 4) bad('four frames'); return; } const n = inOrder(p.rows[0]).map((w) => Number(w.slice(-1))); if (n.some((x, i) => i && x <= n[i - 1])) bad('the frames are out of order'); if (!p.facit.includes(p.rows[0].opts.map((o) => o.order).join(', '))) bad('the key numbers otherwise'); },
  lek(p, bad) { if (p.lv === 3) return; const seq = ['blunda', 'ropa', 'leta', 'hittad'], n = inOrder(p.rows[0]).map((w) => seq.indexOf(w)); if (n.some((x, i) => x < 0 || (i && x <= n[i - 1]))) bad('the game is out of order'); if (!p.facit.includes(p.rows[0].opts.map((o) => o.order).join(', '))) bad('the key numbers otherwise'); if (p.lv === 2) p.rows.slice(1).forEach((r) => { const want = /hoppa rep|dragkamp/.test(r.w) ? 'rep' : /hage|rita/.test(r.w) ? 'krita' : /boll|kasta/.test(r.w) ? 'boll' : '?'; if (right(r).w !== want) bad(`${r.w} needs ${want}`); }); if (p.lv === 2) p.part(/^Läs högt/).split('\n').forEach((l, i) => { if (l.toLowerCase().includes(right(p.rows[i + 1]).w)) bad('the line read aloud names the answer'); }); },
  halv(p, bad) {
    if (p.lv === 3) { p.$('#c [data-svk-share]').each((i, e) => { const n = p.$(e).find('img').length, w = p.say[i].match(/har \S+ (\S+) /); if (!w || NUMWORD[w[1]] !== n || n % 2 || !p.key[i].endsWith(`${n / 2} var`)) bad('the share'); }); return; }
    // the cut read from the drawing: through the middle (and from edge to edge) = two equal parts
    p.$('#c [data-vk-opt]').each((_, e) => { const d = p.$(e).find('svg path').last().attr('d').match(/-?[\d.]+/g).map(Number), mid = [(d[0] + d[2]) / 2, (d[1] + d[3]) / 2], half = Math.hypot(mid[0] - 50, mid[1] - 50) < 0.3; if (half !== (p.$(e).attr('data-vk-right') === '1')) bad('the cut is not where the key says'); if (!half && Math.hypot(mid[0] - 50, mid[1] - 50) < 9) bad('nearly the middle'); });
  },
  tarning(p, bad) { p.key.forEach((k) => { const n = k.match(/\d+/g).map(Number); if (p.lv === 3 ? n[0] + n[1] !== n[2] || n[0] > 6 || n[1] > 6 : n.some((x) => x !== n[0]) || n[0] > 6) bad('the example: ' + k); }); if (p.$('#c [data-svk-move]').length !== [3, 4, 4][p.lv - 1]) bad('moves missing'); },
};
/** modes whose lines are questions or a fixed tale, so that two copies may read the same line */
const OWNROWS = ['bildsamtal'];
/** what two copies of a pair have in common and should not */
function alike(a, b, mode) {
  const out = [], both = OWNROWS.includes(mode) ? [] : b.say.filter((x) => a.say.includes(x));
  if (both.length) out.push('a row in both copies: ' + both[0]);
  if (b.at.length > 1 && b.at.join() === a.at.join()) out.push('the same order of answers');
  return out;
}
function faults(html, extra) {
  const f = [], bad = (m) => f.push(m), p = read(html, extra), raw = (html + extra).replace(/src="[^"]*"/g, '');
  if (/undefined|NaN|\[object|null/.test(raw)) bad('a hole in the text');
  if ((p.teacher.match(/”/g) || []).length % 2 || /["“„]/.test(p.teacher)) bad('quotes');
  if (/ {2}(?! )\S/.test(p.child)) bad('two spaces');
  if (/[a-zåäö]\.[A-ZÅÄÖ]|\?\.|!\.|,,| ,| \.(?!\.)/.test(p.teacher)) bad('punctuation: ' + (p.teacher.match(/.{12}([a-zåäö]\.[A-ZÅÄÖ]|\?\.|!\.|,,| ,| \.(?!\.)).{6}/) || [''])[0]);
  if (!p.facit) bad('no Facit');
  if (!C[p.mode]) bad('no check for ' + p.mode);
  p.rows.forEach((r, i) => { const n = only(r).length; if (n !== r.need) bad(`row ${i}: ${n} right for ${r.need}`); const o = only(r).map((x) => x.order).filter(Boolean).sort((a, b) => a - b); if (o.length && o.join() !== o.map((_, j) => j + 1).join()) bad('the numbers are not 1, 2, 3 …'); if (new Set(r.opts.map((x) => x.w)).size !== r.opts.length) bad('an answer twice in a row'); });
  const pics = p.$('#c [data-vk-opt] img, #c [data-vk-look] img').filter((_, e) => !p.$(e).attr('data-svk-again') && !p.$(e).closest('[data-svk-panel]').length).map((_, e) => p.$(e).attr('data-vk-pic')).get(), dup = pics.find((x, i) => pics.indexOf(x) !== i); if (dup) bad('a picture twice: ' + dup);
  if (p.rows.length > 1 && p.say.length && p.say.length !== p.rows.length && !['stegforsteg', 'lek'].includes(p.mode)) bad(`${p.say.length} lines read for ${p.rows.length} rows`);
  if (C[p.mode]) try { C[p.mode](p, bad); } catch (e) { bad('the page cannot be read: ' + e.message); }
  return { f, p };
}

(async () => {
  const t0 = Date.now(), types = {}, sv = require(path.join(WG, 'i18n/strings.sv.json')), titles = {};
  for (const x of Object.values(sv.types || sv)) if (x && x.title) titles[x.title] = (titles[x.title] || 0) + 1;
  for (const id of IDS) {
    let t; try { t = loadType(id); } catch (e) { ok(false, `${id} does not load: ${e.message}`); continue; } types[id] = t;
    const S = resolveStrings(id, 'sv', t), sOf = (l, s = 1) => { const s0 = withLevelInstruction(S, id, l, 'sv'); return t.copyStrings ? t.copyStrings(s0, { locale: 'sv', difficulty: l, variant: s, seedVariant: s }) : s0; }, ins = [1, 2, 3].map((l) => sOf(l).instruction), sk = t.skillSentence && t.skillSentence.sv;
    if (CODE[id]) {   // the maker keeps its own strings; the copies of the wave have these
      const T0 = Array.from({ length: REG[id].copies || 1 }, (_, k) => sOf(LV(id)[0], k + 1)); ok(S.title !== T0[0].title && new Set(T0.map((x) => x.title)).size === T0.length && T0.every((x) => x.title.startsWith(REG[id].title) && x.title.length <= 70 && !titles[x.title]), `${id} titles`);
      ok(LV(id).every((l) => ins[l - 1] === REG[id].lv[l - 1] && ins[l - 1].length <= 78) && new Set(LV(id).map((l) => ins[l - 1])).size === LV(id).length, `${id} level instructions`); ok(sk && sk.full.length >= 120 && sk.full.length <= 170, `${id} skill sentence ${sk && sk.full.length}`);
      const m0 = t.copyStrings(S, { locale: 'de', difficulty: 2 }), m1 = t.copyStrings(S, { locale: 'sv', difficulty: 2, theme: 'animals' }); ok(m0 === S && m1 === S, `${id} changes the title of another page`); continue;
    }
    ok(S.title === REG[id].title && S.title.length <= 70, `${id} title: ${S.title}`); ok(titles[S.title] === 1, `${id} title used ${titles[S.title]} times`);
    const own = [1, 2, 3].map((l) => withLevelInstruction(S, id, l, 'sv')); ok(new Set(ins).size === 3 && REG[id].lv.every((x, l) => (Array.isArray(x) ? own[l].title === x[0] && !own[l].printTitle && x[1] === ins[l] : x === ins[l])), `${id} level instructions`); own.forEach((o, l) => ok(o.title.length <= 70 && (!o.printTitle || o.printTitle.replace(/\u00a0/g, ' ') === o.title), `${id} L${l + 1} printed title`)); ok(sk && sk.full.length >= 120 && sk.full.length <= 170, `${id} skill sentence ${sk && sk.full.length}`);
    if (NEW[id]) { let threw = false; try { t.build({ difficulty: 1, locale: 'de' }, { rng: makeRng(1) }); } catch (e) { threw = true; } ok(threw && t.onlyLocales.join() === 'sv', `${id} prints another language`); }
  }
  /* pages and tells */
  let pages = 0; const clean = {};
  for (const id of IDS) for (const lv of LV(id)) {
    if (!types[id]) continue;
    const seen = {}, pos = {}, sigs = [], pairs = {}; let last = null, long = 0, spoken = 0, three = 0;
    for (let s = 1; s <= SEEDS; s++) {
      let b; try { b = build(types[id], lv, s); } catch (e) { seen['throws: ' + e.message] = s; continue; }
      if (s < 5) { const w = types[id].build({ theme: null, difficulty: lv, locale: 'sv' }, { rng: makeRng(instanceSeed({ typeId: id, theme: null, difficulty: lv, seedEpoch: 1, variant: s })), variant: s + 7, seedVariant: s }); if (w.bodyHtml !== b.bodyHtml) seen['the wave numbers its copies through the levels and gets another page'] = s; }
      pages++; const { f, p } = faults(b.bodyHtml, b.extraPages[0].bodyHtml); f.forEach((x) => { seen[x] = seen[x] || s; }); if (s === 1) clean[id + lv] = b;
      sigs.push(b.bodyHtml.replace(/src="[^"]*"/g, '') + (p.say.join() || p.parts.map((x) => x.text).join()));
      const at = p.rows.filter((r) => r.need === 1).map((r) => { let j = r.opts.findIndex((o) => o.right), k = r.opts.length; if (p.mode === 'klossar') { j = j === 0 ? 0 : j === k - 1 ? 2 : 1; k = 3; } /* first, in the middle, last */ (pos[k] = pos[k] || Array(k).fill(0))[j]++; return j; });
      if (s % 2) last = { say: p.say, at }; else if (last) {
        alike(last, { say: p.say, at }, p.mode).forEach((x) => { pairs[x] = s; });
      }
      if (at.some((x, i) => i > 1 && x === at[i - 1] && x === at[i - 2])) three++;
      if (['fraga', 'hjalp', 'vanligaord'].includes(p.mode)) p.rows.forEach((r, i) => { const q = quoted(p.say[i] || ''); if (q.length < 2) return; spoken++; const j = r.opts.findIndex((o) => o.right); if (q.every((x, m) => m === j || x.length < q[j].length)) long++; });
    }
    ok(!Object.keys(seen).length, `${id} L${lv}: ${Object.entries(seen).slice(0, 4).map(([m, s]) => `${m} (seed ${s})`).join(' | ')}`);
    ok(!Object.keys(pairs).length, `${id} L${lv} pair: ${Object.entries(pairs).slice(0, 3).map(([m, s]) => `${m} (copy ${s})`).join(' | ')}`);
    let same = 0; for (let i = 0; i + 4 < sigs.length; i++) if (new Set(sigs.slice(i, i + 5)).size < 5) same++; ok(!same, `${id} L${lv}: ${same} runs of five copies with a repeat`);
    if (REG[id].mode !== 'fakta' && !(REG[id].mode === 'tvasagor' && lv === 2)) /* few things are in both tales */ for (const [k, a] of Object.entries(pos)) { const n = a.reduce((x, y) => x + y, 0); if (n > 300) ok(a.every((x) => x / n > 0.6 / k && x / n < 1.4 / k), `${id} L${lv} places ${a.map((x) => (x / n).toFixed(2))}`); }
    if (!['fakta', 'klossar'].includes(REG[id].mode)) ok(three / SEEDS < 0.02, `${id} L${lv}: the same place three times running on ${three} pages`);
    if (spoken) { const k = lv === 1 || REG[id].mode === 'vanligaord' ? 2 : 3; ok(long / spoken < 1.45 / k + 0.02, `${id} L${lv}: the right sentence is the longest in ${(100 * long / spoken).toFixed(0)} %`); }
  }
  console.log(`pages: ${pages} built and read (${SEEDS} seeds a level)`);
  /* poisons on the page side */
  let kill = 0, pois = 0; const judge = (n, hit) => { pois++; if (hit) kill++; ok(hit, `POISON ${n} survived`); };
  if (!args.includes('--no-poison')) {
    const swap = (h, a, b) => { if (!h.includes(a)) throw new Error('nothing to spoil: ' + a.slice(0, 40)); return h.replace(a, b); };
    for (const [k, b] of Object.entries(clean)) {
      const id = k.slice(0, 5), lv = k.slice(5), H = b.bodyHtml, X = b.extraPages[0].bodyHtml, F = (h, x) => faults(h, x).f;
      ok(!F(H, X).length, `CONTROL ${id} L${lv} is not clean`);
      const rs = read(H, X).rows;
      if (rs.length) {
        judge(`${id} L${lv} the right answer taken away`, F(swap(H, ' data-vk-right="1"', ''), X).length > 0);
        // the answer moved to the next picture of the row: only the words can tell
        const $ = cheerio.load(H, null, false); const row = $('[data-vk-row]').filter((_, r) => $(r).attr('data-vk-need') === '1' && $(r).find('[data-vk-opt]').length > 1).first();
        if (row.length) { const o = row.find('[data-vk-opt]'), j = o.toArray().findIndex((e) => $(e).attr('data-vk-right')); o.eq(j).removeAttr('data-vk-right'); o.eq((j + 1) % o.length).attr('data-vk-right', '1'); judge(`${id} L${lv} another answer marked`, F($.html(), X).length > 0); }
        const $2 = cheerio.load(H, null, false), r2 = $2('[data-vk-order="1"]').first(); if (r2.length) { const q = r2.closest('[data-vk-row]').find('[data-vk-order="2"]'); r2.attr('data-vk-order', '2'); q.attr('data-vk-order', '1'); judge(`${id} L${lv} two numbers changed over`, F($2.html(), X).length > 0); }
      }
      judge(`${id} L${lv} a hole in the teacher's text`, F(H, X.replace('</div></div>', ' undefined</div></div>')).length > 0);
    }
    const one = (id, lv, n, fn) => { const b = clean[id + lv]; if (!b) return; const [h, x] = fn(b.bodyHtml, b.extraPages[0].bodyHtml); judge(`${id} L${lv} ${n}`, faults(h, x).f.length > 0); };
    one('K-821', 2, 'a wrong sum in the key', (h, x) => [h, x.replace(/= (\d+)/, (m, d) => '= ' + (Number(d) + 1))]);
    one('K-087', 3, 'a wrong half in the key', (h, x) => [h, x.replace(/(\d+) var/, (m, d) => Number(d) + 1 + ' var')]);
    one('K-916', 1, 'a word with one sound less', (h, x) => [h.replace(/data-svk-count="(\d)"/, (m, d) => `data-svk-count="${d - 1}"`), x]);
    one('K-082', 2, 'a wrong row in the key', (h, x) => [h, x.replace(/\(rad (\d) till/, (m, d) => `(rad ${(Number(d) % 5) + 1} till`)]);
    one('K-086', 2, 'the line read aloud names the answer', (h, x) => [h, x.replace('Vad behövs?', 'Vad behövs? (krita, boll, rep)')]);
    one('K-081', 1, 'no helpline', (h, x) => [h, x.replace('116 111', '')]);
    one('K-088', 3, 'a wrong example', (h, x) => [h, x.replace(/(prick(?:ar)?): (\d+)/, (m, w, d) => w + ': ' + (Number(d) + 1))]);
    one('K-945', 1, 'the text says something else', (h, x) => [h, x.replace(/(<div data-vk-adult="1" data-vk-readaloud="1"[^>]*>)[^<]*/, '$1Här står ingenting.')]);
    const chg = (a, b) => (h, x) => [h.replace(a, b), x], chx = (a, b) => (h, x) => [h, x.replace(a, b)];
    for (const lv of [1, 2, 3]) {
      one('G1-539', lv, 'another picture in the code', (h, x) => { const $ = cheerio.load(h, null, false), e = $('[data-svk-code]').first(); e.attr('data-vk-w', 'pingvin').find('img').attr('data-vk-pic', 'animals/penguin'); return [$.html(), x]; });
      one('G1-539', lv, 'a box to write in gone', chg('data-svk-write="1"', '')); one('G1-539', lv, 'the answer beside the code', (h, x) => [h.replace('Rita det du läste', 'Rita ' + x.match(/data-svk-card="([^"]*)"/)[1]), x]);
      one('G1-539', lv, 'the answer read aloud', (h, x) => [h, x.replace(/(data-vk-readaloud="1"[^>]*>)/, (m) => m + x.match(/data-svk-card="([^"]*)"/)[1] + ', ')]); one('G1-539', lv, 'the card of another word', chx(/data-svk-card="[^"]*"/, 'data-svk-card="ko"'));
      one('G1-539', lv, 'a wrong letter in Facit', chx(/ = [A-ZÅÄÖ]/, ' = X')); one('G1-539', lv, 'the clue says it', (h, x) => [h, x.replace('Ledtråd: ', 'Ledtråd: ' + x.match(/data-svk-card="([^"]*)"/)[1] + '. ')]);
    }
    one('G1-539', 1, 'a wrong letter in the key', chg(/(data-svk-keyletter="[^"]*"[^>]*>)[^<]*/, '$1X')); one('G1-539', 2, 'a loose letter changed', chg(/data-svk-loose="[^"]*"/, 'data-svk-loose="Y"')); one('G1-539', 3, 'a letter to choose gone', chg(/data-svk-choice="[^"]*"/, '')); one('G1-539', 3, 'no key to cut out', chx('data-svk-helpkey', 'data-x'));
    one('K-613', 2, 'a day too many', chg('data-svk-day="31"', 'data-svk-day="32"')); one('K-613', 2, 'the week begins on Sunday', chg('>måndag<', '>söndag<')); one('K-613', 2, 'a year on the page', chg('Det här hände i augusti', 'Det här hände i augusti 2026')); one('K-613', 2, 'the wrong length in Facit', chx('har 31 dagar', 'har 30 dagar')); one('K-613', 2, 'the wrong month after it', chx('kommer september', 'kommer oktober')); one('K-613', 2, 'a feast', chx('Att prata om', 'Att prata om: påsk'));
    judge('a row in both copies', alike({ say: ['a', 'b'], at: [0, 1] }, { say: ['c', 'a'], at: [1, 0] }, 'gator').length === 1); judge('the same order of answers twice', alike({ say: ['a'], at: [0, 1, 1] }, { say: ['c'], at: [0, 1, 1] }, 'gator').length === 1);
    one('K-944', 2, 'the duck says its sound', (h, x) => [h, x.replace(/”([^”]*)”/g, '”Kvack, $1”')]);
    ok(rhyme('katt') === rhyme('hatt') && rhyme('docka') === rhyme('klocka') && rhyme('katt') !== rhyme('hus'), 'the rhyme rule'); ok(syll('nyckelpiga') === 4 && syll('ko') === 1, 'the syllable rule');
  }
  /* render */
  let ren = 0, swept = 0;
  if (!args.includes('--no-render')) {
    const puppeteer = require(require.resolve('puppeteer', { paths: [WG] })), { renderInstance } = require(path.join(WG, 'render', 'render-instance.js'));
    const OUT = fs.mkdtempSync(path.join(os.tmpdir(), 'sv-lit-k-')), browser = await puppeteer.launch({ headless: 'new' }), page = await browser.newPage();
    const put = (h, x) => page.evaluate(async (a, b) => { document.querySelector('main.ws-body').innerHTML = a; if (b !== null) document.querySelector('[data-lcs-extra-page] [data-vk-adultpage]').outerHTML = b; await Promise.all([...document.images].map((i) => i.decode().catch(() => 0))); }, h, x);
    try {
      let k = 0;
      for (const id of IDS) for (const lv of LV(id)) {
        const t = types[id]; if (!t) continue; const s0 = withLevelInstruction(resolveStrings(id, 'sv', t), id, lv, 'sv'), s = t.copyStrings ? t.copyStrings(s0, { locale: 'sv', difficulty: lv, variant: 1, seedVariant: 1 }) : s0;
        let r; try { r = await renderInstance({ type: t, theme: null, difficulty: lv, locale: 'sv', strings: { title: s.title, instruction: s.instruction, ...(s.printTitle ? { printTitle: s.printTitle } : {}), source: 'locale' }, variant: 1, page, outDir: OUT, baseName: 'x' }); } catch (e) { ok(false, `${id} L${lv} render: ${e.message}`); continue; }
        ren++; const f = [].concat(r.qa.lints || [], r.qa.verify || []); ok(!f.length, `${id} L${lv} render: ${f.slice(0, 3).join(' | ')}`);
        const bad = []; for (let v = 2; v <= SWEEP; v++) { const b = build(t, lv, v); await put(b.bodyHtml, b.extraPages[0].bodyHtml); swept++; for (const x of await t.verify(page)) bad.push(`copy ${v}: ${x}`); } ok(!bad.length, `${id} L${lv} layout: ${bad.slice(0, 3).join(' | ')}`);
        if (id === 'K-945' && lv === 2 && !args.includes('--no-poison')) {
          const b = build(t, lv, 1), P = async (n, fn, re) => { await put(b.bodyHtml, b.extraPages[0].bodyHtml); await page.evaluate(fn); const g = await t.verify(page); judge('render: ' + n, g.some((x) => re.test(x))); };
          await put(b.bodyHtml, b.extraPages[0].bodyHtml); ok(!(await t.verify(page)).length, 'CONTROL render is not clean');
          await P('a picture of 30 px', () => { const i = document.querySelector('[data-vk-opt] img'); i.style.width = i.style.height = '30px'; }, /a picture 30 px/);
          await P('a cell pushed over the next', () => { document.querySelector('[data-vk-opt]').style.left = '160px'; }, /./);
          await P('a picture twice', () => { const a = document.querySelectorAll('[data-vk-opt] img'); a[1].dataset.vkPic = a[0].dataset.vkPic; }, /a picture twice/);
          await P('small print for the teacher', () => { document.querySelector('[data-lcs-extra-page] [data-vk-adult]').style.fontSize = '11px'; }, /11 pt/);
          await P('a word out of its box', () => { document.querySelector('.vk-word').style.marginLeft = '900px'; }, /leaves its box|page|collid/);
          await P('a right answer gone', () => document.querySelector('[data-vk-right]').removeAttribute('data-vk-right'), /0 right answers/);
        }
        k++;
      }
    } finally { await browser.close(); fs.rmSync(OUT, { recursive: true, force: true }); }
    console.log(`render: ${ren} pages through the print pipeline, ${swept} more copies measured`);
  }
  console.log(`poisons killed: ${kill} of ${pois}`);
  console.log(`${fails.length ? 'FAIL' : 'PASS'}: ${pass} assertions passed, ${fails.length} failed (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  fails.slice(0, Number(process.env.GATE_SHOW || 40)).forEach((x) => console.log('  x ' + x.slice(0, 330)));
  process.exit(fails.length ? 1 : 0);
})();
