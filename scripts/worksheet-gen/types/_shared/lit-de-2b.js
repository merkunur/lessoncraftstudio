/**
 * lit-de-2b.js — twenty-one German Klasse-2 Deutsch pages of Batch DE-2b (Daily Teaching System Stage F-3, 2026-12-07;
 * the lines of lcs-stage-d/stage-f/batch-de-2b/LINES.md). One mode each:
 *   G2-655 nachfragen       Nachfragen: talk scenes (too fast, too quiet, an unknown word, «da drüben») and four question
 *                           cards; the card number into each scene (1: four scenes, 2: six, 3: four and two own bubbles)
 *   G2-656 hoerauftrag      Hörauftrag: the task with ear and «?», pictures to circle while the teacher reads the Igel
 *                           text (teacher page); 2: a keyword; 3: three keywords and an own question; what helped me
 *   G2-657 rollen           Gesprächsrollen: role cards to cut out (1: two, 2/3: four) and the rule keeper's tally sheet;
 *                           3: a sentence about one's role
 *   G2-658 stimme           So klingt meine Stimme: sentences in bubbles; circle loud/quiet (1), and tempo and feeling where
 *                           the sentence decides it (2/3); 3: an own sentence and drawn signs
 *   G2-659 bitten           Höflich bitten: an order and a request per picture, faces to draw; 2: copy a request; 3: rewrite
 *                           three orders with the request blocks
 *   G2-660 sachtext         Ein Sachtext: the fox text with Überschrift, three Zwischenüberschriften and captioned pictures;
 *                           1: three questions to tick, 2: six with «where I search», 3: and a heading for the fourth part
 *   G2-661 plakat           Ein Tierplakat: a poster planner (title, picture, four keyword fields) and a checklist; 1: words
 *                           from a list, 2: own, 3: and «Wusstest du schon?»
 *   G2-662 stichwortkarten  Stichwortkarten: three cards to cut out, a talk checklist for the partner; 1: circle keywords,
 *                           2: own, 3: and a question card
 *   G2-663 buecherei        Bücherei-Rallye: the plan of a children's library with topic signs; 1: four sign tasks, 2: eight
 *                           tasks, 3: and the lending rules with two questions
 *   G2-664 buchsteckbrief   Buch-Steckbrief: a labelled sample cover and the fields of a book profile (levels add fields)
 *   G2-665 lesetagebuch     Mein Lesetagebuch: a page per reading session (1: picture and thumb, 2: one starter, 3: three)
 *   G2-666 maerchen         Märchen erkennen: a feature table against one (1) or two (2/3) tales printed on pages of their
 *                           own; the fairy-tale formulas to copy; 3: features of an own fairy-tale picture
 *   G2-667 nacherzaehlen    Ein Märchen nacherzählen: Rotkäppchen scenes to cut out and glue in order (1: four, 2/3: six),
 *                           a keyword each (2/3), the two most important parts in a sentence (3)
 *   G2-668 meinung          Meine Meinung: stars, a word store; 1: circle a word, 2: a weil sentence, 3: two and a
 *                           recommendation
 *   G2-669 erlebnis         Ein Erlebnis: the writing plan (Anfang, Mitte, Schluss), the word stores, the writing page
 *   G2-670 ueberarbeiten    Meinen Text verbessern: a child's draft (Dann, Dann, …, a missing word, no ending) and the
 *                           revising list; 1: replace the Dann, 2: the four questions, 3: and one's own text
 *   G2-671 rueckmeldung     Rückmeldung geben: two stars and a wish (1: smileys and one starter, 3: and a question)
 *   G2-672 einladung        Eine Einladung: the marked Laternenfest sample; 1: gaps from a note, 2: an own card, 3: and
 *                           comparing two invitations
 *   G2-673 brief            Einen Brief schreiben: the sample letter with its parts, the envelope; 1: name the parts and
 *                           write Anrede and Gruß, 2/3: the letter paper (2 with starters)
 *   G2-674 gedicht          Strophe, Vers und Reim: a spring poem in Paarreim (1: one stanza, 2/3: two), numbers, rhymes,
 *                           questions; 3: a third stanza from given rhyme words
 *   G2-675 auswendig        Ein Gedicht auswendig lernen: one poem three times (full, pictures, first words), the learning
 *                           stairs; 1: four lines, 2: eight, 3: two stanzas and the stress marks
 * Every closed item has ONE right answer stamped on the page (data-b2-key, never printed), or, where several pictures are
 * right (data-b2-multi), every option carries its own key; where answers sit is drawn by the seeded rng and gated over 400
 * seeds a level (qa/verify-f-de-2b.js). Pictures: colour library pictures only (the bank names each). German only;
 * themeless; PDF only. Built on the Batch K page kit and check (dk-kinder.js), the DE-2a kit CSS (lit-de-2a.js), the writing
 * rows of trace-path.js and the people of dk-social-k-art.js / sv-b-art.js; none of those files is edited.
 */
'use strict';
const TOK = require('../../primitives/_tokens.js');
const DK = require('./dk-kinder.js');
const L2 = require('./lit-de-2a.js');
const { writingRow } = require('../../primitives/trace-path.js');
const A = require('./lit-de-2b-art.js');
const SV = require('./sv-b-art.js');
const K = require('./dk-social-k-art.js');
const B = require('../../data/literacy/lit-de-2b.js');

const T = TOK.color, C = TOK.codeColors;
const W = 675;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const src = (p) => { const i = p.indexOf('/'); return require('../../image-cache/resolve.js').fileUri(p.slice(0, i), p.slice(i + 1)); };
const MODES = {};
const f1 = A.f1;

/* ================================================================ the kit */
const CSS = L2.CSS + `
.b2-wrap{font-family:'Nunito',sans-serif;font-weight:700;color:${T.ink};white-space:normal;overflow:hidden}
.b2-bubble{box-sizing:border-box;background:#FFFFFF;border:1.8px solid ${T.ink};border-radius:16px;position:relative}
.b2-num{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:50%;background:${T.teal};color:#FFFFFF;font-family:'Baloo 2',cursive;font-weight:800;font-size:17px;line-height:20px;flex-shrink:0}
.b2-box{box-sizing:border-box;border:2px solid ${T.ink};border-radius:6px;background:#FFFFFF;flex-shrink:0}
.b2-draw{box-sizing:border-box;border:2px dashed ${T.inkSoft};border-radius:10px;background:#FFFFFF;position:relative}
.b2-label{font-family:'Nunito',sans-serif;font-weight:800;font-size:15px;line-height:19px;color:${T.ink};white-space:nowrap}
.b2-q{font-family:'Nunito',sans-serif;font-weight:700;font-size:16px;line-height:21px;color:${T.ink}}
.b2-opt{box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;border:2px solid #E3D6BC;border-radius:10px;background:#FFFFFF;flex-shrink:0}
.b2-optw{font-family:'Nunito',sans-serif;font-weight:800;font-size:13px;line-height:15px;color:${T.ink};white-space:nowrap}
.b2-chipw{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;height:30px;padding:0 10px;border:2px solid ${T.teal};border-radius:999px;background:#FFFFFF;font-family:'Nunito',sans-serif;font-weight:800;font-size:15px;line-height:18px;color:${T.ink};white-space:nowrap;flex-shrink:0}
`;
const card = (inner, w, h, attrs = '', style = '', cls = 'l2-card') => `<div class="${cls}" data-dk-box${attrs ? ' ' + attrs : ''} style="width:${typeof w === 'number' ? w + 'px' : w};height:${typeof h === 'number' ? h + 'px' : h};${style}">${inner}</div>`;
const row = (inner, gap = 8, extra = '') => `<div class="l2-row" style="gap:${gap}px;${extra}">${inner}</div>`;
const col = (inner, gap = 6, extra = '') => `<div style="display:flex;flex-direction:column;gap:${gap}px;${extra}">${inner}</div>`;
const head = (s, attrs = '', style = '') => `<span class="l2-head" data-dk-box${attrs ? ' ' + attrs : ''}${style ? ` style="${style}"` : ''}>${esc(s)}</span>`;
const small = (s, attrs = '', style = '') => `<span class="l2-small" data-dk-box${attrs ? ' ' + attrs : ''}${style ? ` style="${style}"` : ''}>${esc(s)}</span>`;
const label = (s, attrs = '', style = '') => `<span class="b2-label" data-dk-box${attrs ? ' ' + attrs : ''}${style ? ` style="${style}"` : ''}>${esc(s)}</span>`;
/** a text that may wrap, in a box of fixed width (checked: it never overflows) */
const wrap = (s, w, size, lh, attrs = '', style = '') => `<div class="b2-wrap" data-dk-box data-b2-fit="1"${attrs ? ' ' + attrs : ''} style="width:${w}px;font-size:${size}px;line-height:${lh}px;${style}">${s}</div>`;
const art = (s, attrs = '') => `<div data-dk-box${attrs ? ' ' + attrs : ''} style="line-height:0;flex-shrink:0">${s}</div>`;
const pic = (p, px, attrs = '', style = '') => `<img class="ws-icon" src="${src(p)}" alt="" data-b2-pic="${esc(p)}" style="width:${px}px;height:${px}px;display:block;object-fit:contain;flex-shrink:0;${style}"${attrs ? ' ' + attrs : ''}>`;
const picBox = (p, px, attrs = '', style = '') => `<div data-dk-box style="line-height:0;flex-shrink:0">${pic(p, px, attrs, style)}</div>`;
const box = (w, h, attrs = '', style = '') => `<div class="b2-box" data-dk-box${attrs ? ' ' + attrs : ''} style="width:${w}px;height:${h}px;${style}"></div>`;
const drawBox = (w, h, lab = '', attrs = '', style = '') => `<div class="b2-draw" data-dk-box data-b2-draw="1"${attrs ? ' ' + attrs : ''} style="width:${typeof w === 'number' ? w + 'px' : w};${/flex:1/.test(style) ? 'align-self:stretch;min-' : ''}height:${typeof h === 'number' ? h + 'px' : h};${style}">${lab ? `<span class="l2-small" style="position:absolute;left:8px;top:5px;color:#8A8276">${esc(lab)}</span>` : ''}</div>`;
const num = (n, attrs = '') => `<span class="b2-num" data-dk-box${attrs ? ' ' + attrs : ''}>${esc(n)}</span>`;
/** a writing row (school ruling) of w x h */
const writeRow = (w, h = 48, attrs = '') => `<div data-dk-box data-dk-writerow="1"${attrs ? ' ' + attrs : ''} style="line-height:0;flex-shrink:0">${writingRow({ w: Math.round(w), h, glyphH: Math.round(h * 0.6), xHeight: true }).svg}</div>`;
/** n writing rows under each other */
const writeRows = (n, w, h = 48, gap = 4, attrs = '') => col(Array.from({ length: n }, () => writeRow(w, h, attrs)).join(''), gap);
/** a label then a writing row filling the rest of the width */
const fieldRow = (lab, w, h = 46, attrs = '', lw = null) => { const lwid = lw || Math.min(Math.round(lab.length * 8.4 + 14), w - 120); return `<div style="display:flex;align-items:flex-end;gap:8px;width:${w}px">${`<span class="b2-label" data-dk-box style="width:${lwid}px;padding-bottom:6px">${esc(lab)}</span>`}${writeRow(w - lwid - 8, h, attrs)}</div>`; };
const tick = (px = 24, attrs = '') => art(L2A.tickBox(px), attrs);
const L2A = require('./lit-de-2a-art.js');
/** the teacher's page: a page of its own after the child's page (the same PDF). parts: { label, text, read (the read-aloud
 *  text, 12 pt), small } */
function teacherPage(title, parts) {
  const body = parts.map((x) => (x.label ? `<div style="font-family:'Baloo 2',cursive;font-weight:700;font-size:17px;line-height:22px;color:${T.teal}" data-b2-teacherlabel="1">${esc(x.label)}</div>` : '') +
    `<div data-b2-teacher="1"${x.read ? ' data-b2-read="1"' : ''} style="font-family:'Nunito',sans-serif;font-weight:${x.read ? 600 : 700};font-size:${x.read ? 16 : x.small ? 15 : 16}px;line-height:${x.read ? 25 : x.small ? 21 : 23}px;color:${x.read ? T.ink : '#4E483F'}${x.pre ? ';white-space:pre-line' : ''}">${esc(x.text)}</div>`).join('');
  return { title: 'Für die Lehrkraft: ' + title, bodyHtml: `<div data-b2-teacherpage="1" style="display:flex;flex-direction:column;gap:9px;width:${W}px;padding-top:6px">${body}</div>` };
}
/** a page of its own for the child (a tale to read, the letter paper, the writing page) */
const childPage = (title, html, kind) => ({ title, bodyHtml: `<div data-b2-childpage="${kind}" style="display:flex;flex-direction:column;gap:10px;width:${W}px;padding-top:4px">${html}</div>` });
/** pick n of the pool, at random */
const take = (rng, pool, n) => rng.shuffle(pool.slice()).slice(0, n);
/** a shuffle that is never the identity (n > 1) */
function shuffledNot(rng, arr) { for (let t = 0; t < 50; t++) { const s = rng.shuffle(arr.slice()); if (s.some((x, i) => x !== arr[i])) return s; } return arr.slice().reverse(); }
/** a zone wrapper (the text dump reads zones in page order) */
const zone = (name, inner, style = '') => `<div data-b2-zone="${name}" style="width:${W}px;${style}">${inner}</div>`;

/* ================================================================ G2-655 Nachfragen */
const NACH_SIGN = { fast: () => A.repeatSign(40), quiet: () => A.speaker('laut', 40), word: () => A.wordAsk(40), show: () => A.pointHand(40) };
function nachBubble(kind, item, w, h, own) {
  const fs = own ? 15 : 16, lh = own ? 18 : 20;
  let inner;
  if (kind === 'fast') inner = item.map((l) => `<div style="font-family:'Nunito',sans-serif;font-weight:800;font-size:14px;line-height:16px;letter-spacing:-0.4px;white-space:nowrap">${esc(l)}</div>`).join('');
  else if (kind === 'quiet') inner = `<div style="font-family:'Nunito',sans-serif;font-weight:600;font-size:10px;line-height:13px;color:#B5AEA3">${esc(item)}</div>`;
  else if (kind === 'word') inner = `<div style="font-family:'Nunito',sans-serif;font-weight:700;font-size:${fs}px;line-height:${lh}px">${esc(item[0])}<span style="color:${T.coral};font-weight:900">${esc(item[1])}</span>${esc(item[2])}</div>`;
  else inner = `<div style="font-family:'Nunito',sans-serif;font-weight:700;font-size:${fs}px;line-height:${lh}px">${esc(item)}</div>`;
  return `<div class="b2-bubble" data-dk-box data-b2-fit="1" data-b2-trouble="${kind}" style="width:${w}px;height:${h}px;display:flex;flex-direction:column;justify-content:center;padding:3px 10px;overflow:hidden">${inner}</div>`;
}
MODES.nachfragen = (lv, rng) => {
  const X = B.NACH;
  const kinds = ['fast', 'quiet', 'word', 'show'];
  const order = rng.shuffle(kinds.slice());                       // card number = position in this order + 1
  const numOf = (k) => order.indexOf(k) + 1;
  // the scenes: 1 each kind once (4); 2 six (each kind once, two kinds twice); 3 four (each once) and two own bubbles
  let sceneKinds = kinds.slice();
  if (lv === 2) sceneKinds = kinds.concat(take(rng, kinds, 2));
  sceneKinds = rng.shuffle(sceneKinds);
  const used = {}; kinds.forEach((k) => { used[k] = rng.shuffle(X.scenes[k].slice()); }); used.who = rng.shuffle(X.who.map((w) => w[0]));
  const nextItem = (k) => used[k].shift();
  const cw = Math.floor((W - 3 * 8) / 4);
  const cardsHtml = order.map((k, i) => card(`<div style="display:flex;align-items:center;gap:6px">${num(i + 1)}${art(NACH_SIGN[k](), `data-b2-cardsign="${k}"`)}</div>${wrap(esc(X.cards[k]), cw - 16, 15, 19, `data-b2-card="${k}"`)}`, cw, 'auto', `data-b2-cardno="${i + 1}"`, 'display:flex;flex-direction:column;gap:4px;padding:6px 8px;min-height:96px', 'l2-card l2-cream')).join('');
  const meta = { scenes: [], cards: order.map((k) => X.cards[k]) };
  const rowsN = lv === 2 ? 3 : 2;
  const sw = Math.floor((W - 10) / 2);
  const scene = (k, idx, own) => {
    const item = nextItem(k);
    if (k === 'who') meta.who = item;
    meta.scenes.push(k + (own ? ':own' : ''));
    const pairW = own ? 190 : 210;
    const pair = A.talkPair(pairW, lv === 2 ? 92 : lv === 3 ? 100 : 108, idx, own);
    const bub = nachBubble(k, item, own ? 178 : 200, 64, own);
    const left = `<div style="display:flex;flex-direction:column;gap:0;width:${pairW}px;flex-shrink:0"><div style="padding-left:${Math.max(0, Math.round(pair.tailX - 40))}px;display:flex">${bub}</div>${art(pair.svg)}</div>`;
    const right = own
      ? `<div class="b2-bubble" data-dk-box data-b2-own="1" style="width:${sw - pairW - 26}px;height:118px;display:flex;flex-direction:column;justify-content:center;gap:2px;padding:4px 6px">${writeRow(sw - pairW - 40, 40)}${writeRow(sw - pairW - 40, 40)}</div>`
      : `<div style="display:flex;flex-direction:column;align-items:center;gap:4px;flex:1 1 auto">${small('Karte')}${box(48, 48, `data-b2-answerbox="1"`)}</div>`;
    return card(`${left}${right}`, sw, 'auto', own ? `data-b2-ownscene="${k}"` : `data-b2-item="s${idx}" data-b2-key="${numOf(k)}" data-b2-kind="${k}"`, 'display:flex;align-items:center;gap:8px;padding:6px 8px;flex:1 1 0;min-height:150px');
  };
  const scenes = sceneKinds.map((k, i) => scene(k, i, false));
  // Stufe 3: two own scenes — one of a card kind, one that no card covers (the talker says «sie» or «ihm»: who is meant?)
  if (lv === 3) rng.shuffle([take(rng, kinds, 1)[0], 'who']).forEach((k, i) => scenes.push(scene(k, 10 + i, true)));
  const grid = `<div style="display:grid;grid-template-columns:repeat(2,${sw}px);grid-auto-rows:minmax(150px,1fr);gap:8px 10px;flex:1 1 auto">${scenes.join('')}</div>`;
  const keyLine = zone('key', wrap(esc(X.key), W, 14, 18, 'data-b2-cuekey="1"', 'color:#5E574D'));
  const html = keyLine + zone('cards', `<div style="display:flex;gap:8px">${cardsHtml}</div>`) + zone('scenes', grid, 'display:flex;flex-direction:column;flex:1 1 auto');
  const extraPages = [teacherPage('Nachfragen, wenn ich etwas nicht verstehe', [
    { label: 'So arbeitet die Klasse', text: 'Zeigen Sie die vier Fragekarten groß an der Tafel und lesen Sie sie gemeinsam. Die Kinder schauen jede Szene an: Was versteht das zweite Kind nicht? Sie schreiben die Nummer der passenden Karte in das Kästchen. Danach ziehen Sie ein Namensstäbchen: Zwei Kinder spielen eine Szene vor, die Klasse sagt die passende Rückfrage. Üben Sie dabei auch: erst zuhören, dann nachfragen.' },
    { label: 'So sind die Szenen gemacht', text: 'Zu schnell: Die Wörter stehen ohne Lücke hintereinander. Zu leise: Der Satz ist ganz klein und blass gedruckt. Ein unbekanntes Wort: Das Wort ist farbig. Kein Ort: Das Kind sagt nur «da drüben» oder «irgendwo».', small: true },
    { label: 'Lösungen dieser Seite', text: sceneKinds.map((k, i) => `Szene ${i + 1}: Karte ${numOf(k)} (${X.cards[k]})`).join('\n'), pre: true, small: true },
  ].concat(lv === 3 ? [{ label: 'Stufe 3', text: 'In den zwei Szenen ohne Karte schreibt das Kind die Rückfrage selbst in die leere Sprechblase. In einer dieser Szenen passt keine Karte: Das Kind weiß nicht, wer gemeint ist («' + meta.who + '» – zum Beispiel: «' + X.who.find((w) => w[0] === meta.who)[1] + '»). Jede höfliche, passende Rückfrage ist richtig.', small: true }] : []))];
  return { html, meta, extraPages };
};

