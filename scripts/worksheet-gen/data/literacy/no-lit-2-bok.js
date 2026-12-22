/**
 * no-lit-2-bok.js: tales, library and reading diary of Norwegian 2. trinn (Batch no-lit-2, 2026-12-22). Books, authors and children are
 * invented. EVENTYR: two free retellings after «Askeladden som kappåt med trollet» (Asbjørnsen og Moe).
 */
'use strict';
module.exports = {
  EVENTYR: {
    a: ['Askeladden hogger ved i skogen.', 'Da kommer et stort troll.', '«Slutt, ellers knuser jeg deg!» roper det.', 'Askeladden klemmer på en ost til det drypper.', '«Slik klemmer jeg vann ut av en stein», sier han.', 'Trollet blir redd og ber ham med hjem.', 'Der spiser de grøt om kapp.', 'Askeladden heller grøten i en sekk på magen.', 'Trollet må gi opp.'],
    b: ['Askeladden er ute for å finne ved.', 'Et gammelt troll med tre hoder kommer.', '«Dette er min skog!» sier det.', 'Askeladden tar en ost opp av sekken og klemmer.', '«Ser du at steinen gråter?» spør han.', 'Trollet vil være venner og lager suppe.', '«Vi spiser om kapp», sier Askeladden.', 'Han heller suppa i en pose under trøya.', 'Trollet sovner ved bordet.'],
    /** what, Ruth's sentence, Mons' sentence, Ruth in short, Mons in short */
    ulikt: [['Trollet er', 'Trollet er stort.', 'Trollet har tre hoder.', 'stort', 'gammelt, med tre hoder'], ['De spiser', 'De spiser grøt.', 'De spiser suppe.', 'grøt', 'suppe'], ['Til slutt', 'Trollet gir opp.', 'Trollet sovner.', 'gir trollet opp', 'sovner trollet'], ['Han heller maten i', 'Maten går i en sekk på magen.', 'Maten går i en pose under trøya.', 'en sekk', 'en pose'], ['Trollet roper', 'Trollet vil knuse Askeladden.', 'Trollet sier at skogen er hans.', '«Slutt, ellers …»', '«Dette er min skog!»']],
    likt: ['Askeladden klemmer en ost.', 'De spiser om kapp.', 'Trollet blir lurt.', 'Det skjer i en skog.'], ikkelikt: ['Trollet har tre hoder.', 'De spiser suppe.', 'Trollet sovner.', 'De spiser grøt.'],
    deler: ['Askeladden møter trollet', 'Askeladden klemmer på osten', 'de spiser om kapp', 'Askeladden lurer trollet', 'eventyret slutter'],
  },
  /** h = who says it, x = who else is offered, v = loud/low, fast/slow, light/dark as 0 or 1 */
  ROLLE: [
    { h: 'troll', s: '«Hvem er det som tramper på brua mi?»', x: ['mus', 'Askeladden'], v: [0, 1, 1] },
    { h: 'mus', s: '«Pip! Katten kommer, løp til hullet!»', x: ['troll', 'bjørn'], v: [1, 0, 0] },
    { h: 'rev', s: '«Å, så vakkert du synger! Slipp osten, så kan du synge mer.»', x: ['bjørn', 'troll'], v: [1, 1, 0] },
    { h: 'bjørn', s: '«Uff, jeg har sovet hele vinteren. Hvor er bærene?»', x: ['mus', 'rev'], v: [1, 1, 1] },
    { h: 'Askeladden', s: '«Jeg fant, jeg fant! Se på denne gamle skoen!»', x: ['troll', 'bjørn'], v: [0, 0, 0] },
    { h: 'due', s: '«Kurr, kurr! Fra taket kan jeg se hele byen.»', x: ['rev', 'troll'], v: [1, 1, 0] },
  ],
  HYLLER: [['fortellinger', 'Noen har funnet på det som skjer.'], ['fakta', 'Bøker om dyr, land og ting som finnes.'], ['tegneserier', 'Bilder i ruter og ord i bobler.']],
  SLAG: ['fortellinger', 'fakta', 'tegneserier'],
  BOKER: [['Spøkelset på trikken', 'Ada Moen', 'fortellinger'], ['Reven i trehytta', 'Karim Lunde', 'fortellinger'], ['Da havet ble rosa', 'Lise Strand', 'fortellinger'], ['Sju dager uten sokker', 'Jon Berg', 'fortellinger'], ['Prinsen som hatet erter', 'Vera Aas', 'fortellinger'], ['Hvalen: stor og rolig', 'Sigrid Holm', 'fakta'], ['Slik blir brød til', 'Omar Dahl', 'fakta'], ['Alt om vulkaner', 'Pia Ruud', 'fakta'], ['Fugler i fjæra', 'Nils Vik', 'fakta'], ['Superbever 1: Demningen', 'Tuva Eide', 'tegneserier'], ['Rute og Rolf på skitur', 'Ivar Foss', 'tegneserier']],
  LETER: [['Leila vil lese om hvordan en motor virker.', 'fakta', ['fortellinger', 'tegneserier']], ['Even vil ha en spennende historie om et spøkelse.', 'fortellinger', ['fakta', 'tegneserier']], ['Mina vil se bilder i ruter med bobler.', 'tegneserier', ['fakta', 'fortellinger']], ['Tobias vil vite hva piggsvin spiser.', 'fakta', ['fortellinger', 'tegneserier']], ['Sunniva vil lese et eventyr hun kjenner.', 'fortellinger', ['fakta', 'tegneserier']], ['Amir vil lære om stjernene.', 'fakta', ['tegneserier', 'fortellinger']]],
  JAKT: ['en bok på nynorsk', 'en faktabok om et dyr', 'en forfatter som begynner på samme bokstav som deg', 'en bok på et annet språk enn norsk', 'en tegneserie', 'en bok med dikt'],
  DAGBOK: [
    { n: 'Selma', d: '3. mars', b: 'Reven i trehytta', f: 8, t: 14, k: 0, s: 'Jeg likte at reven lærte å klatre. Jeg lurer på om den faller ned.', syn: ['Hun liker den.', 'Hun liker den ikke.', 'Hun har ikke lest.'] },
    { n: 'Mikkel', d: '12. april', b: 'Alt om vulkaner', f: 20, t: 23, k: 90, s: 'Bildene var fine. Det var mange vanskelige ord.', syn: ['Den er midt på treet.', 'Den er best i verden.', 'Den er for kort.'] },
    { n: 'Zara', d: '9. oktober', b: 'Da havet ble rosa', f: 5, t: 12, k: 0, s: 'Jeg lo da fisken fikk briller. Jeg vil lese mer i morgen.', syn: ['Hun liker den.', 'Hun er lei av den.', 'Hun er redd.'] },
    { n: 'Emil', d: '20. november', b: 'Prinsen som hatet erter', f: 30, t: 36, k: 180, s: 'Det skjer nesten ingen ting. Jeg bytter bok på fredag.', syn: ['Han liker den ikke.', 'Han liker den.', 'Han er ferdig med den.'] },
    { n: 'Ingrid', d: '7. januar', b: 'Superbever 1: Demningen', f: 2, t: 9, k: 0, s: 'Det morsomste var da beveren fikk kappe. Jeg leste det høyt for bestefar.', syn: ['Hun synes den er morsom.', 'Hun synes den er trist.', 'Hun synes den er kjedelig.'] },
  ],
};
