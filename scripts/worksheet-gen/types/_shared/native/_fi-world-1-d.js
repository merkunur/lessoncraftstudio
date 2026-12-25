/**
 * _fi-world-1-d.js: 1. luokka, ympäristöoppi: Turvallinen koulutie (elo-syyskuu) ja Turvataidot (tammikuu). A page about feelings,
 * the body or a hard day never keys what the child feels; a grown-up to talk to is always named.
 */
'use strict';
const D = require('./_fi-world-1-art.js');
const TASO3 = require('./_fi-world-1-taso3.js');
module.exports = (K) => {
  const P = [], KE = ['kyllä', 'ei'];

  P.push({ id: 'G1-777', per: 1, title: 'Koulutieni kartalla', but: 'Seurata reittiä kartalla ja löytää koulumatkan paikat.',
    ins: ['Katso karttaa. Kirjoita paikan numero. Piirrä jotakin koulumatkaltasi.', 'Seuraa keltaista reittiä. Rastita. Miten tulet kouluun? Rastita.', 'Katso karttaa ja rastita. Piirrä oma karttasi. Kirjoita koulumatkasta.'],
    how: 'Etsikää koulu lähialueen kartalta. Lapset kertovat, minkä ohi he kulkevat. Tehkää lattialle iso kartta maalarinteipillä ja kulkekaa sitä pitkin.',
    know: 'Kartalla näemme kaiken ylhäältä päin. Pienet kuvat näyttävät, mikä paikka on. Joku kävelee, joku pyöräilee aikuisen kanssa, joku tulee bussilla tai koulutaksilla. Maalla koulumatkalla voi olla maantien reuna ja rivi postilaatikoita.',
    safe: 'Lapsi ei kirjoita paperiin omaa osoitettaan. Koulumatkaa harjoitellaan aikuisen kanssa.',
    lv: (lv, c) => {
      const m = D.koulutie(c.no), kartta = { ...c.grand('Katso karttaa. Keltainen viiva on reitti kouluun.', 'koulutie', [660, 300], () => m.svg, { min: [262, 243, 230][lv - 1], max: 300, words: [m.sign] }), plain: true };
      const pai = c.lettres('Mikä numero on paikan vieressä? Kirjoita.', m.paikat.map(([t, n, f]) => [t, String(n), t, f]), { cols: 2, min: 72, max: 78, figMax: 62 });
      const kys = (n) => K.ask('Seuraa keltaista reittiä. Rastita.', m.kysymykset.slice(0, n), {});
      const mina = c.liste('Miten sinä tulet kouluun? Rastita.', [['6:rue-cartable', 'kävellen'], ['k:cyklar', 'pyörällä'], ['vehicles/bus', 'bussilla'], ['vehicles/car', 'autolla'], ['su/taxi-europa', 'koulutaksilla'], ['!potkulauta', 'potku\u00ADlaudalla']], { cols: 3, min: 68, max: 84 });
      if (lv === 1) return [kartta, pai, c.dessine('Piirrä jotakin, mitä näet koulumatkallasi.', '', { min: 104, max: 220 })];
      if (lv === 2) return [kartta, kys(2), mina];
      return [kartta, K.ask('Seuraa reittiä toiseen suuntaan. Rastita.', [m.kotiin], {}), c.dessine('Piirrä kartta omasta koulumatkastasi: koti, reitti ja koulu.', '', { min: 150, max: 210 }), c.ecris('Missä kohdassa pitää olla varovainen? Kirjoita.', 1, 'Olen varovainen')];
    } });

  const TURVA = [['!kryssfelt', 'Ylitän tien suojatiellä.'], ['!kryssbru', 'Kuljen siltaa pitkin.'], ['6:tv-passagevert', 'Kävelen, kun valo on vihreä.'], ['k:st3', 'Odotan, että auto pysähtyy.']], VAARA = [['!kryssbiler', 'Ylitän tien autojen välistä.'], ['!krysssving', 'Ylitän tien mutkassa.'], ['!krysstog', 'Oikaisen junaradan yli.']];
  P.push({ id: 'G1-767', per: 1, title: 'Mistä ylitän kadun turvallisesti?', but: 'Valita turvallinen paikka ylittää katu ja toimia oikein ennen ylitystä.',
    ins: ['Onko se turvallista? Ympyröi. Mitä teet ensin? Kirjoita 1, 2 ja 3.', 'Onko se turvallista? Ympyröi. Mitä teet ensin? Kirjoita 1, 2, 3 ja 4.', 'Mikä on viisasta? Rastita. Piirrä tuttu suojatie. Kirjoita sääntö.'],
    how: 'Harjoitelkaa oikealla suojatiellä koulun lähellä. Lapset pysähtyvät, katsovat vasemmalle, oikealle ja vielä kerran vasemmalle ja kuuntelevat. Vasta sitten ylitätte kadun yhdessä.',
    know: 'Autoilijan pitää väistää suojatietä ylittävää jalankulkijaa, mutta lapsi ei voi olla varma, että kuljettaja on nähnyt hänet. Siksi lapsi odottaa, kunnes auto on pysähtynyt. Pysäköityjen autojen välistä pientä lasta on vaikea nähdä. Radan saa ylittää vain tasoristeyksessä, sillalla tai alikulussa.',
    safe: 'Kuusi- ja seitsemänvuotias tarvitsee liikenteessä harjoitusta aikuisen kanssa. Jos jalkakäytävää ei ole, kävellään yleensä tien vasenta reunaa: silloin vastaan tulevan auton näkee.',
    lv: (lv, c) => {
      const S = [['k:st1', 'Pysähdyn.'], ['k:st2', 'Katson molempiin suuntiin.'], ['k:st3', 'Odotan, että auto pysähtyy.'], ['k:st4', 'Kävelen rauhassa yli.']];
      const q = [['Auto on pysähtynyt suojatien eteen. Mitä teet?', 'Katson vielä molempiin suuntiin.', ['Juoksen yli katsomatta.', 'Katson puhelinta ja kävelen.']], ['Pallo vierii tielle. Mitä teet?', 'Pysähdyn ja pyydän aikuista apuun.', ['Juoksen pallon perään.', 'Huudan autoja pysähtymään.']], ['Tulet bussista ja haluat ylittää tien. Mitä teet?', 'Odotan, että bussi lähtee.', ['Kävelen yli bussin edestä.', 'Juoksen yli bussin takaa.']], ['Tiellä ei ole jalkakäytävää. Missä kävelet?', 'tien reunassa', ['keskellä tietä', 'autojen välissä']]];
      const tf = (n, a, b) => c.vf('Onko se turvallista? Rastita.', TURVA.slice(0, 3), VAARA, n, { labels: KE, min: a, max: b, figMax: 100 });
      const st = c.ordre('Mitä teet ensin? Kirjoita 1, 2, 3 ja 4.', S, { cols: 2, min: 104, max: lv === 3 ? 160 : 124 });
      if (lv === 1) return [tf(4, 82, 104), c.ordre('Mitä teet ensin? Kirjoita 1, 2 ja 3.', [S[0], S[1], S[3]], { max: 220 })];
      if (lv === 2) return [tf(4, 66, 76), st];
      return [c.q('Mikä on viisasta? Rastita.', q, 3, { stack: true }), c.dessine('Piirrä suojatie, jota käytät usein.', '', { min: 98, max: 220 }), c.ecris('Kirjoita sääntö: mitä teet, ennen kuin ylität tien?', 1, 'Ennen kuin ylitän tien,')];
    } });

  const SOITA = [['!huset_brenner', 'Talo palaa.'], ['k:medvetslos', 'Joku makaa maassa eikä herää.'], ['!innbrudd', 'Joku murtautuu taloon.'], ['k:isvak', 'Joku on pudonnut jäihin.']], KERRO = [['w:skrubbsar', 'Polveeni tuli naarmu.'], ['!votteborte', 'Lapaseni on kadonnut.'], ['6:laitrenverse', 'Kaadoin maidon.'], ['!blyanttrill', 'Kynäni on hukassa.']];
  P.push({ id: 'G1-950', per: 1, title: 'Hätäkorttini: 112 ja aikuisen numero', but: 'Tietää, milloin soitetaan 112 ja kenelle muuten kerrotaan.',
    ins: ['Kuka tulee auttamaan? Yhdistä viivalla. Soitanko 112? Ympyröi.', 'Soitanko 112? Ympyröi. Mitä sanot puhelimessa? Rastita. Täytä kortti.', 'Kirjoita 1, 2, 3 ja 4. Täytä hätäkortti aikuisen kanssa.'],
    how: 'Harjoitelkaa leikkipuhelimella. Lapsi kertoo, mitä on tapahtunut, missä hän on ja mikä hänen nimensä on. Hän lopettaa puhelun vasta, kun hätäkeskuksen aikuinen antaa luvan.',
    know: 'Suomessa on yksi hätänumero, 112. Samasta numerosta saa apua pelastuslaitokselta, ambulanssilta ja poliisilta. Numeroon voi soittaa myös lukitusta puhelimesta. Aikuisen puhelimessa oleva 112 Suomi -sovellus kertoo hätäkeskukselle, missä puhelin on.',
    safe: 'Hätänumeroon ei soiteta leikillä. Jos aikuinen on lähellä, lapsi huutaa ensin aikuisen. Kortti täytetään kotona tai aikuisen kanssa ja pidetään turvassa, ei seinällä.',
    lv: (lv, c) => {
      const R = [['!huset_brenner', 'Talo palaa.', 'su/brannbil', 'paloauto'], ['!innbrudd', 'Joku murtautuu taloon.', '!poliisiauto', 'poliisi'], ['k:medvetslos', 'Joku makaa maassa eikä herää.', 'su/ambulans-norden', 'ambulanssi']];
      const tf = (n, a, b) => c.vf('Soitanko heti 112? Rastita.', SOITA, KERRO, n, { labels: KE, min: a, max: b, figMax: 90 });
      const q = [['Mitä kerrot ensin?', 'mitä on tapahtunut', ['minkä ikäinen olet', 'kuka on opettajasi']], ['Et tiedä osoitetta. Mitä teet?', 'Kerron, mitä näen ympärilläni.', ['Lopetan puhelun heti.', 'Sanon jonkin osoitteen, jonka keksin.']], ['Milloin voit lopettaa puhelun?', 'kun saan luvan', ['kun joku vastaa', 'kun olen sanonut nimeni']], ['Soitit vahingossa numeroon 112. Mitä teet?', 'Sanon, että soitin vahingossa.', ['Lopetan puhelun heti.', 'Olen aivan hiljaa.']]];
      const kortti = (a, b) => ({ ...c.art('Hätäkorttini', (px) => `<div class="l2-card" style="width:675px;height:${px - 4}px;box-sizing:border-box;padding:10px 18px;display:flex;flex-direction:column;justify-content:space-evenly;border-color:#D8443A">${K.K.fieldRow('Nimeni:', 632, 40)}<div style="display:flex;gap:16px">${K.K.fieldRow('Osoitteeni:', 376, 40)}${K.K.fieldRow('Kuntani:', 240, 40)}</div><div style="display:flex;gap:16px">${K.K.fieldRow('Aikuinen:', 310, 40)}${K.K.fieldRow('Puhelin:', 300, 40)}</div><div class="w1-cap" data-dk-box style="font-size:18px">Hätänumero on 112.</div></div>`, { min: a, max: b, key: 'lapsen omat tiedot; täytetään aikuisen kanssa' }) });
      if (lv === 1) return [c.relie('Kuka tulee auttamaan? Yhdistä viivalla.', R, 3, { min: 82, max: 104 }), K.rule('Numero on aina sama: 112.'), tf(4, 62, 78)];
      if (lv === 2) return [tf(3, 60, 68), c.q('Mitä teet puhelimessa? Rastita.', q, 1), kortti(180, 200)];
      return [c.etapes('Missä järjestyksessä toimin? Kirjoita 1, 2, 3 ja 4.', ['Menen turvalliseen paikkaan ja soitan 112.', 'Kerron, mitä on tapahtunut ja missä olen.', 'Vastaan kysymyksiin ja teen, mitä neuvotaan.', 'Lopetan puhelun, kun saan luvan.'].map((t, i) => ['', t, ['soitan', 'kerron', 'vastaan', 'lopetan'][i]]), { min: 48, max: 62 }), kortti(190, 230), c.ecris('Mitä sanot, kun hätäkeskus vastaa? Kirjoita.', 2, 'Täällä on')];
    } });

  P.push({ id: 'G1-835', per: 3, title: 'Vatsassa kutittaa: kun jännittää', but: 'Puhua jännittämisestä ja löytää keinoja, jotka auttavat.',
    ins: ['Voiko se auttaa, kun jännittää? Ympyröi. Hengitä käden avulla.', 'Voiko se auttaa? Ympyröi. Hengitä käden avulla. Vastaa ja piirrä.', 'Mikä voi auttaa? Rastita. Hengitä käden avulla. Kirjoita vastaus.'],
    how: 'Hengittäkää yhdessä: seuratkaa sormia etusormella. Hengittäkää sisään, kun sormi nousee, ja ulos, kun se laskee. Tehkää se rauhassa, viisi sormea.',
    know: 'Jännittäminen on tavallista, ja usein se menee ohi, kun pääsee alkuun. Samaan aikaan voi jännittää ja iloita. Moni tuntee jännityksen vatsassa. Raskas huoli on eri asia: se ei mene ohi itsestään, ja siitä kerrotaan aikuiselle.',
    safe: 'Jos lapsi jännittää usein, nukkuu huonosti tai ei halua tulla kouluun, puhukaa kodin ja kouluterveydenhoitajan kanssa.',
    lv: (lv, c) => {
      const ja = [['k:andas', 'Hengitän rauhassa.'], ['k:berattar', 'Kerron aikuiselle.'], ['k:kram', 'Pyydän halauksen.'], ['k:b5', 'Teen sen kaverin kanssa.'], ['P:vilar', 'Lepään hetken.']], nei = [['k:slar', 'Lyön jotakuta.'], ['6:sol-cache', 'Piilotan toisen tavarat.'], ['k:skrattar', 'Nauran sille, jota jännittää.']];
      const q = [['Lauraa jännittää uiminen. Mitä hän voi tehdä?', 'kertoa opettajalle', ['mennä uimaan yksin', 'olla kertomatta kenellekään']], ['Pekkaa jännittää puhua luokan edessä. Mikä voi auttaa?', 'harjoitella ensin kaverille', ['puhua niin nopeasti kuin pystyy', 'nauraa muille']], ['Huomaat, että kaveria jännittää. Mitä voit sanoa?', 'Mennään yhdessä.', ['Älä ole vauva.', 'Pidä nyt kiirettä!']], ['Saako koululaista jännittää?', 'Kyllä, kaikkia jännittää joskus.', ['Ei, vain vauvoja jännittää.', 'Ei, silloin pitää lähteä kotiin.']], ['Sama huoli painaa vatsassa joka päivä. Mitä teet?', 'Kerron siitä aikuiselle.', ['Odotan, että unohdan sen.', 'Pidän sen salassa kaikilta.']]];
      const kasi = (a, b) => ({ ...c.grand('Seuraa sormia etusormella. Ylös: hengitä sisään. Alas: hengitä ulos.', 'hengityskasi', [660, 220], () => D.hengityskasi(), { min: a, max: b }), kind: 'art' });
      const tf = (n, a, b) => c.vf('Voiko se auttaa, kun jännittää? Rastita.', ja, nei, n, { labels: KE, min: a, max: b });
      if (lv === 1) return [tf(4, 62, 78), kasi(200, 236)];
      if (lv === 2) return [tf(4, 63, 70), kasi(155, 200), c.dessine('Mikä auttaa sinua, kun jännittää? Piirrä.', '', { min: 88, max: 190 })];
      return [c.q('Mikä voi auttaa? Rastita.', q, 2, { stack: true }), kasi(170, 226), c.ecris('Mikä auttaa sinua, kun jännittää? Kirjoita.', 1, 'Minua auttaa')];
    } });

  P.push({ id: 'G1-838', per: 3, title: 'Leikkiä, kiusoittelua vai kiusaamista?', but: 'Erottaa leikin kiusaamisesta ja tietää, kenelle kerrotaan.',
    ins: ['Onko kaikilla hauskaa? Ympyröi. Kenelle voit kertoa? Rastita.', 'Onko se leikkiä vai pitääkö sen loppua? Rastita. Vastaa ja piirrä.', 'Onko se leikkiä vai pitääkö sen loppua? Rastita. Vastaa. Kirjoita.'],
    how: 'Lukekaa virkkeet rauhassa ja puhukaa yhdestä kerrallaan. Kysykää: Onko molemmilla hauskaa? Voiko toinen sanoa seis? Tapahtuuko se yhä uudelleen?',
    know: 'Leikissä kaikilla on hauskaa, ja seis tarkoittaa seis. Kiusoittelu loppuu, kun toinen pyytää. Kiusaamista on se, että samalle ihmiselle tehdään pahaa tahallaan ja toistuvasti, ja hänen on vaikea puolustautua. Koulussa apua antavat opettaja, koulunkäynninohjaaja, terveydenhoitaja ja koulukuraattori.',
    safe: 'Jos lapsi kertoo kiusaamisesta, koulun pitää selvittää asia ja puuttua siihen. Puhukaa lapsen kanssa kahden kesken. Älkää käyttäkö esimerkkeinä luokan lapsia.',
    lv: (lv, c) => {
      const hauska = [['k:b6', 'Lapset keinuvat vuorotellen.'], ['k:bygger', 'Lapset rakentavat yhdessä.'], ['k:bjuder', 'Kaikki otetaan mukaan.'], ['k:b5', 'Lapset leikkivät keinulla yhdessä.']], ei = [['k:skrattar', 'Yhdelle nauretaan joka päivä.'], ['k:ensam', 'Yksi ei pääse koskaan mukaan.'], ['k:knuffar', 'Yhtä tönitään yhä uudelleen.']];
      const ls = ['Lapset juoksevat kilpaa, ja kaikki nauravat.', 'Lapset rakentavat majaa, ja kaikki ovat mukana.', 'Leo sanoo seis, ja leikki loppuu heti.', 'Lapset leikkivät hippaa, ja kiinniottaja vaihtuu.'], ms = ['Iidan pipo piilotetaan joka päivä.', 'Emmalle sanotaan rumasti koko viikon.', 'Muut pääsevät aina mukaan, mutta Aatu ei koskaan.', 'Leo sanoo seis, mutta häntä tönitään taas.'];
      const q = [['Näet, että jotakuta kiusataan. Mitä teet?', 'Haen aikuisen.', ['Katson muualle ja kävelen pois.', 'Nauran muiden mukana.']], ['Lasta kiusataan yhä uudelleen. Mikä on totta?', 'Se ei ole hänen syynsä.', ['Hänen pitää vain kestää se.', 'Se loppuu, kun hän on hiljaa.']], ['Kerroit, mutta kiusaaminen jatkuu. Mitä teet?', 'Kerron uudelleen tai toiselle aikuiselle.', ['En enää kerro kenellekään mitään.', 'Jään pois koulusta.']], ['Onko kiusaamisesta kertominen kantelua?', 'Ei, se on auttamista.', ['Kyllä, asia pitää hoitaa yksin.', 'Kyllä, jos on 1. luokalla.']]];
      const ken = c.liste('Kenelle voit kertoa? Rastita. Voit valita monta.', c.melange([['1:prof', 'opettajalle'], ['f:mammapappa', 'omalle aikuiselle kotona'], ['su/skolskoterska', 'terveydenhoitajalle'], ['1:grandsparents', 'isovanhemmille']]), { cols: 2, min: 72, max: 100 });
      if (lv === 1) return [c.vf('Onko kaikilla hauskaa? Rastita.', hauska, ei, 4, { labels: KE, min: 66, max: 86 }), ken];
      if (lv === 2) return [c.vf('Onko se leikkiä vai pitääkö sen loppua? Rastita.', ls, ms, 3, { labels: ['leikkiä', 'pitää loppua'], min: 46, max: 58 }), c.q('Mikä on oikein? Rastita.', q, 2, { stack: true }), c.dessine('Piirrä aikuinen, jolle voit kertoa.', '', { min: 90, max: 170 })];
      return [c.vf('Onko se leikkiä vai pitääkö sen loppua? Rastita.', ls, ms, 3, { labels: ['leikkiä', 'pitää loppua'], min: 46, max: 56 }), c.q('Mikä on oikein? Rastita.', q, 2, { stack: true }), c.ecris('Mitä voit tehdä, kun joku on välitunnilla yksin?', 2, 'Voin')];
    } });

  P.push({ id: 'G1-953', per: 3, title: 'Kehoni on minun: oikeat sanat ja uimapukusääntö', but: 'Käyttää oikeita sanoja kehosta ja tietää, että keho on oma.',
    ins: ['Onko se uimapuvun tai uimahousujen alla? Ympyröi. Onko se oikein? Ympyröi.', 'Onko se uimapuvun tai uimahousujen alla? Ympyröi. Mitä voit sanoa? Rastita.', 'Onko se oikein? Ympyröi. Mitä voit tehdä? Rastita. Kirjoita aikuisen nimi.'],
    how: 'Sanokaa sanat rauhallisesti ja selvästi: pimppi, pippeli, peppu, rinnat. Uimapukusääntö: se, mikä jää uimapuvun tai uimahousujen alle, on yksityistä. Harjoitelkaa sanomaan ei kuuluvalla äänellä.',
    know: 'Lapsi, jolla on sanat kehon osille, voi kertoa, jos jokin on väärin. Lääkäri voi tutkia, kun siihen on syy, ja silloin tuttu aikuinen on mukana. Hyvä salaisuus on yllätys, joka kerrotaan pian. Paha salaisuus painaa vatsassa, ja siitä kerrotaan aina.',
    safe: 'Kertokaa koteihin ennen tuntia, mitä sanoja käytätte. Sanokaa selvästi: se ei ole koskaan lapsen syy. Jos lapsi kertoo jotakin huolestuttavaa, kuunnelkaa, älkää johdatelko älkääkä luvatko pitää asiaa salassa. Koulun aikuisella on velvollisuus tehdä viipymättä lastensuojeluilmoitus. Jos epäilette, että lapseen on kohdistunut seksuaalirikos tai vakavaa väkivaltaa, ilmoittakaa siitä heti myös poliisille. Lasten ja nuorten puhelin on 116 111. Se ei ole auki yöllä. Hädässä soitetaan 112.',
    lv: (lv, c) => {
      const pr = ['pippeli', 'pimppi', 'peppu'], ju = ['polvi', 'kyynärpää', 'nenä', 'käsi'];
      const lapset = { ...c.grand('Uimapuvun ja uimahousujen alle jäävät paikat ovat yksityisiä.', 'uimarit', [660, 210], () => D.uimarit(c.no), { min: 166, max: 220, words: [c.no] }), plain: true };
      const ja = [['su/situation-oma-umarmung', 'Haluat itse halata mummia.'], ['k:high', 'Te molemmat haluatte läpsäistä ylävitoset.'], ['k:vinkja', 'Vilkutat, kun et halua halata.'], ['!doalene', 'Haluat olla vessassa yksin.']], nei = [['k:kittlanej', 'Joku kutittaa, vaikka sanot seis.'], ['su/situation-geheimnis', 'Sinua pyydetään pitämään paha salaisuus.'], ['!eihalausta', 'Aikuinen halaa, vaikka et halua.']];
      const q = [['Joku haluaa koskea uimapuvun alle. Mitä teet?', 'Sanon ei, lähden pois ja kerron aikuiselle.', ['Olen aivan hiljaa ja odotan.', 'En kerro siitä kenellekään.']], ['Täti haluaa halata, mutta sinä et halua. Mitä voit tehdä?', 'Sanon: ”Ei kiitos.”', ['Minun on pakko halata.', 'Voin tönäistä tätiä kovaa.']], ['Sinulla on paha salaisuus. Mitä teet?', 'Kerron sen aikuiselle.', ['Pidän sen aina itselläni.', 'En ajattele sitä enää.']], ['Kaveri sanoo leikissä seis. Mitä teet?', 'Lopetan heti.', ['Jatkan vielä vähän.', 'Nauran ja kutitan lisää.']]];
      const tf = (n, a, b) => c.vf('Onko se oikein? Rastita.', ja, nei, n, { labels: KE, min: a, max: b });
      const seat = { rows: [[[0, 0, 1, 1], [1, 1, 0, 0], [0, 0, 1, 0], [1, 0, 0, 0], [0, 1, 0, 1]], [[0, 1, 1, 0], [1, 0, 0, 1], [0, 0, 0, 1], [0, 1, 0, 0], [1, 0, 1, 0]]][lv - 1], first: 2 };
      const alla = (a, b) => c.tri('Onko se uimapuvun tai uimahousujen alla? Rastita.', KE, [pr, ju], 4, { min: a, max: b, seat });
      if (lv === 1) return [lapset, alla(40, 50), tf(2, 63, 74)];
      if (lv === 2) return [lapset, alla(42, 48), c.q('Mitä voit sanoa tai tehdä? Rastita.', q, 1, { stack: true })];
      return [tf(4, 60, 74), c.q('Mitä voit sanoa tai tehdä? Rastita.', q, 1, { stack: true }), c.ecris('Kenelle voit kertoa? Kirjoita kaksi aikuista.', 2, '')];
    } });

  P.push({ id: 'G1-651', replaces: true, per: 3, title: 'Turvataidot: mitä teen, kun jokin tuntuu pahalta?', but: 'Oppia kolme turvataitoa ja löytää omat turvalliset aikuiset.',
    ins: ['Lue, mitä tapahtuu. Mitä teet ensin? Kirjoita 1, 2 ja 3. Piirrä kuva.', 'Mitä teet? Rastita. Piirrä tai kirjoita turvallinen aikuinen sormille.', 'Mitä teet? Rastita. Kirjoita turvallinen aikuinen joka sormelle. Vastaa.'],
    how: 'Harjoitelkaa kolme askelta seisten: sano ei kuuluvalla äänellä, kävele pois ja kerro aikuiselle. Piirtäkää sitten käden ääriviiva ja kirjoittakaa sormille turvallisia aikuisia. Jos joku ei keksi ketään, auttakaa häntä ja tarjotkaa itseänne.',
    know: 'Turvallinen aikuinen kuuntelee ja auttaa eikä suutu siitä, että lapsi kertoo. Jos ensimmäinen aikuinen ei auta, kerrotaan toiselle. Lasten ja nuorten puhelin 116 111 on maksuton. Soittajan ei tarvitse kertoa nimeään. Puhelin ei ole auki yöllä: tarkistakaa aukiolo Nuortennetin sivuilta. Hädässä soitetaan 112.',
    safe: 'Joskus lapsi ei uskalla sanoa ei tai pääse pois. Sekään ei ole hänen syynsä. Jos lapsi kertoo jotakin huolestuttavaa, tehkää viipymättä lastensuojeluilmoitus. Jos epäilette, että lapseen on kohdistunut seksuaalirikos tai vakavaa väkivaltaa, ilmoittakaa siitä heti myös poliisille.',
    lv: (lv, c) => {
      // another situation, another first word and another drawing on every copy
      const T = c.vaih([['Joku kutittaa, vaikka sanot seis.', 'Sanon kovaa: ”Lopeta!”', 'Piirrä kaksi aikuista, joille voit kertoa.', ['koulussa', 'kotona tai muualla']], ['Joku ottaa sinusta kuvan, etkä halua sitä.', 'Sanon: ”Älä ota kuvaa.”', 'Piirrä, miten näytät, että et halua kuvaa.', ''], ['Iso oppilas käskee sinua antamaan lelusi.', 'Sanon ei.', 'Piirrä koulun aikuinen, jolta saat apua.', ''], ['Joku halaa, vaikka et halua.', 'Sanon: ”En halua halata.”', 'Miten haluat tervehtiä? Piirrä.', ['tuttua aikuista', 'uutta kaveria']], ['Joku pyytää sinua pitämään pahan salaisuuden.', 'Sanon: ”En lupaa.”', 'Piirrä aikuinen, jolle kerrot pahan salaisuuden.', '']]);
      const S = [['k:villnej', T[1]], ['k:gaut', 'Lähden pois.'], ['k:berattar', 'Kerron aikuiselle.']];
      const q = [['Vieras aikuinen pyytää sinut autoonsa. Mitä teet?', 'Sanon ei ja lähden pois.', ['Menen katsomaan autoa.', 'Kerron, missä asun.']], ['Aikuisella ei ole aikaa kuunnella. Mitä teet?', 'Kerron toiselle aikuiselle.', ['En enää kerro.', 'Odotan, että asia unohtuu itsestään.']], ['Mitä voit tehdä, jos jokin kotona pelottaa?', 'kertoa koulun aikuiselle', ['ajatella, että se on minun syyni', 'pitää se salassa kaikilta']], ['Kaveri kertoo, että häntä pelottaa. Mitä teet?', 'Menemme yhdessä aikuisen luo.', ['Nauran hänelle.', 'Kerron siitä koko luokalle.']], ['Joku pyytää sinua pitämään pahan salaisuuden. Mitä teet?', 'Kerron sen aikuiselle.', ['Olen hiljaa.', 'Lupaan olla kertomatta.']], ['Et uskalla sanoa asiaa ääneen. Mitä voit tehdä?', 'Piirrän tai kirjoitan sen.', ['Voin odottaa, että unohdan sen.', 'Minun pitää selvitä yksin.']]];
      const kasi = (h, a, b) => c.grand(h, 'auttavakasi', [660, 260], () => D.auttavakasi(), { min: a, max: b, key: 'lapsen omat turvalliset aikuiset' });
      const nro = K.rule('Lasten ja nuorten puhelin on 116 111. Se on maksuton. Hädässä soita 112.');
      if (lv === 1) return [c.ordre(`${T[0]} Mitä teet? Kirjoita 1, 2 ja 3.`, S, { min: 170, max: 220 }), c.dessine(T[2], T[3], { min: 170, max: 290 }), nro];
      if (lv === 2) return [c.q('Mitä teet? Rastita.', q, 2, { stack: true }), kasi('Piirrä tai kirjoita sormille turvallisia aikuisia.', 240, 300), nro];
      return [c.q('Mitä teet? Rastita.', q, 1, { stack: true }), kasi('Kirjoita sormille turvallisia aikuisia.', 236, 286), c.ecris('Miten voit aloittaa, kun kerrot aikuiselle?', 1, 'Haluan kertoa, että'), nro];
    } });

  P.push({ id: 'G1-841', per: 3, title: 'Lääkkeet: kuka auttaa?', but: 'Tietää, kuka lääkkeen antaa ja mihin ei kosketa itse.',
    ins: ['Saatko ottaa sen itse? Ympyröi. Piirrä, kuka auttaa, kun olet kipeä.', 'Saatko ottaa sen itse? Ympyröi. Kuka antaa lääkkeen? Rastita.', 'Mitä merkki kertoo? Yhdistä viivalla. Mitä teet? Rastita. Kirjoita.'],
    how: 'Näyttäkää tyhjiä pakkauksia ja etsikää niistä varoitusmerkkejä. Älkää tuoko luokkaan oikeita lääkkeitä tai pesuaineita.',
    know: 'Lääke voi näyttää karkilta. Oikea määrä auttaa, mutta liian suuri määrä voi tehdä kipeäksi. Punareunaiset merkit ovat samat koko Euroopassa. Lääkkeet säilytetään kaapissa, johon lapsi ei yletä.',
    safe: 'Jos lapsi on niellyt lääkettä tai pesuainetta, soita heti Myrkytystietokeskukseen, puh. 0800 147 111. Jos lapsi on uninen tai hengittää huonosti, soita 112. Älkää oksettako lasta.',
    lv: (lv, c) => {
      const JA = [['fruits/apple', 'omena'], ['o:glasvatten', 'lasi vettä'], ['classroom/crayon', 'väriliitu'], ['toys/teddy_bear', 'nalle']], EI = [['6:sirop', 'yskänlääke'], ['6:medicament', 'tabletit'], ['6:lessive', 'pyykinpesuaine'], ['6:capsules', 'pesukapselit']];
      const T = [['!g-doodshoofd', '', '', 'myrkyllistä: ei saa syödä eikä juoda', 'myrkyllistä'], ['!g-vlam', '', '', 'syttyy helposti: ei tulen lähelle', 'syttyy helposti'], ['!g-bijtend', '', '', 'syövyttää ihoa ja silmiä', 'syövyttävää']];
      const q = [['Löydät lattialta tabletin. Mitä teet?', 'Haen aikuisen.', ['Maistan, onko se karkki.', 'Panen sen taskuuni.']], ['Päähäsi koskee. Mitä teet?', 'Kerron tutulle aikuiselle.', ['Otan itse tabletin kaapista.', 'Kysyn lääkettä kaverilta.']], ['Kipeä kaveri tarjoaa sinulle lääkettään. Mitä sanot?', 'Ei kiitos, se on vain sinun.', ['Kiitos, otan heti kaksi.', 'Saat vaihdossa minun lääkettäni.']], ['Pikkusisko juo pesuainetta. Mitä teet?', 'Haen heti aikuisen.', ['Odotan, tuleeko hän kipeäksi.', 'Kerron siitä vasta huomenna.']]];
      const kuka = [['Olet kipeä ja makaat sängyssä. Kuka voi antaa lääkkeen?', 'äiti, isä tai muu tuttu aikuinen', ['pikkuveli', 'luokkakaveri']], ['Sinulla on lääke, jota otat koulupäivän aikana. Kuka auttaa?', 'koulun aikuinen, josta on sovittu', ['vierustoveri', 'isompi oppilas pihalta']], ['Kuka päättää, mitä lääkettä tarvitset, kun korva on kipeä?', 'lääkäri', ['pikkusisko', 'paras kaverini']]];
      const tf = (a, b) => c.vf('Saatko ottaa sen itse? Rastita.', JA, EI, 4, { labels: KE, min: a, max: b });
      const V = [['!g-doodshoofd', '', '', 'voi tehdä hyvin kipeäksi, jos sitä nielee', 'myrkyllistä'], ['!g-vlam', '', '', 'voi syttyä palamaan', 'syttyy helposti'], ['!g-bijtend', '', '', 'voi syövyttää reiän vaatteeseen ja vahingoittaa silmiä', 'syövyttävää']];
      if (lv === 1) return [tf(62, 80), c.dessine('Kuka auttaa sinua, kun olet kipeä? Piirrä.', '', { min: 180, max: 300 })];
      if (lv === 2) return [tf(58, 72), c.q('Lue ja rastita.', kuka, 2, { stack: true })];
      return [c.relie(c.no % 2 ? 'Mitä merkki kertoo? Yhdistä viivalla.' : 'Mitä voi tapahtua? Yhdistä viivalla.', c.no % 2 ? T : V, 3, { min: 64, max: 78, lw: 180, rw: 380 }), c.q('Mitä teet? Rastita.', q, 2, { stack: true }), c.ecris('Missä lääkkeitä säilytetään? Kirjoita.', 1, 'Lääkkeet ovat')];
    } });

  P.push({ id: 'G1-896', per: 3, title: 'Outoa näytöllä? Mitä teet?', but: 'Tietää, mitä tehdä, kun näytöllä on jotakin pelottavaa tai outoa.',
    ins: ['Mitä teet ensin? Kirjoita 1, 2 ja 3. Onko se viisasta? Ympyröi.', 'Kirjoita 1, 2, 3 ja 4. Onko se viisasta? Ympyröi. Mitä teet? Rastita.', 'Onko se viisasta? Ympyröi. Mitä teet? Rastita. Kirjoita sääntö.'],
    how: 'Harjoitelkaa oikealla tabletilla: pane laite pöydälle näyttö alaspäin, mene aikuisen luo ja kerro. Sanokaa, ettei kukaan suutu siitä, että lapsi kertoo.',
    know: 'Kaikki netissä ei ole totta, eivätkä kaikki ole niitä, joita sanovat olevansa. Salasana on salainen, mutta kodin aikuinen saa tietää sen. Kuvan ottamiseen ja jakamiseen kysytään aina lupa.',
    safe: 'Jos lapsi on nähnyt jotakin pelottavaa, lohduttakaa ensin ja puhukaa vasta sitten. Jos vieras aikuinen on ottanut lapseen yhteyttä, ottakaa viesteistä kuva ja ilmoittakaa poliisille.',
    lv: (lv, c) => {
      const S = [['k:sk1', 'Näytölle tulee outo kuva.'], ['k:sk2', 'Panen laitteen pöydälle.'], ['k:sk3', 'Menen aikuisen luo.'], ['k:sk4', 'Puhumme siitä.']];
      const ja = ['Kysyn luvan, ennen kuin lataan pelin.', 'Kerron, jos jokin pelottaa.', 'Kysyn luvan, ennen kuin otan kuvan.', 'Pidän salasanani salassa kavereilta.'], nei = ['Kerron osoitteeni vieraalle pelissä.', 'Jaan kaverin kuvan kysymättä lupaa.', 'Painan kaikkea, mikä vilkkuu.', 'Kirjoitan toisille ilkeitä viestejä.'];
      const q = [['Vieras pyytää netissä kuvaasi. Mitä teet?', 'En vastaa. Kerron aikuiselle.', ['Lähetän hänelle kauniin kuvan.', 'Kysyn, missä hän asuu.']], ['Joku kirjoittaa sinulle pelissä ilkeästi. Mitä teet?', 'Näytän viestin aikuiselle.', ['Vastaan vielä ilkeämmin.', 'Poistan viestin enkä kerro kenellekään.']], ['Peli pyytää rahaa. Mitä teet?', 'Kysyn aikuiselta.', ['Painan heti kyllä.', 'Pyydän rahaa kaverilta.']], ['Video on pelottava. Mitä teet?', 'Suljen sen ja kerron aikuiselle.', ['Katson sen yksin loppuun.', 'Näytän sen pikkusiskolle.']]];
      if (lv === 1) return [c.ordre('Näytöllä on jotakin outoa. Mitä teet ensin? Kirjoita 1, 2 ja 3.', S.slice(1), { max: 230 }), c.vf('Onko se viisasta? Rastita.', ja, nei, 4, { labels: KE, min: 46, max: 80 })];
      if (lv === 2) return [c.ordre('Mitä tapahtuu ensin? Kirjoita 1, 2, 3 ja 4.', S, { cols: 2, min: 104, max: 124 }), c.vf('Onko se viisasta? Rastita.', ja, nei, 3, { labels: KE, min: 46, max: 54 }), c.q('Mitä teet? Rastita.', q, 1, { stack: true })];
      return [c.vf('Onko se viisasta? Rastita.', ja, nei, 3, { labels: KE, min: 46, max: 56 }), c.q('Mitä teet? Rastita.', q, 2, { stack: true }), c.ecris('Kirjoita sääntö netin käyttöön.', 2, 'Kun olen netissä,')];
    } });

  P.push({ id: 'G1-041', slug: 'home-alone-after-school', type: 'science-sequence', point: '1:home-after-school', strand: 'Health — Safety', skillEn: 'Say what a child who comes home from school alone does first, does alone and leaves for a grown-up.', en: ['Key With Me: When I Come Home Alone', 'What do you do first? Write 1, 2, 3 and 4. By yourself or with a grown-up? Check.', 'Write 1 to 5. By yourself or with a grown-up? Check. Write the name of a grown-up.', 'Write 1 to 5. By yourself or with a grown-up? Check. Finish the sentences.'],
    per: 3, title: 'Avain mukana: kun tulen kotiin yksin', but: 'Tietää, mitä teen itse kotona ja milloin odotan aikuista.',
    ins: ['Mitä teet ensin? Kirjoita 1, 2, 3 ja 4. Itse vai aikuisen kanssa? Rastita.', 'Kirjoita 1–5. Itse vai aikuisen kanssa? Rastita. Kirjoita aikuisen nimi.', 'Mitä teet? Rastita. Itse vai aikuisen kanssa? Rastita. Kirjoita virkkeet.'],
    how: 'Kysykää, mitä kukin tekee koulupäivän jälkeen. Joku menee iltapäivätoimintaan, joku mummolaan ja joku kotiin yksin: kaikki ovat tavallisia tapoja. Harjoitelkaa oven sulkemista ja lyhyttä viestiä aikuiselle.',
    know: 'Moni suomalainen ensiluokkalainen tulee iltapäivällä kotiin ennen aikuisia. Säännöt sovitaan kotona: kuka auttaa, kenelle viesti lähetetään ja mitä saa tehdä yksin.',
    safe: 'Avaimeen ei kirjoiteta nimeä eikä osoitetta. Tehtävän säännöt eivät mene kodin sääntöjen edelle. Jos lapsi pelkää yksin kotona, kertokaa siitä kotiin. Jos kotona on savua tai tulta, mennään ulos, suljetaan ovi ja soitetaan 112. Jos savua on porraskäytävässä, sinne ei mennä: ovi pidetään kiinni, soitetaan 112 ja odotetaan ikkunan luona.',
    lv: (lv, c) => {
      const S = [['!nokkel', 'Avain on repussa.', 'avain'], ['!avaaoven#1', 'Avaan oven.', 'avaan oven'], ['!lukitseeoven#1', 'Suljen oven ja lukitsen sen.', 'lukitsen oven'], ['!viesti#1', 'Viestitän: ”Olen sisällä.”', 'viesti'], ['!syovalipalan#1', 'Syön välipalan, kun viesti on lähetetty.', 'välipala']];
      const itse = [['!syovalipalan#3', 'Voitelen leivän ja juon maitoa.'], ['!tekeelaksyt#2', 'Teen läksyt.'], ['around the house/dishwasher', 'Panen lautasen tiskikoneeseen.'], ['c:hallskor', 'Panen takin ja kengät paikoilleen.']], aik = [['!liesi', 'Keitän liedellä makaronia.'], ['christmas/candle', 'Sytytän kynttilän.'], ['around the house/oven', 'Paistan uunissa pullaa.'], ['!ovikello', 'Avaan, kun joku soittaa ovikelloa.']];
      const tf = (n, a, b) => c.vf('Teenkö sen itse vai odotanko aikuista? Rastita.', itse, aik, n, { labels: ['itse', 'odotan'], min: a, max: b });
      if (lv === 1) return [c.ordre('Mitä teet ensin? Kirjoita 1, 2, 3 ja 4.', S.slice(1), { cols: 4, min: 164, max: 196 }), tf(4, 64, 84)];
      if (lv === 2) return [c.etapes('Missä järjestyksessä toimit? Kirjoita 1–5.', S, { cols: 2, min: 74, max: 92 }), tf(3, 66, 76), { ...c.art('Kenelle soitat, jos tarvitset apua? Täytä aikuisen kanssa.', () => `<div style="display:flex;gap:16px">${K.K.fieldRow('Aikuinen:', 329, 36)}${K.K.fieldRow('Puhelin:', 330, 36)}</div>`, { min: 38, key: 'lapsen oma aikuinen' }) }];
      return [c.q('Mitä teet, kun olet yksin kotona? Rastita.', TASO3['G1-041'].q, 2, { stack: true }), tf(3, 44, 54), c.ecris('Kirjoita virke loppuun.', 1, 'Jos avain on hukassa,'), c.ecris('Kirjoita virke loppuun.', 1, 'Jos ovikello soi,')];
    } });

  return P;
};
