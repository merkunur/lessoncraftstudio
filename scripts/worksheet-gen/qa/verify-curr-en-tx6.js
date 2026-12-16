#!/usr/bin/env node
/**
 * The gate of batch curr-en TX6 (2026-12-15): the 22 English pre-K types K-870 … K-891 for the Texas Prekindergarten
 * Guidelines (factory types/_shared/curr-en-tx6.js, modes curr-en-tx6-modes.js, drawings curr-en-tx6-art.js, bank
 * data/curr-en/tx6.js, check cards en-check-items-tx6.js).
 *
 *   node qa/verify-curr-en-tx6.js [--seeds=400] [--sweep=N] [--quick] [--no-render] [--no-poison] [--only=K-870,...]
 *   node qa/verify-curr-en-tx6.js --poison      the poisons alone, each against its clean control
 *
 *   1  registry   every type loads from its own file in types/k, English only, three levels, its mode, a slug no other
 *                 type uses, a title of 70 or fewer, three different level instructions, no "tick", no page in another
 *                 locale
 *   2  the bank   the factory's own bank check is clean, and the gate's OWN tables (written apart from the bank: where each
 *                 classroom thing goes back, how each child feels and why, which way to share is fair, which voice fits,
 *                 the plurals, the compound words, the sounds of each word, the first and last letters, which container
 *                 holds more, the time of each part of Leo's day, needs and wants, what each tool does) agree with it
 *   3  pages      seeds 1..SEEDS of every level: every closed item has one right option (or a key naming every right
 *                 one), the key is that option, the gate's own answer (worked out from the page: the step each story
 *                 picture shows, the bin label, the read-aloud sounds, the dots on a price tag, the drawn flag, the
 *                 sentence read) agrees, no option twice, a record part has no key, every picture is in the library,
 *                 colour and black-and-white never mixed, the teacher page carries a key, an open page says "no wrong
 *                 answer", every letter asked is in the page's letter bank, no "tick"
 *   4  tells      over all seeds: the right place spread over every place; the right option not mostly the longest; no
 *                 fixed label (a voice, a time of day, same / different, yes / no) mostly right; copies 1 and 2 not the
 *                 same key pattern; every level asks more than the level below
 *   5  check      the check cards: six or more for every closed type, none for the performance pages, every picture in
 *                 the library, the check page builds for every level
 *   6  render     every type x level x copies 1-2 rendered and measured (lints + verify), then every distinct page of
 *                 seeds 1..SWEEP swapped into the rendered page and measured (stack, nothing out of its card, sizes)
 *   7  poisons    every check spoiled in both directions, each must fail with its own message, each against its clean
 *                 control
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
const F = require(path.join(WG, 'types', '_shared', 'curr-en-tx6.js'));
const B = require(path.join(WG, 'data', 'curr-en', 'tx6.js'));
const ITEMS = require(path.join(WG, 'types', '_shared', 'en-check-items-tx6.js'));

const args = process.argv.slice(2);
const opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const QUICK = args.includes('--quick');
const POISON_ONLY = args.includes('--poison');
const SEEDS = Number(opt('seeds', QUICK || POISON_ONLY ? 40 : 400));
const SWEEP = Number(opt('sweep', QUICK ? 8 : SEEDS));
const NO_RENDER = args.includes('--no-render');
const NO_POISON = args.includes('--no-poison');
const ONLY = (opt('only', '') || '').split(',').filter(Boolean);

const MODE = {
  'K-870': 'keeptrying', 'K-871': 'bins', 'K-872': 'feelings', 'K-873': 'onetoy', 'K-874': 'voices', 'K-875': 'sayit', 'K-876': 'samediff',
  'K-877': 'compound', 'K-878': 'sounds', 'K-879': 'writeway', 'K-880': 'classnote', 'K-881': 'celebrate', 'K-882': 'myname', 'K-883': 'labelit',
  'K-884': 'count30', 'K-885': 'holdsmore', 'K-886': 'myday', 'K-887': 'likeme', 'K-888': 'bakery', 'K-889': 'tablet', 'K-890': 'foundout', 'K-891': 'flags',
};
const IDS = Object.keys(MODE).filter((id) => !ONLY.length || ONLY.includes(id));
// the levels with no closed item (the child writes, draws, shares, counts aloud): the teacher page says so
const OPEN = { 'K-879': [1, 2], 'K-880': [1, 2], 'K-881': [1, 2, 3], 'K-882': [1, 2, 3], 'K-884': [1, 2, 3], 'K-890': [1, 2, 3] };
const isOpen = (id, lv) => (OPEN[id] || []).includes(lv);
// the performance pages: no check card
const NO_CARDS = new Set(['K-879', 'K-880', 'K-881', 'K-882', 'K-890']);
// templates every child fills the same way (copies may be the same page)
// (K-879 L3: two sentences, one that tells and one that asks: two key patterns only, the sentences differ copy to copy)
const SAME_PAGE_OK = { 'K-881': [1, 2, 3], 'K-882': [1, 2, 3], 'K-879': [2, 3] };

let pass = 0; const fails = [];
const ok = (c, m) => { if (c) pass++; else fails.push(m); };
const norm = (s) => String(s).replace(/[­⁠]/g, '').replace(/\s+/g, ' ').trim();

/* ================================================================ the gate's own tables (never read from the bank) */
const OWN_BIN = { crayons: 'the crayon bin', scissors: 'the scissors cup', glue: 'the glue box', blocks: 'the block bin', books: 'the book bin', 'paint brushes': 'the paint cup', markers: 'the marker box', paper: 'the paper tray' };
const OWN_KEEP = /^(Not yet|I can try again|I can ask for help|I can try another way)\.$/;
const OWN_STOP = /^(I give up|I can’t do it|I quit)\.$/;
// how a child feels, from what the story says about that child
const OWN_FEEL = [[/too high|hide|afraid/, 'scared'], [/closed|gone|wanted to/, 'sad'], [/loves|laughs|wants to pet|Wow/, 'happy']];
const OWN_GOOD_ACT = { breathe: true, tell: true, hold: true, knock: false, throw: false, run: false };
const OWN_FAIR_FIX = { turns: 1, timer: 1, adult: 1, grab: 0, mine: 0 };
const OWN_VOICE = [[/right next to you on the playground/, 'inside voice'], [/far away|[Cc]heering/, 'outside voice'], [/sleep|asleep|library|reading/, 'whisper'], [/teacher in the classroom|at lunch/, 'inside voice']];
const OWN_PL = { cat: 'cats', dog: 'dogs', rabbit: 'rabbits', turtle: 'turtles', mouse: 'mice', foot: 'feet', tooth: 'teeth', goose: 'geese' };
const OWN_PAST = { 'She jumps.': 'jumped', 'He paints.': 'painted', 'She bakes.': 'baked', 'She dances.': 'danced', 'He kicks the ball.': 'kicked the ball' };
const OWN_COMP = { 'sun+flower': 'flowers/sunflower', 'rain+bow': 'weather/rainbow', 'star+fish': 'beach/starfish', 'cup+cake': 'bakery/cupcake', 'pan+cake': 'breakfast/pancake', 'tooth+brush': 'At the Supermarket/toothbrush', 'foot+ball': 'activities/football', 'rain+coat': 'clothing/raincoat', 'bird+house': 'spring/birdhouse', 'basket+ball': 'activities/basketball' };
const OWN_SOUNDS = { bee: 'b ee', key: 'k ee', shoe: 'sh oo', cow: 'k ow', pie: 'p ie', sun: 's u n', cat: 'k a t', fish: 'f i sh', map: 'm a p', boat: 'b oa t', kite: 'k ie t', net: 'n e t', hat: 'h a t', bus: 'b u s', dog: 'd o g', goat: 'g oa t' };
const OWN_CAP = { spoon: 0, cup: 1, bowl: 2, pitcher: 3, bucket: 4, sink: 4, bathtub: 6, 'swimming pool': 8 };
const OWN_TIME = [[/wakes up|breakfast|bus to school/, 'morning'], [/^After school/, 'afternoon'], [/pajamas|sleeps|moon/, 'night']];
// the place of each thing in a day (lunch = 2): before lunch is below 2, after lunch above it
const OWN_DAYPOS = { 'waking up': 0, 'eating breakfast': 1, 'going to bed': 3 };
const OWN_LUNCH = (q, o) => (OWN_DAYPOS[o] === undefined ? undefined : /before/.test(q) ? OWN_DAYPOS[o] < 2 : /after/.test(q) ? OWN_DAYPOS[o] > 2 : undefined);
const OWN_NEED = new Set(['bread', 'milk', 'apple']);
const OWN_TOOL = { tablet: 'play a learning game', camera: 'take a photo', computer: 'type letters', headphones: 'listen to a story' };
const OWN_STEPS = ['ask', 'open', 'tap', 'close'];
const OWN_ASK = /^(Do|Can|Is|Are|Will|Does)\b/;
const ownVoice = (s) => { const o = OWN_VOICE.find(([re]) => re.test(s)); return o ? o[1] : undefined; };
const ownTime = (s) => { const hit = OWN_TIME.filter(([re]) => re.test(s)); return hit.length === 1 ? hit[0][1] : undefined; };
const ownFeel = (s) => { const hit = OWN_FEEL.filter(([re]) => re.test(s)); return hit.length === 1 ? hit[0][1] : undefined; };
/** the part of a scene's story about one child: from the child's name to the other child's name */
const aboutChild = (text, name, other) => { const a = text.indexOf(name); if (a < 0) return ''; const b = text.indexOf(other, a + name.length); return text.slice(a, b < 0 ? undefined : b); };

