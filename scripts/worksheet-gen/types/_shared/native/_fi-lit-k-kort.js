/**
 * _fi-lit-k-kort.js: the pages of the Finnish esiopetus year that existed as maker templates only (batch fi-lit-k, 2026-12-24).
 * Two kinds, both for the catalogue only: a maker page (ctx.overrides, ctx.slotsOut) and every other language stay as they are.
 *   OMA   a page of our own instead of the template: a name page on which the adult writes the name of this child (K-581, K-625,
 *         K-523: the template prints Aino on every copy), and two rhyme pages with full rhymes only, from the vowel of the
 *         stressed first syllable on (K-537, K-538: the shared bank also pairs takka and piirakka).
 *   LISA  the page of the type with a page for the adult: the names of the pictures, how the game goes and the answers. A copy
 *         with a picture that is wrong in Finland (VAARA: an owl on the farm, a raccoon in the wood) or with an empty wagon that
 *         no Finnish word fills is drawn again; every other language and every maker page stays as it is.
 */
'use strict';
const K = require('./_fi-lit-k-kit.js');
const { NA, D, SV, W, T } = K;
const { velg, fast, tegn, tegnrad, felt, side, pickOf } = require('./_fi-lit-k-deler.js');
const { TAVUT, P, p, ps } = D;
const { strokeWordLane } = require('../../../primitives/trace-path.js');
const { makeRng } = require('../../../lib/rng.js');
const iso = (s) => s[0].toUpperCase() + s.slice(1);

/* ---------------------------------------------------------------- the child's own name */
const LAPSET = ['Aino', 'Leo', 'Venla', 'Omar', 'Sofia'];
const KUVIO = {
  pisteet: '<circle cx="8" cy="8" r="3.4" fill="#F2784B"/><circle cx="20" cy="20" r="3.4" fill="#146B5E"/>', raidat: '<path d="M-4,28 L28,-4 M10,42 L42,10" stroke="#146B5E" stroke-width="4"/>', aallot: '<path d="M0,8 q6,-8 12,0 t12,0 M0,20 q6,-8 12,0 t12,0" fill="none" stroke="#F2784B" stroke-width="3"/>',
  ruudut: '<path d="M0,0 H12 V12 H0 Z M12,12 H24 V24 H12 Z" fill="#146B5E"/>', siksak: '<path d="M0,10 l6,-7 6,7 6,-7 6,7 M0,22 l6,-7 6,7 6,-7 6,7" fill="none" stroke="#F2784B" stroke-width="3"/>', renkaat: '<circle cx="12" cy="12" r="7" fill="none" stroke="#146B5E" stroke-width="3"/>',
};
const KJ = Object.keys(KUVIO);
/** a letter-high tile filled with one pattern */
const kuvioruutu = (k, id, w = 118, h = 84) => `<div data-svk-panel="1" data-fik-kuvio="${k}" style="line-height:0;flex-shrink:0"><svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="display:block"><defs><pattern id="${id}" width="24" height="24" patternUnits="userSpaceOnUse">${KUVIO[k]}</pattern></defs><rect x="2" y="2" width="${w - 4}" height="${h - 4}" rx="12" fill="#FFFFFF"/><rect x="2" y="2" width="${w - 4}" height="${h - 4}" rx="12" fill="url(#${id})" stroke="#3A3530" stroke-width="2.4"/></svg></div>`;
const rivi = (h, html, just = 'space-between') => `<div class="vk-row" style="width:${W}px;height:${h}px;flex-shrink:0;display:flex;align-items:center;justify-content:${just};gap:12px">${html}</div>`;
const nro = (e) => SV.noOf(e.ctx) - 1;
const kuviot = fast(90, (e) => rivi(90, Array.from({ length: 5 }, (_, i) => KJ[(nro(e) * 2 + e.lv + i + Math.floor(nro(e) / 3)) % KJ.length]).map((k, i) => kuvioruutu(k, `fik${e.lv}${nro(e)}${i}`)).join('')));
const ruudut = (n, cols, h, gap = 12) => fast(Math.ceil(n / cols) * h + (Math.ceil(n / cols) - 1) * gap, () => `<div style="width:${W}px;flex-shrink:0;display:grid;grid-template-columns:repeat(${cols},1fr);grid-auto-rows:${h}px;gap:${gap}px">${Array.from({ length: n }, () => '<div class="vk-draw" data-dk-box data-vk-draw="1"></div>').join('')}</div>`);
const lane = (text, o) => strokeWordLane({ text, w: W - 30, stack: true, padLeft: 14, ...o }).svg;
/** what to do, shown with the name of a drawn child: once to look at, once on the dashes */
const malli = fast(118, (e) => { const n = LAPSET[(nro(e) + e.lv) % 5]; return rivi(118, `<div data-svk-panel="1" style="line-height:0;flex-shrink:0">${NA.HODE(n, 104)}</div><div data-fik-malli="${n}" style="line-height:0;flex:1 1 0;min-width:0;overflow:hidden">${lane(n, { w: 540, h: 56, glyphH: 36, reps: 2, emptyLast: false })}</div>`); });
const viivat = (n, h, g, eka = 0) => fast(n * h, () => `<div style="width:${W}px;flex-shrink:0">${Array.from({ length: n }, (_, i) => `<div data-fik-viiva="1" style="height:${h}px;line-height:0;display:flex;align-items:center">${i < eka ? `<div style="width:120px;flex-shrink:0">${K.small(i ? 'Katkoviivoin' : 'Malli', 'font-size:17px')}</div>` : '<div style="width:120px;flex-shrink:0"></div>'}<div style="flex:1 1 0;min-width:0;overflow:hidden">${lane('Aino', { w: W - 122, h: h - 8, glyphH: g, reps: 0, emptyLast: true })}</div></div>`).join('')}</div>`);

