/** G1-559 — ones on and off a two-digit number without a new ten, in the head (1.NBT.C.4): 32 + 5, 68 − 4.
 *  Year pages D (Part 12.2), 2026-11-13: a face of types/_shared/addsub-more.js mode 'mental100', ones only.
 *  Level 1 adding · 2 taking away · 3 both in turn. */
'use strict';
const { makeAddSubMoreType } = require('../_shared/addsub-more.js');

module.exports = makeAddSubMoreType({
  id: 'G1-559', slug: 'add-and-subtract-ones', mode: 'mental100', gradeBand: 'G1',
  levels: { 1: { cards: 12, kind: 'tens-or-ones', part: 'ones', ops: ['+'] }, 2: { cards: 12, kind: 'tens-or-ones', part: 'ones', ops: ['-'] }, 3: { cards: 12, kind: 'tens-or-ones', part: 'ones', ops: ['+', '-'] } },
  i18n: { en: { title: "Add and Subtract Ones", instruction: "Add or take away ones in your head. Only the ones change. Write the answer in the box." } },
});
// Norwegian: level 1 only adds and level 2 only takes away, and the title says so (2026-12-23)
const NO = { 1: { title: 'Legg til enere', instruction: 'Legg til enere i hodet. Bare enerne endrer seg. Skriv svaret i ruta.' }, 2: { title: 'Trekk fra enere', instruction: 'Trekk fra enere i hodet. Bare enerne endrer seg. Skriv svaret i ruta.' } };
// the same in Swedish, English, German and French (sv-fr-defects-3, 2026-12-23)
const LEVEL_WORDS = {
  no: NO,
  sv: { 1: { title: 'Addera ental', printTitle: 'Addera ental', instruction: 'Lägg till ental i huvudet. Bara entalen ändras. Skriv svaret i rutan.' }, 2: { title: 'Subtrahera ental', printTitle: 'Subtrahera ental', instruction: 'Ta bort ental i huvudet. Bara entalen ändras. Skriv svaret i rutan.' } },
  en: { 1: { title: 'Add Ones', printTitle: 'Add Ones', instruction: 'Add ones in your head. Only the ones change. Write the answer in the box.' }, 2: { title: 'Subtract Ones', printTitle: 'Subtract Ones', instruction: 'Take away ones in your head. Only the ones change. Write the answer in the box.' } },
  de: { 1: { title: 'Einer dazurechnen', printTitle: 'Einer dazurechnen', instruction: 'Rechne im Kopf Einer dazu. Nur die Einer ändern sich. Schreibe das Ergebnis in das Kästchen.' }, 2: { title: 'Einer abziehen', printTitle: 'Einer abziehen', instruction: 'Ziehe im Kopf Einer ab. Nur die Einer ändern sich. Schreibe das Ergebnis in das Kästchen.' } },
  fr: { 1: { title: 'Ajouter des unités', printTitle: 'Ajouter des unités', instruction: 'Ajoute des unités dans ta tête. Seules les unités changent. Écris le résultat dans la case.' }, 2: { title: 'Retirer des unités', printTitle: 'Retirer des unités', instruction: 'Retire des unités dans ta tête. Seules les unités changent. Écris le résultat dans la case.' } },
  fi: { 1: { title: 'Lisää ykkösiä', printTitle: 'Lisää ykkösiä', instruction: 'Lisää ykkösiä päässälaskuna. Vain ykköset muuttuvat. Kirjoita vastaus ruutuun.' }, 2: { title: 'Vähennä ykkösiä', printTitle: 'Vähennä ykkösiä', instruction: 'Vähennä ykkösiä päässälaskuna. Vain ykköset muuttuvat. Kirjoita vastaus ruutuun.' } },
};
module.exports.copyStrings = (strings, { locale, difficulty }) => ({ ...strings, ...((LEVEL_WORDS[locale] || {})[difficulty] || {}) });
