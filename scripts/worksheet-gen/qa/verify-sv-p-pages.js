#!/usr/bin/env node
/**
 * verify-sv-p-pages.js: the gate of batch sv-p-pages (the Swedish förskola theme year, children of 3 to 5, Daily Teaching System,
 * 2026-12-22): the 29 native pages of types/_shared/native/sv.p-themes.js and the new types K-141 to K-159.
 *
 *   node qa/verify-sv-p-pages.js [--seeds=400] [--sweep=8] [--no-render] [--no-poison] [--only=K-141,...]
 *
 *   1  registry  every type loads and prints Swedish; the new ones refuse other languages; title ≤ 70 and used once in the Swedish
 *                strings; three different level instructions of at most 85 characters; skill sentence 120-170 characters
 *   2  pages     SEEDS seeds a level, read from the finished page and its page "Till den vuxna": every answer is judged again by
 *                the facts written in THIS file (never by the bank); counts are counted on the page; patterns are continued again
 *                from the printed part; the key says what the page says; the text is whole; copies 1 to 5 differ
 *   3  tells     over the seeds every place holds the answer in its share
 *   4  render    every type x level through the print pipeline (lints + the kit's verify), then SWEEP more copies swapped in
 *   5  poisons   spoiled pages must fail, beside a clean control
 */
'use strict';
const path = require('path'), fs = require('fs'), os = require('os');
const WG = path.join(__dirname, '..');
const cheerio = require(require.resolve('cheerio', { paths: [WG] }));
const { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js'));
const { loadType } = require(path.join(WG, 'lib', 'load-types.js'));
const { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));
const { NATIVE, NEW } = require(path.join(WG, 'types/_shared/native/_sv-p-themes-pages.js'));
const args = process.argv.slice(2), opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', 400)), SWEEP = Number(opt('sweep', 8)), ONLY = opt('only', '').split(',').filter(Boolean);
const REG = { ...NATIVE, ...NEW }, IDS = Object.keys(REG).filter((x) => !ONLY.length || ONLY.includes(x));
let pass = 0; const fails = []; const ok = (c, m) => { if (c) pass++; else fails.push(m); return c; };
const build = (t, lv, s) => t.build({ theme: null, difficulty: lv, locale: 'sv' }, { rng: makeRng(instanceSeed({ typeId: t.id, theme: null, difficulty: lv, seedEpoch: 1, variant: s })), variant: s, seedVariant: s });
const L = (s) => s.split(', ');

/* ---------------------------------------------------------------- the facts, written here a second time */
/** true and false choices: every offered word must stand in exactly one of the two lists */
const TRUE = {
  kompis: 'de leker med bilen tillsammans, de leker med nallen tillsammans, de fyller hinken tillsammans, de bygger tillsammans, de turas om med gungan, de delar på kritorna',
  reflex: 'reflexväst, reflex, reflexband, barnet med reflexväst, barnet med reflexer', instrument: 'knappar, små stenar, riskorn', groda: 'kaveldun, näckros, fluga, stenar',
  brand: 'brandbil, brandslang, stege, brandstövlar, brandsläckare', sol: 'stenen i solen, bänken i solen, sanden i solen, barn i skuggan',
  pant: 'en läskburk, en plastflaska', svamp: 'den vuxna, tvål och vatten', brasa: 'bollen, vanten',
  vatten: 'barnet med flytväst och en vuxen|barnet och den vuxna med flytväst|barnet med en vuxen',
};
const FALSE = {
  kompis: 'båda drar i bilen, den ena håller nallen för sig själv, den ena drar undan hinken, den ena river tornet, båda drar i gungan, den ena har alla kritor',
  reflex: 'mörkblå jacka, solglasögon, strumpa, gröna byxor, halsduk, hatt, barnet med mörka kläder, barnet med ljusa kläder', instrument: 'bomull, en fjäder, en tygbit', groda: 'bil, kudde, glass, strumpa, gitarr, krita',
  brand: 'glass, gitarr, tulpan, krita, banan, pussel', sol: 'stenen i skuggan, bänken i skuggan, sanden i skuggan, barn i solen',
  pant: 'en banan, en bok, ett äpple, en boll, en strumpa, en krita, en bil, ett mjölkpaket, en syltburk av glas', svamp: 'ekorren, haren, bollen', brasa: 'ryggsäcken, muggen, boken',
  vatten: 'barnet ensamt med en boll|barnet ensamt med en hink|barnet ensamt med en nalle|barnet med flytväst men ingen vuxen|barnet med en vuxen men ingen flytväst|barnet ensamt|barnet med en kompis',
};
const $rows = (h) => h.split('data-vk-row=').length - 1;
const inList = (T, m, w) => T[m].split(m === 'vatten' ? '|' : ', ').includes(w);
/** who may go where (Livräddningssällskapet: an adult within reach, a life jacket on the jetty and in the boat; on the ice only with an adult):
 *  the drawing that is right for the place. vu, vv, wv = with an adult; v, w, ww, boll, hink, nalle = without one */
