'use strict';
/**
 * Finnish sub lessons (sijaistunnit), äidinkieli ja kirjallisuus 2. luokka: the texts by worksheet type (fi-units-lit-2, 2026-12-25). Every
 * text is true of ALL pages of its type (easier, basic, harder): no answer and no picture of one page. The substitute is spoken to as sinä,
 * ” … ” is what is said to the class. Types whose text stands in fi-aik1-weeks.js or fi-mat1/2-weeks.js are not repeated here: one owner per type.
 * Merged by apply-texts.js.
 */
const T = (say, first, stuck) => ({ say, first, stuck });
const P = {};
const add = (point, type, say, first, stuck) => { (P[point] = P[point] || { byType: {} }).byType[type] = T(say, first, stuck); };

// --- äänteet ja oikeinkirjoitus
add('2:vowel-length-word-pairs', 'G2-706',
  '”Yksi kirjain voi vaihtaa koko merkityksen. Lue molemmat sanat ääneen ja mieti, kumpi virkkeeseen sopii.”',
  'Kirjoita taululle sima ja siima. Lukekaa sanat hitaasti yhteen ääneen ja kysy, kumman voi juoda. Lue sitten arkin ohjeet. Jos arkissa on kohta, jossa opettaja sanoo sanat, sano ne tavallisella äänellä kaksi kertaa.',
  'Oppilas lukee virkkeen kaksi kertaa, kerran kummallakin sanalla. Kysy: ”Kummassa on järkeä?”');
add('2:spelling-rules', 'G2-315',
  '”Sanasta puuttuu kohta. Katso kuvaa, sano sana ja kuuntele, onko äänne lyhyt vai pitkä. Kirjoita yksi kirjain tai kaksi.”',
  'Kirjoita taululle kukka ja kuva. Taputtakaa ne: kuk-ka, ku-va. ”Kummassa sanassa sama äänne kuuluu molemmissa tavuissa?” Nimetkää sitten arkin kuvat yhdessä.',
  'Oppilas taputtaa sanan tavuina. Jos äänne sulkee edellisen tavun ja aloittaa seuraavan, kirjaimia on kaksi.');
add('2:spelling-rules', 'G2-704',
  '”Tänään kuunnellaan äänteitä m, n, r ja s. Kun äänne kestää pitkään, sille kirjoitetaan kaksi kirjainta.”',
  'Sano sanat varas ja varras. Oppilaat venyttävät käsiään, kun he kuulevat pitkän äänteen. Tehkää arkin ensimmäinen sana yhdessä.',
  'Oppilas pitää kättä leuan alla ja sanoo sanan hitaasti. ”Pysähtyykö puhe siihen kohtaan?” Sitten hän kirjoittaa sanan tavuina.');
add('2:nk-to-ng', 'G2-005',
  '”Kenkä, mutta kengät. Sanat ovat samaa perhettä, mutta kirjoitamme ne eri tavalla. Tänään mietitään, tuleeko sanaan nk vai ng.”',
  'Lukekaa arkin mallisanat ääneen kuorossa. Kysy: ”Kuuletko k:n?” Kun k kuuluu, kirjoitetaan nk. Tehkää ensimmäinen tehtävä yhdessä taululla.',
  'Pyydä oppilasta sanomaan sana hitaasti ja kuuntelemaan, kuuluuko äng-äänteen jälkeen k. Hän voi verrata sitä sanoihin kenkä ja kengät.');
add('2:syllable-rules', 'G2-003',
  '”Lue sääntö arkin yläreunasta. Taputa sana ja piirrä viiva sinne, missä uusi tavu alkaa.”',
  'Taputtakaa sanat koulu ja lukea. Kirjoita ne taululle ja piirrä viivat: kou-lu, lu-ke-a. Kysy, millä kirjaimella toinen tavu alkaa. Jätä sanat näkyviin.',
  'Oppilas etsii sanasta ensin vokaalit ja katsoo sitten, mikä konsonantti on juuri ennen vokaalia. Siitä tavu alkaa. Vaikean sanan saa taputtaa kaverin kanssa.');

// --- yhdyssanat, kantasanat, monikko, vastakohdat, aakkoset
add('2:compound-words', 'G2-330',
  '”Jokaisessa sanassa on kaksi sanaa kiinni toisissaan. Piirrä yksi viiva siihen, mistä toinen sana alkaa.”',
  'Kirjoita taululle välitunti ilman väliä ja kysy, mitkä kaksi sanaa siinä ovat. Joku tulee piirtämään viivan. Sana jaetaan vain kahteen osaan, ei tavuihin.',
  'Oppilas peittää sanan paperilla ja paljastaa kirjaimia yksi kerrallaan. Kun esiin tulee kokonainen sana, hän pysähtyy ja katsoo, onko loppukin sana.');
