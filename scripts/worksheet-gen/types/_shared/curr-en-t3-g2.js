/**
 * curr-en-t3-g2.js — the Grade 2 modes of the English C3 batch T3 (Daily Teaching System, 2026-12-14). A second grader
 * reads the sentences and short texts alone; the teacher reads the instructions and, where the teacher's page says so,
 * a text aloud. Each mode returns { html, meta, teacher }.
 *
 *   G2-760 collective   Group Words: a Flock, a Herd, a Team                 L.2.1.a
 *   G2-761 reflexive    Myself, Ourselves: Reflexive Pronouns                L.2.1.c
 *   G2-762 register:g2  Talking to a Friend or Writing to the Principal      L.2.3.a
 *   G2-763 reread       Read It Three Times: Smooth and Expressive (record)  RF.2.4.b
 *   G2-764 wh           Who, What, Where, When, Why, How?                    RI.2.1
 *   G2-765 bold:g2      Bold Words: Use the Sentences, Then the Glossary     RI.2.4
 *   G2-766 purpose      What Does the Author Want to Do?                     RI.2.6
 *   G2-767 reasons      The Author's Point and Its Reasons                   RI.2.8
 *   G2-768 poem         Rhyme, Repeat, Beat: Words in a Poem                 RL.2.4
 *   G2-769 illus:g2     What Does the Picture Tell?                          RL.2.7
 *   G2-770 rules:g2     Our Discussion Rules                                 SL.2.1.a
 *   G2-771 clarify      Ask to Understand                                    SL.2.1.c
 *   G2-772 listener     Listener Card: A Fact, Praise, and a Question        SL.2.3
 *   G2-773 fullsent:g2  Answer in a Complete Sentence                        SL.2.6
 *   G2-774 twotexts     Two Texts, One Topic                                 RI.2.9
 *   G2-775 dictspell    Check Your Spelling in a Dictionary                  L.2.2.e
 *   G2-776 lookup       Look It Up: Dictionary and Glossary                  L.2.4.e
 */
'use strict';
const X = require('./curr-en-t3-kit.js');
const B = require('../../data/curr-en/t3-g2.js');
const B3 = require('../../data/curr-en/t3-g3.js');
const { K, T, W, IW, esc, vNo, picture, part, lead, readBox, chipItem, optItem, tickOpt, recTick, block, places, placed, copyOrder, unpatterned, teacherPage,
  numberedText, paraText, poemBox, gapItem, writeItem, line, labelTable, foldStrip } = X;
const MODES = {};
const take = (rng, a, n) => rng.shuffle(a.slice()).slice(0, n);
const byCopy = (list, ctx, off = 0) => list[(vNo(ctx) - 1 + off) % list.length];
const stack = (rows, gap = 8) => `<div style="display:flex;flex-direction:column;gap:${gap}px;flex:1 1 auto;width:${W}px">${rows.join('')}</div>`;
const grow = (rows, gap = 7) => `<div style="display:flex;flex-direction:column;gap:${gap}px;flex:1 1 auto">${rows.join('')}</div>`;
/** a numbered row card that grows with the page */
const row1 = (n, inner, attrs = '', extra = '') => K.card(`<div style="display:flex;align-items:center;gap:12px;width:100%">${K.num(n)}${inner}</div>`, W, 'auto', attrs, `display:flex;align-items:center;padding:5px 14px;flex:1 1 auto;${extra}`);
const head = (s, size = 17) => K.head(s, '', `font-size:${size}px;line-height:${size + 4}px`);
const sp = (post) => (/^[.,!?;:’]/.test(post) ? "" : " ");
/** a gap and the mark after it never part across lines (a period alone on the next line reads as a mistake) */
const tail = (g, post) => (/^[.,!?;:’]/.test(post) ? `<span style="white-space:nowrap">${g}${esc(post.slice(0, 1))}</span>${esc(post.slice(1))}` : `${g} ${esc(post)}`);
const gap = (w = 90) => `<span class="t2-gap" style="width:${w}px"></span>`;
/** a small box the child writes a number in (key = the number) */
const numBox = (id, key, size = 38) => `<div data-c3-item="${esc(id)}" data-c3-key="${esc(key)}" style="line-height:0;flex-shrink:0">${K.box(size, size)}</div>`;
/** a place to write a sentence: two rows of grade-2 ruling (44 px, as G2-776 L1) */
const ownRows = (label, n = 2, h = 44) => block(`${head(label)}${K.writeRows(n, IW, h, 4)}`, 'data-t2-record="1"', true, 'l2-card', 'justify-content:flex-start;');

/* ================================================================ G2-760 group words */
MODES.collective = (lv, rng, ctx) => {
  const pool = B.COLLECTIVE.filter((x) => (lv === 3 ? true : !x.lv3) && (lv === 1 ? x.pic : true));
  // items with different group words on one page (a word that is the answer twice would tell itself)
  let items;
  for (let t = 0; t < 200; t++) {
    const n = lv === 1 ? 5 : lv === 2 ? 6 : 5;
    const pick = lv === 3 ? take(rng, pool.filter((x) => x.lv3), 2).concat(take(rng, pool.filter((x) => !x.lv3), n - 2)) : take(rng, pool, n);
    if (new Set(pick.map((x) => x.right)).size !== pick.length) continue;
    // a bunch of flowers is also right: bunch never stands in the box beside the flowers
    if (lv === 3 && pick.some((x) => x.noun === 'flowers') && pick.some((x) => x.right === 'bunch')) continue;
    if (lv === 3) { const extra = pick.map((x) => x.wrong).reduce((a, b) => a.filter((w) => b.includes(w))).filter((w) => !pick.some((x) => x.right === w) && !(w === 'bunch' && pick.some((x) => x.noun === 'flowers'))); if (!extra.length) continue; pick.extra = extra[rng.int(0, extra.length - 1)]; }
    items = pick; break;
  }
  const extraWord = items.extra;
  items = rng.shuffle(items);
  items.extra = extraWord;
  const keys = items.map((x, i) => `${i + 1}. ${x.s[0]} ${x.right}${sp(x.s[1])}${x.s[1]}`);
  const at = places(rng, items.length, 3);
  let parts;
  if (lv === 1) {
    parts = [lead('Look at each picture. Circle the group word that fits.', 19), grow(items.map((x, i) => row1(i + 1, picture(x.pic, 86) + `<div style="display:flex;flex-direction:column;gap:8px">${line(`${esc(x.s[0])} ${tail(gap(100), x.s[1])}`, 470, 19)}${chipItem('g' + (i + 1), placed(x.right, x.wrong.slice(0, 2), at[i]), at[i])}</div>`)))];
  } else if (lv === 2) {
    parts = [lead('Read each sentence. Circle the group word that fits.', 19), grow(items.map((x, i) => row1(i + 1, line(`${esc(x.s[0])} ${tail(gap(90), x.s[1])}`, 330, 18) + `<div style="margin-left:auto">${chipItem('g' + (i + 1), placed(x.right, take(rng, x.wrong, 2), at[i]), at[i])}</div>`))),
      ownRows('Write your own sentence with a group word.')];
  } else {
    const box = rng.shuffle(items.map((x) => x.right).concat(items.extra));
    parts = [block(`${head('Word box (one word is not used):')}<div style="display:flex;gap:10px;flex-wrap:wrap">${box.map((w) => K.tile(w)).join('')}</div>`, 'data-c3-zone="box"'),
      lead('Write the group word from the box that fits each sentence.', 18), grow(items.map((x, i) => row1(i + 1, line(`${esc(x.s[0])} ${tail(gapItem('g' + (i + 1), x.right, 140), x.s[1])}`, IW - 50, 18)))),
      ownRows('Write your own sentence with a group word that is not in the box.')];
  }
  return { html: stack(parts, 8), meta: { words: items.map((x) => x.right) }, teacher: [
    { label: 'How to use the page', text: 'A group word (a collective noun) names a group of things as one: a flock of birds, a herd of cows, a team of players. Read each sentence aloud with the class. Ask, "Which word names this group?" Try each choice in the sentence and listen: "a herd of birds" does not sound right; "a flock of birds" does.' + (lv === 3 ? ' One word in the box does not fit any sentence.' : '') },
    { label: 'Key', text: keys.join('\n') + (lv === 3 ? `\nNot used: ${items.extra}` : '') + (lv >= 2 ? '\nOwn sentence: any sentence that uses a group word correctly.' : '') }] };
};

