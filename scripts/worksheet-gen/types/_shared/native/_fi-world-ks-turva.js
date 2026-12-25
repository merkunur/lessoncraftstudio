/**
 * _fi-world-ks-turva.js: the Finnish esiopetus pages of batch fi-world-ks for the unit about safety (fik-ymp-turva).
 * The form of an entry stands in _fi-world-ks-syksy.js. The children on the pictures of a danger look startled or neutral (x:uro-*).
 */
'use strict';
const K = require('./_fi-world-ks-kit.js'), Z = require('./_fi-world-ks-blok.js');
const { V, kies, tabel, oordeel, klopt, hoor, orde, eigen, teken, vrij, add } = K;
add(require('../../../data/sach/fi-world-ks.js').D);
const TH = require('./_sv-p-themes-art.js');
const LIST = [];
const p = (id, mode, title, lv, full, short, spec, nieuw) => LIST.push({ id, mode, title, lv, doel: short, full, short, spec: { doel: full, ...spec }, ...(nieuw ? { nieuw } : {}) });

/* ---------------------------------------------------------------- K-803 */
const PUKU = [
  { g: 'pyora', say: 'Lähdemme pyöräilemään. Mitä puemme?', l: 's:eq-velo', r: ['kypärä', 'o:hjalm'], ei: ['rulla'] }, { g: 'rulla', say: 'Lähdemme rullaluistelemaan. Mitä puemme?', l: 'n:skeeler', r: ['kypärä ja polvisuojat', 'n:helmknie'], ei: ['pyora'] },
  { g: 'auto', say: 'Lähdemme autolla. Missä lapsi istuu?', l: 'vehicles/car', r: ['turvaistuin', 'x:bilstol'], ei: [] }, { g: 'pimea', say: 'Kävelemme, kun ulkona on pimeää. Mitä kiinnitämme takkiin?', l: 'x:uro-eq-sombre', r: ['heijastin', 'x:refleks'], ei: ['pyora', 'rulla'] },
  { g: 'vene', say: 'Lähdemme veneellä. Mitä puemme?', l: 'vehicles/sailboat', r: ['pelastusliivit', 'a:flytvast'], ei: ['uinti'] }, { g: 'uinti', say: 'Lapsi menee veteen. Kuka on aivan vieressä?', l: 's:eq-piscine', r: ['aikuinen', 'o:brassards'], x: [['koira', 'pets/dog'], ['nalle', 'toys/teddy_bear'], ['kumiankka', 'x:badeand']] },
];
p('K-803', 'kypara-vyo', 'Kypärä päähän ja vyö kiinni',
  ['Mitä tarvitsemme? Ympyröi yksi kuva joka riviltä.', 'Katso tarkasti. Onko se turvallista? Ympyröi peukalo.', 'Kuuntele. Onko se oikein? Ympyröi peukalo. Piirrä alas itsesi pyörän selkään.'],
  'Lapsi tietää, miksi käytämme kypärää, turvavyötä, turvaistuinta, heijastinta ja pelastusliivejä, ja osaa pyytää niitä itse.', 'Kerron, miksi käytän kypärää, vyötä ja heijastinta.',
  {
    letop: 'Vedessä aikuinen on niin lähellä, että hän ylettyy lapseen. Kellukkeet eivät korvaa aikuista. Pelastusliivit puetaan jo laiturilla. Pyöräilykypärä otetaan pois, ennen kuin mennään kiipeilytelineeseen: remmi voi tarttua kiinni.',
    weten: 'Heijastin näkyy, kun auton valo osuu siihen. Alle 135 cm pitkä lapsi istuu autossa turvaistuimessa tai istuinkorokkeella. Kypärä istuu suorassa ja peittää otsan, ja sen remmi on kiinni leuan alla.',
    lv: [
      { zo: 'Ottakaa esiin oikea kypärä ja heijastin ja kokeilkaa niitä. Lue sitten, mitä teemme. Lapsi ympyröi sen, mikä tekee siitä turvallista.',
        b: [kies({ n: 4, k: 3, h: 690, leadW: 170, picMax: 120, free: true, bank: PUKU.map((q) => ({ g: q.g, say: q.say, lead: q.l, r: q.r, x: q.x || PUKU.filter((z) => z !== q && z.g !== 'uinti' && !q.ei.includes(z.g) && !z.ei.includes(q.g)).map((z) => z.r).concat([['sateenvarjo', 'accessories/umbrella'], ['hiekkalapio', 'toys/shovel']]) })).concat([['Lähdemme luistelemaan. Mitä panemme päähän?', 'k:luistelu'], ['Lähdemme pulkkamäkeen. Mitä panemme päähän?', 'k:pulkkamaki']].map(([say, lead]) => ({ g: 'pyora', say, lead, r: ['kypärä', 'o:hjalm'], x: [['sateenvarjo', 'accessories/umbrella'], ['pelastusliivit', 'a:flytvast'], ['hiekkalapio', 'toys/shovel']] }))) })], praat: 'Kuka auttaa sinua kiinnittämään turvavyön?' },
      { zo: 'Lue lause ja katsokaa kuvaa tarkasti. Onko niin turvallista? Lapsi ympyröi peukalon ja kertoo, mistä hän sen näki.',
        b: [oordeel({ n: 4, h: 690, bank: [{ ok: true, p: 's:eq-casque', say: 'Lapsi pyöräilee. Katso päätä.', key: 'kypärä istuu suorassa' }, { ok: true, p: 's:eq-rehausseur', say: 'Lapsi on autossa. Katso vyötä.', key: 'lapsi istuu omassa istuimessaan, ja vyö on kiinni' }, { ok: true, p: 's:eq-gilet', say: 'Ryhmä kävelee tien reunassa. Katso vaatteita.', key: 'huomioliivit' }, { ok: true, p: 's:eq-trotcasque', say: 'Lapsi potkulautailee. Katso päätä.', key: 'kypärä istuu suorassa' }, { ok: true, p: 'm:bussbelte', say: 'Lapsi matkustaa bussissa. Katso vyötä.', key: 'vyö on kiinni' }, { ok: false, p: 'x:uro-eq-debout', say: 'Lapsi on autossa. Miten hän matkustaa?', key: 'lapsi seisoo, eikä vyö ole kiinni' }, { ok: false, p: 'x:uro-eq-bras', say: 'Pieni lapsi on autossa. Missä hän istuu?', key: 'lapsi istuu sylissä eikä omassa istuimessaan' }, { ok: false, p: 'x:uro-eq-casquemal', say: 'Lapsella on kypärä. Miten se istuu?', key: 'kypärä on vinossa, ja remmi on auki' }, { ok: false, p: 'x:uro-eq-sombre', say: 'Lapset kävelevät pimeällä. Katso vaatteita.', key: 'kenelläkään ei ole heijastinta' }] })], praat: 'Mitä pitää tehdä toisin kuvassa, jossa peukalo osoittaa alas?' },
      { zo: 'Lue lauseet yksi kerrallaan. Lapsi ympyröi peukalon. Ruutuun hän piirtää itsensä ja kaiken, mitä hän tarvitsee pyöräretkellä.',
        b: [klopt({ n: 5, h: 470, bank: [{ t: 'Autossa istun omassa turvaistuimessani.', ok: true }, { t: 'Vyö on kiinni, ennen kuin auto lähtee.', ok: true }, { t: 'Kypärän remmi on kiinni leuan alla.', ok: true }, { t: 'Pimeällä minulla on heijastin.', ok: true }, { t: 'Myös aikuiset käyttävät autossa turvavyötä.', ok: true }, { t: 'Avaan vyön, kun olemme melkein kotona.', ok: false }, { t: 'Kypärä on takaraivolla, ja otsa näkyy.', ok: false }, { t: 'Pimeällä kuljettaja näkee minut aina.', ok: false }, { t: 'Autossa saa seistä, jos matka on lyhyt.', ok: false }, { t: 'Riisun pelastusliivit veneessä, kun tulee kuuma.', ok: false }] }), teken({ h: 206 })], praat: 'Miksi vyö pannaan kiinni myös lyhyellä matkalla?' },
    ],
  });

