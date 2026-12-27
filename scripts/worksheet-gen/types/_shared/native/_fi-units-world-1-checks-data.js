/**
 * _fi-units-world-1-checks-data.js: the questions of the kartoitukset of the 1. luokka units of ympäristöoppi, terveystieto, tunne- ja turvataidot,
 * yhteiskunta and katsomusaineet (batch fi-units-world-1, 2026-12-26), read by fi.units-world-1-checks.js. Written for these checks; none stands
 * on a worksheet. The teacher reads the question and the answers aloud.
 *   V(true|false, 'Virke.', fig?)          oikein / väärin
 *   P('Kysymys?', 'right | wrong …', fig?)  pictures, the right one first
 *   Q('Kysymys?', 'right | wrong | …', fig?) a few words, the right ones first (from January on)
 * 'figure=sana' prints the word under the picture, '=(sana)' keeps it for the key. Feelings, one's own family and faith are never asked.
 */
'use strict';
const T = {};
const V = (yn, q, f) => ({ q, yn, f });
const P = (q, s, f, o) => ({ q, pics: s.split('|').map((x) => x.trim()), f, ...o });
const Q = (q, s, f, o) => { const [right, ...wrong] = s.split('|').map((x) => x.trim()); return { q, right, wrong, f, ...o }; };
const add = (id, ...items) => { T[id] = items; };

/* 1 Turvallinen koulutie */
add('G1-767',
  P('Mistä ylität kadun turvallisimmin?', '!kryssfelt=(suojatieltä) | !krysssving=(mutkan kohdalta) | !kryssbiler=(pysäköityjen autojen välistä)'),
  P('Olet kadun reunassa. Mitä teet ensin?', 'k:st2=(katson molempiin suuntiin) | k:st4=(lähden heti yli)'),
  P('Mitä reittiä pääset turvallisesti toiselle puolelle?', '!kryssbru=(siltaa pitkin) | !krysstog=(raiteiden yli) | !krysssving=(mutkan kohdalta)'),
  P('Kumpi lapsi kulkee kadulla turvallisesti?', '6:tv-passagevert=(lapsi, joka ylittää vihreällä) | 6:tv-telephone=(lapsi, joka katsoo puhelinta)'),
  Q('Pallo vierii kadulle. Mitä teet?', 'Pysähdyn. | Juoksen perään. | Suljen silmät.'),
  Q('Auto hidastaa suojatien edessä. Milloin lähdet?', 'kun auto on pysähtynyt | kun kaveri huutaa | kun auto vielä liikkuu'),
  V(false, 'Kuulokkeet korvilla on hyvä ylittää katu.'), V(true, 'Kuljettaja ei näe lasta, joka seisoo ison auton takana.'), V(true, 'Kadun reunassa pysähdytään.'),
  V(false, 'Auto pysähtyy heti, kun kuljettaja jarruttaa.'), V(false, 'Kun minä näen auton, kuljettajakin on nähnyt minut.'), V(false, 'Kun valo on vihreä, autoja ei tarvitse katsoa.'));
add('G1-384',
  P('Mikä merkki näyttää, missä on suojatie?', 'sk:gangfelt=(suojatie) | sk:stopp=(stop) | sk:sykkel=(pyörätie)'),
  P('Minkä merkin kohdalla auton pitää pysähtyä kokonaan?', 'sk:stopp=(stop) | sk:gangfelt=(suojatie) | sk:barn=(lapsia)'),
  P('Mikä merkki kertoo autoilijalle, että lähellä voi olla lapsia?', 'sk:barn=(lapsia) | sk:sykkel=(pyörätie) | sk:stopp=(stop)'),
  P('Mikä merkki näyttää, missä pyöräillään?', 'sk:sykkel=(pyörätie) | sk:barn=(lapsia) | sk:gangfelt=(suojatie)'),
  V(true, 'Suojatien merkki on sininen.'), V(true, 'Liikennemerkki kertoo asian ilman puhetta.'), V(false, 'Kävelijä ei tarvitse liikennemerkkejä.'), V(false, 'Pyörätien merkissä on auton kuva.'));
add('G1-950',
  P('Mikä on hätänumero Suomessa?', 'nro:112=(112) | nro:100=(100) | nro:555=(555)'),
  P('Talossa palaa. Mikä auto tulee sammuttamaan?', 'su/brannbil=(paloauto) | !poliisiauto=(poliisiauto) | su/taxi-europa=(taksi)'),
  P('Milloin soitat hätänumeroon?', '!huset_brenner=(kun talossa palaa) | !votteborte=(kun lapanen on hukassa) | 6:laitrenverse=(kun maito kaatuu)'),
  P('Ihminen makaa maassa eikä herää. Mikä auto vie hänet sairaalaan?', 'su/ambulans-norden=(ambulanssi) | su/brannbil=(paloauto) | su/taxi-europa=(taksi)'),
  Q('Hätäkeskus kysyy: ”Missä olet?” Mitä kerrot?', 'osoitteen | lempivärin | syntymäpäivän'),
  Q('Milloin hätäpuhelun saa lopettaa?', 'kun saan luvan | kun en jaksa puhua | kun ovikello soi'),
  V(true, 'Lapsi saa soittaa hätänumeroon, kun joku on vaarassa.'), V(true, 'Hätäpuheluun vastaa ihminen, joka auttaa.'), V(true, 'Sama hätänumero toimii koko Suomessa.'),
  V(false, 'Hätänumeroon soitetaan, kun sormeen tulee pieni naarmu.'), V(false, 'Hätänumeroon voi soittaa pilan vuoksi.'), V(false, 'Lapsi ei saa soittaa hätänumeroon.'));

/* 2 Syksy metsässä ja pihalla */
add('G1-754',
  P('Mikä osa imee puulle vettä maasta?', '!tre:rot=(juuret) | !tre:krone=(latvus) | !tre:stamme=(runko)'),
  P('Mikä osa pitää puun pystyssä ja oksat ylhäällä?', '!tre:stamme=(runko) | !tre:krone=(latvus) | !tre:grein=(oksa)'),
  P('Mikä puu on lehtipuu?', 'su/bjork=(koivu) | su/tall=(mänty)'),
  P('Mikä puu on vihreä myös talvella?', 'su/tanne=(kuusi) | su/bjork=(koivu)'),
  V(true, 'Kuori suojaa puun runkoa.'), V(true, 'Koivu pudottaa lehtensä syksyllä.'), V(false, 'Juuret kasvavat puun latvassa.'), V(false, 'Havupuussa on leveät ja litteät lehdet.'));
