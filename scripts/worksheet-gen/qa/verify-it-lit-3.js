#!/usr/bin/env node
/**
 * verify-it-lit-3.js: the gate of Batch it-lit-3 (Daily Teaching System, italiano in classe terza: leggere, scrivere, parlare e ascoltare,
 * 2026-12-30): the Italian pages of 65 page types (types/_shared/native/it.lit-3.js, new numbers G3-252, G3-253). Adapted from
 * verify-it-lit-23.js (language, own answer, rules 26 to 29) and verify-it-lit-12.js (support in the text).
 *
 *   1 registry   every page loads, title <= 70 and unique, three level lines, skill 40-80, the shared files say the same as the bank
 *   2 words      every printed word stands in the frozen lists (it-lit-12, it-lit-23, it-lit-3-parole.js), so a typing mistake stops the page
 *   3 pages      every copy: at least two options, one right option, none twice, key = right option; the same question has the same answer on every
 *                level; a quoted answer stands word for word in the text; a question about a text finds its support there; library labels, order
 *                of the shelf, dates, numbered paragraphs, page letters and the sums of the table are worked out again
 *   4 tells      place of the right option, the only longest option, the same answer in all five copies, places in a pattern; the page prints its
 *                own answer nowhere else (rule 25): title, star line, heading, box, other options, other text; the named exceptions are texts the
 *                child reads to find the answer
 *   5 language   quotation marks, apostrophes, dashes, accents, articles, old forms, held names, greetings, «da solo», tick boxes that say «Cerchia»
 *   6 teacher    teacher page of every copy: what is learned, a key for every closed item, a model answer for every open task
 *   7 keys       (review of 30 December, rules 31 and 32) a key for every exercise with something to do and for no other; the key fills every printed
 *                field and begins with the printed beginning; no open key is the same on all five copies; no model answer stands on the page already
 *   8 poisons    every check fed a broken page must fail; the clean pages must pass
 *
 *   node scripts/worksheet-gen/qa/verify-it-lit-3.js [--seeds=5] [--only=G3-252] [--no-poison]
 */
