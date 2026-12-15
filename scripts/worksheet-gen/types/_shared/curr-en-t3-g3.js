/**
 * curr-en-t3-g3.js — the Grade 3 modes of the English C3 batch T3 (Daily Teaching System, 2026-12-14). A third grader
 * reads the page alone; the teacher reads the instructions and, for G3-833, the text on the teacher's page aloud. Each
 * mode returns { html, meta, teacher }.
 *
 *   G3-821 abstract     Ideas You Cannot Touch: Abstract Nouns                L.3.1.c
 *   G3-822 address      Commas in Addresses                                   L.3.2.b
 *   G3-823 spoken       Said Out Loud or Written Down?                        L.3.3.b
 *   G3-824 traits       Words for Real People: Friendly, Helpful, Patient     L.3.5.b
 *   G3-825 certainty    Knew, Believed, Suspected: How Sure Are You?          L.3.5.c
 *   G3-826 misread      Does That Make Sense? Reread and Fix                  RF.3.4.c
 *   G3-827 bold3        Science and Social Studies Words in a Text            RI.3.4
 *   G3-828 pov          What the Author Thinks and What I Think               RI.3.6
 *   G3-829 connect3     How Sentences Connect: Compare, Cause, Sequence       RI.3.8
 *   G3-830 illus3       How the Picture Adds to the Words                     RL.3.7
 *   G3-831 rules3       Discussion Rules: Gaining the Floor                   SL.3.1.b
 *   G3-832 talkmoves    Check, Stay on Topic, Link Your Comment               SL.3.1.c
 *   G3-833 listen3      Listen for the Main Idea and Details                  SL.3.2
 *   G3-834 interview    Ask the Speaker for More Detail                       SL.3.3
 *   G3-835 talkplan     Plan a Short Talk: Facts and Details                  SL.3.4
 *   G3-836 fullsent:g3  Give Details in Complete Sentences                    SL.3.6
 *   G3-837 closure      Endings That Wrap Up the Story                        W.3.3.d
 *   G3-838 task         Who Is It For? A News Report or a Letter              W.3.4
 *   G3-839 suffix       Adding Endings: Double, Drop e, y to i                L.3.2.f
 *   G3-840 rootclue     Use a Root Word You Know                              L.3.4.c
 */
'use strict';
const X = require('./curr-en-t3-kit.js');
const B = require('../../data/curr-en/t3-g3.js');
const { K, W, IW, esc, vNo, picture, part, lead, chipItem, optItem, recTick, block, places, placed, copyOrder,
  numberedText, paraText, gapItem, writeItem, line, labelTable, foldStrip, barChart } = X;
const MODES = {};
const take = (rng, a, n) => rng.shuffle(a.slice()).slice(0, n);
const byCopy = (list, ctx, off = 0) => list[(vNo(ctx) - 1 + off) % list.length];
const stack = (rows, gap = 8) => `<div style="display:flex;flex-direction:column;gap:${gap}px;flex:1 1 auto;width:${W}px">${rows.join('')}</div>`;
const grow = (rows, gap = 7) => `<div style="display:flex;flex-direction:column;gap:${gap}px;flex:1 1 auto">${rows.join('')}</div>`;
const row1 = (n, inner, attrs = '', extra = '') => K.card(`<div style="display:flex;align-items:center;gap:12px;width:100%">${K.num(n)}${inner}</div>`, W, 'auto', attrs, `display:flex;align-items:center;padding:5px 14px;flex:1 1 auto;${extra}`);
const head = (s, size = 17) => K.head(s, '', `font-size:${size}px;line-height:${size + 4}px`);
const sp = (post) => (/^[.,!?;:’]/.test(post) ? "" : " ");
/** a gap and the mark after it never part across lines (a period alone on the next line reads as a mistake) */
const tail = (g, post) => (/^[.,!?;:’]/.test(post) ? `<span style="white-space:nowrap">${g}${esc(post.slice(0, 1))}</span>${esc(post.slice(1))}` : `${g} ${esc(post)}`);
const gap = (w = 90) => `<span class="t2-gap" style="width:${w}px"></span>`;
const numBox = (id, key, size = 38) => `<div data-c3-item="${esc(id)}" data-c3-key="${esc(key)}" style="line-height:0;flex-shrink:0">${K.box(size, size)}</div>`;
/** a place to write a sentence: two rows of grade-3 ruling (36 px = 3/8 in at print size) */
const ownRows = (label, n = 2, h = 36) => block(`${head(label)}${K.writeRows(n, IW, h, 4)}`, 'data-t2-record="1"', true, 'l2-card', 'justify-content:flex-start;');
const tiles = (title, words) => block(`${head(title, 16)}<div style="display:flex;gap:10px;flex-wrap:wrap">${words.map((w) => K.tile(w)).join('')}</div>`, 'data-c3-zone="box"');
/** a sort table whose right-column pattern is the copy's own (rows: [{ text, key }]) */
const sorted = (rng, ctx, cols, rows, o = {}) => labelTable(cols, copyOrder(rng, ctx, rows, (r) => r.key === 0), o);
/** n rows with a balanced mix of the keys: from each list take its share */
function mix(rng, lists, n) {
  const out = [];
  const each = lists.map((l, i) => Math.floor(n / lists.length) + (i < n % lists.length ? 1 : 0));
  lists.forEach((l, i) => out.push(...take(rng, l, each[i])));
  return out;
}

/* ================================================================ G3-821 abstract nouns */
// another abstract noun a child may rightly write for the word (the key accepts it)
const ALSO_MAKE = { brave: 'courage' };
MODES.abstract = (lv, rng, ctx) => {
  const A = B.ABSTRACT;
  const keys = [];
  const parts = [];
  if (lv <= 2) {
    const n = lv === 1 ? 8 : 6;
    const rows = mix(rng, [A.concrete.map((w) => ({ text: w, key: 0 })), A.abstract.map((w) => ({ text: w, key: 1 }))], n);
    const t = sorted(rng, ctx, ['you can see or touch it', 'an idea or a feeling'], rows, { rowH: lv === 1 ? 40 : 40, colW: 150, headH: 40 });
    parts.push(part(1, 'Is it a thing you can see or touch, or an idea or a feeling? Check.', 16), t);
    keys.push(...rows.map((r) => `${r.text} — ${r.key ? 'an idea or a feeling (abstract noun)' : 'see or touch (concrete noun)'}`));
    const nF = lv === 1 ? 2 : 4;
    const fills = take(rng, A.fill, nF), at = places(rng, nF, 3);
    parts.push(part(2, 'Circle the abstract noun that fits.', 16), grow(fills.map((x, i) => { keys.push(`${i + 1}. ${x.s[0]} ${x.right}${sp(x.s[1])}${x.s[1]}`); return row1(i + 1, `<div style="display:flex;flex-direction:column;gap:4px">${line(`${esc(x.s[0])} ${tail(gap(110), x.s[1])}`, IW - 50, 16)}${chipItem('f' + (i + 1), placed(x.right, rng.shuffle(x.wrong.slice()), at[i]), at[i], 'gap:10px')}</div>`, '', 'padding:4px 14px;'); }), 6));
  } else {
    const mk = take(rng, A.make, 6);
    parts.push(lead('Make an abstract noun from each word. Use -ness, -ship, -hood, or -ery, or a word you know.', 16),
      grow(mk.map(([b, nn], i) => { keys.push(`${b} → ${nn}${ALSO_MAKE[b] ? ` (also accept ${ALSO_MAKE[b]})` : ''}`); return row1(i + 1, `<span class="t2-word" data-dk-box style="font-size:19px;width:110px">${esc(b)}</span><span class="t2-word" data-dk-box style="font-size:19px">→</span>${writeItem('m' + (i + 1), nn, 300, 40)}`, '', 'padding:3px 14px;'); }), 5));
    const fills = take(rng, A.fill, 2);
    fills.forEach((x, i) => { parts.push(block(line(`${esc(x.s[0])} ${tail(gapItem('f' + (i + 1), x.right, 140), x.s[1])}`, IW, 17), '')); keys.push(`Gap ${i + 1}: ${x.right}`); });
    parts.push(ownRows('Write a sentence with one of your abstract nouns.'));
  }
  return { html: stack(parts, 7), meta: { level: lv }, teacher: [
    { label: 'How to use the page', text: 'A concrete noun names something we can see, touch, hear, smell, or taste (a kitten, a drum). An abstract noun names an idea, a feeling, or a quality we cannot touch (courage, friendship, childhood). Test each noun: "Can I put it in a box?" Many abstract nouns are made from other words: kind → kindness, friend → friendship, child → childhood, brave → bravery.' + (lv === 3 ? ' The own sentence has no wrong answer if it uses an abstract noun correctly.' : '') },
    { label: 'Key', text: keys.join('\n') }] };
};

