/**
 * The Finnish PRESCHOOL bands (fi-c1, 2026-12-24), read from Opetushallitus's own service (ePerusteet) into the Finnish
 * registry beside the OPS 2014 subjects. Used by build-fi.js.
 *
 *   vasu2022            Varhaiskasvatussuunnitelman perusteet 2022 (OPH-700-2022, in force since 1 March 2022, as amended
 *                       by OPH-7884-2025 and OPH-465-2026): grade P
 *   esiopetus2014       Esiopetuksen opetussuunnitelman perusteet 2014 (102/011/2014, in force since 1 January 2015, as
 *                       amended up to OPH-7885-2025 and OPH-466-2026, in force since 1 August 2026): grade K
 *   …-arts              their area "Ilmaisun monet muodot": listed, not owed
 *   …-pe                the movement goals of "Kasvan, liikun ja kehityn": listed, not owed
 *
 * WHICH EDITION IS IN FORCE (checked 2026-12-24). ePerusteet lists one document of each kind without an end date: these
 * two. The curriculum of the two-year pre-primary trial (OPH-486-2021) ended on 31 May 2024. Both documents are being
 * renewed with the OPS ("osaamistakuu"): oph.fi (26 August 2026) says the new perusteet are to be ready by the end of
 * October 2027 and are taken into use in esiopetus and perusopetus on 1 August 2028. Until then these are the ones to
 * teach. The service holds the text with all amendments; the PDF edition it makes of the same publication is read too,
 * and every sentence is found again in it. (The PDFs of 2014 and 2022 on oph.fi are the texts before the amendments.)
 *
 * GRADES. Vasu sets one set of goals for all children in early education (0-5 years, and no goals per age): grade "P",
 * the site's band of 3-5 years. It has no goal for under-threes alone. Esiopetus is the year before school (6 years): "K".
 *
 * WHICH LINES ARE OBJECTIVES. Neither document numbers its goals: both are prose (the T1, T2 … of the OPS do not exist
 * here). Read are the sentences that state what children learn, practise, explore, notice or become acquainted with, each
 * whole, in the document's order:
 *   Vasu       2.7 the six areas of laaja-alainen osaaminen; 4.5 the five oppimisen alueet
 *   Esiopetus  2 and 2.4 (one sentence each); 2.5 the six areas of laaja-alainen osaaminen; 4.3 the five groups of
 *              common goals ("opetuksen yhteiset tavoitteet"): the detailed goals ("yksityiskohtaisemmat tavoitteet") and
 *              those of the general goals that no detailed goal repeats
 * Left out: sentences on the task of the staff, the room, the material, the parents or the reasons for a field ("Henkilöstö
 * toimii mallina …", "Kieli on lapsille sekä oppimisen kohde että väline"); sentences that only name possible examples or
 * methods ("voidaan", "voivat liittyä esimerkiksi"), except the one sentence of Vasu on number sequence skills; a sentence
 * that says no more than another goal of its own area. Whole chapters without goals for the child: values, working culture,
 * co-operation, support, assessment, and the clauses on Sami, Roma, sign-language and bilingual education (4.6 / 4.4), which
 * bind the groups they name (a child's own and other languages and cultures stand in 4.5 / 4.3 and are read).
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { ROOT, sha256, fetchRaw, pdfText, flat, inPdf } = require('./lib.js');
const REG = 'fi';
const ACCESSED = '2026-12-24';
const API = 'https://eperusteet.opintopolku.fi/eperusteet-service/api/';

// part → [number in the document, title, the framework part ('' | arts | pe), first words of the sentences, the numbers
// of those among them that belong to the movement part]
const DOCS = [
  { key: 'vasu2022', prefix: 'VASU', id: 8265240, pdf: 10287888, grade: 'P', name: 'Varhaiskasvatussuunnitelman perusteet 2022', nro: 'OPH-700-2022', from: '2022-03-01', published: '2026-06-26',
    year: '2022', link: 'https://eperusteet.opintopolku.fi/#/fi/varhaiskasvatus/8265240/tiedot',
    amended: 'as amended by OPH-7884-2025 (16 December 2025) and OPH-465-2026 (26 March 2026, in force since 1 August 2026)',
    band: 'one set of goals for all children in early education before esiopetus (no goals per age): grade P',
    objectives: 'the sentences of chapters 2.7 (laaja-alainen osaaminen) and 4.5 (oppimisen alueet) that state what children learn, practise, explore or become acquainted with; the document numbers no goals; sentences on staff, rooms, parents and reasons are not objectives',
    citation: 'Varhaiskasvatussuunnitelman perusteet 2022. Opetushallitus. Määräykset ja ohjeet 2022:2a.',
    parts: [
      ['2.7.1', 'Ajattelu ja oppiminen', '', ['Leikissä lapsilla on mahdollisuus', 'Lasten taitoja jäsentää, nimetä', 'Lapsia rohkaistaan kysymään ja', 'Heidän kanssaan iloitaan onnistumisista', 'Lapsia kannustetaan myös sinnikkyyteen', 'Heitä ohjataan suuntaamaan', 'Toiminnan pedagoginen dokumentointi']],
      ['2.7.2', 'Kulttuurinen osaaminen, vuorovaikutus ja ilmaisu', '', ['Lapsia rohkaistaan tutustumaan toisiin', 'Lapsia ohjataan ystävällisyyteen', 'Yhteistyöhön perustuva toiminta', 'Lasten kanssa harjoitellaan asettumista', 'Lapsia tuetaan kulttuuri-identiteettien', 'Esimerkiksi leikit, ruokailuhetket']],
      ['2.7.3', 'Itsestä huolehtiminen ja arjen taidot', '', ['Lapsia autetaan ja heitä kannustetaan pyytämään', 'Lasten kanssa harjoitellaan erilaisia taitoja', 'Lapsia ohjataan toimimaan vastuullisesti', 'Lasten kanssa käsitellään heidän', 'Lapsia autetaan tunteiden', 'Lasten tunnetaidot vahvistuvat', 'Lapsia ohjataan myös kunnioittamaan']],
      ['2.7.4', 'Monilukutaito', '', ['Lasten kanssa nimetään asioita', 'Lapsia innostetaan tutkimaan']],
      ['2.7.5', 'Digitaalinen osaaminen', '', ['Lasten kanssa tutkitaan ja havainnoidaan digitaalisuuden', 'Mahdollisuudet harjoitella, kokeilla', 'Henkilöstö ohjaa lapsia digitaalisten']],
      ['2.7.6', 'Osallistuminen ja vaikuttaminen', '', ['Lapset suunnittelevat, toteuttavat', 'Samalla lapset oppivat vuorovaikutustaitoja', 'Osallistumisen ja vaikuttamisen kautta']],
      ['4.5.1', 'Kielten rikas maailma', '', ['Varhaiskasvatuksessa vahvistetaan lasten uteliaisuutta', 'Vuorovaikutustaitojen kehittymistä tuetaan', 'Lasten kielen ymmärtämisen taitoja', 'Lapsia rohkaistaan puhumaan', 'Lasten kanssa kiinnitetään vähitellen', 'Tavoitteena on tilannetietoisen', 'Lasten kanssa harjoitellaan kertomista', 'Lisäksi eläytyminen, huumorin', 'Tutustuminen erilaisiin teksteihin', 'Kielellisen muistin kehittymistä', 'Kielellä leikittely, nimeäminen', 'Kiireetön keskustelu ja lukeminen', 'Lähiympäristön eri kielten', 'Henkilöstön tehtävänä on herättää', 'Kielen havainnoinnin ja tutkimisen', 'Lapsia rohkaistaan kirjoittamaan', 'Lasten kanssa tutustutaan monipuolisesti', 'Lapsille kerrotaan tarinoita']],
      ['4.5.2', 'Ilmaisun monet muodot', 'arts', ['Varhaiskasvatuksessa lapsille tarjotaan mahdollisuuksia nähdä', 'Varhaiskasvatuksen musiikillisen ilmaisun', 'Lapsia ohjataan elämykselliseen', 'Lasten valmiudet hahmottaa musiikkia', 'Heidän kanssaan lauletaan', 'Lapset saavat kokemuksia perussykkeestä', 'Lapsia rohkaistaan käyttämään mielikuvitustaan', 'Lapset saavat myös kokemuksia musiikin', 'Kuvallisen ilmaisun tavoitteena', 'Lapset harjoittavat kuvallista', 'Lapset kokeilevat erilaisia kuvan', 'Lasten kanssa havainnoidaan heidän itse', 'Lapsia ohjataan tulkitsemaan', 'Suunnittelutaitoja, luovaa', 'Käsityöllisen ilmaisun tavoitteena', 'Lapsille tarjotaan mahdollisuuksia itse kokeilla', 'Lapset saavat ideoida', 'Lapsia rohkaistaan sanalliseen', 'Tavoitteena on, että harjoitukset', 'Lapset saavat kokemuksia sekä spontaanista']],
      ['4.5.3', 'Minä ja meidän yhteisömme', '', ['Eettisen ajattelun taitojen', 'Lasten kanssa pohditaan myös ryhmän', 'Varhaiskasvatuksen katsomuskasvatuksessa yhteisen', 'Vastaavasti tarkastellaan uskonnottomuutta', 'Tavoitteena on edistää keskinäistä', 'Lasten kanssa tutustutaan erilaisiin katsomuksiin', 'Lasten ihmettelylle annetaan', 'Lähiyhteisön menneisyyttä, nykyisyyttä', 'Lisäksi tarkastellaan lasten kasvuympäristöjen', 'Lapsille luodaan mahdollisuuksia eläytyä', 'Nykyhetkeä tarkastellaan', 'Tarkastelun kohteena ovat muun', 'Tavoitteena on kasvattaa lapsia', 'Menneisyyden ja nykyisyyden lisäksi', 'Lasten kanssa tutustutaan eri medioihin', 'Lasten elämään liittyvää mediasisältöä', 'Samalla harjoitellaan kehittyvää', 'Lapsia ohjataan käyttämään mediaa']],
      ['4.5.4', 'Tutkin ja toimin ympäristössäni', '', ['Lapsia ohjataan tutkimaan ja toimimaan luonnossa', 'Keskeisiä matematiikan osa-alueita', 'Lapsia ohjataan kiinnittämään huomiota päivittäisissä', 'Lapsia innostetaan pohtimaan', 'Lapsille tarjotaan mahdollisuuksia luokitella', 'Lapsia kannustetaan myös oppimisympäristöön', 'Lapsia innostetaan havainnoimaan', 'Lukujonotaitoja ja nimeämistä', 'Lasten kanssa kokeillaan mittaamista', 'Erilaisilla harjoituksilla tuetaan', 'Lapsia kannustetaan tutkimaan kappaleita', 'Lasten geometrisen ajattelun', 'Aikakäsitettä avataan', 'Ympäristökasvatuksen tavoitteena', 'Luonnon ilmiöitä havainnoidaan', 'Samalla opetellaan ympäristöön', 'Eri kasvi- ja eläinlajien', 'Lasten kanssa opetellaan etsimään', 'Lapsia ohjataan kunnioittamaan luontoa', 'Näitä käytännön taitoja', 'Samalla lapsia ohjataan kiinnittämään', 'Teknologiakasvatuksen tavoitteena', 'Lapsia ohjataan myös havainnoimaan', 'Lapsia rohkaistaan tekemään kysymyksiä', 'Lasten kanssa havainnoidaan arjessa', 'Erityistä huomiota kiinnitetään koneiden', 'Lapsille tarjotaan mahdollisuuksia toteuttaa', 'Lapsia kannustetaan kuvailemaan', 'Tavoite on, että lasten omakohtaisten']],
      ['4.5.5', 'Kasvan, liikun ja kehityn', '', ['Varhaiskasvatuksen tavoitteena on innostaa lapsia liikkumaan', 'Lapsia kannustetaan ulkoiluun', 'Varhaiskasvatuksen tehtävänä on kehittää lasten kehontuntemusta', 'Varhaiskasvatuksessa lapset saavat kokemuksia erilaisista liikuntaleikeistä', 'Eri vuodenaikoja tulee', 'Ruokakasvatuksen tavoitteena', 'Lapsia ohjataan omatoimiseen', 'Päivittäiset ateriahetket', 'Eri aistien avulla ja tutkimalla', 'Ruokakasvatus tukee kestävää', 'Ruoasta keskusteleminen', 'Lasten valmiuksia pitää', 'Lasten kanssa keskustellaan liikkumisen', 'Lasten kanssa opetellaan turvallisuuteen', 'Varhaiskasvatuksessa harjoitellaan lähiliikenteessä', 'Tavoitteena on tukea lasten turvallisuuden'], [1, 2, 3, 4, 5]],
    ] },
  { key: 'esiopetus2014', prefix: 'ESI', id: 419551, pdf: 10336019, grade: 'K', name: 'Esiopetuksen opetussuunnitelman perusteet 2014', nro: '102/011/2014', from: '2015-01-01', published: '2026-10-08',
    year: '2014', link: 'https://eperusteet.opintopolku.fi/#/fi/esiopetus/419551/tiedot',
    amended: 'as amended by OPH-533-2025, OPH-5166-2025, OPH-7885-2025 and OPH-466-2026 (the last two in force since 1 August 2026)',
    band: 'esiopetus, the year before school (6 years): grade K',
    objectives: 'the sentences of chapters 2, 2.4, 2.5 (laaja-alainen osaaminen) and 4.3 (opetuksen yhteiset tavoitteet: the detailed goals, and the general goals no detailed goal repeats) that state what children learn, practise, explore or become acquainted with; the document numbers no goals (no T1, T2); sentences on staff, rooms, parents and reasons are not objectives',
    citation: 'Esiopetuksen opetussuunnitelman perusteet 2014. Opetushallitus. Määräykset ja ohjeet 2016:1.',
    parts: [
      ['2', 'Esiopetuksen tehtävä ja yleiset tavoitteet', '', ['Tavoitteena on, että lapset oppivat arvostamaan']],
      ['2.4', 'Oppimiskäsitys', '', ['Esiopetuksen ohjatussa toiminnassa']],
      ['2.5.1', 'Ajattelu ja oppiminen', '', ['Lasten muistin ja mielikuvituksen', 'Leikin, pelien ja erilaisten', 'Lapsia kannustetaan kokeilemaan', 'Heitä rohkaistaan iloitsemaan', 'Samalla autetaan lapsia havaitsemaan edistymistään']],
      ['2.5.2', 'Kulttuurinen osaaminen, vuorovaikutus ja ilmaisu', '', ['Lasten kielitietoisuuden kehittymistä', 'Lapsia rohkaistaan tutustumaan', 'Juhlat, leikit ja yhteistyöhön', 'Lapsia kohdellaan arvostavasti', 'Lasten kanssa tutustutaan lähiympäristöön', 'Lapsia ohjataan arvostamaan oman']],
      ['2.5.3', 'Itsestä huolehtiminen ja arjen taidot', '', ['Esiopetuksessa lapsia ohjataan edellytystensä', 'Opetuksessa ja yhteistyössä huoltajien', 'Lasten kanssa pohditaan heidän hyvää', 'Lapsia ohjataan toimimaan turvallisesti', 'Heitä ohjataan pyytämään', 'Lasten kanssa kokeillaan teknologisia']],
      ['2.5.4', 'Monilukutaito', '', ['Lapsia kannustetaan tutkimaan, käyttämään', 'Niiden avulla opetellaan ilmaisua', 'Lasten kuvalukutaidon, kirjoittamisen']],
      ['2.5.5', 'Tieto- ja viestintäteknologinen osaaminen', '', ['Opetuksessa tutustutaan erilaisiin', 'Mahdollisuudet kokeilla ja tuottaa', 'Lapsia ohjataan omaksumaan']],
      ['2.5.6', 'Osallistuminen ja vaikuttaminen', '', ['Kun lapset ovat mukana', 'Lapsia kannustetaan auttamaan', 'Lasten on tärkeä saada kokea']],
      ['4.3.1', 'Ilmaisun monet muodot', 'arts', ['Esiopetuksessa lapsia rohkaistaan ja ohjataan', 'Lapsia kannustetaan kertomaan ideoistaan', 'Esiopetuksen musiikillinen toiminta', 'Lapsille tarjotaan kokemuksia', 'Heidän kanssaan opetellaan lauluja', 'Lasten kanssa havainnoidaan äänen', 'Esiopetuksessa harjoitellaan käsitöiden', 'Lasten kanssa kokeillaan sekä', 'Lapsia rohkaistaan suunnittelemaan', 'Lapset suunnittelevat ja valmistavat', 'Esiopetuksessa tuetaan lasten kuvallisen', 'Lapsia rohkaistaan kokeilemaan erilaisia', 'Kuvan tekemisen taitoja', 'Lasten kanssa havainnoidaan heidän itse', 'Lapsia ohjataan tulkitsemaan', 'Lapsia rohkaistaan suulliseen', 'Tavoitteena on, että lapset saavat kokemuksia', 'Lasten mielikuvituksesta nousevia', 'Lapset saavat kokemuksia sekä']],
      ['4.3.2', 'Kielten rikas maailma', '', ['Lasten kielellisen tietoisuuden', 'Opetus tarjoaa lapsille mahdollisuuksia', 'Heitä ohjataan kertomaan', 'Sanojen merkityksiä pohditaan', 'Yhteisissä keskusteluissa', 'Lapsia innostetaan tarinoiden', 'Lapsille luetaan erilaisia', 'Opettajan mallintamisen ja erilaisten', 'Lapsia ohjataan havaitsemaan', 'Lasten lukutaidon kehittymistä', 'Lapsia innostetaan yhdessä', 'Lapsia rohkaistaan tutkimaan', 'Erilaisten leikkien ja harjoitusten', 'Lapsia ohjataan tarkoituksenmukaiseen', 'Esiopetuksessa tuetaan lasten kielellisiä', 'Samalla lapsia autetaan havaitsemaan']],
      ['4.3.3', 'Minä ja meidän yhteisömme', '', ['Tavoitteena on edistää lasten mielenkiintoa', 'Lapsia ohjataan havainnoimaan nykyisyyttä', 'Lasten kanssa tutustutaan johonkin', 'Lasten kiinnostusta yhteiskunnallisiin', 'Lasten kanssa tutustutaan mediaan', 'Mediatarjonnan sisältöä', 'Opetuksessa tutustutaan lasten oikeuksiin', 'Lasten kanssa laaditaan', 'Samalla autetaan lapsia ymmärtämään', 'Lapsia ohjataan tunnistamaan', 'Lasten kanssa pohditaan ystävyyttä', 'Esiopetuksen katsomuskasvatuksessa', 'Uskonnottomuutta tarkastellaan', 'Katsomuskasvatus liitetään', 'Tavoitteena on auttaa lapsia', 'Lapsia rohkaistaan erilaisten elämänkysymysten', 'Samalla heidän valmiutensa']],
      ['4.3.4', 'Tutkin ja toimin ympäristössäni', '', ['Lasten ympäristöherkkyyden', 'Lapsia ohjataan myös havainnoimaan', 'Lapsia rohkaistaan tekemään', 'Lapset opettelevat vertailemaan', 'Heitä rohkaistaan tekemään päätelmiä', 'Opetuksessa harjoitellaan dokumentointia', 'Lapsia innostetaan pohtimaan', 'Havaintoja harjoitellaan esittämään', 'Toiminta suunnitellaan niin että', 'Opetukseen kuuluu muistia', 'Lapsia kannustetaan myös toimintaympäristöön', 'Lapsia innostetaan havainnoimaan', 'Lukumääriä vertaillaan', 'Erityisesti opetuksessa kiinnitetään', 'Erilaisilla harjoituksilla tuetaan', 'Lapsia kannustetaan tutkimaan ja kokeilemaan', 'Lasten geometrisen ajattelun', 'Opettajan ohjauksessa lapset', 'Esiopetuksessa kokeillaan mittaamista', 'Opetuksessa harjoitellaan ajankäsitteitä', 'Aikajärjestystä pohditaan', 'Esiopetuksen ympäristökasvatus', 'Ympäristöä havainnoidaan eri', 'Havainnoista keskustellaan', 'Samalla opetellaan luontoon', 'Lasten kanssa harjoitellaan tiedon', 'Opetuksessa luodaan pohjaa', 'Lapsia ohjataan huolehtimaan', 'Lasten kanssa havainnoidaan ja pohditaan', 'Opetuksessa tuodaan esille', 'Lapset tutustuvat teknologiaan', 'Lapsia kannustetaan kuvailemaan']],
      ['4.3.5', 'Kasvan, liikun ja kehityn', '', ['Lapset saavat monipuolisia kokemuksia liikunnasta', 'Lasten kanssa tutustutaan terveelliseen', 'Lapsia ohjataan kohtuulliseen', 'Esiopetuksen tavoitteena on innostaa', 'Liikkumisen ja leikkien avulla', 'Samalla heidän kehonhallintansa', 'Esiopetuksessa harjoitellaan monipuolisesti', 'Tasapainoa harjoitellaan', 'Liikkumistaitoja edistetään', 'Välineenkäsittelytaitoja harjoitellaan', 'Lisäksi lapsia innostetaan harjaannuttamaan', 'Ruokailutilanteista luodaan', 'Suomalaisen ruoka- ja tapakulttuurin', 'Lasten kanssa tarkastellaan lapsiin', 'Lapsia ohjataan ymmärtämään liikunnan', 'Lasten kanssa pohditaan terveyttä', 'Hyvistä ihmissuhteista', 'Kaveruutta ja toisten', 'Lasten kanssa havainnoidaan nukkumisen', 'Opetuksessa haetaan tietoa', 'Lapset saavat esiopetuksessa tietoa', 'Lasten kanssa havainnoidaan ja pohditaan arjen', 'Tavoitteena on tukea lasten', 'Lapsia rohkaistaan hakemaan', 'Opetuksessa harjoitellaan lähiliikenteessä'], [1, 4, 5, 6, 7, 8, 9, 10]],
    ] },
];
const SUBJECT = { '': 'preschool', arts: 'arts', pe: 'pe' };
const keyOf = (doc, part) => (part ? doc.key + '-' + part : doc.key);
const KEYS = DOCS.flatMap((d) => ['', 'arts', 'pe'].map((p) => keyOf(d, p)));

const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', nbsp: ' ', shy: '', auml: 'ä', ouml: 'ö', Auml: 'Ä', Ouml: 'Ö', aring: 'å', ndash: '–', mdash: '—', rdquo: '”', eacute: 'é' };
const plain = (h) => String(h || '').replace(/<[^>]+>/g, '').replace(/&(\w+);/g, (m, e) => (e in ENT ? ENT[e] : m)).replace(/&#(\d+);/g, (m, c) => String.fromCharCode(Number(c))).replace(/\u00ad/g, '').replace(/\s+/g, ' ').trim();
const sentences = (p) => plain(p).split(/(?<=[.!?])\s+(?=[A-ZÅÄÖ])/).filter(Boolean);
const day = (ms) => new Date(ms).toLocaleDateString('sv-SE', { timeZone: 'Europe/Helsinki' });

/** the chapters of the document with the numbers the published edition gives them: "4.5.1" → its part of the text */
function chapters(root) {
  const at = new Map();
  const walk = (list, prefix) => (list || []).filter((c) => c.perusteenOsa).forEach((c, i) => { const no = prefix + (i + 1); at.set(no, c.perusteenOsa); walk(c.lapset, no + '.'); });
  walk(root.lapset, '');
  return at;
}

