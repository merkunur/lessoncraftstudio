/**
 * _fi-world-1-e.js: 1. luokka, ympäristöoppi, tammi-helmikuu: Talven luonto ja sää.
 */
'use strict';
const D = require('./_fi-world-1-art.js');
module.exports = (K) => {
  const P = [], KE = ['kyllä', 'ei'];

  P.push({ id: 'G1-019', per: 3, title: 'Talvi: kestääkö jää?', but: 'Tietää, missä jää on heikkoa, ja odottaa aina aikuista.',
    ins: ['Missä jää on heikkoa? Kirjoita 2 kirjainta. Toimiiko lapsi oikein? Ympyröi.', 'Missä jää on heikkoa? Kirjoita 3 kirjainta. Toimiiko lapsi oikein? Ympyröi.', 'Missä jää on usein heikkoa? Kirjoita kirjain. Rastita. Kirjoita virke.'],
    how: 'Katsokaa järven kuvaa yhdessä. Lapset kirjoittavat kirjaimet, ja sitten luette virkkeet ääneen.',
    know: 'Jää on usein heikkoa kaislikossa, laiturin ja sillan vieressä, salmessa, niemen kärjessä ja paikassa, johon puro tai joki laskee. Keväällä jää haurastuu nopeasti. Lumi voi peittää avannon tai railon. Siksi paperissa ei ole mittaa senttimetreinä: lapsi ei arvioi jäätä itse. Jos kuvassa on yksi kirjain enemmän kuin sanoja, se ei tarkoita, että jää kestää siinä. Se paikka vain ei ole luettelossa.',
    safe: 'Toista sääntö rauhallisesti ja usein. Jos joku on pudonnut jäihin: huuda apua, soita 112 äläkä mene itse jäälle. Kun luokka menee jäälle, aikuiset ovat mitanneet jään, ja heillä on mukana naskalit ja köysi.',
    lv: (lv, c) => {
      const PA = { vass: 'kaislikossa', brygga: 'laiturin vieressä', back: 'puron suulla' }, ids = Object.keys(PA), use = lv !== 2 ? [['vass', 'brygga'], ['brygga', 'back'], ['back', 'vass'], ['vass', 'back'], ['back', 'brygga']][(c.no - 1) % 5] : c.melange(ids), kir = c.melange('abcd'.slice(0, use.length + 1).split('')), at = Object.fromEntries(use.concat('mitt').map((k, i) => [k, kir[i]]));
      const kuva = { ...c.art('Katso järveä. Näissä paikoissa jää on usein heikkoa. Kirjoita oikea kirjain.', () => D.jaajarvi(at), { min: 242, max: 242, words: kir }), kind: 'art' };
      const pai = c.lettres('', use.map((k) => [PA[k], at[k]]), { cols: use.length === 2 ? 2 : 3, min: 46, max: 56 });
      const oik = ['Aino luistelee äidin kanssa. Äiti on tutkinut jään.', 'Eetu jää rannalle ja odottaa aikuista.', 'Sofia kävelee jäällä isän kanssa. Isä on tutkinut jään.', 'Leo näkee jäässä reiän. Hän kertoo siitä rannalta aikuiselle.', 'Joku on pudonnut jäihin. Elsa huutaa rannalta apua.'], vaa = ['Oskari menee jäälle yksin.', 'Venla hyppii jäällä laiturin vieressä.', 'Aatu hakee pallon jäältä yksin.', 'Iida kävelee jäällä kaislikon vieressä.', 'Omar menee lumiselle jäälle yksin.'];
      const q = [['Mitä lumi voi tehdä jäällä?', 'peittää reiän', ['sulattaa avannon', 'vahvistaa jäätä']], ['Joku on pudonnut jäihin. Mitä teet?', 'Soitan 112.', ['Kävelen luokse.', 'Lähden pois.']], ['Kuka tutkii, kestääkö jää?', 'aikuinen', ['rohkein kaveri', 'nopein luistelija']], ['Milloin lapsi saa mennä jäälle?', 'aikuisen kanssa', ['kaverin kanssa', 'yksin aamulla']]];
      const saanto = K.rule('En koskaan mene jäälle yksin. Aikuinen tutkii jään ja tulee mukaan.');
      if (lv < 3) return [saanto, kuva, pai, c.vf('Toimiiko lapsi oikein? Rastita.', oik, vaa, 3, { labels: KE, min: lv === 1 ? 44 : 40, max: 54 })];
      return [kuva, pai, c.q('Mikä on oikein? Rastita.', q, 2, { max: 70 }), c.ecris('Kirjoita virke loppuun.', 1, 'Menen jäälle vain silloin, kun')];
    } });

  P.push({ id: 'G2-595', per: 3, title: 'Missä jääpala sulaa nopeimmin?', but: 'Arvata, kokeilla ja kertoa, missä jääpala sulaa nopeimmin.',
    ins: ['Sulaako jää täällä? Ympyröi. Valitse paikka. Kokeile ja piirrä.', 'Sulaako jää? Ympyröi. Mittaa aika ja kirjoita. Miltä jää näyttää? Rastita.', 'Mittaa aika ja kirjoita. Miltä jää näyttää? Rastita. Kerro tulos.'],
    how: 'Ottakaa pieniä, samankokoisia jääpaloja pienille lautasille. Pankaa ne eri paikkoihin yhtä aikaa ja mitatkaa aika. Neljä ryhmää voi vahtia kukin omaa paikkaansa. Pöydällä, jääkaapissa ja lapasessa sulaminen kestää kauan, jopa tunteja: katsokaa jäätä 20 minuutin kuluttua ja uudelleen ennen kotiinlähtöä.',
    know: 'Jää sulaa, kun ympärillä on lämpimämpää kuin 0 astetta. Mitä lämpimämpää on, sitä nopeammin jää sulaa. Pakastimessa on noin 18 astetta pakkasta, joten siellä jää ei sula. Lapanen ei lämmitä jäätä vaan hidastaa sulamista.',
    safe: 'Jääpalaa pidetään kädessä vain hetki kerrallaan. Kättä voi vaihtaa.',
    lv: (lv, c) => {
      const NOP = [['6:g-radiateur', 'patterin vieressä'], ['6:g-main', 'kädessä'], ['!isvindu', 'ikkunalla']], HID = [['6:g-table', 'pöydällä'], ['6:g-frigo', 'jääkaapissa'], ['!isvott', 'lapasessa']], S = [HID[0], NOP[0], NOP[1], HID[1]], ei = [['6:g-congel', 'pakastimessa'], ['!isfrost', 'ulkona 10 asteen pakkasessa']];
      const q = [['Miksi jääpalat ovat samankokoisia?', 'Silloin vain paikka on eri.', ['Jää on silloin kauniimpaa.', 'Pienet palat eivät sula.']], ['Mitä jäästä tulee, kun se sulaa?', 'vettä', ['lunta', 'höyryä']], ['Mistä jääpala on tehty?', 'jäätyneestä vedestä', ['lasista', 'muovista']], ['Mitä pitää muistaa, kun mittaamme aikaa?', 'Aloitamme yhtä aikaa.', ['Vaihdamme jään isompaan.', 'Siirrämme jäätä koko ajan.']]];
      const aika = c.mots('Mittaa aika. Montako minuuttia jään sulaminen kesti?', NOP, 2, { nobank: true, min: 62, max: 76 }); aika.key = 'ryhmän omat mittaukset; ajat vaihtelevat';
      const sitten = (n) => c.ark('Miltä jää näyttää 20 minuutin kuluttua? Rastita.', c.prends(HID, n), ['sulanut', 'vähän pienempi', 'melkein samanlainen'], { min: 62, max: 80, colW: 116, key: 'ryhmän omat rastit; tulos voi vaihdella' });
      const sulaa = (n, a, b) => c.vf('Sulaako jää täällä? Rastita.', S, ei, n, { labels: KE, min: a, max: b });
      if (lv === 1) return [sulaa(3, 64, 84), c.choix('Missä jää sulaa mielestäsi ensin? Rastita yksi paikka. Kokeile sitten.', c.melange(c.prends(NOP, 2).concat(c.prends(HID, 1))), { cols: 3, max: 170 }), c.dessine('Piirrä, mitä jäälle tapahtui.', '', { min: 150, max: 280 })];
      if (lv === 2) return [sulaa(3, 62, 72), aika, sitten(2)];
      return [aika, sitten(2), c.q('Mieti ja rastita.', q, 1, { stack: true }), c.ecris('Kerro, missä jää suli ensin.', 1, 'Jää suli ensin')];
    } });

  P.push({ id: 'G1-772', per: 3, title: 'Lumijäljet: kuka tästä meni?', but: 'Tunnistaa metsän eläimiä niiden lumijäljistä.',
    ins: ['Kenen jäljet ne ovat? Yhdistä viivalla. Piirrä jälki.', 'Kenen jäljet ne ovat? Yhdistä viivalla. Lue jäljestä ja rastita.', 'Kenen jäljet ne ovat? Kirjoita. Lue ja rastita. Piirrä ja kirjoita.'],
    how: 'Menkää ulos uuden lumen aikaan ja etsikää jälkiä. Tehkää ensin omia: kävelkää, hyppikää ja juoskaa. Katsokaa, miten jäljet muuttuvat.',
    know: 'Kun jänis hyppää, pitkät takajalat tulevat etujalkojen eteen. Ketun jäljet ovat usein suorassa jonossa. Hirvellä on sorkat, ja sen jäljet ovat isot. Oravan hypyt ovat lyhyitä ja vievät usein puulta puulle.',
    safe: 'Jälkiä seurataan vähän matkaa ja sitten käännytään. Eläimet tarvitsevat talvella rauhaa.',
    lv: (lv, c) => {
      const R = [['!sprev', 'animals/fox', 'kettu', 'ketun'], ['!sphare', '3:vithare', 'metsäjänis', 'metsäjäniksen'], ['!spelg', 'animals/moose', 'hirvi', 'hirven'], ['!spskjaere', '!skjaere', 'harakka', 'harakan'], ['!spekorn', 'su/ekorre', 'orava', 'oravan']].map(([a, d, e, g]) => [a, '', d, e, g + ' jäljet', e]);
      const q = [['Edessä on kaksi pitkää jälkeä ja takana kaksi pientä.', 'metsäjänis', ['hirvi', 'harakka']], ['Jälki on iso, ja siinä on kaksi sorkkaa.', 'hirvi', ['kettu', 'orava']], ['Kolme varvasta osoittaa eteen ja yksi taakse.', 'harakka', ['metsäjänis', 'kettu']], ['Pienet jäljet ovat peräkkäin suorassa jonossa.', 'kettu', ['hirvi', 'harakka']], ['Lyhyet hypyt vievät puulta puulle.', 'orava', ['hirvi', 'harakka']]];
      const nv = [['!sprev', '', 'kettu'], ['!sphare', '', 'jänis'], ['!spelg', '', 'hirvi'], ['!spskjaere', '', 'harakka'], ['!spekorn', '', 'orava']];
      if (lv === 1) return [c.relie('Kenen jäljet ne ovat? Yhdistä viivalla.', R.slice(0, 4), 4, { min: 76, max: 100, lw: 200, rw: 300 }), c.dessine('Piirrä oman kenkäsi jälki.', '', { min: 170, max: 260 })];
      if (lv === 2) return [c.relie('Kenen jäljet ne ovat? Yhdistä viivalla.', R, 5, { min: 62, max: 78, lw: 200, rw: 300 }), c.q('Lue jäljestä. Kuka siitä on mennyt? Rastita.', q, 2)];
      return [c.mots('Kenen jäljet ne ovat? Kirjoita eläimen nimi.', nv, 4, { cols: 2, min: 66, max: 80 }), c.q('Lue jäljestä. Kuka siitä on mennyt? Rastita.', q, 1), c.dessine('Piirrä jäljet lumeen.', '', { min: 110, max: 200 }), c.ecris('Kuka siitä on mennyt? Minne se on matkalla?', 2, '')];
    } });

  P.push({ id: 'G1-957', per: 3, title: 'Talvilintuja ruokintapaikalla', but: 'Tunnistaa talvilintuja ruokintapaikalla ja laskea niitä.',
    ins: ['Laske linnut kuvasta ja kirjoita luku. Mitä linnut syövät? Rastita.', 'Laske linnut ja kirjoita luku. Mikä lintu se on? Lue ja rastita.', 'Kirjoita linnun nimi. Kirjoita O (oikein) tai V (väärin). Kirjoita havaintosi.'],
    how: 'Ripustakaa ruokintapaikka ikkunan lähelle. Laskekaa linnut kymmenen minuutin ajan joka päivä ja kirjoittakaa muistiin, montako kutakin lintua näitte yhtä aikaa. Tammikuun lopussa voi osallistua BirdLife Suomen Pihabongaukseen.',
    know: 'Punatulkkukoiras on rinnasta punainen, naaras harmaanruskea. Talitiaisella on musta pää ja musta raita vatsassa. Käpytikka nakuttaa puuta ja hakee kävyistä siemeniä. Kun ruokinnan aloittaa, sitä jatketaan kevääseen asti.',
    safe: 'Pitäkää paikka puhtaana, etteivät linnut sairastu. Leipää, suolaista tai homeista ruokaa ei anneta. Peskää kädet jälkeenpäin.',
    lv: (lv, c) => {
      const B = { talgoxe: 'talitiainen', blames: 'sinitiainen', domherre: 'punatulkku', keltasirkku: 'keltasirkku', skata: 'harakka', kapytikka: 'käpytikka' }, F = { talgoxe: 'w:talgoxe', blames: 'P:blames', domherre: 'w:domherre', keltasirkku: '!keltasirkku', skata: '!skjaere', kapytikka: '!kapytikka' }, IL = { talgoxe: 'talitiaisia', blames: 'sinitiaisia', domherre: 'puna\u00ADtulkkuja', keltasirkku: 'kelta\u00ADsirkkuja', skata: 'harakoita' };
      const val = c.prends(Object.keys(IL), 3), luku = [[3, 1, 2], [1, 4, 2], [2, 3, 1], [4, 2, 1], [2, 1, 4]][(c.no - 1) % 5], kuva = { ...c.grand('Katso lintuja ruokintapaikalla.', 'ruokinta', [600, 260], () => D.ruokinta(K, val.map((v, i) => [F[v], luku[i]]), c.no), { min: lv === 1 ? 250 : 220, max: 275, words: [val.join(), luku.join()] }), plain: true };
      const las = c.lettres('Laske linnut koko kuvasta. Kirjoita luku.', val.map((v, i) => [IL[v], String(luku[i]), B[v], F[v]]), { cols: 3, min: 62, max: 80 });
      const ruoka = [['w:talgboll', 'talipallo'], ['su/sonnenblumenkerne', 'auringonkukan siemenet'], ['!havre', 'kaura'], ['su/notter', 'suolattomat pähkinät']], ei = [['w:mogligt', 'homeinen leipä'], ['w:chips', 'perunalastut'], ['At the Supermarket/candy', 'karkit'], ['!saltnotter', 'suola\u00ADpähkinät']];
      const q = [['Vatsani on keltainen, ja siinä on musta raita.', 'talitiainen', ['punatulkku', 'harakka']], ['Rintani on punainen, ja pääni on ylhäältä musta.', 'punatulkku', ['sinitiainen', 'keltasirkku']], ['Olen mustavalkoinen, ja pyrstöni on pitkä.', 'harakka', ['sinitiainen', 'punatulkku']], ['Olen pieni, ja pääni on ylhäältä sininen.', 'sinitiainen', ['harakka', 'punatulkku']], ['Nakutan puun runkoa nokallani.', 'käpytikka', ['keltasirkku', 'talitiainen']], ['Pääni ja vatsani ovat keltaiset, ja siipeni ovat ruskeat.', 'keltasirkku', ['harakka', 'käpytikka']]];
      if (lv === 1) return [kuva, las, c.coche('Mitä annamme linnuille? Rastita kaksi.', ruoka, ei, 2, 2, { cols: 2, min: 92, max: 130 })];
      if (lv === 2) return [kuva, las, c.q('Kuka minä olen? Lue ja rastita.', q, 2)];
      return [c.mots('Mikä lintu se on? Kirjoita nimi.', Object.keys(B).map((k) => [F[k], '', B[k]]), 4, { cols: 2, min: 62, max: 76 }), c.vf('Oikein vai väärin? Rastita.', ['Likainen ruokintapaikka voi levittää linnuille tauteja.', 'Pakkasella linnut tarvitsevat paljon ruokaa.', 'Talitiainen on täällä koko talven.', 'Auringonkukan siemenet sopivat linnuille.'], ['Suola on linnuille hyväksi.', 'Punatulkku muuttaa jouluksi etelään.', 'Homeinen leipä sopii linnuille.', 'Harakka nukkuu talviunta.'], 4, { min: 42, max: 52 }), c.ecris('Mitä lintuja olette nähneet koulun pihalla? Kirjoita.', 2, 'Olemme nähneet')];
    } });

  P.push({ id: 'G1-162', per: 3, title: 'Sää eri vuodenaikoina', but: 'Kertoa eri vuodenaikojen säästä ja lukea lämpötiloja.',
    ins: ['Mikä sopii vuodenaikaan? Yhdistä viivalla. Piirrä tämän päivän sää.', 'Mikä sopii vuodenaikaan? Yhdistä viivalla. Lue lämpötilat ja rastita.', 'Lue lämpötilat ja rastita. Kirjoita säästä.'],
    how: 'Ripustakaa ikkunan ulkopuolelle lämpömittari. Lukekaa lämpötila joka päivä samaan aikaan ja kirjoittakaa se sääkalenteriin. Puhukaa siitä, millaiset vaatteet sopivat.',
    know: 'Sää vaihtelee Suomen eri osissa. Lunta voi sataa lokakuusta toukokuuhun, ja ukkosta on eniten kesällä. Pakkasasteiden edessä on miinusmerkki. Vesi jäätyy, kun lämpötila on alle 0 astetta.',
    lv: (lv, c) => {
      // weather, clothes, what a child does outside, the tree, the temperature: another one on every copy, and another one on level 2
      const MITA = [[['!snovaer', 'lunta ja pakkasta'], ['6:toitsoleil', 'jääpuikot sulavat'], ['o:termvarm', 'vuoden lämpimintä'], ['!lovvind', 'tuuli vie lehtiä']], [['w:overall', 'toppahaalari'], ['w:stovlar', 'kumisaappaat, kun lumi sulaa'], ['w:shorts', 'shortsit'], ['w:regnstall', 'sadevaatteet, kun lehdet putoavat']], [['winter/skiing', 'hiihdän ladulla'], ['around the house/watering_can', 'kylvän siemeniä'], ['clothing/swimsuit', 'uin järvessä'], ['around the house/rake', 'haravoin keltaisia lehtiä']], [['', 'Puun oksilla on lunta.'], ['', 'Puun silmut aukeavat.'], ['', 'Puun lehdet ovat isoja ja vihreitä.'], ['', 'Puun lehdet ovat keltaisia ja putoavat.']], [['', '12 astetta pakkasta'], ['', '5 astetta, lumi sulaa'], ['', '22 astetta, uintisää'], ['', '8 astetta, lehdet putoavat']]][(c.no + lv - 2) % 5];
      const R = [['6:hiver', 'talvi'], ['6:printemps', 'kevät'], ['6:ete', 'kesä'], ['6:automne', 'syksy']].map((x, i) => [...x, ...MITA[i]]);
      const G = [[['tammikuu', -8], ['huhtikuu', 4], ['heinäkuu', 17], ['lokakuu', 6]], [['joulukuu', -6], ['maaliskuu', -1], ['kesäkuu', 15], ['syyskuu', 10]], [['helmikuu', -7], ['toukokuu', 11], ['elokuu', 16], ['marraskuu', 1]], [['marraskuu', -2], ['tammikuu', -9], ['huhtikuu', 5], ['kesäkuu', 14]], [['lokakuu', 5], ['joulukuu', -5], ['toukokuu', 10], ['heinäkuu', 18]]][(c.no - 1) % 5], ssa = (x) => x + 'ssa';
      const kyl = G.reduce((a, b) => (b[1] < a[1] ? b : a))[0], lam = G.reduce((a, b) => (b[1] > a[1] ? b : a))[0], N = G.map((g) => g[0]), pak = G.filter((g) => g[1] < 0).map((g) => g[0]), mi = pak[c.no % pak.length], pl = N.filter((n) => !pak.includes(n)), kesk = G.find((g) => g[1] > 1 && g[0] !== lam);
      const rivi = { ...c.grand('Nämä lämpötilat ovat erään luokan sääkalenterista.', 'asteet', [660, 182], () => D.asteet(G), { min: 171, max: 210, words: [G.join()] }), plain: true };
      const kys = (n) => K.ask('Katso lämpötiloja. Rastita.', [['Milloin oli kylmintä?', ssa(kyl), N.filter((x) => x !== kyl).slice(0, 2).map(ssa)], ['Milloin oli lämpimintä?', ssa(lam), N.filter((x) => x !== lam).slice(1, 3).map(ssa)], ['Milloin oli pakkasta?', ssa(mi), pl.slice(0, 2).map(ssa)], [`Missä kuussa oli ${kesk[1]} astetta?`, ssa(kesk[0]), N.filter((x) => x !== kesk[0]).slice(0, 2).map(ssa)]].slice(n === 1 && c.no % 2 === 0 ? 3 : 0, n === 1 && c.no % 2 === 0 ? 4 : n).map(([q, a, w], i) => { const o = w.slice(), r = (c.no + i) % 3; o.splice(r, 0, a); return { q, o, r }; }));
      if (lv === 1) return [c.relie('Mikä sopii vuodenaikaan? Yhdistä viivalla.', R, 4, { min: 72, max: 96 }), c.dessine('Piirrä tämän päivän sää. Piirrä myös vaatteesi.', '', { min: 180, max: 300 })];
      if (lv === 2) return [c.relie('Mikä sopii vuodenaikaan? Yhdistä viivalla.', R, 4, { min: 60, max: 74 }), rivi, kys(1)];
      return [rivi, kys(2), c.ecris('Mistä vuodenajasta pidät eniten? Millainen sää silloin on?', 2, 'Pidän eniten'), c.ecris('Montako astetta ulkona on tänään?', 1, 'Tänään on')];
    } });

  P.push({ id: 'G1-042', slug: 'dress-in-layers-for-frost', type: 'science-sort', point: '1:dress-in-layers', strand: 'Science — Weather', skillEn: 'Read a thermometer and choose clothes in three layers for frost.', en: ['A Frosty Day: I Dress in Layers', 'Read the thermometer. What does the child wear? Check four. What goes on first? Write 1, 2 and 3.', 'Who wears it? Check. Which layer is it? Check.', 'Which layer is it? Check. What do you do? Check. Finish the sentence.'],
    per: 3, title: 'Pakkaspäivä: puen kerroksia', but: 'Lukea lämpömittaria ja valita kerrokset pakkassäähän.',
    ins: ['Lue mittari. Mitä lapsi pukee? Rastita neljä. Kirjoita 1, 2 ja 3.', 'Lue mittarit. Kumpi tarvitsee tätä enemmän? Rastita. Mikä kerros se on?', 'Lue mittarit. Rastita. Kirjoita vastaus.'],
    how: 'Levittäkää lattialle vaatteita ja kootkaa kolme kasaa: aluskerros, välikerros ja päällyskerros. Lukekaa sitten koulun lämpömittari ja päättäkää, mitä tänään tarvitaan.',
    know: 'Aluskerros on ihoa vasten ja pitää ihon kuivana. Välikerros lämmittää. Päällyskerros pitää tuulen ja lumen poissa. Kerrosten väliin jää ilmaa, ja ilma pitää lämmön sisällä. Tiukassa kengässä varpaille ei jää ilmaa, joten ne palelevat.',
    safe: 'Valkoinen läikkä poskessa tai nenässä voi olla paleltuma: menkää sisälle ja lämmittäkää kohtaa kevyesti lämpimällä kädellä, älkää hieroko. Ulkoleikkeihin kauluri on turvallisempi kuin kaulaliina. Koululla on hyvä olla lainalapasia. Älkää kommentoiko, mitä keneltäkin puuttuu.',
    lv: (lv, c) => {
      const nimet = [['Aino', 'Eetu', 'Omar'], ['Leo', 'Sofia', 'Venla'], ['Iida', 'Aatu', 'Amir'], ['Onni', 'Elsa', 'Mikael'], ['Maya', 'Oskari', 'Helmi']][(c.no - 1) % 5];
      const kylma = [['w:overall', 'toppahaalari'], ['w:mossvant', 'pipo ja lapaset'], ['!villasukat', 'villasukat'], ['w:vinterskor', 'talvikengät'], ['winter/scarf', 'kaulaliina']], kesa = [['w:keps', 'lippis'], ['w:shorts', 'shortsit'], ['w:sandaler', 'sandaalit'], ['clothing/swimsuit', 'uimapuku']], marka = [['w:regnstall', 'sadevaatteet'], ['w:stovlar', 'kumisaappaat'], ['w:sydvast', 'sadehattu']];
      const alus = [['!kerrasto', 'kerrasto'], ['w:linne', 'aluspaita'], ['w:langarm', 'ohut pitkähihainen paita']], vali = [['w:stickad', 'villapaita'], ['clothing/hoodie', 'huppari'], ['!villasukat', 'villasukat']], paal = [['w:overall', 'toppahaalari'], ['clothing/coat', 'talvitakki'], ['w:vinterskor', 'talvikengät']];
      const mit = (L) => ({ ...c.grand(L.length > 1 ? 'Lue mittarit.' : 'Lue mittari.', 'mittarit', [660, 170], () => D.mittarit(L, lv === 3), { min: lv === 3 ? 126 : 144, max: 180, words: [L.join()] }), plain: true });
      const ker = (n, a, b) => c.tri('Mikä kerros se on? Rastita.', ['alus- kerros', 'väli- kerros', 'päällys- kerros'].map((x) => x.replace('- ', '')), [alus, vali, paal], n, { min: a, max: b, colW: 112 });
      if (lv === 1) { const t = [-8, -12, -6, -15, -10][(c.no - 1) % 5], jar = c.un([[0, 0, 0], [1, 1, 1], [2, 0, 1], [0, 1, 0], [1, 0, 1]]);
        return [mit([[nimet[0], t]]), c.coche(`Mitä ${nimet[0]} pukee ulos? Rastita neljä.`, kylma, kesa, 4, 2, { cols: 6, min: 130, max: 170 }), c.ordre('Mitä puetaan ensin? Kirjoita 1, 2 ja 3.', [alus[jar[0]], vali[jar[1]], paal[jar[2]]], { min: 130, max: 190 })]; }
      if (lv === 2) return [mit([[nimet[0], 2], [nimet[1], -20]]), c.tri('Kumpi lapsi tarvitsee tätä enemmän? Rastita.', [nimet[0], nimet[1]], [marka, kylma.slice(0, 2).concat(kylma.slice(3))], 3, { min: 47, max: 60, colW: 90 }), ker(3, 47, 60)];
      const q = [['Lapaset ovat märät. Mitä teet?', 'Vaihdan kuivat lapaset.', ['Jatkan leikkiä märillä lapasilla.', 'Panen lumiset lapaset taskuun.']], ['Kengät puristavat varpaita. Mitä teet?', 'Kerron, että tarvitsen isommat kengät.', ['Vedän nauhat vielä tiukemmalle.', 'Puen kaksi paria paksuja sukkia lisää.']], ['Poskeen tulee valkoinen läikkä. Mitä teet?', 'Menen sisälle ja kerron aikuiselle.', ['Hieron poskea lumella.', 'Jään ulos leikkimään.']], ['Hiki tulee, kun hiihdät. Mitä teet?', 'Otan yhden kerroksen pois.', ['Puen vielä yhden kerroksen.', 'Hiihdän vielä kovempaa.']]];
      const L3 = c.melange([[nimet[0], 2], [nimet[1], -8], [nimet[2], -20]]), kys = (q, a, k) => { const r = (c.no + k) % 3, o = L3.map((x) => x[0]).filter((x) => x !== a); o.splice(r, 0, a); return { q, o, r }; };
      return [mit(L3), K.ask('Vastaa mittareiden avulla. Rastita.', [kys('Kuka tarvitsee eniten kerroksia?', nimet[2], 0), kys('Kenen luona lumi alkaa sulaa?', nimet[0], 1)]), c.q('Mitä teet? Rastita.', q, 1, { stack: true }), c.ecris('Miksi kerrokset lämmittävät? Kirjoita.', 2, 'Kerrokset lämmittävät, koska')];
    } });

  return P;
};
