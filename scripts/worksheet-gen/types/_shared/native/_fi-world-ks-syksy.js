/**
 * _fi-world-ks-syksy.js: the Finnish esiopetus pages of batch fi-world-ks for the unit "Syksy metsässä" (fik-ymp-syksy). One entry:
 * p(type, mode, title, [the instruction on level 1, 2, 3], the full skill sentence, the short one, the page). Words:
 * data/sach/fi-world-ks.js, drawings: _fi-world-ks-art.js and the sister batches, blocks: _fi-world-ks-kit.js and -blok.js.
 */
'use strict';
const K = require('./_fi-world-ks-kit.js'), Z = require('./_fi-world-ks-blok.js');
const { kies, tabel, oordeel, klopt, hoor, orde, alle, lijn, eigen, teken, wissel, add, wOf } = K;
add(require('../../../data/sach/fi-world-ks.js').D);
const LIST = [];
const p = (id, mode, title, lv, full, short, spec, nieuw) => LIST.push({ id, mode, title, lv, doel: short, full, short, spec: { doel: full, ...spec }, ...(nieuw ? { nieuw } : {}) });

/* ---------------------------------------------------------------- K-745 */
add({ mPuolukka: ['puolukat', 'w:lingon'], mVadelmat: ['vadelmat', 'w:hallon'], mHilla: ['hilla', 'w:hjortron'] });
const LEHDET = ['lKoivu', 'lKoivuK', 'lTammi', 'lTammiV', 'lVaahtera', 'lPihlaja', 'lPahkina', 'lHaapa'], KAVYT = ['kKuusi', 'ksyoty', 'kManty', 'kManty2', 'kManty3'], MARJAT = ['mPihlaja', 'mMustikka', 'mPuolukka', 'mVadelmat', 'mHilla'];
const LOYTYI = { lKoivu: 'koivun alta', lKoivuK: 'koivun alta', lTammi: 'tammen alta', lTammiV: 'tammen alta', lVaahtera: 'vaahteran alta', lPihlaja: 'pihlajan alta', lPahkina: 'pähkinäpensaan alta', lHaapa: 'haavan alta', kKuusi: 'kuusen alta', ksyoty: 'kuusen alta', kManty: 'männyn alta', kManty2: 'männyn alta', kManty3: 'männyn alta', mPihlaja: 'pihlajasta', mMustikka: 'metsästä, matalasta varvusta', mPuolukka: 'metsästä, matalasta varvusta', mVadelmat: 'pensaasta metsän reunasta', mHilla: 'suolta' };
const loyto = (l) => l.map((t) => ({ t, say: `Tämä löytyi ${LOYTYI[t]}.` }));
p('K-745', 'syysloydot', 'Syksyn löydöt: lajittelen lehdet, kävyt ja marjat',
  ['Katso löytöä. Onko se lehti vai käpy? Väritä oikea ympyrä.', 'Lehti, käpy vai marja? Väritä oikea ympyrä.', 'Mitkä kuuluvat yhteen? Vedä viiva pisteestä pisteeseen. Piirrä alas oma löytösi.'],
  'Lapsi kerää syksyn löytöjä, katsoo niitä läheltä, lajittelee lehdet, kävyt ja marjat ja etsii lehdelle parin, joka on samasta puusta tai pensaasta.', 'Lajittelen syksyn löytöjä: lehtiä, käpyjä ja marjoja.',
  {
    letop: 'Retkellä mitään ei panna suuhun ilman aikuisen lupaa. Pihlajanmarjoja ei syödä raakoina. Keräämme vain maahan pudonnutta: elävistä puista ei katkota oksia, ja sammal jää paikalleen. Pesemme kädet retken jälkeen.',
    lv: [
      { zo: 'Tehkää ensin retki pihalle tai metsään ja levittäkää löydöt lakanalle. Kysy: Mitkä näistä kuuluvat yhteen? Lue sitten monisteesta, mistä löytö on peräisin. Lapsi katsoo muotoa ja värittää ympyrän lehden tai kävyn alta.',
        b: [tabel({ n: 5, h: 690, colPx: 84, kop: [['lehti', 'lehti', 'o:feuilles'], ['kapy', 'käpy', 'camping/pinecone']], bak: [loyto(LEHDET), loyto(KAVYT.slice(0, 3).concat('kManty3'))] })],
        praat: 'Miltä käpy tuntuu kädessä? Entä lehti?' },
      { zo: 'Nyt mukana ovat myös metsän marjat. Lue, mistä löytö on peräisin. Lapsi värittää yhden ympyrän jokaiselta riviltä ja kertoo, mistä hän sen tunsi.',
        b: [tabel({ n: 6, h: 690, kop: [['lehti', 'lehti', 'o:feuilles'], ['kapy', 'käpy', 'camping/pinecone'], ['marja', 'marja', 'fruits/raspberry']], bak: [loyto(LEHDET), loyto(KAVYT.filter((x) => x !== 'kManty2')), loyto(MARJAT)] })],
        praat: 'Mitä metsän marjaa olet maistanut? Mikä eläin syö marjoja?' },
      { zo: 'Ottakaa esiin oikeita lehtiä ja käpyjä ja etsikää niistä pareja. Lue sitten vihje. Lapsi etsii oikealta saman puun tai pensaan kävyn, marjan tai siemenen ja vetää viivan pisteestä pisteeseen. Alhaalle hän piirtää löydön, joka oli hänestä hienoin.',
        b: [lijn({ n: 3, h: 440, picMax: 130, paren: [{ l: 'oksaKuusi', r: 'kKuusi', say: 'Neulaset ovat lyhyitä ja pistäviä. Tämä puu on kuusi.' }, { l: 'oksaManty', r: 'kManty', say: 'Neulaset ovat pitkiä. Tämä puu on mänty.' }, { l: 'lPihlaja', r: 'mPihlaja', say: 'Tässä lehdessä on monta pientä lehteä rivissä. Tämä puu on pihlaja.' }, { l: 'lTammi', r: 'terho', say: 'Tämän lehden reuna on aaltoileva. Tämä puu on tammi.' }, { l: 'lVaahtera', r: 'vSiemen', say: 'Tässä lehdessä on monta terävää kärkeä. Tämä puu on vaahtera.' }, { l: 'lPahkina', r: 'pahkina', say: 'Tämä lehti on pyöreä ja pehmeä. Se on pähkinäpensaan lehti.' }] }), teken({ h: 230 })],
        weten: 'Tammi ja pähkinäpensas kasvavat luonnossa vain Etelä-Suomessa. Kuusi, mänty, koivu ja pihlaja kasvavat melkein koko maassa.',
        praat: 'Mitä puita kasvaa meidän pihallamme? Mitä niistä putoaa syksyllä?' },
    ],
  });

