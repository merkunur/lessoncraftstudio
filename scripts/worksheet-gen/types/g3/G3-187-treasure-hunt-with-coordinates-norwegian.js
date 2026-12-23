/** G3-187: Skattejakt med koordinater: Følg og lag instruksjoner (batch gaps-nl-no, Daily Teaching System, 2026-12-23; Norwegian only, 3. trinn). Page: native/_gaps-no-koord.js, mode 'skatt'. */
'use strict';
const { makeType } = require('../_shared/native/_gaps-nl-no-kit.js');
module.exports = makeType({
  id: 'G3-187', slug: 'treasure-hunt-with-coordinates-norwegian', gradeBand: 'G3', exerciseType: 'grid-coordinates', age: '8-10',
  i18n: { en: { title: "Treasure Hunt with Coordinates (Norwegian)", instruction: "Write instructions to the treasures and correct the wrong step." }, no: { title: "Skattejakt med koordinater: Følg og lag instruksjoner", instruction: "Skriv instruksjoner til skattene, og rett steget som er feil." } },
  skillSentence: { no: { full: "Følge og lage regler og instruksjoner i et spill med koordinater.", short: "Følge og lage regler og instruksjoner i et spill med koordinater." } },
}, require('../_shared/native/_gaps-no-koord.js').PAGES['G3-187']);
