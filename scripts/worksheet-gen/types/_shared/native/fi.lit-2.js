/**
 * fi.lit-2.js: the Finnish pages of 76 worksheet types for 2. luokka, äidinkieli ja kirjallisuus (Batch fi-lit-2, Daily Teaching
 * System, 2026-12-24). Written in Finnish, no text is translated:
 *   _fi-lit-2-sivut-a.js  reading strategies            _fi-lit-2-sivut-g.js  compounds, words with two meanings, adjectives
 *   _fi-lit-2-sivut-b.js  long and short, syllables     _fi-lit-2-sivut-h.js  facts, instructions, letters, messages
 *   _fi-lit-2-sivut-c.js  sentences                     _fi-lit-2-sivut-i.js  language, dialects, media, games
 *   _fi-lit-2-sivut-d.js  talking and listening         _fi-lit-2-sivut-j.js  fluent reading, goals
 *   _fi-lit-2-sivut-e.js  books, fairy tales, poems     _fi-lit-2-sivut-k.js  the workshop: puzzle, crosswords, a comic
 *   _fi-lit-2-sivut-f.js  stories, handwriting, copying   _fi-lit-2-sivut-l.js  the workshop: sentences, reading
 * The words and texts stand in data/literacy/fi-lit-2-*.js. The gate is qa/verify-fi-lit-2.js. New types: _fi-lit-2-uudet.js.
 */