add('2:compound-words', 'G2-332',
  '”Olet yhdyssanaetsivä. Osa sanoista on koottu kahdesta sanasta, osa ei. Ympyröi yhdyssanat ja kirjoita niiden osat.”',
  'Kirjoita taululle jalkapallo ja omena. Kysy: ”Löytyykö tästä kaksi kokonaista sanaa?” Muistuta, että pitkä sana ei aina ole yhdyssana.',
  'Oppilas peittää sormella sanan lopun ja kysyy: ”Onko alku yksinään sana?” Sitten hän peittää alun.');
add('2:compound-or-two-words', 'G2-001',
  '”Kissankello ja kissan kello ovat aivan eri asioita. Mieti, mitä sanat tarkoittavat, ja päätä sitten: yhteen vai erikseen?”',
  'Piirrä taululle isoisä ja iso isä. ”Kumpi on isän tai äidin isä?” Lue arkin ensimmäinen kohta ääneen ja ratkaiskaa se yhdessä.',
  'Oppilas selittää sanan omin sanoin tai piirtää sen nopeasti. Merkitys ratkaisee, ja paino auttaa: yhdessä sanassa on yksi vahva kohta, kahdessa sanassa kaksi.');
add('2:root-words', 'G2-359',
  '”Sanoillakin on sukulaisia. Lue ylhäällä oleva sana, mieti, mistä sanasta se on tehty, ja kirjoita se oikealle riville.”',
  'Kirjoita taululle tanssi. Kerätkää sen sukulaisia: tanssia, tanssija, tanssiaiset. Lukekaa sitten arkin kantasanat ja kaikki lajiteltavat sanat ääneen.',
  'Oppilas alleviivaa sanasta sen osan, joka näyttää kantasanalta. Jo kirjoitetut sanat saa vetää yli, niin loput löytyvät helpommin.');
add('2:plural-nouns', 'G2-349',
  '”Kuvassa on monta. Lue virke ja kirjoita aukkoon sana, joka kertoo, että niitä on enemmän kuin yksi.”',
  'Näytä yhtä kynää ja sitten montaa: ”Kynä on pöydällä. Kynät ovat pöydällä.” Tehkää ensimmäinen virke yhdessä. Virkkeessä voi olla sanoja myös aukon jälkeen, joten lukekaa se loppuun asti.',
  'Oppilas laskee kuvasta sormellaan: yksi, kaksi, monta, ja sanoo sanan heti perään. Kun sana tulee suusta, hän kirjoittaa sen ja tarkistaa viimeisen kirjaimen.');
add('1:cloze', 'G1-367',
  '”Katso kuvaa ja lue virke. Kahdesta sanasta vain toinen sopii. Ympyröi se ja kirjoita se laatikkoon.”',
  'Lue ensimmäinen virke kahdesti, kummallakin sanalla kerran. ”Kumpi pitää paikkansa? Mistä kuvassa sen näkee?” Kirjoittakaa sana yhdessä.',
  'Peitä vastaussanat hetkeksi. Oppilas lukee virkkeen ja sanoo itse, kenestä siinä puhutaan. Sitten hän katsoo, löytyykö sama sana vaihtoehdoista.');
add('1:shades-of-meaning', 'G1-396',
  '”Rivin kolme sanaa kertovat samasta asiasta, mutta yksi kertoo eniten. Aloita heikoimmasta ja kirjoita sanat voimakkuuden mukaan.”',
  'Sano vuorotellen sanat isohko, iso ja valtava, ja anna luokan näyttää käsillä, kuinka suurta kukin tarkoittaa. Tehkää samoin arkin ensimmäiselle riville, vaikkapa ilmeillä.',
  'Etsikää rivin voimakkain sana ensin. Kysy: ”Minkä sanan säästäisit siihen, kun tunne tai asia on kaikkein suurin?” Se menee viimeiseen ruutuun, ja kahden jäljellä olevan järjestys on helpompi päättää.');
add('1:opposites', 'G1-307',
  '”Lue kortin sana ja mieti sen vastakohtaa. Kirjoita vastakohta viivalle.”',
  'Leikkikää hetki: sinä sanot sanan, luokka vastaa vastakohdalla. Ylös – alas, märkä – kuiva, pitkä – lyhyt. Katsokaa sitten, onko arkissa sanapankki, josta sanoja voi etsiä.',
  'Pane sana virkkeeseen: ”Vesi ei ole syvää, vaan …” Oppilas jatkaa. Jos sanapankki on käytössä, hän vetää yli sanat, jotka hän on jo kirjoittanut.');
add('1:alphabetical-order', 'G1-245',
  '”Laitetaan sanat samaan järjestykseen kuin sanakirjassa. Etsi jokaisen sanan ensimmäinen kirjain aakkosista ja numeroi kuvat.”',
  'Lukekaa aakkoset yhdessä ääneen. Nimetkää arkin kuvat ja sanokaa jokaisesta alkukirjain. ”Mikä niistä tulee aakkosissa ensimmäisenä vastaan?”',
  'Oppilas ympyröi alkukirjaimet aakkosnauhasta. Sitten hän kulkee nauhaa vasemmalta oikealle ja antaa numeron aina, kun hän tulee ympyrän kohdalle.');