async function preschool(problems) {
  const frameworks = [], nodes = [];
  for (const d of DOCS) {
    const P = (m) => problems.push(d.key + ': ' + m);
    const url = API + 'external/peruste/' + d.id;
    const buf = await fetchRaw(REG, 'peruste-' + d.id + '.json', url);
    const doc = JSON.parse(buf.toString('utf8'));
    if ((doc.nimi || {}).fi.trim() !== d.name) P('the document is named "' + (doc.nimi || {}).fi + '"');
    if (doc.diaarinumero !== d.nro || doc.voimassaoloLoppuu || day(doc.voimassaoloAlkaa) !== d.from || doc.tila !== 'valmis') P('the document is not ' + d.nro + ', in force since ' + d.from + ' without an end date');
    if (day(doc.viimeisinJulkaisuAika) !== d.published) P('the service has published a newer text (' + day(doc.viimeisinJulkaisuAika) + '): read the amendment, then change `published` and `pdf`');
    const pdfName = 'peruste-' + d.id + '-' + d.pdf + '.pdf';
    await fetchRaw(REG, pdfName, API + 'dokumentit/' + d.pdf);
    const raw = pdfText(REG, pdfName).replace(/\u00ad/g, '-');
    const pf = flat(raw);
    if (!raw.includes(d.nro)) P('the PDF does not name ' + d.nro);
    const at = chapters(doc.esiopetus.sisalto);
    let count = 0, partly = 0;
    for (const [no, title, part, starts, pe] of d.parts) {
      const ch = at.get(no);
      if (!ch || plain(ch.nimi.fi) !== title) { P(no + ' is "' + (ch ? plain(ch.nimi.fi) : 'nothing') + '", not "' + title + '"'); continue; }
      if (!new RegExp('(^|\\n)\\s*' + no.replace(/\./g, '\\.') + '\\.\\s+' + title.replace(/-/g, '[-\\s]*').replace(/ /g, '\\s+')).test(raw)) P(no + ': the PDF does not hold the heading "' + no + '. ' + title + '"');
      const own = [...ch.teksti.fi.matchAll(/<(p|li)[^>]*>([\s\S]*?)<\/\1>/g)].flatMap((m) => sentences(m[2]));
      const area = { id: d.prefix + '.' + no, f: keyOf(d, part), kind: 'area', grade: d.grade, text: title };
      nodes.push(area);
      let last = -1;
      starts.forEach((words, i) => {
        const hits = own.map((s, k) => (s.startsWith(words) ? k : -1)).filter((k) => k >= 0);
        if (hits.length !== 1) { P(no + ': ' + hits.length + ' sentences begin with "' + words + '…"'); return; }
        const s = own[hits[0]];
        if (hits[0] < last) P(no + ': "' + words + '…" stands before the goal listed ahead of it');
        last = hits[0];
        if (!/[.!?]$/.test(s) || s.length < 35) P(no + ': "' + s + '" is not a whole sentence');
        let hit = inPdf(pf, s);
        if (!hit) { const t = flat(s); if (t.length > 80 && pf.includes(t.slice(-30)) && pf.includes(t.slice(-60, -30))) hit = 1; }   // a page break stands after its first words
        if (!hit) P(no + ': "' + s.slice(0, 60) + '…" is not in the PDF');
        if (hit === 1) partly++;
        nodes.push({ id: area.id + '.' + (i + 1), f: keyOf(d, (pe || []).includes(i + 1) ? 'pe' : part), kind: 'standard', grade: d.grade, parent: area.id, text: s });
        count++;
      });
    }
    for (const part of ['', 'arts', 'pe']) frameworks.push({ key: keyOf(d, part), short: d.name.replace(/ \d{4}$/, ''), title: d.name, publisher: 'Opetushallitus', year: d.year, officialDocument: d.link, readFrom: url, accessed: ACCESSED, sha256: sha256(buf),
      version: 'Määräys ' + d.nro + ', in force since ' + d.from + ' without an end date, ' + d.amended + '; the service\'s publication of ' + d.published,
      band: d.band, ids: 'the chapter numbers are the document\'s own; the number of a goal inside its chapter is this registry\'s', objectives: d.objectives, citation: d.citation,
      checkedAgainstPdf: count + ' sentences read; each found again in the PDF edition of the same publication' + (partly ? ' (' + partly + ' with a page break inside)' : ''), subject: SUBJECT[part],
      part: part === 'arts' ? 'Ilmaisun monet muodot: listed, not owed' : part === 'pe' ? 'the movement goals of Kasvan, liikun ja kehityn: listed, not owed' : 'every other part' });
  }
  return { frameworks, nodes };
}

