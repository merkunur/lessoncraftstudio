/**
 * qa/verify-noso-sv-1.js — the gate of Batch NOSO-1 (Swedish NO and SO, förskoleklass and åk 1, 2026-12-09).
 *
 *   node qa/verify-noso-sv-1.js [--seeds=400] [--no-render] [--copies=2]
 *
 * A. registry: the 17 new types (K-745 … K-751, G1-769 … G1-778) load, are Swedish only, have three levels, a Swedish
 *    title (≤ 70) and three Swedish level lines (and the English ones), and refuse every other language; the 13 German
 *    types made Swedish (M) and the 7 English types made Swedish (S) carry sv in onlyLocales and the Swedish strings.
 * B. the banks against THIS gate's own fact table (FACT below, written from Livsmedelsverket, Naturvårdsverket, the
 *    Swedish animal and tree facts): every bank answer the pages can print.
 * C. pages × seeds (build only): every answer stamp is the fact table's answer for the item it sits on; one right option
 *    per row; no item twice on a page; numbered cards in the story's / time's order; the safety line of every
 *    investigation or walk on the page or the teacher page; the three levels differ; no English left on a Swedish page;
 *    the Swedish S pages build for every level and copy (a text without Swedish refuses); and NO TELLS: over the seeds
 *    the right answer of a row position is never the same option most of the time, no matching board pairs row i with
 *    row i, no row of number cards reads in order.
 * D. render: every type and level (copies) through the real print pipeline: the type's verify (stack 620-740, fit,
 *    footer, floors) and the lints are clean, except the named drawing slots of the types that wait for drawings; every
 *    fill and stroke inside a NOSO-1 code drawing is on its palette (NS_PAL).
 * E. poisons, each run against a clean control that must pass: a fact flipped, a stamp swapped, a second right option,
 *    a pattern forced, a safety line dropped, English left, a Swedish text removed, a slot on a type that does not wait,
 *    an off-palette fill, a page made too tall.
 */
'use strict';
const path = require('path');
const fs = require('fs');
const WG = path.join(__dirname, '..');
const args = process.argv.slice(2);
const opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', '400'));
const COPIES = Number(opt('copies', '2'));
const { loadAllTypes } = require(path.join(WG, 'lib', 'load-types.js'));
const { makeRng } = require(path.join(WG, 'lib', 'rng.js'));
const { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));
const cheerio = require(require.resolve('cheerio', { paths: [WG] }));
const LI = require(path.join(WG, 'i18n', 'level-instructions.json'));
const SV = require(path.join(WG, 'i18n', 'strings.sv.json'));
const EN = require(path.join(WG, 'i18n', 'strings.en.json'));

const NEW = ['K-745', 'K-746', 'K-747', 'K-748', 'K-749', 'K-750', 'K-751', 'G1-769', 'G1-770', 'G1-771', 'G1-772', 'G1-773', 'G1-774', 'G1-775', 'G1-776', 'G1-777', 'G1-778'];
const M = { 'G1-753': 'vinter', 'G1-754': 'trad', 'G1-756': 'tidslinje', 'G1-758': 'reflex', 'G1-764': 'arter', 'G1-765': 'var', 'G2-687': 'yrken', 'G2-695': 'skrap', 'G2-700': 'torn', 'G3-719': 'former', 'G3-728': 'kropp', 'G3-736': 'forrnu', 'G3-710': 'fest' };
const S = ['K-712', 'K-713', 'K-716', 'K-726', 'G1-658', 'G2-595', 'G3-610'];
// art batch 1 (2026-12-10) installed every drawing the twelve waiting types named: none waits (a new slot puts its type back)
const WAITING = new Set([]);

