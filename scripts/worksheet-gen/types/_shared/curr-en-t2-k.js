/**
 * curr-en-t2-k.js — the Kindergarten modes of the English C3 batch T2 (Daily Teaching System, 2026-12-14). The teacher
 * reads every text, question and option aloud (a Kindergarten child reads almost nothing alone); the child circles,
 * checks, draws, colors. Each mode returns { html, meta, teacher } (teacher = the parts of the teacher's page).
 *
 *   K-753 kparts     Word Parts Help: one or more (-s), not (un-), without (-less)            L.K.4.b
 *   K-754 real/k     Soft and Noisy Things at School                                          L.K.5.c
 *   K-755 knew/story A New Word in a Story                                                    RL.K.4
 *   K-756 knew/fact  A New Word in a Fact Text                                                RI.K.4
 *   K-757 kcover/story  Who Wrote It? Who Drew It? (storybooks)                               RL.K.6
 *   K-758 kcover/fact   Who Wrote It? Who Drew It? (fact books)                               RI.K.6
 *   K-759 kreasons   The Author's Reasons                                                     RI.K.8
 *   K-760 kkinds     Storybook, Poem, or Fact Book?                                           RL.K.5
 *   K-761 ktalkrules Our Talk Rules                                                           SL.K.1.a
 *   K-762 kturns     Talk With a Partner: Ask, Answer, Ask Again   (record)                   SL.K.1.b
 *   K-763 kaskhelp   Who Can Help? What Can I Ask?                                            SL.K.3
 *   K-764 kdescribe  Show and Tell: Say More                         (record)                  SL.K.4
 *   K-765 kstars     Speaking Stars                                  (record)                  SL.K.6
 *   K-766 kauthor    Our Author Study                                (record)                  W.K.7
 *   K-767 kfind      Find the Answer                                                          W.K.8
 */
'use strict';
const X = require('./curr-en-t2-kit.js');
const ART = require('./curr-en-t2-art.js');
const B = require('../../data/curr-en/t2.js');
const { K, T, C, W, IW, esc, vNo, picture, part, lead, readBox, picItem, picMulti, chipItem, optItem, tickOpt, faceOpt, recTick, recChip, field, drawGrow, block, growZone, zone, places, placed, unpatterned, copyOrder, teacherPage } = X;
const MODES = {};
const take = (rng, a, n) => rng.shuffle(a.slice()).slice(0, n);
const byCopy = (list, ctx, off = 0) => list[(vNo(ctx) - 1 + off) % list.length];
/** the word with its part in red ("cat" + "s", "un" + "happy", "a cloud" + "less" + " sky") */
function wordWithPart(word, p) {
  if (!p) return esc(word);
  if (p === 'un') return `<span class="t2-part">un</span>${esc(word.slice(2))}`;
  const i = word.indexOf(p, p === 's' ? word.length - 1 : 0);
  return esc(word.slice(0, i)) + `<span class="t2-part">${esc(p)}</span>` + esc(word.slice(i + p.length));
}
const nRow = (n, inner, attrs = '', extra = '') => K.card(`<div style="display:flex;align-items:center;gap:14px;width:100%">${K.num(n)}${inner}</div>`, W, 'auto', attrs, `display:flex;align-items:center;padding:6px 14px;flex:1 1 auto;${extra}`);
const stack = (rows, gap = 8) => `<div style="display:flex;flex-direction:column;gap:${gap}px;flex:1 1 auto;width:${W}px">${rows.join('')}</div>`;
const underline = (text, word) => esc(text).replace(new RegExp(`\\b(${word})\\b`, 'i'), '<span class="t2-u">$1</span>');

/* ================================================================ K-753 word parts */
MODES.kparts = (lv, rng, ctx) => {
  const S = B.KPARTS.filter((x) => x.kind === 's'), P = B.KPARTS.filter((x) => x.kind !== 's');
  const nS = lv === 1 ? 4 : lv === 2 ? 3 : 2, nP = lv === 1 ? 0 : lv === 2 ? 1 : 3;
  const pickBases = (pool, n, used) => { const out = []; for (const x of rng.shuffle(pool.slice())) { const base = x.id.replace(/s$/, ''); if (out.length < n && !used.has(base)) { out.push(x); used.add(base); } } return out; };
  const used = new Set();
  let partRows = [];
  if (nP) {
    // level 3: one word with its part and the same word without it (happy / unhappy), so the part decides
    const affixed = P.filter((x) => x.part);
    const first = rng.pick(affixed);
    partRows = [first];
    if (lv === 3) { const ctrl = P.find((x) => !x.part && x.kind === first.kind && x.id !== first.id && x.right === first.wrong); if (ctrl) partRows.push(ctrl); }
    for (const x of rng.shuffle(affixed.slice())) if (partRows.length < nP && !partRows.includes(x) && x.kind !== first.kind) partRows.push(x);
    for (const x of rng.shuffle(affixed.slice())) if (partRows.length < nP && !partRows.includes(x)) partRows.push(x);
  }
  const rows = copyOrder(rng, ctx, pickBases(S, nS, used).concat(partRows), (x) => !!x.part);
  const at = places(rng, rows.length, 2);
  const size = lv === 1 ? 116 : lv === 2 ? 112 : 92;
  const rowsHtml = rows.map((x, i) => nRow(i + 1, `<div style="display:flex;flex-direction:column;gap:2px;width:${lv === 3 ? 250 : 230}px"><span class="t2-word" data-dk-box style="font-size:${x.word.length > 9 ? 24 : 30}px;line-height:${x.word.length > 9 ? 30 : 36}px">${lv === 3 ? esc(x.word) : wordWithPart(x.word, x.part)}</span></div>` +
    picItem('p' + (i + 1), placed(x.right, [x.wrong], at[i]), at[i], size, 26, 'margin-left:auto'), `data-t2-kparts="${x.id}"`));
  const meta = { words: rows.map((x) => x.word) };
  const teacher = [
    { label: 'Read aloud', text: lv === 1 ? 'Read each word to the class. Stretch the -s at the end a little: "cat-s". Ask: "Is there one, or more than one? Listen for the -s at the end." Each child circles the picture that shows the word.'
      : `Read each word to the class. Stretch the part${lv === 2 ? ' in red' : ''} a little: "cat-s", "un-happy", "cloud-less". Ask: "Is there one, or more than one? Is it happy, or NOT happy? Are there clouds, or no clouds?"${lv === 3 ? ' The words are all in black: the children listen for the part.' : ''} Each child circles the picture that shows the word.` },
    { label: 'What the parts mean', text: '-s at the end: more than one.   un- at the start: not.   -less at the end: without.' },
    { label: 'Key', text: rows.map((x, i) => `${i + 1}. ${x.word}: ${x.right.startsWith('many:') ? 'the picture with more than one' : x.right.startsWith('one:') && x.kind === 's' ? 'the picture with one' : x.right.replace(/^one:/, '').split('/')[1].replace(/_/g, ' ')}`).join('\n') },
  ];
  return { html: stack(rowsHtml, 8), meta, teacher };
};