/* ================================================================ G2-656 Hörauftrag */
/** a pile of autumn leaves: the library leaf, turned and tinted */
function leafPile(px) {
  const L = [[0.25, 0.7, -30, 0], [0.5, 0.74, 20, 25], [0.75, 0.7, 60, -15], [0.32, 0.44, -70, 35], [0.62, 0.36, 10, -30], [0.7, 0.5, 95, 15], [0.45, 0.52, 140, 0]]
    .map(([cx, cy, rot, hue]) => { const s = px * 0.42, hb = s * (Math.abs(Math.cos(rot * Math.PI / 180)) + Math.abs(Math.sin(rot * Math.PI / 180))) / 2 + 1; const c = (v) => Math.max(hb, Math.min(px - hb, v * px)); return [(c(cx) - s / 2) / px, (c(cy) - s / 2) / px, rot, hue]; });
  const s = Math.round(px * 0.42);
  return `<div data-dk-box data-b2-pic="@leafpile" data-b2-leafpile="1" style="position:relative;width:${px}px;height:${px}px;flex-shrink:0;line-height:0">${L.map(([x, y, rot, hue]) => `<img class="ws-icon" src="${src('miscellaneous/leaf')}" alt="" data-b2-leaf="1" style="position:absolute;left:${Math.round(x * px)}px;top:${Math.round(y * px)}px;width:${s}px;height:${s}px;transform:rotate(${rot}deg);filter:hue-rotate(${hue}deg) saturate(1.1)">`).join('')}</div>`;
}
MODES.hoerauftrag = (lv, rng) => {
  const X = B.HOER;
  const px = lv === 1 ? 92 : lv === 2 ? 72 : 50;
  const nEat = 5, nRight = 3;
  const eat = rng.shuffle(take(rng, X.eatRight, nRight).map((x) => [...x, 1]).concat(take(rng, X.eatWrong, nEat - nRight).map((x) => [...x, 0])));
  const sleep = rng.shuffle(X.sleepRight.map((x) => [...x, 1]).concat(take(rng, X.sleepWrong, 2).map((x) => [...x, 0])));
  const opt = ([p, word, ok], i, grp) => `<div class="b2-opt" data-dk-box data-b2-opt="${esc(word)}" data-b2-right="${ok}" style="width:${Math.max(px + 14, 86)}px;padding:5px 4px">${p === '@leafpile' ? leafPile(px) : pic(p, px)}<span class="b2-optw">${esc(word)}</span></div>`;
  const qs2 = lv === 1 ? [] : lv === 2 ? take(rng, X.keyQ, 1) : take(rng, X.keyQ, 3);
  const ear = `<div style="display:flex;align-items:center;gap:6px">${picBox('body parts/ear', qs2.length ? 46 : 54)}${art(A.svg(qs2.length ? 28 : 34, qs2.length ? 50 : 60, A.txt(qs2.length ? 14 : 17, qs2.length ? 39 : 47, '?', qs2.length ? 30 : 36, T.coral)))}</div>`;
  const taskBox = qs2.length ? card(`${ear}<div style="display:flex;flex-direction:column;gap:2px;flex:1 1 auto">${head('Mein Hörauftrag')}<div style="display:flex;gap:16px;align-items:flex-start">` +
    `<div style="display:flex;flex-direction:column;gap:2px;width:210px;flex-shrink:0"><span class="l2-small" data-dk-box>1. Hören:</span>${X.questions.map((q, i) => `<span class="l2-big" data-dk-box data-b2-question="${i}" style="font-size:17px;line-height:21px;white-space:normal">${esc(q)}</span>`).join('')}</div>` +
    `<div style="display:flex;flex-direction:column;gap:2px;flex:1 1 auto;border-left:2px dashed #E3D6BC;padding-left:14px"><span class="l2-small" data-dk-box>2. Hören:</span>${qs2.map((q, i) => `<span class="b2-label" data-dk-box data-b2-question2="${i}" style="font-size:15px;line-height:19px;white-space:normal">${esc(q[0])}</span>`).join('')}</div></div></div>`, W, 'auto', 'data-b2-hoerauftrag="1"', 'display:flex;align-items:center;gap:12px;padding:6px 14px', 'l2-card l2-cream l2-lead') : card(`<div style="display:flex;align-items:center;gap:6px">${picBox('body parts/ear', 54)}${art(A.svg(34, 60, A.txt(17, 47, '?', 36, T.coral)))}</div><div style="display:flex;flex-direction:column;gap:2px">${head('Mein Hörauftrag')}${X.questions.map((q, i) => `<span class="l2-big" data-dk-box data-b2-question="${i}" style="font-size:20px">${esc(q)}</span>`).join('')}</div>`, W, 'auto', 'data-b2-hoerauftrag="1"', 'display:flex;align-items:center;gap:14px;padding:8px 14px', 'l2-card l2-cream l2-lead');
  const eatHtml = `<div class="l2-row" data-dk-box data-b2-item="eat" data-b2-multi="1" data-b2-key="${eat.map((x) => x[2]).join('')}" style="gap:8px;justify-content:space-between;width:${W - 28}px">${eat.map((x, i) => opt(x, i, 'eat')).join('')}</div>`;
  const sleepHtml = `<div class="l2-row" data-dk-box data-b2-item="sleep" data-b2-key="${sleep.findIndex((x) => x[2]) + 1}" style="gap:18px">${sleep.map((x, i) => opt(x, i, 'sleep')).join('')}</div>`;
  const first = card(`${head('1. Hören: Kreise ein, was du hörst.')}${label(X.questions[0])}${eatHtml}${label(X.questions[1])}${sleepHtml}`, W, 'auto', '', 'display:flex;flex-direction:column;gap:6px;padding:8px 12px;flex:1 1 auto;justify-content:space-around');
  const zones = [zone('task', taskBox), zone('first', first, 'display:flex;flex:1 1 auto')];
  const meta = { eat: eat.map((x) => x[1] + (x[2] ? '*' : '')), sleep: sleep.map((x) => x[1] + (x[2] ? '*' : '')) };
  if (lv >= 2) {
    const qs = qs2;
    meta.keywords = qs.map((q) => q[0]);
    const rowsHtml = qs.map((q, i) => `<div data-b2-item="k${i}" data-b2-key="${esc(q[1])}">${fieldRow(q[0], W - 28, 40, '', 300)}</div>`).join('') +
      (lv === 3 ? `<div data-b2-ownq="1" style="display:flex;flex-direction:column;gap:0">${label('Meine eigene Frage an den Text:')}${writeRow(W - 28, 40)}</div>` : '');
    zones.push(zone('second', card(`${head(lv === 2 ? '2. Hören: Schreibe ein Stichwort auf.' : '2. Hören: Schreibe Stichwörter auf.')}${rowsHtml}`, W, 'auto', '', 'display:flex;flex-direction:column;gap:3px;padding:6px 12px')));
  }
  const helps = [['eye', A.eyeSign(30)], ['task', A.svg(30, 30, `<rect x="5" y="3" width="20" height="25" rx="3" fill="#FFFFFF" stroke="${A.OUT}" stroke-width="2"/>` + A.txt(15, 23, '?', 20, T.coral))], ['twice', A.svg(30, 30, A.txt(15, 24, '2×', 20, T.teal))]];
  zones.push(zone('helped', card(`${head('Was hat mir beim Zuhören geholfen? Kreuze an.')}<div style="display:flex;justify-content:space-between;gap:8px">${X.helped.map((h, i) => `<div style="display:flex;align-items:center;gap:6px">${tick(24)}${art(helps[i][1])}${wrap(esc(h), 146, 14, 17)}</div>`).join('')}</div>`, W, 'auto', '', 'display:flex;flex-direction:column;gap:6px;padding:6px 12px', 'l2-card l2-cream')));
  const extraPages = [teacherPage('Mit einem Hörauftrag zuhören', [
    { label: 'So arbeitet die Klasse', text: 'Lesen Sie zuerst mit den Kindern den Hörauftrag oben auf dem Blatt. Lesen Sie dann den Text langsam und deutlich vor; die Kinder schauen Sie an. Beim ersten Hören kreisen die Kinder die passenden Bilder ein. Lesen Sie den Text ein zweites Mal vor.' + (lv >= 2 ? ' Beim zweiten Hören schreiben die Kinder Stichwörter auf.' : ' Beim zweiten Hören prüfen die Kinder ihre Kreise.') + ' Zum Schluss kreuzt jedes Kind an, was ihm geholfen hat.' },
    { label: 'Der Text zum Vorlesen (zweimal)', text: `${X.title}\n${X.text}`, read: true, pre: true },
    { label: 'Lösungen', text: `Der Igel frisst: ${eat.filter((x) => x[2]).map((x) => x[1]).join(', ')}. Er schläft im Winter im Laubhaufen.` + (meta.keywords ? '\n' + X.keyQ.filter((q) => meta.keywords.includes(q[0])).map((q) => `${q[0]} ${q[1]}`).join('\n') : ''), pre: true, small: true },
  ])];
  return { html: zones.join(''), meta, extraPages };
};

/* ================================================================ G2-657 Gesprächsrollen */
const ROLE_SIGN = { leitung: (px) => A.micSign(px), zeit: (px) => pic('classroom/clock', px), regel: (px) => A.clipSign(px), zuhoer: (px) => pic('body parts/ear', px) };
MODES.rollen = (lv, rng) => {
  const X = B.ROLLEN;
  const roles = lv === 1 ? X.roles.filter((r) => ['leitung', 'zeit', 'regel'].includes(r.id)) : X.roles;
  const big = lv === 1;
  const cw = Math.floor((W - 12) / 2), sp = big ? 76 : lv === 3 ? 44 : 54;
  const cardsHtml = roles.map((r) => `<div class="l2-cut" data-dk-box data-b2-role="${r.id}" style="width:${cw}px;padding:8px 10px;display:flex;gap:10px;align-items:center;flex:1 1 auto">` +
    `<div data-dk-box style="line-height:0;flex-shrink:0">${ROLE_SIGN[r.id](sp)}</div>` +
    `<div style="display:flex;flex-direction:column;gap:3px">${head(r.name, '', big ? 'font-size:21px;line-height:25px' : '')}${small(r.does)}${r.say.map((s) => `<div class="b2-bubble" data-dk-box style="padding:2px 10px;width:max-content;max-width:${cw - sp - 44}px"><span class="b2-label" style="font-size:${big ? 16 : 14}px;white-space:normal;line-height:${big ? 19 : 17}px">${esc(s)}</span></div>`).join('')}</div></div>`).join('');
  const cutZone = zone('roles', `<div style="display:flex;align-items:center;gap:6px;margin-bottom:4px">${art(L2A.scissors())}${small(lv === 1 ? 'Schneide die drei Rollenkarten aus.' : 'Schneide die vier Rollenkarten aus.')}</div><div style="display:grid;grid-template-columns:repeat(2,${cw}px);gap:10px 12px">${cardsHtml}</div>`);
  const sceneOf = (id, w, h) => id === 'melden' ? SV.talkScene('hand', w, h, 1) : id === 'ausreden' ? SV.talkScene('wait', w, h, 2) : A.topicScene(w, h, 4);
  const rh = lv === 3 ? 52 : 78;
  const rulesHtml = X.rules.map((r) => `<div data-b2-rule="${r.id}" style="display:flex;align-items:center;gap:10px;flex:1 1 0">${art(sceneOf(r.id, 120, rh))}<span class="l2-big" data-dk-box style="width:200px;font-size:18px;white-space:normal;line-height:22px">${esc(r.text)}</span><div class="b2-box" data-dk-box data-b2-tally="1" style="flex:1 1 auto;height:${rh - 8}px;position:relative"><span class="l2-small" style="position:absolute;left:6px;top:3px;color:#8A8276">Striche:</span></div></div>`).join('');
  const sheet = card(`${head('Beobachtungsbogen für den Regelwächter')}${small('Mach einen Strich, wenn ein Kind die Regel einhält.')}${rulesHtml}`, W, 'auto', 'data-b2-sheet="1"', 'display:flex;flex-direction:column;gap:6px;padding:8px 12px;flex:1 1 auto');
  const zones = [cutZone, zone('sheet', sheet, 'display:flex;flex:1 1 auto')];
  if (lv === 3) zones.push(zone('own', card(`${head('Nach der Runde')}${fieldRow('Meine Rolle:', W - 28, 40)}${fieldRow('In meiner Rolle ist mir gut gelungen:', W - 28, 42)}`, W, 'auto', '', 'display:flex;flex-direction:column;gap:4px;padding:6px 12px')));
  const extraPages = [teacherPage('Gesprächsrollen', [
    { label: 'So arbeitet die Klasse', text: (lv === 1 ? 'Bilden Sie Gesprächsrunden. Die Kinder schneiden die drei Rollenkarten aus. Drei Kinder übernehmen eine Rolle und lesen ihre Karte vor, die anderen sprechen mit. Stellen Sie den Klassen-Timer auf fünf Minuten. Die Gesprächsleitung ruft auf, der Zeitwächter schaut auf die Uhr, der Regelwächter macht auf dem Beobachtungsbogen Striche.' : 'Bilden Sie Gruppen mit vier Kindern. Die Kinder schneiden die vier Rollenkarten aus; jedes Kind bekommt eine Rolle und liest seine Karte vor. Stellen Sie den Klassen-Timer auf fünf Minuten. Die Gesprächsleitung ruft auf, der Zeitwächter schaut auf die Uhr, der Regelwächter macht auf dem Beobachtungsbogen Striche, der Zuhörprofi fasst am Ende zusammen.') + ' Danach tauschen die Kinder die Rollen.' },
    { label: 'Themen für die Runde', text: X.topics.join('\n'), pre: true, small: true },
    { label: 'Auswertung', text: 'Der Regelwächter zeigt seine Striche: Welche Regel hat gut geklappt? Welche üben wir noch? Es gibt kein richtig oder falsch auf diesem Blatt.', small: true },
  ])];
  return { html: zones.join(''), meta: { roles: roles.map((r) => r.name) }, extraPages };
};

/* ================================================================ G2-658 So klingt meine Stimme */
const VOICE_GROUPS = [['v', ['laut', 'leise']], ['t', ['langsam', 'schnell']], ['f', ['froh', 'traurig', 'angst']]];
function voiceOpt(id, px, right) {
  const sign = id === 'laut' || id === 'leise' ? art(A.speaker(id, px)) : picBox(B.STIMME_PICS[id], px);
  return `<div class="b2-opt" data-dk-box data-b2-opt="${id}" data-b2-right="${right ? 1 : 0}" style="width:${Math.max(px + 18, 70)}px;padding:4px 2px">${sign}<span class="b2-optw">${esc(B.STIMME_WORDS[id])}</span></div>`;
}
/** pick sentences so the answers of each group are balanced (no group always answered by its first sign) */
function pickVoice(lv, rng) {
  const S = B.STIMME;
  if (lv === 1) {
    const laut = S.filter((x) => x.v === 'laut'), leise = S.filter((x) => x.v === 'leise');
    const n = 6, a = rng.int(2, 4);
    return rng.shuffle(take(rng, laut, a).concat(take(rng, leise, n - a)));
  }
  const n = lv === 2 ? 5 : 4;
  for (let t = 0; t < 2000; t++) {
    const pick = take(rng, S, n);
    const ts = pick.filter((x) => x.t), fs = pick.filter((x) => x.f), vs = pick.filter((x) => x.v);
    if (ts.length < 1 || fs.length < 2 || vs.length < 2) continue;
    if (new Set(vs.map((x) => x.v)).size < 2) continue;
    if (new Set(fs.map((x) => x.f)).size < 2) continue;
    return pick;
  }
  throw new Error('stimme: no sentence set');
}
MODES.stimme = (lv, rng) => {
  const items = pickVoice(lv, rng);
  const px = lv === 1 ? 46 : 40;
  const meta = { sentences: items.map((x) => x.s) };
  const rowsHtml = items.map((it, i) => {
    const groups = VOICE_GROUPS.filter(([g]) => (lv === 1 ? g === 'v' : it[g]));
    const key = groups.map(([g]) => it[g]).join('|');
    const gHtml = groups.map(([g, ids]) => `<div data-b2-group="${g}" data-b2-gkey="${it[g]}" style="display:flex;gap:4px;padding:3px;border-radius:12px;background:${T.cream}">${ids.map((id) => voiceOpt(id, px, id === it[g])).join('')}</div>`).join('');
    return card(`<div class="b2-bubble" data-dk-box style="width:${lv === 1 ? 300 : 236}px;padding:6px 12px;flex-shrink:0">${wrap(esc(it.s), (lv === 1 ? 300 : 236) - 28, lv === 1 ? 21 : 18, lv === 1 ? 26 : 22)}</div><div style="display:flex;gap:8px;align-items:center;justify-content:flex-end;flex:1 1 auto">${gHtml}</div>`,
      W, 'auto', `data-b2-item="v${i}" data-b2-key="${key}" data-b2-voice="1"`, 'display:flex;align-items:center;gap:10px;padding:6px 10px;flex:1 1 0');
  }).join('');
  const zones = [zone('sentences', `<div style="display:flex;flex-direction:column;gap:7px;height:100%">${rowsHtml}</div>`, 'display:flex;flex-direction:column;flex:1 1 auto')];
  if (lv === 3) {
    zones.push(zone('own', card(`${head('Mein eigener Satz')}${writeRows(2, W - 28, 44, 2)}<div style="display:flex;gap:10px;justify-content:space-between">${['Lautstärke', 'Tempo', 'Gefühl'].map((g) => drawBox(Math.floor((W - 44) / 3), 70, g)).join('')}</div>`, W, 'auto', '', 'display:flex;flex-direction:column;gap:5px;padding:6px 12px')));
  }
  const extraPages = [teacherPage('So klingt meine Stimme', [
    { label: 'So arbeitet die Klasse', text: 'Sprechen Sie einen Satz vor: einmal laut, einmal leise, einmal schnell, einmal langsam. Die Kinder hören, wie sich die Wirkung ändert. Danach kreisen sie bei jedem Satz die passenden Zeichen ein, sprechen den Satz einem Partnerkind so vor und probieren ihn auch absichtlich falsch (zum Beispiel «Pst, das Baby schläft» ganz laut). Gefragt ist nur, was der Satz selbst verrät; wo eine Gruppe fehlt, kann man den Satz so oder so sprechen.' },
    { label: 'Lösungen dieser Seite', text: items.map((it) => `${it.s}  ${VOICE_GROUPS.filter(([g]) => (lv === 1 ? g === 'v' : it[g])).map(([g]) => B.STIMME_WORDS[it[g]]).join(', ')}`).join('\n'), pre: true, small: true },
  ])];
  return { html: zones.join(''), meta, extraPages };
};