add('1:alphabetical-order', 'G1-263',
  '”Neljä korttia on sekaisin. Numeroi ne aakkosjärjestykseen ja kirjoita sanat viivoille samassa järjestyksessä.”',
  'Kutsu neljä oppilasta eteen. Luokka järjestää heidät etunimen mukaan aakkosjärjestykseen. Jos kaksi nimeä alkaa samalla kirjaimella, katsotaan toista kirjainta. Sama tehdään nyt korteilla.',
  'Muistuta, että å, ä ja ö ovat aakkosten lopussa. Oppilas etsii ensin vain sen kortin, joka tulee aakkosissa ensimmäisenä.');

// --- virkkeet
add('1:unscramble-sentence', 'G1-283',
  '”Sanat ovat menneet sekaisin. Järjestä ne virkkeeksi, joka kuulostaa järkevältä. Muista iso alkukirjain ja piste.”',
  'Kirjoita taululle kolme sanaa: lukee, kirjaa, Oskari. Järjestäkää ne yhdessä ja lukekaa virke ääneen. Kysy: ”Kuka tekee? Mitä hän tekee?”',
  'Oppilas kirjoittaa sanat pienille lapuille ja siirtelee niitä pöydällä. Hän aloittaa sanasta, joka kertoo, kuka tekee. Jos virke on järkevä eri järjestyksessä kuin sinulla, sekin käy.');
add('2:sentence-boundaries', 'G2-311',
  '”Kaksi virkettä on kirjoitettu peräkkäin ilman isoa kirjainta ja pistettä. Lue ne ääneen ja kuuntele, mihin ensimmäinen loppuu.”',
  'Lue ensimmäinen rivi ääneen yhteen menoon ja sitten uudelleen niin, että pidät tauon virkkeiden välissä. ”Kysyykö tämä jotakin?” Kirjoittakaa ensimmäinen kohta oikein yhdessä. Myös nimet alkavat isolla.',
  'Oppilas lukee rivin ääneen ja piirtää kynällä viivan kohtaan, jossa uusi asia alkaa. Vasta sitten hän korjaa kirjaimet ja merkit.');
add('2:sentence-boundaries', 'G2-282',
  '”Olet tänään opettaja, joka korjaa virkkeitä. Etsi, mistä iso kirjain puuttuu, ja päätä, mikä merkki tulee loppuun.”',
  'Kirjoita taululle ”missä leena on” ja korjatkaa se yhdessä. Luokka etsii kolme korjattavaa: alku, nimi ja loppu. Lue sitten arkin ohje.',
  'Oppilas tarkistaa yhden asian kerrallaan: ensin alkukirjaimet, sitten nimet, lopuksi merkin. Sanat kuka, missä ja miksi auttavat huomaamaan kysymyksen.');
add('1:joining-words', 'G1-594',
  '”Ja, mutta, koska ja joten yhdistävät asioita. Lue koko virke ja valitse sana, joka tekee siitä järkevän.”',
  'Sano: ”Otin sateenvarjon, koska…” ja ”Otin sateenvarjon, mutta…” Oppilaat jatkavat. ”Miten jatko muuttui?” Lue arkin ohjeet ja tehkää ensimmäinen virke yhdessä.',
  'Kysy: ”Kertooko loppu syyn, seurauksen vai yllätyksen?” Syy on koska, seuraus joten ja yllätys mutta. Jos asiat vain lisätään toisiinsa, sana on ja.');
add('1:question-words', 'G1-373',
  '”Vasemmalla on kysymyksiä ja oikealla vastauksia. Lue kysymyssana tarkasti ja etsi sille sopiva vastaus.”',
  'Kysy luokalta nopeasti: ”Kuka? Missä? Milloin?” ja anna vastaukseksi yksi sana, vaikka keittiössä. ”Mihin kysymykseen se vastaa?” Lukekaa sitten arkin kysymykset ääneen.',
  'Oppilas ympyröi kysymyssanan. Kuka on ihminen, missä on paikka, milloin on aika. Hän yhdistää ensin ne, joista on varma.');

// --- lukeminen
add('2:questions-on-and-between-lines', 'G2-714',
  '”Joskus vastaus lukee tekstissä. Joskus tekstissä on vain vihje, ja sinä päättelet loput. Lue teksti kaksi kertaa ennen kuin vastaat.”',
  'Lue teksti luokalle ääneen, kun oppilaat seuraavat omasta arkistaan. Sitten he lukevat sen itse. Kysy ensimmäisestä kysymyksestä: ”Voitko näyttää vastauksen sormella?”',
  'Pyydä oppilasta näyttämään rivi, josta vihje löytyy. Kysy: ”Mitä sinä tekisit samassa paikassa? Miltä sinusta tuntuisi?”');