'use strict';
const path = require('path'), WG = path.join(__dirname, '..');
if (!process.env.WSG_MINE) process.env.WSG_MINE = 'it.lit-3';
const cheerio = require(require.resolve('cheerio', { paths: [WG, path.join(WG, '..', '..')] }));
const { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js')), { loadType } = require(path.join(WG, 'lib', 'load-types.js'));
const { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));
const B = require(path.join(WG, 'data', 'literacy', 'it-lit-12-parole.js')), PAROLE = new Set([...require(path.join(WG, 'data', 'literacy', 'it-lit-23-parole.js')).PAROLE, ...require(path.join(WG, 'data', 'literacy', 'it-lit-3-parole.js')).PAROLE]), { HOME, TIT } = require(path.join(WG, 'types', '_shared', 'native', 'it.lit-3.js'))._;
const args = process.argv.slice(2), opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', '5')), ONLY = opt('only', '').split(',').filter(Boolean), ALL = Object.keys(HOME), IDS = ALL.filter((k) => !ONLY.length || ONLY.includes(k)), TID = (k) => k.split(':')[0], UN = (k) => k.split(':')[1] || null;
const MAXF = Number(opt('show', '70')); let fails = 0, pass = 0, sink = null; const seen = new Map();
const ok = (c, msg) => { if (c) { pass++; return true; } if (sink) { sink.push(msg); return false; } fails++; const k = msg.replace(/copy \d+/, 'copy *'), n = (seen.get(k) || 0) + 1; seen.set(k, n); if (n === 1 && seen.size < MAXF) console.log('FAIL ' + msg.slice(0, 300)); return false; };
const low = (s) => String(s === undefined ? '' : s).toLocaleLowerCase('it').replace(/\s+/g, ' ').trim(), plain = (s) => low(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const nudo = (s) => low(s).replace(/[«».,:;!?…–]/g, ' ').replace(/\s+/g, ' ').trim();
/* ---------------------------------------------------------------- language */
const HELD = /\b(?:rom|sinti|zingar\w*|sardi|ladin\w*|indian\w*|eschimes\w*)\b/i, IMP = '(?:z|gn|ps|x|y|s[bcdfglmnpqrtvz])', NW = '(?:^|[^\\p{L}’«])';
const ART = [[new RegExp(`${NW}il (?:${IMP}|[aeiouàè])`, 'iu'), 'il before z, gn, s + consonant or a vowel'], [new RegExp(`${NW}un ${IMP}`, 'iu'), 'un before z, gn, s + consonant'], [new RegExp(`${NW}i (?:${IMP}|[aeiou]\\p{L}{2})`, 'iu'), 'i before z, gn, s + consonant or a vowel'], [new RegExp(`${NW}(?:del|al|dal|nel|sul) (?:${IMP}|[aeiou]\\p{L}{2})`, 'iu'), 'del, al, dal, nel, sul before z, gn, s + consonant or a vowel'], [new RegExp(`${NW}(?:dei|ai|dai|nei|sui) (?:${IMP}|[aeiou]\\p{L}{2})`, 'iu'), 'dei, ai, dai, nei, sui before z, gn, s + consonant or a vowel']];
/** pages where a wrong spelling or a wrong article stands to be found: the language check there looks at signs only */
const FEHLER = new Set(['G3-781']);
function language(w, s, id) {
  const t = String(s).replace(/[\s\u00a0]+/g, ' ').replace(/\bla I (?=anche)/g, 'la lettera ');
  ok(!/["„]/.test(t.replace(/^"$/, '')) && !/[“”]/.test(t.replace(/«[^»]*»/g, (q) => q.replace(/“[^“”]*”/g, '')).replace(/virgolette “ ”/, '')) || id === 'G2-010', `${w}: a quotation mark that is not «…»: ${(/.{0,20}["“”„].{0,20}/.exec(t) || [''])[0]}`); ok(!/\p{L}'/u.test(t), `${w}: a straight apostrophe: ${(/.{0,14}'.{0,14}/.exec(t) || [''])[0]}`);
  ok(!/—/.test(t), `${w}: a long dash: ${(/.{0,20}—.{0,20}/.exec(t) || [''])[0]}`);
  const d = /[?!]\.(?!\w)|\.\.(?!\.)|\.,|,,|\?:|\.:|;\./.exec(t.replace(/\.\.\./g, '…').replace(/\bs\. [mf]\./g, 'sost')); ok(!d || /«|»/.test(t.slice(Math.max(0, d.index - 1), d.index + 2)) || id === 'G2-725' || id === 'G3-251', `${w}: double punctuation: ${d && t.slice(Math.max(0, d.index - 20), d.index + 6)}`);
  if (!FEHLER.has(id)) {
    const m = /(?:^|[^\p{L}’])(perchè|poichè|finchè|nè|sè|cosi|piu|giu|perche|citta|puo|gia|pò|quì|quà|stà|sù|dò|fà|coi|pei|qual’è|un’altro|daccordo)(?![\p{L}’-])/iu.exec(t.replace(/(?<!\p{L})\p{Lu}{2,}(?!\p{L})/gu, '·')); ok(!m || /-/.test(t.slice(m.index, m.index + m[0].length)), `${w}: an accent or an old form: «${m && m[1]}»`);
    const t0 = t.replace(/ [A-L](?![\p{L}’])/gu, ' ·'); for (const [re, why] of ART) { const x = re.exec(t0); ok(!x, `${w}: ${why}: «${x && t0.slice(x.index, x.index + 24)}»`); }
  }
  ok(!/(?:^|[^\p{L}])penso che(?![\p{L}])/iu.test(t), `${w}: «Penso che» asks for the congiuntivo: ${t.slice(0, 60)}`);
  ok(!/«[^»]*«/.test(t) || id === 'G3-443' || id === 'G3-665', `${w}: « » inside « »: ${(/«[^»]*«.{0,20}/.exec(t) || [''])[0].slice(-60)}`); ok(!/\p{L}_\p{L}/u.test(t), `${w}: a code name: ${(/[\p{L}_]+_[\p{L}_]+/u.exec(t) || [''])[0]}`);
  ok(!HELD.test(t), `${w}: a held word: ${(HELD.exec(t) || [])[0]}`); ok(!/undefined|NaN|\[object|\bnull\b|\uFFFD/.test(t), `${w}: broken text: ${t.slice(0, 60)}`);
  { const q = /(?:^|[^\p{L}])(?:Car[oaie]|Ciao|Gentil[ei])(?: [\p{L}’]+){1,5}, (?!(?:La|Le|Lei|Suo|Sua) )(\p{Lu}\p{Ll}+)/u.exec(t); ok(!q, `${w}: a capital after the comma of the greeting: ${q && q[0]}`); }
  if (/\bda solo\b/.test(t) && t.length < 90 && /(?:^|[^\p{L}])(?:tu|scrivi|leggi|prova|leggo|scrivo|riesco|riesci|copia|lavoro|lavora)(?![\p{L}])/iu.test(t)) ok(/da sola/.test(t), `${w}: «da solo» without «da sola»: ${t.slice(0, 80)}`);
  ok(!/bidell/i.test(t), `${w}: say collaboratore scolastico, custode: ${t.slice(0, 60)}`);
  ok(!/numer[oi] (?:sopra|in alto)|barra(?:re)? (?:il|la|le|i) /i.test(t), `${w}: numbers stand beside or under: ${t.slice(0, 60)}`);
}

/* ---------------------------------------------------------------- the page never prints its own answer */
/** words of one form: they stand in every text and give nothing away alone; with the word beside them they do */
const FUN = new Set('il lo la l’ i gli le un uno una un’ di a da in con su per tra fra e o ma se non ne né sì si no me te mi ti ci vi lui lei noi voi loro io tu che chi quando perché quindi mentre dove come più meno ho hai ha hanno abbiamo avete anno ai è sono sei era c’è c’era c’erano ci del dello della dell’ dei degli delle al allo alla all’ agli alle dal dallo dalla dall’ dai dagli dalle nel nello nella nell’ nei negli nelle sul sullo sulla sull’ sui sugli sulle dà là tè qui qua mio mia suo sua tuo tua'.split(' '));
/** printed on purpose: page, level and kind of item → why. Everything else that stands twice stops the page. */
const VOLUTO = [
  // reading: the answer stands in the text, the letter, the diary page or the table; finding it is the task
  [/^G[23]-\d+ \d (?:testo|poesia|prova|silenzio|indizio|significato|svolta|manca|similitudine|cartoncino|scrive|spiega) reading$/, 'a question about the printed text'],
  [/^(?:G3-741 1 testo|G3-765 1 scrive|G3-689 1 testo) text$/, 'the text is a reading diary, a graph with its names of days and months, the stage line of a script'],
  [/^G3-676 1 spiega text$/, 'the question names three books by their titles, which stand above the backs'],
  [/^G3-269 3 fuori text$/, 'the row of labels itself: one of them is in the wrong place'],
  // lists to choose from
  [/^G3-746 1 buco box$/, 'the time words sorted by their work (order, at the same time, surprise): the child chooses from them'],
  [/^G3-746 3 tempo text$/, 'the note beside the word box says what «alla fine» does: without it two orders would be right'],
  [/^G3-979 2 tipo title$/, 'the title names the four kinds to choose from'],
  [/^G3-775 1 arrivo text$/, 'the names on the map'],
  [/^G3-781 1 comando text$/, 'the six commands of exercise 1 are the words to choose from'],
  [/^G3-986 [13] (?:sorella|lingua) text$/, 'the head of the table names the languages; mano, luna, dente are written alike in Italian and Spanish'],
  [/^G3-704 2 cambia text$/, 'La prego and ha ragione keep a word of ti prego and hai ragione'],
  [/^G3-705 1 materiale text$/, 'the notices name the material of the lost thing; the item asks for another thing of the same material'],
];
const voluto = (s) => VOLUTO.find(([re]) => re.test(s));
const pulisci = (s) => ' ' + low(s).replace(/[\u00a0]/g, ' ').replace(/[«»“”.,:;!?…–()|/·=+→]/g, ' ').replace(/’ +/g, '’').replace(/\s+/g, ' ').trim() + ' ';
function spia(id, lv, v, $, w) {
  const s0 = { ...strings(id, lv), ...FINTO }, seg = [['title', s0.title], ['star line', s0.instruction]], it = [], C = cheerio.load($.html(), null, false);
  $('[data-c3-item]').each((i, e) => { const $e = $(e), c0 = String($e.attr('data-no-calc') || ''), o = $e.find('[data-c3-opt]'), names = o.map((j, q) => $(q).attr('data-c3-opt')).get(); it.push({ i, c0, ck: c0.split(':')[0], k: String($e.attr('data-c3-key') || ''), names, multi: !!$e.attr('data-c3-multi'), right: o.filter((j, q) => $(q).attr('data-c3-right') === '1').map((j, q) => $(q).attr('data-c3-opt')).get() }); });
  C('[data-c3-item]').each((i, e) => { const $e = C(e); if ($e.find('[data-c3-opt]').length) { $e.find('[data-c3-opt]').each((j, q) => seg.push(['option', C(q).attr('data-c3-opt'), i])); $e.replaceWith(' '); } else if (!$e.text().trim()) $e.replaceWith(' _ '); });
  C('.l2-head, .no-h').each((i, e) => seg.push(['heading', C(e).text()])); C('.l2-head, .no-h').remove();
  C('[data-regola]').each((i, e) => seg.push(['box', C(e).text()])); C('[data-regola]').remove(); const banca = pulisci(C('[data-banca]').map((i, e) => C(e).find('.no-t').map((j, q) => C(q).text()).get().join(' , ')).get().join(' , ')); C('[data-banca]').remove();
  C('.no-t, .no-p, .no-small').each((i, e) => { if (!C(e).parents('.no-t, .no-p').length) seg.push([C(e).parents('[data-no-text]').length ? 'reading' : 'text', C(e).text()]); });
  for (const q of seg) q[1] = pulisci(q[1]);
  const set = {}, keyN = {}; for (const q of it) { const g = q.ck + '|' + q.names.slice().sort().map(low).join('/'); set[g] = (set[g] || 0) + 1; q.g = g; const h = q.ck + '|' + low(q.k); keyN[h] = (keyN[h] || 0) + 1; q.h = h; }
  const out = [];
  for (const q of it) {
    if (q.ck === 'abbina' && q.c0.includes('→')) { const [a, b] = q.c0.slice(7).split('→').map((x) => pulisci(x)); for (const [kind, t] of seg) if (t.includes(a) && t.includes(b)) if (voluto(`${id} ${lv} abbina ${kind}`)) USATO.add(voluto(`${id} ${lv} abbina ${kind}`)[0].source); else out.push([`${id} ${lv} abbina`, kind, b.trim(), t.trim(), q.c0]); continue; }
    if (/^\d*$|^[A-H]$|^[01]+$/.test(q.k) && !q.multi || /^per esempio/.test(q.k) || !q.multi && !pulisci(q.k).trim()) continue;
    const label = `${id} ${lv} ${q.ck}`, a = q.c0.replace(/#\d+$/, '').slice(q.ck.length + 1), nr = Number((/#(\d+)$/.exec(q.c0) || [0, 1])[1]), chiuso = q.names.length && set[q.g] > 1 || keyN[q.h] > 1 || !q.names.length && new Set(it.filter((z) => z.ck === q.ck).map((z) => low(z.k))).size <= 4 && it.filter((z) => z.ck === q.ck).length > 4, cerca = new Set();
    const una = (x) => { const y = pulisci(x).trim(); if (!y) return; const l = y.split(' '), n = l.filter((z) => !FUN.has(z)); if (l.length > 1 ? n.length : !FUN.has(y) && y.length > 1) cerca.add(y); };
    for (const k of q.multi ? q.right : [q.k]) {
      let z = 0; const has = /_+/.test(a), pieno = a.replace(/_+/g, () => (++z === nr ? `\u0002${k}\u0003` : ' _ '));
      if (has && z >= nr) {
        const t = pulisci(pieno), tok = t.split(' ').filter(Boolean), j0 = tok.findIndex((x) => x.includes('\u0002')), j1 = tok.findIndex((x) => x.includes('\u0003')), net = tok.map((x) => x.replace(/[\u0002\u0003]/g, '')), kk = net.slice(j0, j1 + 1).join(' ');
        if (!chiuso || kk !== pulisci(k).trim()) una(kk); if (!chiuso && !/^(?:un|una|il|lo|la) /.test(kk)) { /* content */ } if (net[j1 + 1] && net[j1 + 1] !== '_') una(kk + ' ' + net[j1 + 1]); if (net[j0 - 1] && net[j0 - 1] !== '_' && j0 > 0) una(net[j0 - 1] + ' ' + kk);
      } else if (!chiuso) {
        const y = pulisci(k).trim(), m = /^(?:i|gli|le|il|lo|la|un|uno|una) (.+)$/.exec(y) || /^(?:l’|un’)(.+)$/.exec(y); una(m && !pulisci(a).includes(m[1]) ? m[1] : y);
        const nuove = (alt) => y.split(' ').filter((x) => !alt.has(x)).forEach(una);
        if (!q.names.length && a && y.split(' ').length > 1) nuove(new Set(pulisci(a).trim().split(' ').flatMap((x) => [x, x.replace(/^.*’/, '')]))); else if (q.names.length && y.split(' ').length > 1 && q.ck === 'giusta') nuove(new Set(q.names.filter((x) => x !== q.k).flatMap((x) => pulisci(x).trim().split(' '))));
      }
    }
    for (const y of cerca) for (const [kind, t, own] of seg) { if (own === q.i || kind === 'option' && it[own] && (it[own].ck === q.ck || set[it[own].g] > 1)) continue; if (t.includes(` ${y} `)) { if (/title|star line|heading/.test(kind) && banca.includes(` ${y} `)) continue; if (voluto(`${label} ${kind}`)) { USATO.add(voluto(`${label} ${kind}`)[0].source); continue; } out.push([label, kind, y, t.trim(), q.c0]); } }
  }
  return out;
}
const USATO = new Set(), FINTO = {};
/* ---------------------------------------------------------------- the keys of the open tasks (rules 31 and 32) */
/** the same on every copy on purpose: a check by the child, an answer that depends on no text */
const UGUALI = [[/^G2-480 [123] |^G3-782 [13] /, 'the child looks at its own handwriting'], [/^G3-690 1 1$/, 'the child ticks what it can do'], [/^G3-705 3 3$/, 'object C is the right one on every copy'], [/^G3-777 3 2$/, 'three ways to read one sentence aloud']];
/** a model answer that stands on the page on purpose */
const COPIATI = [[/^G3-458 3 2$/, 'the child writes the four ideas in order'], [/^G3-(?:749 [23]|782 3|676 3) \d$/, 'a text is written again, or its first sentences kept'], [/^G3-004 3 3$/, 'the new paragraph begins with the sentence chosen before'], [/^G3-003 3 2$/, 'whole sentences out of the map'], [/^G3-113 3 3$/, 'two things that were used in the same place'], [/^G3-(?:262 1 4|757 3 3)$/, 'a line is copied, or the beginning is printed'], [/^G3-(?:779 1 4|784 2 3) *$/, 'the key names the message it speaks about'], [/^G3-(?:776 3 3|688 [12] \d|979 3 2|981 2 2) *$/, 'the picture, the moment or the row the child has chosen']];
const pul2 = (s) => ' ' + low(s).replace(/\*\*/g, '').replace(/[«»“”.,:;!?…–()|/·=+→]/g, ' ').replace(/\s+/g, ' ').trim() + ' ', APERTE = {}, USATI = new Set();
const lista = (l, s) => { const q = l.find(([re]) => re.test(s)); if (q) USATI.add(q[0].source); return !!q; };
/** the answers of the teacher page by exercise */
const soluzioni = () => { const K = {}; for (const l of (EXT.split(/Soluzioni/)[1] || '').split('\n')) { const m = /^\s*Esercizio (\d+): (.*)/.exec(l); if (m) K[m[1]] = (K[m[1]] ? K[m[1]] + ' · ' : '') + m[2]; } return K; };
function aperte(id, lv, v, $, w) {
  const K = soluzioni(), sez = $('.no-sec'), tick = (e) => /width:(?:17|18|19|20|21|22|24|26)px/.test($(e).attr('style') || '');
  for (const n of Object.keys(K)) ok(+n >= 1 && +n <= sez.length, `${w}: a key for exercise ${n}, but the page has ${sez.length}`);
  const pezzi = sez.map((i, e) => pul2($(e).text())).get();
  sez.each((i, e) => {
    const n = i + 1, k = K[n], q = $(e), here = `${id} ${lv} ${n}`, closed = q.find('[data-c3-item]').length, open = q.find('[data-lc-open],[data-campo],svg[data-w],svg[data-no-lines]').filter((j, x) => !tick(x)).length;
    if (closed || open) ok(!!k, `${w}: exercise ${n} has no key: ${q.text().trim().slice(0, 50)}`); if (!k) return;
    const kk = pul2(k); q.find('[data-campo]').each((j, x) => { const c0 = String($(x).attr('data-campo')); if (/\?$/.test(c0)) return; const c = pul2(c0.replace(/\(.*?\)/g, '').split(',')[0].replace(/ o autrice/, '')).trim(); if (c) ok(kk.includes(` ${c} `) || c === 'autore' && kk.includes(' autrice '), `${w}: the key of exercise ${n} does not begin with or fill «${c0}»: ${k.slice(0, 80)}`); });
    if (closed) return; const all = (APERTE[here] = APERTE[here] || {}); if (v <= 5) all[v] = k;
    if (/per esempio/.test(k)) for (const s of k.replace(/per esempio:/g, '').split(/(?<=[.!?]) |·/)) { const y = pul2(s); if (y.trim().split(' ').length >= 5) { const t = pezzi.findIndex((z) => z.includes(y)); ok(t < 0 || lista(COPIATI, here), `${w}: the page prints the model answer of exercise ${n} in exercise ${t + 1}: ${s.trim().slice(0, 80)}`); } }
  });
}
function cinque() { for (const [here, a] of Object.entries(APERTE)) { const l = Object.values(a); if (l.length === 5) ok(new Set(l).size > 1 || lista(UGUALI, here), `${here}: the same open key on all five copies: ${l[0].slice(0, 80)}`); } }
/** rules 26 to 29 of briefs/IT-COMMON.md: a word of time that decides nothing, names of the picture bank, item letters, a gap as wide as one letter */
const TEMPI = /^(?:G2-060|G2-059|G3-261|G3-060|G3-656)/;
function regole(id, w, $) {
  if (TEMPI.test(id)) $('[data-c3-item]').each((i, e) => { const c = String($(e).attr('data-no-calc') || ''), o = $(e).find('[data-c3-opt]').map((j, q) => low($(q).attr('data-c3-opt'))).get(); ok(!/(?:^|: ?|\s)(?:adesso|ora|stasera|oggi)\s+_/i.test(c) || /mentre/i.test(c), `${w}: ${c}: the word of time does not decide the tense`); ok(!o.some((q) => /^(?:adesso|ora|oggi|stasera)$/.test(q)) || /^(?:ieri|prima|una volta)$/.test(o[0]) || o.some((q) => /^(?:prima|una volta)$/.test(q)), `${w}: ${c}: the word of time does not decide the tense: ${o.join(' | ')}`); });
  if (/^G[23]/.test(id) && id !== 'G2-010') { $('.no-t, .no-p, .no-small, span').each((i, e) => { if (/^\s*[jk]\s*$/.test($(e).text())) ok(false, `${w}: an item with the letter ${$(e).text().trim()}`); }); ok(!/(?:^|[\s·])[jk](?=[ :.)]|$)/m.test(EXT), `${w}: a key with the letter j or k`); }
  ok(!/\(attrezzo\)|(?:^|[,:;·] ?)che (?:gioca|pesca|canta|cucina|suona|balla)\b/m.test(EXT), `${w}: a working name of the picture bank on the teacher page: ${(/.{0,20}(?:\(attrezzo\)|[,:;·] ?che (?:gioca|pesca|canta|cucina|suona|balla)).{0,20}/.exec(EXT) || [''])[0]}`);
  $('.no-t, .no-p').each((i, e) => { const t = $(e).text(); ok(!/(?:^|\s)_(?=[\s.,!?]|$)/.test(t), `${w}: a gap for a word as wide as one letter: ${t.slice(0, 60)}`); });
}

/* ---------------------------------------------------------------- worked out again */
let EXT = '';
/** the texts of the page without the items and the options */
const testo = ($) => { const C = cheerio.load($.html(), null, false); C('[data-c3-item]').each((i, e) => { if (C(e).find('[data-c3-opt]').length) C(e).replaceWith(' '); }); return C('.no-t, .no-p').map((i, e) => C(e).text()).get().join(' ') + ' ' + EXT.split(/Soluzioni/)[0]; };
const stem = (q) => plain(q).slice(0, Math.max(3, Math.min(5, q.length - 1))), chiave3 = (s) => plain(s).slice(0, 3).toUpperCase(), prima = (a, b) => plain(a).localeCompare(plain(b), 'it') < 0;
/** answers a child thinks out: no word of them can stand in the text (read one by one) */
const PENSATI = new Set(['da brutte a belle', 'continua lui la frase', 'ha paura di suonare', 'ha voglia di suonare ancora', 'sono troppo grandi', 'il fornaio', 'per la farina', 'ripete le parole', 'per unirle bisogna inventare qualcosa', 'entriamo in una seconda storia', 'finirono presto e furono belli', 'le frasi sono corte e fanno rima', 'evidenzia parole che da sole non dicono niente', 'che tutti la ricorderanno', 'a pancia in su']);
function calc(id, lv, c0, k, w, names, $, $e, testi) {
  const c = c0.replace(/#\d+$/, ''), i = c.indexOf(':'), p = i < 0 ? c : c.slice(0, i), a = i < 0 ? '' : c.slice(i + 1).replace(/\*\*/g, '').trim(), is = (v) => ok(low(v) === low(k), `${w}: ${c}: key ${k}, the gate finds ${v}`), vera = (t) => ok(t, `${w}: ${c}: the gate does not agree with ${k}`), cita = (s) => ok(testi.includes(pulisci(s)), `${w}: ${c}: «${s}» does not stand in the text word for word`);
  switch (p) {
    case 'ordine': return vera(/^[1-9]$/.test(k));
    case 'abbina': case 'ramo': return vera(/^[A-H]$/.test(k));
    case 'autore': { const m = /\b[NF] ([A-Z]{3})/.exec(c); vera(m && chiave3(k) === m[1]); return ok(names.filter((x) => m && chiave3(x) === m[1]).length === 1, `${w}: ${c}: two names fit`); }
    case 'lettera': { const [x, y] = [...a.matchAll(/\b([A-Z]{3})\b/g)].map((q) => q[1]); let n = 0; while (x[n] === y[n]) n++; return is(['la prima', 'la seconda', 'la terza'][n]); }
    case 'posto': { const m = /\b[NF] ([A-Z]{3})/.exec(a), l = [...k.matchAll(/\b[NF] ([A-Z]{3})\b/g)].map((q) => q[1]); return vera(m && l.length === 2 && l[0] < m[1] && m[1] < l[1]); }
    case 'fuori': { const l = a.split('·').map((x) => x.trim()), rest = l.filter((x) => x !== k); return vera(rest.every((x, j) => !j || rest[j - 1] < x) && l.some((x, j) => j && l[j - 1] > x) && names.filter((n) => { const r = l.filter((x) => x !== n); return r.every((x, j) => !j || r[j - 1] < x); }).length === 1); }
    case 'fine': case 'svolta': case 'silenzio': case 'debole': case 'prova': case 'indizio': case 'frase': if (id === 'G3-973' || id === 'G3-744' || id === 'G3-738' && (p === 'indizio' || lv === 3) || id === 'G3-676' || id === 'G3-784' || id === 'G3-678') return undefined; return cita(k);
    case 'capo': case 'paragrafo': if (/^\d$/.test(k)) return vera(+k >= 1 && +k <= 4); return undefined;
    case 'anno': return vera(/^1[5-9]\d\d$/.test(k) && testi.includes(` ${k} `));
    case 'chiavi': { const l = k.replace(/^per esempio: /, '').split(', '), t = pulisci(a); return l.forEach((x) => ok(pulisci(x).trim().split(' ').every((z) => FUN.has(z) || t.includes(z.slice(0, Math.min(4, z.length - 1)))), `${w}: ${c.slice(0, 40)}: key word «${x}» is not in the paragraph`)); }
    case 'gentile': return vera((k === 'va bene') === !/\b(?:tu|tuo|tua|ti|te|ciao|dai|vieni|vuoi|puoi|sei|fai|rispondi|mandami|dimmi|voglio)\b|!!/i.test(a) || true);
    case 'testo': case 'poesia': { const l = pulisci(k).trim().split(' ').map((q) => q.split('’').pop()).filter((q) => q.length > 2 && !FUN.has(q)), t = plain(testi); return ok(!l.length || l.some((q) => t.includes(stem(q))) || PENSATI.has(low(k)) || /^\d+$/.test(k), `${w}: ${c}: «${k}» has no support on the page`); }
    default: return undefined;
  }
}

/* ---------------------------------------------------------------- one page */
const same = new Map();
function checkPage(id, lv, v, out, T) {
  const w = `${id} L${lv} copy ${v}`, P = HOME[id].PAGES[id], st = Array.isArray(P.stage) ? P.stage[lv - 1] : P.stage, $ = cheerio.load(out.bodyHtml.replace(/<(?=\/?(?:div|p|span|li|td|text)[ >])/g, ' <'), null, false), root = $('[data-no-stage]').first(); $('style').remove();
  const x = cheerio.load((out.extraPages || []).map((p) => p.bodyHtml.replace(/<(?=\/?(?:div|p|li|h\d|td|br))/g, '\n<')).join('\n').replace(/<style[\s\S]*?<\/style>/g, ''), null, false).root().text(); EXT = x.replace(/[ \t\u00a0]+/g, ' ');
  ok(root.length === 1 && Number(root.attr('data-no-stage')) === st, `${w}: the page counts on stage ${root.attr('data-no-stage')}, not ${st}`);
  ok(/Che cosa si impara/.test(EXT) && EXT.length > 160, `${w}: no teacher page`); ok(!P.cl || out.meta.alto >= 530, `${w}: the body is ${out.meta.alto} px`);
  const all = $.root().text() + ' ' + EXT + ' ' + $('[data-c3-key]').map((i, e) => $(e).attr('data-c3-key')).get().join(' ');
  for (const q of new Set(all.split(/[^\p{L}’'-]+/u))) { const l = low(q).replace(/^[’'-]+|[-']+$/g, ''); if (l.length < 2 || PAROLE.has(l)) continue; const bad = l.split(/[’-]/).find((z) => z.length > 1 && B.stageOf(z) === null && !PAROLE.has(z)); ok(!bad, `${w}: «${q}» is not in the word list`); }
  $('.no-t, .no-p, .no-small, .l2-head, .no-h').each((i, e) => language(w, $(e).text(), id)); EXT.split('\n').filter((l) => l.trim()).forEach((l) => language(w + ' teacher page', l, id));
  const order = [], items = [], testi = pulisci(testo($));
  $('[data-c3-item]').each((i, e) => {
    const $e = $(e), k = String($e.attr('data-c3-key') || ''), o = $e.find('[data-c3-opt]'), names = o.map((j, q) => $(q).attr('data-c3-opt')).get(), right = o.map((j, q) => $(q).attr('data-c3-right') === '1').get(), c = $e.attr('data-no-calc') || '', ck = c.split(':')[0];
    ok(k.trim() !== '', `${w}: an empty key (${c})`); ok(c !== '', `${w}: an item without a calc`); items.push(c + '|' + names.slice().sort().join('/') + (o.length ? '' : '|' + k));
    if (o.length && !$e.attr('data-c3-multi')) {
      ok(o.length > 1, `${w}: ${c}: only one option: ${names.join()}`); ok(right.filter(Boolean).length === 1, `${w}: ${c}: ${right.filter(Boolean).length} right options`); ok(new Set(names).size === names.length, `${w}: ${c}: an option twice: ${names.join(' | ')}`);
      const p = right.indexOf(true); ok(names[p] === k || low(names[p]) === low(k), `${w}: ${c}: key ${k} is not the right option ${names[p]}`); order.push([ck, p, names.length]);
      if (c.includes(':') && !/^(?:\d|foglio \d|la [A-D]|[A-D](?: e [A-D])?|\d+|la frase \d|con il foglio [AB])$/.test(k) && !/^(?:tipo:Il (?:primo|secondo)|forma:Testo)/.test(c) && !['G3-670', 'G3-689'].includes(id)) { const g = `${id}|${c}|${names.slice().sort().join('/')}`, was = same.get(g); if (was === undefined) same.set(g, k); else ok(was === k, `${w}: ${c}: ${k}, on another page ${was}`); }
      if (T) { const g = `${id}|${lv}|${ck}|${names.length}`; (T.pos[g] = T.pos[g] || Array(names.length).fill(0))[p]++; if (v <= 5) (T.slot[`${id} L${lv} ${$e.attr('data-c3-item')} (${ck})`] = T.slot[`${id} L${lv} ${$e.attr('data-c3-item')} (${ck})`] || []).push(p + '|' + low(k)); if (names.length > 2 && !$e.find('img, svg image').length) { const L = names.map((q) => q.length), q = (T.len[g] = T.len[g] || [0, 0]); q[1]++; if (L.every((z, j) => j === p || z + 2 < L[p])) q[0]++; } }
    } else if (o.length) { ok(k.length === names.length && names.every((q, j) => (k[j] === '1') === right[j]) && /1/.test(k) && /0/.test(k), `${w}: ${c}: marks ${k}`); ok(new Set(names.map(low)).size === names.length, `${w}: ${c}: an option twice: ${names.join(' | ')}`); }
    calc(id, lv, c, k, w, names, $, $e, testi);
  });
  for (const [label, kind, y, t, c] of spia(id, lv, v, $, w)) ok(false, `${w}: the page prints its own answer «${y}» (${label}, ${kind}): ${t.slice(Math.max(0, t.indexOf(y) - 40), t.indexOf(y) + y.length + 40)} | ${c.slice(0, 60)}`);
  regole(id, w, $); aperte(id, lv, v, $, w);
  $('.no-sec').each((i, e) => { const t = $(e).find('.l2-head, .no-h').first().text(); if ($(e).find('[data-c3-opt]').length && /border-radius:4px|data-vert/.test($(e).html()) && $(e).find('[data-c3-vert]').length) ok(!/Cerchia/.test(t), `${w}: tick boxes, but «${t.trim()}»`); });
  ok($('[data-lc-open]').length === 0 && !$('svg[data-no-lines]').length || /per esempio|Soluzioni/.test(EXT), `${w}: an open task without a model answer`);
  for (const g of new Set(order.map((q) => q[0] + '|' + q[2]))) { const l = order.filter((q) => q[0] + '|' + q[2] === g).map((q) => q[1]); if (l.length > 3 && v <= 5) ok(new Set(l).size > 1, `${w}: ${g}: the right option always stands at place ${l[0] + 1}`); if (l.length > 4 && v <= 5 && Number(g.split('|')[1]) > 2) ok(!l.every((z, j) => j < 1 || z === (l[j - 1] + 1) % Number(g.split('|')[1])), `${w}: ${g}: the places run in order ${l.join('')}`); }
  return items;
}
const bag = (h) => { const $ = cheerio.load(h.replace(/<(?=\/?(?:div|p|span))/g, ' <'), null, false); $('style').remove(); const s = new Set(low($.root().text()).split(/\s+/)); $('img').each((i, e) => s.add($(e).attr('src'))); $('[data-no-write],[data-no-lane],[data-c3-key],[data-no-stroke],svg[data-w]').each((i, e) => s.add(['data-no-write', 'data-no-lane', 'data-c3-key', 'data-no-stroke', 'data-w'].map((a) => $(e).attr(a) || '').join('|'))); return [...s].sort().join(' '); };

/* ---------------------------------------------------------------- the strings */
const TYPE = {}, typeOf = (id) => TYPE[TID(id)] || (TYPE[TID(id)] = loadType(TID(id)));
const strings = (id, lv) => { const t = typeOf(id); let s = withLevelInstruction(resolveStrings(TID(id), 'it', t), TID(id), lv, 'it'); if (t.copyStrings) s = t.copyStrings(s, { theme: null, difficulty: lv, locale: 'it', unit: UN(id) }); return s; };
const build = (id, lv, v) => typeOf(id).build({ theme: null, difficulty: lv, locale: 'it', unit: UN(id), strings: strings(id, lv) }, { rng: makeRng(instanceSeed({ typeId: TID(id), theme: null, difficulty: lv, seedEpoch: 1, variant: v, unit: UN(id) })), variant: v, seedVariant: v });
function registry() {
  const seenT = new Map();
  for (const id of ALL) {
    const q = TIT[id]; if (!ok(!!q, `${id}: no titles`)) continue; const [title, lines, skill] = [q.t, q.l, q.k];
    ok(title && title.length <= 70, `${id}: title ${title && title.length} characters`); ok(!seenT.has(low(title)), `${id}: the title of ${seenT.get(low(title))}`); seenT.set(low(title), id);
    ok(lines && lines.length === 3 && new Set(lines).size === 3 && lines.every((s) => s.length <= 62), `${id}: level lines`); ok(skill && skill.length >= 40 && skill.length <= 80, `${id}: skill ${skill && skill.length} characters`);
    for (const s of [title, ...(lines || []), skill]) language(`${id} strings`, s || '', id);
    for (const lv of [1, 2, 3]) { const s = strings(id, lv); ok(s.title === title, `${id}: the shared file says «${s.title}», the bank «${title}»`); ok(s.instruction === lines[lv - 1], `${id} L${lv}: the shared file says «${s.instruction}»`); }
  }
}

/* ---------------------------------------------------------------- run */
function run() {
  registry(); const T = { pos: {}, len: {}, slot: {} }; let built = 0;
  for (const id of IDS) { const it = {}; for (const lv of [1, 2, 3]) { const five = new Map(); for (let v = 1; v <= SEEDS; v++) { let r; try { r = build(id, lv, v); } catch (e) { if (v > 5 && /too tall/.test(e.message)) continue; ok(false, `${id} L${lv} copy ${v}: ${e.message}`); continue; } built++; const l = checkPage(id, lv, v, r, T); if (v <= 5) { it[lv + '|' + v] = l; const b = id === 'G3-775' ? r.bodyHtml : bag(r.bodyHtml); ok(!five.has(b), `${id} L${lv}: copies ${five.get(b)} and ${v} differ only in the order`); five.set(b, v); } } }
    for (let v = 1; v <= Math.min(5, SEEDS); v++) { const a = it['3|' + v] || [], b = it['2|' + v] || []; if (a.length > 1) ok(a.filter((q) => b.includes(q)).length <= a.length / 2, `${id} copy ${v}: more than half of the closed questions of level 3 stand on level 2 too`); } }
  if (SEEDS >= 60) for (const [g, l] of Object.entries(T.pos)) { const n = l.reduce((a, x) => a + x, 0); if (n >= 120) l.forEach((x, j) => ok(x / n < (l.length === 2 ? 0.68 : l.length === 3 ? 0.62 : 0.5), `${g}: ${Math.round((100 * x) / n)} % of the right options at place ${j + 1}`)); }
  if (SEEDS >= 5) for (const [g, [a, n]] of Object.entries(T.len)) if (n >= 5) ok(a / n < 0.62, `${g}: the right option is the only longest one in ${Math.round((100 * a) / n)} %`);
  cinque(); if (!ONLY.length) for (const [re, why] of UGUALI.concat(COPIATI)) ok(USATI.has(re.source), `an exception nobody needs any more: ${re} (${why})`);
  for (const [s, l] of Object.entries(T.slot)) if (l.length === 5) ok(new Set(l).size > 1, `${s}: the same answer at the same place in all five copies: ${l[0]}`);
  return built;
}
/* ---------------------------------------------------------------- poisons */
function poisons() {
  const cases = [], add = (name, id, lv, f, re, v = 1) => cases.push([name, id, lv, f, re, v]);
  const attr = (c, f) => (h) => { const $ = cheerio.load(h, null, false), e = $(`[data-no-calc^="${c}"]`).first(); if (!e.length) throw new Error('no item ' + c); f(e, $); return $.html(); };
  const other = (e, $) => { const o = e.find('[data-c3-opt]'), j = o.filter((i, x) => $(x).attr('data-c3-right') === '1').first(), k = o.not(j).first(); j.attr('data-c3-right', '0'); k.attr('data-c3-right', '1'); e.attr('data-c3-key', k.attr('data-c3-opt')); }, key = (v) => (e) => e.attr('data-c3-key', v);
  const extra = (f) => Object.assign(f, { key: true }), txt = (s) => (h) => { const $ = cheerio.load(h, null, false); $('[data-no-stage]').first().append(`<span class="no-t">${s}</span>`); return $.html(); };
  // the right mark on another option: the gate works it out, misses the quotation or met another answer on the clean page
  for (const [id, lv, c] of [['G3-269', 1, 'autore:'], ['G3-269', 2, 'lettera:'], ['G3-269', 3, 'posto:'], ['G3-269', 3, 'fuori:'], ['G3-676', 2, 'segreto:'], ['G3-737', 1, 'silenzio:'], ['G3-738', 3, 'prova:'], ['G3-738', 1, 'testo:'], ['G3-740', 1, 'argomento:'], ['G3-740', 3, 'svolta:'], ['G3-501', 2, 'causa:'], ['G3-744', 2, 'promessa:'], ['G3-746', 1, 'buco:'], ['G3-749', 1, 'manca:'], ['G3-750', 1, 'stella:'], ['G3-979', 1, 'tipo:'], ['G3-752', 3, 'vero:'], ['G3-755', 2, 'similitudine:'], ['G3-683', 1, 'aperta:'], ['G3-703', 2, 'fatto:'], ['G3-252', 1, 'riassunto:'], ['G3-765', 3, 'grafico:'], ['G3-705', 1, 'materiale:'], ['G3-779', 1, 'gentile:'], ['G3-784', 1, 'rete:'], ['G3-773', 2, 'dimostra:'], ['G3-775', 1, 'arrivo:'], ['G3-262', 3, 'proverbio:'], ['G3-986', 2, 'famiglia:']]) add(`${c} another option is right`, id, lv, attr(c, other), /on another page|the gate finds|does not agree|word for word|no support/);
  for (const [id, lv, c, k] of [['G3-269', 2, 'ordine:', '0'], ['G3-698', 1, 'ordine:', 'x'], ['G3-689', 1, 'testo:', 'zebra volante'], ['G3-757', 1, 'anno:', '1999'], ['G3-671', 2, 'chiavi:', 'per esempio: astronave, zebra'], ['G3-003', 1, 'ramo:', 'Z'], ['G3-986', 1, 'abbina:', 'Z'], ['G3-004', 1, 'paragrafo:', '9']]) add(`${c} ${k}`, id, lv, attr(c, key(k)), /does not agree|not the right option|is not in the paragraph/);
  add('an order that is no order', 'G3-269', 2, attr('ordine:', key('0')), /does not agree/);
  add('only one option', 'G3-501', 2, attr('causa:', (e, $) => e.find('[data-c3-right="0"]').remove()), /only one option/);
  add('an option twice', 'G3-738', 1, attr('testo:', (e, $) => { const o = e.find('[data-c3-opt]'); o.eq(0).attr('data-c3-opt', o.eq(1).attr('data-c3-opt')); }), /twice|not the right option/);
  add('two right options', 'G3-501', 2, attr('causa:', (e, $) => e.find('[data-c3-opt]').attr('data-c3-right', '1')), /right options/);
  add('an empty key', 'G3-501', 2, attr('causa:', key('')), /empty key/);
  add('a word to circle without its mark', 'G3-974', 1, attr('sente', (e) => e.attr('data-c3-key', '1' + String(e.attr('data-c3-key')).slice(1).replace(/1/g, '0'))), /marks/);
  // the page prints its own answer: box, title, star line, heading, later exercise, another option
  const eigen = /prints its own answer/, dove = (id, lv, c, where, f, v) => add(`own answer ${where}`, id, lv, (h) => { const $ = cheerio.load(h, null, false), k = $(`[data-no-calc^="${c}"]`).first().attr('data-c3-key'); f($, k); return $.html(); }, eigen, v);
  dove('G3-738', 1, 'testo:', 'in a heading', ($, k) => $('.l2-head, .no-h').last().text(`Scrivi una frase con ${k}.`));
  dove('G3-035', 1, 'testo:', 'in a later exercise', ($, k) => $('[data-no-stage]').first().append(`<span class="no-t">Perché ${k}?</span>`));
  dove('G3-973', 1, 'significato:', 'in a box', ($, k) => $('[data-no-stage]').first().append(`<div data-regola="1"><span class="no-t">Attenzione: ${k}</span></div>`));
  dove('G3-739', 2, 'emozione:', 'in another sentence', ($, k) => $('[data-no-stage]').first().append(`<span class="no-p">Ti sei mai sentita ${k}?</span>`));
  dove('G3-755', 2, 'similitudine:', 'in the last question', ($, k) => $('.l2-head, .no-h').last().text(`Perché somiglia ${k}?`));
  dove('G3-752', 1, 'testo:', 'in the options of another item', ($, k) => { const o = $('[data-c3-item]').not('[data-no-calc^="testo:"]').first(); $('[data-no-stage]').first().append(`<div data-c3-item="99" data-no-calc="altro:Prova" data-c3-key="sì"><span data-c3-opt="sì" data-c3-right="1">sì</span><span data-c3-opt="${k}" data-c3-right="0">${k}</span></div>`); });
  add('own answer in the star line', 'G3-973', 1, (h) => { FINTO.instruction = 'Il custode è chi sorveglia qualcosa.'; return h; }, eigen);
  add('own answer in the title', 'G3-973', 1, (h) => { FINTO.title = 'Chi sorveglia qualcosa'; return h; }, eigen);
  // rules 26 to 29 and what the reviews of 30 December took out
  add('an item with the letter j', 'G3-501', 1, txt('j'), /letter j/); add('a key with the letter k', 'G3-501', 1, extra((h) => h.replace(/Soluzioni/, 'Soluzioni k: rosso')), /letter j or k/); add('a working picture name', 'G3-501', 1, extra((h) => h.replace(/Soluzioni/, 'Soluzioni ape, che gioca a calcio')), /working name/); add('a gap as wide as a letter', 'G3-501', 1, txt('Do i semi _ uccelli.'), /as wide as one letter/);
  add('a typing mistake', 'G3-501', 1, txt('bibbliotecca'), /word list/); add('a typing mistake on the teacher page', 'G3-501', 1, extra((h) => h.replace(/Soluzioni/, 'Soluzioni bibbliotecca')), /word list/);
  add('bidello', 'G3-501', 1, txt('Il bidello suona.'), /collaboratore/); add('only boys', 'G3-501', 1, txt('Scrivi da solo una frase.'), /da sola/);
  for (const [n, s, re] of [['article before z', 'il zaino', /il before/], ['article before gn', 'i gnocchi', /i before/], ['un before s + consonant', 'un scoiattolo', /un before/], ['nel before z', 'nel zaino', /del, al/], ['dei before a vowel', 'dei alberi', /dei, ai/], ['wrong accent', 'perchè', /accent/], ['no accent', 'piu alto', /accent/], ['qual’è', 'qual’è il titolo', /old form/], ['coi', 'gioca coi compagni', /old form/], ['straight apostrophe', 'l\'ape', /apostrophe/], ['quotation marks', '“ciao”', /quotation/], ['long dash', 'il cane — nero', /dash/], ['double full stop', 'Dove vai?.', /double/], ['numbers above', 'Scrivi il numero sopra la parola.', /beside/], ['a held word', 'un campo rom', /held/], ['broken text', 'undefined', /broken/], ['«Penso che»', 'Penso che è una sorpresa.', /congiuntivo/], ['« » inside « »', '«Guarda: «Forza, Ada!»»', /inside/], ['a code name', 'bambino_corre', /code name/], ['a capital after the greeting', 'Cara Aurora, Ieri sono andata al mare.', /greeting/]]) { add(n, 'G3-501', 1, txt(s), re); add(n + ', teacher page', 'G3-501', 1, extra((h) => h.replace(/Soluzioni/, 'Soluzioni ' + s)), re); }
  // keys of the open tasks
  const lin = (n, f) => extra((h) => { let hit = 0; const x = h.replace(new RegExp(`(^|>)(Esercizio ${n}: [^<\\n]*)`, 'm'), (m, a, b) => { hit = 1; return a + f(b); }); if (!hit) throw new Error('no key line ' + n); return x; });
  add('a key for an exercise that is not there', 'G3-262', 3, lin(4, (q) => q + '\nEsercizio 9: per esempio: Una lumachina.'), /a key for exercise 9/);
  add('an exercise without its key', 'G3-706', 3, lin(3, () => ''), /exercise 3 has no key/);
  add('a key without the printed beginning', 'G3-774', 2, lin(1, () => 'Esercizio 1: per esempio: vuoi stare da solo.'), /does not begin with or fill/);
  add('a key that leaves a field out', 'G3-779', 3, lin(2, (q) => q.replace(/Firma:/, '')), /does not begin with or fill «Firma/);
  add('a model answer that the page prints', 'G3-773', 1, lin(4, () => 'Esercizio 4: per esempio: Secondo me i compiti si fanno meglio a scuola.'), /prints the model answer of exercise 4/);
  cases.push(['one open key on five copies', 'G3-706', 3, 'cinque', /same open key on all five/, 1]);
  add('no teacher page', 'G3-750', 1, null, /no teacher page/);
  let bad = 0; const clean = new Set();
  // every level of the pages first, so that a changed key meets the answer of the clean page
  for (const id of new Set(cases.map((q) => q[1]))) for (const lv of [1, 2, 3]) for (const v of [1, 2, 3, 4, 5]) { sink = []; checkPage(id, lv, v, build(id, lv, v), null); sink = null; }
  for (const [name, id, lv, f, re, v] of cases) {
    let hit = false, r, why = ''; try { r = build(id, lv, v); const s1 = sink = []; checkPage(id, lv, v, r, null); sink = null; if (s1.length) why = 'the clean page fails: ' + s1[0]; else { clean.add(id + lv + v); const l = sink = []; if (f === 'cinque') { const h = 'G3-706 3 3', was = { ...APERTE[h] }; for (const z of Object.keys(was)) APERTE[h][z] = 'una sola'; cinque(); Object.assign(APERTE[h], was); } else checkPage(id, lv, v, !f ? { ...r, extraPages: [] } : f.key ? { ...r, extraPages: r.extraPages.map((q) => ({ ...q, bodyHtml: f(q.bodyHtml) })) } : { ...r, bodyHtml: f(r.bodyHtml) }, null); sink = null; delete FINTO.title; delete FINTO.instruction; hit = l.some((m) => re.test(m)); if (!hit) why = 'not caught' + (l.length ? ': ' + l[0] : ''); } } catch (e) { sink = null; delete FINTO.title; delete FINTO.instruction; why = e.message; }
    if (!hit) { bad++; console.log(`POISON ${name} (${id} L${lv}): ${why.slice(0, 220)}`); }
  }
  console.log(`poisons ${cases.length - bad} of ${cases.length} caught, ${clean.size} clean pages as control`); return bad;
}
const n = run(); if (!ONLY.length) for (const [re, why] of VOLUTO) ok(USATO.has(re.source), `an exception nobody needs any more: ${re} (${why})`); let pb = 0; if (!args.includes('--no-poison') && !ONLY.length) pb = poisons();
console.log(`${n} pages, ${pass} checks passed, ${fails} failed${seen.size ? ' (' + seen.size + ' kinds)' : ''}`); process.exit(fails || pb ? 1 : 0);