/* ================================================================ the fact table (this gate's own) */
const kv = (keys, words) => Object.fromEntries(words.map((w) => [w, [].concat(keys)]));
const FACT = {
  // the library cone is a TALLKOTTE (short, wide, open scales; a grankotte is long and slender): never «gran»
  samlar: { ...kv(['löv', 'lönn'], ['lönnlöv', 'icon:leaf']), ...kv(['löv', 'ek'], ['eklöv', 'icon:eichenblatt']), ...kv(['frön och kottar', 'ek'], ['ekollon', 'icon:acorn']), ...kv(['frön och kottar', 'tall'], ['tallkotte', 'icon:pinecone']), ...kv(['frön och kottar', 'kastanjeträd'], ['kastanj', 'icon:kastanie']), ...kv(['frön och kottar', 'lönn'], ['lönnfrö', 'icon:ahornfrucht']) },
  alleman: { ...kv('får', ['Du plockar blåbär i skogen.', 'Du går på en stig i skogen.', 'Du tältar en natt i skogen, långt från hus.']), ...kv('får inte', ['Du gör upp eld fast det är eldningsförbud.', 'Du tar ägg ur ett fågelbo.', 'Du lämnar skräp vid vattnet.', 'Du går in i någons trädgård.']) },
  foremal: { sax: ['klipper'], paraply: ['skyddar mot regn'], ryggsäck: ['bär saker'], kran: ['ger vatten'], lampa: ['lyser'], spade: ['gräver'] },
  // the part that moves (K-748 levels 2-3)
  ror: { leksaksbil: ['hjulen'], kran: ['vredet (handtaget)'], klocka: ['visarna'] },
  rattigheter: { ...kv('en rättighet', ['att leka', 'att gå i skolan', 'att få mat', 'att få vila', 'att ha ett hem', 'att bli lyssnad på', 'att få vård']), ...kv('något du vill ha', ['att ha en surfplatta', 'att få godis', 'att få en leksaksbil']) },
  svamp: { hatt: ['1'], skivor: ['2'], fot: ['3'], ...kv('svamp', ['kantarell', 'karljohan', 'fjällskivling']), ...kv('växt', ['blåbärsris', 'mossa']) },
  tallrik: { ...kv('1', ['morot', 'broccoli', 'tomat', 'gurka']), ...kv('2', ['potatis', 'pasta', 'ris', 'bröd']), ...kv('3', ['fisk', 'ägg', 'kött', 'bönor']) },
  spar: { 'icon:spar-rav': ['räv'], 'icon:spar-hare': ['hare'], 'icon:spar-radjur': ['rådjur'], 'icon:spar-ekorre': ['ekorre'], 'icon:spar-kraka': ['kråka'], 'icon:spar-hund': ['hund'] },
  advent: { ...kv('advent', ['adventsljusstake', 'julkalender (adventskalender)']), ...kv('lucia', ['luciakrona', 'lussekatt', 'stjärngosse']), ...kv('jul', ['julgran', 'julklappar', 'tomte']) },
  vinter: { ...kv('flyttar söderut', ['ladusvala', 'gås']), ...kv('sover det mesta av vintern', ['igelkott', 'björn', 'grävling', 'fladdermus']), ...kv('vaken hela vintern', ['ekorre', 'älg', 'räv', 'blåmes', 'skata']) },
  trad: { krona: ['1'], gren: ['2'], stam: ['3'], rot: ['4'], blad: ['5'], ...kv('lövträd', ['björk', 'ek', 'lönn', 'rönn']), ...kv('barrträd', ['gran', 'tall']) },
  // the leaf and fruit cards carry no word (the words name the tree): the picture is the item
  arter: { björklöv: ['björk'], björkhänge: ['björk'], eklöv: ['ek'], ekollon: ['ek'], lönnlöv: ['lönn'], lönnfrö: ['lönn'], rönnlöv: ['rönn'], rönnbär: ['rönn'], barr: ['tall'], tallkotte: ['tall'],
    'icon:bjorklov': ['björk'], 'icon:bjorkhange': ['björk'], 'icon:eichenblatt': ['ek'], 'icon:acorn': ['ek'], 'icon:leaf': ['lönn'], 'icon:ahornfrucht': ['lönn'], 'icon:ronnlov': ['rönn'], 'icon:ronnbar': ['rönn'], 'icon:tallkvist': ['tall'], 'icon:pinecone': ['tall'] },
  former: { ...kv(['is och snö (fast)', 'fast'], ['istapp', 'snögubbe', 'isbit i handen', 'frost på rutan']), ...kv(['vatten (flytande)', 'flytande'], ['vattenpöl', 'vatten ur kranen', 'regn']), ...kv(['ånga (gas)', 'gas'], ['ånga ur kastrullen']) },
  kropp: { ...kv('okej', ['Mormor kramar mig, och jag vill ha kramen.', 'Läkaren undersöker mig, och en vuxen jag känner är med.', 'Vi leker tillsammans, och vi vill båda.']), ...kv('inte okej', ['Någon kittlar mig fast jag säger sluta.', 'En vuxen rör mig och säger: ”Det här är vår hemlighet. Berätta inte!”', 'En främling vill att jag ska följa med i bilen.']) },
  yrken: { lärare: ['skolan'], bonde: ['åkern och djuren'], frisör: ['sax och kam'], sjuksköterska: ['sjukhuset', 'vårdcentralen'], polis: ['blåljus och radio'], kock: ['köket'], snickare: ['hammare och såg'], brandman: ['slangen och stegen'] },
  fest: { ...kv('jul', ['julkrubba', 'julgran', 'adventsstjärna']), ...kv('id', ['moské', 'kortet ”Eid mubarak”', 'månskära']), ...kv('chanukka', ['chanukkaljusstake', 'dreidel (en snurra)', 'munkar med sylt (sufganiot)']), ...kv('i alla tre', ['presenter', 'en familj som äter tillsammans']) },
};
// numbered cards: the order of the story or of time (a card's number = its place among the cards shown)
const ORDER = {
  julberattelse: ['Ängeln säger till Maria att hon ska få ett barn.', 'Maria och Josef går till Betlehem.', 'Det finns ingen plats. De får sova i ett stall.', 'Jesus föds och läggs i en krubba.', 'En ängel berättar för herdarna.', 'De vise männen följer stjärnan.'],
  reflex: ['reflexväst', 'reflex', 'ljusa kläder', 'mörka kläder'],
  forrnu: [['väggtelefon med vev', 'telefon med nummerskiva', 'mobiltelefon'], ['stearinljus', 'fotogenlykta', 'elektrisk lampa'], ['höghjuling', 'cykel', 'elcykel']],
};
// the investigations and walks: a safety rule on the page or the teacher page
const SAFETY = new Set(['samlar', 'undersok', 'bygge', 'svamp', 'sinnen', 'karta', 'naromrade', 'var', 'skrap', 'torn', 'former']);
// English words a Swedish page must never print (whole words; «i», «på» … are Swedish too and are not listed)
const ENGLISH = /(?<!\p{L})(the|and|with|circle|check|color|draw|write|cut out|glue|minutes|yes|which|your|long ago|today|because)(?!\p{L})/iu;