/* ================================================================ K-754 / G1-785 real-life word connections */
MODES.real = (lv, rng, ctx, grade) => {
  const R = B.REAL[grade];
  const words = Object.keys(R.rows);
  const nRows = grade === 'k' ? (lv === 1 ? 1 : 2) : lv;
  const nPics = lv === 1 ? (grade === 'k' ? 5 : 8) : 6;
  const which = grade === 'k' ? (lv === 1 ? [words[(vNo(ctx) - 1) % 2]] : words) : (lv === 3 ? words : take(rng, words, nRows));
  const size = lv === 1 ? (grade === 'k' ? 96 : 104) : lv === 2 || grade === 'k' ? 82 : 76;
  const items = [];
  const rowsHtml = which.map((w, i) => {
    const r = R.rows[w];
    let nYes;
    for (let t = 0; t < 20; t++) { nYes = rng.int(2, nPics - 2); if (r.yes.length >= nYes) break; }
    const yes = take(rng, r.yes, nYes), no = take(rng, r.no.filter((p) => !yes.includes(p)), nPics - nYes);
    const pics = copyOrder(rng, ctx, yes.concat(no), (p) => yes.includes(p));
    items.push([w, yes]);
    return block(`<div style="display:flex;align-items:center;gap:10px">${K.num(i + 1)}${K.head(`Circle each thing that is ${w}.`, '', 'font-size:19px;line-height:23px')}</div>` + picMulti('w' + (i + 1), pics, yes, size, 8, 'justify-content:center;flex-wrap:wrap;row-gap:10px;width:100%'), `data-t2-word="${w}"`);
  });
  let own;
  if (grade === 'k') {
    const draws = lv === 3 ? R.draw : [lv === 1 ? `Draw something ${which[0]} in our classroom.` : R.draw[1]];
    own = block(`<div style="display:flex;align-items:center;gap:10px">${K.num(which.length + 1)}${K.head(lv === 3 ? R.drawBoth : draws[0], '', lv === 3 ? 'font-size:17px;line-height:21px;white-space:normal' : 'font-size:19px;line-height:23px')}</div>` +
      `<div style="display:flex;gap:12px;flex:1 1 auto">${draws.map((d) => K.drawBox(lv === 3 ? (IW - 12) / 2 : IW, 150, lv === 3 ? d.replace('Draw ', '').replace(/\.$/, '') : '', 'data-t2-record="1"', 'flex:1 1 auto;')).join('')}</div>`, 'data-t2-record="1"', true);
  } else {
    const ws = which.slice(0, lv === 1 ? 1 : 2).map((w) => `A ${w} place in my home:`);
    own = block(`<div style="display:flex;align-items:center;gap:10px">${K.num(which.length + 1)}${K.head('Think of your own home. Write.', '', 'font-size:19px;line-height:23px')}</div>` + ws.map((x) => field(x, IW, 50, 260)).join('') + `${K.small('Draw one of the places.', '', 'font-size:15px')}${K.drawBox(IW, lv === 3 ? 44 : 90, '', 'data-t2-record="1"', 'flex:1 1 auto;')}`, 'data-t2-record="1"', true);
  }
  const html = stack(rowsHtml.concat([own]), 10);
  const teacher = [
    { label: 'How to use the page', text: grade === 'k' ? 'Talk first: What is soft? Can you find something soft in our room? What is noisy? Then read each line aloud. The children circle EVERY picture that fits the word. Last, they draw a thing or a place from our own classroom (no wrong answer: talk about what they drew).' : 'Talk first: Where is it cozy at home? What is noisy? What gets hot? The children read the word and circle EVERY picture it fits. Then they write places from their own home (no wrong answer).' },
    { label: 'Key', text: items.map(([w, yes], i) => `${i + 1}. ${w}: ${yes.map((p) => p.split('/')[1].replace(/_/g, ' ')).join(', ')}`).join('\n') },
  ];
  return { html, meta: { words: which }, teacher };
};

/* ================================================================ K-755 / K-756 a new word in a text */
MODES.knew = (lv, rng, ctx, genre) => {
  const pool = genre === 'story' ? B.NEWWORD_STORY : B.NEWWORD_FACT;
  const n = lv === 1 ? 2 : 3;
  // never two feeling words that look alike on one page (the emotion faces): at most two emotion items
  let picks;
  for (let t = 0; t < 50; t++) { picks = take(rng, pool, n); if (picks.filter((x) => x.right.startsWith('emotions/')).length <= 2) break; }
  const drawLast = lv === 3;
  const at = places(rng, drawLast ? n - 1 : n, 3);
  const size = lv === 1 ? 128 : 96;
  const cards = picks.map((x, i) => {
    const textHtml = `<div class="t2-read" data-dk-box data-t2-line="1" style="width:${IW - 40}px;font-size:${lv === 1 ? 21 : 19}px;line-height:${lv === 1 ? 30 : 27}px">${underline(x.text, x.word)}</div>`;
    const ask = `<span class="t2-ask" data-dk-box>Ask: What does “${esc(x.word)}” mean?</span>`;
    const last = drawLast && i === n - 1;
    const choose = last ? K.drawBox(IW, 120, '', `data-c3-item="w${i + 1}" data-c3-key="${esc(x.right)}"`, 'flex:1 1 auto;')
      : picItem('w' + (i + 1), placed(x.right, lv === 3 && x.close ? x.close : x.wrong, at[i]), at[i], size, 40, 'justify-content:center;width:100%');
    return block(`<div style="display:flex;align-items:flex-start;gap:10px">${K.num(i + 1)}${textHtml}</div><div style="flex:1 1 auto;display:flex;flex-direction:column;justify-content:center;gap:8px"><div style="display:flex;align-items:center;gap:10px;padding-left:38px">${ask}${last ? `<span class="t2-ask" data-dk-box style="color:${T.ink}">Draw what it means.</span>` : ''}</div>${choose}</div>`, `data-t2-newword="${x.id}"`, true);
  });
  const teacher = [
    { label: 'Read aloud', text: `Read each ${genre === 'story' ? 'little story' : 'fact text'} aloud. Point to the underlined word. Model the question: "What does ___ mean?" Read the text again and ask the children which words help (for example: he fell asleep, so drowsy must mean tired). Then each child circles the picture that shows the word.` },
    { label: 'Key', text: picks.map((x, i) => `${i + 1}. ${x.word}: ${x.right.split('/')[1].replace(/_/g, ' ')}${drawLast && i === n - 1 ? ' (the child draws it)' : ''}`).join('\n') },
  ];
  return { html: stack(cards, 10), meta: { words: picks.map((x) => x.word) }, teacher };
};

