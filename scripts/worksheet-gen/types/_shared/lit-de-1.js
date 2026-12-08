/**
 * lit-de-1.js — the eleven German Klasse-1 Deutsch pages of Batch DE-1 that are not Fibel sheets (Daily Teaching System
 * Stage F-3, 2026-11-29; the lines of LINES-de-1.md). One mode each:
 *   G1-679 regeln     Gesprächsregeln für unsere Klasse         four rule cards (Sitzkreis), keywords to trace, a traffic
 *                                                               light per rule, six pictures: where does a child keep a rule?
 *   G1-680 portrait   Meine Sprachen: das Sprachenporträt       the outline of a child, a colour legend, Hallo in six languages
 *   G1-683 schieber   Ma, mi, la, li: die ersten Silben lesen   a Silbenschieber (M, L and a strip a/i), syllables to read with
 *                                                               a Silbenbogen to trace, words of M A L I joined to pictures
 *   G1-685 bws        Buchstabe, Wort und Satz                  cards of letters, words and sentences sorted by colour; count
 *                                                               the words of a sentence; copy a sentence with its gaps
 *   G1-687 hoeren     Eine Geschichte hören und verstehen       the teacher reads (text on the teacher's strip): tick who and
 *                                                               what was in the story, two picture questions, draw the end
 *   G1-692 gedicht    Ein Gedicht auswendig sprechen            a winter poem in Paarreim with a picture beside each line,
 *                                                               the poem with pictures for its rhyme words, rhyme pairs to
 *                                                               colour, the poem with only one picture a line, a drawing
 *   G1-696 kino       Bilderbuchkino: Bild, Text und Ton        four pictures of the story joined to their sounds, what the
 *                                                               picture shows and the text does not say, a sound of one's own
 *   G1-699 laute      Deutlich sprechen: b oder p, d oder t, g oder k?   the hand before the mouth, pictures with the two
 *                                                               letters to circle (first sound; then the sound in the middle)
 *   G1-700 malen      Zu einer Geschichte malen                 the teacher reads a text that describes a place: tick what was
 *                                                               in it, draw the place, write two words
 *   G1-708 satz       Einen Satz zu einem Bild schreiben        four action pictures, a starter and a word store, then free
 *   G1-709 nomen      Nomen schreibt man groß                   twelve cards in small letters, the Begleiterprobe, write the
 *                                                               nouns with der, die, das; copy small-letter sentences rightly
 * Talk and listening pages support a classroom routine: the teacher's part says what the class does, and nothing on the
 * child's part is a test the child cannot do alone. A read-aloud text is printed on the teacher's strip under a cut line.
 * A word printed for the child to read or write passes the reading scope of the lesson's stage (fibel-de-scope.js).
 * German only; themeless; PDF only. Built on the Batch K CSS and page check (dk-kinder.js), the Fibel word drawing
 * (fibel-de.js textSvg), the tracing primitives, and the figure set of dk-social-k-art.js; none of those files is edited.
 */
'use strict';
const TOK = require('../../primitives/_tokens.js');
const DK = require('./dk-kinder.js');
const { strokeWordLane, writingRow } = require('../../primitives/trace-path.js');
const F = require('./fibel-de.js');
const S = require('./fibel-de-scope.js');
const A = require('./lit-de-1-art.js');
const ART = require('./fibel-de-art.js');
const B = require('../../data/literacy/lit-de-1.js');
const FB = require('../../data/literacy/fibel-de.js');

const T = TOK.color;
const W = 675;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const f1 = (n) => (Math.round(n * 10) / 10).toString();
const src = (p) => { const i = p.indexOf('/'); return require('../../image-cache/resolve.js').fileUri(p.slice(0, i), p.slice(i + 1)); };
const plain = S.plain;
const MODES = {};
/** the reading stage of each mode's lesson (a word printed for the child passes it) */
const STAGE = { regeln: 0, portrait: 0, schieber: 2, bws: 3, hoeren: 4, gedicht: 7, kino: 10, laute: 12, malen: 12, satz: 19, nomen: 19 };