/* ================================================================ G2-659 Höflich bitten */
MODES.bitten = (lv, rng) => {
  const n = lv === 3 ? 4 : 6;
  // every copy shows at least one polite request that is NOT a question («Gib mir bitte …») and one order that IS a question
  // («Machst du jetzt endlich …?!»), so the punctuation never decides which is polite (review 2026-12-07)
  const politeImp = (x) => !/\?\s*$/.test(x[3]) && !/\?/.test(x[3].split(/[.!]/)[0]);
  const rudeQ = (x) => /\?!$/.test(x[2]);
  let sits = take(rng, B.BITTEN, n);
  for (let t = 0; t < 60 && !(sits.some(politeImp) && sits.some(rudeQ)); t++) sits = take(rng, B.BITTEN, n);
  const sw = Math.floor((W - 10) / 2);
  const face = (attrs) => art(A.svg(34, 34, `<circle cx="17" cy="17" r="15" fill="#FFFFFF" stroke="${A.OUT}" stroke-width="2"/>`), attrs);
  const meta = { situations: [] };
  // where the polite request stands: exactly half the cards on top (the rest below), shuffled
  const tops = rng.shuffle(Array.from({ length: n }, (_, i) => i < n / 2));
  const cards = sits.map(([id, p, order, ask], i) => {
    const bitteTop = tops[i];
    const bubbles = (bitteTop ? [['bitte', ask], ['befehl', order]] : [['befehl', order], ['bitte', ask]]);
    meta.situations.push(id);
    const bw = sw - 64 - 34 - 34;
    return card(`${picBox(p, lv === 1 ? 64 : 56)}<div style="display:flex;flex-direction:column;gap:6px;flex:1 1 auto">${bubbles.map(([k, s], j) => `<div style="display:flex;align-items:center;gap:6px" data-b2-opt="${j ? 'unten' : 'oben'}" data-b2-right="${k === 'bitte' ? 1 : 0}" data-b2-says="${k}"><div class="b2-bubble" data-dk-box style="width:${bw}px;padding:3px 9px">${wrap(esc(s), bw - 22, 15, 19)}</div>${face('data-b2-face="1"')}</div>`).join('')}</div>`,
      sw, 'auto', `data-b2-item="b${i}" data-b2-key="${bitteTop ? 'oben' : 'unten'}"`, 'display:flex;align-items:center;gap:8px;padding:6px 8px;flex:1 1 0');
  });
  const grid = `<div style="display:grid;grid-template-columns:repeat(2,${sw}px);grid-auto-rows:minmax(110px,1fr);gap:8px 10px;flex:1 1 auto">${cards.join('')}</div>`;
  const zones = [zone('situations', grid, 'display:flex;flex-direction:column;flex:1 1 auto')];
  if (lv === 2) zones.push(zone('copy', card(`${head('Schreibe eine Bitte ab.')}${writeRow(W - 28, 48)}`, W, 'auto', '', 'display:flex;flex-direction:column;gap:4px;padding:6px 12px')));
  if (lv === 3) {
    const orders = take(rng, B.BITTEN_REWRITE, 3);
    meta.rewrite = orders;
    const blocks = `<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">${small('Bausteine:')}${B.BITTEN_BLOCKS.map((b) => `<span class="b2-chipw" data-dk-box data-b2-block="1">${esc(b)}</span>`).join('')}</div>`;
    zones.push(zone('rewrite', card(`${head('Mach aus dem Befehl eine höfliche Bitte.')}${blocks}${orders.map((o, i) => `<div data-b2-rewrite="${i}" style="display:flex;flex-direction:column;gap:0">${label(o)}${writeRow(W - 28, 44)}</div>`).join('')}`, W, 'auto', '', 'display:flex;flex-direction:column;gap:4px;padding:6px 12px')));
  }
  const extraPages = [teacherPage('Höflich bitten', [
    { label: 'So arbeitet die Klasse', text: 'Zwei Kinder lesen eine Situation vor: das eine den Befehl, das andere die Bitte. Die Klasse sagt, wie die Sätze wirken. Die Kinder malen neben die höfliche Bitte ein freundliches Gesicht und neben den Befehl ein ärgerliches Gesicht.' + (lv === 3 ? ' Unten schreiben sie Befehle mit den Bausteinen als höfliche Bitten auf.' : '') },
    { label: 'Lösungen dieser Seite', text: sits.map(([id, p, order, ask]) => `Bitte: ${ask}   Befehl: ${order}`).join('\n'), pre: true, small: true },
  ])];
  return { html: zones.join(''), meta, extraPages };
};

/* ================================================================ G2-660 Ein Sachtext: der Fuchs */
MODES.sachtext = (lv, rng) => {
  const X = B.FUCHS;
  const lw = 400, rw = W - lw - 12, LI = lw - 24, RI = rw - 24;
  const fs = lv === 1 ? 16 : 15, lh = lv === 1 ? 22 : 20;
  const marks = lv >= 2;
  const paraHtml = X.paras.map((ss, i) => `<div data-b2-para="${i}" style="display:flex;flex-direction:column;gap:1px"><div style="display:flex;align-items:center;gap:6px">${marks ? num(i + 1) : ''}<span class="l2-head" data-dk-box data-b2-subhead="${i}">${esc(X.heads[i])}</span></div>${wrap(esc(ss.join(' ')), LI, fs, lh, `data-b2-ptext="${i}"`)}</div>`).join('');
  const picsHtml = `<div style="display:flex;gap:10px">${X.pics.map((x) => `<div data-dk-box style="display:flex;flex-direction:column;align-items:center;gap:2px;width:${Math.floor((LI - 10) / 2)}px">${pic(x.p, lv === 3 ? 62 : 72)}${wrap(esc(x.cap), Math.floor((LI - 10) / 2), 13, 16, 'data-b2-caption="1"', 'text-align:center;font-style:italic;font-weight:600')}</div>`).join('')}</div>`;
  const p4 = lv === 3 ? `<div data-b2-para="3" style="display:flex;flex-direction:column;gap:1px">${fieldRow('Überschrift:', LI, 38)}${wrap(esc(X.para4.join(' ')), LI, fs, lh, 'data-b2-ptext="3"')}</div>` : '';
  const left = card(`<span class="l2-big" data-dk-box data-b2-title="1" style="font-size:24px;line-height:28px">${esc(X.title)}</span>${picsHtml}${paraHtml}${p4}`, lw, 'auto', 'data-b2-text="1"', 'display:flex;flex-direction:column;gap:6px;padding:8px 10px;justify-content:space-between');
  // the questions: 1 three (one per paragraph), 2/3 six (two per paragraph)
  const per = lv === 1 ? 1 : 2;
  const qs = rng.shuffle([0, 1, 2].flatMap((p) => take(rng, X.qs.filter((q) => q[1] === p), per)));
  const meta = { questions: qs.map((q) => q[0]) };
  const qHtml = qs.map((q, i) => {
    if (lv === 1) {
      const opts = rng.shuffle([[q[4] || q[2], 1], [q[3][0], 0], [q[3][1], 0]]);
      return `<div data-b2-item="q${i}" data-b2-key="${esc(q[4] || q[2])}" style="display:flex;flex-direction:column;gap:3px">${wrap(esc(q[0]), RI, 16, 20, '', 'font-weight:800')}${opts.map(([o, ok]) => `<div style="display:flex;align-items:center;gap:6px" data-b2-opt="${esc(o)}" data-b2-right="${ok}">${tick(22)}<span class="b2-label" data-dk-box style="white-space:normal;width:${RI - 30}px">${esc(o)}</span></div>`).join('')}</div>`;
    }
    return `<div data-b2-item="q${i}" data-b2-key="${q[1] + 1}" data-b2-answer="${esc(q[2])}" style="display:flex;flex-direction:column;gap:3px">${wrap(esc(q[0]), RI, 15, 19, '', 'font-weight:800')}<div style="display:flex;align-items:center;gap:6px">${small('Hier suche ich: Teil')}${box(34, 30, 'data-b2-partbox="1"')}</div></div>`;
  }).join('');
  const right = card(`${head(lv === 1 ? 'Kreuze an.' : 'Fragen')}${qHtml}`, rw, 'auto', '', 'display:flex;flex-direction:column;gap:8px;padding:8px 10px;justify-content:space-between');
  const html = zone('text', `<div style="display:flex;gap:12px;align-items:stretch;height:100%">${left}${right}</div>`, 'display:flex;flex-direction:column;flex:1 1 auto');
  const extraPages = [teacherPage('Ein Sachtext: Überschriften und Bilder helfen', [
    { label: 'So arbeitet die Klasse', text: 'Die Kinder schauen den Text zuerst nur an: die Überschrift, die Zwischenüberschriften, die Bilder und die Bildunterschriften. Worum geht es? Dann lesen sie jede Frage, überlegen, unter welcher Zwischenüberschrift die Antwort steht' + (lv >= 2 ? ', schreiben die Nummer des Teils in das Kästchen und unterstreichen die Antwort im Text.' : ', und kreuzen die Antwort an.') + (lv === 3 ? ' Der letzte Teil hat noch keine Überschrift: Die Kinder finden eine passende (zum Beispiel «So lebt er» oder «Tag und Nacht»).' : '') },
    { label: 'Lösungen dieser Seite', text: qs.map((q) => `${q[0]}  Teil ${q[1] + 1} (${X.heads[q[1]]}): ${q[2]}`).join('\n'), pre: true, small: true },
  ])];
  return { html, meta, extraPages };
};

/* ================================================================ G2-661 Tierplakat */
const FIELD_SIGN = { aussehen: (px) => A.eyeSign(px), futter: (px) => SV.plateSign(px), wohnort: (px) => A.houseSign(px), besonderes: (px) => A.starSign(px) };
MODES.plakat = (lv, rng) => {
  const animal = lv === 1 ? B.TIERE[rng.int(0, B.TIERE.length - 1)] : null;
  const meta = lv === 1 ? { animal: animal.name } : { tasks: ['Mein Tier', 'Überschrift'].concat(B.FIELDS.map((f) => f[1]), ['Bild', 'Beschriftung'], lv === 3 ? ['Wusstest du schon?'] : [], ['Plakat prüfen']) };
  const PIN = W - 28, fw = 196, mid = PIN - 2 * fw - 20;
  const field = (f) => { const [id, nm, q] = B.FIELDS.find((x) => x[0] === f); return `<div class="l2-card" data-dk-box data-b2-field="${id}" style="width:${fw}px;padding:5px 8px;display:flex;flex-direction:column;gap:2px;flex:1 1 0"><div style="display:flex;align-items:center;gap:6px">${art(FIELD_SIGN[id](30))}${head(nm)}</div>${small(q)}${writeRows(2, fw - 20, 40, 2)}</div>`; };
  const centre = `<div style="display:flex;flex-direction:column;gap:8px;width:${mid}px;align-items:stretch">${drawBox(mid, lv === 3 ? 150 : 214, 'Bild')}${fieldRow('Beschriftung:', mid, 38)}${lv === 3 ? `<div class="l2-card l2-cream" data-dk-box data-b2-wusstest="1" style="padding:4px 8px;display:flex;flex-direction:column;gap:0">${head('Wusstest du schon?')}${writeRow(mid - 20, 38)}</div>` : ''}</div>`;
  const poster = `<div data-dk-box data-b2-poster="1" style="box-sizing:border-box;width:${W}px;border:4px solid ${T.teal};border-radius:8px;padding:8px 10px;display:flex;flex-direction:column;gap:8px;background:#FFFDF8;flex:1 1 auto">` +
    `<div class="b2-draw" data-dk-box data-b2-titlefield="1" style="height:58px;display:flex;align-items:center;justify-content:center"><span class="l2-head" style="color:#8A8276;font-size:19px">Überschrift: groß und deutlich</span></div>` +
    `<div style="display:flex;gap:10px;flex:1 1 auto"><div style="display:flex;flex-direction:column;gap:8px">${field('aussehen')}${field('wohnort')}</div>${centre}<div style="display:flex;flex-direction:column;gap:8px">${field('futter')}${field('besonderes')}</div></div></div>`;
  const zones = [];
  if (lv === 1) {
    const words = rng.shuffle(B.FIELDS.flatMap(([f]) => (f === 'aussehen' ? [animal[f][0], take(rng, animal[f].slice(1), 1)[0]] : take(rng, animal[f], 2)).map((w) => [w, f])));
    meta.words = words.map((w) => w[0]);
    zones.push(zone('words', card(`${picBox(animal.pic, 70)}<div style="display:flex;flex-direction:column;gap:5px">${head('Wörter für dein Plakat: ' + animal.name)}<div style="display:flex;flex-wrap:wrap;gap:6px">${words.map(([w, f], i) => `<span class="b2-chipw" data-dk-box data-b2-item="w${i}" data-b2-key="${f}">${esc(w)}</span>`).join('')}</div></div>`, W, 'auto', '', 'display:flex;align-items:center;gap:12px;padding:6px 12px', 'l2-card l2-cream')));
  } else zones.push(zone('animal', card(`${fieldRow('Mein Tier:', 330, 40)}${small('Nimm deinen Tiersteckbrief zu Hilfe.')}`, W, 'auto', '', 'display:flex;align-items:center;gap:16px;padding:4px 12px')));
  zones.push(zone('poster', poster, 'display:flex;flex:1 1 auto'));
  const checks = [['Ist die Überschrift groß?', A.svg(36, 40, A.txt(13, 30, 'A', 24, T.coral) + A.txt(29, 30, 'a', 17, T.ink))], ['Kann man die Schrift von weitem lesen?', A.eyeSign(32)], ['Ist das Bild beschriftet?', A.svg(36, 30, `<rect x="2" y="2" width="24" height="18" rx="3" fill="#BFE0D9" stroke="${A.OUT}" stroke-width="1.6"/><path d="M28 24 L34 24" stroke="${A.OUT}" stroke-width="2"/><path d="M14 20 L30 24" stroke="${T.coral}" stroke-width="1.6"/>`)]];
  zones.push(zone('check', card(`${head('Prüfe dein Plakat. Kreuze an.')}<div style="display:flex;justify-content:space-between;gap:8px">${checks.map(([c, s]) => `<div style="display:flex;align-items:center;gap:6px">${tick(24)}${art(s)}${wrap(esc(c), 130, 14, 17)}</div>`).join('')}</div>`, W, 'auto', '', 'display:flex;flex-direction:column;gap:5px;padding:6px 12px', 'l2-card l2-cream')));
  const extraPages = [teacherPage('Ein Tierplakat gestalten', [
    { label: 'So arbeitet die Klasse', text: 'Die Kinder planen ihr Plakat zuerst im Kleinen auf diesem Blatt: oben die Überschrift, in der Mitte das Bild mit Beschriftung, rundherum kurze Stichwörter (keine ganzen Sätze). Mit der Checkliste prüfen sie den Plan und übertragen ihn dann auf ein großes Plakat. Das Plakat nutzen sie später beim Vorstellen.' + (lv === 1 ? ' Auf Stufe 1 schreiben sie die Wörter aus der Wortliste in das passende Feld.' : '') },
  ].concat(lv === 1 ? [{ label: 'Lösungen dieser Seite (' + animal.name + ')', text: B.FIELDS.map(([f, nm]) => `${nm}: ${animal[f].filter((w) => meta.words.includes(w)).join(', ')}`).join('\n'), pre: true, small: true }] : []))];
  return { html: zones.join(''), meta, extraPages };
};

/* ================================================================ G2-662 Stichwortkarten */
MODES.stichwortkarten = (lv, rng) => {
  const animal = lv === 1 ? B.TIERE[rng.int(0, B.TIERE.length - 1)] : null;
  const meta = lv === 1 ? { animal: animal.name, cards: [] } : { tasks: B.CARDS.map((c) => c[1]).concat(lv === 3 ? ['Meine Frage an euch'] : ['Mein Tier'], ['Vortrags-Checkliste']) };
  const cw = Math.floor((W - 12) / 2);
  const keys = [];
  const cardHtml = (f, title, i) => {
    let body;
    if (lv === 1) {
      // three words of this field, two of the other fields of the same animal
      const others = B.CARDS.map((c) => c[0]).filter((x) => x !== f).concat(['wohnort']);
      const wrong = take(rng, others.flatMap((o) => animal[o]), 2);
      const words = rng.shuffle(take(rng, animal[f], 3).map((w) => [w, 1]).concat(wrong.map((w) => [w, 0])));
      meta.cards.push(words.map((w) => w[0]).join(', '));
      keys.push(words.filter((w) => w[1]).map((w) => w[0]));
      body = `<div data-b2-item="c${i}" data-b2-multi="1" data-b2-key="${words.map((w) => w[1]).join('')}" style="display:flex;flex-wrap:wrap;gap:7px;padding-top:4px">${words.map(([w, ok]) => `<span class="b2-chipw" data-dk-box data-b2-opt="${esc(w)}" data-b2-right="${ok}">${esc(w)}</span>`).join('')}</div>`;
    } else body = writeRows(3, cw - 26, 38, 3);
    return `<div class="l2-cut" data-dk-box data-b2-kcard="${f}" style="width:${cw}px;padding:8px 10px;display:flex;flex-direction:column;gap:4px">` +
      `<div style="display:flex;align-items:center;gap:8px">${num(i + 1)}${art(FIELD_SIGN[f](30))}${head(title)}</div>${body}</div>`;
  };
  const cells = B.CARDS.map(([f, t], i) => cardHtml(f, t, i));
  cells.push(lv === 3
    ? `<div class="l2-cut" data-dk-box data-b2-kcard="frage" style="width:${cw}px;padding:8px 10px;display:flex;flex-direction:column;gap:4px"><div style="display:flex;align-items:center;gap:8px">${num(4)}${art(SV.askSign(30))}${head('Meine Frage an euch')}</div>${writeRows(3, cw - 26, 38, 3)}</div>`
    : `<div class="l2-card l2-cream" data-dk-box data-b2-myanimal="1" style="width:${cw}px;padding:8px 10px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px">${lv === 1 ? `${head('Mein Tier: ' + animal.name)}${pic(animal.pic, 96)}` : `${head('Mein Tier')}${drawBox(cw - 30, 100, '')}${writeRow(cw - 30, 38)}`}</div>`);
  const cut = zone('cards', `<div style="display:flex;align-items:center;gap:6px;margin-bottom:4px">${art(L2A.scissors())}${small('Schneide die Karten aus.')}</div><div style="display:grid;grid-template-columns:repeat(2,${cw}px);grid-auto-rows:1fr;gap:10px 12px;flex:1 1 auto">${cells.join('')}</div>`, 'display:flex;flex-direction:column;flex:1 1 auto');
  const crossPaper = A.svg(34, 34, `<rect x="7" y="3" width="20" height="27" rx="2" fill="#FFFFFF" stroke="${A.OUT}" stroke-width="1.8"/><path d="M11 10 L23 10 M11 16 L23 16 M11 22 L20 22" stroke="${T.inkSoft}" stroke-width="2"/><path d="M3 31 L31 3" stroke="${C.codeRed}" stroke-width="3.2" stroke-linecap="round"/>`);
  const checks = [['Du sprichst laut und deutlich.', A.speaker('laut', 34)], ['Du schaust die Zuhörer an.', A.eyeSign(34)], ['Du zeigst auf dein Plakat.', A.pointHand(34)], ['Du liest nicht ab.', crossPaper]];
  const list = card(`${head('Vortrags-Checkliste: Das Partnerkind kreuzt an.')}<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:6px 12px">${checks.map(([c, s]) => `<div style="display:flex;align-items:center;gap:8px">${tick(26)}${art(s)}<span class="b2-label" data-dk-box>${esc(c)}</span></div>`).join('')}</div>`, W, 'auto', 'data-b2-talkcheck="1"', 'display:flex;flex-direction:column;gap:6px;padding:8px 12px', 'l2-card l2-cream');
  const extraPages = [teacherPage('Mein Tier vorstellen: Stichwortkarten', [
    { label: 'So arbeitet die Klasse', text: (lv === 1 ? 'Die Kinder kreisen auf jeder Karte die passenden Wörter ein und schneiden die Karten aus.' : 'Die Kinder schreiben auf jede Karte nur Stichwörter, keine ganzen Sätze, und schneiden die Karten aus.') + ' Beim Vorstellen halten sie die Karten in der Hand, schauen nur kurz darauf und erzählen frei. Ein Partnerkind kreuzt währenddessen die Checkliste an. Stellen Sie den Klassen-Timer auf zwei Minuten pro Vortrag.' + (lv === 3 ? ' Mit der vierten Karte stellt das Kind am Ende eine Frage an die Zuhörer.' : '') },
  ].concat(lv === 1 ? [{ label: 'Lösungen dieser Seite (' + animal.name + ')', text: keys.map((k, i) => `Karte ${i + 1}: ${k.join(', ')}`).join('\n'), pre: true, small: true }] : []))];
  return { html: cut + zone('checklist', list), meta, extraPages };
};