const READY = { 's:plbrygga': ['vu', 'vv'], 's:plbat': ['vv'], 's:plis': ['wv'] };
/** steps in the order in which they happen; a page may leave steps out, never change them over */
const ORDER = {
  igen: [L('barnet bygger ett högt torn, tornet faller, barnet tänker ut ett nytt sätt, tornet står'), L('barnet vinglar på stocken, barnet ramlar av, en kompis håller handen, barnet går hela vägen själv')],
  mos: [L('skölj äpplena, skär äpplena i bitar, koka bitarna (en vuxen), mosa')], bak: [L('kavla degen, ta ut kakor med form, lägg kakorna på plåten, grädda i ugnen (en vuxen), dekorera de kalla kakorna'), L('bullen är hel, skär av locket, lägg i fyllning, lägg på grädde, lägg på locket')],
  odling: [L('så fröna, vattna, små blad kommer upp, skörda rädisorna')], fjaril: [L('ägg, larv, puppa, fjäril')], svamp: [L('barnet hittar en svamp, barnet visar en vuxen, barnet tvättar händerna')], skal: [L('äppelskalet, komposten med maskar, jorden, plantan')], bjorn: [L('björnen sover, barnen smyger runt, björnen vaknar, björnen jagar')],
  hallen: [L('strumpor, overall, stövlar, vantar')], dag: [L('samling, ute på gården, tvätta händerna, lunch, vila, mellanmål, hämtning')],
};
const DAYKEY = by0('samling=samling, varit ute på gården=ute på gården, tvättat händerna=tvätta händerna, ätit lunch=lunch, vilat=vila, ätit mellanmål=mellanmål, blivit hämtade=hämtning');
function by0(s) { return Object.fromEntries(L(s).map((x) => x.split('='))); }
/** what must be on before what */
const BEFORE = [['strumpor', 'stövlar'], ['overall', 'vantar'], ['tröja', 'jacka'], ['byxor', 'stövlar'], ['tröja', 'overall'], ['strumpor', 'overall']];
const SHELF = { frukt: 'äpplet, päronet, bananen', kläder: 'jackan, byxorna, halsduken, strumpan, vanten, stövlarna', instrument: 'trumman, gitarren, xylofonen', pyssel: 'saxen, limmet, kritan', leksak: 'nallen, bollen, tåget, bilen', kök: 'grytan, skeden, muggen', grönsak: 'moroten, potatisen' };
const HOME = { jackan: 'kroken', stövlarna: 'skohyllan', boken: 'bokhyllan', klossarna: 'klosslådan', kritan: 'kritburken' };
const TRACKS = { haren: /två stora och två små/, räven: /tassar i en rad/, skatan: /tre tår framåt och en bakåt/, älgen: /klövar/, stövlarna: /sulor/ };
const HOLDS = { skeden: 0.015, muggen: 0.25, glaset: 0.25, mjölkpaketet: 1, kannan: 1.5, grytan: 3, hinken: 10, badkaret: 150 };   // litres; mug beside glass is never offered
const SEASON = { host: L('svamp, kotte, ekollon, lönnlöv, mossa, sten, barrkvist, pinne, myrstack, björklöv'), var: L('blåsippa, tussilago, vitsippa, lövknopp, myra, fågelholk, krokus, daggmask, snödroppe, nyckelpiga') };
const TONGUE = { 'Björnen sover': 'svenska', 'Piiri pieni pyörii': 'finska', 'Frère Jacques': 'franska', 'Twinkle, Twinkle, Little Star': 'engelska', 'Alle meine Entchen': 'tyska', 'Panie Janie': 'polska', 'Blinka lilla stjärna': 'svenska', 'Un elefante se balanceaba': 'spanska', 'Jaakko kulta': 'finska' };
const BIRDS = { bort: L('svalan, tranan, göken'), kvar: L('talgoxen, skatan, blåmesen') };
const REINDEER = { var: /vår – kalven är född/, sommar: /sommar – fjället/, host: /höst – renarna samlas/, vinter: /vinter – skogen/ };
const COLOUR = { r: 'röd', g: 'gul', b: 'blå', gr: 'grön', l: 'lila' }, HEX = { '#E2574C': 'röd', '#F4C542': 'gul', '#4A7BD0': 'blå', '#5FAF5B': 'grön', '#8E6CC5': 'lila' };
const RIGHTS = L('att leka, att vila, att bli lyssnad på, att få hjälp när man är sjuk, att lära sig saker, att vara trygg');
/** what the adult must be told on pages where a child could come to harm, or where the law or an authority says it */
const MUST = { svamp: /aldrig smaka på svamp[^¶]*010-456 67 00[^¶]*112/i, vatten: /når barnet med armen/, brasa: /bara tillsammans med en vuxen som har uppsikt hela tiden/, mos: /sköter spisen och den varma grytan/, bak: /En vuxen sköter ugnen|som alla i gruppen tål/, advent: /aldrig levande ljus utan en vuxen/, groda: /fridlysta/, instrument: /fastna i halsen/, matta: /sitt med hela tiden/, skrap: /tar bara en vuxen/, ratt: /ska genast göra en orosanmälan till socialtjänsten[^¶]*ingen chef behöver godkänna/, sol: /aldrig rakt mot solen/, lyktor: /Skriv ut bladet i färg/, agg: /Skriv ut bladet i färg/, brand: /112/, rymmer: /en vuxen/i, ren: /samer\.se/, lucia: /batteri/ };

/* ---------------------------------------------------------------- reading a page */
function read(html, extra) {
  const $ = cheerio.load(`<div id="c">${html}</div><div id="t">${extra}</div>`), root = $('#c [data-dk]');
  const parts = $('#t [data-svk-part]').map((_, e) => ({ label: $(e).children().eq(0).text(), text: $(e).children().eq(1).text() })).get(), part = (re) => (parts.find((p) => re.test(p.label)) || { text: '' }).text, list = (t) => t.split('\n').map((x) => x.replace(/^(\d+\.|–) /, '').trim()).filter(Boolean);
  const rows = root.find('[data-vk-row]').map((_, r) => ({ need: Number($(r).attr('data-vk-need')), opts: $(r).find('[data-vk-opt]').map((__, x) => ({ w: $(x).attr('data-vk-w'), right: $(x).attr('data-vk-right') === '1' })).get() })).get();
  return { $, root, mode: String(root.attr('data-dk') || '').replace('svk-', ''), lv: Number(root.attr('data-vk-level')), rows, parts, say: list(part(/^Läs högt/)), key: list(part(/^(Facit|Så kan det bli|Att tänka på|Se efter)/))/* an open task has no Facit: its answer part is headed "Så kan det bli" or "Se efter" (2026-12-22) */, teacher: parts.map((x) => x.label + ' ¶ ' + x.text).join(' ¶ '), child: root.text() };
}
/** the shortest unit (≤ 3) that makes the printed part; it must be printed at least twice, so that only one thing can come next */
const unitOf = (given) => { for (let n = 1; n <= 3; n++) if (given.length >= 2 * n && given.every((x, i) => x === given[i % n])) return given.slice(0, n); return null; };