add('G1-764',
  P('Mikä lehti on pudonnut koivusta?', 'su/bjorklov=(koivun lehti) | 1:feuilleErable=(vaahteran lehti) | su/ronnlov=(pihlajan lehti)'),
  P('Mikä lehti on pudonnut vaahterasta?', '1:feuilleErable=(vaahteran lehti) | su/bjorklov=(koivun lehti) | !haapa=(haavan lehti)'),
  V(true, 'Pihlajassa on syksyllä punaisia marjoja.'), V(true, 'Vaahteran siemen pyörii pudotessaan.'), V(false, 'Haavassa kasvaa käpyjä.'), V(false, 'Pihlajan marjat ovat sinisiä.'));
add('G1-951',
  P('Kumpi käpy on kuusesta?', 'su/grankotte=(pitkä käpy) | w:tallkotte=(lyhyt, pyöreä käpy)'),
  P('Missä kuvassa on katajan marjoja?', 'w:enbar=(kataja) | su/tallkvist=(mänty) | su/fichtenzweig=(kuusi)'),
  V(true, 'Männyn neulaset kasvavat kaksi yhdessä.'), V(true, 'Kuusen neulaset ovat lyhyitä.'), V(false, 'Mänty on lehtipuu.'), V(false, 'Kuusi on talvella paljas.'));
add('G1-769',
  P('Olet koskenut sieneen. Mitä teet retken jälkeen?', 'k:tvatta=(pesen kädet) | c:springa=(juoksen) | k:sover=(nukun)'),
  P('Löydät sienen, jota et tunne. Mitä teet?', 'k:berattar=(kysyn aikuiselta) | P:lunch=(panen sen ruokaan)'),
  V(true, 'Kaunis sieni voi olla myrkyllinen.'), V(true, 'Joku on maistanut outoa sientä. Siitä kerrotaan heti aikuiselle.'), V(false, 'Valkoinen sieni on aina turvallinen.'), V(false, 'Kärpässieni on hyvä ruokasieni.'));
add('G1-952',
  P('Mikä lintu lentää syksyllä etelään?', 'P:svala=(pääsky) | w:domherre=(punatulkku) | !skjaere=(harakka)'),
  P('Mikä lintu jää tänne talveksi?', 'w:talgoxe=(talitiainen) | su/kranich=(kurki) | P:gok=(käki)'),
  P('Mikä lintu palaa keväällä?', 'w:sadesarla=(västäräkki) | w:talgoxe=(talitiainen) | w:domherre=(punatulkku)'),
  P('Mikä lintu lähtee pois ennen talvea?', 'su/kranich=(kurki) | !skjaere=(harakka) | w:talgoxe=(talitiainen)'),
  V(true, 'Moni muuttolintu syö hyönteisiä.'), V(true, 'Kurjet lentävät usein isona joukkona.'), V(false, 'Muuttolinnut palaavat jouluksi.'), V(false, 'Harakka lentää talveksi Afrikkaan.'));
add('G1-753',
  P('Kuka nukkuu koko talven?', 'forest creatures/hedgehog=(siili) | animals/moose=(hirvi) | animals/fox=(kettu)'),
  P('Kuka syö talvella puiden oksia?', 'animals/moose=(hirvi) | animals/bat=(lepakko) | forest creatures/hedgehog=(siili)'),
  P('Kuka kerää syksyllä ruokaa varastoon?', 'su/ekorre=(orava) | forest creatures/hedgehog=(siili) | animals/bat=(lepakko)'),
  P('Kuka kulkee talvella lumessa?', 'animals/fox=(kettu) | animals/bat=(lepakko) | forest creatures/hedgehog=(siili)'),
  V(true, 'Karhu on talven pesässään.'), V(true, 'Metsäjänis saa talveksi valkoisen turkin.'), V(false, 'Lepakko pyydystää talvella lumesta hyönteisiä.'), V(false, 'Hirvi nukkuu talven pesässä.'));

/* 3 Keho, aistit ja hyvät tavat */
add('G1-356',
  P('Ympyröi polvi.', 'body parts/knee=(polvi) | body parts/elbow=(kyynärpää) | body parts/foot=(jalkaterä)'),
  P('Ympyröi olkapää.', 'body parts/shoulder=(olkapää) | body parts/hand=(käsi) | body parts/knee=(polvi)'),
  P('Ympyröi kyynärpää.', 'body parts/elbow=(kyynärpää) | body parts/knee=(polvi) | body parts/ear=(korva)'),
  P('Ympyröi jalkaterä.', 'body parts/foot=(jalkaterä) | body parts/hand=(käsi) | body parts/elbow=(kyynärpää)'),
  V(true, 'Leuka on suun alapuolella.'), V(true, 'Kaula on pään ja olkapäiden välissä.'), V(false, 'Nilkka on kädessä.'), V(false, 'Kyynärpää on jalassa.'));
add('G1-357',
  P('Millä kuulet linnun laulun?', 'body parts/ear=(korvalla) | body parts/nose=(nenällä) | body parts/eye=(silmällä)'),
  P('Millä haistat pullan tuoksun?', 'body parts/nose=(nenällä) | body parts/tongue=(kielellä) | body parts/ear=(korvalla)'),
  P('Millä maistat, onko omena makea?', 'body parts/tongue=(kielellä) | body parts/eye=(silmällä) | body parts/ear=(korvalla)'),
  P('Millä tunnet, onko turkki pehmeä?', 'body parts/hand=(kädellä) | body parts/ear=(korvalla) | body parts/nose=(nenällä)'),
  V(true, 'Äänen voi kuulla, vaikka soittajaa ei näe.'), V(true, 'Iho tuntee, onko vesi lämmintä.'), V(false, 'Korva kertoo, minkä värinen pallo on.'), V(false, 'Kun suljet silmät, et voi haistaa.'));
add('G1-065',
  P('Istut kyykkyyn. Mikä taipuu?', 'body parts/knee=(polvi) | body parts/ear=(korva) | body parts/nose=(nenä)'),
  P('Viet lusikan suuhun. Mikä taipuu?', 'body parts/elbow=(kyynärpää) | body parts/knee=(polvi) | body parts/ear=(korva)'),
  V(true, 'Nivelessä kaksi luuta kohtaa toisensa.'), V(true, 'Kallo suojaa aivoja.'), V(false, 'Käsivarsi taipuu mistä kohdasta tahansa.'), V(false, 'Kylkiluut ovat jalassa.'));
