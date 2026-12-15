/**
 * verify-curr-en-tx1.js — the gate of the English Texas batch TX1 (health, K-800 … K-808, G1-830 … G1-841,
 * G2-800 … G2-817, G3-870 … G3-885; factory types/_shared/curr-en-tx1.js, banks data/curr-en/tx1-*.js; 2026-12-15).
 *
 *   node qa/verify-curr-en-tx1.js              registry, bank, 400 seeds a level, tells, level rise, render + layout sweep, poisons
 *   node qa/verify-curr-en-tx1.js --quick      40 seeds, a sweep of 8
 *   node qa/verify-curr-en-tx1.js --poison     the poisons alone, each against its clean control
 *   --only=K-800,G1-831   --no-render   --no-poison   --seeds=N   --sweep=N
 *
 * What it holds that the factory does not: the gate's OWN answers where the subject has a fact to check (food groups,
 * added sugar on a picture and in an ingredient list, carbohydrate or protein, saturated or unsaturated fat, the nine
 * allergens, a phone number, the parts of an address, the order of the weapon steps, over-the-counter or prescription,
 * a food label read from its printed Nutrition Facts and Contains line), the safety rule (on a safety page the right
 * answer never keeps a secret, and no wrong answer tells a trusted adult), and the one-right-answer rule of the matches
 * (no option on a row is one the bank lists as defensible). Everything else is wired against the bank: the key is the
 * right option, and the right option is the bank's.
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
const F = require(path.join(WG, 'types', '_shared', 'curr-en-tx1.js'));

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
const ALL_IDS = [...range('K', 800, 808), ...range('G1', 830, 841), ...range('G2', 800, 817), ...range('G3', 870, 885)];
const IDS = ALL_IDS.filter((id) => !ONLY.length || ONLY.includes(id));
// the safety pages: the right answer never keeps a secret; no wrong answer tells a trusted adult
const SAFETY = new Set(['K-805', 'K-806', 'K-808', 'G1-838', 'G1-839', 'G1-840', 'G1-841', 'G2-806', 'G2-813', 'G2-814', 'G2-815', 'G2-816', 'G2-817', 'G3-875', 'G3-876', 'G3-879', 'G3-880', 'G3-881', 'G3-882', 'G3-885']);

let pass = 0; const fails = [];
const ok = (c, m) => { if (c) pass++; else fails.push(m); };
const norm = (s) => String(s).replace(/[­⁠]/g, '').replace(/\s+/g, ' ').trim();
const noun = (p) => String(p).replace(/^(one|many):/, '').split('/').pop().replace(/_\d+$/, '');

/* ================================================================ 1. the gate's own facts */
const FOOD_GROUP = { apple: 'fruit', banana: 'fruit', orange: 'fruit', pear: 'fruit', strawberry: 'fruit', carrot: 'vegetable', broccoli: 'vegetable', spinach: 'vegetable', lettuce: 'vegetable',
  egg: 'protein', fish: 'protein', ham: 'protein', milk: 'dairy', cheese: 'dairy', yoghurt: 'dairy' };
const ADDED = { soda: 1, candy: 1, chocolate_bar: 1, donut: 1, cupcake: 1, lollipop: 1, lemonade: 1, milkshake: 1, water: 0, milk: 0, apple: 0, banana: 0, carrot: 0, broccoli: 0, egg: 0, strawberry: 0 };
const SWEET_WORD = /\b(sugar|syrup|honey|sweetener)\b/i;
const CARB_PROT = { bread: 'carbohydrates', rice: 'carbohydrates', pasta: 'carbohydrates', bagel: 'carbohydrates', potato: 'carbohydrates', egg: 'protein', fish: 'protein', ham: 'protein' };
const FAT = { butter: 'saturated fat', bacon: 'saturated fat', cheese: 'saturated fat', ham: 'saturated fat', ice_cream: 'saturated fat', avocado: 'unsaturated fat', oil: 'unsaturated fat', fish: 'unsaturated fat', peanut_butter: 'unsaturated fat' };
// a picture of one of the nine major allergens (milk, eggs, fish, shellfish, tree nuts, peanuts, wheat, soy, sesame)
const ALLERGEN_PIC = { egg: 1, peanut_butter: 1, milk: 1, fish: 1, bread: 1, cheese: 1, yoghurt: 1, apple: 0, pear: 0, banana: 0, orange: 0, carrot: 0, broccoli: 0, potato: 0, lettuce: 0 };
const NINE = ['milk', 'eggs', 'fish', 'shellfish', 'tree nuts', 'peanuts', 'wheat', 'soy', 'sesame'];
const RX = /\b(doctor|prescri|pharmacist|insulin|inhaler|antibiotic|one person’s name|For [A-Z][a-z]+ [A-Z][a-z]+)/;
const OTC = /\b(store|shelf|grocery)\b/;
const PHONE = /^\d{3}-\d{3}-\d{4}$/;
const STREET = /^\d+ [A-Z][A-Za-z]+ (Street|Road|Avenue|Lane|Drive|Way|Court|Place)$/;
const CITY = /^[A-Z][A-Za-z .]+, [A-Z][A-Za-z]+ \d{5}$/;
const KEEP_SECRET = /\b(keep (it|the|this|that|her|his|their|our)?\s*(a )?secret|keep it to (yourself|herself|himself)|tell no one|tell nobody|promise (never )?to (keep|be quiet))/i;
const TELLS_ADULT = /\btell (a|an|your|the) (trusted )?(adult|grown-up|teacher|parent|mom|dad)\b|\btell a trusted\b/i;

