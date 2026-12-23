'use strict';
// The last barnehage year, nature and society (2026-12-23, batch no-units-world-k): which copies a lesson hands out where the list alone does not
// say it. Every choice was made with the pages in view.
module.exports = {
  // the copies with two hamsters stay out
  'K:animal-groups-homes': { prefer: ['sortere-i-naturfag-k204-5', 'lett-k204-3', 'vanskelig-k204-9'], avoid: ['sortere-i-naturfag-k204', 'sortere-i-naturfag-k204-3', 'lett-k204-4', 'lett-k204-6', 'vanskelig-k204-7', 'vanskelig-k204-8', 'vanskelig-k204-10'] },
  // honey, glue and the white block have no clear bin: K-366 and K-366-3 are free of them
  'K:recycling': { types: ['K-366'], prefer: ['kildesortering-k366', 'k366-3'], avoid: ['k366-2', 'k366-4', 'k366-5', 'k366-6'] },
  // no syringe and no thunder: a child meets the vaccination as help, not as a picture of fear
  'K:feelings': { tool: 'feelings-check-in', prefer: ['mine-k331-2', 'lett-k331-8', 'vanskelig-k331-14'], avoid: ['folelsene-mine-k331', 'folelsene-mine-k331-5', 'lett-k331-7', 'vanskelig-k331-13'] },
  // no igloo
  'kaldt-varmt-eller-hett': { types: ['K-211', 'K-365'], prefer: ['sortere-i-naturfag-k211', 'lett-k211-5', 'vanskelig-k211-10'] },
  'K:five-senses': { prefer: ['vare-k355', 'k355-6', 'lett-k355-8'] },
  'K:day-night': { prefer: ['sortere-i-naturfag-k208', 'lett-k208-2'] },
  'K:transport-flying': { prefer: ['naturfag-k210-3', 'lett-k210-3', 'vanskelig-k210-8'] },
  // copies no substitute lesson hands out
  'K:living-nonliving': { prefer: ['naturfag-k201-5', 'lett-k201-2', 'vanskelig-k201-8'] },
  'K:fruit-vegetable': { prefer: ['naturfag-k202-4', 'lett-k202-2', 'vanskelig-k202-7'] },
  'K:natural-made': { prefer: ['sortere-i-naturfag-k214', 'lett-k214-2', 'vanskelig-k214-8'] },
  'K:wants-needs': { prefer: ['naturfag-k212-5', 'lett-k212-5', 'vanskelig-k212-10'], avoid: ['naturfag-k212-4'] },   // the last free copy is for a substitute lesson: no extra sheet here
  'K:road-safety': { prefer: ['trafikkregler-k369-5', 'lett-k369-7', 'vanskelig-k369-13'], avoid: ['trafikkregler-k369-6'] },
  'K:birds-eye-view': { prefer: ['himmelretninger-k377-5', 'lett-k377-7', 'vanskelig-k377-16'], avoid: ['himmelretninger-k377-6'] },
  // K-906 has its home in a lesson of språk (copies 1 and 2 of every level); this lesson hands out others
  'K:national-minorities': { types: ['K-906'], prefer: ['bildekort-k906-3', 'lett-k906-8', 'vanskelig-k906-13'], avoid: ['bildekort-k906', 'bildekort-k906-2', 'lett-k906-6', 'lett-k906-7', 'vanskelig-k906-11', 'vanskelig-k906-12'] },
  'K:community-helpers': { prefer: ['naturfag-k213', 'lett-k213-6'] },
};
// TAKEN: copies a substitute lesson hands out already (taken.js); a lesson of this batch takes another one, so no lesson of another batch moves
const TAKEN = {
 "K:living-nonliving": [
  "sortere-i-naturfag-k201",
  "sortere-i-naturfag-k201-2",
  "sortere-i-naturfag-k201-3",
  "sortere-i-naturfag-k201-4",
  "sortere-i-naturfag-lett-k201-3",
  "sortere-i-naturfag-vanskelig-k201-7"
 ],
 "K:fruit-vegetable": [
  "sortere-i-naturfag-k202",
  "sortere-i-naturfag-k202-2",
  "sortere-i-naturfag-k202-3",
  "sortere-i-naturfag-k202-5",
  "sortere-i-naturfag-lett-k202-4",
  "sortere-i-naturfag-vanskelig-k202-8"
 ],
 "K:healthy-food": [
  "sortere-i-naturfag-lett-k203-3",
  "sortere-i-naturfag-lett-k203-4",
  "sortere-i-naturfag-lett-k203-5",
  "sortere-i-naturfag-vanskelig-k203-7",
  "sortere-i-naturfag-vanskelig-k203-8",
  "sortere-i-naturfag-vanskelig-k203-9"
 ],
 "K:five-senses": [
  "sansene-vare-k355-2",
  "sansene-vare-k355-3",
  "sansene-vare-k355-4",
  "sansene-vare-k355-5"
 ],
 "K:hygiene-habits": [
  "hygiene-og-gode-vaner-k380-2",
  "hygiene-og-gode-vaner-k380-3",
  "hygiene-og-gode-vaner-k380-4"
 ],
 "K:day-night": [
  "sortere-i-naturfag-k208-2",
  "sortere-i-naturfag-k208-3",
  "sortere-i-naturfag-k208-4",
  "sortere-i-naturfag-k208-5"
 ],
 "kaldt-varmt-eller-hett": [
  "sortere-i-naturfag-k211-2",
  "sortere-i-naturfag-k211-3",
  "sortere-i-naturfag-k211-4",
  "sortere-i-naturfag-k211-5",
  "sortere-i-naturfag-lett-k211-3",
  "sortere-i-naturfag-vanskelig-k211-8"
 ],
 "K:plant-needs": [
  "plantens-deler-k376-2"
 ],
 "K:animal-babies": [
  "para-sammen-i-naturfag-k205-4"
 ],
 "K:animal-groups-homes": [
  "sortere-i-naturfag-k204-3",
  "sortere-i-naturfag-vanskelig-k204-8",
  "sortere-i-naturfag-k209-3",
  "sortere-i-naturfag-k209-4",
  "sortere-i-naturfag-k209-5",
  "sortere-i-naturfag-lett-k209-5",
  "sortere-i-naturfag-lett-k209-6",
  "sortere-i-naturfag-vanskelig-k209-9",
  "sortere-i-naturfag-vanskelig-k209-10"
 ],
 "K:natural-made": [
  "sortere-i-naturfag-k214-5",
  "sortere-i-naturfag-lett-k214-3",
  "sortere-i-naturfag-vanskelig-k214-7"
 ],
 "K:recycling": [
  "kildesortering-k366-4",
  "kildesortering-k366-5",
  "kildesortering-k366-6"
 ],
 "K:feelings": [
  "folelsene-mine-k331",
  "folelsene-mine-k331-3",
  "folelsene-mine-k331-4",
  "folelsene-mine-k331-6",
  "folelsene-mine-lett-k331-9",
  "folelsene-mine-vanskelig-k331-15"
 ],
 "K:road-safety": [
  "trafikkskilt-og-trafikkregler-k369",
  "trafikkskilt-og-trafikkregler-k369-2",
  "trafikkskilt-og-trafikkregler-k369-3",
  "trafikkskilt-og-trafikkregler-k369-4",
  "trafikkskilt-og-trafikkregler-lett-k369-8",
  "trafikkskilt-og-trafikkregler-vanskelig-k369-12"
 ],
 "K:community-helpers": [
  "para-sammen-i-naturfag-k213-2",
  "para-sammen-i-naturfag-k213-3",
  "para-sammen-i-naturfag-k213-4",
  "para-sammen-i-naturfag-lett-k213-3",
  "para-sammen-i-naturfag-lett-k213-4",
  "para-sammen-i-naturfag-lett-k213-5"
 ],
 "K:birds-eye-view": [
  "kart-og-himmelretninger-lett-k377-8",
  "kart-og-himmelretninger-lett-k377-9",
  "kart-og-himmelretninger-lett-k377-10",
  "kart-og-himmelretninger-lett-k377-11"
 ],
 "K:transport-flying": [
  "sortere-i-naturfag-k210-4",
  "sortere-i-naturfag-k210-5",
  "sortere-i-naturfag-lett-k210-2",
  "sortere-i-naturfag-vanskelig-k210-7"
 ]
};
for (const [k, v] of Object.entries(TAKEN)) { const o = module.exports[k] = module.exports[k] || {}; o.avoid = [...new Set([...(o.avoid || []), ...v])]; }