add('G1-404',
  P('Kädet ovat likaiset. Mikä auttaa?', 'k:tvatta=(pesu saippualla) | k:hostut=(yskiminen) | c:hoppa=(hyppiminen)'),
  P('Sinua aivastuttaa. Mitä teet?', 'k:nysarm=(aivastan hihaan) | k:nysut=(aivastan ilmaan)'),
  P('Kummassa kuvassa poika aloittaa hampaiden pesun?', 'k:smorjtandkram=(poika panee tahnaa hammasharjaan) | k:tvatta=(poika pesee kädet saippualla)'),
  P('Mikä on jokaisella oma?', 'k:borsta=(hammasharja) | k:b5=(pihan keinu) | k:saga=(yhteinen satukirja)'),
  V(true, 'Kädet pestään vessassa käynnin jälkeen.'), V(true, 'Käsissä voi olla pöpöjä, vaikka niitä ei näe.'), V(false, 'Flunssassa on hyvä juoda kaverin kanssa samasta lasista.'), V(false, 'Riittää, että etuhampaat harjataan.'));
add('G1-067',
  P('Mikä saa sydämen lyömään nopeammin?', 'c:springa=(juokseminen) | k:sover=(nukkuminen) | k:saga=(kirjan kuunteleminen)'),
  P('On ilta, ja silmät painuvat kiinni. Mitä keho tarvitsee?', 'k:sover=(unta) | c:hoppa=(hyppimistä) | P:lunch=(lounasta)'),
  V(true, 'Koululainen tarvitsee unta noin kymmenen tuntia yössä.'), V(true, 'Aamupala antaa voimaa aamupäivään.'), V(false, 'Aikuinen tarvitsee enemmän unta kuin lapsi.'), V(false, 'Ulkoleikki ei ole liikkumista.'));

/* 4 Pimeä ja valo */
add('G1-758',
  P('Kumpi lapsi näkyy pimeässä paremmin?', 'su/barn-vast=(lapsi, jolla on heijastinliivi) | su/barn-morkt=(lapsi, jolla on tummat vaatteet)'),
  P('Kummassa kuvassa autoilija näkee heijastimen?', 'rf:lav=(se roikkuu alhaalla takin päällä) | rf:lomme=(se on taskussa)'),
  P('Mitä puet päälle, kun lähdet pimeällä ulos?', 'o:reflexvast=(heijastinliivin) | accessories/sunglasses=(aurinkolasit) | w:keps=(lippiksen)'),
  P('Mikä saa heijastimen loistamaan?', 'vehicles/car=(auton valot) | w:regnbage=(sateenkaari) | o:stjarnor=(tähdet)'),
  V(true, 'Aikuinenkin tarvitsee heijastimen.'), V(true, 'Heijastinta tarvitaan myös harmaana aamuna.'), V(false, 'Tummat vaatteet näkyvät pimeässä hyvin.'), V(false, 'Punainen takki riittää pimeällä tiellä.'));
add('G1-629',
  P('Kaappi on aivan pimeä. Mikä auttaa sinua näkemään sinne?', 'o:ficklampa=(taskulamppu) | toys/ball=(pallo) | w:horselkapor=(kuulosuojaimet)'),
  P('Mikä antaa valoa?', 'o:sol=(aurinko) | w:sten=(kivi) | classroom/book=(kirja)'),
  V(true, 'Silmä tarvitsee valoa.'), V(true, 'Kun ovi avataan, pimeään huoneeseen tulee valoa.'), V(false, 'Täysin pimeässä huoneessa näkee värit.'), V(false, 'Peili antaa valoa ilman lamppua.'));
add('G1-630',
  P('Minkä läpi näet parhaiten?', 'su/glas=(lasin) | classroom/book=(kirjan) | 2:planka=(laudan)'),
  P('Haluat pimentää ikkunan. Mikä pysäyttää valon?', 'P:lada=(pahvi) | su/glas=(lasi) | accessories/goggles=(uimalasit)'),
  P('Mikä päästää valoa läpi, vaikka se on kiinni?', 'around the house/window=(ikkuna) | w:dorr=(ovi) | classroom/book=(kirja)'),
  P('Valaiset esinettä taskulampulla. Minkä taakse tulee tumma varjo?', 'classroom/book=(kirjan) | su/glas=(lasin) | accessories/goggles=(uimalasien)'),
  V(true, 'Voipaperi päästää vähän valoa läpi.'), V(true, 'Verho tekee huoneesta hämärämmän.'), V(false, 'Seinä päästää läpi yhtä paljon valoa kuin ikkuna.'), V(false, 'Taskulampulla on hyvä osoittaa kaveria silmiin.'));
add('G2-689',
  P('Katso, missä aurinko on. Kummassa kuvassa varjo on oikealla paikalla?', '!sk_tre_v=(varjo on puun toisella puolella) | !skf_tre_v=(varjo on auringon puolella)'),
  P('Katso, missä aurinko on. Kummassa kuvassa lapsen varjo on oikealla paikalla?', '!sk_barn_h=(varjo on lapsen toisella puolella) | !skf_barn_h=(varjo on auringon puolella)'),
  V(true, 'Kun aurinko on takanasi, varjosi on edessäsi.'), V(true, 'Kun nalle viedään lähemmäs lamppua, varjo suurenee.'), V(false, 'Pimeässä huoneessa varjot ovat suurimpia.'), V(false, 'Ihmisen varjo on punainen, jos paita on punainen.'));
add('G1-636',
  P('Mikä valaisee päivällä pihan?', 'o:sol=(aurinko) | o:stjarnor=(tähdet) | o:manen=(kuu)'),
  P('Mikä on joskus pyöreä ja joskus kapea?', 'o:manen=(kuu) | o:sol=(aurinko) | o:stjarnor=(tähdet)'),
  V(true, 'Kuun voi joskus nähdä myös päivällä.'), V(true, 'Tähdet ovat taivaalla päivälläkin, vaikka emme näe niitä.'), V(false, 'Aurinko sammuu yöksi.'), V(false, 'Otavassa on kaksi tähteä.'));
add('G1-637',
  P('Milloin päivä on lyhin?', '6:hiver=(talvella) | 6:ete=(kesällä) | 6:automne=(syksyllä)'),
  P('Milloin on valoisaa vielä iltamyöhällä?', '6:ete=(kesällä) | 6:hiver=(talvella) | 6:automne=(syksyllä)'),
  V(true, 'Utsjoella aurinko ei nouse joulukuussa lainkaan.'), V(true, 'Talvella voi olla pimeää vielä, kun koulu alkaa.'), V(false, 'Kesäyö on Utsjoella pimeä.'), V(false, 'Talvella päivä on pidempi kuin kesällä.'));