/* ---------------------------------------------------------------- full rhymes, from the vowel of the first syllable to the end */
const PARIT = [['kana', 'hana'], ['kukko', 'lukko'], ['kettu', 'lettu'], ['siili', 'tiili'], ['lokki', 'kokki'], ['possu', 'tossu'], ['kuu', 'puu'], ['jää', 'pää'], ['kukka', 'sukka'], ['saari', 'vaari'], ['muna', 'juna'], ['pannu', 'kannu'], ['lammas', 'hammas']];
const loppu = (w) => w.slice([...w].findIndex((c) => 'aeiouyäö'.includes(c)));
const kortit = (n, cols, sana) => { const rows = Math.ceil(2 * n / cols), h = Math.floor(660 / rows); return { h: rows * h, make: (e) => {
  const v = nro(e), g = Array.from({ length: n }, (_, i) => PARIT[(v * 3 + e.lv + i * (n > 6 ? 1 : 2)) % PARIT.length]), ws = SV.makeRng ? e.rng.shuffle(g.flat()) : g.flat();
  const cell = (w) => `<div data-dk-box data-vk-w="${w}" data-lcs-word="${w}" style="box-sizing:border-box;border:1.8px dashed #8A8276;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;background:#FFFFFF">${K.pic(P(w), h - (sana ? 52 : 24))}${sana ? K.print(w, 25) : ''}</div>`;
  return { html: `<div data-fik-kortit="${n}" style="width:${W}px;height:${rows * h}px;flex-shrink:0;display:grid;grid-template-columns:repeat(${cols},1fr);grid-auto-rows:${h}px">${ws.map(cell).join('')}</div>`, say: [], key: g.map(([a, b]) => `${iso(a)} – ${b}`).join('\n'), namen: ws.join(', ') + '.', ord: ws }; } }; };
/** the word that does not rhyme: level 1 far away, level 2 the same first sound as one of the two, level 3 almost a rhyme */
const EI = {
  1: { kana: 'pilvi', kukko: 'vene', kettu: 'omena', siili: 'auto', lokki: 'hattu', possu: 'keinu', kuu: 'avain', jää: 'kello', kukka: 'leipä', saari: 'kynä', muna: 'huivi', pannu: 'sieni', lammas: 'ovi' },
  2: { kana: 'hiiri', kukko: 'lamppu', kettu: 'kirja', siili: 'talo', lokki: 'lusikka', possu: 'peili', kuu: 'pallo', jää: 'juna', kukka: 'saha', saari: 'vene', muna: 'joki', pannu: 'koira', lammas: 'huilu' },
  3: { kana: 'kala', kukko: 'kukka', kettu: 'lehti', siili: 'hiiri', lokki: 'lukko', possu: 'pallo', kuu: 'puuro', jää: 'jänis', kukka: 'sukset', saari: 'saha', muna: 'mustikka', pannu: 'kana', lammas: 'lamppu' },
};
const eirimmaa = (lv) => PARIT.map(([a, b]) => { const x = EI[lv][a]; return { say: `”${[a, b, x].sort((m, n) => m.localeCompare(n, 'fi')).join(' – ')}”`, r: p(x), x: ps(`${a} ${b}`), must: true, key: `${iso(x)} ei rimmaa. ${iso(a)} ja ${b} rimmaavat.` }; });

