'use strict';
/**
 * Finnish sub lessons (sijaistunnit), matematiikka 1. luokka: the texts by worksheet type (2026-12-25). Every text is true of ALL pages of
 * its type (easier, basic, harder): no answer and no picture of one page. The substitute is spoken to as sinä, ” … ” is what is said to
 * the class. A type that another grade's text file also uses has ONE owner: the file that is placed first. Merged by apply-texts.js.
 */
const T = (say, first, stuck) => ({ say, first, stuck });
const P = {};
const add = (point, type, say, first, stuck) => { (P[point] = P[point] || { byType: {} }).byType[type] = T(say, first, stuck); };

// --- aamun lyhyet tehtävät
add('K:numeral-formation', 'K-237',
  '”Tällä arkilla harjoitellaan numeroiden kirjoittamista. Aloita oranssista pisteestä, seuraa nuolia ja kirjoita rauhassa.”',
  'Piirrä taululle yksi iso numero 2 ja näytä, mistä kynä lähtee ja mihin se pysähtyy. Oppilaat piirtävät saman ilmaan sormella, sitten pulpetin pintaan. Katso ennen aloittamista, että kynäote on rento.',
  'Kirjoita numero oppilaan viereen isona. Hän kulkee sen läpi sormella kaksi kertaa ja kirjoittaa vasta sitten arkille.');
add('K:subitize', 'K-018',
  '”Katso kuvia vain pieni hetki. Montako niitä on? Ympyröi oikea luku. Älä laske yksitellen, vaan katso, millaisissa ryhmissä kuvat ovat.”',
  'Näytä sormilla hetken aikaa 5 ja 2 ja vie kädet sitten selän taakse. ”Montako? Mistä tiesit?” Joku näki viisi ja kaksi. Tehkää arkin ensimmäinen kohta samalla tavalla yhdessä.',
  'Oppilas peittää kädellään osan kuvista, sanoo näkyvien määrän ja jatkaa siitä laskien.');
add('K:before-after-back', 'K-023',
  '”Nyt lasketaan taaksepäin niin kuin lähtölaskennassa. Lue rivi alusta ja kirjoita jokaiseen tyhjään ruutuun luku, joka puuttuu.”',
  'Laskekaa yhdessä ääneen kymmenestä yhteen ja nouskaa lopuksi seisomaan. Kirjoita taululle 10, 9, tyhjä, 7. ”Mikä luku tulee yhdeksän jälkeen, kun mennään taaksepäin?”',
  'Kirjoita paperin reunaan luvut 1–10. Oppilas kulkee lukuja sormella oikealta vasemmalle.');
add('K:before-after-back', 'K-021',
  '”Keskellä on luku. Kirjoita sen vasemmalle puolelle luku, joka on yhtä pienempi, ja oikealle puolelle luku, joka on yhtä suurempi.”',
  'Kirjoita taululle 5 ja sen kummallekin puolelle tyhjä ruutu. ”Mikä luku tulee juuri ennen viittä? Mikä heti viiden jälkeen?” Lukekaa kolme lukua ääneen järjestyksessä.',
  'Oppilas laskee ääneen alusta keskellä olevaan lukuun asti ja vielä yhden eteenpäin. Kaksi vierekkäistä lukua kuulee silloin itse.');
add('K:number-bonds-k', 'K-243',
  '”Ylhäällä on aina luku kymmenen. Alhaalla on kaksi osaa, joista tulee yhteensä kymmenen. Toinen osa puuttuu. Kirjoita se.”',
  'Pyydä oppilaita nostamaan kaikki sormet ylös ja taittamaan kolme alas. ”Montako jäi? Kolme ja seitsemän on kymmenen.” Piirrä hajotelma taululle ja tehkää arkin ensimmäinen yhdessä.',
  'Oppilas näyttää tunnetun osan sormilla. Alas jääneet sormet ovat puuttuva osa.');
add('1:missing-number-equations', 'G1-218',
  '”Laskuista puuttuu yksi luku. Mieti, mikä luku tekee laskusta oikean, ja kirjoita se tyhjään ruutuun. Kaikki luvut ovat enintään kymmenen.”',
  'Kirjoita taululle 3 + ? = 5. ”Minulla on kolme. Montako tarvitsen lisää, että niitä on viisi?” Lukekaa valmis lasku ääneen. Tehkää arkin ensimmäinen lasku yhdessä.',
  'Anna laskunappeja tai kyniä. Oppilas tekee ryhmän ja lisää tai ottaa pois, kunnes määrä on sama kuin laskussa.');
add('1:fluency-within-20', 'G1-214',
  '”Näissä laskuissa kaikki luvut ovat enintään kymmenen. Laske päässä ja kirjoita vastaus. Tee ensin ne, jotka tiedät heti.”',
  'Sano kolme laskua ääneen: 2 + 2, 5 − 1, 4 + 3. Oppilaat näyttävät vastauksen sormilla yhtä aikaa. Muistuta merkistä: plus lisää, miinus ottaa pois.',
  'Oppilas piirtää laskun palloina. Miinuslaskussa hän vetää viivan niiden pallojen yli, jotka otetaan pois.');
add('1:fluency-within-20', 'G1-216',
  '”Arkilla on vain yhteenlaskuja. Laske päässä. Suuremmasta luvusta on helpoin aloittaa.”',
  'Kirjoita taululle 2 + 13. ”Kummasta luvusta aloitan? Kolmestatoista. Neljätoista, viisitoista.” Tehkää arkin ensimmäinen lasku yhdessä ja kysy, kuka laski toisin.',
  'Oppilas kirjoittaa suuremman luvun ylös ja piirtää sen viereen niin monta viivaa kuin pitää lisätä. Sitten hän laskee viivat luvusta eteenpäin.');
add('1:number-words', 'G1-223',
  '”Katso lukua ja lue sen alla olevat sanat loppuun asti. Ympyröi se sana, joka tarkoittaa samaa lukua.”',
  'Kirjoita taululle kolme ja kolmetoista. ”Missä kohdassa sanat muuttuvat erilaisiksi?” Muistuta, että -toista kertoo yhden kympin.',
  'Oppilas sanoo luvun ääneen ja etsii sanasta alun, jonka kuulee. Viimeiseksi hän tarkistaa sanan lopun.');
