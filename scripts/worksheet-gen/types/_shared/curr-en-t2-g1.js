/**
 * curr-en-t2-g1.js — the Grade 1 modes of the English C3 batch T2 (Daily Teaching System, 2026-12-14). A Grade 1 child
 * reads the short decodable texts and sentences alone (the teacher reads the instruction and, where the teacher's page
 * says so, a text aloud). Each mode returns { html, meta, teacher }.
 *
 *   G1-779 letters     Print Every Letter                                  L.1.1.a
 *   G1-780 nouns       Common, Proper, and Possessive Nouns                L.1.1.b
 *   G1-781 agree       He Hops, We Hop                                     L.1.1.c
 *   G1-782 preps       Which Way? Prepositions                             L.1.1.i
 *   G1-783 commas      Commas in Dates and Lists                           L.1.2.c
 *   G1-784 affixes     Word Parts: un-, re-, -ful, -s, -ed                 L.1.4.b
 *   G1-785 real/g1     Cozy, Noisy, Hot: Words at Home                     L.1.5.c (curr-en-t2-k.js)
 *   G1-786 reread      Read It Three Times                (record)         RF.1.4.b
 *   G1-787 connect     How Are They Connected?                             RI.1.3
 *   G1-788 meaning     What Does the Word Mean?                            RI.1.4
 *   G1-789 picwords    From the Picture or From the Words?                 RI.1.6
 *   G1-790 keyidea     The Key Idea of Each Page                           RI.1.7
 *   G1-791 greasons    The Author's Point and Reasons                      RI.1.8
 *   G1-792 gkinds      Story or Information?                               RL.1.5
 *   G1-793 compare/stories  Two Characters, Two Adventures                 RL.1.9
 *   G1-794 compare/texts    Two Texts, One Topic                           RI.1.9
 *   G1-795 clarify     Ask to Clear It Up                                  SL.1.1.c
 *   G1-796 listen      Listen for Key Details                              SL.1.2
 *   G1-797 askspeaker  Ask the Speaker                    (record)         SL.1.3
 *   G1-798 showtell    Show and Tell: Draw, Label, Tell   (record)         SL.1.4, SL.1.5
 *   G1-799 sentences   Say It in a Complete Sentence                       SL.1.6
 *   G1-800 howto       Our Class How-To Book                               W.1.7
 *   G1-801 research    Research Card: Find the Answer                      W.1.8
 */
'use strict';
const X = require('./curr-en-t2-kit.js');
const ART = require('./curr-en-t2-art.js');
const B = require('../../data/curr-en/t2.js');
const { strokeLetterLane } = require('../../primitives/trace-path.js');
const { seatOnRow } = require('../../lib/key-on-row.js');
const { writingRow } = require('../../primitives/trace-path.js');
const { K, T, C, W, IW, esc, vNo, picture, part, lead, readBox, picItem, chipItem, optItem, tickOpt, recTick, recChip, field, block, places, placed, unpatterned, copyOrder, teacherPage } = X;
const MODES = {};
const take = (rng, a, n) => rng.shuffle(a.slice()).slice(0, n);
const byCopy = (list, ctx, off = 0) => list[(vNo(ctx) - 1 + off) % list.length];
const stack = (rows, gap = 8) => `<div style="display:flex;flex-direction:column;gap:${gap}px;flex:1 1 auto;width:${W}px">${rows.join('')}</div>`;
const gap = (w = 90) => `<span class="t2-gap" style="width:${w}px"></span>`;
const row1 = (n, inner, attrs = '', extra = '') => K.card(`<div style="display:flex;align-items:center;gap:12px;width:100%">${K.num(n)}${inner}</div>`, W, 'auto', attrs, `display:flex;align-items:center;padding:5px 14px;flex:1 1 auto;${extra}`);
const sentence = (html, w, size = 19, attrs = '') => `<span class="t2-read" data-dk-box data-t2-line="1"${attrs ? ' ' + attrs : ''} style="width:${w}px;font-size:${size}px;line-height:${size + 7}px">${html}</span>`;
/** a closed item written on a writing row (the key is the word or sentence to write) */
const writeItem = (id, key, w, h = 44) => `<div data-c3-item="${esc(id)}" data-c3-key="${esc(key)}" style="line-height:0;flex-shrink:0">${K.writeRow(w, h)}</div>`;
/** a sort table with English column heads (su-de-1-kit's table) */
const sortT = (cols, rows, o = {}) => X.S.sortTable({ cols, rows, colW: o.colW || 108, rowH: o.rowH || 50, gap: o.gap || 6, headH: 40, id: o.id || 'r' });
const name = (p) => p.split('/')[1].replace(/_2$/, '').replace(/_/g, ' ');

/* ================================================================ G1-779 print every letter */
MODES.letters = (lv, rng, ctx) => {
  if (lv === 3) {
    const rowsH = 96;
    const lanes = [['a', 'n'], ['A', 'N']].map(([a, n], i) => {
      const r = (start) => `<div data-dk-box data-dk-writerow="1" style="line-height:0">${seatOnRow(writingRow({ w: IW, h: rowsH, glyphH: Math.round(rowsH * 0.6), xHeight: true }).svg, start, { fill: T.teal })}</div>`;
      return block(`<div style="display:flex;align-items:center;gap:10px">${K.num(i + 1)}${K.head(i === 0 ? 'Print the lowercase letters in ABC order, from memory.' : 'Print the capital letters in ABC order, from memory.', '', 'font-size:18px;line-height:22px')}</div>${r(a)}${r(n)}`, 'data-t2-record="1"');
    });
    const check = block(`${K.head('Check your letters. Put a check by each one you did.', '', 'font-size:17px;line-height:21px')}<div style="display:flex;flex-direction:column;gap:6px">${['I started each letter in the right place.', 'My lowercase letters sit on the line.', 'My tall letters and capitals touch the top line.', 'I did not skip a letter.'].map((s) => recTick(s, 17, 26)).join('')}</div>`, 'data-t2-record="1"', false);
    return { html: stack(lanes.concat([check]), 10), meta: { alphabet: 'all' }, teacher: [
      { label: 'How to use the page', text: 'The child prints the whole alphabet from memory: the lowercase letters (a to m, then n to z) and the capitals (A to M, N to Z). The first letter of each line is printed. Afterwards the child checks the work with the list. Look at where each letter starts and which letters still face the wrong way.' },
      { label: 'Key', text: 'a b c d e f g h i j k l m / n o p q r s t u v w x y z\nA B C D E F G H I J K L M / N O P Q R S T U V W X Y Z' }] };
  }
  // level 1 the capitals (simpler strokes), level 2 the lowercase letters; each copy takes the next family
  const fams = lv === 1 ? B.LETTER_FAMILIES.upper : B.LETTER_FAMILIES.lower;
  const [fname, letters, example] = byCopy(fams, ctx);
  const ls = letters.split(' ');
  const laneH = Math.min(118, Math.floor(536 / ls.length) - 4);
  const lanes = ls.map((l) => `<div data-dk-box data-t2-letter="${l}" style="line-height:0">${strokeLetterLane({ text: l, w: IW, h: laneH, glyphH: Math.round(laneH * 0.62), reps: 5, emptyCount: 2, lowercase: lv === 2 }).svg}</div>`).join('');
  const memory = block(`<div style="display:flex;align-items:center;gap:10px">${K.num(2)}${K.head('From memory: listen to your teacher and print each letter.', '', 'font-size:17px;line-height:21px')}</div>` +
    `<div style="display:flex;gap:10px">${[1, 2, 3].map(() => K.writeRow((IW - 20) / 3, 60)).join('')}</div>`, 'data-t2-record="1"');
  const html = stack([block(`<div style="display:flex;align-items:center;gap:10px">${K.num(1)}${K.head(`${fname}: ${letters}`, '', 'font-size:19px;line-height:23px')}</div>${K.small('Start at the dot. Follow the arrow. Trace the gray letters, then print two on your own.', '', 'font-size:14px')}<div style="display:flex;flex-direction:column;gap:4px">${lanes}</div>`, 'data-t2-record="1"', false), memory], 10);
  return { html, meta: { family: fname }, teacher: [
    { label: 'How to use the page', text: `Show each letter on the board: say where it starts and how it moves (for example "${example}"). The children trace, then print two on their own. For part 2, say three letters of the family in a mixed order; the children print them from memory.` },
    { label: 'Key', text: `Family: ${letters}. Part 2: the three letters you said.` }] };
};