/* ================================================================ G3-822 commas in addresses */
const cityLine = (a) => `${a.city}, ${a.state} ${a.zip}`;
MODES.address = (lv, rng, ctx) => {
  const keys = [];
  const parts = [];
  const pick = take(rng, B.ADDRESS, 6);
  const env = (a) => K.card(`<div style="display:flex;flex-direction:column;gap:0">${[a.name, a.street, cityLine(a)].map((l) => `<span class="t2-word" data-dk-box style="font-size:18px;line-height:24px">${esc(l)}</span>`).join('')}</div>`, 300, 'auto', 'data-t2-text="1"', 'padding:8px 16px;display:flex;', 'l2-card l2-cream');
  parts.push(block(`<div style="display:flex;align-items:center;gap:18px">${env(pick[0])}<div style="display:flex;flex-direction:column;gap:4px;width:${IW - 320}px">${head('An address on an envelope', 16)}${K.wrap('The comma goes between the city and the state. No comma before the ZIP code.', IW - 320, 15, 20)}</div></div>`, 'data-c3-zone="model"'));
  const lineOpts = (a) => [cityLine(a), `${a.city} ${a.state} ${a.zip}`, `${a.city} ${a.state}, ${a.zip}`];
  const sent = (a, pre) => `${pre} ${a.street}, ${a.city}, ${a.state}.`;
  const sentWrong = (a, pre) => [`${pre} ${a.street} ${a.city}, ${a.state}.`, `${pre} ${a.street}, ${a.city} ${a.state}.`];
  if (lv === 1) {
    const it = pick.slice(1, 5), at = places(rng, 4, 3);
    parts.push(lead('Check the city line with the comma in the right place.', 17), grow(it.map((a, i) => { const o = lineOpts(a); keys.push(`${i + 1}. ${o[0]}`); return row1(i + 1, `<div style="display:flex;flex-direction:column;gap:3px">${K.small(a.name + ', ' + a.street, '', 'font-size:15px')}${optItem('c' + (i + 1), placed(o[0], o.slice(1), at[i]), at[i], IW - 90, 16)}</div>`, '', 'padding:4px 14px;'); }), 6));
  } else if (lv === 2) {
    const it = pick.slice(1, 3), st = pick.slice(3, 5), at = places(rng, 4, 3);
    parts.push(part(1, 'Check the city line with the comma in the right place.', 16), grow(it.map((a, i) => { const o = lineOpts(a); keys.push(`${i + 1}. ${o[0]}`); return row1(i + 1, optItem('c' + (i + 1), placed(o[0], o.slice(1), at[i]), at[i], IW - 90, 16), '', 'padding:4px 14px;'); }), 5));
    const pres = take(rng, B.ADDRESS_SENT, 2);
    parts.push(part(2, 'In a sentence, a comma also goes after the street. Check the right sentence.', 16), grow(st.map((a, i) => { const r = sent(a, pres[i]); keys.push(`${i + 3}. ${r}`); return row1(i + 3, optItem('s' + (i + 1), placed(r, sentWrong(a, pres[i]), at[i + 2]), at[i + 2], IW - 90, 15), '', 'padding:4px 14px;'); }), 5));
    const w = pick[5];
    parts.push(block(`${head(`Write the city line with its comma: ${w.city} · ${w.state} · ${w.zip}`, 16)}${writeItem('w1', cityLine(w), IW, 44)}`, ''));
    keys.push(`Write: ${cityLine(w)}`);
  } else {
    const a = pick[1];
    const info = rng.shuffle([a.zip, a.city, a.name, a.state, a.street]);
    parts.push(tiles('Address parts (mixed up):', info), lead('These parts make a new address. Put them in order on the blank envelope: three lines, with the comma.', 17),
      K.card(`<div style="display:flex;flex-direction:column;gap:2px;margin-left:170px">${writeItem('e1', a.name, 400, 50)}${writeItem('e2', a.street, 400, 50)}${writeItem('e3', cityLine(a), 400, 50)}</div>`, W, 'auto', '', 'display:flex;padding:10px 14px;', 'l2-card l2-cream').replace('padding:10px 14px;', 'padding:18px 14px;flex:1 1 auto;'));
    keys.push(`Envelope: ${a.name} / ${a.street} / ${cityLine(a)}`);
    const pres = take(rng, B.ADDRESS_SENT, 2);
    pick.slice(2, 4).forEach((b, i) => { parts.push(block(`${head(`Write a sentence: ${pres[i]} … (${b.street} · ${b.city} · ${b.state})`, 16)}${writeItem('s' + (i + 1), sent(b, pres[i]), IW, 36, 2)}`, '')); keys.push(`Sentence ${i + 1}: ${sent(b, pres[i])}`); });
  }
  return { html: stack(parts, 7), meta: { level: lv }, teacher: [
    { label: 'How to use the page', text: 'On an envelope, an address has three lines: the name, the street, and the city line. In the city line, a comma goes between the city and the state, and there is no comma before the ZIP code (Dayton, Ohio 45402). When an address is written inside a sentence, a comma also separates the street from the city: "Grandma lives at 42 Oak Street, Dayton, Ohio." Have the children write their own school\'s address the same way.' },
    { label: 'Key', text: keys.join('\n') }] };
};

/* ================================================================ G3-823 spoken and written English */
MODES.spoken = (lv, rng, ctx) => {
  const keys = [];
  const parts = [];
  if (lv === 1) {
    const it = take(rng, B.SPOKEN, 4), at = places(rng, 4, 3);
    const written = B.SPOKEN.map((x) => x[1]);
    parts.push(part(1, 'We say it out loud. How do we write it in a report? Circle.', 16), grow(it.map(([s, w], i) => { keys.push(`${s} → ${w}`); return row1(i + 1, `<span class="t2-word" data-dk-box style="font-size:19px;width:170px;flex:0 0 170px">“${esc(s)}”</span>${chipItem('w' + (i + 1), placed(w, take(rng, written.filter((x) => x !== w), 2), at[i]), at[i], 'gap:10px')}`, '', 'padding:4px 14px;'); }), 5));
    const ss = take(rng, B.SPOKEN_SENT, 2);
    const rows = ss.map((x) => ({ text: x.written, key: 1 })).concat(ss.map((x, i) => ({ text: x.said[i % 2], key: 0 })));
    parts.push(part(2, 'Is it how we talk, or how we write a report? Check.', 16), sorted(rng, ctx, ['how we talk', 'how we write'], rows, { rowH: 46, colW: 110 }));
    rows.forEach((r) => keys.push(`${r.text} — ${r.key ? 'written' : 'spoken'}`));
  } else {
    const ss = take(rng, B.SPOKEN_SENT, lv === 2 ? 4 : 2), at = places(rng, ss.length, 3);
    parts.push(lead('Which sentence would you write in a class report? Check.', 17), grow(ss.map((x, i) => { keys.push(`${i + 1}. ${x.written}`); return row1(i + 1, optItem('r' + (i + 1), placed(x.written, rng.shuffle(x.said.slice()), at[i]), at[i], IW - 90, 15), '', 'padding:4px 14px;'); }), 6));
    const rest = take(rng, B.SPOKEN_SENT.filter((x) => !ss.includes(x)), lv === 2 ? 1 : 3);
    rest.forEach((x, i) => { parts.push(block(`${head(`Write it for a report: “${x.said[0]}”`, 16)}${K.writeRows(2, IW, 36)}`, 'data-t2-record="1"')); keys.push(`Rewrite ${i + 1}, e.g. ${x.written}`); });
  }
  return { html: stack(parts, 7), meta: { level: lv }, teacher: [
    { label: 'How to use the page', text: 'When we talk, we use short forms (gonna, wanna, kinda), fillers (um, like, you know), and casual words (stuff, a bunch of). When we write for school, we use the full words and complete sentences. Read each pair aloud: which sounds like a friend talking, and which sounds like a book? The rewrites are the child\'s own: accept any written-English sentence that says the same thing.' },
    { label: 'Key', text: keys.join('\n') }] };
};

