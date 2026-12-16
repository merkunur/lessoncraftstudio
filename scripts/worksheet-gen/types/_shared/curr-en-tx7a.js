/**
 * curr-en-tx7a.js — the factory of the English Texas batch TX7a (Daily Teaching System, 2026-12-16): twelve objectives a
 * native and pedagogical review of the Texas checklist pages found only partly taught (lcs-stage-d/stage-f/curr-en/tx7/
 * LINES-TX7.md lines 1-9, 31-33): ELAR Kindergarten (spelling CCVC words, the problem and solution of a story, choosing and
 * reading books on one's own), ELAR grade 3 (word partners in a text, monitoring comprehension, poems, the author's tools,
 * first or third person, writing a poem, pronoun cases) and two pre-K outcomes (new words from a read-aloud, simple
 * scientist tools). Ids K-892 … K-896 (K-895 and K-896 are pre-K pages the pre-K theme units hand out, as K-870 … K-891 of
 * batch TX6 are) and G3-956 … G3-962. American English only (another locale refuses); themeless; PDF only. Every text,
 * question and picture stands in the banks data/curr-en/tx7a-k.js and tx7a-g3.js (merged by data/curr-en/tx7a.js).
 *
 * The page is built by the TX4 factory (curr-en-tx4.js: buildPage with this batch's own bank), which is not changed: its
 * parts (a box to learn from, picture choices, a place to draw) stand as they are. The parts below are new and are added to
 * the TX4 part table under names that start with x7 (no TX4 or TX5 bank uses them, so their pages never reach them):
 *   x7sbox     K: a picture over one sound box for each sound; the first letters printed gray to trace (level 1: the
 *              blend, level 2: the first letter, level 3: none); the teacher says each word (the key: the word)
 *   x7strip    K: a four-picture story in order, each picture with its sentence (the teacher reads)
 *   x7text     K: the same story as a text the teacher reads (levels 2 and 3, where the pictures are mixed up)
 *   x7prob     K: which picture shows the problem, which shows how it was solved (two or three pictures each)
 *   x7ord      K: the pictures mixed up; the child writes 1, 2, 3 (4) under them
 *   x7two      K: two boxes to draw the problem and the solution, each with a row for the teacher to write the child's words
 *   x7why      K: how I chose my book: four pictures to circle (no right or wrong)
 *   x7log      K: a reading log: a row a day, a book to color, a minute box to color for each minute read (the week's
 *              goal starred), a face to circle; level 2 adds the first word of the title
 *   x7fav      K: my favorite book: draw it or say a sentence the teacher writes
 *   x7vocab    pre-K: a new word the teacher reads, two big pictures (one shows the word); level 2 adds a row where the
 *              teacher writes the child's sentence, level 3 five stars to color each time the child uses the word
 *   x7lens     pre-K: draw what the hand lens shows, big
 *   x7bal      pre-K: the two things put on a real balance, drawn on each side; the child circles the side that went down
 *   x7kinds    G3: a sentence with bold word partners; the child circles what kind they are (five chips, always in order)
 *   x7wtext    G3: a story with five underlined word partners, each numbered
 *   x7pairs    G3: each word partner of the story: what kind (five chips); level 2 also what one word means there
 *   x7hg       G3: a sentence for each meaning of the story's homograph; the idiom said in plain words
 *   x7mtext    G3: a text with numbered stop signs where understanding may break down
 *   x7stops    G3: each stop: the reader's trouble, and the fix that works (four chips, always in order)
 *   x7mkey     G3: the marks to annotate the text with
 *   x7mq       G3: questions answered by fixing a stop (each with its evidence in the text)
 *   x7myq, x7before, x7after   G3: the child's own question and answer, what one knows before, a wrong idea fixed after
 *   x7poems    G3: one to three poems (stanzas side by side from level 2); level 1 a letter box after each line; from level
 *              2 the rhyme scheme of each poem circled in its card
 *   x7pq       G3: questions about the poems: the rhyme scheme, stanzas, lines, the sound word, the alliteration, the
 *              repeated line (every key computed from the poem printed)
 *   x7hear     G3: what a sound word makes the reader hear (a sentence)
 *   x7tool     G3: a passage with one bold phrase: which tool (imagery, simile, onomatopoeia); level 2 also why
 *   x7para     G3: a paragraph with the three tools unmarked: find each one
 *   x7explain  G3: why the author used one tool (a sentence); a plain sentence rewritten with a simile
 *   x7pov      G3: a passage: first or third person; level 2 also who tells it (its clue words circled in the passage)
 *   x7rewrite  G3: first-person sentences written again in the third person (the key: the sentence)
 *   x7plan     G3: the poem plan: a topic to circle, sense words in four boxes, a rhyme pattern with rhyming pairs
 *   x7couplet  G3: couplets to finish with a word from a bank (one word rhymes AND makes sense)
 *   x7model    G3: a model poem with its tools named
 *   x7write    G3: the writing page (a second child page): title, stanzas, the craft checklist, the feeling for the reader
 *   x7blanks   G3: a short paragraph with numbered blanks; a pronoun to circle for each (two or three choices)
 *   x7psort    G3: a sentence with a bold pronoun: does it do the action, receive it, or show who owns something
 *   x7draft    G3: a draft with wrong pronoun cases: each wrong word and the right one written (the key: exactly the errors)
 *
 * Drawn pictures (curr-en-tx7a-art.js): a bank names one as 'x7art:<name>=<word>'; while a TX7a page is built the kit's
 * picture box draws it inline in place of a library file. Kindergarten and pre-K: the teacher reads every word aloud.
 *
 * Every page runs dk-kinder's page check (the stack 620-740 px, nothing colliding or running out of its card), the DE-3c
 * check, TX4's in-page check (read for this batch's root), TX6's pre-K size check on the two pre-K pages, and
 * tx7aVerifyInPage below. Gate: qa/verify-curr-en-tx7a.js.
 */
'use strict';
const DK = require('./dk-kinder.js');
const X = require('./curr-en-t3-kit.js');
const TX4 = require('./curr-en-tx4.js');
const TX6 = require('./curr-en-tx6.js');
const ART = require('./curr-en-tx7a-art.js');
const LK = require('./lit-de-3c-kit.js');
const BANK = require('../../data/curr-en/tx7a.js');
const { K, A, T, W, IW, esc, vNo, chipItem, block, places, placed, teacherPage } = X;

const GEN = TX4.GEN;
const GRADE = TX4.GRADE;
const PREK = new Set(['K-895', 'K-896']);
const take = (rng, a, n) => rng.shuffle(a.slice()).slice(0, n);
/** this copy's entry of a list; level L starts L - 1 further on (the three levels of one copy number differ) */
const pickCopy = (list, ctx, lv) => list[(vNo(ctx) - 1 + (lv - 1)) % list.length];
const head = (s, size = 17) => K.head(s, '', `font-size:${size}px;line-height:${size + 4}px`);
const ITAL_RE = /(^|[\s(“‘])_([A-Z][^_]*?)_(?=[\s.,;:!?)”’]|$)/g;
/** text with **bold**, [[word|n]] (an underlined word partner with its number) and {n} (a stop sign) */
const rich = (s) => esc(s)
  .replace(/\[\[([^|\]]+)\|(\d)\]\]/g, '<b class="t3-b x7-u" data-x7-mark="$2">$1</b><span class="x7-tag">$2</span>')
  .replace(/\{(\d)\}/g, '<span class="x7-stop" data-x7-stop="$1">$1</span>')
  .replace(/\*\*([^*]+)\*\*/g, '<b class="t3-b">$1</b>')
  .replace(ITAL_RE, '$1<i>$2</i>');
/** the words of a text as printed (marks taken out) */
const plain = (s) => String(s).replace(/\[\[([^|\]]+)\|\d\]\]/g, '$1').replace(/\{\d\}/g, '').replace(/\*\*/g, '').replace(ITAL_RE, '$1$2').replace(/\s+/g, ' ').trim();
const ln = (text, w, size, attrs = '') => `<span class="t2-read" data-dk-box data-tx-line="1"${attrs ? ' ' + attrs : ''} style="width:${Math.round(w)}px;font-size:${size}px;line-height:${size + 6}px;display:inline-block">${rich(text)}</span>`;
const row1 = (n, inner, attrs = '') => K.card(`<div style="display:flex;align-items:center;gap:12px;width:100%">${K.num(n)}${inner}</div>`, W, 'auto', attrs, 'display:flex;align-items:center;padding:5px 14px;flex:1 1 auto;');
const list = (rows, attrs, gap = 6) => `<div ${attrs} style="display:flex;flex-direction:column;gap:${gap}px;flex:1 1 auto;width:${W}px">${rows.join('')}</div>`;
const partHead = (st, s) => (st.numbered ? X.part(++st.partNo, s, 17) : X.lead(s, 17));
const hrow = (inner, gap = 10, extra = '') => `<div style="display:flex;align-items:center;gap:${gap}px;${extra}">${inner}</div>`;
const vcol = (inner, gap = 5, extra = '') => `<div style="display:flex;flex-direction:column;gap:${gap}px;align-items:flex-start;${extra}">${inner}</div>`;
const small = (s, size = 14, extra = '') => K.small(s, '', `font-size:${size}px;line-height:${size + 4}px;${extra}`);
const word = (s, size = 22, extra = '') => `<span class="t2-word" data-dk-box style="font-size:${size}px;line-height:${size + 6}px;${extra}">${esc(s)}</span>`;
const calcAttr = (o) => `data-tx-calc="${esc(JSON.stringify(o))}"`;
const ROW_IN = IW - 28 - 12;
const CHIP = (w) => Math.round(String(w).length * 9.2 + 40);
const chipsW = (opts) => opts.reduce((a, o) => a + CHIP(o), 0) + 12 * (opts.length - 1);
/** chips in a fixed order (the same labels on every row): small (14 px) where five must fit a row */
const smallChip = (w, right) => `<span class="c3-chip" data-dk-box data-c3-opt="${esc(w)}" data-c3-right="${right ? 1 : 0}" style="height:32px;padding:0 10px;font-size:14px;border-radius:16px">${esc(w)}</span>`;
const SCHIP = (w) => Math.round(String(w).length * 7.4 + 24);
const fixedRow = (id, labels, key, smallChips = false, extra = '') => `<div data-tx-fixed="1" data-c3-item="${esc(id)}" data-c3-key="${esc(key)}" style="display:flex;align-items:center;gap:${smallChips ? 8 : 12}px;flex-shrink:0;flex-wrap:nowrap;${extra}">${labels.map((w) => (smallChips ? smallChip(w, w === key) : K.chip(w, w === key))).join('')}</div>`;
/** check-box options (wrapping where the row is full) */
const boxOpts = (id, opts, rightIdx, cw, fs) => {
  const wOf = (o) => Math.min(cw - 8 - 34, Math.ceil(String(o).length * (fs - 1) * 0.52) + 12);
  const spans = opts.map((o, i) => { const h = X.optItem(id, [o], 0, wOf(o), fs - 1); return h.slice(h.indexOf('>') + 1, h.lastIndexOf('</div>')).replace('data-c3-right="1"', `data-c3-right="${i === rightIdx ? 1 : 0}"`); }).join('');
  return `<div data-c3-item="${esc(id)}" data-c3-key="${esc(opts[rightIdx])}" style="display:flex;flex-direction:row;flex-wrap:wrap;column-gap:26px;row-gap:5px;flex-shrink:0;width:${cw - 8}px">${spans}</div>`;
};
/** a writing row that is a closed item (its key: the answer) */
const writeItem = (id, key, w, h = 40) => `<div data-c3-item="${esc(id)}" data-c3-key="${esc(key)}" style="line-height:0;flex-shrink:0">${K.writeRow(w, h)}</div>`;
const FS = (g) => (g === 'k' ? 17 : 16);

