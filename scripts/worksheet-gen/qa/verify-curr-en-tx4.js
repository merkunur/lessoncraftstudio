/**
 * verify-curr-en-tx4.js — the gate of the English Texas batch TX4 (reading, writing, speaking and listening TEKS:
 * K-830 … K-848, G1-880 … G1-894, G2-865 … G2-880, G3-930 … G3-948; factory types/_shared/curr-en-tx4.js, banks
 * data/curr-en/tx4-*.js; 2026-12-15).
 *
 *   node qa/verify-curr-en-tx4.js              registry, bank, 400 seeds a level, tells, level rise, render + layout sweep, poisons
 *   node qa/verify-curr-en-tx4.js --quick      40 seeds, a sweep of 8
 *   node qa/verify-curr-en-tx4.js --poison     the poisons alone, each against its clean control
 *   --only=K-830,G3-930   --no-render   --no-poison   --seeds=N   --sweep=N
 *
 * What it holds that the factory does not: its OWN answer to every computed question, worked out from what the page
 * prints — the words of a spoken sentence counted, the sounds of a word, the marks a row of directions asks for, where a
 * walk on the town map ends and what it passes (the map read from the printed blocks), ABC order to the third letter,
 * which letter page of the picture dictionary a word is on, the misspelled word of a sentence; its own tables of
 * contractions and abbreviations, homophone sets, silent letters and syllable splits, against which those keys are
 * checked; and, for every question about a text, that the words that answer it are printed in the text on the same page.
 * Everything else is wired against the bank: the key is the right option, and the right option is the bank's.
 */
'use strict';
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const WG = path.join(__dirname, '..');
const cheerio = require(require.resolve('cheerio', { paths: [WG] }));
const { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js'));
const { loadType } = require(path.join(WG, 'lib', 'load-types.js'));
const { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));
const resolve = require(path.join(WG, 'image-cache', 'resolve.js'));
const F = require(path.join(WG, 'types', '_shared', 'curr-en-tx4.js'));

const args = process.argv.slice(2);
const opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const QUICK = args.includes('--quick');
const POISON_ONLY = args.includes('--poison');
const SEEDS = Number(opt('seeds', QUICK || POISON_ONLY ? 40 : 400));
const SWEEP = Number(opt('sweep', QUICK ? 8 : SEEDS));
const NO_RENDER = args.includes('--no-render');
const NO_POISON = args.includes('--no-poison');
const ONLY = (opt('only', '') || '').split(',').filter(Boolean);

const range = (p, a, b) => Array.from({ length: b - a + 1 }, (_, i) => `${p}-${a + i}`);
const ALL_IDS = [...range('K', 830, 848), ...range('G1', 880, 894), ...range('G2', 865, 880), ...range('G3', 930, 948)];
const IDS = ALL_IDS.filter((id) => !ONLY.length || ONLY.includes(id));
const SENSITIVE = new Set([]); // no page of this batch needs a note for the teacher

let pass = 0; const fails = [];
const ok = (c, m) => { if (c) pass++; else fails.push(m); };
const norm = (s) => String(s).replace(/[­⁠]/g, '').replace(/\*\*/g, '').replace(/(^|[\s(“‘])_([A-Z][^_]*?)_(?=[\s.,;:!?)”’]|$)/g, '$1$2').replace(/\s+/g, ' ').trim();
const BRITISH_TICK = /\b[Tt]ick (the|a|one|each|every|it|them|your|all|yes|no)\b(?! (bite|you|on|off|in|from|stuck))|\bticked\b|\btick box/;

/* ================================================================ 1. the gate's own facts and answers */
/** the words of a spoken sentence: what stands between spaces and holds a letter or a digit */
const ownWords = (s) => String(s).split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w)).length;
/** a walk on the map: each leg, block by block; the places it passes (not its start, not its end) and its end */
const STEP = { north: [0, -1], south: [0, 1], east: [1, 0], west: [-1, 0] };
function ownWalk(grid, start, legs) {
  let x = start[0], y = start[1];
  const cells = [];
  for (const [d, k] of legs) for (let i = 0; i < k; i++) { x += STEP[d][0]; y += STEP[d][1]; if (y < 0 || y >= grid.length || x < 0 || x >= grid[0].length) return null; cells.push(grid[y][x]); }
  return { start: grid[start[1]][start[0]], end: cells[cells.length - 1], passed: cells.slice(0, -1) };
}
/** ABC order, letter by letter (case ignored) */
const ownAbc = (ws) => ws.slice().sort((a, b) => { const p = a.toLowerCase(), q = b.toLowerCase(); for (let i = 0; i < Math.min(p.length, q.length); i++) if (p[i] !== q[i]) return p.charCodeAt(i) - q.charCodeAt(i); return p.length - q.length; });
/** the marks a row of directions asks for, in the gate's own words */
const OWN_MARK = {
  circle: (a) => `the ${a} circled`, under: (a) => `a line under the ${a}`, cross: (a) => `an X on the ${a}`, color: (a) => `the box under the ${a} colored`,
  dot: (a) => `a dot in the box under the ${a}`, num: (a, b, k) => `${k} in the box under the ${a}`, line: (a, b) => `a line from the ${a} to the ${b}`,
};
const ownDirKey = (names, steps) => steps.map(([a, i, j]) => OWN_MARK[a](names[i], a === 'line' ? names[j] : null, j)).join('; ');
/** contractions and abbreviations: the two words, the whole word */
const CONTRACT = { 'wouldn’t': 'would not', 'they’re': 'they are', 'I’ve': 'I have', 'she’ll': 'she will', 'we’re': 'we are', 'isn’t': 'is not', 'you’d': 'you would', 'let’s': 'let us', 'don’t': 'do not', 'can’t': 'cannot', 'I’m': 'I am', 'we’ll': 'we will' };
const ABBR = { 'Dr.': 'Doctor', 'St.': 'Street', 'Jan.': 'January', 'Mr.': 'Mister', 'Mon.': 'Monday', 'Ave.': 'Avenue', 'Mt.': 'Mount', 'Sat.': 'Saturday', 'Feb.': 'February' };
/** homophone sets: every member sounds the same as the others */
const HOMO = [['their', 'there', 'they’re'], ['to', 'too', 'two'], ['hear', 'here'], ['ate', 'eight'], ['blew', 'blue'], ['pair', 'pear'], ['flour', 'flower'], ['write', 'right'], ['knight', 'night'], ['sea', 'see'], ['son', 'sun'], ['meat', 'meet'], ['weak', 'week'], ['bear', 'bare'], ['tail', 'tale'], ['road', 'rode'], ['hole', 'whole'], ['mail', 'male'], ['sail', 'sale'], ['plain', 'plane'], ['wood', 'would'], ['knows', 'nose'], ['one', 'won'], ['cent', 'scent', 'sent'], ['deer', 'dear'], ['flew', 'flu'], ['peace', 'piece'], ['by', 'buy', 'bye'], ['for', 'four'], ['no', 'know'], ['new', 'knew'], ['red', 'read'], ['made', 'maid'], ['bee', 'be'], ['wait', 'weight'], ['toe', 'tow'], ['hair', 'hare']];
const homoSet = (w) => HOMO.find((s) => s.includes(String(w).toLowerCase()) || s.includes(w));
/** silent letters: the letter written and not said */
const SILENT = { knife: 'k', gnat: 'g', lamb: 'b', write: 'w', comb: 'b', knot: 'k', wrong: 'w', climb: 'b', sign: 'g', thumb: 'b', wrist: 'w', knock: 'k', knee: 'k', wreath: 'w' };
/** syllable splits: double consonants and VCCV split between the consonants; compound words between their words;
 * VCV the gate holds word by word (open or closed first syllable) */
const VCV = { robot: 'ro-bot', tiger: 'ti-ger', cabin: 'cab-in', music: 'mu-sic', lemon: 'lem-on' };
const COMPOUND = { rainbow: 'rain-bow', cupcake: 'cup-cake', popcorn: 'pop-corn' };
function ownSplit(w) {
  if (VCV[w]) return VCV[w];
  if (COMPOUND[w]) return COMPOUND[w];
  const V = /[aeiou]/;
  // the first vowel, then the consonants after it up to the next vowel; split after the first of them (VCCV, VCCCV
  // keeps a blend: hun-dred, mon-ster, pil-grim)
  let i = w.search(V); while (i < w.length && V.test(w[i])) i++;
  let j = i; while (j < w.length && !V.test(w[j])) j++;
  const cons = w.slice(i, j);
  const BLEND = /^(dr|st|gr|br|cr|tr|pr|pl|bl|cl|fl|gl|sl|sp|sk|sc)$/;
  let cut = i + 1;
  if (cons.length >= 3 && BLEND.test(cons.slice(1, 3))) cut = i + 1;
  else if (cons.length === 2 && cons[0] !== cons[1] && BLEND.test(cons) && false) cut = i;
  return w.slice(0, cut) + '-' + w.slice(cut);
}

/** G1-882 (adding, changing and taking away phonemes, review TX4 2026-12-15): the sounds of every word its changes use,
 * in the gate's own spelling (long vowels /ā/ /ē/ /ī/ /ō/), and the change worked out on them: the new word, and no
 * wrong option that is the same sounds (the review's “son” for /s/ /u/ /n/) */
const PHON = {
  log: 'l-o-g', dog: 'd-o-g', frog: 'f-r-o-g', duck: 'd-u-k', ship: 'sh-i-p', sheep: 'sh-ē-p', shrimp: 'sh-r-i-m-p', cap: 'k-a-p', cat: 'k-a-t',
  cup: 'k-u-p', car: 'k-ar', cub: 'k-u-b', luck: 'l-u-k', truck: 't-r-u-k', ten: 't-e-n', tent: 't-e-n-t', nest: 'n-e-s-t', train: 't-r-ā-n', led: 'l-e-d',
  sled: 's-l-e-d', bed: 'b-e-d', snail: 's-n-ā-l', rain: 'r-ā-n', nail: 'n-ā-l', snake: 's-n-ā-k', mood: 'm-oo-d', moon: 'm-oo-n', spoon: 's-p-oo-n',
  boat: 'b-ō-t', coat: 'k-ō-t', goat: 'g-ō-t', ramp: 'r-a-m-p', lamp: 'l-a-m-p', stamp: 's-t-a-m-p', plum: 'p-l-u-m', bread: 'b-r-e-d', dish: 'd-i-sh',
  fish: 'f-i-sh', at: 'a-t', hat: 'h-a-t', an: 'a-n', pan: 'p-a-n', can: 'k-a-n', ox: 'o-k-s', box: 'b-o-k-s', fox: 'f-o-k-s', hand: 'h-a-n-d',
  and: 'a-n-d', had: 'h-a-d', pink: 'p-i-ng-k', ink: 'i-ng-k', pin: 'p-i-n', it: 'i-t', sit: 's-i-t', hit: 'h-i-t', seat: 's-ē-t', eat: 'ē-t',
  sat: 's-a-t', set: 's-e-t', mat: 'm-a-t', pig: 'p-i-g', big: 'b-i-g', bag: 'b-a-g', top: 't-o-p', tip: 't-i-p', tap: 't-a-p', sun: 's-u-n',
  son: 's-u-n', bun: 'b-u-n', run: 'r-u-n', fun: 'f-u-n', pen: 'p-e-n', bus: 'b-u-s', bug: 'b-u-g', hop: 'h-o-p', mop: 'm-o-p', map: 'm-a-p',
  dig: 'd-i-g', chip: 'ch-i-p', shop: 'sh-o-p', chop: 'ch-o-p', stop: 's-t-o-p', lap: 'l-a-p', clap: 'k-l-a-p', rip: 'r-i-p', trip: 't-r-i-p',
  game: 'g-ā-m', name: 'n-ā-m', gate: 'g-ā-t', bite: 'b-ī-t', bat: 'b-a-t', slip: 's-l-i-p', sip: 's-i-p', lip: 'l-i-p', snack: 's-n-a-k',
  sack: 's-a-k', snap: 's-n-a-p',
};
/** “Say cat. Take away /k/. What is left?” · “Say cat. Change /t/ to /p/. What word?” · “Say an. Add /p/ at the start.
 * What word?” → the sounds made and the words of PHON that are those sounds (null: the gate cannot read the change) */