/* ================================================================ G3-824 words for real people */
MODES.traits = (lv, rng, ctx) => {
  const keys = [];
  const parts = [];
  let it;
  for (let t = 0; t < 100; t++) { it = take(rng, B.TRAITS, lv === 1 ? 4 : 5); if (new Set(it.map((x) => x.right)).size === it.length) break; }
  if (lv <= 2) {
    const at = places(rng, it.length, 3);
    parts.push(lead('Read about each person. Circle the word that tells what the person is like.', 17), grow(it.map((x, i) => { keys.push(`${i + 1}. ${x.right}`); return row1(i + 1, `<div style="display:flex;flex-direction:column;gap:4px">${line(esc(x.s), IW - 50, 16)}${chipItem('t' + (i + 1), placed(x.right, rng.shuffle(x.wrong.slice()), at[i]), at[i], 'gap:10px')}</div>`, '', 'padding:4px 14px;'); }), 6));
    if (lv === 2) parts.push(ownRows('Who do you know who is helpful? Write what that person does.'));
  } else {
    parts.push(tiles('Word box:', B.TRAIT_WORDS.slice().sort()), lead('Write the word from the box that tells what the person is like.', 17),
      grow(it.map((x, i) => { keys.push(`${i + 1}. ${x.right}`); return row1(i + 1, `<div style="display:flex;flex-direction:column;gap:3px">${line(esc(x.s), IW - 50, 16)}<div style="display:flex;align-items:center;gap:8px">${K.small('This person is', '', 'font-size:15px;font-weight:800')}${writeItem('t' + (i + 1), x.right, 260, 38)}</div></div>`, '', 'padding:4px 14px;'); }), 5),
      ownRows('Pick one word from the box. Write about a real person you know who is like that, and what the person does.', 2, 36));
    keys.push('Accept a box word the child can defend with the person’s action (e.g. Lena: polite).');
  }
  return { html: stack(parts, 7), meta: { traits: it.map((x) => x.right) }, teacher: [
    { label: 'How to use the page', text: 'Words like friendly, helpful, patient, and brave describe real people by what they do. For each person, ask: "What did the person do? Which word fits someone who does that?" Then connect the words to real life: "Who in our school is helpful? What does she do?" The sentences about real people are the child\'s own: there is no wrong answer if the word fits what the person does.' },
    { label: 'Key', text: keys.join('\n') }] };
};

/* ================================================================ G3-825 how sure are you? */
MODES.certainty = (lv, rng, ctx) => {
  const C = B.CERTAIN;
  const keys = [];
  const parts = [];
  if (lv === 1) parts.push(block(`${head('From most sure to least sure:', 16)}${C.map(([w, m], i) => `<div style="display:flex;gap:10px;align-items:center">${K.num(i + 1)}<span class="t2-word" data-dk-box style="font-size:18px;width:110px">${esc(w)}</span><span class="c3-wrap" data-dk-box style="width:${IW - 160}px;font-size:15px;line-height:19px">${esc(m)}</span></div>`).join('')}`, 'data-c3-zone="scale"'));
  else {
    const mixd = copyOrder(rng, ctx, C.map((c, i) => ({ c, i })), (x) => x.i % 2 === 0);
    parts.push(part(1, 'Number the words from 1 (most sure) to 5 (least sure).', 16), block(mixd.map((x, j) => `<div style="display:flex;gap:10px;align-items:center">${numBox('o' + (j + 1), String(x.i + 1), 36)}<span class="t2-word" data-dk-box style="font-size:18px;width:110px">${esc(x.c[0])}</span><span class="c3-wrap" data-dk-box style="width:${IW - 170}px;font-size:15px;line-height:19px">${esc(x.c[1])}</span></div>`).join(''), ''));
    keys.push('Order: ' + C.map((c, i) => `${i + 1} ${c[0]}`).join(', '));
  }
  const nF = lv === 1 ? 5 : lv === 2 ? 4 : 4;
  const fills = take(rng, B.CERTAIN_FILL, nF), at = places(rng, nF, 3);
  parts.push(part(lv === 1 ? 1 : 2, lv === 3 ? 'Write the word that fits how sure the person is.' : 'Circle the word that fits how sure the person is.', 16),
    grow(fills.map((x, i) => { keys.push(`${i + 1}. ${x.s[0]} ${x.right}${sp(x.s[1])}${x.s[1]}${lv === 3 && x.also ? ` (also accept ${x.also})` : ''}`); return row1(i + 1, lv === 3 ? line(`${esc(x.s[0])} ${tail(gapItem('f' + (i + 1), x.right, 130), x.s[1])}`, IW - 50, 16) : `<div style="display:flex;flex-direction:column;gap:4px">${line(`${esc(x.s[0])} ${tail(gap(100), x.s[1])}`, IW - 50, 16)}${chipItem('f' + (i + 1), placed(x.right, rng.shuffle(x.wrong.slice()), at[i]), at[i], 'gap:10px')}</div>`, '', 'padding:4px 14px;'); }), 6));
  if (lv === 3) parts.push(ownRows('Write a sentence about something you suspected, but did not know for sure.'));
  return { html: stack(parts, lv === 1 ? 3 : 4), meta: { fills: fills.map((x) => x.right) }, teacher: [
    { label: 'How to use the page', text: 'Some words tell how sure a person is. Knew is the most sure (the person can show it is true); believed is sure but without proof; suspected means the person had a clue; guessed means the person had almost no clue; wondered means the person did not know at all and asked. Look for the clue in each sentence: checked twice with a calculator → knew; a few crumbs → suspected; no idea → guessed or wondered.' + (lv === 3 ? ' The own sentence is open: there is no wrong answer if it uses suspected correctly.' : '') },
    { label: 'Key', text: keys.join('\n') }] };
};

/* ================================================================ G3-826 reread and fix */
MODES.misread = (lv, rng, ctx) => {
  const keys = [];
  const parts = [];
  if (lv <= 2) {
    const it = take(rng, B.MISREAD, lv === 1 ? 5 : 6), at = places(rng, it.length, 3);
    const mark = (x) => (lv === 1 ? esc(x.s).replace(new RegExp(`\\b${x.bad}\\b`), `<u style="text-decoration-thickness:2.5px;text-underline-offset:3px;text-decoration-color:#D9534F">${x.bad}</u>`) : esc(x.s));
    parts.push(lead(lv === 1 ? 'Each sentence has one word that does not make sense. Reread it. Circle the word that should be there.' : 'Find the word that does not make sense and cross it out. Circle the word that should be there.', 16),
      grow(it.map((x, i) => { keys.push(`${i + 1}. ${x.bad} → ${x.right}`); return row1(i + 1, `<div style="display:flex;flex-direction:column;gap:4px">${line(mark(x), IW - 50, 17)}${chipItem('m' + (i + 1), placed(x.right, x.alike, at[i]), at[i], 'gap:10px')}</div>`, '', 'padding:4px 14px;'); }), 6));
  } else {
    const p = byCopy(B.MISREAD_PARA, ctx);
    parts.push(paraText({ title: p.title, text: p.text, size: 18, lh: 28 }), lead('Three words do not make sense. Reread. Write each wrong word and the word that should be there.', 16),
      grow(p.bad.map((b, i) => { keys.push(`${i + 1}. ${b} → ${p.right[i]}`); return row1(i + 1, `${K.small('It says', '', 'font-size:15px;font-weight:800')}<div data-t2-record="1" style="line-height:0">${K.writeRow(180, 40)}</div>${K.small('It should say', '', 'font-size:15px;font-weight:800')}${writeItem('w' + (i + 1), p.right[i], 220, 40)}`, '', 'padding:4px 14px;'); }), 6));
    const it = take(rng, B.MISREAD, 2), at = places(rng, 2, 3);
    parts.push(lead('Two more sentences: circle the word that should be there.', 16), grow(it.map((x, i) => { keys.push(`${i + 4}. ${x.bad} → ${x.right}`); return row1(i + 4, `<div style="display:flex;flex-direction:column;gap:4px">${line(esc(x.s), IW - 50, 17)}${chipItem('m' + (i + 1), placed(x.right, x.alike, at[i]), at[i], 'gap:10px')}</div>`, '', 'padding:4px 14px;'); }), 6));
  }
  return { html: stack(parts, 7), meta: { level: lv }, teacher: [
    { label: 'How to use the page', text: 'Good readers notice when a word does not make sense and go back. Model it aloud: "Dad parked the car in front of our horse … wait, that does not make sense. Let me reread. The word looks like horse, but it must be house." The wrong word always looks almost like the right one, so the child must use the meaning of the sentence, not only the letters. The other choices also look alike; only one makes sense.' + (lv === 3 ? ' The paragraph words may be found in any order.' : '') },
    { label: 'Key', text: keys.join('\n') }] };
};

