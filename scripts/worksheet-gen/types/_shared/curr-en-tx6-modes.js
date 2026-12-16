/**
 * curr-en-tx6-modes.js — the 22 pre-K modes of the English Texas batch TX6 (Daily Teaching System, 2026-12-15; factory
 * curr-en-tx6.js). Each mode returns { html, meta, teacher } (teacher = the parts of the teacher's page). The teacher
 * reads every word on the page; the child circles, draws a line, colors, draws, says, or writes a letter, a number or
 * its own name.
 *
 *   K-870 keeptrying  I Keep Trying                          PK4.I.A.4                       p-theme-construction
 *   K-871 bins        Where Does It Live? Clean-Up Time      PK4.I.B.1.b                     p-theme-school
 *   K-872 feelings    One Moment, Two Feelings               PK4.I.B.2.a, PK4.I.D.1          p-theme-feelings
 *   K-873 onetoy      Two Friends, One Toy                   PK4.I.C.5                       p-theme-friendship-valentines
 *   K-874 voices      Inside Voice, Outside Voice            PK4.II.B.4                      p-theme-school
 *   K-875 sayit       Say It Right                           PK4.II.E.2                      p-theme-pets
 *   K-876 samediff    Same or Different? Listen to the Words PK4.III.B.2                     p-theme-farm
 *   K-877 compound    Two Words Make One                     PK4.III.B.3                     p-theme-plants-gardens
 *   K-878 sounds      Push the Sounds                        PK4.III.B.9                     p-theme-beach-summer
 *   K-879 writeway    Write It My Way                        PK4.IV.A.1, A.2, C.4, C.5       p-theme-post-office
 *   K-880 classnote   Our Class Thank-You Note               PK4.IV.B.1, B.2                 p-theme-thanksgiving
 *   K-881 celebrate   Share and Celebrate                    PK4.IV.B.3, PK4.VIII.A.3        p-theme-spring-babies-birds
 *   K-882 myname      My Name                                PK4.IV.C.1, C.2                 p-theme-all-about-me
 *   K-883 labelit     Label It: First Sounds                 PK4.IV.C.3                      p-theme-space
 *   K-884 count30     Count to 30                            PK4.V.A.1                       p-theme-winter
 *   K-885 holdsmore   Which Holds More?                      PK4.V.D.2                       p-theme-beach-summer
 *   K-886 myday       My Day                                 PK4.V.D.4, PK4.VII.A.3          p-theme-family
 *   K-887 likeme      Like Me, Different From Me             PK4.VII.A.1                     p-theme-all-about-me
 *   K-888 bakery      Our Pretend Bakery                     PK4.VII.B.2, PK4.VIII.C.1       p-theme-cooking-baking
 *   K-889 tablet      Our Tablet Time                        PK4.X.A.1, A.2, A.5             p-theme-space
 *   K-890 foundout    We Found Out                           PK4.X.A.3, A.4                  p-theme-ocean
 *   K-891 flags       Our Two Flags (texasOnly)              PK4.VII.D.1                     p-theme-school
 */
'use strict';
const X = require('./curr-en-t4-kit.js');
const ART = require('./curr-en-tx6-art.js');
const ART2 = require('./curr-en-t2-art.js');
const B = require('../../data/curr-en/tx6.js');
const { K, A, T, W, IW, esc, vNo, picture, block, field, placed, places, copyOrder, cap } = X;

const CSS = `
.x6-say{font-family:'Nunito',sans-serif;font-weight:800;font-size:19px;line-height:24px;color:${T.ink};white-space:normal;text-align:center;display:block}
.x6-dot{box-sizing:border-box;display:inline-block;width:18px;height:18px;border-radius:50%;background:${T.ink};flex-shrink:0}
.x6-mark{font-family:'Baloo 2',cursive;font-weight:800;color:${T.ink};line-height:1;display:block;text-align:center}
.x6-letter{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;border:2.5px solid ${T.ink};border-radius:50%;background:#FFFFFF;font-family:'Nunito',sans-serif;font-weight:800;color:${T.ink};flex-shrink:0}
.x6-model{font-family:'Nunito',sans-serif;font-weight:800;color:${T.ink};white-space:nowrap}
`;
const MODES = {};
const take = (rng, a, n) => rng.shuffle(a.slice()).slice(0, n);
const byCopy = (list, ctx, off = 0) => list[(vNo(ctx) - 1 + off) % list.length];
const stack = (rows, gap = 8) => `<div style="display:flex;flex-direction:column;gap:${gap}px;flex:1 1 auto;width:${W}px">${rows.join('')}</div>`;
const rowOf = (items, gap = 12, extra = '') => `<div style="display:flex;align-items:center;justify-content:space-around;gap:${gap}px;width:100%;${extra}">${items.join('')}</div>`;
const head = (s, size = 18) => K.head(s, '', `font-size:${size}px;line-height:${size + 4}px`);
/** a numbered heading of a part */
const hd = (n, s, size = 18) => `<div style="display:flex;align-items:center;gap:10px">${n ? K.num(n) : ''}${head(s, size)}</div>`;
/** a line the teacher reads (it wraps) */
const rd = (s, w, size = 16) => `<span class="t2-read" data-dk-box style="width:${Math.round(w)}px;font-size:${size}px;line-height:${size + 5}px;display:inline-block">${esc(s)}</span>`;
/** an option the child circles (inner: a picture, a drawing, words) */
const opt = (id, right, inner, pad = 4, extra = '') => `<span class="t2-pick" data-dk-box data-c3-opt="${esc(id)}" data-c3-right="${right ? 1 : 0}" style="padding:${typeof pad === 'number' ? pad + 'px' : pad};flex-direction:column;gap:2px;${extra}">${inner}</span>`;
/** a thing the child circles on a record part (no key) */
const rec = (inner, pad = 4, extra = '') => `<span class="t2-pick" data-dk-box data-t2-record="1" style="padding:${typeof pad === 'number' ? pad + 'px' : pad};flex-direction:column;gap:2px;${extra}">${inner}</span>`;
/** a closed item: one right (key = its option id) or several (multi: the key is the 1/0 string) */
const item = (id, key, q, inner, extra = '', multi = false) => `<div data-c3-item="${esc(id)}" data-c3-key="${esc(key)}"${multi ? ' data-c3-multi="1"' : ''} data-tx6-q="${esc(q)}" style="display:flex;align-items:center;gap:12px;flex-shrink:0;${extra}">${inner}</div>`;
/** a box the child writes a number or a letter in (key = the answer) */
const box = (id, key, q, size = 46) => `<div data-c3-item="${esc(id)}" data-c3-key="${esc(key)}" data-tx6-q="${esc(q)}" style="line-height:0;flex-shrink:0">${K.box(size, size)}</div>`;
const art = (s) => K.art(s);
const col = (inner, gap = 3, extra = '') => `<div style="display:flex;flex-direction:column;align-items:center;gap:${gap}px;${extra}">${inner}</div>`;
const star = (px = 40) => art(ART2.star(px));
const drawBox = (h, lab = '', w = IW, grow = true) => K.drawBox(w, h, lab, 'data-t2-record="1"', grow ? 'flex:1 1 auto;' : '');
/** a permutation of 1..n with no number in its own place */
/** a mixed-up order chosen by the copy: consecutive copies never share it (all orders of n with nothing in its place) */
function derangedByCopy(ctx, n, off = 0) {
  const all = [];
  const walk = (p) => { if (p.length === n) { all.push(p.slice()); return; } for (let v = 1; v <= n; v++) if (!p.includes(v) && v !== p.length + 1) walk(p.concat(v)); };
  walk([]);
  return byCopy(all, ctx, off).slice();
}
function deranged(rng, n) { for (let t = 0; t < 200; t++) { const p = rng.shuffle(Array.from({ length: n }, (_, i) => i + 1)); if (p.every((v, i) => v !== i + 1)) return p; } return Array.from({ length: n }, (_, i) => ((i + 1) % n) + 1); }
/** the multi key of a list of options (1 = right) */
const multiKey = (opts, isRight) => opts.map((o) => (isRight(o) ? 1 : 0)).join('');
/** the word a library picture names (the last part, underscores as spaces) */
const pw = (p) => p.split('/')[1].replace(/_\d+$/, '').replace(/_/g, ' ');
const NO_WRONG = (s) => ({ label: 'No wrong answer', text: s });

/* ================================================================ K-870 I keep trying (PK4.I.A.4) */
MODES.keeptrying = (lv, rng, ctx) => {
  const st = byCopy(B.TRY_STORIES, ctx, lv - 1);
  const look = ART.looksFor(rng, [st.he === 'he' ? 'm' : 'f'])[0];
  const fr = (k, sz) => art(ART.tryFrame(st.id, k, look, sz));
  const parts = [];
  let order = [1, 2, 3, 4];
  if (lv === 1) parts.push(block(`${hd(1, `Listen to the story of ${st.name}. Look at each picture.`)}${rowOf(order.map((k) => col(`${K.num(k)}${fr(k, 148)}`)), 6)}`, 'data-t2-record="1"'));
  else {
    order = derangedByCopy(ctx, 4, 5);
    // level 2: the four pictures big, two by two, each with its number box beside it (the card fits them: no empty band);
    // level 3: one row of four (the child's own two drawings need the room)
    const cell = (k, i, sz) => `<div style="display:flex;align-items:center;gap:8px">${K.num(i + 1)}${fr(k, sz)}${box('order' + (i + 1), String(k), 'step ' + k, 48)}</div>`;
    if (lv === 2) parts.push(block(`${hd(1, `Listen to the story of ${st.name}. The pictures are mixed up. Write 1, 2, 3, 4 to put them in order.`, 17)}${[0, 2].map((r) => rowOf(order.slice(r, r + 2).map((k, j) => cell(k, r + j, 196)), 10)).join('')}`, '', false));
    else parts.push(block(`${hd(1, `Listen to the story of ${st.name}. The pictures are mixed up. Write 1, 2, 3, 4 to put them in order.`, 17)}<div style="width:100%">${rowOf(order.map((k, i) => col(`${fr(k, 150)}${box('order' + (i + 1), String(k), 'step ' + k, 48)}`, 5)), 6)}</div>`, '', false, 'l2-card', 'justify-content:flex-start;'));
  }
  let words = null;
  if (lv <= 2) {
    const opts = copyOrder(rng, ctx, take(rng, B.TRY_WORDS, lv === 1 ? 2 : 3).concat(take(rng, B.STOP_WORDS, 2)), (w) => B.TRY_WORDS.includes(w));
    words = opts;
    const key = multiKey(opts, (w) => B.TRY_WORDS.includes(w));
    const bub = opts.map((o) => opt(o, B.TRY_WORDS.includes(o), `<span class="x6-say" data-dk-box style="width:262px">${esc(o)}</span>`, '10px 12px', 'min-height:60px'));
    parts.push(block(`${hd(2, `${st.name} wants to keep trying. What can ${st.he} say? Circle each one.`, 17)}${item('words', key, 'try-words', bub.join(''), 'flex-wrap:wrap;justify-content:space-around;row-gap:10px;width:100%;margin:auto 0', true)}`, '', lv === 2));
  }
  if (lv === 1) parts.push(block(`${hd(3, 'Draw a hard thing you kept trying to do.', 17)}${drawBox(140)}`, 'data-t2-record="1"', true));
  if (lv === 3) parts.push(block(`${hd(2, 'Your turn! Draw a hard thing you kept trying to do.', 17)}<div style="display:flex;gap:14px;flex:1 1 auto">${['First I tried …', 'Then I tried another way …'].map((s) => drawBox(220, s, Math.floor((IW - 14) / 2))).join('')}</div><div style="display:flex;align-items:center;gap:10px">${head('I kept trying! Color the star.', 17)}${star(40)}</div>`, 'data-t2-record="1"', true));
  const teacher = [
    { label: 'How to use the page', text: `Read the story aloud, one line for each picture${lv === 1 ? ', pointing to it' : ' (read it in order; the pictures on the page are mixed up)'}. Ask: "How does ${st.name} feel when it goes wrong? What does ${st.he} do next?"` + (lv === 1 ? ' Then read each speech bubble: the children circle every bubble that helps ' + st.name + ' keep trying. Last, each child draws a hard thing they kept at; write the child’s words beside it.' : lv === 2 ? ' The children write 1, 2, 3, 4 under the pictures (you may write the numbers with a child who is not yet writing them). Then read each speech bubble: they circle every one that helps ' + st.name + ' keep trying.' : ' The children write 1, 2, 3, 4 under the pictures. Then each child draws their own story: what they tried first, and the other way they tried; write their words.') + ' Then put out a tricky floor puzzle or a tall block build: when a child says "Not yet" or "I can try another way", name it.' },
    { label: 'Read aloud', text: st.lines.map((l, i) => `${i + 1}. ${l}`).join('\n'), read: true },
    { label: 'Key', text: (lv > 1 ? 'Order: ' + order.map((k, i) => `picture ${i + 1} → ${k}`).join(', ') + '.' : '') + (words ? `${lv > 1 ? '\n' : ''}Keep-trying words (circle): ${words.filter((w) => B.TRY_WORDS.includes(w)).join(' / ')} Not these: ${words.filter((w) => !B.TRY_WORDS.includes(w)).join(' / ')}` : '') + (lv === 1 ? '\nDrawing: any hard thing the child kept at.' : lv === 3 ? '\nDrawings: the child’s own story (no wrong answer).' : '') },
  ];
  return { html: stack(parts, 8), meta: { story: st.id, words: words || ['own drawing'] }, teacher };
};

