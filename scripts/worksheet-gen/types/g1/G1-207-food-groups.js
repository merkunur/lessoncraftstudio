/** G1-207 — Sort foods into four of the five food groups (fruits, vegetables, grains, protein; no dairy bin). SCIENCE concept-sort (4-bin). */
'use strict';
const { makeScienceCategorySort } = require('../_shared/science-category-sort.js');
// foods with two food groups (tomato, cucumber, corn) retired on this page; lettuce + celery join (2026-11-23 D-2)
const { oneGroupFoods } = require('../_shared/food-groups-one-group.js');

const spec = makeScienceCategorySort({
  id: 'G1-207', slug: 'food-groups', gradeBand: 'G1', exerciseType: 'science-sort',
  // 4 bins: keep perBin lower so the strip stays one tidy row
  // level 1 one food a group (it was level 2 again; only level 2 is published)
  difficulty: { 1: { perBin: 1 }, 2: { perBin: 2 }, 3: { perBin: 3 } },
  data: oneGroupFoods(require('../../data/science/food-groups.json')),
  i18n: { en: { title: 'Sort Foods into Food Groups', instruction: 'Draw a line from each food to its food group.' } },
});

// sv, 2026-12-22 (NO/SO year design): Swedish schools teach Livsmedelsverkets tallriksmodell, not four food groups. The page has
// the three parts of the plate: «Grönsaker och frukt» · «Potatis, pasta, bröd och gryn» · «Kött, fisk och ägg». The peach (reads as
// an apple) and the bagel (no everyday bread in Sweden) stay out. Every other language keeps its page.
const PLATE = {
  bins: [
    { key: 'green', label: { en: 'Vegetables and fruit', sv: 'Grönsaker och frukt' } },
    { key: 'carbs', label: { en: 'Potatoes, pasta, bread and grains', sv: 'Potatis, pasta, bröd och gryn' } },
    { key: 'protein', label: { en: 'Meat, fish and eggs', sv: 'Kött, fisk och ägg' } },
  ],
  items: [
    ...['carrot', 'broccoli', 'lettuce', 'tomato', 'cucumber'].map((noun) => ({ theme: 'vegetables', noun, bin: 'green' })),
    ...['apple', 'banana', 'strawberry', 'orange', 'pear'].map((noun) => ({ theme: 'fruits', noun, bin: 'green' })),
    { theme: 'vegetables', noun: 'potato', bin: 'carbs' }, { theme: 'At the Supermarket', noun: 'pasta', bin: 'carbs' },
    { theme: 'At the Supermarket', noun: 'bread', bin: 'carbs' }, { theme: 'bakery', noun: 'baguette', bin: 'carbs' },
    { theme: 'breakfast', noun: 'oatmeal', bin: 'carbs' },
    ...['egg', 'fish', 'ham'].map((noun) => ({ theme: 'At the Supermarket', noun, bin: 'protein' })),
  ],
};
const plate = makeScienceCategorySort({ id: 'G1-207', slug: 'food-groups', gradeBand: 'G1', exerciseType: 'science-sort', difficulty: spec.difficulty, data: PLATE, i18n: spec.i18n });
// fr, 2026-12-22 (native review): the food families of the French school (repères du PNNS): fruits et légumes · pain, pâtes, riz, pommes de
// terre · viande, poisson, œufs · lait, yaourts, fromages. No bagel, muffin, oatmeal or bacon: no everyday food in France.
const FAMILLES = {
  bins: [
    { key: 'green', label: { en: 'Fruit and vegetables', fr: 'Fruits et légumes' } },
    { key: 'carbs', label: { en: 'Bread, pasta, rice, potatoes', fr: 'Pain, pâtes, riz, pommes de terre' } },
    { key: 'protein', label: { en: 'Meat, fish, eggs', fr: 'Viande, poisson, œufs' } },
    { key: 'dairy', label: { en: 'Milk, yoghurt, cheese', fr: 'Lait, yaourts, fromages' } },
  ],
  items: [
    ...PLATE.items.filter((it) => it.bin === 'green'),
    // (the library's packet of rice reads as a carton of milk: it stays out)
    ...PLATE.items.filter((it) => it.bin === 'carbs' && it.noun !== 'oatmeal'),
    ...PLATE.items.filter((it) => it.bin === 'protein'),
    ...['milk', 'yoghurt', 'cheese'].map((noun) => ({ theme: 'breakfast', noun, bin: 'dairy' })),
  ],
};
const familles = makeScienceCategorySort({ id: 'G1-207', slug: 'food-groups', gradeBand: 'G1', exerciseType: 'science-sort', difficulty: spec.difficulty, data: FAMILLES, i18n: spec.i18n });
// nl, 2026-12-23 (nl-defects): the Dutch school teaches the Schijf van Vijf (Voedingscentrum), not four food groups: three of its parts that a
// child can sort by picture. No ham, bacon, muffin or bagel (outside the Schijf van Vijf); no milk (a drink to a child, dairy to the Schijf).
const SCHIJF = {
  bins: [
    { key: 'green', label: { en: 'Vegetables and fruit', nl: 'Groente en fruit' } },
    { key: 'carbs', label: { en: 'Bread, pasta, rice and potatoes', nl: 'Brood, pasta, rijst en aardappelen' } },
    { key: 'protein', label: { en: 'Fish, eggs and dairy', nl: 'Vis, ei en zuivel' } },
  ],
  items: [
    ...PLATE.items.filter((it) => it.bin === 'green'),
    { theme: 'vegetables', noun: 'potato', bin: 'carbs' },
    ...['pasta', 'bread', 'rice'].map((noun) => ({ theme: 'At the Supermarket', noun, bin: 'carbs' })),
    ...['egg', 'fish'].map((noun) => ({ theme: 'At the Supermarket', noun, bin: 'protein' })),
    ...['yoghurt', 'cheese'].map((noun) => ({ theme: 'breakfast', noun, bin: 'protein' })),
  ],
};
const schijf = makeScienceCategorySort({ id: 'G1-207', slug: 'food-groups', gradeBand: 'G1', exerciseType: 'science-sort', difficulty: spec.difficulty, data: SCHIJF, i18n: spec.i18n });
// no, 2026-12-23 (no-defects): the Norwegian school speaks of the plate model (Helsedirektoratet): a third vegetables and fruit, a third bread, pasta, rice or
// potatoes, a third fish, egg, beans or meat. No bacon, ham, muffin or bagel; three groups a child can sort by picture.
const TALLERKEN = {
  bins: [
    { key: 'green', label: { en: 'Vegetables and fruit', no: 'Grønnsaker, frukt og bær' } },
    { key: 'carbs', label: { en: 'Bread, pasta, oatmeal and potatoes', no: 'Brød, pasta, havregrøt og poteter' } },
    { key: 'protein', label: { en: 'Fish, eggs and cheese', no: 'Fisk, egg og ost' } },
  ],
  items: [
    ...PLATE.items.filter((it) => it.bin === 'green'),
    ...PLATE.items.filter((it) => it.bin === 'carbs'),
    ...['egg', 'fish'].map((noun) => ({ theme: 'At the Supermarket', noun, bin: 'protein' })),
    { theme: 'breakfast', noun: 'cheese', bin: 'protein' },
  ],
};
const tallerken = makeScienceCategorySort({ id: 'G1-207', slug: 'food-groups', gradeBand: 'G1', exerciseType: 'science-sort', difficulty: spec.difficulty, data: TALLERKEN, i18n: spec.i18n });
// fi, 2026-12-24 (fi-defects): the Finnish school teaches the lautasmalli (Ruokavirasto): half of the plate vegetables, a quarter potatoes, pasta or
// rice, a quarter fish, meat, egg or beans; the slice of bread belongs to the meal. No bagel, muffin or bacon.
const LAUTANEN = {
  bins: [
    { key: 'green', label: { en: 'Vegetables, fruit and berries', fi: 'Kasvikset, hedelmät ja marjat' } },
    { key: 'carbs', label: { en: 'Potatoes, pasta, bread and porridge', fi: 'Peruna, pasta, leipä ja puuro' } },
    { key: 'protein', label: { en: 'Fish, meat and eggs', fi: 'Kala, liha ja kananmuna' } },
  ],
  items: [
    ...PLATE.items.filter((it) => it.bin === 'green'),
    ...PLATE.items.filter((it) => it.bin === 'carbs' && it.noun !== 'baguette'),
    ...['egg', 'fish', 'ham'].map((noun) => ({ theme: 'At the Supermarket', noun, bin: 'protein' })),
  ],
};
const lautanen = makeScienceCategorySort({ id: 'G1-207', slug: 'food-groups', gradeBand: 'G1', exerciseType: 'science-sort', difficulty: spec.difficulty, data: LAUTANEN, i18n: spec.i18n });
const fourGroups = spec.build;
const OWN = { sv: plate, fr: familles, nl: schijf, no: tallerken, fi: lautanen };
spec.build = function (coord, ctx) { const own = OWN[String(coord.locale || 'en').slice(0, 2)]; return own ? own.build(coord, ctx) : fourGroups.call(this, coord, ctx); };
module.exports = spec;
