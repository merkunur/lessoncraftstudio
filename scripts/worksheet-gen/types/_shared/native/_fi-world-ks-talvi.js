/**
 * _fi-world-ks-talvi.js: the Finnish esiopetus pages of batch fi-world-ks for the unit about winter (fik-ymp-talvi).
 * The form of an entry stands in _fi-world-ks-syksy.js.
 */
'use strict';
const K = require('./_fi-world-ks-kit.js'), Z = require('./_fi-world-ks-blok.js');
const { kies, tabel, klopt, orde, alle, lijn, proef, teken, wissel, add, wOf } = K;
const { bingo } = Z;
add(require('../../../data/sach/fi-world-ks.js').D);
const LIST = [];
const p = (id, mode, title, lv, full, short, spec, nieuw) => LIST.push({ id, mode, title, lv, doel: short, full, short, spec: { doel: full, ...spec }, ...(nieuw ? { nieuw } : {}) });
const kl = (say, lead, r, x, g) => ({ say, lead, r, x, ...(g ? { g } : {}) });

/* ---------------------------------------------------------------- K-690 */
const SADE = 'weather/rainy', LUMI = 'm:snovaer', HELLE = 'weather/hot', LATAKKO = 'spring/puddle', PAKKANEN = 'm:t-15';
add({ uimasorsit: ['uimashortsit', 'k:uimashortsit'], sadehaalari: ['sadehaalari', 'w:regnstall'], villasukat: ['villasukat', 'w:strumpor~1'] });
p('K-690', 'puen', 'Mitä puen tänään?',
  ['Katso säätä. Mitä puet? Ympyröi yksi kuva joka riviltä.', 'Katso säätä. Mikä vaate jää tänään kotiin? Ympyröi se.', 'Mitä puet huomenna? Ympyröi neljä vaatetta. Piirrä sitten itsesi ulkona.'],
  'Lapsi katsoo säätä ikkunasta ja lämpömittarista, valitsee siihen sopivat vaatteet ja pukee niistä mahdollisimman paljon itse.', 'Katson, millainen sää on, ja valitsen sopivat vaatteet.',
  {
    weten: 'Pakkasella on lämpimintä, kun vaatteita on monta kerrosta: villapaita, talvihaalari, lapaset, pipo ja kauluri. Kauluri on lapselle turvallisempi kuin kaulahuivi, joka voi tarttua kiinni. Kun tulee loskaa, kurahousut ja kumisaappaat pitävät jalat kuivina.',
    letop: 'Jos lapselta puuttuu sopivia vaatteita, hoitakaa asia hiljaa perheen kanssa. Pitäkää eskarissa varavaatteita. Vaatteita ei verrata.',
    lv: [
      { zo: 'Katsokaa ensin yhdessä ikkunasta ja lämpömittarista: Mitä tarvitsemme tänään? Lue rivin kysymys. Lapsi ympyröi vaatteen, joka sopii säähän.',
        b: [(env) => kies({ n: 4, h: 690, picMax: 138, leadW: 170, bank: [kl('Sataa vettä. Mikä pitää ylävartalon kuivana?', SADE, 'sadetakki', ['uimapuku', 'pyjama', 'tpaita']), kl('Sataa lunta. Mitä puet käsiin?', LUMI, 'rukkaset', ['sandaalit', 'hellehattu', 'villasukat']), kl('On helle, ja aurinko paahtaa. Mitä panet päähän?', HELLE, 'hellehattu', ['pipo', 'rukkaset', 'kauluri']), kl('Polulla on syviä lätäköitä. Mitä puet jalkaan?', LATAKKO, 'kumisaappaat', ['sandaalit', 'rukkaset', 'hellehattu']), kl('On kova pakkanen. Mitä puet kaulan suojaksi?', PAKKANEN, 'kauluri', ['shortsit', 'sandaalit', 'uimapuku']), kl('On lämmintä, ja leikimme vedellä. Mitä puet?', 'weather/sunny', K.SV.noOf(env.ctx) % 2 ? 'uimapuku' : 'uimasorsit', ['talvitakki', 'villapaita', 'rukkaset']), kl('On kova pakkanen. Mitä panet päähän?', PAKKANEN, 'pipo', ['hellehattu', 'villasukat', 'shortsit']), kl('Sataa lunta, ja lähdemme pulkkamäkeen. Mitä puet koko kehon suojaksi?', LUMI, 'talvihaalari', ['uimapuku', 'pyjama', 'sadetakki']), kl('Sataa vettä, ja hiekkalaatikossa on kuraa. Mitä puet jalkojen suojaksi?', SADE, 'kurahousut', ['shortsit', 'pyjama', 'tpaita'])] })(env)],
        praat: 'Minkä vaatteen osaat pukea aivan itse?' },
      { zo: 'Nyt etsitään vaate, jota emme tarvitse. Nimetkää neljä kuvaa. Kolme niistä sopii säähän. Lapsi ympyröi sen, joka jää kotiin, ja kertoo, miksi.',
        b: [kies({ n: 4, k: 4, h: 690, picMax: 112, leadW: 150, free: true, bank: [kl('Tänään sataa. Mikä jää kotiin?', SADE, 'hellehattu', ['sadetakki', 'kumisaappaat', 'kurahousut', 'sateenvarjo']), kl('Tänään sataa lunta. Mikä jää kotiin?', LUMI, 'sandaalit', ['pipo', 'rukkaset', 'talvihaalari', 'kauluri', 'talvikengat']), kl('Tänään on helle. Mikä jää kotiin?', HELLE, 'talvitakki', ['hellehattu', 'aurinkorasva', 'tpaita', 'sandaalit']), kl('Tänään on pakkasta. Mikä jää kotiin?', PAKKANEN, 'uimapuku', ['kauluri', 'villapaita', 'rukkaset', 'pipo']), kl('Polku on täynnä lätäköitä. Mikä jää kotiin?', LATAKKO, 'tohvelitK', ['kumisaappaat', 'sadetakki', 'kurahousut']), kl('Menemme aikuisen kanssa uimaan. Mikä jää kotiin?', 'weather/sunny', 'rukkaset', ['uimasorsit', 'aurinkorasva', 'hellehattu', 'pyyhe']), kl('Tänään on loskaa ja sataa. Mikä jää kotiin?', SADE, 'shortsit', ['sadetakki', 'kumisaappaat', 'kurahousut', 'villapaita']), kl('Tänään sataa lunta. Mikä jää kotiin?', LUMI, 'tpaita', ['talvihaalari', 'talvikengat', 'kauluri', 'rukkaset']), kl('Tänään on helle. Mikä jää kotiin?', HELLE, 'pipo', ['shortsit', 'aurinkorasva', 'tpaita', 'sandaalit']), kl('Tänään on pakkasta. Mikä jää kotiin?', PAKKANEN, 'shortsit', ['talvihaalari', 'villapaita', 'pipo', 'villasukat'])] })],
        praat: 'Mitä teet, kun lapaset kastuvat?' },
      { zo: 'Lue, millainen sää huomenna on. Lapsi ympyröi neljä vaatetta, jotka silloin puetaan. Alhaalle hän piirtää itsensä ulkona siinä säässä.',
        b: [wissel(
          alle({ need: 4, n: 8, cols: 4, h: 400, vol: true, picMax: 130, say: 'Huomenna sataa koko päivän. Mitkä neljä puet?', ja: ['sadetakki', 'kumisaappaat', 'kurahousut', 'villasukat', 'villapaita'], nee: ['hellehattu', 'uimapuku', 'sandaalit', 'shortsit', 'pyjama'] }),
          alle({ need: 4, n: 8, cols: 4, h: 400, vol: true, picMax: 130, say: 'Huomenna on helle. Mitkä neljä puet?', ja: ['hellehattu', 'shortsit', 'tpaita', 'sandaalit'], nee: ['rukkaset', 'kauluri', 'talvitakki', 'kumisaappaat', 'pipo', 'talvihaalari'] }),
          alle({ need: 4, n: 8, cols: 4, h: 400, vol: true, picMax: 130, say: 'Huomenna sataa lunta. Mitkä neljä puet?', ja: ['pipo', 'rukkaset', 'talvihaalari', 'kauluri', 'talvikengat'], nee: ['hellehattu', 'uimapuku', 'sandaalit', 'shortsit', 'tpaita'] })), teken({ h: 270, bij: (v) => [[SADE, HELLE, LUMI][(v - 1) % 3]] })],
        praat: 'Missä järjestyksessä puet talvella? Mitä puet viimeiseksi?' },
    ],
  });