/* ================================================================ G2-761 reflexive pronouns */
const SUBJ = { I: 'myself', we: 'ourselves', 'Sam and I': 'ourselves', you: 'yourself', Ben: 'himself', Tom: 'himself', Grandpa: 'himself', 'Mr. Brown': 'himself', Maya: 'herself', Lily: 'herself', Emma: 'herself',
  'the kids': 'themselves', 'my sisters': 'themselves', 'Mom and Dad': 'themselves', 'the cat': 'itself', 'the puppy': 'itself' };
const CLOSE = { himself: 'herself', herself: 'himself', ourselves: 'themselves', themselves: 'ourselves', myself: 'yourself', yourself: 'myself', itself: 'themselves' };
MODES.reflexive = (lv, rng, ctx) => {
  const n = lv === 1 ? 6 : lv === 2 ? 7 : 6;
  let items;
  for (let t = 0; t < 200; t++) {
    items = take(rng, B.REFLEXIVE.filter((x) => lv === 3 || !x.lv), n);
    const r = items.map((x) => SUBJ[x.subj]);
    if (new Set(r).size >= Math.min(5, n - 1) && !items.some((x, i) => items.findIndex((y) => SUBJ[y.subj] === SUBJ[x.subj]) !== i && SUBJ[x.subj] === 'yourself')) break;
  }
  const at = places(rng, items.length, 3);
  const opts = items.map((x, i) => {
    const right = SUBJ[x.subj];
    const far = B.REFLEXIVES.filter((w) => w !== right && w !== CLOSE[right] && !(right === 'itself' && (w === 'herself' || w === 'himself')));
    const wrong = lv === 1 ? take(rng, far, 2) : [CLOSE[right], take(rng, far, 1)[0]];
    return placed(right, rng.shuffle(wrong), at[i]);
  });
  const help = block(`${head('I → myself · you → yourself · he → himself · she → herself · it → itself · we → ourselves · they → themselves', 15)}`, 'data-c3-zone="help"');
  let parts;
  if (lv <= 2) {
    parts = [lv === 1 ? help : '', lead(lv === 1 ? 'Read each sentence. Circle the word that fits.' : 'Read each sentence. Who is it about? Circle the word that fits.', 19), grow(items.map((x, i) => row1(i + 1, line(`${esc(x.s[0])} ${tail(gap(100), x.s[1])}`, 330, 18) + `<div style="margin-left:auto">${chipItem('p' + (i + 1), opts[i], at[i])}</div>`)))];
  } else {
    parts = [block(`${head('Word box:')}<div style="display:flex;gap:10px;flex-wrap:wrap">${B.REFLEXIVES.filter((w) => w !== 'itself' || items.some((x) => SUBJ[x.subj] === 'itself')).map((w) => K.tile(w)).join('')}</div>`, 'data-c3-zone="box"'),
      lead('Write the word that fits each sentence. Look back: who is the sentence about? A word can be used more than once, and some words are not used.', 17), grow(items.map((x, i) => row1(i + 1, line(`${esc(x.s[0])} ${tail(gapItem('p' + (i + 1), SUBJ[x.subj], 150), x.s[1])}`, IW - 50, 18)))),
      ownRows('Write a sentence about something you did by yourself. Use myself.')];
  }
  return { html: stack(parts.filter(Boolean), 8), meta: { subjects: items.map((x) => x.subj) }, teacher: [
    { label: 'How to use the page', text: 'A reflexive pronoun points back to the person the sentence is about: "Ben looked at himself." Find who the sentence is about first (Ben, so he → himself). One person: -self (myself, yourself, himself, herself, itself). More than one: -selves (ourselves, themselves).' },
    { label: 'Key', text: items.map((x, i) => `${i + 1}. ${x.s[0]} ${SUBJ[x.subj]}${sp(x.s[1])}${x.s[1]}`).join('\n') + (lv === 3 ? '\nOwn sentence: any sentence that uses myself correctly, e.g. "I made my bed by myself."' : '') }] };
};

/* ================================================================ G2-762 formal and informal */
MODES.register = (lv, rng, ctx, kind) => {
  if (kind === 'g3') return require('./curr-en-t3-g3.js').MODES.spoken(lv, rng, ctx);
  const msgs = rng.shuffle(B.REGISTER.slice());
  const nSort = lv === 1 ? 6 : 4, nChoose = lv === 1 ? 1 : lv === 2 ? 2 : 0;
  const sortMsgs = msgs.slice(0, nSort), chooseMsgs = msgs.slice(nSort, nSort + nChoose);
  // the sentence to rewrite: never one whose formal version stands on the page, never a greeting or a closing
  const rewrite = msgs.slice(nSort + nChoose).filter((m) => !['hello', 'bye'].includes(m.id)).slice(0, lv === 3 ? 2 : lv === 2 ? 1 : 0);
  let rows;
  for (let t = 0; t < 100; t++) { rows = sortMsgs.map((m, i) => (i % 2 ? { text: m.formal, key: 1 } : { text: m.informal[rng.int(0, 1)], key: 0 })); rows = copyOrder(rng, ctx, rows, (r) => r.key === 1); if (rows.filter((r) => r.key).length === nSort / 2) break; }
  const COLS = ['friend talk (informal)', 'letter English (formal)'];
  const parts = [part(1, 'Is it friend talk or letter English? Check.'), labelTable(COLS, rows, { rowH: lv === 1 ? 50 : 54, colW: 132, headH: 46 })];
  const at = places(rng, Math.max(1, nChoose), 3);
  const keys = rows.map((r, i) => `${i + 1}. ${r.text} — ${COLS[r.key]}`);
  chooseMsgs.forEach((m, i) => {
    const o = placed(m.formal, m.informal, at[i]);
    parts.push(part(2 + i, 'Which one would you write in a letter to the principal? Check.'), optItem('c' + (i + 1), o, at[i], IW - 40, 17));
    keys.push(`Part ${2 + i}: ${m.formal}`);
  });
  if (lv >= 2) {
    const rw = lv === 3 ? rewrite : rewrite.slice(0, 1);
    rw.forEach((m, i) => { const inf = m.informal[0]; parts.push(block(`${head(`Write it in formal English, for a letter to the principal: “${inf}”`)}${K.writeRows(2, IW, 44)}`, 'data-t2-record="1"', true)); keys.push(`Rewrite ${i + 1} (any formal sentence), e.g. ${m.formal}`); });
  }
  if (lv === 1) parts.push(ownRows('Write one thing you would say to a friend at recess.'));
  return { html: stack(parts, 8), meta: { messages: sortMsgs.concat(chooseMsgs, rewrite).map((m) => m.id) }, teacher: [
    { label: 'How to use the page', text: 'We talk one way to a friend and write another way to a principal. Informal English (to a friend) uses words like hey, gonna, wanna, super, awesome, yeah, nope. Formal English (to a principal) uses complete sentences, polite words (please, thank you, may I), and no slang. Read each sentence aloud in two voices: a playground voice and a letter voice. A polite sentence can be said to a friend too, so the question is not who hears it but how it sounds: friend talk (informal) or letter English (formal).' },
    { label: 'Key', text: keys.join('\n') }] };
};

