/**
 * verify-curr-en-tx7a.js — the gate of the English Texas batch TX7a (Kindergarten CCVC spelling, a story's problem and
 * solution, choosing a book and reading alone; pre-K new words from a story and scientists' tools; grade 3 word partners,
 * monitoring and fixing comprehension, poems, the author's tools, point of view, writing a poem, pronoun cases:
 * K-892 … K-896, G3-956 … G3-962; factory types/_shared/curr-en-tx7a.js on top of curr-en-tx4.js, banks
 * data/curr-en/tx7a-*.js; 2026-12-16).
 *
 *   node qa/verify-curr-en-tx7a.js              registry, bank, 400 seeds a level, tells, level rise, render + layout sweep, poisons
 *   node qa/verify-curr-en-tx7a.js --quick      40 seeds, a sweep of 8
 *   node qa/verify-curr-en-tx7a.js --poison     the poisons alone, each against its clean control
 *   --only=K-892,G3-958   --no-render   --no-poison   --seeds=N   --sweep=N
 *
 * What it holds that the factory does not: its OWN answer to every question it can work out from what the page prints —
 * the letters and sounds of each CCVC word (a blend of two consonants, one short vowel, one consonant; one letter a
 * sound); which picture of a story shows the problem and which the solution (from the words of each picture); which
 * picture shows a new word (its own table of what each word may show); which tool answers a question (heavier: the
 * balance; long or tall: the ruler; how much: the measuring cup; up close: the hand lens); its own lists of antonyms,
 * synonyms, homophones and idioms (a homograph: one spelling twice); where each stop of a text finds its fix; the rhyme
 * scheme of every printed stanza (from its own table of which end words rhyme), the stanzas and lines it counts, the
 * sound words, which printed line alliterates and which is repeated; the simile (like, as … as), the sound word and the
 * sense words of a passage; the narrator outside the quotation marks; the third-person sentence it writes itself; the
 * couplet word that rhymes; and the job of every pronoun from the slot it fills. Everything else is wired against the
 * bank: the key is the right option, and the right option is the bank's.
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
const F = require(path.join(WG, 'types', '_shared', 'curr-en-tx7a.js'));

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
const ALL_IDS = [...range('K', 892, 896), ...range('G3', 956, 962)];
const IDS = ALL_IDS.filter((id) => !ONLY.length || ONLY.includes(id));
/** the pre-K pages: the Texas Prekindergarten Guidelines, not a TEKS line */
const PREK = new Set(['K-895', 'K-896']);
/** levels whose whole work is the child's own (a reading plan and its marks, a poem written): no keyed item, an “Accept:” */
const OPEN_LEVELS = { 'G3-957': [3], 'G3-961': [2, 3] };
const isOpen = (id, lv) => (OPEN_LEVELS[id] || []).includes(lv);
/** performance only (the child chooses a book and reads): no check cards, no keyed item */
const PERFORMANCE = new Set(['K-894']);

