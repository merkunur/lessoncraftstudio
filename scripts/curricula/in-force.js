'use strict';
/**
 * in-force.js: which text a page of this year and this school year names, where TWO texts of a country hold side by side.
 *
 * Italy (it-c1, 2026-12-28; D.M. 221/2025, Nota MIM 1312 of 12 March 2026): the Indicazioni nazionali 2025 hold in the scuola
 * dell'infanzia and in class 1 from 2026/27, in class 2 from 2027/28 (the storia of class 3 too), in class 3 from 2028/29; until then a
 * class follows the Indicazioni of 2012. Educazione civica: the Linee guida of 2024 for everyone, its infanzia part for P and K.
 * Every teaching point carries the rows of both texts, so only YEAR changes when a new school year starts.
 *
 *   holds('it', 'indicazioni-2012-italiano', '1') → false     every other registry: always true
 */
const YEAR = { it: '2026/27' };
const RULES = {
  it(f, grade, year) {
    const g = String(grade), young = /^[PK]$/.test(g), isNew = /^indicazioni-2025/.test(f), isOld = /^indicazioni-2012/.test(f);
    if (young || /infanzia/.test(f)) return young && /infanzia/.test(f);
    if (!isNew && !isOld) return true;   // educazione civica of the primary school
    const start = g === '1' ? '2026/27' : g === '2' || (g === '3' && /storia/.test(f)) ? '2027/28' : '2028/29';
    return isNew ? year >= start : year < start;
  },
};
function holds(registry, framework, grade, year) { const r = RULES[registry]; return !r || r(String(framework), grade, year || YEAR[registry]); }
module.exports = { holds, YEAR };
if (require.main === module) {   // self-test: node scripts/curricula/in-force.js
  const T = [['it', 'indicazioni-2012-italiano', '1', false], ['it', 'indicazioni-2025-italiano', '1', true], ['it', 'indicazioni-2012-italiano', '2', true], ['it', 'indicazioni-2025-italiano', '2', false], ['it', 'indicazioni-2025-infanzia', 'P', true],
    ['it', 'indicazioni-2025-infanzia', 'K', true], ['it', 'indicazioni-2025-italiano', 'K', false], ['it', 'indicazioni-2025-infanzia', '1', false], ['it', 'indicazioni-2025-italiano', '2', true, '2027/28'], ['it', 'indicazioni-2025-storia', '3', true, '2027/28'],
    ['it', 'indicazioni-2025-matematica', '3', false, '2027/28'], ['fr', 'anything', '1', true]];
  const bad = T.filter(([l, f, g, want, y]) => holds(l, f, g, y) !== want); bad.forEach((b) => console.error('FAIL', b.join(' '))); console.log(bad.length ? bad.length + ' wrong' : 'in-force: ' + T.length + ' cases right'); process.exit(bad.length ? 1 : 0);
}
