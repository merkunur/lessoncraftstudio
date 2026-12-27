'use strict';
/**
 * Finnish sub lessons (sijaistunnit), yhteiskunta, liikenne and juhlat 1. luokka: the texts by worksheet type (fi-units-world-1, 2026-12-26). Every
 * text is true of ALL pages of its type (easier, basic, harder): no answer and no picture of one page. The substitute is spoken to as sinä, ” … ”
 * is what is said to the class. No child is asked about its own family, its faith, its money or its screen time, and bullying, emergencies and the
 * stories of the religions stay with the class teacher. One owner per type. Merged by apply-texts.js.
 */
const T = (say, first, stuck) => ({ say, first, stuck });
const P = {};
const add = (point, type, say, first, stuck) => { (P[point] = P[point] || { byType: {} }).byType[type] = T(say, first, stuck); };

// --- luokka ja koulu
add('1:where-in-the-classroom', 'G1-852',
  '”Tämä on luokka ylhäältä katsottuna, niin kuin lintu näkisi sen katon rajasta. Etsi kartalta ensin taulu, niin tiedät, miten päin olet.”',
  'Nostakaa vasen käsi ja sitten oikea. Sinä seisot luokkaan päin, joten näytä omat kätesi selin luokkaan. Kysy, mitä taulun vasemmalla puolella on. Lue arkin ohje ääneen.',
  'Pyydä oppilasta panemaan vasen kämmen paperin vasempaan reunaan. Kummalla puolella tavara on: kämmenen vai kynän puolella?');
add('1:rules-in-places', 'G1-653',
  '”Eri paikoissa on erilaisia sääntöjä. Säännön takana on aina jokin syy: joku pysyy turvassa tai saa olla rauhassa.”',
  'Kysy, mikä on luokan tärkein sääntö ja miksi se on tehty. Jos luokka tekee jonkin asian omalla tavallaan, usko oppilaita. Lue sitten arkin tehtävät ääneen.',
  'Oppilas kuvittelee paikan ja sanoo, mitä siellä voisi mennä pieleen. Siihen sopiva sääntö löytyy helpommin.');
add('1:good-citizen', 'G1-654',
  '”Reilu antaa muillekin vuoron, rehellinen kertoo totuuden, auttavainen huomaa, kuka tarvitsee apua. Mikä sana sopii tähän tekoon?”',
  'Pudota kynä ja katso, mitä tapahtuu. Kiitä sitä, joka auttaa: ”Mikä sana kuvaa tekoasi?” Lue arkin tehtävät ääneen. Käytä esimerkkinä vain arkin lapsia, et luokan tapauksia.',
  'Kysy: ”Miltä tästä teosta tuntuu toisesta lapsesta?” Oppilas vastaa siihen ensin ja valitsee vasta sitten.');
add('K:fair-for-everyone', 'K-721',
  '”Kun jotakin jaetaan, katsotaan, että jokainen saa saman verran. Laske, älä arvaa.”',
  'Ota kuusi kynää ja anna yhdelle oppilaalle viisi ja toiselle yksi. ”Onko tämä reilua? Mitä teemme?” Luokka korjaa jaon. Lue sitten arkin ohje ja kohdat. Lisää luettavaa on arkin toisella sivulla, Aikuiselle.',
  'Oppilas jakaa yksi kerrallaan: yksi sinulle, yksi hänelle, kunnes kaikki on jaettu. Palat paperia käyvät kekseistä.');
add('1:everyone-can', 'G1-021',
  '”Leikit, värit ja harrastukset kuuluvat kaikille. Katso, mitä kuvan ihminen tekee, älä sitä, miltä hän näyttää.”',
  'Kysy, mitä uutta oppilaat haluaisivat oppia. Jokainen toive kelpaa, eikä kenenkään tarvitse perustella. Lue arkin tehtävät ääneen. Älä jaa luokkaa tyttöihin ja poikiin.',
  'Oppilas nimeää tekemisen yhdellä sanalla: tanssii, pelaa, kantaa, ompelee. Sitten hän etsii saman sanan virkkeestä.');

// --- liikenne
add('K:road-safety', 'K-369',
  '”Liikennevalossa palaa yksi lamppu kerrallaan. Katso, mikä lamppu palaa ja kenelle valo on tarkoitettu, autoille vai kävelijöille.”',
  'Leikkikää omilla paikoillanne: ”Vihreä!” Kaikki marssivat. ”Punainen!” Kaikki pysähtyvät. Muistuta, että vihreälläkin katsotaan ensin molempiin suuntiin. Lue arkin ohje.',
  'Oppilas peittää sammuneet lamput. Jäljelle jää yksi, ja hän esittää, mitä silloin tehdään.');