/* ================================================================ G1-780 nouns */
MODES.nouns = (lv, rng) => {
  const nSort = lv === 1 ? 8 : lv === 2 ? 6 : 4;
  const pairs = take(rng, B.NOUNS.pairs, nSort);
  let words;
  for (let t = 0; t < 100; t++) { words = pairs.map((p) => (rng.int(0, 1) ? { text: p[0], key: 0 } : { text: p[1], key: 1 })); const np = words.filter((w) => w.key).length; if (np >= Math.floor(nSort / 2) - 1 && np <= Math.ceil(nSort / 2) + 1 && !X.patterned(words.map((w) => w.key))) break; }
  const low = lv >= 2;
  const parts = [part(1, low ? 'Is it a common noun or a proper noun? Check. (All the words are in lowercase.)' : 'Is it a common noun or a proper noun? Check.'), sortT(['common noun', 'proper noun'], words.map((w) => ({ text: low ? w.text.toLowerCase() : w.text, key: w.key })), { rowH: lv === 1 ? 56 : 38, colW: 130 })];
  const keys = [];
  const proper = words.filter((w) => w.key).map((w) => w.text);
  if (low) parts.push(block(`${K.head('Write each proper noun again, with a capital letter.', '', 'font-size:17px;line-height:21px')}<div data-c3-item="cap" data-c3-key="${esc(proper.join(', '))}">${K.writeRows(1, IW, 46, 2)}</div>`, '', false));
  if (lv >= 2) {
    const own = take(rng, B.NOUNS.owners, lv === 2 ? 2 : 3);
    const at = places(rng, lv === 2 ? 2 : 1, 3);
    const poss = (o) => (/^the /.test(o) ? o : o) + '’s';
    parts.push(part(2, lv === 2 ? 'Who owns it? Check the right way to write it.' : 'Who owns it? Check, then write.'));
    own.forEach(([o, thing], i) => {
      const cap = o.replace(/^./, (c) => c.toUpperCase());
      const right = `${poss(o)} ${thing}`, wrong = [`${o}s ${thing}`, `${o} ${thing}’s`];
      if (lv === 3 && i >= 1) {
        parts.push(row1(i + 1, sentence(`${esc(cap)} has a ${esc(thing)}. It is ${esc(o.startsWith('the ') ? 'the' : '')}`, o.startsWith('the ') ? 260 : 230) + writeItem('o' + (i + 1), poss(o.replace(/^the /, '')), 160) + sentence(` ${esc(thing)}.`, 70)));
        keys.push(`${i + 1}. ${poss(o.replace(/^the /, ''))}`);
      } else {
        parts.push(row1(i + 1, sentence(`${esc(cap)} has a ${esc(thing)}.`, 210) + `<div style="margin-left:auto">${optItem('o' + (i + 1), placed(right, wrong, at[i]), at[i], 200, 17)}</div>`));
        keys.push(`${i + 1}. ${right}`);
      }
    });
  }
  if (lv === 1) parts.push(block(`${K.head('A proper noun names one special person, place, or thing. It starts with a capital letter.', '', 'font-size:16px;line-height:20px;white-space:normal')}`, ''));
  return { html: stack(parts, 8), meta: { words: words.map((w) => w.text) }, teacher: [
    { label: 'How to use the page', text: 'A common noun names any person, place, or thing (girl, city, dog). A proper noun names one special person, place, or thing and starts with a capital letter (Maya, Chicago, Rex). Add ’s to show who owns something: Sam’s hat, the dog’s bone.' },
    { label: 'Key', text: 'Part 1: ' + words.map((w) => `${w.text} = ${w.key ? 'proper' : 'common'}`).join('; ') + (low ? `\nWith capitals: ${proper.join(', ')}` : '') + (keys.length ? '\nPart 2: ' + keys.join('; ') : '') }] };
};

/* ================================================================ G1-781 he hops, we hop */
MODES.agree = (lv, rng, ctx) => {
  const items = [];
  const nouns = take(rng, B.AGREE.nouns, lv === 2 ? 2 : lv === 1 ? 6 : 3);
  nouns.forEach(([n, p, base, s]) => { const one = rng.int(0, 1) === 1; items.push({ subj: one ? `The ${n}` : `The ${n === 'bee' ? 'bees' : n + 's'}`, pic: (one ? 'one:' : 'many:') + p, right: one ? s : base, wrong: one ? base : s }); });
  if (lv >= 2) {
    const prons = take(rng, B.AGREE.pronouns, lv === 2 ? 4 : 3);
    const verbs = take(rng, B.AGREE.verbs, prons.length);
    prons.forEach(([pr, one], i) => items.push({ subj: pr, right: one ? verbs[i][1] : verbs[i][0], wrong: one ? verbs[i][0] : verbs[i][1] }));
  }
  const rows = copyOrder(rng, ctx, items, (x) => /s$/.test(x.right));
  const at = places(rng, rows.length, 2);
  const html = rows.map((x, i) => {
    const left = (x.pic ? picture(x.pic, lv === 1 ? 90 : 76) : '') + (lv === 3 ? `<span class="t2-read" data-dk-box style="font-size:22px;line-height:29px;white-space:nowrap">${esc(x.subj)}</span>${writeItem('v' + (i + 1), x.right, 150, 46)}<span class="t2-read" data-dk-box style="font-size:22px;line-height:29px">.</span>` : sentence(`${esc(x.subj)} ${gap(110)}.`, x.pic ? 230 : 300, 22));
    const right = lv === 3 ? `<span class="t2-word" data-dk-box style="margin-left:auto;font-size:18px;color:#4E483F">${[x.right, x.wrong].sort().join(' or ')}?</span>`
      : `<div style="margin-left:auto">${chipItem('v' + (i + 1), placed(x.right, [x.wrong], at[i]), at[i])}</div>`;
    return row1(i + 1, left + right);
  });
  const parts = [lead(lv === 3 ? 'Write the action word that matches.' : 'Circle the action word that matches.', 19), `<div style="display:flex;flex-direction:column;gap:7px;flex:1 1 auto">${html.join('')}</div>`];
  if (lv === 3) parts.push(block(`${K.head('Write your own sentence about more than one frog.', '', 'font-size:17px;line-height:21px')}${K.writeRow(IW, 46)}`, 'data-t2-record="1"'));
  return { html: stack(parts, 8), meta: { items: rows.map((x) => x.subj) }, teacher: [
    { label: 'How to use the page', text: 'One (he, she, it, the frog): the action word gets an s — He hops. The frog hops. More than one, I, and you (we, they, the frogs): no s — We hop. The frogs hop. I hop. Read each sentence both ways and let the children hear which one sounds right.' },
    { label: 'Key', text: rows.map((x, i) => `${i + 1}. ${x.subj} ${x.right}.`).join('\n') }] };
};

/* ================================================================ G1-782 prepositions */
MODES.preps = (lv, rng) => {
  const L1 = ['toward', 'awayfrom', 'over', 'under'], L2 = ['across', 'through', 'around', 'into', 'outof', 'beyond'];
  let scenes;
  if (lv === 1) scenes = rng.shuffle(B.PREPS.filter((p) => L1.includes(p.id)));
  else if (lv === 2) scenes = rng.shuffle(B.PREPS.filter((p) => ['through', 'around'].includes(p.id)).concat(take(rng, B.PREPS.filter((p) => L2.includes(p.id) && !['through', 'around'].includes(p.id)), 2)));
  else scenes = take(rng, B.PREPS, 3);
  const times = lv === 3 ? take(rng, B.PREPS_TIME, 2) : [];
  const all = scenes.map((s) => ({ ...s, scene: true })).concat(times);
  const at = places(rng, all.length, 3);
  const rows = all.map((x, i) => {
    const sent = sentence(`${esc(x.s[0])} ${gap(100)} ${esc(x.s[1])}`, x.scene ? 300 : IW - 90, 20);
    const chips = chipItem('p' + (i + 1), placed(x.right, x.wrong, at[i]), at[i]);
    return row1(i + 1, (x.scene ? `<div data-dk-box style="line-height:0">${ART.scene(x, 270, lv === 3 ? 110 : 126)}</div>` : '') + `<div style="display:flex;flex-direction:column;gap:8px">${sent}${chips}</div>`, `data-t2-prep="${x.id}"`);
  });
  return { html: stack([lead(lv === 3 ? 'Look and read. Circle the word that fits.' : 'Look at the red path. Circle the word that fits.', 19), `<div style="display:flex;flex-direction:column;gap:7px;flex:1 1 auto">${rows.join('')}</div>`], 8), meta: { words: all.map((x) => x.right) }, teacher: [
    { label: 'How to use the page', text: 'Act out each word first: walk toward the door, away from it, around a chair, through a doorway. In each picture the red path shows where the animal or thing goes. The children read the sentence, try each word in the gap, and circle the one the picture shows.' + (lv === 3 ? ' "During" tells WHEN something happens: during the story = while the story goes on.' : '') },
    { label: 'Key', text: all.map((x, i) => `${i + 1}. ${x.s[0]} ${x.right} ${x.s[1]}`).join('\n') }] };
};

