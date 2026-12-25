/**
 * fi-lit-2-kasiala.js: words and sentences of «Käsiala, näppäimet ja oikeinkirjoitus» (Batch fi-lit-2, 2. luokka, 2026-12-24): pens and
 * handwriting (G2-929), copying (G2-642), practice words (G2-920), typing (G2-010), dictation (G2-180), fair copy (G2-919).
 */
'use strict';
module.exports = {
  // G2-929: short words to write, sentences to copy
  SANA929: ['kissa', 'pilvi', 'lumi', 'koulu', 'marja', 'hattu', 'silta', 'kynä', 'ranta', 'metsä'],
  VIRKE929: ['Mustikka maistuu hyvältä.', 'Pöllö huhuilee yöllä.', 'Hiihdämme ladulla.', 'Talon katto on punainen.', 'Isä keittää puuroa.', 'Kuu näkyy ikkunasta.', 'Lintu laulaa oksalla.'],
  KYNA: ['lyijykynä', 'puuväri', 'tussi', 'geelikynä', 'vahaliitu', 'kuivamustekynä'],

  // G2-642: groups of words with one and two letters; vaarin = copies with one mistake
  RYHMA: [['kissan pehmeä tassu', ['kisan pehmeä tassu', 'kissan pehmeä tasu']], ['kuuma kaakao mukissa', ['kuma kaakao mukissa', 'kuuma kaakao mukisa']], ['vihreä matto lattialla', ['vihreä mato lattialla', 'vihreä matto latialla']], ['kolme pientä omenaa', ['kolme pientä omena', 'kolme pientä ommenaa']], ['tuuli heiluttaa puuta', ['tuli heiluttaa puuta', 'tuuli heiluttaa puta']], ['hiiri nukkuu heinissä', ['hiiri nukuu heinissä', 'hiiri nukkuu heinisä']], ['keltainen sateenvarjo', ['keltainen satenvarjo', 'keltanen sateenvarjo']], ['kylmä tuuli puhaltaa', ['kylmä tuulli puhaltaa', 'kylmä tuuli puhaltta']], ['laiva saapuu satamaan', ['laiva sapuu satamaan', 'laiva saapuu sattamaan']], ['mummon villasukat', ['mumon villasukat', 'mummon vilasukat']]],
  // [a text, the copy with mistakes, how many words are wrong, those words]
  KOPIO: [
    ['Kettu juoksee pellolla. Se kuulee hiiren lumen alta. Kettu hyppää korkealle.', 'Kettu juoksee pellola. Se kuulee hiren lumen alta. Kettu hyppää korkeale.', ['pellola', 'hiren', 'korkeale'], ['pellolla', 'hiiren', 'korkealle']],
    ['Tuuli kaatoi pihan suuren koivun. Naapurit sahasivat siitä halkoja talveksi.', 'Tuli kaatoi pihan suuren koivun. Napurit sahasivat sitä halkoja talveksi.', ['Tuli', 'Napurit', 'sitä'], ['Tuuli', 'Naapurit', 'siitä']],
    ['Mattila myy torilla perunoita. Hän punnitsee ne ja pakkaa ne pussiin.', 'Matila myy torilla perunoita. Hän punitsee ne ja pakkaa ne pusiin.', ['Matila', 'punitsee', 'pusiin'], ['Mattila', 'punnitsee', 'pussiin']],
    ['Luokka lähti retkelle metsään. Kaikilla oli mukana eväät ja kumisaappaat.', 'Luoka lähti retkelle metsän. Kaikilla oli mukana eväät ja kumisapaat.', ['Luoka', 'metsän', 'kumisapaat'], ['Luokka', 'metsään', 'kumisaappaat']],
    ['Saunassa on hiljaista. Vesi sihisee kiukaalla, ja ikkunaan nousee huurua.', 'Saunasa on hiljaista. Vesi sihisee kiukalla, ja ikunaan nousee huurua.', ['Saunasa', 'kiukalla', 'ikunaan'], ['Saunassa', 'kiukaalla', 'ikkunaan']],
  ],

  // G2-920: practice words by what is difficult in them
  RYHMA920: { 'pitkä äänne': ['kuuma', 'tuuli', 'matto', 'kukka', 'seinään', 'sammal', 'piirtää', 'lamppu'], 'äng-äänne': ['kengät', 'kaupunki', 'langat', 'kenkä', 'sänky', 'rengas', 'hanki', 'kangas'], 'h ennen konsonanttia': ['lahti', 'vihko', 'lehti', 'tähti', 'vahva', 'lahja', 'mahla', 'kahvi'], 'n lopussa': ['minun', 'sitten', 'puhun', 'talon', 'menen', 'kuitenkin', 'ennen', 'kaikkien'] },
  // [word, right spelling beside two wrong ones]
  VALITSE: [['lahti', 'lati', 'lahtti'], ['kengät', 'kenkät', 'kegät'], ['kuuma', 'kuma', 'kuumma'], ['vihko', 'viko', 'vihkko'], ['kaupunki', 'kaupuki', 'kaupungki'], ['sitten', 'siitten', 'sitenn'], ['ikkuna', 'ikuna', 'ikkunna'], ['tähti', 'tähi', 'tähtti'], ['sänky', 'säky', 'sängky'], ['ennen', 'enen', 'eennen'], ['lamppu', 'lampu', 'laamppu'], ['kahvi', 'kavi', 'kahvvi']],
  // two lists for a partner dictation
  PARI: [[['kuuma', 'lahti', 'kengät', 'minun'], ['matto', 'vihko', 'sänky', 'sitten']], [['tuuli', 'lehti', 'rengas', 'puhun'], ['kukka', 'tähti', 'hanki', 'menen']], [['lamppu', 'vahva', 'kangas', 'ennen'], ['sammal', 'kahvi', 'kenkä', 'talon']], [['piirtää', 'mahla', 'langat', 'sitten'], ['kuuma', 'lehti', 'kaupunki', 'ennen']], [['seinään', 'vihko', 'hanki', 'menen'], ['tuuli', 'lahti', 'rengas', 'puhun']]],

  // G2-180: sentences the teacher reads; aukko = the word left out in the easy form
  SANELU: [
    { v: ['Kissa nukkuu matolla.', 'Mitä kello on?', 'Ostimme uudet kengät.', 'Lehdet putoavat puusta.'], a: ['nukkuu', 'kello', 'kengät', 'puusta'] },
    { v: ['Tuuli heiluttaa oksaa.', 'Missä kuuma kaakao on?', 'Kaupungissa sataa lunta.', 'Tähti näkyy ikkunasta.'], a: ['Tuuli', 'kuuma', 'Kaupungissa', 'ikkunasta'] },
    { v: ['Panen sukat kaappiin.', 'Kuka tulee kylään?', 'Lahdella kelluu vene.', 'Rengas on tyhjä.'], a: ['sukat', 'tulee', 'Lahdella', 'Rengas'] },
    { v: ['Matto on lattialla.', 'Saanko lisää puuroa?', 'Vihko jäi pulpetille.', 'Sängyn alla on pallo.'], a: ['lattialla', 'lisää', 'Vihko', 'Sängyn'] },
    { v: ['Koulussa on uusi piano.', 'Miksi lamppu sammui?', 'Mummo kutoo sukkaa.', 'Lehti leijuu veteen.'], a: ['uusi', 'lamppu', 'Mummo', 'Lehti'] },
  ],
  // longer sentences for the hard form, and [a sentence with one mistake, which kind]
  PITKA: [['Aamulla kengät olivat aivan märät.', 'Kuka vei lampun eteisestä?', 'Eino tuo vihkon kouluun.'], ['Kaupungin yllä lentää kaksi lokkia.', 'Mihin panit sinisen maton?', 'Leena kuulee tuulen äänen.'], ['Kesällä uimme lahdella joka päivä.', 'Onko sängyn alla pölyä?', 'Pekka keittää kuumaa kaakaota.'], ['Lehdet lentävät tuulessa pihan yli.', 'Miksi rengas on tyhjä?', 'Mummo lähettää Noelille kirjeen.'], ['Syksyllä keräämme metsästä sieniä.', 'Missä langat ja neula ovat?', 'Turussa nukuimme hotellissa.']],
  VIRHELAJI: ['yksi vai kaksi kirjainta', 'nk vai ng', 'iso alkukirjain', 'lopetusmerkki'],
  MIKAVIRHE: [['Kisa nukkuu sohvalla.', 0], ['Ostimme uudet kenkät.', 1], ['Ystäväni sara tuli.', 2], ['Missä sinä olet', 3], ['Pallo on puusa.', 0], ['Langka katkesi.', 1], ['Matkustamme tampereelle.', 2], ['Milloin juna lähtee', 3], ['Sammutan lampun ja nukun nyt', 3], ['Rengkas on tyhjä.', 1], ['Avaan ikunan.', 0], ['eilen satoi lunta.', 2]],
  // [right, wrong] after listening
  KUMPI: [['Kissa nukkuu.', 'Kissa nukuu.'], ['Kuuma kaakao maistuu.', 'Kuma kaakao maistuu.'], ['Ostin kengät.', 'Ostin kenkät.'], ['Lehti putosi.', 'Leti putosi.'], ['Avaan ikkunan.', 'Avaan ikunan.'], ['Mennään saunaan.', 'Menään saunaan.'], ['Vihko on tyhjä.', 'Viko on tyhjä.'], ['Lamppu palaa.', 'Lampu palaa.']],

  // G2-010: the keys. ETSI = [what one wants, which key]; VIRHE = [as typed, the key that was forgotten]; LAUSE = sentences to type
  SORMI: [['etusormi', 'F ja J'], ['keskisormi', 'D ja K'], ['nimetön', 'S ja L'], ['pikkusormi', 'A ja Ö']],
  PERUSRIVI: [['fff jjj ddd kkk', 'asdf jklö asdf jklö', 'kala jalka salaa'], ['jjj fff kkk ddd', 'jklö asdf jklö asdf', 'lakka salkka kala'], ['sss lll aaa ööö', 'asdf ölkj asdf ölkj', 'jalka alla salaa'], ['fjfj dkdk slsl', 'asdf jklö fdsa ölkj', 'salkka lakka alla'], ['fff ddd sss aaa', 'jjj kkk lll ööö', 'kalaa jalkaa salaa']],
  ETSI: [['iso kirjain K', 'vaihtonäppäin ja K'], ['kysymysmerkki', 'vaihtonäppäin ja +'], ['huutomerkki', 'vaihtonäppäin ja 1'], ['tyhjä sanojen väliin', 'välilyönti'], ['uusi rivi', 'rivinvaihto'], ['väärä kirjain pois', 'askelpalautin']],
  LAUSE: [['Hei Aino!', 'Missä sinä olet?', 'Olen kotona, tule meille.', 'Tuo pallo ja maila.'], ['Moi Leo!', 'Tuletko pelaamaan?', 'Kenttä on kuiva, ja aurinko paistaa.', 'Odotan portilla.'], ['Hei mummo!', 'Mitä sinulle kuuluu?', 'Opin uimaan, kun olin leirillä.', 'Nähdään lauantaina!'], ['Terve Omar!', 'Löysitkö kirjan?', 'Se on hyllyssä, oven vieressä.', 'Saat sen lainaksi.'], ['Hei isä!', 'Milloin tulet?', 'Tein läksyt, joten saan leikkiä.', 'Ostatko maitoa?']],
  VIRHE: [['Kissanukkuu sohvalla.', 'välilyönti'], ['minä tulen heti.', 'vaihtonäppäin'], ['Ostin leipää ja maitoa', 'piste'], ['Tuletko pian+', 'vaihtonäppäin'], ['Tuo pallomukaan.', 'välilyönti'], ['Asun turussa.', 'vaihtonäppäin'], ['Peli alkaa illalla', 'piste'], ['Hyvääyötä, vaari.', 'välilyönti'], ['Ystäväni on omar.', 'vaihtonäppäin'], ['Lumi suli yöllä', 'piste'], ['Menemmekouluun.', 'välilyönti']],

  // G2-919: a short text with corrections: [struck out, right above it]; words outside the marks are right
  PUHTAAKSI: [
    { t: 'Retki lammelle', r: ['Kävimme eilen {lamella|lammella}.', 'Vedessä {ui|uivat} pienet kalat.'], l: ['Kävimme eilen lammella.', 'Vedessä uivat pienet kalat.'], r2: ['Istuimme {kivila} ja söimme.', 'Eväät olivat {hyvia}.'], l2: ['Istuimme kivillä ja söimme.', 'Eväät olivat hyviä.'] },
    { t: 'Meidän koira', r: ['Koiran nimi on {lumi|Lumi}.', 'Se {nukuu|nukkuu} eteisessä.'], l: ['Koiran nimi on Lumi.', 'Se nukkuu eteisessä.'], r2: ['Aamulla se {pyyttä} ruokaa.', 'Sitten menemme {ullos}.'], l2: ['Aamulla se pyytää ruokaa.', 'Sitten menemme ulos.'] },
    { t: 'Ensilumi', r: ['{aamulla|Aamulla} piha oli valkoinen.', 'Teimme {lumi ukon|lumiukon}.'], l: ['Aamulla piha oli valkoinen.', 'Teimme lumiukon.'], r2: ['Sen nenä oli {porkana}.', '{illalla} lumi suli pois.'], l2: ['Sen nenä oli porkkana.', 'Illalla lumi suli pois.'] },
    { t: 'Leipäpäivä', r: ['Leivoimme {sämpyköitä|sämpylöitä}.', 'Koko talo {tuoksu|tuoksui}.'], l: ['Leivoimme sämpylöitä.', 'Koko talo tuoksui.'], r2: ['Panimme päälle {vojta}.', 'Naapuri sai {kahsi} sämpylää.'], l2: ['Panimme päälle voita.', 'Naapuri sai kaksi sämpylää.'] },
    { t: 'Junassa', r: ['Matkustin junalla {turkuun|Turkuun}.', '{Ikunasta|Ikkunasta} näkyi hevosia.'], l: ['Matkustin junalla Turkuun.', 'Ikkunasta näkyi hevosia.'], r2: ['Söin {omena} ja luin.', 'Perillä oli {mumo} vastassa.'], l2: ['Söin omenan ja luin.', 'Perillä oli mummo vastassa.'] },
  ],
  // [sentence about a fair copy, true?]
  SIISTI: [['Otsikko on ylimpänä.', 1], ['Teksti alkaa aivan paperin reunasta.', 0], ['Sanojen välissä on tyhjää.', 1], ['Rivit menevät päällekkäin.', 0], ['Virhe pyyhitään tai yliviivataan kerran.', 1], ['Kirjaimet seisovat viivalla.', 1], ['Kirjaimet ovat erikokoisia, miten sattuu.', 0], ['Sivun alareunassa on kämmenen jälki.', 0]],
};
require('./fi-lit-2-lisat.js')('kasiala', module.exports);   // more rows, so that the five copies differ