'use strict';
const X = require('./_fi-lit-2-kit.js');
const SIVUT = 'abcdefghij'.split('').map((k) => require('./_fi-lit-2-sivut-' + k + '.js'));
const PAJAN = ['k', 'l'].map((k) => require('./_fi-lit-2-sivut-' + k + '.js'));
/** the description of the page (120 to 170 characters) and its short goal */
const SKILL = {
  'G2-710': ["Oppilas lukee yhteen kuuluvat sanat yhdellä kaarella, lukee tekstin monta kertaa ja huomaa, miten lukeminen sujuu joka kerralla paremmin.", "Sujuva lukeminen niin, että yhteen kuuluvat sanat luetaan ryhmänä"],
  'G2-711': ["Oppilas lukee tarinan alun, etsii siitä vihjeitä, miettii niiden avulla, mitä tapahtuu seuraavaksi, ja vertaa arvaustaan tarinan loppuun.", "Tapahtumien ennakointi tekstin vihjeiden avulla"],
  'G2-712': ["Oppilas kohtaa tekstissä harvinaisia sanoja ja selvittää niiden merkityksen lukemalla ympäriltä, katsomalla sanan osia tai kysymällä.", "Vieraan sanan merkityksen päättely ympäröivästä tekstistä"],
  'G2-713': ["Oppilas lukee kuvauksen, huomaa värejä, kokoa ja paikkaa kertovat sanat ja piirtää kuvan, jonka teksti saa hänet näkemään mielessään.", "Mielikuvien muodostaminen kuvailevasta tekstistä"],
  'G2-714': ["Oppilas vastaa kysymyksiin, joiden vastaus lukee tekstissä, ja kysymyksiin, joihin lukijan pitää päätellä vastaus sen perusteella, mitä hän lukee.", "Suorien vastausten löytäminen ja päättely lukemastaan"],
  'G2-715': ["Oppilas lukee lyhyen tarinan, selvittää, kuka siinä on, mitä tapahtuu ja miten käy, ja kertoo tärkeimmän asian muutamalla virkkeellä.", "Tarinan pääasian erottaminen yksityiskohdista"],
  'G2-654': ["Kaksi oppilasta lukee tekstin toisilleen, vaihtaa vuoroa, kuuntelee, kun toinen lukee, ja keskustelee yhdessä siitä, mitä luettiin.", "Ääneen lukeminen ja kuunteleminen parin kanssa"],
  'G2-703': ["Oppilas sanoo kuvien nimet ääneen, kuuntelee, onko vokaali lyhyt vai pitkä, ja löytää tavun, jossa pitkä vokaali kuuluu.", "Lyhyen ja pitkän vokaalin erottaminen kuuntelemalla"],
  'G2-704': ["Oppilas kuuntelee tavurajaa ja kirjoittaa sanoihin yhden tai kaksi kirjainta, kun äänne on m, n, r tai s: kana ja kannu, käsi ja kassi.", "Lyhyen ja pitkän konsonantin kirjoittaminen oikein"],
  'G2-706': ["Oppilas vertaa sanapareja, joissa yhden äänteen pituus muuttaa koko sanan, ja valitsee virkkeeseen sanan, joka sopii siihen.", "Merkityksen muuttuminen, kun äänne lyhenee tai pitenee"],
  'G2-709': ["Oppilas kirjoittaa sanelusta tuttuja sanoja ja virkkeitä ja tarkistaa, onko jokainen äänne kirjoitettu yhdellä vai kahdella kirjaimella.", "Sanojen kirjoittaminen kuulon mukaan ja niiden tarkistaminen"],
  'G3-445': ["Oppilas jakaa pitkän sanan tavurajasta, kun rivi loppuu kesken, kirjoittaa tavuviivan rivin loppuun ja jatkaa seuraavalla rivillä.", "Sanan jakaminen kahdelle riville tavurajasta"],
  'G2-725': ["Oppilas lukee virkkeen, huomaa kysymyssanan tai päätteen -ko, -kö ja kirjoittaa loppuun pisteen, kysymysmerkin tai huutomerkin.", "Oikean lopetusmerkin valinta virkkeen loppuun"],
  'G2-726': ["Oppilas erottaa ihmisten, eläinten ja paikkojen nimet tavallisista sanoista ja kirjoittaa nimet aina isolla alkukirjaimella.", "Ison alkukirjaimen käyttö tutuissa erisnimissä"],
  'G1-594': ["Oppilas yhdistää kaksi asiaa samaan virkkeeseen sanoilla ja, mutta, koska ja joten ja näyttää, mikä on syy ja mitä siitä seuraa.", "Virkkeiden yhdistäminen sopivalla sidesanalla"],
  'G2-892': ["Oppilas lisää lyhyeen virkkeeseen paikan, ajan ja tavan, vaihtaa osien järjestystä ja kuuntelee, mikä virke kuulostaa luontevalta.", "Tarkemman virkkeen rakentaminen kysymysten avulla"],
  'G2-727': ["Oppilas vastaa ryhmässä toisen ajatukseen, kertoo olevansa samaa tai eri mieltä, sanoo syyn ja kysyy lisää, niin että keskustelu jatkuu.", "Toisen ajatukseen vastaaminen ja lisää kysyminen"],
  'G2-657': ["Oppilas tutustuu neljään rooliin, jotka auttavat ryhmää: puheenjohtaja, kirjuri, aikavahti ja kannustaja, ja kokeilee yhtä niistä.", "Ryhmätyön rooleihin tutustuminen ja vastuun ottaminen"],
  'G2-728': ["Oppilas kertoo jotakin, mitä hänelle on tapahtunut, oikeassa järjestyksessä niin, että kuulija saa tietää, kuka, missä, milloin ja miten kävi.", "Tapahtuman kertominen järjestyksessä kuulijalle"],
  'G2-656': ["Oppilas lukee ensin kysymykset, kuuntelee opettajan lukeman tarinan kaksi kertaa ja vastaa kysymyksiin sen mukaan, mitä hän kuuli.", "Tarkka kuunteleminen, kun tehtävä on tiedossa etukäteen"],
  'G2-732': ["Oppilas kuuntelee ohjeita, piirtää niiden mukaan ja antaa sitten itse kaverille tarkkoja ohjeita: mitä, millainen ja missä.", "Suullisen ohjeen seuraaminen ja tarkan ohjeen antaminen"],
  'G2-731': ["Oppilas kuuntelee kaverin esityksen ja kertoo tarkasti, mistä hän piti, mitä hän oppi ja mitä hän haluaisi vielä tietää.", "Tarkan ja ystävällisen palautteen antaminen"],
  'G2-659': ["Oppilas vertaa käskyä ja pyyntöä, harjoittelee muotoja antaisitko, voisitko ja saisinko ja huomaa, että äänensävykin kertoo paljon.", "Kohteliaan ja selvän pyynnön muotoileminen"],
  'G2-181': ["Oppilas vertaa kahta tapaa sanoa sama asia, miettii, miltä sanat kuulijasta tuntuvat, ja kirjoittaa loukkaavan lauseen toisin.", "Sanojen vaikutuksen huomaaminen kuulijassa"],
  'G2-889': ["Oppilas lukee saman kansansadun kahdella tavalla kerrottuna, etsii kolme eroa ja kertoo sadun lopuksi kolmannella, omalla tavallaan.", "Kahden kertomuksen vertaaminen: samaa ja erilaista"],
  'G2-663': ["Oppilas tutustuu kirjaston lastenosastoon: kaunokirjat ovat sukunimen, tietokirjat aiheen mukaan, ja apua saa kysymällä.", "Kirjan löytäminen kirjastosta aiheen tai kirjailijan mukaan"],
  'G2-665': ["Oppilas täyttää lukupäiväkirjaa: päivä, kirjan nimi, sivut, kasvot, jotka kertovat mielipiteen, ja yksi oma ajatus luetusta.", "Lukemisen merkitseminen muistiin ja oma ajatus"],
  'G2-716': ["Oppilas etsii kirjan kannesta tekijöiden nimet ja oppii, mitä työtä kirjailija, kuvittaja, kääntäjä ja kustantaja tekevät.", "Kirjan tekijöihin tutustuminen kannen avulla"],
  'G2-666': ["Oppilas lukee kansansadun ja etsii siitä tuntomerkkejä: Olipa kerran, puhuva eläin, taika, luku kolme ja Sen pituinen se.", "Sadun tunnistaminen aloituksesta, taiasta ja lopetuksesta"],
  'G2-982': ["Oppilas valitsee satuhahmolle sopivan äänen, vauhdin ja liikkeen, lukee repliikkejä ja esittää pienen kohtauksen parin kanssa.", "Hahmon esittäminen äänellä ja liikkeellä"],
  'G2-674': ["Oppilas lukee uuden runon, laskee säkeet ja säkeistöt, etsii riimiparit ja kirjoittaa lopuksi itse säkeistön, jossa on riimi.", "Runon rakenteen löytäminen: säe, säkeistö ja riimi"],
  'G2-768': ["Oppilas kuuntelee, miten runo soi: yksi säe palaa monta kertaa, sanat rimmaavat, ja rytmi alkaa aina sanan ensimmäisestä tavusta.", "Runon rytmin, riimin ja toiston kuuleminen"],
  'G2-675': ["Oppilas opettelee lyhyen talvirunon ulkoa kuvien, riimien ja toiston avulla ja lausuu sen kaverille tai pienelle ryhmälle.", "Lyhyen runon opetteleminen ulkoa ja lausuminen"],
  'G2-733': ["Oppilas lukee pienen tarinan, löytää siitä alun, tapahtuman ja lopun ja kirjoittaa tarinalle oman lopun tai kokonaan uuden tarinan.", "Tarinan kolmen osan löytäminen ja lopun kirjoittaminen"],
  'G2-734': ["Oppilas erottaa ulkonäön ja luonteen, etsii teon, josta luonne näkyy, ja kuvailee oman keksityn henkilön niin, että muut arvaavat.", "Keksityn henkilön ulkonäön ja luonteen kuvaileminen"],
  'G2-735': ["Oppilas suunnittelee tarinan kartalle ennen kirjoittamista: kuka siinä on, missä ja milloin ollaan, mikä on pulma ja miten se ratkeaa.", "Tarinan suunnitteleminen tukisanoilla kartalle"],
  'G2-736': ["Oppilas kirjoittaa oman tarinan, jossa on alku, tapahtuma ja loppu, ja käyttää aikasanoja eräänä päivänä, yhtäkkiä ja lopulta.", "Kolmiosaisen tarinan kirjoittaminen aikasanoilla"],
  'G2-737': ["Oppilas lukee tekstinsä kaverille, kuuntelee, mistä kaveri piti ja mitä hän kysyi, ja korjaa tekstin tarkistuslistan avulla.", "Oman tekstin parantaminen palautteen ja listan avulla"],
  'G2-929': ["Oppilas kokeilee erilaisia kyniä ja katsoo käsialastaan kolme asiaa: kirjainten koko, sanaväli ja se, että kirjaimet ovat viivalla.", "Oman käsialan tarkistaminen: koko, väli ja viiva"],
  'G2-642': ["Oppilas jäljentää sanaryhmiä viidessä vaiheessa: lue, muista, peitä, kirjoita ja tarkista. Mukana on paljon pitkiä äänteitä.", "Sanaryhmien jäljentäminen muistista ja tarkistaminen"],
  'G2-920': ["Oppilas harjoittelee sanoja, joissa on pitkä äänne, äng-äänne tai h ennen konsonanttia, ja sanelee omat sanansa parin kanssa.", "Vaikeiden sanojen harjoitteleminen parin kanssa"],
  'G2-180': ["Oppilas kuuntelee lyhyitä virkkeitä, kirjoittaa ne muistista ja tarkistaa: yksi vai kaksi kirjainta, nk vai ng, iso alkukirjain, piste.", "Kuullun virkkeen kirjoittaminen ja itse tarkistaminen"],
  'G2-919': ["Oppilas kirjoittaa korjatun tekstin puhtaaksi: otsikko ylimmäksi, marginaali vapaaksi ja sanojen väliin tyhjää, niin että lukija jaksaa.", "Korjatun tekstin kirjoittaminen siististi puhtaaksi"],
  'G3-449': ["Oppilas huomaa, että yhdyssanan viimeinen osa kertoo, mikä asia on kyseessä: lautapeli on peli ja pelilauta on lauta, jolla pelataan.", "Yhdyssanan osien ja merkityksen tutkiminen"],
  'G2-001': ["Oppilas vertaa yhdyssanoja ja sanapareja, jotka merkitsevät eri asioita, kuten mustarastas ja musta rastas, ja kirjoittaa ne oikein.", "Yhdyssanan ja kahden erillisen sanan erottaminen"],
  'G2-724': ["Oppilas päättelee virkkeestä, kumpaa asiaa sana tarkoittaa. Mukana ovat esimerkiksi sanat kuusi, kieli, lehti, kurkku ja keksi.", "Saman sanan kahden merkityksen erottaminen"],
  'G2-983': ["Oppilas ratkaisee arvoituksia, valitsee tarkkoja kuvailevia sanoja ja taivuttaa ne samaan muotoon kuin sanan, jota ne kuvailevat.", "Tarkkojen kuvailevien sanojen käyttäminen"],
  'G2-925': ["Oppilas etsii samasta eläimestä tietoa neljästä lähteestä: tietokirjasta, tietosivulta, julisteesta ja asiantuntijalta, ja merkitsee lähteen.", "Tiedon etsiminen neljästä erilaisesta lähteestä"],
  'G2-738': ["Oppilas etsii tietokirjasta oikean sivun sisällysluettelon ja hakemiston avulla ja oppii, mitä otsikko ja kuvateksti kertovat.", "Oikean sivun löytäminen tietokirjasta hakemiston avulla"],
  'G1-890': ["Oppilas tutkii tietosivun osia, valitsee hyviä hakusanoja ja miettii, milloin verkossa pitää kysyä neuvoa tutulta aikuiselta.", "Tietosivun osien tunteminen ja hyvät hakusanat"],
  'G2-739': ["Oppilas järjestää tietoa väliotsikoiden alle ja kirjoittaa eläimestä tietotekstin. Aiheina ovat esimerkiksi siili, majava ja orava.", "Tietotekstin kirjoittaminen väliotsikoiden avulla"],
  'G2-740': ["Oppilas lukee ohjeen, numeroi sen vaiheet ja tekee työn itse. Ohjeina ovat rairuoho, lennokki, kirjanmerkki, mehujäät ja lyhty.", "Työohjeen lukeminen ja seuraaminen vaihe vaiheelta"],
  'G2-741': ["Oppilas kirjoittaa ohjeen käskyillä ota, taita, leikkaa ja liimaa ja kertoo järjestyksen sanoilla ensin, sitten ja lopuksi.", "Ohjeen kirjoittaminen käskyillä ja järjestyssanoilla"],
  'G2-672': ["Oppilas lukee kutsun ja kirjoittaa oman: mitä, kenelle, milloin, missä ja mihin mennessä pitää vastata. Koko luokka kutsutaan mukaan.", "Kutsun kirjoittaminen niin, ettei mitään puutu"],
  'G2-673': ["Oppilas kirjoittaa kirjeen, jossa on tervehdys, asia ja lopputervehdys, ja merkitsee kuoreen nimen, osoitteen ja postimerkin paikan.", "Kirjeen kirjoittaminen ja kirjekuoren täyttäminen"],
  'G2-661': ["Oppilas suunnittelee julisteen eläimestä: iso otsikko, kuva osien nimineen ja muutama tukisana. Lopuksi hän esittelee sen muille.", "Julisteen suunnitteleminen ja esitteleminen"],
  'G2-729': ["Oppilas vertaa puhekieltä ja kirjakieltä: mä oon ja minä olen, tuu tänne ja tule tänne. Puhekieli ei ole väärin, sillä on oma paikkansa.", "Puhekielen ja kirjakielen vertaaminen toisiinsa"],
  'G2-182': ["Oppilas kuuntelee, miten minä sanotaan eri puolilla Suomea: mie, mää ja mä. Lopuksi hän tutkii, miten lähellä asuvat ihmiset puhuvat.", "Suomen murteiden kuunteleminen ja vertaaminen"],
  'G2-979': ["Oppilas tutkii, mitä nyökkäys, vilkutus, olankohautus ja asento kertovat ja mitä voi kysyä, kun sanat ja keho puhuvat eri asiaa.", "Eleiden, ilmeiden ja asentojen tulkitseminen"],
  'G2-658': ["Oppilas sanoo saman lauseen kovaa, hiljaa, nopeasti ja hitaasti ja huomaa, miten vahvin sana muuttaa sitä, mitä kuulija ymmärtää.", "Äänen ja painotuksen vaihteleminen tilanteen mukaan"],
  'G2-730': ["Oppilas poimii tekstistä tukisanat, tekee kortit ja pitää lyhyen esityksen. Aiheina ovat esimerkiksi saukko, huuhkaja ja majava.", "Lyhyen esityksen pitäminen tukisanojen avulla"],
  'G2-879': ["Oppilas valmistelee oman tekstinsä julkaistavaksi luokan kirjaan, seinälle tai lukuhetkeen ja merkitsee kirjoittajan ja kuvittajan.", "Oman tekstin julkaiseminen ja tekijän merkitseminen"],
  'G2-930': ["Oppilas valitsee repliikeille sopivan äänen, merkitsee tekstiin tauot ja vahvat sanat ja lukee tarinan niin, että kuulija eläytyy.", "Eläytyvä ääneen lukeminen taukojen ja äänen avulla"],
  'G2-763': ["Oppilas lukee saman tarinan kolme kertaa, harjoittelee pitkät sanat tavuittain ja huomaa, miten lukeminen sujuu ilman kelloa.", "Sujuvan lukemisen harjoitteleminen toistamalla"],
  'G2-924': ["Oppilas lukee saimaannorpasta, tarkistaa tietonsa, kirjoittaa tietokortin ja kertoo norpasta muille. Mukana on oikeaa tietoa.", "Lukeminen, kirjoittaminen ja kertominen saimaannorpasta"],
  'G2-874': ["Oppilas arvaa otsikosta ja kuvasta, pysähtyy kesken lukemisen kysymään, ymmärsikö hän, ja kertoo lopuksi tekstin yhdellä virkkeellä.", "Lukemisen keinojen käyttäminen uuteen tekstiin"],
  'G2-917': ["Oppilas valitsee itselleen pienen tavoitteen, kertoo, miten hän harjoittelee, ja huomaa merkistä, milloin tavoite on saavutettu.", "Oman oppimistavoitteen asettaminen ja arvioiminen"],
};
// G1-594 names no onlyLocales, so the loader counts Finnish as printed, but it has no Finnish words and its build refuses it:
// no Finnish page of it was ever built or published. replaces: true only says that this page is the Finnish one.
const REPLACES = new Set(['G1-594']);
const NEW = new Set(require('./_fi-lit-2-uudet.js').IDS);
// every page of the batch is a 2. luokka page, also where the type carries another grade's number
const skill = (full, short) => (spec) => ({ skillSentence: { ...(spec.skillSentence || {}), fi: { full, short } }, ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), fi: '7-9' } });
const entry = (id, build) => [id, { build, ...(REPLACES.has(id) ? { replaces: true } : {}), verify: X.verifyAll, levelSetWords: X.levelSetWords, chain: skill(...SKILL[id]) }];

