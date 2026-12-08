/**
 * lit-de-3a.js — seventeen German Klasse-3 Deutsch pages of Batch DE-3a (Daily Teaching System Stage F-3, 2026-12-07; the
 * lines of lcs-stage-d/stage-f/batch-de-3a/LINES.md). One mode each:
 *   G3-653 nachsilben      Nomen mit -ung, -heit, -keit       the Wortbaustein-Maschine (word + Endung -> die ...), gap
 *                          sentences that ask for the noun of a word in brackets; Stufe 3: why the nouns are written big
 *   G3-654 praeteritum     Präsens und Präteritum             a time line, a table heute | gestern, sentences with Heute /
 *                          Gestern; Stufe 2 all persons; Stufe 3 a short text rewritten into the past
 *   G3-655 unregelmaessig  Unregelmäßige Verben im Präteritum memory cards to cut out; the pairs written (1), a story with
 *                          gaps (2), and three sentences of one's own (3)
 *   G3-656 perfekt         Das Perfekt mit haben oder sein    weekend speech bubbles (underline both parts, haben or sein),
 *                          a table Grundform | habe/bin | Partizip (2), Präteritum -> Perfekt (3)
 *   G3-657 steigerung      Steigerung: groß, größer, am größten  picture stairs, a table of the three forms, als or wie
 *   G3-658 gefuehle        Nomen für Gefühle                  faces with a situation + a Wortspeicher; sentences in small
 *                          letters for the Begleiterprobe (2); own sentences (3)
 *   G3-659 umstellprobe    Die Umstellprobe                   Satzglied cards (1) or word cards (2, 3) to cut out; other
 *                          orders written; the order that answers a question (3)
 *   G3-660 praedikat       Das Prädikat                       framed Satzglieder: colour the Prädikat, its Grundform;
 *                          two-part Prädikate (2); questions and the place of the Prädikat (3)
 *   G3-661 subjekt         Das Subjekt                        Wer oder was? framed sentences, the subject first (1) or
 *                          elsewhere (2); the verb fitted to its subject (3)
 *   G3-662 komma           Das Komma bei Aufzählungen         three containers with library pictures and a list sentence
 *                          each; sentences with a box after every list item (no comma before und); lists of actions (3)
 *   G3-663 redevorn        Wörtliche Rede: Begleitsatz vorn    children with speech bubbles; the sentence with its marks to
 *                          trace (1), to set (2), written whole (3)
 *   G3-664 begleitsatz     Der Begleitsatz vorn und hinten     the sagen word field; sentences sorted A / B and rewritten
 *   G3-665 woerterbuch     Im Wörterbuch nachschlagen         a dictionary page (Leitwörter, Stichwörter, Daumenregister)
 *                          with search tasks; words in Abc order by the 1st / 2nd / 3rd letter; Leitwörter (3)
 *   G3-666 grundform       Die Grundform finden               a text with marked words and the table gebeugte Form |
 *                          Grundform | Seite; plural nouns (1), + verbs (2), + adjectives and the Präteritum (3)
 *   G3-667 fremdwoerter    Fremdwörter                        Merkwortkarten with the language and the sound; the special
 *                          spot circled and filled in; sentences (3)
 *   G3-668 fehlerdetektiv  Der Fehlerdetektiv                 a six-step checklist and a child's text with errors; the
 *                          correction above, the step's number; the teacher page lists the errors
 *   G3-669 vervor          Wörter mit ver- und vor-           brick boxes ver / vor + verb; sentences; f or v (3)
 * Every closed item has ONE right answer, stamped on the page (data-l3-key, never printed); where answers sit is drawn by
 * the seeded rng and gated over 400 seeds a level (qa/verify-f-de-3a.js). Pictures: colour library pictures only (the
 * bank names each). German only; themeless; PDF only. Built on the Batch K page kit and page check (dk-kinder.js), the
 * writing rows of trace-path.js and the children of sv-b-art.js; none of those files is edited.
 */
'use strict';
const TOK = require('../../primitives/_tokens.js');
const DK = require('./dk-kinder.js');
const { writingRow } = require('../../primitives/trace-path.js');
const A = require('./lit-de-3a-art.js');
const B = require('../../data/literacy/lit-de-3a.js');
const { makeRng } = require('../../lib/rng.js');

const T = TOK.color;
const W = 675;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const src = (p) => { const i = p.indexOf('/'); return require('../../image-cache/resolve.js').fileUri(p.slice(0, i), p.slice(i + 1)); };
const MODES = {};

/* ================================================================ the kit */
const CSS = `
.l3-card{box-sizing:border-box;background:#FFFFFF;border:2px solid #F0E4CB;border-radius:12px;position:relative;flex-shrink:0}
.l3-cream{background:${T.cream}}
.l3-lead{border:2.5px solid ${T.teal}}
.l3-sent{font-family:'Nunito',sans-serif;font-weight:800;font-size:18px;line-height:26px;color:${T.ink};white-space:nowrap}
.l3-big{font-family:'Nunito',sans-serif;font-weight:800;font-size:21px;line-height:28px;color:${T.ink};white-space:nowrap}
.l3-text{font-family:'Nunito',sans-serif;font-weight:800;font-size:17px;line-height:32px;color:${T.ink}}
.l3-head{display:block;font-family:'Baloo 2',cursive;font-weight:700;font-size:16px;line-height:20px;color:${T.teal}}
.l3-lead .l3-sent{white-space:normal;line-height:24px}
.l3-small{display:block;font-family:'Nunito',sans-serif;font-weight:700;font-size:13px;line-height:16px;color:#5E574D}
.l3-gap{display:inline-block;box-sizing:border-box;border:2px dashed ${T.coral};border-radius:6px;background:#FFFFFF;vertical-align:-6px;margin:0 2px}
.l3-mark{display:inline-block;box-sizing:border-box;width:20px;height:26px;border:2px solid ${T.coral};border-radius:5px;background:#FFFFFF;vertical-align:-6px;margin:0 1px}
.l3-chip{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;min-width:34px;height:28px;padding:0 8px;border:2px solid ${T.teal};border-radius:999px;background:#FFFFFF;font-family:'Baloo 2',cursive;font-weight:700;font-size:16px;line-height:20px;color:${T.teal};white-space:nowrap;flex-shrink:0}
.l3-frame{box-sizing:border-box;display:inline-flex;align-items:center;height:32px;padding:0 7px;border:2px dashed ${T.teal};border-radius:7px;background:#FFFFFF;font-family:'Nunito',sans-serif;font-weight:800;font-size:18px;line-height:26px;color:${T.ink};white-space:nowrap;flex-shrink:0}
.l3-row{display:flex;align-items:center;gap:8px}
.l3-hl{color:${T.coral};font-weight:900}
.l3-cut{box-sizing:border-box;border:2px dashed ${T.ink};border-radius:6px;background:#FFFFFF;flex-shrink:0;display:flex;align-items:center;justify-content:center}
.l3-trace{color:#B9B1A4}
.l3-cutbig{height:66px;padding:0 14px}
.l3-cutbig .l3-sent{font-size:26px;line-height:32px}
.l3-tracemark{color:#8E867A;font-size:34px;line-height:26px;font-weight:700;vertical-align:-4px;margin:0 1px}
.l3-bubble{box-sizing:border-box;position:relative;border:2px solid ${T.ink};border-radius:16px;background:#FFFFFF;padding:6px 12px;font-family:'Nunito',sans-serif;font-weight:800;font-size:18px;line-height:24px;color:${T.ink};white-space:nowrap}
.l3-bubble:before{content:'';position:absolute;left:-12px;top:50%;margin-top:-7px;border-style:solid;border-width:7px 12px 7px 0;border-color:transparent ${T.ink} transparent transparent}
.l3-bubble:after{content:'';position:absolute;left:-8px;top:50%;margin-top:-5px;border-style:solid;border-width:5px 9px 5px 0;border-color:transparent #FFFFFF transparent transparent}
`;
const card = (inner, w, h, attrs = '', style = '', cls = 'l3-card') => `<div class="${cls}" data-dk-box${attrs ? ' ' + attrs : ''} style="width:${typeof w === 'number' ? w + 'px' : w};height:${typeof h === 'number' ? h + 'px' : h};${style}">${inner}</div>`;
const row = (inner, gap = 8, extra = '') => `<div class="l3-row" style="gap:${gap}px;${extra}">${inner}</div>`;
const head = (s, attrs = '', style = '') => `<span class="l3-head" data-dk-box${attrs ? ' ' + attrs : ''}${style ? ` style="${style}"` : ''}>${esc(s)}</span>`;
const small = (s, attrs = '', style = '') => `<span class="l3-small" data-dk-box${attrs ? ' ' + attrs : ''}${style ? ` style="${style}"` : ''}>${esc(s)}</span>`;
const art = (s, attrs = '', style = '') => `<div data-dk-box${attrs ? ' ' + attrs : ''} style="line-height:0;flex-shrink:0;${style}">${s}</div>`;
const pic = (p, px, attrs = '', style = '') => `<img class="ws-icon" src="${src(p)}" alt="" data-l3-pic="${esc(p)}" style="width:${px}px;height:${px}px;display:block;object-fit:contain;flex-shrink:0;${style}"${attrs ? ' ' + attrs : ''}>`;
const picBox = (p, px, attrs = '', style = '') => `<div data-dk-box style="line-height:0;flex-shrink:0">${pic(p, px, attrs, style)}</div>`;
const gap = (w, h = 30, attrs = '') => `<span class="l3-gap" data-dk-box${attrs ? ' ' + attrs : ''} style="width:${w}px;height:${h}px"></span>`;
const markBox = (attrs = '') => `<span class="l3-mark" data-dk-box${attrs ? ' ' + attrs : ''}></span>`;
const chip = (t, attrs = '') => `<span class="l3-chip" data-dk-box${attrs ? ' ' + attrs : ''}>${esc(t)}</span>`;
const frame = (t, attrs = '') => `<span class="l3-frame" data-dk-box${attrs ? ' ' + attrs : ''}>${esc(t)}</span>`;
const sent = (html, attrs = '', cls = 'l3-sent') => `<span class="${cls}" data-dk-box${attrs ? ' ' + attrs : ''}>${html}</span>`;
/** a writing row (school ruling) of w x h */
const writeRow = (w, h = 44, attrs = '') => `<div data-dk-box data-dk-writerow="1"${attrs ? ' ' + attrs : ''} style="line-height:0;flex-shrink:0">${writingRow({ w: Math.round(w), h, glyphH: Math.round(h * 0.6), xHeight: true }).svg}</div>`;
const lead = (inner, attrs = '') => card(inner, W, 'auto', `data-l3-lead="1"${attrs ? ' ' + attrs : ''}`, 'padding:7px 12px;display:flex;flex-direction:column;gap:3px', 'l3-card l3-cream l3-lead');
/** a zone whose grid rows share the height the page leaves (never below minRow) */
const fillGrid = (cols, rows, minRow, gp = 8, extra = '') => `display:grid;grid-template-columns:repeat(${cols},minmax(0,1fr));grid-template-rows:repeat(${rows},minmax(${minRow}px,1fr));gap:${gp}px;width:${W}px;flex:1 1 auto;min-height:${rows * minRow + (rows - 1) * gp}px;${extra}`;
const zone = (name, inner, extra = '') => `<div data-l3-zone="${name}" style="display:flex;flex-direction:column;gap:6px;width:${W}px;${extra}">${inner}</div>`;
/** the teacher's page: a page of its own after the child's page (the same PDF) */
function teacherPage(title, parts) {
  const body = parts.map((x) => (x.label ? `<div style="font-family:'Baloo 2',cursive;font-weight:700;font-size:17px;line-height:22px;color:${T.teal}" data-l3-teacherlabel="1">${esc(x.label)}</div>` : '') +
    `<div data-l3-teacher="1" style="font-family:'Nunito',sans-serif;font-weight:700;font-size:16px;line-height:23px;color:#4E483F${x.pre ? ';white-space:pre-line' : ''}">${esc(x.text)}</div>`).join('');
  return { title: 'Für die Lehrkraft: ' + title, bodyHtml: `<div data-l3-teacherpage="1" style="display:flex;flex-direction:column;gap:10px;width:${W}px;padding-top:6px">${body}</div>` };
}
const take = (rng, pool, n) => rng.shuffle(pool.slice()).slice(0, n);
/** draw until ok(list) holds (400 tries), else throw: a page that cannot keep its rule is never printed */
function drawUntil(rng, make, ok, what) {
  for (let t = 0; t < 400; t++) { const x = make(); if (ok(x)) return x; }
  throw new Error('lit-de-3a: no draw for ' + what);
}
const cnt = (arr, f) => arr.filter(f).length;
/** a sentence with ___ split round its gap */
const split = (s) => { const i = s.indexOf('___'); return [s.slice(0, i), s.slice(i + 3)]; };
/** the text before a gap must not end in a space next to punctuation: „eine ___.“ prints „eine [gap].“ */
const around = (s, gapHtml) => { const [a, b] = split(s); return esc(a) + gapHtml + esc(b); };
/** choice chips: the options in a fixed order, one of them right */
const choices = (opts, right, extra = '') => opts.map((o) => chip(o, `data-l3-opt="${esc(o)}" data-l3-right="${o === right ? 1 : 0}"${extra}`)).join('');
/** a Klasse-3 hand writes about 3.5 mm a letter (1 mm = 3.78 px): a write field holds its answer at that size (the review
 *  2026-12-07: «am schnellsten» needs about 5 cm, a list of four things about two lines) */
const HAND = 13.2;
const fits = (text, w) => String(text).length * HAND <= w;
/** the answer order of a copy, for answers of two classes (ver/vor, habe/bin, als/wie, A/B, ja/nein …): every pattern of n
 *  answers that keeps ok(), in an order shuffled once by a constant seed; copy v takes pattern (v - 1) mod K, so two copies
 *  in a row never ask in the same order (the review: answers passed on by position) while every place holds each class
 *  about as often as the pattern set does */