add('1:doubles-halves', 'G1-287',
  '”Tässä harjoitellaan tuplia eli laskuja, joissa on kaksi samaa lukua. Molemmilla puolilla on yhtä monta kuvaa.”',
  'Nosta kummankin käden kolme sormea. ”Kolme ja kolme. Montako yhteensä?” Oppilaat keksivät muita tuplia sormilla: 1 + 1, 2 + 2, 4 + 4, 5 + 5.',
  'Oppilas laskee toisen puolen kuvat ja jatkaa siitä suoraan toisen puolen kuviin. Jos summa on jo annettu, hän jakaa sen verran nappeja kahteen yhtä suureen kasaan.');
add('1:missing-number-equations', 'G1-215',
  '”Laskuista puuttuu yksi luku. Mieti, mikä luku sopii paikalle, ja kirjoita se. Luvut ovat nyt enintään kaksikymmentä.”',
  'Kirjoita taululle ? + 4 = 13. ”Mihin lukuun lisään neljä, että saan kolmetoista?” Tarkistakaa yhdessä laskemalla lasku alusta loppuun.',
  'Oppilas piirtää lukusuoran 0–20 ja merkitsee sille laskun tutut luvut. Puuttuva luku on hyppyjen määrä tai alkupaikka.');
add('K:count-forward-missing', 'K-020',
  '”Luvut kulkevat järjestyksessä, mutta osa on piilossa. Laske rivi läpi ja kirjoita puuttuvat luvut.”',
  'Laskekaa yhdessä ääneen seitsemästä kuuteentoista. Kirjoita taululle 11, 12, tyhjä, 14 ja kysy, mikä puuttuu.',
  'Oppilas lukee riviä sormi luvun päällä ja sanoo tyhjän ruudun kohdalla seuraavan luvun ääneen.');
add('1:skip-counting', 'G1-123',
  '”Tässä lasketaan kymmenen hyppyjä: joka hypyllä luku kasvaa kymmenellä. Kirjoita puuttuvat luvut.”',
  'Laskekaa yhdessä 10, 20, 30 ja nostakaa joka luvulla kaikki sormet. ”Mikä luvussa muuttuu? Mikä pysyy samana?”',
  'Anna satataulu tai piirrä siitä yksi sarake. Oppilas kulkee sormella aina yhden ruudun alaspäin ja lukee luvun.');

// --- tunnin pääosa
add('K:compare-groups', 'K-641',
  '”Vedä viiva jokaisesta kuvasta toisen rivin kuvaan. Jos jommallekummalle riville jää kuvia ilman paria, siinä on enemmän: ympyröi se rivi. Jos kaikki saavat parin, väritä tähti.”',
  'Pyydä eteen neljä oppilasta ja tuo kolme tuolia. ”Onko oppilaita ja tuoleja yhtä monta? Mistä näet?” Yksi jää ilman paria: oppilaita on enemmän. Tehkää arkin ensimmäinen kohta yhdessä.',
  'Oppilas vetää viivat järjestyksessä vasemmalta alkaen ja sanoo joka viivalla ”pari”. Kuva, jolle ei löydy paria, ratkaisee.');
add('K:one-more-one-less', 'K-443',
  '”Laske kuvat. Piirrä tyhjään ruutuun yksi lisää. Kirjoita, montako niitä on nyt.”',
  'Laita viisi kynää pöydälle. ”Lisään yhden. Montako nyt?” Tehkää sama vielä kahdella ja kuudella kynällä. Tehkää arkin ensimmäinen kohta yhdessä. Haastavammalla arkilla lukee välillä 1 vähemmän: silloin yksi kuva yliviivataan.',
  'Oppilas laittaa jokaisen kuvan päälle napin ja lisää yhden napin tyhjään ruutuun. Sitten hän laskee napit.');
add('K:conservation', 'K-445',
  '”Laske kummankin laatikon kuvat ja kirjoita luvut. Onko niissä yhtä monta? Ympyröi kyllä tai ei. Älä katso, kuinka pitkälle kuvat ulottuvat, vaan laske.”',
  'Laita kuusi kynää vierekkäin ja levitä ne sitten erilleen. ”Onko kyniä nyt enemmän?” Laskekaa uudelleen: määrä ei muuttunut, vain paikat. Kirjoita taululle kyllä ja ei ja lue sanat ääneen.',
  'Oppilas merkitsee jokaisen lasketun kuvan pienellä viivalla, niin mikään ei jää väliin eikä tule lasketuksi kahdesti.');
add('K:number-bonds-k', 'K-274',
  '”Ylin luku on kokonaisuus. Sen alla on kaksi osaa. Yksi luku puuttuu: kirjoita se tyhjään ympyrään.”',
  'Ota käteen seitsemän kynää ja jaa ne kahteen käteen: kolme ja neljä. ”Seitsemän on kolme ja neljä.” Piilota toinen käsi ja kysy, montako siellä on.',
  'Oppilas laskee ylimmän luvun verran nappeja, siirtää tutun osan sivuun ja laskee loput. Jos ylin luku puuttuu, hän laskee molemmat osat yhteen.');
add('K:count-on', 'K-444',
  '”Laatikossa on piilossa niin monta kuin sen kyljessä lukee. Aloita siitä luvusta ja laske kuvat eteenpäin. Kirjoita, montako niitä on yhteensä.”',
  'Laita neljä kynää penaaliin ja kaksi pöydälle. ”Penaalissa on neljä: viisi, kuusi.” Kukaan ei avaa penaalia, koska neljä tiedetään jo.',
  'Oppilas koskettaa laatikkoa, sanoo sen luvun ja koskettaa sitten kuvia yksi kerrallaan: seuraava luku joka kuvalla.');
add('K:take-away', 'K-451',
  '”Kymppikehyksessä eli kymppiruudukossa on pisteitä. Yliviivatut otetaan pois. Kirjoita, montako jää.”',
  'Piirrä taululle kymppikehys, jossa on kuusi pistettä, ja vedä kahden yli viiva. ”Aluksi kuusi, pois kaksi, jäljelle jää neljä.” Kirjoita lasku 6 − 2 = 4 sen alle.',
  'Oppilas laskee ensin kaikki pisteet ja kirjoittaa luvun. Sitten hän laskee yliviivatut ja viimeiseksi ne, joiden yli ei ole vedetty viivaa.');