/* ================================================================ K-757 / K-758 who wrote it, who drew it */
const JOBS = [['activities/writing', 'wrote the words'], ['occupations/artist', 'made the pictures']];
function jobRow(id, name, roles, size) {
  // roles: which of the two jobs this person did (indexes); a person who did both gets a multi item
  const opts = JOBS.map(([p, cap], j) => `<div style="display:flex;flex-direction:column;align-items:center;gap:2px">${X.pickPic(p, roles.includes(j), size, 4)}<span class="l2-small" data-dk-box style="font-size:${size < 80 ? 14 : 15}px;white-space:nowrap">${cap}</span></div>`).join('');
  const key = roles.length === 2 ? '11' : JOBS[roles[0]][0];
  return `<div style="display:flex;align-items:center;gap:14px"><span class="t2-word" data-dk-box style="font-size:${name.length > 6 ? 18 : 24}px;line-height:${name.length > 6 ? 22 : 28}px;width:${name.length > 6 ? 110 : 80}px;white-space:normal">${esc(name)}</span>` +
    `<div data-c3-item="${esc(id)}"${roles.length === 2 ? ' data-c3-multi="1"' : ''} data-c3-key="${esc(key)}" style="display:flex;gap:16px;align-items:flex-start">${opts}</div></div>`;
}
MODES.kcover = (lv, rng, ctx, genre) => {
  const two = lv === 1 ? [byCopy(B.COVERS[genre], ctx, 1)] : take(rng, B.COVERS[genre], lv === 2 ? 2 : 1);
  const covers = two.map((c) => ({ ...c, kind: 'two' }));
  if (lv === 3) covers.push({ ...byCopy(B.COVERS.same[genre], ctx), kind: 'same' });
  const meta = { covers: covers.map((c) => c.title) };
  const keyLines = [];
  const peopleOf = (c, ci = 0) => {
    const pair = [[c.author, [0]], [c.illustrator, [1]]];
    // level 1 has one cover: the copies take turns with who comes first
    const people = c.kind === 'same' ? [[c.by, [0, 1]]] : lv === 1 ? (vNo(ctx) % 2 ? pair.reverse() : pair) : ((vNo(ctx) + ci) % 2 ? pair.reverse() : pair); // the copies take turns, so copy 2 never repeats the pattern of copy 1
    people.forEach(([nm, r]) => keyLines.push(`"${c.title}": ${nm} ${r.length === 2 ? 'wrote the words AND made the pictures' : r[0] === 0 ? 'wrote the words (the author)' : 'made the pictures (the illustrator)'}`));
    return people;
  };
  // a cover with its people beside it (one row of the page)
  const coverRow = (c, idx, coverW, picSize, jobSize) => block(`<div data-t2-cover="${esc(c.title)}" style="display:flex;align-items:center;gap:22px;width:${IW}px">${ART.cover(c, coverW, picSize, genre)}` +
    `<div style="display:flex;flex-direction:column;gap:14px">${peopleOf(c, idx).map(([nm, r], j) => jobRow(`c${idx + 1}-${j + 1}`, nm, r, jobSize)).join('')}</div></div>`, '', true, 'l2-card', 'justify-content:center;');
  let parts;
  if (lv === 1) {
    const c = covers[0];
    parts = [block(`<div data-t2-cover="${esc(c.title)}" style="display:flex;flex-direction:column;align-items:center;gap:18px;width:${IW}px">${ART.cover(c, 310, 200, genre)}` +
      `<div style="display:flex;flex-direction:column;gap:14px">${peopleOf(c).map(([nm, r], j) => jobRow(`c1-${j + 1}`, nm, r, 96)).join('')}</div></div>`, '', true, 'l2-card', 'justify-content:center;')];
  } else if (lv === 2) parts = covers.map((c, i) => coverRow(c, i, 230, 120, 84));
  else {
    parts = covers.map((c, i) => coverRow(c, i, 176, 74, 66));
    parts.push(block(`<div style="display:flex;align-items:center;gap:10px">${K.num(3)}${K.head(`Make a cover for your own ${genre === 'fact' ? 'fact book' : 'book'}. You are the author and the illustrator!`, '', 'font-size:17px;line-height:21px;white-space:normal')}</div>` +
      `<div style="display:flex;gap:14px;flex:1 1 auto"><div style="display:flex;flex-direction:column;gap:6px;flex:1 1 auto">${field('Title:', 380, 40, 60)}${K.drawBox(380, 110, '', 'data-t2-record="1"', 'flex:1 1 auto;')}</div>` +
      `<div style="display:flex;flex-direction:column;justify-content:flex-end;gap:8px">${field('Written by', 240, 40, 96)}${field('Illustrated by', 240, 40, 116)}</div></div>`, 'data-t2-record="1"', true));
  }
  const head = lead(lv === 1 ? 'Who did each job? Circle the picture.' : 'Who did each job? Circle the pictures.', 19);
  const teacher = [
    { label: 'Read aloud', text: `Read each cover aloud and point: "Written by ... — the AUTHOR wrote the words. Illustrated by ... — the ILLUSTRATOR made the pictures." Then read each name. The child circles the job that person did.${lv === 3 ? ' On one cover a single name did both jobs: circle both pictures.' : ''}` },
    { label: 'About the covers', text: `The covers with two names are books children made in a class: one child wrote the words, a friend made the pictures.${lv === 3 ? ` On "${covers[covers.length - 1].title}" one person, ${covers[covers.length - 1].by}, did both jobs: wrote the words and made the pictures.` : ''}` },
    { label: 'Key', text: keyLines.join('\n') + (lv === 3 ? '\n3. The child’s own cover: no wrong answer (the child writes their own name on both lines).' : '') },
  ];
  return { html: stack([head].concat(parts), 10), meta, teacher };
};