const PATTERNS = {};
function classPattern(variant, n, ok, salt) {
  const k = salt + ':' + n;
  if (!PATTERNS[k]) {
    const all = [];
    for (let m = 0; m < (1 << n); m++) { const p = []; for (let i = 0; i < n; i++) p.push((m >> i) & 1); if (ok(p)) all.push(p); }
    if (all.length < 2) throw new Error('lit-de-3a: fewer than two answer patterns for ' + k);
    PATTERNS[k] = makeRng('lit-de-3a-patterns-' + k).shuffle(all);
  }
  const list = PATTERNS[k];
  return list[(((Number(variant) || 1) - 1) % list.length + list.length) % list.length].slice();
}
/** fill a pattern: place i takes an unused item of class pattern[i] (pools[0] / pools[1] drawn without repeat) */
function fillPattern(rng, pattern, pools) {
  const left = pools.map((p) => rng.shuffle(p.slice()));
  return pattern.map((c) => { if (!left[c].length) throw new Error('lit-de-3a: a pattern asks for more items than the pool holds'); return left[c].shift(); });
}

/* ================================================================ G3-653 Nomen mit -ung, -heit, -keit */
MODES.nachsilben = (lv, rng) => {
  const X = B.NACH;
  const EX = { 1: ['wohnen', 'Wohnung'], 2: ['krank', 'Krankheit'], 3: ['freundlich', 'Freundlichkeit'] };
  const lines = [
    `<span class="l3-sent">Aus Verben werden Nomen: wohn<span class="l3-trace">en</span> + ung → die Wohnung</span>`,
    lv >= 2 ? `<span class="l3-sent">Aus Adjektiven werden Nomen: krank + heit → die Krankheit</span>` : '',
    lv >= 3 ? `<span class="l3-sent">-keit steht nach -lich, -ig, -bar und -sam: freundlich → die Freundlichkeit</span>` : '',
    `<span class="l3-head">Nomen mit -ung, -heit und -keit schreibst du groß. Ihr Begleiter ist immer „die“.</span>`,
  ].filter(Boolean);
  const merk = lead(lines.join(''), 'data-l3-merk="nach"');
  const kinds = lv === 1 ? ['ung'] : lv === 2 ? ['ung', 'heit'] : ['ung', 'heit', 'keit'];
  const used = new Set([EX[1][0], EX[2][0], EX[3][0]]);
  const all = kinds.flatMap((k) => X[k].map((x) => ({ k, base: x[0], stem: x[1], noun: x[2] }))).filter((x) => !used.has(x.base));
  const nM = lv === 3 ? 7 : 8, nS = lv === 3 ? 3 : 4;
  const sentOf = Object.fromEntries(X.sentences.map((s) => [s[0], s]));
  const pick = drawUntil(rng, () => {
    const sh = rng.shuffle(all.slice());
    const sents = sh.filter((x) => sentOf[x.base]).slice(0, nS);
    const machine = sh.filter((x) => !sents.includes(x)).slice(0, nM);
    return { machine, sents };
  }, ({ machine, sents }) => {
    if (machine.length < nM || sents.length < nS) return false;
    const c = (k) => cnt(machine, (x) => x.k === k);
    if (lv === 2) return c('ung') >= 3 && c('ung') <= 5 && new Set(sents.map((x) => x.k)).size === 2;
    if (lv === 3) return kinds.every((k) => c(k) >= 2) && new Set(sents.map((x) => x.k)).size >= 2;
    return true;
  }, 'nachsilben');
  const CHW = { 1: 70, 2: 140, 3: 212 };
  const ends = { ung: '-ung', heit: '-heit', keit: '-keit' };
  const rowsHtml = pick.machine.map((x, i) => {
    const baseHtml = lv === 1 ? `${esc(x.stem)}<span class="l3-trace">${esc(x.base.slice(x.stem.length))}</span>` : esc(x.base);
    const suf = lv === 1 ? chip('-ung', 'data-l3-given="1"') : choices(kinds.map((k) => ends[k]), ends[x.k]);
    return card(row(`<span class="l3-sent" data-dk-box style="width:120px">${baseHtml}</span><span class="l3-big">+</span>` + `<span data-dk-box style="display:flex;gap:6px;width:${CHW[lv]}px">${suf}</span>` +
      art(A.arrowRight(28, 16)) + `<span class="l3-sent">die</span>` + writeRow(411 - CHW[lv], 42, 'data-l3-write="noun"'), 8), W, 'auto',
    `data-l3-item="m${i}" data-l3-word="${esc(x.base)}" data-l3-key="${esc(x.noun)}" data-l3-suffix="${x.k}"`, 'padding:2px 10px;display:flex;align-items:center');
  }).join('');
  const zones = [merk, `<div data-l3-zone="machine" style="${fillGrid(1, nM, 44, 6)}">${rowsHtml}</div>`];
  const sHtml = pick.sents.map((x, i) => {
    const s = sentOf[x.base];
    return card(row(chip(x.base, 'data-l3-base="1"') + sent(around(s[2], gap(150, 30, 'data-l3-gapkey="noun"'))), 10), W, 'auto',
      `data-l3-item="s${i}" data-l3-word="${esc(x.base)}" data-l3-key="${esc(x.noun)}" data-l3-suffix="${x.k}"`, 'padding:4px 10px;display:flex;align-items:center');
  }).join('');
  zones.push(zone('sentences', head('Bilde das Nomen aus dem Wort am Anfang der Zeile und schreibe es in die Lücke.') + sHtml));
  if (lv === 3) zones.push(zone('why', head('Warum schreibst du diese Wörter groß? Schreibe einen Satz.') + writeRow(W, 46, 'data-l3-write="why"')));
  return { html: zones.join(''), meta: { machine: pick.machine.map((x) => `${x.base}→${x.noun}`), sentences: pick.sents.map((x) => x.base) } };
};

/* ================================================================ G3-654 Präsens und Präteritum */
const praesens = (stem, p) => stem + p[1];
const praet = (stem, p) => stem + p[2];
MODES.praeteritum = (lv, rng, ctx) => {
  const X = B.PRAET;
  const P = Object.fromEntries(X.persons.map((p) => [p[0], p]));
  const tl = card(`<div style="display:flex;justify-content:space-between;width:100%">${head('gestern: Präteritum', '', 'color:' + T.coral)}${head('heute: Präsens')}</div>` +
    art(A.timeLine(W - 34, 30)) + `<div style="display:flex;justify-content:space-between;width:100%"><span class="l3-sent" data-dk-box>Gestern spielte ich.</span><span class="l3-sent" data-dk-box>Heute spiele ich.</span></div>`,
  W, 'auto', 'data-l3-merk="time"', 'padding:6px 14px;display:flex;flex-direction:column;gap:2px', 'l3-card l3-cream l3-lead');
  const tx = lv === 3 ? X.texts[((Number(ctx.variant) || 1) - 1) % X.texts.length] : null;
  const pool = X.verbs.filter((v) => v[0] !== 'spielen' && !(tx && tx.past.includes(v[1] + 'te')));
  const persons = lv === 1 ? ['ich'] : ['ich', 'du', 'er', 'wir'];
  const nT = lv === 3 ? 3 : 5, nS = lv === 3 ? 0 : 6;
  // heute (class 0) or gestern (class 1) by the copy's pattern: two copies in a row never ask in the same order
  const tPat = nS ? classPattern(ctx && ctx.variant, nS, (q) => { const k = q.reduce((a, b) => a + b, 0); return k >= 2 && k <= 4; }, 'praet-time') : [];
  const draw = drawUntil(rng, () => {
    const vs = rng.shuffle(pool.slice());
    const tab = vs.slice(0, nT).map((v) => ({ v, p: rng.pick(persons) }));
    const sen = vs.slice(nT, nT + nS).map((v, i) => ({ v, p: rng.pick(persons), past: tPat[i] === 1 }));
    return { tab, sen };
  }, ({ tab, sen }) => {
    if (lv >= 2 && new Set(tab.concat(sen).map((x) => x.p)).size < Math.min(4, tab.length + sen.length)) return false;
    return true;
  }, 'praeteritum');
  const colW = Math.floor((W - 20 - 130) / 2);
  const hdr = `<div style="display:flex;gap:8px;padding:0 10px">${head('Grundform', '', 'width:130px')}${head('gestern (Präteritum)', '', `width:${colW}px`)}${head('heute (Präsens)', '', `width:${colW}px`)}</div>`;
  const tHtml = draw.tab.map((x, i) => card(row(`<span class="l3-sent" data-dk-box style="width:122px">${esc(x.v[0])}</span>` +
    ['past', 'now'].map((k) => `<span data-dk-box style="display:flex;align-items:center;gap:6px;width:${colW}px"><span class="l3-sent">${x.p}</span>${writeRow(colW - 40, 42, `data-l3-write="${k}"`)}</span>`).join(''), 8), W, 'auto',
  `data-l3-item="t${i}" data-l3-word="${esc(x.v[0])}" data-l3-person="${x.p}" data-l3-key="${esc(praet(x.v[1], P[x.p]) + '|' + praesens(x.v[1], P[x.p]))}"`, 'padding:2px 10px;display:flex;align-items:center')).join('');
  const zones = [tl, `<div data-l3-zone="table" style="display:flex;flex-direction:column;gap:6px;width:${W}px;flex:1 1 auto;justify-content:space-around">${hdr}${tHtml}</div>`];
  const meta = { table: draw.tab.map((x) => `${x.p} ${x.v[0]}`) };
  if (nS) {
    const sHtml = draw.sen.map((x, i) => {
      const pre = x.past ? 'Gestern' : 'Heute';
      return card(row(chip(x.v[0], 'data-l3-base="1"') + sent(`${pre} ${gap(118, 30, 'data-l3-gapkey="verb"')} ${esc(x.p)} ${esc(x.v[2])}.`), 10), W, 'auto',
        `data-l3-item="s${i}" data-l3-word="${esc(x.v[0])}" data-l3-person="${x.p}" data-l3-time="${x.past ? 'past' : 'now'}" data-l3-key="${esc(x.past ? praet(x.v[1], P[x.p]) : praesens(x.v[1], P[x.p]))}"`, 'padding:3px 10px;display:flex;align-items:center');
    }).join('');
    zones.push(zone('sentences', head('Heute oder gestern? Setze das Verb in der richtigen Zeitform ein.') + sHtml));
    meta.sentences = draw.sen.map((x) => `${x.past ? 'gestern' : 'heute'} ${x.p} ${x.v[0]}`);
  } else {
    // the text of the level (drawn first: its verbs are kept out of the table)
    const box = card(tx.lines.map((l) => `<span class="l3-sent" data-dk-box style="display:block">${esc(l)}</span>`).join(''), W, 'auto', `data-l3-text="${tx.id}" data-l3-key="${tx.past.join('|')}"`, 'padding:6px 14px;display:flex;flex-direction:column;gap:2px', 'l3-card l3-cream');
    zones.push(zone('rewrite', head('Schreibe den Text in der Vergangenheit. Beginne mit „Gestern“.') + box + tx.lines.map((_, i) => writeRow(W, 44, `data-l3-write="line${i}"`)).join('')));
    meta.text = tx.id;
  }
  return { html: zones.join(''), meta };
};

/* ================================================================ G3-655 unregelmäßige Verben im Präteritum */
MODES.unregelmaessig = (lv, rng, ctx) => {
  const X = B.UNREG;
  const merk = lead(`<span class="l3-sent">Unregelmäßige Verben bekommen im Präteritum kein -te.</span><span class="l3-sent">Ihr Wortstamm ändert sich: rufen → rief, tragen → trug.</span>` +
    `<span class="l3-head">Spielt Memory: Wer findet die Grundform und das Präteritum, die zusammengehören?</span>`, 'data-l3-merk="unreg"');
  const nP = lv === 1 ? 6 : 12;
  const ex = new Set(["rufen", "tragen"]);
  const byBase = Object.fromEntries(X.pairs.map((p) => [p[0], p]));
  let story = null, pairs;
  if (lv >= 2) {
    story = X.stories[((ctx.variant || 1) + rng.int(0, X.stories.length - 1)) % X.stories.length];
    const verbs = [...new Set([...story.text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]))];
    const rest = rng.shuffle(X.pairs.filter((p) => !verbs.includes(p[0]) && !ex.has(p[0])));
    pairs = verbs.map((v) => byBase[v]).concat(rest).slice(0, nP);
  } else pairs = take(rng, X.pairs.filter((p) => !ex.has(p[0])), nP);
  const cards = rng.shuffle(pairs.flatMap((p) => [{ t: p[0], kind: 'base', pair: p[0] }, { t: p[1], kind: 'past', pair: p[0] }]));
  const cols = lv === 1 ? 4 : 6, ch = lv === 1 ? 58 : lv === 2 ? 50 : 40;
  const cardHtml = cards.map((c) => `<div class="l3-cut" data-dk-box data-l3-card="${esc(c.t)}" data-l3-pair="${esc(c.pair)}" data-l3-kind="${c.kind}" style="min-height:${ch}px"><span class="l3-sent"${cols === 6 ? ' style="font-size:15px"' : ''}>${esc(c.t)}</span></div>`).join('');
  const zones = [merk, zone('cards', `<div style="display:flex;align-items:center;gap:6px">${art(A.scissors())}${head('Schneide die Karten aus.')}</div><div style="${fillGrid(cols, cards.length / cols, ch, 6)}">${cardHtml}</div>`, 'flex:1 1 auto')];
  const meta = { pairs: pairs.map((p) => p[0]) };
  if (lv === 1) {
    const rowsHtml = rng.shuffle(pairs.slice()).map((p, i) => card(row(`<span class="l3-sent" data-dk-box style="width:110px">${esc(p[0])}</span>` + art(A.arrowRight(28, 16)) + writeRow(150, 44, 'data-l3-write="past"'), 8), Math.floor((W - 10) / 2), 'auto',
      `data-l3-item="p${i}" data-l3-word="${esc(p[0])}" data-l3-key="${esc(p[1])}"`, 'padding:2px 10px;display:flex;align-items:center')).join('');
    zones.push(zone('pairs', head('Schreibe die Paare auf.') + `<div style="${fillGrid(2, 3, 56, 8)}">${rowsHtml}</div>`, 'flex:1 1 auto'));
  } else {
    let gi = 0; const keys = [];
    const html = esc(story.text).replace(/\{(\w+)\}/g, (m, v) => { keys.push(byBase[v][1]); return `<span style="white-space:nowrap">${gap(84, 28, `data-l3-gapkey="${esc(byBase[v][1])}" data-l3-gapbase="${esc(v)}" data-l3-gi="${gi++}"`)}<span class="l3-small" style="display:inline;color:#7A7266">(${esc(v)})</span></span>`; });
    zones.push(zone('story', head(`Setze die Verben im Präteritum ein: ${story.title}`) + card(`<div class="l3-text" data-l3-story="${story.id}" style="line-height:${lv === 3 ? 31 : 34}px">${html}</div>`, W, 'auto', `data-l3-item="story" data-l3-key="${esc(keys.join('|'))}"`, 'padding:4px 12px', 'l3-card l3-cream')));
    meta.story = story.id;
    if (lv === 3) zones.push(zone('own', head('Schreibe drei eigene Sätze mit Verben von den Karten im Präteritum.') + [0, 1, 2].map((i) => writeRow(W, 42, `data-l3-write="own${i}"`)).join('')));
  }
  return { html: zones.join(''), meta };
};

