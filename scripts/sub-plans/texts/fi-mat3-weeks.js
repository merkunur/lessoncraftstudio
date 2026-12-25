'use strict';
/**
 * Finnish sub lessons (sijaistunnit), matematiikka 3. luokka: the texts by worksheet type (2026-12-25). Every text is true of ALL pages of
 * its type (easier, basic, harder): no answer and no picture of one page. The substitute is spoken to as sinä, ” … ” is what is said to
 * the class. The types that 1. and 2. luokka also use have their text in fi-mat1-weeks.js and fi-mat2-weeks.js (one owner). Merged by apply-texts.js.
 */
const T = (say, first, stuck) => ({ say, first, stuck });
const P = {};
const add = (point, type, say, first, stuck) => { (P[point] = P[point] || { byType: {} }).byType[type] = T(say, first, stuck); };

// --- kertotaulut
add('3:times-tables', 'G3-368',
  '”Arkilla on neljän kertotaulu. Jos et muista vastausta, tuplaa kaksi kertaa: ensin kaksi kertaa luku, sitten vielä se kahteen kertaan.”',
  'Kirjoita taululle 6 · 4. ”Kaksi kertaa kuusi on kaksitoista. Tuplataan se: kaksikymmentäneljä.” Ottakaa samalla tavalla 7 · 4.',
  'Oppilas laskee neljän välein sormilla: neljä, kahdeksan, kaksitoista. Jokainen sormi on yksi nelonen.');
add('3:times-tables', 'G3-367',
  '”Tänään kerrataan kolmen kertotaulu. Laske ensin ne, jotka tulevat heti mieleen, ja palaa sitten muihin.”',
  'Laskekaa kolmen välein kolmeenkymmeneen niin, että puolet luokasta sanoo joka toisen luvun. Kysy sitten sekaisin: 4 · 3, 7 · 3, 9 · 3. Kysy lopuksi toisin päin: ”Montako kolmosta on kahdessakymmenessäneljässä?”',
  'Kymmenen kolmosta on kolmekymmentä. Yhdeksän kertaa kolme on yksi kolmonen vähemmän. Viisi kertaa kolme on hyvä paikka aloittaa keskeltä.');
add('3:times-tables', 'G3-405',
  '”Yhdeksän kertotaulussa on hyvä kikka: laske ensin kymmenellä ja ota yksi kerta pois.”',
  'Näytä taululla 6 · 9: 6 · 10 on 60, ja siitä otetaan pois kuusi, 54. Laskekaa vastauksen numerot yhteen: 5 + 4 on 9. Näin käy kaikille laskuille kahden ja kymmenen kerran välillä.',
  'Kikka sormilla: oppilas nostaa kaikki kymmenen sormea ja laskee sen sormen alas, joka kertoo, montako kertaa. Vasemmalle jäävät kymmenet, oikealle ykköset.');
add('3:times-tables', 'G3-407',
  '”Taulukossa on koko kertotaulu, mutta osa vastauksista puuttuu. Katso rivin alussa oleva luku ja sarakkeen ylin luku, ja kerro ne keskenään.”',
  'Etsikää yhdessä yksi tyhjä ruutu. Vie toinen sormi riviä pitkin, toinen saraketta pitkin, kunnes ne kohtaavat. Kerro, että sama tulo löytyy usein kahdesta paikasta: 3 · 7 ja 7 · 3. Aloittakaa riveistä 2, 5 ja 10, ne ovat tutuimmat.',
  'Oppilas etsii samalta riviltä valmiin luvun ja jatkaa siitä. Jos rivillä 6 on jo 24, seuraava ruutu on kuusi enemmän.');
add('3:times-tables', 'G3-491',
  '”Nyt toinen luku on täysi kymmen. Ajattele kymppejä: kolme kertaa seitsemän kymppiä on kaksikymmentäyksi kymppiä, siis kaksisataakymmenen.”',
  'Kirjoita taululle 3 · 7 ja sen alle 3 · 70. ”Mitä huomaat vastauksista?” Laskekaa toinen pari: 6 · 5 ja 6 · 50.',
  'Oppilas peittää nollan sormella, laskee tutun kertolaskun ja lisää sitten kymmenet: kaksikymmentäyksi kymppiä kirjoitetaan 210.');