/* ================================================================ G2-663 Bücherei-Rallye */
MODES.buecherei = (lv, rng) => {
  const X = B.BUECH;
  const pw = W, ph = lv === 1 ? 330 : 212;
  const spots = A.planSpots(pw, ph);
  const signs = rng.shuffle(X.signs.slice());                       // signs[k] stands on shelf k + 1
  const shelfOf = (id) => signs.findIndex((s) => s.id === id) + 1;
  const tiles = spots.map((s, k) => `<div data-dk-box data-b2-shelf="${k + 1}" data-b2-sign="${signs[k].id}" style="position:absolute;left:${Math.round(s.x)}px;top:${Math.round(s.y + s.h * 0.55 - 36)}px;width:${Math.round(s.w)}px;height:34px;display:flex;align-items:center;gap:5px;padding:0 4px;box-sizing:border-box;background:#FFFFFF;border:1.6px solid ${T.ink};border-radius:8px">${num(k + 1)}<div data-dk-box style="line-height:0;flex-shrink:0">${A.topicSign(signs[k].id, 26)}</div><span class="b2-label" data-dk-box style="${signs[k].label.length > 12 ? 'font-size:13px;line-height:14px;white-space:normal' : 'font-size:14px'}">${esc(signs[k].label)}</span></div>`).join('');
  const marks = [['Eingang', pw * 0.065, ph - 24], ['Ausleihe', pw * 0.73, ph * 0.8 + 6], ['Leseecke', pw * 0.42, ph * 0.66]].map(([t, x, y]) => `<span class="l2-small" data-dk-box style="position:absolute;left:${Math.round(x)}px;top:${Math.round(y)}px;background:#FFFFFF;padding:0 3px;border-radius:4px">${t}</span>`).join('');
  const plan = `<div data-dk-box data-b2-plan="1" style="position:relative;width:${pw}px;height:${ph}px;flex-shrink:0"><div style="position:absolute;left:0;top:0;line-height:0">${A.planRoom(pw, ph)}</div>${tiles}${marks}</div>`;
  // the find tasks: every task leads to a different shelf
  const nFind = lv === 2 ? 8 : 4;
  const byShelf = {}; X.find.forEach((f) => { (byShelf[f[1]] = byShelf[f[1]] || []).push(f); });
  const ids = Object.keys(byShelf);
  const shelvesAsked = nFind <= ids.length ? take(rng, ids, nFind) : ids.concat(take(rng, ids, nFind - ids.length));
  const pools = {}; ids.forEach((id) => { pools[id] = rng.shuffle(byShelf[id].slice()); });
  const finds = rng.shuffle(shelvesAsked.map((id) => pools[id].shift()));
  const meta = { shelves: signs.map((s) => s.label), tasks: finds.map((f) => f[0]) };
  const tw = Math.floor((W - 28 - 10) / 2);
  const fs = lv === 1 ? 17 : lv === 2 ? 14 : 15;
  const findHtml = finds.map((f, i) => `<div class="l2-card" data-dk-box data-b2-item="f${i}" data-b2-key="${shelfOf(f[1])}" style="width:${tw}px;display:flex;align-items:center;gap:8px;padding:${lv === 2 ? 3 : 5}px 8px;box-sizing:border-box${lv === 1 ? ';min-height:120px' : ''}">${wrap(esc(f[0]), tw - 84, fs, fs + (lv === 2 ? 3 : 4))}<div style="display:flex;flex-direction:column;align-items:center;gap:1px;margin-left:auto">${small('Regal')}${box(lv === 1 ? 44 : 38, lv === 1 ? 40 : lv === 2 ? 30 : 32)}</div></div>`).join('');
  const zones = [zone('plan', plan), zone('find', card(`${head('Suche das Regal. Schreibe die Nummer in das Kästchen.')}<div style="display:flex;flex-wrap:wrap;align-content:space-around;gap:${lv === 2 ? 6 : 8}px 10px;flex:1 1 auto">${findHtml}</div>`, W, 'auto', '', `display:flex;flex-direction:column;gap:6px;padding:6px 10px${lv === 1 ? ';flex:1 1 auto' : ''}`, 'l2-card l2-cream'), lv === 1 ? 'display:flex;flex-direction:column;flex:1 1 auto' : '')];
  if (lv >= 2) zones.push(zone('write', card(`${head('In der Bücherei: Schreibe auf.')}${X.write.slice(0, lv === 3 ? 2 : 3).map((t, i) => `<div data-b2-write="${i}" style="display:flex;flex-direction:column;gap:0">${label(t)}${writeRow(W - 28, lv === 3 ? 34 : 36)}</div>`).join('')}`, W, 'auto', '', 'display:flex;flex-direction:column;gap:3px;padding:6px 12px')));
  if (lv === 3) {
    const n = X.ruleNumbers.n[rng.int(0, X.ruleNumbers.n.length - 1)], w = X.ruleNumbers.w[rng.int(0, X.ruleNumbers.w.length - 1)];
    meta.rules = [n, w];
    const rules = X.rules(n, w);
    zones.push(zone('rules', card(`<div style="display:flex;flex-direction:column;gap:1px;width:390px">${head('Die Regeln der Bücherei')}${rules.map((r) => `<span class="b2-label" data-dk-box style="font-weight:700;font-size:14px;line-height:18px">${esc('• ' + r)}</span>`).join('')}</div>` +
      `<div style="display:flex;flex-direction:column;gap:8px;flex:1 1 auto">${[['Wie viele Bücher darfst du ausleihen?', n], ['Wie viele Wochen darfst du ein Buch behalten?', w]].map(([q, k], i) => `<div data-b2-item="r${i}" data-b2-key="${k}" style="display:flex;align-items:center;gap:8px">${wrap(esc(q), 170, 14, 18)}${box(40, 36)}</div>`).join('')}</div>`, W, 'auto', 'data-b2-rules="1"', 'display:flex;gap:12px;padding:6px 12px')));
  }
  const extraPages = [teacherPage('Wir besuchen die Bücherei', [
    { label: 'So arbeitet die Klasse', text: 'Der Plan zeigt eine Kinderbücherei. In der Bücherei stehen die Bücher nach Themen sortiert; ein Schild am Regal zeigt das Thema. Die Kinder üben mit dem Plan, bevor die Klasse die echte Bücherei besucht: Sie lesen die Aufgabe, suchen das passende Schild und schreiben die Regalnummer ins Kästchen.' + (lv >= 2 ? ' Die Aufgaben unter «In der Bücherei» lösen die Kinder beim Besuch in der echten Bücherei.' : '') + (lv === 3 ? ' Die Regeln dieser Seite sind ein Beispiel; sprechen Sie danach über die Regeln Ihrer Bücherei.' : '') },
    { label: 'Lösungen dieser Seite', text: finds.map((f) => `${f[0]}  Regal ${shelfOf(f[1])}`).join('\n') + (lv === 3 ? `\nBücher: ${meta.rules[0]}   Wochen: ${meta.rules[1]}` : ''), pre: true, small: true },
  ])];
  return { html: zones.join(''), meta, extraPages };
};

/* ================================================================ G2-664 Buch-Steckbrief */
MODES.buchsteckbrief = (lv, rng) => {
  const cv = B.COVERS[rng.int(0, B.COVERS.length - 1)];
  const ch = lv === 1 ? 286 : 250, cw = Math.round(ch * 0.74);
  const cx = 14, cy = 4;
  // the cover: the author's name at the top, the title, the picture, the illustrator, the publisher at the bottom
  const yA = cy + 12, yT = cy + 34, yP = cy + Math.round(ch * 0.4), yI = cy + ch - 56, yV = cy + ch - 26;
  const picPx = Math.round(ch * 0.36);
  const cover = `<div data-b2-cover="1" style="position:absolute;left:${cx}px;top:${cy}px;width:${cw}px;height:${ch}px;box-sizing:border-box;background:${cv.color};border:2.5px solid ${T.ink};border-radius:6px 10px 10px 6px;box-shadow:inset 9px 0 0 rgba(0,0,0,0.18)"></div>` +
    `<span data-dk-box data-b2-cv="autorin" style="position:absolute;left:${cx + 14}px;top:${yA - cy + cy}px;width:${cw - 22}px;text-align:center;font-family:'Nunito',sans-serif;font-weight:800;font-size:14px;line-height:18px;color:#FFFFFF">${esc(cv.autorin)}</span>` +
    `<span data-dk-box data-b2-cv="titel" style="position:absolute;left:${cx + 14}px;top:${yT}px;width:${cw - 22}px;text-align:center;font-family:'Baloo 2',cursive;font-weight:800;font-size:19px;line-height:21px;color:#FFFFFF">${esc(cv.title)}</span>` +
    `<div data-dk-box style="position:absolute;left:${cx + Math.round((cw - picPx) / 2) + 4}px;top:${yP}px;width:${picPx}px;height:${picPx}px;background:#FFFFFF;border-radius:50%;line-height:0">${pic(cv.pic, picPx, '', 'border-radius:50%')}</div>` +
    `<span data-dk-box data-b2-cv="illu" style="position:absolute;left:${cx + 14}px;top:${yI}px;width:${cw - 22}px;text-align:center;font-family:'Nunito',sans-serif;font-weight:700;font-size:12px;line-height:15px;color:#FFFFFF">Mit Bildern von ${esc(cv.illu)}</span>` +
    `<span data-dk-box data-b2-cv="verlag" style="position:absolute;left:${cx + 14}px;top:${yV}px;width:${cw - 22}px;text-align:center;font-family:'Nunito',sans-serif;font-weight:800;font-size:12px;line-height:15px;color:${T.ink};background:#FFFFFF;border-radius:8px">${esc(cv.verlag)}</span>`;
  // the labels at the right, each with an arrow to its place on the cover
  const lx = cx + cw + 110, lw = W - lx - 6;
  const labs = [['autorin', 'Autorin', 'Sie hat die Geschichte geschrieben.', yA + 8], ['titel', 'Titel', 'So heißt das Buch.', yT + 10], ['illu', cv.illuF ? 'Illustratorin' : 'Illustrator', cv.illuF ? 'Sie hat die Bilder gemalt.' : 'Er hat die Bilder gemalt.', yI + 7], ['verlag', 'Verlag', 'Er druckt das Buch und verkauft es.', yV + 7]];
  const ly = [cy + 6, cy + 6 + Math.round(ch * 0.25), cy + 6 + Math.round(ch * 0.5), cy + 6 + Math.round(ch * 0.75)];
  const labsHtml = labs.map(([id, t, d], i) => `<div data-dk-box data-b2-label="${id}" style="position:absolute;left:${lx}px;top:${ly[i]}px;width:${lw}px;display:flex;flex-direction:column;gap:0"><span class="l2-head" style="font-size:18px;line-height:22px">${t}</span><span class="l2-small">${d}</span></div>`).join('');
  const arrows = labs.map(([id, t, d, ty], i) => A.arrow(lx - 6, ly[i] + 11, cx + cw - 8, ty)).join('');
  const sh = ch + 10;
  const sample = `<div data-dk-box data-b2-sample="1" style="position:relative;width:${W}px;height:${sh}px;flex-shrink:0">${cover}<div style="position:absolute;left:0;top:0;line-height:0">${A.svg(W, sh, arrows)}</div>${labsHtml}<span class="l2-small" data-dk-box style="position:absolute;left:${cx + cw + 8}px;top:${cy + ch - 18}px;color:#8A8276">(Muster)</span></div>`;
  const fw = W - 28;
  const fields = [fieldRow('Titel:', fw, 42), fieldRow('Autorin oder Autor:', fw, 42), fieldRow('Illustratorin oder Illustrator:', fw, 42)];
  const half = Math.floor((fw - 10) / 2);
  const figur = lv === 2 ? `${fieldRow('So heißt die Hauptfigur:', fw, 42)}${fieldRow('Hier spielt die Geschichte:', fw, 42)}<div style="display:flex;gap:10px">${drawBox(half, 136, 'Die Hauptfigur')}${drawBox(half, 136, 'Mein Lieblingsbild')}</div>` : `<div style="display:flex;gap:10px;align-items:stretch">${drawBox(lv === 1 ? 260 : 200, lv === 1 ? 170 : 130, 'Die Hauptfigur')}<div style="display:flex;flex-direction:column;justify-content:flex-end;gap:4px;flex:1 1 auto">${label('So heißt die Hauptfigur:')}${writeRow(fw - (lv === 1 ? 270 : 210), 44)}${lv >= 2 ? label('Hier spielt die Geschichte:') + writeRow(fw - 210, 44) : ''}</div></div>`;
  let more = '';
  if (lv === 3) more += `<div style="display:flex;gap:10px;align-items:stretch">${drawBox(200, 104, 'Mein Lieblingsbild')}${lv === 3 ? `<div style="display:flex;flex-direction:column;gap:2px;flex:1 1 auto">${label('Darum geht es:')}${writeRow(fw - 210, 42)}${writeRow(fw - 210, 42)}</div>` : ''}</div>`;
  const form = card(`${head('Mein Buch-Steckbrief')}${fields.join('')}${figur}${more}`, W, 'auto', 'data-b2-form="1"', 'display:flex;flex-direction:column;gap:5px;padding:6px 12px;flex:1 1 auto;justify-content:space-between');
  const extraPages = [teacherPage('Bücher aus der Klassenbücherei', [
    { label: 'So arbeitet die Klasse', text: 'Schauen Sie mit den Kindern das Muster-Cover an: Wo steht der Titel? Wer hat die Geschichte geschrieben, wer hat die Bilder gemalt? Danach holt sich jedes Kind ein Buch aus der Klassenbücherei und füllt damit den Steckbrief aus. Die Steckbriefe können an der Leseecke hängen, damit andere Kinder ein Buch finden.' },
    { label: 'Zum Muster', text: `Das Buch «${cv.title}» gibt es nicht; es zeigt nur, wo auf einem Buch was steht. Auf echten Büchern steht der Name der Autorin oder des Autors manchmal auch unter dem Titel.`, small: true },
  ])];
  return { html: zone('sample', sample) + zone('form', form, 'display:flex;flex:1 1 auto'), meta: { cover: cv.title }, extraPages };
};

/* ================================================================ G2-665 Mein Lesetagebuch */
MODES.lesetagebuch = (lv) => {
  const fw = W - 28;
  const top = card(`<div style="display:flex;gap:12px">${fieldRow('Datum:', 250, 42)}${fieldRow('Seiten von', 200, 42, '', 86)}${fieldRow('bis', 160, 42, '', 30)}</div>${fieldRow('Buchtitel:', fw, 44)}`, W, 'auto', '', 'display:flex;flex-direction:column;gap:4px;padding:6px 12px', 'l2-card l2-cream');
  const thumbs = card(`${head('So hat mir das Lesen heute gefallen. Male den passenden Daumen an.')}<div style="display:flex;justify-content:space-around">${['hoch', 'mittel', 'runter'].map((d) => art(A.thumb(d, lv === 1 ? 70 : 56), `data-b2-thumb="${d}"`)).join('')}</div>`, W, 'auto', '', 'display:flex;flex-direction:column;gap:4px;padding:6px 12px');
  const starters = lv === 1 ? [] : lv === 2 ? ['Das ist passiert:'] : ['Das ist passiert:', 'Am besten gefällt mir', 'Ich frage mich,'];
  const pic = drawBox(W, lv === 1 ? 330 : lv === 2 ? 230 : 160, 'Das habe ich heute gelesen. Male ein Bild.', 'data-b2-picture="1"', 'flex:1 1 auto');
  const write = starters.length ? card(starters.map((s, i) => `<div data-b2-starter="${i}" style="display:flex;flex-direction:column;gap:0">${label(s + ' …')}${writeRow(fw, 42)}${writeRow(fw, 42)}</div>`).join(''), W, 'auto', '', 'display:flex;flex-direction:column;gap:3px;padding:6px 12px') : '';
  const extraPages = [teacherPage('Mein Lesetagebuch', [
    { label: 'So arbeitet die Klasse', text: 'Drucken Sie die Seite vier- bis fünfmal für jedes Kind aus und heften Sie die Seiten zu einem Lesetagebuch zusammen. Nach jeder Lesezeit füllt das Kind eine Seite aus: Datum, Titel und die Seiten, die es gelesen hat; dann malt es einen Daumen an' + (lv === 1 ? ' und malt ein Bild zum Gelesenen.' : lv === 2 ? ', malt ein Bild und schreibt einen Satz dazu.' : ', malt ein kleines Bild und schreibt drei Sätze.') + ' In der Lesekonferenz stellen sich die Kinder ihre Seiten gegenseitig vor.' },
    { label: 'Hinweis', text: 'Alle Seiten dieser Stufe sind gleich; so wird das Lesetagebuch zu einem Heft.', small: true },
  ])];
  return { html: zone('top', top) + zone('thumbs', thumbs) + zone('write', write) + zone('picture', pic, 'display:flex;flex:1 1 auto'), meta: { level: lv, tasks: ['Datum', 'Buchtitel', 'Seiten', 'Daumen', 'Bild'].concat(starters) }, extraPages };
};