add({ tohvelitK: ['tohvelit', 'clothing/slippers~1'] });

/* ---------------------------------------------------------------- K-747 */
const SULAA = [['jääpala auringossa', 's:g-soleil'], ['jääpala kädessä', 's:g-main'], ['jääpala lämpimässä vedessä', 's:g-chaude'], ['jääpala lämpimän patterin vieressä', 's:g-radiateur']], EISULA = [['jääpala pakastimessa', 's:g-congel'], ['jääpala lumessa pakkasella', 's:g-neige']];
p('K-747', 'sulaa', 'Missä lumi ja jää sulavat nopeimmin?',
  ['Missä jääpala sulaa nopeimmin? Ympyröi yksi kuva joka riviltä.', 'Sulaako se vai eikö se sula? Väritä oikea ympyrä.', 'Ehjä on numero 1. Kirjoita 1, 2, 3 ja 4. Arvaa, kokeile ja väritä ympyrä.'],
  'Lapsi arvaa ja kokeilee, missä lumi ja jää sulavat, ja huomaa, että lämpö muuttaa jään vedeksi ja pakkanen veden jääksi.', 'Kokeilen, missä lumi ja jää sulavat nopeimmin.',
  {
    weten: 'Kun on nollaa lämpimämpää, lumi ja jää sulavat vedeksi. Kun on pakkasta, vesi jäätyy uudelleen. Ämpärillinen lunta sulaa pieneksi määräksi vettä, sillä lumessa on paljon ilmaa.',
    letop: 'Kuuman veden kaataa aina aikuinen. Lunta ei syödä.',
    lv: [
      { zo: 'Antakaa jokaiselle lapselle jääpala lautasella. Missä se sulaa nopeimmin? Nimetkää rivin kuvat. Lapsi ympyröi lämpimimmän paikan.',
        b: [kies({ n: 4, h: 690, picMax: 150, free: true, namen: false, bank: SULAA.map((r) => ({ say: 'Missä jääpala sulaa ensin?', g: r[0], r, x: [EISULA[0], ['jääpala jääkaapissa', 's:g-frigo'], EISULA[1]] })) })], praat: 'Mikä paikka on meillä lämmin? Mikä on kylmä?' },
      { zo: 'Vasen sarake: se sulaa vedeksi. Oikea sarake: se ei sula. Lue rivin lause. Lapsi värittää yhden ympyrän.',
        b: [tabel({ n: 6, h: 690, headH: 124, colPx: 90, leadW: 170, kop: [['sulaa', 'se sulaa', 'o:fonte#3'], ['jaa', 'se ei sula', 'x:ijsblok']], bak: [SULAA.concat([['lumiukko kevätauringossa', 's:bhsoleil'], ['jääpuikot kevätauringossa', 's:toitsoleil']]), EISULA.concat([['luistelurata pakkasella', 's:patinoire'], ['jäätynyt lätäkkö pakkasyönä', 'k:jaalatakko'], ['luminen piha pakkasella', 'm:snovaer']])] })], praat: 'Miksi liukkaalle pihalle levitetään hiekkaa?' },
      { zo: 'Lapsi numeroi ensin neljä kuvaa. Tehkää sitten koe: kolme samanlaista jääpalaa kolmeen paikkaan samaan aikaan, yksi niistä pakastimeen. Vasemmalle puolelle lapsi värittää, mitä hän arvaa, ja oikealle, mitä hän näkee puolen tunnin kuluttua.',
        b: [orde({ cols: 4, h: 220, nr: true, rijen: [['fonte', 'jääpala'], ['fontebh', 'lumiukko'], ['fontefl', 'lätäkön jää']].map(([id, w]) => [0, 1, 2, 3].map((n) => ({ w: `${w}: ${['ehjä', 'vähän sulanut', 'melkein sulanut', 'pelkkää vettä'][n]}`, p: `o:${id}#${n + 1}` }))) }), proef({ n: 3, altijd: [['jääpala pakastimessa', 's:g-congel']], h: 450, headH: 78, leadW: 130, kop: [['melkein ehjä', 'x:ijsblok'], ['melkein sulanut', 'o:fonte#3']], bank: [['jääpala auringossa', 's:g-soleil'], ['jääpala varjossa', 's:g-ombre'], ['jääpala pöydällä', 'x:isbord'], ['jääpala kylmässä vedessä', 's:g-froide'], ['jääpala patterin vieressä', 's:g-radiateur']] })], key: 'Kokeessa ei ole yhtä oikeaa vastausta: jääpala vastaa itse.', praat: 'Mikä yllätti teidät?' },
    ],
  });