/* ---------------------------------------------------------------- K-962 */
const AIKA = ['syksy', 'talvi', 'kevat', 'kesa'], AIKAN = { syksy: 'syksyllä', talvi: 'talvella', kevat: 'keväällä', kesa: 'kesällä' }, FRV = { syksy: 'automne', talvi: 'hiver', kevat: 'printemps', kesa: 'ete' }, NOV = { syksy: 'host', talvi: 'vinter', kevat: 'var', kesa: 'sommer' };
const PUU = { koivu: ['koivu', (s) => `x:bjork#${NOV[s]}`], omena: ['omenapuu', (s) => `t:pommier-${FRV[s]}`] };
add(Object.fromEntries(Object.entries(PUU).flatMap(([b, [w, t]]) => AIKA.map((s) => [`${b}-${s}`, [`${w} ${AIKAN[s]}`, t(s)]]))));
const puu = (b, s, more) => ({ say: `Miltä ${PUU[b][0]} näyttää, kun ulkona on tällaista?`, r: `${b}-${s}`, x: AIKA.filter((q) => q !== s).map((q) => `${b}-${q}`), ...more });
p('K-962', 'omapuu', 'Oma puumme koko vuoden',
  ['Katso säätä. Mikä puu sopii siihen? Ympyröi se.', 'Yhdessä kuvassa on jo numero 1. Mitä sitten tulee? Kirjoita 2, 3 ja 4.', 'Kuuntele. Mikä puu se on? Ympyröi se. Piirrä alas oma puumme.'],
  'Lapsi seuraa samaa puuta syksystä kesään, huomaa, mikä siinä muuttuu, ja yhdistää puun jokaisen asun oikeaan vuodenaikaan.', 'Seuraan samaa puuta vuoden ympäri ja huomaan, mikä muuttuu.',
  {
    zonder: ['lov'],
    lv: [
      { zo: 'Valitkaa yhdessä puu läheltä. Käykää sen luona syyskuussa, tammikuussa, huhtikuussa ja toukokuussa ja ottakaa kuva aina samasta paikasta. Monisteessa lapsi katsoo vasemmalta, millainen sää on, ja ympyröi puun, joka sopii siihen.',
        b: [kies({ n: 4, h: 690, picMax: 138, leadW: 176, free: true, namen: false, bank: AIKA.flatMap((s, i) => [puu('koivu', s, { lead: `s:${FRV[s]}#${i}`, g: s }), puu('omena', s, { lead: `s:${FRV[s]}#${i + 3}`, g: s })]) })],
        praat: 'Miltä puumme näytti tänään? Mikä oli toisin kuin viimeksi?' },
      { zo: (v) => (v % 4 === 1 ? 'Esiopetusvuosi alkaa syksyllä, siksi syksyllä on jo numero 1. Lapsi etsii talven, kevään ja kesän ja kirjoittaa ruutuihin 2, 3 ja 4. Kysy lopuksi, mitä tulee kesän jälkeen.' : 'Vuosi jatkuu aina samassa järjestyksessä, alkoipa se mistä tahansa. Yhdessä kuvassa on jo numero 1. Lapsi kirjoittaa ruutuihin 2, 3 ja 4. Kysy lopuksi, mitä tulee viimeisen kuvan jälkeen.'),
        b: [orde({ cols: 2, h: 690, given: 1, rijen: [['koivu', 0], ['omena', 1], ['koivu', 2], ['omena', 3], ['omena', 0]].map(([b, van]) => AIKA.slice(van).concat(AIKA.slice(0, van)).map((s) => ({ w: AIKAN[s], p: PUU[b][1](s) }))) })],
        praat: 'Milloin on sinun syntymäpäiväsi? Miltä puumme näyttää silloin?' },
      { zo: 'Lue koko lause, ennen kuin lapsi alkaa etsiä. Muistettavana on kaksi asiaa: mikä puu ja mikä vuodenaika. Alhaalle lapsi piirtää oman puumme sellaisena kuin se on nyt.',
        b: [kies({ n: 3, k: 4, h: 440, picMax: 126, free: true, namen: false, bank: [
          { say: 'Puussa on punaisia hedelmiä. Muutama on jo pudonnut maahan.', r: 'omena-syksy', x: ['omena-kevat', 'omena-talvi', 'koivu-syksy', 'koivu-kesa'] },
          { say: 'Runko on valkoinen, ja lehdet ovat keltaisia.', r: 'koivu-syksy', x: ['omena-syksy', 'koivu-talvi', 'koivu-kesa', 'omena-kesa'] },
          { say: 'Puu on täynnä vaaleita kukkia. Kimalaisilla on kiire.', r: 'omena-kevat', x: ['koivu-kevat', 'omena-kesa', 'omena-talvi', 'koivu-syksy'] },
          { say: 'Runko on valkoinen, ja pienet lehdet ovat aivan vaaleanvihreitä.', r: 'koivu-kevat', x: ['omena-kevat', 'koivu-syksy', 'koivu-talvi', 'omena-kesa'] },
          { say: 'Runko on valkoinen, ja oksilla on lunta.', r: 'koivu-talvi', x: ['omena-talvi', 'koivu-syksy', 'omena-kevat', 'koivu-kesa'] },
          { say: 'Runko on ruskea. Oksilla ei ole yhtään lehteä.', r: 'omena-talvi', x: ['koivu-talvi', 'omena-syksy', 'koivu-kevat', 'omena-kesa'] },
          { say: 'Runko on valkoinen, ja lehdet ovat isoja ja tummanvihreitä.', r: 'koivu-kesa', x: ['omena-kesa', 'koivu-syksy', 'koivu-talvi', 'omena-kevat'] },
        ] }), teken({ h: 230 })],
        weten: 'Paljas puu ei ole kuollut. Uusien lehtien silmut ovat oksissa valmiina jo talvella. Käykää katsomassa niitä yhdessä.',
        praat: 'Miltä puumme näyttää, kun käymme sen luona seuraavan kerran?' },
    ],
  });