/* ---------------------------------------------------------------- K-804 */
const PAIKKA = [{ p: 's:parcmaman#0', ok: true, say: 'Lapset pelaavat puistossa.', key: 'aikuinen on mukana' }, { p: 's:sablenounou#1', ok: true, say: 'Lapset leikkivät hiekkalaatikolla.', key: 'aikuinen on lähellä' }, { p: 's:hage#2', ok: true, say: 'Lapset hyppivät ruutua pihalla.', key: 'aikuinen on mukana' }, { p: 's:skogvuxen#3', ok: true, say: 'Lapset ovat metsässä.', key: 'aikuinen on mukana' }, { p: 's:toboggan#4', ok: true, say: 'Lapset laskevat liukumäkeä.', key: 'leikkipaikka' }, { p: 'x:uro-brygga#*', ok: false, say: 'Lapsi on yksin laiturilla.', key: 'vesi, eikä aikuista ole' }, { p: 'x:uro-bygge#*', ok: false, say: 'Lapsi seisoo työmaan vieressä.', key: 'työmaa' }, { p: 'x:uro-vag#*', ok: false, say: 'Pallo vieri tielle.', key: 'autoja' }, { p: 'x:uro-parking#*', ok: false, say: 'Lapsi leikkii parkkipaikalla.', key: 'autoja, jotka peruuttavat' }, { p: 's:isen#*', ok: false, say: 'Lapsi on yksin jäällä.', key: 'jää voi pettää' }];
const PLAUSE = [{ t: 'Kaivan lumilinnaa tien vieressä olevaan lumikasaan.', ok: false }, { t: 'Leikin räystään alla, vaikka katolla on paljon lunta.', ok: false }, { t: 'Piiloudun auton taakse.', ok: false }, { t: 'Menen katsomaan, kantaako jää.', ok: false }, { t: 'Leikin siellä, missä aikuinen näkee minut.', ok: true }, { t: 'Kerron aikuiselle, ennen kuin menen toiselle pihalle.', ok: true }, { t: 'Pallo vierii tielle. Pysähdyn ja kutsun aikuisen.', ok: true }, { t: 'Leikin aidan sisäpuolella, kun portti on kiinni.', ok: true }];
const TOISIN = [
  { v: 'Lapsi on yksin laiturilla. Mitä teemme toisin?', r: 'Aikuinen tulee mukaan, ja lapsi pukee pelastusliivit.', x: ['Lapsi riisuu ensin kengät ja istuu sitten laiturille.', 'Lapsi menee lähemmäs reunaa.', 'Lapsi laulaa kovaa.'], lead: 'x:uro-brygga#6' }, { v: 'Lapsi leikkii pallolla tien vieressä. Mitä teemme toisin?', r: 'Lapsi menee puistoon pelaamaan.', x: ['Lapsi leikkii tien toisella puolella.', 'Lapsi vaihtaa isompaan palloon.', 'Lapsi juoksee nopeammin.'], lead: 'x:uro-vag#5' },
  { v: 'Portti on auki tielle. Mitä teemme toisin?', r: 'Aikuinen sulkee portin.', x: ['Lapset leikkivät aivan portin vieressä.', 'Portti saa olla tänään auki.', 'Lapset juoksevat katsomaan autoja.'], lead: 'x:uro-grilleouverte#0' }, { v: 'Lapsi pyöräilee ilman kypärää. Mitä teemme toisin?', r: 'Lapsi panee kypärän päähän.', x: ['Lapsi panee pipon päähän.', 'Lapsi pyöräilee nopeammin.', 'Lapsi pitää kiinni vain yhdellä kädellä.'], lead: 'x:uro-velotete#4' },
  { v: 'Lapsi on yksin jäällä. Mitä teemme toisin?', r: 'Lapsi leikkii lumessa rannalla aikuisen kanssa.', x: ['Lapsi kävelee jäällä hitaammin ja varovasti.', 'Lapsi hyppää ja kokeilee, kantaako jää.', 'Lapsi pukee luistimet.'], lead: 's:isen#0' }, { v: 'Lapsi seisoo työmaan vieressä. Mitä teemme toisin?', r: 'Lapsi lähtee leikkimään muualle.', x: ['Lapsi ryömii aidan ali.', 'Lapsi pukee saappaat.', 'Lapsi kiipeää ylös, jotta näkee paremmin.'], lead: 'x:uro-bygge#7' },
];
p('K-804', 'leikkipaikka', 'Hyvä paikka leikkiä',
  ['Onko tämä hyvä paikka leikkiä? Ympyröi peukalo.', 'Katso kuvat ja kuuntele lauseet. Onko se turvallista? Ympyröi peukalo.', 'Kuuntele. Mitä teemme toisin? Ympyröi 1, 2 tai 3. Piirrä alas turvallinen paikka.'],
  'Lapsi tunnistaa turvallisen paikan leikkiä: se on kaukana autoista ja vedestä ja niin lähellä aikuista, että aikuinen näkee lapsen.', 'Valitsen paikan, jossa on turvallista leikkiä.',
  {
    letop: 'Lapsi ei mene yksin veden ääreen, vaikka vesi on matalaa ja hän osaa uida. Jäälle mennään vain aikuisen kanssa, joka on mitannut jään. Tien varren lumikasassa ei leikitä: aura-auton kuljettaja ei näe lasta.',
    lv: [
      { zo: 'Katsokaa kuvaa: missä lapset ovat? Onko siellä autoja, vettä tai aikuinen? Lapsi ympyröi peukalon ja kertoo, miksi.',
        b: [oordeel({ n: 4, h: 690, bank: PAIKKA })], praat: 'Mihin lapsi voisi mennä leikkimään, kun paikka ei ole hyvä?' },
      { zo: 'Aloittakaa kuvista. Lue sitten kaksi lausetta. Lapsi ympyröi joka kerta yhden peukalon ja kertoo, miksi.',
        b: [oordeel({ n: 4, cols: 2, h: 490, bank: PAIKKA }), klopt({ n: 2, h: 186, bank: PLAUSE })], praat: 'Mihin asti meidän pihallamme saa mennä?' },
      { zo: 'Mikään näistä paikoista ei ole vielä turvallinen. Lapsi kertoo ensin, mikä on vaarallista. Lue sitten kolme lausetta. Ruutuun lapsi piirtää paikan, jossa on hyvä leikkiä.',
        b: [hoor({ n: 3, h: 420, leadW: 178, bank: TOISIN }), teken({ h: 250 })], praat: 'Pallo vierii tielle. Mitä teemme? Harjoitelkaa: pysähdy, kutsu aikuinen.' },
    ],
  });

