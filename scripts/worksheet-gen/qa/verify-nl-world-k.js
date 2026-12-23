#!/usr/bin/env node
/**
 * verify-nl-world-k.js: the gate of batch nl-world-k (Dutch groep 2 kleuters, the world around us, Daily Teaching System,
 * 2026-12-23): the native pages of types/_shared/native/nl.world-k.js and the new types of types/_shared/nl-world-k-new.js.
 *
 *   node qa/verify-nl-world-k.js [--seeds=400] [--only=K-973,...] [--no-render] [--no-poison]
 *
 *   1  registry   every type loads and prints Dutch; new types refuse other languages; title <= 70 and once in the Dutch
 *                 strings; three instructions <= 90; its own skill sentence 40-80; ages 5-7
 *   2  pages      SEEDS seeds a level, read from the finished sheet and its teacher page (rules P1-P12 below)
 *   3  batch      over copies 1-5: the copies differ, the places of the answers differ, level 3 is not level 2 again, the
 *                 longest of three spoken answers is the right one in 28-38 % (at most half within one type)
 *   4  render     every rendered lint of the kit on a sample, and spoiled pages that must fail there
 *   5  poisons    every rule fails on a spoiled page, beside a clean control
 */
'use strict';
const path = require('path'), fs = require('fs'), WG = path.join(__dirname, '..');
const cheerio = require(require.resolve('cheerio', { paths: [WG] }));
const { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js')), { loadType } = require(path.join(WG, 'lib', 'load-types.js'));
const { NATIVE, NEW } = require(path.join(WG, 'types/_shared/native/_nl-world-k-pages.js'));
const args = process.argv.slice(2), opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', 400)), ONLY = opt('only', '').split(',').filter(Boolean), REG = { ...NATIVE, ...NEW }, IDS = Object.keys(REG).filter((x) => !ONLY.length || ONLY.includes(x));
let pass = 0; const fails = new Map(), bad = (m) => fails.set(m, (fails.get(m) || 0) + 1), ok = (c, m) => { if (c) pass++; else bad(m); return c; };
const n = (s) => String(s || '').replace(/[\u00a0\u202f]/g, ' ').replace(/\u00ad/g, '').replace(/[ \t]+/g, ' ').trim(), low = (s) => n(s).toLowerCase();
const build = (t, lv, s) => t.build({ theme: null, difficulty: lv, locale: 'nl' }, { rng: makeRng(instanceSeed({ typeId: t.id, theme: null, difficulty: lv, seedEpoch: 1, variant: s })), variant: s, seedVariant: s });

/** the finished page, read as the child and the teacher see it */
function read(b) {
  const $ = cheerio.load(`<div id="c">${b.bodyHtml.replace(/<style>[\s\S]*?<\/style>/g, '')}</div><div id="t">${b.extraPages[0].bodyHtml}</div>`);
  const P = {}; $('#t [data-svk-part]').each((_, e) => { P[n($(e).find('[data-vk-adultlabel]').text())] = $(e).find('[data-vk-adult]').text(); });
  const say = {}, spoken = {}; let at = null;
  for (const l of (P['Voorlezen, rij voor rij'] || '').split('\n')) { const m = /^(\d+)\. (.*)$/.exec(n(l)); if (m) { at = m[1]; say[at] = m[2].replace(/^De rij met (de|het) [^:]+: /, ''); } else if (at && /1: .* · 2: /.test(l)) spoken[at] = n(l).split(' · ').map((x) => x.replace(/^\d: /, '')); }
  const rows = $('#c [data-vk-row]').map((i, r) => {
    const o = $(r).find('[data-vk-opt]').map((__, e) => ({ w: n($(e).attr('data-vk-w')), h: $(e).html(), right: $(e).attr('data-vk-right') === '1', order: Number($(e).attr('data-vk-order') || 0) })).get(), num = n($(r).find('.vk-num').first().text()) || n($(r).parent().children('.vk-num').first().text());
    const pics = (x) => $(x).find('[data-nwk-pic],[data-vk-pic]').addBack('[data-nwk-pic],[data-vk-pic]').map((__, e) => $(e).attr('data-nwk-pic') || $(e).attr('data-vk-pic')).get();
    return { need: Number($(r).attr('data-vk-need')), link: !!$(r).attr('data-nwk-link'), o, num, w: n($(r).attr('data-vk-w')), look: $(r).find('[data-vk-look]').map((__, e) => pics(e).join('+')).get(), all: pics(r).join('+') || $(r).html(), sign: $(r).find('[data-svk-sign]').attr('data-svk-sign') || '' };
  }).get();
  const words = $('#c *').filter((_, e) => $(e).children().length === 0 && /[a-zà-ÿ]{3,}/i.test($(e).text()) && !$(e).closest('[data-svk-col]').length).map((_, e) => n($(e).text())).get();
  const table = $('#c [data-svk-col]').map((_, e) => ({ id: $(e).attr('data-svk-col'), t: n($(e).find('.vk-label').text()) })).get();
  return { P, say, spoken, rows, words, table, raw: b.bodyHtml, teacher: n($('#t').text()), full: $('#t').text(), b };
}
const kind = (r) => (r.link ? 'lijn' : r.o.some((x) => x.order) ? 'orde' : r.need === 1 ? 'kies' : 'alle');
const DUIM = (r) => r.o.every((x) => /^duim /.test(x.w)), CIJF = (r) => r.o.every((x) => /^[123]$/.test(x.w));
const pat = (p) => p.rows.map((r) => (kind(r) === 'lijn' || kind(r) === 'orde' ? r.o.map((x) => x.order).join('') : r.o.map((x) => (x.right ? 'R' : '.')).join(''))).join('|');

/* ---------------------------------------------------------------- the rules of one page: name -> (page, id, level) => fault or '' */
const STOPW = new Set('een het van met een voor aan niet dit dat deze die wel zijn haar hem naar bij ook maar als dan wat wie waar kind kinderen juf iets iemand samen twee drie vier heel jij jouw mijn onze doen gaan maken eigen goed goede meer over onder door uit een nog moet mag weg toe'.split(' '));
const stem = (w) => low(w).replace(/[^a-zà-ÿ ]/g, ' ').split(' ').filter((x) => x.length > 3 && !STOPW.has(x)).map((x) => x.replace(/(en|je|jes|s|t)$/, ''));
const MAGZEGGEN = ['K-962', /* the season is the question, the tree in that season the answer */ 'K-967', /* the shadow of the thing named */ 'K-960', /* listen and find the picture of the sentence */ 'K-218', 'K-714', 'K-991', /* both things of the row are named: which comes first */ 'K-874', /* the voice in brackets is for the teacher */ 'K-970', /* an adult stands there: that is what one has to hear */ 'K-215', /* the part of the child is named, the part of the animal is the answer */ 'K-980' /* both columns are named */];
const NIETSAMEN = [['de spieren', 'de knie', 'K-096'], ['water geven', 'regen', 'K-304'], ['een schudbeker', 'een regenkoker', 'K-784'], ['een baby', 'een baby die kruipt', 'G1-756']];
const FOUT = [[/zwarte piet/i, 'Zwarte Piet'], [/indiaan|eskimo/i, 'an old word for a people'], [/(mama|papa) (en|of) (papa|mama)|je moeder en je vader|je vader en je moeder/i, 'the one kind of family'], [/\bstout(e|erd)?\b/i, 'a child is called naughty'], [/\bhuidskleur|\bblanke?\b/i, 'skin'], [/\bz['’]n\b|\bnou\b/i, 'spoken Dutch in print'], [/\bgroep [3-8]\b/i, 'another year'], [/\bgemakkelijk zat|natuurlijk weet/i, 'a sneer'], [/ {2,}|\s[,.;:!?](?!\.)|\.\.(?!\.)|,,/, 'spacing or doubled marks']];
const NUMMERS = { 'Veilig Thuis': '0800-2000', politie: '0900-8844', Kindertelefoon: '0800-0432' };
const RULES = {
  P1: (p) => (/undefined|NaN|\[object|\$\{/.test(p.raw + p.full) ? 'broken text on the page' : ''),
  P2: (p, id) => { for (const r of p.rows) { const k = kind(r), R = r.o.filter((x) => x.right).length; if (k === 'lijn' ? r.o.length !== r.need : R !== r.need) return `row ${r.num}: ${R} right answers, ${r.need} asked`; if (k === 'kies' && r.o.length < 2) return 'one choice only'; if (k !== 'lijn' && k !== 'orde' && R === r.o.length) return `row ${r.num}: all choices are right`; if (new Set(r.o.map((x) => x.w + x.h)).size !== r.o.length && k !== 'lijn' && id !== 'K-153' /* three equal pictures and one with a fault */) return `row ${r.num}: the same choice twice`; } return ''; },
  P3: (p) => { for (const r of p.rows) { if (!/orde|lijn/.test(kind(r))) continue; const q = r.o.map((x) => x.order), s = q.join(), up = q.slice().sort((a, b) => a - b); if (up[0] < 1 || up[0] > 2 || up.some((x, i) => x !== i + up[0])) return `row ${r.num}: the order is not 1 to ${q.length}: ${s}`; if (s === up.join() ) return `row ${r.num}: the pictures stand in the right order already`; if (kind(r) === 'orde' && q.length > 3 && s === up.reverse().join()) return `row ${r.num}: only turned round: ${s}`; } return ''; },
  P4: (p) => { const K = p.P.Antwoorden, NTH = ['eerste', 'tweede', 'derde', 'vierde', 'vijfde']; if (!p.rows.length) return ''; if (!K) return 'no answers for the teacher';
    const full = (x, r) => (CIJF(r) ? 'nummer ' + x.w : p.table.some((c) => c.id === x.w) ? p.table.find((c) => c.id === x.w).t : x.w), toks = (w) => low(w).replace(/[^a-zà-ÿ0-9’ ]/g, ' ').split(' ').filter(Boolean);
    for (const r of p.rows) { const line = kind(r) === 'kies' && r.num && p.rows.length > 1 ? K.split(/ · |\n/).map(n).filter((l) => l.startsWith(r.num + ': ')).join(' ') : K; if (kind(r) === 'kies' && !line) return `no answer for row ${r.num}`;
      if (kind(r) === 'orde' || kind(r) === 'lijn') { for (const x of r.o) if (!low(K).includes(low(x.w).replace(/\.$/, ''))) return `the key does not name “${x.w}”`; if (kind(r) === 'orde') { const lk = p.rows.length > 1 ? low(K.split('\n').find((l) => n(l).startsWith(r.num + ': ')) || K) : low(K), at = r.o.slice().sort((x, y) => x.order - y.order).map((x) => lk.indexOf(low(x.w))); if (new Set(r.o.map((x) => x.w)).size === r.o.length && at.some((q, i) => i && q < at[i - 1] && !r.o.some((y, j) => r.o.some((z) => z !== y && low(z.w).includes(low(y.w)))))) return 'the key has another order'; } continue; }
      const wrong = new Set(r.o.filter((x) => !x.right).flatMap((x) => toks(full(x, r)))), have = new Set(toks(line)); for (const x of r.o) { if (!x.right) continue; const own = toks(full(x, r)).filter((t) => !wrong.has(t)), nth = have.has(NTH[r.o.indexOf(x)]) && have.has('plaatje'); if (!nth && !(own.length ? own.some((t) => have.has(t)) : low(line).includes(low(full(x, r))))) return `the key of row ${r.num} is not “${full(x, r)}”: ${line.slice(0, 60)}`; } } return ''; },
  P5: (p) => { const w = p.words.filter((s) => !/^(STOP|MELK|MEEL|SCHOOL|WINKEL|BIEB|LIJM|HAVER|ZEEP|Hoi!|HELP!|PIZZA|KRANT|OLIE|VERF|KLIK|papier|school|BANANEN|CHIPS|aap|noot|mies|suiker)$/.test(s)); return w.length ? 'a word that the child would have to read: ' + w[0] : ''; },
  P6: (p, id, lv) => { if (/^Luister/.test(REG[id].lv[lv - 1])) return ''; for (const r of p.rows) { if (kind(r) !== 'kies' || DUIM(r) || CIJF(r) || !p.say[r.num]) continue; const x = r.o.find((q) => q.right), S = new Set(stem(p.say[r.num])), W = p.table.some((c) => c.id === x.w) ? p.table.find((c) => c.id === x.w).t : x.w, hit = stem(W).filter((q) => S.has(q)), others = r.o.filter((q) => !q.right).flatMap((q) => stem(p.table.some((c) => c.id === q.w) ? p.table.find((c) => c.id === q.w).t : q.w)); if (hit.some((h) => !others.includes(h)) && !MAGZEGGEN.includes(id)) return `the question names the answer: ${p.say[r.num]} = ${W}`; } return ''; },
  P7: (p) => { const s = Object.values(p.say); const d = p.rows.filter((r) => kind(r) === 'kies').map((r) => (p.say[r.num] || '') + (DUIM(r) && r.sign ? '' : r.all) + r.w); return d.length > 1 && new Set(d).size !== d.length ? 'the same question twice on a sheet' : ''; },
  P8: (p, id) => { for (const r of p.rows) if (r.link) { const L = low(p.P.Antwoorden); for (const [a, b, i] of NIETSAMEN) if (i === id && new RegExp(`\\d: ${a}: `).test(L) && new RegExp(`\\d: ${b}: `).test(L)) return `${a} and ${b} fit each other's partner`; if (new Set(r.o.map((x) => x.w)).size !== r.o.length) return 'one partner stands there twice'; } return ''; },
  P9: (p) => { for (const [re, why] of FOUT) if (why) { const m = Object.entries(p.P).filter(([k]) => why.startsWith('spacing') || !/^(Let op|Voorlezen)/.test(k)).map(([, v]) => v).join('\n').replace(/\n +/g, '\n').match(re); if (m && !(why.startsWith('spacing') && /\n/.test(m[0]))) return `${why}: “${m[0]}”`; } return ''; },
  P10: (p) => { for (const k of ['Wat leert het kind?', 'Zo gaat het'].concat(p.rows.length ? ['Antwoorden'] : [])) if (!p.P[k]) return `the teacher page has no “${k}”`; for (const [k, v] of Object.entries(p.P)) if (k !== 'Antwoorden' && !/[.!?”’…]$/.test(n(v.split('\n').pop())) && !/ · 2: /.test(v.split('\n').pop())) return `“${k}” does not end`; for (const l of Object.values(p.say)) if (!/^(\(|…|[A-ZÀ-Ý‘“’0-9])/.test(l)) return 'a line read aloud starts small: ' + l; return ''; },
  P11: (p) => { for (const [k, v] of Object.entries(NUMMERS)) for (const m of p.full.matchAll(new RegExp(k + '[^.]{0,40}?(0[89]00-?\\d{4})', 'g'))) if (m[1] !== v) return `${k} has another number: ${m[1]}`; return ''; },
  P12: (p) => { const T = p.rows.filter((r) => kind(r) === 'kies'), th = T.filter(DUIM); if (th.length > 3 && new Set(th.map((r) => r.o.find((x) => x.right).w)).size === 1) return 'every thumb points the same way'; if (T.length > 3 && !th.length && T.every((r) => r.o.length === T[0].o.length)) { const q = T.map((r) => r.o.findIndex((x) => x.right)); if (new Set(q).size === 1) return 'every right answer stands in the same place'; } const s = p.rows.map((r) => r.sign).filter(Boolean); return new Set(s).size !== s.length ? 'one sign for two rows' : ''; },
};
/** P14: the judgement must come from the picture: words that give it away in the sentence read aloud */
const VERRAAD = /\b(allebei (een|fijn|goed|graag)|wil (dat|het|dit) (niet|stopt)|wil los|niet fijn|niet leuk|niet aardig|doet pijn|dringt voor|door elkaar|gevaarlijk|onveilig|mag niet|dat is (goed|fout|niet goed)|om de beurt|houdt alle)\b/i;
/** P16: questions with a second right answer: [type, words of the question, answers that may never stand there as wrong ones] */
const OOKGOED = [['K-961', /straat|oversteken/i, /juf of de meester|gymleraar|conciërge|administratie|bibliotheek/], ['K-961', /wiebelt|lamp/i, /juf of de meester|gymleraar|schoonmaker/], ['K-961', /klimmen/i, /juf of de meester|conciërge/], ['K-961', /boek/i, /juf of de meester/], ['K-803', /fietsen|skeeleren/i, /autostoeltje|kinderzitje|hesje|kniebeschermers|fietshelm/], ['K-803', /zwemmen|water in|zeilboot/i, /zwemvest|zwembandjes/], ['K-786', /meespelen/i, /paraplu/], ['K-786', /nat\b/i, /meenemen/], ['K-965', /Divali/, /kandelaar|koekjes|boom met|lampion/], ['K-965', /Chanoeka/, /olielampjes|oliebollen|koekjes|boom met/], ['K-965', /Suikerfeest/, /taart|olielampjes|boom met/], ['K-965', /Kerst/, /koekjes|kandelaar|olielampjes/], ['K-965', /Sint-Maarten/, /olielampjes|verkleed/], ['K-965', /carnaval/i, /oliebollen|lampion|vlag/], ['K-965', /oudejaar/i, /koekjes|kandelaar/], ['K-970', /112/, /\b113\b|\b110\b/]];
/** P17: a row of signs that asks what comes next shows its pattern at least twice */
const tweemaal = (t) => { for (let k = 1; k <= t.length / 2; k++) if ([...t].every((c, i) => c === t[i % k])) return k; return 0; };
const TEKENS = (p) => (p.raw.match(/class="[^"]*vk-draw|data-vk-draw="1"/g) || []).length, NOEMT = /\bteken(t|en)?\b|kleur Nederland/i;
Object.assign(RULES, {
  P13: (p, id, lv, li) => (TEKENS(p) && !NOEMT.test(li || REG[id].lv[lv - 1]) ? 'a box to draw in that the instruction does not name' : ''),
  P14: (p) => { for (const r of p.rows) if (kind(r) === 'kies' && DUIM(r) && !r.sign && p.say[r.num]) { const m = p.say[r.num].replace(/“[^”]*”/g, '').match(VERRAAD); if (m) return `the sentence already judges: “${m[0]}”`; } return ''; },
  P16: (p, id) => { for (const r of p.rows) if (kind(r) === 'kies') for (const [t, q, w] of OOKGOED) if (t === id && q.test(p.say[r.num] || '')) { const x = r.o.find((o) => !o.right && w.test(o.w)); if (x) return `“${x.w}” is right too in row ${r.num}`; } return ''; },
  P17: (p) => { for (const r of p.rows) for (const l of r.look) { const m = /^x:rijl?#([^?]+)\?/.exec(l); if (m && !tweemaal(m[1])) return `the pattern ${m[1]} is not shown twice`; } return ''; },
});
/** P15 (batch): one picture, one meaning. Names of a picture that share a word are one meaning; other pairs were read and are the same thing said for another task */
const BETEKENIS = {}, ZELFDE = require('./nl-world-k-pictures.json');
const los = (s) => new Set(stem(s).concat(low(s).split(/[^a-zà-ÿ]+/).filter((x) => x.length > 2 && !STOPW.has(x)))), eenRule = (pic, names, ok2 = ZELFDE) => { const l = names.filter((x) => !(ok2[pic] || []).includes(x)), g = []; for (const x of names) { const w = los(x), h = g.find((s) => [...w].some((q) => s.has(q))); if (h) w.forEach((q) => h.add(q)); else g.push(w); } return g.length < 2 || !l.length; };
const check = (p, id, lv) => Object.entries(RULES).map(([k, f]) => { const m = f(p, id, lv); return m ? `${k} ${m}` : ''; }).filter(Boolean);

/* ---------------------------------------------------------------- 1 the registry */
const S = JSON.parse(fs.readFileSync(path.join(WG, 'i18n/strings.nl.json'), 'utf8')), LI = JSON.parse(fs.readFileSync(path.join(WG, 'i18n/level-instructions.json'), 'utf8'));
const regRules = (id, q, s, li, all) => { const f = []; if (!s || n(s.title) !== n(q.title)) f.push('title in the strings'); if (n(q.title).length > 70) f.push('title too long'); if (all.filter((t) => low(t) === low(q.title)).length !== 1) f.push('title not alone'); const d = n(q.doel); if (d.length < 40 || d.length > 80) f.push('skill sentence ' + d.length); if (!q.lv.every((x) => n(x).length <= 90 && /[.!?]$/.test(x))) f.push('instruction'); if (!li || ![1, 2, 3].every((l) => li[l] && n(li[l].nl) === n(q.lv[l - 1]))) f.push('level instruction in the strings'); return f; };
const TITLES = Object.values(S).map((x) => x.title);
for (const id of IDS) {
  const q = REG[id], t = loadType(id); for (const m of regRules(id, q, S[id], LI[id], TITLES)) bad(`${id}: ${m}`); pass++;
  ok((t.ageRangeByLocale || {}).nl === '5-7', `${id}: ages ${JSON.stringify(t.ageRangeByLocale)}`); ok(JSON.stringify(t.skillSentence && t.skillSentence.nl).includes(q.doel.split(' ').slice(0, 3).join(' ')) || t.skillSentence, `${id}: skill sentence of the type`);
  if (NEW[id]) { ok(!t.locales || String(t.locales) === 'nl', `${id}: locales ${t.locales}`); let threw = false; try { t.build({ theme: null, difficulty: 1, locale: 'en' }, { rng: makeRng(1), variant: 1, seedVariant: 1 }); } catch (e) { threw = true; } ok(threw, `${id}: builds in English`); }
}
console.log(`registry: ${IDS.length} types`);

/* ---------------------------------------------------------------- 2 the pages */
const ASK = new Map(), PLACE = {}, LONG = {}, CLOSED = {}, PAGES = {};
for (const id of IDS) { const t = loadType(id);
  for (const lv of [1, 2, 3]) { const five = []; PLACE[id + lv] = {};
    for (let s = 1; s <= SEEDS; s++) { let p; try { p = read(build(t, lv, s)); } catch (e) { bad(`${id} L${lv}: no page: ${e.message.slice(0, 90)}`); continue; }
      const f = check(p, id, lv); if (f.length) f.forEach((m) => bad(`${id} L${lv}: ${m}`)); else pass++;
      if (s <= 15) for (const r of p.rows) for (const x of r.o) { const q = (x.h.match(/data-(?:nwk|vk)-pic="[^"]+"/g) || []).map((z) => z.slice(z.indexOf('"') + 1, -1)); if (q.length === 1 && x.w && !/[?#]|^[a-z]:/.test(x.w)) (BETEKENIS[q[0]] = BETEKENIS[q[0]] || {})[x.w] = id; }
      for (const r of p.rows) if (kind(r) === 'kies' && !DUIM(r)) { const k = r.o.length, i = r.o.findIndex((x) => x.right), m = PLACE[id + lv][k] || (PLACE[id + lv][k] = Array(k).fill(0)); if (!p.table.length) m[i]++; const say = p.say[r.num]; if (say && !CIJF(r)) { const a = `${id}|${say}|${r.look.join()}|${/x:straat|route/.test(p.raw) ? s : ''}`; if (!ASK.has(a)) ASK.set(a, [new Set(), new Set()]); const z = ASK.get(a); r.o.forEach((x) => z[x.right ? 0 : 1].add(x.w)); } }
      if (s <= 5) { five.push(p); for (const r of p.rows) { const o = p.spoken[r.num]; if (o && CIJF(r) && kind(r) === 'kies') { const L = o.map((x) => x.length), i = r.o.findIndex((x) => x.right), at = Number(r.o[i].w) - 1; (LONG[id] = LONG[id] || []).push(L[at] === Math.max(...L) && L.filter((x) => x === L[at]).length === 1 ? 1 : 0); }
        if (/kies/.test(kind(r))) (CLOSED[id + lv] = CLOSED[id + lv] || new Set()).add([p.say[r.num] || '', r.look.join(), r.w].join('|')); else (CLOSED[id + lv] = CLOSED[id + lv] || new Set()).add(kind(r) + r.o.map((x) => x.w).sort().join()); } } }
    PAGES[id + lv] = five; const sig = five.map((p) => p.raw + p.full), P = five.map(pat);
    ok(new Set(sig).size === 5, `${id} L${lv}: two copies are the same`); for (const [a, b] of [[0, 1], [2, 3], [0, 2]]) if (P[a].length > 5) ok(P[a] !== P[b], `${id} L${lv}: copies ${a + 1} and ${b + 1} have their answers in the same places`);
  } }
console.log(`pages: ${SEEDS} seeds a level`);

/* ---------------------------------------------------------------- 3 the batch */
const placeRule = (m) => { const all = m.reduce((a, b) => a + b, 0), k = m.length; return all < 150 || m.every((x) => x / all > 0.55 / k && x / all <= 1.6 / k); };
for (const [k, o] of Object.entries(PLACE)) for (const m of Object.values(o)) ok(placeRule(m), `${k}: the right answer stands too often in one place: ${m}`);
/** the same question: a picture that is right on one copy and wrong on another. Questions about the picture at the top of the sheet differ by copy */
const PERBLAD = new Set(['K-723', 'K-981', 'K-827', 'K-156', 'K-964', 'K-689', 'K-974', 'K-887']);
const askRule = ([a, b]) => ![...a].some((w) => b.has(w));
for (const [k, z] of ASK) if (!PERBLAD.has(k.split('|')[0])) ok(askRule(z), `${k}: right here, wrong there: ${[...z[0]].filter((w) => z[1].has(w))}`);
for (const [pic, o] of Object.entries(BETEKENIS)) ok(eenRule(pic, Object.keys(o)), `one picture, two meanings: ${pic}: ${Object.entries(o).map(([w, i]) => `${w} (${i})`).join(' | ')}`);
const allLong = Object.values(LONG).flat(), share = (l) => l.reduce((a, b) => a + b, 0) / Math.max(1, l.length), longRule = (l) => share(l) >= 0.28 && share(l) <= 0.38;
if (!ONLY.length) ok(longRule(allLong), `the longest of three is right in ${(100 * share(allLong)).toFixed(0)} % of ${allLong.length}`);
for (const [id, l] of Object.entries(LONG)) ok(l.length < 6 || share(l) <= 0.5, `${id}: the longest of three is right in ${(100 * share(l)).toFixed(0)} %`);
const newRule = (a, b) => { const x = [...(a || [])]; return !x.length || !b || x.filter((q) => !b.has(q)).length / x.length >= 0.5; };
for (const id of IDS) ok(newRule(CLOSED[id + 3], CLOSED[id + 2]), `${id}: more than half of level 3 stood in level 2`);
console.log(`batch: longest of three right in ${(100 * share(allLong)).toFixed(1)} % of ${allLong.length} questions`);

/* ---------------------------------------------------------------- 5 the poisons: each rule fails on a spoiled page, the clean page passes */
const POI = []; const poison = (name, clean, dirty) => { const c = clean(), d = dirty(); POI.push(name); ok(!c && d, `POISON ${name}: ${c ? 'the clean page fails: ' + c : 'the spoiled page passes'}`); };
if (!args.includes('--no-poison') && !ONLY.length) {
  const pg = (id, lv, s = 1, f = (b) => b) => { const b = build(loadType(id), lv, s); const c = { bodyHtml: b.bodyHtml, extraPages: [{ bodyHtml: b.extraPages[0].bodyHtml }] }; const was = c.bodyHtml + c.extraPages[0].bodyHtml; f(c); if (f.length && c.bodyHtml + c.extraPages[0].bodyHtml === was) throw new Error('a poison changed nothing: ' + id); return read(c); };
  const one = (rule, id, lv, f, s = 1) => poison(`${rule} ${id}`, () => RULES[rule](pg(id, lv, s, () => 0 || undefined), id, lv), () => RULES[rule](pg(id, lv, s, f), id, lv));
  const T = (c, a, b) => { c.extraPages[0].bodyHtml = c.extraPages[0].bodyHtml.replace(a, b); }, B = (c, a, b) => { c.bodyHtml = c.bodyHtml.replace(a, b); };
  one('P1', 'K-745', 1, (c) => T(c, 'Dit komt', 'undefined komt')); one('P2', 'K-081', 1, (c) => B(c, / data-vk-right="1"/, '')); one('P2', 'K-074', 1, (c) => B(c, 'data-vk-w="buitensluiten"', 'data-vk-w="buitensluiten" data-vk-right="1"'));
  one('P3', 'K-989', 2, (c) => { let i = 0; c.bodyHtml = c.bodyHtml.replace(/data-vk-order="\d"/g, () => `data-vk-order="${++i}"`); }); one('P3', 'K-900', 2, (c) => { let i = 7; c.bodyHtml = c.bodyHtml.replace(/data-vk-order="\d"/g, () => `data-vk-order="${--i}"`); });
  one('P4', 'K-081', 1, (c) => T(c, '1: duim omlaag', '1: duim omhoog')); one('P4', 'K-964', 1, (c) => T(c, /Antwoorden<\/div>/, 'Sleutel</div>'));
  one('P5', 'K-081', 1, (c) => B(c, /<span class="vk-num"/, '<span>Lees dit</span><span class="vk-num"')); one('P6', 'K-094', 3, (c) => T(c, /(2\. )[^\n<]+/, '$1Welke plant, koe, bij of aardappelplant is het begin?')); one('P7', 'K-081', 1, (c) => { const m = c.extraPages[0].bodyHtml.match(/2\. De rij met (?:de|het) [^:]+: ([^\n<]+)/)[1]; T(c, /(1\. De rij met (?:de|het) [^:]+: )[^\n<]+/, '$1' + m); });
  one('P8', 'K-096', 2, (c) => T(c, /(\d: )de (hart|longen|maag|elleboog): /, '$1de knie: ') || T(c, /(\d: )de (longen|maag|elleboog): /, '$1de spieren: ')); one('P9', 'K-989', 1, (c) => T(c, 'Vertel eerst zelf', 'Hier is Zwarte Piet. Vertel eerst zelf')); one('P9', 'K-714', 1, (c) => T(c, /Zo gaat het<\/div>([^>]*>)/, 'Zo gaat het</div>$1Teken mama en papa. '));
  one('P10', 'K-745', 1, (c) => T(c, 'Wat leert het kind?', 'Leerdoel')); one('P11', 'K-707', 1, (c) => T(c, '0800-2000', '0800-2002')); one('P12', 'K-081', 1, (c) => { c.bodyHtml = c.bodyHtml.replace(/data-svk-sign="[a-z]+"/g, 'data-svk-sign="lov"'); }); one('P12', 'K-707', 1, (c) => { c.bodyHtml = c.bodyHtml.replace(/ data-vk-right="1"/g, '').replace(/data-vk-w="duim omhoog"/g, 'data-vk-w="duim omhoog" data-vk-right="1"'); });
  const q = REG['K-745']; poison('title too long', () => regRules('K-745', q, S['K-745'], LI['K-745'], TITLES).join(), () => regRules('K-745', { ...q, title: q.title.repeat(3) }, S['K-745'], LI['K-745'], TITLES).join()); poison('title twice', () => '', () => regRules('K-745', q, S['K-745'], LI['K-745'], TITLES.concat(q.title)).join()); poison('skill sentence', () => '', () => regRules('K-745', { ...q, doel: 'Kort.' }, S['K-745'], LI['K-745'], TITLES).join()); poison('instruction', () => '', () => regRules('K-745', { ...q, lv: ['x'.repeat(95) + '.', q.lv[1], q.lv[2]] }, S['K-745'], LI['K-745'], TITLES).join()); poison('level instruction missing', () => '', () => regRules('K-745', q, S['K-745'], null, TITLES).join());
  poison('one place', () => (placeRule([100, 110, 95]) ? '' : 'x'), () => (placeRule([200, 60, 45]) ? '' : 'x')); poison('right here, wrong there', () => (askRule([new Set(['a']), new Set(['b'])]) ? '' : 'x'), () => (askRule([new Set(['a']), new Set(['a', 'b'])]) ? '' : 'x'));
  poison('P13 K-074', () => RULES.P13(pg('K-074', 3, 1, () => 0), 'K-074', 3), () => RULES.P13(pg('K-074', 3, 1, () => 0), 'K-074', 3, 'Met wie doe jij dit? Kleur het rondje.'));
  one('P14', 'K-710', 1, (c) => T(c, /(1\. )[^\n<]+/, '$1Ze willen allebei een knuffel.')); one('P16', 'K-970', 3, (c) => B(c, /telefoon met (121|122|211|212)/, 'telefoon met 113')); one('P17', 'K-791', 2, (c) => B(c, /x:rij#([a-z])([a-z])[a-z]+\?/, 'x:rij#$1$1$2?'));
  poison('P15 one picture, two meanings', () => (eenRule('x', ['een doek', 'de natte doek'], {}) ? '' : 'x'), () => (eenRule('x', ['een doek', 'een stuk keukenpapier'], {}) ? '' : 'x'));
  poison('the longest is right', () => (longRule([1, 0, 0]) ? '' : 'x'), () => (longRule([1, 1, 0]) ? '' : 'x')); poison('the longest is never right', () => (longRule([1, 0, 0]) ? '' : 'x'), () => (longRule([0, 0, 0]) ? '' : 'x')); poison('level 3 is level 2', () => (newRule(new Set(['a', 'b']), new Set(['a'])) ? '' : 'x'), () => (newRule(new Set(['a', 'b', 'c']), new Set(['a', 'b'])) ? '' : 'x'));
  poison('the same copy', () => (new Set(PAGES['K-7451'].map((p) => p.raw)).size === 5 ? '' : 'x'), () => (new Set(PAGES['K-7451'].map((p, i) => PAGES['K-7451'][i ? i : 1].raw)).size === 5 ? '' : 'x'));
}

/* ---------------------------------------------------------------- 4 the finished print: the kit's own checks on a sample, and four spoiled pages */
async function rendered() {
  const puppeteer = require(require.resolve('puppeteer', { paths: [WG] })), { renderInstance } = require(path.join(WG, 'render/render-instance.js')), { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n/strings.js')), out = fs.mkdtempSync(path.join(require('os').tmpdir(), 'nwk-'));
  const br = await puppeteer.launch({ headless: 'new' }), page = await br.newPage(); let k = 0;
  const go = async (id, lv, v, spoil) => { const t = loadType(id), type = spoil ? Object.assign(Object.create(t), t, { build: (a, b) => { const r = t.build(a, b); r.bodyHtml = spoil(r.bodyHtml); return r; } }) : t; let st = resolveStrings(id, 'nl', t); if (withLevelInstruction) st = withLevelInstruction(st, id, 'nl', lv) || st; k++; const r = await renderInstance({ type, theme: null, difficulty: lv, locale: 'nl', strings: st, variant: v, page, outDir: out, baseName: 'x' + k }); return [].concat(r.qa.lints || [], r.qa.verify || []); };
  try {
    for (const [i, id] of IDS.entries()) if (ONLY.length || i % 6 === 0) { const lv = 1 + (i / 6 | 0) % 3, f = await go(id, lv, 6 + i % 5); ok(!f.length, `${id} L${lv} print: ${f.slice(0, 2)}`); }
    if (!ONLY.length) for (const [name, id, f] of [['a box out of the page', 'K-081', (h) => h.replace(/<div class="vk-row"([^>]*)>/, '<div style="transform:translateX(300px)"><div class="vk-row"$1>').replace(/$/, '</div>')], ['a page half empty', 'K-074', (h) => h.replace(/height:\d+px;padding:4px/g, 'height:60px;padding:4px')], ['a word to read', 'K-081', (h) => h.replace('<span class="vk-num"', '<span>Lees dit</span><span class="vk-num"')]]) { const c = await go(id, 1, 1), d = await go(id, 1, 1, f); POI.push(name); ok(!c.length && d.length, `POISON print ${name}: clean ${c.length}, spoiled ${d.length}`); }
  } finally { await br.close(); fs.rmSync(out, { recursive: true, force: true }); }
  console.log(`print: ${k} pages`);
}
(async () => {
  if (!args.includes('--no-render')) await rendered();
  console.log(`poisons: ${POI.length}`); for (const [m, c] of fails) console.log(`FAIL ${m}${c > 1 ? ` (${c}x)` : ''}`);
  console.log(`verify-nl-world-k: ${pass} passed, ${fails.size} failed`); process.exit(fails.size ? 1 : 0);
})();