/* ---------------------------------------------------------------- K-746 */
const SAA = [['x:turskog', 'Lapset kävelevät metsässä. Saako niin tehdä?', 'metsässä saa kävellä'], ['x:baertur', 'Lapsi ja aikuinen poimivat mustikoita. Saako niin tehdä?', 'marjoja saa poimia'], ['k:teltlangt', 'Kaksi retkeilijää pystyttää teltan yöksi kauas taloista. Saako niin tehdä?', 'kauas pihoista saa mennä yöksi telttaan'], ['x:blomstereng', 'Lapsi poimii niityltä muutaman tavallisen kukan. Saako niin tehdä?', 'tavallisia kukkia saa poimia'], ['k:skijorde', 'Lapset hiihtävät lumisen pellon yli. Saako niin tehdä?', 'talvella saa hiihtää pellolla']].map(([q, say, key]) => ({ p: q, say, key, ok: true }));
const EI = [['x:soppel', 'Retkeilijät jättävät roskat metsään. Saako niin tehdä?', 'roskat viedään kotiin'], ['x:reirjag', 'Lapsi ottaa pesän ja hätistää linnun pois. Saako niin tehdä?', 'pesä jätetään rauhaan'], ['x:knekktre', 'Lapsi katkoo elävän puun oksia. Saako niin tehdä?', 'puu elää, maasta saa ottaa risuja'], ['x:telthage', 'Lapsi pystyttää teltan vieraan ihmisen pihalle kysymättä lupaa. Saako niin tehdä?', 'pihalle tarvitaan lupa'], ['k:kornjorde', 'Lapset juoksevat pellolla, jossa vilja kasvaa. Saako niin tehdä?', 'vilja tallautuu, kierrämme pellon']].map(([q, say, key]) => ({ p: q, say, key, ok: false }));
const RETKI = [['Metsässä saa kävellä, vaikka se ei ole oma.', true], ['Viemme eväspaperit ja banaaninkuoret kotiin.', true], ['Marjoja saa poimia metsästä ämpäriin.', true], ['Kysymme aikuiselta, ennen kuin maistamme marjaa.', true], ['Kun lintu istuu pesässä, menemme hiljaa pois.', true], ['Maasta saa ottaa kuivia risuja majaan.', true], ['Suljemme portin, jos laitumella on eläimiä.', true], ['Appelsiininkuoret saa heittää mättäälle.', false], ['Linnunpoikasen saa viedä kotiin hoitoon.', false], ['Lapset saavat tehdä nuotion, jos on kylmä.', false], ['Teltan saa panna vieraan talon pihalle kysymättä.', false], ['Nuoren puun saa katkaista kepiksi.', false], ['Muurahaispesää saa kaivaa kepillä.', false]].map(([t, ok]) => ({ t, ok }));
add({ rPullo: ['tyhjä pullo', 'o:bouteillefermee'], rPussi: ['muovipussi', 'o:sachet'], rPaperi: ['eväspaperi', 'm:matpapir'], rTolkki: ['tyhjä kaakaotölkki', 'n:chocomel'], rMaito: ['tyhjä maitotölkki', 'su/mjolkpaket-ensam~1'] });
p('K-746', 'saako', 'Saanko tehdä näin metsässä?',
  ['Katso kuvaa. Saako niin tehdä? Ympyröi oikea peukalo.', 'Saako niin tehdä? Ympyröi peukalo. Ympyröi sitten kolme roskaa, jotka viedään kotiin.', 'Kuuntele. Onko se totta? Ympyröi peukalo. Piirrä alas retki.'],
  'Lapsi oppii, mitä metsässä saa tehdä jokaisenoikeudella, mitä ei saa tehdä ja miten pidämme huolta puista, pesistä ja omista roskistamme.', 'Tiedän, mitä metsässä saa tehdä ja miten pidän siitä huolta.',
  {
    letop: 'Avotulen teko ei kuulu jokaisenoikeuksiin: siihen tarvitaan aikuinen ja maanomistajan lupa, ja metsäpalovaroituksen aikana avotulta ei tehdä lainkaan. Tarkistakaa punkit retken jälkeen.',
    weten: 'Jokaisenoikeudella saa liikkua, marjastaa, sienestää ja yöpyä lyhyen ajan teltassa toisenkin metsässä. Pihalle ja kasvavalle pellolle ei mennä. Rauhoitetut kasvit ja lintujen pesät jätetään rauhaan.',
    lv: [
      { zo: 'Kerro ensin: Suomessa kaikki saavat liikkua metsässä, vaikka metsä olisi jonkun toisen. Sen nimi on jokaisenoikeus. Lue sitten kuvan lause. Peukalo ylös tarkoittaa: saa tehdä. Peukalo alas tarkoittaa: ei saa. Lapsi ympyröi toisen.',
        b: [oordeel({ n: 4, h: 690, bank: SAA.concat(EI) })], praat: 'Missä metsässä me käymme? Mitä teet siellä mieluiten?' },
      { zo: 'Lue kuvan lause. Lapsi ympyröi peukalon. Pysähtykää jokaisen kuvan kohdalla: Kenestä tai mistä tämä sääntö pitää huolta? Viimeisellä rivillä lapsi siivoaa metsän: hän ympyröi kolme roskaa. Metsän omat tavarat jäävät metsään.',
        b: [oordeel({ n: 4, cols: 2, h: 420, bank: SAA.concat(EI) }), alle({ need: 3, n: 6, cols: 3, h: 250, say: 'Mitkä kolme ovat roskia?', ja: ['rPullo', 'rPussi', 'rPaperi', 'rTolkki', 'rMaito'], nee: ['kManty', 'sammal', 'sulka', 'keppi', 'kivi', 'tatti'] })], praat: 'Kuka jää metsään, kun me lähdemme kotiin?' },
      { zo: 'Lue lause. Lapsi kertoo omin sanoin, mitä hän ajattelee, ja ympyröi sitten peukalon: ylös, jos lause on totta, ja alas, jos se ei ole. Alhaalle hän piirtää, mitä hän tekee mieluiten metsäretkellä.',
        b: [klopt({ n: 5, h: 470, bank: RETKI }), teken({ h: 200 })], praat: 'Mikä retkisääntö on tärkein? Keksikää yksi oma sääntö ryhmälle.' },
    ],
  });

