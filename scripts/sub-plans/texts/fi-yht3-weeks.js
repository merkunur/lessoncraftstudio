'use strict';
/**
 * Finnish sub lessons (sijaistunnit), yhteiskunta 3. luokka: the texts by worksheet type (fi-units-world-3, 2026-12-27). Every text is true of ALL
 * pages of its type (easier, basic, harder): no answer and no picture of one page. The substitute is spoken to as sinä, ” … ” is what is said to
 * the class. Nothing here asks what a family owns, earns, votes or believes. One owner per type: types with a text in another fi-*-weeks.js file
 * are not repeated. Merged by apply-texts.js.
 */
const T = (say, first, stuck) => ({ say, first, stuck });
const P = {};
const add = (point, type, say, first, stuck) => { (P[point] = P[point] || { byType: {} }).byType[type] = T(say, first, stuck); };

// --- 2. luokan kertaus: kartat ja maisemat
add('2:sweden-nordic-map', 'G2-749',
  '”Suomen muodon tunnistaa kaukaakin. Mitä kaikkea kartalta voi lukea, kun sitä katsoo rauhassa?”',
  'Piirtäkää Suomen reunaviiva ilmaan sormella: pohjoisessa käsivarsi, alhaalla etelärannikko. Missä päin te nyt olette? Oppilaat näyttävät kohdan ilmakartastaan ja vertaavat sitä sitten arkin karttaan.',
  'Oppilas etsii kartalta ensin pohjoisen. Sen jälkeen ilmansuunnat voi lukea paperin reunoilta.');
add('2:natural-cultural-landscape', 'G2-753',
  '”Joki on luonnon tekemä, silta ihmisen. Useimmissa paikoissa on kumpaakin.”',
  'Katsokaa ikkunasta ulos ja sanokaa vuorotellen jotakin, mitä näkyy. Yksi puoli luokkaa kerää luonnon tekemiä asioita, toinen ihmisen tekemiä. Entä nurmikko? Sen voi perustella kummallekin puolelle.',
  '”Olisiko tämä tässä, jos täällä ei olisi koskaan asunut ketään?”');
add('2:continents', 'G2-370',
  '”Maapallolla on seitsemän isoa maa-aluetta, joilla on oma nimi. Kuinka monta te muistatte?”',
  'Laskekaa kuorossa sormilla: Eurooppa, Aasia, Afrikka, Pohjois-Amerikka, Etelä-Amerikka, Australia ja Etelämanner. Sano nimet toisella kerralla ilman yhtä. Kuka huomaa, mikä jäi pois?',
  'Oppilas aloittaa maanosasta, jonka muodon hän tuntee, ja merkitsee sen. Jäljelle jääviä on helpompi verrata.');
add('2:nordic-neighbours', 'G2-028',
  '”Pohjoismaita on viisi, ja Suomi on yksi niistä. Naapureiden kanssa meillä on paljon yhteistä.”',
  'Kerro vihje: ”Tässä maassa on tulivuoria ja geysirejä.” Kuka tunnistaa Islannin? Oppilaat keksivät parin kanssa samanlaisen vihjeen toisesta Pohjoismaasta, ja kaksi paria esittää omansa.',
  'Lipuissa on sama kuvio mutta eri värit. Oppilas sanoo värit ääneen, ensin pohjan ja sitten ristin.');
// --- kivikausi ja lähteet
add('3:primary-secondary', 'G3-735',
  '”Kukaan elossa oleva ei ole nähnyt kivikautta. Silti siitä tiedetään paljon. Mistä?”',
  'Nosta esiin roskakorin päällimmäinen paperi. Mitä tutkija voisi päätellä teistä sadan vuoden päästä pelkän roskakorin perusteella? Mitä se ei kertoisi? Tällainen jälki on lähde, ja arkilla niitä on muitakin.',
  'Voiko lähteeseen koskea, lukeeko sitä vai kuunteleeko sitä? Vastaus kertoo, mihin ryhmään se kuuluu.');