/* ---------------------------------------------------------------- K-990 */
add({ jJanis: ['metsäjäniksen jäljet', 'k:jalki-hare'], jKettu: ['ketun jäljet', 'k:jalki-rav'], jVaris: ['variksen jäljet', 'k:jalki-varis'], jOrava: ['oravan jäljet', 'k:jalki-orava'], jKoira: ['koiran jäljet', 'k:jalki-koira'], jHirvi: ['hirven jäljet', 'k:jalki-alg'], jLapsi: ['talvikenkien jäljet', 'k:jalki-stovel'], varis: ['varis', 'su/krake'], talvilapsi: ['lapsi', 'k:kuka-w#1'] });
const JALKI = [['jJanis', 'valkojanis', 'Pienet etujalat ovat takana ja pitkät takajalat edessä. Kuka hyppi tästä?'], ['jKettu', 'kettu', 'Pieniä tassunjälkiä kulkee peräkkäin. Kuka juoksi tästä?'], ['jVaris', 'varis', 'Näissä jäljissä on ohuet varpaat, kolme edessä ja yksi takana. Kuka käveli tästä?'], ['jOrava', 'orava', 'Neljä pientä jälkeä on aina yhdessä ryhmässä. Kuka hyppi puulta puulle?'], ['jKoira', 'koira', 'Tassunjäljet ovat isoja ja pyöreitä. Kuka juoksi tästä hihnassa?'], ['jHirvi', 'hirvi', 'Jälki on halki keskeltä: siinä on kaksi sorkkaa. Kuka käveli tästä?'], ['jLapsi', 'talvilapsi', 'Jäljessä on raitoja kuin kengänpohjassa. Kuka käveli tästä?']].map(([l, r, say]) => ({ l, r, say }));
const sekoittuu = (a, b) => { const s = [a.l, b.l]; return (s.includes('jKettu') && s.includes('jKoira')) || (s.includes('jJanis') && s.includes('jOrava')); };
const VERTAA = [['Kuka näistä jättää suurimmat jäljet?', 'hirvi', ['orava', 'varis', 'valkojanis']], ['Kuka näistä jättää pienimmät jäljet?', 'orava', ['hirvi', 'kettu', 'valkojanis']], ['Kenellä näistä on sorkat?', 'hirvi', ['kettu', 'orava', 'varis']], ['Kuka näistä liikkuu aina hyppimällä?', 'valkojanis', ['hirvi', 'kettu', 'koira']], ['Kenen jäljissä ei näy varpaita?', 'talvilapsi', ['kettu', 'varis', 'orava']]].map(([say, r, x]) => ({ say, r, x }));
p('K-990', 'jaljet', 'Kuka on kävellyt hangella?',
  ['Kenen jäljet? Vedä viiva pisteestä pisteeseen.', 'Katso jälkiä ja vedä viivat. Kuuntele sitten kysymys ja ympyröi yksi kuva.', 'Viidet jäljet lumessa. Vedä viivat. Piirrä alas omat jälkesi.'],
  'Lapsi tutkii lumessa oikeita jälkiä, vertaa niiden kokoa ja muotoa ja päättelee, mikä eläin tai kuka ihminen siitä on kulkenut.', 'Päättelen jäljistä, kuka on kulkenut lumessa.',
  {
    weten: 'Metsäjänis ja orava hyppivät: takajalkojen jäljet tulevat etujalkojen eteen. Ketun jäljet ovat lähes suorassa rivissä. Hirvellä on kaksi isoa sorkkaa. Kuvissa jäljet eivät ole oikean kokoisia.',
    letop: 'Eläimen jälkiä seurataan vain lyhyen matkaa eikä koskaan pesälle asti.',
    lv: [
      { zo: 'Etsikää ensin pihalta oikeita jälkiä, vaikka omia. Lue sitten rivin vihje. Lapsi katsoo jälkeä ja vetää viivan siihen, joka on kulkenut siitä.',
        b: [lijn({ n: 3, h: 690, picMax: 170, noem: 'r', niet: sekoittuu, paren: JALKI })], praat: 'Millaiset jäljet sinun kenkäsi tekevät?' },
      { zo: 'Lue vihje. Lapsi katsoo jäljen muotoa: Onko siinä varpaita, sorkat vai kengänpohja? Hän vetää viivan. Lue lopuksi alimman rivin kysymys. Lapsi vertaa kolmea kuvaa ja ympyröi yhden.',
        b: [lijn({ n: 4, h: 510, picMax: 112, noem: 'r', niet: sekoittuu, paren: JALKI }), kies({ n: 1, h: 164, picMax: 136, free: true, bank: VERTAA })], praat: 'Miksi näemme metsässä jälkiä mutta harvoin eläimiä?' },
      { zo: 'Nyt jälkiä on viidet. Lapsi vetää viivat ja kertoo, mistä hän tunnisti jäljet. Alhaalle hän painaa värillä kengänpohjansa kuvan tai piirtää sen.',
        b: [lijn({ n: 5, h: 530, picMax: 96, noem: 'r', niet: sekoittuu, paren: JALKI }), teken({ h: 150 })], praat: 'Mitä eläin teki? Kulkiko se hitaasti, juoksiko se vai pysähtyikö se?' },
    ],
  });

