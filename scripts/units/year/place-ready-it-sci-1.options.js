'use strict';
// Scienze e tecnologia, classe prima (2027-01-01, UW2): 9 units, the whole year of 34 weeks, two or three hours a week. The corner outside is chosen in September and the swallows are looked for while they are still here;
// the shortest day stands in the last week before Christmas; the beans are sown in the first lesson of spring and drawn in the last one.
const D1 = { planDays: 1 }, D2 = { planDays: 2 };
const K = ['it1-sci-autunno', 'it1-sci-corpo', 'it1-sci-materiali', 'it1-sci-inverno', 'it1-sci-luce-suono', 'it1-sci-animali', 'it1-sci-primavera', 'it1-sci-salute', 'it1-sci-ambiente'];
const WORDS = {
  'it1-sci-autunno': { title: 'Autunno: alberi, foglie e tracce', metaTitle: 'L’autunno in classe prima: scienze, UDA e schede', metaDescription: 'L’autunno in classe prima: {L} lezioni di scienze in {W} settimane su alberi, foglie e frutti, funghi, tracce di animali, rondini che partono e schede.',
    order: ['1:same-spot-four-seasons', '1:migrating-birds', '1:tree-parts', '1:tree-leaves-fruits', '1:mushrooms-look-never-taste', '1:animal-tracks'] },
  'it1-sci-corpo': { title: 'Il corpo e i cinque sensi', metaTitle: 'I cinque sensi in classe prima: schede e UDA', metaDescription: 'I cinque sensi e il corpo in classe prima: {L} lezioni in {W} settimane con prove, schede e giochi per dare un nome alle parti del corpo e ai suoi segnali.' },
  'it1-sci-materiali': { title: 'Oggetti e materiali: provo e scopro', metaTitle: 'I materiali in classe prima: esperimenti e schede', metaDescription: 'I materiali in classe prima: {L} lezioni in {W} settimane per ordinare oggetti, provare che cosa galleggia o affonda, costruire una zattera e riparare.',
    order: ['1:i-wonder-i-find-out', '1:sort-by-property', '1:materials-recycling', '1:sink-float', '1:design-a-raft', '1:hinge-lock-zipper', '1:raw-material-to-object', '1:repair-school-things'] },
  'it1-sci-inverno': { title: 'Il tempo che fa e l’inverno', metaTitle: 'Il tempo atmosferico in classe prima: schede e UDA', metaDescription: 'Il tempo atmosferico in classe prima: {L} lezioni in {W} settimane su simboli del tempo, termometro, ore di luce, stagioni e uccelli alla mangiatoia.',
    order: ['1:daylight-hours', '1:weather', '1:temperature-log', '1:winter-birds', '1:weather-through-the-seasons'] },
  'it1-sci-luce-suono': { title: 'Luce, ombre e suoni', metaTitle: 'Luce e ombra in classe prima: esperimenti e schede', metaDescription: 'Luce, ombra e suono in classe prima: {L} lezioni con esperimenti in {W} settimane, dalla scatola buia all’ombra in cortile e al telefono con i bicchieri.' },
  'it1-sci-animali': { title: 'Viventi e animali: come vivono', metaTitle: 'Esseri viventi e non viventi, classe prima: schede', metaDescription: 'Esseri viventi e non viventi in classe prima: {L} lezioni in {W} settimane su classi di animali, ambienti, cibo, piccoli, cane e gatto, lumache nel terrario.' },
  'it1-sci-primavera': { title: 'Primavera: semi, piante e cicli di vita', metaTitle: 'Le parti della pianta in classe prima: UDA e schede', metaDescription: 'Le parti della pianta in classe prima: {L} lezioni in {W} settimane con la semina del fagiolo, i fiori di primavera, i cicli di vita e il disegno dal vero.',
    order: ['1:sow-and-plant', '1:plant-parts', '1:spring-flowers', '1:life-cycles', 'che-cosa-viene-dopo-gallina-farfalla', '1:draw-what-you-observe'] },
  'it1-sci-salute': { title: 'Sto bene: denti, cibo, riposo, medicine', metaTitle: 'Igiene e alimentazione in classe prima: schede', metaDescription: 'Igiene personale e alimentazione in classe prima: {L} lezioni in {W} settimane su denti, germi, gruppi di alimenti, merenda, medicine, allergie e riposo.' },
  'it1-sci-ambiente': { title: 'Terra, acqua, sassi: li uso e li proteggo', metaTitle: 'Suolo, sassi e acqua in classe prima: schede e UDA', metaDescription: 'Suolo, sassi e acqua in classe prima: {L} lezioni in {W} settimane per osservare la terra con la lente, seguire l’acqua al mare e scoprire da dove viene il cibo.' },
};
module.exports = {
  lists: ['it-science-1'], grade: '1', only: K,
  UNITS: Object.fromEntries(K.map((id) => [id, { endDays: 1, ...WORDS[id] }])),
  OPT: {
    '1:same-spot-four-seasons': D2, '1:migrating-birds': D1, '1:tree-parts': D1, '1:tree-leaves-fruits': D2, '1:mushrooms-look-never-taste': D1, '1:animal-tracks': D2,
    '1:body-parts': D2, '1:five-senses': D1, 'gli-organi-di-senso-occhi-orecchie': D1, 'prove-con-i-sensi-annuso-tocco': D2, '1:joints-and-bones': D1, '1:signals-of-my-body': { ...D2, types: ['G1-189'] },
    '1:i-wonder-i-find-out': D1, '1:sort-by-property': D1, '1:materials-recycling': D1, '1:sink-float': D2, '1:design-a-raft': D2, '1:hinge-lock-zipper': D1, '1:raw-material-to-object': D2, '1:repair-school-things': { ...D2, types: ['G1-190'] },
    '1:daylight-hours': D1, '1:weather': D2, '1:temperature-log': D2, '1:winter-birds': D2, '1:weather-through-the-seasons': D2,
    '1:see-with-light': D1, '1:light-through-materials': D1, '1:shadows-near-far': D1, '1:shadow-through-day': D2, '1:sun-earth-moon': D1, '1:vibrations-make-sound': D1, '1:cup-telephone': D2,
    '1:living-nonliving-or-made-by-living': D1, '1:animal-classes-coverings': D1, '1:habitats-needs': D1, 'che-cosa-mangiano-e-di-che': D1, '1:animal-parents': D1, '1:pet-care': D1, '1:dog-cat-body-language': D1, '1:terrarium-living-nonliving': D2,
    '1:sow-and-plant': D2, '1:plant-parts': D1, '1:spring-flowers': D2, '1:life-cycles': D2, 'che-cosa-viene-dopo-gallina-farfalla': D1, '1:draw-what-you-observe': D1,
    '1:healthy-habits': D1, 'stop-ai-germi-la-mia-settimana': D1, '1:food-groups': D1, '1:healthy-lunchbox': D1, '1:medicine-safety': D1, '1:common-food-allergies': D1, '1:daily-rhythm': D1,
    '1:soil-detectives': D1, '1:rocks-soil-water-uses': D1, '1:puddle-to-ocean': D1, '1:animal-products': D1,
  },
  PLANS: [{
    id: 'plan-1-science', slug: 'programmazione-annuale-scienze-classe-prima', grade: '1', subject: 'science',
    title: 'Scienze e tecnologia, classe prima: programmazione annuale di {weeks} settimane',
    metaTitle: 'Programmazione annuale di scienze, classe prima',
    metaDescription: 'Programmazione annuale di scienze e tecnologia per la classe prima: {weeks} settimane, {units} unità con lezioni, esperimenti, schede e verifiche pronte.',
    units: K,
  }],
};
