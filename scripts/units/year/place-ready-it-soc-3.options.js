'use strict';
// Storia, geografia, educazione civica, classe terza (2027-01-01, UW4): 9 units, the whole year of 34 weeks, two or three hours a week. 20 November (rights of children) falls into the second or third week of the unit on rights, 25 March and 9 May stand round the unit on the State.
const D1 = { planDays: 1 }, D2 = { planDays: 2 };
const K = ['it3-soc-fonti', 'it3-soc-preistoria', 'it3-soc-diritti', 'it3-soc-civilta', 'it3-soc-carte', 'it3-soc-italia', 'it3-soc-stato', 'it3-soc-lavoro', 'it3-soc-patrimonio'];
const WORDS = {
  'it3-soc-fonti': { title: 'Come lavora chi studia la storia', metaTitle: 'Le fonti storiche in classe terza: schede e UDA', metaDescription: 'Le fonti storiche in classe terza: {L} lezioni in {W} settimane su archeologi e archivisti, tipi di fonte, chi l’ha fatta e perché, secoli e date avanti Cristo.',
    order: ['3:museum-and-archive', '3:primary-secondary', '3:who-made-a-source', '3:timeline-decades', '3:timeline-thousands-of-years'] },
  'it3-soc-preistoria': { title: 'La preistoria: dalla pietra ai metalli', metaTitle: 'Paleolitico e Neolitico in classe terza: schede, UDA', metaDescription: 'La preistoria in classe terza: {L} lezioni in {W} settimane su primi uomini, nomadi, grotte dipinte, primi contadini, Ötzi, incisioni della Valcamonica e nuraghi.',
    order: ['3:first-humans', '3:ice-melts-first-people-north', '3:bronze-age-rock-carvings', '3:first-farmers', '3:stone-age', '3:otzi-and-first-metals', '3:finnish-rock-paintings', '3:hunebedden'] },
  'it3-soc-diritti': { title: 'Diritti, rispetto e vita in rete', metaTitle: 'Diritti e bullismo in classe terza: schede e UDA', metaDescription: 'Diritti e rispetto in classe terza: {L} lezioni in {W} settimane su Convenzione, lavoro minorile di ieri, litigi, inclusione, bullismo e regole per la rete.',
    order: ['3:solve-a-conflict', '3:childrens-rights', '3:child-labour-law', '3:support-and-acceptance', '3:respond-to-bullying', '3:media-safety', '3:kind-words-online'] },
  'it3-soc-civilta': { title: 'La scrittura e le prime civiltà', metaTitle: 'Scrittura e prime civiltà in classe terza: schede', metaDescription: 'La scrittura e le prime civiltà in classe terza: {L} lezioni in {W} settimane su Sumeri, Egizi, alfabeto fenicio, Cretesi, Ebrei e invenzioni nel tempo.',
    order: ['3:why-people-write', '3:kinds-of-writing', '3:river-civilisations', '3:peoples-of-the-sea', '3:inventions', '3:history-in-media'] },
  'it3-soc-carte': { title: 'Carte, scala e bussola', metaTitle: 'Carte geografiche in classe terza: scala e legenda', metaDescription: 'Carte geografiche in classe terza: {L} lezioni in {W} settimane su tipi di carta, scala, reticolo, bussola e sole, orientamento in cortile e continenti.', weeks: 4,
    order: ['3:map-types', '3:map-scale', '3:grid-map', '3:compass-and-sun', '3:orienteering-schoolyard', '3:continents-oceans'] },
  'it3-soc-italia': { title: 'L’Italia: regioni, monti, mari, città', metaTitle: 'L’Italia in classe terza: regioni e paesaggi, schede', metaDescription: 'L’Italia in classe terza: {L} lezioni in {W} settimane su penisola e isole, monti, fiumi e laghi, venti regioni, città, dove si vive e patrimonio UNESCO.',
    order: ['3:italy-peninsula-and-islands', '3:landscape-types-of-sweden', '3:regional-traffic-routes', '3:twenty-regions-of-italy', '3:five-biggest-cities-of-france', '3:where-people-live', '3:work-landscapes', '3:landmarks-nature-and-technique'] },
  'it3-soc-stato': { title: 'Lo Stato, l’Europa, il mondo', metaTitle: 'Stato e Costituzione in classe terza: schede e UDA', metaDescription: 'Lo Stato in classe terza: {L} lezioni di educazione civica in {W} settimane su Comune, elezioni, Parlamento e Governo, tasse, Patria, Unione europea e ONU.',
    order: ['3:mayor-and-council', '3:ways-to-decide', '3:riksdag-government-king', '3:taxes-services', '3:symbols-homeland-community', '3:european-union-and-un', '3:neighbours-and-europe'] },
  'it3-soc-lavoro': { title: 'Il lavoro: ieri, oggi, in Italia', metaTitle: 'Il lavoro in classe terza: schede, educazione civica', metaDescription: 'Il lavoro in classe terza: {L} lezioni di educazione civica in {W} settimane su artigiano e fabbrica, mestieri per tutti, dal grano alla pasta e made in Italy.',
    order: ['3:craft-to-factory', '3:grain-to-bread', '3:jobs-for-everyone', '3:made-in-italy-research'] },
  'it3-soc-patrimonio': { title: 'Il nostro territorio: curarlo insieme', metaTitle: 'Patrimonio e ambiente in classe terza: schede', metaDescription: 'Il nostro territorio in classe terza: {L} lezioni in {W} settimane su monumenti e lapidi, feste e ricette, trasporti, problemi del Comune e progetto ambiente.',
    order: ['3:what-our-place-remembers', '3:research-customs-and-food', '3:compare-transport', '3:community-problem', '3:class-environment-plan'] },
};
module.exports = {
  lists: ['it-social-3'], grade: '3', only: K,
  UNITS: Object.fromEntries(K.map((id) => [id, { endDays: 1, ...WORDS[id] }])),
  OPT: {
    '3:museum-and-archive': D1, '3:primary-secondary': D1, '3:who-made-a-source': D2, '3:timeline-decades': D1, '3:timeline-thousands-of-years': D1,
    '3:first-humans': D2, '3:ice-melts-first-people-north': D1, '3:bronze-age-rock-carvings': D2, '3:first-farmers': D1, '3:stone-age': D2, '3:otzi-and-first-metals': D1, '3:finnish-rock-paintings': D1, '3:hunebedden': D1,
    '3:solve-a-conflict': D1, '3:childrens-rights': D1, '3:child-labour-law': D1, '3:support-and-acceptance': D2, '3:respond-to-bullying': D2, '3:media-safety': D1, '3:kind-words-online': D1,
    '3:why-people-write': { ...D1, types: ['G3-257'] }, '3:kinds-of-writing': { ...D2, types: ['G3-258'] }, '3:river-civilisations': { ...D2, types: ['G3-259'] }, '3:peoples-of-the-sea': { ...D2, types: ['G3-270'] }, '3:inventions': D1, '3:history-in-media': D1,
    '3:map-types': D1, '3:map-scale': D2, '3:grid-map': D1, '3:compass-and-sun': D2, '3:orienteering-schoolyard': D2, '3:continents-oceans': D1,
    '3:italy-peninsula-and-islands': { ...D2, types: ['G3-271'] }, '3:landscape-types-of-sweden': D1, '3:regional-traffic-routes': D1, '3:twenty-regions-of-italy': { ...D2, types: ['G3-272'] }, '3:five-biggest-cities-of-france': D1, '3:where-people-live': D1, '3:work-landscapes': D1, '3:landmarks-nature-and-technique': D2,
    '3:mayor-and-council': D1, '3:ways-to-decide': D2, '3:riksdag-government-king': D1, '3:taxes-services': D1, '3:symbols-homeland-community': { ...D1, types: ['G3-273'] }, '3:european-union-and-un': { ...D2, types: ['G2-423'] }, '3:neighbours-and-europe': D1,
    '3:craft-to-factory': D1, '3:grain-to-bread': D1, '3:jobs-for-everyone': D1, '3:made-in-italy-research': { ...D1, types: ['G2-424'] },
    '3:what-our-place-remembers': D1, '3:research-customs-and-food': D1, '3:compare-transport': D1, '3:community-problem': D2, '3:class-environment-plan': D1,
  },
  PLANS: [{
    id: 'plan-3-social', slug: 'programmazione-annuale-storia-geografia-classe-terza', grade: '3', subject: 'social',
    title: 'Storia, geografia, educazione civica, classe terza: programmazione annuale di {weeks} settimane',
    metaTitle: 'Programmazione annuale storia geografia classe terza',
    metaDescription: 'Programmazione annuale di storia, geografia ed educazione civica per la classe terza: {weeks} settimane, {units} unità con lezioni, schede e verifiche pronte.',
    units: K,
  }],
};