add('3:ice-melts-first-people-north', 'G3-231',
  '”Tässä kohdassa, missä nyt istumme, oli kerran jäätä monta kertaa korkeammalle kuin kerrostalo.”',
  'Nouse seisomaan ja kerro sekaisin: ihminen seuraa hirveä, jää sulaa, hirvi tulee, ruoho kasvaa. Luokka tekee jokaisesta liikkeen. Voisiko ihminen tulla ensin? Miksi ei? Tapahtumien järjestys tarvitaan arkillakin.',
  'Oppilas etsii tapahtuman, jota ilman seuraava ei olisi voinut alkaa.');
add('3:stone-age', 'G3-734',
  '”Kivikaudella ei ollut kauppoja eikä metallia. Kaikki piti löytää metsästä, rannalta tai omin käsin.”',
  'Mitä tästä luokasta jäisi, jos otettaisiin pois metalli, muovi ja sähkö? Kävelkää katseella huoneen läpi. Kun lista on lyhyt, kysy, millä kivikauden lapsi olisi leikannut tai kalastanut.',
  'Kuvittele vuodenaika: onko järvi jäässä, onko marjoja? Siitä näkee, mitä silloin kannatti tehdä.');
add('3:finnish-rock-paintings', 'G3-188',
  '”Joku on maalannut punaisella kallioon tuhansia vuosia sitten. Emme tiedä, mitä hän ajatteli, mutta näemme, mitä hän maalasi.”',
  'Piirrä taululle tikku-ukko, jonka toinen polvi on koukussa. ”Mitä näette?” Ihmisen. ”Mitä arvelette?” Ehkä hän hyppää, ehkä potkaisee. Kirjoita kaksi saraketta: näen ja arvelen. Sama ero kulkee läpi arkin.',
  'Voivatko kaikki luokassa olla tästä samaa mieltä? Silloin se nähdään. Muuten se arvellaan.');
add('3:timeline-thousands-of-years', 'G3-232',
  '”Kivikausi kesti Suomessa tuhansia vuosia. Siihen verrattuna sata vuotta on silmänräpäys.”',
  'Luokan etuseinä on aikajana. Ovella on kivikauden alku, ikkunan luona tämä päivä. Missä kohdassa olisivat linnat? Entä puhelin? Oppilaat osoittavat, ja sinä merkitset kohdat taululle. Tarkat vuodet ovat arkilla.',
  'Ennen ajanlaskun alkua suurempi luku on vanhempi. Kirjoita tämä oppilaan paperin reunaan.');
add('3:museum-and-archive', 'G3-417',
  '”Museo säilyttää tavaroita, arkisto papereita. Molemmat pitävät huolta siitä, ettei mennyt unohdu.”',
  'Pidä kädessäsi tavallista kynää ja esittele se niin kuin se olisi 200 vuotta vanha aarre. Mitä sen viereen kirjoitettaisiin? Mikä se on, mihin sitä käytettiin, mistä se löytyi? Luokka täydentää esittelyä.',
  'Onko asia esine vai kirjoitus? Jos se on kirjoitus, onko se jonkun virallinen paperi? Näillä pääsee alkuun.');
// --- väite, hyveet, sopimus
add('3:claim-and-reason', 'G3-192',
  '”Väitteen voi heittää kuka tahansa. Taitavampi osaa kertoa myös, miksi.”',
  'Väitä vakavalla naamalla: ”Välitunnin pitäisi alkaa jo nyt, koska minä sanon niin.” Onko se hyvä syy? Luokka korjaa perustelun. Tehkää sama toisella aiheella, joka ei koske ketään erikseen, vaikkapa: kumpi on parempi vuodenaika, kesä vai talvi?',
  'Lisää väitteen perään sana ”koska”. Jos lause tuntuu sen jälkeen tyhjältä, perustelu on heikko.');
