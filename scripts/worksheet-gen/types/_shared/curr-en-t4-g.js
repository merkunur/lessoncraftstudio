/**
 * curr-en-t4-g.js — the grade 1-3 modes of the English C3 batch T4 (Daily Teaching System, 2026-12-15; the national
 * social studies and engineering lines the site had no page for). The child reads the texts; the teacher reads the
 * instructions. Each mode returns { html, meta, teacher }.
 *
 *   G1-802 timeline   My Timeline: From Baby to First Grade                     D2.His.1.K-2   g1-families-long-ago-and-today
 *   G2-777 places     Places Around the World: Land, Weather, and Ways of Life   D2.Geo.6.K-2   g2-communities-near-and-far
 *   G2-778 move       How and Why People, Goods, and Ideas Move                  D2.Geo.7.K-2   g2-communities-near-and-far
 *   G3-841 fairtest   A Fair Test: Make Our Model House Stand Up to Wind        3-5-ETS1-3     g3-weather-and-climate
 *   G3-842 mapphoto   Map and Photos: Why Each Place Looks That Way             D2.Geo.2.3-5   g3-maps-world-and-state
 */
'use strict';
const X = require('./curr-en-t4-kit.js');
const B = require('../../data/curr-en/t4.js');
const { K, A, T, W, IW, esc, vNo, picture, part, lead, picItem, chipItem, optItem, tickOpt, recTick, field, block, places, placed, copyOrder, ART, cap, letterDot, ansBox, writeItem, line } = X;
const MODES = {};
const take = (rng, a, n) => rng.shuffle(a.slice()).slice(0, n);
const byCopy = (list, ctx, off = 0) => list[(vNo(ctx) - 1 + off) % list.length];
const stack = (rows, gap = 8) => `<div style="display:flex;flex-direction:column;gap:${gap}px;flex:1 1 auto;width:${W}px">${rows.join('')}</div>`;
const head = (s, size = 17) => K.head(s, '', `font-size:${size}px;line-height:${size + 4}px`);
const numHead = (n, s, size = 17) => `<div style="display:flex;align-items:center;gap:10px">${K.num(n)}${head(s, size)}</div>`;
const read = (s, w, size = 16, attrs = '') => `<span class="t2-read" data-dk-box data-t2-line="1"${attrs ? ' ' + attrs : ''} style="width:${w}px;font-size:${size}px;line-height:${size + 6}px;display:inline-block">${esc(s)}</span>`;
const twoRows = (id, key, w = IW, h = 40) => writeItem(id, key, w, h, 2);
/** a shuffle with no card in its own place and not the reverse order (the order is never given away) */
function mixed(rng, n) {
  for (let t = 0; t < 400; t++) { const p = rng.shuffle(Array.from({ length: n }, (_, i) => i)); if (p.every((x, i) => x !== i) && !p.every((x, i) => x === n - 1 - i)) return p; }
  return Array.from({ length: n }, (_, i) => (i + 1) % n);
}