// pictures a Swedish child names otherwise (native review 2026-12-10, each opened at print size): the only words each may
// carry in a NOSO-1 bank. An empty list: the picture may carry no word at all (it reads as something else).
const READS = {
  'camping/pinecone': ['kotte', 'tallkotte'],          // short, wide, open: a tallkotte, never a grankotte
  'kitchen tools/glass': ['glas'],                      // every child says «glas», not «vatten»
  'At the Supermarket/rice': [],                        // reads as a milk carton
  'At the Supermarket/sausage': [],                     // reads as a chili at print size
  'At the Supermarket/donut': [],                       // an American frosted ring, not a chanukka munk
  'tree/birch': [],                                     // no white bark with black marks at print size
  'forest creatures/squirrel': [], 'camping/squirrel': [], // orange, bushy tail, no ear tufts: read as a fox
  'camping/lantern': ['fotogenlykta', 'lykta', 'stormlykta'], // a storm lantern, not a lampa
  'art:haltestelle-richtig': [],                        // a German street with a bus: reads as gata or hus
  'art:recht-gesundheit': ['att få vård'],              // a doctor and a child, no other grown-up in the picture
};
/** every figure in a bank with the word printed beside it: [picture key, word, where] */
function labelled(b) {
  const out = [];
  const walk = (x, where) => {
    if (Array.isArray(x)) { x.forEach((y, i) => walk(y, where + '[' + i + ']')); return; }
    if (!x || typeof x !== 'object') return;
    const fg = x.f && (x.f.pic ? x.f.pic : x.f.art ? 'art:' + x.f.art : null);
    const w = x.text || x.djur;
    if (fg && w) out.push([fg, w, where]);
    for (const [k, v] of Object.entries(x)) if (k !== 'f') walk(v, where + '.' + k);
  };
  for (const [k, v] of Object.entries(b)) walk(v, k);
  return out;
}

/* ================================================================ helpers */
const fails = [];
const fail = (m) => { fails.push(m); };
const norm = (s) => String(s).replace(/\s+/g, ' ').trim();
const typesAll = loadAllTypes();
const byId = Object.fromEntries(typesAll.map((t) => [t.id, t]));
const modeOf = (id) => (byId[id] && byId[id].nosoMode) || M[id];
function build(t, lv, v, locale = 'sv') { return t.build({ theme: null, difficulty: lv, locale, unit: null }, { rng: makeRng('nos1-' + v + '|' + t.id + '|' + lv), variant: v, seedVariant: v }); }

/** the items of a page: { key, right[], id, text, icons[], card } — what the child answers on */
function itemsOf(html) {
  const $ = cheerio.load(html, null, false);
  // the words in a drawing slot and inside a code drawing are not the item's text
  $('.s1-slot').each((i, e) => { $(e).attr('data-gate-slot', $(e).attr('data-s1-slot')); $(e).text(''); });
  $('svg text').remove();
  const out = [];
  $('[data-c3-item]').each((i, e) => {
    const el = $(e);
    const card = el.hasClass('l2-card') ? el : (el.closest('.l2-card').length ? el.closest('.l2-card') : el);
    const own = el.is(card) ? '' : norm(el.text());
    let text = norm(card.text());
    if (own && text.endsWith(own)) text = norm(text.slice(0, text.length - own.length));
    else if (own) text = norm(text.replace(own, ''));
    const icons = [];
    card.find('[data-s1-icon],[data-gate-slot],[data-s1-art],img').each((j, x) => { const a = $(x).attr('data-s1-icon') || $(x).attr('data-gate-slot') || $(x).attr('data-s1-art') || (/([\w-]+)@\dx\.webp/.exec($(x).attr('src') || '') || [])[1]; if (a) icons.push(a); });
    const opts = el.find('[data-c3-opt]').map((j, o) => ({ lab: $(o).attr('data-c3-opt'), right: $(o).attr('data-c3-right') === '1' })).get();
    out.push({ id: el.attr('data-c3-item'), key: el.attr('data-c3-key'), text, icons, opts });
  });
  return out;
}
function textOf(html) { const $ = cheerio.load(html, null, false); $('style,script').remove(); return norm($.root().text()); }

