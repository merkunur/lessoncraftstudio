'use strict';
/**
 * The Finnish word list of the readers, minikirjat (Daily Teaching System, Part 8): the words a tavutettu minikirja may use, and every
 * word of a picture reader that is printed in syllables (taso A to D). The gate (gate.fi.js) divides each word into syllables BY RULE,
 * finds its stage from the scope and records both in lexicon.fi.json; a reviewer reads that file once.
 *
 * Every form a book prints is listed as it stands (talo, talon, taloa, talossa). WORDS stand in groups by the stage at which they can
 * be read; the gate computes the stage, the group is for the reader of this file.
 *
 * Marks a person writes, because no rule can see them:
 *   |  the seam of a compound word: 'lumi|ukko' (lu-mi-uk-ko, vaihe 17)
 *   .  a syllable boundary the spelling hides: 'la.in' (laki), 'ha.un' (haku)
 *   =  before a word that looks like a compound, hides a boundary or breaks vowel harmony, and IS read as the rules read it
 * `node scripts/readers/gate.fi.js --word "sana"` shows how a word is read; `--missing --books=1b` lists what a batch still needs.
 *
 * NAMES are the children, grown-ups, animals and places of the series, one character each. CARE: words a book prints only when it allows
 * them (a second meaning that is heard in the playground). WARM: the warm-up words of each stage on the companion page, in order; a book
 * shows the first six it does not print itself. Fixed on purpose: a published page must not change, so never reorder, insert or add.
 */