add('1:fact-families', 'G1-219',
  '”Katolla on kolme lukua. Niistä saa neljä laskua: kaksi pluslaskua ja kaksi miinuslaskua. Käytä vain näitä kolmea lukua.”',
  'Kirjoita taululle luvut 3, 4 ja 7. Kerätkää yhdessä neljä laskua: 3 + 4, 4 + 3, 7 − 3, 7 − 4. ”Mikä luku on miinuslaskussa aina ensimmäisenä?”',
  'Oppilas kirjoittaa kolme lukua paperilapuille ja siirtelee niitä laskun paikoille, kunnes lasku pitää paikkansa.');
add('1:write-the-equation', 'G1-444',
  '”Katso kuvaa. Yliviivatut kuvat ovat poissa. Kirjoita miinuslasku: montako oli alussa, montako lähti ja montako jäi.”',
  'Piirrä taululle viisi palloa ja vedä yhden yli viiva. ”Mitä tapahtui? Minkä laskun kirjoitan?” Kirjoittakaa yhdessä 5 − 1 = 4. Helpommalla arkilla kaksi kuvaryhmää lasketaan yhteen, ja haastavammalla oppilas päättelee merkin itse.',
  'Oppilas kertoo kuvan ensin tarinana: aluksi oli, sitten lähti, nyt on. Sen jälkeen hän kirjoittaa luvut samassa järjestyksessä.');
add('1:picture-graphs-sort-count', 'G1-141',
  '”Tämä on kuvadiagrammi. Jokaisella rivillä on yhtä lajia. Laske rivin kuvat ja kirjoita luku oikean kuvan viereen.”',
  'Kysy, kuka tuli aamulla kouluun kävellen ja kuka jollakin muulla tavalla. Piirrä taululle kaksi riviä, yksi pallo jokaiselle. ”Kummassa on enemmän? Mistä näet sen ilman laskemista?”',
  'Oppilas ei laske rivin alussa olevaa kuvaa, koska se kertoo vain rivin nimen. Hän laskee viivan jälkeen tulevat kuvat.');
add('1:bar-graphs', 'G1-143',
  '”Jokainen pylväs näyttää, montako jotakin on. Etsi pylvään yläreuna ja kulje siitä suoraan reunassa olevaan lukuun.”',
  'Piirrä taululle pieni pylväsdiagrammi, jossa on kolme pylvästä. Näytä sormella, miten pylvään yläreunasta mennään vasemmalle luvun kohdalle.',
  'Oppilas asettaa viivaimen pylvään yläreunaan vaakasuoraan ja lukee luvun, johon viivain osuu.');
add('1:tens-and-ones', 'G1-564',
  '”Pitkä sauva on yksi kymppi, siinä on kymmenen palaa. Pienet palat ovat ykkösiä. Kirjoita, montako ykköstä on ja mikä luku syntyy.”',
  'Piirrä taululle yksi sauva ja kolme pientä palaa. ”Kymmenen, yksitoista, kaksitoista, kolmetoista. Luvussa on yksi kymppi ja kolme ykköstä.”',
  'Oppilas laittaa sormen sauvan päälle, sanoo kymmenen ja laskee siitä eteenpäin jokaisen pienen palan.');
add('1:ordinal-numbers', 'G1-317',
  '”Kuvat ovat jonossa ja lippu näyttää, mistä jono alkaa. Etsi pieni kuva jonosta ja kirjoita, monesko se on. Muista piste luvun perään: 3. luetaan kolmas.”',
  'Pyydä viisi oppilasta jonoon. ”Monesko Aino on? Entä jos jono alkaa toisesta päästä?” Käytä luokan omia nimiä.',
  'Oppilas koskettaa kuvia lipusta alkaen ja sanoo: ensimmäinen, toinen, kolmas. Hän pysähtyy, kun oikea kuva tulee vastaan.');
add('1:shape-attributes', 'G1-381',
  '”Rivin yläpuolella on kuvion nimi. Osa kuvioista näyttää melkein oikealta, mutta ei ole. Ympyröi vain ne, jotka todella ovat sen nimisiä.”',
  'Piirrä taululle kolmio, josta yksi kulma jää auki. ”Onko tämä kolmio? Miksi ei?” Kerätkää yhdessä, mitä tarkistetaan: onko kuvio suljettu, ovatko sivut suoria, montako kulmaa on.',
  'Oppilas laskee kuvion sivut ja kulmat sormella. Hän saa kääntää arkkia: kuvio pysyy samana, vaikka se on vinossa.');
add('K:teen-numbers', 'K-627',
  '”Ympyröi ensin kymmenen ruutua. Laske sitten, montako jää ympyrän ulkopuolelle, ja kirjoita ne laskuun. Lopuksi kirjoita koko luku.”',
  'Piirrä taululle kaksitoista ruutua kahteen riviin ja ympyröi kymmenen. ”Kymmenen ja kaksi. Mikä luku siitä tulee?” Kirjoittakaa yhdessä 10 + 2 = 12.',
  'Oppilas numeroi ruudut kevyesti kymmeneen asti ja ympyröi ne vasta sitten.');
add('1:time-read', 'G1-148',
  '”Kun pitkä viisari on ylhäällä kahdentoista kohdalla, kello on tasan. Lyhyt viisari kertoo tunnin. Ympyröi oikea aika.”',
  'Piirrä taululle kello, joka on tasan neljä. ”Missä pitkä viisari on? Mihin lyhyt näyttää?” Katsokaa sitten luokan omaa kelloa: mitä se näyttää nyt?',
  'Oppilas etsii ensin lyhyen viisarin ja sanoo luvun, johon se osoittaa. Vasta sitten hän lukee vaihtoehdot.');
add('1:time-set-hands', 'G1-233',
  '”Kellon alla on aika. Piirrä viisarit niin, että kello näyttää sen ajan. Tunti näkyy lyhyestä viisarista.”',
  'Piirrä taululle tyhjä kello. ”Kello on yhdeksän. Pitkä viisari kahteentoista, lyhyt yhdeksään.” Näytä, että molemmat lähtevät keskipisteestä.',
  'Oppilas laittaa kynän kellotaululle viisariksi ja kääntää sen paikalleen ennen kuin piirtää.');
