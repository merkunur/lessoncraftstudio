/** G3-284 — Körper sortieren: Ecken, Kanten, Flächen und Kantenmodell (Batch DE-MATH-C4, Daily Teaching System, 2026-12-17; German only). math-de-c4.js mode 'koerper'. */
'use strict';
const { makeMathC4Type } = require('../_shared/math-de-c4.js');
module.exports = makeMathC4Type({
  id: "G3-284", slug: "sorting-solids-corners-edges-faces-and-edge-models", mode: "koerper", band: "G3", exerciseType: "geometry",
  i18n: { en: { title: "Sorting solids: corners, edges, faces and edge models (German)", instruction: "Name and sort solids, count corners, edges and faces and plan an edge model." } },
  skill: { full: "Die Kinder benennen und sortieren Körper nach Eigenschaften, zählen Ecken, Kanten und Flächen und planen Kanten- und Flächenmodelle.", short: "Körper sortieren und Kantenmodelle planen." },
});
