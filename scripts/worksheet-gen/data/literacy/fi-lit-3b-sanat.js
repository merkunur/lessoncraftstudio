/**
 * fi-lit-3b-sanat.js: Finnish 3. luokka, unit 14 (sanan osat, aakkosjärjestys, sanakirja, vanhat ja uudet sanat). Batch fi-lit-3b, 2026-12-24.
 * Meanings checked in Kielitoimiston sanakirja (stage-p/fi/lit-3b/SOURCES.md); the entries are our own words.
 */
'use strict';
/** stem that does not change + derivation + case ending, what the new word means */
const OSAT = [
  ['kirja', 'sto', 'ssa', 'paikka, josta lainataan kirjoja'], ['kahvi', 'la', 'sta', 'paikka, jossa juodaan kahvia'], ['laula', 'ja', 'lla', 'ihminen, joka laulaa'], ['ruoka', 'la', 'ssa', 'paikka, jossa koululaiset syövät'], ['kana', 'la', 'sta', 'rakennus, jossa kanat asuvat'],
  ['laiva', 'sto', 'ssa', 'monta laivaa yhdessä'], ['tanssi', 'ja', 'lla', 'ihminen, joka tanssii'], ['sana', 'sto', 'sta', 'monta sanaa yhdessä'], ['leipo', 'mo', 'ssa', 'paikka, jossa leivotaan'], ['opetta', 'ja', 'lta', 'ihminen, joka opettaa'], ['sika', 'la', 'ssa', 'rakennus, jossa siat asuvat'], ['ravinto', 'la', 'sta', 'paikka, jossa ostetaan valmis ateria'],
];
/** families: stem, words with the stem, strangers that look alike */
const PERHE = [
  { v: 'kala', o: ['kalastaa', 'kalaton', 'kalamies'], e: ['kalenteri', 'kallio', 'kalju'] }, { v: 'metsä', o: ['metsästäjä', 'metsäinen', 'metsäpolku'], e: ['metri', 'metalli', 'mestari'] }, { v: 'talo', o: ['talonmies', 'talossa', 'talokin'], e: ['talvi', 'tallata', 'taltta'] }, { v: 'laulu', o: ['laulukirja', 'laulut', 'laulussa'], e: ['lauantai', 'lauma', 'lauta'] }, { v: 'meri', o: ['merinäytelmä', 'merikartta', 'merivesi'], e: ['merkki', 'mennä', 'mehu'] },
];
/** is it a new word (0) or another form of the same word (1) */
const UUSIKO = [['kirja – kirjasto', 0], ['kana – kanala', 0], ['laiva – laivasto', 0], ['ilo – iloinen', 0], ['suola – suolainen', 0], ['ystävä – ystävällinen', 0], ['kirja – kirjassa', 1], ['kana – kanat', 1], ['laiva – laivalla', 1], ['ilo – ilosta', 1], ['suola – suolakin', 1], ['ystävä – ystäväni', 1]];

/** words with the same two first letters; the third decides */
const AAKKO = [
  ['kala', 'kana', 'karhu', 'katto', 'kauppa'], ['lehmä', 'leipä', 'lelu', 'lentokone', 'leveä'], ['maito', 'maljakko', 'mansikka', 'marja', 'matto'], ['sade', 'salama', 'sana', 'sarvi', 'satu'], ['pilvi', 'pino', 'pipo', 'piste', 'pitsa'],
  ['hame', 'hanhi', 'harava', 'hattu', 'hauki'], ['tiikeri', 'tikka', 'tina', 'tiski', 'tiuku'], ['sieni', 'siili', 'silta', 'sininen', 'sipuli'], ['kukka', 'kulho', 'kuningas', 'kuppi', 'kurki'], ['rahka', 'raitiovaunu', 'ranta', 'rasia', 'raukea'],
];
/** the third letter is one of Ä, Ö, Y ... so the end of the alphabet matters */
const KOLMAS = [['karhu', 'kala', 'katto', 'kana'], ['mansikka', 'maito', 'marja', 'maljakko'], ['piste', 'pilvi', 'pipo', 'pino'], ['tina', 'tiski', 'tiikeri', 'tikka'], ['kuningas', 'kuppi', 'kukka', 'kulho']];
const LOPPU = [['sydän', 'sylki', 'syy', 'syötävä'], ['mylly', 'myrsky', 'myyrä', 'myöhään'], ['pyjama', 'pyrstö', 'pyyhe', 'pyörä'], ['lyhty', 'lyijy', 'lyriikka', 'lyödä'], ['kyky', 'kylki', 'kynä', 'kyyhky']];
/** a stranger that stands in the wrong place: list, and the program puts one out of order */

