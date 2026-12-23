/** _no-units-world-2-checks-data-start.js: new questions on 1. trinn for the kartlegginger at the beginning of 2. trinn (batch no-units-world-2, 2026-12-23). The types have cards of their own from
 *  1. trinn (_no-units-world-1-checks-data.js); no.units-world-2-checks.js sets these behind them on the check page, so that August asks nothing a child has answered before. */
'use strict';
module.exports = ({ V, P, Q }) => {
const T = {}, add = (id, ...items) => { T[id] = items; };
add('G1-764',
  P('Hvilken kvist kommer fra et tre med nåler?', 'su/fichtenzweig=(grankvisten) | su/bjorklov=(bjørkekvisten)'),
  P('Hva faller ned fra eika om høsten?', '1:gland=(eikenøtta) | su/ronnbar=(rognebærene) | su/grankotte=(grankongla)'),
  V(true, 'Rogna har røde bær om høsten.'), V(true, 'Vi kan kjenne igjen et tre på bladene.'), V(false, 'Kongler vokser på bjørka.'), V(false, 'Furua har store, runde blader.'));
add('G1-751',
  P('Hva får vi fra kua?', 'P:mjolk=(melk) | breakfast/boiled_egg=(egg) | breakfast/honey=(honning)'),
  P('Hva kommer fra en plante?', 'vegetables/carrot=(gulrot) | breakfast/boiled_egg=(egg) | P:mjolk=(melk)'),
  V(true, 'Vi kan strikke gensere av ull.'), V(true, 'Høna legger egg.'), V(false, 'Sauen lager honning.'), V(false, 'Eplene kommer fra et dyr.'));
add('G1-626',
  P('Hva kan vi slå på så det dirrer?', '!ristromme=(tromma) | w:kudde=(puta) | !bomull=(bomullen)'),
  Q('Du holder hånda på en klokke som ringer. Hva kjenner du?', 'at den dirrer | at den vokser | at den blir bløt'),
  V(true, 'En strikk som dirrer, lager lyd.'), V(true, 'Når tromma slutter å dirre, slutter lyden.'), V(false, 'Lyden fortsetter når ingenting dirrer lenger.'), V(false, 'Vi må ha en tromme for å lage lyd.'));
add('G1-898',
  P('Hva er glatt?', 'su/glas=glass | !sandpapir=sandpapir | !ull=ull'),
  P('Hva er hardt?', 'w:sten=stein | !bomull=bomull | w:kudde=pute'),
  V(true, 'Ull er mykt å ta på.'), V(true, 'To ting med ulik farge kan være like harde.'), V(false, 'Sandpapir er glatt.'), V(false, 'Alt som er lite, er mykt.'));
add('G1-388',
  Q('Hva trenger et frø for å spire?', 'vann | snø | salt'),
  P('Et frø ligger i jorda. Hva kommer ut av det?', '1:pousse=(en spire) | 1:gland=(en nøtt) | fruits/apple=(et eple)'),
  V(true, 'Røttene vokser ned i jorda.'), V(true, 'En solsikke har vokst fra et lite frø.'), V(false, 'Planten blir til et frø med en gang vi har sådd den.'), V(false, 'Planter vokser best i et mørkt skap.'));
add('G1-773',
  Q('Hver strek er én stemme. Hvor mange stemte på sang?', 'fem | tre | fire', 'st:Sang.5,Dans.3,Teater.4'),
  Q('Hver strek er én stemme. Hva vant?', 'boller | frukt | is', 'st:Is.4,Frukt.5,Boller.7'),
  V(true, 'I et klassemøte hører vi på forslagene til hverandre.'), V(true, 'Det er lov å stemme på noe annet enn det vennen din stemmer på.'), V(false, 'Den som roper høyest, vinner avstemningen.'), V(false, 'Den som taper, må gå ut av klassen.'));
add('G1-756',
  Q('Hvor gammel er du når du begynner på 1. trinn?', 'omtrent seks år | omtrent to år | omtrent tolv år'),
  Q('Hva viser en tidslinje?', 'hva som skjedde først og sist | hvor langt det er til skolen | hvem som er sterkest'),
  V(true, 'Du var baby før du begynte i 1. klasse.'), V(true, 'Det kan stå både bilder og tall på en tidslinje.'), V(false, 'På en tidslinje kommer det nyeste først.'), V(false, 'Vi får den første tanna når vi begynner på skolen.'));
add('G1-528',
  Q('Du går to ruter mot høyre. Hvordan kommer du tilbake?', 'to ruter mot venstre | to ruter mot høyre | én rute opp'),
  Q('Hva viser et kart?', 'stedet sett ovenfra | hvordan været blir | hvem som bor der'),
  V(true, 'Et kart er mye mindre enn stedet det viser.'), V(true, 'Vi må vite hvor vi er på kartet før vi går.'), V(false, 'Et kryss på skattekartet betyr at det ikke er noe der.'), V(false, 'Pilene på kartet viser hvor fort vi skal gå.'));
add('G1-959',
  P('Hvor kan du låne en bok?', '!bibliotek=(på biblioteket) | w:affar=(i butikken) | !brannstasjon=(på brannstasjonen)'),
  P('Hvor spiller vi fotball med laget?', '!idrettsplass=(på idrettsplassen) | !bibliotek=(på biblioteket) | !legekontor=(på legekontoret)'),
  V(true, 'Et legekontor er et sted der syke får hjelp.'), V(true, 'Mange steder i nærmiljøet er for alle.'), V(false, 'Vi må betale for å låne bøker på biblioteket.'), V(false, 'Brannfolk arbeider bare om sommeren.'));
add('G1-977',
  Q('Hvilke farger har det norske flagget?', 'rødt, hvitt og blått | rødt og hvitt | blått og gult'),
  Q('Når feirer vi grunnloven?', '17. mai | 1. januar | 24. desember'),
  V(true, 'Løven i riksvåpenet har krone.'), V(true, 'Mange land har sitt eget flagg.'), V(false, 'Riksvåpenet er et sverd kongen bærer.'), V(false, 'Hver by i Norge har sin egen konge.'));
return T;
};