add('K:road-safety', 'K-373',
  '”Yhden lampun ympärillä on säteitä, joten se palaa. Väritä se oikealla värillä.”',
  'Kysy, mikä väri on liikennevalossa ylimpänä, mikä keskellä ja mikä alimpana. Oppilaat ottavat esiin kynät. Tehkää ensimmäinen valo yhdessä.',
  'Oppilas laskee ylhäältä: ensimmäinen, toinen vai kolmas? Paikka kertoo värin.');
add('K:road-safety', 'G1-767',
  '”Ennen kuin ylität tien, pysähdy, katso molempiin suuntiin ja odota, että auto on pysähtynyt. Tänään etsimme turvallisen paikan ja oikean järjestyksen.”',
  'Merkitse lattiaan suojatie teipillä tai liidulla, tai sovi, että pulpettien väli on katu. Yksi oppilas näyttää ylityksen ja sanoo ääneen, mitä tekee. Lue arkin tehtävät ääneen.',
  'Oppilas nousee seisomaan ja tekee liikkeet: pysähdy, katso, kävele. Järjestys jää mieleen kehon avulla.');
add('1:be-seen-in-the-dark', 'G1-758',
  '”Heijastin on pieni, mutta pimeällä se näkyy kauas. Mieti, mistä suunnasta autoilija tulee ja mistä hän näkee sinut.”',
  'Kysy, mihin heijastin kannattaa kiinnittää. Sopiva korkeus on polven tienoilla, ja molemmat puolet tarvitsevat omansa. Älä kysy, keneltä heijastin puuttuu. Lue arkin tehtävät ääneen.',
  'Oppilas kuvittelee olevansa auton ratissa: mitä hän näkee tien reunassa, jos kävelijällä on tummat vaatteet?');

// --- kartat ja paikat
add('K:birds-eye-view', 'K-377',
  '”Vasemmalla näet asian sivulta, oikealla saman asian ylhäältä. Mikä kuuluu mihinkin?”',
  'Pidä mukia ensin silmien korkeudella ja kallista sitä sitten niin, että luokka näkee sen suoraan ylhäältä. ”Minkä muotoinen se nyt on?” Etsikää arkista ensimmäinen pari yhdessä.',
  'Oppilas nousee seisomaan ja katsoo omaa kynäkoteloaan suoraan ylhäältä. Sitten hän palaa kuviin ja vertaa ääriviivoja.');
add('1:map-key', 'G1-379',
  '”Kartalla ei ole valokuvia vaan merkkejä. Merkkien selitys kertoo, mitä mikin merkki tarkoittaa.”',
  'Piirrä taululle kolme pientä merkkiä ja sano, mitä ne tarkoittavat. Lukekaa sitten arkin karttamerkit yhteen ääneen. Laskekaa ensimmäinen yhdessä.',
  'Oppilas etsii yhden merkin kerrallaan ja vetää sen yli kartalla sitä mukaa kuin laskee.');
add('1:map-key', 'G1-528',
  '”Lippu on lähtöpaikka. Kulje ohje kerrallaan, ruutu ruudulta, niin löydät aarteen.”',
  'Pane yksi oppilas seisomaan lattialle ja ohjaa häntä: ”Kaksi askelta eteenpäin, yksi oikealle.” Lue sitten arkin ensimmäinen ohje. Jos arkilla lukee pohjoinen, itä, etelä ja länsi, katsokaa suunnat kompassiruususta.',
  'Oppilas pitää sormea ruudussa, jossa hän on, ja siirtää sitä vasta, kun on lukenut ohjeen. Lähtöruutua ei lasketa.');
add('1:map-key', 'G1-529',
  '”Nyt sinä kerrot reitin. Katso, mihin suuntaan viiva menee ja montako ruutua se kulkee.”',
  'Piirrä taululle ruudukko ja lyhyt reitti, jossa on yksi mutka. Luokka sanoo ensin suunnan, sitten ruudut. Tehkää arkin ensimmäinen osa yhdessä.',
  'Oppilas vie sormen mutkaan ja pysähtyy siihen: yksi osa päättyy, uusi alkaa. Hän laskee ruudut ääneen.');