/* ================================================================ G2-763 read it three times (record) */
MODES.reread = (lv, rng, ctx) => {
  const p = byCopy(B.REREAD[lv], ctx);
  let n = 0;
  const size = lv === 3 ? 16 : 17, lh = lv === 3 ? 22 : 24;
  const lines = p.lines.map((l) => { n += l.split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w)).length; return `<div style="display:flex;justify-content:space-between;gap:10px"><span class="t2-read" data-dk-box data-t2-line="1" style="width:${IW - 60}px;font-size:${size}px;line-height:${lh}px">${esc(l)}</span><span class="t2-word" data-dk-box data-t3-count="${n}" style="font-size:14px;color:#5E574D;width:40px;text-align:right">${n}</span></div>`; });
  const text = K.card(`<div style="display:flex;flex-direction:column;gap:0;width:100%"><span class="t2-title" data-dk-box style="font-size:21px;line-height:27px">${esc(p.title)}</span>${lines.join('')}</div>`, W, 'auto', 'data-t2-text="1"', 'display:flex;padding:6px 14px;');
  const cols = ['Read 1', 'Read 2', 'Read 3'];
  const cell = (s, w, strong) => `<span class="t2-word" data-dk-box style="width:${w}px;font-size:${strong ? 15 : 14}px;white-space:normal;line-height:18px">${esc(s)}</span>`;
  const tbl = K.card(`<div style="display:flex;flex-direction:column;gap:4px;width:100%">` +
    `<div style="display:flex;gap:8px;align-items:center">${cell('', 220)}${cols.map((c) => cell(c, 125, true)).join('')}</div>` +
    `<div style="display:flex;gap:8px;align-items:center">${cell('Words I read in one minute', 220, true)}${cols.map(() => `<div style="width:125px">${K.box(110, 34)}</div>`).join('')}</div>` +
    [['My partner heard smooth reading, with no long stops.'], ['My partner heard expression: I sounded like the people talking.'], ['I stopped a little at each period.']].map(([s]) => `<div style="display:flex;gap:8px;align-items:center">${cell(s, 220)}${cols.map(() => `<div style="width:125px">${X.A.tickBox(24)}</div>`).join('')}</div>`).join('') +
    '</div>', W, 'auto', 'data-t2-record="1"', 'display:flex;padding:6px 14px;flex:1 1 auto;');
  const parts = [text, tbl, block(K.small('Did your number go up from Read 1 to Read 3? Circle:  yes  ·  not yet', '', 'font-size:15px;font-weight:800'), 'data-t2-record="1"')];
  return { html: stack(parts, 7), meta: { text: p.title, words: n }, teacher: [
    { label: 'How to use the page', text: `The child reads "${p.title}" (${n} words) aloud three times, on one day or across a week, while a partner listens with a one-minute timer. The number at the end of each line is how many words the child has read up to there: at one minute, the partner finds the last word read and writes the number for that line (count on from the number of the line above). If the child gets to the end before the minute is up, start again at the top and keep counting. After each reading the partner checks what they heard: smooth reading, expression, a stop at each period. This is a practice record, not a test: there is no wrong answer; the goal is that the number and the checks grow from Read 1 to Read 3.` },
    { label: 'For the partner', text: 'Smooth: no long stops and no sounding out of every word. Expression: questions sound like questions, and the people sound like people talking. Read 3 should sound more like talking than Read 1.' },
    { label: 'Key', text: 'No key: the child records his or her own reading.' }] };
};

/* ================================================================ G2-764 who, what, where, when, why, how */
MODES.wh = (lv, rng, ctx) => {
  const t = byCopy(B.WH[lv], ctx);
  const qs = lv === 1 ? t.q.slice() : rng.shuffle(t.q.slice()).slice(0, lv === 2 ? 4 : 5).sort((a, b) => t.q.indexOf(a) - t.q.indexOf(b));
  const text = numberedText({ title: t.title, sents: t.s, size: 17, lh: lv === 3 ? 25 : 26 });
  const at = places(rng, qs.length, 3);
  const keys = [];
  const rows = qs.map((q, i) => {
    keys.push(`${i + 1}. ${q[1]} ${q[2]} (sentence ${q[4]})`);
    const num = `<div style="display:flex;align-items:center;gap:6px;margin-left:auto">${K.label('Sentence', '', 'font-size:14px')}${numBox('n' + (i + 1), String(q[4]), 36)}</div>`;
    if (lv === 3) return row1(i + 1, `<div style="display:flex;flex-direction:column;gap:2px">${line(`<b>${esc(q[0])}</b> ${esc(q[1].replace(/^\w+\s/, ''))}`, 470, 17)}${writeItem('a' + (i + 1), q[2], 470, 38)}</div>` + num);
    return row1(i + 1, `<div style="display:flex;flex-direction:column;gap:3px">${line(esc(q[1]), 470, 17)}${optItem('a' + (i + 1), placed(q[2], q[3], at[i]), at[i], 440, 15)}</div>` + num, '', 'padding:4px 14px;');
  });
  const parts = [text, lead(lv === 3 ? 'Answer each question. Then write the number of the sentence that gives the answer, and underline that sentence.' : 'Check the answer. Write the number of the sentence that gives it, and underline that sentence.', 16), grow(rows, 6)];
  return { html: stack(parts, 7), meta: { text: t.id }, teacher: [
    { label: 'How to use the page', text: 'Read the text with the class first. For each question, point to the question word: who asks for a person or animal, what for a thing or an action, where for a place, when for a time, why for a reason (the answer often follows "because"), how for the way something is done. The child finds the sentence that answers, underlines it, and writes its number.' },
    { label: 'Key', text: keys.join('\n') }] };
};

