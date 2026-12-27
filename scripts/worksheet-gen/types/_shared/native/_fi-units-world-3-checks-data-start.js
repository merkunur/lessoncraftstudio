/** _fi-units-world-3-checks-data-start.js: new questions on 2. luokka for the kartoitukset at the beginning of 3. luokka (batch fi-units-world-3, 2026-12-27). The types have cards of their own from
 *  2. luokka (_fi-units-world-2-checks-data.js); fi.units-world-3-checks.js sets these behind them on the check page, so that August asks nothing a child has answered before. */
'use strict';
module.exports = ({ V, Q }) => {
const T = {}, add = (id, ...items) => { T[id] = items; };
add('G2-380',
  Q('Siilillä on piikit. Mihin se tarvitsee niitä?', 'suojautumiseen | syömiseen | kaivamiseen'),
  Q('Tikalla on kova ja terävä nokka. Mitä hyötyä siitä on?', 'Se saa hyönteisiä puun sisältä. | Se kuulee paremmin. | Se pysyy lämpimänä.'),
  V(true, 'Hylkeen rasvakerros pitää sen lämpimänä kylmässä vedessä.'), V(true, 'Pöllö löytää hiiren pimeässä kuulonsa avulla.'), V(false, 'Kala tarvitsee eviä hengittämiseen.'), V(false, 'Orava käyttää häntäänsä pähkinän avaamiseen.'));
add('G2-684',
  Q('Löydät pihalta tulitikkuja. Mitä teet?', 'vien ne aikuiselle | sytytän yhden | panen ne taskuun'),
  Q('Mihin tulta tarvitaan retkellä?', 'ruoan lämmittämiseen | veden jäähdyttämiseen | teltan kasteluun'),
  V(true, 'Nuotiopaikalta lähdetään vasta, kun hiillos on sammunut.'), V(true, 'Kynttilä asetetaan kauas verhosta.'), V(false, 'Lapsi saa sytyttää takan, jos aikuinen nukkuu.'), V(false, 'Palovaroittimesta otetaan paristo pois, kun se piippaa ruoanlaitossa.'));
add('G2-682',
  Q('Puhallat ilmapalloon. Mitä pallon sisällä on?', 'ilmaa | vettä | ei mitään'),
  Q('Lippu liehuu tangossa. Mikä sitä liikuttaa?', 'liikkuva ilma | auringon valo | lipun väri'),
  V(true, 'Ilmaa on ympärillämme, vaikka emme näe sitä.'), V(true, 'Pyörän rengas pysyy kovana ilman avulla.'), V(false, 'Sisällä talossa ei ole ilmaa.'), V(false, 'Täysi ja tyhjä ilmapallo ovat yhtä isoja.'));
add('G2-858',
  Q('Potkukelkka on paikallaan. Miten saat sen liikkeelle?', 'työnnän sitä | odotan hetken | puhun sille'),
  Q('Mitä teet köydelle köydenvedossa?', 'vedän sitä | työnnän sitä | puristan sen palloksi'),
  V(true, 'Liikkuva pallo muuttaa suuntaa, kun se osuu seinään.'), V(true, 'Täyttä ostoskärryä on raskaampi työntää kuin tyhjää.'), V(false, 'Pallo lähtee itse liikkeelle tasaisella lattialla.'), V(false, 'Kumilenkki pysyy samanlaisena, kun sitä vedetään.'));
add('G2-365',
  Q('Mikä on oikea järjestys?', 'muna, toukka, kotelo, perhonen | toukka, muna, perhonen, kotelo | kotelo, muna, perhonen, toukka'),
  Q('Mitä nuijapäältä katoaa, kun siitä tulee sammakko?', 'pyrstö | jalat | silmät'),
  V(true, 'Sammakko kutee keväällä veteen.'), V(true, 'Perhosen toukka syö paljon lehtiä.'), V(false, 'Pieni perhonen kasvaa isoksi perhoseksi.'), V(false, 'Nuijapää hyppii nurmikolla.'));
add('G2-588',
  Q('Maan kapea kärki työntyy veteen. Mikä paikka se on?', 'niemi | lahti | saari'),
  Q('Mitä on saaren ympärillä?', 'vettä | metsää | peltoa'),
  V(true, 'Lahti on vettä, jonka ympärillä on maata monella puolella.'), V(true, 'Joki virtaa mäeltä alaspäin.'), V(false, 'Järven ympärillä on vettä joka puolella.'), V(false, 'Pienoismalli on yhtä suuri kuin oikea maisema.'));
add('G2-757',
  Q('Kuka kerää kaupungin roskikset tyhjiksi?', 'jäteauton kuljettaja | kirjastonhoitaja | postinjakaja'),
  Q('Haluat lainata kirjan. Minne menet?', 'kirjastoon | postiin | terveyskeskukseen'),
  V(true, 'Kaupunki tarvitsee monenlaisia ammatteja.'), V(true, 'Palomies auttaa muulloinkin kuin tulipalossa.'), V(false, 'Lumen auraaminen kuuluu koululaisille.'), V(false, 'Hammaslääkäri korjaa autoja.'));
add('G2-033',
  Q('Millä koulussa laskettiin sata vuotta sitten?', 'helmitaululla | laskimella | tabletilla'),
  Q('Mikä luokassa oli jo sata vuotta sitten?', 'liitutaulu | näyttötaulu | tietokone'),
  V(true, 'Sata vuotta sitten koulumatka kuljettiin usein jalan.'), V(true, 'Sata vuotta sitten samassa luokassa saattoi olla monen ikäisiä lapsia.'), V(false, 'Sata vuotta sitten oppilaat katsoivat koulussa videoita.'), V(false, 'Sata vuotta sitten oppilailla oli puhelin repussa.'));
add('G2-620',
  Q('Mihin aikaan vuodesta Luciaa juhlitaan?', 'joulukuussa | toukokuussa | elokuussa'),
  Q('Mitä monissa syksyn ja talven juhlissa sytytetään?', 'kynttilöitä | kokko rannalla | nuotio metsässä'),
  V(true, 'Pyhäinpäivänä monella haudalla palaa kynttilä.'), V(true, 'Syksyllä illat pimenevät nopeasti.'), V(false, 'Adventti on keskellä kesää.'), V(false, 'Itsenäisyyspäivää vietetään keväällä.'));
add('G2-676',
  Q('Sinulla on 6 euroa. Lehti maksaa 4 euroa. Paljonko jää?', '2 euroa | 4 euroa | 10 euroa'),
  Q('Säästät 3 euroa viikossa. Paljonko sinulla on neljän viikon päästä?', '12 euroa | 7 euroa | 9 euroa'),
  V(true, 'Kun säästää, voi ostaa myöhemmin jotakin kalliimpaa.'), V(true, 'Rahan voi käyttää vain kerran.'), V(false, 'Pankkikortilla voi maksaa, vaikka tilillä ei ole rahaa.'), V(false, 'Kolme euroa riittää viiden euron leluun.'));
add('G2-370',
  Q('Mikä näistä on suurin?', 'Eurooppa | Suomi | Helsinki'),
  Q('Missä maanosassa pingviinit elävät jäällä?', 'Etelämantereella | Euroopassa | Pohjois-Amerikassa'),
  V(true, 'Australia on kaukana Suomesta.'), V(true, 'Maapallo on pallon muotoinen.'), V(false, 'Maapallolla on enemmän maata kuin merta.'), V(false, 'Ruotsi on eri maanosassa kuin Suomi.'));
return T;
};