/* ================================================================ pictures (library or drawn) */
/** run fn with the kit's picture box drawing 'x7art:' pictures inline (only for the length of one TX7a build) */
function withArt(fn) {
  const orig = LK.picBox;
  LK.picBox = (p, size, attrs, style) => (ART.artName(p) ? ART.artBox(p, size, attrs) : orig(p, size, attrs, style));
  try { return fn(); } finally { LK.picBox = orig; }
}
const pPath = (p) => String(p).split('=')[0];
const anyPic = (p, size) => (ART.artName(p) ? ART.artBox(p, size) : X.picture(pPath(p), size));
const rawImg = (p, style) => `<img class="ws-icon" src="${K.src(pPath(p))}" alt="" data-c3-pic="${esc(pPath(p))}" style="position:absolute;object-fit:contain;${style}">`;
/** a story picture: one or more library pictures placed in a square ([path, left, top, size] in hundredths of it) */
function panelArt(panel, size, attrs = '') {
  const at = (v) => Math.round((v * size) / 100);
  // a drawing ('x7art:') stands where a library picture would, at its place and size
  const imgs = panel.pics.map(([p, l, t, s]) => (ART.artName(p) ? `<span style="position:absolute;line-height:0;left:${at(l)}px;top:${at(t)}px">${ART.artSvg(p, at(s))}</span>` : rawImg(p, `left:${at(l)}px;top:${at(t)}px;width:${at(s)}px;height:${at(s)}px`))).join('');
  return `<span data-dk-box data-t2-many="1" data-x7-panel="${esc(panel.id)}"${attrs ? ' ' + attrs : ''} style="position:relative;display:inline-block;width:${size}px;height:${size}px;flex-shrink:0">${imgs}</span>`;
}

/** one picture made of library pictures (K-895: the elephant beside a child, the ant on a shoe): a single svg of the
 *  picture's size, each library picture an <image> at its place ([path, left, top, size] in hundredths) */
function sceneBox(key, pics, size) {
  const imgs = pics.map(([p, l, t, s]) => `<image href="${K.src(pPath(p))}" data-c3-pic="${esc(pPath(p))}" x="${l}" y="${t}" width="${s}" height="${s}" preserveAspectRatio="xMidYMid meet"/>`).join('');
  return `<div data-dk-box style="line-height:0;flex-shrink:0"><svg xmlns="http://www.w3.org/2000/svg" class="ws-icon" viewBox="0 0 100 100" width="${size}" height="${size}" data-x7-scene="${esc(key)}" style="display:block;flex-shrink:0">${imgs}</svg></div>`;
}

/* ================================================================ the CSS of the new parts */
const CSS = `
.x7-u{text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:3px}
.x7-tag{display:inline-block;font-family:'Baloo 2',cursive;font-weight:800;font-size:12px;line-height:12px;color:#FFFFFF;background:${T.teal};border-radius:8px;padding:2px 5px 1px;margin:0 2px 0 2px;vertical-align:3px}
.x7-stop{display:inline-flex;align-items:center;justify-content:center;width:19px;height:19px;font-family:'Baloo 2',cursive;font-weight:800;font-size:13px;line-height:13px;color:#FFFFFF;background:#C8402A;clip-path:polygon(30% 0,70% 0,100% 30%,100% 70%,70% 100%,30% 100%,0 70%,0 30%);margin:0 3px;vertical-align:-2px}
.x7-trace{font-family:'Nunito',sans-serif;font-weight:700;color:#C4BCAE}
.x7-cell{box-sizing:border-box;border:2px solid ${T.ink};border-radius:4px;display:inline-flex;align-items:flex-end;justify-content:flex-end;font-family:'Nunito',sans-serif;font-weight:700;font-size:10px;line-height:10px;color:#9A9286;padding:0 2px 1px 0}
.x7-goal{border:3px solid #E59F1E;background:#FFF6DF}
`;

/* ================================================================ K-892: sound boxes */
GEN.x7sbox = function (B, pool, lv, g, rng, ctx, st, n) {
  const P = B[pool];
  const nCvc = P.cvc ? P.cvcN : 0;
  let words = [];
  for (let t = 0; t < 200; t++) {
    words = take(rng, P.ccvc, n - nCvc).map((x) => ({ p: x[0], w: x[1], blend: true })).concat(nCvc ? take(rng, P.cvc, nCvc).map((x) => ({ p: x[0], w: x[1], blend: false })) : []);
    words = rng.shuffle(words);
    // the two short words never together, and never both at the end
    const at = words.map((x, i) => (x.blend ? -1 : i)).filter((i) => i >= 0);
    if (nCvc && (at[1] - at[0] === 1 || at[0] === 0)) continue;
    break;
  }
  const BOX = 60, PS = 84;
  const rows = words.map((x, i) => {
    const id = `${pool}${i + 1}`;
    const tr = x.blend ? P.trace : 0;
    const nb = Math.max(P.boxes || 0, x.w.length); // level 3: four boxes in every row (the boxes never tell the sounds)
    const cells = Array.from({ length: nb }, (_, k) => x.w[k] || '').map((ch, k) => `<div class="c3-box" data-dk-box data-x7-cell="${k + 1}" style="width:${BOX}px;height:${BOX}px;display:flex;align-items:center;justify-content:center">${k < tr ? `<span class="x7-trace" style="font-size:42px;line-height:42px">${esc(ch)}</span>` : ''}</div>`).join('');
    st.script.push(`Row ${i + 1}: “${x.w}”`);
    st.key.push(`${st.keyNo++}. ${x.w} (${x.w.split('').join('-')})`);
    st.items.push(x.w);
    const item = `<div data-c3-item="${esc(id)}" data-c3-key="${esc(x.w)}" ${calcAttr({ pic: x.p, w: x.w, trace: tr, blend: x.blend, ...(P.boxes ? { boxes: nb } : {}) })} style="display:flex;gap:8px;line-height:0;flex-shrink:0">${cells}</div>`;
    return row1(i + 1, hrow(anyPic(x.p, PS) + item, 22, 'width:100%'), `data-tx-word="${esc(x.w)}"`);
  });
  return { html: partHead(st, (P.leads && P.leads[lv]) || P.lead) + list(rows, `data-tx-part="x7sbox:${pool}"`), grow: true };
};

/* ================================================================ K-893: a story's problem and solution */
const storyOf = (B, ctx, lv, st) => (st.x7story = st.x7story || pickCopy(B.stories, ctx, lv));
/** the story in four pictures, in order, each with its sentence */
GEN.x7strip = function (B, pool, lv, g, rng, ctx, st) {
  const S = storyOf(B, ctx, lv, st);
  const pw = Math.floor((W - 3 * 8) / 4);
  const cards = S.panels.map((p, i) => K.card(`<div style="display:flex;flex-direction:column;align-items:center;gap:4px">${hrow(K.num(i + 1), 0)}${panelArt(p, 120)}<span class="t2-read" data-dk-box data-x7-say="${i + 1}" style="width:${pw - 16}px;font-size:16px;line-height:21px;text-align:center">${rich(p.s)}</span></div>`, pw, 'auto', '', 'display:flex;justify-content:center;padding:6px 6px;flex:1 1 auto'));
  st.items.push(S.title);
  const top = `<div style="display:flex;align-items:center;gap:10px">${small('Your teacher reads the story aloud.', 14, `color:${T.teal};font-weight:800`)}<span class="t2-title" data-dk-box data-t2-texttitle="1" style="font-size:20px;line-height:26px">${esc(S.title)}</span></div>`;
  return { html: `<div data-tx-part="x7strip:${pool}" data-x7-story="${esc(S.id)}" style="display:flex;flex-direction:column;gap:5px;width:${W}px;flex:1 1 auto">${top}<div style="display:flex;gap:8px;flex:1 1 auto">${cards.join('')}</div></div>`, grow: true };
};
/** the story as a text the teacher reads (its pictures come mixed up further down) */
GEN.x7text = function (B, pool, lv, g, rng, ctx, st) {
  const S = storyOf(B, ctx, lv, st);
  st.items.push(S.title);
  const body = `<span class="t2-read" data-dk-box data-x7-storytext="1" style="width:${IW}px;font-size:17px;line-height:25px">${S.panels.map((p) => rich(p.s)).join(' ')}</span>`;
  return { html: K.card(`<div style="display:flex;flex-direction:column;gap:3px">${small('Your teacher reads this aloud.', 14, `color:${T.teal};font-weight:800`)}<span class="t2-title" data-dk-box data-t2-texttitle="1" style="font-size:20px;line-height:26px">${esc(S.title)}</span>${body}</div>`, W, 'auto', `data-t2-text="1" data-tx-part="x7text:${pool}" data-x7-story="${esc(S.id)}"`, 'display:flex;padding:8px 14px;') };
};
/** the problem, then the solution: which picture shows it (n pictures each) */
GEN.x7prob = function (B, pool, lv, g, rng, ctx, st, n) {
  const P = B[pool];
  const S = storyOf(B, ctx, lv, st);
  const ids = S.panels.map((p) => p.id);
  const [pb, so] = [S.problem, S.solution];
  const ends = [0, 3].filter((i) => i !== pb && i !== so);
  const asks = [
    { q: P.askProblem, right: pb, wrong: n === 2 ? [rng.pick(ends)] : [so, rng.pick(ends)] },
    { q: P.askSolution, right: so, wrong: n === 2 ? [pb] : [pb, rng.pick(ends)] },
  ];
  const at = places(rng, 2, n);
  const PS = n === 2 ? 130 : 100;
  const rows = asks.map((a, i) => {
    const opts = placed(a.right, a.wrong, at[i]);
    const id = `${pool}${i + 1}`;
    st.key.push(`${st.keyNo++}. ${a.q} → picture ${a.right + 1} of the story (${plain(S.panels[a.right].s)})`);
    st.items.push(a.q);
    const picks = opts.map((k) => `<span class="t2-pick" data-dk-box data-c3-opt="${esc(ids[k])}" data-c3-right="${k === a.right ? 1 : 0}" style="padding:6px">${panelArt(S.panels[k], PS)}</span>`).join('');
    return row1(i + 1, `<div style="display:flex;align-items:center;gap:14px;width:100%">${ln(a.q, ROW_IN - n * (PS + 16) - 14 * (n - 1) - 20, 17)}<div data-c3-item="${esc(id)}" data-c3-key="${esc(ids[a.right])}" style="display:flex;gap:14px;margin-left:auto;flex-shrink:0">${picks}</div></div>`, `data-x7-ask="${i === 0 ? 'problem' : 'solution'}"`);
  });
  return { html: partHead(st, P.lead) + list(rows, `data-tx-part="x7prob:${pool}" data-x7-story="${esc(S.id)}"`), grow: true };
};
/** the pictures mixed up: write 1, 2, 3 (4) under each */
GEN.x7ord = function (B, pool, lv, g, rng, ctx, st, n) {
  const P = B[pool];
  const S = storyOf(B, ctx, lv, st);
  let ord;
  for (let t = 0; t < 100; t++) { ord = rng.shuffle([...Array(n).keys()]); if (ord.some((x, i) => x !== i) && !ord.every((x, i) => x === n - 1 - i)) break; }
  const cw = Math.floor((W - (n - 1) * 10) / n), PS = n === 3 ? 136 : 118;
  const cards = ord.map((k, i) => K.card(`<div style="display:flex;flex-direction:column;align-items:center;gap:8px">${panelArt(S.panels[k], PS)}<div data-c3-item="${pool}${i + 1}" data-c3-key="${k + 1}" style="line-height:0;flex-shrink:0">${K.box(50, 50)}</div></div>`, cw, 'auto', '', 'display:flex;justify-content:center;padding:8px 6px;flex:1 1 auto'));
  st.key.push(`${st.keyNo++}. ${ord.map((k) => k + 1).join(', ')} (left to right)`);
  st.items.push('order');
  const nums = Array.from({ length: n }, (_, i) => i + 1);
  return { html: partHead(st, P.leads[n].replace('{n}', `${nums.slice(0, -1).join(', ')} and ${n}`)) + `<div data-tx-part="x7ord:${pool}" data-x7-story="${esc(S.id)}" style="display:flex;gap:10px;width:${W}px;flex:1 1 auto">${cards.join('')}</div>`, grow: true };
};
/** draw the problem and the solution (the teacher writes the child's words) */
GEN.x7two = function (B, pool, lv, g, rng, ctx, st) {
  const P = B[pool];
  const S = storyOf(B, ctx, lv, st);
  st.open.push(`any drawing of the problem (${plain(S.panels[S.problem].s)}) and of how it was solved (${plain(S.panels[S.solution].s)}), with the child’s own words`);
  const half = Math.floor((IW - 14) / 2);
  const one = (lab) => `<div style="display:flex;flex-direction:column;gap:4px;flex:1 1 0">${head(lab, 16)}${K.drawBox(half, 150, '', '', 'flex:1 1 auto;min-height:150px;')}${small('Your teacher writes your words:', 14)}${K.writeRow(half, 44)}</div>`;
  return { html: block(`${head(P.lead, 17)}<div style="display:flex;gap:14px;flex:1 1 auto">${one(P.labels[0])}${one(P.labels[1])}</div>`, `data-t2-record="1" data-tx-part="x7two:${pool}"`, true, 'l2-card', 'justify-content:flex-start;') };
};

