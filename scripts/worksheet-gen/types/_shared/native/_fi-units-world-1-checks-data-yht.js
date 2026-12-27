/** _fi-units-world-1-checks-data-yht.js: the questions of the kartoitukset yhteiskunta and katsomusaineet, 1. luokka (see _fi-units-world-1-checks-data.js). No question asks what a child believes, feels or how its own family lives. */
'use strict';
module.exports = ({ V, P, Q }) => {
const T = {}, add = (id, ...items) => { T[id] = items; };

/* 1 Meidän luokka */
add('G1-653',
  P('Missä peseydytään ennen veteen menoa?', '!svommehall=(uimahallissa) | P:bibliotek=(kirjastossa) | c:skog=(metsässä)'),
  P('Missä puhutaan hiljaa?', 'P:bibliotek=(kirjastossa) | k:fotboll=(pelikentällä) | c:skog=(metsässä)'),
  P('Missä kiinnitetään turvavyö?', 'vehicles/car=(autossa) | P:bibliotek=(kirjastossa) | k:fotboll=(pelikentällä)'),
  P('Missä katsotaan ensin molempiin suuntiin?', '!kryssfelt=(suojatien reunassa) | P:bibliotek=(kirjastossa) | !svommehall=(uimahallissa)'),
  V(true, 'Luokan säännöt koskevat myös aikuisia.'), V(true, 'Eri paikoissa on eri sääntöjä.'), V(false, 'Uimahallissa on turvallista juosta.'), V(false, 'Bussissa voi seistä penkillä.'));
add('G1-836',
  P('Kaveri kaatui. Mitä teet?', 'k:hjalpupp=(autan hänet ylös) | k:skrattar=(nauran) | k:knuffar=(tönin)'),
  P('Haluat mukaan leikkiin. Mitä teet?', 'k:fraga=(kysyn, saanko tulla) | k:river=(rikon rakennelman) | k:knuffar=(tönin)'),
  P('Kaksi lasta haluaa saman asian. Kumpi on hyvä ratkaisu?', 'k:delar=(he jakavat) | 6:sol-tire=(he kiskovat)'),
  P('Yhdellä lapsella ei ole leikkikaveria. Mitä teet?', 'k:bjuder=(pyydän mukaan) | k:skrattar=(nauran)'),
  V(true, 'Riidan jälkeen voi taas olla kavereita.'), V(true, 'Riidassa kumpikin saa kertoa, mitä tapahtui.'), V(false, 'Riidassa on oikeassa se, joka huutaa kovimmin.'), V(false, 'Vieraalle lapselle saa olla ilkeä.'));
add('G1-837',
  P('Luokassa on kova melu. Mikä auttaa?', 'w:horselkapor=(kuulosuojaimet) | o:lupp=(suurennuslasi) | toys/ball=(pallo)'),
  P('Kirjaimet ovat hyvin pieniä. Mikä auttaa näkemään ne?', 'o:lupp=(suurennuslasi) | w:horselkapor=(kuulosuojaimet) | !triangel=(triangeli)'),
  P('Mikä lukee tarinan sinulle ääneen?', 'w:ljudbok=(äänikirja) | o:lupp=(suurennuslasi) | toys/ball=(pallo)'),
  P('Olet istunut kauan, ja jalat haluavat liikkua. Mikä auttaa?', '!tauko=(pieni tauko ulkona) | !langtekst=(pitkä teksti)'),
  V(true, 'Avun pyytäminen on hyvä tapa oppia.'), V(true, 'Toinen oppii katsomalla ja toinen kokeilemalla.'), V(false, 'Äänikirjan kuunteleminen on huijaamista.'), V(false, 'Hyvä oppija ei tee virheitä.'));
add('G1-773',
  P('Yksi viiva on yksi ääni. Mikä voitti?', 'winter/skiing=(hiihto) | k:saga=(satuhetki) | bakery/bun=(leivonta)', 'st:hiihto.6,satuhetki.4,leivonta.3'),
  P('Yksi viiva on yksi ääni. Mikä sai vähiten ääniä?', '!luistimet=(luistelu) | toys/teddy_bear=(lelupäivä) | clothing/swimsuit=(uinti)', 'st:uinti.7,lelupäivä.5,luistelu.2'),
  P('Yksi viiva on yksi ääni. Mikä voitti?', 'music/drum=(musiikki) | classroom/scissors=(askartelu) | toys/kite=(leijat)', 'st:askartelu.5,leijat.4,musiikki.7'),
  P('Yksi viiva on yksi ääni. Mikä sai vähiten ääniä?', 'animals/fox=(kettu) | forest creatures/bear=(karhu) | animals/moose=(hirvi)', 'st:karhu.6,kettu.3,hirvi.5'),
  V(true, 'Jokainen oppilas äänestää kerran.'), V(true, 'Oppilas saa tehdä ehdotuksen.'), V(false, 'Opettajan ääni lasketaan viiteen kertaan.'), V(false, 'Se, joka häviää, saa äänestää uudelleen.'));
add('G1-654',
  P('Kaveri itkee. Kumpi on auttavaista?', 'k:trostar=(lohdutan) | k:skrattar=(nauran)'),
  P('Lapsilla on yksi yhteinen keinu. Mikä on reilua?', 'k:b6=(odottaa vuoroa) | k:b1=(riidellä keinusta) | k:knuffar=(tönäistä toinen pois)'),
  Q('Rikoit vahingossa kaverin kynän. Mikä on rehellistä?', 'Kerron sen hänelle. | Piilotan kynän. | Syytän toista.'),
  Q('Kuka on auttavainen?', 'se, joka kantaa toisen laukkua | se, joka ohittaa jonon | se, joka vie toisen paikan'),
  V(true, 'Joskus toinen tarvitsee enemmän apua kuin toinen.'), V(true, 'Rehellinen kertoo, mitä tapahtui.'), V(false, 'Reilua on, että isoin saa eniten.'), V(false, 'Huijaaminen on reilua, jos voittaa.'));
add('G1-043',
  P('Mihin lapsella on oikeus?', 'su/recht-bildung=(käydä koulua) | su/platt-tv=(saada iso televisio) | toys/car=(saada leikkiauto)'),
  P('Mikä on toive eikä oikeus?', 'toys/kite=(leija) | P:lunch=(ruoka) | k:hemmasjuk=(hoito, kun on sairas)'),
  Q('Kenen pitää huolehtia lapsen oikeuksista?', 'aikuisten | lemmikkien | lasten itse'),
  Q('Missä kuussa on lapsen oikeuksien päivä?', 'marraskuussa | heinäkuussa | tammikuussa'),
  V(true, 'Lapsella on oikeus leikkiä.'), V(true, 'Lapsen mielipidettä pitää kuunnella.'), V(false, 'Oikeudet saa vasta aikuisena.'), V(false, 'Oikeudet menettää, jos unohtaa läksyn.'));

/* 2 Perhe, suku ja vanha aika: only the made-up family and the past */
add('G1-756',
  P('Mitä elämässä tapahtuu ensin?', '6:age-bebe=(vauva syntyy) | 6:age-marche=(lapsi oppii kävelemään) | !koulunalku=(koulu alkaa)'),
  P('Mitä vastasyntynyt vauva osaa?', '6:age-bebe=(nukkua ja juoda maitoa) | k:cyklar=(pyöräillä) | c:springa=(juosta)'),
  P('Mikä näistä tapahtuu elämässä viimeisenä?', '!koulunalku=(koulu alkaa) | 6:age-bebe=(vauva syntyy) | 6:age-quatrepattes=(vauva oppii konttaamaan)'),
  Q('Mikä näyttää elämän tapahtumat järjestyksessä?', 'aikajana | hyppynaru | lukujärjestys'),
  V(true, 'Toinen lapsi oppii kävelemään aiemmin kuin toinen.'), V(true, 'Vanhin tapahtuma on aikajanan alussa.'), V(false, 'Vauva käy koulua ennen kuin oppii kävelemään.'), V(false, 'Syntymä on aikajanan lopussa.'));
add('G1-385',
  P('Kuka on vanhin?', 'fam:elder.f=(isoäiti) | fam:adult.f=(äiti) | fam:child.f=(tytär)'),
  P('Kuka on nuorin?', 'fam:child.m=(poika) | fam:adult.m=(isä) | fam:elder.m=(isoisä)'),
  Q('Kuka on äidin äiti?', 'isoäiti | täti | serkku'),
  Q('Kuka on äidin veli?', 'eno | isoisä | serkku'),
  V(true, 'Isovanhemmat ovat joskus olleet lapsia.'), V(true, 'Isän veljeä sanotaan sedäksi.'), V(false, 'Lapset ovat suvun vanhin sukupolvi.'), V(false, 'Serkku tarkoittaa samaa kuin isoisä.'));
add('G1-658',
  P('Mitä koululainen käytti sata vuotta sitten?', '1:ardoise=(kivitaulua) | su/tablet-klick=(tablettia) | w:laptop=(tietokonetta)'),
  P('Mikä lämmitti luokkaa sata vuotta sitten?', '1:poele=(puu-uuni) | classroom/whiteboard=(valkotaulu) | w:laptop=(tietokone)'),
  P('Mikä on koulussa uutta?', 'w:laptop=(tietokone) | 1:pupitre=(pulpetti) | 1:porteplume=(mustekynä)'),
  P('Minkä lelun lapsi teki itse sata vuotta sitten?', '!kapylehma=(käpylehmän) | toys/car=(leikkiauton) | su/tablet-klick=(tabletin)'),
  V(true, 'Osa lapsista hiihti ennen kouluun.'), V(true, 'Kiertokoulu muutti kylästä toiseen.'), V(false, 'Sata vuotta sitten koulussa katsottiin videoita.'), V(false, 'Ennen vanhaan lapset eivät leikkineet.'));
add('G1-022',
  P('Missä pyykki pestiin sata vuotta sitten?', 'w:tvattbalja=(soikossa) | w:tvattmaskin=(pesukoneessa) | around the house/dishwasher=(astianpesukoneessa)'),
  P('Vanhassa tuvassa ei ollut sähköä. Mikä antoi valoa?', 'w:fotogen=(öljylamppu) | w:taklampa=(kattolamppu) | su/platt-tv=(televisio)'),
  Q('Mistä vesi haettiin sata vuotta sitten?', 'kaivosta | hanasta | kaupasta'),
  Q('Millä kylään päästiin talvella sata vuotta sitten?', 'hevosella | lentokoneella | metrolla'),
  V(true, 'Sata vuotta sitten vesi kannettiin tupaan ämpärillä.'), V(true, 'Vanhassa tuvassa puusohvalla sekä istuttiin että nukuttiin.'), V(false, 'Sata vuotta sitten ruoka lämmitettiin mikrossa.'), V(false, 'Vanhassa tuvassa kaivo oli keskellä lattiaa.'));

/* 3 Itsenäisyyspäivä, Lucia ja joulu */
add('G1-766',
  P('Mikä juhla on joulukuussa?', 'su/jul-stall=(joulu) | su/juhannuskokko=(juhannus) | su/vappumunkki=(vappu)'),
  P('Mikä juhla on kesällä?', 'su/juhannuskokko=(juhannus) | !laskiaispulla=(laskiainen) | su/kaksi-kynttilaa=(itsenäisyyspäivä)'),
  V(true, 'Tammikuussa alkaa uusi vuosi.'), V(true, 'Pääsiäisen päivä vaihtelee eri vuosina.'), V(false, 'Vappu on keskellä talvea.'), V(false, 'Kaikki perheet juhlivat samoja juhlia.'));
add('G1-044',
  P('Mitä itsenäisyyspäivän iltana pannaan ikkunalle?', 'su/kaksi-kynttilaa=(kaksi kynttilää) | !adventslys=(neljä kynttilää) | su/luciakrona=(kynttiläkruunu)'),
  P('Mikä lippu nostetaan itsenäisyyspäivänä?', 'w:flFinland=(Suomen lippu) | w:flSverige=(Ruotsin lippu) | w:flNorge=(Norjan lippu)'),
  Q('Missä kuussa on Suomen itsenäisyyspäivä?', 'joulukuussa | toukokuussa | elokuussa'),
  Q('Mikä on Suomen kansallislaulu?', 'Maamme | Ihahaa | Tuiki, tuiki, tähtönen'),
  V(true, 'Suomi on ollut itsenäinen yli sata vuotta.'), V(true, 'Itsenäinen maa päättää itse asioistaan.'), V(false, 'Suomi täyttää tänä vuonna kymmenen vuotta.'), V(false, 'Suomessa on kuningas.'));
add('G1-028',
  P('Mikä on Suomen kansalliseläin?', 'forest creatures/bear=(karhu) | animals/moose=(hirvi) | animals/fox=(kettu)'),
  P('Mikä on Suomen kansallislintu?', 'su/laulujoutsen=(laulujoutsen) | !varis=(varis) | w:talgoxe=(talitiainen)'),
  P('Mikä on Suomen kansalliskukka?', '!kielo=(kielo) | su/tussilago=(leskenlehti) | flowers/sunflower=(auringonkukka)'),
  P('Mikä on Suomen lippu?', 'w:flFinland=(Suomen lippu) | w:flIsland=(Islannin lippu) | w:flNorge=(Norjan lippu)'),
  V(true, 'Suomen lipussa on kaksi väriä.'), V(true, 'Lippu nostetaan salkoon aamulla.'), V(false, 'Suomen lipun risti on punainen.'), V(false, 'Lippu jätetään salkoon koko viikoksi.'));
add('G1-775',
  P('Mitkä kynttilät kertovat, että joulua odotetaan?', '!adventslys=(adventtikynttilät) | su/geburtstagstorte=(syntymäpäiväkakun kynttilät) | su/kaksi-kynttilaa=(itsenäisyyspäivän kynttilät)'),
  P('Mitä Lucialla on päässä?', 'su/luciakrona=(kynttiläkruunu) | w:keps=(lippis) | !ylioppilaslakki=(ylioppilaslakki)'),
  P('Mikä kuva näyttää Lucia-kulkueen?', 'su/luciatag=(Lucia-kulkue) | !pulkkamaki=(pulkkamäki) | su/juhannuskokko=(kokko)'),
  Q('Missä kaupungissa joulurauha julistetaan?', 'Turussa | Oulussa | Rovaniemellä'),
  V(true, 'Adventti on joulun odotusta.'), V(true, 'Joissakin perheissä ei vietetä joulua.'), V(false, 'Lucian päivä on kesällä.'), V(false, 'Joulurauha julistetaan uutenavuotena.'));
add('G1-776',
  P('Ketkä vartioivat kertomuksessa lampaita?', 'su/jul-herdar=(paimenet) | su/jul-visemannen=(tietäjät)'),
  P('Mitä tietäjät seurasivat kertomuksessa?', 'christmas/star=(tähteä) | o:manen=(kuuta) | o:sol=(aurinkoa)'),
  V(true, 'Kertomuksessa matkustetaan Betlehemiin.'), V(true, 'Kristityt kertovat tämän kertomuksen jouluna.'), V(false, 'Kertomuksessa vauva syntyy linnassa.'), V(false, 'Kertomus loppuu ennen kuin vauva syntyy.'));
add('G2-910',
  P('Mikä kuva kuuluu nouruziin?', '!nouruz=(nouruzpöytä) | !juletre=(joulukuusi) | su/juhannuskokko=(juhannuskokko)'),
  P('Mikä kuuluu kiinalaiseen uuteenvuoteen?', '!punalyhty=(punainen lyhty) | !juletre=(joulukuusi) | !laskiaispulla=(laskiaispulla)'),
  V(true, 'Nouruz on keväällä.'), V(true, 'Uuttavuotta juhlitaan maailmalla eri päivinä.'), V(false, 'Nouruzia vietetään vain Suomessa.'), V(false, 'Kiinalainen uusivuosi on juhannuksena.'));

/* 4 Media, raha ja omat valinnat (from here on a few words too) */
add('G1-958',
  P('Mitä kuunnellaan ilman kuvaa?', 'su/radio=(radiota) | su/platt-tv=(televisiota) | su/kinderzeitschrift=(lehteä)'),
  P('Mitä luetaan paperilta?', 'su/kinderzeitschrift=(lehteä) | su/radio=(radiota) | w:ljudbok=(äänikirjaa)'),
  V(true, 'Kirjakin on mediaa.'), V(true, 'Kirkas näyttö voi viivyttää nukahtamista.'), V(false, 'Uni on parasta, kun näyttö on päällä.'), V(false, 'Tabletilla ei voi lukea kirjaa.'));
add('G1-757',
  Q('Mikä voi tapahtua oikeasti?', 'Ilves hiipii metsässä. | Ilves ajaa bussia. | Ilves laulaa radiossa.'),
  Q('Mikä on satua?', 'Kivi kertoo vitsin. | Kivi vajoaa veteen. | Kivi on kova.'),
  Q('Luet oudon jutun. Mistä voit tarkistaa sen?', 'tietokirjasta | satukirjasta | laulukirjasta'),
  Q('Mistä tunnistaa sadun?', 'Siinä eläin puhuu. | Siinä on sivuja. | Siinä on kuvia.'),
  V(true, 'Koneella voi tehdä kuvan, joka ei ole totta.'), V(true, 'Satu on keksitty.'), V(false, 'Netissä oleva kuva on varmasti totta.'), V(false, 'Tietokirjan asiat on keksitty.'));
add('G1-670',
  Q('Omena maksaa 2 euroa ja leipä 5 euroa. Kumpi on halvempi?', 'omena | leipä'),
  Q('Kirja maksaa 4 euroa ja pallo 3 euroa. Kumpi on kalliimpi?', 'kirja | pallo'),
  V(true, 'Hintalappu kertoo, paljonko tavara maksaa.'), V(true, 'Viiden euron seteli on enemmän kuin kaksi euroa.'), V(false, 'Kolme yhden euron kolikkoa on viisi euroa.'), V(false, 'Yksi euro on kymmenen senttiä.'));
add('G1-666',
  Q('Mikä on palvelu?', 'pyörän huolto | pyörän kello | pyöräilykypärä'),
  Q('Mikä on tavara?', 'sateenvarjo | uimaopetus | ikkunanpesu'),
  V(true, 'Kirjasto on yhteinen palvelu.'), V(true, 'Tavaran voi viedä kotiin.'), V(false, 'Bussimatkan voi panna laatikkoon.'), V(false, 'Palvelu tarkoittaa isoa tavaraa.'));
add('G1-668',
  Q('Lapsi säästää 2 euroa viikossa. Paljonko hänellä on kolmen viikon jälkeen?', '6 euroa | 5 euroa | 2 euroa'),
  Q('Lapsi säästää 3 euroa viikossa. Paljonko hänellä on kahden viikon jälkeen?', '6 euroa | 3 euroa | 5 euroa'),
  Q('Lapsi säästää 5 euroa viikossa. Paljonko hänellä on kahden viikon jälkeen?', '10 euroa | 7 euroa | 5 euroa'),
  Q('Lapsi säästää 2 euroa viikossa. Paljonko hänellä on neljän viikon jälkeen?', '8 euroa | 6 euroa | 4 euroa'),
  V(true, 'Säästäjä panee rahaa talteen.'), V(true, 'Osa toiveista ei maksa mitään.'), V(false, 'Säästöt kasvavat, kun rahan käyttää heti.'), V(false, 'Mainoksen tavara on pakko ostaa.'));

/* 5 Ihmettelemme yhdessä: which story is told by whom, and a building. Never what a child believes or thinks */
add('G1-980',
  P('Mikä kuva kuuluu Kalevalan kertomukseen?', '!sotkanmuna=(linnun muna) | !lotus=(lootuksenkukka) | !smell=(alkuräjähdys)'),
  P('Mikä kuva kuuluu siihen, mitä tutkijat kertovat?', '!smell=(alkuräjähdys) | !sotkanmuna=(linnun muna) | !lotus=(lootuksenkukka)'),
  P('Mikä kuva kuuluu hindujen kertomukseen Brahmasta?', '!lotus=(lootuksenkukka) | !smell=(alkuräjähdys) | !sotkanmuna=(linnun muna)'),
  Q('Kuka kertoo, että Jumala loi maailman?', 'kristityt ja juutalaiset | tähtitutkijat | Kalevala'),
  V(true, 'Maailman synnystä kerrotaan monta kertomusta.'), V(true, 'Kalevalassa on vanhoja runoja.'), V(false, 'Tutkijat olivat paikalla, kun maailma syntyi.'), V(false, 'Kalevala kirjoitettiin viime vuonna.'));
add('G1-046',
  P('Mikä soitin on monessa kirkossa?', '!urut=(urut) | music/drum=(rumpu) | !triangel=(triangeli)'),
  P('Mikä soi korkealla tornissa?', 'su/kyrkklocka=(suuri kello) | !ovikello=(ovikello) | o:visselpipa=(pilli)'),
  P('Mikä näistä on alttari?', 'su/altare=(alttari) | su/predikstol=(saarnatuoli) | su/dopfunt=(kastemalja)'),
  P('Mikä näistä on hautakivi?', 'su/gravsten=(hautakivi) | su/altare=(alttari) | su/dopfunt=(kastemalja)'),
  Q('Mikä on tsasouna?', 'ortodoksien rukoushuone | kirkon torni | vanha soitin'),
  Q('Miten hautausmaalla kuljetaan?', 'rauhallisesti | kilpaa juosten | pyörällä ajaen'),
  V(true, 'Muslimit rukoilevat moskeijassa.'), V(true, 'Kirkkoon voi tulla katselemaan.'), V(true, 'Hautakivestä voi lukea nimen.'), V(false, 'Kirkossa on tapana huutaa.'), V(false, 'Synagoga on kristittyjen kirkko.'), V(false, 'Kirkko on auki vain jouluna.'));

/* 6 Kevään juhlat */
add('G1-047',
  P('Mitä moni syö laskiaisena?', '!laskiaispulla=(laskiaispullaa) | !mammi=(mämmiä) | christmas/gingerbread=(piparkakkuja)'),
  P('Mitä laskiaisena tehdään ulkona?', '!pulkkamaki=(lasketaan mäkeä) | su/juhannuskokko=(poltetaan kokkoa) | w:pallkrage=(istutetaan kasveja)'),
  P('Millä suojaat pään pulkkamäessä?', '!makikypara=(kypärällä) | su/luciakrona=(kynttiläkruunulla) | w:keps=(lippiksellä)'),
  P('Mistä mäki kävellään ylös?', '!ylosreunaa=(mäen reunasta) | !keskellamakea=(keskeltä mäkeä)'),
  V(true, 'Laskiainen on ennen pääsiäistä.'), V(true, 'Alas lasketaan, kun mäki on tyhjä.'), V(false, 'Laskiainen on elokuussa.'), V(false, 'Hyvä pulkkamäki loppuu autotielle.'));
add('G1-024',
  P('Mitä moni syö pääsiäisenä?', '!mammi=(mämmiä) | christmas/gingerbread=(piparkakkuja) | su/vappumunkki=(vappumunkkeja)'),
  P('Mitä virpojalla on kädessä?', '!virpomisvitsa=(koristeltu oksa) | !punalyhty=(punainen lyhty) | christmas/present=(joululahja)'),
  V(true, 'Pääsiäinen on kristityille tärkeä juhla.'), V(true, 'Rairuoho kasvaa siemenistä.'), V(false, 'Pääsiäinen on syksyllä.'), V(false, 'Kertomuksessa Jeesus ratsastaa kamelilla.'));
add('G1-023',
  P('Mitä juhlaa vietetään, kun ramadan päättyy?', 'c:idfest=(id) | su/jul-stall=(joulu) | su/juhannuskokko=(juhannus)'),
  P('Milloin paastoava aikuinen syö?', 'o:manen=(kun on ilta) | o:sol=(keskellä päivää)'),
  Q('Kuinka kauan ramadan kestää?', 'kuukauden | yhden päivän | koko vuoden'),
  Q('Mitä moni toivottaa, kun ramadan on ohi?', 'Id mubarak! | Hyvää joulua! | Hauskaa vappua!'),
  V(true, 'Pienen lapsen ei tarvitse paastota.'), V(true, 'Ramadanin aika siirtyy vuosittain.'), V(false, 'Ramadan kestää yhden päivän.'), V(false, 'Paastoava aikuinen syö lounaan keskipäivällä.'));
add('G1-983',
  Q('Miksi kameli itki kertomuksessa?', 'Se oli väsynyt. | Se oli eksynyt. | Se pelkäsi vettä.'),
  P('Millainen kameli on silittämisen jälkeen?', '!kamelrolig=(rauhallinen) | !kamel1=(surullinen)'),
  V(true, 'Muslimit kertovat kertomusta kamelista.'), V(true, 'Moni muslimi ei piirrä Muhammadia.'), V(false, 'Kertomuksen kameli asuu metsässä.'), V(false, 'Muhammad suuttuu kertomuksessa kamelille.'));
add('G1-984',
  P('Miten joutsenen käy lopussa?', '!svane4=(se lentää) | !svane1=(siihen osuu nuoli) | !svane3=(pojat kysyvät neuvoa)'),
  Q('Mitä Siddhartha tekee joutsenelle?', 'Hän hoitaa sitä. | Hän myy sen. | Hän piilottaa sen.'),
  V(true, 'Buddhalaiset kertovat kertomusta joutsenesta.'), V(true, 'Pojat olivat joutsenesta eri mieltä.'), V(false, 'Siddhartha ampui nuolen.'), V(false, 'Joutsen jää kertomuksen lopussa häkkiin.'));
add('G1-026',
  P('Mikä kuuluu juhannukseen?', 'su/juhannuskokko=(kokko) | su/vappumunkki=(vappumunkki) | !mammi=(mämmi)'),
  P('Mikä kuuluu vappuun?', '!ylioppilaslakki=(ylioppilaslakki) | !mammi=(mämmi) | su/kaksi-kynttilaa=(kaksi kynttilää)'),
  P('Mitä vietetään, kun koulu loppuu kesäksi?', '!kevatjuhla=(kevätjuhlaa) | su/jul-stall=(joulua) | !pulkkamaki=(laskiaista)'),
  Q('Mikä juhla on toukokuun ensimmäinen päivä?', 'vappu | juhannus | laskiainen'),
  V(true, 'Äitienpäiväkortin voi antaa muullekin tärkeälle aikuiselle.'), V(true, 'Suomessa juhannusyö on valoisa.'), V(false, 'Kokko poltetaan metsäpalovaroituksen aikana.'), V(false, 'Koulun kesäloma alkaa ennen vappua.'));
return T;
};