/** the gate's own answer to an item: a string, null (wired to the bank only), undefined (the gate cannot place it) */
function ownAnswer(id, kind, pool, row, it, opts, $) {
  const nn = row.pic ? noun(row.pic) : null;
  if (kind === 'sort' && id === 'G1-831') return nn && FOOD_GROUP[nn];
  if (kind === 'sort' && id === 'G1-833' && pool === 'sort') return nn && (ADDED[nn] === 1 ? 'added sugar' : ADDED[nn] === 0 ? 'no added sugar' : undefined);
  if (kind === 'sort' && id === 'G1-833' && pool === 'sort2') return SWEET_WORD.test(row.text) ? 'added sugar' : 'no added sugar';
  if (kind === 'sort' && id === 'G2-803') return nn && CARB_PROT[nn];
  if (kind === 'sort' && id === 'G3-883') return nn && FAT[nn];
  if (kind === 'sort' && (id === 'G1-841' && pool === 'sort' || id === 'G2-806')) {
    const rx = RX.test(row.text), otc = OTC.test(row.text);
    if (rx === otc) return undefined;
    return rx ? 'prescription' : 'over-the-counter';
  }
  if (kind === 'pick' && (id === 'K-802' || id === 'G1-834') && /allerg/.test(row.text) && !/safe/.test(row.text)) {
    const al = opts.filter((p) => ALLERGEN_PIC[noun(p)] === 1);
    return al.length === 1 && opts.every((p) => ALLERGEN_PIC[noun(p)] !== undefined) ? al[0] : undefined;
  }
  if (kind === 'choose' && id === 'G1-839' && /phone number\.$/.test(row.text)) { const p = opts.filter((o) => PHONE.test(o)); return p.length === 1 ? p[0] : undefined; }
  if (kind === 'order') {
    const steps = $(it).closest('[data-tx-part]').find('[data-tx-line]').map((i, e) => norm($(e).text())).get();
    const me = norm($(it).closest('.l2-card').find('[data-tx-line]').first().text());
    if (steps.every((s) => /^[A-Z][a-z]+ [A-Z][a-z]+$/.test(s) || STREET.test(s) || CITY.test(s) || /^\d+ /.test(s))) {
      // an address: the name, the street line, the town line
      return String(STREET.test(me) || /^\d+ /.test(me) ? 2 : CITY.test(me) ? 3 : 1);
    }
    const head = norm($(it).closest('[data-tx-part]').prevAll().first().text() + ' ' + $(it).closest('[data-tx-part]').parent().text()).slice(0, 400);
    if (/\b[Ii]f you (ever )?see a gun/.test(head) && steps.length === 4) {
      // Stop, do not touch, leave, tell a trusted adult
      return String(/^Stop/.test(me) ? 1 : /touch/i.test(me) ? 2 : /Leave/.test(me) ? 3 : /Tell/.test(me) ? 4 : 0);
    }
    return null;
  }
  return null;
}

/** the food label of a label part, read from its print */
function labelRead($, part) {
  const t = norm($(part).find('[data-tx-label]').text());
  const add = /Includes (\d+)g Added Sugars/.exec(t);
  const con = /Contains: ([^.]+)\./.exec(t);
  const ing = /Ingredients: ([^.]+)\./.exec(t);
  return { added: add ? Number(add[1]) : null, contains: con ? con[1].split(', ').map(norm) : [], ingredients: ing ? ing[1].toLowerCase() : '' };
}

