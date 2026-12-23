/** G3-161: Reading a Short Text in Nynorsk (Batch no-lit-3, Daily Teaching System, 2026-12-22; Norwegian 3. trinn, the lesson no3-nor-sprak-i-norge#3). types/_shared/no-lit-3-new.js */
'use strict';
const { makeType } = require('../_shared/no-lit-3-new.js');

module.exports = makeType({
  id: 'G3-161', slug: 'read-a-text-in-nynorsk', exerciseType: 'reading-comprehension',
  i18n: { en: { title: "Reading a Short Text in Nynorsk", instruction: "Read the text and find the right answer." }, no: { title: "Les ein tekst på nynorsk", instruction: "Les teksten, og finn rett svar." } },
  skillSentence: { no: { full: "Eleven leser en kort fortelling på nynorsk med ordliste og viser at han eller hun forstår innholdet ved å svare og fortelle.", short: "Forstå en fortelling på nynorsk." } },
});
