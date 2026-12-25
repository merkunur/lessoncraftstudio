/**
 * fi-lit-3b-kielet.js: Finnish 3. luokka, unit 17 (puhekieli ja kirjakieli, murteet, suomi ja viro, sana monella kielellä, oppimiskartta). Batch fi-lit-3b, 2026-12-25.
 * Words checked in dictionaries (stage-p/fi/lit-3b/SOURCES.md). Speech and dialect are never called wrong.
 */
'use strict';
/** spoken, written */
const PUHE = [['Me mennään uimaan.', 'Me menemme uimaan.'], ['Mä en tiiä.', 'Minä en tiedä.'], ['Ootsä valmis?', 'Oletko sinä valmis?'], ['Ne tulee huomenna.', 'He tulevat huomenna.'], ['Mun reppu on tuolla.', 'Minun reppuni on tuolla.'], ['Me syötiin jo.', 'Me söimme jo.'], ['Se on kakskytviis euroo.', 'Se maksaa kaksikymmentäviisi euroa.', 'Se on (tai maksaa) kaksikymmentäviisi euroa.'], ['Kato, sataa lunta!', 'Katso, sataa lunta!'], ['Tuuksä meille?', 'Tuletko sinä meille?'], ['Sun kaveri soitti.', 'Sinun kaverisi soitti.'], ['Me ollaan pihalla.', 'Me olemme pihalla.'], ['Mä luin sen eilen.', 'Minä luin sen eilen.'], ['Otetaaks me eväät?', 'Otammeko me eväät?'], ['Ne ei oo kotona.', 'He eivät ole kotona.'], ['Mis sä asut?', 'Missä sinä asut?']];
/** short words */
const LYHYT = [['mä', 'minä'], ['sä', 'sinä'], ['tää', 'tämä'], ['toi', 'tuo'], ['oon', 'olen'], ['meen', 'menen'], ['tuun', 'tulen'], ['mun', 'minun'], ['sun', 'sinun'], ['yks', 'yksi'], ['kaks', 'kaksi'], ['viis', 'viisi'], ['kans', 'kanssa'], ['sit', 'sitten'], ['kato', 'katso']];
/** which one fits: 0 puhekieli, 1 kirjakieli */
const PAIKKA = [['viesti kaverille', 0], ['juttelu välitunnilla', 0], ['vitsin kertominen kaverille', 0], ['soitto siskolle', 0], ['tietoteksti koulussa', 1], ['kirje kunnanjohtajalle', 1], ['uutinen lehdessä', 1], ['ilmoitus koulun ovessa', 1]];
/** a talk to be written as a report */
const JUTTELU = [
  { l: ['Mei: Mihin sä meet?', 'Aatu: Mä meen hallille. Meil on pelit.', 'Mei: Tuunko mä kattoon?'], k: 'Mei kysyi, mihin Aatu on menossa. Aatu kertoi menevänsä hallille, koska heillä on pelit. Mei mietti, tulisiko hän katsomaan.' },
  { l: ['Omar: Tää keitto on hyvää.', 'Lumi: Mä otin jo kaks lautasellista.', 'Omar: Niin mäkin!'], k: 'Omar sanoi, että keitto on hyvää. Lumi kertoi ottaneensa jo kaksi lautasellista, ja niin oli Omarkin.' },
  { l: ['Iida: Toi pilvi on ihan ku norsu.', 'Leo: Mun mielestä se on vene.', 'Iida: No nyt se on lettu.'], k: 'Iidan mielestä pilvi näytti norsulta, mutta Leon mielestä se oli vene. Lopulta pilvi muistutti Iidasta lettua.' },
  { l: ['Eetu: Onks sulla mun kynä?', 'Senja: Ei oo. Kato pulpetista.', 'Eetu: Täällähän se on!'], k: 'Eetu kysyi, oliko hänen kynänsä Senjalla. Senja neuvoi katsomaan pulpetista, ja sieltä kynä löytyi.' },
  { l: ['Noor: Me voitettiin!', 'Joel: Montako maalia sä teit?', 'Noor: En yhtään, mä oon maalivahti.'], k: 'Noor kertoi, että hänen joukkueensa oli voittanut. Joel kysyi, montako maalia Noor oli tehnyt. Noor vastasi, ettei ollut tehnyt yhtään, koska hän on maalivahti.' },
];

