/**
 * fr.lit-1-checks.js — les tâches d'écriture et de parole des évaluations de français du CP (Daily Teaching System, 2026-12-22).
 * The cards of the checks stand in scripts/assessments/authored/fr-lit-1.js; here only the tasks of the writing part (checkWrite,
 * scripts/assessments/rubrics/fr.json: taskA, taskB). Added by `chain` (lib/native-pages.js); no worksheet page is touched.
 */
'use strict';
const L1 = require('../fr-lit-1-kit.js');
const FAM = require('../../../templates/components-b6/cursive-writing.js').cwFamily(L1.UNIT);
const WRITE = {
  'G1-679': [],   // (la causerie d’accueil : pas de tâche d’écriture dans l’évaluation)
  'G1-054': [['copie:mouton', 'Le mouton dort dans le pré.'], ['copie:souris', 'La souris est sous le lit.']],
  'G1-708': [['phrase:cheval', 'Regarde l’image. Écris une phrase.', 'animals/horse'], ['phrase:chien', 'Regarde l’image. Écris une phrase.', 'animals/dog']],
  'G1-692': [['poesie:libre', 'Récite la poésie que tu as choisie.'], ['poesie:classe', 'Récite une poésie apprise avec la classe.']],
};
const LINES = { copie: 2, phrase: 3 };   // rangées de lignes Seyès
/** la phrase à copier, en cursive sur les lignes du cahier ; la majuscule en capitale d'imprimerie (la cursive des majuscules vient au CE1) */
const modele = (s) => `<style>.fr-cur{font-family:'${FAM}';font-weight:400;letter-spacing:0}</style>${String(L1.fontFace())}<div style="word-spacing:.35em">` + L1.seyes(1, { w: 640, i: 15, open: false, items: [{ line: 0, text: s, role: 'model', x: 58 }] })
  .replace('>' + s + '<', `><span style="font-family:'Nunito',sans-serif;font-weight:600;font-size:1.42em;line-height:0;margin-right:1px">${s[0]}</span>${s.slice(1)}<`) + '</div>';
const entry = (id) => ({ chain(spec) {
  const own = typeof spec.checkWrite === 'function' ? spec.checkWrite : null;
  return { checkWrite(args, ctx) {
    if (String((args || {}).locale || 'en').slice(0, 2) !== 'fr' || (this && this.id && this.id !== id)) return own ? own.call(this, args, ctx) : { tasks: [] };
    return { tasks: WRITE[id].map(([tid, prompt, pic]) => { const n = LINES[tid.split(':')[0]]; return { id: tid, prompt, picture: pic ? { theme: pic.split('/')[0], file: pic.split('/')[1] } : null, ...(/^copie/.test(tid) ? { promptHtml: modele(prompt) } : {}), ...(n ? { linesHtml: L1.seyes(n, { w: 660 }) } : {}) }; }) };
  } };
} });
module.exports = Object.fromEntries(Object.keys(WRITE).map((id) => [id, entry(id)]));