function ownChange(s) {
  const m = /^Say (\w+)\. (?:Take away \/([^/]+)\/\. What (?:is left|word)\?|Change \/([^/]+)\/ to \/([^/]+)\/\. What word\?|Add \/([^/]+)\/ at the (start|end)\. What word\?)$/.exec(norm(s));
  if (!m || !PHON[m[1]]) return null;
  const ph = PHON[m[1]].split('-');
  const at = (x) => (ph.filter((y) => y === x).length === 1 ? ph.indexOf(x) : -1);
  let out;
  if (m[2]) { const i = at(m[2]); if (i < 0) return null; out = ph.filter((x, j) => j !== i); }
  else if (m[3]) { const i = at(m[3]); if (i < 0) return null; out = ph.slice(); out[i] = m[4]; }
  else out = m[6] === 'start' ? [m[5], ...ph] : [...ph, m[5]];
  const sounds = out.join('-');
  return { sounds, words: Object.keys(PHON).filter((w) => PHON[w] === sounds) };
}
const picNoun = (p) => String(p).split('=')[0].split('/').pop().replace(/_\d+$/, '').replace(/_/g, ' ');
function changeFaults(where, s, right, wrong) {
  const c = ownChange(s);
  if (!c) return [`${where}: the gate cannot work out the change “${s}”`];
  const f = [];
  if (!c.words.includes(right)) f.push(`${where}: “${s}” makes /${c.sounds}/ for the gate (${c.words.join(', ') || 'no word it knows'}), the bank says “${right}”`);
  for (const w of wrong) { if (!PHON[w]) f.push(`${where}: the gate does not know the sounds of “${w}”`); else if (PHON[w] === c.sounds) f.push(`${where}: “${w}” is a second right answer to “${s}” (/${c.sounds}/)`); }
  return f;
}

