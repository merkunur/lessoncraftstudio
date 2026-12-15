/**
 * curr-en-t4-k.js — the preschool and Kindergarten modes of the English C3 batch T4 (Daily Teaching System, 2026-12-15).
 * A preschool page (ages 3-5) is a K- id that a preschool theme week hands out: the child reads NOTHING alone (the
 * teacher reads every word), the pictures carry every option, the items are few and the spaces crayon-sized. Each mode
 * returns { html, meta, teacher } (teacher = the parts of the teacher's page).
 *
 *   K-768 memory       What Is Missing? Remember the Baking Pictures            P-ATL 8   p-theme-cooking-baking
 *   K-769 plan         My Plan for Center Time: Plan, Do, Review (record)       P-ATL 10  p-theme-school
 *   K-770 starter      What Could It Be? Turn a Shape Into a Picture (record)   P-ATL 12  p-theme-all-about-me
 *   K-771 journal      My Bean Journal: I Think, I See, I Found Out (record)    P-SCI 2   p-theme-plants-gardens
 *   K-772 countmark    Count and Mark: One Number for Each                      K.CC.B.4.a  k-counting-to-10
 *   K-773 trusted      What Makes a Grown-Up Trusted?                           NHES.3.2.1  k-healthy-and-safe
 *   K-774 listen       Whole-Body Listening at Story Time                       P-LC 1    p-theme-school
 *   K-775 listencolor  Listen and Color: Clothes                                P-LC 2    p-theme-clothes
 *   K-776 describe     Describe and Find: Zoo Animals (record)                  P-LC 3    p-theme-zoo
 */
'use strict';
const X = require('./curr-en-t4-kit.js');
const ART2 = require('./curr-en-t2-art.js');
const B = require('../../data/curr-en/t4.js');
const { K, A, T, W, IW, esc, vNo, picture, part, lead, picItem, picMulti, optItem, faceOpt, recTick, field, block, places, placed, copyOrder, ART,
  foldLine, slot, cap, picCap, kidOpt, recDraw, ansBox } = X;
const MODES = {};
const take = (rng, a, n) => rng.shuffle(a.slice()).slice(0, n);
const byCopy = (list, ctx, off = 0) => list[(vNo(ctx) - 1 + off) % list.length];
const stack = (rows, gap = 8) => `<div style="display:flex;flex-direction:column;gap:${gap}px;flex:1 1 auto;width:${W}px">${rows.join('')}</div>`;
const rowOf = (items, gap = 14, extra = '') => `<div style="display:flex;align-items:center;justify-content:space-around;gap:${gap}px;width:100%;${extra}">${items.join('')}</div>`;
const head = (s, size = 18) => K.head(s, '', `font-size:${size}px;line-height:${size + 4}px`);
const word = (p) => (B.BAKE.concat(B.CENTERS, B.CLOTHES, B.ZOO.map((z) => [z[0], z[1]])).find((x) => x[0] === p) || [p, p.split('/')[1].replace(/_/g, ' ')])[1];
const alikeIn = (groups) => (a, b) => groups.some((g) => g.includes(a) && g.includes(b));
/** n pictures of a pool, no two alike */
function pickApart(rng, pool, n, alike) {
  for (let t = 0; t < 600; t++) { const c = take(rng, pool, n); if (c.every((a, i) => c.every((b, j) => i === j || !alike(a, b)))) return c; }
  throw new Error('curr-en-t4: no set of ' + n + ' pictures apart');
}
const looks = (rng, n) => { const sk = rng.shuffle(ART.SKINS.slice()), hc = rng.shuffle(ART.HAIRS.slice()), tp = rng.shuffle(ART.TOPS.slice()); return Array.from({ length: n }, (_, i) => ({ skin: sk[i % sk.length], hairColor: hc[i % hc.length], hair: ['short', 'long', 'curly', 'short', 'long', 'bun'][(i + rng.int(0, 5)) % 6], top: tp[i % tp.length] })); };

