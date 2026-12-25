/**
 * _fi-world-ky-koulu.js: the Finnish esiopetus pages of batch fi-world-ky, unit fik-yht-kohti-koulua: what I can do, the adults and the rooms of the school, the way to school, questions, goodbye.
 */
'use strict';
const K = require('./_fi-world-ky-kit.js'), Z = require('./_fi-world-ky-blok.js');
const { V, kies, tabel, oordeel, klopt, hoor, orde, alle, lijn, eigen, proef, teken, vrij, wissel, plaat, add, pic, again } = K;
add(require('../../../data/sach/fi-world-ky.js').D);
const LIST = [];
const p = (id, mode, title, lv, full, short, spec, nieuw) => LIST.push({ id, mode, title, lv, doel: short, full, short, spec: { doel: full, ...spec }, ...(nieuw ? { nieuw } : {}) });
/** a bank of sentences: [text, right?] */
const S = (L) => L.map(([t, ok]) => ({ t, ok: !!ok }));
/** a bank of scenes: [picture, right?, spoken sentence, what the key calls it] */
const O = (L) => L.map(([q, ok, say, key]) => ({ p: q, ok: !!ok, say, key }));
/** the line for the staff about child protection, the same on every sheet that needs it (Lastensuojelulaki 25 §, see SOURCES.md) */
const LASU = 'Jos huoli lapsesta herää, esiopetuksen henkilöstöllä on velvollisuus tehdä itse viipymättä lastensuojeluilmoitus. Jos epäilet, että lapseen on kohdistunut väkivaltaa tai seksuaalirikos, ilmoita siitä heti myös poliisille. Hädässä soita 112.';
const { SV, T, cell, num } = K;

/* ================================================================ K-705 */
const OSAAN = [['pukea takin', 'a:kladerpa'], ['leikata saksilla', 's:act-coupe'], ['pyöräillä', 'a:cyklar'], ['pestä hampaat', 'a:borsta'], ['kaataa juomaa lasiin', 'a:haller'], ['laittaa lelut paikalleen', 's:range-caisse'], ['hyppiä narua', 'a:mRep'], ['kattaa pöydän', 's:metlatable'], ['rakentaa tornin', 'a:t1'], ['kävellä puomilla', 'w:balansera'], ['ottaa pallon kiinni', 'w:fanga'], ['hiihtää', 'k:hiihto#1'], ['laulaa muiden kanssa', 'a:sjunger'], ['pyytää toisen mukaan leikkiin', 'a:bjuder'], ['odottaa vuoroa', 'k:jono']];
/* the picture as a question: a bare verb is no question for a child who only hears it */
const OSAATKO = OSAAN.map(([w, q]) => [`Osaatko ${w}?`, q]);
p('K-705', 'osaan', 'Tämän minä osaan',
  ['Osaatko jo vai harjoitteletko? Väritä joka riviltä yksi ympyrä.', 'Osaatko yksin, autetaanko sinua vai harjoitteletko? Väritä joka riviltä yksi ympyrä.', 'Piirrä itsesi ennen ja nyt. Mitä haluat oppia? Väritä yksi ympyrä.'],
  'Lapsi kertoo, mitä hän osaa ja mitä hän harjoittelee, huomaa oppineensa uutta ja valitsee, mitä hän haluaa oppia seuraavaksi.', 'Kerron, mitä osaan ja mitä harjoittelen.',
  {
    letop: 'Oikeaa vastausta ei ole, eikä tämä ole mittari: jokainen oppii omaan tahtiinsa. Älä vertaa lapsia toisiinsa. Sano: muistatko, miten se sujui syksyllä? Moniste kuuluu lapsen omaan kansioon, ei seinälle.',
    lv: [
      { zo: 'Jutelkaa jokaisesta kuvasta. Iloiset kasvot tarkoittavat: tämän osaan. Kasvi tarkoittaa: tämä kasvaa, harjoittelen. Lue kysymys, ja lapsi värittää ympyrän.', b: [proef({ n: 4, h: 690, headH: 104, leadW: 220, keer: ['x:kijk'], kop: [['osaan', 'w:hallermed'], ['harjoittelen', 'o:planta']], bank: OSAATKO })], praat: ['Miten opit sen?', 'Mitä opit viimeksi?', 'Mitä osaat, mistä muut eivät ehkä tiedä?'] },
      { zo: 'Nyt ympyröitä on kolme: iloiset kasvot tarkoittavat, että osaan yksin, kuva aikuisen kanssa, että minua autetaan, ja kasvi, että harjoittelen.', b: [proef({ n: 5, h: 690, headH: 96, leadW: 190, keer: ['x:kijk'], kop: [['osaan yksin', 'w:hallermed'], ['minua autetaan', 'o:ico-avec'], ['harjoittelen', 'o:planta']], bank: OSAATKO })], praat: ['Mitä haluat oppia ennen kesää? Kuka voi auttaa?', 'Mikä oli ensin vaikeaa ja on nyt helppoa?', 'Mitä voit opettaa kaverille?'] },
      { zo: 'Muistelkaa: mitä lapsi ei vielä osannut, kun hän oli pienempi? Ruutuun, jossa on vauva, hän piirtää itsensä pienenä, toiseen ruutuun itsensä nyt. Alhaalla hän värittää sen kuvan ympyrän, joka näyttää, mitä hän haluaa oppia.', b: [teken({ n: 2, h: 440, bij: ['o:ico-bebe', 'o:ico-moi'] }), eigen({ rijen: [0, 3, 6, 9, 11].map((i) => ({ lead: 'o:planta', say: 'Mitä haluat oppia?', o: [0, 1, 2, 3].map((j) => OSAAN[(i + j * 4) % OSAAN.length]) })), n: 1, k: 4, h: 230 })], key: 'Kaikki on oikein.', praat: ['Miltä tuntuu, kun onnistuu ensimmäisen kerran?', 'Miten harjoittelet jotain vaikeaa?', 'Mitä osaat nyt, mitä et osannut syksyllä?'] },
    ],
  });