/* 5 Tunnetaidot ja turvataidot: only safety steps, never what a child feels */
add('G1-838',
  P('Minkä pitää loppua?', 'k:knuffar=(samaa lasta tönitään joka päivä) | k:bygger=(lapset rakentavat yhdessä) | k:b5=(lapset keinuvat yhdessä)'),
  P('Joku kiusaa sinua joka päivä. Mitä teet?', 'k:berattar=(kerron aikuiselle) | k:knuffar=(tönin takaisin) | k:ensam=(pidän sen itselläni)'),
  V(true, 'Kun joku sanoo ”lopeta”, leikki loppuu.'), V(true, 'Koulun aikuisen pitää auttaa, kun jotakuta kiusataan.'), V(false, 'Kiusaamisesta kertominen on kantelua.'), V(false, 'Kiusattu on itse syyllinen.'));
add('G1-953',
  P('Et halua halata. Millä muulla tavalla voit tervehtiä?', 'k:vinkja=(vilkuttamalla) | su/situation-oma-umarmung=(halaamalla)'),
  P('Joku käskee pitää pahan salaisuuden. Mitä teet?', 'k:berattar=(kerron turvalliselle aikuiselle) | k:ensam=(pidän sen itselläni)'),
  V(true, 'Minä päätän omasta kehostani.'), V(true, 'Paikat uimapuvun alla ovat yksityisiä.'), V(false, 'Aikuista on pakko halata, jos hän pyytää.'), V(false, 'Lääkäri saa tutkia lapsen salaa muilta.'));
add('G1-651',
  P('Missä kuvassa lapsi sanoo: seis?', 'k:sagerstopp=(lapsi nostaa käden ja sanoo seis) | k:vinkja=(lapsi vilkuttaa) | k:skrattar=(lapsi nauraa)'),
  P('Pääsit pois pahasta tilanteesta. Mitä teet sitten?', 'k:berattar=(kerron aikuiselle) | k:ensam=(jään yksin) | k:sover=(menen nukkumaan)'),
  Q('Aikuinen ei ehdi kuunnella. Mitä teet?', 'Kerron toiselle aikuiselle. | Odotan ensi kesään. | Annan asian olla.'),
  Q('Mihin numeroon lapsi voi soittaa, kun jokin painaa mieltä?', '116 111 | 200 300 | 123 456'),
  V(true, 'Asiasta voi kertoa vielä kauan jälkeenpäin.'), V(true, 'Opettaja on aikuinen, jolle voi kertoa.'), V(false, 'Jos et pystynyt sanomaan ei, vika on sinun.'), V(false, 'Tutulle aikuiselle ei saa sanoa ei.'));
add('G1-041',
  P('Olet päässyt sisään ja olet yksin kotona. Mitä teet ovelle?', '!lukitseeoven=(lukitsen sen) | !oviauki=(jätän sen auki)'),
  P('Tulit kotiin. Miten töissä oleva aikuisesi saa tietää sen?', '!viesti=(lähetän viestin) | !syovalipalan=(syön välipalan) | !tekeelaksyt=(teen läksyt)'),
  V(true, 'Avainta ei näytetä vieraille.'), V(true, 'Vieraalle ei avata ovea, kun olet yksin.'), V(false, 'Avain on hyvä jättää oven ulkopuolelle.'), V(false, 'Vieraalle voi kertoa puhelimessa, että olet yksin.'));
add('G1-841',
  P('Mihin et koske ilman aikuista?', '6:medicament=(lääkkeeseen) | fruits/apple=(omenaan) | toys/ball=(palloon)'),
  P('Löydät pöydältä tabletteja. Mitä teet?', 'k:berattar=(kerron aikuiselle) | P:mellanmal=(syön ne välipalalla)'),
  V(true, 'Lääke voi näyttää karkilta.'), V(true, 'Toisen lääkettä ei oteta.'), V(false, 'Iso annos lääkettä parantaa nopeammin.'), V(false, 'Kaverin yskänlääkettä voi maistaa.'));
add('G1-896',
  P('Näytölle tulee jotakin outoa. Mitä teet ensin?', 'k:sk2=(käännän näytön alas) | k:sk1=(katson lisää)'),
  P('Käänsit näytön alaspäin. Mitä teet sitten?', 'k:sk3=(menen aikuisen luo) | k:ensam=(menen yksin nurkkaan)'),
  Q('Joku kysyy pelissä salasanaasi. Mitä teet?', 'En kerro sitä. | Kirjoitan sen. | Annan vihjeen.'),
  Q('Haluat ottaa kuvan kaverista. Mitä teet ensin?', 'Kysyn luvan. | Lähetän kuvan. | Kuvaan salaa.'),
  V(true, 'Se ei ole lapsen vika, jos näytölle tulee jotakin pahaa.'), V(true, 'Aikuiselta kysytään ennen pelin lataamista.'), V(false, 'Vieras netissä on yhtä tuttu kuin luokkakaveri.'), V(false, 'Kotiosoitteen voi kertoa vieraalle pelissä.'));

/* 6 Ruoka ja kouluruokailu */
add('G1-771',
  P('Mitä lautaselle otetaan eniten?', 'vegetables/broccoli=(kasviksia) | breakfast/fried_egg=(munaa) | su/schale-reis=(riisiä)'),
  P('Lautasella on perunaa ja salaattia. Mitä vielä puuttuu?', 'o:torsk=(kalaa) | su/schale-reis=(riisiä) | At the Supermarket/pasta=(makaronia)'),
  P('Mikä kuuluu samaan osaan kuin riisi ja makaroni?', 'vegetables/potato=(peruna) | vegetables/cabbage=(kaali) | o:torsk=(kala)'),
  P('Mikä juoma sopii lounaalla janoon?', 'o:glasvatten=(vesi) | tolkki:1=(limsa)'),
  V(true, 'Lihan tilalla voi olla papuja.'), V(true, 'Leipä sopii lounaalle.'), V(false, 'Peruna lasketaan lautasmallissa kasviksiin.'), V(false, 'Puolet lautasesta täytetään lihalla.'));
add('G1-855',
  P('Mistä ruisleivän matka alkaa?', 'su/roggen=(pellolta) | bakery/oven=(uunista) | w:affar=(kaupasta)'),
  P('Kuka paistaa leivän?', 'occupations/baker=(leipuri) | occupations/farmer=(viljelijä) | occupations/mechanic=(asentaja)'),
  V(true, 'Mylly jauhaa jyvät jauhoiksi.'), V(true, 'Moni ihminen tekee työtä leivän eteen.'), V(false, 'Jauhot tehdään valmiista leivästä.'), V(false, 'Ruis kasvaa puussa.'));