/* ================================================================ G1-802 my timeline (D2.His.1.K-2) */
MODES.timeline = (lv, rng, ctx) => {
  const ids = lv === 1 ? ['baby', 'steps', 'firstgrade'] : B.STAGES.map((s) => s[0]);
  const lab = (id) => B.STAGES.find((s) => s[0] === id)[1];
  // three cards: the four orders that are neither the answer nor its reverse, a different one on each copy in turn
  const perm = ids.length === 3 ? [[1, 2, 0], [2, 0, 1], [0, 2, 1], [1, 0, 2]][(vNo(ctx) - 1) % 4] : mixed(rng, ids.length);
  const look = { skin: ART.SKINS[rng.int(0, 5)], hairColor: ART.HAIRS[rng.int(0, 4)], hair: ['short', 'long', 'curly', 'bun'][rng.int(0, 3)], top: 'teal' };
  const cw = lv === 1 ? 190 : 124, aw = lv === 1 ? 150 : 108;
  const cards = perm.map((p, i) => K.card(`${K.art(ART.lifeStage(ids[p], look, aw))}${cap(lab(ids[p]), 16)}${ansBox('o' + (i + 1), String(p + 1), 42)}`, cw, 'auto', `data-t4-stage="${ids[p]}"`, 'display:flex;flex-direction:column;align-items:center;gap:6px;padding:8px 6px;flex:1 1 auto;justify-content:space-between'));
  const arrow = `<div data-dk-box style="width:${W}px;display:flex;align-items:center;gap:6px">${cap('first', 15)}<div style="flex:1 1 auto;height:0;border-top:3px solid ${T.teal}"></div>${K.art(`<svg width="16" height="16" viewBox="0 0 16 16" data-lcs-prim="sk-art"><path d="M2,2 L14,8 L2,14 Z" fill="${T.teal}"/></svg>`)}${cap('last', 15)}</div>`;
  const parts = [numHead(1, 'Put the pictures in order. Write 1 for what happened first.', 17), `<div style="display:flex;justify-content:space-between;gap:6px;width:${W}px">${cards.join('')}</div>`, arrow];
  const asked = [];
  if (lv === 1) {
    parts.push(block(`${numHead(2, 'Draw yourself as a baby and today.', 17)}<div style="display:flex;gap:14px;flex:1 1 auto">${['me as a baby', 'me today'].map((s) => K.drawBox(Math.floor((IW - 14) / 2), 150, s, 'data-t2-record="1"', 'flex:1 1 auto;')).join('')}</div>`, 'data-t2-record="1"', true));
  } else {
    const pairs = [];
    for (let t = 0; t < 100 && pairs.length < 2; t++) { const [a, b] = take(rng, ids, 2); if (!pairs.some((q) => q.includes(a) || q.includes(b))) pairs.push([a, b]); }
    const qs = pairs.map(([a, b], i) => { const first = ids.indexOf(a) < ids.indexOf(b) ? a : b; const opts = rng.int(0, 1) ? [lab(a), lab(b)] : [lab(b), lab(a)]; asked.push(`${lab(a)} or ${lab(b)}: ${lab(first)}`); return `<div style="display:flex;align-items:center;gap:12px">${read(`${i === 0 ? 'Which came first?' : 'Which came first?'}`, 160, 16)}${chipItem('f' + (i + 1), opts, opts.indexOf(lab(first)))}</div>`; });
    parts.push(block(`${numHead(2, 'Circle the answer.', 17)}${qs.join('')}`));
    if (lv === 2) parts.push(block(`${numHead(3, 'Draw something you can do now that you could not do as a baby.', 17)}${K.drawBox(IW, 110, '', 'data-t2-record="1"', 'flex:1 1 auto;')}`, 'data-t2-record="1"', true));
    else {
      const box = (s) => `<div style="display:flex;flex-direction:column;gap:4px;flex:1 1 auto">${K.drawBox(Math.floor((IW - 30) / 4), 92, '', 'data-t2-record="1"', 'flex:1 1 auto;')}<div style="display:flex;align-items:center;gap:4px">${cap('age', 14)}${K.box(36, 36)}</div></div>`;
      parts.push(block(`${numHead(3, 'Make your own timeline: draw four times of your life, in order. Write your age.', 16)}<div style="display:flex;gap:10px;flex:1 1 auto">${[1, 2, 3, 4].map(box).join('')}</div>`, 'data-t2-record="1"', true));
    }
  }
  const teacher = [
    { label: 'How to use the page', text: 'Talk about how a child changes: a baby, a toddler taking first steps, a third birthday, preschool, first grade. Show the arrow: a timeline goes from first (left) to last (right). The children write 1 for the first picture, then 2, 3' + (lv > 1 ? ', 4, 5' : '') + ' in time order.' + (lv === 3 ? ' For their own timeline, children may bring photos from home or draw; any ages are right if they are in order.' : '') },
    { label: 'Be kind to every family', text: 'Some children have no baby photos or do not know their first steps: they may draw, or ask a grown-up. Never ask a child to bring a photo they may not have. A child who does not walk, or did things in a different order, may draw another first instead (first word, first ride on a bike). Any true order of their own life is right.', small: true },
    { label: 'Key', text: perm.map((p, i) => `card ${i + 1} (${lab(ids[p])}): ${p + 1}`).join('\n') + (asked.length ? '\n' + asked.join('\n') : '') },
  ];
  return { html: stack(parts, 8), meta: { order: ids.map(lab) }, teacher };
};