/* ================================================================ K-725 */
const HENK = { rehtori: ['rehtori', 's:qui-directeur'], opettaja: ['luokanopettaja', 'x:time#abc'], ohjaaja: ['koulunkäynninohjaaja', 'k:ohjaaja'], hoitaja: ['terveydenhoitaja', 'su/skolskoterska'], keittaja: ['keittäjä', 'k:keittaja'], vahti: ['vahtimestari', 'x:concierge'], siivooja: ['siivooja', 's:qui-entretien'] };
const HK = [['opettaja', 'Kuka opettaa kirjaimia taululla?', ['kirjainkortit', 'x:bokstavkort'], 'opettaa luokkaa'], ['ohjaaja', 'Kuka istuu lapsen vieressä ja auttaa tehtävässä?', null], ['hoitaja', 'Kuka mittaa, miten pitkäksi olet kasvanut?', ['laastari', 'k:laastari']], ['keittaja', 'Kuka tekee ruoan, jonka kaikki syövät?', ['kattila', 'kitchen tools/saucepan']], ['vahti', 'Kuka korjaa oven, joka ei mene kiinni?', ['vasara', 'tools/hammer']], ['siivooja', 'Kuka pesee lattian?', ['moppi ja ämpäri', 'x:mopp']], ['rehtori', 'Kuka johtaa koko koulua ja työskentelee toimistossa?', ['tietokone', 'w:laptop']]];
/* level 2: the same people without a tool in their hands: the child has to know who does what */
const ILMAN = { rehtori: 's:seul-directeur', opettaja: 's:seul-maitresse', hoitaja: 's:seul-infirmiere', keittaja: 's:seul-cantine', vahti: 's:seul-gardien', siivooja: 's:seul-entretien' };
const HX = { rehtori: [], opettaja: ['ohjaaja', 'rehtori'], ohjaaja: ['opettaja'], hoitaja: [], keittaja: ['siivooja'], vahti: ['siivooja'], siivooja: ['vahti', 'keittaja'] };
p('K-725', 'koulunaikuiset', 'Koulun aikuiset: kuka auttaa missäkin?',
  ['Kuka koulussa tekee näin? Kuuntele ja ympyröi oikea aikuinen.', 'Kuuntele, kuka rivillä on. Mitä hän tarvitsee työssään? Vedä viiva oikeaan kuvaan.', 'Mitä sanot koulun aikuiselle? Ympyröi 1, 2 tai 3. Piirrä itsesi kouluun.'],
  'Lapsi tietää, keitä aikuisia koulussa työskentelee ja mitä he tekevät, ja osaa pyytää heiltä apua kohteliaalla lauseella.', 'Tiedän, keneltä koulussa voin pyytää apua.',
  {
    weten: 'Pyytäkää koululta kuvat ekaluokan opettajasta ja iltapäiväkerhon aikuisista. Tuttu kasvo tekee ensimmäisestä päivästä helpomman. Pienessä koulussa sama aikuinen voi tehdä montaa työtä.',
    lv: [
      { zo: 'Nimetkää ensin aikuiset kuvissa. Lue sitten kysymys. Lapsi ympyröi sen, jonka työtä tämä on.', b: [kies({ n: 4, k: 3, h: 690, picMax: 160, free: true, bank: HK.map(([k, say]) => ({ g: k, say, r: HENK[k], x: Object.keys(HENK).filter((q) => q !== k && !HX[k].includes(q)).map((q) => HENK[q]) })) })], praat: ['Kuka tekee samoja töitä meidän päiväkodissamme?', 'Mitä haluaisit kysyä keittäjältä?', 'Kenen työtä haluaisit kokeilla?'] },
      { zo: 'Vasemmalla on koulun aikuisia, oikealla heidän työvälineitään. Näytä rivi ja lue kysymys: siinä sanotaan, kuka aikuinen on. Lapsi vetää viivan.', b: [lijn({ n: 4, h: 690, picMax: 130, noem: true, paren: HK.filter((q) => q[2]).map(([k, , r]) => ({ say: `Mitä ${HENK[k][0]} tarvitsee työssään?`, l: [HENK[k][0], ILMAN[k]], r })) })], praat: ['Kuka koulussa auttaa, jos sinuun sattuu?', 'Mitä työvälineitä meillä täällä on?', 'Mitä koulussa tapahtuisi ilman keittäjää?'] },
      { zo: 'Lue, mitä tapahtuu, ja sitten kolme lausetta. Millä lauseella saat apua? Alaruutuun lapsi piirtää itsensä koulun aikuisen kanssa.', b: [hoor({ n: 3, h: 450, leadW: 170, bank: [
        { v: 'Et löydä omaa luokkaasi.', lead: 's:couloir', r: 'Anteeksi, missä 1. luokka on?', x: ['En kerro kenellekään, että eksyin.', 'Lähden sitten takaisin kotiin.'] }, { v: 'Sinulla on vessahätä kesken tunnin.', lead: 's:salle-toilettes', r: 'Saanko mennä vessaan?', x: ['Odotan, kunnes koulu loppuu.', 'Kysyn tätä vasta välitunnilla.'] }, { v: 'Kaaduit koulun pihalla.', lead: 's:genou', r: 'Minuun sattuu. Voitko auttaa?', x: ['Ei tässä ole mitään hätää.', 'Älä katso, en tarvitse ketään.'] },
        { v: 'Välitunnilla ei ole ketään, jonka kanssa leikkiä.', lead: 'a:ensam', r: 'Autatko minua löytämään kaverin?', x: ['En leiki enää koskaan.', 'Antakaa se pallo minulle heti.'] }, { v: 'Tehtävä tunnilla on vaikea.', lead: 'm:tenk', r: 'Voitko selittää vielä kerran?', x: ['Osaan kyllä kaiken jo.', 'Tämä on ihan tyhmä tehtävä.'] }, { v: 'Et tiedä, mihin tarjotin viedään.', lead: 's:salle-cantine', r: 'Mihin vien tämän?', x: ['Jätän tämän tähän lattialle.', 'Vie sinä minun tarjottimeni.'] }, { v: 'Toinen kenkäsi on kadonnut naulakoilta.', lead: 'x:garderobe', r: 'Kenkäni on hukassa. Autatko etsimään?', x: ['Otan sitten nämä toisen kengät.', 'Kävelen ulos sukissa.'] }, { v: 'Haluat kertoa jotain opettajalle.', lead: 's:doigtleve', r: 'Minulla on asiaa. Voitko kuunnella?', x: ['Olkaa kaikki hiljaa, nyt minä puhun!', 'Miksi et kuuntele minua heti?'] }] }), teken({ h: 226 })], key: 'Ruudussa on lapsi ja koulun aikuinen.', praat: ['Harjoitelkaa lausetta tavallisella äänellä. Mitä aikuinen vastaa?', 'Keneltä kysyt, jos opettaja ei ole paikalla?', 'Miten kiität avusta?'] },
    ],
  });