/* ================================================================ G3-656 Perfekt */
function bubbleCard(look, text, w, attrs, under = '') {
  return card(`<div style="display:flex;align-items:center;gap:16px">${art(A.speaker(look, 42, 62))}<div style="display:flex;flex-direction:column;align-items:flex-start;gap:5px"><div class="l3-bubble" data-dk-box data-l3-bubbletext="1">${text}</div>${under}</div></div>`, w, 'auto', attrs, 'padding:4px 10px;display:flex;flex-direction:column;justify-content:center');
}
MODES.perfekt = (lv, rng, ctx) => {
  const X = B.PERF;
  const merk = lead(`<span class="l3-sent">Perfekt = haben oder sein + Partizip: Ich habe gemalt. Ich bin gegangen.</span>` +
    `<span class="l3-sent">Wenn du erzählst, sagst du meist das Perfekt.</span>` +
    `<span class="l3-head">Mit „sein“ bildest du das Perfekt bei vielen Verben der Bewegung: gehen, laufen, springen.</span>`, 'data-l3-merk="perf"');
  const ex = new Set(['malen', 'gehen', 'laufen', 'springen']);
  const pool = X.verbs.filter((v) => !ex.has(v[0]));
  const nB = lv === 1 ? 6 : lv === 2 ? 2 : 1, nT = lv === 1 ? 0 : lv === 2 ? 7 : 3, nR = lv === 3 ? 3 : 0;
  // haben (class 0) or sein (class 1) by the copy's pattern: two copies in a row never ask in the same order
  const used = new Set();
  const byClass = (list) => [list.filter((v) => v[1] === 'haben' && !used.has(v[0])), list.filter((v) => v[1] === 'sein' && !used.has(v[0]))];
  const take2 = (pattern, list) => { const out = fillPattern(rng, pattern, byClass(list)); out.forEach((v) => used.add(v[0])); return out; };
  const sum = (q) => q.reduce((x, y) => x + y, 0);
  const vr = ctx && ctx.variant;
  let bub = [], tab = [], rew = [];
  // the rewrite (Stufe 3): one sein verb a copy; every Perfekt sentence fits one write line in a child's hand
  if (nR) rew = take2(classPattern(vr, nR, (q) => sum(q) === 1, 'perf-r'), pool.filter((v) => v[4] && fits(v[3], W - 24)));
  if (nT) tab = take2(classPattern(vr, nT, (q) => (nT >= 5 ? sum(q) >= 2 && sum(q) <= nT - 2 : sum(q) >= 1 && sum(q) <= nT - 1), 'perf-t'), pool);
  if (lv === 1) bub = take2(classPattern(vr, nB, (q) => sum(q) >= 2 && sum(q) <= 4, 'perf-b'), pool);
  else bub = take(rng, pool.filter((v) => !used.has(v[0])), nB);
  const zones = [merk];
  const meta = { bubbles: bub.map((v) => v[0]) };
  const looks = rng.shuffle([0, 1, 2, 3, 4, 5]);
  const AUX = /(?<!\p{L})(habe|bin)(?!\p{L})/u;
  const bHtml = bub.map((v, i) => bubbleCard(looks[i % 6], lv === 1 ? esc(v[3]).replace(AUX, () => gap(62, 28, 'data-l3-gapkey="aux"')) : esc(v[3]), W, `data-l3-item="b${i}" data-l3-word="${esc(v[0])}" data-l3-aux="${v[1]}" data-l3-key="${esc(v[1] + '|' + v[2])}"`,
    lv === 1 ? `<div style="display:flex;align-items:center;gap:8px;padding-left:12px">${choices(['habe', 'bin'], v[1] === 'haben' ? 'habe' : 'bin')}</div>` : '')).join('');
  // the zone lines name only the zone's own task (the instruction above the page says the whole of it)
  zones.push(zone('bubbles', head(lv === 1 ? 'Sprechblasen: habe oder bin?' : 'Sprechblasen: die Form von haben oder sein blau, das Partizip rot') + bHtml, lv === 1 ? 'flex:1 1 auto;justify-content:space-between' : ''));
  if (nT) {
    const cw = [130, 150, W - 20 - 130 - 150 - 16];
    const hdr = `<div style="display:flex;gap:8px;padding:0 10px">${head('Grundform', '', `width:${cw[0]}px`)}${head('habe oder bin?', '', `width:${cw[1]}px`)}${head('Partizip', '', `width:${cw[2]}px`)}</div>`;
    const tHtml = tab.map((v, i) => card(row(`<span class="l3-sent" data-dk-box style="width:${cw[0]}px">${esc(v[0])}</span><span data-dk-box style="display:flex;gap:6px;width:${cw[1]}px">${choices(['habe', 'bin'], v[1] === 'haben' ? 'habe' : 'bin')}</span>` + writeRow(cw[2], 42, 'data-l3-write="part"'), 8), W, 'auto',
      `data-l3-item="t${i}" data-l3-word="${esc(v[0])}" data-l3-aux="${v[1]}" data-l3-key="${esc(v[1] + '|' + v[2])}"`, 'padding:2px 10px;display:flex;align-items:center')).join('');
    zones.push(`<div data-l3-zone="table" style="display:flex;flex-direction:column;gap:6px;width:${W}px;flex:1 1 auto;justify-content:space-around">${head('Tabelle: habe oder bin? Wie heißt das Partizip?')}${hdr}${tHtml}</div>`);
    meta.table = tab.map((v) => v[0]);
  }
  if (nR) {
    const rHtml = rew.map((v, i) => card(`<span class="l3-sent" data-dk-box>${esc(v[4])}</span>` + writeRow(W - 24, 42, 'data-l3-write="perf"'), W, 'auto',
      `data-l3-item="r${i}" data-l3-word="${esc(v[0])}" data-l3-aux="${v[1]}" data-l3-key="${esc(v[1] + '|' + v[2])}"`, 'padding:4px 10px;display:flex;flex-direction:column;gap:2px')).join('');
    zones.push(zone('rewrite', head('Im Perfekt erzählen: Schreibe die Sätze neu.') + rHtml));
    meta.rewrite = rew.map((v) => v[0]);
  }
  return { html: zones.join(''), meta };
};

/* ================================================================ G3-657 Steigerung */
const amForm = (a) => 'am ' + a[2];
MODES.steigerung = (lv, rng, ctx) => {
  const X = B.STEIG;
  const merk = lead(`<span class="l3-sent">Grundstufe → Vergleichsstufe → Höchststufe</span>` + (lv < 3 ? `<span class="l3-sent">klein → kleiner → am kleinsten</span>` : '') +
    (lv === 2 ? `<span class="l3-sent">Oft kommt ein Umlaut dazu: alt → älter → am ältesten.</span>` : '') +
    (lv === 3 ? `<span class="l3-sent">Manche Adjektive sind unregelmäßig: nah → näher → am nächsten.</span>` : '') +
    `<span class="l3-head">Vergleiche mit „als“, wenn etwas anders ist. Vergleiche mit „so … wie“, wenn es gleich ist.</span>`, 'data-l3-merk="steig"');
  // the stairs of the level: level 1 the two regular ones, level 2 the two umlaut ones, level 3 hoch and one other
  const st = lv === 1 ? X.stairs.filter((s) => s.level === 1) : lv === 2 ? X.stairs.filter((s) => s.level === 2) : [X.stairs.find((s) => s.adj === 'hoch'), rng.pick(X.stairs.filter((s) => s.level === 2))];
  const all = [].concat(X.regular, X.umlaut, X.irregular);
  const formsOf = (adj) => all.find((a) => a[0] === adj);
  const sw = Math.floor((W - 10) / 2), PR = 60, SH = 54, iw = sw - 24;
  const y1 = 8 + PR + SH + 4, yW = y1 + 30, sh = yW + 2 * 40 + 6 + 8;
  const stHtml = st.map((s, i) => {
    const f = formsOf(s.adj);
    const stepW = iw / 3, tops = [0.72, 0.46, 0.2].map((t) => 8 + PR + t * SH);
    // each picture stands on its step (the step's top is the picture's bottom)
    const pics = s.pics.map((p, k) => { const px = Math.round(PR * s.sizes[k]); return `<div style="position:absolute;left:${Math.round(10 + k * stepW + (stepW - px) / 2)}px;top:${Math.round(tops[k] - px)}px">${picBox(p, px)}</div>`; }).join('');
    const base = `<div style="position:absolute;left:10px;top:${y1}px;width:${Math.round(stepW)}px;display:flex;justify-content:center"><span class="l3-sent" data-dk-box>${esc(f[0])}</span></div>`;
    // the two answers on lines under the stairs, each the full width of the stair box (a Klasse-3 hand: «am schnellsten»
    // needs about 5 cm; the review 2026-12-07)
    const lines = `<div style="position:absolute;left:10px;top:${yW}px;width:${iw}px;display:flex;flex-direction:column;gap:6px">` +
      row(small('Vergleichsstufe:', '', 'width:116px;white-space:nowrap') + writeRow(iw - 122, 40, 'data-l3-write="comp"'), 6) +
      row(small('Höchststufe:', '', 'width:84px;white-space:nowrap') + `<span class="l3-sent" style="width:26px">am</span>` + writeRow(iw - 122, 40, 'data-l3-write="sup"'), 6) + '</div>';
    // the stairs are drawn under the pictures: not a box of their own (the pictures stand on them)
    return card(`<div style="position:absolute;left:10px;top:${8 + PR}px;line-height:0">${A.stairs(iw, SH)}</div>${pics}${base}${lines}`, sw, sh, `data-l3-item="st${i}" data-l3-word="${esc(f[0])}" data-l3-key="${esc(f[1] + '|' + amForm(f))}"`, '');
  }).join('');
  const zones = [merk, `<div data-l3-zone="stairs" style="display:flex;gap:10px;width:${W}px">${stHtml}</div>`];
  // the table: words without pictures; never a word the box or the stairs show (klein, alt, nah)
  const onStairs = new Set(st.map((s) => s.adj).concat(['klein', 'alt', 'nah']));
  const fresh = (list) => list.filter((a) => !onStairs.has(a[0]));
  const nW = 3;
  // Stufe 3 practises the irregular ones: gut and viel always, and one umlaut word
  const words = drawUntil(rng, () => (lv === 1 ? take(rng, fresh(X.regular), nW) : lv === 2 ? take(rng, fresh(X.umlaut), 2).concat(take(rng, fresh(X.regular), 1))
    : X.irregular.filter((a) => a[0] === 'gut' || a[0] === 'viel').concat(take(rng, fresh(X.umlaut), 1))),
  (ws) => ws.length === nW, 'steigerung words');
  const wl = rng.shuffle(words.slice());
  const cw = Math.floor((W - 20 - 110 - 16) / 2);
  const tHtml = wl.map((a, i) => card(row(`<span class="l3-sent" data-dk-box style="width:110px">${esc(a[0])}</span>` + writeRow(cw, 42, 'data-l3-write="comp"') + `<span data-dk-box style="display:flex;align-items:center;gap:4px;width:${cw}px"><span class="l3-sent">am</span>${writeRow(cw - 38, 42, 'data-l3-write="sup"')}</span>`, 8), W, 'auto',
    `data-l3-item="w${i}" data-l3-word="${esc(a[0])}" data-l3-key="${esc(a[1] + '|' + amForm(a))}"`, 'padding:2px 10px;display:flex;align-items:center')).join('');
  zones.push(`<div data-l3-zone="table" style="display:flex;flex-direction:column;gap:5px;width:${W}px;flex:1 1 auto;justify-content:space-around">${head('Tabelle: Vergleichsstufe und Höchststufe')}${tHtml}</div>`);
  // als (class 0) or wie (class 1) by the copy's pattern
  const nA = lv === 3 ? 2 : 3;
  const sum = (q) => q.reduce((x, y) => x + y, 0);
  const pat = classPattern(ctx && ctx.variant, nA, (q) => (nA < 3 ? sum(q) === 1 : sum(q) >= 1 && sum(q) <= nA - 1), 'steig-aw');
  const asked = new Set(st.map((x) => formsOf(x.adj)).concat(words).flatMap((a) => [a[1], a[2]]));
  const aw = drawUntil(rng, () => fillPattern(rng, pat, [X.alsWie.filter((x) => x[1] === 'als'), X.alsWie.filter((x) => x[1] === 'wie')]),
    (list) => list.every((x) => !x[0].split(/[^\p{L}]+/u).some((w) => asked.has(w))), 'als wie');
  const aHtml = aw.map((x, i) => card(row(sent(around(x[0], gap(54, 30, 'data-l3-gapkey="alswie"'))), 8), W, 'auto',
    `data-l3-item="a${i}" data-l3-key="${x[1]}"`, 'padding:3px 10px;display:flex;align-items:center')).join('');
  zones.push(zone('alswie', head('als oder wie?') + aHtml));
  if (lv === 3) zones.push(zone('own', head('Schreibe einen eigenen Satz mit „als“.') + writeRow(W, 38, 'data-l3-write="own"')));
  return { html: zones.join(''), meta: { stairs: st.map((s) => s.adj), words: wl.map((a) => a[0]), alswie: aw.map((x) => x[0].slice(0, 18)) } };
};

