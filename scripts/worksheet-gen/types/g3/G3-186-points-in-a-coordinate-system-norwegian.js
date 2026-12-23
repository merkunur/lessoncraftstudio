/** G3-186: Koordinatsystemet: Finn og tegn punkter (batch gaps-nl-no, Daily Teaching System, 2026-12-23; Norwegian only, 3. trinn). Page: native/_gaps-no-koord.js, mode 'punkter'. */
'use strict';
const { makeType } = require('../_shared/native/_gaps-nl-no-kit.js');
module.exports = makeType({
  id: 'G3-186', slug: 'points-in-a-coordinate-system-norwegian', gradeBand: 'G3', exerciseType: 'grid-coordinates', age: '8-10',
  i18n: { en: { title: "The Coordinate System: Find and Plot Points (Norwegian)", instruction: "Find the letters, and draw the figure with points and lines." }, no: { title: "Koordinatsystemet: Finn og tegn punkter", instruction: "Finn bokstavene, og tegn figuren med punkter og streker." } },
  skillSentence: { no: { full: "Navngi og plassere punkter i et koordinatsystem og utforske mønstre.", short: "Navngi og plassere punkter i et koordinatsystem og utforske mønstre." } },
}, require('../_shared/native/_gaps-no-koord.js').PAGES['G3-186']);