/* ================================================================ K-812 */
const TILA = { luokka: ['luokka', 's:salle-classe', 'luokan'], ruokala: ['ruokala', 's:salle-cantine', 'ruokalan'], sali: ['liikuntasali', 'x:gymsal', 'liikuntasalin'], piha: ['koulun piha', 'x:skolegaard', 'pihan'], vessa: ['vessa', 's:salle-toilettes', 'vessan'], naulakot: ['naulakot', 'x:garderobe', 'naulakoiden'], kirjasto: ['koulun kirjasto', 's:salle-biblio', 'kirjaston'], kerho: ['iltapäiväkerho', 'x:sforom', 'iltapäiväkerhon'] };
const TS = [['naulakot', 'Mihin ripustat takin?', ['takki', 'x:boblejakke']], ['vessa', 'Minne menet, kun on vessahätä?', ['vessapaperi', 'x:dorull']], ['kirjasto', 'Mistä lainaat kirjan?', ['kirjat', 'x:bokstabel']], ['sali', 'Missä kiipeilet ja hypit sisällä?', ['renkaat', 'x:turnringer']], ['piha', 'Missä olet välitunnilla?', ['keinu', 'x:keus#schommel']], ['kerho', 'Mihin menet leikkimään, kun koulupäivä on ohi?', ['lautapeli', 'k:pelilauta']], ['luokka', 'Missä opettelet kirjaimia?', ['vihko ja kynä', 'x:skrive']], ['ruokala', 'Missä syöt lounaan?', ['lautanen, haarukka ja veitsi', 'o:couvert']]];
const MONTA = ['renkaat', 'kirjat', 'vihko ja kynä', 'lautanen, haarukka ja veitsi'];   // these take the verb in the plural
const RISTI = { sali: ['piha', 'kerho'], piha: ['sali', 'kerho'], kirjasto: ['luokka', 'kerho'], kerho: ['luokka', 'piha', 'kirjasto', 'sali'], luokka: ['kirjasto', 'kerho'], naulakot: ['luokka'], vessa: [], ruokala: ['kerho'] };
const TSK = Object.keys(TILA), sisa = TSK.filter((q) => q !== 'piha');
const tValissa = (r, i) => ({ say: `Mikä on ${TILA[r[i - 1]][2]} ja ${TILA[r[i + 1]][2]} välissä?`, r: r[i], x: sisa.filter((q) => q !== r[i - 1] && q !== r[i + 1]) });
const tKulje = (r, i, st) => ({ say: `Pane sormi ${TILA[r[i]][2]} kohdalle. Kulje ${st === 1 ? 'yksi ovi' : 'kaksi ovea'} nuolen suuntaan. Mihin tulet?`, r: r[i + st], x: sisa.filter((q) => q !== r[i]) });
p('K-812', 'kouluntilat', 'Koulun tilat kartalla',
  ['Missä koulussa tämä tehdään? Kuuntele ja ympyröi paikka.', 'Mikä kuuluu minnekin? Vedä viiva tavarasta oikeaan tilaan.', 'Katso käytävää. Etsi oikea tila ja ympyröi se. Piirrä tila, jonka haluat nähdä ensin.'],
  'Lapsi tunnistaa koulun tiloja, tietää, mitä missäkin tehdään, ja löytää oikean tilan yksinkertaisen käytäväkartan avulla.', 'Tunnen koulun tilat ja löydän niihin kartalla.',
  {
    weten: 'Sopikaa vierailu tulevaan kouluun ja ottakaa kuvia tiloista. Tehkää kuvista oma karttanne. Tilat ovat eri kouluissa erilaisia, eikä jokaisessa koulussa ole omaa kirjastoa.',
    lv: [
      { zo: 'Lue kysymys ja katsokaa kolmea paikkaa. Lapsi ympyröi paikan, jossa tämä tehdään.', b: [kies({ n: 4, k: 3, h: 690, picMax: 160, free: true, bank: TS.map(([k, say]) => ({ g: k, say, r: TILA[k].slice(0, 2), x: TSK.filter((q) => q !== k && !RISTI[k].includes(q)).map((q) => TILA[q].slice(0, 2)) })) })], praat: ['Mitä näistä tiloista meillä päiväkodissa on?', 'Mikä tila on sinusta mukavin?', 'Mistä löydät oman naulakkosi?'] },
      { zo: 'Nimetkää vasemman puolen tavarat. Missä koulun tilassa niitä käytetään? Lapsi vetää viivan.', b: [lijn({ n: 5, h: 700, picMax: 118, noem: true, paren: TS.map(([k, , l]) => ({ say: `Mihin tilaan ${MONTA.includes(l[0]) ? 'kuuluvat' : 'kuuluu'} ${l[0]}?`, l, r: TILA[k].slice(0, 2) })) })], praat: ['Mitä repussa on koulussa?', 'Mitä tavaroita on luokassa ja mitä ruokalassa?', 'Mitä ottaisit mukaan välitunnille?'] },
      { zo: 'Ylhäällä on koulun käytävä. Näemme viisi tilaa. Nuoli näyttää, mihin suuntaan kuljemme. Lapsi etsii oikean tilan. Alaruutuun hän piirtää tilan, jonka haluaa nähdä ensin.', b: [Z.straat({ geb: Object.fromEntries(sisa.map((k) => [k, TILA[k]])), k: 5, n: 2, h: 450, hs: 146, gang: true, vragen: (r, rng) => { const j = rng.int(0, 2), i = rng.shuffle([1, 2, 3].filter((q) => q !== j + 2))[0]; return rng.shuffle([tValissa(r, i), tKulje(r, j, 2)]); } }), teken({ h: 236 })], key: 'Ruudussa on lapsen valitsema tila.', praat: ['Keneltä kysyt, jos et löydä perille?', 'Mikä tila on kartalla ensimmäisenä?', 'Millaisen oven haluaisit luokkaan?'] },
    ],
  });

