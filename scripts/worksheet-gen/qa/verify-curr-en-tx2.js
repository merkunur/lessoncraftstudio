/**
 * verify-curr-en-tx2.js — the gate of the English Texas batch TX2 (social studies, K-810 … K-814, G1-845 … G1-855,
 * G2-820 … G2-837, G3-890 … G3-900; factory types/_shared/curr-en-tx2.js, banks data/curr-en/tx2-*.js; 2026-12-15).
 *
 *   node qa/verify-curr-en-tx2.js              registry, bank, 400 seeds a level, tells, level rise, render + layout sweep, poisons
 *   node qa/verify-curr-en-tx2.js --quick      40 seeds, a sweep of 8
 *   node qa/verify-curr-en-tx2.js --poison     the poisons alone, each against its clean control
 *   --only=K-810,G2-833   --no-render   --no-poison   --seeds=N   --sweep=N
 *
 * What it holds that the factory does not: its OWN copy of the texts a child learns word for word (the Pledge of
 * Allegiance, 4 U.S.C. § 4; the Pledge to the Texas Flag, Texas Government Code § 3100.101; the first verses of
 * “The Star-Spangled Banner” and “America the Beautiful”), its own table of the dates every timeline prints, and its own
 * answer to every computed question, read from what the page PRINTS: the timeline (which came first or later, the year,
 * years apart, the decade, the century, decades apart), the map seen from above (left, right, across the hall, between,
 * next to, where the route starts and ends, the place the route passes; and no wrong option a child could defend), the
 * letters on the map and the globe, the tally marks of a class vote (counted from the strokes drawn), the table of two
 * communities, the money problems (from the numbers in the sentence), and the steps of saying a pledge. Everything else
 * is wired against the bank: the key is the right option, and the right option is the bank's.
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
const F = require(path.join(WG, 'types', '_shared', 'curr-en-tx2.js'));
const ART = require(path.join(WG, 'types', '_shared', 'curr-en-tx2-art.js'));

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
const ALL_IDS = [...range('K', 810, 814), ...range('G1', 845, 855), ...range('G2', 820, 837), ...range('G3', 890, 900)];
const IDS = ALL_IDS.filter((id) => !ONLY.length || ONLY.includes(id));
// history, government, holidays and family pages that carry a note for the teacher
const SENSITIVE = new Set(['K-811', 'G1-845', 'G1-848', 'G1-849', 'G1-851', 'G2-820', 'G2-824', 'G2-828', 'G2-829', 'G3-890', 'G3-891', 'G3-899']);

let pass = 0; const fails = [];
const ok = (c, m) => { if (c) pass++; else fails.push(m); };
const norm = (s) => String(s).replace(/[­⁠]/g, '').replace(/\|/g, ' ').replace(/\s+/g, ' ').trim();

/* ================================================================ 1. the gate's own texts and facts */
const TEXTS = {
  'pledge-us': 'I pledge allegiance to the Flag of the United States of America, and to the Republic for which it stands, one Nation under God, indivisible, with liberty and justice for all.',
  'pledge-tx': 'Honor the Texas flag; I pledge allegiance to thee, Texas, one state under God, one and indivisible.',
  'star-spangled-banner': 'O say can you see, by the dawn’s early light, What so proudly we hailed at the twilight’s last gleaming, Whose broad stripes and bright stars through the perilous fight, O’er the ramparts we watched, were so gallantly streaming? And the rocket’s red glare, the bombs bursting in air, Gave proof through the night that our flag was still there; O say does that star-spangled banner yet wave O’er the land of the free and the home of the brave?',
  'america-the-beautiful': 'O beautiful for spacious skies, For amber waves of grain, For purple mountain majesties Above the fruited plain! America! America! God shed His grace on thee, And crown thy good with brotherhood From sea to shining sea!',
};
// every dated event a timeline prints, with its year as the gate knows it (Sam's family timeline is made up: any year)
const YEARS = {
  'San Antonio is founded': 1718, 'Texas wins independence': 1836, 'Texas joins the United States': 1845, 'Texas becomes a state': 1845,
  'Juneteenth in Galveston': 1865, 'The State Capitol opens in Austin': 1888, 'Oil gushes at Spindletop': 1901, 'Houston guides the Moon landing': 1969,
  'A railroad crosses the country': 1869, 'The first airplane flight': 1903, 'The Model T car goes on sale': 1908, 'People walk on the Moon': 1969,
  'The first space shuttle flight': 1981, 'McCormick’s reaper': 1831, 'Bell’s telephone': 1876, 'The polio vaccine is declared safe': 1955,
  'Microsoft is started': 1975, 'Declaration of Independence': 1776, 'The Constitution is signed': 1787, 'The Civil War ends': 1865,
  'Women win the right to vote': 1920,
};
const MADE_UP = /^Sam(’s)? /;
// the computed questions that take two values and a step (years apart, how many more, the total, weeks of saving …)
const REASON = /^(apart|decades|more|total|half|weeks|give|spend|between|pass)$/;
const PLEDGE_STEPS = [/^Stand up/, /right hand over your heart/, /^Say the pledge/];
const BRITISH_TICK = /\b[Tt]ick (the|a|one|each|every|it|them|your|all|yes|no)\b(?! (bite|you|on|off|in|from|stuck))|\bticked\b|\btick box/;

