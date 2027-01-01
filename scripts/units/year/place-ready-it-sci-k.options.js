'use strict';
// La conoscenza del mondo e il corpo, 5 anni (2027-01-01, UW1): 8 units, the whole year of 34 weeks, two proposals a week. Every choice was made with the text of the pages in view. A proposal of two days is the thing in the hand first
// (a walk, a try-out) and the small group with the sheet after it.
// Left out on purpose, because they ask a child to read or copy words or would be a second sheet on one day: K-354, K-344, K-360, K-361, K-338, K-339, K-340, K-382, K-356, K-204, K-209, K-366, K-367. Some of them serve in the substitute lessons. The unit of spring has five weeks because beans and radishes need them.
const D1 = { planDays: 1 }, D2 = { planDays: 2 };
const K = ['itk-sci-autunno', 'itk-sci-corpo', 'itk-sci-salute', 'itk-sci-inverno', 'itk-sci-materiali', 'itk-sci-luce', 'itk-sci-primavera', 'itk-sci-animali'];
const WORDS = {
  'itk-sci-autunno': { title: 'Autunno: foglie, frutti e semi', metaTitle: 'Autunno, scuola dell’infanzia, 5 anni: UDA e schede', metaDescription: 'Autunno alla scuola dell’infanzia: {L} attività in {W} settimane con foglie e semi da ordinare, l’albero del cortile, la frutta di stagione e gli animali.' },
  'itk-sci-corpo': { title: 'Il mio corpo e i cinque sensi', metaTitle: 'I cinque sensi e il corpo: UDA infanzia, 5 anni', metaDescription: 'I cinque sensi e lo schema corporeo a 5 anni: {L} attività in {W} settimane con giochi, sagome e schede su viso, articolazioni, battito del cuore e crescita.' },
  'itk-sci-salute': { title: 'Mi curo di me: mani, denti, sonno e cibo', metaTitle: 'Igiene personale e alimentazione: infanzia, 5 anni', metaDescription: 'Igiene e alimentazione alla scuola dell’infanzia: {L} attività in {W} settimane su mani, denti, riposo, assaggi e starnuti, e su come dire che qualcosa fa male.' },
  'itk-sci-inverno': { title: 'Inverno: che tempo fa, acqua e ghiaccio', metaTitle: 'Inverno e tempo atmosferico: infanzia, 5 anni', metaDescription: 'Inverno alla scuola dell’infanzia: {L} attività in {W} settimane con il calendario del tempo che fa, i vestiti giusti, caldo e freddo e l’esperimento del ghiaccio.' },
  'itk-sci-materiali': { title: 'Provo, costruisco, scopro', metaTitle: 'Esperimenti per la scuola dell’infanzia, 5 anni', metaDescription: 'Esperimenti scientifici per bambini di 5 anni: {L} attività in {W} settimane con aria, acqua, zucchero e sabbia, calamite, scivoli e una girandola da costruire.' },
  'itk-sci-luce': { title: 'Luce, ombre, giorno e notte', metaTitle: 'Luce e ombra, giorno e notte: infanzia, 5 anni', metaDescription: 'Luce e ombra alla scuola dell’infanzia: {L} attività in {W} settimane con la torcia, l’ombra in cortile, il caldo del sole e le cose che si vedono in cielo.' },
  'itk-sci-primavera': { title: 'Primavera: orto, semi e piccoli animali', metaTitle: 'Primavera e orto a scuola: UDA infanzia, 5 anni', metaDescription: 'Primavera alla scuola dell’infanzia: {L} attività in {W} settimane con il diario del fagiolo, i ravanelli dell’orto, il bruco, le rondini e i cuccioli.' },
  'itk-sci-animali': { title: 'Animali e ambiente: li conosco, li rispetto', metaTitle: 'Animali e ambiente, infanzia 5 anni: UDA e schede', metaDescription: 'Animali ed educazione ambientale a 5 anni: {L} attività in {W} settimane su tane e cibo, cura, viventi e non viventi, raccolta differenziata e compost.' },
};
module.exports = {
  lists: ['it-science-k'], grade: 'K', only: K,
  UNITS: Object.fromEntries(K.map((id) => [id, { endDays: 1, ...WORDS[id] }])),
  OPT: {
    'K:autumn-finds-sort': D1, 'K:our-tree-through-the-year': D1, 'K:harvest-festival': D1, 'K:fruit-vegetable': D1, 'K:seasons': { ...D2, types: ['K-322', 'K-341'] }, 'K:animals-prepare-for-winter': D1,
    'K:human-body': { ...D1, types: ['K-362'] }, 'il-mio-viso-e-le-parti': { ...D1, types: ['K-363'] }, 'K:five-senses': D1, 'K:joints-where-i-bend': D1, 'K:what-my-body-does': D1, 'K:body-needs': D1, 'K:human-life-cycle': D1,
    'K:hygiene-habits': { ...D1, types: ['K-380'] }, 'K:tooth-brushing': D1, 'K:sleep-play': D1, 'K:healthy-food': D1, 'K:foods-that-help-me-grow': D1, 'K:germ-busters': D1, 'sto-bene-o-sto-male-lo': D1,
    'vestiti-dell-estate-e-dell-inverno': D1, 'K:weather-temperature': { ...D2, types: ['K-364', 'K-365'] }, 'caldo-o-freddo': { ...D1, types: ['K-211'] }, 'K:weather-ready': D1, 'K:snow-ice-melt': D2,
    'K:air-is-there': D1, 'K:what-dissolves': D2, 'K:keeps-water-out': D1, 'K:ramp-to-target': D2, 'K:magnets-push-and-pull': D1, 'K:push-pull': D1, 'K:what-things-are-for': D1, 'K:follow-a-build-sheet': D2,
    'K:day-night': D1, 'K:flashlight-shadows': D2, 'K:sun-warms': D1, 'K:sky-objects': D1,
    'K:seed-journal': D2, 'K:kita-garden': D2, 'K:plant-needs': D1, 'P:caterpillar-to-butterfly': D1, 'K:garden-minibeasts': D1, 'P:birds-that-leave': D1, 'K:animal-babies': D1,
    'K:animal-groups-homes': { ...D1, types: ['K-383'] }, 'K:animal-food': D1, 'K:caring-for-animals': D1, 'K:living-nonliving': D1, 'K:recycling': { ...D1, types: ['K-357'] }, 'P:peel-to-soil': D1, 'K:good-for-tomorrow': D1,
  },
  PLANS: [{
    id: 'plan-k-science', slug: 'programmazione-annuale-scienze-infanzia-5-anni', grade: 'K', subject: 'science',
    title: 'La conoscenza del mondo, 5 anni: programmazione annuale di {weeks} settimane',
    metaTitle: 'La conoscenza del mondo, 5 anni: programmazione annuale',
    metaDescription: 'La conoscenza del mondo a 5 anni: programmazione di {weeks} settimane con {units} unità, da autunno, corpo e salute agli esperimenti, all’orto e agli animali.',
    units: K,
  }],
};