/* ================================================================ K-977 */
const VARRELLA = [['kauppa', 'k:kauppa'], ['silta', 'n:brug'], ['suojatie', 'k:suojatie'], ['leikkipuisto', 'a:parken'], ['pysäkki', 'k:pysakki'], ['kirkko', 'k:osa#kirkko'], ['joki', 'k:joki'], ['postilaatikko', 'k:postilaatikko'], ['puita', 'o:rep-arbre'], ['liikennevalot', 'x:stoplicht#1'], ['pelto', 'x:graanveld'], ['kerrostalo', 'o:hab-tour']];
/** eight things in two rows, every copy begins at another place of the list */
const kahdeksan = (B, v, say, lead) => { const L = B.map((_, j) => B[(v * 5 + j) % B.length]); return [0, 4].map((s, i) => ({ lead, say: say[i], o: L.slice(s, s + 4) })); };
const TV = O([['s:tv-attend', 1, 'Katso valoa. Mitä lapsi ja aikuinen tekevät?', 'punainen valo: he odottavat'], ['s:tv-passagevert', 1, 'Katso valoa. Mitä lapsi ja aikuinen tekevät?', 'vihreä valo: he ylittävät tien yhdessä'], ['k:jalkakaytava', 1, 'Katso, missä kohdassa lapsi ja aikuinen kävelevät.', 'jalkakäytävällä'], ['s:tv-regarde', 1, 'Lapsi ja aikuinen aikovat ylittää tien. Katso, mitä he tekevät ensin.', 'katsovat molempiin suuntiin'], ['s:eq-gilet', 1, 'Ryhmä kävelee tien vieressä. Katso vaatteita.', 'heijastinliivit ja aikuinen mukana'], ['s:eq-rehausseur', 1, 'Matka alkaa autolla. Katso, miten lapsi istuu.', 'turvavyö ja turvaistuin'],
  ['x:uro-tv-rougecourt', 0, 'Katso valoa ja katso, mitä lapsi tekee.', 'juoksee päin punaista'], ['x:uro-tv-entrevoitures', 0, 'Lapsi aikoo ylittää tien. Katso, mistä kohdasta.', 'autojen välistä: kukaan ei näe lasta'], ['x:uro-tv-telephone', 0, 'Katso, mitä tien ylittäjä katselee.', 'katsoo puhelinta eikä autoja'], ['x:uro-eq-sombre', 0, 'On pimeää. Katso lasten vaatteita.', 'ei heijastimia pimeässä']]);