add('G1-751',
  P('Mitä kana antaa meille?', 'breakfast/boiled_egg=(munia) | P:mjolk=(maitoa) | !ull=(villaa)'),
  P('Mistä sukat neulotaan?', '!ull=(villasta) | breakfast/honey=(hunajasta) | breakfast/boiled_egg=(munasta)'),
  V(true, 'Juusto tehdään maidosta.'), V(true, 'Mehiläinen tekee hunajaa.'), V(false, 'Voi tehdään munista.'), V(false, 'Lampaan villa ei kasva takaisin.'));
add('G1-954',
  P('Välipalalla on leipää ja juustoa. Mikä kasvis sopii mukaan?', 'vegetables/cucumber=(kurkku) | bakery/bun=(pulla) | 2:brod=(toinen leipä)'),
  P('Mikä pitää nälän poissa pisimpään?', '2:brod=(leipä) | At the Supermarket/candy=(karkki) | tolkki:1=(limsa)'),
  V(true, 'Vesi sopii hyvin janoon.'), V(true, 'Hedelmä käy välipalaksi.'), V(false, 'Karkki on hyvä välipala joka päivälle.'), V(false, 'Kaksi omenaa on kaksi eri ruokaryhmää.'));
add('G1-834',
  P('Lapsi on allerginen maidolle. Mitä hän ei voi syödä?', '1:yaourt=(jogurttia) | fruits/apple=(omenaa) | vegetables/potato=(perunaa)'),
  P('Kaveri syö, ja hänen on vaikea hengittää. Mitä teet?', 'k:berattar=(kerron heti aikuiselle) | c:hoppa=(jatkan leikkiä) | k:hostut=(yskin itsekin)'),
  V(true, 'Allergiaa ei valita itse.'), V(true, 'Allergiselle pienikin pala voi olla vaarallinen.'), V(false, 'Allergia tarttuu kaverista.'), V(false, 'Allerginen saa juhlissa syödä vähän pähkinöitä.'));
add('G1-973',
  P('Mitä teet ennen kuin otat ruokaa?', 'k:tvatta=(pesen kädet) | c:springa=(juoksen salin ympäri) | k:sover=(nukun)'),
  P('Olet syönyt. Mitä teet sitten?', '!vieastiat=(vien astiat) | 6:parlenttous=(huudan muiden päälle) | k:kastar=(heittelen tavaroita)'),
  V(true, 'Uutta ruokaa voi maistaa vähän.'), V(true, 'Ruokaa otetaan sen verran kuin jaksaa syödä.'), V(false, 'Jonossa saa ohittaa muut, kun on nälkä.'), V(false, 'Kouluruokalassa likainen lautanen jätetään pöytään.'));

/* 7 Talvi, sää ja jää (from here on a few words too) */
add('G1-362',
  P('Mikä merkki tarkoittaa vesisadetta?', 'weather/rainy=(vesisade) | weather/sunny=(aurinko) | weather/snowflake=(lumisade)'),
  P('Mikä merkki tarkoittaa ukkosta?', 'weather/thunderstorm=(ukkonen) | weather/cloud=(pilvi) | weather/rainbow=(sateenkaari)'),
  V(true, 'Ennuste kertoo, millainen sää voi olla huomenna.'), V(true, 'Pakkasella on alle nolla astetta.'), V(false, 'Lunta sataa, kun on kaksikymmentä astetta lämmintä.'), V(false, 'Sää pysyy samanlaisena koko talven.'));
add('G1-042',
  P('Mikä puetaan ensin?', '!kerrasto=(alusasu) | w:overall=(haalari) | w:vinterskor=(talvikengät)'),
  P('Mikä puetaan pakkasella päällimmäiseksi?', 'w:overall=(haalari) | !kerrasto=(alusasu) | clothing/t-shirt=(t-paita)'),
  V(true, 'Ilma vaatekerrosten välissä pitää lämpimänä.'), V(true, 'Palelevaa poskea lämmitetään lämpimällä kädellä.'), V(false, 'Palelevaa poskea hierotaan lumella.'), V(false, 'Märät lapaset pitävät kädet lämpiminä.'));
add('G1-019',
  P('Miten jäälle mennään?', '!jaakanssa=(aikuisen kanssa) | !jaayksin=(yksin)'),
  Q('Missä kohdassa jää on heikkoa?', 'sillan alla | luistinradalla | jäähallissa'),
  Q('Kuka päättää, voiko jäälle mennä?', 'oma aikuinen | rohkein kaveri | pikkusisko'),
  Q('Kaveri putosi jäihin. Mitä teet?', 'Soitan 112. | Menen perään. | Lähden kotiin.'),
  V(true, 'Virtaavan veden päällä jää on heikkoa.'), V(true, 'Keväällä jää haurastuu.'), V(false, 'Lumi jään päällä kertoo, että jää kestää.'), V(false, 'Kun jäällä on jälkiä, sinne voi mennä yksin.'));
add('G2-595',
  P('Missä jääpala ei sula?', '6:g-congel=(pakastimessa) | 6:g-main=(kädessä) | 6:g-radiateur=(patterin vieressä)'),
  P('Mikä jääpala sulaa nopeimmin?', '6:g-radiateur=(patterin vieressä oleva) | 6:g-frigo=(jääkaapissa oleva) | 6:g-congel=(pakastimessa oleva)'),
  V(true, 'Kun jää sulaa, siitä tulee vettä.'), V(true, 'Reilussa kokeessa jääpalat ovat yhtä isoja.'), V(false, 'Jääpala on lämpimämpi kuin käsi.'), V(false, 'Jääpala sulaa lapasessa nopeammin kuin patterilla.'));
add('G1-772',
  P('Kenen jälki tämä on?', 'animals/moose=(hirven) | animals/fox=(ketun) | su/ekorre=(oravan)', '!spelg'),
  P('Kenen jälki tämä on?', '!skjaere=(harakan) | 3:vithare=(jäniksen) | animals/fox=(ketun)', '!spskjaere'),
  V(true, 'Jänis liikkuu lumessa hyppimällä.'), V(true, 'Jäljestä voi nähdä, mihin suuntaan eläin meni.'), V(false, 'Ketulla on sorkat.'), V(false, 'Kaikkien lintujen jäljet ovat yhtä isoja.'));