/* ================================================================ K-894: choosing a book and reading on one's own */
GEN.x7why = function (B, pool, lv, g, rng, ctx, st) {
  const P = B[pool];
  st.open.push(P.accept);
  const tw = Math.floor((IW - 3 * 12) / 4);
  const tiles = P.ways.map(([p, lab]) => `<div class="l2-card" data-dk-box style="width:${tw}px;display:flex;flex-direction:column;align-items:center;gap:4px;padding:6px 4px;border:2px solid ${T.teal}">${anyPic(p, P.pic || 64)}<span class="t2-word" data-dk-box style="font-size:16px;line-height:20px;text-align:center;width:${tw - 12}px">${esc(lab)}</span></div>`).join('');
  return { html: block(`${head(P.lead, 17)}<div style="display:flex;gap:12px">${tiles}</div>`, `data-t2-record="1" data-tx-part="x7why:${pool}"`, false, 'l2-card', 'justify-content:flex-start;') };
};
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
GEN.x7log = function (B, pool, lv, g, rng, ctx, st) {
  const P = B[pool], L = P.lv[lv];
  st.open.push(L.accept);
  st.items.push(`reading log ${L.weeks.join(' and ')} minutes`);
  const CW = L.cw, RH = L.rh, FACE = L.face || 30, PER = L.per || 1;
  // a box stands for PER minutes (level 3: 2, five big boxes); the goal box is the one that reaches the week's minutes;
  // level 3 sets the two weeks side by side (cols), so the favorite-book drawing below gets a big box
  const dayGap = L.cols ? 4 : 10, DW = L.cols ? 36 : 40;
  const weekRows = L.weeks.map((goal, wk) => {
    const rows = [`<div style="display:flex;align-items:center;gap:8px;margin-top:${wk && !L.cols ? 4 : 0}px">${small(`Week ${wk + 1}: read for ${goal} minutes each day.${L.cols ? '' : ' Color up to the orange box.'}`, 15, 'font-weight:800')}</div>`];
    for (const d of DAYS) {
      const cells = Array.from({ length: L.max }, (_, k) => { const goalCell = (k + 1) * PER === goal; return `<span class="x7-cell${goalCell ? ' x7-goal' : ''}" data-dk-box data-x7-min="${(k + 1) * PER}"${goalCell ? ' data-x7-goalcell="1"' : ''} style="width:${CW}px;height:${RH - 8}px">${(k + 1) * PER}</span>`; }).join('');
      const faces = ['good', 'mid', 'not'].map((f) => `<span data-dk-box style="line-height:0;flex-shrink:0">${A.smiley(f, FACE)}</span>`).join('');
      const tcell = L.title ? `<div style="display:flex;flex-direction:column;gap:0">${K.writeRow(140, RH - 2)}</div>` : '';
      const spacer = L.cols ? '' : '<div style="width:22px;display:flex;justify-content:center"></div>';
      rows.push(`<div data-x7-day="${wk + 1}-${d}" style="display:flex;align-items:center;gap:${dayGap}px;height:${RH}px">${word(d, L.day || 16, `width:${DW}px`)}${ART.artBox('x7art:book-outline', L.book || 34)}<div style="display:flex;gap:3px">${cells}</div>${spacer}${tcell}<div style="display:flex;gap:${L.cols ? 3 : 6}px;margin-left:auto">${faces}</div></div>`);
    }
    return rows;
  });
  const minHead = PER > 1 ? 'Minutes' : 'Minutes I read';
  const heads = `<div style="display:flex;align-items:center;gap:${dayGap}px">${small('Day', 14, `width:${DW}px;font-weight:800`)}${small(L.cols ? '' : 'Book', 14, `width:${L.book || 34}px;font-weight:800`)}${small(minHead, 14, `width:${L.max * (CW + 3) + (L.cols ? 0 : 22)}px;font-weight:800;white-space:nowrap`)}${L.title ? small('Title word', 14, 'width:140px;font-weight:800') : ''}${small(L.cols ? 'How?' : 'How was it?', 14, 'margin-left:auto;font-weight:800')}</div>`;
  let body;
  if (L.cols) {
    const colW = Math.floor((IW - 18) / 2);
    body = `<div style="display:flex;gap:18px">${weekRows.map((rows) => `<div data-x7-week-col="1" style="display:flex;flex-direction:column;gap:3px;width:${colW}px">${rows[0]}${heads}${rows.slice(1).join('')}</div>`).join('')}</div>${small('Color up to the orange box.', 15, 'font-weight:800')}`;
  } else body = heads + weekRows.flat().join('');
  return { html: block(`${head(L.lead, 17)}${body}`, `data-t2-record="1" data-tx-part="x7log:${pool}" data-x7-weeks="${esc(JSON.stringify(L.weeks))}" data-x7-max="${L.max}" data-x7-per="${PER}"`, !L.cols, 'l2-card', 'justify-content:flex-start;gap:3px;') };
};
GEN.x7fav = function (B, pool, lv, g, rng, ctx, st) {
  const P = B[pool];
  st.open.push(P.accept);
  const h = P.h || 110;
  const bw = P.w || 190;
  if (P.sentence) return { html: block(`${head(P.lead, 17)}<div style="display:flex;align-items:flex-end;gap:14px;flex:1 1 auto">${K.drawBox(bw, h, '', '', `flex:1 1 auto;min-height:${h}px;`)}<div style="display:flex;flex-direction:column;gap:4px">${small('Or tell your teacher one sentence about it. Your teacher writes it:', 14, `width:${IW - bw - 14}px`)}${K.writeRows(2, IW - bw - 14, 44, 4)}</div></div>`, `data-t2-record="1" data-tx-part="x7fav:${pool}"`, true, 'l2-card', 'justify-content:flex-start;') };
  return { html: block(`${head(P.lead, 17)}${K.drawBox(IW, h, '', '', `flex:1 1 auto;min-height:${h}px;`)}`, `data-t2-record="1" data-tx-part="x7fav:${pool}"`, true, 'l2-card', 'justify-content:flex-start;') };
};

/* ================================================================ K-895: new words (pre-K) */
GEN.x7vocab = function (B, pool, lv, g, rng, ctx, st, n) {
  const L = B[pool];
  const set = pickCopy(B.vsets, ctx, lv);
  const words = set.words.slice(0, n);
  const at = places(rng, n, 2);
  const PS = L.size || 100;
  st.items.push(set.book);
  st.script.push(`First read the story “${set.book}”: ${set.story}`);
  if (L.say) st.open.push('the child’s own sentence with each word, said aloud and written by the teacher: any sentence that uses the word with its meaning');
  if (L.stars) st.open.push('a star colored each time the teacher hears the child use the word in play or talk this week');
  const rows = words.map((x, i) => {
    const id = `${pool}${i + 1}`;
    const opts = placed(x.right, [x.wrong], at[i]);
    st.script.push(`Row ${i + 1}: “${x.w}” means ${x.means}. “Which picture shows ${x.w}?”`);
    st.key.push(`${st.keyNo++}. ${x.w} → ${String(x.right).split('/').pop().replace(/_/g, ' ')}`);
    st.items.push(x.w);
    // a size word's animal is drawn beside a thing of known size (B.scenes: the elephant beside a child, the ant on a shoe)
    const pic = (p) => (B.scenes && B.scenes[pPath(p)] ? sceneBox(pPath(p), B.scenes[pPath(p)], PS) : anyPic(p, PS));
    const picks = opts.map((p) => `<span class="t2-pick" data-dk-box data-c3-opt="${esc(pPath(p))}" data-c3-right="${p === x.right ? 1 : 0}" style="padding:6px">${pic(p)}</span>`).join('');
    const item = `<div data-c3-item="${esc(id)}" data-c3-key="${esc(pPath(x.right))}" style="display:flex;gap:18px;flex-shrink:0">${picks}</div>`;
    const wcard = `<span class="t2-word" data-dk-box data-x7-word="${esc(x.w)}" style="font-size:26px;line-height:34px;width:${L.stars ? 146 : 170}px;text-align:center;border:3px solid ${T.teal};border-radius:14px;padding:4px 0;flex-shrink:0">${esc(x.w)}</span>`;
    const stars = L.stars ? `<div data-t2-record="1" style="display:flex;flex-direction:column;align-items:center;gap:2px;margin-left:auto">${small('I said it:', 14, 'font-weight:800')}<div style="display:flex;gap:4px">${Array.from({ length: 5 }, () => ART.artBox('x7art:star-outline', 30)).join('')}</div></div>` : '';
    const top = hrow(wcard + item + stars, 18, 'width:100%');
    const say = L.say ? `<div data-t2-record="1" style="display:flex;align-items:flex-end;gap:10px">${small('My sentence (your teacher writes it):', 15, 'font-weight:800;white-space:nowrap')}${K.writeRow(ROW_IN - 270, 46)}</div>` : '';
    return row1(i + 1, `<div style="display:flex;flex-direction:column;gap:6px;width:100%">${top}${say}</div>`, `data-x7-vocab="${esc(x.w)}"`);
  });
  return { html: partHead(st, L.lead.replace('{book}', set.book)) + list(rows, `data-tx-part="x7vocab:${pool}" data-x7-book="${esc(set.book)}"`), grow: true };
};

