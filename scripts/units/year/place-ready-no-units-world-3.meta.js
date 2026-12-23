'use strict';
// Titles, addresses and descriptions of the two year plans and of the units whose words changed against the list (3. trinn, 2026-12-23, batch
// no-units-world-3). {L} lessons, {W} weeks, {units} and {weeks} of a plan: all counted. The unit about the Sami waits for a Sami reader (PLACE.txt).
module.exports = {
  UNITS: {
    'no3-nat-hosting': { metaDescription: 'Naturfag 3. trinn: {L} økter over {W} uker om allemannsretten, bær, sopp og fisk, naturområdet ved skolen, dyrenes tilpasninger og hvorfor geirfuglen døde ut.' },
    'no3-nat-blande': { metaDescription: 'Naturfag og mat og helse 3. trinn: {L} økter over {W} uker der elevene blander stoffer, følger poteten, lager mat, sorterer avfallet og sammenligner måltider.' },
    'no3-krle-fortellinger': { metaDescription: 'KRLE 3. trinn: {L} økter over {W} uker der elevene ordner og tolker fortellinger om Olav den hellige, den bortkomne sønnen, Muhammad og Siddhartha.' },
  },
  PLANS: [
    { id: 'plan-3-science', subject: 'science', slug: 'arsplan-naturfag-mat-og-helse-3-trinn', title: 'Årsplan i naturfag og mat og helse for 3. trinn: {weeks} uker',
      metaTitle: 'Årsplan naturfag 3. trinn (LK20), med mat og helse',
      metaDescription: 'Årsplan for 3. trinn i naturfag og mat og helse (LK20): {units} emner over {weeks} uker, fra høsting og friluftsliv i august til håving i tjernet i juni.' },
    { id: 'plan-3-social', subject: 'social', slug: 'arsplan-samfunnsfag-krle-3-trinn', title: 'Årsplan i samfunnsfag, KRLE og trafikk for 3. trinn: {weeks} uker',
      metaTitle: 'Årsplan samfunnsfag og KRLE 3. trinn (LK20), med trafikk',
      metaDescription: 'Årsplan for 3. trinn i samfunnsfag, KRLE og trafikk (LK20): {units} emner over {weeks} uker, fra fellesskap og fylkene til vikingtid, 17. mai og klassens miljøplan.' },
  ],
};