/* ================================================================ G3-658 Nomen für Gefühle */
MODES.gefuehle = (lv, rng) => {
  const X = B.GEF;
  const merk = lead(`<span class="l3-sent">Auch Wörter für Gefühle und Gedanken sind Nomen: die Freude, der Mut, die Idee.</span>` +
    (lv >= 2 ? `<span class="l3-sent">Begleiterprobe: Passt der, die oder das davor? Dann ist es ein Nomen.</span>` : '') +
    `<span class="l3-head">Nomen schreibst du groß.</span>`, 'data-l3-merk="gef"');
  const nC = lv === 1 ? 6 : 3, nL = lv === 1 ? 0 : lv === 2 ? 2 : 1;
  const feels = take(rng, X.feelings, nC);
  const extra = X.extra.concat(X.feelings.filter((f) => !feels.includes(f)).map((f) => f[0]));
  const store = rng.shuffle(feels.map((f) => f[0]).concat(take(rng, extra, 2)));
  const storeHtml = card(`${head('Wortspeicher')}<div style="display:flex;flex-wrap:wrap;gap:6px 8px">${store.map((w) => chip(w, `data-l3-store="${esc(w)}"`)).join('')}</div>`, W, 'auto', 'data-l3-zone="store"', 'padding:6px 12px;display:flex;flex-direction:column;gap:4px');
  // the write line holds the longest noun of the bank with its Begleiter («die Überraschung») in a child's hand
  const nw = Math.max(230, Math.ceil(Math.max(...X.feelings.map((f) => f[0].length)) * HAND) + 12);
  const cHtml = feels.map((f, i) => {
    const s = rng.pick(f[2]);
    return card(row(picBox(f[1], 58) + `<div class="l3-text" data-dk-box style="line-height:24px;font-size:16px;flex:1 1 auto">${esc(s)}</div>` + writeRow(nw, 44, 'data-l3-write="noun"'), 10), W, 'auto',
      `data-l3-item="c${i}" data-l3-word="${esc(s)}" data-l3-face="${esc(f[1])}" data-l3-key="${esc(f[0])}"`, 'padding:4px 10px;display:flex;align-items:center');
  }).join('');
  const zones = [merk, storeHtml, `<div data-l3-zone="cards" style="display:flex;flex-direction:column;gap:6px;width:${W}px;flex:1 1 auto;justify-content:space-around">${head('Wie fühlt sich das Kind? Schreibe das Nomen mit Begleiter auf.')}${cHtml}</div>`];
  const meta = { feelings: feels.map((f) => f[0]) };
  if (nL) {
    // a lower-case sentence never names a feeling a card on the page asks for (the card's answer is not given away)
    const asked = new Set(feels.map((f) => f[0].split(' ')[1]));
    const ls = drawUntil(rng, () => take(rng, X.lower, nL), (s) => s.every((x) => !x[1].some((n) => asked.has(n))), 'gefuehle lower');
    // the key: every capital the copy needs, the first word of the sentence first, then the nouns
    const capsOf = (x) => { const first = capFirst(x[0].split(' ')[0]); return [first].concat(x[1].filter((n) => n !== first)); };
    const lHtml = ls.map((x, i) => card(`<span class="l3-sent" data-dk-box>${esc(x[0])}</span>` + writeRow(W - 24, 42, 'data-l3-write="copy"'), W, 'auto',
      `data-l3-item="l${i}" data-l3-word="${esc(x[0])}" data-l3-key="${esc(capsOf(x).join('|'))}"`, 'padding:4px 10px;display:flex;flex-direction:column;gap:2px')).join('');
    zones.push(zone('lower', head('Hier fehlen die großen Buchstaben. Schreibe die Sätze richtig ab.') + lHtml));
    meta.lower = ls.map((x) => x[0].slice(0, 16));
  }
  if (lv === 3) zones.push(zone('own', head('Schreibe zwei Sätze mit Nomen für Gefühle.') + writeRow(W, 42, 'data-l3-write="own0"') + writeRow(W, 42, 'data-l3-write="own1"')));
  return { html: zones.join(''), meta };
};

/* ================================================================ G3-659 Umstellprobe */
const LOWER_START = new Set(['Die', 'Der', 'Das', 'Ein', 'Eine']);
const lowerStart = (s) => { const w = s.split(' ')[0]; return LOWER_START.has(w) ? w.toLowerCase() + s.slice(w.length) : s; };
const capFirst = (s) => s[0].toUpperCase() + s.slice(1);
MODES.umstellprobe = (lv, rng) => {
  const X = B.UMST;
  const merk = lead(`<span class="l3-sent">Die Katze | schläft | auf dem Sofa. → Auf dem Sofa | schläft | die Katze.</span>` +
    `<span class="l3-head">Umstellprobe: Wörter, die beim Umstellen zusammenbleiben, sind ein Satzglied. Das Verb bleibt an der zweiten Stelle.</span>`, 'data-l3-merk="umst"');
  const zones = [merk];
  const meta = {};
  // the cards to cut: about 18 mm high, the word in 26 px (the review: 15 x 9 mm is too small to cut and move); a row of
  // cards may wrap
  const cut = (w) => `<div class="l3-cut l3-cutbig" data-dk-box data-l3-card="${esc(w)}"><span class="l3-sent">${esc(w)}</span></div>`;
  const cutRow = (cardsHtml) => `<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">${art(A.scissors())}${cardsHtml}</div>`;
  const capital = small('Denk an den großen Anfangsbuchstaben am Satzanfang.', 'data-l3-capital="1"', 'color:' + T.coral);
  if (lv === 1) {
    const ss = take(rng, X.three.filter((s) => s[0] !== 'Die Katze'), 4);
    const html = ss.map((s, i) => {
      const cards = s.map((g, k) => cut(k === 0 ? lowerStart(g) : g)).join('') + cut('.');
      const other = `${capFirst(s[2])} ${s[1]} ${lowerStart(s[0])}.`;
      return card(cutRow(cards) + writeRow(W - 24, 42, 'data-l3-write="order"'), W, 'auto', `data-l3-item="u${i}" data-l3-word="${esc(s.join(' '))}" data-l3-key="${esc(other)}"`, 'padding:5px 10px;display:flex;flex-direction:column;gap:6px');
    }).join('');
    zones.push(`<div data-l3-zone="sentences" style="display:flex;flex-direction:column;gap:6px;width:${W}px;flex:1 1 auto;justify-content:space-between"><div style="display:flex;flex-direction:column;gap:2px">${head('Schneide die Satzglieder aus. Lege den Satz anders und schreibe ihn auf.')}${capital}</div>${html}</div>`);
    meta.sentences = ss.map((s) => s[0] + ' ' + s[1]);
  } else {
    const nS = 2;
    const ss = take(rng, X.four.filter((s) => s.s[0] !== 'Die Katze'), nS);
    const html = ss.map((x, i) => {
      const words = x.s.flatMap((g, k) => (k === 0 ? lowerStart(g) : g).split(' '));
      const shown = drawUntil(rng, () => rng.shuffle(words.slice()), (w) => w.join(' ') !== words.join(' '), 'umst words');
      const cards = shown.map((w) => cut(w)).join('') + cut('.');
      const groups = x.s.map((g, k) => (k === 0 ? lowerStart(g) : g)).join('|');
      let inner = cutRow(cards);
      if (lv === 2) inner += writeRow(W - 24, 42, 'data-l3-write="order1"') + writeRow(W - 24, 42, 'data-l3-write="order2"');
      else {
        const qk = rng.pick(Object.keys(x.q).map(Number));
        inner += writeRow(W - 24, 42, 'data-l3-write="order1"') + `<span class="l3-sent" data-dk-box data-l3-question="${qk}">Frage: ${esc(x.q[qk])} Beginne mit der Antwort:</span>` + writeRow(W - 24, 42, 'data-l3-write="answer"');
        return card(inner, W, 'auto', `data-l3-item="u${i}" data-l3-word="${esc(x.s.join(' '))}" data-l3-groups="${esc(groups)}" data-l3-qk="${qk}" data-l3-key="${esc(capFirst(x.s[qk]))}"`, 'padding:5px 10px;display:flex;flex-direction:column;gap:6px');
      }
      return card(inner, W, 'auto', `data-l3-item="u${i}" data-l3-word="${esc(x.s.join(' '))}" data-l3-groups="${esc(groups)}" data-l3-key="${esc(groups)}"`, 'padding:5px 10px;display:flex;flex-direction:column;gap:6px');
    }).join('');
    zones.push(`<div data-l3-zone="sentences" style="display:flex;flex-direction:column;gap:6px;width:${W}px;flex:1 1 auto;justify-content:space-between"><div style="display:flex;flex-direction:column;gap:2px">${head(lv === 2 ? 'Schneide die Wörter aus. Lege drei verschiedene Sätze und schreibe zwei davon auf. Rahme die Satzglieder ein.' : 'Lege die Wörter zu Sätzen. Schreibe einen Satz auf. Beginne den zweiten mit der Antwort auf die Frage.', '', 'white-space:normal')}${capital}</div>${html}</div>`);
    meta.sentences = ss.map((x) => x.s[0] + ' ' + x.s[1]);
  }
  return { html: zones.join(''), meta };
};

/* ================================================================ G3-660 Prädikat */
const frames = (f, attrsFn = () => '') => f.map((g, k) => (g === '?' ? `<span class="l3-sent">?</span>` : frame(g, attrsFn(k)))).join('');
MODES.praedikat = (lv, rng) => {
  const X = B.PRAED;
  const merk = lead(`<span class="l3-sent">Das Prädikat sagt, was jemand tut oder was geschieht. Male es rot an.</span>` +
    (lv >= 2 ? `<span class="l3-sent">Manchmal hat das Prädikat zwei Teile: Der Zug | fährt | um acht Uhr | ab.</span>` : '') +
    (lv >= 3 ? `<span class="l3-head">In Fragen ohne Fragewort steht das Prädikat ganz vorn.</span>` : ''), 'data-l3-merk="praed"');
  const zones = [merk];
  const one = X.one, two = X.two;
  const meta = {};
  let items;
  const twoRow = (x) => x.f.join(' ').length * 9.8 + x.f.length * 24 + (lv === 3 ? 110 : 250) > W - 24;
  if (lv === 1) items = drawUntil(rng, () => take(rng, one, 9).map((x) => ({ ...x, kind: 'one' })), (it) => cnt(it, twoRow) <= 3, 'praedikat rows');
  else if (lv === 2) items = drawUntil(rng, () => rng.shuffle(take(rng, one, 4).map((x) => ({ ...x, kind: 'one' })).concat(take(rng, two, 4).map((x) => ({ ...x, kind: 'two' })))), (it) => cnt(it, twoRow) <= 4, 'praedikat rows');
  else items = drawUntil(rng, () => rng.shuffle(take(rng, one, 2).map((x) => ({ ...x, kind: 'one' })).concat(take(rng, two, 1).map((x) => ({ ...x, kind: 'two' })), take(rng, X.questions, 5).map((x) => ({ ...x, kind: 'q' })))),
    (it) => { const firsts = cnt(it, (x) => x.p[0] === 0); return firsts >= 2 && firsts <= 4; }, 'praedikat questions');
  const hHtml = items.map((x, i) => {
    const fr = frames(x.f, (k) => `data-l3-frame="${k}"`);
    const end = x.kind === 'q' ? '' : `<span class="l3-sent">.</span>`;
    let tail;
    if (lv === 3) tail = `<span style="flex:1"></span>${small('Stelle:', '', 'display:inline')}${gap(40, 30, 'data-l3-gapkey="place"')}`;
    else tail = `<span style="flex:1"></span>${small('Grundform:', '', 'display:inline')}${writeRow(150, 40, 'data-l3-write="inf"')}`;
    const key = lv === 3 ? String(x.p[0] + 1) : (x.g || '');
    const inner = twoRow(x) ? `<span data-dk-box style="display:flex;align-items:center;gap:5px">${fr}${end}</span>` + row(tail, 6, 'width:100%') : row(`<span data-dk-box style="display:flex;align-items:center;gap:5px">${fr}${end}</span>` + tail, 6, 'width:100%');
    return card(inner, W, 'auto',
      `data-l3-item="p${i}" data-l3-word="${esc(x.f.join(' '))}" data-l3-pred="${x.p.join(',')}" data-l3-kind="${x.kind}" data-l3-key="${esc(key)}"`, 'padding:3px 10px;display:flex;flex-direction:column;align-items:flex-start;gap:3px');
  }).join('');
  zones.push(`<div data-l3-zone="sentences" style="display:flex;flex-direction:column;gap:5px;width:${W}px;flex:1 1 auto;justify-content:space-around">${head(lv === 3 ? 'Male das Prädikat rot an. An welcher Stelle steht sein erster Teil? Schreibe die Zahl.' : lv === 2 ? 'Male das Prädikat rot an, bei zwei Teilen beide. Schreibe die Grundform.' : 'Male das Prädikat rot an. Schreibe seine Grundform.')}${hHtml}</div>`);
  meta.sentences = items.map((x) => x.f.slice(0, 2).join(' '));
  if (lv === 1) zones.push(card(sent(`Das Prädikat steht im Aussagesatz an der ${gap(110, 30, 'data-l3-gapkey="rule"')} Stelle.`), W, 'auto', 'data-l3-item="rule" data-l3-key="zweiten"', 'padding:4px 10px;display:flex;align-items:center'));
  if (lv === 2) zones.push(card(sent(`Bei zwei Teilen steht der zweite Teil am ${gap(110, 30, 'data-l3-gapkey="rule"')} des Satzes.`), W, 'auto', 'data-l3-item="rule" data-l3-key="Ende"', 'padding:4px 10px;display:flex;align-items:center'));
  if (lv === 3) {
    const rs = take(rng, one.filter((x) => !items.some((y) => y.f === x.f)), 2);
    zones.push(zone('rewrite', head('Stelle die Sätze um. Das Prädikat bleibt an der zweiten Stelle.') + rs.map((x, i) => card(row(frames(x.f) + `<span class="l3-sent">.</span>`, 5) + writeRow(W - 24, 42, 'data-l3-write="order"'), W, 'auto', `data-l3-rewrite="${i}" data-l3-word="${esc(x.f.join(' '))}"`, 'padding:4px 10px;display:flex;flex-direction:column;gap:3px')).join('')));
    meta.rewrite = rs.map((x) => x.f[0]);
  }
  return { html: zones.join(''), meta };
};

