/**
 * verify-curr-en-tx5.js — the gate of the English Texas batch TX5 (the last K-3 TEKS lines: coins, earth materials, people
 * of Texas and the nation, writers and artists, reading on one's own, cursive answers, liquid volume or weight, health:
 * K-849 … K-854, G1-895 … G1-897, G2-881 … G2-884, G3-949 … G3-955; factory types/_shared/curr-en-tx5.js on top of
 * curr-en-tx4.js, banks data/curr-en/tx5-*.js; 2026-12-15).
 *
 *   node qa/verify-curr-en-tx5.js              registry, bank, 400 seeds a level, tells, level rise, render + layout sweep, poisons
 *   node qa/verify-curr-en-tx5.js --quick      40 seeds, a sweep of 8
 *   node qa/verify-curr-en-tx5.js --poison     the poisons alone, each against its clean control
 *   --only=K-849,G3-951   --no-render   --no-poison   --seeds=N   --sweep=N
 *
 * What it holds that the factory does not: its OWN answer to every question it can work out from what the page prints —
 * the name of each coin drawn (from the coin itself), the coin a row names, how many coins of a kind lie in the tray
 * (counted from the tray printed), and its own sizes of the four U.S. coins (each drawn at its real size); its own tables
 * of what rocks, soil and water are used for, of who did what (Austin, Washington, Columbus, Navarro; Earhart and Carver;
 * Nelson, dePaola, Lomas Garza, Wilder), of the food groups, of which sense a habit protects, of liquid volume against
 * weight (and their units and tools), and of the parts and jobs of four body systems, against which every key of those
 * pages is checked and every wrong option must lose. It also holds the Poison Help number, 911 on every poisoning page,
 * no drug named beyond medicine, pills and cleaners, and no right answer that keeps a secret. Everything else is wired
 * against the bank: the key is the right option, and the right option is the bank's.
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
const F = require(path.join(WG, 'types', '_shared', 'curr-en-tx5.js'));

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
const ALL_IDS = [...range('K', 849, 854), ...range('G1', 895, 897), ...range('G2', 881, 884), ...range('G3', 949, 955)];
const IDS = ALL_IDS.filter((id) => !ONLY.length || ONLY.includes(id));
/** pages that need a note for the teacher: online harm, poisoning and overdose, alcohol and drugs */
const SENSITIVE = new Set(['K-854', 'G1-896', 'G1-897', 'G2-883', 'G3-953', 'G3-955']);
const POISONING = new Set(['G1-897', 'G2-883', 'G3-953']);
/** performance only (the child writes in cursive): no check cards, no keyed item */
const PERFORMANCE = new Set(['G3-951']);

let pass = 0; const fails = [];
const ok = (c, m) => { if (c) pass++; else fails.push(m); };
const norm = (s) => String(s).replace(/[­⁠]/g, '').replace(/\*\*/g, '').replace(/(^|[\s(“‘])_([A-Z][^_]*?)_(?=[\s.,;:!?)”’]|$)/g, '$1$2').replace(/\s+/g, ' ').trim();
const BRITISH_TICK = /\b[Tt]ick (the|a|one|each|every|it|them|your|all|yes|no)\b(?! (bite|you|on|off|in|from|stuck))|\bticked\b|\btick box/;

/* ================================================================ 1. the gate's own facts and answers */
/** the four U.S. coins (U.S. Mint diameters, mm) */
const COIN_MM = { penny: 19.05, nickel: 21.21, dime: 17.91, quarter: 24.26 };
const COIN_PL = { penny: 'pennies', nickel: 'nickels', dime: 'dimes', quarter: 'quarters' };
const POISON_HELP = '1-800-222-1222';
const DRUG_NAMES = /\b(fentanyl|opioids?|heroin|cocaine|meth|methamphetamine|marijuana|cannabis|weed|oxy\w*|xanax|pot brownies?|narcan|naloxone|crack|ecstasy|lsd)\b/i;
/** an ordered table: the first rule whose words a sentence has gives its class (null: the gate cannot tell) */
const classify = (rules) => (s) => { const t = norm(s).toLowerCase(); for (const [re, c] of rules) if (re.test(t)) return c; return null; };
/** SCI.K.11: what a sentence uses */
const EARTH = classify([[/\b(drink|thirsty|wash|bath|pour|watering|swim)/, 'water'], [/\b(plant|seed|grow|flower pot|garden)/, 'soil'], [/\b(wall|campfire|fire|creek|step on|heavy one|blocks|paperweight)/, 'rocks']]);
/** SS.K.2: who did what */
const K_PEOPLE = classify([[/families|father of texas/, 'Austin'], [/president|army/, 'Washington'], [/sailed|ships|1492/, 'Columbus'], [/tejano|san antonio|signed/, 'Navarro']]);
/** SS.2.14: what Earhart did and what Carver did (no pronoun on a card: “she” or “he” would give the answer away) */
const G2_PEOPLE = classify([[/\b(she|he|her|his)\b/, null], [/fly|flying|flew|pilot|plane|atlantic|records/, 'Amelia Earhart'], [/enslaved|peanut|soil|wagon|scientist|farmer|alabama|sweet potato/, 'George Washington Carver']]);
/** SS.3.12: who made a work */
const G3_PEOPLE = classify([[/we are the ship|negro league|african american history/, 'Kadir Nelson'], [/strega nona|bluebonnet/, 'Tomie dePaola'], [/family pictures|tamales|mexican american/, 'Carmen Lomas Garza'], [/little house|pioneer|covered wagon|prairie/, 'Laura Ingalls Wilder']]);
/** HE.K.6.C: the food groups (a noun of a picture or a word) */
const FOOD = { milk: 'dairy', cheese: 'dairy', yogurt: 'dairy', yoghurt: 'dairy', egg: 'protein', eggs: 'protein', 'an egg': 'protein', 'boiled egg': 'protein', fish: 'protein', turkey: 'protein', 'roasted turkey': 'protein', chicken: 'protein', beans: 'protein',
  carrot: 'vegetable', broccoli: 'vegetable', corn: 'vegetable', apple: 'fruit', 'an apple': 'fruit', banana: 'fruit', strawberry: 'fruit', orange: 'fruit',
  candy: 'sometimes', chips: 'sometimes', 'potato chips': 'sometimes', cookie: 'sometimes', donut: 'sometimes', soda: 'sometimes', 'fruit punch': 'sometimes' };
const GROWS = new Set(['dairy', 'protein', 'vegetable', 'fruit']);
const foodOf = (p) => FOOD[String(p).includes('/') ? String(p).split('/').pop().split('=')[0].replace(/_/g, ' ') : String(p)] || FOOD[String(p).split('=').pop()] || null;
const askedGroup = (q) => { const m = /\b(dairy|protein|vegetable|fruit)\b/.exec(q); return m ? m[1] : /\bgrow|strong\b/.test(q) ? 'grow' : null; };
/** HE.2.1: which sense a habit protects; which thing a question asks for */
const SENSE = classify([[/sunglasses|goggles|eyes|look right at|bright sun/, 'sight'], [/volume|headphones|ears|fireworks|loud/, 'hearing'], [/sniff|smoke|smell/, 'smell'], [/\beat\b|food|sip|soup|taste/, 'taste'], [/sunscreen|oven mitt|hot pan|skin/, 'touch']]);
const GUARD = classify([[/bright sun.*eyes|eyes.*bright sun/, 'sunglasses'], [/pool/, 'goggles'], [/hot pan/, 'oven mitt'], [/sunburn|skin/, 'sunscreen'], [/face and neck|shades your face/, 'sun hat']]);
/** 3.7.D: liquid volume, weight or length; units and tools */
const MEASURE = classify([[/how long|how tall|how far/, 'length'], [/heavy|heavier|lighter|weigh/, 'weight'], [/how much (water|milk|juice|soup|lemonade|gas|liquid)|hold|fits|fill|pour|milk|juice/, 'volume']]);
const UNIT = { cups: 'volume', quarts: 'volume', gallons: 'volume', milliliters: 'volume', liters: 'volume', ounces: 'weight', pounds: 'weight', grams: 'weight', kilograms: 'weight', meters: 'length', inches: 'length', feet: 'length',
  'a measuring cup': 'volume', 'a scale': 'weight', 'a bathroom scale': 'weight', 'a ruler': 'length', 'a tape measure': 'length', 'a measuring tape': 'length', 'liquid volume': 'volume', weight: 'weight', length: 'length' };