/* ---------------------------------------------------------------- K-145 */
add({ sKantarelli: ['kantarelli', 'su/kantarell~1'], sTatti: ['herkkutatti', 'su/karljohan~1'], sUkko: ['ukonsieni', 'su/fjallskivling'] });
const NAEN = { w: 'lapsi huomaa sienen', p: 'a:svamphitta' }, KUTSU = { w: 'lapsi näyttää sienen aikuiselle', p: 'a:svampvisa' }, KAVELY = { w: 'kävelemme metsässä aikuisen kanssa', p: 'a:skogvuxen' }, PESU = { w: 'lapsi pesee kädet', p: 'a:tvatta' }, PIIRROS = { w: 'sienestä on piirros paperilla', p: 'm:sopptegning' };
const SIENET = ['kantarelli', 'tatti', 'karpassieni', 'sUkko'];
const SIENI = [['Tämä sieni on keltainen kuin auringon läikkä, ja lakki on kuin suppilo.', 'kantarelli'], ['Tämän sienen lakki on punainen, ja siinä on valkoisia pilkkuja.', 'karpassieni'], ['Tämän sienen lakki on ruskea ja jalka on paksu.', 'tatti'], ['Tämän sienen jalka on pitkä ja ohut, ja jalassa on rengas.', 'sUkko'], ['Tällä sienellä ei ole renkaita eikä pilkkuja. Se on keltainen kauttaaltaan.', 'kantarelli'], ['Tämän sienen lakki on kuin avattu sateenvarjo, jossa on ruskeita täpliä.', 'sUkko'], ['Tämä sieni on pullea: lakki on kuin ruskea sämpylä.', 'tatti'], ['Tämän sienen näkee kaukaa, koska lakki on kirkkaanpunainen.', 'karpassieni']].map(([say, r]) => ({ say, r, g: r, x: SIENET.filter((q) => q !== r) }));
p('K-145', 'sieni', 'Sieni: katson ja näytän aikuiselle',
  ['Mitä tapahtuu ensin? Kirjoita 1, 2 ja 3. Piirrä viimeiseen ruutuun sieni.', 'Kuuntele. Mikä sieni se on? Ympyröi se.', 'Kuuntele. Toimiiko lapsi oikein? Ympyröi peukalo. Piirrä alas sieni.'],
  'Lapsi katsoo sieniä läheltä, kuvailee niiden värejä ja muotoja ja oppii säännön: näytän sienen aina aikuiselle enkä maista mitään.', 'Katson sientä läheltä ja näytän sen aikuiselle. En maista.',
  {
    letop: 'Metsässä kasvaa sieniä, jotka ovat tappavan myrkyllisiä, ja niistä valkokärpässieni muistuttaa syötäviä sieniä. Lapsi ei maista sieniä eikä pane sormia suuhun ennen käsienpesua. Jos lapsi on maistanut sientä, soittakaa heti Myrkytystietokeskukseen: 0800 147 111, auki aina.',
    lv: [
      { zo: 'Näytelkää tilanne ensin itse: näen sienen, pysähdyn ja kutsun aikuisen. Kertokaa sitten, mitä kuvissa tapahtuu. Lapsi kirjoittaa ruutuihin 1, 2 ja 3 ja piirtää viimeiseen ruutuun sienen, jonka hän on nähnyt.',
        b: [orde({ cols: 2, h: 690, last: 'x', rijen: [[NAEN, KUTSU, PESU], [KAVELY, NAEN, KUTSU], [KAVELY, NAEN, PESU], [NAEN, KUTSU, PIIRROS], [KAVELY, KUTSU, PESU]] })], key: 'Viimeiseen ruutuun lapsi piirtää sienen.', praat: 'Miksi aikuisen täytyy tuntea sieni, ennen kuin se pannaan koriin?' },
      { zo: 'Katsokaa ensin sienen osat: lakki ja jalka. Lue vihje. Lapsi katsoo värejä ja muotoja ja ympyröi oikean sienen. Tässä ei arvata, mitkä sienet ovat syötäviä: sen tietää aikuinen.',
        b: [kies({ n: 4, h: 690, picMax: 150, free: true, dubbel: 1, bank: SIENI })], weten: 'Kantarelli on sama sieni kuin keltavahvero. Kärpässienet kuuluvat metsään: monet eläimet ja puut tarvitsevat sieniä, joten niitä ei potkita rikki.', praat: 'Minkä sienen olet nähnyt oikeasti? Missä se kasvoi?' },
      { zo: 'Lue, mitä lapsi tekee. Peukalo ylös tarkoittaa: hän toimii oikein. Peukalo alas tarkoittaa: jotain pitäisi tehdä toisin. Alhaalle lapsi piirtää sienen, jossa näkyvät lakki ja jalka.',
        b: [klopt({ n: 5, h: 470, bank: [
          { t: 'Eetu näkee sienen. Hän kutsuu aikuisen katsomaan.', ok: true }, { t: 'Aada ottaa sienestä kuvan yhdessä aikuisen kanssa.', ok: true }, { t: 'Samir kysyy aikuiselta: Mikä sieni tämä on?', ok: true }, { t: 'Onni pesee kädet sieniretken jälkeen.', ok: true }, { t: 'Sofia katsoo sientä suurennuslasilla ja jättää sen kasvamaan.', ok: true }, { t: 'Ilona ei tunne sientä. Hän ei koske siihen.', ok: true }, { t: 'Leevi sanoo kaverille: Älä maista, kysytään ensin.', ok: true },
          { t: 'Oliver maistaa sienestä pienen palan.', ok: false, key: 'mitään ei maisteta' }, { t: 'Amira syö sienen, koska se näyttää kauniilta.', ok: false, key: 'kaunis sieni voi olla myrkyllinen' }, { t: 'Eino panee sienen taskuun eikä kerro siitä kenellekään.', ok: false, key: 'aikuiselle kerrotaan aina' }, { t: 'Venla syö eväät heti, vaikka kädet ovat sienestä likaiset.', ok: false, key: 'kädet pestään ensin' }, { t: 'Aino antaa sienen pikkuveljelle maistettavaksi.', ok: false, key: 'kukaan ei maista' }, { t: 'Väinö potkii kaikki polun sienet rikki.', ok: false, key: 'sienet saavat kasvaa' },
        ] }), teken({ h: 200 })], praat: 'Miten kerrot kaverille, että sientä ei maisteta?' },
    ],
  });

