'use strict';
// Scienze e tecnologia, classe seconda (2027-01-01, UW3): 9 units, the whole year of 34 weeks, two or three hours a week. What is buried in October is dug up in December and in March; the two glasses of the
// evaporation diary stand from the last week of November to February; the growth is measured in November and again in May; the beans of the four pots are sown in the first lesson of spring.
const D1 = { planDays: 1 }, D2 = { planDays: 2 };
const K = ['it2-sci-autunno', 'it2-sci-corpo', 'it2-sci-acqua', 'it2-sci-aria-cielo', 'it2-sci-costruire', 'it2-sci-energia', 'it2-sci-piante', 'it2-sci-animali', 'it2-sci-estate'];
const WORDS = {
  'it2-sci-autunno': { title: 'Autunno: semi in viaggio, bosco e suolo', metaTitle: 'Autunno in classe seconda: scienze, UDA e schede', metaDescription: 'L’autunno in classe seconda: {L} lezioni di scienze in {W} settimane su semi che viaggiano, tracce nel bosco, foglie che si decompongono e tipi di suolo.',
    order: ['2:forest-species-hunt', '2:seeds-on-the-move', '2:animal-signs-in-the-forest', '2:what-rots', '2:three-soils-and-water'] },
  'it2-sci-corpo': { title: 'Dentro il corpo e come lo curo', metaTitle: 'Il corpo umano in classe seconda: schede e UDA', metaDescription: 'Il corpo umano in classe seconda: {L} lezioni in {W} settimane su organi, denti da latte, sensi, sonno, microbi e vaccini, alimentazione e crescita.',
    order: ['2:organs-in-my-body', '2:protect-five-senses', '2:milk-teeth-and-adult-teeth', '2:healthy-habits-why', '2:germs-and-vaccines', '2:nutrients-and-healthier-choices', '2:why-we-sleep', '2:measure-my-growth'] },
  'it2-sci-acqua': { title: 'Esperimenti con l’acqua', metaTitle: 'L’acqua in classe seconda: esperimenti e schede', metaDescription: 'L’acqua in classe seconda: {L} lezioni con esperimenti in {W} settimane su solidi e liquidi, fusione, evaporazione, soluzioni, filtri e galleggiamento.',
    order: ['2:water-is-liquid', '2:evaporation-diary', '2:ice-melt-fastest', '2:melt-freeze-back', '2:dissolving', '2:filter-water', '2:sink-float', '2:water-on-earth'] },
  'it2-sci-aria-cielo': { title: 'Aria, vento, giorno e notte', metaTitle: 'Aria, tempo e cielo in classe seconda: schede, UDA', metaDescription: 'Aria e cielo in classe seconda: {L} lezioni in {W} settimane con esperimenti su aria e vento, termometro, nuvole e proverbi, giorno e notte e fasi lunari.' },
  'it2-sci-costruire': { title: 'Materiali, attrezzi e costruzioni', metaTitle: 'Materiali e tecnologia in classe seconda: schede', metaDescription: 'Materiali e tecnologia in classe seconda: {L} lezioni in {W} settimane per descrivere i materiali, usare gli attrezzi, conoscere le leve e costruire.',
    order: ['2:describe-materials', '2:best-material', '2:tool-safety', '2:simple-machines', '2:stable-tower', '2:build-to-plan', '2:rolling-vehicles'] },
  'it2-sci-energia': { title: 'Energia, risorse e rifiuti', metaTitle: 'Energia e rifiuti in classe seconda: schede e UDA', metaDescription: 'Energia e rifiuti in classe seconda: {L} lezioni in {W} settimane su corrente e pile, acqua e luce da non sprecare, dal latte al formaggio, differenziata.' },
  'it2-sci-piante': { title: 'Piante e piccoli animali del prato', metaTitle: 'Le piante in classe seconda: esperimenti e schede', metaDescription: 'Le piante in classe seconda: {L} lezioni in {W} settimane su luce e acqua, parti della pianta e loro funzioni, impollinazione, erbe e insetti del prato.',
    order: ['2:plants-light-water', '2:plant-parts', '2:meadow-plants', '2:be-a-pollinator', '2:small-animals-in-the-grass', '1:feel-nature'] },
  'it2-sci-animali': { title: 'Animali: sensi, cibo, catene', metaTitle: 'Gli animali in classe seconda: schede e UDA', metaDescription: 'Gli animali in classe seconda: {L} lezioni in {W} settimane su metamorfosi, adattamento, sensi, becchi e denti, porcellini di terra e catena alimentare.',
    order: ['2:life-cycles', '2:habitats-adaptations', '2:body-parts-food-water-air', '2:animal-senses', '2:woodlouse-choice', '2:food-chains'] },
  'it2-sci-estate': { title: 'Prima dell’estate: sole, acqua, zecche', metaTitle: 'Estate sicura in classe seconda: schede e UDA', metaDescription: 'Estate sicura in classe seconda: {L} lezioni in {W} settimane su sole e caldo, bagno al mare e in piscina, zecche e punture, e su come si pensa prima di agire.' },
};
module.exports = {
  lists: ['it-science-2'], grade: '2', only: K,
  UNITS: Object.fromEntries(K.map((id) => [id, { endDays: 1, ...WORDS[id] }])),
  OPT: {
    '2:forest-species-hunt': D2, '2:seeds-on-the-move': D2, '2:animal-signs-in-the-forest': D2, '2:what-rots': D2, '2:three-soils-and-water': { ...D2, types: ['G2-283'] },
    '2:organs-in-my-body': D2, '2:protect-five-senses': D1, '2:milk-teeth-and-adult-teeth': D1, '2:healthy-habits-why': D1, '2:germs-and-vaccines': D2, '2:nutrients-and-healthier-choices': D1, '2:why-we-sleep': D1, '2:measure-my-growth': D2,
    '2:water-is-liquid': D1, '2:evaporation-diary': D2, '2:ice-melt-fastest': D1, '2:melt-freeze-back': D1, '2:dissolving': D1, '2:filter-water': D1, '2:sink-float': D1, '2:water-on-earth': D1,
    '2:air-takes-space': D1, '2:wind-is-moving-air': D2, '2:thermometer-celsius': D2, '2:weather-signs': D1, '2:clean-air': D1, '2:day-and-night': D1, '2:moon-phases': D1,
    '2:describe-materials': D1, '2:best-material': D1, '2:tool-safety': D1, '2:simple-machines': D1, '2:stable-tower': D1, '2:build-to-plan': D2, '2:rolling-vehicles': D2,
    '2:with-or-without-electricity': D1, '2:battery-or-socket': D1, '2:save-water-energy': D1, '2:from-milk-to-cheese': D1, '2:materials': D1, '2:avoid-waste': D2,
    '2:plants-light-water': D2, '2:plant-parts': D1, '2:meadow-plants': D2, '2:be-a-pollinator': D1, '2:small-animals-in-the-grass': D2, '1:feel-nature': D1,
    '2:life-cycles': D1, '2:habitats-adaptations': D2, '2:body-parts-food-water-air': D1, '2:animal-senses': D1, '2:woodlouse-choice': D1, '2:food-chains': D1,
    '2:sun-heat-cold': D1, '2:safe-near-water': D1, '2:signs-after-a-bite': D1, '2:stop-think-choose': D1,
  },
  PLANS: [{
    id: 'plan-2-science', slug: 'programmazione-annuale-scienze-classe-seconda', grade: '2', subject: 'science',
    title: 'Scienze e tecnologia, classe seconda: programmazione annuale di {weeks} settimane',
    metaTitle: 'Programmazione annuale di scienze, classe seconda',
    metaDescription: 'Programmazione annuale di scienze e tecnologia per la classe seconda: {weeks} settimane, {units} unità con lezioni, esperimenti, schede e verifiche pronte.',
    units: K,
  }],
};
