/** _da-units-world-2-checks-data-start.js: new questions on 1. klasse for the evalueringer at the beginning of 2. klasse (batch da-units-world-2, 2026-12-30). The types have cards of
 *  their own from 1. klasse (_da-units-world-1-checks-data.js); da.units-world-2-checks.js sets these behind them on the check page, so that August asks nothing a child has answered before. */
'use strict';
module.exports = ({ V, P, Q }) => {
const T = {}, add = (id, ...items) => { T[id] = items; };
add('G1-764',
  Q('Hvilket træ har nåle?', 'rødgranen | bøgen | birken'),
  Q('Hvad falder ned fra egen om efteråret?', 'agern | kogler | æbler'),
  V(true, 'Man kan kende et træ på bladene.'), V(true, 'Birken har hvid bark.'), V(false, 'Bøgen har kogler ligesom granen.'), V(false, 'Alle blade har den samme form.'));
add('G1-626',
  Q('Du rører ved en klokke, der ringer. Hvad mærker du?', 'at den dirrer | at den er blød | at den bliver mindre'),
  Q('Hvad skal der til, for at en tromme giver lyd?', 'at nogen slår på den | at nogen ser på den | at den får vand'),
  V(true, 'Når en streng holder op med at dirre, bliver der stille.'), V(true, 'En lyd kan være høj eller lav.'), V(false, 'Man kan kun lave lyd med et instrument.'), V(false, 'Når to klodser slår mod hinanden, kommer der ingen lyd.'));
add('G1-399',
  P('Hvad synker til bunds?', 'tools/hammer=(hammeren) | toys/ball=(bolden) | 2:planka=(brættet)'),
  P('Hvad bliver oppe på vandet?', '2:planka=(brættet) | tools/hammer=(hammeren) | w:sten=(stenen)'),
  V(true, 'Noget stort kan godt flyde.'), V(true, 'Man gætter, før man prøver.'), V(false, 'Alt, hvad der er lille, flyder.'), V(false, 'Et gæt er en fejl, når det ikke passer.'));
add('G1-203',
  P('Hvad er en sommerfugl, lige når den er kommet ud af ægget?', 'P:larv=(en larve) | P:fjaril=(en sommerfugl) | P:puppa=(en puppe)'),
  P('Hvad kommer sommerfuglen ud af?', 'P:puppa=(puppen) | P:larv=(larven) | P:agg=(ægget)'),
  V(true, 'Hønen ruger på æggene for at holde dem varme.'), V(true, 'En larve og en sommerfugl er det samme dyr på to tidspunkter.'), V(false, 'En kylling lægger æg den første dag.'), V(false, 'Larven har vinger.'));
add('G1-202',
  P('Hvem lever i havet?', 'o:torsk=(torsken) | animals/fox=(ræven) | farm animals/cow=(koen)'),
  P('Hvem lever i skoven?', 'su/ekorre=(egernet) | farm animals/cow=(koen) | o:torsk=(torsken)'),
  V(true, 'Alle dyr skal have noget at spise.'), V(true, 'Fisk kan leve i en sø.'), V(false, 'En fisk kan bo i et træ.'), V(false, 'Vilde dyr får deres mad af mennesker hver dag.'));
add('G1-384',
  P('Hvilken tavle siger, at bilen skal standse?', 'sk:stopp=(stop) | sk:sykkel=(cykelsti) | sk:gangfelt=(fodgængerfelt)'),
  P('Hvilken tavle står ved et fodgængerfelt?', 'sk:gangfelt=(fodgængerfelt) | sk:sykkel=(cykelsti) | sk:stopp=(stop)'),
  V(true, 'Man ser til begge sider, før man går over vejen.'), V(true, 'Tavler hjælper alle i trafikken.'), V(false, 'Ved et fodgængerfelt holder alle biler med det samme.'), V(false, 'Når man har travlt, gælder tavlerne ikke.'));
add('G1-756',
  Q('Hvad kommer først i et barns liv?', 'at blive født | at lære at cykle | at begynde i skole'),
  Q('Hvad sker sidst, mens man vokser?', 'at begynde i 2. klasse | at få den første tand | at lære at gå'),
  V(true, 'På en tidslinje står tingene i den orden, de skete.'), V(true, 'To børn kan lære at gå på forskellige tidspunkter.'), V(false, 'På en tidslinje står det største først.'), V(false, 'Man lærer at læse, før man bliver født.'));
add('G1-776',
  Q('Hvor bliver Jesus født i fortællingen om jul?', 'i Betlehem | i København | på et skib'),
  Q('Hvad lægger Maria barnet i?', 'en krybbe | en kurv ved floden | en vugge af guld'),
  V(true, 'I fortællingen om jul kommer hyrderne og ser barnet.'), V(true, 'Fortællingen om jul står i Bibelen.'), V(false, 'I fortællingen om jul er der plads på herberget.'), V(false, 'I fortællingen om jul er det julemanden, der finder barnet.'));
add('G1-959',
  Q('Hvor kan man låne bøger?', 'på biblioteket | på rådhuset | på brandstationen'),
  Q('Hvor skal man hen, når man har brækket armen?', 'på hospitalet | på biblioteket | på brandstationen'),
  V(true, 'På genbrugspladsen kan man aflevere gamle ting.'), V(true, 'En kommune har et rådhus.'), V(false, 'Lægen reparerer biler.'), V(false, 'Politiet passer dyrene i zoologisk have.'));
add('G1-653',
  Q('Hvor skal man tage badetøj på?', 'i svømmehallen | på biblioteket | i bussen'),
  Q('Hvor er det godt at råbe højt til hinanden?', 'på fodboldbanen | på biblioteket | i biografen'),
  V(true, 'En regel kan gælde ét sted og ikke et andet sted.'), V(true, 'Regler kan hjælpe alle med at have det godt.'), V(false, 'Der er de samme regler i skolen og i svømmehallen.'), V(false, 'Regler er kun for børn.'));
return T;
};
