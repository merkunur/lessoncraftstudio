/**
 * _fi-world-1-i.js: 1. luokka, yhteiskunta: Luokka ja säännöt, Perhe ja vanha aika, Media ja raha. Families are shown as whole
 * ones, no page asks what a home has or lacks; the child in a money task has the money, the reader is never asked about it.
 */
'use strict';
const D = require('./_fi-world-1-art.js');
const TASO3 = require('./_fi-world-1-taso3.js');
module.exports = (K) => {
  const P = [], KE = ['kyllä', 'ei'];

  /* ---------------------------------------------------------------- luokka ja säännöt */
  P.push({ id: 'G1-653', replaces: true, per: 1, title: 'Säännöt eri paikoissa: miksi niitä tarvitaan?', but: 'Kertoa, mitä sääntöjä eri paikoissa on ja miksi.',
    ins: ['Mikä sääntö sopii paikkaan? Yhdistä viivalla. Piirrä paikka ja sääntö.', 'Mikä sääntö sopii? Yhdistä viivalla. Missä lapset ovat? Rastita.', 'Missä lapset ovat? Rastita. Miksi sääntö on tehty? Rastita. Kirjoita.'],
    how: 'Tehkää sääntökierros koulussa: käytävä, naulakot, ruokala ja piha. Kysykää joka paikassa: Miten täällä ollaan? Miksi?',
    know: 'Osa säännöistä tulee laista, esimerkiksi turvavyön käyttö. Osan päättää paikka itse, esimerkiksi kirjasto tai uimahalli. Hyvällä säännöllä on syy, jonka lapsikin ymmärtää.',
    lv: (lv, c) => {
      const R = [['P:bibliotek', 'kirjasto', 'c:viska', 'Puhumme hiljaa.'], ['!svommehall', 'uimahalli', '!suihku', 'Peseydymme ensin.'], ['!ottaaruokaa', 'ruokala', '!vieastiat', 'Viemme astiat pois.'], ['vehicles/bus', 'bussi', 'c:buss', 'Käytämme turvavyötä.'], ['!kryssfelt', 'suojatie', '6:tv-regarde', 'Katsomme joka suuntaan.']];
      const q = [['”Palauta lainat ajoissa.”', 'kirjastossa', ['metsässä', 'liikuntasalissa']], ['”Peseydy, ennen kuin menet altaaseen.”', 'uimahallissa', ['kirjastossa', 'bussissa']], ['”Kiinnitä vyö, nyt lähdetään.”', 'bussissa', ['metsässä', 'kirjastossa']], ['”Ota sen verran kuin jaksat syödä.”', 'ruokalassa', ['uimahallissa', 'pihalla']], ['”Pysähdy ja katso, ennen kuin astut tielle.”', 'suojatien edessä', ['ruokalassa', 'kirjastossa']]];
      const w = [['Miksi peseydymme ennen uimista?', 'Vesi pysyy puhtaana.', ['Vesi lämpenee nopeammin.', 'Opimme sukeltamaan paremmin.']], ['Miksi puhumme kirjastossa hiljaa?', 'Muut saavat lukea rauhassa.', ['Kirjoja on silloin enemmän.', 'Kirjasto menee kiinni.']], ['Miksi käytämme bussissa turvavyötä?', 'Se suojaa, jos bussi jarruttaa.', ['Bussi kulkee sen avulla nopeammin.', 'Istuin pysyy silloin lämpimänä.']]];
      if (lv === 1) return [c.relie('Mikä sääntö sopii paikkaan? Yhdistä viivalla.', R, 4, { min: 70, max: 84, lw: 262, rw: 320 }), c.dessine('Piirrä paikka ja sen sääntö.', '', { min: 160, max: 280 })];
      if (lv === 2) return [c.relie('Mikä sääntö sopii paikkaan? Yhdistä viivalla.', R, 5, { min: 60, max: 72, lw: 230, rw: 320 }), c.q('Missä lapset ovat? Rastita.', q, 2)];
      return [c.q('Missä lapset ovat? Rastita.', q, 2), c.q('Miksi sääntö on tehty? Rastita.', w, 2, { stack: true }), c.ecris(`Kirjoita sääntö, joka sopii ${c.un(['koulun pihalle', 'naulakolle', 'liikuntasaliin', 'metsäretkelle', 'omaan luokkaan'])}.`, 1, 'Täällä')];
    } });

  P.push({ id: 'G1-836', per: 1, title: 'Uusi kaveri ja sovinnon taito', but: 'Löytää sanoja, joilla pääsee mukaan leikkiin ja sopii riidan.',
    ins: ['Onko se ystävällistä? Ympyröi. Piirrä itsesi ja kaveri välitunnilla.', 'Mitä voit sanoa tai tehdä? Rastita. Kirjoita 1, 2, 3 ja 4.', 'Auttaako se sopimaan? Ympyröi. Mitä voit sanoa? Rastita. Kirjoita.'],
    how: 'Harjoitelkaa piirissä: ”Saanko tulla mukaan?” ”Anteeksi.” ”Aloitetaanko alusta?” Parit esittävät pienen riidan ja keksivät lopun, joka sopii molemmille.',
    know: 'Kaikkien kanssa ei tarvitse olla paras kaveri, mutta kaikille voi olla ystävällinen. Mukaan pyytäminen on monelle vaikeaa. Joillakin pihoilla on kaveripenkki: siihen istuva toivoo leikkiseuraa.',
    safe: 'Huomatkaa lapsi, joka on usein yksin. Älkää pyytäkö häntä kertomaan siitä luokan edessä.',
    lv: (lv, c) => {
      const ja = [['k:bjuder', '”Tule sinäkin mukaan!”'], ['k:trostar', '”Onko kaikki hyvin?”'], ['k:hjalpupp', '”Autanko sinut ylös?”'], ['k:fraga', '”Saanko tulla mukaan?”'], ['k:delar', '”Käytetään samoja kyniä.”']], ei = [['k:skrattar', '”Hähää, sinä itket!”'], ['k:knuffar', '”Mene pois siitä!”'], ['k:river', '”Tornisi on ruma.”'], ['6:sol-tire', '”Anna tänne, se on minun!”'], ['k:ensam', '”Et saa tulla mukaan.”']];
      const S = [['k:b1', 'Lapset riitelevät keinusta.', 'riita'], ['k:b2', 'He pysähtyvät.', 'seis'], ['k:b3', 'He puhuvat asiasta.', 'puhuvat'], ['k:b6', 'He keinuvat vuorotellen.', 'vuorotellen']];
      const q = [['Haluat mukaan leikkiin. Mitä sanot?', 'Saanko tulla mukaan?', ['Minä rikon teidän leikkinne!', 'Te olette tyhmiä.']], ['Tönäisit kaveria vahingossa. Mitä sanot?', 'Anteeksi! Sattuiko sinuun?', ['Se oli sinun vikasi.', 'Et saa itkeä.']], ['Joku on välitunnilla yksin. Mitä teet?', 'Kysyn, lähteekö hän leikkimään.', ['Kävelen kauempaa ohi.', 'Osoitan häntä ja nauran.']], ['Olitte riidassa. Mitä voit sanoa?', 'Aloitetaanko alusta?', ['En puhu sinulle enää ikinä.', 'Minä voitin, sinä hävisit.']]];
      const jar = c.ordre('Mitä tapahtuu ensin? Kirjoita 1, 2, 3 ja 4.', S, { cols: 4, min: 150, max: 180 });
      if (lv === 1) return [c.vf('Onko se ystävällistä? Rastita.', ja, ei, 4, { labels: KE, min: 64, max: 84 }), c.dessine('Piirrä itsesi ja kaveri välitunnilla.', '', { min: 180, max: 300 })];
      if (lv === 2) return [c.q('Mitä voit sanoa tai tehdä? Rastita.', q, 3, { stack: true }), jar];
      return [c.vf('Auttaako se sopimaan riidan? Rastita.', [], [], 4, { labels: KE, min: 42, max: 54 }), c.q('Mitä voit sanoa tai tehdä? Rastita.', q, 2, { stack: true }), c.ecris('Kirjoita jotakin mukavaa luokkakaverille.', 1, 'Pidän siitä, kun')];
    } });

  P.push({ id: 'G1-837', per: 1, title: 'Opimme eri tavoin', but: 'Kertoa, mikä auttaa minua ja muita oppimaan uutta.',
    ins: ['Mikä auttaa? Yhdistä viivalla. Mikä auttaa sinua? Rastita.', 'Mikä auttaa? Yhdistä viivalla. Mikä auttaa sinua? Rastita. Piirrä.', 'Mikä voi auttaa? Rastita. Mikä auttaa sinua? Rastita ja kirjoita.'],
    how: 'Esitelkää luokan apuvälineet: kuulosuojaimet, äänikirja, suurennuslasi ja taukokortti. Kaikki saavat kokeilla. Silloin on tavallista käyttää sitä, mitä tarvitsee.',
    know: 'Joku tarvitsee hiljaisuutta, joku lisäaikaa, joku kuulolaitteen ja joku liikettä. Suomea vasta opetteleva hyötyy kuvista ja rauhallisesta puheesta. Apuväline on kuin silmälasit: sen avulla pääsee mukaan.',
    safe: 'Älkää käyttäkö esimerkkeinä luokan lapsia. Kenenkään ei tarvitse kertoa, mikä on vaikeaa.',
    lv: (lv, c) => {
      const R = [['!stoy', 'Luokassa on kova melu.', 'w:horselkapor', 'kuulo\u00ADsuojaimet'], ['!smaabok', 'Kirjaimet ovat pieniä.', 'o:lupp', 'suurennuslasi'], ['!uroligstol', 'On vaikea istua paikallaan.', '!tauko', 'pieni tauko'], ['!langtekst', 'Teksti on pitkä.', 'w:ljudbok', 'äänikirja']].map((x) => [...x, x[1], x[3]]);
      const H = [['w:horselkapor', 'kun on hiljaista'], ['w:ljudbok', 'kun kuuntelen'], ['!tauko', 'kun saan liikkua'], ['!lesesammen', 'kun teen kaverin kanssa'], ['c:handupp', 'kun kysyn opettajalta']];
      const q = [['Saara käyttää kuulolaitetta. Mikä auttaa häntä?', 'Puhuja katsoo häneen päin.', ['Puhuja seisoo hänen takanaan.', 'Kaikki puhuvat yhtä aikaa.']], ['Leo kirjoittaa hitaasti. Mikä auttaa häntä?', 'Hän saan lisäaikaa.', ['Kaikki hoputtavat häntä.', 'Hänen työnsä otetaan pois.']], ['Mira ei ymmärrä tehtävää. Mikä auttaa häntä?', 'Hän kysyy uudelleen.', ['Hän piilottaa paperin.', 'Hän esittää, että osaa.']], ['Uusi oppilas opettelee vielä suomea. Mikä auttaa häntä?', 'Hän näkee sanan ja kuvan yhdessä.', ['Hänelle puhutaan hyvin nopeasti.', 'Hänet jätetään yksin.']], ['Helmi kulkee pyörätuolilla. Mikä auttaa häntä?', 'Tavarat eivät ole kulkutiellä.', ['Luokan ovi pidetään kiinni.', 'Reput jätetään lattialle.']]];
      q[1][1] = 'Hän saa lisäaikaa.';
      const mina = (n, a, b) => c.liste('Mikä auttaa sinua oppimaan? Voit rastittaa monta.', c.prends(H, n), { cols: 2, min: a, max: b });
      if (lv === 1) return [c.relie('Mikä auttaa? Yhdistä viivalla.', R, 3, { min: 82, max: 104, lw: 320, rw: 260 }), mina(4, 72, 104)];
      if (lv === 2) return [c.relie('Mikä auttaa? Yhdistä viivalla.', R, 4, { min: 66, max: 82, lw: 320, rw: 260 }), mina(4, 62, 78), c.dessine('Piirrä, missä opit parhaiten.', '', { min: 88, max: 200 })];
      return [c.q('Mikä voi auttaa? Rastita.', q, 2, { stack: true }), mina(4, 60, 84), c.ecris('Milloin opit parhaiten?', 1, 'Opin parhaiten, kun')];
    } });

  P.push({ id: 'G1-773', per: 1, title: 'Luokkakokous ja oppilaskunta', but: 'Laskea ääniä ja ymmärtää, miten luokka päättää yhdessä.',
    ins: ['Laske äänet ja kirjoita luku. Mikä voitti? Rastita. Piirrä ehdotuksesi.', 'Laske äänet ja kirjoita luku. Rastita. Kirjoita O (oikein) tai V (väärin).', 'Laske äänet. Rastita. Kirjoita oma ehdotuksesi ja syy.'],
    how: 'Pitäkää oikea luokkakokous asiasta, josta lapset todella saavat päättää, esimerkiksi perjantain leikistä. Valitkaa puheenjohtaja. Jokaisella on yksi ääni. Laskekaa äänet ääneen yhdessä.',
    know: 'Lapsella on oikeus kertoa mielipiteensä. Jokaisessa koulussa on oppilaskunta, johon kaikki oppilaat kuuluvat. Äänestyksessä enemmistö voittaa, mutta myös muita kuunnellaan.',
    lv: (lv, c) => {
      const ALT = [['k:fotboll', 'jalkapallo'], ['P:sjunger', 'laulu'], ['k:bygger', 'rakentelu'], ['c:skog', 'metsäretki'], ['P:malarbord', 'maalaus']];
      const v = c.prends(ALT, 3), t = [[[5, 3, 6], [3, 6, 4], [6, 2, 5], [2, 5, 4], [6, 4, 3]], [[7, 4, 8], [5, 8, 6], [8, 3, 6], [3, 7, 5], [8, 6, 4]], [[5, 1, 3], [1, 6, 3], [2, 5, 1], [6, 2, 1], [1, 2, 4]]][lv - 1][(c.no - 1) % 5], paras = v[t.indexOf(Math.max(...t))][1], muut = v.map((x) => x[1]).filter((x) => x !== paras);
      const tab = c.art('Yksi viiva on yksi ääni. Laske ja kirjoita luku.', (px) => require('./_no-world-1-art3.js').stemmer(K, v.map((x, i) => [c.fig(x[0]), x[1], t[i]]), px), { min: 210, max: 270, key: v.map((x, i) => `${x[1]} ${t[i]}`).join(' · '), words: [v.map((x) => x[1]).join(), t.join()], wt: 1 });
      const o = muut.slice(), r = c.no % 3; o.splice(r, 0, paras); const vah = v[t.indexOf(Math.min(...t))][1], o2 = v.map((x) => x[1]).filter((x) => x !== vah), r2 = (c.no + 1) % 3; o2.splice(r2, 0, vah);
      const kys = K.ask('Katso ääniä ja rastita.', [{ q: 'Mikä sai eniten ääniä?', o, r }].concat(lv > 1 ? [{ q: 'Mikä sai vähiten ääniä?', o: o2, r: r2 }] : []), {});
      const yht = t.reduce((x, y) => x + y, 0), ero = Math.max(...t) - Math.min(...t), luvut = (a, w, k) => { const x = w.map(String), rr = (c.no + k) % 3; x.splice(rr, 0, String(a)); return { o: x, r: rr }; };
      const kys3 = K.ask('Laske ja rastita.', [{ q: 'Montako ääntä annettiin yhteensä?', ...luvut(yht, [yht - 2, yht === 10 ? 9 : yht + 1], 0) }, { q: `Montako ääntä enemmän ${paras} sai kuin ${vah}?`, ...luvut(ero, [ero + 2, ero - 1], 2) }]);
      const s = ['Jokaisella on yksi ääni.', 'Luokkakokouksessa saa olla eri mieltä.', 'Eniten ääniä saanut ehdotus voittaa.', 'Jokainen saa ehdottaa.'], u = ['Vanhin oppilas saa kaksi ääntä.', 'Vain opettaja saa äänestää.', 'Luokan pisin oppilas valitsee voittajan.', 'Kovimmin huutava päättää asian.'];
      if (lv === 1) return [tab, kys, c.dessine('Mitä sinä haluaisit tehdä perjantaina? Piirrä ehdotuksesi.', '', { min: 180, max: 300 })];
      if (lv === 2) return [tab, kys, c.vf('Oikein vai väärin? Rastita.', s, u, 3, { min: 42, max: 54 })];
      return [tab, kys3, c.ecris('Kirjoita oma ehdotuksesi ja kerro syy.', 3, 'Ehdotan')];
    } });

  P.push({ id: 'G1-654', replaces: true, per: 1, title: 'Reilu, rehellinen ja auttavainen', but: 'Tunnistaa reilun, rehellisen ja auttavaisen teon.',
    ins: ['Onko se hyvä tapa toimia? Ympyröi. Piirrä, kun autoit jotakuta.', 'Mikä sana sopii? Yhdistä viivalla. Mitä teet? Rastita.', 'Mikä sana sopii? Kirjoita. Mitä teet? Rastita. Kirjoita itsestäsi.'],
    how: 'Lukekaa tilanne ja pysähtykää ennen loppua. Kysykää: Mitä lapsi voi tehdä? Miltä se tuntuu toisesta? Valitkaa yksi sana, jota luokka harjoittelee koko viikon.',
    know: 'Reilua ei aina ole se, että kaikki saavat saman verran. Lapsi, jonka jalka on kipsissä, saa käyttää hissiä. Kaikki tekevät virheitä. Silloin voi kertoa totuuden ja yrittää hyvittää asian.',
    lv: (lv, c) => {
      const ja = [['k:hjalpupp', 'Autan kaverin ylös.'], ['k:delar', 'Annan toisen käyttää kyniäni.'], ['k:b6', 'Vuorottelen keinussa.'], ['!lommebokgi', 'Palautan lompakon.'], ['k:trostar', 'Lohdutan kaveria.']], ei = [['k:knuffar', 'Tönin muita jonossa.'], ['6:sol-cache', 'Piilotan toisen tavarat.'], ['k:skrattar', 'Nauran toiselle.'], ['k:river', 'Rikon toisen rakennuksen.']];
      const R = [['!lommebokgi', 'Lapsi palauttaa lompakon.', '', 'rehellinen'], ['k:hjalpupp', 'Lapsi nostaa kaatuneen kaverin pystyyn.', '', 'auttavainen'], ['k:b6', 'Lapset vuorottelevat keinussa.', '', 'reilu']];
      const q = [['Pallosi rikkoo ikkunan. Kukaan ei nähnyt. Mikä on rehellistä?', 'Kerron, että minä rikoin sen.', ['Sanon, että tuuli rikkoi sen.', 'Juoksen heti kotiin.']], ['Uusi oppilas ei löydä naulakkoa. Miten autat?', 'Näytän, missä se on.', ['Sanon: ”Etsi itse.”', 'Nauran hänelle.']], ['Kaikki haluavat keinua. Mikä on reilua?', 'Keinumme vuorotellen.', ['Vahvin saa päättää.', 'Kovimmin huutava saa keinun.']], ['Saat kaupassa liikaa rahaa takaisin. Mikä on rehellistä?', 'Annan liiat rahat takaisin.', ['Piilotan rahat taskuun.', 'Ostan heti jäätelön.']]];
      const lause = [['!lommebokgi', 'Joku palauttaa lompakon. Hän on', 'rehellinen'], ['k:hjalpupp', 'Joku nostaa kaverin ylös. Hän on', 'auttavainen'], ['k:b6', 'Joku antaa vuoron toiselle. Hän on', 'reilu']];
      if (lv === 1) return [c.vf('Onko se hyvä tapa toimia? Rastita.', ja, ei, 4, { labels: KE, min: 66, max: 84 }), c.dessine('Piirrä, kun autoit jotakuta.', '', { min: 190, max: 300 })];
      if (lv === 2) return [c.relie('Mikä sana sopii? Yhdistä viivalla.', R, 3, { min: 74, max: 90, lw: 370, rw: 210 }), c.q('Mitä teet? Rastita.', q, 2, { stack: true })];
      return [c.mots('Mikä sana sopii? Kirjoita.', lause, 3, { min: 62, max: 78 }), c.q('Mitä teet? Rastita.', q, 1, { stack: true }), c.ecris('Milloin sinä autoit jotakuta?', 2, 'Autoin')];
    } });

  const OIK = [['k:kram', 'Saan syliä ja rakkautta.', 'rakkaus'], ['su/recht-bildung', 'Saan käydä koulua.', 'koulu'], ['su/recht-spiel', 'Saan leikkiä ja levätä.', 'leikki'], ['su/recht-mitbestimmung', 'Saan sanoa mielipiteeni.', 'mielipide'], ['su/recht-schutz', 'Kukaan ei saa satuttaa minua.', 'suojelu'], ['k:hemmasjuk', 'Saan hoitoa, kun olen sairas.', 'hoito']];
  P.push({ id: 'G1-043', slug: 'rights-of-every-child', type: 'science-match', point: '1:rights-of-the-child-week', strand: 'Civics — Rights', skillEn: 'Match rights of the child to pictures and tell a right from a wish.', en: ['Rights of the Child: What Belongs to Everyone?', 'Which right is it? Draw a line. Draw a right that matters to you.', 'Which right is it? Draw a line. Is it a right or a wish? Check.', 'Is it a right or a wish? Check. What do you do? Check. Write.'],
    per: 2, title: 'Lapsen oikeudet: mikä kuuluu jokaiselle?', but: 'Tunnistaa lapsen oikeuksia ja erottaa oikeuden toiveesta.',
    ins: ['Mikä oikeus se on? Yhdistä viivalla. Piirrä yksi oikeus.', 'Mikä oikeus se on? Yhdistä viivalla. Oikeus vai toive? Rastita.', 'Oikeus vai toive? Rastita. Mikä on totta? Rastita. Kirjoita.'],
    how: 'Lapsen oikeuksien päivä on 20. marraskuuta. Lukekaa oikeudet ääneen ja etsikää jokaiselle esimerkki koulupäivästä. Miettikää, mikä oikeus toteutuu omassa luokassa hyvin.',
    know: 'YK:n yleissopimus lapsen oikeuksista hyväksyttiin vuonna 1989. Oikeudet kuuluvat jokaiselle alle 18-vuotiaalle. Oikeutta ei tarvitse ansaita, eikä sitä menetä, vaikka tekisi väärin.',
    safe: 'Aihe voi tuoda mieleen vaikean asian. Jos lapsi kertoo, ettei jokin oikeus toteudu, kuunnelkaa ja viekää asia eteenpäin. Lasten ja nuorten puhelin on 116 111. Se ei ole auki yöllä. Hädässä soitetaan 112.',
    lv: (lv, c) => {
      const R = OIK.map(([a, t, s]) => [a, '', '', t, s, s]), oi = lv === 3 ? ['Saan nimen, kun synnyn.', 'Saan asua turvallisessa kodissa.', 'Saan tietää asioista, jotka koskevat minua.', 'Saan levätä, kun olen väsynyt.', 'Saan sanoa mielipiteeni, kun asia koskee minua.'] : ['Saan ruokaa joka päivä.', 'Saan puhua omaa äidinkieltäni.', 'Saan juoda puhdasta vettä.', 'Saan apua, jos olen vaarassa.', 'Saan tavata kavereita.'], to = lv === 3 ? ['Saan tabletin syntymäpäivänä.', 'Saan syödä pizzaa joka ilta.', 'Saan jättää läksyt tekemättä.', 'Saan koiranpennun.', 'Saan lentää kuuhun.'] : ['Saan uuden puhelimen.', 'Saan karkkia joka päivä.', 'Saan oman ponin.', 'Saan valvoa koko yön.', 'Saan mennä huvipuistoon.'];
      const ot = (n, a, b) => c.tri('Onko se oikeus vai toive? Rastita.', ['oikeus', 'toive'], [oi.map((t) => ['', t]), to.map((t) => ['', t])], n, { min: a, max: b, colW: 84 });
      const q = [['Kenellä on lapsen oikeudet?', 'jokaisella lapsella', ['vain kilteillä lapsilla', 'vain koululaisilla']], ['Aatu teki väärin. Mitä hänen oikeuksilleen tapahtuu?', 'Hänellä on ne yhä.', ['Hän menettää ne.', 'Hän saa ne takaisin aikuisena.']], ['Kuka huolehtii siitä, että oikeudet toteutuvat?', 'aikuiset', ['lapset yksin', 'ei kukaan']], ['Mihin lapsella on oikeus, kun hän on väsynyt?', 'lepoon', ['lahjaan', 'omaan puhelimeen']]];
      if (lv === 1) return [c.relie('Mikä oikeus se on? Yhdistä viivalla.', R, 4, { min: 78, max: 100, lw: 180, rw: 340 }), c.dessine('Mikä oikeus on sinulle tärkeä? Piirrä.', '', { min: 170, max: 280 })];
      if (lv === 2) return [c.relie('Mikä oikeus se on? Yhdistä viivalla.', R, 5, { min: 64, max: 76, lw: 180, rw: 340 }), ot(3, 42, 50)];
      return [ot(4, 42, 56), c.q('Mikä on totta? Rastita.', q, 1), c.ecris('Kirjoita virke loppuun. Kirjoita myös toinen oikeus.', 2, 'Jokaisella lapsella on oikeus')];
    } });

  /* ---------------------------------------------------------------- perhe ja vanha aika */
  P.push({ id: 'G1-756', per: 2, title: 'Oma aikajanani vauvasta koululaiseksi', but: 'Järjestää elämän tapahtumia aikajanalle.',
    ins: ['Mitä lapsen elämässä tapahtui ensin? Kirjoita 1, 2 ja 3. Piirrä itsesi.', 'Mitä tapahtui ensin? Kirjoita 1–5. Piirrä oma aikajanasi.', 'Lue iät ja kirjoita 1–5. Tee oma aikajana. Kirjoita jostakin muistosta.'],
    how: 'Ripustakaa seinälle naru ja siihen luvut 0–7. Lapset ripustavat piirroksiaan oikeisiin kohtiin. Kertokaa jokin muisto omasta kouluajastanne.',
    know: 'Aikajana kulkee vanhimmasta tapahtumasta uusimpaan. Lapset oppivat kävelemään ja puhumaan eri aikoina, ja se on aivan tavallista. Harva muistaa mitään ajalta ennen kolmatta ikävuottaan.',
    safe: 'Kaikki lapset eivät tiedä vauva-ajastaan, esimerkiksi sijoitettu tai adoptoitu lapsi tai lapsi, joka on muuttanut. Aikajana voi alkaa mistä tahansa asiasta, jonka lapsi tietää. Vauvakuvia ei vaadita.',
    lv: (lv, c) => {
      const S = [['6:age-bebe', 'Elli syntyy.', 'syntyy'], ['6:age-marche', 'Elli oppii kävelemään.', 'kävelee'], ['P:forskola', 'Elli on päiväkodissa.', 'päiväkoti'], ['!koulunalku', 'Elli aloittaa koulun.', 'koulu']], S5 = [S[0], ['6:age-quatrepattes', 'Elli konttaa.', 'konttaa'], ...S.slice(1)];
      // copies 2 and 4: another child, other events
      const onni = c.no % 2 === 0, KUKA = onni ? 'Iidan' : 'Ellin', kolme = onni ? [['6:age-quatrepattes', 'Iida konttaa.', 'konttaa'], ['6:age-marche', 'Iida oppii kävelemään.', 'kävelee'], ['k:cyklar', 'Iida oppii pyöräilemään.', 'pyöräilee']] : [S[0], S[2], S[3]];
      const viisi = onni ? [['6:age-bebe', 'Iida syntyy.', 'syntyy'], ['6:age-marche', 'Iida oppii kävelemään.', 'kävelee'], ['P:forskola', 'Iida aloittaa esikoulun.', 'esikoulu'], ['!koulunalku', 'Iida aloittaa 1. luokan.', 'koulu'], ['!lesesammen', 'Iida lukee koulussa kaverille.', 'lukee']] : S5;
      const iat = onni ? [['6:age-marche', 'Iida oppi kävelemään 1-vuotiaana.', 'käveli'], ['6:age-bebe', 'Pikkusisko syntyi, kun Iida oli 2-vuotias.', 'pikkusisko'], ['P:forskola', 'Iida aloitti päiväkodin 4-vuotiaana.', 'päiväkoti'], ['k:cyklar', 'Iida oppi pyöräilemään 6-vuotiaana.', 'pyöräili'], ['!koulunalku', 'Iida aloitti koulun 7-vuotiaana.', 'koulu']] : null;
      const tl = (h, L, a, b) => c.grand(h, 'aikajana', [660, 220], () => D.aikajana(L), { min: a, max: b, key: 'lapsen omat tapahtumat' });
      if (lv === 1) return [c.ordre(`Tämä on ${KUKA} elämä. Mitä tapahtui ensin? Kirjoita 1, 2 ja 3.`, kolme, { max: 230 }), c.dessine('Piirrä itsesi.', ['pienempänä', 'nyt'], { min: 220, max: 320 })];
      if (lv === 2) return [c.etapes(`Tämä on ${KUKA} elämä. Mitä tapahtui ensin? Kirjoita 1–5.`, viisi, { min: 62, max: 68 }), tl(c.vaih(['Piirrä omalle aikajanallesi kolme asiaa.', 'Piirrä kolme asiaa, jotka olet oppinut.', 'Piirrä kolme lelua, joilla olet leikkinyt.', 'Piirrä kolme hauskaa asiaa elämästäsi.', 'Piirrä kolme kuvaa siitä, miten olet kasvanut.']), ['ensin', 'sitten', 'nyt'], 200, 226)];
      return [c.etapes(`Lue, minkä ikäinen ${onni ? 'Iida' : 'Elli'} oli. Mitä tapahtui ensin? Kirjoita 1–5.`, iat || [['6:age-marche', 'Elli oppi kävelemään 1-vuotiaana.', 'käveli'], ['P:forskola', 'Elli aloitti päiväkodin 3-vuotiaana.', 'päiväkoti'], ['6:age-bebe', 'Pikkuveli syntyi, kun Elli oli 4-vuotias.', 'pikkuveli'], ['k:cyklar', 'Elli oppi pyöräilemään 5-vuotiaana.', 'pyöräili'], ['!koulunalku', 'Elli aloitti koulun 7-vuotiaana.', 'koulu']], { min: 62, max: 63 }), tl('Tee oma aikajana. Kirjoita, minkä ikäinen olit.', ['', '', '', ''], 158, 226), c.ecris('Kerro jostakin, minkä muistat.', 1, 'Muistan')];
    } });

  P.push({ id: 'G1-846', per: 2, title: 'Perheet ovat erilaisia', but: 'Kertoa, että perheitä on erilaisia ja kaikissa välitetään.',
    ins: ['Mikä perhe se on? Yhdistä viivalla. Piirrä sinulle tärkeitä ihmisiä.', 'Mitä jokainen lapsi tarvitsee? Rastita. Lue tekstit. Rastita. Piirrä.', 'Lue kahdesta lapsesta. Rastita. Kirjoita kokonaisia virkkeitä.'],
    how: 'Lukekaa teksti kahdesti. Kysykää: Mikä on samaa? Mikä on erilaista? Lapset kertovat omasta perheestään vain sen, minkä haluavat.',
    know: 'Perheessä voi olla yksi tai kaksi vanhempaa, kaksi äitiä tai kaksi isää, äiti- tai isäpuoli, isovanhempia tai sijaisvanhempia. Lapsella voi olla kaksi kotia. Yhdessäkin perheessä voidaan puhua montaa kieltä.',
    safe: 'Yksikään tapa ei ole toista parempi. Älkää vertailko asuntoja tai lahjoja. Lapsi, joka ei halua piirtää perhettään, saa piirtää muita tärkeitä ihmisiä tai eläimiä.',
    lv: (lv, c) => {
      const R = [['f:tvamammor', 'kaksi äitiä ja kaksi lasta'], ['f:tvapappor', 'kaksi isää ja yksi lapsi'], ['1:grandsparents', 'mummo, ukki ja lapsi'], ['f:pappa', 'isä ja kaksi lasta'], ['f:mamma', 'äiti ja yksi lapsi'], ['f:mammapappa', 'äiti, isä ja kaksi lasta']].map(([a, t]) => [a, '', '', t, t, t]);
      const ja = [['P:lunch', 'ruokaa'], ['clothing/t-shirt', 'vaatteita'], ['k:sover', 'unta'], ['k:kram', 'huolenpitoa'], ['k:hemmasjuk', 'hoitoa sairaana']], ei = [['su/platt-tv', 'iso televisio'], ['toys/kite', 'leija'], ['At the Supermarket/candy', 'karkkeja'], ['1:smartphone', 'uusi puhelin']];
      const les = c.lis('', c.no % 2 ? ['Veera asuu äidin kanssa kerrostalossa. Tiistaisin ukki laittaa päivällistä.', 'Joonaksella on kaksi kotia. Isän luona puhutaan suomea, äidin luona arabiaa.'] : ['Veera asuu mummon ja ukin luona. Iltaisin mummo lukee hänelle kirjaa.', 'Joonaksella on kaksi äitiä ja pikkuveli. Lauantaisin he siivoavat ja saunovat.'], '');
      const q = c.no % 2 ? [['Kuka laittaa Veeran luona päivällistä tiistaisin?', 'ukki', ['äiti', 'mummo']], ['Montako kotia Joonaksella on?', 'kaksi', ['yksi', 'kolme']], ['Mitä kieltä puhutaan Joonaksen äidin luona?', 'arabiaa', ['suomea', 'ruotsia']]] : [['Kuka lukee Veeralle iltaisin?', 'mummo', ['ukki', 'äiti']], ['Milloin Joonaksen perhe siivoaa?', 'lauantaisin', ['sunnuntaisin', 'maanantaisin']], ['Kuinka monta äitiä Joonaksella on?', 'kaksi', ['yksi', 'ei yhtään']]];
      const nelja = c.coche('Mitä jokainen lapsi tarvitsee? Rastita kaksi.', ja, ei, 2, 2, { cols: 4, min: 130, max: 170 });
      if (lv === 1) return [c.relie('Mikä perhe se on? Yhdistä viivalla.', R, 4, { min: 80, max: 102, lw: 190, rw: 350 }), c.dessine('Piirrä ihmisiä, jotka ovat sinulle tärkeitä.', '', { min: 170, max: 300 })];
      if (lv === 2) return [nelja, les, c.q('Lue ja rastita.', q, 1), c.dessine('Piirrä, mitä teette yhdessä kotona.', '', { min: 96, max: 220 })];
      const les3 = c.lis('', c.no % 2 ? ['Aino asuu isän kanssa rivitalossa. Isoveli opiskelee toisessa kaupungissa ja tulee kotiin viikonloppuna.', 'Samir asuu äidin ja isäpuolen kanssa. Kesällä hän on kaksi viikkoa isän luona meren rannalla.'] : ['Elsa asuu sijaisvanhempien luona maalla. Perheessä on yhteensä viisi lasta ja koira.', 'Omarin äiti on joskus yöllä töissä. Silloin isoäiti nukkuu heillä ja keittää aamulla puuron.'], '');
      return [les3, c.q('Lue ja rastita.', TASO3['G1-846'][c.no % 2 ? 'A' : 'B'], 2), c.ecris('Mitä teette yhdessä kotona?', 3, 'Kotona me')];
    } });

  P.push({ id: 'G1-657', replaces: true, per: 2, title: 'Haastattelen: millaista oli ennen?', but: 'Keksiä kysymyksiä ja haastatella ihmistä, joka on elänyt kauan.',
    ins: ['Kuka muistaa vanhoja aikoja? Rastita. Valitse kysymys. Piirrä vastaus.', 'Kertooko vastaus vanhasta ajasta? Ympyröi. Valitse kysymys. Piirrä.', 'Kertooko vastaus vanhasta ajasta? Ympyröi. Kirjoita kysymys. Piirrä vastaus.'],
    how: 'Kutsukaa vieraaksi isovanhempi, naapuri tai koulun entinen työntekijä. Harjoitelkaa kysymyksiä etukäteen. Yksi lapsi kysyy, muut kuuntelevat. Lopuksi kiitetään.',
    know: 'Ihmisen kertomus omasta elämästään on tietoa menneestä ajasta. Kaksi ihmistä voi muistaa saman asian eri tavalla. Kuvat ja esineet auttavat muistamaan.',
    safe: 'Haastateltavan ei tarvitse olla sukulainen: kaikilla lapsilla ei ole isovanhempia lähellä. Joillakin on raskaita muistoja, ja kysymykseen saa jättää vastaamatta.',
    lv: (lv, c) => {
      const Q = [['1:billes', 'Mitä leikit?'], ['1:pupitre', 'Millainen koulu oli?'], ['o:grot', 'Mitä söitte?'], ['beach/sandcastle', 'Mitä teit kesällä?'], ['!avis', 'Mistä luit uutisia?'], ['!puusukset', 'Mitä teit talvella?']];
      const hy = ['Mitä leikit, kun olit pieni?', 'Miten kuljit kouluun?', 'Mitä ruokaa teillä syötiin?', 'Millaisia talvet olivat?'], hu = ['Onko nimesi Maija?', 'Mitä kello on nyt?', 'Mitä ostat kaupasta huomenna?', 'Pidätkö minun piirroksestani?'];
      const val = (n) => c.choix('Minkä kysymyksen haluat esittää? Rastita.', c.prends(Q, n), { cols: 3, max: 160 });
      if (lv === 1) return [c.coche('Kuka muistaa vanhoja aikoja? Rastita yksi kuva.', [['1:grandsparents', 'mummo ja ukki'], ['!mormor', 'mummi']], [['6:age-bebe', 'vauva'], ['6:age-quatrepattes', 'pikkuveli']], 1, 2, { cols: 3, min: 130, max: 170 }), val(3), c.dessine('Piirrä, mitä sait tietää.', '', { min: 140, max: 250 })];
      if (lv === 2) return [c.vf('Kertooko vastaus vanhasta ajasta? Rastita.', hy, hu, 4, { labels: KE, min: 42, max: 52 }), val(3), c.dessine('Piirrä, mitä sait tietää.', '', { min: 130, max: 240 })];
      return [c.vf('Kertooko vastaus vanhasta ajasta? Rastita.', hy, hu, 4, { labels: KE, min: 42, max: 50 }), c.ecris('Kirjoita oma kysymys. Aloita sanalla Mitä, Miten tai Millainen.', 1, ''), c.ecris('Kirjoita vastaus, jonka sait.', 2, 'Vastaus oli'), c.dessine('Piirrä vastaus.', '', { min: 92, max: 160 })];
    } });

  P.push({ id: 'G1-658', replaces: true, per: 2, title: 'Koulu ja leikit ennen vanhaan', but: 'Verrata koulua ja leikkejä noin sata vuotta sitten ja nyt.',
    ins: ['Mitä koulussa oli ennen ja mitä on nyt? Rastita. Piirrä oma luokkasi.', 'Ennen vai nyt? Rastita. Mitä käytämme nyt? Yhdistä viivalla.', 'Yhdistä viivalla. Vain ennen vai myös nyt? Rastita. Kirjoita mielipiteesi.'],
    how: 'Kysykää kirjastosta tai museosta vanhaa kuvaa oman paikkakunnan koulusta. Pitäkää lyhyt oppitunti kuin ennen vanhaan ja hypätkää välitunnilla ruutua. Tehkää kävyistä ja tikuista käpylehmiä.',
    know: 'Noin vuonna 1930 oppilaat istuivat pulpeteissa rivissä, ja luokkaa lämmitettiin puilla. Oppivelvollisuuslaki tuli vuonna 1921. Maalla oli myös kiertokouluja: opettaja kulki kylästä kylään. Moni hiihti kouluun talvella.',
    lv: (lv, c) => {
      const en = [['1:ardoise', 'kivitaulu'], ['1:porteplume', 'kynä ja muste'], ['w:fotogen', 'öljylamppu'], ['1:poele', 'puu-uuni']], ny = [['su/tablet-klick', 'tabletti'], ['classroom/whiteboard', 'valkotaulu'], ['w:laptop', 'tietokone'], ['w:ljudbok', 'äänikirja']];
      const R = [['1:porteplume', 'kynä ja muste', '!kulepenn', 'kuulakärkikynä'], ['1:poele', 'puu-uuni', 'around the house/heater', 'patteri'], ['1:ardoise', 'kivitaulu', 'classroom/notebook', 'vihko'], ['!puusukset', 'sukset koulutiellä', 'vehicles/bus', 'koulubussi'], ['!kapylehma', 'käpylehmä', 'toys/teddy_bear', 'pehmolelu']].map((x) => [...x, x[1], x[3]]);
      const my = ['Lapset opettelevat lukemaan.', 'Lapset leikkivät välitunnilla.', 'Luokassa on opettaja.', 'Lapset laskevat.'], va = ['Lapset kirjoittavat kivitauluun.', 'Lapset kastavat kynän musteeseen.', 'Opettaja lämmittää luokan puilla.', 'Kylään tulee kiertokoulu.'];
      const tri = (n, a, b) => c.tri('Mitä koulussa oli ennen ja mitä on nyt? Rastita.', ['ennen', 'nyt'], [en, ny], n, { min: a, max: b });
      if (lv === 1) return [tri(4, 66, 88), c.dessine('Piirrä oma luokkasi.', '', { min: 190, max: 300 })];
      if (lv === 2) return [tri(4, 56, 66), c.relie('Mitä käytämme nyt sen tilalla? Yhdistä viivalla.', R, 4, { min: 60, max: 74, lw: 270, rw: 270 })];
      return [c.relie('Mitä käytämme nyt sen tilalla? Yhdistä viivalla.', R, 3, { min: 52, max: 62, lw: 270, rw: 270 }), c.vf('Vain ennen vai myös nyt? Rastita.', my, va, 3, { labels: ['myös nyt', 'vain ennen'], min: 42, max: 48 }), c.ecris('Olisitko halunnut käydä koulua silloin? Miksi?', 1, '')];
    } });

  P.push({ id: 'G1-022', per: 2, title: 'Tupa sata vuotta sitten', but: 'Verrata sadan vuoden takaista kotia nykyiseen kotiin.',
    ins: ['Etsi esine tuvasta ja kirjoita kirjain. Mitä käytämme nyt? Yhdistä.', 'Etsi kuusi esinettä. Kirjoita kirjain. Mitä käytämme nyt? Yhdistä viivalla.', 'Kirjoita kirjain. Mihin sitä käytettiin? Kirjoita. Vastaa.'],
    how: 'Katsokaa kuvaa yhdessä ja nimetkää, minkä tunnistatte. Käykää kotiseutumuseossa, jos sellainen on lähellä, tai lainatkaa kirjastosta vanhoja kuvia.',
    know: 'Sata vuotta sitten useimmat suomalaiset asuivat maalla. Ruoka laitettiin puilla, vesi kannettiin kaivosta ja valo tuli öljylampusta. Lapset auttoivat kotitöissä. Saunassa käytiin yleensä lauantaisin.',
    safe: 'Kertokaa asiallisesti: monella on yhä mökillä kaivo, puuhella ja ulkohuussi.',
    lv: (lv, c) => {
      const T = { vedspis: ['w:vedspis', 'puuhella', 'w:spis', 'sähköliesi', 'Siinä laitettiin ruokaa.'], vattenhink: ['w:vattenhink', 'vesiämpäri', 'w:kran', 'hana', 'Siinä kannettiin vettä.'], fotogen: ['w:fotogen', 'öljylamppu', 'w:taklampa', 'kattolamppu', 'Se antoi valoa illalla.'], soffa: ['w:soffa', 'puusohva', 'w:sang', 'sänky', 'Siinä nukuttiin.'], tvattbalja: ['w:tvattbalja', 'pesusoikko', 'w:tvattmaskin', 'pesukone', 'Siinä pestiin vaatteita.'], utedass: ['w:utedass', 'ulkohuussi', 'w:toalett', 'vessa', 'Siellä käytiin pissalla.'] };
      const ids = Object.keys(T), use = lv === 1 ? c.prends(ids, 4) : lv === 3 ? c.prends(ids, 3) : ids, kir = c.melange('abcdef'.slice(0, use.length).split('')), L = Object.fromEntries(use.map((k, i) => [k, kir[i]]));
      const kuva = { ...c.art('Tällainen tupa saattoi olla sata vuotta sitten.', () => `<div style="display:flex;justify-content:center">${require('./_sv-world-1-art2.js').kitchen(lv === 3 ? 510 : 610, L)}</div>`, { min: lv === 3 ? 176 : 210, words: kir }), plain: true, kind: 'art' };
      const etsi = c.lettres('Etsi esine kuvasta. Kirjoita kirjain.', use.map((k) => [T[k][1], L[k]]), { cols: lv === 1 ? 2 : 3, min: 42, max: 52 });
      const R = ids.map((k) => [T[k][0], T[k][1], T[k][2], T[k][3], T[k][1], T[k][3]]), q = [['Mistä vesi haettiin?', 'kaivosta', ['hanasta', 'kaupasta']], ['Mikä valaisi tupaa illalla?', 'öljylamppu', ['kattolamppu', 'taskulamppu']], ['Mikä lämmitti tuvan?', 'puilla lämmitetty uuni', ['sähköpatteri', 'pesukone']], ['Missä vaatteet pestiin?', 'pesusoikossa', ['pesukoneessa', 'vessassa']]];
      const mih = [['w:vedspis', 'Puuhellalla laitettiin', 'ruokaa'], ['w:vattenhink', 'Ämpärissä kannettiin', 'vettä'], ['w:fotogen', 'Öljylamppu antoi', 'valoa'], ['w:tvattbalja', 'Pesusoikossa pestiin', 'vaatteita']];
      if (lv === 1) return [kuva, etsi, c.relie('Mitä käytämme nyt? Yhdistä viivalla.', R, 3, { min: 58, max: 76, lw: 250, rw: 250 })];
      if (lv === 2) return [kuva, etsi, c.relie('Mitä käytämme nyt? Yhdistä viivalla.', R, 3, { min: 52, max: 58, lw: 250, rw: 250 })];
      return [kuva, etsi, c.mots('Mihin sitä käytettiin? Kirjoita.', mih, 3, { min: 52, max: 60 }), c.ecris('Mitä haluaisit kokeilla tuvassa?', 1, 'Haluaisin')];
    } });

  /* ---------------------------------------------------------------- media ja raha */
  P.push({ id: 'G1-958', per: 2, title: 'Media minun päivässäni', but: 'Tunnistaa päivän mediat ja miettiä, milloin ruutu sopii.',
    ins: ['Luen, kuuntelen vai katson? Rastita. Piirrä, mitä teit tänään.', 'Mitä mediaa käytit eilen? Rastita. Sopiiko ruutu nyt? Ympyröi.', 'Sopiiko ruutu nyt? Ympyröi. Mikä sopii parhaiten? Rastita. Kirjoita sopimus.'],
    how: 'Luetelkaa yhdessä kaikki, mistä saatte tietoa, tarinoita tai musiikkia. Puhukaa ruudusta tuomitsematta. Keksikää yksi mukava tekeminen ilman ruutua ja kokeilkaa sitä välitunnilla.',
    know: 'Mediaa ovat kirjat, äänikirjat, lehdet, radio, televisio, puhelin ja tabletti. Uni, ulkoilu ja leikki tarvitsevat joka päivä aikaa. Kirkas ruutu juuri ennen nukkumaanmenoa voi vaikeuttaa nukahtamista.',
    safe: 'Perheillä on erilaisia sääntöjä, eikä kaikilla ole samoja laitteita. Kenenkään ei tarvitse kertoa, paljonko hän käyttää ruutua.',
    lv: (lv, c) => {
      const luen = [['classroom/book', 'kirja'], ['su/kinderzeitschrift', 'lastenlehti'], ['!avis', 'sanomalehti']], kuu = [['w:ljudbok', 'äänikirja'], ['su/radio', 'radio']], kat = [['around the house/television', 'televisio'], ['!filmlag', 'oma video']];
      const pj = [['!filmlag', 'Teemme yhdessä videota.'], ['!bestemorskjerm', 'Soitamme mummille.'], ['!fuglskjerm', 'Etsimme linnun nimeä.'], ['su/tablet-klick', 'Laskemme koulussa tabletilla.']], pn = [['6:tv-telephone', 'Ylitän tietä.'], ['k:sover', 'On aika nukkua.'], ['P:lunch', 'Syömme yhdessä.'], ['k:fotboll', 'Pelaamme pihalla jalkapalloa.']];
      const q = [['Menet kohta nukkumaan. Mikä sopii parhaiten?', 'kuunnella satua', ['pelata vielä yksi peli', 'katsoa pelottava elokuva']], ['Olet pelannut kauan, ja silmäsi ovat väsyneet. Mikä sopii?', 'lähteä ulos leikkimään', ['vaihtaa toiseen ruutuun', 'laittaa ruutu kirkkaammaksi']], ['Kaveri on kylässä. Mikä sopii parhaiten?', 'keksiä yhdessä tekemistä', ['pelata yksin', 'istua eri huoneissa']]];
      const kuv = (n, a, b) => c.vf('Sopiiko ruutu tähän hetkeen? Rastita.', pj, pn, n, { labels: KE, min: a, max: b });
      if (lv === 1) return [c.tri('Mitä sillä teet? Rastita.', ['luen', 'kuuntelen', 'katson'], [luen, kuu, kat], 4, { min: 64, max: 84, colW: 92 }), c.dessine('Mitä mediaa käytit tänään? Piirrä.', '', { min: 180, max: 300 })];
      if (lv === 2) return [c.ark('Mitä mediaa käytit eilen? Rastita.', [luen[0], kuu[0], kat[0], ['su/alypuhelin', 'puhelin']], ['aamulla', 'päivällä', 'illalla'], { min: 56, max: 64, key: 'lapsen omat rastit' }), kuv(4, 60, 72)];
      return [kuv(3, 58, 68), c.q('Mikä sopii parhaiten? Rastita.', q, 1, { stack: true }), c.ecris('Tee sopimus: milloin panet ruudun pois?', 3, 'Panen ruudun pois, kun')];
    } });

  P.push({ id: 'G1-757', per: 2, title: 'Totta vai satua?', but: 'Erottaa todet asiat sadun asioista ja kertoa, mistä sen tietää.',
    ins: ['Totta vai satua? Rastita. Keksi ja piirrä satueläin.', 'Voiko se tapahtua oikeasti? Rastita. Mistä tiedät? Rastita.', 'Voiko se tapahtua oikeasti? Rastita. Kirjoita tosi virke ja satuvirke.'],
    how: 'Leikkikää: kerro itsestäsi kolme asiaa, joista yksi on keksitty. Lapset kyselevät ja arvaavat. Sitten lapset keksivät omat kolme asiaansa pareittain.',
    know: 'Tietokirja kertoo todesta, satu on keksitty. Sadussakin voi olla totta: karhuja on oikeasti, mutta puhuvia karhuja ei. Vanhoissa tarinoissa kotitonttu vartioi taloa ja maahiset asuivat maan alla.',
    safe: 'Sivulla on vanhojen tarinoiden kotitonttu, ei joulutonttu. Joulupukista ei tarvitse puhua: jos joku kysyy, vastaus jää kodille.',
    lv: (lv, c) => {
      const T = [['forest creatures/bear', 'karhu'], ['animals/moose', 'hirvi'], ['animals/fox', 'kettu'], ['animals/bat', 'lepakko'], ['su/laulujoutsen', 'joutsen']], S = [['su/fee', 'keiju, jolla on taikasauva'], ['w:vatte', 'maahinen, joka asuu maan alla'], ['w:tomte', 'kotitonttu, joka vartioi taloa']];
      const t2 = ['Karhu nukkuu talvella pesässä.', 'Hirvi ui järven yli.', 'Hyppäsin eilen narua.', 'Mummi leipoi pullaa.', 'Joutsen lentää etelään syksyllä.'], s2 = ['Kettu osti kaupasta makkaraa.', 'Sänkyni lensi yöllä kuuhun.', 'Keiju muutti kurpitsan autoksi.', 'Hirvi soitti minulle puhelimella.', 'Pannukakku karkasi ja puhui.'];
      const q = [['Mistä saat selville, onko asia totta?', 'Kysyn aikuiselta tai tutkin asiaa.', ['Valitsen hauskimman vastauksen.', 'Uskon ensimmäistä vastausta.']], ['Kirjassa kettu juttelee kukon kanssa. Mikä kirja se on?', 'satukirja', ['tietokirja', 'sanakirja']], ['Haluat tietää, mitä hirvi syö. Mistä etsit?', 'tietokirjasta', ['satukirjasta', 'laulukirjasta']], ['Sadussa karhu puhuu. Mikä sadussa on keksittyä?', 'Karhu osaa puhua.', ['Karhulla on turkki.', 'Karhu asuu metsässä.']]];
      if (lv === 1) return [c.vf('Onko se totta vai satua? Rastita.', T, S, 4, { labels: ['totta', 'satua'], min: 66, max: 84 }), c.dessine('Keksi satueläin. Piirrä se.', '', { min: 170, max: 280 })];
      if (lv === 2) return [c.vf('Voiko se tapahtua oikeasti? Rastita.', t2, s2, 5, { labels: ['voi', 'ei voi'], min: 42, max: 58 }), c.q('Mistä tiedät? Rastita.', q, 2, { stack: true })];
      return [c.vf('Voiko se tapahtua oikeasti? Rastita.', t2, s2, 4, { labels: ['voi', 'ei voi'], min: 42, max: 56 }), c.q('Mistä tiedät? Rastita.', q, 1, { stack: true }), c.ecris('Kirjoita jotakin, mikä on totta.', 1, 'Eilen'), c.ecris('Kirjoita jotakin, minkä keksit.', 1, 'Olipa kerran')];
    } });

  const raha = (x) => (x / 100).toFixed(x % 100 ? 2 : 0).replace('.', ',') + ' €', CO = (L, d) => L.map((v) => require('../e2-math-b-art.js').euroCoin(v, d)).join('');
  P.push({ id: 'G1-670', replaces: true, per: 2, title: 'Torilla: mitä se maksaa?', but: 'Lukea hintalappuja ja valita rahat, joilla voi maksaa tasan.',
    ins: ['Kummilla rahoilla maksat tasan? Rastita. Mikä maksaa eniten? Piirrä.', 'Katso hintaa. Kummilla rahoilla maksat tasan? Rastita. Vertaa hintoja.', 'Kummilla rahoilla maksat tasan? Rastita. Laske yhteen. Kirjoita.'],
    how: 'Rakentakaa luokkaan tori: hintalaput, leikkirahaa ja tavaroita. Myyjä sanoo hinnan, ja ostaja maksaa tasan. Vaihtakaa osia.',
    know: '100 senttiä on 1 euro. Kaksi 50 sentin kolikkoa on siis yhtä paljon kuin 1 euro. Luvun ja euromerkin väliin tulee väli. Hinnat sivulla on keksitty.',
    lv: (lv, c) => {
      const A = lv === 1 ? [['desserts and sweets/donut', 'donitsi', 200, [200], [100]], ['vegetables/carrot', 'porkkanat', 300, [200, 100], [200, 200]], ['fruits/strawberry', 'mansikat', 500, [200, 200, 100], [200, 100, 100]], ['bakery/bread', 'leipä', 400, [200, 200], [200, 100]], ['fruits/apple', 'omena', 100, [100], [50]]] : [['desserts and sweets/donut', 'donitsi', 200, [100, 100], [100, 50]], ['vegetables/carrot', 'porkkanat', 300, [100, 100, 100], [200, 200]], ['bakery/bread', 'leipä', 400, [200, 100, 100], [200, 100, 50]], ['vegetables/cucumber', 'kurkku', 100, [50, 50], [50, 20]], ['fruits/strawberry', 'mansikat', 500, [200, 200, 100], [200, 200, 200]]];
      if (lv === 3) A.splice(0, 5, ['vegetables/tomato', 'tomaatit', 300, [200, 50, 50], [200, 50, 20]], ['vegetables/cabbage', 'kaali', 200, [100, 50, 50], [100, 50, 20]], ['At the Supermarket/cheese', 'juusto', 500, [200, 200, 50, 50], [200, 100, 50, 50]], ['fruits/pear', 'päärynät', 400, [200, 100, 50, 50], [200, 100, 50, 20]], ['fruits/apple', 'omenat', 100, [50, 50], [50, 20]]);
      const T = c.prends(A, 3), at = c.to(3), OBJ = { tomaatit: 'tomaatit', kaali: 'kaalin', juusto: 'juuston', 'päärynät': 'päärynät', omenat: 'omenat', donitsi: 'donitsin', porkkanat: 'porkkanat', 'leipä': 'leivän', kurkku: 'kurkun', mansikat: 'mansikat' };
      const lappu = (x) => `<div data-dk-box style="border:2.4px solid #3A342E;border-radius:6px;background:#FFF3C4;padding:2px 10px;font-weight:800;font-size:21px;white-space:nowrap">${raha(x)}</div>`;
      const osto = (a, b) => c.art('Kummilla rahoilla maksat tasan? Rastita.', (px) => T.map((x, i) => { const h = Math.floor(px / 3) - 7, sets = at[i] ? [x[4], x[3]] : [x[3], x[4]]; return `<div class="l2-card" data-c3-item="m${i + 1}" data-c3-key="${at[i] ? 'B' : 'A'}" style="width:675px;height:${h}px;box-sizing:border-box;display:flex;align-items:center;gap:10px;padding:0 12px;margin-bottom:7px">${K.S.fig(c.fig(x[0]), Math.min(h - 8, 62), i)}<div style="display:flex;flex-direction:column;align-items:flex-start;gap:2px;width:118px"><span class="s1-word" data-dk-box style="font-size:18px">${x[1]}</span>${lappu(x[2])}</div>${sets.map((s, j) => `<div style="flex:1 1 0;display:flex;align-items:center;gap:6px;justify-content:flex-start;border-left:2px dashed #CFC6B4;padding-left:10px">${K.K.opt('', (at[i] ? 1 : 0) === j, '', 24)}<div style="display:flex;gap:4px;align-items:center;line-height:0">${CO(s, 46)}</div></div>`).join('')}</div>`; }).join(''), { min: 3 * a, max: 3 * b, wt: 3, key: T.map((x, i) => `${x[1]}: ${at[i] ? 'oikealla' : 'vasemmalla'}`).join(' · '), words: T.map((x, i) => x[1] + x[2] + at[i]) });
      const jarj = T.slice().sort((a, b) => b[2] - a[2]), op = (q, a, k) => { const o = T.map((x) => x[1]).filter((x) => x !== a), r = (c.no + k) % 3; o.splice(r, 0, a); return { q, o, r }; };
      if (lv === 1) return [osto(82, 104), K.ask('Vertaa hintoja. Rastita.', [op('Mikä maksaa eniten?', jarj[0][1], 0)]), c.dessine('Mitä sinä ostaisit torilta? Piirrä.', '', { min: 100, max: 200 })];
      if (lv === 2) return [osto(80, 124), K.ask('Vertaa hintoja. Rastita.', [op('Mikä maksaa eniten?', jarj[0][1], 1), op('Mikä maksaa vähiten?', jarj[2][1], 2)])];
      const s = T[0][2] + T[1][2], v = [s + 100, s - 100].map(raha), r = c.no % 3; v.splice(r, 0, raha(s));
      return [osto(78, 122), K.ask('Laske yhteen. Rastita.', [{ q: `Ostat torilta ${OBJ[T[0][1]]} ja ${OBJ[T[1][1]]}. Paljonko ne maksavat yhteensä?`, o: v, r }]), c.ecris('Mitä sinä ostaisit torilta? Miksi?', 2, 'Ostaisin')];
    } });

  P.push({ id: 'G1-666', replaces: true, per: 2, title: 'Tavara vai palvelu?', but: 'Erottaa tavaran ja palvelun arjen esimerkeissä.',
    ins: ['Onko se tavara vai palvelu? Rastita. Piirrä palvelu.', 'Onko se tavara vai palvelu? Rastita. Vastaa kysymyksiin. Rastita.', 'Tavara vai palvelu? Rastita. Vastaa. Kirjoita tavara ja palvelu.'],
    how: 'Kysykää jokaisesta: Voinko viedä sen kotiin kassissa? Silloin se on tavara. Tekeekö joku jotakin minun puolestani? Silloin se on palvelu.',
    know: 'Leipä on tavara, hiustenleikkuu on palvelu. Osa palveluista maksetaan itse, osan maksamme yhdessä veroilla: kirjasto, koulu ja terveydenhoito.',
    lv: (lv, c) => {
      const ta = [['bakery/bread', 'leipä'], ['toys/bicycle', 'polkupyörä'], ['furniture/chair', 'tuoli'], ['toys/ball', 'pallo'], ['w:stickad', 'villapaita']], pa = [['occupations/barber', 'hiustenleikkuu'], ['6:qui-bus', 'bussimatka'], ['w:tandlak', 'hampaiden tarkastus'], ['occupations/mechanic', 'auton korjaus']];
      const q = [['Leipuri myy sinulle leivän. Mikä leipä on?', 'tavara', ['palvelu', 'ammatti']], ['Bussinkuljettaja ajaa sinut uimahalliin. Mistä maksat?', 'matkasta', ['koko bussista', 'uimapuvusta']], ['Puuseppä tekee pöydän ja myy sen. Mikä pöytä on?', 'tavara', ['palvelu', 'lahja']], ['Pyöräsi on rikki. Mitä palvelua tarvitset?', 'pyörän korjausta', ['hiustenleikkuuta', 'uutta kypärää']], ['Mitä saat kampaajalta?', 'palvelun', ['polkupyörän', 'leivän']]];
      const tr = (n, a, b) => c.tri('Onko se tavara vai palvelu? Rastita.', ['tavara', 'palvelu'], lv === 3 ? [['uudet saappaat', 'tuore kala', 'pöytälamppu', 'kukkakimppu'].map((t) => ['', t]), ['taksimatka', 'uimaopetus', 'ikkunoiden pesu', 'passikuvan ottaminen'].map((t) => ['', t])] : [ta, pa], n, { min: a, max: b, colW: 88 }), s = K.rule('Tavaran voi viedä kotiin. Palvelussa joku tekee jotakin puolestasi.');
      if (lv === 1) return [s, tr(4, 66, 84), c.dessine('Piirrä palvelu, jota olet käyttänyt.', '', { min: 160, max: 260 })];
      if (lv === 2) return [s, tr(5, 54, 64), c.q('Lue ja rastita.', q, 2)];
      return [tr(3, 48, 62), c.q('Lue ja rastita.', q, 2), c.ecris('Kirjoita yksi tavara ja yksi palvelu.', 2, 'Tavara:')];
    } });

  P.push({ id: 'G1-668', replaces: true, per: 2, title: 'Säästän toiveeseen', but: 'Laskea, montako viikkoa toiveeseen pitää säästää.',
    ins: ['Väritä jokaista viikkoa kohti yksi purkki. Kirjoita viikkojen määrä. Rastita.', 'Laske ja kirjoita viikkojen määrä. Auttaako se säästämään? Ympyröi.', 'Laske viikot. Lue ja rastita. Kirjoita säästämisestä.'],
    how: 'Ottakaa esiin tyhjä purkki ja leikkirahaa. Joka ”viikko” purkkiin pannaan sama summa. Laskekaa yhdessä, milloin toiveeseen on tarpeeksi.',
    know: 'Säästäminen on odottamista: rahat pannaan talteen, jotta ne riittävät myöhemmin. Toive voi olla myös sellainen, joka ei maksa mitään.',
    safe: 'Kaikki perheet eivät anna viikkorahaa. Älkää kysykö, kuka sitä saa. Tehtävässä rahat ovat sivun lapsella.',
    lv: (lv, c) => {
      const S = [['Elsa', 'Elsan', 'toys/ball', 'Pallo', 6, 2, 'pallon'], ['Omar', 'Omarin', 'toys/kite', 'Leija', 8, 2, 'leijan'], ['Aino', 'Ainon', 'classroom/book', 'Kirja', 10, 2, 'kirjan'], ['Leo', 'Leon', 'toys/car', 'Leikkiauto', 9, 3, 'leikkiauton'], ['Iida', 'Iidan', 'toys/teddy_bear', 'Nalle', 12, 3, 'nallen']], S3 = [['Venla', 'Venlan', 'toys/kite', 'Leija', 12, 4, 'leijan'], ['Samir', 'Samirin', 'toys/ball', 'Pallo', 15, 5, 'pallon'], ['Elli', 'Ellin', 'toys/teddy_bear', 'Nalle', 16, 4, 'nallen'], ['Onni', 'Onnin', 'toys/car', 'Leikkiauto', 10, 5, 'leikkiauton'], ['Iris', 'Iriksen', 'classroom/book', 'Kirja', 15, 3, 'kirjan']], S2 = [['Sofia', 'Sofian', 'toys/ball', 'Pallo', 12, 2, 'pallon'], ['Aatu', 'Aatun', 'toys/car', 'Leikkiauto', 8, 4, 'leikkiauton'], ['Helmi', 'Helmin', 'toys/teddy_bear', 'Nalle', 20, 5, 'nallen'], ['Amir', 'Amirin', 'toys/kite', 'Leija', 15, 3, 'leijan'], ['Maya', 'Mayan', 'classroom/book', 'Kirja', 14, 2, 'kirjan']], a = (lv === 3 ? S3 : lv === 2 ? S2 : S)[(c.no - 1) % 5], b = (lv === 3 ? S3 : S)[(c.no + 1) % 5], vk = (x) => x[4] / x[5];
      const tar = (x) => ({ ...c.lis('', `${x[0]} säästää joka viikko ${x[5]} euroa. ${x[3]} maksaa ${x[4]} euroa.`, x[2]), kind: 'text' });
      const purkit = (x, mn, mx) => c.grand('Väritä jokaista viikkoa kohti yksi purkki, kunnes rahaa on tarpeeksi.', 'purkit', [660, 130], () => D.saastot(lv === 2 ? 7 : 6, x[5]), { min: mn, max: mx, key: `${vk(x)} purkkia`, words: [x[0]] });
      const kir = (x) => c.mots('Kirjoita viikkojen määrä.', [['', `${x[1]} pitää säästää näin monta viikkoa:`, String(vk(x))]], 1, { nobank: true, min: 50, max: 62 });
      const ja = ['Panen rahat purkkiin.', 'Mietin, mitä todella haluan.', 'Odotan, vaikka se on vaikeaa.', 'Vertaan hintoja kahdessa kaupassa.'], ei = ['Ostan joka päivä karkkia.', 'Käytän rahat heti ensimmäisenä päivänä.', 'Jätän rahat pihalle.', 'Ostan kaiken, mitä mainos ehdottaa.'];
      const q = [[`${a[0]} saa lahjaksi ${a[5]} euroa ja panee ne purkkiin. Mitä tapahtuu?`, 'Toive toteutuu viikkoa aiemmin.', ['Toive tulee kalliimmaksi.', 'Purkki tyhjenee.']], [`${a[0]} ostaa jäätelön purkin rahoilla. Mitä tapahtuu?`, 'Hän säästää kauemmin.', ['Hän saa toiveensa heti.', 'Purkin rahat lisääntyvät.']], ['Mitä säästäminen tarkoittaa?', 'Panen rahaa talteen.', ['Käytän kaiken rahan.', 'Annan rahani pois.']], ['Mikä toive ei maksa mitään?', 'retki mummin kanssa metsään', ['uusi, sininen polkupyörä', 'lippu huvipuistoon perheelle']]];
      if (lv === 1) return [tar(a), purkit(a, 136, 160), kir(a), c.q('Lue ja rastita.', q.slice(2), 1, { stack: true })];
      if (lv === 2) return [tar(a), purkit(a, 128, 140), kir(a), c.vf('Auttaako se säästämään? Rastita.', ja, ei, 4, { labels: KE, min: 42, max: 54 })];
      return [tar(a), kir(a), tar(b), { ...kir(b), plain: true, h: '' }, c.q('Lue ja rastita.', q.slice(0, 2), 1, { stack: true }), c.ecris('Mihin toiveeseen sinä säästäisit? Miksi?', 1, 'Säästäisin')];
    } });

  return P;
};
