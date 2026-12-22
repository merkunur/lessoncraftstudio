/** G3-110: Wandelen, tekenen, luisteren: geen dubbele letter (Batch nl-lit-3, Daily Teaching System, 2026-12-22; Dutch only). nl-lit-3-new.js mode 'elen'. */
'use strict';
const { makeType } = require('../_shared/nl-lit-3-new.js');
module.exports = makeType({
  id: 'G3-110', slug: 'words-on-elen-enen-eren-dutch', mode: 'elen', exerciseType: 'spelling-rules',
  i18n: { en: { title: "Wandelen, Tekenen, Luisteren: One Letter (Dutch)", instruction: "Finish the word and write it with one l, n or r." }, nl: { title: "Wandelen, tekenen, luisteren: geen dubbele letter", instruction: "Zet de woorden in het goede vak en doe het dictee." } },
  skillSentence: { nl: { full: "Wandelen met één l, vertellen met twee. Het kind hoort waar de klemtoon ligt en schrijft woorden op elen, enen en eren met één medeklinker.", short: "Woorden als wandelen, tekenen en luisteren goed schrijven." } },
});