/* ================================================================ 2. the bank against the gate */
function bankFaults(bankOf) {
  const f = [];
  for (const id of ALL_IDS) {
    let B; try { B = bankOf(id); } catch (e) { f.push(`${id}: no bank`); continue; }
    const g = id.split('-')[0];
    if (!B.lines || !new RegExp(`^ELAR\\.${g === 'K' ? 'K' : g.slice(1)}\\.\\d+\\.[A-Z]`).test(B.lines)) f.push(`${id}: no TEKS lines of its grade`);
    if (!B.teach || B.teach.length < 80) f.push(`${id}: no teaching note`);
    if (SENSITIVE.has(id) !== !!B.sensitive) f.push(`${id}: ${SENSITIVE.has(id) ? 'a sensitive page not marked sensitive' : 'marked sensitive, the gate does not hold it so'}`);
    // every string a child or a teacher reads: curly quotes, no space before a mark, no “tick”, “parent or caregiver”
    const walkS = (o, at) => {
      if (typeof o === 'string') {
        if (/"/.test(o) || /(^|[\s(])'|'([\s).,;:!?]|$)|[A-Za-z]'[A-Za-z]/.test(o)) f.push(`${id} ${at}: a straight quote (${o.slice(0, 40)})`);
        if (/[A-Za-z0-9] [.,;:!?](?![.,;:!?] )/.test(o.replace(/ [?!] or [?!]| [.?!] at the end| \? or !/g, ''))) f.push(`${id} ${at}: a space before a punctuation mark (${o.slice(0, 40)})`);
        if (BRITISH_TICK.test(o)) f.push(`${id} ${at}: British “tick” (${o.slice(0, 40)})`);
        if (/\bparents?\b/i.test(o) && !/parents? or caregivers?/i.test(o)) f.push(`${id} ${at}: “parent” without “or caregiver” (${o.slice(0, 40)})`);
        if (/<i>|<em>|font-style/.test(o)) f.push(`${id} ${at}: italics`);
        return;
      }
      if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) if (k !== 'lines' || at) walkS(v, at ? `${at}.${k}` : k);
    };
    walkS(B, '');
    for (const [k, P] of Object.entries(B)) {
      if (!P || typeof P !== 'object' || Array.isArray(P) || k === 'plan') continue;
      const kind = k.replace(/\d+$/, '');
      const qsets = kind === 'choose' ? [P.items] : kind === 'text' ? P.texts.map((t) => t.qs) : [];
      for (const items of qsets) for (const x of items) {
        if (x.wrong.includes(x.right)) f.push(`${id} ${k}: the right answer among the wrong ("${x.right}")`);
        if (new Set(x.wrong).size !== x.wrong.length) f.push(`${id} ${k}: a wrong answer twice ("${x.s}")`);
        // the gate's own tables
        const s = norm(x.s);
        if (kind === 'choose' && CONTRACT[s] && x.right !== CONTRACT[s]) f.push(`${id} ${k}: “${s}” is “${CONTRACT[s]}” for the gate, the bank says “${x.right}”`);
        if (kind === 'choose' && CONTRACT[s] && x.wrong.includes(CONTRACT[s])) f.push(`${id} ${k}: “${s}” has its two words among the wrong`);
        const ab = /\*\*([A-Z][a-z]*\.)\*\*/.exec(x.s);
        if (kind === 'choose' && ab && ABBR[ab[1]] && x.right !== ABBR[ab[1]]) f.push(`${id} ${k}: “${ab[1]}” is “${ABBR[ab[1]]}” for the gate, the bank says “${x.right}”`);
        if (kind === 'choose' && SILENT[s] && /letter/i.test((P.lead || '') + (P.ask || '')) && x.right !== SILENT[s]) f.push(`${id} ${k}: the silent letter of “${s}” is ${SILENT[s]} for the gate, the bank says ${x.right}`);
        if (kind === 'choose' && /^[a-z]+$/.test(s) && /split/i.test((P.lead || '') + (P.ask || '')) && /-/.test(x.right) && x.right !== ownSplit(s)) f.push(`${id} ${k}: “${s}” splits ${ownSplit(s)} for the gate, the bank says ${x.right}`);
        if (kind === 'choose' && /___/.test(x.s) && homoSet(x.right)) {
          const set = homoSet(x.right);
          for (const w of x.wrong) if (homoSet(w) === set && w.toLowerCase() === x.right.toLowerCase()) f.push(`${id} ${k}: “${w}” is the right word`);
        }
      }
      if (kind === 'spell') for (const x of P.items) {
        if (x.hint) { const set = homoSet(x.w); if (!set || !set.includes(x.hint)) f.push(`${id} ${k}: “${x.hint}” and “${x.w}” are not homophones for the gate`); if (x.hint === x.w) f.push(`${id} ${k}: the hint is the word`); }
        if (x.clue && CONTRACT[x.w] && !x.clue.startsWith(CONTRACT[x.w].replace('can not', 'can not'))) f.push(`${id} ${k}: the clue of “${x.w}” is not its two words`);
        if (x.clue && ABBR[x.w] && !x.clue.startsWith(ABBR[x.w])) f.push(`${id} ${k}: the clue of “${x.w}” is not the word it stands for`);
      }
      if (kind === 'match') for (const x of P.items) if (x.also.includes(x.b)) f.push(`${id} ${k}: "${x.a}" lists its own answer as also`);
      // G1-882: every added, changed or taken-away sound worked out by the gate (one right answer, never two)
      if (id === 'G1-882' && kind === 'choose') for (const x of P.items) f.push(...changeFaults(`${id} ${k}`, x.s, x.right, x.wrong));
      if (id === 'G1-882' && kind === 'pick') for (const x of P.items) f.push(...changeFaults(`${id} ${k}`, x.q, picNoun(x.right), x.wrong.map(picNoun)));
      if (kind === 'count') for (const s of P.items) if (/[’']/.test(s)) f.push(`${id} ${k}: “${s}” has a contraction`);
      if (kind === 'map') { const ps = P.places; if (new Set(ps).size !== ps.length) f.push(`${id} ${k}: a place twice`); }
      if (kind === 'abc') for (const gr of P.groups) if (gr.slice(1).some((w) => !w.startsWith(gr[0]))) f.push(`${id} ${k}: a word of the ${gr[0]} group does not start with ${gr[0]}`);
    }
  }
  return f;
}

/* ================================================================ 3. one page */
function buildPage(t, lv, seed) {
  const b = t.build({ theme: null, difficulty: lv, locale: 'en', unit: null }, { rng: makeRng(instanceSeed({ typeId: t.id, theme: null, difficulty: lv, seedEpoch: 1, variant: seed })), variant: seed, seedVariant: seed });
  return { html: b.bodyHtml, meta: b.meta, extra: b.extraPages || [] };
}
const PIC_OK = new Map();
function picExists(p) {
  if (!PIC_OK.has(p)) { const [th, ...n] = p.split('/'); let okp = false; try { okp = !!resolve.fileUri(th, n.join('/')); } catch (e) { okp = false; } PIC_OK.set(p, okp); }
  return PIC_OK.get(p);
}
const isBw = (p) => / bw$/.test(p.split('/')[0]) || / bw /.test(p.split('/')[0]);
const calcOf = ($, it) => { const c = $(it).closest('[data-tx-calc]').attr('data-tx-calc'); try { return c ? JSON.parse(c) : null; } catch (e) { return null; } };

function pageFaults(id, lv, built, items, bankOf) {
  const f = [];
  const P = `${id} L${lv}`;
  const B = bankOf(id);
  const $ = cheerio.load(built.html, null, false);
  const root = $('[data-dk^="c3-tx4-"]');
  if (root.length !== 1) return [`${P}: no page root`];
  if (Number(root.attr('data-c3-level')) !== lv) f.push(`${P}: the root says level ${root.attr('data-c3-level')}`);
  const pics = $('[data-c3-pic]').map((i, e) => $(e).attr('data-c3-pic')).get().concat($('.t2-pick[data-c3-opt]').map((i, e) => $(e).attr('data-c3-opt').split('=')[0]).get()).map((p) => p.replace(/^(many:|one:)/, '')).filter((p) => p.includes('/'));
  for (const p of new Set(pics)) if (!picExists(p)) f.push(`${P}: the picture ${p} is not in the library`);
  if (new Set(pics.map(isBw)).size > 1) f.push(`${P}: colour and black-and-white pictures mixed`);
  const pageText = $.root().text();
  if (/undefined|NaN|\[object/.test(pageText)) f.push(`${P}: a missing value printed on the page`);
  const Xp = cheerio.load(built.extra.map((p) => p.bodyHtml).join(''), null, false);
  const Xt = norm(Xp.root().text());
  const readAloud = norm(Xp('[data-c3-teacherlabel]').filter((i, e) => /Read aloud/.test(Xp(e).text())).parent().text());
  // the printed map: its blocks, read back into a grid
  let mapGrid = null;
  $('[data-tx-place]').each((i, e) => { const [x, y] = $(e).attr('data-tx-at').split(',').map(Number); mapGrid = mapGrid || []; (mapGrid[y] = mapGrid[y] || [])[x] = $(e).attr('data-tx-place'); });
  let keyed = 0;
  const keysOfPart = {};
  $('[data-c3-item]').each((i, it) => {
    const iid = $(it).attr('data-c3-item');
    const key = $(it).attr('data-c3-key');
    const optEls = $(it).find('[data-c3-opt]').toArray();
    const opts = optEls.map((o) => $(o).attr('data-c3-opt'));
    const rights = optEls.map((o) => ($(o).attr('data-c3-right') === '1' ? 1 : 0));
    if ($(it).closest('[data-t2-record]').length) { f.push(`${P} ${iid}: an item inside a record part`); return; }
    if (key === undefined || key === '') { f.push(`${P} ${iid}: no key`); return; }
    keyed++;
    if (new Set(opts).size !== opts.length) f.push(`${P} ${iid}: an option twice`);
    if (opts.length) {
      if (opts.length < 2) f.push(`${P} ${iid}: one option only`);
      const r = rights.reduce((a, b) => a + b, 0);
      if (r !== 1) f.push(`${P} ${iid}: not one right option (${r})`);
      else if (opts[rights.indexOf(1)] !== key) f.push(`${P} ${iid}: the key "${key}" is not the right option "${opts[rights.indexOf(1)]}"`);
    }
    const part = $(it).closest('[data-tx-part]');
    const [kind, pool] = String(part.attr('data-tx-part') || '').split(':');
    const row = $(it).closest('.l2-card');
    const text = norm(row.find('[data-tx-line]').first().text());
    const rowPic = row.find('img[data-c3-pic]').filter((j, im) => !$(im).closest('[data-c3-item]').length).first().attr('data-c3-pic') || null;
    const Pp = B[pool];
    const calc = calcOf($, it);
    let bank, own = null;
    if (kind === 'sort' && Pp) {
      const c = Pp.cards.find((x) => (x.t ? norm(x.t) === text : x.pic && x.pic.split('=')[0] === rowPic));
      if (!c) f.push(`${P} ${iid}: the card "${text || rowPic}" is not in the bank`);
      else bank = opts.length === 2 && opts[0] === 'good' ? (c.c === 0 ? 'good' : 'not') : Pp.cols[c.c];
    } else if (kind === 'choose' && Pp) {
      const x = Pp.items.find((y) => norm(y.s) === text);
      if (!x) f.push(`${P} ${iid}: the problem "${text}" is not in the bank`);
      else {
        bank = x.right;
        for (const o of opts) if (o !== x.right && !x.wrong.includes(o)) f.push(`${P} ${iid}: the option "${o}" is not the bank's`);
        const s = norm(x.s);
        if (CONTRACT[s]) own = CONTRACT[s];
        const ab = /\*\*([A-Z][a-z]*\.)\*\*/.exec(x.s);
        if (ab && ABBR[ab[1]]) own = ABBR[ab[1]];
        if (SILENT[s] && /letter/i.test((Pp.lead || '') + (Pp.ask || ''))) own = SILENT[s];
        if (/^[a-z]+$/.test(s) && /split/i.test((Pp.lead || '') + (Pp.ask || '')) && /-/.test(key)) own = ownSplit(s);
        if (id === 'G1-882') { const c = ownChange(x.s); own = !c ? '(a change the gate cannot read)' : c.words.includes(key) ? key : c.words.join(' or ') || '/' + c.sounds + '/'; for (const o of opts) if (o !== key && c && PHON[o] === c.sounds) f.push(`${P} ${iid}: “${o}” is a second right answer`); }
        (keysOfPart[pool] = keysOfPart[pool] || []).push(key);
      }
    } else if (kind === 'tq') {
      const T = B[pool] && B[pool].texts.find((t) => norm(t.title || t.id || '') === norm(part.attr('data-tx-of')));
      if (!T) { f.push(`${P} ${iid}: a question under a text the bank does not hold`); return; }
      const x = T.qs.find((y) => norm(y.s) === text);
      if (!x) f.push(`${P} ${iid}: the question "${text}" is not one of “${T.title}”`);
      else {
        bank = x.right;
        for (const o of opts) if (o !== x.right && !x.wrong.includes(o)) f.push(`${P} ${iid}: the option "${o}" is not the bank's`);
        // the words that answer it are printed in the text on this page
        const card = $('[data-tx-part^="text:"]').filter((j, e) => norm($(e).attr('data-tx-title')) === norm(part.attr('data-tx-of')));
        if (!card.length) f.push(`${P} ${iid}: the question of “${T.title}” stands without its text`);
        else if (x.ev && x.ev !== '*') for (const e of [].concat(x.ev)) if (!norm(card.text()).includes(norm(e))) f.push(`${P} ${iid}: the evidence “${e}” is not printed in “${T.title}”`);
        (keysOfPart[pool] = keysOfPart[pool] || []).push(key);
      }
    } else if (kind === 'pick' && Pp) {
      const said = row.is('[data-tx-say]') || row.find('[data-tx-say]').length || $(it).closest('[data-tx-say]').length;
      const cand = Pp.items.filter((y) => (said ? true : norm(y.q) === text) && opts.includes(y.right) && opts.every((o) => o === y.right || y.wrong.includes(o)));
      if (!cand.length) f.push(`${P} ${iid}: the picture question "${text}" is not in the bank`);
      else {
        bank = cand[0].right;
        if (cand.some((y) => y.right !== bank)) f.push(`${P} ${iid}: two questions of the bank fit these pictures with different answers`);
        if (said && !cand.some((y) => readAloud.includes(norm(y.q)))) f.push(`${P} ${iid}: the spoken question is not on the teacher page`);
        if (id === 'G1-882') { const c = ownChange(cand[0].q); own = !c ? '(a change the gate cannot read)' : c.words.includes(picNoun(key)) ? key : `the picture of ${c.words.join(' or ') || '/' + c.sounds + '/'}`; }
      }
    } else if (kind === 'match' && Pp) {
      const x = Pp.items.find((y) => norm(y.a) === text);
      if (!x) f.push(`${P} ${iid}: the match "${text}" is not in the bank`);
      else {
        bank = x.b;
        for (const o of opts) if (o !== x.b && x.also.includes(o)) f.push(`${P} ${iid}: "${o}" stands beside "${text}", which it could also answer`);
        for (const o of opts) if (o !== x.b && Pp.items.some((y) => norm(y.a) === text && y.b === o)) f.push(`${P} ${iid}: a second right answer "${o}"`);
      }
    } else if (kind === 'order' && Pp) {
      const onPage = part.find('[data-tx-line]').map((j, e) => norm($(e).text())).get();
      const L = Pp.lists.find((l) => l.steps.length === onPage.length && l.steps.every((s) => onPage.includes(norm(s))));
      if (!L) f.push(`${P} ${iid}: the step "${text}" is not in the bank`);
      else bank = String(L.steps.findIndex((s) => norm(s) === text) + 1);
    } else if (kind === 'count') {
      if (!calc) { f.push(`${P} ${iid}: a spoken sentence without its words`); return; }
      own = String(ownWords(calc.s));
      if (!readAloud.includes(norm(calc.s))) f.push(`${P} ${iid}: the sentence to count is not on the teacher page`);
      if (pageText.includes(calc.s)) f.push(`${P} ${iid}: the spoken sentence is printed for the child`);
      if (!Pp || !Pp.items.includes(calc.s)) f.push(`${P} ${iid}: the sentence is not the bank's`);
    } else if (kind === 'sounds') {
      if (!calc) { f.push(`${P} ${iid}: a word without its sounds`); return; }
      const w = row.attr('data-tx-word') || $(it).closest('[data-tx-word]').attr('data-tx-word');
      const b = Pp && Pp.items.find(([, ww]) => ww === w);
      if (!b || b[2] !== calc.ph) f.push(`${P} ${iid}: the sounds of “${w}” are not the bank's`);
      const segs = calc.ph.split('-');
      own = String(segs.length);
      if (segs.join('').length > w.length + 1 || segs.length > w.length) f.push(`${P} ${iid}: “${w}” has more sounds than letters`);
      if (!readAloud.includes(`“${w}”`)) f.push(`${P} ${iid}: the word “${w}” is not on the teacher page`);
      if (b && rowPic && rowPic !== String(b[0]).split('=')[0]) f.push(`${P} ${iid}: the picture of “${w}” is not the bank's`);
    } else if (kind === 'dict') {
      const w = $(it).closest('[data-tx-word]').attr('data-tx-word');
      const strip = JSON.parse($('[data-tx-part^="dictpages:"]').attr('data-tx-pages') || '[]');
      const onStrip = strip.flatMap(([l, ws]) => ws);
      strip.forEach(([l, ws]) => { if (ws.some((x) => x[0] !== l)) f.push(`${P}: a word on the ${l} page that does not start with ${l}`); if (ownAbc(ws).join() !== ws.join()) f.push(`${P}: the ${l} page is not in ABC order`); });
      if (ownAbc(strip.map((x) => x[0])).join() !== strip.map((x) => x[0]).join()) f.push(`${P}: the letter pages are not in ABC order`);
      if (opts.length) { own = w[0]; if (onStrip.includes(w)) f.push(`${P} ${iid}: “${w}” to place is shown on the strip (matching, not the first sound)`); }
      else { own = w; if (!onStrip.includes(w)) f.push(`${P} ${iid}: “${w}” to copy is not on the strip`); }
    } else if (kind === 'dir') {
      if (!calc) { f.push(`${P} ${iid}: a row of directions without its steps`); return; }
      own = ownDirKey(calc.names, calc.steps);
      const npics = $(it).find('img[data-c3-pic]').length;
      if (calc.steps.some(([a, i2, j]) => i2 >= npics || (a === 'line' && j >= npics))) f.push(`${P} ${iid}: a step names a picture the row does not have`);
      const boxed = calc.steps.filter(([a]) => ['color', 'dot', 'num'].includes(a)).map(([, i2]) => i2);
      if (new Set(boxed).size !== boxed.length) f.push(`${P} ${iid}: two marks in one box`);
      const onPic = calc.steps.flatMap(([a, i2, j]) => (a === 'line' ? [i2, j] : [i2]));
      if (new Set(onPic).size !== onPic.length) f.push(`${P} ${iid}: two steps on one picture`);
      if (new Set(calc.names).size !== calc.names.length) f.push(`${P} ${iid}: two pictures of one name in a row`);
      for (const nm of calc.names.filter((n, k) => onPic.includes(k))) if (!readAloud.includes(nm)) f.push(`${P} ${iid}: the step on the ${nm} is not on the teacher page`);
    } else if (kind === 'mapq') {
      if (!calc) { f.push(`${P} ${iid}: a walk without its legs`); return; }
      if (!mapGrid || JSON.stringify(mapGrid) !== JSON.stringify(calc.grid)) f.push(`${P} ${iid}: the walk is not on the map printed`);
      const W0 = ownWalk(mapGrid || calc.grid, calc.start, calc.legs);
      if (!W0) { f.push(`${P} ${iid}: the walk leaves the map`); return; }
      const path0 = [W0.start, ...W0.passed, W0.end];
      if (new Set(path0).size !== path0.length) f.push(`${P} ${iid}: the walk crosses its own path`);
      if (calc.ask === 'end') { own = W0.end; for (const o of opts) if (o !== key && o === W0.end) f.push(`${P} ${iid}: two ends`); }
      else {
        own = W0.passed.includes(key) ? key : `a place it passes (${W0.passed.join(', ')})`;
        for (const o of opts) if (o !== key && path0.includes(o)) f.push(`${P} ${iid}: “${o}” is on the walk too, a child could defend it`);
      }
      const said = `Start at the ${W0.start}.`;
      if (!readAloud.includes(said)) f.push(`${P} ${iid}: the walk is not on the teacher page`);
    } else if (kind === 'abc') {
      if (!calc) { f.push(`${P} ${iid}: a word group without its words`); return; }
      const sorted = ownAbc(calc.words);
      if (calc.first) own = sorted[0];
      else { const k = iid.charCodeAt(iid.length - 1) - 97; own = String(sorted.indexOf(calc.words[k]) + 1); }
      if (new Set(calc.words.map((w) => w.slice(0, 2))).size !== 1) f.push(`${P} ${iid}: the words do not share their first two letters`);
    } else if (kind === 'spell') {
      const w = $(it).closest('[data-tx-word]').attr('data-tx-word');
      own = w;
      const x = Pp && Pp.items.find((y) => y.w === w);
      if (!x) f.push(`${P} ${iid}: “${w}” is not the bank's`);
      const shown = norm(row.text());
      if (x && x.clue && shown.includes(x.clue.replace(/_{3,}/, w))) f.push(`${P} ${iid}: the clue prints the word`);
      if (x && x.hint && shown.includes(x.hint)) { const set = homoSet(w); if (!set || !set.includes(x.hint) || x.hint === w) f.push(`${P} ${iid}: the hint “${x.hint}” is not a homophone of “${w}”`); }
      if (CONTRACT[w] && x && x.clue && !x.clue.startsWith(CONTRACT[w])) f.push(`${P} ${iid}: the clue of “${w}” is not its two words`);
      const elsewhere = $('[data-tx-part]').filter((j, e) => !/^spell:/.test($(e).attr('data-tx-part'))).find('[data-tx-line], .t2-read, .t2-word, .t2-title, [data-c3-opt]').map((j, e) => $(e).text() + ' ' + ($(e).attr('data-c3-opt') || '')).get().join(' ').toLowerCase();
      if (new RegExp(`(^|[^a-z’'])${w.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}($|[^a-z’'])`).test(elsewhere)) f.push(`${P} ${iid}: “${w}” to spell is printed elsewhere on the page`);
      if (/Listen and write/.test(row.text()) && !readAloud.includes(norm(x && x.say ? x.say : `“${w}”`))) f.push(`${P} ${iid}: the word “${w}” to write is not on the teacher page`);
      if ($(it).closest('[data-tx-word]').find('[data-c3-pic]').length && x && !x.pic) f.push(`${P} ${iid}: a picture the bank does not give`);
    } else if (kind === 'fix') {
      const fx = JSON.parse($(it).closest('[data-tx-fix]').attr('data-tx-fix') || '[]');
      const [bad, good] = fx;
      const x = Pp && Pp.items.find((y) => norm(y.s) === text);
      if (!x) f.push(`${P} ${iid}: the sentence "${text}" is not in the bank`);
      const ws = F.wordsOf(text);
      if (opts.length) {
        own = bad;
        if (!ws.includes(bad)) f.push(`${P} ${iid}: “${bad}” is not in the sentence printed`);
        for (const o of opts) if (!ws.includes(o)) f.push(`${P} ${iid}: the option “${o}” is not a word of the sentence`);
        if (x) for (const o of opts) if (o !== bad && Pp.items.some((y) => y.bad === o)) f.push(`${P} ${iid}: the option “${o}” is a misspelling of the bank`);
      } else { own = good; if (ws.includes(good)) f.push(`${P} ${iid}: the right spelling “${good}” already stands in the sentence`); }
      if (x && (x.bad !== bad || x.good !== good)) f.push(`${P} ${iid}: the misspelling is not the bank's`);
      if (opts.length && part.find('[data-tx-line]').toArray().some((e) => norm($(e).text()) !== text && F.wordsOf(norm($(e).text())).map((w) => w.toLowerCase()).includes(String(good).toLowerCase()))) f.push(`${P} ${iid}: the right spelling “${good}” is printed in another sentence`);
    } else f.push(`${P} ${iid}: an item outside a known part (${kind})`);
    if (bank !== undefined && bank !== key) f.push(`${P} ${iid}: the key "${key}" is not the bank's answer "${bank}"`);
    if (own === undefined) f.push(`${P} ${iid}: the gate holds no answer for "${text || rowPic}"`);
    else if (own !== null && String(own) !== key) f.push(`${P} ${iid}: the key "${key}" is not the gate's answer "${own}"`);
    if (items && opts.length) items.push({ opts, right: rights.indexOf(1), fixed: kind === 'sort' || kind === 'sounds' || kind === 'count' || kind === 'dict' || (kind === 'choose' && !!Pp && new Set(Pp.items.flatMap((y) => [y.right, ...y.wrong])).size <= 6) });
  });
  $('[data-t2-record] [data-c3-right], [data-t2-record][data-c3-right]').each(() => { f.push(`${P}: a record part carries a right answer`); });
  // no question twice; no right answer more often than the bank's spread allows
  const asked = $('[data-tx-part^="pick"] [data-c3-item], [data-tx-part^="choose"] [data-c3-item], [data-tx-part^="match"] [data-c3-item], [data-tx-part^="tq"] [data-c3-item]').map((i, it) => norm($(it).closest('.l2-card').find('[data-tx-line]').first().text())).get().filter(Boolean);
  if (new Set(asked).size !== asked.length) f.push(`${P}: a question twice on the page`);
  for (const [pool, ks] of Object.entries(keysOfPart)) {
    const Pp = B[pool];
    const all = Pp.items ? Pp.items : Pp.texts.flatMap((t) => t.qs.filter((x) => !x.lv || x.lv.includes(lv)));
    const d = new Set(all.map((x) => x.right)).size;
    const cnt = {}; ks.forEach((k) => { cnt[k] = (cnt[k] || 0) + 1; });
    const hi = Math.ceil(ks.length / Math.min(d, ks.length)) + (Pp.texts ? 1 : 0);
    for (const [k, c] of Object.entries(cnt)) if (c > hi) f.push(`${P}: “${k}” is the answer ${c} times in one part`);
  }
  $('[data-tx-part]').filter((i, p) => !$(p).is('[data-t2-record], [data-t2-text]') && !/^(learn|text|dictpages|map:)/.test($(p).attr('data-tx-part'))).each((i, p) => {
    const boxes = $(p).find('.c3-opt').length, chips = $(p).find('.c3-chip').length;
    const heads = [norm($(p).prev().text())].concat($(p).find('.l2-head').map((j, e) => norm($(e).text())).get()).join(' | ');
    if (boxes && chips) f.push(`${P}: a ${$(p).attr('data-tx-part').split(':')[0]} part mixes check boxes and chips`);
    if (boxes && /\bCircle\b/.test(heads)) f.push(`${P}: “Circle” over check boxes (${heads.slice(0, 60)})`);
    if (chips && /\bCheck\b/.test(heads)) f.push(`${P}: “Check” over word chips (${heads.slice(0, 60)})`);
  });
  // Kindergarten: every text is read aloud by the teacher
  if (id.startsWith('K-')) $('[data-tx-part^="text:"]').each((i, e) => { if (!/Your teacher reads this aloud/.test($(e).text())) f.push(`${P}: a Kindergarten text without “Your teacher reads this aloud”`); });
  // the spoken parts have their script on the teacher page
  if ($('[data-tx-part^="count:"], [data-tx-part^="sounds:"], [data-tx-part^="dir:"], [data-tx-part^="mapq:"]').length && !readAloud) f.push(`${P}: a spoken part without its script for the teacher`);
  if (!keyed) f.push(`${P}: no keyed item`);
  for (const [pool, Pp] of Object.entries(B)) if (Pp && Pp.fromFix) {
    const fixed = $('[data-tx-fix]').map((i, e) => JSON.parse($(e).attr('data-tx-fix'))[0]).get();
    $(`[data-tx-part="choose:${pool}"] [data-c3-item]`).each((i, it) => { const w = norm($(it).closest('.l2-card').find('[data-tx-line]').first().text()); if (!fixed.includes(w)) f.push(`${P}: the rule word “${w}” is not one the child fixed on the page`); });
  }
  if (/\.\.(?!\.)/.test(Xt) || /\{eg\}/.test(Xt)) f.push(`${P}: a double period or an unfilled {eg} on the teacher page`);
  $('[data-tx-part^="abc:"]').each((i, p) => { const lead = norm($(p).prev().text()); const m = /Write ([\d, ]+)(?: …)? in the boxes/.exec(lead); const n = $(p).find('.l2-card').first().find('[data-tx-nbox][data-c3-item]').length; if (m && n && m[1].split(',').filter((x) => x.trim()).length !== n) f.push(`${P}: the ABC lead numbers ${m[1].trim()} for ${n} words`); });
  if (!Xp('[data-c3-teacherpage]').length) f.push(`${P}: no teacher page`);
  else {
    if (keyed && !Xp('[data-c3-teacherlabel]').filter((i, e) => /^Key/.test(norm(Xp(e).text()))).length) f.push(`${P}: the teacher page has no key`);
    if (!/ELAR\.[K123]\.\d+\.[A-Z]/.test(Xt)) f.push(`${P}: the teacher page names no TEKS line`);
  }
  if ($('[data-tx-part][data-t2-record]').length && !/Accept: /.test(Xt)) f.push(`${P}: the child’s own part has no “Accept:” for the teacher`);
  if (B.sensitive && !Xp('[data-c3-teacherlabel]').filter((i, e) => /note for the teacher/i.test(Xp(e).text())).length) f.push(`${P}: a sensitive page without its note for the teacher`);
  if (BRITISH_TICK.test(pageText + ' ' + Xt)) f.push(`${P}: British "tick" on the page`);
  if (/\w [.,;:!?]/.test(norm(pageText).replace(/ [?!] or [?!]| \? or !/g, ''))) f.push(`${P}: a space before a punctuation mark`);
  if (/"/.test(pageText) || /"/.test(Xt)) f.push(`${P}: straight quotes on the page`);
  if (/\*\*/.test(pageText) || /\*\*/.test(Xt)) f.push(`${P}: markdown stars printed on the page`);
  if (/(^|[\s(“‘])_[A-Z][^_]*_/.test(pageText) || /(^|[\s(“‘])_[A-Z][^_]*_/.test(Xt)) f.push(`${P}: title underscores printed on the page`);
  if (/\bparents?\b/i.test(pageText + Xt) && !/parents? or caregivers?/i.test(pageText + Xt)) f.push(`${P}: “parent” without “or caregiver”`);
  return f;
}
const keyVector = (html) => { const $ = cheerio.load(html, null, false); return $('[data-c3-item]').map((i, e) => $(e).attr('data-c3-key') + '@' + $(e).find('[data-c3-opt]').map((j, o) => $(o).attr('data-c3-right') || '0').get().join('')).get().join('|'); };
const LATER_SAME_MAX = 0.35;

/* ================================================================ 4. the tells over many pages */
function tellFaults(id, items, pairs) {
  const f = [];
  const byK = {};
  for (const it of items.filter((x) => !x.fixed)) { const k = it.opts.length; (byK[k] = byK[k] || Array(k).fill(0))[it.right]++; }
  for (const [k, c] of Object.entries(byK)) {
    const n = c.reduce((a, b) => a + b, 0);
    if (n < 60) continue;
    c.forEach((x, i) => { const share = x / n; if (share < 0.5 / k || share > 1.6 / k) f.push(`${id}: the right option sits at place ${i + 1} of ${k} in ${Math.round(share * 100)} % of ${n} items`); });
  }
  for (const two of [false, true]) {
    const its = items.filter((x) => !x.fixed && (two ? x.opts.length === 2 : x.opts.length >= 3) && x.opts.every((o) => o.length > 3 && !/\//.test(o)));
    if (its.length < 60) continue;
    const longest = its.filter((x) => x.opts[x.right].length > Math.max(...x.opts.filter((o, i) => i !== x.right).map((o) => o.length))).length;
    const lim = two ? 0.7 : 0.55;
    if (longest / its.length > lim) f.push(`${id}: the right option is the longest in ${Math.round((100 * longest) / its.length)} % of ${its.length} items (${two ? 'two' : 'three or more'} options)`);
  }
  const fixed = items.filter((x) => x.fixed && x.opts.length <= 3);
  if (fixed.length >= 60) {
    const cnt = {}; for (const x of fixed) { const lab = x.opts[x.right]; cnt[lab] = (cnt[lab] || 0) + 1; }
    for (const [lab, c] of Object.entries(cnt)) if (c / fixed.length > 0.8) f.push(`${id}: "${lab}" is right in ${Math.round((100 * c) / fixed.length)} % of ${fixed.length} fixed rows`);
  }
  for (const [lv, list] of Object.entries(pairs)) {
    if (!list.length) continue;
    const [first, ...rest] = list;
    if (first.same) f.push(`${id} L${lv}: copies 1 and 2 carry the same ${first.keyed ? 'key pattern' : 'page'}`);
    const same = rest.filter((x) => x.same).length;
    if (rest.length && same / rest.length > LATER_SAME_MAX) f.push(`${id} L${lv}: ${same} of ${rest.length} later pairs of copies carry the same ${first.keyed ? 'key pattern' : 'page'}`);
  }
  return f;
}
function riseFaults(id, sig) {
  const f = [];
  const M = ['choose', 'produce', 'words', 'own', 'open', 'kinds'];
  for (const lv of [1, 2]) {
    const a = sig[lv], z = sig[lv + 1];
    if (!M.some((m) => z[m] / z.n > 1.1 * (a[m] / a.n) + 0.01)) f.push(`${id}: level ${lv + 1} asks no more than level ${lv} (${M.map((m) => `${m} ${(a[m] / a.n).toFixed(1)}→${(z[m] / z.n).toFixed(1)}`).join(', ')})`);
    if (a.plan === z.plan) f.push(`${id}: levels ${lv} and ${lv + 1} have the same parts`);
  }
  return f;
}
/** the level instruction names what the child does: “check” where every copy has check boxes, never “circle” where no copy has anything to circle */
function verbFaults(id, sig, insOf) {
  const f = [];
  for (const lv of [1, 2, 3]) {
    const ins = insOf(lv), g = sig[lv];
    if (g.boxPages === g.n && !/\bcheck\b/i.test(ins)) f.push(`${id} L${lv}: every copy has check boxes, the instruction does not say check (${ins})`);
    if (g.circlePages === 0 && /\bcircle\b/i.test(ins)) f.push(`${id} L${lv}: the instruction says circle, no copy has anything to circle (${ins})`);
  }
  return f;
}

/* ================================================================ run */
(async () => {
  const t0 = Date.now();
  // 1. registry
  const STR = JSON.parse(fs.readFileSync(path.join(WG, 'i18n', 'strings.en.json'), 'utf8'));
  const LVL = JSON.parse(fs.readFileSync(path.join(WG, 'i18n', 'level-instructions.json'), 'utf8'));
  const TAX = JSON.parse(fs.readFileSync(path.join(WG, '..', '..', 'frontend', 'config', 'topics-taxonomy.json'), 'utf8'));
  const EXKEYS = new Set(Object.keys((TAX.axes && (TAX.axes['exercise-type'] || TAX.axes.exerciseType || TAX.axes.exercise_type)) || {}));
  const slugs = new Map();
  for (const dir of ['k', 'g1', 'g2', 'g3', 'pre-k', 'prek', 'p']) {
    const d = path.join(WG, 'types', dir);
    if (!fs.existsSync(d)) continue;
    for (const fn of fs.readdirSync(d).filter((x) => x.endsWith('.js'))) {
      const m = /slug:\s*["']([^"']+)["']/.exec(fs.readFileSync(path.join(d, fn), 'utf8'));
      if (m) { if (!slugs.has(m[1])) slugs.set(m[1], []); slugs.get(m[1]).push(fn); }
    }
  }
  const types = {};
  const CHECKS = require(path.join(WG, 'types', '_shared', 'en-check-items-tx4.js'));
  const enChecks = fs.readFileSync(path.join(WG, 'types', '_shared', 'en-checks.js'), 'utf8');
  ok(/require\('\.\/en-check-items-tx4\.js'\)/.test(enChecks), 'en-checks.js does not load en-check-items-tx4.js');
  for (const id of IDS) {
    let t;
    try { t = loadType(id); } catch (e) { ok(false, `${id}: does not load (${e.message})`); continue; }
    types[id] = t;
    const dir = { K: 'k', G1: 'g1', G2: 'g2', G3: 'g3' }[id.split('-')[0]];
    const fn = fs.readdirSync(path.join(WG, 'types', dir)).find((x) => x.startsWith(id + '-'));
    ok(fn, `${id}: no file in types/${dir}`);
    if (fn) ok(new RegExp(`require\\('\\.\\./_shared/en-checks\\.js'\\)\\.hooks\\(module\\.exports, ["']${id}["']\\)\\);\\s*$`).test(fs.readFileSync(path.join(WG, 'types', dir, fn), 'utf8')), `${id}: the file does not end with its check hook`);
    ok(t.id === id, `${id}: the module says ${t.id}`);
    ok(JSON.stringify(t.onlyLocales) === '["en"]', `${id}: not English only`);
    ok([1, 2, 3].every((l) => t.difficulty && t.difficulty[l] !== undefined), `${id}: not three levels`);
    ok((slugs.get(t.slug) || []).length === 1, `${id}: the slug ${t.slug} is used by ${(slugs.get(t.slug) || []).join(', ')}`);
    ok(!EXKEYS.size || EXKEYS.has(t.exerciseType), `${id}: the exercise type ${t.exerciseType} is not a key of the taxonomy`);
    ok(STR[id] && STR[id].title && STR[id].instruction, `${id}: no title or instruction in strings.en.json`);
    ok(STR[id] && STR[id].title && STR[id].title.length <= 70, `${id}: the title is longer than 70 characters`);
    ok(STR[id] && t.i18n && t.i18n.en && STR[id].title === t.i18n.en.title, `${id}: strings.en.json and the type disagree on the title`);
    const L = LVL[id] && (LVL[id].en || LVL[id]);
    const lvTexts = [1, 2, 3].map((l) => { try { return withLevelInstruction(resolveStrings(id, 'en', t), id, l, 'en').instruction; } catch (e) { return ''; } });
    ok(L && [1, 2, 3].every((l) => L[l] && L[l].en) && lvTexts.filter(Boolean).length === 3, `${id}: not three level instructions`);
    ok(new Set(lvTexts).size === 3, `${id}: two levels print the same instruction`);
    ok(!lvTexts.some((x) => BRITISH_TICK.test(x) || /"/.test(x) || /\w [.,;:!?]/.test(x)), `${id}: an instruction says "tick", has a straight quote or a space before a mark`);
    let threw = false; try { t.build({ theme: null, difficulty: 1, locale: 'de', unit: null }, { rng: makeRng('1'), variant: 1 }); } catch (e) { threw = true; }
    ok(threw, `${id}: builds a page in another locale`);
    const its = CHECKS[id] || [];
    ok(its.length >= 6, `${id}: ${its.length} check items (6 or more)`);
    for (const x0 of its) {
      const x = Array.isArray(x0) ? { q: x0[0], right: x0[1], wrong: x0.slice(2) } : x0;
      ok(x.q && x.right && x.wrong.length >= 2 && !x.wrong.includes(x.right) && new Set(x.wrong).size === x.wrong.length, `${id}: a check item with its answer twice or among the wrong (${String(x.q).slice(0, 40)})`);
      ok(!/"/.test(x.q + x.right + x.wrong.join('')) && !BRITISH_TICK.test(x.q), `${id}: a check item with a straight quote or “tick” (${String(x.q).slice(0, 40)})`);
      if (id === 'G1-882') { const cf = changeFaults(`${id} check`, x.q, x.right, x.wrong); ok(!cf.length, cf.join(' | ')); }
    }
    // the loader's own key: the question with what it is about (s) and its picture (f)
    const qs = its.map((x0) => (Array.isArray(x0) ? x0[0] + '||' : `${x0.q}|${x0.s || ''}|${x0.f || ''}`));
    ok(new Set(qs).size === qs.length, `${id}: a check item twice`);
    ok(typeof t.checkPage === 'function', `${id}: no check hook`);
  }
  console.log(`registry: ${Object.keys(types).length} types`);

  // 2. the bank
  const bf = F.bankFaults();
  ok(!bf.length, `the factory's bank check: ${bf.slice(0, 4).join(' | ')}`);
  const ob = bankFaults(F.typeBank);
  ok(!ob.length, `the bank against the gate's own tables: ${ob.slice(0, 8).join(' | ')} [${ob.length}]`);
  console.log(`bank: ${bf.length + ob.length} faults`);

  // 3 + 4. pages and tells
  let pages = 0;
  const TELL = {};
  for (const id of POISON_ONLY ? IDS.filter((x) => ['G2-872', 'G3-930', 'G3-937'].includes(x)) : Object.keys(types)) {
    const t = types[id]; if (!t) continue;
    const items = []; const pairs = {}; const sig = {};
    for (const lv of [1, 2, 3]) {
      const faults = []; let prev = null; pairs[lv] = [];
      sig[lv] = { choose: 0, produce: 0, words: 0, own: 0, open: 0, kinds: 0, boxPages: 0, circlePages: 0, n: 0, plan: JSON.stringify(F.typeBank(id).plan[lv]) };
      for (let s = 1; s <= SEEDS; s++) {
        let b; try { b = buildPage(t, lv, s); } catch (e) { faults.push(`seed ${s}: ${e.message}`); continue; }
        pages++;
        { const $ = cheerio.load(b.html, null, false); const g = sig[lv]; g.n++;
          $('[data-c3-item]').each((i, e) => { const o = $(e).find('[data-c3-opt]'); if (!o.length) g.produce += 1; else g.choose += o.length; });
          g.words += norm($('.t2-read, .t2-word, .t2-title').map((i, e) => $(e).text()).get().join(' ')).split(' ').filter(Boolean).length;
          g.own += $('[data-dk-writerow]').length; g.open += $('[data-t2-record]').length;
          g.boxPages += $('.c3-opt').length ? 1 : 0; g.circlePages += $('.c3-chip, .t2-pick, [data-tx-dir]').length ? 1 : 0;
          g.kinds += new Set($('[data-tx-part]').map((i, e) => $(e).attr('data-tx-part').split(':')[0]).get().filter((k) => k !== 'learn')).size; }
        for (const x of pageFaults(id, lv, b, items, F.typeBank)) faults.push(`seed ${s}: ${x}`);
        let words = []; try { words = t.levelSetWords(b.meta) || []; } catch (e) { faults.push(`seed ${s}: levelSetWords throws`); }
        if (!words.length) faults.push(`seed ${s}: no level-set words`);
        const kv = keyVector(b.html);
        if (s % 2 === 0 && prev) pairs[lv].push({ same: b.html === prev.html || (kv === prev.kv && prev.text === norm(b.html.replace(/<[^>]+>/g, ' '))), keyed: !!kv });
        prev = { kv, html: b.html, text: norm(b.html.replace(/<[^>]+>/g, ' ')) };
      }
      ok(!faults.length, `${id} L${lv} pages (${SEEDS} seeds): ${[...new Set(faults.map((x) => x.replace(/^seed \d+: /, '')))].slice(0, 4).join(' | ')} [${faults.length}]`);
    }
    const insOf = (lv) => { try { return withLevelInstruction(resolveStrings(id, 'en', t), id, lv, 'en').instruction; } catch (e) { return ''; } };
    const vf = verbFaults(id, sig, insOf);
    ok(!vf.length, vf.join(' | '));
    const rf = riseFaults(id, sig);
    ok(!rf.length, rf.join(' | '));
    TELL[id] = { items, pairs, sig };
    const tf = tellFaults(id, items, pairs);
    ok(!tf.length, tf.join(' | '));
  }
  console.log(`pages: ${pages} built and checked`);

  // 6a. poisons that need no browser, each against its clean control
  let poisons = 0, killed = 0;
  const judge = (name, faults, re) => { poisons++; const hit = faults.some((x) => re.test(x)); if (hit) killed++; ok(hit, `POISON ${name} survived (${faults.slice(0, 2).join(' | ') || 'no fault'})`); };
  const clean = (name, faults) => ok(!faults.length, `CONTROL ${name} is not clean: ${faults.slice(0, 2).join(' | ')}`);
  if (!NO_POISON) {
    const copy = (id) => JSON.parse(JSON.stringify(F.typeBank(id)));
    const with1 = (id, fn) => { const b = copy(id); fn(b); return (x) => (x === id ? b : F.typeBank(x)); };
    clean('C0 the bank', bankFaults(F.typeBank));
    judge('B1 a contraction keyed to the wrong two words', bankFaults(with1('G3-931', (b) => { const x = b.choose.items[0]; const r = x.right; x.right = x.wrong[0]; x.wrong[0] = r; })), /is “would not” for the gate/);
    judge('B2 an abbreviation keyed wrong', bankFaults(with1('G3-931', (b) => { const x = b.choose2.items[0]; const r = x.right; x.right = x.wrong[0]; x.wrong[0] = r; })), /“Dr\.” is “Doctor” for the gate/);
    judge('B3 a silent letter keyed wrong', bankFaults(with1('G2-872', (b) => { const x = b.choose.items[0]; const r = x.right; x.right = x.wrong[0]; x.wrong[0] = r; })), /the silent letter of “knife” is k/);
    judge('B4 a syllable split keyed wrong', bankFaults(with1('G2-873', (b) => { const x = b.choose.items[0]; const r = x.right; x.right = x.wrong[1]; x.wrong[1] = r; })), /“rabbit” splits rab-bit for the gate/);
    judge('B5 a homophone hint that is no homophone', bankFaults(with1('G3-933', (b) => { b.spell.items[0].hint = 'pain'; })), /are not homophones for the gate/);
    judge('B6 the right answer among the wrong', bankFaults(with1('G2-868', (b) => { const k = Object.keys(b).find((x) => /^choose/.test(x)); b[k].items[0].wrong[0] = b[k].items[0].right; })), /the right answer among the wrong/);
    judge('B7 a text question with its right answer among the wrong', bankFaults(with1('G3-941', (b) => { const q = b.text.texts[0].qs[0]; q.wrong[1] = q.right; })), /the right answer among the wrong/);
    judge('B8 a straight quote in a text', bankFaults(with1('G2-867', (b) => { b.text.texts[0].lines[0] += ' "Hi," she said.'; })), /a straight quote/);
    judge('B9 “parents” alone', bankFaults(with1('G1-893', (b) => { b.teach += ' Send it home to parents.'; })), /“parent” without “or caregiver”/);
    judge('B10 a TEKS line of another grade', bankFaults(with1('G3-945', (b) => { b.lines = 'ELAR.2.9.D.iii text structure.'; })), /G3-945: no TEKS lines of its grade/);
    judge('B11 a match that lists its own answer as also', bankFaults(with1('G2-877', (b) => { b.match.items[0].also.push(b.match.items[0].b); })), /lists its own answer as also/);
    judge('B12 “tick” in a lead', bankFaults(with1('G3-935', (b) => { const k = Object.keys(b).find((x) => b[x] && b[x].lead); b[k].lead = 'Tick the box.'; })), /British “tick”/);
    const RAW = require(path.join(WG, 'data', 'curr-en', 'tx4.js'));
    const rawWith = (id, fn) => { const b = JSON.parse(JSON.stringify(RAW[id])); fn(b); return { [id]: b }; };
    clean('C0b the factory bank rules', F.bankFaults(RAW));
    judge('B13 two levels with the same plan', F.bankFaults(rawWith('G2-866', (b) => { b.plan[2] = b.plan[1]; })), /two levels with the same plan/);
    judge('B14 a picture that is not in the library', F.bankFaults(rawWith('G2-872', (b) => { b.spell.items[0].pic = 'kitchen tools/unicornknife'; })), /no library picture/);
    judge('B15 evidence that is not in the text', F.bankFaults(rawWith('G3-941', (b) => { b.text.texts[0].qs[0].ev = 'a sentence no text has'; })), /is not in the text/);
    judge('B16 a writing prompt without its key', F.bankFaults(rawWith('G3-933', (b) => { delete b.write.frames[1].accept; })), /has no key of its own/);
    judge('B17 a changed sound keyed to another word', bankFaults(with1('G1-882', (b) => { const x = b.choose2.items[1]; const r = x.right; x.right = x.wrong[0]; x.wrong[0] = r; })), /makes \/b-i-g\/ for the gate/);
    judge('B18 a wrong word with the same sounds as the answer (the review’s “son”)', bankFaults(with1('G1-882', (b) => { b.choose2.items.push({ s: 'Say bun. Change /b/ to /s/. What word?', right: 'sun', wrong: ['son', 'bun'] }); })), /“son” is a second right answer/);
    judge('B19 a picture change the sounds do not make', bankFaults(with1('G1-882', (b) => { b.pick.items[0].q = 'Say log. Change /l/ to /f/. What word?'; })), /makes \/f-o-g\/ for the gate/);
    // the page checks
    const page = (id, lv, s = 1) => buildPage(types[id] || loadType(id), lv, s);
    const spoil = (built, fn) => { const $ = cheerio.load(built.html, null, false); fn($); return { ...built, html: $.html() }; };
    const PF = (id, lv, built, bankOf = F.typeBank) => pageFaults(id, lv, built, null, bankOf);
    const swapRight = ($, it) => { const w = it.find('[data-c3-right="0"]').first(); it.find('[data-c3-right="1"]').attr('data-c3-right', '0'); w.attr('data-c3-right', '1'); it.attr('data-c3-key', w.attr('data-c3-opt')); };
    const cl = page('G2-872', 2); clean('C1 G2-872 L2', PF('G2-872', 2, cl));
    judge('P1 two right options', PF('G2-872', 2, spoil(cl, ($) => { $('[data-tx-part^="choose"] [data-c3-item]').first().find('[data-c3-right="0"]').first().attr('data-c3-right', '1'); })), /not one right option \(2\)/);
    judge('P2 no right option', PF('G2-872', 2, spoil(cl, ($) => { $('[data-c3-item]').first().find('[data-c3-right="1"]').attr('data-c3-right', '0'); })), /not one right option \(0\)/);
    judge('P3 a key that is not the right option', PF('G2-872', 2, spoil(cl, ($) => { $('[data-c3-item]').first().attr('data-c3-key', 'nothing'); })), /is not the right option/);
    judge('P4 a wrong silent letter marked right, key and all (bank and gate)', PF('G2-872', 2, spoil(cl, ($) => swapRight($, $('[data-tx-part^="choose"] [data-c3-item]').first()))), /is not the gate's answer/);
    judge('P5 an item without its key', PF('G2-872', 2, spoil(cl, ($) => { $('[data-c3-item]').first().attr('data-c3-key', ''); })), /no key/);
    judge('P6 an option twice', PF('G2-872', 2, spoil(cl, ($) => { const o = $('[data-tx-part^="choose"] [data-c3-item]').first().find('[data-c3-opt]'); $(o[1]).attr('data-c3-opt', $(o[0]).attr('data-c3-opt')); })), /an option twice/);
    judge('P7 British "tick" on the page', PF('G2-872', 2, spoil(cl, ($) => { $('.t2-read').first().append(' Tick the box.'); })), /British "tick"/);
    judge('P8 straight quotes', PF('G2-872', 2, spoil(cl, ($) => { $('.t2-read').first().append(' "Yes" he said.'); })), /straight quotes/);
    judge('P8c title underscores printed', PF('G2-872', 2, spoil(cl, ($) => { $('.t2-read').first().append(' _Desert Animals_ is a book.'); })), /title underscores printed/);
    judge('P8b markdown stars printed', PF('G2-872', 2, spoil(cl, ($) => { $('.t2-read').first().append(' **Paraphrase:**'); })), /markdown stars/);
    judge('P9 a space before a period', PF('G2-872', 2, spoil(cl, ($) => { $('.t2-read').first().append(' We read .'); })), /space before a punctuation/);
    judge('P10 a missing value printed', PF('G2-872', 2, spoil(cl, ($) => { $('.t2-read').first().append(' undefined'); })), /missing value/);
    judge('P11 a picture not in the library', PF('G2-872', 2, spoil(cl, ($) => { $('[data-c3-pic]').first().attr('data-c3-pic', 'kitchen tools/unicornknife'); })), /not in the library/);
    judge('P12 the spelling word keyed wrong', PF('G2-872', 2, spoil(cl, ($) => { $('[data-tx-part^="spell"] [data-c3-item]').first().attr('data-c3-key', 'nife'); })), /is not the gate's answer/);
    judge('P13 the chips of a part headed “Check”', PF('G2-872', 2, spoil(cl, ($) => { $('[data-tx-part^="choose"]').prev().find('.l2-head, .t2-read').first().text('Check the silent letter.'); $('[data-tx-part^="choose"]').prev().append('<span class="l2-head">Check the silent letter.</span>'); })), /“Check” over word chips/);
    // a question of a text: evidence and its key
    const ct = page('G3-941', 2); clean('C2 G3-941 L2 (a story and its questions)', PF('G3-941', 2, ct));
    judge('P14 a text question keyed wrong', PF('G3-941', 2, spoil(ct, ($) => swapRight($, $('[data-tx-part^="tq"] [data-c3-item]').first()))), /is not the bank's answer/);
    judge('P15 the words that answer it cut from the text', PF('G3-941', 2, spoil(ct, ($) => { $('[data-tx-part^="text:"] .t2-read').each((i, e) => $(e).text('A line.')); })), /is not printed in/);
    judge('P16 a question twice', PF('G3-941', 2, spoil(ct, ($) => { const q = $('[data-tx-part^="tq"] [data-tx-line]'); $(q[1]).text($(q[0]).text()); })), /question twice|is not one of/);
    // the map
    const cm = page('G3-930', 2); clean('C3 G3-930 L2 (the town map)', PF('G3-930', 2, cm));
    judge('P17 a walk keyed to the wrong place', PF('G3-930', 2, spoil(cm, ($) => swapRight($, $('[data-tx-part^="mapq"] [data-c3-item]').first()))), /is not the gate's answer/);
    judge('P18 two blocks of the printed map swapped', PF('G3-930', 2, spoil(cm, ($) => { const b = $('[data-tx-place]'); const a0 = $(b[0]).attr('data-tx-place'); $(b[0]).attr('data-tx-place', $(b[1]).attr('data-tx-place')); $(b[1]).attr('data-tx-place', a0); })), /not on the map printed/);
    let p19 = null;
    for (let sd = 1; sd <= 80 && !p19; sd++) {
      const b = page('G3-930', 2, sd); const $ = cheerio.load(b.html, null, false);
      $('[data-tx-part^="mapq"] [data-c3-item]').each((i, e) => {
        if (p19) return;
        const c = calcOf($, e); if (c.ask !== 'pass') return;
        const W0 = ownWalk(c.grid, c.start, c.legs); const k = $(e).attr('data-c3-key');
        const other = [W0.start, ...W0.passed, W0.end].find((x) => x !== k && !$(e).find('[data-c3-opt]').toArray().some((o) => $(o).attr('data-c3-opt') === x));
        if (!other) return;
        $(e).find('[data-c3-right="0"]').first().attr('data-c3-opt', other); p19 = { ...b, html: $.html() };
      });
    }
    ok(p19, 'POISON P19 found no page to spoil');
    if (p19) judge('P19 a wrong option that is on the walk too', PF('G3-930', 2, p19), /is on the walk too/);
    // ABC order
    const ca = page('G3-937', 2); clean('C4 G3-937 L2 (ABC order)', PF('G3-937', 2, ca));
    judge('P20 two ABC places swapped', PF('G3-937', 2, spoil(ca, ($) => { const n = $('[data-tx-nbox][data-c3-item]'); const a0 = $(n[0]).attr('data-c3-key'); $(n[0]).attr('data-c3-key', $(n[1]).attr('data-c3-key')); $(n[1]).attr('data-c3-key', a0); })), /is not the gate's answer/);
    // counting words, sounds, directions, the picture dictionary, the misspelled word
    const cc = page('K-835', 2); clean('C5 K-835 L2 (count the words)', PF('K-835', 2, cc));
    judge('P21 a word count keyed one off', PF('K-835', 2, spoil(cc, ($) => swapRight($, $('[data-tx-part^="count"] [data-c3-item]').first()))), /is not the gate's answer/);
    judge('P22 the spoken sentence printed for the child', PF('K-835', 2, spoil(cc, ($) => { const c = JSON.parse($('[data-tx-calc]').first().attr('data-tx-calc')); $('.t2-read').first().append(' ' + c.s); $('[data-tx-part^="count"]').append(`<span class="t2-read">${c.s}</span>`); })), /printed for the child/);
    const cs = page('G1-882', 2); clean('C6 G1-882 L2 (a sound changed)', PF('G1-882', 2, cs));
    judge('P23 a changed sound keyed to another word', PF('G1-882', 2, spoil(cs, ($) => swapRight($, $('[data-tx-part^="choose"] [data-c3-item]').first()))), /is not the gate's answer/);
    judge('P23b a spoken change keyed to another picture', PF('G1-882', 2, spoil(cs, ($) => swapRight($, $('[data-tx-part^="pick"] [data-c3-item]').first()))), /is not the gate's answer/);
    const cd = page('K-830', 2); clean('C7 K-830 L2 (directions)', PF('K-830', 2, cd));
    judge('P24 a row of directions keyed with another mark', PF('K-830', 2, spoil(cd, ($) => { const it = $('[data-tx-dir]').first(); it.attr('data-c3-key', it.attr('data-c3-key').replace(/circled|a line under|an X on/, 'nothing on')); })), /is not the gate's answer/);
    const cx = page('K-838', 2); clean('C8 K-838 L2 (picture dictionary)', PF('K-838', 2, cx));
    judge('P25 a dictionary letter keyed wrong', PF('K-838', 2, spoil(cx, ($) => swapRight($, $('[data-tx-part^="dict"] [data-c3-item]').filter((i, e) => $(e).find('[data-c3-opt]').length).first()))), /is not the gate's answer/);
    const cf = page('K-846', 2); clean('C9 K-846 L2 (the misspelled word)', PF('K-846', 2, cf));
    judge('P26 a word spelled right keyed as the misspelled one', PF('K-846', 2, spoil(cf, ($) => swapRight($, $('[data-tx-part^="fix"] [data-c3-item]').filter((i, e) => $(e).find('[data-c3-opt]').length).first()))), /is not the gate's answer|is not the bank's/);
    // the child's own part and the teacher page
    const cw = page('G3-933', 3); clean('C10 G3-933 L3 (with a write part)', PF('G3-933', 3, cw));
    judge('P27 a record part with a right answer', PF('G3-933', 3, spoil(cw, ($) => { $('[data-t2-record]').first().append('<span data-c3-opt="x" data-c3-right="1"></span>'); })), /record part carries a right answer/);
    judge('P28 an open part without “Accept:” for the teacher', PF('G3-933', 3, { ...cw, extra: cw.extra.map((p) => ({ ...p, bodyHtml: p.bodyHtml.replace(/Accept: /g, 'Take: ') })) }), /has no “Accept:”/);
    judge('P29 a teacher page without its key', PF('G3-933', 3, { ...cw, extra: cw.extra.map((p) => ({ ...p, bodyHtml: p.bodyHtml.replace(/>Key</g, '>More<') })) }), /teacher page has no key/);
    judge('P30 a teacher page without its TEKS line', PF('G3-933', 3, { ...cw, extra: cw.extra.map((p) => ({ ...p, bodyHtml: p.bodyHtml.replace(/ELAR\./g, 'TX ') })) }), /names no TEKS line/);
    const ck = page('K-832', 1); clean('C11 K-832 L1 (a Kindergarten text)', PF('K-832', 1, ck));
    judge('P31 a Kindergarten text without “read aloud”', PF('K-832', 1, spoil(ck, ($) => { $('[data-tx-part^="text:"]').find('*').filter((i, e) => /Your teacher reads this aloud/.test($(e).text()) && !$(e).children().length).text(''); })), /without “Your teacher reads this aloud”/);
    // the review round of 2026-12-15: a word to spell printed elsewhere, a dictation word off the teacher page, a right spelling
    // printed in another sentence, a rule word the child did not fix, a double period on the teacher page, an ABC lead that counts wrong
    const cp = page('G3-932', 3); clean('C12 G3-932 L3 (syllables, then spelling)', PF('G3-932', 3, cp));
    judge('P32 a word to spell printed elsewhere on the page', PF('G3-932', 3, spoil(cp, ($) => { const w = $('[data-tx-part^="spell"] [data-tx-word]').first().attr('data-tx-word'); $('[data-tx-part^="choose"] [data-tx-line]').first().append(' ' + w); })), /to spell is printed elsewhere/);
    const cy = page('G3-931', 3); clean('C13 G3-931 L3 (dictation)', PF('G3-931', 3, cy));
    judge('P33 a dictation word without its line on the teacher page', PF('G3-931', 3, { ...cy, extra: cy.extra.map((p) => ({ ...p, bodyHtml: p.bodyHtml.replace(/Write the short form of|Write [a-z]+: /g, 'Say') })) }), /to write is not on the teacher page/);
    judge('P34 a right spelling printed in another sentence', PF('K-846', 2, spoil(cf, ($) => { const r = $('[data-tx-part^="fix"] [data-tx-fix]'); const good = JSON.parse($(r[0]).attr('data-tx-fix'))[1]; $(r[1]).find('[data-tx-line]').first().append(' ' + good); })), /is printed in another sentence/);
    const cr = page('G3-935', 1); clean('C14 G3-935 L1 (proofread, then the rule)', PF('G3-935', 1, cr));
    judge('P35 a rule word the child did not fix', PF('G3-935', 1, spoil(cr, ($) => { $('[data-tx-fix]').first().attr('data-tx-fix', JSON.stringify(['zzz', 'zz'])); })), /is not one the child fixed|is not the bank's/);
    judge('P36 a double period on the teacher page', PF('G3-933', 3, { ...cw, extra: cw.extra.map((p) => ({ ...p, bodyHtml: p.bodyHtml.replace(/Accept: ([^<]*?)\./, 'Accept: $1..') })) }), /double period/);
    const c3 = page('G3-937', 3); clean('C15 G3-937 L3 (four words)', PF('G3-937', 3, c3));
    judge('P37 an ABC lead that numbers fewer boxes than words', PF('G3-937', 3, spoil(c3, ($) => { const h = $('[data-tx-part^="abc"]').first().prev(); h.find('*').addBack().contents().filter((i, e) => e.type === 'text' && /Write 1, 2, 3, 4/.test(e.data)).each((i, e) => { e.data = e.data.replace('Write 1, 2, 3, 4', 'Write 1, 2, 3'); }); })), /the ABC lead numbers/);
    // the tells
    const tk = Object.keys(TELL).find((x) => TELL[x].items.filter((i) => !i.fixed).length >= 200);
    const tc = TELL[tk] || { items: [], pairs: {} };
    clean('C12 the tells of a clean type', tellFaults('T', tc.items, tc.pairs));
    judge('T1 the right option always first', tellFaults('T', tc.items.map((x) => ({ ...x, right: 0, fixed: false })), {}), /sits at place 1 of/);
    judge('T2 the right option never first', tellFaults('T', tc.items.map((x) => ({ ...x, right: x.opts.length - 1, fixed: false })), {}), /sits at place 1 of .* in 0 %/);
    judge('T3 the right option always the longest', tellFaults('T', Array.from({ length: 120 }, () => ({ opts: ['a short one', 'a much longer right answer here', 'tiny one'], right: 1, fixed: false })), {}), /is the longest in 100 %/);
    judge('T4 one sorting column nearly always right', tellFaults('T', Array.from({ length: 100 }, () => ({ opts: ['fable', 'myth'], right: 0, fixed: true })), {}), /"fable" is right in 100 %/);
    judge('T5 copies 1 and 2 alike', tellFaults('T', [], { 1: [{ same: true, keyed: true }, { same: false, keyed: true }] }), /copies 1 and 2 carry the same key pattern/);
    judge('T6 later copies alike', tellFaults('T', [], { 2: [{ same: false, keyed: true }].concat(Array.from({ length: 20 }, (_, i) => ({ same: i < 10, keyed: true }))) }), /later pairs of copies/);
    const sg = tc.sig;
    if (sg) {
      clean('C13 the levels of a clean type', riseFaults('T', sg));
      judge('T7 level 2 the same page as level 1', riseFaults('T', { ...sg, 2: sg[1] }), /level 2 asks no more than level 1/);
      judge('T8 level 3 asks less than level 2', riseFaults('T', { ...sg, 3: { choose: 0, produce: 0, words: 0, own: 0, open: 0, kinds: 0, n: 1, plan: 'x' } }), /level 3 asks no more than level 2/);
      const vI = (lv) => ['', 'Read and circle.', 'Read and check.', 'Read and write.'][lv];
      clean('C14 the verbs of the level instructions', verbFaults('T', { 1: { n: 4, boxPages: 0, circlePages: 4 }, 2: { n: 4, boxPages: 4, circlePages: 0 }, 3: { n: 4, boxPages: 1, circlePages: 2 } }, vI));
      judge('T9 every copy has check boxes, the instruction says circle', verbFaults('T', { 1: { n: 4, boxPages: 4, circlePages: 0 }, 2: { n: 4, boxPages: 4, circlePages: 0 }, 3: { n: 4, boxPages: 1, circlePages: 2 } }, vI), /T L1: every copy has check boxes/);
      judge('T10 the instruction says circle, nothing to circle', verbFaults('T', { 1: { n: 4, boxPages: 2, circlePages: 0 }, 2: { n: 4, boxPages: 4, circlePages: 0 }, 3: { n: 4, boxPages: 1, circlePages: 2 } }, vI), /T L1: the instruction says circle, no copy/);
    }
  }

  // 5. render
  let swept = 0;
  if (!NO_RENDER) {
    const puppeteer = require(require.resolve('puppeteer', { paths: [WG] }));
    const { renderInstance } = require(path.join(WG, 'render', 'render-instance.js'));
    const OUTD = path.join(require('os').tmpdir(), 'verify-curr-en-tx4');
    fs.mkdirSync(OUTD, { recursive: true });
    const browser = await puppeteer.launch({ headless: 'new' });
    const page = await browser.newPage();
    const swap = async (html, extra) => {
      await page.evaluate((h, xs) => { document.querySelector('main.ws-body').innerHTML = h; const ex = [...document.querySelectorAll('[data-lcs-extra-page]')]; ex.forEach((e, i) => { const body = e.querySelector('main') || e; if (xs[i] != null && body) body.innerHTML = xs[i]; }); }, html, extra || []);
      await page.evaluate(() => Promise.all([...document.images].map((im) => (im.complete ? 1 : new Promise((r) => { im.onload = im.onerror = r; })))));
      await page.evaluate(() => document.fonts.ready.then(() => 1));
    };
    const strsOf = (id, t, lv) => withLevelInstruction(resolveStrings(id, 'en', t), id, lv, 'en');
    try {
      for (const id of POISON_ONLY ? [] : Object.keys(types)) {
        const t = types[id];
        for (const lv of [1, 2, 3]) {
          for (let v = 1; v <= 2; v++) {
            const base = `${id}-L${lv}-v${v}`;
            let r; try { r = await renderInstance({ type: t, theme: null, difficulty: lv, locale: 'en', strings: strsOf(id, t, lv), variant: v, page, outDir: OUTD, baseName: base }); } catch (e) { ok(false, `${base}: ${e.message}`); continue; }
            const bad = [].concat(r.qa.lints || [], r.qa.verify || []);
            ok(!bad.length, `${base}: ${bad.slice(0, 3).join(' | ')}`);
            for (const x of fs.readdirSync(OUTD).filter((n) => n.startsWith(base))) try { fs.unlinkSync(path.join(OUTD, x)); } catch (e) {}
          }
          const seen = new Set(); const faults = [];
          for (let s = 1; s <= SWEEP; s++) {
            const b = buildPage(t, lv, s);
            const h = crypto.createHash('sha1').update(b.html).digest('hex');
            if (seen.has(h)) continue; seen.add(h);
            await swap(b.html, b.extra.map((x) => x.bodyHtml));
            for (const x of await t.verify(page)) faults.push(`seed ${s}: ${x}`);
          }
          swept += seen.size;
          ok(!faults.length, `${id} L${lv} layout sweep (${seen.size} distinct): ${[...new Set(faults.map((x) => x.replace(/^seed \d+: /, '')))].slice(0, 4).join(' | ')} [${faults.length}]`);
        }
        process.stdout.write(id + ' ');
      }
      // 6b. render poisons: a page spoiled in the browser must fail its verify, each against the clean page
      if (!NO_POISON) {
        let t, base, baseX;
        const set = async (id, lv) => { t = types[id] || loadType(id); await renderInstance({ type: t, theme: null, difficulty: lv, locale: 'en', strings: strsOf(id, t, lv), variant: 1, page, outDir: OUTD, baseName: 'poison-' + id }); base = await page.evaluate(() => document.querySelector('main.ws-body').innerHTML); baseX = await page.evaluate(() => [...document.querySelectorAll('[data-lcs-extra-page]')].map((e) => (e.querySelector('main') || e).innerHTML)); await swap(base, baseX); clean(`CR ${id} L${lv} in the browser`, await t.verify(page)); };
        const RP = async (name, fn, re) => { await swap(base, baseX); await page.evaluate(fn); judge(name, await t.verify(page), re); };
        await set('G2-872', 2);
        await RP('R1 the page too tall (a part grown by 200 px)', () => { const c = document.querySelector('[data-dk^="c3-tx4-"] [data-dk-box]'); c.style.marginTop = '200px'; }, /stack is \d+ px|exceeds|footer/);
        await RP('R2 the page too short (only its first part left)', () => { const ps = [...document.querySelectorAll('[data-tx-part]')]; ps.slice(1).forEach((c) => c.remove()); [ps[0], ...ps[0].querySelectorAll('*')].forEach((e) => { e.style.flexGrow = '0'; }); let a = ps[0].parentElement; while (a && !a.matches('[data-dk]')) { a.style.flexGrow = '0'; a.style.justifyContent = 'flex-start'; a = a.parentElement; } }, /stack is \d+ px/);
        await RP('R3 a reading line below its size', () => { document.querySelector('.t2-read').style.fontSize = '11px'; }, /reading line below/);
        await RP('R4 a word writing row too narrow', () => { const r = document.querySelector('[data-tx-part^="spell:"] [data-dk-writerow]'); r.style.width = '90px'; }, /writing row \d+ px wide/);
        await RP('R5 a sentence over four lines', () => { const e = [...document.querySelectorAll('[data-tx-line]')].sort((p, q) => q.textContent.length - p.textContent.length)[0]; e.style.width = '30px'; }, /runs over four lines/);
        await RP('R6 a picture shrunk to 20 px', () => { const im = document.querySelector('[data-dk^="c3-tx4-"] img'); im.style.width = '20px'; im.style.height = '20px'; im.style.minWidth = '0'; }, /a picture 20 px wide/);
        await set('G3-933', 3);
        await RP('R7 a writing row too low for a child', () => { const r = document.querySelector('[data-t2-record] [data-dk-writerow]'); r.style.height = '20px'; r.style.overflow = 'hidden'; }, /writing row \d+ px tall/);
        await RP('R8 a record part with a right answer', () => { document.querySelector('[data-t2-record]').dataset.c3Right = '1'; }, /record part carries a right answer/);
        await RP('R9 a check box below 22 px', () => { const s = document.querySelector('.c3-opt svg'); if (s) s.style.width = '12px'; else { const d = document.createElement('span'); d.className = 'c3-opt'; d.innerHTML = '<svg width="12" height="12"></svg>'; document.querySelector('[data-tx-part]').appendChild(d); } }, /check box below 22/);
        await set('G3-930', 2);
        await RP('R10 a place name moved out of its block', () => { const tx = [...document.querySelectorAll('[data-tx-art="town-map"] text')].find((x) => !x.closest('[data-tx-compass]')); tx.setAttribute('x', String(Number(tx.getAttribute('x')) + 2000)); }, /runs out of its block/);
        await RP('R10b a compass letter cut off', () => { const e = [...document.querySelectorAll('[data-tx-compass] text')].find((x) => x.textContent === 'E'); e.setAttribute('x', String(Number(e.getAttribute('x')) + 60)); }, /compass letter runs out/);
        await set('G2-866', 3);
        await RP('R11 a verse that wraps', () => { const v = [...document.querySelectorAll('[data-tx-verse]')].sort((p, q) => q.textContent.length - p.textContent.length)[0]; v.style.whiteSpace = 'normal'; v.style.width = '40px'; }, /verse wraps/);
        await set('K-830', 2);
        await RP('R12 a direction picture shrunk', () => { const im = document.querySelector('[data-tx-dir] img'); im.style.width = '40px'; im.style.height = '40px'; im.style.minWidth = '0'; }, /direction picture below 60/);
      }
    } finally { await browser.close(); try { fs.rmSync(OUTD, { recursive: true, force: true }); } catch (e) {} }
    console.log(`\nrender + layout sweep: ${swept} distinct pages (seeds 1..${SWEEP})`);
  }
  if (!NO_POISON) console.log(`poisons: ${killed} of ${poisons} killed`);
  console.log(`\n${fails.length ? 'FAIL' : 'PASS'} — ${pass} assertions passed, ${fails.length} failed (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  for (const x of fails.slice(0, Number(process.env.GATE_SHOW || 40))) console.log('  x ' + String(x).slice(0, 400));
  process.exit(fails.length ? 1 : 0);
})();