add('3:commutative', 'G3-410',
  '”Vaikeaan kertolaskuun on kikka. Lue rivistä, mitä laskua käytetään apuna, ja täytä ruudut yksi kerrallaan.”',
  'Näytä taululla 9 · 6: ”Kymmenen kertaa kuusi on kuusikymmentä. Yksi kerta pois on viisikymmentäneljä.” Kysy luokalta, millä muulla kikalla he laskevat vaikeita laskuja.',
  'Oppilas kirjoittaa vain ensimmäisen ruudun ja kertoo ääneen, mistä luku tuli. Seuraava ruutu on usein lisäys tai vähennys siihen.');

// --- luvut ja pyöristäminen
add('2:round-to-ten', 'G2-346',
  '”Pyöristä jokainen luku lähimpään kymmeneen. Katso ykkösiä: 0–4 vie alaspäin, 5–9 ylöspäin.”',
  'Kirjoita taululle 47. ”Kumpi on lähempänä, neljäkymmentä vai viisikymmentä?” Ottakaa sitten kolminumeroinen luku, 263: vain kymmenet ja ykköset ratkaisevat. Jos kysytään viitosesta, sovitaan, että se pyöristetään ylös.',
  'Oppilas piirtää lyhyen viivan, kirjoittaa sen päihin edellisen ja seuraavan täyden kymmenen ja luvun niiden väliin. Kumpaan on lyhyempi matka?');
add('3:rounding', 'G3-388',
  '”Tänään pyöristetään lähimpään sataan. Nyt katsotaan kymmenien numeroa, ei ykkösiä.”',
  'Kirjoita taululle 472 ja ympyröi seitsemän. ”Seitsemän kymmentä, siis ylöspäin: viisisataa.” Ottakaa vielä 438. Moni katsoo kahdeksaa, mutta ratkaiseva numero on kolme.',
  'Oppilas alleviivaa kymmenien numeron ja miettii vain sen. Sadat hän joko pitää ennallaan tai kasvattaa yhdellä. Loppuun tulee aina kaksi nollaa.');
add('3:estimate-by-rounding', 'G3-389',
  '”Laskun tarkkaa vastausta ei tarvita. Pyöristä molemmat luvut lähimpään kymmeneen ja laske pyöristetyt luvut yhteen. Näin saat arvion.”',
  'Laskekaa yhdessä 28 + 41: ”Kolmekymmentä ja neljäkymmentä, noin seitsemänkymmentä.” Kerro, että merkki ≈ luetaan ”on noin”.',
  'Oppilas tekee yhden asian kerrallaan: kirjoittaa ensin kaikki pyöristetyt luvut ja vasta sitten laskee ne yhteen.');

// --- allekkain
add('3:column-regrouping', 'G3-359',
  '”Laske allekkain. Aloita ykkösistä. Jos summa on kymmenen tai enemmän, kirjoita ykköset alas ja muistinumero kymmenten ylle.”',
  'Laske taululla 48 + 35 niin, että luokka sanoo jokaisen vaiheen: kahdeksan ja viisi on kolmetoista, kolme alas, yksi muistiin, neljä ja kolme ja yksi on kahdeksan. Muistinumeroa ei tarvita ykkösistä joka laskussa. Silloin ruutu jää tyhjäksi. Jos kymmenistä tulee kymmenen tai enemmän, sata kirjoitetaan vastaukseen kymmenten eteen: laskekaa yhdessä 64 + 52 = 116.',
  'Oppilas peittää paperilla kaiken muun paitsi ykköset. Kun ne on laskettu, hän siirtää paperia yhden sarakkeen vasemmalle.');

// --- jakolasku
add('3:mult-div-relationship', 'G3-369',
  '”Katolla on kolme lukua, jotka kuuluvat yhteen. Niistä saa neljä laskua, kaksi kertolaskua ja kaksi jakolaskua. Täydennä ne.”',
  'Piirrä taululle katto ja kirjoita siihen 24, 4 ja 6. Pyydä neljää oppilasta sanomaan yhden laskun. ”Missä suurin luku on kertolaskussa? Entä jakolaskussa?”',
  'Oppilas kirjoittaa ensin kertolaskun, jonka osaa, ja lukee sen takaperin: neljä kertaa kuusi on kaksikymmentäneljä, siis kaksikymmentäneljä jaettuna kuudella on neljä.');