/* ================================================================ K-768 what is missing (P-ATL 8) */
MODES.memory = (lv, rng) => {
  const n = lv === 1 ? 3 : 4, size = lv === 1 ? 122 : 108;
  const pics = pickApart(rng, B.BAKE.map((x) => x[0]), n + 2, alikeIn(B.BAKE_ALIKE));
  const row = pics.slice(0, n), extra = pics.slice(n);
  const gone = rng.int(0, n - 1), at = rng.int(0, 2);
  const opts = placed(row[gone], extra, at);
  const left = row.filter((_, i) => i !== gone);
  const parts = [block(`<div style="display:flex;align-items:center;gap:10px">${K.num(1)}${head('Look. Say each name. Remember the pictures!', 19)}</div>${rowOf(row.map((p) => picture(p, size)), 10, 'flex:1 1 auto')}`, 'data-t2-record="1" data-t4-remember="1"', true),
    foldLine()];
  const optSize = lv === 1 ? 112 : 96;
  if (lv === 1) {
    parts.push(block(`<div style="display:flex;align-items:center;gap:10px">${K.num(2)}${head('One picture is gone. Look at the empty box.', 18)}</div>${rowOf(row.map((p, i) => (i === gone ? slot(size - 22) : picture(p, size - 22))), 10)}`, 'data-t4-after="1"'));
  } else {
    parts.push(block(`<div style="display:flex;align-items:center;gap:10px">${K.num(2)}${head('One picture is gone. These are left.', 18)}</div>${rowOf(left.map((p) => picture(p, 88)), 10)}`, 'data-t4-after="1"'));
  }
  parts.push(block(`<div style="display:flex;align-items:center;gap:10px">${K.num(3)}${head('Which picture is gone? Circle it.', 18)}</div>${rowOf([picItem('gone', opts, at, optSize, 36)], 10, 'flex:1 1 auto')}`, '', true));
  let swap = null;
  if (lv === 3) {
    const i = rng.int(0, n - 1); let j = rng.int(0, n - 2); if (j >= i) j++;
    const now = row.slice(); [now[i], now[j]] = [now[j], now[i]];
    swap = [row[i], row[j]];
    // part 4 shows every picture again: a second fold keeps it folded back until part 3 is done (no answer on view)
    parts.push(foldLine(W, 'Fold here too. Keep part 4 folded back until you finish part 3.').replace('data-t4-fold="1"', 'data-t4-fold="2"'));
    parts.push(block(`<div style="display:flex;align-items:center;gap:10px">${K.num(4)}${head('Now all the pictures are back, but two changed places. Circle the two.', 17)}</div>${rowOf([picMulti('swap', now, swap, 84, 22)], 10)}`, 'data-t4-swapitem="1"'));
  }
  const teacher = [
    { label: 'How to use the page', text: 'Point to each picture in the top row and say its name with the children. Count slowly to five while they look ("Take a picture with your eyes!"). Then fold the top part under along the dashed line, or cover it with a sheet of paper. Ask: "Which picture is gone?" The children circle it in part 3.' + (lv === 3 ? ' Fold part 4 back along the second dashed line too: keep part 4 covered until every child has circled part 3. Then open it: all the pictures are back, but two have changed places, and the children circle the two that moved.' : '') + ' To check, unfold the page and compare.' },
    { label: 'Make it easier or harder', text: 'Easier: leave the top row open and play the game with real kitchen things on a tray (take one away while the children close their eyes). Harder: look for only three seconds, or play with five things.' },
    { label: 'Key', text: `Gone: ${word(row[gone])}.` + (swap ? `\nChanged places: ${word(swap[0])} and ${word(swap[1])}.` : '') },
  ];
  return { html: stack(parts, 8), meta: { pictures: row.map(word) }, teacher };
};

