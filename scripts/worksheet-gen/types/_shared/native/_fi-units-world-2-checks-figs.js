/** _fi-units-world-2-checks-figs.js: the pictures of the check cards of the 2. luokka units (fi.units-world-2-checks.js): '@…' is a drawing of the 2. luokka pages of
 *  ympäristöoppi (_fi-world-2s-kit.js), every other string is drawn as on the cards of 1. luokka (_fi-units-world-1-checks-figs.js), votes as tally strokes too. */
'use strict';
const ONE = require('./_fi-units-world-1-checks-figs.js');
const sv = () => require('./_sv-world-1-kit.js'), kit = () => require('./_fi-world-2s-kit.js'), mine = (p) => /^@/.test(p);
const pic = (p, px) => (mine(p) ? sv().fig(kit().fig(p), px) : ONE.pic(p, px));
const wide = (p) => (mine(p) ? sv().isScene(kit().fig(p)) : ONE.wide(p));
module.exports = { pic, wide, top: (p) => !mine(p) && ONE.top(p) };
