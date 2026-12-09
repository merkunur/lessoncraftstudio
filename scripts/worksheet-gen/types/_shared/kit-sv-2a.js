/**
 * kit-sv-2a.js — the layout kit of Batch SV-2a (Daily Teaching System Stage F-3, 2026-12-08), Swedish årskurs 2: long and
 * short vowels and dubbelteckning, ng / sj / tj / j, word classes, word knowledge and the reading strategies
 * (läsfixarna). Shared by the three factories ljud-sv-2a.js (spelling and sound pages), lasa-sv-2a.js (the reading
 * strategies) and ord-sv-2a.js (word classes and two meanings). Built on the SV-A / SV-B kits (sv-a-kit.js school print,
 * sv-b-kit.js labels, rows, cards and page check) and the Batch K page frame (dk-kinder.js); none of them is edited.
 *
 *   pic / scaled     a library colour picture of a bank word (data/literacy/sv-2a.js PICS), stamped data-svb-pic (the
 *                    SV-B page check: loaded, at least 44 px) — or, where the SIZE is the content (stor, större,
 *                    störst), data-s2a-pic with its own floor
 *   frame            a printed word with a gap where letters are missing (ka[  ], [  ]orta): the gap box is as wide for
 *                    one letter as for two or three (its width never tells), stamped data-s2a-gap (the answer, a key,
 *                    never printed) and data-s2a-frame (the whole word)
 *   markWord         a word printed with room under its vowel for the child's stroke (long) or dot (short)
 *   choice           a closed group (data-svb-one): its options each carry data-svb-answer right / wrong
 *   bin              a sort box with a heading and writing rows; every bin of a page has the same rows (the room never
 *                    tells how many words belong in it)
 *   icons            the stroke and dot signs, the magnifying glass, the thought bubble, the crystal ball, the mouths of
 *                    the sj- and tj-ljud: drawn in the house colours (primitives/_tokens.js)
 *   makeType         the type of a page family; s2aVerifyInPage the batch's own page check (the gap boxes, the marks,
 *                    the bins, the story pages fit their page), run with the Batch K and SV-B checks
 * Nothing here reads a picture or the cache while the module loads (pictures resolve at build time).
 */
'use strict';
const TOK = require('../../primitives/_tokens.js');
const SVB = require('./sv-b-kit.js');
const SVA = SVB.SVA;
const B = require('../../data/literacy/sv-2a.js');

const T = TOK.color, C = TOK.codeColors;
const W = 675;
const { esc, f1, label, read, readLine, row, col, card, tickBox, drawBox, writeRows, starterRow, art, teacher, fitCap } = SVB;
const src = (p) => { const i = p.indexOf('/'); return require('../../image-cache/resolve.js').fileUri(p.slice(0, i), p.slice(i + 1)); };

const CSS = `
.s2a-gap{box-sizing:border-box;display:inline-block;border:2.5px dashed ${T.coral};border-radius:7px;background:#FFFFFF;flex-shrink:0}
.s2a-bin{box-sizing:border-box;display:flex;flex-direction:column;align-items:center;gap:4px;background:#FFFFFF;border:2.5px solid ${T.teal};border-radius:14px;padding:6px 8px;flex-shrink:0}
.s2a-soft{box-sizing:border-box;background:${T.cream};border:2px solid #F0E4CB;border-radius:14px}
.s2a-opt{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;border:2px solid ${T.grid};border-radius:999px;background:#FFFFFF;padding:3px 12px;flex-shrink:0}
.s2a-num{display:block;font-family:'Baloo 2',cursive;font-weight:700;color:${T.teal};line-height:1;flex-shrink:0}
`;

/* ================================================================ pictures */
function picPath(word) {
  const p = B.PICS[word];
  if (!p) throw new Error(`sv-2a: no picture for "${word}"`);
  return p;
}
/** a library picture of a bank word (the SV-B check: at least 44 px) */
const pic = (word, px, attrs = '', style = '') => `<img class="ws-icon" data-svb-pic="${esc(word)}" data-s2a-src="${esc(picPath(word))}"${attrs ? ' ' + attrs : ''} src="${src(picPath(word))}" alt="" style="width:${px}px;height:${px}px;display:block;object-fit:contain;flex-shrink:0;${style}">`;
/** a picture whose SIZE is the content (stor, större, störst): its own floor (26 px) */
const scaled = (word, px, attrs = '') => `<img class="ws-icon" data-s2a-pic="${esc(word)}" data-s2a-src="${esc(picPath(word))}"${attrs ? ' ' + attrs : ''} src="${src(picPath(word))}" alt="" style="width:${px}px;height:${px}px;display:block;object-fit:contain;flex-shrink:0">`;
const picBox = (word, px, attrs = '') => `<div data-dk-box style="line-height:0;flex-shrink:0">${pic(word, px, attrs)}</div>`;

