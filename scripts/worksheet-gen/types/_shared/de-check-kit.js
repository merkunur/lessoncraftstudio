/**
 * de-check-kit.js — the cards of the German unit checks (Stage F-5, 2026-12-08; docs/daily-teaching-system/PART-7-DESIGN.md
 * "7.6", the item bank). A German worksheet type whose page is ONE whole-page task (a plan, a bank of bricks, a story
 * beside its questions) gives the unit check a page of check-size cards instead: each card stands alone and carries its
 * answer in its markup (a gap: data-lcs-answer; a choice: data-lcs-correct on the right option), so the check cutter
 * (scripts/assessments/lib/cut-cards.js) cuts it as any card page. ADDITIVE: the factories spread `hooks(CHECKS, key)`
 * into their types; a type's page build is not touched (every published page stays byte-identical).
 *
 *   hooks(CHECKS, key)       → {} or { checkPage(args, ctx), checkWrite(args, ctx) } from CHECKS[key] = { page, write }
 *   page(cards, { cols, css })   → { bodyHtml, meta }   the cards in a check grid (lib/check-page.js)
 *   choice(prompt, options, o)   a prompt and its options; options: [{ text | html, ok, choice }]; o.dir 'row' | 'col'
 *   gapLine(before, answer, after, o)   a sentence with a box to write in (o.w: the box's width, the same for every card of
 *                                       a part, so the box never tells the answer by its length)
 *   toLcs(html)              the answer marks of the German math factories (data-e2b-answer, data-e2-answer,
 *                            data-e1-answer, data-dk-answer="right") as the check's (data-lcs-answer, data-lcs-correct)
 *   picImg(p, px)            a picture of the image library ("theme/file") as an img of px
 *   mix(rng, right, wrongs)  the options in a random order, the right one marked
 */
'use strict';
const INK = '#3A3530', TEAL = '#146B5E', LINE = '#8A8276';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function hooks(CHECKS, key) {
  const c = CHECKS && CHECKS[key];
  if (!c) return {};
  const o = {};
  if (typeof c.page === 'function') o.checkPage = function (args, ctx) { return c.page(args || {}, ctx || {}); };
  if (typeof c.write === 'function') o.checkWrite = function (args, ctx) { return { tasks: c.write(args || {}, ctx || {}) }; };
  return o;
}

const CSS = `[data-dec] .dec-p{font-family:'Nunito',sans-serif;font-weight:700;font-size:17px;line-height:1.35;color:${INK}}
[data-dec] .dec-q{font-family:'Nunito',sans-serif;font-weight:800;font-size:15px;line-height:1.3;color:${TEAL}}
[data-dec] .dec-opts{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
[data-dec] .dec-opts.col{flex-direction:column;align-items:flex-start;gap:6px}
[data-dec] .dec-o{display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;min-width:46px;min-height:36px;padding:3px 12px;border:2px solid ${LINE};border-radius:14px;background:#FFFFFF;font-family:'Nunito',sans-serif;font-weight:700;font-size:18px;line-height:1.25;color:${INK}}
[data-dec] .dec-opts.col .dec-o{justify-content:flex-start;text-align:left;font-size:16px;min-height:32px;padding:3px 12px}
[data-dec] .dec-gap{display:inline-block;box-sizing:border-box;height:32px;border:2px dashed #C8BFAE;border-radius:8px;background:#FFFFFF;vertical-align:middle;margin:0 4px}
[data-dec] .dec-card{display:flex;flex-direction:column;gap:9px;padding:8px 12px;box-sizing:border-box}
[data-dec] .dec-box{padding:6px 10px;border:2px solid #C8BFAE;border-radius:12px;background:#FFFDF8}`;

function page(cards, { cols = 1, css = '' } = {}) {
  const { checkGrid } = require('../../lib/check-page.js');
  if (!cards.length) throw new Error('de-check: no cards');
  return { bodyHtml: `<style>${CSS}${css}</style><div data-dec="1">` + checkGrid(cards, { cols }) + '</div>', meta: {} };
}
const card = (inner, attrs = '') => `<div class="dec-card"${attrs ? ' ' + attrs : ''}>${inner}</div>`;
const p = (html, cls = 'dec-p', style = '') => `<div class="${cls}"${style ? ` style="${style}"` : ''}>${html}</div>`;
function opt(o) {
  const inner = o.html != null ? o.html : esc(o.text);
  return `<span class="dec-o"${o.ok ? ' data-lcs-correct="1"' : ''} data-lcs-choice="${esc(o.choice != null ? o.choice : (o.text != null ? o.text : ''))}"${o.style ? ` style="${o.style}"` : ''}>${inner}</span>`;
}
function choice(prompt, options, o = {}) {
  if (options.filter((x) => x.ok).length !== 1) throw new Error('de-check: a choice needs exactly one right option');
  return card((prompt ? prompt : '') + `<div class="dec-opts${o.dir === 'col' ? ' col' : ''}">${options.map(opt).join('')}</div>`, o.attrs || '');
}
const gap = (answer, w) => `<span class="dec-gap" data-lcs-answer="${esc(answer)}" style="width:${w}px"></span>`;
function gapLine(before, answer, after, o = {}) {
  return card(p(`${esc(before)}${gap(answer, o.w || 130)}${esc(after || '')}`, 'dec-p', o.style || ''), o.attrs || '');
}
function mix(rng, right, wrongs) {
  return rng.shuffle([{ ...right, ok: true }].concat(wrongs.map((w) => ({ ...w, ok: false }))));
}
const toLcs = (html) => html.replace(/data-e2b-answer=/g, 'data-lcs-answer=').replace(/data-e2-answer=/g, 'data-lcs-answer=').replace(/data-e1-answer=/g, 'data-lcs-answer=').replace(/data-dk-answer="right"/g, 'data-lcs-correct="1"').replace(/data-dk-answer="no"/g, '');
function picImg(pth, px, attrs = '') {
  const i = pth.indexOf('/');
  const src = require('../../image-cache/resolve.js').fileUri(pth.slice(0, i), pth.slice(i + 1));
  return `<img class="ws-icon" src="${src}" alt=""${attrs ? ' ' + attrs : ''} style="width:${px}px;height:${px}px;object-fit:contain;display:block;flex:0 0 auto">`;
}
/** cards of a list of items until n are made (each item at most once; a maker that returns null skips its item) */
function take(rng, items, n, make) {
  const out = [];
  for (const it of rng.shuffle(items)) { if (out.length >= n) break; const c = make(it); if (c) out.push(c); }
  return out;
}

module.exports = { hooks, page, card, p, opt, choice, gap, gapLine, mix, toLcs, picImg, take, esc, CSS, INK, TEAL };