/* ---------------------------------------------------------------- K-102 */
const E1 = { w: 'lapsi jää puun luo', p: 'a:n1' }, E2 = { w: 'lapsi panee pipon päähän', p: 'a:n2' }, E3 = { w: 'lapsi puhaltaa pilliin', p: 'a:n3' }, E4 = { w: 'aikuinen löytää lapsen', p: 'a:n4' };
add({ eReppu: ['reppu', 'camping/backpack'], pilli: ['pilli', 'o:visselpipa'], hvesi: ['vesipullo', 'su/trinkflasche'], evaat: ['eväsrasia', 'classroom/lunchbox'], liivi: ['huomioliivi', 'o:reflexvast'], paita: ['lämmin paita', 'o:troja'], istuin: ['istuinalusta', 'w:sittdyna'], herkello: ['herätyskello', 'around the house/alarm_clock'], juhlahattu: ['juhlahattu', 'accessories/party_hat'], peli: ['peliohjain', 'toys/video_game'], tohvelit: ['tohvelit', 'clothing/slippers'] });
p('K-102', 'eksyn', 'Jos eksyn metsään: jään puun luo',
  ['Lapsi on eksynyt. Mitä tapahtuu ensin? Kirjoita 1, 2 ja 3. Piirrä alas oma puusi.', 'Mitkä neljä tavaraa auttavat metsäretkellä? Ympyröi ne.', 'Kuuntele. Mitä teet? Ympyröi oikea numero. Piirrä alas itsesi puun luona.'],
  'Lapsi oppii, mitä hän tekee, jos hän eksyy metsässä: hän jää yhden puun luo, pysyy lämpimänä ja vastaa, kun häntä huudetaan.', 'Tiedän, mitä teen, jos eksyn: jään puun luo ja vastaan.',
  {
    letop: 'Puhukaa asiasta rauhallisesti ja harjoitelkaa pihalla. Kerro lapsille, ettei kukaan suutu eksyneelle: kaikki etsivät häntä. Jos lapsi katoaa, soittakaa 112. Ukkosella ei jäädä yksinäisen korkean puun alle.',
    weten: 'Lapsi löytyy nopeammin, kun hän ei kulje eteenpäin. Harjoitelkaa yhdessä kutsua, johon kaikki vastaavat, ja sopikaa ennen jokaista retkeä, mihin asti saa mennä.',
    lv: [
      { zo: 'Leikkikää tilanne ensin pihalla: jokainen valitsee puun, jää sen luo ja vastaa, kun aikuinen huutaa. Kertokaa sitten, mitä kuvissa tapahtuu, ja kirjoittakaa numerot. Alhaalle lapsi piirtää puun, jonka luo hän jäisi.',
        b: [orde({ cols: 3, h: 330, nr: false, rijen: [[E1, E3, E4], [E1, E2, E4], [E2, E3, E4], [E1, E2, E3], [KAVELY, E1, E4]] }), teken({ h: 340 })], praat: 'Mitä huudat, kun joku huutaa sinun nimeäsi?' },
      { zo: 'Pakatkaa ensin oikea reppu yhdessä. Nimetkää sitten kuvat. Lapsi ympyröi neljä tavaraa, jotka auttavat, jos retki venyy pitkäksi tai joku eksyy.',
        b: [alle({ need: 4, n: 9, cols: 3, h: 690, picMax: 150, say: 'Mitkä neljä tavaraa auttavat metsäretkellä?', ja: ['pilli', 'hvesi', 'evaat', 'liivi', 'paita', 'istuin', 'pipo'], nee: ['herkello', 'juhlahattu', 'peli', 'tohvelit', 'palapeli', 'imuri'] })], praat: 'Mihin tarvitset pilliä? Mihin huomioliiviä?' },
      { zo: 'Lue kysymys ja kolme vastausta. Nosta yksi sormi jokaiselle vastaukselle. Lapsi ympyröi numeron ja kertoo, miksi se on hyvä neuvo. Alhaalle hän piirtää itsensä oman puunsa luo.',
        b: [hoor({ n: 4, h: 500, bank: [
          { v: 'Et näe enää ryhmää. Mitä teet ensin?', r: 'pysähdyn puun luo', x: ['juoksen eteenpäin niin kovaa kuin pääsen', 'menen piiloon tiheään kuusikkoon'] },
          { v: 'Sinulla tulee kylmä, kun odotat. Mitä teet?', r: 'panen pipon päähän ja hypin puun vieressä', x: ['riisun takin, jotta juoksen nopeammin', 'menen makaamaan märälle maalle'] },
          { v: 'Joku huutaa nimeäsi. Mitä teet?', r: 'vastaan niin kovaa kuin jaksan', x: ['olen aivan hiljaa, etten häiritse', 'juoksen toiseen suuntaan'] },
          { v: 'Miksi jäät yhteen paikkaan?', r: 'silloin minut on helpompi löytää', x: ['silloin puu ei kaadu', 'silloin ei ala sataa'] },
          { v: 'Sinulla on pilli. Milloin puhallat siihen?', r: 'kun tarvitsen apua', x: ['vain silloin, kun löydän marjoja', 'en koskaan, se on liian kova ääni'] },
          { v: 'Onko joku vihainen sinulle, kun eksyt?', r: 'ei, kaikki haluavat löytää minut', x: ['on, siksi menen piiloon', 'on, siksi lähden yksin kotiin'] },
          { v: 'Mitä sovimme ennen retkeä?', r: 'miten pitkälle saa mennä', x: ['kuka juoksee ensin pois', 'kuka piiloutuu parhaiten'] },
          { v: 'Miksi puemme retkelle huomioliivin?', r: 'silloin minut näkee kaukaa', x: ['silloin en kastu sateella', 'silloin osaan kiivetä puuhun'] },
          { v: 'Koirapartio etsii sinua, ja koira haukkuu. Mitä teet?', r: 'jään paikalleni ja huudan', x: ['juoksen karkuun', 'kiipeän korkealle puuhun'] },
          { v: 'Ilta alkaa hämärtyä. Mitä teet?', r: 'pysyn saman puun luona', x: ['lähden etsimään toista metsää', 'kävelen järven rantaan yksin'] },
        ] }), teken({ h: 170 })], praat: 'Minkä puun luo sinä jäisit? Millainen puu suojaa sateelta?' },
    ],
  });

