/**
 * The opening without a sheet of the Finnish substitute lessons äidinkieli ja kirjallisuus of 3. luokka (2026-12-27, batch fi-units-lit-3): four
 * sheets in 45 minutes are many for nine-year-olds. The lesson opens with a word game or a short listening moment of ten minutes, one for every week
 * and none twice; the sheet of that moment stays in the pack as a spare one (lisäarkki). Nothing here asks what a child has, believes or did at
 * home, nobody has to speak before the class, and a stranger can hold it with a board and paper.
 * oral(grade, subject, week or time of year, key) → the text of `together`, or null.
 */
'use strict';
const OPEN = {
  1: 'Sanaketju: Sano ”koulu”. Seuraava sana alkaa kirjaimella, johon edellinen loppui: uimari, ilta, aurinko. Kulkekaa penkkirivi kerrallaan. Kun ketju katkeaa, luokka auttaa. Kirjoita taululle luokan pisin sana.',
  2: 'Kirjan ensimmäinen virke: Ota hyllystä kolme kirjaa ja lue jokaisesta vain ensimmäinen virke. Luokka äänestää käsimerkillä, minkä jatkon se haluaisi kuulla. Lue voittajasta vielä puoli sivua.',
  3: 'Mikä puuttuu? Kirjoita taululle seitsemän sanaa allekkain. Luokka lukee ne kuorossa ja sulkee silmänsä. Pyyhi yksi pois. Mikä se oli? Jatkakaa, kunnes taulu on tyhjä ja sanat muistetaan ulkoa.',
  4: 'Vihjeet: Kirjoita taululle sana, jota ei ole: lopsu. ”Aurinko häikäisi, joten vedin lopsun syvemmälle päähän.” Mikä lopsu on? Mistä sen tiesi? Oppilaat tekevät parin kanssa oman virkkeen, jossa jokin tavallinen sana on vaihdettu lopsuksi.',
  5: 'Minuutin sanat: Anna aihe ”keittiö”. Oppilaat kirjoittavat minuutissa niin monta esinettä kuin ehtivät. Lukekaa sanoja vuorotellen ja vetäkää yli ne, jotka joku muukin keksi. Kuka löysi sanan, jota ei ole muilla?',
  6: 'Ylös, alas: Lue sanoja hitaasti. Jos sana nimeää yhden, istutaan. Jos se nimeää monta, noustaan: kenkä, lapaset, kuut, saari, ystävät. Kiihdytä tahtia. Lopuksi oppilas saa keksiä viisi sanaa.',
  7: 'Satu yhdellä sanalla: Kertokaa satua niin, että jokainen sanoo vuorollaan yhden sanan. Aloita itse: ”Olipa…” Kun virke on valmis, joku sanoo ”piste”. Vuoron saa antaa eteenpäin. Viisi virkettä riittää.',
  8: 'Kolme toivetta: Sano: ”Kultakala lupaa luokalle kolme toivetta, mutta jokaisesta seuraa jotakin yllättävää.” Oppilaat keksivät parin kanssa toiveen ja sen, mitä siitä seuraa. Kuunnelkaa neljä paria.',
  9: 'Miten eläin liikkuu? Sano eläin, luokka etsii verbin: jänis loikkii, kotilo ryömii, haukka liitää. ”Kulkee” ja ”menee” on kielletty. Kirjoita parhaat verbit taululle ja näytelkää kaksi niistä sormilla pulpetilla.',
  10: 'Eilen vai nyt? Lue virkkeitä. Kun jokin tapahtuu nyt, osoitetaan lattiaa. Kun se on jo tapahtunut, osoitetaan olan yli: ”Sade ropisi. Kello soi. Oskari nukkui. Me hengitämme.” Huomatkaa ”soi”: se sopii molempiin.',
  11: 'Hassu virke: Taita paperi kolmeen osaan. Ensimmäinen kirjoittaa, millainen ja kuka, ja taittaa tekstin piiloon. Toinen kirjoittaa, mitä hän tekee, kolmas missä. Avatkaa ja lukekaa. Tehkää kolmen hengen ryhmissä.',
  12: 'Kuka hän on? Kuvaile jotakuta tunnettua satuhahmoa sanomatta nimeä: ”Hän vei korin mummon luo metsän halki.” Luokka arvaa. Sen jälkeen parit keksivät arvoituksen, jossa hahmo on aina ”hän”.',
  13: 'Missä olemme? Kerro paikasta pelkillä äänillä ja tuoksuilla: ”Lautaset kolisevat, joku nauraa, ilmassa leijuu kanelin tuoksu.” Luokka arvaa paikan. Oppilaat tekevät parin kanssa saman metsästä tai asemasta.',
  14: 'Entä sitten? Aloita tarina: ”Hississä oli nappi, jota kukaan ei ollut huomannut.” Pysähdy ja kysy: ”Mitä sitten?” Halukas jatkaa virkkeellä, joka alkaa sanalla äkkiä, silloin tai lopulta. Viisi jatkoa riittää.',
  15: 'Kolme loppua: Lue tai kerro lyhyt satu ja jätä viimeinen kohta pois. Parit keksivät lopun. Kuunnelkaa kolme erilaista ja kertokaa, mikä jokaisessa toimi. Lue lopuksi, miten satu kirjassa päättyi.',
  16: 'Kirjaimet taskussa: Kirjoita taululle LUMIPALLO. Oppilaat tekevät sen kirjaimista uusia sanoja. Pullo syntyy, rusina ei. Kaksi minuuttia parin kanssa. Kerätkää taululle kymmenen sanaa.',
  17: 'Yhdyssanajuna: Sano ”lumityö”. Seuraava yhdyssana alkaa siitä sanasta, johon edellinen loppui: työpöytä, pöytäliina. Rakentakaa kolme junaa ryhmissä. Montako vaunua pisimmässä on?',
  18: 'Välimerkkien äänet: Sopikaa merkeille äänet: piste on kopautus, pilkku on napsautus, kysymysmerkki on ”häh”. Lue hitaasti kappale kirjasta, ja luokka tekee merkkien äänet. Lue sitten sama ilman ääniä.',
  19: 'Pieni pilkku: Kirjoita taululle ”Ei saa juosta!” Lisää pilkku: ”Ei, saa juosta!” Mikä muuttui? Lukekaa molemmat ääneen niin, että eron kuulee. Kokeilkaa samaa: ”Älä, odota!” ja ”Älä odota!”',
  20: 'Piirrä, mitä kuulet: Kuvaile hitaasti kuva, jota luokka ei näe: ”Keskellä on talo. Oven vieressä istuu kissa.” Kaikki piirtävät. Kuvailu luetaan kahdesti, eikä kysyä saa. Vertailkaa piirroksia parin kanssa.',
  21: 'Sama sana, viisi tapaa: Sanokaa yhdessä ”niin” iloisesti, epäillen, väsyneesti, kysyen ja päättäväisesti. Luokka keksii tilanteen jokaiselle. Kokeilkaa samaa sanoilla ”ahaa” ja ”selvä”.',
  22: 'Lainasanoja: Kirjoita taululle sitruuna, pizza, robotti ja sauna. Kolme niistä on tullut suomeen muualta, yksi on lähtenyt suomesta maailmalle. Mikä? Miettikää parin kanssa lisää sanoja, jotka ovat voineet tulla muualta.',
  23: 'Toistava kaiku: Sano säe, ja luokka vastaa sen kaikuna samassa rytmissä: ”Tuuli tuuti tuomen latvaa, vesi viipyi vuoren alla.” Taputtakaa rytmi reisiin. Oppilaat keksivät säkeen, jossa sanat alkavat samalla äänteellä.',
  24: 'Arvoitus kiertää: Kysy: ”Mikä kulkee mutta ei liiku paikaltaan?” (tie) ja ”Mikä juoksee, vaikka sillä ei ole jalkoja?” (vesi). Miettimisaikaa saa olla. Parit keksivät arvoituksen esineestä, joka näkyy luokassa.',
  25: 'Riimipallo: Heitä pehmeä pallo ja sano sana. Se, joka saa pallon, sanoo sanan, joka rimmaa: yö – vyö, pallo – kallo. Pallon saa heittää heti eteenpäin, jos riimi ei löydy. Hassut omat sanat käyvät.',
  26: 'Patsaat: Kirjoita taululle: ”Hän löysi avaimen.” Parit asettuvat patsaaksi, joka näyttää virkkeen. Lisää sana ”varovasti” ja sitten ”riemuissaan”. Mitä kehossa muuttui? Puolet luokasta katsoo, sitten vaihdetaan.',
  27: 'Totta vai keksittyä? Lue kolme väitettä: ”Kotilolla on tuhansia pieniä hampaita. Kissa haukkuu. Kasviopissa banaani on marja.” Luokka näyttää peukulla. Kissa ei hauku, muut ovat totta. Kysy: ”Mistä tämän voisi tarkistaa?”',
  28: 'Kaksikymmentä kysymystä: Ajattele esinettä luokasta. Oppilaat saavat kysyä vain kysymyksiä, joihin vastataan ”kyllä” tai ”ei”. Laskekaa kysymykset. Mikä kysymys auttoi eniten? Seuraava ajattelija saa olla oppilas.',
  29: 'Sanakirjapeli: Kirjoita taululle vanha sana ”kapsäkki”. Parit keksivät sille selityksen, joka kuulostaa sanakirjalta. Kuunnelkaa neljä. Kerro sitten oikea: matkalaukku. Jatkakaa sanalla ”kahnustaa”: kävellä jalkoja laahaten.',
  30: 'Sanaperhe: Kirjoita taulun keskelle ”laulaa”. Kerätkää ympärille sen sukulaisia: laulu, laulaja, laulukirja, laulattaa. Kun kymmenen on koossa, pyyhi keskimmäinen ja vaihda tilalle ”juosta”.',
  31: 'Löytölaatikko: Valitse luokasta esine ja kuvaile se kuin löytöilmoituksessa: koko, väri, muoto, pinta, mutta ei nimeä. Luokka etsii sen katseellaan. Sitten parit kuvailevat oman esineensä toisilleen.',
  32: 'Kenelle? Lue: ”Moi! Tuutko ulos?” ja ”Hyvää huomenta! Onko teillä hetki aikaa?” Kenelle kumpikin sopii? Sano sama pyyntö ”tarvitsen kynän” kaverille, naapurille ja kuninkaalle. Luokka keksii sanat.',
  33: 'Viesti ilman ääntä: Pyydä luokkaa sanomaan ”hienoa” ilmeellä, sitten vain piirroksella ja sitten yhdellä kirjoitetulla sanalla. Mikä niistä voidaan ymmärtää väärin? Milloin verkossa kannattaa kirjoittaa pidempi viesti?',
  34: 'Virheen metsästys: Kirjoita taululle ”ullakolla asuu suuri pöllö ja kaksi hiirtä”. Luokka etsii, mitä puuttuu. Pyyhi virke ja kirjoita uusi, jossa on kaksi virhettä. Oppilaat tekevät parilleen virkkeen, jossa on yksi virhe.',
  35: 'Luokan ennätys: Montako kesään kuuluvaa sanaa luokka keksii kahdessa minuutissa? Vuoro kiertää, ja kaksi oppilasta pitää lukua taululla. Yrittäkää uudestaan aiheella ”meri”. Paraniko ennätys?',
  36: 'Tavuista sanaksi: Kirjoita taululle sekaisin tavut KA, LA, MA, TA, RI ja SA. Oppilaat rakentavat niistä sanoja, kuten kala, sata ja ritari. Samaa tavua saa käyttää monta kertaa. Lukekaa sanat vuorotellen ääneen.',
  37: 'Tarina tavaroista: Ota pöydältä kolme esinettä, vaikka kello, sakset ja huivi. Parit keksivät kolmen virkkeen tarinan, jossa kaikki ovat mukana. Kuunnelkaa viisi. Kuka osasi yllättää?',
  38: 'Sanoja talteen: Jokainen kirjoittaa lapulle tältä vuodelta yhden sanan, joka on hauska sanoa ääneen. Kerää laput ja lue ne runoksi. Luokka saa ehdottaa, missä järjestyksessä runo soi parhaiten.',
  early: 'Kolme vihjettä: Ajattele syksyn asiaa ja anna kolme vihjettä vaikeimmasta helpoimpaan: ”Se kahisee. Se on keltainen. Se putosi puusta.” Vastata saa vasta kolmannen vihjeen jälkeen. Parit keksivät seuraavat.',
  middle: 'Lumen sanat: Kirjoita taululle lumi, räntä, nuoska ja loska. Mitä eroa niillä on? Luokka keksii lisää sanoja talven säästä. Piirtäkää yhdessä jana, jonka toisessa päässä on kuiva ja toisessa märkä.',
  late: 'Kevään äänet: Oppilaat kuuntelevat puoli minuuttia aivan hiljaa. Jokainen kirjoittaa, mitä kuuli, ja etsii äänelle verbin: humisee, rahisee, sirkuttaa. Kootkaa verbit taululle ja lukekaa ne kuin runo.',
};
module.exports = (grade, subject, at, key) => (grade === '3' && subject === 'literacy' && key === 'morning' ? OPEN[at] || null : null);
module.exports.OPEN = OPEN;