/* ================================================================ G3-661 Subjekt */
MODES.subjekt = (lv, rng, ctx) => {
  const X = B.SUBJ;
  const merk = lead(`<span class="l3-sent">Das Subjekt findest du mit der Frage: Wer oder was? Wer oder was bellt? Der Hund.</span>` +
    `<span class="l3-head">Male das Subjekt blau und das Prädikat rot an. Zeichne einen Pfeil vom Subjekt zum Prädikat.</span>`, 'data-l3-merk="subj"');
  const zones = [merk];
  const fresh = (l) => l.filter((x) => x.f[0] !== 'Der Hund');
  const nF = lv === 3 ? 4 : 7;
  // the question carries the item's verb (without it «Was?» is answered by the object too: two right answers); a plural
  // verb is asked in the singular («Wer oder was spielt?»: Wer asks with er/sie/es)
  const ask = (x) => X.ask[x.f[x.p]] || x.f[x.p];
  // the write line holds the longest subject of the bank in a child's hand («Meine Schwester»)
  const sw = Math.max(200, Math.ceil(Math.max(...X.first.concat(X.elsewhere).map((x) => x.f[x.s].length)) * HAND) + 12);
  // a long sentence puts the question and its line on a row of their own; seven of those overfill Stufe 2
  const isTwo = (x) => x.f.join(' ').length * 9.2 + x.f.length * 22 + 14 + `Wer oder was ${ask(x)}?`.length * 6.8 + sw + 24 > W - 24;
  const items = lv === 1 ? take(rng, fresh(X.first), nF) : drawUntil(rng, () => rng.shuffle(take(rng, fresh(X.first), lv === 2 ? 3 : 2).concat(take(rng, X.elsewhere, lv === 2 ? 4 : 2))), (it) => it.length === nF && it.filter(isTwo).length <= nF - 1, 'subjekt');
  const hHtml = items.map((x, i) => {
    const q = `Wer oder was ${ask(x)}?`;
    const fr = `<span data-dk-box style="display:flex;align-items:center;gap:5px">${frames(x.f, (k) => `data-l3-frame="${k}"`)}<span class="l3-sent">.</span></span>`;
    const tail = small(q, 'data-l3-ask="1"', 'display:inline') + writeRow(sw, 40, 'data-l3-write="subj"');
    // a long sentence puts the question and its line on a row of their own
    const two = isTwo(x);
    const inner = two ? fr + row(`<span style="flex:1"></span>` + tail, 6, 'width:100%') : row(fr + `<span style="flex:1"></span>` + tail, 6, 'width:100%');
    return card(inner, W, 'auto', `data-l3-item="s${i}" data-l3-word="${esc(x.f.join(' '))}" data-l3-subj="${x.s}" data-l3-pred="${x.p}" data-l3-key="${esc(x.f[x.s])}"`,
      'padding:3px 10px;display:flex;flex-direction:column;align-items:flex-start;gap:2px');
  }).join('');
  zones.push(`<div data-l3-zone="sentences" style="display:flex;flex-direction:column;gap:5px;width:${W}px;flex:1 1 auto;justify-content:space-around">${head('Frage mit dem Verb: Wer oder was …? Schreibe das Subjekt auf.')}${hHtml}</div>`);
  const meta = { sentences: items.map((x) => x.f[x.s]) };
  if (lv === 3) {
    // a singular subject (class 0) or a plural one (class 1) by the copy's pattern
    const sum = (q) => q.reduce((a, b) => a + b, 0);
    const pat = classPattern(ctx && ctx.variant, 4, (q) => sum(q) === 2, 'subj-agree');
    const ag = fillPattern(rng, pat, [X.agree.filter((x) => x[1] !== x[2]), X.agree.filter((x) => x[1] === x[2])]);
    zones.push(zone('agree', head('Setze das Verb im Präsens so ein, dass es zum Subjekt passt.') + ag.map((x, i) => card(row(chip(x[1], 'data-l3-base="1"') + sent(around(x[0], gap(124, 30, 'data-l3-gapkey="verb"'))), 10), W, 'auto',
      `data-l3-item="g${i}" data-l3-word="${esc(x[0])}" data-l3-base="${esc(x[1])}" data-l3-key="${esc(x[2])}"`, 'padding:3px 10px;display:flex;align-items:center')).join('')));
    meta.agree = ag.map((x) => x[1]);
  }
  return { html: zones.join(''), meta };
};

/* ================================================================ G3-662 Komma bei Aufzählungen */
MODES.komma = (lv, rng) => {
  const X = B.KOMMA;
  const merk = lead(`<span class="l3-sent">Im Korb sind Äpfel, Birnen und Pflaumen.</span>` +
    `<span class="l3-head">Bei einer Aufzählung trennt ein Komma die Teile. Vor „und“ und „oder“ steht kein Komma.</span>`, 'data-l3-merk="komma"');
  const nC = 2, nI = lv === 1 ? 3 : 4;
  const conts = take(rng, X.containers, nC);
  const meta = { containers: [] };
  const cHtml = conts.map((c, i) => {
    const items = take(rng, c.items, nI);
    meta.containers.push(c.id + ':' + items.map((x) => x[1].split(' ')[1]).join(','));
    const pics = items.map(([p, w]) => `<div data-dk-box style="display:flex;flex-direction:column;align-items:center;gap:1px;width:${lv === 1 ? 96 : 92}px">${pic(p, lv === 1 ? 44 : 50)}<span class="l3-small" style="text-align:center">${esc(w)}</span></div>`).join('');
    const top = row(`<div data-dk-box style="display:flex;flex-direction:column;align-items:center;gap:1px;width:118px">${pic(c.pic, lv === 1 ? 48 : 60)}<span class="l3-small" style="text-align:center">der ${esc(c.name)}</span></div>` + art(A.arrowRight(24, 14)) + pics, 8);
    // the list needs about two lines in a child's hand: the start and a line, then a full line (every level)
    const first = row(`<span class="l3-sent">${esc(c.start)}</span>` + writeRow(W - 24 - 14 - Math.ceil(c.start.length * 10.4), 42, 'data-l3-write="list"'), 8);
    const write = first + writeRow(W - 24, 42, 'data-l3-write="list2"');
    const key = `${c.start} ${items.slice(0, -1).map((x) => x[1]).join(', ')} und ${items[items.length - 1][1]}.`;
    return card(top + write, W, 'auto', `data-l3-item="c${i}" data-l3-word="${esc(c.id)}" data-l3-key="${nI - 2}" data-l3-list="${esc(key)}"`, 'padding:5px 10px;display:flex;flex-direction:column;gap:3px');
  }).join('');
  const zones = [merk, `<div data-l3-zone="containers" style="display:flex;flex-direction:column;gap:6px;width:${W}px;flex:1 1 auto;justify-content:space-around">${head('Was liegt darin? Schreibe einen Satz mit Kommas.')}${cHtml}</div>`];
  const nS = 3;
  const pool = lv === 1 ? X.nouns3 : lv === 2 ? X.nouns45 : null;
  const ss = lv === 3 ? rng.shuffle(take(rng, X.nouns45, 1).concat(take(rng, X.actions, 2))) : take(rng, pool, nS);
  const sHtml = ss.map(([pre, items, post], i) => {
    const parts = items.map((it, k) => {
      if (k === items.length - 1) return `und ${esc(it)}`;
      const key = k === items.length - 2 ? 'none' : 'comma';
      return `${esc(it)}${markBox(`data-l3-box="${key}"`)}`;
    });
    return card(`<div class="l3-text" data-dk-box style="line-height:32px">${esc(pre)} ${parts.join(' ')}${esc(post)}</div>`, W, 'auto', `data-l3-item="s${i}" data-l3-word="${esc(pre)}" data-l3-key="${items.length - 2}"`, 'padding:4px 10px;display:flex;align-items:center');
  }).join('');
  zones.push(zone('boxes', head('Setze die Kommas in die Kästchen. Ein Kästchen bleibt in jedem Satz leer.') + sHtml));
  meta.sentences = ss.map((x) => x[0]);
  return { html: zones.join(''), meta };
};

/* ================================================================ G3-663 wörtliche Rede, Begleitsatz vorn */
const SPEECH_MARKS = (verb, speech) => {
  const end = speech.slice(-1), words = speech.slice(0, -1);
  return { colon: ':', open: '„', end, close: '“', words };
};
MODES.redevorn = (lv, rng) => {
  const X = B.REDE;
  const merk = lead(`<span class="l3-sent">Tom fragt: „Wo ist mein Ball?“</span>` +
    `<span class="l3-head">Begleitsatz, Doppelpunkt, Anführungszeichen unten, das Gesagte mit seinem Zeichen, Anführungszeichen oben.</span>`, 'data-l3-merk="rede"');
  const pool = X.speech.filter((s) => s[1] !== 'Wo ist mein Ball?');
  const items = drawUntil(rng, () => take(rng, pool, 4), (s) => new Set(s.map((x) => x[1].slice(-1))).size >= 2, 'redevorn');
  const kids = take(rng, X.kids, 4);
  const meta = { speech: items.map((x) => x[1]) };
  // the marks to trace: twice the text size, a darker grey (the review: the pale text-size marks are hard to see)
  const tr = (m) => `<span class="l3-tracemark" data-l3-trace="1">${esc(m)}</span>`;
  const cHtml = items.map(([verb, speech], i) => {
    const [name, look] = kids[i];
    const m = SPEECH_MARKS(verb, speech);
    let line;
    const whole = lv === 3 && i >= 2;
    if (lv === 1) line = sent(`${esc(name)} ${esc(verb)}${tr(':')} ${tr('„')}${esc(m.words)}${tr(m.end)}${tr('“')}`, 'data-l3-line="trace"', 'l3-sent l3-traceline');
    else if (!whole) line = sent(`${esc(name)} ${esc(verb)}${markBox('data-l3-box=":"')} ${markBox('data-l3-box="„"')}${esc(m.words)}${markBox(`data-l3-box="${esc(m.end)}"`)}${markBox('data-l3-box="“"')}`, 'data-l3-line="set"');
    else line = row(small(`Schreibe den ganzen Satz mit Redezeichen. Beginne so: ${name} ${verb}`, '', 'display:inline') , 4) + writeRow(W - 24, 42, 'data-l3-write="speech"');
    const key = `${name} ${verb}: „${speech}“`;
    return card(`<div style="display:flex;align-items:center;gap:14px">${art(A.speaker(look, 44, 66))}<span class="l3-small" data-dk-box style="width:56px">${esc(name)}</span><div class="l3-bubble" data-dk-box data-l3-bubbletext="1">${esc(speech)}</div></div>` + line, W, 'auto',
      `data-l3-item="r${i}" data-l3-word="${esc(speech)}" data-l3-verb="${esc(verb)}" data-l3-name="${esc(name)}" data-l3-key="${esc(key)}"`, 'padding:6px 10px;display:flex;flex-direction:column;gap:6px');
  }).join('');
  const zones = [merk, `<div data-l3-zone="panels" style="display:flex;flex-direction:column;gap:6px;width:${W}px;flex:1 1 auto;justify-content:space-around">${head(lv === 1 ? 'Male das Gesagte gelb an. Spure die Redezeichen nach.' : lv === 2 ? 'Male das Gesagte gelb an. Setze die Redezeichen in die Kästchen.' : 'Setze die Redezeichen. Schreibe bei den letzten beiden Kindern den ganzen Satz.')}${cHtml}</div>`];
  return { html: zones.join(''), meta };
};

