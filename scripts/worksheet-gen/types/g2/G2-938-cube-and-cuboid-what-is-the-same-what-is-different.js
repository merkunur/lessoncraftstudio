/** G2-938 — Würfel und Quader: Was ist gleich, was ist anders? (Batch DE-MATH-C4, Daily Teaching System, 2026-12-17; German only). math-de-c4.js mode 'wuerfelquader'. */
'use strict';
const { makeMathC4Type } = require('../_shared/math-de-c4.js');
module.exports = makeMathC4Type({
  id: "G2-938", slug: "cube-and-cuboid-what-is-the-same-what-is-different", mode: "wuerfelquader", band: "G2", exerciseType: "geometry",
  i18n: { en: { title: "Cube and cuboid: what is the same, what is different? (German)", instruction: "Recognise cubes, count corners, edges and faces and check statements." } },
  skill: { full: "Die Kinder vergleichen Würfel und Quader: gleich viele Ecken, Kanten und Flächen, aber nur beim Würfel lauter gleiche Quadrate.", short: "Würfel und Quader vergleichen." },
});
