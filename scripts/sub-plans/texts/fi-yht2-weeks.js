'use strict';
/**
 * Finnish sub lessons (sijaistunnit), yhteiskunta 2. luokka: the texts by worksheet type (fi-units-world-2, 2026-12-27). Every text is true of ALL
 * pages of its type (easier, basic, harder): no answer and no picture of one page. The substitute is spoken to as sinä, ” … ” is what is said to
 * the class. Nothing here asks a child about its home, its family, its money or its beliefs, and opinions are never judged. One owner per type:
 * types with a text in another fi-*-weeks.js file are not repeated. Merged by apply-texts.js.
 */
const T = (say, first, stuck) => ({ say, first, stuck });
const P = {};
const add = (point, type, say, first, stuck) => { (P[point] = P[point] || { byType: {} }).byType[type] = T(say, first, stuck); };

// --- me päätämme
add('2:class-agreement', 'G2-614',
  '”Mielipide on jokaisen oma, sääntö on yhteinen. Kumpikin on tärkeä, mutta ne pitää erottaa toisistaan.”',
  'Sano vuorotellen: ”Tiistai on viikon paras päivä” ja ”Kirjastossa puhutaan hiljaa”. Mielipiteen kohdalla luokka laittaa käden sydämelle, säännön kohdalla ristii käsivarret. Oppilaat keksivät kaksi lisää. Arkin mielipiteistä kaikki ovat hyviä.',
  'Kysy: ”Voiko kaveri olla tästä eri mieltä?” Jos voi, kyse on mielipiteestä.');
add('2:majority-decides-vote', 'G2-747',
  '”Kun kaikki haluavat eri asiaa, voidaan äänestää. Sen jälkeen lasketaan äänet ja mietitään myös niitä, jotka hävisivät.”',
  'Äänestäkää jostakin pienestä: hyräilläänkö lopuksi vai taputetaanko? Merkitse äänet taululle viivoina, joka viides poikittain. Montako ääntä annettiin yhteensä? Miten toinen ryhmä voisi saada oman vuoronsa?',
  'Oppilas laskee viivat viiden nipuissa ja kirjoittaa luvun jokaisen vaihtoehdon viereen. Vasta sitten hän vertaa.');
add('2:community-laws', 'G2-615',
  '”Koulussa on omat sääntönsä, mutta laki koskee koko Suomea. Kumpi tämä on?”',
  'Kirjoita taululle kaksi otsikkoa: tämä koulu ja koko Suomi. Sano esimerkki: ”Ruokajono alkaa ovelta.” Kumpaan se kuuluu? Oppilaat etsivät molempiin toisen. Kuka lait säätää? Kuuntele arvauksia ja lue sitten arkin ohje.',
  'Oppilas kuvittelee olevansa toisessa kaupungissa. Pitäisikö sielläkin tehdä niin?');
add('2:who-does-what-in-town', 'G2-757',
  '”Talkoissa moni tekee yhdessä sen, mihin yksi väsyisi. Jokaiselle löytyy sopiva työ.”',
  'Pitäkää minuutin talkoot: yksi rivi suoristaa pulpetit, toinen kerää roskat, kolmas järjestää kirjat. Kuka teki mitäkin? Kirjoita taululle kaksi nimeä ja työtä samalla tavalla kuin arkin listassa. Lukekaa sitten lista.',
  'Oppilas etsii kysymyksestä nimen tai työn, vie sormen samalle riville ja lukee rivin loppuun.');

// --- vanha aika ja uusi
add('2:past-present-future', 'G2-911',
  '”Eilen, tänään, huomenna. Pieni sana kertoo, onko asia jo tapahtunut vai vasta tulossa.”',
  'Vasen seinä on mennyt, keskellä on nyt, oikea seinä on tulevaisuus. Sano virkkeitä: ”Viime viikolla satoi.” ”Istun tuolilla.” Oppilaat osoittavat oikeaa suuntaa. Mistä sanasta sen kuuli?',
  'Oppilas ympyröi virkkeestä aikasanan. Jos hän ei löydä sitä, hän katsoo verbiä: opin vai opettelen?');
add('2:make-a-timeline', 'G2-912',
  '”Aikajanassa vuodet ovat jonossa. Vasemmalla on vanhin, oikealla uusin. Väleistä voi laskea, kuinka kauan jokin kesti.”',
  'Piirrä taululle viiva ja siihen viisi pystyviivaa: yhdestä viivasta seuraavaan on yksi vuosi. Hyppää sormella kolme väliä. Montako vuotta kului? Etsikää sitten arkin viivan alku ja loppu.',
  'Oppilas laskee hyppyjä, ei viivoja. Jos numerot ovat isoja, hän laskee ensin seuraavaan täyteen kymmeneen.');