/* ================================================================ K-896: scientist tools (pre-K) */
GEN.x7tools = function (B, pool, lv, g, rng, ctx, st) {
  const P = B[pool];
  const tw = Math.floor((IW - 3 * 12) / 4);
  const tiles = P.tools.map((p) => `<div class="l2-card" data-dk-box data-x7-toolname="${esc(String(p).split('=')[1])}" style="width:${tw}px;display:flex;flex-direction:column;align-items:center;gap:4px;padding:6px 4px;border:2px solid ${T.teal}">${anyPic(p, 80)}<span class="t2-word" data-dk-box style="font-size:18px;line-height:22px;text-align:center;width:${tw - 12}px">${esc(String(p).split('=')[1])}</span></div>`).join('');
  return { html: block(`${head(P.lead, 17)}<div style="display:flex;gap:12px">${tiles}</div>`, `data-tx-part="x7tools:${pool}"`, false, 'l2-card', 'justify-content:flex-start;') };
};
GEN.x7lens = function (B, pool, lv, g, rng, ctx, st) {
  const P = B[pool];
  st.open.push(P.accept);
  return { html: block(`${hrow(anyPic('x7art:lens', 64) + head(P.lead, 17), 12)}${K.drawBox(IW, 140, '', '', 'flex:1 1 auto;min-height:140px;border-radius:50%/40%;')}`, `data-t2-record="1" data-tx-part="x7lens:${pool}"`, true, 'l2-card', 'justify-content:flex-start;') };
};
GEN.x7bal = function (B, pool, lv, g, rng, ctx, st) {
  const P = B[pool];
  st.open.push(P.accept);
  const side = 190;
  return { html: block(`${head(P.lead, 17)}<div style="display:flex;align-items:flex-end;justify-content:space-between;gap:10px">${vcol(small('Thing 1', 15, 'font-weight:800') + K.drawBox(side, 100), 3)}${anyPic('x7art:balance', 140)}${vcol(small('Thing 2', 15, 'font-weight:800') + K.drawBox(side, 100), 3)}</div>`, `data-t2-record="1" data-tx-part="x7bal:${pool}"`, false, 'l2-card', 'justify-content:flex-start;') };
};
/** a tool question: the thing it is about drawn on the left (the teacher reads the question), the tools to circle */
GEN.x7tq = function (B, pool, lv, g, rng, ctx, st, n) {
  const P = B[pool];
  const lab = (p) => String(p).split('=').pop();
  const avail = P.items.filter((x) => !st.used.has(x.q));
  let items = [];
  for (let t = 0; t < 300; t++) {
    items = take(rng, avail, n);
    const c = {}; items.forEach((x) => { c[lab(x.right)] = (c[lab(x.right)] || 0) + 1; });
    if (t < 250 && Object.values(c).some((v) => v > Math.ceil(n / 4))) continue;
    break;
  }
  const k = Math.min(...items.map((x) => 1 + x.wrong.length), 3);
  const at = places(rng, n, k);
  const PS = P.size || 80, CS = P.cue || 80;
  const rows = items.map((x, i) => {
    st.used.add(x.q);
    const id = `${pool}${i + 1}`;
    const opts = placed(x.right, rng.shuffle(take(rng, x.wrong, k - 1)), at[i]);
    st.key.push(`${st.keyNo++}. ${x.q} → ${lab(x.right)}`);
    st.items.push(x.q);
    st.script.push(`Row ${i + 1}: “${x.q}”`);
    const cs = x.cue.length > 1 ? Math.round(CS * 0.8) : CS;
    const cue = `<div data-x7-cue="1" style="display:flex;align-items:center;justify-content:center;gap:6px;flex-shrink:0;width:${Math.round(CS * 1.6) + 6}px">${x.cue.map((p) => anyPic(p, cs)).join('')}</div>`;
    const picks = opts.map((p) => `<span class="t2-pick" data-dk-box data-c3-opt="${esc(p)}" data-c3-right="${p === x.right ? 1 : 0}" style="padding:6px">${anyPic(p, PS)}</span>`).join('');
    const item = `<div data-c3-item="${esc(id)}" data-c3-key="${esc(x.right)}" style="display:flex;gap:18px;flex-shrink:0;margin-left:auto">${picks}</div>`;
    return row1(i + 1, hrow(cue + item, 14, 'width:100%'), `data-tx-say="1" ${calcAttr({ q: x.q })}`);
  });
  return { html: partHead(st, P.lead) + list(rows, `data-tx-part="x7tq:${pool}"`), grow: true };
};

/* ================================================================ G3-956: word partners */
const KINDS = ['antonyms', 'synonyms', 'homophones', 'homographs', 'idiom'];
GEN.x7kinds = function (B, pool, lv, g, rng, ctx, st, n) {
  const P = B[pool];
  let items = [];
  for (let t = 0; t < 300; t++) {
    items = take(rng, P.items.filter((x) => !st.used.has(x.s)), n);
    const c = {}; items.forEach((x) => { c[x.k] = (c[x.k] || 0) + 1; });
    // every kind on the page where five items allow it (review 2026-12-16: a level 1 page without antonyms, two idioms)
    if (t < 250 && (Object.keys(c).length < Math.min(KINDS.length, n) || Object.values(c).some((v) => v > 2))) continue;
    break;
  }
  const rows = items.map((x, i) => {
    st.used.add(x.s);
    st.key.push(`${st.keyNo++}. ${plain(x.s)} → ${x.k}`);
    st.items.push(plain(x.s));
    return row1(i + 1, vcol(ln(x.s, ROW_IN, 16) + fixedRow(`${pool}${i + 1}`, KINDS, x.k, true), 5), `data-x7-kind="${esc(x.k)}"`);
  });
  return { html: partHead(st, P.lead) + list(rows, `data-tx-part="x7kinds:${pool}"`), grow: true };
};
const wstoryOf = (B, ctx, lv, st) => (st.x7w = st.x7w || pickCopy(B.stories, ctx, lv));
GEN.x7wtext = function (B, pool, lv, g, rng, ctx, st) {
  const S = wstoryOf(B, ctx, lv, st);
  st.items.push(S.title);
  const paras = [[]];
  for (const l of S.lines) { if (l === '') paras.push([]); else paras[paras.length - 1].push(l); }
  const body = paras.filter((p) => p.length).map((p) => `<div class="t2-read" data-dk-box data-tx-para="1" style="width:${IW}px;font-size:16px;line-height:25px">${rich(p.join(' '))}</div>`).join('');
  return { html: K.card(`<div style="display:flex;flex-direction:column;gap:3px"><span class="t2-title" data-dk-box data-t2-texttitle="1" style="font-size:19px;line-height:25px">${esc(S.title)}</span>${body}</div>`, W, 'auto', `data-t2-text="1" data-tx-part="x7wtext:${pool}" data-tx-title="${esc(S.title)}"`, 'display:flex;padding:8px 14px;') };
};
GEN.x7pairs = function (B, pool, lv, g, rng, ctx, st) {
  const L = B[pool];
  const S = wstoryOf(B, ctx, lv, st);
  const bank = `<div data-x7-kinds="1" style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">${small('The kinds:', 15, 'font-weight:800')}${KINDS.map((k) => `<span class="c3-tile" data-dk-box style="font-size:16px;height:30px">${esc(k)}</span>`).join('')}</div>`;
  const WW = L.means ? 150 : 128, KW = L.means ? 150 : 140;
  const cells = S.pairs.map((x, i) => {
    st.key.push(`${st.keyNo++}. ${x.words.join(' … ')} → ${x.kind}${L.means ? `; ${plain(x.ask)} means ${x.means}` : ''}`);
    st.items.push(x.words.join(' '));
    const words = `<span class="t2-read" data-dk-box data-tx-line="1" style="font-size:16px;line-height:21px;display:inline-block;width:${WW}px">${rich(x.words.map((w) => `**${w}**`).join(' … '))}</span>`;
    const kind = writeItem(`${pool}${i + 1}`, x.kind, KW, 40);
    if (!L.means) return `<div class="l2-card" data-dk-box data-x7-pair="${x.n}" style="display:flex;align-items:center;gap:10px;padding:5px 10px;width:${Math.floor((W - 10) / 2)}px;flex:1 1 auto">${K.num(x.n)}${words}${kind}</div>`;
    const means = writeItem(`${pool}${i + 1}m`, x.means, ROW_IN - WW - KW - 24, 40);
    return row1(x.n, hrow(words + kind + means, 12, 'width:100%'), `data-x7-pair="${x.n}"`);
  });
  const heads = L.means ? `<div style="display:flex;align-items:center;gap:12px;padding-left:54px">${small('The words', 14, `width:${WW}px;font-weight:800`)}${small('The kind', 14, `width:${KW}px;font-weight:800`)}${small('What the second word (or the idiom) means here', 14, `width:${ROW_IN - WW - KW - 24}px;font-weight:800`)}</div>` : '';
  const body = L.means ? list(cells, `data-tx-part="x7pairs:${pool}" data-tx-of="${esc(S.title)}"`, 5) : `<div data-tx-part="x7pairs:${pool}" data-tx-of="${esc(S.title)}" style="display:flex;flex-wrap:wrap;gap:8px 10px;width:${W}px">${cells.join('')}</div>`;
  return { html: partHead(st, L.lead) + K.card(bank, W, 'auto', '', 'display:flex;padding:5px 14px;') + heads + body, grow: true };
};
GEN.x7hg = function (B, pool, lv, g, rng, ctx, st) {
  const P = B[pool];
  const S = wstoryOf(B, ctx, lv, st);
  const H = S.hg, I = S.idiom;
  st.open.push(`a sentence that uses ${H.word} to mean ${H.m1}, and one that uses ${H.word} to mean ${H.m2}; for the idiom: ${I.plain}, e.g. “${I.rewrite}”`);
  const f = (lab) => `<div style="display:flex;align-items:flex-end;gap:10px">${small(lab, 15, 'font-weight:800;width:190px')}${K.writeRow(IW - 200, 38)}</div>`;
  return { html: block(`${head(P.lead.replace('{w}', H.word), 17)}${f(`${H.word} (${H.m1}):`)}${f(`${H.word} (${H.m2}):`)}${head(P.lead2, 16)}${ln(I.sentence, IW, 16)}${K.writeRow(IW, 40)}`, `data-t2-record="1" data-tx-part="x7hg:${pool}"`, true, 'l2-card', 'justify-content:flex-start;') };
};