/* ================================================================ drawings (house colours only) */
const svg = (w, h, body, attrs = '') => `<svg xmlns="http://www.w3.org/2000/svg" width="${f1(w)}" height="${f1(h)}" viewBox="0 0 ${f1(w)} ${f1(h)}" style="display:block;overflow:visible"${attrs ? ' ' + attrs : ''}>${body}</svg>`;
/** the long-vowel stroke and the short-vowel dot, as signs (o.big: the bin heading size) */
function lengthSign(kind, px = 28) {
  const body = kind === 'lang'
    ? `<path d="M ${f1(px * 0.14)} ${f1(px / 2)} L ${f1(px * 0.86)} ${f1(px / 2)}" stroke="${T.ink}" stroke-width="${f1(px * 0.13)}" stroke-linecap="round"/>`
    : `<circle cx="${f1(px / 2)}" cy="${f1(px / 2)}" r="${f1(px * 0.13)}" fill="${T.ink}"/>`;
  return art(svg(px, px, body), `data-s2a-sign="${kind}"`);
}
/** a magnifying glass (Svaret står i texten) */
function magnifier(px = 30) {
  const r = px * 0.3;
  return svg(px, px, `<circle cx="${f1(px * 0.4)}" cy="${f1(px * 0.4)}" r="${f1(r)}" fill="${T.tealSoft}" stroke="${T.teal}" stroke-width="${f1(px * 0.09)}"/><path d="M ${f1(px * 0.62)} ${f1(px * 0.62)} L ${f1(px * 0.9)} ${f1(px * 0.9)}" stroke="${T.ink}" stroke-width="${f1(px * 0.13)}" stroke-linecap="round"/>`, 'data-s2a-icon="text"');
}
/** a thought bubble (Jag tänker själv) */
function thought(px = 30) {
  return svg(px, px, `<ellipse cx="${f1(px * 0.56)}" cy="${f1(px * 0.38)}" rx="${f1(px * 0.4)}" ry="${f1(px * 0.28)}" fill="${T.coralSoft}" stroke="${T.coral}" stroke-width="${f1(px * 0.07)}"/><circle cx="${f1(px * 0.24)}" cy="${f1(px * 0.76)}" r="${f1(px * 0.08)}" fill="${T.coralSoft}" stroke="${T.coral}" stroke-width="${f1(px * 0.05)}"/><circle cx="${f1(px * 0.1)}" cy="${f1(px * 0.92)}" r="${f1(px * 0.05)}" fill="${T.coral}"/>`, 'data-s2a-icon="think"');
}
/** a crystal ball on its stand, w x h, with an inner box for drawing or writing (the spåkula) */
function crystalBall(w, h) {
  const cx = w / 2, r = Math.min(w / 2 - 4, (h - 22) / 2), cy = r + 3;
  return svg(w, h, `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r)}" fill="#FFFFFF" stroke="${C.codePurple}" stroke-width="3"/><path d="M ${f1(cx - r * 0.55)} ${f1(cy - r * 0.55)} Q ${f1(cx - r * 0.3)} ${f1(cy - r * 0.8)} ${f1(cx)} ${f1(cy - r * 0.82)}" stroke="${C.codePurple}" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M ${f1(cx - r * 0.75)} ${f1(h - 4)} L ${f1(cx - r * 0.5)} ${f1(cy + r - 4)} L ${f1(cx + r * 0.5)} ${f1(cy + r - 4)} L ${f1(cx + r * 0.75)} ${f1(h - 4)} Z" fill="${C.codeBrown}" stroke="${T.ink}" stroke-width="2"/>`, 'data-s2a-icon="ball"');
}
/** a mouth (the sj-ljud: lips pushed forward and round; the tj-ljud: lips spread, the teeth together) */
function mouth(kind, px = 40) {
  const body = kind === 'sj'
    ? `<ellipse cx="${f1(px / 2)}" cy="${f1(px / 2)}" rx="${f1(px * 0.26)}" ry="${f1(px * 0.3)}" fill="${C.codePink}" stroke="${T.ink}" stroke-width="2"/><ellipse cx="${f1(px / 2)}" cy="${f1(px / 2)}" rx="${f1(px * 0.1)}" ry="${f1(px * 0.13)}" fill="${T.ink}"/>`
    : `<path d="M ${f1(px * 0.08)} ${f1(px * 0.5)} Q ${f1(px * 0.5)} ${f1(px * 0.12)} ${f1(px * 0.92)} ${f1(px * 0.5)} Q ${f1(px * 0.5)} ${f1(px * 0.9)} ${f1(px * 0.08)} ${f1(px * 0.5)} Z" fill="${C.codePink}" stroke="${T.ink}" stroke-width="2"/><rect x="${f1(px * 0.22)}" y="${f1(px * 0.4)}" width="${f1(px * 0.56)}" height="${f1(px * 0.2)}" rx="2" fill="#FFFFFF" stroke="${T.ink}" stroke-width="1.5"/><path d="M ${f1(px * 0.22)} ${f1(px * 0.5)} L ${f1(px * 0.78)} ${f1(px * 0.5)}" stroke="${T.ink}" stroke-width="1.2"/>`;
  return svg(px, px, body, `data-s2a-mouth="${kind}"`);
}
/** a numeral drawn as a sign (the number pictures sju 7 and tjugo 20) */
function numeral(n, px) {
  return svg(px, px, `<rect x="2" y="2" width="${px - 4}" height="${px - 4}" rx="10" fill="${T.cream}" stroke="${T.grid}" stroke-width="2"/><text x="${f1(px / 2)}" y="${f1(px * 0.7)}" text-anchor="middle" font-family="Baloo 2" font-weight="700" font-size="${f1(px * (String(n).length > 1 ? 0.52 : 0.62))}" fill="${T.teal}">${n}</text>`, `data-s2a-numeral="${n}"`);
}