add('G1-957',
  P('Mikä lintu on punatulkku?', 'w:domherre=(punatulkku) | w:talgoxe=(talitiainen) | !varis=(varis)'),
  P('Mikä on hyvää ruokaa linnuille?', 'su/sonnenblumenkerne=(auringonkukansiemenet) | w:chips=(sipsit) | At the Supermarket/candy=(karkit)'),
  V(true, 'Ruokintapaikka pidetään puhtaana.'), V(true, 'Kun ruokinta alkaa, sitä jatketaan kevääseen.'), V(false, 'Suolainen ruoka on linnuille terveellistä.'), V(false, 'Talitiainen nukkuu koko talven.'));

/* 8 Arjen tekniikka ja keksinnöt */
add('G1-013',
  P('Minkä avulla ovi kääntyy auki?', 'w:gangjarn=(saranan) | w:jackzip=(vetoketjun) | w:kuggar=(hammasrattaiden)'),
  P('Mikä sulkee takin edestä?', 'w:jackzip=(vetoketju) | w:gangjarn=(sarana) | around the house/lock=(lukko)'),
  V(true, 'Lukko aukeaa oikealla avaimella.'), V(true, 'Vetoketjussa on pieniä hampaita.'), V(false, 'Sarana avataan avaimella.'), V(false, 'Lukko aukeaa millä avaimella tahansa.'));
add('G1-898',
  P('Mikä on pehmeä?', '!bomull=pumpuli | w:sten=kivi | !nokkel=avain'),
  P('Mikä on karhea?', '!sandpapir=hiomapaperi | su/glas=lasi | 2:isbit=jääpala'),
  V(true, 'Sama esine voi olla kova ja sileä.'), V(true, 'Männyn kuori tuntuu karhealta.'), V(false, 'Pehmeä ja sileä tarkoittavat samaa.'), V(false, 'Peili tuntuu karhealta.'));
add('G1-364',
  P('Mikä on metallia?', '!nokkel=avain | w:kasse=muovikassi | !avis=sanomalehti'),
  P('Mikä on lasia?', 'w:glasburk=purkki | P:lada=laatikko | !avis=sanomalehti'),
  P('Mikä kuuluu biojätteeseen?', '!epleskrott=omenankota | w:konserv=säilykepurkki | w:kasse=muovikassi'),
  P('Mikä on pahvia?', 'P:lada=laatikko | w:konserv=säilykepurkki | w:glasburk=lasipurkki'),
  V(true, 'Vanhasta paperista voi tehdä uutta paperia.'), V(true, 'Metalliroska voi muuttua uudeksi tavaraksi.'), V(false, 'Lasi ja ruoantähteet kuuluvat samaan astiaan.'), V(false, 'Muovi muuttuu metsässä mullaksi viikossa.'));
add('G1-012',
  P('Minkä panttikone ottaa vastaan?', 'tolkki:1=tölkin | !epleskrott=omenankodan | P:lada=laatikon'),
  Q('Mitä saat, kun palautat pulloja?', 'rahaa | leluja | uuden pullon'),
  V(true, 'Merkki pullon kyljessä kertoo pantin.'), V(true, 'Palautettu tölkki käytetään uudelleen metallina.'), V(false, 'Hillopurkista saa pantin.'), V(false, 'Pantti on kaupan antama lahja.'));
add('G1-626',
  P('Rummun päällä on riisiä. Mitä näet, kun rumpua lyödään?', '!ristromme=(riisi hyppii) | su/schale-reis=(riisi pysyy paikallaan)'),
  P('Hyräilet hiljaa. Missä tunnet värinän?', 'body parts/neck=(kaulassa) | body parts/knee=(polvessa) | body parts/foot=(jalkaterässä)'),
  V(true, 'Kun otat soivasta triangelista kiinni, ääni loppuu.'), V(true, 'Ääni syntyy, kun jokin värähtelee.'), V(false, 'Paikallaan oleva kuminauha soi.'), V(false, 'Kurkku on aivan liikkumatta, kun laulat.'));
add('G1-628',
  P('Milloin purkkipuhelimella kuulee parhaiten?', '2:burkspant=(kun naru on kireällä) | 2:burkslak=(kun naru on löysällä) | 2:burkstol=(kun naru nojaa tuoliin)'),
  P('Mikä yhdistää purkkipuhelimen purkit?', 'w:snore=(naru) | w:tejp=(teippi) | w:korkar=(korkit)'),
  V(true, 'Toinen puhuu ja toinen kuuntelee.'), V(true, 'Ääni kulkee purkista toiseen värinänä.'), V(false, 'Purkkipuhelin tarvitsee akun.'), V(false, 'Kuulet parhaiten, kun puristat narua kädessä.'));

/* 9 Vesi */
add('G1-899',
  P('Mikä kuva näyttää puron?', 'c:back=(puro) | c:sjo=(järvi) | c:hav=(meri)'),
  P('Mikä kuva näyttää järven?', 'c:sjo=(järvi) | c:back=(puro) | c:hav=(meri)'),
  P('Mikä kuva näyttää meren?', 'c:hav=(meri) | c:sjo=(järvi) | c:back=(puro)'),
  Q('Missä vesi on suolaista?', 'meressä | järvessä | purossa'),
  V(true, 'Joen vesi virtaa mereen tai järveen.'), V(true, 'Puro on kapeampi kuin joki.'), V(false, 'Lätäkkö on syvempi kuin järvi.'), V(false, 'Järvessä vesi virtaa ylämäkeen.'));
add('G1-399',
  P('Mikä uppoaa veteen?', 'w:sten=kivi | w:korkar=korkit | 2:planka=lauta'),
  P('Mikä kelluu vedessä?', 'toys/ball=pallo | !nokkel=avain | w:sten=kivi'),
  P('Mikä kelluu vedessä?', 'w:korkar=korkit | 2:spikar=naulat | !mutter=mutteri'),
  P('Mikä uppoaa veteen?', 'classroom/scissors=sakset | w:pinnar=tikut | toys/ball=pallo'),
  V(true, 'Ensin arvataan ja sitten kokeillaan.'), V(true, 'Pallo kelluu, koska siinä on ilmaa.'), V(false, 'Väärä arvaus pilaa kokeen.'), V(false, 'Naula kelluu, koska se on pieni.'));