/** entries: hakusana, taivutus, merkitykset, esimerkki */
const SANAKIRJA = [
  { h: 'aura', t: 'auran, auroja', m: ['laite, jolla pelto käännetään', 'laite, joka työntää lumen tieltä'], e: 'Aura puhdisti kadun aamulla.' },
  { h: 'haukkua', t: 'haukun, haukkui', m: ['ääntää niin kuin koira', 'puhua toiselle tai toisesta rumasti'], e: 'Koira haukkui postinkantajaa.' },
  { h: 'hiiri', t: 'hiiren, hiiriä', m: ['pieni jyrsijä', 'laite, jolla ohjataan tietokonetta'], e: 'Hiiri nakersi juustoa.' },
  { h: 'juosta', t: 'juoksen, juoksi', m: ['liikkua nopeasti jaloilla'], e: 'Juoksimme bussiin.' },
  { h: 'kieli', t: 'kielen, kieliä', m: ['suussa oleva elin, jolla maistetaan', 'sanat, joilla ihmiset puhuvat', 'soittimen osa, jota näppäillään'], e: 'Kitarassa on kuusi kieltä.' },
  { h: 'kuusi', t: 'kuusen, kuusia', m: ['havupuu, jolla on lyhyet neulaset'], e: 'Tikka hakkasi vanhaa kuusta.' },
  { h: 'lakka', t: 'lakan, lakkoja', m: ['oranssi suomarja, hilla', 'aine, joka tekee pinnasta kiiltävän'], e: 'Suolla kasvaa lakkoja.' },
  { h: 'lyödä', t: 'lyön, löi', m: ['iskeä kädellä tai välineellä'], e: 'Lyön pallon mailalla kauas.' },
  { h: 'mökki', t: 'mökin, mökkejä', m: ['pieni talo, usein metsässä tai rannalla'], e: 'Mökin katto on punainen.' },
  { h: 'nähdä', t: 'näen, näki', m: ['huomata silmillään', 'tavata joku'], e: 'Näemme huomenna!' },
  { h: 'ovela', t: 'ovelan, ovelia', m: ['sellainen, joka keksii keinot'], e: 'Ovela kettu avasi portin.' },
  { h: 'polku', t: 'polun, polkuja', m: ['kapea tie, jota pitkin kävellään'], e: 'Polku vie lammelle.' },
  { h: 'rengas', t: 'renkaan, renkaita', m: ['pyörän osa, joka koskee tiehen', 'pyöreä koru tai lenkki'], e: 'Lintu sai jalkaansa renkaan.' },
  { h: 'selkä', t: 'selän, selkiä', m: ['kehon takaosa', 'järven laaja, avoin kohta'], e: 'Vene keinui selällä.' },
  { h: 'tuima', t: 'tuiman, tuimia', m: ['vihaisen näköinen', 'voimakas ja pureva'], e: 'Rannalla puhalsi tuima tuuli.' },
  { h: 'tähti', t: 'tähden, tähtiä', m: ['taivaalla loistava valopiste', 'kuuluisa esiintyjä'], e: 'Illalla näkyi monta tähteä.' },
  { h: 'urhea', t: 'urhean, urheita', m: ['sellainen, joka uskaltaa'], e: 'Urhea sammakko hyppäsi ensin.' },
  { h: 'verkko', t: 'verkon, verkkoja', m: ['kalojen pyydys', 'internet'], e: 'Verkossa oli kolme ahventa.' },
  { h: 'ystävä', t: 'ystävän, ystäviä', m: ['läheinen kaveri'], e: 'Ystävä odotti portilla.' },
  { h: 'äänekäs', t: 'äänekkään, äänekkäitä', m: ['sellainen, josta lähtee kova ääni'], e: 'Varis on äänekäs lintu.' },
];
/** inflected word, its headword */
const HAKUSANA = [['juoksen', 'juosta'], ['kädessä', 'käsi'], ['näemme', 'nähdä'], ['lumen', 'lumi'], ['vettä', 'vesi'], ['menin', 'mennä'], ['tytöt', 'tyttö'], ['lapsia', 'lapsi'], ['tein', 'tehdä'], ['hampaat', 'hammas'], ['söin', 'syödä'], ['kengät', 'kenkä'], ['oven', 'ovi'], ['luen', 'lukea'], ['kiveä', 'kivi']];