/* ================================================================ G2-777 places around the world (D2.Geo.6.K-2) */
MODES.places = (lv, rng, ctx) => {
  const keys = ['arctic', 'oaxaca', 'hilo'];
  const letters = rng.shuffle(['A', 'B', 'C']);
  const L = (k) => letters[keys.indexOf(k)];
  const kinds = ['land', 'weather', 'home', 'food', 'celebration'];
  // the facts on each card: the land or the weather + one way of life (level 3: the facts its because sentence needs)
  const [nEnv, nLife] = [1, 1];
  // level 3: the because sentence is chosen first, and its place's card carries the facts it needs
  const why = lv === 3 ? byCopy(B.PLACES_WHY, ctx) : null;
  const onCard = {};
  for (const k of keys) {
    const need = why && why[0] === k ? why[3] : [];
    const env = need.filter((x) => ['land', 'weather'].includes(x)).concat(take(rng, ['land', 'weather'].filter((x) => !need.includes(x)), Math.max(0, nEnv - need.filter((x) => ['land', 'weather'].includes(x)).length)));
    const life = need.filter((x) => !['land', 'weather'].includes(x)).concat(take(rng, ['home', 'food', 'celebration'].filter((x) => !need.includes(x)), Math.max(0, nLife - need.filter((x) => !['land', 'weather'].includes(x)).length)));
    onCard[k] = kinds.filter((x) => env.includes(x) || life.includes(x)).map((x) => B.PLACES[k].facts.find((f) => f[0] === x));
  }
  // the items: level 1 four, level 2 six (every fact on the cards), level 3 three; every place at least once
  const nItems = lv === 2 ? 6 : lv === 1 ? 4 : 3;
  let items = [];
  for (const k of keys) items.push(...take(rng, onCard[k], lv === 2 ? 2 : 1).map((f) => ({ k, f })));
  if (nItems > items.length) { const left = keys.flatMap((k) => onCard[k].filter((f) => !items.some((it) => it.f === f)).map((f) => ({ k, f }))); items.push(...take(rng, left, nItems - items.length)); }
  items = rng.shuffle(items);
  const spots = keys.map((k) => ({ letter: L(k), id: k, lon: B.PLACES[k].lon, lat: B.PLACES[k].lat, dx: k === 'hilo' ? -8 : k === 'arctic' ? 18 : 18, dy: k === 'arctic' ? 12 : k === 'hilo' ? 18 : 14 }));
  const map = ART.worldWithSpots(300, spots);
  const sorted = keys.slice().sort((a, b) => L(a).localeCompare(L(b)));
  const legend = sorted.map((k) => `<div style="display:flex;align-items:center;gap:8px">${letterDot(L(k))}<span class="t2-word" data-dk-box style="font-size:17px">${esc(B.PLACES[k].name)}</span></div>`).join('');
  const cw = Math.floor((W - 12) / 3);
  const cardOf = (k) => K.card(`<div style="display:flex;align-items:center;gap:6px">${letterDot(L(k))}<span class="t2-title" data-dk-box style="font-size:17px;line-height:22px;white-space:normal;width:${cw - 56}px">${esc(B.PLACES[k].short)}</span></div>` +
    read(onCard[k].map((f) => f[1]).join(' '), cw - 22, 16), cw, 'auto', `data-t4-placecard="${k}"`, 'display:flex;flex-direction:column;gap:4px;padding:6px 10px;');
  const parts = [block(`<div style="display:flex;align-items:center;gap:16px">${K.art(map.svg)}<div style="display:flex;flex-direction:column;gap:5px">${head('Three places', 18)}${legend}</div></div>`, '', false, 'l2-card l2-cream'),
    `<div style="display:flex;justify-content:space-between;align-items:stretch;width:${W}px">${sorted.map(cardOf).join('')}</div>`];
  const rowsHtml = items.map((it, i) => {
    const pic = it.f[3] ? picture(it.f[3], 44) : '';
    const ans = lv === 1 ? chipItem('p' + (i + 1), ['A', 'B', 'C'], ['A', 'B', 'C'].indexOf(L(it.k))) : `<div style="display:flex;align-items:center;gap:6px">${cap('Place', 15)}${ansBox('p' + (i + 1), L(it.k), 38)}</div>`;
    return `<div data-t4-fact="${it.k}:${it.f[0]}" style="display:flex;align-items:center;gap:10px;width:${W}px;padding:0 12px;box-sizing:border-box;flex:1 1 auto;border-bottom:1.5px solid ${T.line || '#E6DCC8'}">${K.num(i + 1)}${read(it.f[2], lv === 1 ? 330 : 400, 16)}${pic}<div style="margin-left:auto">${ans}</div></div>`;
  });
  parts.push(head(lv === 1 ? 'Which place is it? Circle A, B, or C.' : 'Which place is it? Write A, B, or C.', 17), `<div style="display:flex;flex-direction:column;gap:5px;flex:1 1 auto">${rowsHtml.join('')}</div>`);
  if (lv === 3) {
    parts.push(block(`${head('Finish the sentence. Use the cards.', 17)}${read(why[1] + ' …', IW, 16)}${twoRows('why', why[2], IW, 40)}`));
  }
  const teacher = [
    { label: 'How to use the page', text: 'Find the three places on the map with the class: Utqiaġvik (oot-KEE-ah-vik), Alaska, in the far north; Oaxaca (wah-HAH-kah), Mexico; and Hilo (HEE-low), Hawaii. Read the cards together. Point out what the land and the weather are like (environmental characteristics) and how people live there: homes, food, celebrations (cultural characteristics). Then the children ' + (lv === 1 ? 'circle' : 'write') + ' the letter of the place each sentence tells about. The sentences say the card facts in new words: the children match the meaning.' + (lv === 3 ? ' Last, they finish a "because" sentence from the cards.' : '') },
    { label: 'Talk about it', text: 'Ask: "What is the weather like where we live? What do we eat at a celebration?" Compare our place with one of the three.', small: true },
    { label: 'Key', text: items.map((it, i) => `${i + 1}. ${L(it.k)} (${B.PLACES[it.k].short})`).join('\n') + (why ? `\n${why[1]} ${why[2]}. (Accept the same idea in the child’s words.)` : '') },
  ];
  return { html: stack(parts, 5), meta: { facts: items.map((it) => it.k + ':' + it.f[0]) }, teacher };
};