/* ================================================================ K-871 where does it live (PK4.I.B.1.b) */
MODES.bins = (lv, rng, ctx) => {
  const n = lv === 1 ? 4 : 6;
  const things = take(rng, B.MATERIALS, n);
  const look = ART.looks(rng, 1)[0];
  const perm = deranged(rng, n).map((x) => x - 1);         // the bin in each row: never its own thing's row
  const rights = perm.map((i) => things[i]);
  const rowH = lv === 1 ? 84 : 62, pic = lv === 1 ? 72 : 60, bw = lv === 1 ? 120 : 98;
  const left = (t, i) => `<div data-c3-item="m${i + 1}" data-c3-key="${esc(t[2])}" data-tx6-q="${esc(t[0])}" style="flex-shrink:0">${K.card(`${picture(t[0], pic)}${cap(t[1], 16)}<span class="x6-dot" data-dk-box style="margin-left:auto"></span>`, 262, rowH, '', 'display:flex;align-items:center;gap:10px;padding:0 10px;')}</div>`;
  const right = (t) => K.card(`<span class="x6-dot" data-dk-box></span>${art(ART.binLabel(t[0], bw))}${cap(t[2], 15)}`, 310, rowH, '', 'display:flex;align-items:center;gap:8px;padding:0 10px;');
  const rows = things.map((t, i) => `<div style="display:flex;align-items:center;justify-content:space-between;width:${IW}px">${left(t, i)}${right(rights[i])}</div>`);
  const parts = [block(`${hd(1, 'Clean-up time! Draw a line from each thing to its bin.', 18)}<div style="display:flex;flex-direction:column;gap:${lv === 1 ? 10 : 4}px">${rows.join('')}</div>`, '', lv < 3)];
  // the scissors: walk, points down (right) or run, points up
  // the safe child's side changes from copy to copy (and level to level), never the same side on every page
  const safeAt = (vNo(ctx) + lv) % 2;
  const sc = (sz) => item('scissors', 'walk, points down', 'carry scissors', [0, 1].map((i) => opt(i === safeAt ? 'walk, points down' : 'run, points up', i === safeAt, art(ART.carryScissors(i === safeAt, look, sz)))).join(''), 'justify-content:space-around;width:100%;margin:auto 0');
  let wrong = null;
  if (lv < 3) parts.push(block(`${hd(2, 'Which is the safe way to carry scissors? Circle it.', 18)}${sc(lv === 1 ? 170 : 150)}`, '', true, 'l2-card', 'justify-content:flex-start;'));
  else {
    const three = take(rng, B.MATERIALS.filter((m) => !things.slice(0, 0).includes(m)), 4);
    const bins = three.slice(0, 3);
    const at = rng.int(0, 2);
    wrong = { pic: three[3], bin: bins[at] };
    const cells = bins.map((b, i) => col(`${opt('bin ' + (i + 1), i === at, picture(i === at ? three[3][0] : b[0], 64))}${art(ART.binLabel(b[0], 96))}`, 4));
    parts.push(`<div style="display:flex;gap:10px;flex:1 1 auto;width:${W}px">` +
      K.card(`${head('One thing is in the wrong bin. Circle it.', 16)}${item('wrongbin', 'bin ' + (at + 1), 'wrong bin', cells.join(''), 'justify-content:space-around;width:100%')}`, 380, 'auto', '', 'display:flex;flex-direction:column;gap:8px;padding:8px 10px;justify-content:space-between;') +
      K.card(`${head('The safe way to carry scissors? Circle it.', 16)}${sc(118)}`, W - 390, 'auto', '', 'display:flex;flex-direction:column;gap:8px;padding:8px 10px;justify-content:space-between;') + '</div>');
  }
  const teacher = [
    { label: 'How to use the page', text: 'Name each thing and each bin with the children. They draw a line from each thing to the bin it goes back to (the bin shows the same picture as its label). Then read: "Which is the safe way to carry scissors?" The children circle the child who walks with the scissors closed and pointing down.' + (lv === 3 ? ' In the box of three bins, one thing was put back in the wrong bin: the children circle it and tell where it goes.' : '') + ' Label your own bins with the same pictures, and check the bins together at clean-up.' },
    { label: 'Key', text: things.map((t) => `${t[1]} → ${t[2]}`).join('\n') + '\nScissors: the child who walks with the points down (not the child who runs).' + (wrong ? `\nWrong bin: the ${wrong.pic[1]} in ${wrong.bin[2]} (it goes in ${wrong.pic[2]}).` : '') },
  ];
  return { html: stack(parts, 8), meta: { things: things.map((t) => t[1]) }, teacher };
};

/* ================================================================ K-872 one moment, two feelings (PK4.I.B.2.a, PK4.I.D.1) */
MODES.feelings = (lv, rng, ctx) => {
  const ns = lv === 2 ? 3 : 2;
  const scenes = [0, 1, 2, 3].map((i) => B.SCENES[(i + vNo(ctx) - 1 + lv) % B.SCENES.length]).slice(0, ns);
  const L = ART.looksFor(rng, scenes.flatMap((s) => s.kids.map((k) => k.g)).concat(['f'])), grown = ART.grownLook(rng);
  const faceSz = lv === 1 ? 64 : 60, kidW = lv === 1 ? 66 : 48;
  const keys = [];
  const cards = scenes.map((s, si) => {
    const kids = s.kids.map((k, ki) => {
      const order = rng.shuffle(['happy', 'sad', 'scared']);
      keys.push([k.name, k.feel]);
      const faces = order.map((f) => opt(f, f === k.feel, picture(B.FEEL_FACES[f], faceSz), 3));
      return `<div style="display:flex;align-items:center;gap:6px">${col(`${art(ART.standKid(L[si * 2 + ki], kidW))}${cap(k.name, 16)}`, 1)}${item(`s${si + 1}${k.name}`, k.feel, s.id + ':' + k.name, faces.join(''), 'gap:4px')}</div>`;
    });
    return K.card(`<div style="display:flex;align-items:center;gap:10px">${K.num(si + 1)}${picture(s.event, lv === 1 ? 70 : 60)}${rd(s.story + ' ' + s.kids.map((k) => k.why).join(' '), IW - (lv === 1 ? 130 : 120), 15)}</div><div style="display:flex;justify-content:space-between">${kids.join('')}</div>`, W, 'auto', '', `display:flex;flex-direction:column;gap:${lv === 1 ? 6 : 2}px;padding:${lv === 1 ? 8 : 4}px 12px;${lv === 1 ? 'flex:1 1 auto;justify-content:space-between;' : ''}`);
  });
  const fa = byCopy(B.FEEL_ACTIONS, ctx, lv);
  const at = rng.int(0, 1);
  const acts = [fa.good, fa.bad];
  const actOpts = [at === 0 ? acts[0] : acts[1], at === 0 ? acts[1] : acts[0]].map(([k, s]) => opt(k, k === fa.good[0], `${art(ART.actionCard(k, L[ns * 2], grown, lv === 1 ? 124 : lv === 2 ? 96 : 78))}<span class="x6-say" data-dk-box style="width:${lv === 1 ? 220 : 196}px;font-size:15px;line-height:19px">${esc(s)}</span>`, 4));
  const parts = [`<div style="display:flex;flex-direction:column;gap:6px;${lv === 1 ? 'flex:1 1 auto' : ''}">${cards.join('')}</div>`,
    // level 3: the question beside the two cards (the drawing box below needs the room)
    lv === 3 ? block(`<div style="display:flex;align-items:center;gap:10px"><div style="display:flex;flex-direction:column;align-items:flex-start;gap:4px;width:170px"><div style="display:flex;align-items:center;gap:8px">${K.num(ns + 1)}${picture(fa.face, 60)}</div>${head(`When you feel ${fa.feel}, what helps? Circle it.`, 17)}</div>${item('action', fa.good[0], 'feel:' + fa.feel, actOpts.join(''), 'margin-left:auto;gap:10px')}</div>`)
      : block(`<div style="display:flex;align-items:center;gap:10px">${K.num(ns + 1)}${picture(fa.face, 60)}${head(`When you feel ${fa.feel}, what helps? Circle it.`, 17)}</div>${item('action', fa.good[0], 'feel:' + fa.feel, actOpts.join(''), 'justify-content:space-around;width:100%')}`)];
  if (lv === 3) parts.push(block(`${hd(ns + 2, 'What do you do when you feel angry? Draw it.', 17)}${drawBox(192)}`, 'data-t2-record="1"', true));
  const teacher = [
    { label: 'How to use the page', text: 'Read each box aloud. For each child, ask: "How does ' + scenes[0].kids[0].name + ' feel? Why?" The children circle the face (happy, sad or scared) and tell why. Point out that the SAME thing happened to both children, but they feel differently: "' + scenes[0].kids[0].name + ' feels ' + scenes[0].kids[0].feel + ', and ' + scenes[0].kids[1].name + ' feels ' + scenes[0].kids[1].feel + '. People can feel differently about the same thing." Then read the feeling and the two cards: the children circle what helps.' + (lv === 3 ? ' Last, each child draws what they do when they feel angry; write their words, and praise every safe idea.' : '') },
    { label: 'Say it kindly', text: 'Every feeling is OK; what we DO with it can help or hurt. A grown-up is always there to help with a big feeling.', small: true },
    { label: 'Key', text: keys.map(([n, f]) => `${n}: ${f}`).join('\n') + `\nWhen you feel ${fa.feel}: ${fa.good[1]} (not: ${fa.bad[1]})` + (lv === 3 ? '\nDrawing: any safe way to calm down (no wrong answer).' : '') },
  ];
  return { html: stack(parts, 8), meta: { scenes: scenes.map((s) => s.id), feel: fa.feel }, teacher };
};

/* ================================================================ K-873 two friends, one toy (PK4.I.C.5) */
MODES.onetoy = (lv, rng, ctx) => {
  const np = lv === 1 ? 2 : lv === 2 ? 3 : 1, nc = lv === 1 ? 2 : lv === 2 ? 3 : 4;
  const toys = take(rng, B.TOYS.filter((t) => t[0] !== 'toys/swing'), np);
  const fair = B.FIXES.filter((f) => f.fair), unfair = B.FIXES.filter((f) => !f.fair);
  const grown = ART.grownLook(rng);
  const keyLines = [];
  const rows = toys.map((t, i) => {
    const L = ART.looks(rng, 2);
    const cards = rng.shuffle(take(rng, fair, nc - 1).concat(take(rng, unfair, 1)));
    keyLines.push(`${i + 1}. ${t[1]}: ` + cards.map((c) => `${c.say.replace(/\.$/, '')} (${c.fair ? 'fair' : 'not fair'})`).join('; '));
    const cw = lv === 1 ? 176 : lv === 2 ? 136 : 146;
    const opts = cards.map((c) => opt(c.id, c.fair, `${art(ART.fixCard(c.id, t[0], L, grown, cw))}${cap(c.short, 15)}`, 3));
    const it = nc === 2 ? item('p' + (i + 1), cards.find((c) => c.fair).id, 'toy:' + t[1], opts.join(''), 'gap:10px') : item('p' + (i + 1), multiKey(cards, (c) => c.fair), 'toy:' + t[1], opts.join(''), 'gap:8px', true);
    const scene = art(ART.conflictScene(t[0], L, lv === 1 ? 180 : lv === 2 ? 140 : 250));
    if (lv === 3) return K.card(`${hd(1, `Two friends want the ${t[1]}. Circle each fair way.`, 17)}<div style="display:flex;justify-content:center">${scene}</div>${it}`, W, 'auto', '', 'display:flex;flex-direction:column;align-items:center;gap:8px;padding:8px 12px;');
    return K.card(`<div style="display:flex;align-items:center;gap:10px;width:100%">${K.num(i + 1)}${scene}${it}</div>`, W, 'auto', '', 'display:flex;align-items:center;padding:6px 10px;flex:1 1 auto;');
  });
  const parts = [];
  if (lv < 3) parts.push(block(head(lv === 1 ? 'Two friends want one toy. Circle the fair way.' : 'Two friends want one toy. Circle each fair way.', 18), '', false, 'l2-card l2-cream'));
  parts.push(`<div style="display:flex;flex-direction:column;gap:8px;flex:${lv < 3 ? '1 1 auto' : '0 0 auto'}">${rows.join('')}</div>`);
  if (lv === 3) parts.push(block(`${hd(2, 'Draw your own fair way to share a toy.', 17)}${drawBox(110)}`, 'data-t2-record="1"', true));
  const teacher = [
    { label: 'How to use the page', text: 'Look at each problem: two friends want one toy. Read each card aloud (see below) and ask: "Is that fair? How would each friend feel?" The children circle ' + (lv === 1 ? 'the fair way.' : 'every fair way.') + ' Then partners act one fair way out with a real toy and a sand timer.' + (lv === 3 ? ' Last, the children draw their own fair way; write their words.' : '') + ' When a problem is too big to solve alone, children can always ask a grown-up for help.' },
    { label: 'The cards (read aloud)', text: B.FIXES.map((f) => `${f.say}`).join('\n'), read: true },
    { label: 'Key', text: keyLines.join('\n') + (lv === 3 ? '\nDrawing: any fair way (no wrong answer).' : '') },
  ];
  return { html: stack(parts, 8), meta: { toys: toys.map((t) => t[1]) }, teacher };
};