/* ================================================================ K-759 the author's reasons */
MODES.kreasons = (lv, rng, ctx) => {
  const p = byCopy(B.POINTS, ctx, 2 * (lv - 1)); // the copies and the levels each take another point
  const nOther = lv === 1 ? 1 : 2;
  const rows = copyOrder(rng, ctx, p.reasons.map((r) => ({ s: r[0], pic: r[1], reason: true })).concat(take(rng, p.others, nOther).map((r) => ({ s: r[0], pic: r[1], reason: false }))), (x) => x.reason);
  const size = lv === 1 ? 124 : lv === 2 ? 100 : 72;
  const pointCard = K.card(`<div style="display:flex;flex-direction:column;gap:2px"><span class="l2-small" data-dk-box style="font-size:15px">The author’s point:</span><span class="t2-word" data-dk-box style="font-size:26px;line-height:32px">${esc(p.point)}</span></div>${picture(p.pic, 84)}`,
    W, 'auto', 'data-t2-point="1"', 'display:flex;align-items:center;justify-content:space-between;padding:6px 16px;', 'l2-card l2-cream');
  const item = `<div data-c3-item="reasons" data-c3-multi="1" data-c3-key="${rows.map((x) => (x.reason ? 1 : 0)).join('')}" style="display:flex;flex-direction:column;gap:8px;flex:1 1 auto">` +
    rows.map((x, i) => K.card(`<div style="display:flex;align-items:center;gap:14px;width:100%">${K.num(i + 1)}<span class="t2-read" data-dk-box data-t2-line="${i + 1}" style="width:${IW - 60 - size - 30}px;font-size:20px;line-height:27px">${esc(x.s)}</span>${X.pickPic(x.pic, x.reason, size, 4)}</div>`, W, 'auto', '', 'display:flex;align-items:center;padding:6px 14px;flex:1 1 auto;')).join('') + '</div>';
  const parts = [pointCard, lead('Circle the picture of each reason the author gives.', 19), item];
  if (lv === 3) parts.push(block(`<div style="display:flex;align-items:center;gap:10px">${K.num(rows.length + 1)}${K.head('Draw one more reason of your own.', '', 'font-size:18px;line-height:22px')}</div>${K.drawBox(IW, 84, '', 'data-t2-record="1"', '')}`, 'data-t2-record="1"'));
  const teacher = [
    { label: 'Read aloud', text: `Read the author's point: "${p.point}" Then read each sentence and ask: "Does this tell WHY ${p.point.replace(/\.$/, '').replace(/^./, (c) => c.toLowerCase())}?" A reason tells why. A sentence can be true and still not be a reason.` },
    { label: 'Key', text: rows.map((x, i) => `${i + 1}. ${x.s} — ${x.reason ? 'a reason (circle)' : 'true, but not a reason'}`).join('\n') + (lv === 3 ? `\n${rows.length + 1}. Own reason: any reason that tells why (for example: ${p.reasons[0][0]})` : '') },
  ];
  return { html: stack(parts, 9), meta: { point: p.id }, teacher };
};

/* ================================================================ K-760 storybook, poem or fact book */
const KIND_LABEL = { story: 'storybook', poem: 'poem', fact: 'fact book' };
const CLUE = { story: 'a character', poem: 'it rhymes', fact: 'facts' };
MODES.kkinds = (lv, rng, ctx) => {
  let cards;
  if (lv === 3) { const topic = byCopy(['bee', 'rain', 'snow', 'cat'], ctx, Math.floor(rng.int(0, 3))); cards = rng.shuffle(B.KINDS_K.filter((c) => c.topic === topic)); }
  else if (lv === 1) cards = rng.shuffle(['story', 'poem', 'fact'].map((k) => rng.pick(B.KINDS_K.filter((c) => c.kind === k))));
  else {
    for (let t = 0; t < 50; t++) { const extra = rng.pick(['story', 'poem', 'fact']); cards = ['story', 'poem', 'fact', extra].map((k) => B.KINDS_K.filter((c) => c.kind === k)); const pick = []; for (const list of cards) { const free = list.filter((c) => !pick.includes(c) && !pick.some((q) => q.topic === c.topic)); if (free.length) pick.push(rng.pick(free)); } if (pick.length === 4) { cards = rng.shuffle(pick); break; } }
  }
  const cols = ['story', 'poem', 'fact'];
  const rows = cards.map((c, i) => {
    const page = `<div data-t2-minipage="${c.id}" style="display:flex;align-items:center;gap:12px;width:${lv === 3 ? 330 : 420}px">${picture(c.pic, lv === 1 ? 104 : 84)}<div style="display:flex;flex-direction:column">` +
      `<span class="t2-title" data-dk-box style="font-size:20px;line-height:24px">${esc(c.title)}</span>${c.lines.map((l) => `<span class="t2-read" data-dk-box style="font-size:${lv === 3 ? 16 : 18}px;line-height:${lv === 3 ? 20 : 23}px;width:${(lv === 3 ? 330 : 420) - (lv === 1 ? 104 : 84) - 12}px">${esc(l)}</span>`).join('')}</div></div>`;
    const ticks = `<div data-c3-item="k${i + 1}" data-c3-key="${KIND_LABEL[c.kind]}" style="display:flex;flex-direction:column;gap:4px">${cols.map((k) => tickOpt(KIND_LABEL[k], k === c.kind, 26, 17)).join('')}</div>`;
    const clue = lv === 3 ? `<div data-c3-item="c${i + 1}" data-c3-key="${CLUE[c.kind]}" style="display:flex;flex-direction:column;gap:4px">${cols.map((k) => tickOpt(CLUE[k], k === c.kind, 26, 17)).join('')}</div>` : '';
    return K.card(`<div style="display:flex;align-items:center;gap:12px;width:100%">${K.num(i + 1)}${page}<div style="margin-left:auto;display:flex;gap:16px">${ticks}${clue}</div></div>`, W, 'auto', `data-t2-kind="${c.kind}"`, 'display:flex;align-items:center;padding:6px 12px;flex:1 1 auto;');
  });
  const head = lead(lv === 3 ? 'What kind is it? Check. What tells you? Check.' : 'What kind of page is it? Check the box.', 19);
  const teacher = [
    { label: 'Read aloud', text: 'Read each little page aloud (read the poems with their beat). Ask: "Is it a storybook, a poem, or a fact book? How do you know?" A storybook has characters and something happens. A poem has short lines that often rhyme. A fact book tells facts about real things.' + (lv === 3 ? ' All three pages are about the same thing: the kind of text is what is different.' : '') },
    { label: 'Key', text: cards.map((c, i) => `${i + 1}. "${c.title}": ${KIND_LABEL[c.kind]}${lv === 3 ? ` — clue: ${CLUE[c.kind]}` : ''}`).join('\n') },
  ];
  return { html: stack([head].concat(rows), 9), meta: { pages: cards.map((c) => c.id) }, teacher };
};