/** the in-node checks of one built page; returns messages */
function checkPage(mode, out, lv) {
  const f = [];
  const html = out.bodyHtml;
  const items = itemsOf(html);
  const facts = FACT[mode];
  const seen = new Set();
  for (const it of items) {
    if (it.opts.length) { const r = it.opts.filter((o) => o.right); if (r.length !== 1) f.push(`${mode}: ${it.id} has ${r.length} right options`); else if (r[0].lab !== it.key) f.push(`${mode}: ${it.id} the right option «${r[0].lab}» is not its key «${it.key}»`); }
    const ident = it.id.replace(/\d+$/, '') + '|' + it.text + ' ' + it.icons.join(' ');
    if (it.text && seen.has(ident)) f.push(`${mode}: «${it.text}» twice on the page`);
    seen.add(ident);
    if (facts) {
      let want = it.text && facts[it.text];
      if (!want) for (const ic of it.icons) if (facts['icon:' + ic]) { want = facts['icon:' + ic]; break; }
      if (!want) f.push(`${mode}: no fact for the item «${it.text}» [${it.icons.join(',')}]`);
      else if (!want.includes(it.key)) f.push(`${mode}: «${it.text || it.icons[0]}» is stamped «${it.key}», the fact is «${want.join(' / ')}»`);
    }
  }
  if (ORDER[mode]) {
    const seqs = mode === 'forrnu' ? ORDER.forrnu : [ORDER[mode]];
    for (const seq of seqs) {
      const shown = items.filter((it) => seq.includes(it.text));
      if (!shown.length) continue;
      const byStory = shown.slice().sort((a, b) => seq.indexOf(a.text) - seq.indexOf(b.text));
      if (byStory.some((it, i) => it.key !== String(i + 1))) f.push(`${mode}: the numbers are not the order of «${seq[0]} …» (${byStory.map((x) => x.key).join(',')})`);
      if (shown.length > 2 && shown.every((it, i) => it.key === String(i + 1))) f.push(`${mode}: the cards are printed in their own order`);
    }
    if (mode !== 'forrnu' && !items.length) f.push(`${mode}: no numbered cards`);
  }
  if (SAFETY.has(mode)) {
    const tp = (out.extraPages || []).map((p) => p.bodyHtml).join(' ');
    if (!/data-ns-safety/.test(html) && !/>Säkerhet</.test(tp)) f.push(`${mode}: no safety rule on the page or the teacher page`);
  }
  const t = textOf(html);
  const m = ENGLISH.exec(t); if (m) f.push(`${mode}: English on a Swedish page («${m[0]}»)`);
  for (const p of out.extraPages || []) { if (!/^Till läraren: /.test(p.title || '')) f.push(`${mode}: a teacher page without its Swedish title`); const m2 = ENGLISH.exec(textOf(p.bodyHtml)); if (m2) f.push(`${mode}: English on the teacher page («${m2[0]}»)`); }
  if (/data-ns-slot/.test(html) && !WAIT_MODES.has(mode)) f.push(`${mode}: a drawing slot on a type that does not wait`);
  return f;
}
const WAIT_MODES = new Set([]);

/** no straight-across match beyond chance (review K-716): copies = per copy the rows [the left's partner, the right shown
 *  on that row]. No copy may run straight across on every row, and over the copies the share of straight rows may not
 *  pass chance (1 in n for n rows) by more than sampling noise */
function straightOf(copies) {
  const f = [];
  const cs = copies.filter((c) => c.length > 1);
  if (!cs.length) return f;
  const all = cs.filter((c) => c.every(([a, b]) => a === b)).length;
  if (all) f.push(`a matching board runs straight across on every row in ${all} of ${cs.length} copies`);
  const rows = cs.reduce((a, c) => a + c.length, 0), st = cs.reduce((a, c) => a + c.filter(([x, y]) => x === y).length, 0);
  const chance = cs.reduce((a, c) => a + 1 / c.length, 0) / cs.length;
  if (cs.length >= 20 && st / rows > chance + 0.05) f.push(`a matching board puts ${Math.round(st / rows * 100)}% of its rows straight across (chance is ${Math.round(chance * 100)}%)`);
  return f;
}
/** the rows of a K-716 page (the English then-and-now board): the left tile's partner and the right tile on each row */
function k716Rows(html) {
  const lefts = [...html.matchAll(/data-sk-key="([^"]*)" data-dk-answer="([^"]*)"/g)].map((m) => m[2]);
  const rights = [...html.matchAll(/data-sk-key="([^"]*)"(?! data-dk-answer)/g)].map((m) => m[1]);
  return lefts.map((p, i) => [p, rights[i]]);
}
/** tells: over the seeds, per row position */
function tellsOf(mode, pages) {
  const f = [];
  const pos = {};       // item index -> { option index -> count } (opt rows) / key -> count (others)
  let ordered = 0, nums = 0;
  const copies = [];   // matching boards: per copy, [left key, the right shown on its row]
  for (const html of pages) {
    const items = itemsOf(html);
    const opts = items.filter((it) => it.opts.length);
    opts.forEach((it, i) => { const r = it.opts.findIndex((o) => o.right); (pos[i] = pos[i] || {})[r] = (pos[i][r] || 0) + 1; });
    // matching boards: left i paired with right i
    const $ = cheerio.load(html, null, false);
    const rights = $('[data-c3-item]').filter((i, e) => !$(e).find('[data-c3-opt]').length && /^v\d/.test($(e).attr('data-c3-item'))).get();
    if (rights.length) {
      const rows = $('[data-c3-item^="v"]').map((i, e) => { const row = $(e).parent(); return { key: $(e).attr('data-c3-key'), right: norm(row.children().last().text()) }; }).get();
      copies.push(rows.map((r) => [r.key, r.right === r.key || r.right.startsWith(r.key) ? r.key : r.right]));
    }
    const cards = items.filter((it) => /^(n|r\d+)\d*$/.test(it.id) && /^\d+$/.test(it.key) && !it.opts.length);
    if (cards.length > 2) { nums++; if (cards.every((c, i) => c.key === String(i + 1))) ordered++; }
  }
  for (const [i, cnt] of Object.entries(pos)) {
    const tot = Object.values(cnt).reduce((a, b) => a + b, 0), k = Object.keys(cnt).length;
    const top = Math.max(...Object.values(cnt)) / tot;
    const lim = k <= 2 ? 0.8 : k === 3 ? 0.7 : 0.6;
    if (tot >= 20 && top > lim) f.push(`${mode}: row ${+i + 1} has the same right option in ${Math.round(top * 100)}% of copies`);
  }
  straightOf(copies).forEach((m) => f.push(`${mode}: ${m}`));
  if (nums && ordered / nums > 0.02) f.push(`${mode}: the number cards read in order in ${Math.round(ordered / nums * 100)}% of copies`);
  return f;
}