add('1:days-months-seasons', 'G1-321',
  '”Kuukaudet tulevat aina samassa järjestyksessä. Kirjoita puuttuvat kuukaudet: mikä on juuri ennen, mikä heti sen jälkeen?”',
  'Sanokaa kaikki kaksitoista kuukautta yhdessä ääneen. Kysy: ”Mikä kuukausi nyt on? Mikä oli ennen sitä?” Muistuta, että joulukuun jälkeen alkaa taas tammikuu ja että kuukaudet kirjoitetaan pienellä kirjaimella.',
  'Kirjoita kuukaudet taululle ympyrään kuin kellotauluun. Oppilas katsoo siitä naapurit ja kirjoittaa sanan mallista.');
add('1:add-three-addends', 'G1-445',
  '”Laskussa on kolme lukua. Etsi ensin kaksi lukua, joista tulee kymmenen, ja lisää sitten kolmas. Jos kymppiä ei löydy, laske siinä järjestyksessä, joka on sinusta helpoin.”',
  'Kirjoita taululle 7 + 5 + 3. ”Mitkä kaksi ovat yhdessä kymmenen? Seitsemän ja kolme. Ja vielä viisi: viisitoista.” Piirrä kaari seitsemän ja kolmen väliin.',
  'Kirjoita taululle kymmenen hajotelmat: 9 ja 1, 8 ja 2, 7 ja 3, 6 ja 4, 5 ja 5. Oppilas etsii laskusta yhden niistä.');
add('1:add-within-10-models', 'G1-110',
  '”Dominopalassa on pisteitä kummallakin puolella. Laske, montako pistettä on yhteensä, ja kirjoita summa.”',
  'Piirrä taululle dominopala, jossa on viisi ja kaksi pistettä. ”Viisi tunnen heti. Kuusi, seitsemän.” Näytä, että ensimmäistä puolta ei tarvitse laskea yksitellen.',
  'Oppilas kirjoittaa kummankin puolen luvun pisteiden alle ja laskee suuremmasta eteenpäin.');
add('1:count-on-back-hops', 'G1-118',
  '”Piste näyttää, mistä luvusta lähdetään. Jokainen kaari on yksi hyppy eteenpäin. Katso, mihin viimeinen hyppy osuu, ja kirjoita se laskun vastaukseksi.”',
  'Piirrä taululle lukusuora 0–20 ja sille piste kohtaan kahdeksan ja kolme hyppyä. ”Kahdeksan: yhdeksän, kymmenen, yksitoista.” Kirjoittakaa sen alle 8 + 3 = 11.',
  'Oppilas laskee vain hypyt, ei pistettä. Hän asettaa kynän pisteeseen ja liikuttaa sitä viivalta viivalle.');
add('1:hundreds-chart', 'G1-130',
  '”Kaksi lukua on väritetty valmiiksi. Mieti, montako niiden välissä on, ja jatka samalla hypyllä taulun loppuun. Väritä kevyesti, että luvut näkyvät.”',
  'Kysy: ”Kuinka pitkä hyppy on ensimmäisestä väritetystä toiseen?” Tehkää seuraavat kaksi hyppyä yhdessä. ”Millaista kuviota väritetyt ruudut alkavat muodostaa?”',
  'Oppilas laittaa kynän väritetyn luvun päälle ja laskee hypyn ruutu ruudulta. Rivin lopusta jatketaan seuraavan rivin alusta.');
add('1:measure-length-units', 'G1-139',
  '”Esineen alla on ruutuja. Laske, montako ruutua esine on pitkä, ja kirjoita luku. Laske vain ruudut, joiden kohdalla esine on.”',
  'Mittaa pulpetti kämmenillä: kämmenet vierekkäin ilman välejä. ”Mistä aloitan? Mihin lopetan?” Arkilla ruudut ovat valmiiksi vierekkäin.',
  'Oppilas piirtää esineen oikeasta reunasta viivan suoraan alas ruutuihin ja laskee ruudut viivaan asti.');
add('1:coins', 'G1-228',
  '”Kukkarossa on senttikolikoita. Laske ne yhteen suurimmasta alkaen ja kirjoita, montako senttiä on. Lyhenne snt tarkoittaa senttiä.”',
  'Piirrä taululle kolikot 20, 10 ja 5. ”Kaksikymmentä, kolmekymmentä, kolmekymmentäviisi.” Näytä, että luku lausutaan ääneen joka kolikolla.',
  'Oppilas yliviivaa kolikon, kun se on laskettu, ja kirjoittaa sen viereen, montako senttiä on siihen asti.');

// --- luvut, päättely, tarinat
add('K:count-sides', 'K-075',
  '”Laske, montako sivua kuviossa on, ja kirjoita luku. Merkitse sivu, josta aloitat, niin et laske sitä kahdesti.”',
  'Piirrä taululle suorakulmio ja tee yhteen sivuun pieni viiva. Laskekaa yhdessä kierros ympäri. ”Milloin lopetan? Kun tulen merkille.”',
  'Oppilas vahvistaa jokaisen sivun värikynällä samalla, kun laskee sen.');
add('K:draw-shapes', 'K-372',
  '”Kuuntele, kun luen kuvion nimen. Piirrä kuvio yhdistämällä pisteitä suorilla viivoilla. Jos ruudussa on paksu viiva, se on kuvion yksi sivu ja jatkat siitä.”',
  'Piirrä taululle pisteitä riveihin ja tee niihin neliö. ”Laskin joka sivulle yhtä monta väliä. Miksi?” Kysy vielä, millainen on suorakulmio ja montako sivua on kolmiolla. Lue kaikkien kuvioiden nimet ääneen ja piirrä jokainen nimen viereen taululle.',
  'Oppilas merkitsee ensin kulmat pisteiden päälle ja yhdistää ne vasta sitten viivaimella.');
add('K:ordinal-position', 'K-320',
  '”Jono alkaa lipusta. Nappulassa on järjestysluku ja merkki. Laske jonossa siihen paikkaan ja piirrä sama merkki sen kuvan kohdalle.”',
  'Pyydä kuusi oppilasta jonoon. ”Toinen nostaa käden, viides istuu.” Näytä sitten arkilta lippu ja yksi nappula: 2. tarkoittaa toista.',
  'Oppilas koskettaa kuvia lipusta alkaen ja sanoo: ensimmäinen, toinen, kolmas. Oikean paikan kohdalla hän tekee merkin heti.');