/* ================================================================ G3-827 science and social studies words */
MODES.bold3 = (lv, rng, ctx) => {
  const t = byCopy(B.BOLD3[lv], ctx);
  const keys = [];
  const at = places(rng, t.words.length, 3);
  const longest = Math.max(...t.words.map((w) => w[0].length)), lw = Math.max(110, Math.ceil(longest * 10) + 8), kw = longest > 11 ? 122 : 96, kf = longest > 11 ? 14 : 16;
  const parts = [paraText({ title: t.title, text: t.text, size: 16, lh: lv === 1 ? 24 : 21 })];
  const topicWord = t.words.some((w) => w[1] === 'social') ? 'social studies' : 'science';
  // the subject-word choice sits in each word's row (small chips): level 2 under the word, level 3 beside it with the writing row under
  const smallChips = (h) => h.replace(/class="c3-chip"/g, 'class="c3-chip" style="height:30px;padding:0 9px;font-size:14px;line-height:17px"');
  const kChips = (kind, i) => smallChips(chipItem('k' + (i + 1), ['subject word', 'any subject'], kind === 'any' ? 1 : 0, 'gap:6px;flex-wrap:nowrap'));
  if (lv === 1) parts.push(lead('Use the sentences around each bold word. Check what it means.', 16));
  if (lv === 2) parts.push(lead(`Check what each bold word means. Circle: subject word (${topicWord}) or any subject.`, 16));
  parts.push(grow(t.words.map(([w, kind, m, wrong], i) => { keys.push(`${i + 1}. ${w}: ${m}`); return lv === 3
    ? row1(i + 1, `<div style="display:flex;flex-direction:column;gap:3px"><div style="display:flex;align-items:center;gap:12px"><span class="t2-word" data-dk-box style="font-size:17px;width:${lw}px;flex:0 0 ${lw}px">${esc(w)}</span>${kChips(kind, i)}</div>${writeItem('m' + (i + 1), m, IW - 60, 36)}</div>`, '', 'padding:2px 14px;')
    : lv === 2
      ? row1(i + 1, `<div style="display:flex;flex-direction:column;gap:4px;width:${Math.max(lw, 124)}px;flex:0 0 ${Math.max(lw, 124)}px"><span class="t2-word" data-dk-box style="font-size:17px">${esc(w)}</span>${smallChips(chipItem('k' + (i + 1), ['subject word', 'any subject'], kind === 'any' ? 1 : 0, 'gap:4px;flex-direction:column;align-items:flex-start'))}</div>${optItem('m' + (i + 1), placed(m, wrong, at[i]), at[i], IW - 100 - Math.max(lw, 124), 15, 'gap:3px')}`, '', 'padding:2px 14px;')
      : row1(i + 1, `<span class="t2-word" data-dk-box style="font-size:17px;width:${lw}px;flex:0 0 ${lw}px">${esc(w)}</span>${optItem('m' + (i + 1), placed(m, wrong, at[i]), at[i], IW - 70 - lw, 15)}`, '', 'padding:3px 14px;'); }), lv === 3 ? 4 : 5));
  if (lv >= 2) t.words.forEach(([w, kind]) => keys.push(`${w} — ${kind === 'any' ? 'any subject' : 'subject word'}`));
  parts.push(foldStrip('Glossary — fold under before you start. Open it to check.', Object.entries(t.gloss).sort((a, b) => a[0].localeCompare(b[0]))));
  return { html: stack(parts, 6), meta: { words: t.words.map((w) => w[0]) }, teacher: [
    { label: 'How to use the page', text: 'The children fold the glossary strip under before they start. They read the text and use the sentences around each bold word (an example, a word that means the same, what happens next) to work out its meaning, then open the strip and check.' + ' Some words belong to one subject, science or social studies (tadpole, gills, reservoir, council): a subject word. Others are used in every subject (stages, process, estimate): a word for any subject. Point out both kinds.' + (lv === 3 ? ' Accept any meaning in the child\'s own words that matches the glossary.' : '') },
    { label: 'Key', text: keys.join('\n') }] };
};

/* ================================================================ G3-828 the author's view and mine */
MODES.pov = (lv, rng, ctx) => {
  const p = byCopy(B.POV[lv], ctx);
  const keys = [];
  const sents = p.s.map((x) => x[0]);
  const parts = [numberedText({ title: p.title, sents, size: 16, lh: lv === 3 ? 20 : lv === 2 ? 21 : 22 })];
  const a1 = rng.int(0, 2);
  parts.push(part(1, 'What does the author think? Check.', 16), optItem('view', placed(p.view, rng.shuffle([p.opposite, p.fact]), a1), a1, IW - 40, 15, lv === 1 ? '' : 'gap:2px'));
  keys.push(`Author thinks: ${p.view}`);
  const rows = p.s.map((x) => ({ text: x[0], key: x[1] === 'view' ? 0 : 1 }));
  const rr = copyOrder(rng, ctx, lv === 1 ? rows.slice(0, 4) : rows.slice(0, 5), (r) => r.key === 0);
  parts.push(part(2, 'Does the sentence tell what the author thinks, or a fact? Check.', 16), labelTable(['the author thinks', 'a fact'], rr, { rowH: lv === 3 ? 46 : lv === 2 ? 46 : 48, colW: 100, headH: 42, gap: lv === 1 ? 6 : 2 }));
  rr.forEach((r) => keys.push(`${r.text} — ${r.key ? 'a fact' : 'the author thinks'}`));
  parts.push(block(`${head(lv >= 2 ? 'What do I think? Check, then write: I think … because …' : 'What do I think? Check one, then write one reason.', 16)}<div style="display:flex;gap:20px;flex-wrap:wrap">${recTick('I agree with the author.', 15)}${recTick('I do not agree.', 15)}${recTick('I agree with part of it.', 15)}</div>${lv >= 2 ? K.writeRows(2, IW, 36, 4) : `<div style="display:flex;align-items:flex-end;gap:10px;margin-top:10px">${K.small('One reason:', '', 'font-size:15px;font-weight:800')}<div style="line-height:0">${K.writeRow(IW - 140, 36)}</div></div>${K.writeRow(IW, 36)}`}`, 'data-t2-record="1"', true));
  return { html: stack(parts, lv === 1 ? 6 : 4), meta: { text: p.id }, teacher: [
    { label: 'How to use the page', text: 'An author\'s point of view is what the author thinks or believes. Words like I think, should, best, and better often show it. A fact can be checked. After finding what the author thinks, each child decides what he or she thinks: agreeing and disagreeing are both fine. The "What do I think?" part is the child\'s own: there is no wrong answer there, as long as the child gives a reason.' },
    { label: 'Key', text: keys.join('\n') }] };
};