/* ================================================================ K-769 my plan: plan, do, review (P-ATL 10; record) */
/** "I changed my plan": a turning arrow (never a sad face: changing a plan is fine) */
const TURN = `<svg xmlns="http://www.w3.org/2000/svg" width="72" height="72" viewBox="0 0 72 72" data-lcs-prim="sk-art" data-t4-art="turn"><circle cx="36" cy="36" r="33" fill="#FFFFFF" stroke="#3A3530" stroke-width="3"/><path d="M20,46 C20,26 44,20 50,34" fill="none" stroke="#3A3530" stroke-width="4" stroke-linecap="round"/><path d="M42,34 L52,38 L55,27" fill="none" stroke="#3A3530" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
MODES.plan = (lv, rng, ctx) => {
  const centers = rng.shuffle(B.CENTERS.slice()).slice(0, 6);
  const big = lv === 1 ? 92 : 66;
  const pick = ([p, n], sz, fs) => `<span class="t2-pick" data-dk-box data-t2-record="1" style="padding:6px 8px;flex-direction:column;gap:2px">${picture(p, sz)}${cap(n, fs)}</span>`;
  const grid = (sz, fs) => (lv === 1 ? [centers.slice(0, 3), centers.slice(3)] : [centers]).map((r) => `<div style="display:flex;justify-content:space-around;gap:8px 4px;width:100%">${r.map((c) => pick(c, sz, fs)).join('')}</div>`).join('');
  const parts = [block(`<div style="display:flex;align-items:center;gap:10px">${K.num(1)}${head('PLAN: Where will you play? Circle it.', 19)}</div>${grid(big, 15)}`, 'data-t2-record="1"')];
  if (lv === 2) parts.push(block(`${head('Draw what you will do there.', 17)}${K.drawBox(IW, 120, '', 'data-t2-record="1"', 'flex:1 1 auto;')}`, 'data-t2-record="1"', true));
  if (lv === 3) parts.push(block(`${head('Draw what you will do there, and who will play with you.', 17)}<div style="display:flex;gap:14px;flex:1 1 auto">${['what I will do', 'who will play with me'].map((s) => K.drawBox(Math.floor((IW - 14) / 2), 96, s, 'data-t2-record="1"', 'flex:1 1 auto;')).join('')}</div>`, 'data-t2-record="1"', true));
  parts.push(block(`<div style="display:flex;align-items:center;gap:10px">${K.num(2)}${head('DO: Go and play!', 19)}${K.art(ART2.star(30))}</div>`, 'data-t2-record="1"', false, 'l2-card l2-cream'));
  const review = [];
  if (lv === 1) review.push(`${head('What did you do? Draw it.', 17)}${K.drawBox(IW, 170, '', 'data-t2-record="1"', 'flex:1 1 auto;')}`);
  else review.push(`${head('Did you do your plan? Circle one.', 17)}${rowOf([['good', 'Yes!'], ['mid', 'Some of it'], ['turn', 'I changed my plan']].map(([k, s]) => `<div style="display:flex;flex-direction:column;align-items:center;gap:3px"><span class="t2-pick" data-dk-box data-t2-record="1" style="padding:4px;border-radius:50%">${k === 'turn' ? TURN : A.smiley(k, 72)}</span>${cap(s, 15)}</div>`), 10)}`);
  if (lv === 3) review.push(`${head('Next time I will …  Draw it.', 17)}${K.drawBox(IW, 92, '', 'data-t2-record="1"', 'flex:1 1 auto;')}`);
  review.push(`<div style="display:flex;align-items:center;gap:12px">${K.art(ART2.bubble('…', 40))}${head('I told a friend what I did. Color the star.', 17)}${K.art(ART2.star(40))}</div>`);
  parts.push(block(`<div style="display:flex;align-items:center;gap:10px">${K.num(3)}${head('REVIEW: How did it go?', 19)}</div>${review.join('')}`, 'data-t2-record="1"', true));
  const teacher = [
    { label: 'How to use the page', text: 'Plan: before center time, name each center with the children. Each child circles the center they choose' + (lv >= 2 ? ' and draws what they will do there (blocks: "I will build a tall tower").' : '.') + (lv === 3 ? ' They also draw who they will play with.' : '') + ' Do: the children play. Review: after clean-up, each child ' + (lv === 1 ? 'draws what they did' : 'circles one of the three choices for their plan') + ' and tells a friend about it; then they color the star.' + (lv === 1 ? '' : ' The three choices: a happy face for yes, a middle face for some of it, or the turning arrow for "I changed my plan".') + ' Write each child’s words on the page.' },
    { label: 'No wrong answer', text: 'This page records the child’s own plan; every choice is right. Changing the plan is fine: ask "What made you change your plan?" Praise the child who starts on their own and keeps going when a task is hard.' },
  ];
  return { html: stack(parts, 8), meta: { centers: centers.map((c) => c[1]) }, teacher };
};

/* ================================================================ K-770 what could it be (P-ATL 12; record) */
MODES.starter = (lv, rng, ctx) => {
  const set = byCopy(B.STARTERS, ctx, lv - 1);
  const shapes = lv === 1 ? set.slice(0, 2) : lv === 2 ? set.slice(0, 4) : [set[0], set[0], set[1], set[2]];
  const n = shapes.length, cols = n === 2 ? 1 : 2;
  const bw = cols === 1 ? IW : Math.floor((IW - 14) / 2);
  const cell = (k, i) => `<div data-dk-box data-t2-record="1" style="width:${bw}px;display:flex;flex-direction:column;gap:6px;flex:1 1 auto">` +
    `<div class="c3-draw" data-dk-box data-c3-draw="1" data-t2-record="1" style="width:${bw}px;min-height:${cols === 1 ? 180 : 150}px;flex:1 1 auto;display:flex;align-items:center;justify-content:center">${ART.starter(k, cols === 1 ? 210 : 160, cols === 1 ? 210 : 160)}</div>` +
    `${field('It is', bw, 42)}</div>`;
  const rows = [];
  for (let i = 0; i < n; i += cols) rows.push(`<div style="display:flex;gap:14px;width:${IW}px;flex:1 1 auto">${shapes.slice(i, i + cols).map((k, j) => cell(k, i + j)).join('')}</div>`);
  const parts = [];
  parts.push(block(rows.join(''), 'data-t2-record="1"', true));
  const teacher = [
    { label: 'How to use the page', text: `Point to each shape and ask: "What could it be? Add to it and make it into something!" The children draw on and around each shape. Ask each child to tell you about it, and write the child’s own words on the line ("It is …").` + (lv === 3 ? ' In the first two boxes the shape is the same: ask for two different ideas ("What else could it be?").' : '') },
    { label: 'No wrong answer', text: 'Every picture is right, and no two children need the same idea. Praise new ideas, not neat drawing. If a child is stuck, turn the page around: "Does it look like something now?"' },
    { label: 'Ideas children have had (do not show them first)', text: [...new Set(shapes)].map((k) => `${k === 'halfcircle' ? 'half circle' : k}: ${B.STARTER_IDEAS[k]}`).join('\n'), small: true },
  ];
  return { html: stack(parts, 8), meta: { starters: shapes }, teacher };
};

/* ================================================================ K-771 my bean journal (P-SCI 2; record) */
MODES.journal = (lv, rng, ctx) => {
  const sec = (n, word, sci, inner, grow = true) => block(`<div style="display:flex;align-items:center;gap:10px">${K.num(n)}${head(word, 20)}${K.small('(' + sci + ')', '', 'font-size:15px;font-weight:800')}</div>${inner}`, 'data-t2-record="1"', grow);
  const choice = (pic, s) => `<span class="t2-pick" data-dk-box data-t2-record="1" style="padding:4px 10px;flex-direction:column;gap:2px">${K.art(pic)}${cap(s, 15)}</span>`;
  const parts = [];
  if (lv < 3) {
    parts.push(block(`<div style="display:flex;align-items:center;gap:14px">${K.art(ART.bean('seed', 70))}${head('Our bean test: we put a bean in soil and give it water and sun.', 17)}${picture('spring/watering_can', 66)}${picture('weather/sun', 66)}</div>`, 'data-t2-record="1"', false, 'l2-card l2-cream'));
    parts.push(sec(1, 'I think …', 'I predict', `${rowOf([choice(ART.bean('sprout', 82), 'It will grow.'), choice(ART.bean('buried', 82), 'It will not grow.')], 30)}${field('I think', IW, 42)}`, false));
    if (lv === 1) parts.push(sec(2, 'I see …', 'I observe', `${K.drawBox(IW, 120, 'Day ___', 'data-t2-record="1"', 'flex:1 1 auto;')}`));
    else parts.push(sec(2, 'I see …', 'I observe', `<div style="display:flex;gap:10px;flex:1 1 auto">${['Day 1', 'Day 5', 'Day 10'].map((d) => K.drawBox(Math.floor((IW - 20) / 3), 110, d, 'data-t2-record="1"', 'flex:1 1 auto;')).join('')}</div>`));
    parts.push(sec(3, 'I found out …', 'what we learned', `${K.drawBox(IW, 100, '', 'data-t2-record="1"', 'flex:1 1 auto;')}${field('I found out', IW, 42)}`));
  } else {
    const beanRow = (lab, crossed) => `<div style="display:flex;align-items:center;gap:6px">${K.art(ART.bean('seed', 56))}${K.art(ART.drop(34, crossed))}${cap(lab, 15)}</div>`;
    parts.push(block(`${head('Our bean test: two beans in soil, in the sun. Bean A gets water. Bean B gets no water.', 17)}<div style="display:flex;justify-content:space-around">${beanRow('Bean A: water', false)}${beanRow('Bean B: no water', true)}</div>`, 'data-t2-record="1"', false, 'l2-card l2-cream'));
    parts.push(sec(1, 'I think …', 'I predict', `${rowOf([choice(`${ART.bean('sprout', 64)}`, 'Bean A will grow.'), choice(ART.bean('sprout', 64), 'Bean B will grow.'), choice(`<div style="display:flex">${ART.bean('sprout', 54)}${ART.bean('sprout', 54)}</div>`, 'Both will grow.'), choice(`<div style="display:flex">${ART.bean('buried', 54)}${ART.bean('buried', 54)}</div>`, 'Neither will grow.')], 8)}`, false));
    const cell = (d) => K.drawBox(Math.floor((IW - 110) / 3), 86, d, 'data-t2-record="1"', 'flex:1 1 auto;');
    parts.push(sec(2, 'I see …', 'I observe', ['A', 'B'].map((b) => `<div style="display:flex;align-items:stretch;gap:8px;flex:1 1 auto"><div style="width:78px;display:flex;align-items:center">${cap('Bean ' + b, 16)}</div>${['Day 1', 'Day 5', 'Day 10'].map(cell).join('')}</div>`).join('')));
    parts.push(sec(3, 'I found out …', 'what we learned', `${field('I found out', IW, 42)}${field('because', IW, 42)}`, false));
  }
  const teacher = [
    { label: 'How to use the page', text: (lv < 3 ? 'Plant one dry bean in a clear cup of soil with the children, against the side of the cup, so the children can see the root before the sprout comes up; water it and put it in the sun.' : 'Plant two dry beans in two clear cups of soil, each against the side of its cup, so the children can see the root before the sprout comes up, and put both in the sun. Water bean A every day; give bean B no water. Change only the water.') + ' Before you start, ask "What do you think will happen? That is your prediction: you predict." The children circle their choice, and you write their words. On day 1, day 5, and day 10 (or every few days), look closely with a magnifying glass and say: "Now we observe: what do you see?" The children draw it. At the end, ask "What did you find out?"' },
    { label: 'Words to use aloud', text: 'predict (say what you think will happen), observe (look closely and tell what you see), seed, root, sprout, soil, grow. Use the words often; the children need not say them yet.' },
    { label: 'No wrong answer', text: 'A prediction is never wrong: it is a guess we check. If a child’s prediction does not happen, say "Interesting! You found out something new."' + (lv === 3 ? ' Bean B usually does not sprout; bean A does.' : ' A bean in soil that gets water usually sprouts in about a week.') },
  ];
  return { html: stack(parts, 8), meta: { test: lv === 3 ? 'water / no water' : 'one bean' }, teacher };
};

/* ================================================================ K-772 count and mark (K.CC.B.4.a) */
MODES.countmark = (lv, rng, ctx) => {
  const G = lv === 3 ? 2 : 3;
  const [lo, hi] = lv === 1 ? [3, 5] : lv === 2 ? [5, 8] : [6, 10];
  let ns; for (let t = 0; t < 200; t++) { ns = Array.from({ length: G }, () => rng.int(lo, hi)); if (new Set(ns).size === G) break; }
  const things = take(rng, B.COUNT, G);
  const size = lv === 1 ? 72 : lv === 2 ? 56 : 52, box = lv === 1 ? 40 : 36;
  const unit = (p, i) => `<div style="display:flex;flex-direction:column;align-items:center;gap:3px;flex-shrink:0">${picture(p, size, `data-t4-thing="${i}"`)}<div class="c3-box" data-dk-box data-t4-tag="${i}" style="width:${box}px;height:${box}px"></div></div>`;
  const groups = things.map((th, g) => {
    const n = ns[g];
    let art;
    if (lv === 1) art = `<div style="display:flex;gap:12px;align-items:flex-start">${Array.from({ length: n }, (_, i) => unit(th[0], i)).join('')}</div>`;
    else if (lv === 2) { const a = Math.ceil(n / 2); art = `<div style="display:flex;flex-direction:column;gap:8px">${[Array.from({ length: a }, (_, i) => unit(th[0], i)), Array.from({ length: n - a }, (_, i) => unit(th[0], a + i))].map((r, k) => `<div style="display:flex;gap:10px;padding-left:${k ? 30 : 0}px">${r.join('')}</div>`).join('')}</div>`; }
    else {
      // scattered: n cells of a 5 x 3 grid, each nudged a little (never on its neighbour)
      const cw = 92, ch = 100, cells = take(rng, Array.from({ length: 15 }, (_, i) => i), n);
      art = `<div data-dk-box style="position:relative;width:${cw * 5}px;height:${ch * 3}px">${cells.map((c, i) => { const x = (c % 5) * cw + rng.int(0, cw - size - 6), y = Math.floor(c / 5) * ch + rng.int(0, ch - size - box - 10); return `<div style="position:absolute;left:${x}px;top:${y}px">${unit(th[0], i)}</div>`; }).join('')}</div>`;
    }
    const how = `<div style="display:flex;flex-direction:column;align-items:center;gap:4px;margin-left:auto;flex-shrink:0">${cap('How many?', 16)}${ansBox('n' + (g + 1), String(n), 52)}</div>`;
    return K.card(`<div style="display:flex;align-items:center;gap:14px;width:100%" data-t4-group="${g + 1}" data-t4-count="${n}">${K.num(g + 1)}${art}${how}</div>`, W, 'auto', '', 'display:flex;align-items:center;padding:8px 14px;flex:1 1 auto;');
  });
  const parts = [`<div style="display:flex;flex-direction:column;gap:8px;flex:1 1 auto">${groups.join('')}</div>`];
  const teacher = [
    { label: 'How to use the page', text: 'Model the first group: touch one picture, say "one," and write 1 in its box; touch the next, say "two," and write 2. Every picture gets one number, and every number goes with one picture: none is skipped and none is counted twice. Point out that the last number tells how many: circle it, and write it in the "How many?" box.' + (lv === 3 ? ' The pictures are scattered: show the children how writing a number in each box helps them see which ones they have already counted.' : '') },
    { label: 'Key', text: things.map((th, g) => `${g + 1}. ${ns[g]} ${ns[g] === 1 ? th[1] : th[2]} (boxes 1 to ${ns[g]}, in any order)`).join('\n') },
  ];
  return { html: stack(parts, 8), meta: { counts: ns.map(String) }, teacher };
};

/* ================================================================ K-773 what makes a grown-up trusted (NHES.3.2.1) */
MODES.trusted = (lv, rng, ctx) => {
  const yes = B.TRUSTED.filter((x) => x[1]), no = B.TRUSTED.filter((x) => !x[1] && (lv === 3 || !x[2]));
  const [ny, nn] = lv === 1 ? [2, 2] : lv === 2 ? [4, 2] : [3, 2];
  let pick = take(rng, yes, ny).concat(lv === 3 ? [no.find((x) => x[2])].concat(take(rng, no.filter((x) => !x[2]), nn - 1)) : take(rng, no, nn));
  pick = copyOrder(rng, ctx, pick, (x) => x[1]);
  const cap1 = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const fs = lv === 1 ? 20 : 18;
  const rows = pick.map(([s, ok], i) => K.card(`<div style="display:flex;align-items:center;gap:12px;width:100%">${K.num(i + 1)}<span class="t2-read" data-dk-box data-t2-line="${i + 1}" style="width:${IW - 190}px;font-size:${fs}px;line-height:${fs + 6}px">${esc(cap1(s))}</span>` +
    `<div data-c3-item="t${i + 1}" data-c3-key="${ok ? 'good' : 'not'}" style="display:flex;gap:16px;margin-left:auto">${faceOpt('good', ok, lv === 1 ? 50 : lv === 2 ? 44 : 40)}${faceOpt('not', !ok, lv === 1 ? 50 : lv === 2 ? 44 : 40)}</div></div>`, W, 'auto', '', `display:flex;align-items:center;padding:${lv === 1 ? 8 : lv === 2 ? 4 : 2}px 14px;flex:1 1 auto;`));
  const legend = `<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">${head('Does a trusted grown-up do this?', 18)}${K.art(A.smiley('good', 30))}${cap('yes', 15)}${K.art(A.smiley('not', 30))}${cap('no', 15)}</div>`;
  const parts = [block(legend, '', false, 'l2-card l2-cream'), `<div style="display:flex;flex-direction:column;gap:6px;flex:1 1 auto">${rows.join('')}</div>`];
  let doIt = null;
  if (lv === 3) {
    doIt = byCopy(B.TRUSTED_DO, ctx);
    const at = rng.int(0, 2);
    parts.push(block(`<div style="display:flex;align-items:flex-start;gap:10px">${K.num(pick.length + 1)}<span class="t2-read" data-dk-box data-t2-line="1" style="width:${IW - 50}px;font-size:17px;line-height:23px">${esc(doIt[0])}</span></div>${optItem('do', placed(doIt[1], doIt[2], at), at, 420, 17, 'padding-left:38px')}`));
  }
  parts.push(block(`${head('Draw one of your trusted grown-ups.', 17)}${K.drawBox(IW, lv === 3 ? 90 : 130, '', 'data-t2-record="1"', 'flex:1 1 auto;')}${field('This is', IW, lv === 3 ? 40 : 42)}`, 'data-t2-record="1"', true));
  const teacher = [
    { label: 'Read aloud', text: 'A trusted grown-up is a grown-up who keeps you safe and helps you, like a parent or the grown-up who takes care of you at home, a grandparent, a teacher, or the school nurse. Read each line and ask: "Does a trusted grown-up do this?" The children circle the smiling face for yes and the frowning face for no.' + (lv === 3 ? ' Then read the question in the box and the three answers; the children check one.' : '') + ' Last, each child draws one of their own trusted grown-ups, and you write who it is.' },
    { label: 'Say it kindly', text: 'Surprises, like a birthday present, are fun to keep for a little while. A secret that makes you feel worried or uncomfortable is never one to keep: tell a trusted grown-up. ' + (lv === 3 ? 'No grown-up should ask you to keep a secret about touching; you can always tell. ' : '') + 'If one grown-up does not listen, keep telling until a trusted grown-up helps. Keep the talk calm; follow your school’s policy if a child tells you something that worries you.' },
    { label: 'Key', text: pick.map(([s, ok], i) => `${i + 1}. ${cap1(s)} ${ok ? 'yes (smile)' : 'no (frown)'}`).join('\n') + (doIt ? `\n${pick.length + 1}. ${doIt[1]}` : '') + '\nDrawing: any trusted grown-up the child names.' },
  ];
  return { html: stack(parts, 7), meta: { lines: pick.map((x) => x[0].split(' ').slice(0, 3).join(' ')) }, teacher };
};