/* ================================================================ G3-664 Begleitsatz vorn und hinten */
const formA = (n, v, s) => `${n} ${v}: „${s}“`;
const formB = (n, v, s) => `„${s.slice(-1) === '.' ? s.slice(0, -1) : s}“, ${v} ${n}.`;
MODES.begleitsatz = (lv, rng, ctx) => {
  const X = B.REDE;
  // every level shows both places of the Begleitsatz (the lesson is vorn AND hinten) and what happens to the marks
  const merk = lead(`<span class="l3-sent" data-l3-pattern="A">A: Mia ruft: „Komm schnell!“</span>` +
    `<span class="l3-sent" data-l3-pattern="B">B: „Komm schnell!“, ruft Mia.   „Ich komme“, sagt Tom.</span>` +
    `<span class="l3-head">Steht der Begleitsatz hinten, folgt ein Komma. Der Punkt des Gesagten fällt weg. Fragezeichen und Ausrufezeichen bleiben stehen.</span>`, 'data-l3-merk="begl"');
  const zones = [merk];
  const meta = {};
  const vr = ctx && ctx.variant;
  const sum = (q) => q.reduce((a, b) => a + b, 0);
  const nF = lv === 1 ? 4 : 2;
  const field = drawUntil(rng, () => take(rng, X.field, nF), (s) => new Set(s.map((x) => x[1])).size === nF, 'field');
  const fbox = card(`<div style="display:flex;align-items:center;gap:8px">${head('Wortfeld „sagen“:', '', 'display:inline')}${['rufen', 'flüstern', 'fragen', 'antworten', 'schimpfen'].map((w) => chip(w, `data-l3-store="${w}"`)).join('')}</div>` +
    small('laut: rufen · leise: flüstern · böse: schimpfen · eine Frage: fragen · eine Antwort: antworten'), W, 'auto', 'data-l3-zone="field"', 'padding:6px 12px;display:flex;flex-direction:column;gap:4px');
  const fHtml = field.map((x, i) => card(sent(around(x[0], gap(112, 30, 'data-l3-gapkey="verb"'))), W, 'auto', `data-l3-item="f${i}" data-l3-word="${esc(x[0])}" data-l3-key="${x[1]}"`, 'padding:3px 10px;display:flex;align-items:center')).join('');
  const pool = rng.shuffle(X.ab.filter((x) => x[2] !== 'Komm schnell!'));
  const asPat = (x, p) => (p ? formB(...x) : formA(...x));
  if (lv === 1) {
    // four sentences to colour: two with the Begleitsatz in front (A), two behind (B), in the copy's order
    const pat = classPattern(vr, 4, (q) => sum(q) === 2, 'begl-colour');
    const ss = pool.slice(0, 4), rw = pool[4];
    zones.push(`<div data-l3-zone="colour" style="display:flex;flex-direction:column;gap:6px;width:${W}px;flex:1 1 auto;justify-content:space-around">${head('Begleitsatz grün, das Gesagte gelb')}${ss.map((x, i) => card(sent(esc(asPat(x, pat[i]))), W, 'auto', `data-l3-colour="${i}" data-l3-pat="${pat[i] ? 'B' : 'A'}" data-l3-word="${esc(x[2])}"`, 'padding:4px 10px;display:flex;align-items:center')).join('')}</div>`);
    zones.push(zone('rewrite', head('Stelle den Begleitsatz nach hinten.') + card(sent(esc(formA(...rw))) + writeRow(W - 24, 40, 'data-l3-write="b"'), W, 'auto', `data-l3-item="w0" data-l3-word="${esc(rw[2])}" data-l3-key="${esc(formB(...rw))}"`, 'padding:4px 10px;display:flex;flex-direction:column;gap:2px')));
    meta.colour = ss.map((x, i) => (pat[i] ? 'B:' : 'A:') + x[2]); meta.rewrite = [rw[2]];
  } else {
    const nAB = lv === 2 ? 4 : 2, nR = 2;
    // A (class 0) or B (class 1) by the copy's pattern; Stufe 3 one of each
    const pat = classPattern(vr, nAB, (q) => (nAB < 3 ? sum(q) === 1 : sum(q) >= 1 && sum(q) <= nAB - 1), 'begl-ab');
    const ab = pool.slice(0, nAB).map((x, i) => ({ x, pat: pat[i] ? 'B' : 'A' })), rw = pool.slice(nAB, nAB + nR);
    const abHtml = ab.map(({ x, pat: p }, i) => card(row(sent(esc(p === 'A' ? formA(...x) : formB(...x))) + `<span style="flex:1"></span>` + small('A oder B?', '', 'display:inline') + gap(38, 30, 'data-l3-gapkey="pat"'), 8, 'width:100%'), W, 'auto',
      `data-l3-item="a${i}" data-l3-word="${esc(x[2])}" data-l3-key="${p}"`, 'padding:3px 10px;display:flex;align-items:center')).join('');
    const rwHtml = rw.map((x, i) => card(sent(esc(formA(...x))) + writeRow(W - 24, 40, 'data-l3-write="b"'), W, 'auto', `data-l3-item="w${i}" data-l3-word="${esc(x[2])}" data-l3-key="${esc(formB(...x))}"`, 'padding:4px 10px;display:flex;flex-direction:column;gap:2px')).join('');
    zones.push(zone('ab', head('Vorn (A) oder hinten (B)?') + abHtml));
    zones.push(zone('rewrite', head('Stelle den Begleitsatz nach hinten.') + rwHtml));
    meta.ab = ab.map((y) => y.pat + ':' + y.x[2]); meta.rewrite = rw.map((x) => x[2]);
  }
  zones.push(zone('field', fbox + fHtml, lv === 1 ? 'flex:1 1 auto;justify-content:space-around' : ''));
  meta.field = field.map((x) => x[1] + ':' + x[0].slice(0, 12));
  if (lv === 3) zones.push(zone('dialog', head('Schreibe ein kurzes Gespräch zwischen zwei Kindern. Setze den Begleitsatz einmal vorn und einmal hinten.') + writeRow(W, 40, 'data-l3-write="d0"') + writeRow(W, 40, 'data-l3-write="d1"')));
  return { html: zones.join(''), meta };
};

/* ================================================================ G3-665 Wörterbuch */
const abcKey = (w) => w.toLowerCase().replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u').replace(/ß/g, 'ss');
function dictPage(p) {
  const half = Math.ceil(p.entries.length / 2);
  const col = (es) => `<div style="display:flex;flex-direction:column;gap:2px;flex:1 1 0">${es.map(([w, info]) => `<div data-dk-box data-l3-entry="${esc(w)}" style="font-family:'Nunito',sans-serif;font-size:15px;line-height:20px;color:${T.ink};white-space:nowrap"><b style="font-weight:900">${esc(w)}</b>${info ? ` <span style="font-weight:600;color:#4E483F">${esc(info)}</span>` : ''}</div>`).join('')}</div>`;
  const first = p.entries[0][0], last = p.entries[p.entries.length - 1][0];
  const tabs = 'ABCDEFGHIJKLMNOPRSTUVWZ'.split('');
  const reg = `<div data-dk-box data-l3-thumb="${p.tab}" style="display:flex;flex-direction:column;gap:0;width:20px;align-self:stretch;justify-content:space-between">${tabs.map((c) => `<span style="display:block;font-family:'Baloo 2',cursive;font-weight:700;font-size:9px;line-height:9px;text-align:center;${c === p.tab ? `background:${T.teal};color:#FFFFFF;border-radius:3px;font-size:11px;line-height:13px` : 'color:#9A9286'}">${c}</span>`).join('')}</div>`;
  return card(`<div style="display:flex;flex-direction:column;gap:4px;flex:1 1 auto"><div style="display:flex;justify-content:space-between;border-bottom:2px solid ${T.teal};padding-bottom:2px"><span data-dk-box data-l3-guide="first" style="font-family:'Nunito',sans-serif;font-weight:900;font-size:15px;color:${T.teal}">${esc(first)}</span><span data-dk-box data-l3-guide="last" style="font-family:'Nunito',sans-serif;font-weight:900;font-size:15px;color:${T.teal}">${esc(last)}</span></div>` +
    `<div style="display:flex;gap:14px">${col(p.entries.slice(0, half))}${col(p.entries.slice(half))}</div><span style="font-family:'Nunito',sans-serif;font-size:12px;color:#7A7266;text-align:center" data-dk-box>${p.page}</span></div>${reg}`, W, 'auto', `data-l3-dict="${p.id}"`, 'padding:6px 8px 6px 14px;display:flex;gap:10px;background:#FFFDF8');
}
MODES.woerterbuch = (lv, rng, ctx) => {
  const X = B.WB;
  const merk = lead(`<span class="l3-sent">${lv === 1 ? "Im Wörterbuch stehen die Wörter nach dem Abc. " : ""}Das gesuchte Wort heißt Stichwort.</span>${lv >= 2 ? '<span class="l3-sent">ä, ö, ü stehen im Wörterbuch wie a, o, u.</span>' : ''}` +
    `<span class="l3-head">${lv === 1 ? 'Das Daumenregister am Rand zeigt dir, wo die Wörter mit diesem Anfangsbuchstaben stehen.' : lv === 2 ? 'Haben Wörter den gleichen ersten Buchstaben, entscheidet der zweite.' : 'Leitwörter oben zeigen das erste und das letzte Stichwort der Seite.'}</span>`, 'data-l3-merk="wb"');
  const P = X.pages[((ctx.variant || 1) + rng.int(0, X.pages.length - 1)) % X.pages.length];
  const zones = [merk, zone('dict', head('Eine Seite aus dem Wörterbuch') + dictPage(P))];
  const E = P.entries;
  const nouns = E.filter((e) => /^(der|die|das), die /.test(e[1]));
  const arts = E.filter((e) => /^(der|die|das)/.test(e[1]));
  const tasks = [];
  const nT = lv === 3 ? 2 : 4;
  const kinds = lv === 1 ? ['plural', 'article'] : ['plural', 'article', 'next', 'prev'];
  const draw = drawUntil(rng, () => {
    const out = []; const used = new Set();
    for (let i = 0; i < nT; i++) {
      const k = kinds[(i + rng.int(0, 3)) % kinds.length];
      if (k === 'plural') { const e = rng.pick(nouns); out.push({ k, w: e[0], q: `Wie heißt die Mehrzahl von „${e[0]}“?`, a: e[1].split(', die ')[1] }); }
      if (k === 'article') { const e = rng.pick(arts); out.push({ k, w: e[0], q: `Welcher Begleiter gehört zu „${e[0]}“?`, a: e[1].split(',')[0] }); }
      if (k === 'next') { const j = rng.int(0, E.length - 2); out.push({ k, w: E[j][0], q: `Welches Stichwort steht nach „${E[j][0]}“?`, a: E[j + 1][0] }); }
      if (k === 'prev') { const j = rng.int(1, E.length - 1); out.push({ k, w: E[j][0], q: `Welches Stichwort steht vor „${E[j][0]}“?`, a: E[j - 1][0] }); }
    }
    return out;
  }, (o) => new Set(o.map((x) => x.w)).size === o.length && new Set(o.map((x) => x.k)).size >= Math.min(2, kinds.length), 'wb tasks');
  tasks.push(...draw);
  const tw = Math.floor((W - 10) / 2);
  const tHtml = tasks.map((t, i) => card(`<span class="l3-small" data-dk-box style="font-size:14px;line-height:18px;white-space:nowrap">${esc(t.q)}</span>` + writeRow(tw - 20, 40, 'data-l3-write="search"'), tw, 'auto',
    `data-l3-item="q${i}" data-l3-word="${esc(t.w)}" data-l3-task="${t.k}" data-l3-key="${esc(t.a)}"`, 'padding:4px 8px;display:flex;flex-direction:column;gap:2px')).join('');
  zones.push(zone('search', head('Suchaufträge: Lies auf der Wörterbuchseite nach.') + `<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px 10px">${tHtml}</div>`));
  // put words in Abc order
  let set;
  if (lv === 1) set = take(rng, X.first, 6);
  else if (lv === 2) set = take(rng, rng.pick(X.second), 6);
  else set = take(rng, rng.pick(X.third), 5);
  const ranks = set.slice().sort((a, b) => (abcKey(a) < abcKey(b) ? -1 : 1));
  const shown = drawUntil(rng, () => rng.shuffle(set.slice()), (s) => s.join() !== ranks.join(), 'wb order');
  const oHtml = shown.map((w, i) => `<div class="l3-card" data-dk-box data-l3-item="o${i}" data-l3-word="${esc(w)}" data-l3-key="${ranks.indexOf(w) + 1}" style="display:flex;flex-direction:column;align-items:center;gap:3px;padding:4px 6px;flex:1 1 0">${gap(34, 30, 'data-l3-gapkey="rank"')}<span class="l3-sent">${esc(w)}</span></div>`).join('');
  zones.push(zone('order', head(`Nummeriere die Wörter nach dem Abc. Achte auf den ${lv === 1 ? 'ersten' : lv === 2 ? 'zweiten' : 'dritten'} Buchstaben.`) + `<div style="display:flex;gap:8px;width:${W}px">${oHtml}</div>`));
  const meta = { page: P.id, tasks: tasks.map((t) => `${t.k}:${t.w}`), order: shown };
  if (lv === 3) {
    const ins = take(rng, X.between[P.id], 2), outs = take(rng, X.outside[P.id], 2);
    const lw = fillPattern(rng, classPattern(ctx && ctx.variant, 4, (q) => q.reduce((a, b) => a + b, 0) === 2, 'wb-guide'), [ins.map((w) => [w, 'ja']), outs.map((w) => [w, 'nein'])]);
    const lHtml = lw.map(([w, k], i) => `<div class="l3-card" data-dk-box data-l3-item="g${i}" data-l3-word="${esc(w)}" data-l3-key="${k}" style="display:flex;flex-direction:column;align-items:center;gap:4px;padding:4px 6px;flex:1 1 0"><span class="l3-sent">${esc(w)}</span><span style="display:flex;gap:6px">${choices(['ja', 'nein'], k)}</span></div>`).join('');
    zones.push(zone('guide', head('Passt das Wort zwischen die Leitwörter? Kreise ja oder nein ein.') + `<div style="display:flex;gap:8px;width:${W}px">${lHtml}</div>`));
    meta.guide = lw.map((x) => x[0]);
  }
  zones.push(zone('own', head('Schlage in deinem eigenen Wörterbuch nach: Auf welcher Seite steht das Wort?') + `<div style="display:flex;gap:10px;width:${W}px">${shown.slice(0, 3).map((w) => card(row(`<span class="l3-sent">${esc(w)}</span><span style="flex:1"></span>${small('Seite', '', 'display:inline')}` + gap(54, 30, 'data-l3-open="page"'), 6), Math.floor((W - 20) / 3), 'auto', `data-l3-own="${esc(w)}"`, 'padding:2px 8px;display:flex;align-items:center')).join('')}</div>`));
  return { html: zones.join(''), meta };
};