/* ================================================================ G3-829 how sentences connect */
const KIND_COL = { compare: 0, cause: 1, sequence: 2 };
const KIND_NAME = ['compare', 'cause and effect', 'order (sequence)'];
MODES.connect3 = (lv, rng, ctx) => {
  const keys = [];
  const parts = [];
  const byK = (k) => B.CONNECT3.filter((x) => x.kind === k);
  const n = lv === 1 ? 6 : lv === 2 ? 5 : 3;
  const it = rng.shuffle(mix(rng, [byK('compare'), byK('cause'), byK('sequence')], n));
  if (lv === 1) parts.push(block(`${head('Signal words', 16)}${['compare: both, like, but, however, on the other hand', 'cause and effect: because, so, as a result', 'order: first, next, then, after, before, finally'].map((s) => K.wrap(esc(s), IW, 15, 20)).join('')}`, 'data-c3-zone="signals"'));
  parts.push(part(1, 'How are the sentences connected? Check. Then circle the signal word.', 16), labelTable(['compare', 'cause and effect', 'order'], it.map((x) => ({ text: x.s, key: KIND_COL[x.kind] })), { rowH: lv === 1 ? 70 : 58, colW: 96, headH: 40 }));
  it.forEach((x, i) => keys.push(`${i + 1}. ${KIND_NAME[KIND_COL[x.kind]]} (signal: ${x.signal})`));
  if (lv === 2) {
    const ce = take(rng, byK('cause').filter((x) => x.ce && !it.includes(x)), 2), at = places(rng, 2, 2);
    parts.push(part(2, 'Which part is the cause (what made it happen)? Check.', 16), grow(ce.map((x, i) => { keys.push(`Cause ${i + 1}: ${x.ce[0]}`); return row1(i + 1, `<div style="display:flex;flex-direction:column;gap:3px">${line(esc(x.s), IW - 50, 16)}${optItem('c' + (i + 1), placed(x.ce[0], [x.ce[1]], at[i]), at[i], IW - 90, 15)}</div>`, '', 'padding:4px 14px;'); }), 6));
  }
  if (lv === 3) {
    const p = byCopy(B.CONNECT3_PARA, ctx);
    const opts = ['Paragraph 2 compares: it tells how something else is different.', 'Paragraph 2 tells an effect: what happened because of paragraph 1.', 'Paragraph 2 tells the next steps, in order.'];
    const r = KIND_COL[p.kind];
    parts.push(K.card(`<div style="display:flex;flex-direction:column;gap:4px">${p.p.map((x, i) => `<div style="display:flex;gap:8px;align-items:flex-start"><span data-dk-box style="flex-shrink:0;margin-top:3px;font-size:13px;font-weight:800;color:#0F5C4C;white-space:nowrap;width:82px">Paragraph ${i + 1}</span><div class="t2-read" data-dk-box data-t2-line="0" style="width:${IW - 120}px;font-size:16px;line-height:23px">${esc(x)}</div></div>`).join('')}</div>`, W, 'auto', 'data-t2-text="1"', 'display:flex;padding:6px 14px;'));
    parts.push(part(2, 'How does paragraph 2 connect to paragraph 1? Check.', 16), optItem('para', opts, r, IW - 40, 15));
    keys.push(`Paragraphs: ${opts[r]}`);
    // the organizer: one box per label, the child fills it from the paragraphs
    const bw = Math.floor((IW - 12 * (p.labels.length - 1)) / p.labels.length);
    parts.push(block(`${head('Fill in the organizer from the two paragraphs.', 16)}<div style="display:flex;gap:12px">${p.labels.map((l) => `<div style="display:flex;flex-direction:column;gap:3px;width:${bw}px">${K.label(l, '', 'font-size:15px')}${K.writeRows(2, bw, 38, 3)}</div>`).join('')}</div>`, 'data-t2-record="1" data-t3-organizer="1"'));
    keys.push('Organizer, e.g. ' + p.labels.map((l, i) => `${l}: ${p.boxes[i]}`).join(' / '));
  }
  return { html: stack(parts, 6), meta: { signals: [...new Set(keys.map((k) => (/signal: ([A-Za-z ]+)/.exec(k) || [])[1]).filter(Boolean).map((w) => w.toLowerCase()))].concat(['compare', 'cause and effect', 'order']).slice(0, 8) }, teacher: [
    { label: 'How to use the page', text: 'Sentences and paragraphs connect in three common ways. Compare: they tell how things are alike or different (both, like, but, however, on the other hand). Cause and effect: one thing makes another happen (because, so, as a result). Sequence: they tell steps or events in order (first, next, then, after, before, finally). The signal words are clues, but the child should check the meaning too.' + (lv === 3 ? ' In the organizer the child writes the parts of the two paragraphs in short words; accept any wording that matches the paragraphs.' : '') },
    { label: 'Key', text: keys.join('\n') }] };
};

/* ================================================================ G3-830 how the picture adds to the words */
MODES.illus3 = (lv, rng, ctx) => {
  const pool = lv === 1 ? B.ILLUS3 : B.ILLUS3.filter((x) => x.mood);
  const pages = take(rng, pool, 2);
  const at = places(rng, 4, 3);
  const keys = [];
  const cards = pages.map((x, i) => {
    const pg = K.card(`<div style="display:flex;align-items:center;gap:16px;width:100%">${picture(x.pic, lv === 3 ? 114 : 128)}<div style="display:flex;flex-direction:column;gap:3px">${K.small(`Page ${i + 1}`, '', 'font-size:13px')}${x.words.map((w) => line(esc(w), W - 220, 17)).join('')}</div></div>`, W - 24, 'auto', 'data-t2-text="1"', 'display:flex;padding:6px 14px;', 'l2-card l2-cream');
    const q1 = optItem('a' + (i + 1), placed(x.adds[0], x.adds.slice(1), at[2 * i]), at[2 * i], IW - 40, 15);
    keys.push(`Page ${i + 1} adds: ${x.adds[0]}`);
    let q2 = '';
    if (lv >= 2 && x.mood) { q2 = `<div style="display:flex;align-items:center;gap:12px">${head('The picture makes the page feel', 16)}${chipItem('f' + (i + 1), placed(x.mood[0], x.mood.slice(1), at[2 * i + 1]), at[2 * i + 1], 'gap:8px')}</div>`; keys.push(`Page ${i + 1} feels: ${x.mood[0]}`); }
    if (lv === 3 && i === 1) { q2 += `<div data-t2-record="1" style="display:flex;flex-direction:column;gap:2px">${head('Write how the picture helps you understand the character or the place.', 15)}${K.writeRows(2, IW, 36)}</div>`; }
    return K.card(`<div style="display:flex;flex-direction:column;gap:5px;width:100%">${pg}${head('What does the picture add that the words do not say? Check.', 16)}${q1}${q2}</div>`, W, 'auto', '', 'display:flex;padding:6px 10px;flex:1 1 auto;');
  });
  return { html: stack([lead('Read the words. Study the picture. How does the picture add to the words?', 17), grow(cards, 8)], 8), meta: { pages: pages.map((x) => x.id) }, teacher: [
    { label: 'How to use the page', text: 'Illustrations add to the words: they show the setting, how a character looks or feels, and the mood (scary, cozy, cheerful, quiet). Read the words aloud with the picture covered, then uncover it: "What do we know now that we did not know from the words?" One choice repeats the words, and one is not in the picture at all.' + (lv === 3 ? ' The last answer is the child\'s own: accept any sentence that names something the picture shows.' : '') },
    { label: 'Key', text: keys.join('\n') }] };
};

/* ================================================================ G3-831 discussion rules */
MODES.rules3 = (lv, rng, ctx) => {
  const R = B.RULES3;
  const n = lv === 1 ? 5 : lv === 2 ? 6 : 4;
  const sits = copyOrder(rng, ctx, take(rng, R.keeps, Math.ceil(n / 2)).map((s) => ({ s, k: true })).concat(take(rng, R.breaks, Math.floor(n / 2)).map((s) => ({ s, k: false }))), (x) => x.k);
  const parts = [block(`${head('Our discussion rules', 17)}${R.rules.map((r, i) => line(`<b>${i + 1}.</b> ${esc(r)}`, IW, 16)).join('')}`, 'data-c3-zone="rules"'),
    part(1, 'Does each student follow the rules? Check.', 16), labelTable(['follows the rules', 'breaks a rule'], sits.map((x) => ({ text: x.s, key: x.k ? 0 : 1 })), { rowH: lv === 1 ? 50 : 44, colW: 136, headH: 30, gap: lv === 1 ? 6 : 3 })];
  if (lv >= 2) parts.push(block(`${head('Observer’s tally: make a mark each time a group member keeps a rule.', 16)}<div style="display:flex;gap:12px">${R.rules.map((r, i) => `<div style="display:flex;gap:6px;align-items:center">${K.label('Rule ' + (i + 1), '', 'font-size:15px')}${K.box(80, 32)}</div>`).join('')}</div>`, 'data-t2-record="1"'));
  if (lv >= 2) parts.push(block(`${head('In our discussion, I … (check what you did)', 16)}<div style="display:flex;gap:14px;flex-wrap:wrap">${['waited for a pause', 'raised my hand', 'looked at the speaker', 'let others finish', 'stayed on the story'].map((s) => recTick(s, 15)).join('')}</div>`, 'data-t2-record="1"', true));
  if (lv === 3) {
    const br = sits.find((x) => !x.k);
    parts.push(block(`${head(`What should the student do instead? “${br.s}”`, 15)}${K.writeRows(2, IW, 36)}`, 'data-t2-record="1"'));
  }
  if (lv === 1) parts.push(block(`${head('One rule I will work on:', 16)}${K.writeRows(2, IW, 36)}`, 'data-t2-record="1"', true));
  return { html: stack(parts, lv === 3 ? 4 : 5), meta: { rules: n }, teacher: [
    { label: 'How to use the page', text: 'Gaining the floor means getting a turn to speak in a respectful way: wait for a pause, raise a hand, or say "I\'d like to add something." Act out each rule with the class. The children decide whether each student follows the rules. After a real discussion about a story, each child checks what he or she did' + (lv >= 2 ? '; an observer makes a tally mark each time a group member keeps a rule' : '') + (lv === 3 ? ' and writes what a student who broke a rule should do instead' : '') + '. Those parts are the child\'s own record: there is no wrong answer there.' },
    { label: 'Key', text: sits.map((x, i) => `${i + 1}. ${x.s} — ${x.k ? 'follows the rules' : 'breaks a rule'}`).join('\n') }] };
};