add('3:division-remainder', 'G3-380',
  '”Jaa kuvat laatikoihin tasan: yksi kerrallaan jokaiseen, niin kauan kuin riittää kaikille. Kirjoita, montako yhteen laatikkoon tuli ja montako jäi yli.”',
  'Jaa yksitoista kynää kolmelle oppilaalle luokan edessä. ”Jokainen saa kolme, kaksi jää yli. Miksi niitä ei voi enää jakaa?” Kirjoita taululle 11 : 3 = 3, jää 2.',
  'Oppilas vetää kuvan yli ja piirtää laatikkoon pisteen. Kun kuvia on vähemmän kuin laatikoita, jakaminen loppuu.');

// --- sanalliset tehtävät
add('3:muldiv-word-problems', 'G3-372',
  '”Jokaisessa tarinassa jaetaan tasan. Mieti, mitä jaetaan ja kuinka moneen osaan. Kirjoita lasku ja vastaus.”',
  'Kerro oma tarina: ”Kaksitoista korttia jaetaan tasan neljälle.” Yksi oppilas jakaa kortit neljälle luokan edessä. Kirjoittakaa lasku 12 : 4 = 3 ja sanokaa vastaus kokonaisena lauseena.',
  'Oppilas piirtää pisteen kerrallaan jokaiseen laatikkoon ja vetää samalla yhden kuvan yli, kunnes kuvat loppuvat.');
add('3:muldiv-word-problems', 'G3-374',
  '”Molemmat tarinat ratkaistaan jakolaskulla, mutta niissä kysytään eri asiaa. Toisessa kysytään, montako yksi saa. Toisessa kysytään, montako ryhmää tai riviä tulee.”',
  'Pyydä kaksitoista oppilasta seisomaan. Jaa heidät ensin tasan kolmeen joukkueeseen, sitten kolmen hengen ryhmiin. Lasku on sama, 12 : 3 = 4. Mitä neljä tarkoittaa kummallakin kerralla?',
  'Oppilas alleviivaa kysymyksen ja sanoo omin sanoin, mitä vastaus on: esineitä vai ryhmiä. Sitten hän piirtää.');
add('3:muldiv-word-problems', 'G3-375',
  '”Yksi tarina on kertolasku ja yksi jakolasku. Lue ensin molemmat ja päätä, kumpi on kumpi. Laske vasta sitten.”',
  'Sano kaksi lausetta: ”Viidessä ryhmässä on kussakin neljä lasta” ja ”Kaksikymmentä lasta jaetaan neljän hengen ryhmiin”. Sopikaa merkit: yksi nyrkki on kertomerkki, kaksi nyrkkiä päällekkäin jakomerkki. Luokka näyttää, kumpi lasku tarinassa on. Mistä sen kuuli?',
  'Kysy, tietääkö oppilas jo kaikkien määrän. Jos tietää, hän jakaa. Jos ei tiedä, hän kertoo.');
add('3:muldiv-word-problems', 'G3-376',
  '”Tarinoita on kolme, ja jokaisessa kysytään eri asiaa. Mieti ennen laskemista: tuleeko tästä kertolasku vai jakolasku?”',
  'Lue ensimmäinen tarina ääneen ja pyydä luokkaa kertomaan se omin sanoin ilman lukuja. ”Mitä tapahtuu? Mitä halutaan tietää?” Vasta sen jälkeen luvut otetaan mukaan.',
  'Oppilas piirtää ryhmät ympyröinä ja merkitsee sisälle sen, mitä tietää. Kysymysmerkki tulee siihen kohtaan, jota kysytään.');
add('3:two-step-word-problems', 'G3-485',
  '”Näissä tehtävissä tapahtuu kaksi asiaa peräkkäin. Laske ensin ensimmäinen, ja käytä sen vastausta toisessa laskussa.”',
  'Kerro tarina: ”Hyllyssä on 200 kirjaa. 50 lainataan, ja sitten 30 palautetaan.” Kirjoittakaa molemmat laskut taululle ja piirtäkää nuoli ensimmäisestä vastauksesta toisen laskun alkuun.',
  'Oppilas peittää tarinan lopun ja laskee vain ensimmäisen tapahtuman. Pisteruudukkoon mahtuu lasku allekkain.');