p('K-977', 'koulumatka', 'Harjoittelemme koulumatkaa',
  ['Mitä näet matkalla? Väritä niiden kuvien ympyrät. Piirrä hienoin asia.', 'Kulkevatko he turvallisesti? Ympyröi peukalo.', 'Piirrä reitti kodista kouluun. Piirrä punainen piste sinne, missä pysähdyt ja katsot.'],
  'Lapsi harjoittelee koulumatkaa aikuisen kanssa ja tietää, missä hänen pitää pysähtyä, katsoa molempiin suuntiin ja kuunnella tarkasti.', 'Tiedän, missä pysähdyn ja katson tarkasti.',
  {
    letop: 'Kulkekaa oikea koulumatka monta kertaa: keväällä ja uudestaan elokuussa. Aikuinen päättää, milloin lapsi on valmis kulkemaan yksin. Jos jalkakäytävää ei ole, kävellään tien vasenta reunaa.',
    weten: 'Moni lapsi kulkee kouluun koulutaksilla tai bussilla. Silloin harjoitellaan pysäkkiä: odotetaan kaukana ajoradasta, ja auton annetaan lähteä, ennen kuin ylitetään tie.',
    lv: [
      { zo: 'Kulkekaa matka ensin yhdessä ja katselkaa ympärille. Lapsi värittää niiden kuvien ympyrät, jotka hän näki matkalla: niitä voi olla monta, ja jokin rivi voi jäädä tyhjäksi. Ruutuun hän piirtää matkan hienoimman asian. Jos koulu ei ole vielä tiedossa, käyttäkää päiväkotimatkaa.', b: [(env) => eigen({ rijen: kahdeksan(VARRELLA, SV.noOf(env.ctx) - 1, ['Mitä näet matkalla?', 'Mitä muuta näet matkalla?'], 'x:kijk'), n: 2, k: 4, h: 400, leadW: 90 })(env), teken({ h: 272 })], key: 'Kaikki on oikein: jokaisen matka on erilainen.', praat: ['Miten lapset täällä kulkevat kouluun: jalan, pyörällä, bussilla vai taksilla?', 'Mitä ääniä matkalla kuuluu?', 'Mistä huomaat, että koulu on lähellä?'] },
      { zo: 'Lue lause ja katsokaa kuvaa yhdessä. Kulkevatko he niin, että kaikki pääsevät turvallisesti perille?', b: [oordeel({ n: 4, h: 690, bank: TV })], praat: ['Missä me ylitämme tien? Miksi juuri siitä?', 'Missä heijastimesi on?', 'Mitä teet, jos pallo vierii tielle?'] },
      { zo: 'Kartalla on koti ja koulu. Katsokaa ensin, mitä niiden välissä on. Lapsi piirtää reitin kodista kouluun: autotien yli mennään suojatietä pitkin. Alareunan kuvat ovat ehdotuksia: niitä voi piirtää tien varrelle. Piirtäkää yhdessä punainen piste sinne, missä pitää pysähtyä ja katsoa.', b: [Z.route({ h: 690, a: 'x:hus#gul', b: 'k:koulu', wat: VARRELLA })], key: 'Reittejä on monta. Punainen piste on suojatien edessä: siinä pysähdytään, katsotaan molempiin suuntiin ja kuunnellaan.', praat: ['Kenen kanssa voit kulkea matkan?', 'Mitä teet, jos eksyt matkalla?', 'Mikä kohta matkalla on vaikein?'] },
    ],
  });