const NIMI = 'Oma nimi on usein ensimmäinen sana, jonka lapsi oppii tunnistamaan ja kirjoittamaan. Kirjoita nimi niin kuin perhe sen kirjoittaa.';
const OMA = {
  'K-581': { mode: 'varitanimi', title: 'Väritä nimesi', full: 'Lapsi koristelee oman nimensä kirjaimet väreillä ja kuvioilla. Aikuinen piirtää ensin nimen ääriviivat, ja samalla puhutaan kirjainten nimistä ja äänteistä.', short: 'Tunnistaa ja koristella oman nimen kirjaimet', maal: 'Tutustua oman nimen kirjaimiin.', vite: NIMI, l: [
    { i: 'Väritä nimesi jokainen kirjain.', zo: 'Piirrä lapsen nimi ruutuun isoilla, ontoilla kirjaimilla, joiden sisään mahtuu värittämään. Lapsi valitsee kirjaimille kuvioita ylhäältä tai keksii omia.', svar: 'Jokainen kuvio ja väri on oikein.', etter: 'Leikatkaa nimi irti ja kiinnittäkää se naulakkoon tai lokeroon.', d: [kuviot, tegn('Nimeni', 560)] },
    { i: 'Väritä nimesi jokainen kirjain.', zo: 'Piirrä yhteen ruutuun yksi nimen kirjain, onttona ja isona. Lapsi koristelee joka kirjaimen eri kuviolla. Tyhjiksi jääviin ruutuihin hän piirtää, mistä pitää.', svar: 'Jokainen kuvio ja väri on oikein.', etter: 'Laskekaa kirjaimet. Kenen nimessä niitä on yhtä monta?', d: [kuviot, ruudut(12, 4, 180)] },
    { i: 'Väritä nimesi jokainen kirjain.', t: 'Väritä nimesi: kirjain ja kuva', zo: 'Yläriville tulee nimi: yksi ontto kirjain yhteen ruutuun. Lapsi värittää kirjaimet ja piirtää jokaisen alle kuvan, joka alkaa samalla äänteellä. Jos nimi on pitkä, ottakaa alkuosa.', svar: 'Esimerkiksi A niin kuin auto tai I niin kuin ikkuna. Lapsen oma sana kelpaa, kun se alkaa samalla äänteellä.', etter: 'Arvatkaa toistenne kuvista, mikä nimi on kyseessä.', d: [kuviot, ruudut(10, 5, 270)] }] },
  'K-625': { mode: 'nimijuliste', title: 'Oma nimijulisteeni', full: 'Lapsi tekee itsestään julisteen: koristelee nimensä, piirtää itsensä ja kertoo ryhmälle, kuka hän on. Aikuinen auttaa nimen kirjoittamisessa.', short: 'Tehdä juliste omasta nimestä ja itsestään', maal: 'Kertoa itsestään ja tunnistaa oma nimi.', vite: NIMI + ' Lapsi kertoo itsestään vain sen, minkä haluaa.', l: [
    { i: 'Väritä nimesi kirjaimet. Piirrä itsesi ruutuun.', zo: 'Piirrä lapsen nimi ylempään ruutuun ontoilla kirjaimilla. Lapsi värittää ne ja piirtää itsensä isompaan ruutuun.', svar: 'Jokainen juliste on oikein.', etter: 'Ripustakaa julisteet näkyviin ja tervehtikää jokaista nimeltä.', d: [kuviot, tegn('Nimeni', 150), tegn('Minä', 420)] },
    { i: 'Väritä nimesi kirjaimet. Piirrä itsesi ruutuun.', zo: 'Piirrä nimi ylempään ruutuun ontoilla kirjaimilla. Lapsi piirtää itsensä ja jotakin, mistä hän pitää. Kysy: ”Mitä haluat kertoa tästä?”', svar: 'Jokainen juliste on oikein.', etter: 'Löydättekö julisteista jotakin, mistä moni pitää?', d: [kuviot, tegn('Nimeni', 150), tegnrad(['Minä', 'Pidän tästä'], 420)] },
    { i: 'Väritä nimesi kirjaimet. Piirrä itsesi ruutuun.', t: 'Oma nimijulisteeni: tutki nimeäsi', zo: 'Piirrä nimi ylempään ruutuun ontoilla kirjaimilla. Lapsi piirtää itsensä. Sitten hän laskee nimensä kirjaimet, taputtaa tavut ja kirjoittaa luvut viivoille.', svar: 'Luvut riippuvat nimestä. Esimerkiksi Aino: neljä kirjainta ja kaksi tavua, Ai-no.', etter: 'Kenellä on yhtä monta tavua? Taputtakaa nimet yhdessä.', d: [kuviot, tegn('Nimeni', 140), tegn('Minä', 320), felt('Nimessäni on kirjaimia', 'Nimessäni on tavuja')] }] },
  'K-523': { mode: 'nimiviivat', title: 'Nimen kirjoitusharjoitus', full: 'Lapsi katsoo nimeään, seuraa kynällä katkoviivoja ja kirjoittaa nimensä sitten itse viivoille. Aikuinen kirjoittaa mallin, joten sivu sopii jokaiselle nimelle.', short: 'Kirjoittaa oma nimi mallin mukaan ja itse', maal: 'Harjoitella oman nimen kirjoittamista.', vite: NIMI + ' Ote kynästä vaihtelee vielä tässä iässä. Lyhyt hetki riittää.', l: [
    { i: 'Katso nimeä. Kirjoita se katkoviivoja pitkin ja sitten itse tyhjille viivoille.', zo: 'Kuvan lapsi näyttää, miten tehdään. Kirjoita lapsen nimi malliriville ja sen alle katkoviivoin. Lapsi seuraa katkoviivoja ja kirjoittaa nimensä itse alimmalle riville.', svar: 'Kirjainten koko ja muoto saavat vielä vaihdella.', etter: 'Kirjoita nimesi ilmaan, hiekkaan tai huurteiseen ikkunaan.', d: [malli, viivat(4, 138, 84, 2)] },
    { i: 'Katso nimeä. Kirjoita se katkoviivoja pitkin ja sitten itse tyhjille viivoille.', zo: 'Kuvan lapsi näyttää, miten tehdään. Kirjoita lapsen nimi malliriville ja sen alle katkoviivoin. Lapsi kirjoittaa nimensä itse kolmelle riville ja ympyröi sen, josta pitää eniten.', svar: 'Kirjainten koko ja muoto saavat vielä vaihdella.', etter: 'Missä kaikkialla nimesi on eskarissa?', d: [malli, viivat(5, 110, 64, 2)] },
    { i: 'Katso nimeä. Kirjoita se katkoviivoja pitkin ja sitten itse tyhjille viivoille.', t: 'Nimen kirjoitusharjoitus: oma nimi ja kaverin nimi', zo: 'Kirjoita lapsen nimi malliriville ja sen alle katkoviivoin. Lapsi kirjoittaa nimensä kahdesti itse. Kahdelle viimeiselle riville hän kopioi kaverin nimen nimikortista.', svar: 'Kirjainten koko ja muoto saavat vielä vaihdella.', etter: 'Onko nimissänne sama kirjain?', d: [malli, viivat(6, 92, 50, 2)] }] },
  'K-537': { mode: 'riimikortit', title: 'Riimimuistipeli', full: 'Lapset kääntävät kortteja, sanovat kuvien nimet ääneen ja kuuntelevat, rimmaavatko sanat. Jokainen pari rimmaa ensimmäisestä vokaalista sanan loppuun asti.', short: 'Kuulla ja löytää kaksi sanaa, jotka rimmaavat', maal: 'Kuulla, että kaksi sanaa rimmaa.', vite: 'Näissä pareissa vain sanan alku vaihtuu: kana – hana. Kaikki muu kuulostaa samalta. Jos lapsi sanoo kuvasta toisen sanan, vastaa: ”Niinkin voi sanoa. Tässä pelissä sana on tämä.”', l: [
    ['Leikkaa kortit irti. Pelatkaa ensin niin, että kuvat ovat näkyvissä, ja etsikää parit yhdessä. Kun sanat ovat tuttuja, kääntäkää kortit.', kortit(6, 3, true)], ['Leikkaa kortit irti ja nimetkää kuvat. Kääntäkää kortit. Kun joku kääntää kaksi korttia, hän sanoo sanat ääneen ja kuuntelee, rimmaavatko ne.', kortit(8, 4, true)], ['Leikkaa kortit irti ja nimetkää kuvat yhdessä. Korteissa ei ole sanoja, joten nimet pitää muistaa. Sanokaa molemmat sanat aina ääneen.', kortit(8, 4, false)]].map(([zo, d]) => ({ i: 'Leikkaa kortit irti ja käännä ne kuvapuoli alaspäin. Käännä kaksi korttia. Jos sanat rimmaavat, saat pitää kortit!', zo: zo + ' Auta saksien kanssa tarvittaessa.', etter: 'Keksikää parille kolmas sana, joka rimmaa. Hassu sana kelpaa.', d: [d] })) },
  'K-538': { mode: 'eirimmaa', title: 'Mikä ei rimmaa?', full: 'Lapsi sanoo kolmen kuvan nimet ja kuuntelee sanojen loppua. Kaksi sanaa rimmaa, yksi ei. Tasolla kolme väärä sana kuulostaa melkein samalta.', short: 'Kuulla, mikä kolmesta sanasta ei rimmaa muihin', maal: 'Kuulla, mitkä sanat rimmaavat ja mikä ei.', vite: 'Sanat rimmaavat, kun ne kuulostavat samalta ensimmäisestä vokaalista loppuun asti: kukko – lukko.', l: [1, 2, 3].map((lv) => ({ i: 'Sano kolmen kuvan nimet. Kaksi niistä rimmaa. Ympyröi se, joka ei rimmaa.', zo: ['Nimetkää kuvat. Lue sitten kolme sanaa rauhallisesti. Lapsi kuuntelee sanan loppua ja ympyröi sen kuvan, joka ei rimmaa.', 'Nimetkää kuvat. Lue kolme sanaa. Kaksi sanaa voi alkaa samalla äänteellä, mutta se ei ole riimi. Lapsi kuuntelee sanan loppua.', 'Nimetkää kuvat. Lue kolme sanaa kahdesti. Yksi sana on melkein samanlainen kuin toiset, mutta loppu on erilainen.'][lv - 1], etter: 'Keksikää rimmaavalle parille kolmas sana.', d: [velg({ n: lv === 1 ? 4 : 5, k: 3, bank: eirimmaa(lv) })] })) },
};