add('K:town-and-country', 'K-777',
  '”Jotkin asiat ovat tuttuja kaupungissa, toiset maalla ja monet kummassakin. Kaikki paikat ovat hyviä paikkoja asua.”',
  'Kysy, mitä koulun ikkunasta näkyy. Näkisikö saman kaupungissa ja maalla? Nimetkää arkin yläreunan kuvat, niin kaikki tietävät, mitä ympyrät tarkoittavat.',
  'Kysy: ”Kumpaa on siellä enemmän, taloja vai peltoja?” Oppilas sijoittaa asian mielessään sinne, missä sille on tilaa.');
add('1:caring-for-places', 'G1-661',
  '”Yhteisestä paikasta pitävät huolta kaikki. Etsi roskat kuvasta ja mieti, mitä tekisit itse.”',
  'Katsokaa luokan lattiaa: löytyykö sieltä jotakin, mikä ei kuulu sinne? Muistuta, että lasinsiruista ja muusta terävästä kerrotaan aikuiselle. Lue arkin tehtävät ääneen.',
  'Oppilas jakaa kuvan mielessään neljään osaan ja tutkii yhden osan kerrallaan. Näin mikään ei jää huomaamatta.');
add('K:transport-flying', 'K-210',
  '”Yksi kulkee tiellä, toinen vedessä, kolmas ilmassa. Katso, onko kulkuneuvossa pyörät, purjeet vai siivet.”',
  'Esittäkää ilman ääntä, miten kuljette: ajakaa, soutakaa ja lentäkää. Lukekaa arkin kolme ryhmää. Vetäkää ensimmäinen viiva yhdessä.',
  'Kysy: ”Mitä tapahtuisi, jos se olisi keskellä järveä?” Kelluisiko se, ajaisiko vai lentäisikö yli?');
add('K:transport-flying', 'K-206',
  '”Lentääkö se vai ei? Mieti sekä eläimiä että kulkuneuvoja, äläkä anna nimen hämätä.”',
  'Leikkikää: sanot asian, ja kaikki nostavat kätensä siiviksi, jos se lentää. Kokeile sanoja lokki, lapio ja kumisaapas. Vetäkää sitten arkin ensimmäinen viiva yhdessä.',
  'Oppilas etsii siipiä tai roottoria. Jos sellaista ei ole, hän miettii, voiko asia nousta ilmaan jollakin muulla tavalla.');

// --- ennen ja nyt, sukupolvet
add('K:long-ago-today', 'K-716',
  '”Kodeissa on aina valaistu, pesty ja laitettu ruokaa, mutta tavarat ovat vaihtuneet. Mikä näistä on vanhalta ajalta?”',
  'Kysy, miten luokassa nähtäisiin iltapäivällä, jos sähköä ei olisi. Nimetkää arkin kuvat yhdessä ja kertokaa jokaisesta, mihin sitä käytetään.',
  'Kysy: ”Tarvitseeko se sähköä?” Vanhassa kodissa pistorasioita ei ollut, joten vastaus auttaa eteenpäin.');
add('1:home-hundred-years-ago', 'G1-022',
  '”Tällainen saattoi koti olla sata vuotta sitten. Kaikki tehtiin usein yhdessä huoneessa, tuvassa. Etsi sieltä tavarat ja mieti, mihin niitä käytettiin.”',
  'Kysy, mistä vesi tulee tänään. Entä jos hanaa ei olisi? Kerro, että monella mökillä on yhä kaivo ja puuhella. Lue arkin tehtävät ääneen.',
  'Oppilas katsoo ensin, mitä tavaralla tehdään, ja kysyy sitten itseltään, millä sama hoituu nyt.');
add('1:school-play-long-ago', 'G1-658',
  '”Sata vuotta sitten koulussa oli toisenlaisia tavaroita, mutta silloinkin luettiin, laskettiin ja leikittiin. Mikä on muuttunut?”',
  'Katsokaa ympärillenne: mitä tässä luokassa ei olisi ollut sata vuotta sitten? Kerätkää taululle kolme asiaa. Lue sitten arkin tehtävät ääneen.',
  'Kysy: ”Toimiiko se sähköllä vai käsin?” Jos oppilas epäröi, hän miettii, onko nähnyt sen omassa luokassaan.');
add('1:family-generations', 'G1-385',
  '”Sukupolvet ovat kuin portaat: isovanhemmat, vanhemmat, lapset. Joka rivillä on kolme sanaa. Kuka on vanhinta sukupolvea?”',
  'Piirrä taululle kolme porrasta. Kirjoita ylimmälle vaari, keskimmäiselle täti ja alimmalle serkku. Kerro, että eno ja setä kuuluvat samalle portaalle kuin täti. Lue sitten rivi 1 yhdessä. Kenenkään ei tarvitse kertoa omasta suvustaan.',
  'Oppilas etsii riviltä ensin isovanhemman ja sitten lapsen. Se, joka jää, kuuluu keskelle.');
