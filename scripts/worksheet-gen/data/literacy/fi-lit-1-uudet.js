/**
 * fi-lit-1-uudet.js: texts of the new Finnish 1. luokka pages (Batch fi-lit-1, 2026-12-24): reading bingo, counting-out rhymes,
 * riddles, a rhyme after a model, the library, greeting cards, the spring party, feelings. Our own, except:
 *   ENTTEN  traditional wordings as printed in Osmo Ikola, «Entten tentten teelikamentten», Virittäjä 1/2002, pp. 85-86
 *   VANHA   riddles from Elias Lönnrot, Suomen kansan arwoituksia (1851; Project Gutenberg 31144), numbers as there, w written v
 */
'use strict';
module.exports = {
  /** G1-004: [what, picture or sign]; sign:… = drawn on the page */
  BINGO: [['peiton alla', 'sänky'], ['lemmikille ääneen', 'kissa'], ['kirjastossa', 'kirja'], ['yhdessä aikuisen kanssa', 'sign:kaksi'], ['sarjakuvaa', 'sign:sarja'], ['äänikirjaa kuunnellen', 'sign:luurit'], ['toisella kielellä', 'sign:kieli'], ['ulkona', 'aurinko'], ['kaverille', 'sign:kaveri'], ['sohvalla', 'sohva'], ['taskulampun valossa', 'camping/flashlight'], ['eläimistä', 'orava'], ['runon tai lorun', 'sign:nuotti'], ['ohjeen tai reseptin', 'kulho'], ['kuiskaten', 'suu'], ['matolla maaten', 'matto'], ['bussissa tai autossa', 'bussi'], ['avaruudesta', 'raketti'], ['jotain hauskaa', 'sign:nauru'], ['pöydän alla', 'pöytä']],

  /** G1-002: * = a clap (a strong beat); one dot for each */
  ENTTEN: [
    { t: 'Entten tentten', k: 'Virittäjä 1/2002, s. 85 (Lipponen 1998: 253)', l: ['*Entten *tentten *teeli*kamentten', '*hissun *kissun *vaapula *vissun', '*eelin *keelin *klot', '*viipula *vaapula *vot', '*Eskoo *saun *piun *paun.', '*Mene *tuosta *portista *pois!'] },
    { t: 'Entten tentten Sonkajärveltä', k: 'Virittäjä 1/2002, s. 86 (Sonkajärvi)', l: ['*Entten *tentten *teelikka *mentten', '*hissun *tissun *vaapula *vissun', '*hukkos *pukkos *pois.'] },
    { t: 'Entten tentten Ylitorniolta', k: 'Virittäjä 1/2002, s. 86 (Ylitornio)', l: ['*Entten *tentten *teelika *ventten', '*käänä *itses *sukkula *pukkula *poks.'] },
    { t: 'Entten tentten Myrskylästä', k: 'Virittäjä 1/2002, s. 86 (Myrskylä)', l: ['*Entten *tentten *teijja*lavetten', '*piirum *paarum *puh, *pois.'] },
    { t: 'Entten tentten Vihdistä', k: 'Virittäjä 1/2002, s. 86 (Vihti)', l: ['*Entten *tentten *teelika *mentten', '*hissuu *vissuu *vaapula *vassuu', '*einin *leinin *kloos.'] },
  ],
  OMATLORUT: [
    { t: 'Hiiri, hauki', l: ['*Hiiri, *hauki, *kissa, *kuu,', '*kuka *tästä *irtau*tuu?'] },
    { t: 'Kivi, kanto', l: ['*Kivi, *kanto, *kuusen *juuri,', '*tämä *rinki *on niin *suuri.', '*Sinä *pois!'] },
    { t: 'Tip tap', l: ['*Tip *tap, *talon *katto,', '*missä *on se *Matin *matto?', '*Tuol*la!'] },
  ],

  /** G1-003: read = what the child reads, kuule = what the teacher reads on level 1, three clues */
  /** six for each copy of level 2, in this order: no riddle of a copy fits another picture of it */
  ARVOITUS: [
    { v: 'sateenvarjo', r: 'Avaan sen, kun sataa. Se on kuin pieni katos.', k: 'Avaat minut sateella ja suljet, kun paistaa. Olen kuin pieni katto, jota voi kantaa.', w: ['peili', 'juna', 'hattu'] },
    { v: 'kello', r: 'Se käy ja käy. Se ei lähde pois.', k: 'Minulla on viisarit mutta ei sormia. Käyn koko päivän mutta en kävele minnekään.', w: ['koira', 'avain', 'peili'] },
    { v: 'polkupyörä', r: 'Istun ja poljen. Se vie minut kotiin.', k: 'Minulla on kaksi rengasta ja satula. Liikun vasta, kun sinä poljet.', w: ['juna', 'auto', 'hevonen'] },
    { v: 'siili', r: 'Se on pieni eläin. Kun kosket siihen, se pistää.', k: 'Selässäni on tuhansia piikkejä. Kun pelästyn, menen palloksi.', w: ['kissa', 'etana', 'orava'] },
    { v: 'kuu', r: 'Se valaisee yön. Joskus se on puolikas.', k: 'Olen välillä pyöreä ja välillä kapea kuin sirppi. Näet minut useimmin yöllä.', w: ['aurinko', 'lamppu', 'pallo'] },
    { v: 'lusikka', r: 'Otan sen käteen ja syön puuron.', k: 'Käyn suussasi monta kertaa, mutta et syö minua. Kannan sinulle keittoa.', w: ['kampa', 'kynä', 'avain'] },
    { v: 'lumiukko', r: 'Lapset tekevät sen lumesta. Se sulaa keväisin.', k: 'Minulla on porkkana mutta en syö sitä. Kun tulee kevät, minä katoan.', w: ['karhu', 'pöllö', 'kettu'] },
    { v: 'avain', r: 'Se on pieni. Se avaa oven.', k: 'Olen pieni, mutta ilman minua ovi pysyy kiinni. Asun usein taskussa tai nauhassa.', w: ['kynä', 'kello', 'kampa'] },
    { v: 'laiva', r: 'Se on suuri. Se vie sinut meren yli.', k: 'Olen suuri ja kannan ihmisiä meren yli. Satamassa lepään.', w: ['auto', 'juna', 'silta'] },
    { v: 'kirja', r: 'Siinä on monta sanaa. Avaan sen iltaisin.', k: 'Minulla on selkä mutta ei jalkoja. Sisälläni on monta sivua.', w: ['tuoli', 'lamppu', 'reppu'] },
    { v: 'kana', r: 'Se munii. Se sanoo: kot, kot!', k: 'Minulla on siivet, mutta lennän huonosti. Saat minulta munan aamupalaksi.', w: ['hiiri', 'lehmä', 'kettu'] },
    { v: 'aurinko', r: 'Se nousee aamuisin. Se on kuuma.', k: 'Nousen aamulla ja lasken illalla. Lämmitän sinua, mutta älä katso suoraan minuun.', w: ['kuu', 'pilvi', 'lamppu'] },
    { v: 'peili', r: 'Kun katson siihen, siinä on oma naama.', k: 'Kun katsot minuun, näet itsesi. Kun hymyilet, saat hymyn takaisin.', w: ['ikkuna', 'kirja', 'lamppu'] },
    { v: 'juna', r: 'Sen tie on rautaa. Se vetää vaunut.', k: 'Kuljen vain kiskoja pitkin. Vedän perässäni monta vaunua.', w: ['bussi', 'lentokone', 'auto'] },
    { v: 'lehmä', r: 'Se syö heinää ja sanoo: ammuu!', k: 'Syön ruohoa koko kesän. Minulta saadaan maitoa.', w: ['hevonen', 'kana', 'koira'] },
    { v: 'hämähäkki', r: 'Se kutoo verkon. Se syö kärpäsen.', k: 'Minulla on kahdeksan jalkaa. Kudon verkon ja odotan.', w: ['mato', 'lintu', 'siili'] },
    { v: 'pilvi', r: 'Siitä tulee sade tai lumi.', k: 'Olen joskus valkoinen ja joskus harmaa. Minusta tulee sade.', w: ['aurinko', 'kuu', 'lintu'] },
    { v: 'hammasharja', r: 'Se pesee suun aamuisin ja iltaisin.', k: 'Käyn suussasi aamulla ja illalla, mutta et syö minua. Minulla on harjakset.', w: ['kampa', 'avain', 'sakset'] },
    { v: 'silta', r: 'Se vie sinut veden yli. Se ei liiku.', k: 'Kuljet minun päälläni, ja vesi kulkee minun allani. Pysyn aina paikallani.', w: ['vene', 'laiva', 'saari'] },
    { v: 'kynä', r: 'Kun kirjoitat, se lyhenee. Siinä on terä.', k: 'Mitä enemmän minulla kirjoitat, sitä lyhyemmäksi tulen. Teroitin on minulle tuttu.', w: ['kirja', 'sakset', 'avain'] },
    { v: 'kala', r: 'Sen koti on vesi. Se ui ilman jalkoja.', k: 'Asun järvessä. Minulla on evät mutta ei jalkoja, ja nukun silmät auki.', w: ['ankka', 'sammakko', 'vene'] },
    { v: 'lamppu', r: 'Se tuo valon taloon, kun on yö.', k: 'Kun huone on pimeä, paina nappia. Silloin minä herään ja valaisen.', w: ['kello', 'peili', 'tuoli'] },
    { v: 'etana', r: 'Se on hidas. Sen jälki on limainen.', k: 'Minulla ei ole yhtään jalkaa. Olen hidas, ja jälkeni kiiltää.', w: ['siili', 'orava', 'hevonen'] },
    { v: 'lentokone', r: 'Siinä on siivet. Se ei ole lintu.', k: 'Minulla on siivet mutta ei höyheniä. Vien sinut kauas pilvien yli.', w: ['lintu', 'laiva', 'auto'] },
    { v: 'sakset', r: 'Kaksi terää! Ota ne ja jaa paperi osiin.', k: 'Minulla on kaksi terää ja kaksi reikää sormille. Paperi on minulle helppo.', w: ['kynä', 'avain', 'lusikka'] },
    { v: 'tuoli', r: 'Siinä on neljä jalkaa. Istu siihen!', k: 'Minulla on neljä jalkaa ja selkä, mutta en kävele. Tule istumaan!', w: ['koira', 'kello', 'silta'] },
    { v: 'reppu', r: 'Se kulkee mukana kouluun. Laitan kirjan siihen.', k: 'Kuljen selässäsi kouluun. Sisälläni on kirja, penaali ja eväät.', w: ['kello', 'pipo', 'kynä'] },
    { v: 'porkkana', r: 'Nosta se maasta. Jänis syö sen.', k: 'Kasvan maan alla, ja vihreä tukkani näkyy maan päällä. Jänis pitää minusta.', w: ['omena', 'banaani', 'kukka'] },
    { v: 'sieni', r: 'Siinä on vain yksi jalka. Siitä saa keiton.', k: 'Minulla on yksi jalka ja hattu mutta ei päätä. Kasvan maasta, ja minusta voi keittää keiton.', w: ['kukka', 'pöytä', 'lumiukko'] },
    { v: 'sateenkaari', r: 'Se nousee taivaan yli, kun sataa ja paistaa.', k: 'Näet minut, kun sataa ja aurinko paistaa yhtä aikaa. Minussa on monta väriä.', w: ['pilvi', 'kuu', 'silta'] },
  ],
  /** level 3: three answers a child can spell, never those of level 2 of the same copy */
  AVASTAUS: ['avain', 'laiva', 'kirja', 'peili', 'juna', 'lehmä', 'silta', 'kynä', 'sieni', 'tuoli', 'kana', 'pilvi', 'siili', 'kuu', 'kala'],
  VANHA: [
    { n: 688, a: 'Lehdikki lehdossa seisoo yksinäisellä jalalla?', v: 'sieni', w: ['kana', 'lammas'], s: 'Sienellä on vain yksi jalka. Lehto on rehevä metsä.' },
    { n: 326, a: 'Kahdesti syntyy, kerran kuolee?', v: 'kana', w: ['lehmä', 'kissa'], s: 'Ensin tulee muna, ja sitten munasta kuoriutuu tipu. Kana syntyy siis kahdesti.' },
    { n: 901, a: 'Mies pihalla, parta tuvassa?', v: 'aurinko', w: ['koira', 'lumiukko'], s: 'Aurinko on ulkona, mutta sen säteet tulevat ikkunasta sisään. Säteet ovat auringon parta.' },
    { n: 252, a: 'Iso lato lampaita, keskellä keritty jäärä?', v: 'kuu', w: ['talo', 'karhu'], s: 'Lato on taivas ja lampaat ovat tähtiä. Kuu on sileä kuin lammas, jolta on leikattu villa. Jäärä on pässi.' },
    { n: 12, a: 'Aittanen mäellä, ovetonna, ikkunatta?', v: 'muna', w: ['avain', 'mökki'], s: 'Munassa ei ole ovea eikä ikkunaa. Aitta on pieni vanha varastotalo; ovetonna tarkoittaa ilman ovea.' },
  ],

  /** G1-064: a rhyme with places; the child puts in who is there (nominative), so no word has to be bent */
  MALLI: [
    { t: 'Hassu juttu puussa', p: ['puussa', 'suussa', 'kuussa'], l: [['', 'on puussa,'], ['', 'on suussa,'], ['', 'on kuussa.']], loppu: 'Hassu juttu!', esim: ['Orava', 'Käpy', 'Kissa'] },
    { t: 'Katolla ja matolla', p: ['katolla', 'matolla'], l: [['', 'istuu katolla,'], ['', 'istuu matolla.']], loppu: 'Hei, pidä hatusta kiinni!', esim: ['Lokki', 'Nalle'] },
    { t: 'Sillalla ja illalla', p: ['sillalla', 'illalla'], l: [['', 'tanssii sillalla,'], ['', 'nukahtaa illalla.']], loppu: 'Hyvää yötä!', esim: ['Kettu', 'Karhu'] },
    { t: 'Kopassa ja sopassa', p: ['kopassa', 'sopassa'], l: [['', 'on kopassa,'], ['', 'on sopassa.']], loppu: 'Voi, voi, kuka sen syö?', esim: ['Pallo', 'Sukka'] },
    { t: 'Talossa ja valossa', p: ['talossa', 'valossa'], l: [['', 'asuu talossa,'], ['', 'loistaa valossa.']], loppu: 'Kuka koputtaa?', esim: ['Hiiri', 'Kello'] },
  ],
  /** places that rhyme (same case), and for the odd-one-out rows */
  RIIMIPAIKAT: [['puussa', 'kuussa', 'suussa'], ['katolla', 'matolla'], ['sillalla', 'illalla'], ['kopassa', 'sopassa'], ['talossa', 'valossa'], ['yöllä', 'vyöllä'], ['päällä', 'jäällä'], ['koulussa', 'joulussa'], ['junassa', 'munassa'], ['sukassa', 'kukassa'], ['pesässä', 'kesässä'], ['aidalla', 'paidalla'], ['meressä', 'veressä'], ['tuolilla', 'puolilla']],
  KUKA: ['kissa', 'orava', 'karhu', 'kettu', 'hiiri', 'lehmä', 'robotti', 'lammas', 'sammakko', 'kala', 'kello', 'sukka', 'pallo', 'kuu', 'pöllö', 'hevonen', 'muna', 'juusto'],

  /** G1-803 */
  KIRJASTO: ['Valitsen kirjan.', 'Lainaan kirjan.', 'Luen kirjan kotona.', 'Palautan kirjan.'],
  /** G1-804 */
  TAVAT: { tegne: 'piirtää', 'spille teater': 'näytellä', synge: 'laulaa', bygge: 'rakentaa', danse: 'tanssia' },
  TAPAVINKKI: { tegne: 'Piirrä vain yksi hetki, ei koko tarinaa.', 'spille teater': 'Näytä se ensin ilman sanoja. Käytä kasvoja ja käsiä.', synge: 'Ota tuttu sävel ja keksi siihen kaksi uutta riviä.', bygge: 'Rakenna tapahtumapaikka palikoista tai kävyistä.', danse: 'Miten karhu liikkuu? Entä hiiri?' },

  /** G1-969: [picture, name of the feeling, what the child says, what the teacher reads: how it looks, what happened] */
  TUNNE: [
    ['emotions/happy', 'iloinen', 'Olen iloinen.', 'Omar hymyilee ja hyppii. Hän huutaa: Jee, tämä on kivaa!', 'Omar sai kortin ystävältä. Nyt hän hyppii ympäri huonetta.'], ['emotions/sad', 'surullinen', 'Olen surullinen.', 'Lumin silmistä valuu kyyneliä. Hän sanoo hiljaa: Minulla on ikävä.', 'Lumin kissa on karannut. Hän istuu hiljaa ja niiskuttaa.'],
    ['emotions/angry', 'vihainen', 'Olen vihainen.', 'Leo polkee jalkaa ja huutaa: Se ei ollut reilua!', 'Joku kaatoi Leon tornin tahallaan. Leo puristaa kätensä nyrkkiin.'], ['emotions/scared', 'peloissaan', 'Minua pelottaa.', 'Aada vapisee ja menee aikuisen taakse. Hän kuiskaa: Älä päästä sitä tänne.', 'Ulkona jyrisee ukkonen. Aada menee peiton alle ja vapisee.'],
    ['emotions/tired', 'väsynyt', 'Minua väsyttää.', 'Eetun silmät painuvat kiinni. Hän haukottelee: Haluan sänkyyn.', 'Eetu valvoi eilen myöhään. Nyt pää painuu pöytää vasten.'], ['emotions/surprised', 'yllättynyt', 'Olen yllättynyt.', 'Venlan suu aukeaa ja kulmat nousevat. Hän sanoo: Oho, tuota en arvannut!', 'Venla avaa oven, ja kaikki huutavat: Yllätys! Venla jää seisomaan suu auki.'],
  ],
  TUNNEPARI: [['Minua jännittää.', 'Vatsassa kipristelee, kun pian on oma vuoro.', 'jännittää'], ['Minua harmittaa.', 'Torni kaatui juuri, kun se oli melkein valmis.', 'harmittaa'], ['Olen ylpeä.', 'Osasin sen itse. Katso!', 'ylpeä'], ['Minulla on ikävä.', 'Paras ystävä muutti toiseen kaupunkiin.', 'ikävä'], ['Olen kiitollinen.', 'Kaveri auttoi, kun en osannut.', 'kiitollinen']],
  APU: ['halaus', 'juttelu', 'oma rauha', 'leikki', 'hengitän hitaasti', 'juon vettä'],
};
