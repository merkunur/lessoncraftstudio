/**
 * _fi-world-1-k.js: 1. luokka, katsomusaineet: ihmettely, oikea ja väärä, monta kertomusta, kuka minä olen, kirkko paikkana and
 * two stories. The class gets to know stories and places; it does not practise a religion, and no child is asked what it believes.
 */
'use strict';
const D = require('./_fi-world-1-art.js');
const TASO3 = require('./_fi-world-1-taso3.js');
module.exports = (K) => {
  const P = [], JK = ['oikein', 'väärin'], ORD = 'Missä järjestyksessä se tapahtuu kertomuksessa?';

  P.push({ id: 'G1-978', per: 3, title: 'Keskustelupiiri: mikä on ystävä?', but: 'Ajatella itse, kuunnella muita ja kertoa, millainen ystävä on.',
    ins: ['Oletko samaa mieltä? Ympyröi yksi naama. Keskustelkaa. Piirrä.', 'Ympyröi mielipiteesi ennen keskustelua ja sen jälkeen. Rastita. Piirrä.', 'Ympyröi ennen keskustelua ja sen jälkeen. Kirjoita syy. Piirrä.'],
    how: 'Istukaa piirissä. Lue yksi ajatus kerrallaan, ja jokainen valitsee ensin naaman. Puhuja pitää kädessään palloa. Kysykää: Miksi ajattelet niin? Voiko sen nähdä toisin? Valitkaa lopuksi uudelleen.',
    know: 'Tässä keskustelussa ei ole yhtä oikeaa vastausta. On hienoa, jos joku muuttaa mieltään, koska on miettinyt. Siksi tehtävällä ei ole vastauksia.',
    safe: 'Älkää käyttäkö luokan lasten nimiä. Jollakulla ei ehkä juuri nyt ole ystävää. Puhukaa niin, että ystäviä voi aina löytää lisää.',
    lv: (lv, c) => {
      const T = ['Ystävä on aina samaa mieltä kanssani.', 'Ystävän kanssa voi riidellä.', 'Ystävä voi olla paljon vanhempi kuin minä.', 'Eläin voi olla ystävä.', 'Hyvä ystävä kertoo aina totuuden.', 'Minulla voi olla monta ystävää.', 'Ystävän kanssa voi olla myös hiljaa.'];
      const L = c.prends(T, lv === 1 ? 2 : 3), F = [['w:hallermedW', 'samaa mieltä'], ['w:vetinteW', 'en tiedä'], ['w:hallerinteW', 'eri mieltä']];
      const ark = c.ark(lv === 1 ? 'Mitä mieltä olet? Ympyröi yksi naama.' : 'Mitä mieltä olet? Ympyröi ennen keskustelua ja sen jälkeen.', L, lv === 1 ? F : F.concat(F), { faces: true, group: lv === 1 ? null : ['ennen', 'jälkeen'], colW: lv === 1 ? 92 : 66, min: 66, max: 96, key: 'Tässä ei ole yhtä oikeaa vastausta.' });
      if (lv === 1) return [ark, c.dessine('Mitä hyvä ystävä tekee? Piirrä.', '', { min: 240, max: 380 })];
      if (lv === 2) return [ark, c.liste('Mitä keskustelussa tapahtui? Voit rastittaa monta.', ['Kuuntelin toista.', 'Kerroin, mitä ajattelen.', 'Muutin mieltäni.', 'Ajattelen samoin kuin ennen.'], { cols: 2, min: 50, max: 64 }), c.dessine('Mitä hyvä ystävä tekee? Piirrä.', '', { min: 90, max: 190 })];
      return [ark, c.ecris('Valitse yksi ajatus. Mitä mieltä olet ja miksi?', 3, 'Ajattelen niin, koska'), c.dessine('Piirrä, mitä ajattelet.', '', { min: 92, max: 170 })];
    } });

  const VAL = [['!kolikko', 'Löydät naulakolta kahden euron kolikon.', ['Vien sen opettajalle.', 'Kysyn, kuka on hukannut rahaa.'], ['Panen sen taskuun enkä sano mitään.', 'Heitän sen ojaan.']], ['k:ensam', 'Yksi lapsi ei pääse mukaan leikkiin.', ['Sanon: ”Tule meidän kanssamme!”', 'Pyydän aikuista auttamaan.'], ['Sanon, että leikki on täynnä.', 'Nauran muiden mukana.']], ['!knustvase', 'Rikoit maljakon. Kukaan ei nähnyt sitä.', ['Kerron, että minä rikoin sen.', 'Haen aikuisen ja kerron hänelle.'], ['Sanon, että koira teki sen.', 'Piilotan palaset ja olen hiljaa.']], ['!viimeinenpulla', 'Kaksi lasta haluaa viimeisen pullan.', ['Puolitamme pullan.', 'Heitämme noppaa pullasta.'], ['Nappaan sen ja juoksen pois.', 'Vahvempi saa sen.']]];
  P.push({ id: 'G1-979', per: 3, title: 'Mikä on oikein? Mietin loppuratkaisun', but: 'Miettiä, mikä on oikein, ja keksiä loppu, joka on hyvä muillekin.',
    ins: ['Kuuntele kertomus. Mitä voit tehdä? Rastita. Piirrä loppu.', 'Kuuntele kertomukset. Mitä voit tehdä? Rastita. Valitse kertomus ja piirrä.', 'Lue kertomukset. Mitä voit tehdä? Rastita. Kirjoita vastaus.'],
    how: 'Lue kertomus ja anna lasten esittää loppu. Kokeilkaa montaa eri loppua. Kysykää: Miltä se tuntuu toisesta? Haluaisitko, että sinulle tehtäisiin niin?',
    know: 'Monessa uskonnossa ja katsomuksessa on sama ajatus: tee toisille niin kuin haluat, että sinulle tehdään. Hyviä ratkaisuja on usein monta. Rastiin sopii vain yksi vastaus, mutta keskustelussa kaikki hyvät ideat kelpaavat.',
    lv: (lv, c) => {
      const k = lv === 1 ? 2 : 3, L = c.prends(VAL, k), at = c.to(k);
      const q = K.ask('Mitä voit tehdä? Rastita.', L.map(([f, t, g, d], i) => { const n = lv === 3 ? 2 : 1, o = d.slice(0, n), r = n === 1 ? at[i] : (c.no + i) % 3; o.splice(r, 0, c.un(g.concat(g, g).slice(0, 5))); return { q: t, f: c.fig(f), o, r }; }), { stack: true, min: 88, max: 140 });
      if (lv === 1) return [q, c.dessine('Miten kertomus päättyy? Piirrä.', '', { min: 200, max: 330 })];
      if (lv === 2) return [q, c.dessine('Valitse yksi kertomus. Piirrä sen loppu.', '', { min: 130, max: 260 })];
      return [c.q('Mitä voit tehdä? Rastita.', TASO3['G1-979'].q, 3, { stack: true }), c.ecris('Valitse yksi kertomus. Miksi on oikein tehdä niin?', 2, 'Se on oikein, koska')];
    } });

  P.push({ id: 'G1-021', per: 3, title: 'Kuka saa tanssia, kuka pelata?', but: 'Tietää, että leikit, värit ja harrastukset kuuluvat kaikille.',
    ins: ['Mitä kuvassa tapahtuu? Yhdistä viivalla. Piirrä, mitä haluat oppia.', 'Mitä kuvassa tapahtuu? Yhdistä viivalla. Kirjoita O (oikein) tai V (väärin).', 'Kirjoita O (oikein) tai V (väärin). Rastita. Kirjoita, mitä haluat oppia.'],
    how: 'Pyytäkää lapsia nousemaan seisomaan, jos he pitävät jalkapallosta, tanssista, askartelusta tai leipomisesta. Katsokaa ympärillenne: Kuka seisoo?',
    know: 'Lapset kuulevat usein, että jokin väri tai harrastus kuuluu vain tytöille tai vain pojille. Se ei pidä paikkaansa. Suomessa tasa-arvolaki kuuluu myös kouluun: kaikilla on samat mahdollisuudet.',
    safe: 'Älkää jakako luokkaa tyttöihin ja poikiin tehtävää varten. Kenenkään ei tarvitse selittää, mistä pitää.',
    lv: (lv, c) => {
      const O = [['!jaakiekko', 'Ella pelaa jääkiekkoa.'], ['!tanssi', 'Otto tanssii.'], ['!ompelu', 'Aaro ompelee tyynyä.'], ['!polttopuut', 'Äiti kantaa polttopuita.'], ['!pinkkireppu', `${['Eino', 'Samir', 'Leo', 'Onni', 'Aatu'][(c.no - 1) % 5]} pitää vaaleanpunaisesta repusta.`]].map(([f, t]) => [f, '', '', t, t, t]);
      const s = ['Kaikki saavat itkeä, kun sattuu.', 'Poika saa tanssia balettia.', 'Jääkiekko sopii tytöille ja pojille.', 'Isä voi ommella verhot.', 'Äiti voi korjata auton.'], u = ['Vaaleanpunainen on tyttöjen väri.', 'Majan rakentaminen on poikien työtä.', 'Ruoanlaitto on äidin työtä.', 'Autoleikit ovat vain pojille.', 'Tyttö saa itkeä, mutta poika ei saa.'];
      const q = [['Joku sanoo Otolle: ”Tanssi on vain tytöille.” Mitä voit vastata?', 'Kaikki saavat tanssia.', ['Lopeta sitten koko tanssiminen.', 'Tanssi salaa kotona.']], ['Ella haluaa mukaan jääkiekkoon. Mitä sanot?', 'Tule mukaan pelaamaan!', ['Tämä on vain poikien peli.', 'Saat vain katsoa.']], ['Kuka saa valita vaaleanpunaisen repun?', 'jokainen, joka pitää siitä', ['vain pikkulapset', 'vain tytöt']], ['Kuka voi olla isona pelastaja?', 'jokainen, joka opiskelee', ['vain pitkä mies', 'vain pelastajan oma lapsi']]];
      const relie = (n, a, b) => c.relie('Mitä kuvassa tapahtuu? Yhdistä viivalla.', O, n, { min: a, max: b, lw: 190, rw: 360 });
      if (lv === 1) return [relie(4, 78, 102), c.dessine('Mitä sinä haluat oppia? Piirrä.', '', { min: 170, max: 280 })];
      if (lv === 2) return [relie(4, 62, 78), c.vf('Oikein vai väärin? Rastita.', s, u, 4, { labels: JK, min: 42, max: 54 })];
      return [c.vf('Oikein vai väärin? Rastita.', s, u, 4, { labels: JK, min: 42, max: 52 }), c.q('Lue ja rastita.', q, 1, { stack: true }), c.ecris('Mitä sinä haluat oppia? Miksi?', 2, 'Haluan oppia')];
    } });

  P.push({ id: 'G1-980', per: 3, title: 'Miten maailma syntyi? Monta kertomusta', but: 'Kuunnella eri kertomuksia maailman synnystä ja ihmetellä itse.',
    ins: ['Kuuntele kolme kertomusta. Mikä kuva sopii? Yhdistä viivalla. Piirrä.', 'Kuuntele neljä kertomusta. Mikä kuva sopii? Yhdistä viivalla. Piirrä.', 'Kuuntele kertomukset. Kuka kertoo näin? Yhdistä. Piirrä ja kirjoita.'],
    how: 'Lukekaa jokainen kertomus yhtä rauhallisesti. Uskonnollisia kertomuksia ei panna paremmuusjärjestykseen. Tutkijoiden kuvaus on toisenlainen: se perustuu havaintoihin ja mittauksiin. Kertomukset kertovat, mitä ihmiset uskovat tai ovat uskoneet.',
    know: 'Ihmiset ovat aina kysyneet tätä. Kalevalassa on vanha suomalainen kertomus sotkan munasta, ja uskonnoilla on omat kertomuksensa. Tutkijat ovat laskeneet, että maailmankaikkeus on lähes 14 miljardia vuotta vanha. Myös muslimit uskovat, että Jumala loi maailman. Monen uskovan mielestä kertomus ja tutkimus sopivat yhteen.',
    safe: 'Lapsen ei tarvitse kertoa, mihin hän uskoo. ”En tiedä” ja ”ihmettelen vielä” ovat hyviä vastauksia.',
    read: ['Kalevalassa kerrotaan: Lintu, sotka, teki pesän meren keskelle. Munat putosivat ja särkyivät. Munan paloista tulivat maa ja taivas, ja keltuaisesta tuli aurinko.', 'Kristityt ja juutalaiset kertovat: Jumala loi maailman. Hän loi valon, meren, maan, eläimet ja ihmiset.', 'Monet hindut kertovat: Kaunis lootuksenkukka nousi vedestä. Kukasta tuli Brahma, ja hän loi maailman.', 'Tutkijat kertovat: Kauan sitten kaikki oli hyvin pientä ja kuumaa. Sitten se alkoi laajeta nopeasti. Siitä käytetään nimeä alkuräjähdys.'],
    lv: (lv, c) => {
      // two sets of sentences in turn; level 3 has the other set than level 2 of the same copy
      const TX4 = (c.no + (lv === 3 ? 1 : 0)) % 2 ? ['Maailma syntyi linnun munasta.', 'Jumala loi meren ja maan.', 'Lootuksenkukasta tuli Brahma, joka loi maailman.', 'Kaikki alkoi alkuräjähdyksestä.'] : ['Keltuaisesta tuli aurinko.', 'Jumala loi valon, eläimet ja ihmiset.', 'Kaunis kukka nousi vedestä, ja siitä tuli Brahma.', 'Kaikki oli ensin hyvin pientä ja kuumaa.'];
      const R = [['!sotkanmuna', TX4[0], 'Kalevala'], ['su/bibel-skapelsen-2', TX4[1], 'kristityt ja juutalaiset'], ['!lotus', TX4[2], 'monet hindut'], ['!smell', TX4[3], 'tutkijat']].map(([f, t, k]) => ['', `${k.charAt(0).toUpperCase() + k.slice(1)}: ”${t}”`, f, '', k, 'kuva: ' + k]);
      const m = (n, a, b) => c.relie('Mikä kuva sopii kertomukseen? Yhdistä viivalla.', n < 4 ? [R[0], R[3], R[1 + (c.no % 2)]] : R, n, { lw: 410, rw: 180, min: a, max: b, figMax: 84, fri: true });
      if (lv === 1) return [m(3, 92, 112), c.dessine('Mitä ihmettelet maailmassa? Piirrä.', '', { min: 200, max: 340 })];
      if (lv === 2) return [m(4, 84, 100), c.dessine('Miten sinä kertoisit maailman synnystä? Piirrä.', '', { min: 160, max: 280 })];
      const R3 = R.map((x, i) => ['', `”${TX4[i]}”`, '', x[4].charAt(0).toUpperCase() + x[4].slice(1), ['linnun muna', 'meri ja maa', 'lootuksenkukka', 'alkuräjähdys'][i], x[4]]);
      return [c.relie('Kuka kertoo näin? Yhdistä viivalla.', R3, 4, { lw: 390, rw: 220, min: 62, max: 80, fri: true }), c.dessine('Miten sinä kertoisit maailman synnystä? Piirrä.', '', { min: 100, max: 180 }), c.ecris('Kirjoita kysymys, jota ihmettelet.', 1, '')];
    } });

  P.push({ id: 'G1-045', slug: 'who-am-i-worldview-page', type: 'feelings', point: '1:who-am-i', strand: 'Social-Emotional Learning', skillEn: 'Say who I am and find one thing the same and one different in a partner.', en: ['Who Am I?', 'Draw four pictures of yourself. Show them to a partner.', 'Write about yourself. What is the same for your partner? Draw.', 'Write about yourself. Compare with a partner. Finish the sentence.'],
    per: 3, title: 'Kuka minä olen?', but: 'Kertoa itsestään ja löytää parin kanssa jotakin samaa ja jotakin erilaista.',
    ins: ['Piirrä neljä kuvaa itsestäsi. Näytä ne parille. Kirjoita nimesi.', 'Kirjoita tai piirrä itsestäsi. Mikä on samaa parin kanssa? Piirrä.', 'Kirjoita itsestäsi. Vertaa parin kanssa. Piirrä. Kirjoita virke loppuun.'],
    how: 'Täyttäkää sivu rauhassa, myös osa kerrallaan. Sitten parit kysyvät toisiltaan. Lopuksi jokainen sanoo ääneen: ”Minunlaistani ei ole toista.” Kirjoita vaikea sana lapsen puolesta.',
    know: 'Kun lapsi tuntee itsensä, hänen on helpompi ymmärtää muita. Tästä alkaa myös uskonnon ja elämänkatsomustiedon opetus: Mikä on minulle tärkeää? Kaikki vastaukset kelpaavat.',
    safe: 'Sivulla ei kysytä perheestä, uskonnosta eikä ulkonäöstä. Lapsi päättää itse, mitä hän näyttää parille.',
    lv: (lv, c) => {
      const kentat = (h, L, a, b, cols = 2) => c.art(h, (px) => { const n = Math.ceil(L.length / cols), r = px / n - 6; return `<div style="display:flex;flex-wrap:wrap;gap:6px 13px">${L.map((l) => `<div class="l2-card" data-dk-box style="width:${cols === 2 ? 331 : 675}px;height:${Math.floor(r)}px;box-sizing:border-box;padding:6px 14px 10px;display:flex;flex-direction:column;justify-content:space-between"><span class="s1-word" style="font-size:19px;text-align:left">${l}</span><div style="border-bottom:2px solid #8A8274;height:1px;margin:0 2px"></div></div>`).join('')}</div>`; }, { min: a, max: b, key: 'lapsen omat vastaukset' });
      const T = [['Pidän', 'Osaan', 'Opettelen', 'Minulle on tärkeää'], ['Osaan', 'Pidän', 'Minulle on tärkeää', 'Opettelen'], ['Opettelen', 'Osaan', 'Pidän', 'Minulle on tärkeää'], ['Pidän', 'Opettelen', 'Osaan', 'Minulle on tärkeää'], ['Osaan', 'Opettelen', 'Minulle on tärkeää', 'Pidän']][(c.no + 4) % 5];
      const PI = { Pidän: 'mistä pidän', Osaan: 'mitä osaan', Opettelen: 'mitä opettelen', 'Minulle on tärkeää': 'mikä on tärkeää' };
      const loppu = ['asuisin toisessa maassa', 'hiukseni olisivat eri väriset', 'osaisin lentää', 'nimeni olisi toinen', 'olisin sata vuotta vanha'][(c.no + 4) % 5];
      const pari = c.dessine('Vertaa parin kanssa. Piirrä.', ['samaa meillä', 'erilaista meillä'], { min: lv === 2 ? 130 : 96, max: 230 });
      if (lv === 1) return [c.dessine('Piirrä asioita, jotka kertovat sinusta.', [PI[T[0]], PI[T[1]]], { min: 170, max: 250 }), { ...c.dessine('', [PI[T[2]], PI[T[3]]], { min: 170, max: 250 }), plain: true }, c.ecris('Kirjoita nimesi.', 1, 'Olen')];
      if (lv === 2) return [kentat('Kirjoita tai piirrä itsestäsi.', ['Nimeni on', 'Kielet, joita puhun', ...T], 280, 330), pari];
      return [kentat('Kirjoita itsestäsi.', ['Nimeni on', 'Kielet, joita puhun', ...T], 250, 300), pari, c.ecris('Kirjoita virke loppuun.', 1, 'Olisin silti minä, vaikka')];
    } });

  P.push({ id: 'G1-046', slug: 'church-bell-tower-and-churchyard', type: 'science-match', point: '1:church-in-our-place', strand: 'Social Studies', skillEn: 'Name the parts of a church and say what they are used for.', en: ['Church, Bell Tower and Churchyard', 'Find the thing in the picture. Write the letter. Draw a line.', 'Find six things. Write the letter. What is it for? Draw a line.', 'Find the things. Write the letter. What is it for? Write a question.'],
    per: 3, title: 'Tutustun kirkkoon ja hautausmaahan', but: 'Nimetä kirkon esineitä ja paikkoja ja kertoa, mihin niitä käytetään.',
    ins: ['Etsi paikka kuvasta. Kirjoita kirjain. Yhdistä kuva ja sana.', 'Etsi kuusi asiaa. Kirjoita kirjain. Mitä siitä tiedetään? Yhdistä viivalla.', 'Etsi asiat. Kirjoita kirjain, sitten O (oikein) tai V (väärin). Kirjoita.'],
    how: 'Sopikaa vierailu lähimpään kirkkoon ja merkitkää se oman paikkakunnan karttaan. Vierailulla katsotaan, kysytään ja kuunnellaan. Hautausmaalla kuljetaan rauhallisesti.',
    know: 'Sivulla on luterilainen kirkko. Tsasouna on ortodoksien pieni rukoushuone. Tapuli on kellotorni, joka on usein kirkon vieressä. Muslimit kokoontuvat moskeijassa ja juutalaiset synagogassa.',
    safe: 'Vierailulla tutustutaan paikkaan: ei rukoilla eikä lauleta virsiä. Kertokaa vierailusta huoltajille etukäteen. Hautausmaa voi tuoda mieleen surun.',
    lv: (lv, c) => {
      const ulko = ['kirkko', 'tapuli', 'hautausmaa', 'risti', 'ovi', 'ikkuna'], sisa = ['alttari', 'saarnatuoli', 'kastemalja', 'urut', 'risti', 'penkit', 'numerotaulu'];
      const N = lv === 1 ? c.prends(ulko.slice(0, 2).concat(ulko.slice(2)), 4) : c.prends(sisa, lv === 2 ? 6 : 4), kir = c.melange('abcdefg'.slice(0, N.length).split('')), L = Object.fromEntries(N.map((k, i) => [k, kir[i]]));
      const kuva = { ...c.grand(lv === 1 ? 'Katso kirkkoa ulkoa.' : 'Katso kirkkoa sisältä.', lv === 1 ? 'kirkko ulkoa' : 'kirkko sisältä', [660, 250], () => (lv === 1 ? D.kirkko(L) : D.kirkkosali(L)), { min: lv === 3 ? 166 : 215, max: 256, words: kir }), plain: true };
      const etsi = c.lettres('Etsi kuvasta. Kirjoita kirjain.', N.map((k) => [k, L[k]]), { cols: lv === 2 ? 3 : 2, min: 42, max: 54 });
      const nim = [['su/kyrkklocka', 'kello'], ['su/gravsten', 'hautakivi'], ['!tsasouna', 'tsasouna'], ['!urut', 'urut'], ['su/altare', 'alttari']].map(([f, n]) => [f, '', '', n, n, n]);
      const use = [['!urut', 'urut', 'iso soitin, joka säestää laulua'], ['su/dopfunt', 'kastemalja', 'astia, josta valellaan vettä vauvan päähän'], ['su/predikstol', 'saarnatuoli', 'paikka, josta pappi puhuu'], ['su/kyrkklocka', 'kello', 'esine, joka soi tapulissa'], ['su/gravsten', 'hautakivi', 'muistomerkki, jossa on nimi ja vuosia'], ['!tsasouna', 'tsasouna', 'ortodoksien pieni rukoushuone']].map(([f, n, t]) => [f, n, '', t, n, t]);
      if (lv === 1) return [kuva, etsi, c.relie('Mikä se on? Yhdistä viivalla.', nim, 3, { min: 58, max: 74, lw: 200, rw: 260 })];
      if (lv === 2) return [kuva, etsi, c.relie('Mitä siitä tiedetään? Yhdistä viivalla.', use, 3, { min: 52, max: 62, lw: 230, rw: 330 })];
      return [kuva, etsi, c.vf('Oikein vai väärin? Rastita.', [], [], 4, { labels: JK, min: 42, max: 52 }), c.ecris('Mitä haluaisit kysyä vierailulla?', 1, '')];
    } });

  const story = (o) => P.push({ per: 4, safe: 'Kertomukseen tutustutaan kuin mihin tahansa vanhaan kertomukseen. Luokassa ei rukoilla. Lapsi saa kertoa omasta uskonnostaan, jos hän itse haluaa.', ...o });
  const KAM = [['!kamel1', 'Kameli itkee puutarhassa.', 'itkee'], ['!kamelrolig', 'Kameli rauhoittuu.', 'rauhoittuu'], ['!kamel2', 'Omistaja kuuntelee, mitä hänelle sanotaan.', 'omistaja']], KAM2 = [['!kamel1', 'Kameli näkee Muhammadin ja itkee.', 'näkee'], ['!kamelrolig', 'Kameli lakkaa itkemästä.', 'lakkaa'], ['!kamel2', 'Nuori mies tulee esiin.', 'mies']];
  const KAM4 = [['Muhammad tulee puutarhaan.', 'Hän silittää kamelia.', 'Hän kysyy, kenen kameli on.', 'Omistaja saa neuvon.'], ['Kameli alkaa itkeä.', 'Kameli rauhoittuu.', 'Omistaja tulee esiin.', 'Muhammad puhuu eläimen hoidosta.']].map((L, k) => L.map((t, i) => ['', t, [['tulee', 'silittää', 'kysyy', 'neuvo'], ['itkee', 'rauhoittuu', 'omistaja', 'puhuu']][k][i]]));
  story({ id: 'G1-983', title: 'Muhammad ja itkevä kameli', but: 'Kertoa uudelleen muslimien kertomus eläimen hyvästä hoidosta.',
    ins: ['Kuuntele kertomus. Mitä tapahtuu ensin? Kirjoita 1, 2 ja 3. Piirrä.', 'Kirjoita 1, 2 ja 3. Kirjoita O (oikein) tai V (väärin). Rastita.', 'Kuuntele. Kirjoita 1–4. Kirjoita O (oikein) tai V (väärin). Piirrä.'],
    how: 'Lukekaa kertomus rauhallisesti ja pysähtykää, kun kameli itkee: Miksi se on surullinen? Puhukaa siitä, mistä näkee, että eläimellä on paha olla.',
    know: 'Monet muslimit eivät piirrä profeetta Muhammadia, koska he kunnioittavat häntä. Siksi häntä ei ole kuvissa, eikä luokkakaan piirrä häntä. Kuvan mies on kamelin omistaja. Kertomus on hadith eli kertomus siitä, mitä Muhammad sanoi ja teki.',
    read: ['Muslimit kertovat: Eräänä päivänä profeetta Muhammad tuli puutarhaan. Siellä seisoi kameli. Kun kameli näki hänet, se alkoi itkeä. Muhammad meni kamelin luo ja silitti sitä, kunnes se rauhoittui. ”Kenen kameli tämä on?” hän kysyi. Nuori mies tuli esiin. Muhammad sanoi: ”Sinun pitää hoitaa hyvin eläintä, joka on sinun vastuullasi. Se on nälkäinen, ja se on väsynyt liian raskaasta työstä.”'],
    lv: (lv, c) => {
      const s = ['Kamelilla on nälkä.', 'Kameli on tehnyt liikaa työtä.', 'Kameli seisoo puutarhassa.', 'Omistaja on nuori mies.'], u = ['Kameli on syönyt liikaa.', 'Muhammad kävelee kamelin ohi.', 'Kameli itkee, koska sataa.', 'Kameli juoksee karkuun.'];
      const q = [['Miten Muhammad rauhoittaa kamelin?', 'Hän silittää sitä.', ['Hän laulaa sille.', 'Hän sitoo sen puuhun.']], ['Mitä Muhammad haluaa tietää?', 'kenen kameli se on', ['mikä kamelin nimi on', 'kuinka vanha kameli on']], ['Mitä omistajan pitää tehdä?', 'hoitaa eläintä hyvin', ['myydä eläin torilla', 'antaa eläimelle lisää työtä']]];
      const o = (b) => c.ordre(ORD + ' Kirjoita 1, 2 ja 3.', (c.no + lv) % 2 ? KAM2 : KAM, { max: b }), kuka = K.rule('Kuvan mies on kamelin omistaja.');
      if (lv === 1) return [o(230), kuka, c.dessine('Piirrä kameli, jolla on hyvä olla.', '', { min: 230, max: 340 })];
      if (lv === 2) return [o(210), kuka, c.vf('Oikein vai väärin kertomuksessa? Rastita.', s, u, 3, { labels: JK, min: 42, max: 54 }), c.q('Mitä kertomuksessa sanotaan? Rastita.', q, 1, { stack: true })];
      return [c.etapes(ORD + ' Kirjoita 1–4.', KAM4[c.no % 2], { min: 44, max: 62 }), c.vf('Oikein vai väärin kertomuksessa? Rastita.', s, u, 3, { labels: JK, min: 42, max: 52 }), c.dessine('Piirrä kameli ja se, mitä kameli tarvitsee.', '', { min: 90, max: 170 }), c.ecris('Miten sinä voit hoitaa eläintä hyvin?', 1, 'Voin')];
    } });

  const SVA = [['!svane1', 'Nuoli osuu joutseneen.', 'nuoli'], ['!svane2', 'Siddhartha löytää joutsenen ja hoitaa sitä.', 'hoitaa'], ['!svane3', 'Pojat kysyvät neuvoa viisaalta mieheltä.', 'neuvo'], ['!svane4', 'Joutsen on terve ja lentää pois.', 'lentää']];
  story({ id: 'G1-984', title: 'Siddhartha ja joutsen', but: 'Kertoa uudelleen buddhalaisten kertomus ja sanoa oma mielipide.',
    ins: ['Kuuntele kertomus. Mitä tapahtuu ensin? Kirjoita 1, 2 ja 3. Piirrä.', 'Kuuntele kertomus. Mitä tapahtuu ensin? Kirjoita 1–4. Rastita.', 'Kuuntele. Kirjoita 1–4. Kirjoita O (oikein) tai V (väärin). Vastaa.'],
    how: 'Lukekaa kertomus ja pysähtykää, kun pojat riitelevät: Kumpi saa joutsenen? Lapset menevät ikkunan tai oven luo ja kertovat, miksi valitsivat niin. Lukekaa sitten loppu.',
    know: 'Siddhartha oli prinssi, jota myöhemmin alettiin kutsua Buddhaksi. Buddhalaiset kertovat tämän, koska buddhalaisuus opettaa, ettei elävää olentoa saa vahingoittaa. Kertomuksesta on monta eri versiota.',
    read: ['Buddhalaiset kertovat: Prinssi Siddhartha käveli puutarhassa. Silloin joutsen putosi hänen eteensä. Sen siivessä oli nuoli. Serkku Devadatta oli ampunut sen. Siddhartha veti nuolen varovasti pois ja hoiti haavan. ”Joutsen on minun, minä osuin siihen!” sanoi Devadatta. ”Ei, se elää. Minä hoidan sitä”, sanoi Siddhartha. He menivät viisaan miehen luo. Hän sanoi: ”Joutsen kuuluu sille, joka pelastaa sen hengen.” Kun joutsen oli terve, se lensi vapaana pois.'],
    lv: (lv, c) => {
      const q = [['Kuka saa joutsenen viisaan miehen mielestä?', 'se, joka pelastaa sen', ['se, joka ampui sen', 'se, joka tuli ensin']], ['Kuka ampui nuolen?', 'Devadatta', ['Siddhartha', 'viisas mies']], ['Missä Siddhartha kävelee, kun joutsen putoaa?', 'puutarhassa', ['rannalla', 'kaupungissa']], ['Mitä sukua Devadatta on Siddharthalle?', 'serkku', ['veli', 'setä']], ['Mitä kertomus haluaa opettaa?', 'Elävää ei saa vahingoittaa.', ['Pitää harjoitella ampumista.', 'Joutsenet ovat vaarallisia.']]];
      if (lv === 1) return [c.ordre(ORD + ' Kirjoita 1, 2 ja 3.', [SVA[0], SVA[1], SVA[3]], { max: 240 }), c.dessine('Piirrä joutsen, kun se on vapaa.', '', { min: 230, max: 360 })];
      if (lv === 2) return [c.ordre(ORD + ' Kirjoita 1–4.', SVA, { cols: 2, min: 116, max: 176 }), c.q('Mitä kertomuksessa sanotaan? Rastita.', q, 2)];
      return [c.ordre(ORD + ' Kirjoita 1–4.', SVA, { cols: 2, min: 104, max: 140 }), c.vf('Oikein vai väärin kertomuksessa? Rastita.', [], [], 4, { labels: JK, min: 42, max: 50 }), c.ecris('Kenen joutsen mielestäsi on? Kerro syy.', 2, 'Minun mielestäni')];
    } });
  return P;
};