const measureOf = (o) => UNIT[o] || MEASURE(o);
/** HE.3.1: the system a part or a job belongs to (the order matters: “pull on bones” is the muscles' job) */
const SYSTEM = classify([[/\bpull|muscle|biceps/, 'muscular'], [/heart|blood/, 'circulatory'], [/lung|windpipe|\bair\b|nose|breath/, 'respiratory'], [/skull|\bribs?\b|spine|bone|skeleton|holds? up|protect/, 'skeletal']]);
const SYSTEMS = ['skeletal', 'muscular', 'circulatory', 'respiratory'];
const picNoun = (p) => String(p).split('=')[0].split('/').pop().replace(/_\d+$/, '').replace(/_/g, ' ');
const picLabel = (p) => (String(p).includes('=') ? String(p).split('=').pop() : picNoun(p));

/** the gate's own answer to a closed question of the bank (undefined: the gate holds none, so the bank's stands) */
function ownAnswer(id, kind, x, P) {
  if (id === 'K-850' && kind === 'choose') return EARTH(x.s);
  if (id === 'K-851' && kind === 'choose') return K_PEOPLE(x.s);
  if (id === 'G2-882' && kind === 'sort') return G2_PEOPLE(x.t);
  if (id === 'G3-952' && kind === 'match') return G3_PEOPLE(x.a);
  if (id === 'G2-884' && kind === 'match') return SENSE(x.a);
  if (id === 'G2-884' && kind === 'pick') { const g = GUARD(x.q); return g ? [x.right, ...x.wrong].find((p) => picNoun(p) === g) || '(no ' + g + ')' : null; }
  if (id === 'K-853' && kind === 'pick') {
    const a = askedGroup(x.q); if (!a) return null;
    const fits = [x.right, ...x.wrong].filter((p) => (a === 'grow' ? GROWS.has(foodOf(p)) : foodOf(p) === a));
    return fits.length === 1 ? fits[0] : `(${fits.length} pictures fit “${x.q}”)`;
  }
  if (id === 'G3-949' && kind === 'sort') return { volume: 'liquid volume', weight: 'weight' }[MEASURE(x.t)] || null;
  if (id === 'G3-949' && kind === 'choose') {
    const opts = [x.right, ...x.wrong];
    if (/needs a measurement of (weight|liquid volume)/.test(x.s)) { const want = /weight/.test(x.s) ? 'weight' : 'volume'; const fits = opts.filter((o) => measureOf(o) === want); return fits.length === 1 ? fits[0] : `(${fits.length} options fit)`; }
    const want = MEASURE(x.s); if (!want) return null;
    const fits = opts.filter((o) => UNIT[o] === want); return fits.length === 1 ? fits[0] : `(${fits.length} options are ${want})`;
  }
  if (id === 'G3-954' && kind === 'sort') return SYSTEM(x.t);
  if (id === 'G3-954' && kind === 'choose') {
    const opts = [x.right, ...x.wrong];
    if (SYSTEMS.includes(x.right)) { const c = SYSTEM(x.s); return c; }
    const m = /the (skeletal|muscular|circulatory|respiratory) system/.exec(x.s);
    if (m && /part|has/.test(x.s)) { const fits = opts.filter((o) => SYSTEM(o) === m[1]); return fits.length === 1 ? fits[0] : `(${fits.length} options fit)`; }
    return undefined; // where a part is, what a part does: the bank's
  }
  if (id === 'G3-954' && kind === 'pick') { const m = /the (skeletal|circulatory|respiratory|muscular) system|pull on bones/.exec(x.q); const want = m && m[1] ? m[1] : m ? 'muscular' : null; if (!want) return null; const fits = [x.right, ...x.wrong].filter((p) => SYSTEM(picNoun(p)) === want); return fits.length === 1 ? fits[0] : `(${fits.length} pictures fit)`; }
  return undefined;
}