add('3:two-step-word-problems', 'G3-486',
  '”Kaksi laskua peräkkäin. Nyt toinen niistä on kertolasku tai jakolasku. Mieti jokaisessa kohdassa, mitä tarinassa tapahtuu ensin.”',
  'Kerro tarina: ”Neljässä rasiassa on kussakin kuusi värikynää. Viisi kynää katoaa.” Mitä lasketaan ensin? Kirjoittakaa 4 · 6 = 24 ja 24 − 5 = 19.',
  'Oppilas kertoo ensin, mitä ensimmäisen laskun vastaus tarkoittaa: se on jokin määrä esineitä, ei vielä tehtävän vastaus.');

// --- diagrammi, aika ja lämpötila
add('3:scaled-graphs', 'G3-332',
  '”Katso ensin diagrammin reunaa: luvut kasvavat viidellä. Etsi pylvään yläreuna ja lue sen kohdalta luku.”',
  'Laskekaa yhdessä viiden välein viiteenkymmeneen. Vie sitten viivain yhden pylvään päältä vaakasuoraan asteikolle. ”Mihin lukuun viiva osuu?”',
  'Oppilas laittaa viivaimen pylvään yläreunaan ja seuraa sitä vasemmalle lukuihin asti. Viivoja ei lasketa yksi kerrallaan, vaan viisi kerrallaan.');
add('3:add-subtract-time', 'G3-356',
  '”Lue ensin kello. Lisää tai vähennä sitten aika, joka on kellon vieressä. Kirjoita uusi aika numeroin.”',
  'Kirjoita taululle klo 14.00 ja kysy, mitä kello on kahden ja puolen tunnin päästä. Mene ensin tunnit, sitten minuutit: 16.00, 16.30. Miinusmerkki tarkoittaa, että kello siirtyy taaksepäin.',
  'Oppilas liikuttaa sormea kellotaululla: kokonainen kierros on tunti, puoli kierrosta kolmekymmentä minuuttia. Tuntien vaihtuminen on helppo unohtaa, joten kysy siitä.');
add('3:time-to-minute', 'G3-354',
  '”Lue kello minuutin tarkkuudella. Katso ensin lyhyttä viisaria: minkä tunnin se on ohittanut? Laske sitten minuutit pitkästä viisarista. Ympyröi oikea aika.”',
  'Piirrä taululle kello, jossa pitkä viisari on kaksi viivaa neljän jälkeen. Laskekaa viiden välein: viisi, kymmenen, viisitoista, kaksikymmentä, ja sitten yksitellen 21, 22.',
  'Oppilas laskee viiden välein suurten numeroiden kohdalla ja jatkaa pienistä viivoista yhden kerrallaan. Tunti on se luku, jonka lyhyt viisari on jo ohittanut.');
add('3:thermometer', 'G3-345',
  '”Lue, montako astetta jokainen lämpömittari näyttää. Katso, mihin punainen loppuu.”',
  'Kysy, montako astetta ulkona on nyt ja mitä silloin puetaan. Lukekaa sitten mittarin asteikko alhaalta ylös viiden välein.',
  'Oppilas laittaa viivaimen punaisen pään kohdalle. Hän seuraa viivainta vasemmalle ja lukee luvun viivan vierestä.');

// --- murtoluvut
add('3:fraction-unit-build', 'G3-315',
  '”Kirjoita, mikä osa kuviosta on väritetty. Alas tulee, montako osaa kuviossa on kaikkiaan. Ylös tulee, montako niistä on väritetty.”',
  'Piirrä taululle suorakulmio, jossa on viisi yhtä suurta osaa, ja väritä kaksi. Laskekaa ensin kaikki osat, sitten väritetyt: kaksi viidesosaa.',
  'Oppilas laskee kaikki osat sormella koskettaen ja kirjoittaa luvun heti viivan alle. Vasta sitten hän laskee väritetyt.');
add('3:compare-fractions', 'G3-319',
  '”Palkit ovat yhtä pitkiä. Katso, kummassa väritetty osa on pidempi, ja ympyröi suurempi murtoluku.”',
  'Taita yksi paperiarkki kahteen ja toinen kahdeksaan yhtä suureen osaan. ”Kummassa yksi osa on isompi?” Mitä useampaan osaan jaetaan, sitä pienempi yksi osa on. Katsokaa sitten ensimmäinen pari yhdessä.',
  'Oppilas laittaa kynän pystyyn ensimmäisen palkin väritetyn osan päähän ja vertaa sitä kohtaa toiseen palkkiin.');