/** the bank against the gate's own tables */
function bankFaults(b) {
  const f = [];
  for (const [, w, bin] of b.MATERIALS) if (OWN_BIN[w] !== bin) f.push(`MATERIALS ${w}: the bank says ${bin}, the gate says ${OWN_BIN[w]}`);
  for (const w of b.TRY_WORDS) if (!OWN_KEEP.test(w)) f.push(`TRY_WORDS "${w}" does not keep a child trying`);
  for (const w of b.STOP_WORDS) if (!OWN_STOP.test(w)) f.push(`STOP_WORDS "${w}" is not a giving-up word`);
  for (const s of b.SCENES) for (const k of s.kids) { const other = s.kids.find((x) => x !== k).name; const own = ownFeel(aboutChild(s.kids.map((x) => x.why).join(' '), k.name, other)); if (own !== k.feel) f.push(`SCENES ${s.id} ${k.name}: the bank says ${k.feel}, the gate says ${own}`); }
  for (const a of b.FEEL_ACTIONS) { if (OWN_GOOD_ACT[a.good[0]] !== true) f.push(`FEEL_ACTIONS ${a.feel}: ${a.good[0]} is not a helpful thing to do`); if (OWN_GOOD_ACT[a.bad[0]] !== false) f.push(`FEEL_ACTIONS ${a.feel}: ${a.bad[0]} is not a hurtful thing to do`); }
  for (const x of b.FIXES) if (OWN_FAIR_FIX[x.id] !== (x.fair ? 1 : 0)) f.push(`FIXES ${x.id}: the bank says ${x.fair ? 'fair' : 'not fair'}`);
  for (const p of b.VOICE_PLACES.concat(b.VOICE_WHO_WHERE)) if (ownVoice(p.said) !== p.key) f.push(`VOICES "${p.said}": the bank says ${p.key}, the gate says ${ownVoice(p.said)}`);
  for (const [, one, more] of b.PLURALS) if (OWN_PL[one] !== more) f.push(`PLURALS ${one}: the bank says ${more}, the gate says ${OWN_PL[one]}`);
  for (const [, today, , past] of b.PAST) if (OWN_PAST[today] !== past) f.push(`PAST "${today}": the bank says ${past}`);
  for (const [a, c] of b.DIFF_PAIRS) if (a === c || Math.abs(a.length - c.length) > 1 || [...new Set(a)].filter((x) => c.includes(x)).length < 1 || a.slice(-1) !== c.slice(-1) && a[0] !== c[0] && a.slice(1, 2) !== c.slice(1, 2)) f.push(`DIFF_PAIRS ${a}/${c}: not two near words`);
  for (const pr of b.PIC_PAIRS) if (pr[0][1] === pr[1][1]) f.push(`PIC_PAIRS ${pr[0][1]}: the two words are the same`);
  for (const [a, , c, , w, wp] of b.COMPOUNDS) if (OWN_COMP[a + '+' + c] !== wp || a + c !== w) f.push(`COMPOUNDS ${a} + ${c}: the bank says ${w} (${wp}), the gate says ${OWN_COMP[a + '+' + c]}`);
  for (const [, w, ph] of b.SOUND_WORDS) if (OWN_SOUNDS[w] !== ph.join(' ')) f.push(`SOUND_WORDS ${w}: the bank says ${ph.join(' ')}, the gate says ${OWN_SOUNDS[w]}`);
  for (const [s, m] of b.END_SENTENCES) if ((OWN_ASK.test(s) ? '?' : '.') !== m) f.push(`END_SENTENCES "${s}": the bank says ${m}`);
  for (const [right, wrong] of b.CAPITALS) if (!/^[A-Z]/.test(right) || /^[A-Z]/.test(wrong)) f.push(`CAPITALS ${right} / ${wrong}`);
  for (const [, w, a, z] of b.SPACE_WORDS) if (w[0].toUpperCase() !== a || w[w.length - 1].toUpperCase() !== z || /e$/.test(w)) f.push(`SPACE_WORDS ${w}: ${a} … ${z}`);
  for (const [, w, r] of b.CONTAINERS) if (OWN_CAP[w] !== r) f.push(`CONTAINERS ${w}: the bank says ${r}, the gate says ${OWN_CAP[w]}`);
  for (const [, s, t] of b.DAY) if (ownTime(s) !== t) f.push(`DAY "${s}": the bank says ${t}, the gate says ${ownTime(s)}`);
  for (const l of b.LUNCH_ORDER) { for (const r of l.right) if (OWN_LUNCH(l.q, r[1]) !== true) f.push(`LUNCH_ORDER ${l.q}: the bank says ${r[1]}`); for (const w of l.wrong) if (OWN_LUNCH(l.q, w[1]) !== false) f.push(`LUNCH_ORDER ${l.q}: the bank says not ${w[1]}`); }
  for (const [, w, , k] of b.BAKERY) if ((OWN_NEED.has(w) ? 'need' : 'want') !== k) f.push(`BAKERY ${w}: the bank says ${k}`);
  for (const [, w, , does] of b.TOOLS) if (OWN_TOOL[w] !== does) f.push(`TOOLS ${w}: the bank says ${does}, the gate says ${OWN_TOOL[w]}`);
  if (b.TABLET_STEPS.map((x) => x[0]).join() !== OWN_STEPS.join()) f.push('TABLET_STEPS: not ask, open, tap, close');
  return f;
}

function buildPage(t, lv, seed) {
  const b = t.build({ theme: null, difficulty: lv, locale: 'en', unit: null }, { rng: makeRng(instanceSeed({ typeId: t.id, theme: null, difficulty: lv, seedEpoch: 1, variant: seed })), variant: seed, seedVariant: seed });
  return { html: b.bodyHtml, meta: b.meta, extra: b.extraPages || [] };
}
const PIC_OK = new Map();
function picExists(p) {
  if (!PIC_OK.has(p)) { const [th, ...n] = p.split('/'); let okp = false; try { okp = !!resolve.fileUri(th, n.join('/')); } catch (e) { okp = false; } PIC_OK.set(p, okp); }
  return PIC_OK.get(p);
}
const FIXED_LABELS = [['whisper', 'inside voice', 'outside voice'], ['morning', 'afternoon', 'night'], ['same', 'different'], ['different', 'same'], ['yes', 'no'], ['no', 'yes'], ['.', '?'], ['?', '.']];
const isFixed = (opts) => FIXED_LABELS.some((l) => l.join('|') === opts.join('|')) || /^\d+$/.test(opts[0]);
const textOf = ($, el) => norm($(el).text());