/* ================================================================ K-874 inside voice, outside voice (PK4.II.B.4) */
MODES.voices = (lv, rng, ctx) => {
  const legend = block(`<div style="display:flex;align-items:center;justify-content:space-around">${B.VOICES.map((v) => `<div style="display:flex;align-items:center;gap:6px">${art(ART.voiceIcon(v, 44))}${cap(v, 16)}</div>`).join('')}</div>`, 'data-t2-record="1"', false, 'l2-card l2-cream');
  let rows;
  if (lv < 3) {
    // one place for each voice, then the rest from the pool (level 2: five)
    let pick;
    for (let t = 0; t < 300; t++) { pick = take(rng, B.VOICE_PLACES, lv === 1 ? 3 : 5); if (B.VOICES.every((v) => pick.some((p) => p.key === v))) break; }
    rows = pick;
  } else rows = take(rng, B.VOICE_WHO_WHERE, 3);
  const pw2 = lv === 1 ? 86 : 72;
  // a place drawn in code (a baby asleep in its crib; two friends at the library shelves): its own children's looks
  const placeLooks = ART.looks(rng, 2);
  const placePic = (p) => (p.pic.startsWith('art:') ? art(ART.placeArt(p.pic, placeLooks, pw2 + 14)) : picture(p.pic, pw2));
  // always in the same order, quiet to loud (the answer moves, the scale does not)
  const voiceOpts = (key) => B.VOICES.map((v) => opt(v, v === key, `${art(ART.voiceIcon(v, lv === 1 ? 56 : 48))}${cap(v, 14)}`, 3));
  const rowHtml = (p, i) => K.card(`<div style="display:flex;align-items:center;gap:10px;width:100%">${K.num(i + 1)}<div style="display:flex;align-items:flex-start;gap:2px;flex-shrink:0;width:${pw2 + 32}px">${placePic(p)}</div>${rd(p.said, lv === 1 ? 150 : 166, 16)}${item('v' + (i + 1), p.key, p.said, voiceOpts(p.key).join(''), 'margin-left:auto;gap:6px')}</div>`, W, 'auto', '', `display:flex;align-items:center;padding:${lv === 1 ? 8 : 4}px 10px;flex:1 1 auto;`);
  const parts = [legend, `<div style="display:flex;flex-direction:column;gap:6px;flex:1 1 auto">${hd(0, 'Which voice fits? Circle it.', 18)}${rows.map(rowHtml).join('')}</div>`];
  let greet = null;
  if (lv === 3) {
    greet = byCopy(B.GREETINGS, ctx);
    const L = ART.looksFor(rng, [greet.fg]), g = Object.assign(ART.grownLook(rng), { hair: greet.pg === 'm' ? 'short' : rng.pick(['bun', 'long']) });
    const half = (who, look, key, n) => K.card(`<div style="display:flex;align-items:center;gap:6px">${col(`${art(ART.listener(who, look, 84))}${cap(who === 'friend' ? 'a friend' : 'the principal', 15)}`, 1)}${item('g' + n, key, 'greet:' + who, rng.shuffle([greet.casual, greet.polite]).map((s) => opt(s, s === key, `<span class="x6-say" data-dk-box style="width:184px;font-size:15px;line-height:20px">${esc(s)}</span>`, '10px 6px')).join(''), 'flex-direction:column;gap:6px')}</div>`, Math.floor((IW - 10) / 2), 'auto', '', 'display:flex;align-items:center;padding:6px 8px;');
    parts.push(block(`${hd(4, 'Who are you talking to? Circle the words that fit.', 17)}<div style="display:flex;justify-content:space-between">${half('friend', L[0], greet.casual, 1)}${half('principal', g, greet.polite, 2)}</div>`));
  }
  const teacher = [
    { label: 'How to use the page', text: 'Show the three voices first, and say a sentence in each: a whisper, an inside voice, an outside voice. Then read each card ("' + rows[0].said.replace(/\.$/, '') + '" …) and ask: "Which voice fits here? Why?" The children circle it.' + (lv === 3 ? ' On this page, WHO is there and WHERE both matter: a teacher right next to you on the playground does not need an outside voice. Then read both speech bubbles for each listener: the children circle the words that fit a friend at play and the words that fit the principal.' : '') + ' Practice at transitions: "Show me your inside voice."' },
    { label: 'Key', text: rows.map((p, i) => `${i + 1}. ${p.said.replace(/\.$/, '')}: ${p.key}`).join('\n') + (greet ? `\nA friend: "${greet.casual}"\nThe principal: "${greet.polite}"` : '') },
  ];
  return { html: stack(parts, 8), meta: { places: rows.map((p) => p.key) }, teacher };
};

/* ================================================================ K-875 say it right (PK4.II.E.2) */
MODES.sayit = (lv, rng, ctx) => {
  const nP = lv === 1 ? 4 : lv === 2 ? 4 : 2;
  // half regular, half irregular plurals
  const reg = B.PLURALS.filter((p) => !p[3]), irr = B.PLURALS.filter((p) => p[3]);
  const pls = rng.shuffle(take(rng, reg, Math.floor(nP / 2)).concat(take(rng, irr, Math.ceil(nP / 2))));
  const said = places(rng, nP, 2).map((x) => (x ? 'more' : 'one'));
  const script = [];
  const plItem = (p, i) => {
    const ps = lv === 1 ? 104 : lv === 2 ? 72 : 82;
    const one = opt('one', said[i] === 'one', picture(p[0], ps), 6), more = opt('more', said[i] === 'more', `<div style="display:flex;gap:4px">${picture(p[0], ps)}${picture(p[0], ps)}</div>`, 6);
    const first = rng.int(0, 1);
    script.push(`Circle the ${said[i] === 'one' ? p[1] : p[2]}.`);
    return `<div style="display:flex;align-items:center;gap:8px">${K.num(i + 1)}${item('pl' + (i + 1), said[i], p[1] + '/' + p[2] + ':' + (said[i] === 'one' ? p[1] : p[2]), (first ? [more, one] : [one, more]).join(''), 'gap:8px')}</div>`;
  };
  const per = lv === 1 ? 1 : 2;
  const plRows = []; for (let i = 0; i < pls.length; i += per) plRows.push(`<div style="display:flex;justify-content:space-around;width:100%">${pls.slice(i, i + per).map((p, j) => plItem(p, i + j)).join('')}</div>`);
  const parts = [block(`${hd(0, 'Listen: one or more? Circle the picture you hear.', 18)}${plRows.join('')}`, '', true, 'l2-card', 'justify-content:space-around;')];
  let n = pls.length;
  const past = lv >= 2 ? take(rng, B.PAST, lv === 2 ? 2 : 1) : [];
  if (past.length) parts.push(block(`${hd(0, 'Today and yesterday: say the whole sentence. Then color the star.', 17)}${past.map((p) => `<div style="display:flex;align-items:center;gap:12px" data-t2-record="1">${K.num(++n)}${picture(p[0], 96)}<div style="display:flex;flex-direction:column;gap:2px">${rd('Today: ' + p[1], 300, 17)}${rd(p[2] + ' …', 300, 17)}</div>${star(42)}</div>`).join('')}`, 'data-t2-record="1"', true, 'l2-card', 'justify-content:space-around;'));
  let pron = null, they = null;
  if (lv === 3) {
    const L = ART.looks(rng, 4);
    const girl = Object.assign({}, L[0], { hair: rng.pick(['long', 'pony', 'puffs']), bottom: 'skirt', bottomColor: 'purple' }), boy = Object.assign({}, L[1], { hair: 'short' });
    const th = rng.pick(B.OWN_THINGS);
    pron = rng.pick(['her', 'his']);
    const first = rng.int(0, 1);
    const gOpt = opt('girl', pron === 'her', art(ART.childWith(girl, th[0], 128)), 3), bOpt = opt('boy', pron === 'his', art(ART.childWith(boy, th[0], 128)), 3);
    they = rng.pick(['They jump.', 'He jumps.']);
    const one = opt('one', they === 'He jumps.', art(ART.jumpers(1, [boy], 128)), 3), two = opt('two', they === 'They jump.', art(ART.jumpers(2, [L[2], L[3]], 128)), 3);
    const f2 = rng.int(0, 1);
    parts.push(block(`${hd(0, 'Listen. Circle the picture that fits.', 17)}<div style="display:flex;justify-content:space-around">` +
      `<div style="display:flex;align-items:center;gap:8px">${K.num(++n)}${item('pron', pron === 'her' ? 'girl' : 'boy', 'pronoun:' + pron, (first ? [bOpt, gOpt] : [gOpt, bOpt]).join(''), 'gap:6px')}</div>` +
      `<div style="display:flex;align-items:center;gap:8px">${K.num(++n)}${item('they', they === 'They jump.' ? 'two' : 'one', 'verb:' + they, (f2 ? [two, one] : [one, two]).join(''), 'gap:6px')}</div></div>`, '', true));
    script.push(`Circle ${pron} ${th[1]}.`, they);
  }
  const teacher = [
    { label: 'How to use the page', text: 'Model each sentence, then the children say the WHOLE sentence back to you ("one mouse, two mice"). For each picture pair, read the line below once; the children circle the picture they hear: one, or more than one.' + (past.length ? ' For "today and yesterday", read the first sentence; the children finish the second one aloud ("Yesterday she jumped") and color the star.' : '') + (lv === 3 ? ' Last, read "' + script[script.length - 2] + '" and "' + script[script.length - 1] + '": the children circle the picture that fits.' : '') },
    { label: 'Read aloud, one at a time', text: script.map((s, i) => `${i + 1 + (i >= pls.length ? past.length : 0)}. ${s}`).join('\n'), read: true },
    { label: 'Key', text: pls.map((p, i) => `${i + 1}. ${said[i] === 'one' ? 'one ' + p[1] : 'more: ' + p[2]}`).join('\n') + (past.length ? '\n' + past.map((p, k) => `${pls.length + k + 1}. ${p[2]} ${p[3]}.`).join('\n') : '') + (pron ? `\n${pls.length + past.length + 1}. the ${pron === 'her' ? 'girl' : 'boy'}’s\n${pls.length + past.length + 2}. ${they === 'They jump.' ? 'two children' : 'one boy'}` : '') },
  ];
  return { html: stack(parts, 8), meta: { plurals: pls.map((p) => p[2]), past: past.map((p) => p[3]) }, teacher };
};

