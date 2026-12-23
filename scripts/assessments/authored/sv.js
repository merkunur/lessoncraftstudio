'use strict';
/**
 * AUTHORED PARTS, SWEDISH (sv-units-k, review of the förskoleklass checks, 2026-12-22; how it works: authored/kit.js).
 * Two uses: `pick…` keeps two named cards of a type's own pool together (the review ruled which pair may stand side by side,
 * so no card tells the answer of its neighbour), and `A` / `B` are cards written here where the worksheet's own page asks a
 * six-year-old to read a word, gives the answer by a pattern, or makes one form harder than the other.
 *
 * A child in förskoleklass does not read: what a card asks stands small beside the place of its picture mark and is read by
 * the adult ("Sätt fingret på stjärnan. Lyssna: …", lib/listen-marks.js).
 */
const path = require('path');
const K = require('./kit.js');
const WG = path.join(__dirname, '..', '..', 'worksheet-gen');
const { solidSvg } = require(path.join(WG, 'types', '_shared', 'solids-k.js'));
const INK = '#3A3530', TEAL = '#146B5E', LINE = '#C8BFAE', KEY = '#C9552E', LIGHT = '#A5CCC1';
const { esc, pic, card, choose, pattern } = K;
const EAR = K.EAR.replace(/width="\d+" height="\d+"/, 'width="30" height="30" style="display:block"');
const TICK = '<svg width="42" height="42" viewBox="0 0 40 40" aria-label="stämmer"><circle cx="20" cy="20" r="18" fill="#E8F5EC" stroke="#2E8B57" stroke-width="3"/><path d="M11 21 L18 28 L30 13" fill="none" stroke="#2E8B57" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const CROSS = '<svg width="42" height="42" viewBox="0 0 40 40" aria-label="stämmer inte"><circle cx="20" cy="20" r="18" fill="#FBEAEA" stroke="#C0392B" stroke-width="3"/><path d="M13 13 L27 27 M27 13 L13 27" fill="none" stroke="#C0392B" stroke-width="5" stroke-linecap="round"/></svg>';