/* This one keeps the Finnish page it has (qa/verify-fi-lit-2.js reads it); a Finnish description and the age were missing. */
const OMA = {
  'G1-508': ["Oppilas heittää noppaa ja saa tarinalle hahmon, paikan ja tapahtuman. Niistä hän keksii oman tarinan ja kirjoittaa sen viivoille.", "Oman tarinan keksiminen ja kirjoittaminen nopan avulla"],
};
/* These eight have a Finnish page in the worksheet makers: there, with a theme or a unit, and in every other language, the type's own
   page stays as it is; the themeless Finnish copies of the catalogue are the 2. luokka pages of this batch. */
const PAJAT = {
  'G1-496': { title: "Tavupalapeli: kokoa sanat", printTitle: "Tavupalapeli: kokoa sanat", lv: ["Yhdistä palat sanoiksi.","Kokoa sana ja etsi puuttuva tavu.","Kokoa tavuista sanoja vihjeen avulla."], k: ["Oppilas yhdistää tavupalat sanoiksi, etsii puuttuvan tavun ja kirjoittaa valmiit sanat. Lopuksi hän tekee palapelin kaverille.", "Sanan kokoaminen tavuista ja sen kirjoittaminen"] },
  'G1-501': { title: "Onko tämä virke?", printTitle: "Onko tämä virke?", lv: ["Onko ajatus kokonainen?","Onko ajatus valmis vai kesken?","Montako virkettä rivillä on?"], k: ["Oppilas päättää, onko ajatus kokonainen vai kesken, tekee keskeneräisestä virkkeen ja muistaa ison alkukirjaimen ja lopetusmerkin.", "Kokonaisen virkkeen tunnistaminen ja kirjoittaminen"] },
  'G1-502': { title: "Yhdistä virkkeen puolikkaat", printTitle: "Yhdistä virkkeen puolikkaat", lv: ["Mikä loppu sopii alkuun?","Etsi parit. Yksi loppu jää yli.","Valitse loppu ja keksi omia loppuja."], k: ["Oppilas yhdistää virkkeen alun ja lopun niin, että virkkeessä on järkeä, kirjoittaa valmiin virkkeen ja keksii alkuihin omia loppuja.", "Virkkeen alun ja lopun yhdistäminen järkeväksi"] },
  'G1-504': { title: "Lue teksti ja vastaa virkkeellä", printTitle: "Lue teksti ja vastaa virkkeellä", lv: ["Lue ja vastaa kolmeen kysymykseen.","Mikä virke kertoo sen?","Päättele, mitä rivien välissä on."], k: ["Oppilas lukee lyhyen tarinan, etsii virkkeen, joka vastaa kysymykseen, ja kirjoittaa vastauksen itse. Vaikeimmassa hän päättelee.", "Kysymykseen vastaaminen kokonaisella virkkeellä tekstin avulla"] },
  'G1-505': { title: "Oikein vai väärin? Tarkista tekstistä", printTitle: "Oikein vai väärin? Tarkista tekstistä", lv: ["Tarkista väitteet tekstistä.","Mikä virke todistaa sen?","Oikein, väärin vai ei kerrota?"], k: ["Oppilas lukee tarinan, tarkistaa väitteet tekstistä, näyttää virkkeen, joka todistaa asian, ja kirjoittaa väärän väitteen oikein.", "Väitteen tarkistaminen ja korjaaminen tekstin avulla"] },
  'G1-507': { title: "Teen sarjakuvan", printTitle: "Teen sarjakuvan", lv: ["Mitä puhekuplissa lukee?","Järjestä kuvat ja tutki kuplia.","Suunnittele ja piirrä oma sarjakuva."], k: ["Oppilas lukee sarjakuvaa, valitsee puhekupliin sopivat repliikit, järjestää kuvat ja piirtää lopuksi oman kuuden kuvan sarjakuvan.", "Sarjakuvan lukeminen ja oman sarjakuvan tekeminen"] },
  'G1-535': { title: "Sanaristikko kuvista ja vihjeistä", printTitle: "Sanaristikko kuvista ja vihjeistä", lv: ["Kirjoita kuvien sanat ristikkoon.","Ratkaise ristikko kuvista ja vihjeistä.","Ratkaise ristikko sanallisista vihjeistä."], k: ["Oppilas päättelee sanan kuvasta tai vihjeestä, kirjoittaa sen ruutuihin kirjain kerrallaan ja keksii lopuksi oman vihjeen.", "Sanaristikon ratkaiseminen kuvien ja vihjeiden avulla"] },
  'G1-537': { title: "Sanaristikko ja sanalista", printTitle: "Sanaristikko ja sanalista", lv: ["Etsi sana listasta ja kirjoita se.","Lue vihje ja valitse sana listasta.","Kolme sanaa jää yli. Mitkä?"], k: ["Oppilas lukee vihjeen, etsii listasta sopivan sanan ja kirjoittaa sen ristikkoon. Vaikeimmassa listassa kolme sanaa jää yli.", "Vihjeeseen sopivan sanan etsiminen sanalistasta"] },
};
// story-writing is a maker word, not a catalogue category (topics-taxonomy.json): G1-507 and G1-508 go where the other writing pages are
const themeless = (id, P, PAJA = PAJAN.find((M) => M.PAGES[id])) => ({
  chain: (spec) => {
    const mine = (a) => String((a && a.locale) || '').slice(0, 2) === 'fi' && !a.theme && !a.unit, { build, verify, levelSetWords, copyStrings } = spec;
    // another language's batch may put its own copyStrings on this type after this one: keep both, whichever comes last
    // a worksheet maker (ctx.maker) keeps the page and the words it has; it asks for the words after it has built the page
    let maker = false, other = copyStrings; Object.defineProperty(spec, 'copyStrings', { configurable: true, enumerable: true, set(f) { other = f; }, get() { return own; } });
    const own = (s, a, ...rest) => (!maker && mine(a) ? { ...s, title: P.title, printTitle: P.printTitle, instruction: P.lv[a.difficulty - 1] } : other ? other.call(spec, s, a, ...rest) : s);
    return {
      levelSetThemeless: true, ...skill(...P.k)(spec), ...(spec.exerciseType === 'story-writing' ? { exerciseType: 'picture-writing' } : {}),
      build(args, ctx, ...rest) { maker = !!(ctx && ctx.maker); return !maker && mine(args) ? PAJA.build(id, args, ctx) : build.call(this, args, ctx, ...rest); },
      async verify(page, ...rest) { return (await page.evaluate(() => !!document.querySelector('[data-dk^="c3-fi2-"]'))) ? X.verifyAll(page) : verify ? verify.call(this, page, ...rest) : []; },
      levelSetWords(meta, ...rest) { return meta && String(meta.mode).startsWith('fi-') && Array.isArray(meta.read) ? X.levelSetWords(meta) : levelSetWords ? levelSetWords.call(this, meta, ...rest) : [...(meta.wholes || meta.items || meta.letters || meta.pairs || meta.words || meta.bases || []), ...(meta.foils || [])]; },
    };
  },
});
module.exports = {
  ...Object.fromEntries(SIVUT.flatMap((M) => Object.keys(M.PAGES).filter((id) => !NEW.has(id)).map((id) => entry(id, (args, ctx) => M.build(id, args, ctx))))),
  ...Object.fromEntries(Object.entries(OMA).map(([id, k]) => [id, { chain: (spec) => ({ ...skill(...k)(spec), ...(spec.exerciseType === 'story-writing' ? { exerciseType: 'picture-writing' } : {}) }) }])),
  ...Object.fromEntries(Object.entries(PAJAT).map(([id, P]) => [id, themeless(id, P)])),
};