/* ================================================================ A. registry */
function partA() {
  for (const id of NEW) {
    const t = byId[id];
    if (!t) { fail(`A ${id}: not loaded`); continue; }
    if (JSON.stringify(t.onlyLocales) !== '["sv"]') fail(`A ${id}: onlyLocales ${JSON.stringify(t.onlyLocales)}`);
    if (Object.keys(t.difficulty).join() !== '1,2,3') fail(`A ${id}: levels ${Object.keys(t.difficulty)}`);
    if (!SV[id] || !EN[id]) fail(`A ${id}: no Swedish or English strings`);
    else { if (SV[id].title.length > 70 || EN[id].title.length > 70) fail(`A ${id}: a title over 70`); }
    for (const lv of [1, 2, 3]) { const e = (LI[id] || {})[lv] || {}; if (!e.sv || !e.en) fail(`A ${id}: level ${lv} without its Swedish and English line`); }
    try { build(t, 2, 1, 'en'); fail(`A ${id}: builds an English page`); } catch (e) { if (!/Swedish only/.test(e.message)) fail(`A ${id}: refuses English for the wrong reason (${e.message})`); }
  }
  for (const id of [...Object.keys(M), ...S]) {
    const t = byId[id];
    if (!t) { fail(`A ${id}: not loaded`); continue; }
    if (!(t.onlyLocales || []).includes('sv')) fail(`A ${id}: sv not in onlyLocales`);
    if (!SV[id] || SV[id].title.length > 70) fail(`A ${id}: no Swedish title (or over 70)`);
    if (M[id]) { if (t.nosoMode !== M[id]) fail(`A ${id}: Swedish mode ${t.nosoMode}`); for (const lv of [1, 2, 3]) if (!((LI[id] || {})[lv] || {}).sv) fail(`A ${id}: level ${lv} without its Swedish line`); }
    if (S.includes(id) && !t.nosoSwedish) fail(`A ${id}: not made Swedish`);
  }
}

/* ================================================================ B. the banks against the fact table */
function partB(bank) {
  const b = bank || require(path.join(WG, 'data', 'noso', 'noso-sv-1.js'));
  const f = [];
  const chk = (mode, list, text, key) => list.forEach((x) => { const w = FACT[mode][text(x)]; if (!w) f.push(`B ${mode}: «${text(x)}» not in the fact table`); else if (!w.includes(key(x))) f.push(`B ${mode}: «${text(x)}» → «${key(x)}», the fact is «${w.join(' / ')}»`); });
  chk('samlar', b.FYND, (x) => x.text, (x) => b.FYND_COLS[x.kind]);
  chk('samlar', b.FYND, (x) => x.text, (x) => x.tree);
  chk('alleman', b.ALLEMAN, (x) => x.text, (x) => (x.ok ? 'får' : 'får inte'));
  chk('foremal', b.SAKER, (x) => x.text, (x) => x.gor);
  chk('ror', b.ROR_SIG, (x) => x.text, (x) => x.del);
  // rights and wants share their grammatical form (review K-751): every line «att + verb …», and every want's verb is a
  // verb a right uses too, so neither the form nor the verb tells which column a line belongs in
  const verbOf = (t) => (/^att (\S+) /.exec(t + ' ') || [])[1];
  const rightVerbs = new Set(b.RATT.filter((x) => x.r).map((x) => verbOf(x.text)));
  b.RATT.forEach((x) => { const v = verbOf(x.text); if (!v) f.push(`B rattigheter: «${x.text}» is not «att + verb …»: rights and wants must share their grammatical form`); else if (!x.r && !rightVerbs.has(v)) f.push(`B rattigheter: the want «${x.text}» uses a verb («${v}») no right uses: the grammar gives the answer away`); });
  // no picture a child names otherwise (review): every labelled figure against the reading table
  labelled(b).forEach(([fg, w, where]) => { if (READS[fg] && !READS[fg].includes(w)) f.push(`B ${where}: the picture ${fg} reads as something else, and is labelled «${w}» (it may carry: ${READS[fg].join(', ') || 'no word'})`); });
  chk('rattigheter', b.RATT, (x) => x.text, (x) => b.RATT_COLS[x.r ? 0 : 1]);
  chk('svamp', b.SVAMP_SORT, (x) => x.text, (x) => (x.k ? 'växt' : 'svamp'));
  chk('tallrik', b.MAT, (x) => x.text, (x) => String(x.del + 1));
  chk('spar', b.SPAR, (x) => 'icon:' + x.spar.sym, (x) => x.djur);
  chk('advent', b.ADVENT, (x) => x.text, (x) => b.HOGTIDER[x.h]);
  chk('vinter', b.VINTER, (x) => x.text, (x) => b.VINTER_COLS[x.k]);
  chk('trad', b.TRAD, (x) => x.text, (x) => (x.k ? 'barrträd' : 'lövträd'));
  b.ARTER.forEach((a) => { chk('arter', [a.blad, a.frukt], (x) => x.text, () => a.trad); });
  chk('former', b.FORMER.concat(b.FORMER_L3 || []), (x) => x.text, (x) => b.FORMER_COLS[x.k]);
  chk('kropp', b.KROPP, (x) => x.text, (x) => (x.ok ? 'okej' : 'inte okej'));
  chk('yrken', b.YRKEN, (x) => x.text, (x) => x.med);
  chk('fest', b.FEST, (x) => x.text, (x) => b.FEST_COLS[x.k]);
  if (b.JUL.map((x) => x.text).join('|') !== ORDER.julberattelse.join('|')) f.push('B julberattelse: the story is not in its order');
  if (b.MORKER.slice().sort((a, c) => a.ord - c.ord).map((x) => x.text).join('|') !== ORDER.reflex.join('|')) f.push('B reflex: the order of being seen is wrong');
  b.FORR_NU.forEach((r, i) => { if (r.bilder.map((x) => x.text).join('|') !== ORDER.forrnu[i].join('|')) f.push(`B forrnu: row ${r.rad} not oldest first`); });
  if (b.TRAD_DELAR.join() !== 'krona,gren,stam,rot,blad' || b.SVAMP_DELAR.join() !== 'hatt,skivor,fot') f.push('B the numbered parts are not in the order of their numbers');
  return f;
}