/* ---------------------------------------------------------------- K-983 */
const VARIT = ['rod', 'gul', 'hvit', 'bla', 'gronn'], talo = (n, i) => [`talo numero ${n}`, `x:hus#${VARIT[i % 5]}.${n}`], LUKU = { 1: 'yksi', 2: 'kaksi', 3: 'kolme', 4: 'neljä', 5: 'viisi', 6: 'kuusi', 7: 'seitsemän', 8: 'kahdeksan', 9: 'yhdeksän', 10: 'kymmenen', 11: 'yksitoista', 12: 'kaksitoista' };
p('K-983', 'osoite', 'Osaan oman osoitteeni',
  ['Kuuntele numero. Mikä talo se on? Ympyröi se.', 'Missä talossa on pienin numero? Kirjoita sen alle 1. Jatka: 2, 3 ja 4.', 'Kuuntele numero ja ympyröi talo. Kirjoita osoitteesi aikuisen kanssa. Piirrä ovesi.'],
  'Lapsi osaa sanoa oman nimensä ja osoitteensa, siis kadun, talon numeron ja paikkakunnan, ja tietää, milloin osoitetta tarvitaan.', 'Osaan sanoa, millä kadulla ja missä talossa asun.',
  {
    letop: 'Osoite on yksityinen: moniste jää lapsen omaan kansioon tai lähtee kotiin. Jos lapsella on kaksi kotia, hänellä on kaksi osoitetta. Joidenkin lasten osoite on salainen: silloin lapsi käyttää esiopetuspaikan osoitetta.',
    lv: [
      { zo: 'Lue numero. Lapsi etsii talon, jonka oven yläpuolella numero on, ja ympyröi sen.',
        b: [kies({ n: 4, k: 3, h: 690, picMax: 150, free: true, namen: false, bank: [[3, 8, 5], [6, 9, 4], [7, 1, 2], [9, 6, 8], [4, 7, 1], [5, 2, 3], [8, 3, 6], [2, 5, 7], [10, 1, 9], [1, 7, 4]].map(([n, a, b], i) => ({ g: 't' + i, say: `Kirje menee taloon numero ${LUKU[n]}. Mikä talo se on?`, r: talo(n, i), x: [talo(a, i + 1), talo(b, i + 2)] })) })], praat: 'Missä täällä näkyy talojen numeroita?' },
      { zo: 'Lukekaa numerot yhdessä. Monella kadulla yhdellä puolella ovat numerot 1, 3 ja 5 ja toisella puolella 2, 4 ja 6. Lapsi kirjoittaa 1 pienimmän numeron alle ja jatkaa suurimpaan asti.',
        b: [orde({ cols: 2, h: 690, rijen: [[3, 5, 7, 9], [2, 4, 6, 8], [1, 4, 8, 12], [5, 6, 9, 11], [2, 7, 10, 12]].map((l, j) => l.map((n, i) => ({ w: 'numero ' + n, p: talo(n, i + j)[1] }))) })], praat: 'Miten postinkantaja löytää oikean talon?' },
      { zo: 'Lapsi sanoo sinulle kahden kesken nimensä, katunsa, talon numeron ja paikkakunnan. Kirjoita ne viivoille; lapsi kirjoittaa itse sen, minkä osaa. Ruutuun hän piirtää kotinsa oven ja numeron.',
        b: [kies({ n: 1, k: 5, h: 170, picMax: 112, free: true, namen: false, bank: [[12, 2, 11, 10, 1], [10, 1, 12, 11, 9], [11, 1, 10, 12, 7], [9, 6, 10, 8, 5], [8, 10, 2, 11, 6]].map(([n, ...x], i) => ({ g: 'u' + i, say: `Mikä on talo numero ${LUKU[n]}?`, r: talo(n, i), x: x.map((z, j) => talo(z, i + j + 1)) })) }), Z.regels({ h: 240, rijen: ['o:ico-moi', 'x:hus#rod', 'w:kyrkan'] }), teken({ h: 256 })], key: 'Viivoille tulevat nimi, katu ja talon numero sekä paikkakunta. Harjoitelkaa osoitetta loruna.', praat: 'Milloin on hyvä osata osoite ulkoa?' },
    ],
  });

