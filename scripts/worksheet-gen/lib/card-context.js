'use strict';
/**
 * card-context.js — live fix round 8 (2026-12-01, REVIEW-10, the coordinator's ruling 1): a page that PRINTS a word under a picture
 * prints the everyday NOUN for the drawn object.
 *
 * lib/picture-rules-r4.js CARD_NAMED lists the drawings whose word is an activity or a verb («singing» under a microphone, «skating»
 * under one skate, «reading» under a reading girl), a weather adjective («cloudy», «sunny») or an abstract word («evergreen»): refused
 * on every card type (picture-rules-r4.js CARD_TYPES) and nowhere else — on the verb-form and weather-symbol pages that same word IS
 * the lesson. While a card type builds, the card context is on (namedPic reads CARD_NAMED); every other build is untouched.
 * Hooked in lib/load-types.js, so cli.js and every tool that loads a type through it build the same way.
 */
function rules() {
  try { const R4 = require('./picture-rules-r4.js'); return typeof R4.setCardContext === 'function' ? R4 : null; } catch (e) { return null; }
}
function wrap(spec) {
  if (!spec || typeof spec.build !== 'function' || spec.build.__cardContext) return spec;
  const build0 = spec.build;
  const cardContextBuild = function cardContextBuild(params, ctx) {
    const R4 = rules();
    const id = (this && this.id) || spec.id;
    // (WSG_NO_CARD_CONTEXT=1: the live-page rebuilds of the fix tooling, which build a live page as it was built)
    if (!R4 || !R4.CARD_TYPES || !R4.CARD_TYPES.has(id) || process.env.WSG_NO_CARD_CONTEXT === '1') return build0.call(this, params, ctx);
    R4.setCardContext(true);
    try { return build0.call(this, params, ctx); } finally { R4.setCardContext(false); }
  };
  cardContextBuild.__cardContext = true;
  spec.build = cardContextBuild;
  return spec;
}
/** run fn in the card context of a type (a check that reads the rules over a built card page) */
function readOn(typeId, fn) {
  const R4 = rules();
  if (!R4 || !R4.CARD_TYPES || !R4.CARD_TYPES.has(typeId)) return fn();
  R4.setCardContext(true);
  try { return fn(); } finally { R4.setCardContext(false); }
}
module.exports = { wrap, readOn };