add('G1-408',
  Q('Järvessä on iso puinen tukki. Mitä se tekee?', 'Se kelluu. | Se uppoaa. | Se sulaa.'),
  Q('Pudotat pienen kolikon altaaseen. Mitä se tekee?', 'Se uppoaa. | Se kelluu. | Se kasvaa.'),
  V(true, 'Painava laiva voi kellua.'), V(true, 'Vaaka näyttää, kumpi on painavampi.'), V(false, 'Vaaka näyttää, kelluuko esine.'), V(false, 'Kivi kelluu, jos se on pyöreä.'));

/* 10 Lemmikit ja maatilan eläimet */
add('G1-201',
  P('Kuka on lintu?', 'birds/penguin=(pingviini) | animals/bat=(lepakko) | insects and bugs/butterfly=(perhonen)'),
  P('Kenellä on suomut?', 'reptiles and Amphibians/cobra=käärmeellä | animals/dog=koiralla | animals/rabbit=kanilla'),
  P('Kenellä on höyhenet?', 'farm animals/duck=ankalla | animals/horse=hevosella | o:torsk=turskalla'),
  P('Kenellä on karvaa?', 'su/ekorre=oravalla | reptiles and Amphibians/turtle=kilpikonnalla | birds/parrot=papukaijalla'),
  V(true, 'Koiranpentu juo emon maitoa.'), V(true, 'Kana on lintu.'), V(false, 'Käärme on nisäkäs.'), V(false, 'Perhonen on lintu.'));
add('G1-761',
  P('Mitä kani tarvitsee joka päivä?', 'w:vattenskal=(vettä) | At the Supermarket/candy=(karkkia) | toys/kite=(leijan)'),
  Q('Lemmikki on sairas. Kuka auttaa?', 'eläinlääkäri | hammaslääkäri | kampaaja'),
  V(true, 'Kissa haluaa välillä olla rauhassa.'), V(true, 'Lemmikki tarvitsee hoitoa myös lomalla.'), V(false, 'Suklaa on hyvä herkku koiralle.'), V(false, 'Lemmikki hoitaa itse itsensä.'));
add('G1-768',
  P('Mikä koira haluaa sinun menevän pois?', 'su/hund-knurrt=(murahteleva koira) | su/hund-freut-sich=(iloinen koira)'),
  P('Mikä kissa viihtyy sylissä?', 'su/katze-schnurrt=(kehräävä kissa) | su/katze-faucht=(sähisevä kissa)'),
  V(true, 'Ennen silittämistä kysytään omistajalta lupa.'), V(true, 'Koiran luota kävellään rauhallisesti pois.'), V(false, 'Syövää koiraa on hyvä silittää.'), V(false, 'Koiraa kutsutaan huutamalla ja juoksemalla.'));
add('G1-014',
  P('Kuka on lehmän poikanen?', 'farm animals/calf=(vasikka) | farm animals/lamb=(karitsa) | farm animals/chick=(tipu)'),
  P('Kuka on hevosen poikanen?', 'w:fol=(varsa) | w:kulting=(porsas) | farm animals/calf=(vasikka)'),
  P('Kuka on kanan poikanen?', 'farm animals/chick=(tipu) | farm animals/lamb=(karitsa) | w:fol=(varsa)'),
  P('Kuka on lampaan poikanen?', 'farm animals/lamb=(karitsa) | farm animals/chick=(tipu) | w:kulting=(porsas)'),
  V(true, 'Porsas kasvaa isoksi siaksi.'), V(true, 'Vasikka juo lehmän maitoa.'), V(false, 'Sonni antaa maitoa.'), V(false, 'Karitsasta kasvaa vuohi.'));

/* 11 Kevät */
add('G1-765',
  P('Mikä kukka on leskenlehti?', 'su/tussilago=(keltainen) | su/blasippa=(sininen) | su/vitsippa=(valkoinen)'),
  P('Mikä on kevään merkki?', 'w:knoppkvist=(silmut oksassa) | su/kantarell=(sieni metsässä) | su/luciatag=(Lucia-kulkue)'),
  V(true, 'Sinivuokko kukkii keväällä.'), V(true, 'Valkovuokko on myrkyllinen.'), V(false, 'Leskenlehti kukkii keskellä talvea.'), V(false, 'Sinivuokon kukka on keltainen.'));
add('G1-376',
  P('Mikä osa imee vettä mullasta?', '!plante:rot=juuri | !plante:blomst=kukka | !plante:blad=lehti'),
  P('Mitä pitkin vesi nousee kukkaan?', '!plante:stengel=varsi | !plante:rot=juuri | !plante:fro=siemen'),
  P('Mikä osa kerää valoa?', '!plante:blad=lehti | !plante:rot=juuri | !plante:fro=siemen'),
  P('Mitä kylvetään multaan?', '!plante:fro=siemen | !plante:blad=lehti | !plante:blomst=kukka'),
  V(true, 'Kimalainen hakee kukasta ruokaa.'), V(true, 'Porkkana on kasvin juuri.'), V(false, 'Juuri on kasvin ylin osa.'), V(false, 'Kasvi kasvaa parhaiten pimeässä.'));
add('G1-955',
  P('Mitä ruukkuun pannaan ensin?', '!multaruukku=(multaa) | !siemenruukku=(siemen) | 1:arrosoir=(vettä)'),
  P('Siemen on mullassa. Mitä se tarvitsee?', '1:arrosoir=(vettä) | w:sten=(kiven) | At the Supermarket/candy=(karkin)'),
  V(true, 'Taimi kasvaa kohti valoa.'), V(true, 'Kylväjä joutuu odottamaan monta päivää.'), V(false, 'Siemenestä tulee kukka yhdessä yössä.'), V(false, 'Siemen haudataan ruukun pohjaan.'));
add('G1-390',
  P('Mikä tästä lopulta tulee?', 'insects and bugs/butterfly=(perhonen) | insects and bugs/bee=(mehiläinen) | insects and bugs/spider=(hämähäkki)', 'insects and bugs/caterpillar'),
  P('Mitä perhosen munasta tulee ensin?', 'P:larv=(toukka) | P:puppa=(kotelo) | P:fjaril=(perhonen)'),
  V(true, 'Toukka syö paljon ja kasvaa.'), V(true, 'Kotelo on hetken aivan hiljaa.'), V(false, 'Toukka lentää kukasta kukkaan.'), V(false, 'Kotelo on kuollut toukka.'));
add('G1-389',
  Q('Missä sammakon kutu on?', 'vedessä | puussa | lumessa'),
  Q('Mitä kudusta tulee ensin?', 'nuijapäitä | isoja sammakoita | kaloja'),
  V(true, 'Nuijapäällä on pyrstö.'), V(true, 'Kutu näyttää hyytelöltä.'), V(false, 'Nuijapää hyppii ruohikossa.'), V(false, 'Sammakko syöttää poikasille maitoa.'));
