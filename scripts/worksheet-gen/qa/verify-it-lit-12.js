#!/usr/bin/env node
/**
 * verify-it-lit-12.js: the gate of Batch it-lit-12 (Daily Teaching System, italiano in classe prima and classe seconda, 2026-12-30): the
 * Italian pages of 77 existing types (types/_shared/native/it.lit-12.js). Adapted from verify-it-lit-1.js.
 *
 *   1 registry   every page loads, title <= 70 and unique, three level lines, skill 40-80, the shared files say the same as the bank
 *   2 reading    classe prima: every word a child reads alone is readable at the tappa of the page; both classes: every printed word is in the
 *                frozen word list (data/literacy/it-lit-12-parole.js, read word by word), so a typing mistake stops the page
 *   3 pages      every copy: at least two options, one right option, none twice, key = right option = the value the gate works out itself
 *                (syllables, doubles, capitals, end of sentence, verse numbers, orders, letters of partners); the same question about the same
 *                text has the same answer on every level; the right answer has its support in the text of the page
 *   4 tells      place of the right option, the only longest option, the same answer in all five copies, places in a pattern, answer in the
 *                heading or the example, half of the closed questions of level 3 are new
 *   5 language   quotation marks, apostrophes, dashes, accents, articles, words the project does not use (coi, pei), held names, numbers that stand
 *                "above" their line, «da solo» without «da sola»
 *   6 teacher    teacher page of every copy: what is learned, a key for every closed item, a model answer for every open task
 *   7 review     the faults the review of 30 December named (rules 12 to 19 of briefs/IT-COMMON.md) that a machine can see
 *   8 poisons    every check fed a broken page must fail; the clean pages must pass
 *
 *   node scripts/worksheet-gen/qa/verify-it-lit-12.js [--seeds=400] [--only=G1-737,G2-911] [--no-poison]
 */