/* ================================================================ K-761 our talk rules */
MODES.ktalkrules = (lv, rng, ctx) => {
  const rules = rng.shuffle([B.TALKRULES.topic].concat(take(rng, B.TALKRULES.rules, lv === 1 ? 2 : 3)));
  let order; for (let t = 0; t < 100; t++) { order = rng.shuffle(rules.map((_, i) => i)); if (order.every((x, i) => x !== i)) break; }
  const rights = order.map((i) => ({ f: { pic: rules[i][1] }, key: rules[i][1] }));
  const keyIdx = rules.map((_, i) => order.indexOf(i));
  const match = X.S.matchBoard({ lefts: rules.map((r) => ({ text: r[0], long: true })), rights, key: keyIdx, cardW: 420, rightW: lv === 1 ? 150 : 120, cardH: lv === 1 ? 128 : lv === 2 ? 66 : 60, figSize: lv === 1 ? 108 : 56, gap: 8, id: 'r' });
  const parts = [part(1, 'Draw a line from each rule to its picture.'), match];
  let acts = [];
  if (lv > 1) {
    acts = copyOrder(rng, ctx, take(rng, B.TALKRULES.acts.filter((a) => a[1]), 2).concat(take(rng, B.TALKRULES.acts.filter((a) => !a[1]), lv === 2 ? 1 : 2)), (a) => a[1]);
    parts.push(part(2, 'Does the child keep the talk rules? Circle the face.'));
    parts.push(`<div style="display:flex;flex-direction:column;gap:6px">${acts.map(([s, ok], i) => K.card(`<div style="display:flex;align-items:center;gap:12px;width:100%">${K.num(String.fromCharCode(65 + i))}<span class="t2-read" data-dk-box data-t2-line="${i + 1}" style="width:420px;font-size:18px;line-height:23px">${esc(s)}</span>` +
      `<div data-c3-item="a${i + 1}" data-c3-key="${ok ? 'good' : 'not'}" style="display:flex;gap:18px;margin-left:auto">${faceOpt('good', ok, 44)}${faceOpt('not', !ok, 44)}</div></div>`, W, 'auto', '', `display:flex;align-items:center;padding:${lv === 3 ? 1 : 4}px 14px;`)).join('')}</div>`);
  }
  parts.push(block(`<div style="display:flex;align-items:center;gap:10px">${K.num(lv > 1 ? 3 : 2)}${K.head('After our story talk: color a star for each rule you kept.', '', 'font-size:18px;line-height:22px')}</div>` +
    `<div style="display:flex;justify-content:space-around;align-items:center;flex:1 1 auto">${rules.map((r) => `<div style="display:flex;flex-direction:${lv === 1 ? 'column' : 'row'};align-items:center;gap:8px">${picture(r[1], lv === 1 ? 92 : 56)}${K.art(ART.star(lv === 1 ? 54 : 38))}</div>`).join('')}</div>`, 'data-t2-record="1"', true));
  const teacher = [
    { label: 'Read aloud', text: 'Read each rule and act it out with the class. The children draw a line from the rule to its picture.' + (lv > 1 ? ' Then read each sentence about a child: if the child keeps the rules, circle the smiling face; if not, circle the sad face.' : '') + ' Do the last part after a real story talk: each child colors a star beside each rule they kept (no wrong answer; talk about one rule to work on).' },
    { label: 'Key', text: rules.map((r, i) => `${i + 1}. ${r[0]} — ${r[1].split('/')[1]}`).join('\n') + (acts.length ? '\n' + acts.map(([s, ok], i) => `${String.fromCharCode(65 + i)}. ${s} — ${ok ? 'keeps the rules (smile)' : 'does not (sad face)'}`).join('\n') : '') },
  ];
  return { html: stack(parts, lv === 3 ? 5 : 8), meta: { rules: rules.length, acts: acts.length }, teacher };
};

/* ================================================================ K-762 partner talk (record) */
MODES.kturns = (lv, rng, ctx) => {
  const [topic, pic] = byCopy(B.TALKTOPICS, ctx, (lv - 1) * 2);
  const rounds = lv === 1 ? 2 : 3;
  const top = K.card(`${picture(pic, 110)}<div style="display:flex;flex-direction:column;gap:4px"><span class="l2-small" data-dk-box style="font-size:15px">Talk with your partner about:</span><span class="t2-word" data-dk-box style="font-size:30px;line-height:36px">${esc(topic)}</span>` +
    `<div style="display:flex;gap:8px;flex-wrap:wrap">${['What do you like?', 'Why?', 'Tell me more.'].map((s) => recChip(s, 'font-size:15px')).join('')}</div></div>`, W, 'auto', 'data-t2-record="1"', 'display:flex;align-items:center;gap:18px;padding:8px 16px;', 'l2-card l2-cream');
  const turn = (who, what, icon) => `<div style="display:flex;align-items:center;gap:8px">${K.art(icon)}<span class="t2-word" data-dk-box style="font-size:17px;line-height:21px">${who} ${what}</span>${K.art(ART.dot(36))}</div>`;
  const roundRows = (n, swap) => Array.from({ length: n }, (_, i) => K.card(`<div style="display:flex;align-items:center;gap:14px;width:100%">${K.num(i + 1)}` +
    `${turn(swap ? 'My partner' : 'I', swap ? 'asks.' : 'ask.', ART.bubble('?', 40))}${K.art(ART.arrow(46))}${turn(swap ? 'I' : 'My partner', swap ? 'answer.' : 'answers.', ART.bubble('…', 40))}</div>`, W, 'auto', 'data-t2-record="1"', 'display:flex;align-items:center;padding:6px 14px;flex:1 1 auto;')).join('');
  const parts = [top, lead('Color a dot for each turn. Keep the talk going!', 19), `<div style="display:flex;flex-direction:column;gap:7px">${roundRows(rounds, false)}</div>`];
  if (lv === 3) parts.push(lead('Now switch: your partner asks, you answer.', 17), `<div style="display:flex;flex-direction:column;gap:7px">${roundRows(3, true)}</div>`);
  parts.push(block(`${K.head('Draw something your partner told you.', '', 'font-size:18px;line-height:22px')}${K.drawBox(IW, lv === 3 ? 70 : 100, '', 'data-t2-record="1"', 'flex:1 1 auto;')}`, 'data-t2-record="1"', true));
  const teacher = [
    { label: 'How to use the page', text: 'Pairs sit knee to knee. Read the topic and the three question starters. The first child asks, the partner answers, and the first child asks again about the answer ("Why?" "Tell me more."). After each turn, the child who talked colors a dot. Model one round with a child first.' },
    { label: 'No wrong answer', text: 'This page records the talk; there is nothing to mark right or wrong. Watch for: staying on the topic, asking about what the partner said, and keeping it going for every round.' },
  ];
  return { html: stack(parts, 9), meta: { topic }, teacher };
};