const WORDS = [
  // vaihe 1: A a, I i, U u, S s
  'asu', 'isi', 'sisu', 'susi',
  // vaihe 2: O o, L l, E e aa, ii, uu, oo, ee
  'aasi', 'asuu', 'ilo', 'iso', 'la', 'lasi', 'lelu', 'liila', 'lo', 'luu', 'luulee', 'ole', 'oli', 'olo', 'osa', 'osaa', 'saa', 'saali', 'sali', 'se', 'siili', 'sula', 'sulaa', 'suli',
  'suu', 'uu', 'uusi',
  // vaihe 3: N n, M m tavun lopussa: on, sen
  'aamu', 'aamun', 'alas', 'asun', 'elsan', 'emo', 'emon', 'en', 'eno', 'ensin', 'ilma', 'ilmaan', 'ilman', 'isin', 'ison', 'lasin', 'lelun', 'lensi', 'limaa', 'limsa', 'limsaa', 'limu',
  'loma', 'loman', 'lumeen', 'lumen', 'lumi', 'maa', 'maalaa', 'maalaan', 'maali', 'maalin', 'maan', 'me', 'mela', 'meloo', 'melu', 'mene', 'menee', 'menen', 'meni', 'menin', 'milan',
  'minun', 'muna', 'munaa', 'munan', 'muumi', 'naama', 'nam', 'ne', 'niin', 'nimen', 'nimi', 'no', 'olen', 'oma', 'on', 'osaan', 'saan', 'sama', 'saman', 'sana', 'sanan', 'sano', 'sanoo',
  'sen', 'siilin', 'sini', 'sinun', 'suun', 'ulos', 'unen', 'uni', 'uuni',
  // vaihe 4: T t, R r ai, ei, oi, ui
  'aalto', 'aarteen', 'aina', 'airo', 'airot', 'aita', 'antaa', 'ei', 'eilen', 'etsi', 'etsii', 'etsin', 'ilta', 'istun', 'istuu', 'itse', 'laine', 'lelut', 'lento', 'lentoon', 'lintu',
  'litra', 'loistaa', 'luistin', 'lunta', 'maasta', 'mailan', 'maistaa', 'maistuu', 'maito', 'marsu', 'marsun', 'mato', 'maton', 'meren', 'meri', 'metri', 'metro', 'minut', 'moi', 'monta',
  'multa', 'multaa', 'multaan', 'muru', 'murun', 'musta', 'mustan', 'mustat', 'mustin', 'muta', 'mutaa', 'muut', 'noita', 'norsu', 'norsun', 'nosta', 'nostaa', 'oi', 'olet', 'omat', 'ostaa',
  'osti', 'ota', 'otan', 'otsa', 'raita', 'raitaa', 'ranta', 'rantaan', 'rata', 'riisi', 'rinteen', 'ruusu', 'ruusun', 'saaren', 'saari', 'sai', 'sairas', 'saisi', 'sata', 'sataa', 'sateen',
  'satoi', 'satu', 'seisoo', 'silta', 'soi', 'soita', 'sormen', 'sormi', 'suuren', 'suuri', 'suuta', 'taas', 'tai', 'talo', 'talon', 'talot', 'tee', 'toi', 'toinen', 'toisen', 'toista',
  'tontun', 'tontut', 'torni', 'tornin', 'tule', 'tulee', 'tulen', 'tulet', 'tuli', 'tulin', 'tunti', 'tuntuu', 'tuulee', 'tuuli', 'ui', 'uimaan', 'uin', 'unta',
  // vaihe 5: Ä ä, K k ää, äi
  'aika', 'aikaa', 'alkaa', 'elää', 'isä', 'isän', 'isää', 'itkee', 'itki', 'kaataa', 'kaatuu', 'kaisla', 'kaksi', 'kakun', 'kala', 'kalaa', 'kalan', 'kalat', 'kana', 'kanan', 'kanat',
  'kani', 'kanin', 'kantaa', 'kanto', 'karkaa', 'kartan', 'kas', 'kasa', 'kasaan', 'kasan', 'katon', 'katso', 'katson', 'katsoo', 'katu', 'keinu', 'keinuu', 'keitä', 'keksi', 'keksin',
  'keksit', 'kenen', 'kermaa', 'kertoo', 'kerää', 'kesä', 'kesän', 'ketun', 'kiitos', 'kintaat', 'koira', 'koiraa', 'koiran', 'koirat', 'koko', 'kolmas', 'kolme', 'kortin', 'kortit',
  'koska', 'koskee', 'koti', 'kotiin', 'kuin', 'kuiskaa', 'kuka', 'kukaan', 'kukan', 'kukat', 'kukon', 'kumi', 'kun', 'kurki', 'kurkun', 'kutoo', 'kutsu', 'kuu', 'kuulee', 'kuuluu', 'kuuma',
  'kuumaa', 'kuun', 'kuusen', 'kuuset', 'kuusi', 'kuuta', 'käsi', 'käteen', 'lakin', 'laskee', 'laski', 'leikin', 'lentää', 'lokin', 'lukee', 'luki', 'luukun', 'makaa', 'matka', 'matkaa',
  'matkan', 'mekon', 'melkein', 'metsä', 'metsän', 'metsään', 'miksi', 'mikä', 'minä', 'mistä', 'mitä', 'mitään', 'mukaan', 'mukin', 'mäkeen', 'mäki', 'märkä', 'märät', 'nenä', 'nenän',
  'niitä', 'nokan', 'nuken', 'nukun', 'näin', 'näkee', 'nälkä', 'oksa', 'oksan', 'oksat', 'rakas', 'reikä', 'räntää', 'saako', 'sakset', 'selkä', 'selän', 'serkut', 'setä', 'siinä', 'silmä',
  'silmän', 'silmät', 'sinä', 'sisko', 'siskon', 'sisään', 'sitä', 'sukan', 'sukat', 'suklaa', 'sukset', 'suksi', 'sulkee', 'sulki', 'sää', 'taakse', 'taika', 'takin', 'terä', 'tikan',
  'tikun', 'tämä', 'tämän', 'tänään', 'täti', 'ukin', 'äiti',
  // vaihe 6: P p, V v au, ou, eu, iu
  'aave', 'aivan', 'auki', 'auto', 'auton', 'autot', 'avaa', 'avain', 'eivät', 'kaapin', 'kaivaa', 'kaivoi', 'kasvaa', 'kasvi', 'kasvoi', 'kaulin', 'kaunis', 'kepin', 'kiven', 'kivet',
  'kivi', 'koivu', 'koivun', 'korva', 'korvan', 'korvat', 'koulu', 'koulun', 'kouluun', 'kova', 'kovaa', 'kovan', 'kuiva', 'kuivaa', 'kupin', 'kuva', 'kuvan', 'laavu', 'laiva', 'laivan',
  'lampaan', 'lampi', 'lampun', 'lapun', 'laulaa', 'lauloi', 'laulu', 'laulun', 'leipoi', 'leipoo', 'leipä', 'leipää', 'leivän', 'liivit', 'lipun', 'liukas', 'liukuu', 'naava', 'napin',
  'nauraa', 'nauran', 'nauroi', 'neula', 'neulan', 'nopan', 'nousee', 'ovat', 'oveen', 'oven', 'ovi', 'paita', 'palaa', 'papan', 'pata', 'peili', 'peilin', 'peiton', 'pelaa', 'pelaan',
  'peli', 'pelin', 'pelkää', 'pentu', 'pese', 'pesee', 'pesi', 'pesuun', 'pesä', 'pesän', 'pesään', 'piilo', 'piiloon', 'piip', 'piirsi', 'piirtää', 'pilaa', 'pilven', 'pilvet', 'pilvi',
  'pipo', 'pipon', 'piti', 'pitkä', 'pitkän', 'pitää', 'poika', 'pois', 'polven', 'polvi', 'poro', 'poron', 'portaat', 'posken', 'poski', 'posti', 'potkii', 'pui', 'puita', 'pulkan',
  'puree', 'purkin', 'puro', 'puron', 'puu', 'puun', 'puuro', 'puuron', 'puut', 'puuta', 'päivä', 'päivän', 'päivää', 'pää', 'pään', 'pääsee', 'päästä', 'päästää', 'päätä', 'päätään',
  'rapu', 'ravun', 'repun', 'rouva', 'rumpu', 'saapas', 'sauna', 'saunaan', 'saunan', 'sauva', 'sauvaa', 'sauvat', 'savu', 'siipi', 'siiven', 'siivet', 'soutaa', 'soutu', 'taipuu',
  'taivaan', 'taivas', 'talven', 'talvi', 'tempun', 'terve', 'tipu', 'tipun', 'vaari', 'vaarin', 'vai', '=vain', 'valmis', 'valo', 'valon', 'valot', 'valvoo', 'vapa', 'varis', 'varpaat',
  'varsa', 'varsan', 'varvas', 'vatsa', 'vauva', 'vauvaa', 'vauvan', 'vei', 'veitsen', 'veitsi', 'veli', 'vene', 'veneen', 'vesi', 'vetää', 'viikon', 'viini', 'viisas', 'viisi', 'viivain',
  'virsi', 'viulu', 'viulun', 'voi', 'voiko', 'voin', 'voita', 'voivat', 'väri', 'värin', 'värit',
  // vaihe 7: H h, J j ie, uo
  'ahven', 'ajaa', 'ehkä', 'haapa', 'hai', 'hain', 'haistaa', 'hakee', 'haki', 'halaa', 'hali', 'hame', 'hampaan', 'hampaat', 'hanhet', 'hanhi', 'harmaa', 'harmaan', 'hatun', 'hatut', 'hau',
  'hauki', 'hauva', 'hei', 'heinä', 'heinän', 'heinää', 'heitän', 'helmet', 'helmi', 'herää', 'heti', 'hetken', 'hetki', 'hieno', 'hienon', 'hiha', 'hihan', 'hihat', 'hiihti', 'hiihto',
  'hiihtää', 'hiiren', 'hiiret', 'hiiri', 'hiljaa', 'hirven', 'hirvi', 'hiukset', 'housut', 'huilu', 'huilun', 'huivi', 'huivin', 'huomaa', 'huone', 'huoneen', 'huono', 'huusi', 'huutaa',
  'hän', 'hänen', 'hänet', 'häntä', 'ihan', 'ja', 'jalan', 'jalat', 'jalka', 'jalkaan', 'jano', 'jo', 'joka', 'joki', 'jokin', 'joku', 'joo', 'jos', 'joulu', 'joulun', 'joutsen', 'juhla',
  'juhlan', 'juhlat', 'juna', 'junan', 'juo', 'juoksee', 'juoksen', 'juoksi', 'juoma', 'juomaa', 'juuri', 'juusto', 'juuston', 'jäinen', 'jänis', 'järveen', 'jää', 'jään', 'jäätä', 'kahvi',
  'karhu', 'karhun', 'karhut', 'kehrää', 'kielen', 'kieli', 'kielo', 'kielon', 'kirja', 'kirjaa', 'kirjan', 'kirjat', 'kirje', 'kirjeen', 'kuori', 'kurjet', 'lahja', 'lahjan', 'lehmä',
  'lehmän', 'lehmät', 'lehti', 'lohen', 'lohi', 'lujaa', 'luokan', 'luokse', 'luona', 'lähtee', 'lähti', 'maahan', 'marja', 'marjat', 'mehu', 'mehun', 'miehen', 'mies', 'neljä', 'nuolee',
  'nuoret', 'nuori', 'paljon', 'pehmo', 'perhe', 'perheen', 'pienen', 'pienet', 'pieni', 'pientä', 'piha', 'pihan', 'pojan', 'pojat', 'puhuu', 'puoli', 'puuhun', 'päähän', 'ruoka', 'ruokaa',
  'siemen', 'sienen', 'sienet', 'sieni', 'sientä', 'siihen', 'suihku', 'suo', 'suola', 'tie', 'tien', 'tuo', 'tuoli', 'tuolin', 'tuon', 'vanha', 'vanhan', 'veljen', 'vie', 'vielä',
  'vieraan', 'vieras', 'vievät', 'vihko', 'vihkon', 'vihkoon', 'viuhka', 'vuohen', 'vuohi', 'vuoren', 'vuori', 'vuosi',
  // vaihe 8: Y y, Ö ö, D d yö, äy, öy, öi
  'aidan', 'hidas', 'hyi', 'hylkii', 'hymy', 'hyvin', 'hyvä', 'hyvän', 'hyvää', 'kadun', 'kevyt', 'kodin', 'kylmä', 'kylmää', 'kylä', 'kylän', 'kynä', 'kynän', 'kynät', 'kysyi', 'kysyy',
  'kyyti', 'kyytiin', 'käden', 'kädet', 'käpy', 'kävyn', 'kävyt', 'käy', 'köyden', 'köysi', 'lehden', 'lehdet', 'lyhdyn', 'lyhty', 'lyhyt', 'lähde', 'lähdet', 'lähtö', 'löydän', 'löyly',
  'löylyn', 'löysi', 'löysin', 'löytää', 'löytö', 'madon', 'madot', 'mahdu', 'maidon', 'muiden', 'myy', 'myös', 'mänty', 'noidan', 'nyt', 'paidan', 'pyy', 'pyörä', 'pyörän', 'pääsky',
  'pääskyn', 'pääskyt', 'pöydän', 'pöytä', 'raidat', 'ryömii', 'sade', 'sadun', 'sedän', 'sydän', 'syksy', 'syksyn', 'syli', 'syö', 'syödä', 'syön', 'syönyt', 'söi', 'tuoda', 'tyhjä',
  'tyhjän', 'tytön', 'tytöt', 'työ', 'työn', 'työtä', 'tädin', 'täysi', 'uida', 'veden', 'viedä', 'vuoden', 'yhden', 'yhtä', 'yhä', 'yksi', 'yksin', 'ylös', 'yö', 'yöksi', 'yön', 'yötä',
  'äidin',
  // vaihe 9: ll, mm, nn, rr, ss
  'aallot', 'aarre', 'alla', 'allas', 'anna', 'annan', 'emman', 'halli', 'hammas', 'hassu', 'hassun', 'heille', 'heillä', 'hella', 'hellan', 'herra', 'hilla', 'hillo', 'hissi', 'hissiin',
  'hissin', 'hurraa', 'huurre', 'hännän', 'illan', 'jäällä', 'kannon', 'kannu', 'kannun', 'kasse', 'kassi', 'kassin', 'kello', 'kellon', 'kerran', 'kerros', 'kiinni', 'kissa', 'kissaa',
  'kissan', 'kissat', 'kummi', 'kummin', 'kunnes', 'lammas', 'linna', 'linnan', 'linnun', 'linnut', 'lossi', 'lumme', 'lämmin', 'maassa', 'mannaa', 'meille', 'meillä', 'mennä', 'milloin',
  'minne', 'missä', 'mullan', 'mummi', 'mummin', 'mummo', 'mummon', 'männyn', 'nalle', 'nallen', 'olla', 'pallo', 'pallon', 'pallot', 'pannu', 'pannun', 'pennun', 'pennut', 'piirros',
  'piirrän', 'pilli', 'poissa', 'porras', 'possu', 'possun', 'pulla', 'pullaa', 'pullan', 'pullo', 'pullon', 'pussi', 'puussa', 'päällä', 'päässä', 'pöllö', 'pöllön', 'rannan', 'rinne',
  'sammal', 'sammuu', 'siellä', 'sillan', 'sillä', 'suolla', 'suussa', 'tallin', 'teille', 'tiellä', 'tossu', 'tossut', 'tulla', 'tulli', 'tunnen', 'tunnin', 'tuolla', 'tuossa', 'tässä',
  'järvi', 'lopuksi', 'täynnä', 'täällä', 'uimme', 'villa', 'villan', 'villi', 'yöllä',
  // vaihe 10: kk, pp, tt
  'hattu', 'haukkui', 'haukkuu', 'heitti', 'heittää', 'hiekka', 'hiekkaa', 'hyppii', 'hyppy', 'hyppää', 'kaappi', 'kaikki', 'kakku', 'katto', 'keitto', 'keittää', 'keppi', 'kettu', 'kiitti',
  'kokki', 'koukku', 'kukka', 'kukko', 'kuppi', 'lakki', 'lappu', 'leikki', 'leikkii', 'liikkuu', 'lippu', 'lokki', 'loppu', 'loppui', 'loppuu', 'luokka', 'luukku', 'matto', 'mekko',
  'mukki', 'mutta', 'nakki', 'nappaa', 'nappi', 'nokka', 'noppa', 'nukke', 'nukkui', 'nukkuu', 'oppi', 'oppii', 'ottaa', 'otti', 'pappa', 'peitto', 'pukki', 'rappu', 'reppu', 'reppuun',
  'rikki', 'saappaat', 'sitten', 'soittaa', 'soitti', 'sukka', 'sukkaa', 'takki', 'tikka', 'tikku', 'tippa', 'tippuu', 'tukka', 'tyttö', 'ukki', 'vettä', 'viikko', 'vuokko',
  // vaihe 11: kolme tavua: o-me-na
  'aamulla', 'ahvenen', 'anteeksi', 'asema', 'autolla', 'autossa', 'avaimen', 'avaimet', 'avasi', 'edessä', 'eskari', 'etana', 'etanan', 'haalari', 'haarukka', 'halasi', 'halusi', 'hevonen',
  'hevosen', 'hiekalla', 'hiihtäjä', 'hiljainen', 'hissillä', 'hitaasti', 'housuja', 'hukassa', 'huomenna', 'huomenta', 'huoneessa', 'hymyilee', 'hyppäsi', 'hyttynen', 'hänelle', 'hänellä',
  'ikkuna', 'ikkunan', 'illalla', 'iloinen', 'iltana', 'jalassa', 'jouluna', 'joutsenen', 'jumissa', 'junalla', 'junassa', 'jäniksen', 'järvellä', 'järvessä', 'jäätelö', 'jäätelön',
  'kaapissa', 'kaapista', 'kadonnut', 'kadulla', 'kahdeksan', 'kaikille', 'kalassa', 'kalastaa', 'kassissa', 'kastelee', 'kastelin', 'kateissa', 'katolla', 'katosi', 'kattila', 'kattilan',
  'kaveri', 'kaverin', 'kaverit', 'keinussa', 'kelkalla', 'keltainen', 'keltaisen', 'kesällä', 'kiiltävät', 'kiipeilee', 'kiipesi', 'kirahvi', 'kirjassa', 'kissalla', 'kitara', 'kotona',
  'koulussa', 'kuuntelee', 'kuvassa', 'kymmenen', 'kädessä', 'käsissä', 'kävelee', 'lainassa', 'laivassa', 'lammasta', 'lapanen', 'lapasen', 'lapaset', 'lapussa', 'lautanen', 'lautasen',
  'leikkimään', 'leikkivät', 'lentävät', 'lepakko', 'lepakon', 'linnassa', 'lintuja', 'liukasta', 'luistelee', 'luistimet', 'lukevat', 'lumella', 'lumessa', 'lumista', 'luokassa', 'lusikan',
  'lusikka', 'lämmintä', 'lämpimän', 'lätäkön', 'maalissa', 'makkara', 'makkaraa', 'mansikan', 'mansikat', 'mansikka', 'marjoja', 'matkalla', 'matolla', 'melonta', 'menevät', 'meressä',
  'metsässä', 'minulla', 'minulle', 'mustikan', 'mustikat', 'mustikka', 'naapuri', 'naapurin', 'nappasi', 'naurattaa', 'nenässä', 'nukkuvat', 'nälkäinen', 'oksalla', 'oletko', 'olivat',
  'omena', 'omenaa', 'omenan', 'omenat', 'onneksi', 'orava', 'oravan', 'oravat', 'ovella', 'painava', 'paketin', 'paketti', 'palikat', 'palikka', 'pannulla', 'parveke', 'parvekkeen',
  'pelottaa', 'perhonen', 'perhosen', 'perhoset', 'peruna', 'perunan', 'perunat', 'pesässä', 'pienellä', 'pihalla', 'pihalle', 'pihlaja', 'piilossa', 'pipari', 'potkaisee', 'pudottaa',
  'pulkalla', 'punainen', 'punaisen', 'puolukka', 'purossa', '=pyjama', 'pyöräilee', 'pyörällä', 'päivällä', 'päärynä', 'pöydälle', 'pöydällä', 'rannalla', 'rannalta', 'repussa', 'rusina',
  'rusinaa', 'rusinat', 'sadetta', 'sairaala', 'salaisuus', 'sammakko', 'sammakon', 'sammalta', 'satama', 'sateella', 'saunassa', 'seitsemän', 'siemenen', 'sillalla', 'simpukan', 'simpukka',
  'sininen', 'sinisen', 'sinulle', 'siskolla', 'sisällä', 'sitruuna', 'sukeltaa', 'suklaata', 'suksilla', 'sunnuntai', 'sydämen', 'syksyllä', 'sylissä', 'taivaalla', 'takana', 'talossa',
  'talvella', 'tarina', 'tarinan', 'taskussa', 'tehtävä', 'tiikeri', 'tiistaina', 'tomaatit', 'tomaatti', 'tornissa', 'tottele', 'tottelee', 'tulevat', 'tulivat', 'tuolilla', 'uimari',
  'uimassa', 'ulkona', 'unessa', 'uunissa', 'vaahtera', 'vadelma', 'valkoinen', 'valkoisen', 'valoisa', 'valvovat', 'variksen', 'varpunen', 'vauvalla', 'vedessä', 'veljellä', 'veneellä',
  'veneessä', 'vetävät', 'vieressä', 'vihainen', 'viivaimen', 'vuorella', 'välissä', 'värittää', 'väsynyt', 'yhdeksän', 'yhdessä', 'ystävä', 'ystävän', 'ystävät', 'ämpäri', 'ämpärin',
  // vaihe 12: vokaalien välissä tavuraja: lu-ke-a
  'aukeaa', 'autoa', 'etsiä', 'hakea', 'haluaa', 'haluan', 'haluat', 'hauen', 'hienoa', 'hiiriä', 'hilloa', 'iloa', 'istua', 'itkeä', 'joella', 'joen', 'joulua', 'juustoa', 'kaakao',
  'kahvia', 'kaikkien', 'kakkua', 'keittiö', 'keittoa', 'keppiä', 'kiipeän', 'kiipeää', 'kipeä', 'kiuas', 'kiviä', 'korkea', 'koulua', 'kukkia', 'kuvia', 'lapio', 'lapion', 'lauantai',
  'lehtiä', 'leikkiä', 'leon', 'liian', 'limua', 'lippua', 'luen', 'lukea', 'maitoa', 'mehua', 'minua', 'munia', 'museo', 'museon', 'mäen', 'mäessä', 'nallea', 'nopea', 'nuotio', 'nuotion',
  'näen', 'onnea', 'ovea', 'palloa', 'pehmeä', 'pehmeän', 'piano', 'pimeä', 'pimeää', 'pipoa', 'postia', 'puen', 'puhua', 'puuroa', 'radio', 'rakkaus', 'riisiä', 'ruoan', 'ruohoa', 'ruskea',
  'sanoa', 'satua', 'sieniä', 'sinua', 'taloa', 'valoa', 'vihreä', 'vihreän', 'äitiä',
  // vaihe 13: nk ja ng
  'ankan', 'auringon', 'aurinko', 'hangella', 'hangen', 'hanki', 'hengen', 'hengittää', 'henki', 'kangas', 'kangasta', 'kaupungin', 'kaupunki', 'kaupunkiin', 'kengän', 'kengät', 'kenkiä',
  'kenkiään', 'kenkä', 'kuningas', 'kuninkaan', 'langan', 'lanka', 'ongella', 'ongen', 'onki', 'onkii', 'onko', 'rangaistus', 'rengas', 'renkaan', 'saanko', 'sängyn', 'sängyssä', 'sänky',
  'sänkyyn', 'tanko', 'vanki',
  // vaihe 14: neljä tavua: pe-ru-noi-ta
  'appelsiini', 'asemalla', 'auringossa', 'aurinkoinen', 'avaimia', 'etsimässä', 'haluaisi', 'hedelmiä', 'hevosia', 'hiirulainen', 'ikkunasta', 'iloisesti', 'kaakaota', 'kalastamaan',
  'karkulainen', 'kaupungissa', 'keittiössä', 'kilpikonna', 'kilpikonnan', 'kimalainen', 'kipeästi', 'korkealla', 'korkealle', 'kuningatar', 'kävelevät', 'lattialla', 'lauantaina',
  'leikkimässä', 'maanantaina', 'mansikoita', 'mehiläinen', 'mehiläisen', 'mehiläiset', 'mummolassa', 'mustikoita', 'muurahainen', 'muurahaisen', 'muurahaiset', 'nopeasti', 'omenoita',
  'opettaja', 'opettajan', 'oravalla', 'palikoiden', 'perjantaina', 'perunoita', 'pianoa', 'pimeässä', 'pääsiäinen', 'repussani', 'sairaalassa', 'sammakoiden', 'satamassa', 'siemeniä',
  'sunnuntaina', 'surullinen', 'tomaattia', 'äyriäinen',
  // vaihe 15: B b, F f, G g ja muut vieraat kirjaimet
  'baari', 'bambu', 'banaaneja', 'banaani', 'banaanin', 'banaanit', 'bussi', 'bussilla', 'bussin', 'bussissa', 'delfiini', 'delfiinin', 'fagotti', 'faksi', 'fani', 'farkut', 'farmari',
  'filmi', 'fossiili', 'gaselli', 'gorilla', 'kefiiri', 'pizza', 'pizzaa', 'robotin', 'robotti', 'safari', 'sofian',
  // vaihe 16: konsonantteja peräkkäin: tonttu, traktori
  'ankka', 'hamsteri', 'hamsterin', 'helppo', 'helppoa', 'hurtta', 'kanssa', 'kartta', 'karttaa', 'kelkka', 'kiltti', 'kirkko', 'klovni', 'klovnin', 'kortti', 'krokotiili', 'kruunu',
  'kruunun', 'kurkku', 'kurkkua', 'kynttilä', 'kynttilän', 'kynttilät', 'lamppu', 'myrsky', 'oranssi', 'palkka', 'pankki', 'penkki', 'porkkana', 'porkkanaa', 'porkkanan', 'portti',
  'prinssi', 'pulkka', 'purkki', 'serkku', 'synttärit', 'tanssi', 'tanssia', 'tanssii', 'tarkka', 'temppu', 'tonttu', 'torstaina', 'traktori', 'traktorin', 'valssi', 'verkko',
  // vaihe 17: yhdyssanat ja pitkät sanat
  'aamu|pala', 'auringon|kukka', 'hammas|harja', 'herne|keitto', 'hiekka|laatikko', 'ilta|pesu', 'iso|sisko', 'isä|puoli', 'jalka|pallo', 'jalka|palloa', 'joulu|pukki', 'jää|kaapin',
  'jää|kaappi', 'kasvi|maa', 'kaula|liina', 'keski|viikko', 'kesä|mökillä', 'kesä|mökin', 'kesä|mökki', 'kirja|hylly', 'koulu|reppu', 'leikki|puisto', 'leikki|puistossa', 'lento|kone',
  'leppä|kerttu', 'lesken|lehti', 'liuku|mäki', 'lohi|käärme', 'lumi|pallo', 'lumi|ukko', 'lumi|ukon', 'makuu|pussi', 'meri|rosvo', 'muste|kala', 'opettajalla', 'pajun|kissa', 'pala|peli',
  'pannu|kakku', 'pehmo|lelu', 'pikku|veli', 'polku|pyörä', 'päivän|kakkara', 'sade|takki', 'sateen|kaaren', 'sateen|kaari', 'sauna|ilta', 'sini|vuokko', 'tasku|lamppu', 'uima|puku',
  'uima|rannalla', 'uima|ranta', 'villa|sukat', 'voi|kukan', 'voi|kukka',
];
/** every name with its vaihe is read by the gate; each is one character of the series (books.fi.js) */
const NAMES = [
  'Ali', 'Liisa', 'Lila', 'Elo', 'Iiro', 'Elsa', 'Sami', 'Niilo', 'Leena', 'Selma', 'Mila', 'Aino', 'Toivo', 'Raisa', 'Taimi', 'Tomi', 'Omar', 'Amir', 'Rasmus', 'Siiri', 'Kaisa', 'Karim',
  'Aki', 'Väinö', 'Musti', 'Paavo', 'Veera', 'Eeva', 'Vilma', 'Eevi', 'Oliver', 'Hilja', 'Juho', 'Hamid', 'Helmi', 'Maija', 'Tuomo', 'Jasmin', 'Pyry', 'Daniel', 'Aada', 'Ida', 'Nadja',
  'Emma', 'Anna', 'Milla', 'Hanna', 'Ella', 'Nuutti', 'Mikko', 'Otto', 'Aatto', 'Samira', 'Amina', 'Matilda', 'Emilia', 'Aleksi', 'Leo', 'Mio', 'Pia', 'Noa', 'Lea', 'Inka', 'Fatima',
  'Sofia', 'Edvin', 'Bao', 'Martta', 'Antti', 'Suomi', 'Helsinki', 'Lappi', 'Oulu', 'Turku', 'Tampere',
];
const CARE = ['possu', 'aasi', 'hali'];
const WARM = {
  2: ['iso', 'lasi', 'ilo', 'suu', 'siili', 'sali', 'luu', 'uusi', 'olo', 'liila', 'sulaa', 'osaa'],
  3: ['lumi', 'nimi', 'maa', 'uni', 'sana', 'limsa', 'loma', 'muna', 'melu', 'minun', 'maali', 'sama'],
  4: ['talo', 'noita', 'meri', 'eilen', 'aita', 'ruusu', 'tuuli', 'mato', 'lintu', 'raita', 'saari', 'maito'],
  5: ['kala', 'äiti', 'sää', 'kana', 'käsi', 'koti', 'koira', 'kesä', 'metsä', 'silmä', 'isä', 'kuusi'],
  6: ['puu', 'vesi', 'auto', 'koulu', 'neula', 'viulu', 'laiva', 'poika', 'sauna', 'laulu', 'pipo', 'pilvi'],
  7: ['hiiri', 'jalka', 'pieni', 'sieni', 'tuoli', 'juna', 'joulu', 'mies', 'vuori', 'kieli', 'hame', 'kirja'],
  8: ['yö', 'kynä', 'pöytä', 'sydän', 'täysi', 'söi', 'työ', 'syksy', 'pyörä', 'kylä', 'hyvä', 'lyhty'],
  9: ['kissa', 'pallo', 'mummo', 'linna', 'herra', 'kello', 'nalle', 'hissi', 'rinne', 'kannu', 'hella', 'kassi'],
  10: ['kukka', 'takki', 'pappa', 'tyttö', 'hattu', 'lakki', 'keppi', 'sukka', 'nappi', 'matto', 'lippu', 'kakku'],
  11: ['omena', 'peruna', 'lusikka', 'mansikka', 'orava', 'aamulla', 'vadelma', 'sitruuna', 'makkara', 'lautanen', 'hevonen', 'ikkuna'],
  12: ['lukea', 'pimeä', 'piano', 'radio', 'vihreä', 'iloa', 'hakea', 'korkea', 'museo', 'sanoa', 'kiviä', 'keittiö'],
  13: ['kenkä', 'sänky', 'lanka', 'rengas', 'kengät', 'aurinko', 'kaupunki', 'hanki', 'onki', 'tanko', 'kuningas', 'sängyn'],
  14: ['perunoita', 'omenoita', 'hedelmiä', 'opettaja', 'mansikoita', 'sunnuntaina', 'lauantaina', 'leikkimässä', 'sairaalassa', 'muurahainen', 'kilpikonna', 'muurahaiset'],
  15: ['banaani', 'bussi', 'farkut', 'filmi', 'gorilla', 'pizza', 'robotti', 'delfiini', 'gaselli', 'bambu', 'safari', 'fossiili'],
  16: ['tonttu', 'lamppu', 'kortti', 'purkki', 'traktori', 'kiltti', 'kynttilä', 'kruunu', 'prinssi', 'krokotiili', 'hamsteri', 'klovni'],
  17: ['lumiukko', 'koulureppu', 'kesämökki', 'sateenkaari', 'polkupyörä', 'lumipallo', 'leikkipuisto', 'jalkapallo', 'kirjahylly', 'uimaranta', 'pannukakku', 'voikukka'],
};
/** OWN: the lists of this file alone, without the parts. The pages of the first 60 books are read from OWN (gate.fi.js LIVE), so this file
 *  is closed: a later batch writes its words into parts/words.fi.<batch>.js and its warm-ups into the book (`warm`). */
const OWN = { WORDS, NAMES, CARE, WARM };
module.exports = Object.assign(require('./parts.js').withWords('fi', OWN), { OWN });   // + parts/words.fi.*.js