/* ================================================================ G1-783 commas */
const dateStr = ([m, d, y]) => `${m} ${d}, ${y}`;
const listStr = ([pre, [a, b, c], post]) => `${pre} ${a}, ${b}, and ${c} ${post}`;
function commaBoxes(id, tokens, commas, either = -1) {
  // tokens: the words; a box after token i (not after the last); commas: the indexes of boxes that take a comma
  const out = tokens.map((t, i) => `<span class="t2-read" data-dk-box style="font-size:22px;line-height:30px;white-space:nowrap">${esc(t)}</span>` + (i < tokens.length - 1 ? `<span class="t2-cbox" data-dk-box data-c3-opt="box${i + 1}" data-c3-right="${commas.includes(i) ? 1 : 0}"${i === either ? ' data-t2-either="1"' : ''} style="width:30px;height:40px"></span>` : '')).join('');
  return `<div data-c3-item="${esc(id)}" data-c3-multi="1" data-c3-key="${tokens.slice(0, -1).map((_, i) => (commas.includes(i) ? 1 : 0)).join('')}" style="display:flex;align-items:center;flex-wrap:wrap;gap:6px;row-gap:8px">${out}</div>`;
}
MODES.commas = (lv, rng, ctx) => {
  const dates = take(rng, B.COMMAS.dates, 2), lists = take(rng, B.COMMAS.lists, 2);
  const keys = [];
  let parts;
  if (lv === 1) {
    const items = copyOrder(rng, ctx, dates.map((d) => ({ d })).concat(lists.map((l) => ({ l }))), (x) => !!x.d);
    const at = places(rng, 4, 3);
    parts = [lead('Check the one with the commas in the right places.', 19), ...items.map((x, i) => {
      let right, wrong;
      if (x.d) { const [m, d, y] = x.d; right = dateStr(x.d); wrong = [`${m}, ${d} ${y}`, `${m} ${d} ${y},`]; }
      else { const [pre, [a, b, c], post] = x.l; right = listStr(x.l); wrong = [`${pre}, ${a} ${b} and ${c} ${post}`, `${pre} ${a} ${b}, and, ${c} ${post}`]; }
      keys.push(`${i + 1}. ${right}`);
      return row1(i + 1, `<div style="display:flex;flex-direction:column;gap:4px">${K.small(x.d ? 'a date' : 'a list', '', 'font-size:14px')}${optItem('c' + (i + 1), placed(right, wrong, at[i]), at[i], 470, 19)}</div>`);
    })];
  } else {
    const items = lv === 2 ? [dates[0], lists[0], dates[1], lists[1]] : [dates[0], lists[0]];
    parts = [lead('Write a comma in each box that needs one. Leave the other boxes empty.', 18), ...items.map((x, i) => {
      let html;
      if (typeof x[1] === 'number') { html = commaBoxes('c' + (i + 1), [x[0], String(x[1]), String(x[2])], [1]); keys.push(`${i + 1}. ${dateStr(x)}`); }
      else {
        const [pre, [a, b, c], post] = x;
        const toks = pre.split(' ').concat([a, b, 'and', c]).concat(post.split(' '));
        const ia = pre.split(' ').length;          // the index of the first list word
        html = commaBoxes('c' + (i + 1), toks, [ia, ia + 1], ia + 1);
        keys.push(`${i + 1}. ${listStr(x)} (the comma before "and" is right; a class that leaves it out is right too)`);
      }
      return row1(i + 1, html);
    })];
    if (lv === 3) parts.push(block(`${K.head('Write today’s date.', '', 'font-size:17px;line-height:21px')}${K.writeRow(IW, 46)}${K.head('Write three things you like. Use commas.', '', 'font-size:17px;line-height:21px')}${field('I like', IW, 46, 60)}`, 'data-t2-record="1"', true));
  }
  if (lv < 3) parts.push(block(`${K.head('Remember', '', 'font-size:17px;line-height:21px')}<span class="t2-read" data-dk-box style="font-size:18px;line-height:25px;width:${IW}px">A date: May 4, 2026 — a comma between the day and the year.<br>A list: red, blue, and green — a comma after each thing in the list before “and.”</span>`, '', false, 'l2-card l2-cream'));
  return { html: stack(parts, 8), meta: { items: keys.length }, teacher: [
    { label: 'How to use the page', text: 'In a date, the comma goes between the day and the year: May 4, 2026. In a list of three or more words, a comma goes after each word before "and": red, blue, and green. (Many US classes put a comma before "and"; this page does. If your class leaves it out, accept that box empty.)' },
    { label: 'Key', text: keys.join('\n') }] };
};

/* ================================================================ G1-784 word parts */
const POS = { unhappy: 'adj', unkind: 'adj', helpful: 'adj', careful: 'adj', playful: 'adj', unlock: 'verb', replay: 'verb', reread: 'verb', refill: 'verb', jumped: 'past', cups: 'noun' };
const withPart = (w, p) => (p.endsWith('-') ? `<span class="t2-part">${esc(p.slice(0, -1))}</span>${esc(w.slice(p.length - 1))}` : `${esc(w.slice(0, w.length - p.length + 1))}<span class="t2-part">${esc(p.slice(1))}</span>`);
MODES.affixes = (lv, rng) => {
  const nMean = lv === 1 ? 4 : 0, nCloze = lv === 2 ? 4 : lv === 3 ? 2 : 0, nBuild = lv === 3 ? 3 : 0;
  let picks;
  for (let t = 0; t < 100; t++) { picks = take(rng, B.AFFIXES, nMean + nCloze + nBuild); if (new Set(picks.map((p) => p.part)).size >= Math.min(3, picks.length)) break; }
  const rows = [], keys = [];
  const atM = places(rng, Math.max(1, nMean), 3), atC = places(rng, Math.max(1, nCloze), 3);
  picks.slice(0, nMean).forEach((x, i) => {
    const wrong = x.foils.slice();
    rows.push(row1(rows.length + 1, `<span class="t2-word" data-dk-box style="font-size:26px;line-height:32px;width:170px">${withPart(x.word, x.part)}</span>` + `<div style="margin-left:auto">${optItem('m' + (i + 1), placed(x.means, wrong, atM[i]), atM[i], 260, 18)}</div>`));
    keys.push(`${rows.length}. ${x.word} = ${x.means}`);
  });
  picks.slice(nMean, nMean + nCloze).forEach((x, i) => {
    const wrong = take(rng, B.AFFIXES.filter((y) => POS[y.word] !== POS[x.word]), 2).map((y) => y.word);
    rows.push(row1(rows.length + 1, `<div style="display:flex;flex-direction:column;gap:6px">${sentence(`${esc(x.s[0])} ${gap(110)} ${esc(x.s[1])}`.replace(/ ([.?!])$/, '$1'), IW - 60, 20)}${chipItem('s' + (i + 1), placed(x.word, wrong, atC[i]), atC[i])}</div>`));
    keys.push(`${rows.length}. ${x.word}`);
  });
  picks.slice(nMean + nCloze).forEach((x, i) => {
    rows.push(row1(rows.length + 1, `<span class="t2-read" data-dk-box data-t2-line="1" style="width:250px;font-size:21px;line-height:28px">${esc(x.means)} =</span>` + writeItem('b' + (i + 1), x.word, 260, 46)));
    keys.push(`${rows.length}. ${x.word}`);
  });
  const help = K.card(`${K.label('Word parts:', '', 'font-size:16px')}${[['un-', 'not, or the opposite'], ['re-', 'again'], ['-ful', 'full of'], ['-s', 'more than one'], ['-ed', 'in the past']].map(([p, m]) => `<span class="t2-read" data-dk-box style="font-size:17px;line-height:21px;white-space:nowrap"><b style="color:${C.codeRed}">${p}</b> ${m}</span>`).join('')}`,
    W, 'auto', '', 'display:flex;flex-wrap:wrap;align-items:center;gap:6px 16px;padding:6px 14px;', 'l2-card l2-cream');
  const head = lead(lv === 1 ? 'What does the word mean? Check.' : lv === 2 ? 'Circle the word that fits the sentence.' : 'Circle the word that fits. Then write the word.', 19);
  return { html: stack([help, head, `<div style="display:flex;flex-direction:column;gap:7px;flex:1 1 auto">${rows.join('')}</div>`], 8), meta: { words: picks.map((p) => p.word) }, teacher: [
    { label: 'How to use the page', text: 'Cover the word part with a finger and read the base word; then add the part and talk about what changed: un- (not), re- (again), -ful (full of), -s (more than one), -ed (in the past: it already happened).' },
    { label: 'Key', text: keys.join('\n') }] };
};

/* ================================================================ G1-786 read it three times (record) */
MODES.reread = (lv, rng, ctx) => {
  const p = byCopy(B.REREAD[lv], ctx);
  let n = 0;
  const lines = p.text.map((l) => { n += l.split(/\s+/).filter(Boolean).length; return `<div style="display:flex;justify-content:space-between;align-items:baseline;gap:10px;width:${IW}px"><span class="t2-read" data-dk-box style="font-size:${lv === 3 ? 20 : lv === 2 ? 22 : 25}px;line-height:${lv === 3 ? 28 : lv === 2 ? 32 : 36}px;width:${IW - 44}px">${esc(l)}</span><span class="l2-small" data-dk-box data-t2-count="${n}" style="font-size:14px;color:${T.inkSoft}">${n}</span></div>`; }).join('');
  const text = K.card(`<span class="t2-title" data-dk-box style="font-size:23px;line-height:28px">${esc(p.title)}</span>${lines}`, W, 'auto', `data-t2-text="1" data-t2-words="${n}"`, 'display:flex;flex-direction:column;gap:1px;padding:8px 14px;');
  const tries = [1, 2, 3].map((t) => K.card(`<div style="display:flex;align-items:center;gap:14px;width:100%">${K.num(t)}<span class="t2-word" data-dk-box style="font-size:17px;width:120px">Reading ${t}</span>` +
    `<div style="display:flex;align-items:center;gap:6px">${K.label('Words in 1 minute:', '', 'font-size:15px')}${K.box(70, 38)}</div><div style="display:flex;gap:14px;margin-left:auto">${recTick('smooth', 15)}${recTick('with expression', 15)}</div></div>`,
  W, 'auto', 'data-t2-record="1"', 'display:flex;align-items:center;padding:6px 14px;flex:1 1 auto;'));
  const parts = [text, lead('Read the story to your partner three times. If you get to the end, start again at the top. Your partner counts the words you read in one minute and checks the boxes.', 15), `<div style="display:flex;flex-direction:column;gap:7px;flex:1 1 auto">${tries.join('')}</div>`,
    block(`<div style="display:flex;align-items:center;gap:10px">${K.head('Did your number go up? Color the star.', '', 'font-size:17px;line-height:21px')}${K.art(ART.star(36))}</div>`, 'data-t2-record="1"')];
  return { html: stack(parts, 8), meta: { text: p.id, words: n }, teacher: [
    { label: 'How to use the page', text: `Read "${p.title}" aloud once, with expression, before the children read it. Partners take turns: one reads, the other runs a one-minute timer, finds the last word read and uses the small numbers at the end of the lines to count the words (a child who reaches the end goes on at the top: add ${n} for the whole text). The partner checks "smooth" (no long stops) and "with expression" (a voice that sounds like talking, a question voice for questions).` },
    { label: 'No wrong answer', text: `This page records practice: there is nothing to mark. The text has ${n} words. Look for the count to rise from reading 1 to reading 3 and for fewer stops.` }] };
};

