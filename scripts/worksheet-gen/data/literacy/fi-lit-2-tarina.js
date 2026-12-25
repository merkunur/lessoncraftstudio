/**
 * fi-lit-2-tarina.js: texts of «Kirjoitan tarinan» (Batch fi-lit-2, 2. luokka, 2026-12-24): the three parts of a story (G2-733), describing
 * a person (G2-734), the story map (G2-735), writing a story (G2-736), improving a text (G2-737). All new, written for these pages.
 */
'use strict';
module.exports = {
  // G2-733: a = alku, k = tapahtuma, l = loppu; q = [question, right, wrong, wrong]; virke = [sentence that would fit, part]
  TARINA: [
    { t: 'Kadonnut lapanen', p: 'kinnas', a: ['Oli kylmä tammikuun aamu.', 'Noel käveli kouluun lumisateessa.'], k: ['Pihalla hän huomasi, että toinen lapanen puuttui.', 'Noel ja Sara etsivät sitä koko välitunnin.', 'Yhtäkkiä varis lensi katolta lapanen nokassaan.'], l: ['Varis pudotti lapasen Noelin eteen.', 'Noel nauroi ja pani lapasen käteen.'], q: [['Missä tarina tapahtuu?', 'koulun pihalla', 'kotona', 'kirjastossa'], ['Mikä oli ongelma?', 'Lapanen katosi.', 'Lunta oli vähän.', 'Varis satutti siipensä.']] },
    { t: 'Kakku tuulessa', p: 'kakku', a: ['Oli mummon syntymäpäivä.', 'Aino ja isä kantoivat kakkua mökin laiturille.'], k: ['Silloin nousi kova tuuli.', 'Tuuli vei liinan, ja kakku alkoi liukua.', 'Aino juoksi ja tarttui lautaseen molemmin käsin.'], l: ['Kakku oli vähän vinossa, mutta ehjä.', 'Mummo sanoi, että vino kakku on paras.'], q: [['Kenen juhla on?', 'mummon', 'Ainon', 'isän'], ['Mikä oli ongelma?', 'Tuuli vei liinan.', 'Kakku paloi.', 'Laituri hajosi.']] },
    { t: 'Yö teltassa', p: 'teltta', a: ['Kesäkuussa Omar ja äiti lähtivät retkelle.', 'He pystyttivät teltan järven rannalle.'], k: ['Yöllä Omar heräsi outoon ääneen.', 'Joku tuhisi aivan teltan vieressä.', 'Äiti avasi oven varovasti ja näytti valoa.'], l: ['Siellä oli siili, joka söi leivänmuruja.', 'Omar nukahti hymy huulillaan.'], q: [['Missä teltta oli?', 'järven rannalla', 'omalla pihalla', 'vuorella'], ['Kuka tuhisi?', 'siili', 'äiti', 'karhu']] },
    { t: 'Hissi pysähtyi', p: 'kaupunki', a: ['Leo asuu talon ylimmässä kerroksessa.', 'Maanantaina hän ajoi hissillä isän kanssa.'], k: ['Kolmannen kerroksen kohdalla hissi pysähtyi.', 'Isä painoi hälytysnappia.', 'He odottivat ja lauloivat kaikki laulut, jotka osasivat.'], l: ['Asentaja sai hissin taas liikkeelle.', 'Hän sanoi kuulleensa laulun alas asti.'], q: [['Mihin hissi pysähtyi?', 'kolmanteen kerrokseen', 'ylimpään kerrokseen', 'kellariin'], ['Mitä Leo ja isä tekivät?', 'He lauloivat.', 'He nukkuivat.', 'He kiipesivät ulos.']] },
    { t: 'Väärä reppu', p: 'reppu', a: ['Mila tuli koulusta ja avasi repun.', 'Hän halusi näyttää äidille piirustuksen.'], k: ['Repussa oli vieras kirja ja pallo.', 'Se ei ollut Milan reppu!', 'Mila soitti ovikelloa naapurissa, jossa Eino asuu.'], l: ['Einolla oli Milan reppu.', 'He vaihtoivat reput ja menivät pelaamaan pallolla.'], q: [['Mitä repussa oli?', 'pallo', 'piirustus', 'avain'], ['Kenellä Milan reppu oli?', 'Einolla', 'äidillä', 'opettajalla']] },
  ],

  // G2-734: looks (nakyy) and nature (luonne) of a person; teko = [what he or she does, the trait it shows]
  HENKILO: [
    { n: 'Hilma', p: 'taskulamppu', l: ['Hilma on yövartija museossa.', 'Hänellä on harmaa palmikko ja suuri taskulamppu.', 'Kun lattia narahtaa, hän kävelee suoraan ääntä kohti.', 'Museon kissalle hän säästää aina palan leipää.', 'Hän puhuu vähän, mutta nauraa usein.'], nakyy: ['harmaa palmikko', 'suuri taskulamppu'], luonne: ['rohkea', 'ystävällinen'], q: [['Mikä Hilma on ammatiltaan?', 'yövartija', 'opettaja', 'leipuri'], ['Mikä kertoo, että hän on rohkea?', 'Hän kävelee ääntä kohti.', 'Hänellä on harmaa palmikko.', 'Hän puhuu vähän.']] },
    { n: 'Onni', p: 'juna', l: ['Onni on kymmenvuotias ja rakentaa pienoisjunia.', 'Hänellä on kihara tukka ja siniset lasit.', 'Kun rata menee rikki, hän aloittaa alusta.', 'Pikkusisko saa ajaa junaa, vaikka se kaatuu.', 'Onni sanoo aina: ”Ei haittaa.”'], nakyy: ['kihara tukka', 'siniset lasit'], luonne: ['kärsivällinen', 'ystävällinen'], q: [['Mitä Onni rakentaa?', 'junia', 'lentokoneita', 'taloja'], ['Mikä kertoo, että hän on kärsivällinen?', 'Hän aloittaa alusta.', 'Hänellä on siniset lasit.', 'Hän on kymmenen.']] },
    { n: 'Amal', p: 'polkupyörä', l: ['Amal kuljettaa pyörällä postia saaressa.', 'Hänellä on keltainen takki ja punainen huivi.', 'Hän tervehtii kaikkia, myös lehmiä.', 'Ylämäessä hän viheltää ja polkee lujempaa.', 'Eksyneet matkailijat hän vie itse perille.'], nakyy: ['keltainen takki', 'punainen huivi'], luonne: ['iloinen', 'avulias'], q: [['Missä Amal työskentelee?', 'saaressa', 'kaupungissa', 'junassa'], ['Mikä kertoo, että hän on avulias?', 'Hän vie eksyneet perille.', 'Hän viheltää ylämäessä.', 'Hänellä on punainen huivi.']] },
    { n: 'Vaari Veikko', p: 'puutarha', l: ['Vaari Veikko hoitaa kasvimaata talon takana.', 'Hänellä on valkoinen parta ja paikatut housut.', 'Hän odottaa mansikoita koko kevään.', 'Etanat hän kantaa yksitellen metsän reunaan.', 'Marjat hän jakaa naapureille.'], nakyy: ['valkoinen parta', 'paikatut housut'], luonne: ['rauhallinen', 'antelias'], q: [['Mitä Veikko hoitaa?', 'kasvimaata', 'kissoja', 'kauppaa'], ['Mikä kertoo, että hän on antelias?', 'Hän jakaa marjat.', 'Hänellä on parta.', 'Hän odottaa mansikoita.']] },
    { n: 'Pihla', p: 'puu', l: ['Pihla on yhdeksän ja kiipeilee puissa.', 'Hänellä on lyhyt musta tukka ja laastari polvessa.', 'Hän keksii joka päivä uuden leikin.', 'Kun Noel pelkää, Pihla kiipeää vierelle.', 'Paikallaan hän istuu vain syödessään.'], nakyy: ['musta tukka', 'laastari polvessa'], luonne: ['vilkas', 'kannustava'], q: [['Mitä Pihla keksii?', 'leikkejä', 'lauluja', 'sanoja'], ['Mikä kertoo, että hän on vilkas?', 'Hän istuu vain syödessään.', 'Hän on yhdeksän vuotta.', 'Hänellä on laastari polvessa.']] },
  ],
  // [what a figure does, the trait, two others]
  TEKO: [['Hän auttaa uutta oppilasta löytämään luokan.', 'avulias', 'nopea', 'hiljainen'], ['Hän odottaa vuoroaan, vaikka jono on pitkä.', 'kärsivällinen', 'vilkas', 'hauska'], ['Hän juoksee, hyppii ja puhuu yhtä aikaa.', 'vilkas', 'rauhallinen', 'ujo'], ['Hän kertoo totuuden, vaikka se jännittää.', 'rohkea', 'väsynyt', 'nopea'], ['Hän keksii vitsin, ja kaikki nauravat.', 'hauska', 'ujo', 'tarkka'], ['Hän tarkistaa laskun kolme kertaa.', 'tarkka', 'vilkas', 'rohkea'], ['Hän antaa puolet eväistään kaverille.', 'antelias', 'nopea', 'hiljainen'], ['Hän katsoo ensin kauan ja puhuu vasta sitten.', 'ujo', 'hauska', 'vilkas']],
  LUONNE: ['ystävällinen', 'rohkea', 'kärsivällinen', 'vilkas', 'hauska', 'tarkka', 'ujo', 'avulias'],
  // comparisons for the outside: "tukka kuin…"
  KUIN: [['Tukka oli kuin', 'linnunpesä', 'keitto'], ['Ääni oli kuin', 'pieni kello', 'takki'], ['Askeleet olivat kuin', 'kissan', 'lampun'], ['Silmät loistivat kuin', 'tähdet', 'sukat'], ['Takki oli punainen kuin', 'puolukka', 'lumi'], ['Hän nauroi kuin', 'vesiputous', 'kivi']],

  // G2-735: a finished map and cards to plan with
  KARTTA: [
    { t: 'Laivamatka', p: 'laiva', kuka: 'Elsa ja pehmokoira', missa: 'laivalla meren keskellä', milloin: 'kesäiltana', pulma: 'Pehmokoira katoaa.', ratkaisu: 'Kapteeni löytää sen keittiöstä.' },
    { t: 'Pulkkamäki', p: 'kelkka', kuka: 'Eino ja isosisko', missa: 'mäellä koulun takana', milloin: 'pakkaspäivänä', pulma: 'Pulkan naru katkeaa.', ratkaisu: 'He solmivat huivin naruksi.' },
    { t: 'Telttaretki', p: 'teltta', kuka: 'Amina ja serkku', missa: 'metsässä lammen rannalla', milloin: 'elokuun yönä', pulma: 'Taskulamppu sammuu.', ratkaisu: 'Kuu nousee ja valaisee polun.' },
    { t: 'Tori', p: 'mansikka', kuka: 'Leo ja vaari', missa: 'torilla', milloin: 'lauantaiaamuna', pulma: 'Lokki varastaa sämpylän.', ratkaisu: 'Myyjä antaa heille mansikoita.' },
    { t: 'Museo', p: 'dinosaurus', kuka: 'Sara ja luokka', missa: 'museossa', milloin: 'sateisena torstaina', pulma: 'Ryhmä lähtee väärään saliin.', ratkaisu: 'He seuraavat lattian nuolia.' },
  ],
  // [entry, which box of the map]
  RUUTU: [['kaksi veljestä', 'kuka'], ['vanhassa talossa', 'missä'], ['Avain on hukassa.', 'pulma'], ['He löytävät toisen oven.', 'ratkaisu'], ['tyttö ja robotti', 'kuka'], ['uimahallissa', 'missä'], ['Vesi on jäässä.', 'pulma'], ['Naapuri lainaa luistimet.', 'ratkaisu'], ['viisi ystävää', 'kuka'], ['linja-autossa', 'missä'], ['Kukaan ei tiedä pysäkkiä.', 'pulma'], ['Kuljettaja auttaa heitä.', 'ratkaisu']],

  // G2-736: openings, and the word that begins each part
  ALOITA: [
    { t: 'Salainen ovi', p: 'ovi', a: 'Eräänä päivänä löysin koulun kellarista oven.', k: 'Yhtäkkiä ovi avautui itsestään.', l: 'Lopulta kerroin siitä opettajalle.' },
    { t: 'Lumiukon uni', p: 'lumiukko', a: 'Eräänä iltana lumiukko avasi silmänsä.', k: 'Yhtäkkiä alkoi sataa vettä.', l: 'Lopulta pakkanen tuli takaisin.' },
    { t: 'Lentävä matto', p: 'matto', a: 'Eräänä aamuna mummon matto värähti.', k: 'Yhtäkkiä se nousi ikkunasta ulos.', l: 'Lopulta matto laskeutui omalle pihalle.' },
    { t: 'Hiljainen päivä', p: 'koira', a: 'Eräänä maanantaina kukaan ei saanut ääntä.', k: 'Yhtäkkiä koira sanoi hyvää huomenta.', l: 'Lopulta kaikki alkoivat nauraa ääneen.' },
    { t: 'Pullopostia', p: 'simpukka', a: 'Eräänä kesänä löysin rannalta pullon.', k: 'Yhtäkkiä huomasin, että sisällä oli kartta.', l: 'Lopulta kaivoimme hiekasta vanhan arkun.' },
  ],
  // [sentence start, which part it belongs to]
  SANA: [['Eräänä päivänä', 'alku'], ['Yhtäkkiä', 'tapahtuma'], ['Lopulta', 'loppu'], ['Olipa kerran', 'alku'], ['Juuri silloin', 'tapahtuma'], ['Viimein', 'loppu'], ['Viime kesänä', 'alku'], ['Samassa', 'tapahtuma'], ['Lopuksi', 'loppu']],

  // G2-737: [as written, as it should be, what was wrong]; the kinds stand on the list the child checks with
  LAJI: ['iso alkukirjain', 'lopetusmerkki', 'yksi vai kaksi kirjainta', 'sanaväli'],
  KORJAA: [
    [['meillä on uusi kissa.', 'Meillä on uusi kissa.', 0], ['Sen nimi on Usva', 'Sen nimi on Usva.', 1], ['Usva nukuu tuolilla.', 'Usva nukkuu tuolilla.', 2], ['Yöllä sejuoksee.', 'Yöllä se juoksee.', 3]],
    [['Kävimme eilen tampereella.', 'Kävimme eilen Tampereella.', 0], ['Juna oli täynnä', 'Juna oli täynnä.', 1], ['Söimme eväitä ikunan vieressä.', 'Söimme eväitä ikkunan vieressä.', 2], ['Illalla olinväsynyt.', 'Illalla olin väsynyt.', 3]],
    [['leivoimme sämpylöitä.', 'Leivoimme sämpylöitä.', 0], ['Saako niitä maistaa', 'Saako niitä maistaa?', 1], ['Keittiössä oli kuma.', 'Keittiössä oli kuuma.', 2], ['Isäpesi kulhon.', 'Isä pesi kulhon.', 3]],
    [['Ystäväni omar tuli kylään.', 'Ystäväni Omar tuli kylään.', 0], ['Mitä me leikimme', 'Mitä me leikimme?', 1], ['Rakensimme maajan pihalle.', 'Rakensimme majan pihalle.', 2], ['Siitätuli hieno.', 'Siitä tuli hieno.', 3]],
    [['löysin rannalta kiven.', 'Löysin rannalta kiven.', 0], ['Se oli aivan sileä', 'Se oli aivan sileä.', 1], ['Panin sen taskun.', 'Panin sen taskuun.', 2], ['Kotonakivi kuivui.', 'Kotona kivi kuivui.', 3]],
  ],
  // [as written, better: tells more]
  LISAA: [['Koira juoksi.', 'Märkä koira juoksi laiturille.', 'Koira juoksi ja koira juoksi.'], ['Menimme sinne.', 'Menimme pyörillä uimarannalle.', 'Menimme sinne ja sinne.'], ['Se oli kiva.', 'Pelistä tuli jännittävä.', 'Se oli kiva ja kiva.'], ['Mummo teki ruokaa.', 'Mummo paistoi muikkuja pannulla.', 'Mummo teki jotakin.'], ['Kuului ääni.', 'Vintiltä kuului hidas narina.', 'Ääni kuului ääneen.'], ['Satoi.', 'Sade hakkasi peltikattoa.', 'Satoi ja taas satoi.']],
  // what a listener says about a text: [sentence, does it help the writer?]
  KAVERI: [['Mitä koiralle tapahtui lopussa?', 1], ['Ihan hyvä.', 0], ['Pidin kohdasta, jossa ovi narahti.', 1], ['Sinulla on huono käsiala.', 0], ['En ymmärtänyt, kuka puhuu.', 1], ['Minun tarinani on parempi.', 0], ['Haluaisin tietää, miltä talo näytti.', 1], ['Joo joo.', 0]],
};
require('./fi-lit-2-lisat.js')('tarina', module.exports);   // more rows, so that the five copies differ