/* ================================================================ G2-778 people, goods, and ideas move (D2.Geo.7.K-2) */
MODES.move = (lv, rng, ctx) => {
  // three things that move, one of each kind (level 3: two, with written reasons)
  let set = rng.shuffle(B.KINDS.map((kd) => rng.pick(B.MOVES.filter((m) => m.kind === kd))));
  if (lv === 3) set = set.slice(0, 2);
  const pw = lv === 1 ? 70 : 56;
  const rows = set.map((m, i) => {
    const atH = rng.int(0, 2);
    const hows = placed(m.how[0], m.howWrong, atH);
    const howItem = `<div style="display:flex;flex-direction:column;align-items:flex-start;gap:2px">${cap('How does it travel? Circle.', 15)}${picItem('h' + (i + 1), hows, atH, pw, 10)}</div>`;
    // the wrong reasons: the reasons of other things that move (two warm-weather reasons never side by side)
    // the wrong reasons come from things that are not on this page (never a reason the child checks in another row)
    const others = B.MOVES.filter((o) => !set.includes(o) && !(B.WARMTH.includes(o.id) && B.WARMTH.includes(m.id)));
    const nW = lv === 1 ? 1 : 2, atW = rng.int(0, nW);
    const whys = placed(m.why, take(rng, others, nW).map((o) => o.why), atW);
    const whyItem = lv < 3 ? `<div style="display:flex;flex-direction:column;align-items:flex-start;gap:2px">${cap('Why does it move? Check.', 15)}${optItem('w' + (i + 1), whys, atW, lv === 1 ? 300 : 320, 15)}</div>`
      : `<div style="display:flex;flex-direction:column;align-items:flex-start;gap:2px;width:100%">${cap('Why does it move? Write.', 15)}${twoRows('w' + (i + 1), m.why, IW - 40, 40)}</div>`;
    const kindItem = `<div style="display:flex;flex-direction:column;align-items:flex-start;gap:2px">${cap('What moves? Circle.', 15)}${chipItem('k' + (i + 1), B.KINDS, B.KINDS.indexOf(m.kind))}</div>`;
    const top = `<div style="display:flex;align-items:flex-start;gap:10px">${K.num(i + 1)}${read(m.what, IW - 40, 17)}</div>`;
    const kindRow = `<div style="display:flex;align-items:center;gap:8px">${cap('What moves? Circle.', 15)}${chipItem('k' + (i + 1), B.KINDS, B.KINDS.indexOf(m.kind))}</div>`;
    const body = lv === 1 ? `<div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;padding-left:36px">${howItem}${whyItem}</div>`
      : lv === 2 ? `<div style="padding-left:36px">${kindRow}</div><div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;padding-left:36px">${howItem}${whyItem}</div>`
      : `<div style="display:flex;align-items:flex-end;justify-content:space-between;gap:10px;padding-left:36px">${kindItem}${howItem}</div><div style="padding-left:36px">${whyItem}</div>`;
    return K.card(`<div style="display:flex;flex-direction:column;gap:5px;width:100%">${top}${body}</div>`, W, 'auto', `data-t4-move="${m.id}"`, `display:flex;align-items:center;padding:${lv === 2 ? 4 : 6}px 12px;flex:1 1 auto;`);
  });
  const parts = [block(`${head('People, goods (things to buy and use), and ideas (news, songs, stories) move from place to place.', 17)}`, '', false, 'l2-card l2-cream'), `<div style="display:flex;flex-direction:column;gap:7px;flex:1 1 auto">${rows.join('')}</div>`];
  if (lv === 3) parts.push(block(`${head('Something in my home that came from far away, and how it came:', 17)}${field('What it is:', IW, 40)}${field('How it came:', IW, 40)}`, 'data-t2-record="1"'));
  const label = (p) => B.MOVES.map((m) => m.how).find((h) => h[0] === p)[1];
  const teacher = [
    { label: 'How to use the page', text: 'Read the top card: people move, goods (things people buy and use) move, and ideas (news, songs, stories) move. For each sentence, the children circle how it travels' + (lv >= 2 ? ', circle whether people, goods, or ideas move,' : '') + ' and ' + (lv < 3 ? 'check' : 'write') + ' why it moves. Talk about it: "Why can’t bananas grow here?" "How did the song get to us so fast?"' + (set.some((m) => m.id === 'letter') ? ' The news inside the letter is the idea that moves.' : '') },
    { label: 'Key', text: set.map((m, i) => `${i + 1}. ${lv >= 2 ? m.kind + '; ' : ''}${label(m.how[0])}; ${m.why}`).join('\n') + (lv === 3 ? '\nWhy (written): accept the reason in the child’s own words.\nSomething from far away: any true answer.' : '') },
  ];
  return { html: stack(parts, 8), meta: { moves: set.map((m) => m.id) }, teacher };
};