/* ================================================================ G2-765 bold words: sentences, then the glossary */
MODES.bold = (lv, rng, ctx, kind) => {
  if (kind === 'g3') return require('./curr-en-t3-g3.js').MODES.bold3(lv, rng, ctx);
  const t = byCopy(B.BOLD[lv], ctx);
  const text = paraText({ title: t.title, text: t.text, size: lv === 1 ? 17 : 16, lh: lv === 1 ? 26 : 22 });
  const at = places(rng, t.words.length, 3);
  const rows = t.words.map(([w, right, wrong], i) => (lv === 3
    ? row1(i + 1, `<div data-c3-item="m${i + 1}" data-c3-key="${esc(right)}" style="display:flex;flex-direction:column;gap:4px"><div style="display:flex;align-items:flex-end;gap:8px"><span class="t2-word" data-dk-box style="font-size:18px;flex-shrink:0">${esc(w)} means</span><div style="line-height:0">${K.writeRow(IW - 60 - Math.round((w.length + 7) * 10.5), 44)}</div></div><div style="line-height:0">${K.writeRow(IW - 60, 44)}</div></div>`, '', 'padding:2px 14px;')
    : row1(i + 1, `<span class="t2-word" data-dk-box style="font-size:18px;width:120px">${esc(w)}</span>${optItem('m' + (i + 1), placed(right, wrong, at[i]), at[i], IW - 190, 15, 'gap:2px')}`, '', 'padding:2px 14px;')));
  const gl = Object.entries(t.gloss).sort((a, b) => a[0].localeCompare(b[0]));
  const check = block(`<div style="display:flex;gap:18px;align-items:center;flex-wrap:wrap">${K.small('After you check:', '', 'font-size:15px;font-weight:800')}${recTick('All my meanings fit the glossary.', 15)}${recTick('I fixed a meaning.', 15)}</div>`, 'data-t2-record="1"');
  // level 3: the instruction already says "write what each bold word means in your own words" (no second lead: the page needs the room for the writing)
  const parts = [text].concat(lv === 3 ? [] : [lead('Use the sentences around each bold word. Check what it means.', 17)], [grow(rows, lv === 3 ? 4 : 6), foldStrip('Glossary — fold this strip under before you start. Open it to check.', gl), check]);
  return { html: stack(parts, lv === 3 ? 5 : 7), meta: { words: t.words.map((w) => w[0]) }, teacher: [
    { label: 'How to use the page', text: 'Before the children start, they fold the glossary strip under the page. They read the text, then use the sentences around each bold word to work out what it means (the words before and after it, an example, a word that means the same). Only then do they open the strip and check each meaning in the glossary, fixing any that do not fit. Talk about which sentence helped.' },
    { label: 'Key', text: t.words.map(([w, r], i) => `${i + 1}. ${w}: ${r}`).join('\n') + (lv === 3 ? '\nAccept any meaning in the child\'s own words that matches the glossary.' : '') }] };
};

/* ================================================================ G2-766 the author's purpose */
const KINDS = ['answer a question', 'explain how', 'describe'];
const KIND_OF = { answer: 0, explain: 1, describe: 2 };
MODES.purpose = (lv, rng, ctx) => {
  let texts;
  for (let t = 0; t < 200; t++) { texts = take(rng, B.PURPOSE, 3); const k = texts.map((x) => x.kind); if (new Set(k).size >= 2) break; }
  texts = copyOrder(rng, ctx, texts, (x) => x.kind === texts[0].kind);
  const at = places(rng, 3, 3);
  const keys = [];
  const cards = texts.map((x, i) => {
    const body = `<div style="display:flex;align-items:center;gap:10px">${K.num(i + 1)}<span class="t2-title" data-dk-box style="font-size:19px;line-height:24px">${esc(x.title)}</span></div>` +
      `<div class="t2-read" data-dk-box data-t2-line="0" style="width:${IW}px;font-size:16px;line-height:22px">${esc(x.s.join(' '))}</div>`;
    let task;
    if (lv === 2) { task = optItem('p' + (i + 1), placed(`The author wants to ${x.aim}.`, x.other.map((o) => `The author wants to ${o}.`), at[i]), at[i], IW - 40, 15); keys.push(`${i + 1}. The author wants to ${x.aim}.`); }
    else { task = `<div data-c3-item="k${i + 1}" data-c3-key="${KINDS[KIND_OF[x.kind]]}" style="display:flex;gap:22px;align-items:center">${K.small('The author wants to', '', 'font-size:15px;font-weight:800')}${KINDS.map((k, j) => tickOpt(k, j === KIND_OF[x.kind], 24, 15)).join('')}</div>`; keys.push(`${i + 1}. ${x.title}: ${KINDS[KIND_OF[x.kind]]} (${x.aim})`); }
    return K.card(`<div style="display:flex;flex-direction:column;gap:4px;width:100%">${body}${task}</div>`, W, 'auto', '', 'display:flex;padding:6px 14px;flex:1 1 auto;');
  });
  const parts = [lead(lv === 2 ? 'Read each text. Check what the author wants to do.' : 'Read each text. Does the author want to answer a question, explain how, or describe? Check.', 18), grow(cards, 8)];
  if (lv === 3) { const x = texts[2]; parts.push(block(`${head(`Text 3: write what the author wants to do. “The author wants to …”`)}${K.writeRows(2, IW, 44)}`, 'data-t2-record="1"', false)); keys.push(`Text 3 (own words), e.g. The author wants to ${x.aim}.`); }
  return { html: stack(parts, 8), meta: { texts: texts.map((x) => x.id) }, teacher: [
    { label: 'How to use the page', text: 'Authors write for a reason. A text that ANSWERS a question often asks the question first ("Why do cats purr?") and then answers it. A text that EXPLAINS HOW tells the steps of how something happens or how to do it (first, next, then, last). A text that DESCRIBES tells what something is like: how it looks, sounds, or feels. Ask: "What did the author want you to learn?"' },
    { label: 'Key', text: keys.join('\n') }] };
};

/* ================================================================ G2-767 the author's point and its reasons */
MODES.reasons = (lv, rng, ctx) => {
  const p = byCopy(B.REASONS[lv], ctx);
  const nR = lv === 1 ? 2 : 3, nO = lv === 3 ? 2 : 1;
  const body = copyOrder(rng, ctx, take(rng, p.reasons, nR).map((s) => ({ s, reason: true })).concat(take(rng, p.other, nO).map((s) => ({ s, reason: false }))), (x) => x.reason);
  const text = readBox({ title: p.title, lines: [p.point].concat(body.map((x) => x.s)), pic: lv === 3 ? null : p.pic || null, size: lv === 3 ? 16 : 17, lh: lv === 3 ? 20 : 24, picSize: 110 });
  const parts = [text];
  const keys = [];
  if (lv >= 2) {
    const at = rng.int(0, 2);
    parts.push(part(1, 'Which sentence is the author’s point? Check.'), optItem('point', placed(p.point, take(rng, body.map((x) => x.s), 2), at), at, IW - 40, lv === 3 ? 15 : 16, lv === 3 ? 'gap:2px' : ''));
    keys.push(`Point: ${p.point}`);
  } else parts.push(block(head(`The author’s point: ${p.point}`), 'data-c3-zone="point"'));
  parts.push(part(lv >= 2 ? 2 : 1, lv === 3 ? 'Is each sentence a reason for the point? Check.' : 'Is each sentence a reason for the point? Check. Then draw an arrow from each reason to the point, and cross out what is not a reason.', 16));
  parts.push(labelTable(['a reason', 'not a reason'], body.map((x) => ({ text: x.s, key: x.reason ? 0 : 1 })), { rowH: lv === 3 ? 44 : lv === 2 ? 44 : 48, colW: 120, headH: lv === 3 ? 30 : 34, gap: lv === 3 ? 2 : 6 }));
  body.forEach((x, i) => keys.push(`${i + 1}. ${x.s} — ${x.reason ? 'a reason' : 'not a reason'}`));
  if (lv === 3) parts.push(ownRows(`Finish with a reason: “${p.point.replace(/\.$/, '')} because …”`));
  else parts.push(ownRows('Write one more reason the author could give.'));
  return { html: stack(parts, lv === 3 ? 5 : 7), meta: { text: p.id }, teacher: [
    { label: 'How to use the page', text: `The author's point is what the author wants us to believe: "${p.point}" A reason tells WHY the point is true. Test each sentence by reading the point with "because" and the sentence: if it answers "why?", it is a reason. Some sentences are true and about the topic but do not tell why. The children draw an arrow from each reason up to the point and cross out the sentence that is not a reason.` },
    { label: 'Key', text: keys.join('\n') + '\nOwn writing: any sentence that tells why the point is true.' }] };
};