add('3:civic-virtues', 'G3-612',
  '”Rehellisyys, rohkeus ja oikeudenmukaisuus ovat hyveitä. Niitä voi harjoitella niin kuin pianonsoittoa.”',
  'Kerro lyhyesti lapsesta, joka jakoi viimeisen keksin tasan, ja toisesta, joka uskalsi sanoa ”minä rikoin sen”. Mikä sana kuvaa kumpaakin? Kerätkää taululle neljä hyvettä. Kenenkään ei tarvitse kertoa omista teoistaan.',
  'Mitä tekijä olisi voinut tehdä helpommin? Hyve on siinä, mikä oli vaikeaa.');
add('3:see-a-question-differently', 'G3-789',
  '”Sama tilanne voi näyttää kahdesta ihmisestä aivan erilaiselta, eikä kumpikaan valehtele.”',
  'Kirjoita paperille iso 6, pane se pöydälle ja pyydä kaksi oppilasta sen vastakkaisille puolille. Toinen näkee yhdeksikön. Kumpi on oikeassa? Kerro sitten kahdesta lapsesta, joista toinen haluaa ikkunan auki ja toinen kiinni. Miksi kumpikin ajattelee niin?',
  'Oppilas sanoo ensin: ”Jos olisin hän, haluaisin…” Vasta sen jälkeen hän kirjoittaa.');
add('3:make-an-agreement', 'G3-193',
  '”Kun kaksi ihmistä kirjoittaa sopimuksen, kumpikin tietää, mitä on luvattu.”',
  'Tee luokan kanssa pieni sopimus tästä tunnista. Kuka sopii? Mitä luvataan? Mihin asti se on voimassa? Kirjoita se taululle, ja kaikki allekirjoittavat ilmaan. Samat osat löytyvät arkin sopimuksista.',
  'Oppilas lukee sopimuksen ja kysyy: kuka, mitä, milloin? Se kysymys, johon ei tule vastausta, paljastaa puuttuvan osan.');
// --- Suomi ja yhteiset päätökset
add('3:finland-becomes-independent', 'G3-189',
  '”Suomi ei ole aina ollut oma maansa. Kolme vuosilukua auttaa muistamaan, miten siihen päästiin.”',
  'Kirjoita taululle 1809, 1906 ja 1917. Kaikki lukevat ne ääneen kuin salaisen koodin. Kerro, että yhtenä vuonna Suomi sai uuden hallitsijan, yhtenä naiset saivat äänioikeuden ja yhtenä syntyi itsenäinen Suomi. Missä järjestyksessä ne tapahtuivat?',
  'Vuosien väli lasketaan pienemmästä suurempaan. Oppilas voi hypätä ensin seuraavaan täyteen kymmeneen.');
add('3:mayor-and-council', 'G3-415',
  '”Kuka päättää, saako lähipuisto uuden keinun? Ei opettaja eikä presidentti vaan kunta.”',
  'Leikitään kuntaa: rahaa on yhteen asiaan, joko pyöräparkkiin tai uuteen kiipeilytelineeseen. Kaksi oppilasta puhuu kummankin puolesta, luokka äänestää. Näin päätöksiä valmistellaan oikeastikin. Tutustukaa sen jälkeen arkkiin itse.',
  'Koskeeko asia koko paikkakuntaa vai yhden kodin väkeä? Koko paikkakunnan asiat kuuluvat useimmiten kunnalle.');
add('3:riksdag-government-king', 'G3-037',
  '”Eduskunta, hallitus ja presidentti: kolmella on eri työ, mutta kaikkia tarvitaan.”',
  'Jaa luokan etuosaan kolme tuolia ja kolme lappua. Sano tehtävä, esimerkiksi ”päättää valtion rahoista”. Kuka istuu oikealle tuolille? Kun kolme tehtävää on jaettu, tuolit tyhjenevät ja työ jatkuu paikoilla. Puolueista ei tarvitse puhua.',
  'Oppilas muistaa yhden sanan kustakin: eduskunta säätää, hallitus valmistelee, presidentti vahvistaa.');