/* ================================================================ G3-841 a fair test of a model (3-5-ETS1-3) */
/** a row of check options (one right) */
const tickRow = (id, opts, right, extra = '') => `<div data-c3-item="${esc(id)}" data-c3-key="${esc(right)}" style="display:flex;flex-wrap:wrap;gap:6px 18px;${extra}">${opts.map((o) => tickOpt(o, o === right, 22, 15)).join('')}</div>`;
MODES.fairtest = (lv, rng, ctx) => {
  const m = byCopy(B.MODELS, ctx, lv);
  const fair = copyOrder(rng, ctx, take(rng, B.FAIR.filter((f) => f[1]), lv === 1 ? 2 : 1).concat(take(rng, B.FAIR.filter((f) => !f[1]), lv === 1 ? 2 : 1)), (f) => f[1]);
  const abc = 'abcd';
  const fairRows = fair.map(([s, ok], i) => `<div style="display:flex;align-items:center;gap:10px"><span class="t2-word" data-dk-box style="font-size:16px;font-weight:800;width:18px">${abc[i]}.</span>${read(s, IW - 236, 16)}<div data-c3-item="fair${i + 1}" data-c3-key="${ok ? 'fair' : 'not fair'}" style="display:flex;gap:14px;margin-left:auto">${tickOpt('fair', ok, 24, 15)}${tickOpt('not fair', !ok, 24, 15)}</div></div>`);
  const setup = `<div style="display:flex;align-items:center;gap:14px">${K.art(ART.testSetup(lv === 1 ? 240 : 200, lv === 1 ? 89 : 74, m.tests[0].d + ' cm'))}${read('In a fair test, the fan stays the same distance away and on the same speed. Only the house changes.', IW - (lv === 1 ? 260 : 220), 16)}</div>`;
  const parts = [block(setup, '', false, 'l2-card l2-cream'), block(`${numHead(1, 'Is it a fair test? Check one.', 17)}${fairRows.join('')}`)];
  // the class's data (levels 2-3); at level 3 one test moved the fan closer, so it is not fair
  let unfair = -1;
  const tests = m.tests.map((t) => ({ ...t }));
  if (lv === 3) { unfair = rng.int(1, 2); tests[unfair].d = tests[unfair].d - 20; }
  const cellS = 'font-size:15px;line-height:19px';
  const table = `<table class="t4-table" data-dk-box data-t4-data="1" style="width:${IW}px"><tr>${['Test', 'Distance', 'Speed', 'What they changed', 'What failed first'].map((h) => `<th class="t4-cell" style="${cellS};background:${T.tealSoft}">${h}</th>`).join('')}</tr>` +
    tests.map((t, i) => `<tr data-t4-test="${i + 1}" data-t4-d="${t.d}" data-t4-sp="${t.sp}" data-t4-fail="${esc(t.fail)}"><td class="t4-cell" style="${cellS};text-align:center">${i + 1}</td><td class="t4-cell" style="${cellS};text-align:center">${t.d} cm</td><td class="t4-cell" style="${cellS};text-align:center">${t.sp}</td><td class="t4-cell" style="${cellS}">${esc(t.change || '(first test)')}</td><td class="t4-cell" style="${cellS}">${esc(t.fail)}</td></tr>`).join('') + '</table>';
  const keyLines = fair.map(([s, ok], i) => `1${abc[i]}. ${ok ? 'fair' : 'not fair'}`);
  if (lv >= 2) {
    const q = (id, s, opts, right, keep) => { const o = keep ? opts.slice() : rng.shuffle(opts.slice()); keyLines.push(`${s} ${right}`); return `<div style="display:flex;flex-direction:column;gap:3px">${read(s, IW, 16)}${tickRow(id, o, right, 'padding-left:10px')}</div>`; };
    const qs = [];
    if (lv === 2) {
      qs.push(q('q1', 'What failed first in Test 1?', m.tests.map((t) => t.fail), m.tests[0].fail));
      qs.push(q('q2', `Which change fixed the first problem (${m.tests[0].fail})?`, [m.tests[1].change, m.tests[2].change, 'moved the fan farther away'], m.tests[1].change));
    } else {
      qs.push(q('q1', 'Which test was not fair?', ['Test 1', 'Test 2', 'Test 3'], 'Test ' + (unfair + 1), true));
      qs.push(q('q2', 'Why was it not fair?', ['The fan moved closer.', 'The fan speed changed.', 'The house changed.'], 'The fan moved closer.'));
    }
    parts.push(block(`${numHead(2, `Our class tested ${/^[aeiou]/.test(m.name) ? 'an' : 'a'} ${m.name}. Read the table.`, 17)}${table}${qs.join('')}`));
  }
  const own = (n) => `<table class="t4-table" data-dk-box data-t2-record="1" style="width:${IW}px"><tr>${['Test', 'Fan distance', 'Fan speed', 'What we changed', 'What failed first?'].map((h) => `<th class="t4-cell" style="${cellS};background:${T.tealSoft}">${h}</th>`).join('')}</tr>` +
    Array.from({ length: n }, (_, i) => `<tr><td class="t4-cell" style="${cellS};text-align:center;height:40px">${i + 1}</td><td class="t4-cell" style="${cellS}">______ cm</td><td class="t4-cell" style="${cellS}"></td><td class="t4-cell" style="${cellS};font-size:14px">${i === 0 ? '(first test)' : ''}</td><td class="t4-cell" style="${cellS};font-size:14px">roof · walls · slid · tipped · nothing</td></tr>`).join('') + '</table>';
  if (lv === 1) parts.push(block(`${numHead(2, 'Test your own model house. Keep the fan the same each time.', 17)}${own(3)}`, 'data-t2-record="1"'));
  if (lv === 1) parts.push(block(`${numHead(3, 'The one change we will try next, and why:', 17)}${K.writeRows(2, IW, 38, 4)}`, 'data-t2-record="1"', true));
  if (lv === 2) parts.push(block(`${numHead(3, 'Your own model house: what failed first, and the one change you will try next:', 17)}${K.writeRows(2, IW, 38, 4)}`, 'data-t2-record="1"', true));
  let redo = null;
  if (lv === 3) {
    redo = `Test it again with the fan at ${m.tests[0].d} cm, on speed ${m.tests[0].sp}.`;
    parts.push(block(`${numHead(3, 'One class test was not fair. What should the class do now? Write it.', 17)}${twoRows('redo', redo, IW, 40)}`, '', true));
  }
  const teacher = [
    { label: 'How to use the page', text: 'The class builds model houses (index cards, cups, or straws and tape) that should stand up to wind. To test a model, put a fan at a measured distance and speed, turn it on for ten seconds, and record the first part that fails (the failure point). A fair test changes only one thing at a time: the house. The fan, its distance, and its speed stay the same. After each test, choose one change that fixes the failure point, and test again.' },
    { label: 'Key', text: keyLines.join('\n') + (lv === 3 ? `\n(Test ${unfair + 1}: the fan was at ${tests[unfair].d} cm, not ${m.tests[0].d} cm.)\n3. ${redo} (Accept: test it again the same way as Test 1.)` : '\nOur own tests and our next change: any careful record (no wrong answer); the next change should fix the part that failed first.') },
  ];
  return { html: stack(parts, 8), meta: { model: m.id, fair: fair.map((f) => (f[1] ? 'fair' : 'not fair')) }, teacher };
};