/* ================================================================ G3-666 Grundform */
const parseMarks = (text) => { const m = []; const plain = text.replace(/\{([^|}]+)\|([^|}]+)\|([NVPA])\}/g, (x, f, g, k) => { m.push({ f, g, k }); return f; }); return { m, plain }; };
MODES.grundform = (lv, rng, ctx) => {
  const X = B.GRUND;
  const merk = lead(`<span class="l3-sent">Im Wörterbuch steht die Grundform: Häuser → Haus${lv >= 2 ? ', er schläft → schlafen' : ''}${lv >= 3 ? ', kälter → kalt, am größten → groß' : ''}.</span>` +
    `<span class="l3-head">Suche die Grundform. Dann findest du das Wort im Wörterbuch.</span>`, 'data-l3-merk="grund"');
  const texts = X.texts.filter((t) => t.level === lv);
  const tx = texts[((ctx.variant || 1) + rng.int(0, texts.length - 1)) % texts.length];
  const { m } = parseMarks(tx.text);
  const n = 8;
  const chosen = drawUntil(rng, () => take(rng, m.map((x, i) => i), n).sort((a, b) => a - b), (ix) => (lv === 1 ? true : new Set(ix.map((i) => m[i].k)).size >= Math.min(lv === 2 ? 2 : 3, new Set(m.map((x) => x.k)).size)), 'grund');
  let mi = 0;
  const html = esc(tx.text).replace(/\{([^|}]+)\|([^|}]+)\|([NVPA])\}/g, (x, f) => { const on = chosen.includes(mi); mi++; return on ? `<b data-l3-mark="${esc(f)}" style="color:${T.coral};font-weight:900;text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:3px">${f}</b>` : f; });
  const cw = [150, 270, 90, 90];
  const hdr = `<div style="display:flex;gap:8px;padding:0 10px">${['gebeugte Form', 'Grundform', 'Seite', 'gefunden'].map((h, i) => head(h, '', `width:${cw[i]}px`)).join('')}</div>`;
  const rows = chosen.map((ix, i) => { const x = m[ix]; return card(row(`<span class="l3-sent" data-dk-box style="width:${cw[0]}px">${esc(x.f)}</span>` + writeRow(cw[1], 40, 'data-l3-write="base"') + `<span data-dk-box style="width:${cw[2]}px;display:flex;justify-content:center">${gap(60, 30, 'data-l3-open="page"')}</span><span data-dk-box style="width:${cw[3]}px;display:flex;justify-content:center">${A.tickBox(24)}</span>`, 8), W, 'auto',
    `data-l3-item="g${i}" data-l3-word="${esc(x.f)}" data-l3-kind="${x.k}" data-l3-key="${esc(x.g)}"`, 'padding:1px 10px;display:flex;align-items:center'); }).join('');
  const zones = [merk, card(`<div class="l3-text" data-l3-text="${tx.id}" style="line-height:30px">${html}</div>`, W, 'auto', 'data-l3-zone="text"', 'padding:4px 12px', 'l3-card l3-cream'),
    `<div data-l3-zone="table" style="display:flex;flex-direction:column;gap:5px;width:${W}px;flex:1 1 auto;justify-content:space-around">${head('Schreibe zu jedem markierten Wort die Grundform. Schlage sie nach und schreibe die Seite auf.')}${hdr}${rows}</div>`];
  return { html: zones.join(''), meta: { text: tx.id, words: chosen.map((i) => m[i].f) } };
};

/* ================================================================ G3-667 Fremdwörter */
const gapAt = (w, at, len, attrs) => `${esc(w.slice(0, at))}${gap(40, 30, attrs)}${esc(w.slice(at + len))}`;
MODES.fremdwoerter = (lv, rng) => {
  const X = B.FREMD;
  const merk = lead(`<span class="l3-sent">Fremdwörter kommen aus anderen Sprachen. Manche Stellen schreibst du anders, als du sie hörst.</span>` +
    `<span class="l3-head">Merkwörter: Lies das Wort, decke es zu, schreibe es auf und vergleiche.</span>`, 'data-l3-merk="fremd"', '');
  const withPic = X.words.filter((w) => w[6]), noPic = X.words.filter((w) => !w[6]);
  const ws = lv === 1 ? take(rng, withPic, 6) : lv === 2 ? take(rng, withPic, 8).concat(take(rng, noPic, 4)) : take(rng, withPic, 5).concat(take(rng, noPic, 3));
  const cols = lv === 1 ? 3 : 4;
  const LANG = { Italienisch: 'aus dem Italienischen', Englisch: 'aus dem Englischen', Französisch: 'aus dem Französischen', Türkisch: 'aus dem Türkischen', Lateinisch: 'aus dem Lateinischen', Griechisch: 'aus dem Griechischen' };
  const cHtml = ws.map((w) => `<div class="l3-cut" data-dk-box data-l3-card="${esc(w[0])}" data-l3-spot="${esc(w[2])}" style="flex-direction:column;gap:2px;padding:4px">${w[6] ? pic(w[6], lv === 1 ? 64 : 44) : ''}<span class="l3-big">${esc(w[1])} ${esc(w[0])}</span>${small(LANG[w[5]], '', 'text-align:center')}${small('Du hörst ' + w[4] + '.', '', 'text-align:center;color:' + T.coral)}</div>`).join('');
  const zones = [merk, zone('cards', `<div style="display:flex;align-items:center;gap:6px">${art(A.scissors())}${head('Merkwortkarten: Kreise die besondere Stelle ein. Schneide die Karten aus.')}</div><div style="${fillGrid(cols, Math.ceil(ws.length / cols), lv === 1 ? 128 : 96, 6)}">${cHtml}</div>`, 'flex:1 1 auto')];
  const meta = { words: ws.map((w) => w[0]) };
  if (lv <= 2) {
    const g = rng.shuffle(ws.slice());
    const gc = lv === 1 ? 2 : 3;
    const gHtml = g.map((w, i) => card(row(`<span class="l3-big">${gapAt(w[0], w[3], w[2].length, 'data-l3-gapkey="spot"')}</span>` + (lv === 1 ? writeRow(150, 42, 'data-l3-write="word"') : ''), 8), 'auto', 'auto',
      `data-l3-item="g${i}" data-l3-word="${esc(w[0])}" data-l3-key="${esc(w[2])}"`, 'padding:3px 10px;display:flex;align-items:center')).join('');
    zones.push(zone('gaps', head(lv === 1 ? 'Decke die Karten zu. Setze die besondere Stelle ein und schreibe das ganze Wort daneben.' : 'Decke die Karten zu. Setze die besondere Stelle ein.') + `<div style="display:grid;grid-template-columns:repeat(${gc},minmax(0,1fr));gap:6px 8px;width:${W}px">${gHtml}</div>`));
  } else {
    const ss = take(rng, ws, 4);
    zones.push(zone('sentences', head('Welches Merkwort passt? Schreibe es in die Lücke.') + ss.map((w, i) => card(sent(around(X.sentences[w[0]], gap(130, 30, 'data-l3-gapkey="word"'))), W, 'auto', `data-l3-item="s${i}" data-l3-word="${esc(w[0])}" data-l3-key="${esc(w[0])}"`, 'padding:3px 10px;display:flex;align-items:center')).join('')));
    const look = take(rng, ws, 3);
    zones.push(zone('own', head('Schlage drei Wörter in deinem Wörterbuch nach. Schreibe die Seite auf.') + `<div style="display:flex;gap:10px;width:${W}px">${look.map((w) => card(row(`<span class="l3-sent">${esc(w[0])}</span><span style="flex:1"></span>${small('Seite', '', 'display:inline')}` + gap(54, 30, 'data-l3-open="page"'), 6), Math.floor((W - 20) / 3), 'auto', `data-l3-own="${esc(w[0])}"`, 'padding:4px 8px;display:flex;align-items:center')).join('')}</div>`));
    meta.sentences = ss.map((w) => w[0]);
  }
  return { html: zones.join(''), meta };
};

/* ================================================================ G3-668 Fehlerdetektiv */
const wordRe = (w) => new RegExp(`(?<![\\p{L}])${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\p{L}])`, 'u');
/** the error's word in its text: the index of its first token in the text (a token is a word with its marks) */
function errToken(tx, e) {
  let n = 0;
  for (let li = 0; li < tx.lines.length; li++) {
    const toks = tx.lines[li].split(' ');
    if (li === e[0]) { const k = toks.findIndex((t) => t === e[1] || t.replace(/[.,!?:]+$/, '') === e[1]); return k < 0 ? -1 : n + k; }
    n += toks.length;
  }
  return -1;
}
const errNorm = (w) => w.replace(/[.,!?]+$/, '').toLowerCase();
MODES.fehlerdetektiv = (lv, rng, ctx) => {
  const X = B.FEHLER;
  const steps = X.steps.map(([k, label], i) => `<div data-dk-box data-l3-step="${i + 1}" style="display:flex;align-items:center;gap:6px;width:${Math.floor((W - 52) / 3)}px"><span class="l3-big" style="color:${T.coral};width:16px">${i + 1}</span>${art(A.checkSign(k, 32))}<span class="l3-small" style="font-size:13px;line-height:15px">${esc(label)}</span></div>`).join('');
  const zones = [card(`${head('Meine Checkliste: Ich prüfe meinen Text.')}<div style="display:flex;flex-wrap:wrap;gap:6px 10px">${steps}</div>`, W, 'auto', 'data-l3-merk="check"', 'padding:6px 12px;display:flex;flex-direction:column;gap:4px', 'l3-card l3-cream l3-lead')];
  // each copy of the three levels its own text (six texts: two copies a level never share one, the review)
  const tx = X.texts[((lv - 1) * 2 + ((Number(ctx.variant) || 1) - 1)) % X.texts.length];
  const nE = lv === 1 ? 5 : lv === 2 ? 10 : 6;
  // Stufe 1: one error a line, steps 1, 2, 4, 5; Stufe 2 and 3: exactly one missing full stop (step 3) and one Merkwort
  // (step 6). Never the same word twice; never an error on the word after a missing full stop (the child could not tell
  // which of the two is wrong)
  const pool = lv === 1 ? tx.errors.filter((e) => e[3] !== 3 && e[3] !== 6) : tx.errors;
  const errs = drawUntil(rng, () => take(rng, pool, nE), (es) => {
    if (lv === 1 && new Set(es.map((e) => e[0])).size !== es.length) return false;
    if (lv >= 2 && (cnt(es, (e) => e[3] === 3) !== 1 || cnt(es, (e) => e[3] === 6) !== 1)) return false;
    if (new Set(es.map((e) => errNorm(e[1]))).size !== es.length) return false;
    const at = new Set(es.map((e) => errToken(tx, e)));
    if (es.some((e) => e[3] === 3 && at.has(errToken(tx, e) + 1))) return false;
    return new Set(es.map((e) => e[3])).size >= (lv === 1 ? 2 : 3);
  }, 'fehler').sort((a, b) => a[0] - b[0] || tx.lines[a[0]].search(wordRe(a[1])) - tx.lines[b[0]].search(wordRe(b[1])));
  const lineHtml = tx.lines.map((l, li) => {
    let h = esc(l);
    const here = errs.filter((e) => e[0] === li);
    for (const e of here) h = h.replace(wordRe(esc(e[1])), `<span data-l3-err="${esc(e[1])}" data-l3-wrong="${esc(e[2])}" data-l3-step="${e[3]}">${esc(e[2])}</span>`);
    const marker = lv === 1 ? `<span data-dk-box style="width:24px;line-height:0;flex-shrink:0">${here.length ? A.pencil(22) : ''}</span>` : '';
    return `<div data-l3-tline="${li}" style="display:flex;align-items:flex-end;gap:6px;flex:1 1 0;min-height:52px">${marker}<span class="l3-sent" data-dk-box style="font-size:19px">${h}</span></div>`;
  }).join('');
  zones.push(`<div data-l3-zone="text" class="l3-card" data-dk-box data-l3-item="text" data-l3-key="${esc(errs.map((e) => `${e[1]}:${e[3]}`).join('|'))}" style="display:flex;flex-direction:column;width:${W}px;flex:1 1 auto;padding:4px 14px 10px">${head(tx.title, 'data-l3-title="1"')}${lineHtml}</div>`);
  const meta = { text: tx.id, errors: errs.map((e) => e[2]) };
  zones.push(card(sent(`Ich habe ${gap(46, 30, 'data-l3-open="count"')} von ${nE} Fehlern gefunden und verbessert.`), W, 'auto', 'data-l3-selfcheck="1"', 'padding:3px 10px;display:flex;align-items:center'));
  const extra = [];
  if (lv === 3) {
    // the child's own text and its error list: a page of their own (eight lines and five rows, the review)
    const cw = [220, 220, 160];
    const own = zone('own', head('Schreibe einen eigenen Text. Prüfe ihn mit der Checkliste.') + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => writeRow(W, 44, `data-l3-write="own${i}"`)).join(''), 'gap:8px');
    const list = zone('list', head('Meine Fehlerwörter') + `<div style="display:flex;gap:8px;padding:0 10px">${['mein Fehlerwort', 'richtig', 'Nummer'].map((h, i) => head(h, '', `width:${cw[i]}px`)).join('')}</div>` + [0, 1, 2, 3, 4].map((i) => card(row(writeRow(cw[0], 40, 'data-l3-write="f"') + writeRow(cw[1], 40, 'data-l3-write="r"') + `<span data-dk-box style="width:${cw[2]}px;display:flex;justify-content:center">${gap(44, 30, 'data-l3-open="nr"')}</span>`, 8), W, 'auto', `data-l3-list="${i}"`, 'padding:1px 10px;display:flex;align-items:center')).join(''));
    extra.push({ title: 'Der Fehlerdetektiv: mein eigener Text', bodyHtml: `<style>${DK.CSS}${CSS}</style><div data-l3-page2="1" style="display:flex;flex-direction:column;gap:22px;width:${W}px;margin:0 auto">${own}${list}</div>` });
  }
  const tp = teacherPage(`Der Fehlerdetektiv (Stufe ${lv})`, [
    { label: `Der Text „${tx.title}“ mit ${nE} Fehlern`, text: errs.map((e) => `Zeile ${e[0] + 1}: ${e[2]} → ${e[1]} (Schritt ${e[3]}: ${X.steps[e[3] - 1][1]}${e[4] ? ` – ${e[4]}` : ''})`).join('\n'), pre: true },
    { label: 'Der Text ohne Fehler', text: tx.lines.join(' ') },
  ]);
  extra.push(tp);
  return { html: zones.join(''), meta, extraPages: extra };
};

