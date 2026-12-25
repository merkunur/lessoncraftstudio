/**
 * fi-lit-2-kesto.js: words of «Lyhyt ja pitkä äänne» and «Tavut ja pitkät sanat» (Batch fi-lit-2, 2. luokka, 2026-12-24).
 * Syllables: hand-written, checked by the gate against scripts/readers/gate.fi.js (rules: Kielitoimiston ohjepankki, Tavutus).
 * No rule about short vowels: a Finnish child hears the length of every sound by itself.
 */
'use strict';
const s = (t) => t.split(/\s*[·\n]\s*/).map((x) => x.trim()).filter(Boolean);
module.exports = {
  // G2-703 pictures whose name has one long vowel / only short vowels; no word with a diftongi
  PITKA: s('kaali · hiiri · juusto · puuro · siili · siivilä · luumu · tiikeri · uuni · luuta · ruusu · vaaka · kiivi · banaani · tomaatti · meduusa · delfiini · pingviini · pelikaani · suklaa · salaatti · appelsiini · haarukka'),
  LYHYT: s('kissa · kala · kello · kukka · lusikka · omena · peruna · kameli · kirahvi · hame · hattu · pallo · lintu · käsi · kana · silmä · tähti · sammakko · hevonen · perhonen · kilpikonna · porkkana · mansikka · kettu · karhu · norsu · hirvi · lamppu · matto · juna'),
  // the syllable with the long vowel (number from 1): different places
  PAIKKA: [['ba-naa-ni', 2], ['to-maat-ti', 2], ['me-duu-sa', 2], ['suk-laa', 2], ['sa-laat-ti', 2], ['ping-vii-ni', 2], ['del-fii-ni', 2], ['pe-li-kaa-ni', 3], ['ap-pel-sii-ni', 3], ['tii-ke-ri', 1], ['haa-ruk-ka', 1], ['saa-ri', 1], ['sii-vi-lä', 1], ['juus-to', 1], ['puu-ro', 1], ['kaa-li', 1]],
  // three words that belong together and one that does not
  OUTO: [['kello', 'kaali', 'luumu', 'puuro'], ['ruusu', 'kukka', 'kala', 'lintu'], ['hiiri', 'karhu', 'kettu', 'hirvi'], ['omena', 'tomaatti', 'salaatti', 'banaani'], ['uuni', 'lamppu', 'matto', 'pallo'], ['kana', 'siili', 'tiikeri', 'delfiini'], ['suklaa', 'peruna', 'porkkana', 'mansikka'], ['hame', 'luuta', 'vaaka', 'juusto']],
  // a letter pair or one letter goes into the gap: [word, gap, letters]
  VOKAALI: [['banaani', 'ban_ni', 'aa'], ['omena', '_mena', 'o'], ['meduusa', 'med_sa', 'uu'], ['kameli', 'k_meli', 'a'], ['delfiini', 'delf_ni', 'ii'], ['peruna', 'per_na', 'u'], ['tomaatti', 'tom_tti', 'aa'], ['kirahvi', 'kir_hvi', 'a'], ['salaatti', 'sal_tti', 'aa'], ['lusikka', 'l_sikka', 'u'], ['pingviini', 'pingv_ni', 'ii'], ['mansikka', 'mans_kka', 'i'], ['tiikeri', 't_keri', 'ii'], ['sammakko', 's_mmakko', 'a']],

  // G2-704: mm nn rr ss / m n r s. [word, gap, letters]; pictures
  // words with rr (no picture): every copy of G2-704 has one, so that the answer is not always one r
  RR: [['kerros', 'ke_os', 'rr'], ['porras', 'po_as', 'rr'], ['harrastus', 'ha_astus', 'rr'], ['jarru', 'ja_u', 'rr'], ['virrata', 'vi_ata', 'rr']],
  TUPLA: [['lammas', 'la_as', 'mm'], ['hammas', 'ha_as', 'mm'], ['sammakko', 'sa_akko', 'mm'], ['kannu', 'ka_u', 'nn'], ['pannu', 'pa_u', 'nn'], ['tonnikala', 'to_ikala', 'nn'], ['kilpikonna', 'kilpiko_a', 'nn'], ['kinnas', 'ki_as', 'nn'], ['kissa', 'ki_a', 'ss'], ['kassi', 'ka_i', 'ss'], ['bussi', 'bu_i', 'ss']],
  YKSI: [['kameli', 'ka_eli', 'm'], ['hame', 'ha_e', 'm'], ['omena', 'o_ena', 'm'], ['juna', 'ju_a', 'n'], ['kana', 'ka_a', 'n'], ['peruna', 'peru_a', 'n'], ['vene', 've_e', 'n'], ['kynä', 'ky_ä', 'n'], ['käsi', 'kä_i', 's'], ['susi', 'su_i', 's'], ['vasara', 'va_ara', 's'], ['poro', 'po_o', 'r'], ['tiikeri', 'tiike_i', 'r']],
  // words without a picture, in a sentence that decides: [sentence with the gapped word, gap, letters, whole word]
  LAUSE4: [['Hissi vie viidenteen ke_okseen.', 'rr', 'kerrokseen'], ['Liimaan ta_an vihkoon.', 'rr', 'tarran'], ['Koulu alkaa elokuu_a.', 'ss', 'elokuussa'], ['Mu_o antaa minulle villasukat.', 'mm', 'Mummo'], ['Järven ra_alla on laituri.', 'nn', 'rannalla'], ['Luen kirjan vielä ke_an.', 'rr', 'kerran'], ['Ma_askuussa on pimeää.', 'rr', 'Marraskuussa']],
  LAUSE4Y: [['Poimin kesällä ma_joja.', 'r', 'marjoja'], ['Tä_ä on minun paikkani.', 'm', 'Tämä'], ['Ke_ällä on pitkä loma.', 's', 'Kesällä'], ['Mi_ä pidän uimisesta.', 'n', 'Minä'], ['Heitän pallon ko_iin.', 'r', 'koriin']],
  // [wrong spelling, right word]
  VIRHE4: [['samakko', 'sammakko'], ['kammeli', 'kameli'], ['hamas', 'hammas'], ['kilpikona', 'kilpikonna'], ['ommena', 'omena'], ['vassara', 'vasara'], ['tonikala', 'tonnikala'], ['perruna', 'peruna'], ['lamas', 'lammas'], ['hevonnen', 'hevonen']],
  SYL4: { lammas: 'lam-mas', hammas: 'ham-mas', sammakko: 'sam-mak-ko', kannu: 'kan-nu', pannu: 'pan-nu', tonnikala: 'ton-ni-ka-la', kilpikonna: 'kil-pi-kon-na', kinnas: 'kin-nas', kissa: 'kis-sa', kassi: 'kas-si', bussi: 'bus-si', kameli: 'ka-me-li', hame: 'ha-me', omena: 'o-me-na', juna: 'ju-na', kana: 'ka-na', peruna: 'pe-ru-na', vene: 've-ne', kynä: 'ky-nä', käsi: 'kä-si', susi: 'su-si', vasara: 'va-sa-ra', poro: 'po-ro', tiikeri: 'tii-ke-ri' },

  // G2-706 pairs: [short, long, sentence for the short word, sentence for the long word]; only one of the two fits
  PARI: [
    ['tuli', 'tuuli', 'Nuotiossa palaa kirkas _.', 'Kova _ kääntää sateenvarjon nurin.'],
    ['kuka', 'kukka', 'Tiedätkö, _ soitti ovikelloa?', 'Maljakossa on punainen _.'],
    ['mato', 'matto', 'Mullassa kiemurtelee pitkä _.', 'Eteisen lattialle ostettiin uusi _.'],
    ['kisa', 'kissa', 'Lauantaina on jännittävä _: kuka juoksee nopeimmin?', 'Sohvalla kehrää pieni _.'],
    ['palo', 'pallo', 'Palomies kertoo, miten _ sammutettiin.', 'Punainen _ pomppii pihalla.'],
    ['tili', 'tilli', 'Minulla on pankissa oma _.', 'Kasvimaalla tuoksuu vihreä _.'],
    ['puro', 'puuro', 'Metsässä solisee kirkas _.', 'Aamulla lautasella on paksu ja kuuma _.'],
    ['lima', 'liima', 'Etanan jättämä _ kiiltää kivellä.', 'Paperit eivät pysy yhdessä, kun _ on loppu.'],
    ['rapu', 'rappu', 'Järven pohjassa kävelee _, jolla on kaksi saksea.', 'Kerrostalon oven vieressä lukee: _ B.'],
    ['kasa', 'kassa', 'Pihalla on iso _ lehtiä.', 'Kaupassa meidän ostoksemme laskee _.'],
    ['kylä', 'kyllä', 'Järven rannalla on pieni _, jossa asuu sata ihmistä.', 'Tuletko mukaan? No _ tulen!'],
    ['sika', 'siika', 'Maatilalla röhkii vaaleanpunainen _.', 'Järvessä ui hopeinen _.'],
    ['muta', 'mutta', 'Saappaisiin tarttui ruskea _.', 'Haluan ulos, _ siellä sataa.'],
    ['pula', 'pulla', 'Kun ei sada, vedestä voi tulla _.', 'Pellillä tuoksuu lämmin _.'],
  ],

  // G2-709 dictation: words of the lessons before; two or three sentences, read whole
  SANELU: [
    { w: s('kissa · puuro · hammas · juna · matto · tomaatti · kana · luuta · pallo · vene'), l: ['Kissa istuu matolla.', 'Mummo keittää puuron.', 'Pallo putosi veneeseen.'], pari: [['mato', 'matto'], ['tuli', 'tuuli'], ['kisa', 'kissa'], ['palo', 'pallo'], ['puro', 'puuro']] },
    { w: s('kukka · tuuli · kannu · peruna · banaani · hattu · juusto · sammakko · käsi · hame'), l: ['Tuuli vei hatun.', 'Sammakko hyppää kannuun.', 'Syömme juustoa ja banaania.'], pari: [['kuka', 'kukka'], ['tili', 'tilli'], ['sika', 'siika'], ['muta', 'mutta'], ['lima', 'liima']] },
    { w: s('pannu · siili · lammas · kello · omena · uuni · kassi · kala · hiiri · lamppu'), l: ['Siili nukkuu koko talven.', 'Kala paistuu pannulla.', 'Kassissa on kolme omenaa.'], pari: [['kasa', 'kassa'], ['rapu', 'rappu'], ['kylä', 'kyllä'], ['mato', 'matto'], ['pula', 'pulla']] },
    { w: s('ruusu · kettu · kinnas · tiikeri · poro · luumu · porkkana · susi · bussi · lusikka'), l: ['Bussi pysähtyy koululla.', 'Kettu juoksee metsään.', 'Lusikka putosi lattialle.'], pari: [['puro', 'puuro'], ['kuka', 'kukka'], ['kisa', 'kissa'], ['sika', 'siika'], ['tili', 'tilli']] },
    { w: s('hiiri · tonnikala · vasara · kaali · sipuli · mansikka · suklaa · kynä · kissa · tuuli'), l: ['Hiiri söi suklaan.', 'Kaali kasvaa kasvimaalla.', 'Missä minun kynäni on?'], pari: [['palo', 'pallo'], ['tuli', 'tuuli'], ['rapu', 'rappu'], ['kasa', 'kassa'], ['muta', 'mutta']] },
  ],

  // G2-003: rule 1 (pictures), rule 2 (two vowels that are neither a long vowel nor a diftongi), rule 3 (the seam of a compound)
  S1: s('ka-la · kis-sa · met-sä · lamp-pu · hat-tu · ky-nä · pe-ru-na · o-me-na · kurk-ku · koi-ra · per-ho-nen · he-vo-nen · lu-sik-ka · sam-mak-ko · ba-naa-ni · juus-to · täh-ti · lin-tu · va-sa-ra · pork-ka-na · man-sik-ka · puu-ro · ki-rah-vi'),
  S2: s('lu-ke-a · ra-di-o · ai-no-a · kau-he-a · pi-me-ä · vih-re-ä · kor-ke-a · no-pe-a · tär-ke-ä · mu-se-o · vi-de-o · ha-lu-an · pi-a-no · rus-ke-a · keit-ti-ö · maa-li-a'),
  // long vowels and diftongit stay together: they stand between the words of rule 2
  S2E: s('pais-taa · hiih-tää · val-koi-nen · tu-lee · juok-see · tie-tää · lau-laa · työn-tää · vuo-si · aa-mu'),
  S3: [['linja-auto', 'lin-ja-au-to'], ['kesäilta', 'ke-sä-il-ta'], ['lounasaika', 'lou-nas-ai-ka'], ['kevätaurinko', 'ke-vät-au-rin-ko'], ['lumiukko', 'lu-mi-uk-ko'], ['isoäiti', 'i-so-äi-ti'], ['ulko-ovi', 'ul-ko-o-vi'], ['lentoasema', 'len-to-a-se-ma'], ['jääkaappi', 'jää-kaap-pi'], ['sadetakki', 'sa-de-tak-ki'], ['uima-allas', 'ui-ma-al-las'], ['hiekkaranta', 'hiek-ka-ran-ta']],
  // [divided wrongly, divided rightly]: short words for level 1, words of all the rules for level 3
  SV1: [['ma-tto', 'mat-to'], ['ka-rhu', 'kar-hu'], ['li-ntu', 'lin-tu'], ['tä-hti', 'täh-ti'], ['ha-ttu', 'hat-tu'], ['jun-a', 'ju-na'], ['ke-ttu', 'ket-tu'], ['kyn-ä', 'ky-nä'], ['le-hmä', 'leh-mä']],
  SV: [['ki-ssa', 'kis-sa'], ['luk-ea', 'lu-ke-a'], ['ma-tto', 'mat-to'], ['lam-ppu', 'lamp-pu'], ['mets-ä', 'met-sä'], ['rad-io', 'ra-di-o'], ['ke-ttu', 'ket-tu'], ['kauh-ea', 'kau-he-a'], ['om-ena', 'o-me-na'], ['pork-kan-a', 'pork-ka-na'], ['ke-vä-tau-rin-ko', 'ke-vät-au-rin-ko'], ['lou-na-sai-ka', 'lou-nas-ai-ka']],

  // G2-004 word monsters: parts with |; what the thing is = the last part
  H2: s('lento|kone · jalka|pallo · sade|takki · hammas|harja · aurinko|lasit · polku|pyörä · kirja|hylly · noja|tuoli · villa|paita · tasku|lamppu · posti|laatikko · kirje|kuori · sateen|varjo · uima|puku · pyörä|tuoli · lumi|hiutale · kaula|koru · vaate|kaappi'),
  H3: [['sade|vesi|kaivo', 'kaivo, johon sadevesi valuu'], ['koulu|kirjasto|kortti', 'kortti, jolla lainaan kirjan koulusta'], ['lumi|pallo|taistelu', 'leikki, jossa heitellään lumipalloja'], ['polku|pyörä|varasto', 'paikka, jossa pyörät ovat suojassa'], ['jalka|pallo|kenttä', 'alue, jolla pelataan'], ['jää|kiekko|maila', 'väline, jolla lyödään kiekkoa'], ['leikki|puisto|keinu', 'keinu, jossa lapset keinuvat puistossa'], ['sade|takki|naulakko', 'paikka märille takeille'], ['pannu|kakku|kestit', 'juhla, jossa syödään pannukakkua'], ['tasku|lamppu|seikkailu', 'retki pimeässä valon kanssa'], ['peruna|puuro|lautanen', 'astia, josta syön'], ['hammas|lääkäri|tuoli', 'tuoli, jossa hampaat tutkitaan'], ['aurinko|lasi|kotelo', 'rasia, jossa lasit eivät naarmuunnu'], ['kaupunki|pyörä|asema', 'paikka, josta saa pyörän lainaksi'], ['villa|sukka|laatikko', 'laatikko lämpimille sukille']],
  H4: s('lumi|pallo|taistelu|mestari · koulu|kirjasto|kortti|kotelo · jää|kiekko|maila|teline · jalka|pallo|kenttä|kahvila · polku|pyörän|korjaus|paja · sade|vesi|kaivon|kansi'),
  ALKU: s('metsä · suklaa · pilvi · kissa · villa · peikko · robotti · mustikka · avaruus · jäätelö'),
  LOPPU: s('talo · juhla · auto · sukka · koulu · keitto · tuoli · laiva · hattu · kone'),

  // G2-005: [one, many, right letters one, right letters many, a sentence for each]
  NK: [
    ['kenkä', 'kengät', 'Toinen _ on hukassa.', 'Uudet _ ovat eteisessä.'], ['sänky', 'sängyt', 'Minulla on pehmeä _.', 'Kaikki _ on pedattu.'],
    ['kaupunki', 'kaupungit', 'Turku on vanha _.', 'Suomen _ ovat aika pieniä.'], ['hanki', 'hanget', 'Pihalla kimaltaa valkoinen _.', 'Keväällä _ sulavat.'],
    ['lanka', 'langat', 'Neulassa on punainen _.', 'Korissa on villaiset _.'], ['aurinko', 'auringot', 'Taivaalla paistaa _.', 'Lasten piirtämät _ hymyilevät seinällä.'],
    ['sanka', 'sangat', 'Silmälasien toinen _ on rikki.', 'Silmälasien _ ovat siniset.'], ['onki', 'onget', 'Kala nykii, ja _ taipuu.', 'Molemmat _ ovat laiturilla.'],
  ],
  // words that always sound long between vowels in the basic form
  NG: [['rengas', 'Pyörän _ on tyhjä.'], ['kangas', 'Verhojen _ on sininen.'], ['kuningas', 'Sadun _ istuu linnassa.'], ['hengitän', 'Minä _ syvään.'], ['tangossa', 'Lippu liehuu _.'], ['hangessa', 'Jäniksen jäljet näkyvät valkoisessa _.']],
  NKS: [['sankari', 'Sadun _ on rohkea.'], ['henkilö', 'Jonossa on yksi _.'], ['pinkki', 'Lempivärini on _.'], ['penkki', 'Puistossa on puinen _.'], ['vinkki', 'Se oli hyvä _.'], ['ankka', 'Lammella ui _.'], ['enkeli', 'Näytelmässä on siivekäs _.']],
  NKKUVA: s('kenkä · sänky · aurinko · penkki · kinkku · ankka · enkeli'),
  MONIKKO: [['kaupunki', 'kaupungit'], ['sänky', 'sängyt'], ['lanka', 'langat'], ['hanki', 'hanget'], ['kenkä', 'kengät']],
  MONIKKO2: [['kuningas', 'kuninkaat'], ['rengas', 'renkaat'], ['kangas', 'kankaat']],

  // G2-006: [word with its picture, stem, ending a, ending ä, right]; the stem is printed when it changes
  SOINTU: [['talo', 'talo', 'ssa'], ['metsä', 'metsä', 'ssä'], ['juna', 'juna', 'ssa'], ['vene', 'venee', 'ssä'], ['kori', 'kori', 'ssa'], ['pöytä', 'pöydä', 'llä'], ['tuoli', 'tuoli', 'lla'], ['järvi', 'järve', 'llä'], ['laiva', 'laiva', 'lla'], ['sänky', 'sängy', 'ssä'], ['matto', 'mato', 'lla'], ['kello', 'kello', 'ssa'], ['käsi', 'käde', 'ssä'], ['teltta', 'telta', 'ssa'], ['mökki', 'möki', 'llä'], ['auto', 'auto', 'ssa'], ['silmä', 'silmä', 'ssä'], ['kirja', 'kirja', 'ssa'], ['keittiö', 'keittiö', 'ssä']],
  // [sentence with the stem and _, ending]
  // two banks: -ssa or -ssä · -lla or -llä
  SOINTUS: [['Asun Porvoo_.', 'ssa'], ['Isoisä asuu kylä_ järven lähellä.', 'ssä'], ['Kuusi kasvaa metsä_.', 'ssä'], ['Kala ui joe_.', 'ssa'], ['Kynät ovat penaali_.', 'ssa'], ['Takki roikkuu naulako_.', 'ssa'], ['Karhu nukkuu pesä_.', 'ssä'], ['Istumme venee_.', 'ssä'], ['Syyskuu_ lehdet kellastuvat.', 'ssa'], ['Hiiri asuu seinä_.', 'ssä']],
  SOINTUL: [['Koulu_ on uusi piha.', 'lla'], ['Tie_ on paljon autoja.', 'llä'], ['Käymme kesä_ mökillä.', 'llä'], ['Luen kirjaa sohva_.', 'lla'], ['Talve_ hiihdämme paljon.', 'lla'], ['Leipä on pöydä_.', 'llä'], ['Yö_ on hiljaista.', 'llä'], ['Pelaamme palloa kentä_.', 'llä'], ['Seisomme laituri_.', 'lla'], ['Aamu_ syön puuroa.', 'lla'], ['Mere_ tuulee kovasti.', 'llä']],
  SOINTU3: [['Tulen koulu_ kello kaksi.', 'sta'], ['Haen postin laatiko_.', 'sta'], ['Vesi valuu räystää_.', 'stä'], ['Keitto on lautase_.', 'lla'], ['Mitä teet maanantai_?', 'na'], ['Lähden retkelle tiistai_.', 'na'], ['Kissa hyppää pöydä_ lattialle.', 'ltä'], ['Kuulen äänen metsä_.', 'stä'], ['Joulu tulee talve_.', 'lla'], ['Nousen sängy_ seitsemältä.', 'stä'], ['Isä työskentelee yö_.', 'llä'], ['Pidän mustika_.', 'sta'], ['Mökki on järven ranna_.', 'lla'], ['Otan maidon jääkaapi_.', 'sta'], ['Satu kertoo keiju_.', 'sta'], ['Kylmä tuuli puhaltaa mere_.', 'ltä']],
  // compounds: the last part decides
  SOINTUY: [['Ahven ui uima-altaa_.', 'ssa', 'allas'], ['Opin paljon kesäkoulu_.', 'ssa', 'koulu'], ['Pesen varpaat kylpyammee_.', 'ssa', 'amme'], ['Nuket asuvat leikkimöki_.', 'ssä', 'mökki'], ['Lintu laulaa kotimetsä_.', 'ssä', 'metsä'], ['Takki on vaatekaapi_.', 'ssa', 'kaappi'], ['Pelaamme hiekkakentä_.', 'llä', 'kenttä'], ['Kirjat ovat kirjahylly_.', 'ssä', 'hylly'], ['Kerron asian äidinkiele_.', 'llä', 'kieli']],
  SOINTUV: [['metsässa', 'metsässä'], ['talossä', 'talossa'], ['järvella', 'järvellä'], ['koulustä', 'koulusta'], ['pöydälla', 'pöydällä'], ['autollä', 'autolla'], ['kylässa', 'kylässä'], ['tiella', 'tiellä'], ['rannallä', 'rannalla'], ['kesälla', 'kesällä']],

  // G3-445: words that must be divided: syllables, how many letters fit in the first row (with the tavuviiva)
  RIVI: s('sa-de-tak-ki · kou-lu-kir-ja · po-ro-kel-lo · man-sik-ka · per-ho-nen · ki-rah-vi · lu-sik-ka · jal-ka-pal-lo · ma-ka-ro-ni · pe-ru-na · va-sa-ra · sam-mak-ko · tau-lu-kan-gas · ke-sä-lo-ma · kaup-pa-kas-si'),
  // division: right, wrong, wrong
  RIVIV: [['ome-/na', 'o-/mena', 'omen-/a'], ['peru-/na', 'per-/una', 'perun-/a'], ['mansik-/ka', 'mansi-/kka', 'mansikk-/a'], ['lusik-/ka', 'lusi-/kka', 'lusikk-/a'], ['perho-/nen', 'perh-/onen', 'perhon-/en'], ['sammak-/ko', 'samma-/kko', 'sammakk-/o'], ['kirah-/vi', 'kira-/hvi', 'kirahv-/i'], ['vasa-/ra', 'vas-/ara', 'vasar-/a'], ['banaa-/ni', 'bana-/ani', 'banaan-/i'], ['ra-/dio', 'radi-/o', 'rad-/io'], ['mu-/seo', 'muse-/o', 'mus-/eo'], ['hevo-/nen', 'hev-/onen', 'hevon-/en'], ['aurin-/ko', 'auri-/nko', 'aurink-/o']],
  // a short text in a narrow column; two words are divided wrongly. v = [as printed, all the places where the word may be divided]
  RIVIT: [
    { t: 'Retki metsään', l: ['Luokkamme lähtee met-', 'sään. Kannamme repp-', 'uja selässä. Aino lö-', 'ytää muurahaispesän.', 'Katselemme sitä kau-', 'an. Sitten syömme voi-', 'leipiä kannon pääl-', 'lä.'], v: [['repp-uja', 'rep-pu-ja'], ['lö-ytää', 'löy-tää']] },
    { t: 'Uusi pyörä', l: ['Sain uuden polkupyö-', 'rän. Se on sini-', 'nen ja nopea. Ke-', 'llo soi kirkkaasti.', 'Ajan kotoa toril-', 'le. Illalla pyöräil-', 'en isän kanssa kir-', 'jastoon.'], v: [['Ke-llo', 'Kel-lo'], ['pyöräil-en', 'pyö-räi-len']] },
    { t: 'Lumiukko', l: ['Yöllä satoi paljon lun-', 'ta. Teemme lumiuk-', 'on. Nenäksi panem-', 'me porkkanan. Sil-', 'miksi löydämme ka-', 'ksi kiveä. Illalla uk-', 'ko saa huivin kau-', 'laansa.'], v: [['lumiuk-on', 'lu-mi-u-kon'], ['ka-ksi', 'kak-si']] },
    { t: 'Kirjastossa', l: ['Perjantaina menemme kir-', 'jastoon. Lainaan sar-', 'jakuvan ja satukirj-', 'an. Omar etsii tietokir-', 'jaa hevosista. Sit-', 'ten menemme bussi-', 'in ja luemme kaksi en-', 'simmäistä sivua.'], v: [['satukirj-an', 'sa-tu-kir-jan'], ['bussi-in', 'bus-siin']] },
    { t: 'Mummolassa', l: ['Mummolan keittiössä lei-', 'votaan pullia. Saan pyö-', 'rittää niitä. Pull-', 'at nousevat liinan al-', 'la. Ne paistuvat uun-', 'issa ruskeiksi. Viimei-', 'seksi laitan päälle so-', 'keria.'], v: [['Pull-at', 'Pul-lat'], ['uun-issa', 'uu-nis-sa']] },
  ],
};
require('./fi-lit-2-lisat.js')('kesto', module.exports);   // more rows, so that the five copies differ