/** dialects: the pronouns of the south-east [dialect, standard]; words [word, meaning, where] */
const PRON = [['mie', 'minä'], ['myö', 'me'], ['sie', 'sinä'], ['työ', 'te'], ['hää', 'hän'], ['hyö', 'he'], ['miul', 'minulla'], ['siul', 'sinulla']];
const SANAT = [['vihta', 'koivunoksista sidottu kimppu saunassa', 'lännessä'], ['vasta', 'koivunoksista sidottu kimppu saunassa', 'idässä']];
const MURRE = [['ehtoo', 'ilta'], ['suvi', 'kesä'], ['nisu', 'pulla'], ['pottu', 'peruna'], ['mettä', 'metsä'], ['flikka', 'tyttö'], ['kropsu', 'pannukakku'], ['piä', 'pää'], ['räätikkä', 'lanttu'], ['haastaa', 'puhua'], ['immeinen', 'ihminen'], ['kontio', 'karhu'], ['akkuna', 'ikkuna'], ['komia', 'komea'], ['rokka', 'hernekeitto'], ['hilla', 'lakka'], ['lätty', 'lettu'], ['sanko', 'ämpäri'], ['männä', 'mennä'], ['hukka', 'susi']];
/** one thing, two or three names */
const NIMET = [['vihta', 'vasta'], ['ämpäri', 'sanko'], ['lakka', 'hilla'], ['kesä', 'suvi'], ['ilta', 'ehtoo'], ['pulla', 'nisu'], ['peruna', 'pottu'], ['tyttö', 'flikka'], ['pannukakku', 'kropsu'], ['polttopuu', 'klapi'], ['lanttu', 'räätikkä'], ['hernekeitto', 'rokka'], ['karhu', 'kontio'], ['puhua', 'haastaa'], ['ikkuna', 'akkuna']];
/** a sentence in dialect clothes and in standard clothes */
const MLAUSE = [['Mie lähen mehtään.', 'Minä lähden metsään.'], ['Tuletko sie saunaan?', 'Tuletko sinä saunaan?'], ['Mnää istusi penkil.', 'Minä istuin penkillä.'], ['Ehtool juodaan kahvit ja syödään nisuu.', 'Illalla juodaan kahvit ja syödään pullaa.'], ['Suvella flikat uivat järves.', 'Kesällä tytöt uivat järvessä.'], ['Hää männöö kotiin.', 'Hän menee kotiin.'], ['Myö keitetään pottuja.', 'Me keitämme perunoita.'], ['Myö mennään saunaan.', 'Me menemme saunaan.']];

/** Estonian: [Estonian, Finnish, 0 sama | 1 melkein sama | 2 aivan eri] */
const VIRO = [['kala', 'kala', 0], ['käsi', 'käsi', 0], ['vesi', 'vesi', 0], ['kivi', 'kivi', 0], ['nimi', 'nimi', 0], ['lumi', 'lumi', 0], ['raha', 'raha', 0], ['üks', 'yksi', 1], ['keel', 'kieli', 1], ['leib', 'leipä', 1], ['sild', 'silta', 1], ['koer', 'koira', 1], ['talv', 'talvi', 1], ['jalg', 'jalka', 1], ['kool', 'koulu', 1], ['maja', 'talo', 2], ['raamat', 'kirja', 2], ['päike', 'aurinko', 2], ['poiss', 'poika', 1]];
/** false friends: Estonian word, what it means, what a Finn thinks */
const PETOS = [['hallitus', 'home', 'maan hallitus'], ['pulmad', 'häät', 'pulmat eli ongelmat'], ['linn', 'kaupunki', 'linna'], ['piim', 'maito', 'piimä'], ['vaim', 'henki', 'vaimo']];
/** sentences: Estonian, Finnish */
const VLAUSE = [['Lumi on külm.', 'Lumi on kylmä.'], ['Minu nimi on Mari.', 'Minun nimeni on Mari.'], ['See on kala.', 'Se (tai Tämä) on kala.'], ['Kivi on vees.', 'Kivi on vedessä.'], ['Talv on külm.', 'Talvi on kylmä.'], ['See on minu koer.', 'Se (tai Tämä) on minun koirani.'], ['Käsi on märg.', 'Käsi on märkä.'], ['Leib on hea.', 'Leipä on hyvää.', 'hea = hyvä']];
const SAANTO = [['üks – yksi, talv – talvi', 'Sanan lopusta puuttuu i.'], ['üks – yksi, külm – kylmä', 'Viron ü äännetään kuin suomen y.'], ['keel – kieli, kool – koulu', 'Pitkä vokaali on suomessa kaksi eri vokaalia.']];
/** one word in three relatives of Finnish (1) and in three neighbours (0): the sheet shows the words, the child compares */
const SUKU = [
  ['kala', [['viro', 'kala', 1], ['karjala', 'kala', 1], ['unkari', 'hal', 1], ['ruotsi', 'fisk', 0], ['venäjä', 'ryba', 0], ['englanti', 'fish', 0]]],
  ['käsi', [['viro', 'käsi', 1], ['karjala', 'käsi', 1], ['unkari', 'kéz', 1], ['ruotsi', 'hand', 0], ['venäjä', 'ruka', 0], ['englanti', 'hand', 0]]],
  ['vesi', [['viro', 'vesi', 1], ['karjala', 'vesi', 1], ['unkari', 'víz', 1], ['ruotsi', 'vatten', 0], ['venäjä', 'voda', 0], ['englanti', 'water', 0]]],
  ['kaksi', [['viro', 'kaks', 1], ['karjala', 'kakši', 1], ['unkari', 'kettő', 1], ['ruotsi', 'två', 0], ['venäjä', 'dva', 0], ['englanti', 'two', 0]]],
  ['silmä', [['viro', 'silm', 1], ['karjala', 'šilmä', 1], ['unkari', 'szem', 1], ['ruotsi', 'öga', 0], ['venäjä', 'glaz', 0], ['englanti', 'eye', 0]]],
];