/* ---------------------------------------------------------------- the computed answers, from the print */
const quoted = (s) => [...String(s).matchAll(/“([^”]+)”/g)].map((m) => norm(m[1]));
function timelineOwn(form, s, ev) {
  const q = quoted(s);
  const y = (l) => (ev.has(l) ? ev.get(l) : NaN);
  if (form === 'first' || form === 'last') { const [a, b] = q; if (y(a) === y(b)) return undefined; return (form === 'first') === (y(a) < y(b)) ? a : b; }
  if (form === 'year') return String(y(q[0]));
  if (form === 'apart') return `${y(q[1]) - y(q[0])} years`;
  if (form === 'decade') return `the ${Math.floor(y(q[0]) / 10) * 10}s`;
  if (form === 'century') return `the ${Math.floor(y(q[0]) / 100) * 100}s`;
  if (form === 'decades') return `${(y(q[1]) - y(q[0])) / 10} decades`;
  return undefined;
}
/** the map as printed: cells of the places, the route; hallRow comes from the bank map with exactly these places */
function gridRead($, B, pool) {
  const cells = new Map();
  $('[data-tx-grid] [data-tx-place]').each((i, e) => { const [r, c] = $(e).attr('data-tx-cell').split(',').map(Number); cells.set($(e).attr('data-tx-place'), [r, c]); });
  const ra = $('[data-tx-grid] [data-tx-route]').attr('data-tx-route');
  const route = ra ? ra.split(';').map((x) => x.split(',').map(Number)) : null;
  const G = B[pool];
  const same = (m) => m.places.length === cells.size && m.places.every(([id, r, c]) => cells.has(id) && cells.get(id)[0] === r && cells.get(id)[1] === c);
  const M = G.maps.find((m) => same(m) && JSON.stringify(m.route || null) === JSON.stringify(route)) || G.maps.find(same);
  return { cells, route, G, M, at: (r, c) => [...cells].find(([, rc]) => rc[0] === r && rc[1] === c)?.[0] || null };
}
const cheb = (a, b) => Math.max(Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1]));
function gridOwn(form, s, R) {
  const byLabel = (l) => Object.keys(R.G.places).find((id) => norm(R.G.places[id].label) === norm(l) && R.cells.has(id));
  let m, about = [], right;
  const h = R.M && R.M.hallRow;
  if ((m = /^What is just (left|right) of the (.+)\?$/.exec(s))) { about = [byLabel(m[2])]; const [r, c] = R.cells.get(about[0]); right = R.at(r, c + (m[1] === 'left' ? -1 : 1)); }
  else if ((m = /^What is across the hall from the (.+)\?$/.exec(s))) { about = [byLabel(m[1])]; const [r, c] = R.cells.get(about[0]); right = h == null ? null : R.at(2 * h - r, c); }
  else if ((m = /^What is between the (.+) and the (.+)\?$/.exec(s))) { about = [byLabel(m[1]), byLabel(m[2])]; const [a, b] = about.map((x) => R.cells.get(x)); right = a[0] === b[0] && Math.abs(a[1] - b[1]) === 2 ? R.at(a[0], (a[1] + b[1]) / 2) : null; }
  else if ((m = /^What is next to the (.+)\?$/.exec(s))) { about = [byLabel(m[1])]; const [r, c] = R.cells.get(about[0]); const ns = [R.at(r, c - 1), R.at(r, c + 1)].filter(Boolean); right = ns.length === 1 ? ns[0] : null; }
  else if (/^Where does the route (start|end)\?$/.test(s)) { const p = /start/.test(s) ? R.route[0] : R.route[R.route.length - 1]; right = R.at(p[0], p[1]); }
  else if (/^Which place does the route go past on the way\?$/.test(s)) right = 'PASS';
  else return { right: undefined };
  return { right, about, form };
}
/** places beside the route as drawn: orthogonally next to a cell of the route, not the places it starts or ends at */
function beside(R) {
  if (!R.route) return [];
  const ends = [R.route[0], R.route[R.route.length - 1]].map(([r, c]) => R.at(r, c));
  const mid = R.route.slice(1, -1);
  return [...R.cells.keys()].filter((id) => !ends.includes(id) && mid.some((p) => { const q = R.cells.get(id); return Math.abs(p[0] - q[0]) + Math.abs(p[1] - q[1]) === 1; }));
}
/** a wrong option a child could defend on the map */
function gridDefensible(form, about, o, R) {
  const q = R.cells.get(o); if (!q) return false;
  const A = about.map((x) => R.cells.get(x));
  const h = R.M && R.M.hallRow;
  if (form === 'next') return A.some((a) => cheb(a, q) <= 1 || (h != null && q[0] === 2 * h - a[0] && Math.abs(q[1] - a[1]) <= 1));
  if (form === 'left' || form === 'right') { const d = form === 'left' ? -1 : 1; return A.some((a) => Math.abs(a[0] - q[0]) === 1 && q[1] === a[1] + d); }
  if (form === 'across') return A.some((a) => h != null && q[0] === 2 * h - a[0] && Math.abs(a[1] - q[1]) === 1);
  if (form === 'pass') return false;
  if (form === 'start' || form === 'end') return beside(R).includes(o);
  return false;
}
function voteRead($, part) {
  const tab = $(part).prevAll().find('[data-tx-vote]').first();
  const rows = tab.find('tr').toArray().slice(1).map((tr) => {
    const c = norm($(tr).find('td').first().text());
    const svg = $(tr).find('svg[data-tx-count]');
    return { c, n: svg.find('line').length, said: Number(svg.attr('data-tx-count')) };
  });
  return rows;
}
function voteOwn(s, rows) {
  const q = quoted(s);
  const total = rows.reduce((a, x) => a + x.n, 0);
  const max = Math.max(...rows.map((x) => x.n)), min = Math.min(...rows.map((x) => x.n));
  const n = (c) => (rows.find((x) => x.c === c) || { n: NaN }).n;
  if (/most votes\?$/.test(s)) { const w = rows.filter((x) => x.n === max); return w.length === 1 ? w[0].c : undefined; }
  if (/fewest votes\?$/.test(s)) { const w = rows.filter((x) => x.n === min); return w.length === 1 ? w[0].c : undefined; }
  if (/^How many votes did/.test(s)) return String(n(q[0]));
  if (/^How many more votes did/.test(s)) return String(n(q[0]) - n(q[1]));
  if (/voted in all\?$/.test(s)) return String(total);
  if (/more than half of all the votes\?$/.test(s)) return 2 * n(q[0]) > total ? 'yes' : 'no';
  return undefined;
}
function budgetOwn(s) {
  let m;
  if ((m = /gets \$(\d+)\. .* puts \$(\d+) in savings\. How much money is left to spend\?$/.exec(s))) return `$${m[1] - m[2]}`;
  if ((m = /saves \$(\d+) every week for .+\. It costs \$(\d+)\. How many weeks must/.exec(s))) return Number(m[2]) % Number(m[1]) ? undefined : `${m[2] / m[1]} weeks`;
  if ((m = /earns \$(\d+)\. .* donates \$(\d+) to .+ and saves \$(\d+)\. How much is left/.exec(s))) return `$${m[1] - m[2] - m[3]}`;
  return undefined;
}
function tableOwn($, part, c) {
  const tab = $(part).prevAll().find('[data-tx-table]').first();
  const trs = tab.find('tr').toArray();
  const names = $(trs[0]).find('td').toArray().slice(1).map((e) => norm($(e).text()));
  const hits = [];
  trs.slice(1).forEach((tr) => $(tr).find('td').toArray().slice(1).forEach((td, j) => { if (norm($(td).text()).includes(norm(c))) hits.push(names[j]); }));
  return hits.length === 1 ? hits[0] : undefined;
}
function letterOwn($, it, s, B, pool, kind) {
  const m = /[Ww]hich letter marks (.+)\?$/.exec(s);
  if (!m) return undefined;
  const name = norm(m[1]);
  let id;
  if (kind === 'usmap') id = Object.keys(ART.PLACES).find((k) => norm(ART.PLACES[k].name) === name);
  else id = Object.keys(B[pool].names).find((k) => norm(B[pool].names[k]) === name);
  const box = $(it).parents().filter((i, e) => $(e).find(kind === 'usmap' ? '[data-tx-usmap]' : '[data-tx-globe]').length).first();
  const ls = box.find(`[data-tx-mark="${id}"]`);
  return ls.length === 1 ? ls.attr('data-tx-letter') : undefined;
}