/* ================================================================ G1-787 how are they connected */
MODES.connect = (lv, rng, ctx) => {
  const t = byCopy(B.CONNECT, ctx, lv - 1);
  const links = rng.shuffle(t.links.slice());
  const at = places(rng, 2, 3);
  const text = readBox({ title: t.title, lines: t.text, pic: t.pic, size: lv === 1 ? 22 : 20, lh: lv === 1 ? 30 : 27, picSize: 140 });
  const parts = [text];
  const keys = [];
  const choose = (L, i) => { keys.push(`${i}. ${L.a} ${L.right}`); return row1(i, `<div style="display:flex;flex-direction:column;gap:5px">${sentence(esc(L.a) + ' ...', IW - 60, 21)}${optItem('l' + i, placed(L.right, L.wrong, at[i - 1]), at[i - 1], IW - 100, 20)}</div>`); };
  const write = (L, i) => { keys.push(`${i}. ${L.a} ${L.right}${L.accept ? ` (also right: ${L.a} ${L.accept}.)` : ''}`); return row1(i, `<div style="display:flex;flex-direction:column;gap:4px">${sentence(esc(L.a), IW - 60, 19)}${writeItem('l' + i, L.right, IW - 60, 44)}</div>`); };
  if (lv === 1) parts.push(lead('How are the two things connected? Check the ending that the text tells.', 17), choose(links[0], 1), choose(links[1], 2));
  else if (lv === 2) parts.push(lead('How are the two things connected? Check, then write.', 17), choose(links[0], 1), write(links[1], 2));
  else {
    parts.push(lead('Check the ending. Then write two sentences of your own from the text.', 17), choose(links[0], 1));
    parts.push(block(`<div style="display:flex;align-items:center;gap:10px">${K.num(2)}${K.head('Write a sentence with “because.”', '', 'font-size:17px;line-height:21px')}</div><div data-c3-item="own-because" data-c3-key="${esc(t.links.find((l) => l.word === 'because').a + ' ' + t.links.find((l) => l.word === 'because').right)}">${K.writeRows(2, IW, 42, 2)}</div>` +
      `<div style="display:flex;align-items:center;gap:10px">${K.num(3)}${K.head('Write a sentence with “so.”', '', 'font-size:17px;line-height:21px')}</div><div data-c3-item="own-so" data-c3-key="${esc(t.links.find((l) => l.word === 'so').a + ' ' + t.links.find((l) => l.word === 'so').right)}">${K.writeRows(2, IW, 42, 2)}</div>`, '', true));
    keys.push('2-3. Sample sentences: ' + t.links.map((l) => l.a + ' ' + l.right).join(' / ') + ' (any true because/so link from the text is right)');
  }
  return { html: stack(parts, 8), meta: { text: t.id }, teacher: [
    { label: 'How to use the page', text: '"Because" tells why something happened. "So" tells what happened next as a result. Read the text together, then ask: "Why did ...? What happened because of ...?"' },
    { label: 'Key', text: keys.join('\n') }] };
};

/* ================================================================ G1-788 what does the word mean */
MODES.meaning = (lv, rng) => {
  const n = lv === 1 ? 2 : 3;
  const picks = take(rng, B.WORDMEANING, n);
  const at = places(rng, n, 3);
  const keys = [];
  const cards = picks.map((x, i) => {
    const lines = x.text.map((l) => esc(l).replace(new RegExp(`\\b(${x.word})\\b`, 'i'), '<span class="t2-u">$1</span>'));
    const textBox = readBox({ title: lv === 1 ? x.title : '', lines, pic: x.pic, size: lv === 1 ? 20 : 18, lh: lv === 1 ? 28 : 22, picSize: lv === 1 ? 120 : 76, w: IW, html: true });
    const writeLast = lv === 3 && i === n - 1;
    keys.push(`${i + 1}. ${x.word} = ${x.right}`);
    const ans = writeLast ? `${K.small(`${x.word} means:`, '', 'font-size:15px')}${writeItem('m' + (i + 1), x.right, IW - 40, 44)}` : optItem('m' + (i + 1), placed(x.right, x.wrong, at[i]), at[i], IW - 90, 17);
    return block(`<div style="display:flex;align-items:center;gap:10px">${K.num(i + 1)}<span class="t2-ask" data-dk-box style="font-size:16px">Ask: What does “${esc(x.word)}” mean?</span></div>${textBox}${ans}`, `data-t2-word="${x.id}"`, true);
  });
  return { html: stack(cards, 8), meta: { words: picks.map((x) => x.word) }, teacher: [
    { label: 'How to use the page', text: 'Model the question "What does ___ mean?" Then show how to answer it: read the sentence with the word, read the sentences around it, and look at the picture. Which meaning makes the sentence make sense?' },
    { label: 'Key', text: keys.join('\n') }] };
};

/* ================================================================ G1-789 from the picture or from the words */
const SRC_LABEL = { pic: 'the picture', words: 'the words', both: 'both' };
MODES.picwords = (lv, rng, ctx) => {
  const t = byCopy(B.PICWORDS, ctx, lv - 1);
  let facts;
  if (lv === 1) facts = t.facts.filter((f) => f[1] !== 'both');
  else facts = t.facts.slice();
  facts = copyOrder(rng, ctx, facts, (f) => f[1] === 'words');
  const cols = lv === 1 ? ['pic', 'words'] : ['pic', 'words', 'both'];
  const text = readBox({ title: t.title, lines: t.text, pic: t.pic, size: lv === 1 ? 22 : 21, lh: lv === 1 ? 31 : 29, picSize: 210 });
  const table = sortT(cols.map((c) => SRC_LABEL[c]), facts.map((f) => ({ text: f[0], key: cols.indexOf(f[1]) })), { rowH: lv === 1 ? 74 : lv === 2 ? 56 : 50, colW: lv === 1 ? 120 : 100, id: 'f' });
  const parts = [text, lead('Where did you learn it? Check: from the picture, from the words, or from both.', 17), table];
  if (lv === 2) parts.push(block(`${K.head('Draw one thing the words tell that the picture does not show.', '', 'font-size:17px;line-height:21px')}${K.drawBox(IW, 60, '', 'data-t2-record="1"', 'flex:1 1 auto;')}`, 'data-t2-record="1"', true));
  if (lv === 3) parts.push(block(`${K.head('Write one thing for each.', '', 'font-size:17px;line-height:21px')}${[['Only the words tell:', 'words'], ['Only the picture shows:', 'pic']].map(([l]) => `<div style="display:flex;align-items:center;gap:10px">${K.label(l, '', 'font-size:16px;width:200px')}${K.writeRow(IW - 214, 40)}</div>`).join('')}`, 'data-t2-record="1"', true));
  return { html: stack(parts, 8), meta: { text: t.id }, teacher: [
    { label: 'How to use the page', text: 'Read the text together, then look only at the picture. Ask: "What do the words tell us? What does the picture show that the words do not say?" A fact can come from the words, from the picture, or from both.' },
    { label: 'Key', text: facts.map((f, i) => `${i + 1}. ${f[0]} — ${SRC_LABEL[f[1]]}`).join('\n') + (lv === 3 ? '\nLast part: any one thing that only the words tell, and any true thing that only the picture shows.' : '') }] };
};