/* ================================================================ G2-768 rhyme, repeat, beat */
const strip = (l) => l.replace(/[.,!?]+$/, '');
MODES.poem = (lv, rng, ctx) => {
  const p = byCopy(B.POEMS[lv], ctx);
  const parts = [poemBox({ title: p.title, lines: p.lines, size: lv === 3 ? 17 : 18, lh: lv === 3 ? 23 : 25 })];
  const keys = [];
  // the rhymes: one row, two items
  const rh = rng.shuffle(p.rhymes.slice());
  const at = places(rng, 2, 3);
  parts.push(K.card(rh.map(([a, b], i) => `<div style="display:flex;flex-direction:column;gap:4px">${head(`Which word rhymes with “${a}”?`, 16)}${chipItem('r' + (i + 1), placed(b, take(rng, p.norhyme, 2), at[i]), at[i], 'gap:8px')}</div>`).join(''), W, 'auto', '', 'display:flex;gap:24px;padding:6px 14px;'));
  rh.forEach(([a, b]) => keys.push(`${a} rhymes with ${b}`));
  // the repeated line
  const once = p.lines.filter((l) => strip(l) !== strip(p.refrain));
  const r2 = rng.int(0, 2);
  parts.push(part(1, 'Which line comes back again and again? Check. Then underline it each time in the poem.', 16), optItem('rep', placed(strip(p.refrain), take(rng, once, 2).map(strip), r2), r2, IW - 40, 15));
  keys.push(`Repeated line: ${strip(p.refrain)}`);
  if (lv >= 2) {
    const a3 = rng.int(0, 2);
    const groups = p.allit.map((g) => g.join(', '));
    parts.push(part(2, 'Which words start with the same sound? Check. Then box them in the poem.', 16), optItem('allit', placed(groups[0], groups.slice(1), a3), a3, IW - 40, 15));
    keys.push(`Same sound: ${groups[0]}`);
  }
  if (lv === 3) {
    const a4 = rng.int(0, 2);
    parts.push(part(3, 'What does the repeated line add to the poem? Check.', 16), optItem('adds', placed(p.adds[0], p.adds.slice(1), a4), a4, IW - 40, 15));
    keys.push(`Adds: ${p.adds[0]}`);
  }
  // the drawing box: its label at the top, the empty space below it
  parts.push(block(`<div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap">${recTick('I read the poem aloud and clapped the beat.', 15)}${recTick('A partner read it with me.', 15)}</div>`, 'data-t2-record="1"', lv === 3));
  if (lv < 3) parts.push(block(head('Draw a picture of what the poem shows.', 15), 'data-t2-record="1" data-t3-draw="1"', true, 'l2-card', 'justify-content:flex-start;'));
  return { html: stack(parts, 7), meta: { poem: p.id }, teacher: [
    { label: 'How to use the page', text: 'Read the poem aloud twice and clap the beat together. Then the children hunt for its music: words that rhyme (they end with the same sound), the line that comes back again and again (the repeated line, or refrain), and words next to each other that start with the same sound (alliteration). Ask: "How does the repeated line make the poem feel? What does it help you hear or see?"' },
    { label: 'Key', text: keys.join('\n') }] };
};

/* ================================================================ G2-769 what does the picture tell? */
MODES.illus = (lv, rng, ctx, kind) => {
  if (kind === 'g3') return require('./curr-en-t3-g3.js').MODES.illus3(lv, rng, ctx);
  const pool = lv === 2 ? B.ILLUS2.filter((x) => x.where) : B.ILLUS2;
  const pages = take(rng, pool, 2);
  const at = places(rng, 4, 3);
  const keys = [];
  const cards = pages.map((x, i) => {
    const pg = K.card(`<div style="display:flex;align-items:center;gap:16px;width:100%">${picture(x.pic, 132)}<div style="display:flex;flex-direction:column;gap:4px">${K.small(`Picture-book page ${i + 1}`, '', 'font-size:13px')}${x.words.map((w) => line(esc(w), W - 220, 18)).join('')}</div></div>`, W - 24, 'auto', 'data-t2-text="1"', 'display:flex;padding:6px 14px;', 'l2-card l2-cream');
    // level 1: one picture detail; level 2: one detail that leaves the place for the where-question; level 3: two
    // details, beside an option that gets one of them wrong (the child checks both against the picture)
    const right = lv === 3 ? x.picOnly3 : lv === 2 ? x.picOnly2 : x.picOnly;
    const q1 = optItem('p' + (i + 1), placed(right, [x.saidByWords, lv === 3 ? x.half3 : x.wrongFact], at[2 * i]), at[2 * i], IW - 40, lv === 3 ? 15 : 16);
    keys.push(`Page ${i + 1}: ${right}`);
    let q2 = '';
    if (lv === 2) { q2 = `<div style="display:flex;flex-direction:column;gap:4px">${head(`Where is ${x.name}? Look at the picture.`, 16)}${chipItem('w' + (i + 1), placed(x.where[0], x.where.slice(1), at[2 * i + 1]), at[2 * i + 1], 'gap:8px')}</div>`; keys.push(`Page ${i + 1} where: ${x.where[0]}`); }
    if (lv === 3 && i === 1) { q2 = `<div data-t2-record="1" style="display:flex;flex-direction:column;gap:4px">${head('Write one more thing the picture shows that the words do not say.', 16)}${K.writeRows(2, IW, 44)}</div>`; keys.push(`Page 2, own sentence: accept any true detail of the picture that is not in the checked answer, e.g. ${x.more}`); }
    return K.card(`<div style="display:flex;flex-direction:column;gap:6px;width:100%">${pg}${head('What does the picture show that the words do not say? Check.', 16)}${q1}${q2}</div>`, W, 'auto', '', 'display:flex;padding:6px 10px;flex:1 1 auto;');
  });
  return { html: stack([lead('Read the words. Look at the picture. What does the picture tell you?', 18), grow(cards, 8)], 8), meta: { pages: pages.map((x) => x.id) }, teacher: [
    { label: 'How to use the page', text: 'In a picture book, the pictures tell part of the story. Read the words of each page aloud, then cover the picture and ask: "What do the words tell us?" Uncover it: "What does the picture tell us that the words do not?" One choice is said by the words (it is not new from the picture), and ' + (lv === 3 ? 'one gets a detail wrong: the child checks both details of each choice against the picture. The last answer is the child\'s own: there is no wrong answer if it names a true detail of the picture.' : 'one is not in the picture at all.') },
    { label: 'Key', text: keys.join('\n') }] };
};

