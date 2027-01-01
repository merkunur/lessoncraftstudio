'use strict';
// Il sé e l'altro, 5 anni (2027-01-01, UW1): 9 units with the events of educazione civica, the whole year of 34 weeks, two proposals a week. The Befana is told in the first days after the Christmas holidays, so it stands before the other feasts;
// feelings have five weeks; the farewell has three, for the visit to the scuola primaria.
const D1 = { planDays: 1 }, D2 = { planDays: 2 };
const K = ['itk-soc-accoglienza', 'itk-soc-famiglia', 'itk-soc-emozioni', 'itk-soc-tempo', 'itk-soc-sicurezza', 'itk-soc-paese', 'itk-soc-insieme', 'itk-soc-mondo', 'itk-soc-saluto'];
const WORDS = {
  'itk-soc-accoglienza': { title: 'La nostra sezione: regole, luoghi, amici', metaTitle: 'Le regole della sezione: UDA scuola infanzia, 5 anni', metaDescription: 'Le regole della sezione a 5 anni: {L} attività in {W} settimane per fare patti con i disegni, girare la scuola, conoscere chi ci lavora e trovare un amico.' },
  'itk-soc-famiglia': { title: 'La mia famiglia e la mia storia', metaTitle: 'La famiglia, scuola dell’infanzia: UDA 5 anni', metaDescription: 'La famiglia alla scuola dell’infanzia: {L} attività in {W} settimane con pupazzi e disegni, tante famiglie diverse, le abitudini di casa e gli oggetti dei nonni.' },
  'itk-soc-emozioni': { title: 'Come mi sento, come ti senti', metaTitle: 'Educazione alle emozioni, infanzia 5 anni: UDA', metaDescription: 'Educazione alle emozioni alla scuola dell’infanzia: {L} attività in {W} settimane per dare un nome a ciò che sento, ritrovare la calma, fare pace e riprovare.' },
  'itk-soc-tempo': { title: 'Il tempo che passa: mesi, compleanni, feste', metaTitle: 'Giorni della settimana e mesi: infanzia, 5 anni', metaDescription: 'I giorni della settimana e i mesi a 5 anni: {L} attività in {W} settimane con ieri e domani, il treno dei compleanni, la Befana, le feste e i dinosauri.',
    order: ['K:yesterday-today-tomorrow', 'K:say-the-date', 'K:months-and-birthdays', 'la-befana-un-racconto-dell-epifania', 'K:festivals-of-the-world', 'K:very-long-ago'] },
  'itk-soc-sicurezza': { title: 'Al sicuro: strada, casa e chi mi aiuta', metaTitle: 'Educazione stradale, infanzia 5 anni: UDA e schede', metaDescription: 'Educazione stradale e sicurezza a 5 anni: {L} attività in {W} settimane con semaforo e strisce, casco e seggiolino, pericoli in casa, il 112 e adulti di fiducia.' },
  'itk-soc-paese': { title: 'Il mio paese, i mestieri, l’Italia', metaTitle: 'I mestieri e il mio paese: UDA infanzia, 5 anni', metaDescription: 'I mestieri e il paese alla scuola dell’infanzia: {L} attività in {W} settimane con la mappa del quartiere, un’uscita vicina, mare e monti e lo stivale d’Italia.' },
  'itk-soc-insieme': { title: 'Insieme: decidiamo, aiutiamo, scambiamo', metaTitle: 'Educazione civica, infanzia 5 anni: UDA e schede', metaDescription: 'Educazione civica alla scuola dell’infanzia: {L} attività in {W} settimane su voto, diritti dei bambini, aiuto, giustizia, il gioco del mercato e il baratto.' },
  'itk-soc-mondo': { title: 'Suoni, saluti e schermi', metaTitle: 'Strumenti musicali e suoni: UDA infanzia, 5 anni', metaDescription: 'Musica e schermi alla scuola dell’infanzia: {L} attività in {W} settimane con strumenti costruiti, una storia di suoni, canti del mondo e regole del tablet.' },
  'itk-soc-saluto': { title: 'Sono grande: verso la scuola primaria', metaTitle: 'Continuità infanzia-primaria: attività per i 5 anni', metaDescription: 'Continuità tra infanzia e primaria: {L} attività in {W} settimane per dire che cosa so fare, visitare la scuola nuova, porre domande grandi e salutare gli amici.' },
};
module.exports = {
  lists: ['it-social-k'], grade: 'K', only: K,
  UNITS: Object.fromEntries(K.map((id) => [id, { endDays: 1, ...WORDS[id] }])),
  OPT: {
    'K:kita-group-rules': D1, 'K:places-on-the-school-map': D2, 'K:school-helpers': D1, 'K:put-materials-back': D1, 'K:me-and-a-friend': { ...D1, types: ['K-887'] }, 'K:making-a-new-friend': D1,
    'K:family': { ...D1, types: ['K-370'] }, 'K:many-kinds-of-families': D1, 'K:family-traditions': D1, 'K:long-ago-today': D2,
    'K:feelings': { ...D2, types: ['K-331', 'K-334'] }, 'come-mi-sento-oggi': { ...D1, types: ['K-335'], tool: 'feelings-check-in' }, 'K:calm-down': D1, 'K:kind-words': D1, 'K:solve-a-toy-problem': D1, 'K:by-accident-or-on-purpose': D1, 'K:space-bubble': D1, 'K:keep-trying': D1,
    'K:yesterday-today-tomorrow': D1, 'K:say-the-date': D1, 'K:months-and-birthdays': D2, 'K:festivals-of-the-world': D1, 'K:very-long-ago': D1, 'la-befana-un-racconto-dell-epifania': D1,
    'K:road-safety': { ...D1, types: ['K-369'] }, 'K:school-way-practice': D1, 'K:safety-gear': D1, 'K:keep-away-from-harmful-things': D1, 'K:emergency-112': D1, 'K:trusted-adults': D1, 'K:my-home-address': D1,
    'K:neighborhood-map': D2, 'K:visit-nearby': D2, 'K:community-helpers': D1, 'K:what-is-this-place-like': D1, 'K:our-country-on-the-map': D1,
    'K:children-conference': D1, 'K:rights-of-every-child': { ...D1, types: ['K-751'] }, 'K:helping-others': D1, 'K:fair-for-everyone': D1, 'K:wants-needs': D1, 'K:pretend-bakery': D1, 'ti-do-mi-dai-il-baratto': D1,
    'K:build-instruments': D1, 'K:sound-story': D1, 'K:songs-from-around-the-world': D1, 'K:digital-tools-safely': D1, 'K:screen-feels-bad-get-help': D1,
    'K:i-can': D1, 'K:big-questions': D1, 'K:looking-forward-to-school': D2, 'K:goodbye-kindergarten': D1,
  },
  PLANS: [{
    id: 'plan-k-social', slug: 'programmazione-annuale-il-se-e-l-altro-infanzia-5-anni', grade: 'K', subject: 'social',
    title: 'Il sé e l’altro, 5 anni: programmazione annuale di {weeks} settimane',
    metaTitle: 'Il sé e l’altro, 5 anni: programmazione annuale',
    metaDescription: 'Il sé e l’altro ed educazione civica a 5 anni: programmazione di {weeks} settimane con {units} unità, dalle regole della sezione alle emozioni e alla sicurezza.',
    units: K,
  }],
};