add('1:number-line-placement', 'G1-274',
  '”Lukusuoralla on viivoja nollasta kymmeneen, mutta vain osa luvuista on kirjoitettu. Mihin lukuun nuoli osoittaa? Kirjoita se.”',
  'Piirrä taululle lukusuora 0–10 ja merkitse 0, 5 ja 10. Osoita yhtä viivaa. ”Mikä luku tässä on? Kuka laski nollasta, kuka viidestä?”',
  'Oppilas hyppää kynällä viivalta viivalle nollasta alkaen ja sanoo luvut ääneen.');
add('1:number-line-placement', 'G1-275',
  '”Lukusuoralla näkyvät vain 0, 10 ja 20. Mieti, mihin lukuun nuoli osoittaa, ja kirjoita se.”',
  'Piirrä taululle lukusuora 0–20. Osoita viivaa, joka on juuri ennen kymmentä, ja sitten viivaa heti sen jälkeen. ”Mistä luvusta tähän on lyhin matka?”',
  'Oppilas etsii ensin lähimmän valmiin luvun ja laskee siitä viivat nuoleen asti, eteenpäin tai taaksepäin.');
add('1:ordinal-numbers', 'G1-316',
  '”Lue järjestysluku ja etsi jonosta kuva, joka on sillä paikalla. Vedä viiva sanasta kuvaan. Jono alkaa lipusta.”',
  'Kirjoita taululle ensimmäinen, toinen ja kolmas ja numerot 1., 2. ja 3. niiden alle. Huomatkaa, että sana ensimmäinen ei muistuta lukua yksi.',
  'Oppilas kirjoittaa kuvien yläpuolelle luvut lipusta alkaen. Sitten hän etsii sanasta tutun luvun: neljäs, viides, kuudes.');
add('1:odd-even-pairs', 'G1-370',
  '”Ympyröi kuvat pareittain, aina kaksi yhdessä. Jos kaikilla on pari, määrä on parillinen. Jos yksi jää yksin, se on pariton.”',
  'Pyydä seitsemän oppilasta eteen ja sano, että jokainen ottaa parin. ”Yksi jäi yksin: seitsemän on pariton.” Kokeilkaa sitten kahdeksalla.',
  'Oppilas yhdistää ylemmän ja alemman rivin kuvat viivalla. Se, jolla ei ole viivaa, on yksin.');
add('K:compare-groups', 'K-606',
  '”Jokaisessa laatikossa on kaksi lukua. Kumpi on suurempi? Väritä se.”',
  'Kirjoita taululle 8 ja 12. ”Kumpi tulee myöhemmin, kun lasketaan ykkösestä eteenpäin?” Myöhempi on suurempi. Jätä pienempi luku valkoiseksi.',
  'Oppilas etsii molemmat luvut viivaimesta tai lukusuoralta. Oikeanpuoleinen on suurempi.');
add('1:shape-attributes', 'G1-382',
  '”Katso kuviota ja valitse sen nimi laatikosta. Kirjoita nimi kuvion viereen viivalle.”',
  'Lukekaa yhdessä laatikon sanat ääneen. Jokaisella sanalla joku etsii luokasta saman muotoisen esineen.',
  'Oppilas laskee kulmat ja sivut ja vertaa sitten sivujen pituuksia. Sanan hän kirjoittaa mallista tavu kerrallaan.');
add('1:bar-graphs', 'G1-147',
  '”Ylhäällä kerrotaan, montako mitäkin on. Väritä riville niin monta ruutua kuin kuvan luku kertoo. Aloita aina vasemmasta reunasta äläkä jätä väliin tyhjiä.”',
  'Piirrä taululle yksi rivi ruutuja ja kirjoita sen eteen 3. ”Väritän yhden, kaksi, kolme ja lopetan.” Kysy, miksi kaikkien rivien pitää alkaa samasta kohdasta.',
  'Oppilas merkitsee ensin pisteen jokaiseen ruutuun laskien ja värittää vasta sitten.');
add('1:picture-graphs-sort-count', 'G1-146',
  '”Kuvat ovat sekaisin. Laske yksi laji kerrallaan ja kirjoita sen määrä taulukkoon oikean kuvan viereen.”',
  'Kaada pöydälle kyniä ja kumeja. ”Miten lasken, etten sekoa?” Yksi tapa on tehdä jokaiselle lasketulle merkki.',
  'Oppilas vetää jokaisen lasketun kuvan yli pienen viivan: ensin yksi laji kokonaan, sitten seuraava.');
add('1:word-problems', 'G1-240',
  '”Kuuntele tarina ja seuraa tekstiä sormella. Lue se sitten itse tai kaverin kanssa. Mitä tapahtuu: tuleeko lisää vai lähteekö pois? Piirrä, laske ja kirjoita vastaus.”',
  'Lue arkin ensimmäinen tarina ääneen ja pyydä jotakuta kertomaan se omin sanoin. Kirjoittakaa yhdessä taululle, mikä lasku tarinasta syntyy.',
  'Lue tarina oppilaalle ääneen lause kerrallaan. Hän piirtää jokaisen lauseen jälkeen, mitä on nyt.');
add('1:add-three-addends', 'G1-570',
  '”Lue tarina ja piirrä se ruutuun. Kirjoita tarinan kolme lukua ja laske ne yhteen. Jos kahdesta luvusta tulee kymmenen, laske ne ensin.”',
  'Lue ensimmäinen tarina ääneen. ”Mitkä kolme lukua kuulit?” Kirjoita ne taululle ja kysy, missä järjestyksessä ne on helpointa laskea yhteen.',
  'Oppilas alleviivaa tarinasta luvut ja kirjoittaa ne laskuun samassa järjestyksessä. Sitten hän laskee ensin kaksi niistä ja lisää kolmannen.');