/* ================================================================ K-774 whole-body listening (P-LC 1) */
const POSES_NOT = { 1: ['talk', 'turned'], 2: ['talk', 'turned', 'wave'], 3: ['talk', 'turned', 'wave', 'toy'] };
MODES.listen = (lv, rng, ctx) => {
  const n = lv === 1 ? 4 : 6, nl = lv === 1 ? 2 : rng.int(2, 4);
  const notPool = POSES_NOT[lv];
  let poses = Array.from({ length: nl }, () => 'listen').concat(Array.from({ length: n - nl }, (_, i) => notPool[(i + rng.int(0, notPool.length - 1)) % notPool.length]));
  if (lv === 3 && !poses.includes('toy')) poses[poses.length - 1] = 'toy';
  poses = copyOrder(rng, ctx, poses, (p) => p === 'listen');
  const L = looks(rng, n);
  const kw = lv === 1 ? 168 : 140;
  const kids = poses.map((p, i) => kidOpt('child ' + (i + 1), p, L[i], p === 'listen', kw));
  const half = lv === 1 ? 2 : 3;
  const rows = [kids.slice(0, half), kids.slice(half)];
  const scene = `<div style="display:flex;align-items:center;gap:10px;width:100%;flex:1 1 auto">${K.art(ART.readingTeacher(140, 233))}` +
    `<div data-c3-item="listening" data-c3-multi="1" data-c3-key="${poses.map((p) => (p === 'listen' ? 1 : 0)).join('')}" style="display:flex;flex-direction:column;gap:8px;flex:1 1 auto">${rows.map((r) => `<div style="display:flex;justify-content:space-around;gap:6px">${r.join('')}</div>`).join('')}</div></div>`;
  const body = [['body parts/eye', 'eyes look'], ['body parts/ear', 'ears listen'], ['body parts/lip', 'mouth quiet'], ['body parts/hand', 'hands still'], ['body parts/foot', 'feet still']];
  const strip = (lab, sz) => block(`${head(lab, 18)}${rowOf(body.map(([p, s]) => picCap(p, sz, s, 15)), 6)}`, 'data-t2-record="1"', false, 'l2-card l2-cream');
  const parts = [strip('Whole-body listening: we listen with our whole body.', lv === 1 ? 72 : 64),
    block(`<div style="display:flex;align-items:center;gap:10px">${K.num(1)}${head('Story time! Circle each child who is listening.', 19)}</div>${scene}`, '', true)];
  if (lv >= 2) parts.push(block(`<div style="display:flex;align-items:center;gap:10px">${K.num(2)}${head(lv === 2 ? 'After our story: color a star if you listened with your whole body.' : 'Pick a child who is not listening. Tell your teacher how to listen. Then color a star for each part you used.', 17)}</div>${rowOf(Array.from({ length: lv === 2 ? 1 : 5 }, () => K.art(ART2.star(lv === 2 ? 52 : 40))), 6)}`, 'data-t2-record="1"'));
  const what = { talk: 'is talking to a friend', turned: 'has turned away', wave: 'is waving his or her arms and looking away', toy: 'is playing with a toy car' };
  const teacher = [
    { label: 'How to use the page', text: 'Before a read-aloud, name each part of whole-body listening and act it out together: eyes look at the speaker, ears listen, mouth is quiet, hands and feet are still. Then look at the picture: the teacher is reading a story. Ask: "Who is listening? How do you know?" The children circle every child who is listening.' + (lv === 3 ? ' Ask about one child who is not listening: "What can this child do to listen?"' : '') },
    { label: 'A guide, not a test', text: 'This is a guide, not a test of each child: some children listen best while holding a fidget or looking away. Never use the page to single out a child.', small: true },
    { label: 'Key', text: poses.map((p, i) => `Child ${i + 1} (${i < half ? 'top row' : 'bottom row'}, ${(i % half) + 1} from the left): ${p === 'listen' ? 'listening (circle)' : 'not listening: ' + what[p]}`).join('\n') },
  ];
  return { html: stack(parts, 8), meta: { listening: [String(nl) + ' of ' + n] }, teacher };
};

