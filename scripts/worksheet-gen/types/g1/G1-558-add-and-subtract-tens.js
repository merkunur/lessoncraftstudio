/** G1-558 — tens on and off a two-digit number, in the head (1.NBT.C.4, 1.NBT.C.6): 34 + 20, 76 − 30.
 *  Year pages D (Part 12.2), 2026-11-13: a face of types/_shared/addsub-more.js mode 'mental100', tens only.
 *  Level 1 adding · 2 taking away · 3 both in turn. */
'use strict';
const { makeAddSubMoreType } = require('../_shared/addsub-more.js');

module.exports = makeAddSubMoreType({
  id: 'G1-558', slug: 'add-and-subtract-tens', mode: 'mental100', gradeBand: 'G1',
  levels: { 1: { cards: 12, kind: 'tens-or-ones', part: 'tens', ops: ['+'] }, 2: { cards: 12, kind: 'tens-or-ones', part: 'tens', ops: ['-'] }, 3: { cards: 12, kind: 'tens-or-ones', part: 'tens', ops: ['+', '-'] } },
  i18n: { en: { title: "Add and Subtract Tens", instruction: "Add or take away tens in your head. Only the tens change. Write the answer in the box." } },
});
// Norwegian: level 1 only adds and level 2 only takes away, and the title says so (2026-12-23)
const NO = { 1: { title: 'Legg til hele tiere', instruction: 'Legg til hele tiere i hodet. Bare tierne endrer seg. Skriv svaret i ruta.' }, 2: { title: 'Trekk fra hele tiere', instruction: 'Trekk fra hele tiere i hodet. Bare tierne endrer seg. Skriv svaret i ruta.' } };
// the same in Swedish, English, German and French (sv-fr-defects-3, 2026-12-23)
const LEVEL_WORDS = {
  no: NO,
  sv: { 1: { title: 'Addera hela tiotal', printTitle: 'Addera hela tiotal', instruction: 'Lägg till hela tiotal i huvudet. Bara tiotalen ändras. Skriv svaret i rutan.' }, 2: { title: 'Subtrahera hela tiotal', printTitle: 'Subtrahera hela tiotal', instruction: 'Ta bort hela tiotal i huvudet. Bara tiotalen ändras. Skriv svaret i rutan.' } },
  en: { 1: { title: 'Add Tens', printTitle: 'Add Tens', instruction: 'Add tens in your head. Only the tens change. Write the answer in the box.' }, 2: { title: 'Subtract Tens', printTitle: 'Subtract Tens', instruction: 'Take away tens in your head. Only the tens change. Write the answer in the box.' } },
  de: { 1: { title: 'Zehner dazurechnen', printTitle: 'Zehner dazurechnen', instruction: 'Rechne im Kopf Zehner dazu. Nur die Zehner ändern sich. Schreibe das Ergebnis in das Kästchen.' }, 2: { title: 'Zehner abziehen', printTitle: 'Zehner abziehen', instruction: 'Ziehe im Kopf Zehner ab. Nur die Zehner ändern sich. Schreibe das Ergebnis in das Kästchen.' } },
  fr: { 1: { title: 'Ajouter des dizaines', printTitle: 'Ajouter des dizaines', instruction: 'Ajoute des dizaines dans ta tête. Seules les dizaines changent. Écris le résultat dans la case.' }, 2: { title: 'Retirer des dizaines', printTitle: 'Retirer des dizaines', instruction: 'Retire des dizaines dans ta tête. Seules les dizaines changent. Écris le résultat dans la case.' } },
  fi: { 1: { title: 'Lisää täysiä kymmeniä', printTitle: 'Lisää täysiä kymmeniä', instruction: 'Lisää kymmeniä päässälaskuna. Vain kymmenet muuttuvat. Kirjoita vastaus ruutuun.' }, 2: { title: 'Vähennä täysiä kymmeniä', printTitle: 'Vähennä täysiä kymmeniä', instruction: 'Vähennä kymmeniä päässälaskuna. Vain kymmenet muuttuvat. Kirjoita vastaus ruutuun.' } },
};
module.exports.copyStrings = (strings, { locale, difficulty }) => ({ ...strings, ...((LEVEL_WORDS[locale] || {})[difficulty] || {}) });