/** one word in five languages: en, sv, ru, ar, so; lik = pairs that look alike */
const KIELET = ['englanti', 'ruotsi', 'venäjä', 'arabia', 'somali'];
const SANA = [
  { s: 'kirja', o: ['book', 'bok', 'книга', 'كتاب', 'buug'], sama: 'englannin book ja ruotsin bok (myös somalin buug)' }, { s: 'talo', o: ['house', 'hus', 'дом', 'بيت', 'guri'], sama: 'englannin house ja ruotsin hus' }, { s: 'maito', o: ['milk', 'mjölk', 'молоко', 'حليب', 'caano'], sama: 'englannin milk ja ruotsin mjölk' }, { s: 'kissa', o: ['cat', 'katt', 'кошка', 'قطة', 'bisad'], sama: 'englannin cat ja ruotsin katt' }, { s: 'vesi', o: ['water', 'vatten', 'вода', 'ماء', 'biyo'], sama: 'englannin water ja ruotsin vatten' }, { s: 'ystävä', o: ['friend', 'vän', 'друг', 'صديق', 'saaxiib'], sama: 'mitkään eivät ole kovin samanlaisia' }, { s: 'aurinko', o: ['sun', 'sol', 'солнце', 'شمس', 'qorrax'], sama: 'englannin sun ja ruotsin sol alkavat samalla kirjaimella' }, { s: 'kiitos', o: ['thank you', 'tack', 'спасибо', 'شكرًا', 'mahadsanid'], sama: 'ei selviä pareja' },
];

/** the learning map */
const SAARET = ['sanaluokat', 'tarinat', 'tiedonhaku', 'vuorosanat', 'esitelmä'];
const SAARI = [['sanaluokat', 'Tunnistan substantiivin, verbin ja adjektiivin.'], ['tarinat', 'Kirjoitan tarinan, jossa on alku, keskikohta ja loppu.'], ['tiedonhaku', 'Löydän tietoa ja merkitsen lähteen.'], ['vuorosanat', 'Merkitsen vuorosanat lainausmerkeillä.'], ['esitelmä', 'Kerron aiheesta muille avainsanojen avulla.']];
const MUISTELU = ['Mikä teksti oli hauskin kirjoittaa?', 'Mitä kirjaa suosittelet ensi vuoden kolmasluokkalaisille?', 'Mikä esitys jäi mieleesi?', 'Mitä opit ystävältä?', 'Mikä tuntui syksyllä vaikealta ja nyt helpolta?'];

