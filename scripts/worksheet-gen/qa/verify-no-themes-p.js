#!/usr/bin/env node
/**
 * verify-no-themes-p.js: the gate of batch no-themes-p (the Norwegian theme year of the youngest in the barnehage, 3 to 5 years, Daily
 * Teaching System, 2026-12-23): the 37 native pages of types/_shared/native/no.themes-p.js. Built like verify-fr-units-p.js.
 *
 *   node qa/verify-no-themes-p.js [--seeds=400] [--sweep=8] [--no-render] [--no-poison] [--only=K-768,...]
 *
 *   1  registry  every type loads and prints Norwegian; title used once in the Norwegian strings; three different level instructions of at
 *                most 85 characters; skill sentence 120-170 characters; ages 3-5
 *   2  pages     SEEDS seeds a level, read from the finished page and its page "Til den voksne": every answer is judged again by
 *                the facts written in THIS file (never by the bank); counts are counted on the page; patterns are continued again from
 *                the printed part; the key says what the page says; the text is whole; copies 1-5 differ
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
const { PAGES: REG } = require(path.join(WG, 'types/_shared/native/_no-themes-p-pages.js'));
const args = process.argv.slice(2), opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', 400)), SWEEP = Number(opt('sweep', 8)), ONLY = opt('only', ''), IDS = Object.keys(REG).filter((x) => !ONLY || ONLY.split(',').includes(x));
let pass = 0; const fails = []; const ok = (c, m) => { if (c) pass++; else fails.push(m); return c; };
const build = (t, lv, s) => { const b = t.build({ theme: null, difficulty: lv, locale: 'no' }, { rng: makeRng(instanceSeed({ typeId: t.id, theme: null, difficulty: lv, seedEpoch: 1, variant: s })), variant: s, seedVariant: s }); return b.strings ? { ...b, meta: { ...b.meta, ...(b.strings.title ? { title: b.strings.title } : {}), instruction: b.strings.instruction } } : b; };
const L = (s) => s.split('; ');

/* ---------------------------------------------------------------- the facts, written here a second time */
/** true and false choices: every offered word must stand in exactly one of the two lists */
const TRUE = {
  svamp: L('den voksne; såpe og vann'), reflex: L('barnet med refleksvest; barnet med refleks; refleksvesten; refleksen; refleksbåndet'),
  brand: L('brannbilen; brannslangen; stigen; brannbuksa med støvlene; brannslokkeren'), groda: L('dunkjevler; nøkkerose; flue; steiner'),
  vatten: L('barnet med redningsvest og en voksen; barnet og den voksne, begge med redningsvest; barnet med en voksen'),
};
const FALSE = {
  svamp: L('ekornet; haren; ballen'), reflex: L('barnet med mørke klær; barnet med lyse klær; den blå jakka; T-skjorta; genseren; buksa; vottene; hatten'),
  brand: L('isen; gitaren; tulipanen; fargestiften; bananen; puslespillet'), groda: L('bil; pute; is; sokk; gitar; fargestift'),
  vatten: L('barnet alene med en ball; barnet alene med ei bøtte; barnet alene med en bamse; barnet med redningsvest, men uten voksen; barnet med en voksen, men uten redningsvest; barnet alene; to barn uten voksen'),
};
/** who may go where (Redningsselskapet, Røde Kors: a life jacket on the jetty and in the boat, always an adult within reach) */
const READY = { 's:plbrygga': ['vu', 'vv'], 's:plbat': ['vu', 'vv'], 's:plis': ['wv'] };
/** steps in the order in which they happen; a page may leave steps out, never change them over */
const ORDER = {
  mos: [L('skylle eplene; skjære eplene i biter (en voksen); koke bitene (en voksen); mose'), L('skylle grønnsakene; skjære grønnsakene i biter (en voksen); koke suppa (en voksen); øse suppa opp i ei skål')],
  bak: [L('kjevle ut deigen; stikke ut kaker med form; legge kakene på brettet; steke i ovnen (en voksen); pynte de kalde kakene'), L('bollen er hel; skjære av lokket (en voksen); ha på syltetøy; ha på krem; legge på lokket'), L('bollen er hel; skjære av lokket (en voksen); ha på syltetøy og krem; legge på lokket')],
  svamp: [L('barnet finner en sopp; barnet viser soppen til en voksen; barnet vasker hendene')], skal: [L('epleskrellet; komposten med mark; jorda; planten')],
  hallen: [L('sokkene; vinterdressen; støvlene; vottene')], fjaril: [L('eggene; larven; puppa; sommerfuglen')],
  chant: [L('vi ror ut; ved skjæret er det mange fisker; hver får én fisk; to fisker til den som dro dem opp'), L('vi vasker tøyet; vi skyller tøyet; vi henger opp tøyet; en voksen stryker tøyet')],
};
/** which of two garments must go on first */
const BEFORE = [['sokkene', 'støvlene'], ['vinterdressen', 'vottene'], ['genseren', 'vinterdressen'], ['buksa', 'støvlene'], ['genseren', 'jakka']];
const TRACKS = { 'haren': /to store og to små avtrykk/, 'reven': /små poter på rekke/, 'skjæra': /tre tær fram og én bak/, 'elgen': /store klover, delt i to/, 'støvlene': /såler/ };
const HOLDS = { 'spiseskjea': 0.015, 'ausa': 0.1, 'koppen': 0.25, 'glasset': 0.2, 'bollen': 0.4, 'mugga': 1, 'kasserollen': 1, 'gryta': 4, 'vannkanna': 5, 'bøtta': 10 }; // litres
const BIRDS = { bort: L('låvesvala; trana; gjøken'), kvar: L('kjøttmeisa; blåmeisa; skjæra') };
const FLOWER = { prastkrage: 'prestekrage', smorblomma: 'smørblomst', blaklint: 'kornblomst', klover: 'rødkløver', blad: 'blad' }, FOREST = [['kongle', 'blad', 'stein', 'pinne'], ['kongle', 'kvist', 'stein', 'pinne']];
const DECO = { kula: 'kula', strut: 'kremmerhuset', hjarta: 'hjertet', stjarna: 'stjerna', klocka: 'klokka' };
const COLOUR = { r: 'rød', g: 'gul', b: 'blå', gr: 'grønn', l: 'lilla' }, HEX = { '#E2574C': 'rød', '#F4C542': 'gul', '#4A7BD0': 'blå', '#5FAF5B': 'grønn', '#8E6CC5': 'lilla' };
const shape = (s, hex) => `en ${HEX[hex]} ${{ carre: 'firkant', rond: 'sirkel', triangle: 'trekant' }[s]}`;
const RECIPE = { epler: [2, 6], 'små glass vann': [2, 2], 'lite glass vann': [1, 1], 'teskje kanel': [1, 1], 'gulrøtter': [2, 4], poteter: [2, 4], 'glass vann': [2, 5], buljongterning: [1, 1] }, NUM = ['null', 'én', 'to', 'tre', 'fire', 'fem', 'seks'];
const PLURAL = { eple: 'epler', 'pære': 'pærer', gulrot: 'gulrøtter', gresskar: 'gresskar', potet: 'poteter', 'løk': 'løker', purre: 'purrer' };
/** the rights of the convention that stand under the pictures (articles 12, 19, 24, 28, 31) */
const RIGHTS = L('å leke; å hvile; å bli lyttet til; å få hjelp når man er syk; å lære nye ting; å være trygg');
const AUTUMN = L('sopp; kongle; lønneblad; mose; stein; furukvist; pinne; maurtue; bjørkeblad; rognebær'), SPRING = L('hestehov; blåveis; hvitveis; knopp; maur; fuglekasse; krokus; meitemark; snøklokke; marihøne');
/** what the adult must be told on pages where a child could come to harm */
const MUST = { svamp: /Giftinformasjonen på 22 59 13 00[^¶]*113/, vatten: /når barnet med armen/, matta: /større enn en bordtennisball/, lyktor: /Skriv ut arket i farger[^¶]*batteri, ikke stearinlys/, agg: /Skriv ut arket i farger/, mask: /Skriv ut arket i farger[^¶]*voksen klipper/, krans: /giftig/, reflex: /aldri noen i øynene/, fagelbord: /allergisk mot nøtter/, bana: /en voksen ved siden av/, rymmer: /voksen sitter ved (baljen|vannet) hele tiden/, skal: /Vask hendene/, brasa: /sammen med en voksen som følger med hele tiden[^¶]*15\. april og 15\. september/, advent: /aldri levende lys uten en voksen/, lucia: /lys med batteri/, bak: /voksen (tar seg av ovnen|skjærer av lokket)[^¶]*(allergilista|tåler)/, brand: /Gå ut, og finn en voksen[^¶]*110/, groda: /sammen med en voksen/, mos: /varme gryta/, bingo: /ikke smak|giftige/, ratt: /barnehageloven § 46/, gran: /ikke kan knuse/, fjaril: /la dem sitte/ };
const NOKEY = /^Alle svar er riktige/;
/* ---- the classes of the sister reviews (sv, fr, nl) */
/** another country's words, words of marks, a family told what it is, and the untrue sayings the reviews found */
const NEVER = [[/\bhanda\b|\bpung(en)?\b|\bmamma|\bpappa|\bmor\b|\bfar\b|lærer(en)?\b|\belev|klasse(n|rom)?\b|\bpult|\btavle|\bSFO\b|Kompetansemål|undervisning|\bfasit|\bnisse|smake på deigen|\bleirkrukke|\bgummistrikk|lyser av seg selv i/i, 'a word of the reviews'],
  /* the classes of the Dutch review of 23 December: a child with a knife, home asked in front of the group, things a child can choke on, a cape at the neck, children compared */
  [/\bbarn(a|et)?\b[^.¶]{0,40}\b(skjær(er|e)?|kniv)\b|når de skjærer|gjør vi hjemme|hjemme hos (deg|dere)|\bisbit|\bballong|\bris(en)?\b(?! til pynt)|rundt halsen|\bkappe|(gult|oransje) betyr|(høyest|sterkest|tyngst|raskest|flinkest) av (dere|oss)/i, 'against a rule of the coordinator'],
  /* the classes of the Norwegian review of 23 December: a noun with the wrong article, a ring for everything, the bridge of another part of the country, languages asked in front of the group */
  [/\b(ei|den ene|di) (pinne|stein|boks|kopp)\b|\ben ring (for|til) (alt|hver)|\bbro(a|en)?\b|ser lik(t)? ut|spør i gruppa|stearinlys i (hånda|hendene)/i, 'against the Norwegian review'],
  [/\b(och|inte|jag|är|barnen|hænder|noget|gerne|børn|kindergarten)\b/i, 'a word of a neighbour language'], [/vehicles\/fire_truck|clothing\/snowsuit|around[ %20]*the[ %20]*house\/bathtub/i, 'a picture of the review']];