/* ---------------------------------------------------------------- K-159 */
add({ kVu: ['lapsella on pelastusliivit, ja aikuinen on vieressä', 'k:kuka-vu'], kVv: ['lapsella ja aikuisella on pelastusliivit', 'k:kuka-vv'], kUv: ['lapsi ja aikuinen ilman pelastusliivejä', 'k:kuka-uv'], kV: ['lapsella on pelastusliivit, mutta hän on yksin', 'k:kuka-v'], kPallo: ['lapsi yksin pallon kanssa', 'k:kuka-boll'], kAmpari: ['lapsi yksin ämpärin kanssa', 'k:kuka-hink'], kNalle: ['lapsi yksin nallen kanssa', 'k:kuka-nalle'], kYksin: ['lapsi yksin', 'k:kuka-w'], kKaverit: ['kaksi lasta ilman aikuista', 'k:kuka-ww'], kJaa: ['lapsi pitää aikuista kädestä', 'k:kuka-wv'] });
const LAITURI = 'a:plbrygga', VENE = 'a:plbat', JAA = 'k:jaa';
const VALMIS = [kl('Tämä on laituri. Kuka on valmis?', LAITURI, 'kVu', ['kPallo', 'kAmpari', 'kNalle']), kl('Tämä on vene. Missä kuvassa kaikki on valmista lähtöön?', VENE, 'kVv', ['kPallo', 'kNalle', 'kAmpari']), kl('Tämä on jää. Kuka on valmis?', JAA, 'kJaa', ['kYksin', 'kKaverit'])];
const VALMIS2 = [kl('Tämä on laituri. Kuka on valmis?', LAITURI, 'kVu', ['kV', 'kPallo', 'kAmpari']), kl('Lapsi haluaa kalastaa laiturilla. Kuka on valmis?', LAITURI, 'kVu', ['kV', 'kNalle', 'kAmpari']), kl('Tämä on vene. Missä kuvassa kaikki on valmista lähtöön?', VENE, 'kVv', ['kUv', 'kPallo', 'kNalle']), kl('Tämä on jää. Kuka on valmis?', JAA, 'kJaa', ['kYksin', 'kKaverit'])];
const SAANNOT = [{ t: 'Jäälle menen vain aikuisen kanssa.', ok: true }, { t: 'Aikuinen tarkistaa ensin, että jää kestää.', ok: true }, { t: 'Puen pelastusliivit, ennen kuin menen veneeseen.', ok: true }, { t: 'Aikuinen on niin lähellä, että hän yltää minuun.', ok: true }, { t: 'Kun kaveri putoaa veteen, huudan heti aikuisen.', ok: true }, { t: 'Jos pallo vierii jäälle, haen aikuisen.', ok: true }, { t: 'Isompi kaveri riittää. Aikuista ei tarvita.', ok: false, key: 'rannalla on aina aikuinen' }, { t: 'Jos jää näyttää paksulta, menen sinne yksin.', ok: false, key: 'jäälle vain aikuisen kanssa' }, { t: 'Osaan uida, joten en tarvitse pelastusliivejä.', ok: false, key: 'veneessä liivit ovat aina päällä' }, { t: 'Pelastusliivit saa jättää veneen pohjalle.', ok: false, key: 'liivit puetaan päälle' }, { t: 'Hyppään itse veteen auttamaan kaveria.', ok: false, key: 'huudan aikuisen ja soitan 112' }];
p('K-159', 'jaalla', 'Jäälle ja laiturille vain aikuisen kanssa',
  ['Kuka on valmis? Ympyröi yksi kuva joka riviltä. Piirrä alas aikuinen viereesi.', 'Laituri, vene ja jää: kuka on valmis? Ympyröi yksi kuva joka riviltä.', 'Kuka on valmis? Ympyröi hänet. Kuuntele sitten säännöt ja ympyröi peukalo.'],
  'Lapsi oppii, että rannalle, laiturille ja jäälle mennään vain aikuisen kanssa ja että pelastusliivit puetaan ennen veneeseen menoa.', 'Menen laiturille ja jäälle vain aikuisen kanssa.',
  {
    letop: 'Alkutalven ja kevään jää on heikkoa. Aikuinen mittaa jään joka kerta ja kulkee edellä. Ryhmän kanssa teräsjäätä pitää olla vähintään 10 senttiä, ja aikuisella on jäänaskalit. Lapsi on niin lähellä, että aikuinen yltää häneen kädellä. Jos joku putoaa jäihin: huutakaa apua, soittakaa 112 ja ojentakaa keppi tai köysi menemättä itse heikolle jäälle.',
    lv: [
      { zo: 'Sanokaa sääntö yhdessä: En mene rannalle enkä jäälle ilman aikuista. Lue rivin kysymys. Lapsi ympyröi sen, jolla on kaikki mitä tarvitaan.',
        b: [kies({ n: 2, h: 470, picMax: 180, leadW: 190, free: true, bank: VALMIS }), teken({ h: 200 })], key: 'Alhaalle lapsi piirtää aikuisen, jonka kanssa hän menee rantaan.', praat: 'Ojenna käsi. Yllätkö minuun? Niin lähellä aikuisen pitää olla.' },
      { zo: 'Katsokaa ensin paikkaa vasemmalla. Lapsi tutkii rivin kolme kuvaa: Onko mukana aikuinen? Onko lapsella pelastusliivit päällä? Hän ympyröi yhden kuvan.',
        b: [kies({ n: 3, h: 690, picMax: 190, leadW: 180, free: true, bank: VALMIS2.map((q) => ({ ...q, g: q.lead })) })], praat: 'Mitä muilta puuttuu?' },
      { zo: 'Lapsi ympyröi ensin, kuka on valmis. Lue sitten säännöt. Peukalo ylös: hyvä sääntö. Peukalo alas: niin emme tee.',
        b: [kies({ n: 1, h: 220, picMax: 180, leadW: 190, free: true, bank: VALMIS2 }), klopt({ n: 4, h: 460, bank: SAANNOT })], praat: 'Mitä teet, jos lapanen lentää jäälle?' },
    ],
  });