add('2:family-relationships', 'G2-362',
  '”Nämä ovat arvoituksia Leon suvusta. Lue yksi virke, seuraa sitä kuin polkua, niin löydät oikean sanan.”',
  'Piirrä taululle Leo. Piirrä hänen yläpuolelleen isä ja äiti. Mihin tulevat isän vanhemmat, mihin äidin veli? Puhutaan vain Leosta, ei kenenkään omasta suvusta. Lukekaa laatikon sanat ääneen.',
  'Oppilas piirtää arvoituksen: ensin Leo, sitten viiva äitiin tai isään ja siitä vielä yksi viiva eteenpäin.');
add('2:old-photo-questions', 'G2-625',
  '”Vanha kuva kertoo paljon, mutta ei kaikkea. Tutkija erottaa sen, minkä hän näkee, siitä, minkä hän arvaa.”',
  'Katsokaa arkin kuvaa puoli minuuttia hiljaa. Kääntäkää arkki nurin. Mitä jäi mieleen? Kääntäkää takaisin ja tarkistakaa. Kysy sitten jokin asia, johon kuva ei vastaa, vaikka mitä kello oli.',
  'Oppilas yrittää osoittaa vastausta kuvasta sormella. Jos sormi ei löydä paikkaa, kuva ei kerro sitä.');
add('2:places-change', 'G2-618',
  '”Sama paikka, monta aikaa. Jotkin asiat muuttuvat, toiset pysyvät.”',
  'Pyydä luokkaa katsomaan taulun seinää. Mikä siinä on ollut samanlainen koko lukuvuoden, mikä on vaihtunut? Etsikää sitten arkin kuvista yksi kohta, joka näkyy jokaisessa. Edetkää vasemmalta oikealle.',
  'Oppilas valitsee yhden asian ja hyppää sen kanssa kuvasta kuvaan. Näyttääkö se kaikissa samalta?');
add('2:home-in-the-1960s', 'G2-139',
  '”Kun moni nykyinen isovanhempi oli lapsi, puhelin oli seinässä kiinni ja kuvat olivat mustavalkoisia. Millaista arki oli 1960-luvulla?”',
  'Esitä kaksi liikettä: pyöritä puhelimen numerolevyä ja pyyhkäise näyttöä. Kumpi on ennen, kumpi nyt? Oppilaat keksivät asioita, joita tehdään samalla tavalla kuin silloin. Lue arkin virkkeet yhdessä.',
  'Kysy: ”Tarvitaanko tähän internetiä?” Jos tarvitaan, 1960-luku jää pois. Muuten oppilas miettii, tehdäänkö niin vieläkin.');
add('2:school-hundred-years-ago', 'G2-033',
  '”Sata vuotta sitten samanikäiset lapset kävivät kansakoulua. Jokin olisi meille tuttua, jokin hyvin outoa.”',
  'Leikkikää vanhaa koulua hetki: nouskaa seisomaan pulpetin viereen, tervehtikää yhteen ääneen ja istuutukaa hiljaa. Miltä se tuntui? Selitä harmoni ja kansakoulu. Lukekaa sitten arkin ensimmäinen kohta.',
  'Oppilas kysyy kaksi kertaa: ”Olisiko tämä voinut olla silloin?” ja ”Onko tätä meidän koulussamme?” Kahdesta vastauksesta löytyy oikea sarake.');
add('2:technology-then-now', 'G2-830',
  '”Laitteet muuttuvat, mutta työ on usein sama: valaista, pestä, soittaa, vatkata. Miten se tehtiin ennen, miten nyt?”',
  'Esitä vatkaaminen käsin ja koneella. Luokka arvaa. Kumpi on nopeampi, kumpi toimii ilman sähköä? Etsikää luokasta jokin laite. Mitä sen tilalla on voinut olla sata vuotta sitten?',
  'Oppilas etsii kuvista johdon, pariston tai liekin. Ne auttavat päättämään, kumpi on vanhempi.');