/* ================================================================ K-876 same or different (PK4.III.B.2) */
MODES.samediff = (lv, rng, ctx) => {
  const legend = block(`<div style="display:flex;align-items:center;justify-content:space-around">${['same', 'different'].map((k) => `<div style="display:flex;align-items:center;gap:8px">${art(ART.sameIcon(k, 64))}${cap(k === 'same' ? 'the same' : 'different', 17)}</div>`).join('')}</div>`, 'data-t2-record="1"', false, 'l2-card l2-cream');
  const parts = lv < 3 ? [legend] : [];
  const script = [], keys = [];
  if (lv < 3) {
    const n = lv === 1 ? 4 : 6;
    const kinds = copyOrder(rng, ctx, Array.from({ length: n }, (_, i) => i < n / 2), (x) => x);
    const sames = take(rng, B.SAME_WORDS, n), diffs = take(rng, B.DIFF_PAIRS, n);
    const rows = kinds.map((same, i) => {
      const pair = same ? [sames[i], sames[i]] : rng.shuffle(diffs[i].slice());
      script.push(`${pair[0]} … ${pair[1]}`); keys.push(same ? 'same' : 'different');
      const opts = ['same', 'different'].map((k) => opt(k, (k === 'same') === same, art(ART.sameIcon(k, 88)), '8px 12px'));
      return K.card(`<div style="display:flex;align-items:center;gap:16px;width:100%">${K.num(i + 1)}${picture('body parts/ear', 60)}${cap('Listen.', 16)}${item('w' + (i + 1), same ? 'same' : 'different', pair.join('/'), opts.join(''), 'margin-left:auto;gap:30px')}</div>`, W, 'auto', '', 'display:flex;align-items:center;padding:4px 14px;flex:1 1 auto;');
    });
    parts.push(`<div style="display:flex;flex-direction:column;gap:6px;flex:1 1 auto">${hd(0, 'Listen to the two words. The same or different? Circle it.', 18)}${rows.join('')}</div>`);
  } else {
    const pairs = take(rng, B.PIC_PAIRS, 5);
    const which = places(rng, 5, 2);
    const rows = pairs.map((pp, i) => {
      const said = pp[which[i]];
      script.push(`Circle the ${said[1]}.`); keys.push(said[1]);
      const ord = rng.shuffle(pp.slice());
      return K.card(`<div style="display:flex;align-items:center;gap:16px;width:100%">${K.num(i + 1)}${picture('body parts/ear', 60)}${item('p' + (i + 1), said[1], pp.map((x) => x[1]).join('/') + ':' + said[1], ord.map((x) => opt(x[1], x === said, picture(x[0], 96), 6)).join(''), 'margin-left:auto;margin-right:auto;gap:60px')}</div>`, W, 'auto', '', 'display:flex;align-items:center;padding:4px 14px;flex:1 1 auto;');
    });
    parts.push(`<div style="display:flex;flex-direction:column;gap:6px;flex:1 1 auto">${hd(0, 'The words sound almost the same! Listen. Circle the one you hear.', 18)}${rows.join('')}</div>`);
  }
  // the teacher's example is a "different" pair of this very page, and the sound that changed in it
  const exPair = script.map((x) => x.split(' … ')).find(([a, b]) => b && a !== b);
  const ex = exPair ? exPair.concat([exPair[0][0] !== exPair[1][0] ? 'first' : exPair[0].slice(-1) !== exPair[1].slice(-1) ? 'end' : 'middle']) : null;
  const teacher = [
    { label: 'How to use the page', text: lv < 3 ? 'Say the two words clearly, at the same speed, with your mouth hidden behind a card (so the children listen and do not lip-read). The children circle "the same" (two circles alike) or "different" (a circle and a triangle). Say each pair twice if needed. Then ask: "What was different?"' + (ex ? ` (${ex[0]} … ${ex[1]}: the ${ex[2]} sound changed).` : '') : 'Name both pictures in each row first. Then say ONE word (hide your mouth behind a card); the children circle the picture they hear. The two words differ in one sound only, so listen closely.' },
    { label: 'Read aloud, one at a time', text: script.map((s, i) => `${i + 1}. ${s}`).join('\n'), read: true },
    { label: 'Key', text: keys.map((k, i) => `${i + 1}. ${k}`).join('\n') },
  ];
  return { html: stack(parts, 8), meta: { pairs: script.map((s) => s.replace(/ … /, '-').replace(/^Circle the |\.$/g, '')) }, teacher };
};

/* ================================================================ K-877 two words make one (PK4.III.B.3) */
MODES.compound = (lv, rng, ctx) => {
  const n = lv === 1 ? 4 : lv === 2 ? 6 : 4;
  let set;
  for (let t = 0; t < 300; t++) { set = take(rng, B.COMPOUNDS, n); const firsts = set.map((c) => c[0] + c[2]); if (new Set(set.map((c) => c[5])).size === n && new Set(firsts).size === n) break; }
  const ps = lv === 2 ? 60 : 72, os = lv === 2 ? 70 : 84;
  const sym = (s) => `<span class="x6-mark" data-dk-box style="font-size:30px;width:22px">${s}</span>`;
  const keys = [];
  const rows = set.map((c, i) => {
    const draw = lv === 3 && i >= 2;
    let right;
    if (draw) right = K.drawBox(230, 186, 'the new word', 'data-t2-record="1"', '');
    else {
      const fit = (d) => d[5] !== c[5] && d[0] !== c[0] && d[2] !== c[2], away = B.COMPOUNDS.filter((d) => fit(d) && !set.includes(d));   // (level 1: the wrong pictures are new words that are not answers elsewhere on the page)
      const wrong = lv === 1 ? take(rng, away.length >= 2 ? away : B.COMPOUNDS.filter(fit), 2).map((d) => d[5]) : [c[1], c[3]];
      const at = rng.int(0, 2);
      const opts = placed(c[5], wrong, at);
      right = item('c' + (i + 1), c[5], c[0] + '+' + c[2], opts.map((p) => opt(p, p === c[5], picture(p, os), 4)).join(''), 'gap:8px');
    }
    keys.push(`${i + 1}. ${c[0]} + ${c[2]} = ${c[4]}${draw ? ' (drawn)' : ''}`);
    return K.card(`<div style="display:flex;align-items:center;gap:8px;width:100%">${K.num(i + 1)}${col(`${picture(c[1], ps)}${cap(c[0], 15)}`, 1)}${sym('+')}${col(`${picture(c[3], ps)}${cap(c[2], 15)}`, 1)}${sym('=')}<div style="margin-left:auto;display:flex">${right}</div></div>`, W, 'auto', draw ? 'data-t2-record="1"' : '', `display:flex;align-items:center;padding:${lv === 2 ? 2 : 6}px 12px;flex:1 1 auto;`);
  });
  const parts = [`<div style="display:flex;flex-direction:column;gap:${lv === 2 ? 4 : 8}px;flex:1 1 auto">${hd(0, lv === 3 ? 'Two words make one new word! Say it. Circle it, or draw it.' : 'Two words make one new word! Say it. Circle its picture.', 18)}${rows.join('')}</div>`];
  const teacher = [
    { label: 'How to use the page', text: 'Point to the two pictures and say the two words: "sun … flower." Then put them together: "sunflower!" Clap once for each word. Gestures help: hold up one fist for "sun", the other for "flower", then bring them together for "sunflower". The children say the new word and ' + (lv === 3 ? 'circle its picture (rows 1 and 2) or draw it (rows 3 and 4).' : 'circle its picture.') + (lv === 2 ? ' Watch out: the two small pictures are on the right too; the new word is one thing.' : '') },
    { label: 'Key', text: keys.join('\n') },
  ];
  return { html: stack(parts, 8), meta: { words: set.map((c) => c[4]) }, teacher };
};

/* ================================================================ K-878 push the sounds (PK4.III.B.9) */
MODES.sounds = (lv, rng, ctx) => {
  const two = B.SOUND_WORDS.filter((w) => w[2].length === 2), three = B.SOUND_WORDS.filter((w) => w[2].length === 3);
  const script = [], keys = [];
  const blendItem = (w, id, os) => {
    const wrong = take(rng, B.SOUND_WORDS.filter((x) => x[1] !== w[1] && x[2][0] !== w[2][0]), 2);
    const at = rng.int(0, 2);
    const opts = placed(w, wrong, at);
    script.push(`${id}. Say the sounds: ${w[2].map((s) => '/' + s + '/').join(' … ')}. What word is it?`); keys.push(`${id}. ${w[1]}`);
    return item('b' + id, w[1], 'blend:' + w[1], opts.map((x) => opt(x[1], x === w, picture(x[0], os), 4)).join(''), 'gap:10px');
  };
  const boxes = (w, id, nb) => { keys.push(`${id}. ${w[1]}: ${w[2].length} boxes (${w[2].join('-')})`); return `<div data-c3-item="s${id}" data-c3-key="${w[2].length}" data-tx6-q="segment:${w[1]}" style="display:flex;gap:8px;flex-shrink:0">${Array.from({ length: nb }, () => K.box(54, 54)).join('')}</div>`; };
  const parts = [];
  let id = 0;
  if (lv < 3) {
    const nb = lv === 1 ? 2 : 3;
    const bl = take(rng, lv === 1 ? two.concat(three) : three, nb);
    // one word of two sounds and one of three, in either order; more boxes than sounds, so the child counts
    const sg = rng.shuffle([rng.pick(two.filter((w) => !bl.includes(w))), rng.pick(three.filter((w) => !bl.includes(w)))]);
    const nbx = 4;
    parts.push(block(`${hd(0, 'Listen to the sounds. Put them together. Circle the picture.', 18)}${bl.map((w) => `<div style="display:flex;align-items:center;gap:12px">${K.num(++id)}${picture('body parts/ear', 60)}<div style="margin-left:auto">${blendItem(w, id, lv === 1 ? 88 : 78)}</div></div>`).join('')}`, '', true));
    parts.push(block(`${hd(0, 'Say the word slowly. Color one box for each sound.', 18)}${sg.map((w) => `<div style="display:flex;align-items:center;gap:16px">${K.num(++id)}${picture(w[0], 84)}${boxes(w, id, nbx)}</div>`).join('')}`, '', true));
  } else {
    const ws = rng.shuffle([rng.pick(two), ...take(rng, three, 2)]);
    parts.push(`<div style="display:flex;flex-direction:column;gap:8px;flex:1 1 auto">${hd(0, 'Listen and circle the picture. Then say it slowly: color one box for each sound.', 17)}` +
      ws.map((w) => { ++id; return K.card(`<div style="display:flex;align-items:center;gap:10px;width:100%">${K.num(id)}${blendItem(w, id, 80)}</div><div style="display:flex;align-items:center;gap:10px;padding-left:38px">${cap('Sounds:', 16)}${boxes(w, id, 4)}</div>`, W, 'auto', '', 'display:flex;flex-direction:column;gap:6px;padding:6px 12px;flex:1 1 auto;justify-content:space-around;'); }).join('') + '</div>');
  }
  const teacher = [
    { label: 'How to use the page', text: 'No letters here: this is all listening. Put a counter on each box. ' + (lv < 3 ? 'Part 1: say the sounds of a word slowly, one at a time (see below), with a finger up for each sound; the children put them together and circle the picture. Part 2: the children say the picture word slowly, push a counter onto a box for each sound (stretch it: "sssuuunnn"), then color one box for each sound (there are more boxes than sounds, so a box stays white).' : 'For each card, say the sounds slowly (see below); the children circle the picture. Then they say that word slowly and color one box for each sound they hear: some words have two sounds, some three, so a box may stay white.') },
    { label: 'Read aloud, one at a time', text: script.join('\n'), read: true },
    { label: 'Key', text: keys.join('\n') },
  ];
  return { html: stack(parts, 8), meta: { words: keys.map((k) => k.replace(/^\d+\. /, '').split(':')[0]) }, teacher };
};

/* ================================================================ K-879 write it my way (PK4.IV.A.1, A.2, C.4, C.5) */
const area = (w, h, extra = '') => `<div class="c3-draw" data-dk-box data-c3-draw="1" data-t2-record="1" data-tx6-area="1" style="width:${w}px;min-height:${h}px;flex:1 1 auto;position:relative;${extra}"><div style="position:absolute;left:8px;top:8px">${art(ART.startArrows(52))}</div></div>`;
const purposePic = (p, px) => (p.art === 'open-sign' ? art(ART.openSign(px)) : picture(p.pic, px));
/** the end mark the child put on its own writing: it circles the one it used (no right or wrong) */
const markChip = (m, size = 40) => rec(`<span class="x6-mark" data-dk-box style="font-size:${size}px;width:${size + 4}px;height:${size}px">${m}</span>`, '2px 8px');
MODES.writeway = (lv, rng, ctx) => {
  // levels 1 and 3: the card (sentences: it takes an end mark) and one more reason to write, chosen by the copy, so every
  // child circles an end mark on the card; a sign, a list and a label take none
  const card = B.PURPOSES.find((p) => p.mark), more = B.PURPOSES.filter((p) => !p.mark);
  const ps = lv === 2 ? B.PURPOSES.slice() : (vNo(ctx) % 2 ? [card, byCopy(more, ctx, lv)] : [byCopy(more, ctx, lv), card]);
  const parts = [];
  const panel = (p, w, ah) => K.card(`<div style="display:flex;align-items:center;gap:10px">${purposePic(p, lv === 2 ? 60 : 70)}${head(p.for, 17)}</div>${area(w - 24, ah)}${p.mark ? `<div style="display:flex;align-items:center;gap:8px">${cap('My end mark:', 15)}${markChip('.')}${markChip('?')}</div>` : `<div style="display:flex;align-items:center;gap:8px;min-height:48px">${art(ART.startDot())}${cap('Start at the green dot.', 15)}</div>`}${field('It says:', w - 24, 44)}`, w, 'auto', 'data-t2-record="1"', 'display:flex;flex-direction:column;gap:5px;padding:8px 10px;flex:1 1 auto;');
  if (lv === 1) parts.push(`<div style="display:flex;flex-direction:column;gap:8px;flex:1 1 auto">${ps.map((p) => panel(p, W, 130)).join('')}</div>`);
  if (lv === 2) { const hw = Math.floor((W - 10) / 2); parts.push(`<div style="display:flex;flex-direction:column;gap:8px;flex:1 1 auto">${[0, 2].map((i) => `<div style="display:flex;gap:10px;flex:1 1 auto">${ps.slice(i, i + 2).map((p) => panel(p, hw, 92)).join('')}</div>`).join('')}</div>`); }
  let sents = null;
  if (lv === 3) {
    parts.push(`<div style="display:flex;gap:10px;flex:1 1 auto">${ps.map((p) => panel(p, Math.floor((W - 10) / 2), 150)).join('')}</div>`);
    const st = B.END_SENTENCES.filter((s) => s[1] === '.'), qu = B.END_SENTENCES.filter((s) => s[1] === '?');
    sents = rng.shuffle([rng.pick(st), rng.pick(qu)]);
    parts.push(block(`${hd(0, 'Listen. Does it tell or ask? Circle the end mark it needs.', 17)}${sents.map((s, i) => `<div style="display:flex;align-items:center;gap:10px">${K.num(i + 1)}<span class="x6-model" data-dk-box style="font-size:26px;line-height:32px">${esc(s[0])} …</span>${item('end' + (i + 1), s[1], s[0], ['.', '?'].map((m) => opt(m, m === s[1], `<span class="x6-mark" data-dk-box style="font-size:48px;width:52px;height:48px">${m}</span>`, '4px 6px')).join(''), 'margin-left:auto;gap:12px')}</div>`).join('')}`));
  }
  const teacher = [
    { label: 'How to use the page', text: 'Writing center: put out crayons, markers and pencils, and let each child choose. Talk about why we write: ' + ps.map((p) => p.name).join(', ') + '. Show the green dot: "We start here, at the top on the left, and go this way (left to right), then down to the next line." The children write with marks, letters or words they know' + (lv === 1 ? ', and they may draw too.' : ', starting at the green dot.') + ' When a child finishes the card, ask: "Does your card tell something or ask something?" A card has sentences, so it ends with a period or a question mark; the child circles the mark they used. A sign, a list and a label do not need an end mark. Then each child tells you what it says, and you write their words on the line "It says:".' + (lv === 3 ? ' Last, read each sentence aloud with its voice (telling, or asking with your voice going up at the end). The children circle the end mark it needs: a period when it tells, a question mark when it asks.' : '') },
    { label: 'Ideas', text: ps.map((p) => `${p.name}: ${p.idea}`).join('\n'), small: true },
    { label: 'Key', text: (sents ? sents.map((s, i) => `${i + 1}. ${s[0]}${s[1]} (${s[1] === '?' ? 'it asks: a question mark' : 'it tells: a period'})`).join('\n') + '\n' : '') + 'The writing and its end mark: no wrong answer. Look for marks that start at the green dot and go left to right.' },
  ];
  return { html: stack(parts, 8), meta: { purposes: ps.map((p) => p.id), end: sents ? sents.map((s) => s[1]) : ['own'] }, teacher };
};