/* ================================================================ G2-666 Märchen erkennen */
// the teacher's note on the number of each tale (Grimm: the grandmother under three oaks; three days in the forest)
const TALE_NOTE = {
  rotkaeppchen: 'Bei Rotkäppchen steht die Zahl 3 im Text («unter drei großen Eichen»).',
  haensel: 'Bei Hänsel und Gretel steht die Zahl 3 im Text («Drei Tage lang …»).',
  bremen: 'Bei den Bremer Stadtmusikanten kommen vier Tiere vor, aber keine 3 und keine 7.',
};
MODES.maerchen = (lv, rng) => {
  const tales = lv === 1 ? take(rng, B.MAERCHEN.filter((t) => t.id !== 'bremen'), 1) : take(rng, B.MAERCHEN, 2);
  const own = lv === 3;
  const cols = tales.length + (own ? 1 : 0);
  const fw = 250, cw = Math.floor((W - 28 - fw) / cols);
  const headRow = `<div style="display:flex;align-items:flex-end;gap:0"><span style="width:${fw}px"></span>${tales.map((t) => `<div style="width:${cw}px;display:flex;justify-content:center">${wrap(esc(t.title), cw - 4, 14, 20, `data-b2-tale="${t.id}"`, "text-align:center;font-family:'Baloo 2',cursive;font-weight:800;color:" + T.teal)}</div>`).join('')}${own ? `<div style="width:${cw}px;display:flex;justify-content:center">${wrap('Mein Märchen', cw - 4, 14, 20, 'data-b2-owntale="1"', "text-align:center;font-family:'Baloo 2',cursive;font-weight:800;color:" + T.coral)}</div>` : ''}</div>`;
  const rh = lv === 1 ? 52 : lv === 2 ? 44 : 37;
  const rowsHtml = B.FEATURES.map((f, r) => `<div style="display:flex;align-items:center;border-top:1.5px solid #E3D6BC;height:${rh}px"><span class="b2-label" data-dk-box data-b2-feature="${f.id}" style="width:${fw - 6}px;white-space:normal;line-height:18px">${esc(f.text)}</span>` +
    tales.map((t) => `<div style="width:${cw}px;display:flex;justify-content:center"><div data-dk-box data-b2-item="${t.id}-${f.id}" data-b2-key="${t.has[f.id] ? 'ja' : 'nein'}" style="line-height:0">${L2A.tickBox(28)}</div></div>`).join('') +
    (own ? `<div style="width:${cw}px;display:flex;justify-content:center"><div data-dk-box style="line-height:0">${L2A.tickBox(28)}</div></div>` : '') + '</div>').join('');
  const table = card(`${head(tales.length === 1 ? 'Lies das Märchen. Was kommt darin vor? Kreuze an.' : 'Lies die Märchen. Was kommt darin vor? Kreuze an.')}${own ? fieldRow('Mein Märchen heißt:', W - 28, 40) : ''}${headRow}${rowsHtml}`, W, 'auto', 'data-b2-table="1"', 'display:flex;flex-direction:column;gap:2px;padding:6px 12px');
  const formula = card(`${head('So fangen Märchen oft an – und so hören sie oft auf. Schreibe ab.')}<span class="l2-sent" data-dk-box data-b2-formula="anfang" style="color:${T.coral}">${esc(B.MAERCHEN_FORMEL.anfang)}</span>${writeRow(W - 28, 46)}<span class="l2-sent" data-dk-box data-b2-formula="ende" style="color:${T.coral};font-size:17px">${esc(B.MAERCHEN_FORMEL.ende)}</span>${writeRow(W - 28, 46)}${writeRow(W - 28, 46)}`, W, 'auto', '', 'display:flex;flex-direction:column;gap:3px;padding:6px 12px;flex:1 1 auto;justify-content:space-between', 'l2-card l2-cream');
  const zones = [zone('table', table), zone('formula', formula, 'display:flex;flex:1 1 auto')];
  if (own) zones.push(zone('own', card(`${small('Mein Märchen: Male ein Bild dazu.')}${drawBox(W - 28, 80, '')}`, W, 'auto', '', 'display:flex;flex-direction:column;gap:3px;padding:6px 12px')));
  const extraPages = tales.map((t) => childPage(t.title, `<div data-dk-box data-b2-taletext="${t.id}" style="display:flex;flex-direction:column;gap:9px">${t.text.map((p) => `<p data-b2-par="1" style="margin:0;font-family:'Nunito',sans-serif;font-weight:600;font-size:16px;line-height:25px;color:${T.ink}">${esc(p)}</p>`).join('')}<span class="l2-small" style="color:#8A8276">Nacherzählt nach den Brüdern Grimm</span></div>`, 'tale'));
  extraPages.push(teacherPage('Märchen erkennen', [
    { label: 'So arbeitet die Klasse', text: 'Lesen Sie das Märchen vor oder lassen Sie es die Kinder lesen (die Texte stehen auf den nächsten Seiten). Danach prüfen die Kinder jede Zeile der Tabelle: Kommt das im Märchen vor? Sie kreuzen an und zeigen die Stelle im Text. Sprechen Sie über die Märchenformeln am Anfang und am Ende.' + (own ? ' In der letzten Spalte kreuzen die Kinder für ein Märchen an, das sie selbst kennen.' : '') },
    { label: 'Lösungen (Kreuz bei «ja»)', text: tales.map((t) => `${t.title}: ` + B.FEATURES.map((f) => `${f.text} ${t.has[f.id] ? 'ja' : 'nein'}`).join('; ')).join('\n'), pre: true, small: true },
    { label: 'Hinweis', text: 'Die Texte sind kürzer als bei den Brüdern Grimm, folgen ihnen aber. ' + tales.map((t) => TALE_NOTE[t.id]).join(' ') + (tales.some((t) => !t.has.anfang) ? ' Nicht jedes Märchen beginnt mit «Es war einmal».' : '') + ' Keines der Märchen auf dem Blatt endet mit der Formel «… und wenn sie nicht gestorben sind, dann leben sie noch heute»; sammeln Sie andere Märchen, die so enden.', small: true },
  ]));
  return { html: zones.join(''), meta: { tales: tales.map((t) => t.title) }, extraPages };
};

/* ================================================================ G2-667 Rotkäppchen nacherzählen */
/** a drawn Rotkäppchen scene of w x h: an svg behind, library pictures, an svg in front */
function rotScene(id, w, h) {
  const gy = h - 6, bg = [], fg = [], imgs = [];
  const girlS = (h - 22) / 66 * 0.78, adS = (h - 16) / 100;
  const im = (p, x, y, px, flip) => imgs.push(`<img class="ws-icon" src="${src(p)}" alt="" data-b2-pic="${esc(p)}" style="position:absolute;left:${Math.round(x)}px;top:${Math.round(y)}px;width:${Math.round(px)}px;height:${Math.round(px)}px;object-fit:contain${flip ? ';transform:scaleX(-1)' : ''}">`);
  const ground = (c) => bg.push(`<rect x="0" y="${f1(gy - 2)}" width="${w}" height="${f1(h - gy + 2)}" fill="${c}"/>`);
  const room = () => { bg.push(`<rect x="0" y="0" width="${w}" height="${h}" fill="#FFF6E6"/>`); ground('#E8D2B0'); };
  const wood = () => { bg.push(`<rect x="0" y="0" width="${w}" height="${h}" fill="#EAF5FB"/>`); ground('#BFE3A6'); };
  const bed = () => {
    // the bed at the left, the head end at the left
    const x0 = 6, x1 = w * 0.62, top = gy - 40;
    bg.push(`<rect x="${f1(x0)}" y="${f1(top - 30)}" width="12" height="${f1(gy - top + 30)}" rx="3" fill="#A0703F" stroke="${A.OUT}" stroke-width="1.5"/><rect x="${f1(x1 - 8)}" y="${f1(top - 6)}" width="10" height="${f1(gy - top + 6)}" rx="3" fill="#A0703F" stroke="${A.OUT}" stroke-width="1.5"/>` +
      `<rect x="${f1(x0 + 10)}" y="${f1(top)}" width="${f1(x1 - x0 - 16)}" height="18" fill="#FFFFFF" stroke="${A.OUT}" stroke-width="1.4"/><ellipse cx="${f1(x0 + 30)}" cy="${f1(top - 4)}" rx="20" ry="9" fill="#FFFFFF" stroke="${A.OUT}" stroke-width="1.4"/>`);
    // the wolf lies in it: head on the pillow, the body under the blanket
    const px = 74, ix = x0 + 8, iy = top - 58;
    im('animals/wolf', ix, iy, px);
    fg.push(`<path d="M${f1(ix + px * 0.36)} ${f1(iy + px * 0.5)} Q${f1(ix + px * 0.6)} ${f1(iy + px * 0.4)} ${f1(x1 - 6)} ${f1(iy + px * 0.5)} L${f1(x1 - 6)} ${f1(top + 18)} L${f1(x0 + 12)} ${f1(top + 18)} L${f1(x0 + 12)} ${f1(iy + px * 0.62)} Q${f1(ix + px * 0.2)} ${f1(iy + px * 0.5)} ${f1(ix + px * 0.36)} ${f1(iy + px * 0.5)} Z" fill="#7FB3E0" stroke="${A.OUT}" stroke-width="1.5"/>` +
      [0.45, 0.65, 0.85].map((t) => `<circle cx="${f1(x0 + (x1 - x0) * t)}" cy="${f1(top + 6)}" r="2.6" fill="#FFFFFF"/>`).join(''));
    return { ix, iy, px };
  };
  if (id === 'korb') {
    room();
    bg.push(`<rect x="${f1(w * 0.06)}" y="10" width="44" height="40" fill="#CFE8F5" stroke="${A.OUT}" stroke-width="1.6"/><path d="M${f1(w * 0.06 + 22)} 10 L${f1(w * 0.06 + 22)} 50 M${f1(w * 0.06)} 30 L${f1(w * 0.06 + 44)} 30" stroke="${A.OUT}" stroke-width="1.4"/>`);
    fg.push(A.mother(w * 0.3, gy, adS, { turn: 1, look: 1, ra: [6, 14, 16, 22] }).svg);
    fg.push(A.rotGirl(w * 0.76, gy, girlS, { turn: -1, look: -1, la: [-5, 10, -12, 16] }).svg);
    im('bakery/basket', w * 0.44, gy - 66 * girlS * 0.62 - 10, 40);
  } else if (id === 'wolf') {
    wood();
    fg.push(A.tree(w * 0.16, gy, h * 0.58, '#5E9E4F'), A.tree(w * 0.86, gy, h * 0.46, '#4E8A3C'));
    fg.push(A.rotGirl(w * 0.28, gy, girlS, { turn: 1, look: 1 }).svg);
    im('animals/wolf', w * 0.44, gy - 78, 80);
  } else if (id === 'blumen') {
    wood();
    bg.push(`<path d="M${f1(w * 0.78)} ${f1(gy - 26)} L${f1(w * 0.86)} ${f1(gy - 40)} L${f1(w * 0.94)} ${f1(gy - 26)} Z" fill="${C.codeRed}" stroke="${A.OUT}" stroke-width="1.2"/><rect x="${f1(w * 0.8)}" y="${f1(gy - 26)}" width="${f1(w * 0.12)}" height="24" fill="#FFF4DC" stroke="${A.OUT}" stroke-width="1.2"/>`);
    [[0.12, 0], [0.5, 1], [0.6, 2], [0.2, 3], [0.42, 1]].forEach(([x, k]) => fg.push(A.flower(w * x, gy - 18 + (k % 2) * 6, 5, [C.codeRed, C.codeYellow, C.codePink, C.codePurple][k])));
    fg.push(A.rotGirl(w * 0.32, gy, girlS, { turn: -1, look: -1, ra: [4, 12, 10, 20] }).svg);
    im('animals/wolf', w * 0.6, gy - 50, 44, true);
  } else if (id === 'bett' || id === 'jaeger') {
    room();
    const b = bed();
    fg.push(A.nightcap(b.ix + b.px * 0.24, b.iy + b.px * 0.12, b.px * 0.16));
    if (id === 'bett') fg.push(A.rotGirl(w * 0.82, gy, girlS, { turn: -1, look: -1, mood: 'open' }).svg);
    else { fg.push(A.zzz(b.ix + b.px * 0.52, b.iy + 14, 13)); fg.push(A.hunter(w * 0.84, gy, adS * 0.92, { turn: -1, look: -1 }).svg); }
  } else if (id === 'fest') {
    room();
    const tx = w * 0.5, ty = gy - 30;
    fg.push(A.grandma(w * 0.14, gy, adS * 0.86, { turn: 1, look: 1 }).svg);
    fg.push(A.hunter(w * 0.88, gy, adS * 0.9, { turn: -1, look: -1, mood: 'smile' }).svg);
    fg.push(`<rect x="${f1(tx - 34)}" y="${f1(ty)}" width="68" height="7" rx="2" fill="#B07A44" stroke="${A.OUT}" stroke-width="1.4"/><path d="M${f1(tx - 28)} ${f1(ty + 7)} L${f1(tx - 28)} ${f1(gy)} M${f1(tx + 28)} ${f1(ty + 7)} L${f1(tx + 28)} ${f1(gy)}" stroke="#8C5A2B" stroke-width="4"/>`);
    fg.push(A.rotGirl(w * 0.5, gy, girlS * 0.9, { mood: 'smile' }).svg);
    im('bakery/cake', tx + 10, ty - 32, 34);
  }
  const back = A.svg(w, h, bg.join(''));
  const front = A.svg(w, h, fg.join(''));
  return `<div data-dk-box data-b2-scene="${id}" style="position:relative;width:${w}px;height:${h}px;overflow:hidden;border-radius:6px;flex-shrink:0"><div style="position:absolute;left:0;top:0;line-height:0">${back}</div>${imgs.join('')}<div style="position:absolute;left:0;top:0;line-height:0">${front}</div></div>`;
}
MODES.nacherzaehlen = (lv, rng) => {
  const ids = lv === 1 ? ['korb', 'wolf', 'bett', 'fest'] : B.ROTK.map((r) => r.id);
  const n = ids.length;
  const cardW = lv === 1 ? 300 : 205, cardH = lv === 1 ? 200 : lv === 2 ? 176 : 150;
  const order = shuffledNot(rng, ids);                                 // the cut-out cards in this order (letters A, B, …)
  const letter = (id) => String.fromCharCode(65 + order.indexOf(id));
  const cols = lv === 1 ? 2 : 3;
  const fieldW = Math.floor((W - (cols - 1) * 12) / cols);
  const glue = ids.map((id, i) => `<div data-dk-box data-b2-item="g${i}" data-b2-key="${letter(id)}" style="width:${fieldW}px;display:flex;flex-direction:column;align-items:center;gap:2px">` +
    `<div style="display:flex;align-items:center;gap:6px;align-self:flex-start">${num(i + 1)}${lv >= 2 ? small('Stichwort:') : ''}</div>` +
    `<div class="b2-draw" data-dk-box data-b2-glue="${i + 1}" style="width:${cardW + 8}px;height:${cardH + 8}px;display:flex;align-items:center;justify-content:center"><span class="l2-small" style="color:#B5AEA3">Klebe hier Bild ${i + 1} ein.</span></div>` +
    (lv >= 2 ? writeRow(cardW + 8, 38) : '') + '</div>').join('');
  const words = card(`${head('Diese Wörter helfen beim Erzählen:')}<div style="display:flex;gap:8px;flex-wrap:wrap">${B.ORDER_WORDS.map((w) => `<span class="b2-chipw" data-dk-box>${esc(w)}</span>`).join('')}</div>`, W, 'auto', 'data-b2-words="1"', 'display:flex;align-items:center;gap:10px;padding:5px 12px', 'l2-card l2-cream');
  const zones = [zone('words', words), zone('glue', `<div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px 12px">${glue}</div>`)];
  if (lv <= 2) zones.push(zone('done', card(`<div style="display:flex;align-items:center;gap:8px">${tick(24)}${label('Die Bilder liegen in der richtigen Reihenfolge.')}</div><div style="display:flex;align-items:center;gap:8px">${tick(24)}${label('Ich habe das Märchen einem Partnerkind erzählt.')}</div>`, W, 'auto', '', 'display:flex;flex-direction:column;gap:6px;padding:6px 12px', 'l2-card l2-cream')));
  if (lv === 3) zones.push(zone('own', card(`${head('Was sind die zwei wichtigsten Stellen im Märchen? Schreibe zu jeder Stelle einen Satz.', '', 'white-space:normal')}${writeRows(2, W - 28, 42, 3)}`, W, 'auto', '', 'display:flex;flex-direction:column;gap:3px;padding:6px 12px')));
  const cards = order.map((id) => `<div class="l2-cut" data-dk-box data-b2-card="${id}" style="width:${cardW + 8}px;padding:3px;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;gap:2px"><span class="b2-label" style="align-self:flex-start;font-family:'Baloo 2',cursive;font-size:17px;line-height:18px;color:${T.teal}">${letter(id)}</span>${rotScene(id, cardW, cardH - 20)}</div>`).join('');
  const cutPage = childPage('Ein Märchen nacherzählen: Bilder zum Ausschneiden', `<div style="display:flex;align-items:center;gap:6px">${art(L2A.scissors())}${small('Schneide die Bilder aus. Lege sie in die Reihenfolge des Märchens Rotkäppchen und klebe sie auf das Blatt.')}</div><div data-dk-box data-b2-cards="1" style="display:flex;flex-wrap:wrap;gap:22px 20px;justify-content:center;padding-top:6px">${cards}</div>`, 'cards');
  const extraPages = [cutPage, teacherPage('Ein Märchen nacherzählen', [
    { label: 'So arbeitet die Klasse', text: 'Lesen oder erzählen Sie das Märchen Rotkäppchen. Die Kinder schneiden die Bilder auf der zweiten Seite aus, legen sie in die Reihenfolge des Märchens und kleben sie in die nummerierten Felder. Danach erzählen sie einem Partnerkind das Märchen mit Hilfe der Bilder nach und benutzen dabei die Wörter Zuerst, Dann, Danach, Plötzlich, Zum Schluss.' + (lv >= 2 ? ' Unter jedes Bild schreiben sie ein Stichwort.' : '') },
    { label: 'Die Bilder', text: ids.map((id) => B.ROTK.find((r) => r.id === id).what).join('\n'), pre: true, small: true },
    { label: 'Lösungen dieser Seite', text: ids.map((id, i) => `Feld ${i + 1}: Bild ${letter(id)}` + (lv >= 2 ? ` (Stichwort zum Beispiel: ${B.ROTK.find((r) => r.id === id).key})` : '')).join('\n'), pre: true, small: true },
  ])];
  return { html: zones.join(''), meta: { order: ids.map(letter) }, extraPages };
};

