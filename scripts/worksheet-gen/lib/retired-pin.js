'use strict';
/**
 * retiredPin(theme, noun, loc, key) — live fix round 6 (2026-12-01).
 *
 * A word bank pins a word to one library drawing. Round 6 refused some drawings in some languages because a child names
 * them otherwise (lib/picture-rules-r4.js NAMED_PIC: the lime read as a lemon, the net, the finches, the uniform, the
 * stovetop kettle…). The colour picture index leaves such a drawing out, so a gate that asks "is the pin a colour-index
 * candidate?" reports the pin as broken although the pin itself is right: the drawing DOES carry the word's key, and the
 * builders keep it off every page (G2-315 eligible(), the ask-guard redraw of the letter pages).
 *
 * true  = the drawing carries `key` in the library AND it is refused in `loc` by the named-otherwise rule → a retired pin,
 *         not a bank defect (the bank keeps it so the published draws keep their places).
 * false = anything else: a pin to a drawing of another word, to a missing drawing, or to a drawing that is not refused —
 *         those stay findings.
 */
function retiredPin(theme, noun, loc, key) {
  if (!theme || !noun || !key) return false;
  const M = require('../image-cache/resolve.js').manifest();
  const t = M.themes[theme];
  const e = t && t.nouns && t.nouns[noun];
  const k = String(key).toLowerCase();
  if (!e || !e.vocabKey || String(e.vocabKey).toLowerCase() !== k) return false;
  return !!require('./picture-rules-r4.js').namedPic(theme, noun, String(loc || 'en').slice(0, 2), k);
}

module.exports = { retiredPin };
