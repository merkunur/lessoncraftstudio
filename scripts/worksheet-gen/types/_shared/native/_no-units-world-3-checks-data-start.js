/** _no-units-world-3-checks-data-start.js: new questions on 2. trinn for the kartlegginger at the beginning of 3. trinn (batch no-units-world-3, 2026-12-23). The types have cards of their own from
 *  2. trinn (_no-units-world-2-checks-data.js); no.units-world-3-checks.js sets these behind them on the check page, so that August asks nothing a child has answered before. */
'use strict';
module.exports = ({ V, Q }) => {
const T = {}, add = (id, ...items) => { T[id] = items; };
add('G2-380',
  Q('Hva bruker anda de brede føttene sine til?', 'å svømme | å grave i steinen | å holde varmen'),
  Q('Hvorfor har pinnsvinet pigger?', 'for å beskytte seg | for å fange fisk | for å fly'),
  V(true, 'Tykk pels hjelper dyret når det er kaldt.'), V(true, 'Et spisst nebb kan plukke mark av jorda.'), V(false, 'Ugla sover om natta og jakter om dagen.'), V(false, 'Moldvarpen har små, myke føtter til å grave med.'));
add('G2-904',
  Q('Du har vondt i en tann. Hvem kan hjelpe?', 'tannlegen | helsesykepleieren | legevakta'),
  Q('Det er mandag, og du har hatt vondt i øret i tre dager. Hvor går dere?', 'til fastlegen | til tannlegen | til brannstasjonen'),
  V(true, 'Helsesykepleieren arbeider på skolen.'), V(true, 'Legevakta hjelper når fastlegen har stengt.'), V(false, 'Vi går til legen bare når vi har feber.'), V(false, 'Tannlegen vil se deg først når noe gjør vondt.'));
add('G2-368',
  Q('Hvorfor blir det natt hos oss?', 'Jorda har snurret. | Sola har slukket. | Månen har dekket sola.'),
  Q('Hvor lang tid bruker jorda på å snurre rundt én gang?', 'ett døgn | én time | ett år'),
  V(true, 'Sola lyser på halve jorda om gangen.'), V(true, 'Når det er midt på dagen her, er det natt et annet sted.'), V(false, 'Sola går rundt jorda hver dag.'), V(false, 'Jorda står stille når vi sover.'));
add('G2-744',
  Q('Vannet i en skål er borte etter noen dager. Hvor er det?', 'i lufta | i bordet | i skåla under'),
  Q('Hva får vann til å fordampe fortere?', 'sol og vind | mørke | et tett lokk'),
  V(true, 'Vått hår tørker fordi vannet går ut i lufta.'), V(true, 'En vannpytt blir mindre på en varm dag.'), V(false, 'Vann som fordamper, er blitt til ingenting.'), V(false, 'Klær tørker fortest når de ligger i en haug.'));
add('G2-601',
  Q('Hva trenger epletreet for å få epler?', 'at insekter flytter pollen | at noen vanner bladene | at det kommer snø'),
  Q('Hvor får humla pollen på seg?', 'i blomsten | i reiret | i vannet'),
  V(true, 'Bier og humler besøker mange blomster på en dag.'), V(true, 'Blomstens lukt kan lokke til seg insekter.'), V(false, 'Humla lager pollen i magen.'), V(false, 'En humle spiser epler for å få pollen.'));
add('G2-138',
  Q('Noen barn får ikke være med på skolen. Hvilken rettighet blir brutt?', 'retten til å gå på skole | retten til et navn | retten til ferie'),
  Q('En voksen har gjort noe som gjorde deg redd. Hva er lurt?', 'å si det til en voksen jeg stoler på | å glemme det | å skrive det bare i en hemmelig bok'),
  V(true, 'Vi kan si fra flere ganger.'), V(true, 'Alarmtelefonen for barn og unge svarer hele døgnet.'), V(false, 'Barn må vente til de er store med å si fra.'), V(false, 'Den som sier fra, sladrer.'));
add('G2-142',
  Q('Hva heter huset der mange hinduer ber?', 'tempel | kirke | synagoge'),
  Q('Hva gjør mange for å vise respekt i templet?', 'går inn uten sko | roper høyt | løper rundt'),
  V(true, 'Mange hinduer har en liten plass hjemme der de ber.'), V(true, 'I et buddhistisk tempel kan det stå en statue av Buddha.'), V(false, 'Hinduer og buddhister har den samme hellige boka.'), V(false, 'I et tempel går besøkende inn med sko på.'));
add('G2-912',
  Q('Skolen ble bygd i 1950, og gymsalen kom i 1970. Hva er eldst?', 'skolen | gymsalen | de er like gamle'),
  Q('Hva bruker vi en tidslinje til?', 'å se hva som skjedde først | å måle hvor langt noe er | å se hvor kaldt det er'),
  V(true, 'Det nyeste står lengst til høyre på tidslinja.'), V(true, 'Et år kan ha mange hendelser på en tidslinje.'), V(false, '1990 kommer før 1980.'), V(false, 'En tidslinje begynner med i dag og går bakover.'));
add('G2-753',
  Q('Hva har naturen laget?', 'en foss | en bru | en park'),
  Q('Hvilket landskap er formet mest av folk?', 'en by | et fjell | en myr'),
  V(true, 'Et jorde er formet av folk.'), V(true, 'Elva kan forme landet rundt seg.'), V(false, 'Et hus er en del av naturlandskapet.'), V(false, 'Alt vi ser fra vinduet, har naturen laget.'));
add('G2-677',
  Q('Hvem lager reklamen for en butikk?', 'de som vil selge noe | de som skal kjøpe noe | de som bor i nærheten'),
  Q('«Verdens beste is!» Hva er dette?', 'reklame | fakta | en værmelding'),
  V(true, 'Reklame bruker ofte sterke farger og glade folk.'), V(true, 'Vi kan sjekke prisen et annet sted.'), V(false, 'Alt i en reklame må vi ha.'), V(false, '«Skoene er de peneste» er noe vi kan måle.'));
return T;
};