/* ================================================================ the kit */
const CSS = `
.ld-cell{box-sizing:border-box;display:flex;align-items:center;justify-content:center;background:${T.cream};border:2px solid #F0E4CB;border-radius:12px;position:relative;flex-shrink:0}
.ld-white{background:#FFFFFF}
.ld-teach{display:block;box-sizing:border-box;font-family:'Nunito',sans-serif;font-weight:700;font-size:11px;line-height:14px;color:#6E675D}
.ld-label{display:block;font-family:'Baloo 2',cursive;font-weight:700;font-size:15px;line-height:18px;color:${T.teal};white-space:nowrap}
.ld-hello{display:block;font-family:'Baloo 2',cursive;font-weight:700;font-size:19px;line-height:22px;color:${T.ink};white-space:nowrap}
.ld-poem{display:block;font-family:'Nunito',sans-serif;font-weight:800;font-size:19px;line-height:24px;color:${T.ink};white-space:nowrap}
.ld-tick{box-sizing:border-box;display:block;width:26px;height:26px;border:2.5px solid ${T.ink};border-radius:5px;background:#FFFFFF;flex-shrink:0}
.ld-draw{box-sizing:border-box;display:block;background:#FFFFFF;border:2.5px dashed ${T.coral};border-radius:12px;flex-shrink:0}
.ld-row{display:flex;align-items:center;gap:8px}
.ld-col{display:flex;flex-direction:column;align-items:center;gap:6px}
[data-ld-zone]{flex-shrink:0}
`;
const cell = (inner, w, h, attrs = '', style = '', cls = 'ld-cell') => `<div class="${cls}" data-dk-box${attrs ? ' ' + attrs : ''} style="width:${typeof w === 'number' ? w + 'px' : w};height:${typeof h === 'number' ? h + 'px' : h};${style}">${inner}</div>`;
const col = (inner, gap = 6, extra = '') => `<div class="ld-col" style="gap:${gap}px;${extra}">${inner}</div>`;
const row = (inner, gap = 8, extra = '') => `<div class="ld-row" style="gap:${gap}px;${extra}">${inner}</div>`;
const tick = (attrs = '') => `<span class="ld-tick" data-dk-box${attrs ? ' ' + attrs : ''}></span>`;
const img = (p, px, attrs = '') => `<img class="ws-icon" src="${src(p)}" alt="" style="width:${px}px;height:${px}px;display:block;object-fit:contain"${attrs ? ' ' + attrs : ''}>`;
const art = (s, attrs = '') => `<div data-dk-box${attrs ? ' ' + attrs : ''} style="line-height:0;flex-shrink:0">${s}</div>`;
const label = (s, attrs = '') => `<span class="ld-label" data-dk-box data-ld-teacher="${esc(s)}"${attrs ? ' ' + attrs : ''}>${esc(s)}</span>`;
const dot = (attrs = '') => `<div data-dk-box ${attrs} style="line-height:0;flex-shrink:0">${ART.dotSvg(13)}</div>`;
/** a writing row (school ruling) of w x h */
const writeRow = (w, h = 54, attrs = '') => `<div data-dk-box data-dk-writerow="1"${attrs ? ' ' + attrs : ''} style="line-height:0;flex-shrink:0">${writingRow({ w, h, glyphH: Math.round(h * 0.6), xHeight: true }).svg}</div>`;
/** a word or sentence to READ (Druckschrift strokes with Silbenbögen), fitted into maxW */
function readFit(text, maxW, capH = 22, o = {}) {
  for (let c = capH; c >= 13; c--) { const r = F.readWord(text, { capH: c, sentence: /\s/.test(text), ...o }); if (r.w <= maxW) return r; }
  return F.readWord(text, { capH: 13, sentence: /\s/.test(text), ...o });
}
/** the teacher's strip: under a cut line, small print, the text the teacher reads aloud and what the class does */
function teacherStrip(title, text, note) {
  const scissors = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="14" viewBox="0 0 18 14" style="display:block"><circle cx="4" cy="3.5" r="2.6" fill="none" stroke="${T.inkSoft}" stroke-width="1.4"/><circle cx="4" cy="10.5" r="2.6" fill="none" stroke="${T.inkSoft}" stroke-width="1.4"/><path d="M6 5 L17 11 M6 9 L17 3" stroke="${T.inkSoft}" stroke-width="1.4" stroke-linecap="round"/></svg>`;
  return `<div data-ld-zone="teacher" data-dk-box data-ld-teacherstrip="1" style="width:${W}px;box-sizing:border-box;padding:0 4px;position:relative">` +
    `<div style="display:flex;align-items:center;gap:6px;height:16px"><div style="line-height:0">${scissors}</div><div style="flex:1 1 auto;border-top:2px dashed ${T.grid}"></div></div>` +
    `<span class="ld-teach" data-ld-teacher="1" style="font-weight:800;color:${T.teal}">Für die Lehrkraft (vor dem Kopieren abschneiden oder umknicken): ${esc(title)}</span>` +
    `<span class="ld-teach" data-ld-teacher="1" data-ld-readaloud="1">${esc(text)}</span>` + (note ? `<span class="ld-teach" data-ld-teacher="1" style="margin-top:2px;font-style:italic">${esc(note)}</span>` : '') + '</div>';
}
/**
 * The teacher's page: a page of its own after the child's page (the same PDF), the read-aloud text in 12 pt, what the
 * class does, the key. parts: [{ text, readAloud?, small?, label? }].
 */
function teacherPage(title, parts) {
  const body = parts.map((x) => (x.label ? `<div style="font-family:'Baloo 2',cursive;font-weight:700;font-size:17px;line-height:22px;color:${T.teal}" data-ld-teacherlabel="1">${esc(x.label)}</div>` : '') +
    `<div data-ld-teacher="1"${x.readAloud ? ' data-ld-readaloud="1"' : ''} style="font-family:'Nunito',sans-serif;font-weight:${x.readAloud ? 600 : 700};font-size:${x.small ? 15 : 16}px;line-height:${x.small ? 21 : 25}px;color:${x.readAloud ? T.ink : '#5E574D'}${x.pre ? ';white-space:pre-line' : ''}">${esc(x.text)}</div>`).join('');
  return { title: 'Für die Lehrkraft: ' + title, bodyHtml: `<div data-ld-teacherpage="1" style="display:flex;flex-direction:column;gap:10px;width:${W}px;padding-top:6px">${body}</div>` };
}
/** a zone that takes the height the page leaves (never below min): its grid rows share it */
const fillGrid = (cols, rows, minRow, gap = 10, extra = '') => `display:grid;grid-template-columns:repeat(${cols},minmax(0,1fr));grid-template-rows:repeat(${rows},minmax(${minRow}px,1fr));gap:${gap}px;width:${W}px;flex:1 1 auto;min-height:${rows * minRow + (rows - 1) * gap}px;${extra}`;
/** a picture that fills its cell (never larger than max) */
const fluidImg = (p, max, attrs = '') => `<div class="fd-fluid"><img class="ws-icon" src="${src(p)}" alt="" style="width:${max}px;height:${max}px;display:block;object-fit:contain"${attrs ? ' ' + attrs : ''}></div>`;

/* ================================================================ G1-679 Gesprächsregeln */
MODES.regeln = (lv, rng) => {
  const v = Math.floor(rng.next() * 6);
  // the six pictures to judge: 2, 3 or 4 keep a rule (never always three); each kind once, a kind may come twice in
  // another look when one side needs four
  const nKeep = rng.pick([2, 3, 3, 4]);
  const K = B.JUDGE.filter((j) => j.keeps), Bk = B.JUDGE.filter((j) => !j.keeps);
  const take = (pool, n) => { const out = rng.shuffle(pool.slice()); while (out.length < n) out.push(rng.pick(pool)); return out.slice(0, n); };
  const chosen = rng.shuffle(take(K, nKeep).concat(take(Bk, 6 - nKeep)));
  const cardW = Math.floor((W - 12) / 2);
  const sceneH = lv === 1 ? 190 : lv === 2 ? 112 : 86;
  const cards = B.RULES.map((r, k) => {
    const scene = art(A.talkScene(r.id, lv === 1 ? cardW - 20 : cardW - 86, sceneH, v + k), `data-ld-rulescene="${r.id}"`);
    const light = lv >= 2 ? art(A.ampel(44, sceneH - 10), `data-ld-light="${r.id}"`) : '';
    const word = lv >= 2 ? `<div data-dk-box data-ld-keyword="${esc(r.word)}" style="line-height:0">${strokeWordLane({ text: r.word, w: cardW - 20, h: 50, glyphH: 30, reps: 1, stack: true, modelless: true, padLeft: 10 }).svg}</div>` : '';
    return cell(col(row(scene + light, 10, 'justify-content:space-between;width:100%') + word, 4), cardW, 'auto', `data-ld-rule="${r.id}"`, 'padding:6px 8px', 'ld-cell ld-white');
  });
  let own = '';
  if (lv === 3) own = cell(`<div class="ld-draw" data-dk-box data-ld-ownrule="1" style="flex:1 1 auto;height:78px"></div>` + art(A.ampel(36, 76), 'data-ld-light="own"'), W, 'auto', 'data-ld-rule="own"', 'gap:16px;padding:6px 10px;justify-content:space-between', 'ld-cell ld-white');
  const perRow = 3, jw = Math.floor((W - (perRow - 1) * 10) / perRow), jh = lv === 1 ? 128 : 120;
  const judge = chosen.map((j, i) => cell(art(A.talkScene(j.id, jw - 10, jh, v + i + 1)), jw, 'auto', `data-ld-judge="${i}" data-ld-kind="${j.id}" data-ld-keeps="${j.keeps ? 1 : 0}"`, 'padding:4px', 'ld-cell')).join('');
  const html = `<div data-ld-zone="rules" style="${fillGrid(2, 2, sceneH + 20, 10)}">${cards.join('')}</div>` + own +
    `<div data-ld-zone="judge" style="display:grid;grid-template-columns:repeat(${perRow},${jw}px);gap:10px;width:${W}px">${judge}</div>`;
  return { html, meta: { judge: chosen.map((j) => j.id), keeps: chosen.filter((j) => j.keeps).length } };
};

/* ================================================================ G1-680 Sprachenporträt */
MODES.portrait = (lv, rng) => {
  const others = rng.shuffle(B.HELLO.slice()).slice(0, 5);
  const hellos = [{ lang: 'Deutsch', hello: 'Hallo' }].concat(others);
  const bodyH = lv === 3 ? 460 : lv === 2 ? 500 : 530;
  const body = art(A.bodyOutline(Math.round(bodyH * 0.68), bodyH), 'data-ld-portrait="1"');
  const legendRows = Array.from({ length: 5 }, (_, k) => row(`<div data-dk-box data-ld-swatch="${k}" style="width:46px;height:38px;box-sizing:border-box;border:2.5px solid ${T.ink};border-radius:6px;background:#FFFFFF;flex-shrink:0"></div>` + (lv === 1 ? `<div data-dk-box data-ld-teacherline="${k}" style="width:190px;height:34px;border-bottom:2px solid ${T.grid};flex-shrink:0"></div>` : writeRow(200, 52, `data-ld-name="${k}"`)), 10, 'justify-content:flex-start'));
  const legend = col(legendRows.join(''), lv === 1 ? 34 : 26, 'align-items:flex-start;justify-content:center');
  const frame = lv === 3 ? `<div data-ld-zone="frame" class="ld-row" style="gap:8px;align-items:flex-end;width:${W}px;justify-content:flex-start;padding-left:6px;box-sizing:border-box">${readFit('Ich spre-che', 200, 22).html}${writeRow(W - 230, 52, 'data-ld-ichspreche="1"')}</div>` : '';
  const bubbles = hellos.map((h) => col(`<div data-dk-box data-ld-hello="${esc(h.hello)}" style="box-sizing:border-box;border:2.5px solid ${T.teal};border-radius:16px;background:#FFFFFF;padding:6px 10px;min-width:96px;display:flex;justify-content:center"><span class="ld-hello">${esc(h.hello)}</span></div>` + `<span class="ld-teach" data-dk-box data-ld-teacher="${esc(h.lang)}" style="text-align:center">${esc(h.lang)}</span>`, 3)).join('');
  const html = `<div data-ld-zone="portrait" data-dk-box class="ld-cell ld-white" style="display:flex;gap:28px;width:${W}px;align-items:center;justify-content:center;flex:1 1 auto;padding:8px">${body}${legend}</div>` + frame +
    `<div data-ld-zone="hello" style="display:flex;justify-content:space-between;width:${W}px">${bubbles}</div>`;
  return { html, meta: { hello: hellos.map((h) => h.lang) } };
};

/* ================================================================ G1-683 Silbenschieber */
MODES.schieber = (lv, rng) => {
  const X = B.SCHIEBER;
  const cons = X.consonants[lv];
  const glyph = (t, capH) => F.textSvg(t, { capH }).svg;
  const sH = lv === 3 ? 124 : 170;
  const slider = cons.map((c) => cell(`<div style="display:flex;align-items:center;gap:8px">` + art(glyph(c, Math.round(sH * 0.5)), `data-ld-cons="${c}"`) +
    `<div data-dk-box data-ld-window="1" style="width:${Math.round(sH * 0.58)}px;height:${Math.round(sH * 0.74)}px;box-sizing:border-box;border:2.5px dashed ${T.coral};border-radius:6px;background:#FFFFFF"></div></div>`, Math.round(sH * 1.5), sH, `data-ld-slider="${c}"`, 'padding:6px', 'ld-cell ld-white')).join('');
  const strip = `<div data-dk-box data-ld-strip="1" style="box-sizing:border-box;width:${Math.round(sH * 0.6)}px;border:2px dashed ${T.ink};border-radius:4px;display:flex;flex-direction:column;align-items:center;gap:8px;padding:8px 0;background:#FFFFFF">${X.vowels.map((v) => art(glyph(v, Math.round(sH * 0.36)), `data-ld-vowel="${v}"`)).join('')}</div>`;
  const top = `<div data-ld-zone="slider" style="display:flex;flex-direction:column;align-items:center;gap:4px;width:${W}px"><div style="display:flex;align-items:center;justify-content:center;gap:28px">${slider}${strip}</div><span class="ld-teach" data-ld-teacher="window" style="font-size:12px">Für die Lehrkraft: Das Fenster neben dem Buchstaben schneidet die Lehrkraft vor (Cutter).</span></div>`;
  // the syllable rows: each syllable with a dashed Silbenbogen to trace under it
  const capH = lv === 3 ? 34 : 46;
  const rows = rng.shuffle(X.rows[lv].map((r) => rng.shuffle(r.slice())));
  const syl = (s) => { const r = F.textSvg(s, { capH }); const w = r.w; return `<div data-dk-box data-fd-read="${esc(s)}" style="display:flex;flex-direction:column;align-items:center;line-height:0">${r.svg}<svg xmlns="http://www.w3.org/2000/svg" width="${f1(w)}" height="18" viewBox="0 0 ${f1(w)} 18" style="display:block" data-ld-tracearc="1"><path d="M3 3 Q${f1(w / 2)} 20 ${f1(w - 3)} 3" fill="none" stroke="${T.grid}" stroke-width="2.8" stroke-dasharray="5 4" stroke-linecap="round"/></svg></div>`; };
  const sylRows = rows.map((r) => `<div data-ld-sylrow="1" style="display:flex;justify-content:space-around;align-items:flex-end;width:${W}px">${r.map(syl).join('')}</div>`).join('');
  let match = '', names_ = '';
  const meta = { cons, rows: rows.map((r) => r.join(' ')) };
  if (lv === 3) {
    const words = rng.shuffle(X.words.slice()), pics = rng.shuffle(words.map(plain));
    match = F.matchZoneFor(words, pics, 3).html;
    const names = rng.shuffle(X.names.slice()).slice(0, 3);
    // the names sit in the syllable card under a dashed line, apart from the pictures (a name is never read as a picture's label)
    names_ = `<div data-ld-names="1" style="display:flex;justify-content:space-around;width:${W - 40}px;border-top:2px dashed ${T.grid};padding-top:12px">${names.map((n) => readFit(n, 200, 30).html).join('')}</div>`;
    meta.words = words; meta.names = names;
  }
  const html = top + `<div data-ld-zone="sylls" data-dk-box class="ld-cell ld-white" style="display:flex;flex-direction:column;justify-content:space-evenly;gap:14px;width:${W}px;flex:1 1 auto;padding:8px 0;align-items:center">${sylRows}${names_}</div>` + match;
  return { html, meta };
};

/* ================================================================ G1-685 Buchstabe, Wort und Satz */
MODES.bws = (lv, rng) => {
  const X = B.BWS;
  const kinds = lv === 1 ? ['buchstabe', 'wort'] : ['buchstabe', 'wort', 'satz'];
  const counts = lv === 1 ? [6, 6] : lv === 2 ? [4, 5, 3] : [3, 3, 3];
  // never always the same number of each kind: move one card at random (levels 1-2)
  if (lv < 3 && rng.next() < 0.5) { const a = Math.floor(rng.next() * counts.length), b = (a + 1) % counts.length; counts[a]++; counts[b]--; }
  // level 3: the three sentences to count first (three and four words on every copy, review 2026-11-29), the cards take
  // the other sentences (a sentence on a card is never counted)
  const len = (x) => x.split(' ').length;
  let countSS = null;
  if (lv === 3) { const sh = rng.shuffle(X.count.slice()); const three = sh.filter((x) => len(x) === 3), four = sh.filter((x) => len(x) === 4); countSS = rng.shuffle([three[0], four[0], rng.next() < 0.5 ? three[1] : four[1]]); }
  const pool = { buchstabe: rng.shuffle(X.letters.slice()), wort: rng.shuffle(X.words.slice()), satz: rng.shuffle(X.sentences.filter((x) => !(countSS || []).includes(x))) };
  const cards = rng.shuffle(kinds.flatMap((k, i) => pool[k].slice(0, counts[i]).map((t) => ({ t, k }))));
  const disk = (c) => A.svg(26, 26, `<circle cx="13" cy="13" r="11" fill="${c}" stroke="#3A3530" stroke-width="1.4"/>`);
  const SWATCH = { buchstabe: disk('#D9534F'), wort: disk('#4A7BD0'), satz: disk('#6BB36B') };
  const NAME = { buchstabe: 'Buchstabe', wort: 'Wort', satz: 'Satz' };
  const bw = Math.floor((W - (kinds.length - 1) * 12) / kinds.length);
  const heads = kinds.map((k) => cell(row(art(ART.conceptSymbol(k, 40), `data-ld-symbol="${k}"`) + col(label(NAME[k]) + art(SWATCH[k], `data-ld-swatch="${k}"`), 3), 10), bw, 76, `data-ld-box="${k}"`, 'padding:4px 8px', 'ld-cell ld-white')).join('');
  const cols = lv === 3 ? 3 : 4, cw = Math.floor((W - (cols - 1) * 10) / cols);
  // a sentence card spans two columns, so the sentence is printed as big as the words
  const cardHtml = cards.map((c, i) => { const span = c.k === 'satz' ? 2 : 1; const r = readFit(c.t, span * cw + (span - 1) * 10 - 18, c.k === 'buchstabe' ? 40 : 28, { arcs: c.k !== 'buchstabe' }); return cell(r.html, 'auto', 'auto', `data-ld-card="${i}" data-ld-kind="${c.k}"`, `padding:4px 6px${span > 1 ? ';grid-column:span 2' : ''}`, 'ld-cell'); }).join('');
  let part3 = '';
  const meta = { cards: cards.map((c) => c.k + ':' + c.t) };
  if (lv === 3) {
    // the sentences to count (chosen above, never sentences of the cards)
    const ss = countSS;
    const items = ss.map((s) => { const r = readFit(s, W - 120, 26); const nWords = s.split(' ').length; return row(`<div style="flex:1 1 auto">${r.html}</div><div class="ws-blankbox" data-dk-box data-ld-count="${nWords}" style="width:48px;height:40px;box-sizing:border-box;flex-shrink:0"></div>`, 10, `width:${W}px;justify-content:space-between`); }).join('');
    // the sentence to copy is one the child has just counted
    const copy = rng.pick(ss);
    part3 = `<div data-ld-zone="count" style="display:flex;flex-direction:column;gap:14px;width:${W}px">${items}</div>` +
      `<div data-ld-zone="copy" style="display:flex;flex-direction:column;gap:4px;width:${W}px;border-top:2px dashed ${T.grid};padding-top:10px">${readFit(copy, W, 24, { write: true }).html}${writeRow(W, 56, 'data-ld-copyrow="1"')}</div>`;
    meta.count = ss; meta.copy = copy;
  }
  const rowsN = Math.ceil(cards.reduce((n, c) => n + (c.k === 'satz' ? 2 : 1), 0) / cols);
  const html = `<div data-ld-zone="boxes" style="display:flex;gap:12px;width:${W}px">${heads}</div>` +
    `<div data-ld-zone="cards" style="${fillGrid(cols, rowsN, lv === 3 ? 52 : 70, 10, 'grid-auto-flow:dense')}">${cardHtml}</div>` + part3;
  return { html, meta };
};

/* ================================================================ G1-687 Eine Geschichte hören und verstehen */
MODES.hoeren = (lv, rng) => {
  const X = B.STORY_HOPPEL;
  const out = rng.shuffle(X.notInStory.slice()).slice(0, 3);
  const six = rng.shuffle(X.inStory.map((p) => ({ p, in: true })).concat(out.map((p) => ({ p, in: false }))));
  const cols = lv === 3 ? 6 : 3, rowsN = lv === 3 ? 1 : 2;
  const PIC_MAX = lv === 3 ? 84 : 150;
  const sixHtml = six.map((x, i) => cell(fluidImg(x.p[1], PIC_MAX, `data-fd-pic="${esc(x.p[0])}"`) + tick(`data-ld-sixtick="${i}"`), 'auto', 'auto', `data-ld-six="${i}" data-ld-in="${x.in ? 1 : 0}"`, 'flex-direction:column;gap:6px;padding:6px', 'ld-cell ld-white')).join('');
  const zones = [`<div data-ld-zone="six" style="${lv === 3 ? `display:grid;grid-template-columns:repeat(6,1fr);gap:10px;width:${W}px;height:124px` : fillGrid(cols, rowsN, lv === 1 ? 150 : 120)}">${sixHtml}</div>`];
  const meta = { six: six.map((x) => x.p[0] + (x.in ? '+' : '-')) };
  if (lv >= 2) {
    const qs = X.questions.map((q, k) => {
      const opts = rng.shuffle([{ p: q.right, right: true }].concat(q.wrong.map((p) => ({ p, right: false }))));
      return cell(col(`<span class="ld-label" data-dk-box data-ld-teacher="${esc(q.q)}" style="white-space:normal;text-align:center">${k + 1}. ${esc(q.q)}</span>` + row(opts.map((o) => col(cell(img(o.p[1], 80, `data-fd-pic="${esc(o.p[0])}~q"`), 92, 92, '', '', 'ld-cell ld-white') + tick(`data-dk-answer="${o.right ? 'right' : 'no'}"`), 4)).join(''), 10), 6), Math.floor((W - 12) / 2), 'auto', `data-ld-question="${k}" data-g1-one="1" data-dk-item="q${k}"`, 'padding:6px', 'ld-cell ld-white');
    });
    zones.push(`<div data-ld-zone="questions" style="display:flex;gap:12px;width:${W}px">${qs.join('')}</div>`);
    meta.q = X.questions.map((q) => q.q);
  }
  // level 3: the box to draw the end is at least 8 cm high
  if (lv === 3) zones.push(`<div data-ld-zone="end" style="display:flex;flex-direction:column;gap:4px;width:${W}px;flex:1 1 auto">${label('So geht die Geschichte aus:')}<div class="ld-draw" data-dk-box data-ld-drawend="1" style="width:${W}px;flex:1 1 auto;min-height:304px"></div></div>`);
  const note = lv === 1 ? 'Danach kreuzen die Kinder die drei Bilder an, die in der Geschichte vorkamen.' : lv === 2 ? 'Danach kreuzen die Kinder die drei Bilder an, die vorkamen. Lesen Sie die zwei Fragen vor; die Kinder kreuzen die Antwort an.' : 'Danach kreuzen die Kinder an, beantworten die zwei Fragen, malen das Ende der Geschichte und erzählen es im Kreis.';
  const key = 'In der Geschichte kommen vor: ' + X.inStory.map((x) => x[0]).join(', ') + '.' + (lv >= 2 ? ' 1. ' + X.questions[0].q + ' – das ' + X.questions[0].right[0] + '. 2. ' + X.questions[1].q + ' – im hohen ' + X.questions[1].right[0] + '.' : '');
  const extraPages = [teacherPage(X.title, [{ label: 'Zum Vorlesen (zweimal)', text: X.text, readAloud: true }, { label: 'So geht es weiter', text: note, small: true }, { label: 'Lösungen', text: key, small: true }])];
  return { html: zones.join(''), meta, extraPages };
};

/* ================================================================ G1-692 Ein Gedicht auswendig sprechen */
MODES.gedicht = (lv, rng) => {
  const poems = B.POEMS.filter((p) => !p.skip);
  const P = poems[Math.floor(rng.next() * poems.length)];
  const pairOf = (k) => P.pairs.findIndex((pr) => pr.includes(k));
  const vA = P.lines.map((l, k) => row(cell(img(l.rhyme[1], 44, `data-fd-pic="${esc(l.rhyme[0])}"`), 52, 52, `data-ld-linepic="${k}"`, '', 'ld-cell ld-white') + `<span class="ld-poem" data-dk-box data-ld-poem="${k}">${esc(l.t)}</span>`, 12, 'justify-content:flex-start')).join('');
  const lineB = (l, k) => { const words = l.t.replace(/[,.]$/, '').split(' '); const last = words.pop(); const punct = (l.t.match(/[,.]$/) || [''])[0]; return row(`<span class="ld-poem" data-dk-box>${esc(words.join(' '))}</span>` + cell(img(l.rhyme[1], 40, `data-fd-pic="${esc(l.rhyme[0])}~b"`), 52, 52, `data-ld-rhymepic="${k}" data-ld-pair="${pairOf(k)}" data-ld-rhyme="${esc(last)}"`, `border:3px solid ${T.ink}`, 'ld-cell ld-white') + (punct ? `<span class="ld-poem" data-dk-box>${punct}</span>` : ''), 8, 'justify-content:flex-start'); };
  const vB = P.lines.map(lineB).join('');
  // Stufe 3 (review round 2): the child says the poem by heart, so neither the poem nor the rebus stands on the page; the
  // teacher reads it from the teacher's page; the four rhyme pictures stand in a row, in a drawn order, to colour in pairs
  const rhymeRow = () => { const order = rng.shuffle(P.lines.map((l, k) => k)); return `<div data-ld-zone="rhymes" style="display:flex;flex-direction:column;align-items:center;gap:8px;width:${W}px">${label(P.title)}${row(order.map((k) => cell(img(P.lines[k].rhyme[1], 64, `data-fd-pic="${esc(P.lines[k].rhyme[0])}~b"`), 82, 82, `data-ld-rhymepic="${k}" data-ld-pair="${pairOf(k)}" data-ld-rhyme="${esc(P.lines[k].t.replace(/[,.]$/, '').split(' ').pop())}"`, `border:3px solid ${T.ink}`, 'ld-cell ld-white')).join(''), 26)}</div>`; };
  const zones = lv === 3 ? [rhymeRow()] : [
    `<div data-ld-zone="poem" style="display:flex;flex-direction:column;gap:6px;width:${W}px;padding-left:24px;box-sizing:border-box">${label(P.title)}${vA}</div>`,
    `<div data-ld-zone="rebus" style="display:flex;flex-direction:column;gap:6px;width:${W}px;padding-left:24px;box-sizing:border-box">${vB}</div>`,
  ];
  if (lv === 3) {
    // one cue picture for each line: the child says the whole poem looking only at these (no line to write on)
    const vC = P.lines.map((l, k) => cell(img(l.cue[1], 64, `data-fd-pic="${esc(l.cue[0])}~c"`), 76, 76, `data-ld-cuepic="${k}" data-ld-cue="${esc(l.cue[0])}"`, '', 'ld-cell ld-white')).join('');
    zones.push(`<div data-ld-zone="memory" style="display:flex;gap:16px;width:${W}px;align-items:stretch;flex:1 1 auto"><div style="display:flex;flex-direction:column;justify-content:space-around;gap:6px">${vC}</div><div class="ld-draw" data-dk-box data-ld-drawpoem="1" style="flex:1 1 auto;height:auto;min-height:150px"></div></div>`);
  } else zones.push(`<div class="ld-draw" data-ld-zone="draw" data-dk-box data-ld-drawpoem="1" style="width:${W}px;height:auto;min-height:130px;flex:1 1 auto"></div>`);
  if (lv === 3) {
    const pairs = P.pairs.map(([a, b]) => `${P.lines[a].rhyme[0]} – ${P.lines[b].rhyme[0]}`).join(', ');
    const parts = [{ label: 'Zum Vorlesen (zwei- oder dreimal)', text: P.lines.map((l) => l.t).join('\n'), readAloud: true, pre: true },
      { label: 'So geht es weiter', text: 'Die Kinder malen die Rahmen von zwei Reimwörtern in derselben Farbe an. Zum Schluss sprechen sie das Gedicht auswendig: Das Bild am Anfang jeder Zeile hilft ihnen. Danach malen sie ein Bild dazu.', small: true },
      { label: 'Lösungen', text: 'Reimpaare: ' + pairs + '.' }];
    return { html: zones.join(''), meta: { poem: P.title }, extraPages: [teacherPage(P.title, parts)] };
  }
  return { html: zones.join(''), meta: { poem: P.title } };
};

/* ================================================================ G1-696 Bilderbuchkino */
/** one picture of the story, drawn into w x h (library pictures placed, the figures drawn) */
function kinoScene(id, w, h) {
  const gy = h - 6, s = (h - 24) / 78, q = Math.min(1, w / (1.45 * h));
  const place = (p, x0, y0, px0, attrs = '', px = px0 * q, x = Math.max(2, Math.min(x0, w - px - 2)), y = Math.max(2, Math.min(y0, h - px - 2))) => `<img class="ws-icon" src="${src(p)}" alt="" style="position:absolute;left:${f1(x)}px;top:${f1(y)}px;width:${f1(px)}px;height:${f1(px)}px;object-fit:contain"${attrs ? ' ' + attrs : ''}>`;
  let svgBody = '', imgs = '';
  if (id === 1) { imgs = place('miscellaneous/house', w * 0.66, h * 0.18, h * 0.8) + place('pets/dog', w * 0.42, h - h * 0.44, h * 0.4, 'data-ld-dog="1"'); svgBody = A.lena(w * 0.24, gy, s); }
  if (id === 2) { svgBody = A.rain(w, h) + A.lena(w * 0.34, gy, s); imgs = place('pets/dog', w * 0.56, h - h * 0.48, h * 0.44, 'data-ld-dog="1"'); }
  if (id === 3) { imgs = place('around the house/fence', w * 0.44, h * 0.32, h * 0.64) + place('spring/bird', w * 0.6, h * 0.04, h * 0.32) + place('pets/dog', w * 0.04, h - h * 0.55, h * 0.5, 'data-ld-dog="1"'); svgBody = A.soundArcs(w * 0.38, h * 0.6, h * 0.14); }
  if (id === 4) { imgs = place('spring/puddle', w * 0.12, h - h * 0.3, h * 0.44) + place('pets/dog', w * 0.62, h - h * 0.46, h * 0.42, 'data-ld-dog="1"'); svgBody = A.lena(w * 0.31, gy - h * 0.1, s * 0.92, { la: [-6, -6, -10, -14], ra: [6, -6, 10, -14] }) + A.splash(w * 0.31, gy - h * 0.06, h * 0.22); }
  if (id === 5) { imgs = place('around the house/door', w * 0.03, h * 0.05, h * 0.9) + place('around the house/window', w * 0.64, h * 0.04, h * 0.44) + place('pets/cat', w * 0.7, h * 0.11, h * 0.28, 'data-ld-cat="1"') + place('pets/dog', w * 0.72, h - h * 0.42, h * 0.38, 'data-ld-dog="1"'); svgBody = A.lena(w * 0.46, gy, s, { la: [-6, 2, -14, -2] }); }
  if (id === 6) { imgs = place('around the house/door', w * 0.03, h * 0.05, h * 0.9) + place('pets/dog', w * 0.7, h - h * 0.42, h * 0.38, 'data-ld-dog="1"'); svgBody = A.mama(w * 0.2, gy, s * 0.92) + A.lena(w * 0.5, gy, s) + A.rain(w * 0.3, h * 0.4, 6); }
  return `<div data-dk-box data-ld-kino="${id}" style="position:relative;width:${w}px;height:${h}px;flex-shrink:0;overflow:hidden;border-radius:8px;background:#FFFFFF">${imgs}<div style="position:absolute;left:0;top:0;line-height:0">${A.svg(w, h, svgBody)}</div></div>`;
}
const SOUND = { regen: 'weather/raindrop' };
MODES.kino = (lv, rng) => {
  const X = B.KINO;
  const pics = X.pictures.filter((p) => p.sound);
  const order = rng.shuffle(pics.slice()), sounds = rng.shuffle(pics.map((p) => p.sound));
  const cw = Math.floor((W - 3 * 12) / 4), sh = 124;
  const top = order.map((p, i) => col(cell(kinoScene(p.id, cw - 10, sh), cw, sh + 10, `data-ld-scene="${p.id}" data-ld-match="${p.sound}"`, '', 'ld-cell ld-white') + dot(`data-ld-dot="s${i}"`), 4)).join('');
  // the sound symbols: a raindrop, a puddle, a bell, and the bark as a burst with Wau! (readable at stage 10)
  const soundSym = (k) => {
    // the sound symbols: the raindrop (a library picture), the bark as a burst with Wau!, a splash (drawn), a doorbell (drawn)
    const inner = k === 'bellen'
      ? `<div style="position:relative;width:72px;height:56px;line-height:0">${A.svg(72, 56, A.burst(72, 56))}<div style="position:absolute;left:0;top:0;width:72px;height:56px;display:flex;align-items:center;justify-content:center">${readFit('Wau!', 52, 20, { arcs: false }).html}</div></div>`
      : k === 'pfuetze' ? `<div style="line-height:0" data-ld-symbol="splash">${A.svg(66, 56, `<ellipse cx="33" cy="44" rx="28" ry="8" fill="#7EC8E3" stroke="${A.OUT || '#3A3530'}" stroke-width="1.5"/>` + A.splash(33, 38, 26))}</div>`
      : k === 'klingel' ? `<div style="line-height:0" data-ld-symbol="doorbell">${A.svg(66, 56, A.doorbell(66, 56))}</div>`
      : img(SOUND[k], 56);
    return `<div data-dk-box data-ld-target="${k}" style="width:88px;height:88px;box-sizing:border-box;border:2.5px solid ${T.teal};border-radius:50%;background:#FFFFFF;display:flex;align-items:center;justify-content:center;flex-shrink:0">${inner}</div>`;
  };
  const bottom = sounds.map((k, i) => col(dot(`data-ld-dot="k${i}"`) + soundSym(k), 4)).join('');
  // level 1: the four pictures large in a column at the left, the sounds in a column at the right (a line across)
  const L1 = () => { const rows = order.map((p, i) => `<div style="display:flex;align-items:center;justify-content:space-between;width:${W}px">${row(cell(kinoScene(p.id, 320, 150), 332, 160, `data-ld-scene="${p.id}" data-ld-match="${p.sound}"`, '', 'ld-cell ld-white') + dot(`data-ld-dot="s${i}"`), 8)}${row(dot(`data-ld-dot="k${i}"`) + soundSym(sounds[i]), 8)}</div>`).join(''); return `<div data-ld-zone="kino" style="display:flex;flex-direction:column;justify-content:space-between;gap:12px;width:${W}px">${rows}</div>`; };
  const zones = [lv === 1 ? L1() : `<div data-ld-zone="kino" style="display:flex;flex-direction:column;justify-content:space-between;gap:30px;width:${W}px"><div style="display:flex;justify-content:space-between">${top}</div><div style="display:flex;justify-content:space-around">${bottom}</div></div>`];
  const meta = { order: order.map((p) => p.id), sounds };
  if (lv >= 2) {
    const dh = lv === 2 ? 360 : 150;
    const det = X.details.map((d) => cell(kinoScene(d.picture, 310, dh), 326, dh + 12, `data-ld-detail="${d.picture}" data-ld-detailwhat="${esc(d.what)}"`, '', 'ld-cell ld-white')).join('');
    zones.push(`<div data-ld-zone="details" style="display:flex;justify-content:space-between;width:${W}px">${det}</div>`);
  }
  if (lv === 3) zones.push(`<div data-ld-zone="own" style="display:flex;gap:16px;width:${W}px;align-items:center">${cell(kinoScene(6, 200, 120), 212, 132, 'data-ld-scene="6"', '', 'ld-cell ld-white')}<div class="ld-draw" data-dk-box data-ld-ownsound="1" style="flex:1 1 auto;height:132px"></div></div>`);
  const note = lv === 1 ? 'Zeigen Sie die sechs Bilder (Seite 3) eines nach dem anderen, lesen Sie zu jedem Bild seinen Text vor und machen Sie die Geräusche dazu. Danach verbinden die Kinder jedes Bild mit seinem Geräusch.' : lv === 2 ? 'Zeigen Sie die sechs Bilder (Seite 3) und lesen Sie dazu vor. Danach verbinden die Kinder Bild und Geräusch und kreisen auf den zwei großen Bildern ein, was das Bild zeigt, der Text aber nicht sagt.' : 'Zeigen Sie die sechs Bilder (Seite 3) und lesen Sie dazu vor. Danach verbinden die Kinder, kreisen ein und erfinden zu Bild 6 ein eigenes Geräusch, das sie malen.';
  const parts = [{ label: 'Zum Vorlesen (Bild für Bild)', text: X.pictures.map((p) => `Bild ${p.id}: ${p.text}`).join(' '), readAloud: true }, { label: 'So geht es weiter', text: note, small: true },
    { label: 'Lösungen', text: 'Bild 2: Regen (Tropfen). Bild 3: Bellen (Wau!). Bild 4: Platsch (Pfütze). Bild 5: Ding, dong (Klingel).' + (lv >= 2 ? ' Einkreisen auf den großen Bildern: ' + X.details.map((d) => d.key).join('; ') + '.' : ''), small: true }];
  // the six story pictures, large, to show to the class or to hang up (a page of its own)
  const strip = X.pictures.map((p) => `<div style="display:flex;flex-direction:column;align-items:center;gap:4px" data-ld-stripscene="${p.id}"><span class="ld-label" style="font-size:20px;line-height:24px">${p.id}</span>${cell(kinoScene(p.id, 310, 196), 326, 210, '', '', 'ld-cell ld-white')}</div>`).join('');
  const extraPages = [teacherPage(X.title, parts), { title: 'Bilderbuchkino: ' + X.title + ' (die sechs Bilder)', bodyHtml: `<div data-ld-strippage="1" style="display:grid;grid-template-columns:1fr 1fr;gap:12px 14px;width:${W}px;justify-items:center">${strip}</div>` }];
  return { html: zones.join(''), meta, extraPages };
};

/* ================================================================ G1-699 b oder p, d oder t, g oder k */
MODES.laute = (lv, rng) => {
  const X = B.PAIRS_BPDTGK;
  const header = `<div data-ld-zone="strip" style="display:flex;justify-content:center;gap:40px;width:${W}px;align-items:center">` +
    col(art(A.mouthStrip(150, 96, true), 'data-ld-mouth="flutter"') + row(['p', 't', 'k'].map((c) => art(F.textSvg(c, { capH: 22 }).svg)).join(''), 14), 2) +
    col(art(A.mouthStrip(150, 96, false), 'data-ld-mouth="still"') + row(['b', 'd', 'g'].map((c) => art(F.textSvg(c, { capH: 22 }).svg)).join(''), 14), 2) + '</div>';
  const fields = lv === 1 ? [X.fields[0]] : X.fields;
  const perField = lv === 1 ? 8 : 4;
  const used = new Set();
  const meta = { items: [] };
  const fieldHtml = fields.map((fd) => {
    const [a, b] = fd.chips;
    const nA = Math.max(1, Math.min(perField - 1, Math.round(perField / 2) + (rng.next() < 0.5 ? 0 : rng.pick([-1, 1]))));
    const items = rng.shuffle(rng.shuffle(fd[a].slice()).slice(0, nA).map((w) => ({ w, ans: a })).concat(rng.shuffle(fd[b].slice()).slice(0, perField - nA).map((w) => ({ w, ans: b }))));
    items.forEach((x) => { used.add(x.w); meta.items.push(`${x.w}:${x.ans}`); });
    const cards = items.map((x) => cell(`<div class="fd-fluid"><img class="ws-icon" src="${src(FB.PICS[x.w].pic)}" alt="" data-fd-pic="${esc(x.w)}" style="width:110px;height:110px;display:block;object-fit:contain"></div>` + row(fd.chips.map((c) => `<span class="fd-chip" data-dk-box data-fd-chip="${c}" data-fd-answer="${c === x.ans ? 'right' : 'no'}" style="width:34px;height:34px;font-size:22px">${c}</span>`).join(''), 10), 'auto', 'auto', `data-ld-item="${esc(x.w)}" data-ld-ans="${x.ans}"`, 'flex-direction:column;gap:6px;padding:6px 4px', 'ld-cell')).join('');
    return cards;
  });
  const rowsN = lv === 1 ? 2 : 3;
  const zones = [header, `<div data-ld-zone="fields" style="${fillGrid(4, rowsN, lv === 3 ? 88 : 104)}">${fieldHtml.join('')}</div>`];
  if (lv === 3) {
    const med = rng.shuffle(X.medial.filter(([w]) => !used.has(plain(w)))).slice(0, 4);
    const pairOf = { bp: ['b', 'p'], dt: ['d', 't'], gk: ['g', 'k'] };
    const cards = med.map(([w, c, f]) => {
      const p = plain(w), at = p.toLowerCase().lastIndexOf(c, p.length - 2);
      const before = p.slice(0, at), after = p.slice(at + 1);
      const pic = X.pics[p] || (FB.PICS[p] && FB.PICS[p].pic);
      const part = (t) => (t ? `<div data-dk-box data-fd-part="${esc(t)}" style="line-height:0">${F.textSvg(t, { capH: 20 }).svg}</div>` : '');
      return cell(col(img(pic, 58, `data-fd-pic="${esc(p)}~m"`) + row(part(before) + `<span class="ws-blankbox" data-dk-box data-fd-gapbox="${c}" style="display:block;width:28px;height:32px;box-sizing:border-box"></span>` + part(after), 2, 'align-items:flex-end') + row(pairOf[f].map((x) => `<span class="fd-chip" data-dk-box data-fd-chip="${x}" data-fd-answer="${x === c ? 'right' : 'no'}" style="width:28px;height:28px;font-size:18px">${x}</span>`).join(''), 8), 5), 'auto', 'auto', `data-ld-medial="${esc(p)}" data-fd-gapword="${esc(p)}" data-ld-ans="${c}"`, 'padding:6px 4px;flex:1 1 0', 'ld-cell ld-white');
    });
    zones.push(`<div data-ld-zone="medial" style="display:flex;gap:10px;width:${W}px">${cards.join('')}</div>`);
    meta.medial = med.map((m) => m[0]);
  }
  return { html: zones.join(''), meta };
};

/* ================================================================ G1-700 Zu einer Geschichte malen */
MODES.malen = (lv, rng) => {
  const X = B.STORY_IGEL;
  const six = rng.shuffle(X.inStory.map((p) => ({ p, in: true })).concat(X.notInStory.map((p) => ({ p, in: false }))));
  const px = 86;
  const sixHtml = six.map((x, i) => col(cell(img(x.p[1], px - 12, `data-fd-pic="${esc(x.p[0])}"`), px, px, `data-ld-six="${i}" data-ld-in="${x.in ? 1 : 0}"`, '', 'ld-cell ld-white') + tick(`data-ld-sixtick="${i}"`), 4)).join('');
  const zones = [`<div data-ld-zone="six" style="display:flex;justify-content:space-between;width:${W}px">${sixHtml}</div>`,
    `<div class="ld-draw" data-ld-zone="frame" data-dk-box data-ld-drawplace="1" style="width:${W}px;height:auto;min-height:220px;flex:1 1 auto"></div>`];
  if (lv === 3) zones.push(`<div data-ld-zone="words" style="display:flex;gap:16px;width:${W}px">${X.words.map((w) => `<div class="ld-row" style="gap:8px;flex:1 1 0">${readFit(w, 90, 24, { write: true }).html}${writeRow(Math.floor(W / 2) - 120, 54)}</div>`).join('')}</div>`);
  const note = lv === 1 ? 'Danach kreuzen die Kinder an, was in der Geschichte vorkam, und malen den Ort, wie sie ihn sich vorstellen.' : lv === 2 ? 'Danach kreuzen die Kinder an, was vorkam, und malen den Ort mit allen Dingen, die sie angekreuzt haben. Im Sitzkreis erzählen sie zu ihrem Bild.' : 'Danach kreuzen die Kinder an, malen den Ort mit allen angekreuzten Dingen und schreiben die Wörter Igel und Laub.';
  const extraPages = [teacherPage(X.title, [{ label: 'Zum Vorlesen (langsam, zweimal)', text: X.text, readAloud: true }, { label: 'So geht es weiter', text: note, small: true }, { label: 'Lösungen', text: 'In der Geschichte kommen vor: ' + X.inStory.map((x) => x[0]).join(', ') + '.', small: true }])];
  return { html: zones.join(''), meta: { six: six.map((x) => x.p[0] + (x.in ? '+' : '-')) }, extraPages };
};

/* ================================================================ G1-708 Einen Satz zu einem Bild schreiben */
MODES.satz = (lv, rng) => {
  // two boys and two girls on every page, in a random order
  const boys = rng.shuffle(B.ACTIONS.filter((a) => a.who === 'boy')).slice(0, 2), girls = rng.shuffle(B.ACTIONS.filter((a) => a.who === 'girl')).slice(0, 2);
  const items = rng.shuffle(boys.concat(girls));
  const cw = Math.floor((W - 12) / 2), lw = cw - 20;
  const cards = items.map((it, k) => {
    const pic = cell(img(it.pic, 104), 112, 112, `data-ld-action="${esc(it.pic)}"`, '', 'ld-cell ld-white');
    const store = lv <= 2 ? `<div data-dk-box data-ld-store="1" style="display:flex;flex-direction:column;gap:8px;align-items:flex-start;box-sizing:border-box;border:2px dashed ${T.teal};border-radius:10px;padding:8px 10px">${F.readWord(it.noun, { capH: 20 }).html}${F.readWord(it.verb, { capH: 20, sentence: /\s/.test(it.verb) }).html}</div>` : '';
    // the printed sentence start sits on the baseline of the writing line beside it, in ONE type size in every box
    const st = F.readWord(it.starter, { capH: 20, write: true }), mb = Math.max(0, (56 - 42.09) - 32 * st.h / 106);
    const first = lv === 1 ? `<div class="ld-row" style="gap:6px;align-items:flex-end;width:${lw}px"><div style="margin-bottom:${mb.toFixed(1)}px;line-height:0">${st.html}</div>${writeRow(Math.floor(lw - st.w - 10), 56)}</div>` : writeRow(lw, 56);
    const lines = first + writeRow(lw, 56, lv === 3 ? 'data-ld-second="1"' : '') + (lv === 3 ? writeRow(lw, 56, 'data-ld-second="2"') : '');
    return cell(`<div style="display:flex;flex-direction:column;gap:6px;align-items:flex-start;height:100%;justify-content:space-between"><div class="ld-row" style="gap:12px">${pic}${store}</div>${lines}</div>`, 'auto', 'auto', `data-ld-satz="${k}"`, 'padding:8px 10px', 'ld-cell');
  });
  return { html: `<div data-ld-zone="satz" style="${fillGrid(2, 2, 250, 12)}">${cards.join('')}</div>`, meta: { actions: items.map((x) => x.pic) } };
};

/* ================================================================ G1-709 Nomen schreibt man groß */
MODES.nomen = (lv, rng) => {
  const X = B.NOMEN;
  const nN = lv === 1 ? 6 : rng.pick([5, 6]);
  const nouns = rng.shuffle(X.nouns.filter((n) => n[0] !== plain(X.probe[2]).split(' ').pop())).slice(0, nN);
  const rest = 12 - nN;
  // level 1: the verbs come with their action picture, so every card has a picture and a picture tells nothing
  const verbsWithPic = [...new Map(B.ACTIONS.filter((a) => !a.phrase).map((a) => [a.verb, a])).values()];
  const others = lv === 1 ? rng.shuffle(verbsWithPic).slice(0, rest).map((a) => ({ w: a.verb, k: 'verb', p: a.pic }))
    : (() => { const nv = Math.floor(rest / 2) + (rng.next() < 0.5 ? 0 : 1); return rng.shuffle(X.verbs.slice()).slice(0, nv).map((w) => ({ w, k: 'verb' })).concat(rng.shuffle(X.adjectives.slice()).slice(0, rest - nv).map((w) => ({ w, k: 'adj' }))); })();
  const cards = rng.shuffle(nouns.map(([w, art, p]) => ({ w, k: 'nomen', art, p })).concat(others));
  const cols = 4, cw = Math.floor((W - 30) / 4);
  const cardHtml = cards.map((c) => cell((lv === 1 && c.p ? `<div class="fd-fluid">${img(c.p, 64, `data-fd-pic="${esc(c.w)}"`)}</div>` : '') + readFit(c.w, cw - 16, 24, { arcs: false }).html, 'auto', 'auto', `data-ld-word="${esc(c.w)}" data-ld-class="${c.k}"${c.art ? ` data-ld-article="${c.art}"` : ''}`, 'flex-direction:column;gap:4px;padding:4px', 'ld-cell')).join('');
  // the probe and its model: der Hund (a noun takes der, die or das; a verb does not: der rennt is no noun)
  const [q, so, model, modelPic] = X.probe;
  const soR = readFit(so, 150, 18);
  const bubble = `<div data-ld-zone="probe" style="display:flex;justify-content:center;width:${W}px"><div data-dk-box data-ld-probe="1" style="box-sizing:border-box;border:2.5px solid ${T.teal};border-radius:18px;background:#FFFFFF;padding:6px 16px;display:flex;flex-direction:column;align-items:center;gap:4px">${readFit(q, W - 80, 20).html}${row(soR.html + `<div data-ld-colon="1" style="line-height:0;margin-left:-5px"><svg xmlns="http://www.w3.org/2000/svg" width="${(22 * soR.h / 106).toFixed(1)}" height="${soR.h.toFixed(1)}" viewBox="0 10 22 106" style="display:block"><circle cx="11" cy="52" r="6.5" fill="${T.ink}"/><circle cx="11" cy="78" r="6.5" fill="${T.ink}"/></svg></div>` + `<div data-ld-model="${esc(model)}" style="display:flex;align-items:center;gap:6px">${readFit(model, 110, 20).html}${img(modelPic, 40, `data-fd-pic="${esc(plain(model))}~model"`)}</div>`, 8)}</div></div>`;
  const lines = `<div data-ld-zone="lines" style="display:grid;grid-template-columns:1fr 1fr;gap:4px 16px;width:${W}px">${Array.from({ length: 6 }, () => writeRow(Math.floor(W / 2) - 8, 50)).join('')}</div>`;
  const zones = [bubble, `<div data-ld-zone="cards" style="${fillGrid(cols, 3, lv === 1 ? 96 : 54)}">${cardHtml}</div>`, lines];
  const meta = { cards: cards.map((c) => c.k + ':' + c.w) };
  if (lv === 3) {
    const ss = rng.shuffle(X.sentences.slice()).slice(0, 3);
    zones.push(`<div data-ld-zone="copy" style="display:flex;flex-direction:column;gap:4px;width:${W}px">${ss.map(([low, key]) => `<div class="ld-row" style="gap:12px" data-ld-sentence="${esc(low)}" data-ld-key="${esc(key)}">${readFit(low, 260, 20, { arcs: false, attrs: 'data-ld-lower="1"' }).html}${writeRow(W - 290, 50)}</div>`).join('')}</div>`);
    meta.copy = ss.map((x) => x[0]);
  }
  return { html: zones.join(''), meta };
};

/* ================================================================ the page check */
function litVerifyInPage() {
  const f = [];
  const R = document.querySelector('[data-dk^="ld-"]');
  if (!R) return ['no lit-de-1 root'];
  const mode = R.dataset.dk.slice(3);
  const rect = (e) => e.getBoundingClientRect();
  R.querySelectorAll('img').forEach((im) => { if (rect(im).width < 24) f.push(`a picture ${Math.round(rect(im).width)} px wide`); });
  // the read-aloud text stands on the teacher's own page, in 11 pt or more, inside that page; never on the child's page
  const TP = document.querySelector('[data-lcs-extra-page] [data-ld-teacherpage]');
  if (R.querySelector('[data-ld-teacherstrip], [data-ld-readaloud]')) f.push('a read-aloud text on the child\'s page');
  if (['hoeren', 'kino', 'malen'].includes(mode) || (mode === 'gedicht' && R.querySelector('[data-ld-zone="memory"]'))) {
    const ra = TP && TP.querySelector('[data-ld-readaloud]');
    if (!ra) f.push('the read-aloud text has no teacher page');
    else { const px = parseFloat(getComputedStyle(ra).fontSize); if (px < 14.6) f.push(`the read-aloud text is set in ${px} px (11 pt is 14.7 px)`); const pg = TP.closest('[data-lcs-extra-page]'), foot = pg.querySelector('.ws-foot'); if (rect(TP).bottom > rect(foot).top - 2) f.push('the teacher page runs into its footer'); }
    if (mode === 'kino') { const st = [...document.querySelectorAll('[data-ld-strippage] [data-ld-stripscene]')]; if (st.length !== 6) f.push(`the picture strip shows ${st.length} pictures`); const pg = st[0] && st[0].closest('[data-lcs-extra-page]'); if (pg && st.some((e) => rect(e).bottom > rect(pg.querySelector('.ws-foot')).top - 2)) f.push('the picture strip runs into its footer'); }
  } else if (TP) f.push('a teacher page on a page without a read-aloud text');
  if (mode === 'regeln') { const j = [...R.querySelectorAll('[data-ld-judge]')]; if (j.length !== 6) f.push(`${j.length} pictures to judge`); if (R.querySelectorAll('[data-ld-rule]').length < 4) f.push('fewer than four rule cards'); }
  if (mode === 'kino') { const m = [...R.querySelectorAll('[data-ld-match]')].map((e) => e.dataset.ldMatch).sort().join(), t = [...R.querySelectorAll('[data-ld-target]')].map((e) => e.dataset.ldTarget).sort().join(); if (m !== t) f.push('the sounds are not the sounds of the pictures'); }
  // a drawn bubble, burst or hourglass never leaves the card of its picture (the art draws with overflow visible)
  R.querySelectorAll('svg [data-ld-bubble], svg [data-ld-hourglass]').forEach((b) => { const sv = b.ownerSVGElement.closest('.ld-cell') || b.ownerSVGElement, r = rect(b), q = rect(sv); if (r.left < q.left - 1 || r.right > q.right + 1 || r.top < q.top - 1 || r.bottom > q.bottom + 1) f.push(`a ${b.dataset.ldBubble || 'drawn'} bubble leaves the card of its picture by ${Math.round(Math.max(q.left - r.left, r.right - q.right, q.top - r.top, r.bottom - q.bottom))} px`); });
  if (mode === 'nomen') R.querySelectorAll('[data-ld-word]').forEach((c) => { if (c.dataset.ldWord !== c.dataset.ldWord.toLowerCase()) f.push('a word card with a capital'); });
  return f;
}

/** makeLitDe1Type({ id, slug, mode, exerciseType, i18n }) */

// (live fix round 8: every German Fibel type is ask-guarded like G1-684 — lib/ask-guard.js; G1-684 guards itself)
function fibelGuard(spec) {
  // (the asked check reads the Fibel's own words: lib/ask-guard.js fibelAskView — a must is refused in its role)
  if (/^G1-(679|6[89]\d|70\d)$/.test(spec.id) && spec.id !== 'G1-684') { const AG = require('../../lib/ask-guard.js'); AG.guard(spec, [spec.id], { view: AG.fibelAskView }); }
  return spec;
}
function makeLitDe1Type({ id, slug, mode, exerciseType, i18n }) {
  if (!MODES[mode]) throw new Error('lit-de-1: unknown mode ' + mode);
  return fibelGuard({
    id, slug, gradeBand: 'G1', assetClass: 'icon-placement', exerciseType,
    themeAxis: { applicable: false },
    onlyLocales: ['de'],
    difficulty: { 1: {}, 2: {}, 3: {} },
    i18n,
    // (Stage F-5, 2026-12-08) the unit check's cards and writing tasks (de-checks.js); the page build is untouched
    ...require('./de-checks.js').hooks(id),
    ldMode: mode,
    ldStage: STAGE[mode],
    build({ difficulty: lv, locale }, ctx) {
      const L = String(locale || 'en').slice(0, 2);
      if (L !== 'de') throw new Error(`${id}: printed in German only (no ${locale} page; the type teaches a German Deutsch lesson)`);
      const level = Number(lv) || 2;
      const out = MODES[mode](level, ctx.rng);
      return {
        bodyHtml: `<style>${DK.CSS}${F.CSS}${CSS}</style><div class="dk-root" data-ws-content data-dk="ld-${mode}" data-ld-level="${level}" data-ld-stage="${STAGE[mode]}" style="justify-content:space-between;gap:12px">${out.html}</div>`,
        meta: { mode, level, ...out.meta },
        ...(out.extraPages ? { extraPages: out.extraPages } : {}),
      };
    },
    levelSetWords(meta) { return Object.entries(meta).filter(([k]) => !['mode', 'level'].includes(k)).flatMap(([k, v]) => [].concat(v).map((x) => k + ':' + x)); },
    async verify(page) {
      const G = require('./dk-g1.js');
      return [].concat(await page.evaluate(DK.dkVerifyInPage), await page.evaluate(G.g1VerifyInPage), await page.evaluate(litVerifyInPage));
    },
  });
}

module.exports = { makeLitDe1Type, MODES, STAGE, litVerifyInPage, kinoScene, teacherStrip, teacherPage };