add('3:ways-to-decide', 'G3-709',
  '”Äänestyksessä jokaisella on yksi ääni, eikä kenenkään tarvitse kertoa, mitä äänesti.”',
  'Äänestäkää silmät kiinni: kumpi peli viimeisillä minuuteilla, sana-arvoitus vai piirrosarvaus? Laske kädet ja kirjoita ne tukkimiehen viivoina. Onko voittajalla yli puolet äänistä? Miten sen laskee? Toteuttakaa tulos tunnin lopussa.',
  'Ensin lasketaan kaikki äänet yhteen. Puolet siitä on raja, jonka yli enemmistön pitää päästä.');
add('3:taxes-pay-together', 'G3-038',
  '”Kukaan ei jaksa ostaa omaa siltaa tai omaa kirjastoa. Siksi ne maksetaan yhdessä.”',
  'Kymmenen oppilasta antaa kynän yhteiseen kasaan. Kasa on kylän rahaa. Mitä sillä hankitaan: valot tielle, koulun katto vai jäätelökone? Kun kynät loppuvat, joudutaan valitsemaan. Palauttakaa kynät ja siirtykää arkille.',
  'Hyötyykö asiasta moni vai vain yksi? Laskuissa kirjoitetaan tulot ylös ja menot niiden alle.');
add('3:nonprofits-civic-groups', 'G3-898',
  '”Kun joukko ihmisiä innostuu samasta asiasta, he voivat perustaa yhdistyksen. Suomessa niitä on yli satatuhatta.”',
  'Mikä yhdistys tästä luokasta syntyisi? Kerätkää ehdotuksia: sammakoiden suojelijat, pulkkamäen ystävät. Valitkaa yksi ja keksikää sille nimi ja ensimmäinen teko. Miten päätetään, kuka johtaa sitä?',
  'Oppilas täydentää suullisesti virkkeen: ”Me haluamme, että…” Siitä tulee yhdistyksen tarkoitus.');
// --- kotiseutu ennen ja nyt
add('3:local-history-timeline', 'G3-416',
  '”Jokaisella paikkakunnalla on tarina. Joskus siellä rakennettiin koulu, joskus juna tuli ensimmäisen kerran.”',
  'Piirrä taululle pitkä viiva ja merkitse loppuun tämä vuosi. Minä vuonna te aloititte koulun? Se on jo historiaa! Merkitkää se janalle. Muut tapahtumat ja vuodet löytyvät arkilta.',
  'Vuosien erotus lasketaan niin, että suurempi luku kirjoitetaan ylös.');
add('3:what-our-place-remembers', 'G3-201',
  '”Patsaat, laatat ja kadunnimet ovat kuin muistilappuja menneiltä ihmisiltä.”',
  'Keksikää nimi luokan käytävälle niin, että se kertoo jotakin tästä päivästä. Mitä sadan vuoden päästä joku päättelisi siitä? Todelliset nimet ja laatat toimivat samalla tavalla, ja niitä tutkitaan nyt.',
  'Oppilas jakaa kadunnimen osiin. Mitä sana ennen katua, tietä tai kujaa tarkoittaa?');
add('3:then-and-now', 'G3-626',
  '”Sata vuotta sitten lapsi heräsi, söi ja meni kouluun niin kuin tekin. Silti lähes kaikki ympärillä oli toisin.”',
  'Esitä aamua sadan vuoden takaa: herää hämärään huoneeseen, pese kasvot kylmällä vedellä, pue paksut sukat ja solmi huivi. Oppilaat arvaavat liikkeet. Mikä niistä kuuluu yhä meidän aamuihimme?',
  'Tarvitseeko asia sähköä tai nettiä? Silloin se kuuluu melkein aina nykyaikaan.');