/* ---------------------------------------------------------------- K-970 */
const HATA = [['talo palaa', 'm:huset_brenner'], ['joku ei herää', 'a:medvetslos'], ['joku on pudonnut jäihin', 'a:isvak'], ['kaksi autoa on törmännyt', 'a:krock'], ['metsä palaa', 'x:skogbrann'], ['joku makaa maassa eikä vastaa', 'x:opaligt']], HARMI = [['nalle putosi', 'a:tappat'], ['kynä katkesi', 'a:bruten'], ['polveen tuli naarmu', 's:genou'], ['maito kaatui', 's:laitrenverse'], ['vetoketju on jumissa', 's:blousonbloque']];
p('K-970', 'hatanumero', 'Soitan 112: hätä vai pieni harmi?',
  ['Missä on oikea hätä? Ympyröi yksi kuva joka riviltä.', 'Soitetaanko 112 vai riittääkö, että kerron aikuiselle? Väritä oikea ympyrä.', 'Kuuntele. Mitä teet hätäpuhelussa? Ympyröi 1, 2 tai 3. Piirrä alas, missä asut.'],
  'Lapsi erottaa hädän pienestä harmista, osaa hätänumeron 112 ja tietää, mitä hätäpuhelussa kysytään ja miten siihen vastataan.', 'Tiedän, milloin ja miten soitan numeroon 112.',
  {
    letop: 'Harjoitelkaa leluluurilla tai kädellä, ei koskaan oikealla puhelimella. Jos lähellä on aikuinen, lapsi kutsuu ensin hänet. Kerro lapsille rauhallisesti: hätä on harvinainen, ja apua saa aina.',
    weten: 'Suomessa on yksi hätänumero, 112. Siitä saa ambulanssin, palokunnan ja poliisin. Puhelun saa lopettaa vasta, kun hätäkeskus antaa luvan.',
    lv: [
      { zo: 'Kertokaa, mitä kolmessa kuvassa tapahtuu. Yhdessä joku tarvitsee heti apua. Muut kaksi ovat harmillisia, mutta niistä selvitään yhdessä. Lapsi ympyröi hätäkuvan.',
        b: [kies({ n: 4, k: 3, h: 690, picMax: 138, free: true, bank: HATA.map((r, i) => ({ g: 'h' + i, say: ['Missä tarvitaan palokuntaa?', 'Missä apua tarvitaan heti?', 'Mikä näistä on oikea hätä?', 'Missä tarvitaan ambulanssia?', 'Missä tarvitaan palokuntaa?', 'Mikä näistä ei voi odottaa?'][i], r, x: HARMI })) })], praat: 'Kenelle kerrot, kun sattuu pieni harmi?' },
      { zo: 'Lue, mitä on tapahtunut. Jos joku on vaarassa, lapsi värittää puhelimen alta: aikuinen soittaa, ja lapsi soittaa itse, jos aikuista ei ole. Jos harmista selvitään yhdessä, hän värittää aikuisen alta.',
        b: [tabel({ n: 6, h: 690, headH: 124, colPx: 90, kop: [['112', 'soitetaan 112', 'm:n112'], ['aikuinen', 'kerron aikuiselle', 'o:ico-adulte']], bak: [HATA, HARMI] })], praat: 'Miksi 112 ei saa soittaa huvikseen?' },
      { zo: 'Leikkikää puhelua: sinä olet hätäkeskus. Lue kysymys ja kolme vastausta. Lapsi nostaa yhden sormen jokaiselle vastaukselle ja ympyröi oikean numeron.',
        b: [hoor({ n: 4, h: 500, bank: [
          { v: 'Hätäkeskus kysyy: Mitä on tapahtunut?', r: 'Kerron, mitä näen: talo palaa.', x: ['Kerron, mitä söimme tänään eskarissa aamupalaksi.', 'Sanon vain nimeni ja suljen puhelimen.', 'Pyydän saada puhua jonkun toisen kanssa.'] }, { v: 'Hätäkeskus kysyy: Missä olet?', r: 'Sanon osoitteen tai kerron, mitä ympärillä näkyy.', x: ['Sanon, että olen tässä, ja odotan apua.', 'Osoitan sormella ikkunasta ulos.', 'Kerron, montako vuotta täytän keväällä.'] },
          { v: 'Olet vastannut kaikkiin kysymyksiin. Mitä nyt?', r: 'Odotan, kunnes puhelun saa lopettaa.', x: ['Suljen puhelun heti.', 'Panen puhelimen reppuun ja lähden leikkimään.', 'Alan pelata puhelimella.'] }, { v: 'Aikuinen on vieressä ja osaa auttaa. Mitä teet ensin?', r: 'Kutsun aikuista.', x: ['Soitan kaverille ja kysyn häneltä.', 'Menen piiloon.', 'Haen pallon.'] },
          { v: 'Et ymmärrä, mitä hätäkeskus kysyi. Mitä teet?', r: 'Pyydän: Sanotko uudestaan?', x: ['Suljen puhelun ja soitan jollekin toiselle.', 'Olen aivan hiljaa.', 'Vastaan kyllä, vaikka en ymmärtänyt.'] }, { v: 'Joku ei herää, eikä aikuista ole lähellä. Mihin soitat?', r: 'Numeroon 112.', x: ['Kaverille.', 'Numeroon, jonka keksin itse.', 'En soita kenellekään.'] },
          { v: 'Pelottaa, kun soitat. Mitä teet?', r: 'Kerron silti, mitä on tapahtunut ja missä olen.', x: ['En sano mitään.', 'Sanon, että kaikki on hyvin eikä apua tarvita.', 'Puhun jostakin mukavammasta asiasta.'] }, { v: 'Apu on tulossa. Mitä teet?', r: 'Teen niin kuin puhelimessa neuvottiin.', x: ['Lähden etsimään ambulanssia.', 'Soitan uudestaan ja uudestaan.', 'Menen nukkumaan.'] },
        ] }), teken({ h: 180 })], praat: 'Sanokaa ääneen esiopetuspaikan osoite. Osaammeko sen kaikki?' },
    ],
  });