function faults(html, extra, meta) {
  const p = read(html, extra), f = new Set(), bad = (m) => f.add(m), m = p.mode, $ = p.$, all = p.child + ' ¶ ' + p.teacher, A = (n, sel = '') => p.root.find(`[data-svp-${n}]${sel}`), val = (e, n) => $(e).attr('data-svp-' + n);
  if (!m || !p.lv) bad('no page');
  const hole = all.match(/.{0,20}(undefined|NaN|\[object|null|””|\s,|\.\.(?!\.)|\$\{| {2}\S).{0,10}/); if (hole) bad('the text has a hole: ' + hole[0]);
  if (/[\u{1F000}-\u{1FFFF}\u2705\u274C]/u.test(all)) bad('an emoji');
  if (!/^Så gör ni/.test((p.parts[0] || {}).label || '') || !p.say.length || !p.key.length && !['kan'].includes(m) && !(m === 'igen' && p.lv === 3) && !['bingo', 'sanger', 'instrument', 'dag'].includes(m) || p.parts.some((x) => !x.text.trim())) bad('the page for the adult is not whole');
  if (MUST[m] && !MUST[m].test(p.teacher)) bad('the adult is not told: ' + MUST[m]);
  if (/\b(skriv|skriva)\b/i.test(p.say.join(' '))) bad('the child is asked to write');
  /* rows to choose from */
  const words = p.rows.flatMap((r) => r.opts.filter((o) => o.right).map((o) => o.w));
  p.rows.forEach((r) => {
    const R = r.opts.filter((o) => o.right).map((o) => o.w), names = r.opts.map((o) => o.w);
    if (R.length !== r.need) bad(`${R.length} right answers, ${r.need} wanted`); if (R.length === names.length) bad('every choice is right');
    if (TRUE[m]) names.forEach((w) => { const t = inList(TRUE, m, w), n = inList(FALSE, m, w); if (t === n) bad('no fact for: ' + w); else if (t !== R.includes(w)) bad((t ? 'true but not marked: ' : 'marked but false: ') + w); });
  });
  if (TRUE[m] && p.rows.length && !['vatten', 'pant'].includes(m) && !(m === 'sol' && p.lv === 3)) { const k = p.key.join(', ').toLowerCase(); words.forEach((w) => { if (!k.includes(w)) bad('the key does not name ' + w); }); if (m !== 'reflex' || p.lv > 1) p.rows.flatMap((r) => r.opts).filter((o) => !o.right).forEach((o) => { if (new RegExp('(^|, )' + o.w + '($|,)').test(k)) bad('the key names a wrong answer: ' + o.w); }); }
  /* cut and glue */
  if (A('glue').length) {
    const cards = A('card').map((_, e) => ({ w: val(e, 'card'), n: Number(val(e, 'n')) })).get(), slots = A('slot').length, open = A('open').length > 0, on = cards.filter((c) => c.n > 0).sort((a, b) => a.n - b.n).map((c) => c.w);
    if (new Set(cards.map((c) => c.w)).size !== cards.length) bad('a card twice');
    if (!open) {
      if (cards.length > 2 && on.length === cards.length && cards.every((c, i) => c.n === i + 1 || !c.n)) bad('the cards lie in order already');
      const O = (ORDER[m] || []).find((o) => on.every((w) => o.includes(w))); if (!O) bad('no known order for ' + on); else if (on.some((w, i) => i && O.indexOf(w) <= O.indexOf(on[i - 1]))) bad('the wrong order: ' + on);
      if (cards.filter((c) => !c.n).some((c) => m !== 'skal' || c.w !== 'plastpåsen')) bad('a card without a place'); if (m === 'skal' && p.lv === 3 && cards.length !== on.length + 1) bad('the thing that does not belong is missing'); if (m === 'skal' && p.lv === 3 && !/\. Plastpåsen hör inte dit\.$/.test(p.key[3])) bad('the key does not say what is left over');
      if (slots !== on.length + (m === 'bjorn' && p.lv === 3 ? 1 : 0)) bad(`${slots} places for ${on.length} cards`);
      const K = p.key.map((x) => x.replace(/^\d+: /, '').replace(/\. Plastpåsen hör inte dit\.$/, '').toLowerCase()), W = m === 'hallen' ? on.map((w) => ({ strumpor: 'strumporna', overall: 'overallen', stövlar: 'stövlarna', vantar: 'vantarna' })[w]) : on; W.forEach((w, i) => { if (K[i] !== w.toLowerCase()) bad(`the key has ${K[i]} at ${i + 1}, not ${w}`); });
          /* the adult never reads the answer: the pictures are named as they are printed (K-145 tells the safety rule on purpose) */
      if (m !== 'svamp') { const say = p.say.slice(1).join(' ¶ ').toLowerCase(), nm = cards.map((c) => { const w = c.w.replace(/ \(.*\)$/, '').toLowerCase(); return m === 'hallen' ? { strumpor: 'strumporna', overall: 'overallen', stövlar: 'stövlarna', vantar: 'vantarna' }[w] : w; }), line = p.say.find((x) => /^Här är /.test(x)) || '', at = nm.map((w) => line.toLowerCase().indexOf(w)); if (!line || at.some((x) => x < 0) || at.some((x, i) => i && x < at[i - 1])) bad('the pictures are not named as they are printed'); if (!(m === 'fjaril' && p.lv === 3) && nm.some((w) => say.split(w).length > 2)) bad('a picture is named twice'); }
    } else if (m === 'dag' ? on.length && slots !== cards.length : slots >= cards.length) bad(`${slots} places for ${cards.length} cards to choose from`);
    if (m === 'bana') { if (slots !== p.lv + 2) bad('the number of places on the course'); if (!new RegExp(`väljer ${['tre', 'fyra', 'fem'][p.lv - 1]} kort`).test(p.teacher)) bad('the adult is told another number of cards'); }
  }
  if (A('glue').length || A('put').length) { if (p.lv === 1 ? !/En vuxen klipper /.test(p.teacher) : !/Klipp (först|sedan) längs den långa streckade linjen/.test(p.teacher)) bad('who cuts, and where first'); }
  /* lines */
  const from = A('from').map((_, e) => val(e, 'from')).get(), to = A('to').map((_, e) => val(e, 'to')).get();
  if (from.length && m !== 'flytt') { if (from.slice().sort().join() !== to.slice().sort().join() || new Set(from).size !== from.length) bad('the two sides do not pair up'); if (from.some((x, i) => x === to[i])) bad('a pair lies straight across'); if (from.length !== { ren: p.lv + 1, krok: p.lv + 1, instrument: 3 }[m] && from.length !== p.lv + 2) bad(from.length + ' lines on level ' + p.lv); }
  /* rings to colour: counted on the page */
  A('count').each((_, c) => { const n = Number(val(c, 'count')), e = $(c), seen = m === 'advent' ? Number(e.find('[data-svp-stake]').attr('data-svp-stake')) : m === 'lucia' ? e.find('[data-svp-light]').length : m === 'gran' ? A('hang').length - A('down').length : m === 'skord' && p.lv === 3 ? A('spot', `[data-svp-spot="${val(c, 'thing')}"]`).length : e.find('img, svg').length; if (seen !== n) bad(`${seen} things, ${n} rings wanted (${val(c, 'thing')})`); if (e.find('.vk-dot').length !== Number(val(c, 'of')) || n > Number(val(c, 'of')) || n < 1) bad('too few rings'); });
  if (['skord', 'lucia'].includes(m) || (m === 'advent' && p.lv === 1)) { const n = A('count').map((_, c) => val(c, 'count')).get().join(); if (p.key.map((x) => parseInt(x, 10)).join() !== n) bad(`the key counts ${p.key.join()}, the page ${n}`); }
  /* patterns */
  const pattern = (given, want, key) => { const u = unitOf(given); if (!u || new Set(u).size < 2) return bad('no pattern in the printed part: ' + given); const w = want.map((_, i) => u[(given.length + i) % u.length]); if (w.join() !== want.join()) bad(`the pattern goes on with ${w}, not ${want}`); if (key !== undefined && key !== w.join(', ')) bad(`the key says ${key}, the pattern ${w.join(', ')}`); };

  /* mode by mode */
  if (m === 'dag') {
    if (meta.dag[meta.dag.length - 1] !== 'hämtning') bad('the day does not end with going home');
    if (meta.dag.some((w, i) => i && ORDER.dag[0].indexOf(w) <= ORDER.dag[0].indexOf(meta.dag[i - 1]))) bad('the day is out of order');
    if (p.lv === 2) p.rows.forEach((r, i) => { const q = (p.say[i + 1].match(/^Vi har (.+?)\. Vad kommer sedan/) || [])[1], w = DAYKEY[q]; if (!w) bad('no fact for ' + q); if (meta.dag[meta.dag.indexOf(w) + 1] !== r.opts.find((o) => o.right).w || p.key[i] !== r.opts.find((o) => o.right).w) bad('what comes next after ' + w); });
  }
  if (m === 'plats') { if (p.lv < 3) p.key.forEach((k) => { const [a, b] = k.split(' – '); if (HOME[a] !== b) bad('wrong place: ' + k); }); if (p.lv < 3 && p.key.length !== from.length) bad('the key is short'); else if (p.lv === 3) p.rows.forEach((r, i) => { const cat = (w) => Object.keys(SHELF).filter((k) => L(SHELF[k]).includes(w)).join(), c = r.opts.map((o) => cat(o.w)), x = r.opts.findIndex((o) => o.right), rest = c.filter((_, j) => j !== x); if (new Set(rest).size !== 1 || rest[0] === c[x] || !c[x]) bad('not one odd thing: ' + r.opts.map((o) => o.w)); if (p.key[i] !== r.opts[x].w) bad('the key names another thing'); }); }
  if (m === 'mos' && p.lv < 3) { A('measure').each((_, e) => { if ($(e).find('.vk-dot').length !== Number(val(e, 'measure'))) bad('the rings are not the recipe'); }); const n = A('measure').map((_, e) => Number(val(e, 'measure'))).get(), s = p.say.join(' '); if (!s.includes(`${n[0]} äpplen`) || !s.includes(`${n[1]} dl`) || !new RegExp(`${n[2]} (${n[2] === 1 ? 'matsked\\b' : 'matskedar'})`).test(s)) bad('the recipe is read differently'); }
  if (m === 'kan') { if (p.lv === 1 && (p.say[0].match(/\?/g).length !== meta.ideer.length + 1 || new Set(p.say[0].split('? ')).size !== meta.ideer.length + 1)) bad('the words are not the pictures'); }
  if (m === 'bingo') { const s = SEASON[meta.arstid === 'höst' ? 'host' : 'var']; if (meta.saker.length !== [4, 6, 9][p.lv - 1] || new Set(meta.saker).size !== meta.saker.length) bad('the number of things'); meta.saker.forEach((w) => { if (!s.includes(w)) bad(`${w} in ${meta.arstid}`); if (!p.child.includes(w)) bad('the word is missing: ' + w); }); if (meta.saker.includes('blåsippa') !== /Blåsippan är fridlyst/.test(p.teacher)) bad('the protected flower'); if (meta.saker.includes('svamp') !== /smaka inte/.test(p.teacher)) bad('the mushroom rule'); }
  if (m === 'sanger') meta.sanger.forEach((x) => { const [, t, l] = x.match(/^(.+) \((.+)\)$/); if (TONGUE[t] !== l) bad('the language of ' + t); });
  if (m === 'lyktor') A('pattern').each((i, r) => { const g = $(r).find('[data-svp-given]').map((_, e) => COLOUR[val(e, 'given')]).get(), w = $(r).find('[data-svp-want]').map((_, e) => COLOUR[val(e, 'want')]).get(); pattern(g, w, p.key[i]); if (!p.say[i].includes(g.join(', ') + '.')) bad('the row is read differently'); });
  if (m === 'agg') A('eggrow').each((i, r) => { const b = $(r).find('[data-svp-band]').map((_, e) => val(e, 'band')).get(), n = b.filter((x) => !x).length, c = val(r, 'eggrow').split(',').map((x) => COLOUR[x]), g = b.filter(Boolean).map((x) => HEX[x]); if (n !== Number(val(r, 'blank')) || b.slice(-n).some(Boolean) || g.join() !== c.slice(0, -n).join()) bad('the bands of the egg'); pattern(g, c.slice(-n), p.key[i]); });
  if (m === 'reflex' && p.lv === 1 && p.rows[0].opts.length !== 2) bad('two pictures'); if (m === 'reflex' && p.lv === 3 && A('figure').length !== 1) bad('the child to draw on');
  if (m === 'advent' && p.lv > 1) A('flames').each((i, r) => { const n = Number(val(r, 'flames')), st = $(r).find('[data-svp-stake]').map((_, e) => Number(val(e, 'stake'))).get(), seen = p.lv === 3 ? st[0] + 1 : $(r).find('span').length - $(r).find('span[style*="width:1"]').length; if (p.lv === 3 && (st.length !== 2 || st[1] !== 0)) bad('the second candlestick is lit'); if (seen !== n || n < 1 || n > 4 || parseInt(p.key[i], 10) !== n) bad(`${n} flames, ${seen} shown, key ${p.key[i]}`); });
  if (m === 'spar') { p.key.forEach((k) => { const [h, w] = k.split(' – '); if (!TRACKS[w] || !TRACKS[w].test(h)) bad('wrong track: ' + k); }); if (p.key.length !== from.length) bad('the key is short'); }
  if (m === 'hallen' && p.lv === 1) p.rows.forEach((r) => { const y = r.opts.find((o) => o.right).w, n = r.opts.find((o) => !o.right).w; if (!BEFORE.some(([a, b]) => a === y && b === n)) bad(`${y} before ${n}`); });
  if (m === 'hallen' && p.lv === 1 || m === 'rymmer' && p.lv < 3) p.rows.forEach((r, i) => { const t = p.say[i].toLowerCase(), a = r.opts.map((o) => t.indexOf(o.w.slice(0, 5))); if (a.some((x) => x < 0) || a[0] > a[1]) bad('the two are not read as they are printed'); });
  if (m === 'cirkel' && A('circle').length !== [1, 2, 4][p.lv - 1]) bad('the number of circles');
  if (m === 'rymmer' && p.lv < 3) p.rows.forEach((r, i) => { const y = r.opts.find((o) => o.right).w, n = r.opts.find((o) => !o.right).w; if (!(HOLDS[y] >= HOLDS[n] * 1.4)) bad(`${y} holds clearly more than ${n}?`); if (p.key[i] !== y || !p.say[i].toLowerCase().includes(y) || !p.say[i].toLowerCase().includes(n)) bad('the row is read differently'); });
  if (m === 'skrap' && p.lv < 3) { const n = A('bars').map((_, e) => { const w = val(e, 'thing'), c = A('spot', `[data-svp-spot="${w}"]`).length; if (c !== Number(val(e, 'bars'))) bad(`${c} ${w} in the heap`); if ($(e).find('[data-svp-box]').length <= c) bad('too few boxes'); return c; }).get(); if (n.filter((x) => x === Math.max(...n)).length !== 1) bad('no kind is the most'); if (p.key.slice(0, -1).map((x) => parseInt(x, 10)).join() !== n.join()) bad('the key counts differently'); if (!p.key[p.key.length - 1].includes(p.key[n.indexOf(Math.max(...n))].replace(/^\d+ /, ''))) bad('the key names another winner'); }
  if (m === 'skylt' && p.lv === 1) p.rows.forEach((r, i) => { const y = r.opts.find((o) => o.right).w; if (!p.say[i].startsWith(`Här bor ${y}.`) || p.key[i] !== 'skylten med ' + y) bad('the sign of row ' + (i + 1)); });
  if (m === 'odling' && p.lv === 1 && A('drops').children().length !== meta.droppar) bad('the drops');
  if (m === 'groda' && p.lv === 1 && A('put').children().length !== 3) bad('three pictures for the pond');
  if (m === 'ramp' && p.lv < 3 && new Set(A('ramp').map((_, e) => val(e, 'ramp')).get()).size !== p.lv + 1) bad('the ramps are alike');
  if (m === 'sol' && p.lv === 3 && !p.key[0].startsWith(`${p.rows[0].need} barn är i skuggan, ${p.rows[0].opts.length - p.rows[0].need} är i solen`)) bad('the key counts differently');
  if (m === 'pant') { const y = p.rows[0].opts.filter((o) => o.right); if (y.length !== (p.lv === 1 ? 2 : 3) || !y.some((o) => /burk/.test(o.w)) || !y.some((o) => /flaska/.test(o.w))) bad('a can and a bottle'); if (p.lv === 3 && !['ett mjölkpaket', 'en syltburk av glas'].every((w) => p.rows[0].opts.some((o) => o.w === w))) bad('the two that look like it'); }
  if (m === 'pant') p.root.find('[data-vk-opt]').each((_, o) => { if ($(o).text().includes('PANT') !== ($(o).attr('data-vk-right') === '1')) bad('the deposit mark: ' + $(o).attr('data-vk-w')); });
  if (m === 'ratt') { const w = meta.bilder; if (w.length !== [4, 6, 4][p.lv - 1] || new Set(w).size !== w.length || w.some((x) => !RIGHTS.includes(x))) bad('the rights'); if (p.lv < 3 && A('heart').length !== w.length) bad('a heart for every picture'); if (!/finns inget facit|Alla val är rätt|Barnet ritar något som är viktigt/.test(p.key[0])) bad('nothing is wrong here'); }
  if (m === 'gran') { const h = A('hang').map((_, e) => val(e, 'hang')).get(), d = A('down').map((_, e) => val(e, 'down')).get(); if (h.length !== p.lv + 2 || new Set(h).size !== h.length || new Set(d).size !== d.length || d.some((x) => !h.includes(x))) bad('the things on the tree'); if (!p.key[0].endsWith(`Kvar i granen: ${h.length - d.length}.`)) bad('the key counts differently'); }
  if (m === 'brasa') {
    const q = (A('rope').attr('data-svp-rope') || '').split(',').map(Number), away = ([x, y]) => Math.hypot((x - q[0]) / q[2], (y - q[1]) / q[3]), pt = (e, n) => val(e, n).split(',').map(Number);
    if (q.length !== 4) bad('no rope'); const men = A('person').map((_, e) => away(pt(e, 'person'))).get(), pairs = p.root.find('[data-svp-pair]').length, skins = p.root.find('[data-sk-skin]').length;
    if (men.some((d) => d < 1.12)) bad('somebody stands inside the rope'); if (pairs !== men.length || skins !== 2 * pairs) bad('a child without an adult by the hand'); if (p.lv === 3 ? men.length : men.length < 2) bad('the people at the fire');
    if (p.lv === 1 && !/^Strecket går runt brasan\. Alla på bilden står utanför repet\.$/.test(p.key[0])) bad('the key');
    if (p.lv === 2) p.root.find('[data-vk-opt]').each((_, e) => { const d = away(pt(e, 'at')); if ($(e).attr('data-vk-right') === '1' ? d > 0.8 || d < 0.45 : d < 1.2) bad('the thing lies on the wrong side of the rope or in the fire'); });
    if (p.lv === 3) { const e = A('inne'); if (e.length !== 1 || away(pt(e, 'at')) > 0.8 || away(pt(e, 'at')) < 0.45 || !p.key[0].toLowerCase().includes(val(e, 'inne') + ' får ligga')) bad('the thing inside the rope'); }
  }
  if (m === 'vatten') {
    if (p.rows.length !== p.lv) bad('the number of places'); p.root.find('[data-svp-place]').each((i, r) => { const pl = val(r, 'place'), o = (p.lv === 1 ? p.root : $(r)).find('[data-vk-opt]').toArray(), who = (e) => $(e).find('[data-svp-cand]').attr('data-svp-cand'); if (!READY[pl]) return bad('no fact for the place ' + pl); if ($(r).children().first().find('[data-sk-skin]').length) bad('somebody is drawn at the water'); o.forEach((e) => { if (READY[pl].includes(who(e)) !== ($(e).attr('data-vk-right') === '1')) bad(`${who(e)} at ${pl}`); }); const w = { 's:plbrygga': 'bryggan', 's:plbat': 'båten', 's:plis': 'isen' }[pl]; if (!p.say[i].includes('Här är ' + w)) bad('the rows are read in another order'); if (p.lv === 2 && p.key[i] !== p.rows[i].opts.find((x) => x.right).w) bad('the key of row ' + (i + 1)); });
    if (p.lv === 1 && !/^barnet .*vuxen|^barnet och den vuxna/.test(p.key[0]) || p.lv === 3 && p.key[0] !== 'bryggan och båten: flytväst och en vuxen; isen: med en vuxen') bad('the key'); if (p.lv === 3 && new Set(p.rows.map((r) => r.opts.findIndex((o) => o.right))).size !== 3) bad('the answers stand in one column');
  }
  if (m === 'krans') { const NM = { prastkrage: 'prästkrage', smorblomma: 'smörblomma', blaklint: 'blåklint', klover: 'klöver', blad: 'blad' }; A('wreath').each((i, r) => { const l = $(r).find('[data-svp-given], [data-svp-want]').map((_, e) => ({ w: val(e, 'given') || val(e, 'want'), gap: !val(e, 'given') })).get(), fit = [2, 3].filter((n) => l.length % n === 0).flatMap((n) => { const u = Array.from({ length: n }, (_, k) => { const s = [...new Set(l.filter((x, j) => j % n === k && !x.gap).map((x) => x.w))]; return s.length === 1 ? s[0] : null; }); return u.every(Boolean) ? [u] : []; }); if (fit.length !== 1) bad(`${fit.length} patterns fit the wreath`); else { const w = l.map((x, j) => ({ ...x, t: fit[0][j % fit[0].length] })); if (w.some((x) => x.t !== x.w)) bad('a gap holds another flower'); if (w.filter((x) => x.gap).map((x) => NM[x.t]).join(', ') !== p.key[i]) bad('the key names other flowers'); if (l.slice(0, 2 * fit[0].length).some((x) => x.gap)) bad('fewer than two whole units before the first gap'); if (!p.say[i].includes(l.slice(0, l.findIndex((x) => x.gap)).map((x) => NM[x.w]).join(', ') + ' …')) bad('the wreath is read differently'); } }); }
  if (m === 'ren') { from.forEach((x, i) => { if (!REINDEER[x].test(p.key[i])) bad('the season ' + x); }); if (A('ren').length !== from.length) bad('a picture of the reindeer is missing'); }
  if (m === 'krok' && p.lv === 3 && !(from.filter((x) => /bilen/.test(x)).length === 2 || (from.includes('den röda tulpanen') && from.includes('den gula blomman')))) bad('two marks that are alike');
  if (m === 'fagelbord') { const n = p.rows[0].opts.map((o) => Number(o.w)), t = p.root.find('[data-vk-opt]').map((_, e) => $(e).find('[data-svp-bird]').length).get(); if (n.join() !== t.join()) bad(`${t} birds, ${n} said`); if (p.rows[0].opts.findIndex((o) => o.right) !== n.indexOf(Math.max(...n)) || n.filter((x) => x === Math.max(...n)).length > 1) bad('not the most birds'); if (!p.key[0].includes(`${Math.max(...n)} fåglar`)) bad('the key counts differently'); }
  if (m === 'bygg') {
    const b = meta.bygge.split(' ').map((x) => x.match(/^([kltb])([\d.]+?)(\d)(gr|[rbgl])$/)).map((q) => q && { t: q[1], x: Number(q[2]), y: Number(q[3]), w: 'lb'.includes(q[1]) ? 2 : 1 }); if (b.some((x) => !x)) bad('a block that cannot be read'); else {
      if (b.length !== A('block').length || b.length !== Number(A('build').attr('data-svp-build')) || b.length !== p.key[0].match(/\d+/g).reduce((x, y) => x + Number(y), 0) || A('need').find('svg').length !== b.length) bad('the number of blocks');
      b.forEach((q) => { if (b.some((z) => z !== q && z.y === q.y && z.x < q.x + q.w && q.x < z.x + z.w)) bad('two blocks in one place'); if (q.y > 0) { const under = b.filter((z) => z.y === q.y - 1 && z.t !== 't' && z.x < q.x + q.w && q.x < z.x + z.w), mid = q.x + q.w / 2; if (!under.length || Math.min(...under.map((z) => z.x)) > mid || Math.max(...under.map((z) => z.x + z.w)) < mid) bad('a block that would fall'); } });
      if ((p.lv === 1 && b.length !== 3) || (p.lv === 2 && (b.length < 4 || b.length > 5)) || (p.lv === 3 && (b.length < 6 || !b.some((q) => q.t === 'b')))) bad('the blocks of level ' + p.lv); }
  }
  if (m === 'matta') { const NM = { kotte: 'kotte', lov: 'löv', sten: 'sten', ekollon: 'ekollon' }, c = A('mat').children().toArray().map((e) => ({ g: val(e, 'given'), w: val(e, 'want') })), rows = p.lv === 1 ? [c.slice(0, 5), c.slice(5, 10), c.slice(10)] : [c]; if (c.length !== (p.lv === 1 ? 15 : 12)) bad('the number of boxes'); rows.forEach((r, i) => pattern(r.filter((x) => x.g).map((x) => NM[x.g]), r.filter((x) => x.w).map((x) => NM[x.w]), p.key[i])); }
  if (m === 'flagga') { const c = A('flagga').map((_, e) => val(e, 'flagga')).get().join(); if (c !== (p.lv === 3 ? 'se,sapmi' : 'se') || A('own').length !== (p.lv === 2 ? 2 : 1)) bad('the flags'); if (!/blå (botten|med gult)/i.test(p.key[0]) || !/6 juni/.test(p.teacher)) bad('the flag of Sweden'); if ((p.lv === 3) !== /6 februari/.test(p.teacher)) bad('the day of the Sámi flag'); }
  if (m === 'antal' && (A('figure').length !== [10, 15, 20][p.lv - 1] || A('figure').length !== Number(A('figures').attr('data-svp-figures')))) bad('the number of figures');
  if (m === 'flytt') { const l = A('from').map((_, e) => ({ w: val(e, 'thing'), t: val(e, 'from') })).get(); l.forEach((x) => { if (!BIRDS[x.t] || !BIRDS[x.t].includes(x.w)) bad(`${x.w} – ${x.t}`); const k = p.key.find((y) => y.startsWith(x.t === 'bort' ? 'Till solen' : 'Till fågelbordet')); if (!k || !k.includes(x.w)) bad('the key does not name ' + x.w); }); if (l.length !== (p.lv === 1 ? 4 : 6) || l.filter((x) => x.t === 'bort').length !== l.length / 2) bad('the number of birds'); if (to.join() !== 'bort,kvar') bad('the two places'); }
  return { f: [...f], p };
}

(async () => {
  const t0 = Date.now(), types = {}, sv = require(path.join(WG, 'i18n/strings.sv.json')), titles = {};
  for (const x of Object.values(sv.types || sv)) if (x && x.title) titles[x.title] = (titles[x.title] || 0) + 1;
  for (const id of IDS) {
    let t; try { t = loadType(id); } catch (e) { ok(false, `${id} does not load: ${e.message}`); continue; } types[id] = t;
    const S = resolveStrings(id, 'sv', t), ins = [1, 2, 3].map((l) => withLevelInstruction(S, id, l, 'sv').instruction), sk = t.skillSentence && t.skillSentence.sv;
    ok(S.title === REG[id].title && S.title.length <= 70, `${id} title: ${S.title}`); ok(titles[REG[id].title] === 1, `${id} title used ${titles[REG[id].title]} times`);
    ok(new Set(ins).size === 3 && ins.join() === REG[id].lv.join(), `${id} level instructions`); ok(ins.every((x) => x.length <= 85), `${id} an instruction of ${Math.max(...ins.map((x) => x.length))} characters`); ok(sk && sk.full.length >= 120 && sk.full.length <= 170, `${id} skill sentence ${sk && sk.full.length}`);
    if (NEW[id]) { let threw = false; try { t.build({ difficulty: 1, locale: 'de' }, { rng: makeRng('1') }); } catch (e) { threw = true; } ok(threw && t.onlyLocales.join() === 'sv', `${id} prints another language`); }
  }
  /* pages and tells */
  let pages = 0; const clean = {};
  for (const id of IDS) for (const lv of [1, 2, 3]) {
    if (!types[id]) continue;
    const seen = {}, pos = {}, sigs = [], places = [];
    for (let s = 1; s <= SEEDS; s++) {
      let b; try { b = build(types[id], lv, s); } catch (e) { seen['throws: ' + e.message] = s; continue; }
      pages++; let r; try { r = faults(b.bodyHtml, b.extraPages[0].bodyHtml, b.meta); } catch (e) { seen['cannot be judged: ' + e.message] = s; continue; } r.f.forEach((x) => { seen[x] = seen[x] || s; }); if (s === 1) clean[id + '|' + lv] = b;
      if (s <= 5) sigs.push(b.bodyHtml.replace(/<image[^>]*>/g, '') + r.p.teacher); places.push(r.p.rows.map((q) => q.opts.map((o, i) => (o.right ? i : '')).join('')).join());
      if (r.p.mode !== 'brasa') r.p.rows.filter((q) => q.need === 1).forEach((q) => { const k = q.opts.length; (pos[k] = pos[k] || Array(k).fill(0))[q.opts.findIndex((o) => o.right)]++; });
    }
    const T = `${id} ${REG[id].mode} L${lv}`;
    ok(!Object.keys(seen).length, `${T}: ${Object.entries(seen).slice(0, 4).map(([m, s]) => `${m} (seed ${s})`).join(' | ')}`);
    ok(new Set(sigs).size === Math.min(5, SEEDS), `${T}: copies 1 to 5 repeat`);
    if (places[0] && places[0].replace(/,/g, '') && REG[id].mode !== 'sol') ok(places[0] !== places[1] && places[2] !== places[3], `${T}: a pair of copies has the answers in the same places`);
    for (const [k, a] of Object.entries(pos)) { const n = a.reduce((x, y) => x + y, 0); if (n >= 300) ok(a.every((x) => x / n > 0.55 / k && x / n < 1.45 / k), `${T} places ${a.map((x) => (x / n).toFixed(2))}`); }
  }
  console.log(`pages: ${pages} built and read (${SEEDS} seeds a level)`);
  /* poisons on the page side */
  let kill = 0, pois = 0; const judge = (n, hit) => { pois++; if (hit) kill++; ok(hit, `POISON ${n} survived`); }, F = (h, x, m) => { try { return faults(h, x, m).f; } catch (e) { return [e.message]; } };
  if (!args.includes('--no-poison')) for (const [k, b] of Object.entries(clean)) {
    const [id, lv] = k.split('|'), H = b.bodyHtml, X = b.extraPages[0].bodyHtml, T = `${id} ${REG[id].mode} L${lv}`, M = b.meta, dom = (fn) => { const $ = cheerio.load(H, null, false); return fn($) === false ? null : $.html(); }, P = (n, fn) => { const h = dom(fn); if (h) judge(`${T} ${n}`, F(h, X, M).length > 0); };
    ok(!F(H, X, M).length, `CONTROL ${T} is not clean`);
    judge(`${T} a hole in the adult's text`, F(H, X.replace('</div></div>', ' undefined</div></div>'), M).length > 0);
    P('the right answer taken away', ($) => { const o = $('[data-vk-right]'); if (!o.length) return false; o.first().removeAttr('data-vk-right'); });
    P('another answer marked', ($) => { const o = $('[data-vk-right]').first(), n = o.closest('[data-vk-row]').find('[data-vk-opt]').filter((_, e) => !$(e).attr('data-vk-right')).first(); if (!o.length || !n.length) return false; o.removeAttr('data-vk-right'); n.attr('data-vk-right', '1'); });
    P('two steps changed over', ($) => { const a = $('[data-svp-n="1"]'), c = $('[data-svp-n="2"]'); if (!a.length || $('[data-svp-open]').length) return false; a.attr('data-svp-n', '2'); c.attr('data-svp-n', '1'); });
    P('a place to glue taken away', ($) => { const a = $('[data-svp-slot]'); if (!a.length || $('[data-svp-open]').length) return false; a.last().remove(); });
    P('a partner taken away', ($) => { const a = $('[data-svp-lines] [data-svp-to]'); if (!a.length) return false; a.last().remove(); });
    P('one thing fewer to count', ($) => { const c = $('[data-svp-count]').first(); if (!c.length) return false; const z = c.find('[data-svp-light], img').last(), w = $(`[data-svp-spot="${c.attr('data-svp-thing')}"]`), h = $('[data-svp-hang]'), st = c.find('[data-svp-stake]'); if (w.length) w.last().attr('data-svp-spot', ''); else if (h.length) h.last().remove(); else if (st.length) st.attr('data-svp-stake', '9'); else z.remove(); });
    P('a missing ring', ($) => { const c = $('[data-svp-count] .vk-dot'); if (!c.length) return false; c.last().remove(); });
    P('the pattern broken', ($) => { const g = $('[data-svp-given]'); if (!g.length) return false; const o = g.toArray().map((e) => $(e).attr('data-svp-given')), i = g.length > 2 ? 2 : 1; g.eq(i).attr('data-svp-given', o.find((x) => x !== o[i])); });
    P('a wrong thing in the gap', ($) => { const w = $('[data-svp-want]').first(); if (!w.length) return false; const o = $('[data-svp-given]').toArray().map((e) => $(e).attr('data-svp-given')).find((x) => x !== w.attr('data-svp-want')); w.attr('data-svp-want', o); });
    P('a wrong flame count', ($) => { const w = $('[data-svp-flames]').first(); if (!w.length) return false; w.attr('data-svp-flames', String((Number(w.attr('data-svp-flames')) % 4) + 1)); });
    P('a bird on the wrong side', ($) => { const w = $('[data-svp-from="bort"]').first(); if (!w.length) return false; w.attr('data-svp-from', 'kvar'); });
    P('two pairs straight across', ($) => { const a = $('[data-svp-from]').toArray().map((e) => $(e).attr('data-svp-from')), t = $('[data-svp-to]'); if (!a.length || t.length !== a.length) return false; a.forEach((x, i) => t.eq(i).attr('data-svp-to', x)); });
    P('only the end of the pattern printed', ($) => { const g = $('[data-svp-given]'); if (!g.length) return false; const r = $('[data-svp-pattern], [data-svp-wreath], [data-svp-mat]').first().find('[data-svp-given]'); r.slice(0, r.length - 2).remove(); });
    P('somebody inside the rope', ($) => { const w = $('[data-svp-person]').first(); if (!w.length) return false; w.attr('data-svp-person', $('[data-svp-rope]').attr('data-svp-rope').split(',').slice(0, 2).join(',')); });
    P('a child alone at the fire', ($) => { const w = $('[data-svp-pair] [data-sk-skin]').last(); if (!w.length || !$('[data-svp-fire]').length) return false; w.remove(); });
    P('the thing outside the rope', ($) => { const w = $('[data-svp-inne], [data-svp-at][data-vk-right]').first(); if (!w.length) return false; w.attr('data-svp-at', '20,20'); });
    P('another place at the water', ($) => { const w = $('[data-svp-place^="s:pl"]').first(); if (!w.length) return false; w.attr('data-svp-place', w.attr('data-svp-place') === 's:plis' ? 's:plbat' : 's:plis'); });
    P('the deposit mark gone', ($) => { const w = $('[data-vk-right] text'); if (REG[id].mode !== 'pant') return false; w.remove(); });
    if (REG[id].mode === 'dag') judge(`${T} the day without going home`, F(H, X, { ...M, dag: M.dag.slice(0, -1) }).length > 0);
    if (/data-svp-(glue|put)/.test(H)) judge(`${T} the child of three cuts, or nobody says where`, F(H, X.replace(/En vuxen klipper |Klipp (först|sedan) längs den långa streckade linjen/, 'Klipp ut '), M).length > 0);
    if (/data-svp-glue/.test(H) && !/data-svp-open/.test(H) && REG[id].mode !== 'svamp') judge(`${T} the answer read aloud`, F(H, X.replace(/Här är bilderna: ([^<]*?)\.|Här är ([^<]*? och [^<]*?)\./, (z, a, c) => 'Här är ' + (a ? 'bilderna: ' + a.split(', ').reverse().join(', ') : c.split(/, | och /).reverse().join(', ')) + '.'), M).length > 0);
    if (/^(hallen|rymmer)$/.test(REG[id].mode) && $rows(H) > 1) P('the answer read first', ($) => { $('[data-vk-row]').each((_, e) => { const o = $(e).find('[data-vk-opt]'); if (o.length === 2) o.first().insertAfter(o.last()); }); });
    P('a figure gone', ($) => { const w = $('[data-svp-hang], [data-svp-figure], [data-svp-circle], [data-svp-heart], [data-svp-block], [data-svp-bird], [data-svp-ramp]'); if (!w.length || $('[data-svp-count]').length) return false; w.last().remove(); });
    P('a heap with one more', ($) => { const w = $('[data-svp-pile] [data-svp-spot=""]').first(), t = $('[data-svp-bars]').first().attr('data-svp-thing'); if (!w.length || !t) return false; w.attr('data-svp-spot', t); });
    const facit = (X.match(/>Facit<\/[a-z]+>/) || [''])[0]; if (facit && !/finns inget facit/.test(X) && !/facit/.test(X.slice(X.indexOf(facit) + facit.length)) && (/^(1|2|3)$/.test(lv)) && F(H, X.slice(0, X.indexOf(facit) + facit.length) + X.slice(X.indexOf(facit) + facit.length).replace(/<\/div>/, '</div>'), M).length === 0) {
      const at = X.indexOf(facit) + facit.length, rest = X.slice(at), first = rest.replace(/>([^<]{2,}?)</, (z, a) => '>' + a.replace(/[a-zåäö]{3,}|\d+/gi, 'fel') + '<'); if (!['par', 'krok', 'skylt', 'bana', 'cirkel', 'groda', 'ramp', 'antal', 'odling', 'mos', 'pant', 'instrument', 'hallen', 'rad', 'rymmer', 'skrap'].includes(REG[id].mode) && !(lv === '3' && ['kompis', 'reflex'].includes(REG[id].mode))) judge(`${T} a wrong key`, F(H, X.slice(0, at) + first, M).length > 0);
    }
    if (MUST[REG[id].mode]) judge(`${T} the rule for the adult gone`, F(H, X.replace(new RegExp(MUST[REG[id].mode].source, 'gi'), 'såklart'), M).length > 0);
  }
  /* render */
  let ren = 0, swept = 0;
  if (!args.includes('--no-render')) {
    const puppeteer = require(require.resolve('puppeteer', { paths: [WG] })), { renderInstance } = require(path.join(WG, 'render', 'render-instance.js'));
    const OUT = fs.mkdtempSync(path.join(os.tmpdir(), 'sv-p-pages-')), browser = await puppeteer.launch({ headless: 'new' }), page = await browser.newPage();
    const put = (h, x) => page.evaluate(async (a, b) => { document.querySelector('main.ws-body').innerHTML = a; if (b !== null) document.querySelector('[data-lcs-extra-page] [data-vk-adultpage]').outerHTML = b; await Promise.all([...document.images].map((i) => i.decode().catch(() => 0))); }, h, x);
    try {
      for (const id of IDS) for (const lv of [1, 2, 3]) {
        const t = types[id]; if (!t) continue; const s = withLevelInstruction(resolveStrings(id, 'sv', t), id, lv, 'sv');
        let r; try { r = await renderInstance({ type: t, theme: null, difficulty: lv, locale: 'sv', strings: { title: s.title, instruction: s.instruction, ...(s.printTitle ? { printTitle: s.printTitle } : {}), source: 'locale' }, variant: 1, page, outDir: OUT, baseName: 'x' }); } catch (e) { ok(false, `${id} L${lv} render: ${e.message}`); continue; }
        ren++; const f = [].concat(r.qa.lints || [], r.qa.verify || []); ok(!f.length, `${id} L${lv} render: ${f.slice(0, 3).join(' | ')}`);
        const bad = []; for (let v = 2; v <= SWEEP; v++) { const b = build(t, lv, v); await put(b.bodyHtml, b.extraPages[0].bodyHtml); swept++; for (const x of await t.verify(page)) bad.push(`copy ${v}: ${x}`); } ok(!bad.length, `${id} L${lv} layout: ${bad.slice(0, 3).join(' | ')}`);
        const RP = async (n, fn, re) => { const b = build(t, lv, 1); await put(b.bodyHtml, b.extraPages[0].bodyHtml); const c = await t.verify(page); ok(!c.length, `CONTROL render ${id} is not clean`); await page.evaluate(fn); const g = await t.verify(page); judge('render: ' + n, g.some((x) => re.test(x))); };
        if (!args.includes('--no-poison') && lv === 2) {
          if (id === 'K-885') await RP('a picture of 30 px', () => { const i = document.querySelector('[data-vk-opt] img'); i.style.width = i.style.height = '30px'; }, /30/);
          if (id === 'K-141') { await RP('a cell pushed over the next', () => { const o = document.querySelector('[data-vk-opt]'); o.style.position = 'relative'; o.style.left = '160px'; }, /./); await RP('small print for the adult', () => { document.querySelector('[data-lcs-extra-page] [data-vk-adult]').style.fontSize = '11px'; }, /11 pt/); }
          if (id === 'K-870') await RP('a place smaller than its picture', () => { document.querySelector('[data-svp-slot]').style.width = '150px'; }, /smaller than its picture/);
          if (id === 'K-984') await RP('a ring gone', () => { document.querySelector('[data-svp-count] .vk-dot').remove(); }, /number of rings/);
        }
      }
    } finally { await browser.close(); fs.rmSync(OUT, { recursive: true, force: true }); }
    console.log(`render: ${ren} pages through the print pipeline, ${swept} more copies measured`);
  }
  console.log(`poisons killed: ${kill} of ${pois}`);
  console.log(`${fails.length ? 'FAIL' : 'PASS'}: ${pass} assertions passed, ${fails.length} failed (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  fails.slice(0, Number(process.env.GATE_SHOW || 60)).forEach((x) => console.log('  x ' + x.slice(0, 330)));
  process.exit(fails.length ? 1 : 0);
})();
