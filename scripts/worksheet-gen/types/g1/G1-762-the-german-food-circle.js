/** G1-762 — Der Ernährungskreis (Batch SU-1, German Sachunterricht Klasse 1, Daily Teaching System, 2026-12-08; lesson de-su-1-018; German only). su-de-1.js mode 'kreis'. */
'use strict';
const { makeSuDe1Type } = require('../_shared/su-de-1.js');
module.exports = makeSuDe1Type({
  id: "G1-762", slug: "the-german-food-circle", mode: "kreis", exerciseType: "healthy-habits",
  i18n: { en: { title: "The German Food Circle (German)", instruction: "Which part of the food circle does it belong to? Write the number in the box." } },
});