add('3:landmarks-nature-and-technique', 'G3-205',
  '”Linna keskellä virtaa, linnoitus saarilla ja kaupunki täynnä puutaloja. Kolme vanhaa paikkaa kertoo, miten Suomessa on eletty.”',
  'Kuka on käynyt jossakin linnassa tai lukenut sellaisesta? Miettikää, miksi linnan muurit olivat paksuja ja ikkunat pieniä. Piirtäkää ilmaan torni. Nimet Olavinlinna, Suomenlinna ja Vanha Rauma harjoitellaan lukemaan kuorossa.',
  'Oppilas etsii tekstistä tai taulukosta yhden paikan kerrallaan ja peittää muut paperilla.');
add('3:inventions', 'G3-736',
  '”Vanha esine on arvoitus: joku keksi sen, koska hänellä oli pulma ratkaistavana.”',
  'Näytä jokin luokan esine, esimerkiksi rei’itin, ja esitä, ettet tiedä, mikä se on. Oppilaat antavat vihjeitä sanomatta nimeä. Vaihda osia kerran. Vihjeistä syntyy juuri se kieli, jota arkilla tarvitaan.',
  'Onko esineessä kahva, terä vai kansi? Jokainen osa kertoo, mitä sillä on tehty.');
add('3:washboard-to-machine', 'G3-426',
  '”Ennen pesukonetta pyykkipäivä oli oikeasti koko päivä. Mitä kaikkea siihen kuului?”',
  'Pestään ilmapyykkiä! Yksi sanoo työn, kaikki tekevät sen: ripustetaan, hangataan, kannetaan vettä, väännetään kuivaksi, huuhdellaan. Kädet väsyvät jo minuutissa! Mitä ihmiset tekivät, kun kone vapautti heiltä päivän viikossa? Muutama arvaus riittää ennen arkkia.',
  'Mitä vaatteelle ei voi tehdä, jos se on vielä kuiva? Tällä tavalla järjestys aukeaa.');
// --- media ja raha
add('3:news-five-questions', 'G3-241',
  '”Hyvä uutinen vastaa nopeasti viiteen kysymykseen. Osaatteko arvata, mitkä ne ovat?”',
  'Kerro uutinen tästä luokasta ja jätä siitä jotakin pois: ”Tänään aamulla tapahtui jotakin iloista!” Mitä oppilaat haluavat tietää lisää? Kirjoita kysymyssanat taululle: mitä, missä, milloin, kuka, miksi.',
  'Yksi kysymyssana, yksi väri. Oppilas alleviivaa vastauksen tekstistä samalla värillä.');
add('3:check-sources', 'G3-468',
  '”Netissä kuka tahansa voi kirjoittaa mitä tahansa. Siksi lukija on tarkastaja.”',
  'Väitä, että pingviinit elävät Lapissa, ja sano nähneesi sen videolla. Uskooko luokka? Miten asian saisi selville? Oppilaat ehdottavat kahta tapaa. Kirjoita taululle kolme kysymystä: Kuka kertoo? Miksi? Sanooko joku muu samaa?',
  'Haluaako kirjoittaja myydä jotakin? Jos haluaa, tieto pitää tarkistaa muualta.');
add('3:budget', 'G3-894',
  '”Budjetti on suunnitelma rahalle. Siinä on kaksi puolta: mitä tulee ja mitä menee.”',
  'Suunnitelkaa kuvitellut luokan juhlat 30 eurolla. Mehu maksaa 8, keksit 7 ja ilmapallot 6 euroa. Riittääkö raha? Paljonko jää? Laskekaa taululla. Kenenkään omista rahoista ei puhuta.',
  'Oppilas kirjoittaa ensin tulot ylimmäksi riviksi ja vähentää menot yksi kerrallaan.');
module.exports = { loc: 'fi', points: P };
