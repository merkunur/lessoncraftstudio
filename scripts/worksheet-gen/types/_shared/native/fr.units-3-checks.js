/**
 * fr.units-3-checks.js — les cartes des évaluations de français du CE2 (Daily Teaching System, 2026-12-22, fr-units-3). Items:
 * _fr-units-3-checks-data.js. The pages of these types are whole-page tasks, so each type gives the unit checks cards of its
 * own by `chain` (lib/native-pages.js); no page is touched. The direction stands once over the part (scripts/assessments/
 * lists/fr.json: instruction, instructionLesson), so a card carries only what differs. One page holds every card of a type
 * (rulings seeds: 1); data-fu names the lesson a card belongs to (ruling onlyHtmlLesson).
 */
'use strict';
const KIT = require('../de-check-kit.js');
const L1 = require('../fr-lit-1-kit.js');
const FAM = require('../../../templates/components-b6/cursive-writing.js').cwFamily(L1.UNIT);
const { ITEMS, WRITE } = require('./_fr-units-3-checks-data.js');
const { esc, INK, TEAL } = KIT;

const CSS = `[data-dec] .fu-t{font-family:'Nunito',sans-serif;font-weight:700;font-size:16.5px;line-height:1.36;color:${INK}}
[data-dec] .fu-t u{text-decoration-thickness:2.5px;text-underline-offset:4px;text-decoration-color:${TEAL}}
[data-dec] .fu-box{padding:4px 11px;border:2px solid #C8BFAE;border-radius:12px;background:#FFFDF8;align-self:flex-start;box-sizing:border-box}
[data-dec] .fu-short{font-size:21px;line-height:27px;white-space:nowrap}
[data-dec] .fu-q{font-family:'Nunito',sans-serif;font-weight:800;font-size:15.5px;line-height:1.3;color:${TEAL}}
[data-dec] .fu-gap{display:inline-block;box-sizing:border-box;height:27px;border:2px dashed #B5A88F;border-radius:7px;background:#FFFFFF;vertical-align:middle}
[data-dec] .dec-opts{gap:7px}
[data-dec] .fu-n .dec-o{padding:3px 9px;font-size:17px}
[data-dec] .dec-opts.col .dec-o{font-size:16px}
[data-dec] .fu-copie .dec-o{font-size:14.5px!important}
[data-dec] .dec-card{padding:5px}`;
const nb = (s) => String(s).replace(/ ([?!;»])/g, '\u202f$1').replace(/ :/g, '\u00a0:').replace(/« /g, '«\u202f');
const tx = (s) => esc(nb(s)).replace(/&lt;/g, '<u>').replace(/&gt;/g, '</u>');
const hash = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(16); };
// the cursive hand reaches further below its line than a printed letter (p, j, g): room under it, inside the box
const hand = (w, px) => `<span style="display:inline-block;padding-bottom:${Math.round(px * 0.6)}px;word-spacing:.3em">${L1.cur(w, px)}</span>`;
const MINE = [...new Set(ITEMS.map((x) => x.type))];

