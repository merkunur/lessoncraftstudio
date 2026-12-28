'use strict';
/** French typography in print: the space before ? ! ; : » and after « never breaks, so a line never starts with a mark; nor does
 *  the space inside a number (1 000) and between « jusqu'à » and its number.
 *  The apostrophe is the typographic one, as in the text files (fr-units-1, 2026-12-22).
 *  A calculation is never broken over two lines (REVIEW-3, 2026-12-22): the spaces around + − × ÷ = between numbers, and between a
 *  number and its unit (12 €, 5 kg, 3 h 45), do not break.
 *  Finnish (2026-12-25): a range (0–20), a class (1. luokka), a big number (1 000) and a number with its unit (5 kg, 3 €) are never
 *  broken over two lines.
 *  Danish, Italian, Spanish, Portuguese (2026-12-28): the same for a range, a class (1. klasse, 2º ano), a number with its unit (5 kg, 3 €,
 *  R$ 12) and a time (kl. 9.30). Every other language gets its text back unchanged. */
const frSums = (s) => s.replace(/(?<=[\d…)\]_€?]) (?=[+−×÷=] ?[\d…(\[_?])/g, '\u00a0').replace(/(?<=[+−×÷=]) (?=[\d…(\[_?])/g, '\u00a0').replace(/(\d) (?=(?:€|%|cm|mm|km|kg|dL|cL|mL|min|dm|m|g|t|L|h|c)(?![\p{L}\d'’]))/gu, '$1\u00a0').replace(/(\d\u00a0h) (?=\d)/g, '$1\u00a0');
const fiSpaces = (s) => String(s).replace(/(\d\.?)\u2013(?=\d)/g, '$1\u2060\u2013\u2060').replace(/(\d\.) (?=(?:luok|lk))/g, '$1\u00a0').replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
  .replace(/(\d) (?=(?:€|%|cm|mm|km|kg|dl|ml|min|m|g|l|h)(?![\p{L}\d]))/gu, '$1\u00a0');
const newSpaces = (s) => String(s).replace(/(\d\.?)\u2013(?=\d)/g, '$1\u2060\u2013\u2060').replace(/(\d[.ºª°]) (?=(?:klasse|ano|grado|classe)(?!\p{L}))/gu, '$1\u00a0').replace(/((?<!\p{L})kl\.|(?<!\p{L})R\$) (?=\d)/gu, '$1\u00a0')
  .replace(/(\d) (?=(?:€|%|kr\.|cm|mm|km|kg|dl|ml|min|m|g|l|h|L|mL)(?![\p{L}\d]))/gu, '$1\u00a0');
const NEWER = new Set(['da', 'it', 'es', 'pt']);
const frSpaces = (loc, s) => (NEWER.has(loc) ? newSpaces(s) : loc === 'fi' ? fiSpaces(s) : loc === 'fr' ? frSums(String(s)).replace(/ ([?!;:»])/g, '\u00a0$1').replace(/« /g, '«\u00a0').replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0').replace(/(qu['’]à) (?=\d)/g, '$1\u00a0').replace(/'/g, '\u2019') : s);
module.exports = { frSpaces, frSums };