/* ---------------------------------------------------------------- K-158 */
add({ sinitiainen: ['sinitiainen', 'k:lintu-blames'], vastarakki: ['västäräkki', 'k:vastarakki'] });
const JAAVAT = ['talitiainen', 'sinitiainen', 'punatulkku', 'harakka', 'tikka'], LAHTEVAT = ['kurki', 'paasky', 'vastarakki', 'kaki'];
/* level 2: what the bird eats; the child works out whether that food is there in winter */
const RUOKA = { talitiainen: 'Se syö siemeniä ja talipalloa.', sinitiainen: 'Se syö siemeniä ja rasvaa lintulaudalta.', punatulkku: 'Se syö siemeniä ja puiden silmuja.', harakka: 'Se syö melkein kaikkea, mitä se löytää.', tikka: 'Se kaivaa toukkia ja muurahaisia puun sisältä.', kurki: 'Se etsii ruokaa pellolta ja märältä suolta.', paasky: 'Se syö lentäviä hyönteisiä.', vastarakki: 'Se syö kärpäsiä ja muita hyönteisiä.', kaki: 'Se syö toukkia ja muita hyönteisiä.' };
const syo = (l) => l.map((t) => ({ t, say: `Tämä on ${wOf(t)}. ${RUOKA[t]}` }));
const LINTU = [['talitiainen', 'Minulla on keltainen vatsa ja musta raita. Käyn lintulaudalla. Kuka olen?', ['harakka', 'kurki', 'paasky', 'joutsen']], ['punatulkku', 'Rintani on kuin puolukka, ja lakkini on musta. Syön siemeniä. Kuka olen?', ['joutsen', 'sinitiainen', 'vastarakki', 'kaki']], ['harakka', 'Olen mustavalkoinen, ja minulla on pitkä pyrstö. Sanon räk räk. Kuka olen?', ['talitiainen', 'kurki', 'kaki', 'punatulkku']], ['tikka', 'Olen musta, ja päälakeni on punainen. Hakkaan nokalla puuta. Kuka olen?', ['joutsen', 'paasky', 'punatulkku', 'kurki']], ['kurki', 'Olen pitkä ja harmaa. Lennän syksyllä parvessa, joka näyttää auralta. Kuka olen?', ['talitiainen', 'harakka', 'sinitiainen', 'tikka']], ['paasky', 'Pyrstöni on kuin haarukka. Teen pesäni navettaan ja lennän talveksi Afrikkaan. Kuka olen?', ['punatulkku', 'joutsen', 'tikka', 'talitiainen']], ['joutsen', 'Olen suuri ja valkoinen, ja nokkani on keltainen ja musta. Kuka olen?', ['harakka', 'kaki', 'paasky', 'sinitiainen']], ['vastarakki', 'Keikutan pitkää pyrstöäni pihalla. Tulen, kun kesään on vähän aikaa. Kuka olen?', ['tikka', 'sinitiainen', 'joutsen', 'punatulkku']], ['kaki', 'Kukun alkukesällä metsässä. Kuka olen?', ['kurki', 'vastarakki', 'talitiainen', 'harakka']], ['sinitiainen', 'Lakkini on taivaan värinen, ja vatsani on keltainen. Kuka olen?', ['kaki', 'tikka', 'kurki', 'vastarakki']]];
p('K-158', 'linnutjaavat', 'Talitiainen jää, kurki lähtee',
  ['Jääkö lintu tänne talveksi vai lähteekö se? Väritä oikea ympyrä.', 'Kuuntele, mitä lintu syö. Jääkö se vai lähteekö se? Väritä ympyrä.', 'Kuuntele arvoitus. Mikä lintu se on? Ympyröi se. Piirrä alas oma lintusi.'],
  'Lapsi oppii, että osa linnuista lentää syksyllä etelään ja osa jää meille talveksi, ja tunnistaa kuvista ja pihalta tuttuja lintuja.', 'Tiedän, mitkä linnut jäävät meille talveksi.',
  {
    weten: 'Kurki, haarapääsky, käki, västäräkki ja laulujoutsen ovat muuttolintuja. Pääsky ja käki lentävät Afrikkaan asti. Osa laulujoutsenista jää talveksi sinne, missä vesi pysyy sulana. Talitiainen, sinitiainen, punatulkku, harakka ja palokärki jäävät tänne.',
    letop: 'Kun ruokinta aloitetaan, sitä jatketaan koko talvi ja paikka pidetään puhtaana. Pesemme kädet ruokinnan jälkeen.',
    lv: [
      { zo: 'Kertokaa ensin: Kun tulee talvi, hyönteiset katoavat ja järvet jäätyvät. Siksi osa linnuista lentää etelään. Lue linnun nimi. Lapsi värittää ympyrän: lintulauta tarkoittaa, että lintu jää, ja aurinko, että se lähtee lämpimään maahan.',
        b: [tabel({ n: 4, h: 690, headH: 150, colPx: 110, leadW: 150, kop: [['jaa', 'jää tänne', 'su/lintulauta'], ['lahtee', 'lähtee etelään', 'o:soleil']], bak: [JAAVAT, LAHTEVAT] })], praat: 'Mitä lintuja olet nähnyt tänään?' },
      { zo: 'Lue, mitä lintu syö. Kysy: Löytyykö sitä ruokaa, kun maa on lumen alla ja järvet ovat jäässä? Lapsi päättelee, jääkö lintu vai lähteekö se, ja värittää ympyrän. Tehkää samalla liike: jäävä lintu nokkii, lähtevä lintu lentää.',
        b: [tabel({ n: 6, h: 690, headH: 130, colPx: 90, kop: [['jaa', 'jää tänne', 'su/lintulauta'], ['lahtee', 'lähtee etelään', 'o:soleil']], bak: [syo(JAAVAT), syo(LAHTEVAT)] })], praat: 'Mistä jäävät linnut löytävät ruokaa, kun maassa on lunta?' },
      { zo: 'Lue arvoitus kaksi kertaa. Lapsi ympyröi linnun ja kertoo, jääkö se vai lähteekö se. Alhaalle hän piirtää linnun, jonka hän on itse nähnyt.',
        b: [kies({ n: 4, h: 540, picMax: 116, free: true, bank: LINTU.map(([r, say, x]) => ({ say, r, x })) }), teken({ h: 146 })], praat: 'Mikä lintu tulee keväällä takaisin ensimmäisenä?' },
    ],
  });

