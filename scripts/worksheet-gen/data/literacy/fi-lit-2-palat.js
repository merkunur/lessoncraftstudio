/**
 * fi-lit-2-palat.js: words cut into syllables, crossword clues and small comics for four Finnish workshop pages (Batch fi-lit-2):
 * G1-496, G1-535, G1-537, G1-507. Written in Finnish. TAVUT follow Kielitoimiston ohjepankki, «Tavutuksen yleisperiaatteet».
 */
'use strict';
const TAVUT2 = ['kis-sa', 'kar-hu', 'sii-li', 'ket-tu', 'pöl-lö', 'ju-na', 'lai-va', 'pöy-tä', 'sän-ky', 'lei-pä', 'juus-to', 'sie-ni', 'rum-pu', 'kel-lo', 'kir-ja', 'pi-po', 'kä-py', 'lam-mas', 'jout-sen', 'telt-ta'];
const TAVUT3 = ['o-ra-va', 'o-me-na', 'man-sik-ka', 'mus-tik-ka', 'ki-ta-ra', 'lu-sik-ka', 'kat-ti-la', 'sam-mak-ko', 'ba-naa-ni', 'pe-ru-na', 'pork-ka-na', 'per-ho-nen', 'hai-ka-ra'];
const TAVUT4 = ['kil-pi-kon-na', 'lep-pä-kert-tu', 'len-to-ko-ne', 'sa-de-tak-ki', 'lu-mi-uk-ko', 'sa-teen-var-jo', 'jal-ka-pal-lo'];
/** word: a clue that fits one word; the number of squares helps too */
const VIHJE = {
  kissa: 'Se naukuu ja kehrää.', koira: 'Se haukkuu ja heiluttaa häntää.', lehmä: 'Siltä saadaan maitoa.', siili: 'Sillä on piikit, ja se menee kerälle.', orava: 'Se syö käpyjä ja kiipeää puissa.', karhu: 'Iso eläin, joka nukkuu talven pesässä.', joutsen: 'Valkoinen lintu, jolla on pitkä kaula.', pöllö: 'Lintu, joka huhuilee yöllä.', kala: 'Se ui ja hengittää kiduksilla.',
  kello: 'Se tikittää ja näyttää ajan.', kirja: 'Siinä on sivuja ja kannet.', lamppu: 'Se valaisee huoneen.', sakset: 'Niillä leikataan paperia.', kynä: 'Sillä kirjoitetaan.', avain: 'Sillä avataan lukko.', sänky: 'Siinä nukutaan kotona.', pöytä: 'Sen ääressä syödään.', tuoli: 'Sillä istutaan.', lusikka: 'Sillä syödään keittoa.', kattila: 'Siinä keitetään perunat.',
  pipo: 'Se lämmittää päätä talvella.', takki: 'Se puetaan paidan päälle.', juna: 'Se kulkee kiskoilla.', auto: 'Siinä on neljä pyörää ja ratti.', leija: 'Se lentää tuulessa narun päässä.', rumpu: 'Sitä soitetaan kapuloilla.', kitara: 'Soitin, jossa on kuusi kieltä.', porkkana: 'Oranssi juures, joka kasvaa maassa.', omena: 'Hedelmä, jonka keskellä on siemenkota.', mustikka: 'Sininen marja, joka kasvaa metsässä.', mansikka: 'Punainen marja, jota poimitaan kesällä.', sieni: 'Sillä on lakki ja jalka.', juusto: 'Se tehdään maidosta, ja se maistuu leivän päällä.', leipä: 'Se leivotaan jauhoista.', kuu: 'Se näkyy yöllä taivaalla.', aurinko: 'Se lämmittää maapalloa.', silta: 'Sitä pitkin pääset joen yli.', teltta: 'Siinä nukutaan retkellä.', lumiukko: 'Se tehdään lumipalloista.',
};
/** comics: title, who and who, four lines that follow each other, two lines that do not fit the second and two that do not fit the third picture */
const SARJA = [
  { t: 'Kadonnut pipo', a: 'Aino', b: 'Leo', r: ['Missä minun piponi on?', 'Katso naulakosta.', 'Se olikin taskussani!', 'Sinne en olisi katsonut.'], e2: ['Kello on puoli kolme.', 'Minä pidän hernekeitosta.'], e3: ['Pallo on isompi kuin minä!', 'Voi, bussi meni jo!'] },
  { t: 'Iso lumipallo', a: 'Sara', b: 'Omar', r: ['Tehdään maailman isoin lumiukko!', 'Hyvä! Minä teen ensimmäisen pallon.', 'Apua, pallo on isompi kuin me!', 'Ei haittaa. Tehdään siitä linna.'], e2: ['Ei, nyt on liian kuuma kesäpäivä.', 'Kiitos, olen jo kylläinen.'], e3: ['Tämä on hyvä kirja.', 'Tässä on sinun banaanisi, ole hyvä.'] },
  { t: 'Uusi lemmikki', a: 'Eetu', b: 'Venla', r: ['Arvaa, mitä meille tuli!', 'Tuliko teille kissa?', 'Ei. Se haukkuu.', 'Koira! Saanko silittää?'], e2: ['Minun nimeni on Venla.', 'Avaa ikkuna.'], e3: ['Kyllä, siinä on neljä pyörää.', 'Huomenna on uintia.'] },
  { t: 'Hikka', a: 'Leo', b: 'Sara', r: ['Hik! Minulla on hikka.', 'Juo lasi vettä.', 'Se meni pois!', 'Hik! Nyt se tuli minulle.'], e2: ['Pane hanskat käteen.', 'Lue sivu viisi.'], e3: ['Vesi on järvessä.', 'Hattu on liian pieni.'] },
  { t: 'Kaksi banaania', a: 'Omar', b: 'Aino', r: ['Minulla on kova nälkä.', 'Minulla on kaksi banaania.', 'Saanko toisen?', 'Saat, jos kerrot vitsin.'], e2: ['Oletko sinä nähnyt minun avaimeni?', 'Minä juoksen kovempaa.'], e3: ['Onko nyt jo aamu?', 'Kuka sammutti valot luokasta?'] },
];
const OSAT = [['puhekupla', 'Siinä lukee, mitä joku sanoo.'], ['ajatuskupla', 'Siinä lukee, mitä joku miettii.'], ['ruutu', 'Yksi kuva sarjakuvassa.'], ['äänisana', 'Se näyttää, miltä jokin kuulostaa.'], ['kertojan teksti', 'Se kertoo, missä ja milloin ollaan.'], ['ilme', 'Se näyttää, miltä hahmosta tuntuu.']];
const AANI = [['ovi paukahtaa', 'PAM!'], ['hana tippuu', 'TIP TIP'], ['koira haukkuu', 'HAU HAU'], ['lumi narskuu', 'NARSK'], ['puhelin soi', 'PRIII'], ['kello käy', 'TIK TAK'], ['kissa naukuu', 'MIAU']];
const PULMA = ['Avain putoaa järveen.', 'Koira syö eväät.', 'Leija juuttuu puuhun.', 'Lumiukko lähtee kävelemään.', 'Robotti ei tottele.'];
module.exports = { TAVUT2, TAVUT3, TAVUT4, VIHJE, SARJA, OSAT, AANI, PULMA };
require('./fi-lit-2-lisat.js')('palat', module.exports);   // more rows, so that the five copies differ