add('1:family-generations', 'G1-386',
  '”Nyt olet salapoliisi. Lue yksi vihje kerrallaan ja kirjoita nimi oikeaan paikkaan perhepuussa.”',
  'Lue ensimmäinen vihje ääneen. Etsikää perhepuusta se, jonka nimi on jo valmiina, ja kulkekaa sormella viivaa pitkin. Perhe on keksitty, omasta perheestä ei tarvitse kertoa.',
  'Oppilas tekee ensin sen vihjeen, jossa on tuttu nimi. Kun nimi on kirjoitettu, hän vetää vihjeen yli.');

// --- juhlat ja Suomi
add('1:festivals-of-the-year', 'G1-766',
  '”Vuoteen mahtuu monta juhlaa. Katso, mitä kuvassa tehdään, ja mieti, mihin aikaan vuodesta se sopii.”',
  'Luetelkaa kuukaudet yhdessä. Kysy, mikä juhla luokassa on viimeksi huomattu. Sano, että kaikki eivät vietä samoja juhlia, ja se on aivan tavallista. Lue arkin tehtävät ääneen.',
  'Oppilas katsoo, onko kuvassa lunta, lehtiä vai kesä. Vuodenaika rajaa vaihtoehdot.');
add('1:independence-day-finland', 'G1-044',
  '”Itsenäisyyspäivä on Suomen oma juhlapäivä. Tänään mietimme, mitä silloin tapahtuu ja missä järjestyksessä.”',
  'Kysy, missä oppilaat ovat nähneet Suomen lipun. Lue arkin tehtävät ääneen yksi kerrallaan. Jos joku kysyy sodasta, vastaa lyhyesti ja sano, että oma opettaja jatkaa siitä.',
  'Oppilas miettii päivän kulkua: mikä tapahtuu aamulla, mikä illalla, mikä jo aiemmin? Numerot tulevat siitä.');
add('1:flag-and-national-symbols', 'G1-028',
  '”Suomella on lippu ja monta muuta tunnusta: kukka, lintu, kala ja puu. Tänään katsotaan, mitkä tunnet.”',
  'Piirrä taululle lipun ääriviivat ja anna luokan neuvoa, mihin väri tulee. Lue sitten arkin tehtävät ääneen. Se, jolla on monta kotimaata, saa piirtää paperin taakse toisenkin lipun.',
  'Oppilas tekee ensin ne kohdat, jotka hän tietää varmasti. Kun tutut on tehty, loput on helpompi päätellä.');
add('1:laskiainen-shrovetide', 'G1-047',
  '”Laskiaisena mennään mäkeen, ja sisällä odottaa usein pulla tai hernekeitto. Lue virkkeet ja vertaa pulkkien matkoja.”',
  'Kysy, mitä pulkkamäessä pitää muistaa, jotta kaikki pysyvät ehjinä. Näytä sitten, miten matkaa mitataan liittimillä: aloita lähtöviivasta ja laske rauhassa. Lue arkin tehtävät ääneen.',
  'Oppilas koskettaa jokaista liitintä ja sanoo luvun ääneen. Hän kirjoittaa luvun muistiin ennen seuraavaa pulkkaa.');
add('1:valborg-to-midsummer', 'G1-026',
  '”Keväällä ja kesällä on monta juhlaa peräkkäin. Mikä kuuluu mihinkin?”',
  'Luetelkaa kuukaudet huhtikuusta kesäkuuhun. Kysy, mistä huomaa, että vappu tulee. Kortin voi antaa kenelle tahansa tärkeälle aikuiselle, joten kenenkään ei tarvitse kertoa perheestään. Lue arkin tehtävät ääneen.',
  'Kysy: ”Onko silloin vielä koulua?” Osa juhlista on ennen kesälomaa, osa sen jälkeen.');

// --- media, raha ja työ
add('1:fact-or-fiction', 'G1-757',
  '”Saduissa voi tapahtua mitä vain. Tänään erotat, mikä voi tapahtua oikeasti ja mikä vain sadussa.”',
  'Sano kaksi virkettä: ”Söin aamulla puuroa.” ”Puuro lauloi minulle.” Luokka näyttää peukulla, kumpi voi olla totta. Lue arkin tehtävät ääneen. Jos joku kysyy joulupukista, sano, että siitä voi jutella kotona.',
  'Kysy: ”Oletko nähnyt tällaista ikkunasta?” Jos se puhuu, taikoo tai lentää ilman siipiä, ollaan satumaassa.');
