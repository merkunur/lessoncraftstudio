'use strict';
// Storia, geografia ed educazione civica, classe prima (2027-01-01, UW2): 10 units, the whole year of 34 weeks. The feasts stand in December and January, so that Santa Lucia and Christmas come before the holidays, the New Year on the first
// day back, and the masks are ready when Carnival begins; the road stands in November, when it gets dark early.
const D1 = { planDays: 1 }, D2 = { planDays: 2 };
const K = ['it1-soc-scuola', 'it1-soc-tempo', 'it1-soc-strada', 'it1-soc-feste', 'it1-soc-famiglia', 'it1-soc-paese', 'it1-soc-racconti', 'it1-soc-italia', 'it1-soc-insieme', 'it1-soc-lavoro'];
const WORDS = {
  'it1-soc-scuola': { title: 'La nostra scuola: luoghi, regole, incarichi', metaTitle: 'Le regole della classe prima: accoglienza e schede', metaDescription: 'Le regole della classe prima: {L} lezioni in {W} settimane su spazi della scuola, regole di ogni luogo, destra e sinistra, incarichi, diritti e assemblea.' },
  'it1-soc-tempo': { title: 'Prima, dopo, intanto: il tempo che passa', metaTitle: 'Prima, adesso, dopo, infine: storia in classe prima', metaDescription: 'Prima, adesso, dopo, infine in classe prima: {L} lezioni di storia in {W} settimane su successione, durata, contemporaneità, calendario, cause ed effetti.' },
  'it1-soc-strada': { title: 'Sulla strada: segnali, luci, percorso', metaTitle: 'Educazione stradale in classe prima: schede e UDA', metaDescription: 'Educazione stradale in classe prima: {L} lezioni in {W} settimane sul percorso da casa a scuola, i segnali, farsi vedere al buio e che cosa fare se c’è fumo.' },
  'it1-soc-feste': { title: 'Le feste dell’anno', metaTitle: 'Feste e Carnevale in classe prima: schede e UDA', metaDescription: 'Le feste in classe prima: {L} lezioni in {W} settimane su calendario delle feste, Santa Lucia, Natale, Capodanno, Ramadan e le maschere di Carnevale.' },
  'it1-soc-famiglia': { title: 'La mia storia e la mia famiglia', metaTitle: 'La mia storia personale in classe prima: schede', metaDescription: 'La storia personale in classe prima: {L} lezioni in {W} settimane su linea del tempo, generazioni, interviste, scuola e giochi di una volta, invenzioni.' },
  'it1-soc-paese': { title: 'Il mio paese: piazza, luoghi, persone', metaTitle: 'Il quartiere e il paese, geografia in classe prima', metaDescription: 'Il quartiere e il paese in classe prima: {L} lezioni in {W} settimane su passeggiata, legenda, luoghi pubblici, città e paese, cortile da curare e Comune.',
    order: ['1:explore-the-neighbourhood', 'la-legenda-i-segni-sulla-mappa', '1:our-town-places', '1:city-suburb-town', '1:places-that-matter', '1:caring-for-places', '1:leaders-jobs'] },
  'it1-soc-racconti': { title: 'Racconti antichi: Ulisse, Enea, Noè', metaTitle: 'Racconti antichi in classe prima: Ulisse, Enea, Noè', metaDescription: 'Racconti antichi in classe prima: {L} lezioni in {W} settimane con l’arca di Noè, il cavallo di Troia, Ulisse e Polifemo ed Enea, raccontati ai bambini.' },
  'it1-soc-italia': { title: 'L’Italia: la prima carta, mare e monti', metaTitle: 'L’Italia in classe prima: carta, bandiera, paesaggi', metaDescription: 'L’Italia in classe prima: {L} lezioni in {W} settimane sulla prima carta, i paesaggi, i lavori, l’inverno al Nord e al Sud, la bandiera e il mappamondo.' },
  'it1-soc-insieme': { title: 'Stare bene insieme: diritti, amici, litigi', metaTitle: 'I diritti dei bambini in classe prima: UDA e schede', metaDescription: 'I diritti dei bambini in classe prima: {L} lezioni di educazione civica in {W} settimane su giochi per tutti, emozioni, litigi, prese in giro e dire di no.' },
  'it1-soc-lavoro': { title: 'Il lavoro dei grandi e gli schermi', metaTitle: 'Lavoro e schermi: educazione civica in classe prima', metaDescription: 'Lavoro e schermi in classe prima: {L} lezioni di educazione civica in {W} settimane su chi fa il pane, guadagnare, schermi nella giornata e regole del tablet.' },
};
module.exports = {
  lists: ['it-social-1'], grade: '1', only: K,
  UNITS: Object.fromEntries(K.map((id) => [id, { endDays: 1, ...WORDS[id] }])),
  OPT: {
    '1:rules-in-places': D1, 'i-luoghi-della-scuola-sulla-pianta': D2, '1:where-in-the-classroom': D2, '1:good-citizen': D2, '1:rights-and-duties-at-school': D1, '1:class-meeting': D1,
    '1:my-day': D1, '1:before-after-same-time': D2, '1:tools-that-measure-time': D1, '1:many-kinds-of-calendars': D2, '1:time-comes-back-time-goes-on': D1, '1:cause-and-effect-in-time': { ...D2, types: ['G1-191'] },
    '1:my-way-to-school-map': D2, '1:road-signs': D1, 'sulla-mia-strada-segnali-e-punti': D1, '1:be-seen-in-the-dark': D1, '1:fire-safety-911': D2,
    '1:festivals-of-the-year': D1, '1:advent-lucia-christmas': D2, '1:christmas-story': D1, '1:family-celebrations-traditions': D2, '1:ramadan-and-eid': D2, '1:carnival-masks': { ...D2, types: ['G1-192'] },
    '1:my-timeline': D1, '1:family-generations': D1, 'il-mio-albero-della-famiglia': D1, '1:ask-someone-older': D2, '1:school-play-long-ago': D2, '1:home-hundred-years-ago': D1, '1:inventions-changed-family-life': D1,
    '1:explore-the-neighbourhood': D2, 'la-legenda-i-segni-sulla-mappa': D1, '1:our-town-places': D1, '1:city-suburb-town': D1, '1:places-that-matter': D1, '1:caring-for-places': D2, '1:leaders-jobs': D1,
    '1:noah-story': D1, '1:trojan-horse': { ...D1, types: ['G1-193'] }, '1:ulysses-and-polyphemus': { ...D1, types: ['G1-194'] }, '1:aeneas-leaves-troy': { ...D1, types: ['G1-195'] },
    '1:italy-first-map': { ...D1, types: ['G1-196'] }, '1:landforms-water-weather': D1, '1:work-fits-land': D1, '1:seasons-where-i-live': D1, '1:flag-and-national-symbols': D1, '1:from-globe-to-planisphere': D1,
    '1:rights-of-the-child-week': D1, '1:everyone-can': D1, '1:big-feelings-and-stress': D1, '1:make-friends-solve-conflicts': D1, '1:teasing-or-bullying': D1, '1:say-no-go-tell': D1, '1:my-body-belongs-to-me': D1,
    '1:many-jobs-one-good': D1, '1:jobs-earning-money': D1, '1:media-in-my-day': D1, '1:online-feels-wrong-get-help': D1,
  },
  PLANS: [{
    id: 'plan-1-social', slug: 'programmazione-annuale-storia-geografia-educazione-civica-classe-prima', grade: '1', subject: 'social',
    title: 'Storia, geografia ed educazione civica, classe prima: programmazione annuale di {weeks} settimane',
    metaTitle: 'Programmazione di storia e geografia, classe prima',
    metaDescription: 'Programmazione annuale di storia, geografia ed educazione civica in classe prima: {weeks} settimane, {units} unità con lezioni, schede e verifiche pronte.',
    units: K,
  }],
};
