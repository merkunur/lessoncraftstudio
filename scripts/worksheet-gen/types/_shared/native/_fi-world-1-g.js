/**
 * _fi-world-1-g.js: 1. luokka, ympäristöoppi, huhti-toukokuu: Eläimet ja kevään merkit, vesi.
 */
'use strict';
module.exports = (K) => {
  const P = [], KE = ['kyllä', 'ei'];

  P.push({ id: 'G1-899', per: 3, title: 'Lätäköstä mereen: puro, joki, järvi ja meri', but: 'Nimetä lähiseudun vesiä ja vertailla niitä toisiinsa.',
    ins: ['Mikä vesi se on? Yhdistä viivalla. Pienestä suureen: kirjoita 1, 2, 3 ja 4.', 'Pienestä suureen: kirjoita 1, 2, 3 ja 4. Mikä vesi se on? Lue ja rastita.', 'Kirjoita veden nimi. Seuraa pisaraa: kirjoita 1, 2, 3 ja 4. Kirjoita.'],
    how: 'Katsokaa sateen jälkeen lätäkköä ja minne vesi siitä valuu. Etsikää sitten kartalta lähin puro, joki tai järvi.',
    know: 'Puro ja joki virtaavat, lammen ja järven vesi seisoo paikallaan. Meriveden suolan maistaa, mutta Itämeressä suolaa on vähän: vesi on murtovettä. Järvien ja jokien vesi on makeaa eli suolatonta.',
    safe: 'Rannalla ollaan aina aikuisen kanssa.',
    lv: (lv, c) => {
      const lat = ['c:pol', 'lätäkkö'], puro = ['2:back', 'puro'], lampi = ['!lampi', 'lampi'], joki = ['!joki', 'joki'], jarvi = ['2:sjo', 'järvi'], meri = ['c:hav', 'meri'];
      const B = [[...lat, '', 'pieni vesi pihalla sateen jälkeen'], [...puro, '', 'kapea vesi, joka virtaa'], [...joki, '', 'leveä vesi, joka virtaa ja jolla on veneitä'], [...jarvi, '', 'iso vesi, jonka ympärillä on maata'], [...meri, '', 'niin iso, ettei vastaranta näy']].map(([a, n, , t]) => [a, '', '', t, n]);
      const O = [lat, lampi, jarvi, meri].map(([a, n]) => [a, lv === 1 ? '' : n, n]);
      const q = [['Missä vedessä on suolaa?', 'meressä', ['purossa', 'järvessä']], ['Mikä vesi häviää usein, kun aurinko paistaa?', 'lätäkkö', ['joki', 'meri']], ['Mikä vesi virtaa?', 'joki', ['lampi', 'lätäkkö']], ['Minkä yli voi usein hypätä?', 'puron', ['järven', 'meren']], ['Missä kasvaa lumpeita?', 'lammessa', ['lätäkössä pihalla', 'purkissa']]].slice(0, 4);
      const R = [['', 'Pisara sataa metsään.', 'metsä'], ['', 'Pisara valuu pieneen puroon.', 'puro'], ['', 'Puro vie pisaran jokeen.', 'joki'], ['', 'Joki vie pisaran mereen.', 'meri']];
      const kok = (h) => c.ordre('Pienestä suureen. Kirjoita 1, 2, 3 ja 4.', O, { cols: 4, figMax: 116, ...h });
      if (lv === 1) return [c.relie('Mikä vesi se on? Yhdistä viivalla.', B, 4, { min: 72, max: 92, lw: 190, rw: 390 }), kok({ min: 146, max: 180 })];
      if (lv === 2) return [kok({ min: 172, max: 205 }), c.q('Lue ja rastita.', q, 3)];
      return [c.mots('Mikä vesi se on? Kirjoita.', [puro, lampi, joki, jarvi, meri].map(([a, n]) => [a, '', n]), 4, { cols: 2, min: 66, max: 80 }), c.etapes('Pisaran matka. Kirjoita 1, 2, 3 ja 4.', R, { min: 40, max: 52 }), c.ecris('Mikä vesi on lähellä kotiasi? Mitä siellä voi tehdä?', 2, 'Lähellä on')];
    } });

  P.push({ id: 'G1-642', replaces: true, per: 3, title: 'Rakennamme lautan', but: 'Suunnitella, rakentaa ja kokeilla lauttaa, joka kantaa kolikoita.',
    ins: ['Mikä kelluu? Rastita. Rakenna lautta ja piirrä se. Laske ja kirjoita.', 'Mitä käytätte? Rastita. Piirrä. Kirjoita O (oikein) tai V (väärin). Laske.', 'Piirrä lautta ja kirjoita osien nimet. Kirjoita O (oikein) tai V (väärin).'],
    how: 'Työskennelkää pareittain. Piirtäkää ensin ja rakentakaa sitten risuista, korkeista, maitopurkista ja narusta. Lisätkää kolikoita yksi kerrallaan, kunnes lautta uppoaa. Parantakaa sitä ja kokeilkaa uudelleen.',
    know: 'Puu ja korkki kelluvat. Tyhjä, suljettu maitopurkki kelluu hyvin, koska sen sisällä on ilmaa. Leveä lautta ei kaadu yhtä helposti kuin kapea.',
    safe: 'Kokeilkaa ensin vesivadissa sisällä. Rannalla aikuinen on koko ajan vieressä.',
    lv: (lv, c) => {
      const kel = [['w:korkar', 'korkit'], ['w:pinnar', 'puutikut'], ['P:mjolk', 'tyhjä maitopurkki'], ['2:planka', 'lauta']], upp = [['w:sten', 'kivi'], ['!nokkel', 'avain'], ['2:spikar', 'naulat'], ['!mutter', 'mutteri']];
      const aine = [['w:korkar', 'korkkeja'], ['w:pinnar', 'puutikkuja'], ['P:mjolk', 'maitopurkkeja'], ['w:snore', 'narua'], ['w:tejp', 'teippiä'], ['2:sugror', 'pillejä']];
      const s = ['Leveä lautta pysyy hyvin pystyssä.', 'Korkki kelluu.', 'Naru pitää tikut yhdessä.', 'Tyhjä, suljettu maitopurkki kelluu.'], u = ['Kivi kelluu kuin korkki.', 'Lautta nousee, kun lisään kolikoita.', 'Avain kelluu.', 'Rautanaula kelluu.'];
      const luku = c.mots('Lisää kolikoita yksi kerrallaan.', [['', 'Lautta kantoi näin monta kolikkoa:', '']], 1, { nobank: true, min: 52, max: 60 }); luku.key = 'ryhmän oma luku';
      if (lv === 1) return [c.coche('Mikä kelluu? Rastita kaksi.', kel, upp, 2, 2, { cols: 4, min: 120, max: 160 }), c.dessine('Rakenna lautta. Piirrä se.', '', { min: 230, max: 380 }), luku];
      if (lv === 2) return [c.liste('Mitä käytätte? Rastita.', c.melange(aine), { cols: 3, min: 58, max: 74 }), c.dessine('Piirrä lautta ennen rakentamista.', '', { min: 150, max: 260 }), c.vf('Oikein vai väärin? Rastita.', s, u, 3, { min: 42, max: 50 }), luku];
      return [c.dessine('Piirrä lautta. Kirjoita osien nimet.', '', { min: 170, max: 280 }), c.vf('Oikein vai väärin? Rastita.', s, u, 3, { min: 42, max: 50 }), luku, c.ecris('Miten lautasta tulisi parempi?', 2, 'Ensi kerralla')];
    } });

  P.push({ id: 'G1-761', per: 3, title: 'Näin hoidan lemmikkiä', but: 'Kertoa, mitä lemmikki tarvitsee voidakseen hyvin.',
    ins: ['Mitä eläin tarvitsee? Rastita. Piirrä eläin, jolla on hyvä olla.', 'Mitä eläin tarvitsee? Rastita. Onko se hyvää hoitoa? Ympyröi.', 'Mitä eläin tarvitsee? Rastita. Kuinka usein? Rastita. Kirjoita.'],
    how: 'Kirjoittakaa yhdessä lista: mitä tehdään joka päivä ja mitä joka viikko? Lapset voivat kertoa tutuista eläimistä. Eläin voi asua myös mummolassa tai naapurissa, eikä kaikilla ole lemmikkiä.',
    know: 'Kani ja marsu tarvitsevat koko ajan heinää, puhdasta vettä ja lajitoverin seuraa. Koira pitää ulkoiluttaa monta kertaa päivässä. Kissan hiekkalaatikko puhdistetaan joka päivä. Aikuinen vastaa aina lemmikistä.',
    safe: 'Kysykää allergioista, ennen kuin kukaan tuo eläintä koululle. Kädet pestään eläimen hoidon jälkeen.',
    lv: (lv, c) => {
      const A = c.un([['kissa', 'pets/cat', [['w:torrfoder', 'kissanruoka'], ['!kissanhiekka', 'hiekkalaatikko'], ['w:vattenskal', 'vesi'], ['w:klosbrada', 'raapimapuu']], 'Kissa saa nukkua rauhassa.', 'Kissaa vedetään hännästä.', 'Siivoan hiekkalaatikon.', 'kissan'], ['kani', 'pets/rabbit', [['1:foin', 'heinä'], ['w:vattenskal', 'vesi'], ['vegetables/carrot', 'vähän vihanneksia'], ['w:bur', 'puhdas häkki']], 'Kanilla on toinen kani kaverina.', 'Kani on viikon yksin.', 'Annan kanille heinää.', 'kanin'], ['koira', 'pets/dog', [['su/futtersack', 'koiranruoka'], ['w:vattenskal', 'vesi'], ['!band', 'hihna ulkoiluun'], ['su/niche', 'paikka nukkumiseen']], 'Koira pääsee ulos joka päivä.', 'Koira odottaa kuumassa autossa.', 'Ulkoilutan koiraa aikuisen kanssa.', 'koiran'], ['marsu', 'pets/guinea_pig', [['1:foin', 'heinä'], ['w:vattenskal', 'vesi'], ['vegetables/cucumber', 'vähän vihanneksia'], ['w:bur', 'puhdas häkki']], 'Marsulla on toinen marsu kaverina.', 'Marsun häkkiä ei koskaan puhdisteta.', 'Annan marsulle heinää.', 'marsun'], ['kultakala', 'pets/goldfish', [['su/poisson-aquarium', 'akvaario'], ['!fiskefor', 'kalanruoka'], ['!vesisanko', 'puhdas vesi'], ['P:nackros', 'vesikasvit']], 'Kultakalalla on tilaa uida.', 'Akvaarion vettä ei koskaan vaihdeta.', 'Annan kalalle vähän ruokaa.', 'kultakalan']]);
      const ei = [['At the Supermarket/candy', 'karkit'], ['su/lautsprecher-nah', 'kova musiikki'], ['At the Supermarket/chocolate_bar', 'suklaa'], ['w:keps', 'lippis']], [nimi, kuva, ja, hyva, huono, joka, gen] = A;
      const tr = c.coche(`Mitä ${nimi} tarvitsee? Rastita ${lv === 2 ? 'kolme' : 'kaksi'}.`, nimi === 'kultakala' ? ja.slice(0, 3) : ja, ei, lv === 2 ? 3 : 2, lv === 2 ? 3 : lv === 3 && nimi === 'kultakala' ? 1 : 2, { cols: lv === 2 || (lv === 3 && nimi === 'kultakala') ? 3 : 4, min: lv === 3 ? 100 : 116, max: lv === 1 ? 170 : 140 });
      const kala = nimi === 'kultakala', go = [kala ? 'Vaihdan osan vedestä aikuisen kanssa.' : 'Annan puhdasta vettä joka päivä.', 'Kerron aikuiselle, jos eläin on kipeä.', 'Olen eläimen lähellä rauhallinen.', hyva], da = ['Annan eläimelle suklaata.', 'Herätän eläimen, kun se nukkuu.', kala ? 'Naputan akvaarion lasia.' : 'En anna ruokaa viikonloppuna.', huono];
      const otsikko = { ...c.lis('', `${nimi[0].toUpperCase() + nimi.slice(1)} tarvitsee hyvää hoitoa.`, kuva), kind: 'text' };
      if (lv === 1) return [otsikko, tr, c.dessine('Piirrä sama eläin, kun sillä on hyvä olla.', '', { min: 230, max: 340 })];
      if (lv === 2) return [otsikko, tr, c.vf('Onko se hyvää hoitoa? Rastita.', go, da, 4, { labels: KE, min: 42, max: 52 })];
      return [tr, c.tri('Kuinka usein se tehdään? Rastita.', ['joka päivä', 'harvemmin'], [[joka, 'Vaihdan juomaveden.', 'Katson, että eläin voi hyvin.', 'Annan ruokaa.'].map((t) => ['', t]).slice(nimi === 'kultakala' ? 0 : 0).filter(([, t]) => !(nimi === 'kultakala' && /juoma|Annan ruokaa/.test(t))), [['', 'Ostan lisää ruokaa.'], ['', nimi === 'koira' ? 'Pesen koiran pedin.' : nimi === 'kissa' ? 'Pesen koko hiekkalaatikon.' : nimi === 'kultakala' ? 'Puhdistan akvaarion.' : 'Pesen koko häkin.']]], nimi === 'kultakala' ? 3 : 4, { min: 42, max: 50, colW: 108, seat: { rows: nimi === 'kultakala' ? [[0, 1, 0], [1, 0, 0], [0, 0, 1], [0, 1, 0], [1, 0, 0]] : [[0, 1, 0, 1], [1, 0, 0, 1], [0, 0, 1, 1], [1, 0, 1, 0], [0, 1, 1, 0]], first: nimi === 'kultakala' ? 2 : 3 } }), c.ecris(`Mikä ${gen} hoidossa on tärkeintä? Miksi?`, 2, 'Tärkeintä on')];
    } });

  P.push({ id: 'G1-768', per: 3, title: 'Mitä koira ja kissa kertovat eleillään?', but: 'Tulkita koiran ja kissan eleitä ja toimia niiden mukaan.',
    ins: ['Onko eläimellä hyvä olla vai haluaako se rauhaa? Rastita. Mitä teet?', 'Onko eläimellä hyvä olla vai haluaako se rauhaa? Rastita. Miksi? Rastita.', 'Mitä eläin kertoo? Yhdistä viivalla. Mitä teet? Rastita. Kirjoita neuvo.'],
    how: 'Esittäkää eleitä koko keholla: korvat luimussa, selkä köyryssä, keho jäykkänä. Muut arvaavat, mitä eläin haluaa kertoa.',
    know: 'Koira varoittaa: se jäykistyy, näyttää hampaita ja murisee. Kissa, joka sähisee tai painaa korvat taakse, haluaa olla rauhassa. Koira voi heiluttaa häntää muutenkin kuin ilosta, joten katsokaa koko eläintä.',
    safe: 'Omistajalta kysytään aina ensin, ja koira saa itse tulla luo. Syövää tai nukkuvaa koiraa ei häiritä. Pieni lapsi ja koira eivät jää kahdestaan. Jos koira puree, haava pestään, ja siitä kerrotaan heti aikuiselle.',
    lv: (lv, c) => {
      const HY = [['su/hund-freut-sich', 'Koira heiluttaa häntää, ja sen suu on auki.'], ['su/katze-schnurrt', 'Kissa kehrää ja on rento.']], RA = [['su/hund-knurrt', 'Koira murisee ja näyttää hampaita.'], ['su/hund-hat-angst', 'Koira kyyristyy, ja häntä on alhaalla.'], ['su/katze-faucht', 'Kissa sähisee, ja karvat ovat pystyssä.'], ['su/katze-hat-angst', 'Kissa painautuu matalaksi, korvat sivuilla.']];
      const q = [['Haluat silittää naapurin koiraa. Mitä teet ensin?', 'Kysyn naapurilta luvan.', ['Juoksen koiran luo.', 'Halaan koiraa kaulasta.']], ['Koira syö. Mitä teet?', 'Annan sen syödä rauhassa.', ['Otan siltä ruokakupin pois.', 'Silitän sitä samalla.']], ['Kissa nukkuu. Mitä teet?', 'Annan sen nukkua.', ['Nostan sen syliini.', 'Herätän sen leikkimään.']], ['Vieras koira murisee. Mitä teet?', 'Menen rauhallisesti kauemmas.', ['Huudan ja juoksen kovaa.', 'Taputan sitä päähän.']], ['Vieras koira tulee luoksesi ilman omistajaa. Mitä teet?', 'Seison aivan paikallani.', ['Juoksen karkuun.', 'Huudan sille kovaa.']]];
      const Z = [['su/hund-freut-sich', '”Tule, leikitään!”', 'iloinen koira'], ['su/hund-knurrt', '”Pysy kaukana! Olen vihainen.”', 'muriseva koira'], ['su/katze-schnurrt', '”Silitä vielä, olen rauhallinen.”', 'kehräävä kissa'], ['su/hund-hat-angst', '”Minua pelottaa. Älä tule lähemmäs.”', 'pelokas koira']].map(([a, t, s]) => [a, '', '', t, s]);
      const voi = (o) => c.tri('Miten eläin voi? Rastita.', ['hyvä olla', 'haluaa rauhaa'], [HY, lv === 2 ? [RA[2], RA[3], RA[0], RA[1]] : RA], 4, { colW: 100, seat: { rows: [[0, 1, 1, 0], [1, 0, 1, 1], [1, 1, 0, 0], [0, 1, 0, 1], [1, 0, 0, 1]], first: 2 }, ...o });
      if (lv === 1) return [voi({ min: 72, max: 100, figMax: 94 }), c.q('Mitä teet? Rastita.', q, 1, { stack: true })];
      const MIKSI = [['Miksi syövää koiraa ei häiritä?', 'Se voi puolustaa ruokaansa.', ['Se ei pidä ruoastaan.', 'Se haluaa syödä kädestä.']], ['Miksi et juokse vierasta koiraa karkuun?', 'Koira voi lähteä perään.', ['Koira ei näe juoksevaa lasta.', 'Koira pelkää silloin sinua.']], ['Miksi kysyt luvan, ennen kuin silität koiraa?', 'Omistaja tuntee koiransa.', ['Koira ymmärtää kysymyksen.', 'Koira saa silloin ruokaa.']], ['Miksi nukkuvaa kissaa ei nosteta syliin?', 'Se voi säikähtää.', ['Se on silloin painavampi.', 'Se nukkuu silloin pidempään.']], ['Miksi koira murisee?', 'Se haluaa olla rauhassa.', ['Se haluaa, että halaat sitä.', 'Se kutsuu sinua leikkimään.']]];
      if (lv === 2) return [voi({ min: 54, max: 66 }), c.q('Miksi? Rastita.', MIKSI, 2, { stack: true })];
      return [c.relie('Mitä eläin kertoo? Yhdistä viivalla.', Z, 4, { min: 64, max: 84, lw: 200, rw: 370 }), c.q('Mitä teet? Rastita.', q, 1, { stack: true }), c.ecris('Kaveri pelkää koiria. Anna hänelle neuvo.', 2, 'Kun näet koiran,')];
    } });

  P.push({ id: 'G1-014', per: 3, title: 'Maatilan eläinperheet: emo, isä ja poikanen', but: 'Nimetä maatilan eläimiä: emo, isä ja poikanen.',
    ins: ['Kuka on kenenkin poikanen? Yhdistä viivalla. Kuka minä olen? Rastita.', 'Kuka eläinperheestä puuttuu? Kirjoita. Kuka minä olen? Rastita.', 'Kirjoita puuttuva sana. Kuka minä olen? Rastita. Kirjoita oma arvoitus.'],
    how: 'Sanokaa eläimen nimi ja ääntä yhdessä. Lukekaa arvoitukset ääneen. Jos lähellä on kotieläinpiha tai maatila, käykää siellä keväällä, kun karitsat syntyvät.',
    know: 'Lehmä, sonni ja vasikka. Kana, kukko ja tipu. Uuhi, pässi ja karitsa. Emakko, karju ja porsas. Tamma, ori ja varsa. Suomessa lehmät pääsevät laitumelle keväällä.',
    lv: (lv, c) => {
      const F = [['farm animals/cow', 'lehmä', 'sonni', 'vasikka', 'farm animals/calf'], ['farm animals/hen', 'kana', 'kukko', 'tipu', 'farm animals/chick'], ['farm animals/sheep', 'uuhi', 'pässi', 'karitsa', 'farm animals/lamb'], ['w:sugga', 'emakko', 'karju', 'porsas', 'w:kulting'], ['w:sto', 'tamma', 'ori', 'varsa', 'w:fol']];
      const q = [['Kiekun aamulla kovaa. Kuka minä olen?', 'kukko', ['kana', 'karju']], ['Munin munia. Kuka minä olen?', 'kana', ['kukko', 'lehmä']], ['Annan maitoa ja ammun. Kuka minä olen?', 'lehmä', ['sonni', 'emakko']]].concat(lv === 1 ? [['Olen vasikan isä. Kuka minä olen?', 'sonni', ['pässi', 'ori']], ['Olen karitsan isä. Kuka minä olen?', 'pässi', ['karju', 'kukko']]] : [['Hirnun ja laukkaan. Kuka minä olen?', 'tamma', ['uuhi', 'emakko']], ['Röhkin ja makaan mudassa. Kuka minä olen?', 'emakko', ['lehmä', 'uuhi']]]);
      const m = F.map(([a, em, , po, b]) => [a, em, b, po, em, po]), L = c.melange(F);
      if (lv === 1) return [c.relie('Kuka on kenenkin poikanen? Yhdistä viivalla.', m, 4, { min: 80, max: 112, lw: 230, rw: 250 }), c.q('Kuuntele arvoitus. Kuka minä olen? Rastita.', q, 1, { max: 90 })];
      const Iso = (s) => s[0].toUpperCase() + s.slice(1);
      if (lv === 2) return [c.no % 2 ? c.mots('Mikä poikasen nimi on? Kirjoita.', L.map(([, em, is, po, b]) => [b, `${Iso(em)} ja ${is}:`, po]), 5, { min: 60, max: 74 }) : c.mots('Kuka on isä? Kirjoita.', L.map(([, em, is, po, b]) => [b, `${Iso(em)} ja ${po}:`, is]), 5, { min: 60, max: 74 }), c.q('Kuka minä olen? Rastita.', q, 1, { max: 90 })];
      const puu = L.slice(0, 4).map(([a, em, is, po, b], i) => (i % 3 === 0 ? [b, `${Iso(em)} ja ${po}. Isä on`, is] : i % 3 === 1 ? [b, `${Iso(is)} ja ${po}. Emo on`, em] : [b, `${Iso(em)} ja ${is}. Poikanen on`, po]));
      return [c.mots('Kirjoita puuttuva sana.', puu, 4, { min: 56, max: 66 }), c.q('Kuka minä olen? Rastita.', q, 1), c.ecris('Kirjoita oma arvoitus maatilan eläimestä.', 2, '')];
    } });

  P.push({ id: 'G1-765', per: 3, title: 'Kevään merkkejä: leskenlehti, sinivuokko ja valkovuokko', but: 'Tunnistaa kevään ensimmäisiä kukkia ja muita kevään merkkejä.',
    ins: ['Mikä kevään merkki se on? Yhdistä viivalla. Piirrä kevään merkki.', 'Mikä kevään merkki se on? Yhdistä viivalla. Onko se kevään merkki? Ympyröi.', 'Kirjoita kasvin nimi. Kirjoita O (oikein) tai V (väärin). Kirjoita.'],
    how: 'Kulkekaa sama reitti joka viikko maaliskuusta toukokuuhun. Kirjoittakaa päivä muistiin, kun löydätte ensimmäisen leskenlehden. Ottakaa kasveista kuva, älkää poimiko niitä.',
    know: 'Leskenlehti kukkii ensimmäisenä, usein ojan reunassa. Sinivuokko ja valkovuokko kasvavat metsässä ja kukkivat, ennen kuin puihin tulee lehdet. Pajunkissat ovat pajun kukintoja. Pohjoisessa kevät tulee viikkoja myöhemmin.',
    safe: 'Sinivuokko ja valkovuokko ovat myrkyllisiä: niitä ei syödä. Kasveja ei kaiveta maasta. Valkovuokko on rauhoitettu Kainuussa, Pohjois-Pohjanmaalla ja Lapissa. Kädet pestään retken jälkeen.',
    lv: (lv, c) => {
      const R = [['su/tussilago', 'leskenlehti', '', 'keltainen kuin aurinko'], ['su/blasippa', 'sinivuokko', '', 'sininen kukka'], ['su/vitsippa', 'valkovuokko', '', 'valkoinen kukka'], ['su/videkissar', 'pajunkissat', '', 'pehmeät ja harmaat']];
      // two plants and two other signs on every copy; level 2 has other pairs than level 1 of the same copy
      const M = { lesken: ['su/tussilago', 'leskenlehti', 'kukkii keltaisena ojan reunassa'], sini: ['su/blasippa', 'sinivuokko', 'sininen kukka metsässä'], valko: ['su/vitsippa', 'valkovuokko', 'valkoinen kukka metsässä'], paju: ['su/videkissar', 'pajunkissat', 'pehmeät ja harmaat'], kima: ['su/humla-ovan', 'kimalainen', 'surisee kukasta kukkaan'], vasta: ['w:sadesarla', 'västäräkki', 'keikuttaa pitkää pyrstöään'], silmu: ['w:knoppkvist', 'silmut', 'aukeavat lehdiksi'], lumi: ['6:toitsoleil', 'sulava lumi', 'tippuu katolta vetenä'], puro: ['2:back', 'puro', 'virtaa ja solisee'] };
      const NELJA = [['lesken', 'sini', 'kima', 'vasta'], ['valko', 'paju', 'silmu', 'lumi'], ['lesken', 'valko', 'puro', 'vasta'], ['sini', 'paju', 'kima', 'lumi'], ['lesken', 'paju', 'silmu', 'puro']][(c.no - 1 + (lv === 2 ? 1 : 0)) % 5];
      const JA = { vasta: 'Västäräkki palaa Suomeen.', lumi: 'Lumi sulaa katolta.', silmu: 'Silmut aukeavat oksissa.', kima: 'Kimalainen herää.', lesken: 'Leskenlehti kukkii.', sini: 'Sinivuokko kukkii.', valko: 'Valkovuokko kukkii.', paju: 'Pajunkissat avautuvat.', puro: 'Puro solisee taas.' }, ja = Object.keys(JA).filter((k) => lv !== 2 || !NELJA.includes(k)).map((k) => [M[k][0], JA[k]]), ei = [['su/kantarell', 'Kantarellit kasvavat metsässä.'], ['su/lovhog', 'Punaiset lehdet putoavat.'], ['su/skridskor-hjalm', 'Luistelemme jäällä.'], ['su/luciatag', 'Laulamme Lucia-kulkueessa.']];
      if (lv === 1) return [c.relie('Mikä kevään merkki se on? Yhdistä viivalla.', NELJA.map((k) => [M[k][0], '', '', M[k][1], M[k][1], M[k][1]]), 4, { min: 78, max: 108, lw: 230, rw: 270 }), c.dessine('Piirrä kevään merkki, jonka olet nähnyt.', '', { min: 190, max: 300 })];
      if (lv === 2) return [c.relie('Mikä kevään merkki se on? Yhdistä viivalla.', NELJA.map((k) => [M[k][0], M[k][1], '', M[k][2], M[k][1], '']), 4, { min: 60, max: 70, lw: 270, rw: 300 }), c.vf('Onko se kevään merkki? Rastita.', ja, ei, 4, { labels: KE, min: 58, max: 68 })];
      return [c.mots('Mikä kasvi se on? Kirjoita.', R.map(([a, n]) => [a, '', n]), 4, { cols: 2, min: 66, max: 82 }), c.vf('Oikein vai väärin? Rastita.', ['Leskenlehti on keltainen.', 'Valkovuokko kasvaa metsässä.', 'Pajunkissat ovat pajun oksissa.', 'Valkovuokko on myrkyllinen.'], ['Sinivuokko on punainen.', 'Leskenlehti kukkii jouluna.', 'Sinivuokon saa kaivaa metsästä mukaan.', 'Pajunkissat putoavat pilvistä.'], 4, { min: 42, max: 52 }), c.ecris('Minkä kevään merkin olet nähnyt? Missä?', 2, 'Olen nähnyt')];
    } });

  P.push({ id: 'G1-955', per: 3, title: 'Kylvän ja istutan: mitä teen ensin?', but: 'Kylvää siemeniä oikeassa järjestyksessä ja tuntea välineet.',
    ins: ['Mitä tapahtuu ensin? Kirjoita 1, 2 ja 3. Piirrä.', 'Kirjoita 1, 2, 3 ja 4. Mihin välinettä käytetään? Yhdistä viivalla.', 'Kirjoita 1–5. Kirjoita välineen nimi. Kerro omin sanoin.'],
    how: 'Kylväkää huhtikuussa sisällä hernettä tai auringonkukkaa ja siirtäkää taimet ulos, kun hallayöt ovat ohi, monin paikoin vasta kesäkuussa. Retiisin voi kylvää suoraan maahan. Kirjoittakaa ruukkuun nimi ja päivä.',
    know: 'Siemen tarvitsee itääkseen vettä, lämpöä ja ilmaa. Kun taimi on noussut mullasta, se tarvitsee myös valoa. Retiisit kasvavat syötäviksi noin kuukaudessa.',
    safe: 'Kädet pestään multatyön jälkeen. Siemenpussin siemeniä ei syödä.',
    lv: (lv, c) => {
      const RET = [['w:sa1', 'Teen multaan kuopan.', 'kuoppa'], ['w:sa2', 'Panen siemenet kuoppaan.', 'siemenet'], ['w:sa3', 'Peitän siemenet mullalla.', 'peitän'], ['!taimirivi', 'Taimet nousevat mullasta.', 'taimet'], ['w:sa5', 'Retiisit ovat valmiita.', 'valmiita']];
      const HER = [['!hernemaa', 'Panen herneen multaan.', 'multaan'], ['!herneitaa', 'Herne itää.', 'itää'], ['!hernetaimi', 'Taimi nousee mullasta.', 'taimi'], ['!hernekukka', 'Herne kukkii.', 'kukkii'], ['!hernepalko', 'Herneeseen tulee palkoja.', 'palkoja']];
      const S3 = [RET.slice(0, 3), [['w:sa1', 'Teen kuopan.', 'kuoppa'], ['!istutus', 'Panen taimen kuoppaan.', 'taimi'], ['!painallus', 'Painan mullan kiinni.', 'painan']], HER.slice(0, 3), [['!kannuhana', 'Täytän kannun.', 'täytän'], ['w:sa4', 'Kastelen kylvöksen.', 'kastelen'], ['!kannuhylly', 'Vien kannun paikalleen.', 'vien']], [['!multaruukku', 'Panen multaa ruukkuun.', 'multaa'], ['!siemenruukku', 'Kylvän siemenet.', 'kylvän'], ['!taimiruukku', 'Ruukussa kasvaa taimi.', 'taimi']]][(c.no - 1) % 5];
      const S4 = c.no % 2 ? [HER[0], HER[1], HER[2], HER[4]] : [RET[0], RET[1], RET[2], RET[4]], S5 = c.no % 2 ? RET : HER;
      const RE = [['1:beche', 'lapio', 'kaivan syvän kuopan'], ['1:rateau', 'harava', 'tasoitan mullan'], ['1:arrosoir', 'kastelukannu', 'annan taimille vettä'], ['1:terre', 'ruukku', 'istutan siihen kukan']];
      if (lv === 1) return [c.ordre('Mitä tapahtuu ensin? Kirjoita 1, 2 ja 3.', S3, { max: 240 }), c.dessine('Piirrä, mitä kylvit. Piirrä myös, mitä siitä kasvaa.', '', { min: 210, max: 340 })];
      if (lv === 2) return [c.ordre('Mitä tapahtuu ensin? Kirjoita 1, 2, 3 ja 4.', S4, { max: 210 }), c.relie('Mihin välinettä käytetään? Yhdistä viivalla.', RE.map(([a, n, t]) => [a, n, '', t]), 4, { min: 56, max: 72, lw: 260, rw: 310 })];
      return [c.ordre('Mitä tapahtuu ensin? Kirjoita 1–5.', S5, { cols: 5, max: 190 }), c.mots('Mikä väline se on? Kirjoita.', RE.map(([a, n]) => [a, '', n]), 4, { cols: 2, min: 58, max: 72 }), c.ecris('Kerro, miten kylvät siemenen.', 3, 'Ensin')];
    } });

  P.push({ id: 'G1-640', replaces: true, per: 3, title: 'Poikanen on melkein kuin emonsa', but: 'Verrata poikasta ja emoa: mikä on samaa ja mikä erilaista.',
    ins: ['Kuka on kenenkin poikanen? Yhdistä viivalla. Piirrä eläin ja poikanen.', 'Kuka on kenenkin poikanen? Yhdistä viivalla. Samaa vai erilaista? Rastita.', 'Mikä poikasen nimi on? Kirjoita. Samaa vai erilaista? Rastita. Kirjoita.'],
    how: 'Näyttäkää kuvia eläimistä ja niiden poikasista. Lapset etsivät kaksi asiaa, jotka ovat samaa, ja yhden, joka on erilaista.',
    know: 'Hirvenvasa on kesällä punaruskea, emo on tummempi. Laulujoutsenen poikanen on harmaa ja muuttuu valkoiseksi vasta toisena talvenaan. Lokin poikanen on aluksi ruskeankirjava.',
    safe: 'Metsästä löytyvä yksinäinen poikanen ei yleensä ole hylätty: emo on lähellä. Siihen ei kosketa, vaan lähdetään pois.',
    lv: (lv, c) => {
      const R = [['farm animals/sheep', 'lammas', 'farm animals/lamb', 'karitsa'], ['farm animals/cow', 'lehmä', 'farm animals/calf', 'vasikka'], ['!hirviemo', 'hirvi', '!hirvenvasa', 'vasa'], ['farm animals/hen', 'kana', 'farm animals/chick', 'tipu'], ['su/laulujoutsen', 'joutsen', '!joutsenenpoikanen', 'joutsenen poikanen'], ['birds 2/seagull', 'lokki', '!maakeunge', 'lokin poikanen']].map(([a, b, d, e]) => [a, b, d, '', b, e]);
      const samaa = ['Lokilla ja sen poikasella on nokka.', 'Lampaalla ja karitsalla on neljä jalkaa.', 'Lehmällä ja vasikalla on sorkat.', 'Kanalla ja tipulla on siivet.', 'Hirvellä ja vasalla on pitkät jalat.'], eri = ['Joutsen on valkoinen. Poikanen on harmaa.', 'Kanalla on höyhenet. Tipulla on untuvat.', 'Lehmällä on utareet. Vasikalla ei ole.', 'Hirvi on tummanruskea. Vasa on punaruskea.', 'Lammas on painava. Karitsa on kevyt.'];
      const nv = [['farm animals/lamb', 'Lampaan poikanen on', 'karitsa'], ['farm animals/calf', 'Lehmän poikanen on', 'vasikka'], ['!hirvenvasa', 'Hirven poikanen on', 'vasa'], ['farm animals/chick', 'Kanan poikanen on', 'tipu'], ['w:fol', 'Hevosen poikanen on', 'varsa']];
      if (lv === 1) return [c.relie('Kuka on kenenkin poikanen? Yhdistä viivalla.', R, 4, { min: 74, max: 98 }), c.dessine('Piirrä eläin ja sen poikanen.', '', { min: 190, max: 300 })];
      if (lv === 2) return [c.relie('Kuka on kenenkin poikanen? Yhdistä viivalla.', R, 5, { min: 58, max: 70 }), c.vf('Onko se samaa vai erilaista? Rastita.', samaa, eri, 4, { labels: ['samaa', 'erilaista'], min: 42, max: 54 })];
      return [c.mots('Mikä poikasen nimi on? Kirjoita.', nv, 4, { min: 56, max: 66 }), c.vf('Onko se samaa vai erilaista? Rastita.', samaa, eri, 3, { labels: ['samaa', 'erilaista'], min: 42, max: 52 }), c.ecris('Valitse eläin. Mikä poikasessa on samaa, mikä erilaista?', 2, 'Poikanen')];
    } });

  return P;
};