/* ================================================================ G3-832 check, stay on topic, link */
MODES.talkmoves = (lv, rng, ctx) => {
  const M = B.TALKMOVES;
  const n = lv === 3 ? 4 : 6;
  const rows = rng.shuffle(mix(rng, [M.check.map((s) => ({ text: s, key: 0 })), M.link.map((s) => ({ text: s, key: 1 })), M.off.map((s) => ({ text: s, key: 2 }))], n));
  const keys = rows.map((r, i) => `${i + 1}. ${r.text} — ${['checks understanding', 'links to a classmate', 'off the topic'][r.key]}`);
  const parts = [block(`${head(`Our group is talking about the story “${M.story}.” What does each student say?`, 16)}`, 'data-c3-zone="story"'),
    part(1, 'Check: does it check understanding, link to what a classmate said, or go off the topic?', 15), labelTable(['checks', 'links', 'off topic'], rows, { rowH: lv === 1 ? 56 : 50, colW: 88, headH: 36 })];
  parts.push(block(`${head('Talk starters', 16)}<div style="display:flex;gap:10px;flex-wrap:wrap">${['Do you mean …?', 'So are you saying …?', 'I agree with … because …', 'Building on what … said, …', 'I see it a different way: …'].map((w) => K.tile(w)).join('')}</div>`, 'data-c3-zone="starters"'));
  // level 3: two sentences, each on its own two rows
  if (lv === 3) parts.push(block(`${head('Write a question that checks what a classmate meant.', 16)}${K.writeRows(2, IW, 36, 4)}${head('Write a comment that links to what a classmate said.', 16)}${K.writeRows(2, IW, 36, 4)}`, 'data-t2-record="1"', true));
  else if (lv === 2) parts.push(ownRows('Write a comment that links to what a classmate said. Use a talk starter.'));
  else parts.push(block(`${head('In our discussion, I …', 16)}<div style="display:flex;gap:14px;flex-wrap:wrap">${['asked a question to check', 'stayed on the story', 'linked my comment to a classmate'].map((s) => recTick(s, 15)).join('')}</div>`, 'data-t2-record="1"', true));
  return { html: stack(parts, 7), meta: { story: M.story, moves: ['checks', 'links', 'off topic'] }, teacher: [
    { label: 'How to use the page', text: `In a discussion about a story (here "${M.story}"), good speakers ask questions to check that they understood ("Do you mean …?"), stay on the topic, and link their comments to what others said ("I agree with Lila because …"). Comments about lunch or new sneakers are off the topic. Practice the talk starters in a real discussion. The written questions and comments are the child's own: there is no wrong answer if they check or link.` },
    { label: 'Key', text: keys.join('\n') }] };
};

/* ================================================================ G3-833 listen for main idea and details */
MODES.listen3 = (lv, rng, ctx) => {
  const t = byCopy(B.LISTEN3[lv], ctx);
  const keys = [];
  const parts = [];
  if (t.chart) parts.push(barChart(t.title, t.chart, t.unit));
  else parts.push(block(`${head(`Listen as your teacher reads “${t.title}.” Then answer.`, 17)}${K.small('You may listen two times. The text is not on this page.', '', 'font-size:15px')}`, 'data-c3-zone="listen"'));
  const a = rng.int(0, 2);
  parts.push(part(1, t.chart ? 'What is the main idea of the chart? Check.' : 'What is the main idea? Check.', 16), optItem('main', placed(t.main[0], t.main.slice(1), a), a, IW - 40, 15));
  keys.push(`Main idea: ${t.main[0]}`);
  const rows = copyOrder(rng, ctx, t.said.map((s) => ({ text: s, key: 0 })).concat(t.notSaid.map((s) => ({ text: s, key: 1 }))), (r) => r.key === 0);
  parts.push(part(2, t.chart ? 'Does the chart show it? Check.' : 'Did you hear this detail? Check.', 16), labelTable(t.chart ? ['the chart shows it', 'not true'] : ['I heard it', 'not said'], rows, { rowH: lv === 1 ? 56 : 44, colW: 120, headH: 40, gap: lv === 3 ? 3 : 6 }));
  rows.forEach((r, i) => keys.push(`${i + 1}. ${r.text} — ${r.key ? (t.chart ? 'not true' : 'not said') : (t.chart ? 'the chart shows it' : 'heard')}`));
  if (lv >= 2) parts.push(ownRows(t.chart ? 'Write one more fact the chart shows.' : 'Write one more detail you heard.'));
  else parts.push(block(`${head('While I listened, I …', 16)}<div style="display:flex;gap:14px;flex-wrap:wrap">${['looked at the reader', 'thought about what it is mostly about', 'listened for details'].map((s) => recTick(s, 15)).join('')}</div>`, 'data-t2-record="1"', true));
  const teacher = [{ label: 'How to use the page', text: t.chart ? 'The information is in a bar chart. Read the title and the labels together. The main idea is what the whole chart shows, not one bar. Each detail must match the numbers. The last part is the child\'s own fact: accept any fact the chart shows.' : 'Read the text below aloud at a normal pace, twice. The children do not see it. First they decide the main idea (what the whole text is mostly about), then which details were said. Two of the details were NOT said: some sound true, so the child must remember what was heard.' + (lv >= 2 ? ' The last part is the child\'s own: accept any detail from the text.' : '') }];
  if (!t.chart) teacher.push({ label: 'Read aloud', text: t.read, read: true });
  teacher.push({ label: 'Key', text: keys.join('\n') });
  return { html: stack(parts, lv === 3 ? 5 : 7), meta: { text: t.id }, teacher };
};

/* ================================================================ G3-834 ask the speaker for more */
MODES.interview = (lv, rng, ctx) => {
  const I = B.INTERVIEW;
  const keys = [];
  const parts = [];
  const nS = lv === 1 ? 6 : lv === 2 ? 4 : 0;
  if (nS) {
    const rows = copyOrder(rng, ctx, take(rng, I.open, nS / 2).map((s) => ({ text: s, key: 0 })).concat(take(rng, I.yesno, nS / 2).map((s) => ({ text: s, key: 1 }))), (r) => r.key === 0);
    parts.push(part(1, 'A vet visits our class. Which questions get a long answer with details? Check.', 15), labelTable(['gets details', 'gets yes or no'], rows, { rowH: 44, colW: 120 }));
    rows.forEach((r, i) => keys.push(`${i + 1}. ${r.text} — ${r.key ? 'yes or no' : 'details'}`));
  }
  const nF = lv === 1 ? 1 : 2;
  // after the vet's questions, the follow-ups come from other guests (never the vet again), and the heading says so
  const fs = take(rng, nS ? I.follow.filter((x) => !/\bvet\b/.test(x.said)) : I.follow, nF), at = places(rng, nF, 3);
  parts.push(part(nS ? 2 : 1, !nS ? 'The speaker said this. Check the question that asks for more detail.' : nF === 1 ? 'A different guest speaks. Check the follow-up question that asks for more detail.' : 'Two different guests speak. For each, check the follow-up question that asks for more detail.', 15), grow(fs.map((x, i) => { keys.push(`Follow-up ${i + 1}: ${x.right}`); return row1(i + 1, `<div style="display:flex;flex-direction:column;gap:3px">${line(`“${esc(x.said)}”`, IW - 50, 16)}${optItem('f' + (i + 1), placed(x.right, x.wrong, at[i]), at[i], IW - 90, 15)}</div>`, '', 'padding:4px 14px;'); }), 6));
  if (lv === 3) parts.push(block(`${head('Plan your interview with a guest (a family member or a school helper).', 16)}${['My question:', 'The answer I heard:', 'My follow-up question:'].map((l) => `<div style="display:flex;flex-direction:column;gap:3px">${X.field(l, IW, 36, 220)}${K.writeRow(IW, 36)}</div>`).join('')}`, 'data-t2-record="1"', true));
  else parts.push(ownRows('Write one question that would get a long answer from a guest speaker.'));
  return { html: stack(parts, 7), meta: { level: lv }, teacher: [
    { label: 'How to use the page', text: 'Questions that begin with what, how, or why usually get long answers with details. Questions that begin with do, is, or did usually get only "yes" or "no." A good follow-up question asks for more about what the speaker just said. Before a guest visits, the class plans questions; during the visit, each child listens and asks one follow-up. The own questions and the interview plan are the child\'s own: there is no wrong answer there.' },
    { label: 'Key', text: keys.join('\n') }] };
};