/* ================================================================ G2-668 Meine Meinung */
MODES.meinung = (lv) => {
  const X = B.MEINUNG, fw = W - 28;
  const top = card(`${fieldRow('Die Geschichte heißt:', fw, 44)}<div style="display:flex;align-items:center;gap:12px"><div style="display:flex;flex-direction:column;gap:0">${label('Wie gut hat dir die Geschichte gefallen? Male Sterne an.')}${small('1 Stern = gar nicht, 5 Sterne = sehr gut')}</div><div style="display:flex;gap:6px;margin-left:auto">${[1, 2, 3, 4, 5].map(() => art(A.starSign(lv === 1 ? 44 : 38, '#FFFFFF'))).join('')}</div></div>`, W, 'auto', '', 'display:flex;flex-direction:column;gap:5px;padding:6px 12px', 'l2-card l2-cream');
  const store = card(`${head(lv === 1 ? 'Welches Wort passt? Kreise ein.' : 'Wortspeicher')}<div style="display:flex;flex-wrap:wrap;gap:8px">${X.words.map((w) => `<span class="b2-chipw" data-dk-box data-b2-word="1">${esc(w)}</span>`).join('')}</div>`, W, 'auto', '', 'display:flex;flex-direction:column;gap:5px;padding:6px 12px');
  const zones = [zone('top', top), zone('store', store)];
  if (lv === 1) zones.push(zone('picture', drawBox(W, 400, 'Male deine Lieblingsstelle.', '', 'flex:1 1 auto'), 'display:flex;flex:1 1 auto'));
  if (lv === 2) {
    zones.push(zone('write', card(`${head('Kreuze einen Satzanfang an und schreibe weiter.')}${X.l2.map((s) => `<div style="display:flex;align-items:center;gap:8px">${tick(24)}${label(s + ' …')}</div>`).join('')}${writeRows(3, fw, 46, 3)}`, W, 'auto', '', 'display:flex;flex-direction:column;gap:4px;padding:6px 12px')));
    zones.push(zone('picture', drawBox(W, 200, 'Male deine Lieblingsstelle.', '', 'flex:1 1 auto'), 'display:flex;flex:1 1 auto'));
  }
  if (lv === 3) {
    zones.push(zone('write', card(`${X.l3.map((s, i) => `<div data-b2-starter="${i}" style="display:flex;flex-direction:column;gap:0">${label(s)}${writeRows(2, fw, 44, 2)}</div>`).join('')}`, W, 'auto', '', 'display:flex;flex-direction:column;gap:6px;padding:6px 12px;flex:1 1 auto;justify-content:space-between'), 'display:flex;flex:1 1 auto'));
  }
  const extraPages = [teacherPage('Wie hat dir die Geschichte gefallen?', [
    { label: 'So arbeitet die Klasse', text: 'Lesen Sie der Klasse eine Geschichte vor oder nehmen Sie eine Geschichte aus dem Lesebuch. Danach füllt jedes Kind das Blatt aus. Die Kinder dürfen verschiedener Meinung sein; wichtig ist, dass sie ihre Meinung begründen (mit «weil»).' + (lv === 1 ? ' Auf Stufe 1 sagen die Kinder ihr «weil» mündlich.' : lv === 3 ? ' Bei der Empfehlung schreiben sie auch, wem sie die Geschichte empfehlen würden.' : '') + ' Zum Schluss klebt jedes Kind einen Punkt unter die Zahl seiner Sterne an der Tafel: So entsteht ein Klassendiagramm, über das Sie gemeinsam sprechen.' },
    { label: 'Hinweis', text: 'Es gibt hier keine richtige oder falsche Antwort. Alle Blätter einer Stufe sind gleich.', small: true },
  ])];
  return { html: zones.join(''), meta: { level: lv, tasks: ['Titel', 'Sterne', lv === 1 ? 'Wort einkreisen' : 'Wortspeicher'].concat(lv === 1 ? ['Lieblingsstelle'] : lv === 2 ? X.l2.concat('Lieblingsstelle') : X.l3.map((x) => x.replace(/ …/g, '').replace(/,? weil$/, ''))) }, extraPages };
};

/* ================================================================ G2-669 Ein Erlebnis */
const PART_SIGN = { anfang: (px) => A.clockSign(px), mitte: (px) => A.bangSign(px), schluss: (px) => A.heartSign(px) };
MODES.erlebnis = (lv) => {
  const X = B.ERLEBNIS, fw = W - 28;
  const ideas = card(`${head('Ideen:')}<div style="display:flex;flex-wrap:wrap;gap:6px">${X.ideas.map((w) => `<span class="b2-chipw" data-dk-box>${esc(w)}</span>`).join('')}</div>`, W, 'auto', '', 'display:flex;align-items:center;gap:10px;padding:5px 12px', 'l2-card l2-cream');
  const rows = 2;
  const parts = X.parts.map((p) => card(`<div style="display:flex;align-items:center;gap:8px">${art(PART_SIGN[p.id](34))}${head(p.name)}${small(p.q)}</div>` +
    (lv === 1 ? `<span class="l2-sent" data-dk-box data-b2-start="${p.id}" style="color:${T.inkSoft}">${esc(p.start)}</span>` : small('Schreibe Stichwörter auf.')) + writeRows(rows, fw - 8, 42, 2), W, 'auto', `data-b2-part="${p.id}"`, 'display:flex;flex-direction:column;gap:3px;padding:6px 10px;flex:1 1 auto;justify-content:space-between')).join('');
  const zones = [zone('ideas', ideas), zone('plan', `<div style="display:flex;flex-direction:column;gap:8px;height:100%">${head('Mein Schreibplan')}${parts}</div>`, 'display:flex;flex-direction:column;flex:1 1 auto')];
  const stores = lv >= 2 ? card(`<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">${small('Wörter für die Reihenfolge:')}${X.zeit.map((w) => `<span class="b2-chipw" data-dk-box${w === 'plötzlich' && lv === 3 ? ` style="border-color:${T.coral}"` : ''}>${esc(w)}</span>`).join('')}</div><div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">${small('Gefühle:')}${X.gefuehl.map((w) => `<span class="b2-chipw" data-dk-box>${esc(w)}</span>`).join('')}</div>`, W, 'auto', '', 'display:flex;flex-direction:column;gap:4px;padding:5px 12px', 'l2-card l2-cream') : '';
  if (stores) zones.push(zone('stores', stores));
  // the writing page: a title line and the lines of the three parts
  const paperRows = lv === 3 ? [4, 6, 4] : [4, 7, 4];
  const paper = `${fieldRow('Überschrift:', W, 48)}` + X.parts.map((p, i) => `<div data-b2-paperpart="${p.id}" style="display:flex;flex-direction:column;gap:1px"><div style="display:flex;align-items:center;gap:6px">${art(PART_SIGN[p.id](24))}${small(p.name)}</div>${writeRows(paperRows[i], W, 46, 2)}</div>`).join('') +
    (lv === 3 ? `<div style="display:flex;align-items:center;gap:8px">${tick(22)}${small('Ich habe «plötzlich» benutzt.')}${tick(22)}${small('Ich habe geschrieben, wie ich mich gefühlt habe.')}</div>` : '');
  const extraPages = [childPage('Mein Erlebnis', paper, 'paper'), teacherPage('Ein Erlebnis erzählen und aufschreiben', [
    { label: 'So arbeitet die Klasse', text: 'Die Kinder erzählen zuerst einem Partnerkind von einem Erlebnis. Dann füllen sie den Schreibplan aus: Anfang (wann, wo, wer), Mitte (was ist passiert) und Schluss (wie ging es aus, wie habe ich mich gefühlt). Danach schreiben sie den Text auf die zweite Seite und finden eine Überschrift.' + (lv === 1 ? ' Auf Stufe 1 helfen die Satzanfänge.' : lv === 3 ? ' Auf Stufe 3 benutzen sie das Wort «plötzlich» und schreiben, wie sie sich gefühlt haben.' : '') },
  ])];
  return { html: zones.join(''), meta: { level: lv, tasks: ['Schreibplan'].concat(X.parts.map((p) => p.name), lv === 1 ? ['Satzanfänge'] : ['Stichwörter', 'Wörter für die Reihenfolge', 'Gefühle'], ['Überschrift', 'Text']) }, extraPages };
};

/* ================================================================ G2-670 Meinen Text verbessern */
// the insertion mark of German schools (Einfügezeichen ⋎), drawn: the sign is outside every page font
const insertMark = (px = 22) => art(A.svg(px, px, `<path d="M${A.f1(px * 0.2)} ${A.f1(px * 0.22)} Q${A.f1(px * 0.4)} ${A.f1(px * 0.5)} ${A.f1(px * 0.5)} ${A.f1(px * 0.84)} Q${A.f1(px * 0.6)} ${A.f1(px * 0.5)} ${A.f1(px * 0.8)} ${A.f1(px * 0.22)}" fill="none" stroke="${T.coral}" stroke-width="${A.f1(px * 0.12)}" stroke-linecap="round" stroke-linejoin="round"/>`), 'data-b2-insertmark="1"');
/** Mia's draft as shown: five sentences [start, rest] and the facts a checklist answers (see the bank) */
function entwurfDraft(d, kind) {
  const X = B;
  const dropWord = (rest, w) => { const re = new RegExp(`(^|\\s)${w}(?=[\\s.,!?]|$)`); if (!re.test(rest)) throw new Error(`ueberarbeiten: «${w}» is not in «${rest}»`); return rest.replace(re, '').replace(/\s{2,}/g, ' '); };
  if (kind === 'L1') return { rows: d.ev.map((r) => ['Dann', r]), miss: null, first: null };
  const evIdx = kind === 'A' ? X.ENTWURF_WRONG.slice() : kind === 'C' ? [0, 1, 2, 3, 4] : [0, 1, 2, 3];
  const starts = kind === 'A' || kind === 'D' ? X.ENTWURF_STARTS : kind === 'B' ? ['Dann', 'Dann', 'Dann', 'Dann'] : ['Dann', 'Und dann', 'Dann', 'Und dann', 'Dann'];
  const rows = evIdx.map((e, i) => [starts[i], (kind === 'B' || kind === 'D') && e === d.miss[0] ? dropWord(d.ev[e], d.miss[1]) : d.ev[e]]);
  if (kind === 'B' || kind === 'D') rows.push([null, d.schluss]);
  return { rows, miss: kind === 'B' || kind === 'D' ? evIdx.indexOf(d.miss[0]) + 1 : null, first: kind === 'A' ? evIdx.indexOf(0) + 1 : null };
}
MODES.ueberarbeiten = (lv, rng) => {
  const d = B.ENTWURF[rng.int(0, B.ENTWURF.length - 1)];
  const kind = lv === 1 ? 'L1' : ['A', 'B', 'C', 'D'][rng.int(0, 3)];
  const dr = entwurfDraft(d, kind);
  const fw = W - 28;
  const sentText = ([st, rest]) => (st ? st + ' ' : '') + rest;
  let draftRows;
  if (lv === 1) {
    // Stufe 1: every sentence starts with «Dann» (struck through); the child writes a new start in the box
    draftRows = dr.rows.map(([st, rest], i) => `<div data-b2-sentence="${i}" style="display:flex;align-items:center;gap:8px;height:46px">${num(i + 1)}${box(110, 38, `data-b2-newstart="${i}"`)}<span class="l2-sent" data-dk-box style="font-size:18px"><span style="color:${T.coral};text-decoration:line-through">Dann</span> ${esc(rest)}</span></div>`).join('');
  } else {
    // Stufe 2 and 3: the draft as Mia wrote it, with room above each sentence for corrections
    const rh = lv === 2 ? 43 : 40;
    draftRows = dr.rows.map((r, i) => `<div data-b2-sentence="${i}" style="display:flex;align-items:flex-end;gap:8px;height:${rh}px;border-bottom:1px dashed #E3D6BC">${num(i + 1)}<span class="l2-sent" data-dk-box data-b2-stext="${i}" style="font-size:18px;padding-bottom:3px">${esc(sentText(r))}</span></div>`).join('');
  }
  const draft = card(`<div style="display:flex;align-items:center;gap:10px">${head('Ein Text von Mia: ' + d.title)}${small('(Entwurf)')}</div>${draftRows}`, W, 'auto', 'data-b2-draft="1"', 'display:flex;flex-direction:column;gap:2px;padding:6px 12px', 'l2-card');
  const chips = B.ENTWURF_WORDS.map((w) => `<span class="b2-chipw" data-dk-box>${esc(w)}</span>`).join('');
  const zones = [];
  const meta = { draft: d.title };
  if (lv === 1) {
    zones.push(zone('words', card(`${head('Alle Sätze fangen mit «Dann» an. Schreibe einen neuen Anfang in das Kästchen.')}<div style="display:flex;gap:8px;flex-wrap:wrap">${chips}</div>`, W, 'auto', '', 'display:flex;flex-direction:column;gap:4px;padding:6px 12px', 'l2-card l2-cream')));
    zones.push(zone('draft', draft));
    zones.push(zone('again', card(`<div style="display:flex;align-items:center;gap:8px">${tick(24)}${label('Ich habe den Text noch einmal laut gelesen. Er klingt jetzt besser.')}</div>${drawBox(W - 28, 200, 'Male ein Bild zu Mias Text.', '', 'flex:1 1 auto')}`, W, 'auto', '', 'display:flex;flex-direction:column;gap:6px;padding:6px 12px;flex:1 1 auto'), 'display:flex;flex:1 1 auto'));
  } else {
    zones.push(zone('draft', draft));
    const keys = B.ENTWURF_KINDS[kind];
    const qs = rng.shuffle(B.CHECKLIST.slice());
    meta.checklist = qs.map((q) => q.id);
    const listHtml = qs.map((q) => `<div data-b2-item="c-${q.id}" data-b2-key="${keys[q.id]}" style="display:flex;align-items:center;gap:10px">${art(A.reviseSign(q.id, 30))}<span class="b2-label" data-dk-box style="flex:1 1 auto;white-space:normal;line-height:18px">${esc(q.q)}</span><div data-b2-opt="ja" data-b2-right="${keys[q.id] === 'ja' ? 1 : 0}" style="display:flex;align-items:center;gap:4px">${tick(24)}${label('ja')}</div><div data-b2-opt="nein" data-b2-right="${keys[q.id] === 'nein' ? 1 : 0}" style="display:flex;align-items:center;gap:4px">${tick(24)}${label('nein')}</div>${lv === 3 ? `<span style="width:14px"></span><div data-b2-own="1" style="display:flex;align-items:center;gap:4px">${tick(24)}${small('mein Text', '', 'white-space:nowrap')}</div>` : ''}</div>`).join('');
    zones.push(zone('check', card(`${head(lv === 3 ? 'Prüfe Mias Text mit der Liste – und danach deinen eigenen Text.' : 'Prüfe Mias Text mit der Liste. Kreuze an.')}${listHtml}`, W, 'auto', 'data-b2-checklist="1"', 'display:flex;flex-direction:column;gap:3px;padding:6px 12px')));
    // the fixes: each line says WHEN it is needed, so every copy shows the same four lines
    const fix = `${head('Verbessere Mias Text.')}` +
      `<div data-b2-item="miss" data-b2-key="${dr.miss || '-'}" style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">${label('Fehlt ein Wort? Markiere die Stelle mit diesem Zeichen:')}${insertMark(24)}${label('Schreibe das Wort darüber.')}</div>` +
      `<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">${label('Fangen viele Sätze mit «Dann» an? Schreibe über die Sätze neue Anfänge:')}${chips}</div>` +
      `<div data-b2-item="first" data-b2-key="${dr.first || '-'}" style="display:flex;align-items:center;gap:8px">${label('Stimmt die Reihenfolge nicht? Dieser Satz gehört an den Anfang: Satz')}${box(40, 34)}</div>` +
      `<div style="display:flex;flex-direction:column;gap:0">${label('Gibt es keinen Schluss? Schreibe einen Schluss.')}${lv === 3 ? writeRow(fw, 42) : writeRows(2, fw, 40, 2)}</div>` +
      (lv === 3 ? `<div style="display:flex;align-items:center;gap:8px">${label('So viele Sätze habe ich in meinem Text verbessert:')}${box(48, 34)}</div>` : '');
    zones.push(zone('fix', card(fix, W, 'auto', '', 'display:flex;flex-direction:column;gap:4px;padding:6px 12px;flex:1 1 auto;justify-content:space-between'), 'display:flex;flex:1 1 auto'));
  }
  const keyText = (() => {
    if (lv === 1) return 'Neue Anfänge: zum Beispiel Zuerst, Danach, Später, Dann (nur einmal), Zum Schluss.';
    const keys = B.ENTWURF_KINDS[kind];
    return 'Checkliste: ' + B.CHECKLIST.map((q) => `${q.q} ${keys[q.id]}.`).join(' ') +
      (dr.miss ? `\nIn Satz ${dr.miss} fehlt ein Wort, zum Beispiel «${d.miss[1]}». Jedes passende Wort ist richtig. Richtig heißt der Satz zum Beispiel: ${sentText([dr.rows[dr.miss - 1][0], d.ev[d.miss[0]]])}` : '') +
      (dr.first ? `\nSatz ${dr.first} gehört an den Anfang: ${sentText(dr.rows[dr.first - 1])}` : '') +
      (keys.gleich === 'ja' ? '\nNeue Anfänge: zum Beispiel Zuerst, Danach, Später, Dann (nur einmal), Zum Schluss.' : '') +
      (keys.schluss === 'nein' ? '\nSchluss: zum Beispiel «Am Abend war ich müde und froh.»' : '');
  })();
  const extraPages = [teacherPage('Meinen Text laut vorlesen und verbessern', [
    { label: 'So arbeitet die Klasse', text: lv === 1
      ? 'Lesen Sie Mias Text laut vor: Die Kinder hören, dass jeder Satz mit «Dann» anfängt. Sie schreiben für jeden Satz einen neuen Anfang in das Kästchen; dabei hilft der Wortspeicher (der erste Satz bekommt «Zuerst»). Danach lesen sie den Text noch einmal laut.'
      : 'Lesen Sie Mias Text laut vor oder lassen Sie ihn von einem Kind vorlesen. Die Kinder prüfen ihn mit der Checkliste. Die Entwürfe sind auf jedem Blatt anders: Mal fehlt ein Wort, mal fangen viele Sätze mit «Dann» an, mal stimmt die Reihenfolge nicht, mal fehlt der Schluss. Danach verbessern die Kinder nur, was die Checkliste gefunden hat: Eine fehlende Stelle markieren sie mit dem Einfügezeichen (einem kleinen V unter der Lücke, wie auf dem Blatt) und schreiben das Wort darüber.' + (lv === 3 ? ' Zum Schluss prüfen sie mit derselben Liste ihren eigenen Text.' : '') },
    { label: 'Lösungen dieser Seite', text: keyText, pre: true, small: true },
  ])];
  return { html: zones.join(''), meta, extraPages };
};

