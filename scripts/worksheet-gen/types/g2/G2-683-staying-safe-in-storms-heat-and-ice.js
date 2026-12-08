/** G2-683 — Bei Gewitter, Hitze und Glätte richtig handeln (Batch SU-2, German Sachunterricht Klasse 2, Daily Teaching System, 2026-12-08; lesson de-su-2-012; German only). su-de-2.js mode 'wetter'. */
'use strict';
const { makeSuDe2Type } = require('../_shared/su-de-2.js');
module.exports = makeSuDe2Type({
  id: "G2-683", slug: "staying-safe-in-storms-heat-and-ice", mode: "wetter", exerciseType: "weather-symbols",
  i18n: { en: { title: "Staying Safe in Thunderstorms, Heat and Ice (German)", instruction: "Which rule goes with which weather? Check. Then check where you are safest in a thunderstorm." } },
});