add('K:grid-copy', 'K-286',
  '”Vasemmalla on malli. Väritä oikealle täsmälleen samat ruudut. Laske ruudut, älä arvaa.”',
  'Piirrä taululle pieni ruudukko, jossa on kolme väritettyä ruutua. ”Toinen rivi, kolmas ruutu.” Oppilaat neuvovat, mihin samat ruudut tulevat tyhjään ruudukkoon.',
  'Oppilas tekee yhden rivin kerrallaan ja peittää mallista muut rivit paperilla.');
add('1:picture-sudoku', 'G1-158',
  '”Jokaisella rivillä, jokaisessa sarakkeessa ja jokaisessa neljän ruudun laatikossa on kaikki neljä kuvaa, kukin vain kerran. Etsi kohta, josta puuttuu vain yksi.”',
  'Piirrä taululle rivi, jossa on ympyrä, neliö ja kolmio ja yksi tyhjä. Kuvia on neljä, neljäs on tähti. ”Mikä puuttuu? Mistä tiedät?” Etsikää arkilta yhdessä ensimmäinen varma ruutu.',
  'Oppilas valitsee rivin, jossa on eniten kuvia, ja luettelee ne. Kuva, jota hän ei sano, puuttuu.');

// --- tunnin lopetus
add('K:dot-to-dot-sequence', 'K-294',
  '”Aloita oranssista pisteestä, joka on luku yksi, ja vedä viiva luvusta seuraavaan kymmeneen asti. Mikä kuva syntyy?”',
  'Laskekaa ensin yhdessä ääneen yhdestä kymmeneen. Näytä, että viiva vedetään pisteestä pisteeseen eikä kynää nosteta kesken viivan.',
  'Oppilas sanoo seuraavan luvun ääneen ja etsii sen sormella ennen kuin vetää viivan.');
add('K:dot-to-dot-sequence', 'K-295',
  '”Tämä kuva alkaa luvusta yksitoista. Yhdistä pisteet järjestyksessä kahteenkymmeneen asti.”',
  'Laskekaa yhdessä ääneen yhdestätoista kahteenkymmeneen. Etsikää arkilta oranssi piste, josta aloitetaan.',
  'Oppilas kirjoittaa luvut 11–20 paperin reunaan ja yliviivaa jokaisen, kun on päässyt siihen.');
add('K:dot-to-dot-sequence', 'K-285',
  '”Yhdistä pisteet yhdestä kahteenkymmeneen. Aloita oranssista pisteestä. Lopuksi näet, mikä kuva siitä tuli.”',
  'Laskekaa yhdessä ääneen yhdestä kahteenkymmeneen. Kysy lopuksi, mikä luku tulee yhdeksäntoista jälkeen.',
  'Oppilas etsii aina seuraavan luvun sormella ja vetää viivan vasta sitten. Kymmenen jälkeen hän pysähtyy ja jatkaa yhdestätoista.');
add('K:mazes', 'K-413',
  '”Etsi ensin tie sormella. Piirrä se sitten kynällä ja väritä tie. Kun olet valmis, väritä koko kuva.”',
  'Kulkekaa arkin alkua yhdessä sormella. ”Mitä teen, kun tie loppuu? Palaan edelliseen risteykseen.”',
  'Oppilas lähtee maalista ja kulkee tietä takaperin. Umpikujan hän merkitsee pienellä pisteellä.');
add('K:grid-copy', 'K-502',
  '”Piirrä sama kuva kaksi kertaa isompana. Mallin jokainen ruutu tulee isoon ruudukkoon samaan paikkaan, mutta kaksi kertaa niin leveänä ja korkeana.”',
  'Piirrä taululle pieni ruutu ja sen viereen ruutu, joka on kaksi kertaa niin leveä ja korkea. Lukekaa yhdessä arkin ohje ja etsikää mallin ylimmän rivin ensimmäinen väritetty ruutu.',
  'Oppilas tekee yhden rivin kerrallaan ja merkitsee mallista pisteellä ruudut, jotka hän on jo siirtänyt.');
add('K:spot-the-difference', 'K-398',
  '”Kuvat näyttävät samalta, mutta alemmassa on viisi virhettä. Ympyröi jokainen ja rastita yksi ruutu, kun löydät sen. Katso myös värejä.”',
  'Seiso luokan edessä, pyydä oppilaita sulkemaan silmänsä ja muuta yksi asia, esimerkiksi kääri hiha. ”Mikä muuttui?” Samalla tavalla verrataan kuvia.',
  'Oppilas jakaa kuvan mielessään neljään osaan ja vertaa yhtä osaa kerrallaan ylhäältä alkaen.');
add('1:make-10', 'G1-427',
  '”Polulla pääsee perille, kun astuu vain sellaisille kiville, joiden summa on kymmenen. Laske ennen kuin astut.”',
  'Kerätkää yhdessä taululle laskuja, joista tulee kymmenen: 5 + 5, 6 + 4, 7 + 3. Etsikää arkilta lähtöpaikka ja ensimmäinen oikea kivi.',
  'Oppilas näyttää kiven ensimmäisen luvun sormilla. Jos toinen luku on yhtä suuri kuin alas jääneet sormet, kivi kantaa.');
add('1:mazes', 'G1-420',
  '”Katso ensin koko labyrintti ja mieti reitti silmillä. Piirrä se vasta sitten kynällä.”',
  'Näytä arkilta lähtö ja maali. Yksi oppilas kertoo, mihin kannattaa kääntyä ensimmäisessä risteyksessä ja miksi.',
  'Oppilas kulkee reitin maalista lähtöön sormella. Takaperin reitti on usein helpompi nähdä.');
add('1:mazes', 'G1-421',
  '”Tällä kertaa kuljetaan maan alla. Käytävät menevät ylös ja alas. Etsi reitti sormella ja piirrä se sitten.”',
  'Etsikää yhdessä lähtö ja maali. Sopikaa, että maan läpi ei voi mennä, vain käytäviä pitkin.',
  'Oppilas merkitsee umpikujan pienellä rastilla ja palaa edelliseen haaraan. Samaan käytävään ei tarvitse mennä toista kertaa.');
add('1:mazes', 'G1-422',
  '”Monta katua vie perille, mutta etsitään lyhin reitti. Laske katupalat ja kirjoita, montako niitä on.”',
  'Piirrä taululle pieni ruudukko katuja ja kaksi eri reittiä samaan paikkaan. Laskekaa kummankin palat. ”Kumpi on lyhyempi?” Näytä, että suljettua katua ei voi käyttää.',
  'Oppilas piirtää ensin yhden reitin kevyesti ja laskee sen. Sitten hän etsii toisen ja vertaa lukuja.');