add('G1-202',
  P('Kuka elää meressä?', 'o:torsk=turska | su/ekorre=orava | farm animals/hen=kana'),
  P('Kuka syö ruohoa?', 'farm animals/cow=lehmä | animals/wolf=susi | animals/fox=kettu'),
  V(true, 'Eläin tarvitsee ruokaa, vettä ja suojaa.'), V(true, 'Sammakko voi olla vedessä ja maalla.'), V(false, 'Susi elää heinällä.'), V(false, 'Norsu syö lihaa.'));

/* 12 Pihakartta ja lähiympäristö */
add('G1-852',
  P('Mikä nuoli osoittaa oikealle?', 'nuoli:h=(oikealle) | nuoli:v=(vasemmalle) | nuoli:o=(ylös)'),
  P('Mikä nuoli osoittaa vasemmalle?', 'nuoli:v=(vasemmalle) | nuoli:h=(oikealle) | nuoli:a=(alas)'),
  V(true, 'Luokan kartta näyttää, mikä on ikkunan vieressä.'), V(true, 'Kun käännyt ympäri, takana ollut seinä on edessäsi.'), V(false, 'Luokan kartalla pöytä on yhtä iso kuin oikea pöytä.'), V(false, 'Kartan vasen puoli on paperin oikeassa reunassa.'));
add('G1-379',
  P('Katso selitystä. Mikä merkki tarkoittaa penkkiä?', 'kt:benk=(penkki) | kt:tre=(puu) | kt:bru=(silta)', 'kf:1'),
  P('Katso selitystä. Mikä merkki tarkoittaa siltaa?', 'kt:bru=(silta) | kt:busk=(pensas) | kt:benk=(penkki)', 'kf:1'),
  Q('Kartan kulmassa on laatikko. Mitä se kertoo?', 'mitä kuvat tarkoittavat | mitä kello on | kuka kartan osti'),
  Q('Mistä suunnasta kartta näyttää paikan?', 'ylhäältä | sivulta | alhaalta'),
  V(true, 'Kartta on pienempi kuin paikka, jota se esittää.'), V(true, 'Merkki tarkoittaa samaa joka kohdassa karttaa.'), V(false, 'Kartasta näkee, kuka talossa asuu.'), V(false, 'Kartalle piirretään linnut lentämään.'));
add('G1-529',
  P('Aloita lipusta. Kulje kaksi ruutua ylös ja yksi oikealle. Mikä reitti se on?', 'rute:oo.h=(kaksi ylös, yksi oikealle) | rute:o.hh=(yksi ylös, kaksi oikealle) | rute:oo.v=(kaksi ylös, yksi vasemmalle)'),
  P('Aloita lipusta. Kulje yksi ruutu ylös ja kaksi vasemmalle. Mikä reitti se on?', 'rute:o.vv=(yksi ylös, kaksi vasemmalle) | rute:o.hh=(yksi ylös, kaksi oikealle) | rute:oo.v=(kaksi ylös, yksi vasemmalle)'),
  V(true, 'Ohjeessa sanotaan suunta ja ruutujen määrä.'), V(true, 'Nuoli voi kertoa, mihin suuntaan mennään.'), V(false, 'Lähtöruutu on ensimmäinen askel.'), V(false, 'Yksi ruutu oikealle on sama kuin yksi ruutu ylös.'));
add('G2-687',
  P('Kuka sammuttaa tulipalon?', 'occupations/firefighter=(pelastaja) | occupations/librarian=(kirjastonhoitaja) | occupations/cook=(kokki)'),
  P('Kuka auttaa löytämään hyvän kirjan?', 'occupations/librarian=(kirjastonhoitaja) | occupations/cook=(kokki) | occupations/mechanic=(asentaja)'),
  V(true, 'Vahtimestari pitää huolta koulun tiloista.'), V(true, 'Moni ihminen on työssä myös yöllä.'), V(false, 'Leipuri korjaa autoja.'), V(false, 'Kirjaston kirjat pitää ostaa.'));
add('G1-661',
  P('Miten pidämme puistosta huolta?', '!ruskpose=(keräämme roskia) | !tagging=(piirrämme penkkiin) | !knekkgrein=(katkomme oksia)'),
  Q('Maassa on lasinsiruja. Mitä teet?', 'Kerron aikuiselle. | Kerään ne käsin. | Potkin ne pois.'),
  V(true, 'Siivouksen jälkeen pestään kädet.'), V(true, 'Lapsikin voi pitää paikoista huolta.'), V(false, 'Linnunpesä pannaan roskasäkkiin.'), V(false, 'Puistoa saa sotkea, koska se ei ole oma piha.'));

/* the parts the teacher watches: rubrics/fi.json */
const WRITE = {
  'G1-777': [{ id: 'suojatie', prompt: 'Kulje kartan mukaan ”koululle”. Matkalla on suojatie. Näytä ja kerro, mitä teet sen kohdalla.' }, { id: 'valot', prompt: 'Kulje kartan mukaan ”koululle”. Matkalla on liikennevalot. Näytä ja kerro, mitä teet niiden kohdalla.' }],
  'G1-403': [{ id: 'ruoka', prompt: 'Kohta syödään. Pese kädet ja kerro, mitä teet.' }, { id: 'ulkoa', prompt: 'Tulet ulkoa, ja kädet ovat mullassa. Pese kädet ja kerro, mitä teet.' }],
  'G1-642': [{ id: 'tikut', prompt: 'Rakenna pieni lautta tikuista. Kokeile sitä ja kerro.' }, { id: 'korkit', prompt: 'Rakenna pieni lautta korkeista. Kokeile sitä ja kerro.' }],
  'G1-657': [{ id: 'koulu', prompt: 'Esitä kaksi kysymystä vanhan ajan koulusta. Kerro sitten, mitä sait tietää.' }, { id: 'leikki', prompt: 'Esitä kaksi kysymystä vanhan ajan leikeistä. Kerro sitten, mitä sait tietää.' }],
  'G1-978': [{ id: 'elain', prompt: 'Istumme piirissä. Kysymys on: voiko eläin olla onnellinen? Kerro, mitä ajattelet ja miksi.' }, { id: 'peli', prompt: 'Istumme piirissä. Kysymys on: onko voittaminen tärkeää? Kerro, mitä ajattelet ja miksi.' }],
};
Object.assign(T, require('./_fi-units-world-1-checks-data-yht.js')({ V, P, Q }));
module.exports = { T, WRITE };
