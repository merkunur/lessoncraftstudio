/**
 * _fi-world-2y-facts.js: the facts of batch fi-world-2y, apart from the banks. FACTS: [page]['kind|heading'][question] = 'right~wrong/wrong' ('a|b' = both can be
 * right, on different copies), read one by one by the author on 2026-12-24 and 25 against stage-p/fi/world-2y/SOURCES.md; SEQ: the order of things (one of the
 * lists); PLACE: where the letter of a thing stands in the big drawing. A question that is not here fails the gate: nobody has read it.
 */
'use strict';
const FACTS = {
 "G2-614": {
  "tf|Sopiiko tämä luokkasopimukseen? Ympyröi kyllä tai ei.": {
   "Annamme muille työrauhan.": "kyllä~ei",
   "Nopein saa päättää kaikesta.": "ei~kyllä",
   "Autamme, kun joku pyytää apua.": "kyllä~ei",
   "Otamme kaikki mukaan leikkiin.": "kyllä~ei",
   "Se päättää, joka huutaa kovimmin.": "ei~kyllä",
   "Vain parhaat pelaajat saavat pelata.": "ei~kyllä",
   "Kuuntelemme, kun toinen puhuu.": "kyllä~ei",
   "Nauramme, jos joku vastaa väärin.": "ei~kyllä",
   "Pyydämme anteeksi, jos loukkaamme.": "kyllä~ei",
   "Kysymme luvan, ennen kuin lainaamme.": "kyllä~ei",
   "Uusi oppilas jätetään leikin ulkopuolelle.": "ei~kyllä",
   "Otamme toisen kynän salaa.": "ei~kyllä"
  },
  "sort|Onko se mielipide vai sääntö? Rastita.": {
   "Sininen on kaunein väri.": "mielipide~sääntö",
   "Ruokalassa syödään rauhassa.": "sääntö~mielipide",
   "Välitunnilla ollaan koulun pihalla.": "sääntö~mielipide",
   "Välitunti on liian lyhyt.": "mielipide~sääntö",
   "Matikka on mukavinta.": "mielipide~sääntö",
   "Talvi on hauskempi kuin kesä.": "mielipide~sääntö",
   "Kissa on paras lemmikki.": "mielipide~sääntö",
   "Kirjaston kirja palautetaan ajoissa.": "sääntö~mielipide",
   "Puhelin on koulupäivän ajan repussa.": "sääntö~mielipide",
   "Käytävässä kävellään.": "sääntö~mielipide"
  },
  "ask|Mikä on hyvä tapa? Rastita.": {
   "Joku rikkoo sopimusta ensimmäistä kertaa. Mitä sanot?": "Muistatko, mitä sovimme?~Nyt sopimus ei enää koske ketään./Sitten minäkin saan rikkoa sitä.",
   "Yksi lapsi ei uskalla kertoa mielipidettään. Mikä auttaa?": "Hän voi kirjoittaa sen lapulle.~Muut päättävät hänen puolestaan./Kaikki tuijottavat häntä ja odottavat.",
   "Kaikki puhuvat yhtä aikaa. Mikä auttaa?": "Puhumme vuorotellen.~Puhumme vielä kovempaa./Lähdemme pois kesken kaiken.",
   "Muut eivät valitse ehdotustasi. Mitä teet?": "Noudatan sitä, mitä sovimme.~Teen kuitenkin oman mieleni mukaan./En enää ikinä ehdota mitään.",
   "Olet eri mieltä kuin kaverisi. Mitä sanot?": "Minä ajattelen toisin.~Sinä et ymmärrä mitään./En kuuntele sinua enää.",
   "Aino haluaa hiljaisen lukuhetken, Leevi haluaa musiikkia. Mitä luokka voi tehdä?": "Kokeillaan kumpaakin vuorotellen.~Vain Leevi saa valita, koska hän on vanhempi./Kumpikaan ei saa ehdottaa enää mitään."
  },
  "ask|Rastita.": {
   "Miksi luokka tarvitsi sopimuksen?": "Osa ei saanut työrauhaa.~Kaikki olivat valmiita yhtä aikaa./Kukaan ei halunnut enää laskea.",
   "Miten kahdesta ehdotuksesta tuli yksi sopimus?": "Siihen mahtuivat molemmat.~Venla luopui omastaan./Opettaja arpoi toisen.",
   "Mitä pallovastaava luultavasti tekee?": "Hän tuo pallot takaisin sisään.~Hän päättää, kuka saa pelata./Hän ostaa luokalle uudet pallot.",
   "Mitä Mikael teki hyvin?": "Hän suostui yhteiseen kokeiluun.~Hän vaihtoi heti mielipidettään./Hän sai kaikki puolelleen.",
   "Mikä vika on Oskarin ehdotuksessa?": "Samat lapset olisivat aina ensin.~Jono olisi silloin liian hidas./Kukaan ei ehtisi syödä mitään.",
   "Mitä Linhin ehdotus vaatii?": "Jonkun pitää muistaa järjestys.~Kaikkien pitää juosta nopeasti./Opettajan pitää syödä ensin.",
   "Miksi Yusuf haluaa kysyä ensin?": "Uusi oppilas tietää itse, mitä toivoo.~Kysyminen on nopeampaa kuin näyttäminen./Helmi ei osaa näyttää koulua.",
   "Mitä luokka teki ehdotuksille?": "Se laittoi ne järjestykseen.~Se hylkäsi niistä toisen./Se äänesti niistä kahdesti.",
   "Mikä on Eetun mielipide?": "Omasta lelusta saa päättää itse.~Leluja ei saa tuoda kouluun./Lelua pitää aina lainata muille.",
   "Mitä Kerttu saa sopimuksen mukaan tehdä?": "Hän saa pyytää lelua lainaksi.~Hän saa kieltää lelupäivän./Hän saa ottaa lelun kysymättä."
  }
 },
 "G2-747": {
  "tf|Onko äänestys silloin reilu? Ympyröi kyllä tai ei.": {
   "Yksi lapsi saa kolme ääntä.": "ei~kyllä",
   "Saat äänestää eri tavalla kuin kaverisi.": "kyllä~ei",
   "Myös ne, jotka hävisivät, saavat kertoa toiveensa.": "kyllä~ei",
   "Sinä päätät itse, mitä äänestät.": "kyllä~ei",
   "Jokainen saa yhden äänen.": "kyllä~ei",
   "Isoin määrää, mitä pienet äänestävät.": "ei~kyllä",
   "Kaikki äänet lasketaan.": "kyllä~ei",
   "Voittajat nauravat muille.": "ei~kyllä",
   "Opettaja unohtaa laskea osan äänistä.": "ei~kyllä",
   "Joku katsoo salaa toisen lappua.": "ei~kyllä"
  },
  "ask|Mieti ja rastita.": {
   "Mistä luokka ei saa äänestää?": "siitä, kuka pääsee mukaan~siitä, mitä luetaan ääneen/siitä, mitä lauletaan",
   "Miten voittajat ottavat muut huomioon?": "He kysyvät, mitä muut toivovat.~He unohtavat muiden toiveet./He päättävät yksin ensi viikostakin.",
   "Mitä tehdään, jos kaksi vaihtoehtoa saa yhtä monta ääntä?": "Äänestetään niistä kahdesta.~Unohdetaan koko asia./Se voittaa, joka huutaa kovempaa.",
   "Emilia äänesti toista vaihtoehtoa. Mitä hän voi tehdä?": "Hän voi olla mukana ja ehdottaa omaansa ensi kerralla.~Hän voi kieltää muita aloittamasta./Hän voi äänestää uudestaan, kunnes voittaa.",
   "Miksi lappuäänestys on joskus parempi kuin käden nosto?": "Kukaan ei näe, mitä toinen äänesti.~Lapuista tulee enemmän ääniä./Laput voi laskea vain opettaja.",
   "Miksi äänestys on hyvä tapa päättää?": "Jokaisen ääni on yhtä arvokas.~Silloin kaikki ovat samaa mieltä./Silloin opettaja saa haluamansa."
  }
 },
 "G2-615": {
  "match|Mitä pitää tehdä? Yhdistä.": {
   "#around the house/trash_can": "vie roskat roskikseen",
   "#fi2y-sm-bilbelte": "kiinnitä turvavyö",
   "#recht-bildung": "lapsen pitää saada oppia",
   "#fi2y-sm-hundbaand": "pidä koira kytkettynä",
   "#fi2y-om-m30": "aja hiljaa",
   "#refleks": "käytä heijastinta"
  },
  "tf|Saako näin tehdä? Ympyröi kyllä tai ei.": {
   "Aikuinen ottaa koiransa mukaan junaan.": "kyllä~ei",
   "Koululainen kävelee kouluun.": "kyllä~ei",
   "Poimit mustikoita metsästä.": "kyllä~ei",
   "Otat kaupasta pyyhekumin maksamatta.": "ei~kyllä",
   "Lapsi kertoo, että on eri mieltä kuin aikuinen.": "kyllä~ei",
   "Auton takapenkillä ollaan ilman vyötä.": "ei~kyllä",
   "Palautat tyhjän pullon kauppaan.": "kyllä~ei",
   "Heität karkkipaperin metsään.": "ei~kyllä",
   "Joku töhrii bussipysäkin seinää.": "ei~kyllä",
   "Aikuinen ajaa punaisia valoja päin.": "ei~kyllä"
  },
  "sort|Koskeeko se kaikkia Suomessa vai vain omaa koulua? Rastita.": {
   "Välitunnilla ei mennä mäen taakse.": "omaa koulua~kaikkia",
   "Kaupassa maksetaan ostokset.": "kaikkia~omaa koulua",
   "Perjantai on lelupäivä.": "omaa koulua~kaikkia",
   "Ulkokengät jätetään naulakon alle.": "omaa koulua~kaikkia",
   "Pallot palautetaan laatikkoon.": "omaa koulua~kaikkia",
   "Lapsi saa käydä koulua ilmaiseksi.": "kaikkia~omaa koulua",
   "Ruokalaan mennään kello 11.": "omaa koulua~kaikkia",
   "Autossa käytetään turvavyötä.": "kaikkia~omaa koulua",
   "Roskaaminen on kielletty.": "kaikkia~omaa koulua",
   "Lasta ei saa lyödä.": "kaikkia~omaa koulua"
  },
  "ask|Mieti ja rastita.": {
   "Kuka saa lukea Suomen lait?": "Kuka tahansa, ne ovat netissä.~Vain poliisi ja tuomari./Ei kukaan, ne ovat salaisia.",
   "Kuka säätää Suomen lait?": "eduskunta~poliisi/koulun rehtori",
   "Ketä lait koskevat?": "kaikkia, myös presidenttiä~vain aikuisia/vain niitä, jotka lukevat ne",
   "Miksi koira pidetään kytkettynä keväällä ja kesällä?": "Eläimillä on silloin poikasia.~Koiran on silloin liian kuuma juosta./Koira eksyy silloin helpoimmin.",
   "Mitä tapahtuu, jos aikuinen ajaa liian kovaa?": "Hän voi saada sakon.~Hänen täytyy ostaa uusi auto./Ei mitään, laki on lapsille.",
   "Miksi turvavyö on pakollinen?": "Se suojaa, jos auto pysähtyy äkkiä.~Se pitää matkustajan lämpimänä./Se tekee matkasta lyhyemmän.",
   "Miksi autot ajavat hiljaa koulun lähellä?": "Lapsi voi tulla yllättäen tielle.~Moottorin ääni häiritsee tuntia./Koulun lähellä tie on aina mutkainen.",
   "Miksi lapsen pitää saada oppia?": "Jokainen tarvitsee tietoja ja taitoja.~Aikuiset haluavat olla rauhassa./Koulutalot pitää saada täyteen."
  },
  "ask|Rastita.": {
   "Miksi täti laittaa hihnan?": "Kyltti koskee häntäkin.~Peppi on juuri jahdannut lintua./Väinö pelkää Peppiä.",
   "Mitä isä ajattelee?": "Vyötä tarvitaan lyhyelläkin matkalla.~Vyötä tarvitaan vain talvella./Vyö on tarpeen vain, jos istuu etupenkillä.",
   "Mitä uusi merkki kertoo?": "kuinka kovaa saa ajaa~kuinka pitkä matka kouluun on/kuinka monta lasta koulussa on",
   "Miksi opettaja ilmoittaa paikasta?": "Kunta voi siivota sen.~Kunta ostaa vanhat pyörät./Luokka saa siitä palkinnon.",
   "Miksi isoisän isoäiti kävi koulua vain vähän?": "Hänen piti tehdä töitä.~Hän osasi jo lukea./Hän ei halunnut kouluun."
  },
  "ask|Mikä on oikein? Rastita.": {
   "Mitä tapahtuisi, jos punaisista valoista ei välittäisi kukaan?": "Kukaan ei voisi ylittää tietä turvallisesti.~Autot kuluttaisivat vähemmän polttoainetta./Suojateitä tehtäisiin lisää.",
   "Mitä eroa on lailla ja kodin säännöllä?": "Laki koskee koko maata.~Kodin säännöstä päättää eduskunta./Lakia ei tarvitse noudattaa kotona.",
   "Miksi eduskunta muuttaa joskus lakia?": "Elämä muuttuu, ja lain pitää sopia siihen.~Vanhat lait unohtuvat kaikilta./Lain teksti kuluu pois paperista.",
   "Tiedät, ettei kukaan näe. Saako roskan heittää maahan?": "Ei, laki on silti voimassa.~Kyllä, jos roska on pieni./Kyllä, jos on jo pimeää.",
   "Kuka valitsee eduskunnan jäsenet?": "aikuiset kansalaiset äänestämällä~presidentti yksin/poliisit ja tuomarit"
  }
 },
 "G2-748": {
  "tf|Kohdellaanko kaikkia reilusti? Ympyröi kyllä tai ei.": {
   "Leikin sääntöjä muutetaan, jotta Nea pääsee mukaan pyörätuolilla.": "kyllä~ei",
   "Jokainen saa kertoa oman ehdotuksensa.": "kyllä~ei",
   "Pojat ja tytöt saavat valita saman käsityön.": "kyllä~ei",
   "Emil ei pääse leikkiin, koska hänen takkinsa on väärän värinen.": "ei~kyllä",
   "Jokainen saa vuoron keinussa.": "kyllä~ei",
   "Retkelle otetaan vain nopeimmat juoksijat.": "ei~kyllä",
   "Tytöt eivät saa pelata jääkiekkoa.": "ei~kyllä",
   "Uusi oppilas saa apua kielen kanssa.": "kyllä~ei",
   "Lyhyimmät eivät saa koskaan olla maalissa.": "ei~kyllä",
   "Kaikki saavat vastata, myös hiljaiset.": "kyllä~ei",
   "Leevin puheelle nauretaan.": "ei~kyllä",
   "Joku jätetään aina viimeiseksi.": "ei~kyllä"
  },
  "ask|Mitä sanot? Rastita.": {
   "Joku istuu yksin välitunnilla. Mitä sanot?": "Tuletko mukaan?~Mene muualle istumaan./Tämä on meidän paikkamme.",
   "Kaveria kiusataan silmälaseista. Mitä sanot kaverille?": "Minä olen sinun puolellasi.~Älä välitä, he vain leikkivät./Ota ne pois, niin he lopettavat.",
   "Sanot: ”Haluan pelata.” Muut sanovat: ”Et sinä osaa.” Mitä kaveri voi sanoa?": "Tule, näytän sinulle.~Mene pois./Harjoittele kotona ensin.",
   "Kaveri ei pysy juoksussa mukana. Mitä sanot?": "Minä odotan sinua.~Olet aina liian hidas./Juokse sitten yksin.",
   "Joku matkii ilkeästi toisen puhetta. Mitä sanot?": "Lopeta, tuo ei ole hauskaa.~Tee se uudestaan./Matkitaan yhdessä.",
   "Kaverin piirustukselle nauretaan. Mitä sanot?": "Minusta se on hieno.~Heitä se roskiin./Yritä ensi kerralla kovemmin.",
   "Joku sanoo: ”Pojat eivät saa itkeä.” Mitä vastaat?": "Kaikki saavat itkeä.~Vain vauvat itkevät./Pojat itkevät liian usein."
  },
  "sort|Kaikki tämä on reilua. Saavatko kaikki saman, vai saako joku apua? Rastita.": {
   "Jokainen saa yhden mehun.": "sama kaikille~apua yhdelle",
   "Lyhyt oppilas saa korokkeen.": "apua yhdelle~sama kaikille",
   "Jokaisella on yhtä pitkä vuoro.": "sama kaikille~apua yhdelle",
   "Elias istuu edessä, jotta hän kuulee.": "apua yhdelle~sama kaikille",
   "Uusi oppilas saa sanalistan.": "apua yhdelle~sama kaikille",
   "Kun käsi on kipsissä, saa lisää aikaa.": "apua yhdelle~sama kaikille",
   "Jokainen valitsee yhden kirjan.": "sama kaikille~apua yhdelle",
   "Nea pääsee sisään luiskaa pitkin.": "apua yhdelle~sama kaikille",
   "Kaikille on oma tuoli.": "sama kaikille~apua yhdelle",
   "Kaikki äänestävät kerran.": "sama kaikille~apua yhdelle"
  },
  "ask|Mitä teet? Rastita.": {
   "Muut keksivät yhdelle ilkeän haukkumanimen. Mitä teet?": "Käytän hänen oikeaa nimeään ja kerron aikuiselle.~Nauran mukana, niin kukaan ei suutu minulle./Keksin vielä toisen nimen.",
   "Kaverisi tykkää tanssista, ja muut nauravat sille. Mitä teet?": "Sanon, että tanssi on hieno harrastus.~Neuvon häntä salaamaan sen./Kysyn, miksei hän pelaa jalkapalloa.",
   "Kuulet, että Daniel ei pääse leikkiin, koska hän puhuu kotona toista kieltä. Mitä teet?": "Pyydän Danielin mukaan.~Sanon, että hänen pitää puhua suomea./Odotan, että joku muu auttaa.",
   "Kaveri puhuu hitaasti, ja muut keskeyttävät hänet. Mitä teet?": "Odotan ja kuuntelen loppuun.~Arvaan, mitä hän aikoo sanoa./Alan puhua muusta.",
   "Toista kiusataan, etkä uskalla mennä väliin. Mitä teet?": "Haen aikuisen.~Lähden pois ja unohdan sen./Katson, miten siinä käy.",
   "Peliin valitaan aina ensin samat lapset. Mikä on reilumpi tapa?": "Joukkueet arvotaan.~Heikoimmat vain katsovat./Nopein valitsee kaikki joukkueet.",
   "Nea ei pääse rappusia pyörätuolilla. Missä luokan juhla pidetään?": "paikassa, johon kaikki pääsevät~yläkerrassa niin kuin aina/yläkerrassa, ja Nea saa kuvan",
   "Sama lapsi joutuu aina kantamaan tuolit. Mikä on reilumpi tapa?": "Jokainen kantaa oman tuolinsa.~Hän kantaa ne, koska on vahva./Tuolit jätetään siihen."
  },
  "ask|Rastita.": {
   "Miksi Kerttu sanoo, että hän voi tehdä yksin?": "Hän ei halua näyttää, että on surullinen.~Hän on ehtinyt tehdä työn jo kotona./Hän on opettajalle vihainen.",
   "Mistä Samira huomaa, miltä Kertusta tuntuu?": "Kerttu katsoo kenkiään.~Kerttu huutaa muille./Kerttu nauraa kovaa.",
   "Miksi Joelin sanat ovat epäreilut?": "Hän ei tiedä, miten hyvin Ilona pelaa.~Ilona ei halua pelata./Pallo on Amirin.",
   "Mitä Amirin potku kertoo Ilonalle?": "Sinä olet mukana.~Vie pallo pois./Sinä olet maalissa.",
   "Miksi Tarik lakkaa viittaamasta?": "Hän pelkää, että muut nauravat.~Hän osaa kaikki vastaukset./Opettaja kieltää häntä viittaamasta.",
   "Miksi Venlan kysymys on hyvä?": "Nyt Tarik on se, joka osaa.~Nyt Tarikin ei tarvitse oppia suomea./Nyt tunti kuluu nopeammin.",
   "Miksi Elias juoksee väärään suuntaan?": "Hän ei erottanut ohjetta melusta.~Hän ei osaa pelin sääntöjä./Hän haluaa hävitä pelin.",
   "Miksi Oonan keksintö on reilu?": "Kaikki ymmärtävät ohjeen.~Kukaan ei saa enää puhua./Elias saa pelata helpompaa peliä.",
   "Mitä Niilo luultavasti ymmärtää?": "Oskarilla ei ehkä ole rahaa lippuun.~Oskari pelkää korkeita ja nopeita laitteita./Oskari on vihainen Niilolle.",
   "Mikä retki olisi reilu kaikille?": "sellainen, joka ei maksa mitään~sellainen, jossa osa jää kotiin/sellainen, johon lainataan rahaa kaverilta"
  }
 },
 "G2-138": {
  "match|Mikä oikeus kuvassa on? Yhdistä.": {
   "#recht-gesundheit": "saan hoitoa",
   "#recht-schutz": "kukaan ei saa satuttaa minua",
   "#recht-spiel": "saan leikkiä ja levätä",
   "#recht-bildung": "saan käydä koulua",
   "#fi2y-sm-mening": "saan kertoa mielipiteeni"
  },
  "pick|Jokin painaa mieltäsi. Kenelle voit kertoa? Rastita kaikki, jotka sopivat.": {
   "aikuiselle kotona": "kyllä",
   "terveydenhoitajalle": "kyllä",
   "sille, joka satuttaa": "ei",
   "numeroon 116 111": "kyllä",
   "vain omalle nallelle": "ei",
   "koulukuraattorille": "kyllä",
   "ohi ajavalle autoilijalle": "ei",
   "ei kenellekään": "ei",
   "omalle opettajalle": "kyllä",
   "isovanhemmalle": "kyllä",
   "tuntemattomalle netissä": "ei"
  },
  "ask|Mitä oikeutta rikotaan? Rastita.": {
   "Isot oppilaat lyövät Aapoa koulumatkalla. Mitä Aapon oikeutta rikotaan?": "oikeus olla turvassa~oikeus oppia/oikeus omiin leluihin",
   "Iidaa ei oteta kouluun, koska hän käyttää pyörätuolia. Mitä Iidan oikeutta rikotaan?": "oikeus käydä koulua~oikeus lepoon/oikeus yksityisyyteen",
   "Rasmus lukee Eevan päiväkirjaa muille. Mitä Eevan oikeutta rikotaan?": "oikeus yksityisyyteen~oikeus terveyteen/oikeus leikkiin",
   "Perhe muuttaa, eikä kukaan kysy lapsilta, mitä he siitä ajattelevat. Mitä lasten oikeutta rikotaan?": "oikeus tulla kuulluksi~oikeus lepoon/oikeus ruokaan",
   "Mira on kipeä, mutta kukaan ei vie häntä lääkäriin. Mitä Miran oikeutta rikotaan?": "oikeus hoitoon~oikeus leikkiä/oikeus omaan nimeen"
  },
  "match|Kuka auttaa juuri tässä? Yhdistä.": {
   "oma opettaja #occupations/teacher": "vaikea tehtävä tai levoton tunti",
   "kuraattori #fi2y-sm-kuraattori": "huolia kotona",
   "#fi2y-om-tlf116": "juttelu ilman nimeä",
   "#telefon": "vaara juuri nyt",
   "terveydenhoitaja #skolskoterska": "näön tarkistus"
  },
  "ask|Mieti ja rastita.": {
   "Aikuinen satuttaa Eliaa ja sanoo: ”Tämä on meidän salaisuutemme.” Mitä Elia tekee?": "Hän kertoo luotettavalle aikuiselle.~Hän pitää salaisuuden, koska lupasi./Hän odottaa, että on aikuinen.",
   "Miksi on hyvä kertoa, vaikka aikuinen on kiireinen?": "Lapsen turvallisuus on tärkeämpi.~Kiireinen aikuinen unohtaa asian./Silloin aikuinen pääsee aiemmin kotiin.",
   "Kaveri kertoo sinulle, että hän pelkää mennä kotiin. Mitä teet?": "Kerron yhdessä hänen kanssaan opettajalle.~Lupaan olla kertomatta kenellekään./Neuvon häntä menemään kotiin myöhemmin.",
   "Vilja kertoo opettajalle, että häntä tönitään. Opettaja sanoo: ”Puhutaan huomenna.” Seuraavana päivänä mitään ei tapahdu. Mitä Vilja tekee?": "Hän kertoo toiselle aikuiselle.~Hän ei kerro enää kenellekään./Hän alkaa itsekin töniä muita.",
   "Bussissa tuntematon pyytää sinua mukaansa. Mitä teet?": "Sanon ei ja menen kuljettajan luo.~Lähden mukaan, jos hän on mukava./Kerron hänelle osoitteeni.",
   "Kuulet yöllä huutoa rappukäytävästä. Joku on loukkaantunut. Mitä teet?": "Herätän aikuisen tai soitan 112.~Kirjoitan siitä kirjeen kaverille./Soitan aamulla numeroon 116 111.",
   "Asia on vaikea, eikä sana tule suusta. Mitä voit tehdä?": "Kirjoitan asian lapulle aikuiselle.~Odotan, että joku arvaa sen./Yritän unohtaa koko asian.",
   "Joku lähettää sinulle netissä kuvia, joista tulee paha olo. Mitä teet?": "Näytän ne aikuiselle.~Poistan ne enkä sano mitään./Lähetän ne kaverille."
  },
  "cell|Kenelle minä kerron? Kirjoita.": {
   "puhelimessa, maksutta – aikuinen, jolle voin kertoa": "116 111"
  }
 },
 "G2-757": {
  "match|Mihin tätä tarvitaan? Yhdistä.": {
   "#fi2y-om-jatesakki": "roskat kerätään",
   "#around the house/rake": "ranta haravoidaan",
   "#spring/watering_can": "kukat kastellaan",
   "#tools/hammer": "laituri korjataan",
   "#fi2y-oF-hernekeitto": "hernekeitto syödään",
   "#tools/paint_brush": "penkki maalataan"
  },
  "ask|Mieti ja rastita.": {
   "Seitsemänvuotias Aatos haluaa auttaa. Mikä työ sopii hänelle?": "keppien kerääminen~moottorisahan käyttö/katon korjaaminen",
   "Yksi tekee kaiken, ja muut istuvat. Mitä voi sanoa?": "Jaetaan työt, niin pääsemme kaikki pian syömään.~Hyvä, nyt muut saavat levätä koko päivän./Tee nopeammin, niin saat lisää työtä.",
   "Kukaan ei ole tuonut haravia. Mitä tehdään?": "Kysytään naapureilta lainaksi.~Perutaan talkoot ja mennään kotiin./Odotetaan ensi vuoteen.",
   "Mitä palkkaa talkoolainen saa?": "ei palkkaa, mutta usein ruokaa~saman palkan kuin työpaikalla/rahaa joka tunnilta",
   "Miksi kylässä tehdään talkoita?": "Yhteinen paikka tulee kuntoon.~Kunta määrää niin./Silloin lapset pääsevät koulusta.",
   "Isoäiti ei jaksa haravoida. Miten hän voi auttaa?": "Hän voi kattaa pöydän.~Hän ei voi auttaa mitenkään./Hän voi kantaa kivet.",
   "Alkaa sataa kovasti. Mitä on järkevää tehdä?": "Odotetaan katoksessa, kunnes sade hellittää.~Jätetään työkalut sateeseen./Kielletään talkoot kokonaan.",
   "Työ on tehty. Mitä työkaluille tehdään?": "Ne puhdistetaan ja palautetaan.~Ne jätetään pihalle talveksi./Jokainen ottaa yhden omakseen.",
   "Uusi naapuri ei tunne ketään. Miten hänet saa mukaan?": "Pyydetään hänet samaan ryhmään.~Annetaan hänelle kaikki työt./Kerrotaan talkoista vasta jälkeenpäin.",
   "Miksi työlista on hyödyllinen?": "Jokainen tietää oman tehtävänsä.~Siitä näkee, kuka voittaa kilpailun./Silloin ei tarvita työkaluja."
  }
 },
 "G2-911": {
  "sort|Milloin tämä on tavallista useimmissa kodeissa? Rastita ennen tai nyt.": {
   "Ruoka keitetään puuhellalla. #vedspis": "ennen~nyt",
   "Musiikki soi puhelimesta. #fi2y-om-mobilmusikk": "nyt~ennen",
   "Pyykki pestään koneessa. #tvattmaskin": "nyt~ennen",
   "Maito säilyy jääkaapissa. #kyl": "nyt~ennen",
   "Tupaan sytytetään öljylamppu. #fotogen": "ennen~nyt",
   "Vesi kannetaan kaivosta. #vattenhink": "ennen~nyt",
   "Kauppaan mennään autolla. #fi2y-om-elbil": "nyt~ennen",
   "Sää katsotaan netistä. #laptop": "nyt~ennen",
   "Pyykki pestään käsin saavissa. #tvattbalja": "ennen~nyt",
   "Kauppaan mennään hevosella. #fi2y-om-hestslede": "ennen~nyt"
  },
  "sort|Mistä ajasta virke kertoo? Rastita.": {
   "Ensi vuonna olen kolmannella.": "tulevaisuus~mennyt",
   "Joskus lennetään ehkä Marsiin.": "tulevaisuus~mennyt",
   "Kesällä alkaa loma.": "tulevaisuus~mennyt",
   "Eilen satoi lunta.": "mennyt~tulevaisuus",
   "Kun olen aikuinen, ajan junaa.": "tulevaisuus~mennyt",
   "Viime kesänä opin uimaan.": "mennyt~tulevaisuus",
   "Isoisä oli kerran pieni poika.": "mennyt~tulevaisuus",
   "Huomenna menemme uimahalliin.": "tulevaisuus~mennyt",
   "Aamulla söin puuroa.": "mennyt~tulevaisuus",
   "Vuosi sitten olin ekaluokalla.": "mennyt~tulevaisuus",
   "Viime talvena opin hiihtämään.": "mennyt~nyt/tulevaisuus",
   "Ylihuomenna on retki.": "tulevaisuus~mennyt/nyt",
   "Kynä on kädessäni.": "nyt~mennyt/tulevaisuus",
   "Ensi talvena opin luistelemaan.": "tulevaisuus~mennyt/nyt",
   "Mummo asui lapsena maalla.": "mennyt~nyt/tulevaisuus",
   "Luen tätä virkettä.": "nyt~mennyt/tulevaisuus",
   "Tänä vuonna opettelen kertolaskua.": "nyt~mennyt/tulevaisuus",
   "Juuri nyt meillä on tunti.": "nyt~mennyt/tulevaisuus",
   "Ensi yönä nukun teltassa.": "tulevaisuus~mennyt/nyt",
   "Olin silloin viisivuotias.": "mennyt~nyt/tulevaisuus",
   "Juna lähti jo.": "mennyt~nyt/tulevaisuus",
   "Viikon päästä on kirjastopäivä.": "tulevaisuus~mennyt/nyt",
   "Toissapäivänä kävimme metsässä.": "mennyt~nyt/tulevaisuus",
   "Olemme toisella luokalla.": "nyt~mennyt/tulevaisuus",
   "Kahden vuoden päästä olen neljännellä.": "tulevaisuus~mennyt/nyt"
  },
  "gap|Kirjoita sana oikeaan paikkaan.": {
   "___ kävimme museossa.": "Eilen",
   "___ piirrämme museon vanhan kellon.": "Tänään",
   "___ ripustamme kuvat seinälle.": "Huomenna",
   "___ olin ekaluokalla.": "Viime vuonna",
   "___ olen tokaluokalla.": "Tänä vuonna",
   "___ olen kolmannella.": "Ensi vuonna",
   "___ kylvimme siemenet.": "Viime viikolla",
   "___ näkyy jo vihreää.": "Tällä viikolla",
   "___ taimet tarvitsevat isommat ruukut.": "Ensi viikolla",
   "___ jää oli paksua.": "Aamulla",
   "___ aurinko sulattaa sitä.": "Nyt",
   "___ siinä on jo vettä.": "Illalla",
   "___ sukset olivat sopivat.": "Viime talvena",
   "___ ne ovat liian lyhyet.": "Tänä talvena",
   "___ saan pidemmät sukset.": "Ensi talvena"
  },
  "ask|Rastita.": {
   "Missä kylän väki soitti ennen?": "naapurissa~postissa/jokainen kotonaan",
   "Mikä on Ailan mielestä muuttunut?": "Soittajan näkee nyt kuvassa.~Naapuriin mennään nyt useammin./Oulu on nyt lähempänä.",
   "Kuka haki tavarat hyllystä ennen?": "myyjä~asiakas itse/kampaaja",
   "Mikä kertomuksessa on vasta arvaus?": "Kaupassa ei ole enää ihmisiä.~Talossa on nyt kampaamo./Jauhot punnittiin pussiin.",
   "Miten nuoret pitivät yhteyttä ennen?": "He kirjoittivat kirjeitä.~He lähettivät viestejä puhelimella./He näkivät toisensa joka päivä.",
   "Mitä eroa on kirjeellä ja viestillä?": "Viesti tulee perille heti.~Kirjeessä ei voi kysyä mitään./Kirjettä ei voi säästää.",
   "Mitä Veikko teki lapsena?": "Hän vahti lehmiä.~Hän lypsi robotilla./Hän myi maitoa kaupungissa.",
   "Mistä kukaan ei vielä tiedä varmasti?": "mitä lehmät tekevät tulevaisuudessa~missä lehmät kävivät ennen/miten lehmät lypsetään nykyään",
   "Miksi Ritva pesi itsensä saunassa?": "Kotona ei ollut suihkua.~Suihku oli silloin rikki./Vesi oli saunassa kylmää.",
   "Mikä ei ole muuttunut?": "Lauantaina saunotaan.~Vesi lämmitetään padassa./Kotona ei ole suihkua."
  }
 },
 "G2-625": {
  "tf|Onko se totta? Ympyröi kyllä tai ei.": {
   "Maitotonkkia on kolme.": "kyllä~ei",
   "Kuvassa on hevonen.": "kyllä~ei",
   "Kuorma-autoja on kaksi.": "ei~kyllä",
   "Tie on hiekkaa.": "kyllä~ei",
   "Kioskin ovi on auki.": "ei~kyllä",
   "Kioskin vieressä on poika.": "kyllä~ei",
   "Pojalla on pyörä.": "ei~kyllä",
   "Naisella on huivi päässä.": "kyllä~ei",
   "Naisella on koira.": "ei~kyllä",
   "Kuvassa sataa lunta.": "ei~kyllä"
  },
  "sort|Voiko vastauksen nähdä kuvasta? Ympyröi kyllä tai ei.": {
   "Mitä nainen ajattelee?": "ei~kyllä",
   "Mikä eläin kuvassa on?": "kyllä~ei",
   "Mikä viikonpäivä oli?": "ei~kyllä",
   "Kuka kuvan otti?": "ei~kyllä",
   "Mitä pojalla on päässä?": "kyllä~ei",
   "Mitä kioskissa tuoksui?": "ei~kyllä",
   "Montako ihmistä kuvassa on?": "kyllä~ei",
   "Onko tie leveä vai kapea?": "kyllä~ei",
   "Mikä pojan nimi on?": "ei~kyllä",
   "Mitä kärryssä on?": "kyllä~ei"
  },
  "ask|Mieti ja rastita.": {
   "Kuvassa ei hymyile kukaan. Mitä siitä voi varmasti sanoa?": "Kukaan ei hymyillyt juuri sillä hetkellä.~Kaikki olivat aina vihaisia./Kylässä ei ollut mitään hauskaa.",
   "Kuka osaisi kertoa kuvasta eniten?": "henkilö, joka asui paikalla silloin~henkilö, joka löysi kuvan eilen/henkilö, jolla on paras kamera nykyään",
   "Miksi kärryssä on maitotonkkia?": "Maito viedään meijeriin.~Hevonen juo maidon matkalla./Poika ostaa maidon kioskista.",
   "Kuva on ruskeansävyinen. Mistä voi tietää, minkä värinen huivi oli?": "Voi kysyä joltakulta, joka oli paikalla.~Sen näkee, kun katsoo kauemmin./Kaikki huivit olivat silloin varmasti harmaita.",
   "Mistä voi päätellä, että silloin ei ollut paljon autoja?": "Hevonen seisoo rauhassa tiellä.~Kioskin katto on raidallinen./Pojalla on lakki päässä.",
   "Mistä näkee, että kuva on vanha?": "Hevonen vetää maitokärryjä.~Ihmisiä on ulkona./Taivaalla on pilviä."
  }
 },
 "G2-618": {
  "tf|Onko se totta? Katso kuvia. Ympyröi kyllä tai ei.": {
   "Uusimmassa kuvassa tie on hiekkaa.": "ei~kyllä",
   "Vanhimmassa kuvassa on hevonen.": "kyllä~ei",
   "Järvi on kaikissa kuvissa.": "kyllä~ei",
   "Kirkko on kaikissa kuvissa.": "kyllä~ei",
   "Uusimmassa kuvassa on kerrostaloja.": "kyllä~ei",
   "Vanhimmassa kuvassa on autoja.": "ei~kyllä",
   "Vanhimmassa kuvassa on kerrostalo.": "ei~kyllä",
   "Järvi on kuivunut pois.": "ei~kyllä",
   "Mäki on pysynyt paikallaan.": "kyllä~ei",
   "Kirkko on siirretty toiselle puolelle.": "ei~kyllä"
  },
  "sort|Onko se muuttunut vai pysynyt samana? Rastita.": {
   "mäki": "sama~muuttunut",
   "vastaranta": "sama~muuttunut",
   "kirkon torni": "sama~muuttunut",
   "pellon koko": "muuttunut~sama",
   "talojen määrä": "muuttunut~sama",
   "rannan rakennukset": "muuttunut~sama",
   "kirkko": "sama~muuttunut",
   "kulkuneuvot": "muuttunut~sama",
   "järvi": "sama~muuttunut",
   "tie": "muuttunut~sama"
  },
  "ask|Mieti ja rastita.": {
   "Mikä kuvista ei kerro?": "miltä paikassa kuulosti~millainen tie oli/montako taloa oli",
   "Mistä tietää, että kuvissa on sama paikka?": "Kirkko ja mäki ovat samat.~Kaikissa kuvissa on ihmisiä./Kaikissa kuvissa on kesä.",
   "Miksi tie on nyt leveämpi?": "Siitä kulkee enemmän autoja.~Hevoset tarvitsevat enemmän tilaa./Tie on kulunut itsestään leveäksi.",
   "Miksi kerrostaloja rakennettiin?": "Moni halusi muuttaa paikkakunnalle.~Viljaa tarvittiin enemmän./Kerrostalon voi siirtää helposti muualle.",
   "Miksi peltoa ei enää ole?": "Sen paikalle rakennettiin taloja.~Järvi on noussut sen päälle./Vilja ei kasva enää Suomessa.",
   "Miksi vanhoja taloja suojellaan?": "Ne kertovat, miten ennen elettiin.~Niissä on aina lämpimämpää./Uusia taloja ei osata rakentaa.",
   "Mikä muuttuu hitaimmin?": "mäki~kauppa/tie",
   "Yksi asukas sanoo: ”Ennen oli kauniimpaa.” Toinen sanoo: ”Nyt on helpompaa.” Kumpi on oikeassa?": "Molemmat. Kumpikin kertoo oman mielipiteensä.~Vain ensimmäinen, koska hän on vanhempi./Vain toinen, koska uusi on aina parempi.",
   "Mistä saa tietää, miltä paikka näytti ennen kameroita?": "vanhoista kartoista ja piirroksista~mittaamalla nykyisten talojen korkeus/katsomalla uusinta kuvaa",
   "Kunta haluaa rakentaa rannalle uimapaikan. Keiden mielipiteitä on tärkeää kuulla?": "alueen asukkaiden~vain naapurikunnan rehtorien/vain niiden, jotka osaavat uida"
  }
 },
 "G2-139": {
  "sort|Onko se 1960-luvulta vai nykyajasta? Rastita.": {
   "Pesukone lähettää viestin puhelimeen. #tvattmaskin": "nykyaika~1960-luku",
   "Ostokset maksetaan puhelimella. #fi2y-om-mobilbetal": "nykyaika~1960-luku",
   "Maito ostetaan lasipullossa. #fi2y-om-maitopullo": "1960-luku~nykyaika",
   "Pyykkiä pestään vielä usein käsin. #tvattbalja": "1960-luku~nykyaika",
   "Television kuva on mustavalkoinen. #fi2y-om-tv60": "1960-luku~nykyaika",
   "Musiikki tulee puhelimesta. #fi2y-om-mobilmusikk": "nykyaika~1960-luku",
   "Puhelimessa on johto ja pyörivä levy. #fi2y-om-puhelin60": "1960-luku~nykyaika",
   "Kotona on tietokone. #laptop": "nykyaika~1960-luku",
   "Television kuva on värillinen ja litteä. #platt-tv": "nykyaika~1960-luku",
   "Kirje lyödään kirjoituskoneella. #fi2y-om-skrivemaskin": "1960-luku~nykyaika"
  },
  "sort|Milloin näin tehdään? Rastita.": {
   "Elokuva katsotaan netistä.": "vain nyt~vain 1960-luvulla/silloin ja nyt",
   "Lauantaina lämmitetään sauna.": "silloin ja nyt~vain 1960-luvulla/vain nyt",
   "Perhe syö yhdessä.": "silloin ja nyt~vain 1960-luvulla/vain nyt",
   "Maito haetaan kaupasta lasipullossa.": "vain 1960-luvulla~vain nyt/silloin ja nyt",
   "Bussilippu ostetaan puhelimella.": "vain nyt~vain 1960-luvulla/silloin ja nyt",
   "Kirje kirjoitetaan kirjoituskoneella.": "vain 1960-luvulla~vain nyt/silloin ja nyt",
   "Robotti imuroi lattian.": "vain nyt~vain 1960-luvulla/silloin ja nyt",
   "Kirjat ovat hyllyssä.": "silloin ja nyt~vain 1960-luvulla/vain nyt",
   "Isoäiti soittaa videopuhelun.": "vain nyt~vain 1960-luvulla/silloin ja nyt",
   "Lapset hiihtävät talvella.": "silloin ja nyt~vain 1960-luvulla/vain nyt",
   "Puhelimen numerolevyä pyöritetään.": "vain 1960-luvulla~vain nyt/silloin ja nyt",
   "Televisiossa on yksi tai kaksi kanavaa.": "vain 1960-luvulla~vain nyt/silloin ja nyt"
  },
  "match|Mikä virke kertoo esineestä? Yhdistä.": {
   "#fi2y-om-vaskebrett": "pyykin hankaaminen",
   "#fi2y-om-platespiller": "musiikkia levyltä",
   "#fi2y-om-maitopullo": "palautettiin kauppaan",
   "#radio": "uutiset ja kuunnelmat",
   "#fi2y-om-skrivemaskin": "kirjeen kirjoittaminen",
   "#rasymatto": "kudottiin vaatteista"
  },
  "ask|Rastita.": {
   "Miksi naapurin lapset tulevat?": "Heillä ei ole televisiota.~He haluavat auttaa puiden kantamisessa./He tuovat puita.",
   "Mitä saunavuoro tarkoittaa?": "Jokaisella perheellä on oma aika.~Sauna on auki vain lapsille./Saunassa saa käydä vain yksi ihminen päivässä.",
   "Miksi Raimo leikkii hanalla?": "Kuuma vesi hanasta on hänelle uutta.~Hän haluaa kiusata äitiä./Hana on mennyt rikki.",
   "Mistä vesi tuli vanhassa kodissa?": "kaivosta~kaupasta/saunasta",
   "Miksi Marja ottaa tyhjät pullot mukaan?": "Ne palautetaan kauppaan.~Hän täyttää ne vedellä matkalla./Myyjä heittää ne roskiin.",
   "Mikä oli perheelle uusi asia?": "jääkaappi~paperi/juusto",
   "Miksi Kari ei mene ulos?": "Puhelinta ei voi ottaa mukaan.~Ulkona on liian pimeää./Isä on kieltänyt sen.",
   "Mistä kohdasta huomaa, että on 1960-luku?": "Puhelimessa on johto.~Isä soittaa lapselleen./Lapsi odottaa sisällä.",
   "Mistä matto on tehty?": "vanhoista vaatteista~kaupasta ostetusta villasta/uunin puista",
   "Miksi Tuula tuntee yhden raidan?": "Se on hänen vanhasta mekostaan.~Hän on itse maalannut sen./Se on ainoa kohta, jonka hän on itse kutonut."
  }
 },
 "G2-033": {
  "sort|Oliko se koulussa sata vuotta sitten? Ympyröi kyllä tai ei.": {
   "pyöräilykypärä #casque-velo": "ei~kyllä",
   "tabletti #classroom/tablet": "ei~kyllä",
   "vessa pihalla #utedass": "kyllä~ei",
   "puhelin #fi2y-om-mobilmusikk": "ei~kyllä",
   "harmoni #fi2y-om-harmoni": "kyllä~ei",
   "tietokone #laptop": "ei~kyllä",
   "helmitaulu #fi2y-oF-helmitaulu": "kyllä~ei",
   "taskulaskin #classroom/calculator": "ei~kyllä",
   "uuni, jota lämmitetään puilla #fi2y-om-koulu-uuni": "kyllä~ei",
   "karttakeppi #fi2y-om-karttakeppi": "kyllä~ei"
  },
  "match|Mihin sitä käytettiin? Yhdistä.": {
   "#fi2y-om-koulu-uuni": "luokan lämmitys",
   "#fi2y-oF-helmitaulu": "laskeminen",
   "#fi2y-om-karttakeppi": "kartan osoittaminen",
   "#fi2y-om-harmoni": "laulun säestys",
   "#fi2y-om-mustekyna": "kynän kastaminen"
  },
  "sort|Milloin näin on? Rastita.": {
   "Tehtäviä tehdään tietokoneella.": "vain nyt~vain ennen/ennen ja nyt",
   "Peruskoulussa on yhdeksän luokkaa.": "vain nyt~vain ennen/ennen ja nyt",
   "Opettaja säestää harmonilla.": "vain ennen~vain nyt/ennen ja nyt",
   "Opettaja kirjoittaa taululle.": "ennen ja nyt~vain ennen/vain nyt",
   "Vessa on pihalla.": "vain ennen~vain nyt/ennen ja nyt",
   "Seinällä on sähköinen taulu.": "vain nyt~vain ennen/ennen ja nyt",
   "Opetellaan lukemaan.": "ennen ja nyt~vain ennen/vain nyt",
   "Kouluruoka on kaikille ilmaista.": "vain nyt~vain ennen/ennen ja nyt",
   "Kynä kastetaan musteeseen.": "vain ennen~vain nyt/ennen ja nyt",
   "Luokka lämpiää puilla.": "vain ennen~vain nyt/ennen ja nyt",
   "Välitunnilla leikitään ulkona.": "ennen ja nyt~vain ennen/vain nyt",
   "Lauletaan yhdessä.": "ennen ja nyt~vain ennen/vain nyt"
  },
  "ask|Mieti ja rastita.": {
   "Miksi eväät tuotiin kotoa?": "Koulussa ei vielä tarjottu kaikille ruokaa.~Koulun ruoka oli liian kuumaa./Koulussa ei saanut syödä.",
   "Mitä laki lupasi vuonna 1921?": "Jokainen lapsi pääsee oppimaan.~Jokainen lapsi saa oman huoneen./Koulussa ei ole enää sääntöjä.",
   "Miksi samassa luokassa istui monen ikäisiä lapsia?": "Kylässä oli vähän lapsia.~Kaikki olivat sisaruksia keskenään./Opettaja ei tiennyt lasten ikää.",
   "Miksi kartta ripustettiin luokan eteen?": "Kaikki näkivät sen yhtä aikaa.~Kartalla peitettiin rikkinäinen ovi./Kartta kuivattiin siinä.",
   "Miksi moni toi puita kouluun?": "Luokka lämmitettiin uunilla.~Niistä rakennettiin leluja./Puilla maksettiin oppikirjat.",
   "Miksi jotkut lapset hiihtivät kouluun?": "Matka oli pitkä, eikä koulukyytejä ollut.~Kävely oli kielletty./Kesällä ei päässyt kouluun.",
   "Miksi kesäloma oli pitkä?": "Lapsia tarvittiin kesän töissä.~Koulutalo piti maalata joka kesä uudestaan./Koulussa oli liian pimeää."
  },
  "ask|Rastita.": {
   "Miten Hilma pääsee kouluun?": "suksilla~kelkalla/koulukyydillä",
   "Mitä Hilma tekee koulun jälkeen?": "Hän tekee töitä kotona.~Hän menee harrastukseen./Hän katsoo televisiota.",
   "Mistä tahra tulee?": "Terää painetaan liian kovaa.~Paperi on liian kuiva./Uuni sammuu kesken tunnin.",
   "Mitä opettaja pitää tärkeänä?": "kaunista käsialaa~nopeaa kirjoittamista/pitkää tarinaa",
   "Miksi isot laskevat hiljaa?": "Opettaja opettaa silloin pieniä.~Heillä ei ole kyniä./He ovat jo päässeet kotiin.",
   "Mitä hyötyä Sylvillä on tästä?": "Hän oppii samalla isojen asioita.~Hän saa istua välillä isojen pulpetissa./Hän pääsee aikaisemmin syömään.",
   "Mitä opettaja kertoo isälle?": "Toivolla on oikeus oppia.~Toivo on huono laskemaan./Toivo saa jäädä metsään.",
   "Miten tarina päättyy?": "Toivo palaa kouluun.~Toivo muuttaa pois./Isä tulee kouluun opettajaksi.",
   "Mistä huomaa, että koulua oli myös lauantaina?": "Luokka siivoaa silloin.~Aune kävelee kotiin./Kaivossa on vettä.",
   "Kuka huolehtii puista ja vedestä?": "oppilaat~koulun keittäjä/opettajan perhe"
  }
 },
 "G2-830": {
  "match|Mitkä tekevät saman työn? Yhdistä vanha ja uusi.": {
   "hevosreki #fi2y-om-hestslede": "auto",
   "pesusaavi #tvattbalja": "pesukone",
   "lankapuhelin #fi2y-om-puhelin60": "matkapuhelin",
   "kirjoituskone #fi2y-om-skrivemaskin": "tietokone",
   "öljylamppu #fotogen": "sähkölamppu"
  },
  "fill|Mikä laite se on? Kirjoita.": {
   "Se antaa valoa ilman sähköä. #fotogen": "öljylamppu",
   "Se pesee ja linkoaa. #tvattmaskin": "pesukone",
   "Se lyö kirjaimet paperiin. #fi2y-om-skrivemaskin": "kirjoituskone",
   "Sillä hangattiin vaatteet puhtaiksi. #fi2y-om-vaskebrett": "pyykkilauta",
   "Se soittaa musiikkia. #fi2y-om-platespiller": "levysoitin",
   "Sillä mitataan juoksijan aika. #sekuntikello": "sekuntikello"
  },
  "ask|Mieti ja rastita.": {
   "Miksi vanhoja laitteita on museossa?": "Niistä näkee, miten työt tehtiin ennen.~Museosta saa lainata ne kotiin./Ne toimivat paremmin kuin uudet laitteet.",
   "Vanha laite on rikki. Mihin se viedään?": "sähkölaitteiden keräykseen~paperinkeräykseen/metsän reunaan",
   "Miksi kirjoituskone jäi pois?": "Tietokoneella virheen voi korjata.~Kirjaimia ei enää tarvita./Paperia ei enää valmisteta.",
   "Mitä hyötyä pesukoneesta on?": "Ihmiselle jää aikaa muuhun.~Vaatteita ei enää tarvitse pestä./Pyykki pestään ilman sähköä.",
   "Mitä uudet laitteet tarvitsevat useammin kuin vanhat?": "sähköä~kynttilöitä/hevosia",
   "Sähköt katkeavat illalla. Mikä laite antaa silti valoa?": "öljylamppu~kattolamppu/televisio",
   "Mikä on vanhan ja uuden puhelimen yhteinen tehtävä?": "jutella kaukana olevan kanssa~ottaa kuvia ja katsoa videoita/näyttää karttaa",
   "Mitä hyötyä puhelimesta on hädässä?": "Voi soittaa apua heti.~Vahinkoa ei silloin voi sattua./Apua ei enää tarvita.",
   "Kolme naapuria ostaa yhteisen lumilingon. Mitä hyötyä siitä on?": "Rahaa ja tilaa säästyy.~Lunta sataa vähemmän./Linko ei mene koskaan rikki.",
   "Joku sanoo: ”Kaikki oli ennen huonommin.” Mikä vastaus on paras?": "Osa asioista oli hankalampia, osa toimi hyvin.~Ennen kaikki oli paremmin./Vanhoista laitteista ei voi oppia enää mitään.",
   "Mikä muuttuu, kun kirjeen tilalle tulee viesti?": "Vastausta ei tarvitse odottaa päiviä.~Ihmisillä ei ole enää asiaa toisilleen./Kirjoitusvirheitä ei tule enää.",
   "Miksi vanha laite kannattaa usein korjata?": "Silloin syntyy vähemmän jätettä.~Korjattu laite on aina uutta nopeampi./Uusia laitteita ei myydä.",
   "Miksi samaa laitetta parannetaan yhä uudestaan?": "Käyttäjät huomaavat, mikä siinä on hankalaa.~Vanha laite katoaa itsestään./Kauppa kieltää vanhat laitteet.",
   "Milloin uusi laite ei ole paras?": "kun akku on tyhjä~kun on kiire/kun työ on raskas",
   "Mikä vanhassa laitteessa on yhä hyvää, vaikka uusi on nopeampi?": "Sen osaa usein korjata itse.~Se on aina kevyempi./Se tekee kaiken itse."
  }
 },
 "G2-754": {
  "sort|Kelpasiko tai kelpaako tämä maksuksi? Ympyröi kyllä tai ei.": {
   "markan kolikko sata vuotta sitten #fi2y-om-markka": "kyllä~ei",
   "simpukka kaupassa tänään #beach/seashell": "ei~kyllä",
   "puun lehti kaupassa tänään #spring/leaf": "ei~kyllä",
   "oravannahka vanhaan aikaan #fi2y-om-oravannahka": "kyllä~ei",
   "markan kolikko kaupassa tänään #fi2y-om-markka": "ei~kyllä",
   "kymmenen euron seteli tänään #fi2y-om-seteli10": "kyllä~ei",
   "kahden euron kolikko tänään #fi2y-om-eurot": "kyllä~ei",
   "oravannahka kaupassa tänään #fi2y-om-oravannahka": "ei~kyllä"
  },
  "match|Mikä kuva ja virke sopivat yhteen? Yhdistä.": {
   "#fi2y-om-oravannahka": "ennen kolikoita",
   "#fi2y-om-markka": "vuodesta 1860",
   "#fi2y-om-eurot": "vuodesta 2002",
   "#fi2y-om-kort": "ilman seteleitä",
   "#byteshandel": "tavara vaihdetaan tavaraan"
  },
  "ask|Mieti ja rastita.": {
   "Voiko kaupassa maksaa nyt markoilla?": "ei~kyllä, jos niitä on paljon/vain suurissa kaupoissa",
   "Tavara maksaa 3 €, ja annat 5 euron setelin. Mitä kauppias tekee?": "Hän antaa 2 euroa takaisin.~Hän pyytää vielä 2 euroa lisää./Hän pitää koko setelin.",
   "Mistä sana raha tulee?": "vanhasta sanasta, joka tarkoitti turkisnahkaa~kolikon ruotsinkielisestä nimestä/Suomen ensimmäisen pankin nimestä",
   "Miksi kolikko on kätevämpi kuin lehmä?": "Kolikon voi laittaa taskuun.~Kolikko painaa enemmän./Kolikko on aina arvokkaampi kuin lehmä.",
   "Miksi kolikossa on luku?": "Siitä näkee, minkä arvoinen kolikko on.~Siitä näkee, kuka kolikon omistaa./Siitä näkee, missä kaupassa se kelpaa.",
   "Mitä tapahtuu, kun aikuinen maksaa kortilla?": "Pankki siirtää rahan kauppiaalle.~Tavara on silloin ilmainen./Kauppias pitää kortin seuraavaan päivään asti.",
   "Missä euro on käytössä?": "Suomessa ja monessa muussa maassa~vain Suomessa/koko maailmassa",
   "Miksi vaihtokauppa oli hankalaa?": "Toinen ei aina tarvinnut tavaraasi.~Kaikki tavarat olivat liian halpoja./Kaupat olivat aina kiinni.",
   "Kortti ei näytä rahalta. Miksi sillä voi silti maksaa?": "Rahat ovat pankissa.~Kortti on vanha seteli./Kauppias antaa tavaran lahjaksi.",
   "Mistä käteistä saa nykyään, kun pankki on kiinni?": "automaatista~postilaatikosta/kirjastosta",
   "Mummi löytää laatikosta markkoja. Mitä niillä voi tehdä?": "katsella ja säästää muistona~maksaa ostokset lähikaupassa/antaa bussissa kuljettajalle",
   "Kaikki sähköt ovat poikki. Millä voi luultavasti maksaa?": "seteleillä ja kolikoilla~kortilla/puhelimella",
   "Miksi monessa maassa on sama raha?": "Kaupankäynti maiden välillä on helpompaa.~Kolikoiden kuvat ovat kauniimpia./Kaikki asuvat silloin samassa maassa.",
   "Mikä on ollut samaa kaikkina aikoina?": "Molempien piti hyväksyä kauppa.~Rahassa oli aina presidentin kuva./Tavarat maksoivat aina saman verran.",
   "Miksi rahaa ei saa painaa itse?": "Silloin rahaan ei voisi luottaa.~Paperi loppuisi kaupoista./Painokone ei mahdu kenenkään kotiin."
  }
 },
 "G2-620": {
  "match|Mikä virke sopii kuvaan? Yhdistä.": {
   "#ljusgrav": "pyhäinpäivä",
   "#chanukkia": "hanukka",
   "#kaksi-kynttilaa": "itsenäisyyspäivä",
   "#luciakid": "Lucia",
   "#fi2y-on-juletre": "joulu"
  },
  "tf|Palaako tässä valo pimeänä vuodenaikana? Ympyröi kyllä tai ei.": {
   "Itsenäisyyspäivänä ikkunalla on kynttilät.": "kyllä~ei",
   "Mökin laiturilla syödään eväitä.": "ei~kyllä",
   "Jäätelö syödään rannalla.": "ei~kyllä",
   "Lucia kantaa kruunua, jossa on valoja.": "kyllä~ei",
   "Juhannuksena on valoisaa koko yön.": "ei~kyllä",
   "Kesällä uidaan järvessä.": "ei~kyllä",
   "Vappuna torilla myydään ilmapalloja.": "ei~kyllä",
   "Pyhäinpäivänä haudalla palaa lyhty.": "kyllä~ei",
   "Joulukuusessa on valoja.": "kyllä~ei",
   "Hanukkana sytytetään kynttelikkö.": "kyllä~ei"
  },
  "cell|Täydennä taulukko tekstin avulla.": {
   "Ikkunalla on kaksi kynttilää – juhla tai päivä": "itsenäisyyspäivä",
   "Päivä on lyhimmillään – juhla tai päivä": "talvipäivänseisaus",
   "Haudalle viedään kynttilä – juhla tai päivä": "pyhäinpäivä",
   "Kuljetaan kulkueessa – juhla tai päivä": "Lucian päivä",
   "Juhla kestää kahdeksan päivää – juhla tai päivä": "hanukka"
  },
  "ask|Rastita.": {
   "Mitä talvipäivänseisauksen jälkeen tapahtuu?": "Päivät alkavat pidentyä.~Lumi sulaa heti./Yöt alkavat pidentyä.",
   "Miksi haudoilla palaa pyhäinpäivänä paljon kynttilöitä?": "Silloin muistellaan kuolleita.~Silloin etsitään eksyneitä./Silloin on Suomen syntymäpäivä.",
   "Mitä talvipäivänseisaus tarkoittaa?": "Se on vuoden lyhin päivä.~Se on talven kylmin päivä./Silloin kellot pysäytetään.",
   "Milloin on Lucian päivä?": "13. joulukuuta~6. joulukuuta/1. tammikuuta",
   "Miten hanukan kynttilät sytytetään?": "Joka ilta yksi lisää.~Kaikki heti ensimmäisenä iltana./Yksi kynttilä koko juhlan ajan.",
   "Mikä juhla on 6. joulukuuta?": "itsenäisyyspäivä~hanukka/pyhäinpäivä"
  },
  "ask|Vertaa ja rastita.": {
   "Montako kynttilää apukynttilällä sytytetään viidentenä iltana?": "viisi~kolme/yhden",
   "Mitä yhteistä illoissa on?": "Molemmissa sytytetään valo.~Molemmissa pelataan hyrrällä./Molemmissa mennään kirkkoon.",
   "Kumpi tapahtuu syksyllä ennen joulukuuta?": "käynti haudalla~Lucia-kulkue/molemmat samana päivänä",
   "Mihin valo liittyy Paavon kertomuksessa?": "isoisän muistoon~Suomen juhlapäivään/Lucian kruunuun",
   "Mitä päivää Lumi juhlii?": "Suomen itsenäisyyspäivää~vuoden lyhintä päivää/pyhäinpäivää",
   "Miksi Arinin parvekkeella on valoja?": "Perhe pitää valoista.~Perhe odottaa vieraita./Naapuri on pyytänyt sitä.",
   "Mikä on totta molemmista?": "Molemmilla on valoja illalla.~Molemmat käyvät illalla kirkossa./Molemmat hiihtävät.",
   "Mistä valo tulee Selinin illassa?": "otsalampuista ja nuotiosta~kuusesta/Lucian kruunusta",
   "Milloin Miriamin ikkunalla on eniten valoa?": "viimeisenä iltana~ensimmäisenä iltana/joka ilta yhtä paljon",
   "Mitä Juho tutkii?": "päivän pituutta~kynttilöiden määrää/lumen syvyyttä"
  }
 },
 "G2-751": {
  "fill|Mikä rakennus se on? Kirjoita.": {
   "#kirche": "kirkko",
   "#moske": "moskeija",
   "#synagoge": "synagoga"
  },
  "match|Mikä virke sopii kuvaan? Yhdistä.": {
   "#fi2y-om-raamattu": "kristittyjen kirja",
   "#koranen": "muslimien kirja",
   "#minarett": "moskeijan torni",
   "#kyrkklocka": "kutsuu jumalanpalvelukseen",
   "#fi2y-om-skoav": "jätetään moskeijan ovelle",
   "#torarulle": "juutalaisten kirja"
  },
  "cell|Täydennä taulukko. Sanat: kristityt, juutalaiset, Koraani.": {
   "kirkko – ketkä siellä käyvät": "kristityt",
   "moskeija – pyhä kirja": "Koraani",
   "synagoga – ketkä siellä käyvät": "juutalaiset"
  },
  "ask|Mieti ja rastita.": {
   "Miten vierailija toimii pyhässä paikassa?": "Hän puhuu hiljaa ja kysyy, mitä saa tehdä.~Hän juoksee ja huutaa./Hän nostaa kirjat hyllystä kysymättä.",
   "Miksi luokka käy katsomassa eri uskontojen rakennuksia?": "Vieraana voi oppia uutta.~Jokaisen pitää valita niistä yksi./Siellä saa aina lahjan mukaan.",
   "Miksi vieras kysyy luvan, ennen kuin hän ottaa kuvan?": "Joku voi olla rukoilemassa.~Kamera menisi muuten heti rikki./Kuvista maksetaan sakko.",
   "Mikä on yhteistä kaikille kolmelle rakennukselle?": "Ihmiset kokoontuvat sinne.~Niissä on kello tornissa./Niissä on aina punainen katto.",
   "Seinillä on ikoneja, ja ilmassa tuoksuu suitsuke. Missä olet?": "ortodoksisessa kirkossa~moskeijassa/synagogassa",
   "Kaapissa on pitkä kirjakäärö. Missä olet?": "synagogassa~moskeijassa/ortodoksisessa kirkossa",
   "Lattialla on matto, ja kengät jäävät ovelle. Missä olet?": "moskeijassa~synagogassa/luterilaisessa kirkossa",
   "Urut soivat, ja seinällä on virsien numerot. Missä olet?": "luterilaisessa kirkossa~synagogassa/moskeijassa"
  },
  "cell|Täydennä taulukko. Sanat: muslimit, Raamattu, Toora.": {
   "kirkko – pyhä kirja": "Raamattu",
   "moskeija – ketkä siellä käyvät": "muslimit",
   "synagoga – pyhä kirja": "Toora"
  },
  "cell|Täydennä taulukko. Sanat: Koraani, juutalaiset, kristityt.": {
   "kirkko – ketkä siellä käyvät": "kristityt",
   "moskeija – pyhä kirja": "Koraani",
   "synagoga – ketkä siellä käyvät": "juutalaiset"
  },
  "cell|Täydennä taulukko. Sanat: Toora, Raamattu, muslimit.": {
   "kirkko – pyhä kirja": "Raamattu",
   "moskeija – ketkä siellä käyvät": "muslimit",
   "synagoga – pyhä kirja": "Toora"
  },
  "cell|Täydennä taulukko. Sanat: juutalaiset, Koraani, kristityt.": {
   "kirkko – ketkä siellä käyvät": "kristityt",
   "moskeija – pyhä kirja": "Koraani",
   "synagoga – ketkä siellä käyvät": "juutalaiset"
  },
  "cell|Täydennä taulukko. Sanat: Raamattu, Toora, muslimit.": {
   "kirkko – pyhä kirja": "Raamattu",
   "moskeija – ketkä siellä käyvät": "muslimit",
   "synagoga – pyhä kirja": "Toora"
  },
  "cell|Täydennä taulukko. Sanat: Koraani, kristityt, juutalaiset.": {
   "kirkko – ketkä siellä käyvät": "kristityt",
   "moskeija – pyhä kirja": "Koraani",
   "synagoga – ketkä siellä käyvät": "juutalaiset"
  },
  "cell|Täydennä taulukko. Sanat: muslimit, Toora, Raamattu.": {
   "kirkko – pyhä kirja": "Raamattu",
   "moskeija – ketkä siellä käyvät": "muslimit",
   "synagoga – pyhä kirja": "Toora"
  },
  "cell|Täydennä taulukko. Sanat: juutalaiset, kristityt, Koraani.": {
   "kirkko – ketkä siellä käyvät": "kristityt",
   "moskeija – pyhä kirja": "Koraani",
   "synagoga – ketkä siellä käyvät": "juutalaiset"
  },
  "cell|Täydennä taulukko. Sanat: Toora, muslimit, Raamattu.": {
   "kirkko – pyhä kirja": "Raamattu",
   "moskeija – ketkä siellä käyvät": "muslimit",
   "synagoga – pyhä kirja": "Toora"
  },
  "ask|Rastita.": {
   "Milloin sapatti alkaa?": "perjantai-iltana~sunnuntaiaamuna/keskiviikkona",
   "Miksi Tooran kanssa ollaan varovaisia?": "Se on kirjoitettu käsin.~Se on tehty lasista./Se on lainassa kirjastosta.",
   "Kuka rakensi moskeijan?": "tataarit~luterilainen kirkko/Järvenpään koulu",
   "Miksi eteisessä on paljon kenkiä?": "Sisällä kuljetaan ilman kenkiä.~Kengät on unohdettu sinne./Kengät viedään suutarille korjattaviksi.",
   "Mistä kirkko on rakennettu?": "puusta~kivestä/tiilestä",
   "Mistä tietää, että kirkkoa pidetään tärkeänä?": "Sitä suojellaan.~Se on Suomen suurin./Se on aivan uusi.",
   "Mitä ikoni tarkoittaa?": "pyhää kuvaa~kuoron johtajaa/ohutta kynttilää",
   "Mistä musiikki tulee tässä kirkossa?": "laulajilta~uruista/pianosta",
   "Mikä kipa on?": "pieni päähine~kirjakäärö/kaapin avain",
   "Miksi opas käyttää sitä?": "Hän kunnioittaa sillä Jumalaa.~Hänen korvansa palelevat./Ryhmä löytää hänet siitä."
  }
 },
 "G2-142": {
  "match|Mitä kuvassa on? Yhdistä.": {
   "#fi2y-om-ganesha": "norsun pää",
   "#fi2y-om-tempelklokke": "soitetaan sisään tullessa",
   "#fi2y-om-bonneflagg": "liehuvat tuulessa",
   "#fi2y-om-skoav": "jäävät ovelle",
   "#fi2y-om-rokelse": "tuoksuu",
   "#fi2y-om-buddha": "istuu rauhassa"
  },
  "tf|Käyttäytyykö vieras temppelissä oikein? Ympyröi kyllä tai ei.": {
   "Puhut hiljaisella äänellä.": "kyllä~ei",
   "Annat muiden rukoilla rauhassa.": "kyllä~ei",
   "Kiipeät patsaan syliin.": "ei~kyllä",
   "Kysyt, saako ottaa kuvan.": "kyllä~ei",
   "Riisut kengät ovella.": "kyllä~ei",
   "Otat hedelmän alttarilta.": "ei~kyllä",
   "Kuuntelet, kun opas kertoo.": "kyllä~ei",
   "Naurat, kun joku rukoilee.": "ei~kyllä",
   "Juokset salin poikki.": "ei~kyllä",
   "Soitat musiikkia puhelimesta.": "ei~kyllä"
  },
  "sort|Kumpaan temppeliin se kuuluu? Rastita.": {
   "Ganeshan kuva": "hindutemppeli~buddhalainen temppeli",
   "kuva Buddhasta puun alla": "buddhalainen temppeli~hindutemppeli",
   "värikkäät rukousliput": "buddhalainen temppeli~hindutemppeli",
   "monta jumalaa": "hindutemppeli~buddhalainen temppeli",
   "Raman ja Sitan kuva": "hindutemppeli~buddhalainen temppeli",
   "Krishnan patsas": "hindutemppeli~buddhalainen temppeli",
   "Buddhan patsas": "buddhalainen temppeli~hindutemppeli",
   "Buddhan opetuksia": "buddhalainen temppeli~hindutemppeli"
  },
  "ask|Mieti ja rastita.": {
   "Mistä Ganeshan tunnistaa?": "norsun päästä~pitkästä parrasta/sinisestä hatusta",
   "Missä Suomessa on buddhalainen temppeli?": "esimerkiksi Turussa~ei missään/vain Lapissa",
   "Miksi temppeliin tuodaan kukkia ja hedelmiä?": "Ne ovat lahja.~Ne myydään turisteille./Ne kuivataan lattialla talvea varten.",
   "Kuka Buddha oli?": "opettaja~kuuluisa laulaja/temppelin rakentaja",
   "Miksi vieras puhuu temppelissä hiljaa?": "Moni on tullut rukoilemaan.~Puhuminen on siellä aina kielletty./Opas on väsynyt.",
   "Mitä tehdään molempien temppelien ovella?": "Riisutaan kengät.~Laitetaan hattu päähän./Lauletaan kovaa.",
   "Mitä vain Priya tekee?": "Hän soittaa kelloa.~Hän riisuu kengät./Hän istuu hiljaa.",
   "Miksi Maijan temppelissä kuulee hengityksen?": "Siellä on hyvin hiljaista.~Siellä on kylmä./Opas soittaa kelloa.",
   "Miksi liput vaihdetaan?": "Tuuli ja aurinko kuluttavat ne.~Niissä on väärä kieli./Ne haalistuvat, jos niitä katsoo liikaa.",
   "Mitä Buddha tekstin mukaan neuvoi?": "olemaan ystävällinen~kertomaan Ramasta/soittamaan kelloa",
   "Miten luokka tietää, mihin kengät laitetaan?": "Muidenkin kengät ovat hyllyllä.~Lammen vieressä on kengille tarkoitettu matto./Lampi näyttää suunnan."
  },
  "tick|Mikä kuuluu kumpaankin temppeliin tekstin mukaan? Rastita. Joskus sopii molempiin.": {
   "suitsuke": "buddhalainen temppeli~hindutemppeli",
   "Ganesha": "hindutemppeli~buddhalainen temppeli",
   "kengät pois": "hindutemppeli,buddhalainen temppeli",
   "Buddha": "buddhalainen temppeli~hindutemppeli",
   "mattoja": "hindutemppeli,buddhalainen temppeli",
   "monta patsasta": "hindutemppeli~buddhalainen temppeli",
   "pölyjen pyyhkiminen": "hindutemppeli,buddhalainen temppeli",
   "rukousliput": "buddhalainen temppeli~hindutemppeli",
   "makea pala": "hindutemppeli~buddhalainen temppeli",
   "Rama ja Sita": "hindutemppeli~buddhalainen temppeli",
   "istutaan lattialla": "hindutemppeli,buddhalainen temppeli",
   "Buddhan neuvo": "buddhalainen temppeli~hindutemppeli",
   "kengät hyllyllä": "hindutemppeli,buddhalainen temppeli",
   "Ganeshan patsas": "hindutemppeli~buddhalainen temppeli",
   "lampi pihalla": "buddhalainen temppeli~hindutemppeli"
  }
 },
 "G2-144": {
  "sort|Kuuluuko se diwaliin? Ympyröi kyllä tai ei.": {
   "Poltetaan juhannuskokko. #juhannuskokko": "ei~kyllä",
   "Koristellaan joulukuusi. #fi2y-on-juletre": "ei~kyllä",
   "Sytytetään pieni savilamppu. #diya": "kyllä~ei",
   "Maalataan munia. #easter/egg": "ei~kyllä",
   "Siivotaan koti juhlaa varten. #around the house/broom": "kyllä~ei",
   "Sytytetään hanukan kynttelikkö. #chanukkia": "ei~kyllä",
   "Tavataan ystäviä. #idfest": "kyllä~ei",
   "Annetaan makeisia. #fi2y-om-makeiset": "kyllä~ei"
  },
  "ask|Rastita.": {
   "Miten kertomus päättyy?": "Rama ja Sita ovat yhdessä.~Sita jää saarelle./Rama ja Hanuman riitelevät metsässä.",
   "Mikä diya on?": "pieni savilamppu~kuninkaan kruunu/pitkä silta",
   "Millainen kuningas Ravana oli kertomuksessa?": "paha~ystävällinen/laiska",
   "Kuka viettää diwalia?": "hindut ja moni muu~kaikki suomalaiset/vain lapset",
   "Miksi ihmiset sytyttivät lamppuja?": "Rama ja Sita tulivat kotiin pimeässä.~Ravana pelkäsi valoa./Metsässä oli kylmä."
  },
  "ask|Mieti ja rastita.": {
   "Minä muuna syksyn tai talven juhlana sytytetään kynttilöitä?": "hanukkana~juhannuksena/vappuna",
   "Miltä Sitasta luultavasti tuntui saarella?": "Hän ikävöi kotiin.~Hän halusi jäädä sinne./Hän viihtyi Ravanan luona.",
   "Miksi diwalina siivotaan ja koristellaan?": "Juhlalle halutaan kaunis koti.~Ravana tulee vieraaksi./Lamput pitää piilottaa.",
   "Millainen Hanuman on kertomuksessa?": "rohkea ja uskollinen~laiska ja vihainen/yksinäinen ja kateellinen",
   "Miksi Rama tarvitsi muita?": "Meri oli liian vaikea ylittää yksin.~Hän ei tiennyt, kuka Sita on./Muut olivat häntä vanhempia.",
   "Mitä valo voi tarkoittaa tässä kertomuksessa?": "Hyvä voittaa pahan.~Yö ei lopu koskaan./Lamput ovat kalliita."
  }
 },
 "G1-025": {
  "sort|Kuuluuko se pesah-pöytään? Ympyröi kyllä tai ei.": {
   "kirja, josta kertomus luetaan #fi2y-om-bok4": "kyllä~ei",
   "mämmi #fi2y-oF-mammi": "ei~kyllä",
   "matsa eli litteä leipä #matza": "kyllä~ei",
   "malja, jossa on viiniä tai mehua #fi2y-om-vinbeger": "kyllä~ei",
   "kitkerät yrtit #fi2y-om-bitter": "kyllä~ei",
   "Lucian pulla #lussekatt": "ei~kyllä",
   "nakit ja muusi #fi2y-oF-nakit": "ei~kyllä",
   "laskiaispulla #fi2y-oF-laskiaispulla": "ei~kyllä"
  },
  "match|Mistä se muistuttaa pesahina? Yhdistä.": {
   "matsa #matza": "kiire",
   "kirja #fi2y-om-bok4": "kertomus",
   "kitkerät yrtit #fi2y-om-bitter": "orjuus"
  },
  "ask|Rastita.": {
   "Kuka esittää kysymyksen?": "Ari, joka on nuorin~isoisä, joka on vanhin/Yael, joka lukee kirjaa",
   "Mistä isoisä kertoo?": "matkasta vapauteen~Lucian kulkueesta/omasta koulustaan",
   "Mitä lapset etsivät?": "palaa matsaa~kadonnutta kirjaa/maalattua munaa",
   "Miksi leipä on litteää?": "Se ei ehtinyt nousta.~Taikinaan lisättiin hunajaa./Uuni oli liian pieni.",
   "Mitä Samuel etsii sohvan alta?": "leivänmuruja~pesah-lahjoja/kadonneita avaimia",
   "Mitä leipää pesahina syödään?": "matsaa~ruisleipää/pullaa",
   "Miksi yrtti on kitkerää?": "Se muistuttaa orjuudesta.~Se on mennyt vanhaksi./Äiti unohti sokerin.",
   "Mistä lopuksi lauletaan?": "vapaudesta~omenoista/keväästä",
   "Miksi Iida on mukana?": "Hänet on kutsuttu.~Hän on Benjaminin sisko./Hän eksyi väärään taloon.",
   "Mitä täti pitää tärkeänä?": "vapautta~naapurin apua/vanhoja tavaroita"
  }
 },
 "G2-143": {
  "ask|Mieti ja rastita.": {
   "Miksi paanut ladotaan limittäin?": "Vesi valuu pois.~Katto kevenee./Paanuja menee vähemmän.",
   "Mistä paanut on tehty?": "puusta~lasista/paperista",
   "Mikä on kuvio?": "Sama osa toistuu.~Jokainen osa on erilainen./Kuvassa on vain yksi väri.",
   "Miten tarkistat, että tähti on samanlainen joka puolelta?": "Taitan paperin keskeltä.~Lasken tähden värit./Punnitsen paperin.",
   "Mikä sivun laatassa toistuu?": "tähti~ympyrä/sydän",
   "Mitä moskeijan seiniin ei yleensä kuvata?": "ihmisiä ja eläimiä~tähtiä ja kukkia/neliöitä ja viivoja",
   "Miksi kuvio pitää suunnitella ensin?": "Silloin se mahtuu seinään tasan.~Silloin ei tarvita värejä./Muuten laatat ovat liian raskaita kantaa.",
   "Kuviosta puuttuu yksi laatta. Mistä tiedät, millainen se on?": "Katson, mikä osa toistuu.~Valitsen kauneimman värin./Mittaan seinän korkeuden viivaimella.",
   "Mitä samaa on laattaseinässä ja paanukatossa?": "Sama pala toistuu.~Molemmat on tehty puusta./Molemmissa on kahdeksankärkisiä tähtiä.",
   "Tähdessä on kahdeksan kärkeä. Montako kärkeä on kahdessa tähdessä?": "16~10/18",
   "Kuviossa vuorottelevat vihreä ja keltainen. Mitä tulee keltaisen jälkeen?": "vihreä~keltainen/punainen"
  }
 },
 "G2-030": {
  "match|Mikä nimi on missäkin kirjassa? Yhdistä.": {
   "Toora #torarulle": "Avraham",
   "Koraani #koranen": "Ibrahim",
   "Raamattu #fi2y-om-raamattu": "Abraham"
  },
  "ask|Rastita.": {
   "Kenen kanssa Abraham lähti matkaan?": "Saaran kanssa~aivan yksin/kuninkaan kanssa",
   "Miksi Abraham katsoi tähtiä?": "Ne näyttivät, kuinka suuri suku tulee.~Hän oli eksynyt ja etsi pohjoista./Hän halusi keksiä uuden tähtikuvion.",
   "Missä Abraham ja Saara asuivat matkalla?": "teltassa~linnassa/laivassa",
   "Miltä Abrahamista luultavasti tuntui lähtiessä?": "jännittävältä ja toiveikkaalta~tylsältä/nälkäiseltä",
   "Ketkä kertovat Abrahamista?": "juutalaiset, kristityt ja muslimit~vain kristityt/hindut ja buddhalaiset, eivät muut"
  },
  "tf|Sopiiko se kaikkiin kolmeen uskontoon? Ympyröi kyllä tai ei.": {
   "Hänen nimensä sanotaan täysin samalla tavalla.": "ei~kyllä",
   "Kaikki kokoontuvat samassa rakennuksessa.": "ei~kyllä",
   "Abraham on tärkeä esikuva.": "kyllä~ei",
   "Kertomus luetaan samasta kirjasta.": "ei~kyllä",
   "Abraham lähti pitkälle matkalle.": "kyllä~ei",
   "Kaikki viettävät samoja juhlia.": "ei~kyllä",
   "Abrahamista tuli isä.": "kyllä~ei",
   "Abraham luotti Jumalaan.": "kyllä~ei"
  },
  "cell|Täydennä taulukko. Uskonnot: juutalaisuus, kristinusko, islam.": {
   "Hanna – nimi, jota hän käyttää": "Avraham",
   "Hanna – uskonto": "juutalaisuus",
   "Pietari – uskonto": "kristinusko",
   "Zahra – nimi, jota hän käyttää": "Ibrahim",
   "Zahra – uskonto": "islam",
   "Pietari – nimi, jota hän käyttää": "Abraham"
  }
 },
 "G2-752": {
  "match|Mitä kuvassa on? Yhdistä.": {
   "#predikstol": "pappi puhui",
   "#kirkkovene": "soudettiin kirkkoon",
   "#fi2y-om-tapuli": "kellot soivat",
   "#dopfunt": "vauvan kaste",
   "#fi2y-om-hestslede": "talvella kirkkoon",
   "#fi2y-om-vaivaisukko": "rahaa köyhille"
  },
  "tf|Oliko näin 200 vuotta sitten? Ympyröi kyllä tai ei.": {
   "Penkeissä oli lämmitys.": "ei~kyllä",
   "Kirkkoon ajettiin autolla.": "ei~kyllä",
   "Kellojen soitto kuului kauas.": "kyllä~ei",
   "Kirkon luona kuultiin uutisia.": "kyllä~ei",
   "Kirkossa oli kaiuttimet ja mikrofoni.": "ei~kyllä",
   "Kirkon pihalla oli bussipysäkki.": "ei~kyllä",
   "Uutiset luettiin puhelimesta.": "ei~kyllä",
   "Talvella tultiin reellä.": "kyllä~ei",
   "Järven yli soudettiin yhdessä.": "kyllä~ei",
   "Penkit olivat kovaa puuta.": "kyllä~ei"
  },
  "gap|Kirjoita puuttuvat sanat. Yksi sana jää yli.": {
   "Kyläläiset soutivat kirkkoon yhteisellä ___.": "veneellä",
   "Matka kesti monta tuntia, joten mukana oli ___.": "eväät",
   "Kellojen ääni tuli ___.": "tapulista",
   "Talvella järvi oli ___, ja kirkkoon mentiin reellä.": "jäässä",
   "Talvella järvi oli jäässä, ja kirkkoon mentiin ___.": "reellä",
   "Kirkossa oli kylmä, joten päällä pidettiin ___.": "turkki",
   "Kirkonmäellä tavattiin ___ ja kuultiin uutisia.": "tuttuja",
   "Kirkonmäellä tavattiin tuttuja ja kuultiin ___.": "uutisia",
   "Köyhille annettiin rahaa, ja se laitettiin vaivaisukon ___.": "lippaaseen",
   "Pappi nousi ___ ja puhui pitkään.": "saarnatuoliin",
   "Lapset istuivat kovilla ___.": "penkeillä",
   "Vauva kastettiin ___.": "vedellä",
   "Kesäaamuna soutajia oli monta ___.": "paria",
   "Kun kello soi, veneet olivat jo ___.": "rannassa",
   "Illalla soudettiin takaisin ___.": "kotiin"
  },
  "ask|Mieti ja rastita.": {
   "Miksi kirkkomatka oli lapsista jännittävä?": "Perillä tapasi muita lapsia.~Kirkossa oli leikkipuisto./Matkalla sai ajaa itse.",
   "Miksi kirkonmäellä viivyttiin pitkään?": "Siellä vaihdettiin kuulumisia.~Siellä nukuttiin yöt./Kirkon ovi oli lukossa.",
   "Miksi kylällä oli yhteinen vene?": "Yksin iso vene olisi ollut kallis.~Oma vene oli kielletty./Vene upposi, jos siinä oli vain yksi.",
   "Miksi talvella tultiin reellä?": "Reki liukuu lumella ja jäällä.~Reki kulkee ilman hevosta./Reessä oli lämmitys.",
   "Miksi kirkot rakennettiin usein veden äärelle?": "Veneellä pääsi helpommin kuin metsän läpi.~Metsään ei saanut mennä./Kalastajat asuivat kirkossa.",
   "Mistä rahat tulivat vaivaisukolle?": "Kirkkovieraat antoivat niitä.~Pankki lähetti niitä./Ne löydettiin järvestä.",
   "Miksi kello soi niin kovaa?": "Kaukanakin asuvat kuulivat sen.~Kelloa ei osattu soittaa hiljaa./Linnut piti ajaa pois.",
   "Miksi veneessä lauletaan?": "Kaikki soutavat samaan tahtiin.~Kalat pelästyvät pois./Vene kulkee tuulella.",
   "Miksi Kaisa herää niin aikaisin?": "Soutumatka on pitkä.~Kalat syövät aamulla./Kirkko on kotipihalla.",
   "Mitä kirkonmäki oli Matin aikana?": "paikka, jossa uutiset kulkivat~paikka, jossa käytiin koulua/paikka, jossa nukuttiin koko yö",
   "Miksi uutiset kuultiin juuri siellä?": "Koko kylä tuli sinne.~Siellä oli radio./Lehdet painettiin kirkossa.",
   "Miksi Liisalla on lapaset sisällä?": "Kirkossa on kylmä.~Lapaset ovat uudet./Isä on hukannut omansa.",
   "Mihin Liisan kolikko käytetään?": "köyhien auttamiseen~hevosen heinään/uuden uunin ostamiseen",
   "Miksi joku järven takana nostaa päänsä?": "Hän kuulee kellon.~Hän näkee Heikin kasvot./Hänen veneensä vuotaa.",
   "Miksi koko torni humisee?": "Iso kello soi kovaa.~Ulkona myrskyää./Ukki laulaa portaissa.",
   "Miksi Anna kantaa kenkiään?": "Hän säästää niitä.~Ne ovat märät./Ne ovat toisen lapsen.",
   "Miksi kengät laitetaan jalkaan juuri portilla?": "Kirkkoon mennään siististi puettuna.~Metsäpolku on liukas./Kirkossa on kylmä lattia."
  }
 },
 "G2-124": {
  "tf|Saako vastauksen katsomalla tai mittaamalla? Ympyröi kyllä tai ei.": {
   "Mikä on elämässä tärkeintä?": "ei~kyllä",
   "Montako ikkunaa luokassa on?": "kyllä~ei",
   "Mitä tarkoittaa olla onnellinen?": "ei~kyllä",
   "Kelluuko korkki vedessä?": "kyllä~ei",
   "Onko aina pakko kertoa totuus?": "ei~kyllä",
   "Mikä tekee ystävästä hyvän?": "ei~kyllä",
   "Kuinka pitkä tämä pöytä on?": "kyllä~ei",
   "Voiko olla rohkea ja pelätä?": "ei~kyllä",
   "Mikä on reilua?": "ei~kyllä",
   "Minkä värinen koulun ovi on?": "kyllä~ei",
   "Kuinka monta minuuttia välitunti kestää?": "kyllä~ei",
   "Onko ulkona pakkasta?": "kyllä~ei",
   "Saako koskaan rikkoa sääntöä?": "ei~kyllä",
   "Voiko lahja olla liian suuri?": "ei~kyllä",
   "Montako ovea luokassa on?": "kyllä~ei",
   "Kumpi painaa enemmän, omena vai kirja?": "kyllä~ei"
  },
  "sort|Miten saat vastauksen? Rastita paras tapa.": {
   "Mikä on opettajan lempiruoka?": "kysyn~mittaan/pohdin",
   "Kuinka kauan jääpalan sulaminen kestää?": "mittaan~kysyn/pohdin",
   "Pitääkö aina jakaa omastaan?": "pohdin~mittaan/kysyn",
   "Kuinka korkea ovi on?": "mittaan~kysyn/pohdin",
   "Mitä kieliä uusi oppilas puhuu?": "kysyn~mittaan/pohdin",
   "Mikä tekee kodista kodin?": "pohdin~mittaan/kysyn",
   "Mahtuuko kaappi seinän viereen?": "mittaan~kysyn/pohdin",
   "Onko ystävä tärkeämpi kuin voitto?": "pohdin~mittaan/kysyn",
   "Mikä naapurin koiran nimi on?": "kysyn~mittaan/pohdin",
   "Mitä on rohkeus?": "pohdin~mittaan/kysyn",
   "Milloin kaverilla on syntymäpäivä?": "kysyn~mittaan/pohdin",
   "Montako askelta on portille?": "mittaan~kysyn/pohdin"
  },
  "ask|Mieti ja rastita.": {
   "Mistä huomaa, että kysymykseen on monta hyvää vastausta?": "Kaksi viisasta voi vastata eri tavalla.~Vastaus löytyy viivaimella./Siihen ei osaa vastata kukaan.",
   "Miten saat tietää, kuinka monta lintua käy ruokinnalla?": "Lasken ne monena päivänä.~Kysyn kaverin mielipidettä./Arvaan suuren luvun.",
   "Miten saat tietää, kumpi kivi on painavampi?": "Punnitsen kivet.~Äänestämme siitä./Mietin, kumpi on kauniimpi.",
   "Kaveri antaa eri vastauksen kuin sinä. Mitä kysyt?": "Miksi ajattelet niin?~Milloin olet hiljaa?/Kuka sinulle valehteli?",
   "Aada ja Vili ovat eri mieltä siitä, mikä on paras vuodenaika. Miten asia ratkeaa?": "Molemmat voivat olla oikeassa.~Mitataan, milloin on lämpimintä./Kysytään, kumpi on pidempi."
  },
  "sort|Miten vastauksen saa? Rastita.": {
   "Kuinka kauas pallo lentää?": "tutkimalla~pohtimalla",
   "Kumpi kivi on painavampi?": "tutkimalla~pohtimalla",
   "Kuka on sankari?": "pohtimalla~tutkimalla",
   "Montako siementä omenassa on?": "tutkimalla~pohtimalla",
   "Onko vesi lämpimämpää kuin eilen?": "tutkimalla~pohtimalla",
   "Onko rikas aina onnellinen?": "pohtimalla~tutkimalla",
   "Milloin on hyvä olla hiljaa?": "pohtimalla~tutkimalla",
   "Mitä tarkoittaa olla vapaa?": "pohtimalla~tutkimalla",
   "Kuinka syvä tämä kuoppa on?": "tutkimalla~pohtimalla",
   "Onko eläimillä oikeuksia?": "pohtimalla~tutkimalla"
  },
  "ask|Mikä on paras perustelu? Rastita.": {
   "Onko hyvä, että luokassa on sääntöjä?": "On, koska jokainen tietää, mitä odottaa.~On, koska säännöt ovat sääntöjä./Ei, koska maanantai on tylsä.",
   "Saako eläintä kiusata?": "Ei, koska eläinkin tuntee kipua.~Ei, koska on kesä./Ei, koska opettaja voi nähdä sen.",
   "Onko väärin ottaa toisen pyyhekumi kysymättä?": "On, koska toinen voi tarvita sitä.~On, koska minä sanon niin./On, koska pyyhekumi on ihan uusi ja valkoinen.",
   "Pitääkö lupaus pitää?": "Pitää, koska toinen luottaa siihen.~Pitää, koska niin vain on./Ei, koska on kiire.",
   "Kuka saa viimeisen pullan?": "Se, joka ei ole vielä saanut, koska muut ovat jo syöneet.~Minä, koska olen minä./Nopein, koska niin on aina ollut.",
   "Voiko olla rohkea ja pelätä?": "Voi, koska rohkea yrittää pelosta huolimatta.~Voi, koska kaikki tietävät sen./Ei, koska ei vain voi."
  }
 },
 "G2-125": {
  "tf|Pitikö lapsi lupauksensa? Ympyröi kyllä tai ei.": {
   "Siiri lainasi kirjan ja toi sen takaisin, kuten sovittiin.": "kyllä~ei",
   "Vilma lupasi ruokkia kalat. Hän muisti sen vasta viikon päästä.": "ei~kyllä",
   "Omar lupasi tulla kello kahdelta. Hän oli ovella ajoissa.": "kyllä~ei",
   "Saku lupasi antaa vuoron. Hän keinui koko välitunnin.": "ei~kyllä",
   "Niko lupasi odottaa portilla. Hän lähti kotiin yksin.": "ei~kyllä",
   "Ronja lupasi palauttaa sakset samana päivänä. Viikon päästä ne ovat yhä hänen repussaan.": "ei~kyllä",
   "Nelli lupasi pelata pienen veljen kanssa. He pelasivat kaksi peliä.": "kyllä~ei",
   "Leevi lupasi pitää salaisuuden. Hän kertoi sen koko luokalle.": "ei~kyllä",
   "Elmo lupasi olla kertomatta yllätysjuhlasta. Kukaan ei arvannut.": "kyllä~ei",
   "Aino lupasi hoitaa kaverin marsua. Hän vaihtoi veden joka päivä.": "kyllä~ei"
  },
  "ask|Rastita.": {
   "Noor lupasi tulla leikkimään, mutta hän sairastui ja soitti sinulle. Mitä ajattelet?": "Hän ei voinut sille mitään.~Hän valehteli minulle tahallaan./En kutsu häntä enää.",
   "Lupasit lainata pelisi kaverille, mutta se meni rikki. Mitä teet?": "Kerron sen heti.~Olen aivan hiljaa./Sanon, että peli on hukassa.",
   "Kaveri muisti lupauksensa ja tuli. Miltä sinusta voi tuntua?": "iloiselta~nololta/vihaiselta",
   "Kaveri antaa lempipelinsä sinulle lainaksi. Miksi hän uskaltaa?": "Hän luottaa sinuun.~Hän on sinulle vihainen./Hän ei muista nimeäsi.",
   "Sisko lupasi auttaa läksyissä, ja hän auttoi. Mitä sanot?": "Kiitos, kun muistit.~En usko sinua enää./Anteeksi, etten auttanut.",
   "Kaverisi kertoi salaisuutesi muille. Miltä sinusta voi tuntua?": "pettyneeltä~ylpeältä/nälkäiseltä",
   "Kaveri lupasi soittaa illalla, mutta puhelin ei soi. Mitä teet?": "Kysyn huomenna, mitä tapahtui.~Lopetan ystävyyden heti./Kerron kaikille, että hän valehtelee.",
   "Unohdit lupauksesi. Mitä sanot?": "Anteeksi, unohdin sen.~Et sinä sitä tarvinnut./En minä luvannut mitään."
  },
  "tf|Onko tämä lupaus sellainen, jonka voi antaa? Ympyröi kyllä tai ei.": {
   "Lupaan, ettei koskaan sada.": "ei~kyllä",
   "Lupaan olla paras kaikessa.": "ei~kyllä",
   "Lupaan yrittää parhaani.": "kyllä~ei",
   "Lupaan soittaa, kun olen perillä.": "kyllä~ei",
   "Lupaan, etten kerro, että sinua lyödään.": "ei~kyllä",
   "Lupaan olla kertomatta syntymäpäivälahjasta.": "kyllä~ei",
   "Lupaan tehdä aina kaiken, mitä sinä käsket.": "ei~kyllä",
   "Lupaan odottaa sinua portilla.": "kyllä~ei",
   "Lupaan palauttaa kynän tunnin jälkeen.": "kyllä~ei",
   "Lupaan antaa sinulle kaikki rahani.": "ei~kyllä"
  },
  "ask|Mitä voi tehdä? Rastita.": {
   "Kaveri pyytää lupaamaan, ettet kerro hänen mustelmistaan. Mitä teet?": "Kerron luotettavalle aikuiselle.~Lupaan ja olen hiljaa./Kerron siitä koko luokalle.",
   "Joku lupaa sinulle liikaa. Mistä sen huomaa?": "Sitä ei kukaan voisi tehdä.~Hän puhuu hiljaa./Hän on sinua vanhempi.",
   "Huomaat, ettet ehdi ajoissa. Mitä teet?": "Kerron siitä heti.~Keksin tarinan huomenna./En sano mitään, ehkä kukaan ei huomaa.",
   "Miten luottamus kasvaa?": "Tekee, mitä on luvannut.~Lupaa joka päivä enemmän./Antaa toiselle karkkia.",
   "Leevi kertoi salaisuutesi. Nyt hän pyytää anteeksi. Mitä voit tehdä?": "Kerron, miltä se tuntui.~Kerron kaikille hänen salaisuutensa./Nauran ja sanon, ettei se haittaa, vaikka haittaa.",
   "Sovitte leikin kello viideksi, mutta kaverin mummo joutuu sairaalaan. Mitä sanot?": "Se ei haittaa, leikitään toiste.~Lupaus on lupaus, sinun on tultava./En leiki sinun kanssasi enää."
  },
  "ask|Mieti ja rastita.": {
   "Mikä oli Ainolle vaikeaa?": "Hän halusi heti uimaan.~Hän pelkäsi marsua./Hän ei löytänyt häkkiä.",
   "Miksi Venla voi antaa marsun Ainolle toistekin?": "Aino hoiti sen, vaikka oli muuta tekemistä.~Aino ei pitänyt uimisesta./Aino osti marsulle uuden häkin.",
   "Miksi Leevi kertoi salaisuuden?": "Hän halusi, että muut nauravat.~Hän halusi auttaa Oskaria./Opettaja kysyi sitä.",
   "Mitä Leevi voi tehdä nyt?": "pyytää anteeksi Oskarilta~kertoa lisää juttuja/odottaa, että Oskari unohtaa",
   "Miksi ryhmä ei ole vihainen?": "Noor ei voinut tulla sairaana.~Ryhmä ei halunnut Nooria mukaan./Noor oli unohtanut koko asian.",
   "Miten Noor piti lupauksensa mahdollisimman hyvin?": "Kuva tuli silti perille.~Hän tuli kouluun kuumeessa./Hän siirsi esitelmää viikolla.",
   "Miksi Miika kertoi tädille?": "Serkku oli vaarassa.~Hän oli serkulle kateellinen./Hän halusi itse tulitikut.",
   "Mitä Miika ymmärsi lupauksesta?": "Vaarallista asiaa ei tarvitse salata.~Serkulle annettu lupaus on aina tärkein./Lupauksia ei saa antaa.",
   "Miksi luistelu ei alkanut heti?": "Ensin oli kaksi estettä.~Helmi ei halunnut oppia./Sisko ei omistanut luistimia.",
   "Mitä Helmi luultavasti ajattelee siskosta?": "Häneen voi luottaa.~Hän unohtaa aina kaiken./Hän luistelee huonosti."
  }
 },
 "G2-082": {
  "ask|Miltä lapsesta tuntuu? Rastita.": {
   "Laila saa kaverilta kortin, vaikka ei ole syntymäpäivä.": "Hän on iloinen.~Hän on peloissaan./Häntä hävettää.",
   "Väinön torni kaatuu, kun joku juoksee sen läpi.": "Häntä harmittaa.~Hän on ylpeä./Häntä naurattaa.",
   "Oonan paras ystävä muuttaa huomenna toiseen kaupunkiin.": "Hän on surullinen.~Häntä naurattaa./Hän on ylpeä.",
   "Kasper kompastuu näyttämöllä, ja kaikki näkevät sen.": "Häntä hävettää.~Hän on ylpeä./Hän on kateellinen.",
   "Nuppu istuu hammaslääkärin tuoliin ja puristaa isän kättä lujaa.": "Häntä pelottaa.~Hän on ylpeä./Hän on kyllästynyt.",
   "Minean koira on ollut eilisestä asti kadoksissa.": "Hän on huolissaan.~Hän on tyytyväinen./Hän on kyllästynyt.",
   "Joona oppi vihdoin ajamaan pyörällä.": "Hän on ylpeä.~Hän on surullinen./Hän on kateellinen.",
   "Emma on ensimmäistä päivää uudessa koulussa. Hän ei tunne ketään.": "Häntä jännittää.~Hän on tylsistynyt./Hän on vihainen."
  },
  "ask|Mitä voi tehdä? Rastita.": {
   "Kasper on kompastunut ja punastuu. Mikä auttaa?": "Kaveri ojentaa käden.~Kaveri matkii kaatumista./Kaveri kertoo siitä muille.",
   "Pihla ei uskalla hypätä laiturilta. Mikä auttaa?": "Sanon: ”Voit hypätä myöhemmin.”~Työnnän hänet veteen./Huudan, että hän on pelkuri.",
   "Emma seisoo yksin portilla. Mikä auttaa?": "Joku kysyy häntä mukaan.~Kaikki tuijottavat häntä./Joku nauraa hänen repulleen.",
   "Väinö katsoo rikkinäistä tornia. Mikä auttaa?": "Autan rakentamaan sen uudestaan.~Sanon, että torni oli ruma./Kaadan loputkin palikat.",
   "Minea itkee koiraa. Mikä auttaa?": "Istun viereen ja kuuntelen.~Sanon, että se on vain koira./Kerron vitsin ja lähden."
  },
  "ask|Mieti molempia ja rastita.": {
   "Ella pyytää Leoa piirtämään. Leo sanoo ei. Hän on juuri kuullut huonon uutisen. Mitä Ella ei tiedä?": "miksi Leo ei halua~mitä piirtäminen on/missä paperi on",
   "Isä sanoo ”Äkkiä nyt!”, koska bussi lähtee. Tuukka solmii kengännauhoja ensimmäistä kertaa itse. Mitä Tuukka toivoo?": "enemmän aikaa~uusia kenkiä/uutta reppua",
   "Mummo puhuu hitaasti ja etsii sanoja. Mikä auttaa häntä?": "Odotan rauhassa.~Sanon sanat hänen puolestaan./Lähden leikkimään.",
   "Rauha halaa kaikkia. Aapo astuu taaksepäin. Mitä Aapo näyttää sillä?": "Hän ei halua halausta.~Hän haluaa tanssia./Hänellä on nälkä.",
   "Samu nauraa, kun Iiris laskee väärin. Samu tarkoittaa sen vitsiksi. Miltä Iiriksestä voi tuntua?": "nololta~hauskalta/ylpeältä",
   "Lapset huutavat portaikossa. Naapurin vauva yrittää nukkua. Mitä vauvan isä luultavasti toivoo?": "hiljaisuutta~kovempaa huutoa/uusia portaita",
   "Joku ei vastaa tervehdykseesi. Mikä voi olla syynä?": "Hän ei ehkä kuullut.~Hän ei varmasti pidä kenestäkään./Tervehdys on aina väärin.",
   "Otso kertoo vitsin Selman nimestä. Kaikki muut nauravat. Miltä Selmasta voi tuntua?": "pahalta~hauskalta/ylpeältä"
  },
  "ask|Mieti ja rastita.": {
   "Mitä Petra ei tiedä?": "miksi Sofia valitsi Annin~että Anni on luokassa/mitä ryhmässä tehdään",
   "Mikä auttaisi Petraa eniten?": "Sofia kertoo ajatuksensa.~Anni vaihtaa luokkaa./Petra valitsee huomenna Sofian viimeiseksi.",
   "Mitä Lahja luultavasti haluaa?": "hiljaisen hetken~oppia tanssimaan/uuden seinän",
   "Miten molemmat voivat saada, mitä haluavat?": "He sopivat ajasta.~Elias lopettaa tanssin kokonaan./Lahja muuttaa pois.",
   "Miksi joku puuskahtaa?": "Hän ei tiedä Jeren jalasta.~Hän haluaa jäädä pois./Hän on Jeren opettaja.",
   "Mikä olisi parempi tapa?": "kysyä ystävällisesti~puhua kovempaa muille/vetää Jere ylös",
   "Mitä Tilda tarkoittaa tanssillaan?": "Hän on vain iloinen.~Hän haluaa kiusata Akselia./Hän on kyllästynyt peliin.",
   "Mitä Akseli voi sanoa?": "Minua harmittaa hävitä.~Sinä huijaat aina./En enää ikinä puhu sinulle.",
   "Miksi pipo meni reppuun?": "Kuiskaus loukkasi Kerttua.~Luokassa oli liian kylmä./Mummo pyysi sitä takaisin.",
   "Miksi Emilin lause oli tärkeä?": "Se sai Kertun olon paremmaksi.~Emil sai siitä uuden pipon./Se päätti oppitunnin."
  }
 },
 "G2-032": {
  "tf|Sopiiko teko sääntöön? Ympyröi kyllä tai ei.": {
   "Kerrot toisen salaisuuden.": "ei~kyllä",
   "Lohdutat, kun toinen kaatuu.": "kyllä~ei",
   "Naurat, kun toinen lukee väärin.": "ei~kyllä",
   "Annat toisen puhua loppuun.": "kyllä~ei",
   "Heität toisen pipon puuhun.": "ei~kyllä",
   "Kiität ruoan tekijää.": "kyllä~ei",
   "Pidät ovea auki seuraavalle.": "kyllä~ei",
   "Kysyt luvan, ennen kuin otat.": "kyllä~ei",
   "Annat pallon seuraavalle.": "kyllä~ei",
   "Otat suurimman palan salaa.": "ei~kyllä",
   "Jätät yhden pois leikistä.": "ei~kyllä",
   "Etuilet jonossa.": "ei~kyllä"
  },
  "ask|Mitä sinä teet? Rastita.": {
   "Et pidä siitä, että sinua säikytellään. Kaveri tulee nurkan takaa. Mitä teet?": "Sanon hänelle hei.~Säikäytän hänet./Kaadan hänen laukkunsa.",
   "Löydät lapasen. Mitä toivoisit, jos se olisi sinun?": "Joku vie sen löytötavaroihin.~Joku laittaa sen omaan reppuunsa./Joku heittää sen ojaan.",
   "Teit virheen ja pelkäsit, että muut nauravat. Nyt Ville tekee virheen. Mitä teet?": "Sanon, ettei se haittaa.~Nauran, koska nyt on hänen vuoronsa./Kerron siitä kotona kaikille.",
   "Unohdit kynän ja toivoit, että joku lainaa. Nyt kaverilta puuttuu kynä. Mitä teet?": "Lainaan hänelle kynän.~Sanon, että olisit muistanut./Odotan, että joku muu lainaa.",
   "Haluat, että muut kuuntelevat sinua. Mitä itse teet?": "Kuuntelen muita.~Puhun kovempaa./Puhun muiden päälle.",
   "Olit kerran yksin, ja se tuntui ikävältä. Nyt Mimmi on yksin. Mitä teet?": "Menen hänen luokseen.~Katson muualle./Kerron siitä muille."
  },
  "gap|Kirjoita puuttuvat sanat. Yksi sana jää yli.": {
   "Jos haluan, että minua ___, minä autan muita.": "autetaan",
   "Jos haluan, että minulle ___ kauniisti, minä puhun kauniisti.": "puhutaan",
   "Jos haluan, että minua ___, minä odotan.": "odotetaan",
   "Jos haluan, että minua ___, minä kuuntelen.": "kuunnellaan",
   "Jos haluan, että minulle ___ vuoro, minä annan vuoron.": "annetaan",
   "Jos haluan, että minulle ___ totuus, minä kerron totuuden.": "kerrotaan",
   "Jos haluan, että minut ___ mukaan, minä kutsun muita.": "kutsutaan",
   "Jos haluan, että minua ___, minä lohdutan.": "lohdutetaan",
   "Jos haluan, että minulle ___, minä hymyilen.": "hymyillään",
   "Jos haluan, että minulle ___ sakset, minä lainaan omiani.": "lainataan",
   "Jos haluan, että minulta ___ lupa, minä kysyn luvan.": "kysytään",
   "Jos haluan, että minulle ___ anteeksi, minä annan anteeksi.": "annetaan",
   "Jos haluan, että minua ___, minä tervehdin.": "tervehditään",
   "Jos haluan, että minua ___ portaissa, minä autan muita.": "autetaan",
   "Jos haluan, että minun töitäni ___, minä arvostan muiden töitä.": "arvostetaan"
  },
  "ask|Mitä teet, jos noudatat kultaista sääntöä? Rastita.": {
   "Haluat nukkua rauhassa. Sisko nukkuu vielä. Mitä teet?": "Hiivin hiljaa ohi.~Laitan radion päälle./Herätän hänet leikkimään.",
   "Haluat, että sinulle puhutaan ystävällisesti. Miten pyydät sakset?": "Saisinko sakset, kiitos?~Anna sakset heti!/Otan ne kysymättä lupaa.",
   "Haluat, että lainasi palautetaan. Olet lainannut kaverin kirjan. Mitä teet?": "Palautan sen ajoissa.~Pidän kirjan itselläni./Lainaan sen eteenpäin.",
   "Haluat päästä keinuun. Kaveri on odottanut keinua kauan. Mitä teet?": "Annan keinun hänelle.~Keinun vielä kovempaa./Sanon, että keinu on minun.",
   "Haluat itse olla leikissä mukana. Uusi oppilas katselee leikkiä. Mitä teet?": "Pyydän hänet mukaan.~Odotan, että hän lähtee./Sanon, että peli on täynnä."
  },
  "letters|Mikä uskonto? Etsi taulukosta ja kirjoita.": {
   "Lause alkaa sanalla Toivo.": "islam",
   "Lause alkaa sanoilla Älä satuta.": "buddhalaisuus",
   "Lauseessa on sana vihaat.": "juutalaisuus",
   "Lause alkaa sanalla Tee.": "kristinusko"
  },
  "ask|Mieti ja rastita.": {
   "Mikä on yhteistä kaikille lauseille?": "Mieti, miltä toisesta tuntuu.~Ajattele ensin itseäsi./Totele aina vanhempaa.",
   "Miksi sääntöä sanotaan kultaiseksi?": "Se on arvokas ohje.~Se on kirjoitettu kullalla./Siitä saa palkinnon.",
   "Tykkäät halauksista, mutta kaveri ei. Mitä teet?": "Kysyn, mitä kaveri haluaa.~Halaan, koska itse pidän siitä./En tervehdi häntä lainkaan.",
   "Kuka voi noudattaa kultaista sääntöä?": "kuka tahansa~vain aikuinen/vain se, joka uskoo Jumalaan",
   "Joku on sinulle ilkeä. Mitä sääntö neuvoo?": "En ole ilkeä takaisin.~Olen yhtä ilkeä./Olen ilkeä seuraavalle."
  }
 },
 "G2-126": {
  "match|Mikä esine kuuluu juhlaan? Yhdistä.": {
   "#fi2y-om-sormukset": "häät",
   "#fi2y-om-nimikakku": "nimiäiset",
   "#fi2y-om-alba": "rippijuhla",
   "#dopfunt": "kaste",
   "#ljusgrav": "hautajaiset"
  },
  "sort|Vietetäänkö juhla kirkon tapaan vai ilman kirkkoa? Rastita.": {
   "Vihkijä vihkii parin virastossa.": "ilman kirkkoa~kirkon tapaan",
   "Pappi vihkii parin alttarin edessä.": "kirkon tapaan~ilman kirkkoa",
   "Vauvan pää kastellaan kastemaljan vedellä.": "kirkon tapaan~ilman kirkkoa",
   "Nimiäisissä luetaan runo vauvalle.": "ilman kirkkoa~kirkon tapaan",
   "Hautajaisissa ei ole pappia, vaan ystävä puhuu vainajan elämästä.": "ilman kirkkoa~kirkon tapaan",
   "Prometheus-leirin juhlassa nuoret esiintyvät.": "ilman kirkkoa~kirkon tapaan",
   "Urut soivat, ja pappi siunaa vainajan.": "kirkon tapaan~ilman kirkkoa",
   "Nuoret polvistuvat alttarin ääreen.": "kirkon tapaan~ilman kirkkoa"
  },
  "ask|Rastita.": {
   "Nuorilla on yllään valkoinen alba. Mikä juhla on?": "rippijuhla~nimiäiset/hautajaiset",
   "Vauvaa juhlitaan kotona ilman pappia. Mikä juhla on?": "nimiäiset~kaste/rippijuhla",
   "Kumpi tapa viettää nimijuhlaa on oikea?": "Kumpikin on, perhe valitsee.~Vain kirkossa vietetty./Vain kotona vietetty.",
   "Miksi juhlaan kutsutaan muita?": "Iso hetki halutaan jakaa.~Yksin ei saa syödä kakkua./Laki pakottaa siihen.",
   "Nuori palaa Prometheus-leiriltä, ja hänelle pidetään juhla. Mitä juhlitaan?": "aikuiseksi kasvamista~naimisiin menoa/nimen saamista",
   "Pari lupaa rakastaa toisiaan. Mikä juhla on?": "häät~kaste/hautajaiset",
   "Pari ei kuulu kirkkoon. Voiko pari mennä naimisiin?": "Kyllä, vihkijä voi vihkiä heidät.~Ei, häät ovat aina kirkossa./Vain toisessa maassa.",
   "Mikä on kasteessa ja nimiäisissä samaa?": "Lapsen nimi kerrotaan.~Molemmissa on pappi./Molemmat ovat kirkossa.",
   "Miksi hautajaiset pidetään?": "Läheiset hyvästelevät yhdessä.~Vainaja saa nimen./Nuori täyttää 15 vuotta.",
   "Pappi valelee vettä vauvan päähän. Mikä juhla on?": "kaste~häät/rippijuhla",
   "Vieraat ovat hiljaa, ja joku kertoo muistoja. Mikä juhla on?": "hautajaiset~nimiäiset/häät"
  },
  "letters|Etsi vastaus kutsuista. Kirjoita 1 tai 2.": {
   "Kumpi juhla on kirkossa?": "1",
   "Kumpaan tuodaan kivi?": "2",
   "Kummassa soivat urut?": "2",
   "Kummassa pari vihitään ulkona?": "1",
   "Kummassa kuullaan laulu?": "1",
   "Kumpi nuori on ollut rippikoulussa?": "2",
   "Kummassa muistellaan ulkona?": "2",
   "Kumpaan voi tuoda kukan?": "1",
   "Kummassa on mukana pappi?": "2",
   "Kummassa nimi luetaan kakusta?": "1"
  }
 },
 "G2-086": {
  "tf|Onko tämä oikein? Ympyröi kyllä tai ei.": {
   "Kaverin pitää uskoa samoin kuin sinä.": "ei~kyllä",
   "Rukoukseen saa pakottaa.": "ei~kyllä",
   "Leikkiin otetaan vain samaan uskovat.": "ei~kyllä",
   "Saat kysyä kohteliaasti toisen juhlasta.": "kyllä~ei",
   "Saat pitää oman uskosi omana tietonasi.": "kyllä~ei",
   "Toisen huivista saa tehdä pilaa.": "ei~kyllä",
   "Opettaja määrää, mihin luokka uskoo.": "ei~kyllä",
   "Eri tavalla uskovat voivat olla ystäviä.": "kyllä~ei",
   "Saat muuttaa mieltäsi, kun kasvat.": "kyllä~ei",
   "Joku uskoo Jumalaan, joku toinen ei.": "kyllä~ei"
  },
  "ask|Mitä teet tai sanot? Rastita.": {
   "Vieno sanoo, ettei usko Jumalaan. Mitä sanot?": "Sinä saat ajatella niin.~Kaikkien on pakko uskoa./En leiki kanssasi enää.",
   "Joel kiittää Jumalaa ennen ruokaa. Mitä teet?": "Odotan rauhassa.~Nauran hänelle./Syön hänen leipänsä.",
   "Noah ei syö sianlihaa. Mitä sanot?": "Selvä, mistä ruoasta pidät?~Maista nyt, ei kukaan näe./Sinun ruokasi on outoa.",
   "Luukaksen perhe ei vietä joulua. Mitä sanot?": "Mitä teette lomalla?~Et saa sitten lahjoja, voi sinua!/Kaikkien pitää viettää joulua.",
   "Aminan perhe paastoaa ramadanin aikana. Mitä sanot?": "Haluatko kertoa siitä?~Tuo on hölmöä./Syö nyt, ei se haittaa."
  },
  "sort|Voiko sen tarkistaa, vai onko se uskoa? Rastita.": {
   "Hanukkana sytytetään kynttilöitä.": "voi tarkistaa~uskoa",
   "Jumala kuulee rukoukset.": "uskoa~voi tarkistaa",
   "Kristittyjen pyhä kirja on Raamattu.": "voi tarkistaa~uskoa",
   "Turussa on synagoga.": "voi tarkistaa~uskoa",
   "Jumalaa ei ole.": "uskoa~voi tarkistaa",
   "Lucian päivä on joulukuussa.": "voi tarkistaa~uskoa",
   "Enkeli suojelee matkalla.": "uskoa~voi tarkistaa",
   "Suomessa on moskeijoita.": "voi tarkistaa~uskoa",
   "Kuoleman jälkeen on toinen elämä.": "uskoa~voi tarkistaa",
   "Ihminen syntyy aina uudestaan.": "uskoa~voi tarkistaa"
  },
  "ask|Mieti ja rastita.": {
   "Saako ketään pakottaa rukoilemaan?": "ei~kyllä, jos on aikuinen/kyllä, jos muutkin rukoilevat",
   "Mistä huomaa, että lause kertoo uskosta?": "Sitä ei voi mitata.~Siinä on numeroita./Sen löytää kartalta.",
   "Saako ihminen vaihtaa uskontoa?": "saa~ei koskaan/vain, jos opettaja antaa luvan",
   "Kuka kertoo koulussa omasta uskostaan?": "se, joka itse haluaa~jokainen vuorollaan/se, jolta opettaja kysyy",
   "Mitä koulussa opitaan uskonnoista?": "mitä eri ihmiset uskovat ja tekevät~mihin jokaisen oppilaan pitää uskoa/mikä uskonto on paras",
   "Kaksi kaveria uskoo eri tavalla. Mitä heidän pitää tehdä?": "Kunnioittaa toisiaan.~Päättää, kumpi on oikeassa./Lopettaa leikkiminen.",
   "Mitä perustuslaki sanoo uskomisesta?": "Jokainen saa uskoa tai olla uskomatta.~Kaikkien pitää uskoa samaan./Uskosta ei saa puhua.",
   "Miksi uskonnonvapaudesta on laki?": "Ketään ei saa pakottaa uskomaan.~Kaikki haluavat uskoa samaan./Uskonnot ovat kiellettyjä.",
   "Mikä Aaron kysymyksessä oli hyvää?": "Hän kysyi ystävällisesti.~Hän arvasi vastauksen oikein./Hän pyysi ottamaan huivin pois.",
   "Kuka päättää Zainabin huivista?": "Zainab itse~ruokalan väki/Aaro",
   "Mitä mieltä opettaja itse on?": "Hän ei kerro sitä.~samaa mieltä kuin Eetu/samaa mieltä kuin Pinja",
   "Mitä opettaja haluaa opettaa?": "Jokainen saa ajatella itse.~Pinja on oikeassa./Aiheesta ei saa puhua.",
   "Miksi Mikalla on muuta ohjelmaa?": "Ketään ei pakoteta kirkkoon.~Kirkossa ei ole enää vapaita paikkoja./Mika ei osaa laulaa.",
   "Miksi on hyvä, ettei kukaan kysy?": "Usko on yksityinen asia.~Kaikki tietävät vastauksen./Mika ei puhu suomea.",
   "Miksi Daavid ei pelaa lauantaina?": "Perhe viettää sapattia.~Hän on loukannut jalkansa./Ottelu on liian myöhään.",
   "Mitä valmentaja teki?": "Hän otti Daavidin uskon huomioon.~Hän vaihtoi Daavidin tilalle toisen./Hän lopetti joukkueen.",
   "Mistä Saimi ja Kaapo ovat eri mieltä?": "mitä kuoleman jälkeen tapahtuu~kenen kissa oli/mikä kukka valitaan",
   "Miten he näyttävät kunnioittavansa toisiaan?": "He laskevat kukan yhdessä.~He eivät puhu enää./He valitsevat voittajan."
  }
 },
 "G2-027": {
  "tf|Voiko tämä lohduttaa surullista? Ympyröi kyllä tai ei.": {
   "Kysyn, haluaako hän leikkiä.": "kyllä~ei",
   "Kerron siitä vitsin.": "ei~kyllä",
   "Kuuntelen, kun hän kertoo.": "kyllä~ei",
   "Nauran hänelle, kun hän on surullinen.": "ei~kyllä",
   "Istun hänen viereensä.": "kyllä~ei",
   "Sanon, että hänen pitää jo unohtaa.": "ei~kyllä",
   "Piirrän hänelle kortin.": "kyllä~ei",
   "Käsken hänen lopettaa itkemisen.": "ei~kyllä",
   "Sanon, että siitä ei saa puhua.": "ei~kyllä",
   "Haen aikuisen, jos hän itkee paljon.": "kyllä~ei",
   "Olen hänen kanssaan hiljaa.": "kyllä~ei"
  },
  "ask|Rastita.": {
   "Miksi Nooa mietti nauramista?": "Hän luuli, että surressa ei saa nauraa.~Hän oli jo unohtanut ukin./Hän oli hävinnyt jalkapallossa ja oli vihainen.",
   "Mistä isä huomaa, että Saaga suree?": "Saaga ei jaksa leikkiä.~Saaga itkee koko ajan./Saaga haluaa uudet kengät.",
   "Miten Tuure lohduttaa pappaa?": "Hän istuu papan vieressä.~Hän kertoo papalle vitsin./Hän sulkee ikkunan.",
   "Miksi Meeri huusi?": "Hänellä oli ikävä tätiä.~Hän ei pidä opettajasta./Ovi meni rikki.",
   "Miksi Alisa puhuu haudalla?": "Hänelle tulee siitä hyvä olo.~Isoisä pyysi sitä kirjeessä./Hän harjoittelee esitelmää."
  },
  "ask|Mitä ajattelet? Rastita.": {
   "Kaverisi mummo on kuollut. Mitä voit sanoa?": "Olen pahoillani.~Älä ole surullinen./Kyllä sinä pian unohdat.",
   "Miltä suru voi tuntua?": "Se voi itkettää, suututtaa tai väsyttää.~Se tuntuu kaikista aivan samalta./Se itkettää aina koko päivän.",
   "Kenelle voi kertoa, jos on ikävä?": "aikuiselle, johon luottaa~ei kenellekään/vain omalle päiväkirjalle",
   "Voiko surullinen lapsi leikkiä?": "Kyllä, se on ihan tavallista.~Ei, silloin hän ei sure oikein./Vain jos on kulunut vuosi.",
   "Kaveri ei halua puhua surustaan. Mitä teet?": "Sanon, että olen täällä.~Kysyn uudestaan, kunnes hän kertoo./Alan vältellä häntä."
  },
  "letters|Kenen ajatus se on? Etsi taulukosta ja kirjoita.": {
   "Hän puhuu uudesta syntymästä.": "hindu",
   "Hän puhuu paratiisista.": "muslimi",
   "Hän puhuu taivaasta.": "kristitty",
   "Hän puhuu muistoista.": "uskonnoton"
  },
  "ask|Mieti ja rastita.": {
   "Miksi haudalle viedään kynttilä?": "Se kertoo, että joku muistaa.~Kynttilä lämmittää maata./Laki määrää niin pyhäinpäivänä.",
   "Mitä yhteistä taulukon ajatuksilla on?": "Ne voivat lohduttaa surevaa.~Kaikki puhuvat taivaasta./Kaikki ovat samaa mieltä.",
   "Mikä auttaa muistamaan kuollutta?": "kuvat ja kertomukset~hiljaisuus vuosikausiksi/uusi samanniminen ihminen",
   "Kaveri sanoo: ”Mummo on tähti.” Sinä et usko niin. Mitä sanot?": "Se on kaunis ajatus.~Ei ihminen voi olla tähti./Tuo on ihan väärin.",
   "Ihmiset ajattelevat kuolemasta eri tavalla. Mitä siitä voi oppia?": "Toista voi kuunnella, vaikka ajattelee itse toisin.~Yksi vastaus on oikea, ja kaikki muut ovat vääriä./Siitä ei saa puhua lasten kanssa."
  }
 },
 "G2-676": {
  "sort|Riittävätkö rahat? Ympyröi kyllä tai ei.": {
   "Sinulla on 10 €. Pallo maksaa 7 €. #toys/ball": "kyllä~ei",
   "Sinulla on 8 €. Kirja maksaa 9 €. #classroom/book": "ei~kyllä",
   "Sinulla on 5 €. Sakset maksavat 4 €. #classroom/scissors": "kyllä~ei",
   "Sinulla on 16 €. Robotti maksaa 20 €. #toys/robot": "ei~kyllä",
   "Sinulla on 8 €. Leikkiauto maksaa 6 €. #toys/race_car": "kyllä~ei",
   "Sinulla on 12 €. Kirja maksaa 9 €. #classroom/book": "kyllä~ei",
   "Sinulla on 6 €. Pallo maksaa 7 €. #toys/ball": "ei~kyllä",
   "Sinulla on 11 €. Nalle maksaa 13 €. #toys/teddy_bear": "ei~kyllä",
   "Sinulla on 15 €. Leija maksaa 15 €. #toys/kite": "kyllä~ei",
   "Sinulla on 10 €. Nukke maksaa 14 €. #toys/doll": "ei~kyllä"
  },
  "ask|Mieti ja rastita.": {
   "Haluat kaksi asiaa, mutta rahat riittävät yhteen. Mitä teet?": "Mietin, kumpi on tärkeämpi.~Otan toisen maksamatta./Ostan kalliimman, koska se on kallis.",
   "Mitä säästäminen tarkoittaa?": "Jätän osan rahasta odottamaan.~Ostan kaikki tavarat heti./Annan rahat pois.",
   "Kaupassa on laatikko, jossa lukee ”ota 3”. Tarvitset vain yhden kynän. Mitä teet?": "Ostan sen, mitä tarvitsen.~Otan kolme, koska lapussa lukee niin./Otan koko laatikon.",
   "Rahat eivät riitä vielä. Mikä on paras neuvo?": "Säästän vielä pari viikkoa.~Otan tavaran ja maksan joskus./Vaihdan hintalapun toiseen.",
   "Mitä tarvitset joka päivä?": "ruokaa~uuden pelin/tarroja",
   "Miksi kuitti kannattaa säästää?": "Tavaran voi sen avulla usein palauttaa.~Kuitti muuttuu myöhemmin rahaksi./Kauppa pyytää sitä joka päivä.",
   "Saat takaisin 3 euroa. Mitä teet ensin?": "Tarkistan, että summa on oikein.~Heitän kuitin maahan./Pyydän vielä 3 euroa.",
   "Mistä tiedät, paljonko tavara maksaa?": "Katson hintalapusta.~Arvaan sen koosta./Kysyn, minkä ikäinen myyjä on.",
   "Hinta nousee kahdella eurolla. Mitä säästäjä tekee?": "Hän säästää vähän lisää.~Hän vaihtaa hintalapun toiseen./Hän maksaa vain vanhan hinnan.",
   "Sama peli on kahdessa kaupassa eri hintainen. Mitä teet?": "Vertaan hintoja ensin.~Ostan kalliimman./Ostan pelin molemmista.",
   "Mihin säästöt on turvallisinta laittaa?": "pankkiin tai säästölippaaseen~housujen taskuun/pihan hiekkalaatikkoon",
   "Mummi antaa lisää rahaa säästöön. Mitä odotusajalle tapahtuu?": "Se lyhenee.~Se pitenee./Se pysyy samana.",
   "Säästöt riittävät, mutta ostos ei enää kiinnosta. Mikä on järkevää?": "säästää rahat johonkin muuhun~ostaa se silti heti/heittää rahat pois"
  }
 },
 "G2-835": {
  "sort|Kuka tekee, kuka myy, kuka ostaa? Rastita.": {
   "Kassalla mies kertoo hinnan.": "myy~tekee tai tuottaa/ostaa",
   "Asiakas maksaa sämpylän.": "ostaa~tekee tai tuottaa/myy",
   "Neuloja neuloo lapaset.": "tekee tai tuottaa~myy/ostaa",
   "Torilla nainen ottaa rahat mansikoista.": "myy~tekee tai tuottaa/ostaa",
   "Puuseppä rakentaa tuolin.": "tekee tai tuottaa~myy/ostaa",
   "Äiti maksaa bussilipun.": "ostaa~tekee tai tuottaa/myy",
   "Perhe hakee torilta kalaa ja maksaa sen.": "ostaa~tekee tai tuottaa/myy",
   "Vaari hakee kaupasta maitoa.": "ostaa~tekee tai tuottaa/myy",
   "Kalastaja saa järvestä siikoja.": "tekee tai tuottaa~myy/ostaa",
   "Viljelijä kasvattaa porkkanan.": "tekee tai tuottaa~myy/ostaa",
   "Kauppias punnitsee juuston ja ottaa maksun.": "myy~tekee tai tuottaa/ostaa",
   "Kirjakauppias antaa asiakkaalle kirjan ja kuitin.": "myy~tekee tai tuottaa/ostaa",
   "Leipuri leipoo sämpylän.": "tekee tai tuottaa~myy/ostaa",
   "Lapsi maksaa jäätelön kioskilla.": "ostaa~tekee tai tuottaa/myy",
   "Kioskin pitäjä ojentaa jäätelön ja ottaa rahan.": "myy~tekee tai tuottaa/ostaa"
  },
  "sort|Onko se tavara vai palvelu? Rastita.": {
   "bussimatka": "palvelu~tavara",
   "polkupyörä": "tavara~palvelu",
   "hampaiden tarkastus": "palvelu~tavara",
   "pyöränkorjaus": "palvelu~tavara",
   "ikkunanpesu": "palvelu~tavara",
   "pipo": "tavara~palvelu",
   "uimaopetus": "palvelu~tavara",
   "tuoli": "tavara~palvelu",
   "hiustenleikkuu": "palvelu~tavara",
   "kirja": "tavara~palvelu",
   "leipä": "tavara~palvelu",
   "pallo": "tavara~palvelu"
  },
  "ask|Mieti ja rastita.": {
   "Mansikoita on vähän, ja kaikki haluavat niitä. Mitä hinnalle usein tapahtuu?": "Se nousee.~Se laskee./Se on aina sama.",
   "Miksi myyjä haluaa enemmän rahaa kuin aineet maksoivat?": "Hän saa palkan työstään.~Hän haluaa huijata./Hän palauttaa rahat illalla.",
   "Kukaan ei osta kalliita kortteja. Mitä myyjä voi tehdä?": "laskea hintaa~nostaa hintaa/piilottaa kortit",
   "Kuka on kuluttaja?": "se, joka käyttää tuotteen~se, joka omistaa tehtaan/se, joka ajaa rekkaa",
   "Ompelija ostaa itselleen leivän. Kuka hän on kaupassa?": "asiakas~myyjä/leipuri"
  }
 },
 "G2-677": {
  "tf|Yritetäänkö tällä myydä jotakin? Ympyröi kyllä tai ei.": {
   "”Uudet Raksu-murot, maista heti!”": "kyllä~ei",
   "”Varo autoa!”": "ei~kyllä",
   "”Kaikki hienot lapset pitävät Lumo-paitaa!”": "kyllä~ei",
   "”Osta Hypo-kengät, niin hyppäät korkeammalle!”": "kyllä~ei",
   "”Huomenna sataa lunta.”": "ei~kyllä",
   "”Tilaa Pomppu-pallo jo tänään!”": "kyllä~ei",
   "”Kissa on kateissa. Soita heti, jos näet sen.”": "ei~kyllä",
   "”Tule heti syömään!”": "ei~kyllä",
   "”Vain meiltä: Tähti-jäätelö!”": "kyllä~ei",
   "”Kirjasto on auki kello 10–18.”": "ei~kyllä"
  },
  "ask|Rastita.": {
   "Mikä lause houkuttelee?": "Kaikki kaveritkin ostavat!|Sinunkin on saatava tämä!|Et usko silmiäsi!~Reppu painaa kilon./Peliin kuuluu 40 korttia./Paketissa on kuusi kynää./Pallo on punainen./Laukku on vihreä./Kirjassa on 80 sivua.",
   "Mikä sana houkuttelee?": "ihmeellinen|mahtava~pyöreä/puinen/sininen/muovinen",
   "Miksi sama mainos näkyy monta kertaa?": "Nimi jää silloin mieleen.~Tuote paranee joka kerta./Edellinen mainos oli väärin.",
   "Miksi mainoksessa on kuuluisa urheilija?": "Moni pitää hänestä ja haluaa saman tuotteen.~Hän on tehnyt tuotteen itse./Hän jakaa tuotetta kaikille ilmaiseksi.",
   "Mitä kannattaa tehdä ennen ostamista?": "verrata kahta tuotetta~ostaa heti ensimmäinen/uskoa mainoksen kuvaa",
   "Miksi mainoksessa on iloisia lapsia?": "Tuote näyttää silloin hauskalta.~Lapset ovat itse tehneet tuotteen./Lapset kuuluvat pakettiin.",
   "Kuka mainoksen maksaa?": "se, joka haluaa myydä~se, joka näkee mainoksen/koulun rehtori"
  },
  "sort|Kertooko lause tietoa vai houkutteleeko se? Rastita.": {
   "Koot ovat 30–36.": "tieto~houkutus",
   "Kaikki haluavat nämä.": "houkutus~tieto",
   "Nauhat ovat punaiset.": "tieto~houkutus",
   "Ne ovat maailman hauskimmat.": "houkutus~tieto",
   "Hinta on 25 euroa.": "tieto~houkutus",
   "Ilman tätä kesä on tylsä.": "houkutus~tieto",
   "Pallo painaa 200 grammaa.": "tieto~houkutus",
   "Pallo on uskomaton.": "houkutus~tieto",
   "Pallo on keltainen.": "tieto~houkutus",
   "Hinta on 8 euroa.": "tieto~houkutus",
   "Mukana on tarra.": "tieto~houkutus",
   "Herkkua ei voi vastustaa.": "houkutus~tieto",
   "Aamusta tulee paras ikinä.": "houkutus~tieto",
   "Paketissa on 300 grammaa.": "tieto~houkutus",
   "Hinta on 4 euroa.": "tieto~houkutus",
   "Kaikki katsovat reppua.": "houkutus~tieto",
   "Repulla olet luokan kunkku.": "houkutus~tieto",
   "Repussa on heijastin.": "tieto~houkutus",
   "Repussa on kolme taskua.": "tieto~houkutus",
   "Hinta on 30 euroa.": "tieto~houkutus",
   "Se pitää ostaa ennen muita.": "houkutus~tieto",
   "Pelaajia on 2–4.": "tieto~houkutus",
   "Pelissä on 60 korttia.": "tieto~houkutus",
   "Hauskempaa peliä ei ole.": "houkutus~tieto",
   "Hinta on 12 euroa.": "tieto~houkutus"
  },
  "ask|Mieti ja rastita.": {
   "Videolla tubettaja kehuu lelua. Alussa lukee ”mainos”. Mitä se tarkoittaa?": "Hän on saanut siitä jotakin.~Lelu on testin mukaan paras./Video on uutinen.",
   "Mistä saa parhaiten selville, onko tuote hyvä?": "Kysyn joltakulta, joka on käyttänyt sitä.~Katson mainoksen uudestaan./Valitsen suurimman paketin.",
   "Mitä mainos jättää usein kertomatta?": "mitä tuotteessa on huonoa~tuotteen nimen/mistä sen saa",
   "Mainoksessa lukee ”vain tänään!” Miksi?": "Ostajalle tulee kiire.~Kauppa on huomenna aina kiinni./Tuote katoaa yöllä.",
   "Mainoksessa kengillä lennetään. Mitä kannattaa ajatella?": "Kuvassa liioitellaan.~Kengät ovat vaaralliset./Kaikki kengät lentävät."
  }
 },
 "G2-906": {
  "tf|Voiko tavaran myydä kirpputorilla? Ympyröi kyllä tai ei.": {
   "pallo, jota kukaan ei enää käytä": "kyllä~ei",
   "pikkuveljen lempinalle": "ei~kyllä",
   "ehjä palapeli, josta mitään ei puutu": "kyllä~ei",
   "koulusta lainattu kirja": "ei~kyllä",
   "puhdas paita, joka on pieni": "kyllä~ei",
   "kirja, jonka olet jo lukenut": "kyllä~ei",
   "rikkinäinen lasi": "ei~kyllä",
   "siskon lelu, josta hän ei tiedä": "ei~kyllä",
   "puoliksi syöty suklaa": "ei~kyllä",
   "pelikortit siistissä kotelossa": "kyllä~ei"
  },
  "tf|Onko vaihto reilu? Ympyröi kyllä tai ei.": {
   "Uhkaat, ettet ole enää kaveri.": "ei~kyllä",
   "Molemmat ovat tyytyväisiä.": "kyllä~ei",
   "Vaihdat veljen auton kysymättä.": "ei~kyllä",
   "Toinen ei halua, mutta otat silti.": "ei~kyllä",
   "Sanot, että rikkinäinen lelu on ehjä.": "ei~kyllä",
   "Kysyt ensin, mitä toinen haluaa.": "kyllä~ei",
   "Kerrot, että palapelistä puuttuu pala.": "kyllä~ei",
   "Toinen saa miettiä rauhassa.": "kyllä~ei"
  },
  "ask|Rastita.": {
   "Hintalappu puuttuu. Mitä asiakas tekee?": "kysyy hintaa myyjältä~ottaa tavaran ilmaiseksi/keksii hinnan itse",
   "Asiakas palaa: ”Tämä auto ei kulje!” Mitä sanot?": "Saat rahasi takaisin.~Olisit katsonut tarkemmin./En ole myynyt sitä.",
   "Kukaan ei osta kirjaa. Mitä myyjä voi tehdä?": "laskea hintaa~nostaa hintaa/piilottaa kirjan",
   "Miksi kirpputori on hyväksi luonnolle?": "Tavaraa käytetään pidempään.~Kirpputorilla ei koskaan synny jätteitä./Uusia tavaroita tehdään enemmän.",
   "Kaksi haluaa saman pelin. Mikä on reilua?": "Arvotaan, kumpi saa sen.~Isompi saa sen./Se saa, joka huutaa kovempaa."
  },
  "ask|Mieti ja rastita.": {
   "Miksi vaihto ei onnistu?": "Rasmus haluaa pitää pallonsa.~Kirjasta puuttuu monta sivua./Peppi ei halua palloa.",
   "Mitä Peppi teki hyvin?": "Hän uskoi, kun Rasmus kieltäytyi.~Hän otti pallon silti./Hän suuttui Rasmukselle.",
   "Mitä Alvar huomaa?": "Pelistä jäi osa pöydälle.~Peli oli liian halpa./Ostaja ei maksanut.",
   "Miksi ostaja luottaa Alvariin?": "Alvar oli reilu.~Alvar juoksee nopeasti./Kirja oli ilmainen.",
   "Miten luokka päättää?": "äänestämällä~arpomalla/opettajan käskystä",
   "Mitä lopuille rahoille tapahtuu?": "Ne jätetään odottamaan.~Ne käytetään peleihin./Ne viedään rehtorille.",
   "Mikä Nellan tarjouksessa oli väärin?": "Hän ei kertonut, että kello on rikki.~Hän kysyi liian hiljaa./Hän halusi vaihtaa.",
   "Miten Sini tarkisti asian?": "Hän tutki kelloa itse.~Hän kysyi opettajalta./Hän katsoi hinnan.",
   "Miksi Otso antaa euron takaisin?": "Hän sai liikaa vaihtorahaa.~Sarjakuva oli liian kallis./Euro oli leikkirahaa.",
   "Mitä Otso osoitti?": "olevansa luotettava~olevansa nopea/olevansa rikas"
  }
 },
 "G2-413": {
  "tf|Onko tämä vapaa-aikaa? Ympyröi kyllä tai ei.": {
   "Siivoat oman huoneesi, koska on siivouspäivä.": "ei~kyllä",
   "Teet läksyt.": "ei~kyllä",
   "Pelaat lautapeliä kaverin kanssa.": "kyllä~ei",
   "Kiipeilet pihapuussa.": "kyllä~ei",
   "Uit uimahallissa.": "kyllä~ei",
   "Istut koulun ruokalassa.": "ei~kyllä",
   "Lasket matematiikan tunnilla.": "ei~kyllä",
   "Makaat nurmikolla ja katsot pilviä.": "kyllä~ei",
   "Luet sarjakuvaa sohvalla.": "kyllä~ei",
   "Hammaslääkäri tutkii hampaasi.": "ei~kyllä"
  },
  "ask|Mieti ja rastita.": {
   "Mistä voi kysyä uutta harrastusta?": "koulun kerhoista~kaupan kassalta/bussin kuljettajalta",
   "Miksi viikossa pitää olla lepoa?": "Keho ja mieli tarvitsevat taukoa.~Harrastukset ovat turhia./Muuten viikko loppuu kesken.",
   "Kaksi harrastusta on samaan aikaan. Mitä teet?": "Valitsen toisen.~Käyn molemmissa yhtä aikaa./En kerro kenellekään.",
   "Mitä voi tehdä ilman rahaa?": "mennä kirjastoon~mennä huvipuistoon/ostaa uuden pelin",
   "Harrastus ei tunnu enää kivalta. Mitä teet ensin?": "Puhun siitä aikuisen kanssa.~Piilotan varusteet./Sanon joka kerta olevani kipeä."
  }
 },
 "G2-749": {
  "vieri|Katso karttaa ja kirjoita.": {
   "Mikä kartan kaupungeista on etelässä meren rannalla?": "Helsinki",
   "Mikä kartan kaupungeista on Lapissa?": "Rovaniemi",
   "Mikä maa on idässä?": "Venäjä",
   "Mikä kartan kaupungeista on lähimpänä Helsinkiä?": "Tampere",
   "Mikä maa on lännessä?": "Ruotsi",
   "Mikä maa on meren takana etelässä?": "Viro",
   "Mikä kartan kaupungeista on pohjoisin?": "Rovaniemi",
   "Mikä kartan kaupungeista on eteläisin?": "Helsinki",
   "Mikä naapurimaa on pohjoisessa?": "Norja",
   "Mikä kartan kaupungeista on Rovaniemen ja Tampereen välissä?": "Oulu",
   "Mikä kartan kaupungeista on Oulun ja Helsingin välissä?": "Tampere"
  },
  "tf|Onko se totta? Katso karttaa. Ympyröi kyllä tai ei.": {
   "Venäjä on idässä.": "kyllä~ei",
   "Oulu on meren rannalla.": "kyllä~ei",
   "Venäjä on lännessä.": "ei~kyllä",
   "Ruotsi on lännessä.": "kyllä~ei",
   "Norja on etelässä.": "ei~kyllä",
   "Tampere on Lapissa.": "ei~kyllä",
   "Helsinki on etelässä.": "kyllä~ei",
   "Helsinki on pohjoisempana kuin Oulu.": "ei~kyllä",
   "Tampere on pohjoisempana kuin Helsinki.": "kyllä~ei",
   "Rovaniemi on Lapissa.": "kyllä~ei",
   "Rovaniemi on meren rannalla.": "ei~kyllä",
   "Viro on Suomen pohjoispuolella.": "ei~kyllä"
  },
  "ask|Katso karttaa ja rastita.": {
   "Mikä maa on meren toisella puolella etelässä?": "Viro~Norja/Venäjä",
   "Mitä sininen väri kartalla tarkoittaa?": "vettä~metsää/taivasta",
   "Mikä naapurimaa on Suomen pohjoispuolella?": "Norja~Viro/Venäjä",
   "Missä kartalla on pohjoinen?": "ylhäällä~alhaalla/oikealla",
   "Mihin suuntaan matkustat Helsingistä Ouluun?": "pohjoiseen~etelään/itään",
   "Mikä meri on Suomen rannalla?": "Itämeri~Välimeri/Jäämeri",
   "Mihin suuntaan matkustat Rovaniemeltä Tampereelle?": "etelään~pohjoiseen/länteen",
   "Kumpi maa on idempänä, Suomi vai Ruotsi?": "Suomi~Ruotsi/molemmat yhtä idässä"
  },
  "ask|Käytä karttaa. Rastita.": {
   "Kuljet Oulusta suoraan länteen meren yli. Mihin maahan tulet?": "Ruotsiin~Viroon/Norjaan",
   "Onni asuu Rovaniemellä ja Lyyti Tampereella. Kumpi asuu lähempänä Norjaa?": "Onni~Lyyti/molemmat yhtä lähellä",
   "Millä naapurilla ei ole maarajaa Suomen kanssa?": "Virolla~Ruotsilla/Norjalla",
   "Kuinka monella maalla on maaraja Suomen kanssa?": "kolmella~yhdellä/neljällä",
   "Kaisa matkustaa laivalla Helsingistä Viroon. Mihin suuntaan laiva kulkee?": "etelään~pohjoiseen/itään",
   "Suomen kartalla on valtavasti järviä. Mistä sen näkee?": "sinisistä alueista~mustista pisteistä/punaisista viivoista"
  }
 },
 "G2-127": {
  "ask|Rastita.": {
   "Mitä kieltä on kylttien alempi rivi?": "ruotsia~englantia/suomea",
   "Montako kieltä kylteissä on?": "kaksi~yksi/kolme",
   "Mitä tölkissä on?": "maitoa~mehua/vettä",
   "Minkä kyltin voit nähdä kadun kulmassa?": "Koulukatu~Asema/Maito",
   "Kumpi kyltti auttaa, kun lähdet junalla?": "Asema~Koulukatu/Skolgatan",
   "Miksi kyltissä on kaksi nimeä?": "Suomessa on kaksi kansalliskieltä.~Katuja on kaksi./Vanha nimi on unohtunut kylttiin.",
   "Mikä on Koulukatu ruotsiksi?": "Skolgatan~Station/Mjölk",
   "Mitä asema on ruotsiksi?": "Station~Skolgatan/Mjölk",
   "Ystäväsi puhuu kotona ruotsia. Missä hän on voinut syntyä?": "Suomessa, Ruotsissa tai muualla.~Vain Ruotsissa./Vain laivalla.",
   "Mitä kieltä puhutaan Ahvenanmaalla?": "ruotsia~norjaa/viroa",
   "Mikä on kansalliskieli?": "maan virallinen kieli~kaikkien ainoa kieli/vaikein kieli",
   "Matti ja Alva kohtaavat rannalla. Matti sanoo ”hei”. Mitä Alva voi sanoa ruotsiksi?": "hej~hund/bok",
   "Miksi maitotölkissä on kaksi kieltä?": "Moni saa silloin lukea omaa kieltään.~Maito on tehty Ruotsissa./Tölkkiin jäi tyhjää tilaa.",
   "Missä Suomessa puhutaan eniten ruotsia?": "rannikolla~Itä-Suomessa/Lapissa",
   "Missä Alva puhuu suomea?": "jalkapallossa~koulussa/ei missään",
   "Mitä lause ”en aina huomaa” kertoo?": "Molemmat kielet ovat hänelle tuttuja.~Hän ei kuule hyvin./Hän ei muista, miten suomea puhutaan.",
   "Mitä kieltä kyltit ovat?": "ruotsia~norjaa/suomea",
   "Miksi Hugo sanoo ”tack”?": "Hän kiittää ruotsiksi.~Hän pyytää lisää./Se on hänen jäätelönsä nimi.",
   "Mitä kieltä Mira puhuu äidin kanssa?": "arabiaa~ruotsia/englantia",
   "Mikä on Miran neljäs kieli?": "englanti~viro/venäjä",
   "Montako katua kyltti tarkoittaa?": "yhtä~kahta/kolmea",
   "Kumpi nimi on ruotsia?": "alempi~ylempi/ei kumpikaan",
   "Mitä ”hund” tarkoittaa?": "koiraa~naapuria/iltaa",
   "Miten lapset oppivat sanoja?": "He näyttävät ja nimeävät asioita.~He lukevat sanakirjaa./He odottavat koulun alkua."
  },
  "match|Yhdistä suomen ja ruotsin sanat, jotka tarkoittavat samaa.": {
   "kissa": "katt",
   "kiitos": "tack",
   "koulu": "skola",
   "kirja": "bok",
   "aurinko": "sol",
   "koira": "hund",
   "maito": "mjölk",
   "kala": "fisk",
   "hei": "hej",
   "talo": "hus"
  },
  "sort|Kumpaa kieltä sana on? Rastita.": {
   "kissa": "suomea~ruotsia",
   "katt": "ruotsia~suomea",
   "sol": "ruotsia~suomea",
   "koira": "suomea~ruotsia",
   "hus": "ruotsia~suomea",
   "maito": "suomea~ruotsia",
   "tack": "ruotsia~suomea",
   "fisk": "ruotsia~suomea",
   "kala": "suomea~ruotsia",
   "skola": "ruotsia~suomea",
   "aurinko": "suomea~ruotsia",
   "koulu": "suomea~ruotsia",
   "kiitos": "suomea~ruotsia",
   "mjölk": "ruotsia~suomea",
   "kirja": "suomea~ruotsia",
   "talo": "suomea~ruotsia",
   "hund": "ruotsia~suomea",
   "bok": "ruotsia~suomea"
  }
 },
 "G2-028": {
  "ask|Kenen lippu? Rastita.": {
   "Lipussa on valkoinen pohja ja sininen risti. #flFinland": "Suomen~Ruotsin/Tanskan",
   "Lipussa on punainen pohja ja sininen risti, jolla on valkoiset reunat. #flNorge": "Norjan~Tanskan/Islannin",
   "Lipussa on sininen pohja ja keltainen risti. #flSverige": "Ruotsin~Suomen/Islannin",
   "Lipussa on punainen pohja ja valkoinen risti. #flDanmark": "Tanskan~Norjan/Suomen",
   "Lipussa on sininen pohja ja punainen risti, jolla on valkoiset reunat. #flIsland": "Islannin~Norjan/Suomen"
  },
  "match|Mikä pääkaupunki maalla on? Yhdistä.": {
   "Ruotsi #flSverige": "Tukholma",
   "Tanska #flDanmark": "Kööpenhamina",
   "Islanti #flIsland": "Reykjavik",
   "Norja #flNorge": "Oslo",
   "Suomi #flFinland": "Helsinki"
  },
  "ask|Käytä karttaa. Rastita.": {
   "Mikä pääkaupungeista on eteläisin?": "Kööpenhamina~Oslo/Helsinki",
   "Minkä maan pääkaupunki on saaressa kaukana muista?": "Islannin~Suomen/Norjan",
   "Mikä pääkaupungeista on idässä kauimpana?": "Helsinki~Reykjavik/Oslo",
   "Mikä pääkaupungeista on pohjoisin?": "Reykjavik~Kööpenhamina/Tukholma",
   "Lennät Oslosta suoraan Helsinkiin. Minkä maan yli lennät?": "Ruotsin~Tanskan/Islannin",
   "Mikä pääkaupunki on lähimpänä Helsinkiä?": "Tukholma~Oslo/Reykjavik"
  },
  "fill|Kenen lippu? Sanat: Ahvenanmaa, Färsaaret, Grönlanti. Yksi jää yli.": {
   "Keltainen ja punainen risti. #fi2y-om-flAhvenanmaa": "Ahvenanmaa",
   "Punainen risti, siniset reunat. #fi2y-om-flFarsaaret": "Färsaaret",
   "Ympyrä, ei ristiä. #fi2y-om-flGronlanti": "Grönlanti"
  }
 },
 "G2-753": {
  "sort|Onko se luonnon vai ihmisen tekemä? Rastita.": {
   "silta #fi2y-om-silta": "ihminen~luonto",
   "metsä #skog": "luonto~ihminen",
   "kallio #fi2y-om-kallio": "luonto~ihminen",
   "tie #fi2y-om-vei": "ihminen~luonto",
   "suo #fi2y-om-suo": "luonto~ihminen",
   "järvi #sjo": "luonto~ihminen",
   "meri #hav": "luonto~ihminen",
   "pelto #fi2y-om-aker": "ihminen~luonto",
   "talo #miscellaneous/house": "ihminen~luonto",
   "suojatie #fi2y-oF-suojatie": "ihminen~luonto"
  },
  "sort|Kumpi sen on tehnyt? Rastita.": {
   "harju": "luonto~ihminen",
   "kanava": "ihminen~luonto",
   "saari": "luonto~ihminen",
   "rautatie": "ihminen~luonto",
   "satama": "ihminen~luonto",
   "vuori": "luonto~ihminen",
   "aita": "ihminen~luonto",
   "niemi": "luonto~ihminen",
   "puisto": "ihminen~luonto",
   "laituri": "ihminen~luonto",
   "koski": "luonto~ihminen",
   "tunturi": "luonto~ihminen"
  },
  "ask|Mieti ja rastita.": {
   "Miten niityn voi saada takaisin?": "kaatamalla koivut ja niittämällä~istuttamalla lisää koivuja/odottamalla vielä kymmenen vuotta",
   "Kumpi maisema niitty oli ukin aikana?": "kulttuurimaisema~luonnonmaisema",
   "Mikä paikassa ei muuttunut?": "joki~ranta/tie",
   "Kumpi maisema joen ranta on nyt?": "kulttuurimaisema~luonnonmaisema",
   "Mikä oli saaressa ensimmäinen ihmisen tekemä asia?": "laituri~sauna/kallio",
   "Kumpi maisema saari oli ennen laituria?": "luonnonmaisema~kulttuurimaisema",
   "Minkä ihminen on tehnyt suolle?": "pitkospuut~rahkasammalen/lammet",
   "Kumpi maisema suo on nyt?": "luonnonmaisema~kulttuurimaisema",
   "Kuka hyötyi ihmisen työstä yllättäen?": "lumikko~kivi/metsä",
   "Kumpi maisema pellon paikalla on nyt?": "kulttuurimaisema~luonnonmaisema"
  }
 },
 "G2-777": {
  "letters|Kuka kertoo? Kirjoita nimi: Eelis, Minh, Wanjiru.": {
   "”Minun kaupungissani pyöräillään myös talvella.”": "Eelis",
   "”Asun Kenian pääkaupungissa.”": "Wanjiru",
   "”Ikkunastani näkyy satoja skoottereita.”": "Minh",
   "”Kotimaani on Vietnam.”": "Minh",
   "”Kaupunkini on Kenian suurin.”": "Wanjiru",
   "”Joulukuussa aamulla on pimeää.”": "Eelis",
   "”Puhun koulussa englantia ja suahilia.”": "Wanjiru",
   "”Ylitän jäisen joen siltaa pitkin.”": "Eelis",
   "”Kadulla ajetaan paljon skoottereilla.”": "Minh",
   "”Hanskat kuivuvat patterilla.”": "Eelis",
   "”Asun Vietnamin pääkaupungissa.”": "Minh",
   "”Kaupunkini on Afrikassa.”": "Wanjiru",
   "”Kaupunkini on Aasiassa.”": "Minh",
   "”Rakennan lumilinnan pihalle.”": "Eelis",
   "”Pikkubussin nimi on meillä matatu.”": "Wanjiru"
  },
  "tf|Sopiiko se kaikkiin kolmeen lapseen? Ympyröi kyllä tai ei.": {
   "Lapsi käy koulua.": "kyllä~ei",
   "Lapsella on jokin mieluisa harrastus.": "kyllä~ei",
   "Lapsi syö aamupalaa.": "kyllä~ei",
   "Lapsi asuu Vietnamissa.": "ei~kyllä",
   "Lapsen kotimaa on Suomi.": "ei~kyllä",
   "Lapsi asuu kaupungissa.": "kyllä~ei",
   "Lapsi asuu Afrikassa.": "ei~kyllä",
   "Ulkona on joka talvi lunta.": "ei~kyllä"
  },
  "ask|Rastita.": {
   "Miksi Wanjirun aamu on aina valoisa samaan aikaan?": "Nairobi on lähellä päiväntasaajaa.~Nairobi on kaukana Hanoista./Wanjiru herää myöhään.",
   "Kuka herää pimeään?": "Eelis~Minh/Wanjiru",
   "Mitä Minh ei ole itse kokenut?": "lunta~astioiden pesua/kirjeen kirjoittamista",
   "Mikä on kaikille kolmelle samaa?": "Kaikki auttavat kotona.~Kaikki pitävät tiskaamisesta./Kaikki leikkivät lumessa.",
   "Kuka käyttää koulussa kahta kieltä?": "Wanjiru~Eelis/Minh",
   "Mitä kaikki kolme tekevät?": "Kaikki opettelevat kirjoittamaan.~Kaikki puhuvat suahilia./Kaikki kirjoittavat samoilla merkeillä.",
   "Kenen isoäiti asuu lähimpänä lapsenlastaan?": "Eeliksen~Minhin/Wanjirun",
   "Mitä tekstistä oppii?": "Isoäidit asuvat eri tavoilla.~Kaikki isoäidit asuvat maalla./Isoäideillä ei ole puhelinta.",
   "Mikä kaikkien aamua hankaloittaa?": "sää~ruoka/koulu",
   "Kuka tarvitsee lapiota?": "Eelis~Minh/Wanjiru"
  }
 }
};
const SEQ = {
 "G2-757": [
  [
   "Kyläyhdistys sopii päivän.",
   "Ilmoitus laitetaan kaupan seinälle.",
   "Väki tulee rantaan työkalujen kanssa.",
   "Jokainen saa oman tehtävän.",
   "Lopuksi syödään yhdessä."
  ],
  [
   "Seura huomaa, että katsomo on rikki.",
   "Vanhemmat sopivat talkoopäivän.",
   "Joku tuo lautoja ja nauloja.",
   "Katsomo korjataan ja maalataan.",
   "Illalla pelataan ensimmäinen peli."
  ],
  [
   "Lapset toivovat luistelukenttää.",
   "Aikuiset kysyvät luvan kunnalta.",
   "Pakkasilla kenttä jäädytetään vedellä.",
   "Jää kovettuu yön aikana.",
   "Aamulla kaikki luistelevat."
  ],
  [
   "Koti ja koulu -yhdistys keksii myyjäiset.",
   "Perheet leipovat pullia.",
   "Pöydät kannetaan saliin.",
   "Ovet avataan ja myynti alkaa.",
   "Rahat lasketaan retkeä varten."
  ],
  [
   "Pihalla on paljon lehtiä.",
   "Taloyhtiö kutsuu asukkaat talkoisiin.",
   "Lehdet haravoidaan kasoihin.",
   "Kasat kärrätään kompostiin.",
   "Lopuksi paistetaan makkaraa."
  ]
 ],
 "G2-830": [
  [
   "öljylamppu #fotogen",
   "hehkulamppu #hehkulamppu",
   "led-lamppu #fi2y-om-ledlamppu"
  ],
  [
   "kampipuhelin #fi2y-om-telefon1876",
   "puhelin, jossa on numerolevy #fi2y-om-puhelin60",
   "älypuhelin #fi2y-om-mobilmusikk"
  ],
  [
   "hevonen ja reki #fi2y-om-hestslede",
   "vanha auto #fi2y-om-vanhaauto",
   "sähköauto #fi2y-om-elbil"
  ],
  [
   "pesusaavi ja lauta #tvattbalja",
   "pyykkikone, jossa on kampi #fi2y-om-pulsaattori",
   "pesukone #tvattmaskin"
  ],
  [
   "torvigramofoni #fi2y-om-gramofoni",
   "levysoitin #fi2y-om-platespiller",
   "musiikkia puhelimesta #fi2y-om-mobilmusikk"
  ]
 ],
 "G2-754": [
  [
   "oravannahka #fi2y-om-oravannahka",
   "markka #fi2y-om-markka",
   "euro #fi2y-om-eurot",
   "puhelimella maksaminen #fi2y-om-mobilbetal"
  ]
 ],
 "G2-144": [
  [
   "Rama ja Sita asuvat metsässä. #fi2y-sm-rama1",
   "Ravana vie Sitan. #fi2y-sm-rama2",
   "Hanuman löytää Sitan. #fi2y-sm-rama3",
   "Lamput valaisevat kotitien. #fi2y-sm-rama4"
  ],
  [
   "Rama ja Sita asuvat metsässä.",
   "Ravana vie Sitan saarelle.",
   "Hanuman löytää Sitan.",
   "Rama voittaa Ravanan.",
   "Ihmiset sytyttävät lamppuja."
  ],
  [
   "Rama ja Sita elävät metsässä.",
   "Sita viedään saarelle.",
   "Rama pyytää apua.",
   "Meren yli rakennetaan silta.",
   "Tien varrella palavat lamput."
  ]
 ],
 "G1-025": [
  [
   "Äiti piilottaa Mooseksen koriin. #fi2y-sm-moses1",
   "Mooses puhuu faraolle. #fi2y-sm-moses2",
   "Kansa kulkee meren poikki. #fi2y-sm-moses3",
   "Perhe muistelee vapautta pesahina. #fi2y-sm-moses4"
  ],
  [
   "Vauva piilotetaan koriin.",
   "Faraon tytär löytää vauvan.",
   "Mooses puhuu faraolle.",
   "Kansa lähtee nopeasti.",
   "Meri väistyy."
  ],
  [
   "Mooses pelastetaan joesta.",
   "Mooses pyytää vapautta.",
   "Farao kieltäytyy.",
   "Kansa lähtee kiireesti.",
   "Kansa laulaa ilosta."
  ]
 ],
 "G2-030": [
  [
   "Abraham lähtee kotoaan.",
   "Matka kestää kauan.",
   "Abraham katsoo tähtiä.",
   "Hän saa kaksi poikaa."
  ],
  [
   "Abraham kuulee kutsun.",
   "Hän pakkaa teltan.",
   "Yöllä taivaalla on tähtiä.",
   "Ismael ja Iisak syntyvät."
  ],
  [
   "Abraham asuu kotikaupungissaan.",
   "Hän lähtee matkaan.",
   "Hän saa lupauksen yöllä.",
   "Hänestä tulee isä."
  ],
  [
   "Saara ja Abraham lähtevät.",
   "He kulkevat eläinten kanssa.",
   "Abraham kuulee lupauksen.",
   "Abrahamista tulee vanhana isä."
  ],
  [
   "Teltta pakataan.",
   "Perhe vaeltaa pitkään.",
   "Tähdet näyttävät, kuinka suuri suku on.",
   "Lupaus toteutuu."
  ],
  [
   "Abraham kuulee Jumalan äänen.",
   "Teltta, lampaat ja kamelit lähtevät matkaan.",
   "Abraham saa lupauksen suuresta suvusta.",
   "Abrahamista tulee kahden pojan isä."
  ],
  [
   "Abraham ja Saara jättävät kotinsa.",
   "He asuvat teltassa ja vaihtavat paikkaa.",
   "Abraham yrittää laskea tähtiä.",
   "Abrahamilla on kaksi poikaa."
  ],
  [
   "Jumala lähettää Abrahamin matkaan.",
   "Abraham ja Saara ottavat teltan mukaan.",
   "Tähdet muistuttavat lupauksesta.",
   "Abraham saa pojat vanhana."
  ],
  [
   "Abraham luottaa Jumalaan ja lähtee.",
   "Perhe kulkee eläinten kanssa paikasta toiseen.",
   "Abraham katsoo tähtiä yöllä.",
   "Vuosien päästä lupaus toteutuu."
  ],
  [
   "Abraham asuu idässä.",
   "Hän lähtee maahan, jonka Jumala näyttää.",
   "Hänelle luvataan suuri suku.",
   "Poikien nimet ovat Ismael ja Iisak."
  ]
 ],
 "G2-126": [
  [
   "Vauva saa nimen. #dopfunt",
   "Nuori juhlii leirin jälkeen. #fi2y-om-alba",
   "Kaksi aikuista menee naimisiin. #fi2y-om-sormukset",
   "Läheiset hyvästelevät vainajan. #ljusgrav"
  ]
 ],
 "G2-835": [
  [
   "Viljelijä istuttaa perunat.",
   "Perunat nostetaan maasta.",
   "Kauppa myy perunat.",
   "Eero keittää ostamansa perunat."
  ],
  [
   "Kana munii munan.",
   "Muna pakataan kennoon.",
   "Kauppa myy munat.",
   "Aisha paistaa ostamansa munan."
  ],
  [
   "Omenat poimitaan puusta.",
   "Omenoista puristetaan mehu.",
   "Kauppa myy mehun.",
   "Perhe juo ostamansa mehun."
  ],
  [
   "Savesta muotoillaan muki.",
   "Muki poltetaan kovaksi uunissa.",
   "Kauppa myy mukin.",
   "Milja juo ostamastaan mukista."
  ],
  [
   "Mehiläiset tekevät hunajaa.",
   "Hunaja laitetaan purkkiin.",
   "Torimyyjä myy hunajan.",
   "Vaari syö ostamaansa hunajaa."
  ],
  [
   "Viljelijä kylvää viljan.",
   "Mylly jauhaa jyvät.",
   "Leipuri leipoo leivän.",
   "Kauppa myy leivän.",
   "Eero on ostanut leivän ja syö sitä."
  ],
  [
   "Lampaalta keritään villa.",
   "Villasta kehrätään lankaa.",
   "Neuloja neuloo pipon.",
   "Kauppa myy pipon.",
   "Aisha on ostanut pipon ja panee sen päähänsä."
  ],
  [
   "Puu kaadetaan metsässä.",
   "Saha sahaa puusta laudat.",
   "Puuseppä rakentaa pöydän.",
   "Kauppa myy pöydän.",
   "Perhe on ostanut pöydän ja syö sen ääressä."
  ],
  [
   "Lehmä lypsetään.",
   "Auto vie maidon meijeriin.",
   "Meijeri pakkaa maidon tölkkiin.",
   "Kauppa myy maidon.",
   "Milja on ostanut maidon ja juo sitä."
  ],
  [
   "Mansikat istutetaan.",
   "Marjat poimitaan.",
   "Auto vie laatikot torille.",
   "Torimyyjä myy laatikon.",
   "Vaari on ostanut mansikat ja tekee hilloa."
  ]
 ],
 "G2-906": [
  [
   "Päätetään päivä ja paikka.",
   "Kerätään tavarat.",
   "Laitetaan hinnat.",
   "Myydään.",
   "Lasketaan rahat."
  ],
  [
   "Sovitaan päivästä.",
   "Kerrotaan asiasta kotiin.",
   "Tuodaan tavarat kouluun.",
   "Avataan myyntipöytä.",
   "Siivotaan jäljet."
  ],
  [
   "Kysytään rehtorilta lupa.",
   "Tehdään juliste.",
   "Järjestetään tavarat pöydälle.",
   "Ovet avataan ostajille.",
   "Lasketaan, paljonko myytiin."
  ],
  [
   "Valitaan työryhmät.",
   "Ryhmät keräävät tavarat.",
   "Tavaroihin tulee hintalaput.",
   "Asiakkaat ostavat.",
   "Myymättömät viedään kotiin."
  ],
  [
   "Suunnitellaan yhdessä.",
   "Kerätään lelut ja kirjat.",
   "Kirjoitetaan niihin hinnat.",
   "Myyjät palvelevat ostajia.",
   "Kiitetään kaikkia lopuksi."
  ]
 ]
};
const PLACE = {"G2-625":{"big":"kuva50","at":{"maitotonkka":[332,117.6],"hevonen":[272,113.6],"kuorma-auto":[404,79.6],"kioski":[28,65.6],"huivi":[236,101.6],"lakki":[178,79.6]}},"G2-139":{"big":"koti60","at":{"radio":[150,47.6],"maitopullo":[76,201.6],"televisio":[354,75.6],"puhelin":[410,71.6],"levysoitin":[232,129.6],"uuni":[48,35.6]}},"G2-749":{"big":"suomi","at":{"Helsinki":[177.4,491.4],"Tampere":[150.6,424.7],"Oulu":[192.5,251.6],"Rovaniemi":[198.1,177.8],"Viro":[176,553.6],"Norja":[112,33.6],"Ruotsi":[40,261.6],"Venäjä":[284,249.6]}},"G2-028":{"big":"pohjoismaat","at":{"Suomi":[304,175.6],"Ruotsi":[246,175.6],"Norja":[203,210.6],"Tanska":[150,273.6],"Islanti":[66,123.6]}},"G2-753":{"big":"maisema","at":{"kallio":[420,123.6],"järvi":[396,83.6],"tie":[90,153.6],"pelto":[214,79.6],"talo":[142,157.6],"silta":[278,149.6],"metsä":[22,67.6]}}};
module.exports = { FACTS, SEQ, PLACE };