/* ================================================================ G1-790 the key idea of each page */
MODES.keyidea = (lv, rng, ctx) => {
  const t = byCopy(B.KEYIDEA, ctx, lv - 1);
  const pages = lv === 1 ? take(rng, t.pages.map((p, i) => ({ ...p, n: i })), 2).sort((a, b) => a.n - b.n) : t.pages.map((p, i) => ({ ...p, n: i }));
  const at = places(rng, pages.length, 3);
  const keys = [];
  const rows = pages.map((p, i) => {
    const wrong = t.pages.filter((q) => q.key !== p.key).map((q) => q.key);
    const pageCard = `<div data-dk-box data-t2-page="${i + 1}" style="box-sizing:border-box;width:410px;display:flex;gap:12px;align-items:center;padding:8px 12px;border:2px solid ${T.grid};border-radius:10px;background:#FFFFFF">${picture(p.pic, lv === 1 ? 130 : 96)}<div style="display:flex;flex-direction:column;gap:2px">` +
      `<span class="t2-read" data-dk-box style="font-size:${lv === 1 ? 20 : 18}px;line-height:${lv === 1 ? 28 : 23}px;width:${lv === 1 ? 240 : 274}px;font-style:italic;color:${T.teal}">${esc(lv >= 2 && p.cap2 ? p.cap2 : p.caption)}</span>${p.text.map((s) => `<span class="t2-read" data-dk-box style="font-size:${lv === 1 ? 20 : 18}px;line-height:${lv === 1 ? 28 : 23}px;width:${lv === 1 ? 240 : 274}px">${esc(s)}</span>`).join('')}</div></div>`;
    const writeIt = lv === 3 && i === pages.length - 1;
    keys.push(`Page ${i + 1}: ${p.key}`);
    const ans = writeIt ? `<div style="display:flex;flex-direction:column;gap:4px">${K.small('This page is about', '', 'font-size:15px')}${writeItem('k' + (i + 1), p.key, 180, 44)}</div>` : optItem('k' + (i + 1), placed(p.key, wrong, at[i]), at[i], 150, lv === 1 ? 18 : 17);
    return K.card(`<div style="display:flex;align-items:center;gap:12px;width:100%">${K.num(i + 1)}${pageCard}<div style="margin-left:auto">${ans}</div></div>`, W, 'auto', '', 'display:flex;align-items:center;padding:6px 12px;flex:1 1 auto;');
  });
  return { html: stack([lead(`${t.title}: use the picture, the caption, and the words. What is each page mostly about?`, 17), `<div style="display:flex;flex-direction:column;gap:8px;flex:1 1 auto">${rows.join('')}</div>`], 8), meta: { book: t.id }, teacher: [
    { label: 'How to use the page', text: 'Each box is one page of a little fact book. Read the caption and the sentences, and look at the picture. Ask: "What is this page mostly about? What does the picture help us see?" The key idea is what the whole page is about, not one small detail.' },
    { label: 'Key', text: keys.join('\n') }] };
};

/* ================================================================ G1-791 the author's point and reasons */
MODES.greasons = (lv, rng, ctx) => {
  const p = byCopy(B.POINTS, ctx, 2 * (lv - 1));
  const others = take(rng, p.others, lv === 1 ? 1 : 2);
  const body = copyOrder(rng, ctx, p.reasons.map((r) => ({ s: r[0], reason: true })).concat(others.map((r) => ({ s: r[0], reason: false }))), (x) => x.reason);
  const text = readBox({ title: 'What the author says', lines: lv >= 2 && vNo(ctx) % 2 === 0 ? body.map((x) => x.s).concat('So, ' + p.point[0].toLowerCase() + p.point.slice(1)) : [p.point].concat(body.map((x) => x.s)), pic: p.pic, size: lv === 1 ? 22 : 20, lh: lv === 1 ? 32 : 28, picSize: 150 });
  const parts = [text];
  const keys = [];
  if (lv >= 2) {
    const opts = [p.point].concat(take(rng, body.map((x) => x.s), 2));
    const at = rng.int(0, 2);
    const o = placed(opts[0], opts.slice(1), at);
    parts.push(part(1, 'Which sentence is the author’s point? Check.'), optItem('point', o, at, IW - 40, 17));
    keys.push(`Point: ${p.point}`);
  }
  parts.push(part(lv >= 2 ? 2 : 1, `${lv === 1 ? `The author’s point: ${p.point} ` : ''}Is each sentence a reason for the point? Check.`, 17));
  parts.push(X.S.tfRows({ rows: body.map((x) => [x.s, x.reason]), labels: ['a reason', 'not a reason'], rowH: lv === 1 ? 70 : lv === 2 ? 62 : 52, id: 'r' }));
  body.forEach((x, i) => keys.push(`${i + 1}. ${x.s} — ${x.reason ? 'a reason' : 'not a reason'}`));
  if (lv === 1) parts.push(block(`${K.head('Draw one reason the author gives.', '', 'font-size:17px;line-height:21px')}${K.drawBox(IW, 90, '', 'data-t2-record="1"', 'flex:1 1 auto;')}`, 'data-t2-record="1"', true));
  if (lv === 3) parts.push(block(`${K.head('Write one more reason the author could give.', '', 'font-size:17px;line-height:21px')}${K.writeRow(IW, 46)}`, 'data-t2-record="1"', true));
  return { html: stack(parts, 8), meta: { point: p.id }, teacher: [
    { label: 'How to use the page', text: `The author's point is what the author wants us to think: "${p.point}" A reason tells WHY. Test each sentence: "${p.point.replace(/\.$/, '')} because ...". If it fits after "because", it is a reason. Some sentences are true but do not tell why.` },
    { label: 'Key', text: keys.join('\n') + (lv === 3 ? '\nOwn reason: any sentence that tells why.' : '') }] };
};

/* ================================================================ G1-792 story or information */
const G1KIND = { story: 'a story', info: 'gives information' };
const G1CLUE = { story: 'characters', info: 'facts' };
MODES.gkinds = (lv, rng, ctx) => {
  const n = lv === 3 ? 3 : 4;
  let cards;
  for (let t = 0; t < 100; t++) { cards = take(rng, B.KINDS_G1, n); if (cards.some((c) => c.kind === 'story') && cards.some((c) => c.kind === 'info') && new Set(cards.map((c) => c.id.split('-')[0])).size >= n - 1) break; }
  cards = copyOrder(rng, ctx, cards, (c) => c.kind === 'story');
  const rows = cards.map((c, i) => {
    const tw = lv === 2 ? 246 : 340;
    const text = `<div style="display:flex;align-items:center;gap:10px">${picture(c.pic, lv === 2 ? 64 : 76)}<div data-t2-minipage="${c.id}" style="display:flex;flex-direction:column;gap:1px;width:${tw}px"><span class="t2-title" data-dk-box style="font-size:18px;line-height:22px">${esc(c.title)}</span>${c.lines.map((l) => `<span class="t2-read" data-dk-box style="font-size:17px;line-height:22px;width:${tw}px">${esc(l)}</span>`).join('')}</div></div>`;
    const kind = `<div data-c3-item="k${i + 1}" data-c3-key="${G1KIND[c.kind]}" style="display:flex;flex-direction:column;gap:4px">${['story', 'info'].map((k) => tickOpt(G1KIND[k], k === c.kind, 24, 15)).join('')}</div>`;
    const clue = lv === 2 ? `<div data-c3-item="c${i + 1}" data-c3-key="${G1CLUE[c.kind]}" style="display:flex;flex-direction:column;gap:4px">${['story', 'info'].map((k) => tickOpt(G1CLUE[k], k === c.kind, 24, 15)).join('')}</div>` : '';
    return K.card(`<div style="display:flex;align-items:center;gap:12px;width:100%">${K.num(i + 1)}${text}<div style="margin-left:auto;display:flex;gap:10px">${kind}${clue}</div></div>`, W, 'auto', '', 'display:flex;align-items:center;padding:6px 12px;flex:1 1 auto;');
  });
  const parts = [lead(lv === 2 ? 'Is it a story, or does it give information? What tells you? Check.' : 'Is it a story, or does it give information? Check.', 18), `<div style="display:flex;flex-direction:column;gap:7px;flex:1 1 auto">${rows.join('')}</div>`];
  if (lv === 3) parts.push(block(`${K.head('Finish the sentences.', '', 'font-size:17px;line-height:21px')}${field('A story has', IW, 44, 110)}${field('An information book has', IW, 44, 210)}`, '', false));
  return { html: stack(parts, 8), meta: { texts: cards.map((c) => c.id) }, teacher: [
    { label: 'How to use the page', text: 'A story tells about characters and what happens to them (often a problem). A book that gives information tells true facts about real things. Read each text and ask: "Who is it about? Did something happen to someone, or does it teach us facts?"' },
    { label: 'Key', text: cards.map((c, i) => `${i + 1}. ${c.title}: ${G1KIND[c.kind]}${lv === 2 ? ' (' + G1CLUE[c.kind] + ')' : ''}`).join('\n') + (lv === 3 ? '\nSentences, for example: A story has characters and a problem. An information book has facts about real things.' : '') }] };
};