/* ---------------------------------------------------------------- pages of the type with a page for the adult */
const numeroi = (a) => a.map((s, i) => `${i + 1}: ${s}`).join('\n');
/** another right name of the same picture */
const MYOS = { flamingo: 'lintu', tipu: 'kananpoika', jalka: 'jalkaterä', laama: 'alpakka', reki: 'kelkka', uuni: 'liesi', nenä: 'poika', hana: 'vesihana', pesä: 'linnunpesä', juna: 'veturi', polkupyörä: 'pyörä', vahaliidut: 'liidut', kortit: 'pelikortit', noppa: 'kuutio', lentokone: 'kone', auto: 'henkilöauto' };
const myos = (ws) => { const l = [...new Set(ws)].filter((w) => MYOS[w]).slice(0, 4); return l.length ? `Lapsi voi sanoa myös toisin: ${l.map((w) => `${w} (${MYOS[w]})`).join(', ')}. Vastaa: ”Niinkin voi sanoa. Tällä sivulla sana on ${l[0]}.”` : ''; };
const LISA = {
  'K-535': (m) => { const c = m.pairs.map((x) => /^(.+)\/(.+) (same|different)$/.exec(x).slice(1)), of = (k) => c.map((x, i) => (x[2] === k ? i + 1 : 0)).filter(Boolean).join(', ');
    return { t: 'Sama alkuäänne?', o: { doel: 'Kuulla, alkaako kaksi sanaa samalla äänteellä.', namen: numeroi(c.map(([a, b]) => `${a} – ${b}`)), zo: 'Nimetkää kuvat. Sano sitten sanaparit hitaasti ja venytä ensimmäistä äännettä: mmmato. Lapsi kuuntelee ja ympyröi O:n (oikein), jos alku on sama, tai V:n (väärin), jos alku on eri.', key: `Sama alkuäänne (O): ${of('same')}.\nEri alkuäänne (V): ${of('different')}.`, weten: myos(c.flatMap((x) => x.slice(0, 2))), daarna: 'Etsikää huoneesta jotakin, mikä alkaa samalla äänteellä kuin oma nimi.' } }; },
  'K-541': (m) => ({ t: 'Taputa ja laske', o: { doel: 'Kuulla sanan tavut ja laskea ne.', namen: m.words.join(', ') + '.', zo: 'Sano sana hitaasti ja taputtakaa yksi taputus jokaiselle tavulle. Lapsi värittää yhtä monta ympyrää ja kirjoittaa luvun. Tavut voi myös hyppiä tai astella.', key: numeroi(m.words.map((w) => `${TAVUT(w).join('-')} (${TAVUT(w).length})`)), weten: [myos(m.words), 'Yhdyssana jaetaan tavuihin sanojen rajalta: ui-ma-al-las, mat-kai-lu-au-to.'].filter(Boolean).join(' '), daarna: 'Taputtakaa omat nimet. Kenen nimessä on eniten tavuja?' } }),
  'K-481': (m) => ({ t: 'Leikkaa viivaa pitkin', o: { doel: 'Harjoitella saksien käyttöä ja viivan seuraamista.', zo: 'Leikkaa ensin ruudut irti toisistaan niin, että jokainen viiva alkaa paperin reunasta. Käyttäkää lasten saksia ja istukaa, kun leikkaatte. ' + (m.shapes ? 'Lapsi leikkaa muodon irti. Toinen käsi kääntää paperia, sakset pysyvät paikallaan.' : 'Lapsi aloittaa saksien kuvasta ja leikkaa toiseen kuvaan asti. Toinen käsi pitää paperista kiinni.'), weten: 'Vasenkätinen tarvitsee vasenkätisten sakset. Peukalo on saksissa ylöspäin. Pieni harhautuminen viivalta ei haittaa.', daarna: m.shapes ? 'Liimatkaa muodot paperille. Millaisen kuvan niistä saa?' : 'Kertokaa, mitä kuvissa on.' } }),
  'K-530': (m, a) => ({ t: 'Aakkosjuna', o: { doel: 'Löytää puuttuva kirjain ja kirjoittaa se.', ...(m.pics.length ? { namen: m.pics.join(', ') + '.' } : {}), zo: a.difficulty === 3 ? 'Laulakaa tai luetelkaa aakkoset yhdessä ja näyttäkää samalla vaunuja. Pysähtykää tyhjän vaunun kohdalla. Lapsi etsii kirjaimen junan alta ja kirjoittaa sen vaunuun.' : 'Nimetkää kuvat. Kun vaunu on tyhjä, sano kuvan sana hitaasti ja venytä ensimmäistä äännettä: mmmato. Lapsi kuuntelee, millä äänteellä sana alkaa, ja kirjoittaa kirjaimen.', key: `Puuttuvat kirjaimet: ${m.missing.map((c) => c.toLocaleUpperCase('fi')).join(', ')}.`, weten: 'Aakkosten järjestystä ei tarvitse vielä osata. C, Q, W, X, Z ja Å ovat junassa aina valmiina, koska niillä alkaa vain harva suomen sana.', daarna: 'Missä vaunussa on oman nimesi ensimmäinen kirjain?' } }),
  'K-542': (m) => ({ t: 'Kuvamuistipeli', o: { doel: m.kind === 'picture' ? 'Nimetä kuvia ja muistaa, missä ne ovat.' : 'Yhdistää kuva ja sana.', namen: m.words.join(', ') + '.', zo: 'Leikkaa kortit irti. Pelatkaa ensin niin, että kuvat ovat näkyvissä, ja sanokaa jokaisen kuvan nimi. Kääntäkää kortit sitten alaspäin. Auta saksien kanssa tarvittaessa.', weten: [m.kind === 'picture' ? '' : 'Tämä peli sopii lapselle, joka jo lukee sanoja. Muille tason 1 peli, jossa on vain kuvia, on parempi.', myos(m.words)].filter(Boolean).join(' '), daarna: 'Valitse yksi kortti ja kerro siitä arvoitus. Muut arvaavat sanan.' } }),
  'K-544': (m, a) => ({ t: 'Oma kuvasanakirja', o: { doel: 'Oppia sanoja ja huomata, että sanoilla on järjestys.', namen: m.words.join(', ') + '.', zo: 'Sano sana, ja lapsi etsii kuvan. Vaihtakaa sitten: lapsi sanoo sanan ja sinä etsit. ' + (a.difficulty === 3 ? 'Jos lapsi tunnistaa jonkin sanan, anna hänen lukea se.' : 'Näytä sanan ensimmäinen kirjain ja sano, miltä se kuulostaa.'), weten: ['Sanat ovat samassa järjestyksessä kuin aakkoset. Lapsen ei tarvitse vielä osata järjestystä.', myos(m.words)].filter(Boolean).join(' '), daarna: 'Tehkää oma kuvasanakirja: piirtäkää kuva, ja kirjoita sana sen alle.' } }),
  'K-551': (m) => ({ t: 'Vastakohtakortit', o: { doel: 'Löytää kaksi sanaa, jotka ovat vastakohtia.', zo: 'Leikkaa kortit irti. Nimetkää kortit ensin yhdessä ja etsikää parit niin, että kuvat ovat näkyvissä. Kääntäkää kortit sitten alaspäin. Sanokaa molemmat sanat ääneen. Auta saksien kanssa tarvittaessa.', key: m.pairs.map((x) => iso(x.replace('/', ' – '))).join('\n'), weten: 'Lue sana ääneen, kun lapsi kääntää kortin. Kortti näyttää yhden esimerkin: aurinko on tässä päivä ja kuu on yö.', daarna: 'Näyttäkää vastakohtia omalla keholla: iso ja pieni, nopea ja hidas.' } }),
  'K-569': () => ({ t: 'Kuvabingo', o: { doel: 'Kuunnella sana ja löytää sen kuva.', zo: 'Jokainen lapsi saa oman bingokortin. Kuulutuskortit ovat omalla sivullaan (Kuvabingo: arvontakortit). Nosta kortti ja sano sana kahdesti. Lapset merkitsevät kuvan napilla tai helmellä, niin samalla pohjalla voi pelata uudelleen.', weten: 'Nimetkää kuvat yhdessä ennen peliä. Pelatkaa niin kauan, että jokainen saa huutaa ”Bingo!”', daarna: 'Anna lapsen nostaa kortti ja sanoa sana muille.' } }),
  'K-574': (m) => ({ t: 'Kuvabingo: arvontakortit', o: { doel: 'Sanoa sana selvästi ja kuunnella muita.', namen: m.pool.join(', ') + '.', zo: 'Leikkaa kortit irti ja sekoita ne. Nosta kortti ja sano sana kahdesti. Myös lapsi voi nostaa kortin ja sanoa sanan. Auta saksien kanssa tarvittaessa.', weten: 'Pelipohjat ovat sivulla Kuvabingo. Sanat ovat samat, kun aihe on sama.', daarna: 'Lajitelkaa kortit: mitkä kuuluvat yhteen ja miksi?' } }),
};
/** a picture that is wrong in Finland, or that has another name than the word on the page */
const VAARA = ['farm animals/owl', 'beach/umbrella', 'summer/umbrella', 'beach/chair', 'camping/raccoon', 'breakfast/croissant', 'breakfast/pancake'];
const vaara = (html) => VAARA.find((x) => html.includes(`/${x.split('/')[0].replace(/ /g, '%20')}/${x.split('/')[1]}@`));
/** library pictures that show another thing than the Finnish word: the stone that looks like a mountain, the champignon for sieni, the milk bottle, the ambulance of another country */
const VAIHTO = { 'camping/rock': 'kivi', 'beach/rock': 'kivi', 'vegetables/mushroom': 'karljohan', 'camping/mushroom': 'karljohan', 'breakfast/milk': 'mjolkpaket-ensam', 'vehicles/ambulance': 'ambulans-norden' };
/** the letters that a Finnish child writes: the others always stand in their wagon */
const VAUNU = new Set('abdefghijklmnoprstuvyäö');
/** when a drawn copy is not good, the next one of the same seed is taken */
const KELPAA = {
  'K-530': (m) => m.missing.every((c) => VAUNU.has(c)),
  'K-551': (m) => !(m.pairs || []).includes('painava/kevyt'),
};
/** changes on the page itself */
const MUUTOS = {
  /* no wagon shows a croissant (voisarvi) for C; level 3: the whole alphabet at the foot as a model */
  'K-530': (r, a) => {
    let html = r.bodyHtml.replace(/<img [^>]*data-lcs-wagon-pic="croissant"[^>]*>/g, '');
    const pics = [...html.matchAll(/data-lcs-wagon-pic="([^"]+)"/g)].map((x) => x[1]), AM = require('../alphabet-more.js'), of = Object.fromEntries(AM.orderAlphabetOf('fi').map((c) => [(AM.pictureOf(c, 'fi') || {}).noun, (AM.pictureOf(c, 'fi') || {}).word]));
    if (a.difficulty === 3) html = html.replace(/<\/div>$/, `<div data-fik-aakkoset="1" style="display:flex;flex-wrap:wrap;justify-content:center;gap:5px 5px;padding-top:6px">${AM.orderAlphabetOf('fi').map((c) => `<span style="display:inline-flex;align-items:center;justify-content:center;width:38px;height:42px;box-sizing:border-box;border:2px solid #CDE3DC;border-radius:8px;background:#FFFFFF;font:700 25px/1 'Baloo 2',cursive;color:#3A3530">${c.toLocaleUpperCase('fi')}</span>`).join('')}</div></div>`);
    return { ...r, bodyHtml: html, meta: { ...r.meta, pics: pics.map((n) => of[n]) } };
  },
};
/** level 3 of the alphabet train in capital letters for the Finnish esiopetus page: set only while that page is built */
const suuraakkoset = (spec, fn) => { const d = spec.difficulty[3], old = d.upper; d.upper = true; try { return fn(); } finally { d.upper = old; } };