/* ================================================================ K-880 our class thank-you note (PK4.IV.B.1, B.2) */
MODES.classnote = (lv, rng, ctx) => {
  const who = byCopy(B.THANK_WHO, ctx, lv - 1);
  const frame = block(`<div style="display:flex;align-items:center;gap:12px">${picture(who[0], lv === 3 ? 76 : 96)}${head(`Our class thank-you note to ${who[1]}, ${who[3]}`, lv === 3 ? 16 : 18)}</div>` +
    ['To', 'Thank you for', 'From'].map((s) => field(s, IW, lv === 3 ? 44 : 46)).join(''), 'data-t2-record="1"', false);
  const parts = [frame, block(`${hd(0, 'My idea for our note: draw it. Tell your teacher.', 17)}${drawBox(lv === 1 ? 200 : lv === 2 ? 160 : 160)}`, 'data-t2-record="1"', true)];
  const kinds = lv === 1 ? [] : lv === 2 ? ['add', 'out', 'order'] : ['add', 'out', 'order', 'capital'];
  const labels = { add: 'We added a word.', out: 'We took a word out.', order: 'We changed the order.', capital: 'We fixed a capital letter.' };
  if (kinds.length) parts.push(block(`${hd(0, 'We made our note better! Circle what our class did.', 17)}${rowOf(kinds.map((k) => rec(`${art(ART.reviseIcon(k, lv === 2 ? 80 : 48))}<span class="x6-say" data-dk-box style="width:${lv === 2 ? 170 : 130}px;font-size:15px;line-height:19px">${esc(labels[k])}</span>`, 6)), 8)}`, 'data-t2-record="1"'));
  let caps = null;
  if (lv === 3) {
    // the two fixed lines and the two lines with the name the note goes to (the name fits the person pictured)
    const nm = who[3];
    caps = take(rng, B.CAPITALS.concat([[`To ${nm}`, `to ${nm}`], [nm, nm[0].toLowerCase() + nm.slice(1)]]), 2);
    parts.push(block(`${hd(0, 'Which one starts with a capital letter? Circle it.', 17)}<div style="display:flex;gap:10px;justify-content:space-around">${caps.map((c, i) => `<div style="display:flex;align-items:center;gap:8px">${K.num(i + 1)}${item('cap' + (i + 1), c[0], c[0], rng.shuffle(c.slice()).map((s) => opt(s, s === c[0], `<span class="x6-say" data-dk-box style="width:122px;font-size:17px;line-height:26px;white-space:nowrap">${esc(s)}</span>`, '8px 4px')).join(''), 'gap:8px')}</div>`).join('')}</div>`));
  }
  const teacher = [
    { label: 'How to use the page', text: `Shared writing: the class writes ONE note together on chart paper to ${who[1]}. Ask: "What do we want to thank them for?" (for example, ${who[2]}). Each child draws or says an idea; write the ideas the class chooses on the chart, saying each word as you write it. Each child keeps this page: fill in the frame with the class's words, or let the children copy one word.` + (lv >= 2 ? ' Then read the note back and ask: "Can we make it better? What word can we add? What can we take out? Should we change the order?" Make the changes on the chart while the children watch; they circle what the class did.' : '') + (lv === 3 ? ' Last, look at the start of each line and each name: "A name and the start of a sentence get a capital letter." The children circle the one that starts right.' : '') + ' Then give the note to ' + who[1] + ' together.' },
    NO_WRONG('Every idea counts; the children’s drawings and words are their own.' + (lv === 3 ? ' (Only the capital letter boxes have a key.)' : '')),
    ...(caps ? [{ label: 'Key', text: caps.map((c, i) => `${i + 1}. ${c[0]}`).join('\n') }] : []),
  ];
  return { html: stack(parts, 8), meta: { thank: who[1], steps: kinds.length ? kinds : ['ideas'] }, teacher };
};

/* ================================================================ K-881 share and celebrate (PK4.IV.B.3, PK4.VIII.A.3) */
MODES.celebrate = (lv, rng, ctx) => {
  const likes = [['colors/palette', 'the colors'], [null, 'the shapes'], ['classroom/book', 'the story']];
  const likeRow = (sz) => rowOf(likes.map(([p, s]) => rec(`${p ? picture(p, sz) : art(ART.likeIcon('shapes', sz))}${cap(s, 15)}`, 4)), 8);
  const parts = [block(`<div style="display:flex;align-items:center;gap:14px">${picture('classroom/chair', 72)}${head('I sat in the author’s chair and shared my page. Color the star.', 18)}${star(52)}</div>`, 'data-t2-record="1"', false)];
  const look = (lab) => block(`${field(lab, IW, 46)}${head('What do you like in your friend’s work? Circle it.', 16)}${likeRow(lv === 3 ? 64 : 76)}`, 'data-t2-record="1"', false);
  // level 1: share, look at one friend's work, say one kind sentence (the drawing waits for level 2)
  if (lv === 1) parts.push(block(`${field('My friend writes their name:', IW, 46)}${head('What do you like in your friend’s work? Circle it.', 16)}${likeRow(118)}`, 'data-t2-record="1"', true, 'l2-card', 'justify-content:space-around;'), block(`<div style="display:flex;align-items:center;gap:12px">${picture('occupations/artist', 120)}<div style="display:flex;flex-direction:column;gap:8px">${head('Say it to your friend:', 18)}<span class="x6-model" data-dk-box style="font-size:24px;line-height:30px">“I like ___ because ___.”</span>${head('I said it! Color the star.', 17)}</div>${star(56)}</div>`, 'data-t2-record="1"'));
  if (lv === 2) parts.push(look('My friend writes their name:'), block(`${hd(0, 'Draw the work you liked. Then say: “I like ___ because ___.”', 17)}${drawBox(160)}`, 'data-t2-record="1"', true));
  if (lv === 3) {
    const hw = Math.floor((IW - 12) / 2);
    const side = (lab) => `<div style="display:flex;flex-direction:column;gap:6px;width:${hw}px">${head(lab, 16)}${drawBox(170, '', hw)}${rowOf(likes.map(([p, s]) => rec(`${p ? picture(p, 60) : art(ART.likeIcon('shapes', 60))}${cap(s.replace('the ', ''), 14)}`, 3)), 4)}</div>`;
    parts.push(block(`${hd(0, 'Two works: draw each one. Circle what you like in each.', 17)}<div style="display:flex;gap:12px;flex:1 1 auto">${side('A friend’s work')}${side('An artist’s work')}</div>${head('Say: “I like this one because ___.”', 17)}`, 'data-t2-record="1"', true));
  }
  const teacher = [
    { label: 'How to use the page', text: 'Author’s chair: each child sits in a special chair and shares a page they made (a drawing, a book, a card); the class claps or gives a thumbs up, and the child colors the star. Gallery walk: lay out the children’s work (or hang art prints, and a picture book with pictures you love) and walk by quietly. ' + (lv === 1 ? 'Each child picks one friend’s work and circles what they like about it; the friend writes their own name on the line (or you help them).' : lv === 2 ? 'Each child picks one friend’s work, draws it and circles what they like; the friend writes their own name on the line (or you help them).' : 'Each child draws two works, a friend’s and an artist’s, and circles what they like in each.') + ' Then partners say "I like ___ because ___." Help with the words: "I like the bright colors because they look happy."' },
    NO_WRONG('Every child’s work and every kind word counts. Celebrate the class’s own books and pages as real writing.'),
  ];
  return { html: stack(parts, 8), meta: { share: ['author chair', lv === 3 ? 'two works' : 'one work'] }, teacher };
};

/* ================================================================ K-882 my name (PK4.IV.C.1, C.2) */
const NAME_ROW = 98;
MODES.myname = (lv, rng, ctx) => {
  const modelBox = (lab) => block(`<div style="display:flex;align-items:center;gap:14px">${art(ART.nameTag(70))}<div style="display:flex;flex-direction:column;gap:4px;flex:1 1 auto">${head(lab, 17)}${K.box(IW - 130, 60)}</div></div>`, 'data-t2-record="1"');
  const rows = [];
  // tall rows: a four-year-old's letters are 2-3 cm tall
  if (lv === 1) rows.push(['Trace your name.', NAME_ROW], ['Copy your name.', NAME_ROW]);
  if (lv === 2) rows.push(['Copy your name.', NAME_ROW], ['Write your name all by yourself.', NAME_ROW]);
  if (lv === 3) rows.push(['Write your name all by yourself.', NAME_ROW]);
  const parts = [modelBox(lv === 3 ? 'My name (I write it)' : 'My name (my teacher writes it)')];
  parts.push(block(rows.map(([s, h]) => `${head(s, 17)}${K.writeRow(IW, h)}`).join(''), 'data-t2-record="1"'));
  const bankRow = (letters, sz) => `<div style="display:flex;justify-content:space-between;width:${IW}px">${letters.map((l) => `<span class="x6-letter" data-dk-box data-t2-record="1" style="width:${sz}px;height:${sz}px;font-size:${Math.round(sz * 0.55)}px">${l}</span>`).join('')}</div>`;
  const up = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''), low = up.map((l) => l.toLowerCase());
  parts.push(block(`${head(lv === 1 ? 'Find the BIG first letter of your name. Color it.' : 'Color the first letter of your name. Circle the other letters of your name.', 17)}${[up.slice(0, 13), up.slice(13), low.slice(0, 13), low.slice(13)].map((r) => bankRow(r, 36)).join('')}`, 'data-t2-record="1"', lv === 3));
  if (lv === 3) parts.push(block(`<div style="display:flex;align-items:center;gap:10px">${head('My friend’s name (my friend writes it):', 17)}${K.box(300, 60)}</div>${head('Find your friend’s letters too. Put a dot on each one.', 16)}`, 'data-t2-record="1"'));
  parts.push(block(`${head('How I write today: circle one.', 17)}${rowOf(['scribble', 'mock', 'letters', 'name'].map((k) => rec(`${art(ART.writeStage(k, 70))}${cap({ scribble: 'scribbles', mock: 'pretend letters', letters: 'letters', name: 'my name' }[k], 14)}`, 3)), 6)}`, 'data-t2-record="1"', lv !== 3));
  const teacher = [
    { label: 'How to use the page', text: (lv === 3 ? 'The child writes their own name in the top box.' : 'Write the child’s first name (or nickname) in the top box: a capital letter first, then small letters, as the child will write it.') + (lv === 1 ? ' On the trace row, write the name again with a highlighter; the child traces it with a pencil, starting each letter at the top. Then the child copies it on the next row.' : lv === 2 ? ' The child copies it, then writes it alone on the last row.' : ' A friend writes their own name in the friend box; the child finds the friend’s letters in the letter bank too.') + ' In the letter bank, the child colors the first letter of their name' + (lv === 1 ? '.' : ' and circles its other letters.') + ' Last, circle with the child how they write today: scribbles, pretend letters, letters, or their name. Keep the page and do it again in a month to see the progress.' },
    NO_WRONG('Every name is right: this page shows where the child is today. Praise each step, from scribbles to letters.'),
  ];
  return { html: stack(parts, 8), meta: { rows: rows.map((r) => r[0].split(' ')[0].toLowerCase()) }, teacher };
};

