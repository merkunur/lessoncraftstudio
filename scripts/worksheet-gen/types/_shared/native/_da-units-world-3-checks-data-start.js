/** _da-units-world-3-checks-data-start.js: new questions on 2. klasse for the evalueringer at the beginning of 3. klasse (batch da-units-world-3, 2026-12-30). The types have cards of
 *  their own from 2. klasse (_da-units-world-2-checks-data.js); da.units-world-3-checks.js sets these behind them on the check page, so that August asks nothing a child has answered before. */
'use strict';
module.exports = ({ V, P, Q }) => {
const T = {}, add = (id, ...items) => { T[id] = items; };
add('G2-600',
  Q('En solsort spiser et bær med et frø i. Hvor kan frøet ende?', 'et helt nyt sted | altid under busken | inde i fuglens øje'),
  Q('Hvorfor har ahornets frø små vinger?', 'Så kan vinden flytte dem. | Så kan de se bedre. | Så kan de svømme.'),
  V(true, 'Et frø kan rejse med pelsen på et dyr.'), V(true, 'Der kan vokse en plante af et enkelt frø.'), V(false, 'Alle frø er runde og brune.'), V(false, 'Et frø skal have en have for at kunne spire.'));
add('G2-744',
  Q('Du har skrevet på tavlen med en våd svamp. Efter lidt er det væk. Hvad er der sket?', 'Vandet er blevet til damp. | Tavlen har drukket det. | Vandet er blevet til kridt.'),
  Q('To skåle med vand står i vindueskarmen. Den ene har låg på. Hvor er der mindst vand efter en uge?', 'i skålen uden låg | i skålen med låg | der er lige meget'),
  V(true, 'En vandpyt bliver hurtigere væk i solskin.'), V(true, 'Der er vand i luften, selv om vi ikke ser det.'), V(false, 'Vand i en åben skål bliver til mere vand om natten.'), V(false, 'Sokker tørrer hurtigst i en lukket pose.'));
add('G2-746',
  Q('Hvad gør det lettere at få en kørestol ind i huset?', 'en rampe | et trin | et gulvtæppe'),
  Q('Du skal åbne en malerbøtte. Hvad er bedst?', 'en lang skruetrækker | dine egne negle | en tyk vante'),
  V(true, 'Hjul gør det lettere at flytte noget tungt.'), V(true, 'En trillebør er en enkel maskine.'), V(false, 'En skrue kan man altid trække lige ud med fingrene.'), V(false, 'Man skal bruge flere kræfter, når man har en lang stang under stenen.'));
add('G2-369',
  Q('Du står med næsen mod nord. Hvad er der bag dig?', 'syd | øst | vest'),
  Q('Du står med næsen mod nord. Hvad er der ved din højre hånd?', 'øst | vest | syd'),
  V(true, 'Solen går ned i vest.'), V(true, 'Der er fire verdenshjørner.'), V(false, 'Syd er det sted, hvor det altid er mørkt.'), V(false, 'Nord skifter plads, når man går en tur.'));
add('G2-743',
  Q('Hvilken del af kroppen sidder benene på hos en myre?', 'den midterste del | hovedet | den bageste del'),
  Q('Du har fundet en bille under en sten. Hvor skal den hen, når I har set på den?', 'tilbage under stenen | med hjem i lommen | ud på vejen'),
  V(true, 'En bi er et insekt.'), V(true, 'Mange insekter har vinger.'), V(false, 'En edderkop har seks ben ligesom myren.'), V(false, 'En regnorm er et insekt uden ben.'));

add('G2-360',
  P('Hvilken tavle siger, at her går folk over vejen?', 'sk:gangfelt=(fodgængerfelt) | sk:sykkel=(cykelsti) | sk:stopp=(stop)'),
  Q('Hvad gør du ved denne tavle?', 'holder helt stille | kører hurtigere | ringer med klokken', 'sk:stopp'),
  V(true, 'Man ser sig for, også når der er et fodgængerfelt.'), V(true, 'En tavle med rød kant er en, man skal lægge godt mærke til.'), V(false, 'Når der ikke er andre på vejen, gælder tavlerne ikke.'), V(false, 'Kun voksne skal kende tavlerne.'));
add('G2-912',
  Q('Du vil sætte din skolestart på en tidslinje. Hvad skal du vide?', 'hvilket år det var | hvad du havde på | hvem du sad ved siden af'),
  Q('En bro er bygget i 1935 og et hus i 1970. Hvad er ældst?', 'broen | huset | de er lige gamle'),
  V(true, 'Man læser en tidslinje fra det ældste til det nyeste.'), V(true, 'Der kan stå flere ting ved det samme år på en tidslinje.'), V(false, 'År 2000 er før år 1950.'), V(false, 'På en tidslinje står det vigtigste altid først.'));
add('G2-748',
  Q('Lina kan ikke høre, hvad der bliver sagt i højttaleren. Hvad er bedst?', 'at skrive det ned til hende | at råbe ad hende | at lade hende gætte'),
  Q('Tre børn vil med op ad en stige, og den lille kan ikke nå. Hvad er retfærdigt?', 'at den lille får en kasse at stå på | at ingen må bruge stigen mere | at den lille går hjem'),
  V(true, 'Man kan give to børn noget forskelligt og stadig være retfærdig.'), V(true, 'En rampe hjælper også en voksen med barnevogn.'), V(false, 'De ældste i en klasse er mere værd end de yngste.'), V(false, 'Et barn, der har brug for hjælp, snyder de andre.'));
add('G2-677',
  Q('»Byens bedste is!« Hvad er det?', 'noget, butikken mener | noget, man har målt | en regel'),
  Q('Hvad vil en reklame helst have dig til?', 'at købe | at gå i seng | at rydde op'),
  V(true, 'Et flot billede kan få en vare til at se bedre ud, end den er.'), V(true, 'En reklame kan stå på en bus.'), V(false, 'Det er forbudt at lave reklamer om legetøj i Danmark.'), V(false, 'En reklame fortæller altid, hvad der er dårligt ved varen.'));
add('G2-752',
  Q('Hvad står præsten på, når han eller hun taler til alle i kirken?', 'prædikestolen | alteret | orglet'),
  Q('Hvad giver musik i de fleste danske kirker?', 'et orgel | en tromme | en radio'),
  V(true, 'Man kan gå ind og se på en kirke, selv om man ikke er kristen.'), V(true, 'I døbefonten er der vand, når et barn bliver døbt.'), V(false, 'Alle kirker i Danmark ser helt ens ud.'), V(false, 'Kirkens klokker ringer kun til jul.'));
return T;
};
