/**
 * The worksheet types the Finnish week lessons are chosen from: per school year (K = esiopetus, 1-3 = 1.-3. luokka), per
 * subject, per kind of phase, 'point type [from<week>] [to<week>] [once]' separated by ';'. Read by lists/_lesson-weeks.js
 * (through build-fi-weeks.js). The model with 60 filled lists is lists/sv-weeks-pools.js; its head says how to choose.
 *
 * Kinds: math      morning · math (the main page) · numbers|problems|logic · closing
 *        literacy  morning · reading|phonics|writing (the main page) · another of the three or logic · closing
 *        science   morning · science (the main page) · reading|writing|logic|social · closing
 *        social    morning · social (the main page) · reading|writing|logic|science · closing
 * from<n> = not before week n even where the plan allows it; to<n> = not after week n; once = in one week only.
 *
 * Choose from the pages themselves (read them): pages a class does alone after one example, with pencils and crayons;
 * nothing to cut, glue, roll or measure, nothing the class teacher must lead. A page is handed out once per school year.
 *
 *   module.exports = { 1: { math: { morning: '1:fluency-within-20 G1-214; …', math: '…', numbers: '…', closing: '…' } } };
 */
'use strict';
module.exports = {};

// (fi-units-math-1)
module.exports[1] = { ...(module.exports[1] || {}), math: require('./sub-pool.fi-math-1.js') };

// (fi-units-math-2)
module.exports[2] = { ...(module.exports[2] || {}), math: require('./sub-pool.fi-math-2.js') };

// (fi-units-math-3)
module.exports[3] = { ...(module.exports[3] || {}), math: require('./sub-pool.fi-math-3.js') };

// (fi-units-lit-1)
module.exports[1] = { ...(module.exports[1] || {}), literacy: require('./sub-pool.fi-lit-1.js') };

// (fi-units-lit-2)
module.exports[2] = { ...(module.exports[2] || {}), literacy: require('./sub-pool.fi-lit-2.js') };

// (fi-units-world-1)
module.exports[1] = { ...(module.exports[1] || {}), ...require('./sub-pool.fi-world-1.js') };

// (fi-units-world-2)
module.exports[2] = { ...(module.exports[2] || {}), ...require('./sub-pool.fi-world-2.js') };

// (fi-units-world-3)
module.exports[3] = { ...(module.exports[3] || {}), ...require('./sub-pool.fi-world-3.js') };

// (fi-units-math-k)
module.exports.K = { ...(module.exports.K || {}), math: require('./sub-pool.fi-math-k.js') };

// (fi-units-lit-k)
module.exports.K = { ...(module.exports.K || {}), literacy: require('./sub-pool.fi-lit-k.js').pool(require('path').join(__dirname, '../../..')) };

// (fi-units-world-k)
module.exports.K = { ...(module.exports.K || {}), ...require('./sub-pool.fi-world-k.js') };

// (fi-units-lit-3)
module.exports[3] = { ...(module.exports[3] || {}), literacy: require('./sub-pool.fi-lit-3.js') };