/* ================================================================ 2. the bank against the gate */
function bankFaults(bankOf) {
  const f = [];
  for (const id of ALL_IDS) {
    let B; try { B = bankOf(id); } catch (e) { f.push(`${id}: no bank`); continue; }
    if (!B.lines || !/^SS\.[K123]\.\d+\.[A-Z]/.test(B.lines)) f.push(`${id}: no TEKS lines`);
    if (!B.teach || B.teach.length < 80) f.push(`${id}: no teaching note`);
    if (SENSITIVE.has(id) !== !!B.sensitive) f.push(`${id}: ${SENSITIVE.has(id) ? 'a sensitive page not marked sensitive' : 'marked sensitive, the gate does not hold it so'}`);
    if (B.sensitive && (!B.note || B.note.length < 60)) f.push(`${id}: a sensitive page without its note for the teacher`);
    for (const [k, P] of Object.entries(B)) {
      if (!P || typeof P !== 'object' || Array.isArray(P) || k === 'plan') continue;
      if (k.startsWith('text')) {
        const own = TEXTS[P.id];
        if (!own) f.push(`${id} ${k}: a text to learn the gate does not hold (${P.id})`);
        else if (norm(P.lines.map((l) => l.t).join(' ')) !== own) f.push(`${id} ${k}: ${P.id} is not word for word`);
      }
      if (k.startsWith('timeline')) for (const L of P.lists) for (const [y, l] of L.events) {
        const lab = norm(l);
        if (MADE_UP.test(lab)) continue;
        if (!(lab in YEARS)) f.push(`${id} ${k}: the gate holds no date for “${lab}”`);
        else if (YEARS[lab] !== y) f.push(`${id} ${k}: “${lab}” is ${YEARS[lab]} for the gate, the bank says ${y}`);
      }
      const qsets = k.startsWith('choose') ? [P.items] : k.startsWith('story') ? P.texts.map((t) => t.qs) : [];
      for (const items of qsets) for (const x of items) {
        if (x.wrong.includes(x.right)) f.push(`${id} ${k}: the right answer among the wrong ("${x.right}")`);
        if (new Set(x.wrong).size !== x.wrong.length) f.push(`${id} ${k}: a wrong answer twice ("${x.s}")`);
      }
      if (k.startsWith('match')) for (const x of P.items) if (x.also.includes(x.b)) f.push(`${id} ${k}: "${x.a}" lists its own answer as also`);
      if (k.startsWith('order')) for (const L of P.lists) if (L.steps.some((s) => /pledge/i.test(s)) && L.steps.length === 3) {
        PLEDGE_STEPS.forEach((re, i) => { if (!re.test(L.steps[i])) f.push(`${id} ${k}: the pledge step ${i + 1} is not “${re.source}”`); });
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
  if (!PIC_OK.has(p)) { const [th, ...n] = p.split('/'); let okp = false; try { okp = !!resolve.fileUri(th, n.join('/')); } catch (e) { okp = false; } PIC_OK.set(p, okp); }
  return PIC_OK.get(p);
}
const isBw = (p) => / bw$/.test(p.split('/')[0]) || / bw /.test(p.split('/')[0]);

function pageFaults(id, lv, built, items, bankOf) {
  const f = [];
  const P = `${id} L${lv}`;
  const B = bankOf(id);
  const $ = cheerio.load(built.html, null, false);
  const root = $('[data-dk^="c3-tx2-"]');
  if (root.length !== 1) return [`${P}: no page root`];
  if (Number(root.attr('data-c3-level')) !== lv) f.push(`${P}: the root says level ${root.attr('data-c3-level')}`);
  const pics = $('[data-c3-pic]').map((i, e) => $(e).attr('data-c3-pic')).get().map((p) => p.replace(/^(many:|one:)/, ''));
  for (const p of new Set(pics)) if (!picExists(p)) f.push(`${P}: the picture ${p} is not in the library`);
  if (new Set(pics.map(isBw)).size > 1) f.push(`${P}: colour and black-and-white pictures mixed`);
  if (/undefined|NaN|\[object/.test($.root().text())) f.push(`${P}: a missing value printed on the page`);
  // the texts to learn, word for word as printed
  $('[data-tx-text]').each((i, e) => {
    const tid = $(e).attr('data-tx-text');
    const said = norm($(e).find('[data-tx-say]').map((j, x) => $(x).text()).get().join(' '));
    if (!TEXTS[tid]) f.push(`${P}: a text to learn the gate does not hold (${tid})`);
    else if (said !== TEXTS[tid]) f.push(`${P}: ${tid} is not printed word for word`);
  });
  // the timeline: every printed date against the gate's own
  const ev = new Map();
  $('[data-tx-art="timeline"] [data-tx-year]').each((i, e) => {
    const lab = norm($(e).attr('data-tx-ev')), y = Number($(e).attr('data-tx-year'));
    ev.set(lab, y);
    if (!MADE_UP.test(lab) && YEARS[lab] !== y) f.push(`${P}: the timeline prints “${lab}” in ${y}, the gate says ${YEARS[lab]}`);
  });
  // the map: the route drawn as the bank's, from the edge of one place to the edge of another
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
    // the part: a list part carries data-tx-part; the letters of a map or globe stand in the card after its heading
    let part = $(it).closest('[data-tx-part]');
    let kind, pool;
    if (part.length) [kind, pool] = String(part.attr('data-tx-part')).split(':');
    else if ($(it).parents().filter((j, e) => $(e).find('[data-tx-usmap]').length).length) { kind = 'usmap'; pool = /^(usmap\d*)/.exec(iid)[1]; }
    else if ($(it).parents().filter((j, e) => $(e).find('[data-tx-globe]').length).length) { kind = 'globe'; pool = /^(globe\d*)/.exec(iid)[1]; }
    const row = $(it).closest('.l2-card');
    const text = norm(row.find('[data-tx-line]').first().text());
    const rowPic = row.find('img[data-c3-pic]').filter((j, im) => !$(im).closest('[data-c3-item]').length).first().attr('data-c3-pic') || null;
    const qf = $(it).attr('data-tx-q') || $(it).closest('[data-tx-q]').attr('data-tx-q');
    const Pp = B[pool];
    let bank, own = null;
    if (kind === 'sort' && Pp) {
      const c = Pp.cards.find((x) => (x.t ? norm(x.t) === text : x.pic === rowPic));
      if (!c) f.push(`${P} ${iid}: the card "${text}" is not in the bank`);
      else bank = opts.length === 2 && opts[0] === 'good' ? (c.c === 0 ? 'good' : 'not') : Pp.cols[c.c];
    } else if ((kind === 'choose' || kind === 'story') && Pp) {
      const all = kind === 'choose' ? Pp.items : Pp.texts.flatMap((t) => t.qs);
      const x = all.find((y) => norm(y.s) === text && opts.includes(y.right) && opts.every((o) => o === y.right || y.wrong.includes(o))) || all.find((y) => norm(y.s) === text);
      if (!x) f.push(`${P} ${iid}: the problem "${text}" is not in the bank`);
      else { bank = x.right; for (const o of opts) if (o !== x.right && !x.wrong.includes(o)) f.push(`${P} ${iid}: the option "${o}" is not the bank's`); }
      if (kind === 'story' && x) {
        const T = Pp.texts.find((t) => t.qs.includes(x));
        if (!$(`[data-tx-story]`).filter((j, e) => norm($(e).attr('data-tx-story')) === norm(T.title)).length) f.push(`${P} ${iid}: a question of “${T.title}” under another story`);
      }
    } else if (kind === 'pick' && Pp) {
      const x = Pp.items.find((y) => norm(y.q) === text && opts.includes(y.right));
      if (!x) f.push(`${P} ${iid}: the picture question "${text}" is not in the bank`);
      else bank = x.right;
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
      if (onPage.length === 3 && onPage.some((s) => /pledge/i.test(s))) { const k = PLEDGE_STEPS.findIndex((re) => re.test(text)); own = k < 0 ? undefined : String(k + 1); }
    } else if (kind === 'timeline') {
      own = timelineOwn(qf, text, ev);
    } else if (kind === 'grid' && Pp) {
      const R = gridRead($, B, pool);
      if (!R.M) { f.push(`${P} ${iid}: the map printed is none of the bank's`); return; }
      if (R.M.route && (!R.route || JSON.stringify(R.route) !== JSON.stringify(R.M.route))) f.push(`${P} ${iid}: the route drawn is not the bank's`);
      const ids = $(it).attr('data-tx-ids') ? $(it).attr('data-tx-ids').split(',') : opts;
      const keyId = $(it).attr('data-tx-ids') ? ids[opts.indexOf(key)] : key;
      if ($(it).attr('data-tx-ids')) ids.forEach((x, j) => { if (!R.G.places[x] || norm(R.G.places[x].label) !== norm(opts[j])) f.push(`${P} ${iid}: the option "${opts[j]}" is not the place ${x}`); });
      const g = gridOwn(qf, text, R);
      let ownId = g.right;
      if (ownId === 'PASS') { const b = ids.filter((x) => beside(R).includes(x)); ownId = b.length === 1 ? b[0] : undefined; }
      if (ownId === undefined || ownId === null) f.push(`${P} ${iid}: the gate finds no single answer on the map for "${text}"`);
      else if (ownId !== keyId) f.push(`${P} ${iid}: the key "${key}" is not the gate's answer "${R.G.places[ownId] ? R.G.places[ownId].label : ownId}" on the map`);
      for (const o of ids) if (o !== keyId && gridDefensible(qf, g.about || [], o, R)) f.push(`${P} ${iid}: "${R.G.places[o].label}" stands beside "${text}", which a child could defend on the map`);
      own = null;
    } else if (kind === 'usmap' || kind === 'globe') {
      own = letterOwn($, it, norm($(it).parent().find('[data-tx-line]').first().text()), B, pool, kind);
    } else if (kind === 'vote') {
      const rows = voteRead($, part);
      for (const r of rows) if (r.n !== r.said) f.push(`${P} ${iid}: the tally of “${r.c}” draws ${r.n} strokes for ${r.said} votes`);
      own = voteOwn(text, rows);
    } else if (kind === 'table') {
      own = tableOwn($, part, $(it).closest('[data-tx-cellask]').attr('data-tx-cellask'));
    } else if (kind === 'budget') {
      own = budgetOwn(text);
    } else f.push(`${P} ${iid}: an item outside a known part (${kind})`);
    if (bank !== undefined && bank !== key) f.push(`${P} ${iid}: the key "${key}" is not the bank's answer "${bank}"`);
    if (own === undefined) f.push(`${P} ${iid}: the gate holds no answer for "${text || rowPic}"`);
    else if (own !== null && String(own) !== key) f.push(`${P} ${iid}: the key "${key}" is not the gate's answer "${own}"`);
    if (items && opts.length) items.push({ opts, right: rights.indexOf(1), fixed: kind === 'sort' || kind === 'usmap' || kind === 'globe' || kind === 'grid' });
  });
  $('[data-t2-record] [data-c3-right], [data-t2-record][data-c3-right]').each(() => { f.push(`${P}: a record part carries a right answer`); });
  // a timeline asks the year of an event: no other line of the page may print that year (an answer told elsewhere)
  const other = $('[data-tx-line]').filter((i, e) => !$(e).closest('[data-tx-part^="timeline"]').length).map((i, e) => $(e).text()).get().join(' ') + ' ' + $('.t2-read, .c3-optw, .c3-chip').filter((i, e) => !$(e).closest('[data-tx-part^="timeline"]').length).map((i, e) => $(e).text()).get().join(' ');
  $('[data-tx-part^="timeline"] [data-tx-q="year"]').each((i, e) => { const k = $(e).find('[data-c3-item]').attr('data-c3-key'); if (k && new RegExp('\\b' + k + '\\b').test(other)) f.push(`${P}: the year ${k} a timeline question asks stands elsewhere on the page`); });
  const asked = $('[data-tx-part^="pick"] [data-c3-item], [data-tx-part^="choose"] [data-c3-item], [data-tx-part^="match"] [data-c3-item], [data-tx-part^="story"] [data-c3-item]').map((i, it) => norm($(it).closest('.l2-card').find('[data-tx-line]').first().text())).get();
  if (new Set(asked).size !== asked.length) f.push(`${P}: a question twice on the page`);
  $('[data-tx-part]').filter((i, p) => !$(p).is('[data-t2-record], [data-t2-text]') && !/^(learn|text)/.test($(p).attr('data-tx-part'))).each((i, p) => {
    const boxes = $(p).find('.c3-opt').length, chips = $(p).find('.c3-chip').length;
    const heads = [norm($(p).prev().text())].concat($(p).find('.l2-head').map((j, e) => norm($(e).text())).get()).join(' | ');
    if (boxes && chips) f.push(`${P}: a ${$(p).attr('data-tx-part').split(':')[0]} part mixes check boxes and chips`);
    if (boxes && /\bCircle\b/.test(heads)) f.push(`${P}: “Circle” over check boxes (${heads.slice(0, 60)})`);
    if (chips && /\bCheck\b/.test(heads)) f.push(`${P}: “Check” over word chips (${heads.slice(0, 60)})`);
  });
  const Xt = cheerio.load(built.extra.map((p) => p.bodyHtml).join(''), null, false).root().text();
  // a card of names to look up has its answers on the teacher page (Names to look up), not “no wrong answer”
  const open = $('[data-t2-record]').filter((i, e) => !(/^card/.test($(e).attr('data-tx-part') || '') && /Names to look up/.test(Xt))).length;
  if (!keyed) f.push(`${P}: no keyed item`);
  const Xp = cheerio.load(built.extra.map((p) => p.bodyHtml).join(''), null, false);
  if (!Xp('[data-c3-teacherpage]').length) f.push(`${P}: no teacher page`);
  else {
    if (keyed && !Xp('[data-c3-teacherlabel]').filter((i, e) => /^Key/.test(norm(Xp(e).text()))).length) f.push(`${P}: the teacher page has no key`);
    if (!/SS\.[K123]\.\d+\.[A-Z]/.test(Xp.root().text())) f.push(`${P}: the teacher page names no TEKS line`);
  }
  if (open && !/no wrong answer/i.test(Xp.root().text())) f.push(`${P}: the teacher page of an open part does not say there is no wrong answer`);
  if (B.sensitive && !Xp('[data-c3-teacherlabel]').filter((i, e) => /note for the teacher/i.test(Xp(e).text())).length) f.push(`${P}: a sensitive page without its note for the teacher`);
  if (BRITISH_TICK.test($.root().text() + ' ' + Xp.root().text())) f.push(`${P}: British "tick" on the page`);
  if (/\w [.,;:!?]/.test(norm($.root().text()))) f.push(`${P}: a space before a punctuation mark`);
  if (/(^|\s)"|"(\s|$)/.test($.root().text())) f.push(`${P}: straight quotes on the page`);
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
  const M = ['choose', 'produce', 'words', 'own', 'open', 'kinds', 'reason'];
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
  const CHECKS = require(path.join(WG, 'types', '_shared', 'en-check-items-tx2.js'));
  const enChecks = fs.readFileSync(path.join(WG, 'types', '_shared', 'en-checks.js'), 'utf8');
  ok(/require\('\.\/en-check-items-tx2\.js'\)/.test(enChecks), 'en-checks.js does not load en-check-items-tx2.js');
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
    ok(STR[id] && STR[id].title && STR[id].instruction, `${id}: no title or instruction in strings.en.json`);
    ok(STR[id] && STR[id].title && STR[id].title.length <= 70, `${id}: the title is longer than 70 characters`);
    ok(STR[id] && t.i18n && t.i18n.en && STR[id].title === t.i18n.en.title, `${id}: strings.en.json and the type disagree on the title`);
    const L = LVL[id] && (LVL[id].en || LVL[id]);
    const lvTexts = [1, 2, 3].map((l) => { try { return withLevelInstruction(resolveStrings(id, 'en', t), id, l, 'en').instruction; } catch (e) { return ''; } });
    ok(L && [1, 2, 3].every((l) => L[l] && L[l].en) && lvTexts.filter(Boolean).length === 3, `${id}: not three level instructions`);
    ok(new Set(lvTexts).size === 3, `${id}: two levels print the same instruction`);
    ok(!lvTexts.some((x) => BRITISH_TICK.test(x)), `${id}: an instruction says "tick"`);
    let threw = false; try { t.build({ theme: null, difficulty: 1, locale: 'de', unit: null }, { rng: makeRng('1'), variant: 1 }); } catch (e) { threw = true; }
    ok(threw, `${id}: builds a page in another locale`);
    const its = CHECKS[id] || [];
    ok(its.length >= 6, `${id}: ${its.length} check items (6 or more)`);
    for (const x0 of its) { const x = Array.isArray(x0) ? { q: x0[0], right: x0[1], wrong: x0.slice(2) } : x0; ok(x.q && (x.pics ? x.pics.length >= 2 && new Set(x.pics).size === x.pics.length : x.right && x.wrong.length >= 1 && !x.wrong.includes(x.right) && new Set(x.wrong).size === x.wrong.length), `${id}: a check item with its answer twice or among the wrong (${String(x.q).slice(0, 40)})`); }
    ok(typeof t.checkPage === 'function', `${id}: no check hook`);
  }
  console.log(`registry: ${Object.keys(types).length} types`);

  // 2. the bank
  const bf = F.bankFaults();
  ok(!bf.length, `the factory's bank check: ${bf.slice(0, 4).join(' | ')}`);
  const ob = bankFaults(F.typeBank);
  ok(!ob.length, `the bank against the gate's own texts and dates: ${ob.slice(0, 8).join(' | ')} [${ob.length}]`);
  console.log(`bank: ${bf.length + ob.length} faults`);

  // 3 + 4. pages and tells
  let pages = 0;
  const TELL = {};
  for (const id of POISON_ONLY ? IDS.filter((x) => ['G2-820', 'G2-826', 'G2-833'].includes(x)) : Object.keys(types)) {
    const t = types[id]; if (!t) continue;
    const items = []; const pairs = {}; const sig = {};
    for (const lv of [1, 2, 3]) {
      const faults = []; let prev = null; pairs[lv] = [];
      sig[lv] = { choose: 0, produce: 0, words: 0, own: 0, open: 0, kinds: 0, reason: 0, boxPages: 0, circlePages: 0, n: 0, plan: JSON.stringify(F.typeBank(id).plan[lv]) };
      for (let s = 1; s <= SEEDS; s++) {
        let b; try { b = buildPage(t, lv, s); } catch (e) { faults.push(`seed ${s}: ${e.message}`); continue; }
        pages++;
        { const $ = cheerio.load(b.html, null, false); const g = sig[lv]; g.n++;
          $('[data-c3-item]').each((i, e) => { const o = $(e).find('[data-c3-opt]'); if (!o.length) g.produce += 1; else g.choose += o.length; });
          g.reason += $('[data-tx-q]').filter((i, e) => REASON.test($(e).attr('data-tx-q'))).length + $('[data-tx-cellask]').length;
          g.words += norm($('.t2-read, .t2-word, .t2-title, [data-tx-table] .c3-wrap').map((i, e) => $(e).text()).get().join(' ')).split(' ').filter(Boolean).length;
          g.own += $('[data-dk-writerow]').length; g.open += $('[data-t2-record]').length;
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
    judge('B1 a word of the Pledge of Allegiance changed', bankFaults(with1('G2-824', (b) => { b.text.lines[3].t = 'one Nation under God, invisible,'; })), /pledge-us is not word for word/);
    judge('B2 a word of the Texas pledge changed', bankFaults(with1('K-811', (b) => { b.text2.lines[0].t = 'Honor the Texas Flag;'; })), /pledge-tx is not word for word/);
    judge('B3 a line of the anthem changed', bankFaults(with1('G2-825', (b) => { b.text.lines[0].t = 'Oh say can you see, by the dawn’s early light,'; })), /star-spangled-banner is not word for word/);
    judge('B4 a wrong date on a timeline', bankFaults(with1('G3-893', (b) => { b.timeline.lists[0].events[1][0] = 1835; })), /“Texas wins independence” is 1836 for the gate, the bank says 1835/);
    judge('B5 a timeline event the gate holds no date for', bankFaults(with1('G2-832', (b) => { b.timeline.lists[0].events.push([1950, 'Something|happens']); })), /holds no date for “Something happens”/);
    judge('B6 the right answer among the wrong', bankFaults(with1('G2-820', (b) => { b.choose.items[0].wrong[0] = b.choose.items[0].right; })), /the right answer among the wrong/);
    judge('B7 a story question with its right answer among the wrong', bankFaults(with1('G3-890', (b) => { b.story.texts[0].qs[0].wrong[1] = b.story.texts[0].qs[0].right; })), /the right answer among the wrong/);
    judge('B8 a match that lists its own answer as also', bankFaults(with1('G2-829', (b) => { b.match.items[0].also.push(b.match.items[0].b); })), /lists its own answer as also/);
    judge('B9 a sensitive page not marked sensitive', bankFaults(with1('G2-828', (b) => { delete b.sensitive; })), /G2-828: a sensitive page not marked sensitive/);
    judge('B10 a sensitive page without its note', bankFaults(with1('G1-845', (b) => { delete b.note; })), /G1-845: a sensitive page without its note/);
    judge('B11 the pledge steps out of order', bankFaults(with1('K-811', (b) => { const s = b.order.lists[0].steps; b.order.lists[0].steps = [s[1], s[0], s[2]]; })), /the pledge step 1/);
    judge('B12 no TEKS line', bankFaults(with1('G3-897', (b) => { b.lines = 'social studies'; })), /G3-897: no TEKS lines/);
    const RAW = require(path.join(WG, 'data', 'curr-en', 'tx2.js'));
    const rawWith = (id, fn) => { const b = JSON.parse(JSON.stringify(RAW[id])); fn(b); return { [id]: b }; };
    clean('C0b the factory bank rules', F.bankFaults(RAW));
    judge('B13 two levels with the same plan', F.bankFaults(rawWith('G2-826', (b) => { b.plan[2] = b.plan[1]; })), /two levels with the same plan/);
    judge('B14 a drawing that does not exist', F.bankFaults(rawWith('K-810', (b) => { const k = Object.keys(b).find((x) => b[x] && b[x].pic && /^art:/.test(b[x].pic)) || 'learn'; b[k].pic = 'art:unicorn'; })), /no drawing art:unicorn/);
    judge('B15 a timeline with two events in one year', F.bankFaults(rawWith('G3-893', (b) => { b.timeline.lists[0].events[1][0] = b.timeline.lists[0].events[0][0]; })), /two events in one year/);
    judge('B16 a table question two cells answer', F.bankFaults(rawWith('G3-900', (b) => { const D = b.table.tables[0]; D.rows[1][2] = D.rows[1][2] + ' ' + D.qs[0][1]; D.rows[1][1] = D.rows[1][1] + ' ' + D.qs[0][1]; })), /“.*”:/);
    // the page checks
    const page = (id, lv, s = 1) => buildPage(types[id] || loadType(id), lv, s);
    const spoil = (built, fn) => { const $ = cheerio.load(built.html, null, false); fn($); return { ...built, html: $.html() }; };
    const PF = (id, lv, built, bankOf = F.typeBank) => pageFaults(id, lv, built, null, bankOf);
    const swapRight = ($, it) => { const w = it.find('[data-c3-right="0"]').first(); it.find('[data-c3-right="1"]').attr('data-c3-right', '0'); w.attr('data-c3-right', '1'); it.attr('data-c3-key', w.attr('data-c3-opt')); };
    const cl = page('G2-820', 2); clean('C1 G2-820 L2', PF('G2-820', 2, cl));
    judge('P1 two right options', PF('G2-820', 2, spoil(cl, ($) => { $('[data-tx-part^="choose"] [data-c3-item]').first().find('[data-c3-right="0"]').first().attr('data-c3-right', '1'); })), /not one right option \(2\)/);
    judge('P2 no right option', PF('G2-820', 2, spoil(cl, ($) => { $('[data-c3-item]').first().find('[data-c3-right="1"]').attr('data-c3-right', '0'); })), /not one right option \(0\)/);
    judge('P3 a key that is not the right option', PF('G2-820', 2, spoil(cl, ($) => { $('[data-c3-item]').first().attr('data-c3-key', 'nothing'); })), /is not the right option/);
    judge('P4 a wrong answer marked right, key and all', PF('G2-820', 2, spoil(cl, ($) => swapRight($, $('[data-tx-part^="choose"] [data-c3-item]').first()))), /is not the bank's answer/);
    judge('P5 an item without its key', PF('G2-820', 2, spoil(cl, ($) => { $('[data-c3-item]').first().attr('data-c3-key', ''); })), /no key/);
    judge('P6 an option twice', PF('G2-820', 2, spoil(cl, ($) => { const o = $('[data-tx-part^="choose"] [data-c3-item]').first().find('[data-c3-opt]'); $(o[1]).attr('data-c3-opt', $(o[2]).attr('data-c3-opt')); })), /an option twice/);
    judge('P7 a sensitive page without its teacher note', PF('G2-820', 2, { ...cl, extra: cl.extra.map((p) => ({ ...p, bodyHtml: p.bodyHtml.replace(/A note for the teacher/g, 'More') })) }), /without its note for the teacher/);
    judge('P8 British "tick" on the page', PF('G2-820', 2, spoil(cl, ($) => { $('.t2-read').first().append(' Tick the box.'); })), /British "tick"/);
    judge('P9 straight quotes', PF('G2-820', 2, spoil(cl, ($) => { $('.t2-read').first().append(' "Yes" he said.'); })), /straight quotes/);
    judge('P10 a space before a period', PF('G2-820', 2, spoil(cl, ($) => { $('.t2-read').first().append(' We remember .'); })), /space before a punctuation/);
    judge('P11 a missing value printed', PF('G2-820', 2, spoil(cl, ($) => { $('.t2-read').first().append(' undefined'); })), /missing value/);
    const cs = page('G2-830', 1); clean('C2 G2-830 L1 (sorting)', PF('G2-830', 1, cs));
    judge('P12 a sorting card put in the wrong column', PF('G2-830', 1, spoil(cs, ($) => swapRight($, $('[data-tx-part^="sort"] [data-c3-item]').first()))), /is not the bank's answer/);
    const cp = page('G2-824', 1); clean('C3 G2-824 L1 (the pledges)', PF('G2-824', 1, cp));
    judge('P13 the pledge printed with a word changed', PF('G2-824', 1, spoil(cp, ($) => { const e = $('[data-tx-say]').filter((i, x) => /indivisible/.test($(x).text())).first(); e.text(e.text().replace('indivisible', 'undivided')); })), /is not printed word for word/);
    judge('P14 a picture not in the library', PF('G2-824', 1, spoil(cp, ($) => { $('[data-c3-pic]').first().attr('data-c3-pic', 'flags/unicornflag'); })), /not in the library/);
    const ct = page('G3-893', 2); clean('C4 G3-893 L2 (timeline)', PF('G3-893', 2, ct));
    judge('P15 a timeline answer keyed wrong (the gate computes it)', PF('G3-893', 2, spoil(ct, ($) => swapRight($, $('[data-tx-part^="timeline"] [data-c3-item]').first()))), /is not the gate's answer/);
    judge('P16b the year a timeline asks printed in another question', PF('G3-893', 2, spoil(ct, ($) => { const k = $('[data-tx-part^="timeline"] [data-tx-q="year"] [data-c3-item]').attr('data-c3-key'); $('[data-tx-part^="choose"] [data-tx-line]').first().append(' It happened in ' + k + '.'); })), /stands elsewhere on the page/);
    judge('P16c a timeline part that mixes check boxes and chips', PF('G3-893', 2, spoil(ct, ($) => { const it = $('[data-tx-part^="timeline"] [data-c3-item]').first(); it.find('.c3-chip').first().replaceWith('<span class="c3-opt" data-c3-opt="x" data-c3-right="0"></span>'); })), /mixes check boxes and chips/);
    judge('P16 a date printed wrong on the timeline', PF('G3-893', 2, spoil(ct, ($) => { const e = $('[data-tx-year]').eq(1); e.attr('data-tx-year', String(Number(e.attr('data-tx-year')) + 1)); })), /the timeline prints .* the gate says/);
    const cg = page('G1-852', 1); clean('C5 G1-852 L1 (the classroom map)', PF('G1-852', 1, cg));
    judge('P17 a map answer keyed wrong', PF('G1-852', 1, spoil(cg, ($) => swapRight($, $('[data-tx-part^="grid"] [data-c3-item]').first()))), /not the gate's answer/);
    // a wrong option swapped for a place a child could defend (the place just above or below the right one)
    let p18 = null;
    for (let sd = 1; sd <= 60 && !p18; sd++) {
      const b = page('G1-852', 1, sd); const $ = cheerio.load(b.html, null, false);
      const R = gridRead($, F.typeBank('G1-852'), 'grid');
      $('[data-tx-part^="grid"] [data-c3-item]').each((i, e) => {
        if (p18) return;
        const form = $(e).closest('[data-tx-q]').attr('data-tx-q');
        if (form !== 'left' && form !== 'right') return;
        const ids = $(e).attr('data-tx-ids').split(',');
        const o = $(e).find('[data-c3-opt]').toArray();
        const ri = o.findIndex((x) => $(x).attr('data-c3-right') === '1');
        const [r, c] = R.cells.get(ids[ri]);
        const near = [R.at(r - 1, c), R.at(r + 1, c)].find((x) => x && !ids.includes(x));
        if (!near) return;
        const wi = ri === 0 ? 1 : 0;
        ids[wi] = near; $(o[wi]).attr('data-c3-opt', R.G.places[near].label); $(e).attr('data-tx-ids', ids.join(','));
        p18 = { ...b, html: $.html() };
      });
    }
    ok(p18, 'POISON P18 found no page to spoil');
    if (p18) judge('P18 a wrong option a child could defend on the map', PF('G1-852', 1, p18), /a child could defend on the map/);
    const cr = page('G2-833', 1); clean('C6 G2-833 L1 (the route)', PF('G2-833', 1, cr));
    judge('P19 the route drawn from another start', PF('G2-833', 1, spoil(cr, ($) => { const e = $('[data-tx-route]'); const pts = e.attr('data-tx-route').split(';'); e.attr('data-tx-route', pts.reverse().join(';')); })), /the route drawn is not the bank's/);
    const cv = page('G2-826', 2); clean('C7 G2-826 L2 (the class vote)', PF('G2-826', 2, cv));
    judge('P20 a vote answer keyed wrong', PF('G2-826', 2, spoil(cv, ($) => swapRight($, $('[data-tx-part^="vote"] [data-c3-item]').last()))), /is not the gate's answer/);
    judge('P21 a tally drawn with a stroke missing', PF('G2-826', 2, spoil(cv, ($) => { $('svg[data-tx-count] line').first().remove(); })), /draws \d+ strokes for \d+ votes/);
    const cb = page('G2-836', 3); clean('C8 G2-836 L3 (money problems)', PF('G2-836', 3, cb));
    judge('P22 a money answer keyed wrong', PF('G2-836', 3, spoil(cb, ($) => swapRight($, $('[data-tx-part^="budget"] [data-c3-item]').first()))), /is not the gate's answer/);
    const cm = page('G2-834', 2); clean('C9 G2-834 L2 (map letters)', PF('G2-834', 2, cm));
    judge('P23 two letters swapped on the map', PF('G2-834', 2, spoil(cm, ($) => { const m = $('[data-tx-usmap] [data-tx-letter]'); const a = $(m[0]).attr('data-tx-letter'), b = $(m[1]).attr('data-tx-letter'); $(m[0]).attr('data-tx-letter', b); $(m[1]).attr('data-tx-letter', a); })), /is not the gate's answer/);
    const cc = page('G3-900', 1); clean('C10 G3-900 L1 (the table)', PF('G3-900', 1, cc));
    judge('P24 a table answer keyed to the other community', PF('G3-900', 1, spoil(cc, ($) => swapRight($, $('[data-tx-part^="table"] [data-c3-item]').first()))), /is not the gate's answer/);
    const co = page('K-811', 3); clean('C11 K-811 L3 (the pledge steps)', PF('K-811', 3, co));
    judge('P25 the pledge steps keyed out of order (bank and key agree, the gate does not)', PF('K-811', 3, spoil(co, ($) => { const its = $('[data-tx-part^="order"] [data-c3-item]'); const a = $(its[0]).attr('data-c3-key'), b = $(its[1]).attr('data-c3-key'); $(its[0]).attr('data-c3-key', b); $(its[1]).attr('data-c3-key', a); }), with1('K-811', (b) => { const s = b.order.lists[0].steps; b.order.lists[0].steps = [s[1], s[0], s[2]]; })), /is not the gate's answer/);
    const cw = page('G2-820', 3); clean('C12 G2-820 L3 (with a write part)', PF('G2-820', 3, cw));
    judge('P26 a record part with a right answer', PF('G2-820', 3, spoil(cw, ($) => { $('[data-t2-record]').first().append('<span data-c3-opt="x" data-c3-right="1"></span>'); })), /record part carries a right answer/);
    judge('P27 an open part whose teacher page does not say "no wrong answer"', PF('G2-820', 3, { ...cw, extra: cw.extra.map((p) => ({ ...p, bodyHtml: p.bodyHtml.replace(/no wrong answer/gi, 'one answer') })) }), /does not say there is no wrong answer/);
    judge('P28 “Circle” over check boxes', PF('G2-820', 3, spoil(cw, ($) => { $('[data-tx-part^="choose"]').prev().find('.l2-head').text('Read each question. Circle the best answer.'); })), /Circle” over check boxes/);
    // the tells
    const tk = Object.keys(TELL).find((x) => TELL[x].items.filter((i) => !i.fixed).length >= 200);
    const tc = TELL[tk] || { items: [], pairs: {} };
    clean('C13 the tells of a clean type', tellFaults('T', tc.items, tc.pairs));
    judge('T1 the right option always first', tellFaults('T', tc.items.map((x) => ({ ...x, right: 0, fixed: false })), {}), /sits at place 1 of/);
    judge('T2 the right option never first', tellFaults('T', tc.items.map((x) => ({ ...x, right: x.opts.length - 1, fixed: false })), {}), /sits at place 1 of .* in 0 %/);
    judge('T3 the right option always the longest', tellFaults('T', Array.from({ length: 120 }, () => ({ opts: ['a short one', 'a much longer right answer here', 'tiny one'], right: 1, fixed: false })), {}), /is the longest in 100 %/);
    judge('T4 one sorting column nearly always right', tellFaults('T', Array.from({ length: 100 }, () => ({ opts: ['past', 'present'], right: 0, fixed: true })), {}), /"past" is right in 100 %/);
    judge('T5 copies 1 and 2 alike', tellFaults('T', [], { 1: [{ same: true, keyed: true }, { same: false, keyed: true }] }), /copies 1 and 2 carry the same key pattern/);
    judge('T6 later copies alike', tellFaults('T', [], { 2: [{ same: false, keyed: true }].concat(Array.from({ length: 20 }, (_, i) => ({ same: i < 10, keyed: true }))) }), /later pairs of copies/);
    const sg = tc.sig;
    if (sg) {
      clean('C14 the levels of a clean type', riseFaults('T', sg));
      judge('T7 level 2 the same page as level 1', riseFaults('T', { ...sg, 2: sg[1] }), /level 2 asks no more than level 1/);
      judge('T8 level 3 asks less than level 2', riseFaults('T', { ...sg, 3: { choose: 0, produce: 0, words: 0, own: 0, open: 0, kinds: 0, reason: 0, n: 1, plan: 'x' } }), /level 3 asks no more than level 2/);
      const vI = (lv) => ['', 'Read and circle.', 'Read and check.', 'Read and write.'][lv];
      clean('C15 the verbs of the level instructions', verbFaults('T', { 1: { n: 4, boxPages: 0, circlePages: 4 }, 2: { n: 4, boxPages: 4, circlePages: 0 }, 3: { n: 4, boxPages: 1, circlePages: 2 } }, vI));
      judge('T9 every copy has check boxes, the instruction says circle', verbFaults('T', { 1: { n: 4, boxPages: 4, circlePages: 0 }, 2: { n: 4, boxPages: 4, circlePages: 0 }, 3: { n: 4, boxPages: 1, circlePages: 2 } }, vI), /T L1: every copy has check boxes/);
      judge('T10 the instruction says circle, nothing to circle', verbFaults('T', { 1: { n: 4, boxPages: 2, circlePages: 0 }, 2: { n: 4, boxPages: 4, circlePages: 0 }, 3: { n: 4, boxPages: 1, circlePages: 2 } }, vI), /T L1: the instruction says circle, no copy/);
    }
  }

  // 5. render
  let swept = 0;
  if (!NO_RENDER) {
    const puppeteer = require(require.resolve('puppeteer', { paths: [WG] }));
    const { renderInstance } = require(path.join(WG, 'render', 'render-instance.js'));
    const OUTD = path.join(require('os').tmpdir(), 'verify-curr-en-tx2');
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
          ok(!faults.length, `${id} L${lv} layout sweep (${seen.size} distinct): ${faults.slice(0, 4).join(' | ')} [${faults.length}]`);
        }
        process.stdout.write(id + ' ');
      }
      // 6b. render poisons: a page spoiled in the browser must fail its verify, each against the clean page
      if (!NO_POISON) {
        let t, base, baseX;
        const set = async (id, lv) => { t = types[id] || loadType(id); await renderInstance({ type: t, theme: null, difficulty: lv, locale: 'en', strings: strsOf(id, t, lv), variant: 1, page, outDir: OUTD, baseName: 'poison-' + id }); base = await page.evaluate(() => document.querySelector('main.ws-body').innerHTML); baseX = await page.evaluate(() => [...document.querySelectorAll('[data-lcs-extra-page]')].map((e) => (e.querySelector('main') || e).innerHTML)); await swap(base, baseX); clean(`CR ${id} L${lv} in the browser`, await t.verify(page)); };
        const RP = async (name, fn, re) => { await swap(base, baseX); await page.evaluate(fn); judge(name, await t.verify(page), re); };
        await set('G2-820', 2);
        await RP('R1 the page too tall (a part grown by 200 px)', () => { const c = document.querySelector('[data-dk^="c3-tx2-"] [data-dk-box]'); c.style.marginTop = '200px'; }, /stack is \d+ px|exceeds|footer/);
        await RP('R2 the page too short (only its first part left)', () => { [...document.querySelectorAll('[data-tx-part]')].slice(1).forEach((c) => c.remove()); }, /stack is \d+ px/);
        await RP('R3 a reading line below its size', () => { document.querySelector('.t2-read').style.fontSize = '11px'; }, /reading line below/);
        await RP('R4 a check box below 22 px', () => { document.querySelector('.c3-opt svg').style.width = '12px'; }, /check box below 22/);
        await RP('R5 a sentence over four lines', () => { const e = [...document.querySelectorAll('[data-tx-line]')].sort((p, q) => q.textContent.length - p.textContent.length)[0]; e.style.width = '60px'; }, /runs over four lines/);
        await set('G2-820', 3);
        await RP('R6 a writing row too low for a child', () => { const r = document.querySelector('[data-dk-writerow]'); r.style.height = '20px'; r.style.overflow = 'hidden'; }, /writing row \d+ px tall/);
        await RP('R7 a record part with a right answer', () => { document.querySelector('[data-t2-record]').dataset.c3Right = '1'; }, /record part carries a right answer/);
        await set('K-811', 3);
        await RP('R8 a number box below 34 px', () => { const b = document.querySelector('[data-tx-part^="order"] .c3-box'); b.style.width = '20px'; b.style.height = '20px'; }, /number box below 34/);
        await RP('R9 a picture shrunk to 20 px', () => { const im = document.querySelector('[data-dk^="c3-tx2-"] img'); im.style.width = '20px'; im.style.height = '20px'; im.style.minWidth = '0'; }, /a picture 20 px wide/);
        await set('K-812', 1);
        await RP('R10 a picture option below 52 px', () => { const p = document.querySelector('.t2-pick'); p.style.width = '30px'; p.style.height = '30px'; p.style.overflow = 'hidden'; p.style.padding = '0'; }, /picture option below 52/);
        await RP('R11 a place name on the map moved onto another', () => { const w = [...document.querySelectorAll('[data-tx-grid] .t2-word')]; const a = w[0].getBoundingClientRect(), b = w[1].getBoundingClientRect(); w[0].style.position = 'relative'; w[0].style.left = `${b.left - a.left}px`; w[0].style.top = `${b.top - a.top}px`; }, /two boxes collide/);
        await set('G2-834', 1);
        await RP('R12 two letters the same on the map', () => { const m = [...document.querySelectorAll('[data-tx-usmap] [data-tx-letter]')]; m[1].dataset.txLetter = m[0].dataset.txLetter; }, /letter|twice/);
      }
    } finally { await browser.close(); try { fs.rmSync(OUTD, { recursive: true, force: true }); } catch (e) {} }
    console.log(`\nrender + layout sweep: ${swept} distinct pages (seeds 1..${SWEEP})`);
  }
  if (!NO_POISON) console.log(`poisons: ${killed} of ${poisons} killed`);
  console.log(`\n${fails.length ? 'FAIL' : 'PASS'} — ${pass} assertions passed, ${fails.length} failed (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  for (const x of fails.slice(0, Number(process.env.GATE_SHOW || 40))) console.log('  x ' + String(x).slice(0, 400));
  process.exit(fails.length ? 1 : 0);
})();