/* ================================================================ G3-835 plan a short talk */
MODES.talkplan = (lv, rng, ctx) => {
  const p = byCopy(B.TALKPLAN, ctx, lv);
  const keys = [];
  const rows = copyOrder(rng, ctx, take(rng, p.on, lv === 3 ? 3 : 4).map((s) => ({ text: s, key: 0 })).concat(take(rng, p.off, lv === 1 ? 2 : 1).map((s) => ({ text: s, key: 1 }))), (r) => r.key === 0);
  const parts = [block(head(`A classmate is planning a talk: “${p.topic}” (${p.kind === 'report' ? 'a report on a topic' : 'telling about something that happened'}).`, 16), 'data-c3-zone="topic"'),
    part(1, 'Which sentences belong in the talk? Check. Cross out what does not belong.', 15), labelTable(['belongs', 'does not belong'], rows, { rowH: lv === 1 ? 50 : 44, colW: 124, headH: 30, gap: lv === 1 ? 6 : 2 })];
  rows.forEach((r, i) => keys.push(`${i + 1}. ${r.text} — ${r.key ? 'does not belong' : 'belongs'}`));
  if (lv === 1) parts.push(ownRows('Write one more fact about the topic that belongs in the talk.'));
  if (lv === 2) parts.push(ownRows('Write one more detail that belongs in the talk.'), ownRows('Write a first sentence that tells your listeners what the talk is about.'));
  if (lv === 3) parts.push(block(`${head('Plan your own talk (a report or a time something happened).', 16)}${['My opening sentence:', 'Fact 1:', 'Fact 2:', 'Fact 3:', 'A detail that helps people see it:', 'My closing sentence:'].map((l) => X.field(l, IW, 34, 260)).join('')}`, 'data-t2-record="1"', true));
  parts.push(block(`${head('When I give my talk, I …', 16)}<div style="display:flex;gap:14px;flex-wrap:wrap">${['speak clearly', 'speak at a pace people can follow', 'look at my listeners', 'stay on my topic'].map((s) => recTick(s, 15)).join('')}</div>`, 'data-t2-record="1"'));
  return { html: stack(parts, 4), meta: { topic: p.id }, teacher: [
    { label: 'How to use the page', text: 'A short talk (a report on a topic, or telling something that happened) uses facts that fit the topic and details that help listeners picture it. Sentences that are true but about something else do not belong. After planning, each child gives the talk to a partner, speaking clearly and not too fast; the partner checks the boxes with the speaker. The plan and the checks are the child\'s own: there is no wrong answer there.' },
    { label: 'Key', text: keys.join('\n') }] };
};

/* ================================================================ G3-836 complete sentences with details */
MODES.fullsent = (lv, rng, ctx) => require('./curr-en-t3-g2.js').MODES.fullsent(lv, rng, ctx, 'g3');

/* ================================================================ G3-837 endings that wrap up the story */
MODES.closure = (lv, rng, ctx) => {
  const keys = [];
  const parts = [];
  const n = lv === 3 ? 1 : 2;
  const st = take(rng, B.CLOSURE, n), at = places(rng, n, 3);
  st.forEach((s, i) => {
    const right = s.endings.find((e) => e[1] && e[2])[0], wrong = s.endings.filter((e) => !(e[1] && e[2])).map((e) => e[0]);
    const storyCard = (task) => K.card(`<div style="display:flex;flex-direction:column;gap:4px;width:100%"><span class="t2-title" data-dk-box style="font-size:19px;line-height:24px">${esc(s.title)}</span><div class="t2-read" data-dk-box data-t2-line="0" style="width:${IW}px;font-size:16px;line-height:23px">${esc(s.story.join(' '))}</div>${task}</div>`, W, 'auto', '', 'display:flex;padding:6px 14px;' + (task ? 'flex:1 1 auto;' : ''));
    if (lv === 2 && i === 0) {
      // level 2, story 1: every ending sorted (solves it and shows a feeling / only solves it / does not solve it)
      const CAT = ['solves it + feeling', 'only solves it', 'does not solve it'];
      const rows = rng.shuffle(s.endings.map((e) => ({ text: e[0], key: e[1] && e[2] ? 0 : e[1] ? 1 : 2 })));
      parts.push(storyCard(''), part(1, 'Read each ending. Check what it does.', 16), labelTable(CAT, rows, { rowH: 66, colW: 100, headH: 40, id: 'e' }));
      rows.forEach((r, j) => keys.push(`${s.title} ${j + 1}. ${r.text} — ${CAT[r.key]}`));
      keys.push(`Best ending: ${right}`);
      return;
    }
    keys.push(`${s.title}: ${right}`);
    parts.push(storyCard(`${head(lv === 2 ? 'Which ending wraps up this story best? Check.' : 'Which ending wraps up the story best? Check.', 15)}${optItem('end' + (i + 1), placed(right, rng.shuffle(wrong), at[i]), at[i], IW - 40, 15)}`));
  });
  if (lv === 3) {
    const o = byCopy(B.CLOSURE_OPEN, ctx);
    parts.push(K.card(`<div style="display:flex;flex-direction:column;gap:4px;width:100%"><span class="t2-title" data-dk-box style="font-size:19px;line-height:24px">${esc(o.title)}</span><div class="t2-read" data-dk-box data-t2-line="0" style="width:${IW}px;font-size:16px;line-height:23px">${esc(o.story.join(' '))}</div>${head(`Write an ending that solves the problem and shows how ${o.story[0].split(' ')[0]} feels.`, 15)}${K.writeRows(3, IW, 40, 4)}${`<div style="display:flex;gap:14px;flex-wrap:wrap">${recTick('My ending solves the problem.', 15)}${recTick('It shows a feeling.', 15)}</div>`}</div>`, W, 'auto', 'data-t2-record="1"', 'display:flex;padding:6px 14px;flex:1 1 auto;'));
    keys.push(`Own ending (no single answer), e.g. ${o.sample}`);
  }
  return { html: stack(parts, 8), meta: { stories: st.map((s) => s.id) }, teacher: [
    { label: 'How to use the page', text: 'A good ending gives a sense of closure: it settles the problem of the story, and it often shows how the character feels at the end. Test each ending with two questions: "Is the problem solved?" and "Do we know how the character feels?" Only one ending does both. An ending that stops in the middle, or brings in a new problem, leaves the reader hanging.' + (lv === 3 ? ' The written ending is the child\'s own: there is no wrong answer if it solves the problem and shows a feeling.' : '') },
    { label: 'Key', text: keys.join('\n') }] };
};