/**
 * An authored crosswalk of its own (frontend/content/curricula/fi/<file>, written point by point from the documents)
 * → rows added after the point's earlier rows. A row names an objective of the frameworks in `keys`, `teaches` or
 * `prepares`; each point says why in one line. A point that had no counterpart before keeps that reason as `noneSchool`.
 */
function addRows(file, keys, rows, nodes, problems) {
  const count = { points: 0, rows: 0, teaches: 0, prepares: 0 };
  const f = path.join(ROOT, REG, file);
  if (!rows || !fs.existsSync(f)) return count;
  const byId = new Map(nodes.map((n) => [n.id, n]));
  for (const [pid, a] of Object.entries(JSON.parse(fs.readFileSync(f, 'utf8')).points || {})) {
    const W = file + ': ' + pid;
    if (!rows[pid]) { problems.push(W + ' is not a teaching point'); continue; }
    if (typeof a.why !== 'string' || a.why.trim().length < 30) problems.push(W + ' has no one-line `why`');
    if (!(a.rows || []).length) { problems.push(W + ' has no row'); continue; }
    const add = [];
    for (const r of a.rows) {
      const n = byId.get(r.id);
      if (!n || !keys.includes(n.f) || n.kind === 'area') { problems.push(W + ' names ' + r.id + ', which is not an objective of ' + keys.join(', ')); continue; }
      if (!['teaches', 'prepares'].includes(r.rel)) problems.push(W + ' → ' + r.id + ' has the relation "' + r.rel + '"');
      if (add.some((x) => x.id === r.id)) problems.push(W + ' names ' + r.id + ' twice');
      add.push({ id: r.id, rel: r.rel, grade: n.grade });
      count[r.rel]++;
    }
    const e = rows[pid];
    if (e.none) rows[pid] = { rows: add, by: e.by, noneSchool: e.none };
    else e.rows = e.rows.concat(add);
    count.points++; count.rows += add.length;
  }
  return count;
}

module.exports = { preschool, addRows, KEYS, ACCESSED };