/** what a line may not say while it is read aloud: the name, or a word that only fits one picture (K-990) */
const TELLS = { 'haren': /\bhare/, 'reven': /\brev|rød/, 'skjæra': /skjær|fugl|svart/, 'elgen': /elg|hjort|gevir|horn/, 'støvlene': /støv|sko\b/ };
const CUP = 0.1;   // the coffee cup of K-885, in litres: 12 rings a row
/** the size of the shapes on paper: 96 px an inch */
const CM = 96 / 2.54;

/* ---------------------------------------------------------------- reading a page */
function read(html, extra) {
  const $ = cheerio.load(`<div id="c">${html}</div><div id="t">${extra}</div>`), root = $('#c [data-dk]');
  const parts = $('#t [data-svk-part]').map((_, e) => ({ label: $(e).children().eq(0).text(), text: $(e).children().eq(1).text() })).get(), part = (re) => (parts.find((p) => re.test(p.label)) || { text: '' }).text, list = (t) => t.split('\n').map((x) => x.replace(/^(\d+\.|–) /, '').trim()).filter(Boolean);
  const rows = root.find('[data-vk-row]').map((_, r) => ({ need: Number($(r).attr('data-vk-need')), opts: $(r).find('[data-vk-opt]').map((__, x) => ({ w: $(x).attr('data-vk-w'), right: $(x).attr('data-vk-right') === '1' })).get() })).get();
  return { $, root, mode: String(root.attr('data-dk') || '').replace('svk-', ''), lv: Number(root.attr('data-vk-level')), rows, parts, say: list(part(/^Les høyt/)), key: list(part(/^Svar/)), teacher: parts.map((x) => x.label + ' ¶ ' + x.text).join(' ¶ '), child: root.text() };
}
const plain = (s) => s.replace(/[\u00a0\u202f]/g, ' ');
/** the shortest unit (≤ 3) that makes the printed part; it must be printed at least twice, so that only one thing can come next */
const unitOf = (given) => { for (let n = 1; n <= 3; n++) if (given.length >= 2 * n && given.every((x, i) => x === given[i % n])) return given.slice(0, n); return null; };
const and = (l) => (l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' og ' + l[l.length - 1]);