/* ---------------------------------------------------------------- K-963 */
const NUKKUU = ['siili', 'lepakko', 'sammakko', 'karhu', 'kotiloelain'], MUUTTAA = ['paasky', 'kaki', 'kurki', 'vastarakki'], VALVOO = ['orava', 'talitiainen', 'janis', 'hirvi', 'kettu', 'harakka', 'punatulkku'];
p('K-963', 'talveksi', 'Miten eläimet valmistautuvat talveen?',
  ['Kuuntele. Mikä eläin se on? Ympyröi se.', 'Nukkuuko eläin, muuttaako se vai onko se hereillä? Väritä ympyrä.', 'Kuuntele kysymys. Ympyröi oikea numero. Piirrä alas eläin talvella.'],
  'Lapsi oppii, miten Suomen eläimet selviävät talvesta: osa nukkuu, osa muuttaa etelään ja osa pysyy hereillä ja etsii ruokaa.', 'Tiedän, mitkä eläimet nukkuvat, muuttavat tai valvovat talvella.',
  {
    zonder: ['lov'],
    lv: [
      { zo: 'Lue lause ja nimetkää rivin kolme eläintä. Lapsi ympyröi eläimen, josta lause kertoo.',
        b: [kies({ n: 4, h: 690, picMax: 138, bank: [
          { say: 'Tämä eläin nukkuu koko talven lehtikasan alla kerällä.', r: 'siili', x: ['talitiainen', 'kettu', 'lehma', 'hirvi'] }, { say: 'Tämä lintu lentää Afrikkaan, ennen kuin talvi tulee.', r: 'paasky', x: ['kana', 'talitiainen', 'harakka'] },
          { say: 'Tämä eläin on piilottanut siemeniä ja sieniä. Se etsii niitä, kun sillä on nälkä.', r: 'orava', x: ['paasky', 'sammakko', 'kana', 'koira'] }, { say: 'Tämä eläin nukkuu pää alaspäin viileässä kolossa.', r: 'lepakko', x: ['hirvi', 'lammas', 'koira', 'talitiainen'] },
          { say: 'Tämän eläimen turkki muuttuu talveksi valkoiseksi.', r: 'valkojanis', x: ['hirvi', 'sammakko', 'orava', 'kissa'] }, { say: 'Tämä iso eläin syö oksia, kun maassa on lunta.', r: 'hirvi', x: ['sammakko', 'paasky', 'siili', 'kissa'] },
          { say: 'Tämä pieni lintu tulee pakkasella ruokintapaikalle.', r: 'talitiainen', x: ['kaki', 'lehma', 'siili', 'sammakko'] }, { say: 'Tämä iso eläin nukkuu talven pesässään.', r: 'karhu', x: ['hirvi', 'lammas', 'lehma', 'hevonen'] },
          { say: 'Tämä eläin kuuntelee, missä myyrä liikkuu lumen alla.', r: 'kettu', x: ['sammakko', 'lammas', 'kana', 'mato'] }, { say: 'Tämä lintu lentää suuressa aurassa etelään ja huutaa kovaa.', r: 'kurki', x: ['kana', 'harakka', 'orava'] },
          { say: 'Tämä eläin nukkuu talven vedessä tai maan kolossa. Keväällä se kurnuttaa.', r: 'sammakko', x: ['harakka', 'janis', 'hevonen', 'kissa'] },
        ] })],
        praat: 'Mitä me ihmiset teemme, kun tulee kylmä?' },
      { zo: 'Lue eläimen nimi ja anna lapsen arvata ensin. Auta kysymyksellä: Löytääkö tämä eläin ruokaa talvella? Lapsi värittää yhden ympyrän jokaiselta riviltä.',
        b: [tabel({ n: 6, h: 690, headH: 124, colPx: 78, kop: [['nukkuu', 'se nukkuu', 'o:h-dort'], ['muuttaa', 'se muuttaa pois', 'o:h-part'], ['hereilla', 'se on hereillä', 'o:h-reste']], bak: [NUKKUU, MUUTTAA, VALVOO] })],
        weten: 'Orava viihtyy kovalla pakkasella pesässään, mutta se ei nuku talviunta. Osa joutsenista jää Suomeen, jos vedet pysyvät sulina. Karhu nukkuu kevyesti ja voi herätä, joten karhunpesän lähelle ei mennä.',
        praat: 'Pääskynen syö hyönteisiä. Miksi se ei voi olla täällä talvella?' },
      { zo: 'Lue kysymys ja kolme vastausta. Nosta yksi sormi jokaiselle vastaukselle. Lapsi ympyröi numeron ja perustelee. Alhaalle hän piirtää eläimen sen talvipaikkaan.',
        b: [hoor({ n: 4, h: 500, leadW: 130, bank: [
          { v: 'Miksi siili syö syksyllä niin paljon?', r: 'talvella se ei syö mitään', x: ['se lähtee pitkälle matkalle Afrikkaan', 'se haluaa juosta kovempaa'], lead: 'forest creatures/hedgehog' },
          { v: 'Miksi pääskynen lähtee Suomesta?', r: 'täällä ei ole talvella hyönteisiä', x: ['se haluaa rakentaa uuden pesän', 'se ei pidä auringosta'], lead: 'birds 2/swallow' },
          { v: 'Miksi orava piilottaa siemeniä ja sieniä?', r: 'niin sillä on ruokaa talvella', x: ['se leikkii piilosta lintujen kanssa', 'se rakentaa niistä talon'], lead: 'su/ekorre' },
          { v: 'Miten talitiainen pysyy lämpimänä?', r: 'se pörhistää höyhenensä', x: ['se nukkuu koko talven lehtien alla', 'se menee siilin viereen nukkumaan'], lead: 'o:talgoxe' },
          { v: 'Löydät lehtikasasta nukkuvan siilin. Mitä teet?', r: 'annan sen nukkua', x: ['vien sen sisälle lämpimään', 'herätän sen ja annan sille ruokaa'], lead: 'o:h-dort' },
          { v: 'Mitä hyötyä jänikselle on valkoisesta turkista?', r: 'sitä on vaikea nähdä valkoisessa lumessa', x: ['se ei tarvitse enää ruokaa', 'se juoksee nopeammin kuin kesällä'], lead: 'w:vithare' },
          { v: 'Miksi ruokimme lintuja pakkasella?', r: 'niiden on vaikea löytää ruokaa lumen alta', x: ['silloin pääskyset tulevat takaisin', 'silloin puu näyttää kauniimmalta'], lead: 'su/lintulauta' },
          { v: 'Miten kurjet lentävät etelään?', r: 'yhdessä isossa parvessa', x: ['yksi kerrallaan, joka päivä eri lintu', 'vain silloin, kun sataa'], lead: 'su/kranich' },
          { v: 'Mitä karhu tekee talvella?', r: 'se nukkuu pesässään', x: ['se muuttaa lämpimään maahan', 'se kalastaa jään päällä joka päivä'], lead: 'w:brunbjorn' },
          { v: 'Mitä hirvi syö, kun lunta on paljon?', r: 'oksia ja männyn versoja', x: ['ruohoa niityltä', 'mustikoita metsästä'], lead: 'animals/moose' },
        ] }), teken({ h: 170 })],
        praat: 'Miten voimme auttaa pihan eläimiä? Miettikää lehtikasaa pihan nurkassa ja lintujen ruokintaa.' },
    ],
  });

