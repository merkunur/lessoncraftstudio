/**
 * nl.gaps-nl-no.js: the Dutch pages of G2-167 and K-822 (batch gaps-nl-no, Daily Teaching System, 2026-12-23).
 * Page code: _gaps-nl-paginas.js. The third value is what the child learns to do on the page.
 */
'use strict';
const { entry } = require('./_gaps-nl-no-kit.js');
const { PAGES } = require('./_gaps-nl-paginas.js');
module.exports = {
  'G2-167': entry(PAGES['G2-167'], '7-9', "Een stappenplan volgen, verbeteren en zelf schrijven voor een robot."),
  'K-822': entry(PAGES['K-822'], '5-7', "Ontdekken welke platte vormen de kanten van een blok hebben."),
};