add('1:media-in-my-day', 'G1-958',
  '”Media on esimerkiksi kirja, radio, lehti tai video. Mieti, mitä korvat, silmät ja kädet tekevät, kun käytät sitä.”',
  'Näyttäkää liikkeillä: kuuntelen, katson, luen. Kysy, missä koulussa on mediaa. Älä kysy, paljonko kukin käyttää ruutua. Lue arkin tehtävät ääneen.',
  'Oppilas esittää tilanteen ilman sanoja, ja vierustoveri arvaa sen. Vastaus löytyy eleestä.');
add('1:saving-goal', 'G1-668',
  '”Arkin lapsi säästää joka viikko saman verran. Montako viikkoa kuluu, ennen kuin rahaa on tarpeeksi?”',
  'Piirrä taululle purkki ja pane siihen viivoja: kaksi joka viikko. Laskekaa yhdessä: 2, 4, 6. Lue arkin tehtävä ääneen. Kysymys koskee vain arkin lasta, ei oppilaiden omia rahoja.',
  'Oppilas piirtää jokaisen viikon eurot ympyröinä ja laskee ne yhteen, kunnes hinta on täynnä.');
add('1:prices-market', 'G1-670',
  '”Torilla jokaisella on hintalappu. Etsi rahat, joilla maksat täsmälleen sen verran, et enempää etkä vähempää.”',
  'Kirjoita taululle 6 €. Luokka ehdottaa, millä kolikoilla ja seteleillä sen voi maksaa. Kerratkaa: euron kolikko, kahden euron kolikko, viiden euron seteli. Lue arkin ohje.',
  'Oppilas laskee rahat yhteen kirjoittamalla jokaisen viereen luvun. Sitten hän vertaa summaa hintalappuun.');
add('1:goods-services-near-far', 'G1-666',
  '”Tavaran voi kantaa kotiin. Palvelussa joku tekee jotakin puolestasi. Kumpi tämä on?”',
  'Sano ”sateenvarjo” ja ”taksimatka”. Kumman voi panna kaappiin? Lue sitten arkin tehtävät ääneen yksi kerrallaan.',
  'Kysy: ”Mitä sinulla on kädessäsi, kun olet maksanut?” Jos ei mitään, kyse on luultavasti palvelusta.');
add('1:many-jobs-one-good', 'G1-855',
  '”Leipä on matkannut pitkän tien, ennen kuin se on pöydässä. Mieti, mistä matka alkaa ja kuka tekee mitäkin.”',
  'Esittäkää yhdessä: kylväkää, jauhakaa, vaivatkaa ja vetäkää pelti uunista. Kukaan ei maista mitään tänään. Lue arkin tehtävät ääneen.',
  'Oppilas etsii ensin alun ja lopun. Väliin jäävistä hän kysyy: ”Voiko tämän tehdä, jos jauhoja ei vielä ole?”');
add('K:wants-needs', 'K-212',
  '”Osaa asioista tarvitsemme elääksemme, osa on mukavia toiveita. Kumpi tämä on?”',
  'Kysy: ”Mitä ottaisit mukaan autiolle saarelle, jotta pärjäisit?” Kerää kolme vastausta. Lukekaa arkin ryhmien nimet. Toivekin on hyvä asia, mutta ilman sitä pärjää.',
  'Kysy: ”Mitä tapahtuu viikossa, jos tätä ei ole?” Jos keho voi huonosti, se on tarve.');
add('K:community-helpers', 'K-213',
  '”Monessa ammatissa on oma työväline. Kuka käyttää mitäkin?”',
  'Esitä ilman sanoja, että leikkaat hiuksia tai sammutat tulta. Luokka arvaa ammatin. Etsikää arkista ensimmäinen pari yhdessä.',
  'Oppilas kertoo, mitä ihminen tekee työkseen. Mitä hänellä pitää silloin olla kädessään?');
add('K:community-helpers', 'G2-687',
  '”Kotiseudulla tehdään monenlaista työtä, ja jokaista tarvitaan. Lue vihje ja mieti, kenestä on kyse.”',
  'Kysy, keitä aikuisia koulussa on työssä opettajien lisäksi. Mitä he tekevät? Lue arkin tehtävät ääneen. Älä kysy, mitä kenenkin vanhemmat tekevät.',
  'Oppilas valitsee ensin työvälineen, jonka hän varmasti tuntee, ja etsii sille käyttäjän.');

module.exports = { loc: 'fi', points: P };