add('2:money-then-now', 'G2-754',
  '”Ennen euroa Suomessa maksettiin markoilla, ja kauan ennen niitä vaihdettiin tavaroita. Raha on muuttunut monta kertaa.”',
  'Leikkikää vaihtokauppaa: kirjoita neljälle lapulle kala, suola, viljasäkki ja kirves. Neljä oppilasta vaihtaa lappuja, jos molemmat haluavat. Miksi se oli hankalaa? Lukekaa sen jälkeen arkin ohje.',
  'Oppilas etsii virkkeestä vuosiluvun tai sanan ennen. Rahalaskuissa hän laittaa pöydälle pyyhekumeja euroiksi.');

// --- pohdimme
add('2:good-question', 'G2-124',
  '”Osa kysymyksistä ratkeaa viivoittimella, osa kysymällä ja osa vain miettimällä. Millainen kysymys tämä on?”',
  'Sano kolme kysymystä: ”Montako pulpettia luokassa on?” ”Mikä on rehtorin nimi?” ”Mikä tekee kirjasta hyvän?” Miten vastaukset saisi selville? Viimeiseen luokka ehtii antaa kolme erilaista, ja kaikki kelpaavat.',
  'Oppilas kysyy: ”Mitä tekisin ensimmäiseksi: ottaisinko mitan, menisinkö jonkun luo vai istuisinko ajattelemaan?”');

// --- raha
add('2:pocket-money', 'G2-676',
  '”Rahat riittävät tai eivät riitä. Hyvä ostaja laskee sen ennen kassaa.”',
  'Piirrä taululle kukkaro, jossa on yhdeksän euroa, ja kirja, joka maksaa kahdeksan. Jääkö rahaa, vai puuttuuko sitä? Vaihda sitten hinnaksi kaksitoista. Kenenkään omista rahoista ei puhuta.',
  'Oppilas piirtää kaksi riviä ympyröitä: rahat ja hinta. Hän vertaa niitä pareittain. Kumpi rivi on pidempi?');
add('2:producers-consumers', 'G2-835',
  '”Joku tekee, joku myy ja joku ostaa. Ennen kuin tavara on kaupan hyllyllä, moni on tehnyt sen eteen työtä.”',
  'Nosta kynä. Kulkekaa sen matkaa taaksepäin: kuka toi sen kouluun, kuka myi, kuka valmisti, mistä puu tuli? Kysy lopuksi: ”Voiko hiustenleikkuun panna pussiin?” Tavaraan voi koskea, palvelun joku tekee sinulle.',
  'Järjestystä varten oppilas etsii virkkeen, jossa ei ole vielä mitään valmista. Siitä kaikki alkaa.');
add('2:ad-detective', 'G2-677',
  '”Mainos haluaa, että ostat. Osa sen lauseista kertoo tietoa, osa vain houkuttelee. Etsivä huomaa eron.”',
  'Mainosta luokan pyyhekumia: ”Maailman ihanin kumi! Pituus viisi senttiä!” Kumman asian voisi mitata tai tarkistaa? Oppilaat keksivät vielä yhden houkuttelevan ja yhden tarkistettavan lauseen. Lukekaa sitten arkin mainos.',
  'Kysy: ”Voisinko todistaa tämän?” Luvun, värin ja koon voi tarkistaa. Kehua ei voi mitata.');
add('2:class-flea-market', 'G2-906',
  '”Kirpputorilla vanha tavara saa uuden omistajan. Ennen myyntiä on monta asiaa järjestettävä.”',
  'Leikkikää minuutin kauppaa: myyjä, asiakas ja kolme luokan tavaraa, jotka palaavat lopuksi paikoilleen. Mitä myyjä sanoo, mitä asiakas kysyy? Miettikää sen jälkeen, mitä piti tehdä ennen kuin ovet avattiin.',
  'Laskussa auttaa yhteenlasku: sama hinta kirjoitetaan niin monta kertaa kuin tavaroita on. Järjestyksessä oppilas etsii ensin alun ja lopun.');
add('2:my-free-time-week', 'G2-413',
  '”Arkilla on yhden lapsen viikko-ohjelma. Kellonajoista näkee, milloin jokin alkaa ja milloin se loppuu.”',
  'Kirjoita taululle ”kello 9–12”. Mitä viiva tarkoittaa? Näyttäkää viisarit käsillä: ensin alku, sitten loppu, ja laskekaa tunnit. Kenenkään omista harrastuksista ei kysytä. Myös vapaa päivä on hyvä ohjelma.',
  'Oppilas hyppää alkamisajasta tunti kerrallaan loppumisaikaan ja laskee hypyt sormilla.');

module.exports = { loc: 'fi', points: P };