/* ---------------------------------------------------------------- K-994 */
const PALO = [['paloauto', 'su/brannbil'], ['paloletku', 'su/brannslange'], ['tikkaat', 'tools/ladder'], ['palomiehen housut ja saappaat', 'su/brannstovler'], ['sammutin', 'around the house/fire_extinguisher']], EIP = [['kitara', 'music/guitar'], ['tulppaani', 'spring/tulip'], ['väriliitu', 'classroom/crayon'], ['palapeli', 'activities/puzzle'], ['jäätelö', 'desserts and sweets/ice_cream'], ['kumiankka', 'x:badeand']];
p('K-994', 'palokunta', 'Palokunnan varusteet',
  ['Tarvitseeko palokunta sitä työssään? Väritä oikea ympyrä.', 'Mitä palokunta tarvitsee nyt? Ympyröi yksi kuva joka riviltä.', 'Kuuntele. Onko se oikein? Ympyröi peukalo. Piirrä paloautoon varusteet.'],
  'Lapsi kertoo, mitä varusteita palokunta käyttää ja mihin, ja tietää, että tulipalosta lähdetään ulos ja soitetaan sitten 112.', 'Kerron, mihin palokunta käyttää varusteitaan.',
  {
    letop: 'Tulitikut ja sytytin kuuluvat aikuiselle. Jos lapsi löytää ne, hän ei koske vaan kertoo aikuiselle. Näyttäkää lapsille, mistä teiltä pääsee ulos ja missä on kokoontumispaikka.',
    weten: 'Kun palovaroitin soi: ulos heti, tavarat jäävät sisään, ja 112 soitetaan ulkoa. Ovi suljetaan perässä, eikä savuiseen porraskäytävään mennä: silloin pysytään kotona suljetun oven takana ja soitetaan 112. Moni paloasema järjestää avoimia ovia tai vierailuja ryhmille.',
    lv: [
      { zo: 'Katsokaa ensin yhdessä: missä meillä on sammutin, ja missä on palovaroitin? Lue kuvan nimi. Lapsi värittää yhden ympyrän.',
        b: [tabel({ n: 6, h: 690, headH: 124, colPx: 90, kop: [['tarvitsee', 'palokunta tarvitsee', 'su/brandman-norden'], ['ei', 'ei tarvitse työssä', 'o:hab-pavillon']], bak: [PALO, EIP] })], praat: 'Mitä kaikkea muuta paloautossa on?' },
      { zo: 'Lue, mitä palokunta tekee. Lapsi ympyröi sen, mitä siihen tarvitaan, ja näyttää liikkeen: vedä letkua, kiipeä tikkaille.',
        b: [kies({ n: 4, k: 3, h: 690, picMax: 138, free: true, bank: [{ g: 'p1', say: 'Hälytys! Mikä lähtee liikkeelle?', r: PALO[0], x: [PALO[2], PALO[4], PALO[1]] }, { g: 'p2', say: 'Kissa istuu korkealla puussa. Millä palomies pääsee sen luo?', r: PALO[2], x: [PALO[1], PALO[4], PALO[3]] }, { g: 'p3', say: 'Vesi täytyy saada perille asti. Mitä pitkin se kulkee?', r: PALO[1], x: [PALO[2], PALO[3]] }, { g: 'p4', say: 'Jalat täytyy suojata kuumalta. Mitä puetaan?', r: PALO[3], x: [PALO[4], PALO[2], PALO[1]] }, { g: 'p5', say: 'Roskakorissa on pieni liekki. Mitä aikuinen hakee seinältä?', r: PALO[4], x: [PALO[2], PALO[3]] }, { g: 'p1', say: 'Kaukana metsästä nousee savua. Mikä lähtee sinne?', r: PALO[0], x: [PALO[1], PALO[2], PALO[4]] }, { g: 'p3', say: 'Liekit sammutetaan vedellä. Mistä vesi suihkuaa?', r: PALO[1], x: [PALO[2], PALO[3]] }, { g: 'p6', say: 'Joku odottaa apua korkealla ikkunassa. Millä palomies pääsee sinne?', r: PALO[2], x: [PALO[3], PALO[4], PALO[1]] }] })], praat: 'Kun palovaroitin soi, lähdemme ulos. Mikä on meidän reittimme?' },
      { zo: 'Lue lauseet. Lapsi ympyröi peukalon. Alhaalla on paloauto, joka on vielä tyhjä: lapsi piirtää siihen kaiken, mitä palokunta tarvitsee.',
        b: [klopt({ n: 4, h: 370, bank: [{ t: 'Palovaroitin soi. Lähden heti ulos.', ok: true }, { t: 'Kun olemme ulkona, soitamme 112.', ok: true }, { t: 'Lähden ulos, ja ovi suljetaan perässäni.', ok: true }, { t: 'Löydän tulitikut. En koske vaan kerron aikuiselle.', ok: true }, { t: 'Aikuinen puhaltaa kynttilän sammuksiin, kun lähdemme huoneesta.', ok: true }, { t: 'Palovaroitin soi. Etsin ensin leluni.', ok: false }, { t: 'Menen piiloon sängyn alle, kun haisee savu.', ok: false }, { t: 'Menen takaisin sisään hakemaan takin.', ok: false }, { t: 'Kokeilen, syttyykö tulitikku.', ok: false }] }), vrij(() => ({ html: `<div class="vk-draw" data-dk-box data-vk-draw="1" style="width:${V}px;height:306px;display:flex;align-items:center;justify-content:center;flex-shrink:0">${TH.truckOutline(620, 286)}</div>` }))], key: 'Paloautoon lapsi piirtää esimerkiksi letkun, tikkaat, sammuttimen ja ihmisiä.', praat: 'Missä on meidän kokoontumispaikkamme ulkona?' },
    ],
  });

