/**
 * da-math-k1-tal.js: the Danish number names of G1-182 and G1-181 (batch da-math-k1, Daily Teaching System, 2026-12-28).
 * Spelling: Retskrivningsordbogen (Dansk Sprognævn): fyrre, halvtreds, tres, halvfjerds, firs, halvfems; a number under 100 is one word and the
 * ones come first: enogtyve, treoghalvtreds, seksogfirs. Why halvtreds is 50 (halvtredje sinde tyve, two and a half times twenty) stands on the teacher page only.
 *   ENERE   the ones as they stand in front of »og«      TIERE   the tens
 *   LIGNER  tens whose names sound or look alike: the wrong answers of a page come from here first
 */
'use strict';
const TAL = {
  da: {
    ENERE: ['', 'en', 'to', 'tre', 'fire', 'fem', 'seks', 'syv', 'otte', 'ni'],
    TIERE: { 10: 'ti', 20: 'tyve', 30: 'tredive', 40: 'fyrre', 50: 'halvtreds', 60: 'tres', 70: 'halvfjerds', 80: 'firs', 90: 'halvfems' },
    LIGNER: { 10: [20, 30], 20: [30, 10], 30: [20, 40], 40: [80, 30], 50: [60, 70], 60: [50, 30], 70: [90, 50], 80: [40, 90], 90: [70, 50] },
    og: 'og',
  },
};
/** the name of 10 … 99 */
const navn = (n, loc = 'da') => { const T = TAL[loc], t = Math.floor(n / 10) * 10, e = n % 10; if (n < 10 || n > 99 || (t === 10 && e)) throw new Error('da-math-k1-tal: ' + n); return e ? T.ENERE[e] + T.og + T.TIERE[t] : T.TIERE[t]; };
module.exports = { TAL, navn };