/* ================================================================ printed words with a gap, words to mark */
/** a gap box (dashed coral): w x h */
const gapBox = (w, h, answer, attrs = '') => `<span class="s2a-gap" data-dk-box data-s2a-gap="${esc(answer)}"${attrs ? ' ' + attrs : ''} style="width:${w}px;height:${h}px"></span>`;
/**
 * A word printed in school print with a gap: before + [gap] + after. o.gapW: the gap's width (the same for every item of
 * a page: it never tells how many letters go in); o.capH. The printed parts are stamped data-s2a-part (not words of their
 * own: the gate checks the WHOLE word, data-s2a-frame, against the scope where the child reads it).
 */
function frame(before, answer, after, o = {}) {
  const capH = o.capH || 22, gw = o.gapW || 64, gh = o.gapH || Math.max(44, Math.round(capH * 2.1));
  const part = (s) => (s ? `<div data-dk-box data-s2a-part="${esc(s)}" style="line-height:0;flex-shrink:0">${SVA.textSvg(s, { capH }).svg}</div>` : '');
  return `<div data-s2a-frame="${esc(before + answer + after)}"${o.attrs ? ' ' + o.attrs : ''} style="display:flex;align-items:flex-end;gap:2px;flex-shrink:0">${part(before)}${gapBox(gw, gh, answer)}${part(after)}</div>`;
}
/** a word printed with room under it for the child's stroke or dot; stamped data-s2a-markword (the word) and data-s2a-len */
function markWord(text, capH, len, o = {}) {
  const r = SVA.readWord(text, { capH, kind: 'read' });
  return `<div data-s2a-markword="${esc(text)}" data-s2a-len="${len}"${o.attrs ? ' ' + o.attrs : ''} style="display:flex;flex-direction:column;align-items:center;flex-shrink:0;padding-bottom:${Math.round(capH * 0.9)}px">${r.html}</div>`;
}

