/**
 * fi.lit-1.js: the Finnish pages of 67 worksheet types for 1. luokka, äidinkieli ja kirjallisuus (Batch fi-lit-1, Daily Teaching
 * System, 2026-12-24). Written in Finnish, no text is translated:
 *   _fi-lit-1-kirjaimet.js  the letters and their sounds, in the order of our Finnish reading series (scripts/readers/scope.fi.js)
 *   _fi-lit-1-sivut-a.js    tekstaus, syllables, first words, dictation, one sound changed
 *   _fi-lit-1-sivut-b.js    long and short sounds, two vowels in one syllable, nk and ng, words at a glance, b f g and foreign letters
 *   _fi-lit-1-sivut-c.js    talking, listening and books
 *   _fi-lit-1-sivut-d.js    rhymes, poems, the child's own reading and languages
 *   _fi-lit-1-sivut-e.js    sentences, small stories, fact texts, signs
 *   _fi-lit-1-sivut-f.js    writing
 *   _fi-lit-1-sivut-g.js    four types that had a Finnish page nobody had published
 * Every word a child reads or writes alone is readable at the stage of its lesson: qa/verify-fi-lit-1.js proves it.
 */
'use strict';
const X = require('./_fi-lit-1-kit.js');
const L = require('./_fi-lit-1-kirjaimet.js');
const SIVUT = ['a', 'b', 'c', 'd', 'e', 'f', 'g'].map((f) => require('./_fi-lit-1-sivut-' + f + '.js'));
/** the description of the page (120 to 170 characters) and its short clause */
const SKILL = {
  'G1-710': ["Oppilas kuulee äänteet sanoissa, tunnistaa ja tekstaa kirjaimet A, I, U ja S sekä lukee ja kirjoittaa niillä tavuja ja sanoja: isi, asu, susi.", "Kuulla, lukea ja tekstata äänteet ja kirjaimet A, I, U ja S."],
  'G1-711': ["Oppilas kuulee äänteet sanoissa, tunnistaa ja tekstaa kirjaimet O, L ja E sekä lukee ja kirjoittaa niillä tavuja ja sanoja: lasi, lelu, siili.", "Kuulla, lukea ja tekstata äänteet ja kirjaimet O, L ja E."],
  'G1-714': ["Oppilas kuulee äänteet sanoissa, tunnistaa ja tekstaa kirjaimet N ja M sekä lukee ja kirjoittaa niillä tavuja ja sanoja: muna, nimi, uuni.", "Kuulla, lukea ja tekstata äänteet ja kirjaimet N ja M."],
  'G1-716': ["Oppilas kuulee äänteet sanoissa, tunnistaa ja tekstaa kirjaimet T ja R sekä lukee ja kirjoittaa niillä tavuja ja sanoja: talo, meri, maito.", "Kuulla, lukea ja tekstata äänteet ja kirjaimet T ja R."],
  'G1-719': ["Oppilas kuulee äänteet sanoissa, tunnistaa ja tekstaa kirjaimet Ä ja K sekä lukee ja kirjoittaa niillä tavuja ja sanoja: käsi, kesä, äiti.", "Kuulla, lukea ja tekstata äänteet ja kirjaimet Ä ja K."],
  'G1-720': ["Oppilas kuulee äänteet sanoissa, tunnistaa ja tekstaa kirjaimet P ja V sekä lukee ja kirjoittaa niillä tavuja ja sanoja: vene, pipo, vauva.", "Kuulla, lukea ja tekstata äänteet ja kirjaimet P ja V."],
  'G1-724': ["Oppilas kuulee äänteet sanoissa, tunnistaa ja tekstaa kirjaimet H ja J sekä lukee ja kirjoittaa niillä tavuja ja sanoja: hame, juna, tie.", "Kuulla, lukea ja tekstata äänteet ja kirjaimet H ja J."],
  'G1-725': ["Oppilas kuulee äänteet sanoissa, tunnistaa ja tekstaa kirjaimet Y, Ö ja D sekä lukee ja kirjoittaa niillä tavuja ja sanoja: kynä, yö, sade.", "Kuulla, lukea ja tekstata äänteet ja kirjaimet Y, Ö ja D."],
  'G1-964': ["Oppilas harjoittelee hyvää istuma-asentoa ja kolmen sormen kynäotetta, kääntää paperin vinoon ja piirtää sujuvia viivoja vasemmalta oikealle.", "Istua hyvin, pitää kynää kolmella sormella ja piirtää viivoja."],
  'G1-731': ["Oppilas aloittaa kirjaimet A, I, U ja S oikeasta kohdasta, kirjoittaa ne perusviivalle ja näkee, mihin viivaan isot ja pienet kirjaimet ulottuvat.", "Aloittaa kirjain oikeasta kohdasta ja kirjoittaa se perusviivalle."],
  'G1-683': ["Oppilas liu’uttaa s-äänteen vokaaliin, kuulee, millä tavulla sana alkaa, ja yhdistää tavuista ensimmäiset sanat: su-si, i-si ja a-su.", "Liu’uttaa kaksi äännettä tavuksi ja tavut sanaksi."],
  'G1-713': ["Oppilas lukee itse ensimmäiset sanansa, kuten susi, lasi ja siili, löytää niille oikean kuvan ja kirjoittaa sanoja kirjain kirjaimelta.", "Lukea itse lyhyitä sanoja ja löytää niille oikea kuva."],
  'G1-163': ["Oppilas kuuntelee tavuja ja lyhyitä sanoja, sanoo ne hitaasti ja kirjoittaa jokaiselle äänteelle oman kirjaimen: ta-lo, ka-la, mu-na.", "Kirjoittaa kuulemansa tavut ja sanat äänne äänteeltä."],
  'G1-882': ["Oppilas vaihtaa, lisää tai poistaa sanasta yhden äänteen, lukee uuden sanan ja jatkaa sanaketjua näin: kala, kana, sana.", "Vaihtaa sanasta yhden äänteen ja lukea uusi sana."],
  'G1-806': ["Oppilas kuulee sanassa pitkän konsonantin, jakaa sanan tavuihin ja kirjoittaa pitkän konsonantin kahdella samalla kirjaimella.", "Kuulla pitkä konsonantti ja kirjoittaa se kahdella kirjaimella."],
  'G1-702': ["Oppilas kuulee tavussa kaksi eri vokaalia, liu’uttaa ne yhteen ja kirjoittaa ne oikeassa järjestyksessä: maito, tuoli, pyörä, sieni.", "Lukea ja kirjoittaa tavuja, joissa on kaksi eri vokaalia."],
  'G1-166': ["Oppilas kuulee sanassa äng-äänteen ja kirjoittaa sen nk tai ng sen mukaan, puhutaanko yhdestä vai monesta: kenkä, kengät.", "Kuulla äng-äänne ja kirjoittaa se nk tai ng."],
  'G1-967': ["Oppilas tunnistaa heti sanat, jotka toistuvat melkein joka tekstissä, kuten hän, mutta ja sitten, ja löytää ne virkkeistä.", "Tunnistaa tavalliset pikkusanat yhdellä silmäyksellä."],
  'G1-723': ["Oppilas kuuntelee sanan, erottaa sen tavut ja äänteet, kirjoittaa ne järjestyksessä ja tarkistaa lopuksi itse, mitä kirjoitti.", "Kirjoittaa sana äänne äänteeltä ja tarkistaa se."],
  'G1-727': ["Oppilas lukee ja kirjoittaa lainasanojen kirjaimet b, f ja g ja löytää nimistä kirjaimet c, q, w, x, z ja å, joilla on omat nimensä.", "Lukea ja kirjoittaa kirjaimia, joita on lainasanoissa ja nimissä."],
  'G1-726': ["Oppilas erottaa toisistaan samannäköiset kirjaimet b, d ja p, muistaa, mistä kunkin kirjoittaminen alkaa, ja käyttää niitä sanoissa.", "Erottaa kirjaimet b, d ja p sanoja lukiessa ja kirjoittaessa."],
  'G1-732': ["Oppilas kuuntelee, mitä toinen sanoo, odottaa omaa vuoroaan ja jatkaa toisen ajatusta omalla ajatuksellaan tai kysymyksellä.", "Kuunnella toista loppuun ja jatkaa hänen ajatustaan."],
  'G1-737': ["Oppilas valitsee esineen, suunnittelee, mitä hän kertoo siitä ja missä järjestyksessä, ja puhuu luokalle niin, että kaikki kuulevat.", "Suunnitella ja pitää lyhyt puhe omasta esineestä."],
  'G1-738': ["Oppilas kuuntelee ohjeen loppuun, painaa mieleensä sen vaiheet ja tekee ne oikeassa järjestyksessä ilman, että ohje toistetaan.", "Kuunnella ohje loppuun ja tehdä vaiheet järjestyksessä."],
  'G1-795': ["Oppilas huomaa, milloin hän ei ymmärtänyt, ja kysyy ystävällisesti juuri sitä asiaa, joka jäi epäselväksi: kuka, mitä, missä tai mikä sana.", "Huomata, mitä en ymmärtänyt, ja kysyä sitä tarkasti."],
  'G2-668': ["Oppilas kertoo, mitä mieltä hän on kirjasta, ja perustelee mielipiteensä kirjan tapahtumalla, henkilöllä tai kuvalla ja koska-sanalla.", "Kertoa mielipide kirjasta ja perustella se koska-sanalla."],
  'G1-969': ["Oppilas nimeää tunteita, kertoo, miltä hänestä tuntuu ja miksi, ja miettii, mikä auttaa häntä tai kaveria, kun olo on hankala.", "Nimetä oma tunne ja kertoa, mistä se johtuu."],
  'G1-884': ["Oppilas päättelee kannesta, nimestä ja alusta, mitä tarinassa voi tapahtua, ja tarkistaa kuunnellessaan, miten arvaus piti paikkansa.", "Arvata kannen ja alun avulla, mitä tarinassa tapahtuu."],
  'G1-733': ["Oppilas puhuu kirjasta parin kanssa ennen lukemista, sen aikana ja sen jälkeen: arvaa, kysyy, kertoo ja yhdistää omiin kokemuksiinsa.", "Puhua kirjasta ennen lukemista, aikana ja jälkeen."],
  'G1-734': ["Oppilas kuuntelee lyhyen tarinan ja löytää siitä henkilön, paikan ja tärkeimmän tapahtuman ja kertoo, miten hän sen tietää.", "Löytää tarinasta henkilö, paikka ja tärkein tapahtuma."],
  'G1-735': ["Oppilas kuuntelee kansansadun, painaa mieleensä alun, keskikohdan ja lopun ja kertoo sadun parille omin sanoin oikeassa järjestyksessä.", "Kertoa kuultu satu omin sanoin alusta loppuun."],
  'G1-803': ["Oppilas tietää, miten kirja etsitään, lainataan ja palautetaan, kysyy tarvittaessa apua ja valitsee kirjastosta itseään kiinnostavan kirjan.", "Etsiä, lainata ja palauttaa kirja omassa kirjastossa."],
  'G1-804': ["Oppilas valitsee tarinasta tärkeän kohdan, näyttää sen piirtämällä, näyttelemällä, laulamalla tai rakentamalla ja kertoo, mitä siinä tapahtuu.", "Esittää tarinan tärkeä kohta omalla tavalla."],
  'G1-886': ["Oppilas kuuntelee tarinan, kertoo, mitä omaa siitä tulee mieleen, ja näyttää, mikä tarinan kohta toi juuri tämän muiston mieleen.", "Yhdistää kuultu tarina johonkin omassa elämässä."],
  'G1-736': ["Oppilas kuuntelee ja lukee loruja, löytää niistä loppusoinnut ja rytmin ja lausuu lorun liikkeen tai taputuksen kanssa muille.", "Löytää lorusta loppusoinnut ja lausua se rytmissä."],
  'G1-064': ["Oppilas löytää sanoja, jotka loppuvat samalla tavalla, täydentää niillä lorun ja kirjoittaa mallin mukaan oman lyhyen lorun.", "Kirjoittaa mallin mukaan loru, jossa on loppusointu."],
  'G1-692': ["Oppilas opettelee lyhyen runon ulkoa rivi kerrallaan, käyttää apuna kuvia ja liikkeitä ja lausuu runon muille selvästi ja rauhassa.", "Oppia lyhyt runo ulkoa ja lausua se muille."],
  'G1-966': ["Oppilas merkitsee lukupolkuun lukemansa kirjat, kuuntelemansa äänikirjat ja katsomansa elokuvat ja kertoo, mistä hän piti ja miksi.", "Pitää kirjaa siitä, mitä olen lukenut, kuunnellut ja katsonut."],
  'G1-680': ["Oppilas värittää kuvaan omat kielensä ja murteensa, kertoo, missä ja kenen kanssa hän käyttää niitä, ja tervehtii muilla kielillä.", "Kertoa, mitä kieliä omassa elämässäni on."],
  'G1-685': ["Oppilas erottaa toisistaan kirjaimen, tavun, sanan ja virkkeen, laskee virkkeen sanat ja sanan tavut ja kokoaa sanoista virkkeen.", "Erottaa kirjain, tavu, sana ja virke toisistaan."],
  'G1-718': ["Oppilas aloittaa virkkeen isolla alkukirjaimella, päättää sen pisteeseen tai kysymysmerkkiin ja huomaa, missä yksi virke loppuu ja toinen alkaa.", "Aloittaa virke isolla kirjaimella ja lopettaa se pisteeseen."],
  'G1-730': ["Oppilas erottaa virkkeen sanat toisistaan, jättää niiden väliin tilaa ja huomaa, että yhdyssana kirjoitetaan yhteen: lumiukko, jalkapallo.", "Kirjoittaa virke niin, että sanojen välissä on tilaa."],
  'G1-739': ["Oppilas lukee itse lyhyen tarinan, löytää siitä vastaukset kysymyksiin kuka, mitä ja missä, ja päättelee, miksi jotain tapahtui.", "Lukea lyhyt tarina ja löytää siitä vastaukset kysymyksiin."],
  'G1-786': ["Oppilas lukee saman lyhyen tekstin kolme kertaa, pitää tauon pisteen kohdalla ja lukee puheen niin, että kuulija huomaa henkilön tunteen.", "Lukea tuttu teksti sujuvasti ja eläytyen."],
  'G1-581': ["Oppilas kuuntelee vanhan eläinsadun, kertoo sen tapahtumat järjestyksessä ja miettii, mitä satu haluaa opettaa kuulijalle.", "Kertoa eläinsatu järjestyksessä ja löytää sen opetus."],
  'G1-582': ["Oppilas huomaa tarinan teoista ja puheesta, miltä henkilöstä tuntuu, nimeää tunteen tarkalla sanalla ja kertoo, mistä sen näkee.", "Nimetä henkilön tunne ja kertoa, mistä sen huomaa."],
  'G1-888': ["Oppilas lukee näytelmästä oman roolinsa, odottaa vuoroaan, puhuu niin kuin henkilö tuntee ja kertoo lopuksi, mitä näytelmässä tapahtui.", "Lukea oma rooli pienessä näytelmässä eläytyen."],
  'G1-744': ["Oppilas vertaa kahta tekstiä samasta eläimestä ja huomaa, että tarina on keksitty ja tietoteksti kertoo, millainen eläin oikeasti on.", "Erottaa keksitty tarina tekstistä, joka antaa tietoa."],
  'G1-745': ["Oppilas lukee lyhyen tietotekstin suomalaisesta eläimestä, löytää siitä vastauksen kysymykseen ja näyttää virkkeen, jossa vastaus on.", "Lukea tietoteksti ja löytää siitä oikea vastaus."],
  'G1-746': ["Oppilas tunnistaa sivulta otsikon, kuvan ja kuvatekstin, tietää, mitä kukin niistä kertoo, ja kirjoittaa ne omalle tietosivulleen.", "Käyttää otsikkoa ja kuvatekstiä lukemisen apuna."],
  'G1-747': ["Oppilas huomaa, milloin hän ei ymmärrä lukemaansa, ja kokeilee keinoja: lukee tavu kerrallaan, lukee uudestaan, katsoo kuvaa tai kysyy.", "Huomata, milloin lukeminen takkuaa, ja valita sopiva keino."],
  'G1-801': ["Oppilas lukee kysymyksen, etsii tekstistä virkkeen, joka vastaa siihen, kirjoittaa vastauksen ja huomaa, milloin teksti ei kerro sitä.", "Etsiä tekstistä vastaus kysymykseen ja kirjoittaa se."],
  'G1-970': ["Oppilas lukee arjen lyhyitä tekstejä, kuten kylttejä ja lappuja, ymmärtää, mitä ne kertovat tai pyytävät, ja tekee itse oman kyltin.", "Lukea kylttejä ja lappuja ja ymmärtää, mitä ne kertovat."],
  'G2-651': ["Oppilas ryhmittelee sanoja, löytää niille yhteisen nimen, kuten vaatteet tai työkalut, ja kertoo, miksi yksi sana ei kuulu joukkoon.", "Löytää sanoille yhteinen nimi ja sana, joka ei kuulu joukkoon."],
  'G1-708': ["Oppilas katsoo kuvaa, sanoo ensin virkkeen ääneen ja kirjoittaa sitten kokonaisen virkkeen: kuka tekee, mitä hän tekee ja missä.", "Kirjoittaa kuvasta kokonainen virke: kuka, mitä ja missä."],
  'G1-740': ["Oppilas kirjoittaa itsestään muutaman virkkeen, käyttää sanan pidän kanssa oikeaa muotoa, kuten uimisesta, ja tarkistaa tekstinsä.", "Kirjoittaa itsestäni muutama kokonainen virke."],
  'G1-741': ["Oppilas kirjoittaa listan, jossa on yksi asia rivillä, ja lyhyen lapun, josta näkyy, kenelle se on, mitä asiaa se koskee ja kuka sen kirjoitti.", "Kirjoittaa lista ja lappu niin, että lukija ymmärtää."],
  'G1-750': ["Oppilas keksii tarinan, jossa on alku, keskikohta ja loppu, piirtää sen kolmeen kuvaan ja kertoo tai kirjoittaa, mitä kuvissa tapahtuu.", "Kertoa tarina, jossa on alku, keskikohta ja loppu."],
  'G1-742': ["Oppilas lukee tekstinsä ääneen, tarkistaa ison alkukirjaimen, sanavälit ja lopetusmerkin ja lisää tekstiin sen, mitä lukija haluaa vielä tietää.", "Lukea oma teksti ääneen, korjata se ja lisätä siihen."],
  'G1-743': ["Oppilas löytää kirjaimet suomalaiselta näppäimistöltä, myös kirjaimet å, ä ja ö, ja kirjoittaa sanoja, välilyöntejä ja isoja alkukirjaimia.", "Löytää kirjaimet näppäimistöltä ja kirjoittaa sanoja."],
  'G1-798': ["Oppilas piirtää tutun asian, yhdistää nimilaput viivalla oikeisiin osiin ja kertoo kuvan avulla muille, mitä osia siinä on ja mihin niitä tarvitaan.", "Piirtää kuva, nimetä sen osat ja kertoa siitä muille."],
  'G1-748': ["Oppilas kirjoittaa eläimestä tosia asioita: millainen se on, missä se asuu ja mitä se syö. Hän tarkistaa tiedon tekstistä tai kirjasta.", "Kirjoittaa eläimestä lyhyt teksti, jossa on tosia asioita."],
  'G1-749': ["Oppilas lukee kuvallisen ohjeen, etsii siitä tarvikkeet, tekee työn vaihe kerrallaan ja kirjoittaa itse ohjeen, jota kaveri voi seurata.", "Lukea ohje ja tehdä työ sen mukaan vaihe kerrallaan."],
  'G1-495': ["Oppilas sanoo sanan, kuulee, onko sen ensimmäinen vokaali pitkä vai lyhyt, ja kirjoittaa pitkän vokaalin kahdella kirjaimella.", "Kuulla, onko vokaali pitkä vai lyhyt, ja kirjoittaa se."],
  'G1-519': ["Oppilas katsoo sanaa tarkasti, peittää sen, kirjoittaa sen muistista ja tarkistaa lopuksi itse, tuliko jokainen kirjain oikein.", "Kirjoittaa sana muistista ja tarkistaa se itse."],
  'G1-552': ["Oppilas vertaa samasta sanasta kirjoitettuja muotoja, huomaa puuttuvan tai ylimääräisen kirjaimen ja värittää oikein kirjoitetun sanan.", "Tunnistaa oikein kirjoitettu sana ja korjata virhe."],
  'G1-510': ["Oppilas kirjoittaa kortin tai kirjeen, jossa on tervehdys, muutama virke ja oma nimi, ja näkee, mihin kohtaan osoite kirjoitetaan.", "Kirjoittaa postikortti, jossa on tervehdys ja nimi."],
};
const LETTERS = ['G1-710', 'G1-711', 'G1-714', 'G1-716', 'G1-719', 'G1-720', 'G1-724', 'G1-725'];
// G1-581 and G1-582 name no onlyLocales, so the loader counts Finnish as printed, but there was no Finnish text. The other four had a
// Finnish page that was never published: words with letters the class has not met, mistakes no Finnish child makes, five equal copies.
const REPLACES = new Set(['G1-581', 'G1-582', 'G1-495', 'G1-519', 'G1-552', 'G1-510']);
// every page of the batch is a 1. luokka page, also where the type carries another grade's number
const chain = (id) => (spec) => ({
  ...(spec.themeAxis && spec.themeAxis.applicable ? { levelSetThemeless: true } : {}),
  skillSentence: { ...(spec.skillSentence || {}), fi: { full: SKILL[id][0], short: SKILL[id][1] } }, ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), fi: '6-8' },
  // story-writing is a maker word, not a catalogue category (topics-taxonomy.json): the postcard goes where the other writing pages are
  ...(id === 'G1-510' ? { exerciseType: 'picture-writing' } : {}),
});
const entry = (id, build) => [id, { build, ...(REPLACES.has(id) ? { replaces: true } : {}), verify: X.verifyAll, levelSetWords: X.levelSetWords, chain: chain(id) }];
module.exports = Object.fromEntries([
  ...LETTERS.map((id, i) => entry(id, (args, ctx) => L.build(i + 1, args, ctx))),
  ...SIVUT.flatMap((M) => Object.keys(M.PAGES).filter((id) => SKILL[id]).map((id) => entry(id, (args, ctx) => M.build(id, args, ctx)))),
]);
