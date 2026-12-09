/** K-630 — a picture reader to color (Daily Teaching System, Part 8.1): the book of K-629 with the line-art drawings of
 *  the same pictures. A book whose pictures have no line-art drawing is not offered in this version. A unit = a book. */
'use strict';
const { makeReaderBook } = require('../_shared/reader-book.js');
module.exports = makeReaderBook({
  id: 'K-630', slug: 'theme-reader-to-color', mode: 'theme', bw: true, gradeBand: 'K', ageRangeByLocale: { de: '6-8', sv: '6-8' },
  i18n: { sv: {title: '{U}', instruction: 'Vik den övre halvan bakåt och sedan den vänstra halvan bakåt, så blir det en liten bok. Benämn bilderna tillsammans först. Läs sedan varje sida och färglägg bilderna.', seoName: '{T}: småbok med bilder att färglägga', stage: 'Småbok · Steg {N}: {L}', level: 'Nivå {N}'}, de: {title: '{U}', instruction: 'Falte die obere Hälfte nach hinten, dann die linke Hälfte nach hinten: So entsteht ein kleines Heft. Benennt zuerst zusammen die Bilder. Lies dann jede Seite und male die Bilder aus.', seoName: '{T}: Leseheft zum Ausmalen', stage: 'Leseheft · Stufe {N}: {L}', level: 'Lesestufe {N}'}, en: { title: '{U}', instruction: 'Fold the top half back, then fold the left half back to make a little book. Name the pictures, read each page, and color.', seoName: '{T}: A Picture Mini-Book to Color', stage: 'Decodable · Set {N}: {L}', level: 'Level {N}' } },
});