/* ================================================================ G3-957: read, mark, and fix */
const FIXES = ['reread', 'read on', 'use what I know', 'ask a question'];
const mtextOf = (B, ctx, lv, st) => (st.x7m = st.x7m || pickCopy(B.texts, ctx, lv));
GEN.x7mtext = function (B, pool, lv, g, rng, ctx, st) {
  const S = mtextOf(B, ctx, lv, st);
  st.items.push(S.title);
  const plan = (B.plan && B.plan[lv]) || [];
  // the stop signs only where a task asks about them; a margin to write the marks in where the child annotates
  const stops = plan.some((p) => /^x7stops/.test(p));
  const marks = plan.some((p) => /^x7mkey/.test(p));
  const MW = 58; // about 1.5 cm
  const tw = marks ? IW - MW - 12 : IW;
  const text = stops ? S.lines.join(' ') : S.lines.join(' ').replace(/\s*\{\d\}/g, '');
  const para = `<div class="t2-read" data-dk-box data-tx-para="1" style="width:${tw}px;font-size:16px;line-height:${marks ? 22 : 25}px">${rich(text)}</div>`;
  const body = marks ? `<div style="display:flex;gap:12px;align-items:stretch">${para}<div data-x7-margin="1" style="width:${MW}px;flex-shrink:0;border-left:2px dashed ${T.teal};background:#F4FAF9;border-radius:0 6px 6px 0"></div></div>` : para;
  const title = `<span class="t2-title" data-dk-box data-t2-texttitle="1" style="font-size:19px;line-height:25px">${esc(S.title)}</span>`;
  const top = marks ? `<div style="display:flex;align-items:flex-end;justify-content:space-between">${title}${small('My marks', 13, `color:${T.teal};font-weight:800;width:${MW}px;text-align:center`)}</div>` : title;
  return { html: K.card(`<div style="display:flex;flex-direction:column;gap:3px">${top}${body}</div>`, W, 'auto', `data-t2-text="1" data-tx-part="x7mtext:${pool}" data-tx-title="${esc(S.title)}"`, 'display:flex;padding:8px 14px;') };
};
GEN.x7stops = function (B, pool, lv, g, rng, ctx, st) {
  const P = B[pool];
  const S = mtextOf(B, ctx, lv, st);
  const rows = S.stops.map((x, i) => {
    st.key.push(`${st.keyNo++}. Stop ${x.n} → ${x.fix}`);
    st.items.push(plain(x.say));
    return row1(x.n, vcol(ln(`Stop ${x.n}: ${x.say}`, ROW_IN, 16) + fixedRow(`${pool}${i + 1}`, FIXES, x.fix), 5), `data-x7-stopq="${x.n}"`);
  });
  return { html: partHead(st, P.lead) + list(rows, `data-tx-part="x7stops:${pool}" data-tx-of="${esc(S.title)}"`), grow: true };
};
GEN.x7mkey = function (B, pool, lv, g, rng, ctx, st) {
  const P = B[pool];
  st.open.push(P.accept);
  const marks = P.marks.map(([m, lab]) => `<span style="display:inline-flex;align-items:center;gap:5px">${word(m, 22, `color:${T.teal};width:22px;text-align:center`)}${small(lab, 15, 'font-weight:800')}</span>`).join('');
  return { html: block(`${head(P.lead, 16)}<div style="display:flex;gap:22px;flex-wrap:wrap">${marks}</div>`, `data-t2-record="1" data-tx-part="x7mkey:${pool}"`, false, 'l2-card', 'justify-content:flex-start;gap:4px;') };
};
GEN.x7mq = function (B, pool, lv, g, rng, ctx, st, n) {
  const P = B[pool];
  const S = mtextOf(B, ctx, lv, st);
  const qs = S.qs.filter((x) => !x.lv || x.lv.includes(lv)).slice(0, n);
  if (qs.length < n) throw new Error(`curr-en-tx7a ${st.id}: “${S.title}” has ${qs.length} questions for ${n}`);
  const at = places(rng, n, 3);
  const rows = qs.map((x, i) => {
    const opts = placed(x.right, take(rng, x.wrong, 2), at[i]);
    st.key.push(`${st.keyNo++}. ${x.right}`);
    st.items.push(plain(x.s));
    return row1(i + 1, vcol(ln(x.s, ROW_IN, 16) + boxOpts(`${pool}${i + 1}`, opts, at[i], ROW_IN, 16), 4));
  });
  return { html: partHead(st, P.lead) + list(rows, `data-tx-part="x7mq:${pool}" data-tx-of="${esc(S.title)}"`), grow: true };
};
const fieldsBlock = (pool, kind, title, labs, accept, st) => {
  st.open.push(accept);
  const f = (lab) => `<div style="display:flex;align-items:flex-end;gap:10px">${small(lab, 15, 'font-weight:800;width:120px')}${K.writeRow(IW - 130, 40)}</div>`;
  return { html: block(`${head(title, 16)}${labs.map(f).join('')}`, `data-t2-record="1" data-tx-part="${kind}:${pool}"`, true, 'l2-card', 'justify-content:flex-start;gap:4px;') };
};
GEN.x7myq = function (B, pool, lv, g, rng, ctx, st) { const P = B[pool]; return fieldsBlock(pool, 'x7myq', P.lead, P.labels, P.accept, st); };
GEN.x7before = function (B, pool, lv, g, rng, ctx, st) { const P = B[pool]; const S = mtextOf(B, ctx, lv, st); return fieldsBlock(pool, 'x7before', P.lead.replace('{topic}', S.topic), P.labels, `what the child already knows (or thinks) about ${S.topic}: any idea, right or wrong`, st); };
GEN.x7after = function (B, pool, lv, g, rng, ctx, st) { const P = B[pool]; const S = mtextOf(B, ctx, lv, st); return fieldsBlock(pool, 'x7after', P.lead, P.labels, `a wrong idea the child had and the words that fix it, e.g. “I thought ${S.wrongIdea}.” — “${S.fixWords}”`, st); };

/* ================================================================ G3-958: poems */
const SCHEMES = ['AABB', 'ABAB', 'ABCB'];
const lettersOf = (scheme) => scheme.split('');
/** the poems of this page: level 1 one (any), level 2 two of different schemes, level 3 one of each scheme */
function poemsOf(B, ctx, lv, st, n) {
  if (st.x7p) return st.x7p;
  const v = vNo(ctx) - 1;
  const two = B.poems.filter((p) => p.st.length === 2);
  let ps;
  if (n === 1) ps = [B.poems[(v * 3 + lv - 1) % B.poems.length]];
  else {
    const by = SCHEMES.map((s) => two.filter((p) => p.scheme === s));
    const order = SCHEMES.map((s, i) => i);
    const start = v % 3;
    ps = Array.from({ length: n }, (_, k) => { const si = order[(start + k) % 3]; const L = by[si]; return L[(v + lv) % L.length]; });
  }
  st.x7p = ps;
  return ps;
}
function poemCard(p, k, wide, boxes, pool, st, schemeChips) {
  const tight = boxes && p.st.length > 2; // three stanzas with boxes: smaller rows so the page keeps its body
  const size = wide ? 17 : 16, lh = tight ? 22 : boxes ? 25 : 21;
  const colW = Math.floor((IW - 14) / 2);
  const letters = lettersOf(p.scheme);
  const stanza = (lines, si) => `<div data-x7-stanza="${si + 1}" style="display:flex;flex-direction:column;gap:${tight ? 2 : boxes ? 4 : 0}px;width:${colW}px">${lines.map((l, li) => {
    const box = boxes ? `<div data-tx-nbox="1" data-c3-item="${pool}p${k + 1}s${si + 1}l${li + 1}" data-c3-key="${letters[li]}" style="line-height:0;flex-shrink:0">${tight ? K.box(36, 34) : K.box(38, 34)}</div>` : '';
    return `<div style="display:flex;align-items:center;gap:8px"><div class="t2-read" data-dk-box data-tx-verse="1" data-x7-line="${esc(l)}" style="width:${colW - (boxes ? 44 : 0)}px;font-size:${size}px;line-height:${lh}px;white-space:nowrap">${esc(l)}</div>${box}</div>`;
  }).join('')}</div>`;
  const sg = tight ? 6 : boxes ? 12 : 6;
  // read down the columns: two stanzas side by side; three stanzas as 1 and 2 down the left column, 3 on the right
  const body = p.st.length === 3
    ? `<div style="display:flex;gap:0 14px;align-items:flex-start"><div style="display:flex;flex-direction:column;gap:${sg}px">${stanza(p.st[0], 0)}${stanza(p.st[1], 1)}</div>${stanza(p.st[2], 2)}</div>`
    : `<div style="display:flex;flex-wrap:wrap;gap:${sg}px 14px">${p.st.map((s, si) => stanza(s, si)).join('')}</div>`;
  const chips = schemeChips ? `<div style="display:flex;align-items:center;gap:8px;margin-left:auto">${small('Rhyme scheme:', 14, 'font-weight:800')}${fixedRow(`${pool}s${k + 1}`, SCHEMES, p.scheme, true).replace(/height:32px;padding:0 10px;font-size:14px;border-radius:16px/g, 'height:30px;padding:0 10px;font-size:14px;border-radius:15px')}</div>` : '';
  if (schemeChips) { st.key.push(`${st.keyNo++}. “${p.title}”: ${p.scheme}`); }
  const title = `<div style="display:flex;align-items:center;gap:10px">${small(`Poem ${k + 1}`, 14, `color:${T.teal};font-weight:800`)}<span class="t2-title" data-dk-box data-t2-texttitle="1" style="font-size:19px;line-height:25px">${esc(p.title)}</span>${chips}</div>`;
  return K.card(`<div style="display:flex;flex-direction:column;gap:${wide ? 4 : 2}px;width:100%">${title}${body}</div>`, W, 'auto', `data-t2-text="1" data-x7-poem="${esc(p.id)}" data-x7-scheme-of="${k + 1}"`, `display:flex;padding:${wide && !tight ? 6 : 3}px 14px;${wide ? 'flex:1 1 auto;' : ''}`);
}
GEN.x7poems = function (B, pool, lv, g, rng, ctx, st, n) {
  const P = B[pool], L = P.lv[lv];
  const ps = poemsOf(B, ctx, lv, st, n);
  ps.forEach((p) => st.items.push(p.title));
  if (L.boxes) ps.forEach((p) => st.key.push(`${st.keyNo++}. “${p.title}”, the letters line by line: ${p.st.map(() => p.scheme.split('').join(' ')).join(' / ')}`));
  const cards = ps.map((p, k) => poemCard(p, k, n === 1, !!L.boxes, pool, st, !!L.schemes));
  return { html: (L.lead ? partHead(st, L.lead) : '') + `<div data-tx-part="x7poems:${pool}" style="display:flex;flex-direction:column;gap:${n === 3 ? 5 : 8}px;width:${W}px;flex:1 1 auto">${cards.join('')}</div>`, grow: true };
};
const ALL_LINES = (p) => p.st.flat();
GEN.x7pq = function (B, pool, lv, g, rng, ctx, st, n) {
  const P = B[pool], L = P.lv[lv];
  const ps = st.x7p;
  if (!ps) throw new Error(`curr-en-tx7a ${st.id}: x7pq before its poems`);
  const rows = [];
  const add = (q, opts, right, fixed, calc) => {
    const id = `${pool}${rows.length + 1}`;
    st.key.push(`${st.keyNo++}. ${plain(q)} → ${right}`);
    st.items.push(plain(q));
    let item, cw;
    if (fixed) { item = fixedRow(id, opts, right); cw = chipsW(opts); }
    else if (chipsW(opts) <= ROW_IN) { item = chipItem(id, opts, opts.indexOf(right)); cw = chipsW(opts); }
    else item = boxOpts(id, opts, opts.indexOf(right), ROW_IN, 16);
    const qw = Math.ceil(plain(q).length * 8.4) + 8;
    // the question and its chips on one line where both fit; else the choices under the question
    const inner = cw && qw + cw + 14 <= ROW_IN ? hrow(ln(q, qw, 16) + `<div style="margin-left:auto">${item}</div>`, 14, 'width:100%') : vcol(ln(q, ROW_IN, 16) + item, 5);
    rows.push(row1(rows.length + 1, inner, calcAttr(calc)));
  };
  for (const ask of L.asks) {
    const pi = ask.poem || 0, p = ps[pi];
    const of = ps.length > 1 ? ` in Poem ${pi + 1}` : '';
    if (ask.k === 'scheme') add(`What is the rhyme scheme of each stanza${of}?`, SCHEMES, p.scheme, true, { k: 'scheme', poem: pi });
    else if (ask.k === 'stanzas') add(`How many stanzas does the poem have?`, ['2', '3', '4'], String(p.st.length), true, { k: 'stanzas', poem: pi });
    else if (ask.k === 'lines') add(`How many lines does the poem have?`, ['8', '10', '12'], String(ALL_LINES(p).length), true, { k: 'lines', poem: pi });
    else if (ask.k === 'sound') { const o = rng.shuffle([p.sound, ...take(rng, p.notSound, 2)]); add(`Which word is onomatopoeia${of}?`, o, p.sound, false, { k: 'sound', poem: pi }); }
    else if (ask.k === 'allit') { const o = rng.shuffle([p.allit, ...take(rng, p.notAllit, 2)]); add(`Which line has alliteration${of}?`, o, p.allit, false, { k: 'allit', poem: pi }); }
    else if (ask.k === 'rep') { const o = rng.shuffle([p.rep, ...take(rng, p.notRep, 2)]); add(`Which line is repeated${of}?`, o, p.rep, false, { k: 'rep', poem: pi }); }
  }
  if (L.hear) {
    const p = ps[ps.length - 1];
    st.open.push(`a sentence on what “${p.sound}” in “${p.title}” makes the reader hear, e.g. ${p.hear}`);
    rows.push(row1(rows.length + 1, vcol(ln(`What does the sound word “${p.sound}” in “${p.title}” make you hear? Write a sentence.`, ROW_IN, 16) + K.writeRow(ROW_IN, 36), 2), 'data-t2-record="1" data-x7-hear="1"'));
  }
  return { html: partHead(st, L.lead) + list(rows, `data-tx-part="x7pq:${pool}"`, 4), grow: true };
};
GEN.x7hear = function (B, pool, lv, g, rng, ctx, st) {
  const P = B[pool];
  const ps = st.x7p;
  const p = ps[ps.length - 1];
  st.open.push(`a sentence on what “${p.sound}” in “${p.title}” makes the reader hear, e.g. ${p.hear}`);
  return { html: block(`${head(P.lead.replace('{w}', p.sound).replace('{t}', p.title), 16)}${K.writeRow(IW, 40)}`, `data-t2-record="1" data-tx-part="x7hear:${pool}"`, true, 'l2-card', 'justify-content:flex-start;') };
};