/* ================================================================ K-763 who can help, what can I ask */
// level 3 ends with a problem of the child’s own to solve aloud (one per copy)
const OWN_PROBLEMS = [
  ['Your friend shows you a new game, but you do not understand the rules.', 'Can you show me how to play?'],
  ['You cannot reach a book on a high shelf.', 'Can you help me reach that book, please?'],
  ['Your shoelace came untied, and you cannot tie it.', 'Can you help me tie my shoe, please?'],
  ['You lost your mitten on the playground.', 'Can you help me find my mitten, please?'],
];
MODES.kaskhelp = (lv, rng, ctx) => {
  const n = lv === 3 ? 2 : 3;
  // each copy takes the next situations in the list, so copy 2 never repeats copy 1
  const sits = rng.shuffle(Array.from({ length: n }, (_, i) => B.ASKHELP[((vNo(ctx) - 1) * n + i + (lv - 1)) % B.ASKHELP.length]));
  const atW = places(rng, n, 3), atQ = places(rng, n, 3);
  const size = lv === 1 ? 104 : 74;
  const rows = sits.map((s, i) => {
    const who = picItem('who' + (i + 1), placed(s.who, s.whoWrong, atW[i]), atW[i], size, lv === 1 ? 22 : 8);
    const q = lv > 1 ? optItem('q' + (i + 1), placed(s.q, s.qWrong, atQ[i]), atQ[i], 236, 16) : '';
    return K.card(`<div style="display:flex;flex-direction:column;gap:6px;width:100%"><div style="display:flex;align-items:center;gap:12px">${K.num(i + 1)}<span class="t2-read" data-dk-box data-t2-line="1" style="width:${IW - 50}px;font-size:20px;line-height:26px">${esc(s.text)}</span></div>` +
      `<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding-left:38px">${lv > 1 ? `<div style="display:flex;flex-direction:column;gap:2px">${K.small('Who can help?', '', 'font-size:14px')}${who}</div><div style="display:flex;flex-direction:column;gap:2px">${K.small('What can you ask?', '', 'font-size:14px')}${q}</div>` : who}</div></div>`,
    W, 'auto', `data-t2-sit="${s.id}"`, 'display:flex;align-items:center;padding:6px 14px;flex:1 1 auto;');
  });
  const parts = [lead(lv === 1 ? 'Who can help? Circle the person.' : 'Circle who can help. Check what you can ask.', 19), `<div style="display:flex;flex-direction:column;gap:8px;flex:1 1 auto">${rows.join('')}</div>`];
  if (lv === 3) parts.push(block(`<div style="display:flex;align-items:center;gap:10px">${K.num(3)}<span class="t2-read" data-dk-box style="width:${IW - 50}px;font-size:19px;line-height:25px">${esc(byCopy(OWN_PROBLEMS, ctx)[0])}</span></div>` +
    `<div style="flex:1 1 auto;display:flex;gap:14px;align-items:stretch">${K.drawBox(220, 100, 'Who can help? Draw.', '', 'flex:1 1 auto;')}<div style="display:flex;flex-direction:column;justify-content:flex-end;gap:4px"><span class="t2-ask" data-dk-box>What can you ask? Tell your teacher.</span>${K.writeRow(IW - 236, 46)}</div></div>`, 'data-t2-record="1"', true));
  const teacher = [
    { label: 'Read aloud', text: 'Read each problem, then name the three people (and read the three questions). Ask: "Who can help with this? What words will you use to ask?" Practice saying the question aloud, in a clear voice, looking at the helper.' + (lv === 3 ? ` In the last part there is no wrong answer: the child draws a helper and tells you a question; write it down for the child (for example: "${byCopy(OWN_PROBLEMS, ctx)[1]}").` : '') },
    { label: 'Key', text: sits.map((s, i) => `${i + 1}. ${s.who.split('/')[1].replace(/_2$/, '').replace(/_/g, ' ')}${lv > 1 ? ` — "${s.q}"` : ''}`).join('\n') },
  ];
  return { html: stack(parts, 9), meta: { problems: sits.map((s) => s.id) }, teacher };
};