/** the gate's own answer to one item, worked out from the page (undefined: no answer; null: nothing to judge) */
function ownAnswer(mode, $, it, opts, lv, X) {
  const id = $(it).attr('data-c3-item');
  const key = $(it).attr('data-c3-key');
  const q = $(it).attr('data-tx6-q') || '';
  switch (mode) {
    case 'keeptrying': {
      if (/^order/.test(id)) { const st = $(it).parent().find('[data-tx6-step]').attr('data-tx6-step'); return st; }
      if (id === 'words') return opts.map((o) => (OWN_KEEP.test(o) ? 1 : OWN_STOP.test(o) ? 0 : 'x')).join('');
      return undefined;
    }
    case 'bins': {
      if (/^m\d/.test(id)) return OWN_BIN[norm($(it).find('.t4-cap').first().text())];
      if (id === 'scissors') { const w = $(it).find('[data-c3-opt]').filter((i, o) => $(o).find('[data-tx6-safe="1"]').length > 0); return w.length === 1 ? w.attr('data-c3-opt') : undefined; }
      if (id === 'wrongbin') { const bad = $(it).find('[data-c3-opt]').filter((i, o) => { const pic = $(o).find('[data-c3-pic]').attr('data-c3-pic'); const bin = $(o).parent().find('[data-tx6-bin]').attr('data-tx6-bin'); return pic !== bin; }); return bad.length === 1 ? bad.attr('data-c3-opt') : undefined; }
      return undefined;
    }
    case 'feelings': {
      if (/^s\d/.test(id)) { const card = $(it).parents().filter((i, e) => $(e).find('.t2-read').length > 0).first(); const story = norm(card.find('.t2-read').first().text()); const names = card.find('[data-c3-item]').map((i, e) => ($(e).attr('data-tx6-q') || '').split(':')[1]).get(); const me = q.split(':')[1]; const other = names.find((n) => n !== me); return me && other ? ownFeel(aboutChild(story, me, other)) : undefined; }
      if (id === 'action') { const g = opts.filter((o) => OWN_GOOD_ACT[o] === true); return g.length === 1 ? g[0] : undefined; }
      return undefined;
    }
    case 'onetoy': { const v = opts.map((o) => OWN_FAIR_FIX[o]); if (v.some((x) => x === undefined)) return undefined; if ($(it).attr('data-c3-multi') === '1') return v.join(''); const r = opts.filter((o) => OWN_FAIR_FIX[o] === 1); return r.length === 1 ? r[0] : undefined; }
    case 'voices': {
      if (/^v\d/.test(id)) return ownVoice(q);
      if (/^g\d/.test(id)) { const who = q.split(':')[1]; const r = opts.filter((o) => (who === 'friend' ? /^(Hi|Hey)\b/ : /^Good morning\b/).test(o)); return r.length === 1 ? r[0] : undefined; }
      return undefined;
    }
    case 'sayit': {
      if (/^pl\d/.test(id)) { const m = /^([a-z]+)\/([a-z]+):([a-z]+)$/.exec(q); if (!m || OWN_PL[m[1]] !== m[2]) return undefined; const said = X.read.match(new RegExp(`Circle the (${m[1]}|${m[2]})\\.`)); return said ? (said[1] === m[1] ? 'one' : 'more') : undefined; }
      if (id === 'pron') { const p = q.split(':')[1]; const girl = $(it).find('[data-c3-opt="girl"]'); return girl.length && (p === 'her' || p === 'his') ? (p === 'her' ? 'girl' : 'boy') : undefined; }
      if (id === 'they') { const s = q.split(':')[1]; const want = s === 'They jump.' ? 2 : s === 'He jumps.' ? 1 : 0; const o = $(it).find('[data-c3-opt]').filter((i, e) => Number($(e).find('[data-tx6-count]').attr('data-tx6-count')) === want); return o.length === 1 ? o.attr('data-c3-opt') : undefined; }
      return undefined;
    }
    case 'samediff': {
      if (/^w\d/.test(id)) { const [a, b] = q.split('/'); return a && b ? (a === b ? 'same' : 'different') : undefined; }
      if (/^p\d/.test(id)) { const n = id.slice(1); const said = X.read.match(new RegExp(`(^|\\n)${n}\\. Circle the ([a-z]+)\\.`)); const pair = q.split(':')[0].split('/'); return said && pair.includes(said[2]) ? said[2] : undefined; }
      return undefined;
    }
    case 'compound': return OWN_COMP[q];
    case 'sounds': {
      if (/^b\d/.test(id)) { const n = id.slice(1); const m = X.read.match(new RegExp(`(^|\\n)${n}\\. Say the sounds: ([^.]+)\\.`)); if (!m) return undefined; const ph = m[2].split(' … ').map((x) => x.replace(/\//g, '')).join(' '); const w = Object.keys(OWN_SOUNDS).filter((k) => OWN_SOUNDS[k] === ph); return w.length === 1 ? w[0] : undefined; }
      if (/^s\d/.test(id)) { const w = q.split(':')[1]; return OWN_SOUNDS[w] ? String(OWN_SOUNDS[w].split(' ').length) : undefined; }
      return undefined;
    }
    case 'writeway': return /^end/.test(id) ? (OWN_ASK.test(q) ? '?' : '.') : undefined;
    case 'classnote': { if (!/^cap/.test(id)) return undefined; const r = opts.filter((o) => /^[A-Z]/.test(o)); return r.length === 1 ? r[0] : undefined; }
    case 'labelit': { const [k, w] = q.split(':'); if (!w) return undefined; return k === 'first' ? w[0].toUpperCase() : k === 'last' ? w[w.length - 1].toUpperCase() : undefined; }
    case 'holdsmore': {
      if (/^h\d/.test(id)) { const r = opts.map((o) => OWN_CAP[o]); if (r.some((x) => x === undefined)) return undefined; return opts[r.indexOf(Math.max(...r))]; }
      if (/^o\d/.test(id)) { const shown = $('[data-c3-item^="o"]').map((i, e) => ($(e).attr('data-tx6-q') || '').split(':')[1]).get(); const me = q.split(':')[1]; const sorted = shown.slice().sort((a, b) => OWN_CAP[a] - OWN_CAP[b]); return String(sorted.indexOf(me) + 1); }
      return undefined;
    }
    case 'myday': {
      if (/^t\d/.test(id)) return ownTime(q);
      if (id === 'lunch') { const ok = opts.filter((o) => OWN_LUNCH(q, o) === true); return ok.length === 1 ? ok[0] : undefined; }
      return undefined;
    }
    case 'likeme': { const m = /^[a-zA-Z]+:([^/]+)\/(.+)$/.exec(q); return m ? (m[1] === m[2] ? 'same' : 'different') : undefined; }
    case 'bakery': {
      const dots = (el) => $(el).find('[data-tx6-price] circle[r="7.5"]').length;
      if (/^pay/.test(id)) { const tag = $(it).parent().find('[data-tx6-price]'); return tag.length === 1 ? String(tag.find('circle[r="7.5"]').length) : undefined; }
      if (/^both/.test(id)) { const row = $(it).parent(); const tags = row.find('[data-tx6-price]'); if (tags.length !== 2) return undefined; const sum = tags.map((i, e) => $(e).find('circle[r="7.5"]').length).get().reduce((a, b) => a + b, 0); return sum <= 5 ? 'yes' : 'no'; }
      if (/^nw/.test(id)) { const kind = q.split(':')[0]; const r = opts.filter((o) => (kind === 'need' ? OWN_NEED.has(o) : !OWN_NEED.has(o))); return r.length === 1 ? r[0] : undefined; }
      return undefined;
    }
    case 'tablet': {
      if (/^m\d/.test(id)) return OWN_TOOL[q.split(':')[1]];
      if (/^st\d/.test(id)) { const k = q.split(':')[1]; const i = OWN_STEPS.indexOf(k); return i < 0 ? undefined : String(i + 1); }
      if (id === 'safe') return 'tell';
      return undefined;
    }
    case 'flags': {
      const row = norm($(it).parent().find('.t2-read').text());
      const want = /one big star|the Texas flag/.test(row) && !/United States|many stars/.test(row) ? 'texas' : /United States|many stars/.test(row) && !/one big star|Texas flag/.test(row) ? 'us' : undefined;
      const drawn = $(it).find('[data-c3-right="1"] [data-tx6-flag]').attr('data-tx6-flag');
      return want && drawn === want ? want : want ? `(the flag drawn is ${drawn})` : undefined;
    }
    default: return undefined;
  }
}

function pageFaults(id, lv, built, items) {
  const f = [];
  const P = `${id} L${lv}`;
  const mode = MODE[id];
  const $ = cheerio.load(built.html, null, false);
  const root = $('[data-dk^="c3-tx6-"]');
  if (root.length !== 1) return [`${P}: no page root`];
  if (root.attr('data-dk') !== 'c3-tx6-' + mode) f.push(`${P}: the root says ${root.attr('data-dk')}`);
  if (Number(root.attr('data-c3-level')) !== lv) f.push(`${P}: the root says level ${root.attr('data-c3-level')}`);
  const pics = $('[data-c3-pic]').map((i, e) => $(e).attr('data-c3-pic')).get();
  for (const p of new Set(pics)) if (!picExists(p)) f.push(`${P}: the picture ${p} is not in the library`);
  const bw = new Set(pics.map((p) => / bw/.test(p.split('/')[0])));
  if (bw.size > 1) f.push(`${P}: colour and black-and-white pictures mixed`);
  if (/undefined|NaN|\[object/.test($.root().text() + built.html.replace(/<style>[\s\S]*?<\/style>/g, ''))) f.push(`${P}: a missing value printed on the page`);
  const Xp = cheerio.load(built.extra.map((p) => p.bodyHtml).join(''), null, false);
  const X = { read: Xp('[data-c3-read]').map((i, e) => Xp(e).text()).get().join('\n') };
  let keyed = 0;
  $('[data-c3-item]').each((i, it) => {
    const iid = $(it).attr('data-c3-item');
    const key = $(it).attr('data-c3-key');
    const multi = $(it).attr('data-c3-multi') === '1';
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
      if (multi) { if (rights.join('') !== key) f.push(`${P} ${iid}: the key "${key}" is not the right options "${rights.join('')}"`); if (!r || r === opts.length) f.push(`${P} ${iid}: every option or none is right`); }
      else if (r !== 1) f.push(`${P} ${iid}: not one right option (${r})`);
      else if (opts[rights.indexOf(1)] !== key) f.push(`${P} ${iid}: the key "${key}" is not the right option "${opts[rights.indexOf(1)]}"`);
    }
    const own = ownAnswer(mode, $, it, opts, lv, X);
    if (own === undefined) f.push(`${P} ${iid}: the gate holds no answer for this item`);
    else if (own !== null && String(own) !== key) f.push(`${P} ${iid}: the key "${key}" is not the gate's answer "${own}"`);
    if (items && opts.length && !multi) items.push({ opts, right: rights.indexOf(1), fixed: isFixed(opts), pics: !optEls.every((o) => norm($(o).text()).toLowerCase().includes(String($(o).attr('data-c3-opt')).toLowerCase())), lens: optEls.map((o) => norm($(o).text()).length) });
  });
  $('[data-t2-record] [data-c3-right], [data-t2-record][data-c3-right]').each(() => { f.push(`${P}: a record part carries a right answer`); });
  // K-883: every letter asked is in the page's letter bank (the child can find it)
  if (mode === 'labelit') { const bank = $('.x6-letter').map((i, e) => norm($(e).text())).get(); $('[data-c3-item]').each((i, it) => { const k = $(it).attr('data-c3-key'); if (!bank.includes(k)) f.push(`${P}: the letter ${k} is asked but not in "Our letters"`); }); if (bank.length < new Set($('[data-c3-item]').map((i, e) => $(e).attr('data-c3-key')).get()).size + 3) f.push(`${P}: the letter bank holds only the answers`); }
  // K-878: there are more boxes than sounds (coloring every box is never the answer by itself)
  if (mode === 'sounds') $('[data-c3-item^="s"]').each((i, it) => { if ($(it).find('.c3-box').length <= Number($(it).attr('data-c3-key'))) f.push(`${P}: ${$(it).attr('data-c3-item')} has no more boxes than sounds`); });
  // K-883: the word is not printed under its picture (the child would copy its first letter)
  if (mode === 'labelit') $('[data-c3-item]').each((i, it) => { const w = ($(it).attr('data-tx6-q') || '').split(':')[1]; if (w && $(it).closest('.l2-card').find('.t4-cap').filter((j, e) => norm($(e).text()) === w).length) f.push(`${P}: the word "${w}" is printed beside its letter box`); });
  const open = isOpen(id, lv);
  if (open && keyed) f.push(`${P}: an open page carries ${keyed} keyed items`);
  if (!open && !keyed) f.push(`${P}: no keyed item on a closed page`);
  if (!Xp('[data-c3-teacherpage]').length) f.push(`${P}: no teacher page`);
  else if (keyed && !Xp('[data-c3-teacherlabel]').filter((i, e) => /^Key/.test(norm(Xp(e).text()))).length) f.push(`${P}: the teacher page has no key`);
  if (open && !/no wrong answer/i.test(Xp.root().text())) f.push(`${P}: the teacher page of an open page does not say there is no wrong answer`);
  if (/\btick(s|ed)?\b/i.test($.root().text() + Xp.root().text())) f.push(`${P}: British "tick" on the page`);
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
  // (K-885: a four-year-old does not read the names; the teacher does, and big things simply have longer names)
  for (const two of id === 'K-885' ? [] : [false, true]) {
    // measured on the text the page shows (an option's id can differ from its printed words)
    const L = (x) => x.lens || x.opts.map((o) => o.length);
    const its = items.filter((x) => !x.fixed && !x.pics && (two ? x.opts.length === 2 : x.opts.length >= 3) && L(x).every((o) => o > 3));
    if (its.length < 60) continue;
    const longest = its.filter((x) => L(x)[x.right] > Math.max(...L(x).filter((o, i) => i !== x.right))).length;
    const lim = two ? 0.7 : 0.55;
    if (longest / its.length > lim) f.push(`${id}: the right option is the longest in ${Math.round((100 * longest) / its.length)} % of ${its.length} items (${two ? 'two' : 'three or more'} options)`);
  }
  const fixed = items.filter((x) => x.fixed && !/^\d+$/.test(x.opts[0]));
  if (fixed.length >= 60) {
    const cnt = {}; for (const x of fixed) { const lab = x.opts[x.right]; cnt[lab] = (cnt[lab] || 0) + 1; }
    for (const [lab, c] of Object.entries(cnt)) if (c / fixed.length > 0.8) f.push(`${id}: "${lab}" is right in ${Math.round((100 * c) / fixed.length)} % of ${fixed.length} fixed-label rows`);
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
const has = (L, re) => L.length && L.every((h) => re.test(h));
const hasNot = (L, re) => L.every((h) => !re.test(h));
const meanCount = (L, re) => L.reduce((a, h) => a + (h.match(re) || []).length, 0) / Math.max(1, L.length);
// levels that rise by their content (a new kind of task), not by their amount
const CONTENT_RISE = {
  'K-870': { 2: ['level 2 puts the mixed-up story in order', (A, Z) => has(Z, /data-c3-item="order1"/) && hasNot(A, /data-c3-item="order1"/)], 3: ['level 3 draws the child’s own two tries', (A, Z) => meanCount(Z, /data-c3-draw/g) > meanCount(A, /data-c3-draw/g)] },
  'K-871': { 3: ['level 3 finds the thing in the wrong bin', (A, Z) => has(Z, /data-c3-item="wrongbin"/) && hasNot(A, /data-c3-item="wrongbin"/)] },
  'K-872': { 3: ['level 3 draws what the child does when angry', (A, Z) => has(Z, /data-c3-draw/) && hasNot(A, /data-c3-draw/)] },
  'K-873': { 3: ['level 3 judges four ways and draws its own fair way', (A, Z) => has(Z, /data-c3-draw/) && hasNot(A, /data-c3-draw/)] },
  'K-874': { 3: ['level 3 judges who and where, and the words for each listener', (A, Z) => has(Z, /data-c3-item="g1"/) && hasNot(A, /data-c3-item="g1"/)] },
  'K-875': { 2: ['level 2 adds yesterday’s words', (A, Z) => has(Z, /Yesterday/) && hasNot(A, /Yesterday/)], 3: ['level 3 adds her / his and he / they', (A, Z) => has(Z, /data-c3-item="pron"/) && hasNot(A, /data-c3-item="pron"/)] },
  'K-876': { 3: ['level 3 hears the one word of a near pair', (A, Z) => has(Z, /data-c3-item="p1"/) && hasNot(A, /data-c3-item="p1"/)] },
  'K-877': { 3: ['level 3 draws the new word', (A, Z) => has(Z, /data-c3-draw/) && hasNot(A, /data-c3-draw/)] },
  'K-878': { 3: ['level 3 blends and segments the same word', (A, Z) => has(Z, /Sounds:/) && hasNot(A, /Sounds:/)] },
  'K-879': { 3: ['level 3 adds the end marks of sentences read aloud', (A, Z) => has(Z, /data-c3-item="end1"/) && hasNot(A, /data-c3-item="end1"/)] },
  'K-880': { 3: ['level 3 adds the capital letters', (A, Z) => has(Z, /data-c3-item="cap1"/) && hasNot(A, /data-c3-item="cap1"/)] },
  'K-881': { 2: ['level 2 draws the work the child liked', (A, Z) => has(Z, /Draw the work you liked/) && hasNot(A, /Draw the work you liked/)], 3: ['level 3 draws two works', (A, Z) => meanCount(Z, /data-c3-draw/g) > meanCount(A, /data-c3-draw/g)] },
  'K-882': { 2: ['level 2 writes the name alone', (A, Z) => has(Z, /all by yourself/) && hasNot(A, /all by yourself/)], 3: ['level 3 writes the model itself and a friend’s name', (A, Z) => has(Z, /My friend’s name/) && hasNot(A, /My friend’s name/)] },
  'K-883': { 2: ['level 2 writes the last letter too', (A, Z) => has(Z, /data-c3-item="l1"/) && hasNot(A, /data-c3-item="l1"/)], 3: ['level 3 labels the child’s own drawing', (A, Z) => has(Z, /data-c3-draw/) && hasNot(A, /data-c3-draw/)] },
  'K-884': { 2: ['level 2 counts to 30', (A, Z) => has(Z, /data-tx6-path="30"/) && hasNot(A, /data-tx6-path="30"/)], 3: ['level 3 counts on from a start', (A, Z) => has(Z, /data-tx6-start-at/) && hasNot(A, /data-tx6-start-at/)] },
  'K-885': { 3: ['level 3 orders three', (A, Z) => has(Z, /data-c3-item="o1"/) && hasNot(A, /data-c3-item="o1"/)] },
  'K-886': { 3: ['level 3 adds before / after lunch and the months', (A, Z) => has(Z, /data-c3-item="lunch"/) && hasNot(A, /data-c3-item="lunch"/)] },
  'K-887': { 2: ['level 2 adds the hellos and breakfasts', (A, Z) => has(Z, /We say hello in many ways/) && hasNot(A, /We say hello in many ways/)], 3: ['level 3 draws what is the same and what is different', (A, Z) => has(Z, /one thing that is different/) && hasNot(A, /one thing that is different/)] },
  'K-888': { 3: ['level 3 decides whether 5 coins buy both', (A, Z) => has(Z, /data-c3-item="both1"/) && hasNot(A, /data-c3-item="both1"/)] },
  'K-889': { 3: ['level 3 numbers the tablet steps', (A, Z) => has(Z, /data-c3-item="st1"/) && hasNot(A, /data-c3-item="st1"/)] },
  'K-890': { 2: ['level 2 tells the class', (A, Z) => has(Z, /I told the class/) && hasNot(A, /I told the class/)], 3: ['level 3 says its own question', (A, Z) => has(Z, /My own question/) && hasNot(A, /My own question/)] },
  'K-891': { 2: ['level 2 colors the Texas flag', (A, Z) => has(Z, /data-tx6-color="texas"/) && hasNot(A, /data-tx6-color="texas"/)], 3: ['level 3 tells the flags apart by their stars and stripes', (A, Z) => has(Z, /data-c3-item="q1"/) && hasNot(A, /data-c3-item="q1"/)] },
};
function riseFaults(id, sig) {
  const f = [];
  const M = ['choose', 'produce', 'words', 'own', 'open', 'pics', 'draw'];
  for (const lv of [1, 2]) {
    const a = sig[lv], z = sig[lv + 1];
    const d = (CONTENT_RISE[id] || {})[lv + 1];
    if (d && d[1](a.pages || [], z.pages || [])) continue;
    if (d) { f.push(`${id}: level ${lv + 1} should rise by its content (${d[0]}) but the pages do not show it`); continue; }
    if (!M.some((m) => z[m] / z.n > 1.1 * (a[m] / a.n) + 0.01)) f.push(`${id}: level ${lv + 1} asks no more than level ${lv} (${M.map((m) => `${m} ${(a[m] / a.n).toFixed(1)}→${(z[m] / z.n).toFixed(1)}`).join(', ')})`);
  }
  return f;
}

/** the check cards: six or more for a closed type, none for a performance page, every picture in the library */
function cardFaults(items) {
  const f = [];
  for (const id of Object.keys(MODE)) {
    const it = items[id];
    if (NO_CARDS.has(id)) { if (it) f.push(`${id}: a performance page with check cards`); continue; }
    if (!it || it.length < 6) { f.push(`${id}: ${it ? it.length : 0} check cards (6 or more)`); continue; }
    for (const x of it) {
      const pics = (x.pics || []).concat(x.f ? [x.f] : []);
      for (const p of pics) if (!picExists(p)) f.push(`${id}: the card picture ${p} is not in the library`);
      const o = Array.isArray(x) ? x.slice(1) : x.pics ? x.pics : [x.right].concat(x.wrong);
      if (new Set(o).size !== o.length) f.push(`${id}: a card with an option twice`);
      if (/\btick/i.test(JSON.stringify(x))) f.push(`${id}: British "tick" on a card`);
    }
  }
  for (const id of Object.keys(items)) if (!MODE[id]) f.push(`${id}: a card for a type not of this batch`);
  return f;
}

/* ================================================================ run */
(async () => {
  const t0 = Date.now();
  // 1. registry
  const STR = JSON.parse(fs.readFileSync(path.join(WG, 'i18n', 'strings.en.json'), 'utf8'));
  const LVL = JSON.parse(fs.readFileSync(path.join(WG, 'i18n', 'level-instructions.json'), 'utf8'));
  const slugsElsewhere = new Map();
  for (const dir of ['k', 'g1', 'g2', 'g3', 'pre-k', 'prek', 'p']) {
    const d = path.join(WG, 'types', dir);
    if (!fs.existsSync(d)) continue;
    for (const fn of fs.readdirSync(d).filter((x) => x.endsWith('.js'))) {
      const m = /slug:\s*["']([^"']+)["']/.exec(fs.readFileSync(path.join(d, fn), 'utf8'));
      if (m) { if (!slugsElsewhere.has(m[1])) slugsElsewhere.set(m[1], []); slugsElsewhere.get(m[1]).push(fn); }
    }
  }
  const types = {};
  for (const id of IDS) {
    let t;
    try { t = loadType(id); } catch (e) { ok(false, `${id}: does not load (${e.message})`); continue; }
    types[id] = t;
    const file = fs.readdirSync(path.join(WG, 'types', 'k')).find((x) => x.startsWith(id + '-'));
    ok(!!file, `${id}: no file in types/k`);
    if (file) ok(/Object\.assign\(module\.exports, require\('\.\.\/_shared\/en-checks\.js'\)\.hooks\(module\.exports, 'K-8\d\d'\)\);\s*$/.test(fs.readFileSync(path.join(WG, 'types', 'k', file), 'utf8').replace(/"/g, "'")), `${id}: the type file does not end with the en-checks hook`);
    ok(t.id === id, `${id}: the module says ${t.id}`);
    ok(t.c3Mode === MODE[id], `${id}: mode ${t.c3Mode}, the gate expects ${MODE[id]}`);
    ok(JSON.stringify(t.onlyLocales) === '["en"]', `${id}: not English only`);
    ok([1, 2, 3].every((l) => t.difficulty && t.difficulty[l] !== undefined), `${id}: not three levels`);
    ok((slugsElsewhere.get(t.slug) || []).length === 1, `${id}: the slug ${t.slug} is used by ${(slugsElsewhere.get(t.slug) || []).join(', ')}`);
    ok(STR[id] && STR[id].title && STR[id].instruction, `${id}: no title or instruction in strings.en.json`);
    ok(STR[id] && STR[id].title && STR[id].title.length <= 70, `${id}: the title is longer than 70 characters`);
    const L = LVL[id] && (LVL[id].en || LVL[id]);
    const lvTexts = [1, 2, 3].map((l) => { try { return withLevelInstruction(resolveStrings(id, 'en', t), id, l, 'en').instruction; } catch (e) { return ''; } });
    ok(L && [1, 2, 3].every((l) => L[l] && L[l].en) && lvTexts.filter(Boolean).length === 3, `${id}: not three level instructions`);
    ok(new Set(lvTexts).size === 3, `${id}: two levels print the same instruction`);
    ok(!lvTexts.some((x) => /\btick/i.test(x)), `${id}: an instruction says "tick"`);
    let threw = false; try { t.build({ theme: null, difficulty: 1, locale: 'de', unit: null }, { rng: makeRng(1), variant: 1 }); } catch (e) { threw = true; }
    ok(threw, `${id}: builds a page in another locale`);
  }
  console.log(`registry: ${Object.keys(types).length} types`);

  // 2. the bank
  const bf = F.bankFaults();
  ok(!bf.length, `the factory's bank check: ${bf.slice(0, 4).join(' | ')}`);
  const ob = bankFaults(B);
  ok(!ob.length, `the bank against the gate's own answers: ${ob.slice(0, 8).join(' | ')} [${ob.length}]`);
  console.log(`bank: ${bf.length + ob.length} faults`);

  // 5. the check cards (before the pages: quick)
  const cf = cardFaults(ITEMS);
  ok(!cf.length, `check cards: ${cf.slice(0, 6).join(' | ')} [${cf.length}]`);
  let cards = 0;
  for (const id of Object.keys(types)) {
    if (NO_CARDS.has(id)) continue;
    const t = types[id];
    if (typeof t.checkPage !== 'function') { ok(false, `${id}: no check hook`); continue; }
    for (const lv of [1, 2, 3]) { try { const c = t.checkPage({ theme: null, difficulty: lv, locale: 'en' }, { rng: makeRng(instanceSeed({ typeId: id, theme: null, difficulty: lv, seedEpoch: 1, variant: 1 })), variant: 1, seedVariant: 1 }); ok(c && (JSON.stringify(c).match(/data-en-item/g) || []).length >= 6, `${id} L${lv}: the check page holds fewer than six cards`); cards++; } catch (e) { ok(false, `${id} L${lv}: the check page throws (${e.message})`); } }
  }
  console.log(`check cards: ${Object.keys(ITEMS).length} types carded, ${cards} check pages built`);

  // 3 + 4. pages and tells
  let pages = 0;
  const TELL = {};
  for (const id of POISON_ONLY ? [] : Object.keys(types)) {
    const t = types[id];
    const items = []; const pairs = {}; const sig = {};
    for (const lv of [1, 2, 3]) {
      const faults = []; let prev = null; pairs[lv] = [];
      sig[lv] = { choose: 0, produce: 0, words: 0, own: 0, open: 0, pics: 0, draw: 0, n: 0, pages: [] };
      for (let s = 1; s <= SEEDS; s++) {
        let b; try { b = buildPage(t, lv, s); } catch (e) { faults.push(`seed ${s}: ${e.message}`); continue; }
        pages++;
        { const $ = cheerio.load(b.html, null, false); const g = sig[lv]; g.n++;
          $('[data-c3-item]').each((i, e) => { const o = $(e).find('[data-c3-opt]'); if (!o.length) g.produce += 1; else g.choose += o.length; });
          g.words += norm($('.t2-read, .t2-word, .l2-head').map((i, e) => $(e).text()).get().join(' ')).split(' ').filter(Boolean).length;
          g.own += $('[data-dk-writerow]').length; g.open += $('[data-t2-record]').length; g.pics += $('[data-c3-pic]').length; g.draw += $('[data-c3-draw]').length;
          if (g.pages.length < 20) g.pages.push(b.html); }
        for (const x of pageFaults(id, lv, b, items)) faults.push(`seed ${s}: ${x}`);
        let words = []; try { words = t.levelSetWords(b.meta) || []; } catch (e) { faults.push(`seed ${s}: levelSetWords throws`); }
        if (!words.length) faults.push(`seed ${s}: no level-set words`);
        const kv = keyVector(b.html);
        if (s % 2 === 0 && prev) pairs[lv].push({ same: kv ? kv === prev.kv : b.html === prev.html, keyed: !!kv });
        prev = { kv, html: b.html };
      }
      ok(!faults.length, `${id} L${lv} pages (${SEEDS} seeds): ${[...new Set(faults.map((x) => x.replace(/^seed \d+: /, '')))].slice(0, 4).join(' | ')} [${faults.length}]`);
    }
    const rf = riseFaults(id, sig);
    ok(!rf.length, rf.join(' | '));
    TELL[id] = { items, pairs, sig };
    const tf = tellFaults(id, items, Object.fromEntries(Object.entries(pairs).filter(([lv]) => !(SAME_PAGE_OK[id] || []).includes(Number(lv)))));
    ok(!tf.length, tf.join(' | '));
  }
  console.log(`pages: ${pages} built and checked`);

  // 7a. poisons that need no browser, each against its clean control
  let poisons = 0, killed = 0;
  const judge = (name, faults, re) => { poisons++; const hit = faults.some((x) => re.test(x)); if (hit) killed++; ok(hit, `POISON ${name} survived (${faults.slice(0, 2).join(' | ') || 'no fault'})`); };
  const clean = (name, faults) => ok(!faults.length, `CONTROL ${name} is not clean: ${faults.slice(0, 2).join(' | ')}`);
  const page = (id, lv, s = 1) => buildPage(types[id] || loadType(id), lv, s);
  if (!NO_POISON) {
    const C = () => JSON.parse(JSON.stringify(B));
    clean('C0 the bank', bankFaults(C()));
    let b = C(); b.MATERIALS[0][2] = 'the block bin'; judge('B1 crayons sent to the block bin', bankFaults(b), /MATERIALS crayons/);
    b = C(); b.SCENES[1].kids[1].feel = 'happy'; judge('B2 a child who hides called happy', bankFaults(b), /SCENES dog Mia/);
    b = C(); b.FIXES[3].fair = true; judge('B3 grabbing called fair', bankFaults(b), /FIXES grab/);
    b = C(); b.VOICE_PLACES[1].key = 'outside voice'; judge('B4 an outside voice by a sleeping baby', bankFaults(b), /VOICES "A baby is sleeping"/);
    b = C(); b.PLURALS[4][2] = 'mouses'; judge('B5 "mouses"', bankFaults(b), /PLURALS mouse/);
    b = C(); b.COMPOUNDS[0][5] = 'weather/sun'; judge('B6 sun + flower pictured as the sun', bankFaults(b), /COMPOUNDS sun \+ flower/);
    b = C(); b.SOUND_WORDS[5][2] = ['s', 'n']; judge('B7 sun with two sounds', bankFaults(b), /SOUND_WORDS sun/);
    b = C(); b.SPACE_WORDS.push(['space/telescope', 'telescope', 'T', 'E']); judge('B8 a word ending in a silent e', bankFaults(b), /SPACE_WORDS telescope/);
    b = C(); b.CONTAINERS[0][2] = 9; judge('B9 a spoon that holds the most', bankFaults(b), /CONTAINERS spoon/);
    b = C(); b.DAY[0][2] = 'night'; judge('B10 waking up at night', bankFaults(b), /DAY "Leo wakes up\."/);
    b = C(); b.BAKERY[3][3] = 'need'; judge('B11 a cupcake called a need', bankFaults(b), /BAKERY cupcake/);
    b = C(); b.TOOLS[1][3] = 'type letters'; judge('B12 a camera that types', bankFaults(b), /TOOLS camera/);
    b = C(); b.END_SENTENCES[4][1] = '.'; judge('B13 a question with a period', bankFaults(b), /END_SENTENCES "Do you like bread"/);
    b = C(); b.TRY_WORDS.push('I give up.'); judge('B14 "I give up" among the keep-trying words', bankFaults(b), /TRY_WORDS "I give up\."/);
    b = C(); [b.TABLET_STEPS[0], b.TABLET_STEPS[3]] = [b.TABLET_STEPS[3], b.TABLET_STEPS[0]]; judge('B15 the tablet steps out of order', bankFaults(b), /TABLET_STEPS/);
    // the check cards
    clean('C1 the check cards', cardFaults(ITEMS));
    judge('K1 a closed type with five cards', cardFaults({ ...ITEMS, 'K-870': ITEMS['K-870'].slice(0, 5) }), /K-870: 5 check cards/);
    judge('K2 a performance page with cards', cardFaults({ ...ITEMS, 'K-882': ITEMS['K-870'] }), /K-882: a performance page with check cards/);
    judge('K3 a card picture not in the library', cardFaults({ ...ITEMS, 'K-877': ITEMS['K-877'].map((x, i) => (i ? x : { ...x, pics: ['flowers/moonflowerx', 'weather/sun'] })) }), /not in the library/);
    // the page checks
    const spoil = (built, fn) => { const $ = cheerio.load(built.html, null, false); fn($); return { ...built, html: $.html() }; };
    const PF = (id, lv, built) => pageFaults(id, lv, built, null);
    const swapRight = ($, it) => { const w = it.find('[data-c3-right="0"]').first(); it.find('[data-c3-right="1"]').attr('data-c3-right', '0'); w.attr('data-c3-right', '1'); it.attr('data-c3-key', w.attr('data-c3-opt')); };
    const c1 = page('K-874', 2); clean('C2 K-874 L2', PF('K-874', 2, c1));
    judge('P1 a wrong option made right (two right options)', PF('K-874', 2, spoil(c1, ($) => { $('[data-c3-item="v1"]').find('[data-c3-right="0"]').first().attr('data-c3-right', '1'); })), /not one right option \(2\)/);
    judge('P2 the right option made wrong (none right)', PF('K-874', 2, spoil(c1, ($) => { $('[data-c3-item="v1"]').find('[data-c3-right="1"]').attr('data-c3-right', '0'); })), /not one right option \(0\)/);
    judge('P3 a key that is not the right option', PF('K-874', 2, spoil(c1, ($) => { const it = $('[data-c3-item="v1"]'); it.attr('data-c3-key', it.find('[data-c3-right="0"]').first().attr('data-c3-opt')); })), /is not the right option/);
    judge('P4 the wrong voice keyed, key and all', PF('K-874', 2, spoil(c1, ($) => { swapRight($, $('[data-c3-item="v1"]')); })), /v1: the key .* is not the gate's answer/);
    judge('P5 an item without its key', PF('K-874', 2, spoil(c1, ($) => { $('[data-c3-item]').first().attr('data-c3-key', ''); })), /no key/);
    judge('P6 an option twice', PF('K-874', 2, spoil(c1, ($) => { const o = $('[data-c3-item="v1"]').find('[data-c3-opt]'); $(o[1]).attr('data-c3-opt', $(o[2]).attr('data-c3-opt')); })), /an option twice/);
    judge('P7 British "tick" on the page', PF('K-874', 2, spoil(c1, ($) => { $('.t2-read').first().append(' Tick the box.'); })), /British "tick"/);
    judge('P8 a picture not in the library', PF('K-874', 2, spoil(c1, ($) => { $('[data-c3-pic]').first().attr('data-c3-pic', 'fruits/unicornfruit'); })), /not in the library/);
    judge('P9 a black-and-white picture among colour', PF('K-874', 2, spoil(c1, ($) => { $('[data-c3-pic]').first().attr('data-c3-pic', 'apparel bw/cap'); })), /colour and black-and-white/);
    judge('P10 a missing value printed', PF('K-874', 2, spoil(c1, ($) => { $('.t2-read').first().append(' NaN'); })), /missing value/);
    const c3 = page('K-872', 2); clean('C3 K-872 L2', PF('K-872', 2, c3));
    judge('P11 a scared child keyed happy', PF('K-872', 2, spoil(c3, ($) => { const it = $('[data-c3-item^="s"][data-c3-key="scared"], [data-c3-item^="s"][data-c3-key="sad"]').first(); const w = it.find('[data-c3-opt="happy"]'); it.find('[data-c3-right="1"]').attr('data-c3-right', '0'); w.attr('data-c3-right', '1'); it.attr('data-c3-key', 'happy'); })), /the key "happy" is not the gate's answer/);
    judge('P12 the hurtful action keyed as the help', PF('K-872', 2, spoil(c3, ($) => { swapRight($, $('[data-c3-item="action"]')); })), /action: the key .* is not the gate's answer/);
    const c4 = page('K-873', 2); clean('C4 K-873 L2', PF('K-873', 2, c4));
    judge('P13 grabbing marked fair (multi key and all)', PF('K-873', 2, spoil(c4, ($) => { const it = $('[data-c3-item="p1"]'); it.find('[data-c3-right="0"]').attr('data-c3-right', '1'); it.attr('data-c3-key', it.find('[data-c3-opt]').map((i, e) => $(e).attr('data-c3-right')).get().join('')); })), /every option or none is right|is not the gate's answer/);
    const c5 = page('K-870', 2); clean('C5 K-870 L2', PF('K-870', 2, c5));
    judge('P14 a story picture numbered wrong', PF('K-870', 2, spoil(c5, ($) => { const a = $('[data-c3-item="order1"]'), z = $('[data-c3-item="order2"]'); const k = a.attr('data-c3-key'); a.attr('data-c3-key', z.attr('data-c3-key')); z.attr('data-c3-key', k); })), /order\d: the key .* is not the gate's answer/);
    const c6 = page('K-878', 1); clean('C6 K-878 L1', PF('K-878', 1, c6));
    judge('P15 a sound count keyed wrong', PF('K-878', 1, spoil(c6, ($) => { const it = $('[data-c3-item^="s"]').first(); it.attr('data-c3-key', String(Number(it.attr('data-c3-key')) + 1)); })), /s\d: the key .* is not the gate's answer/);
    judge('P16 exactly as many boxes as sounds', PF('K-878', 1, spoil(c6, ($) => { const it = $('[data-c3-item^="s"]').first(); while (it.find('.c3-box').length > Number(it.attr('data-c3-key'))) it.find('.c3-box').last().remove(); })), /no more boxes than sounds/);
    judge('P17 the blended word keyed as another picture', PF('K-878', 1, spoil(c6, ($) => { swapRight($, $('[data-c3-item="b1"]')); })), /b1: the key .* is not the gate's answer/);
    const c7 = page('K-883', 2); clean('C7 K-883 L2', PF('K-883', 2, c7));
    judge('P18 a letter asked that is not in the bank', PF('K-883', 2, spoil(c7, ($) => { const k = $('[data-c3-item="f1"]').attr('data-c3-key'); $('.x6-letter').filter((i, e) => $(e).text() === k).text('Q'); })), /is asked but not in "Our letters"/);
    judge('P19 the word printed beside its box', PF('K-883', 2, spoil(c7, ($) => { const it = $('[data-c3-item="f1"]'); it.before(`<span class="t4-cap">${it.attr('data-tx6-q').split(':')[1]}</span>`); })), /is printed beside its letter box/);
    judge('P20 a last letter keyed as the first', PF('K-883', 2, spoil(c7, ($) => { const it = $('[data-c3-item="l1"]'); it.attr('data-c3-key', $('[data-c3-item="f1"]').attr('data-c3-key') === it.attr('data-c3-key') ? 'Z' : $('[data-c3-item="f1"]').attr('data-c3-key')); })), /l1: the key .* is not the gate's answer/);
    const c8 = page('K-888', 3); clean('C8 K-888 L3', PF('K-888', 3, c8));
    judge('P21 "yes" for two things that cost more than 5 coins', PF('K-888', 3, spoil(c8, ($) => { const it = $('[data-c3-item="both1"]'); swapRight($, it); })), /both1: the key .* is not the gate's answer/);
    judge('P22 the price tags changed under the key', PF('K-888', 3, spoil(c8, ($) => { const it = $('[data-c3-item="both1"]'); if (it.attr('data-c3-key') === 'yes') it.parent().find('[data-tx6-price]').first().append('<circle cx="1" cy="1" r="7.5"/>'.repeat(6)); else it.parent().find('[data-tx6-price] circle[r="7.5"]').remove(); })), /both1: the key .* is not the gate's answer/);
    const c9 = page('K-891', 1); clean('C9 K-891 L1', PF('K-891', 1, c9));
    judge('P23 the checkered flag drawn where the Texas flag is keyed', PF('K-891', 1, spoil(c9, ($) => { $('[data-c3-right="1"] [data-tx6-flag]').first().attr('data-tx6-flag', 'checkered'); })), /the flag drawn is checkered/);
    const c10 = page('K-885', 2); clean('C10 K-885 L2', PF('K-885', 2, c10));
    judge('P24 the smaller container keyed', PF('K-885', 2, spoil(c10, ($) => { swapRight($, $('[data-c3-item="h1"]')); })), /h1: the key .* is not the gate's answer/);
    const c11 = page('K-886', 3); clean('C11 K-886 L3', PF('K-886', 3, c11));
    judge('P25 a time of day keyed wrong', PF('K-886', 3, spoil(c11, ($) => { swapRight($, $('[data-c3-item="t1"]')); })), /t1: the key .* is not the gate's answer/);
    const c12 = page('K-889', 3); clean('C12 K-889 L3', PF('K-889', 3, c12));
    judge('P26 a tool sent to what another tool does', PF('K-889', 3, spoil(c12, ($) => { const a = $('[data-c3-item="m1"]'), z = $('[data-c3-item="m2"]'); const k = a.attr('data-c3-key'); a.attr('data-c3-key', z.attr('data-c3-key')); z.attr('data-c3-key', k); })), /m\d: the key .* is not the gate's answer/);
    judge('P27 "keep it a secret" keyed', PF('K-889', 3, spoil(c12, ($) => { swapRight($, $('[data-c3-item="safe"]')); })), /safe: the key .* is not the gate's answer/);
    const co = page('K-882', 2); clean('C13 K-882 L2 (open)', PF('K-882', 2, co));
    judge('P28 a record part with a right answer', PF('K-882', 2, spoil(co, ($) => { $('[data-t2-record]').first().append('<span data-c3-opt="x" data-c3-right="1"></span>'); })), /record part carries a right answer/);
    judge('P29 an open page whose teacher page does not say "no wrong answer"', PF('K-882', 2, { ...co, extra: co.extra.map((p) => ({ ...p, bodyHtml: p.bodyHtml.replace(/no wrong answer/gi, 'one answer') })) }), /does not say there is no wrong answer/);
    judge('P30 a closed page with its items removed', PF('K-874', 2, spoil(c1, ($) => { $('[data-c3-item]').removeAttr('data-c3-item'); })), /no keyed item on a closed page/);
    // the tells
    const tc = TELL[Object.keys(TELL).find((x) => TELL[x].items.filter((i) => !i.fixed).length >= 200)] || { items: [], pairs: {} };
    if (tc.items.length) clean('C14 the tells of a clean type', tellFaults('T', tc.items, tc.pairs));
    const many = Array.from({ length: 120 }, (_, i) => ({ opts: ['one answer', 'two answer', 'six answer'], right: i % 3, fixed: false }));
    clean('C15 an even spread', tellFaults('T', many, {}));
    judge('T1 the right option always first', tellFaults('T', many.map((x) => ({ ...x, right: 0 })), {}), /sits at place 1 of/);
    judge('T2 the right option never first', tellFaults('T', many.map((x) => ({ ...x, right: 1 + (x.right % 2) })), {}), /sits at place 1 of .* in 0 %/);
    judge('T3 the right option always the longest', tellFaults('T', Array.from({ length: 120 }, () => ({ opts: ['a short one', 'a much longer right answer here', 'tiny one'], right: 1, fixed: false })), {}), /is the longest in 100 %/);
    judge('T4 one fixed label nearly always right', tellFaults('T', Array.from({ length: 100 }, () => ({ opts: ['whisper', 'inside voice', 'outside voice'], right: 0, fixed: true })), {}), /"whisper" is right in 100 %/);
    judge('T5 copies 1 and 2 alike', tellFaults('T', [], { 1: [{ same: true, keyed: true }, { same: false, keyed: true }] }), /copies 1 and 2 carry the same key pattern/);
    judge('T6 later copies alike', tellFaults('T', [], { 2: [{ same: false, keyed: true }].concat(Array.from({ length: 20 }, (_, i) => ({ same: i < 10, keyed: true }))) }), /later pairs of copies/);
    const sg = TELL['K-876'] && TELL['K-876'].sig;
    if (sg) { clean('C16 the content rise of K-876', riseFaults('K-876', sg)); judge('T7 a content level whose pages are the level below', riseFaults('K-876', { ...sg, 3: sg[2] }), /should rise by its content/); }
    const sa = TELL['K-878'] && TELL['K-878'].sig;
    if (sa) { judge('T8 level 2 the same page as level 1 (amount rise)', riseFaults('K-878', { ...sa, 2: sa[1] }), /level 2 asks no more than level 1/); }
  }

  // 6. render
  let swept = 0;
  if (!NO_RENDER) {
    const puppeteer = require(require.resolve('puppeteer', { paths: [WG] }));
    const { renderInstance } = require(path.join(WG, 'render', 'render-instance.js'));
    const OUTD = path.join(require('os').tmpdir(), 'verify-curr-en-tx6');
    fs.mkdirSync(OUTD, { recursive: true });
    const browser = await puppeteer.launch({ headless: 'new' });
    const pg = await browser.newPage();
    const swap = async (html, extra) => {
      await pg.evaluate((h, xs) => { document.querySelector('main.ws-body').innerHTML = h; const ex = [...document.querySelectorAll('[data-lcs-extra-page]')]; ex.forEach((e, i) => { const body = e.querySelector('main') || e; if (xs[i] != null && body) body.innerHTML = xs[i]; }); }, html, extra || []);
      await pg.evaluate(() => Promise.all([...document.images].map((im) => (im.complete ? 1 : new Promise((r) => { im.onload = im.onerror = r; })))));
      await pg.evaluate(() => document.fonts.ready.then(() => 1));
    };
    const strsOf = (id, t, lv) => withLevelInstruction(resolveStrings(id, 'en', t), id, lv, 'en');
    try {
      for (const id of POISON_ONLY ? [] : Object.keys(types)) {
        const t = types[id];
        for (const lv of [1, 2, 3]) {
          for (let v = 1; v <= 2; v++) {
            const base = `${id}-L${lv}-v${v}`;
            let r; try { r = await renderInstance({ type: t, theme: null, difficulty: lv, locale: 'en', strings: strsOf(id, t, lv), variant: v, page: pg, outDir: OUTD, baseName: base }); } catch (e) { ok(false, `${base}: ${e.message}`); continue; }
            const bad = [].concat(r.qa.lints || [], r.qa.verify || []);
            ok(!bad.length, `${base}: ${bad.slice(0, 3).join(' | ')}`);
            for (const x of fs.readdirSync(OUTD).filter((n) => n.startsWith(base))) try { fs.unlinkSync(path.join(OUTD, x)); } catch (e) {}
          }
          const seen = new Set(); const faults = [];
          for (let s = 1; s <= SWEEP; s++) {
            const b = buildPage(t, lv, s);
            const h = crypto.createHash('sha1').update(b.html + JSON.stringify(b.extra.map((x) => x.bodyHtml))).digest('hex');
            if (seen.has(h)) continue; seen.add(h);
            await swap(b.html, b.extra.map((x) => x.bodyHtml));
            for (const x of await t.verify(pg)) faults.push(`seed ${s}: ${x}`);
          }
          swept += seen.size;
          ok(!faults.length, `${id} L${lv} layout sweep (${seen.size} distinct): ${faults.slice(0, 4).join(' | ')}`);
        }
        process.stdout.write(id + ' ');
      }
      // 7b. render poisons: a page spoiled in the browser must fail its verify, each against the clean page
      if (!NO_POISON) {
        let t, base, baseX;
        const set = async (id, lv) => { t = types[id] || loadType(id); await renderInstance({ type: t, theme: null, difficulty: lv, locale: 'en', strings: strsOf(id, t, lv), variant: 1, page: pg, outDir: OUTD, baseName: 'poison-' + id }); base = await pg.evaluate(() => document.querySelector('main.ws-body').innerHTML); baseX = await pg.evaluate(() => [...document.querySelectorAll('[data-lcs-extra-page]')].map((e) => (e.querySelector('main') || e).innerHTML)); clean(`R0 the clean ${id} L${lv} page`, await t.verify(pg)); };
        const RP = async (name, fn, re) => { await swap(base, baseX); await pg.evaluate(fn); judge(name, await t.verify(pg), re); };
        await set('K-877', 1);
        await RP('R1 a picture shrunk to 30 px', () => { const im = document.querySelector('[data-dk^="c3-tx6-"] img'); im.style.width = '30px'; im.style.height = '30px'; im.style.minWidth = '0'; }, /a picture 30 px wide/);
        await RP('R2 the page too tall (a part grown by 300 px)', () => { document.querySelector('[data-c3-item]').style.marginTop = '300px'; }, /stack is \d+ px|exceeds|footer|overflow|beyond|starts \d+ px below/);
        await RP('R3 an option below 60 x 44 px', () => { const s = document.querySelector('.t2-pick'); s.style.width = '40px'; s.style.height = '30px'; s.style.overflow = 'hidden'; s.querySelectorAll('img').forEach((i) => { i.style.width = '64px'; i.style.height = '64px'; }); }, /an option \d+ x \d+ px \(pre-K/);
        await RP('R4 two options of an item on top of each other', () => { const o = document.querySelectorAll('[data-c3-item] .t2-pick'); o[1].style.marginLeft = '-' + (o[0].getBoundingClientRect().width + 8) + 'px'; }, /collide|overlap/);
        await set('K-883', 3);
        await RP('R5 a letter box below 40 px', () => { const b = document.querySelector('[data-c3-item] .c3-box'); b.style.width = '24px'; b.style.height = '24px'; }, /a number box \d+ px/);
        await RP('R6 a drawing box too low for a crayon', () => { const d = document.querySelector('[data-c3-draw]'); d.style.height = '50px'; d.style.minHeight = '0'; d.style.flex = 'none'; }, /a drawing box \d+ px tall/);
        await set('K-882', 1);
        await RP('R7 a writing row too low for a name', () => { const r = document.querySelector('[data-dk-writerow]'); r.style.height = '24px'; r.style.overflow = 'hidden'; }, /a writing row \d+ px tall/);
        await RP('R8 a word below 14 px', () => { document.querySelector('.t4-cap').style.fontSize = '10px'; }, /a word below 14 px/);
        await set('K-884', 2);
        await RP('R9 a counting step missing from the path', () => { document.querySelector('[data-tx6-seg="17"]').remove(); }, /the counting path does not run 1 to 30/);
        await set('K-879', 1);
        await RP('R10 the start dot moved to the bottom right', () => { const a = document.querySelector('[data-tx6-area] > div'); a.style.left = 'auto'; a.style.top = 'auto'; a.style.right = '8px'; a.style.bottom = '8px'; }, /start dot is not in the top-left corner/);
        await set('K-885', 1);
        await RP('R11 the container that holds more drawn smaller', () => { const it = document.querySelector('[data-tx6-rank]'); const big = [...it.querySelectorAll('[data-tx6-r]')].sort((a, b) => b.dataset.tx6R - a.dataset.tx6R)[0]; const im = big.querySelector('img'); im.style.width = '62px'; im.style.height = '62px'; }, /the one that holds more is not drawn bigger/);
        await set('K-886', 1);
        await RP('R12 a reading line below 15 px', () => { document.querySelector('.t2-read').style.fontSize = '12px'; }, /a reading line below 15 px/);
        await set('K-878', 3);
        await RP('R13 an option twice in one item', () => { const o = document.querySelectorAll('[data-c3-item]')[0].querySelectorAll('[data-c3-opt]'); o[1].dataset.c3Opt = o[0].dataset.c3Opt; }, /an option twice/);
      }
    } finally { await browser.close(); try { fs.rmSync(OUTD, { recursive: true, force: true }); } catch (e) {} }
    console.log(`\nrender + layout sweep: ${swept} distinct pages (seeds 1..${SWEEP})`);
  }
  if (!NO_POISON) console.log(`poisons: ${killed} of ${poisons} killed`);
  console.log(`\n${fails.length ? 'FAIL' : 'PASS'} — ${pass} assertions passed, ${fails.length} failed (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  for (const x of fails.slice(0, Number(process.env.GATE_SHOW || 40))) console.log('  x ' + String(x).slice(0, 400));
  process.exit(fails.length ? 1 : 0);
})();