/* ================================================================ K-883 label it: first sounds (PK4.IV.C.3) */
MODES.labelit = (lv, rng, ctx) => {
  const n = lv === 3 ? 2 : 4;
  let ws;
  for (let t = 0; t < 300; t++) { ws = take(rng, B.SPACE_WORDS, n); if (new Set(ws.map((w) => w[2])).size >= Math.min(n, 3)) break; }
  // the letters the words need, and three more, so the child listens for the sound (never only the answers)
  const need = [...new Set(ws.map((w) => w[2]).concat(lv === 2 ? ws.map((w) => w[3]) : []))];
  const letters = need.concat(take(rng, 'BDFGHLMNPRST'.split('').filter((l) => !need.includes(l)), 3)).sort();
  const bank = block(`<div style="display:flex;align-items:center;gap:10px">${head('Our letters:', 17)}${letters.map((l) => `<span class="x6-letter" data-dk-box data-t2-record="1" style="width:46px;height:46px;font-size:26px">${l}</span>`).join('')}</div>`, 'data-t2-record="1"', false, 'l2-card l2-cream');
  const keys = [];
  const cell = (w, i) => {
    keys.push(`${i + 1}. ${w[1]}: ${w[2]}${lv === 2 ? ' … ' + w[3] : ''}`);
    const boxes = lv === 2 ? `<div style="display:flex;align-items:center;gap:8px">${box('f' + (i + 1), w[2], 'first:' + w[1], 52)}<span class="x6-mark" data-dk-box style="font-size:30px;width:22px">_</span>${box('l' + (i + 1), w[3], 'last:' + w[1], 52)}</div>` : box('f' + (i + 1), w[2], 'first:' + w[1], 56);
    return K.card(`<div style="display:flex;align-items:center;gap:6px">${K.num(i + 1)}${picture(w[0], lv === 3 ? 140 : 160)}</div>${boxes}`, Math.floor((W - 12) / 2), 'auto', '', 'display:flex;flex-direction:column;align-items:center;gap:6px;padding:8px;flex:1 1 auto;justify-content:space-between;');
  };
  const grid = []; for (let i = 0; i < ws.length; i += 2) grid.push(`<div style="display:flex;gap:12px;flex:1 1 auto">${ws.slice(i, i + 2).map((w, j) => cell(w, i + j)).join('')}</div>`);
  const parts = [bank, `<div style="display:flex;flex-direction:column;gap:10px;flex:1 1 auto">${hd(0, lv === 2 ? 'Say the word. Write its first sound and its last sound.' : 'Say the word. What is its first sound? Write the letter.', 18)}${grid.join('')}</div>`];
  if (lv === 3) parts.push(block(`${hd(0, 'Draw your own space picture. Label it: write its first letter.', 17)}<div style="display:flex;gap:12px;align-items:stretch;flex:1 1 auto">${drawBox(180, '', IW - 80)}<div style="align-self:flex-end;line-height:0">${K.box(60, 60)}</div></div>`, 'data-t2-record="1"', true));
  const teacher = [
    { label: 'How to use the page', text: `Name each picture together first: ${ws.map((w) => w[1]).join(', ')}. Say each word slowly and stretch it: "sssun".` + ' Ask: "What sound do you hear first? Which letter makes that sound?" The children find it in "Our letters" and write it in the box' + (lv === 2 ? '; then they listen for the LAST sound ("sun … n") and write that letter in the second box.' : '.') + (lv === 3 ? ' Then each child draws a space picture of their own and writes the first letter of its name (write the whole word under it for them).' : '') + ' A capital or a small letter is fine.' },
    { label: 'Key', text: keys.join('\n') + (lv === 3 ? '\nDrawing: the child’s own picture and its first letter.' : '') },
  ];
  return { html: stack(parts, 8), meta: { words: ws.map((w) => w[1]) }, teacher };
};

/* ================================================================ K-884 count to 30 (PK4.V.A.1) */
MODES.count30 = (lv, rng, ctx) => {
  const kind = vNo(ctx) % 2 ? 'ice' : 'snow';
  const n = lv === 1 ? 20 : 30;
  const p = ART.countPath(n, kind, 640, lv === 1 ? 5 : 6, lv === 1 ? 40 : 34);
  const parts = [block(`${hd(0, lv === 1 ? 'Count with your teacher. Touch each one. Color 10 and 20.' : lv === 2 ? 'Count to 30 with your teacher. Touch each one. Color 10, 20 and 30.' : 'Start at the yellow circle. Count on with your teacher. Color where you stop.', 18)}<div style="display:flex;justify-content:center;margin:auto 0">${art(p.svg)}</div>`, 'data-t2-record="1"', true, 'l2-card', 'justify-content:flex-start;')];
  let start = null, stop = null;
  if (lv === 3) { start = rng.int(8, 16); stop = start + rng.int(5, 8); }
  const goals = lv === 1 ? [10, 20] : [10, 20, 30];
  parts.push(block(`${head(lv === 3 ? 'I counted on! Color a star each time.' : 'I counted all by myself! Color a star.', 17)}${rowOf(goals.map((g) => `<div style="display:flex;align-items:center;gap:6px">${cap(lv === 3 ? 'Try ' + (goals.indexOf(g) + 1) : 'to ' + g, 16)}${star(48)}</div>`), 10)}`, 'data-t2-record="1"'));
  const html = lv === 3 ? stack(parts, 8).replace(`data-tx6-seg="${start}"`, `data-tx6-seg="${start}" data-tx6-start-at="1" stroke-dasharray="0" style="fill:#F4C542"`) : stack(parts, 8);
  const teacher = [
    { label: 'How to use the page', text: 'Daily calendar count: count aloud together while each child touches one circle for each number. Go slowly past 10 and 20: those are the tricky turns ("… 19, 20, 21"). ' + (lv === 3 ? `Today, start at ${start} (the yellow circle): "Put your finger on ${start}. Count on with me: ${start + 1}, ${start + 2} …" Stop at ${stop}, and the children color ${stop}. Play it again with a new start: "Start at 14 …"` : `The children color ${goals.join(', ')}.`) + ' When a child counts alone without a slip, they color a star. Sing counting songs that go past 20 every morning.' },
    NO_WRONG('Counting aloud is the work here: watch and listen for each child, and note how far they count alone today.' + (lv === 3 ? ` (Today: start ${start}, stop ${stop}.)` : '')),
  ];
  return { html, meta: { count: [String(n)].concat(lv === 3 ? ['on from ' + start] : []) }, teacher };
};

/* ================================================================ K-885 which holds more (PK4.V.D.2) */
MODES.holdsmore = (lv, rng, ctx) => {
  const C = B.CONTAINERS;
  const np = lv === 1 ? 2 : lv === 2 ? 4 : 1;
  // np pairs, no container twice, each pair 2 or more ranks apart (a whole new try until all np are found)
  let pairs = [], used = new Set();
  for (let t = 0; t < 400; t++) {
    pairs = []; used = new Set();
    const order = rng.shuffle(C.slice());
    for (const a of order) { if (used.has(a[1])) continue; const b = order.find((c) => !used.has(c[1]) && c !== a && Math.abs(a[2] - c[2]) >= 2); if (!b) continue; used.add(a[1]); used.add(b[1]); pairs.push(a[2] > b[2] ? [a, b] : [b, a]); if (pairs.length === np) break; }
    if (pairs.length === np) break;
  }
  if (pairs.length !== np) throw new Error('K-885: no ' + np + ' pairs');
  const bigFirst = places(rng, np, 2);
  // the picture grows with what it holds; level 2's four cards are filled (about 100 to 140 px)
  const size = (c, k) => Math.round((lv === 2 ? 110 : lv === 3 ? 124 : 70) + c[2] * k);
  const keys = [];
  const pairCard = (pr, i, w, k) => {
    const ord = bigFirst[i] ? pr : [pr[1], pr[0]];
    keys.push(`${i + 1}. the ${pr[0][1]} (not the ${pr[1][1]})`);
    const opts = ord.map((c) => `<span class="t2-pick" data-dk-box data-c3-opt="${esc(c[1])}" data-c3-right="${c === pr[0] ? 1 : 0}" data-tx6-r="${c[2]}" style="padding:4px;flex-direction:column;gap:2px;justify-content:flex-end">${picture(c[0], size(c, k))}${cap(c[1], 15)}</span>`);
    // level 2 (a half-width card): the number above, the two pictures big below it (about 104 to 136 px)
    if (lv === 2) return K.card(`<div style="display:flex;flex-direction:column;align-items:flex-start;gap:2px;width:100%">${K.num(i + 1)}${item('h' + (i + 1), pr[0][1], pr.map((c) => c[1]).join('/'), opts.join(''), 'gap:14px;align-items:flex-end;margin:0 auto').replace('data-c3-item=', 'data-tx6-rank="1" data-c3-item=')}</div>`, w, 'auto', '', 'display:flex;align-items:center;padding:6px 8px;flex:1 1 auto;');
    return K.card(`<div style="display:flex;align-items:flex-end;gap:10px;width:100%">${K.num(i + 1)}${item('h' + (i + 1), pr[0][1], pr.map((c) => c[1]).join('/'), opts.join(''), 'gap:20px;align-items:flex-end;margin:0 auto').replace('data-c3-item=', 'data-tx6-rank="1" data-c3-item=')}</div>`, w, 'auto', '', 'display:flex;align-items:center;padding:8px 10px;flex:1 1 auto;');
  };
  const parts = [];
  if (lv === 1) parts.push(`<div style="display:flex;flex-direction:column;gap:10px;flex:1 1 auto">${hd(0, 'Which one holds more? Circle it.', 19)}${pairs.map((p, i) => pairCard(p, i, W, 13)).join('')}</div>`);
  if (lv === 2) { const hw = Math.floor((W - 10) / 2); parts.push(`<div style="display:flex;flex-direction:column;gap:10px;flex:1 1 auto">${hd(0, 'Which one holds more? Circle it.', 19)}${[0, 2].map((r) => `<div style="display:flex;gap:10px;flex:1 1 auto">${pairs.slice(r, r + 2).map((p, j) => pairCard(p, r + j, hw, 4)).join('')}</div>`).join('')}</div>`); }
  let three = null;
  if (lv === 3) {
    parts.push(`<div style="display:flex;flex-direction:column;gap:8px">${hd(0, 'Which one holds more? Circle it.', 18)}${pairCard(pairs[0], 0, W, 9)}</div>`);
    for (let t = 0; t < 500; t++) { const c = take(rng, C.filter((x) => !used.has(x[1])), 3).sort((a, b) => a[2] - b[2]); if (c[1][2] - c[0][2] >= 2 && c[2][2] - c[1][2] >= 2) { three = c; break; } }
    const ord = derangedByCopy(ctx, 3).map((i) => three[i - 1]);
    keys.push(`2. ${three.map((c, i) => `${c[1]} ${i + 1}`).join(', ')} (1 = holds the least)`);
    parts.push(block(`${hd(2, 'Put them in order: write 1 under the one that holds the least, then 2, then 3 under the one that holds the most.', 17)}<div style="display:flex;justify-content:space-around;align-items:flex-end;margin:auto 0">${ord.map((c, i) => col(`${picture(c[0], 130 + c[2] * 10)}${cap(c[1], 15)}${box('o' + (i + 1), String(three.indexOf(c) + 1), 'order:' + c[1], 48)}`, 4, 'justify-content:flex-end')).join('')}</div>`, '', true));
  }
  const teacher = [
    { label: 'How to use the page', text: 'At the sand or water table, pour from one real container into another: "Will all the water from the cup fit in the bucket? Will the bucket’s water fit in the cup?" Use the words "holds more", "holds less", "full", "empty". Then name the pictures: the children circle the one that holds more' + (lv === 3 ? ', and put three in order from the one that holds the least (1) to the one that holds the most (3).' : '.') },
    { label: 'Key', text: keys.join('\n') },
  ];
  return { html: stack(parts, 8), meta: { pairs: pairs.map((p) => p[0][1] + '>' + p[1][1]).concat(three ? [three.map((c) => c[1]).join('<')] : []) }, teacher };
};