/* ================================================================ K-764 show and tell: say more (record) */
const SWATCHES = [['red', C.codeRed], ['blue', C.codeBlue], ['yellow', C.codeYellow], ['green', C.codeGreen], ['brown', C.codeBrown], ['pink', C.codePink]];
MODES.kdescribe = (lv, rng, ctx) => {
  // copy 2 asks for something else, so the two copies are two show-and-tells; level 1 copy 2 a familiar person (SL.K.4)
  const person = lv === 1 && vNo(ctx) % 2 === 0;
  const kind = person ? 'person' : lv === 1 ? 'thing' : lv === 2 ? 'place' : 'fun time';
  const ask = person ? 'Draw someone in your family.' : (lv === 1 ? ['Draw a thing you like.', 'Draw a toy you like.'] : lv === 2 ? ['Draw a place you go.', 'Draw a place where you play.'] : ['Draw a fun time you had.', 'Draw a time you played outside.'])[(vNo(ctx) - 1) % 2];
  const chipRow = (label, words) => `<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">${K.label(label, '', 'font-size:16px;width:150px')}${words.map((w) => recChip(w, 'font-size:18px;height:38px')).join('')}</div>`;
  const colors = `<div style="display:flex;align-items:center;gap:10px">${K.label('Its colors:', '', 'font-size:16px;width:150px')}${SWATCHES.map(([w, c]) => `<span data-dk-box data-t2-record="1" style="display:inline-flex;flex-direction:column;align-items:center;gap:1px"><span style="width:30px;height:30px;border-radius:50%;background:${c};border:2px solid ${T.ink};box-sizing:border-box"></span><span class="l2-small" style="font-size:12px">${w}</span></span>`).join('')}</div>`;
  // (US review 2026-12-14) a child whose person is not in the bank (an aunt, a foster parent, two moms) writes the word
  const orLine = `<span style="display:inline-flex;align-items:flex-end;gap:6px">${K.label('or:', '', 'font-size:16px')}<span data-dk-box data-t2-record="1" style="display:inline-block;width:120px;height:30px;border-bottom:2px solid #6b6b6b"></span></span>`;
  const details = person ? [chipRow('Who is it?', ['mom', 'dad', 'grandma', 'grandpa', 'sister', 'brother']).replace(/<\/div>$/, orLine + '</div>'), chipRow('They like to:', ['play', 'cook', 'read', 'sing']), field('With them I like to', IW, 44, 170)]
    : lv === 1 ? [colors, chipRow('It is:', ['big', 'small']), chipRow('It feels:', ['soft', 'hard', 'bumpy', 'smooth'])]
    : lv === 2 ? [chipRow('It is:', ['inside', 'outside']), chipRow('It is:', ['big', 'small']), chipRow('It sounds:', ['quiet', 'noisy']), field('There I can', IW, 44, 110)]
      : [chipRow('Who was there?', ['my family', 'my friends', 'my class']), field('Where?', IW, 44, 80), `<div style="display:flex;align-items:center;gap:10px">${K.label('I felt:', '', 'font-size:16px;width:150px')}${['happy', 'excited', 'surprised', 'tired'].map((e) => `<span data-dk-box data-t2-record="1" style="display:inline-flex;flex-direction:column;align-items:center">${picture('emotions/' + e, 56)}<span class="l2-small" style="font-size:12px">${e}</span></span>`).join('')}</div>`];
  const parts = [block(`<div style="display:flex;align-items:center;gap:10px">${K.num(1)}${K.head(ask, '', 'font-size:19px;line-height:23px')}</div>${K.drawBox(IW, 220, '', 'data-t2-record="1"', 'flex:1 1 auto;')}`, 'data-t2-record="1"', true),
    block(`<div style="display:flex;align-items:center;gap:10px">${K.num(2)}${K.head('Circle the words you will say about it.', '', 'font-size:19px;line-height:23px')}</div>${details.join('')}`, 'data-t2-record="1"'),
    block(`<div style="display:flex;align-items:center;gap:10px">${K.num(3)}${K.head(lv === 3 ? 'Tell a partner. Then your partner asks you one question, and you tell one more thing.' : person ? 'Tell a partner about them. Say one more thing!' : 'Tell a partner about it. Say one more thing!', '', 'font-size:17px;line-height:21px;white-space:normal')}${K.art(ART.star(34))}</div>`, 'data-t2-record="1"')];
  const teacher = [
    { label: 'How to use the page', text: `The child draws ${kind === 'person' ? 'someone in their family' : `a ${kind} they know well`}, circles the words that tell about ${kind === 'person' ? 'them' : 'it'}, and then tells a partner, using the circled words. Prompt for one more detail: "${{ thing: 'What color is it? What do you do with it?', person: 'Who is it? What do you like to do together?', place: 'Who is there? What can you do there?', 'fun time': 'Who was with you? What happened?' }[kind]}" The partner colors the star when the child adds one more detail.` },
    { label: 'No wrong answer', text: 'Every drawing and every circled word is the child’s own. Listen for describing words and one extra detail told with support.' },
  ];
  return { html: stack(parts, 10), meta: { kind }, teacher };
};

/* ================================================================ K-765 speaking stars (record) */
MODES.kstars = (lv, rng, ctx) => {
  const stars = [['I talk loud enough.', 'body parts/mouth'], ['I look at my listeners.', 'body parts/eye'], ['I say one idea at a time.', null]].slice(0, lv === 1 ? 2 : 3);
  const faces = ['happy', 'sad', 'excited', 'scared', 'angry', 'tired'];
  const topic = byCopy(['the weekend', 'recess', 'a story we read', 'my family', 'rainy days', 'my birthday'], ctx);
  const parts = [K.card(`<div style="display:flex;flex-direction:column;gap:6px;width:100%">${K.head('My speaking stars', '', 'font-size:20px;line-height:24px')}${stars.map(([s, p]) => `<div style="display:flex;align-items:center;gap:14px">${p ? picture(p, 64) : `<div style="width:64px;display:flex;justify-content:center">${K.art(ART.bubble('1', 56))}</div>`}<span class="t2-word" data-dk-box style="font-size:19px;line-height:24px;width:330px">${esc(s)}</span>${K.art(ART.star(46))}${K.small('my partner colors', '', 'font-size:14px')}</div>`).join('')}</div>`, W, 'auto', 'data-t2-record="1"', 'padding:8px 14px;', 'l2-card l2-cream'),
    block(`<div style="display:flex;align-items:center;gap:10px">${K.num(1)}${K.head(`I feel ... (circle a face) when I think about ${topic}.`, '', 'font-size:18px;line-height:22px;white-space:normal')}</div><div style="display:flex;justify-content:space-around">${faces.map((e) => `<span data-dk-box data-t2-record="1" style="display:inline-flex;flex-direction:column;align-items:center">${picture('emotions/' + e, 70)}<span class="l2-small" style="font-size:13px">${e}</span></span>`).join('')}</div>`, 'data-t2-record="1"'),
    block(`<div style="display:flex;align-items:center;gap:10px">${K.num(2)}${K.head('because ... (draw why)', '', 'font-size:18px;line-height:22px')}</div>${K.drawBox(IW, 150, '', 'data-t2-record="1"', 'flex:1 1 auto;')}${lv === 3 ? field('I feel', IW, 44, 70) : ''}`, 'data-t2-record="1"', true),
    block(`<div style="display:flex;align-items:center;gap:10px">${K.num(3)}${K.head('Stand up and say: “I feel ... because ... .” Your partner colors a star for each thing you did.', '', 'font-size:17px;line-height:21px;white-space:normal')}</div>`, 'data-t2-record="1"')];
  const teacher = [
    { label: 'How to use the page', text: `Read the speaking stars and model each one (a quiet voice and a loud-enough voice; looking at the floor and looking at the listeners; one idea, then the next). The child circles a feeling about ${topic}, draws why${lv === 3 ? ' and writes the feeling word' : ''}, then says the whole sentence "I feel ... because ..." to a partner or the class. The partner colors a star for each thing the speaker did.` },
    { label: 'No wrong answer', text: 'Every feeling is allowed. What we look at is how the child speaks: loud enough, to the listeners, one clear idea.' },
  ];
  return { html: stack(parts, 9), meta: { stars: stars.length, topic }, teacher };
};