add('2:reading-in-phrases', 'G2-710',
  '”Kaari kerää yhteen sanat, jotka kuuluvat yhteen. Lue yksi kaari yhdellä hengityksellä.”',
  'Kirjoita taululle virke ”Pieni koira juoksi pihan poikki” ja piirrä kaaret: pieni koira, juoksi, pihan poikki. Lukekaa virke kaaria seuraten. Lue sitten arkin ohje; joissakin arkeissa oppilas piirtää kaaria itse.',
  'Oppilas lukee ensin yksittäiset sanat ja sitten koko ryhmän. Lue tarvittaessa kaari hänelle malliksi, ja hän toistaa sen.');
add('2:read-and-answer', 'G1-504',
  '”Lue lyhyt teksti rauhassa. Etsi vastaukset tekstistä ja vastaa niin kuin ohjeessa pyydetään.”',
  'Lue otsikko ja kysy: ”Mistä tämä voisi kertoa?” Oppilaat lukevat tekstin ensin itse. Lukekaa se sitten yhdessä ääneen, virke kerrallaan. Etsikää ensimmäinen vastaus yhdessä.',
  'Oppilas lukee kysymyksen ja etsii tekstistä saman sanan. Vastaus on usein sen lähellä. Jos sitä ei lue tekstissä, kysy: ”Mistä voit päätellä sen?”');
add('2:two-versions-of-a-tale', 'G2-889',
  '”Tällä arkilla sama satu on kerrottu kahdella tavalla. Lue molemmat ja etsi kohdat, joissa ne eroavat.”',
  'Lue satu A ääneen ja sitten satu B. Pyydä oppilaita nostamaan käsi, kun he huomaavat eron. Älkää merkitkö eroja vielä: jokainen etsii ne itse tekstistä.',
  'Oppilas lukee yhden rivin sadusta A ja saman rivin sadusta B. Hän alleviivaa sanan, joka on vaihtunut.');
add('2:describe-a-character', 'G2-734',
  '”Millainen ihminen on, sen näkee siitä, mitä hän tekee. Lue ensin ja mieti sitten, mikä sana hänestä kertoo.”',
  'Kerro: ”Naapurini kantaa usein muiden kauppakassit ylös portaita.” Kysy, millainen hän on. Kirjoita ehdotukset taululle. Lue arkin ensimmäinen tehtävä ääneen. Keksityn henkilön pitää olla keksitty, ei kukaan luokasta.',
  'Kysy: ”Mitä hän tekee? Mitä hyvä ystävä sanoisi hänestä?” Vaikean sanan voit selittää yhdellä esimerkillä.');
add('2:text-features', 'G2-738',
  '”Tietokirjaa ei tarvitse lukea alusta loppuun. Sisällysluettelo ja hakemisto kertovat, mistä oikea sivu löytyy.”',
  'Ota luokan hyllystä jokin tietokirja ja näytä sen sisällysluettelo. Jos kirjassa on hakemisto, katsokaa, missä järjestyksessä sen sanat ovat. Tutkikaa sitten arkin luetteloa ennen kysymyksiä.',
  'Oppilas etsii kysymyksestä tärkeimmän sanan ja kulkee luetteloa sormella. ”Mikä otsikko voisi kertoa siitä?”');
add('2:steps-in-order', 'G2-740',
  '”Ohje toimii vain, kun vaiheet ovat oikeassa järjestyksessä. Lue koko ohje, ennen kuin teet mitään.”',
  'Anna luokalle lyhyt ohje väärässä järjestyksessä: ”Pane kengät jalkaan. Pane sukat jalkaan.” Mikä meni vikaan? Lue sitten arkin ohje ääneen. Katso jo ennen tuntia, mitä tarvikkeita ohje mainitsee, ja varaa ylimääräistä paperia.',
  'Oppilas etsii ensin vaiheen, jota ilman muita ei voi tehdä. Hän näyttää työn käsillään ilmassa, vaihe kerrallaan.');
add('2:spoken-and-written-language', 'G2-729',
  '”Puhumme eri tavalla kuin kirjoitamme, ja kumpikin on oikein omassa paikassaan. Tänään muutetaan puhetta kirjakieleksi.”',
  'Sano: ”Mä meen kotiin.” Kysy, miten se kirjoitettaisiin kirjaan. Kirjoita vastaus taululle: Minä menen kotiin. Lukekaa arkin ensimmäiset puheet ääneen.',
  'Pyydä oppilasta sanomaan asia niin kuin uutistenlukija sanoisi sen. Hänen oma puhetapansa ei ole väärä, eikä sitä korjata.');

// --- kirjoittaminen
add('2:describe-a-picture', 'G2-278',
  '”Katso kuvaa ensin minuutti hiljaa. Kirjoita sitten, mitä siinä on ja mitä siinä tapahtuu. Voit myös keksiä, mitä tapahtuu seuraavaksi.”',
  'Pyydä kolmea oppilasta sanomaan yksi virke kuvasta. Kirjoita yksi niistä taululle malliksi. Lukekaa sanapankin sanat yhdessä. Kaikkia sanoja ei tarvitse käyttää, ja niitä saa taivuttaa.',
  'Kysy: ”Kuka siinä on? Missä? Mitä hän tekee?” Oppilas sanoo vastauksen ääneen ja kirjoittaa juuri sen, minkä sanoi.');