/* ================================================================ K-886 my day (PK4.V.D.4, PK4.VII.A.3) */
MODES.myday = (lv, rng, ctx) => {
  const n = lv === 2 ? 5 : 3;
  let pick;
  for (let t = 0; t < 300; t++) { pick = take(rng, B.DAY, n); if (B.TIMES.every((x) => pick.some((d) => d[2] === x)) && (lv !== 3 || !pick.some((d) => ['breakfast/cereal', 'around the house/bed', 'around the house/alarm_clock'].includes(d[0])))) break; }
  // shown in a mixed order (never the order of the day)
  pick = copyOrder(rng, ctx, pick, (d) => d[2] === 'morning');
  const legend = block(`<div style="display:flex;align-items:center;justify-content:space-around">${B.TIMES.map((t) => `<div style="display:flex;align-items:center;gap:6px">${art(ART.skyIcon(t, 44))}${cap(t, 16)}</div>`).join('')}</div>`, 'data-t2-record="1"', false, 'l2-card l2-cream');
  const rows = pick.map((d, i) => K.card(`<div style="display:flex;align-items:center;gap:10px;width:100%">${K.num(i + 1)}${picture(d[0], lv === 2 ? 70 : 82)}${rd(d[1], 200, 17)}${item('t' + (i + 1), d[2], d[1], B.TIMES.map((t) => opt(t, t === d[2], art(ART.skyIcon(t, lv === 2 ? 48 : 58)), 4)).join(''), 'margin-left:auto;gap:8px')}</div>`, W, 'auto', '', `display:flex;align-items:center;padding:${lv === 2 ? 3 : 6}px 10px;flex:1 1 auto;`));
  const parts = [legend, `<div style="display:flex;flex-direction:column;gap:6px;flex:1 1 auto">${hd(0, 'Leo’s day: when does he do it? Circle the time.', 18)}${rows.join('')}</div>`];
  let lunch = null;
  if (lv === 3) {
    const lq = byCopy(B.LUNCH_ORDER, ctx);
    lunch = { q: lq.q, right: lq.right[rng.int(0, lq.right.length - 1)], wrong: lq.wrong[rng.int(0, lq.wrong.length - 1)] };
    const at = rng.int(0, 1);
    const o = at ? [lunch.wrong, lunch.right] : [lunch.right, lunch.wrong];
    parts.push(block(`<div style="display:flex;align-items:center;gap:12px">${picture('classroom/lunchbox', 64)}${head(lunch.q + ' Circle it.', 17)}${item('lunch', lunch.right[1], lunch.q, o.map((x) => opt(x[1], x === lunch.right, `${picture(x[0], 66)}${cap(x[1], 14)}`, 4)).join(''), 'margin-left:auto;gap:10px')}</div>`));
    parts.push(block(`${head('My birthday is in … Color your month.', 17)}<div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:space-between">${B.MONTHS.map((m) => `<span class="c3-chip" data-dk-box data-t2-record="1" style="width:96px;justify-content:center;font-size:16px">${m}</span>`).join('')}</div>`, 'data-t2-record="1"'));
  }
  const teacher = [
    { label: 'How to use the page', text: 'Talk about the parts of a day with the three skies: morning (the sun comes up), afternoon (the sun is high, after school), night (the moon and stars). Read each line about Leo; ask "When does Leo do that?" The children circle the sky. Then ask about their own day: "What do you do in the morning? After school? At night?"' + (lv === 3 ? ' Read the lunch question: the children circle what comes before or after lunch. Last, read the months aloud; each child colors their birthday month (help them find it), and you can add a family holiday on the same strip.' : '') },
    { label: 'Key', text: pick.map((d, i) => `${i + 1}. ${d[1]} → ${d[2]}`).join('\n') + (lunch ? `\n${lunch.q} → ${lunch.right[1]}\nBirthday month: the child’s own.` : '') },
  ];
  return { html: stack(parts, 8), meta: { day: pick.map((d) => d[2]) }, teacher };
};

/* ================================================================ K-887 like me, different from me (PK4.VII.A.1) */
MODES.likeme = (lv, rng, ctx) => {
  const names = byCopy(B.FRIEND_NAMES, ctx, lv - 1);
  // the features compared: the drawn children are built to match the same / different pattern of the copy
  const g = names[2];
  // (only colors a four-year-old names apart at print size: no teal beside green, no auburn beside brown, no khaki beside brown)
  const FEAT = [['hairColor', 'Hair color', ['black', 'blond', 'red']],
    g === 'f' ? ['hair', 'Hair style', ['pony', 'puffs', 'braids', 'bun']] : ['bottomColor', 'Pants color', ['denim', 'khaki', 'dark']],
    ['top', 'Shirt color', ['red', 'yellow', 'blue', 'green']]];
  const same = copyOrder(rng, ctx, [true, false, rng.int(0, 1) === 1], (x) => x);
  const base = ART.looksFor(rng, [g, g]);
  // pants on both (the boys compare pants); a boy's hair is short and uncovered (his hair color must show)
  const a = Object.assign({}, base[0], { bottom: 'pants' }, g === 'm' ? { hair: 'short' } : {}), b = Object.assign({}, base[1], { bottom: 'pants' }, g === 'm' ? { hair: 'short' } : {});
  FEAT.forEach(([k, , vals], i) => { const v = rng.shuffle(vals.slice()); a[k] = v[0]; b[k] = same[i] ? v[0] : v[1]; });
  const rows = FEAT.map(([k, lab], i) => `<div style="display:flex;align-items:center;gap:10px">${K.num(i + 1)}${cap(lab, 17)}${item('f' + (i + 1), same[i] ? 'same' : 'different', `${k}:${a[k]}/${b[k]}`, ['same', 'different'].map((s) => opt(s, (s === 'same') === same[i], `${art(ART.sameIcon(s, 56))}${cap(s, 14)}`, 4)).join(''), 'margin-left:auto;gap:14px')}</div>`);
  const parts = [block(`${hd(0, `${names[0]} and ${names[1]}: the same or different? Circle it.`, 18)}<div style="display:flex;align-items:center;gap:12px"><div data-dk-box style="position:relative;line-height:0">${art(ART.twoKids([a, b], 230))}</div><div style="display:flex;flex-direction:column;gap:8px;flex:1 1 auto">${rows.join('')}</div></div><div style="display:flex;justify-content:space-around;width:230px">${cap(names[0], 16)}${cap(names[1], 16)}</div>`, '', false)];
  if (lv === 1) parts.push(block(`${hd(0, 'Me and a friend: draw us. Tell one thing that is the same.', 17)}<div style="display:flex;gap:12px;flex:1 1 auto">${['me', 'my friend'].map((s) => drawBox(220, s, Math.floor((IW - 12) / 2))).join('')}</div>`, 'data-t2-record="1"', true));
  if (lv >= 2) {
    const hs = take(rng, B.HELLOS.slice(1), 3);
    parts.push(block(`${head('We say hello in many ways! How do you say hello at home? Circle it.', 17)}${rowOf([B.HELLOS[0]].concat(hs).map(([h, l]) => rec(`<span class="x6-say" data-dk-box style="width:120px">${esc(h)}</span>${cap(l, 14)}`, '6px 4px')), 6)}`, 'data-t2-record="1"'));
  }
  if (lv === 2) parts.push(block(`${head('What do you eat for breakfast? Circle it. Ask a friend: the same or different?', 17)}${rowOf(take(rng, B.BREAKFASTS, 5).map(([p, s]) => rec(`${picture(p, 92)}${cap(s, 15)}`, 4)), 6, 'flex:1 1 auto')}`, 'data-t2-record="1"', true));
  if (lv === 3) parts.push(block(`${hd(0, 'Me and a friend: draw one thing that is the same and one thing that is different.', 17)}<div style="display:flex;gap:12px;flex:1 1 auto">${['the same', 'different'].map((s) => drawBox(170, s, Math.floor((IW - 12) / 2))).join('')}</div>`, 'data-t2-record="1"', true));
  const teacher = [
    { label: 'How to use the page', text: `Look at ${names[0]} and ${names[1]} together. For each row, ask: "Is it the same or different?" The children circle the two matching circles for the same, the circle and the triangle for different.` + (lv === 1 ? ' Then partners look at each other, draw themselves side by side, and tell one thing that is the same.' : lv === 2 ? ' Then read the hellos aloud (say each one): each child circles how they say hello at home (add a language the page does not show). Then talk about breakfast: families eat different foods, and all of them are good.' : ' Read the hellos aloud and let each child circle theirs. Then partners draw one thing that is the same about them and one thing that is different (a favorite food, a game, a language).') },
    { label: 'Say it kindly', text: 'We are all alike in some ways and different in others, and every family’s ways are good. Talk about hair, clothes, foods, games and languages; keep it kind and never make one way the "normal" one.', small: true },
    { label: 'Key', text: FEAT.map(([, lab], i) => `${i + 1}. ${lab}: ${same[i] ? 'the same' : 'different'}`).join('\n') + '\nThe rest: no wrong answer (the child’s own family and friend).' },
  ];
  return { html: stack(parts, 8), meta: { names: names.slice(0, 2), same: same.map((x) => (x ? 'same' : 'different')) }, teacher };
};

/* ================================================================ K-888 our pretend bakery (PK4.VII.B.2, PK4.VIII.C.1) */
MODES.bakery = (lv, rng, ctx) => {
  const roles = block(`${head('Our bakery! Circle the role you play today.', 17)}${rowOf(B.ROLES.map(([p, s]) => rec(`${picture(p, 76)}${cap(s, 16)}`, 4)), 10)}`, 'data-t2-record="1"');
  const parts = [roles];
  const keys = [];
  let list = null;
  if (lv < 3) {
    list = take(rng, B.BAKERY, lv === 1 ? 2 : 3);
    const row = (x, i) => `<div style="display:flex;align-items:center;gap:14px">${K.num(i + 1)}${picture(x[0], 88)}${art(ART.priceTag(x[2], 110))}<div data-c3-item="pay${i + 1}" data-c3-key="${x[2]}" data-tx6-q="price:${x[1]}" style="display:flex;gap:8px;margin-left:auto">${Array.from({ length: 5 }, () => art(ART.coinBlank(52))).join('')}</div></div>`;
    list.forEach((x) => keys.push(`${x[1]}: ${x[2]} coin${x[2] > 1 ? 's' : ''}`));
    parts.push(block(`${hd(0, 'My shopping card: pay one coin for each dot. Color the coins you pay.', 17)}${list.map(row).join('')}`, '', true, 'l2-card', 'justify-content:space-around;'));
  } else {
    // can you buy both with 5 coins?
    const pairs = [];
    for (let t = 0; t < 400 && pairs.length < 2; t++) { const p = take(rng, B.BAKERY, 2); const ok = p[0][2] + p[1][2] <= 5; if (pairs.length === 1 && (pairs[0].ok === ok)) continue; pairs.push({ p, ok }); }
    const ordered = rng.shuffle(pairs);
    parts.push(block(`<div style="display:flex;align-items:center;gap:10px">${head('You have 5 coins:', 17)}${Array.from({ length: 5 }, () => art(ART.coin(36))).join('')}</div>${head('Can you buy both? Count the dots. Circle yes or no.', 17)}` +
      ordered.map((q, i) => { keys.push(`${i + 1}. ${q.p[0][1]} (${q.p[0][2]}) + ${q.p[1][1]} (${q.p[1][2]}) = ${q.p[0][2] + q.p[1][2]} coins: ${q.ok ? 'yes' : 'no'}`); return `<div style="display:flex;align-items:center;gap:10px">${K.num(i + 1)}${q.p.map((x) => col(`${picture(x[0], 80)}${art(ART.priceTag(x[2], 92))}`, 2)).join('')}${item('both' + (i + 1), q.ok ? 'yes' : 'no', 'both:' + q.p.map((x) => x[1] + '=' + x[2]).join('+'), ['yes', 'no'].map((s) => opt(s, (s === 'yes') === q.ok, `${art(A.smiley(s === 'yes' ? 'good' : 'not', 48))}${cap(s, 15)}`, 4, 'min-width:66px')).join(''), 'margin-left:auto;gap:10px')}</div>`; }).join(''), '', true));
  }
  const nw = lv === 3 ? 2 : 1;
  const needs = B.BAKERY.filter((x) => x[3] === 'need'), wants = B.BAKERY.filter((x) => x[3] === 'want');
  const asks = lv === 3 ? rng.shuffle(['need', 'want']) : ['need'];
  const nwRows = asks.map((k, i) => { const nd = rng.pick(needs), wn = rng.pick(wants); const right = k === 'need' ? nd : wn; const o = rng.int(0, 1) ? [nd, wn] : [wn, nd]; keys.push(`Circle the ${k}: ${right[1]}`); return `<div style="display:flex;align-items:center;gap:10px">${head(`Circle the ${k}.`, 17)}${item('nw' + (i + 1), right[1], k + ':' + nd[1] + '/' + wn[1], o.map((x) => opt(x[1], x === right, `${picture(x[0], 70)}${cap(x[1], 14)}`, 4)).join(''), 'gap:12px')}</div>`; });
  parts.push(block(`${hd(0, 'A need is something we must have. A want is nice to have.', 16)}<div style="display:flex;justify-content:space-around">${nwRows.join('')}</div>`));
  const teacher = [
    { label: 'How to use the page', text: 'Dramatic play: set up the bakery corner with play bread, cupcakes, cookies, a cash register, play coins and bags. Children take roles (baker, shopper, cashier) and act out a trip to a store: the shopper chooses, the cashier says the price, the shopper pays one coin for each dot, the cashier says "Thank you!" and hands over the bag. Each child circles their role.' + (lv < 3 ? ' On the shopping card, the child colors one coin for each dot on the price tag.' : ' With 5 coins, the shopper decides: "Can I buy both?" Count the dots together.') + ' Then talk about needs (food like bread and milk) and wants (treats like a cupcake): we buy needs first.' },
    { label: 'Key', text: keys.join('\n') + '\nRole: the child’s own.' },
  ];
  return { html: stack(parts, 8), meta: { items: (list || []).map((x) => x[1]).concat(lv === 3 ? ['5 coins'] : []) }, teacher };
};