let pass = 0; const fails = [];
const ok = (c, m) => { if (c) pass++; else fails.push(m); };
const norm = (s) => String(s).replace(/[­⁠]/g, '').replace(/\*\*/g, '').replace(/\s+/g, ' ').trim();
const BRITISH_TICK = /\b[Tt]ick (the|a|one|each|every|it|them|your|all|yes|no)\b(?! (bite|you|on|off|in|from|stuck))|\bticked\b|\btick box/;
const words = (s) => norm(s).toLowerCase().replace(/[^a-z’' -]/g, ' ').split(/\s+/).filter(Boolean);
const bold = (s) => (String(s).match(/\*\*([^*]+)\*\*/g) || []).map((x) => x.slice(2, -2));

/* ================================================================ 1. the gate's own facts and answers */
/** K.2.C.i: a CCVC word — two consonants that blend, a short vowel, a consonant; one letter for each sound */
const BLENDS = new Set(['bl', 'br', 'cl', 'cr', 'dr', 'fl', 'fr', 'gl', 'gr', 'pl', 'pr', 'sc', 'sk', 'sl', 'sm', 'sn', 'sp', 'st', 'sw', 'tr', 'tw']);
const DIGRAPH = /(sh|ch|th|wh|ph|ck|ng|qu|x|ee|oo|ai|ea|oa|ay)/;
const CONS = '[bcdfghjklmnprstvwz]';
const isCCVC = (w) => new RegExp(`^${CONS}${CONS}[aeiou]${CONS}$`).test(w) && BLENDS.has(w.slice(0, 2)) && !DIGRAPH.test(w);
const isCVC = (w) => new RegExp(`^${CONS}[aeiou]${CONS}$`).test(w) && !DIGRAPH.test(w);
/** K.7.C: the problem and the solution of a story, from the words of its pictures */
const PROBLEM = /\b(stuck|all muddy|getting wet|too dark|cannot reach)\b/i;
const SOLUTION = /\b(ladder|gives max a bath|umbrella|flashlight|broom|asks the librarian)\b/i;
/** PK4.II.D.3: what each new word may show (picture nouns) */
const SHOWS = { enormous: ['elephant', 'hippopotamus', 'giraffe', 'whale'], striped: ['zebra', 'tiger', 'bee'], sleepy: ['tired'], prickly: ['porcupine', 'hedgehog', 'cactus'], spotted: ['leopard', 'cheetah', 'giraffe', 'ladybug', 'dalmatian'], frightened: ['scared'], furious: ['angry'], tiny: ['ant', 'mouse', 'ladybug'], delighted: ['happy', 'excited'] };
/** PK4.VI.A.3: which tool answers a question (the order matters: “how much heavier” is the balance's) */
const TOOL_Q = (q) => { const t = norm(q).toLowerCase(); if (/heavier|heavy/.test(t)) return 'balance'; if (/how long|how tall/.test(t)) return 'ruler'; if (/how much (water|sand|milk|juice)|pour/.test(t)) return 'measuring cup'; if (/up close|look closer|tiny|see the/.test(t)) return 'hand lens'; return null; };
const label = (p) => String(p).split('=').pop();
const noun = (p) => String(p).split('=')[0].split('/').pop().replace(/_\d+$/, '').replace(/_/g, ' ');
/** 3.3.D: the gate's own word partners */
const ANT = [['hot', 'cold'], ['tiny', 'huge'], ['won', 'lost'], ['opens', 'closes'], ['forgot', 'remembered'], ['long', 'short'], ['hard', 'soft'], ['up', 'down'], ['big', 'small']];
const SYN = [['hard', 'difficult'], ['glad', 'happy'], ['little', 'small'], ['began', 'started'], ['calm', 'peaceful'], ['tiny', 'small'], ['big', 'large']];
const HOMOPHONE = [['hear', 'here'], ['knight', 'night'], ['ate', 'eight'], ['see', 'sea'], ['two', 'too'], ['new', 'knew']];
const IDIOMS = ['over the moon', 'a piece of cake', 'under the weather', 'hold your horses', 'all ears'];
const has = (L, a, b) => L.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
function KIND(ws) {
  const w = ws.map((x) => norm(x).toLowerCase());
  if (w.length === 1) return IDIOMS.includes(w[0]) ? 'idiom' : null;
  if (w.length !== 2) return null;
  if (w[0] === w[1]) return 'homographs';
  if (has(HOMOPHONE, w[0], w[1])) return 'homophones';
  if (has(ANT, w[0], w[1])) return 'antonyms';
  if (has(SYN, w[0], w[1])) return 'synonyms';
  return null;
}
/** 3.6.I: the fix of every stop, by the gate's own reading of each text */
const STOPS = {
  'Night Flyers': ['read on', 'ask a question', 'reread'],
  'Maya and Pepper': ['use what I know', 'read on', 'reread'],
  'The Ship of the Desert': ['read on', 'use what I know', 'ask a question'],
  'Spiders on the Move': ['use what I know', 'read on', 'reread'],
};
/** 3.9.B: which end words rhyme (one group a rhyme) */
const RHYMES = [['glass', 'grass', 'pass', 'class'], ['door', 'before', 'four'], ['play', 'away', 'day', 'hay', 'gray', 'way', 'say', 'may'], ['pan', 'can', 'dan'], ['fast', 'last'], ['high', 'sigh', 'sky', 'fly', 'pie', 'by', 'dry', 'shy'],
  ['ball', 'call', 'tall'], ['track', 'back', 'black'], ['comes', 'drums', 'thumbs'], ['hill', 'still'], ['flowers', 'hours', 'showers'], ['tree', 'be', 'see'], ['rest', 'best'], ['frog', 'log'], ['green', 'seen'],
  ['deep', 'sleep', 'asleep', 'sheep', 'keep', 'jeep'], ['round', 'sound'], ['goes', 'nose'], ['face', 'race'], ['spot', 'hot', 'pot', 'not', 'lot', 'dot'], ['kate', 'plate', 'gate', 'late', 'great', 'eight'], ['ding-ding'], ['snow'], ['shout'], ['school'], ['bank'], ['now'], ['ride'], ['sun', 'fun'], ['lulu'], ['cat', 'hat'], ['mice'], ['ready']];
const endWord = (l) => { const w = words(l); return w[w.length - 1] || ''; };
const rimeOf = (w) => { const i = RHYMES.findIndex((g) => g.includes(String(w).toLowerCase())); return i < 0 ? null : i; };
const rhyme = (a, b) => rimeOf(a) !== null && rimeOf(a) === rimeOf(b);
function schemeOf(lines) {
  const seen = []; let out = '';
  for (const l of lines) { const r = rimeOf(endWord(l)); if (r === null) return `(no rhyme known for “${endWord(l)}”)`; let k = seen.indexOf(r); if (k < 0) { seen.push(r); k = seen.length - 1; } out += 'ABCD'[k]; }
  return out;
}
const SOUNDS = new Set(['tap', 'sizzle', 'purr', 'buzz', 'choo-choo', 'crunch', 'ribbit', 'ding-ding', 'whoosh', 'boom', 'plop', 'thump', 'crash', 'drip', 'drop', 'splash', 'bang', 'pop']);
const STOP = new Set(['a', 'an', 'the', 'and', 'in', 'on', 'of', 'to', 'by', 'up', 'is', 'it', 'my', 'his', 'her', 'their', 'its', 'so', 'as', 'at', 'for', 'with', 'i', 'we', 'he', 'she', 'they', 'me', 'us', 'them', 'then', 'that', 'are', 'be', 'was', 'this', 'not', 'does', 'all']);
const onset = (w) => (/^(sh|ch|th|wh)/.test(w) ? w.slice(0, 2) : w[0]);
/** alliteration: two or more words of the line (not the little words) that begin with the same sound */
const alliterates = (l) => { const c = {}; for (const w of words(l).filter((x) => !STOP.has(x))) { const o = onset(w); c[o] = (c[o] || 0) + 1; } return Object.values(c).some((n) => n >= 2); };
/** 3.10.D: the author's tool in some words */
const SENSE = /\b(sour|smell|smelled|warm|sticky|bright|orange|cold|gray|hot|golden|burned|salty|spray|wet|green|sweet|buttery|soggy|dirt|soft|loud|bitter|crunchy|white|icing|bare)\b/i;
const isSimile = (s) => /\blike\b|\bas \w+ as\b/i.test(norm(s));
const isSound = (s) => words(s).some((w) => SOUNDS.has(w)) || words(s).join(' ').split(/[ ,!]+/).some((w) => SOUNDS.has(w));
const TOOL = (s) => (isSimile(s) ? 'simile' : isSound(s) ? 'onomatopoeia' : SENSE.test(s) ? 'imagery' : null);
/** 3.10.E: the narrator, outside the quotation marks */
const outsideQuotes = (s) => String(s).replace(/“[^”]*”/g, ' ');
const POV = (s) => (/\b(I|me|my|we|us|our|mine)\b/i.test(outsideQuotes(s).replace(/\*\*/g, '')) ? 'first person' : 'third person');
const HE = { Mia: 'her', Sam: 'his', Rosa: 'her', Kim: 'her', 'Ava and Noah': 'their', Leo: 'his', Nora: 'her' };
const toThird = (s, name) => { const pos = HE[name]; if (!pos) return null; return s.replace(/^(I|We)\b/, name).replace(/\b(my|our)\b/g, pos); };
/** 3.11.D.vii: the pronoun jobs */
const SUBJ = ['i', 'he', 'she', 'we', 'they'];
const OBJ = ['me', 'him', 'her', 'us', 'them'];
const DET = ['my', 'his', 'her', 'our', 'their', 'its'];
const INDEP = ['mine', 'his', 'hers', 'ours', 'theirs'];
const AFTER_VERB = new Set(['made', 'counted', 'planted', 'worked', 'brought', 'looked', 'both', 'kicked', 'rode', 'baked', 'fed', 'went', 'got', 'ran', 'roasted', 'fell', 'gave', 'each']);
const AFTER_NOUN = new Set(['brother', 'first', 'best', 'room', 'puppy', 'sandwich']);
/** the slot a blank fills: subject, object, a possessive before a noun, or a possessive standing alone */
function slotOf(text, n) {
  const i = text.indexOf(`{${n}}`); if (i < 0) return null;
  const before = text.slice(0, i).replace(/\{\d\}/g, 'X').trim();
  const after = text.slice(i + 3).replace(/\{\d\}/g, 'X').trim();
  const nx = (/^([a-z]+)/i.exec(after) || [])[1];
  if (nx && AFTER_NOUN.has(nx.toLowerCase())) return DET;
  if (nx && AFTER_VERB.has(nx.toLowerCase()) && nx.toLowerCase() !== 'each') return SUBJ;
  if (/\b(is|was|are|were)$/i.test(before) && /^[.!?]/.test(after)) return INDEP;
  return OBJ;
}
/** the job of a bold pronoun in a sentence (her: owns it before a noun, receives the action otherwise) */
function jobOf(s) {
  const m = /\*\*([A-Za-z]+)\*\*\s*([a-z]*)/.exec(s); if (!m) return null;
  const p = m[1].toLowerCase(), nx = m[2];
  if (p === 'her') return nx && !/^(on|at|for|in|with|to|and)$/.test(nx) ? 2 : 1;
  if (SUBJ.includes(p)) return 0; if (OBJ.includes(p)) return 1; if (DET.includes(p) || INDEP.includes(p)) return 2; return null;
}
/** a draft mistake: the pronoun the slot needs (a subject before its verb; an object after a verb or a word like to
 *  or for); “I” or “me” always last in a pair. Returned as the sorted words (the order of “my dad and I” is the bank's) */
const VERBS = new Set(['went', 'got', 'ran', 'roasted', 'fell', 'gave', 'gives', 'loves', 'licks', 'handed', 'cheered', 'read', 'picked', 'each']);
const PREPS = new Set(['to', 'for', 'with', 'at']);
const TO_SUBJ = { me: 'i', him: 'he', her: 'she', us: 'we', them: 'they' };
const TO_OBJ = { i: 'me', he: 'him', she: 'her', we: 'us', they: 'them' };
const PRON = new Set([...SUBJ, ...OBJ]);
function draftFix(bad, text) {
  const i = text.indexOf(bad); if (i < 0) return null;
  const toks = bad.split(' ');
  const nx = ((/^\s*([a-z]+)/i.exec(text.slice(i + bad.length)) || [])[1] || '').toLowerCase();
  const fixWord = { mines: 'mine', 'her’s': 'hers' };
  if (toks.length === 1 && fixWord[toks[0].toLowerCase()]) return [fixWord[toks[0].toLowerCase()]];
  const first = toks[0].toLowerCase();
  let subj;
  if (VERBS.has(first) || PREPS.has(first)) subj = false;
  else if (toks.length > 1 && VERBS.has(toks[toks.length - 1].toLowerCase())) subj = true;
  else subj = VERBS.has(nx) && !PREPS.has(nx);
  const out = toks.map((w) => { const l = w.toLowerCase(); if (!PRON.has(l)) return l; return subj ? TO_SUBJ[l] || l : TO_OBJ[l] || l; });
  return out.sort();
}
const sortedWords = (s) => String(s).toLowerCase().split(' ').sort();

/* ================================================================ 2. the bank against the gate */
function bankFaults(bankOf) {
  const f = [];
  for (const id of ALL_IDS) {
    let B; try { B = bankOf(id); } catch (e) { f.push(`${id}: no bank`); continue; }
    const g = id.split('-')[0];
    const lineRe = PREK.has(id) ? /^PK4\.[IVX]+\.[A-Z]\.\d+\s/ : new RegExp(`^ELAR\\.${g === 'K' ? 'K' : g.slice(1)}\\.\\d+`);
    if (!lineRe.test(B.lines || '')) f.push(`${id}: no ${PREK.has(id) ? 'pre-K guideline' : 'TEKS line of its grade'}`);
    if (!B.teach || B.teach.length < 80) f.push(`${id}: no teaching note`);
    if (B.sensitive) f.push(`${id}: marked sensitive, the gate holds no page of this batch so`);
    if (PERFORMANCE.has(id) !== !!B.performance) f.push(`${id}: ${PERFORMANCE.has(id) ? 'a performance page not marked so' : 'marked performance, the gate does not hold it so'}`);
    const walkS = (o, at) => {
      if (typeof o === 'string') {
        if (/"/.test(o) || /(^|[\s(])'|'([\s).,;:!?]|$)|[A-Za-z]'[A-Za-z]/.test(o)) f.push(`${id} ${at}: a straight quote (${o.slice(0, 40)})`);
        if (/[A-Za-z0-9] [.,;:!?](?![.,;:!?] )/.test(o)) f.push(`${id} ${at}: a space before a punctuation mark (${o.slice(0, 40)})`);
        if (BRITISH_TICK.test(o)) f.push(`${id} ${at}: British “tick” (${o.slice(0, 40)})`);
        if (/\bparents?\b/i.test(o) && !/parents? or caregivers?/i.test(o)) f.push(`${id} ${at}: “parent” without “or caregiver” (${o.slice(0, 40)})`);
        if (/\.\.(?!\.)/.test(o)) f.push(`${id} ${at}: a double period`);
        if (/\b(colour|favourite|neighbour|centre|metre|litre|mum|maths|grey)\b/i.test(o)) f.push(`${id} ${at}: British spelling (${o.slice(0, 40)})`);
        return;
      }
      if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) walkS(v, at ? `${at}.${k}` : k);
    };
    walkS(B, '');
    if (id === 'K-892') for (const [k, P] of Object.entries(B).filter(([k]) => /^x7sbox/.test(k))) {
      for (const [p, w] of P.ccvc) { if (!isCCVC(w)) f.push(`${id} ${k}: “${w}” is not a CCVC word for the gate`); if (noun(p) !== w) f.push(`${id} ${k}: the picture ${p} is not “${w}”`); }
      for (const [p, w] of P.cvc || []) { if (!isCVC(w)) f.push(`${id} ${k}: “${w}” is not a CVC word for the gate`); if (noun(p) !== w) f.push(`${id} ${k}: the picture ${p} is not “${w}”`); }
    }
    if (id === 'K-893') for (const S of B.stories) {
      const pb = S.panels.map((p, i) => (PROBLEM.test(p.s) ? i : -1)).filter((i) => i >= 0);
      const so = S.panels.map((p, i) => (SOLUTION.test(p.s) ? i : -1)).filter((i) => i >= 0);
      if (pb.length !== 1 || pb[0] !== S.problem) f.push(`${id} ${S.id}: the problem is picture ${S.problem + 1}, for the gate ${pb.map((x) => x + 1).join(',') || 'none'}`);
      if (so.length !== 1 || so[0] !== S.solution) f.push(`${id} ${S.id}: the solution is picture ${S.solution + 1}, for the gate ${so.map((x) => x + 1).join(',') || 'none'}`);
    }
    if (id === 'K-895') for (const v of B.vsets) for (const x of v.words) {
      const may = SHOWS[x.w];
      if (!may) f.push(`${id}: the gate holds no pictures for “${x.w}”`);
      else { if (!may.includes(noun(x.right))) f.push(`${id}: “${x.w}” keyed to ${noun(x.right)}, which the gate does not hold for it`); if (may.includes(noun(x.wrong))) f.push(`${id}: the wrong picture ${noun(x.wrong)} also shows “${x.w}”`); }
      if (!new RegExp(`\\b${x.w}\\b`).test(v.story)) f.push(`${id}: “${x.w}” is not in the story ${v.book}`);
    }
    // a false animal fact (review 2026-12-16): a porcupine raises its quills; a hedgehog, not a porcupine, curls into a ball
    if (id === 'K-895') for (const v of B.vsets) if (/porcupine/i.test(v.story) && /\bcurls?\b[^.]*\bball\b/i.test(v.story)) f.push(`${id} ${v.book}: a porcupine that curls into a ball (a hedgehog does; a porcupine raises its quills)`);
    if (id === 'K-896') for (const [k, P] of Object.entries(B).filter(([k]) => /^x7tq/.test(k))) for (const x of P.items) {
      const t = TOOL_Q(x.q);
      if (t !== label(x.right)) f.push(`${id} ${k}: “${x.q}” is the ${t} for the gate, the bank says ${label(x.right)}`);
      if (x.wrong.some((w) => label(w) === t)) f.push(`${id} ${k}: the ${t} is also among the wrong for “${x.q}”`);
    }
    if (id === 'G3-956') {
      for (const x of B.x7kinds.items) { const k = KIND(bold(x.s)); if (k !== x.k) f.push(`${id}: “${norm(x.s)}” is ${k} for the gate, the bank says ${x.k}`); }
      for (const S of B.stories) {
        const txt = S.lines.join(' ');
        for (const x of S.pairs) {
          const k = KIND(x.words); if (k !== x.kind) f.push(`${id} ${S.title}: pair ${x.n} (${x.words.join(', ')}) is ${k} for the gate, the bank says ${x.kind}`);
          const tags = (txt.match(new RegExp(`\\[\\[[^|\\]]+\\|${x.n}\\]\\]`, 'g')) || []).map((m) => m.slice(2, m.indexOf('|')).toLowerCase());
          if (tags.join('|') !== x.words.map((w) => w.toLowerCase()).join('|') && tags.slice().sort().join('|') !== x.words.map((w) => w.toLowerCase()).sort().join('|')) f.push(`${id} ${S.title}: pair ${x.n} is tagged “${tags.join(', ')}” in the story`);
        }
        const kinds = new Set(S.pairs.map((x) => x.kind));
        if (kinds.size !== 5) f.push(`${id} ${S.title}: ${kinds.size} kinds of word partners (5)`);
      }
    }
    if (id === 'G3-957') for (const T of B.texts) {
      const own = STOPS[T.title];
      const txt = T.lines.join(' ').replace(/\s*\{\d\}/g, '');
      if (!own) f.push(`${id}: the gate holds no stops for “${T.title}”`);
      else T.stops.forEach((x, i) => { if (own[i] !== x.fix) f.push(`${id} ${T.title}: stop ${x.n} is “${own[i]}” for the gate, the bank says “${x.fix}”`); });
      for (const q of T.qs) { if (!q.ev || !txt.includes(q.ev)) f.push(`${id} ${T.title}: the answer to “${norm(q.s)}” is not in the text`); if (q.wrong.includes(q.right)) f.push(`${id}: the right answer among the wrong`); }
      if (!txt.includes(T.fixWords)) f.push(`${id} ${T.title}: the words that fix the wrong idea are not in the text`);
    }
    if (id === 'G3-958') for (const p of B.poems) {
      for (const s of p.st) { const sc = schemeOf(s); if (sc !== p.scheme) f.push(`${id} ${p.id}: a stanza rhymes ${sc} for the gate, the bank says ${p.scheme}`); }
      const L = F.ALL_LINES(p);
      if (!SOUNDS.has(p.sound)) f.push(`${id} ${p.id}: “${p.sound}” is not a sound word for the gate`);
      for (const w of p.notSound) if (SOUNDS.has(w.toLowerCase())) f.push(`${id} ${p.id}: the wrong option “${w}” is a sound word`);
      if (!alliterates(p.allit)) f.push(`${id} ${p.id}: “${p.allit}” does not alliterate for the gate`);
      for (const l of p.notAllit) if (alliterates(l)) f.push(`${id} ${p.id}: the wrong option “${l}” alliterates too`);
      if (L.filter((l) => l === p.rep).length < 2) f.push(`${id} ${p.id}: “${p.rep}” is not repeated`);
      for (const l of p.notRep) if (L.filter((x) => norm(x) === norm(l)).length !== 1) f.push(`${id} ${p.id}: the wrong option “${l}” is not a line printed once`);
    }
    if (id === 'G3-959') {
      for (const x of B.x7tool.items) { const t = TOOL(bold(x.s).join(' ')); if (t !== x.tool) f.push(`${id}: “${bold(x.s).join(' ')}” is ${t} for the gate, the bank says ${x.tool}`); }
      for (const p of B.paras) {
        const txt = p.lines.join(' ');
        if (TOOL(p.tools.simile) !== 'simile') f.push(`${id} ${p.title}: “${p.tools.simile}” is no simile for the gate`);
        if (TOOL(p.tools.onomatopoeia) !== 'onomatopoeia') f.push(`${id} ${p.title}: “${p.tools.onomatopoeia}” is no sound word for the gate`);
        if (TOOL(p.tools.imagery) !== 'imagery') f.push(`${id} ${p.title}: “${p.tools.imagery}” is not imagery for the gate`);
        // the questions offer the paragraph's three tool phrases (review 2026-12-16: no plain phrases repeated in each)
        if (p.others) f.push(`${id} ${p.title}: plain wrong phrases (the questions offer the paragraph's three tools)`);
        for (const w of Object.values(p.tools)) if (!txt.includes(w)) f.push(`${id} ${p.title}: “${w}” is not in the paragraph`);
      }
    }
    if (id === 'G3-960') {
      for (const x of B.pov) { const o = POV(x.s); if (o !== F.PERSON[x.p === 1 ? 0 : 1]) f.push(`${id}: “${norm(x.s).slice(0, 50)}” is ${o} for the gate`); if (x.trap && !/“[^”]*\bI\b[^”]*”/.test(x.s)) f.push(`${id}: a trap without an “I” inside the quotation marks`); }
      for (const x of B.x7rewrite.items) { const o = toThird(x.s, x.name); if (o !== x.key) f.push(`${id}: “${x.s}” about ${x.name} is “${o}” for the gate, the bank says “${x.key}”`); }
    }
    if (id === 'G3-961') for (const c of B.x7couplet.items) {
      const e = endWord(c.l1);
      if (!rhyme(c.right, e)) f.push(`${id}: “${c.right}” does not rhyme with “${e}” for the gate`);
      if (!rhyme(c.rhymeOnly, e)) f.push(`${id}: the rhyming wrong word “${c.rhymeOnly}” does not rhyme with “${e}”`);
      if (rhyme(c.senseOnly, e)) f.push(`${id}: the wrong word “${c.senseOnly}” rhymes with “${e}”`);
      if (!c.fits.includes(c.right) || c.fits.includes(c.rhymeOnly) || !c.fits.includes(c.senseOnly)) f.push(`${id}: the sense list of “${c.l2}” does not hold its words`);
    }
    if (id === 'G3-962') {
      for (const P of B.paragraphs) for (const b of P.blanks) {
        const s = slotOf(P.text, b.n);
        if (!s) f.push(`${id} ${P.title}: no blank ${b.n}`);
        else { if (!s.includes(b.right.toLowerCase())) f.push(`${id} ${P.title}: blank ${b.n} wants ${s === SUBJ ? 'a subject' : s === OBJ ? 'an object' : 'a possessive'}; “${b.right}” is not one`); for (const w of b.wrong) if (s.includes(w.toLowerCase())) f.push(`${id} ${P.title}: the wrong option “${w}” also fits blank ${b.n}`); }
      }
      for (const x of B.x7psort.items) { const j = jobOf(x.s); if (j !== x.c) f.push(`${id}: “${norm(x.s)}” is ${F.CASES[j]} for the gate, the bank says ${F.CASES[x.c]}`); }
      for (const D of B.drafts) {
        const txt = D.lines.join(' ');
        for (const e of D.errors) {
          if (!txt.includes(e.bad)) f.push(`${id} ${D.title}: the mistake “${e.bad}” is not in the draft`);
          const o = draftFix(e.bad, txt);
          if (!o || o.join(' ') !== sortedWords(e.good).join(' ')) f.push(`${id} ${D.title}: “${e.bad}” is fixed as “${o && o.join(' ')}” by the gate, the bank says “${e.good}”`);
          if (/\b(I|me) and\b/.test(e.good)) f.push(`${id} ${D.title}: the fix “${e.good}” puts I or me first`);
        }
      }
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
  if (/^x7art:/.test(p)) return true;
  if (!PIC_OK.has(p)) { const [th, ...n] = p.split('/'); let okp = false; try { okp = !!resolve.fileUri(th, n.join('/')); } catch (e) { okp = false; } PIC_OK.set(p, okp); }
  return PIC_OK.get(p);
}
const isBw = (p) => / bw$/.test(p.split('/')[0]) || / bw /.test(p.split('/')[0]);
const calcOf = ($, e) => { try { return JSON.parse($(e).attr('data-tx-calc') || '{}'); } catch (x) { return {}; } };

function pageFaults(id, lv, built, items, bankOf) {
  const f = [];
  const P = `${id} L${lv}`;
  const B = bankOf(id);
  const $ = cheerio.load(built.html, null, false);
  const root = $('[data-dk^="c3-tx7a-"]');
  if (root.length !== 1) return [`${P}: no page root`];
  if (Number(root.attr('data-c3-level')) !== lv) f.push(`${P}: the root says level ${root.attr('data-c3-level')}`);
  const pics = $('[data-c3-pic]').map((i, e) => $(e).attr('data-c3-pic')).get().concat($('.t2-pick[data-c3-opt]').map((i, e) => $(e).attr('data-c3-opt')).get()).map((p) => p.split('=')[0].replace(/^(many:|one:)/, '')).filter((p) => p.includes('/') && !/^x7art:/.test(p) && !/-\d$/.test(p));
  for (const p of new Set(pics)) if (!picExists(p)) f.push(`${P}: the picture ${p} is not in the library`);
  if (new Set(pics.map(isBw)).size > 1) f.push(`${P}: colour and black-and-white pictures mixed`);
  const pageText = $.root().text();
  if (/undefined|NaN|\[object/.test(pageText)) f.push(`${P}: a missing value printed on the page`);
  const X = cheerio.load(built.extra.map((p) => p.bodyHtml).join(''), null, false);
  const Xt = norm(X('[data-c3-teacherpage]').text() || X.root().text());
  const P2t = norm(X('[data-x7-page2]').text());
  let keyed = 0;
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
    const rowText = norm(row.find('[data-tx-line]').first().text());
    const calc = calcOf($, $(it).closest('[data-tx-calc]'));
    let own;
    if (kind === 'x7sbox') {
      const c = calcOf($, it);
      if (c.w !== key) f.push(`${P} ${iid}: the row's word is not its key`);
      // level 3: four boxes in every row, so the boxes never tell how many sounds a word has (review 2026-12-16)
      const nbox = B[pool] && B[pool].boxes ? B[pool].boxes : key.length;
      if ($(it).find('[data-x7-cell]').length !== nbox) f.push(`${P} ${iid}: ${$(it).find('[data-x7-cell]').length} boxes for “${key}” (${nbox})`);
      if (noun(c.pic) !== key) f.push(`${P} ${iid}: the picture ${c.pic} is not “${key}”`);
      if (c.blend ? !isCCVC(key) : !isCVC(key)) f.push(`${P} ${iid}: “${key}” is not a ${c.blend ? 'CCVC' : 'CVC'} word for the gate`);
      const traced = $(it).find('.x7-trace').map((j, e) => $(e).text()).get().join('');
      if (traced !== key.slice(0, traced.length)) f.push(`${P} ${iid}: the gray letters “${traced}” do not begin “${key}”`);
    } else if (kind === 'x7prob') {
      const S = B.stories.find((s) => s.id === part.attr('data-x7-story'));
      const ask = $(it).closest('[data-x7-ask]').attr('data-x7-ask');
      const re = ask === 'problem' ? PROBLEM : SOLUTION;
      const hit = S ? S.panels.filter((p) => re.test(p.s)) : [];
      own = hit.length === 1 ? hit[0].id : `(${hit.length} pictures)`;
      for (const o of opts) if (!S || !S.panels.some((p) => p.id === o)) f.push(`${P} ${iid}: the picture ${o} is not of the story`);
      for (const o of optEls) if ($(o).find('[data-x7-panel]').attr('data-x7-panel') !== $(o).attr('data-c3-opt')) f.push(`${P} ${iid}: an option that draws another picture than it says`);
    } else if (kind === 'x7ord') {
      const S = B.stories.find((s) => s.id === part.attr('data-x7-story'));
      const pid = $(it).parent().find('[data-x7-panel]').first().attr('data-x7-panel');
      own = S ? String(S.panels.findIndex((p) => p.id === pid) + 1) : null;
    } else if (kind === 'x7vocab') {
      const w = row.find('[data-x7-word]').attr('data-x7-word');
      const may = SHOWS[w] || [];
      const fits = opts.filter((o) => may.includes(noun(o)));
      own = fits.length === 1 ? fits[0] : `(${fits.length} pictures show “${w}”)`;
      if (!norm(Xt).includes(w)) f.push(`${P}: the teacher's script never says “${w}”`);
    } else if (kind === 'x7tq') {
      const q = calc.q || '';
      const want = TOOL_Q(q);
      const fits = opts.filter((o) => label(o) === want);
      own = fits.length === 1 ? fits[0] : `(${fits.length} tools answer “${q}”)`;
      if (!Xt.includes(norm(q))) f.push(`${P} ${iid}: the teacher's script does not read “${q}”`);
      if (row.find('[data-x7-cue] img').length < 1) f.push(`${P} ${iid}: a tool question without the thing it is about`);
    } else if (kind === 'x7kinds') {
      own = KIND(row.find('[data-tx-line]').first().find('b').map((j, e) => $(e).text()).get());
    } else if (kind === 'x7pairs') {
      const n = Number(row.attr('data-x7-pair') || $(it).closest('[data-x7-pair]').attr('data-x7-pair'));
      const S = B.stories.find((s) => s.title === part.attr('data-tx-of'));
      const x = S && S.pairs.find((y) => y.n === n);
      if (!x) f.push(`${P} ${iid}: the pair ${n} is not in the bank`);
      else if (/m$/.test(iid)) { if (key !== x.means) f.push(`${P} ${iid}: the meaning key is not the bank's`); }
      else own = KIND(x.words);
    } else if (kind === 'x7stops') {
      const n = Number($(it).closest('[data-x7-stopq]').attr('data-x7-stopq'));
      const o = STOPS[part.attr('data-tx-of')];
      own = o ? o[n - 1] : '(no text)';
      if (opts.join('|') !== F.FIXES.join('|')) f.push(`${P} ${iid}: the fixes are not the four in their fixed order`);
    } else if (kind === 'x7mq') {
      const T = B.texts.find((t) => t.title === part.attr('data-tx-of'));
      const q = T && T.qs.find((y) => norm(y.s) === rowText);
      if (!q) f.push(`${P} ${iid}: the question “${rowText}” is not in the bank`);
      else { own = q.right; for (const o of opts) if (o !== q.right && !q.wrong.includes(o)) f.push(`${P} ${iid}: the option “${o}” is not the bank's`); }
    } else if (/^x7poems/.test(kind)) {
      const card = $(it).closest('[data-x7-poem]');
      const stanzas = card.find('[data-x7-stanza]').toArray().map((s) => $(s).find('[data-x7-line]').map((j, l) => $(l).attr('data-x7-line')).get());
      if ($(it).is('[data-tx-nbox]')) {
        const m = /s(\d+)l(\d+)$/.exec(iid);
        own = m ? schemeOf(stanzas[Number(m[1]) - 1])[Number(m[2]) - 1] : null;
      } else {
        const sc = new Set(stanzas.map(schemeOf));
        own = sc.size === 1 ? [...sc][0] : `(stanzas rhyme ${[...sc].join(', ')})`;
      }
    } else if (kind === 'x7pq') {
      const cards = $('[data-x7-poem]').toArray();
      const card = $(cards[calc.poem || 0]);
      const stanzas = card.find('[data-x7-stanza]').toArray().map((s) => $(s).find('[data-x7-line]').map((j, l) => $(l).attr('data-x7-line')).get());
      const lines = [].concat(...stanzas);
      if (calc.k === 'scheme') { const sc = new Set(stanzas.map(schemeOf)); own = sc.size === 1 ? [...sc][0] : '(mixed)'; }
      else if (calc.k === 'stanzas') own = String(stanzas.length);
      else if (calc.k === 'lines') own = String(lines.length);
      else if (calc.k === 'sound') { const fits = opts.filter((o) => SOUNDS.has(o.toLowerCase()) && words(lines.join(' ')).join(' ').includes(o.toLowerCase())); own = fits.length === 1 ? fits[0] : `(${fits.length} sound words)`; }
      else if (calc.k === 'allit') { const fits = opts.filter(alliterates); own = fits.length === 1 ? fits[0] : `(${fits.length} lines alliterate)`; for (const o of opts) if (!lines.some((l) => norm(l).replace(/[.,!?]$/, '') === o)) f.push(`${P} ${iid}: the line “${o}” is not in the poem`); }
      else if (calc.k === 'rep') { const fits = opts.filter((o) => lines.filter((l) => norm(l) === norm(o)).length >= 2); own = fits.length === 1 ? fits[0] : `(${fits.length} lines repeated)`; }
      else f.push(`${P} ${iid}: a poem question of no kind`);
    } else if (kind === 'x7tool') {
      if (/w$/.test(iid)) { const x = B.x7tool.items.find((y) => norm(y.s) === rowText); own = x ? x.why : '(not in the bank)'; }
      else { own = TOOL(row.find('[data-tx-line]').first().find('b, strong').map((j, e) => $(e).text()).get().join(' ')); if (opts.join('|') !== F.TOOLS.join('|')) f.push(`${P} ${iid}: the tools are not the three in their fixed order`); }
    } else if (kind === 'x7para') {
      const k = calc.k;
      const fits = opts.filter((o) => TOOL(o) === k);
      own = fits.length === 1 ? fits[0] : `(${fits.length} options are ${k})`;
      const para = norm($('[data-tx-para]').first().text());
      for (const o of opts) if (!para.includes(o)) f.push(`${P} ${iid}: the option “${o}” is not in the paragraph`);
    } else if (kind === 'x7pov') {
      if (/w$/.test(iid)) {
        const x = B.pov.find((y) => norm(y.s) === rowText);
        own = !x ? '(not in the bank)' : POV(x.s) === 'first person' ? x.who : 'a narrator outside the story';
      } else own = POV(row.find('[data-tx-line]').first().text());
    } else if (kind === 'x7rewrite') own = toThird(calc.s, calc.name);
    else if (kind === 'x7couplet') {
      const bank = JSON.parse($('[data-x7-bank]').attr('data-x7-bank') || '[]');
      const l1 = norm(row.find('[data-tx-line]').first().text());
      const x = B.x7couplet.items.find((c) => norm(c.l1) === l1);
      if (!x) f.push(`${P} ${iid}: the couplet “${l1}” is not in the bank`);
      else { const fits = bank.filter((w) => rhyme(w, endWord(l1)) && x.fits.includes(w)); own = fits.length === 1 ? fits[0] : `(${fits.length} bank words fit)`; }
    } else if (kind === 'x7blanks') {
      const n = Number($(it).closest('[data-x7-blank]').attr('data-x7-blank'));
      const T = B.paragraphs.find((p) => p.title === part.attr('data-tx-of'));
      const s = T ? slotOf(T.text, n) : null;
      const fits = opts.filter((o) => s && s.includes(o.toLowerCase()));
      own = fits.length === 1 ? fits[0] : `(${fits.length} pronouns fit blank ${n})`;
    } else if (kind === 'x7psort') { const j = jobOf(calc.s); own = j === null ? '(no pronoun)' : F.CASES[j]; }
    else if (kind === 'x7draft') {
      const D = B.drafts.find((d) => d.title === part.attr('data-tx-of'));
      const txt = D ? D.lines.join(' ') : '';
      if (/b$/.test(iid)) { own = calc.bad; if (!txt.includes(calc.bad) || !norm($('[data-tx-para]').first().text()).includes(calc.bad)) f.push(`${P} ${iid}: the mistake “${calc.bad}” is not in the printed draft`); }
      else { const o = draftFix(calc.bad, txt); own = o && o.join(' ') === sortedWords(key).join(' ') ? key : o ? o.join(' ') : null; }
    } else f.push(`${P} ${iid}: an item outside a known part (${kind})`);
    if (own !== undefined && own !== null && String(own) !== key) f.push(`${P} ${iid}: the key "${key}" is not the gate's answer "${own}"`);
    if (own === null) f.push(`${P} ${iid}: the gate cannot answer “${rowText.slice(0, 40)}”`);
    if (items && opts.length) items.push({ opts, right: rights.indexOf(1), fixed: $(it).is('[data-tx-fixed]') });
  });
  $('[data-t2-record] [data-c3-right], [data-t2-record][data-c3-right]').each(() => { f.push(`${P}: a record part carries a right answer`); });
  const asked = $('[data-tx-part^="x7mq"] [data-c3-item], [data-tx-part^="x7kinds"] [data-c3-item], [data-tx-part^="x7tool"] [data-c3-item], [data-tx-part^="x7pov"] [data-c3-item], [data-tx-part^="x7psort"] [data-c3-item]').map((i, it) => norm($(it).closest('.l2-card').find('[data-tx-line]').first().text()) + '#' + ($(it).attr('data-c3-item').replace(/^.*?(w?)$/, '$1'))).get();
  if (new Set(asked).size !== asked.length) f.push(`${P}: a question twice on the page`);
  $('[data-tx-part]').filter((i, p) => !$(p).is('[data-t2-record], [data-t2-text]') && !/^(learn)/.test($(p).attr('data-tx-part'))).each((i, p) => {
    const boxes = $(p).find('.c3-opt').length, chips = $(p).find('.c3-chip').length;
    const heads = [norm($(p).prev().text())].join(' | ');
    if (boxes && /\bCircle\b/.test(heads) && !chips && !/\bcheck\b/i.test(heads)) f.push(`${P}: “Circle” over check boxes only (${heads.slice(0, 60)})`);
    if (chips && !boxes && /\bCheck\b/.test(heads) && !/\bcircle\b/i.test(heads)) f.push(`${P}: “Check” over word chips only (${heads.slice(0, 60)})`);
  });
  if (!keyed && !PERFORMANCE.has(id) && !isOpen(id, lv)) f.push(`${P}: no keyed item`);
  if ((PERFORMANCE.has(id) || isOpen(id, lv)) && keyed) f.push(`${P}: a ${PERFORMANCE.has(id) ? 'performance page' : 'page of the child’s own writing'} with keyed items`);
  // the poems: one per scheme on a two- and three-poem page; a verse printed as the bank has it
  const cards = $('[data-x7-poem]').toArray();
  if (cards.length > 1) { const sch = cards.map((c) => B.poems.find((p) => p.id === $(c).attr('data-x7-poem')).scheme); if (new Set(sch).size !== sch.length) f.push(`${P}: two poems of one rhyme scheme`); }
  for (const c of cards) { const p = B.poems.find((x) => x.id === $(c).attr('data-x7-poem')); const printed = $(c).find('[data-x7-line]').map((j, l) => norm($(l).text())).get(); if (!p || printed.join('|') !== F.ALL_LINES(p).map(norm).join('|')) f.push(`${P}: the poem ${$(c).attr('data-x7-poem')} is not printed as the bank has it`); }
  // the K-894 log: the weeks and minutes of the bank
  $('[data-x7-weeks]').each((i, e) => { const L = B.x7log.lv[lv]; if ($(e).attr('data-x7-weeks') !== JSON.stringify(L.weeks)) f.push(`${P}: the log's weeks are not the bank's`); });
  // the writing page of G3-961 (levels 2 and 3): a title, the stanzas, the checklist of the bank
  if (id === 'G3-961' && lv > 1) {
    const W = B[lv === 2 ? 'x7write1' : 'x7write2'];
    if (!X('[data-x7-page2]').length) f.push(`${P}: no writing page`);
    if (X('[data-x7-p2stanza]').length !== W.stanzas) f.push(`${P}: ${X('[data-x7-p2stanza]').length} stanzas on the writing page (${W.stanzas})`);
    for (const c of W.checks) if (!P2t.includes(norm(c))) f.push(`${P}: the checklist misses “${c}”`);
  }
  if (/\.\.(?!\.)/.test(Xt)) f.push(`${P}: a double period on the teacher page`);
  if (!X('[data-c3-teacherpage]').length) f.push(`${P}: no teacher page`);
  else {
    if (keyed && !X('[data-c3-teacherlabel]').filter((i, e) => /^Key/.test(norm(X(e).text()))).length) f.push(`${P}: the teacher page has no key`);
    if (!Xt.includes(norm(B.lines).slice(0, 20))) f.push(`${P}: the teacher page names no ${PREK.has(id) ? 'guideline' : 'TEKS line'}`);
    if (PREK.has(id) && !/Texas Prekindergarten Guidelines/.test(Xt)) f.push(`${P}: a pre-K page whose teacher page does not say Texas Prekindergarten Guidelines`);
    if (PREK.has(id) && /Texas TEKS/.test(Xt)) f.push(`${P}: a pre-K page that calls its guideline a TEKS line`);
  }
  if ($('[data-tx-part][data-t2-record], [data-x7-page2]').length + X('[data-x7-page2]').length && !/Accept: /.test(Xt)) f.push(`${P}: the child’s own part has no “Accept:” for the teacher`);
  if (BRITISH_TICK.test(pageText + ' ' + Xt)) f.push(`${P}: British "tick" on the page`);
  if (/\w [.,;:!?]/.test(norm(pageText))) f.push(`${P}: a space before a punctuation mark`);
  if (/"/.test(pageText) || /"/.test(Xt)) f.push(`${P}: straight quotes on the page`);
  if (/\*\*|\[\[|\]\]|\{\d\}/.test(pageText) || /\*\*/.test(Xt)) f.push(`${P}: markup printed on the page`);
  if (/\bparents?\b/i.test(pageText + Xt) && !/parents? or caregivers?/i.test(pageText + Xt)) f.push(`${P}: “parent” without “or caregiver”`);
  // pre-K: the teacher reads; the child's page holds almost no text (no reading line over 12 words)
  if (PREK.has(id)) $('.t2-read').each((i, e) => { if (words($(e).text()).length > 12) f.push(`${P}: a reading line of ${words($(e).text()).length} words on a pre-K page`); });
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
  const fixed = items.filter((x) => x.fixed);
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
    if (g.boxPages === g.n && g.circlePages === 0 && !/\bcheck\b/i.test(ins)) f.push(`${id} L${lv}: every copy has check boxes only, the instruction does not say check (${ins})`);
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
  const CHECKS = require(path.join(WG, 'types', '_shared', 'en-check-items-tx7a.js'));
  const enChecks = fs.readFileSync(path.join(WG, 'types', '_shared', 'en-checks.js'), 'utf8');
  ok(/require\('\.\/en-check-items-tx7a\.js'\)/.test(enChecks), 'en-checks.js does not load en-check-items-tx7a.js');
  ok(Object.keys(CHECKS).every((k) => ALL_IDS.includes(k)), 'en-check-items-tx7a.js holds cards of another batch');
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
    ok(EXKEYS.has(t.exerciseType), `${id}: the exercise type ${t.exerciseType} is not a key of the taxonomy`);
    ok(STR[id] && STR[id].title && STR[id].instruction, `${id}: no title or instruction in strings.en.json`);
    ok(STR[id] && STR[id].title && STR[id].title.length <= 70, `${id}: the title is longer than 70 characters`);
    ok(STR[id] && t.i18n && t.i18n.en && STR[id].title === t.i18n.en.title, `${id}: strings.en.json and the type disagree on the title`);
    const L = LVL[id] && (LVL[id].en || LVL[id]);
    const lvTexts = [1, 2, 3].map((l) => { try { return withLevelInstruction(resolveStrings(id, 'en', t), id, l, 'en').instruction; } catch (e) { return ''; } });
    ok(L && [1, 2, 3].every((l) => L[l] && L[l].en) && lvTexts.filter(Boolean).length === 3, `${id}: not three level instructions`);
    ok(new Set(lvTexts).size === 3, `${id}: two levels print the same instruction`);
    ok(!lvTexts.some((x) => BRITISH_TICK.test(x) || /"/.test(x) || /\w [.,;:!?]/.test(x) || /\bfree\b/i.test(x)), `${id}: an instruction says "tick" or "free", has a straight quote or a space before a mark`);
    let threw = false; try { t.build({ theme: null, difficulty: 1, locale: 'de', unit: null }, { rng: makeRng('1'), variant: 1 }); } catch (e) { threw = true; }
    ok(threw, `${id}: builds a page in another locale`);
    const its = CHECKS[id] || [];
    if (PERFORMANCE.has(id)) ok(!its.length, `${id}: a performance-only type with check cards`);
    else ok(its.length >= 6, `${id}: ${its.length} check items (6 or more)`);
    for (const x0 of its) {
      const x = { q: x0[0], right: x0[1], wrong: x0.slice(2) };
      ok(x.q && x.right && x.wrong.length >= 2 && !x.wrong.includes(x.right) && new Set(x.wrong).size === x.wrong.length, `${id}: a check item with its answer twice or among the wrong (${String(x.q).slice(0, 40)})`);
      ok(!/"/.test(x.q + x.right + x.wrong.join('')) && !BRITISH_TICK.test(x.q), `${id}: a check item with a straight quote or “tick” (${String(x.q).slice(0, 40)})`);
      if (id === 'G3-960' && /^“[^”]+”\./.test(x.q) && /person/.test(x.right)) ok(POV(x.q.split('” What')[0].slice(1)) === x.right, `${id}: the check card “${x.q}” is ${POV(x.q.split('” What')[0].slice(1))} for the gate`);
      if (id === 'G3-959' && F.TOOLS.includes(x.right)) { const m = /“([^”]+)”/.exec(x.q); if (m) ok(TOOL(m[1]) === x.right, `${id}: the check card “${x.q}” is ${TOOL(m[1])} for the gate`); }
      if (id === 'G3-956' && F.KINDS.includes(x.right)) { const m = x.q.match(/“([^”]+)”/g) || []; if (m.length === 2) ok(KIND(m.map((y) => y.slice(1, -1))) === x.right, `${id}: the check card “${x.q}” is ${KIND(m.map((y) => y.slice(1, -1)))} for the gate`); }
      if (id === 'G3-958' && F.SCHEMES.includes(x.right)) { const m = /“([^”]+)”/.exec(x.q); if (m) ok(schemeOf(m[1].split(', ')) === x.right, `${id}: the check card “${x.q}” is ${schemeOf(m[1].split(', '))} for the gate`); }
      if (id === 'K-896' && /^Which tool/.test(x.q)) ok(TOOL_Q(x.q) === x.right.replace(/^an? /, ''), `${id}: the check card “${x.q}” is the ${TOOL_Q(x.q)} for the gate`);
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
  for (const id of POISON_ONLY ? IDS.filter((x) => ['G3-956', 'G3-962', 'G3-958'].includes(x)) : Object.keys(types)) {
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
          g.own += $('[data-x7-cell]').filter((i, e) => !$(e).find('.x7-trace').length).length / 4 + $('[data-dk-writerow]').length + b.extra.map((x) => (x.bodyHtml.match(/data-dk-writerow/g) || []).length).reduce((a, c) => a + c, 0) * (b.extra.length > 1 ? 1 : 0); g.open += $('[data-t2-record]').length;
          g.boxPages += $('.c3-opt').length ? 1 : 0; g.circlePages += $('.c3-chip, .t2-pick, [data-tx-part^="x7why"] .l2-card').length ? 1 : 0; // record tiles the child circles count too
          g.kinds += new Set($('[data-tx-part]').map((i, e) => $(e).attr('data-tx-part').split(':')[0]).get().filter((k) => k !== 'learn')).size; }
        for (const x of pageFaults(id, lv, b, items, F.typeBank)) faults.push(`seed ${s}: ${x}`);
        let wl = []; try { wl = t.levelSetWords(b.meta) || []; } catch (e) { faults.push(`seed ${s}: levelSetWords throws`); }
        if (!wl.length) faults.push(`seed ${s}: no level-set words`);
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
    // a performance page and a page whose copies are one text per level: the tells are about chosen answers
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
    clean('C0 the bank', bankFaults(F.typeBank));
    judge('B1 a CCVC word that is CVC', bankFaults(with1('K-892', (b) => { b.x7sbox1.ccvc[0] = ['beach/crab', 'cab']; })), /is not a CCVC word/);
    judge('B2 a CCVC word with a digraph (one sound, two letters)', bankFaults(with1('K-892', (b) => { b.x7sbox1.ccvc[1] = ['furniture/crib', 'chip']; })), /is not a CCVC word|is not “chip”/);
    judge('B3 a picture of another word', bankFaults(with1('K-892', (b) => { b.x7sbox2.ccvc[0] = ['music/drum', 'crab']; })), /is not “crab”/);
    judge('B4 the solution keyed as the problem', bankFaults(with1('K-893', (b) => { b.stories[0].problem = 2; })), /the problem is picture 3, for the gate 2/);
    judge('B5 a new word keyed to a picture that does not show it', bankFaults(with1('K-895', (b) => { const x = b.vsets[0].words[0]; const r = x.right; x.right = x.wrong; x.wrong = r; })), /which the gate does not hold/);
    judge('B6 a new word not in its story', bankFaults(with1('K-895', (b) => { b.vsets[1].story = b.vsets[1].story.replace(/prickly/g, 'sharp'); })), /is not in the story/);
    judge('B7 a heavier question keyed to the ruler', bankFaults(with1('K-896', (b) => { const x = b.x7tq1.items[1]; x.wrong = [x.right]; x.right = 'classroom/ruler=ruler'; })), /is the balance for the gate/);
    judge('B8 synonyms keyed as antonyms', bankFaults(with1('G3-956', (b) => { b.x7kinds.items.find((x) => x.k === 'synonyms').k = 'antonyms'; })), /is synonyms for the gate/);
    judge('B9 a homograph pair keyed as homophones', bankFaults(with1('G3-956', (b) => { b.stories[0].pairs[0].kind = 'homophones'; })), /is homographs for the gate/);
    judge('B10 a pair tagged on other words', bankFaults(with1('G3-956', (b) => { b.stories[0].lines[0] = b.stories[0].lines[0].replace('[[glad|2]]', 'glad'); })), /pair 2 is tagged/);
    judge('B11 a stop keyed to reread where the answer comes later', bankFaults(with1('G3-957', (b) => { b.texts[0].stops[0].fix = 'reread'; })), /stop 1 is “read on” for the gate/);
    judge('B12 an answer that is not in the text', bankFaults(with1('G3-957', (b) => { b.texts[1].qs[0].ev = 'Soggy means wet and cold.'; })), /is not in the text/);
    judge('B13 a stanza keyed to another rhyme scheme', bankFaults(with1('G3-958', (b) => { b.poems[0].scheme = 'ABAB'; })), /rhymes AABB for the gate, the bank says ABAB/);
    judge('B14 a wrong option that alliterates', bankFaults(with1('G3-958', (b) => { b.poems[0].notAllit[0] = 'Rain runs down the glass'; })), /alliterates too/);
    judge('B15 a sound word among the wrong', bankFaults(with1('G3-958', (b) => { b.poems[3].notSound[0] = 'buzz'; })), /is a sound word/);
    judge('B16 a repeated line that is not repeated', bankFaults(with1('G3-958', (b) => { b.poems[0].rep = 'Puddles grow by the door,'; })), /is not repeated/);
    judge('B17 a simile keyed as imagery', bankFaults(with1('G3-959', (b) => { b.x7tool.items.find((x) => x.tool === 'simile').tool = 'imagery'; })), /is simile for the gate/);
    judge('B18 a simile that is imagery (a tool phrase of the wrong kind)', bankFaults(with1('G3-959', (b) => { b.paras[0].tools.simile = 'the cold, salty spray on my face'; })), /is no simile for the gate/);
    judge('B19 a passage with I in the narration keyed third person', bankFaults(with1('G3-960', (b) => { b.pov.find((x) => x.p === 3 && !x.trap).s = 'I saw Jamal tie his shoes.'; })), /is first person for the gate/);
    judge('B20 a trap read as first person (I inside the quotes)', bankFaults(with1('G3-960', (b) => { b.pov.find((x) => x.trap).p = 1; })), /is third person for the gate/);
    judge('B21 a third-person sentence with the wrong possessive', bankFaults(with1('G3-960', (b) => { b.x7rewrite.items[1].key = 'Sam lost her mitten at recess.'; })), /the bank says “Sam lost her mitten/);
    judge('B22 a couplet answer that does not rhyme', bankFaults(with1('G3-961', (b) => { b.x7couplet.items[0].right = 'rush'; })), /does not rhyme/);
    judge('B23 a pronoun blank keyed to the subject form after a verb', bankFaults(with1('G3-962', (b) => { const x = b.paragraphs[0].blanks[1]; x.wrong = ['him', 'his']; x.right = 'he'; })), /“he” is not one/);
    judge('B24 a wrong pronoun that also fits', bankFaults(with1('G3-962', (b) => { b.paragraphs[0].blanks[1].wrong[0] = 'them'; })), /also fits blank 2/);
    judge('B25 an object pronoun sorted as owning', bankFaults(with1('G3-962', (b) => { b.x7psort.items.find((x) => x.c === 1).c = 2; })), /is receives the action for the gate/);
    judge('B26 a draft fixed the wrong way', bankFaults(with1('G3-962', (b) => { b.drafts[0].errors[1].good = 'to my'; })), /fixed as “me to” by the gate/);
    judge('B27 a pre-K guideline written as a TEKS line', bankFaults(with1('K-896', (b) => { b.lines = 'ELAR.K.1 …'; })), /no pre-K guideline/);
    judge('B28 “parents” alone', bankFaults(with1('G3-962', (b) => { b.teach += ' Send it home to parents.'; })), /“parent” without “or caregiver”/);
    judge('B29 British spelling', bankFaults(with1('G3-959', (b) => { b.teach += ' Your favourite colour.'; })), /British spelling/);
    judge('B30 the performance page not marked', bankFaults(with1('K-894', (b) => { delete b.performance; })), /a performance page not marked/);
    judge('B30a a porcupine that curls into a ball', bankFaults(with1('K-895', (b) => { b.vsets[1].story = b.vsets[1].story.replace('he raises his sharp quills', 'he curls up into a prickly ball'); })), /a porcupine that curls into a ball/);
    judge('B30b plain wrong phrases back in a paragraph', bankFaults(with1('G3-959', (b) => { b.paras[0].others = ['we went to the beach', 'ran back to our towel']; })), /plain wrong phrases/);
    const RAW = require(path.join(WG, 'data', 'curr-en', 'tx7a.js'));
    const rawWith = (id, fn) => { const b = JSON.parse(JSON.stringify(RAW[id])); fn(b); return { [id]: b }; };
    clean('C0b the factory bank rules', F.bankFaults(RAW));
    judge('B31 two levels with the same plan', F.bankFaults(rawWith('G3-959', (b) => { b.plan[2] = b.plan[1]; })), /two levels with the same plan/);
    judge('B32 a picture that is not in the library', F.bankFaults(rawWith('K-892', (b) => { b.x7sbox1.ccvc[0][0] = 'beach/unicorncrab'; })), /no library picture|unicorncrab/);
    judge('B33 a verse longer than its column', F.bankFaults(rawWith('G3-958', (b) => { b.poems[0].st[0][1] = 'Rain falls all over the green grass.'; })), /longer than 30 characters/);
    judge('B34 a story whose solution is not after its problem', F.bankFaults(rawWith('K-893', (b) => { b.stories[0].solution = 3; })), /the solution is not the picture after the problem/);
    // the page checks
    const page = (id, lv, s = 1) => buildPage(types[id] || loadType(id), lv, s);
    const spoil = (built, fn) => { const $ = cheerio.load(built.html, null, false); fn($); return { ...built, html: $.html() }; };
    const PF = (id, lv, built, bankOf = F.typeBank) => pageFaults(id, lv, built, null, bankOf);
    const swapRight = ($, it) => { const w = it.find('[data-c3-right="0"]').first(); it.find('[data-c3-right="1"]').attr('data-c3-right', '0'); w.attr('data-c3-right', '1'); it.attr('data-c3-key', w.attr('data-c3-opt')); };
    const c1 = page('G3-956', 1); clean('C1 G3-956 L1 (kinds of word partners)', PF('G3-956', 1, c1));
    judge('P1 a kind keyed wrong (key and right chip moved together)', PF('G3-956', 1, spoil(c1, ($) => swapRight($, $('[data-tx-part^="x7kinds"] [data-c3-item]').first()))), /is not the gate's answer/);
    judge('P2 two right chips', PF('G3-956', 1, spoil(c1, ($) => { $('[data-c3-item]').first().find('[data-c3-right="0"]').first().attr('data-c3-right', '1'); })), /not one right option \(2\)/);
    judge('P3 a key that is not the right chip', PF('G3-956', 1, spoil(c1, ($) => { $('[data-c3-item]').first().attr('data-c3-key', 'nothing'); })), /is not the right option/);
    judge('P4 straight quotes', PF('G3-956', 1, spoil(c1, ($) => { $('.t2-read').first().append(' "Yes" he said.'); })), /straight quotes/);
    judge('P5 markup printed', PF('G3-956', 1, spoil(c1, ($) => { $('.t2-read').first().append(' **big**'); })), /markup printed/);
    judge('P6 a space before a period', PF('G3-956', 1, spoil(c1, ($) => { $('.t2-read').first().append(' We read .'); })), /space before a punctuation/);
    const c2 = page('G3-958', 2); clean('C2 G3-958 L2 (two poems)', PF('G3-958', 2, c2));
    judge('P7 a scheme keyed wrong', PF('G3-958', 2, spoil(c2, ($) => swapRight($, $('[data-x7-poem] [data-c3-item]').first()))), /is not the gate's answer/);
    judge('P8 a verse changed so the stanza no longer rhymes as keyed', PF('G3-958', 2, spoil(c2, ($) => { const l = $('[data-x7-poem] [data-x7-line]').eq(1); l.attr('data-x7-line', 'The rain is very wet.'); l.text('The rain is very wet.'); })), /is not the gate's answer|not printed as the bank has it/);
    judge('P9 two poems of one scheme', PF('G3-958', 2, spoil(c2, ($) => { const c = $('[data-x7-poem]'); $(c[1]).attr('data-x7-poem', $(c[0]).attr('data-x7-poem')); })), /two poems of one rhyme scheme/);
    judge('P10 an alliteration question with a second alliterating line', PF('G3-958', 2, spoil(c2, ($) => { const it = $('[data-tx-part^="x7pq"] [data-c3-item]').filter((i, e) => /allit/.test($(e).closest('[data-tx-calc]').attr('data-tx-calc'))).first(); it.find('[data-c3-right="0"]').first().attr('data-c3-opt', 'Big brown bears bake'); })), /lines alliterate|not in the poem/);
    const c3 = page('G3-962', 1); clean('C3 G3-962 L1 (pronoun blanks)', PF('G3-962', 1, c3));
    judge('P11 a blank keyed to the wrong pronoun', PF('G3-962', 1, spoil(c3, ($) => swapRight($, $('[data-tx-part^="x7blanks"] [data-c3-item]').first()))), /is not the gate's answer/);
    const c4 = page('G3-962', 2); clean('C4 G3-962 L2 (pronoun jobs)', PF('G3-962', 2, c4));
    judge('P12 a pronoun job keyed wrong', PF('G3-962', 2, spoil(c4, ($) => swapRight($, $('[data-tx-part^="x7psort"] [data-c3-item]').first()))), /is not the gate's answer/);
    const c5 = page('G3-960', 3); clean('C5 G3-960 L3 (point of view with traps)', PF('G3-960', 3, c5));
    judge('P13 a trap keyed first person', PF('G3-960', 3, spoil(c5, ($) => swapRight($, $('[data-tx-part^="x7pov"] [data-c3-item]').filter((i, e) => $(e).attr('data-c3-key') === 'third person').first()))), /is not the gate's answer/);
    judge('P14 a rewrite keyed wrong', PF('G3-960', 3, spoil(c5, ($) => { $('[data-tx-part^="x7rewrite"] [data-c3-item]').first().attr('data-c3-key', 'I fed my fish.'); })), /is not the gate's answer/);
    const c6 = page('K-892', 2); clean('C6 K-892 L2 (sound boxes)', PF('K-892', 2, c6));
    judge('P15 a sound box taken away', PF('K-892', 2, spoil(c6, ($) => { $('[data-x7-cell]').first().remove(); })), /boxes for/);
    const c6b = page('K-892', 3); clean('C6b K-892 L3 (four boxes in every row)', PF('K-892', 3, c6b));
    judge('P15b a three-sound word with three boxes on level 3 (the boxes tell the count)', PF('K-892', 3, spoil(c6b, ($) => { $('[data-tx-part^="x7sbox"] [data-c3-item]').filter((i, e) => $(e).attr('data-c3-key').length === 3).first().find('[data-x7-cell]').last().remove(); })), /boxes for/);
    judge('P16 a gray letter that is not the word’s', PF('K-892', 2, spoil(c6, ($) => { $('.x7-trace').first().text('z'); })), /do not begin/);
    judge('P17 a picture not in the library', PF('K-892', 2, spoil(c6, ($) => { $('img[data-c3-pic]').first().attr('data-c3-pic', 'beach/unicorncrab'); })), /not in the library/);
    const c7 = page('K-893', 2); clean('C7 K-893 L2 (problem and solution)', PF('K-893', 2, c7));
    judge('P18 the problem keyed to the solution picture', PF('K-893', 2, spoil(c7, ($) => { const it = $('[data-tx-part^="x7prob"] [data-c3-item]').first(); const r = it.find('[data-c3-right="1"]'); const w = it.find('[data-c3-right="0"]').filter((i, e) => /-3$/.test($(e).attr('data-c3-opt'))).first(); r.attr('data-c3-right', '0'); w.attr('data-c3-right', '1'); it.attr('data-c3-key', w.attr('data-c3-opt')); })), /is not the gate's answer/);
    judge('P19 an order box keyed one off', PF('K-893', 2, spoil(c7, ($) => { const it = $('[data-tx-part^="x7ord"] [data-c3-item]').first(); it.attr('data-c3-key', String((Number(it.attr('data-c3-key')) % 3) + 1)); })), /is not the gate's answer/);
    const c8 = page('K-895', 1); clean('C8 K-895 L1 (pre-K new words)', PF('K-895', 1, c8));
    judge('P20 a word keyed to the other picture', PF('K-895', 1, spoil(c8, ($) => swapRight($, $('[data-tx-part^="x7vocab"] [data-c3-item]').first()))), /is not the gate's answer/);
    judge('P21 a pre-K teacher page that says TEKS', PF('K-895', 1, { ...c8, extra: c8.extra.map((p) => ({ ...p, bodyHtml: p.bodyHtml.replace(/Texas Prekindergarten Guidelines/g, 'Texas TEKS') })) }), /does not say Texas Prekindergarten Guidelines|calls its guideline a TEKS line/);
    judge('P22 a long reading line on a pre-K page', PF('K-895', 1, spoil(c8, ($) => { $('[data-dk^="c3-tx7a-"]').append('<span class="t2-read">Ellie and her dad go to the zoo and see an enormous elephant and a striped zebra.</span>'); })), /reading line of \d+ words on a pre-K page/);
    const c9 = page('K-894', 1); clean('C9 K-894 L1 (performance)', PF('K-894', 1, c9));
    judge('P23 a keyed item on a performance page', PF('K-894', 1, spoil(c9, ($) => { $('[data-tx-part]').first().after('<div data-tx-part="x7kinds:x"><div data-c3-item="x1" data-c3-key="a"></div></div>'); })), /performance page with keyed items/);
    judge('P24 an open part without “Accept:”', PF('K-894', 1, { ...c9, extra: c9.extra.map((p) => ({ ...p, bodyHtml: p.bodyHtml.replace(/Accept: /g, 'Take: ') })) }), /has no “Accept:”/);
    judge('P25 a teacher page without its TEKS line', PF('K-894', 1, { ...c9, extra: c9.extra.map((p) => ({ ...p, bodyHtml: p.bodyHtml.replace(/ELAR\.K\.4/g, 'TX') })) }), /names no TEKS line/);
    const c10 = page('G3-961', 3); clean('C10 G3-961 L3 (the writing page)', PF('G3-961', 3, c10));
    judge('P27 a checklist line lost', PF('G3-961', 3, { ...c10, extra: c10.extra.map((p) => ({ ...p, bodyHtml: p.bodyHtml.replace(/a strong last line/g, 'a line') })) }), /checklist misses/);
    judge('P28 a stanza lost from the writing page', PF('G3-961', 3, { ...c10, extra: c10.extra.map((p, i) => (i === 0 ? { ...p, bodyHtml: p.bodyHtml.replace(/data-x7-p2stanza="3"/, 'data-x') } : p)) }), /stanzas on the writing page/);
    const c11 = page('G3-957', 1); clean('C11 G3-957 L1 (stops)', PF('G3-957', 1, c11));
    judge('P29 a stop keyed to another fix', PF('G3-957', 1, spoil(c11, ($) => swapRight($, $('[data-tx-part^="x7stops"] [data-c3-item]').first()))), /is not the gate's answer/);
    const c12 = page('K-896', 1); clean('C12 K-896 L1 (tools)', PF('K-896', 1, c12));
    judge('P31 a tool question keyed to another tool', PF('K-896', 1, spoil(c12, ($) => swapRight($, $('[data-tx-part^="x7tq"] [data-c3-item]').first()))), /is not the gate's answer/);
    judge('P32 a tool question without its picture', PF('K-896', 1, spoil(c12, ($) => { $('[data-x7-cue]').first().empty(); })), /without the thing it is about/);
    judge('P30 a record part with a right answer', PF('K-896', 1, spoil(c12, ($) => { $('[data-dk^="c3-tx7a-"]').append('<div data-t2-record="1"><span data-c3-opt="x" data-c3-right="1"></span></div>'); })), /record part carries a right answer/);
    // the tells
    const tk = Object.keys(TELL).find((x) => TELL[x].items.filter((i) => !i.fixed).length >= 200);
    const tc = TELL[tk] || { items: [], pairs: {} };
    clean('C13 the tells of a clean type', tellFaults('T', tc.items, tc.pairs));
    judge('T1 the right option always first', tellFaults('T', tc.items.map((x) => ({ ...x, right: 0, fixed: false })), {}), /sits at place 1 of/);
    judge('T2 the right option never first', tellFaults('T', tc.items.map((x) => ({ ...x, right: x.opts.length - 1, fixed: false })), {}), /sits at place 1 of .* in 0 %/);
    judge('T3 the right option always the longest', tellFaults('T', Array.from({ length: 120 }, () => ({ opts: ['a short one', 'a much longer right answer here', 'tiny one'], right: 1, fixed: false })), {}), /is the longest in 100 %/);
    judge('T4 one fixed chip nearly always right', tellFaults('T', Array.from({ length: 100 }, () => ({ opts: ['first person', 'third person'], right: 0, fixed: true })), {}), /"first person" is right in 100 %/);
    judge('T5 copies 1 and 2 alike', tellFaults('T', [], { 1: [{ same: true, keyed: true }, { same: false, keyed: true }] }), /copies 1 and 2 carry the same key pattern/);
    judge('T6 later copies alike', tellFaults('T', [], { 2: [{ same: false, keyed: true }].concat(Array.from({ length: 20 }, (_, i) => ({ same: i < 10, keyed: true }))) }), /later pairs of copies/);
    const sg = tc.sig;
    if (sg) {
      clean('C14 the levels of a clean type', riseFaults('T', sg));
      judge('T7 level 2 the same page as level 1', riseFaults('T', { ...sg, 2: sg[1] }), /level 2 asks no more than level 1/);
      judge('T8 level 3 asks less than level 2', riseFaults('T', { ...sg, 3: { choose: 0, produce: 0, words: 0, own: 0, open: 0, kinds: 0, n: 1, plan: 'x' } }), /level 3 asks no more than level 2/);
      const vI = (lv) => ['', 'Read and circle.', 'Read and check.', 'Read and write.'][lv];
      clean('C15 the verbs of the level instructions', verbFaults('T', { 1: { n: 4, boxPages: 0, circlePages: 4 }, 2: { n: 4, boxPages: 4, circlePages: 0 }, 3: { n: 4, boxPages: 1, circlePages: 2 } }, vI));
      judge('T9 every copy has check boxes only, the instruction says circle', verbFaults('T', { 1: { n: 4, boxPages: 4, circlePages: 0 }, 2: { n: 4, boxPages: 4, circlePages: 0 }, 3: { n: 4, boxPages: 1, circlePages: 2 } }, vI), /T L1: every copy has check boxes/);
      judge('T10 the instruction says circle, nothing to circle', verbFaults('T', { 1: { n: 4, boxPages: 2, circlePages: 0 }, 2: { n: 4, boxPages: 4, circlePages: 0 }, 3: { n: 4, boxPages: 1, circlePages: 2 } }, vI), /T L1: the instruction says circle, no copy/);
    }
  }

  // 5. render
  let swept = 0;
  if (!NO_RENDER) {
    const puppeteer = require(require.resolve('puppeteer', { paths: [WG] }));
    const { renderInstance } = require(path.join(WG, 'render', 'render-instance.js'));
    const OUTD = path.join(require('os').tmpdir(), 'verify-curr-en-tx7a');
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
            const h = crypto.createHash('sha1').update(b.html + b.extra.map((x) => x.bodyHtml).join('')).digest('hex');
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
        const set = async (id, lv) => { t = types[id] || loadType(id); await renderInstance({ type: t, theme: null, difficulty: lv, locale: 'en', strings: strsOf(id, t, lv), variant: 1, page, outDir: OUTD, baseName: 'poison-' + id }); base = await page.evaluate(() => document.querySelector('main.ws-body').innerHTML); baseX = await page.evaluate(() => [...document.querySelectorAll('[data-lcs-extra-page]')].map((e) => (e.querySelector('main') || e).innerHTML)); await swap(base, baseX); clean(`R0 ${id} L${lv} the clean page`, await t.verify(page)); };
        const RP = async (name, fn, re) => { await swap(base, baseX); await page.evaluate(fn); judge(name, await t.verify(page), re); };
        await set('K-892', 1);
        await RP('R1 the page too tall (a part grown by 200 px)', () => { const c = document.querySelector('[data-dk^="c3-tx7a-"] [data-dk-box]'); c.style.marginTop = '200px'; }, /stack is \d+ px|exceeds|footer/);
        await RP('R2 a sound box too small', () => { const b = document.querySelector('[data-x7-cell]'); b.style.width = '40px'; b.style.height = '40px'; }, /sound box \d+ px/);
        await set('K-893', 2);
        await RP('R3 a story picture too small', () => { const p = document.querySelector('[data-x7-panel]'); p.style.width = '70px'; p.style.height = '70px'; }, /story picture \d+ px/);
        await set('G3-958', 3);
        await RP('R4 a verse that runs out of its column', () => { const l = document.querySelector('[data-x7-line]'); l.textContent = l.textContent + ' and on and on and on and on'; }, /verse runs out/);
        await RP('R5 the fixed chips wrapped', () => { const it = document.querySelector('[data-tx-fixed]'); it.style.flexWrap = 'wrap'; it.style.width = '120px'; }, /chips of .* wrap/);
        await set('K-894', 3);
        await RP('R6 a minute box too small', () => { const c = document.querySelector('[data-x7-min]'); c.style.width = '12px'; c.style.minWidth = '12px'; c.style.flex = '0 0 12px'; }, /minute box/);
        await set('K-896', 2);
        await RP('R7 a pre-K picture below 60 px', () => { const im = document.querySelector('.t2-pick img'); im.style.width = '40px'; im.style.height = '40px'; }, /below|picture|\d+ px/);
        await set('G3-961', 3);
        await RP('R8 the writing page overfull', () => { const p = document.querySelector('[data-x7-page2]'); if (p) p.style.marginTop = '400px'; }, /writing page|body|exceeds|outside|below/);
      }
    } finally { await browser.close(); try { fs.rmSync(OUTD, { recursive: true, force: true }); } catch (e) {} }
    console.log(`\nrender + layout sweep: ${swept} distinct pages (seeds 1..${SWEEP})`);
  }
  if (!NO_POISON) console.log(`poisons: ${killed} of ${poisons} killed`);
  console.log(`\n${fails.length ? 'FAIL' : 'PASS'} — ${pass} assertions passed, ${fails.length} failed (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  for (const x of fails.slice(0, Number(process.env.GATE_SHOW || 40))) console.log('  x ' + String(x).slice(0, 400));
  process.exit(fails.length ? 1 : 0);
})();
