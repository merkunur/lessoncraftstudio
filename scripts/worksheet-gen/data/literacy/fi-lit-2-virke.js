/**
 * fi-lit-2-virke.js: sentences of «Selkeä virke» (Batch fi-lit-2, 2. luokka, 2026-12-24): end marks (G2-725), names (G2-726), joining
 * words (G1-594), longer sentences (G2-892). Rules: Kielitoimiston ohjepankki (Kysymysmerkki, Huutomerkki, Alkukirjain, Pilkku).
 */
'use strict';
module.exports = {
  // G2-725: only one mark fits
  PISTE: ['Kissa nukkuu sohvalla', 'Minulla on punainen pyörä', 'Syömme illalla keittoa', 'Lumi suli yöllä', 'Omar soittaa viulua', 'Kirjasto aukeaa kello kymmenen', 'Järven rannalla on laituri', 'Mummo asuu Kuopiossa', 'Huomenna on tiistai'],
  KYSYMYS: [['Tuletko mukaan', 'Tuletko'], ['Kuka soitti ovikelloa', 'Kuka'], ['Missä sinä asut', 'Missä'], ['Onko sinulla lemmikki', 'Onko'], ['Mitä kello on', 'Mitä'], ['Milloin juna lähtee', 'Milloin'], ['Haluatko lisää puuroa', 'Haluatko'], ['Miksi taivas on punainen', 'Miksi'], ['Osaatko sinä uida', 'Osaatko'], ['Voinko auttaa sinua', 'Voinko'], ['Näettekö tuon oravan', 'Näettekö'], ['Kenen lapaset nämä ovat', 'Kenen']],
  HUUTO: ['Varo, auto tulee', 'Hyvä, Suomi', 'Hurraa, me voitimme', 'Voi ei, maito kaatui', 'Au, astuin palikan päälle', 'Hei, odota minua', 'Jee, tänään on retkipäivä', 'Seis, valo on punainen', 'Apua, putoan'],
  // [statement, question made of it]
  KYSY: [['Omar osaa uida.', 'Osaako Omar uida?'], ['Bussi tulee pian.', 'Tuleeko bussi pian?'], ['Koira haluaa ulos.', 'Haluaako koira ulos?'], ['Sinä pidät puurosta.', 'Pidätkö sinä puurosta?'], ['Mummo on kotona.', 'Onko mummo kotona?'], ['Aino löytää avaimen.', 'Löytääkö Aino avaimen?'], ['Ulkona sataa lunta.', 'Sataako ulkona lunta?'], ['Me voimme aloittaa.', 'Voimmeko me aloittaa?']],
  // a text without its end marks: [sentence, mark]
  TEKSTI: [
    { t: 'Ääni katolla', p: 'orava', l: [['Elsa herää keskellä yötä', '.'], ['Katolla rapisee', '.'], ['”Mikä siellä on', '?', '”'], ['”Älä avaa ikkunaa', '!', '”'], ['Isä sytyttää valon', '.'], ['Katolla istuu orava', '.'], ['Miten se pääsi sinne', '?']] },
    { t: 'Kadonnut lapanen', p: 'lapaset', l: [['Välitunti alkaa', '.'], ['Eino etsii lapasta', '.'], ['”Kuka on nähnyt lapaseni', '?', '”'], ['Kukaan ei vastaa', '.'], ['”Katso, tuolla se on', '!', '”'], ['Lumiukolla on Einon lapanen', '.'], ['Kuka sen siihen laittoi', '?']] },
    { t: 'Kakku uunissa', p: 'kakku', l: [['Mila leipoo kakkua', '.'], ['”Voi ei, uuni on kylmä', '!', '”'], ['Oliko nappi väärässä asennossa', '?'], ['Mila kääntää nappia', '.'], ['Tunnin päästä kakku tuoksuu', '.'], ['”Saanko maistaa', '?', '”'], ['”Varo, se on kuuma', '!', '”']] },
    { t: 'Ensimmäinen ahven', p: 'järvi', l: [['Leo istuu laiturilla vaarin kanssa', '.'], ['Koho painuu veden alle', '.'], ['”Nyt se nykii', '!', '”'], ['Mitä Leo tekee', '?'], ['Hän nostaa ongen hitaasti', '.'], ['”Onko se iso', '?', '”'], ['Ahven on peukalon mittainen', '.']] },
    { t: 'Väärä bussi', p: 'bussi', l: [['Sara ja äiti nousevat bussiin', '.'], ['Sara katsoo ikkunasta', '.'], ['”Missä kirjasto on', '?', '”'], ['Äiti lukee kylttiä', '.'], ['”Apua, tämä menee uimahalliin', '!', '”'], ['Onko heillä uimapukuja', '?'], ['He jäävät pois ja nauravat', '.']] },
  ],

  // G2-726: [sentence, right word, wrong word]; names big, other words small (also the day, the month, the language, the feast)
  NIMI: [['Minun kaverini on _.', 'Omar', 'omar'], ['Koiran nimi on _.', 'Musti', 'musti'], ['Serkkuni asuu kaupungissa, jonka nimi on _.', 'Tampere', 'tampere'], ['Meidän maamme on _.', 'Suomi', 'suomi'], ['Kissa _ nukkuu sylissäni.', 'Viiru', 'viiru'], ['Opettajamme nimi on _.', 'Kaisa', 'kaisa'], ['Laiva lähtee kaupungista, jonka nimi on _.', 'Turku', 'turku'], ['Pohjoisessa on kaupunki nimeltä _.', 'Rovaniemi', 'rovaniemi'], ['Pikkuveljeni nimi on _.', 'Noel', 'noel'], ['Hevosen nimi on _.', 'Tuisku', 'tuisku']],
  YLEIS: [['Pihalla juoksee ruskea _.', 'koira', 'Koira'], ['Tänään on _.', 'maanantai', 'Maanantai'], ['Lempijuhlani on _.', 'joulu', 'Joulu'], ['Asun pienessä _.', 'kylässä', 'Kylässä'], ['Kesän ensimmäinen kuukausi on _.', 'kesäkuu', 'Kesäkuu'], ['Luokassamme on uusi _.', 'oppilas', 'Oppilas'], ['Koulussa puhutaan kieltä, joka on _.', 'suomi', 'Suomi'], ['Lauantaina käymme _.', 'saunassa', 'Saunassa']],
  // words in capitals to write the right way
  RYHMA: { henkilö: ['Omar', 'Elsa', 'Noel', 'Aino', 'Mila', 'Leo', 'Sara', 'Eino'], 'eläin': ['Musti', 'Miuku', 'Murre', 'Rekku', 'Pörrö', 'Nöpö'], paikka: ['Tampere', 'Turku', 'Oulu', 'Rauma', 'Kuopio', 'Vantaa', 'Vaasa'], muu: ['koira', 'kissa', 'talo', 'koulu', 'hevonen', 'kylä', 'kaveri', 'järvi'] },
  // a text to mend: | marks the words that need a capital; n = how many
  KORJAA: [
    { l: ['matkustamme junalla tampereelle.', 'mukana ovat mila ja koira rekku.', 'junassa rekku nukkuu penkin alla.', 'maanantaina palaamme kotiin.'], o: ['Matkustamme', 'Tampereelle', 'Mukana', 'Mila', 'Rekku', 'Junassa', 'Rekku', 'Maanantaina'], pieni: 'koira' },
    { l: ['serkkuni leo asuu oulussa.', 'hänellä on kissa viiru.', 'viiru pelkää imuria.', 'jouluna leo tulee meille.'], o: ['Serkkuni', 'Leo', 'Oulussa', 'Hänellä', 'Viiru', 'Viiru', 'Jouluna', 'Leo'], pieni: 'kissa' },
    { l: ['naapurissa asuu aino.', 'hänen hevosensa on tuisku.', 'tuisku asuu tallissa lähellä vaasaa.', 'lauantaina aino vie minut sinne.'], o: ['Naapurissa', 'Aino', 'Hänen', 'Tuisku', 'Tuisku', 'Vaasaa', 'Lauantaina', 'Aino'], pieni: 'tallissa' },
    { l: ['luokassamme on uusi oppilas sara.', 'hän muutti tänne turusta.', 'sara osaa suomea ja arabiaa.', 'välitunnilla eino opettaa hänelle leikin.'], o: ['Luokassamme', 'Sara', 'Hän', 'Turusta', 'Sara', 'Välitunnilla', 'Eino'], pieni: 'suomea ja arabiaa' },
    { l: ['kesällä kävimme kuopiossa.', 'näimme torin ja söimme kalakukkoa.', 'elsa osti kortin noelille.', 'nyt kortti on noelin seinällä.'], o: ['Kesällä', 'Kuopiossa', 'Näimme', 'Elsa', 'Noelille', 'Nyt', 'Noelin'], pieni: 'kalakukkoa' },
  ],

  // G1-594: the comma stands printed; before ja there is none when both parts have the same doer (JA), and one when each part has its own (JAP)
  JA: ['Otan kirjan _ menen sohvalle.', 'Siili syö etanoita _ matoja.', 'Keitän veden _ teen kaakaota.', 'Sara avaa ikkunan _ huutaa pihalle.', 'Isä pesee _ kuivaa astiat.'],
  JAP: ['Koiran nimi on Musti, _ kissan nimi on Misu.', 'Ovi on vihreä, _ katto on punainen.', 'Isosiskoni on Venla, _ pikkuveljeni on Noel.', 'Maanantaina on liikuntaa, _ tiistaina on musiikkia.', 'Punainen reppu on Ainon, _ sininen reppu on Leon.', 'Kädessä on viisi sormea, _ jalassa on viisi varvasta.'],
  MUTTA: ['Halusin uida, _ vesi oli liian kylmää.', 'Olen väsynyt, _ en halua vielä nukkua.', 'Olen pieni, _ jaksan kantaa ison repun.', 'Etsin avainta kauan, _ se oli koko ajan taskussani.', 'Kello soi, _ kukaan ei herännyt.'],
  KOSKA: ['Laitan pipon päähän, _ ulkona on pakkasta.', 'Kävelen hiljaa, _ en halua herättää vauvaa.', 'Jäin kotiin, _ minulla oli kuumetta.', 'Aino itkee, _ hänen polveensa sattuu.', 'Bussi seisoo, _ valo on punainen.'],
  JOTEN: ['Satoi koko päivän, _ jäimme sisälle.', 'Pyörän rengas puhkesi, _ kävelin kotiin.', 'Maito loppui, _ menimme kauppaan.', 'Tänään on Leon syntymäpäivä, _ leivomme kakun.', 'Lunta oli paljon, _ teimme lumiukon.'],
  // [first, second, joined]
  YHDISTA: [['Ulkona on pimeää. Otan taskulampun.', 'joten', 'Ulkona on pimeää, joten otan taskulampun.'], ['En löydä kenkääni. Koira vei sen.', 'koska', 'En löydä kenkääni, koska koira vei sen.'], ['Halusin jäätelöä. Kioski oli kiinni.', 'mutta', 'Halusin jäätelöä, mutta kioski oli kiinni.'], ['Minulla on jano. Haen vettä.', 'joten', 'Minulla on jano, joten haen vettä.'], ['Lapset nauravat. Klovni kertoi vitsin.', 'koska', 'Lapset nauravat, koska klovni kertoi vitsin.'], ['Kiipesin puuhun. En uskaltanut alas.', 'mutta', 'Kiipesin puuhun, mutta en uskaltanut alas.'], ['Lattia on märkä. Kävelen varovasti.', 'joten', 'Lattia on märkä, joten kävelen varovasti.'], ['Kissa naukuu. Sillä on nälkä.', 'koska', 'Kissa naukuu, koska sillä on nälkä.'], ['Harjoittelin paljon. Uiminen on yhä vaikeaa.', 'mutta', 'Harjoittelin paljon, mutta uiminen on yhä vaikeaa.']],
  // [makes sense, does not]
  JARKI: [['Otin sateenvarjon, koska satoi.', 'Satoi, koska otin sateenvarjon.'], ['Nukahdin, koska olin väsynyt.', 'Olin väsynyt, koska nukahdin.'], ['Lasi putosi, joten se hajosi.', 'Lasi hajosi, joten se putosi.'], ['Juoksin, koska olin myöhässä.', 'Olin myöhässä, koska juoksin.'], ['Tuuli kovasti, joten hattu lensi.', 'Hattu lensi, joten tuuli kovasti.'], ['Kengät kastuivat, koska astuin lätäkköön.', 'Astuin lätäkköön, koska kengät kastuivat.'], ['Aurinko paistoi, joten lumi suli.', 'Lumi suli, joten aurinko paistoi.']],
  JATKA: ['En voi tulla ulos, koska', 'Haluaisin lemmikin, mutta', 'Ulkona sataa, joten', 'Pidän koulusta, koska', 'Olin peloissani, mutta', 'Minulla on nälkä, joten'],

  // G2-892: ready forms; [phrase, question]
  OSA: { missä: ['pihalla', 'metsässä', 'koulussa', 'rannalla', 'puistossa', 'sillan alla', 'portailla'], milloin: ['eilen', 'aamulla', 'talvella', 'illalla', 'välitunnilla', 'sunnuntaina', 'kesällä'], miten: ['nopeasti', 'hiljaa', 'varovasti', 'iloisesti', 'hitaasti', 'kovaa', 'kauniisti'] },
  // core, one natural long sentence, the same begun with another word; fits = the phrases of the card
  RUNKO: [
    ['Elsa hiihtää.', ['aamulla', 'metsässä', 'nopeasti'], 'Elsa hiihtää aamulla nopeasti metsässä.', 'Aamulla Elsa hiihtää nopeasti metsässä.'],
    ['Koira haukkuu.', ['yöllä', 'pihalla', 'kovaa'], 'Koira haukkuu yöllä kovaa pihalla.', 'Yöllä koira haukkuu kovaa pihalla.'],
    ['Omar laulaa.', ['sunnuntaina', 'saunassa', 'iloisesti'], 'Omar laulaa sunnuntaina iloisesti saunassa.', 'Sunnuntaina Omar laulaa iloisesti saunassa.'],
    ['Kissa hiipii.', ['illalla', 'portailla', 'hiljaa'], 'Kissa hiipii illalla hiljaa portailla.', 'Illalla kissa hiipii hiljaa portailla.'],
    ['Mummo pyöräilee.', ['kesällä', 'rannalla', 'hitaasti'], 'Mummo pyöräilee kesällä hitaasti rannalla.', 'Kesällä mummo pyöräilee hitaasti rannalla.'],
    ['Lapset piirtävät.', ['välitunnilla', 'luokassa', 'tarkasti'], 'Lapset piirtävät välitunnilla tarkasti luokassa.', 'Välitunnilla lapset piirtävät tarkasti luokassa.'],
    ['Orava kiipeää.', ['syksyllä', 'puussa', 'ketterästi'], 'Orava kiipeää syksyllä ketterästi puussa.', 'Syksyllä orava kiipeää ketterästi puussa.'],
  ],
  // which question has no answer yet: [sentence, missing]
  PUUTTUU: [['Eilen Omar soitti huilua hiljaa.', 'missä'], ['Leo juoksee puistossa nopeasti.', 'milloin'], ['Aamulla Sara pyöräili rannalla.', 'miten'], ['Illalla siili käveli hitaasti.', 'missä'], ['Aino piirtää luokassa huolellisesti.', 'milloin'], ['Talvella Eino luistelee järvellä.', 'miten'], ['Sunnuntaina pappa nauroi kovaa.', 'missä'], ['Mila lukee sohvalla hiljaa.', 'milloin']],
  // [most exact, less, least]
  TARKIN: [['Eilen lehmä käveli laitumella hitaasti.', 'Lehmä käveli laitumella.', 'Eilen lehmä käveli.'], ['Yöllä tuuli ulvoi kovaa nurkissa.', 'Yöllä tuuli ulvoi.', 'Tuuli ulvoi kovaa.'], ['Aamulla varis istui hiljaa katolla.', 'Varis istui katolla.', 'Aamulla varis istui.'], ['Kesällä Aino ui rohkeasti järvessä.', 'Aino ui järvessä.', 'Kesällä Aino ui.'], ['Illalla isä soitti kitaraa kauniisti terassilla.', 'Isä soitti kitaraa kauniisti.', 'Illalla isä soitti kitaraa.']],
};
require('./fi-lit-2-lisat.js')('virke', module.exports);   // more rows, so that the five copies differ
