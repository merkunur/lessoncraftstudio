'use strict';
// Titles, addresses and descriptions of the two year plans and of the units whose words changed against the list (2. trinn, 2026-12-23, batch
// no-units-world-2). {L} lessons, {W} weeks, {units} and {weeks} of a plan: all counted. When the Sami lessons are placed (PLACE.txt), the words
// about Sápmi and the eight seasons of the list come back in no2-sam-mange-folk and no2-nat-himmel-aar.
module.exports = {
  UNITS: {
    'no2-nat-himmel-aar': { title: 'Himmelen og året', metaTitle: 'Naturfag 2. trinn: Himmelen, året og værtegn | Opplegg',
      metaDescription: 'Naturfag 2. trinn: {L} økter over {W} uker om dag og natt, mørketid og midnattssol, månen, primstaven, temperatur og gamle værtegn som klassen prøver ut.' },
    'no2-sam-mange-folk': { slug: 'mange-folk-og-hele-verden-2-trinn', title: 'Mange folk og hele verden', metaTitle: 'Samfunnsfag 2. trinn: Mange folk og hele verden | Opplegg',
      metaDescription: 'Samfunnsfag 2. trinn: {L} økter over {W} uker om verdensdelene, barn på ulike steder i verden, varer på reise og de fem nasjonale minoritetene i Norge.' },
    'no2-sam-kart': { slug: 'kart-over-norge-og-norden-2-trinn', title: 'Kart over Norge og Norden', metaTitle: 'Samfunnsfag 2. trinn: Kart over Norge og Norden | Opplegg',
      metaDescription: 'Samfunnsfag 2. trinn: {L} økter over {W} uker der elevene bruker himmelretninger og tegnforklaring, bygger landskap som modell og finner landene i Norden.' },
    'no2-krle-bygg': { slug: 'hellige-steder-divali-og-lys-krle-2-trinn', title: 'Hellige steder, divali og lys i mørket', metaTitle: 'KRLE 2. trinn: Hellige steder, divali og lysfester',
      metaDescription: 'KRLE 2. trinn: {L} økter over {W} uker om kirke, synagoge, moské og tempel, fortellingen om Rama og Sita bak divali, og festene med lys i mørketida.' },
    'no2-krle-hoytider': { slug: 'kirka-monstre-pesach-og-paske-krle-2-trinn', title: 'Kirka, mønstre, pesach og påske', metaTitle: 'KRLE 2. trinn: Kirka, pesach og påske | Opplegg',
      metaDescription: 'KRLE 2. trinn: {L} økter over {W} uker om kirka på stedet, mønstre i moské og stavkirke, og fortellingene bak pesach og påske før ferien kommer.' },
  },
  PLANS: [
    { id: 'plan-2-science', subject: 'science', slug: 'arsplan-naturfag-mat-og-helse-2-trinn', title: 'Årsplan i naturfag og mat og helse for 2. trinn: {weeks} uker',
      metaTitle: 'Årsplan naturfag 2. trinn (LK20), med mat og helse',
      metaDescription: 'Årsplan for 2. trinn i naturfag og mat og helse (LK20): {units} emner over {weeks} uker, fra skogen og suppegryta om høsten til enga og fjæra om sommeren.' },
    { id: 'plan-2-social', subject: 'social', slug: 'arsplan-samfunnsfag-krle-2-trinn', title: 'Årsplan i samfunnsfag, KRLE og trafikk for 2. trinn: {weeks} uker',
      metaTitle: 'Årsplan samfunnsfag og KRLE 2. trinn (LK20), med trafikk',
      metaDescription: 'Årsplan for 2. trinn i samfunnsfag, KRLE og trafikk (LK20): {units} emner over {weeks} uker om rettigheter, brannvern, høytider, kart, før i tida og miljø.' },
  ],
};