/* ================================================================ G1-793 / G1-794 compare two texts */
function labelledPic(p, labels, size = 130) {
  const W0 = size + 196, H0 = size + 10, x0 = 98;
  const src = require('../../image-cache/resolve.js').fileUri(p.split('/')[0], p.split('/')[1]);
  const body = `<image href="${src}" x="${x0}" y="5" width="${size}" height="${size}" preserveAspectRatio="xMidYMid meet" data-c3-pic="${esc(p)}"/>` + labels.map(([lab, fx, fy], i) => {
    const tx = fx < 0.5 ? 4 : W0 - 4, ty = 20 + i * (H0 - 40), px = x0 + fx * size, py = 5 + fy * size;
    return `<line x1="${fx < 0.5 ? 92 : W0 - 94}" y1="${ty}" x2="${px.toFixed(1)}" y2="${py.toFixed(1)}" stroke="${T.ink}" stroke-width="1.8"/><circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="3" fill="${T.ink}"/>` +
      `<text x="${tx}" y="${ty + 5}" text-anchor="${fx < 0.5 ? 'start' : 'end'}" font-family="Nunito" font-weight="800" font-size="13" fill="${T.ink}">${esc(lab)}</text>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W0}" height="${H0}" viewBox="0 0 ${W0} ${H0}" style="display:block" data-t2-icon="labels">${body}</svg>`;
}
MODES.compare = (lv, rng, ctx, kind) => {
  const pair = lv === 3 ? byCopy(kind === 'stories' ? B.TWOSTORIES_L3 : B.TWOTEXTS_L3, ctx) : byCopy(kind === 'stories' ? B.TWOSTORIES : B.TWOTEXTS, ctx, lv - 1);
  const n = Math.min(lv === 1 ? 5 : lv === 2 ? 6 : kind === 'texts' ? 4 : 5, pair.s.length);
  const both = pair.s.filter((s) => s[1] === 'both'), A0 = pair.s.filter((s) => s[1] === 'a'), B0 = pair.s.filter((s) => s[1] === 'b');
  let st;
  for (let t = 0; t < 200; t++) { const nb = Math.min(both.length, lv === 1 ? 1 : 2); const rest = take(rng, A0.concat(B0), n - nb); if (rest.some((s) => s[1] === 'a') && rest.some((s) => s[1] === 'b') && rest.length === n - nb) { st = take(rng, both, nb).concat(rest); break; } }
  st = copyOrder(rng, ctx, st, (s) => s[1] === 'both');
  const colW = (IW - 12) / 2;
  const box = (x, i) => {
    const lines = x.text.map((l) => `<span class="t2-read" data-dk-box style="font-size:${lv === 1 ? 18 : 17}px;line-height:${lv === 1 ? 24 : 22}px;width:${colW - 24}px">${esc(l)}</span>`).join('');
    const fig = kind === 'stories' ? picture(x.pic, 64) : x.labels ? `<div data-dk-box style="line-height:0;align-self:center">${labelledPic(x.pic, x.labels, 92)}</div>` : `<div style="display:flex;flex-direction:column;align-items:center;gap:2px;align-self:center">${picture(x.pic, 104)}<span class="t2-read" data-dk-box data-t2-caption="1" style="font-size:17px;line-height:20px;font-style:italic;width:${colW - 40}px;text-align:center">${esc(x.caption)}</span></div>`;
    return `<div data-dk-box data-t2-text="${i + 1}" style="box-sizing:border-box;width:${colW}px;display:flex;flex-direction:column;gap:3px;padding:6px 10px;border:2px solid ${T.grid};border-radius:10px;background:#FFFFFF">` +
      `<div style="display:flex;align-items:center;gap:8px">${kind === 'stories' ? fig : ''}<span class="t2-title" data-dk-box style="font-size:17px;line-height:21px;white-space:normal;width:${kind === 'stories' ? colW - 100 : colW - 24}px">${kind === 'texts' ? `Text ${i + 1}: ` : ''}${esc(x.title)}</span></div>${kind === 'texts' ? fig : ''}${lines}</div>`;
  };
  const texts = `<div style="display:flex;justify-content:space-between;width:${W}px">${box(pair.a, 0)}${box(pair.b, 1)}</div>`;
  const cols = kind === 'stories' ? [pair.a.name, 'both', pair.b.name] : ['Text 1', 'both', 'Text 2'];
  const idx = { a: 0, both: 1, b: 2 };
  const rows = st.map((s) => ({ text: kind === 'stories' ? 'Who ' + s[0].replace(/\.$/, '?') : s[0], key: idx[s[1]] }));
  const parts = [texts, lead(kind === 'stories' ? 'Who did it? Check one character, or both.' : 'Which text tells it? Check one text, or both.', 17), sortT(cols, rows, { rowH: lv === 1 ? (kind === 'stories' ? 62 : 58) : lv === 2 ? (kind === 'stories' ? 54 : 44) : 46, colW: 92, id: 's' })];
  const keys = rows.map((r, i) => `${i + 1}. ${r.text} — ${cols[r.key]}`);
  if (kind === 'texts' && lv === 2) {
    const at = rng.int(0, 1);
    parts.push(row1('?', sentence('Which text has a picture with labels?', 330, 18) + `<div style="margin-left:auto">${chipItem('labels', at ? ['Text 2', 'Text 1'] : ['Text 1', 'Text 2'], at ? 1 : 0)}</div>`));
    keys.push('Labels: Text 1 (Text 2 has a picture with a caption).');
  }
  if (lv === 3) parts.push(block(`${K.head(kind === 'stories' ? 'How are the two adventures alike? How are they different?' : 'How are the two texts alike? How are they different?', '', 'font-size:16px;line-height:20px;white-space:normal')}${field('Alike:', IW, 42, 70)}${field('Different:', IW, 42, 90)}`, '', true));
  return { html: stack(parts, 8), meta: { pair: pair.id }, teacher: [
    { label: 'How to use the page', text: kind === 'stories' ? `Read both stories. Ask: "What happened to ${pair.a.name}? What happened to ${pair.b.name}? What happened to both of them?" Each child checks one character, or "both" when it is true of both.` : `Read both texts about ${pair.topic}. Ask: "What do both texts tell? What does only one of them tell? How are their pictures different?" (Text 1 has a picture with labels; Text 2 has a picture with a caption.)` },
    { label: 'Key', text: keys.join('\n') + (lv === 3 ? '\nLast part: any true likeness and difference.' : '') }] };
};

/* ================================================================ G1-795 ask to clear it up */
MODES.clarify = (lv, rng, ctx) => {
  const n = lv === 1 ? 3 : lv === 2 ? 4 : 3;
  const picks = take(rng, B.CLARIFY, n);
  const at = places(rng, n, 3);
  const starters = K.card(`${K.label('Questions that clear things up:', '', 'font-size:15px')}${['What does ___ mean?', 'Can you say that again, please?', 'Who is ___?', 'Why did ___?'].map((s) => recChip(s, 'font-size:14px;height:32px')).join('')}`, W, 'auto', 'data-t2-record="1"', 'display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;padding:6px 14px;', 'l2-card l2-cream');
  const rows = picks.map((x, i) => K.card(`<div style="display:flex;flex-direction:column;gap:4px;width:100%"><div style="display:flex;align-items:flex-start;gap:10px">${K.num(i + 1)}<div style="display:flex;flex-direction:column;gap:2px">` +
    `${sentence(`You hear: <i>“${esc(x.heard)}”</i>`, IW - 50, lv === 1 ? 19 : 17)}${sentence(esc(x.trouble), IW - 50, lv === 1 ? 19 : 17)}</div></div><div style="padding-left:38px">${optItem('q' + (i + 1), placed(x.right, lv >= 2 ? x.near : x.wrong, at[i]), at[i], IW - 90, lv === 1 ? 19 : lv === 2 ? 16 : 17)}</div></div>`,
  W, 'auto', `data-t2-clarify="${x.id}"`, 'display:flex;padding:6px 14px;flex:1 1 auto;'));
  const parts = [starters, `<div style="display:flex;flex-direction:column;gap:7px;flex:1 1 auto">${rows.join('')}</div>`];
  let own = null;
  if (lv === 3) { own = byCopy(B.CLARIFY_OWN, ctx); parts.push(block(`<div style="display:flex;align-items:flex-start;gap:10px">${K.num(4)}<div style="display:flex;flex-direction:column">${sentence(esc(own[0]), IW - 50, 17)}${sentence(esc(own[1]) + ' Write your question.', IW - 50, 17)}</div></div>${K.writeRow(IW, 46)}`, 'data-t2-record="1"')); }
  return { html: stack(parts, 8), meta: { parts: picks.map((x) => x.id) }, teacher: [
    { label: 'Read aloud', text: 'Read each "You hear" line aloud the way it says (read the coat sentence very fast). Ask: "What did you not understand? Which question would clear it up?" Practice asking each question in a friendly voice.' },
    { label: 'Key', text: picks.map((x, i) => `${i + 1}. ${x.right}`).join('\n') + (own ? `\n4. Any question that asks about the part not understood (for example: ${own[2]})` : '') }] };
};

/* ================================================================ G1-796 listen for key details */
MODES.listen = (lv, rng, ctx) => {
  const t = byCopy(B.LISTEN, ctx, lv - 1);
  const n = lv === 1 ? 3 : 4;
  const qs = lv === 1 ? take(rng, t.qs.map((q, i) => ({ q, i })), 3).sort((a, b) => a.i - b.i).map((x) => x.q) : t.qs;
  const at = places(rng, n, 3);
  const size = lv === 1 ? 100 : lv === 2 ? 88 : 74;
  const rows = qs.map((q, i) => row1(i + 1, `${sentence(esc(q[0]), 230, 19)}<div style="margin-left:auto">${picItem('q' + (i + 1), placed(q[1], q[2], at[i]), at[i], size, 14)}</div>`, `data-t2-q="${i + 1}"`));
  const parts = [K.card(`${K.art(ART.bubble('…', 44))}<div style="display:flex;flex-direction:column"><span class="l2-small" data-dk-box style="font-size:15px">Listen to your teacher read:</span><span class="t2-word" data-dk-box style="font-size:26px;line-height:32px">${esc(t.shown || t.title)}</span></div>`, W, 'auto', '', 'display:flex;align-items:center;gap:14px;padding:6px 14px;', 'l2-card l2-cream'),
    lead('Answer each question. Circle the picture.', 18), `<div style="display:flex;flex-direction:column;gap:7px;flex:1 1 auto">${rows.join('')}</div>`];
  if (lv === 3) parts.push(block(`${K.head('Write a question of your own about the text. Ask a partner.', '', 'font-size:17px;line-height:21px')}${K.writeRow(IW, 46)}`, 'data-t2-record="1"'));
  return { html: stack(parts, 8), meta: { text: t.id }, teacher: [
    { label: 'Read aloud (the children do not see this text)', text: t.title + (t.shown ? ` (the children's page says "${t.shown}", so the title gives no answer away)` : '') + '\n' + t.text.join(' '), read: true },
    { label: 'How to use the page', text: 'Read the text aloud twice. The first time the children only listen. Then read each question; the children circle the picture that answers it. Read the text a third time so they can check.' + (lv === 3 ? ' Last, each child writes a question about the text and asks a partner.' : '') },
    { label: 'Key', text: qs.map((q, i) => `${i + 1}. ${q[3] || name(q[1])}`).join('\n') }] };
};

/* ================================================================ G1-797 ask the speaker (record) */
MODES.askspeaker = (lv, rng, ctx) => {
  const n = lv === 1 ? 1 : 2;
  const starters = `<div style="display:flex;gap:8px;flex-wrap:wrap">${['Who', 'What', 'Where', 'When', 'Why', 'How'].map((w) => recChip(w + '?', 'font-size:15px')).join('')}</div>`;
  const card = (i) => block(`<div style="display:flex;align-items:center;gap:10px">${K.num(i)}${field('The speaker:', IW - 40, 42, 110)}</div>` +
    `${K.small('One thing the speaker said (draw or write):', '', 'font-size:15px')}${K.drawBox(IW, lv === 1 ? 120 : lv === 2 ? 70 : 40, '', '', 'flex:1 1 auto;')}` +
    `${K.small('Circle a question word. Write your question to find out more:', '', 'font-size:15px')}${starters}${K.writeRow(IW, lv === 3 ? 40 : 44)}${field('The answer:', IW, lv === 3 ? 38 : 44, 100)}`, 'data-t2-record="1"', true);
  const parts = [lead(['Listen to a friend at show and tell. Ask a question to find out more.', 'Listen to a friend tell about the weekend. Ask a question to find out more.'][(vNo(ctx) - 1) % 2], 18)].concat(Array.from({ length: n }, (_, i) => card(i + 1)));
  if (lv === 3) parts.push(block(`${K.head('Something I did not understand. I asked:', '', 'font-size:16px;line-height:20px')}${K.writeRow(IW, 44)}`, 'data-t2-record="1"'));
  return { html: stack(parts, 8), meta: { speakers: n }, teacher: [
    { label: 'How to use the page', text: 'Use during show and tell or partner sharing. After a speaker finishes, the listeners draw or write one thing the speaker said, choose a question word and write a question that asks for MORE information (not one the speaker already answered). Speakers answer one or two questions; listeners write the answer.' + (lv === 3 ? ' The last box is for a question that clears something up ("What do you mean by ...?").' : '') },
    { label: 'No wrong answer', text: 'This page records listening. Look for a question that fits what the speaker said and asks for something new.' }] };
};

/* ================================================================ G1-798 show and tell: draw, label, tell (record) */
MODES.showtell = (lv) => {
  const faces = ['happy', 'excited', 'surprised'];
  const parts = [block(`<div style="display:flex;align-items:center;gap:10px">${K.num(1)}${field('What it is:', IW - 40, 42, 100)}</div>`, 'data-t2-record="1"'),
    block(`<div style="display:flex;align-items:center;gap:10px">${K.num(2)}${K.head('Draw it. Write two labels with lines to the parts.', '', 'font-size:17px;line-height:21px')}</div>${K.drawBox(IW, lv === 3 ? 140 : 190, '', '', 'flex:1 1 auto;')}`, 'data-t2-record="1"', true)];
  const lines = [['Why I like it:', 120]];
  if (lv >= 2) lines.unshift(['Where it comes from:', 180]);
  parts.push(block(`<div style="display:flex;align-items:center;gap:10px">${K.num(3)}${K.head('Plan what you will say.', '', 'font-size:17px;line-height:21px')}</div>${lines.map(([l, w]) => field(l, IW, 42, w)).join('')}` +
    (lv >= 2 ? field('Two describing words:', IW, 42, 190) : '') +
    `<div style="display:flex;align-items:center;gap:12px">${K.label('How I feel about it:', '', 'font-size:15px')}${faces.map((e) => `<span data-dk-box data-t2-record="1" style="display:inline-flex;flex-direction:column;align-items:center">${picture('emotions/' + e, 56)}<span class="l2-small" style="font-size:12px">${e}</span></span>`).join('')}</div>`, 'data-t2-record="1"'));
  if (lv === 3) parts.push(block(`${K.head('My drawing shows something my words did not say:', '', 'font-size:16px;line-height:20px')}${K.writeRow(IW, 42)}`, 'data-t2-record="1"'));
  parts.push(block(`<div style="display:flex;align-items:center;gap:10px">${K.head('When I tell: I hold up my drawing, speak in a clear voice, and look at my listeners.', '', 'font-size:15px;line-height:19px;white-space:normal')}${K.art(ART.star(32))}</div>`, 'data-t2-record="1"', false, 'l2-card l2-cream'));
  return { html: stack(parts, 8), meta: { level: lv }, teacher: [
    { label: 'How to use the page', text: 'Children plan a show and tell about something they bring or know well. The labeled drawing helps the listeners see what the words describe (point to it while you talk). They plan what it is, why they like it' + (lv >= 2 ? ', where it comes from, two describing words' : '') + ' and how they feel, then tell it to the class in complete sentences.' + (lv === 3 ? ' Ask: "What does your drawing show that your words did not say?"' : '') },
    { label: 'No wrong answer', text: 'The plan is the child’s own. Look for relevant details, a clear voice, and a drawing that makes the description clearer.' }] };
};

/* ================================================================ G1-799 say it in a complete sentence */
MODES.sentences = (lv, rng, ctx) => {
  const parts = [];
  const keys = [];
  if (lv <= 2) {
    const nC = lv === 1 ? 3 : 2, nN = lv === 1 ? 3 : 2;
    const rows = copyOrder(rng, ctx, take(rng, B.SENTENCES.complete, nC).map((s) => [s, true]).concat(take(rng, B.SENTENCES.notComplete, nN).map((s) => [s, false])), (r) => r[1]);
    parts.push(part(1, 'Is it a complete sentence? It tells who or what, and what they do or are.', 16), X.S.tfRows({ rows, labels: ['complete', 'not complete'], rowH: lv === 1 ? 56 : 44, id: 's' }));
    rows.forEach((r, i) => keys.push(`${i + 1}. ${r[0]} — ${r[1] ? 'complete' : 'not complete'}`));
  }
  if (lv >= 2) {
    const fx = take(rng, lv === 2 ? B.SENTENCES.fix : B.SENTENCES.fixL3, lv === 2 ? 2 : 3);
    const at = places(rng, fx.length, 3);
    parts.push(part(lv === 2 ? 2 : 1, 'Make it a complete sentence. Check the part that fits.', 16));
    fx.forEach((x, i) => {
      const shown = x.s[0] ? `${esc(x.s[0])} ${gap(110)}` : `${gap(110)} ${esc(x.s[1])}`;
      parts.push(row1(i + 1, `<div style="display:flex;flex-direction:column;gap:4px">${sentence(shown, IW - 60, 19)}${optItem('f' + (i + 1), placed(x.right, x.wrong, at[i]), at[i], 400, 18)}</div>`));
      keys.push(`Fix ${i + 1}. ${x.s[0] ? x.s[0] + ' ' + x.right : x.right + ' ' + x.s[1]}`);
    });
  }
  const pics = lv === 1 ? [byCopy(B.SENTENCES.pics, ctx)] : lv === 2 ? [byCopy(B.SENTENCES.pics, ctx, 1)] : [byCopy(B.SENTENCES.pics, ctx), byCopy(B.SENTENCES.pics, ctx, 3)];
  parts.push(block(`${K.head('Look. Say a complete sentence to a partner. Then write it.', '', 'font-size:17px;line-height:21px')}` + pics.map((p) => `<div style="display:flex;align-items:center;gap:14px">${picture(p, lv === 3 ? 84 : 140)}<div style="display:flex;flex-direction:column;gap:2px;flex:1 1 auto">${K.writeRows(lv === 3 ? 1 : 2, IW - (lv === 3 ? 104 : 160), 44, 2)}</div></div>`).join(''), 'data-t2-record="1"', true));
  return { html: stack(parts, 8), meta: { sentences: keys.map((k) => k.replace(/^[^.]*\. /, '')), pics }, teacher: [
    { label: 'How to use the page', text: 'A complete sentence tells WHO or WHAT, and what they DO or ARE: "The dog runs." Say each group of words aloud and ask: "Do we know who? Do we know what they do?" In class talk, invite answers in complete sentences when it fits (a full answer, a share, a show and tell).' },
    { label: 'Key', text: keys.join('\n') + '\nLast part: any complete sentence about the picture.' }] };
};

/* ================================================================ G1-800 our class how-to book */
MODES.howto = (lv, rng, ctx) => {
  const t = byCopy(B.HOWTO, ctx, lv - 1);
  const parts = [];
  const keys = [];
  if (lv === 1) {
    // the mixed-up order: no step in its own place, no two steps in a row; the copies walk the list of such orders, so copy 2 never repeats copy 1
    const perms = [];
    for (const a of [0, 1, 2, 3]) for (const b of [0, 1, 2, 3]) for (const c of [0, 1, 2, 3]) for (const d of [0, 1, 2, 3]) { const p = [a, b, c, d]; if (new Set(p).size === 4 && p.every((x, i) => x !== i) && !p.some((x, i) => i && x === p[i - 1] + 1)) perms.push(p); }
    const perm = perms[(vNo(ctx) - 1) % perms.length];
    parts.push(K.card(`${picture(t.pic, 84)}<div style="display:flex;flex-direction:column"><span class="t2-title" data-dk-box style="font-size:22px;line-height:27px">${esc(t.title)}</span>${K.small('The steps are mixed up. Write 1, 2, 3, 4 to put them in order.', '', 'font-size:15px')}</div>`, W, 'auto', '', 'display:flex;align-items:center;gap:14px;padding:6px 14px;', 'l2-card l2-cream'));
    parts.push(`<div style="display:flex;flex-direction:column;gap:6px">${perm.map((s, i) => K.card(`<div data-c3-item="o${i + 1}" data-c3-key="${s + 1}" style="line-height:0">${X.S.numBox(38)}</div>${sentence(esc(t.a[s]), IW - 70, 19)}`, W, 'auto', '', 'display:flex;align-items:center;gap:14px;padding:5px 14px;')).join('')}</div>`);
    perm.forEach((s, i) => keys.push(`${t.a[s]} — ${s + 1}`));
  } else {
    const col = (lab, steps) => `<div data-dk-box style="box-sizing:border-box;width:${(IW - 12) / 2}px;display:flex;flex-direction:column;gap:2px;padding:6px 10px;border:2px solid ${T.grid};border-radius:10px;background:#FFFFFF"><span class="t2-title" data-dk-box style="font-size:16px;line-height:20px">${lab}</span>${steps.map((s, i) => `<span class="t2-read" data-dk-box style="font-size:17px;line-height:21px;width:${(IW - 12) / 2 - 24}px">${lab.startsWith('Page A') ? i + 1 + '. ' : ''}${esc(s)}</span>`).join('')}</div>`;
    parts.push(K.card(`<div style="display:flex;align-items:center;gap:12px">${picture(t.pic, 60)}<span class="t2-title" data-dk-box style="font-size:21px;line-height:26px">${esc(t.title)}: two how-to pages</span></div><div style="display:flex;justify-content:space-between">${col('Page A', t.a)}${col('Page B', t.b)}</div>`, W, 'auto', '', 'display:flex;flex-direction:column;gap:6px;padding:6px 14px;'));
    if (lv === 2) {
      const ds = copyOrder(rng, ctx, t.d.slice(), (d) => d[1] === 'both');
      const idx = { a: 0, both: 1, b: 2 };
      parts.push(lead('Which page tells it? Check Page A, Page B, or both.', 17), sortT(['Page A', 'both', 'Page B'], ds.map((d) => ({ text: d[0], key: idx[d[1]] })), { rowH: 44, colW: 92, id: 'd' }));
      ds.forEach((d, i) => keys.push(`${i + 1}. ${d[0]} — ${d[1] === 'a' ? 'Page A' : d[1] === 'b' ? 'Page B' : 'both'}`));
    }
  }
  parts.push(block(`<div style="display:flex;align-items:center;gap:10px">${K.head(lv === 3 ? 'Write your page for our class how-to book. Use both pages. Add one tip.' : 'Write the steps for our class how-to book.', '', 'font-size:17px;line-height:21px;white-space:normal')}</div>` +
    ['First,', 'Next,', 'Then,', 'Last,'].map((w) => field(w, IW, lv === 1 ? 42 : 40, 64)).join('') + (lv === 3 ? field('Tip:', IW, 40, 50) : ''), 'data-t2-record="1"', true));
  if (lv !== 2) keys.push('The written steps: in order, with First, Next, Then, Last.');
  return { html: stack(parts, 8), meta: { topic: t.id }, teacher: [
    { label: 'How to use the page', text: `A shared research and writing project: read how-to pages about one topic with the class (here: ${t.title.toLowerCase()}), talk about the order of the steps and what each page adds, then each child writes a page with First, Next, Then, Last. Put the pages together into a class how-to book.` },
    { label: 'Key', text: keys.join('\n') }] };
};

/* ================================================================ G1-801 research card */
MODES.research = (lv, rng, ctx) => {
  const q0 = byCopy(B.RESEARCH_G1, ctx, lv - 1);
  const q = lv === 3 && q0.qL3 ? { ...q0, q: q0.qL3 } : q0;
  // the copies (and the levels) each take another question; the facts in a new order on every page (the number of the answer moves)
  const order = rng.shuffle(q.facts.map((_, i) => i));
  const at = order.indexOf(q.answer);
  const fs = lv === 1 ? 20 : 19, lh = lv === 1 ? 28 : 26, ps = lv === 1 ? 130 : 110;
  const page = K.card(`<div style="display:flex;align-items:center;gap:14px">${picture(q.pic, ps)}<div style="display:flex;flex-direction:column;gap:1px"><span class="t2-title" data-dk-box style="font-size:21px;line-height:26px">Fact page: ${esc(q.title)}</span>` +
    order.map((k, i) => `<span class="t2-read" data-dk-box data-t2-line="${i + 1}" style="font-size:${fs}px;line-height:${lh}px;width:${IW - ps - 30}px"><b>${i + 1}.</b> ${esc(q.facts[k])}</span>`).join('') + '</div></div>', W, 'auto', 'data-t2-factpage="1"', 'padding:8px 14px;');
  const qCard = K.card(`<span class="l2-small" data-dk-box style="font-size:15px">My question:</span><span class="t2-word" data-dk-box style="font-size:24px;line-height:30px">${esc(q.q)}</span>`, W, 'auto', '', 'display:flex;flex-direction:column;padding:6px 16px;', 'l2-card l2-cream');
  const parts = [qCard, page, row1(1, sentence('Which fact answers my question? Circle its number.', 330, 18) + `<div style="margin-left:auto">${chipItem('fact', ['1', '2', '3', '4'], at)}</div>`),
    block(`<div style="display:flex;align-items:center;gap:10px">${K.num(2)}${K.head('Write the answer in a sentence.', '', 'font-size:17px;line-height:21px')}</div><div data-c3-item="answer" data-c3-key="${esc(q.sample)}">${K.writeRows(lv === 1 ? 2 : 1, IW, 46, 2)}</div>`, '', lv === 1)];
  const keys = [`1. Fact ${at + 1}: ${q.facts[q.answer]}`, `2. ${q.sample}`];
  if (lv === 2) {
    parts.push(block(`<div style="display:flex;align-items:center;gap:10px">${K.num(3)}${K.head(`What else do you want to know about ${q.title.toLowerCase()}? Write a new question.`, '', 'font-size:17px;line-height:21px;white-space:normal')}</div>${K.writeRow(IW, 46)}`, 'data-t2-record="1"', true));
    keys.push('3. Any new question about the animal (no wrong answer).');
  }
  if (lv === 3) {
    const own = byCopy(B.RESEARCH_OWN, ctx);
    parts.push(block(`<div style="display:flex;align-items:center;gap:10px">${K.num(3)}${K.head(own, '', 'font-size:17px;line-height:21px')}</div>${K.small('Think back to what our class did. Write the answer.', '', 'font-size:15px')}${K.writeRow(IW, 44)}`, 'data-t2-record="1"', true));
    const rows = rng.shuffle([{ text: q.q, key: 0 }, { text: own, key: 1 }]);
    parts.push(part(4, 'Where did we find each answer? Check.', 17), sortT(['the fact page', 'what we did'], rows, { rowH: 46, colW: 130, id: 'w' }));
    keys.push(`3. From your class’s own experience.`, `4. ${q.q} — the fact page; ${own} — what we did`);
  }
  return { html: stack(parts, 8), meta: { question: q.id }, teacher: [
    { label: 'How to use the page', text: 'Research starts with a question. The children read the fact page and look for the sentence that answers the question (not every true fact answers it), then write the answer as a sentence.' + (lv === 2 ? ' Then they write a new question: what else do they want to find out?' : '') + (lv === 3 ? ' The class question is answered from something the class did together: talk about it first. Last, the children tell where each answer came from: a fact page, or what we did.' : '') },
    { label: 'Key', text: keys.join('\n') }] };
};

module.exports = { MODES };