/* ================================================================ K-889 our tablet time (PK4.X.A.1, A.2, A.5) */
MODES.tablet = (lv, rng, ctx) => {
  const tools = lv === 1 ? take(rng, B.TOOLS, 2) : rng.shuffle(B.TOOLS.slice());
  const grown = ART.grownLook(rng), look = ART.looks(rng, 1)[0];
  // (two rows: either order, so the line does not always cross; four rows: never straight across)
  const perm = tools.length === 2 ? rng.shuffle([0, 1]) : deranged(rng, tools.length).map((x) => x - 1);
  const rowH = lv === 1 ? 92 : 68, ps = lv === 1 ? 80 : 60;
  const toolPic = (t) => (t[0].startsWith('art:') ? art(ART.headphones(ps)) : picture(t[0], ps));
  const rows = tools.map((t, i) => {
    const r = tools[perm[i]];
    return `<div style="display:flex;align-items:center;justify-content:space-between;width:${IW}px"><div data-c3-item="m${i + 1}" data-c3-key="${esc(t[3])}" data-tx6-q="tool:${esc(t[1])}">${K.card(`${toolPic(t)}${cap(t[1], 16)}<span class="x6-dot" data-dk-box style="margin-left:auto"></span>`, 230, rowH, '', 'display:flex;align-items:center;gap:10px;padding:0 10px;')}</div>${K.card(`<span class="x6-dot" data-dk-box></span>${art(ART.doIcon(r[2], ps))}${cap(r[3], 15)}`, 290, rowH, '', 'display:flex;align-items:center;gap:8px;padding:0 10px;')}</div>`;
  });
  const parts = [block(`${hd(1, 'What does it help us do? Draw a line.', 18)}<div style="display:flex;flex-direction:column;gap:${lv === 1 ? 14 : 6}px">${rows.join('')}</div>`, '', lv === 1, 'l2-card', 'justify-content:space-around;')];
  const steps = B.TABLET_STEPS;
  let order = null;
  if (lv < 3) parts.push(block(`${hd(2, 'My tablet steps. Color a star for each step you do.', 17)}<div style="display:flex;justify-content:space-between">${steps.map(([k, s]) => col(`${art(ART.stepIcon(k, grown, look, 84))}<span class="x6-say" data-dk-box style="width:146px;font-size:14px;line-height:18px">${esc(s)}</span>${star(34)}`, 3, 'width:150px')).join('')}</div>`, 'data-t2-record="1"', true));
  else {
    order = derangedByCopy(ctx, 4, 5);
    parts.push(block(`${hd(2, 'The tablet steps are mixed up. Write 1, 2, 3, 4 to put them in order.', 17)}<div style="display:flex;justify-content:space-between">${order.map((k, i) => col(`${art(ART.stepIcon(steps[k - 1][0], grown, look, 84))}<span class="x6-say" data-dk-box style="width:146px;font-size:14px;line-height:18px">${esc(steps[k - 1][1])}</span>${box('st' + (i + 1), String(k), 'step:' + steps[k - 1][0], 44)}`, 3, 'width:150px')).join('')}</div>`, '', true));
  }
  const at = rng.int(0, 1);
  const so = [['tell', 'Tell a grown-up.'], ['secret', 'Keep it a secret.']];
  const sOpts = (at ? [so[1], so[0]] : so).map(([k, s]) => opt(k, k === 'tell', `${art(ART.stepIcon(k, grown, look, 92))}${cap(s, 15)}`, 4));
  parts.push(block(`<div style="display:flex;align-items:center;gap:12px">${K.num(3)}${rd('Something scary or strange pops up on the screen. What do you do? Circle it.', 230, 16)}${item('safe', 'tell', 'scary', sOpts.join(''), 'margin-left:auto;gap:12px')}</div>`));
  const teacher = [
    { label: 'How to use the page', text: 'Show the real tools one by one and name them: a tablet, a camera, a computer, headphones. Ask: "What does this help us do?" The children draw a line from each tool to what it helps us do. Each tool has many jobs; match the job it does best today.' + (lv < 3 ? ' Read the tablet steps; before each tablet time, the children follow them and color a star for each step.' : ' Read the four steps in a mixed order; the children number them in order.') + ' Read the last box: if anything scary or strange appears, the child tells a grown-up right away, never keeps it a secret, and is never in trouble for telling. Then each child opens and moves through the interactive version of this week’s sheet with you on the tablet: tap, drag, then close it.' },
    { label: 'Key', text: tools.map((t) => `${t[1]} → ${t[3]}`).join('\n') + (order ? `\nSteps: ${order.map((k, i) => `card ${i + 1} → ${k}`).join(', ')} (ask, open what the teacher opens, tap and drag, close)` : '') + '\nScary: tell a grown-up.' },
  ];
  return { html: stack(parts, 8), meta: { tools: tools.map((t) => t[1]) }, teacher };
};

/* ================================================================ K-890 we found out (PK4.X.A.3, A.4) */
MODES.foundout = (lv, rng, ctx) => {
  const q = byCopy(B.WONDER, ctx, lv - 1);
  const parts = [block(`<div style="display:flex;align-items:center;gap:14px">${picture(q.pic, 100)}<div style="display:flex;flex-direction:column;gap:4px">${head('Our class question:', 17)}<span class="x6-model" data-dk-box style="font-size:26px;line-height:32px">${esc(q.q)}</span></div></div>`, 'data-t2-record="1"', false, 'l2-card l2-cream'),
    block(`${hd(1, 'We looked it up with our teacher. How did we find out? Circle it.', 17)}${rowOf(B.LOOK_WHERE.map(([p, s]) => rec(`${picture(p, 72)}${cap(s, 15)}`, 4)), 8)}`, 'data-t2-record="1"'),
    block(`${hd(2, 'What did we find out? Draw it.', 17)}${drawBox(lv === 1 ? 200 : 130)}${head('My teacher adds my drawing to our class book on the computer.', 15)}`, 'data-t2-record="1"', true)];
  if (lv >= 2) parts.push(block(`<div style="display:flex;align-items:center;gap:12px">${K.num(3)}${art(ART2.bubble('…', 44))}${head('I told the class what we found out. Color the star.', 17)}${star(44)}</div>`, 'data-t2-record="1"'));
  if (lv === 3) parts.push(block(`${hd(4, 'My own question: I wonder …', 17)}${field('I wonder', IW, 46)}`, 'data-t2-record="1"'));
  const teacher = [
    { label: 'How to use the page', text: `Ask the class question aloud: "${q.q}" Ask: "How can we find out?" Look it up together: a book, a children’s website or video you open on the tablet, or ask a grown-up who knows. You hold the tablet and choose the site; the children watch, listen and point. Each child circles how we found out and draws what we learned. Take a photo of each drawing (or scan it) and add it to a class digital book or slide show; read it together on the screen.` + (lv >= 2 ? ' Each child tells the class one thing they found out and colors the star.' : '') + (lv === 3 ? ' Last, each child says a question of their own ("I wonder …"); write it on the line. Look one up next time.' : '') },
    { label: 'What we can find', text: q.found, small: true },
    NO_WRONG('This page records what the class found out together; each drawing is the child’s own.'),
  ];
  return { html: stack(parts, 8), meta: { question: q.q }, teacher };
};

/* ================================================================ K-891 our two flags (PK4.VII.D.1; texasOnly) */
MODES.flags = (lv, rng, ctx) => {
  const keys = [];
  const parts = [];
  const flagOpt = (k, right, px) => opt(k, right, art(ART.flag(k, px)), 4);
  if (lv < 3) {
    const asks = rng.shuffle([['texas', 'Circle the Texas flag.'], ['us', 'Circle the United States flag.']]);
    const n = lv === 1 ? 4 : 3;
    parts.push(block(`${hd(0, 'Listen. Circle the flag your teacher names.', 18)}${asks.map(([k, s], i) => { const others = take(rng, ['checkered', 'pennant'], n - 2); const o = rng.shuffle([k, k === 'texas' ? 'us' : 'texas'].concat(others)); keys.push(`${i + 1}. ${s} → ${k === 'texas' ? 'the Texas flag' : 'the United States flag'}`); // level 1: the line on top, the four flags big below it (no empty band); level 2: the line beside three flags
      if (lv === 1) return `<div style="display:flex;flex-direction:column;gap:4px">${`<div style="display:flex;align-items:center;gap:10px">${K.num(i + 1)}${rd(s, 420, 17)}</div>`}${item('f' + (i + 1), k, 'name:' + k, o.map((x) => flagOpt(x, x === k, 140)).join(''), 'justify-content:space-around;width:100%')}</div>`;
      return `<div style="display:flex;align-items:center;gap:10px">${K.num(i + 1)}${rd(s, 180, 16)}${item('f' + (i + 1), k, 'name:' + k, o.map((x) => flagOpt(x, x === k, 112)).join(''), 'margin-left:auto;gap:6px')}</div>`; }).join('')}`, '', false));
  } else {
    const qs = rng.shuffle([['texas', 'Which flag has one big star?'], ['us', 'Which flag has many stars and many stripes?']]);
    parts.push(block(`${hd(0, 'Look closely. Circle the flag.', 18)}${qs.map(([k, s], i) => { keys.push(`${i + 1}. ${s} → ${k === 'texas' ? 'the Texas flag' : 'the United States flag'}`); const o = rng.int(0, 1) ? ['texas', 'us'] : ['us', 'texas']; return `<div style="display:flex;align-items:center;gap:10px">${K.num(i + 1)}${rd(s, 240, 17)}${item('q' + (i + 1), k, 'look:' + s, o.map((x) => flagOpt(x, x === k, 110)).join(''), 'margin-left:auto;gap:16px')}</div>`; }).join('')}`));
  }
  if (lv >= 2) {
    const sw = (c, lab) => `<div style="display:flex;align-items:center;gap:6px"><span data-dk-box style="display:inline-block;width:26px;height:26px;border-radius:50%;border:2px solid ${T.ink};background:${c}"></span>${cap(lab, 15)}</div>`;
    parts.push(block(`${hd(0, 'Color the Texas flag: a blue stripe, a white star, a white stripe and a red stripe.', 17)}<div style="display:flex;align-items:center;gap:16px;flex:1 1 auto">${col(`${art(ART.flag('texas', 110))}${cap('Look at it.', 15)}`, 2)}${art(ART.texasOutline(320))}<div style="display:flex;flex-direction:column;gap:10px">${sw('#002868', 'blue')}${sw('#FFFFFF', 'white')}${sw('#BF0A30', 'red')}</div></div>`, 'data-t2-record="1"', true));
  } else parts.push(block(`<div style="display:flex;align-items:center;gap:14px;margin:auto 0">${art(ART.flag('us', 130))}${art(ART.flag('texas', 130))}${head('Where do you see our two flags? At school, at the post office … Tell a friend.', 18)}</div>`, 'data-t2-record="1"', true));
  const teacher = [
    { label: 'How to use the page', text: 'Show the real flags (or large pictures) and name them: "This is the United States flag. This is the Texas flag." ' + (lv < 3 ? 'Read each line; the children circle the flag you name. The other flags on the page (a checkered flag, used at races, or a pennant) are neither one.' : 'Look closely together: the Texas flag has ONE big white star on a blue stripe, a white stripe and a red stripe; the United States flag has many stars (50) and many stripes (13). Read each question; the children circle the flag.') + (lv >= 2 ? ' Then the children color the Texas flag, looking at the small flag: blue, white and red (the star and the top stripe stay white).' : ' Then talk about where we see the two flags: at school, at the post office, at the library.') },
    { label: 'Key', text: keys.join('\n') + (lv >= 2 ? '\nColoring: the stripe by the pole blue with a white star, the top stripe white, the bottom stripe red.' : '') },
  ];
  return { html: stack(parts, 8), meta: { flags: keys.map((k) => k.split('→ ')[1]) }, teacher };
};

module.exports = { MODES, CSS };