/* ================================================================ G3-959: the author's tools */
const TOOLS = ['imagery', 'simile', 'onomatopoeia'];
GEN.x7tool = function (B, pool, lv, g, rng, ctx, st, n) {
  const P = B[pool], L = P.lv[lv];
  let items = [];
  const avail = P.items.filter((x) => !st.used.has(x.s));
  // this copy's window of the pool first (two copies never ask the same passages by chance), each tool at least once
  for (let t = 0; t < 300; t++) {
    items = t === 0 ? Array.from({ length: n }, (_, i) => avail[((vNo(ctx) - 1) * n + i) % avail.length]) : take(rng, avail, n);
    const c = {}; items.forEach((x) => { c[x.tool] = (c[x.tool] || 0) + 1; });
    if (new Set(items).size < n || (t < 250 && (Object.keys(c).length < Math.min(3, n) || Object.values(c).some((v) => v > Math.ceil(n / 3) + (n % 3 ? 0 : 0))))) continue;
    break;
  }
  items = rng.shuffle(items);
  const at = places(rng, n, 3);
  const rows = items.map((x, i) => {
    st.used.add(x.s);
    st.key.push(`${st.keyNo++}. ${plain(x.s).slice(0, 40)}… → ${x.tool}${L.why ? '; why: ' + x.why : ''}`);
    st.items.push(plain(x.s));
    let inner = ln(x.s, ROW_IN, 16) + hrow(small('The tool:', 15, 'font-weight:800') + fixedRow(`${pool}${i + 1}`, TOOLS, x.tool), 10);
    if (L.why) {
      const opts = placed(x.why, take(rng, x.whyNot, 2), at[i]);
      inner += small('Why did the author use it? Check one.', 15, 'font-weight:800') + boxOpts(`${pool}${i + 1}w`, opts, at[i], ROW_IN, 16);
    }
    return row1(i + 1, vcol(inner, 4), `data-x7-tool="${esc(x.tool)}"`);
  });
  return { html: partHead(st, L.lead) + list(rows, `data-tx-part="x7tool:${pool}"`), grow: true };
};
const paraOf = (B, ctx, lv, st) => (st.x7para = st.x7para || pickCopy(B.paras, ctx, lv));
GEN.x7para = function (B, pool, lv, g, rng, ctx, st) {
  const P = B[pool];
  const S = paraOf(B, ctx, lv, st);
  st.items.push(S.title);
  const card = K.card(`<div style="display:flex;flex-direction:column;gap:3px"><span class="t2-title" data-dk-box data-t2-texttitle="1" style="font-size:19px;line-height:25px">${esc(S.title)}</span><div class="t2-read" data-dk-box data-tx-para="1" style="width:${IW}px;font-size:16px;line-height:25px">${rich(S.lines.join(' '))}</div></div>`, W, 'auto', `data-t2-text="1" data-tx-part="x7paratext:${pool}" data-tx-title="${esc(S.title)}"`, 'display:flex;padding:8px 14px;');
  // every question offers the paragraph's three tool phrases, in one order on the page (review 2026-12-16: two plain
  // phrases repeated in every question made the one new phrase the answer); only the right one changes
  const order = rng.shuffle(['simile', 'onomatopoeia', 'imagery']);
  const opts = order.map((t) => S.tools[t]);
  const asks = [['simile', 'Which words are a simile?'], ['onomatopoeia', 'Which word is onomatopoeia?'], ['imagery', 'Which words are imagery (they help you see, feel, smell, or taste)?']];
  const rows = asks.map(([k, q], i) => {
    const right = S.tools[k];
    st.key.push(`${st.keyNo++}. ${q} → ${right}`);
    st.items.push(q);
    const id = `${pool}${i + 1}`;
    const item = boxOpts(id, opts, order.indexOf(k), ROW_IN, 16);
    return row1(i + 1, vcol(ln(q, ROW_IN, 16) + item, 4), calcAttr({ k }));
  });
  return { html: card + partHead(st, P.lead) + list(rows, `data-tx-part="x7para:${pool}" data-tx-of="${esc(S.title)}"`), grow: true };
};
GEN.x7explain = function (B, pool, lv, g, rng, ctx, st) {
  const P = B[pool];
  const S = paraOf(B, ctx, lv, st);
  st.open.push(`why the author used one tool, e.g. ${S.why}; the plain sentence with a simile (like or as), e.g. “${S.simileEg}”`);
  return { html: block(`${head(P.lead, 16)}${K.writeRows(2, IW, 40, 4)}${head(P.lead2.replace('{plain}', S.plain), 16)}${K.writeRow(IW, 40)}`, `data-t2-record="1" data-tx-part="x7explain:${pool}"`, true, 'l2-card', 'justify-content:flex-start;') };
};

/* ================================================================ G3-960: first or third person */
const PERSON = ['first person', 'third person'];
GEN.x7pov = function (B, pool, lv, g, rng, ctx, st, n) {
  const L = B[pool];
  const avail = B.pov.filter((x) => (!x.lv || x.lv.includes(lv)) && (!L.who || x.p === 3 || x.who) && !st.used.has(x.s));
  let items = [];
  for (let t = 0; t < 300; t++) {
    items = take(rng, avail, n);
    const first = items.filter((x) => x.p === 1).length;
    if (t < 250 && (first < Math.floor(n / 2) - 0 || first > Math.ceil(n / 2))) continue;
    if (t < 250 && L.traps && items.filter((x) => x.trap).length !== L.traps) continue;
    break;
  }
  items = rng.shuffle(items);
  const at = places(rng, n, 2);
  const rows = items.map((x, i) => {
    st.used.add(x.s);
    const key = PERSON[x.p === 1 ? 0 : 1];
    st.key.push(`${st.keyNo++}. ${key}${L.who ? '; told by ' + (x.p === 1 ? x.who : 'a narrator outside the story') + '; clue words: ' + x.clues.join(', ') : ''}`);
    st.items.push(plain(x.s));
    let inner = ln(x.s, ROW_IN, 16) + fixedRow(`${pool}${i + 1}`, PERSON, key);
    if (L.who) {
      const right = x.p === 1 ? x.who : 'a narrator outside the story';
      const other = x.p === 1 ? 'a narrator outside the story' : x.name;
      const opts = placed(right, [other], at[i]);
      inner += hrow(small('Who tells it?', 15, 'font-weight:800') + chipItem(`${pool}${i + 1}w`, opts, at[i]), 10);
    }
    return row1(i + 1, vcol(inner, 4), calcAttr({ p: x.p, who: x.who || null, name: x.name || null }));
  });
  return { html: partHead(st, L.lead) + list(rows, `data-tx-part="x7pov:${pool}"`, 4), grow: true };
};
GEN.x7rewrite = function (B, pool, lv, g, rng, ctx, st, n) {
  const P = B[pool];
  const items = take(rng, P.items, n);
  const rows = items.map((x, i) => {
    st.key.push(`${st.keyNo++}. ${x.key}${x.also ? ` (Also accept: ${x.also})` : ''}`);
    st.items.push(x.s);
    return row1(i + 1, vcol(ln(`“${x.s}” Write it about **${x.name}**.`, ROW_IN, 16) + writeItem(`${pool}${i + 1}`, x.key, ROW_IN, 40), 4), calcAttr({ s: x.s, name: x.name }));
  });
  return { html: partHead(st, P.lead) + list(rows, `data-tx-part="x7rewrite:${pool}"`), grow: true };
};