add('1:count-on-back-hops', 'G1-294',
  '”Nyt yhdistetään pisteet takaperin: aloita kahdestakymmenestä ja jatka ykköseen asti. Mikä kuva syntyy?”',
  'Laskekaa yhdessä ääneen kahdestakymmenestä taaksepäin. Etsikää arkilta luku 20 ja sitten 19.',
  'Oppilas kirjoittaa luvut 20–1 paperin reunaan ja yliviivaa jokaisen, kun on päässyt siihen.');
add('1:find-the-differences', 'G1-412',
  '”Arkilla on kaksi kuvaparia. Vertaa ylempää kuvaa alempaan ja etsi yhteensä seitsemän virhettä. Rastita ruutu jokaisesta löydöstä.”',
  'Näytä, että vasemmanpuoleisessa parissa on neljä virhettä ja oikeanpuoleisessa kolme. Etsikää yksi yhdessä ja sanokaa se kokonaisella lauseella: ”Ylhäällä on …, mutta alhaalla …”',
  'Oppilas vertaa yhtä asiaa kerrallaan: montako, minkä kokoinen, missä paikassa.');
add('1:find-the-differences', 'G1-413',
  '”Tällä kertaa kukaan ei kerro, montako virhettä on. Etsi alemmasta kuvasta kaikki ja kirjoita, montako löysit.”',
  'Kysy: ”Mistä tiedän, että olen löytänyt kaikki?” Yksi hyvä tapa on käydä kuva läpi rivi riviltä. Etsikää ensimmäinen virhe yhdessä.',
  'Oppilas luettelee ylemmän kuvan asiat yksi kerrallaan ja etsii jokaisen alemmasta kuvasta.');
add('1:find-the-differences', 'G1-415',
  '”Toinen kuva on peilikuva: se, mikä on vasemmalla, on nyt oikealla. Neljä asiaa ei kuitenkaan täsmää. Ympyröi ne.”',
  'Nosta oikea kätesi ja pyydä oppilasta olemaan peilikuvasi. ”Kumpi käsi nousee?” Näytä sitten arkin keskiviiva, joka on peili.',
  'Oppilas mittaa sormillaan, kuinka kaukana asia on keskiviivasta, ja katsoo saman matkan toiselta puolelta.');
add('1:word-problems', 'G1-213',
  '”Lue tarina kaksi kertaa ja katso sitten kuvarivi. Mitä tarinassa kysytään? Laske ja kirjoita vastaus ruutuun.”',
  'Lue ensimmäinen tarina ääneen ja anna yhden oppilaan kertoa, mitä siinä tapahtuu. Näyttäkää yhdessä kuvariviltä, mikä kohta kuuluu mihinkin lukuun.',
  'Oppilas peittää tarinan muut lauseet paperilla ja lukee yhden kerrallaan. Joka lauseen jälkeen hän osoittaa kuvista, mitä se tarkoittaa.');
add('1:time-set-hands', 'G1-234',
  '”Näissä kelloissa aika on aina puoli jotakin. Pitkä viisari osoittaa silloin suoraan alas, kuutoseen. Lyhyt viisari on kahden luvun puolivälissä. 5.30 on puoli kuusi.”',
  'Piirrä taululle kello, joka on puoli neljä. ”Lyhyt viisari on lähtenyt kolmesta mutta ei ole vielä neljässä.” Kirjoita viereen 3.30. Digitaalisessa kellossa sama aika näkyy näin: 3:30.',
  'Oppilas etsii ajasta ensimmäisen luvun ja seuraavan luvun ja merkitsee niiden puoliväliin pisteen. Lyhyt viisari piirretään pisteeseen.');
add('1:fact-families', 'G1-221',
  '”Katon kolmesta luvusta syntyy neljä laskua. Täydennä jokainen niin, että siinä on samat kolme lukua.”',
  'Kirjoita taululle luvut 2, 4 ja 6. Kerätkää laskut: 2 + 4, 4 + 2, 6 − 2, 6 − 4. ”Mitä luvuille tapahtuu, kun plus vaihtuu miinukseksi?”',
  'Oppilas etsii laskun kaksi näkyvää lukua katolta ja koskettaa niitä. Se luku, johon hän ei koskenut, puuttuu.');
add('1:doubles-halves', 'G1-296',
  '”Tuplissa on kaksi yhtä suurta ryhmää. Laske ne yhteen ja kirjoita summa.”',
  'Kerratkaa yhdessä tuplat ääneen ykkösestä kymppiin: yksi ja yksi on kaksi, kaksi ja kaksi on neljä. Kysy, mikä tupla on luokan mielestä helpoin muistaa ja miksi. Haastavammalla arkilla summa on valmiina: siinä mietitään, mikä luku tuplattiin.',
  'Oppilas laskee ensin viitoset: 7 + 7 on 5 + 5 ja vielä 2 + 2. Hän voi piirtää saman kahteen riviin.');
// --- viikot 31–38: luvut sataan, raha ja mittaaminen
add('1:hundreds-chart', 'G1-129',
  '”Tämä on satataulu, mutta osa luvuista on piilossa. Katso, mitä luvun vieressä, yläpuolella ja alapuolella on. Kirjoita puuttuvat luvut.”',
  'Laskekaa yhdessä kymmenittäin kymmenestä sataan. Kirjoita taululle 34 ja jätä sen alle tyhjä ruutu. ”Mikä luku on satataulussa heti tämän alla?” Vastaus on 44: alaspäin mentäessä tulee kymmenen lisää.',
  'Oppilas lukee rivin alusta sormi luvun päällä ja sanoo tyhjän ruudun kohdalla seuraavan luvun. Sitten hän tarkistaa sen yläpuolella olevasta luvusta.');
add('1:skip-counting', 'G1-125',
  '”Jokaisella rivillä luvut kasvavat aina kahdella. Kirjoita puuttuvat luvut ja lue rivi lopuksi alusta loppuun.”',
  'Laskekaa yhdessä kahdesta kahteenkymmeneen niin, että joka toinen luku kuiskataan ja joka toinen sanotaan ääneen. Kirjoita taululle 6, 8, tyhjä, 12. ”Mikä puuttuu? Miten tarkistat sen?”',
  'Oppilas kuiskaa väliin jäävän luvun ja sanoo seuraavan ääneen. Lukusuora tai viivain auttaa: aina kaksi askelta eteenpäin.');