/* ================================================================ K-589 */
const ILO = [['uudet kaverit', 'a:hej'], ['oma reppu', 'accessories/backpack'], ['välitunti', 'x:skolegaard'], ['lukemaan oppiminen', 'a:lashorna'], ['numerot', 'x:time#tall'], ['liikuntasali', 'x:gymsal'], ['kirjasto', 's:salle-biblio'], ['iltapäiväkerho', 'x:sforom'], ['maalaaminen', 'o:ac-peinture'], ['laulaminen', 'a:sjunger'], ['kouluruoka', 's:salle-cantine'], ['opettaja', 'x:time#abc']];
const IHM = [['missä vessa on', 's:salle-toilettes'], ['kuka opettaja on', 'x:time#abc'], ['mitä ruokana on', 's:salle-cantine'], ['mihin takki ripustetaan', 'x:garderobe'], ['miten kouluun kuljetaan', 'k:jalkakaytava'], ['kenen kanssa leikitään', 'a:ser'], ['mitä repussa on', 'accessories/backpack'], ['kuka auttaa', 'k:ohjaaja']];
/** what the child is curious about: four of eight, never a picture that is already in the other row */
const ihm4 = (s, pois = []) => IHM.map((_, j) => IHM[(s + j) % IHM.length]).filter((q) => !pois.includes(q[1])).slice(0, 4);
p('K-589', 'odotankoulua', 'Odotan koulua ja kysyn',
  ['Mitä odotat koulussa eniten? Väritä joka riviltä yksi ympyrä. Piirrä mukavin asia.', 'Mitä odotat? Mitä ihmettelet? Väritä kaksi ympyrää. Piirrä kysymyksesi.', 'Kirjoita nimesi. Mitä ihmettelet? Väritä yksi ympyrä. Piirrä tervehdys koululle.'],
  'Lapsi kertoo, mitä hän koulussa odottaa, mikä mietityttää tai jännittää, ja keksii kysymyksen, joka lähetetään koululle.', 'Kerron, mitä koulussa odotan, ja kysyn siitä.',
  {
    letop: 'Jännittää saa. Sano: moni odottaa ja jännittää yhtä aikaa. Älä lupaa, että kaikki on hauskaa, vaan kerro, kuka auttaa. Monisteet lähetetään koululle vain huoltajien luvalla.',
    lv: [
      { zo: 'Katsokaa kuvat yhdessä. Lapsi värittää kummaltakin riviltä sen kuvan ympyrän, jota hän odottaa. Ruutuun hän piirtää sen, mitä odottaa eniten.', b: [(env) => eigen({ rijen: kahdeksan(ILO, SV.noOf(env.ctx) - 1, ['Mitä koulussa odotat?', 'Mitä muuta odotat?'], 'k:koulu'), n: 2, k: 4, h: 360 })(env), teken({ h: 310 })], key: 'Kaikki on oikein. Kirjoita muistiin, mitä lapsi kertoo.', praat: ['Kenet tunnet, joka käy jo koulua?', 'Mikä koulussa on samanlaista kuin täällä?', 'Mitä koulussa voi leikkiä?'] },
      { zo: 'Ylärivillä lapsi värittää sen kuvan ympyrän, jota hän odottaa. Kysymysmerkin rivillä hän värittää sen kuvan ympyrän, josta hän haluaa tietää lisää. Ruutuun hän piirtää oman kysymyksensä, ja aikuinen kirjoittaa sen.', b: [(env) => { const v = (SV.noOf(env.ctx) - 1) % 5; const ylos = kahdeksan(ILO, v, ['Mitä koulussa odotat?', ''], 'k:koulu')[1]; return eigen({ rijen: [{ ...ylos, say: 'Mitä koulussa odotat?' }, { lead: 'o:ico-pense', say: 'Mistä haluat tietää lisää?', o: ihm4(v * 3, ylos.o.map((q) => q[1])) }], n: 2, k: 4, h: 360 })(env); }, teken({ h: 310, bij: ['o:ico-pense'] })], key: 'Kaikki on oikein. Kootkaa kysymykset ja etsikää vastaukset yhdessä.', praat: ['Kuka osaa vastata kysymykseesi?', 'Mikä auttaa, kun jännittää?', 'Mitä kaveri ihmettelee?'] },
      { zo: 'Lapsi kirjoittaa nimensä niin kuin osaa. Sitten hän värittää sen kuvan ympyrän, josta hän haluaa tietää lisää. Ruutuun hän piirtää tervehdyksen koululle, ja aikuinen kirjoittaa hänen kysymyksensä.', b: [Z.naam({ h: 96, p: 'o:ico-moi' }), (env) => eigen({ rijen: [{ lead: 'o:ico-pense', say: 'Mistä haluat tietää lisää?', o: ihm4((SV.noOf(env.ctx) - 1) * 3 + 2) }], n: 1, k: 4, h: 190 })(env), teken({ h: 380, bij: ['k:koulu'] })], key: 'Kaikki on oikein. Lukekaa koulun vastaukset yhdessä, kun ne tulevat.', praat: ['Mitä ekaluokkalaiset voisivat kertoa meille?', 'Miten tervehdit uutta opettajaa?', 'Mitä haluat näyttää koulussa?'] },
    ],
  });