/* ================================================================ G3-961: write a poem */
GEN.x7plan = function (B, pool, lv, g, rng, ctx, st) {
  const P = B[pool], L = P.lv[lv];
  st.open.push(L.accept);
  const topics = P.topics.map((t) => X.recChip(t, 'height:34px;padding:0 14px;font-size:16px')).join('');
  const half = Math.floor((IW - 12) / 2);
  const sense = P.senses.map((s) => `<div class="l2-card" data-dk-box style="width:${half}px;display:flex;flex-direction:column;gap:2px;padding:4px 8px;border:2px solid ${T.teal}">${small(s, 15, 'font-weight:800')}${K.writeRows(L.senseRows, half - 20, 36, 2)}</div>`).join('');
  const pattern = L.pattern ? `<div style="display:flex;align-items:center;gap:10px">${small('My rhyme pattern:', 15, 'font-weight:800')}${L.pattern.map((x) => X.recChip(x, 'height:32px;padding:0 12px;font-size:16px')).join('')}${small('Rhyming pairs I can use:', 15, 'font-weight:800;margin-left:8px')}</div>${hrow(K.writeRow(half, 38) + K.writeRow(half, 38), 12)}${hrow(K.writeRow(half, 38) + K.writeRow(half, 38), 12)}` : '';
  return { html: block(`${head(L.lead, 17)}<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">${small('My topic:', 15, 'font-weight:800')}${topics}${small('or my own:', 15, 'font-weight:800')}${K.writeRow(150, 36)}</div><div style="display:flex;flex-wrap:wrap;gap:8px 12px">${sense}</div>${pattern}`, `data-t2-record="1" data-tx-part="x7plan:${pool}"`, !!L.pattern, 'l2-card', 'justify-content:flex-start;gap:14px;') };
};
GEN.x7couplet = function (B, pool, lv, g, rng, ctx, st, n) {
  const P = B[pool];
  let cs = [];
  for (let t = 0; t < 300; t++) {
    cs = take(rng, P.items, n);
    const bank = cs.flatMap((c) => [c.right, c.rhymeOnly, c.senseOnly]);
    // one word only, among all the bank words on the page, rhymes AND makes sense in each couplet
    if (new Set(bank).size === bank.length && cs.every((c) => bank.filter((w) => c.fits.includes(w) && c.rhymes.includes(w)).length === 1)) break;
    cs = [];
  }
  if (!cs.length) throw new Error(`curr-en-tx7a ${st.id}: no couplets with one answer each`);
  const bank = rng.shuffle(cs.flatMap((c) => [c.right, c.rhymeOnly, c.senseOnly]));
  const bankHtml = `<div data-x7-bank="${esc(JSON.stringify(bank))}" style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">${small('Word bank:', 15, 'font-weight:800')}${bank.map((w) => `<span class="c3-tile" data-dk-box style="font-size:18px">${esc(w)}</span>`).join('')}</div>`;
  const rows = cs.map((c, i) => {
    st.key.push(`${st.keyNo++}. ${c.right}`);
    st.items.push(c.l1);
    const l2 = c.l2.split('___');
    return row1(i + 1, vcol(ln(c.l1, ROW_IN, 17) + hrow(`<span class="t2-read" data-dk-box data-tx-line="1" style="font-size:17px;line-height:23px">${esc(l2[0].trim())}</span>${writeItem(`${pool}${i + 1}`, c.right, 170, 40)}<span class="t2-read" data-dk-box style="font-size:17px;line-height:23px">${esc(l2[1] || '')}</span>`, 6), 4), calcAttr({ l1: c.l1, l2: c.l2 }));
  });
  return { html: partHead(st, P.lead) + K.card(bankHtml, W, 'auto', `data-tx-part="x7bank:${pool}"`, 'display:flex;padding:6px 14px;') + list(rows, `data-tx-part="x7couplet:${pool}"`), grow: true };
};
GEN.x7model = function (B, pool, lv, g, rng, ctx, st) {
  const P = B[pool];
  const M = pickCopy(P.poems, ctx, lv);
  st.items.push(M.title);
  const half = Math.floor((IW - 14) / 2);
  const stz = M.st.map((s) => `<div style="display:flex;flex-direction:column;width:${half}px">${s.map((l) => `<div class="t2-read" data-dk-box data-tx-verse="1" style="width:${half}px;font-size:16px;line-height:22px;white-space:nowrap">${rich(l)}</div>`).join('')}</div>`).join('');
  return { html: K.card(`<div style="display:flex;flex-direction:column;gap:3px;width:100%"><div style="display:flex;align-items:center;gap:10px">${small('A model poem', 14, `color:${T.teal};font-weight:800`)}<span class="t2-title" data-dk-box data-t2-texttitle="1" style="font-size:19px;line-height:25px">${esc(M.title)}</span></div><div style="display:flex;gap:14px">${stz}</div>${small(M.note, 14, 'font-weight:700')}</div>`, W, 'auto', `data-t2-text="1" data-tx-part="x7model:${pool}" data-x7-model="${esc(M.title)}"`, 'display:flex;padding:6px 14px;') };
};
/** the writing page: a second child page (kept for the build to hand over as an extra page) */
let PAGE2 = null;
GEN.x7write = function (B, pool, lv, g, rng, ctx, st) {
  const L = B[pool];
  st.open.push(L.accept);
  const RH = L.rowH || 42;
  const stanza = (k, opt) => `<div data-x7-p2stanza="${k}" style="display:flex;flex-direction:column;gap:2px">${small(`Stanza ${k}${opt ? ' (if you want one)' : ''}`, 15, 'font-weight:800')}${Array.from({ length: L.lines }, (_, i) => hrow(K.writeRow(IW - (L.letters ? 40 : 0), RH) + (L.letters ? word(L.letters[i], 18, `color:${T.teal};width:28px`) : ''), 8)).join('')}</div>`;
  const checks = L.checks.map((c) => `<div style="display:flex;align-items:center;gap:8px;width:${Math.floor((IW - 20) / 2)}px">${K.box(24, 24)}<span class="t2-read" data-dk-box style="font-size:16px;line-height:21px;width:${Math.floor((IW - 20) / 2) - 34}px">${esc(c)}</span></div>`).join('');
  const html = `<div data-x7-page2="1" data-t2-record="1" style="display:flex;flex-direction:column;gap:${L.gap || 10}px;width:${W}px">` +
    `<div style="display:flex;align-items:flex-end;gap:10px">${small('Name:', 15, 'font-weight:800')}${K.writeRow(260, 36)}${small('My title:', 15, 'font-weight:800')}${K.writeRow(260, 36)}</div>` +
    (L.form ? `<div style="display:flex;align-items:center;gap:10px">${small('My poem:', 15, 'font-weight:800')}${L.form.map((f) => X.recChip(f, 'height:32px;padding:0 12px;font-size:16px')).join('')}</div>` : '') +
    Array.from({ length: L.stanzas }, (_, k) => stanza(k + 1, L.optional && k + 1 === L.stanzas)).join('') +
    `<div style="display:flex;flex-direction:column;gap:4px">${head(L.checkLead, 16)}<div style="display:flex;flex-wrap:wrap;gap:5px 20px">${checks}</div></div>` +
    (L.feeling ? `<div style="display:flex;flex-direction:column;gap:2px">${small('The feeling I want my reader to have, and the words that give it:', 15, 'font-weight:800')}${K.writeRow(IW, 40)}</div>` : '') + '</div>';
  PAGE2 = K.childPage(L.title, html, 'poem');
  return { html: '' };
};

/* ================================================================ G3-962: pronoun cases */
const blanksOf = (B, ctx, lv, st, pool) => (st['x7b' + pool] = st['x7b' + pool] || pickCopy(B.paragraphs, ctx, lv + (B[pool].off || 0)));
GEN.x7blanks = function (B, pool, lv, g, rng, ctx, st, n) {
  const L = B[pool];
  const S = blanksOf(B, ctx, lv, st, pool);
  st.items.push(S.title);
  const text = S.text.replace(/\{(\d)\}/g, (m, d) => `<span class="x7-gapn" style="white-space:nowrap"><span class="x7-tag">${d}</span><span style="display:inline-block;width:70px;border-bottom:2px solid ${T.ink}"></span></span>`);
  const card = K.card(`<div style="display:flex;flex-direction:column;gap:3px"><span class="t2-title" data-dk-box data-t2-texttitle="1" style="font-size:19px;line-height:25px">${esc(S.title)}</span><div class="t2-read" data-dk-box data-tx-para="1" data-x7-blanktext="${esc(S.text)}" style="width:${IW}px;font-size:17px;line-height:28px">${text.split(/(<span class="x7-gapn"[\s\S]*?<\/span><\/span>)/).map((x, i) => (i % 2 ? x : esc(x))).join('')}</div></div>`, W, 'auto', `data-t2-text="1" data-tx-part="x7blanktext:${pool}" data-tx-title="${esc(S.title)}"`, 'display:flex;padding:8px 14px;');
  const at = places(rng, S.blanks.length, L.k);
  const per = 2, cw = Math.floor((W - (per - 1) * 10) / per);
  const cells = S.blanks.map((b, i) => {
    const opts = placed(b.right, (L.k === 2 ? b.wrong.slice(0, 1) : b.wrong.slice(0, 2)), at[i]);
    st.key.push(`${st.keyNo++}. (${b.n}) ${b.right}`);
    st.items.push(`${S.title} ${b.n}`);
    return `<div class="l2-card" data-dk-box data-x7-blank="${b.n}" style="display:flex;align-items:center;justify-content:center;gap:8px;padding:5px 6px;width:${cw}px;flex:1 1 auto">${K.num(b.n)}${chipItem(`${pool}${i + 1}`, opts, at[i], 'gap:8px;flex-wrap:nowrap')}</div>`;
  });
  return { html: (L.lead ? partHead(st, L.lead) : '') + card + `<div data-tx-part="x7blanks:${pool}" data-tx-of="${esc(S.title)}" style="display:flex;flex-wrap:wrap;gap:8px 10px;width:${W}px;flex:1 1 auto">${cells.join('')}</div>`, grow: true };
};
const CASES = ['does the action', 'receives the action', 'shows who owns it'];
GEN.x7psort = function (B, pool, lv, g, rng, ctx, st, n) {
  const P = B[pool];
  let items = [];
  for (let t = 0; t < 300; t++) {
    items = take(rng, P.items.filter((x) => !st.used.has(x.s)), n);
    const c = [0, 1, 2].map((k) => items.filter((x) => x.c === k).length);
    if (t < 250 && (Math.min(...c) < Math.floor(n / 3) || Math.max(...c) > Math.ceil(n / 3))) continue;
    // "her" both receives and owns: a page with "her" shows it both ways or not at all twice
    break;
  }
  const rows = items.map((x, i) => {
    st.used.add(x.s);
    st.key.push(`${st.keyNo++}. ${plain(x.s)} → ${CASES[x.c]}`);
    st.items.push(plain(x.s));
    return row1(i + 1, vcol(ln(x.s, ROW_IN, 17) + fixedRow(`${pool}${i + 1}`, CASES, CASES[x.c], false, 'gap:8px'), 4), calcAttr({ s: x.s }));
  });
  return { html: partHead(st, P.lead) + list(rows, `data-tx-part="x7psort:${pool}"`), grow: true };
};
GEN.x7draft = function (B, pool, lv, g, rng, ctx, st) {
  const P = B[pool];
  const D = pickCopy(B.drafts, ctx, lv);
  st.items.push(D.title);
  const card = K.card(`<div style="display:flex;flex-direction:column;gap:3px"><span class="t2-title" data-dk-box data-t2-texttitle="1" style="font-size:19px;line-height:25px">${esc(D.title)}</span><div class="t2-read" data-dk-box data-tx-para="1" style="width:${IW}px;font-size:17px;line-height:30px">${esc(D.lines.join(' '))}</div></div>`, W, 'auto', `data-t2-text="1" data-tx-part="x7drafttext:${pool}" data-tx-title="${esc(D.title)}" data-x7-draft="${esc(JSON.stringify(D.lines))}"`, 'display:flex;padding:8px 14px;');
  const rows = D.errors.map((e, i) => {
    st.key.push(`${st.keyNo++}. ${e.bad} → ${e.good}${e.note ? ' (' + e.note + ')' : ''}`);
    return row1(i + 1, hrow(small('Wrong:', 15, 'font-weight:800') + writeItem(`${pool}${i + 1}b`, e.bad, 190, 40) + small('Right:', 15, 'font-weight:800') + writeItem(`${pool}${i + 1}g`, e.good, 190, 40), 12), calcAttr({ bad: e.bad, good: e.good }));
  });
  return { html: partHead(st, P.lead.replace('{n}', D.errors.length)) + card + list(rows, `data-tx-part="x7draft:${pool}" data-tx-of="${esc(D.title)}"`, 5), grow: true };
};