/* ================================================================ G2-770 our discussion rules */
MODES.rules = (lv, rng, ctx, kind) => {
  if (kind === 'g3') return require('./curr-en-t3-g3.js').MODES.rules3(lv, rng, ctx);
  const R = B.RULES2;
  const n = lv === 1 ? 5 : 4;
  const sits = copyOrder(rng, ctx, take(rng, R.keeps, Math.ceil(n / 2)).map((s) => ({ s, k: true })).concat(take(rng, R.breaks, Math.floor(n / 2)).map((s) => ({ s, k: false }))), (x) => x.k);
  const rulesCard = block(`${head('Our discussion rules', 18)}${R.rules.map((r, i) => `<div style="display:flex;gap:8px;align-items:center">${K.num(i + 1)}${line(esc(r), IW - 40, 16)}</div>`).join('')}`, 'data-c3-zone="rules"');
  const table = [part(1, 'Does each child keep the rules? Check.', 16), labelTable(['keeps the rules', 'breaks a rule'], sits.map((x) => ({ text: x.s, key: x.k ? 0 : 1 })), { rowH: lv === 1 ? 52 : 44, colW: 130, headH: 36 })];
  const tally = block(`${head('Rule Checker’s tally: make a mark each time a rule is kept.', 16)}<div style="display:flex;gap:12px">${R.rules.map((r, i) => `<div style="display:flex;gap:6px;align-items:center">${K.label('Rule ' + (i + 1), '', 'font-size:15px')}${K.box(80, 40)}</div>`).join('')}</div>`, 'data-t2-record="1"', true);
  let parts;
  if (lv === 1) parts = [rulesCard].concat(table, [block(`${head('After our talk: which rules did we keep? Check.', 16)}<div style="display:flex;gap:16px;flex-wrap:wrap">${[1, 2, 3, 4].map((i) => recTick('Rule ' + i, 16)).join('')}</div>`, 'data-t2-record="1"', false)]);
  else if (lv === 2) parts = [block(`${head('Role cards (cut apart)', 16)}<div style="display:flex;gap:8px;flex-wrap:wrap">${R.roles.map(([r, d]) => K.card(`${K.label(r, '', 'font-size:16px')}${K.wrap(esc(d), 128, 14, 18)}`, 150, 'auto', '', 'padding:5px 8px;display:flex;flex-direction:column;gap:2px', 'c3-cut')).join('')}</div>`, 'data-t2-record="1"'), rulesCard].concat(table, [tally]);
  else parts = [rulesCard].concat(table, [tally, block(`${head('One rule our group will work on next time:', 16)}${K.writeRows(2, IW, 44)}`, 'data-t2-record="1"')]);
  return { html: stack(parts, 7), meta: { rules: n }, teacher: [
    { label: 'How to use the page', text: 'Go over the four rules and act them out: wait for a pause or raise a hand to gain the floor, look at the speaker and listen with care, one person talks at a time, talk about the book or the topic. The children decide whether each child keeps the rules. Then the group holds a short talk about a book' + (lv >= 2 ? '; the Rule Checker makes a tally mark each time a rule is kept' : '') + '. The tally, the after-talk checks and the rule to work on are the group\'s own record: there is no wrong answer there.' },
    { label: 'Key', text: sits.map((x, i) => `${i + 1}. ${x.s} — ${x.k ? 'keeps the rules' : 'breaks a rule'}`).join('\n') }] };
};

/* ================================================================ G2-771 ask to understand */
MODES.clarify = (lv, rng, ctx) => {
  const n = lv === 1 ? 4 : lv === 2 ? 4 : 4;
  const items = take(rng, B.CLARIFY2, n);
  const at = places(rng, n, 3);
  const keys = [];
  const rows = items.map((x, i) => {
    const write = lv === 3 || (lv === 2 && i >= 2);
    keys.push(`${i + 1}. ${x.right}${write ? ' (or any question that asks about what was missed)' : ''}`);
    return row1(i + 1, `<div style="display:flex;flex-direction:column;gap:4px">${line(esc(lv >= 2 && x.sitHard ? x.sitHard : x.sit), IW - 50, 16)}${write ? writeItem('q' + (i + 1), x.right, IW - 50, 42, 2) : optItem('q' + (i + 1), placed(x.right, x.wrong, at[i]), at[i], IW - 90, 15)}</div>`, '', 'padding:5px 14px;');
  });
  return { html: stack([lead(lv === 3 ? 'What did you not understand? Write the question you would ask.' : lv === 2 ? 'Check the best question to ask. For the last two, write your question.' : 'What did you not understand? Check the best question to ask.', 18), grow(rows, 7)], 8), meta: { items: items.map((x) => x.id) }, teacher: [
    { label: 'How to use the page', text: 'When we do not understand, we ask. First find WHAT was missed: the speaker talked too fast or too softly, used a word we do not know, did not say where, when, or which one, or did not explain why or how. Then ask about exactly that, politely. Act each one out with a partner. The wrong choices are polite too, but they do not ask about what was missed.' },
    { label: 'Key', text: keys.join('\n') }] };
};

/* ================================================================ G2-772 listener card */
MODES.listener = (lv, rng, ctx) => {
  const n = lv === 1 ? 2 : 3;
  const items = take(rng, B.LISTENER2, n);
  const at = places(rng, n, 3);
  const keys = [];
  const rows = items.map((x, i) => {
    keys.push(`${i + 1}. ${x.right}${lv === 3 ? ' (or any question that asks for more about what was said)' : ''}`);
    return row1(i + 1, `<div style="display:flex;flex-direction:column;gap:4px">${line(`A classmate says: “${esc(x.said)}”`, IW - 50, 16)}${lv === 3 ? writeItem('q' + (i + 1), x.right, IW - 50, 42, 2) : optItem('q' + (i + 1), placed(x.right, x.wrong, at[i]), at[i], IW - 90, 15)}</div>`, '', 'padding:3px 14px;');
  });
  const cardRows = [['One fact I heard:', 1], ['One thing the speaker did well:', 1], ['My question that asks for more:', 1]];
  const card = block(`${head('My listener card (for a classmate’s talk)', 17)}${cardRows.map(([l]) => `<div style="display:flex;flex-direction:column;gap:3px">${X.field(l, IW, 42, 250)}${K.writeRow(IW, 42)}</div>`).join('')}`, 'data-t2-record="1"', true);
  return { html: stack([lead(lv === 3 ? 'Write a question that asks the speaker for more.' : 'Check the question that asks the speaker for more.', 18), grow(rows, 5), card], 6), meta: { items: items.map((x) => x.id) }, teacher: [
    { label: 'How to use the page', text: 'Good listeners ask questions that ask for MORE about what the speaker said. A comment ("I like waffles") is not a question, and a question about something else ("Can I sharpen my pencil?") does not help us learn more. Use the listener card during a classmate\'s short talk (for example, an animal report): the child writes one fact, one thing done well, and one question that asks for more. The card is the child\'s own: there is no wrong answer on it.' },
    { label: 'Key', text: keys.join('\n') + '\nListener card: no key.' }] };
};