/* ================================================================ C. pages × seeds */
function partC() {
  const ids = [...NEW, ...Object.keys(M)];
  let pages = 0;
  for (const id of ids) {
    const t = byId[id]; if (!t) continue;
    const mode = modeOf(id);
    const skeleton = {};
    for (const lv of [1, 2, 3]) {
      const htmls = [];
      for (let v = 1; v <= SEEDS; v++) {
        let out; try { out = build(t, lv, v); } catch (e) { fail(`C ${id} L${lv} v${v}: ${e.message}`); break; }
        pages++;
        const f = checkPage(mode, out, lv); if (f.length) { fail(`C ${id} L${lv} v${v}: ${f[0]}${f.length > 1 ? ` (+${f.length - 1})` : ''}`); break; }
        htmls.push(out.bodyHtml);
        if (v === 1) skeleton[lv] = textOf(out.bodyHtml).replace(/\d+/g, '#');
      }
      tellsOf(mode, htmls).forEach((m) => fail(`C ${id} L${lv}: ${m}`));
    }
    if (skeleton[1] && (skeleton[1] === skeleton[2] || skeleton[2] === skeleton[3])) fail(`C ${id}: two levels print the same page`);
  }
  for (const id of S) {
    const t = byId[id]; if (!t) continue;
    const boards = {};
    for (const lv of Object.keys(t.difficulty).map(Number)) for (let v = 1; v <= Math.min(SEEDS, 40); v++) for (const key of [false, true]) {
      let out; try { out = t.build({ theme: null, difficulty: lv, locale: 'sv', unit: null }, { rng: makeRng('nos1s-' + v + id), variant: v, seedVariant: v, answerKey: key }); }
      catch (e) { fail(`C ${id} L${lv} v${v}: ${e.message.slice(0, 200)}`); break; }
      pages++;
      if (!/data-noso-sv="1"/.test(out.bodyHtml)) fail(`C ${id} L${lv}: the Swedish page is not marked`);
      const m = ENGLISH.exec(textOf(out.bodyHtml)); if (m) { fail(`C ${id} L${lv} v${v}: English on the Swedish page («${m[0]}»)`); break; }
      if (id === 'K-716' && !key) (boards[lv] = boards[lv] || []).push(k716Rows(out.bodyHtml));
    }
    for (const [lv, cs] of Object.entries(boards)) straightOf(cs).forEach((x) => fail(`C ${id} L${lv}: ${x}`));
  }
  return pages;
}

/* ================================================================ D. render */
async function partD(only, mutate) {
  const puppeteer = require(require.resolve('puppeteer', { paths: [WG] }));
  const { renderInstance } = require(path.join(WG, 'render', 'render-instance.js'));
  const { NS_PAL } = require(path.join(WG, 'types', '_shared', 'noso-sv-1-kit.js'));
  const out = path.join(require('os').tmpdir(), 'nos1-gate'); fs.mkdirSync(out, { recursive: true });
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  const res = []; let n = 0;
  try {
    for (const id of only || [...NEW, ...Object.keys(M), ...S]) {
      const t0 = byId[id];
      const t = mutate ? Object.assign(Object.create(Object.getPrototypeOf(t0)), t0, { build(a, c) { const r = t0.build.call(this, a, c); return { ...r, bodyHtml: mutate(r.bodyHtml) }; } }) : t0;
      for (const lv of Object.keys(t0.difficulty).map(Number)) for (let v = 1; v <= COPIES; v++) {
        const strings = withLevelInstruction(resolveStrings(id, 'sv', t0), id, lv, 'sv');
        let r; n++;
        try { r = await renderInstance({ type: t, theme: null, difficulty: lv, locale: 'sv', strings, variant: v, page, outDir: out, baseName: `${id}-${lv}-${v}` }); }
        catch (e) { res.push(`D ${id} L${lv} v${v}: ${e.message.slice(0, 200)}`); continue; }
        let f = [].concat(r.qa.lints || [], r.qa.verify || []);
        if (WAITING.has(id)) f = f.filter((m) => !/a drawing slot is still a placeholder/.test(m));
        const pal = await page.evaluate((P) => { const ok = new Set(P); const b = []; document.querySelectorAll('svg[data-lcs-prim="ns-art"] [fill], svg[data-lcs-prim="ns-art"] [stroke]').forEach((e) => { for (const a of ['fill', 'stroke']) { const c = (e.getAttribute(a) || '').toUpperCase(); if (c.startsWith('#') && !ok.has(c)) b.push(c); } }); return b; }, NS_PAL);
        if (pal.length) f.push(`a code drawing off its palette (${[...new Set(pal)].join(' ')})`);
        f.forEach((m) => res.push(`D ${id} L${lv} v${v}: ${m}`));
        for (const x of fs.readdirSync(out)) if (x.startsWith(`${id}-${lv}-${v}`)) fs.unlinkSync(path.join(out, x));
      }
    }
  } finally { await browser.close(); }
  return { res, n };
}