/* ================================================================ K-775 listen and color (P-LC 2) */
const cap1 = (s) => s.charAt(0).toUpperCase() + s.slice(1);
MODES.listencolor = (lv, rng, ctx) => {
  const nPics = lv === 1 ? 5 : 6, pairs = lv === 1 ? 0 : lv === 2 ? 1 : 2;
  const pics = pickApart(rng, B.CLOTHES.map((x) => x[0]), nPics - pairs, alikeIn(B.CLOTHES_ALIKE));
  // targets: { id (what the teacher names), pic, size }
  let targets = [];
  pics.forEach((p, i) => { if (i < pairs) targets.push({ id: 'big ' + word(p), pic: p, big: true }, { id: 'small ' + word(p), pic: p, big: false }); else targets.push({ id: word(p), pic: p }); });
  const colors = rng.shuffle(B.COLORS.slice());
  let c = 0;
  const color = (t) => ({ t, act: colors[c++ % colors.length], kind: 'color' });
  const mark = (t, m) => ({ t, act: m[1], verb: m[0], kind: 'mark' });
  // the directions (each a list of steps), every target at most once; one picture is left for nothing
  const pool = rng.shuffle(targets.slice());
  const pairTs = targets.filter((t) => t.big !== undefined);
  let dirs = [];
  if (lv === 1) dirs = pool.filter((t) => t.big === undefined).slice(0, 4).map((t) => [color(t)]);
  else if (lv === 2) {
    const big = pairTs.find((t) => t.big), small = pairTs.find((t) => !t.big);
    const rest = rng.shuffle(targets.filter((t) => t.big === undefined));
    dirs = [rng.int(0, 1) ? [color(big), color(small)] : [color(small), color(big)], [color(rest[0]), mark(rest[1], B.MARKS[0])], [mark(rest[2], B.MARKS[1]), color(rest[3])]];
  } else {
    const ms = rng.shuffle(B.MARKS.slice());
    const [p1, p2] = [pairTs.slice(0, 2), pairTs.slice(2, 4)];
    const rest = rng.shuffle(targets.filter((t) => t.big === undefined));
    dirs = [[color(p1[1]), mark(rest[0], ms[0]), color(p1[0])], [mark(p2[0], ms[1]), color(rest[1]), mark(p2[1], ms[2])]];
    dirs = rng.shuffle(dirs);
  }
  dirs = rng.shuffle(dirs);
  const said = (s) => (s.kind === 'color' ? `color the ${s.t.id} ${s.act}` : `${s.verb.charAt(0).toLowerCase() + s.verb.slice(1)} the ${s.t.id}`);
  const sentence = (d) => cap1(d.length === 1 ? said(d[0]) : d.length === 2 ? `${said(d[0])}, then ${said(d[1])}` : `${said(d[0])}, ${said(d[1])}, then ${said(d[2])}`) + '.';
  const keyOf = new Map(); dirs.forEach((d) => d.forEach((s) => keyOf.set(s.t.id, s.act)));
  // the pictures, in a mixed order (a pair never side by side in the same order on every page)
  const order = rng.shuffle(targets.slice());
  const S = lv === 1 ? 170 : 160, SM = Math.round(S * 0.56);
  const cell = (t) => {
    const sz = t.big === false ? SM : S;
    const inner = `<div style="width:${S + 24}px;height:${S + 24}px;display:flex;align-items:${t.big === false ? 'flex-end' : 'center'};justify-content:center">${picture(t.pic, sz)}</div>`;
    return keyOf.has(t.id) ? `<div data-c3-item="${esc(t.id)}" data-c3-key="${esc(keyOf.get(t.id))}" data-dk-box style="padding:4px">${inner}</div>` : `<div data-dk-box data-t4-unused="1" style="padding:4px">${inner}</div>`;
  };
  const perRow = order.length <= 5 ? 3 : 3;
  const grid = []; for (let i = 0; i < order.length; i += perRow) grid.push(rowOf(order.slice(i, i + perRow).map(cell), 10, 'flex:1 1 auto'));
  const swatches = `<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">${head('Our crayons:', 17)}${B.COLORS.map((cn) => `<div style="display:flex;align-items:center;gap:4px"><span data-dk-box style="display:inline-block;width:26px;height:26px;border-radius:50%;border:2px solid ${T.ink};background:${{ red: '#D9534F', blue: '#4A7BD0', yellow: '#F4C542', green: '#6BB36B', orange: '#F39C40', purple: '#8E6CC5' }[cn]}"></span>${cap(cn, 15)}</div>`).join('')}</div>`;
  const parts = [block(swatches, 'data-t2-record="1"', false, 'l2-card l2-cream'),
    block(`<div style="display:flex;align-items:center;gap:10px">${K.num(1)}${head('Listen to your teacher. Do just what you hear.', 19)}</div>${grid.join('')}`, '', true),
    block(`<div style="display:flex;align-items:center;gap:10px">${K.num(2)}${head('Color a star for each time you listened and did it all.', 17)}</div>${rowOf(dirs.map(() => K.art(ART2.star(44))), 10)}`, 'data-t2-record="1"')];
  const teacher = [
    { label: 'How to use the page', text: 'Name the crayon colors and the clothes with the children first' + (pairs ? ', and point to the big and the small one of the same thing' : '') + '. Then read each direction ONE time, slowly, and wait while the children do it. Do not show them; let them listen. After each direction, the children color a star.' + (lv === 3 ? ' Teach the marks first: a line under, a circle around, an X on.' : '') },
    { label: 'Read aloud, one at a time', text: dirs.map((d, i) => `${i + 1}. ${sentence(d)}`).join('\n'), read: true },
    { label: 'Key', text: [...keyOf.entries()].map(([t, a]) => `${t}: ${a}`).join('\n') + (targets.length > keyOf.size ? `\nNot used: ${targets.filter((t) => !keyOf.has(t.id)).map((t) => t.id).join(', ')}` : '') },
  ];
  return { html: stack(parts, 8), meta: { directions: dirs.map((d) => d.length + ' steps'), clothes: targets.map((t) => t.id) }, teacher, said: dirs.map(sentence) };
};

