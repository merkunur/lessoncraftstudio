/** K-629 — a picture reader (about a guided reading level, A onward: the LEVELS of the language gate; Daily Teaching System, Part 8.1): one sheet folded
 *  twice into a book of a cover and three pages, each page a library picture and its sentence. The adult names the
 *  pictures with the child before reading (scripts/readers/gate.js). A unit = a book. */
'use strict';
const { makeReaderBook } = require('../_shared/reader-book.js');
module.exports = makeReaderBook({
  id: 'K-629', slug: 'theme-reader', mode: 'theme', gradeBand: 'K', ageRangeByLocale: { de: '6-8', sv: '6-8' },
  i18n: { sv: {title: '{U}', instruction: 'Vik den övre halvan bakåt och sedan den vänstra halvan bakåt, så blir det en liten bok. Benämn bilderna tillsammans först. Läs sedan och peka under varje ord.', seoName: '{T}: småbok med bilder', stage: 'Småbok · Steg {N}: {L}', level: 'Nivå {N}'}, de: {title: '{U}', instruction: 'Falte die obere Hälfte nach hinten, dann die linke Hälfte nach hinten: So entsteht ein kleines Heft. Benennt zuerst zusammen die Bilder. Lies dann und zeige mit dem Finger unter jedes Wort.', seoName: '{T}: Bilderleseheft', stage: 'Leseheft · Stufe {N}: {L}', level: 'Lesestufe {N}'}, en: { title: '{U}', instruction: 'Fold the top half back, then fold the left half back to make a little book. Name the pictures. Then point under each word as you read.', seoName: '{T}: A Picture Mini-Book', stage: 'Decodable · Set {N}: {L}', level: 'Level {N}' } },
});
