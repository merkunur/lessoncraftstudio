/**
 * no-lit-2-bok.js: tales, library and reading diary of Norwegian 2. trinn (Batch no-lit-2, 2026-12-22). Books, authors and children are
 * invented. EVENTYR: two tales, each in two free retellings after Asbjørnsen og Moe (k = the title there); copies 1, 3, 5 take the
 * first, copies 2 and 4 the second.
 */
'use strict';
module.exports = {
  EVENTYR: [{
    k: 'Askeladden som kappåt med trollet',
    a: ['Askeladden hogger ved i skogen.', 'Da kommer et stort troll.', '«Slutt, ellers knuser jeg deg!» roper det.', 'Askeladden klemmer på en ost til det drypper.', '«Slik klemmer jeg vann ut av en stein», sier han.', 'Trollet blir redd og ber ham med hjem.', 'Der spiser de grøt om kapp.', 'Askeladden heller grøten i en sekk på magen.', 'Trollet må gi opp.'],
    b: ['Askeladden er ute for å finne ved.', 'Et gammelt troll med tre hoder kommer.', '«Dette er min skog!» sier det.', 'Askeladden tar en ost opp av sekken og klemmer.', '«Ser du at steinen gråter?» spør han.', 'Trollet vil være venner og lager suppe.', '«Vi spiser om kapp», sier Askeladden.', 'Han heller suppa i en pose under trøya.', 'Trollet sovner ved bordet.'],
    /** what, Ruth's sentence, Mons' sentence, Ruth in short, Mons in short */
    ulikt: [['Trollet er', 'Trollet er stort.', 'Trollet har tre hoder.', 'stort', 'gammelt, med tre hoder'], ['De spiser', 'De spiser grøt.', 'De spiser suppe.', 'grøt', 'suppe'], ['Til slutt', 'Trollet gir opp.', 'Trollet sovner.', 'gir trollet opp', 'sovner trollet'], ['Han heller maten i', 'Maten går i en sekk på magen.', 'Maten går i en pose under trøya.', 'en sekk', 'en pose'], ['Trollet sier', 'Trollet vil knuse Askeladden.', 'Trollet sier at skogen er hans.', '«Slutt, ellers …»', '«Dette er min skog!»']],
    likt: ['Askeladden klemmer en ost.', 'De spiser om kapp.', 'Trollet blir lurt.', 'Det skjer i en skog.'], ikkelikt: ['Trollet har tre hoder.', 'De spiser suppe.', 'Trollet sovner.', 'De spiser grøt.'],
    deler: ['Askeladden møter trollet', 'Askeladden klemmer på osten', 'de spiser om kapp', 'Askeladden lurer trollet', 'eventyret slutter'],
  }, {
    k: 'Pannekaken',
    a: ['En mor steker en stor pannekake.', 'Sju sultne barn står og venter.', 'Pannekaka blir redd og triller ut av døra.', 'En mann, en høne og en and vil spise den.', '«Dere får meg ikke!» roper pannekaka.', 'Så kommer den til en bekk.', '«Sitt på trynet mitt», sier en gris.', 'Grisen svømmer ut i bekken.', 'Nam! Den spiser hele pannekaka.'],
    b: ['Bestefar steker en tykk pannekake.', 'Tre barn vil ha den med en gang.', 'Pannekaka hopper ut av vinduet.', 'En katt og en hest løper etter den.', '«Jeg triller fra alle!» ler pannekaka.', 'Ved en bru sitter en gammel gris.', '«Hva sa du? Kom nærmere», sier grisen.', 'Den tar en stor bit.', 'Resten av pannekaka triller over brua.'],
    ulikt: [['Den som steker, er', 'En mor steker pannekaka.', 'Bestefar steker pannekaka.', 'en mor', 'bestefar'], ['Pannekaka kommer ut av', 'Pannekaka triller ut av døra.', 'Pannekaka hopper ut av vinduet.', 'døra', 'vinduet'], ['Så mange barn er det:', 'Det er sju barn.', 'Det er tre barn.', 'sju', 'tre'], ['Pannekaka møter', 'En høne vil spise pannekaka.', 'En hest løper etter pannekaka.', 'mann, høne og and', 'katt og hest'], ['Til slutt spiser grisen', 'Grisen spiser hele pannekaka.', 'Grisen får bare en bit.', 'hele pannekaka', 'bare en bit']],
    likt: ['Pannekaka rømmer.', 'En gris lurer pannekaka.', 'Pannekaka kan snakke.', 'Barna får ikke spise den.'], ikkelikt: ['Det er sju barn.', 'En hest er med.', 'Pannekaka når over brua.', 'Bestefar steker.'],
    deler: ['pannekaka rømmer', 'noen vil spise pannekaka', 'pannekaka møter grisen', 'grisen lurer pannekaka', 'eventyret slutter'],
  }],
  /** h = who says it, x = who else is offered, v = loud/low, fast/slow, light/dark as 0 or 1 */
  ROLLE: [
    { h: 'troll', s: '«Hvem er det som tramper på brua mi?»', x: ['mus', 'Askeladden'], v: [0, 1, 1] },
    { h: 'mus', s: '«Pip! Katten kommer, løp til hullet!»', x: ['troll', 'bjørn'], v: [1, 0, 0] },
    { h: 'rev', s: '«Å, så vakkert du synger! Slipp osten, så kan du synge mer.»', x: ['bjørn', 'troll'], v: [1, 1, 0] },
    { h: 'bjørn', s: '«Uff, jeg har sovet hele vinteren. Hvor er bærene?»', x: ['mus', 'rev'], v: [1, 1, 1] },
    { h: 'Askeladden', s: '«Jeg fant, jeg fant! Se på denne gamle skoen!»', x: ['troll', 'bjørn'], v: [0, 0, 0] },
    { h: 'katt', s: '«Mjau! Hvem har drukket melka mi?»', x: ['troll', 'bjørn'], v: [1, 0, 0] },
    { h: 'geit', s: '«Mæ! Gresset på den andre siden ser bedre ut.»', x: ['rev', 'mus'], v: [0, 0, 0] },
    { h: 'due', s: '«Kurr, kurr! Fra taket kan jeg se hele byen.»', x: ['rev', 'troll'], v: [1, 1, 0] },
  ],
  HYLLER: [['fortellinger', 'Noen har funnet på det som skjer.'], ['fakta', 'Bøker om dyr, land og ting som finnes.'], ['tegneserier', 'Bilder i ruter og ord i bobler.']],
  SLAG: ['fortellinger', 'fakta', 'tegneserier'],
  BOKER: [['Spøkelset på trikken', 'Ada Moen', 'fortellinger'], ['Reven i trehytta', 'Karim Lunde', 'fortellinger'], ['Da havet ble rosa', 'Lise Strand', 'fortellinger'], ['Sju dager uten sokker', 'Jon Berg', 'fortellinger'], ['Prinsen som hatet erter', 'Vera Ness', 'fortellinger'], ['Hvalen: stor og rolig', 'Sigrid Holm', 'fakta'], ['Slik blir brød til', 'Omar Dahl', 'fakta'], ['Alt om vulkaner', 'Pia Ruud', 'fakta'], ['Fugler i fjæra', 'Nils Vik', 'fakta'], ['Superbever 1: Demningen', 'Tuva Eide', 'tegneserier'], ['Rute og Rolf på skitur', 'Ivar Foss', 'tegneserier']],
  LETER: [['Leila vil lese om hvordan en motor virker.', 'fakta', ['fortellinger', 'tegneserier']], ['Even vil ha en spøkelseshistorie med bare tekst.', 'fortellinger', ['fakta', 'tegneserier']], ['Mina vil se bilder i ruter med bobler.', 'tegneserier', ['fakta', 'fortellinger']], ['Tobias vil vite hva piggsvin spiser.', 'fakta', ['fortellinger', 'tegneserier']], ['Sunniva vil ha en oppdiktet historie om en bjørn, uten bilder.', 'fortellinger', ['fakta', 'tegneserier']], ['Amir vil lære om stjernene.', 'fakta', ['tegneserier', 'fortellinger']], ['Jonas vil ha en tegnet vits der figurene snakker i bobler.', 'tegneserier', ['fakta', 'fortellinger']], ['Hanna vil vite hvordan et tog bremser.', 'fakta', ['tegneserier', 'fortellinger']], ['Nora vil ha en lang historie om en drage, uten bilder.', 'fortellinger', ['fakta', 'tegneserier']]],
  JAKT: ['en bok på nynorsk', 'en faktabok om et dyr', 'en forfatter som begynner på samme bokstav som deg', 'en bok på et annet språk enn norsk', 'en tegneserie', 'en bok med dikt'],
  DAGBOK: [
    { n: 'Selma', d: '3. mars', b: 'Reven i trehytta', f: 8, t: 14, k: 0, s: 'Jeg likte at reven lærte å klatre. Jeg lurer på om den faller ned.', syn: ['Hun liker den.', 'Hun liker den ikke.', 'Hun har ikke lest.'] },
    { n: 'Mikkel', d: '12. april', b: 'Alt om vulkaner', f: 20, t: 23, k: 90, s: 'Bildene var fine. Det var mange vanskelige ord.', syn: ['Den er midt på treet.', 'Den er best i verden.', 'Den er for kort.'] },
    { n: 'Zara', d: '9. oktober', b: 'Da havet ble rosa', f: 5, t: 12, k: 0, s: 'Jeg lo da fisken fikk briller. Jeg vil lese mer i morgen.', syn: ['Hun liker den.', 'Hun er lei av den.', 'Hun er redd.'] },
    { n: 'Emil', d: '20. november', b: 'Prinsen som hatet erter', f: 30, t: 36, k: 180, s: 'Det skjer nesten ingenting. Jeg bytter bok på fredag.', syn: ['Han liker den ikke.', 'Han liker den.', 'Han er ferdig med den.'] },
    { n: 'Ingrid', d: '7. januar', b: 'Superbever 1: Demningen', f: 2, t: 9, k: 0, s: 'Det morsomste var da beveren fikk kappe. Jeg leste det høyt for bestefar.', syn: ['Hun synes den er morsom.', 'Hun synes den er trist.', 'Hun synes den er kjedelig.'] },
  ],
};