/* ================================================================ K-590 */
const MUISTO = { paikka: ['o:rep-arbre', 'paras paikka täällä'], kaveri: ['o:ico-avec', 'joku, josta pidät täällä'], oppi: ['o:planta', 'jotain, mitä opit'], leikki: ['toys/ball', 'hauskin leikki'], retki: ['a:gaut', 'retki, jolla olimme'], ruoka: ['o:couvert', 'hyvä ruoka, jota söimme'], laulu: ['music/note', 'laulu, jota lauloimme'], juhla: ['k:kevatjuhla', 'meidän kevätjuhlamme'], kiitos: ['o:ico-coeurvite', 'joku, jolle haluat sanoa kiitos'], kasi: ['k:kadenjalki', ''] };
const KEHYS = { 1: ['paikka', 'leikki', 'retki', 'laulu', 'ruoka'].map((q) => [q, 'kiitos']), 2: [['paikka', 'oppi', 'kiitos'], ['leikki', 'juhla', 'kiitos'], ['laulu', 'retki', 'kiitos'], ['ruoka', 'kaveri', 'kiitos'], ['juhla', 'oppi', 'kiitos']], 3: [['oppi', 'kaveri', 'kiitos', 'kasi'], ['retki', 'leikki', 'kiitos', 'kasi'], ['ruoka', 'paikka', 'kiitos', 'kasi'], ['laulu', 'oppi', 'kiitos', 'kasi'], ['leikki', 'juhla', 'kiitos', 'kasi']] };
const kehykset = ({ lv, h }) => vrij((env) => { const L = KEHYS[lv][(SV.noOf(env.ctx) - 1) % 5], c = lv === 3 ? 2 : 1, rw = Math.ceil(L.length / c), g = 12, w = Math.floor((V - (c - 1) * g) / c), rh = Math.floor((h - (rw - 1) * g) / rw);
  return { rows: L.length, words: [L.join('+')], say: L.map((k) => (k === 'kasi' ? 'Painetaan tähän kädenjälkesi.' : `Piirrä ${MUISTO[k][1]}.`)), html: `<div style="display:grid;grid-template-columns:repeat(${c},${w}px);gap:${g}px;width:${V}px;flex-shrink:0">${L.map((k, i) => `<div class="vk-draw" data-dk-box data-vk-draw="1" style="position:relative;width:${w}px;height:${rh}px"><div style="position:absolute;left:8px;top:8px;display:flex;align-items:center;gap:8px">${num(i + 1 + env.first)}${pic(MUISTO[k][0], 66, 58, again)}</div></div>`).join('')}</div>` }; });
