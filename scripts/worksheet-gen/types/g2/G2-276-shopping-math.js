/**
 * G2-276 — Shopping Math (nt20-B; `money` REUSE, G2, 2.MD.C.8 — Rechnen mit
 * Geld / problèmes de monnaie / rekenen met geld). A shop shelf runs across
 * the top: theme items on a teal plank with paper price tags in the native
 * sub-unit (35 ct · 20 ¢ · 4 kr). Below, story cards: a named child buys
 * things — the items appear as INLINE PICTURES in the sentence, never as
 * words (article-proof, language-light) — and answers: total? change from
 * these coins? enough money? All prices are seed×scale so the same numbers
 * ship in every locale; every total ≤ the currency's subMax; no decimals.
 * d1: 4 items, 2 cards · d2: 5 items, 3 cards · d3: 6 items, 4 cards (+diff).
 */
'use strict';
const { answerBox } = require('../../templates/components.js');
const { shelf, dotPanel } = require('../../templates/components-b2.js');
const { coin, sizeFor, mmOf } = require('../../primitives/coins.js');
const { fileUri } = require('../../image-cache/resolve.js');
const slot = require('../../lib/slot.js');
const { safeNouns } = require('../../lib/b2-common.js');
const { CURRENCIES } = require('../../data/money/currencies.js');
const { SHOP_FRAMES } = require('../../data/b2/shop-frames.js');
const { FRAMES } = require('../../data/word-problems/frames.js');


/** Inline-picture typography: a picture followed by punctuation loses its right margin (no " ." gap),
 *  and a picture + the next short token never break across lines (no lone "?" / "eingetragen?"). */