/* ================================================================ G2-671 Rückmeldung geben */
MODES.rueckmeldung = (lv) => {
  const fw = W - 28;
  const names = card(`<div style="display:flex;gap:16px">${fieldRow('Text von:', 310, 44)}${fieldRow('Rückmeldung von:', 320, 44)}</div>`, W, 'auto', '', 'padding:6px 12px', 'l2-card l2-cream');
  const zones = [zone('names', names)];
  const face = (k) => art(SV.smiley(k, 40));
  const rows = lv === 1 ? ['Ich habe deinen Text verstanden.', 'Dein Text ist spannend oder lustig.', 'Die Sätze fangen verschieden an.'] : [];
  if (lv === 1) zones.push(zone('smileys', card(`${head('Male bei jeder Zeile auf dem Bogen ein Gesicht an.')}${rows.map((r) => `<div style="display:flex;align-items:center;justify-content:space-between"><span class="b2-label" data-dk-box>${esc(r)}</span><div style="display:flex;gap:10px">${['glad', 'mellan', 'ledsen'].map(face).join('')}</div></div>`).join('')}`, W, 'auto', '', 'display:flex;flex-direction:column;gap:8px;padding:8px 12px')));
  const star = (i) => `<div data-b2-star="${i}" style="display:flex;flex-direction:column;gap:0"><div style="display:flex;align-items:center;gap:8px">${art(A.starSign(34))}${label(i === 1 ? 'Mir gefällt besonders …' : 'Ein schönes Wort ist …')}</div>${writeRows(2, fw, 44, 2)}</div>`;
  const wish = `<div data-b2-wish="1" style="display:flex;flex-direction:column;gap:0"><div style="display:flex;align-items:center;gap:8px">${art(A.svg(34, 34, `<path d="M17 4 L19 14 L30 17 L19 20 L17 30 L15 20 L4 17 L15 14 Z" fill="#9CCDC3" stroke="${A.OUT}" stroke-width="1.6" stroke-linejoin="round"/>`))}${label('Ich wünsche mir noch:')}</div>${writeRows(2, fw, 44, 2)}</div>`;
  if (lv === 1) zones.push(zone('write', card(`<div style="display:flex;align-items:center;gap:8px">${art(A.starSign(34))}${label('Mir gefällt, dass …')}</div>${writeRows(3, fw, 46, 3)}`, W, 'auto', '', 'display:flex;flex-direction:column;gap:3px;padding:6px 12px;flex:1 1 auto;justify-content:space-between'), 'display:flex;flex:1 1 auto'));
  else zones.push(zone('write', card(`${head('Zwei Sterne und ein Wunsch')}${star(1)}${star(2)}${wish}` + (lv === 3 ? `<div data-b2-question="1" style="display:flex;flex-direction:column;gap:0"><div style="display:flex;align-items:center;gap:8px">${art(SV.askSign(34))}${label('Ich habe eine Frage zu deinem Text:')}</div>${writeRow(fw, 44)}</div>` : ''), W, 'auto', '', 'display:flex;flex-direction:column;gap:4px;padding:6px 12px;flex:1 1 auto;justify-content:space-between'), 'display:flex;flex:1 1 auto'));
  zones.push(zone('tip', card(`${head('Tipp für die Autorin oder den Autor')}${small('Hör gut zu. Frag nach, wenn du etwas nicht verstehst. Sag danke. Du entscheidest selbst, was du in deinem Text änderst.')}` + (lv >= 2 ? `<div data-b2-wishchoice="1" style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">${label('Das mache ich mit deinem Wunsch:')}${tick(22)}${label('Ich ändere es.')}${tick(22)}${label('Ich lasse es so.')}</div>` : ''), W, 'auto', '', 'display:flex;flex-direction:column;gap:3px;padding:6px 12px', 'l2-card l2-cream')));
  const extraPages = [teacherPage('Rückmeldung geben', [
    { label: 'So arbeitet die Klasse', text: 'Schreibkonferenz zu zweit oder zu dritt: Die Autorin oder der Autor liest den eigenen Text vor. ' + (lv === 3 ? 'Die anderen hören gut zu und lesen den Text danach noch einmal (Textlupe).' : 'Die anderen hören gut zu.') + ' Dann füllen sie den Rückmeldebogen aus' + (lv === 1 ? ': Sie malen die Gesichter an und schreiben, was ihnen gefällt.' : ': zuerst zwei Sterne (was gut gelungen ist), dann einen Wunsch.') + ' Die Rückmeldung ist freundlich und genau: nicht «schön», sondern «Mir gefällt, dass der Hund am Ende gerettet wird».' + (lv === 3 ? ' Auf Stufe 3 stellen die Kinder auch eine Frage zum Inhalt.' : '') + (lv >= 2 ? ' Die Autorin oder der Autor kreuzt danach an, was sie oder er mit dem Wunsch macht.' : '') },
    { label: 'Hinweis', text: 'Es gibt keine richtige oder falsche Antwort. Alle Blätter einer Stufe sind gleich.', small: true },
  ])];
  return { html: zones.join(''), meta: { level: lv, tasks: lv === 1 ? rows.concat('Mir gefällt, dass') : ['Stern 1', 'Stern 2', 'Wunsch'].concat(lv === 3 ? ['Frage'] : []) }, extraPages };
};

/* ================================================================ G2-672 Eine Einladung schreiben */
const FACT_SIGN = { wer: (px) => SV.personSign(px), wozu: (px) => A.giftSign(px), wann: (px) => A.clockSign(px), wo: (px) => SV.pinSign(px), was: (px) => A.bagSign(px) };
const FACT_COL = { wer: '#DDEBE8', wozu: '#FBE3EE', wann: '#FFF1C9', wo: '#FBE3D8', was: '#E6DDF2' };
const factMark = (id, s) => `<span data-b2-fact="${id}" style="white-space:nowrap;background:${FACT_COL[id]};border-radius:5px;padding:0 1px 0 3px;box-decoration-break:clone;-webkit-box-decoration-break:clone"><span style="display:inline-block;vertical-align:-4px;margin-right:2px">${FACT_SIGN[id](18)}</span>${esc(s)}</span>`;
/** a birthday invitation text with every fact except «skip» */
function birthdayText(b, to, skip) {
  const p = [];
  p.push(skip === 'wozu' ? 'ich lade dich herzlich ein.' : `ich lade dich herzlich zu ${b.wozu} ein.`);
  if (skip === 'wann') p.push(`Wir feiern ${b.wo}.`);
  else if (skip === 'wo') p.push(`Wir feiern ${b.wann}.`);
  else p.push(`Wir feiern ${b.wann} ${b.wo}.`);
  if (skip !== 'was') p.push(`Bitte bring ${b.was} mit.`);
  p.push('Ich freue mich auf dich!');
  return { anrede: to, text: p.join(' '), gruss: 'Viele Grüße', name: skip === 'wer' ? '' : (['Ella', 'Lina'].includes(b.wer) ? 'deine' : 'dein') + ' ' + b.wer };
}
MODES.einladung = (lv, rng) => {
  const X = B.EINLADUNG, S = X.sample, fw = W - 28;
  const sampleText = S.parts.map(([s, id]) => (id ? factMark(id, s) : esc(s))).join('');
  const fs = lv === 3 ? 15 : 17, lh = lv === 3 ? 23 : 26;
  const sample = card(`<div style="display:flex;flex-direction:column;gap:2px;width:${lv === 3 ? 440 : 450}px">${head('Muster: eine Einladung')}<div class="b2-wrap" data-dk-box data-b2-fit="1" style="font-size:${fs}px;line-height:${lh}px;width:${lv === 3 ? 430 : 440}px">${esc(S.anrede)}<br>${sampleText}<br>${esc(S.gruss)}<br>${esc(S.von[0])}${factMark(S.von[1][1], S.von[1][0])}</div></div>` +
    `<div data-b2-legend="1" style="display:flex;flex-direction:column;gap:${lv === 3 ? 3 : 7}px;flex:1 1 auto">${X.facts.map(([id, q]) => `<div style="display:flex;align-items:center;gap:6px;background:${FACT_COL[id]};border-radius:8px;padding:2px 6px">${art(FACT_SIGN[id](lv === 3 ? 24 : 28))}<span class="b2-label" data-dk-box>${esc(q)}</span></div>`).join('')}</div>`, W, 'auto', 'data-b2-sample="1"', 'display:flex;gap:12px;padding:6px 12px', 'l2-card l2-cream');
  const zones = [zone('sample', sample)];
  const meta = {};
  if (lv === 1) {
    const note = X.notes[rng.int(0, X.notes.length - 1)];
    meta.note = note.wozu;
    const noteOrder = rng.shuffle(X.facts.map((f) => f[0]));
    const noteHtml = `<div data-dk-box data-b2-note="1" style="box-sizing:border-box;width:220px;background:#FFF8C9;border:1.6px solid ${T.ink};padding:6px 8px;display:flex;flex-direction:column;gap:5px;transform:rotate(-1.2deg)">${head('Notizzettel')}${noteOrder.map((id) => `<div style="display:flex;align-items:center;gap:5px">${art(FACT_SIGN[id](22))}${wrap(esc(note[id]), 170, 14, 17)}</div>`).join('')}</div>`;
    const gapW = 230;
    const gap = (id) => `<span data-b2-item="gap-${id}" data-b2-key="${esc(note[id])}" style="display:inline-flex;align-items:flex-end;gap:3px;vertical-align:bottom">${FACT_SIGN[id](20)}<span style="display:inline-block;width:${id === 'wer' ? 120 : gapW}px;border-bottom:2px solid ${T.ink};height:26px"></span></span>`;
    const form = `<div class="b2-wrap" data-dk-box data-b2-fit="1" style="font-size:17px;line-height:40px;width:${fw - 236}px">Liebe Eltern,<br>wir laden Sie herzlich zu unserem ${gap('wozu')} ein. Wir feiern am ${gap('wann')} ${gap('wo')}. Bitte bringen Sie ${gap('was')} mit.<br>Viele Grüße<br>Ihre ${gap('wer')}</div>`;
    zones.push(zone('fill', card(`${head('Schreibe die Einladung fertig.')}${small('Die Zeichen zeigen dir, was vom Notizzettel wohin gehört.')}<div style="display:flex;gap:14px;align-items:flex-start">${form}${noteHtml}</div>`, W, 'auto', '', 'display:flex;flex-direction:column;gap:6px;padding:6px 12px;flex:1 1 auto'), 'display:flex;flex:1 1 auto'));
  } else {
    // one full-width line per field on both levels (an address or a date needs the room)
    const rh = lv === 3 ? 34 : 42;
    const fields = X.facts.map(([id, q]) => `<div style="display:flex;align-items:center;gap:6px">${art(FACT_SIGN[id](26))}<span class="b2-label" data-dk-box style="width:150px">${esc(q)}</span>${writeRow(fw - 190, rh)}</div>`);
    const own = card(`${head('Meine Einladung')}${fieldRow('Anrede:', fw, rh)}${fields.join('')}${fieldRow('Gruß:', fw, rh)}`, W, 'auto', 'data-b2-own="1"', 'display:flex;flex-direction:column;gap:3px;padding:6px 12px;flex:1 1 auto;justify-content:space-between');
    zones.push(zone('own', own, 'display:flex;flex:1 1 auto'));
    meta.tasks = ['Muster lesen', 'Anrede'].concat(X.facts.map((f) => f[1]), ['Gruß']);
    if (lv === 3) {
      const [a, b] = take(rng, X.birthday, 2);
      const skip = X.facts[rng.int(0, X.facts.length - 1)][0];
      meta.missing = skip;
      const ta = birthdayText(a, 'Lieber Tom,', null), tb = birthdayText(b, 'Liebe Ida,', skip);
      const inv = (t, who) => `<div class="l2-card" data-dk-box data-b2-bday="${who}" style="box-sizing:border-box;width:${Math.floor((fw - 10) / 2)}px;padding:5px 8px;background:#FFFFFF">${wrap(`${esc(t.anrede)}<br>${esc(t.text)}<br>${esc(t.gruss)}${t.name ? '<br>' + esc(t.name) : ''}`, Math.floor((fw - 10) / 2) - 18, 14, 16)}</div>`;
      const opts = X.facts.map(([id, q]) => `<div data-b2-opt="${id}" data-b2-right="${id === skip ? 1 : 0}" style="display:flex;align-items:center;gap:4px">${tick(22)}${art(FACT_SIGN[id](20))}<span class="b2-label" data-dk-box style="font-size:13px">${esc(q)}</span></div>`).join('');
      zones.splice(1, 0, zone('compare', card(`${head('Vergleiche. In der zweiten Einladung fehlt etwas. Kreuze an, was fehlt.')}<div style="display:flex;gap:10px">${inv(ta, 'a')}${inv(tb, 'b')}</div><div data-b2-item="missing" data-b2-key="${skip}" style="display:flex;justify-content:space-between;gap:4px">${opts}</div>`, W, 'auto', '', 'display:flex;flex-direction:column;gap:5px;padding:6px 12px')));
    }
  }
  const extraPages = [teacherPage('Eine Einladung schreiben', [
    { label: 'So arbeitet die Klasse', text: 'Lesen Sie gemeinsam die Muster-Einladung. Die farbigen Stellen beantworten die fünf Fragen: Wer lädt ein? Wozu? Wann? Wo? Was soll man mitbringen? Achten Sie auf die Anrede mit Komma und den Gruß am Ende.' + (lv === 1 ? ' Die Kinder schreiben dann die Einladung der Klasse fertig: Die Zeichen an den Lücken zeigen, welche Angabe vom Notizzettel dorthin gehört.' : ' Dann planen die Kinder eine eigene Einladung (zum Beispiel zu ihrem Geburtstag) und schreiben sie danach schön auf eine Karte.') + (lv === 3 ? ' Vorher vergleichen sie zwei Geburtstagseinladungen und finden heraus, was in der zweiten fehlt.' : '') },
    { label: 'Hinweis zum Druck', text: 'Die Farben helfen beim Lesen; die Zeichen allein reichen aber auch, wenn Sie schwarz-weiß drucken.', small: true },
  ].concat(lv === 1 ? [{ label: 'Lösungen dieser Seite', text: (() => { const note = X.notes.find((n) => n.wozu === meta.note); return X.facts.map(([id, q]) => `${q} ${note[id]}`).join('\n'); })(), pre: true, small: true }] : [])
    .concat(lv === 3 ? [{ label: 'Lösung: Was fehlt?', text: X.facts.find((f) => f[0] === meta.missing)[1], small: true }] : []))];
  return { html: zones.join(''), meta, extraPages };
};

/* ================================================================ G2-673 Einen Brief schreiben */
MODES.brief = (lv, rng) => {
  const L = B.BRIEF[rng.int(0, B.BRIEF.length - 1)];
  const fw = W - 28;
  const letters = lv === 1 ? shuffledNot(rng, B.BRIEF_PARTS.map((p) => p[0])) : B.BRIEF_PARTS.map((p) => p[0]);
  const tag = (id) => (lv === 1 ? `<span class="b2-num" data-dk-box data-b2-tag="${id}" style="background:${T.coral}">${String.fromCharCode(65 + letters.indexOf(id))}</span>` : `<span class="b2-chipw" data-dk-box data-b2-tag="${id}" style="height:24px;font-size:13px">${esc(B.BRIEF_PARTS.find((p) => p[0] === id)[1])}</span>`);
  const lfs = 16, llh = 23;
  const line = (id, html, align = 'flex-start') => `<div data-b2-part="${id}" style="display:flex;align-items:center;gap:8px;justify-content:${align}">${html}${tag(id)}</div>`;
  const textHtml = `<div style="display:flex;align-items:center;gap:8px"><div class="b2-wrap" data-dk-box data-b2-fit="1" style="font-size:${lfs}px;line-height:${llh}px;width:330px">${L.text.map(esc).join(' ')}</div>${tag('text')}</div>`;
  const sl = `<span class="l2-sent" data-dk-box style="font-size:${lfs}px">`;
  const letter = `<div data-dk-box data-b2-letter="1" style="box-sizing:border-box;width:420px;background:#FFFFFF;border:1.6px solid ${T.ink};border-radius:4px;padding:8px 12px;display:flex;flex-direction:column;gap:6px">` +
    line('ort', `${sl}${esc(L.ort + ', ' + L.datum)}</span>`, 'flex-end') + line('anrede', `${sl}${esc(L.anrede)}</span>`) + textHtml + line('gruss', `${sl}${esc(L.gruss)}</span>`) + line('unter', `${sl}${esc(L.unter)}</span>`) + '</div>';
  const zones = [];
  if (lv === 1) {
    const match = `<div style="display:flex;flex-direction:column;gap:7px;flex:1 1 auto">${head('Wie heißen die Teile?')}${small('Schreibe den Buchstaben in das Kästchen.')}${B.BRIEF_PARTS.map(([id, nm], i) => `<div data-b2-item="p-${id}" data-b2-key="${String.fromCharCode(65 + letters.indexOf(id))}" style="display:flex;align-items:center;gap:8px">${box(36, 34)}<span class="b2-label" data-dk-box>${esc(nm)}</span></div>`).join('')}</div>`;
    zones.push(zone('letter', card(`${letter}${match}`, W, 'auto', '', 'display:flex;gap:14px;padding:8px 12px', 'l2-card l2-cream')));
    zones.push(zone('write', card(`${head('Schreibe an jemanden, den du magst.')}${small('Nach der Anrede steht ein Komma. Danach schreibst du klein weiter.')}${fieldRow('Anrede:', fw, 46)}${fieldRow('Gruß:', fw, 46)}${fieldRow('Unterschrift:', fw, 46)}`, W, 'auto', '', 'display:flex;flex-direction:column;gap:4px;padding:6px 12px;flex:1 1 auto;justify-content:space-between'), 'display:flex;flex:1 1 auto'));
  } else {
    const rules = `<div style="display:flex;flex-direction:column;gap:6px;flex:1 1 auto">${head('Das gehört in einen Brief')}${[['Ort und Datum stehen oben rechts.'], ['Nach der Anrede steht ein Komma.'], ['Danach schreibst du klein weiter.'], ['Am Ende stehen Gruß und Name.']].map(([r]) => `<div style="display:flex;align-items:flex-start;gap:6px">${art(A.svg(20, 20, `<path d="M3 11 L8 16 L17 4" fill="none" stroke="${C.codeGreen}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`))}${wrap(esc(r), 170, 14, 18)}</div>`).join('')}</div>`;
    zones.push(zone('letter', card(`${letter}${rules}`, W, 'auto', '', 'display:flex;gap:14px;padding:8px 12px', 'l2-card l2-cream')));
    // the envelope
    const ew = W - 28, eh = 330;
    const env = `<div data-dk-box data-b2-envelope="1" style="position:relative;box-sizing:border-box;width:${ew}px;height:${eh}px;background:#FFFDF6;border:2px solid ${T.ink};border-radius:6px">` +
      `<div data-dk-box style="position:absolute;right:14px;top:12px;width:62px;height:72px;box-sizing:border-box;border:2px dashed ${T.inkSoft};display:flex;align-items:center;justify-content:center"><span class="l2-small" style="color:#8A8276">Marke</span></div>` +
      `<div data-b2-sender="1" style="position:absolute;left:14px;top:12px;display:flex;flex-direction:column;gap:0"><span class="l2-small" data-dk-box style="color:#8A8276;font-size:12px;line-height:14px">Absender: dein Name und deine Adresse</span>${writeRow(250, 28)}${writeRow(250, 28)}</div>` +
      `<div style="position:absolute;left:${Math.round(ew * 0.38)}px;top:${eh - 176}px;display:flex;flex-direction:column;gap:4px">${[['Name'], ['Straße und Hausnummer'], ['Postleitzahl und Ort']].map(([t]) => `<div style="display:flex;flex-direction:column;gap:0"><span class="l2-small" data-dk-box style="color:#8A8276;font-size:12px;line-height:14px">${t}</span>${writeRow(ew * 0.58, 38)}</div>`).join('')}</div></div>`;
    zones.push(zone('envelope', card(`${head('Schreibe die Adresse auf den Umschlag.')}${env}`, W, 'auto', '', 'display:flex;flex-direction:column;gap:4px;padding:6px 12px;flex:1 1 auto;justify-content:space-between'), 'display:flex;flex:1 1 auto'));
  }
  let extra = [];
  if (lv >= 2) {
    const paper = `<div data-dk-box data-b2-letterpaper="1" style="display:flex;flex-direction:column;gap:4px;width:${W}px">` +
      `<div style="display:flex;justify-content:flex-end">${fieldRow('Ort und Datum:', 360, 46)}</div>` +
      (lv === 2 ? `<div style="display:flex;align-items:flex-end;gap:8px"><span class="l2-sent" data-dk-box style="padding-bottom:8px">Liebe / Lieber</span>${writeRow(300, 46)}<span class="l2-sent" data-dk-box style="padding-bottom:8px">,</span></div><span class="l2-sent" data-dk-box style="color:${T.inkSoft}">wie geht es dir? Mir geht es …</span>` : fieldRow('Anrede:', 420, 46)) +
      writeRows(lv === 2 ? 11 : 12, W, 46, 2) +
      (lv === 3 ? `<span class="l2-small" data-dk-box>Stelle in deinem Brief auch eine Frage.</span>` : '') +
      `${fieldRow('Gruß:', 420, 46)}${fieldRow('Unterschrift:', 420, 46)}</div>`;
    extra.push(childPage('Mein Brief', paper, 'paper'));
  }
  extra.push(teacherPage('Einen Brief schreiben', [
    { label: 'So arbeitet die Klasse', text: 'Lesen Sie gemeinsam den Musterbrief und zeigen Sie seine Teile: Ort und Datum, Anrede, Brieftext, Gruß und Unterschrift. Wichtig: Nach der Anrede steht ein Komma, und danach schreibt man klein weiter («Liebe Oma, wie geht es dir?»).' + (lv === 1 ? ' Die Kinder ordnen die Buchstaben den Teilen zu und schreiben selbst eine Anrede, einen Gruß und eine Unterschrift.' : ' Dann schreiben die Kinder einen eigenen Brief auf das Briefpapier und beschriften den Umschlag.') },
  ].concat(lv === 1 ? [{ label: 'Lösungen dieser Seite', text: B.BRIEF_PARTS.map(([id, nm]) => `${nm}: ${String.fromCharCode(65 + letters.indexOf(id))}`).join('\n'), pre: true, small: true }] : [])));
  return { html: zones.join(''), meta: { letter: L.anrede }, extraPages: extra };
};

