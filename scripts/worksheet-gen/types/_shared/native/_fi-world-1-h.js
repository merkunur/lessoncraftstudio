/**
 * _fi-world-1-h.js: 1. luokka, ympäristöoppi, toukokuu: Pihan ja luokan kartta, kotiseutu.
 */
'use strict';
const D = require('./_fi-world-1-art.js');
module.exports = (K) => {
  const P = [], KE = ['kyllä', 'ei'];

  P.push({ id: 'G1-852', per: 4, title: 'Luokan kartta: vasen ja oikea', but: 'Lukea luokan karttaa ja kertoa, missä tavarat ovat.',
    ins: ['Katso karttaa. Onko se vasemmalla vai oikealla? Rastita.', 'Katso karttaa. Mikä on sen vieressä? Rastita. Onko se oikein? Ympyröi.', 'Käännä paperi ja rastita. Käännä takaisin. Piirrä ja kirjoita.'],
    how: 'Leikkikää ensin luokassa: ”Mene ovesta oikealle. Seiso hyllyn vieressä.” Laittakaa sitten paperi pöydälle niin, että kartan taulu osoittaa luokan taulua kohti.',
    know: 'Kartta näyttää luokan ylhäältä päin. Vasen ja oikea riippuvat siitä, mihin suuntaan katsoo, siksi karttaa katsotaan aina samoin päin. Vieressä tarkoittaa tässä: samalla seinällä, heti seuraavana.',
    lv: (lv, c) => {
      const m = D.luokka(c.no), kartta = (a, b) => ({ ...c.grand('Tämä on erään luokan kartta. Etsi ensin taulu.', 'luokka', [660, 290], () => m.svg, { min: a, max: b, words: [m.sign] }), plain: true });
      const iso = (s) => s[0].toUpperCase() + s.slice(1), pari = [m.V, m.O].flatMap((L) => [[L[0], L[1]], [L[2], L[1]]]);
      const vq = pari.map(([a, b], i) => { const muut = i < 2 ? m.O : m.V; return [`Mikä on ${m.gen(a)} vieressä?`, m.nimi(b), [m.nimi(muut[i % 3]), m.nimi(muut[(i + 1) % 3])]]; });
      const oik = [`${iso(m.nimi(m.V[0]))} on kartalla vasemmalla.`, `${iso(m.nimi(m.O[2]))} on kartalla oikealla.`, `${iso(m.nimi(m.V[1]))} on kartalla vasemmalla.`], vaa = [`${iso(m.nimi(m.O[0]))} on kartalla vasemmalla.`, `${iso(m.nimi(m.V[2]))} on kartalla oikealla.`, `${iso(m.nimi(m.O[1]))} on kartalla vasemmalla.`];
      if (lv === 1) return [kartta(286, 296), c.tri('Onko se kartalla vasemmalla vai oikealla? Rastita.', ['vasemmalla', 'oikealla'], [m.V.map((k) => ['', m.nimi(k)]), m.O.map((k) => ['', m.nimi(k)])], 4, { min: 50, max: 62, colW: 112 })];
      if (lv === 2) return [kartta(240, 290), K.rule('Vieressä = samalla seinällä, heti seuraavana.'), c.q('Mikä on vieressä? Rastita.', [vq[c.no % 2], vq[2 + c.no % 2]], 2), c.vf('Onko se oikein? Rastita.', oik, vaa, 2, { labels: KE, min: 40, max: 48 })];
      const de = c.un([['pallo vasemmalle ylös', 'kukka oikealle alas'], ['kukka vasemmalle alas', 'pallo oikealle ylös'], ['kirja oikealle ylös', 'reppu vasemmalle alas'], ['reppu oikealle alas', 'kirja vasemmalle ylös'], ['pallo oikealle alas', 'reppu vasemmalle ylös']]);
      const kk = [m.V, m.O][c.no % 2][c.no % 3], nyt = K.ask('Käännä paperi ylösalaisin. Rastita.', [(() => { const oikea = c.no % 2 ? 'vasemmalla' : 'oikealla', o = ['vasemmalla', 'oikealla'].filter((x) => x !== oikea).concat('keskellä'), r = [1, 0, 2, 0, 1][(c.no - 1) % 5]; o.splice(r, 0, oikea); return { q: `Missä ${m.nimi(kk)} on nyt?`, o, r }; })()]);
      return [kartta(196, 226), nyt, c.grand(`Käännä paperi takaisin. Piirrä karttaan ${de[0]} ja ${de[1]}.`, 'tyhjaluokka', [660, 290], () => D.luokka(c.no, true).svg, { min: 162, max: 206, key: de.join(' · '), words: de }), c.ecris('Missä sinun paikkasi on omassa luokassasi?', 1, 'Paikkani on')];
    } });

  P.push({ id: 'G1-530', replaces: true, per: 4, title: 'Piirrän pihakartan', but: 'Piirtää koulun piha ylhäältä päin ja käyttää karttamerkkejä.',
    ins: ['Mitä karttamerkki tarkoittaa? Yhdistä viivalla. Piirrä kartta.', 'Katso karttaa ja rastita. Piirrä kartta. Käytä karttamerkkejä.', 'Käännä paperi ja rastita. Käännä takaisin. Piirrä kartta. Kirjoita.'],
    how: 'Kiertäkää piha ja sopikaa, mitkä viisi asiaa kartalle tulevat. Rakentakaa piha ensin palikoista lattialle ja katsokaa sitä ylhäältä. Piirtäkää sitten.',
    know: 'Kartta on kuva ylhäältä päin. Karttamerkki on pieni kuva, ja merkkien selitys kertoo, mitä merkit tarkoittavat. Järjestys on tärkeämpi kuin tarkat mitat.',
    lv: (lv, c) => {
      const m = D.piha(c.no), kartta = (a, b) => ({ ...c.grand('Tämä on erään koulun pihan kartta.', 'piha', [660, 300], () => m.svg, { min: a, max: b, words: [m.sign] }), plain: true });
      const oma = (h, a, b) => c.grand(h, 'tyhjapiha', [660, 300], () => D.tyhjapiha(), { min: a, max: b, key: 'lapsen oma kartta' });
      const T = D.MERKIT.map(([k, n]) => ['!m-' + k, '', '', n, n]), puuttuu = D.MERKIT.map((x) => x[0]).filter((k) => !m.names.includes(k))[0];
      const q = [['Mikä on kartalla vasemmalla ylhäällä?', m.vasen, [m.keski, m.oikea]], ['Mikä on kartalla oikealla ylhäällä?', m.oikea, [m.vasen, m.keski]], ['Mikä on kartalla ylhäällä keskellä?', m.keski, [m.oikea, m.vasen]], ['Mikä puuttuu tältä pihalta?', m.nm[puuttuu], [m.nm[m.names[3]], m.nm[m.names[4]]]]];
      if (lv === 1) return [c.relie('Mitä karttamerkki tarkoittaa? Yhdistä viivalla.', T, 4, { min: 60, max: 78, lw: 150, rw: 270 }), oma(c.vaih(['Piirrä oman koulusi piha ylhäältä päin.', 'Piirrä oman koulusi piha talvella ylhäältä päin.', 'Piirrä ylhäältä päin piha, jolla haluaisit leikkiä.', 'Piirrä oman koulusi pihan puut ylhäältä päin.', 'Piirrä ylhäältä päin piha, jolla voi pelata palloa.']), 262, 296)];
      if (lv === 2) return [kartta(208, 230), c.q('Katso karttaa. Rastita.', q, 1), oma(c.vaih(['Piirrä oman koulusi piha. Käytä karttamerkkejä.', 'Piirrä piha, jolla haluaisit leikkiä. Käytä karttamerkkejä.', 'Piirrä oman koulusi piha ja portti. Käytä karttamerkkejä.', 'Suunnittele uusi koulun piha. Käytä karttamerkkejä.', 'Piirrä oman koulusi piha ja sen puut. Käytä karttamerkkejä.']), 262, 290)];
      const kum = c.no % 2 ? [m.vasen, 'alhaalla oikealla', 'alhaalla vasemmalla'] : [m.oikea, 'alhaalla vasemmalla', 'alhaalla oikealla'], r3 = [2, 0, 1, 2, 1][(c.no - 1) % 5], o3 = [kum[2], 'ylhäällä keskellä']; o3.splice(r3, 0, kum[1]);
      return [kartta(190, 206), K.ask('Käännä paperi ylösalaisin. Rastita.', [{ q: `Missä ${kum[0]} on nyt?`, o: o3, r: r3 }]), c.dessine('Käännä paperi takaisin. Piirrä kartta omasta pihasta tai puistosta.', ['kartta', 'karttamerkit'], { min: 136, max: 240 }), c.ecris('Mikä on pihan paras paikka? Missä se on kartallasi?', 1, 'Paras paikka on')];
    } });

  P.push({ id: 'G1-778', per: 4, title: 'Löytöretki lähiympäristöön', but: 'Tutkia lähiympäristöä kävellen ja kertoa löydöistä.',
    ins: ['Lähde retkelle. Rastita, mitä näet. Piirrä jotakin retkeltä.', 'Rastita, mitä näet. Onko ihminen tehnyt sen? Rastita. Piirrä.', 'Rastita, mitä näet. Kuuluuko se luontoon? Rastita. Piirrä ja kirjoita.'],
    how: 'Kävelkää noin puolen tunnin lenkki ja pysähtykää neljässä paikassa: katsokaa, kuunnelkaa ja tunnustelkaa. Ottakaa mukaan kirjoitusalusta ja kynä. Selvittäkää yksi nimi: mistä kadun tai tien nimi tulee?',
    know: 'Pienelläkin paikalla on ihmisen jälkiä: vanha tie, silta, kivimuuri tai muistomerkki. Osa rakennuksista on vanhempia kuin yksikään ihminen.',
    safe: 'Kulkekaa parijonossa, heijastinliivit päällä. Aikuiset kävelevät jonon alussa ja lopussa. Sopikaa ennakolta, missä tie ylitetään.',
    lv: (lv, c) => {
      const PA = [['!bibliotek', 'kirjasto'], ['w:kyrkan', 'kirkko'], ['!kryssbru', 'silta'], ['P:parken', 'leikkipuisto'], ['w:affar', 'kauppa'], ['!legekontor', 'terveysasema'], ['!idrettsplass', 'urheilukenttä'], ['!pysakki', 'bussipysäkki'], ['c:skog', 'metsä'], ['c:back', 'puro']], L = c.prends(PA, 6), vis = (a, b, n) => c.liste('Mitä näette? Rastita.', L.slice(0, n || 6), { cols: 2, min: a, max: b });
      const mx = ['silta', 'talo', 'penkki', 'tie', 'liikennemerkki'], nx = ['puro', 'jäkälä', 'iso kivi', 'muurahainen', 'pilvi'];
      if (lv === 1) return [vis(62, 78), c.dessine('Piirrä, mistä pidit retkellä eniten.', '', { min: 240, max: 400 })];
      if (lv === 2) return [vis(64, 70), c.tri('Kuuluuko se luontoon vai onko ihminen tehnyt sen? Rastita.', ['kuuluu luontoon', 'ihminen on tehnyt'], [nx.map((t) => ['', t]), mx.map((t) => ['', t])], 4, { min: 42, max: 50, colW: 116 }), c.dessine('Piirrä yksi löytö.', '', { min: 96, max: 200 })];
      return [vis(64, 70, 4), c.tri('Kuuluuko se luontoon vai onko ihminen tehnyt sen? Rastita.', ['kuuluu luontoon', 'ihminen on tehnyt'], [['sammal', 'hämähäkinverkko', 'linnunpesä', 'käpy', 'muurahaiskeko'].map((t) => ['', t]), ['laituri', 'postilaatikko', 'polttopuupino', 'katulamppu', 'aita'].map((t) => ['', t])], 3, { min: 42, max: 46, colW: 116 }), c.dessine('Piirrä yksi löytö.', '', { min: 84, max: 170 }), c.ecris('Kirjoita, mitä löysit ja mistä.', 2, 'Löysin')];
    } });

  P.push({ id: 'G2-687', per: 4, title: 'Kuka täällä työskentelee?', but: 'Kertoa, mitä ihmiset tekevät työkseen kotiseudulla.',
    ins: ['Mitä hän käyttää työssään? Yhdistä viivalla. Piirrä yksi työ.', 'Mitä hän käyttää työssään? Yhdistä viivalla. Kuka hän on? Lue ja rastita.', 'Kuka hän on? Lue ja rastita. Kirjoita ammatti. Kirjoita työstä.'],
    how: 'Kutsukaa luokkaan aikuinen kertomaan työstään ja pyytäkää häntä tuomaan yksi työväline. Lapset arvaavat ensin, mihin välinettä käytetään.',
    know: 'Kaikki ammatit sopivat kaikille. Kunta järjestää esimerkiksi kirjaston ja koulun. Pelastuslaitoksesta ja terveysasemasta vastaa hyvinvointialue. Kaupoissa ja kampaamoissa työskennellään yrityksissä.',
    safe: 'Älkää vaatiko lasta kertomaan vanhempiensa työstä: kaikilla aikuisilla ei ole työtä juuri nyt.',
    lv: (lv, c) => {
      const Y = [['occupations/librarian', 'kirjastonhoitaja', 'classroom/book', 'kirjoja', 'Minulta voit lainata satuja ja lehtiä.'], ['occupations/barber', 'kampaaja', 'classroom/scissors', 'saksia', 'Leikkaan hiuksesi.'], ['occupations/firefighter', 'pelastaja', 'su/brannbil', 'paloautoa', 'Sammutan tulipaloja.'], ['occupations/janitor', 'siivooja', 'around the house/vacuum_cleaner', 'pölynimuria', 'Pidän koulun puhtaana.'], ['occupations/cook', 'kokki', 'around the house/pot', 'kattilaa', 'Teen teille kouluruoan.'], ['su/skolskoterska', 'terveydenhoitaja', 'hospital/thermometer', 'kuumemittaria', 'Mittaan pituutesi ja kuuntelen huoliasi.']];
      const R = Y.map(([f, n, g, t]) => [f, n, g, t, n, t]), q = Y.map(([, n, , , s], i) => [s, n, [Y[(i + 2) % 6][1], Y[(i + 3) % 6][1]]]);
      if (lv === 1) return [c.relie('Mitä hän käyttää työssään? Yhdistä viivalla.', R, 4, { min: 78, max: 100 }), c.dessine('Mikä työ kiinnostaa sinua? Piirrä.', '', { min: 170, max: 280 })];
      if (lv === 2) return [c.relie('Mitä hän käyttää työssään? Yhdistä viivalla.', R, 5, { min: 62, max: 76 }), c.q('Kuka minä olen? Lue ja rastita.', q, 2)];
      return [c.q('Kuka minä olen? Lue ja rastita.', q, 2), c.mots('Mikä ammatti se on? Kirjoita.', Y.map(([f, n]) => [f, '', n]), 4, { cols: 2, min: 66, max: 80 }), c.ecris('Mikä työ kiinnostaa sinua? Miksi?', 2, 'Haluaisin olla')];
    } });

  P.push({ id: 'G1-661', replaces: true, per: 4, title: 'Pidämme huolta lähiympäristöstämme', but: 'Löytää, mitä pitää siivota, ja kertoa, miten paikasta pidetään huolta.',
    ins: ['Etsi viisi roskaa ja ympyröi ne. Pidetäänkö paikasta huolta? Ympyröi.', 'Etsi seitsemän roskaa. Pidetäänkö paikasta huolta? Ympyröi. Piirrä.', 'Etsi seitsemän roskaa. Mihin roskat viedään? Rastita. Kirjoita lupaus.'],
    how: 'Pitäkää keväällä siivoustalkoot koulun lähellä. Tarvitsette käsineet, säkkejä ja roskapihtejä. Laskekaa, mitä löydätte, ja lajitelkaa roskat oman kunnan ohjeen mukaan.',
    know: 'Talkoissa tehdään työtä yhdessä ilman palkkaa. Muovi säilyy luonnossa hyvin kauan, ja eläimet voivat syödä sitä. Tyhjistä pulloista ja tölkeistä saa pantin.',
    safe: 'Lapset eivät koske lasinsiruihin, neuloihin eivätkä tupakantumppeihin. Niistä kerrotaan aikuiselle. Kädet pestään lopuksi.',
    lv: (lv, c) => {
      const n = lv === 1 ? 5 : 7, m = D.roskat(c.no, n), kuva = c.grand(`Etsi ${n === 5 ? 'viisi' : 'seitsemän'} roskaa ja ympyröi ne.`, 'roskat', [660, 290], () => m.svg, { min: [280, 240, 228][lv - 1], max: 300, key: m.navn.join(', '), words: [m.sign] });
      const ja = [['k:sorterar', 'Lajittelemme roskat.'], ['!ruskpose', 'Keräämme roskat säkkiin.'], ['1:arrose', 'Kastelemme taimia.'], ['c:back', 'Pidämme puron puhtaana.']], ei = [['6:dechetparc', 'Roska heitetään nurmikolle.'], ['!knekkgrein', 'Puusta katkaistaan oksia.'], ['!tagging', 'Penkkiin piirretään.']];
      const vf = (k, a, b) => c.vf('Pidetäänkö paikasta huolta? Rastita.', ja, ei, k, { labels: KE, min: a, max: b });
      const kol = [['!kassepapp', 'kartonki'], ['!pantautomat', 'pantti'], ['!matpose', 'biojäte']], pools = [[['P:lada', 'pahvilaatikko'], ['P:mjolk', 'maitopurkki']], [['w:petstor', 'iso pullo'], ['w:laskburk', 'juomatölkki']], [['!eggeskall', 'munankuoret'], ['!epleskrott', 'omenankara']]];
      if (lv === 1) return [kuva, vf(4, 60, 76)];
      if (lv === 2) return [kuva, vf(3, 62, 70), c.dessine('Mitä sinä siivoaisit kotisi lähellä? Piirrä.', '', { min: 92, max: 130 })];
      return [kuva, c.tri('Mihin se viedään? Rastita.', kol, pools, 3, { colW: 112, min: 60, max: 64 }), c.ecris('Kirjoita lupaus lähiympäristöllesi.', 1, 'Lupaan')];
    } });

  return P;
};