/* ================================================================ G3-838 a news report or a letter */
MODES.task = (lv, rng, ctx) => {
  const t = byCopy(B.TASK, ctx, lv);
  const keys = [];
  const parts = [block(head(`Ms. Kim’s class wrote about ${t.event} two ways: a report for the school newspaper, and a letter to a friend.`, 16), 'data-c3-zone="task"')];
  const n = lv === 3 ? 3 : 6;
  const pool = t.sents.map((x) => ({ text: x[0], key: x[1] === 'news' ? 0 : 1 }));
  const rows = copyOrder(rng, ctx, mix(rng, [pool.filter((r) => r.key === 0), pool.filter((r) => r.key === 1)], n), (r) => r.key === 0);
  if (lv === 1) parts.push(block(`${head('Two kinds of writing', 16)}${K.wrap('<b>A newspaper report</b> tells facts in order for many readers: when, who, what happened.', IW, 15, 20)}${K.wrap('<b>A letter to a friend</b> says I and you, shows feelings, and may ask questions.', IW, 15, 20)}`, 'data-c3-zone="kinds"'));
  parts.push(part(1, 'Where does each sentence belong? Check.', 16), labelTable(['newspaper report', 'letter to a friend'], rows, { rowH: lv === 1 ? 62 : 46, colW: lv === 3 ? 140 : 120, headH: lv === 3 ? 30 : 40 }));
  rows.forEach((r, i) => keys.push(`${i + 1}. ${r.text} — ${r.key ? 'letter' : 'newspaper'}`));
  if (lv >= 2) {
    const ord = copyOrder(rng, ctx, t.order.map((s, i) => ({ s, i })), (x) => x.i % 2 === 0, 1);
    parts.push(part(2, 'Number the newspaper sentences in order: 1, 2, 3, 4.', 16), block(ord.map((x, j) => `<div style="display:flex;gap:10px;align-items:center">${numBox('o' + (j + 1), String(x.i + 1), lv === 3 ? 30 : 34)}${line(esc(x.s), IW - 50, 16)}</div>`).join(''), ''));
    keys.push('Order: ' + t.order.map((s, i) => `${i + 1} ${s}`).join(' / '));
  }
  if (lv === 3) parts.push(block(`${head(`Write two sentences of your letter to a friend about ${t.yours}.`, 16)}${K.writeRows(2, IW, 36, 4)}${head('Then write one sentence for the school newspaper.', 16)}${K.writeRows(2, IW, 36, 4)}`, 'data-t2-record="1"', true));
  return { html: stack(parts, lv === 3 ? 5 : 7), meta: { event: t.id }, teacher: [
    { label: 'How to use the page', text: 'We write differently for different tasks and readers. A newspaper report tells facts in order (when, who, what happened) for many readers, without "I" and "you." A letter to a friend is personal: it says I and you, shows feelings, and may ask questions. Read a few sentences aloud: "Would a newspaper say this?"' + (lv === 3 ? ' The letter and newspaper sentences are the child\'s own: there is no wrong answer if the letter sounds like a letter to a friend and the newspaper sentence tells a fact for many readers.' : '') },
    { label: 'Key', text: keys.join('\n') }] };
};

/* ================================================================ G3-839 adding endings */
const RULES = { double: 'double the last letter', dropE: 'drop the e', yToI: 'change y to i', justAdd: 'just add' };
const RULE_KEYS = ['double', 'dropE', 'yToI', 'justAdd'];
const spell = (rule, [b, s]) => (rule === 'double' ? b + b.slice(-1) + s : rule === 'dropE' ? b.slice(0, -1) + s : rule === 'yToI' ? b.slice(0, -1) + 'i' + s : b + s);
MODES.suffix = (lv, rng, ctx) => {
  const keys = [];
  const chart = block(`${head('Spelling rules for adding an ending', 16)}<div style="display:flex;flex-wrap:wrap;gap:4px 24px">${[['double', 'hop + ed = hopped'], ['dropE', 'bake + ing = baking'], ['yToI', 'cry + ed = cried'], ['justAdd', 'play + ing = playing']].map(([r, ex]) => `<span class="c3-wrap" data-dk-box style="width:${(IW - 30) / 2}px;font-size:15px;line-height:20px"><b>${RULES[r]}</b>: ${ex}</span>`).join('')}</div>`, 'data-c3-zone="rules"');
  const all = RULE_KEYS.flatMap((r) => B.SUFFIX[r].map((w) => ({ r, w })));
  const exClash = ['hop:ed', 'bake:ing', 'cry:ed', 'play:ing'];
  const pool = all.filter((x) => !exClash.includes(x.w.join(':')));
  const parts = [chart];
  if (lv <= 2) {
    const it = rng.shuffle(mix(rng, RULE_KEYS.map((r) => pool.filter((x) => x.r === r)), lv === 1 ? 8 : 6));
    if (lv === 1) {
      parts.push(part(1, 'Which rule was used? Check.', 16), labelTable(['double', 'drop e', 'y to i', 'just add'], it.map((x) => ({ text: `${x.w[0]} + ${x.w[1]} = ${spell(x.r, x.w)}`, key: RULE_KEYS.indexOf(x.r) })), { rowH: 52, colW: 92, headH: 36 }));
      it.forEach((x, i) => keys.push(`${i + 1}. ${spell(x.r, x.w)} — ${RULES[x.r]}`));
    } else {
      parts.push(lead('Add the ending. Write the word. Then check the rule you used.', 17), grow(it.map((x, i) => { keys.push(`${i + 1}. ${spell(x.r, x.w)} (${RULES[x.r]})`); return row1(i + 1, `<span class="t2-word" data-dk-box style="font-size:18px;width:110px">${esc(x.w[0])} + ${esc(x.w[1])} =</span>${writeItem('w' + (i + 1), spell(x.r, x.w), 170, 38)}${chipItem('r' + (i + 1), ['double', 'drop e', 'y to i', 'just add'], RULE_KEYS.indexOf(x.r), 'gap:6px;margin-left:auto')}`, '', 'padding:3px 10px;'); }), 5));
    }
  } else {
    const withS = pool.filter((x) => B.SUFFIX_SENT[x.w.join(':')]);
    const it = rng.shuffle(mix(rng, RULE_KEYS.map((r) => withS.filter((x) => x.r === r)), 6));
    parts.push(lead('Add the ending to the word in ( ). Write the new word in the sentence.', 17), grow(it.map((x, i) => { const s = B.SUFFIX_SENT[x.w.join(':')].split('___'); keys.push(`${i + 1}. ${spell(x.r, x.w)}`); return row1(i + 1, line(`${esc(s[0])}${gapItem('g' + (i + 1), spell(x.r, x.w), 140)}${esc(s[1])} <b>(${esc(x.w[0])} + ${esc(x.w[1])})</b>`, IW - 50, 17), '', 'padding:4px 14px;'); }), 5));
    parts.push(ownRows('Write a sentence with a word that drops the e or changes y to i.'));
  }
  return { html: stack(parts, 7), meta: { level: lv }, teacher: [
    { label: 'How to use the page', text: 'Four rules help us spell a word when we add -ed, -ing, -er, or -est. Short vowel + one consonant at the end: double the consonant (hop → hopped). Silent e at the end: drop the e before a vowel ending (bake → baking). Consonant + y: change y to i (cry → cried), but keep the y before -ing (crying). Most other words: just add the ending (play → playing, jump → jumped). Say each word aloud: the doubled letter keeps the vowel short (hopping, not hoping).' + (lv === 3 ? ' The own sentence has no wrong answer if the word is spelled by the rule.' : '') },
    { label: 'Key', text: keys.join('\n') }] };
};

/* ================================================================ G3-840 use a root word you know */
MODES.rootclue = (lv, rng, ctx) => {
  const keys = [];
  const nR = lv === 2 ? 3 : 4;
  const it = take(rng, B.ROOTS, nR), at = places(rng, nR, 3);
  const rows = it.map((x, i) => {
    const sent = esc(x.s).replace(x.word, `<b class="t3-b">${x.word}</b>`);
    keys.push(`${i + 1}. ${x.word}: root ${x.root}; means ${x.right}`);
    const known = K.small(`You know: “${x.known}”`, '', 'font-size:15px');
    const rootPart = lv >= 2 ? `<div style="display:flex;align-items:center;gap:8px">${K.small('The root word is', '', 'font-size:15px;font-weight:800')}${writeItem('r' + (i + 1), x.root, 170, 38)}</div>` : '';
    const mean = lv === 3 ? `<div style="display:flex;align-items:center;gap:8px">${K.small(`${x.word} means`, '', 'font-size:15px;font-weight:800')}${writeItem('m' + (i + 1), x.right, IW - 230, 38)}</div>` : optItem('m' + (i + 1), placed(x.right, x.wrong, at[i]), at[i], IW - 90, 15);
    return row1(i + 1, `<div style="display:flex;flex-direction:column;gap:3px">${known}${line(sent, IW - 50, 17)}${rootPart}${mean}</div>`, '', 'padding:4px 14px;');
  });
  return { html: stack([lead(lv === 1 ? 'Use the word you know to work out the bold word. Check what it means.' : lv === 2 ? 'Find the root word you know inside the bold word. Write it. Then check what the bold word means.' : 'Write the root word. Then write what the bold word means.', 16), grow(rows, 7)], 7), meta: { words: it.map((x) => x.word) }, teacher: [
    { label: 'How to use the page', text: 'A root word is a word we already know that sits inside a longer word: magic → magician, act → actor, comfort → comfortable. When a new word has a root we know, the root is a clue to its meaning. Ask: "What word do you see inside it? How does knowing that word help?" Then check the meaning in the sentence.' + (lv === 3 ? ' Accept any meaning in the child\'s own words that fits.' : '') },
    { label: 'Key', text: keys.join('\n') }] };
};

module.exports = { MODES };