/* ---------------------------------------------------------------- K-902 */
const TERA = [['veitsi', 'kitchen tools/knife'], ['saha', 'tools/handsaw'], ['rikkinäinen lasi', 'o:verrecasse'], ['raastin', 'kitchen tools/grater'], ['isot teräväkärkiset sakset', 'o:grandsciseaux'], ['kuorimaveitsi', 'kitchen tools/peeler']], KUUMA = [['höyryävä kattila', 'o:casserolefume'], ['nuotio', 'camping/campfire'], ['saunan kiuas', 'su/kiuas'], ['grilli', 'camping/grill'], ['uuni', 'around the house/oven'], ['silitysrauta', 'around the house/iron']], ITSE = ['lusikka', ['pyöreäkärkiset sakset', 'o:ciseauxronds'], 'pensseli', ['kampa', 'around the house/comb'], ['kirja', 'classroom/book']];
p('K-902', 'teravakuuma', 'Terävä tai kuuma',
  ['Onko se terävä vai kuuma? Väritä oikea ympyrä.', 'Käytänkö sitä itse vai aikuisen kanssa? Väritä oikea ympyrä.', 'Kuuntele. Toimiiko lapsi oikein? Ympyröi peukalo. Piirrä alas, mikä teillä on kuumaa.'],
  'Lapsi tunnistaa kotona ja eskarissa terävät ja kuumat esineet ja tietää, mitä hän käyttää itse ja mitä vain aikuisen kanssa.', 'Tunnistan terävät ja kuumat asiat ja olen varovainen.',
  {
    letop: 'Jos lapsi saa palovamman, sitä viilennetään heti viileällä vedellä noin kymmenen minuuttia. Jos lasi menee rikki, lapsi seisoo paikallaan ja aikuinen siivoaa.',
    weten: 'Terävän välineen käyttöä opetellaan: aikuinen näyttää, istuu vieressä ja katsoo. Moni eskarilainen vuolee puukolla aikuisen vieressä: istutaan, ja terä liikkuu itsestä poispäin.',
    lv: [
      { zo: 'Miettikää yhdessä: mikä meillä pistää tai viiltää, ja mikä polttaa? Lue kuvan nimi. Lapsi värittää yhden ympyrän.',
        b: [tabel({ n: 6, h: 690, headH: 124, colPx: 84, kop: [['terava', 'terävä', 'o:ico-coupe'], ['kuuma', 'kuuma', 'o:ico-brule']], bak: [TERA, KUUMA] })], praat: 'Kuuma ei aina näytä kuumalta. Mistä tiedät, että uuni on kuuma?' },
      { zo: 'Lue kuvan nimi. Mitä meillä on sovittu? Lapsi värittää ympyrän: käytän itse, tai käytän vain, kun aikuinen on vieressä.',
        b: [tabel({ n: 6, h: 690, headH: 124, colPx: 84, kop: [['itse', 'itse', 'o:ico-seul'], ['aikuinen', 'aikuisen kanssa', 'o:ico-avec']], bak: [ITSE, TERA.filter((q) => !/lasi/.test(q[0])).concat(KUUMA)] })], weten: 'Perheissä on eri tapoja: joku kuorii jo porkkanoita yksin. Tässä vastaus on se, mitä teillä on sovittu.', praat: 'Mitä haluaisit oppia käyttämään? Kuka voi opettaa sinua?' },
      { zo: 'Lue, mitä lapsi tekee. Lapsi ympyröi peukalon. Ruutuun hän piirtää jotakin, mikä teillä on kuumaa, ja kertoo, kuka saa koskea siihen.',
        b: [klopt({ n: 4, h: 440, bank: [{ t: 'Lasi putosi ja meni rikki. Seison paikallani ja kutsun aikuista.', ok: true }, { t: 'Kävelen sakset kädessä, ja kärki osoittaa alas.', ok: true }, { t: 'Saunassa istun lauteilla kaukana kiukaasta.', ok: true }, { t: 'Lapsi poltti sormensa. Hän kertoo heti, ja sormea viilennetään vedessä.', ok: true }, { t: 'Ojennan sakset toiselle niin, että kahva on häneen päin.', ok: true }, { t: 'Kerään lasinsirut käsin.', ok: false }, { t: 'Juoksen kynä suussa.', ok: false }, { t: 'Kurkotan hellalle katsomaan, mitä kattilassa on.', ok: false }, { t: 'Hypin aivan nuotion vieressä.', ok: false }, { t: 'Kokeilen sormella, onko uuni kuuma.', ok: false }] }), teken({ h: 230 })], praat: 'Mitä sanot kaverille, joka juoksee sakset kädessä?' },
    ],
  });

