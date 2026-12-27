'use strict';
/** Opettajan muistiinpanot, matematiikka esiopetuksessa, jaksot 5–8 (Daily Teaching System, 2026-12-27). Suoraan suomeksi. */
module.exports = {
  loc: 'fi',
  points: {
    // ---------- 5. Säännönmukaiset jonot ja nuolireitit ----------
    'K:patterns': {
      title: 'Mikä tulee seuraavaksi?',
      objective: 'Lapsi huomaa, mikä osa jonossa toistuu, sanoo sen ääneen ja kertoo, mitä tulee seuraavaksi.',
      routine: 'Keho aloittaa: taputus, tömistys, taputus, tömistys. Kuka jatkaa, kun lopetat kesken? Seisokaa sitten jonossa niin, että joka toinen on kyykyssä, ja seuraava tulija päättelee oman asentonsa. Kun kahden toistuva jono sujuu, lisää kolmas liike. Arkkeja on kaksi, ensimmäisessä toistuu kaksi kuvaa ja toisessa kolme. Jono luetaan aina ääneen ennen vastausta.',
      note: {
        mistake: 'Lapsi valitsee saman kuvan kuin jonon viimeinen, tai uuden kuvan, joka ei ole jonossa lainkaan.',
        words: '”Lue jono minulle kuin runo.” Rytmi kertoo loput. Kysy vielä: ”Mikä pätkä alkaa aina uudelleen?”',
        watch: 'Kun suu lukee ja sormi kulkee, moni kuulee vastauksen ennen kuin näkee sen. Otsikko ABC-jonot tarkoittaa kolmen kuvan toistoa, ei kirjaimia. Anna yhden pienryhmän keksiä huomisen aamupiirin rytmi.',
      },
    },
    'K:patterns#mika-jonosta-puuttuu': {
      title: 'Mikä jonosta puuttuu?',
      objective: 'Lapsi löytää jonosta puuttuvan osan katsomalla, mitä sen kummallakin puolella on, ja jatkaa jonoa, jossa kuva toistuu kahdesti peräkkäin.',
      routine: 'Pujottakaa pitkä nauha: kaksi punaista helmeä, kaksi keltaista, taas kaksi punaista. Rosvo tulee ja pudottaa yhden, kun silmät ovat kiinni. Mikä vietiin? Jokainen pari rakentaa pöydälle oman nauhan tai palikkajonon ja saa olla kerran rosvo. Arkit seuraavat: toisessa jatketaan jonon loppua, toisessa paikataan aukko keskeltä.',
      note: {
        mistake: 'Aukon kohdalla katsotaan vain vasemmalle ja toistetaan naapuri. Kaksi samanlaista peräkkäin tulkitaan virheeksi.',
        words: '”Mitä on ennen aukkoa? Mitä sen jälkeen? Lue koko jono ja hyräile aukon kohdalla.”',
        watch: 'Helmet pysyvät pöydällä eikä suussa. Pienille sormille isot puuhelmet tai pesupihdit narulla ovat mukavampia. Jos lapsi täydentää jonon toisin kuin arkki, pyydä häntä lukemaan sääntönsä: joskus se toimii.',
      },
    },
    'K:patterns#jonot-koon-ja-suunnan-mukaan': {
      title: 'Jonot koon ja suunnan mukaan',
      objective: 'Lapsi huomaa jonon, jossa kuva pysyy samana ja vain koko tai asento vaihtuu, ja jatkaa sitä.',
      routine: 'Karhun askel on iso, hiiren pieni. Kulkekaa huoneen poikki: iso, pieni, iso, pieni. Paluumatkalla kädet ovat vuorotellen ylhäällä ja alhaalla. Mikä muuttui, mikä pysyi? Pöydällä asetellaan lusikoita: varsi ylös, varsi alas. Arkeissa sama eläin toistuu joka paikassa, joten etsitään kokoa tai asentoa. Lue ääneen karhun ja hiiren äänellä.',
      note: {
        mistake: '”Kaikki ovat samoja, ei tässä ole jonoa.” Lapsi katsoo eläimen nimeä eikä huomaa kokoa. Ylösalaisin käännetty kuva luullaan painovirheeksi.',
        words: '”Eläin on sama. Mikä siinä sitten vaihtuu?” Anna äänen kasvaa ja kutistua, kun sormi kulkee.',
        watch: 'Suunnan jonossa vaihtoehdot ovat vaikeita erottaa pieninä. Kääntäkää yksi lelu oikeasti ylösalaisin arkin viereen. Karhun askelilla leikitään vain siellä, missä kompastuttavaa ei ole lattialla.',
      },
    },
    'K:patterns#kasvavat-jonot-ja-muotojonot': {
      title: 'Kasvavat jonot ja muotojonot',
      objective: 'Lapsi huomaa, että jono voi myös kasvaa yhdellä joka askeleella, ja erottaa kasvavan jonon toistuvasta.',
      routine: 'Rakentakaa portaat palikoista: yksi, kaksi, kolme. Anna nallen kävellä ylös. Montako palikkaa seuraava porras tarvitsee? Purkakaa ja tehkää alaspäin. Viereen tulee tuttu toistuva jono muotopaloista. Lapset vertaavat: kumpi kasvaa, kumpi kulkee samaa rataa? Kumpaakin varten on oma arkki, joten niiden välissä pidetään tauko.',
      note: {
        mistake: 'Kasvavan jonon jatkoksi valitaan ryhmä, joka on selvästi suurin, tai palataan yhteen kuin toistuvassa jonossa.',
        words: '”Yksi, sitten kaksi, sitten kolme. Montako tuli joka kerta lisää?” Portaiden luona: ”Yhtä korkeampi, ei kahta.”',
        watch: 'Toistuva ja kasvava jono samassa tuokiossa sekoittavat osan lapsista: silloin portaat riittävät. Muotojonossa on vieras muoto, vino neljäkäs. Nimeä se kerran, sen jälkeen ”vino” kelpaa.',
      },
    },
    'P:nature-pattern-mat': {
      title: 'Käpy, lehti, käpy, lehti: oma jono',
      objective: 'Lapsi keksii itse säännön, tekee sen mukaan jonon luonnon aarteista ja kertoo säännön kaverille.',
      routine: 'Syksyn aarteet tuodaan esiin tai lähdetään hakemaan käpyjä, keppejä ja kiviä. Yksi lapsi asettaa pahvinpalalle jononsa alun, kaveri lukee sen ja jatkaa kaksi askelta. Sääntö kuiskataan korvaan tarkistukseksi. Kiertäkää katsomassa kaikkien jonot kuin näyttelyssä. Arkilla on kolme valmista jonoa ja tyhjä rivi omalle.',
      note: {
        mistake: 'Kaunis rivi syntyy, mutta mikään ei toistu. Toinen aloittaa säännöllä ja vaihtaa sen, kun kävyt loppuvat.',
        words: '”Mikä on sinun sääntösi? Mistä kohdasta se alkaa alusta?” Jos sääntöä ei ole: ”Tämä on koriste. Teetkö tästä nyt jonon?”',
        watch: 'Tammi kasvaa Etelä-Suomessa. Arkin tammenterhon paikalle käy yhtä hyvin pihlajanmarja, kivi tai kuusen käpy. Kerätkää tavarat jo lokakuussa: joulukuussa maa on monin paikoin lumen alla. Kerätään maasta, ei oksasta. Pieni kylmä kivi unohtuu taskuun, joten taskut tyhjennetään lopuksi yhdessä.',
      },
    },
    'K:arrow-code-paths': {
      title: 'Nuolireitti: anna ohje ja testaa se',
      objective: 'Lapsi antaa nuolilla askel kerrallaan ohjeen, kokeilee sitä ja korjaa kohdan, joka vei harhaan.',
      routine: 'Lattialle ruudukko teipistä, neljä kertaa neljä ruutua, ja yhteen nurkkaan aarre. Yksi lapsi on robotti: se liikkuu vain, kun joku nostaa nuolikortin. Yksi nuoli, yksi ruutu. Meni pieleen? Loistavaa, nyt etsitään, mikä kortti vaihdetaan. Kun kolme robottia on löytänyt aarteen, sama tehdään sormella arkin pienessä ruudukossa.',
      note: {
        mistake: 'Nuoli luetaan robotin nenän mukaan eikä huoneen mukaan. Lähtöruutu lasketaan ensimmäiseksi askeleeksi.',
        words: '”Robotti ei arvaa, se tekee vain sen, mitä nuoli sanoo.” Virheen jälkeen: ”Mihin asti ohje oli oikein?”',
        watch: 'Sovi, että robotti katsoo koko ajan samaan suuntaan ja astuu sivuttain. Perusarkissa puuttuu yksi nuoli, ja haastavammassa piirretään koko ohje kivien ohi. Oikeita reittejä on silloin monta.',
      },
    },
    // ---------- 6. Numerot ja lukujono ----------
    'K:numbers-around-us': {
      title: 'Missä numeroita on?',
      objective: 'Lapsi löytää numeroita ympäristöstä ja kertoo, mitä numero siinä kertoo: hinnan, koon, päivän tai linjan.',
      routine: 'Numerojahti sisällä: puhelimen näppäimet, kello, mittanauha, kirjan sivut, kengänpohja. Jokainen löytäjä jää seisomaan löytönsä viereen, ja muut kiertävät kysymässä, mitä numero kertoo. Kerätkää pöydälle tyhjiä pakkauksia ja mainoksia, joista kukin leikkaa yhden numeron ryhmän julisteeseen. Arkin kysymykset luet sinä, kuvat vastaavat.',
      note: {
        mistake: 'Kaikki numerot kertovat lapselle, montako jotakin on: ”Seiskabussissa on seitsemän ihmistä.”',
        words: '”Mitä menisi vikaan, jos tästä puuttuisi numero?” Se avaa enemmän kuin kysymys, mikä numero tämä on.',
        watch: 'Kengän koko ja paino eivät ole vertailtavia asioita. Lapsen omaa osoitetta tai puhelinnumeroa ei kirjoiteta julisteeseen. Haastavammalla arkilla on 112: kerro samalla, että siihen soitetaan vain hädässä.',
      },
    },
    'K:numeral-formation': {
      title: 'Numerot 0–4: kirjoitussuunta',
      objective: 'Lapsi piirtää numerot 0–4 ylhäältä alkaen oikeaan suuntaan ja liittää jokaiseen lukumäärän.',
      routine: 'Isosti ensin: sivellin ja vesi liitutauluun, sormi hiekkalaatikkoon tai huurteiseen ikkunaan. Piirrä numero ilmaan selkä lapsiin päin ja kertokaa sen tarina: kolmonen kiertää kaksi mäkeä alas. Jokainen valitsee yhden numeron ja muovailee sen. Paperille siirrytään yhden numeron verran päivässä, viisi minuuttia riittää. Oranssi piste näyttää, mistä kynä lähtee.',
      note: {
        mistake: 'Kakkonen ja kolmonen katsovat väärään suuntaan, nolla kierretään myötäpäivään. Numero syntyy alhaalta ylös.',
        words: '”Aloita pisteestä, siitä portti aukeaa.” Kirjoita kerran lapsen käden viereen, älä hänen kätensä päältä.',
        watch: 'Peilikuvat kuuluvat tähän ikään, eikä niitä korjata punaisella. Kynää jaksetaan pitää lyhyen aikaa. Laske ja jäljennä -arkeista tähän tuokioon sopii helpompi: siinä ovat luvut 1–5 ja kuvat, joista näkee määrän. Perusarkissa ovat luvut 6–10: säästä se seuraavaan tuokioon. Valitse yksi arkki päivää kohti.',
      },
    },
    'K:numeral-formation#numerot-5-9-kirjoitussuunta': {
      title: 'Numerot 5–9: kirjoitussuunta',
      objective: 'Lapsi piirtää numerot 5–9 oikeaan suuntaan ja erottaa toisistaan numerot 6 ja 9.',
      routine: 'Selkäkirjoitus: pari piirtää sormella kaverin selkään numeron, kaveri näyttää sen sormilla. Lupa kysytään ensin, ja kämmen on toinen vaihtoehto. Rakentakaa sitten kuutonen ja yhdeksikkö narusta lattialle ja kävelkää ne. Mitä tapahtuu, kun kävelet vastakkaiselta puolelta? Arkeilta valitaan kaksi riviä, joita juuri tämä lapsi tarvitsee.',
      note: {
        mistake: 'Kahdeksikko kootaan kahdesta ympyrästä. Seiskan poikkiviiva unohtuu, ja viitosen katto piirretään ensimmäisenä.',
        words: '”Kuutonen kiertyy alas syliin, yhdeksikkö nousee pallosta ja laskee jalan.” Kahdeksasta: ”Kuin luisteluradan silmukka.”',
        watch: 'Kaksi hyvää viitosta on parempi kuin kaksi riviä väsyneitä. Pyydä lasta ympyröimään se, josta hän itse pitää. Kahdeksikko on numeroista mutkikkain, siksi sillä on oma arkkinsa: helpommassa on suuret mallit, haastavammassa kirjoitetaan jo ilman viivoja.',
      },
    },
    'K:count-forward-missing#lukujono-1-10-mika-puuttuu': {
      title: 'Lukujono 1–10: mikä puuttuu?',
      objective: 'Lapsi luettelee luvut ykkösestä kymmeneen, jatkaa mistä tahansa luvusta ja löytää puuttuvan luvun.',
      routine: 'Kymmenen lasta, kymmenen lukukorttia, yksi pyykkinaru. Ripustakaa ne järjestykseen hiljaa, pelkästään elehtien. Tuuli tulee yöllä ja kääntää kaksi korttia nurin: mitkä? Luettelette luvut kovalla ja hiljaisella äänellä vuorotellen, jolloin tyhjä kohta kuuluu. Pienryhmässä tehdään sitten yksi rivi yhdessä ja muut omassa tahdissa.',
      note: {
        mistake: 'Joka kohdassa palataan ykköseen, ennen kuin seuraava luku löytyy. Seitsemän ja kahdeksan jälkeen tulee kymmenen, koska yhdeksän unohtuu.',
        words: '”Aloita tästä luvusta: neljä, viisi, …” Anna lapsen jatkaa itse. ”Kuiskaa sinä, minä sanon joka toisen.”',
        watch: 'Kirjoittaminen on tässä sivuasia. Lukulaput, jotka liimataan aukkoihin, kertovat yhtä paljon. Pyykkinaru jää seinälle koko jaksoksi, ja joka aamu joku saa olla tuuli.',
      },
    },
    'K:dot-to-dot-sequence': {
      title: 'Yhdistä pisteet lukujonon mukaan',
      objective: 'Lapsi etsii luvut järjestyksessä ja kulkee pisteestä seuraavaan ykkösestä kymmeneen.',
      routine: 'Salin tai pihan lattialle kymmenen numeroitua lappua sikin sokin. Köyden pää käteen, ja kuljettaja vie köyden luvusta lukuun, muut laskevat mukana. Mikä kuva syntyi? Käykää se läpi vielä takaperin köyttä kerien. Pöydässä ennen kynää sormi kulkee pisteet kerran, ja lapsi arvaa, mikä sieltä tulee.',
      note: {
        mistake: 'Kynä hyppää lähimpään pisteeseen eikä seuraavaan lukuun. Viiva jää kaareksi pisteen viereen.',
        words: '”Mikä luku tulee seuraavaksi? Etsi se silmillä, vasta sitten kynä lähtee.” Lukujono arkin alla auttaa.',
        watch: 'Tämä on lyhyt tuokio, ja loput minuutit menevät värittämiseen ja nimen antamiseen. Kun kymmentä ei vielä tunnisteta lukuna, kaveri voi sanoa luvut ja piirtäjä etsiä. Köyteen ei kietouduta.',
      },
    },
    'K:before-after-back': {
      title: 'Edellinen ja seuraava luku',
      objective: 'Lapsi kertoo, mikä luku on juuri ennen annettua lukua, mikä juuri sen jälkeen ja mikä kahden luvun välissä.',
      routine: 'Naapurit-leikki. Kymmenen tuolia rivissä on katu, ja selkänojissa ovat talojen numerot. Postinkantaja koputtaa ja kysyy: ”Kuka asuu juuri ennen sinua? Kuka heti jälkeesi?” Naapurit nousevat ja vilkuttavat. Sulkekaa sitten silmät ja arvatkaa ilman tuoleja. Arkilla luvut pysyvät kymmenessä, ja kahdesta arkista riittää toinen.',
      note: {
        mistake: 'Edellinen ja seuraava vaihtavat paikkaa. Edelliseen päästään vain luettelemalla kaikki ykkösestä alkaen.',
        words: '”Seuraava asuu kadun loppuun päin, edellinen alkuun päin.” Jos juuttuu: ”Kävele kaksi taloa taaksepäin ja lähde siitä.”',
        watch: 'Samoista tehtävistä on verkossa myös versioita, joissa on lukuja 11–20. Säästä ne kevääseen. Edellinen ja seuraava -arkissa kysytään, mikä on ennen ykköstä: anna ryhmän keksiä nolla itse.',
      },
    },
    'K:before-after-back#lahtolaskenta-kymmenesta': {
      title: 'Lähtölaskenta kymmenestä',
      objective: 'Lapsi luettelee luvut kymmenestä ykköseen ja kertoo, mikä luku tulee takaperin laskettaessa seuraavaksi.',
      routine: 'Raketit kyykkyyn! Joka luvulla vajotaan vähän, ykkösen jälkeen lähdetään lentoon. Kolme kierrosta, ja joka kierroksella yksi luku jätetään sanomatta: raketti ei lähde, ennen kuin joku keksii sen. Käyttäkää samaa laskentaa siivoamiseen ja jonon hiljentämiseen. Arkeilla täydennetään jonoa ja yhdistetään pisteet takaperin, toinen riittää.',
      note: {
        mistake: 'Kahdeksan jälkeen käännytään ylöspäin: ”kymmenen, yhdeksän, kahdeksan, yhdeksän”. Viiden kohdalla vauhti hyytyy.',
        words: '”Kävele lukusuoraa taaksepäin. Mikä luku on seuraavana selkäsi takana?” Sanokaa vaikea kohta kolmesti: kahdeksan, seitsemän, kuusi.',
        watch: 'Takaperin osataan yleensä puoli vuotta myöhemmin kuin eteenpäin. Pidä lukujono seinällä näkyvissä. Yhdistä pisteet -arkilla aloitetaan kympistä, ja oranssi piste on siksi kympin kohdalla, ei ykkösen.',
      },
    },
    'K:ordinal-position': {
      title: 'Ensimmäinen, toinen, kolmas',
      objective: 'Lapsi kertoo, monentena joku on jonossa, ja löytää jonosta pyydetyn paikan, kun lähtöpää on sovittu.',
      routine: 'Lelujen kilpajuoksu: seitsemän lelua maalissa, ja selostaja kuuluttaa, kuka tuli ensimmäisenä, toisena, kolmantena. Siirrä lippu jonon toiseen päähän. Kuka on nyt ensimmäinen? Lounasjonossa jatketaan: viides hakee maidon, toinen avaa oven. Arkilla etsitään ensin lippu tai nuoli, koska siitä laskeminen alkaa.',
      note: {
        mistake: '”Kolmas” kuullaan lukuna kolme, ja lapsi ympyröi kolme kuvaa. Laskeminen aloitetaan siitä päästä, joka on lähempänä kättä.',
        words: '”Kolmas on yksi ainoa. Kuka seisoo kolmannella paikalla?” Sano järjestysluvut sormi mukana: ensimmäinen, toinen, kolmas.',
        watch: 'Oikeassa jonossa ei tarvitse aina olla ensimmäinen: vaihda lähtöpäätä niin, että viimeinen johtaa. Arkin luvuissa on piste, 3. luetaan kolmas. Rastin ja ympyrän arkilla sama jono kysytään kahdesti.',
      },
    },
    // ---------- 7. Piiloleikkejä luvuilla ----------
    'K:number-bonds-k#kaksi-varia-monta-tapaa': {
      title: 'Kaksi väriä: monta tapaa',
      objective: 'Lapsi jakaa saman luvun kahteen osaan usealla eri tavalla ja kertoo, että yhteismäärä pysyy samana.',
      routine: 'Viisi nappia, jotka on maalattu toiselta puolelta. Ravista kuppia, kaada: kaksi punaista, kolme sinistä. Piirtäkää tulos ja heittäkää uudelleen. Kuka löytää heiton, jota seinällä ei vielä ole? Kun viisi on tuttu, otetaan kuusi. Arkin ruudut väritetään heittojen tapaan. Merkkiä + ei opeteta: se luetaan sanalla ”ja”.',
      note: {
        mistake: 'Kaksi ja kolme sekä kolme ja kaksi väitetään samaksi, tai lapsi luulee, että määrä muuttui, kun värit vaihtuivat.',
        words: '”Montako nappia kupissa on? Vieläkin viisi. Miten viisi jakautui tällä kertaa?”',
        watch: 'Jos kaikki napit kääntyvät samoin päin, tulos on viisi ja nolla. Sekin on tapa. Kympin arkki on vaativa: aloita niiden kanssa, jotka tuntevat viitosen läpikotaisin, ja anna muille helpompi.',
      },
    },
    'K:number-bonds-k#montako-on-piilossa': {
      title: 'Montako on piilossa?',
      objective: 'Lapsi tietää kokonaismäärän, näkee osan ja päättelee, montako on piilossa.',
      routine: 'Hiiret ja juustoluola: pöydällä viisi palikkahiirtä, muki on luola. Silmät kiinni, joku menee luolaan, silmät auki. Neljä näkyy, montako nukkuu luolassa? Nosta mukia vasta, kun jokainen on näyttänyt sormillaan. Lapset jatkavat pareittain. Kun leikki on ollut käytössä muutaman päivän, arkin muki on heille vanha tuttu.',
      note: {
        mistake: 'Vastataan näkyvien määrä tai kokonaismäärä. Mukin alla arvellaan olevan aina sama kuin edellisellä kerralla.',
        words: '”Montako hiirtä on kaikkiaan? Montako näet? Kuka siis puuttuu?” Sormet avuksi: viisi pystyyn, näkyvät koukkuun.',
        watch: 'Pidä sama kokonaismäärä koko tuokion ajan, sillä silloin osat alkavat jäädä mieleen. Vaihda kuuteen vasta toisena päivänä. Kurkistaminen on sallittua, kun vastaus on ensin annettu.',
      },
    },
    'K:number-bonds-k#lukutalot': {
      title: 'Lukutalot',
      objective: 'Lapsi täyttää lukutalon kerroksia niin, että kahden huoneen asukkaita on yhteensä katon luvun verran.',
      routine: 'Piirtäkää jättipaperille kerrostalo ja kattoon kolme. Jokaisessa kerroksessa asuu kolme nallea kahdessa huoneessa. Miten ne voisivat asua? Lapset muuttavat niitä kerros kerrokselta, ja sinä kirjoitat luvut oviin. Kaikki tavat löytyneet? Katsokaa ylhäältä alas, mitä luvuille tapahtuu. Arkin talot tehdään niin, että nallet tai napit ovat vieressä.',
      note: {
        mistake: 'Kumpaankin huoneeseen kirjoitetaan katon luku. Joku keksii portaat (yksi, kaksi, kolme) ja täyttää kaikki sarakkeet samoin päin.',
        words: '”Montako asuu tässä talossa? Yksi on tuossa huoneessa. Missä loput ovat?”',
        watch: 'Helpommassa arkissa katolla on myös pisteet, ja se on useimmille oikea aloitus. Kaksi kerrosta riittää yhdeltä istumalta. Muuttoleikki toimii lattialla, kun taloksi piirretään teipillä kaksi huonetta ja asukkaina ovat lapset.',
      },
    },
    '1:make-10#montako-puuttuu-kymmenesta': {
      title: 'Montako puuttuu kymmenestä?',
      objective: 'Lapsi näkee kymppiruudukosta tai sormista, montako puuttuu kymmenestä, ja löytää luvulle kymppiparin.',
      routine: 'Kymmenen keilaa ja pallo. Montako kaatui, montako seisoo? Yhteensä aina kymmenen. Laskekaa kaatuneet yhdessä ja antakaa heittäjän kertoa seisovat. Sormilla sama: nosta kuusi, montako on koukussa? Lopuksi kuminauhalla sidotaan kymppiparit seinälle: kortti ja sen kaveri. Arkilla kympistä näkyy osa, loput ovat mukin alla.',
      note: {
        mistake: 'Tyhjien paikkojen sijasta lasketaan täydet. Lapsi pitää yhdeksän kaverina kymmentä, koska se tulee seuraavaksi.',
        words: '”Katso tyhjiä paikkoja. Montako vielä mahtuu?” Sormiin: ”Koukussa olevat kertovat vastauksen.”',
        watch: 'Kaikki kymppiparit ulkoa on koulun asia. Nyt riittää, että lapsi keksii, mistä sen voi katsoa. Haastavammassa arkissa luvut ovat kymmentä suurempia: jätä se, jos luvut 11–20 ovat vielä outoja.',
      },
    },
    // ---------- 8. Lisää, ota pois ja jaa tasan ----------
    'K:combine-groups': {
      title: 'Montako yhteensä?',
      objective: 'Lapsi yhdistää kaksi ryhmää ja kertoo, montako niitä on yhteensä.',
      routine: 'Pulkkamäessä tai pihalla: kaksi pulkkaa, toisessa kolme nallea, toisessa kaksi. Ajakaa pulkat rinnakkain ja siirtäkää kaikki samaan kyytiin. Montako nyt? Seuraavaan ajoon lapset päättävät luvut. Sisällä jatketaan kahdella lautasella ja palikoilla: kaada yhteen, laske, kerro tarina. Arkin merkki + luetaan ”ja”, ja merkki = luetaan ”on yhteensä”.',
      note: {
        mistake: 'Ryhmät lasketaan erikseen ja vastaukseksi jää kaksi lukua. Toinen lapsi laskee jälkimmäisen ryhmän taas ykkösestä.',
        words: '”Molemmat samassa kyydissä: yksi, kaksi, kolme, … jatka vielä näillä.” Kerro lopuksi kokonainen lause: ”Kolme ja kaksi on yhteensä viisi.”',
        watch: 'Pulkkamäessä lapsilla on kypärä, ja mäkeä lasketaan yksi pulkka kerrallaan. Merkkejä ei tarvitse osata kirjoittaa. Laskut pysyvät kymmenessä. Kun joku jatkaa heti kolmesta eteenpäin, pyydä häntä kertomaan temppunsa muille; muut saavat rauhassa laskea kaikki.',
      },
    },
    'K:take-away': {
      title: 'Montako jää, kun otetaan pois?',
      objective: 'Lapsi ottaa joukosta pois annetun määrän ja kertoo, montako jää jäljelle.',
      routine: 'Sormilaulu Viisi pientä apinaa ja sen jälkeen eväsleikki: lautasella kahdeksan leikkipullaa, orava vie neljä. Kuka saa olla orava? Montako jäi? Kerro, mitä tapahtui, alusta loppuun. Kymppiruudukossa pois otettava pulla käännetään nurin, ei viedä kokonaan, jotta sen näkee. Arkilla poistettu piste on valmiiksi yliviivattu.',
      note: {
        mistake: 'Vastataan se määrä, joka vietiin, tai lasketaan yliviivatutkin mukaan. Isoin luku tuntuu turvallisimmalta vastaukselta.',
        words: '”Mitä oli aluksi? Mitä orava teki? Montako jäi meille?” Kolme kysymystä samassa järjestyksessä joka kerta.',
        watch: 'Merkki − luetaan ”otetaan pois”. Se on arkeissa valmiina; haastavammassa lapsi kirjoittaa luvut itse. Anna lapsen peittää yliviivatut peukalolla. Lapsi, joka kokee pois ottamisen surulliseksi, voi leikkiä, että orava palauttaa pullat.',
      },
    },
    '1:word-problems#laskutarinat-kuuntele-piirra-ja-kerro': {
      title: 'Laskutarinat: kuuntele, piirrä ja kerro',
      objective: 'Lapsi kuuntelee lyhyen laskutarinan, näyttää sen leluilla tai piirtäen ja kertoo vastauksen lauseena.',
      routine: 'Tarinamatto lattialla ja kori eläimiä. Kerro: ”Lammella ui viisi sorsaa. Kaksi lentää pois.” Lapsi näyttelee sen ja kertoo lopun. Sitten vaihdetaan osia, ja lapset keksivät tarinan, jossa jotakin tulee tai lähtee. Toisena päivänä sama piirretään: pallo saa olla sorsa. Arkkien tarinat luet kahdesti, toisella kerralla kynä liikkuu.',
      note: {
        mistake: 'Tarina jää yksityiskohtiin: sorsalle piirretään höyhenet, ja luku unohtuu. Kaikki luvut lasketaan yhteen, vaikka joku lähti pois.',
        words: '”Mitä tapahtui? Tuliko lisää vai lähtikö joku?” Piirtäjälle: ”Pallo riittää. Montako palloa tarvitset?”',
        watch: 'Kaksi väriä -arkilla värittämättä jääneet kuvat ovat tarkoituksella ylimääräisiä. Lapsi, jolle piirtäminen on raskasta, asettelee napit piirustusruutuun. Talleta yksi lapsen itse keksimä tarina saneltuna.',
      },
    },
    '2:share-and-group#yksi-sinulle-yksi-minulle': {
      title: 'Yksi sinulle, yksi minulle',
      objective: 'Lapsi jakaa tavarat tasan kahdelle tai kolmelle yksi kerrallaan ja tarkistaa, onko jako reilu.',
      routine: 'Välipala on oikea paikka: lautasella on kahdeksan omenalohkoa ja kaksi syöjää. Miten jaetaan niin, että molemmat ovat tyytyväisiä? Katsokaa, millaisia tapoja lapset keksivät, ennen kuin näytät omasi. Jatkakaa palikoilla kolmelle nallelle. Jäikö jotakin yli? Mitä sille tehdään? Arkilla kasasta vedetään viiva laatikkoon, ja jaettu kuva ruksitaan.',
      note: {
        mistake: 'Kasat ovat silmämäärin yhtä isot, mutta kukaan ei laske. Vuorottelu katkeaa, ja joku saa kaksi peräkkäin.',
        words: '”Yksi sinulle, yksi minulle, yksi sinulle. Kenen vuoro?” Ja lopuksi: ”Mistä tiedämme, että se on reilua?”',
        watch: 'Kysy ruoka-aineista ennen välipalaleikkiä. Reilu ja tasan eivät aina ole sama asia, ja lapset huomaavat sen. Kahdelle jakaminen ensin, kolme laatikkoa vasta, kun vuorottelu toimii. Perusarkin ensimmäisessä kohdassa on kaksitoista kuvaa kolmelle: tehkää se yhdessä palikoilla tai jättäkää viimeiseksi. Haastavammassa määrät ovat vielä suurempia.',
      },
    },
    'K:whole-and-half': {
      title: 'Kokonainen ja puolikas',
      objective: 'Lapsi jakaa kokonaisen kahteen yhtä suureen osaan ja tunnistaa, onko jokin oikeasti puolitettu.',
      routine: 'Jokainen saa paperisen leivän. Taita se niin, että puolikkaat peittävät toisensa. Moniko tapa löytyi? Leikatkaa taitosta pitkin ja vaihtakaa puolikkaat kaverin kanssa. Muovailuvahasta tehty pötkö halkaistaan lankaa käyttäen: osuiko keskelle? Oikean omenan puolitat sinä. Arkin muodot ratkaistaan samalla kysymyksellä: jos tämä taitettaisiin viivasta, peittyisikö se?',
      note: {
        mistake: 'Kaikki, missä on kaksi osaa, on puolitettu, vaikka toinen osa olisi pieni siivu. ”Minä haluan isomman puolikkaan” kuulostaa lapsesta järkevältä.',
        words: '”Puolikkaat ovat aina yhtä suuret. Jos toinen on isompi, ne ovat vain kaksi palaa.”',
        watch: 'Perusarkissa oikeita muotoja on kolme tai neljä, eikä lapsen tarvitse löytää niitä kaikkia kerralla. Haastavampi arkki puolittaa lukumäärän, joka on eri ajatus: kuusi keksiä kahdelle. Veitsi kuuluu aikuisen käteen.',
      },
    },
    'K:explain-how-i-solved': {
      title: 'Näytä ja kerro, miten ratkaisit',
      objective: 'Lapsi ratkaisee ryhmän oikean pulman, kokeilee, mikä ratkaisu toimii, ja kertoo tai näyttää, miten sai tuloksen.',
      routine: 'Ota pulma arjesta: retkelle lähtee viisi lasta, ja jokainen saa kaksi keksiä. Montako pakataan? Tai: miten jonotetaan kolmelle keinulle? Pienryhmät saavat palikoita, paperia ja kymmenen minuuttia. Jokainen ryhmä näyttää tapansa, ja yhtä niistä kokeillaan oikeasti vielä samana päivänä. Toimiko? Mitä muuttaisitte? Arkin kaksi pientä tarinaa sopii seuraavaan tuokioon.',
      note: {
        mistake: '”Minä vain tiesin.” Selitystä ei tule, koska lapsi luulee, että kysymys tarkoittaa väärää vastausta.',
        words: '”Näytä käsillä, mitä teit ensin.” Kerro myös itse: ”Minä kokeilin yhtä tapaa, eikä se toiminut. Sitten …”',
        watch: 'Näyttäminen, piirtäminen ja kertominen ovat samanarvoisia. Arkin neljästä tavasta mikään ei ole paras, ja useamman saa ympyröidä. Valitse pulma, jossa saa epäonnistua: jos keksejä tulee mukaan liikaa, kukaan ei pahastu.',
      },
    },
  },
};