function glueInline(html) {
  html = html.replace(/(<img\b[^>]*?style=")([^"]*)("[^>]*>)\s*(?=[.,;:?!¿¡])/g, (m, a, st, b) => a + st.replace(/margin:0 (\d+)px/, 'margin:0 0 0 $1px') + b);
  html = html.replace(/(<img\b[^>]*>)([ \u00a0]?)([^\s<]{1,14})(?=\s|$|<)/g, '<span style="white-space:nowrap">$1$2$3</span>');
  return html;
}

const NBSP = ' ';

// a shop never sells a person: the toys theme carries baby/girl/boy/doll art that renders as a child
const PERSON_KEYS = new Set(['baby', 'girl', 'boy', 'doll', 'child', 'kid', 'man', 'woman', 'mother', 'father', 'grandma', 'grandpa', 'teacher', 'nurse', 'doctor', 'police officer', 'firefighter', 'king', 'queen', 'prince', 'princess', 'pirate', 'clown', 'astronaut', 'knight', 'fairy', 'elf', 'santa']);

// Level Set 2026-10-05: shelf pictures that are not merchandise (a till, a cart, a price tag, the furniture of the
// room, a singer, a stage), a poisonous toadstool, or a near twin of another picture on the same shelf (apple / plum /
// peach, three cake slices, two muffins, two bowls of porridge) — the child FINDS each picture on the shelf by its
// look. Every picture of the Level Set shop themes was opened on contact sheets; none of these is in the theme of a
// published page (fruits / animals / vehicles / toys).
const SHOP_REFUSALS = new Set([
  'At the Supermarket|bag', 'At the Supermarket|basket', 'At the Supermarket|cart', 'At the Supermarket|cash_register',
  'At the Supermarket|price_tag', 'At the Supermarket|mushroom', 'At the Supermarket|butter', 'At the Supermarket|plum',
  'At the Supermarket|peach',
  'classroom|cabinet', 'classroom|calender', 'classroom|chair', 'classroom|clock', 'classroom|computer', 'classroom|desk',
  'classroom|librarian', 'classroom|map', 'classroom|shelf', 'classroom|student', 'classroom|table', 'classroom|teacher',
  'classroom|whiteboard',
  'breakfast|muffin_2', 'breakfast|porridge', 'bakery|tart', 'bakery|cheesecake', 'desserts and sweets|pie',
  'music|note', 'music|singer', 'music|stage',
  'vegetables|mushroom', 'vegetables|turnip', 'vegetables|radish',
  'accessories|badge', 'accessories|tiara', 'accessories|mask',
]);

module.exports = {
  id: 'G2-276',
  slug: 'shopping-math',
  gradeBand: 'G2',
  assetClass: 'icon-placement',
  exerciseType: 'money',
  themeAxis: { applicable: true, minNouns: 6, excludeBw: true },
  difficulty: {
    1: { items: 4, cards: 2, kinds: ['total', 'canBuy'], baseMax: 6, icon: 90, cardH: 240, font: 18, dots: 100 },
    2: { items: 5, cards: 3, kinds: ['total', 'change', 'canBuy'], baseMax: 9, icon: 76, cardH: 160, font: 17, dots: 72 },
    3: { items: 6, cards: 4, kinds: ['total3', 'change', 'canBuy', 'diff'], baseMax: 9, icon: 56, cardH: 0, font: 15, dots: 40, coinPx: [30, 40], pad: '8px 14px', gap: 10 },
  },
  interactive: require('../../lib/money-screen.js').interactiveFor('shop'),
  levelSetWords(m) { return m.questions || []; },
  // a QA retry (cli qaRetries, NEW pages only; 2026-10-18 es-MX): the answer key's title "… — Respuestas" wraps one line
  // more than the page's (+33 px measured) and "pesos" left five es keys 6 px into the footer band. A page that fails is
  // rebuilt with the story cards and work panels 12 px (then 24 px) shorter; a page that passes is byte-unchanged.
  qaRetries(it) { return Number(it.difficulty) === 2 && (it.variant || 1) === 1 ? [] : [{ shopFit: 1 }, { shopFit: 2 }]; },
  i18n: {
    en: {
      title: 'Shopping Math',
      instruction: 'Find each thing on the shelf and read its price. Then answer the questions about the money.',
    },
  },

  build({ theme, difficulty, locale }, ctx) {
    // Level Set 2026-10-05: the screen version + answer key of NEW pages (lib/money-screen.js); the published page
    // (level 2, copy 1) never reaches it
    const published = Number(difficulty) === 2 && ((ctx && ctx.variant) || 1) === 1;
    if ((!published || (ctx && ctx.publishedScreen && ctx.interactive)) && ctx && (ctx.interactive || ctx.answerKey)) {
      const built = this.build({ theme, difficulty, locale }, { ...ctx, interactive: false, answerKey: false });
      return require('../../lib/money-screen.js').screenOrKey('shop', built, ctx, locale);
    }
    const fit = (ctx && ctx.shopFit) || 0;   // qaRetries knob: 0 = the page exactly as before
    const d0 = this.difficulty[difficulty];
    const d = fit ? { ...d0, cardH: Math.max(0, d0.cardH - 12 * fit), dots: Math.max(32, d0.dots - 12 * fit) } : d0;
    const rng = ctx.rng;
    const loc = (locale || 'en').slice(0, 2);
    const cur = CURRENCIES[loc];
    const bank = SHOP_FRAMES[loc];
    if (!cur || !bank) throw new Error(`G2-276: no currency/frames for ${loc}`);
    const names = (FRAMES[loc] && FRAMES[loc].names) || bank.names;
    if (!names) throw new Error(`G2-276: no names for ${loc}`);
    const scale = cur.whole || cur.unit === 'kr' || cur.unit === 'kr.' ? 2 : 5;   // whole-unit currencies (kr, MXN pesos)
    const shopPool = safeNouns(theme, loc).filter((n) => !PERSON_KEYS.has(String(n.vocabKey).toLowerCase()) && !PERSON_KEYS.has(String(n.noun).toLowerCase().replace(/\s*\d+$/, '')) && !SHOP_REFUSALS.has(theme + '|' + n.noun));
    // a long unit ("45 centavos") fits five price tags on the shelf, not six (pt level 3, 2026-10-05); level 2 has five
    const nItems = cur.unit.length > 4 ? Math.min(d.items, 5) : d.items;   // "cent" (it) fits six, measured
    if (shopPool.length < nItems) throw new Error(`G2-276: theme ${theme} has ${shopPool.length} sellable items < ${nItems}`);
    // tap-to-edit (lib/slot.js): a teacher's choice of shelf picture replaces item i — no rng call added, the catalogue unchanged
    const nouns = slot.pictures(ctx, rng.sample(shopPool, nItems), shopPool, theme);
    let bases = rng.sample([2, 3, 4, 5, 6, 7, 8, 9].filter((b) => b <= d.baseMax), nItems);
    if (bases.length < nItems) throw new Error(`G2-276: d${difficulty} has ${nItems} items but only ${bases.length} prices up to ${d.baseMax}`);
    // a NEW pay-with-coins page (d.payMulti) gets a shelf whose prices leave every change card a change of two coin steps
    // or more that no other card asks (2026-11-04, settings-space: with every coin needed, a big change needs a big
    // price — en has only 10 / 15 / 20 c — and a random shelf left the third card the 5 c change, the smallest option on
    // 92 % of third cards); a few shelves are drawn, the first that has room is kept
    if (d.payMulti && !published) {
      const vals = cur.sub.map((s) => s.v);
      const roomyChanges = (bs) => {
        const out = new Set();
        for (const b of bs) {
          const price = b * scale;
          for (const x of vals) for (const y of vals) for (const z of [0, ...vals]) {
            if (y > x || (z && z > y)) continue;
            const sum = x + y + z, cs = z ? [x, y, z] : [x, y];
            if (sum - price < 1 || sum - price > 5 * scale || sum > cur.subMax || sum - Math.min(...cs) >= price) continue;   // the cards' own pay rule
            if (scale !== 5 || sum - price >= 10) out.add(sum - price);
          }
        }
        return out.size;
      };
      const want = d.kinds.filter((k) => k === 'change').length ? Array.from({ length: d.cards }, (_, k) => d.kinds[k % d.kinds.length]).filter((k) => k === 'change').length : 0;
      for (let t = 0; want && t < 24 && roomyChanges(bases) < want; t++) bases = rng.sample([2, 3, 4, 5, 6, 7, 8, 9].filter((b) => b <= d.baseMax), nItems);
    }
    const items = nouns.map((n, i) => ({ noun: n.noun, vocabKey: n.vocabKey, src: fileUri(theme, n.noun), price: bases[i] * scale, unit: cur.unit, slotAttr: slot.attr(ctx, 'pic', i) }));
    const coinVals = cur.sub.map((s) => s.v).sort((a, b) => b - a);
    const denoms = cur.sub;
    const icon = (idx) => `<img class="ws-icon" src="${items[idx].src}" alt="" data-lcs-ref="${idx}" style="width:30px;height:30px;vertical-align:middle;margin:0 3px">`;
    const pick2 = () => rng.sample(items.map((_, i) => i), 2);
    const cards = [], probs = [];
    const kinds = d.kinds.slice();
    // Every question a page has already asked, keyed on kind + the SORTED item
    // set + the answer. Two cards drawing the same basket in a different order
    // are the same question to the child, and the ordering is an artefact of
    // the draw. A variation that repeats a kind -- G2-292 ships
    // ['total3','total','total3'] -- samples independently and can land the
    // same three items twice, which is exactly what shipped in ALL ELEVEN
    // locales: cards 2 and 3 asking for the identical basket.
    const asked = new Set();
    const askedKey = (kind, refs, answer) =>
      kind + '|' + refs.slice().sort((a, b) => a - b).join(',') + '|' + answer;
    let redraws = 0;
    const changes = new Set();   // d.payMulti: the change amounts this page already asks
    for (let k = 0; k < d.cards; k++) {
      const kind = kinds[k % kinds.length];
      const name = rng.pick(names);
      let sentence, answer, refs, extra = '', chips = '', pay = null, money = null;
      if (kind === 'total' || kind === 'total3') {
        refs = kind === 'total3' ? rng.sample(items.map((_, i) => i), 3) : pick2();
        answer = refs.reduce((s, i) => s + items[i].price, 0);
        if (answer > cur.subMax) { k--; continue; }
        sentence = rng.pick(bank.frames[kind]);
      } else if (kind === 'change') {
        refs = [rng.int(0, items.length - 1)];
        // Level Set 2026-10-05 (d.payMulti): the child pays with 2-3 coins, as a real shopper does — every coin is
        // needed (without the smallest one it is too little) and the change is one to five price steps; the item is
        // one that can be paid so, and the change one this page has not asked yet (read on the first render:
        // "smallest amount above the price" made every change on the page 5 kr; "any amount" paid 25 + 1 + 1 for 10)
        const multiPays = (price) => {
          const out = [];
          for (const x of coinVals) for (const y of coinVals) for (const z of [0, ...coinVals]) {
            if (y > x || (z && z > y)) continue;
            const sum = x + y + z, cs = z ? [x, y, z] : [x, y];
            if (sum - price < 1 || sum - price > 5 * scale || sum > cur.subMax || sum - Math.min(...cs) >= price) continue;
            out.push({ s: sum, cs });
          }
          return out;
        };
        if (d.payMulti && !multiPays(items[refs[0]].price).length) {
          const ok = items.map((_, j) => j).filter((j) => multiPays(items[j].price).length);
          if (!ok.length) throw new Error(`G2-276: no item on the ${theme} shelf can be paid with 2-3 coins (${loc})`);
          refs = [rng.pick(ok)];
        }
        if (d.payMulti && !published && scale === 5) {
          // a NEW page takes an item that still leaves a change of two coin steps or more this page has not asked
          // (2026-10-06 guessability: level-3 pages fell back to 5 c changes, which can only be the smallest amount)
          const roomy = items.map((_, j) => j).filter((j) => multiPays(items[j].price).some((c) => c.s - items[j].price >= 10 && !changes.has(c.s - items[j].price)));
          if (roomy.length && !roomy.includes(refs[0])) refs = [rng.pick(roomy)];
        }
        const price = items[refs[0]].price;
        let payOpts = coinVals.filter((v) => v > price + 4);
        if (!payOpts.length && (loc === 'no' || loc === 'sv' || loc === 'fi' || loc === 'da')) payOpts = coinVals.filter((v) => v > price); // 16 kr is paid with ONE twenty, not two (no, sv 2026-12-23)
        let paid, coins;
        if (payOpts.length && !d.payMulti) {
          // a NEW page pays with the smallest coin that leaves at least two coin steps of change when one exists
          // (2026-10-06 guessability: "the smallest coin above" made 37% of level-1 changes 5 c, which can only be the
          // smallest amount on screen — "tap the smallest" won 69%); the published page pays as before
          const roomy = published ? [] : payOpts.filter((v) => scale !== 5 || v - price >= 10);
          paid = Math.min(...(roomy.length ? roomy : payOpts)); coins = [paid];
        }
        else if (d.payMulti) {
          const cands = multiPays(price);
          // preferred: a change this page has not asked, and in cent currencies at least two coin steps (a 5 c change
          // leaves no same-step wrong answers below it)
          const big = (c) => scale !== 5 || c.s - price >= 10;
          const tiers = [cands.filter((c) => !changes.has(c.s - price) && big(c)), cands.filter((c) => !changes.has(c.s - price)), cands.filter(big), cands];
          const best = rng.pick(tiers.find((t) => t.length));
          paid = best.s; coins = best.cs;
        } else {
          // greedy multi-coin pay-with above the price (≤ 5 coins)
          paid = Math.ceil((price + 5) / coinVals[0]) * coinVals[0];
          coins = []; let rest = paid;
          for (const v of coinVals) while (rest >= v && coins.length < 5) { coins.push(v); rest -= v; }
          if (rest !== 0) { k--; continue; }
        }
        answer = paid - price;
        pay = { paid, coins: coins.slice().sort((a, b) => b - a) };
        if (d.payMulti) changes.add(answer);
        sentence = rng.pick(bank.frames.change);
        {
          const all = denoms.map((x) => x.v), tint = Object.fromEntries(denoms.map((x) => [x.v, x.tint]));
          const top2 = [...new Set(all)].sort((a, b) => b - a).slice(0, 2);
          const px = d.coinPx || [36, 48];
          const svgs = coins.slice().sort((a, b) => b - a).map((v) => coin({ value: v, tint: tint[v], d: sizeFor(v, all, { minPx: px[0], maxPx: px[1], mm: mmOf(denoms) }), doubleRing: top2.includes(v) }).svg).join('');
          extra = `<span style="display:inline-flex;align-items:center;gap:4px;vertical-align:middle;margin:0 4px" data-lcs-coins data-lcs-cointotal="${paid}">${svgs}</span>`;
        }
      } else if (kind === 'canBuy') {
        refs = pick2();
        const sum = items[refs[0]].price + items[refs[1]].price;
        money = sum + rng.pick(d.canBuySteps || [-2, -1, 1, 2]) * scale;   // d.canBuySteps (Level Set 2026-10-05): how close the money is
        if (money <= 0 || sum > cur.subMax) { k--; continue; }
        answer = sum;
        const can = money >= sum;
        sentence = rng.pick(bank.frames.canBuy).replace('{money}', cur.unit === '¢' ? `${money}¢` : `${money}${NBSP}${cur.unit}`);   // US: 50¢, close up
        chips = `<span style="display:inline-flex;gap:8px;margin-right:10px" data-lcs-money="${money}">` +
          `<span class="ws-pill" style="font-size:17px;padding:4px 18px" data-lcs-choice="yes"${can ? ' data-lcs-correct="1"' : ''}>${bank.yes}</span>` +
          `<span class="ws-pill" style="font-size:17px;padding:4px 18px" data-lcs-choice="no"${!can ? ' data-lcs-correct="1"' : ''}>${bank.no}</span></span>`;
      } else { // diff
        refs = pick2();
        if (items[refs[0]].price < items[refs[1]].price) refs.reverse();
        answer = items[refs[0]].price - items[refs[1]].price;
        if (answer === 0) { k--; continue; }
        sentence = rng.pick(bank.frames.diff);
      }
      // a change frame authored without an end mark after the coin row gets its period ("… mit (20) Wie viel" → "… mit (20). Wie viel")
      sentence = sentence.replace(/\{coins\}\s+(?=[\p{Lu}¿¡])/u, '{coins}. ');
      let html = sentence.replace(/\{name\}/g, name);
      // fr: que elides before a name that starts with a vowel ("Est-ce qu'Inès", not "Est-ce que Inès" — live defect fixed 2026-10-14)
      if (loc === 'fr') html = html.replace(/(^|[\s(])que (?=[AEIOUYÀÂÉÈÊÎÔŒ])/g, '$1qu\'');
      refs.forEach((r, i) => { html = html.replace(`{item${i + 1}}`, icon(r)); });
      // the coins render INLINE at the {coins} slot
      if (html.includes('{coins}')) { html = html.replace('{coins}', extra); extra = ''; }
      html = glueInline(html).replace(/\.\s*\.(?=\s|$)/g, '.'); // "6 kr.." → "6 kr."
      if (/\{/.test(html)) throw new Error(`G2-276: unfilled slot in "${sentence}"`);
      // Redraw rather than ship a repeat. Bounded, and a page that genuinely
      // cannot produce distinct questions is a spec defect worth surfacing --
      // so this throws rather than quietly shipping the duplicate the scanner
      // was blind to. Consumes no RNG when there is no collision, which is why
      // b2-baseline still reports 0 drift across every shipped coordinate.
      if (asked.has(askedKey(kind, refs, answer))) {
        if (++redraws > 80) throw new Error(`G2-276: d${difficulty} cannot draw ${d.cards} distinct questions from ${items.length} items (kinds ${d.kinds.join(',')})`);
        k--; continue;
      }
      asked.add(askedKey(kind, refs, answer));
      probs.push({ kind, answer, prices: refs.map((r) => items[r].price), sentence: html, extra, scale, unit: cur.unit, ...(pay || {}), ...(money != null ? { money } : {}) });

      cards.push(`<div class="ws-card" style="padding:${d.pad || '12px 18px'};gap:${d.gap === 10 ? 5 : 8}px;min-height:${d.cardH}px" data-lcs-problem data-lcs-qtype="${kind}" data-lcs-refs="${refs.join(',')}" data-lcs-answer="${answer}">` +
        `<span class="ws-card-badge">${k + 1}</span>` +
        `<p style="font-family:'Nunito';font-weight:800;font-size:${d.font}px;line-height:1.45;color:#3A3530;margin:0;padding-left:22px" data-lcs-sentence>${html}</p>${extra}` +
        `<div style="display:flex;gap:14px;align-items:stretch">${dotPanel({ w: 420, h: d.dots })}<div style="display:flex;align-items:center;gap:8px">${chips}${answerBox({ w: 84, h: 54, answer })}<span style="font-family:'Baloo 2';font-weight:700;font-size:20px;color:#3A3530" data-lcs-unit>${cur.unit}</span></div></div></div>`);
    }
    // a NEW pay-with-coins page deals its cards in a drawn order (2026-11-04, settings-space: the cards take the roomy
    // changes in turn, and a coin system with only two of them — the euro: 10 / 15 c — leaves the LAST card the 5 c change,
    // which can only be the smallest option; it sat on card 3 on 91 % of pages). Badges renumbered; printed and screen
    // order stay one
    if (!published && d.payMulti && cards.length > 1) {
      const ord = rng.shuffle(cards.map((_, i) => i));
      const c2 = ord.map((i) => cards[i]), p2 = ord.map((i) => probs[i]);
      cards.length = 0; probs.length = 0;
      c2.forEach((h, j) => cards.push(h.replace(/<span class="ws-card-badge">\d+<\/span>/, `<span class="ws-card-badge">${j + 1}</span>`)));
      probs.push(...p2);
    }
    const shelfHtml = shelf({ items, w: 640, iconPx: d.icon, tagPx: cur.unit.length > 3 ? 15 : 17 });
    return {
      bodyHtml: `<div style="flex:1;display:flex;flex-direction:column;gap:14px;justify-content:space-evenly;align-items:center" data-ws-content>` +
        `<div class="ws-card" style="width:660px;padding:${d.gap === 10 ? '8px 10px 4px' : '12px 10px 8px'};align-items:center">${shelfHtml}</div>` +
        `<div style="display:flex;flex-direction:column;gap:${d.gap || 12}px;width:660px">${cards.join('')}</div></div>`,
      meta: { prices: items.map((i) => i.price), questions: probs.map((p) => p.kind + ':' + p.prices.slice().sort((a, b) => a - b).join(',') + '=' + p.answer) },
      _probs: probs, _shelf: shelfHtml,   // the screen shows the page's own shelf (bigger tags overflowed "centavos")
    };
  },

  async verify(page) {
    return page.evaluate(() => {
      const fails = [];
      const UNITS = { en: '¢', de: 'ct', es: 'pesos', fr: 'c', it: 'cent', pt: 'centavos', nl: 'ct', fi: 'snt', sv: 'kr', da: 'kr.', no: 'kr' };
      const lang = (document.documentElement.lang || 'en').slice(0, 2);
      const shelfItems = [...document.querySelectorAll('[data-lcs-shelfitem]')];
      if (shelfItems.length < 4) fails.push(`shelf has ${shelfItems.length} items`);
      const prices = shelfItems.map((s) => +s.dataset.lcsPrice);
      if (new Set(prices).size !== prices.length) fails.push('duplicate prices');
      shelfItems.forEach((s, i) => {
        const tag = s.querySelector('[data-lcs-prim="price-tag"]');
        if (!tag) { fails.push(`item ${i + 1}: no tag`); return; }
        if (+tag.dataset.lcsPrice !== prices[i]) fails.push(`item ${i + 1}: tag != price`);
        const t = tag.querySelector('text').textContent.replace(/ /g, ' ');
        const want = UNITS[lang] === '¢' ? `${prices[i]}¢` : `${prices[i]} ${UNITS[lang]}`;   // US English: 35¢, close up
        if (t !== want) fails.push(`item ${i + 1}: tag text "${t}" (want "${want}")`);
        if (UNITS[lang] && tag.dataset.lcsUnit !== UNITS[lang]) fails.push(`unit ruling violated: ${tag.dataset.lcsUnit}`);
      });
      const problems = [...document.querySelectorAll('[data-lcs-problem]')];
      if (problems.length < 2) fails.push('too few problems');
      const seenQ = new Set();
      problems.forEach((p, i) => {
        const kind = p.dataset.lcsQtype, refs = p.dataset.lcsRefs.split(',').map(Number), ans = +p.dataset.lcsAnswer;
        const sentence = p.querySelector('[data-lcs-sentence]');
        const imgs = [...sentence.querySelectorAll('img[data-lcs-ref]')].map((im) => +im.dataset.lcsRef);
        if (imgs.join(',') !== refs.join(',')) fails.push(`p${i + 1}: inline pictures ${imgs} != refs ${refs}`);
        imgs.forEach((r) => { const im = sentence.querySelector(`img[data-lcs-ref="${r}"]`); const sh = shelfItems[r] && shelfItems[r].querySelector('img'); if (!sh || im.getAttribute('src') !== sh.getAttribute('src')) fails.push(`p${i + 1}: picture ${r} != shelf picture`); });
        if (new Set(refs).size !== refs.length) fails.push(`p${i + 1}: repeated item`);
        // Two cards asking the same question is a defect the child sees. Keyed
        // on the SORTED refs, because the draw order is not part of the question.
        const qk = kind + '|' + refs.slice().sort((a, b) => a - b).join(',') + '|' + ans;
        if (seenQ.has(qk)) fails.push(`p${i + 1}: same question as an earlier card (${qk})`);
        seenQ.add(qk);
        let expect;
        if (kind === 'total' || kind === 'total3') expect = refs.reduce((s, r) => s + prices[r], 0);
        else if (kind === 'change') {
          const coins = [...p.querySelectorAll('[data-lcs-prim="coin"]')].map((c) => +c.dataset.lcsValue);
          const paid = coins.reduce((s, v) => s + v, 0);
          const wrap = p.querySelector('[data-lcs-coins]');
          if (!wrap || +wrap.dataset.lcsCointotal !== paid) fails.push(`p${i + 1}: coin total stamp ${wrap && wrap.dataset.lcsCointotal} != ${paid}`);
          if (paid <= prices[refs[0]]) fails.push(`p${i + 1}: paid ${paid} not above price`);
          expect = paid - prices[refs[0]];
          for (let k = 1; k < coins.length; k++) if (coins[k] > coins[k - 1]) fails.push(`p${i + 1}: coins not largest-first`);
        } else if (kind === 'canBuy') {
          const money = +p.querySelector('[data-lcs-money]').dataset.lcsMoney;
          expect = prices[refs[0]] + prices[refs[1]];
          const correct = [...p.querySelectorAll('[data-lcs-choice][data-lcs-correct]')];
          if (correct.length !== 1) fails.push(`p${i + 1}: ${correct.length} correct chips`);
          else if ((correct[0].dataset.lcsChoice === 'yes') !== (money >= expect)) fails.push(`p${i + 1}: yes/no wrong`);
          if (!new RegExp(`(^|\\D)${money}(\\D|$)`).test(sentence.textContent)) fails.push(`p${i + 1}: money not in sentence`);
        } else { expect = Math.abs(prices[refs[0]] - prices[refs[1]]); if (!expect) fails.push(`p${i + 1}: zero difference`); }
        if (expect !== ans) fails.push(`p${i + 1}: answer ${ans} != ${expect}`);
        const box = p.querySelector('[data-lcs-answer]');
        if (!box || +box.dataset.lcsAnswer !== ans) fails.push(`p${i + 1}: box != answer`);
        const txt = sentence.textContent;
        if (kind !== 'canBuy' && new RegExp(`(^|\\D)${ans}(\\D|$)`).test(txt)) fails.push(`p${i + 1}: answer printed in sentence`);
        if (/\{/.test(txt)) fails.push(`p${i + 1}: unfilled slot`);
        if (p.querySelector('[data-lcs-workspace]') == null) fails.push(`p${i + 1}: no working space`);
      });
      return fails;
    });
  },
};