/* ---------------------------------------------------------------- K-806 */
const EIKOSKE = [['lääkkeet', 'o:medicament'], ['yskänlääke', 'o:sirop'], ['pyykinpesuaine', 'o:lessive'], ['pyykkikapselit', 'o:capsules'], ['pesusuihke', 'o:spray'], ['puhdistusaine', 'o:javel'], ['nappiparistot', 'o:pilesbouton'], ['torjunta-aine', 'o:antilimace']], KOSKEN = [['pallo', 'toys/ball'], ['kirja', 'classroom/book'], ['nalle', 'toys/teddy_bear'], ['omena', 'fruits/apple'], ['väriliitu', 'classroom/crayon'], ['kumiankka', 'x:badeand'], ['kampa', 'around the house/comb'], ['palapeli', 'activities/puzzle']];
p('K-806', 'enkoske', 'En koske: lääkkeet ja pesuaineet',
  ['Saanko koskea siihen? Väritä oikea ympyrä.', 'Mihin en koske? Ympyröi yksi kuva joka riviltä.', 'Kuuntele. Mitä teet? Ympyröi 1, 2 tai 3. Piirrä alas aikuinen, jolle kerrot.'],
  'Lapsi tietää, että lääkkeisiin, pesuaineisiin ja tuntemattomiin pulloihin ei kosketa eikä niitä maisteta, ja kertoo heti aikuiselle.', 'En koske lääkkeisiin vaan kerron aikuiselle.',
  {
    letop: 'Näyttäkää vain tyhjiä pakkauksia tai kuvia. Jos lapsella on oma lääke mukana, esimerkiksi astmapiippu, hän käyttää sitä aikuisen kanssa. Jos lapsi on saattanut syödä jotakin myrkyllistä, soittakaa heti Myrkytystietokeskukseen, 0800 147 111, joka vastaa kaikkina vuorokauden aikoina. Jos lapsi on huonossa kunnossa, soittakaa 112.',
    weten: 'Pyykkikapseli ja nappiparisto näyttävät leluilta tai karkeilta. Myös nuuskarasia ja sähkötupakka ovat lapselle vaarallisia: jos lapsi löytää sellaisen pihalta, hän jättää sen paikalleen ja kertoo.',
    lv: [
      { zo: 'Lue kuvan nimi. Lapsi näyttää ensin kädellä, koskeeko hän siihen vai ei, ja värittää sitten yhden ympyrän.',
        b: [tabel({ n: 6, h: 690, headH: 124, colPx: 84, kop: [['saa', 'saan koskea', 'k:saaottaa'], ['ei', 'en koske', 'o:ico-mainnon']], bak: [KOSKEN, EIKOSKE] })], praat: 'Missä meillä kotona ja eskarissa säilytetään lääkkeitä?' },
      { zo: 'Lue rivin kysymys ja nimetkää kolme kuvaa. Lapsi ympyröi sen, johon hän ei koske, ja kertoo, miksi.',
        b: [kies({ n: 4, k: 3, h: 690, picMax: 138, free: true, bank: EIKOSKE.map((r, i) => ({ g: 'e' + i, say: ['Pöydällä on kolme tavaraa.', 'Yöpöydällä on kolme tavaraa.', 'Pyykkikorin vieressä on kolme tavaraa.', 'Lattialla on kolme tavaraa.', 'Pesualtaan reunalla on kolme tavaraa.', 'Kaapin ovi on auki.', 'Sohvan alta löytyy kolme tavaraa.', 'Pihavajan hyllyllä on kolme tavaraa.'][i] + ' Mihin en koske?', r, x: KOSKEN })) })], praat: 'Miksi pesuaineet pannaan niin korkealle, ettei lapsi yletä?' },
      { zo: 'Lue, mitä lapsi löytää, ja kolme vastausta. Lapsi nostaa yhden sormen jokaiselle vastaukselle ja ympyröi oikean numeron.',
        b: [hoor({ n: 3, k: 3, h: 420, leadW: 130, bank: [
          { v: 'Löydät pöydältä lääkkeitä. Mitä teet?', r: 'En koske vaan kerron aikuiselle.', x: ['Maistan yhtä ja vien loput keittiöön.', 'Annan ne nallelle, joka on kipeä.', 'Panen ne taskuun.'], lead: 'o:medicament' }, { v: 'Laatikossa on pehmeitä, värikkäitä kapseleita. Mitä teet?', r: 'En koske niihin vaan haen aikuisen.', x: ['Puristan yhtä, kunnes se poksahtaa.', 'Maistan ensin varovasti, onko se karkki.', 'Vien ne leikkiin.'], lead: 'o:capsules' },
          { v: 'Pullossa on ainetta, jota et tunne. Mitä teet?', r: 'Näytän pullon paikan aikuiselle.', x: ['Avaan pullon ja haistan ensin varovasti.', 'Juon vain aivan pienen kulauksen.', 'Kaadan sen kukille.'], lead: 'o:bouteillebleue' }, { v: 'Suihkepullo on jäänyt lattialle. Mitä teet?', r: 'Kutsun aikuisen siirtämään sen.', x: ['Suihkutan lattian puhtaaksi aivan itse.', 'Suihkutan kaveria.', 'Vien sen hiekkalaatikolle leluksi.'], lead: 'o:spraysol' },
          { v: 'Olet kipeä ja tarvitset lääkettä. Kuka antaa sen?', r: 'Aikuinen, joka lukee ohjeet ja hoitaa minua.', x: ['Minä itse, koska olen jo iso.', 'Kaveri, jolla on kotona kaapissa samanlaista lääkettä.', 'Pikkusisko.'], lead: 'o:sirop' }, { v: 'Löydät lattialta pienen pyöreän pariston. Mitä teet?', r: 'Kerron heti aikuiselle.', x: ['Panen sen suuhun, jotta se ei häviä.', 'Panen sen leluun itse.', 'Piilotan sen.'], lead: 'o:pilesbouton' },
          { v: 'Kaveri on ehkä syönyt lääkkeen. Mitä teet?', r: 'Haen heti aikuisen, vaikka kaveri kieltää.', x: ['Lupaan, etten kerro siitä kenellekään.', 'Annan kaverille karkin.', 'Odotan huomiseen.'], lead: 's:boiteinquiet#2' },
        ] }), teken({ h: 250 })], praat: 'Miksi on aina hyvä kertoa, vaikka olisi tehnyt jotain kiellettyä?' },
    ],
  });

