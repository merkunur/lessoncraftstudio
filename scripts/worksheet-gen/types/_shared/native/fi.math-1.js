/**
 * fi.math-1.js: the Finnish pages of 45 worksheet types that exist in another language (batch fi-math-1, Daily Teaching System, 2026-12-24):
 * matematiikka in esiopetus and 1. luokka, and ajattelutaidot (esiopetus to 3. luokka). Page code: _fi-math-1-{k-a,k-b,k-c,g1-a,g1-b,ajattelu}.js,
 * kit _fi-math-1-kit.js. GOAL: the class of the page and what the child learns to do.
 */
'use strict';
const K = require('./_fi-math-1-kit.js');
const PAGES = Object.assign({}, ...[require('./_fi-math-1-k-a.js'), require('./_fi-math-1-k-b.js'), require('./_fi-math-1-k-c.js'), require('./_fi-math-1-g1-a.js'), require('./_fi-math-1-g1-b.js'), require('./_fi-math-1-ajattelu.js')].map((m) => m.PAGES));
const GOAL = {
  'K-157': ['3-5', "Laskea, montako lasta on paikalla ja montako on poissa."],
  'K-088': ['5-7', "Tehdä liike juuri niin monta kertaa kuin noppa näyttää."],
  'K-129': ['5-7', "Ymmärtää, että nolla tarkoittaa tyhjää, ei yhtään tai loppua."],
  'K-161': ['5-7', "Huomata, tuliko joukkoon lisää vai lähtikö siitä pois, ja montako."],
  'K-822': ['5-7', "Löytää kappaleen pinnoista ympyrä, neliö ja suorakulmio."],
  'K-153': ['3-5', "Rakentaa palikoista samanlainen rakennelma kuin mallissa."],
  'K-154': ['3-5', "Jatkaa luonnon tavaroista tehtyä jonoa ja keksiä oma jono."],
  'K-958': ['5-7', "Seurata nuoliohjetta ruudukossa ja tehdä toimiva ohje kaverille."],
  'K-955': ['5-7', "Löytää numeroita ympäriltään ja kertoa, mihin niitä käytetään."],
  'K-087': ['5-7', "Jakaa kokonaisen kahteen yhtä suureen osaan ja löytää puolikkaat."],
  'K-821': ['5-7', "Ratkaista pieni tarina ja kertoa kaverille, miten sen teki."],
  'K-180': ['5-7', "Arvioida ja mitata pituutta omilla käsillä ja jaloilla."],
  'K-956': ['5-7', "Mitata pituus palikoilla päästä päähän ilman rakoja."],
  'K-135': ['5-7', "Verrata kahden esineen painoa vaa’alla ja punnita palikoilla."],
  'K-727': ['5-7', "Verrata, kuinka paljon astioihin mahtuu, ja mitata se mukeilla."],
  'K-886': ['5-7', "Kertoa, mihin vuorokaudenaikaan ja missä järjestyksessä asiat tapahtuvat."],
  'K-137': ['5-7', "Lukea viikko- ja kuukausikalenteria ja laskea yöt tapahtumaan."],
  'K-138': ['5-7', "Verrata, mikä kestää kauemmin, ja mitata aikaa taputuksilla."],
  'K-823': ['5-7', "Koota löydöt kuvadiagrammiksi ja lukea siitä, mitä on eniten."],
  'K-160': ['5-7', "Siirtyä pelilaudalla eteenpäin ja taaksepäin nopan luvun verran."],
  'K-181': ['5-7', "Merkitä nopanheitot viivoilla ja nähdä, mikä luku tuli useimmin."],
  'K-139': ['5-7', "Maksaa hinta tasan yhden ja kahden euron kolikoilla ja seteleillä."],
  'K-768': ['5-7', "Painaa mieleen joukko tavaroita ja huomata, mikä niistä katosi."],
  'G1-988': ['6-8', "Kirjoittaa numerot 0–9 selvästi, yksi merkki yhteen ruutuun."],
  'K-168': ['6-8', "Löytää lukuja leikeistä, luonnosta, musiikista ja saduista."],
  'G1-673': ['6-8', "Lisätä nolla, vähentää nolla ja vähentää luvusta se itse."],
  'G1-989': ['6-8', "Kertoa sanoilla, missä esine on, ja löytää paikka vihjeiden avulla."],
  'G1-914': ['6-8', "Nimetä viisi kappaletta ja kertoa, millaisia pintoja niissä on."],
  'G1-916': ['6-8', "Rakentaa kuutioista mallin ja pohjapiirroksen mukaan."],
  'G1-674': ['6-8', "Laskea kymmenylityslaskuja eri tavoilla ja kertoa, miten laski."],
  'G1-677': ['6-8', "Laskea erotus hyppäämällä pienemmästä luvusta suurempaan."],
  'G1-910': ['6-8', "Mitata ja piirtää janoja viivaimella senttimetrin tarkkuudella."],
  'G1-909': ['6-8', "Valita metri tai senttimetri ja arvioida pituuksia ennen mittausta."],
  'G1-911': ['6-8', "Verrata esineiden painoa vaa’an avulla ja päätellä järjestys."],
  'G1-912': ['6-8', "Tuntea eurokolikot ja setelit ja koota niistä summia 20 euroon asti."],
  'G1-671': ['6-8', "Laskea kahden tavaran hinta ja vaihtoraha 20 euroon asti."],
  'G1-920': ['6-8', "Ohjata robotti ruudukossa komennoilla eteen, oikealle ja vasemmalle."],
  'G2-943': ['7-9', "Etsiä kaikki yhdistelmät järjestyksessä niin, ettei yksikään unohdu."],
  'G2-002': ['7-9', "Ratkaista tehtävä arvaamalla, kokeilemalla ja korjaamalla arvausta."],
  'G2-961': ['7-9', "Keksiä tilanteeseen kysymys, johon voi vastata laskemalla."],
  'G3-006': ['8-10', "Valita sanalliseen tehtävään sopiva strategia ja perustella valinta."],
  'G3-646': ['8-10', "Löytää kaikki vaihtoehdot taulukolla ja puukaaviolla ja laskea ne."],
  'G3-007': ['8-10', "Tutkia väitettä esimerkeillä ja kumota se vastaesimerkillä."],
  'G3-290': ['8-10', "Kirjoittaa kerto- ja jakolaskuihin omia tarinoita ja vastauksia."],
};
module.exports = Object.fromEntries(Object.entries(GOAL).map(([id, [age, goal]]) => [id, K.entry(PAGES[id], age, goal)]));