/* more of the same kinds, so that the five copies of a level share nothing */
PUHE.push(['Mä haluun kaakaoo.', 'Minä haluan kaakaota.'], ['Kuka tota pipoo etsii?', 'Kuka tuota pipoa etsii?'], ['Nähää huomenna!', 'Nähdään huomenna!'], ['Se ei tuu mukaan.', 'Hän ei tule mukaan.'], ['Onks tää sun?', 'Onko tämä sinun?']);
LYHYT.push(['oot', 'olet'], ['just', 'juuri'], ['mut', 'mutta'], ['ekana', 'ensimmäisenä'], ['niinku', 'niin kuin']);
PAIKKA.push(['huuto jalkapallokentällä', 0], ['puhelu mummolle', 0], ['jutustelu bussissa', 0], ['ääniviesti ystävälle', 0], ['kommentti kaverille pelissä', 0], ['tarinointi nuotiolla', 0], ['hakemus kerhoon', 1], ['tietokirjan luku', 1], ['pesukoneen käyttöohje', 1], ['kyltti museossa', 1], ['juhlakutsu rehtorille', 1], ['säätiedotus lehdessä', 1]);
PRON.push(['minnuu', 'minua'], ['sinnuu', 'sinua'], ['meijen', 'meidän'], ['teijen', 'teidän'], ['heijen', 'heidän'], ['männöö', 'menee'], ['mänen', 'menen']);
MLAUSE.push(['Miul on nälkä.', 'Minulla on nälkä.'], ['Hyö lähti kesäl mökille.', 'He lähtivät kesällä mökille.']);
VIRO.push(['kass', 'kissa', 1], ['meri', 'meri', 0], ['tuli', 'tuli', 0], ['puu', 'puu', 0], ['kaks', 'kaksi', 1], ['kolm', 'kolme', 1], ['neli', 'neljä', 1], ['viis', 'viisi', 1], ['kuus', 'kuusi', 1], ['jõgi', 'joki', 1], ['mägi', 'mäki', 1], ['järv', 'järvi', 1], ['süda', 'sydän', 1], ['silm', 'silmä', 1], ['juust', 'juusto', 1], ['kevad', 'kevät', 1], ['lind', 'lintu', 1], ['karu', 'karhu', 1], ['hiir', 'hiiri', 1], ['sõber', 'ystävä', 2], ['uks', 'ovi', 2], ['lill', 'kukka', 2], ['ilus', 'kaunis', 2], ['pood', 'kauppa', 2], ['roheline', 'vihreä', 2], ['ämblik', 'hämähäkki', 2]);
PETOS.push(['halb', 'huono', 'halpa'], ['huvitav', 'kiinnostava', 'huvittava'], ['koristama', 'siivota', 'koristella'], ['viisakas', 'kohtelias', 'viisas'], ['kartma', 'pelätä', 'kartta']);
VLAUSE.push(['Meri on sinine.', 'Meri on sininen.'], ['Puu on suur.', 'Puu on suuri.'], ['Karu on metsas.', 'Karhu on metsässä.'], ['Mul on kaks kassi.', 'Minulla on kaksi kissaa.'], ['Siin on minu käsi.', 'Tässä on minun käteni.'], ['Kuu on taevas.', 'Kuu on taivaalla.'], ['Jõgi on pikk.', 'Joki on pitkä.']);
SAANTO.push(['vees – vedessä, metsas – metsässä', 'Suomen pääte -ssa tai -ssä on virossa vain -s.'], ['jõgi – joki, mägi – mäki, lind – lintu', 'Suomen k:n ja t:n paikalla on virossa usein g ja d.']);
SANA.push({ s: 'leipä', o: ['bread', 'bröd', 'хлеб', 'خبز', 'rooti'], sama: 'englannin bread ja ruotsin bröd' }, { s: 'kala', o: ['fish', 'fisk', 'рыба', 'سمك', 'kalluun'], sama: 'englannin fish ja ruotsin fisk' });

SAARI.push(['pilkut', 'Merkitsen pilkun lauseiden väliin.'], ['runot', 'Kirjoitan runon, jossa on vertaus.'], ['sarjakuvat', 'Kerron tarinan ruutujen ja puhekuplien avulla.'], ['kirjeet', 'Muistan tervehdyksen, asian ja nimen.'], ['aakkoset', 'Löydän sanan sanakirjasta nopeasti.'],
  ['yhdyssanat', 'Tiedän, kirjoitanko sanat yhteen vai erikseen.'], ['uutiset', 'Kerron heti alussa, mitä, missä ja milloin.'], ['mielipide', 'Kerron, mitä mieltä olen ja miksi.'], ['käsiala', 'Kirjoitan niin, että muutkin saavat selvää.'], ['näppäimet', 'Kirjoitan ja tallennan tekstin koneella.'],
  ['lukeminen', 'Luen pitkän kirjan alusta loppuun.'], ['keskustelu', 'Kuuntelen toista ja jatkan hänen ajatustaan.'], ['sananlaskut', 'Ymmärrän, mitä vanha viisaus tarkoittaa.'], ['ohjeet', 'Neuvon toista vaihe vaiheelta.'], ['kuuntelu', 'Muistan kuulemastani tärkeimmän asian.'],
  ['arvostelu', 'Kerron kirjasta paljastamatta loppua.'], ['murteet', 'Tiedän sanoja, joita käytetään eri puolilla Suomea.'], ['kuvaileminen', 'Kerron esineestä niin tarkasti, että toinen tunnistaa sen.'], ['näytelmät', 'Eläydyn rooliin ja muistan vuorosanani.'], ['muistiinpanot', 'Kirjoitan luetusta vain avainsanat.']);

module.exports = { PUHE, LYHYT, PAIKKA, JUTTELU, PRON, SANAT, MURRE, NIMET, MLAUSE, VIRO, PETOS, VLAUSE, SAANTO, SUKU, KIELET, SANA, SAARET, SAARI, MUISTELU };