/* ================================================================ G2-773 answer in a complete sentence */
MODES.fullsent = (lv, rng, ctx, kind) => {
  const bank = kind === 'g3' ? B3.FULL3 : B.FULL2, open = kind === 'g3' ? B3.FULL3_L3 : B.FULL2_L3;
  const keys = [];
  const parts = [];
  if (lv <= 2) {
    const nC = lv === 1 ? 4 : 3;
    const items = take(rng, bank, nC + (lv === 2 ? 2 : 0));
    const at = places(rng, nC, 3);
    const rows = items.slice(0, nC).map((x, i) => { keys.push(`${i + 1}. ${x.right}`); return row1(i + 1, `<div style="display:flex;flex-direction:column;gap:3px">${line(`${kind === 'g3' ? 'A classmate asks' : 'Your friend asks'}: <b>“${esc(x.q)}”</b>`, IW - 50, 16)}${optItem('c' + (i + 1), placed(x.right, x.wrong, at[i]), at[i], IW - 90, 15)}</div>`, '', 'padding:5px 14px;'); });
    parts.push(lead(kind === 'g3' ? 'Check the answer that is a complete sentence AND gives the detail that was asked for.' : 'Check the answer that is a complete sentence and tells what was asked.', 17), grow(rows, lv === 2 ? 4 : 6));
    if (lv === 2) items.slice(nC).forEach((x, i) => { parts.push(block(`${line(`<b>“${esc(x.q)}”</b> Short answer: ${esc(x.short)}. Say it in a complete sentence:`, IW, 16)}${K.writeRows(2, IW, kind === 'g3' ? 36 : 44)}`, 'data-t2-record="1"', true)); keys.push(`Write ${i + 1}, e.g. ${x.right}`); });
  } else {
    const items = take(rng, open, 4);
    parts.push(lead('Answer each question in one complete sentence that gives every detail asked for.', 17), grow(items.map((x, i) => { keys.push(`${i + 1}. e.g. ${x.sample}`); return row1(i + 1, `<div style="display:flex;flex-direction:column;gap:3px">${line(`<b>“${esc(x.q)}”</b>`, IW - 50, 16)}${K.writeRows(2, IW - 50, kind === 'g3' ? 36 : 44)}</div>`, 'data-t2-record="1"'); }), 7));
  }
  return { html: stack(parts, lv === 2 ? 6 : 8), meta: { level: lv }, teacher: [
    { label: 'How to use the page', text: (kind === 'g3' ? 'When a classmate asks us to clear something up or give more detail, we answer in a complete sentence that gives exactly what was asked. ' : 'When someone asks us a question in class, we answer in a complete sentence that tells what was asked. ') + 'A complete sentence has a naming part (who or what) and a telling part (what happens), and it starts with a capital and ends with a period. "To the lake." is not a complete sentence. "The lake is big." is a complete sentence, but it does not answer "Where did you go?" Practice aloud with a partner first, then write.' + (lv >= 2 ? ' The written answers are the child\'s own: there is no single right sentence; accept any complete sentence that gives the detail asked for.' : '') },
    { label: 'Key', text: keys.join('\n') }] };
};

/* ================================================================ G2-774 two texts, one topic */
const PLACE = { one: 'Text 1', both: 'both', two: 'Text 2' };
MODES.twotexts = (lv, rng, ctx) => {
  const p = byCopy(B.TWOTEXTS[lv], ctx);
  const half = (W - 10) / 2;
  const tbox = (t, n) => K.card(`<div style="display:flex;flex-direction:column;gap:3px"><span class="t2-title" data-dk-box style="font-size:18px;line-height:23px">Text ${n}: ${esc(t.title)}</span><div class="t2-read" data-dk-box data-t2-line="0" style="width:${half - 28}px;font-size:16px;line-height:${lv === 3 ? 21 : 22}px">${esc(t.s.join(' '))}</div></div>`, half, 'auto', 'data-t2-text="1"', 'display:flex;padding:6px 12px;');
  const parts = [`<div style="display:flex;gap:10px;width:${W}px">${tbox(p.a, 1)}${tbox(p.b, 2)}</div>`];
  const keys = [];
  if (lv <= 2) {
    const at = places(rng, 2, 3);
    const m1 = optItem('m1', placed(p.mainA, [p.mainB, p.detailA], at[0]), at[0], IW - 40, 15), m2 = optItem('m2', placed(p.mainB, [p.mainA, p.detailB], at[1]), at[1], IW - 40, 15);
    parts.push(part(1, 'What is the most important point of Text 1? Check.', 16), m1, part(2, 'What is the most important point of Text 2? Check.', 16), m2);
    keys.push(`Text 1: ${p.mainA}`, `Text 2: ${p.mainB}`);
  } else {
    parts.push(block(`${head('Write the most important point of each text.', 16)}${[1, 2].map((n) => `<div style="display:flex;flex-direction:column;gap:3px">${X.field(`Text ${n}:`, IW, 44, 70)}${K.writeRow(IW, 44)}</div>`).join('')}`, '', false));
    keys.push(`Text 1, e.g. ${p.mainA}`, `Text 2, e.g. ${p.mainB}`);
  }
  const n = 4;
  let st;
  for (let t = 0; t < 200; t++) { st = take(rng, p.s, n); if (['one', 'two', 'both'].every((k) => st.some((x) => x[1] === k))) break; }
  const order = ['one', 'both', 'two'];
  parts.push(part(lv <= 2 ? 3 : 2, 'Where does each fact come from? Check: Text 1, both texts, or Text 2.', 16), labelTable(['Text 1', 'both', 'Text 2'], st.map((x) => ({ text: x[0], key: order.indexOf(x[1]) })), { rowH: lv === 3 ? 46 : 48, colW: 92, headH: 34 }));
  st.forEach((x, i) => keys.push(`${i + 1}. ${x[0]} — ${PLACE[x[1]]}`));
  return { html: stack(parts, 6), meta: { topic: p.id }, teacher: [
    { label: 'How to use the page', text: `Two authors wrote about ${p.topic.toLowerCase()}. Read both texts. The most important point is what the whole text is mostly about, not one small fact. Then compare: some facts are in both texts, some only in one. The children look back at both texts for every fact.` },
    { label: 'Key', text: keys.join('\n') }] };
};