add('1:number-line-placement', 'G1-277',
  '”Lukusuora on nollasta viiteenkymmeneen, mutta vain kymmenet on kirjoitettu. Mihin lukuun nuoli osoittaa? Kirjoita se ruutuun.”',
  'Piirrä taululle lukusuora, jolla ovat 20 ja 30 ja niiden välissä yhdeksän viivaa. Osoita viivaa 27. ”Aloitatteko kahdestakymmenestä vai kolmestakymmenestä? Kumpi matka on lyhyempi?”',
  'Oppilas etsii kymmenen, joka on juuri ennen nuolta, ja laskee siitä viiva viivalta eteenpäin nuoleen asti.');
add('1:fluency-within-20', 'G1-217',
  '”Arkilla on vain vähennyslaskuja. Laske päässä ja kirjoita vastaus. Tee ensin ne, jotka tiedät heti.”',
  'Kirjoita taululle 13 − 5. ”Ensin kolme pois, niin olen kymmenessä. Vielä kaksi pois: kahdeksan.” Tehkää arkin ensimmäinen lasku yhdessä ja kysy, kuka laski toisin.',
  'Piirrä oppilaalle lukusuora 0–20. Hän hyppää ensin kymmeneen, jos lasku menee sen alle, ja sitten loput.');
add('1:measure-length-units', 'G1-140',
  '”Esineiden alla on ruutuja. Laske, montako ruutua pitkä jokainen esine on. Kirjoita lyhimmälle 1, keskimmäiselle 2 ja pisimmälle 3.”',
  'Laita pöydälle kolme eripituista kynää niin, että ne alkavat samasta reunasta. ”Mikä on lyhin? Mikä on pisin?” Oppilaat näyttävät sormilla 1, 2 tai 3 jokaisen kynän kohdalla.',
  'Oppilas kirjoittaa ensin jokaisen esineen viereen, montako ruutua se on pitkä. Vasta sitten hän vertaa näitä kolmea lukua.');
add('1:coins', 'G1-232',
  '”Laske molempien kukkaroiden rahat. Ympyröi kukkaro, jossa on enemmän rahaa. Älä laske kolikoiden määrää, vaan niiden arvo.”',
  'Piirrä taululle kaksi kukkaroa: toisessa on 50, toisessa 20, 10 ja 5. ”Kummassa on enemmän kolikoita? Kummassa on enemmän rahaa?” Laskekaa molemmat ääneen suurimmasta kolikosta alkaen.',
  'Oppilas kirjoittaa kummankin kukkaron alle, montako senttiä siinä on, ja vertaa lukuja: ensin kymmenet, sitten ykköset.');
add('1:metre-and-centimetre', 'G1-909',
  '”Tänään mietitään pituuksia. Lyhyet asiat mitataan senttimetreinä, pitkät metreinä. Yksi metri on sata senttimetriä. Lue tehtävä ja mieti, mikä mitta voi olla totta.”',
  'Näytä käsillä, kuinka pitkä on noin yksi metri, ja sormilla, kuinka pitkä on yksi senttimetri. ”Onko ovi kaksi metriä vai kaksi senttimetriä korkea?” Jaa mittanauhat tai viivaimet ennen kuin arkilla aletaan mitata.',
  'Oppilas näyttää mitan ensin käsillään. Jos se on lyhyempi kuin hänen oma askeleensa, senttimetri sopii paremmin kuin metri.');
add('1:tens-and-ones', 'G1-563',
  '”Jokainen sauva on yksi kymppi, siinä on kymmenen palaa. Laske, montako sauvaa on, ja kirjoita ensin kympit ja sitten koko luku.”',
  'Piirrä taululle kolme sauvaa. ”Kymmenen, kaksikymmentä, kolmekymmentä. Kolme kymppiä on kolmekymmentä.” Kirjoita viereen 3 ja 30 ja kysy, mitä kumpikin luku kertoo.',
  'Oppilas koskettaa jokaista sauvaa ja sanoo kymmenet ääneen: kymmenen, kaksikymmentä, kolmekymmentä.');
add('1:fact-families', 'G1-220',
  '”Katolla on kolme lukua. Niistä syntyy neljä laskua: kaksi pluslaskua ja kaksi miinuslaskua. Täydennä jokainen lasku. Luvut ovat enintään kaksikymmentä.”',
  'Kirjoita taululle luvut 5, 8 ja 13. Kerätkää yhdessä laskut 5 + 8, 8 + 5, 13 − 5 ja 13 − 8. ”Mikä luku on miinuslaskussa aina ensimmäisenä?”',
  'Oppilas etsii katolta suurimman luvun: se on pluslaskun vastaus ja miinuslaskun ensimmäinen luku. Kaksi muuta lukua ovat osat.');
add('K:dot-to-dot-sequence', 'K-296',
  '”Aloita oranssista pisteestä, joka on luku yksitoista. Yhdistä pisteet järjestyksessä kolmeenkymmeneen asti. Mikä kuva syntyy?”',
  'Laskekaa yhdessä ääneen yhdestätoista kolmeenkymmeneen. Kysy: ”Mikä luku tulee yhdeksäntoista jälkeen? Entä kahdenkymmenenyhdeksän jälkeen?”',
  'Oppilas sanoo seuraavan luvun ääneen ja etsii sen sormella ennen kuin vetää viivan.');
add('1:skip-counting', 'G1-285',
  '”Nyt yhdistetään pisteet kahden välein: kaksi, neljä, kuusi. Aloita oranssista pisteestä. Mikä kuva syntyy?”',
  'Laskekaa yhdessä ääneen kaksi, neljä, kuusi ja niin edelleen kahteenkymmeneen asti. Oppilaat vetävät viivan ilmaan jokaisella luvulla.',
  'Oppilas kirjoittaa luvut kahden välein paperin reunaan ja yliviivaa jokaisen, kun on päässyt siihen.');
module.exports = { loc: 'fi', points: P };