/* ================================================================ G3-669 ver- und vor- */
MODES.vervor = (lv, rng, ctx) => {
  const X = B.VERVOR;
  const merk = lead(`<span class="l3-sent">ver- und vor- schreibst du immer mit <span class="l3-hl">v</span>: <span class="l3-hl">v</span>erpacken, <span class="l3-hl">v</span>orlesen.</span>` +
    (lv === 3 ? `<span class="l3-head">Sonst schreibst du am Wortanfang meistens f. Merkwörter mit v: Vogel, Vater, viel, vier, voll.</span>` : `<span class="l3-head">Male das v in jedem Wort farbig an.</span>`), 'data-l3-merk="vv"');
  const zones = [merk];
  const nB = lv === 1 ? 12 : 6;
  const ex = new Set(['verpacken', 'vorlesen']);
  const nS = lv === 2 ? 6 : 4;
  const vr = ctx && ctx.variant;
  const sum = (q) => q.reduce((a, b) => a + b, 0);
  // the answer order of a copy: ver (class 0) or vor (class 1), f (0) or v (1) by the copy's pattern (two copies in a row
  // never ask in the same order, the review)
  const sPat = lv >= 2 ? classPattern(vr, nS, (q) => sum(q) >= 1 && sum(q) <= nS - 1, 'vv-sent') : null;
  // a sentence never asks for a word the page already built or shows in the box (that would hand over the answer)
  const avail = (bs) => X.sentences.filter((x) => !ex.has(x[2]) && !bs.some((b) => b[2] === x[2]));
  const build = drawUntil(rng, () => take(rng, X.build.filter((b) => !ex.has(b[2])), nB), (bs) => {
    const v = cnt(bs, (b) => b[0] === 'ver'); if (v < nB / 2 - 1 || v > nB / 2 + 1) return false;
    if (lv === 1) return true;
    const a = avail(bs), av = cnt(a, (x) => x[1] === 'ver'); return av >= cnt(sPat, (c) => c === 0) && a.length - av >= cnt(sPat, (c) => c === 1);
  }, 'vervor build');
  const bw = Math.floor((W - 10) / 2);
  // the brick sum on top, the whole word written on a full-width line below it (room for «verschenken» in a child's hand)
  const bHtml = build.map((b, i) => card(row(chip(b[0], 'data-l3-brick="pre"') + `<span class="l3-big">+</span>` + `<span class="l3-sent" data-dk-box>${esc(b[1])}</span>`, 6) + writeRow(bw - 30, 40, 'data-l3-write="word"'), bw, 'auto',
    `data-l3-item="b${i}" data-l3-word="${esc(b[1])}" data-l3-key="${esc(b[2])}"`, 'padding:4px 10px;display:flex;flex-direction:column;justify-content:center;gap:2px')).join('');
  zones.push(zone('build', head('Baue die Wörter. Schreibe sie auf.') + `<div style="${fillGrid(2, nB / 2, lv === 1 ? 84 : 66, 7)}">${bHtml}</div>`, 'flex:1 1 auto'));
  const meta = { build: build.map((b) => b[2]) };
  if (lv >= 2) {
    const a = avail(build);
    const ss = fillPattern(rng, sPat, [a.filter((x) => x[1] === 'ver'), a.filter((x) => x[1] === 'vor')]);
    zones.push(zone('sentences', head('ver oder vor? Schreibe es in die Lücke.') + ss.map((x, i) => card(sent(around(x[0], gap(52, 30, 'data-l3-gapkey="pre"'))), W, 'auto', `data-l3-item="s${i}" data-l3-word="${esc(x[0])}" data-l3-key="${x[1]}"`, 'padding:3px 10px;display:flex;align-items:center')).join('')));
    meta.sentences = ss.map((x) => x[0].slice(0, 14));
  }
  if (lv === 3) {
    const fPat = classPattern(vr, 8, (q) => sum(q) >= 3 && sum(q) <= 5, 'vv-fv');
    const fvWord = (x) => x[0].split(' ').find((w) => w.includes('_'));
    const fv = drawUntil(rng, () => fillPattern(rng, fPat, [X.fv.filter((x) => x[1].toLowerCase() === 'f'), X.fv.filter((x) => x[1].toLowerCase() === 'v')]), (l) => new Set(l.map(fvWord)).size === l.length, 'fv one word once');
    const fHtml = fv.map((x, i) => `<div class="l3-card" data-dk-box data-l3-item="f${i}" data-l3-word="${esc(x[0])}" data-l3-key="${x[1]}" style="padding:3px 8px;display:flex;align-items:center"><span class="l3-sent">${around(x[0].replace('_', '___'), gap(32, 30, 'data-l3-gapkey="fv"'))}</span></div>`).join('');
    zones.push(zone('fv', head('f oder v? Schreibe den Buchstaben in die Lücke.') + `<div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px 8px;width:${W}px">${fHtml}</div>`));
    meta.fv = fv.map((x) => x[0]);
  }
  return { html: zones.join(''), meta };
};

/* ================================================================ the page check */
function l3VerifyInPage() {
  const f = [];
  const R = document.querySelector('[data-dk^="l3-"]');
  if (!R) return ['no lit-de-3a root'];
  const rect = (e) => e.getBoundingClientRect();
  R.querySelectorAll('img').forEach((im) => { if (rect(im).width < 30) f.push(`a picture ${Math.round(rect(im).width)} px wide`); });
  // every printed line of text stays on one line and inside its box
  // (the TEXT is measured, not the element: a nowrap span blockified in a flex column is as wide as its card while its
  // words run on past the edge)
  R.querySelectorAll('.l3-sent, .l3-big, .l3-head, .l3-frame, .l3-chip, .l3-bubble, .l3-small, [data-l3-entry]').forEach((s) => {
    if (getComputedStyle(s).whiteSpace !== 'nowrap' || !s.textContent.trim()) return;
    const rg = document.createRange(); rg.selectNodeContents(s); const t = rg.getBoundingClientRect();
    const own = rect(s), box = (s.parentElement && s.parentElement.closest('[data-dk-box]')) || R, b = rect(box);
    const cs = getComputedStyle(box), padR = parseFloat(cs.borderRightWidth) || 0, padL = parseFloat(cs.borderLeftWidth) || 0;
    if (t.right > Math.min(own.right, b.right - padR) + 1 || t.left < Math.max(own.left, b.left + padL) - 1) f.push(`a text runs out of its box: "${s.textContent.trim().slice(0, 34)}"`);
  });
  // a text that wraps stays inside its card
  R.querySelectorAll('.l3-text, .l3-small').forEach((s) => { const box = s.closest('[data-dk-box]'); if (box && box !== s && rect(s).bottom > rect(box).bottom + 1) f.push(`a text runs below its card: "${s.textContent.slice(0, 30)}"`); if (s.scrollWidth > s.clientWidth + 1 && getComputedStyle(s).whiteSpace === 'nowrap') f.push(`a small text runs out of its box: "${s.textContent.slice(0, 30)}"`); });
  // a choice group: exactly one right option
  R.querySelectorAll('[data-l3-item]').forEach((it) => { const o = [...it.querySelectorAll('[data-l3-opt]')]; if (o.length && o.filter((x) => x.dataset.l3Right === '1').length !== 1) f.push(`${it.dataset.l3Item}: not one right option`); });
  // every closed item carries its key
  R.querySelectorAll('[data-l3-item]').forEach((it) => { if (!it.dataset.l3Key) f.push(`${it.dataset.l3Item}: no key`); });
  // a memory card's word fits its card
  R.querySelectorAll('[data-l3-card]').forEach((c) => { const sp = c.querySelector('.l3-sent'), cr = c.getBoundingClientRect(); if (c.scrollWidth > c.clientWidth + 1) f.push(`the card ${c.dataset.l3Card} is too narrow for its word`); else if (sp) { const rg = document.createRange(); rg.selectNodeContents(sp); const r = rg.getBoundingClientRect(); if (r.left - cr.left < 6 || cr.right - r.right < 6) f.push(`the word ${c.dataset.l3Card} touches its cutting line`); } });
  // the gaps of one kind have one width on a page (a narrow gap would tell a short answer)
  const gw = {}; R.querySelectorAll('[data-l3-gapkey]').forEach((g) => { const k = g.dataset.l3Gapkey === 'spot' || g.dataset.l3Gapkey === 'noun' || g.dataset.l3Gapkey === 'verb' || g.dataset.l3Gapkey === 'pre' || g.dataset.l3Gapkey === 'word' || g.dataset.l3Gapkey === 'alswie' || g.dataset.l3Gapkey === 'fv' ? g.dataset.l3Gapkey : 'story'; (gw[k] = gw[k] || new Set()).add(Math.round(rect(g).width)); });
  for (const [k, s] of Object.entries(gw)) if (s.size > 1) f.push(`the ${k} gaps have ${[...s].join(' / ')} px on one page`);
  // the child's second page (G3-668 Stufe 3): inside its page
  const P2 = document.querySelector('[data-lcs-extra-page] [data-l3-page2]');
  if (P2) { const pg = P2.closest('[data-lcs-extra-page]'), foot = pg.querySelector('.ws-foot'); if (foot && rect(P2).bottom > rect(foot).top - 2) f.push('the second page runs into its footer'); [...P2.children].forEach((z) => { if (foot && rect(z).bottom > rect(foot).top - 2) f.push('a zone runs into the footer of the second page'); }); }
  // the marks to trace: about twice the text size (the review: the text-size marks are too small and pale)
  R.querySelectorAll('[data-l3-trace]').forEach((t) => { if (parseFloat(getComputedStyle(t).fontSize) < 30) f.push('a mark to trace below 30 px'); });
  // the teacher's page: inside its page, 15 px or more
  const TP = document.querySelector('[data-lcs-extra-page] [data-l3-teacherpage]');
  if (TP) { const pg = TP.closest('[data-lcs-extra-page]'), foot = pg.querySelector('.ws-foot'); if (foot && rect(TP).bottom > rect(foot).top - 2) f.push('the teacher page runs into its footer'); TP.querySelectorAll('[data-l3-teacher]').forEach((t) => { if (parseFloat(getComputedStyle(t).fontSize) < 15) f.push('teacher text below 15 px'); }); }
  return f;
}

/** makeLitDe3aType({ id, slug, mode, exerciseType, i18n }) */
function makeLitDe3aType({ id, slug, mode, exerciseType, i18n }) {
  if (!MODES[mode]) throw new Error('lit-de-3a: unknown mode ' + mode);
  return {
    id, slug, gradeBand: 'G3', assetClass: 'icon-placement', exerciseType,
    themeAxis: { applicable: false },
    onlyLocales: ['de'],
    difficulty: { 1: {}, 2: {}, 3: {} },
    i18n,
    // (Stage F-5, 2026-12-08) the unit check's cards and writing tasks (de-checks.js); the page build is untouched
    ...require('./de-checks.js').hooks(id),
    l3Mode: mode,
    build({ difficulty: lv, locale }, ctx) {
      const L = String(locale || 'en').slice(0, 2);
      if (L !== 'de') throw new Error(`${id}: printed in German only (no ${locale} page; the type teaches a German Deutsch lesson)`);
      const level = Number(lv) || 2;
      const out = MODES[mode](level, ctx.rng, ctx);
      return {
        bodyHtml: `<style>${DK.CSS}${CSS}</style><div class="dk-root" data-ws-content data-dk="l3-${mode}" data-l3-level="${level}" style="justify-content:space-between;gap:8px">${out.html}</div>`,
        meta: { mode, level, ...out.meta },
        ...(out.extraPages ? { extraPages: out.extraPages } : {}),
      };
    },
    levelSetWords(meta) { return Object.entries(meta).filter(([k]) => !['mode', 'level'].includes(k)).flatMap(([k, v]) => [].concat(v).map((x) => k + ':' + x)); },
    async verify(page) {
      return [].concat(await page.evaluate(DK.dkVerifyInPage), await page.evaluate(l3VerifyInPage));
    },
  };
}

module.exports = { makeLitDe3aType, MODES, l3VerifyInPage, teacherPage, CSS, abcKey, parseMarks, formA, formB };