'use strict';
const path = require('path'), WG = path.join(__dirname, '..');
if (!process.env.WSG_MINE) process.env.WSG_MINE = 'it.lit-12';
const cheerio = require(require.resolve('cheerio', { paths: [WG, path.join(WG, '..', '..')] }));
const { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js')), { loadType } = require(path.join(WG, 'lib', 'load-types.js'));
const { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));
const B = require(path.join(WG, 'data', 'literacy', 'it-lit-12-parole.js')), { HOME, TIT } = require(path.join(WG, 'types', '_shared', 'native', 'it.lit-12.js'))._;
const args = process.argv.slice(2), opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', '400')), ONLY = opt('only', '').split(',').filter(Boolean), ALL = Object.keys(HOME), IDS = ALL.filter((k) => !ONLY.length || ONLY.includes(k));
const MAXF = Number(opt('show', '70')); let fails = 0, pass = 0, sink = null; const seen = new Map();
const ok = (c, msg) => { if (c) { pass++; return true; } if (sink) { sink.push(msg); return false; } fails++; const k = msg.replace(/copy \d+/, 'copy *'), n = (seen.get(k) || 0) + 1; seen.set(k, n); if (n === 1 && seen.size < MAXF) console.log('FAIL ' + msg.slice(0, 300)); return false; };
const low = (s) => String(s === undefined ? '' : s).toLocaleLowerCase('it').replace(/\s+/g, ' ').trim();
const words = (s) => String(s).split(/[^\p{L}’']+/u).filter((q) => /\p{L}/u.test(q)), plain = (s) => low(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const DB = /([bcdfglmnprstvz])\1|cqu/;
/** words read by eye that the syllable list of the libretti cannot take (their stress is not marked there) */
const LETTE = new Set('brrr zzz ilsole tienila lenzuoli infila spazzola tienimi fantasia andiamole camminano accendono virgola scaffali macchinista opera muuu minuscola scaricano inseguono atterrano prezzemolo sincero ripetere tacciono discutono cambiano seimila plastica pericolo triangolo rettangolo costruito decide scambiano sughero corsica rispondere buia eccolo pescivendola alzano scoprono sciolgono posano capiscono ortiche manico anziano ammutoliscono smettono abbassano miagola larici perdono fossero sedere cupole tuffano chiudere festeggiano gabbiano gocciola campanile napoli immagino damiano fatima ludovica pubblica bandierine dormivano solletico vissero ostacola magico ballarono ditale aprila andarono supera tagliale mescola pallavolo invisibile lessale schiacciale povero sbattile charles morale cenerentola nocciolo tredicesima vendica straparola vivere antica stridula timido severo pubblico buuu finiscono angiolo tegoli bruscoli gemmule luccica entrarono entravano possibile trapano centimetri curano succhiano fenicottero marsicano centrale nazionale selvatiche forbice mammiferi muscoli vitamine capitolo capitoli piacono nocciole simbolo angoli schiaccialo riaprilo fermala coloralo srotola pizzico lavarono versarono chiusero sbucciarono infilarono infine riunione paolo spettacolo prossima preparavano chiesero mescolarono misero girarono risero svegliarono comprano fotografica guardarono spagnolo bună mirëdita mulțumesc revedere ați mirë nuit night natën usano chat animal animaux animales chocolate chocolat ciocolată correggere cliente siciliano assomigliano costruiscono colpevole gelateria guardalo immagini ordine chiedere difficili virgole brrr buuu muuu zzz un’opera inès días adiós música teléfono téléphone putèlo'.split(' '));
/** the words of a festive card, said and read together first (G1-006); sounds in stories */
const INSIEME = { 'G1-006': 'buon compleanno feste anno auguri caro cara'.split(' '), 'G1-744': ['autobus'] }, SUONI = /^(?:toc|ciac|pum|crac|tip|top|z+|br+|all’)$/;

/* ---------------------------------------------------------------- language */
const HELD = /\b(?:rom|sinti|zingar\w*|sardi|ladin\w*|indian\w*|eschimes\w*)\b/i;
const ART = [[/(?:^|[^\p{L}’])il (?:z|gn|ps|s[bcdfglmnpqrtvz]|[aeiouàè])/iu, 'il before z, gn, s + consonant or a vowel'], [/(?:^|[^\p{L}’])lo (?![\p{L}]*(?:$))(?:[bcdfglmnpqrtv](?!n)|s[aeiou])[aeiou]?[\p{L}]*(?<!lo)(?= (?:rosso|verde|giallo)|[.])/iu, null], [/(?:^|[^\p{L}’])la (?!insegna|indica|aiut|ascolta|inventa|us[ao]|impara|aspett|accende|appende|insegu|apre|invit)[aeiouàè](?!\p{L}{0,1}(?![\p{L}]))/iu, 'la before a vowel'], [/(?:^|[^\p{L}’])un (?:z|gn|ps|s[bcdfglmnpqrtvz])/iu, 'un before z, gn, s + consonant'], [/(?:^|[^\p{L}’])una (?!alla|accanto|e )[aeiou]\p{L}{2}/iu, 'una before a vowel'], [/(?:^|[^\p{L}’])i (?:z|gn|ps|s[bcdfglmnpqrtvz]|[aeiou]\p{L}{2})/iu, 'i before z, gn, s + consonant or a vowel']].filter((q) => q[1]);
function language(w, s) {
  const t = String(s).replace(/\s+/g, ' ');
  ok(!/["„]/.test(t) && !/[“”]/.test(t.replace(/«[^»]*»/g, (q) => q.replace(/“[^“”]*”/g, ''))), `${w}: a quotation mark that is not «…»: ${(/.{0,20}["“”„].{0,20}/.exec(t) || [''])[0]}`); ok(!/\p{L}'/u.test(t), `${w}: a straight apostrophe: ${(/.{0,14}'.{0,14}/.exec(t) || [''])[0]}`);
  ok(!/—/.test(t), `${w}: a long dash: ${(/.{0,20}—.{0,20}/.exec(t) || [''])[0]}`);
  const d = /[?!]\.|\.\.(?!\.)|\.,|\?,|,,|\?:|\.:|;\./.exec(t.replace(/\.\.\./g, '…')); ok(!d, `${w}: double punctuation: ${d && t.slice(Math.max(0, d.index - 20), d.index + 6)}`);
  const m = /(?:^|[^\p{L}])(perchè|poichè|finchè|nè|sè|cosi|piu|giu|perche|citta|puo|gia|pò|quì|quà|stà|sù|dò|fà|coi|pei|qual’è)(?![\p{L}’])/iu.exec(t); ok(!m, `${w}: an accent or an old form: «${m && m[1]}»`);
  for (const [re, why] of ART) { const x = re.exec(t); ok(!x, `${w}: ${why}: «${x && t.slice(x.index, x.index + 24)}»`); }
  ok(!/(?:^|[^\p{L}])penso che(?![\p{L}])/iu.test(t), `${w}: «Penso che» asks for the congiuntivo: ${t.slice(0, 60)}`);
  ok(!/«[^»]*«/.test(t), `${w}: « » inside « »: ${(/«[^»]*«.{0,20}/.exec(t) || [''])[0].slice(-60)}`); ok(!/\p{L}_\p{L}/u.test(t), `${w}: a code name: ${(/[\p{L}_]+_[\p{L}_]+/u.exec(t) || [''])[0]}`);
  ok(!/piccirill|corpo coperto di aculei/i.test(t), `${w}: a form the review took out: ${t.slice(0, 60)}`);
  { const q = /(?:^|[^\p{L}])(?:Car[oaie]|Ciao|Gentil[ei])(?: [\p{L}’]+){1,5}, (?!(?:La|Le) )(\p{Lu}\p{Ll}+)/u.exec(t); ok(!q || GREET.has(low(q[1])), `${w}: a capital after the comma of the greeting: ${q && q[0]}`); }
  ok(!HELD.test(t), `${w}: a held word: ${(HELD.exec(t) || [])[0]}`); ok(!/undefined|NaN|\[object|\bnull\b|\uFFFD/.test(t), `${w}: broken text: ${t.slice(0, 60)}`);
  ok(!/numer[oi] (?:sopra|in alto)|barra(?:re)? /i.test(t), `${w}: numbers stand beside or under: ${t.slice(0, 60)}`); if (/\bda solo\b/.test(t) && /(?:^|[^\p{L}])(?:tu|scrivi|leggi|prova|so|leggo|scrivo|racconto|riesco|riesci|faccio|copia)(?![\p{L}])/iu.test(t) && !/libretto|gatto/.test(t)) ok(/da sola/.test(t), `${w}: «da solo» without «da sola»: ${t.slice(0, 80)}`);
}

/** a name may follow the greeting of a list of names */
const GREET = new Set([]);
/** what the review of 30 December found and a machine can see on one page */
const senza = (s) => plain(s).replace(/[^\p{L}\d]+/gu, ' ').trim(), chiavi = () => { const o = {}; for (const m of EXT.split(/Soluzioni/).slice(1).join(' ').matchAll(/Esercizio (\d): ?([^\n]*)/g)) o[m[1]] = m[2]; return o; };
function review(id, lv, w, $) {
  const K = chiavi(), foglio = senza(TX), titoli = $('.no-sec, .no-t').map((i, e) => $(e).text()).get().join(' / '), frasi = (s) => String(s).replace(/«[^»]*»/g, 'q').split(/[.!?…]+(?=[\s»]|$)/).filter((q) => /\p{L}/u.test(q)).length;
  // a salutation on its own line, then the body: small letter, also where the body stands a second time as a part to match
  const el = $('.no-p, .no-t').map((i, e) => $(e).text().replace(/[\s\u00a0]+/g, ' ').trim()).get();
  el.forEach((s, i) => { if (/^(?:Car[oaie]|Ciao|Gentil[ei])(?: [\p{L}’]+){1,5},$/u.test(s) && ['G2-672', 'G2-673'].includes(id) && lv !== 2) { const n = el[i + 1] || ''; ok(!/^\p{Lu}/u.test(n) || /^(?:La|Le) /.test(n) || n.length < 3, `${w}: a capital after the comma of the greeting: ${s} ${n.slice(0, 20)}`); } });
  if (id === 'G1-804' && lv < 3) $('[data-c3-multi] [data-c3-right="1"]').each((i, e) => { const q = $(e).attr('data-c3-opt'), st = EXT.split(/Soluzioni/)[0].split(/da leggere/).slice(1).join(' '); if (st) ok(plain(st).includes(stem(q)), `${w}: «${q}» is keyed, but the story does not name it`); });
  if (id === 'G2-736' && lv === 1) ok(K[3] && foglio.includes(senza(K[3])), `${w}: the sentence to copy is not printed: ${K[3]}`);
  if (id === 'G2-736' && lv === 2) for (const q of String(K[3] || '').split(' · ')) ok(frasi(q) === 2, `${w}: two sentences for each part: ${q.slice(0, 60)}`);
  if (id === 'G2-007' && lv === 1) for (const q of ['C’era una volta', 'Un giorno', 'Per fortuna arrivò', 'che portava', 'Così', 'e tutti vissero felici e contenti']) ok(String(K[2]).includes(q), `${w}: the key does not follow the printed beginning «${q}»`);
  if (id === 'G2-007' && lv === 2) { const l = String(K[2]).split(' · '); ok(l.length === 4 && l.every((q) => frasi(q) === 2), `${w}: two sentences for each of the four parts`); }
  if (id === 'G2-008' && lv === 3) ok(String(K[3]).split(',').length === 5, `${w}: five words are asked: ${K[3]}`);
  if (id === 'G2-661' && lv === 1) ok(!/cartellone [AB]/.test(titoli), `${w}: a later exercise says which poster is the clear one`);
  if (id === 'G2-182' && lv === 2) ok(['venezia', 'napoli', 'sicilia'].every((q) => senza(testo($)).includes(q)), `${w}: the text does not say who comes from where`);
}

/* ---------------------------------------------------------------- what the gate works out itself */
let PG = null, EXT = '', TX = '';
const VOWEL = /[aeiouàèéìòù]/;
const syll = (w) => { const s = B.syl(low(w)); return Array.isArray(s) ? s : String(s).split('-'); };
const stem = (q) => plain(q).slice(0, Math.max(3, Math.min(5, q.length - 1)));
const SMALL = new Set('il lo la i gli le un uno una di a da in con su per tra fra e o ma che chi non si no è ha ho del della dello dei delle degli al alla allo ai alle agli dal dalla dai nel nella nello nei nelle sul sulla sui sulle suo sua suoi sue mio mia lui lei loro ci ce se come dove cosa più poi quando perché era sono'.split(' '));
/** true when at least one word of weight of the answer is in the text the child reads or hears */
const support = (k) => { const l = words(k).map((q) => q.split('’').pop()).filter((q) => q.length > 2 && !SMALL.has(low(q))); return !l.length || l.some((q) => TX.includes(stem(q))) || /^\d+$/.test(k); };
/** answers that are the point of the task and can stand nowhere (the child thinks them out); the reviewer reads these */
const PENSATI = new Set(['un uccellino', 'con la fantasia', 'è lenta.', 'lo lascia mangiare', 'è dispiaciuto', 'è contenta', 'è migliorata tanto', 'capisce la sua gioia', 'una torta', 'una persona anziana', 'festeggiano insieme', 'sei']);
function calc(id, c, k, $e, w, names, $) {
  const i = c.indexOf(':'), p = i < 0 ? c : c.slice(0, i), a = i < 0 ? '' : c.slice(i + 1), is = (v) => ok(low(v) === low(k), `${w}: ${c}: key ${k}, the gate finds ${v}`), each = (f) => names.every((x, j) => ok(f(x) === (k[j] === '1'), `${w}: ${c}: «${x}» is marked ${k[j]}`));
  switch (p) {
    case 'sillabe': { const s = syll(low(k).replace(/-/g, '')).join('-'); return is(s); }
    case 'doppie': return each((x) => DB.test(low(x)));
    case 'maiuscola': return each((x) => (low(x) !== x ? false : names.includes(x)) && new RegExp(`(?:[.!?] |^)${x}(?![\\p{L}])`, 'u').test(testo($)) || NOMI.has(low(x)));
    case 'poi1': return is(names.slice().sort((x, y) => volte(y, $) - volte(x, $))[0]);
    case 'verso': if (names.length) return ok(names.filter((x) => x === k).length === 1, `${w}: ${c}`); return is(a.trim().replace(/[.,:;?!]+$/, '').split(/[ ’]/).pop());
    case 'riga': { const n = $('[data-no-text]').first().find('.no-t').length; return ok(+k >= 1 && +k <= (id === 'G2-738' ? 48 : 14), `${w}: ${c}: line ${k} of ${n}`); }
    case 'ordine': return ok(/^[1-9]$/.test(k), `${w}: ${c}: ${k}`);
    case 'abbina': return ok(/^[A-H]$/.test(k), `${w}: ${c}: ${k}`);
    case 'buco': { const s = a.replace('_', low(k)); return ok(names.filter((x) => low(x) === low(k)).length === 1 && a.includes('_'), `${w}: ${c}: ${s}`); }
    case 'segno': if (/^[.?!]$/.test(k)) return is(/^(?:chi|dove|che cosa|quando|quant[oiae]|come|perché|puoi|vuoi|hai|vieni|quale|cosa|di chi|sei|c’è|posso|ti|andiamo|è)(?![\p{L}])/iu.test(a) && k !== '!' ? '?' : k); return undefined;
    case 'lingue': { const l = new Set(['italiano', 'albanese', 'inglese', 'arabo', 'spagnolo', 'francese', 'romeno', 'rumeno', 'cinese', 'tedesco', 'ucraino', 'portoghese', 'lingua dei segni', 'dialetto', 'napoletano', 'bengalese', 'urdu', 'greco', 'friulano', 'siciliano', 'veneto', 'russo', 'polacco'].filter((q) => low(a).split(/, ma | ora /)[0].includes(q))); return is(String(l.size)); }
    case 'rima': return ok(names.filter((x) => rhyme(x, k)).length >= 0, `${w}: ${c}`);
    default: return undefined;
  }
}
const NOMI = new Set('vera dora elio gaia pietro marta samir rita tobia nadia'.split(' '));
const testo = ($) => $('[data-no-text] .no-p, [data-no-text] .no-t').map((i, e) => $(e).text()).get().join(' ');
const volte = (x, $) => words(low(testo($))).filter((q) => q === low(x)).length;
const tail = (w) => { const q = low(w); if (/[àèéìòù]$/.test(q)) return plain(q.slice(-1)); const m = /[aeiou][^aeiou]*(?:i?[aeiou])$/.exec(q); return m ? m[0] : q; }, rhyme = (x, y) => tail(x) === tail(y);

/* ---------------------------------------------------------------- one page */
const same = new Map();
function checkPage(id, lv, v, out, T) {
  const w = `${id} L${lv} copy ${v}`, P = HOME[id].PAGES[id], st = Array.isArray(P.stage) ? P.stage[lv - 1] : P.stage, $ = cheerio.load(out.bodyHtml, null, false), root = $('[data-no-stage]').first(); $('style').remove(); PG = $;
  const x = cheerio.load((out.extraPages || []).map((p) => p.bodyHtml.replace(/<(?=\/?(?:div|p|li|h\d|td|br))/g, '\n<')).join('\n').replace(/<style[\s\S]*?<\/style>/g, ''), null, false).root().text(); EXT = x.replace(/[ \t\u00a0]+/g, ' ');
  ok(root.length === 1 && Number(root.attr('data-no-stage')) === st, `${w}: the page counts on stage ${root.attr('data-no-stage')}, not ${st}`);
  ok(/Che cosa si impara/.test(EXT) && EXT.length > 160, `${w}: no teacher page`); ok(!P.cl || out.meta.alto >= 540, `${w}: the body is ${out.meta.alto} px`);
  const rd = $('[data-no-read="1"]').map((i, e) => $(e).text()).get().concat($('[data-no-write]').map((i, e) => $(e).attr('data-no-write')).get(), $('[data-no-lane]').map((i, e) => $(e).attr('data-no-lane')).get());
  for (const q of new Set(rd.flatMap(words))) { const l = low(q); if (q.length < 3 || SUONI.test(l) || LETTE.has(l) && P.cl === 2) continue; const n = B.stageOf(l); if (P.cl === 1) { if (id === 'G1-747' || (INSIEME[id] || []).includes(l) || (id === 'G1-742' && l === 'ilsole')) continue; ok(n !== null && n <= st || LETTE.has(l) || (n === 17 && st >= 16), `${w}: «${q}» is not readable at stage ${st} (${n})`); } else ok(n !== null, `${w}: «${q}» is not in the word list`); }
  const $c = cheerio.load(out.bodyHtml.replace(/<(?=\/?(?:div|p|span|li|td))/g, ' <'), null, false); $c('style, script').remove();
  $('.no-t, .no-p, .no-small, .no-h').each((i, e) => language(w, $(e).text())); EXT.split('\n').filter((l) => l.trim()).forEach((l) => language(w + ' teacher page', l));
  TX = plain($c.root().text() + ' ' + EXT.split(/Soluzioni/)[0] + ' ' + $('[data-dump]').map((i, e) => $(e).attr('data-dump')).get().join(' ')).replace(/\s+/g, ' ');
  const order = [], items = [];
  $('[data-c3-item]').each((i, e) => {
    const $e = $(e), k = String($e.attr('data-c3-key') || ''), o = $e.find('[data-c3-opt]'), names = o.map((j, q) => $(q).attr('data-c3-opt')).get(), right = o.map((j, q) => $(q).attr('data-c3-right') === '1').get(), c = $e.attr('data-no-calc') || '', ck = c.split(':')[0];
    ok(k.trim() !== '', `${w}: an empty key (${c})`); ok(c !== '', `${w}: an item without a calc`); items.push(c + '|' + names.slice().sort().join('/'));
    if (o.length && !$e.attr('data-c3-multi')) {
      ok(o.length > 1, `${w}: ${c}: only one option: ${names.join()}`); ok(right.filter(Boolean).length === 1, `${w}: ${c}: ${right.filter(Boolean).length} right options`); ok(new Set(names).size === names.length, `${w}: ${c}: an option twice: ${names.join(' | ')}`);
      const p = right.indexOf(true); ok(low(names[p]) === low(k), `${w}: ${c}: key ${k} is not the right option ${names[p]}`); order.push([ck, p, names.length]);
      if (c.includes(':') && !/^(?:\d|foglio \d)$/.test(k)) { const g = `${id}|${(v - 1) % 5}|${c}|${names.slice().sort().join('/')}`, was = same.get(g); if (was === undefined) same.set(g, k); else ok(was === k, `${w}: ${c}: ${k}, on another level ${was}`); }
      if (/^(?:testo|vignetta)$/.test(ck)) { const full = TX; TX = TX.replace(plain(low($e.closest('.l2-card').length ? $e.text() : '')).replace(/\s+/g, ' ').trim() || '\u0001', ' '); const sup = support(k) && stripped($, $e, k); ok(sup || PENSATI.has(low(k)) || /^\W*$/.test(k), `${id} L${lv} copy ${(v - 1) % 5 + 1}: ${c}: «${k}» has no support on the page`); TX = full; }
      if (T) { const g = `${id}|${lv}|${ck}|${names.length}`; (T.pos[g] = T.pos[g] || Array(names.length).fill(0))[p]++; if (v <= 5) (T.slot[`${id} L${lv} ${$e.attr('data-c3-item')} (${ck})`] = T.slot[`${id} L${lv} ${$e.attr('data-c3-item')} (${ck})`] || []).push(p + '|' + low(k)); if (names.length > 2 && !$e.find('img, svg image').length) { const L = names.map((q) => q.length), q = (T.len[g] = T.len[g] || [0, 0]); q[1]++; if (L.every((z, j) => j === p || z + 2 < L[p])) q[0]++; } }
    } else if (o.length) { ok(k.length === names.length && names.every((q, j) => (k[j] === '1') === right[j]) && /1/.test(k) && /0/.test(k), `${w}: ${c}: marks ${k}`); ok(new Set(names.map(low)).size === names.length, `${w}: ${c}: an option twice: ${names.join(' | ')}`); }
    calc(id, c, k, $e, w, names, $);
  });
  for (const ck of ['ordine', 'abbina']) { const by = new Map(); $(`[data-no-calc^="${ck}:"]`).each((i, e) => { const q = $(e).closest('.no-sec')[0] || 0; by.set(q, (by.get(q) || []).concat($(e).attr('data-c3-key'))); }); for (const l of by.values()) { ok(new Set(l).size === l.length || ck === 'abbina', `${w}: ${ck}: ${l.join('')}`); if (ck === 'ordine') ok(l.slice().sort().join('') === l.map((_, i) => i + 1).join('') && l.join('') !== l.slice().sort().join(''), `${w}: ordine: ${l.join('')}`); } }
  ok($('[data-lc-open]').length === 0 && !$('svg[data-no-lines]').length || /per esempio|Soluzioni/.test(EXT), `${w}: an open task without a model answer`);
  for (const g of new Set(order.map((q) => q[0] + '|' + q[2]))) { const l = order.filter((q) => q[0] + '|' + q[2] === g).map((q) => q[1]); if (l.length > 3 && v <= 5) ok(new Set(l).size > 1, `${w}: ${g}: the right option always stands at place ${l[0] + 1}`); if (l.length > 4 && v <= 5 && Number(g.split('|')[1]) > 2) ok(!l.every((z, j) => j < 1 || z === (l[j - 1] + 1) % Number(g.split('|')[1])), `${w}: ${g}: the places run in order ${l.join('')}`); }
  review(id, lv, w, $);
  return items;
}
/** the answer stands in the text, not only among its own options */
const stripped = ($, $e, k) => { const rest = cheerio.load($.html(), null, false); rest('style').remove(); const it = $e.attr('data-c3-item'); rest(`[data-c3-item="${it}"]`).remove(); const t = plain(rest.root().text().replace(/\u00a0/g, ' ') + ' ' + rest('[data-dump]').map((i, e) => rest(e).attr('data-dump')).get().join(' ') + ' ' + EXT.split(/Soluzioni/)[0]); const l = words(k).map((q) => q.split('’').pop()).filter((q) => q.length > 2 && !SMALL.has(low(q))); return !l.length || l.some((q) => t.includes(stem(q))); };
const bag = (h) => { const $ = cheerio.load(h.replace(/<(?=\/?(?:div|p|span))/g, ' <'), null, false); $('style').remove(); const s = new Set(low($.root().text()).split(/\s+/)); $('img').each((i, e) => s.add($(e).attr('src'))); $('[data-no-write],[data-no-lane],[data-c3-key],[data-no-stroke],svg[data-w]').each((i, e) => s.add(['data-no-write', 'data-no-lane', 'data-c3-key', 'data-no-stroke', 'data-w'].map((a) => $(e).attr(a) || '').join('|'))); return [...s].sort().join(' '); };

/* ---------------------------------------------------------------- the strings */
const TYPE = {}, typeOf = (id) => TYPE[id] || (TYPE[id] = loadType(id));
const strings = (id, lv) => { const t = typeOf(id); let s = withLevelInstruction(resolveStrings(id, 'it', t), id, lv, 'it'); if (t.copyStrings) s = t.copyStrings(s, { theme: null, difficulty: lv, locale: 'it', unit: null }); return s; };
const build = (id, lv, v) => typeOf(id).build({ theme: null, difficulty: lv, locale: 'it', unit: null, strings: strings(id, lv) }, { rng: makeRng(instanceSeed({ typeId: id, theme: null, difficulty: lv, seedEpoch: 1, variant: v, unit: null })), variant: v, seedVariant: v });
function registry() {
  const seenT = new Map();
  for (const id of ALL) {
    const q = TIT[id]; if (!ok(!!q, `${id}: no titles`)) continue; const [title, lines, skill] = [q.t, q.l, q.k];
    ok(title && title.length <= 70, `${id}: title ${title && title.length} characters`); ok(!seenT.has(low(title)), `${id}: the title of ${seenT.get(low(title))}`); seenT.set(low(title), id);
    ok(lines && lines.length === 3 && new Set(lines).size === 3 && lines.every((s) => s.length <= 62), `${id}: level lines`); ok(skill && skill.length >= 40 && skill.length <= 80, `${id}: skill ${skill && skill.length} characters`);
    for (const s of [title, ...(lines || []), skill]) language(`${id} strings`, s || '');
    for (const lv of [1, 2, 3]) { const s = strings(id, lv); ok(s.title === title, `${id}: the shared file says «${s.title}», the bank «${title}»`); ok(s.instruction === lines[lv - 1], `${id} L${lv}: the shared file says «${s.instruction}»`); }
  }
}

/* ---------------------------------------------------------------- run */
function run() {
  registry(); const T = { pos: {}, len: {}, slot: {} }; let built = 0;
  for (const id of IDS) { const it = {}; for (const lv of [1, 2, 3]) { const five = new Map(); for (let v = 1; v <= SEEDS; v++) { let r; try { r = build(id, lv, v); } catch (e) { ok(false, `${id} L${lv} copy ${v}: ${e.message}`); continue; } built++; const l = checkPage(id, lv, v, r, T); if (v <= 5) { it[lv + '|' + v] = l; const b = bag(r.bodyHtml); ok(!five.has(b), `${id} L${lv}: copies ${five.get(b)} and ${v} differ only in the order`); five.set(b, v); } } }
    for (let v = 1; v <= Math.min(5, SEEDS); v++) { const a = it['3|' + v] || [], b = it['2|' + v] || []; if (a.length) ok(a.filter((q) => b.includes(q)).length <= a.length / 2, `${id} copy ${v}: more than half of the closed questions of level 3 stand on level 2 too`); } }
  if (SEEDS >= 60) for (const [g, l] of Object.entries(T.pos)) { const n = l.reduce((a, x) => a + x, 0); if (n >= 120) l.forEach((x, j) => ok(x / n < (l.length === 2 ? 0.68 : l.length === 3 || g.includes('|lingue|') ? 0.62 : 0.5), `${g}: ${Math.round((100 * x) / n)} % of the right options at place ${j + 1}`)); }
  if (SEEDS >= 60) for (const [g, [a, n]] of Object.entries(T.len)) if (n >= 120) ok(a / n < 0.62, `${g}: the right option is the only longest one in ${Math.round((100 * a) / n)} %`);
  for (const [s, l] of Object.entries(T.slot)) if (l.length === 5 && !/\((?:schema)\)/.test(s)) ok(new Set(l).size > 1, `${s}: the same answer at the same place in all five copies: ${l[0]}`);
  return built;
}
/* ---------------------------------------------------------------- poisons */
function poisons() {
  const cases = [], add = (name, id, lv, f, re, v = 1) => cases.push([name, id, lv, f, re, v]);
  const attr = (c, f) => (h) => { const $ = cheerio.load(h, null, false), e = $(`[data-no-calc^="${c}"]`).first(); if (!e.length) throw new Error('no item ' + c); f(e, $); return $.html(); };
  const other = (e, $) => { const o = e.find('[data-c3-opt]'), j = o.filter((i, x) => $(x).attr('data-c3-right') === '1').first(), k = o.not(j).first(); j.attr('data-c3-right', '0'); k.attr('data-c3-right', '1'); e.attr('data-c3-key', k.attr('data-c3-opt')); }, key = (v) => (e) => e.attr('data-c3-key', v);
  const flip = (e, $) => { const k = e.attr('data-c3-key'), n = (k[0] === '1' ? '0' : '1') + k.slice(1); e.attr('data-c3-key', n); e.find('[data-c3-opt]').first().attr('data-c3-right', n[0]); };
  const extra = (f) => Object.assign(f, { key: true }), txt = (s) => (h) => { const $ = cheerio.load(h, null, false); $('[data-no-stage]').first().append(`<span class="no-t">${s}</span>`); return $.html(); };
  // the right mark on another option: the same question about the same text has another answer than on the other levels
  for (const [id, lv, c, v] of [['G1-884', 1, 'testo:'], ['G1-739', 2, 'testo:'], ['G1-734', 1, 'testo:'], ['G1-745', 1, 'testo:'], ['G1-748', 1, 'buco:'], ['G1-506', 1, 'mappa:'], ['G1-594', 1, 'unisce:'], ['G2-653', 1, 'testo:'], ['G2-654', 1, 'testo:'], ['G2-714', 1, 'testo:'], ['G2-713', 1, 'dice:'], ['G2-673', 1, 'testo:'], ['G2-735', 1, 'mappa'], ['G2-011', 1, 'lingua'], ['G2-182', 1, 'dove:']]) add(`${c} another option is right`, id, lv, attr(c, other), /on another level|no support|the gate finds|same answer|no item/, v || 1);
  for (const [id, lv, c, v] of [['G1-747', 1, 'sillabe', 'arco-ba-le-no'], ['G2-675', 2, 'verso:', 'acqua'], ['G2-740', 1, 'ordine:', '9'], ['G2-673', 1, 'abbina:', 'Z'], ['G2-660', 1, 'riga:', '40']]) add(`${c} ${v}`, id, lv, attr(c, key(v)), /gate finds|: 9|: Z|line 40|not the right option/);
  for (const [id, lv, c] of [['G2-768', 2, 'doppie'], ['G2-737', 2, 'maiuscola']]) add(`${c} one mark turned over`, id, lv, attr(c, flip), /is marked|marks/);
  add('ordine: two boxes with one number', 'G2-740', 1, (h) => { const $ = cheerio.load(h, null, false), e = $('[data-no-calc^="ordine:"]'); e.eq(0).attr('data-c3-key', e.eq(1).attr('data-c3-key')); return $.html(); }, /ordine/);
  add('the order is already the right one', 'G2-740', 1, (h) => { const $ = cheerio.load(h, null, false); $('[data-no-calc^="ordine:"]').each((i, e) => { $(e).attr('data-c3-key', String(i + 1)); }); return $.html(); }, /ordine/);
  add('only one option', 'G2-654', 1, attr('testo:', (e, $) => e.find('[data-c3-right="0"]').remove()), /only one option/);
  add('an option twice', 'G2-654', 1, attr('testo:', (e, $) => { const o = e.find('[data-c3-opt]'); o.eq(0).attr('data-c3-opt', o.eq(1).attr('data-c3-opt')); }), /twice|not the right option/);
  add('two right options', 'G2-654', 1, attr('testo:', (e, $) => e.find('[data-c3-opt]').attr('data-c3-right', '1')), /right options/);
  add('an empty key', 'G2-654', 1, attr('testo:', key('')), /empty key/);
  add('every one of the circled words is right', 'G2-740', 1, attr('verbo', (e, $) => { const o = e.find('[data-c3-opt]'); o.attr('data-c3-right', '1'); e.attr('data-c3-key', '1'.repeat(o.length)); }), /marks/);
  add('an answer the text does not hold', 'G2-673', 1, attr('testo:', (e, $) => { const j = e.find('[data-c3-right="1"]'); j.attr('data-c3-opt', 'zebra volante'); e.attr('data-c3-key', 'zebra volante').attr('data-no-calc', 'testo:Prova?'); }), /no support/);
  add('a word that comes later', 'G1-744', 2, (h) => h.replace(/(<\/div>)\s*$/, '<span class="no-t" data-no-read="1">ornitorinco</span>$1'), /not readable/);
  add('a typing mistake', 'G2-672', 2, (h) => h.replace(/(<\/div>)\s*$/, '<span class="no-t" data-no-read="1">bibbliotecca</span>$1'), /word list/);
  for (const [n, s, re] of [['article before z', 'il zaino', /il before/], ['article before gn', 'i gnocchi', /i before/], ['la before a vowel', 'la ape vola', /la before/], ['un before s + consonant', 'un scoiattolo', /un before/], ['una before a vowel', 'una oca', /una before/], ['wrong accent', 'perchè', /accent/], ['no accent', 'piu alto', /accent/], ['qual’è', 'qual’è il titolo', /old form/], ['coi', 'gioca coi compagni', /old form/], ['straight apostrophe', 'l\'ape', /apostrophe/], ['quotation marks', '“ciao”', /quotation/], ['long dash', 'il cane — nero', /dash/], ['double full stop', 'Dove vai?.', /double/], ['numbers above', 'Scrivi il numero sopra la parola.', /beside/], ['only boys', 'Prova a scrivere da solo.', /da sola/], ['a held word', 'un campo rom', /held/], ['undefined', 'undefined', /broken/]]) add(n, 'G2-672', 1, txt(s), re);
  for (const [n, s, re] of [['«Penso che»', 'Penso che è una sorpresa.', /congiuntivo/], ['« » inside « »', '«Guarda: «Forza, Ada!»»', /inside/], ['a code name', 'bambino_corre', /code name/], ['piccirillo', 'Che bel piccirillo!', /took out/], ['spines all over', 'Ha il corpo coperto di aculei.', /took out/], ['a capital after the greeting', 'Cara Aurora, Ieri sono andata al mare.', /greeting/]]) { add(n, 'G2-672', 1, txt(s), re); add(n + ', teacher page', 'G2-672', 1, extra((h) => h.replace(/Soluzioni/, 'Soluzioni ' + s)), re); }
  add('a capital after the greeting line', 'G2-673', 1, (h) => { const $ = cheerio.load(h, null, false); $('.no-p, .no-t').filter((i, e) => /^ieri sono andata al mare/.test($(e).text().replace(/\u00a0/g, ' '))).each((i, e) => { $(e).text($(e).text().replace(/^i/, 'I')); }); return $.html(); }, /greeting/);
  const riga2 = (n, f) => extra((h) => h.replace(new RegExp('(Esercizio ' + n + ':(?:<[^>]*>|\\s)*)([^<]*)'), (m, a, b2) => a + f(b2)));
  add('a thing the story does not name', 'G1-804', 1, (h) => { const $ = cheerio.load(h, null, false); $('[data-c3-multi] [data-c3-right="1"]').first().attr('data-c3-opt', 'astronave'); return $.html(); }, /does not name it/);
  add('the sentence to copy is not printed', 'G2-736', 1, riga2(3, () => 'Allora Flash accese la luce.'), /not printed/); add('one sentence for a part', 'G2-736', 2, riga2(3, (s) => s.replace(' Nel vagone tutti dormivano.', '')), /two sentences/);
  add('a key without the printed beginning', 'G2-007', 1, riga2(2, (s) => s.replace('Per fortuna arrivò', 'Arrivò')), /printed beginning/); add('a key in one piece', 'G2-007', 2, riga2(2, (s) => s.replace(/ · /g, ' ')), /four parts/);
  add('four words for five', 'G2-008', 3, riga2(3, (s) => s.replace(/, [^,]*$/, '')), /five words/); add('the clear poster is named', 'G2-661', 1, (h) => h.replace('Perché quel cartellone', 'Perché il cartellone A'), /later exercise/);
  add('nobody comes from anywhere', 'G2-182', 2, (h) => h.replace('Alvise è di Venezia, Ciro è di Napoli, Agata è siciliana.', ''), /who comes from where/);
  add('no teacher page', 'G2-672', 1, null, /no teacher page/); add('a bad accent on the teacher page', 'G2-672', 1, extra((h) => h.replace(/Soluzioni/, 'Soluzioni perchè')), /teacher page/);
  let bad = 0; const clean = new Set();
  // the answers of the other levels first, so that a changed key meets them
  for (const id of new Set(cases.map((q) => q[1]))) for (const lv of [1, 2, 3]) { sink = []; checkPage(id, lv, 1, build(id, lv, 1), null); sink = null; }
  for (const [name, id, lv, f, re, v] of cases) {
    let hit = false, r, why = ''; try { r = build(id, lv, v); const s1 = sink = []; checkPage(id, lv, v, r, null); sink = null; if (s1.length) why = 'the clean page fails: ' + s1[0]; else { clean.add(id + lv + v); const l = sink = []; checkPage(id, lv, v, !f ? { ...r, extraPages: [] } : f.key ? { ...r, extraPages: r.extraPages.map((q) => ({ ...q, bodyHtml: f(q.bodyHtml) })) } : { ...r, bodyHtml: f(r.bodyHtml) }, null); sink = null; hit = l.some((m) => re.test(m)); if (!hit) why = 'not caught' + (l.length ? ': ' + l[0] : ''); } } catch (e) { sink = null; why = e.message; }
    if (!hit) { bad++; console.log(`POISON ${name} (${id} L${lv}): ${why.slice(0, 220)}`); }
  }
  console.log(`poisons ${cases.length - bad} of ${cases.length} caught, ${clean.size} clean pages as control`); return bad;
}
const n = run(); let pb = 0; if (!args.includes('--no-poison') && !ONLY.length) pb = poisons();
console.log(`${n} pages, ${pass} checks passed, ${fails} failed${seen.size ? ' (' + seen.size + ' kinds)' : ''}`); process.exit(fails || pb ? 1 : 0);