const omaBuild = (id, lv, ctx) => K.root(OMA[id].mode, (l, rng, c) => side({ id, ...OMA[id] }, l, rng, c), lv, ctx);
const katalogi = (a, ctx) => String(a.locale || 'en').slice(0, 2) === 'fi' && !(ctx && (ctx.overrides || ctx.slotsOut));
/** used through chain in fi.lit-k.js: wraps the build, the check and the words of the type for the Finnish catalogue pages */
const chain = (id) => (spec) => {
  const own = spec.build, ownV = spec.verify, ownW = spec.levelSetWords, q = OMA[id];
  const out = { ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), fi: '5-7' } };
  if (LISA[id]) return { ...out, build(a, ctx) {
    if (!katalogi(a, ctx)) return own.call(this, a, ctx);
    const mk = (c) => (id === 'K-530' && a.difficulty === 3 ? suuraakkoset(spec, () => own.call(this, a, c)) : own.call(this, a, c)), hyva = (r) => !vaara(r.bodyHtml) && (!KELPAA[id] || KELPAA[id](r.meta));
    let r = mk(ctx);
    for (let t = 1; r && !hyva(r); t++) { if (t > 900) throw new Error(`${id}: no good Finnish page (${a.theme || ''} level ${a.difficulty}: ${vaara(r.bodyHtml) || 'letters or pairs'})`); r = mk({ ...ctx, rng: makeRng(`fik|${id}|${a.difficulty}|${a.theme || ''}|${ctx.seedVariant || ctx.variant || 1}|${t}`) }); }
    if (!r) return r;
    if (MUUTOS[id]) r = MUUTOS[id](r, a);
    r = { ...r, bodyHtml: r.bodyHtml.replace(/\/cache\/(?:overlay\/)?(themes[^\/]*)\/([a-z]+)\/([a-z]+)@/g, (m, dir, t, n) => (VAIHTO[`${t}/${n}`] ? `/cache/overlay/${dir}/sachunterricht/${VAIHTO[`${t}/${n}`]}@` : m)) };
    const x = LISA[id](r.meta, a); return { ...r, extraPages: [...(r.extraPages || []), ...K.doc(x.t, '', {}, x.o).extraPages] };
  } };
  return { ...out, skillSentence: { ...(spec.skillSentence || {}), fi: { full: q.full, short: q.short } },
    build(a, ctx) { if (!katalogi(a, ctx)) return own.call(this, a, ctx); const r = omaBuild(id, a.difficulty, ctx); return { ...r, meta: { ...r.meta, fikOma: 1 } }; },
    async verify(page, ...rest) { return (await page.evaluate(() => !!document.querySelector('[data-dk^="svk-fi-"]'))) ? K.verify(page) : ownV ? ownV.call(this, page, ...rest) : []; },
    levelSetWords(meta, ...rest) { return meta && meta.fikOma ? K.levelSetWords.call(this, meta, ...rest) : ownW ? ownW.call(this, meta, ...rest) : []; } };
};
module.exports = { OMA, LISA, VAARA, vaara, VAUNU, KORT: [...Object.keys(OMA), ...Object.keys(LISA)], chain, omaBuild, PARIT, EI, loppu, MYOS };