/* ---------------------------------------------------------------- K-101 */
const TEHTAVA = { tLatakko: ['hyppää lätäkön yli', 'a:mPol'], tSateessa: ['tanssi sateessa', 'a:mDansregn'], tTuuli: ['juokse myötätuuleen', 'a:mVind'], tVasta: ['kävele vastatuuleen', 'a:mMotvind'], tTukki: ['kävele tukkia pitkin', 'a:mStock'], tNaru: ['hyppää narua', 'a:mRep'], tPallo: ['heitä palloa kaverille', 'a:mTunna'], tLehdet: ['hyppää lehtikasaan', 'a:mLov'], tLumipallo: ['pyöritä iso lumipallo', 'a:mSnoboll'], tEnkeli: ['tee lumienkeli', 'a:mAngel'], tHiihto: ['hiihdä', 'k:hiihto'], tLuistelu: ['luistele', 'k:luistelu'], tMaki: ['laske mäkeä pulkalla', 'k:pulkkamaki'], tKelkka: ['potki potkukelkalla', 'k:potkukelkka'], tLinna: ['rakenna lumilinna', 'k:lumilinna'] };
add(TEHTAVA);
add({ sukset: ['sukset ja sauvat', 'winter/skiing~1'], kypara2: ['kypärä', 'o:hjalm~1'], harava: ['harava', 'around the house/rake'] });
const TALVELLA = ['tHiihto', 'tLuistelu', 'tMaki', 'tKelkka', 'tLinna', 'tLumipallo', 'tEnkeli'], MUULLOIN = ['tLatakko', 'tSateessa', 'tTuuli', 'tVasta', 'tTukki', 'tNaru', 'tPallo', 'tLehdet'];
p('K-101', 'kaikillasailla', 'Ulkona liikun kaikilla säillä',
  ['Liikkukaa ulkona niin kuin kuvissa. Väritä ympyrä, kun olet tehnyt sen.', 'Tehkää nämä ulkona, kun sää sopii. Väritä ympyrä jokaisen jälkeen.', 'Mitä otat mukaan? Ympyröi yksi kuva joka riviltä. Piirrä alas oma ulkoleikkisi.'],
  'Lapsi liikkuu ulkona sateessa, tuulessa, lumessa ja auringossa, kokeilee uusia tapoja liikkua ja kertoo, miltä kehossa tuntuu.', 'Liikun ulkona sateella, tuulella ja lumessa.',
  {
    letop: 'Luistelussa, laskettelussa ja mäenlaskussa on kypärä päässä. Pulkkamäen alla ei ole tietä eikä puita, ja jäällä on aina aikuinen mukana. Kovalla tuulella ette leiki puiden alla.',
    weten: 'Suksia, luistimia ja pulkkia ei tarvitse olla omia: kysykää lainaksi kunnan liikuntapalveluista. Jos lunta ei ole, vaihtakaa kortti sellaiseen, joka sopii päivän säähän. Jos jokin liike ei sovi jollekin lapselle, keksikää yhdessä oma tapa.',
    lv: [
      { zo: 'Ottakaa moniste mukaan ulos kovalla alustalla. Katsokaa kuvaa, lue sen nimi ja tehkää yhdessä. Lapsi värittää ympyrän, kun hän on tehnyt tehtävän. Moniste kestää viikon tai kaksi.',
        b: [(env) => bingo({ n: 4, cols: 2, h: 690, pool: K.SV.noOf(env.ctx) % 2 ? TALVELLA : MUULLOIN })(env)], key: 'Kaikki tehdyt tehtävät ovat oikein.', praat: 'Mistä huomaat, että keho lämpenee?' },
      { zo: 'Lapset katsovat aamulla säätä ja valitsevat, mikä tehtävä sopii siihen. Lapsi värittää ympyrän, kun tehtävä on tehty. Kaikki kuusi eivät sovi samaan vuodenaikaan: moniste saa odottaa kansiossa seuraavaa säätä.',
        b: [(env) => bingo({ n: 6, cols: 2, h: 690, pool: MUULLOIN.concat(TALVELLA) })(env)], key: 'Kaikki tehdyt tehtävät ovat oikein.', praat: 'Mikä oli hauskinta? Mikä oli vaikeinta?' },
      { zo: 'Lue rivin kysymys. Lapsi ympyröi sen, mitä hän tarvitsee. Alhaalle hän piirtää oman ulkoleikkinsä, jonka muutkin voivat kokeilla.',
        b: [kies({ n: 3, h: 470, picMax: 126, leadW: 190, free: true, bank: [kl('Lähdet luistelemaan. Mitä panet päähän?', 'k:luistelu', 'kypara2', ['hellehattu', 'sateenvarjo', 'uimapuku']), kl('Lähdet pulkkamäkeen. Mitä panet päähän?', 'k:pulkkamaki', 'kypara2', ['hellehattu', 'uimapuku', 'kirja']), kl('Rakennat lumilinnaa. Millä nostat lunta?', 'k:lumilinna', 'lapio', ['harja', 'lusikka', 'vispila']), kl('Teet lumienkeliä. Mitä puet, jotta et kastu?', 'a:mAngel', 'talvihaalari', ['shortsit', 'pyjama', 'tpaita']), kl('Hyppäät lätäkön yli. Mitä puet jalkaan?', 'a:mPol', 'kumisaappaat', ['sandaalit', 'villasukat', 'tohvelitK']), kl('Tanssit sateessa. Mikä pitää sinut kuivana?', 'a:mDansregn', 'sadetakki', ['pyjama', 'villapaita', 'uimapuku']), kl('Hyppäät lehtikasaan. Millä keräät lehdet?', 'a:mLov', 'harava', ['vasara', 'lusikka', 'kampa']), kl('Hiihdät pakkasella. Mitä puet käsiin?', 'k:hiihto', 'rukkaset', ['sandaalit', 'hellehattu', 'villasukat'])] }), teken({ h: 200 })], praat: 'Miltä sydän ja posket tuntuvat, kun olet liikkunut ulkona?' },
    ],
  });
module.exports = LIST;