/* ================================================================ G2-674 Ein Gedicht: Strophe, Vers und Reim */
MODES.gedicht = (lv, rng) => {
  const g = B.GEDICHTE[rng.int(0, B.GEDICHTE.length - 1)];
  const st = lv === 1 ? g.st.slice(0, 1) : g.st;
  const lines = st.flat();
  const lastWord = (l) => l.replace(/[.,!?]+$/, '').split(' ').pop();
  const fs = 18, lh = lv === 3 ? 28 : 32;
  let k = 0;
  const poem = st.map((s, si) => `<div data-b2-stanza="${si + 1}" style="display:flex;gap:8px;align-items:stretch"><div data-dk-box style="width:12px;border:2.5px solid ${T.teal};border-right:none;border-radius:6px 0 0 6px;flex-shrink:0"></div><div style="display:flex;flex-direction:column;gap:0">${s.map((l) => { k++; return `<div data-b2-vers="${k}" style="display:flex;align-items:center;gap:8px;height:${lh}px">${box(32, 28, 'data-b2-versbox="1"')}<span class="l2-sent" data-dk-box style="font-size:${fs}px;line-height:${lh}px">${esc(l)}</span></div>`; }).join('')}</div></div>`).join(`<div style="height:10px"></div>`);
  const poemCard = card(`<span class="l2-big" data-dk-box data-b2-title="1" style="font-size:22px">${esc(g.title)}</span>${poem}`, 450, 'auto', 'data-b2-poem="1"', 'display:flex;flex-direction:column;gap:4px;padding:8px 12px');
  const legend = card(`${head('Das ist …')}<div style="display:flex;flex-direction:column;gap:2px">${label('eine Strophe:')}${small('eine Gruppe von Versen; zwischen zwei Strophen ist eine Lücke', '', 'white-space:normal')}</div><div style="display:flex;flex-direction:column;gap:2px">${label('ein Vers:')}${small('eine Zeile im Gedicht', '', 'white-space:normal')}</div><div style="display:flex;flex-direction:column;gap:2px">${label('ein Reim:')}${small('zwei Wörter klingen am Ende gleich: Hund – Mund', '', 'white-space:normal')}</div>`, W - 450 - 12, 'auto', 'data-b2-legend="1"', 'display:flex;flex-direction:column;gap:8px;padding:8px 10px', 'l2-card l2-cream');
  const zones = [zone('poem', `<div style="display:flex;gap:12px;align-items:stretch">${poemCard}${legend}</div>`)];
  // the questions: how many stanzas or verses, where a word stands, what rhymes
  const vi = rng.int(0, lines.length - 1);
  const word = lastWord(lines[vi]);
  // the rhyme question never asks about the word of the «where» question (one page, two questions on one word)
  const pairs = (lv === 1 ? g.rhymes.slice(0, 2) : g.rhymes).filter((r) => !r.includes(word));
  const pair = pairs[rng.int(0, pairs.length - 1)];
  const ask = rng.int(0, 1);
  const qWord = pair[ask], aWord = pair[1 - ask];
  const q1 = lv === 1 ? ['Wie viele Verse hat die Strophe?', String(lines.length)] : ['Wie viele Strophen hat das Gedicht?', String(st.length)];
  const qHtml = [
    `<div data-b2-item="count" data-b2-key="${q1[1]}" style="display:flex;align-items:center;gap:8px">${label(q1[0])}${box(44, 36)}</div>`,
    `<div data-b2-item="where" data-b2-key="${vi + 1}" style="display:flex;align-items:center;gap:8px">${label(`In welchem Vers steht das Wort «${word}» am Ende?`)}${box(44, 36)}</div>`,
    `<div data-b2-item="rhyme" data-b2-key="${esc(aWord)}" style="display:flex;align-items:center;gap:8px">${label(`Welches Wort im Gedicht reimt sich auf «${qWord}»?`)}${writeRow(220, 42)}</div>`,
  ].join('');
  zones.push(zone('tasks', card(`${head('1. Schreibe die Nummer vor jeden Vers.')}${head('2. Male die Reimwörter in der gleichen Farbe an.')}${head('3. Beantworte die Fragen.')}${qHtml}`, W, 'auto', '', 'display:flex;flex-direction:column;gap:6px;padding:6px 12px')));
  const meta = { poem: g.title, word, rhyme: qWord };
  if (lv === 3) {
    const [r1, r2] = g.third;
    const rowEnd = (w) => `<div style="display:flex;align-items:flex-end;gap:6px">${writeRow(W - 28 - 100, 38)}<span class="l2-sent" data-dk-box style="width:90px;padding-bottom:6px;color:${T.coral}">${esc(w)}</span></div>`;
    zones.push(zone('third', card(`${head('Schreibe eine dritte Strophe. Die Reimwörter stehen schon am Ende.')}${[r1[0], r1[1], r2[0], r2[1]].map(rowEnd).join('')}`, W, 'auto', '', 'display:flex;flex-direction:column;gap:2px;padding:6px 12px;flex:1 1 auto;justify-content:space-between'), 'display:flex;flex:1 1 auto'));
  } else {
    zones.push(zone('picture', drawBox(W, lv === 1 ? 150 : 110, 'Male ein Bild zum Gedicht.', '', 'flex:1 1 auto'), 'display:flex;flex:1 1 auto'));
  }
  const extraPages = [teacherPage('Ein Gedicht: Strophe, Vers und Reim', [
    { label: 'So arbeitet die Klasse', text: 'Lesen Sie das Gedicht zweimal vor. Klären Sie die Wörter Strophe, Vers und Reim am Gedicht: Eine Strophe ist eine Gruppe von Versen (zwischen zwei Strophen ist eine Lücke), ein Vers ist eine Zeile, Reimwörter klingen am Ende gleich. Die Kinder nummerieren die Verse, malen die Reimpaare in gleichen Farben an und beantworten die Fragen. In diesem Gedicht reimen sich immer zwei Verse, die untereinander stehen (Paarreim).' + (lv === 3 ? ' Für die dritte Strophe stehen die Reimwörter schon am Ende der Zeilen.' : '') },
    { label: 'Lösungen dieser Seite', text: `${q1[0]} ${q1[1]}\nDas Wort «${word}» steht am Ende von Vers ${vi + 1}.\nAuf «${qWord}» reimt sich «${aWord}».\nReimpaare: ${(lv === 1 ? g.rhymes.slice(0, 2) : g.rhymes).map((r) => r.join(' – ')).join(', ')}`, pre: true, small: true },
  ])];
  return { html: zones.join(''), meta, extraPages };
};

/* ================================================================ G2-675 Ein Gedicht auswendig lernen */
MODES.auswendig = (lv, rng) => {
  const g = B.MERKGEDICHTE[rng.int(0, B.MERKGEDICHTE.length - 1)];
  const st = lv === 1 ? g.st.slice(0, 1) : g.st;
  const cw = Math.floor((W - 12) / 2);
  const lh = lv === 1 ? 48 : lv === 2 ? 36 : 32, fs = lv === 1 ? 17 : 15, lh3 = lv === 3 ? 27 : lh;
  const ul = (s) => `<span data-b2-stress="1" style="text-decoration:underline;text-decoration-thickness:2.5px;text-underline-offset:3px;text-decoration-color:${T.coral}">${esc(s)}</span>`;
  const stressed = (a, w, sw) => lv === 3 ? a.split(' ').map((x) => (x === sw ? ul(x) : esc(x))).join(' ') + ' ' + ul(w.replace(/[.,!?]+$/, '')) + esc(w.slice(w.replace(/[.,!?]+$/, '').length)) : esc(a + ' ' + w);
  const full = st.map((s) => s.map(([a, w, p, sw]) => `<span class="l2-sent" data-dk-box style="font-size:${fs}px;line-height:${lh}px">${stressed(a, w, sw)}</span>`).join('')).join('<div style="height:8px"></div>') + (lv === 3 ? small('Die unterstrichenen Wörter betonst du.', '', 'margin-top:3px') : '');
  // a picture that reads only when big (the nose) gets a taller row
  const BIG = { 'body parts/nose': 16 };
  const pics = st.map((s) => s.map(([a, w, p]) => `<div style="display:flex;align-items:center;gap:6px;height:${lh + (BIG[p] || 0)}px"><span class="l2-sent" data-dk-box style="font-size:${fs}px;line-height:${lh}px">${esc(a)}</span>${picBox(p, Math.max(30, lh - 4) + (BIG[p] || 0))}</div>`).join('')).join('<div style="height:8px"></div>');
  const first = (a) => a.split(' ').slice(0, 2).join(' ');
  const starts = st.map((s) => s.map(([a]) => `<div style="display:flex;align-items:flex-end;gap:6px;height:${lh3}px"><span class="l2-sent" data-dk-box style="font-size:${fs}px;line-height:${lh3}px">${esc(first(a))}</span><span style="flex:1 1 auto;border-bottom:2px dotted ${T.inkSoft};margin-bottom:9px"></span></div>`).join('')).join('<div style="height:8px"></div>');
  const ver = (n, t, html) => card(`<div style="display:flex;align-items:center;gap:6px">${num(n)}${head(t)}</div>${html}`, cw, 'auto', `data-b2-version="${n}"`, 'display:flex;flex-direction:column;gap:0;padding:6px 10px');
  const stairs = A.stairs(lv === 1 ? 300 : 270, lv === 1 ? 150 : 120);
  const stairsHtml = `<div data-dk-box data-b2-stairs="1" style="display:flex;flex-direction:column;gap:2px;width:${cw}px">${head('Meine Lern-Treppe')}<div style="position:relative;width:${lv === 1 ? 300 : 270}px;height:${lv === 1 ? 150 : 120}px;line-height:0">${stairs.svg}</div><div style="display:flex;flex-direction:column;gap:3px">${B.TREPPE.map((t, i) => `<div style="display:flex;align-items:center;gap:6px">${tick(22)}<span class="b2-label" data-dk-box style="font-size:14px">${i + 1}. ${esc(t)}</span></div>`).join('')}</div></div>`;
  const zones = [zone('top', `<div style="display:flex;gap:12px;align-items:stretch">${ver(1, 'Lies das Gedicht: ' + g.title, full)}${ver(2, 'Sprich mit Bildern', pics)}</div>`), zone('bottom', `<div style="display:flex;gap:12px;align-items:flex-start">${ver(3, 'Sprich mit den Anfangswörtern', starts)}${stairsHtml}</div>`)];
  if (lv === 1) zones.splice(1, 0, zone('picture', drawBox(W, 120, 'Male ein Bild zur Strophe.', '', 'flex:1 1 auto'), 'display:flex;flex:1 1 auto'));
  if (lv === 3) {
    const checks = ['laut und deutlich', 'langsam', 'eine kleine Pause am Ende jedes Verses', 'die Zuhörer anschauen', 'die unterstrichenen Wörter betonen'];
    zones.push(zone('vortrag', card(`${head('Mein Vortrag: Das Partnerkind kreuzt an.')}<div style="display:grid;grid-template-columns:1fr 1fr;gap:4px 12px">${checks.map((c) => `<div style="display:flex;align-items:center;gap:6px">${tick(22)}<span class="b2-label" data-dk-box style="font-size:14px">${esc(c)}</span></div>`).join('')}</div>`, W, 'auto', '', 'display:flex;flex-direction:column;gap:4px;padding:6px 12px', 'l2-card l2-cream')));
  }
  const extraPages = [teacherPage('Ein Gedicht auswendig lernen', [
    { label: 'So arbeitet die Klasse', text: 'Das Gedicht steht dreimal auf dem Blatt: ganz, mit Bildern statt der letzten Wörter und nur mit den Anfangswörtern. Die Kinder lernen Stufe für Stufe: zuerst lesen sie das Gedicht mehrmals laut, dann sprechen sie es mit Hilfe der Bilder, dann nur mit den Anfangswörtern, zum Schluss ganz frei. Jede geschaffte Stufe kreuzen sie auf der Lern-Treppe an. Am besten lernen sie an mehreren Tagen ein bisschen.' + (lv === 3 ? ' Am Ende tragen sie das Gedicht vor; ein Partnerkind kreuzt an, worauf es geachtet hat. Die unterstrichenen Wörter sind die Betonungszeichen: Diese Wörter spricht das Kind etwas kräftiger.' : '') },
    { label: 'Das Gedicht', text: `${g.title}\n` + st.map((s) => s.map(([a, w]) => a + ' ' + w).join('\n')).join('\n\n'), pre: true, read: true },
  ])];
  return { html: zones.join(''), meta: { poem: g.title }, extraPages };
};

/* ================================================================ the page check */
function b2VerifyInPage() {
  const f = [];
  const R = document.querySelector('[data-dk^="b2-"]');
  if (!R) return ['no lit-de-2b root'];
  const rect = (e) => e.getBoundingClientRect();
  const all = (sel) => [...document.querySelectorAll(sel)];
  // pictures: 30 px or more (a leaf of the drawn leaf pile is part of one picture)
  all('[data-ws-content] img, [data-lcs-extra-page] img').forEach((im) => { if (im.hasAttribute('data-b2-leaf')) return; if (rect(im).width < 30) f.push(`a picture ${Math.round(rect(im).width)} px wide`); });
  all('[data-b2-leafpile]').forEach((p) => { if (rect(p).width < 50) f.push('the leaf pile is too small'); });
  // one-line texts stay inside their box
  R.querySelectorAll('.l2-sent, .l2-big, .l2-head, .b2-label, .b2-chipw, .b2-optw').forEach((s) => { const ws = getComputedStyle(s).whiteSpace; if (ws !== 'nowrap') return; const box = s.parentElement.closest('[data-dk-box]') || R; if (rect(s).right > rect(box).right + 1 || s.scrollWidth > s.clientWidth + 1) f.push(`a text runs out of its box: "${s.textContent.slice(0, 30)}"`); });
  // a wrapping text never overflows its fixed box (it is clipped, so the check must measure it)
  all('[data-b2-fit]').forEach((e) => { if (e.scrollHeight > e.clientHeight + 1 || e.scrollWidth > e.clientWidth + 1) f.push(`a text does not fit its box: "${e.textContent.slice(0, 30)}"`); });
  // drawings stay inside their own svg
  all('svg[data-lcs-prim="sk-art"]').forEach((s) => { if (s.parentElement && s.parentElement.closest('svg')) return; let b; try { b = s.getBBox(); } catch (e) { return; } const w = +s.getAttribute('width'), h = +s.getAttribute('height'); if (b.width && (b.x < -1.5 || b.y < -1.5 || b.x + b.width > w + 1.5 || b.y + b.height > h + 1.5)) f.push(`a drawing runs out of its frame (${s.getAttribute('data-b2-sign') || s.getAttribute('data-b2-scene') || 'svg'}: ${Math.round(b.x)},${Math.round(b.y)} ${Math.round(b.width)}x${Math.round(b.height)} in ${w}x${h})`); });
  // closed items: a key; a choice group with exactly one right option (or one key per option where several are right)
  R.querySelectorAll('[data-b2-item]').forEach((it) => {
    if (!it.dataset.b2Key) f.push(`${it.dataset.b2Item}: no key`);
    const o = [...it.querySelectorAll('[data-b2-opt]')];
    if (!o.length) return;
    if (it.querySelector('[data-b2-group]')) { it.querySelectorAll('[data-b2-group]').forEach((g) => { const r = [...g.querySelectorAll('[data-b2-opt]')].filter((x) => x.dataset.b2Right === '1'); if (r.length !== 1 || r[0].dataset.b2Opt !== g.dataset.b2Gkey) f.push(`${it.dataset.b2Item}: group ${g.dataset.b2Group} has not one right option`); }); }
    else if (it.hasAttribute('data-b2-multi')) { if (o.map((x) => x.dataset.b2Right).join('') !== it.dataset.b2Key) f.push(`${it.dataset.b2Item}: the key does not match the options`); }
    else if (o.filter((x) => x.dataset.b2Right === '1').length !== 1) f.push(`${it.dataset.b2Item}: not one right option`);
  });
  // the extra pages: the teacher's text 15 px or more, and nothing of any extra page under its footer
  all('[data-lcs-extra-page]').forEach((pg) => {
    const foot = pg.querySelector('.ws-foot');
    const c = pg.querySelector('[data-b2-teacherpage], [data-b2-childpage]');
    if (!c) return;
    const low = Math.max(...[...c.querySelectorAll('*')].map((e) => rect(e).bottom).concat(rect(c).bottom));
    if (foot && low > rect(foot).top - 2) f.push(`an extra page runs into its footer (${c.dataset.b2Childpage || 'teacher'})`);
    c.querySelectorAll('[data-b2-teacher]').forEach((t) => { if (parseFloat(getComputedStyle(t).fontSize) < 15) f.push('teacher text below 15 px'); });
    if (c.dataset.b2Childpage === 'cards') { const cards = [...c.querySelectorAll('[data-b2-card]')].map(rect); for (let i = 0; i < cards.length; i++) for (let j = i + 1; j < cards.length; j++) { const a = cards[i], b = cards[j]; if (Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1) f.push('two cut-out cards overlap'); } }
  });
  return f;
}

/** makeLitDe2bType({ id, slug, mode, exerciseType, i18n }) */
function makeLitDe2bType({ id, slug, mode, exerciseType, i18n, printTitle }) {
  if (!MODES[mode]) throw new Error('lit-de-2b: unknown mode ' + mode);
  return {
    id, slug, gradeBand: 'G2', assetClass: 'icon-placement', exerciseType,
    themeAxis: { applicable: false },
    onlyLocales: ['de'],
    difficulty: { 1: {}, 2: {}, 3: {} },
    i18n,
    // (Stage F-5, 2026-12-08) the unit check's cards and writing tasks (de-checks.js); the page build is untouched
    ...require('./de-checks.js').hooks(id),
    ...(printTitle ? { printTitle } : {}),
    b2Mode: mode,
    build({ difficulty: lv, locale }, ctx) {
      const L = String(locale || 'en').slice(0, 2);
      if (L !== 'de') throw new Error(`${id}: printed in German only (no ${locale} page; the type teaches a German Deutsch lesson)`);
      const level = Number(lv) || 2;
      const out = MODES[mode](level, ctx.rng, ctx);
      return {
        bodyHtml: `<style>${DK.CSS}${CSS}</style><div class="dk-root" data-ws-content data-dk="b2-${mode}" data-b2-level="${level}" style="justify-content:space-between;gap:10px">${out.html}</div>`,
        meta: { mode, level, ...out.meta },
        ...(out.extraPages ? { extraPages: out.extraPages } : {}),
      };
    },
    levelSetWords(meta) { return Object.entries(meta).filter(([k]) => !['mode', 'level'].includes(k)).flatMap(([k, v]) => [].concat(v).map((x) => k + ':' + x)); },
    async verify(page) {
      return [].concat(await page.evaluate(DK.dkVerifyInPage), await page.evaluate(b2VerifyInPage));
    },
  };
}

module.exports = { makeLitDe2bType, MODES, b2VerifyInPage, teacherPage, CSS, rotScene };