/* ================================================================ K-766 our author study (record) */
MODES.kauthor = (lv) => {
  const nb = lv === 1 ? 2 : 3;
  const bw = Math.floor((IW - (nb - 1) * 12) / nb);
  const books = Array.from({ length: nb }, (_, i) => `<div data-dk-box data-t2-record="1" style="width:${bw}px;display:flex;flex-direction:column;gap:4px;align-items:center">${K.label('Book ' + (i + 1), '', 'font-size:16px')}${K.drawBox(bw, lv === 1 ? 150 : lv === 2 ? 120 : 108, '', '', '')}${K.writeRow(bw, 40)}${K.art(ART.heart(36))}</div>`).join('');
  const parts = [block(`<div style="display:flex;align-items:center;gap:10px">${K.num(1)}${field('Our author:', IW - 40, 46, 120)}</div><div style="display:flex;gap:12px">${books}</div>`, 'data-t2-record="1"'),
    block(`<div style="display:flex;align-items:center;gap:10px">${K.num(2)}${K.head('My favorite part of my favorite book:', '', 'font-size:18px;line-height:22px')}</div>${K.drawBox(IW, lv === 3 ? 100 : 120, '', 'data-t2-record="1"', 'flex:1 1 auto;')}`, 'data-t2-record="1"', true),
    block(`<div style="display:flex;align-items:center;gap:10px">${K.num(3)}${K.head('I like it because ...', '', 'font-size:18px;line-height:22px')}</div>${K.writeRow(IW, 46)}${lv === 3 ? K.writeRow(IW, 46) : ''}`, 'data-t2-record="1"')];
  if (lv === 3) parts.push(`<div data-t2-strip="1" style="display:flex;align-items:center;gap:8px;width:${W}px">${K.art(X.A.scissors())}<div class="c3-cut" data-dk-box style="width:${W - 30}px;padding:6px 12px;display:flex;align-items:center;gap:8px"><span class="t2-word" style="font-size:18px">For our class chart:</span>${field('I like', 430, 40, 50)}</div></div>`);
  const teacher = [
    { label: 'How to use the page', text: 'Choose one author and read several of the author’s books with the class over a week or two. Write the author’s name for the children. After each book, the children draw it and write or copy its title. Last, each child colors the heart of the favorite book, draws the favorite part and dictates or writes why.' + (lv === 3 ? ' Cut off the strip at the bottom and glue the strips onto a class chart: "Our favorite books by ___".' : '') },
    { label: 'No wrong answer', text: 'An opinion is the child’s own. Look for a clear choice and a reason ("because ...").' },
  ];
  return { html: stack(parts, 9), meta: { books: nb }, teacher };
};

/* ================================================================ K-767 find the answer */
MODES.kfind = (lv, rng, ctx) => {
  const q = byCopy(B.RESEARCH, ctx, lv - 1); // copies 1 and 2 (and the levels) each take another question
  const facts = q.facts.map((f, i) => ({ s: f[0], pic: f[1], right: i === q.answer }));
  const order = rng.shuffle(facts.map((_, i) => i));
  const shown = order.map((i) => facts[i]);
  const size = lv === 1 ? 92 : 74;
  const qCard = K.card(`<span class="l2-small" data-dk-box style="font-size:15px">Our question:</span><span class="t2-word" data-dk-box style="font-size:26px;line-height:32px">${esc(q.q)}</span>`, W, 'auto', 'data-t2-question="1"', 'display:flex;flex-direction:column;padding:6px 16px;', 'l2-card l2-cream');
  const factCard = `<div data-c3-item="fact" data-c3-key="${esc(q.facts[q.answer][1])}" style="display:flex;flex-direction:column;gap:6px">` + K.card(`<span class="t2-title" data-dk-box style="font-size:20px;line-height:24px">Fact card: ${esc(q.title)}</span>` +
    shown.map((f, i) => `<div style="display:flex;align-items:center;gap:14px">${K.num(i + 1)}<span class="t2-read" data-dk-box data-t2-line="${i + 1}" style="width:${IW - 60 - size - 30}px;font-size:19px;line-height:25px">${esc(f.s)}</span>${X.pickPic(f.pic, f.right, size, 4)}</div>`).join(''), W, 'auto', 'data-t2-factcard="1"', 'display:flex;flex-direction:column;gap:5px;padding:6px 14px;') + '</div>';
  const parts = [qCard, lead('Circle the picture of the fact that answers our question.', 18), factCard];
  if (lv >= 2) parts.push(block(`<div style="display:flex;align-items:center;gap:10px">${K.num(2)}${K.head(lv === 2 ? 'Draw the answer. Write a label.' : 'Draw the answer. Write a label.', '', 'font-size:18px;line-height:22px')}</div><div style="display:flex;gap:12px;align-items:stretch;flex:1 1 auto">${K.drawBox(lv === 2 ? 360 : 300, lv === 2 ? 190 : 80, '', `data-c3-item="draw" data-c3-key="${esc(q.word)}"`, 'flex:1 1 auto;')}<div style="display:flex;flex-direction:column;justify-content:flex-end;gap:2px">${K.small('Label:', '', 'font-size:15px')}${K.writeRow(240, 46)}</div></div>`, '', true));
  if (lv === 3) parts.push(block(`<div style="display:flex;align-items:center;gap:10px">${K.num(3)}${K.head(byCopy(B.RESEARCH_OWN, ctx) + ' Remember, then draw.', '', 'font-size:17px;line-height:21px;white-space:normal')}</div>${K.drawBox(IW, 114, '', 'data-t2-record="1"', 'flex:1 1 auto;')}`, 'data-t2-record="1"', true));
  if (lv === 1) parts.push(block(`${K.head('Draw the answer.', '', 'font-size:18px;line-height:22px')}${K.drawBox(IW, 150, '', `data-c3-item="draw" data-c3-key="${esc(q.word)}"`, 'flex:1 1 auto;')}`, '', true));
  const teacher = [
    { label: 'Read aloud', text: `Read the question: "${q.q}" Then read the fact card, one fact at a time, and ask after each one: "Does this fact answer our question?" The children circle the picture of the fact that answers it, then draw the answer${lv > 1 ? ' and write a label (copy the word from the fact, or write the sounds they hear)' : ''}.${lv === 3 ? ' In the last part, the children answer a question from something the class did together: talk about it first, then they draw.' : ''}` },
    { label: 'Key', text: `The fact that answers: "${q.facts[q.answer][0]}" (picture: ${q.facts[q.answer][1].split('/')[1].replace(/_/g, ' ')}). Label: ${q.word}.${lv === 3 ? ' The class-experience question has no single answer: it comes from what your class did.' : ''}` },
  ];
  return { html: stack(parts, 9), meta: { question: q.id }, teacher };
};

module.exports = { MODES };
