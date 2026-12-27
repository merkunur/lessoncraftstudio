/** _fi-units-world-2-checks-data-start.js: new questions on 1. luokka for the kartoitukset at the beginning of 2. luokka (batch fi-units-world-2, 2026-12-27). The types have cards of their own from
 *  1. luokka (_fi-units-world-1-checks-data.js); fi.units-world-2-checks.js sets these behind them on the check page, so that August asks nothing a child has answered before. */
'use strict';
module.exports = ({ V, P, Q }) => {
const T = {}, add = (id, ...items) => { T[id] = items; };
add('G1-384',
  Q('Mitä punainen liikennevalo käskee?', 'pysähdy | kävele | juokse'),
  Q('Liikennemerkissä on kaksi lasta. Mitä kuljettaja tekee?', 'ajaa hitaammin | soittaa torvea | sulkee radion'),
  V(true, 'Suojatien merkissä kävelee ihminen.'), V(true, 'Kävelijä tarkistaa kadun, vaikka valo on vihreä.'), V(false, 'Stop-merkin ohi saa ajaa pysähtymättä.'), V(false, 'Liikennemerkeillä koristellaan katuja.'));
add('G1-764',
  P('Mikä putoaa männystä?', 'w:tallkotte=(käpy) | su/ronnlov=(pihlajan lehti) | 1:feuilleErable=(vaahteran lehti)'),
  Q('Mitkä tulevat syksyllä keltaisiksi?', 'koivun lehdet | kuusen neulaset | männyn neulaset'),
  V(true, 'Puun voi tunnistaa lehdestä.'), V(true, 'Pihlajan marjat kelpaavat linnuille.'), V(false, 'Kävyt kasvavat vaahterassa.'), V(false, 'Lehtipuu kasvattaa uudet lehdet jouluksi.'));
add('G1-751',
  P('Mitä saamme lehmästä?', 'P:mjolk=(maitoa) | breakfast/boiled_egg=(munia) | breakfast/honey=(hunajaa)'),
  P('Mikä tulee kasvista?', 'vegetables/carrot=(porkkana) | breakfast/boiled_egg=(muna) | P:mjolk=(maito)'),
  V(true, 'Lampaan villasta voi neuloa lapaset.'), V(true, 'Voita tehdään maidon kermasta.'), V(false, 'Hunaja kasvaa puussa.'), V(false, 'Kana antaa meille villaa.'));
add('G1-898',
  P('Mikä on kova?', 'w:sten=(kivi) | w:kudde=(tyyny) | !ull=(villa)'),
  P('Mikä on sileä?', 'su/glas=(lasi) | !ull=(villa) | w:tallkotte=(käpy)'),
  V(true, 'Villa tuntuu pehmeältä.'), V(true, 'Kaksi eriväristä tavaraa voi olla yhtä kovia.'), V(false, 'Hiekkapaperi on sileää.'), V(false, 'Pehmeä ja karhea tarkoittavat samaa.'));
add('G1-014',
  P('Mikä eläin on vasikan emo?', 'farm animals/cow=(lehmä) | animals/horse=(hevonen) | animals/fox=(kettu)'),
  P('Mikä eläin on karitsan emo?', 'farm animals/sheep=(lammas) | animals/horse=(hevonen) | farm animals/cow=(lehmä)'),
  V(true, 'Kissan poikanen on pentu.'), V(true, 'Tipu kuoriutuu munasta.'), V(false, 'Kanan poikanen on pentu.'), V(false, 'Kukko munii munia.'));
add('G1-955',
  Q('Kylvit siemenen. Mitä teet heti sen jälkeen?', 'kastelen mullan | poimin hedelmän | kaadan ruukun tyhjäksi'),
  Q('Siemen on ollut mullassa viikon. Mitä nousee ensin esiin?', 'pieni taimi | valmis hedelmä | uusi siemen'),
  V(true, 'Siemen painetaan mullan sisään.'), V(true, 'Auringonkukka kasvaa pienestä siemenestä.'), V(false, 'Siemen itää nopeasti pakastimessa.'), V(false, 'Siemenen päälle kaadetaan ämpärillinen vettä.'));
add('G1-773',
  Q('Yksi viiva on yksi ääni. Montako ääntä laulu sai?', 'viisi | kolme | neljä', 'st:Laulu.5,Tanssi.3,Peli.4'),
  Q('Yksi viiva on yksi ääni. Mikä voitti?', 'pulla | omena | jäätelö', 'st:Pulla.7,Omena.5,Jäätelö.4'),
  V(true, 'Luokan kokouksessa kuunnellaan toisten ehdotuksia.'), V(true, 'Saat äänestää eri asiaa kuin kaverisi.'), V(false, 'Se, joka huutaa kovimmin, voittaa äänestyksen.'), V(false, 'Kun oma ehdotus häviää, pitää lähteä luokasta.'));
add('G1-766',
  Q('Mikä juhla on joulun ja pääsiäisen välissä?', 'laskiainen | juhannus | isänpäivä'),
  Q('Minkä päivän juhla on 6. joulukuuta?', 'itsenäisyyspäivän | uudenvuodenpäivän | äitienpäivän'),
  V(true, 'Äitienpäivä on toukokuussa.'), V(true, 'Samaa juhlaa voi viettää eri tavoin.'), V(false, 'Isänpäivä on kesälomalla.'), V(false, 'Joulu on heti juhannuksen jälkeen.'));
add('G1-958',
  Q('Mistä voit katsoa huomisen sään?', 'sääennusteesta | satukirjasta | vanhasta lehdestä'),
  Q('Haluat pelata uutta peliä. Mistä näet, sopiiko se sinulle?', 'ikärajasta | väristä | hinnasta'),
  V(true, 'Lehdessä on uutisia ja kuvia.'), V(true, 'Uutinen kertoo jostakin, mitä on tapahtunut.'), V(false, 'Radiosta voi katsoa kuvia.'), V(false, 'Kaikki pelit sopivat kaikenikäisille.'));
add('G1-670',
  Q('Omena maksaa 1 euron, leipä 3 euroa ja kirja 9 euroa. Mikä on kallein?', 'kirja | leipä | omena'),
  Q('Ostat pallon, joka maksaa 4 euroa. Annat 5 euroa. Paljonko saat takaisin?', 'yhden euron | neljä euroa | viisi euroa'),
  V(true, 'Kaksi viiden euron seteliä on kymmenen euroa.'), V(true, 'Halpa tarkoittaa, että hinta on pieni.'), V(false, 'Iso ilmapallo on kalliimpi kuin pieni kännykkä.'), V(false, 'Kymmenen euroa on vähemmän kuin seitsemän euroa.'));
add('G1-666',
  Q('Mikä näistä on palvelu?', 'hiusten leikkaaminen | sakset | hattu'),
  Q('Minkä tavaran voit ostaa kaupasta?', 'kengät | bussimatkan | uimatunnin'),
  V(true, 'Lääkärin työ on palvelu.'), V(true, 'Osa kaupan tavaroista on tehty kaukana.'), V(false, 'Bussimatkan voi viedä kotiin kassissa.'), V(false, 'Parturi myy asiakkaalle hiuksia.'));
return T;
};