/* ================================================================ G3-842 map and photos (D2.Geo.2.3-5) */
MODES.mapphoto = (lv, rng, ctx) => {
  const letters = rng.shuffle(['A', 'B', 'C', 'D']);
  const P = B.PHOTO_PLACES;
  const L = (p) => letters[P.indexOf(p)];
  let order = rng.shuffle(P.slice());
  // the letters never run A, B, C, D down the photos (the key would read off the page)
  for (let t = 0; t < 20 && order.map(L).join('') === 'ABCD'; t++) order = rng.shuffle(P.slice());
  const spots = P.map((p) => ({ letter: L(p), id: p.id, lon: p.lon, lat: p.lat, mountain: p.mountain, dx: p.dx, dy: p.dy }));
  const map = ART.worldWithSpots(lv === 1 ? 500 : 440, spots, { equator: true });
  const ks = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" data-lcs-prim="sk-art" data-t4-art="mapkey">${body}</svg>`;
  const mapKey = `<div style="display:flex;flex-direction:column;gap:6px">${head('Map key', 16)}<div style="display:flex;align-items:center;gap:6px">${K.art(ks(30, 16, '<path d="M2,15 L9,3 L16,15 Z M12,15 L20,1 L28,15 Z" fill="#B98D63" stroke="#3A3530" stroke-width="1"/>'))}${cap('mountains', 14)}</div><div style="display:flex;align-items:center;gap:6px">${K.art(ks(30, 10, '<line x1="1" y1="5" x2="29" y2="5" stroke="#F2784B" stroke-width="2" stroke-dasharray="6 4"/>'))}${cap('equator', 14)}</div><div style="display:flex;align-items:center;gap:6px">${K.art(ks(30, 16, '<rect x="1" y="1" width="28" height="14" fill="#CFE6F2" stroke="#3A3530" stroke-width="1"/>'))}${cap('ocean', 14)}</div></div>`;
  const parts = [block(`<div style="display:flex;align-items:center;justify-content:space-around;gap:10px">${K.art(map.svg)}${mapKey}</div>`, '', false, 'l2-card l2-cream')];
  const pw = 148, ph = lv === 1 ? 110 : 100, cw = Math.floor((W - 18) / 4);
  const keyLines = [];
  const photos = order.map((p, i) => {
    const clue = lv === 1 ? read(p.clue, cw - 14, 16) : '';
    const letterItem = `<div style="display:flex;align-items:center;gap:6px;margin-top:auto">${cap('Spot', 15)}${ansBox('s' + (i + 1), L(p), 38)}</div>`;
    keyLines.push(`Photo ${i + 1} (${p.name}): spot ${L(p)}${lv === 2 ? '; ' + p.reason : ''}`);
    return K.card(`${cap('Photo ' + (i + 1), 15)}${K.art(ART.placePhoto(p.photo, pw, ph))}${clue}${letterItem}`, cw, 'auto', `data-t4-photo="${p.id}"`, 'display:flex;flex-direction:column;align-items:center;gap:6px;padding:6px 5px;justify-content:flex-start;flex:1 1 auto');
  });
  parts.push(numHead(1, lv === 1 ? 'Read the clue. Find the spot on the map. Write its letter.' : 'Look at each photo and at the map. Which spot did the photo come from? Write its letter.', 16), `<div style="display:flex;justify-content:space-between;align-items:stretch;width:${W}px;flex:${lv === 1 ? '1 1 auto' : '0 0 auto'}">${photos.join('')}</div>`);
  if (lv === 2) {
    const cols = `display:grid;grid-template-columns:92px repeat(4, 1fr);align-items:center;gap:4px;width:${IW}px`;
    const hdr = `<div style="${cols}"><span></span>${B.REASONS.map((r) => `<span class="t2-word" data-dk-box style="font-size:15px;line-height:18px;text-align:center;font-weight:800">${esc(r)}</span>`).join('')}</div>`;
    const rows = order.map((p, i) => `<div data-c3-item="r${i + 1}" data-c3-key="${esc(p.reason)}" style="${cols}">${cap('Photo ' + (i + 1), 15)}${B.REASONS.map((r) => `<span class="c3-opt" data-dk-box data-c3-opt="${esc(r)}" data-c3-right="${r === p.reason ? 1 : 0}" style="justify-self:center">${A.tickBox(26)}</span>`).join('')}</div>`);
    parts.push(block(`${numHead(2, 'Why does each place look that way? Check the best reason. Use each reason once.', 16)}<div style="display:flex;flex-direction:column;justify-content:space-around;flex:1 1 auto;gap:4px">${hdr}${rows.join('')}</div>`, '', true));
  }
  if (lv === 3) {
    const pick = take(rng, order, 2);
    parts.push(block(`${numHead(2, 'Use the map to explain. Finish each sentence.', 16)}<div style="display:flex;flex-direction:column;justify-content:space-around;flex:1 1 auto;gap:6px">${pick.map((p) => `<div style="display:flex;flex-direction:column;gap:4px">${read(`Photo ${order.indexOf(p) + 1} shows ${p.look} because`, IW, 16)}${twoRows('w' + (order.indexOf(p) + 1), p.why, IW, 40)}</div>`).join('')}</div>`, '', true));
    pick.forEach((p) => keyLines.push(`Photo ${order.indexOf(p) + 1} because: ${p.why} (accept${p.accept ? ': ' + p.accept : ' the same idea in the child’s words'})`));
  }
  const teacher = [
    { label: 'How to use the page', text: 'Look at the map key with the class: the equator, the mountain sign, the oceans. Look at each photo: what is the land like? Is it wet or dry, hot or cold? Then use the map to find where the photo was taken' + (lv === 1 ? ' (the clue under the photo helps).' : ' (on the equator, high in the mountains, deep inside the land, or by the ocean).') + ' Talk about why: low places on the equator are hot and rainy; high places are cold; deserts like the Sahara lie in a dry belt north or south of the equator, deep inside the land, where rain almost never falls; at the coast, the ocean shapes the land.' },
    { label: 'Key', text: keyLines.join('\n') + `\nThe places: ${P.map((p) => `${L(p)} ${p.name}, ${p.where}`).join('; ')}.` },
  ];
  return { html: stack(parts, 8), meta: { places: order.map((p) => p.id) }, teacher };
};

module.exports = { MODES };
