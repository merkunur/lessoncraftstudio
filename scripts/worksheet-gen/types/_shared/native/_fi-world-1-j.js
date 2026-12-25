/**
 * _fi-world-1-j.js: 1. luokka, juhlat. A feast is told as what some families do; what a religion tells and what people do at the
 * feast are kept apart; nobody is asked what is kept at home, and the class only gets to know the feasts, it does not keep them.
 */
'use strict';
const D = require('./_fi-world-1-art.js');
module.exports = (K) => {
  const P = [], JK = ['oikein', 'väärin'], ORD = 'Missä järjestyksessä se tapahtuu kertomuksessa?';
  const nimi = (O) => O.map(([f, n]) => [f, '', '', n, n, n]);

  const V = [['!laskiaispulla', 'laskiainen', 'helmi- tai maaliskuussa'], ['w:agg', 'pääsiäinen', 'maalis- tai huhtikuussa'], ['!ylioppilaslakki', 'vappu', 'toukokuun 1. päivänä'], ['!aitienpaiva', 'äitienpäivä', 'toukokuussa'], ['su/juhannuskokko', 'juhannus', 'kesäkuussa'], ['su/itsenaisyyspaivan-koti', 'itsenäisyyspäivä', 'joulukuun 6. päivänä'], ['!juletre', 'joulu', 'joulukuun lopussa']];
  P.push({ id: 'G1-766', per: 2, title: 'Vuoden juhlat järjestyksessä', but: 'Tunnistaa vuoden juhlia ja panna ne järjestykseen.',
    ins: ['Mikä juhla se on? Yhdistä viivalla. Piirrä päivä, joka on sinulle tärkeä.', 'Mikä juhla on vuoden alussa? Kirjoita 1–5. Milloin juhla on? Yhdistä.', 'Kouluvuosi alkaa elokuusta. Kirjoita 1–5. Rastita. Kirjoita juhlasta.'],
    how: 'Ripustakaa seinälle kaksitoista kuukautta. Lapset kiinnittävät juhlien kuvat oikean kuukauden kohdalle pyykkipojalla. Kysykää kodeista, mitä muita juhlia luokan perheissä vietetään.',
    know: 'Pääsiäisen ja laskiaisen päivä vaihtelee joka vuosi. Äitienpäivä on toukokuun toinen sunnuntai ja isänpäivä marraskuun toinen sunnuntai. Juhannuspäivä on lauantai 20.–26. kesäkuuta. Id al-fitr siirtyy joka vuosi noin 11 päivää aiemmaksi.',
    safe: 'Jotkut perheet eivät vietä juhlia tai viettävät muita kuin sivun juhlia. Lapsi saa piirtää tavallisenkin päivän.',
    lv: (lv, c) => {
      const viisi = (i) => i.map((k) => V[k]), J = [[0, 1, 2, 4, 6], [1, 2, 3, 4, 5], [0, 2, 3, 5, 6], [0, 1, 3, 4, 5], [1, 2, 4, 5, 6]][(c.no + 4) % 5];
      const S = viisi(J).map(([f, n]) => [f, n.charAt(0).toUpperCase() + n.slice(1), n]), R = [0, 2, 4, 5].concat([1, 3]).map((k) => V[k]).filter((x) => !/toukokuussa|maalis- tai huhti/.test(x[2])).map(([f, n, t]) => [f, n, '', t, n, t]);
      const q = [['Missä kuussa juhannus on?', 'kesäkuussa', ['joulukuussa', 'maaliskuussa']], ['Mikä juhla on syksyllä?', 'isänpäivä', ['äitienpäivä', 'vappu']], ['Minä kuukautena on itsenäisyyspäivä?', 'joulukuussa', ['kesäkuussa', 'tammikuussa']], ['Mikä juhla on joka vuosi samana päivänä?', 'vappu', ['pääsiäinen', 'laskiainen']], ['Milloin äitienpäivä on?', 'toukokuussa', ['lokakuussa', 'tammikuussa']]];
      const jar = (a, b, n) => c.etapes('Vuosi alkaa tammikuusta. Mikä juhla on ensin? Kirjoita 1–5.', S, { cols: n, min: a, max: b });
      if (lv === 1) return [c.relie('Mikä juhla se on? Yhdistä viivalla.', nimi(viisi(J)), 4, { min: 78, max: 100, lw: 200, rw: 280 }), c.dessine('Piirrä päivä, joka on sinulle tärkeä.', '', { min: 170, max: 280 })];
      if (lv === 2) return [jar(60, 64), c.relie('Milloin juhla on? Yhdistä viivalla.', R, 4, { min: 56, max: 70, lw: 260, rw: 280 })];
      return [c.etapes('Kouluvuosi alkaa elokuusta. Mikä juhla on ensin? Kirjoita 1–5.', viisi([5, 6, 0, 1, 2, 3, 4].filter((i) => J.includes(i))).map(([f, n]) => [f, n.charAt(0).toUpperCase() + n.slice(1), n]), { cols: 2, min: 60, max: 74 }), c.q('Lue ja rastita.', q, 2), c.ecris('Kirjoita päivästä, joka on sinulle tärkeä.', 2, 'Minulle tärkeä päivä on')];
    } });

  P.push({ id: 'G1-028', per: 2, title: 'Suomen lippu ja kansalliset tunnukset', but: 'Tunnistaa Suomen lipun ja kansallisia tunnuksia.',
    ins: ['Lippu: S on sininen, V on valkoinen. Yhdistä kuva ja sana.', 'Tee lippu valmiiksi. Onko se Suomen tunnus? Ympyröi. Lue ja rastita.', 'Piirrä lippu. Kirjoita tunnuksen nimi. Lue ja rastita.'],
    how: 'Etsikää Suomen lippu koulusta ja laulujoutsen lintukirjasta. Miettikää, mikä eläin sopisi oman luokan tunnukseksi ja miksi. Äänestäkää.',
    know: 'Siniristilippu on ollut Suomen lippu vuodesta 1918. Karhu, laulujoutsen, kielo, rauduskoivu, ahven, graniitti ja seitsenpistepirkko ovat kansallisia tunnuksia. Useimmat niistä valittiin äänestyksellä. Vaakunassa on leijona.',
    safe: 'Luokassa voi olla lapsia, joilla on monta kotimaata. He saavat piirtää myös toisen lipun.',
    lv: (lv, c) => {
      const T = [['forest creatures/bear', 'karhu', 'Kansalliseläin on'], ['su/laulujoutsen', 'laulujoutsen', 'Kansallislintu on'], ['!kielo', 'kielo', 'Kansalliskukka on'], ['su/bjork', 'rauduskoivu', 'Kansallispuu on'], ['su/abborre', 'ahven', 'Kansalliskala on'], ['!graniitti', 'graniitti', 'Kansalliskivi on']];
      const ei = [['animals/fox', 'kettu'], ['animals/moose', 'hirvi'], ['flowers/sunflower', 'auringonkukka'], ['forest creatures/hedgehog', 'siili']];
      const tapa = lv === 3 ? 'kehys' : (c.no + lv) % 2 ? 'puoli' : '';
      const lippu = (a, b) => c.grand({ kehys: 'Piirrä Suomen lippu kehykseen. Väritä se.', puoli: 'Piirrä lippu valmiiksi. Väritä se.', '': 'Väritä Suomen lippu.' }[tapa], 'lippu', [660, 196], () => (tapa ? D.lippu2(tapa) : D.lippu()), { min: a, max: b, key: 'risti sininen, muu valkoinen', words: [tapa] });
      const q = [['Mikä juhla on 6. joulukuuta?', 'itsenäisyyspäivä', ['juhannus', 'pääsiäinen']], ['Mikä kuvio lipussa on?', 'risti', ['tähti', 'ympyrä']], ['Mikä on Suomen pääkaupunki?', 'Helsinki', ['Turku', 'Tukholma']], ['Milloin lippu nostetaan aamulla salkoon?', 'kello 8', ['kello 6', 'kello 12']], ['Mikä eläin on Suomen vaakunassa?', 'leijona', ['karhu', 'hirvi']], ['Montako kynttilää ikkunalla palaa itsenäisyyspäivän iltana?', 'kaksi', ['yksi', 'neljä']], ['Minä päivänä Suomen lippu nostetaan salkoon?', 'itsenäisyyspäivänä', ['laskiaisena', 'palmusunnuntaina']]];
      if (lv === 1) return [lippu(180, 230), c.relie('Mikä Suomen tunnus se on? Yhdistä viivalla.', nimi(T), 4, { min: 72, max: 92, lw: 200, rw: 280 })];
      if (lv === 2) return [lippu(150, 180), c.vf('Onko se Suomen kansallinen tunnus? Rastita.', T.map((x) => x.slice(0, 2)), ei, 4, { labels: ['kyllä', 'ei'], min: 56, max: 64 }), c.q('Lue ja rastita.', q, 1)];
      return [lippu(130, 160), c.mots('Kirjoita tunnuksen nimi.', T.map(([f, n, t]) => [f, t, n]), 4, { min: 50, max: 58 }), c.q('Lue ja rastita.', [q[2 + (c.no + 4) % 5]], 1)];
    } });

  P.push({ id: 'G1-775', per: 2, title: 'Adventti, Lucia ja joulu', but: 'Kertoa joulukuun tavoista ja siitä, mistä ne tulevat.',
    ins: ['Mikä sana sopii kuvaan? Yhdistä viivalla. Piirrä jotakin joulukuusta.', 'Mikä sana sopii? Yhdistä viivalla. Kristittyjen kertomus vai tapa? Rastita.', 'Kirjoita sana. Kristittyjen kertomus vai tapa? Rastita. Rastita vastaus.'],
    how: 'Sytyttäkää joka adventtiviikolla yksi paristokynttilä ja kertokaa, miksi niin tehdään. Katsokaa karttaa: Mistä kaupungista joulurauha julistetaan?',
    know: 'Adventti tarkoittaa tulemista: kristityt odottavat joulua neljä sunnuntaita. Lucian päivä on 13. joulukuuta. Se on Suomessa ennen kaikkea ruotsinkielisten tapa. Joulurauha julistetaan Turussa 24. joulukuuta kello 12. Joulupukki käy monessa suomalaisessa kodissa aattoiltana.',
    safe: 'Kaikki perheet eivät vietä joulua. Kysykää: Mitä sinä teet talvella mielelläsi? Käyttäkää luokassa paristokynttilöitä.',
    lv: (lv, c) => {
      const O = [['!adventslys', 'adventtikynttilät'], ['su/luciakrona', 'Lucian kruunu'], ['!juletre', 'joulukuusi'], ['christmas/gingerbread', 'piparkakku'], ['o:grot', 'riisipuuro'], ['!lahjapaketti', 'joululahja']];
      const kr = [['su/jul-stall', 'lapsi seimessä'], ['su/jul-herdar', 'paimenet ja enkeli'], ['su/jul-visemannen', 'tietäjät ja tähti']], ta = [['!juletre', 'joulukuusi'], ['christmas/gingerbread', 'piparkakut'], ['o:grot', 'riisipuuro'], ['!lahjapaketti', 'lahjat']];
      const q = [['Montako kynttilää adventtina sytytetään?', 'neljä', ['kaksi', 'kymmenen']], ['Minä päivänä on Lucian päivä?', '13. joulukuuta', ['1. joulukuuta', '24. joulukuuta']], ['Mistä kaupungista joulurauha julistetaan?', 'Turusta', ['Helsingistä', 'Oulusta']], ['Milloin on jouluaatto?', '24. joulukuuta', ['6. joulukuuta', '31. joulukuuta']]];
      const tri = (n, a, b) => c.tri('Kuuluuko se kristittyjen kertomukseen vai onko se tapa? Rastita.', ['kertomus', 'tapa'], [kr, ta], n, { colW: 92, min: a, max: b });
      if (lv === 1) return [c.relie('Mikä sana sopii kuvaan? Yhdistä viivalla.', nimi(O), 4, { min: 78, max: 100, lw: 200, rw: 280 }), c.dessine('Piirrä jotakin, mistä pidät joulukuussa.', '', { min: 170, max: 280 })];
      if (lv === 2) return [c.relie('Mikä sana sopii kuvaan? Yhdistä viivalla.', nimi(O), 4, { min: 58, max: 72, lw: 200, rw: 280 }), tri(4, 58, 70)];
      return [c.mots('Mikä se on? Kirjoita.', O.filter((x) => !/ /.test(x[1])).map(([f, n]) => [f, '', n]), 4, { cols: 2, min: 60, max: 72 }), tri(3, 56, 66), c.q('Lue ja rastita.', q, 2)];
    } });

  const JO = [['su/jul-angel', 'Maria kuulee, että hän saa lapsen.', 'enkeli'], ['su/jul-resan', 'Maria ja Joosef matkustavat Betlehemiin.', 'matka'], ['su/jul-stall', 'Jeesus syntyy ja nukkuu seimessä.', 'seimi'], ['su/jul-herdar', 'Paimenet kuulevat uutisen.', 'paimenet'], ['su/jul-visemannen', 'Tietäjät seuraavat tähteä.', 'tietäjät']];
  P.push({ id: 'G1-776', per: 2, title: 'Joulun kertomus', but: 'Kertoa joulun kertomus uudelleen oikeassa järjestyksessä.',
    ins: ['Mitä kertomuksessa tapahtuu ensin? Kirjoita 1, 2 ja 3. Piirrä.', 'Mitä kertomuksessa tapahtuu ensin? Kirjoita 1–5. Rastita vastaus.', 'Kirjoita 1–6. Kirjoita O (oikein) tai V (väärin). Kirjoita kertomuksesta.'],
    how: 'Kertokaa kertomus rauhallisesti ja näyttäkää samalla kuvia. Pysähtykää: Mitä nyt tapahtuu? Lopuksi lapset kertovat sen parille omin sanoin.',
    know: 'Kristityt kertovat, että Jeesus syntyi Betlehemissä. Siksi he viettävät joulua. Kertomus paimenista on Luukkaan evankeliumissa ja kertomus tietäjistä Matteuksen evankeliumissa. Myös muslimit kertovat Mariasta ja Jeesuksesta.',
    safe: 'Tutustutaan kertomukseen: tällä tunnilla ei rukoilla eikä esitetä seimikuvaelmaa. Opetukseen osallistuvat kaikki. Uskonnollisista tilaisuuksista sovitaan huoltajien kanssa.',
    read: ['Kristityt kertovat: Enkeli tuli Marian luo Nasaretissa ja sanoi, että Maria saa lapsen. Marian ja Joosefin piti matkustaa Betlehemiin. Majatalossa ei ollut heille tilaa. Jeesus syntyi, ja Maria pani hänet nukkumaan seimeen. Paimenet kuulivat uutisen yöllä kedolla ja lähtivät katsomaan lasta. Kaukana tietäjät näkivät tähden. He seurasivat sitä ja toivat lahjoja.'],
    lv: (lv, c) => {
      const q = [['Miksi Jeesus nukkui seimessä?', 'Majatalossa ei ollut tilaa.', ['Ulkona oli liian kuuma.', 'Kaupungissa ei ollut taloja.']], ['Mitä tietäjillä oli mukanaan?', 'lahjoja', ['lampaita', 'kirjoja']], ['Missä kaupungissa Maria asui ensin?', 'Nasaretissa', ['Betlehemissä', 'Roomassa']], ['Missä paimenet olivat, kun he kuulivat uutisen?', 'kedolla', ['veneessä', 'torilla']], ['Miksi kristityt viettävät joulua?', 'He muistavat Jeesuksen syntymää.', ['He toivovat paljon lunta.', 'He juhlivat vuoden vaihtumista.']]];
      const s = ['Tietäjät seurasivat tähteä.', 'Paimenet kuulivat uutisen yöllä.', 'Maria pani lapsen nukkumaan seimeen.', 'Enkeli tuli Nasaretiin.'], u = ['Paimenet olivat torilla.', 'Paimenet jäivät kedolle nukkumaan.', 'Tietäjät asuivat seimen vieressä.', 'Jeesus syntyi Nasaretissa.'];
      const KUUSI = ['Enkeli tulee Marian luo.', 'Maria ja Joosef matkustavat.', 'Majatalossa ei ole tilaa.', 'Jeesus syntyy.', 'Paimenet kuulevat uutisen.', 'Tietäjät tuovat lahjoja.'].map((t, i) => ['', t, ['enkeli', 'matka', 'majatalo', 'Jeesus', 'paimenet', 'tietäjät'][i]]);
      if (lv === 1) return [c.ordre(ORD + ' Kirjoita 1, 2 ja 3.', c.no % 2 ? [JO[1], JO[2], JO[4]] : [JO[0], JO[1], JO[3]], { max: 240 }), c.dessine('Piirrä kohta, jonka muistat parhaiten.', '', { min: 230, max: 360 })];
      if (lv === 2) return [c.etapes(ORD + ' Kirjoita 1–5.', JO, { min: 54, max: 66 }), c.q('Mitä kertomuksessa sanotaan? Rastita.', q, 2)];
      return [c.etapes(ORD + ' Kirjoita 1–6.', KUUSI, { cols: 2, min: 52, max: 66 }), c.vf('Oikein vai väärin kertomuksessa? Rastita.', s, u, 5, { labels: JK, min: 42, max: 50 }), c.ecris('Kirjoita yksi virke kertomuksesta.', 1, '')];
    } });

  P.push({ id: 'G2-910', per: 2, title: 'Kaksi perhettä, kaksi uuttavuotta', but: 'Verrata kahta juhlaa ja löytää, mikä niissä on samaa.',
    ins: ['Kuka tekee niin kertomuksessa? Rastita. Piirrä omasta juhlastasi.', 'Kuka tekee niin kertomuksessa, toinen vai molemmat? Rastita. Piirrä.', 'Lue. Kirjoita O (oikein) tai V (väärin). Kirjoita juhlista.'],
    how: 'Lukekaa kumpikin kertomus yhtä rauhallisesti. Piirtäkää taululle kaksi ympyrää, jotka menevät osittain päällekkäin. Pankaa keskelle se, mikä on molemmilla samaa.',
    know: 'Vuosi vaihtuu eri kalentereissa eri aikaan. Persialaista uuttavuotta, nouruzia, vietetään kevätpäiväntasauksen aikaan 20. tai 21. maaliskuuta. Kiinalainen uusivuosi on tammi- tai helmikuussa. Sivun perheet on keksitty, ja muut juhlivat omalla tavallaan.',
    safe: 'Älkää kysykö lapselta: Onko teillä kaikilla tällaista? Jokainen perhe juhlii omalla tavallaan tai ei ollenkaan.',
    lv: (lv, c) => {
      const p = c.no % 2 === 1, toinen = p ? 'Darja' : 'Mei';
      const T1 = 'Eetun perhe juhlii 31. joulukuuta. He syövät nakkeja ja perunasalaattia. Kello 12 yöllä he katsovat ilotulitusta ja sanovat: ”Hyvää uutta vuotta!” Isovanhemmat ovat kylässä.';
      const T2 = p ? 'Darjan perhe juhlii maaliskuussa, kun kevät alkaa. Pöydällä on peili ja vihreitä versoja. He sanovat: ”Nouruz mobarak!” Se tarkoittaa: hyvää nouruzia. He syövät kalaa ja riisiä. Isovanhemmat ovat kylässä.' : 'Mein perhe juhlii helmikuussa. Kotona on punaisia lyhtyjä. He sanovat: ”Xin nian kuai le!” Se tarkoittaa: hyvää uutta vuotta. He syövät täytettyjä nyyttejä. Lapset saavat punaisen kuoren. Isovanhemmat ovat kylässä.';
      const to = [c.lis('', T1, 'c:nyar', { size: lv === 2 ? 58 : 74 }), c.lis('', T2, p ? '!nouruz' : '!punalyhty', { size: 74 })];
      const E = [['!nakit', 'syö nakkeja ja perunasalaattia'], ['su/neujahr', 'katsoo ilotulitusta'], ['', 'juhlii joulukuussa']], N = p ? [['!nouruz', 'panee pöydälle peilin ja versoja'], ['', 'sanoo ”Nouruz mobarak!”'], ['', 'juhlii, kun kevät alkaa']] : [['!punalyhty', 'ripustaa punaisia lyhtyjä'], ['!nyytit', 'syö täytettyjä nyyttejä'], ['!hongbao', 'saa punaisen kuoren']], B = [['1:grandsparents', 'tapaa isovanhempia'], ['', 'syö hyvää ruokaa'], ['', 'juhlii uutta vuotta']];
      if (lv === 1) return [...to, c.tri('Kuka tekee niin kertomuksessa? Rastita.', ['Eetu', toinen], [E, N], 3, { min: 58, max: 80, colW: 78 }), c.dessine('Millaista ruokaa on sinun juhlassasi? Piirrä.', '', { min: 100, max: 220 })];
      if (lv === 2) return [...to, c.tri('Kuka tekee niin kertomuksessa? Rastita.', ['Eetu', toinen, 'molemmat'], [E, N, B], 4, { min: 62, max: 76, colW: 84 }), c.dessine('Piirrä, mikä on samaa.', '', { min: 59, max: 200 })];
      const o3 = ['Isovanhemmat ovat mukana molemmissa juhlissa.', 'Kumpikin perhe syö juhlaruokaa.', 'Molemmat perheet toivottavat hyvää juhlaa.'].concat(p ? ['Darjan juhla on keväällä.'] : ['Mein kotona on punaisia lyhtyjä.']), v3 = p ? ['Darjan uusi vuosi alkaa joulukuussa.', 'Eetun perhe syö kalaa ja riisiä.', 'Molemmat perheet katsovat ilotulitusta.', 'Darjan isovanhemmat eivät tule juhlaan.'] : ['Mein uusi vuosi alkaa joulukuussa.', 'Eetu saa punaisen kuoren.', 'Molemmat perheet syövät nakkeja.', 'Mein isovanhemmat eivät tule juhlaan.'];
      return [...to, c.vf('Oikein vai väärin? Lue ja rastita.', o3, v3, 4, { min: 42, max: 50 }), c.ecris('Mikä juhlissa on erilaista?', 1, '')];
    } });

  P.push({ id: 'G1-044', slug: 'independence-day-finland', type: 'science-sequence', point: '1:independence-day-finland', strand: 'Civics — National Identity', skillEn: 'Name the day Finland became independent and put pictures of the day in order.', en: ['Independence Day, December 6: Finland Has a Birthday', 'Color the flag. What happens first? Write 1, 2 and 3.', 'What happens first? Write 1 to 4. Read and check the box.', 'Write 1 to 4. Read and check the box. Finish the sentence.'],
    per: 2, title: 'Itsenäisyyspäivä: Suomi täyttää vuosia', but: 'Tietää, mitä itsenäisyyspäivänä juhlitaan ja milloin se on.',
    ins: ['Väritä lippu. Mitä tapahtuu ensin? Kirjoita 1, 2 ja 3. Piirrä.', 'Mitä tapahtuu ensin? Kirjoita 1–4. Lue ja rastita. Piirrä.', 'Lue ja rastita. Laske vuodet ja rastita. Kirjoita virkkeet loppuun.'],
    how: 'Laskekaa taululla, montako vuotta Suomi täyttää tänä vuonna. Sytyttäkää iltapäivällä kaksi paristokynttilää ikkunalle. Kertokaa, että Linnan juhlissa presidentti kättelee vieraat.',
    know: 'Suomi itsenäistyi 6. joulukuuta 1917. Vuonna 2026 Suomi täyttää 109 vuotta, vuonna 2027 110 vuotta. Kaksi kynttilää ikkunalla on vanha tapa. Lippu nostetaan aamulla, ja illalla moni katsoo Linnan juhlia.',
    safe: 'Perheet viettävät päivää eri tavoin tai eivät vietä ollenkaan. Joillekin sota-ajasta puhuminen on raskasta: ensimmäisellä luokalla riittää, että Suomi on oma maa.',
    lv: (lv, c) => {
      const S = [['!koulujuhla', lv === 2 ? 'Koulu juhlii jo ennen juhlapäivää.' : 'Koulussa juhlitaan jo ennen juhlapäivää.', 'koulu'], ['!lippunousee', 'Aamulla lippu nostetaan salkoon.', 'lippu'], ['su/kaksi-kynttilaa', 'Kello 18 sytytetään kynttilät.', 'kynttilät'], ['!linnanjuhlat', 'Myöhään illalla katsotaan Linnan juhlia.', 'televisio']];
      const q = [['Minä päivänä on itsenäisyyspäivä?', '6. joulukuuta', ['24. joulukuuta', '1. toukokuuta']], ['Minä vuonna Suomi itsenäistyi?', 'vuonna 1917', ['vuonna 2017', 'vuonna 1817']], ['Mikä on Suomen kansallislaulu?', 'Maamme', ['Jaakko kulta', 'Piiri pieni pyörii']], ['Kuka kutsuu vieraat Linnan juhliin?', 'presidentti', ['opettaja', 'kuningas']], ['Mitä itsenäisyys tarkoittaa?', 'Suomi päättää itse asioistaan.', ['Suomi on maailman suurin maa.', 'Suomessa ei ole lakeja.']]];
      const y = [2018, 2019, 2020, 2021, 2022][(c.no + 4) % 5], a = y - 1917;
      const vuodet = K.ask('Laske vuodet. Rastita.', [{ q: `Vuonna 2017 Suomi täytti 100 vuotta. Montako vuotta Suomi täytti vuonna ${y}?`, o: [[a, a + 10, 90 + (y - 2017)], [90 + (y - 2017), a, a + 10], [a + 10, 90 + (y - 2017), a]][c.no % 3].map(String), r: [0, 1, 2][c.no % 3] }]);
      if (lv === 1) return [c.grand('Väritä lippu. S on sininen, V on valkoinen.', 'lippu', [660, 196], () => D.lippu(), { min: 170, max: 230, key: 'risti sininen, muu valkoinen' }), c.ordre('Mitä tapahtuu ensin? Kirjoita 1, 2 ja 3.', [S[0], S[1], S[2 + (c.no % 2)]], { max: 230 }), c.dessine('Piirrä jotakin, mikä on sinulle tärkeää Suomessa.', '', { min: 90, max: 200 })];
      if (lv === 2) return [c.ordre('Mitä tapahtuu ensin? Kirjoita 1–4.', S, { cols: 4, min: 172, max: 200 }), c.q('Lue ja rastita.', q, 2), c.dessine('Piirrä ikkuna, jossa on kaksi kynttilää.', '', { min: 100, max: 220 })];
      return [c.q('Lue ja rastita.', q, 2, { stack: true }), vuodet, c.ecris('Kirjoita virkkeet loppuun.', 1, 'Suomi itsenäistyi vuonna'), { ...c.ecris('', 1, 'Itsenäisyyspäivänä meillä'), plain: true }];
    } });

  P.push({ id: 'G1-047', slug: 'laskiainen-hill-and-bun', type: 'reading-comprehension', point: '1:laskiainen-shrovetide', strand: 'Social Studies', skillEn: 'Read about Shrovetide, compare lengths and follow the rules of the sledding hill.', en: ['Laskiainen: To the Hill and Back for a Bun', 'Read. Draw a line. Which sled went farther? Count and check.', 'Read. Draw a line. Count the paper clips. Check the rules.', 'Read. Draw a line. Count the paper clips. Write a rule.'],
    per: 3, title: 'Laskiainen: mäkeen ja pullalle', but: 'Kertoa laskiaisen tavoista ja noudattaa pulkkamäen sääntöjä.',
    ins: ['Lue virkkeet. Yhdistä kuvaan. Kumpi pulkka liukui pidemmälle? Rastita.', 'Lue virkkeet. Yhdistä kuvaan. Laske liittimet. Rastita mäen säännöt.', 'Kirjoita O (oikein) tai V (väärin). Laske liittimet. Rastita. Kirjoita.'],
    how: 'Tehkää sama koe pihalla: jokainen pulkka lähtee samasta kohdasta. Mitatkaa matka askelilla tai narulla. Sopikaa ennen mäkeä säännöt yhdessä.',
    know: 'Laskiaistiistai on noin seitsemän viikkoa ennen pääsiäistä. Päivän ruokia ovat hernekeitto ja laskiaispulla. ”Pitkiä pellavia, hienoja hamppuja!” huudettiin mäessä: mitä pidemmälle pulkka liukui, sitä pidempää pellavaa toivottiin.',
    safe: 'Mäen alla ei saa olla tietä, puita eikä jäätä, jonka kestävyyttä aikuinen ei ole tarkistanut. Alas mennään toista reunaa ja ylös toista.',
    lv: (lv, c) => {
      const S = [['!makikypara', 'Laskiaisena lasketaan mäkeä.'], ['!hernekeitto', 'Lounaaksi on hernekeittoa.'], ['!laskiaispulla', 'Pullassa on kermavaahtoa.']].concat([['!rattikelkka', 'Rattikelkassa on ohjauspyörä.'], ['!liukuri', 'Liukuri on pyöreä.']]);
      const R = S.map(([f, t]) => ['', t, f, '', t, 'kuva: ' + t]);
      const V = [['vihreä', '#4FA35A'], ['punainen', '#D8443A'], ['sininen', '#3F78C0'], ['keltainen', '#E9C23F']], v = V.slice(c.no % 4).concat(V.slice(0, c.no % 4)), n = lv === 1 ? 2 : 3;
      const m = [[7, 9, 5, 10], [6, 4, 8, 9], [10, 7, 8, 5], [5, 8, 10, 6], [9, 6, 4, 11]][(c.no + 4) % 5].slice(0, n), rows = m.map((x, i) => [v[i][0], v[i][1], x]), paras = rows.slice().sort((a, b) => b[2] - a[2]), lyhin = paras[n - 1];
      const kuva = c.grand(lv === 1 ? 'Kumpi pulkka liukui pidemmälle? Laske liittimet.' : 'Pulkat lähtivät samasta kohdasta. Laske liittimet.', 'pulkat', [660, 58 * n + 14], () => D.liuku(rows), { min: n * 46, max: n * 62 + 14, words: rows.map((r) => r[0] + r[2]) });
      const o = (a, k) => { const w = rows.map((x) => x[0]).filter((x) => x !== a).slice(0, 2), r = (c.no + k) % (w.length + 1); w.splice(r, 0, a); return { o: w, r }; };
      const kys = K.ask('Vertaa ja rastita.', lv === 1 ? [{ q: 'Kumpi pulkka liukui pidemmälle?', ...o(paras[0][0], 0) }] : [{ q: 'Mikä pulkka liukui pisimmälle?', ...o(paras[0][0], 0) }].concat(lv === 3 ? [{ q: `Montako liitintä pidemmälle ${paras[0][0]} pulkka liukui kuin ${lyhin[0]}?`, o: [[2, 1, 0], [1, 0, 2], [0, 2, 1]][c.no % 3].map((k) => String(paras[0][2] - lyhin[2] + (k === 0 ? 0 : k === 1 ? 2 : -1))), r: 2 - (c.no % 3) }] : []));
      const ja = [['!ylosreunaa', 'Kävelen ylös mäen reunaa'], ['!makikypara', 'Käytän kypärää']], ei = [['!keskellamakea', 'Seison keskellä mäkeä'], ['!makitie', 'Lasken tielle asti']];
      if (lv === 1) return [c.relie('Lue virke. Yhdistä se kuvaan.', R, 3, { min: 74, max: 92, lw: 330, rw: 180 }), kuva, kys];
      if (lv === 2) return [c.relie('Lue virke. Yhdistä se kuvaan.', R.slice(1), 3, { min: 46, max: 62, lw: 330, rw: 180 }), kuva, kys, c.coche('Mitkä ovat hyviä mäen sääntöjä? Rastita kaksi.', ja, ei, 2, 2, { cols: 4, min: 112, max: 150 })];
      return [c.vf('Oikein vai väärin? Rastita.', [], [], 3, { min: 42, max: 52 }), kuva, kys, c.ecris('Kirjoita yksi pulkkamäen sääntö.', 1, '')];
    } });

  const PA = [['c:palmson', 'Palmusunnuntai: Jeesus ratsastaa Jerusalemiin.', 'palmut'], ['c:maltiden', 'Kiirastorstai: Jeesus syö ystäviensä kanssa.', 'ateria'], ['c:langfredag', 'Pitkäperjantai: Jeesus kuolee ristillä.', 'risti'], ['c:paskdagen', 'Pääsiäispäivä: Hauta on tyhjä.', 'hauta']];
  P.push({ id: 'G1-024', per: 4, title: 'Pääsiäinen: kertomus ja tavat', but: 'Erottaa pääsiäisen kertomuksen ja pääsiäisen tavat.',
    ins: ['Mikä sana sopii kuvaan? Yhdistä viivalla. Väritä pääsiäismuna.', 'Mitä kertomuksessa tapahtuu ensin? Kirjoita 1–4. Kertomus vai tapa? Rastita.', 'Kertomus vai tapa? Rastita. Lue kysymykset ja rastita vastaukset.'],
    how: 'Kylväkää rairuohoa kaksi viikkoa ennen pääsiäistä. Kertokaa kertomus ja puhukaa tavoista eri päivinä, niin ne eivät sekoitu.',
    know: 'Pääsiäinen on kristittyjen tärkein juhla. Kristityt uskovat, että Jeesus nousi kuolleista. Virpominen palmusunnuntaina on tullut ortodokseilta Itä-Suomesta. Länsi-Suomessa lapset kulkevat trulleina, ja Pohjanmaalla sytytetään pääsiäiskokkoja. Mämmi ja pasha ovat pääsiäisen ruokia.',
    safe: 'Kertomuksessa on kuolema. Kertokaa siitä lyhyesti ja rauhallisesti. Tutustutaan: luokassa ei rukoilla. Virpomassa käydään aikuisen luvalla ja tuttujen luona.',
    read: ['Kristityt kertovat: Jeesus ratsasti aasilla Jerusalemiin. Ihmiset iloitsivat ja heiluttivat palmunoksia. Torstaina hän söi viimeisen aterian ystäviensä kanssa. Perjantaina hän kuoli ristillä, ja hänet haudattiin. Sunnuntaina hauta oli tyhjä. Kristityt uskovat, että Jeesus elää. Siksi pääsiäinen on heille ilon juhla.'],
    lv: (lv, c) => {
      const T = [['!virpomisvitsa', 'virpomisvitsa'], ['!mammi', 'mämmi'], ['su/rairuoho', 'rairuoho'], ['w:agg', 'maalattu muna']], kr = [['w:korset', 'risti'], ['w:tomgrav', 'tyhjä hauta'], ['c:palmson', 'Jeesus ja aasi']];
      const tri = (n, a, b) => c.tri('Kuuluuko se kristittyjen kertomukseen vai onko se tapa? Rastita.', ['kertomus', 'tapa'], [kr, T], n, { colW: 92, min: a, max: b });
      const q = [['Milloin lapset virpovat?', 'palmusunnuntaina', ['pitkäperjantaina', 'juhannuksena']], ['Minä päivänä hauta oli kertomuksessa tyhjä?', 'sunnuntaina', ['perjantaina', 'torstaina']], ['Mikä pääsiäisherkku tehdään rahkasta?', 'pasha', ['mämmi', 'pannukakku']], ['Mitä viljaa kasvatetaan ruohoksi pääsiäiseksi?', 'ruista tai ohraa', ['riisiä tai maissia', 'perunaa']], ['Miksi pääsiäinen on kristityille ilon juhla?', 'He uskovat, että Jeesus elää.', ['He saavat paljon suklaata ja karkkia.', 'Silloin koulusta on lomaa.']]];
      const muna = c.art(c.vaih(['Väritä oma pääsiäismuna.', 'Tee pääsiäismunaan raitoja. Väritä.', 'Tee pääsiäismunaan pisteitä. Väritä.', 'Piirrä pääsiäismunaan kukkia. Väritä.', 'Keksi pääsiäismunaan oma kuvio. Väritä.']), (px) => `<div style="display:flex;justify-content:center"><svg viewBox="0 0 300 200" width="${Math.round(px * 1.5)}" height="${px}"><ellipse cx="150" cy="104" rx="70" ry="92" fill="#FFFFFF" stroke="#3A3530" stroke-width="4"/><path d="M${82},${80 + c.no * 3} q17,-18 34,0 t34,0 t34,0 t34,0 M81,${118 + c.no * 2} L219,${118 + c.no * 2} M88,${142 + c.no} L212,${142 + c.no}" fill="none" stroke="#3A3530" stroke-width="3"/></svg></div>`, { min: 170, max: 260, key: 'lapsen omat värit' });
      if (lv === 1) return [c.relie('Mikä sana sopii kuvaan? Yhdistä viivalla.', nimi(T.concat(kr.slice(0, 2))), 5, { min: 66, max: 84, lw: 200, rw: 280 }), muna];
      if (lv === 2) return [c.etapes(ORD + ' Kirjoita 1–4.', PA, { min: 60, max: 66 }), tri(4, 62, 70)];
      return [tri(3, 56, 74), c.q('Lue ja rastita.', q, 3)];
    } });

  const RA = [['c:suhoor', 'Perhe syö ennen aamunkoittoa.', 'aamu'], ['c:fastadag', 'Päivällä aikuiset paastoavat.', 'päivä'], ['c:iftar', 'Auringon laskettua kaikki syövät yhdessä.', 'ilta'], ['c:idfest', 'Kuukausi on ohi. Nyt juhlitaan!', 'juhla']];
  P.push({ id: 'G1-023', per: 4, title: 'Ramadan ja id al-fitr', but: 'Kertoa, mitä muslimit tekevät ramadanin ja id al-fitrin aikana.',
    ins: ['Kuuntele Aminan perheestä. Mitä tapahtuu ensin? Kirjoita 1–4. Piirrä.', 'Mitä tapahtuu ensin? Kirjoita 1–4. Ramadan vai juhla? Rastita.', 'Kirjoita 1–4. Kirjoita O (oikein) tai V (väärin). Lue ja rastita.'],
    how: 'Lukekaa teksti ja tutkikaa kalenteria: Milloin ramadan on tänä vuonna? Verratkaa sitä viime vuoteen. Etsikää kuu taivaalta illalla.',
    know: 'Muslimien kalenteri seuraa kuuta, joten ramadan alkaa joka vuosi noin 11 päivää aiemmin. Lasten, sairaiden ja monien muiden ei tarvitse paastota. Suomessa kesäpäivä on hyvin pitkä, ja siksi paastoajoissa on eroja.',
    safe: 'Muslimiperheet elävät eri tavoin. Älkää kysykö lapselta, paastoaako hän tai hänen perheensä.',
    read: ['Aminan perheessä ollaan muslimeja. Muslimien kalenteri seuraa kuuta. Joka vuosi tulee kuukausi, jonka nimi on ramadan. Silloin monet aikuiset paastoavat: he eivät syö eivätkä juo aamunkoitosta auringonlaskuun. Pienten lasten ei tarvitse paastota. Illalla kaikki syövät yhdessä, ja moni syö ensin taatelin. Kun kuukausi on ohi, juhlitaan id al-fitriä. Amina pukee juhlavaatteet. Perhe käy sukulaisten luona, ja lapset saavat lahjoja ja makeisia. Perhe antaa myös niille, joilla on vähän.'],
    lv: (lv, c) => {
      const ram = ['Aikuiset eivät syö päivällä.', 'Perhe odottaa auringonlaskua.', 'Illalla syödään ensin taateli.'], juh = ['Lapset saavat lahjoja.', 'Amina pukee hienoimmat vaatteensa.', 'Perhe käy sukulaisten luona.', 'Sanotaan: ”Id mubarak!”'];
      const s = ['Perhe käy sukulaisten luona.', 'Ramadan kestää kuukauden.', 'Perhe antaa niille, joilla on vähän.', 'Lapset saavat makeisia.'], u = ['Juhlapäivänä paastotaan.', 'Ramadan kestää yhden päivän.', 'Juhla on ennen ramadania.', 'Kaikkien lasten pitää paastota.'];
      const q = [['Mitä moni syö ensin illalla?', 'taatelin', ['kananmunan', 'porkkanan']], ['Kenen ei tarvitse paastota?', 'pienten lasten', ['Aminan isän', 'kaikkien aikuisten']], ['Mitä muslimien kalenteri seuraa?', 'kuuta', ['säätä', 'lukuvuotta']], ['Mitä juhlassa toivotetaan?', 'Id mubarak!', ['Hyvää joulua!', 'Hyvää juhannusta!']]];
      const et = (a, b, n) => c.etapes('Mitä Aminan perheessä tapahtuu ensin? Kirjoita 1–4.', RA, { cols: n, min: a, max: b });
      if (lv === 1) return [et(76, 92), c.dessine('Piirrä herkkuja juhlapöytään.', '', { min: 200, max: 320 })];
      if (lv === 2) return [et(62, 74), c.tri('Tapahtuuko se ramadanin aikana vai juhlassa? Rastita.', ['ramadan', 'juhla'], [ram.map((t) => ['', t]), juh.map((t) => ['', t])], 4, { colW: 88, min: 46, max: 58 })];
      return [et(64, 76, 2), c.vf('Oikein vai väärin kertomuksessa? Rastita.', s, u, 4, { labels: JK, min: 42, max: 52 }), c.q('Lue ja rastita.', q, 2)];
    } });

  P.push({ id: 'G1-026', per: 4, title: 'Vappu, äitienpäivä, kevätjuhla ja juhannus', but: 'Tunnistaa kevään ja kesän juhlat ja kertoa, mitä silloin tehdään.',
    ins: ['Mihin juhlaan se kuuluu? Yhdistä viivalla. Piirrä kesäpäivä.', 'Mikä juhla on ensin? Kirjoita 1–4. Vappu vai juhannus? Rastita.', 'Vappu vai juhannus? Rastita. Lue kysymykset ja rastita vastaukset.'],
    how: 'Tehkää vapuksi paperiserpentiiniä ja maistakaa vappumunkkia. Pohtikaa yhdessä, miten voi ilahduttaa ihmistä, joka pitää sinusta huolta.',
    know: 'Vappu on toukokuun ensimmäinen päivä. Silloin moni aikuinen käyttää valkoista ylioppilaslakkia. Äitienpäivänä moni antaa valkovuokkoja. Koulun kevätjuhlassa lauletaan usein Suvivirsi, ja joku voi olla mukana laulamatta. Juhannuksena poltetaan kokko, jos metsäpalovaroitusta ei ole.',
    safe: 'Kaikilla lapsilla ei ole äitiä kotona. Kortin voi tehdä sille aikuiselle, joka pitää lapsesta huolta. Valkovuokko on myrkyllinen ja osassa Suomea rauhoitettu: pese kädet.',
    lv: (lv, c) => {
      const J = [['!ylioppilaslakki', 'Vappu', 'vappu'], ['!aitienpaiva', 'Äitienpäivä', 'äitienpäivä'], ['!kevatjuhla', 'Koulun kevätjuhla', 'kevätjuhla'], ['su/juhannuskokko', 'Juhannus', 'juhannus']];
      const R = [['su/vappumunkki', 'munkki ja serpentiini', 'vappu'], ['!valkovuokko', 'valkovuokot', 'äitienpäivä'], ['!kevatjuhla', 'koulun viimeinen päivä', 'kevätjuhla'], ['su/juhannuskokko', 'kokko järven rannalla', 'juhannus']].map(([f, t, n]) => [f, t, '', n, t, n]);
      const va = [['!ylioppilaslakki', 'ylioppilaslakki'], ['su/sima', 'sima'], ['su/vappumunkki', 'munkki']], ju = [['su/juhannuskokko', 'kokko'], ['su/bjork', 'koivu oven vieressä'], ['weather/sun', 'vuoden valoisin yö']];
      const q = [['Mikä päivä on vappu?', '1. toukokuuta', ['6. joulukuuta', '1. tammikuuta']], ['Milloin on juhannus?', 'kesäkuussa', ['helmikuussa', 'lokakuussa']], ['Milloin kokkoa ei saa polttaa?', 'kun on metsäpalovaroitus', ['kun ilta on valoisa', 'kun järvi on lähellä']], ['Kenelle voit tehdä kortin äitienpäivänä?', 'aikuiselle, joka pitää minusta huolta', ['vain opettajalle', 'ei kenellekään']]];
      const tri = (n, a, b) => c.tri('Kuuluuko se vappuun vai juhannukseen? Rastita.', ['vappu', 'juhannus'], [va, ju], n, { colW: 92, min: a, max: b });
      if (lv === 1) return [c.relie('Mihin juhlaan se kuuluu? Yhdistä viivalla.', R, 4, { min: 78, max: 100, lw: 320, rw: 190 }), c.dessine('Mitä haluaisit tehdä kesällä? Piirrä.', '', { min: 170, max: 280 })];
      if (lv === 2) return [c.ordre('Mikä juhla on ensin? Kirjoita 1–4.', J, { cols: 4, min: 150, max: 190 }), tri(4, 66, 84)];
      const va3 = ['serpentiini', 'tippaleipä', 'ilmapallot', 'opiskelijan valkoinen lakki'], ju3 = ['kukkaseppele', 'saunavihta', 'koivunoksat oven vieressä', 'keskikesän valoisa yö'];
      return [c.tri('Kuuluuko se vappuun vai juhannukseen? Rastita.', ['vappu', 'juhannus'], [va3.map((t) => ['', t]), ju3.map((t) => ['', t])], 4, { colW: 92, min: 44, max: 62 }), c.q('Lue ja rastita.', q, 2)];
    } });
  return P;
};