function top(it) {
  if (!it.top) return '';
  if (it.cur) return `<div class="fu-box">${hand(it.top, 28)}</div>`;
  // the box of what is missing: a letter or two inside a word, a whole word between two words
  const gap = (w) => `<span class="fu-gap" style="width:${w}px"></span>`, short = it.top.length <= (it.cols === 3 ? 13 : 22) && it.opts.every((o) => o.length <= 3) && !it.q && !/(^| |’)_( |$)/.test(it.top);
  const line = (l) => tx(l).replace(/(\S*)_(\S*)/g, (m, a, b) => ((a || b) && !/^[’.,]?$/.test(a + b) && !/’$/.test(a) ? `<span style="white-space:nowrap">${a}${gap(34)}${b}</span>` : `<span style="white-space:nowrap">${a}${gap(74)}${b}</span>`));
  return `<div class="fu-box fu-t${short ? ' fu-short' : ''}">${it.top.split(' / ').map((l) => `<div>${line(l)}</div>`).join('')}</div>`;
}
// a fixed width: the lines break in the check exactly where they broke when the card was measured
function card(rng, it) {
  const attrs = `data-fu="${it.fu}" data-lcs-fk="${it.kind || 'un'}" data-fc-item="${hash(JSON.stringify([it.top, it.q, it.opts]))}"`;
  if (new Set(it.opts).size !== it.opts.length || it.opts.length < 2) throw new Error('fr.units-3-checks: deux réponses pareilles : ' + it.opts.join(' / '));
  const right = it.opts[0], drawn = it.order || rng.shuffle(it.opts.slice());
  if (it.place !== undefined) { drawn.splice(drawn.indexOf(right), 1); drawn.splice(it.place, 0, right); }
  const opts = drawn.map((w) => ({ html: tx(w), choice: w, ok: w === right }));
  // side by side when the options fit in one line, else one below the other
  const wide = it.opts.reduce((n, o) => n + 8.9 * o.length + 22, 14), col = it.col || wide > (it.cols === 3 ? 172 : 286);
  return KIT.card(`<div class="fu-${it.fu}" style="display:flex;flex-direction:column;gap:6px;width:${it.cols === 3 ? 174 : 288}px">${top(it)}${it.q ? `<div class="fu-q">${tx(it.q)}</div>` : ''}<div class="dec-opts${col ? ' col' : ' fu-n'}">${opts.map(KIT.opt).join('')}</div></div>`, attrs);
}
const LINES = { copie3: 8, recit3: 10, lettre3: 10, compte3: 8 };   // Seyès rows of the writing parts (the text read aloud has none)
const FONT = () => `.fr-cur{font-family:'${FAM}';font-weight:400;letter-spacing:0}`;
// the letter to copy, printed: the date on the right, the greeting, the text with its indent, the closing, the signature
const letter = (p) => { const [date, hello, text, bye, name] = p.split(' / ').map(tx), row = (h, st = '') => `<span style="display:block;font-weight:600;font-size:16.5px;line-height:1.25;color:${INK};${st}">${h}</span>`; return row(date, 'text-align:right') + row(hello) + row(text, 'text-indent:34px') + row(bye, 'text-indent:34px') + row(name, 'text-align:right;padding-right:60px'); };
// our cards at the end of the grid the page already has (one grid: the cutter refuses anything beside it)
const joined = (page, add) => { const at = page.lastIndexOf('</section>') + 10, n = (page.match(/data-lcs-card=/g) || []).length; let i = n; return page.slice(0, at) + add.slice(add.indexOf('<section'), add.lastIndexOf('</section>') + 10).replace(/data-lcs-card="\d+"/g, () => `data-lcs-card="${++i}"`) + page.slice(at); };
const entry = (id) => ({ chain(spec) {
  const own = typeof spec.checkPage === 'function' ? spec.checkPage : null, ownW = typeof spec.checkWrite === 'function' ? spec.checkWrite : null, o = {};
  const fr = (a, self) => String((a || {}).locale || 'en').slice(0, 2) === 'fr' && (!self || !self.id || self.id === id);
  const items = ITEMS.filter((x) => x.type === id);
  if (items.length) o.checkPage = function (args, ctx) {
    const a = args || {}, x = ctx || {};
    if (fr(a, this)) {
      // the CE1 checks have cards of some of these types too (G2-059, G3-661…): theirs stay first and are drawn as before
      let before = null; try { before = own ? own.call(this, a, x) : null; } catch (e) { before = null; }   // (the page of another language has no French cards)
      const mine = KIT.page(x.rng.shuffle(items.slice()).map((it) => card(x.rng, it)), { cols: items[0].cols, css: CSS + (items.some((it) => it.cur) ? FONT() + String(L1.fontFace()).replace(/<\/?style[^>]*>/g, '') : '') });
      return before && /data-fu=/.test(before.bodyHtml) ? { ...before, bodyHtml: joined(before.bodyHtml, mine.bodyHtml) } : mine;
    }
    if (own) return own.call(this, a, x);
    return this.build(a, x.answerKey ? Object.assign({}, x, { check: false }) : x);
  };
  if (WRITE[id]) o.checkWrite = function (args, ctx) {
    if (fr(args, this)) return { tasks: WRITE[id].map(([tid, prompt, pic]) => { const k = tid.split(':')[0]; return { id: tid, prompt, picture: pic ? { theme: pic.split('/')[0], file: pic.split('/')[1] } : null, ...(k === 'lecture' ? { promptHtml: `<span style="display:block;font-weight:800;font-size:20px;color:${TEAL}">${tx(prompt.slice(0, prompt.indexOf('.')))}</span><span style="display:block;margin-top:6px;font-weight:600;font-size:18px;line-height:1.6;color:${INK}">${tx(prompt.slice(prompt.indexOf('.') + 2))}</span>` } : {}), ...(k === 'copie3' ? { promptHtml: letter(prompt) } : {}), ...(LINES[k] ? { linesHtml: L1.seyes(LINES[k], { w: 660 }) } : {}) }; }) };
    return ownW ? ownW.call(this, args, ctx) : { tasks: [] };
  };
  return o;
} });
module.exports = Object.fromEntries([...new Set(MINE.concat(Object.keys(WRITE)))].map((id) => [id, entry(id)]));
