/**
 * fi.lit-3b.js: the Finnish pages of 53 worksheet types for 3. luokka, äidinkieli ja kirjallisuus, units 9 to 17 (Batch fi-lit-3b, Daily
 * Teaching System, 2026-12-25). Written in Finnish, no text is translated:
 *   _fi-lit-3b-sivut-a.js  punctuation, dialogue      _fi-lit-3b-sivut-f.js  parts of words, dictionary, old and new words
 *   _fi-lit-3b-sivut-b.js  Kalevala, spells, sayings  _fi-lit-3b-sivut-g.js  letters, reviews, opinions, instructions
 *   _fi-lit-3b-sivut-c.js  poems, comics, plays       _fi-lit-3b-sivut-h.js  writing on a computer, messages, sources, handwriting
 *   _fi-lit-3b-sivut-d.js  finding facts, fact texts  _fi-lit-3b-sivut-i.js  spoken Finnish, dialects, languages, looking back
 *   _fi-lit-3b-sivut-e.js  talking and listening
 * The words and texts stand in data/literacy/fi-lit-3b-*.js. The gate is qa/verify-fi-lit-3b.js. New types: _fi-lit-3b-uudet.js.
 */
'use strict';
const X = require('./_fi-lit-2-kit.js');
const SIVUT = 'abcdefghi'.split('').map((k) => require('./_fi-lit-3b-sivut-' + k + '.js'));
/** the description of the page (120 to 170 characters) and its short goal */
const SKILL = {
  'G3-767': ["Oppilas aloittaa virkkeen isolla alkukirjaimella, lopettaa sen pisteeseen, kysymysmerkkiin tai huutomerkkiin ja tarkistaa oman tekstinsä.", "Virkkeen aloittaminen ja lopettaminen oikealla merkillä"],
  'G3-768': ["Oppilas merkitsee pilkut luettelon osien väliin, jättää pilkun pois sanojen ja, sekä ja tai edestä ja kirjoittaa omia luetteloita virkkeinä.", "Pilkkujen merkitseminen luettelon osien väliin"],
  'G3-156': ["Oppilas merkitsee pilkun päälauseen ja sivulauseen väliin, kun sivulause alkaa sanalla että, koska, jos, kun, jotta tai vaikka.", "Pilkun merkitseminen päälauseen ja sivulauseen väliin"],
  'G3-747': ["Oppilas kirjoittaa henkilöiden puheen vuorosanoiksi lainausmerkkeihin ja aloittaa uuden puhujan vuorosanan aina uudelta riviltä.", "Vuorosanojen kirjoittaminen lainausmerkkeihin omille riveilleen"],
  'G3-664': ["Oppilas kirjoittaa johtolauseen vuorosanan eteen tai perään, valitsee oikean välimerkin ja löytää sanoi-verbin tilalle tarkemman verbin.", "Johtolauseen kirjoittaminen vuorosanan eteen ja perään"],
  'G3-971': ["Oppilas valitsee kahden lauseen väliin sanan koska, mutta, joten tai vaikka ja huomaa, kertooko se syystä, seurauksesta vai vastakohdasta.", "Lauseiden yhdistäminen sanoilla koska, mutta, joten ja vaikka"],
  'G3-970': ["Oppilas päättelee, mitä sananlasku tai sanonta tarkoittaa, huomaa eron sananmukaiseen merkitykseen ja käyttää sitä sopivassa tilanteessa.", "Sananlaskujen ja sanontojen merkityksen päättely"],
  'G3-157': ["Oppilas ratkaisee arvoituksia, huomaa, että samalla sanalla voi olla kaksi merkitystä, ja leikkii sanojen äänteillä ja kirjaimilla.", "Arvoitusten ratkaiseminen ja sanojen kaksoismerkitykset"],
  'G3-158': ["Oppilas löytää vanhasta kansanlaulusta säkeistöt, säkeet ja riimit, selittää vanhoja sanoja ja kirjoittaa lauluun omia säkeitä.", "Säkeistön, säkeen ja riimin löytäminen kansanlaulusta"],
  'G3-755': ["Oppilas löytää runosta riimit, toiston ja vertauksen, kertoo, missä kaksi verrattua asiaa ovat samanlaisia, ja käyttää keinoja itse.", "Riimin, toiston ja vertauksen löytäminen runosta"],
  'G3-756': ["Oppilas kerää aistihavaintoja, kirjoittaa niistä oman runon valitsemassaan muodossa, muokkaa sitä ja lukee valmiin runon muille ääneen.", "Oman runon kirjoittaminen aistihavainnoista"],
  'G3-758': ["Oppilas tunnistaa sarjakuvan ruudut, puhekuplat, ajatuskuplat ja äänitehosteet, erottaa yleiskuvan lähikuvasta ja käyttää keinoja itse.", "Puhekuplan, ajatuskuplan ja äänitehosteen käyttäminen"],
  'G3-266': ["Oppilas valitsee eläinsadusta tärkeimmät hetket, päättää, mitä kuva ja mitä kupla kertoo, ja muuttaa sadun neljän ruudun sarjakuvaksi.", "Sadun tärkeimpien hetkien kertominen sarjakuvana"],
  'G3-688': ["Oppilas näyttää kohtauksen asennolla ja ilmeellä ilman puhetta ja liikettä ja päättelee toisten kuvista, mitä tarinassa tapahtuu.", "Kohtauksen näyttäminen asennolla ja ilmeellä"],
  'G3-689': ["Oppilas lukee näytelmää roolissa, noudattaa suluissa olevia ohjeita, suunnittelee äänensä ja liikkeensä ja esittää kohtauksen ryhmän kanssa.", "Näytelmän lukeminen ja esittäminen roolissa"],
  'G3-783': ["Oppilas tekee julisteen, josta näkee heti, mikä tapahtuu, missä ja milloin, valitsee houkuttelevan otsikon ja jättää julisteeseen tilaa.", "Selvän ja houkuttelevan julisteen tekeminen tapahtumasta"],
  'G3-687': ["Oppilas valitsee itselleen tärkeän tekstin, harjoittelee sitä monta kertaa ja lukee sen muille taukojen, äänensävyjen ja katseen avulla.", "Oman tekstin harjoitteleminen ja lukeminen yleisölle"],
  'G3-760': ["Oppilas lukee lyhyen tietotekstin väliotsikoiden avulla, etsii vastaukset tekstistä ja erottaa, mitä siinä kerrotaan ja mitä ei.", "Vastausten etsiminen tietotekstistä ja väitteiden vertaaminen"],
  'G3-761': ["Oppilas löytää tietokirjasta sopivan luvun sisällysluettelosta ja yksittäisen tiedon hakemistosta ja päättää, kumpi auttaa nopeammin.", "Tiedon löytäminen sisällysluettelon ja hakemiston avulla"],
  'G3-762': ["Oppilas valitsee kysymyksestä tärkeimmät sanat, kirjoittaa ne perusmuodossa, rajaa hakua ja päättelee osumien kuvauksista, minkä avaa.", "Hakusanojen valitseminen ja hakutulosten arviointi"],
  'G3-763': ["Oppilas päättelee, haluaako teksti tiedottaa, viihdyttää vai vaikuttaa, ja katsoo tekijästä ja päiväyksestä, voiko tekstiin luottaa.", "Tekstin tekijän ja tavoitteen päättely vihjeistä"],
  'G3-764': ["Oppilas poimii tietotekstistä avainsanat, merkitsee lähteeksi tekstin nimen ja vuoden ja kertoo asian muistiinpanojen avulla omin sanoin.", "Avainsanojen poimiminen ja lähteen merkitseminen"],
  'G3-765': ["Oppilas lukee tietoa taulukosta ja pylväsdiagrammista, vertaa lukuja, piirtää itse diagrammin ja kertoo sanoin, mitä luvut näyttävät.", "Taulukon ja pylväsdiagrammin lukeminen ja selittäminen"],
  'G3-683': ["Oppilas kirjoittaa avoimia kysymyksiä, joihin ei voi vastata vain kyllä tai ei, pyytää haastatteluun luvan ja kertoo vastauksista muille.", "Avointen kysymysten kirjoittaminen haastatteluun"],
  'G3-766': ["Oppilas kirjoittaa muistiinpanojen avulla oman tietotekstin, jossa on otsikko, kappaleet ja lähde, eikä kopioi virkkeitä kirjasta.", "Tietotekstin kirjoittaminen muistiinpanoista omin sanoin"],
  'G3-773': ["Oppilas erottaa perustelun pelkästä tiedosta, sanoo mielipiteensä, perustelee sen niin, että muut ymmärtävät miksi, ja vastaa toiselle puolelle.", "Oman mielipiteen sanominen ja perusteleminen"],
  'G3-005': ["Oppilas osallistuu ryhmän keskusteluun kysymällä, kommentoimalla ja jatkamalla toisen ajatusta, odottaa vuoroaan ja auttaa muita pääsemään mukaan.", "Keskusteluun osallistuminen kysymällä ja jatkamalla"],
  'G3-774': ["Oppilas näyttää kuunnelleensa: hän sanoo toisen kertoman asian omin sanoin, tarkistaa, ymmärsikö oikein, ja esittää jatkokysymyksen.", "Toisen kertoman asian toistaminen omin sanoin"],
  'G3-976': ["Oppilas kuuntelee aikuisen lukeman lyhyen tekstin, erottaa ydinasian yksityiskohdista ja tiivistää kuulemansa yhteen omaan virkkeeseen.", "Ydinasian erottaminen kuullusta tekstistä"],
  'G3-775': ["Oppilas seuraa reittiohjetta kartalla, käyttää sanoja oikealle, vasemmalle ja suoraan ja neuvoo itse tien askel askeleelta.", "Reittiohjeen seuraaminen ja tien neuvominen"],
  'G3-776': ["Oppilas valitsee esitelmään aiheen, järjestyksen, avainsanat ja kuvan ja tekee lapun, jonka avulla voi puhua eikä vain lukea ääneen.", "Esitelmän suunnitteleminen avainsanojen ja kuvan avulla"],
  'G3-777': ["Oppilas pitää esitelmän niin, että ääni kuuluu ja katse kohtaa kuulijat, keksii keinon hankalaan hetkeen ja antaa muille palautetta.", "Esitelmän pitäminen selvällä äänellä ja palautteen antaminen"],
  'G3-778': ["Oppilas huomaa, että äänensävy, painotus ja tauot muuttavat saman lauseen merkitystä, ja kokeilee eri tapoja sanoa lause ääneen.", "Äänensävyn ja painotuksen vaikutus lauseen merkitykseen"],
  'G3-450': ["Oppilas erottaa sanasta vartalon, uuden sanan tekevän johtimen ja taivutuspäätteen ja huomaa, syntyykö uusi sana vai saman sanan muoto.", "Vartalon, johtimen ja päätteen erottaminen sanasta"],
  'G3-972': ["Oppilas järjestää sanat aakkosiin kolmannen kirjaimen mukaan, kun kaksi ensimmäistä ovat samat, ja muistaa aakkosten loput kirjaimet å, ä ja ö.", "Sanojen järjestäminen kolmannen kirjaimen mukaan"],
  'G3-772': ["Oppilas löytää sanakirjasta hakusanan perusmuodon avulla, lukee siitä taivutuksen, merkityksen ja esimerkin ja kirjoittaa omia selityksiä.", "Hakusanan löytäminen ja sana-artikkelin lukeminen"],
  'G3-113': ["Oppilas tutustuu sanoihin, joita enää harvoin kuulee, ja huomaa, että uusia sanoja syntyy ja vanhoja jää pois, kun elämä muuttuu.", "Vanhojen ja uusien sanojen merkityksen vertaaminen"],
  'G3-779': ["Oppilas kirjoittaa kohteliaan kirjeen, jossa on tervehdys, esittely, selvä asia ja lopputervehdys, ja muistaa, ettei lukija tunne häntä.", "Kohteliaan kirjeen kirjoittaminen tuntemattomalle aikuiselle"],
  'G3-704': ["Oppilas valitsee sanat lukijan mukaan, kirjoittaa ystävälle rennosti ja tuntemattomalle kohteliaasti ja miettii, mitä lukijan pitää tietää.", "Viestin sanojen muuttaminen lukijan mukaan"],
  'G3-780': ["Oppilas kirjoittaa lukemastaan kirjasta lyhyen arvostelun: kertoo juonen paljastamatta loppua, perustelee mielipiteensä ja suosittelee kirjaa.", "Lyhyen kirja-arvostelun kirjoittaminen perusteluineen"],
  'G3-694': ["Oppilas kirjoittaa mielipidekirjoituksen, jossa on selvä mielipide, kaksi erilaista perustelua, vastaus toiselle puolelle ja lopetus.", "Mielipidekirjoituksen kirjoittaminen perustelujen avulla"],
  'G3-705': ["Oppilas kuvailee esineen muodon, värin, materiaalin ja tuntomerkin niin tarkasti, että omistaja tai pari tunnistaa sen monen muun joukosta.", "Esineen tarkka kuvaileminen tuntomerkkien avulla"],
  'G3-706': ["Oppilas kirjoittaa ohjeen, jossa tarvikkeet ovat ensin ja vaiheet oikeassa järjestyksessä käskymuodossa, ja testaa ohjetta parin kanssa.", "Selvän ohjeen kirjoittaminen vaihe vaiheelta"],
  'G3-703': ["Oppilas kirjoittaa uutisen, jonka alku kertoo tärkeimmän: mitä tapahtui, missä ja milloin, ja erottaa tiedon mielipiteestä.", "Uutisen kirjoittaminen: tärkein asia ensin"],
  'G3-781': ["Oppilas kirjoittaa tekstin koneella, tallentaa sen, siirtää ja poistaa virkkeitä ja tarkistaa itse senkin, mitä oikoluku ei huomaa.", "Tekstin kirjoittaminen ja muokkaaminen koneella"],
  'G3-784': ["Oppilas miettii ennen julkaisemista, kuka tekstin voi lukea, jättää pois yksityiset asiat ja kirjoittaa niin, että teksti sopii kaikille.", "Lukijoiden ajatteleminen ennen verkkoon kirjoittamista"],
  'G3-816': ["Oppilas huomaa, että viestistä puuttuvat ääni ja ilmeet, keksii viestille kaksi tulkintaa ja kirjoittaa vastauksen selvästi ja ystävällisesti.", "Selvän ja ystävällisen viestin kirjoittaminen"],
  'G3-459': ["Oppilas tarkistaa oman käsialansa: kirjainten koon, sanojen välit ja viivalla pysymisen, valitsee yhden harjoiteltavan asian ja kirjoittaa uudelleen.", "Oman käsialan tarkistaminen ja parantaminen"],
  'G3-782': ["Oppilas kirjoittaa lyhyen tekstin puhtaaksi selkeillä tekstauskirjaimilla, pitää kirjaimet samankokoisina ja jättää sanojen väliin tilaa.", "Lyhyen tekstin kirjoittaminen puhtaaksi tekstaten"],
  'G3-707': ["Oppilas huomaa, miten puhekieli ja kirjakieli eroavat toisistaan, muuttaa lauseita kirjakielelle ja valitsee tilanteeseen sopivan tavan.", "Puhekielen ja kirjakielen erottaminen ja käyttäminen"],
  'G3-262': ["Oppilas tietää, että suomea puhutaan eri paikoissa eri tavoin, vertaa murteiden sanoja kirjakieleen ja arvostaa jokaista puhetapaa.", "Murteiden sanojen vertaaminen kirjakieleen"],
  'G3-986': ["Oppilas vertaa samaa sanaa englanniksi, ruotsiksi, venäjäksi, arabiaksi ja somaliksi ja tuo mukaan sanoja kielistä, joita luokassa osataan.", "Saman sanan vertaaminen kuudella kielellä"],
  'G3-690': ["Oppilas katsoo taaksepäin kulunutta vuotta: mitä hän osaa äidinkielessä, mikä tuntuu varmalta ja mitä hän haluaa vielä harjoitella.", "Oman oppimisen arviointi oppimiskartan avulla"],
};
// the types whose own Finnish page stands in types/g3 (G3-018, 019, 020, 045, 047)
const NEW = new Set(require('./_fi-lit-3b-uudet.js').IDS);
const skill = (full, short) => (spec) => ({ skillSentence: { ...(spec.skillSentence || {}), fi: { full, short } }, ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), fi: '8-10' } });
const entry = (id, build) => [id, { build, verify: X.verifyAll, levelSetWords: X.levelSetWords, chain: skill(...SKILL[id]) }];
module.exports = Object.fromEntries(SIVUT.flatMap((M) => Object.keys(M.PAGES).filter((id) => !NEW.has(id)).map((id) => entry(id, (args, ctx) => M.build(id, args, ctx)))));
