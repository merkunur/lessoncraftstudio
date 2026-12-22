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
const fourGroups = spec.build;
spec.build = function (coord, ctx) { return String(coord.locale || 'en').slice(0, 2) === 'sv' ? plate.build(coord, ctx) : fourGroups.call(this, coord, ctx); };
module.exports = spec;