/* ================================================================ 2. the bank against the gate */
function bankFaults(bankOf) {
  const f = [];
  for (const id of ALL_IDS) {
    let B; try { B = bankOf(id); } catch (e) { f.push(`${id}: no bank`); continue; }
    const g = id.split('-')[0];
    const m = /^(?:(?:SCI|SS|HE|ELAR)\.)?(K|1|2|3)\.\d+(?:\.[A-Z])?\s/.exec(B.lines || '');
    if (!m || m[1] !== (g === 'K' ? 'K' : g.slice(1))) f.push(`${id}: no TEKS line of its grade`);
    if (!B.teach || B.teach.length < 80) f.push(`${id}: no teaching note`);
    if (SENSITIVE.has(id) !== !!B.sensitive) f.push(`${id}: ${SENSITIVE.has(id) ? 'a sensitive page not marked sensitive' : 'marked sensitive, the gate does not hold it so'}`);
    if (SENSITIVE.has(id) && !B.note) f.push(`${id}: a sensitive page without its note for the teacher`);
    const all = [];
    const walkS = (o, at) => {
      if (typeof o === 'string') {
        all.push([o, at]);
        if (/"/.test(o) || /(^|[\s(])'|'([\s).,;:!?]|$)|[A-Za-z]'[A-Za-z]/.test(o)) f.push(`${id} ${at}: a straight quote (${o.slice(0, 40)})`);
        if (/[A-Za-z0-9] [.,;:!?](?![.,;:!?] )/.test(o)) f.push(`${id} ${at}: a space before a punctuation mark (${o.slice(0, 40)})`);
        if (BRITISH_TICK.test(o)) f.push(`${id} ${at}: British “tick” (${o.slice(0, 40)})`);
        if (/\bparents?\b/i.test(o) && !/parents? or caregivers?/i.test(o)) f.push(`${id} ${at}: “parent” without “or caregiver” (${o.slice(0, 40)})`);
        if (/<i>|<em>|font-style/.test(o)) f.push(`${id} ${at}: italics`);
        if (/\.\.(?!\.)/.test(o)) f.push(`${id} ${at}: a double period`);
        if (DRUG_NAMES.test(o)) f.push(`${id} ${at}: a drug named (${o.match(DRUG_NAMES)[0]})`);
        if (/\b(colour|favourite|neighbour|centre|metre|litre|mum|maths)\b/i.test(o)) f.push(`${id} ${at}: British spelling (${o.slice(0, 40)})`);
        return;
      }
      if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) walkS(v, at ? `${at}.${k}` : k);
    };
    walkS(B, '');
    // the Poison Help number: right where it is printed, other numbers only as wrong options
    for (const [s, at] of all) for (const n of s.match(/1-800-\d{3}-\d{4}/g) || []) if (n !== POISON_HELP && !/\.wrong\.\d+$/.test(at)) f.push(`${id} ${at}: the number ${n} is not Poison Help`);
    if (POISONING.has(id)) {
      const txt = all.map(([s]) => s).join(' ');
      if (!txt.includes(POISON_HELP)) f.push(`${id}: a poisoning page without Poison Help ${POISON_HELP}`);
      if (!/\b911\b/.test(txt)) f.push(`${id}: a poisoning page without 911`);
      if (!/trusted adult/.test(txt)) f.push(`${id}: a poisoning page that never says “trusted adult”`);
    }
    for (const [k, P] of Object.entries(B)) {
      if (!P || typeof P !== 'object' || Array.isArray(P) || k === 'plan') continue;
      const kind = k.replace(/\d+$/, '');
      const qs = kind === 'choose' ? P.items.map((x) => [x, x.right, x.wrong]) : kind === 'pick' ? P.items.map((x) => [x, x.right, x.wrong]) : kind === 'match' ? P.items.map((x) => [x, x.b, []]) : kind === 'sort' ? P.cards.map((x) => [x, P.cols[x.c], []]) : [];
      for (const [x, right, wrong] of qs) {
        if (wrong.includes(right)) f.push(`${id} ${k}: the right answer among the wrong (“${right}”)`);
        if (new Set(wrong).size !== wrong.length) f.push(`${id} ${k}: a wrong answer twice`);
        if (/keep (it|this|the) ?(a )?secret|keep the secret/i.test(right)) f.push(`${id} ${k}: a right answer that keeps a secret (“${right}”)`);
        const own = ownAnswer(id, kind, x, P);
        if (own !== undefined && own !== right) f.push(`${id} ${k}: “${norm(x.s || x.q || x.a || x.t)}” is “${own}” for the gate, the bank says “${right}”`);
      }
    }
    // every person the TEKS line names is taught in the box and is the answer of at least one question
    const named = { 'K-851': ['Stephen F. Austin', 'George Washington', 'Christopher Columbus', 'José Antonio Navarro'], 'G2-882': ['Amelia Earhart', 'George Washington Carver'], 'G3-952': ['Kadir Nelson', 'Tomie dePaola', 'Carmen Lomas Garza', 'Laura Ingalls Wilder'] }[id];
    if (named) {
      const box = norm((B.learn && B.learn.lines || []).join(' '));
      const answers = Object.entries(B).filter(([k, P]) => P && typeof P === 'object' && !Array.isArray(P) && /^(choose|sort|match)/.test(k)).flatMap(([k, P]) => (P.items ? P.items.map((x) => x.right || x.b) : P.cards.map((x) => P.cols[x.c])));
      for (const n of named) {
        if (!box.includes(n)) f.push(`${id}: ${n} is not in the box`);
        const last = n.split(' ').pop();
        if (!answers.some((a) => a === n || a === last || a === n.split(' ')[0] + ' ' + last || a.endsWith(last))) f.push(`${id}: ${n} is never the answer of a question`);
      }
      if (id === 'K-851' && !box.includes('sailed from Spain and reached the Americas in 1492')) f.push(`${id}: Columbus without his one plain fact`);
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

function pageFaults(id, lv, built, items, bankOf) {
  const f = [];
  const P = `${id} L${lv}`;
  const B = bankOf(id);
  const $ = cheerio.load(built.html, null, false);
  const root = $('[data-dk^="c3-tx5-"]');
  if (root.length !== 1) return [`${P}: no page root`];
  if (Number(root.attr('data-c3-level')) !== lv) f.push(`${P}: the root says level ${root.attr('data-c3-level')}`);
  const pics = $('[data-c3-pic]').map((i, e) => $(e).attr('data-c3-pic')).get().concat($('.t2-pick[data-c3-opt]').map((i, e) => $(e).attr('data-c3-opt').split('=')[0]).get()).map((p) => p.replace(/^(many:|one:)/, '')).filter((p) => p.includes('/'));
  for (const p of new Set(pics)) if (!picExists(p)) f.push(`${P}: the picture ${p} is not in the library`);
  if (new Set(pics.map(isBw)).size > 1) f.push(`${P}: colour and black-and-white pictures mixed`);
  // every coin drawn at its real size, by the gate's own table
  $('svg[data-tx5-coin]').each((i, s) => {
    const k = $(s).attr('data-tx5-coin');
    if (!COIN_MM[k]) { f.push(`${P}: a coin of no U.S. kind (${k})`); return; }
    if (Number($(s).attr('data-tx5-mm')) !== COIN_MM[k]) f.push(`${P}: a ${k} drawn as ${$(s).attr('data-tx5-mm')} mm (${COIN_MM[k]})`);
    if (Math.abs(Number($(s).attr('width')) - (COIN_MM[k] / 25.4) * 96) > 0.2) f.push(`${P}: a ${k} ${$(s).attr('width')} px wide (${((COIN_MM[k] / 25.4) * 96).toFixed(1)})`);
    if ($(s).find(`[data-s1-coinface="${k}"]`).length !== 1) f.push(`${P}: a ${k} that draws another coin`);
  });
  if (/\d\s*cents?|\bcents?\b|¢|\$\d|\bworth|\bvalue/i.test($('[data-tx-part^="coin"], [data-tx-part^="learncoins"]').map((i, e) => $(e).text()).get().join(' '))) f.push(`${P}: a coin page that gives values (K.4 names the coins only)`);
  const pageText = $.root().text();
  if (/undefined|NaN|\[object/.test(pageText)) f.push(`${P}: a missing value printed on the page`);
  const Xp = cheerio.load(built.extra.map((p) => p.bodyHtml).join(''), null, false);
  const Xt = norm(Xp.root().text());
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
    let bank, own = null;
    if (kind === 'sort' && Pp) {
      const c = Pp.cards.find((x) => (x.t ? norm(x.t) === text : x.pic && x.pic.split('=')[0] === rowPic));
      if (!c) f.push(`${P} ${iid}: the card "${text || rowPic}" is not in the bank`);
      else { bank = opts.length === 2 && opts[0] === 'good' ? (c.c === 0 ? 'good' : 'not') : Pp.cols[c.c]; const o = ownAnswer(id, 'sort', c, Pp); if (o !== undefined) own = o; }
    } else if (kind === 'choose' && Pp) {
      const x = Pp.items.find((y) => norm(y.s) === text);
      if (!x) f.push(`${P} ${iid}: the problem "${text}" is not in the bank`);
      else {
        bank = x.right;
        for (const o of opts) if (o !== x.right && !x.wrong.includes(o)) f.push(`${P} ${iid}: the option "${o}" is not the bank's`);
        const o = ownAnswer(id, 'choose', { ...x, wrong: opts.filter((y) => y !== x.right) }, Pp); if (o !== undefined) own = o;
        (keysOfPart[pool] = keysOfPart[pool] || []).push(key);
      }
    } else if (kind === 'pick' && Pp) {
      const cand = Pp.items.filter((y) => norm(y.q) === text && opts.includes(y.right) && opts.every((o) => o === y.right || y.wrong.includes(o)));
      if (!cand.length) f.push(`${P} ${iid}: the picture question "${text}" is not in the bank`);
      else { bank = cand[0].right; const o = ownAnswer(id, 'pick', { ...cand[0], wrong: opts.filter((y) => y !== cand[0].right) }, Pp); if (o !== undefined) own = o; }
    } else if (kind === 'match' && Pp) {
      const x = Pp.items.find((y) => norm(y.a) === text);
      if (!x) f.push(`${P} ${iid}: the match "${text}" is not in the bank`);
      else {
        bank = x.b;
        for (const o of opts) if (o !== x.b && Pp.items.some((y) => norm(y.a) === text && y.b === o)) f.push(`${P} ${iid}: a second right answer "${o}"`);
        const o = ownAnswer(id, 'match', x, Pp); if (o !== undefined) { own = o; const cls = id === 'G3-952' ? G3_PEOPLE : SENSE; for (const w of opts) if (w !== key && cls(w) && cls(w) === own) f.push(`${P} ${iid}: the option “${w}” also answers “${text}”`); }
      }
    } else if (kind === 'order' && Pp) {
      const onPage = part.find('[data-tx-line]').map((j, e) => norm($(e).text())).get();
      const L = Pp.lists.find((l) => l.steps.length === onPage.length && l.steps.every((s) => onPage.includes(norm(s))));
      if (!L) f.push(`${P} ${iid}: the step "${text}" is not in the bank`);
      else bank = String(L.steps.findIndex((s) => norm(s) === text) + 1);
    } else if (kind === 'coinname') {
      // the name of the coin drawn in the row, read from the coin itself
      const drawn = row.find('svg[data-tx5-coin]').filter((j, s) => !$(s).closest('[data-c3-item]').length).map((j, s) => $(s).find('[data-s1-coinface]').attr('data-s1-coinface')).get();
      if (drawn.length !== 1) f.push(`${P} ${iid}: ${drawn.length} coins in a row that names one`);
      own = drawn[0];
      if (opts.join() !== 'penny,nickel,dime,quarter') f.push(`${P} ${iid}: the names are not the four in their fixed order (${opts.join(', ')})`);
    } else if (kind === 'coinpick') {
      const m = /^Circle the (penny|nickel|dime|quarter)\.$/.exec(text);
      if (!m) f.push(`${P} ${iid}: the row names no coin (“${text}”)`);
      else own = m[1];
      const faces = optEls.map((o) => $(o).find('[data-s1-coinface]').attr('data-s1-coinface'));
      if (faces.join() !== opts.join()) f.push(`${P} ${iid}: an option that draws another coin than it says`);
      if (new Set(faces).size !== faces.length) f.push(`${P} ${iid}: two coins of one kind in a row`);
    } else if (kind === 'cointray') {
      const m = /^How many (pennies|nickels|dimes|quarters)\?$/.exec(text);
      const k = m && Object.keys(COIN_PL).find((x) => COIN_PL[x] === m[1]);
      if (!k) f.push(`${P} ${iid}: the row asks for no kind of coin (“${text}”)`);
      else own = String($('[data-tx5-traycard] svg[data-tx5-coin]').filter((j, s) => $(s).find('[data-s1-coinface]').attr('data-s1-coinface') === k).length);
      if (opts.join() !== '1,2,3,4') f.push(`${P} ${iid}: the counts are not 1 to 4 in order`);
    } else f.push(`${P} ${iid}: an item outside a known part (${kind})`);
    if (bank !== undefined && bank !== key) f.push(`${P} ${iid}: the key "${key}" is not the bank's answer "${bank}"`);
    if (own !== null && own !== undefined && String(own) !== key) f.push(`${P} ${iid}: the key "${key}" is not the gate's answer "${own}"`);
    if (items && opts.length) items.push({ opts, right: rights.indexOf(1), fixed: kind === 'sort' || /^coin/.test(kind) || (kind === 'choose' && !!Pp && new Set(Pp.items.flatMap((y) => [y.right, ...y.wrong])).size <= 4) });
  });
  if ($('[data-tx5-traycard]').length) {
    const n = $('[data-tx5-traycard] svg[data-tx5-coin]').length;
    if (n !== 8) f.push(`${P}: a tray of ${n} coins (8)`);
    const said = JSON.parse($('[data-tx5-tray]').attr('data-tx5-tray') || '{}');
    for (const k of Object.keys(COIN_MM)) { const c = $('[data-tx5-traycard] svg[data-tx5-coin]').filter((j, s) => $(s).find('[data-s1-coinface]').attr('data-s1-coinface') === k).length; if (c !== said[k]) f.push(`${P}: the tray draws ${c} ${COIN_PL[k]}, its data says ${said[k]}`); if (c < 1 || c > 4) f.push(`${P}: ${c} ${COIN_PL[k]} in the tray (1 to 4)`); }
  }
  $('[data-t2-record] [data-c3-right], [data-t2-record][data-c3-right]').each(() => { f.push(`${P}: a record part carries a right answer`); });
  const asked = $('[data-tx-part^="pick"] [data-c3-item], [data-tx-part^="choose"] [data-c3-item], [data-tx-part^="match"] [data-c3-item], [data-tx-part^="coinpick"] [data-c3-item], [data-tx-part^="cointray"] [data-c3-item]').map((i, it) => norm($(it).closest('.l2-card').find('[data-tx-line]').first().text())).get();
  if (new Set(asked).size !== asked.length) f.push(`${P}: a question twice on the page`);
  for (const [pool, ks] of Object.entries(keysOfPart)) {
    const all = B[pool].items;
    const d = new Set(all.map((x) => x.right)).size;
    const cnt = {}; ks.forEach((k) => { cnt[k] = (cnt[k] || 0) + 1; });
    const hi = Math.ceil(ks.length / Math.min(d, ks.length));
    for (const [k, c] of Object.entries(cnt)) if (c > hi) f.push(`${P}: “${k}” is the answer ${c} times in one part`);
  }
  $('[data-tx-part]').filter((i, p) => !$(p).is('[data-t2-record], [data-t2-text]') && !/^(learn)/.test($(p).attr('data-tx-part'))).each((i, p) => {
    const boxes = $(p).find('.c3-opt').length, chips = $(p).find('.c3-chip').length;
    const heads = [norm($(p).prev().text())].concat($(p).find('.l2-head').map((j, e) => norm($(e).text())).get()).join(' | ');
    if (boxes && chips) f.push(`${P}: a ${$(p).attr('data-tx-part').split(':')[0]} part mixes check boxes and chips`);
    if (boxes && /\bCircle\b/.test(heads)) f.push(`${P}: “Circle” over check boxes (${heads.slice(0, 60)})`);
    if (chips && /\bCheck\b/.test(heads)) f.push(`${P}: “Check” over word chips (${heads.slice(0, 60)})`);
  });
  if (!keyed && !PERFORMANCE.has(id)) f.push(`${P}: no keyed item`);
  if (PERFORMANCE.has(id) && keyed) f.push(`${P}: a performance page with keyed items`);
  // the cursive page: the G3-401 family's face, ruling and x-height; a model that is the bank's; a starter per question
  if (id === 'G3-951') {
    const rows = $('.cw-row');
    if (!rows.length) f.push(`${P}: no cursive rows`);
    rows.each((i, r) => { const s = $(r).find('svg[data-lcs-ruling]'); if (s.attr('data-lcs-ruling') !== 'us3' || s.attr('data-lcs-unit') !== 'us-trad' || s.attr('data-lcs-x') !== '16') f.push(`${P}: a cursive row not on us3 ruling, us-trad, x-height 16`); });
    if (!/data-lcs-cursive-face="us-trad"/.test(built.html)) f.push(`${P}: the cursive face is not loaded`);
    const models = $('[data-lcs-cursive]').map((i, e) => $(e).text()).get();
    const P0 = B.cursive;
    if (lv === 1 && models.length !== 1) f.push(`${P}: level 1 with ${models.length} models (1)`);
    if (lv !== 1 && models.length) f.push(`${P}: a model on level ${lv}`);
    for (const m of models) if (!P0.models.some((x) => x.a === m)) f.push(`${P}: the model “${m}” is not the bank's`);
    const qs = $('[data-tx5-cq]').filter((i, e) => $(e).attr('data-tx5-cq') !== 'model').map((i, e) => $(e).attr('data-tx5-cq')).get();
    if (qs.length !== P0.lv[lv].n) f.push(`${P}: ${qs.length} questions (${P0.lv[lv].n})`);
    if (new Set(qs).size !== qs.length) f.push(`${P}: a question twice`);
    const starts = (pageText.match(/Start with:/g) || []).length;
    if (P0.lv[lv].starters ? starts !== qs.length : starts) f.push(`${P}: ${starts} starters for ${qs.length} questions on level ${lv}`);
    if (Number($('[data-tx5-rows]').attr('data-tx5-rows')) !== rows.length) f.push(`${P}: the rows counted and drawn differ`);
  }
  // a reading log: the bank's columns, a model only where the bank gives one
  $('[data-tx5-log]').each((i, lg) => {
    const pool = $(lg).closest('[data-tx-part]').attr('data-tx-part').split(':')[1];
    const L = B[pool].lv[lv];
    const heads = $(lg).children().first().find('.l2-small').map((j, e) => norm($(e).text())).get();
    if (heads.join('|') !== L.cols.map((c) => c.label).join('|')) f.push(`${P}: the log's columns are not the bank's`);
    if (!!L.model !== /model/.test($(lg).parent().text())) f.push(`${P}: a model row where the bank has none, or none where it has one`);
  });
  if (/\.\.(?!\.)/.test(Xt)) f.push(`${P}: a double period on the teacher page`);
  if (!Xp('[data-c3-teacherpage]').length) f.push(`${P}: no teacher page`);
  else {
    if (keyed && !Xp('[data-c3-teacherlabel]').filter((i, e) => /^Key/.test(norm(Xp(e).text()))).length) f.push(`${P}: the teacher page has no key`);
    if (!/(?:(?:SCI|SS|HE|ELAR)\.)?[K123]\.\d+/.test(Xt) || !Xt.includes(norm(B.lines).slice(0, 20))) f.push(`${P}: the teacher page names no TEKS line`);
  }
  if ($('[data-tx-part][data-t2-record]').length && !/Accept: /.test(Xt)) f.push(`${P}: the child’s own part has no “Accept:” for the teacher`);
  if (B.sensitive && !Xp('[data-c3-teacherlabel]').filter((i, e) => /note for the teacher/i.test(Xp(e).text())).length) f.push(`${P}: a sensitive page without its note for the teacher`);
  if (POISONING.has(id) && !(Xt + norm(pageText)).includes(POISON_HELP)) f.push(`${P}: a poisoning page without the Poison Help number`);
  if (POISONING.has(id) && !/\b911\b/.test(Xt + norm(pageText))) f.push(`${P}: a poisoning page without 911`);
  if (DRUG_NAMES.test(pageText + ' ' + Xt)) f.push(`${P}: a drug named on the page`);
  if (BRITISH_TICK.test(pageText + ' ' + Xt)) f.push(`${P}: British "tick" on the page`);
  if (/\w [.,;:!?]/.test(norm(pageText))) f.push(`${P}: a space before a punctuation mark`);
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
  const fixed = items.filter((x) => x.fixed && x.opts.length <= 4);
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
  const EXKEYS = new Set(Object.keys((TAX.axes && TAX.axes['exercise-type']) || {}));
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
  const CHECKS = require(path.join(WG, 'types', '_shared', 'en-check-items-tx5.js'));
  const enChecks = fs.readFileSync(path.join(WG, 'types', '_shared', 'en-checks.js'), 'utf8');
  ok(/require\('\.\/en-check-items-tx5\.js'\)/.test(enChecks), 'en-checks.js does not load en-check-items-tx5.js');
  ok(Object.keys(CHECKS).every((k) => ALL_IDS.includes(k)), 'en-check-items-tx5.js holds cards of another batch');
  for (const id of IDS) {
    let t;
    try { t = loadType(id); } catch (e) { ok(false, `${id}: does not load (${e.message})`); continue; }
    types[id] = t;
    const dir = { K: 'k', G1: 'g1', G2: 'g2', G3: 'g3' }[id.split('-')[0]];
    const fn = fs.readdirSync(path.join(WG, 'types', dir)).find((x) => x.startsWith(id + '-'));
    ok(fn, `${id}: no file in types/${dir}`);
    if (fn) ok(new RegExp(`require\\('\\.\\./_shared/en-checks\\.js'\\)\\.hooks\\(module\\.exports, ["']${id}["']\\)\\);\\s*$`).test(fs.readFileSync(path.join(WG, 'types', dir, fn), 'utf8')), `${id}: the file does not end with its check hook line`);
    ok(t.id === id, `${id}: the module says ${t.id}`);
    ok(JSON.stringify(t.onlyLocales) === '["en"]', `${id}: not English only`);
    ok([1, 2, 3].every((l) => t.difficulty && t.difficulty[l] !== undefined), `${id}: not three levels`);
    ok((slugs.get(t.slug) || []).length === 1, `${id}: the slug ${t.slug} is used by ${(slugs.get(t.slug) || []).join(', ')}`);
    ok(EXKEYS.has(t.exerciseType), `${id}: the exercise type ${t.exerciseType} is not a key of the taxonomy`);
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
    if (PERFORMANCE.has(id)) ok(!its.length, `${id}: a performance-only type with check cards`);
    else ok(its.length >= 6, `${id}: ${its.length} check items (6 or more)`);
    for (const x0 of its) {
      const x = { q: x0[0], right: x0[1], wrong: x0.slice(2) };
      ok(x.q && x.right && x.wrong.length >= 2 && !x.wrong.includes(x.right) && new Set(x.wrong).size === x.wrong.length, `${id}: a check item with its answer twice or among the wrong (${String(x.q).slice(0, 40)})`);
      ok(!/"/.test(x.q + x.right + x.wrong.join('')) && !BRITISH_TICK.test(x.q) && !/(^|\s)_[A-Z]/.test(x.q + x.right), `${id}: a check item with a straight quote, “tick” or title underscores (${String(x.q).slice(0, 40)})`);
      ok(!DRUG_NAMES.test(x.q + x.right + x.wrong.join(' ')), `${id}: a check item names a drug`);
      ok(!/keep (it|this|the) ?(a )?secret|keep the secret/i.test(x.right), `${id}: a check card whose answer keeps a secret`);
      for (const n of (x.q + ' ' + x.right).match(/1-800-\d{3}-\d{4}/g) || []) ok(n === POISON_HELP, `${id}: a check card with a Poison Help number that is not ${POISON_HELP}`);
      if (id === 'G3-954' && SYSTEMS.includes(x.right)) ok(SYSTEM(x.q) === x.right, `${id}: the check card “${x.q}” is ${SYSTEM(x.q)} for the gate`);
      if (id === 'K-850') ok(EARTH(x.q) === x.right, `${id}: the check card “${x.q}” is ${EARTH(x.q)} for the gate`);
      if (id === 'G3-949' && UNIT[x.right] && MEASURE(x.q)) ok(UNIT[x.right] === MEASURE(x.q) && !x.wrong.some((w) => UNIT[w] === MEASURE(x.q)), `${id}: the check card “${x.q}” is ${MEASURE(x.q)} for the gate`);
    }
    const qs = its.map((x0) => x0[0]);
    ok(new Set(qs).size === qs.length, `${id}: a check item twice`);
    if (!PERFORMANCE.has(id)) ok(typeof t.checkPage === 'function', `${id}: no check hook`);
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
  for (const id of POISON_ONLY ? IDS.filter((x) => ['K-849', 'G3-954'].includes(x)) : Object.keys(types)) {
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
          g.own += $('[data-dk-writerow], .cw-row').length; g.open += $('[data-t2-record]').length;
          g.boxPages += $('.c3-opt').length ? 1 : 0; g.circlePages += $('.c3-chip, .t2-pick').length ? 1 : 0;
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
    // a performance page (the child writes): its copies may print the same rows; the tells are about chosen answers
    const tf = tellFaults(id, items, PERFORMANCE.has(id) ? {} : pairs);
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
    const swapBank = (x) => { const r = x.right; x.right = x.wrong[0]; x.wrong[0] = r; };
    clean('C0 the bank', bankFaults(F.typeBank));
    judge('B1 a use of soil keyed to water', bankFaults(with1('K-850', (b) => swapBank(b.choose.items[0]))), /is “soil” for the gate/);
    judge('B2 Washington keyed to Austin', bankFaults(with1('K-851', (b) => { const x = b.choose.items.find((y) => /President/.test(y.s)); x.wrong[x.wrong.indexOf('Austin')] = x.right; x.right = 'Austin'; })), /is “Washington” for the gate/);
    judge('B3 a Carver fact sorted under Earhart', bankFaults(with1('G2-882', (b) => { b.sort.cards.find((x) => /peanuts to make/.test(x.t)).c = 0; })), /is “George Washington Carver” for the gate/);
    judge('B3b a card that gives its person away by “she”', bankFaults(with1('G2-882', (b) => { b.sort.cards[0].t = 'She wrote books about flying'; })), /is “null” for the gate/);
    judge('B4 a dairy question keyed to eggs', bankFaults(with1('K-853', (b) => { const x = b.pick.items[0]; const r = x.right; x.right = x.wrong[1]; x.wrong[1] = r; })), /for the gate/);
    judge('B5 a second food that fits (cheese beside milk)', bankFaults(with1('K-853', (b) => { b.pick.items[0].wrong[0] = 'At the Supermarket/cheese'; })), /2 pictures fit/);
    judge('B6 a liquid volume question sorted under weight', bankFaults(with1('G3-949', (b) => { b.sort.cards[0].c = 1; })), /is “liquid volume” for the gate/);
    judge('B7 a volume unit keyed to kilograms', bankFaults(with1('G3-949', (b) => swapBank(b.choose.items[0]))), /for the gate/);
    judge('B8 a second volume unit among the wrong (liters and gallons)', bankFaults(with1('G3-949', (b) => { b.choose.items[0].wrong[1] = 'gallons'; })), /2 options are volume/);
    judge('B9 the lungs sorted under circulatory', bankFaults(with1('G3-954', (b) => { b.sort.cards.find((x) => x.t === 'the lungs').c = 2; })), /is “respiratory” for the gate/);
    judge('B10 muscles keyed to skeletal (the order of the table)', bankFaults(with1('G3-954', (b) => { b.sort.cards.find((x) => /pull on bones/.test(x.t)).c = 0; })), /is “muscular” for the gate/);
    judge('B11 a sense habit matched to another sense', bankFaults(with1('G2-884', (b) => { b.match.items[0].b = 'hearing'; })), /is “sight” for the gate/);
    judge('B12 a work matched to another artist', bankFaults(with1('G3-952', (b) => { b.match.items[0].b = 'Tomie dePaola'; })), /is “Kadir Nelson” for the gate/);
    judge('B13 a TEKS person never asked', bankFaults(with1('K-851', (b) => { b.choose.items = b.choose.items.filter((x) => x.right !== 'Navarro'); })), /Navarro is never the answer/);
    judge('B14 a TEKS person missing from the box', bankFaults(with1('G2-882', (b) => { b.learn.lines = b.learn.lines.map((l) => l.replace(/Amelia Earhart/g, 'She')); })), /Amelia Earhart is not in the box/);
    judge('B15 a wrong Poison Help number', bankFaults(with1('G2-883', (b) => { b.learn.lines[2] = b.learn.lines[2].replace(POISON_HELP, '1-800-222-1221'); })), /is not Poison Help/);
    judge('B16 a poisoning page without 911', bankFaults(with1('G1-897', (b) => { const s = JSON.stringify(b).replace(/\b911\b/g, 'the operator'); Object.assign(b, JSON.parse(s)); })), /without 911/);
    judge('B17 a drug named', bankFaults(with1('G3-955', (b) => { b.learn.lines[1] += ' Fentanyl is one.'; })), /a drug named/);
    judge('B18 a right answer that keeps a secret', bankFaults(with1('K-854', (b) => { const x = b.choose.items[0]; x.right = 'keep the secret'; x.wrong = ['tell an adult', 'write back']; })), /keeps a secret/);
    judge('B19 a TEKS line of another grade', bankFaults(with1('G3-953', (b) => { b.lines = 'HE.2.15 describe …'; })), /G3-953: no TEKS line of its grade/);
    judge('B20 “parents” alone', bankFaults(with1('G1-896', (b) => { b.teach += ' Send it home to parents.'; })), /“parent” without “or caregiver”/);
    judge('B21 a sensitive page not marked', bankFaults(with1('G3-955', (b) => { delete b.sensitive; })), /a sensitive page not marked sensitive/);
    judge('B22 British spelling', bankFaults(with1('G2-884', (b) => { b.teach += ' Your favourite colour.'; })), /British spelling/);
    judge('B23 Columbus without his one plain fact', bankFaults(with1('K-851', (b) => { b.learn.lines[2] = 'Christopher Columbus sailed the ocean.'; })), /Columbus without his one plain fact/);
    const RAW = require(path.join(WG, 'data', 'curr-en', 'tx5.js'));
    const rawWith = (id, fn) => { const b = JSON.parse(JSON.stringify(RAW[id])); fn(b); return { [id]: b }; };
    clean('C0b the factory bank rules', F.bankFaults(RAW));
    judge('B24 two levels with the same plan', F.bankFaults(rawWith('G2-881', (b) => { b.plan[2] = b.plan[1]; })), /two levels with the same plan/);
    judge('B25 a picture that is not in the library', F.bankFaults(rawWith('G2-884', (b) => { b.pick.items[0].right = 'accessories/unicornglasses'; })), /no library picture/);
    judge('B26 a cursive model longer than its row', F.bankFaults(rawWith('G3-951', (b) => { b.cursive.models[0].a = 'My favorite animal is a big brown horse on the farm.'; })), /runs past one row/);
    judge('B27 a reading log wider than the page', F.bankFaults(rawWith('G2-881', (b) => { b.writelog.lv[2].cols[0].w += 40; })), /columns \d+ px wide/);
    judge('B28 a log level without its key', F.bankFaults(rawWith('G3-950', (b) => { delete b.writelog2.lv[3].accept; })), /without columns, rows, a title or a key/);
    // the page checks
    const page = (id, lv, s = 1) => buildPage(types[id] || loadType(id), lv, s);
    const spoil = (built, fn) => { const $ = cheerio.load(built.html, null, false); fn($); return { ...built, html: $.html() }; };
    const PF = (id, lv, built, bankOf = F.typeBank) => pageFaults(id, lv, built, null, bankOf);
    const swapRight = ($, it) => { const w = it.find('[data-c3-right="0"]').first(); it.find('[data-c3-right="1"]').attr('data-c3-right', '0'); w.attr('data-c3-right', '1'); it.attr('data-c3-key', w.attr('data-c3-opt')); };
    const c1 = page('K-849', 2); clean('C1 K-849 L2 (coins named and picked)', PF('K-849', 2, c1));
    judge('P1 a coin name keyed wrong (key and right option moved together)', PF('K-849', 2, spoil(c1, ($) => swapRight($, $('[data-tx-part^="coinname"] [data-c3-item]').first()))), /is not the gate's answer/);
    judge('P2 the coin of a row redrawn as another coin', PF('K-849', 2, spoil(c1, ($) => { const row = $('[data-tx-part^="coinname"] [data-c3-item]').first().closest('.l2-card'); const key = row.find('[data-c3-item]').attr('data-c3-key'); const other = ['penny', 'nickel', 'dime', 'quarter'].find((k) => k !== key); row.find('[data-s1-coinface]').first().attr('data-s1-coinface', other); })), /is not the gate's answer|draws another coin/);
    judge('P3 a coin drawn smaller than real size', PF('K-849', 2, spoil(c1, ($) => { $('svg[data-tx5-coin]').first().attr('width', '40'); })), /px wide \(/);
    judge('P4 a picked coin keyed to another coin', PF('K-849', 2, spoil(c1, ($) => swapRight($, $('[data-tx-part^="coinpick"] [data-c3-item]').first()))), /is not the gate's answer/);
    judge('P5 a coin value printed', PF('K-849', 2, spoil(c1, ($) => { $('[data-tx-part^="learncoins"] .l2-small').first().append(' 10 cents'); })), /gives values/);
    judge('P6 the names out of their fixed order', PF('K-849', 2, spoil(c1, ($) => { const c = $('[data-tx-part^="coinname"] [data-c3-item]').first().find('[data-c3-opt]'); const a = $(c[0]).attr('data-c3-opt'); $(c[0]).attr('data-c3-opt', $(c[1]).attr('data-c3-opt')); $(c[1]).attr('data-c3-opt', a); })), /fixed order|is not the right option/);
    const c2 = page('K-849', 3); clean('C2 K-849 L3 (the tray)', PF('K-849', 3, c2));
    judge('P7 a tray count keyed one off', PF('K-849', 3, spoil(c2, ($) => swapRight($, $('[data-tx-part^="cointray"] [data-c3-item]').first()))), /is not the gate's answer/);
    judge('P8 a coin taken out of the tray', PF('K-849', 3, spoil(c2, ($) => { $('[data-tx5-traycoin]').first().remove(); })), /a tray of 7 coins|the tray draws/);
    const c3 = page('G3-954', 2); clean('C3 G3-954 L2 (body systems sorted)', PF('G3-954', 2, c3));
    judge('P9 a body part keyed to another system', PF('G3-954', 2, spoil(c3, ($) => swapRight($, $('[data-tx-part^="sort"] [data-c3-item]').first()))), /is not the bank's answer|is not the gate's answer/);
    judge('P10 two right options', PF('G3-954', 2, spoil(c3, ($) => { $('[data-c3-item]').first().find('[data-c3-right="0"]').first().attr('data-c3-right', '1'); })), /not one right option \(2\)/);
    judge('P11 a key that is not the right option', PF('G3-954', 2, spoil(c3, ($) => { $('[data-c3-item]').first().attr('data-c3-key', 'nothing'); })), /is not the right option/);
    judge('P12 British "tick" on the page', PF('G3-954', 2, spoil(c3, ($) => { $('.t2-read').first().append(' Tick the box.'); })), /British "tick"/);
    judge('P13 straight quotes', PF('G3-954', 2, spoil(c3, ($) => { $('.t2-read').first().append(' "Yes" he said.'); })), /straight quotes/);
    judge('P14 title underscores printed', PF('G3-954', 2, spoil(c3, ($) => { $('.t2-read').first().append(' _Body Book_ is fun.'); })), /title underscores printed/);
    judge('P15 a space before a period', PF('G3-954', 2, spoil(c3, ($) => { $('.t2-read').first().append(' We read .'); })), /space before a punctuation/);
    judge('P16 a picture not in the library', PF('G3-954', 1, spoil(page('G3-954', 1), ($) => { $('.t2-pick[data-c3-opt]').first().attr('data-c3-opt', 'body parts/unicornlung'); })), /not in the library/);
    const c4 = page('G3-951', 1); clean('C4 G3-951 L1 (cursive with a model)', PF('G3-951', 1, c4));
    judge('P17 a cursive row on another ruling', PF('G3-951', 1, spoil(c4, ($) => { $('.cw-row svg[data-lcs-ruling]').first().attr('data-lcs-ruling', 'lin4'); })), /not on us3 ruling/);
    judge('P18 a model that is not the bank’s', PF('G3-951', 1, spoil(c4, ($) => { $('[data-lcs-cursive]').first().text('My dog is red.'); })), /is not the bank's/);
    judge('P19 a starter missing', PF('G3-951', 1, spoil(c4, ($) => { $('.l2-small').filter((i, e) => /Start with:/.test($(e).text())).first().text(''); })), /starters for/);
    judge('P20 a keyed item on a performance page', PF('G3-951', 1, spoil(c4, ($) => { $('[data-tx-part]').first().after('<div data-tx-part="choose:x"><div data-c3-item="x1" data-c3-key="a"></div></div>'); })), /performance page with keyed items/);
    const c5 = page('G2-883', 1); clean('C5 G2-883 L1 (poisoning)', PF('G2-883', 1, c5));
    judge('P21 the Poison Help number gone from page and teacher page', PF('G2-883', 1, { ...spoil(c5, ($) => { $('*').contents().filter((i, e) => e.type === 'text').each((i, e) => { e.data = e.data.replace(/1-800-222-1222/g, 'the number'); }); }), extra: c5.extra.map((p) => ({ ...p, bodyHtml: p.bodyHtml.replace(/1-800-222-1222/g, 'the number') })) }), /without the Poison Help number/);
    judge('P22 a sensitive page without its note', PF('G2-883', 1, { ...c5, extra: c5.extra.map((p) => ({ ...p, bodyHtml: p.bodyHtml.replace(/A note for the teacher/g, 'More') })) }), /without its note for the teacher/);
    judge('P23 a drug named on the page', PF('G2-883', 1, spoil(c5, ($) => { $('.t2-read').first().append(' Heroin is one.'); })), /a drug named/);
    const c6 = page('G2-881', 2); clean('C6 G2-881 L2 (a reading log with its model)', PF('G2-881', 2, c6));
    judge('P24 a log column renamed', PF('G2-881', 2, spoil(c6, ($) => { $('[data-tx5-log]').children().first().find('.l2-small').first().text('Day'); })), /columns are not the bank's/);
    judge('P25 an open part without “Accept:”', PF('G2-881', 2, { ...c6, extra: c6.extra.map((p) => ({ ...p, bodyHtml: p.bodyHtml.replace(/Accept: /g, 'Take: ') })) }), /has no “Accept:”/);
    judge('P26 a teacher page without its TEKS line', PF('G2-881', 2, { ...c6, extra: c6.extra.map((p) => ({ ...p, bodyHtml: p.bodyHtml.replace(/ELAR\.2\.5/g, 'TX') })) }), /names no TEKS line/);
    judge('P27 a record part with a right answer', PF('G2-881', 2, spoil(c6, ($) => { $('[data-t2-record]').first().append('<span data-c3-opt="x" data-c3-right="1"></span>'); })), /record part carries a right answer/);
    // the tells
    const tk = Object.keys(TELL).find((x) => TELL[x].items.filter((i) => !i.fixed).length >= 200);
    const tc = TELL[tk] || { items: [], pairs: {} };
    clean('C7 the tells of a clean type', tellFaults('T', tc.items, tc.pairs));
    judge('T1 the right option always first', tellFaults('T', tc.items.map((x) => ({ ...x, right: 0, fixed: false })), {}), /sits at place 1 of/);
    judge('T2 the right option never first', tellFaults('T', tc.items.map((x) => ({ ...x, right: x.opts.length - 1, fixed: false })), {}), /sits at place 1 of .* in 0 %/);
    judge('T3 the right option always the longest', tellFaults('T', Array.from({ length: 120 }, () => ({ opts: ['a short one', 'a much longer right answer here', 'tiny one'], right: 1, fixed: false })), {}), /is the longest in 100 %/);
    judge('T4 one sorting column nearly always right', tellFaults('T', Array.from({ length: 100 }, () => ({ opts: ['kind', 'not kind'], right: 0, fixed: true })), {}), /"kind" is right in 100 %/);
    judge('T5 copies 1 and 2 alike', tellFaults('T', [], { 1: [{ same: true, keyed: true }, { same: false, keyed: true }] }), /copies 1 and 2 carry the same key pattern/);
    judge('T6 later copies alike', tellFaults('T', [], { 2: [{ same: false, keyed: true }].concat(Array.from({ length: 20 }, (_, i) => ({ same: i < 10, keyed: true }))) }), /later pairs of copies/);
    const sg = tc.sig;
    if (sg) {
      clean('C8 the levels of a clean type', riseFaults('T', sg));
      judge('T7 level 2 the same page as level 1', riseFaults('T', { ...sg, 2: sg[1] }), /level 2 asks no more than level 1/);
      judge('T8 level 3 asks less than level 2', riseFaults('T', { ...sg, 3: { choose: 0, produce: 0, words: 0, own: 0, open: 0, kinds: 0, n: 1, plan: 'x' } }), /level 3 asks no more than level 2/);
      const vI = (lv) => ['', 'Read and circle.', 'Read and check.', 'Read and write.'][lv];
      clean('C9 the verbs of the level instructions', verbFaults('T', { 1: { n: 4, boxPages: 0, circlePages: 4 }, 2: { n: 4, boxPages: 4, circlePages: 0 }, 3: { n: 4, boxPages: 1, circlePages: 2 } }, vI));
      judge('T9 every copy has check boxes, the instruction says circle', verbFaults('T', { 1: { n: 4, boxPages: 4, circlePages: 0 }, 2: { n: 4, boxPages: 4, circlePages: 0 }, 3: { n: 4, boxPages: 1, circlePages: 2 } }, vI), /T L1: every copy has check boxes/);
      judge('T10 the instruction says circle, nothing to circle', verbFaults('T', { 1: { n: 4, boxPages: 2, circlePages: 0 }, 2: { n: 4, boxPages: 4, circlePages: 0 }, 3: { n: 4, boxPages: 1, circlePages: 2 } }, vI), /T L1: the instruction says circle, no copy/);
    }
  }

  // 5. render
  let swept = 0;
  if (!NO_RENDER) {
    const puppeteer = require(require.resolve('puppeteer', { paths: [WG] }));
    const { renderInstance } = require(path.join(WG, 'render', 'render-instance.js'));
    const OUTD = path.join(require('os').tmpdir(), 'verify-curr-en-tx5');
    fs.mkdirSync(OUTD, { recursive: true });
    const browser = await puppeteer.launch({ headless: 'new' });
    const page = await browser.newPage();
    const swap = async (html, extra) => {
      await page.evaluate((h, xs) => { document.querySelector('main.ws-body').innerHTML = h; const ex = [...document.querySelectorAll('[data-lcs-extra-page]')]; ex.forEach((e, i) => { const body = e.querySelector('main') || e; if (xs[i] != null && body) body.innerHTML = xs[i]; }); }, html, extra);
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
        const set = async (id, lv) => { t = types[id] || loadType(id); await renderInstance({ type: t, theme: null, difficulty: lv, locale: 'en', strings: strsOf(id, t, lv), variant: 1, page, outDir: OUTD, baseName: 'poison-' + id }); base = await page.evaluate(() => document.querySelector('main.ws-body').innerHTML); baseX = await page.evaluate(() => [...document.querySelectorAll('[data-lcs-extra-page]')].map((e) => (e.querySelector('main') || e).innerHTML)); clean(`R0 ${id} L${lv} rendered`, await t.verify(page)); };
        const RP = async (name, fn, re) => { await swap(base, baseX); await page.evaluate(fn); judge(name, await t.verify(page), re); };
        await set('K-849', 3);
        await RP('R1 the page too tall (a part grown by 200 px)', () => { const c = document.querySelector('[data-dk^="c3-tx5-"] [data-dk-box]'); c.style.marginTop = '200px'; }, /stack is \d+ px|exceeds|footer/);
        await RP('R2 a coin drawn at half size', () => { const s = document.querySelector('svg[data-tx5-coin]'); s.setAttribute('width', String(Number(s.getAttribute('width')) / 2)); s.setAttribute('height', String(Number(s.getAttribute('height')) / 2)); }, /drawn [\d.]+ px wide \(real size/);
        await RP('R3 two coins of the tray overlapping', () => { const c = [...document.querySelectorAll('[data-tx5-traycoin]')]; c[1].style.marginLeft = '-90px'; }, /overlap|collide/);
        await set('G3-951', 3);
        await RP('R4 a cursive row too low', () => { const r = document.querySelector('.cw-row'); r.style.height = '30px'; }, /cursive row \d+ px tall/);
        await set('G3-951', 1);
        await RP('R5 a model not in the cursive font', () => { document.querySelector('[data-lcs-cursive]').style.fontFamily = 'Arial'; }, /not in the cursive font/);
        await RP('R6 a model that runs out of its row', () => { const m = document.querySelector('[data-lcs-cursive]'); m.textContent = m.textContent + ' ' + m.textContent + ' ' + m.textContent; }, /runs out of its row/);
        await set('G2-881', 2);
        await RP('R7 a reading log wider than the page', () => { document.querySelector('[data-tx5-log]').style.width = '900px'; document.querySelector('[data-tx5-log]').style.flexShrink = '0'; }, /log runs out of the page|outside|overflow|exceeds|runs out/);
        await set('G1-897', 1);
        await RP('R8 a reading line below its size', () => { document.querySelector('.t2-read').style.fontSize = '11px'; }, /reading line below|below \d+ px|font/);
      }
    } finally { await browser.close(); try { fs.rmSync(OUTD, { recursive: true, force: true }); } catch (e) {} }
    console.log(`\nrender + layout sweep: ${swept} distinct pages (seeds 1..${SWEEP})`);
  }
  if (!NO_POISON) console.log(`poisons: ${killed} of ${poisons} killed`);
  console.log(`\n${fails.length ? 'FAIL' : 'PASS'} — ${pass} assertions passed, ${fails.length} failed (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  for (const x of fails.slice(0, Number(process.env.GATE_SHOW || 40))) console.log('  x ' + String(x).slice(0, 400));
  process.exit(fails.length ? 1 : 0);
})();
