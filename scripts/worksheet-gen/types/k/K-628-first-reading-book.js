/** K-628 — a decodable mini-book (Daily Teaching System, Part 8.1): one sheet folded twice into a book of a cover and
 *  three pages. Every word is decodable at the book's set or a heart word taught by then (scripts/readers/gate.js);
 *  the pages carry no picture: the child reads the page and draws it. A unit = a book. */
'use strict';
const { makeReaderBook } = require('../_shared/reader-book.js');
module.exports = makeReaderBook({
  id: 'K-628', slug: 'first-reading-book', mode: 'first', gradeBand: 'K', ageRangeByLocale: { de: '6-8', sv: '6-8' },
  i18n: { sv: {title: '{U}', instruction: 'Vik den övre halvan bakåt och sedan den vänstra halvan bakåt, så blir det en liten bok. Läs varje sida. Rita sedan det som står där.', by: 'Ritad av', seoName: '{T}: ljudenlig småbok', stage: 'Småbok · Steg {N}: {L}', level: 'Nivå {N}'}, de: {title: '{U}', instruction: 'Falte die obere Hälfte nach hinten, dann die linke Hälfte nach hinten: So entsteht ein kleines Heft. Lies jede Seite. Male dann, was dort steht.', by: 'Gemalt von', seoName: '{T}: Leseheft', stage: 'Leseheft · Stufe {N}: {L}', level: 'Lesestufe {N}'}, en: { title: '{U}', instruction: 'Fold the top half back, then fold the left half back to make a little book. Read each page. Then draw what it says.', by: 'Pictures by', seoName: '{T}: A Decodable Mini-Book', stage: 'Decodable · Set {N}: {L}', level: 'Level {N}' } },
});