/* ================================================================ E. poisons */
function poisonsNode() {
  const res = [];
  const t = byId['K-746'], mode = 'alleman';
  const clean = build(t, 2, 3);
  const P = (name, f, want) => { let got; try { got = f(); } catch (e) { got = ['THREW ' + e.message]; } const hit = got.some((m) => want.test(m)); res.push(`${hit ? 'killed' : 'SURVIVED'}  ${name}`); if (!hit) fail(`E poison survived: ${name} (${got.slice(0, 2).join(' | ')})`); };
  const ctl = checkPage(mode, clean, 2);
  res.push(`${ctl.length ? 'CONTROL FAILS' : 'control clean'}  K-746 L2`); if (ctl.length) fail('E the clean control fails: ' + ctl[0]);
  const html = (fn) => ({ ...clean, bodyHtml: fn(clean.bodyHtml) });
  P('P1 a stamp swapped (får ↔ får inte)', () => checkPage(mode, html((h) => h.replace(/data-c3-key="får"/, 'data-c3-key="får inte"')), 2), /right option|stamped/);
  P('P2 a second right option', () => checkPage(mode, html((h) => h.replace(/data-c3-right="0"/, 'data-c3-right="1"')), 2), /2 right options/);
  P('P3 English left on the page', () => checkPage(mode, html((h) => h.replace(/<\/div>$/, '<span>Check the box.</span></div>')), 2), /English/);
  P('P4 a slot on a type that does not wait', () => checkPage(mode, html((h) => h + '<div class="s1-slot" data-ns-slot="x">Teckning kommer: x</div>'), 2), /does not wait/);
  const tb = byId['K-747'], cleanB = build(tb, 2, 1);
  const c2 = checkPage('undersok', cleanB, 2); res.push(`${c2.length ? 'CONTROL FAILS' : 'control clean'}  K-747 L2`); if (c2.length) fail('E control K-747: ' + c2[0]);
  P('P5 the safety line dropped', () => checkPage('undersok', { ...cleanB, bodyHtml: cleanB.bodyHtml.replace(/data-ns-safety="1"/g, ''), extraPages: cleanB.extraPages.map((p) => ({ ...p, bodyHtml: p.bodyHtml.replace(/>Säkerhet</g, '>Obs<') })) }, 2), /no safety rule/);
  const tj = byId['G1-776'], cj = build(tj, 2, 2);
  P('P6 the story numbers swapped', () => checkPage('julberattelse', { ...cj, bodyHtml: cj.bodyHtml.replace(/data-c3-key="1"/, 'data-c3-key="X"').replace(/data-c3-key="2"/, 'data-c3-key="1"').replace(/data-c3-key="X"/, 'data-c3-key="2"') }, 2), /not the order/);
  // B: the bank against the fact table
  const bank = JSON.parse(JSON.stringify(require(path.join(WG, 'data', 'noso', 'noso-sv-1.js')), (k, v) => v));
  const b0 = partB(bank); res.push(`${b0.length ? 'CONTROL FAILS' : 'control clean'}  the banks`); if (b0.length) fail('E bank control: ' + b0[0]);
  P('P7 a fact flipped in the bank (the hedgehog awake all winter)', () => { const b = JSON.parse(JSON.stringify(bank)); b.VINTER.find((x) => x.text === 'igelkott').k = 2; return partB(b); }, /igelkott/);
  P('P8 a fact flipped in the bank (eldningsförbud: får)', () => { const b = JSON.parse(JSON.stringify(bank)); b.ALLEMAN.find((x) => x.id === 'eld').ok = true; return partB(b); }, /eldningsförbud/);
  P('P9 the plate model: pasta on the vegetable half', () => { const b = JSON.parse(JSON.stringify(bank)); b.MAT.find((x) => x.text === 'pasta').del = 0; return partB(b); }, /pasta/);
  // the fact table knows the bare noun too, so only the grammatical-form rule can catch it
  P('P15 a want written as a bare noun (rights and wants differ in form)', () => { const b = JSON.parse(JSON.stringify(bank)); const w = b.RATT.find((x) => !x.r); FACT.rattigheter['en surfplatta'] = ['något du vill ha']; w.text = 'en surfplatta'; try { return partB(b); } finally { delete FACT.rattigheter['en surfplatta']; } }, /grammatical form/);
  P('P15b a want with a verb no right uses', () => { const b = JSON.parse(JSON.stringify(bank)); const w = b.RATT.find((x) => !x.r); FACT.rattigheter['att äga en surfplatta'] = ['något du vill ha']; w.text = 'att äga en surfplatta'; try { return partB(b); } finally { delete FACT.rattigheter['att äga en surfplatta']; } }, /gives the answer away/);
  P('P16 a picture a child names otherwise (a glass labelled «vatten»)', () => { const b = JSON.parse(JSON.stringify(bank)); b.STATIONER.find((x) => x.sinne === 'lyssna').gissa.find((g) => g.text === 'vatten').f = { pic: 'kitchen tools/glass' }; return partB(b); }, /reads as something else/);
  P('P16b the library cone keyed to the spruce', () => { const b = JSON.parse(JSON.stringify(bank)); b.FYND.find((x) => x.id === 'kotte').tree = 'gran'; return partB(b); }, /tallkotte/);
  // K-716: every Swedish copy built straight across (the right tile of each row set to the left's partner)
  const k7 = byId['K-716'], k7pages = []; for (let v = 1; v <= 40; v++) k7pages.push(k7.build({ theme: null, difficulty: 1, locale: 'sv', unit: null }, { rng: makeRng('nos1s-' + v + 'K-716'), variant: v, seedVariant: v }).bodyHtml);
  const k7c = straightOf(k7pages.map(k716Rows)); res.push(`${k7c.length ? 'CONTROL FAILS' : 'control clean'}  K-716 straight rows`); if (k7c.length) fail('E K-716 control: ' + k7c[0]);
  const straighten = (h) => { const ps = [...h.matchAll(/data-sk-key="[^"]*" data-dk-answer="([^"]*)"/g)].map((m) => m[1]); let i = 0; return h.replace(/data-sk-key="([^"]*)"(?! data-dk-answer)/g, () => `data-sk-key="${ps[i++]}"`); };
  P('P17 a then-and-now board straight across', () => straightOf(k7pages.map((h) => k716Rows(straighten(h)))), /straight across/);
  const half = (h, v) => (v % 2 ? straighten(h) : h);
  P('P17b half the copies straight across (beyond chance)', () => straightOf(k7pages.map((h, v) => k716Rows(half(h, v)))), /straight across/);
  // tells
  const pages = []; for (let v = 1; v <= 60; v++) pages.push(build(t, 2, v).bodyHtml.replace(/data-c3-right="(\d)"/g, (m, d) => m));
  const tc = tellsOf(mode, pages); res.push(`${tc.length ? 'CONTROL FAILS' : 'control clean'}  K-746 tells`); if (tc.length) fail('E tells control: ' + tc[0]);
  const firstRight = (h) => { const $ = cheerio.load(h, null, false); $('[data-c3-item]').each((i, e) => { $(e).find('[data-c3-opt]').each((j, o) => { $(o).attr('data-c3-right', j === 0 ? '1' : '0'); }); }); return $.html(); };
  P('P10 a pattern forced (the right answer always first)', () => tellsOf(mode, pages.map(firstRight)), /same right option/);
  const tm = byId['K-748'], mp = []; for (let v = 1; v <= 40; v++) mp.push(build(tm, 2, v).bodyHtml);
  const tmc = tellsOf('foremal', mp); res.push(`${tmc.length ? 'CONTROL FAILS' : 'control clean'}  K-748 tells`); if (tmc.length) fail('E tells control K-748: ' + tmc[0]);
  // S: a Swedish text removed makes the page refuse
  const spec = require(path.join(WG, 'data', 'noso', 'noso-sv-1-swedish.js')).SWEDISH['G2-595'];
  const keep = spec.labels['in the sun'];
  P('P11 a Swedish text removed from an S page', () => { delete spec.labels['in the sun']; try { byId['G2-595'].build({ theme: null, difficulty: 2, locale: 'sv', unit: null }, { rng: makeRng('p11'), variant: 1 }); return []; } finally { spec.labels['in the sun'] = keep; } }, /no German for «in the sun»|refuse/);
  return res;
}

(async () => {
  const t0 = Date.now();
  partA();
  partB().forEach(fail);
  const pages = partC();
  const pr = poisonsNode();
  let d = { res: [], n: 0 }, dp = [];
  if (!args.includes('--no-render')) {
    d = await partD();
    d.res.forEach(fail);
    // render poisons, each against the clean render of the same page (part D above)
    const one = async (name, id, mut, want) => { const r = await partD([id], mut); const hit = r.res.some((m) => want.test(m)); dp.push(`${hit ? 'killed' : 'SURVIVED'}  ${name}`); if (!hit) fail(`E render poison survived: ${name}`); };
    await one('P12 an off-palette fill in a code drawing', 'G1-777', (h) => h.replace(/(<svg[^>]*data-lcs-prim="ns-art"[^>]*>)/, '$1<rect x="0" y="0" width="5" height="5" fill="#FF00FF"/>'), /off its palette/);
    await one('P13 a page made too tall (K-748: level 2 has no flexible box to absorb it)', 'K-748', (h) => h.replace(/<\/div>$/, '<div data-dk-box style="height:300px;width:100px;flex-shrink:0"></div></div>'), /stack is|overflow|below the body|footer/);
    await one('P14 a slot left on a type that does not wait', 'K-748', (h) => h.replace(/<img class="ws-icon"[^>]*>/, '<div class="s1-slot" data-dk-box data-s1-slot="x" data-ns-slot="x" style="width:60px;height:60px">Teckning kommer: x</div>'), /placeholder/);
  }
  console.log(`NOSO-1 gate: ${NEW.length} new + ${Object.keys(M).length} M + ${S.length} S types; ${pages} pages built (${SEEDS} seeds per level), ${d.n} rendered`);
  pr.concat(dp).forEach((x) => console.log('  ' + x));
  console.log(`${fails.length} failures (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  fails.slice(0, 60).forEach((m) => console.log('  ' + m));
  process.exit(fails.length ? 1 : 0);
})();
