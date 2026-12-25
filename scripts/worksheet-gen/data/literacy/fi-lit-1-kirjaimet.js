/**
 * fi-lit-1-kirjaimet.js: what the letter lessons of Finnish 1. luokka print besides single words (Batch fi-lit-1, 2026-12-24).
 *   AVAIN    the key picture of a letter
 *   SANAT    the words a child reads and writes, in the order of the Finnish readers (scripts/readers/scope.fi.js); their stage is
 *            computed by rule in fi-lit-1-tavut.js
 *   VIRKE    sentences whose picture is one of the readable words, readable at the stage of their lesson
 *   HUOM     what a teacher needs to know about the sounds of a lesson
 *   NIMI     the Finnish names of the foreign letters (Kielitoimiston ohjepankki, Aakkoset)
 */
'use strict';
module.exports = {
  AVAIN: { a: 'ankka', i: 'ilves', u: 'uuni', s: 'sieni', o: 'omena', l: 'lintu', e: 'etana', n: 'nenä', m: 'muna', t: 'talo', r: 'ruusu', 'ä': 'ämpäri', k: 'kala', p: 'pallo', v: 'vene', h: 'hame', j: 'juna', y: 'yö', 'ö': 'ötökkä', d: 'delfiini' },
  NIMI: { c: 'see', q: 'kuu', w: 'kaksoisvee', x: 'äks', z: 'tset', 'å': 'ruotsalainen oo' },
  SANAT: ('isi asu sisu susi '
    + 'lasi lelu sali siili aasi osa iso ilo oli suu luu saa uusi '
    + 'muna nimi emo lumi maa sana uni eno oma maali loma uuni ilma limu luumu liima '
    + 'talo meri mato maito silta lintu norsu ruusu saari satu tuli tuuli raita aita torni ranta noita sormi muta tori ilta '
    + 'käsi kala kana kesä äiti isä mäki nenä kuu koira muki kani koti katu keinu metsä silmä matka kaksi kolme '
    + 'vene auto pipo peili pilvi leipä laiva vauva sauna paita avain kivi puu pupu pesä poro savu vesi sauva pouta '
    + 'hame juna tie mies suo hiiri jalka huivi lehti lahja kirja tuoli hai vuosi huuli jano karhu harja joki vuohi '
    + 'yö työ kynä pöytä pyörä sade tyyny sydän hyvä vyö päivä syksy käpy lyhyt syö lyhty '
    + 'kissa kello pallo pullo pöllö hammas lammas mummi nalle kassi villa maissi '
    + 'kukka kukko kakku matto hattu lakki lukko nukke reppu sukka takki tyttö mökki kettu tikka').split(' '),
  /** fifteen per lesson, three for each copy, in this order: three different pictures in a copy, no sentence in two copies */
  VIRKE: {
    2: [['Aasi on iso.', 'aasi'], ['Uusi lasi.', 'lasi'], ['Iso, iso suu!', 'suu'], ['Susi on iso.', 'susi'], ['Se on siili.', 'siili'], ['Lasi on uusi.', 'lasi'], ['Siili on iso.', 'siili'], ['Suu on iso.', 'suu'], ['Se on susi.', 'susi'], ['Se on aasi.', 'aasi'], ['Se on iso lasi.', 'lasi'], ['Iso siili.', 'siili'], ['Iso susi.', 'susi'], ['Se on suu.', 'suu'], ['Iso aasi.', 'aasi']],
    3: [['Se on iso uuni.', 'uuni'], ['Se on muna.', 'muna'], ['En ole susi. Olen laama.', 'laama'], ['Olen Elmo Siili.', 'siili'], ['Luumu on iso.', 'luumu'], ['Uusi liima on iso.', 'liima'], ['Aasi on niin iso.', 'aasi'], ['Oma lasi on uusi.', 'lasi'], ['En ole siili. Olen susi.', 'susi'], ['Laama on iso.', 'laama'], ['Iso, iso suu!', 'suu'], ['Uuni on uusi.', 'uuni'], ['Muna on iso.', 'muna'], ['Se on luumu.', 'luumu'], ['Emo on siili.', 'siili']],
    4: [['Lintu istuu.', 'lintu'], ['Norsu on suuri.', 'norsu'], ['Talo on uusi.', 'talo'], ['Silta on uusi.', 'silta'], ['Noita ei istu.', 'noita'], ['Ota maito.', 'maito'], ['Ruusu on suuri.', 'ruusu'], ['Se on mato.', 'mato'], ['Saari on suuri.', 'saari'], ['Aita on uusi.', 'aita'], ['Se on sormi.', 'sormi'], ['Ota sormus.', 'sormus'], ['Olen suuri norsu.', 'norsu'], ['Iso lintu tuli.', 'lintu'], ['Siili tuli.', 'siili']],
    5: [['Kana munii.', 'kana'], ['Kala ui.', 'kala'], ['Keinu on uusi.', 'keinu'], ['Tämä on Kiran koira.', 'koira'], ['Käärme on iso.', 'käärme'], ['Tämä on uusi muki.', 'muki'], ['Isän nenä on suuri.', 'nenä'], ['Kori on uusi.', 'kori'], ['Siinä istuu kani.', 'kani'], ['Kaali on suuri.', 'kaali'], ['Ota sakset.', 'sakset'], ['Kuu nousee.', 'kuu'], ['Tämä on käsi.', 'käsi'], ['Silmä on auki.', 'silmä'], ['Kirsi saa koiran.', 'koira']],
    6: [['Vauva nauraa.', 'vauva'], ['Kivi on kova.', 'kivi'], ['Laiva on suuri.', 'laiva'], ['Varis lentää.', 'varis'], ['Oma auto on uusi.', 'auto'], ['Leipä on kova.', 'leipä'], ['Valas ui.', 'valas'], ['Peili on uusi.', 'peili'], ['Veera saa viulun.', 'viulu'], ['Seepra karkaa!', 'seepra'], ['Vene on uusi.', 'vene'], ['Ota avain.', 'avain'], ['Paita on uusi.', 'paita'], ['Rapu puree.', 'rapu'], ['Pilvi on suuri.', 'pilvi']],
    7: [['Juna tulee.', 'juna'], ['Hiiri juo.', 'hiiri'], ['Helmi saa kirjan.', 'kirja'], ['Juho saa lahjan.', 'lahja'], ['Karhu herää.', 'karhu'], ['Hame on uusi.', 'hame'], ['Hai ui pois.', 'hai'], ['Tuoli on kova.', 'tuoli'], ['Jänis kuulee ja karkaa.', 'jänis'], ['Vuohi juo.', 'vuohi'], ['Suihku on kuuma.', 'suihku'], ['Huivi on uusi.', 'huivi'], ['Hirvi on suuri.', 'hirvi'], ['Joni saa huilun.', 'huilu'], ['Juusto haisee.', 'juusto']],
    8: [['Kynä on lyhyt.', 'kynä'], ['Hylje syö kalan.', 'hylje'], ['Vyö on pitkä.', 'vyö'], ['Pyry ajaa pyörää.', 'pyörä'], ['Tyyny on hyvä.', 'tyyny'], ['Käpy on pieni.', 'käpy'], ['Lehmä syö heinää.', 'lehmä'], ['Pöytä on vanha.', 'pöytä'], ['Yö on tyyni ja musta.', 'yö'], ['Panda syö ja syö.', 'panda'], ['Lyhty on uusi.', 'lyhty'], ['Pihdit ovat hyvät.', 'pihdit'], ['Sydän lyö.', 'sydän'], ['Päivi syö leipää.', 'leipä'], ['Äidin huivi on pitkä.', 'huivi']],
  },
  HUOM: {
    1: ['S-äännettä voi venyttää: sss. Samoin vokaaleja: aaa, iii, uuu.', 'U lausutaan huulet pyöreinä ja pieninä, i huulet leveinä.'],
    2: ['L-äännettä voi venyttää: lll. O ja e ovat vokaaleja: suu on auki eikä mikään estä ilmaa.', 'Pitkä vokaali kirjoitetaan kahdella kirjaimella: aasi, siili, suu. Lukekaa se yhtenä pitkänä äänteenä.'],
    3: ['M sanotaan huulet kiinni, n kieli hampaiden takana. Molempia voi venyttää. Kokeilkaa, miltä nenä tuntuu sormen alla.', 'Tavu voi nyt päättyä konsonanttiin: on, sen, il-ma.'],
    4: ['T on lyhyt eikä sitä voi venyttää. R on monelle ykkösluokkalaiselle vielä vaikea; äänteen saa sanoa omalla tavalla, kun se vain kuuluu.', 'Kaksi eri vokaalia voi kuulua samaan tavuun: mai-to, noi-ta.'],
    5: ['A ja ä ovat eri äänteet. Sanokaa peräkkäin aaa ja äää ja katsokaa toistenne suuta.', 'K on lyhyt. Sanassa ankka tai kenkä n-kirjain kuuluu äng-äänteenä; siitä puhutaan myöhemmin.'],
    6: ['P on lyhyt, ja huulet ovat ensin kiinni. V-äännettä voi venyttää: vvv.', 'Sanoissa sauna, leuka ja pouta kaksi vokaalia on samassa tavussa.'],
    7: ['H on pelkkää ilmaa: kokeilkaa kädellä. J muistuttaa i-äännettä mutta on konsonantti ja lyhyt.', 'Sanoissa tie, mies, suo ja tuoli kaksi eri vokaalia on samassa tavussa: tie, tuo-li.'],
    8: ['Y ja ö sanotaan huulet pyöreinä. Verratkaa: i – y ja e – ö.', 'D on lyhyt ja soinnillinen. Joissakin murteissa se kuulostaa erilaiselta (saje, sare, sae); kirjoituksessa siinä on aina d.'],
  },
};
