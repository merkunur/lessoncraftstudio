'use strict';
/** French typography in print: the space before ? ! ; : » and after « never breaks, so a line never starts with a mark; nor does
 *  the space inside a number (1 000) and between « jusqu'à » and its number.
 *  The apostrophe is the typographic one, as in the text files (fr-units-1, 2026-12-22).
 *  Only for the locale fr; every other language gets its text back unchanged. */
const frSpaces = (loc, s) => (loc === 'fr' ? String(s).replace(/ ([?!;:»])/g, '\u00a0$1').replace(/« /g, '«\u00a0').replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0').replace(/(qu['’]à) (?=\d)/g, '$1\u00a0').replace(/'/g, '\u2019') : s);
module.exports = { frSpaces };