/** old things: word, what it is, what we use now; new words: word, meaning, how it was said or done before */
const VANHA = [['kirnu', 'astia, jossa kermasta tehtiin voita'], ['riihi', 'rakennus, jossa vilja kuivattiin'], ['piirtoheitin', 'laite, joka näytti kalvon seinällä'], ['rukki', 'laite, jolla villasta kehrättiin lankaa'], ['lankapuhelin', 'puhelin, joka oli johdolla kiinni seinässä'], ['kasetti', 'pieni kotelo, jossa musiikki oli nauhalla'], ['kiesit', 'kevyt ajoneuvo, jota hevonen veti'], ['lennätin', 'laite, joka lähetti viestin merkkeinä lankaa pitkin'], ['rihvelitaulu', 'levy, jolle koulussa kirjoitettiin'], ['kapsäkki', 'matkalaukku, jossa oli kahva']];
VANHA.push(['kirjoituskone', 'laite, jossa kirjaimet lyötiin suoraan paperille'], ['mankeli', 'laite, joka silitti lakanat telojen välissä'], ['öljylamppu', 'valo, jossa paloi öljy'], ['puhelinkoppi', 'pieni kadun varren huone, josta soitettiin'], ['videonauha', 'nauha, jolta katsottiin elokuvia'], ['tuohivirsu', 'koivun tuohesta punottu jalkine'], ['päre', 'ohut puutikku, jota poltettiin valoksi'], ['savupirtti', 'talo, jossa ei ollut savupiippua'], ['jääkellari', 'huone, jossa ruoka pysyi kylmänä jäiden avulla'], ['puhelinluettelo', 'paksu kirja, jossa oli ihmisten numerot'], ['maitotonkka', 'metallinen astia, jossa maito vietiin meijeriin'], ['viikate', 'pitkävartinen terä, jolla heinä niitettiin'], ['markka', 'raha, jolla maksettiin ennen euroa'], ['disketti', 'ohut levy, jolle tallennettiin tiedostoja'], ['sulkakynä', 'linnun sulka, joka kastettiin musteeseen'], ['vesimylly', 'rakennus, jossa koski pyöritti myllynkiviä'], ['filmirulla', 'kameran sisään pantava rulla, jolle kuvat tulivat'], ['nauhuri', 'laite, joka tallensi puhetta nauhalle'], ['pesulauta', 'uurrettu lauta, jota vasten pyykki hangattiin'], ['taskukello', 'kello, joka roikkui ketjussa liivin taskussa']);
const UUSI = [['lumilauta', 'leveä lauta, jolla lasketaan mäkeä'], ['striimata', 'lähettää kuvaa tai ääntä suoraan verkossa'], ['kännykkä', 'puhelin, joka kulkee taskussa'], ['emoji', 'pieni kuva viestissä'], ['podcast', 'ohjelma, jota kuunnellaan verkosta'], ['läppäri', 'kannettava tietokone'], ['sähköpotkulauta', 'potkulauta, jossa on moottori']];
/** old sentence with an old word, the same today */
const NYKY = [['Mummo kirnusi voita tuvassa.', 'Ostamme voin kaupasta.'], ['Isäntä ajoi kärryillä kirkolle.', 'Isäntä ajoi autolla kirkolle.'], ['Opettaja pani kalvon piirtoheittimeen.', 'Opettaja näytti kuvan taululla.'], ['Veli käänsi kasetin toiselle puolelle.', 'Veli vaihtoi kappaletta puhelimesta.'], ['Täti kehräsi illalla lankaa rukilla.', 'Täti osti lankaa lankakaupasta.']];
const KYSY = ['Mikä sana oli muodissa, kun olit lapsi?', 'Mikä esine on kadonnut kodeista?', 'Mitä sanaa et ymmärtänyt, kun kuulit sen ensi kerran?', 'Miten soitit ystävälle, kun olit yhdeksän?', 'Mikä nykyinen sana on sinusta hassu?'];
const KEKSI = ['sateenvarjo, joka leijuu itse', 'reppu, joka muistuttaa läksyistä', 'kenkä, joka ei koskaan kastu', 'kello, joka nauraa', 'lapanen, joka lämpenee napista'];

/* more of the same kinds, so that the five copies of a level share nothing */
OSAT.push(['pesu', 'la', 'ssa', 'paikka, jossa pestään vaatteita'], ['soitta', 'ja', 'lta', 'ihminen, joka soittaa'], ['kylpy', 'lä', 'ssä', 'paikka, jossa uidaan ja rentoudutaan'], ['saari', 'sto', 'sta', 'monta saarta lähekkäin'], ['katso', 'ja', 'lle', 'ihminen, joka katsoo'], ['kampaa', 'mo', 'sta', 'paikka, jossa hiukset leikataan'], ['rakenta', 'ja', 'lla', 'ihminen, joka rakentaa'], ['korjaa', 'mo', 'lla', 'paikka, jossa autoja korjataan']);
UUSIKO.push(['hiekka – hiekkainen', 0], ['sokeri – sokeriton', 0], ['puu – puinen', 0], ['opettaa – opettaja', 0], ['hiekka – hiekassa', 1], ['sokeri – sokerikin', 1], ['puu – puita', 1], ['opettaa – opettavat', 1]);
HAKUSANA.push(['silmät', 'silmä'], ['juon', 'juoda'], ['kaupungin', 'kaupunki'], ['uin', 'uida'], ['kissoja', 'kissa']);
UUSI.push(['sovellus', 'ohjelma puhelimessa'], ['selfie', 'kuva, jonka ottaa itsestään'], ['drooni', 'pieni lentolaite, jota ohjataan maasta'], ['älykello', 'kello, joka laskee askeleet'], ['robotti-imuri', 'imuri, joka siivoaa yksin'], ['verkkokauppa', 'kauppa internetissä'], ['videopuhelu', 'puhelu, jossa näkee toisen'], ['latausasema', 'paikka, jossa sähköauto ladataan']);

module.exports = { OSAT, PERHE, UUSIKO, AAKKO, KOLMAS, LOPPU, SANAKIRJA, HAKUSANA, VANHA, UUSI, NYKY, KYSY, KEKSI };