/* ================================================================ the bank's own faults, at load */
const TX4_PARTS = new Set(['learn', 'sort', 'choose', 'pick', 'match', 'order', 'write', 'draw', 'talk', 'text', 'tw', 'pre', 'frame', 'checklist']);
const NEEDS = (plan) => { const need = {}; for (const lv of [1, 2, 3]) for (const p of plan[lv] || []) { const [name, n] = p.split(':'); need[name] = Math.max(need[name] || 0, Number(n) || 1); } return need; };
function bankFaults(bank = BANK) {
  const f = [];
  const tx4Sub = {};
  for (const [id, raw] of Object.entries(bank)) {
    if (!raw.plan) { f.push(`${id}: no plan`); continue; }
    const keep = (lv) => (raw.plan[lv] || []).filter((p) => TX4_PARTS.has(p.split(':')[0].replace(/\d+$/, '')));
    if ([1, 2, 3].some((lv) => keep(lv).length)) { const sub = { lines: raw.lines, teach: raw.teach, plan: { 1: keep(1), 2: keep(2), 3: keep(3) } }; for (const lv of [1, 2, 3]) for (const p of sub.plan[lv]) sub[p.split(':')[0]] = raw[p.split(':')[0]]; tx4Sub[id] = sub; }
    if (JSON.stringify(raw.plan[1]) === JSON.stringify(raw.plan[2]) || JSON.stringify(raw.plan[2]) === JSON.stringify(raw.plan[3])) f.push(`${id}: two levels with the same plan`);
    if (!raw.teach || raw.teach.length < 80) f.push(`${id}: no teaching note`);
    if (!raw.lines) f.push(`${id}: no curriculum line`);
    for (const [name] of Object.entries(NEEDS(raw.plan))) {
      const kind = name.replace(/\d+$/, '');
      if (!TX4_PARTS.has(kind) && !GEN[kind]) f.push(`${id}: the plan names the part ${name}, which no factory has`);
      if (!TX4_PARTS.has(kind) && !['x7strip', 'x7text', 'x7wtext', 'x7mtext'].includes(kind) && !raw[name]) f.push(`${id}: the plan names ${name}, the bank has none`);
    }
  }
  // the TX4 rules of the TX4 parts this batch uses (learn boxes, picture choices, drawings), as TX4 checks its own banks
  for (const x of TX4.bankFaults(tx4Sub)) if (!/two levels with the same plan|no library picture x7art:/.test(x)) f.push(x);
  // pictures: in the library or drawn here; never black and white
  let HAVE = true; try { require('../../image-cache/resolve.js').manifest(); } catch (e) { HAVE = false; }
  if (HAVE) {
    const { fileUri } = require('../../image-cache/resolve.js');
    const seen = new Set();
    const walk = (v) => { if (typeof v === 'string') { const s = pPath(v); if (ART.artName(s)) { if (!ART.NAMES.includes(ART.artName(s))) f.push('no drawing ' + s); return; } const m = /^([A-Za-z][A-Za-z0-9 ]*)\/([a-z0-9_-]+)$/.exec(s); if (m && !seen.has(s)) { seen.add(s); try { fileUri(m[1], m[2]); } catch (e) { f.push('no library picture ' + s); } if (/ bw$/.test(m[1])) f.push('a black-and-white picture ' + s); } } else if (Array.isArray(v)) v.forEach(walk); else if (v && typeof v === 'object') Object.values(v).forEach(walk); };
    walk(bank);
  }
  for (const [id, B] of Object.entries(bank)) {
    if (B.stories && B.stories[0] && B.stories[0].panels) B.stories.forEach((S) => {
      if (S.panels.length !== 4) f.push(`${id} ${S.id}: ${S.panels.length} pictures (4)`);
      if (!(S.problem >= 0 && S.solution === S.problem + 1)) f.push(`${id} ${S.id}: the solution is not the picture after the problem`);
      S.panels.forEach((p, i) => { if (p.id !== `${S.id}-${i + 1}`) f.push(`${id} ${S.id}: picture ${i + 1} is named ${p.id}`); p.pics.forEach(([, l, t, s]) => { if (l < 0 || t < 0 || l + s > 100 || t + s > 100) f.push(`${id} ${p.id}: a picture out of its square`); }); });
    });
    if (B.poems) B.poems.forEach((p) => {
      if (!SCHEMES.includes(p.scheme)) f.push(`${id} ${p.id}: no rhyme scheme`);
      p.st.forEach((s) => { if (s.length !== 4) f.push(`${id} ${p.id}: a stanza of ${s.length} lines`); s.forEach((l) => { if (l.length > 30) f.push(`${id} ${p.id}: the line “${l}” is longer than 30 characters`); }); });
      if (!ALL_LINES(p).includes(p.rep) || ALL_LINES(p).filter((l) => l === p.rep).length < 2) f.push(`${id} ${p.id}: the repeated line is not repeated`);
      if (!ALL_LINES(p).join(' ').includes(p.allit)) f.push(`${id} ${p.id}: the alliteration is not in the poem`);
      if (!new RegExp(`\\b${p.sound}\\b`, 'i').test(ALL_LINES(p).join(' '))) f.push(`${id} ${p.id}: the sound word is not in the poem`);
      [...p.notSound, ...p.notAllit, ...p.notRep].forEach((w) => { if (!ALL_LINES(p).join(' ').toLowerCase().includes(w.toLowerCase())) f.push(`${id} ${p.id}: the option “${w}” is not in the poem`); });
      if (p.notSound.length < 2 || p.notAllit.length < 2 || p.notRep.length < 2) f.push(`${id} ${p.id}: fewer than two wrong options for a question`);
      if (!p.hear) f.push(`${id} ${p.id}: no key for what the sound word makes us hear`);
    });
  }
  return f;
}
const FAULTS = bankFaults();
if (FAULTS.length) throw new Error('curr-en-tx7a bank: ' + FAULTS.slice(0, 40).join('; '));

/* ================================================================ the in-page checks */
/** TX4's in-page check and TX6's pre-K size check, read for this batch's root */
const TX4_CHECK = '(' + TX4.tx4VerifyInPage.toString().replace(/c3-tx4-/g, 'c3-tx7a-').replace(/tx4Grade/g, 'tx7aGrade').replace(/curr-en-tx4/g, 'curr-en-tx7a') + ')()';
const TX6_CHECK = '(' + TX6.tx6VerifyInPage.toString().replace(/c3-tx6-/g, 'c3-tx7a-').replace(/curr-en-tx6/g, 'curr-en-tx7a') + ')()';
function tx7aVerifyInPage() {
  const f = [];
  const R = document.querySelector('[data-dk^="c3-tx7a-"]');
  if (!R) return ['no curr-en-tx7a root'];
  const rect = (e) => e.getBoundingClientRect();
  // a sound box: 56 px or more, one in a row for each letter of its word, in one line
  R.querySelectorAll('[data-x7-cell]').forEach((b) => { if (rect(b).width < 56 || rect(b).height < 56) f.push(`a sound box ${Math.round(rect(b).width)} px (56 or more)`); });
  R.querySelectorAll('[data-tx-part^="x7sbox"] [data-c3-item]').forEach((it) => { const c = [...it.querySelectorAll('[data-x7-cell]')]; const cc = JSON.parse(it.dataset.txCalc || '{}'); const w = cc.w || ''; if (c.length !== (cc.boxes || w.length)) f.push(`${w}: ${c.length} boxes for ${w.length} sounds${cc.boxes ? ` (${cc.boxes} in every row)` : ''}`); if (c.length && new Set(c.map((x) => Math.round(rect(x).top))).size > 1) f.push(`${w}: its boxes wrap to a second line`); });
  // a story picture 100 px or more; its pictures inside it
  R.querySelectorAll('[data-x7-panel]').forEach((p) => { const r = rect(p); if (r.width < 100) f.push(`a story picture ${Math.round(r.width)} px wide (100 or more)`); p.querySelectorAll('img').forEach((im) => { const q = rect(im); if (q.left < r.left - 1 || q.right > r.right + 1 || q.top < r.top - 1 || q.bottom > r.bottom + 1) f.push('a picture runs out of its story picture'); }); });
  // the reading log: every row inside its card, a minute box 22 px or more
  R.querySelectorAll('[data-x7-min]').forEach((c) => { if (rect(c).width < 22 || rect(c).height < 22) f.push(`a minute box ${Math.round(rect(c).width)} x ${Math.round(rect(c).height)} px`); });
  R.querySelectorAll('[data-x7-day]').forEach((d) => { const card = d.closest('.l2-card'); if (card && rect(d).right > rect(card).right + 1) f.push('a log row runs out of its card'); });
  // the stop signs and the word-partner tags: each number once in its text
  R.querySelectorAll('[data-tx-part^="x7mtext"]').forEach((t) => { const ns = [...t.querySelectorAll('[data-x7-stop]')].map((s) => s.dataset.x7Stop); if (new Set(ns).size !== ns.length) f.push('a stop number twice'); });
  // a verse never wraps nor runs out
  R.querySelectorAll('[data-x7-line]').forEach((e) => { if (e.scrollWidth > rect(e).width + 2) f.push(`a verse runs out: "${e.textContent.slice(0, 30)}"`); });
  // five chips in one row (never wrapped)
  R.querySelectorAll('[data-tx-fixed]').forEach((it) => { const c = [...it.querySelectorAll('.c3-chip')]; if (c.length && new Set(c.map((x) => Math.round(rect(x).top))).size > 1) f.push(`the chips of ${it.dataset.c3Item} wrap`); });
  // the second child page: everything inside its body
  document.querySelectorAll('[data-x7-page2]').forEach((p) => { const body = p.closest('.ws-body'); if (!body) return; const b = rect(body); p.querySelectorAll('[data-dk-box], [data-dk-writerow]').forEach((e) => { const q = rect(e); if (q.bottom > b.bottom + 0.5 || q.right > b.right + 0.5) f.push('the writing page runs out of its page'); }); const rows = p.querySelectorAll('[data-dk-writerow]'); rows.forEach((r) => { if (rect(r).height < 36) f.push('a writing row on the writing page below 36 px'); }); if (rect(p).height < b.height * 0.7) f.push(`the writing page fills ${Math.round((100 * rect(p).height) / b.height)} % of its page`); });
  return f;
}

/** makeTx7aType({ id, slug, i18n, exerciseType }) */
function makeTx7aType({ id, slug, i18n, printTitle, exerciseType }) {
  const g = GRADE(id);
  if (!BANK[id]) throw new Error('curr-en-tx7a: no bank for ' + id);
  const prek = PREK.has(id);
  return {
    id, slug, gradeBand: { k: 'K', g1: 'G1', g2: 'G2', g3: 'G3' }[g], assetClass: 'icon-placement', exerciseType,
    themeAxis: { applicable: false },
    onlyLocales: ['en'],
    difficulty: { 1: {}, 2: {}, 3: {} },
    i18n,
    ...(printTitle ? { printTitle } : {}),
    tx7a: true,
    build({ difficulty: lv, locale }, ctx) {
      const L = String(locale || 'en').slice(0, 2);
      if (L !== 'en') throw new Error(`${id}: printed in American English only (no ${locale} page; the type teaches a Texas ${prek ? 'pre-K guideline' : 'TEKS line'})`);
      const level = Number(lv) || 2;
      PAGE2 = null;
      const out = withArt(() => TX4.buildPage(id, level, ctx.rng, ctx, typeBank(id)));
      const page2 = PAGE2; PAGE2 = null;
      const title = (i18n.en && i18n.en.title) || id;
      const teacher = prek ? out.teacher.map((x) => (x.label === 'Texas TEKS' ? { ...x, label: 'Texas Prekindergarten Guidelines' } : x)) : out.teacher;
      return {
        bodyHtml: `<style>${DK.CSS}${X.CSS}${CSS}</style><div class="dk-root" data-ws-content data-dk="c3-tx7a-${id.toLowerCase()}" data-c3-level="${level}" data-tx7a-grade="${g}"${g === 'k' ? ' data-t2-grade="k"' : ''}${prek ? ' data-x7-prek="1"' : ''} style="justify-content:space-between;gap:9px">${out.html}</div>`,
        meta: { level, ...out.meta },
        extraPages: [].concat(page2 ? [{ title: page2.title, bodyHtml: `<style>${DK.CSS}${X.CSS}${CSS}</style>${page2.bodyHtml}` }] : [], [teacherPage(title, teacher)]),
      };
    },
    levelSetWords(meta) { return (meta.items || []).map((x) => 'item:' + x); },
    async verify(page) {
      return [].concat(await page.evaluate(DK.dkVerifyInPage), await page.evaluate(X.K.c3VerifyInPage), await page.evaluate(TX4_CHECK), prek ? await page.evaluate(TX6_CHECK) : [], await page.evaluate(tx7aVerifyInPage));
    },
  };
}
function typeBank(id) {
  if (!BANK[id]) throw new Error('curr-en-tx7a: no bank for ' + id);
  return TX4.normBank(BANK[id]);
}

module.exports = { makeTx7aType, bankFaults, typeBank, tx7aVerifyInPage, TX4_CHECK, TX6_CHECK, GRADE, PREK, KINDS, FIXES, SCHEMES, TOOLS, PERSON, CASES, plain, rich, ALL_LINES };