/* ---------------------------------------------------------------- K-707 */
const AIK = [['aikuinen kotona', 'o:hab-pavillon'], ['mummo tai ukki', 'x:wie#oma'], ['aikuinen eskarissa', 'x:personale'], ['naapuri', 'x:wie#buur'], ['muu tuttu aikuinen', 'o:ico-adulte']];
p('K-707', 'luottoaikuinen', 'Aikuiset, joihin luotan',
  ['Kuuntele. Onko se oikein? Ympyröi peukalo.', 'Piirrä sormiin aikuiset, joihin luotat. Väritä alhaalta yksi ympyrä.', 'Onko se kiva salaisuus? Ympyröi peukalo. Piirrä alas aikuinen, jolle voit kertoa.'],
  'Lapsi nimeää aikuisia, joille hän voi kertoa mistä tahansa, ja erottaa kivan salaisuuden sellaisesta, josta kerrotaan aikuiselle.', 'Tiedän, kenelle voin kertoa, kun minulla on paha olla.',
  {
    letop: 'Tutustu monisteeseen etukäteen. Jos lapsi kertoo jotakin huolestuttavaa, kuuntele rauhassa, älä kysele johdattelevasti äläkä lupaa pitää sitä salassa. Toimi yksikön ohjeen mukaan: esiopetuksen henkilöstöllä on velvollisuus tehdä lastensuojeluilmoitus. Lasten ja nuorten puhelin on 116 111.',
    weten: 'Lapsi ei koskaan ole syyllinen siihen, mitä aikuinen tekee. Anna lapsen valita itse, kenet hän piirtää. Tyhjä sormi on myös oikein.',
    lv: [
      { zo: 'Istukaa rauhallisessa paikassa. Lue lauseet yksi kerrallaan. Lapsi ympyröi peukalon ylös, jos se on oikein. Kun peukalo on alas, sano ääneen, miten asia on: Se ei ole lapsen syy.',
        b: [klopt({ n: 6, h: 690, bank: [{ t: 'Kerron aikuiselle, kun minulla on paha olla.', ok: true }, { t: 'Sanon ei, kun en halua halata.', ok: true }, { t: 'Yksi aikuinen ei ehdi kuunnella. Kerron toiselle.', ok: true }, { t: 'Kerron, vaikka joku kielsi kertomasta.', ok: true }, { t: 'Pyydän apua, vaikka olen jo iso.', ok: true }, { t: 'En uskaltanut kertoa eilen. Kerron tänään.', ok: true }, { t: 'Lapsen täytyy selvitä kaikesta yksin.', ok: false }, { t: 'Lapsi ei saa kertoa, jos aikuinen teki väärin.', ok: false }, { t: 'Itkeminen on kiellettyä.', ok: false }, { t: 'Vieraan mukaan saa lähteä, jos hän lupaa karkkia.', ok: false }, { t: 'On lapsen syy, jos aikuinen huutaa.', ok: false }] })], praat: 'Miltä kehossa tuntuu, kun jokin ei ole hyvin?' },
      { zo: 'Kaksi tai kolme kasvoa riittää, ja yksikin on hyvä. Lapsi valitsee itse: kotoa, eskarista tai muualta. Älä pyydä selittämään muiden kuullen. Lue sitten alarivin kysymys. Lapsi värittää sen ympyrän, jonka luokse hän haluaisi mennä.',
        b: [Z.hand({ h: 480 }), eigen({ rijen: [{ lead: 's:genou', say: 'Kaaduit. Kenen luokse voit mennä?', o: AIK }, { lead: 'a:ensam', say: 'Kukaan ei leiki kanssasi. Kenelle voit kertoa?', o: AIK }, { lead: 'x:torenom', say: 'Joku kaataa tornisi aina uudestaan. Kenelle kerrot?', o: AIK }, { lead: 'o:lune', say: 'Näit pelottavaa unta. Kenelle voit kertoa?', o: AIK }, { lead: 'a:tappat', say: 'Jotakin on hukassa. Keneltä voit kysyä?', o: AIK }], n: 1, k: 4, h: 196, leadW: 130 })], key: 'Lapsi valitsee itse.', praat: 'Miten voit kertoa, jos on vaikea puhua? Voit piirtää tai näyttää.' },
      { zo: 'Kiva salaisuus on yllätys: se tuntuu hyvältä, ja pian kaikki saavat tietää. Jos salaisuus tuntuu pahalta tai joku kieltää kertomasta, siitä kerrotaan aikuiselle. Peukalo ylös: kiva salaisuus. Peukalo alas: siitä kerron.',
        b: [klopt({ n: 5, h: 470, bank: [{ t: 'Leivomme yhdessä yllätyskakun syntymäpäiväksi.', ok: true }, { t: 'Piilotin lahjan kaapin taakse.', ok: true }, { t: 'Teemme kaverille kortin synttäriyllätykseksi.', ok: true }, { t: 'Harjoittelemme esitystä, ja kotiväki näkee sen pian.', ok: true }, { t: 'Joku löi lasta ja kielsi kertomasta.', ok: false }, { t: 'Joku koski lapseen, vaikka lapsi sanoi ei.', ok: false }, { t: 'Iso lapsi vie aina pienemmän herkut ja uhkailee.', ok: false }, { t: 'Aikuinen sanoo: Tämä on vain meidän salaisuutemme.', ok: false }, { t: 'Vatsaan sattuu, kun ajattelee salaisuutta.', ok: false }] }), teken({ h: 206 })], praat: 'Mitä sanot, jos joku kieltää kertomasta? ”Minä kerron silti.”' },
    ],
  });
module.exports = LIST;