add('3:fraction-of-set', 'G3-320',
  '”Murtoluku kertoo, mikä osa kuvista otetaan. Jaa kuvat ensin yhtä suuriin ryhmiin, ympyröi yksi ryhmä ja kirjoita, montako siinä on.”',
  'Pyydä kymmenen oppilasta eteen. ”Mikä on viidesosa heistä?” Viisi yhtä suurta ryhmää, kussakin kaksi: viidesosa kymmenestä on kaksi.',
  'Murtoluvun alempi luku kertoo ryhmien määrän. Oppilas merkitsee kuvat vuorotellen numeroilla yksi, kaksi, kolme ja niin edelleen ja laskee sitten yhden ryhmän.');

// --- geometria
add('3:perimeter', 'G3-337',
  '”Kulje suorakulmion ympäri reunaa pitkin ja laske matka yhteen. Se on suorakulmion piiri.”',
  'Kävele itse luokan reunaa pitkin ja laske askeleet ääneen, kunnes olet lähtöpaikassa. Piirrä taululle suorakulmio, jossa on kuusi ruutua yhdessä rivissä ja kaksi riviä, ja laskekaa ruutujen sivut: 6 + 2 + 6 + 2 = 16. Vastakkaiset sivut ovat yhtä pitkät.',
  'Oppilas merkitsee aloituskulmaan pisteen ja vetää kynällä jokaisen laskemansa sivun yli. Hän kirjoittaa joka sivun pituuden näkyviin ennen yhteenlaskua.');
add('3:area-model', 'G3-313',
  '”Laske, montako pientä ruutua suorakulmiossa on. Kertolasku auttaa: montako riviä, montako ruutua yhdessä rivissä.”',
  'Piirrä taululle neljä riviä, joissa on kuusi ruutua. ”Pitääkö laskea jokainen?” Luokka laskee rivi kerrallaan, kuusi, kaksitoista, kahdeksantoista, kaksikymmentäneljä, ja sanoo laskun 4 · 6.',
  'Oppilas kirjoittaa ensimmäisen rivin loppuun ruutujen määrän ja laskee sitten rivi riviltä lisää: viisi, kymmenen, viisitoista.');
add('3:symmetry', 'G3-342',
  '”Symmetria-akseli on viiva, jonka kohdalta kuvion voi taittaa niin, että puolet peittyvät täsmälleen. Montako sellaista kuviolla on?”',
  'Taita paperiarkki pystysuunnassa ja vaakasuunnassa: kaksi akselia. Taita sitten kulmasta kulmaan. Puolet eivät peity, joten lävistäjä ei ole suorakulmion akseli.',
  'Oppilas laittaa viivaimen kuvion päälle ja kääntää sitä: pystyyn, vaakaan, vinoon. Joka asennossa hän miettii, osuisivatko reunat päällekkäin.');

// --- säännöt ja koneet
add('3:arithmetic-patterns', 'G3-327',
  '”Jokaisella rivillä luvut pienenevät aina yhtä paljon. Etsi kaksi lukua vierekkäin ja laske, paljonko niiden ero on. Täytä sitten tyhjät ruudut.”',
  'Kirjoita taululle 60, 52, _, 36. ”Kuudestakymmenestä viiteenkymmeneenkahteen on kahdeksan. Mikä tulee seuraavaksi?” Tarkistakaa, että 36 sopii jatkoksi.',
  'Jos vierekkäin ei ole kahta lukua, oppilas laskee aukon hypyt: montako hyppyä, paljonko kaikkiaan, paljonko yksi hyppy on.');
add('3:input-output', 'G3-328',
  '”Koneen sääntö lukee ylhäällä. Kone tekee saman jokaiselle luvulle. Täytä ruudut. Joskus puuttuu se luku, joka meni koneeseen.”',
  'Ole itse kone, joka lisää viisi. Oppilaat sanovat lukuja, sinä vastaat. Sano sitten: ”Koneesta tuli kaksikymmentä. Mitä sinne meni?” Taaksepäin lasketaan vastakkaisella laskulla.',
  'Oppilas piirtää nuolen toiseen suuntaan ja kirjoittaa sen päälle vastakkaisen laskun: lisäämisestä tulee vähentäminen, kertomisesta jakaminen.');

