/** The four phases of a 45-minute sub lesson per subject: [the kinds of page the phase may take, is it the main page?, minutes]
 *  (as the Swedish lessons; science and social have one main kind of their own). Read by lists/<loc>-lessons.js. */
'use strict';
module.exports = {
  math: [['morning', false, 10], ['math', true, 15], ['numbers|problems|logic', false, 10], ['closing', false, 10]],
  literacy: [['morning', false, 10], ['reading|phonics|writing', true, 15], ['writing|phonics|reading|logic', false, 10], ['closing', false, 10]],
  science: [['morning', false, 10], ['science', true, 15], ['reading|writing|logic|social', false, 10], ['closing', false, 10]],
  social: [['morning', false, 10], ['social', true, 15], ['reading|writing|logic|science', false, 10], ['closing', false, 10]],
};