p('K-590', 'kiitosvuosi', 'Kiitos, esikouluvuosi!',
  ['Kuuntele. Piirrä muisto ja joku, jota haluat kiittää. Kulman kuva auttaa.', 'Kuuntele. Piirrä kaksi muistoa ja joku, jota haluat kiittää. Kulman kuva auttaa.', 'Kuuntele ja piirrä kolmeen ruutuun. Viimeiseen ruutuun painetaan kädenjälkesi.'],
  'Lapsi muistelee esiopetusvuotta, kertoo siitä piirtämällä ja sanoo kavereille ja aikuisille hyvästit sillä tavalla, joka tuntuu hyvältä.', 'Muistelen esikouluvuotta ja sanon kiitos.',
  {
    letop: 'Ero on iloinen ja haikea yhtä aikaa. Joku on ehkä muuttanut tai tullut ryhmään vasta äsken: hänen muistonsa ovat yhtä tärkeitä. Moniste jää lapsen omaan kansioon.',
    lv: [
      { zo: 'Katsokaa ensin kuvia vuoden varrelta. Lue, mitä ruutuun piirretään. Kirjoita piirroksen alle lapsen sanat juuri niin kuin hän ne sanoo.', b: [kehykset({ lv: 1, h: 690 })], key: 'Kaikki muistot ovat oikein.', praat: ['Mikä vuoden aikana oli hauskaa? Mikä oli alussa vaikeaa?', 'Mitä toivot, että muutkin muistavat?', 'Mikä nauratti sinua tänä vuonna?'] },
      { zo: 'Lue, mitä kuhunkin ruutuun piirretään, yksi kerrallaan. Voitte käyttää kolme päivää. Kirjoita lapsen sanat piirroksen viereen.', b: [kehykset({ lv: 2, h: 690 })], key: 'Kaikki muistot ovat oikein.', praat: ['Kenelle haluat sanoa kiitos?', 'Mitä opit kaverilta?', 'Mitä haluat vielä tehdä ennen kesää?'] },
      { zo: 'Lue, mitä kolmeen ensimmäiseen ruutuun piirretään. Viimeiseen ruutuun maalaatte lapsen käden ja painatte sen paperille, tai piirrätte käden ääriviivat. Kirjoita päivämäärä ja lapsen sanat.', b: [kehykset({ lv: 3, h: 690 })], key: 'Kaikki muistot ovat oikein.', praat: ['Mitä haluat kertoa lapsille, jotka aloittavat täällä syksyllä?', 'Miten sanomme hyvästit?', 'Mitä otat mukaasi kouluun, vaikka se ei mahdu reppuun?'] },
    ],
  });

module.exports = LIST;