/* ---------------------------------------------------------------- K-691 */
add({ oksat: ['oksat', 'o:branches'], heina: ['ruoho', 'spring/grass'], kala: ['kala', 'At the Supermarket/fish'], talipallo: ['talipallo', 'w:talgboll'], karpanen: ['kärpänen', 'o:mouche'], kukka: ['kukka', 'su/pflanze-margerite'], apila: ['apila', 'su/pflanze-weissklee'], toukka: ['toukka', 'forest creatures/caterpillar'], jyvat: ['jyvät', 'su/getreide-reif'], karkki: ['karkki', 'At the Supermarket/candy'] });
const SYO = [['hirvi', 'oksat', ['mato', 'kala', 'hiiri', 'karpanen']], ['kettu', 'hiiri', ['oksat', 'kapy1', 'heina', 'karkki']], ['oravat', 'kapy1', ['kala', 'heina', 'mato', 'karkki']], ['siili', 'mato', ['oksat', 'kapy1', 'heina', 'karkki']], ['sammakko', 'karpanen', ['porkkana', 'kapy1', 'heina', 'oksat']], ['talitiainen', 'talipallo', ['hiiri', 'kala', 'oksat', 'heina']], ['pollo', 'hiiri', ['kapy1', 'heina', 'porkkana', 'kukka']], ['lehma', 'heina', ['hiiri', 'kala', 'mato', 'karkki']], ['kimalainen', 'kukka', ['hiiri', 'kapy1', 'kala', 'mato']], ['janis', 'apila', ['kala', 'hiiri', 'mato', 'karpanen']], ['tikka', 'toukka', ['heina', 'kala', 'porkkana', 'karkki']]];
add({ kapy1: ['käpy', 'su/grankotte~1'], oravat: ['orava', 'k:oravatyhja'] });   // empty paws: the picture must not tell the food
const GEN = { hirvi: 'hirvi', kettu: 'kettu', oravat: 'orava', siili: 'siili', sammakko: 'sammakko', talitiainen: 'talitiainen', pollo: 'pöllö', lehma: 'lehmä', kimalainen: 'kimalainen', janis: 'metsäjänis', tikka: 'palokärki' };
/* a bumblebee eats no flower but what is in it */
const KYSY = (d) => (d === 'kimalainen' ? 'Mistä kimalainen saa ruokansa?' : `Mitä ${GEN[d]} syö?`), VAST = (d, r) => `${GEN[d]}: ${wOf(r)}${d === 'kimalainen' ? ' (mettä ja siitepölyä)' : ''}`;
/* level 2: four pairs of which no animal eats the food of another */
const PARIT = [['pollo', 'oravat', 'sammakko', 'lehma'], ['talitiainen', 'hirvi', 'kimalainen', 'kettu'], ['pollo', 'hirvi', 'kimalainen', 'siili'], ['oravat', 'hirvi', 'pollo', 'sammakko'], ['oravat', 'kimalainen', 'siili', 'lehma']];
p('K-691', 'syovat', 'Mitä eläimet syövät?',
  ['Mitä eläin syö? Ympyröi yksi kuva joka riviltä.', 'Mitä kukin eläin syö? Vedä viiva pisteestä pisteeseen.', 'Kuuntele arvoitus. Mikä eläin se on? Ympyröi se. Piirrä alas eläin syömässä.'],
  'Lapsi yhdistää Suomen metsän ja maatilan eläimet niiden ruokaan ja huomaa, että osa eläimistä syö kasveja ja osa toisia eläimiä.', 'Tiedän, mitä metsän ja maatilan eläimet syövät.',
  {
    letop: 'Villieläimiä katsotaan kaukaa. Niitä ei syötetä kädestä eikä niille viedä ihmisten ruokaa. Lintujen ruokinta aloitetaan, kun pakkaset tulevat, ja paikka pidetään puhtaana.',
    lv: [
      { zo: 'Leikkikää ensin eläimiä: Miten kettu hiipii? Miten hirvi kurottaa oksaa? Nimetkää sitten rivin kuvat. Lapsi ympyröi sen, mitä eläin syö.',
        b: [kies({ n: 4, h: 690, picMax: 138, leadW: 150, free: true, bank: SYO.map(([d, r, x]) => ({ say: KYSY(d), lead: K.pOf(d), r, x, key: VAST(d, r) })) })], praat: 'Mitä sinä syöt, mitä jäniskin syö?' },
      { zo: 'Nimetkää ensin eläimet vasemmalta ja sitten ruoat oikealta. Lapsi vetää viivan eläimestä sen ruokaan ja kertoo, mistä eläin löytää ruokansa.',
        b: [wissel(...PARIT.map((l) => lijn({ n: 4, h: 690, picMax: 140, noem: true, paren: l.map((d) => ({ l: d, r: SYO.find((q) => q[0] === d)[1], say: KYSY(d) })) })))], praat: 'Kuka näistä eläimistä syö kasveja? Kuka syö toisia eläimiä?' },
      { zo: 'Lue arvoitus kahdesti. Anna lapsen miettiä ja katsoa kaikki neljä kuvaa. Alhaalle lapsi piirtää eläimen ja sen ruoan.',
        b: [kies({ n: 3, k: 4, h: 460, picMax: 120, free: true, bank: [
          { say: 'Minulla on pitkät jalat. Syön puiden oksia. Kuka olen?', r: 'hirvi', x: ['oravat', 'siili', 'janis', 'karhu'] }, { say: 'Kuorin käpyjä ja syön siemenet. Häntäni on tuuhea. Kuka olen?', r: 'oravat', x: ['kettu', 'siili', 'sammakko', 'hirvi'] },
          { say: 'Pyydystän hyönteisiä pitkällä kielelläni. Osaan hyppiä. Kuka olen?', r: 'sammakko', x: ['janis', 'siili', 'kettu', 'talitiainen'] }, { say: 'Hakkaan puuta nokallani ja löydän toukkia. Kuka olen?', r: 'tikka', x: ['pollo', 'talitiainen', 'harakka', 'kurki'] },
          { say: 'Lennän yöllä hiljaa ja pyydystän hiiriä. Kuka olen?', r: 'pollo', x: ['tikka', 'talitiainen', 'kana', 'kurki'] }, { say: 'Syksyllä syön paljon marjoja. Talven nukun pesässäni. Kuka olen?', r: 'karhu', x: ['hirvi', 'janis', 'oravat', 'kettu'] },
          { say: 'Imen kukista mettä ja surisen. Kuka olen?', r: 'kimalainen', x: ['perhonen', 'muurahainen', 'leppakerttu', 'hamahakki'] }, { say: 'Syön ruohoa, annan maitoa ja sanon ammuu. Kuka olen?', r: 'lehma', x: ['hevonen', 'possu', 'kana', 'lammas'] },
          { say: 'Odotan verkossani, että hyönteinen tarttuu siihen. Kuka olen?', r: 'hamahakki', x: ['muurahainen', 'leppakerttu', 'kimalainen', 'mato'] },
        ] }), teken({ h: 210 })], weten: 'Moni eläin syö sekä kasveja että eläimiä. Kettu syö myyriä, mutta myös marjoja. Karhu syö marjoja, muurahaisia ja kalaa.', praat: 'Keksi oma arvoitus: Mitä eläimesi syö, ja miten se liikkuu?' },
    ],
  });