add('2:draft-facts-closing', 'G2-739',
  '”Tietoteksti kertoo, miten asiat ovat. Väliotsikko kertoo, mistä kohta puhuu. Tänään sopivat yhteen väliotsikot ja virkkeet.”',
  'Kirjoita taululle väliotsikot Ruoka ja Koti. Sano: ”Orava syö käpyjen siemeniä.” Kumman alle virke kuuluu? Lue sitten arkin ohjeet ääneen, tehtävä kerrallaan.',
  'Kysy: ”Mistä virke kertoo: miltä eläin näyttää, mitä se syö vai missä se asuu?” Oppilas etsii väliotsikon, joka tarkoittaa samaa.');
add('2:fair-copy', 'G2-919',
  '”Puhtaaksi kirjoitettu teksti on oikein kirjoitettu ja helppo lukea. Kirjoita rauhassa: tänään ei ole kiire.”',
  'Lue arkin teksti ääneen. Kysy, mitä siinä on korjattu tai mikä pitää korjata. Muistuta kolmesta asiasta: otsikko omalle riville, sanojen väliin tyhjää, kirjaimet viivalle.',
  'Oppilas lukee kaksi sanaa, sanoo ne hiljaa ja kirjoittaa ne vasta sitten. Yksi virhe ei pilaa sivua: sen saa pyyhkiä pois tai vetää siististi yli.');

// --- tunnin loppuun
add('1:spell-picture-words', 'G1-535',
  '”Ratkaise ristikko. Kirjoita jokaiseen ruutuun yksi kirjain. Nuoli tai sana kertoo, mihin suuntaan kirjoitat.”',
  'Näytä taululla, mitä tarkoittavat vaakaan ja alas. Etsikää yhdessä ruutu, jossa on numero 1, ja ratkaiskaa se.',
  'Oppilas laskee ruudut: sanassa on yhtä monta kirjainta. Kirjain, joka tulee toisesta sanasta, on hyvä vihje.');
add('1:spell-picture-words', 'G1-537',
  '”Ristikon sanat löytyvät listasta. Lue vihje, valitse sana ja kirjoita se ruutuihin.”',
  'Lukekaa sanalista kuorossa. Ratkaiskaa numero 1 yhdessä ja vetäkää sana listasta yli. Sano, että listan jokainen sana tarvitaan.',
  'Oppilas laskee, montako ruutua sanalle on, ja etsii listasta yhtä pitkän sanan.');
add('1:read-and-follow', 'G1-252',
  '”Lue lause loppuun asti ennen kuin otat kynän. Se kertoo, mitä väritetään, minkä väriseksi ja kuinka monta.”',
  'Lue ensimmäinen lause ääneen. Luokka sanoo kolme asiaa: mikä kuva, mikä väri, montako. Kuvat väritetään juuri sillä värillä, jonka lause sanoo.',
  'Oppilas alleviivaa luvun ja värin. Hän merkitsee ensin pisteellä kuvat, jotka hän aikoo värittää, ja laskee ne.');
add('1:read-and-follow', 'G1-242',
  '”Jokainen lause on pieni ohje. Lue se tarkasti ja väritä vain ne kuvat, joista se puhuu.”',
  'Ota esille arkin värit. Lukekaa ensimmäinen lause yhdessä ja etsikää sen kuvat. ”Jäikö jokin kuva värittämättä? Se kuuluu asiaan.”',
  'Lue lause oppilaalle, ja hän toistaa sen omin sanoin. Jos hän on jo värittänyt liikaa, hän vetää rastin ylimääräisen kuvan yli.');
add('1:read-and-follow', 'G1-410',
  '”Kaikki kuvat ovat isossa ruudussa sekaisin. Lue yksi lause, etsi sen kuvat ja väritä vain niin monta kuin lause sanoo.”',
  'Tutkikaa isoa ruutua hetki ja nimetkää, mitä kaikkea siellä on. Tehkää lause 1 yhdessä. Lauseen saa kuitata, kun se on valmis.',
  'Peitä puolet ruudusta paperilla. Oppilas etsii kuvat ensin toiselta puolelta.');
add('1:read-and-follow', 'G1-411',
  '”Varo: kuvia on enemmän kuin tarvitset! Lue lauseen luku ja väritä vain niin monta.”',
  'Lue ensimmäinen lause ja laskekaa ruudun kuvat. ”Montako kuvaa on? Montako väritetään?” Oppilas saa itse valita, mitkä kuvat hän värittää.',
  'Oppilas kirjoittaa luvun lauseen viereen ja panee pisteen niin moneen kuvaan. Vasta sitten hän värittää.');
