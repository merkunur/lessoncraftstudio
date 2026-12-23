/**
 * arrow-font.js: the arrow → of a check in a typeface of the site (2026-12-23).
 *
 * The page shell brings Baloo 2 and Nunito along as the latin subsets, and these leave U+2192 out: the browser printed the arrow of
 * Times or Arial (142 PDFs of 37 checks). Nunito draws no arrow at all, Baloo 2 does, in every weight: this is that one glyph
 * (Google Fonts, SIL Open Font License, variable weight), used for both families. A face per weight of the shell's fonts.css, because
 * a browser joins two faces of a family only when their weights are the same. Only a page that prints an arrow carries it.
 */
'use strict';
const GLYPH = 'data:font/woff2;base64,d09GMgABAAAAAARAABMAAAAACFwAAAPaAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGx4cND9IVkFSPAZgP1NUQVRmJyIAPC9WEQgKgSSBHAsIADCBHgE2AiQDDAQgBYYKByAMBxsAB8gEnv/e7f19JnPdA00V6kDdlLrJ3139MnmaquXvD6f9xvmY3sNEUtpjggfSeSBji2Z5PikrjFpi19CD2KFaQg0CRGIOl0j1mvWbE44m0DvOQfRDFmCFxlx39x4jA2Qypgujf5fhAwWSvnIbZJE5mXWBYCDqvSKNnNEY/8U9uJCVtTKVMVurBbKIEGxSc1RroF4wJx0JiCcetm1i8qTKWOMeD9So17wml7ByLtElf3+CBp2poi1kaci2e6otOSyiI1GEhy5PjqABEzWqV+/h8W2MJJN8BKgYr3YlIotAnUtNRJR8uikMZUKc1r9pIYZViBB6iUu0Np54LNynfPi2pdEGivhRyJNzRXAiarwo1C6oVAjyUkAh59njwR6FnvXxZCRfvyJSO2YRfyeImDcwijwyJVSU7BNbw8RAQT46w0WnKSgREiLXS+TA7zjEsUATX4XwIgsMVWWiNWt0X17itTtqzh4JCe6Nipm7Gz15V2TXmJDoXi2De6Pmbk9psXw1k1clN9+xR4Jr0ypFr1gjwZ1RG03HTDDfmrVdb+l/XP5qbnHzpm75egm1k6Pa3R7brkaT6JipI9eNzFMjOnrruogLeTpHJsTFplohc5WpD7nrMsmkcmUmlyoqeM7JyV9t27a/iado2bJlyxb1+D9/9uMJBo2oJPvzVOOznRQVNCpXvnRpqhxVvYIc1+/ff/zxR3RqgcI+n8+b68vj7Ozsx8+uf/lo2/bvSFxBlzd3sXr16lUva6ZH6i9v/r1w7cGz/52Q58///mGkeb1TlZ04WizX4oMvOsWV/xxuGH+z/+HmVU9Pax9t6nTsj+dPgfCDxo+cVav0CGtrR7j5x/OtbvjBMhav1xtqOt24BeoEnh+5Bh+J4TD3kSk02ZP4tz7pdMTItUZm3ECIldFIEfqCQUBKg8YtmRBCpgChmLxkxVKcQ3JpwqptOCX+SkQRzSoEg3hmgSacyRBCIgO7fbNJGJk0h3DclIQIUrH0kdTxX6tKF/oziEEEKEwNRjOcoXShKoPoT/dfQ3xYTDN6MIA+c9QAdZ89ggG+hae+9j0WslZc2Ide9Gb4Lnc4gylL0WFsGN0YyrmDGc4wiiy+qQ/9KcIghtKLojSiJvW1oKayXsPa/nRhKC3pgXwbLt4+EAs/RSiFD99cZo04WV2SVy9HDerRnJqUi6TPQx/PhdUYxGDGpEOYRv6Hd/vwUwaL5vSmB5aadY0ZyiD60oNuYkcVRuQOP+WZYVh4c0o1bOToRZ+fthF0nX+2G4MYQFFq0I/mjGEwPSgKqvy9gwNnXe/Vf51/Spzph/R8AAA=';
const FACES = { 'Baloo 2': [500, 600, 700], Nunito: [400, 600, 700, 800] };
const CSS = '<style>' + Object.entries(FACES).flatMap(([family, weights]) => weights.map((w) =>
  `@font-face{font-family:'${family}';font-style:normal;font-weight:${w};font-display:block;src:url('${GLYPH}') format('woff2');unicode-range:U+2192;}`)).join('') + '</style>';

/** the style block for a page whose html is given: empty when it prints no arrow */
const arrowFont = (html) => (/\u2192|&rarr;|&#8594;|&#x2192;/i.test(html) ? CSS : '');
module.exports = { arrowFont };