/* G1-539 (Secret Code maker) already prints in Finnish with a theme ("Kuvasalakieli"): with a theme or a unit, and in every other language, the
   type's own page stays as it is; the themeless Finnish copies are the 1. luokka page of this batch. */
const CODE = { title: "Salakirjoitus: kuvista kirjaimiksi", printTitle: "Salakirjoitus: kuvista kirjaimiksi", lv: ["Vaihda kuvat kirjaimiksi avaimen avulla. Ympyröi oikea kuva.","Kuuntele kuvan ensimmäinen äänne. Lue sanat ja viestit.","Pura luvuilla kirjoitetut viestit. Kirjoita oma viesti."], goal: "Purkaa salainen viesti avaimen avulla ja kirjoittaa oma." };
module.exports['G1-539'] = {
  chain: (spec) => {
    const mine = (a) => String((a && a.locale) || '').slice(0, 2) === 'fi' && !a.theme && !a.unit, { build, verify, levelSetWords, copyStrings } = spec, P = PAGES['G1-539'];
    /* another language's batch puts its own copyStrings on this type after this one: keep both, whichever comes last */
    let other = copyStrings; Object.defineProperty(spec, 'copyStrings', { configurable: true, enumerable: true, set(f) { other = f; }, get() { return own; } });
    const own = (s, a, ...rest) => (mine(a) ? { ...s, title: CODE.title, printTitle: CODE.printTitle, instruction: CODE.lv[a.difficulty - 1] } : other ? other.call(spec, s, a, ...rest) : s);
    return {
      levelSetThemeless: true, ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), fi: '6-8' },
      skillSentence: { ...(spec.skillSentence || {}), fi: { full: CODE.goal, short: CODE.goal } },
      build(args, ctx, ...rest) { return mine(args) ? K.build(P, args, ctx) : build.call(this, args, ctx, ...rest); },
      async verify(page, ...rest) { return (await page.evaluate(() => !!document.querySelector('[data-fy]'))) ? K.verify(page) : verify ? verify.call(this, page, ...rest) : []; },
      levelSetWords(meta, ...rest) { return meta && meta.mode === 'fy-' + P.mode ? K.levelSetWords(meta) : levelSetWords ? levelSetWords.call(this, meta, ...rest) : [...(meta.wholes || meta.items || meta.letters || meta.pairs || meta.bases || []), ...(meta.foils || [])]; },
    };
  },
};