// --- päättely
add('3:latin-square-sudoku', 'G3-348',
  '”Joka rivillä, joka sarakkeessa ja joka laatikossa pitää olla kaikki kuusi kuvaa, kukin kerran. Päättele, mitä tyhjistä ruuduista puuttuu. Älä arvaa.”',
  'Etsikää yhdessä rivi tai sarake, jossa on vähiten tyhjiä. ”Mitkä kuvat ovat jo täällä? Mitkä puuttuvat?” Kuvat saa korvata kirjaimilla, niin piirtämiseen ei mene aikaa.',
  'Oppilas tarkistaa yhden ruudun kolmesta suunnasta: rivi, sarake, laatikko. Jos kaksi kuvaa sopii vielä, hän siirtyy toiseen ruutuun.');
add('3:two-attribute-sort', 'G3-353',
  '”Kuvien alla on numerot. Kirjoita jokainen numero oikeaan paikkaan. Keskelle tulevat ne, jotka sopivat molempiin ympyröihin, ja ympyröiden ulkopuolelle ne, jotka eivät sovi kumpaankaan.”',
  'Lue ympyröiden nimet ääneen. Oikeanpuoleisessa ovat isot kuvat, siis kuvat, jotka on piirretty isoina. Käykää kaksi ensimmäistä kuvaa läpi yhdessä: ”Sopiiko se vasempaan? Onko kuva iso?”',
  'Oppilas vastaa kahteen kysymykseen kyllä tai ei ja vetää numeron yli, kun se on paikallaan. Kaksi kyllää vie keskelle, kaksi eitä ulkopuolelle.');
// --- lopputehtäviä 3. luokan tasolla (korjauskierros)
add('3:chance-more-likely', 'G3-484',
  '”Kuvittele, että panet käden pussiin etkä katso. Kummasta pussista saat vasemmalla näkyvän palan todennäköisemmin? Rastita sen pussin ruutu.”',
  'Piirrä taululle kaksi pussia. Toisessa on yksi risti ja neljä viivaa, toisessa neljä ristiä ja yksi viiva. ”Haluan ristin. Kumpaan pussiin panisit käden? Miksi?”',
  'Oppilas laskee pussista kaksi asiaa: montako haettua palaa siinä on ja montako muuta. Mitä enemmän haettuja ja mitä vähemmän muita, sitä todennäköisemmin käteen osuu haettu pala.');
add('3:parity-of-sums', 'G3-386',
  '”Nyt ei lasketa ollenkaan. Katso kummankin luvun viimeistä numeroa ja päättele, onko summa parillinen vai pariton.”',
  'Kirjoita taululle 25 + 38. ”Viisi on pariton, kahdeksan parillinen. Parittomasta jää yksi ilman paria, joten summa on pariton.” Vaihda sitten 38:n tilalle 37: nyt kaksi yksinäistä saa toisistaan parin.',
  'Oppilas piirtää molempien lukujen viimeiset numerot pisteinä, aina kaksi vierekkäin. Jos yksi piste jää ilman paria, summa on pariton.');
add('3:right-angles', 'G3-341',
  '”Suora kulma on samanlainen kuin vihon kulma. Osa arkin kulmista on kallellaan, joten käännä paperia, kun katsot niitä. Ympyröi jokainen suora kulma.”',
  'Pyydä jokaista viemään vihon kulma pulpetin kulmaan ja sitten auki olevien saksien väliin. ”Milloin vihon kulma sopii tarkasti? Silloin kulma on suora.”',
  'Paperin kulma viedään kuvan kulman päälle niin, että kärjet osuvat yhteen. Jos toinen viiva jää paperin alle tai erkanee sen reunasta, kulma ei ole suora.');
add('3:kilometres-and-metres', 'G3-639',
  '”Arkilla on matkoja metreinä ja kilometreinä. Muista yksi asia: kilometri on tuhat metriä.”',
  'Kirjoita taululle 1 km = 1 000 m ja sen alle 5 km 30 m. ”Viisi kilometriä on viisituhatta metriä. Kun siihen lisätään kolmekymmentä, tulee 5 030 metriä.” Kysy, miksi satojen paikalla on nolla.',
  'Oppilas sanoo kilometrit ensin tuhansina: yksi kilometri on tuhat, kaksi kilometriä kaksituhatta. Metrit otetaan mukaan vasta sitten.');

module.exports = { loc: 'fi', points: P };