/* ================================================================ closed choices, sort bins */
/** an option to ring (a word in school print in a pill), stamped data-svb-answer */
const option = (text, capH, right, attrs = '') => `<div class="s2a-opt" data-dk-box data-svb-answer="${right ? 'right' : 'wrong'}" data-s2a-opt="${esc(text)}"${attrs ? ' ' + attrs : ''}>${SVA.readWord(text, { capH, kind: 'read' }).html}</div>`;
/** a closed group of options (in the given order), stamped data-svb-one */
const choice = (name, opts, gap = 10, attrs = '') => `<div data-svb-one="${esc(name)}"${attrs ? ' ' + attrs : ''} style="display:flex;align-items:center;gap:${gap}px;flex-shrink:0">${opts.join('')}</div>`;
/** a tick box with an icon beside it (a kind to choose), stamped data-svb-answer */
const tickWith = (iconHtml, right, attrs = '', px = 28) => `<div data-svb-answer="${right ? 'right' : 'wrong'}"${attrs ? ' ' + attrs : ''} style="display:flex;align-items:center;gap:4px;flex-shrink:0">${art(iconHtml)}${tickBox(px)}</div>`;
/** a sort box: heading (label html), n writing rows of w x rowH; stamped data-s2a-bin (its key) */
const bin = (key, headHtml, n, w, rowH = 48, attrs = '', extraStyle = '') => `<div class="s2a-bin" data-dk-box data-s2a-bin="${esc(key)}" data-s2a-binrows="${n}"${attrs ? ' ' + attrs : ''} style="width:${w}px;${extraStyle}">${headHtml}${writeRows(n, w - 22, rowH)}</div>`;
/** a number (an item's number on the page) */
const num = (n, size = 18) => `<span class="s2a-num" data-dk-box data-svb-label="${n}" style="font-size:${size}px">${n}</span>`;

/* ================================================================ the page check (run in the rendered page) */
function s2aVerifyInPage() {
  const f = [];
  const R = document.querySelector('[data-dk="sv-2a"]');
  if (!R) return ['no sv-2a root'];
  // gap boxes: big enough for a hand, the same width on the page (the width never tells the answer)
  const gaps = [...R.querySelectorAll('[data-s2a-gap]')];
  const widths = new Set(gaps.map((g) => Math.round(g.getBoundingClientRect().width)));
  gaps.forEach((g) => { const r = g.getBoundingClientRect(); if (r.width < 39.5 || r.height < 43.5) f.push(`a gap box ${Math.round(r.width)}x${Math.round(r.height)} px (at least 40 x 44)`); });
  if (widths.size > 1 && !R.hasAttribute('data-s2a-gapsvary')) f.push(`gap boxes of ${widths.size} widths (${[...widths].join(', ')})`);
  // the bins of a page: the same rows each
  const rows = new Set([...R.querySelectorAll('[data-s2a-bin]')].map((b) => b.dataset.s2aBinrows));
  if (rows.size > 1) f.push('sort boxes with different rows');
  // size pictures: loaded, at least 26 px
  R.querySelectorAll('img[data-s2a-pic]').forEach((im) => { const r = im.getBoundingClientRect(); if (!im.complete || !im.naturalWidth) f.push('a picture did not load: ' + im.dataset.s2aPic); if (Math.min(r.width, r.height) < 25.5) f.push(`a size picture ${Math.round(r.width)} px`); });
  // a word to mark has room above it (the mark is drawn above the vowel)
  R.querySelectorAll('[data-s2a-markword]').forEach((m) => { const w = m.querySelector('[data-sv-read]'); if (!w) return; const room = m.getBoundingClientRect().bottom - w.getBoundingClientRect().bottom; if (room < 14) f.push(`no room to mark under ${m.dataset.s2aMarkword}`); });
  // the story pages and the teacher's page: everything inside its page body, nothing under the footer
  document.querySelectorAll('[data-lcs-extra-page]').forEach((pg, i) => {
    const body = pg.querySelector('.ws-body').getBoundingClientRect(), foot = pg.querySelector('.ws-foot').getBoundingClientRect();
    let low = 0; pg.querySelectorAll('.ws-body *').forEach((e) => { const r = e.getBoundingClientRect(); if (r.width > 0 && r.height > 0) low = Math.max(low, r.bottom); });
    if (low > foot.top + 0.5 || low > body.bottom + 0.5) f.push(`extra page ${i + 1}: the content runs ${Math.round(low - Math.min(foot.top, body.bottom))} px past its body`);
    pg.querySelectorAll('[data-sv-read]').forEach((e) => { const r = e.getBoundingClientRect(); if (r.height < 19.5) f.push(`extra page ${i + 1}: a printed word only ${Math.round(r.height)} px high`); });
  });
  // every printed word of the child's part fits the page width
  const pg = document.querySelector('.ws-page').getBoundingClientRect();
  R.querySelectorAll('[data-sv-read], [data-s2a-part]').forEach((e) => { const r = e.getBoundingClientRect(); if (r.right > pg.right + 0.5 || r.left < pg.left - 0.5) f.push('a printed word runs off the page'); });
  return f;
}

