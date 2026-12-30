#!/usr/bin/env node
/**
 * verify-da-p-pages.js: the gate of batch da-p-pages (the Danish year for the børnehave, 3 to 5 years; Daily Teaching System, 2026-12-30):
 * 52 types, three levels. It reads the finished sheet and its page for the adult, never the spec.
 *
 *   node qa/verify-da-p-pages.js [--seeds=400] [--only=K-143,...] [--no-poison]
 *
 *   1  registry   every type loads, prints Danish and has its Danish strings; the three new types refuse other languages
 *   2  pages      SEEDS seeds a level against the rules R01-R29 (R21-R29 come from the review of 2026-12-30)
 *   3  batch      over copies 1-5: the copies differ, the places of the answers differ, the three levels ask for different things
 *   4  poisons    every rule must fail on a spoiled copy of a page that passes it
 */
'use strict';
const path = require('path'), WG = path.join(__dirname, '..');
const cheerio = require(require.resolve('cheerio', { paths: [WG] }));
const { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js')), { loadType } = require(path.join(WG, 'lib', 'load-types.js'));
const { ALL, NEW } = require(path.join(WG, 'types/_shared/native/_da-p-pages-pages.js'));
const STR = require(path.join(WG, 'i18n/strings.da.json')), LVI = require(path.join(WG, 'i18n/level-instructions.json'));
const args = process.argv.slice(2), opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', 400)), ONLY = opt('only', '').split(',').filter(Boolean), IDS = Object.keys(ALL).filter((x) => !ONLY.length || ONLY.includes(x));
let pass = 0; const fails = new Map(), bad = (m) => fails.set(m, (fails.get(m) || 0) + 1);
const n = (s) => String(s || '').replace(/[\u00a0\u202f]/g, ' ').replace(/\u00ad/g, '').trim(), uniq = (a) => [...new Set(a)];
const build = (t, lv, s) => { const b = t.build({ theme: null, difficulty: lv, locale: 'da', unit: null }, { rng: makeRng(instanceSeed({ typeId: t.id, theme: null, difficulty: lv, seedEpoch: 1, variant: s })), variant: s, seedVariant: s }); return { c: b.bodyHtml.replace(/<style>[\s\S]*?<\/style>/g, ''), t: b.extraPages[0].bodyHtml }; };

function read(h) {
  const $ = cheerio.load(`<div id="c">${h.c}</div><div id="t">${h.t}</div>`), P = {}, order = [];
  $('#t [data-svk-part]').each((_, e) => { const k = n($(e).find('[data-vk-adultlabel]').text()); P[k] = n($(e).find('[data-vk-adult]').text()); order.push(k); });
  const pics = (e) => $(e).find('[data-dwk-pic],[data-vk-pic]').addBack('[data-dwk-pic],[data-vk-pic]').map((_, x) => $(x).attr('data-dwk-pic') || $(x).attr('data-vk-pic')).get();
  const rows = $('#c [data-vk-row]').map((_, r) => ({ need: Number($(r).attr('data-vk-need')), o: $(r).find('[data-vk-opt]').map((__, e) => ({ w: n($(e).attr('data-vk-w')), right: $(e).attr('data-vk-right') === '1', order: Number($(e).attr('data-vk-order') || 0), pic: pics(e).join('+') || $(e).html() })).get(), given: $(r).find('[data-dpp-given]').map((__, e) => $(e).attr('data-dpp-given')).get(), want: $(r).find('[data-dpp-want]').map((__, e) => $(e).attr('data-dpp-want')).get(), nok: $(r).attr('data-dpp-nok') || $(r).attr('data-dpp-lige') || '', lige: $(r).attr('data-dpp-lige') !== undefined, flest: $(r).attr('data-dpp-flest') || '' })).get();
  const count = $('#c [data-dpp-count]').map((_, e) => ({ k: Number($(e).attr('data-dpp-count')), of: Number($(e).attr('data-dpp-of')), rings: $(e).find('.dpp-ring').length, pics: pics(e).reduce((a, x) => a + Number((/^g:p-fad#\w+\.(\d+)$/.exec(x) || [0, 1])[1]), 0) })).get();
  const kort = $('#c [data-dpp-kort]').map((_, e) => ({ open: $(e).attr('data-dpp-open') === '1', slots: $(e).find('[data-dpp-slot]').map((__, x) => Number($(x).attr('data-dpp-slot'))).get(), cards: $(e).find('[data-dpp-card]').map((__, x) => ({ w: n($(x).attr('data-dpp-card')), k: Number($(x).attr('data-dpp-n')), pic: pics(x).join('+') })).get() })).get();
  const rk = $('#c [data-dpp-moenster]').map((_, e) => ({ given: $(e).find('[data-dpp-given]').map((__, x) => $(x).attr('data-dpp-given')).get(), want: $(e).find('[data-dpp-want]').map((__, x) => $(x).attr('data-dpp-want')).get() })).get();
  const seats = $('#c [data-dpp-nokplads]').map((_, e) => ({ s: $(e).attr('data-dpp-nokplads'), har: $(e).find('[data-dpp-har]').length, tom: $(e).find('[data-dpp-want]').length })).get();
  const words = $('#c *').filter((_, e) => !$(e).closest('[data-dwk-pic],[data-vk-pic]').length && $(e).children().length === 0 && /\p{L}{2,}/u.test($(e).text())).map((_, e) => n($(e).text())).get();
  const cuts = $('#c [data-dpp-brev] path[stroke="#F2784B"]').map((_, e) => $(e).attr('d')).get();
  return { P, order, cuts, pics: uniq(pics($('#c'))), rows, count, kort, rk, seats, words, all: n($('#t').text()), open: $('#c [data-dpp-open]').length > 0, draws: $('#c [data-vk-draw],#c [data-dpp-brev],#c [data-dpp-vej],#c [data-dpp-krans]').length, h: $('#c').text() };
}
/** the shortest unit that makes the row, or 0 */
const unit = (a) => { for (let u = 1; u <= 3; u++) if (a.every((x, i) => i < u || x === a[i - u])) return u; return 0; };
const SAFE = { 'K-143': /skruet.*82 12 12 12|82 12 12 12/, 'K-988': /82 12 12 12/, 'K-986': /82 12 12 12/, 'G1-156': /knapbatteri/i, 'K-131': /giftig|mund|allergi|drysser/i, 'K-147': /giftig/, 'G1-159': /giftig/, 'K-994': /1-1-2[\s\S]*legetelefon/, 'K-796': /kvæle|kniven|gryde|ovnen|jordbær/, 'K-700': /en voksen[\s\S]*få centimeter/, 'K-134': /en voksen[\s\S]*få centimeter/i, 'K-727': /en voksen[\s\S]*få centimeter/i, 'K-713': /hver?|køer/, 'K-101': /Snore og halstørklæder/, 'K-779': /din egen/, 'K-890': /aldrig forkert\. \S/, 'K-051': /kvæle/, 'K-784': /af den voksne/, 'K-927': /underret straks kommunen[\s\S]*1-1-2/, 'K-984': /revet eller i tynde skiver/, 'K-987': /varme ovn/, 'K-150': /munden/, 'K-704': /ikke kan være i en mund/, 'K-726': /ikke kan være i en mund/, 'K-992': /om halsen/, 'K-100': /hals/ };
/** pictures and wordings the review took away: they never come back */
const GONE_PIC = /^(activities\/(biking|painting|puzzle)|winter\/mittens|body parts\/hand|camping\/cooler|sachunterricht\/alufolie|g:p-blom#smorblomma|a:fip_(leikkaa_hedelmat|rahka2)|g:p-aebleskaer|fruits\/buttercup)$/;
const GONE_TXT = /ranunk|gul smørblomst|pebernødder til jul|Klovnen, løven|hjemme hos jer|I spiser hjemme|jeres køkken|Hvem kender du|jeres egne sprog|hvad den ser|den skal begynde|stendyngen|stubben|stenhuset(?<!murstenshuset)|plastikpose fuld|i stykker om|klapper dem i stykker|i køleskabet|Hvem har den længste|med skruet låg|Selv lidt vand|noget under sig over|når I er hjemme|holde\.$|en slags robot|et stort dyr|den tomme plads kommer|til lyset, og|Stil jer i alder|over billedet, og|Nu er der duft|Hvem kan rumme|Hvem siger det nu\?|\ben hat\b(?![^.]*(hæt|cat|kat))/i;
const RHYME = new Set('hus mus,kande pande,ko sko,ben sten,kat hat,bi ski,træ knæ,bog krog,sol stol,bil pil,gris ris,æg skæg,hest vest,rose pose,kop top,lam kam'.split(','));
const LAMP = /batterilys|lommelygte|lygte|lyskæde/i, bare = (w) => w.toLowerCase().replace(/^(en|et|i|på|ved|den|det|de) /, '').replace(/^(en|et|den|det) |^vinter/, '').slice(0, 5);
const numbered = (s) => String(s || '').split(/(?=\b\d{1,2}[.:] )/).map((x) => /^(\d{1,2})[.:] ([\s\S]*)/.exec(x)).filter(Boolean).map((m) => [Number(m[1]), m[2].trim()]);
const COUNTED = new Set(['K-143', 'K-987', 'K-150', 'K-984', 'K-772']);

const R = {
  R01_one_right: (p) => p.rows.map((r) => (r.o.filter((x) => x.right).length !== r.need ? 'rings that are right: ' + r.o.filter((x) => x.right).length + ' for ' + r.need : r.o.length < 2 ? 'a row with one choice' : '')).find(Boolean) || '',
  R02_choices_differ: (p) => p.rows.map((r) => (p.id === 'K-989' && p.lv === 3 ? (r.o.filter((x) => x.w === (r.o.find((q) => q.right) || {}).w).length === 1 && uniq(r.o.map((x) => x.w)).length === 2 ? '' : 'the boot that is left over is not alone') : uniq(r.o.map((x) => x.w)).length < r.o.length ? 'one word twice in a row' : uniq(r.o.map((x) => x.pic)).length < r.o.length ? 'one picture twice in a row' : '')).find(Boolean) || '',
  R03_count: (p) => p.count.map((c) => (c.k < 1 ? 'counting nothing' : c.rings !== c.of ? 'rings ' + c.rings + ' of ' + c.of : c.k > c.of ? 'too few rings' : COUNTED.has(p.id) && p.lv < 3 && c.pics !== c.k ? `${c.pics} things for ${c.k}` : '')).find(Boolean) || '',
  R04_not_all_rings: (p) => (p.count.length > 1 && p.count.every((c) => c.k === c.of) ? 'every ring is coloured on the whole page' : ''),
  R05_cards: (p) => p.kort.map((q) => { const N = q.cards.map((c) => c.k); if (uniq(q.cards.map((c) => c.w)).length < N.length || uniq(q.cards.map((c) => c.pic)).length < N.length) return 'the same card twice'; if (q.open) return ''; if (N.slice().sort((a, b) => a - b).join() !== q.slots.join()) return 'cards and places do not fit'; return N.every((x, i) => x === i + 1) ? 'the cards lie in order' : ''; }).find(Boolean) || '',
  R06_cards_key: (p) => { const q = p.kort.find((x) => !x.open); if (!q) return ''; const k = (p.P.Facit || '').toLowerCase(), at = q.cards.slice().sort((a, b) => a.k - b.k).map((c) => k.indexOf(`${c.k}: ${c.w.toLowerCase()}`)); return at.every((x, i) => x >= 0 && (!i || x > at[i - 1])) ? '' : 'the key does not name the cards in order'; },
  R07_enough: (p) => p.rows.filter((r) => r.nok).map((r) => { const [a, b] = r.nok.split(':').map(Number), yes = r.lige ? a === b : b >= a, x = r.o.find((q) => q.right); return x && (x.w === 'tommel op') === yes ? '' : 'the thumb is wrong for ' + r.nok; }).find(Boolean) || '',
  R08_seats: (p) => p.seats.map((q) => { const [a, b] = q.s.split(':').map(Number); return q.har !== b || q.tom !== a - b || b >= a ? 'seats ' + q.s + ' have ' + q.har : ''; }).find(Boolean) || '',
  R09_pattern: (p) => p.rows.filter((r) => r.given.length).map((r) => { const u = unit(r.given.concat(r.want)), x = r.o.find((q) => q.right); return !u || u < 2 || r.given.length < u + 1 ? 'no pattern' : !x ? 'no answer' : ''; }).concat(p.rk.map((q) => (q.given.length && (!unit(q.given.concat(q.want)) || unit(q.given.concat(q.want)) < 2 || q.given.length < unit(q.given.concat(q.want)) + 1) ? 'a row to go on with has no pattern' : ''))).find(Boolean) || '',
  R10_most: (p) => p.rows.filter((r) => r.flest).map((r) => { const L = r.flest.split(':').map(Number), m = Math.max(...L); return L.filter((x) => x === m).length === 1 && r.o.findIndex((x) => x.right) === L.indexOf(m) ? '' : 'the most is not clear or not marked'; }).find(Boolean) || '',
  R11_key: (p) => { const r = p.rows.filter((x) => x.need === 1 && x.o.every((q) => !q.order)); if (!r.length) return ''; const k = n(p.P.Facit).toLowerCase(); if (!k) return 'no key'; const m = r.map((x) => x.o.find((q) => q.right)).filter(Boolean).find((x) => !k.includes(x.w.toLowerCase()) && !/^(barn nummer|sangen)/.test(x.w)); return m ? 'the key does not name ' + m.w : ''; },
  R12_parts: (p) => ['Leg først', 'Sådan gør I med arket', 'Tal om det', 'De yngste og de ældste', 'Det øver barnet'].filter((k) => !p.P[k] || p.P[k].length < 12).map((k) => 'missing: ' + k)[0] || (p.order[0] !== 'Leg først' ? 'the play does not come first' : ''),
  R13_clean: (p) => { const m = /undefined|NaN|\[object|null|\bfunction\b| {2,}|\.\.|,,| ,| \.|\?\?|"|“|”|—|<|>/.exec(p.all.replace(/\n/g, ' ')); return m ? 'dirty text: ' + p.all.slice(Math.max(0, m.index - 20), m.index + 20) : ''; },
  R14_words: (p) => { const m = /\b(eleven|eleverne|læreren|klassen|klasseværelset|testen?|prøven|lærerinnen|barnehage|förskolan|barna|ikkje|und|the|with|kindergarten|nissen findes ikke)\b/i.exec(p.all); return m ? 'a word that does not belong: ' + m[0] : ''; },
  R15_year: (p) => { const m = (p.all.match(/\b(1[89]|20)\d\d\b/g) || []).filter((x) => !['1944', '1843', '1805'].includes(x)); return m.length ? 'a year: ' + m[0] : ''; },
  R16_safety: (p) => (SAFE[p.id] && !SAFE[p.id].test(p.P.Vigtigt || '') ? 'the safety line is missing' : ''),
  R17_no_reading: (p) => (p.words.length ? 'the child would have to read: ' + p.words[0] : ''),
  R18_judging: (p) => { const m = /\b(hurtigst færdig|bedst i|dygtigst|vinder|taber|point|karakter|rigtige svar giver|er for lille til)\b/i.exec(p.all); return m ? 'ranks the children: ' + m[0] : ''; },
  R19_something_to_do: (p) => (p.rows.length || p.count.length || p.kort.length || p.rk.length || p.seats.length || p.open || p.draws ? '' : 'nothing to do on the page'),
  R20_sentences: (p) => Object.entries(p.P).map(([k, s]) => (!/[.!?…«]$/.test(s) ? `${k}: no full stop` : /^[a-zæøå]/.test(s) ? `${k}: a small first letter` : (s.match(/»/g) || []).length !== (s.match(/«/g) || []).length ? `${k}: quotation marks` : '')).find(Boolean) || '',
  R21_right_not_first: (p) => { const q = numbered(p.P['Læs højt']).filter(([, s]) => / eller /.test(s)), rows = p.rows.filter((r) => r.need === 1); if (q.length < 2 || q.length !== rows.length) return ''; const f = q.map(([k, s]) => { const o = rows[k - 1].o, at = o.map((x) => (' ' + s.toLowerCase()).lastIndexOf(' ' + bare(x.w))), i = o.findIndex((x) => x.right); return at.some((x) => x < 0) ? null : at[i] === Math.min(...at); }).filter((x) => x !== null); return f.length < 2 ? 'the question does not name its choices' : uniq(f).length === 1 ? `the right thing is always named ${f[0] ? 'first' : 'last'}` : ''; },
  R22_notches: (p) => { if (p.id !== 'G1-159' || p.lv !== 2) return ''; const D = p.cuts.map((d) => { const n0 = d.match(/-?\d+(\.\d+)?/g).map(Number), P2 = []; for (let i = 0; i < n0.length; i += 2) P2.push([n0[i], n0[i + 1]]); const y = P2.map((q) => q[1]); return { mid: P2[0][0] === 230, a: Math.min(...y), b: Math.max(...y) }; }).filter((x) => x.mid).map((x) => (x.a >= 250 ? [x.a - 250, x.b - 250] : [250 - x.b, 250 - x.a])).sort((a, b) => a[0] - b[0]); return D.length !== 2 || p.cuts.length !== 3 ? 'not three notches, two on the middle fold' : D[0][0] < 10 || D[1][0] < D[0][1] + 4 ? `folded twice, the notches meet: ${D.join(' and ')}` : ''; },
  R23_gender: (p) => { const m = numbered(p.P['Læs højt']).map((x) => x[1]).find((s) => (/^Her er et /.test(s) && /\b(sådan en|en til)\?/.test(s)) || (/^Her er en /.test(s) && /\b(sådan et|et til)\?/.test(s))); return m ? 'gender: ' + m : ''; },
  R24_button_battery: (p) => { const all = Object.entries(p.P).filter(([k]) => k !== 'Vigtigt' && k !== 'Sæt først ord på billederne' && k !== 'Facit').map((x) => x[1]).join(' '); return LAMP.test(all) && /batteri|lommelygte/i.test(all) && !/(skruet fast|skruet)[\s\S]*knapbatteri[\s\S]*skadestuen/i.test(p.P.Vigtigt || '') ? 'a light with a battery and no word about the button battery' : ''; },
  R25_water_balloon: (p) => { const all = [p.P['Leg først'], p.P['Sådan gør I med arket']].join(' ').replace('billede af en ballon', ''), v = p.P.Vigtigt || ''; return /\b(balje|vandbalje|badekar med vand|fad med vand)/i.test(all) && !/få centimeter/.test(v) ? 'a tub of water and no warning' : /\bballon/i.test(all) && !/varmluft/i.test(all) && !/ballon[\s\S]*kvæle/i.test(v) ? 'a balloon and no warning' : ''; },
  R26_gone_pictures: (p) => { const m = p.pics.find((x) => GONE_PIC.test(x) || (p.id === 'K-855' && x === 'winter/hat')); return m ? 'a picture that was taken away: ' + m : ''; },
  R27_gone_words: (p) => { const m = GONE_TXT.exec(p.id === 'K-855' ? p.all.replace(/\ben hat\b/g, '') : p.id === 'K-101' || p.id === 'K-182' || p.id === 'K-993' ? p.all.replace(/\ben (spids |rød )?hat\b/g, '') : p.all); return m ? 'a wording that was taken away: ' + m[0] : ''; },
  R28_rhymes: (p) => { if (p.id !== 'K-855') return ''; const q = numbered(p.P['Læs højt']).map(([k, s]) => [k, (/rimer på ([a-zæøå]+)/i.exec(s) || [])[1]]).filter((x) => x[1]), a = new Map(numbered(p.P.Facit)); if (!q.length) return 'no rhyme is asked for'; const m = q.map(([k, w]) => [w, Object.fromEntries([['r', (a.get(k) || '').split(' · ')[0].split('\n')[0].split(': ').pop().replace(/^(en|et) /, '').replace(/[ .·]+$/, '')]]).r]).find(([w, r]) => !RHYME.has(`${w} ${r}`) && !RHYME.has(`${r} ${w}`)); return m ? 'not a rhyme in spoken Danish: ' + m.join(' and ') : ''; },
  R29_not_always_the_same: (p) => (p.id === 'K-164' && p.lv === 1 && uniq(p.rows.map((r) => (r.o.find((x) => x.right) || {}).w)).length < 2 ? 'the same plaster is right in every row' : ''),
};
const page = (id, lv, h) => Object.assign(read(h), { id, lv });

/* 1 registry */
const T = {};
for (const id of IDS) { try { T[id] = loadType(id); pass++; } catch (e) { bad(`${id}: does not load: ${e.message}`); continue; }
  const s = STR[id]; if (!s || !s.title || s.title.length > 70) bad(`${id}: title`); else pass++;
  const L = LVI[id] && [1, 2, 3].map((l) => n((LVI[id][l] || {}).da)); if (!L || L.some((x) => !x) || uniq(L).length < 3) bad(`${id}: three different instructions`); else pass++;
  if (NEW[id]) for (const loc of ['en', 'de', 'sv', 'no']) { let r = false; try { T[id].build({ theme: null, difficulty: 1, locale: loc }, { rng: makeRng('x'), variant: 1, seedVariant: 1 }); } catch (e) { r = true; } if (r) pass++; else bad(`${id}: prints ${loc}`); } }

/* 2 pages, 3 batch */
const first = {}; let built = 0;
for (const id of Object.keys(T)) { const goals = [], ways = [];
  for (const lv of [1, 2, 3]) { const five = [];
    for (let s = 1; s <= SEEDS; s++) { let h; try { h = build(T[id], lv, s); } catch (e) { bad(`${id} L${lv}: ${e.message.slice(0, 90)}`); continue; } built++;
      const p = page(id, lv, h); for (const [k, f] of Object.entries(R)) { const m = f(p); if (m) bad(`${k} ${id} L${lv}: ${m}`); else pass++; }
      if (s <= 5) { five.push({ h, p }); (first[id + lv] = first[id + lv] || { h, id, lv }); } }
    const bodies = uniq(five.map((x) => x.h.c)); if (bodies.length < 5 && uniq(five.map((x) => x.h.c + x.h.t)).length < 5) bad(`B1 ${id} L${lv}: ${bodies.length} different copies of five`); else pass++;
    const pos = five.map((x) => x.p.rows.filter((r) => r.need === 1 && !r.nok && !r.o.some((q) => q.order)).map((r) => r.o.findIndex((q) => q.right)).join('')); if (pos[0] && uniq(pos).length === 1) bad(`B2 ${id} L${lv}: the answers always stand in ${pos[0]}`); else pass++;
    const plays = uniq(five.map((x) => x.p.P['Leg først'])); if (plays.length < 5) bad(`B3 ${id} L${lv}: ${plays.length} different plays of five`); else pass++;
    if (five[0]) { goals.push(five[0].p.P['Det øver barnet']); ways.push(five[0].p.P['Sådan gør I med arket']); } }
  if (uniq(goals).length < 3) bad(`B4 ${id}: a goal line twice`); else pass++;
  if (uniq(ways).length < 3) bad(`B5 ${id}: the same way of working on two levels`); else pass++; }

/* 4 poisons: [rule, page, spoil] */
let caught = 0; const PO = [];
if (!args.includes('--no-poison') && !ONLY.length) {
  const c = (f) => (h) => ({ ...h, c: f(h.c) }), t = (f) => (h) => ({ ...h, t: f(h.t) }), text = (a, b) => t((s) => s.replace(a, b));
  PO.push(['R01_one_right', 'K-1551', c((s) => s.replace('data-vk-right="1"', 'data-vk-right="0"'))], ['R01_one_right', 'K-9891', c((s) => s.replace(/data-vk-w="[^"]*"(?![^>]*data-vk-right="1")/, (m) => m + ' data-vk-right="1"'))],
    ['R02_choices_differ', 'K-1551', c((s) => { const w = [...s.matchAll(/data-vk-w="([^"]*)"/g)].map((m) => m[1]); return s.replace(`data-vk-w="${w[1]}"`, `data-vk-w="${w[0]}"`); })],
    ['R02_choices_differ', 'K-9893', c((s) => { const w = [...s.matchAll(/data-vk-w="([^"]*)"/g)].map((m) => m[1]).slice(0, 3); let i = 0; return s.replace(/data-vk-w="[^"]*"/g, (m) => (i++ < 3 ? `data-vk-w="${w[0]}"` : m)); })],
    ['R03_count', 'K-1431', c((s) => s.replace(/data-dpp-count="(\d)"/, (m, k) => `data-dpp-count="${Number(k) - 1}"`))], ['R03_count', 'K-9871', c((s) => s.replace(/<span class="dpp-ring"[^>]*><\/span>/, ''))],
    ['R04_not_all_rings', 'K-1431', c((s) => s.replace(/data-dpp-count="\d"/g, 'data-dpp-count="5"'))],
    ['R05_cards', 'K-1552', c((s) => { let i = 0; return s.replace(/data-dpp-n="\d"/g, () => `data-dpp-n="${++i}"`); })], ['R05_cards', 'K-9872', c((s) => s.replace(/data-dpp-slot="1"/, 'data-dpp-slot="4"'))],
    ['R06_cards_key', 'K-9872', text('1: ', '9: ')],
    ['R07_enough', 'K-1433', c((s) => s.replace(/data-dpp-nok="(\d):(\d)"/, (m, a, b) => (Number(b) >= Number(a) ? `data-dpp-nok="${Number(b) + 1}:${b}"` : `data-dpp-nok="${b}:${b}"`)))], ['R07_enough', 'K-1342', c((s) => s.replace(/data-dpp-lige="(\d+):(\d+)"/, (m, a, b) => (a === b ? 'data-dpp-lige="1:2"' : 'data-dpp-lige="2:2"')))],
    ['R08_seats', 'K-7811', c((s) => s.replace('data-dpp-har="1"', ''))],
    ['R09_pattern', 'K-9861', c((s) => s.replace(/data-dpp-given="[a-z]+"/, 'data-dpp-given="zz"'))], ['R09_pattern', 'K-9862', c((s) => s.replace(/data-dpp-want="[a-z]+"/, 'data-dpp-want="zz"'))],
    ['R10_most', 'K-7263', c((s) => s.replace(/data-dpp-flest="[^"]*"/, 'data-dpp-flest="3:3:1"'))],
    ['R11_key', 'K-1551', t((s) => s.replace(/(>Facit<\/div><div[^>]*>)[^<]*/, '$1Se arket.'))],
    ['R12_parts', 'K-0031', text('>Tal om det<', '>Andet<')], ['R12_parts', 'K-0031', text('>Leg først<', '>Leg<')],
    ['R13_clean', 'K-0031', text('.', ' undefined.')], ['R13_clean', 'K-0711', text('.', ' — og.')], ['R14_words', 'K-0031', text('.', ' i klassen.')], ['R15_year', 'K-0031', text('.', ' i 2027.')],
    ['R17_no_reading', 'K-1551', c((s) => s.replace(/<\/div>$/, '<div>læs her</div></div>'))], ['R18_judging', 'K-0031', text('.', ', og den bedste er vinder.')],
    ['R19_something_to_do', 'K-0911', c(() => '<div data-dk="x"></div>')], ['R20_sentences', 'K-0031', t((s) => s.replace(/[.?!]<\/div>/, '</div>'))]);
  PO.push(['R21_right_not_first', 'K-9911', t((s) => s.replace(/, (støvlerne|bukserne|vanterne|flyverdragten|strømperne|trøjen|skoene) eller (\S+?)\?/g, (m, a, b) => `, ${/strømp|flyver|underb/.test(a) ? a : b} eller ${/strømp|flyver|underb/.test(a) ? b : a}?`))],
    ['R21_right_not_first', 'K-7271', t((s) => s.replace(/: i (en|et) (\S+) eller i (en|et) (\S+)\?/g, (m, a, b, d, e) => (/ske|kop|glas/.test(b) ? `: i ${d} ${e} eller i ${a} ${b}?` : m)))],
    ['R22_notches', 'G1-1592', c((s) => s.replace('M230,262 Q274,274 230,304 Z', 'M230,320 Q274,350 230,390 Z'))],
    ['R23_gender', 'K-7491', t((s) => s.replace(/et til\?/g, 'en til?'))], ['R23_gender', 'K-2151', t((s) => s.replace(/sådan et\?/g, 'sådan en?'))],
    ['R24_button_battery', 'K-1551', text(/ Kan et barn have slugt et knapbatteri[^<]*/, '')], ['R25_water_balloon', 'K-7001', text('få centimeter', 'lidt')], ['R25_water_balloon', 'K-0511', t((s) => s.replace(/kvæle/g, 'genere').replace(/(>Leg først<\/div><div[^>]*>)/, '$1Pust en ballon op. '))],
    ['R26_gone_pictures', 'K-1431', c((s) => s.replace(/data-(dwk|vk)-pic="[^"]*"/, 'data-$1-pic="winter/mittens"'))], ['R27_gone_words', 'K-7791', text('.', ', som I spiser hjemme.')], ['R27_gone_words', 'K-1001', text('en hue', 'en hat')],
    ['R28_rhymes', 'K-8551', text(/(>Facit<[\s\S]*?: )en sko /, '$1en mund ')], ['R29_not_always_the_same', 'K-1641', c((s) => s.replace(/data-vk-w="det korte plaster"/g, 'data-vk-w="det lange plaster"'))]);
  for (const id of Object.keys(SAFE)) PO.push(['R16_safety', id + '1', t((s) => s.replace(/(>Vigtigt<\/div><div[^>]*>)[^<]*/, '$1Pas godt på hinanden.'))]);
  for (const [rule, key, f] of PO) { const x = first[key]; if (!x) { bad(`poison ${rule}: no page ${key}`); continue; } if (R[rule](page(x.id, x.lv, x.h))) { bad(`poison ${rule} ${key}: the clean page fails`); continue; } const h = f(x.h); if (h.c === x.h.c && h.t === x.h.t) { bad(`poison ${rule} ${key}: nothing was spoiled`); continue; } if (R[rule](page(x.id, x.lv, h))) caught++; else bad(`poison ${rule} ${key}: NOT caught`); }
  const free = Object.keys(R).filter((k) => !PO.some((q) => q[0] === k)); if (free.length) bad('rules without a poison: ' + free.join(', '));
}
console.log(`da-p-pages: ${Object.keys(T).length} types, ${built} pages, ${pass} checks, ${Object.keys(R).length} rules, poisons caught ${caught} of ${PO.length}`);
for (const [m, k] of [...fails].slice(0, 60)) console.log(`FAIL ${m}${k > 1 ? ' (' + k + 'x)' : ''}`);
console.log(fails.size ? `${fails.size} FAULTS` : 'PASS'); process.exit(fails.size ? 1 : 0);
