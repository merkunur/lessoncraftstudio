/** G1-803 — I Borrow a Library Book (Norwegian) (Batch no-lit-1, Daily Teaching System, 2026-12-22; Norwegian 1. trinn, the lesson no1-nor-hoytlesing#4). types/_shared/no-lit-1-new.js */
'use strict';
const { makeType } = require('../_shared/no-lit-1-new.js');

module.exports = makeType({
  id: 'G1-803', slug: 'borrow-a-library-book-norwegian', mode: 'bibliotek', exerciseType: 'read-and-do',
  i18n: { en: { title: "I Borrow a Library Book (Norwegian)", instruction: "Number the pictures of a library visit and draw the book you borrowed." }, no: { title: "Jeg låner en bok på biblioteket", instruction: "Sett bildene i rekkefølge, og tegn boka di." } },
  skillSentence: { no: { full: "Eleven setter et bibliotekbesøk i rekkefølge, fra å velge en bok til å levere den tilbake, og tegner og skriver om boka.", short: "Låne, lese og levere en bok." } },
});
