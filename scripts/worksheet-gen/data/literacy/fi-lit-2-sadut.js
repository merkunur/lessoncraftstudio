/**
 * fi-lit-2-sadut.js: «Satuja, runoja ja kieliä kiemuroilla» (Batch fi-lit-2, 2. luokka, 2026-12-24): fairy tales (G2-666, G2-007), acting
 * (G2-982), poems (G2-674, 768, 675) and tongue twisters (G2-008). Tales retold in our own words; every poem is new, written for these pages.
 * Tongue twisters: fi.wikisource.org/wiki/Kielivoimistelua (kansanperinne), read 24 December 2026; the ones marked u are new.
 */
'use strict';
module.exports = {
  // G2-666: a tale; on = the marks it has, ei = the marks it does not have (of five)
  MERKKI: ['Olipa kerran', 'luku kolme', 'eläin puhuu', 'taikaa', 'Sen pituinen se'],
  SATU: [
    { t: 'Kettu ja karhu kalassa', p: 'kettu', on: [0, 2, 4], l: ['Olipa kerran karhu, jolla oli pitkä häntä.', 'Kettu tuli vastaan kalat suussa.', '”Mistä sinä ne sait?” kysyi karhu.', '”Panin hännän avantoon ja odotin”, vastasi kettu.', 'Karhu teki samoin ja istui koko yön.', 'Aamulla häntä oli jäässä kiinni.', 'Karhu riuhtaisi, ja häntä jäi lyhyeksi.', 'Sen pituinen se.'], q: [['Kuka huijasi?', 'kettu', 'karhu', 'kala'], ['Miksi karhun häntä on lyhyt?', 'Se jäi jäähän.', 'Kettu leikkasi sen.', 'Kala söi sen.']] },
    { t: 'Tuhkimo', p: 'kurpitsa', on: [0, 3, 4], l: ['Olipa kerran tyttö, jota sanottiin Tuhkimoksi.', 'Hän siivosi, kun muut menivät tanssiaisiin.', 'Silloin hyvä haltiatar heilautti sauvaa.', 'Kurpitsasta tuli vaunut ja rievuista puku.', 'Prinssi tanssi Tuhkimon kanssa.', 'Kello löi, ja Tuhkimo juoksi pois.', 'Portaille jäi lasikenkä, joka sopi vain hänelle.', 'Sen pituinen se.'], q: [['Mitä portaille jäi?', 'kenkä', 'vaunut', 'sauva'], ['Miksi Tuhkimo lähti?', 'Kello löi.', 'Prinssi suuttui.', 'Hän halusi siivota.']] },
    { t: 'Iso nauris', p: 'koira', on: [0, 2, 4], l: ['Olipa kerran nauris, joka oli mökkiä suurempi.', 'Vaari veti, mutta nauris ei liikahtanut.', 'Mummo ja koira tulivat auttamaan.', '”Minäkin vedän”, piipitti hiiri.', '”Sinä olet liian pieni”, nauroi koira.', 'Hiiri tarttui koiran häntään.', 'Naps! Nauris nousi heti maasta.', 'Sen pituinen se.'], q: [['Kuka tuli viimeisenä?', 'hiiri', 'koira', 'mummo'], ['Miksi nauris nousi?', 'Kaikki vetivät yhdessä.', 'Koira kaivoi maata.', 'Vaari oli vahva.']] },
    { t: 'Sammakko ja pallo', p: 'sammakko', on: [0, 1, 2], l: ['Olipa kerran prinsessa, jonka pallo putosi kaivoon.', '”Minä haen sen”, kurnutti sammakko.', '”Saanko sitten syödä pöydässäsi?”', 'Prinsessa lupasi, mutta unohti lupauksensa.', 'Sammakko koputti oveen kolme kertaa.', '”Lupaus on lupaus”, sanoi kuningas.', 'Sammakko söi keittoa kultaiselta lautaselta.', 'Siitä illasta alkaen he olivat ystäviä.'], q: [['Mihin pallo putosi?', 'kaivoon', 'lautaselle', 'järveen'], ['Mitä prinsessa unohti?', 'lupauksensa', 'pallonsa', 'keiton']] },
    { t: 'Kolme toivomusta', p: 'taikasauva', on: [0, 1, 3], l: ['Olipa kerran köyhä puunhakkaaja.', 'Metsän haltia antoi hänelle kolme toivomusta.', 'Kotona mies toivoi pitkän makkaran.', '”Voi sinua! Roikkukoon se nenässäsi!” vaimo tiuskaisi.', 'Niin makkara hyppäsi miehen nenään.', 'Viimeinen toivomus meni sen irrottamiseen.', 'He katsoivat toisiaan ja alkoivat nauraa.', 'Illalla he söivät makkaran yhdessä.'], q: [['Kuka antoi toivomukset?', 'haltia', 'vaimo', 'puunhakkaaja'], ['Mihin viimeinen toivomus meni?', 'Makkara lähti nenästä.', 'He saivat kultaa.', 'He saivat uuden talon.']] },
  ],
  // a sentence from a tale or from something else
  ONKO: [['Peikko vartioi siltaa ja puhui arvoituksin.', 1], ['Juna lähtee Tampereelle kello 8.15.', 0], ['Peili vastasi kuningattarelle.', 1], ['Sekoita jauhot ja maito kulhossa.', 0], ['Kolmas veli löysi kultaisen avaimen.', 1], ['Karhu nukkuu talven pesässään.', 0], ['Hiiri kutsui kuninkaan teelle.', 1], ['Huomenna on pilvistä ja tuulista.', 0], ['Matto nousi lentoon ja vei tytön linnaan.', 1], ['Kirjasto on kiinni sunnuntaina.', 0]],

  // G2-982: who, its line, voice, speed, movement; p = picture
  HAHMO: [
    { n: 'karhu', p: 'karhu', s: 'Kuka herätti minut talviunesta?', a: 'matala', v: 'hitaasti', l: 'Haukottelen ja nousen raskaasti.' },
    { n: 'hiiri', p: 'hiiri', s: 'Piip! Juosta pitää, kissa tulee!', a: 'korkea', v: 'nopeasti', l: 'Kipitän pienin askelin.' },
    { n: 'kettu', p: 'kettu', s: 'Minäkö ottaisin kalasi? En ikinä.', a: 'pehmeä', v: 'hitaasti', l: 'Hiivin ja katson sivulle.' },
    { n: 'kuningas', p: 'kruunu', s: 'Hiljaa! Kuningas puhuu.', a: 'luja', v: 'hitaasti', l: 'Seison suorana ja nostan käden.' },
    { n: 'lintu', p: 'lintu', s: 'Tulkaa katsomaan, kevät tuli!', a: 'korkea', v: 'nopeasti', l: 'Räpyttelen käsiäni.' },
    { n: 'lohikäärme', p: 'lohikäärme', s: 'Tämä on minun luolani.', a: 'matala', v: 'hitaasti', l: 'Astun hitaasti ja huokaisen.' },
    { n: 'tonttu', p: 'tonttu', s: 'Hi hii, piilotin sinun hattusi!', a: 'korkea', v: 'nopeasti', l: 'Hypin ja nauran käden takana.' },
    { n: 'lammas', p: 'lammas', s: 'Voi voi, eksyin laumasta.', a: 'hiljainen', v: 'hitaasti', l: 'Kävelen pää alhaalla.' },
  ],
  // a small scene for two; how = [line, fits, does not]
  KOHTAUS: [
    { t: 'Peikko sillalla', a: 'Peikko', b: 'Lammas', l: [['A', 'Kuka kopisee minun sillallani?'], ['B', 'Vain minä, pieni lammas.'], ['A', 'Sitten syön sinut iltapalaksi!'], ['B', 'Odota, isompi veljeni tulee pian.'], ['A', 'No, mene sitten, mutta nopeasti!']], miten: [['Kuka kopisee minun sillallani?', 'vihaisesti', 'iloisesti'], ['Vain minä, pieni lammas.', 'arasti', 'ylpeästi'], ['Odota, isompi veljeni tulee pian.', 'viekkaasti', 'surullisesti']] },
    { t: 'Hattu hukassa', a: 'Hölmöläinen', b: 'Naapuri', l: [['A', 'Voi voi, hattuni on kadonnut!'], ['B', 'Katsoitko jo sängyn alle?'], ['A', 'Katsoin sängyn alle ja kaivoon.'], ['B', 'Entä mitä sinulla on päässä?'], ['A', 'Hattu! Kuka sen sinne laittoi?']], miten: [['Voi voi, hattuni on kadonnut!', 'hätääntyneesti', 'väsyneesti'], ['Entä mitä sinulla on päässä?', 'hymyillen', 'vihaisesti'], ['Hattu! Kuka sen sinne laittoi?', 'hämmästyneesti', 'surullisesti']] },
    { t: 'Kettu ja varis', a: 'Kettu', b: 'Varis', l: [['A', 'Päivää, kaunis varis!'], ['B', 'Mm. (Suussa on juusto.)'], ['A', 'Laulatko minulle? Sinulla on ihana ääni.'], ['B', 'Kraa! Voi, juustoni putosi!'], ['A', 'Kiitos laulusta ja juustosta!']], miten: [['Päivää, kaunis varis!', 'mairittelevasti', 'pelokkaasti'], ['Kraa! Voi, juustoni putosi!', 'säikähtäen', 'väsyneesti'], ['Kiitos laulusta ja juustosta!', 'voitonriemuisesti', 'arasti']] },
    { t: 'Karhun talviuni', a: 'Karhu', b: 'Hiiri', l: [['A', 'Uaah, kuka täällä vikisee?'], ['B', 'Anteeksi, ulkona on niin kylmä.'], ['A', 'Tämä on minun pesäni.'], ['B', 'Saanko olla ihan pienessä nurkassa?'], ['A', 'Hyvä on, mutta älä kuorsaa!']], miten: [['Uaah, kuka täällä vikisee?', 'unisesti', 'reippaasti'], ['Anteeksi, ulkona on niin kylmä.', 'arasti', 'vihaisesti'], ['Hyvä on, mutta älä kuorsaa!', 'lempeästi', 'pelokkaasti']] },
    { t: 'Prinsessa ja lohikäärme', a: 'Prinsessa', b: 'Lohikäärme', l: [['A', 'Anna leijani takaisin!'], ['B', 'Luulin, että se on lintu.'], ['A', 'Se on paperia. Älä puhalla!'], ['B', 'Pidätän hengitystä. Lennättäisitkö sitä kanssani?'], ['A', 'Hyvä on. Pidä sinä narusta!']], miten: [['Anna leijani takaisin!', 'rohkeasti', 'unisesti'], ['Luulin, että se on lintu.', 'nolona', 'ylpeästi'], ['Hyvä on. Pidä sinä narusta!', 'iloisesti', 'pelokkaasti']] },
  ],

  // G2-007: cards for one's own tale
  KORTTI: { 'päähenkilö': ['hiiri', 'lohikäärme', 'karhu', 'noita', 'sammakko', 'kettu', 'siili', 'kissa'], paikka: ['linna', 'metsä', 'saari', 'mökki', 'kaupunki', 'laiva'], taikaesine: ['taikasauva', 'sormus', 'huivi', 'lamppu', 'kruunu', 'avain'] },
  PULMA: ['Kukaan ei osaa enää nauraa.', 'Talvi ei lopu ollenkaan.', 'Kuu on pudonnut järveen.', 'Kaikki kellot ovat pysähtyneet.', 'Kylän leipä on kadonnut.', 'Metsästä katosivat äänet.', 'Silta vie joka päivä eri paikkaan.'],
  // the beginning, middle and end of a tale
  OSAT: [['Olipa kerran', 'alku'], ['Silloin tapahtui jotakin outoa', 'keskikohta'], ['Siitä päivästä lähtien he elivät onnellisina', 'loppu'], ['Kauan sitten kaukaisessa maassa', 'alku'], ['Mutta sormus oli poissa', 'keskikohta'], ['Sen pituinen se', 'loppu'], ['Eräänä yönä ovi narahti', 'keskikohta'], ['Niin kaikki palasivat kotiin', 'loppu']],
  // spoken lines: right, wrong
  VUORO: [['Hiiri kysyi: ”Kuka siellä?”', 'Hiiri kysyi ”kuka siellä.'], ['”Tule sisään”, sanoi karhu.', '”Tule sisään, sanoi karhu.'], ['Noita huusi: ”Seis!”', 'Noita huusi, seis”!'], ['”Missä sormus on?” kysyi kettu.', '”Missä sormus on” kysyi kettu?'], ['Tyttö sanoi: ”Minä autan.”', 'Tyttö sanoi: Minä autan”.']],

  // G2-674: two stanzas of four lines, rhymes two and two; r = pairs of rhyming words
  RUNO: [
    { t: 'Etanan matka', p: 'etana', s: [['Etana matkaan aamulla lähti,', 'taivaalla loisti kalpea tähti.', 'Illalla pääsi se portaiden luo,', 'etana huokaa: ”Kaukana tuo!”'], ['Portailla kasvoi vihreä lehti,', 'siihen se ennen sadetta ehti.', 'Etana söi ja mutisi näin:', '”Huomenna kuljen kotia päin.”']], r: [['lähti', 'tähti'], ['luo', 'tuo'], ['lehti', 'ehti'], ['näin', 'päin']], q: ['Mitä etana syö?', 'lehden', 'tähden', 'portaan'] },
    { t: 'Vihreät saappaat', p: 'saappaat', s: [['Sade rummuttaa ikkunaan,', 'saappaat pihalle kutsutaan.', 'Loiskis, läiskis, lätäkkö soi,', 'kuka sen kanssa hyppiä voi?'], ['Hauskaa on aina tällaisessa säässä,', 'vettä on saappaassa, vettä on päässä.', 'Kotona höyryää lämmin tee,', 'saappaan vatsa kurlailee.']], r: [['soi', 'voi'], ['säässä', 'päässä'], ['tee', 'kurlailee'], ['ikkunaan', 'kutsutaan']], q: ['Millainen sää on?', 'sateinen', 'aurinkoinen', 'luminen'] },
    { t: 'Hiiri ja juusto', p: 'juusto', s: [['Hiirellä oli juusto niin suuri,', 'ettei se mahtunut kolosta juuri.', 'Hiiri se istui ja mietti hetken,', 'söi siitä puolet ja teki retken.'], ['Puolikas juusto kainalossa', 'hiiri jo istuu kotitalossa.', 'Ystävä koputtaa, sisään käy:', '”Juustolta tuoksuu, vaan missä? Ei näy!”']], r: [['suuri', 'juuri'], ['hetken', 'retken'], ['kainalossa', 'kotitalossa'], ['käy', 'näy']], q: ['Miksi juusto ei mahtunut koloon?', 'Se oli suuri.', 'Se oli märkä.', 'Kolo oli kiinni.'] },
    { t: 'Kuu järvessä', p: 'kuu', s: [['Kuu kulki yöllä yli talon,', 'sytytti järveen hopeavalon.', 'Kissa sen katolta nähdä sai:', 'lautanen maitoa – niin luuli kai.'], ['Varovasti se vettä joi,', 'kuu meni rikki, ranta soi.', 'Kotiin se lähti ja mietti vaan:', 'kuka sen paikkasi uudestaan?']], r: [['talon', 'hopeavalon'], ['sai', 'kai'], ['joi', 'soi'], ['vaan', 'uudestaan']], q: ['Mitä kissa luuli näkevänsä?', 'maitoa', 'kalan', 'lampun'] },
    { t: 'Neula ja kaksi muurahaista', p: 'muurahainen', s: [['Muurahainen neulaa kantoi,', 'ystävälle toisen pään antoi.', 'Tie oli pitkä ja aurinkoinen,', 'väsyi jo toinen, väsyi jo toinen.'], ['Illalla pesä jo näkyi, hei,', 'viimeisen mäen he juosten vei.', 'Neulasta tuli katon harja,', 'pöydälle nostettiin punainen marja.']], r: [['kantoi', 'antoi'], ['aurinkoinen', 'toinen'], ['hei', 'vei'], ['harja', 'marja']], q: ['Mitä neulasta tuli?', 'katon harja', 'marja', 'pöytä'] },
  ],

  // G2-768: a line that returns; the beat falls on the first syllable
  TOISTO: [
    { t: 'Yöjuna', p: 'juna', k: 'tuku-tuku-tuu', s: [['Juna kulkee yli sillan,', 'tuku-tuku-tuu.', 'Järvi välkkyy valossa illan,', 'tuku-tuku-tuu.'], ['Äiti torkkuu, veli syö,', 'tuku-tuku-tuu.', 'Kohta alkaa kesäyö,', 'tuku-tuku-tuu.']], r: [['sillan', 'illan'], ['syö', 'kesäyö']], aani: ['juna', 'tuuli', 'koira'] },
    { t: 'Sade soittaa', p: 'sade', k: 'tipi-tipi-tap', s: [['Sade soittaa räystään alla,', 'tipi-tipi-tap.', 'Minä kuuntelen sohvalla,', 'tipi-tipi-tap.'], ['Pilvi lähtee, tuuli vie,', 'tipi-tipi-tap.', 'Kiiltää pihan musta tie,', 'tipi-tipi-tap.']], r: [['alla', 'sohvalla'], ['vie', 'tie']], aani: ['sade', 'kello', 'juna'] },
    { t: 'Vaarin kello', p: 'kello', k: 'tik-tak, tik-tak', s: [['Vaarin kello seinällä käy,', 'tik-tak, tik-tak.', 'Yöllä sitä ei edes näy,', 'tik-tak, tik-tak.'], ['Kissa nukkuu, hiiri hiipii,', 'tik-tak, tik-tak.', 'Aamulla taas lintu piipii,', 'tik-tak, tik-tak.']], r: [['käy', 'näy'], ['hiipii', 'piipii']], aani: ['kello', 'sade', 'lintu'] },
    { t: 'Nuotiolla', p: 'nuotio', k: 'rits, rats, raks', s: [['Kuivat oksat tuli syö,', 'rits, rats, raks!', 'Ympärillä tumma yö,', 'rits, rats, raks!'], ['Makkara paistuu, tuoksu on hyvä,', 'rits, rats, raks!', 'Metsä on takana hiljainen, syvä,', 'rits, rats, raks!']], r: [['syö', 'yö'], ['hyvä', 'syvä']], aani: ['tuli', 'vesi', 'kello'] },
    { t: 'Keinussa', p: 'pilvi', k: 'viuh ja vauh', s: [['Keinu vie ja keinu tuo,', 'viuh ja vauh!', 'Nousen melkein pilven luo,', 'viuh ja vauh!'], ['Ylhäältä näen kotini katon,', 'viuh ja vauh!', 'hiekalla pienen, sinisen maton,', 'viuh ja vauh!']], r: [['tuo', 'luo'], ['katon', 'maton']], aani: ['keinu', 'sade', 'juna'] },
  ],

  // G2-675: a short winter poem to learn by heart
  TALVI: [
    { t: 'Uusi lumi', p: 'lumihiutale', l: ['Yöllä satoi valkoisen maan,', 'kukaan ei herännyt kuuntelemaan.', 'Aamulla katson ikkunasta:', 'piha on tehty sokerista.', 'Kissa jo kulki sen poikki näin:', 'tassukukkia peräkkäin.'], r: ['maan', 'kuuntelemaan', 'ikkunasta', 'sokerista', 'näin', 'peräkkäin'], miten: ['hiljaa ja ihmetellen', 'vihaisesti ja kovaa huutaen', 'nopeasti ja kovaa'] },
    { t: 'Pakkanen maalaa', p: 'jääpuikko', l: ['Pakkanen ikkunaan maalasi yöllä', 'jäisiä kukkia hiljaisella työllä.', 'Kun puhallan, kukat sulavat pois,', 'huomenna uudet jo kasvaa vois.'], r: ['yöllä', 'työllä', 'pois', 'vois'], miten: ['hiljaa ja salaperäisesti', 'nauraen ja huutaen', 'vihaisesti ja nopeasti'] },
    { t: 'Ladulla', p: 'hiihto', l: ['Suksi luistaa, lumi soi,', 'mäen päältä nähdä voi', 'metsän, järven, kodin valon.', 'Lasken alas viereen talon.'], r: ['soi', 'voi', 'valon', 'talon'], miten: ['reippaasti ja iloisesti', 'surullisesti ja hitaasti', 'kuiskaten ja pelokkaasti'] },
    { t: 'Lumiukko', p: 'lumiukko', l: ['Pallo on alla ja pallo on päällä,', 'syntyi se näin tällä suojasäällä.', 'Huivi on kaulassa, hattu on päässä,', 'ukko se hymyilee, vaikka on jäässä.'], r: ['päällä', 'suojasäällä', 'päässä', 'jäässä'], miten: ['iloisesti ja selvästi', 'surullisesti ja hiljaa', 'vihaisesti ja kovaa'] },
    { t: 'Revontulet', p: 'tähti', l: ['Taivaalla tanssii vihreä tuli,', 'hetkeksi pakkanen meiltä suli.', 'Vaarin kanssa katsomme vaan,', 'kunnes on pimeää uudestaan.'], r: ['tuli', 'suli', 'vaan', 'uudestaan'], miten: ['hiljaa ja ihmetellen', 'nopeasti ja kovaa huutaen', 'nauraen ja huutaen'] },
  ],

  // G2-008: [text, the sound that returns, how many times the letter stands in it, picture]; u = new
  KIEMURA: [
    ['Vesihiisi sihisi hississä.', 's', 8, 'vesi'], ['Mustan kissan paksut posket.', 's', 5, ''], ['Raparperilirua reilu litra.', 'r', 6, 'kannu'], ['Appilan pappilan apupapin papupata.', 'p', 11, 'kattila'], ['Keskikokoinen käki istuu keskioksalla.', 'k', 9, 'käki', 'u'], ['Hassu hiiri hiihtää hiljaa hangella.', 'h', 6, 'hiiri', 'u'], ['Pikkupupu pinkoo pitkin polkua.', 'p', 6, 'jänis', 'u'], ['Lauri löysi ruplan rahan jyrkän penkereen reunalta.', 'r', 6, 'lapio'], ['Laiska lumiukko laulaa laiturilla.', 'l', 7, 'lumiukko', 'u'], ['Itsekseskös itkeskelet, yksikseskös yskiskelet?', 's', 11, 'nenäliina'],
  ],
  // [beginning, a word with the same first sound, two others]
  ALKU: [['Kaisan kissa kutoo', 'kintaita', 'sukkaa', 'huivia'], ['Hannan hevonen hirnuu', 'heinäkuussa', 'joka päivä', 'tallissa'], ['Pekan pöllö paistaa', 'pannukakkua', 'lettuja', 'munia'], ['Miinan mursu maistaa', 'mansikkaa', 'omenaa', 'kalaa'], ['Timon tikka takoo', 'timanttia', 'kiveä', 'puuta'], ['Saran siili soittaa', 'saksofonia', 'pianoa', 'viulua'], ['Ronjan robotti rakentaa', 'raketin', 'talon', 'sillan'], ['Lassin lammas lentää', 'lauantaina', 'yöllä', 'pilveen']],
};
require('./fi-lit-2-lisat.js')('sadut', module.exports);   // more rows, so that the five copies differ