add('1:read-and-follow', 'G1-342',
  '”Tällä arkilla piirretään se, mitä luetaan. Lue virke kaksi kertaa. Montako? Millaisia? Missä?”',
  'Lue ensimmäinen virke ääneen ja piirrä taululle nopea malli. Tikku-ukkotyyli riittää: tärkeää on, että määrä ja paikka ovat oikein.',
  'Oppilas alleviivaa virkkeestä luvun ja sanan, joka kertoo paikan. Hän piirtää yhden asian kerrallaan.');
add('1:find-the-differences', 'G1-414',
  '”Vertaa kuvia ja ympyröi erot alempaan kuvaan. Rastita sitten sanat, jotka kertovat, mikä muuttui.”',
  'Lukekaa sanat ääneen ja etsikää jokainen yläkuvasta. Etsikää ensimmäinen ero yhdessä. Jotakin voi myös puuttua.',
  'Oppilas osoittaa sormella yhtä kohtaa ylemmästä kuvasta ja sitten samaa kohtaa alemmasta. Hän aloittaa vasemmasta reunasta.');
add('2:find-differences', 'G2-389',
  '”Etsi kuvista kolme eroa. Kerro sitten jokaisesta erosta yhdellä virkkeellä. Sanat löydät arkin sanalaatikoista.”',
  'Lukekaa sanalaatikot yhdessä. Etsikää yksi ero ja muodostakaa siitä virke suullisesti: ”Kuvassa 2 pilvi on isompi.” Kirjoita virke taululle malliksi.',
  'Oppilas sanoo ensin, mikä asia muuttui, ja sitten, mitä sille tapahtui. Hän yhdistää sanat laatikoista ja lisää pisteen.');

// --- lisää luetun, runojen, sanojen ja kirjoittamisen arkkeja
add('2:digraphs', 'G2-372',
  '”Lue lauseet ja etsi pitkä vokaali, joka on kirjoitettu arkin yläreunaan. Ympyröi se joka kerta ja kirjoita ruutuun, montako löysit.”',
  'Kirjoita taululle tuli ja tuuli, vapa ja vapaa. Oppilaat venyttävät käsiään, kun sinä sanot pitkän vokaalin. Lukekaa sitten arkin ensimmäinen lause yhdessä ja laskekaa sormilla.',
  'Oppilas liu’uttaa sormea lauseen alla ja pysähtyy joka vokaaliin. Hän ympyröi heti eikä vasta lauseen lopussa.');
add('2:word-monsters', 'G2-004',
  '”Tänään luetaan sanahirviöitä. Pitkä sana ei ole vaikea, kun sen pilkkoo: etsi ensin sanat, jotka piiloutuvat sen sisään.”',
  'Kirjoita taululle talviloma-aamu ja kissanhoitaja. Oppilaat etsivät sanat, joista ne on tehty. Pilkkokaa arkin ensimmäinen sana yhdessä, ja lue se lopuksi yhteen menoon.',
  'Peitä pitkän sanan loppu paperilla ja siirrä paperia osa kerrallaan. Viimeinen osa kertoo, mikä esine tai paikka on kyseessä.');
add('2:sentence-types', 'G2-725',
  '”Virke voi kertoa, kysyä tai huudahtaa. Lue virke ääneen niin kuin sanoisit sen oikeasti. Silloin kuulet, mikä merkki loppuun tulee.”',
  'Sano sama asia kolmella tavalla: Se on valmis. Onko se valmis? Se on valmis! Oppilaat piirtävät ilmaan pisteen, kysymysmerkin tai huutomerkin. Tehkää arkin kaksi ensimmäistä yhdessä.',
  'Kysy: ”Odottaako virke vastausta?” Jos odottaa, merkki on kysymysmerkki. Kysymykseen pääsee, kun teon kertova sana tulee ensin ja saa päätteen -ko tai -kö.');
add('2:question-words', 'G2-356',
  '”Vastaus on annettu, mutta kysymys on hukassa. Katso, mitkä sanat on korostettu, ja tee kysymys juuri niistä.”',
  'Kirjoita taululle vastaus: ”Bussi lähtee kello neljä.” Kysy, mitä lapsi oli kysynyt. Mikä muuttuu, jos kysytään, mikä lähtee kello neljä? Tehkää arkin ensimmäinen kysymys yhdessä.',
  'Oppilas peittää korostetut sanat sormella ja sanoo tilalle kuka, mitä, missä tai milloin. Sitten hän siirtää kysymyssanan alkuun ja lisää kysymysmerkin.');
add('2:capitals-special-names', 'G2-726',
  '”Kaikki sanat on nyt kirjoitettu isoilla kirjaimilla. Sinä päätät, mitkä ovat nimiä. Vain nimi saa ison alkukirjaimen, muut sanat alkavat pienellä.”',
  'Pyydä yksi ihmisen nimi, yksi paikan nimi ja yksi lemmikin nimi luokalta ja kirjoita ne taululle. Kirjoita viereen poika, kaupunki ja koira. ”Miksi nämä alkavat pienellä?”',
  'Kysy: ”Onko tämä jonkun oma nimi vai kutsutaanko näin kaikkia samanlaisia?” Poikia on monta, mutta Leevi on yhden pojan oma nimi.');