/* ================================================================ the type */
/**
 * The type of a page family: PAGES[mode](level, rng, ctx) returns { html, teach, meta, pages? } (pages: extra child pages
 * — a story in parts — printed after the child's page, each { title, bodyHtml }). The root is a dk-root (dk-kinder.js:
 * the stack, the empty bands, every collision); the SV-B check (pictures, the teacher's part, closed groups, rows, boxes,
 * labels, no text outside a label) and this batch's own check run on it.
 */
function makeType(PAGES, { id, slug, mode, i18n, exerciseType }) {
  const stage = B.STAGE[id];
  if (stage === undefined) throw new Error('sv-2a: no stage for ' + id);
  if (!PAGES[mode]) throw new Error('sv-2a: no page mode ' + mode);
  return {
    id, slug, gradeBand: 'G2', assetClass: 'icon-placement', exerciseType,
    themeAxis: { applicable: false },
    onlyLocales: ['sv'],
    difficulty: { 1: {}, 2: {}, 3: {} },
    i18n,
    s2aStage: stage, s2aMode: mode,
    build({ difficulty: lv, locale }, ctx) {
      const L = String(locale || 'en').slice(0, 2);
      if (L !== 'sv') throw new Error(`${id}: printed in Swedish only (no ${locale} page; the type teaches a Swedish lesson)`);
      const level = Number(lv) || 2;
      const DK = require('./dk-kinder.js');
      const r = PAGES[mode](level, ctx.rng, { id, variant: ctx.variant, stage });
      const sp = SVA.splitTeach(r.teach || []);
      const tasks = [...r.html.matchAll(/data-s2a-item="([^"]*)"/g)].map((m) => m[1]);
      const extra = [...(r.pages || []), ...(sp.off.length ? [SVA.teacherPage(sp.off)] : [])];
      // the strip's pointer to the teacher's page says where it is when story pages come first
      const strip = r.pages && r.pages.length && sp.off.length
        ? sp.strip.map((l) => (l && l.b === 'Nästa sida, Till läraren,' ? { b: 'Sista sidan, Till läraren,', t: l.t } : l)) : sp.strip;
      return {
        bodyHtml: `<style>${DK.CSS}${SVA.CSS}${SVB.CSS}${CSS}</style><div class="dk-root" data-ws-content data-dk="sv-2a" data-s2a-type="${id}" data-s2a-mode="${mode}" data-svb-grade="2" data-s2a-stage="${stage}" data-s2a-level="${level}"${r.rootAttrs ? ' ' + r.rootAttrs : ''} style="justify-content:space-between;gap:8px"><div data-s2a-child="1" style="flex:1 1 auto;min-height:0;display:flex;flex-direction:column;justify-content:space-between;align-items:center;gap:8px">${r.html}</div>${strip.length ? teacher(strip) : ''}</div>`,
        ...(extra.length ? { extraPages: extra } : {}),
        meta: { mode, ...r.meta, tasks },
      };
    },
    levelSetWords(meta) { return [].concat(meta.words || [], meta.tasks || []).map(String); },
    async verify(page) { const DK = require('./dk-kinder.js'); return [].concat(await page.evaluate(DK.dkVerifyInPage), await page.evaluate(SVB.svbVerifyInPage), await page.evaluate(s2aVerifyInPage)); },
  };
}

module.exports = {
  CSS, W, T, C, esc, f1, B, SVA, SVB, src, picPath, pic, scaled, picBox, svg, lengthSign, magnifier, thought, crystalBall, mouth, numeral,
  gapBox, frame, markWord, option, choice, tickWith, bin, num, label, read, readLine, row, col, card, tickBox, drawBox, writeRows, starterRow,
  art, teacher, fitCap, s2aVerifyInPage, makeType,
};