/* ================================================================ G2-775 check your spelling in a dictionary */
MODES.dictspell = (lv, rng, ctx) => {
  const d = byCopy(B.DICTSPELL[lv], ctx);
  const marked = d.draft.map((s) => { let h = esc(s); for (const [bad] of d.fix) h = h.replace(new RegExp(`\\b${bad}\\b`), `<u style="text-decoration-color:#D9534F;text-decoration-thickness:2.5px;text-underline-offset:3px">${bad}</u>`); return h; });
  const draft = K.card(`<div style="display:flex;flex-direction:column;gap:2px"><span class="t2-title" data-dk-box style="font-size:19px;line-height:24px">My draft</span><div class="t2-read" data-dk-box data-t2-line="0" style="width:${IW}px;font-size:18px;line-height:27px">${marked.join(' ')}</div></div>`, W, 'auto', 'data-t2-text="1"', 'display:flex;padding:6px 14px;');
  const col = (words, w) => `<div style="display:flex;flex-direction:column;gap:1px">${words.map((x) => `<span class="t2-word" data-dk-box style="font-size:16px;width:${w}px">${esc(x)}</span>`).join('')}</div>`;
  let dict;
  if (d.dict) {
    const ws = d.dict.slice().sort();
    const h = Math.ceil(ws.length / 3);
    dict = block(`${head('My dictionary page (in ABC order)', 16)}<div style="display:flex;gap:16px">${[0, 1, 2].map((c) => col(ws.slice(c * h, c * h + h), 180)).join('')}</div>`, 'data-c3-zone="dict"');
  } else {
    dict = `<div style="display:flex;gap:10px;width:${W}px">${d.pages.map((p, i) => K.card(`<div style="display:flex;justify-content:space-between;width:100%">${K.label(p.guide[0], '', 'font-size:15px;color:#146B5E')}${K.label('Page ' + (i + 1), '', 'font-size:14px')}${K.label(p.guide[1], '', 'font-size:15px;color:#146B5E')}</div>${col(p.words.slice().sort(), (W - 10) / 2 - 40)}`, (W - 10) / 2, 'auto', 'data-c3-zone="dict"', 'display:flex;flex-direction:column;gap:3px;padding:6px 12px;')).join('')}</div>`;
  }
  const keys = [];
  const at = places(rng, d.fix.length, 2);
  const rows = d.fix.map(([bad, good], i) => {
    keys.push(`${i + 1}. ${bad} → ${good}${d.pages ? ` (page ${d.pages.findIndex((p) => p.words.includes(good)) + 1})` : ''}`);
    const pg = d.pages ? `<div style="display:flex;align-items:center;gap:6px">${K.label('Page', '', 'font-size:14px')}${chipItem('p' + (i + 1), ['1', '2'], d.pages.findIndex((p) => p.words.includes(good)), 'gap:6px')}</div>` : '';
    return row1(i + 1, `<span class="t2-word" data-dk-box style="font-size:18px;width:110px;text-decoration:line-through;text-decoration-color:#D9534F">${esc(bad)}</span>${pg}${writeItem('w' + (i + 1), good, d.pages ? 300 : 420, 40)}`, '', 'padding:3px 14px;');
  });
  const parts = [draft, dict, lead(d.pages ? 'Use the guide words to find the right page. Circle the page and write the word the right way.' : 'Find each word in the dictionary by its first letters. Write it the right way.', 16), grow(rows, 5)];
  if (lv <= 2) parts.push(ownRows('Write the first sentence of the draft again, with every word spelled right.'));
  return { html: stack(parts, 7), meta: { draft: d.id }, teacher: [
    { label: 'How to use the page', text: 'The underlined words in the draft are spelled wrong. Words are listed in a dictionary in ABC order. The child says the first sounds of the word (fr- for "frend"), finds that part of the dictionary, and reads along until a word looks right and makes sense in the sentence.' + (d.pages ? ' Guide words at the top of a page show the first and the last word on that page: a word belongs on the page if it comes between them in ABC order.' : '') },
    { label: 'Key', text: keys.join('\n') + (lv <= 2 ? `\nFirst sentence: ${d.draft[0].replace(new RegExp(d.fix.map((f) => `\\b${f[0]}\\b`).join('|'), 'g'), (m) => d.fix.find((f) => f[0] === m)[1])}` : '') }] };
};

/* ================================================================ G2-776 look it up: dictionary and glossary */
MODES.lookup = (lv, rng, ctx) => {
  const t = byCopy(B.LOOKUP[lv], ctx);
  const words = Object.keys(t.keys);
  const text = numberedText({ title: t.title, sents: t.s, size: lv === 1 ? 17 : 16, lh: lv === 1 ? 25 : 22 });
  const entries = words.concat(t.extra).sort();
  const dict = block(`${head('Dictionary page', 16)}${entries.map((w) => `<div class="c3-wrap" data-dk-box style="width:${IW}px;font-size:15px;line-height:${lv === 1 ? 19 : 18}px"><b>${esc(w)}</b>  ${B.DICT[w].map((m, i) => `<b>${i + 1}</b> ${esc(m)}`).join('  ')}</div>`).join('')}`, 'data-c3-zone="dict"');
  const keys = [];
  const rows = copyOrder(rng, ctx, words.slice(), (w) => t.keys[w] !== 1).map((w, i) => {
    keys.push(`${i + 1}. ${w}: meaning ${t.keys[w]} (${B.DICT[w][t.keys[w] - 1]})`);
    const nums = B.DICT[w].map((m, j) => String(j + 1));
    return `<div style="display:flex;align-items:center;gap:10px">${K.num(i + 1)}<span class="t2-word" data-dk-box style="font-size:18px;width:90px">${esc(w)}</span>${K.label('meaning', '', 'font-size:14px')}${chipItem('d' + (i + 1), nums, t.keys[w] - 1, 'gap:6px')}</div>`;
  });
  const half = Math.ceil(rows.length / 2);
  const parts = [text, dict, lead('Find each bold word in the dictionary. Which meaning fits the sentence? Circle its number.', 16),
    K.card(`<div style="display:flex;gap:30px;width:100%"><div style="display:flex;flex-direction:column;gap:6px">${rows.slice(0, half).join('')}</div><div style="display:flex;flex-direction:column;gap:6px">${rows.slice(half).join('')}</div></div>`, W, 'auto', '', 'display:flex;padding:6px 14px;flex:1 1 auto;')];
  if (lv < 3) {
    const w = words[rng.int(0, words.length - 1)], j = B.DICT[w].findIndex((m, k) => k !== t.keys[w] - 1);
    parts.push(block(`${head(lv === 1 ? `Now use the other meaning. Write a sentence where “${esc(w)}” means ${esc(B.DICT[w][j])}.` : `Write a sentence where “${esc(w)}” means ${esc(B.DICT[w][j])}.`, lv === 1 ? 16 : 15)}${K.writeRows(2, IW, 44)}`, 'data-t2-record="1"', lv === 1));
    keys.push(`Own sentence: any sentence where ${w} means ${B.DICT[w][j]}.`);
  }
  if (t.gloss) {
    // a glossary of three words: the child finds the asked word in it (the choices are the three meanings)
    // a glossary of three words in ABC order, as at the back of a book: the child finds the asked word and checks its entry
    // the asked word changes from page to page (each of the three has its own sentence), so the right entry sits at any place
    const g = t.gloss, word = Object.keys(g.qs)[rng.int(0, 2)], ent = g.entries.slice().sort((a, b) => a[0].localeCompare(b[0])).map(([w, m]) => `${w}: ${m}`), at = ent.findIndex((e) => e.startsWith(word + ': '));
    parts.push(block(`${line(`What is a <b>${esc(word)}</b> in “${esc(g.qs[word])}”? This book has a glossary at the back. Find the word and check its meaning.`, IW, 16)}<div data-c3-zone="gloss">${optItem('g', ent, at, IW - 40, 15, 'gap:3px')}</div>`, '', false));
    keys.push(`Glossary: ${ent[at]}`);
  }
  return { html: stack(parts, lv === 2 ? 5 : 7), meta: { text: t.id }, teacher: [
    { label: 'How to use the page', text: 'Many words have more than one meaning. A beginning dictionary numbers them. The child finds the bold word (by ABC order), reads every meaning, and tries each one in the sentence: the one that makes sense is the one that fits. A glossary is a small dictionary at the back of one book: it gives only the meaning a word has in that book.' },
    { label: 'Key', text: keys.join('\n') }] };
};

module.exports = { MODES };