// ------------------------------------------------------------------------------------------------- pieces
/** the adult's question with the place of the picture mark (class names of the noso kit, so the mark finds it) */
const line = (q) => `<div class="ns-q" style="display:flex;gap:8px;align-items:center;font-family:'Nunito',sans-serif;font-weight:800;font-size:16px;line-height:1.3;color:${TEAL};width:100%"><span class="ns-mark">${EAR}</span><span>${esc(q)}</span></div>`;
const option = (o, ok, style = '') => `<span class="fa-o"${ok ? ' data-lcs-correct="1"' : ''} data-lcs-choice="${esc(o.name)}" style="${style}">${o.html}</span>`;
/** a listening card: the question, a figure or none, options in a given order (the right one's index) */
const ask = (q, options, right, o = {}) => {
  if (!options[right] || new Set(options.map((x) => x.name + x.html)).size !== options.length) throw new Error('authored sv: ' + q);
  return () => card(`${q ? line(q) : ''}<div style="display:flex;align-items:center;gap:${o.gap || 14}px;justify-content:${o.just || 'flex-start'};width:100%">${o.fig ? `<div style="flex:0 0 auto;line-height:0">${o.fig}</div>` : ''}<div style="display:flex;gap:9px;align-items:center;flex-wrap:nowrap">${options.map((x, i) => option(x, i === right, o.style || 'padding:5px 7px')).join('')}</div></div>`, `style="width:100%${o.pad ? ';padding:' + o.pad : ''}"`);
};
const im = (p, name, px = 56) => ({ name, html: pic(p, px) });
/** things of a dice pattern: up to six are seen at one look */
const DICE = { 1: [4], 2: [2, 6], 3: [2, 4, 6], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
const dice = (n, cell, px) => `<div style="display:grid;grid-template-columns:repeat(3,${px}px);grid-auto-rows:${px}px;gap:3px;justify-content:center">${Array.from({ length: 9 }, (_, i) => `<span style="line-height:0">${DICE[n].includes(i) ? cell(px) : ''}</span>`).join('')}</div>`;
const dotCard = (n) => ({ name: n + ' prickar', html: `<svg width="52" height="52" viewBox="0 0 60 60">${DICE[n].map((i) => `<circle cx="${11 + (i % 3) * 19}" cy="${11 + Math.floor(i / 3) * 19}" r="6.5" fill="${INK}"/>`).join('')}</svg>` });
const rowDots = (n) => ({ name: n + (n === 1 ? ' ring' : ' ringar'), html: `<svg width="${n * 22 + 2}" height="30" viewBox="0 0 ${n * 22 + 2} 30">${Array.from({ length: n }, (_, i) => `<circle cx="${12 + i * 22}" cy="15" r="9" fill="${LIGHT}" stroke="${TEAL}" stroke-width="2.4"/>`).join('')}</svg>` });
/** where is it? the box with a picture on it, under it and beside it; every picture is an option */
const place = (q, spots, right) => () => {
  const AT = { på: 'left:62px;top:0', under: 'left:62px;top:140px', bredvid: 'left:0;top:70px', höger: 'left:142px;top:70px' };
  return card(`${line(q)}<div style="position:relative;width:206px;height:204px;align-self:center"><svg width="78" height="66" viewBox="0 0 78 66" style="position:absolute;left:62px;top:68px"><rect x="2" y="2" width="74" height="62" rx="4" fill="${LIGHT}" stroke="${TEAL}" stroke-width="3"/><path d="M3 23 H75 M3 43 H75" stroke="${TEAL}" stroke-width="1.6"/></svg>${Object.entries(spots).map(([at, [p, name]]) => option(im(p, name, 50), at === right, `position:absolute;${AT[at]};padding:3px 9px;min-width:0;width:78px;height:64px`)).join('')}</div>`, 'style="width:100%"');
};
/** numbers in a row, some of them asked; ten cells fit the page */
const numbers = (from, step, asked) => () => { const L = Array.from({ length: 10 }, (_, i) => from + i * step); if (asked.some((a) => !L.includes(a))) throw new Error('authored sv: numbers ' + asked);
  return card(`<div style="display:flex;gap:7px;justify-content:center;width:100%">${L.map((v) => (asked.includes(v) ? `<span class="fa-box" data-lcs-answer="${v}" style="width:54px;height:44px"></span>` : `<span style="box-sizing:border-box;width:54px;height:44px;border:2px solid ${LINE};border-radius:10px;background:#fff;display:flex;align-items:center;justify-content:center;font-family:'Baloo 2',cursive;font-weight:700;font-size:21px;color:${INK}">${v}</span>`)).join('')}</div>`, 'style="width:100%"'); };
/** letters of the alphabet in a row, some of them asked */
const letters = (s, asked) => () => { const ABC = 'abcdefghijklmnopqrstuvwxyzåäö'; if (!ABC.includes(s) || [...asked].some((a) => !s.includes(a))) throw new Error('authored sv: letters ' + s);
  return card(`<div style="display:flex;gap:9px;justify-content:center;width:100%">${[...s].map((v) => (asked.includes(v) ? `<span class="fa-box" data-lcs-answer="${v}" style="width:62px;height:54px"></span>` : `<span style="box-sizing:border-box;width:62px;height:54px;border:2px solid ${LINE};border-radius:10px;background:#fff;display:flex;align-items:center;justify-content:center;font-family:'Baloo 2',cursive;font-weight:700;font-size:27px;color:${INK}">${v}</span>`)).join('')}</div>`, 'style="width:100%"'); };
/** a flag at the start of a row, and which one of the row is asked */
const FLAG = `<svg width="40" height="58" viewBox="0 0 40 58"><path d="M8 4 V56" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/><path d="M9 5 L36 14 L9 25 Z" fill="#E4604F" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/></svg>`;
const ORD = ['', 'första', 'andra', 'tredje', 'fjärde', 'femte', 'sjätte', 'sjunde', 'åttonde'];
const queue = (p, n, k) => () => card(`${line('Räkna från flaggan. Ringa in den ' + ORD[k] + '.')}<div style="display:flex;gap:10px;align-items:center;width:100%"><span style="line-height:0">${FLAG}</span><div style="display:flex;gap:8px">${Array.from({ length: n }, (_, i) => option(im(p, 'nummer ' + (i + 1), 48), i + 1 === k, 'padding:3px 5px')).join('')}</div></div>`, 'style="width:100%"');
/** two rows, how many in each, and: are they the same number? the pictures stand closer in the second row */
const same = (p, a, b, gapA, gapB) => (ctx) => { const row = (n, g) => `<div style="display:flex;align-items:center;justify-content:space-between;width:430px;box-sizing:border-box;border:2px solid ${LINE};border-radius:12px;background:#fff;padding:7px 12px"><span style="display:flex;gap:${g}px">${pic(p, 36).repeat(n)}</span><span class="fa-box" data-lcs-answer="${n}" style="width:50px"></span></div>`;
  return card(`<div style="display:flex;gap:22px;align-items:center;width:100%"><div style="display:flex;flex-direction:column;gap:9px">${row(a, gapA)}${row(b, gapB)}</div><div style="display:flex;gap:10px">${option({ name: 'ja', html: TICK }, a === b, 'padding:4px 6px')}${option({ name: 'nej', html: CROSS }, a !== b, 'padding:4px 6px')}</div></div>`, 'style="width:100%"'); };
const bigger = (a, b) => choose([a, b].map((n) => ({ name: String(n), html: `<span style="font-family:'Baloo 2',cursive;font-weight:800;font-size:42px;line-height:1.1;display:inline-block;min-width:66px;text-align:center">${n}</span>` })), a > b ? 0 : 1, { gap: 26 });
/** a story for a calculation: told by the adult, drawn by the child, the number written */
const tell = (p, text, calc) => { const [a, op, b, r] = calc; if ((op === '+' ? a + b : a - b) !== r) throw new Error('authored sv: ' + text);
  return () => card(`<div style="display:flex;gap:12px;align-items:center;width:100%">${pic(p, 50)}<div class="fa-t" style="flex:1">${esc(text)}</div></div><div style="display:flex;gap:18px;align-items:flex-end;width:100%"><div style="flex:1;height:150px;border:2px dashed ${LINE};border-radius:14px;background:#fff"></div><span class="fa-box" data-lcs-answer="${r}" style="width:66px;height:54px"></span></div>`, 'style="width:100%"'); };
const group = (cell, n) => ({ name: String(n), html: `<span style="display:grid;grid-template-columns:repeat(${n > 4 ? 3 : 2},26px);gap:3px;justify-content:center;align-content:center;width:86px;height:62px">${cell(26).repeat(n)}</span>` });
const grows = (cell, ns, options) => { const next = ns[ns.length - 1] + 1; return () => card(`<div style="display:flex;align-items:center;gap:9px;width:100%">${ns.map((n) => `<span style="border:2px solid ${LINE};border-radius:12px;background:#fff;padding:4px">${group(cell, n).html}</span>`).join('')}<span class="fa-box" style="width:52px;height:62px;border-color:${KEY};font-family:'Baloo 2';font-weight:800;font-size:24px;color:${KEY}">?</span></div><div style="display:flex;gap:12px;align-self:flex-end">${options.map((n) => option(group(cell, n), n === next, 'padding:4px')).join('')}</div>`, 'style="width:100%"'); };
const tri = (px) => `<svg width="${px}" height="${px}" viewBox="0 0 40 40" style="display:block"><path d="M20 5 L36 34 H4 Z" fill="#F9D9A8" stroke="${TEAL}" stroke-width="2.6" stroke-linejoin="round"/></svg>`;
const sq = (px) => `<svg width="${px}" height="${px}" viewBox="0 0 40 40" style="display:block"><rect x="6" y="6" width="28" height="28" fill="#CFD8F2" stroke="${TEAL}" stroke-width="2.6" stroke-linejoin="round"/></svg>`;
/** a full ten frame with loose dots beside it: 10 + 6 = 16 */
const tenAnd = (n) => () => card(`<div style="display:flex;gap:16px;align-items:center;width:100%"><span style="line-height:0">${K.frame(10)}</span><svg width="112" height="76" viewBox="0 0 112 76">${Array.from({ length: n }, (_, i) => `<circle cx="${14 + (i % 4) * 28}" cy="${22 + Math.floor(i / 4) * 34}" r="11" fill="${LIGHT}" stroke="${TEAL}" stroke-width="2"/>`).join('')}</svg><div class="fa-l" style="margin-left:auto">10 + <span class="fa-box" data-lcs-answer="${n}" style="width:50px"></span> = <span class="fa-box" data-lcs-answer="${10 + n}" style="width:58px"></span></div></div>`, 'style="width:100%"');
/** so many in the box, some beside it: go on counting */
const onFrom = (p, n, more) => () => card(`<div style="display:flex;gap:16px;align-items:center;width:100%"><svg width="92" height="78" viewBox="0 0 92 78"><path d="M6 20 H86 V74 H6 Z" fill="#F3E3BF" stroke="${TEAL}" stroke-width="3" stroke-linejoin="round"/><path d="M2 8 H90 V22 H2 Z" fill="#fff" stroke="${TEAL}" stroke-width="3" stroke-linejoin="round"/><text x="46" y="60" text-anchor="middle" font-family="'Baloo 2'" font-weight="800" font-size="32" fill="${INK}">${n}</text></svg><div class="fa-l">+</div><div style="display:flex;gap:8px">${pic(p, 52).repeat(more)}</div><div class="fa-l" style="margin-left:auto">= <span class="fa-box" data-lcs-answer="${n + more}" style="width:58px"></span></div></div>`, 'style="width:100%"');
const together = (p, a, b, perRow) => () => card(`<div style="display:flex;gap:12px;align-items:center;justify-content:center;width:100%">${[a, b].map((n) => `<span style="display:grid;grid-template-columns:repeat(${Math.min(n, perRow)},44px);gap:6px;border:2px solid ${LINE};border-radius:12px;background:#fff;padding:8px">${pic(p, 44).repeat(n)}</span>`).join('<span class="fa-l">+</span>')}<span class="fa-l">= <span class="fa-box" data-lcs-answer="${a + b}" style="width:58px"></span></span></div>`, 'style="width:100%"');
/** a mirror picture: the picture, the mirror line, three pictures of which one is turned as in the mirror */
const turned = (p, px, tf) => `<span style="display:block;transform:${tf}">${pic(p, px)}</span>`;
const mirror = (p, right) => { const T = [['spegelbilden', 'scaleX(-1)'], ['samma håll', 'none'], ['upp och ner', 'scaleY(-1)']], order = [T[1], T[2]]; order.splice(right, 0, T[0]); return () => card(`<div style="display:flex;gap:10px;align-items:center;width:100%"><span style="line-height:0">${pic(p, 84)}</span><svg width="10" height="96" viewBox="0 0 10 96"><path d="M5 2 V94" stroke="${KEY}" stroke-width="3" stroke-dasharray="7 6"/></svg><div style="display:flex;gap:14px;margin-left:22px">${order.map(([n, tf]) => option({ name: n, html: turned(p, 76, tf) }, n === 'spegelbilden', 'padding:6px 9px')).join('')}</div></div>`, 'style="width:100%"'); };
/** which pieces is the figure made of? the pieces and the figure have one scale */
const PC = { kvadrat: (x, y) => `<rect x="${x}" y="${y}" width="40" height="40"/>`, triangel: (x, y) => `<path d="M${x} ${y + 24} L${x + 20} ${y} L${x + 40} ${y + 24} Z"/>`, rektangel: (x, y) => `<rect x="${x}" y="${y}" width="60" height="26"/>`, 'triangel på högkant': (x, y) => `<path d="M${x} ${y} L${x + 26} ${y + 20} L${x} ${y + 40} Z"/>`, cirkel: (x, y) => `<circle cx="${x + 20}" cy="${y + 20}" r="20"/>` };
const FIG = { hus: [44, 68, '<path d="M2 26 L22 2 L42 26 V66 H2 Z"/>'], pil: [90, 44, '<path d="M2 9 H62 V2 L88 22 L62 42 V35 H2 Z"/>'], hög: [44, 84, '<path d="M2 2 H42 V82 H2 Z"/>'] };
const G = (w, h, inner, fill) => `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="display:block;overflow:visible"><g fill="${fill}" stroke="${TEAL}" stroke-width="2.6" stroke-linejoin="round">${inner}</g></svg>`;
const bits = (names) => ({ name: names.join(' och '), html: G(112, 52, PC[names[0]](4, 6) + PC[names[1]](names[0] === 'rektangel' ? 76 : 62, 6), '#F9D9A8') });
const built = (fig, options, right) => () => card(`<div style="display:flex;gap:24px;align-items:center;width:100%"><span style="width:96px;display:flex;justify-content:center">${G(FIG[fig][0], FIG[fig][1], FIG[fig][2], '#BFE0D8')}</span><div style="display:flex;gap:12px">${options.map((o, i) => option(bits(o), i === right, 'padding:8px 10px')).join('')}</div></div>`, 'style="width:100%"');
/** a solid that stands on its flat side, and four things; one has the same shape */
const THINGS = [['accessories/party_hat', 'partyhatt'], ['toys/ball', 'boll'], ['At the Supermarket/can', 'burk'], ['toys/dice', 'tärning']];
const solidLike = (kind, order, right) => ask('', order.map((i) => im(THINGS[i][0], THINGS[i][1], 66)), order.indexOf(right), { fig: solidSvg(kind, 'up', 84, '#BFE0D8'), gap: 34, style: 'padding:7px 9px' });
/** the rooms of a story in a mixed order; the child numbers them */
const story = (id, order) => () => { const { storyPanel } = require(path.join(WG, 'primitives', 'story-panel.js')); return card(`<div style="display:flex;gap:14px;justify-content:center;width:100%">${order.map((r) => `<span style="display:flex;flex-direction:column;align-items:center;gap:7px">${storyPanel({ story: id, rank: r, w: 146, uid: 'chk' }).svg}<span class="fa-box" data-lcs-answer="${r}" style="width:52px;height:46px"></span></span>`).join('')}</div>`, 'style="width:100%"'); };
/** one picture in three sizes, a box under each: 1 the smallest … 3 the biggest */
const sizes = (p, order) => () => card(`<div style="display:flex;gap:44px;justify-content:center;align-items:flex-end;width:100%">${order.map((r) => `<span style="display:flex;flex-direction:column;align-items:center;gap:7px">${pic(p, [0, 44, 82, 124][r])}<span class="fa-box" data-lcs-answer="${r}" style="width:72px;height:46px"></span></span>`).join('')}</div>`, 'style="width:100%"');
/** two things as they are drawn: which is the heavier one */
const heavy = (a, b, right) => choose([im(a[0], a[1], 92), im(b[0], b[1], 92)], right, { gap: 26, style: 'padding:10px 14px;border-radius:50%' });
const EEL = `<svg width="56" height="56" viewBox="0 0 100 100"><path d="M6 62 C18 40 34 42 46 54 C58 66 70 64 82 46 C86 40 95 42 94 51 C92 60 82 78 64 78 C44 78 38 62 28 62 C20 62 14 70 6 62 Z" fill="#5E6F52" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/><path d="M28 48 C40 42 50 58 62 58 C70 58 76 52 80 46 C72 44 66 52 60 50 C48 46 44 36 28 48 Z" fill="#7E8F6E" stroke="${INK}" stroke-width="2"/><circle cx="88" cy="48" r="2.6" fill="${INK}"/><path d="M84 57 Q90 58 93 54" fill="none" stroke="${INK}" stroke-width="2"/></svg>`;

// ------------------------------------------------------------------------------------------------- the words of the parts
const L_PIC = 'Lyssna och ringa in rätt bild.';
const PLACE = 'Lyssna på platsen jag säger. Ringa in bilden som visar den.';
const LOOK = 'Titta snabbt och ringa in hur många du ser.';
const TELL = 'Lyssna på räknehändelsen. Rita den i rutan. Skriv svaret.';
const SAMESOUND = 'Lyssna på ordet. Ringa in bilden som börjar med samma ljud.';
const CLAP = 'Klappa ordet. Ringa in rutan med en ring för varje klapp.';
const ROW = 'Räkna längs raden. Skriv talen som saknas i de tomma rutorna.';
const MORE1 = 'Räkna bilderna. Lyssna på lappen: vid ”1 till” ritar du en i den tomma rutan, vid ”1 färre” stryker du över en. Skriv hur många det är nu.';

const D = (n, p, options) => choose(options, options.indexOf(n), { fig: () => dice(n, (px) => pic(p, px), 40), gap: 12 });
const Dd = (n, p, options) => choose(options.map(dotCard), options.indexOf(n), { fig: () => dice(n, (px) => pic(p, px), 40), gap: 10, style: 'padding:3px' });
const countDots = (n, p, options, perRow = 3) => choose(options.map(dotCard), options.indexOf(n), { fig: () => K.many(p, n, 40, perRow), gap: 10, style: 'padding:3px' });
const clap = (p, word, n) => ask(word + '.', [1, 2, 3].map(rowDots), n - 1, { fig: pic(p, 60), style: 'padding:3px 6px;min-width:0' });
// (pad: on the placement page the 8px of another kit's rule would make the card taller than it was measured)
const LIKA = 'Vilken börjar likadant?';
const sound = (p, word, opts, right, q1 = 'Vilken bild börjar med samma ljud?') => ask(word + '. ' + q1, opts.map(([q, n]) => (q === 'EEL' ? { name: n, html: EEL } : im(q, n, 52))), right, { fig: pic(p, 60), pad: q1 === LIKA ? '4px' : '' });
const rhyme = (p, word, opts, right) => ask('Vad rimmar på ' + word + '?', opts.map(([q, n]) => im(q, n, 52)), right, { fig: pic(p, 60) });
const ends = (p, word, opts, right) => ask(word + '. Vilken bild slutar på samma ljud?', opts.map(([q, n]) => im(q, n, 52)), right, { fig: pic(p, 60) });
const shape = (q, names, right) => ask(q, names.map(([n, rot, c]) => ({ name: K.shape(n).name === 'disque' ? 'cirkel' : { carré: 'kvadrat', rectangle: 'rektangel', triangle: 'triangel' }[K.shape(n).name], html: K.shape(n, { rot, c, px: 62 }).html })), right);

const A = 'animals/', F = 'fruits/', U = 'sv-f-ma-', S = 'sv-f-sv-';
const P = {};
const POS = 'sv-f-ma-lage-storlek-monster', ANT = 'sv-f-ma-antal-0-10', JMF = 'sv-f-ma-fler-farre-lika';

// ================================================================================ unit checks, matematik
P[POS + '|K:position-words'] = { type: 'K-064', cols: 2, instr: PLACE,
  A: [place('Under lådan.', { på: [A + 'rabbit', 'kanin'], under: [A + 'elephant', 'elefant'], bredvid: [A + 'orangutan', 'orangutang'] }, 'under'), place('Bredvid lådan.', { på: [A + 'whale', 'val'], under: [A + 'antelope', 'antilop'], bredvid: [A + 'jaguar', 'jaguar'] }, 'bredvid')],
  B: [place('På lådan.', { på: [F + 'orange', 'apelsin'], under: [F + 'lemon', 'citron'], bredvid: [F + 'pear', 'päron'] }, 'på'), place('Bredvid lådan.', { på: [F + 'apple', 'äpple'], under: [F + 'strawberry', 'jordgubbe'], bredvid: [F + 'banana', 'banan'] }, 'bredvid')] };
P[POS + '|K:order-by-size'] = { type: 'K-033', cols: 1, instr: 'Rita en prick under den minsta bilden, två prickar under den mellersta och tre prickar under den största.', A: [sizes(A + 'duck', [3, 1, 2])], B: [sizes(F + 'pear', [2, 3, 1])] };
P[POS + '|K:heavy-light'] = { type: 'K-038', cols: 1, instr: 'Tänk på hur de är i verkligheten. Ringa in den som är tyngre.',
  A: [heavy([A + 'duck', 'anka'], [A + 'panda', 'panda'], 1)], B: [heavy([F + 'watermelon', 'vattenmelon'], [F + 'strawberry', 'jordgubbe'], 0)] };
P[POS + '|K:patterns'] = { type: 'K-046', cols: 1,
  A: [pattern([A + 'jaguar', A + 'penguin'], 'ABABABABA', 8, 'BA')], B: [pattern([F + 'strawberry', F + 'banana'], 'ABABAB', 5, 'AB')] };
P[ANT + '|K:subitize'] = { type: 'K-018', cols: 2, instr: LOOK, A: [D(5, A + 'owl', [4, 6, 5]), D(3, A + 'pig', [3, 5, 2])], B: [D(4, F + 'lemon', [5, 4, 3]), D(5, F + 'pear', [5, 3, 6])] };
P['sv-f-ma-former|K:shape-naming'] = { type: 'K-368', cols: 2, instr: 'Lyssna på formens namn. Ringa in rätt figur.',
  A: [shape('Ringa in triangeln.', [['carré', 10, 0], ['triangle', 25, 0], ['disque', 0, 0]], 1), shape('Ringa in rektangeln.', [['rectangle', -12, 1], ['triangle', 0, 1], ['carré', 0, 1]], 0)],
  B: [shape('Ringa in kvadraten.', [['rectangle', 0, 2], ['disque', 0, 2], ['carré', 20, 2]], 2), shape('Ringa in cirkeln.', [['triangle', -15, 3], ['disque', 0, 3], ['rectangle', 15, 3]], 1)] };
P['sv-f-ma-former|K:compose-shapes'] = { type: 'K-358', cols: 1, instr: 'Titta på figuren. Vilka två bitar är den lagd av? Ringa in bitarna.',
  A: [built('hus', [['kvadrat', 'cirkel'], ['kvadrat', 'triangel'], ['rektangel', 'triangel på högkant']], 1)], B: [built('pil', [['rektangel', 'triangel på högkant'], ['kvadrat', 'kvadrat'], ['kvadrat', 'triangel']], 0)] };
P['sv-f-ma-former|K:mirror-image'] = { type: 'K-063', cols: 1, instr: 'Titta på bilden vid spegeln. Ringa in spegelbilden.', A: [mirror(A + 'duck', 1)], B: [mirror(A + 'whale', 2)] };
P['sv-f-ma-talraden-20|K:count-forward-missing'] = { type: 'K-019', cols: 1, instr: ROW, A: [numbers(1, 1, [3, 6, 9]), numbers(11, 1, [12, 14, 18])], B: [numbers(1, 1, [2, 5, 8]), numbers(11, 1, [13, 16, 17])] };
P['sv-f-ma-talraden-20|K:before-after-back'] = { type: 'K-023', cols: 1, A: [numbers(10, -1, [9, 6, 3])], B: [numbers(10, -1, [8, 5, 2])] };
P['sv-f-ma-talraden-20|K:ordinal-position'] = { type: 'K-030', cols: 1, instr: L_PIC, A: [queue(A + 'penguin', 8, 5)], B: [queue(F + 'pear', 8, 6)] };
P[JMF + '|K:compare-groups#para-ihop-och-jamfor'] = { type: 'K-641', seeds: 12, pickA: ['→ top$', '→ same$'], pickB: ['→ bottom$', '→ same$'] };
P[JMF + '|K:conservation'] = { type: 'K-445', cols: 1, instr: 'Räkna varje rad och skriv hur många det är. Är det lika många i båda raderna? Ringa in bocken för ja och krysset för nej.',
  A: [same(A + 'turtle', 6, 6, 12, 26)], B: [same(F + 'kiwi', 7, 6, 8, 26)] };
P[ANT + '|K:count-out-n'] = { type: 'K-011', seeds: 12, instr: 'Lyssna på talet. Måla precis så många bilder.', pickA: ['→ 4:'], pickB: ['→ 5:'] };
P[JMF + '|K:one-more-one-less'] = { type: 'K-443', seeds: 24, level: 3, instr: MORE1, pickA: ['1 till.*→ (?:6|8)$', '1 färre.*→ (?:3|5)$'], pickB: ['1 färre.*→ (?:4|7)$', '1 till.*→ (?:3|9|10)$'] };
P[JMF + '|K:compare-groups#vilket-tal-ar-storst'] = { type: 'K-606', cols: 2, instr: 'Titta på de två talen i varje ruta. Ringa in det större talet.', A: [bigger(2, 12), bigger(8, 5)], B: [bigger(13, 3), bigger(6, 9)] };
P['sv-f-ma-monster-former|K:patterns#monster-med-bilder-och-figurer'] = { type: 'K-048', cols: 1,
  A: [pattern([A + 'seagull', A + 'fox', A + 'whale'], 'AABBAABBA', 8, 'BAC')], B: [pattern([F + 'raspberry', F + 'watermelon', F + 'pear'], 'AABBAAB', 6, 'ACB')] };
P['sv-f-ma-monster-former|K:patterns#vaxande-monster'] = { type: 'K-053', cols: 1, A: [grows(tri, [1, 2, 3], [3, 5, 4])], B: [grows(sq, [2, 3, 4], [5, 4, 6])] };
P['sv-f-ma-talen-11-20|K:teen-numbers#tio-och-nagra-till'] = { type: 'K-627', cols: 1, instr: 'Tiorutan är full. Räkna prickarna bredvid. Skriv hur många till det är och hur många det är tillsammans.', A: [tenAnd(6)], B: [tenAnd(5)] };
P['sv-f-ma-talen-11-20|K:count-on'] = { type: 'K-444', cols: 1, A: [onFrom(A + 'pig', 9, 3)], B: [onFrom(F + 'pear', 8, 3)] };
P['sv-f-ma-dela-upp-tal|K:number-bonds-k#hur-manga-gommer-sig'] = { type: 'K-635', seeds: 24, instr: 'Cirkeln visar hur många det är tillsammans. Några kan du se. Resten gömmer sig under bägaren. Skriv hur många som gömmer sig.', pickA: ['8 = ?\\+ → 6$'], pickB: ['8 = ?\\+ → 5$'] };
P['sv-f-ma-vardagsmatematik|2:solids-in-real-life#kroppar-omkring-oss'] = { type: 'K-644', cols: 1, instr: 'Titta på kroppen. Ringa in saken som har samma form.', A: [solidLike('cone', [1, 0, 2, 3], 0)], B: [solidLike('cube', [0, 3, 2, 1], 3)] };
P['sv-f-ma-lagga-till-ta-bort|1:word-problems#nagra-kommer-till'] = { type: 'K-642', cols: 1, instr: TELL, A: [tell(F + 'raspberry', 'Hugo plockar 3 hallon och sedan 2 till. Hur många hallon har han nu?', [3, '+', 2, 5])], B: [tell(F + 'raspberry', 'Maja plockar 2 hallon och sedan 3 till. Hur många hallon har hon nu?', [2, '+', 3, 5])] };
P['sv-f-ma-lagga-till-ta-bort|1:word-problems#nagra-gar-ivag'] = { type: 'K-642', cols: 1, instr: TELL, A: [tell(F + 'orange', 'Axel har 8 apelsiner. Han ger bort 2. Hur många har han kvar?', [8, '−', 2, 6])], B: [tell(F + 'apple', 'Nils har 9 äpplen. Han ger bort 4. Hur många har han kvar?', [9, '−', 4, 5])] };
P['sv-f-ma-lagga-till-ta-bort|1:word-problems#los-problemet-rita'] = { type: 'K-642', cols: 1, instr: TELL, A: [tell(F + 'apple', 'Det ligger 4 äpplen på bordet. Liam lägger dit 4 till. Hur många äpplen ligger där nu?', [4, '+', 4, 8])], B: [tell(F + 'pear', 'Det ligger 5 päron på bordet. Nils lägger dit 4 till. Hur många päron ligger där nu?', [5, '+', 4, 9])] };

// ================================================================================ unit checks, svenska och teknik
P[S + 'spraklekar|K:rhyme'] = { type: 'K-352', cols: 2, instr: L_PIC,
  A: [rhyme('clothing/hat', 'hatt', [[A + 'dog', 'hund'], [A + 'cat', 'katt'], ['vehicles/car', 'bil']], 1), rhyme('weather/sun', 'sol', [['furniture/chair', 'stol'], ['clothing/shoe', 'sko'], ['toys/ball', 'boll']], 0)],
  B: [rhyme('pets/mouse', 'mus', [['classroom/book', 'bok'], ['vehicles/boat', 'båt'], ['miscellaneous/house', 'hus']], 2), rhyme(A + 'reindeer', 'ren', [['body parts/hand', 'hand'], ['body parts/leg', 'ben'], ['furniture/bed', 'säng']], 1)] };
P[S + 'spraklekar|K:count-syllables'] = { type: 'K-233', cols: 2, instr: CLAP,
  A: [clap(F + 'banana', 'Banan', 2), clap(F + 'pineapple', 'Ananas', 3), clap(A + 'whale', 'Val', 1)], B: [clap(A + 'elephant', 'Elefant', 3), clap('flowers/rose', 'Ros', 1), clap(A + 'panda', 'Panda', 2)] };
P[S + 'spraklekar|K:beginning-sounds'] = { type: 'K-221', cols: 2, instr: SAMESOUND,
  A: [sound('weather/sun', 'Sol', [['classroom/book', 'bok'], [A + 'fish', 'fisk'], ['furniture/bed', 'säng']], 2), sound('space/moon', 'Måne', [['pets/mouse', 'mus'], ['vehicles/boat', 'båt'], ['around the house/key', 'nyckel']], 0)],
  B: [sound('vehicles/car', 'Bil', [['flowers/rose', 'ros'], ['toys/ball', 'boll'], ['miscellaneous/house', 'hus']], 1), sound('furniture/lamp', 'Lampa', [[A + 'fish', 'fisk'], ['farm animals/cow', 'ko'], ['zoo animals/lion', 'lejon']], 2)] };
P[S + 'spraklekar|K:sound-position'] = { type: 'K-226', cols: 2, instr: 'Lyssna på ordet. Ringa in bilden som slutar på samma ljud.',
  A: [ends('clothing/hat', 'Hatt', [['farm animals/cow', 'ko'], ['weather/sun', 'sol'], ['body parts/foot', 'fot']], 2), ends('vehicles/car', 'Bil', [['toys/ball', 'boll'], [A + 'dog', 'hund'], ['pets/mouse', 'mus']], 0)],
  B: [ends(A + 'dog', 'Hund', [[A + 'cat', 'katt'], ['At the Supermarket/bread', 'bröd'], ['weather/sun', 'sol']], 1), ends('miscellaneous/house', 'Hus', [['clothing/shoe', 'sko'], ['classroom/book', 'bok'], ['flowers/rose', 'ros']], 2)] };
P[S + 'ord-berattande|K:story-sequencing'] = { type: 'K-379', cols: 1, instr: 'Titta på vad som ändras i berättelsen. Rita en prick i rutan under det som händer först, två prickar under det som händer sedan, och så vidare till fyra. Den som vill skriver siffran.', A: [story('snowman', [3, 1, 4, 2])], B: [story('sandwich', [2, 4, 1, 3])] };
P[S + 'bokstaver|K:word-sentence-tracing'] = { type: 'K-289', seeds: 48, pickA: ['→ val$'], pickB: ['→ (?:räv|säl|får|mus|lo)$'] };
P[S + 'bokstaver|K:alphabet-order'] = { type: 'K-223', cols: 1, A: [letters('ghijkl', 'ij'), letters('lmnopq', 'mp')], B: [letters('klmnop', 'mn'), letters('rstuvw', 'tu')] };

const pin = (key, a, b, x = {}) => { P[key] = Object.assign({ seeds: 3, pickA: a, pickB: b }, x); };
pin(S + 'skapa-leka|K:film-storyboard', ['Båten seglar.*först', 'Solen går upp.*först'], ['Bollen rullar.*sist', 'Mellan två bilder flyttar man saken bara lite'], { type: 'K-085' });
pin('sv-f-tk-titta-och-klura|K:matrix-logic', ['luckan.*stor blå triangel', 'liten och blå'], ['Vilken bit är stor och röd', 'Biten är en blå cirkel'], { type: 'K-068' });

// ================================================================================ checks of the year
const Y = (id, unit, lesson) => 'year-k-' + id + '|' + unit + '|' + lesson;
P[Y('math-beginning', POS, 'K:position-words')] = { type: 'K-064', cols: 2, instr: PLACE,
  A: [place('Under lådan.', { på: [A + 'zebra', 'zebra'], under: [A + 'panda', 'panda'], bredvid: [A + 'cat', 'katt'] }, 'under'), place('På lådan.', { på: [A + 'antelope', 'antilop'], under: [A + 'pig', 'gris'], bredvid: [A + 'swan', 'svan'] }, 'på')],
  B: [place('På lådan.', { på: [F + 'banana', 'banan'], under: [F + 'apple', 'äpple'], bredvid: [F + 'lemon', 'citron'] }, 'på'), place('Under lådan.', { på: [F + 'pear', 'päron'], under: [F + 'strawberry', 'jordgubbe'], bredvid: [F + 'kiwi', 'kiwi'] }, 'under')] };
P[Y('math-middle', POS, 'K:position-words')] = { type: 'K-064', cols: 2, instr: PLACE,
  A: [place('På lådan.', { på: [A + 'sheep', 'får'], under: [A + 'horse', 'häst'], bredvid: [A + 'owl', 'uggla'] }, 'på'), place('Bredvid lådan.', { på: [A + 'duck', 'anka'], under: [A + 'fox', 'räv'], bredvid: [A + 'tiger', 'tiger'] }, 'bredvid')],
  B: [place('Bredvid lådan.', { på: [F + 'cherry', 'körsbär'], under: [F + 'orange', 'apelsin'], bredvid: [F + 'pineapple', 'ananas'] }, 'bredvid'), place('På lådan.', { på: [F + 'watermelon', 'vattenmelon'], under: [F + 'plum', 'plommon'], bredvid: [F + 'banana', 'banan'] }, 'på')] };
P[Y('math-end', POS, 'K:position-words')] = { type: 'K-064', cols: 2, instr: PLACE,
  A: [place('På lådan.', { på: [A + 'giraffe', 'giraff'], under: [A + 'turtle', 'sköldpadda'], bredvid: [A + 'dog', 'hund'] }, 'på'), place('Till vänster om lådan.', { bredvid: [A + 'wolf', 'varg'], höger: [A + 'koala', 'koala'], på: [A + 'camel', 'kamel'] }, 'bredvid')],
  B: [place('Under lådan.', { på: [F + 'plum', 'plommon'], under: [F + 'pineapple', 'ananas'], bredvid: [F + 'cherry', 'körsbär'] }, 'under'), place('Till höger om lådan.', { bredvid: [F + 'orange', 'apelsin'], höger: [F + 'pear', 'päron'], under: [F + 'lemon', 'citron'] }, 'höger')] };
P[Y('math-beginning', ANT, 'K:count-how-many')] = { type: 'K-006', cols: 2, instr: 'Räkna bilderna. Ringa in rutan med lika många prickar.', A: [countDots(5, A + 'horse', [4, 5, 6]), countDots(4, A + 'rabbit', [4, 3, 5])], B: [countDots(5, F + 'apple', [6, 4, 5]), countDots(3, F + 'banana', [2, 3, 4])] };
P[Y('math-beginning', ANT, 'K:count-out-n')] = { type: 'K-011', seeds: 12, instr: 'Lyssna på talet. Måla precis så många bilder.', pickA: ['→ 3:'], pickB: ['→ 2:'] };
P[Y('math-beginning', ANT, 'K:subitize')] = { type: 'K-018', cols: 2, instr: 'Titta snabbt. Ringa in rutan med lika många prickar.', A: [Dd(3, A + 'koala', [3, 5, 4]), Dd(2, A + 'fish', [1, 3, 2])], B: [Dd(2, F + 'cherry', [2, 4, 3]), Dd(4, F + 'orange', [3, 4, 5])] };
P[Y('math-middle', ANT, 'K:subitize')] = { type: 'K-018', cols: 2, instr: LOOK, A: [D(6, A + 'swan', [4, 6, 3]), D(4, A + 'sheep', [5, 2, 4])], B: [D(6, F + 'plum', [6, 2, 5]), D(4, F + 'kiwi', [2, 4, 3])] };
P[Y('math-middle', JMF, 'K:compare-groups#para-ihop-och-jamfor')] = { type: 'K-641', seeds: 24, pickA: ['→ top$', '→ same$'], pickB: ['→ bottom$', '→ same$'] };
P[Y('math-middle', JMF, 'K:one-more-one-less')] = { type: 'K-443', seeds: 48, level: 3, instr: MORE1, pickA: ['1 till.*→ 9$', '1 färre.*→ 2$'], pickB: ['1 färre.*→ 8$', '1 till.*→ 4$'] };
P[Y('math-end', 'sv-f-ma-talraden-20', 'K:count-forward-missing')] = { type: 'K-019', cols: 1, instr: ROW, A: [numbers(1, 1, [2, 4, 7]), numbers(11, 1, [13, 15, 19])], B: [numbers(1, 1, [3, 7, 9]), numbers(11, 1, [12, 16, 18])] };
P[Y('math-end', 'sv-f-ma-dela-upp-tal', 'K:take-away')] = { type: 'K-451', seeds: 48, pickA: ['10 − 3 = ?→ 7$', '9 − 1 = ?→ 8$'], pickB: ['10 − 1 = ?→ 9$', '8 − 3 = ?→ 5$'] };
P[Y('math-end', 'sv-f-ma-lagga-till-ta-bort', '1:word-problems#nagra-kommer-till')] = { type: 'K-642', cols: 1, instr: TELL, A: [tell(F + 'strawberry', 'Elias plockar 3 jordgubbar och sedan 4 till. Hur många jordgubbar har han nu?', [3, '+', 4, 7])], B: [tell(F + 'pear', 'Alma plockar 5 päron och sedan 2 till. Hur många päron har hon nu?', [5, '+', 2, 7])] };

P[Y('literacy-beginning', S + 'spraklekar', 'K:count-syllables')] = { type: 'K-233', cols: 2, instr: CLAP,
  A: [clap('furniture/couch', 'Soffa', 2), clap('vegetables/potato', 'Potatis', 3), clap('toys/boat', 'Båt', 1)], B: [clap('vegetables/tomato', 'Tomat', 2), clap('miscellaneous/house', 'Hus', 1), clap('forest creatures/squirrel', 'Ekorre', 3)] };
P[Y('literacy-beginning', S + 'spraklekar', 'K:beginning-sounds')] = { type: 'K-221', cols: 2, instr: SAMESOUND,
  A: [sound('toys/doll', 'Docka', [['weather/sun', 'sol'], ['around the house/door', 'dörr'], [A + 'cat', 'katt']], 1), sound('forest creatures/hedgehog', 'Igelkott', [['winter/ice', 'is'], ['classroom/book', 'bok'], [A + 'dog', 'hund']], 0), sound('body parts/leg', 'Ben', [[A + 'fish', 'fisk'], ['miscellaneous/house', 'hus'], ['toys/ball', 'boll']], 2)],
  B: [sound(A + 'donkey', 'Åsna', [['EEL', 'ål'], ['pets/mouse', 'mus'], ['vehicles/car', 'bil']], 0), sound('At the Supermarket/cheese', 'Ost', [['farm animals/cow', 'ko'], [A + 'cat', 'katt'], ['reptiles and Amphibians/cobra', 'orm']], 2), sound('accessories/ring', 'Ring', [['weather/sun', 'sol'], [A + 'fox', 'räv'], ['furniture/bed', 'säng']], 1)] };
pin(Y('literacy-end', S + 'hoglasning-boksamtal', 'K:story-who-where'), ['Kaninen', 'Björnen ville'], ['Igelkotten', 'Haren hittade'], { type: 'K-742' });
pin(S + 'hoglasning-boksamtal|K:story-who-where', ['Vad hade räven bakat', 'Hur var vädret'], ['Var var de', 'Ekorren skulle'], { type: 'K-742' });
pin('sv-f-no-mat-och-halsa|K:shared-meal', ['soppa med', 'vattnet ur'], ['Vi pratar lugnt', 'lämna disken på golvet'], { type: 'K-969' });
pin('sv-f-no-kroppen-och-vintern|K:healthy-food', ['Vad äter vi med', 'Man ska ta mer mat'], ['Gaffeln brukar', 'Vad lägger vi maten på'], { type: 'K-969' });

const NAT = 'sv-f-no-naturen-runt-oss', MAT = 'sv-f-no-mat-och-halsa';
pin(Y('science-beginning', NAT, 'K:living-nonliving'), ['inte lever.*sten', 'Fågeln lever'], ['Leksaksbilen lever', 'Vad växer och blir större'], { type: 'K-201' });
pin(Y('science-middle', NAT, 'K:fruit-vegetable'), ['grönsak.*morot', 'Päronet är en grönsak'], ['ska bort.*broccoli', 'visar en frukt.*→ .*päron'], { type: 'K-202' });
pin(Y('science-middle', MAT, 'K:shared-meal'), ['Vi skrapar', 'knuffas i kön'], ['Vi tar lagom', 'mjölk ur'], { type: 'K-969' });
pin(Y('social-end', 'sv-f-so-trygg-ute-och-hemma', 'K:road-safety#trafikljuset-rod-gul-gron'), ['du får gå', 'sitter den röda lampan'], ['bilarna ska stå stilla', 'lyser gult'], { type: 'K-373' });
pin(Y('social-end', 'sv-f-so-nara-och-langt-borta', 'K:sami-national-day'), ['Vilken färg finns inte', 'har egna språk'], ['flagga har en ring', 'Den blå delen'], { type: 'K-104' });
pin('sv-f-so-trygg-ute-och-hemma|K:road-safety#trafikljuset-rod-gul-gron', ['bilarna får köra', 'där det finns ett trafikljus'], ['Jag måste titta åt båda', 'du ska vänta'], { type: 'K-373' });
pin(Y('science-end', 'sv-f-no-sma-forskare', 'K:scientist-tools'), ['Vad visar vilken sak', 'Ett måttband'], ['Hur mycket vatten', 'En linjal visar'], { type: 'K-896' });

// ================================================================================ placement
// four true statements in one form: one that is not true instead
P['sv-f-so-trygg-ute-och-hemma|K:bullying-say-stop-help-tell'] = { type: 'K-808', seeds: 24, pickA: ['→ ställer sig bredvid$', 'har gjort fel'], pickB: ['hemligt', '→ berättar för en vuxen$'] };
P['placement-letters-sounds|' + S + 'spraklekar|K:beginning-sounds'] = { type: 'K-221', cols: 2, instr: 'Säg vad bilderna heter. Ringa in den som börjar med samma ljud.',
  A: [sound('miscellaneous/house', 'Hus', [['classroom/book', 'bok'], [A + 'dog', 'hund'], ['toys/ball', 'boll']], 1, LIKA), sound('around the house/key', 'Nyckel', [['weather/sun', 'sol'], [A + 'cat', 'katt'], ['body parts/nose', 'näsa']], 2, LIKA), sound('vehicles/train', 'Tåg', [['vegetables/tomato', 'tomat'], ['forest creatures/bear', 'björn'], ['clothing/shoe', 'sko']], 0, LIKA)],
  B: [sound('vegetables/cucumber', 'Gurka', [[A + 'pig', 'gris'], [A + 'fish', 'fisk'], ['miscellaneous/house', 'hus']], 0, LIKA), sound('pets/mouse', 'Mus', [['toys/ball', 'boll'], ['around the house/key', 'nyckel'], ['space/moon', 'måne']], 2, LIKA), sound('farm animals/cow', 'Ko', [['furniture/bed', 'säng'], [A + 'rabbit', 'kanin'], ['vehicles/boat', 'båt']], 1, LIKA)] };
P['placement-addition-subtraction-facts|sv-f-ma-sortera-dela-upp|K:combine-groups'] = { type: 'K-028', cols: 1, A: [together(A + 'cat', 3, 2, 3)], B: [together(F + 'apple', 2, 4, 3)] };
/* ---- nivåkollen multiplikationstabellerna: två stycken per tabell och form, ett lättare och ett svårare */
const ggr = ([a, b]) => K.calc(`${a} · ${b} = [${a * b}]`, { free: true, fs: 34 });
const tabell = (key, A, B) => { P['placement-multiplication-facts|' + key] = { cols: 2, instr: 'Räkna ut. Skriv svaret i rutan.', A: A.map(ggr), B: B.map(ggr) }; };
tabell('sv-2-ma-multiplikation|3:times-tables', [[5, 4], [2, 8]], [[5, 6], [2, 7]]);
tabell('sv-2-ma-multiplikation|3:times-tables#tians-tabell', [[10, 4], [6, 10]], [[10, 3], [7, 10]]);
tabell('sv-3-ma-multiplikationstabellerna|3:times-tables#treans-och-fyrans-tabell', [[3, 7], [4, 6]], [[3, 8], [4, 7]]);
tabell('sv-3-ma-multiplikationstabellerna|3:times-tables#sexans-tabell-ur-tabeller-du-kan', [[6, 4], [6, 7]], [[6, 3], [6, 8]]);
tabell('sv-3-ma-multiplikationstabellerna|3:times-tables#sjuans-attans-och-nians-tabell', [[7, 7], [9, 8]], [[8, 8], [9, 7]]);

module.exports = { P };