add('2:expansion-test', 'G2-892',
  '”Lyhyestä virkkeestä tulee tarkka, kun kerrot, milloin, missä ja miten. Tänään rakennat pitkän virkkeen pala palalta.”',
  'Kirjoita taululle Poro juoksee. Kysy vuorotellen milloin, missä ja miten, ja kirjoita oppilaiden vastaukset samaan virkkeeseen. Lue lopuksi koko virke ääneen.',
  'Oppilas asettaa kolme sormea pöydälle: milloin, missä, miten. Hän sanoo jokaiselle sormelle yhden sanan ja vasta sitten kirjoittaa virkkeen.');
add('2:cloze-context', 'G2-350',
  '”Tarinasta puuttuu sanoja. Lue koko kohta ensin loppuun, ja päätä vasta sitten, mikä sanapankin sana mihinkin sopii.”',
  'Lukekaa sanapankki ääneen ja nimetkää ensimmäisen kohdan kuvat. Sano virkkeen alku ja odota: luokka jatkaa. Oikea sana vetää perässään loput virkkeestä.',
  'Oppilas kokeilee sanaa lukemalla koko virkkeen ääneen. Kun sana on käytetty, sen yli vedetään viiva, jolloin vaihtoehtoja jää vähemmän.');
add('2:fairy-tale-features', 'G2-666',
  '”Luemme sadun. Ole tarkkana: mistä huomaat, että tämä on satu eikä uutinen? Alleviivaa ne kohdat.”',
  'Lue satu ääneen ja pyydä luokkaa nostamaan peukalo, kun jokin voi tapahtua vain sadussa. Kirjoita taululle kolme tuntomerkkiä: sadun alku, taika tai puhuva eläin, luku kolme. Kaikissa saduissa ei ole niitä kaikkia.',
  'Oppilas lukee yhden virkkeen kerrallaan ja kysyy: ”Voisiko tämä tapahtua meidän koulussa?” Jos ei voisi, kohta alleviivataan.');
add('2:poem-parts', 'G2-674',
  '”Runossa rivi on säe, ja säkeet muodostavat säkeistön. Kun kaksi sanaa loppuu samalla tavalla, ne rimmaavat.”',
  'Lue runo kerran rauhassa. Lue se uudelleen ja jätä säkeen viimeinen sana sanomatta: luokka täydentää. Etsikää ensimmäinen riimipari yhdessä.',
  'Oppilas lukee vain säkeiden viimeiset sanat peräkkäin ja kuuntelee loppuja. Lopun pitää kuulostaa samalta, ei alun.');
add('2:rhyme-repeat-and-beat', 'G2-768',
  '”Tätä runoa ei lueta vain silmillä, vaan myös käsillä. Taputa polveen niin, että runo keinuu, ja kuuntele, mikä säe palaa.”',
  'Lue runo ja anna luokan sanoa toistuva säe yhdessä. Vaihtakaa osia: puolet lukee, puolet toistaa. Sanokaa sitten arkin ensimmäinen sana ja lyökää pöytään siinä tavussa, joka on vahvin.',
  'Huuda sana leikisti pihan toiselle puolelle, niin vahvin tavu paljastuu. Suomen sanassa se on alussa.');
add('2:retell-with-starters', 'G2-378',
  '”Kuvat kertovat tarinan järjestyksessä. Jokaisen kuvan viereen on kirjoitettu ensimmäinen sana. Sinä jatkat siitä virkkeen.”',
  'Katsokaa kuvat läpi puhuen, ennen kuin kukaan kirjoittaa: mitä tapahtui ensin, mikä muuttui? Kirjoita taululle yksi malli, joka alkaa sanalla Ensin ja päättyy pisteeseen.',
  'Oppilas osoittaa kuvaa ja kertoo sen sinulle yhdellä virkkeellä. Hän kirjoittaa juuri sen, mitä sanoi. Arkin sanat auttavat kirjoittamisessa.');
add('2:synonyms', 'G2-373',
  '”Eri sanat voivat tarkoittaa melkein samaa. Yhdistä jokainen vasemman puolen sana siihen oikean puolen sanaan, joka voisi tulla sen tilalle.”',
  'Sano: ”Pallo on suuri.” Mitä muuta voi sanoa kuin suuri? Lukekaa arkin molemmat puolet ääneen ja yhdistäkää yksi pari yhdessä. Vetäkää viiva hyvin kevyesti, jotta sen voi vielä muuttaa.',
  'Oppilas tekee sanasta lyhyen virkkeen ja vaihtaa sanan toiseen. Jos virke tarkoittaa yhä samaa, pari on löytynyt. Varmat parit tehdään ensin.');