/* ================================================================ K-776 describe and find (P-LC 3; record) */
MODES.describe = (lv, rng, ctx) => {
  const n = lv === 1 ? 4 : lv === 2 ? 6 : 8;
  let set;
  for (let t = 0; t < 600; t++) {
    const c = lv === 1 ? rng.shuffle(take(rng, B.ZOO.filter((z) => z[3] === 'big'), 2).concat(take(rng, B.ZOO.filter((z) => z[3] === 'small'), 2))) : take(rng, B.ZOO, n);
    const groups = c.map((z) => z[2]).filter(Boolean);
    const dup = groups.length - new Set(groups).size;
    // level 1: no look-alikes; level 2: one pair; level 3: at least three look-alikes (a detail is needed)
    if ((lv === 1 && dup === 0) || (lv === 2 && dup === 1) || (lv === 3 && dup >= 2)) { set = c; break; }
  }
  const sz = lv === 1 ? 170 : lv === 2 ? 148 : 124;
  // level 1: a small animal is drawn smaller, standing on the same ground line as a big one (size is a clue there)
  const pic = ([p, , , size]) => (lv === 1 ? `<div style="width:${sz}px;height:${sz}px;display:flex;align-items:flex-end;justify-content:center">${picture(p, size === 'small' ? Math.round(sz * 0.6) : sz)}</div>` : picture(p, sz));
  const cells = set.map((z) => `<span class="t2-pick" data-dk-box data-t2-record="1" style="padding:6px;flex-direction:column;gap:2px">${pic(z)}${cap(z[1], 15)}</span>`);
  const perRow = n === 4 ? 2 : n === 6 ? 3 : 4;
  const grid = []; for (let i = 0; i < n; i += perRow) grid.push(rowOf(cells.slice(i, i + perRow), 8, 'flex:1 1 auto'));
  const helps = [['color', 'Color'], ['size', 'Big or small?'], ['body', 'Body parts'], ['move', 'How it moves']].slice(0, lv === 1 ? 2 : 4);
  const parts = [block(`${head('Say it to help your friend find it:', 18)}${rowOf(helps.map(([k, s]) => `<div style="display:flex;align-items:center;gap:6px">${K.art(ART.describeIcon(k, 44))}${cap(s, 16)}</div>`), 8)}`, 'data-t2-record="1"', false, 'l2-card l2-cream'),
    block(`<div style="display:flex;align-items:center;gap:10px">${K.num(1)}${head('Listen to your friend. Circle the animal your friend tells about.', 18)}</div>${grid.join('')}`, 'data-t2-record="1"', true),
    block(`<div style="display:flex;align-items:center;gap:10px">${K.num(2)}${head('Color a star each time your friend finds your animal.', 17)}</div>${rowOf(Array.from({ length: 3 }, (_, i) => `<div style="display:flex;align-items:center;gap:6px">${cap('Round ' + (i + 1), 15)}${K.art(ART2.star(44))}</div>`), 10)}`, 'data-t2-record="1"')];
  // level 3: the example names a look-alike animal that IS on this page (the panda when it is there)
  const alike = set.find((z) => z[1] === 'panda') || set.find((z) => z[2] && set.filter((y) => y[2] === z[2]).length > 1) || set[0];
  const teacher = [
    { label: 'How to play', text: 'Partners sit back to back, each with this page. The describer picks one animal on their own page and whispers it to you (keep it secret!). Then the describer tells about it: its color, ' + (lv === 1 ? 'and if it is big or small.' : 'big or small, its body parts (a long neck, stripes, a trunk), and how it moves.') + ' The partner circles the animal they think it is. If the partner picks the wrong one, the describer adds a detail: "It has spots, not stripes." Then switch.' },
    { label: 'No wrong answer', text: 'This page is for talking: there is nothing to mark right or wrong. Listen for children who add a detail when their partner is unsure' + (lv === 3 ? ` (the look-alike animals on this page need more than a color: "${alike[4]}" for the ${alike[1]}).` : '.') },
    { label: 'Model it first', text: `"My animal is gray. It is very big. It has big ears and a long trunk. It walks slowly." (${set.some((z) => z[1] === 'elephant') ? 'the elephant on this page' : 'an elephant'})`, small: true },
  ];
  return { html: stack(parts, 8), meta: { animals: set.map((z) => z[1]) }, teacher };
};

module.exports = { MODES, word };
