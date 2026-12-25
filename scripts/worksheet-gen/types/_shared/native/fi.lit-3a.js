/**
 * fi.lit-3a.js: the Finnish pages of 45 worksheet types for 3. luokka, äidinkieli ja kirjallisuus, units 1 to 8 (Batch fi-lit-3a, Daily
 * Teaching System, 2026-12-24). Written in Finnish, no text is translated:
 *   _fi-lit-3a-sivut-a.js  reading a book            _fi-lit-3a-sivut-e.js  writing a story
 *   _fi-lit-3a-sivut-b.js  reading strategies        _fi-lit-3a-sivut-f.js  tales and authors
 *   _fi-lit-3a-sivut-c.js  nouns and adjectives      _fi-lit-3a-sivut-g.js  spelling
 *   _fi-lit-3a-sivut-d.js  verbs, word classes
 * The words and texts stand in data/literacy/fi-lit-3a-*.js. The gate is qa/verify-fi-lit-3a.js. New types: _fi-lit-3a-uudet.js.
 */
'use strict';
const X = require('./_fi-lit-2-kit.js');
const SIVUT = 'abcdefg'.split('').map((k) => require('./_fi-lit-3a-sivut-' + k + '.js'));
/** the description of the page (120 to 170 characters) and its short goal */
const SKILL = {
  'G3-676': ["Oppilas tutkii kirjojen nimiä ja takakansia, päättelee niistä kirjan lajin ja aiheen ja valitsee itselleen kirjan, jota jaksaa lukea.", "Itselle sopivan kirjan valinta nimen ja takakannen avulla"],
  'G3-269': ["Oppilas löytää kirjan sen selässä olevan tarran avulla: kertomuksen tekijän sukunimen kirjaimista ja tietokirjan luokan numerosta.", "Kirjan löytäminen tekijän nimen ja luokan numeron avulla"],
  'G3-737': ["Oppilas harjoittelee ääneen lukemista: hän pitää tauot oikeissa kohdissa ja muuttaa ääntään sen mukaan, kuka puhuu ja miltä hänestä tuntuu.", "Ääneen lukeminen sopivin tauoin ja tilanteeseen sopivalla äänellä"],
  'G3-738': ["Oppilas vastaa kertomusta koskeviin kysymyksiin, osoittaa vastauksen tekstistä ja päättelee vihjeistä asioita, joita ei ole kirjoitettu.", "Vastauksen etsiminen tekstistä ja päättely vihjeiden avulla"],
  'G3-739': ["Oppilas seuraa päähenkilön tunteita kertomuksen alussa, keskellä ja lopussa ja löytää teot ja sanat, joista tunteet voi päätellä.", "Päähenkilön tunteiden päättely hänen teoistaan ja sanoistaan"],
  'G3-740': ["Oppilas kertoo, mistä kertomus kertoo ja mitä se haluaa sanoa, ja perustelee teeman tekstin kohdalla, josta se näkyy parhaiten.", "Kertomuksen aiheen ja teeman erottaminen toisistaan"],
  'G3-678': ["Oppilas valmistautuu kirjakeskusteluun: hän kirjoittaa, mistä piti, mitä jäi ihmettelemään ja mitä teksti toi mieleen, ja kuuntelee muita.", "Omien ajatusten kertominen luetusta ja muiden kuunteleminen"],
  'G3-741': ["Oppilas lukee kokonaisen kirjan, kirjoittaa luvuista lyhyesti, mitä tapahtui ja mitä hän ajatteli, ja jakaa ajatuksensa lukupiirissä.", "Lukupäiväkirjan pitäminen ja lukupiiriin osallistuminen"],
  'G3-670': ["Oppilas palauttaa mieleen, mitä jo tietää aiheesta, ja tarkistaa tekstistä, mikä piti paikkansa, mitä uutta selvisi ja mikä jäi auki.", "Omien tietojen ja kysymysten kokoaminen ennen lukemista"],
  'G3-671': ["Oppilas etsii tietotekstin kappaleista tärkeimmät sanat ja vastaa niiden avulla kysymykseen tai tiivistää koko tekstin lyhyesti.", "Tärkeimpien sanojen löytäminen tietotekstin kappaleista"],
  'G3-672': ["Oppilas löytää tietotekstin jokaisesta kappaleesta asian, josta koko kappale kertoo, ja erottaa sen esimerkeistä ja yksityiskohdista.", "Kappaleen ydinasian erottaminen yksityiskohdista"],
  'G3-003': ["Oppilas kokoaa tekstin tärkeät sanat miellekartan haaroihin ja kertoo sitten aiheesta muille omin sanoin pelkän kartan avulla.", "Miellekartan tekeminen ja aiheesta kertominen sen avulla"],
  'G3-973': ["Oppilas päättelee tietotekstin vieraan sanan merkityksen lukemalla, mitä sen ympärillä sanotaan, ennen kuin hän avaa sanakirjan.", "Vieraan sanan merkityksen päättely lähellä olevista virkkeistä"],
  'G3-501': ["Oppilas etsii tietotekstistä, miksi jotakin tapahtuu ja mitä siitä seuraa, ja yhdistää syyn ja seurauksen sanoilla koska ja siksi.", "Syyn ja seurauksen yhdistäminen sanoilla koska ja siksi"],
  'G3-442': ["Oppilas ryhmittelee sanoja yläkäsitteen alle, järjestää ne laajimmasta tarkimpaan ja selittää sanan yläkäsitteen avulla.", "Sanojen ryhmittely ja selittäminen yläkäsitteen avulla"],
  'G3-548': ["Oppilas erottaa faktan, jonka voi tarkistaa, mielipiteestä ja huomaa tekstistä sanat, jotka paljastavat kirjoittajan mielipiteen.", "Tarkistettavan faktan erottaminen mielipiteestä"],
  'G3-151': ["Oppilas taivuttaa substantiivia yksikössä ja monikossa ja valitsee virkkeeseen muodon, joka kertoo, onko omistajia yksi vai monta.", "Substantiivin taivuttaminen yksikössä ja monikossa"],
  'G3-984': ["Oppilas muodostaa substantiiveista adjektiiveja, jotka kertovat, että jotakin on tai että se puuttuu, kuten pilvinen ja pilvetön.", "Adjektiivien muodostaminen substantiiveista johtimilla"],
  'G2-486': ["Oppilas huomaa, että adjektiivi saa saman muodon kuin substantiivi, johon se kuuluu, ja taivuttaa sanaparin oikein virkkeessä.", "Adjektiivin taivuttaminen samaan muotoon kuin substantiivi"],
  'G3-657': ["Oppilas muodostaa adjektiivien vertailumuodot, myös poikkeavat kuten hyvä, parempi, paras, ja käyttää niitä, kun hän vertaa asioita.", "Adjektiivien vertailumuotojen muodostaminen ja käyttö"],
  'G1-063': ["Oppilas muuttaa myönteisen lauseen kielteiseksi ja takaisin ja valitsee kieltosanan sen mukaan, kuka tekee: en, et, ei, emme, ette tai eivät.", "Kielteisen lauseen muodostaminen oikealla kieltosanalla"],
  'G3-654': ["Oppilas erottaa preesensin ja imperfektin toisistaan ja kirjoittaa verbin siinä aikamuodossa, jonka virkkeen muut sanat paljastavat.", "Preesensin ja imperfektin erottaminen ja kirjoittaminen"],
  'G3-060': ["Oppilas siirtää lyhyen tarinan preesensistä imperfektiin, muuttaa kaikki verbit ja huomaa muutkin sanat, joiden pitää vaihtua.", "Tarinan siirtäminen preesensistä imperfektiin"],
  'G3-743': ["Oppilas tunnistaa tekstistä substantiivit, adjektiivit, verbit, numeraalit ja pronominit ja huomaa, että sama sana voi kuulua kahteen luokkaan.", "Viiden sanaluokan tunnistaminen tekstistä"],
  'G3-454': ["Oppilas päättelee keksityn sanan sanaluokan sen päätteestä ja paikasta lauseessa ja taivuttaa sanaa niin kuin oikeaa sanaa.", "Sanaluokan päättely päätteestä ja sanan paikasta"],
  'G3-744': ["Oppilas tuntee kolme tapaa aloittaa tarina, vuorosanan, toiminnan ja paikan kuvauksen, ja kirjoittaa aloituksen, joka herättää kysymyksiä.", "Kiinnostavan aloituksen kirjoittaminen kolmella tavalla"],
  'G3-745': ["Oppilas kuvailee tarinan paikkaa kertomalla, mitä siellä näkee, kuulee, haistaa ja tuntee, niin että lukija voi kuvitella olevansa siellä.", "Tarinan paikan kuvaileminen usean aistin avulla"],
  'G3-748': ["Oppilas suunnittelee, kuka, missä, milloin ja mikä pulma tarinassa on, ja kirjoittaa suunnitelman avulla tarinan, jossa on käännekohta ja loppu.", "Tarinan suunnitteleminen ja kirjoittaminen suunnitelman avulla"],
  'G3-746': ["Oppilas käyttää tarinassa erilaisia aikaa kertovia sanoja, jotta lukija tietää, mitä tapahtuu ensin, samaan aikaan, yllättäen ja lopuksi.", "Aikaa kertovien sanojen vaihteleva käyttö tarinassa"],
  'G3-004': ["Oppilas jakaa tekstin kappaleisiin niin, että jokaisessa kappaleessa on yksi asia, ja keksii kappaleille sopivat väliotsikot.", "Tekstin jakaminen kappaleisiin asioiden mukaan"],
  'G3-837': ["Oppilas tunnistaa lopetuksen, joka palaa tarinan alun pulmaan, ja kirjoittaa itse lopetuksen, joka vastaa lukijan kysymyksiin.", "Tarinan alkuun ja pulmaan liittyvän lopetuksen kirjoittaminen"],
  'G3-749': ["Oppilas muokkaa tekstiä kolmella keinolla: hän lisää tarkan tiedon, poistaa turhan sanan ja vaihtaa mitäänsanomattoman sanan osuvampaan.", "Tekstin parantaminen lisäämällä, poistamalla ja vaihtamalla"],
  'G3-750': ["Oppilas antaa toisen tarinasta palautetta, joka on ystävällistä ja tarkkaa: kaksi asiaa, jotka toimivat, ja yksi idea, joka auttaa eteenpäin.", "Tarkan ja ystävällisen palautteen antaminen toisen tekstistä"],
  'G3-751': ["Oppilas tunnistaa kansansadun sen piirteistä: tutusta aloituksesta ja lopetuksesta, luvusta kolme, hyvästä ja pahasta sekä taiasta.", "Kansansadun piirteiden löytäminen satua lukemalla"],
  'G3-979': ["Oppilas erottaa taikasadun, eläinsadun ja paikallistarinan toisistaan ja perustelee vastauksensa sillä, mitä tarinassa tapahtuu.", "Taikasadun, eläinsadun ja paikallistarinan erottaminen"],
  'G3-752': ["Oppilas lukee eri maissa kerrottuja satuja, vertaa niiden henkilöitä ja pulmia ja kertoo omin sanoin, mitä kukin satu haluaa sanoa.", "Eri maiden satujen lukeminen ja vertaaminen"],
  'G3-753': ["Oppilas valitsee tutun sadun, muuttaa sen henkilöitä, tapahtumia tai paikkaa ja kirjoittaa muutosten avulla kokonaan uuden sadun.", "Uuden sadun kirjoittaminen tutun sadun pohjalta"],
  'G3-684': ["Oppilas erottaa kertomuksen, runon ja näytelmän ja puhuu niiden osista sanoilla luku, säkeistö, säe, kohtaus ja repliikki.", "Kertomuksen, runon ja näytelmän osien nimeäminen"],
  'G3-757': ["Oppilas tutustuu Sakari Topeliukseen ja Tove Janssoniin, vertaa heitä tietojen avulla ja etsii tietoa kirjailijasta, joka kirjoittaa nyt.", "Kahden lastenkirjailijan vertaaminen ja tiedon etsiminen"],
  'G3-770': ["Oppilas kirjoittaa oikein tavallisia sanoja, joissa tehdään usein virheitä, kuten enää, yhtäkkiä, ennen kuin, sen takia ja sitä paitsi.", "Usein väärin kirjoitettujen tuttujen sanojen kirjoittaminen"],
  'G3-154': ["Oppilas huomaa, miten sanan keskellä olevat k, p ja t lyhenevät, vaihtuvat tai häviävät, kun sana taipuu, ja kirjoittaa muodot oikein.", "Sanan keskellä muuttuvien kirjainten kirjoittaminen oikein"],
  'G3-441': ["Oppilas jakaa yhdyssanoja osiin, huomaa, milloin alkuosa loppuu n-kirjaimeen, ja selittää, että viimeinen osa kertoo, mistä on kyse.", "Yhdyssanan osien tutkiminen ja sanan kirjoittaminen yhteen"],
  'G3-769': ["Oppilas kirjoittaa nimet isolla alkukirjaimella ja viikonpäivät, kuukaudet, juhlat, kielten nimet ja kansalaisuudet pienellä.", "Ison ja pienen alkukirjaimen valinta nimissä ja muissa sanoissa"],
  'G3-103': ["Oppilas kuuntelee virkkeen loppuun, kirjoittaa sen muistista ja tarkistaa itse alkukirjaimen, lopetusmerkin, pitkät äänteet ja yhdyssanat.", "Kuullun virkkeen kirjoittaminen ja tarkistaminen itse"],
  'G3-668': ["Oppilas lukee tekstin neljä kertaa ja etsii joka kierroksella vain yhdenlaisia virheitä: lopetusmerkkejä, alkukirjaimia, kirjaimia tai yhdyssanoja.", "Oman tekstin tarkistaminen neljällä kierroksella"],
  'G2-485': ["Oppilas taivuttaa verbejä tekijän mukaan ja kirjoittaa muodot, jotka sopivat sanoihin me, te ja he, sekä yksikön että monikon tekijöille.", "Verbin taivuttaminen tekijän mukaan yksikössä ja monikossa"],
};
// these name no onlyLocales, so the loader counts Finnish as printed; the lesson of 3. luokka needs a page with Finnish rules and texts
const REPLACES = new Set(['G2-486', 'G3-501', 'G3-548']);
// the types whose own Finnish page stands in types/g3 (G3-013 to G3-017)
const NEW = new Set(require('./_fi-lit-3a-uudet.js').IDS);
// a type with picture themes in other languages: the Finnish copies name no theme (enumerate.js)
const skill = (full, short) => (spec) => ({ ...(spec.themeAxis && spec.themeAxis.applicable ? { levelSetThemeless: true } : {}), skillSentence: { ...(spec.skillSentence || {}), fi: { full, short } }, ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), fi: '8-10' } });
const entry = (id, build) => [id, { build, ...(REPLACES.has(id) ? { replaces: true } : {}), verify: X.verifyAll, levelSetWords: X.levelSetWords, chain: skill(...SKILL[id]) }];
module.exports = {
  ...Object.fromEntries(SIVUT.flatMap((M) => Object.keys(M.PAGES).filter((id) => !NEW.has(id)).map((id) => entry(id, (args, ctx) => M.build(id, args, ctx))))),
  'G2-485': { chain: skill(...SKILL['G2-485']) },   // the verb table prints Finnish already (data/grammar/grammar-tables.js)
};