add('2:two-meanings-in-sentences', 'G2-724',
  '”Joillakin sanoilla on kaksi merkitystä. Tee on kuuma juoma, mutta kun sanon: Tee läksyt, se on käsky. Virkkeen muut sanat paljastavat, kumpaa tarkoitetaan.”',
  'Kirjoita taululle tee ja pyydä kaksi virkettä, joissa se tarkoittaa eri asiaa. Lukekaa arkin ensimmäiset virkkeet ja etsikää vihjesana, joka paljastaa merkityksen.',
  'Oppilas piirtää virkkeestä pienen kuvan. Jos kuvan voi piirtää kahdella tavalla, hän lukee virkkeen uudelleen ja etsii vihjeen.');
add('2:root-words', 'G2-375',
  '”Jokaisessa ryhmässä on kolme sukulaista allekkain. Etsi se osa, joka on niissä kaikissa sama. Siitä löytyy kantasana.”',
  'Kirjoita taululle leikkiä, leikkisä ja leikkikenttä allekkain. Ympyröikää yhteinen osa ja sanokaa, mitä kaikki tarkoittavat: jotakin, mikä liittyy leikkiin. Katsokaa arkin valmis esimerkki.',
  'Oppilas vie sormen kolmen sanan alle yhtä aikaa ja lukee niitä kirjain kerrallaan. Kohta, jossa sanat eroavat, on kantasanan loppu.');
add('2:plan-story-map', 'G2-735',
  '”Tänään ei vielä kirjoiteta tarinaa, vaan piirretään sille kartta. Karttaan riittää muutama tukisana: kuka, missä, mikä pulma, mikä ratkaisu.”',
  'Kertokaa yhdessä tuttu satu neljällä vastauksella: Kuka? Missä? Mikä meni pieleen? Miten se korjattiin? Kirjoita taululle vain sanoja, ei virkkeitä. Lue sitten arkin aiheet ääneen.',
  'Aloita pulmasta: ”Mikä voisi mennä pieleen tuossa paikassa?” Kun pulma on keksitty, oppilas miettii, kuka siihen joutuu ja kuka auttaa.');
add('2:research-questions-and-sources', 'G2-925',
  '”Tieto asuu eri paikoissa. Arkissa on neljä lähdettä samasta aiheesta. Lue ne kaikki ja ota selvää, mikä niistä vastaa mihinkin kysymykseen.”',
  'Kysy: ”Mistä saat tietää, milloin uimahalli aukeaa? Mistä, mitä siili syö?” Lue arkin neljä lähdettä ääneen, ja luokka näyttää sormilla, missä lähteessä ensimmäinen vastaus on.',
  'Oppilas etsii kysymyksestä tärkeimmän sanan ja katsoo, missä lähteessä puhutaan samasta asiasta. Lähteessä voi olla eri sana kuin kysymyksessä.');
add('2:copy-correctly', 'G2-642',
  '”Jäljentäminen on tarkan silmän työtä. Lue, muista, peitä, kirjoita – ja tarkista lopuksi kirjain kirjaimelta.”',
  'Kirjoita taululle lyhyt virke, anna luokan katsoa sitä viisi sekuntia ja peitä se. Kaikki kirjoittavat. Paljasta virke ja verratkaa. Ympyröikää sitten arkin ensimmäinen oikea rivi yhdessä.',
  'Oppilas jakaa mallin osiin ja painaa mieleen kaksi sanaa kerrallaan. Tarkistaessa hän osoittaa mallia yhdellä sormella ja omaa tekstiä toisella.');
add('2:write-an-instruction', 'G2-741',
  '”Ohje on hyvä, jos kaveri osaa toimia sen mukaan ilman lisäkysymyksiä. Kirjoita lyhyitä käskyjä: ota, leikkaa, liimaa.”',
  'Pyydä luokalta ohje: miten avataan ovi? Tee täsmälleen, mitä sanotaan, äläkä yhtään enempää. Kun ohje onnistuu, kirjoita se taululle kolmena käskynä. Lue arkin tarvikkeet ääneen.',
  'Oppilas tekee työn ilman välineitä pelkin liikkein ja sanoo joka liikkeen ääneen. Jokaisesta liikkeestä tulee yksi käsky.');
add('2:friendly-letter', 'G2-673',
  '”Kirjeessä on viisi osaa: tervehdys, asia, kysymys tai toive, lopputervehdys ja nimi. Tänään kirjoitat kaikki viisi ja lisäksi kuoren.”',
  'Kirjoita taululle Hei Aino! ja Terveisin. Luokka ehdottaa, mitä väliin voisi tulla. Lukekaa arkin kirjeen osat ja numeroikaa ensimmäinen yhdessä.',
  'Kysy: ”Mitä haluaisit kertoa hänelle, jos hän istuisi tässä?” Siitä tulee asia. Osoitteessa on kolme riviä: nimi, katu ja numero, postinumero ja paikka.');

module.exports = { loc: 'fi', points: P };