/* ---------------------------------------------------------------- K-998 */
add({ sammalP: ['pehmeä sammal', 'su/mossa~1'], pesa: ['muurahaispesä', 'su/myrstack'], kolo: ['kolo kannossa', 'w:stubbhal'], koivunrunko: ['koivu', 'su/bjork'], manty: ['mänty', 'su/tall'], kuusi: ['kuusi', 'su/tanne'], purokivi: ['iso kivi', 'o:stenar'], ksyoty: ['oravan syömä käpy', 'w:kottekorre'], papanat: ['jäniksen papanoita', 'w:harplutt'], sieni: ['sieni', 'su/karljohan~2'], lammikko: ['lätäkkö', 'spring/puddle'], kanto: ['risu', 'o:pinne'], tuuli: ['tuuli', 'o:vind'], linnut: ['lintu', 'su/amsel~1'] });
/* the ladder of copies (also used by the theme year of the 3 to 5 year olds): on every level the first copy is for autumn, the second for spring, the third for summer, the fourth for winter, the fifth for any day of the year. Only what a Finnish forest really shows at that time */
const retki = (l) => (v) => l[(v - 1) % 5];
add({ lehtisilmu: ['lehtisilmuja', 'k:lehtisilmu'], pajunkissa: ['pajunkissoja', 'su/videkissar'], sinivuokko: ['sinivuokko', 'su/blasippa'], valkovuokko: ['valkovuokko', 'su/vitsippa'], kutu: ['sammakonkutua', 'su/sammakonkutu'], lumi: ['kylmä lumi', 'k:lumikasa'], narske: ['lumi narskuu kengän alla', 'w:vinterskor~1'] });
const BINGO = [['sieni', 'mPuolukka', 'lKoivuK', 'verkko', 'kKuusi', 'pesa'], ['lehtisilmu', 'sinivuokko', 'pajunkissa', 'kutu', 'pesa', 'kManty'], ['mMustikka', 'perhonen', 'muurahainen', 'kotiloelain', 'verkko', 'sudenkorento'], ['jJanis', 'jOrava', 'jKettu', 'punatulkku', 'koivu-talvi', 'ksyoty'], ['kKuusi', 'kManty', 'manty', 'ksyoty', 'papanat', 'kolo']];
const AISTIT = [
  [[['karpassieni', 'mPuolukka', 'koivu-syksy'], ['tuuli', 'kurki', 'orava'], ['sammalP', 'oksaKuusi', 'kanto']], [['sieni', 'mPihlaja'], ['tikka', 'joutsen'], ['oksaManty', 'purokivi']]],
  [[['lehtisilmu', 'sinivuokko', 'muurahainen'], ['linnut', 'tikka', 'kurki'], ['sammalP', 'kanto', 'oksaKuusi']], [['valkovuokko', 'kutu'], ['kimalainen', 'joutsen'], ['oksaManty', 'purokivi']]],
  [[['mMustikka', 'perhonen', 'kotiloelain'], ['kaki', 'kimalainen', 'linnut'], ['sammalP', 'koivunrunko', 'purokivi']], [['verkko', 'hamahakki'], ['tikka', 'tuuli'], ['kanto', 'oksaKuusi']]],
  [[['jJanis', 'punatulkku', 'ksyoty'], ['talitiainen', 'tikka', 'narske'], ['lumi', 'koivu-talvi', 'oksaKuusi']], [['jOrava', 'jKettu'], ['varis', 'tuuli'], ['lumi', 'kanto']]],
  [[['kKuusi', 'kolo', 'papanat'], ['tuuli', 'tikka', 'orava'], ['manty', 'oksaKuusi', 'kanto']], [['kManty', 'ksyoty'], ['talitiainen', 'tuuli'], ['manty', 'purokivi']]],
];
const SIVU = ['Tämä sivu on syysretkelle.', 'Tämä sivu on kevätretkelle.', 'Tämä sivu on kesäretkelle.', 'Tämä sivu on talviretkelle.', 'Tämä sivu sopii mihin vuodenaikaan tahansa.'], ALKU = (s) => retki(SIVU.map((x) => x + ' ' + s));
p('K-998', 'metsabingo', 'Metsäretki: katson, kuuntelen ja etsin',
  ['Etsi metsästä kuvien asiat. Kun löydät jonkin, väritä sen ympyrä.', 'Katso, kuuntele ja tunnustele. Väritä ympyrä, kun löydät.', 'Mitä näet, kuulet ja tunnet metsässä? Väritä ympyrä. Piirrä ruutuun oma löytösi.'],
  'Lapsi tutkii lähimetsää kaikilla aisteilla, etsii kuvien asioita, kertoo löydöistään ja piirtää jotain, minkä hän huomasi itse.', 'Tutkin metsää: katson, kuuntelen, tunnustelen ja kerron.',
  {
    letop: retki([
      'Sieniä ja marjoja vain katsotaan. Muurahaispesää ei sotketa.', 'Kukkia, silmuja ja sammakonkutua vain katsotaan, eikä lintujen tai muurahaisten pesiin kosketa. Lampien ja purojen rannalla aikuinen on aivan lasten vieressä.', 'Marjoja vain katsotaan, eikä mitään poimita. Hyttysiä ja muurahaisia ei tarvitse pelätä, mutta pitkät hihat ja lahkeet suojaavat.', 'Jäälle ei mennä. Jänis ja orava saavat olla rauhassa: katsomme jälkiä emmekä seuraa niitä loppuun asti.', 'Eläimiin ei kosketa, eikä kasveja poimita.',
    ].map((x, i) => `${x} Sopikaa ennen lähtöä, mihin asti saa mennä ja mistä merkistä kaikki kokoontuvat. Kuolleeseen lintuun ei kosketa. Pesemme kädet retken jälkeen${i < 3 ? ' ja tarkistamme, ettei iholla ole punkkeja' : ''}.`)),
    lv: [
      { zo: ALKU('Ottakaa moniste mukaan metsään kovalla alustalla. Jokaisella lapsella tai parilla on oma moniste. Lapsi värittää ympyrän, kun hän löytää kuvan asian. Kaikkea ei tarvitse löytää.'),
        b: [wissel(...BINGO.map((pool) => Z.bingo({ n: 6, cols: 2, h: 690, pool })))], key: 'Kaikki löydöt ovat oikein. Tyhjä ympyrä kertoo vain, ettei asiaa näkynyt tänään.', praat: 'Mikä löytö yllätti sinut?' },
      { zo: ALKU('Pysähtykää kolme kertaa: ensin katsotaan, sitten ollaan silmät kiinni ja kuunnellaan, lopuksi tunnustellaan. Lapsi värittää ympyrän, kun hän löytää kuvan asian.'),
        b: [wissel(...AISTIT.map(([[n, k, t]]) => eigen({ h: 690, k: 3, picMax: 124, leadW: 120, rijen: [{ lead: 'x:oog', say: 'Mitä näet?', o: n }, { lead: 'x:oor', say: 'Mitä kuulet?', o: k }, { lead: 'x:hand', say: 'Mitä tunnustelet kädellä?', o: t }] })))], key: 'Kaikki vastaukset ovat oikein.', praat: 'Mikä ääni kuului kauimpaa?' },
      { zo: ALKU('Jokaisen rivin lopussa on tyhjä ruutu. Siihen lapsi piirtää sellaista, minkä hän näki, kuuli tai tunsi itse ja mitä kuvissa ei ole. Piirtäkää vasta sisällä, jos sormia palelee.'),
        b: [wissel(...AISTIT.map(([, [n, k, t]]) => eigen({ h: 690, k: 2, picMax: 130, leadW: 120, leeg: true, rijen: [{ lead: 'x:oog', say: 'Mitä näet? Piirrä ruutuun jotain muuta, minkä näit.', o: n }, { lead: 'x:oor', say: 'Mitä kuulet? Piirrä ruutuun, mistä jokin toinen ääni tuli.', o: k }, { lead: 'x:hand', say: 'Mitä tunnustelet? Piirrä ruutuun jotain pehmeää tai karheaa.', o: t }] })))], key: 'Kaikki vastaukset ovat oikein.', praat: 'Kerro kaverille yhdestä löydöstäsi. Arvaako hän, mikä se on?' },
    ],
  });
module.exports = LIST;