const say0 = (meta) => (meta && meta.title) || '';
function faults(html, extra, meta) {
  const p = read(html, extra), f = new Set(), bad = (m) => f.add(m), m = p.mode, $ = p.$, all = p.child + ' ¶ ' + p.teacher, A = (n, sel = '') => p.root.find(`[data-svp-${n}]${sel}`), val = (e, n) => $(e).attr('data-svp-' + n);
  if (!m || !p.lv) bad('no page');
  const hole = all.match(/.{0,20}(undefined|NaN|\[object|null|””|\s,|\.\.(?!\.)|\$\{| {2}\S).{0,10}/); if (hole) bad('the text has a hole: ' + hole[0]);
  if (/::|[.,:;]\s*[,;:]/.test(all)) bad('two stops in a row'); if (/'/.test(all)) bad('a straight apostrophe'); if (/[äöœçàèùâêîûß]/i.test(all)) bad('a letter of another language');
  if (/[\u{1F000}-\u{1FFFF}\u2705\u274C]/u.test(all)) bad('an emoji');
  if (!/^Slik gjør dere/.test((p.parts[0] || {}).label || '') || !p.say.length || !p.key.length || p.parts.some((x) => !x.text.trim())) bad('the page for the adult is not whole');
  if (MUST[m] && !MUST[m].test(plain(p.teacher))) bad('the adult is not told: ' + MUST[m]);
  if (/\b(skriv|skrive)\b/i.test(p.say.join(' '))) bad('the child is asked to write');
  if (/\b(prøver|test|vurdering|vurdere|poeng|karakter|feil)\b/i.test(all)) bad('a word of marks');
  const REGT = say0(meta), say = p.say.map(plain), key = p.key.map(plain), K = key.join(' ¶ ');
  /* the review: nothing Nordic, no false word; every small part with its size; nothing named that is not on the copy */
  for (const [re, why] of NEVER) { const h = (html + ' ' + all + ' ' + ((meta || {}).instruction || '')).match(re); if (h) bad(`${why}: ${h[0]}`); }
  if (m === 'lucia' && /#F9B233/.test(html)) bad('an open flame in a child’s hands');
  const from0 = A('from').map((_, e) => val(e, 'from')).get();
  const talk = plain(p.teacher).split(/Snakk sammen/)[1] || '';
  if (m === 'spar') { say.slice(1).forEach((x, i) => { if (TELLS[from0[i]] && TELLS[from0[i]].test(x)) bad('the line says the answer: ' + x); }); Object.keys(TRACKS).forEach((w) => { if (!from0.includes(w) && new RegExp('\\b' + w + '(?!sporet)').test(talk)) bad('the note names what is not on the copy: ' + w); }); [[/hopper haren/, 'haren'], [/går elgen/, 'elgen']].forEach(([re, w]) => { if (re.test(talk) && !from0.includes(w)) bad('the talk asks for a track that is not on the copy: ' + w); }); }
  if (m === 'skord') { const on = A('count').map((_, c) => val(c, 'thing')).get(); [['gulrot', /gulrot/i], ['potet', /potet/i], ['eple', /epler/i], ['gresskar', /gresskar/i], ['purre', /purre/i]].forEach(([w, re]) => { if (!on.includes(w) && !(w === 'eple' && on.includes('pære')) && re.test(talk)) bad('the note names what is not on the copy: ' + w); }); }
  if (m === 'rymmer' && p.lv === 3) { const v = A('thing').map((_, e) => val(e, 'thing')).get(); if (v.length !== 3 || new Set(v).size !== 3) bad('three vessels'); v.forEach((w) => { if (!HOLDS[w] || HOLDS[w] > 11.5 * CUP) bad(`${w} takes more than the 12 cups of the row`); if (!K.includes(w)) bad('the key does not say how many cups: ' + w); }); if (!/én desiliter/.test(plain(p.teacher))) bad('the size of the cup'); }
  if (m === 'mask') { const e = A('mask'), wide = Number(val(e, 'wide')) / CM, eyes = Number(val(e, 'eyes')) / CM; if (!(wide >= 16 && wide <= 17.9)) bad(`a mask of ${wide.toFixed(1)} cm`); if (!(eyes >= 5.7 && eyes <= 6.3)) bad(`eyes ${eyes.toFixed(1)} cm apart`); }
  if (m === 'gran') { const d = A('down').length; if (p.lv < 3 ? d !== 1 : d < 2) bad(`${d} to cross out on level ${p.lv}`); }
  /* rows to choose from */
  p.rows.forEach((r) => {
    const R = r.opts.filter((o) => o.right).map((o) => o.w), names = r.opts.map((o) => o.w);
    if (R.length !== r.need) bad(`${R.length} right answers, ${r.need} wanted`); if (R.length === names.length) bad('every choice is right'); if (new Set(names).size !== names.length) bad('a choice twice');
    if (TRUE[m]) names.forEach((w) => { const t = TRUE[m].includes(w), n = FALSE[m].includes(w); if (t === n) bad('no fact for: ' + w); else if (t !== R.includes(w)) bad((t ? 'true but not marked: ' : 'marked but false: ') + w); });
    if (['svamp', 'reflex', 'brand', 'groda'].includes(m)) { R.forEach((w) => { if (!K.includes(w)) bad('the key does not name ' + w); }); names.filter((w) => !R.includes(w)).forEach((w) => { if (K.includes(w)) bad('the key names a wrong answer: ' + w); }); }
  });
  /* cut and glue */
  if (A('glue').length) {
    const cards = A('card').map((_, e) => ({ w: val(e, 'card'), n: Number(val(e, 'n')) })).get(), slots = A('slot').length, open = A('open').length > 0, on = cards.filter((c) => c.n > 0).sort((a, b) => a.n - b.n).map((c) => c.w);
    if (new Set(cards.map((c) => c.w)).size !== cards.length) bad('a card twice');
    if (!open) {
      if (cards.length > 2 && on.length === cards.length && cards.every((c, i) => c.n === i + 1)) bad('the cards lie in order already');
      const O = (ORDER[m] || []).find((o) => on.every((w) => o.includes(w))); if (!O) bad('no known order for ' + on); else if (on.some((w, i) => i && O.indexOf(w) <= O.indexOf(on[i - 1]))) bad('the wrong order: ' + on);
      const over = cards.filter((c) => !c.n).map((c) => c.w); if (over.some((w) => m !== 'skal' || w !== 'plastposen')) bad('a card without a place'); if ((m === 'skal' && p.lv === 3) !== (over.length === 1)) bad('the thing that is left over');
      if (m === 'skal' && p.lv === 3 && !/\. Plastposen blir til overs\.$/.test(key[3])) bad('the key does not say what is left over');
      if (slots !== on.length + (/^chant$/.test(m) && p.lv === 3 ? 1 : 0)) bad(`${slots} places for ${on.length} cards`);
      const kk = key.map((x) => x.replace(/\. Plastposen blir til overs\.$/, '').toLowerCase()); on.forEach((w, i) => { if (kk[i] !== w.toLowerCase()) bad(`the key has ${kk[i]} at ${i + 1}, not ${w}`); }); if (kk.length !== on.length) bad('the key is short');
      /* the adult never reads the answer: the pictures are named as they are printed (K-145 tells the safety rule on purpose) */
      if (m !== 'svamp') { const line = (say.find((x) => /^(Dette er bildene:|Her er) /.test(x)) || '').toLowerCase(), at = cards.map((c) => line.indexOf(c.w.replace(/ \(.*\)$/, '').toLowerCase())); if (!line || at.some((x) => x < 0) || at.some((x, i) => i && x < at[i - 1])) bad('the pictures are not named as they are printed'); }
    } else {
      if (slots >= cards.length || slots !== p.lv + 2) bad(`${slots} places for ${cards.length} cards to choose from`); if (!new RegExp(`velger ${['tre', 'fire', 'fem'][p.lv - 1]} kort`).test(plain(p.teacher))) bad('the adult is told another number of cards');
      const s = say.join(' '), at = cards.map((c) => s.indexOf(c.w)); if (at.some((x) => x < 0) || at.some((x, i) => i && x < at[i - 1])) bad('the cards are not read as they are printed');
    }
  }
  if ((A('glue').length || A('put').length) && !(p.lv === 1 ? /voksen klipper ut (de tre )?(bildene|kortene)/ : /Klipp sammen med en voksen, først langs den lange, stiplede streken/).test(plain(p.teacher))) bad('who cuts, and where first');
  /* lines */
  const from = A('from').map((_, e) => val(e, 'from')).get(), to = A('to').map((_, e) => val(e, 'to')).get();
  if (from.length && m !== 'flytt') { if (from.slice().sort().join() !== to.slice().sort().join() || new Set(from).size !== from.length) bad('the two sides do not pair up'); if (from.some((x, i) => x === to[i])) bad('a pair lies straight across'); if (from.length !== { krok: null, lek: 4 }[m] && m !== 'krok' && from.length !== p.lv + 2) bad(from.length + ' lines on level ' + p.lv); }
  /* rings to colour: counted on the page */
  A('count').each((_, c) => { const n = Number(val(c, 'count')), e = $(c), seen = m === 'advent' ? (e.html().match(/#F9B233/g) || []).length : m === 'gran' ? A('hang').length - A('down').length : m === 'skord' && p.lv === 3 ? A('spot', `[data-svp-spot="${val(c, 'thing')}"]`).length : e.find('img, svg').length; if (seen !== n) bad(`${seen} things, ${n} rings wanted (${val(c, 'thing')})`); if (e.find('.vk-dot').length !== Number(val(c, 'of')) || n > Number(val(c, 'of')) || n < 1) bad('too few rings'); });
  if (m === 'skord') { const n = A('count').map((_, c) => val(c, 'count')).get().join(); if (key.map((x) => parseInt(x, 10)).join() !== n) bad(`the key counts ${key.join()}, the page ${n}`); A('count').each((i, c) => { const w = val(c, 'thing'), W = new RegExp(`(^|[^a-zæøå])(${w}|${PLURAL[w]})([^a-zæøå]|$)`); if (!key[i] || !W.test(key[i])) bad('the key names another thing than ' + w); if (!W.test(say[i])) bad('the row is read differently: ' + w); }); }
  /* patterns */
  const pattern = (given, want, k) => { const u = unitOf(given); if (!u || new Set(u).size < 2) return bad('no pattern in the printed part: ' + given); const w = want.map((_, i) => u[(given.length + i) % u.length]); if (w.join() !== want.join()) bad(`the pattern goes on with ${w}, not ${want}`); if (k !== undefined && k !== w.join(', ')) bad(`the key says ${k}, the pattern ${w.join(', ')}`); };

  /* mode by mode */
  if (m === 'krok') { if (from.length !== [2, 3, 4][p.lv - 1] && from.length !== p.lv + 2) bad(from.length + ' marks'); }
  if (m === 'kim') {
    const names = (n, a) => $(A(n)).find(`[data-svp-${a}]`).map((_, e) => val(e, a)).get(), was = names('kim', 'thing'), left = names('kimrest', 'left'), r = p.rows[0], gone = r.opts.filter((o) => o.right).map((o) => o.w);
    if (was.length !== p.lv + 2 || was.length !== Number(A('kim').attr('data-svp-kim'))) bad('the number of toys'); if (left.length !== was.length - gone.length || left.some((w) => !was.includes(w))) bad('the toys that are left'); if (was.filter((w) => !left.includes(w)).sort().join() !== gone.slice().sort().join()) bad('another toy is gone');
    if (r.opts.some((o) => !o.right && was.includes(o.w))) bad('a toy that is still there is offered'); if (key[0] !== and(was.filter((w) => gone.includes(w)))) bad('the key names another toy'); if (!say[0].includes('Se her: ' + and(was) + '.')) bad('the tray is read differently');
    if (!plain(p.teacher).includes(`Først var det ${NUM[was.length]}. Nå er det ${NUM[left.length]} igjen`)) bad('the adult counts differently');
  }
  if (m === 'mos' && p.lv < 3) { A('measure').each((_, e) => { const n = Number(val(e, 'measure')), w = val(e, 'thing'), R = RECIPE[w]; if ($(e).find('.vk-dot').length !== n) bad('the rings are not the recipe'); if (!R || n < R[0] || n > R[1]) bad('no fact for the recipe: ' + n + ' ' + w); if (!say.some((x) => (w === 'teskje kanel' ? /én teskje/ : w === 'lite glass vann' ? /ett lite glass/ : w === 'buljongterning' ? /én terning/ : w === 'epler' && n === 1 ? /ett eple/ : /vann/.test(w) ? new RegExp(NUM[n] + ' ' + (/små/.test(w) ? 'små glass' : 'glass')) : w === 'poteter' ? new RegExp('potetene: ' + NUM[n]) : new RegExp(NUM[n] + ' ' + w)).test(x))) bad('the recipe is read differently: ' + w); }); if (!/voksen [^.]*eneste ved den varme gryta/.test(plain(p.teacher)) || (/suppa/.test(p.teacher) && !/allergilista/.test(p.teacher))) bad('the adult is not told: the hot pan, the allergies'); }
  if (m === 'lyktor') A('pattern').each((i, r) => { const g = $(r).find('[data-svp-given]').map((_, e) => COLOUR[val(e, 'given')]).get(), w = $(r).find('[data-svp-want]').map((_, e) => COLOUR[val(e, 'want')]).get(); pattern(g, w, key[i]); if (!say[i].includes(': ' + g.join(', ') + '.')) bad('the row is read differently'); });
  if (m === 'agg') A('eggrow').each((i, r) => { const b = $(r).find('[data-svp-band]').map((_, e) => val(e, 'band')).get(), n = b.filter((x) => !x).length, c = val(r, 'eggrow').split(',').map((x) => COLOUR[x]), g = b.filter(Boolean).map((x) => HEX[x]); if (n !== Number(val(r, 'blank')) || b.slice(-n).some(Boolean) || g.join() !== c.slice(0, -n).join()) bad('the bands of the egg'); pattern(g, c.slice(-n), key[i]); if (!say[i].toLowerCase().includes(g.join(', ') + '.')) bad('the egg is read differently'); });
  if (m === 'reflex' && p.lv === 1 && p.rows[0].opts.length !== 2) bad('two pictures'); if (m === 'reflex' && p.lv === 3 && A('figure').length !== 1) bad('the child to draw on');
  if (m === 'spar') { key.forEach((k, i) => { const [h, w] = k.split(': '); if (!TRACKS[w] || !TRACKS[w].test(h) || w !== from[i]) bad('wrong track: ' + k); }); if (key.length !== from.length || say.length !== from.length + 1) bad('the key is short'); }
  if (m === 'rymmer' && p.lv < 3) p.rows.forEach((r, i) => { const t = say[i].toLowerCase(), a = r.opts.map((o) => t.indexOf(o.w)); if (a.some((x) => x < 0) || a[0] > a[1]) bad('the two are not read as they are printed'); });
  if (m === 'cirkel' && (A('circle').length !== [1, 2, 4][p.lv - 1] || !NOKEY.test(key[0]))) bad('the number of circles');
  if (m === 'rymmer' && p.lv < 3) p.rows.forEach((r, i) => { const y = r.opts.find((o) => o.right).w, n = r.opts.find((o) => !o.right).w; if (!(HOLDS[y] >= HOLDS[n] * 1.4)) bad(`${y} holds clearly more than ${n}?`); if (key[i] !== y) bad('the key names another vessel'); });
  if (m === 'gran') { const h = A('hang').map((_, e) => val(e, 'hang')).get(), d = A('down').map((_, e) => val(e, 'down')).get(); if (h.length !== p.lv + 2 || new Set(h).size !== h.length || new Set(d).size !== d.length || d.some((x) => !h.includes(x)) || !d.length) bad('the things on the tree'); if (key[0] !== `Kryss over ${and(meta.nede.map((x) => DECO[x]))}. Det henger ${h.length - d.length} igjen på treet.` || meta.nede.slice().sort().join() !== d.slice().sort().join()) bad('the key counts differently'); }
  if (m === 'vatten') {
    if (p.rows.length !== p.lv) bad('the number of places');
    p.root.find('[data-svp-place]').each((i, r) => { const pl = val(r, 'place'), o = (p.lv === 1 ? p.root : $(r)).find('[data-vk-opt]').toArray(); if (!READY[pl]) return bad('no fact for the place ' + pl); o.forEach((e) => { const w = $(e).attr('data-vk-w'), adult = /(med|og) en voksen|og den voksne/.test(w), vest = /med redningsvest/.test(w); if ((adult && (vest || pl === 's:plis')) !== ($(e).attr('data-vk-right') === '1')) bad(`${w} at ${pl}`); }); const w = { 's:plbrygga': 'brygga', 's:plbat': 'båten', 's:plis': 'isen' }[pl]; if (!say[i].includes('Dette er ' + w)) bad('the rows are read in another order'); if (p.lv === 2 && key[i] !== p.rows[i].opts.find((x) => x.right).w) bad('the key of row ' + (i + 1)); });
    if (p.lv === 1 && !/voks/.test(key[0]) || p.lv === 3 && key[0] !== 'på brygga og i båten: redningsvest og en voksen; på isen: sammen med en voksen') bad('the key');
  }
  if (m === 'krans') A('wreath').each((i, r) => { const l = $(r).find('[data-svp-given], [data-svp-want]').map((_, e) => ({ w: val(e, 'given') || val(e, 'want'), gap: !val(e, 'given') })).get(), fit = [2, 3].filter((n) => l.length % n === 0).flatMap((n) => { const u = Array.from({ length: n }, (_, k) => { const s = [...new Set(l.filter((x, j) => j % n === k && !x.gap).map((x) => x.w))]; return s.length === 1 ? s[0] : null; }); return u.every(Boolean) ? [u] : []; }); if (fit.length !== 1) return bad(`${fit.length} patterns fit the wreath`); const w = l.map((x, j) => ({ ...x, t: fit[0][j % fit[0].length] })); if (w.some((x) => x.t !== x.w)) bad('a gap holds another flower'); if (w.filter((x) => x.gap).map((x) => FLOWER[x.t]).join(', ') !== key[i]) bad('the key names other flowers'); if (l.slice(0, 2 * fit[0].length).some((x) => x.gap)) bad('fewer than two whole units before the first gap'); if (!say[i].includes(l.slice(0, l.findIndex((x) => x.gap)).map((x) => FLOWER[x.w]).join(', ') + ' …')) bad('the wreath is read differently'); });
  if (m === 'fagelbord') { const n = p.rows[0].opts.map((o) => Number(o.w)), t = p.root.find('[data-vk-opt]').map((_, e) => $(e).find('[data-svp-bird]').length).get(); if (n.join() !== t.join()) bad(`${t} birds, ${n} said`); if (p.rows[0].opts.findIndex((o) => o.right) !== n.indexOf(Math.max(...n)) || n.filter((x) => x === Math.max(...n)).length > 1) bad('not the most birds'); if (!key[0].includes(`${Math.max(...n)} fugler`)) bad('the key counts differently'); }
  if (m === 'matta') { const FO = FOREST[/snøen/.test((meta || {}).title || p.teacher) ? 1 : 0]; const c = A('mat').children().toArray().map((e) => ({ g: val(e, 'given'), w: val(e, 'want') })), rows = p.lv === 1 ? [c.slice(0, 5), c.slice(5, 10), c.slice(10)] : [c]; if (c.length !== (p.lv === 1 ? 15 : 12)) bad('the number of boxes'); rows.forEach((r, i) => { const g = r.filter((x) => x.g).map((x) => FO[x.g]); pattern(g, r.filter((x) => x.w).map((x) => FO[x.w]), key[i]); if (g.some((x) => !x)) bad('no name for a treasure'); if (!say[i].includes(': ' + g.join(', ') + '.')) bad('the mat is read differently'); }); }
  if (m === 'mask') { const d = A('deco').map((_, e) => val(e, 'deco')).get(), l = d.filter((x) => /^l:/.test(x)).map((x) => x.split(':')), r = d.filter((x) => /^r:/.test(x)).map((x) => x.split(':')), w = l.map((x) => shape(x[1], x[2])); if (l.length !== [3, 4, 4][p.lv - 1]) bad('the number of shapes'); if (key[0] !== `Til høyre: ${w.join(', ')}, like høyt oppe som til venstre.`) bad('the key names other shapes'); if (!say[0].includes(': ' + w.join(', ') + '.')) bad('the mask is read differently'); if (p.lv === 1 ? r.map((x) => x[1]).join() !== l.map((x) => x[1]).join() || r.some((x) => x[2] !== 'blanc') : r.length) bad('the other half'); }
  if (m === 'tarning') {
    if (meta.bevegelser) A('move').each((i, e) => { const n = Number(val(e, 'move')), d = Number($(e).find('[data-svp-die]').attr('data-svp-die')), w = val(e, 'thing'); if (d !== n) bad('the die shows another number'); if (p.lv < 3 && ($(e).find('[data-svp-die]').find('circle').length !== n || $(e).find('.vk-dot').length < n)) bad('the dots of the die'); if (p.lv < 3 && key[i] !== `${w} ${n} ${n === 1 ? 'gang' : 'ganger'}`) bad('the key counts differently'); if (!say[i].includes(w)) bad('the row is read differently'); });
    else { const R = A('rhythm').map((_, e) => val(e, 'rhythm')).get(); if (new Set(R).size !== R.length || R.length !== [2, 3, 2][p.lv - 1]) bad('the number of rhythms'); A('rhythm').each((i, e) => { const b = $(e).find('[data-svp-beat]').map((_, x) => val(x, 'beat')).get(); if (b.map((x) => x[0]).join('') !== R[i] || b.length !== 4) bad('the rhythm is drawn differently'); if (!say[i].toLowerCase().startsWith(b.join(', ') + '.')) bad('the rhythm is read differently'); }); }
  }
  if (m === 'flytt') { const l = A('from').map((_, e) => ({ w: val(e, 'thing'), t: val(e, 'from') })).get(); l.forEach((x) => { if (!BIRDS[x.t] || !BIRDS[x.t].includes(x.w)) bad(`${x.w} – ${x.t}`); const k = key.find((y) => y.startsWith(x.t === 'bort' ? 'Til sola' : 'Til fuglebrettet')); if (!k || !k.includes(x.w)) bad('the key does not name ' + x.w); }); if (l.length !== (p.lv === 1 ? 4 : 6) || l.filter((x) => x.t === 'bort').length !== l.length / 2) bad('the number of birds'); if (to.join() !== 'bort,kvar') bad('the two places'); }
  if (m === 'bygg') {
    const b = meta.bygg.split(' ').map((x) => x.match(/^([kltb])([\d.]+?)(\d)(gr|[rbgl])$/)).map((q) => q && { t: q[1], x: Number(q[2]), y: Number(q[3]), w: 'lb'.includes(q[1]) ? 2 : 1 }); if (b.some((x) => !x)) bad('a block that cannot be read'); else {
      if (b.length !== A('block').length || b.length !== Number(A('build').attr('data-svp-build')) || A('need').find('svg').length !== b.length) bad('the number of blocks');
      [['k', 'firkante(?:t|de) kloss'], ['l', 'lange? kloss'], ['t', 'takkloss'], ['b', 'brukloss']].forEach(([t, w]) => { const n = b.filter((q) => q.t === t).length, k = Number((key[0].match(new RegExp(`(\\d+) ${w}`)) || [0, 0])[1]); if (n !== k) bad(`${n} ${w}, the key says ${k}`); });
      b.forEach((q) => { if (b.some((z) => z !== q && z.y === q.y && z.x < q.x + q.w && q.x < z.x + z.w)) bad('two blocks in one place'); if (q.y > 0) { const under = b.filter((z) => z.y === q.y - 1 && z.t !== 't' && z.x < q.x + q.w && q.x < z.x + z.w), mid = q.x + q.w / 2; if (!under.length || Math.min(...under.map((z) => z.x)) > mid || Math.max(...under.map((z) => z.x + z.w)) < mid) bad('a block that would fall'); } });
      if ((p.lv === 1 && b.length !== 3) || (p.lv === 2 && (b.length < 4 || b.length > 5)) || (p.lv === 3 && (b.length < 6 || !b.some((q) => q.t === 'b')))) bad('the blocks of level ' + p.lv); }
  }
  if (m === 'antal' && (A('figure').length !== [10, 15, 20][p.lv - 1] || A('figure').length !== Number(A('figures').attr('data-svp-figures')))) bad('the number of figures');
  if (m === 'bingo') { const o = meta.tid === 'høst', S = o ? AUTUMN : SPRING, w = meta.ting; if (w.length !== [4, 6, 9][p.lv - 1] || new Set(w).size !== w.length || w.some((x) => !S.includes(x))) bad('a thing of another season: ' + w); if (!say.join(' ').includes('Se etter: ' + and(w) + '.')) bad('the things are read differently'); [['rognebær', /rognebær/i], ['fuglekasse', /fuglekass/i], ['maurtue', /maurtu/i]].forEach(([x, re]) => { if (re.test(talk) !== w.includes(x)) bad('the note and the copy: ' + x); }); if (w.includes('sopp') !== /Soppen/.test(p.teacher)) bad('the rule of the mushroom'); }
  if (m === 'ratt') { const w = meta.bilder; if (w.some((x) => !RIGHTS.includes(x)) || new Set(w).size !== w.length || w.length !== [4, 6, 4][p.lv - 1]) bad('the rights'); if (!say[0].includes(': ' + and(w) + '.')) bad('the rights are read differently'); if (p.lv < 3 && A('heart').length !== w.length) bad('a heart for every picture'); }
  if (m === 'advent') { const N = meta.antall; if (new Set(N).size !== 3) bad('three rows'); if (p.lv === 1) { if (key.join() !== N.map((n) => `${n} lys`).join() || N.some((n) => n < 1 || n > 4)) bad('the key counts differently'); } else { const F = A('flames').map((_, e) => Number(val(e, 'flames'))).get(), add = p.lv === 3 ? 1 : 0; if (F.join() !== N.map((n) => n + add).join() || F.some((n) => n < 1 || n > 4) || key.join() !== F.map((n) => `${n} ${n === 1 ? 'flamme' : 'flammer'}`).join()) bad('the key counts differently'); if (p.lv === 2) A('flames').each((i, e) => { if ($(e).find('span').length !== F[i]) bad('the dots'); }); } }
  if (m === 'lucia') { A('count').each((i, c) => { const n = Number(val(c, 'count')), w = val(c, 'thing'); if (key[i] !== `${n} ${w === 'lys' ? 'lys' : n === 1 ? 'stjerne' : 'stjerner'}`) bad('the key counts differently'); if (!say[i].includes(`Hvor mange ${w} ser du`)) bad('the row is read differently'); }); }
  if (m === 'par') { if (from.some((x) => !x)) bad('a pair without a mark'); const colours = from.map((x) => x.slice(0, 7)); if (p.lv > 1 && new Set(colours).size === colours.length) bad('no two pairs of one colour'); if (new Set(from.map((x) => x.slice(7))).size !== from.length && p.lv < 3) bad('two pairs with one pattern'); if (!plain(p.teacher).includes(meta.slag.slice(0, 4))) bad('the pairs are called something else'); }
  if (m === 'hallen' && p.lv === 1) p.rows.forEach((r, i) => { const y = r.opts.find((o) => o.right).w, n = r.opts.find((o) => !o.right).w, t = say[i].toLowerCase(), at = r.opts.map((o) => t.indexOf(o.w)); if (!BEFORE.some(([x, z]) => x === y && z === n)) bad(`${y} before ${n}`); if (key[i] !== y) bad('the key names another garment'); if (at.some((x) => x < 0) || at[0] > at[1]) bad('the two are not read as they are printed'); });
  if (m === 'groda' && p.lv === 1 && A('put').children().length !== 3) bad('three pictures for the pond');
  if (m === 'flagga') { const F = A('flagga').map((_, e) => val(e, 'flagga')).get(), own = A('own').length; if (F.length !== (p.lv === 3 ? 2 : 1) || own !== [1, 2, 1][p.lv - 1] || F[0] !== meta.flagg) bad('the flags'); F.forEach((x, i) => { const k = key[i] || ''; if (x === 'no' ? !/^Norges flagg: rødt, med blått kors og hvit kant/.test(k) : !/^Det samiske flagget: rødt, grønt, gult og blått fra venstre mot høyre/.test(k)) bad('the key of the flag ' + x); }); if (F[0] === 'no' ? !/17\. mai/.test(p.teacher) : !/6\. februar/.test(p.teacher)) bad('the day of the flag'); }
  if (m === 'skylt') { if (p.lv === 1) p.rows.forEach((r, i) => { const y = r.opts.find((o) => o.right).w; if (say[i] !== `Her bor ${y}. Hvilket skilt passer?` || key[i] !== 'skiltet med ' + y) bad('the sign of row ' + (i + 1)); }); if (p.lv === 2 && A('thing').map((_, e) => val(e, 'thing')).get().join() !== meta.plasser.join()) bad('the places'); if (p.lv === 3 && p.root.find('.vk-draw').length !== 4) bad('four signs to draw'); }
  if (m === 'brasa') { if (A('fire').length !== 1) bad('no fire'); if (p.lv === 2) { const y = p.rows[0].opts.find((o) => o.right); p.root.find('[data-vk-opt]').each((_, e) => { const [x, z] = val(e, 'at').split(',').map(Number), inside = ((x - 337) / 268) ** 2 + ((z - 390) / 158) ** 2 < 1; if (inside !== ($(e).attr('data-vk-right') === '1')) bad('inside or outside the rope: ' + $(e).attr('data-vk-w')); }); if (key[0] !== y.w) bad('the key names another thing'); } if (p.lv === 3 && !key[0].toLowerCase().includes(meta.inne)) bad('the key names another thing'); }
  return { f: [...f], p };
}

(async () => {
  const t0 = Date.now(), types = {}, no = require(path.join(WG, 'i18n/strings.no.json')), titles = {};
  for (const x of Object.values(no)) if (x && x.title) titles[plain(x.title)] = (titles[plain(x.title)] || 0) + 1;
  for (const id of IDS) {
    let t; try { t = loadType(id); } catch (e) { ok(false, `${id} does not load: ${e.message}`); continue; } types[id] = t;
    const S = resolveStrings(id, 'no', t), ins = [1, 2, 3].map((l) => withLevelInstruction(S, id, l, 'no').instruction), sk = t.skillSentence && t.skillSentence.no;
    ok(plain(S.title) === REG[id].title && S.title.length <= 70, `${id} title: ${S.title}`); ok(titles[REG[id].title] === 1, `${id} title used ${titles[REG[id].title]} times`);
    /* every ring to colour and every empty box to draw in is named by the instruction the page really prints */
    const unnamed = (html, line) => (/class="vk-dot"/.test(html) && !/\bring(en|er|ene)?\b/i.test(line)) || (/data-svp-die="0"/.test(html) && !/tegn prikkene/i.test(line)) || (id === 'K-088' && /data-svp-own="1"/.test(html) && !/rutene/i.test(line));
    for (const lv of [1, 2, 3]) for (let v = 1; v <= 15; v++) { const b = build(t, lv, v), line = (b.meta || {}).instruction || ins[lv - 1]; ok(!unnamed(b.bodyHtml, line), `${id} level ${lv} copy ${v}: a ring or box the instruction does not name: ${line}`); if (id === 'K-088' && v < 3) ok(unnamed(b.bodyHtml, 'Se, tell og gjør som på bildet.') === (v === 1 || lv === 3), `POISON ${id} ${lv}/${v}: a page with unnamed rings passed`); }
    ok(new Set(ins).size === 3 && plain(ins.join()) === plain(REG[id].lv.join()), `${id} level instructions`); ok(ins.every((x) => x.length <= 85), `${id} an instruction of ${Math.max(...ins.map((x) => x.length))} characters`); ok(sk && sk.full.length >= 120 && sk.full.length <= 170, `${id} skill sentence ${sk && sk.full.length}`);
    ok((t.ageRangeByLocale || {}).no === '3-5', `${id} ages ${(t.ageRangeByLocale || {}).no}`);
  }
  /* one title on both papers: the sheet’s own, then in brackets what the copy is about */
  const oneTitle = (id, b) => { const a = plain(b.extraPages[0].title).replace('Til den voksne: ', ''), t = REG[id].title; return a === t || (a.startsWith(t + ' (') && a.endsWith(')') && !a.includes('(' + t)); };
  for (const id of Object.keys(types)) for (const lv of [1, 2, 3]) for (let v = 1; v <= 15; v++) { const b = build(types[id], lv, v); ok(oneTitle(id, b), `${id} level ${lv} copy ${v}: the adult’s page is called ${b.extraPages[0].title}`); if (v === 1) ok(!oneTitle(id, { extraPages: [{ title: 'Til den voksne: Skogsbingoen vår' }] }), `POISON ${id} ${lv}: another title passed`); }
  /* pages and tells */
  let pages = 0; const clean = {};
  for (const id of IDS) for (const lv of [1, 2, 3]) {
    if (!types[id]) continue;
    const seen = {}, pos = {}, sigs = [], places = []; let mode;
    for (let s = 1; s <= SEEDS; s++) {
      let b; try { b = build(types[id], lv, s); } catch (e) { seen['throws: ' + e.message] = s; continue; }
      pages++; let r; try { r = faults(b.bodyHtml, b.extraPages[0].bodyHtml, b.meta); } catch (e) { seen['cannot be judged: ' + e.message] = s; continue; } mode = r.p.mode; r.f.forEach((x) => { seen[x] = seen[x] || s; }); if (s <= 2) clean[`${id}|${lv}|${s}`] = b;
      if (s <= 5) sigs.push(b.bodyHtml.replace(/<image[^>]*>/g, '') + r.p.teacher); places.push(r.p.rows.map((q) => q.opts.map((o, i) => (o.right ? i : '')).join('')).join());
      r.p.rows.filter((q) => q.need === 1).forEach((q) => { const k = q.opts.length; (pos[k] = pos[k] || Array(k).fill(0))[q.opts.findIndex((o) => o.right)]++; });
    }
    const T = `${id} ${mode} L${lv}`;
    ok(!Object.keys(seen).length, `${T}: ${Object.entries(seen).slice(0, 4).map(([m, s]) => `${m} (seed ${s})`).join(' | ')}`);
    ok(new Set(sigs).size === Math.min(5, SEEDS) || ['cirkel'].includes(mode), `${T}: copies 1 to 5 repeat`);
    if (places[0] && places[0].replace(/,/g, '')) ok(places[0] !== places[1] || places[2] !== places[3], `${T}: a pair of copies has the answers in the same places`);
    if (mode !== 'brasa') for (const [k, a] of Object.entries(pos)) { /* the bonfire is a scene: the thing inside the rope lies in the middle, it is no list of answers */ const n = a.reduce((x, y) => x + y, 0); if (n >= 300) ok(a.every((x) => x / n > 0.55 / k && x / n < 1.45 / k), `${T} places ${a.map((x) => (x / n).toFixed(2))}`); }
  }
  console.log(`pages: ${pages} built and read (${SEEDS} seeds a level)`);
  /* poisons on the page side */
  let kill = 0, pois = 0; const judge = (n, hit) => { pois++; if (hit) kill++; ok(hit, `POISON ${n} survived`); }, F = (h, x, m) => { try { return faults(h, x, m).f; } catch (e) { return [e.message]; } };
  if (!args.includes('--no-poison')) for (const [k, b] of Object.entries(clean)) {
    const [id, lv, s] = k.split('|'), H = b.bodyHtml, X = b.extraPages[0].bodyHtml, M = b.meta, mode = M.mode, T = `${id} ${mode} L${lv} copy ${s}`, dom = (fn) => { const $ = cheerio.load(H, null, false); return fn($) === false ? null : $.html(); }, P = (n, fn) => { const h = dom(fn); if (h) judge(`${T} ${n}`, F(h, X, M).length > 0); };
    if (!ok(!F(H, X, M).length, `CONTROL ${T} is not clean`)) continue;
    judge(`${T} a hole in the adult's text`, F(H, X.replace('</div></div>', ' undefined</div></div>'), M).length > 0);
    judge(`${T} a straight apostrophe`, F(H, X.replace('</div></div>', " bilde's</div></div>"), M).length > 0);
    P('the right answer taken away', ($) => { const o = $('[data-vk-right]'); if (!o.length) return false; o.first().removeAttr('data-vk-right'); });
    P('another answer marked', ($) => { const o = $('[data-vk-right]').first(), n = o.closest('[data-vk-row]').find('[data-vk-opt]').filter((_, e) => !$(e).attr('data-vk-right')).first(); if (!o.length || !n.length) return false; o.removeAttr('data-vk-right'); n.attr('data-vk-right', '1'); });
    P('two steps changed over', ($) => { const a = $('[data-svp-n="1"]'), c = $('[data-svp-n="2"]'); if (!a.length || $('[data-svp-open]').length) return false; a.attr('data-svp-n', '2'); c.attr('data-svp-n', '1'); });
    P('a place to glue taken away', ($) => { const a = $('[data-svp-slot]'); if (!a.length) return false; a.last().remove(); });
    P('a partner taken away', ($) => { const a = $('[data-svp-lines] [data-svp-to]'); if (!a.length) return false; a.last().remove(); });
    P('one thing fewer to count', ($) => { const c = $('[data-svp-count]').first(); if (!c.length) return false; const w = $(`[data-svp-spot="${c.attr('data-svp-thing')}"]`), h = $('[data-svp-hang]'); if (w.length) w.last().attr('data-svp-spot', ''); else if (h.length) h.last().remove(); else c.find('img, svg').last().remove(); });
    P('a missing ring', ($) => { const c = $('[data-svp-count] .vk-dot, [data-svp-measure] .vk-dot'); if (!c.length) return false; c.last().remove(); });
    P('the pattern broken', ($) => { const g = $('[data-svp-given]'); if (!g.length) return false; const o = g.toArray().map((e) => $(e).attr('data-svp-given')), i = g.length > 2 ? 2 : 1; g.eq(i).attr('data-svp-given', o.find((x) => x !== o[i])); });
    P('a wrong thing in the gap', ($) => { const w = $('[data-svp-want]').first(); if (!w.length) return false; w.attr('data-svp-want', $('[data-svp-given]').toArray().map((e) => $(e).attr('data-svp-given')).find((x) => x !== w.attr('data-svp-want'))); });
    P('a band of another colour', ($) => { const w = $('[data-svp-band]').first(); if (!w.length) return false; w.attr('data-svp-band', w.attr('data-svp-band') === '#5FAF5B' ? '#4A7BD0' : '#5FAF5B'); });
    P('a bird on the wrong side', ($) => { const w = $('[data-svp-from="bort"]').first(); if (!w.length) return false; w.attr('data-svp-from', 'kvar'); });
    P('two pairs straight across', ($) => { const a = $('[data-svp-from]').toArray().map((e) => $(e).attr('data-svp-from')), t = $('[data-svp-to]'); if (!a.length || t.length !== a.length) return false; a.forEach((x, i) => t.eq(i).attr('data-svp-to', x)); });
    P('only the end of the pattern printed', ($) => { const r = $('[data-svp-pattern], [data-svp-wreath], [data-svp-mat]').first().find('[data-svp-given]'); if (!r.length) return false; r.slice(0, r.length - 2).remove(); });
    P('another place at the water', ($) => { const w = $('[data-svp-place]').first(); if (mode !== 'vatten') return false; w.attr('data-svp-place', w.attr('data-svp-place') === 's:plbat' ? 's:plis' : 's:plbat'); });
    P('a toy comes back', ($) => { const w = $('[data-svp-left]').first(); if (!w.length) return false; w.attr('data-svp-left', $('[data-vk-right]').first().attr('data-vk-w')); });
    P('the die shows one more', ($) => { const w = $('[data-svp-die]').first(); if (!w.length || lv === '3') return false; w.attr('data-svp-die', String(Number(w.attr('data-svp-die')) + 1)); });
    P('a beat changed', ($) => { const w = $('[data-svp-beat]').first(); if (!w.length) return false; w.attr('data-svp-beat', w.attr('data-svp-beat') === 'klap' ? 'stamp' : 'klap'); });
    P('a shape of another colour', ($) => { const w = $('[data-svp-deco^="l:"]').first(); if (!w.length) return false; w.attr('data-svp-deco', w.attr('data-svp-deco').replace(/#\w+/, (c) => (c === '#F4C542' ? '#4A7BD0' : '#F4C542'))); });
    P('a figure gone', ($) => { const w = $('[data-svp-hang], [data-svp-figure], [data-svp-circle], [data-svp-heart], [data-svp-block], [data-svp-bird]'); if (!w.length) return false; w.last().remove(); });
    P('the answer read first', ($) => { if (!/^(rymmer)$/.test(mode)) return false; const r = $('[data-vk-row]'); if (!r.length) return false; r.each((_, e) => { const o = $(e).find('[data-vk-opt]'); o.first().insertAfter(o.last()); }); });
    P('the cards turned round', ($) => { const c = $('[data-svp-card]'); if (!c.length || mode === 'svamp') return false; const w = c.toArray().map((e) => [$(e).attr('data-svp-card'), $(e).attr('data-svp-n')]).reverse(); c.each((i, e) => { $(e).attr('data-svp-card', w[i][0]); if (w[i][1] !== undefined) $(e).attr('data-svp-n', w[i][1]); }); });
    /* one poison for each class of the review */
    const Q = (n, h, x, m = M) => { if (h === H && x === X && m === M) return judge(`${T} ${n}: nothing was spoiled`, false); judge(`${T} ${n}`, F(h, x, m).length > 0); };
    if (s === '1') { ['med mamma', 'læreren', 'klassen', 'en test', 'poeng', 'i handa', 'barnen', 'barna skjærer epler', 'barnet får en kniv', 'hva gjør vi hjemme', 'ta en isbit', 'en ballong', 'knyt den rundt halsen', 'hvem er høyest av dere', 'legg ei pinne der', 'ei stein', 'fargelegg en ring for alt', 'under broa', 'spør i gruppa hvem som kan det'].forEach((w) => Q('a word of the reviews: ' + w, H, X.replace(/>Slik gjør dere/, `>Slik gjør dere, ${w}`))); }
    if (mode === 'lucia') Q('a flame in the hands', H.replace('</svg>', '<path d="M0,0" fill="#F9B233"/></svg>'), X);
    if (mode === 'spar') { Q('the line says who it was', H, X.replace(/To store og to små avtrykk|Små poter på rekke|Tre tær fram og én bak|Store klover, delt i to|Såler med striper/g, (q) => q + ' av haren, reven, skjæra, elgen eller støvlene')); const no = Object.keys(TRACKS).find((w) => !H.includes(`data-svp-from="${w}"`)); if (no) Q('the note names another animal', H, X.replace(/Er det ikke snø/, `Se på ${no}. Er det ikke snø`)); }
    if (mode === 'skord' && lv < 3) { const no = ['gresskar', 'purre', 'gulrot', 'potet'].find((w) => !H.includes(`data-svp-thing="${w}"`)); Q('the note names another vegetable', H, X.replace(/(Tell også ekte)/, `Og ${no}? $1`)); }
    if (mode === 'rymmer' && lv === '3') Q('a bucket with 12 rings', H.replace(/data-svp-thing="[^"]*"/, 'data-svp-thing="bøtta"'), X);
    if (mode === 'mask') { Q('a mask of 15 cm', H.replace(/data-svp-wide="\d+"/, 'data-svp-wide="567"'), X); Q('eyes 7 cm apart', H.replace(/data-svp-eyes="\d+"/, 'data-svp-eyes="265"'), X); }
    if (mode === 'gran') P('another number to cross out', ($) => { const d = $('[data-svp-down]'); if (lv === '3') d.slice(1).remove(); else d.first().after('<div data-svp-down="' + $('[data-svp-hang]').toArray().map((e) => $(e).attr('data-svp-hang')).find((x) => x !== d.first().attr('data-svp-down')) + '"></div>'); });
    if (/data-svp-glue|data-svp-put/.test(H)) judge(`${T} nobody says who cuts`, F(H, X.replace(/voksen klipper|Klipp sammen med en voksen, først/g, 'Klippe'), M).length > 0);
    const at = X.search(/>Svar/); if (at > 0 && !/Alle svar er riktige|Alt barnet finner|Alle valg er riktige|Like mange prikker|Like mange fargelagte|Alle ringene er|klapper og tramper i takt|samme bildet|Det kommer an på|Alle rekkefølger|Alle tre hører|Slik kan det bli|Barnet gjør det|Barnet tegner noe|Skiltet er bra|De to i et par|Barnet synes best|Streken går|Barnet og den voksne|I hver|Når alle/.test(X)) { const a = X.slice(at + 4), first = a.replace(/>([^<]{2,}?)</, (z, t) => (/[a-zæøå]/.test(t) ? '>' + t.replace(/[a-zæøåé]{3,}|\d+/gi, 'zut') + '<' : z)); if (first !== a) judge(`${T} a wrong key`, F(H, X.slice(0, at + 4) + first, M).length > 0); }
    if (MUST[mode]) judge(`${T} the rule for the adult gone`, F(H, X.replace(/voksen|11[03]|bordtennisball|i farger|giftig|aldri|allergisk|batteri|hendene|knuse|smak|§ 46|sitte|varme gryta|armen/g, 'zut'), M).length > 0);
  }
  /* render */
  let ren = 0, swept = 0;
  if (!args.includes('--no-render')) {
    const puppeteer = require(require.resolve('puppeteer', { paths: [WG] })), { renderInstance } = require(path.join(WG, 'render', 'render-instance.js'));
    const OUT = fs.mkdtempSync(path.join(os.tmpdir(), 'no-themes-p-')), browser = await puppeteer.launch({ headless: 'new' }), page = await browser.newPage();
    const put = (h, x) => page.evaluate(async (a, b) => { document.querySelector('main.ws-body').innerHTML = a; if (b !== null) document.querySelector('[data-lcs-extra-page] [data-vk-adultpage]').outerHTML = b; await Promise.all([...document.images].map((i) => i.decode().catch(() => 0))); }, h, x);
    try {
      for (const id of IDS) for (const lv of [1, 2, 3]) {
        const t = types[id]; if (!t) continue; const s = withLevelInstruction(resolveStrings(id, 'no', t), id, lv, 'no');
        let r; try { r = await renderInstance({ type: t, theme: null, difficulty: lv, locale: 'no', strings: { title: s.title, instruction: s.instruction, ...(s.printTitle ? { printTitle: s.printTitle } : {}), source: 'locale' }, variant: 1, page, outDir: OUT, baseName: 'x' }); } catch (e) { ok(false, `${id} L${lv} render: ${e.message}`); continue; }
        ren++; const f = [].concat(r.qa.lints || [], r.qa.verify || []); ok(!f.length, `${id} L${lv} render: ${f.slice(0, 3).join(' | ')}`);
        const bad = []; for (let v = 2; v <= SWEEP; v++) { const b = build(t, lv, v); await put(b.bodyHtml, b.extraPages[0].bodyHtml); swept++; for (const x of await t.verify(page)) bad.push(`copy ${v}: ${x}`); } ok(!bad.length, `${id} L${lv} layout: ${bad.slice(0, 3).join(' | ')}`);
        const RP = async (n, fn, re) => { const b = build(t, lv, 1); await put(b.bodyHtml, b.extraPages[0].bodyHtml); const c = await t.verify(page); ok(!c.length, `CONTROL render ${id} is not clean`); await page.evaluate(fn); const g = await t.verify(page); judge('render: ' + n, g.some((x) => re.test(x))); };
        if (!args.includes('--no-poison') && lv === 2) {
          if (id === 'K-885') await RP('a picture of 30 px', () => { const i = document.querySelector('[data-vk-opt] img'); i.style.width = i.style.height = '30px'; }, /30/);
          if (id === 'K-997') { await RP('a cell pushed over the next', () => { const o = document.querySelector('[data-vk-opt]'); o.style.position = 'relative'; o.style.left = '160px'; }, /./); await RP('small print for the adult', () => { document.querySelector('[data-lcs-extra-page] [data-vk-adult]').style.fontSize = '11px'; }, /11 pt/); }
          if (id === 'K-151') await RP('a place smaller than its picture', () => { document.querySelector('[data-svp-slot]').style.width = '150px'; }, /smaller than its picture/);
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
