'use strict';
// Storia, geografia ed educazione civica, classe seconda (2027-01-01, UW3): 8 units, the whole year of 34 weeks, two or three hours a week. The call to the 112 stands in the week of the European day of the 112 (11 February), the
// Cinque Giornate and the birth of Italy in the weeks of 17 and 18 March, the story of Tina Anselmi in the last lesson before 25 April, the Republic in the last one before 2 June.
const D1 = { planDays: 1 }, D2 = { planDays: 2 };
const EMB = 'stella-ruota-ulivo-quercia-l-emblema';
const K = ['it2-soc-classe', 'it2-soc-carte', 'it2-soc-tempo', 'it2-soc-una-volta', 'it2-soc-sicurezza', 'it2-soc-italia', 'it2-soc-lavoro', 'it2-soc-costituzione'];
const WORDS = {
  'it2-soc-classe': { title: 'La nostra classe: patti, voti, amicizia', metaTitle: 'Regole e amicizia in classe seconda: schede e UDA', metaDescription: 'Regole e amicizia in classe seconda: {L} lezioni di educazione civica in {W} settimane su patto di classe, voto a maggioranza, emozioni, scuse e aiuto.' },
  'it2-soc-carte': { title: 'Mappe, punti cardinali e paesaggi', metaTitle: 'Geografia in classe seconda: mappe e paesaggi', metaDescription: 'Geografia in classe seconda: {L} lezioni in {W} settimane su mappa mentale, legenda, punti cardinali, paesaggi d’Italia e il Po dalla sorgente alla foce.',
    order: ['2:my-mental-map', '2:map-key-route', '2:cardinal-directions', '2:natural-cultural-landscape', '2:landscapes-of-italy', '2:river-or-tributary', '2:places-change', '2:people-change-the-land'] },
  'it2-soc-tempo': { title: 'La linea del tempo e le fonti', metaTitle: 'Linea del tempo e fonti in classe seconda: schede', metaDescription: 'Linea del tempo e fonti storiche in classe seconda: {L} lezioni in {W} settimane su passato vicino e lontano, ricordi, foto antiche, racconti e scavi.',
    order: ['2:past-present-future', '2:make-a-timeline', '2:my-school-memory-book', '2:old-photo-questions', '2:two-accounts', '2:dig-layer-by-layer', '2:local-church-long-ago'] },
  'it2-soc-una-volta': { title: 'Una volta e oggi: casa, scuola, denaro', metaTitle: 'Ieri e oggi in classe seconda: storia, schede e UDA', metaDescription: 'Ieri e oggi in classe seconda: {L} lezioni di storia in {W} settimane su telefoni e treni, casa degli anni Sessanta, scuola per tutti, castelli e denaro.' },
  'it2-soc-sicurezza': { title: 'Sicuri in strada, a casa, a scuola', metaTitle: 'Sicurezza in classe seconda: strada, fuoco, terremoto', metaDescription: 'Sicurezza in classe seconda: {L} lezioni in {W} settimane su segnali stradali, autobus, bici, chiamata al 112, prova di evacuazione, fuoco e terremoto.',
    order: ['2:road-signs', '2:safe-by-bus', '2:fire-useful-dangerous', '2:fire-protection-school', '2:emergency-call', '2:disaster-ready', '2:cycling-first-rules'] },
  'it2-soc-italia': { title: 'Come è nata l’Italia: storie di coraggio', metaTitle: 'Come è nata l’Italia: storia in classe seconda', metaDescription: 'Come è nata l’Italia in classe seconda: {L} lezioni in {W} settimane su Risorgimento, 17 marzo 1861, inno, emblema, 25 aprile e grandi del passato.',
    order: ['2:figures-of-history', '2:five-days-of-milan-1848', '2:birth-of-italy-1861', '2:anthem-of-italy', EMB, '2:tina-anselmi-25-april'] },
  'it2-soc-lavoro': { title: 'Il Comune, i servizi e il lavoro', metaTitle: 'Il Comune e il lavoro in classe seconda: schede', metaDescription: 'Il Comune e il lavoro in classe seconda: {L} lezioni di educazione civica in {W} settimane su sindaco, servizi, regole e leggi, chi produce e pubblicità.' },
  'it2-soc-costituzione': { title: 'Costituzione, rispetto e rete', metaTitle: 'La Costituzione in classe seconda: schede e UDA', metaDescription: 'La Costituzione in classe seconda: {L} lezioni in {W} settimane su articoli spiegati ai bambini, 2 giugno, messaggi, dati personali e adulti di fiducia.',
    order: ['2:equal-worth', '2:constitution-for-children', '2:choose-the-medium', '2:online-safety-requests', '2:strangers-and-unsafe-situations', '2:my-two-trusted-adults', '2:republic-day-2-june'] },
};
module.exports = {
  lists: ['it-social-2'], grade: '2', only: K,
  UNITS: Object.fromEntries(K.map((id) => [id, { endDays: 1, ...WORDS[id] }])),
  OPT: {
    '2:class-agreement': D2, '2:majority-decides-vote': D2, '2:reading-feelings-clues': D1, '2:in-your-shoes': D1, '2:good-friends-fix-a-friendship': D2, '2:reporting-or-tattling': D1,
    '2:my-mental-map': D2, '2:map-key-route': D2, '2:cardinal-directions': D2, '2:natural-cultural-landscape': D1, '2:landscapes-of-italy': { ...D2, types: ['G2-284'] }, '2:river-or-tributary': D2, '2:places-change': D1, '2:people-change-the-land': D2,
    '2:past-present-future': D1, '2:make-a-timeline': D2, '2:my-school-memory-book': D2, '2:old-photo-questions': D1, '2:two-accounts': D1, '2:dig-layer-by-layer': D1, '2:local-church-long-ago': D1,
    '2:technology-then-now': D1, '2:home-in-the-1960s': D2, '2:school-hundred-years-ago': D1, '2:famous-buildings': D1, '2:money-then-now': D2,
    '2:road-signs': D2, '2:safe-by-bus': D1, '2:fire-useful-dangerous': D1, '2:fire-protection-school': D2, '2:emergency-call': D2, '2:disaster-ready': D2, '2:cycling-first-rules': D2,
    '2:figures-of-history': D2, '2:five-days-of-milan-1848': { ...D2, types: ['G2-418'] }, '2:birth-of-italy-1861': { ...D2, types: ['G2-288'] }, '2:anthem-of-italy': { ...D2, types: ['G2-301'] }, [EMB]: D1, '2:tina-anselmi-25-april': { ...D2, types: ['G2-419'] },
    '2:mayor-governor-president': D1, '2:government-services': D1, '2:who-does-what-in-town': D2, '2:community-laws': D1, '2:producers-consumers': D1, '2:ad-detective': D1,
    '2:equal-worth': D1, '2:constitution-for-children': { ...D2, types: ['G2-420'] }, '2:choose-the-medium': { ...D2, types: ['G2-422'] }, '2:online-safety-requests': D1, '2:strangers-and-unsafe-situations': D1, '2:my-two-trusted-adults': D1, '2:republic-day-2-june': { ...D1, types: ['G2-421'] },
  },
  PLANS: [{
    id: 'plan-2-social', slug: 'programmazione-annuale-storia-geografia-educazione-civica-classe-seconda', grade: '2', subject: 'social',
    title: 'Storia, geografia ed educazione civica, classe seconda: programmazione annuale di {weeks} settimane',
    metaTitle: 'Programmazione di storia e geografia, classe seconda',
    metaDescription: 'Programmazione annuale di storia, geografia ed educazione civica in classe seconda: {weeks} settimane, {units} unità con lezioni, schede e verifiche pronte.',
    units: K,
  }],
};