/* ================================================================ 2. the bank against the gate */
function bankFaults(bankOf) {
  const f = [];
  for (const id of ALL_IDS) {
    let B; try { B = bankOf(id); } catch (e) { f.push(`${id}: no bank`); continue; }
    if (!B.lines || !/^HE\.[K123]\.\d+\.[A-Z]/.test(B.lines)) f.push(`${id}: no TEKS lines`);
    if (!B.teach || B.teach.length < 80) f.push(`${id}: no teaching note`);
    for (const [k, P] of Object.entries(B)) {
      if (!P || typeof P !== 'object' || Array.isArray(P)) continue;
      if (k.startsWith('sort')) {
        for (const c of P.cards) {
          const nn = c.pic ? noun(c.pic) : null;
          const col = P.cols[c.c];
          const own = ownAnswer(id, 'sort', k, { text: c.t || '', pic: c.pic }, null, P.cols, null);
          if (own === undefined) f.push(`${id} ${k}: the gate cannot place "${c.t}"`);
          else if (own !== null && own !== col) f.push(`${id} ${k}: "${c.t}" is ${own} for the gate, the bank says ${col}`);
          if (nn && /( bw|bw )/.test(c.pic.split('/')[0])) f.push(`${id} ${k}: a black-and-white picture ${c.pic}`);
        }
      }
      if (k.startsWith('choose')) for (const x of P.items) {
        if (x.wrong.includes(x.right)) f.push(`${id} ${k}: the right answer among the wrong ("${x.right}")`);
        if (SAFETY.has(id)) {
          if (KEEP_SECRET.test(x.right) && !/\b(not|never|even though)\b/i.test(x.right)) f.push(`${id} ${k}: the right answer keeps a secret ("${x.right}")`);
          for (const w of x.wrong) if (TELLS_ADULT.test(w)) f.push(`${id} ${k}: a wrong answer tells a trusted adult ("${w}")`);
        }
      }
      if (k.startsWith('match')) for (const x of P.items) if (x.also.includes(x.b)) f.push(`${id} ${k}: "${x.a}" lists its own answer as also`);
      if (k.startsWith('label')) for (const p of P.products) {
        if (p.added > p.total) f.push(`${id} ${k} ${p.name}: more added sugars than sugars`);
        if (p.added > 0 && !SWEET_WORD.test(p.ingredients)) f.push(`${id} ${k} ${p.name}: added sugars but no sweetener in the ingredients`);
        if (p.added === 0 && SWEET_WORD.test(p.ingredients)) f.push(`${id} ${k} ${p.name}: a sweetener in the ingredients but 0g added`);
        for (const a of p.contains) if (!NINE.includes(a)) f.push(`${id} ${k} ${p.name}: ${a} is not one of the nine`);
      }
    }
    if (SAFETY.has(id)) for (const [k, P] of Object.entries(B)) if (k.startsWith('sort') && P.cols) {
      // the safe column never holds a kept secret
      for (const c of P.cards) if (c.c === 0 && KEEP_SECRET.test(c.t || '') && /safe|okay|kind|report|helps/i.test(P.cols[0])) f.push(`${id} ${k}: "${c.t}" keeps a secret in the column ${P.cols[0]}`);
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
const BRITISH_TICK = /\b[Tt]ick (the|a|one|each|every|it|them|your|all|yes|no)\b(?! (bite|you|on|off|in|from|stuck))|\bticked\b|\btick box/;

function pageFaults(id, lv, built, items, bankOf) {
  const f = [];
  const P = `${id} L${lv}`;
  const B = bankOf(id);
  const $ = cheerio.load(built.html, null, false);
  const root = $('[data-dk^="c3-tx1-"]');
  if (root.length !== 1) return [`${P}: no page root`];
  if (Number(root.attr('data-c3-level')) !== lv) f.push(`${P}: the root says level ${root.attr('data-c3-level')}`);
  const pics = $('[data-c3-pic]').map((i, e) => $(e).attr('data-c3-pic')).get();
  for (const p of new Set(pics)) if (!picExists(p.replace(/^(many:|one:)/, ''))) f.push(`${P}: the picture ${p} is not in the library`);
  if (new Set(pics.map((p) => / bw$|^.* bw /.test(p.split('/')[0]) || / bw/.test(p.split('/')[0]))).size > 1) f.push(`${P}: colour and black-and-white pictures mixed`);
  if (/undefined|NaN|\[object/.test($.root().text())) f.push(`${P}: a missing value printed on the page`);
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
    const [kind, pool] = String(part.attr('data-tx-part') || ':').split(':');
    const card = $(it).closest('.l2-card');
    const text = norm(card.find('[data-tx-line]').first().text());
    const rowPic = card.find('img[data-c3-pic]').filter((j, im) => !$(im).closest('[data-c3-item]').length).first().attr('data-c3-pic') || null;
    const row = { text, pic: rowPic };
    // the bank's answer (wiring)
    let bank;
    const Pp = B[pool];
    if (kind === 'sort' && Pp) {
      const c = Pp.cards.find((x) => (x.t ? norm(x.t) === text : x.pic === rowPic));
      if (!c) f.push(`${P} ${iid}: the card "${text}" is not in the bank`);
      else bank = opts.length === 2 && opts[0] === 'good' ? (c.c === 0 ? 'good' : 'not') : Pp.cols[c.c];
    } else if (kind === 'choose' && Pp) {
      const x = Pp.items.find((y) => norm(y.s) === text && opts.includes(y.right) && opts.every((o) => o === y.right || y.wrong.includes(o))) || Pp.items.find((y) => norm(y.s) === text);
      if (!x) f.push(`${P} ${iid}: the problem "${text}" is not in the bank`);
      else {
        bank = x.right;
        for (const o of opts) if (o !== x.right && !x.wrong.includes(o)) f.push(`${P} ${iid}: the option "${o}" is not the bank's`);
        if (SAFETY.has(id)) for (const o of opts) if (o !== key && TELLS_ADULT.test(o)) f.push(`${P} ${iid}: a wrong option tells a trusted adult ("${o}")`);
        if (SAFETY.has(id) && KEEP_SECRET.test(key) && !/\b(not|never|even though)\b/i.test(key)) f.push(`${P} ${iid}: the right option keeps a secret`);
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
    } else if (kind === 'label') {
      const lab = labelRead($, part);
      if (/a$/.test(iid)) { if (lab.added === null) f.push(`${P} ${iid}: no added sugars printed`); else bank = lab.added > 0 ? 'yes' : 'no'; }
      else {
        const inl = opts.filter((o) => lab.contains.includes(o));
        if (inl.length !== 1) f.push(`${P} ${iid}: ${inl.length} options stand in the Contains line`);
        for (const o of opts) if (o !== key && lab.ingredients.includes(o.replace(/s$/, ''))) f.push(`${P} ${iid}: the wrong option "${o}" is in the ingredients`);
        bank = inl[0];
      }
    } else f.push(`${P} ${iid}: an item outside a known part (${kind})`);
    if (bank !== undefined && bank !== key) f.push(`${P} ${iid}: the key "${key}" is not the bank's answer "${bank}"`);
    const own = kind === 'label' ? null : ownAnswer(id, kind, pool, row, it, opts, $);
    if (own === undefined) f.push(`${P} ${iid}: the gate holds no answer for "${text || rowPic}"`);
    else if (own !== null && String(own) !== key) f.push(`${P} ${iid}: the key "${key}" is not the gate's answer "${own}"`);
    if (items && opts.length) items.push({ opts, right: rights.indexOf(1), fixed: kind === 'sort' || kind === 'label' && /a$/.test(iid) });
  });
  $('[data-t2-record] [data-c3-right], [data-t2-record][data-c3-right]').each(() => { f.push(`${P}: a record part carries a right answer`); });
  // a question never stands twice on a page
  const asked = $('[data-tx-part^="pick"] [data-c3-item], [data-tx-part^="choose"] [data-c3-item], [data-tx-part^="match"] [data-c3-item]').map((i, it) => norm($(it).closest('.l2-card').find('[data-tx-line]').first().text() + ' ' + $(it).closest('.l2-card').find('.l2-head, .t2-head').first().text())).get();
  if (new Set(asked).size !== asked.length) f.push(`${P}: a question twice on the page`);
  // the heading says what the child does with the options shown: circle a chip, check a box (never both in one part)
  $('[data-tx-part^="choose"]').each((i, p) => {
    const boxes = $(p).find('.c3-opt').length, chips = $(p).find('.c3-chip').length;
    const heads = [norm($(p).prev().text())].concat($(p).find('.l2-head').map((j, e) => norm($(e).text())).get()).join(' | ');
    if (boxes && chips) f.push(`${P}: a choose part mixes check boxes and chips`);
    if (boxes && /\bCircle\b/.test(heads)) f.push(`${P}: “Circle” over check boxes (${heads.slice(0, 60)})`);
    if (chips && /\bCheck\b/.test(heads)) f.push(`${P}: “Check” over word chips (${heads.slice(0, 60)})`);
  });
  const open = $('[data-t2-record]').length;
  if (!keyed) f.push(`${P}: no keyed item`);
  const Xp = cheerio.load(built.extra.map((p) => p.bodyHtml).join(''), null, false);
  if (!Xp('[data-c3-teacherpage]').length) f.push(`${P}: no teacher page`);
  else {
    if (keyed && !Xp('[data-c3-teacherlabel]').filter((i, e) => /^Key/.test(norm(Xp(e).text()))).length) f.push(`${P}: the teacher page has no key`);
    if (!/HE\.[K123]\.\d+\.[A-Z]/.test(Xp.root().text())) f.push(`${P}: the teacher page names no TEKS line`);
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
  const fixed = items.filter((x) => x.fixed);
  if (fixed.length >= 60) {
    const cnt = {}; for (const x of fixed) { const lab = x.opts[x.right]; cnt[lab] = (cnt[lab] || 0) + 1; }
    for (const [lab, c] of Object.entries(cnt)) if (c / fixed.length > 0.8) f.push(`${id}: "${lab}" is right in ${Math.round((100 * c) / fixed.length)} % of ${fixed.length} sorting rows`);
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
  const CHECKS = require(path.join(WG, 'types', '_shared', 'en-check-items-tx1.js'));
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
    const L = LVL[id] && (LVL[id].en || LVL[id]);
    const lvTexts = [1, 2, 3].map((l) => { try { return withLevelInstruction(resolveStrings(id, 'en', t), id, l, 'en').instruction; } catch (e) { return ''; } });
    ok(L && [1, 2, 3].every((l) => L[l] && L[l].en) && lvTexts.filter(Boolean).length === 3, `${id}: not three level instructions`);
    ok(new Set(lvTexts).size === 3, `${id}: two levels print the same instruction`);
    ok(!lvTexts.some((x) => BRITISH_TICK.test(x)), `${id}: an instruction says "tick"`);
    let threw = false; try { t.build({ theme: null, difficulty: 1, locale: 'de', unit: null }, { rng: makeRng('1'), variant: 1 }); } catch (e) { threw = true; }
    ok(threw, `${id}: builds a page in another locale`);
    const its = CHECKS[id] || [];
    ok(its.length >= 6, `${id}: ${its.length} check items (6 or more)`);
    ok(typeof t.checkPage === 'function', `${id}: no check hook`);
  }
  console.log(`registry: ${Object.keys(types).length} types`);

  // 2. the bank
  const bf = F.bankFaults();
  ok(!bf.length, `the factory's bank check: ${bf.slice(0, 4).join(' | ')}`);
  const ob = bankFaults(F.typeBank);
  ok(!ob.length, `the bank against the gate's own answers: ${ob.slice(0, 8).join(' | ')} [${ob.length}]`);
  console.log(`bank: ${bf.length + ob.length} faults`);

  // 3 + 4. pages and tells
  let pages = 0;
  const TELL = {};
  for (const id of POISON_ONLY ? IDS.slice(0, 6) : Object.keys(types)) {
    const t = types[id]; if (!t) continue;
    const items = []; const pairs = {}; const sig = {};
    for (const lv of [1, 2, 3]) {
      const faults = []; let prev = null; pairs[lv] = [];
      sig[lv] = { choose: 0, produce: 0, words: 0, own: 0, open: 0, kinds: 0, n: 0, plan: JSON.stringify(F.typeBank(id).plan[lv]) };
      for (let s = 1; s <= SEEDS; s++) {
        let b; try { b = buildPage(t, lv, s); } catch (e) { faults.push(`seed ${s}: ${e.message}`); continue; }
        pages++;
        { const $ = cheerio.load(b.html, null, false); const g = sig[lv]; g.n++;
          $('[data-c3-item]').each((i, e) => { const o = $(e).find('[data-c3-opt]'); if (!o.length) g.produce += 1; else g.choose += o.length; });
          g.words += norm($('.t2-read, .t2-word, .t2-title').map((i, e) => $(e).text()).get().join(' ')).split(' ').filter(Boolean).length;
          g.own += $('[data-dk-writerow]').length; g.open += $('[data-t2-record]').length;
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
    judge('B1 a fruit sorted as a vegetable', bankFaults(with1('G1-831', (b) => { b.sort.cards.find((c) => /apple/.test(c.pic)).c = 1; })), /G1-831 sort: "an apple" is fruit for the gate/);
    judge('B2 soda sorted as no added sugar', bankFaults(with1('G1-833', (b) => { b.sort.cards.find((c) => /soda/.test(c.pic)).c = 1; })), /"soda" is added sugar for the gate/);
    judge('B3 an ingredient list with syrup called no added sugar', bankFaults(with1('G1-833', (b) => { b.sort2.cards.find((c) => /corn syrup/.test(c.t)).c = 1; })), /corn syrup.* is added sugar for the gate/);
    judge('B4 butter called unsaturated', bankFaults(with1('G3-883', (b) => { b.sort.cards.find((c) => /butter$/.test(c.pic)).c = 1; })), /"butter" is saturated fat for the gate/);
    judge('B5 olive oil called saturated', bankFaults(with1('G3-883', (b) => { b.sort.cards.find((c) => /oil$/.test(c.pic)).c = 0; })), /"olive oil" is unsaturated fat for the gate/);
    judge('B6 rice called protein', bankFaults(with1('G2-803', (b) => { b.sort.cards.find((c) => /rice$/.test(c.pic)).c = 1; })), /"rice" is carbohydrates for the gate/);
    judge('B7 a doctor’s medicine called over-the-counter', bankFaults(with1('G2-806', (b) => { b.sort.cards.find((c) => /ear infection/.test(c.t)).c = 1; })), /ear infection" is prescription for the gate/);
    judge('B8 a safety answer that keeps the secret', bankFaults(with1('G2-813', (b) => { b.choose.items[2].right = 'Keep it a secret from your adult.'; })), /the right answer keeps a secret/);
    judge('B9 a wrong answer that tells a trusted adult', bankFaults(with1('G2-814', (b) => { b.choose.items[1].wrong[0] = 'Tell a trusted adult right away.'; })), /a wrong answer tells a trusted adult/);
    judge('B10 a label with added sugars but no sweetener', bankFaults(with1('G3-884', (b) => { b.label.products.find((p) => p.name === 'Plain Yogurt').added = 5; })), /Plain Yogurt: added sugars but no sweetener/);
    judge('B11 an allergen that is not one of the nine', bankFaults(with1('G3-884', (b) => { b.label.products[0].contains.push('corn'); })), /corn is not one of the nine/);
    judge('B12 a match that lists its own answer as also', bankFaults(with1('G1-832', (b) => { b.match.items[0].also.push(b.match.items[0].b); })), /lists its own answer as also/);
    // the factory's own bank rules of the review pass (2026-12-15): a fragment heading, a copy prompt without its own key,
    // a drawing that is not there, near-duplicate picture questions that could share a page
    const RAW = require(path.join(WG, 'data', 'curr-en', 'tx1.js'));
    const rawWith = (id, fn) => { const b = JSON.parse(JSON.stringify(RAW[id])); fn(b); return { [id]: b }; };
    clean('C0b the factory bank rules', F.bankFaults(RAW));
    judge('B14 a step heading that is a fragment', F.bankFaults(rawWith('K-808', (b) => { b.order.lists[0].head = 'If someone bullies you.'; })), /is a fragment/);
    judge('B15 a copy prompt without its own key', F.bankFaults(rawWith('G1-833', (b) => { delete b.write.frames[1].accept; })), /copy 2 has no key of its own/);
    judge('B16 a drawing that does not exist', F.bankFaults(rawWith('K-806', (b) => { b.pick.items[3][1] = 'art:kidneys'; })), /no drawing art:kidneys/);
    judge('B17 near-duplicate picture questions that can share a page', F.bankFaults(rawWith('K-803', (b) => { b.pick.items.forEach((x) => { x.g = 'one'; }); })), /groups of picture choices/);
    judge('B13 the right answer among the wrong', bankFaults(with1('G2-800', (b) => { b.choose.items[0].wrong[0] = b.choose.items[0].right; })), /the right answer among the wrong/);
    // the page checks
    const page = (id, lv, s = 1) => buildPage(types[id] || loadType(id), lv, s);
    const spoil = (built, fn) => { const $ = cheerio.load(built.html, null, false); fn($); return { ...built, html: $.html() }; };
    const PF = (id, lv, built, bankOf = F.typeBank) => pageFaults(id, lv, built, null, bankOf);
    const swapRight = ($, it) => { const w = it.find('[data-c3-right="0"]').first(); it.find('[data-c3-right="1"]').attr('data-c3-right', '0'); w.attr('data-c3-right', '1'); it.attr('data-c3-key', w.attr('data-c3-opt')); };
    const cl = page('G2-800', 2); clean('C1 G2-800 L2', PF('G2-800', 2, cl));
    judge('P1 two right options', PF('G2-800', 2, spoil(cl, ($) => { $('[data-tx-part^="choose"] [data-c3-item]').first().find('[data-c3-right="0"]').first().attr('data-c3-right', '1'); })), /not one right option \(2\)/);
    judge('P2 no right option', PF('G2-800', 2, spoil(cl, ($) => { $('[data-c3-item]').first().find('[data-c3-right="1"]').attr('data-c3-right', '0'); })), /not one right option \(0\)/);
    judge('P3 a key that is not the right option', PF('G2-800', 2, spoil(cl, ($) => { $('[data-c3-item]').first().attr('data-c3-key', 'nothing'); })), /is not the right option/);
    judge('P4 a wrong answer marked right, key and all', PF('G2-800', 2, spoil(cl, ($) => swapRight($, $('[data-tx-part^="choose"] [data-c3-item]').first()))), /is not the bank's answer/);
    judge('P5 an item without its key', PF('G2-800', 2, spoil(cl, ($) => { $('[data-c3-item]').first().attr('data-c3-key', ''); })), /no key/);
    judge('P6 an option twice', PF('G2-800', 2, spoil(cl, ($) => { const o = $('[data-tx-part^="choose"] [data-c3-item]').first().find('[data-c3-opt]'); $(o[1]).attr('data-c3-opt', $(o[2]).attr('data-c3-opt')); })), /an option twice/);
    judge('P7 a sorting card put in the wrong column', PF('G2-800', 2, spoil(cl, ($) => swapRight($, $('[data-tx-part^="sort"] [data-c3-item]').first()))), /is not the bank's answer/);
    const cg = page('G1-831', 1); clean('C2 G1-831 L1', PF('G1-831', 1, cg));
    judge('P8 a food in the wrong group (bank and key agree, the gate does not)', PF('G1-831', 1, spoil(cg, ($) => swapRight($, $('[data-c3-item]').first())), with1('G1-831', (b) => { b.sort.cards.forEach((c) => { c.c = (c.c + 1) % 4; }); })), /is not the gate's answer/);
    judge('P9 a picture not in the library', PF('G1-831', 1, spoil(cg, ($) => { $('[data-c3-pic]').first().attr('data-c3-pic', 'fruits/unicornfruit'); })), /not in the library/);
    judge('P10 a black-and-white picture among colour', PF('G1-831', 1, spoil(cg, ($) => { $('[data-c3-pic]').first().attr('data-c3-pic', 'food bw/cheese'); })), /colour and black-and-white/);
    judge('P11 a missing value printed', PF('G1-831', 1, spoil(cg, ($) => { $('.t2-read').first().append(' undefined'); })), /missing value/);
    judge('P12 British "tick" on the page', PF('G1-831', 1, spoil(cg, ($) => { $('.t2-read').first().append(' Tick the box.'); })), /British "tick"/);
    judge('P13 straight quotes', PF('G1-831', 1, spoil(cg, ($) => { $('.t2-read').first().append(' "Yes" he said.'); })), /straight quotes/);
    judge('P14 a space before a period', PF('G1-831', 1, spoil(cg, ($) => { $('.t2-read').first().append(' Eat well .'); })), /space before a punctuation/);
    const cw = page('G2-813', 3); clean('C3 G2-813 L3 (with a write part)', PF('G2-813', 3, cw));
    judge('P15 a record part with a right answer', PF('G2-813', 3, spoil(cw, ($) => { $('[data-t2-record]').first().append('<span data-c3-opt="x" data-c3-right="1"></span>'); })), /record part carries a right answer/);
    judge('P25 “Circle” over check boxes', PF('G2-813', 3, spoil(cw, ($) => { $('[data-tx-part^="choose"]').prev().find('.l2-head').text('Read each problem. Circle the best answer.'); })), /Circle” over check boxes/);
    judge('P16 an open part whose teacher page does not say "no wrong answer"', PF('G2-813', 3, { ...cw, extra: cw.extra.map((p) => ({ ...p, bodyHtml: p.bodyHtml.replace(/no wrong answer/gi, 'one answer') })) }), /does not say there is no wrong answer/);
    judge('P17 a safety page whose wrong option tells a trusted adult', PF('G2-813', 3, spoil(cw, ($) => { $('[data-tx-part^="choose"] [data-c3-item]').first().find('[data-c3-right="0"]').first().attr('data-c3-opt', 'Tell a trusted adult.'); })), /wrong option tells a trusted adult/);
    judge('P18 a safety page whose right answer keeps a secret', PF('G2-813', 3, spoil(cw, ($) => { const it = $('[data-tx-part^="choose"] [data-c3-item]').first(); it.find('[data-c3-right="1"]').attr('data-c3-opt', 'Keep it a secret.'); it.attr('data-c3-key', 'Keep it a secret.'); })), /keeps a secret/);
    const cs = page('G2-814', 1); clean('C4 G2-814 L1 (sensitive, the weapon steps)', PF('G2-814', 1, cs));
    judge('P19 a sensitive page without its teacher note', PF('G2-814', 1, { ...cs, extra: cs.extra.map((p) => ({ ...p, bodyHtml: p.bodyHtml.replace(/A note for the teacher/g, 'More') })) }), /without its note for the teacher/);
    judge('P20 the weapon steps keyed out of order (bank and key agree, the gate does not)', PF('G2-814', 1, spoil(cs, ($) => { const its = $('[data-tx-part^="order"] [data-c3-item]'); const a = $(its[0]).attr('data-c3-key'), b = $(its[1]).attr('data-c3-key'); $(its[0]).attr('data-c3-key', b); $(its[1]).attr('data-c3-key', a); }), with1('G2-814', (b) => { b.order.lists[0].steps = [b.order.lists[0].steps[1], b.order.lists[0].steps[0], ...b.order.lists[0].steps.slice(2)]; })), /is not the gate's answer/);
    const cm = page('G1-832', 1); clean('C5 G1-832 L1 (matches)', PF('G1-832', 1, cm));
    judge('P21 a defensible answer beside its row', PF('G1-832', 1, spoil(cm, ($) => { const it = $('[data-c3-item]').filter((i, e) => /cookie/.test($(e).closest('.l2-card').text())).first(); const it2 = it.length ? it : $('[data-c3-item]').first(); const txt = norm(it2.closest('.l2-card').find('[data-tx-line]').first().text()); const x = F.typeBank('G1-832').match.items.find((y) => norm(y.a) === txt); if (x && x.also.length) it2.find('[data-c3-right="0"]').first().attr('data-c3-opt', x.also[0]); })), /could also answer/);
    const cb = page('G3-884', 2); clean('C6 G3-884 L2 (food labels)', PF('G3-884', 2, cb));
    judge('P22 the added sugars printed but keyed the other way', PF('G3-884', 2, spoil(cb, ($) => swapRight($, $('[data-c3-item$="a"]').first()))), /is not the bank's answer/);
    judge('P23 the allergen keyed to one not in the Contains line', PF('G3-884', 2, spoil(cb, ($) => swapRight($, $('[data-c3-item$="b"]').first()))), /is not the bank's answer/);
    const cp = page('G1-839', 1); clean('C7 G1-839 L1 (phone number)', PF('G1-839', 1, cp));
    judge('P24 an address keyed as the phone number', PF('G1-839', 1, spoil(cp, ($) => { const it = $('[data-tx-part^="choose"] [data-c3-item]').first(); const w = it.find('[data-c3-right="0"]').first(); it.find('[data-c3-right="1"]').attr('data-c3-right', '0'); w.attr('data-c3-right', '1'); it.attr('data-c3-key', w.attr('data-c3-opt')); }), with1('G1-839', (b) => { b.choose.items.forEach((x) => { const r = x.right; x.right = x.wrong[0]; x.wrong[0] = r; }); })), /is not the gate's answer/);
    // the tells
    const tc = TELL[Object.keys(TELL).find((x) => TELL[x].items.filter((i) => !i.fixed).length >= 200)] || { items: [], pairs: {} };
    clean('C8 the tells of a clean type', tellFaults('T', tc.items, tc.pairs));
    judge('T1 the right option always first', tellFaults('T', tc.items.map((x) => ({ ...x, right: 0, fixed: false })), {}), /sits at place 1 of/);
    judge('T2 the right option never first', tellFaults('T', tc.items.map((x) => ({ ...x, right: x.opts.length - 1, fixed: false })), {}), /sits at place 1 of .* in 0 %/);
    judge('T3 the right option always the longest', tellFaults('T', Array.from({ length: 120 }, () => ({ opts: ['a short one', 'a much longer right answer here', 'tiny one'], right: 1, fixed: false })), {}), /is the longest in 100 %/);
    judge('T4 one sorting column nearly always right', tellFaults('T', Array.from({ length: 100 }, () => ({ opts: ['safe', 'unsafe'], right: 0, fixed: true })), {}), /"safe" is right in 100 %/);
    judge('T5 copies 1 and 2 alike', tellFaults('T', [], { 1: [{ same: true, keyed: true }, { same: false, keyed: true }] }), /copies 1 and 2 carry the same key pattern/);
    judge('T6 later copies alike', tellFaults('T', [], { 2: [{ same: false, keyed: true }].concat(Array.from({ length: 20 }, (_, i) => ({ same: i < 10, keyed: true }))) }), /later pairs of copies/);
    const sg = tc.sig;
    if (sg) {
      clean('C9 the levels of a clean type', riseFaults('T', sg));
      judge('T7 level 2 the same page as level 1', riseFaults('T', { ...sg, 2: sg[1] }), /level 2 asks no more than level 1/);
      judge('T8 level 3 asks less than level 2', riseFaults('T', { ...sg, 3: { choose: 0, produce: 0, words: 0, own: 0, open: 0, kinds: 0, n: 1, plan: 'x' } }), /level 3 asks no more than level 2/);
    }
  }

  // 5. render
  let swept = 0;
  if (!NO_RENDER) {
    const puppeteer = require(require.resolve('puppeteer', { paths: [WG] }));
    const { renderInstance } = require(path.join(WG, 'render', 'render-instance.js'));
    const OUTD = path.join(require('os').tmpdir(), 'verify-curr-en-tx1');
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
        await set('G1-831', 2);
        await RP('R1 a picture shrunk to 20 px', () => { const im = document.querySelector('[data-dk^="c3-tx1-"] img'); im.style.width = '20px'; im.style.height = '20px'; im.style.minWidth = '0'; }, /a picture 20 px wide/);
        await RP('R2 the page too tall (a part grown by 200 px)', () => { const c = document.querySelector('[data-dk^="c3-tx1-"] [data-dk-box]'); c.style.marginTop = '200px'; }, /stack is \d+ px|exceeds|footer/);
        await RP('R3 the page too short (only its first part left)', () => { [...document.querySelectorAll('[data-tx-part]')].slice(1).forEach((c) => c.remove()); }, /stack is \d+ px/);
        await RP('R4 a reading line below its size', () => { document.querySelector('.t2-read').style.fontSize = '11px'; }, /reading line below/);
        await RP('R5 a check box below 22 px', () => { document.querySelector('.c3-opt svg').style.width = '12px'; }, /check box below 22/);
        await RP('R6 an option twice in one item', () => { const o = document.querySelectorAll('[data-tx-part^="match"] [data-c3-item]')[0].querySelectorAll('[data-c3-opt]'); o[1].dataset.c3Opt = o[0].dataset.c3Opt; }, /an option twice/);
        await RP('R7 a sentence over four lines', () => { const e = [...document.querySelectorAll('[data-tx-line]')].sort((p, q) => q.textContent.length - p.textContent.length)[0]; e.style.width = '60px'; }, /runs over four lines/);
        await set('G2-813', 3);
        await RP('R8 a record part with a right answer', () => { document.querySelector('[data-t2-record]').dataset.c3Right = '1'; }, /record part carries a right answer/);
        await RP('R9 a writing row too low for a child', () => { const r = document.querySelector('[data-dk-writerow]'); r.style.height = '20px'; r.style.overflow = 'hidden'; }, /writing row \d+ px tall/);
        await RP('R10 a closed part with no item', () => { document.querySelectorAll('[data-tx-part^="sort"] [data-c3-item]').forEach((e) => e.removeAttribute('data-c3-item')); }, /the sort part has no item/);
        await set('G2-814', 1);
        await RP('R11 a number box below 34 px', () => { const b = document.querySelector('[data-tx-part^="order"] .c3-box'); b.style.width = '20px'; b.style.height = '20px'; }, /number box below 34/);
        await set('K-802', 1);
        await RP('R12 a picture option below 52 px', () => { const p = document.querySelector('.t2-pick'); p.style.width = '30px'; p.style.height = '30px'; p.style.overflow = 'hidden'; p.style.padding = '0'; }, /picture option below 52/);
        await set('G3-884', 1);
        await RP('R13 the food label printed below 15 px', () => { document.querySelector('[data-tx-label] .t2-read').style.fontSize = '11px'; }, /food label printed below 15/);
      }
    } finally { await browser.close(); try { fs.rmSync(OUTD, { recursive: true, force: true }); } catch (e) {} }
    console.log(`\nrender + layout sweep: ${swept} distinct pages (seeds 1..${SWEEP})`);
  }
  if (!NO_POISON) console.log(`poisons: ${killed} of ${poisons} killed`);
  console.log(`\n${fails.length ? 'FAIL' : 'PASS'} — ${pass} assertions passed, ${fails.length} failed (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  for (const x of fails.slice(0, Number(process.env.GATE_SHOW || 40))) console.log('  x ' + String(x).slice(0, 400));
  process.exit(fails.length ? 1 : 0);
})();
