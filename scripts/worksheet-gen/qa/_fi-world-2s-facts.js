/**
 * _fi-world-2s-facts.js: the facts of batch fi-world-2s, apart from the banks. FACTS: [page]['kind|heading'][question] = 'right~wrong/wrong' ('a|b' = both can be
 * right, on different copies), read one by one by the author on 2026-12-24 and 25 against stage-p/fi/world-2s/SOURCES.md; SEQ: the order of things (one of the
 * lists); PLACE: where the letter of a thing stands in the big drawing. A question that is not here fails the gate: nobody has read it.
 */
'use strict';
const FACTS = {
 "G3-712": {
  "sort|Onko kasvi aikuista korkeampi vai matalampi? Rastita.": {
   "kuusi #tanne": "korkeampi~matalampi",
   "mänty #tall": "korkeampi~matalampi",
   "sinivuokko #blasippa": "matalampi~korkeampi",
   "koivu #bjork": "korkeampi~matalampi",
   "sammal #mossa": "matalampi~korkeampi",
   "tammi #ek": "korkeampi~matalampi",
   "mustikka #blabarsris": "matalampi~korkeampi",
   "puolukka #fi2s-ox2-lingon": "matalampi~korkeampi"
  },
  "match|Missä kerroksessa eläin on? Yhdistä.": {
   "Jänis syö mustikan varpuja. #hare": "kenttäkerros",
   "Orava tekee pesän kuusen latvaan. #ekorre": "puukerros",
   "Lintu piiloutuu katajapensaaseen. #talgoxe-holk": "pensaskerros",
   "Harakka rakentaa pesän korkeaan koivuun. #birds 2/magpie": "puukerros",
   "Myyrä kaivaa käytävän sammalen alle. #fi2s-on2-veldmuis": "pohjakerros",
   "Kimalainen lentää mustikan kukkaan. #humla-ovan": "kenttäkerros",
   "Käpytikka hakkaa korkean männyn runkoa. #birds 2/woodpecker": "puukerros",
   "Hirvi syö nuoren pihlajan oksia. #fi2s-om-hirvi": "pensaskerros",
   "Käki kukkuu puun latvassa. #kuckuck": "puukerros",
   "Muurahainen kulkee sammalen seassa. #insects and bugs/ant": "pohjakerros",
   "Perhonen istuu kanervan kukassa. #nokkosperhonen": "kenttäkerros",
   "Etana ryömii märällä sammalella. #snigel": "pohjakerros"
  },
  "ask|Mikä kerros se on? Rastita.": {
   "Mänty on 20 metriä korkea. Mihin kerrokseen se kuuluu?": "puukerros~pensaskerros/pohjakerros",
   "Puolukan varpu ulottuu nilkkaan. Mihin kerrokseen se kuuluu?": "kenttäkerros~puukerros/pensaskerros",
   "Sammal peittää kiven kuin matto. Mihin kerrokseen se kuuluu?": "pohjakerros~pensaskerros/kenttäkerros",
   "Pihlajan taimi on opettajan pituinen. Mihin kerrokseen se kuuluu nyt?": "pensaskerros~puukerros/pohjakerros",
   "Kataja on tiheä ja aikuisen korkuinen. Mihin kerrokseen se kuuluu?": "pensaskerros~kenttäkerros/pohjakerros"
  }
 },
 "G2-016": {
  "match|Mikä marja se on? Yhdistä.": {
   "#fi2s-ox2-hallon": "vadelma",
   "#fi2s-om-lakka": "lakka",
   "#fi2s-om-karpalo": "karpalo",
   "#fi2s-ox2-lingon": "puolukka",
   "#blabarsris": "mustikka"
  },
  "pick|Yksi on myrkyllinen. Mihin et koske? Rastita.": {
   "vadelma #fi2s-ox2-hallon": "ei",
   "sudenmarja #fi2s-om-sudenmarja": "kyllä",
   "mustikka #blabarsris": "ei",
   "lakka #fi2s-om-lakka": "ei",
   "puolukka #fi2s-ox2-lingon": "ei",
   "kielo #fi2s-ox2-liljekonvalj": "kyllä"
  },
  "match|Missä marja kasvaa? Millainen kasvi on? Yhdistä.": {
   "puolukka #fi2s-ox2-lingon": "Lehdet ovat paksut ja vihreät myös talvella",
   "mustikka #blabarsris": "Matala varpu metsässä",
   "lakka #fi2s-om-lakka": "Yksi oranssi marja varren päässä suolla",
   "vadelma #fi2s-ox2-hallon": "Korkeat varret, joissa on pieniä piikkejä",
   "karpalo #fi2s-om-karpalo": "Punaiset marjat makaavat suon sammalen päällä"
  },
  "pick|Kaksi on myrkyllisiä. Rastita ne.": {
   "mustikka #blabarsris": "ei",
   "sudenmarja #fi2s-om-sudenmarja": "kyllä",
   "vadelma #fi2s-ox2-hallon": "ei",
   "kielo #fi2s-ox2-liljekonvalj": "kyllä",
   "lakka #fi2s-om-lakka": "ei",
   "puolukka #fi2s-ox2-lingon": "ei"
  },
  "ask|Lue vihje. Mikä marja se on? Rastita.": {
   "Marja on hapan ja punainen. Se makaa suon sammalen päällä.": "karpalo~vadelma/lakka",
   "Marja koostuu monesta pienestä pallosta. Varressa on piikkejä.": "vadelma~puolukka/mustikka",
   "Marja on ensin punainen ja kypsänä oranssi. Se kasvaa suolla.": "lakka~karpalo/vadelma",
   "Marja on punainen. Kasvin lehdet pysyvät vihreinä koko talven.": "puolukka~vadelma/mustikka",
   "Marja on sininen, ja se värjää sormet ja kielen.": "mustikka~karpalo/puolukka"
  }
 },
 "G2-742": {
  "ask|Mikä kuvista se on? Lue vihje ja rastita.": {
   "Se on ohut ja vihreä, ja sen reunassa on pieniä hampaita.": "koivun lehti~etana/hämähäkki/männyn käpy/muurahaispesä/puolukka/kuusen käpy/tatti/mustikka/sammal",
   "Pienet ahkerat eläimet ovat koonneet sen neulasista.": "muurahaispesä~tatti/mustikka/hämähäkki/puolukka/kuusen käpy/etana/männyn käpy/sammal/koivun lehti",
   "Sillä on lakki ja jalka, mutta se ei ole kasvi.": "tatti~muurahaispesä/hämähäkki/sammal/koivun lehti/mustikka/männyn käpy/etana/puolukka/kuusen käpy",
   "Se on matala varpu, jossa on sinisiä marjoja.": "mustikka~koivun lehti/kuusen käpy/tatti/etana/muurahaispesä/männyn käpy/hämähäkki/sammal/puolukka",
   "Sillä on kahdeksan jalkaa, ja se kutoo verkon.": "hämähäkki~puolukka/kuusen käpy/sammal/männyn käpy/mustikka/koivun lehti/etana/tatti/muurahaispesä",
   "Sen marjat ovat punaisia ja lehdet kiiltäviä.": "puolukka~etana/koivun lehti/muurahaispesä/mustikka/sammal/männyn käpy/tatti/kuusen käpy/hämähäkki",
   "Se on vihreä ja pehmeä ja peittää kiviä.": "sammal~männyn käpy/puolukka/muurahaispesä/mustikka/kuusen käpy/etana/tatti/hämähäkki/koivun lehti",
   "Se liikkuu hitaasti ja jättää limaisen jäljen.": "etana~koivun lehti/mustikka/männyn käpy/kuusen käpy/tatti/sammal/hämähäkki/muurahaispesä/puolukka"
  },
  "ask|Mieti ja rastita.": {
   "Kuusen alla on kasa kävyn suomuja. Mitä se kertoo?": "Joku on syönyt siemeniä.~Kuusi on sairas./Etana nukkui siinä.",
   "Miten tatti ja sammal eroavat toisistaan?": "Tatti on sieni, ei kasvi.~Sammal on aina tattia korkeampi./Tatti ei kasva metsässä.",
   "Ette nähneet tänään yhtään muurahaista. Mitä tiedätte varmasti?": "Emme nähneet niitä tänään.~Niitä ei ole täällä./Ne ovat muuttaneet.",
   "Miksi etana on hellepäivänä märän lehden alla?": "Siellä se ei kuivu.~Siellä on kuumaa./Siellä on valoisaa.",
   "Mitä samaa on hämähäkissä ja muurahaisessa?": "Molemmilla on jalat.~Molemmat kutovat verkkoja puiden väliin./Molemmilla on siivet."
  }
 },
 "G2-017": {
  "match|Kuka täällä on käynyt? Yhdistä.": {
   "#fi2s-ox2-kotthack": "tikka",
   "#fi2s-ox2-harplutt": "jänis",
   "#fi2s-ox2-bavertrad": "majava",
   "#fi2s-ox2-kottmus": "hiiri",
   "#fi2s-ox2-kottekorre": "orava",
   "#fi2s-ox2-algplutt": "hirvi"
  },
  "match|Lue. Kuka jätti jäljen? Yhdistä.": {
   "Kasassa on isoja, soikeita papanoita. #fi2s-ox2-algplutt": "hirvi",
   "Käpy on jyrsitty sileäksi. #fi2s-ox2-kottmus": "hiiri",
   "Kasassa on pieniä, pyöreitä papanoita. #fi2s-ox2-harplutt": "jänis",
   "Puu on jyrsitty kapeaksi keskeltä. #fi2s-ox2-bavertrad": "majava",
   "Käpy on hakattu rikki. #fi2s-ox2-kotthack": "tikka",
   "Käpy on repaleinen. #fi2s-ox2-kottekorre": "orava"
  },
  "ask|Kuka täällä on käynyt? Rastita.": {
   "Kuusen alla on repaleinen käpy ja kasa irti revittyjä suomuja.": "orava~hirvi/majava",
   "Käpy on tiukasti puun raossa. Kuka sen laittoi siihen?": "tikka~orava/jänis",
   "Lumessa on kasa pyöreitä papanoita. Pajun oksat on purtu poikki.": "jänis~hiiri/orava",
   "Oja on täynnä vettä, ja rannalla on kaatunut puu. Kanto on terävä kuin kynä.": "majava~hirvi/tikka",
   "Kannon kolossa on käpy, joka on jyrsitty sileäksi.": "hiiri~tikka/jänis"
  }
 },
 "G2-698": {
  "sort|Syökö eläin enemmän kasveja vai eläimiä? Rastita.": {
   "ilves #gaupe": "eläimiä~kasveja",
   "jänis #hare": "kasveja~eläimiä",
   "susi #forest creatures/wolf": "eläimiä~kasveja",
   "pöllö #forest creatures/owl": "eläimiä~kasveja",
   "hämähäkki #spindel-ovan": "eläimiä~kasveja",
   "metsäkauris #radjur": "kasveja~eläimiä",
   "hirvi #fi2s-om-hirvi": "kasveja~eläimiä",
   "toukka #fi2s-op-larv": "kasveja~eläimiä",
   "haukka #birds 2/hawk": "eläimiä~kasveja"
  },
  "ask|Mieti ja rastita.": {
   "Hämähäkki kutoo verkon. Mitä se syö?": "hyönteisiä~heinää/marjoja",
   "Koivun lehdessä on reikiä. Kuka on syönyt sitä?": "toukka~ilves/haukka",
   "Hirvi syö varpuja ja oksia. Mikä hirvi on?": "kasvinsyöjä~lihansyöjä/hyönteissyöjä",
   "Jänis juoksee karkuun. Kuka sitä ajaa takaa?": "ilves~hirvi/toukka",
   "Kettu jäljittää myyrää lumessa. Mitä myyrä söi ennen sitä?": "varpuja ja siemeniä~jäniksen/pöllön",
   "Haukka lentää metsän yllä. Mitä se etsii ruoaksi?": "pieniä eläimiä~mustikoita/kuusen siemeniä",
   "Mitä kasvi tarvitsee kasvaakseen?": "valoa ja vettä~muita eläimiä ruoaksi/pimeyttä",
   "Ketjussa nuoli lähtee lehdestä ja osoittaa toukkaan. Mitä se tarkoittaa?": "Toukka syö lehden.~Toukka nukkuu lehden alla./Lehti syö toukan.",
   "Yhtenä vuonna metsässä on tuskin yhtään myyrää. Kuka jää nälkäiseksi?": "pöllö~hirvi/jänis",
   "Mitä tapahtuu, jos kaikki kasvit katoavat?": "Kasvinsyöjät ja lihansyöjät jäävät ilman ruokaa.~Lihansyöjillä on silloin paljon ruokaa./Kasvinsyöjät alkavat syödä lihaa.",
   "Kettu syö myyrän ja myös mustikoita. Mitä kettu syö?": "sekä kasveja että eläimiä~pelkkiä kasveja/pelkkiä eläimiä"
  }
 },
 "G2-045": {
  "tf|Kirjoita O (oikein) tai V (väärin).": {
   "Vasa syntyy keskitalvella.": "väärin~oikein",
   "Hirven vasa on punaruskea.": "oikein~väärin",
   "Sonnin sarvet kasvavat joka vuosi uudelleen.": "oikein~väärin",
   "Hirvi syö kesällä koivun lehtiä.": "oikein~väärin",
   "Hirvi on oravan kokoinen.": "väärin~oikein",
   "Naarashirvellä on suuret sarvet.": "väärin~oikein",
   "Hirvi nukkuu koko talven.": "väärin~oikein",
   "Hirvi syö pieniä jyrsijöitä.": "väärin~oikein",
   "Hirvi syö talvella männyn oksia.": "oikein~väärin",
   "Hirvi osaa uida.": "oikein~väärin",
   "Hirvi syö talvella hiiriä ja myyriä.": "väärin~oikein",
   "Hirvi pääsee pitkillä jaloillaan syvänkin lumen läpi.": "oikein~väärin",
   "Hirvi liikkuu paljon aamun ja illan hämärässä.": "oikein~väärin",
   "Hirvi muuttaa talveksi etelän maihin.": "väärin~oikein",
   "Hirvi kuulee ja haistaa hyvin.": "oikein~väärin",
   "Hirvi on korkeampi kuin karhu.": "oikein~väärin",
   "Hirvi pelkää vettä eikä osaa uida.": "väärin~oikein",
   "Hirvi kaivaa talveksi pesän maan alle.": "väärin~oikein",
   "Hirven vasa saa sarvet ensimmäisenä päivänä.": "väärin~oikein",
   "Hirven vasa kulkee emänsä mukana.": "oikein~väärin"
  },
  "sort|Hirvi vai poro? Rastita.": {
   "Sillä ei ole omistajaa.": "hirvi~poro",
   "Se elää myös Etelä-Suomessa.": "hirvi~poro",
   "Se elää Suomessa vain pohjoisessa.": "poro~hirvi",
   "Se on näistä kahdesta suurempi.": "hirvi~poro",
   "Se elää metsässä villinä.": "hirvi~poro",
   "Se kuuluu poronhoitajalle.": "poro~hirvi",
   "Sen korvassa on omistajan merkki.": "poro~hirvi",
   "Naaraallakin on sarvet.": "poro~hirvi"
  }
 },
 "G2-046": {
  "sort|Elääkö tai kasvaako se suomalaisella suolla? Ympyröi kyllä tai ei.": {
   "suopursu #fi2s-om-suopursu": "kyllä~ei",
   "norppa #saimaannorppa": "ei~kyllä",
   "silakka #silakka": "ei~kyllä",
   "ruis #roggen": "ei~kyllä",
   "omenapuu #fi2s-om-omenapuu": "ei~kyllä",
   "kurki #kranich": "kyllä~ei",
   "sammakko #buttsnutefrosk": "kyllä~ei",
   "rahkasammal #fi2s-om-rahkasammal": "kyllä~ei",
   "lakka #fi2s-om-lakka": "kyllä~ei",
   "karpalo #fi2s-om-karpalo": "kyllä~ei"
  },
  "match|Kuka tai mikä se on? Yhdistä.": {
   "karpalo #fi2s-om-karpalo": "Punaiset marjat makaavat sammalen päällä",
   "kurki #kranich": "Suuri lintu, jolla on pitkät jalat ja kova ääni",
   "sammakko #buttsnutefrosk": "Se on ruskea ja hyppää pitkillä takajaloilla",
   "suopursu #fi2s-om-suopursu": "Valkoiset kukat tuoksuvat voimakkaasti",
   "rahkasammal #fi2s-om-rahkasammal": "Se imee vettä kuin pesusieni",
   "lakka #fi2s-om-lakka": "Yksi oranssi marja on varren päässä"
  },
  "ask|Kulje turvallisesti. Rastita.": {
   "Suon yli vievät pitkospuut. Missä kävelet? #fi2s-om-pitkospuut": "pitkospuilla~pitkospuiden vieressä sammalen päällä/vesilammikoiden reunalla",
   "Kenen kanssa menet suolle? #fi2s-om-pitkospuut": "aikuisen kanssa~yksin, jotta suolla on hiljaista/koiran kanssa",
   "Pipo putosi märän suon puolelle. Mitä teet? #fi2s-om-pitkospuut": "Kerron aikuiselle.~Hyppään nopeasti hakemaan sen./Ryömin sammalta pitkin."
  },
  "ask|Mieti ja rastita.": {
   "Suolle kaivetaan syvä oja, ja vesi valuu pois. Mitä karpalolle käy?": "Se kuivuu ja katoaa vähitellen suolta.~Se alkaa kasvaa puuksi./Se saa isompia marjoja joka vuosi.",
   "Miksi suo pysyy märkänä kuivana kesänäkin?": "Rahkasammal pitää vettä sisällään.~Suolla sataa joka ikinen päivä./Vesi nousee sinne merestä.",
   "Turve kasvaa millimetrin vuodessa. Paljonko se kasvaa kymmenessä vuodessa? (10 mm = 1 cm)": "1 cm~10 cm/1 m",
   "Mistä turve syntyy?": "kuolleesta sammalesta~sulaneesta lumesta ja hiekasta/puiden kuoresta",
   "Miksi kurki pesii suolla?": "Siellä on rauhallista.~Siellä on aina lämmintä./Siellä ei ole muita lintuja."
  }
 },
 "G2-018": {
  "ask|Mitä elin tekee? Rastita.": {
   "Mihin ruoka menee, kun nielaiset sen?": "mahalaukkuun~keuhkoihin/aivoihin",
   "Mitä keuhkot tekevät?": "Ne täyttyvät ilmasta.~Ne ajattelevat./Ne sekoittavat ruoan.",
   "Mikä suojaa aivoja?": "kova kallo~pehmeä vatsa/pitkä niska ja hartiat",
   "Mitä aivot tekevät?": "Ne ohjaavat koko kehoa.~Ne pumppaavat verta./Ne sulattavat ruoan.",
   "Mitä sydän tekee?": "Se pumppaa verta.~Se täyttyy ilmasta./Se ottaa ruoan vastaan."
  },
  "ask|Mieti ja rastita.": {
   "Miksi sydän lyö myös yöllä?": "Keho tarvitsee verta koko ajan.~Se herättää sinut aamulla./Se pitää aivot hereillä.",
   "Miksi pyöräillessä pidetään kypärää?": "Se suojaa aivoja.~Se auttaa kuulemaan autot paremmin./Se pitää hiukset puhtaina.",
   "Miksi suolisto on mutkalla?": "Se on hyvin pitkä.~Se on tyhjä./Se kasvaa vielä vanhanakin.",
   "Kaksi elintä alkaa tehdä enemmän työtä, kun juokset. Mitkä ne ovat?": "sydän ja keuhkot~mahalaukku ja suolisto/aivot ja mahalaukku",
   "Pidätät hengitystä. Miksi et pysty siihen kauan?": "Keho tarvitsee uutta ilmaa.~Vatsa täyttyy ilmasta./Aivot nukahtavat heti."
  }
 },
 "G2-064": {
  "fill|Montako hammasta? Kirjoita luku.": {
   "ylhäällä:": "10",
   "alhaalla:": "10",
   "yhteensä:": "20"
  },
  "letters|Kirjoita oikea kirjain.": {
   "välihampaat": "D"
  },
  "match|Mitä hammas tekee? Yhdistä.": {
   "etuhammas, leveä ja ohut #fi2s-oy4-dincisive": "puraisee palan|haukkaa palan omenasta|leikkaa kurkun poikki|nakertaa porkkanaa|haukkaa palan päärynästä",
   "poskihammas, iso ja tasainen #fi2s-oy4-dmolaire": "jauhaa hienoksi|jauhaa porkkanan|jauhaa pähkinät|murskaa siemenet|jauhaa näkkileivän",
   "kulmahammas, terävä kärki #fi2s-oy4-dcanine": "repii irti|repii sitkeää leipää|repii kuivaa lihaa|tarttuu kiinni ja repii|repii patongista palan"
  },
  "ask|Lue taulukko ja rastita.": {
   "Kaverin etuhammas ei vielä heilu. Hän on kuusi. Mitä sanot?": "”Ihan tavallista.”~”Vedä se irti langalla heti tänään.”/”Sinä olet sairas.”",
   "Mitkä hampaat irtoavat 7–8-vuotiaana?": "reunimmaiset etuhampaat~kulmahampaat/etummaiset poskihampaat",
   "Lapsi on kahdeksanvuotias. Mitkä maitohampaat ovat taulukon mukaan vielä tallella?": "kulmahampaat~keskimmäiset etuhampaat/kaikki etuhampaat",
   "Mitkä hampaat irtoavat yleensä ensin?": "keskimmäiset etuhampaat~kulmahampaat/takimmaiset poskihampaat",
   "Minkä ikäisenä viimeinen maitohammas irtoaa?": "noin 12-vuotiaana~noin 7-vuotiaana/vasta aikuisena, noin 20-vuotiaana"
  },
  "fill|Laske.": {
   "Ainolla oli 20 maitohammasta. Niistä on irronnut 6. Jäljellä on": "14",
   "Ylhäällä on 10 maitohammasta ja alhaalla saman verran. Yhteensä niitä on": "20",
   "Leolla oli 20 maitohammasta. Niistä on irronnut 4. Jäljellä on": "16",
   "8 etuhammasta ja 4 kulmahammasta on yhteensä": "12",
   "Aikuisella voi olla 32 hammasta, pienellä lapsella on 20. Ero on": "12",
   "Omarilla oli 20 maitohammasta. Niistä on irronnut 7. Jäljellä on": "13",
   "Maijalla oli 20 maitohammasta. Niistä on irronnut 12. Jäljellä on": "8",
   "Eetulla oli 20 maitohammasta. Jäljellä on 15. Hampaita on irronnut": "5",
   "Venlalla oli 20 maitohammasta. Niistä on irronnut 9. Jäljellä on": "11",
   "Nooralla on 14 maitohammasta ja 8 pysyvää hammasta. Yhteensä niitä on": "22"
  }
 },
 "G2-063": {
  "ask|Mikä mitta on mahdollinen toisluokkalaiselle? Rastita.": {
   "Ainon käden pituus on": "13 cm~13 m/3 m",
   "Leon jalan pituus on": "20 cm~2 cm/2 m",
   "Venlan pituus on": "126 cm~26 cm/12 cm",
   "Yusufin peukalon leveys on": "1 cm~1 m/10 cm",
   "Elsan käsivarren pituus on": "50 cm~5 cm/5 m",
   "Onnin pikkusormen pituus on": "4 cm~40 cm/4 m"
  },
  "cell|Tässä ovat Ainon mitat. Paljonko kukin on kasvanut?": {
   "pituus – kasvanut": "3 cm",
   "jalka – kasvanut": "1 cm",
   "käsi – kasvanut": "1 cm"
  },
  "tf|Kirjoita O (oikein) tai V (väärin).": {
   "Samanikäiset lapset voivat olla eripituisia.": "oikein~väärin",
   "Jalkaterä mitataan polvesta varpaisiin.": "väärin~oikein",
   "Jokainen kasvaa omaa tahtiaan.": "oikein~väärin",
   "Lapsen jalka kasvaa vuodessa puoli metriä.": "väärin~oikein",
   "Kaikki samanikäiset ovat yhtä pitkiä.": "väärin~oikein",
   "Jalka mitataan kantapäästä varpaan päähän.": "oikein~väärin",
   "Lapsi kasvaa pituutta monta senttiä vuodessa.": "oikein~väärin",
   "Lapsi kasvaa vain kesällä.": "väärin~oikein"
  },
  "cell|Tässä ovat Leon mitat. Paljonko kukin on kasvanut?": {
   "pituus – kasvanut": "4 cm",
   "jalka – kasvanut": "1 cm",
   "käsi – kasvanut": "0 cm"
  },
  "cell|Tässä ovat Venlan mitat. Paljonko kukin on kasvanut?": {
   "pituus – kasvanut": "3 cm",
   "jalka – kasvanut": "1 cm",
   "käsi – kasvanut": "1 cm"
  },
  "cell|Tässä ovat Yusufin mitat. Paljonko kukin on kasvanut?": {
   "pituus – kasvanut": "5 cm",
   "jalka – kasvanut": "2 cm",
   "käsi – kasvanut": "1 cm"
  },
  "cell|Tässä ovat Elsan mitat. Paljonko kukin on kasvanut?": {
   "pituus – kasvanut": "4 cm",
   "jalka – kasvanut": "2 cm",
   "käsi – kasvanut": "0 cm"
  },
  "ask|Lue käyrä ja rastita.": {
   "Kuinka pitkä Eetu oli nelivuotiaana?": "104 cm~84 cm/119 cm",
   "Minkä ikäinen Eetu oli, kun hän oli 117 cm pitkä?": "6-vuotias~4-vuotias/8-vuotias",
   "Montako senttiä Eetu kasvoi 6-vuotiaasta 8-vuotiaaksi?": "13 cm~23 cm/130 cm",
   "Milloin Ilona kasvoi nopeimmin?": "vauvana~kolmevuotiaana/seitsemänvuotiaana",
   "Kuinka pitkä Ilona oli yksivuotiaana?": "74 cm~49 cm/104 cm",
   "Montako senttiä Ilona kasvoi 6-vuotiaasta 8-vuotiaaksi?": "11 cm~21 cm/127 cm",
   "Minkä ikäinen Onni oli, kun hän oli 119 cm pitkä?": "6-vuotias~4-vuotias/8-vuotias",
   "Kuinka pitkä Onni oli nelivuotiaana?": "105 cm~85 cm/120 cm",
   "Kuinka pitkä Onni oli yksivuotiaana?": "77 cm~52 cm/107 cm",
   "Minkä ikäinen Sofia oli, kun hän oli 115 cm pitkä?": "6-vuotias~4-vuotias/8-vuotias",
   "Milloin Sofia kasvoi nopeimmin?": "vauvana~kolmevuotiaana/seitsemänvuotiaana",
   "Montako senttiä Sofia kasvoi 6-vuotiaasta 8-vuotiaaksi?": "11 cm~21 cm/126 cm",
   "Kuinka pitkä Väinö oli nelivuotiaana?": "107 cm~87 cm/122 cm",
   "Milloin Väinö kasvoi nopeimmin?": "vauvana~kolmevuotiaana/seitsemänvuotiaana",
   "Kuinka pitkä Väinö oli yksivuotiaana?": "78 cm~53 cm/108 cm",
   "Milloin Eetu kasvoi nopeimmin?": "vauvana~kolmevuotiaana/seitsemänvuotiaana",
   "Kuinka pitkä Eetu oli yksivuotiaana?": "76 cm~51 cm/106 cm",
   "Kuinka pitkä Ilona oli nelivuotiaana?": "102 cm~82 cm/117 cm",
   "Montako senttiä Onni kasvoi 6-vuotiaasta 8-vuotiaaksi?": "12 cm~22 cm/131 cm",
   "Kuinka pitkä Sofia oli nelivuotiaana?": "103 cm~83 cm/118 cm",
   "Montako senttiä Väinö kasvoi 6-vuotiaasta 8-vuotiaaksi?": "13 cm~23 cm/134 cm",
   "Minkä ikäinen Väinö oli, kun hän oli 121 cm pitkä?": "6-vuotias~4-vuotias/8-vuotias"
  }
 },
 "G2-800": {
  "sort|Pysäyttääkö vai levittääkö tämä taudin? Rastita.": {
   "pesen kädet #tvatta": "pysäyttää~levittää",
   "aivastan päin kaveria #nysut": "levittää~pysäyttää",
   "juon kaverin lasista #delaglas": "levittää~pysäyttää",
   "pyyhin nenän käteen #nashand": "levittää~pysäyttää",
   "aivastan hihaan #nysarm": "pysäyttää~levittää",
   "syön likaisin käsin #fi2s-sn-skittenhand": "levittää~pysäyttää",
   "aivastan nenäliinaan #nysduk": "pysäyttää~levittää",
   "käytän omaa hammasharjaa #borsta": "pysäyttää~levittää",
   "jään kotiin sairaana #hemmasjuk": "pysäyttää~levittää"
  },
  "match|Miten tauti tarttuu? Yhdistä.": {
   "Monta kättä koskee samaan kahvaan. #dorr": "Virukset jäävät kahvan pintaan.",
   "Kaksi juo samasta lasista. #delaglas": "Sylki siirtyy toisen suuhun.",
   "Syön välipalan likaisin käsin. #fi2s-sn-skittenhand": "Tauti kulkee ruoan mukana suuhun.",
   "Joku aivastaa. #nysut": "Pienet pisarat lentävät ilmassa."
  },
  "ask|Mitä tiedät rokotteesta? Rastita.": {
   "Milloin rokote otetaan?": "ennen kuin tauti tulee~vasta kun on kuumetta/kun on jo parantunut taudista",
   "Miltä rokote yleensä tuntuu?": "Se nipistää vähän.~Se kutittaa varpaita./Se tuntuu kylmältä suihkulta.",
   "Kuka antaa rokotteen koulussa?": "terveydenhoitaja~opettaja/koulukokki tai siistijä",
   "Mitä rokote tekee?": "Se opettaa kehoa tunnistamaan taudin.~Se pesee bakteerit pois käsistä./Se tekee sairaasta heti terveen.",
   "Rokotus jännittää. Mitä voit tehdä?": "pitää aikuista kädestä~piiloutua vessaan/jäädä kotiin ja kertoa vasta illalla"
  },
  "gap|Lue ja kirjoita sanat.": {
   "Rokote on usein pieni ___ käsivarteen.": "pistos",
   "Se opettaa ___ tunnistamaan taudin.": "kehoa",
   "Jos tauti tulee myöhemmin, keho on ___.": "valmis",
   "Bakteerit ja ___ ovat niin pieniä, ettei niitä näe.": "virukset",
   "Osa niistä tekee meidät ___.": "sairaiksi",
   "Rokote auttaa kehoa ___ taudin.": "torjumaan",
   "Koulussa ___ antaa rokotteen.": "terveydenhoitaja",
   "Se on ohi ___.": "hetkessä",
   "Keho harjoittelee tunnistamaan ___.": "taudin",
   "Kun joku aivastaa, tauti lentää pienissä ___.": "pisaroissa",
   "Saippua vie taudin pois ___.": "käsistä",
   "Rokote auttaa ___.": "kehoa",
   "Ennen moni lapsi sairastui ___.": "tuhkarokkoon",
   "Nyt lapset saavat ___.": "rokotteen",
   "Siksi tuhkarokkoon sairastuu ___.": "harvempi"
  },
  "ask|Mieti ja rastita.": {
   "Sait rokotteen tuhkarokkoa vastaan. Voitko silti saada flunssan?": "Kyllä, rokote on toista tautia vastaan.~En, rokote estää kaikki taudit./En, taudit ovat nyt loppuneet.",
   "Miksi rokote otetaan, ennen kuin tauti tulee?": "Keho ehtii harjoitella.~Silloin pistos ei tunnu miltään./Silloin ei tarvitse enää pestä käsiä.",
   "Pesit kädet, mutta aivastit sitten käteesi. Mitä teet?": "Pesen kädet uudestaan.~Pyyhin käden housuihin./En tee mitään, koska pesin kädet jo kerran.",
   "Moni saa rokotteen. Miten se auttaa pientä vauvaa, joka ei ole vielä saanut sitä?": "Harvempi voi tartuttaa vauvan.~Vauvat nukkuvat silloin paremmin./Vauvan ei enää tarvitse mennä neuvolaan.",
   "Miksi aivastetaan hihaan eikä käteen?": "Hihalla ei kosketa ovenkahvoja.~Hiha on lämpimämpi kuin käsi./Hiha ei likaannu koskaan."
  }
 },
 "G2-133": {
  "match|Mikä tauti lapsella on? Yhdistä.": {
   "#fi2s-om-vannkopper": "vesirokko",
   "#fi2s-om-oyekatarr": "silmätulehdus",
   "#fi2s-om-forkjolet": "flunssa",
   "#fi2s-om-oppkast": "vatsatauti"
  },
  "tf|Auttaako se, kun olet sairas? Ympyröi kyllä tai ei.": {
   "lepään #sover": "kyllä~ei",
   "käytän samaa pyyhettä kuin muut #fi2s-om-haandkle": "ei~kyllä",
   "juon usein ja vähän kerrallaan #glasvatten": "kyllä~ei",
   "menen uimahalliin #activities/swimming": "ei~kyllä",
   "pesen kädet #tvatta": "kyllä~ei",
   "aikuinen on lähellä #saga": "kyllä~ei",
   "pelaan jalkapalloa #activities/soccer": "ei~kyllä",
   "kiipeän korkealle puuhun #fi2s-sm-klatretre": "ei~kyllä"
  },
  "ask|Mikä tauti se on? Rastita.": {
   "Ella oksentaa, ja hänen vatsaansa sattuu.": "vatsatauti~vesirokko/silmätulehdus",
   "Nooran nenä on tukossa ja kurkku kipeä.": "flunssa~vesirokko/silmätulehdus",
   "Nenä vuotaa. Amir aivastelee ja yskii vähän.": "flunssa~vatsatauti/vesirokko",
   "Oliverille tuli kutisevia näppylöitä. Niistä tulee rakkuloita.": "vesirokko~flunssa/vatsatauti",
   "Saaran ihossa on pieniä rakkuloita. Ne kutisevat.": "vesirokko~silmätulehdus/flunssa",
   "Akselin silmä punoittaa ja rähmii.": "silmätulehdus~flunssa/vatsatauti",
   "Joonas juoksee vessaan koko ajan. Ruoka ei maistu.": "vatsatauti~silmätulehdus/flunssa",
   "Leean silmäluomet ovat aamulla liimautuneet yhteen.": "silmätulehdus~vatsatauti/vesirokko"
  },
  "tf|Kirjoita O (oikein) tai V (väärin).": {
   "Vesirokko tarttuu helposti toiseen lapseen.": "oikein~väärin",
   "Kuumeessa on hyvä juosta kilpaa.": "väärin~oikein",
   "Kipeänä pitää nukkua ilman peittoa.": "väärin~oikein",
   "Flunssa menee yleensä ohi viikossa tai kahdessa.": "oikein~väärin",
   "Flunssan saa kylmästä jäätelöstä.": "väärin~oikein",
   "Käsien pesu estää monta tautia.": "oikein~väärin",
   "Kuumeessa keho taistelee tautia vastaan.": "oikein~väärin",
   "Sairas tarvitsee lepoa ja juotavaa.": "oikein~väärin",
   "Vatsataudissa ei saa juoda mitään.": "väärin~oikein",
   "Vesirokko tarttuu huonosta ruoasta.": "väärin~oikein"
  },
  "match|Miksi se auttaa? Yhdistä.": {
   "Leikkaan kynnet lyhyiksi, kun rakkulat kutisevat.": "Silloin iho ei mene rikki.",
   "Tuuletan makuuhuoneen.": "Sairas saa raitista ilmaa.",
   "Lepään, kun minulla on kuumetta.": "Keho tarvitsee voimia paranemiseen.",
   "Juon usein, kun oksennan.": "Keho on menettänyt paljon vettä."
  },
  "ask|Mikä on oikein? Rastita.": {
   "Oliverilla on vesirokko. Kaveri haluaa tulla kylään. Mitä vastaatte?": "”Tule sitten, kun Oliver on terve.”~”Tule vain, vesirokko ei tartu lapsiin.”/”Tule, mutta istu aivan vieressä.”",
   "Amirin nenä on vähän tukossa, mutta olo on hyvä. Mitä hän tekee?": "Hän menee kouluun ja niistää.~Hän soittaa numeroon 112./Hän on kotona, kunnes nenä on ollut kuiva viikon.",
   "Ella on ollut vatsataudissa. Milloin hän voi tulla kouluun?": "kun oireita ei ole enää ollut ja aikuinen antaa luvan~heti kun hän on oksentanut viimeisen kerran/kun hänellä on kotona tylsää",
   "Leealla on silmätulehdus. Mikä suojaa muita kotona?": "Leealla on oma pyyhe.~Leea hieroo silmäänsä tiuhaan./Kaikki käyttävät samaa tyynyä ja pyyhettä.",
   "Vatsatauti tarttuu helposti. Mikä estää sitä parhaiten?": "käsien pesu saippualla~ikkunan avaaminen/yhteinen pyyhe"
  }
 },
 "G2-884": {
  "match|Mitä se suojaa? Yhdistä.": {
   "kuulosuojaimet #horselkapor": "korvia",
   "aurinkolasit #accessories/sunglasses": "silmiä",
   "keiton jäähdyttäminen #suppe": "kieltä",
   "lapaset #winter/mittens": "käsien ihoa",
   "aurinkovoide #beach/sunscreen": "ihoa",
   "suojalasit #fi2s-ox2-skyddsglas": "silmiä",
   "kaakaon jäähdyttäminen #winter/cocoa": "kieltä",
   "pipo pakkasella #clothing/beanie": "korvia",
   "korvatulpat #ohrstoepsel-konzert": "korvia",
   "kaulahuivi pakkasella #clothing/scarf": "nenää",
   "lippalakki #clothing/cap": "silmiä",
   "patalappu #fi2s-om-patalappu": "käsien ihoa"
  },
  "tf|Onko se hyväksi aisteille? Ympyröi kyllä tai ei.": {
   "Pidät hangella aurinkolaseja. #accessories/sunglasses": "kyllä~ei",
   "Luet lampun valossa. #lampa": "kyllä~ei",
   "Katsot suoraan aurinkoon. #weather/sun": "ei~kyllä",
   "Syöt keiton kiehuvan kuumana. #suppe": "ei~kyllä",
   "Kuuntelet musiikkia hyvin kovalla. #kopfhoerer-laut": "ei~kyllä",
   "Kuuntelet musiikkia hiljaisella. #kopfhoerer-leise": "kyllä~ei",
   "Kaivat korvaasi terävällä esineellä. #tools/nail": "ei~kyllä",
   "Pidät suojalaseja, kun vasaroit. #fi2s-ox2-skyddsglas": "kyllä~ei"
  },
  "tf|Kirjoita O (oikein) tai V (väärin).": {
   "Kieli tuntee, onko ruoka kuumaa.": "oikein~väärin",
   "Vasaroidessa silmät pidetään kiinni.": "väärin~oikein",
   "Rikkoutunut kuulo palaa yön aikana.": "väärin~oikein",
   "Iho voi palaa myös pilvisenä kesäpäivänä.": "oikein~väärin",
   "Korva puhdistetaan terävällä tikulla.": "väärin~oikein",
   "Nenä ei voi paleltua kovassakaan pakkasessa.": "väärin~oikein",
   "Aurinkoon saa katsoa, jos siristää silmiä.": "väärin~oikein",
   "Kova ääni voi rikkoa kuulon.": "oikein~väärin",
   "Korvat pitävät hiljaisista tauoista.": "oikein~väärin",
   "Lumi heijastaa auringon valoa.": "oikein~väärin"
  },
  "ask|Mitä teet? Rastita.": {
   "Kuuntelet äänikirjaa tunnin. Mikä on viisasta?": "hiljainen ääni ja tauko~ääni aivan kovimmalla/kova ääni, kunnes nukahdat siihen",
   "Silmääsi lensi hiekkaa. Mitä teet?": "Pyydän aikuista huuhtelemaan silmän.~Hieron silmää lujasti./En kerro kenellekään.",
   "Keitto höyryää. Mitä teet?": "Puhallan ja odotan, että se jäähtyy.~Nielen sen nopeasti./Juon sen suoraan kattilasta.",
   "Hanki häikäisee kirkkaana päivänä. Mitä silmät tarvitsevat?": "aurinkolasit~kaulahuivin/kaukoputken ja taskulampun",
   "Kone pitää kovaa ääntä. Mitä teet?": "Menen kauemmas tai laitan kuulosuojaimet.~Menen lähemmäs, jotta totun ääneen./Huudan konetta kovempaa."
  },
  "ask|Mitä tekstissä kerrotaan? Rastita.": {
   "Mitä korvan sisällä on?": "pieniä karvasoluja~vettä ja hiekkaa/pelkkää ilmaa",
   "Missä auringon valo on erityisen kirkas?": "hangella~kellarissa/tiheän kuusen alla",
   "Mikä voi rikkoa karvasolut?": "kova ääni~hiljainen musiikki/kylmä vesi",
   "Mitä moni käyttää konsertissa?": "kuulosuojaimia~lapasia/aurinkovoidetta",
   "Miksi korvia pitää suojella jo lapsena?": "Rikkoutuneet karvasolut eivät kasva takaisin.~Suojaimet näyttävät hienoilta./Lapsen korvat kasvavat suojaimissa nopeammin."
  }
 },
 "G2-019": {
  "ask|Lue taulukko ja rastita.": {
   "Milloin Aino nukahti?": "kello 20.00~kello 6.00/kello 12.00",
   "Montako tuntia Eetu nukkui?": "10 tuntia~6 tuntia/14 tuntia",
   "Milloin Elsa nukahti?": "kello 20.00~kello 7.00/kello 12.00",
   "Montako tuntia Omar nukkui?": "9 tuntia~5 tuntia/13 tuntia",
   "Milloin Ilona nukahti?": "kello 20.30~kello 6.30/kello 12.00",
   "Montako tuntia Aino nukkui?": "10 tuntia~6 tuntia/14 tuntia",
   "Milloin Eetu nukahti?": "kello 21.00~kello 7.00/kello 12.00",
   "Montako tuntia Elsa nukkui?": "11 tuntia~7 tuntia/15 tuntia",
   "Milloin Omar nukahti?": "kello 21.00~kello 6.00/kello 12.00",
   "Montako tuntia Ilona nukkui?": "10 tuntia~6 tuntia/14 tuntia"
  },
  "tf|Kirjoita O (oikein) tai V (väärin).": {
   "Juuri ennen nukkumista kannattaa pelata jännittävää peliä.": "väärin~oikein",
   "Aivot ovat koko yön pois päältä.": "väärin~oikein",
   "Aivot tekevät työtä myös yöllä.": "oikein~väärin",
   "Sydän pysähtyy yöksi.": "väärin~oikein",
   "Eri ihmiset tarvitsevat eri verran unta.": "oikein~väärin",
   "Vain vauvat tarvitsevat unta.": "väärin~oikein",
   "Lapsi pärjää neljän tunnin unella.": "väärin~oikein",
   "Keho kasvaa unessa.": "oikein~väärin",
   "Rauhallinen tekeminen auttaa nukahtamaan.": "oikein~väärin",
   "Väsyneenä on vaikea oppia.": "oikein~väärin"
  },
  "letters|Laske taulukostasi.": {
   "Pisin yöni kesti näin monta tuntia:": "oma",
   "Lyhin yöni kesti näin monta tuntia:": "oma"
  },
  "ask|Mieti ja rastita.": {
   "Miksi muistat illalla opetellun lorun paremmin aamulla?": "Aivot harjoittelivat sitä unessa.~Unohdit muut lorut yön aikana./Aamulla kaikki on helpompaa.",
   "On kesäkuu, ja ilta on valoisa. Mikä auttaa nukahtamaan?": "pimeä verho~kirkas lamppu/iso lasi kylmää limonadia",
   "Mikä päivällä auttaa nukkumaan hyvin yöllä?": "ulkoilu~pitkät unet iltapäivällä/monta tuntia sohvalla",
   "Eilen uni ei tullut. Mitä teet tänään?": "Rauhoitun ajoissa.~Valvon koko yön, jotta väsyn kunnolla./Pelaan puhelimella peiton alla.",
   "Mitä kannattaa tehdä viimeinen tunti ennen nukkumista?": "lukea kirjaa~katsoa puhelinta sängyssä/pelata jännittävää peliä"
  }
 },
 "G2-904": {
  "match|Kuka auttaa? Yhdistä.": {
   "hammaslääkäri #fi2s-sn2-tandarts": "Hampaassa on reikä|Hampaan paikka putosi|Hampaat tarkastetaan|Hammas lohkesi kaatuessa|Hammasta särkee, kun pureskelet",
   "terveydenhoitaja #skolskoterska": "Koulussa mitataan pituus|Koulussa tarkastetaan näkö|Luokka saa rokotteen|Haluat koulussa jutella nukkumisesta|Koulussa tarkastetaan kuulo",
   "lääkäri #hospital/doctor": "Korvaan on sattunut kaksi päivää|Kurkku on ollut viikon kipeä|Kädestä pitää ottaa röntgenkuva|Vatsaan on sattunut monta päivää|Haava on punainen ja tulehtunut",
   "ensihoitaja #occupations/paramedic": "Aikuinen soitti numeroon 112|Joku on loukkaantunut pahasti tiellä|Pyöräilijä kaatui eikä vastaa|Ambulanssi kutsutaan kiireesti|Vanhus kaatui eikä pääse ylös"
  },
  "tf|Tekeekö lääkäri tätä työssään? Ympyröi kyllä tai ei.": {
   "Hän myy lääkkeitä apteekissa. #occupations/pharmacist": "ei~kyllä",
   "Hän katsoo kuvaa luista. #hospital/x-ray": "kyllä~ei",
   "Hän paikkaa hampaan. #fi2s-sn2-tandarts": "ei~kyllä",
   "Hän katsoo korvaan pienellä lampulla. #body parts/ear": "kyllä~ei",
   "Hän määrää lääkettä. #hospital/medicine": "kyllä~ei",
   "Hän opettaa luokkaa. #occupations/teacher": "ei~kyllä",
   "Hän kuuntelee sydäntä. #hospital/stethoscope": "kyllä~ei",
   "Hän sammuttaa tulipalon. #occupations/firefighter": "ei~kyllä"
  },
  "ask|Kuka auttaa? Rastita.": {
   "Hampaan paikka putosi.": "hammaslääkäri~terveydenhoitaja/lääkäri",
   "Luokka saa koulussa rokotteen.": "terveydenhoitaja~hammaslääkäri/lääkäri",
   "Käsivarsi on turvonnut kaatumisen jälkeen, etkä voi liikuttaa sitä.": "lääkäri~hammaslääkäri/terveydenhoitaja",
   "Hampaaseen sattuu, kun pureskelet.": "hammaslääkäri~lääkäri/terveydenhoitaja",
   "Koulupäivän aikana haluat jutella siitä, että nukut huonosti.": "terveydenhoitaja~hammaslääkäri/lääkäri",
   "Koulussa mitataan, paljonko olet kasvanut.": "terveydenhoitaja~hammaslääkäri/lääkäri",
   "Korvaan on sattunut jo kolme päivää, ja sinulla on kuumetta.": "lääkäri~hammaslääkäri/terveydenhoitaja"
  },
  "ask|Mieti ja rastita.": {
   "Lääkäri kysyy, milloin kipu alkoi. Miksi?": "Se auttaa löytämään syyn.~Kipu loppuu, kun sen kertoo./Hän haluaa tietää, osaatko kellon.",
   "Teaa surettaa. Miksi hän voi mennä terveydenhoitajan luo?": "Siellä joku kuuntelee.~Siellä saa vapaata koko päiväksi./Siellä mitataan verenpaine.",
   "Joku soittaa numeroon 112. Mikä on tärkeintä kertoa?": "missä olette ja mitä on tapahtunut~mikä päivä tänään on/että ambulanssin pitää ajaa kovaa",
   "Hampaisiin ei satu. Miksi silti menet hammaslääkäriin?": "Pieni reikä löytyy ajoissa.~Siellä mitataan pituus./Harjata ei enää tarvitse.",
   "Terveydenhoitaja mittaa sinut joka vuosi. Miksi?": "Hän näkee, miten kasvat.~Hän etsii luokan pisintä./Mittaaminen saa sinut kasvamaan nopeammin."
  }
 },
 "G2-680": {
  "tf|Onko se turvallista? Ympyröi kyllä tai ei.": {
   "Istut turvavyö kiinni. #fi2s-sm-bussbelte": "kyllä~ei",
   "Takissasi on heijastin. #refleks": "kyllä~ei",
   "Odotat bussia pysäkillä, pari askelta tien reunasta. #haltestelle-richtig": "kyllä~ei",
   "Tönit jonossa tien vieressä. #haltestelle-draengeln": "ei~kyllä",
   "Pidät kiinni, kun bussi liikkuu. #im-bus-festhalten": "kyllä~ei",
   "Seisot istuimella, kun bussi liikkuu. #fi2s-sm-staarbuss": "ei~kyllä",
   "Juokset tien yli bussin edestä. #fi2s-sm-forbuss": "ei~kyllä",
   "Katsot puhelinta, kun ylität tien. #fi2s-sy6-tv-telephone": "ei~kyllä"
  },
  "tf|Kirjoita O (oikein) tai V (väärin).": {
   "Bussi tarvitsee pitkän matkan pysähtyäkseen.": "oikein~väärin",
   "Bussin ovea kannattaa pitää auki kaverille.": "väärin~oikein",
   "Heijastin kiiltää, kun auton valot osuvat siihen.": "oikein~väärin",
   "Aivan bussin vieressä olet kuljettajalta piilossa.": "oikein~väärin",
   "Tummat vaatteet näkyvät pimeässä hyvin.": "väärin~oikein",
   "Turvavyö kiinnitetään myös lyhyellä matkalla.": "oikein~väärin",
   "Jos jalkakäytävää ei ole, kävelet tien vasenta reunaa.": "oikein~väärin",
   "Turvavyö avataan jo ennen omaa pysäkkiä.": "väärin~oikein",
   "Kuljettaja näkee peileistä myös bussin alle.": "väärin~oikein",
   "Heijastinta ei tarvita, kun on katuvaloja.": "väärin~oikein"
  },
  "ask|Mitä teet? Rastita.": {
   "Jäit pois bussista, ja sinun pitää ylittää tie. Mitä teet?": "Odotan, että bussi on lähtenyt.~Menen heti bussin edestä./Menen bussin takaa.",
   "Bussi tulee, ja moni haluaa sisään. Mitä teet?": "Menen jonoon.~Työnnän muut syrjään./Astun ajotielle bussia vastaan.",
   "Et ehtinyt jäädä pois omalla pysäkilläsi. Mitä teet?": "Kerron kuljettajalle.~Hyppään ulos seuraavissa valoissa./Piiloudun takapenkille.",
   "Bussi on täynnä. Mihin laitat repun?": "syliin tai jalkojen väliin~keskelle käytävää/viereiselle penkille"
  },
  "letters|Laske.": {
   "Koulu alkaa kello 8.15. Montako minuuttia siihen jää, kun bussi on perillä?": "5 min"
  },
  "ask|Mieti ja rastita.": {
   "Miksi odotat, että bussi on lähtenyt, ennen kuin ylität tien?": "Silloin näen autot.~Silloin ei kuulu moottorin ääntä./Silloin bussi pääsee nopeammin eteenpäin.",
   "Et saa turvavyötä kiinni. Mitä teet?": "Pyydän apua.~Matkustan ilman vyötä, koska matka on lyhyt./Solmin vyön.",
   "Odotat bussia pimeässä. Mikä on tärkeintä?": "heijastin~lämmin villapaita/uusi vaaleanpunainen reppu",
   "Kaikki paikat ovat varattuja. Mitä teet?": "Pidän kiinni tangosta.~Istun ovelle./Seison varpaillani.",
   "Olet myöhässä, ja bussi tulee jo. Mikä on turvallisinta?": "Odotan seuraavaa bussia.~Juoksen tien yli ennen bussia./Seison tiellä, jotta bussin on pakko pysähtyä."
  }
 },
 "G2-684": {
  "sort|Onko tuli tässä hyödyllinen vai vaarallinen? Rastita.": {
   "Takka lämmittää olohuonetta. #around the house/fireplace": "hyödyllinen~vaarallinen",
   "Paistamme makkaraa nuotiolla aikuisen kanssa. #camping/campfire": "hyödyllinen~vaarallinen",
   "Pyyhe roikkuu kuuman lieden vieressä. #fi2s-sn2-pangordijn": "vaarallinen~hyödyllinen",
   "Kynttilä on aivan verhon vieressä. #kerze-am-vorhang": "vaarallinen~hyödyllinen",
   "Aikuinen lämmittää saunan puilla. #kiuas": "hyödyllinen~vaarallinen",
   "Joku sytyttää kynttilän teltassa. #camping/tent": "vaarallinen~hyödyllinen",
   "Kynttilät palavat, ja aikuinen vahtii niitä. #kaksi-kynttilaa": "hyödyllinen~vaarallinen",
   "Lapsi leikkii tulitikuilla. #streichhoelzer": "vaarallinen~hyödyllinen"
  },
  "sort|Syttyykö se helposti? Ympyröi kyllä tai ei.": {
   "kuiva heinä #thanksgivinng/haystack": "kyllä~ei",
   "naula #tools/nail": "ei~kyllä",
   "pahvilaatikko #fi2s-om-pappeske": "kyllä~ei",
   "paperi #classroom/paper": "kyllä~ei",
   "verho #around the house/curtains": "kyllä~ei",
   "vesi #fi2s-op-droppe": "ei~kyllä",
   "teräslusikka #teraslusikka": "ei~kyllä",
   "kivi #fi2s-op-ensten": "ei~kyllä"
  },
  "match|Mitä sitten tapahtuu? Yhdistä.": {
   "Aikuinen laittaa kannen palavan kattilan päälle.": "liekki ei saa ilmaa",
   "Takkaan ei lisätä enää puita.": "ei mitään poltettavaa",
   "Savu nousee kattoon palovaroittimen luo.": "laite piippaa",
   "Kipinä lentää kuivaan heinään.": "heinä syttyy",
   "Nuotioon kaadetaan ämpärillinen vettä.": "puut kastuvat"
  },
  "ask|Mikä on oikein? Rastita.": {
   "Missä perhe tapaa, jos kotona palaa?": "ulkona paikassa, josta on sovittu~kylpyhuoneessa ovi kiinni/autotallissa",
   "Milloin nuotio on sammunut kunnolla?": "kun se on aivan kylmä~kun liekkejä ei enää näy/kun savu muuttuu valkoiseksi",
   "Huoneessa palaa kynttilä, ja kaikki lähtevät pois. Mitä teet?": "Haen aikuisen.~Jätän sen palamaan, koska tulemme kohta takaisin./Peitän sen paperilla.",
   "Palovaroitin soi yöllä kotona. Mitä teet?": "Herätän muut, menemme ulos ja soitamme 112.~Menen sängyn alle ja odotan, että ääni loppuu./Puen ensin ja etsin lempileluni.",
   "Mihin numeroon soitetaan, kun talo palaa?": "112~116 111/100"
  },
  "ask|Mitä tekstissä kerrotaan? Rastita.": {
   "Mitä heillä on valmiina?": "ämpäri vettä~kassi paperia/jalkapallo ja peitto",
   "Mitä isä tekee lopuksi?": "Hän kaataa vettä nuotioon.~Hän lähtee heti kotiin./Hän lisää nuotioon puita.",
   "Mihin isä tekee nuotion?": "nuotiopaikalle rannalle~keskelle varvikkoa, jossa on pehmeä istua/suuren kuusen alle"
  },
  "ask|Mieti ja rastita.": {
   "Miksi nuotio tehdään kivien keskelle eikä varvikkoon?": "Kivi ei pala.~Kivet ovat kauniimpia kuin varvut./Varvut ovat liian märkiä.",
   "Nuotio näyttää sammuneelta, mutta siitä nousee vähän savua. Mitä teette?": "Kaadamme lisää vettä.~Peitämme sen kuivilla lehdillä./Lähdemme kotiin, koska se on sammunut.",
   "On metsäpalovaroitus. Miksi nuotiota ei saa sytyttää?": "Metsä on kuiva ja syttyy helposti.~Metsässä on liian valoisaa./Savu karkottaa hyttyset.",
   "Kotona palaa, ja pääsit ulos. Muistat, että kani jäi sisälle. Mitä teet?": "Kerron palomiehille.~Juoksen nopeasti hakemaan kanin./Huudan kania ovella.",
   "Aikuinen laskee lasipurkin kynttilän päälle. Miksi liekki sammuu?": "Ilma loppuu.~Lasi on liian kylmä liekille./Kynttilä kastuu."
  }
 },
 "G2-685": {
  "tf|Hälytys soi. Onko tämä oikein? Ympyröi kyllä tai ei.": {
   "Haet takin naulakosta.": "ei~kyllä",
   "Menet ulos portaita pitkin.": "kyllä~ei",
   "Juokset yksin kotiin.": "ei~kyllä",
   "Pysyt kokoontumispaikalla.": "kyllä~ei",
   "Jätät repun luokkaan.": "kyllä~ei",
   "Menet hissillä.": "ei~kyllä",
   "Kuuntelet opettajaa.": "kyllä~ei",
   "Palaat hakemaan piirustuksesi.": "ei~kyllä",
   "Menet piiloon vessaan.": "ei~kyllä",
   "Kävelet rauhassa ulos.": "kyllä~ei"
  },
  "match|Mitä kyltti tarkoittaa? Yhdistä.": {
   "#fi2s-om-s-slokk": "palosammutin",
   "#fi2s-om-s-nod": "tästä pääsee ulos",
   "#fi2s-om-s-mote": "täällä kaikki tapaavat",
   "#fi2s-om-s-alarm": "palohälytys"
  },
  "ask|Mieti ja rastita.": {
   "Olet vessassa, kun hälytys soi. Mitä teet?": "Menen ulos lähimmästä ovesta.~Odotan vessassa, kunnes joku hakee./Etsin ensin luokkani.",
   "Huomaat, että kaveri puuttuu kokoontumispaikalta. Mitä teet?": "Kerron opettajalle.~Palaan sisään etsimään kaveria./Odotan vielä vähän aikaa.",
   "Miksi opettaja laskee kaikki?": "Hän näkee, puuttuuko joku.~Hän opettaa laskemista./Hän palkitsee nopeimman.",
   "Miksi harjoittelemme, vaikka mikään ei pala?": "Silloin osaamme toimia oikein.~Silloin saamme juosta käytävällä./Silloin palokunta saa tauon.",
   "Käytävä on täynnä savua, eikä luokasta ole muuta reittiä ulos. Mitä luokka tekee?": "Suljemme oven, menemme ikkunaan ja soitamme 112.~Juoksemme nopeasti savun läpi./Menemme hissillä alas."
  }
 },
 "G2-686": {
  "match|Kuka tulee auttamaan? Yhdistä.": {
   "#ambulans-norden": "mummo kaatui",
   "#fi2s-om-poliisiauto": "murto",
   "#brannbil": "liekkejä"
  },
  "tf|Onko hätä? Soitatko numeroon 112? Ympyröi kyllä tai ei.": {
   "Nainen makaa maassa eikä vastaa.": "kyllä~ei",
   "Lapsi on pudonnut veteen.": "kyllä~ei",
   "Joku murtautuu taloon.": "kyllä~ei",
   "Lapanen on hukassa.": "ei~kyllä",
   "Naapurin talo palaa.": "kyllä~ei",
   "Pikkuveli ei saa henkeä.": "kyllä~ei",
   "Polvessa on pieni naarmu.": "ei~kyllä",
   "Tablettisi akku on tyhjä.": "ei~kyllä",
   "Kissa ei tule sisälle.": "ei~kyllä",
   "Kotiavain jäi kouluun.": "ei~kyllä"
  },
  "match|Olet soittanut numeroon 112. Mitä vastaat? Yhdistä.": {
   "”Vastaako hän sinulle?”": "Ei, mutta hän hengittää.",
   "”Mitä on tapahtunut?”": "Poika putosi puusta.|Keittiössä palaa.|Kaksi autoa törmäsi.|Joku putosi jäihin.|Pyöräilijä kaatui.",
   "”Missä olet?”": "Leikkipuistossa, Koivutie 4, Metsälä.|Kotona, Rantatie 7, Järvelä.|Koulun edessä, Myllytie 2, Harjula.|Uimarannalla, Rantatie 1, Rantala.|Kaupan luona, Kauppatie 5, Mäntylä.",
   "”Mikä nimesi on?”": "Olen Noora.|Olen Omar.|Olen Elsa.|Olen Yusuf.|Olen Aada.",
   "”Onko joku vielä sisällä?”": "Ei, kaikki ovat pihalla.",
   "”Onko joku loukkaantunut?”": "On, kuljettajan päästä tulee verta.",
   "”Näetkö hänet?”": "Kyllä, hän pitää kiinni jään reunasta.",
   "”Mihin häneen sattuu?”": "Jalkaan, hän ei pääse ylös."
  },
  "ask|Mitä puhelussa kerrotaan? Rastita.": {
   "Missä Ahmed on?": "osoitteessa Mustikkatie 5~koulussa välitunnilla/kaupassa",
   "Mitä Aino tekee seuraavaksi?": "avaa oven~lopettaa puhelun heti/juoksee naapuriin leikkimään",
   "Mitä on tapahtunut?": "Mummo on kaatunut eikä vastaa.|Ukki on kaatunut eikä vastaa.~Keittiössä palaa, ja sieltä tulee savua./Kissa on kadonnut.",
   "Missä Ilona on?": "osoitteessa Poutapolku 6~koulussa välitunnilla/kaupassa",
   "Mitä Leo tekee seuraavaksi?": "avaa oven~lopettaa puhelun heti/juoksee naapuriin leikkimään",
   "Missä Aino on?": "osoitteessa Koivukuja 8~koulussa välitunnilla/kaupassa",
   "Mitä Eetu tekee seuraavaksi?": "avaa oven~lopettaa puhelun heti/juoksee naapuriin leikkimään",
   "Missä Leo on?": "osoitteessa Myllytie 9~koulussa välitunnilla/kaupassa",
   "Mitä Ahmed tekee seuraavaksi?": "avaa oven~lopettaa puhelun heti/juoksee naapuriin leikkimään",
   "Missä Eetu on?": "osoitteessa Käpytie 3~koulussa välitunnilla/kaupassa",
   "Mitä Ilona tekee seuraavaksi?": "avaa oven~lopettaa puhelun heti/juoksee naapuriin leikkimään"
  },
  "ask|Mieti ja rastita.": {
   "Puhelussa kysytään paljon. Lähteekö apu silti nopeasti?": "Kyllä, apu lähtee jo puhelun aikana.~Ei, apu lähtee vasta puhelun jälkeen./Ei, ensin täytetään lomake.",
   "Et tiedä osoitetta. Mitä teet?": "Kerron, mitä näen ympärilläni.~Lopetan puhelun ja odotan./Keksin jonkin osoitteen.",
   "Olet kotona aikuisen kanssa, ja keittiössä palaa. Kuka soittaa?": "aikuinen, kun olette ulkona~minä, sisällä keittiön ovella/ei kukaan, koska palokunta näkee savun",
   "Miksi et saa lopettaa puhelua itse?": "Saatan saada vielä ohjeita.~Puhelu maksaa silloin enemmän./Puhelin menee silloin lukkoon.",
   "Miksi pitää kertoa myös kunta?": "Sama tien nimi voi olla monessa kunnassa.~Kunta maksaa puhelun./Päivystäjä asuu siellä."
  }
 },
 "G2-611": {
  "match|Mitä voi tapahtua? Yhdistä.": {
   "Menet ohuelle jäälle.": "putoaminen veteen",
   "Juokset pallon perässä tielle.": "auto voi tulla",
   "Pyöräilet ilman kypärää ja kaadut.": "pää voi vahingoittua",
   "Juokset uima-altaan reunalla.": "liukastuminen",
   "Lähetät kuvan kysymättä lupaa.": "kaverille paha mieli",
   "Tönit portaissa.": "joku voi pudota",
   "Kiipeät ylös hakemaan keksejä.": "hylly voi kaatua",
   "Syöt marjan, jota et tunne.": "vatsa kipeäksi"
  },
  "ask|Mitä valitset? Rastita.": {
   "Kaveri haluaa, että menet jäälle. Mitä valitset?": "Pysyn rannalla.~Menen ensin ja kokeilen, kestääkö jää./Kävelen varpaillani.",
   "Olet koulussa pyörän kanssa. Kypärä jäi kotiin. Mitä valitset?": "Talutan pyörän kotiin.~Ajan nopeasti, niin olen kotona, ennen kuin kukaan näkee./Ajan pipo päässä.",
   "Olet niin vihainen, että haluat lyödä. Mitä valitset?": "Hengitän kolme kertaa ja menen kauemmas.~Lyön pöytää ja huudan./Lyön vain vähän, en kovaa.",
   "Pöydällä on tulitikkuja. Mitä valitset?": "En koske niihin vaan kerron aikuiselle.~Sytytän vain yhden./Laitan ne taskuun.",
   "Pallo vierii tielle. Mitä valitset?": "Pysähdyn jalkakäytävälle.~Juoksen perään, ennen kuin auto tulee./Lähetän kaverin hakemaan sen.",
   "Vieras koira on sidottu kaupan eteen. Mitä valitset?": "En koske siihen vaan odotan omistajaa.~Silitän sitä nopeasti päästä./Annan sille palan eväsleipää.",
   "Kaveri haluaa kokeilla, palaako paperi. Mitä valitset?": "Sanon ei ja haen aikuisen.~Katson vierestä, mitä tapahtuu./Pidän vesilasia valmiina.",
   "Riidassa tekisi mieli sanoa jotakin ilkeää. Mitä valitset?": "Olen hetken hiljaa ja mietin.~Sanon sen, mutta kuiskaan./Sanon sen ja juoksen pois.",
   "Muut nauravat kaverille, joka kaatui. Mitä valitset?": "En naura mukana vaan menen kaverin luo.~Nauran vähän, jotta kuulun joukkoon./Katson muualle ja kävelen ohi.",
   "Kaveri haluaa ylittää junaradan. Mitä valitset?": "Kierrän alikulun kautta.~Ylitän radan nopeasti, kun junaa ei näy./Menen, jos kaverikin menee."
  },
  "match|Mikä on viisas valinta? Yhdistä.": {
   "Järvellä on ohut jää.": "rannalla",
   "Portaissa on ruuhka.": "odotan ja pidän kaiteesta",
   "Pallo karkaa pihalta tielle.": "pysähdyn ja katson",
   "Sinulla on hauska kuva kaverista.": "kysyn luvan",
   "Lähdet pyöräilemään.": "ensin kypärä",
   "Näet marjan, jota et tunne.": "jätän sen",
   "Keksit ovat ylähyllyllä.": "pyydän aikuista",
   "Uima-altaan reuna on märkä.": "kävelen"
  },
  "ask|Mieti ja rastita.": {
   "Leea pysähtyi ja valitsi heti. Mikä askel häneltä unohtui?": "miettiminen~pysähtyminen/valitseminen",
   "Mikä valinta voi odottaa huomiseen?": "minkä kirjan lainaan~autanko, kun joku on pudonnut veteen/laitanko nyt kypärän",
   "Miksi hengitämme rauhassa, kun olemme vihaisia?": "Aivot saavat aikaa ajatella.~Kasvot muuttuvat punaisiksi./Toinen ehtii karkuun.",
   "Samu lupasi hypätä varaston katolta, ennen kuin mietti. Nyt häntä pelottaa. Mitä hän voi tehdä?": "sanoa, että hän muutti mielensä~hypätä silti, koska lupasi/mennä piiloon",
   "Valinta on tärkeä, etkä tiedä, mikä on turvallista. Mikä on viisasta?": "kysyä aikuiselta~tehdä samoin kuin kaikki muut/arpoa kolikolla"
  }
 },
 "G2-808": {
  "sort|Onko tämä minäviesti? Ympyröi kyllä tai ei.": {
   "Minusta on kurjaa, kun leikki loppuu kesken.": "kyllä~ei",
   "Sinä et osaa mitään.": "ei~kyllä",
   "Minusta on mukavaa, kun kysyt minua mukaan.": "kyllä~ei",
   "Toivon, että saan puhua loppuun.": "kyllä~ei",
   "Sinä olet ihan tyhmä.": "ei~kyllä",
   "Sinä pilaat minun pelini.": "ei~kyllä",
   "Sinun vuoksesi me häviämme.": "ei~kyllä",
   "Et ikinä anna kenenkään leikkiä.": "ei~kyllä",
   "Minua jännittää, kun kaikki katsovat.": "kyllä~ei",
   "Minua harmittaa, kun joku etuilee jonossa.": "kyllä~ei"
  },
  "match|Mitä minäviestissä toivotaan? Yhdistä.": {
   "Minua harmittaa, kun otat kynäni kysymättä.": "kysyt ensin",
   "Minusta tuntuu ikävältä, kun jään leikin ulkopuolelle.": "mukaan",
   "Minua pelottaa, kun ajat pyörällä aivan lähelle.": "kauempana",
   "En kuule opettajaa, kun juttelet minulle tunnilla.": "välitunnilla",
   "Minua suututtaa, kun torni kaatuu taas.": "kierrät"
  },
  "ask|Mikä on hyvä tapa sanoa asia? Rastita.": {
   "Elsa ei ehdi vastata, kun Omar vastaa hänen puolestaan. Mitä Elsa voi sanoa?": "”Toivon, että saan vastata itse.”~”Sinä luulet aina olevasi kaikkia muita viisaampi.”/”Ole hiljaa!”",
   "Kaveri halaa, mutta Eetu ei halua halata. Mitä Eetu voi sanoa?": "”En halua halata nyt. Vilkutetaan!”~”Hyi, mene pois!”/”Kukaan muukaan ei halua ikinä halata sinua.”",
   "Leo on ottanut Ainon pipon. Mitä Aino voi sanoa?": "”Minua harmittaa. Toivon, että annat pipon takaisin.”~”Sinä olet varas, eikä kukaan pidä sinusta.”/”Otan sinun reppusi!”",
   "Veli laulaa, kun Venla lukee. Mitä Venla voi sanoa?": "”En pysty keskittymään. Voitko laulaa keittiössä?”~”Sinulla on kamala ääni.”/”Et saa enää ikinä laulaa missään, kun minä olen kotona.”",
   "Sovitte peli-illasta, mutta kaveri unohti sen. Mitä voit sanoa?": "”Minusta tuntui kurjalta odottaa.”~”Olet maailman huonoin kaveri.”/”Minäkin unohdan sinut seuraavalla kerralla.”"
  }
 },
 "G2-809": {
  "match|Miltä lapsesta tuntuu? Yhdistä.": {
   "Hän tärisee ja menee aikuisen taakse. #fi2s-oy1-peur": "peloissaan",
   "Hänen silmänsä ovat märät, ja suu on alaspäin. #fi2s-oy1-tristesse": "surullinen",
   "Hän hymyilee ja hyppii. #fi2s-oy1-joie": "iloinen",
   "Hän puristaa kädet nyrkkiin ja huutaa. #fi2s-oy1-colere": "vihainen",
   "Hän piiloutuu tuolin taakse ja pitää korviaan kiinni. #fi2s-oy1-peur": "peloissaan",
   "Hän istuu pää painuksissa ja nyyhkyttää. #fi2s-oy1-tristesse": "surullinen",
   "Hän polkee jalkaa ja paiskaa oven kiinni. #fi2s-oy1-colere": "vihainen",
   "Hän taputtaa ja nauraa ääneen. #fi2s-oy1-joie": "iloinen",
   "Hän puristaa hampaat yhteen ja rypistää otsaansa. #fi2s-oy1-colere": "vihainen",
   "Hän jähmettyy ja pitää lujasti kädestä. #fi2s-oy1-peur": "peloissaan",
   "Hän tanssii ja laulaa. #fi2s-oy1-joie": "iloinen",
   "Hän painaa pään pöytään, ja kyynel valuu. #fi2s-oy1-tristesse": "surullinen",
   "Hän puhuu hiljaa ja pyyhkii silmiään. #fi2s-oy1-tristesse": "surullinen",
   "Hän vetää peiton korviin ja kuuntelee. #fi2s-oy1-peur": "peloissaan",
   "Hän heittää pipon lattialle ja huutaa. #fi2s-oy1-colere": "vihainen",
   "Hän hihkuu ja hyppii paikallaan. #fi2s-oy1-joie": "iloinen",
   "Hän loikkii ja heiluttaa käsiään. #fi2s-oy1-joie": "iloinen",
   "Hänen kasvonsa punoittavat, ja hän karjaisee. #fi2s-oy1-colere": "vihainen",
   "Hänen polvensa tärisevät, ja sydän hakkaa. #fi2s-oy1-peur": "peloissaan",
   "Hän kävelee hitaasti ja nyyhkyttää. #fi2s-oy1-tristesse": "surullinen"
  },
  "sort|Kaveri on surullinen. Auttaako tämä? Ympyröi kyllä tai ei.": {
   "Otat kuvan hänestä.": "ei~kyllä",
   "Naurat hänelle.": "ei~kyllä",
   "Istut hänen viereensä.": "kyllä~ei",
   "Sanot: ”Älä ole vauva.”": "ei~kyllä",
   "Kerrot muille, että hän itkee.": "ei~kyllä",
   "Kuuntelet, mitä hän kertoo.": "kyllä~ei",
   "Kysyt: ”Mikä hätänä?”": "kyllä~ei",
   "Matkit hänen ääntään.": "ei~kyllä",
   "Haet aikuisen, jos hän haluaa.": "kyllä~ei",
   "Kysyt, haluaako hän mukaan leikkiin.": "kyllä~ei"
  },
  "ask|Lue vihje. Miltä lapsesta tuntuu? Rastita.": {
   "Ilona hymyilee ja taputtaa käsiään, kun hän saa kirjeen.": "Hän on iloinen.~Hän on vihainen./Hän on peloissaan.",
   "Onnin kaveri muutti pois. Onni katsoo lattiaan, ja kyynel valuu poskelle.": "Hän on surullinen.~Hän on ylpeä./Hän on innoissaan.",
   "Omar sai solmun auki itse. Hän nostaa leukansa ja näyttää sen kaikille.": "Hän on ylpeä.~Hän on surullinen./Hän on peloissaan.",
   "Yusuf puristaa nyrkkinsä. Hänen kasvonsa ovat punaiset, ja hän tömistää jalkaa.": "Hän on vihainen.~Hän on iloinen./Hän on väsynyt.",
   "Elsa haukottelee ja nojaa päätään käteen.": "Hän on väsynyt.~Hän on innoissaan./Hän on peloissaan.",
   "Saaran sydän hakkaa. Hän pitää aikuisen kädestä, kun iso koira haukkuu.": "Hän on peloissaan.~Hän on ylpeä./Hän on väsynyt."
  },
  "ask|Mitä voit tehdä? Rastita.": {
   "Kaveri on vihainen ja haluaa olla hetken yksin. Mitä teet?": "Annan hänen rauhoittua.~Seuraan häntä joka paikkaan ja kyselen./Huudan takaisin.",
   "Kaveri istuu yksin ja katsoo lattiaan. Mitä teet ensin?": "Kysyn, miltä hänestä tuntuu.~Kerron hänelle vitsejä./Lähden pois.",
   "Et tiedä, onko kaveri surullinen vai väsynyt. Mitä teet?": "Kysyn häneltä.~Arvaan ja kerron arvaukseni koko luokalle./Unohdan asian.",
   "Kaveria jännittää esitelmä. Mitä voit sanoa?": "”Minä kuuntelen sinua.”~”Kaikki huomaavat kyllä jokaisen virheen.”/”Ei sinua saa jännittää.”"
  },
  "ask|Mitä lapset tuntevat? Rastita.": {
   "Miltä Leo näyttää?": "iloinen~väsynyt/peloissaan",
   "Miltä Väinö näyttää?": "surullinen~iloinen/ylpeä",
   "Miltä Aino näyttää?": "iloinen~väsynyt/peloissaan",
   "Miltä Omar näyttää?": "peloissaan~iloinen/ylpeä",
   "Miltä Elsa näyttää?": "iloinen~väsynyt/peloissaan",
   "Miltä Eetu näyttää?": "vihainen~iloinen/väsynyt",
   "Miltä Sofia näyttää?": "iloinen~väsynyt/peloissaan",
   "Miltä Onni näyttää?": "peloissaan~iloinen/ylpeä",
   "Miltä Yusuf näyttää?": "iloinen~väsynyt/peloissaan",
   "Miltä Venla näyttää?": "surullinen~ylpeä/iloinen"
  }
 },
 "G2-810": {
  "sort|Tekeekö hyvä kaveri näin? Ympyröi kyllä tai ei.": {
   "Hän nauraa, kun epäonnistut.": "ei~kyllä",
   "Hän auttaa, kun kaadut.": "kyllä~ei",
   "Hän kertoo salaisuutesi muille.": "ei~kyllä",
   "Hän odottaa vuoroaan.": "kyllä~ei",
   "Hän pyytää anteeksi, kun on aihetta.": "kyllä~ei",
   "Hän kuuntelee sinua.": "kyllä~ei",
   "Hän kysyy sinua mukaan.": "kyllä~ei",
   "Hän rikkoo tavaroitasi tahallaan.": "ei~kyllä",
   "Hän sanoo: ”Et saa leikkiä muiden kanssa.”": "ei~kyllä",
   "Hän päättää aina kaikesta.": "ei~kyllä"
  },
  "ask|Mikä on reilua? Rastita.": {
   "Molemmat haluavat olla maalivahtina. Mikä on reilua?": "Vaihdetaan puoliajalla.~Pelataan ilman maalivahtia eikä puhuta enää toisillemme./Pallon omistaja on aina maalissa.",
   "Yksi keksi on jäljellä, ja teitä on kaksi. Mikä on reilua?": "Jaetaan keksi kahtia.~Nopeampi saa sen./Isompi saa sen, koska hän tarvitsee enemmän ruokaa.",
   "Toinen haluaa pelata jalkapalloa, toinen piirtää. Mikä on reilua?": "Tehdään ensin toista ja sitten toista.~Se päättää, joka on syntynyt ensin./Riidellään, kunnes kello soi.",
   "Kaksi haluaa saman keinun. Mikä on reilua?": "Keinutaan vuorotellen.~Se saa keinun, joka huutaa kovempaa./Kumpikaan ei keinu enää ikinä.",
   "Kaatoit vahingossa kaverin tornin. Mikä on reilua?": "Pyydän anteeksi ja autan.~Sanon, että se oli ruma./Kävelen pois."
  },
  "ask|Mieti ja rastita.": {
   "Miksi riita alkoi?": "He halusivat erilaisen majan.|He halusivat pelata eri pelejä.|Leo väritti taivaan kysymättä.|Kirja oli kastunut.|Nappula siirtyi liian pitkälle.~Eetu ei saanut tulla ulos./Aino oli hukannut oksan, jonka Eetu löysi metsästä./Pallo oli rikki./Omar ei osannut pelata koripalloa niin hyvin kuin Elsa./Ilonan kynä katosi./Juliste oli liian pieni kahdelle taiteilijalle./Sofia ei halunnut lukea./Väinö oli lainannut kirjan ensin jollekulle toiselle./Peli oli Venlan mielestä tylsä./Yusuf ei päässyt pelaamaan, koska muita oli jo neljä."
  }
 },
 "G2-817": {
  "sort|Haetko heti aikuisen? Ympyröi kyllä tai ei.": {
   "Joku sai isomman palan kakkua.": "ei~kyllä",
   "Kaveri putosi kiipeilytelineestä.": "kyllä~ei",
   "Joku lauloi vähän väärin.": "ei~kyllä",
   "Joku jää yksin joka välitunti.": "kyllä~ei",
   "Joku menee heikolle jäälle.": "kyllä~ei",
   "Joku istuu takapenkillä, jonka sinä halusit.": "ei~kyllä",
   "Kaveri haluaa leikkiä eri leikkiä kuin sinä.": "ei~kyllä",
   "Kaveri otti punaisen kynän ennen sinua.": "ei~kyllä",
   "Joku lyö toista.": "kyllä~ei",
   "Kaveri väritti kukan mustaksi.": "ei~kyllä",
   "Isompi oppilas vaatii rahaa.": "kyllä~ei",
   "Joku saa ilkeitä viestejä joka ilta.": "kyllä~ei"
  },
  "ask|Kenelle kerrot? Rastita.": {
   "Joku on ilkeä bussissa. Kenelle kerrot heti?": "kuljettajalle~en kenellekään/vain pikkusiskolle",
   "Joku satutti sinua koulussa. Kenelle kerrot heti?": "opettajalle~en kenellekään/vain pikkusiskolle",
   "Joku ottaa pipon päästäsi joka koulumatkalla. Kenelle kerrot?": "kotiväelle~en kenellekään/vain pikkusiskolle",
   "Joku satuttaa sinua harjoituksissa. Kenelle kerrot heti?": "valmentajalle~en kenellekään/vain pikkusiskolle",
   "Joku roiskii vettä kasvoillesi uimahallissa eikä lopeta. Kenelle kerrot?": "uinninvalvojalle~en kenellekään/vain pikkusiskolle",
   "Joku kiusaa sinua iltapäiväkerhossa. Kenelle kerrot heti?": "ohjaajalle~en kenellekään/vain pikkusiskolle"
  },
  "sort|Kerrotko aikuiselle, vai sovitteko itse? Rastita.": {
   "Kaveri ei uskalla tulla kouluun.": "kerron~sovimme itse",
   "Haluatte kumpikin saman keinun.": "sovimme itse~kerron",
   "Joku heittelee kiviä autojen päälle.": "kerron~sovimme itse",
   "Kaveri löi päänsä ja voi pahoin.": "kerron~sovimme itse",
   "Joku sytyttää tulitikkuja pyörävarastossa.": "kerron~sovimme itse",
   "Molemmat haluavat aloittaa pelin.": "sovimme itse~kerron",
   "Kaveri lainasi kumiasi kysymättä.": "sovimme itse~kerron",
   "Kaveri haluaa leikkiä eri leikkiä kuin sinä.": "sovimme itse~kerron",
   "Isompi oppilas vaatii rahaa.": "kerron~sovimme itse",
   "Sama lapsi jätetään aina yksin.": "kerron~sovimme itse",
   "Kaveri otti punaisen kynän ennen sinua.": "sovimme itse~kerron",
   "Kaveri etuili sinun ohitsesi hyppynarujonossa.": "sovimme itse~kerron"
  },
  "ask|Mitä teet? Rastita.": {
   "Kaveri kertoo, että häntä lyödään, mutta pyytää: ”Älä kerro kenellekään.” Mitä teet?": "Kerron aikuiselle.~Pidän salaisuuden, koska lupasin olla hiljaa./Lyön lyöjää.",
   "Kaveri unohti jumppavaatteet. Tarvitseeko asiasta kertoa opettajalle?": "Ei, hän voi kertoa siitä itse.~Kyllä, ja mahdollisimman kovalla äänellä./Kyllä, joka päivä.",
   "Kerroit opettajalle, mutta kiusaaminen jatkuu. Mitä teet?": "Kerron uudestaan ja myös toiselle aikuiselle.~En kerro enää kenellekään./Jään kotiin.",
   "Joku kiipeää katolle. Hän sanoo: ”Kantelupukki, jos kerrot!” Mitä teet?": "Haen aikuisen.~Kiipeän perässä, jotta hän ei ole yksin./Nauran.",
   "Joku etuili lounasjonossa. Mitä teet ensin?": "Sanon: ”Jonon pää on tuolla.”~Huudan, että hän on koko koulun tyhmin./Soitan kotiin."
  },
  "ask|Mieti ja rastita.": {
   "Mikä kysymys auttaa sinua päättämään?": "Tarvitseeko joku apua?~Kuka saa tästä eniten moitteita ja jälki-istuntoa?/Kuka on suosituin?",
   "Joku sanoo sinulle: ”Kantelupukki!”, kun hait apua. Mitä ajattelet?": "Tein oikein.~En hae enää koskaan apua kenellekään./Minun pitää pyytää häneltä anteeksi.",
   "Miksi pelottava salaisuus kerrotaan?": "Silloin aikuinen voi auttaa.~Silloin kaikki tietävät./Silloin on hauskaa."
  }
 },
 "G2-815": {
  "match|Kuka voi auttaa? Yhdistä.": {
   "terveydenhoitaja #skolskoterska": "Hän mittaa pituuden ja kuuntelee, miten voit.",
   "opettaja #occupations/teacher": "Hän on kanssasi luokassa joka päivä.",
   "valmentaja #fi2s-sm-valmentaja": "Hän on kentällä, kun pelaat joukkueessa.",
   "Lasten ja nuorten puhelin 116 111 #fi2s-om-puhelin": "Sinne voi soittaa, vaikka ei kerro nimeään.",
   "koulukuraattori #fi2s-sm-kuraattori": "Hänen kanssaan voi jutella kavereista ja mielestä.",
   "iltapäiväkerhon ohjaaja #fi2s-sm-ohjaaja": "Hän on kanssasi koulupäivän jälkeen.",
   "isovanhempi #fi2s-sm-mummi": "Hän on tuntenut sinut vauvasta asti.",
   "rehtori #fi2s-sm-rehtori": "Hän vastaa koko koulusta."
  },
  "sort|Tekeekö turvallinen aikuinen näin? Ympyröi kyllä tai ei.": {
   "Hän auttaa etsimään ratkaisun.": "kyllä~ei",
   "Hän kuuntelee loppuun asti.": "kyllä~ei",
   "Hän uskoo sinua.": "kyllä~ei",
   "Hän katsoo koko ajan puhelinta.": "ei~kyllä",
   "Hän sanoo: ”Hyvä, että kerroit.”": "kyllä~ei",
   "Hän on rauhallinen, vaikka asia on vaikea.": "kyllä~ei",
   "Hän uhkaa sinua, jos kerrot muille.": "ei~kyllä",
   "Hän nauraa huolellesi.": "ei~kyllä",
   "Hän sanoo: ”Olet liian iso itkemään.”": "ei~kyllä",
   "Hän pyytää sinua pitämään pelottavan salaisuuden.": "ei~kyllä"
  },
  "ask|Mitä teet? Rastita.": {
   "Ensimmäinen aikuinen ei ehtinyt kuunnella. Mitä teet?": "Puhun toiselle aikuiselle.~Ajattelen, ettei huoleni ole tärkeä kenellekään./Suutun kaverille.",
   "Miltä huoli voi tuntua kehossa?": "möykyltä vatsassa~samalta kuin nauru/iloiselta ja kevyeltä",
   "Vatsaan sattuu joka aamu, koska koulu jännittää. Mitä teet?": "Kerron aikuiselle, johon luotan.~En sano mitään, ennen kuin olen aikuinen./Sanon, ettei mikään ole vialla.",
   "Joku aikuinen sanoo: ”Tämä on meidän salaisuutemme, älä kerro.” Se tuntuu pahalta. Mitä teet?": "Kerron toiselle aikuiselle.~Pidän salaisuuden, koska aikuiset ovat aina oikeassa./Unohdan sen.",
   "Sanoja on vaikea löytää. Mikä voi auttaa?": "Piirrän tai kirjoitan huoleni.~Odotan, että aikuinen arvaa sen itse joskus./Hymyilen koko ajan.",
   "Kuka vastaa numerossa 116 111?": "aikuinen, joka kuuntelee lapsia ja nuoria~opettaja, joka auttaa läksyissä/lääkäri, joka lähettää ambulanssin"
  },
  "ask|Mieti ja rastita.": {
   "Kaksi kaveria valmistelee opettajalle yllätysjuhlaa. Saatko pitää sen salassa?": "Saan, se on mukava yhteinen salaisuus.~En, kaikki pitää aina kertoa./En, juhla on vaarallinen.",
   "Kerroit isälle huolesi, ja olo helpottui. Miksi?": "En ole enää yksin asian kanssa.~Isä unohti asian heti./Isä suuttui minulle.",
   "Mistä tiedät, että aikuinen on sinulle turvallinen?": "Hän kuuntelee, ja oloni on hyvä.~Hän on suvun vanhin./Hän antaa karkkia.",
   "Aikuinen lupaa: ”En kerro tätä kenellekään.” Sinulla on hätä. Mitä hänen pitää silti tehdä?": "Hakea sinulle apua.~Pitää lupauksensa./Unohtaa koko asia.",
   "Ukki asuu kaukana, mutta hän on turvallinen aikuinen. Miten kerrot hänelle?": "Soitan hänelle.~En mitenkään, matka on liian pitkä./Odotan ensi kesään.",
   "Lapsi soittaa numeroon 116 111. Pitääkö hänen kertoa nimensä?": "Ei, hän saa jutella nimettömänä.~Kyllä, ja vielä osoitekin./Kyllä, muuten puhelu loppuu."
  }
 },
 "G2-816": {
  "sort|Onko se yksityinen tieto? Ympyröi kyllä tai ei.": {
   "hyvä vitsi": "ei~kyllä",
   "milloin olet yksin kotona": "kyllä~ei",
   "lempivärisi": "ei~kyllä",
   "mistä eläimestä pidät": "ei~kyllä",
   "mikä peli on hauska": "ei~kyllä",
   "salasanasi": "kyllä~ei",
   "lempiruokasi": "ei~kyllä",
   "koulusi nimi": "kyllä~ei",
   "puhelinnumerosi": "kyllä~ei",
   "kotiosoitteesi": "kyllä~ei"
  },
  "ask|Mitä teet? Rastita.": {
   "Ruudulle tulee: ”Voitit puhelimen! Paina tästä!”": "Suljen sen ja kerron aikuiselle.~Painan nopeasti, ennen kuin joku muu voittaa sen./Kirjoitan nimeni ja osoitteeni.",
   "Näet videon, joka pelottaa sinua. Mitä teet?": "Suljen sen ja puhun aikuisen kanssa.~Katson sen loppuun./Lähetän sen pikkusiskolle.",
   "Tuntematon pelaaja kirjoittaa: ”Missä sinä asut?”": "En vastaa vaan kerron aikuiselle.~Kerron vain kadun nimen, en numeroa./Kysyn samaa häneltä.",
   "Kaveri kysyy: ”Mikä sinun salasanasi on?”": "En kerro sitä.~Kerron, koska hän on paras kaverini./Kuiskaan sen hänelle.",
   "Viestissä on linkki: ”Katso, mitä sinusta sanotaan!”": "En avaa sitä vaan näytän sen aikuiselle.~Avaan linkin nopeasti ja suljen sen heti./Lähetän linkin kaverille.",
   "Pelissä vieras kirjoittaa: ”Jutellaan kahdestaan toisessa sovelluksessa.”": "En vaihda vaan näytän viestin kotona.~Vaihdan, jos hän vaikuttaa kivalta./Vaihdan, mutta vain hetkeksi.",
   "Peli pyytää ostamaan lisää kolikoita. Mitä teet?": "Kysyn ensin kotona.~Ostan vain vähän, niin kukaan ei huomaa./Painan, sillä kolikot ovat pelirahaa.",
   "Joku kirjoittaa: ”Lähetä kuva itsestäsi, älä kerro kotona.”": "En lähetä kuvaa vaan kerron heti aikuiselle.~Lähetän vanhan kuvan./Lähetän kuvan, jos hän lähettää ensin omansa.",
   "Ryhmässä nauretaan yhdelle luokkakaverille. Mitä teet?": "En naura mukana vaan kerron aikuiselle.~Lähetän hymiön, jotta en jää porukan ulkopuolelle./Keksin lisää."
  },
  "tf|Kirjoita O (oikein) tai V (väärin).": {
   "Paras kaveri tarvitsee salasanasi.": "väärin~oikein",
   "Kuvastakaan ei näe varmasti, kuka viestin kirjoitti.": "oikein~väärin",
   "Vieraan ikä on varmasti se, jonka hän kertoo.": "väärin~oikein",
   "Poistettu kuva ei voi enää olla kenelläkään.": "väärin~oikein",
   "Netissä kuva voi levitä kauas.": "oikein~väärin",
   "Viestiin ei ole pakko vastata.": "oikein~väärin",
   "Ilmainen palkinto on tavallisesti totta.": "väärin~oikein",
   "Pelissä kannattaa kertoa puhelinnumero.": "väärin~oikein",
   "Outo viesti kannattaa näyttää aikuiselle.": "oikein~väärin",
   "Kaverin kuvaan kysytään lupa ennen lähettämistä.": "oikein~väärin"
  },
  "ask|Mieti ja rastita.": {
   "Kirjoitit suuttuneena ilkeän viestin, mutta et ole vielä lähettänyt sitä. Mikä on viisasta?": "Poistan viestin.~Lähetän sen ja sanon, että se oli vain vitsi./Lähetän sen kahdesti.",
   "Haluat lähettää kaverista kuvan. Mitä teet ensin?": "Kysyn häneltä luvan.~Lisään kuvaan hassut korvat ja viikset./Kysyn luvan toiselta kaverilta.",
   "Tuntematon lupaa peliin rahaa, jos kerrot puhelinnumerosi. Mitä ajattelet?": "Hän voi huijata.~Hän on varmasti rikas ja kiltti ihminen./Numerosta ei ole haittaa.",
   "Pelikaveri sanoo olevansa kahdeksan. Mistä tiedät, että se on totta?": "En voi tietää sitä varmasti.~Hänen kuvassaan on lapsi./Hän osaa pelata.",
   "Kerroit vahingossa koulusi nimen vieraalle. Mitä teet?": "Kerron siitä aikuiselle.~En kerro, koska siitä saa moitteita./Vaihdan koulua."
  }
 },
 "G3-026": {
  "sort|Onko silloin kaamos vai yötön yö? Rastita.": {
   "Ongimme auringossa puoliltaöin. #activities/fishing": "yötön yö~kaamos",
   "On valoisaa, kun menen nukkumaan. #sang": "yötön yö~kaamos",
   "Lamput palavat koko päivän. #lampa": "kaamos~yötön yö",
   "Aurinko ei nouse viikkoihin. #fi2s-sm-kaamos": "kaamos~yötön yö",
   "Aurinko ei laske ollenkaan. #weather/sun": "yötön yö~kaamos",
   "Heijastinta tarvitaan myös päivällä. #refleks": "kaamos~yötön yö",
   "Pihalla on hämärää, kun syömme lounasta. #weather/moon": "kaamos~yötön yö"
  },
  "tf|Kirjoita O (oikein) tai V (väärin).": {
   "Utsjoella aurinko ei laske kesäkuussa.": "oikein~väärin",
   "Utsjoella aurinko ei nouse joulukuussa.": "oikein~väärin",
   "Helsingissä aurinko ei nouse joulukuussa.": "väärin~oikein",
   "Utsjoella on kaamos heinäkuussa.": "väärin~oikein",
   "Helsingissä on kaamos tammikuussa.": "väärin~oikein",
   "Helsingissä aurinko nousee joka päivä.": "oikein~väärin",
   "Lokakuussa aurinko nousee Utsjoellakin.": "oikein~väärin",
   "Utsjoella aurinko paistaa yöllä lokakuussa.": "väärin~oikein",
   "Utsjoella aurinko nousee ja laskee maaliskuussa.": "oikein~väärin",
   "Helsingissä aurinko ei laske kesäkuussa.": "väärin~oikein"
  },
  "letters|Laske.": {
   "Helsingissä aurinko nousee joulukuussa noin kello 9.30 ja laskee noin kello 15.30. Montako tuntia päivä kestää?": "6 h",
   "Helsingissä aurinko nousee maaliskuussa noin kello 6.30 ja laskee noin kello 18.30. Montako tuntia päivä kestää?": "12 h",
   "Helsingissä aurinko nousee kesäkuussa noin kello 4.00 ja laskee noin kello 23.00. Montako tuntia päivä kestää?": "19 h",
   "Helsingissä aurinko nousee syyskuussa noin kello 7.00 ja laskee noin kello 19.00. Montako tuntia päivä kestää?": "12 h",
   "Helsingissä aurinko nousee huhtikuussa noin kello 6.00 ja laskee noin kello 20.00. Montako tuntia päivä kestää?": "14 h"
  },
  "ask|Mikä on oikein? Rastita.": {
   "Missä kuussa Utsjoen kaamos alkaa?": "marraskuussa~elokuussa/helmikuussa",
   "Missä aurinko ei laske kesäkuussa?": "Utsjoella~Helsingissä/ei missään Suomessa",
   "Miksi päivä on Helsingissä joulukuussa lyhyt?": "Aurinko nousee myöhään ja laskee aikaisin.~Aurinko on silloin kylmä./Kello käy nopeammin.",
   "Milloin aurinko palaa Utsjoelle?": "tammikuussa~toukokuussa/syyskuussa",
   "Mitä keskipäivällä näkyy kaamoksen aikaan?": "sinistä hämärää~kirkas aurinko/sama valo kuin kesäkuussa"
  },
  "gap|Miksi näin on? Kirjoita sanat.": {
   "Maapallo on vähän ___.": "vinossa",
   "Kesällä pohjoinen kallistuu ___ päin.": "aurinkoon",
   "Talvella pohjoinen kallistuu ___ auringosta.": "poispäin",
   "Sitä aikaa sanotaan ___.": "kaamokseksi",
   "Maapallo pyörähtää ympäri ___.": "vuorokaudessa",
   "Kesällä pohjoinen on ___ koko kierroksen ajan.": "valossa",
   "Se on ___ yö.": "yötön",
   "Kesällä pohjoinen kallistuu ___ päin ja talvella poispäin.": "aurinkoon",
   "Kesällä pohjoinen kallistuu aurinkoon päin ja talvella ___.": "poispäin",
   "Se johtuu siitä, että maapallo on ___.": "vinossa",
   "Kun pohjoinen kallistuu aurinkoon päin, siellä on ___.": "kesä",
   "Kun se kallistuu poispäin, siellä on ___.": "talvi",
   "Silloin on keskipäivälläkin ___.": "hämärää"
  }
 },
 "G1-635": {
  "match|Mikä kuu se on? Yhdistä.": {
   "#mane2": "puolikuu",
   "#mane1": "kuunsirppi",
   "#mane4": "täysikuu"
  },
  "tf|Kirjoita O (oikein) tai V (väärin).": {
   "Täysikuu on joka yö.": "väärin~oikein",
   "Kuu on lähempänä kuin pilvet.": "väärin~oikein",
   "Kuu näyttää eri viikkoina erilaiselta.": "oikein~väärin",
   "Kuu näkyy taivaalla vain talvella.": "väärin~oikein",
   "Kuun voi nähdä joskus myös päivällä.": "oikein~väärin",
   "Täysikuu on pyöreä.": "oikein~väärin"
  },
  "match|Mitä taivaalla näkyy? Yhdistä.": {
   "kuunsirppi": "Vain kapea reuna näkyy.",
   "täysikuu": "Koko kuu näkyy.",
   "puolikuu": "Puolet kuusta näkyy.",
   "uusikuu": "Kuuta ei näy lainkaan."
  },
  "ask|Mieti ja rastita.": {
   "Tänään on täysikuu. Milloin on seuraava täysikuu?": "noin kuukauden päästä~huomenna/vasta vuoden päästä samana päivänä",
   "Tänä iltana kuuta ei näy, vaikka taivas on kirkas. Mikä kuu silloin on?": "uusikuu~täysikuu/puolikuu",
   "Eilen näkyi kapea sirppi, joka kasvaa. Mitä näkyy muutaman päivän päästä?": "puolikuu~uusikuu/ei mitään, koska kuu on kulunut loppuun",
   "Mistä kuun valo tulee?": "auringosta~kuussa palavasta tulesta/tähdistä",
   "Miksi kuu näyttää välillä puolikkaalta?": "Näemme vain osan sen valoisasta puolesta.~Pilvi peittää aina toisen puolen./Maapallon varjo peittää toisen puolen."
  }
 },
 "G2-902": {
  "ask|Montako astetta? Rastita.": {
   "Montako astetta mittari näyttää? #fi2s-om-t0": "0 °C~5 °C/15 °C",
   "Montako astetta mittari näyttää? #fi2s-om-t25": "25 °C~−15 °C/−25 °C",
   "Montako astetta mittari näyttää? #fi2s-om-t-5": "−5 °C~0 °C/5 °C",
   "Montako astetta mittari näyttää? #fi2s-om-t5": "5 °C~10 °C/−5 °C",
   "Montako astetta mittari näyttää? #fi2s-om-t-15": "−15 °C~−10 °C/15 °C",
   "Montako astetta mittari näyttää? #fi2s-om-t10": "10 °C~15 °C/−10 °C",
   "Montako astetta mittari näyttää? #fi2s-om-t-10": "−10 °C~−5 °C/10 °C",
   "Montako astetta mittari näyttää? #fi2s-om-t15": "15 °C~20 °C/−15 °C",
   "Montako astetta mittari näyttää? #fi2s-om-t20": "20 °C~25 °C/−20 °C"
  },
  "match|Mitä puet ulos? Yhdistä.": {
   "#fi2s-om-t-10": "talvivaatteet",
   "#fi2s-om-t20": "kesävaatteet",
   "#fi2s-om-t10": "ohut takki"
  },
  "fill|Montako astetta? Kirjoita.": {
   "#fi2s-om-t-5": "−5 °C",
   "#fi2s-om-t10": "10 °C",
   "#fi2s-om-t0": "0 °C",
   "#fi2s-om-t15": "15 °C",
   "#fi2s-om-t20": "20 °C",
   "#fi2s-om-t-10": "−10 °C",
   "#fi2s-om-t5": "5 °C",
   "#fi2s-om-t25": "25 °C",
   "#fi2s-om-t-15": "−15 °C"
  },
  "sort|Onko silloin lämpöasteita vai pakkasta? Rastita.": {
   "Järven jää paksunee.": "pakkasta~lämpöasteita",
   "Uimme järvessä.": "lämpöasteita~pakkasta",
   "Lumi narskuu kenkien alla.": "pakkasta~lämpöasteita",
   "Niityllä kukkii.": "lämpöasteita~pakkasta",
   "Lätäkkö on jäässä koko päivän.": "pakkasta~lämpöasteita",
   "Hengitys tekee kuuraa kaulahuiviin.": "pakkasta~lämpöasteita",
   "Lumi sulaa koko yön.": "lämpöasteita~pakkasta",
   "Vettä sataa pisaroina.": "lämpöasteita~pakkasta"
  },
  "letters|Laske.": {
   "Monenako päivänä oli pakkasta?": "3"
  },
  "ask|Mikä lämpötila sopii? Rastita.": {
   "Kuinka kuuma sauna voi olla?": "80 °C~10 °C/21 °C",
   "Missä lämpötilassa vesi alkaa jäätyä?": "0 °C~15 °C/37 °C",
   "Millainen lämpötila sopii luokkaan?": "21 °C~0 °C/80 °C",
   "Mikä on kova pakkanen?": "−20 °C~0 °C/20 °C",
   "Kuinka lämmin on terveen ihmisen keho?": "37 °C~20 °C/80 °C"
  }
 },
 "G2-596": {
  "sort|Sulaako se kuumassa auringonpaisteessa? Ympyröi kyllä tai ei.": {
   "jääpala #fi2s-ox2-isbit": "kyllä~ei",
   "mehujää #summer/popsicle": "kyllä~ei",
   "sakset #classroom/scissors": "ei~kyllä",
   "muki #kitchen tools/cup": "ei~kyllä",
   "suklaa #fi2s-ox2-chokladfast": "kyllä~ei",
   "lumiukko #winter/snowman": "kyllä~ei",
   "voi #At the Supermarket/butter": "kyllä~ei",
   "kivi #fi2s-op-ensten": "ei~kyllä",
   "teräslusikka #teraslusikka": "ei~kyllä",
   "naula #tools/nail": "ei~kyllä"
  },
  "ask|Mieti ja rastita.": {
   "Mehujää valuu kädellesi. Miksi?": "Käsi ja ilma lämmittävät sitä.~Mehujää on jo liian vanhaa./Mehussa on paljon sokeria.",
   "Voi on aivan pehmeää. Mitä on tapahtunut?": "Se on lämmennyt pöydällä.~Se on jäätynyt./Se on vanhentunut.",
   "Kynttilä palaa. Mitä kynttilää pitkin valuu?": "sulaa steariinia~vettä ilmasta/hunajaa",
   "Haluat, että pehmeä suklaa kovettuu. Mihin laitat sen?": "jääkaappiin~aurinkoon/takan reunalle",
   "Mikä sulattaa lumiukon nopeimmin?": "suojasää ja vesisade~pakkanen ja tähtitaivas/kylmä yö",
   "Miksi jäätelö viedään kaupasta kotiin kylmälaukussa?": "Se sulaisi muuten matkalla.~Se tarvitsee pimeän paikan./Se on silloin kevyempi kantaa.",
   "Miksi suklaa on kesällä autossa pehmeää?": "Autossa on kuuma.~Suklaa on liian vanhaa./Auto tärisee.",
   "Kynttilä sammutetaan. Mitä sulalle steariinille tapahtuu?": "Se kovettuu.~Se muuttuu vedeksi./Se jää nesteeksi.",
   "Räystäästä roikkuu jääpuikko. Milloin se alkaa tippua?": "kun sää lämpenee~kun pakkanen kiristyy/kun tuuli lakkaa",
   "Vesipullo unohtui pakastimeen. Mitä vedelle kävi?": "Se jäätyi.~Se haihtui./Se muuttui lumeksi.",
   "Mistä saat varmasti tietää, sulaako jokin lämpimässä vedessä?": "Kokeilen ja katson.~Tunnustelen sitä, kun se on kylmä./Kysyn, mistä se on ostettu.",
   "Iso ja pieni jääpala ovat auringossa. Kumpi sulaa ensin?": "pieni~iso/molemmat yhtä aikaa",
   "Suklaa suli taskussa ja kovettui taas. Mitä se on nyt?": "Se on yhä suklaata.~Se on aivan uutta ainetta./Se on voita.",
   "Lämmitämme munan ja voin pannulla. Sitten ne jäähtyvät. Kumpi muuttuu taas samanlaiseksi kuin ennen?": "voi~muna/ei kumpikaan",
   "Miksi pakastemarjat viedään kaupasta suoraan pakastimeen?": "jotta ne eivät ehdi sulaa~jotta ne kasvavat isommiksi/jotta niistä tulee makeampia"
  },
  "tf|Voiko näin käydä? Ympyröi kyllä tai ei.": {
   "Sulanut voi kovettuu jääkaapissa. #fi2s-ox2-smorsmalt": "kyllä~ei",
   "Kakku voi muuttua takaisin jauhoiksi ja muniksi. #sockerkaka": "ei~kyllä",
   "Vesi voi jäätyä pakastimessa. #fi2s-ox2-vattenpol": "kyllä~ei",
   "Palanut paperi voi tulla ehjäksi. #fi2s-on2-verbrandpapier": "ei~kyllä",
   "Sulanut suklaa voi kovettua taas. #fi2s-ox2-chokladsmalt": "kyllä~ei",
   "Paistettu muna voi muuttua raa’aksi. #fi2s-on2-gebakkenei": "ei~kyllä",
   "Leipä voi muuttua takaisin taikinaksi. #bakery/bread": "ei~kyllä",
   "Sula steariini voi kovettua taas. #fi2s-ox2-stearinsmalt": "kyllä~ei"
  }
 },
 "G2-744": {
  "ask|Mieti ja rastita.": {
   "Mitä hiustenkuivaaja tekee?": "Se haihduttaa veden hiuksista.~Se jäädyttää hiukset./Se imee veden koneeseen.",
   "Lattia pyyhitään, ja se kuivuu. Mihin vesi menee?": "ilmaan~kellariin/kenkiin",
   "Haluat, ettei lasin vesi katoa. Mitä teet?": "Laitan lasiin kannen.~Siirrän lasin aurinkoon./Puhallan veteen.",
   "Missä lätäkkö kuivuu nopeimmin?": "auringossa~kylmässä varjossa/auton alla",
   "Missä märkä lapanen kuivuu nopeimmin?": "lämpimän patterin lähellä~suljetussa muovipussissa/repun pohjalla",
   "Miksi pyykki kuivuu ulkona tuulisena päivänä nopeasti?": "Tuuli vie kosteuden pois.~Tuuli tuo lisää vettä./Tuuli tekee vaatteista ohuempia.",
   "Miksi kattilan vesi vähenee, kun se kiehuu pitkään?": "Vesi muuttuu höyryksi.~Kattila imee veden itseensä./Vesi kutistuu kuumana.",
   "Miksi keittiön ikkuna huurtuu, kun keitto kiehuu?": "Vesihöyry muuttuu ikkunassa vedeksi.~Lasi alkaa sulaa reunoilta./Kattilan savu tarttuu lasiin.",
   "Missä märkä uimapyyhe kuivuu nopeimmin?": "levitettynä narulla~rutussa lattialla/uimakassin pohjalla",
   "Vesilasi jäi pöydälle loman ajaksi. Mitä lasissa on loman jälkeen?": "vähemmän vettä kuin ennen~enemmän vettä kuin ennen/jäätä",
   "Lätäkön vesi on nyt ilmassa. Miten se voi tulla takaisin alas?": "sateena~hiekkana ja pölynä/ei enää koskaan",
   "Leveässä vadissa ja kapeassa lasissa on yhtä paljon vettä. Kumpi kuivuu ensin?": "leveä vati~kapea lasi/molemmat yhtä aikaa",
   "Kannen alla on pisaroita. Mistä ne tulivat?": "Höyry muuttui taas vedeksi.~Kansi on tehty jäästä./Kansi joi vettä lasista.",
   "Kaksi samanlaista lasia: toinen auringossa, toinen varjossa. Kummassa on viikon päästä vähemmän vettä?": "auringossa~varjossa/kummassakin yhtä paljon",
   "Lattia on märkä. Avaat ikkunan, ja tuuli puhaltaa sisään. Mitä tapahtuu?": "Lattia kuivuu nopeammin.~Lattia kuivuu hitaammin kuin ennen./Lattia ei kuivu enää."
  }
 },
 "G2-691": {
  "sort|Liukeneeko se veteen? Ympyröi kyllä tai ei.": {
   "hiekka #fi2s-om-sandhaug": "ei~kyllä",
   "sokeri #zucker": "kyllä~ei",
   "suola #salz": "kyllä~ei",
   "pikkukivet #smasten": "ei~kyllä",
   "teräslusikka #teraslusikka": "ei~kyllä",
   "hunaja #breakfast/honey": "kyllä~ei",
   "öljy #fi2s-on1-olie": "ei~kyllä"
  },
  "tf|Kirjoita O (oikein) tai V (väärin).": {
   "Öljy kelluu veden päällä.": "oikein~väärin",
   "Hiekka vajoaa pohjalle.": "oikein~väärin",
   "Kivi liukenee, kun sekoitat kauan.": "väärin~oikein",
   "Kokeen vettä saa maistaa.": "väärin~oikein",
   "Suolavesi voi näyttää kirkkaalta.": "oikein~väärin",
   "Sokeri jää kellumaan veden pinnalle.": "väärin~oikein",
   "Sekoittaminen auttaa sokeria liukenemaan.": "oikein~väärin",
   "Suola värjää veden punaiseksi.": "väärin~oikein"
  },
  "match|Mitä 2A näki lasissa, kun se oli seisonut hetken? Yhdistä.": {
   "suola #fi2s-ox3-mix-salt": "Vesi on taas kirkasta.",
   "hiekka #fi2s-ox3-mix-sand": "Pohjalla on kerros.",
   "punainen mehutiiviste #fi2s-om-saft": "Koko lasi saa värin.",
   "öljy #fi2s-ox3-mix-olja": "Pinnalla kelluu kerros."
  },
  "ask|Mieti ja rastita.": {
   "Haaleassa vedessä on suolaa pohjalla. Miten se liukenee nopeammin?": "Sekoitan lusikalla.~Annan lasin olla rauhassa./Laitan lasiin kannen.",
   "Sekoitat sokeria lämpimään teehen. Missä sokeri on?": "teessä pieninä osina~ei enää missään/ylhäällä ilmassa",
   "Ämpärissä on vettä ja hiekkaa. Miten saat hiekan pois?": "Kaadan veden suodattimen läpi.~Sekoitan kauan./Lisään vettä.",
   "Merivesi maistuu suolaiselta. Miksi?": "Veteen on liuennut suolaa.~Meressä elää kaloja./Aurinko lämmittää merta koko kesän.",
   "Kaikissa laseissa on yhtä paljon vettä. Miksi?": "Silloin tuloksia voi verrata.~Silloin vesi lämpenee nopeammin./Silloin aineet painavat yhtä paljon.",
   "Mikä liukenee nopeimmin, kun vettä on yhtä paljon?": "hieno sokeri~sokeripala/kivi",
   "Suolavesi on auringossa, kunnes vesi on haihtunut. Mitä astiaan jää?": "suolaa~hiekkaa/ei mitään",
   "Pullossa on öljyä ja etikkaa. Miksi pulloa pitää ravistaa?": "Öljy ei sekoitu itsestään.~Öljy on vanhentunut ja kovettunut./Pullon pitää lämmetä, ennen kuin siitä kaadetaan.",
   "Sekoitat suolaa ja hiekkaa lasilliseen vettä. Mitä pohjalla on lopuksi?": "vain hiekkaa~vain suolaa/sekä suolaa että hiekkaa"
  }
 },
 "G2-745": {
  "tf|Kirjoita O (oikein) tai V (väärin).": {
   "Vesi kulkee hiekan läpi hitaasti.": "oikein~väärin",
   "Suodatin tekee vedestä ruskeampaa.": "väärin~oikein",
   "Vesi tippuu pullon alaosaan.": "oikein~väärin",
   "Vesi on suodattimen jälkeen kirkkaampaa.": "oikein~väärin",
   "Suodattimeen jää likaa.": "oikein~väärin",
   "Suodatin lämmittää veden.": "väärin~oikein",
   "Vesi nousee hiekassa ylöspäin.": "väärin~oikein",
   "Kaikki vesi jää pumpuliin.": "väärin~oikein"
  },
  "ask|Mieti ja rastita.": {
   "Vesi näyttää kirkkaalta. Saatko juoda sitä?": "En, siinä voi olla bakteereja.~Saan, koska kirkas vesi on aina puhdasta./Saan, jos jano on kova.",
   "Mitä vesilaitos tekee?": "Se puhdistaa juomaveden.~Se pullottaa mehua kauppoihin./Se mittaa lumen syvyyden.",
   "Mitä hiekka pysäyttää?": "pienet mullan jyvät~veden lämmön/kaiken veden",
   "Miksi sora on ylimpänä?": "Se pysäyttää isot palat ensin.~Se lämmittää hiekkaa./Se värjää veden harmaaksi.",
   "Vesi on yhä ruskeaa. Mitä voitte kokeilla?": "Suodatamme sen uudestaan.~Lisäämme veteen multaa ja sekoitamme./Otamme hiekan pois.",
   "Mitä voi tapahtua, jos hiekka on ylimpänä ja sora alimpana?": "Lehdet ja tikut tukkivat hiekan.~Sora liukenee veteen./Vedestä tulee juomakelpoista.",
   "Kaadatte uutta likaista vettä vanhaan, likaiseen suodattimeen. Mitä voi tapahtua?": "Vesi ei enää kirkastu.~Vesi on puhtaampaa kuin ensin./Suodatin puhdistuu uudeksi.",
   "Punaisen ryhmän suodattimessa on enemmän hiekkaa kuin sinisen ryhmän. Mitä arvelet?": "Punaisen ryhmän vesi on kirkkaampaa.~Sinisen ryhmän vesi on kirkkaampaa./Punainen ryhmä ei saa vettä lainkaan.",
   "Kaikki ryhmät käyttävät yhtä paljon vettä. Miksi?": "Silloin tuloksia voi verrata.~Silloin vesi lämpenee./Silloin ei tarvitse siivota.",
   "Vesi on kirkasta, mutta siitä voi tulla sairaaksi. Miksi?": "Bakteereja ei näe silmällä.~Vedessä on liian vähän suolaa./Kirkas vesi on liian kevyttä."
  }
 },
 "G3-067": {
  "match|Mitä sana tarkoittaa? Yhdistä.": {
   "vesitorni": "Sinne vesi varastoidaan korkealle.",
   "viemäri": "Sitä pitkin käytetty vesi lähtee pois.",
   "vesilaitos": "Siellä vesi puhdistetaan.",
   "pohjavesi": "Se on vettä maan sisällä.",
   "kaivo": "Siitä saa vettä talo, joka on kaukana putkista."
  },
  "tf|Kirjoita O (oikein) tai V (väärin).": {
   "Vessanpönttö on roska-astia.": "väärin~oikein",
   "Viemäri tuo veden hanaan.": "väärin~oikein",
   "Käytetty vesi menee viemäriin.": "oikein~väärin",
   "Hanavesi on Suomessa hyvää juotavaa.": "oikein~väärin",
   "Pohjavesi on järven pinnalla.": "väärin~oikein",
   "Vesilaitos puhdistaa juomavettä.": "oikein~väärin"
  },
  "ask|Mitä tekstissä kerrotaan? Rastita.": {
   "Missä Eetun kaivon vesi tutkitaan?": "laboratoriossa~kaupassa/vesitornissa",
   "Mikä puhdisti sadevettä maassa?": "hiekka~pumppu/tuuli",
   "Miksi vettä kuluu aamulla paljon?": "Moni peseytyy silloin.~Pumput ovat rikki./Silloin sataa.",
   "Mihin viemäri vie veden?": "puhdistamoon~vesitorniin/kaivoon",
   "Miksi kaivossa on kansi?": "Kukaan ei putoa sinne.~Vesi pysyy makeana./Se näyttää hienolta.",
   "Mistä Ainon vesi tulee?": "järvestä~kaivosta/merestä",
   "Mitä vesilaitoksessa tehdään?": "Tarkistetaan vesi.~Pullotetaan mehua./Kalastetaan.",
   "Milloin vesitorni täytetään?": "yöllä~aamulla/vain kesällä",
   "Mitä puhdistamossa poistetaan?": "roskat ja lika~kalat ja kivet/kylmyys",
   "Mistä juomavesi haetaan?": "kaivosta~järvestä/hanasta"
  },
  "ask|Mieti ja rastita.": {
   "Joku kaataa maahan öljyä. Miksi se on vaarallista?": "Öljy voi valua pohjaveteen.~Öljy jäädyttää maan ja tiet talveksi./Öljystä kasvaa kitkerää ruohoa.",
   "Vesijohto on rikki, eikä hanasta tule vettä. Mitä perhe voi tehdä?": "hakea vettä säiliöautosta~juoda lätäköstä/odottaa, että sade täyttää hanan",
   "Miksi vettä tutkitaan usein eikä vain kerran?": "Vesi voi muuttua.~Tutkijoilla ei ole muuta tekemistä./Vesi kuluu tutkimisesta puhtaammaksi.",
   "Miksi lääkkeitä ei kaadeta viemäriin?": "Puhdistamo ei saa kaikkea pois.~Lääke tukkii putken heti./Vedestä tulee kylmää.",
   "Miksi pohjavesi on usein jo melko puhdasta?": "Se on suodattunut hitaasti hiekan läpi.~Siinä ei ole ikinä ollut lunta./Se on niin kylmää, ettei siinä ole likaa."
  }
 },
 "G2-682": {
  "sort|Onko sen sisällä ilmaa? Ympyröi kyllä tai ei.": {
   "pilli #visselpipa": "kyllä~ei",
   "ilmapallo #fi2s-ox2-ballong": "kyllä~ei",
   "pyörän rengas #fi2s-ox3-cykeldack": "kyllä~ei",
   "naula #tools/nail": "ei~kyllä",
   "viivain #classroom/ruler": "ei~kyllä",
   "pallo #toys/ball": "kyllä~ei",
   "teräslusikka #teraslusikka": "ei~kyllä",
   "kivi #fi2s-op-ensten": "ei~kyllä",
   "uimarengas #fi2s-om-uimarengas": "kyllä~ei",
   "jalkapallo #fi2s-om-jalkapallo": "kyllä~ei"
  },
  "ask|Mieti ja rastita.": {
   "Mitä ”tyhjässä” lasissa on?": "ilmaa~ei mitään/savua",
   "Mitä nousee pintaan, kun kallistat lasia veden alla?": "kuplia~hiekkaa/jäätä",
   "Pyörän rengas on tyhjä. Mitä siitä puuttuu?": "ilmaa~vettä/öljyä",
   "Puhallat mehupillillä vesilasiin. Mitä vedessä näkyy?": "kuplia~savua/jäätä",
   "Pyörän rengas puhkeaa ja sihisee. Mitä siitä tulee ulos?": "ilmaa~vettä/hiekkaa",
   "Puhallat ilmapalloa. Miksi se suurenee?": "Ilma vie tilaa.~Kumi kasvaa kuin kasvi./Pallo kuumenee.",
   "Miksi paperi ei kastu?": "Lasin ilma pitää veden ulkona.~Paperi on jo imenyt veden./Paperi on muovia.",
   "Miksi jalkapallo kovenee, kun sitä pumpataan?": "Sisään tulee lisää ilmaa.~Ilma jäätyy pallon sisällä./Pallon nahka kasvaa paksummaksi.",
   "Tuulta ei näe. Mistä huomaat ikkunasta, että tuulee?": "Oksat heiluvat.~Taivas on sininen./On pimeää.",
   "Ajoit naulan yli, ja nyt rengas on litteä. Mitä tapahtui?": "Ilma karkasi reiästä.~Kumi kutistui pakkasessa./Naula teki renkaasta raskaan.",
   "Suora paperiarkki putoaa hitaasti, rutistettu nopeasti. Miksi?": "Ilma jarruttaa suoraa arkkia enemmän.~Suora paperi on paljon painavampi./Rutistettu paperi on suurempi.",
   "Miksi uimarengas kelluu?": "Sen sisällä on ilmaa.~Se on painava./Muovi lämmittää vettä sen ympärillä."
  },
  "gap|Miksi näin käy? Kirjoita sanat.": {
   "Lasissa on ___.": "ilmaa",
   "Se vie ___.": "tilaa",
   "Siksi ___ ei pääse sisään.": "vesi",
   "Tyhjä lasi on ___ ilmaa.": "täynnä",
   "Vesi pääsee sisään vasta, kun ___ tulee ulos.": "ilma",
   "Silloin näkyy ___.": "kuplia",
   "Ilma on lasin ___.": "sisällä",
   "Kun lasi on suorassa, paperi pysyy ___.": "kuivana",
   "Kun lasia kallistaa, paperi ___.": "kastuu",
   "Vaikka ilmaa ei ___, se on lasissa.": "näe",
   "Siksi paperi ei ___.": "kastu",
   "Kun lasi menee suoraan alas, ilma jää ___.": "lasiin",
   "Kun lasia ___, ilma nousee pintaan.": "kallistaa",
   "Kun lasia kallistaa, ilma nousee ___.": "pintaan"
  }
 },
 "G2-071": {
  "ask|Lue nuoli. Mistä tuulee? Rastita.": {
   "Mistä tuulee? #fi2s-om-viiriL": "lännestä~idästä/pohjoisesta",
   "Mistä tuulee? #fi2s-om-viiriP": "pohjoisesta~etelästä/idästä",
   "Mistä tuulee? #fi2s-om-viiriE": "etelästä~pohjoisesta/lännestä",
   "Mistä tuulee? #fi2s-om-viiriI": "idästä~lännestä/etelästä"
  },
  "fill|Kirjoita, mistä tuulee.": {
   "Maanantaina tuulee #fi2s-om-viiriI": "idästä",
   "Tiistaina tuulee #fi2s-om-viiriL": "lännestä",
   "Keskiviikkona tuulee #fi2s-om-viiriE": "etelästä",
   "Torstaina tuulee #fi2s-om-viiriP": "pohjoisesta",
   "Maanantaina tuulee #fi2s-om-viiriL": "lännestä",
   "Tiistaina tuulee #fi2s-om-viiriI": "idästä",
   "Maanantaina tuulee #fi2s-om-viiriE": "etelästä",
   "Tiistaina tuulee #fi2s-om-viiriP": "pohjoisesta",
   "Keskiviikkona tuulee #fi2s-om-viiriI": "idästä",
   "Torstaina tuulee #fi2s-om-viiriL": "lännestä",
   "Torstaina tuulee #fi2s-om-viiriI": "idästä",
   "Tiistaina tuulee #fi2s-om-viiriE": "etelästä",
   "Keskiviikkona tuulee #fi2s-om-viiriP": "pohjoisesta",
   "Maanantaina tuulee #fi2s-om-viiriP": "pohjoisesta",
   "Keskiviikkona tuulee #fi2s-om-viiriL": "lännestä",
   "Torstaina tuulee #fi2s-om-viiriE": "etelästä"
  },
  "tf|Kirjoita O (oikein) tai V (väärin).": {
   "Etelätuuli tulee pohjoisesta.": "väärin~oikein",
   "Tuuliviiri kertoo, montako astetta on.": "väärin~oikein",
   "Puut tekevät tuulen heiluttamalla oksiaan.": "väärin~oikein",
   "Viirin nuoli osoittaa sinne, mistä tuulee.": "oikein~väärin",
   "Tuuli on liikkuvaa ilmaa.": "oikein~väärin",
   "Pohjoistuuli tulee pohjoisesta.": "oikein~väärin",
   "Kompassi näyttää, missä pohjoinen on.": "oikein~väärin",
   "Pilvet synnyttävät tuulen.": "väärin~oikein"
  },
  "ask|Mieti ja rastita.": {
   "Talvella puhaltaa pohjoistuuli. Miltä se yleensä tuntuu?": "kylmältä~lämpimältä/kuivalta ja kuumalta",
   "Miksi viiri viedään keskelle pihaa eikä seinän viereen?": "Seinä muuttaa tuulen suuntaa.~Seinän vieressä on kuuma./Seinä voi kaatua tuulessa.",
   "Käännytte katsomaan pohjoiseen, ja tuuli puhaltaa suoraan kasvoihin. Mikä tuuli se on?": "pohjoistuuli~etelätuuli/länsituuli",
   "Tuulee lännestä. Mihin suuntaan lehdet lentävät?": "itään~länteen/pohjoiseen",
   "Viirin pyrstö on pienempi kuin kärki. Mitä tapahtuu?": "Viiri osoittaa väärään suuntaan.~Viiri pyörii koko ajan ja soi./Tuuli lakkaa."
  }
 },
 "G2-858": {
  "sort|Työntääkö vai vetääkö lapsi? Rastita.": {
   "ostoskärryt #k_kart": "työntää~vetää",
   "leikkikärry #d_vagn": "vetää~työntää",
   "pulkka #d_pulka": "vetää~työntää",
   "laatikko #d_lada": "vetää~työntää",
   "kottikärryt #k_skottkarra": "työntää~vetää",
   "lumipallo #k_snoboll": "työntää~vetää",
   "laatikko #k_lada": "työntää~vetää",
   "lastenvaunut #k_barnvagn": "työntää~vetää",
   "keinu #k_gunga": "työntää~vetää",
   "köysi #d_rep": "vetää~työntää"
  },
  "ask|Mitä tapahtuu? Rastita.": {
   "Työnnät keinua kovemmin kuin äsken. Mitä keinu tekee?": "Se heilahtaa paljon korkeammalle.~Se pysähtyy heti./Se heilahtaa matalammalle.",
   "Painat muovailuvahaa kämmenellä. Mitä vaha tekee?": "Se litistyy.~Se lähtee vierimään ylös./Se kasvaa korkeammaksi.",
   "Pallo vierii suoraan. Tönäiset sitä sivulta. Mitä pallo tekee?": "Se kääntyy.~Se vierii täsmälleen samaan suuntaan kuin ennen./Se muuttuu litteäksi.",
   "Kiekko liukuu. Maalivahti laittaa mailan eteen. Mitä kiekko tekee?": "Se pysähtyy.~Se nopeutuu./Se liukuu mailan läpi.",
   "Potkukelkka seisoo jäällä. Potkaiset vauhtia. Mitä kelkka tekee?": "Se lähtee liukumaan eteenpäin.~Se pysyy paikallaan./Se muuttuu raskaammaksi."
  },
  "match|Mitä tapahtuu? Yhdistä.": {
   "Jarrutat potkukelkkaa jalalla.": "vauhti hidastuu",
   "Heität mölkyn, ja se osuu keilaan.": "keila kaatuu",
   "Kaveri työntää pulkkaa alamäkeen.": "vauhti kasvaa",
   "Rutistat tyhjän mehutölkin.": "muoto muuttuu",
   "Kiekko osuu laitaan.": "suunta muuttuu"
  },
  "ask|Mieti ja rastita.": {
   "Pallo vierii suoraan. Tönäiset sitä sivulta. Mitä pallo tekee?": "Se kääntyy.~Se vierii täsmälleen samaan suuntaan kuin ennen./Se muuttuu litteäksi.",
   "Kiekko liukuu. Maalivahti laittaa mailan eteen. Mitä kiekko tekee?": "Se pysähtyy.~Se nopeutuu./Se liukuu mailan läpi.",
   "Painat muovailuvahaa kämmenellä. Mitä vaha tekee?": "Se litistyy.~Se lähtee vierimään ylös./Se kasvaa korkeammaksi.",
   "Työnnät keinua kovemmin kuin äsken. Mitä keinu tekee?": "Se heilahtaa paljon korkeammalle.~Se pysähtyy heti./Se heilahtaa matalammalle.",
   "Potkukelkka seisoo jäällä. Potkaiset vauhtia. Mitä kelkka tekee?": "Se lähtee liukumaan eteenpäin.~Se pysyy paikallaan./Se muuttuu raskaammaksi.",
   "Kaksi lasta työntää laatikkoa vastakkaisilta puolilta yhtä kovaa. Mitä laatikko tekee?": "Se pysyy paikallaan.~Se liikkuu nopeammin kuin yhden työntämänä./Se nousee ilmaan.",
   "Tönäisit palloa ensin kevyesti ja sitten kovaa. Kumpi pallo vieri pidemmälle?": "kovaa tönäisty~kevyesti tönäisty/molemmat yhtä pitkälle",
   "Pulkka liukuu lumella pitkälle mutta hiekalla vähän. Miksi?": "Hiekka jarruttaa enemmän.~Hiekalla pulkka muuttuu kevyemmäksi./Lumi työntää pulkkaa.",
   "Kuljetat kelkalla kaveria. Miksi vauhtiin on vaikeampi päästä kuin tyhjällä kelkalla?": "Kuorma on painavampi.~Kelkan jalakset lyhenevät./Kaveri katsoo eteenpäin.",
   "Pallo hidastuu ja pysähtyy nurmikolla, vaikka kukaan ei koske siihen. Miksi?": "Ruoho jarruttaa sitä.~Pallo väsyy./Palloon tulee lisää ilmaa matkalla."
  }
 },
 "G2-584": {
  "sort|Onko se kova vai pehmeä? Rastita.": {
   "kaulahuivi #accessories/scarf": "pehmeä~kova",
   "kivi #fi2s-op-ensten": "kova~pehmeä",
   "vasara #tools/hammer": "kova~pehmeä",
   "tyyny #around the house/pillow": "pehmeä~kova",
   "juomalasi #kitchen tools/glass": "kova~pehmeä",
   "pesusieni #kitchen tools/sponge": "pehmeä~kova",
   "lusikka #teraslusikka": "kova~pehmeä"
  },
  "match|Mitä materiaalia se on? Yhdistä.": {
   "#stickad": "villaa",
   "#fi2s-op-hink": "muovia",
   "#tools/nail": "metallia",
   "#pinne": "puuta",
   "#post office/envelope": "paperia",
   "#kitchen tools/glass": "lasia"
  },
  "match|Miksi juuri tätä materiaalia? Yhdistä.": {
   "Kirjekuori on paperia. #post office/envelope": "voi taittaa ja repiä",
   "Naula on metallia. #tools/nail": "kestää lyönnit",
   "Villapaita on villaa. #stickad": "pitää lämpimänä",
   "Ämpäri on muovia. #fi2s-op-hink": "kevyt eikä ruostu",
   "Juomalasi on lasia. #kitchen tools/glass": "näet juotavan"
  },
  "ask|Mikä sana sopii? Rastita.": {
   "Lusikka välkkyy valossa. Millaista metalli on?": "kiiltävää~läpinäkyvää/karheaa",
   "Lauta ei taivu, kun kävelet sen päällä. Millaista se on?": "jäykkää~pehmeää/taipuisaa",
   "Sormi liukuu jäällä helposti. Millaista jää on?": "sileää~karheaa kuin hiekkapaperi/pehmeää",
   "Voit taittaa kaulahuivin. Millaista villa on?": "pehmeää ja taipuisaa~kovaa ja jäykkää/läpinäkyvää",
   "Näet puut ulkona, vaikka ikkuna on kiinni. Millaista lasi on?": "läpinäkyvää~pehmeää/karheaa",
   "Hiekkapaperi raapii kättä. Millaista se on?": "karheaa~sileää/märkää"
  },
  "ask|Mikä materiaali olen? Rastita.": {
   "Olen kovaa ja kiiltävää. Magneetti voi vetää minua puoleensa.": "metalli~paperi/villa",
   "Olen kovaa ja läpinäkyvää. Menen rikki, jos pudotat minut.": "lasi~paperi/puu",
   "Olen pehmeää ja lämmintä. Tulen lampaasta.": "villa~metalli/muovi",
   "Minut on tehty puusta. Voit repiä minut kahtia.": "paperi~lasi/metalli",
   "Kellun vedessä. Minua voi sahata ja vuolla.": "puu~kivi/lasi"
  }
 },
 "G2-585": {
  "sort|Pitääkö se sadetta? Ympyröi kyllä tai ei.": {
   "sukat #strumpor": "ei~kyllä",
   "kaulahuivi #accessories/scarf": "ei~kyllä",
   "sadehattu #sydvast": "kyllä~ei",
   "T-paita #clothing/t-shirt": "ei~kyllä",
   "kumisaappaat #stovlar": "kyllä~ei",
   "sadehousut #regnbyxor": "kyllä~ei",
   "sadetakki #regnjacka": "kyllä~ei",
   "neulottu villapaita #stickad": "ei~kyllä",
   "kangastossut #gympaskor": "ei~kyllä",
   "sateenvarjo #weather/umbrella": "kyllä~ei"
  },
  "ask|Mieti ja rastita.": {
   "Miksi sateenvarjoa ei tehdä paperista?": "Paperi kastuu ja repeää.~Paperi on lämmintä./Paperi on valkoista.",
   "2B tiputtaa jokaiselle kankaalle 10 pisaraa. Miksi yhtä monta?": "Silloin tuloksia voi verrata.~Silloin lasi tulee täyteen./Kymmenen pisaraa on helppo muistaa ulkoa.",
   "Millainen sadetakin pitää olla?": "tiivis ja taipuisa~jäykkä ja painava/täynnä pieniä reikiä",
   "Mitä ”vedenpitävä” tarkoittaa?": "Vesi ei pääse läpi.~Kangas imee paljon vettä./Kangas on sinistä.",
   "Villapaitasi päälle sataa pitkään. Mitä tapahtuu?": "Vesi imeytyy vähitellen.~Vesi valuu pois koko päivän./Paita kasvaa sinulle liian suureksi.",
   "Miksi sadetakin saumatkin teipataan?": "Vesi pääsisi neulan rei’istä.~Takista tulee kauniimpi./Teippi lämmittää hartioita.",
   "Kangas on tiivis mutta jäykkä kuin lauta. Sopiiko se takkiin?": "Ei, kädet pitää saada koukkuun.~Sopii, tiiviys riittää./Sopii, se on helppo riisua.",
   "Puuvillan läpi meni 9 pisaraa ja villan läpi 4. Kumpi on parempi pienessä tihkusateessa?": "villa~puuvilla/aivan sama",
   "Lasi on kokeen jälkeen tyhjä. Mitä se tarkoittaa?": "Kangas pitää vettä.~Kaikki pisarat menivät läpi./Joku joi veden.",
   "Punainen ryhmä käyttää 5 pisaraa, sininen 10. Mikä on vikana?": "Tuloksia ei voi verrata.~Kokeessa kestää liian kauan./Vesi on liian kylmää sinisen ryhmän lasissa."
  }
 },
 "G2-699": {
  "match|Mitä työkalulla voi tehdä? Yhdistä.": {
   "ruuvimeisseli #tools/screwdriver": "kiristää ruuvin",
   "viivain #classroom/ruler": "mitata laudan",
   "saha #tools/handsaw": "katkaista laudan",
   "puukko #fi2s-om-puukko": "vuolla tikkua",
   "pihdit #tools/pliers": "vetää naulan irti",
   "vasara #tools/hammer": "lyödä naulan"
  },
  "tf|Onko se turvallista? Ympyröi kyllä tai ei.": {
   "Ojennat meisselin kahva edellä. #tools/screwdriver": "kyllä~ei",
   "Sahaat ja katselet samalla muualle. #tools/handsaw": "ei~kyllä",
   "Heität vasaran kaverille. #tools/hammer": "ei~kyllä",
   "Juokset puukko kädessä. #fi2s-om-puukko": "ei~kyllä",
   "Pidät nauloja suussasi. #tools/nail": "ei~kyllä",
   "Pitkät hiuksesi ovat kiinni. #fi2s-sm-letit": "kyllä~ei",
   "Sinulla on suojalasit, kun vasaroit. #fi2s-ox2-skyddsglas": "kyllä~ei",
   "Puukko on tupessa, kun kävelet. #fi2s-om-tuppi": "kyllä~ei"
  },
  "ask|Minkä työkalun valitset? Rastita.": {
   "Kaapin sarana on löysällä. Minkä valitset?": "ruuvimeisselin~puukon/sahan",
   "Haluat lyödä naulan lautaan. Minkä valitset?": "vasaran~sahan/viivaimen",
   "Lauta on liian pitkä. Minkä valitset?": "sahan~vasaran/pihdit",
   "Naula meni vinoon, ja haluat sen pois. Minkä valitset?": "pihdit~viivaimen/sahan",
   "Haluat vuolla tikun pään teräväksi. Minkä valitset?": "puukon~ruuvimeisselin/pihdit",
   "Haluat tietää, kuinka pitkä lauta on. Minkä valitset?": "viivaimen~vasaran/ruuvimeisselin"
  },
  "tf|Kirjoita O (oikein) tai V (väärin).": {
   "Sahaaminen aloitetaan täydellä vauhdilla.": "väärin~oikein",
   "Vuolija istuu paikallaan.": "oikein~väärin",
   "Puukko jätetään pöydälle ilman tuppea.": "väärin~oikein",
   "Puukko ojennetaan kaverille tupessa.": "oikein~väärin",
   "Suojalaseja tarvitaan vain ulkona.": "väärin~oikein",
   "Terävä puukko on turvallisempi kuin tylsä.": "oikein~väärin",
   "Vuollessa käsi pitää puusta terän edestä.": "väärin~oikein",
   "Löysällä vasaranpäällä voi lyödä pieniä nauloja.": "väärin~oikein",
   "Vuollessa terä liikkuu poispäin kehosta.": "oikein~väärin",
   "Lauta kiinnitetään ennen sahaamista.": "oikein~väärin"
  },
  "ask|Mitä tekstissä kerrotaan? Rastita.": {
   "Missä puukko on kävellessä?": "tupessa~kädessä/taskussa ilman tuppea",
   "Mistä puusta tikku on?": "pajusta~kuusesta/katajasta",
   "Mitä Ilona tekee lopuksi?": "Hän hioo pinnan sileäksi.~Hän maalaa voiveitsen./Hän sahaa veitsen poikki.",
   "Missä toinen käsi on, kun Väinö vuolee?": "terän takana~terän edessä/taskussa",
   "Missä puukko on, kun Aino hakee puuta?": "tupessa~kädessä/taskussa ilman tuppea",
   "Missä Maija istuu?": "kannolla, ja ympärillä on tilaa~kaverin sylissä/keinussa, joka liikkuu hiljaa",
   "Mihin puukko menee lopuksi?": "tuppeen~taskuun/nurmikolle",
   "Millaisia lastuja Ilona vuolee?": "ohuita~paksuja/pyöreitä",
   "Mihin masto tulee?": "veneen keskelle~veneen alle/tuppeen",
   "Missä asennossa Aino on?": "Hän istuu.~Hän kävelee./Hän makaa."
  },
  "ask|Mieti ja rastita.": {
   "Kaveri tulee aivan viereen katsomaan, kun vuolet. Mitä teet?": "Lopetan ja pyydän häntä kauemmas.~Vuolen nopeammin./Annan hänelle puukon.",
   "Miksi lauta kiinnitetään puristimella ennen sahaamista?": "Silloin se pysyy paikallaan.~Silloin se lyhenee itsestään./Silloin sahaa ei tarvitse puhdistaa.",
   "Vasaran pää on löysällä. Mitä teet?": "Annan sen aikuiselle.~Lyön varovasti vain pieniä nauloja./Liimaan sen teipillä.",
   "Miksi terävä puukko on turvallisempi kuin tylsä?": "Se ei lipsahda niin helposti.~Se näyttää hienommalta./Se on kevyempi kantaa.",
   "Laudan pää on sahattu, ja se pistelee. Mitä teet?": "Hion sen hiekkapaperilla.~Kastelen sen vedellä./Lyön sitä vasaralla."
  }
 },
 "G2-746": {
  "sort|Onko se pyörä vai kalteva taso? Rastita.": {
   "mäkinen tie #fi2s-om-bakke": "kalteva taso~pyörä",
   "kärryt #fi2s-on-vogn": "pyörä~kalteva taso",
   "potkulauta #fi2s-om-sparkesykkel": "pyörä~kalteva taso",
   "liukumäki #toys/slide": "kalteva taso~pyörä",
   "rullalauta #toys/skateboard": "pyörä~kalteva taso",
   "rullaluistimet #fi2s-om-rullaluistimet": "pyörä~kalteva taso",
   "kuorma-auton ramppi #fi2s-om-lasteplan": "kalteva taso~pyörä"
  },
  "ask|Mikä on helpointa? Rastita.": {
   "Sinun pitää siirtää monta kirjaa. Mikä on helpointa?": "kuljettaa ne kaikki kärryissä~raahata ne lattiaa pitkin/kantaa kaikki kerralla",
   "Haluat vääntää ison kiven ylös maasta. Mikä auttaa eniten?": "pitkä tanko~lyhyt tikku/ohut naru, jonka solmin kiveen",
   "Arkku on painava. Miten saat sen helpoimmin autoon?": "Vedän sen lankkua pitkin.~Nostan sen käsin suoraan ylös./Odotan, että se kevenee."
  },
  "sort|Mikä yksinkertainen kone se on? Rastita.": {
   "pullonavaaja #kapsylopnare": "vipu~pyörä/kalteva taso",
   "potkulauta #fi2s-om-sparkesykkel": "pyörä~vipu/kalteva taso",
   "kärryt #fi2s-on-vogn": "pyörä~vipu/kalteva taso",
   "mäkinen tie #fi2s-om-bakke": "kalteva taso~vipu/pyörä",
   "rullaluistimet #fi2s-om-rullaluistimet": "pyörä~vipu/kalteva taso",
   "rullalauta #toys/skateboard": "pyörä~vipu/kalteva taso",
   "sorkkarauta #fi2s-om-kubein": "vipu~pyörä/kalteva taso",
   "kuorma-auton ramppi #fi2s-om-lasteplan": "kalteva taso~vipu/pyörä",
   "pähkinänsärkijä #fi2s-oy5-cassenoix": "vipu~pyörä/kalteva taso",
   "liukumäki #toys/slide": "kalteva taso~vipu/pyörä"
  },
  "ask|Mieti ja rastita.": {
   "Haluat vääntää ison kiven ylös maasta. Mikä auttaa eniten?": "pitkä tanko~lyhyt tikku/ohut naru, jonka solmin kiveen",
   "Arkku on painava. Miten saat sen helpoimmin autoon?": "Vedän sen lankkua pitkin.~Nostan sen käsin suoraan ylös./Odotan, että se kevenee.",
   "Istut keinulaudalla aikuisen kanssa. Missä aikuisen pitää istua, jotta lauta keinuu?": "lähempänä keskikohtaa~aivan laudan päässä/maassa laudan vieressä",
   "Miksi koulun ovella on luiska?": "Pyörätuolilla pääsee sisään.~Ovi pysyy auki tuulessa./Lumi sulaa siinä nopeammin.",
   "Sinun pitää siirtää monta kirjaa. Mikä on helpointa?": "kuljettaa ne kaikki kärryissä~raahata ne lattiaa pitkin/kantaa kaikki kerralla"
  },
  "gap|Lue ja kirjoita sanat.": {
   "Keinulauta on ___.": "vipu",
   "Se kääntyy ___ ympäri.": "tukipisteen",
   "Luiska on ___ taso.": "kalteva",
   "Kun kärryissä on ___, on helpompi siirtää painavaa kuormaa.": "pyörät",
   "Kun kärryissä on pyörät, on helpompi siirtää ___ kuormaa.": "painavaa",
   "Liukumäki on kalteva ___.": "taso",
   "Pitkällä ___ voit nostaa ison kiven.": "tangolla",
   "Tanko on silloin ___.": "vipu",
   "Kottikärryissä on yksi ___.": "pyörä",
   "Vino lankku on kalteva ___.": "taso",
   "Se tekee nostamisesta ___.": "helpompaa",
   "Matka on kuitenkin ___.": "pidempi",
   "Polkupyörässä on kaksi ___.": "pyörää",
   "Pullonavaaja on ___.": "vipu",
   "Molemmat ___ työtä.": "helpottavat"
  }
 },
 "G2-701": {
  "sort|Sopiiko se auton pyöräksi? Ympyröi kyllä tai ei.": {
   "käpy #camping/pinecone": "ei~kyllä",
   "pyöreät kannet #fi2s-om-lokk": "kyllä~ei",
   "isot napit #fi2s-op-knappar": "kyllä~ei",
   "lankarullat #fi2s-ox3-garnrulle": "kyllä~ei",
   "kirjekuori #post office/envelope": "ei~kyllä",
   "pullonkorkit #fi2s-om-skrukork": "kyllä~ei",
   "kuutio #shapes/cube": "ei~kyllä",
   "naula #tools/nail": "ei~kyllä",
   "viivain #classroom/ruler": "ei~kyllä"
  },
  "ask|Mieti ja rastita.": {
   "Miksi kaikki autot lähtevät samasta luiskasta?": "Silloin tuloksia voi verrata.~Silloin kaikki rullaavat yhtä pitkälle./Silloin kukaan ei joudu odottamaan.",
   "Miksi muutat vain yhtä asiaa kerrallaan?": "Silloin tiedän, mikä auttoi.~Silloin auto on valmis./Silloin auto pysyy kevyenä.",
   "Auto kääntyy koko ajan. Mikä voi olla vialla?": "Pyörät ovat vinossa.~Auto on maalattu siniseksi./Luiska on tehty puusta.",
   "Haluat, että auto rullaa pidemmälle. Mitä kokeilet?": "vähän jyrkempää luiskaa~nelikulmaisia pyöriä/paljon liimaa akselin ympärille",
   "Pyörät eivät pyöri. Mikä voi olla vialla?": "Akseli on jumissa.~Tölkki on liian kevyt pyörille./Lattia on liukas.",
   "Vaihdat pyörät ja jyrkennät luiskaa samalla kertaa. Auto rullaa pidemmälle. Mikä auttoi?": "Sitä emme tiedä varmasti.~Uudet pyörät auttoivat./Luiska auttoi.",
   "Auto kääntyy aina vasemmalle. Mitä tarkistat ensin?": "ovatko pyörät suorassa~onko auto tarpeeksi painava mäkeen/onko luiska leveä",
   "Akseli on jumissa tölkissä. Mitä teet?": "Suurennan reikiä vähän.~Liimaan akselin kiinni./Vaihdan pyöriin uuden värin.",
   "Yhtä autoa työnnetään luiskassa. Miksi tuloksia ei silloin voi verrata?": "Työntö antaa lisää vauhtia.~Työntö tekee autosta raskaamman./Silloin toinen auto saa liikaa tilaa.",
   "Auto rullasi ensin 60 cm, sitten 85 cm ja lopuksi 70 cm. Mikä koe oli paras?": "toinen~ensimmäinen/kolmas"
  }
 },
 "G2-700": {
  "ask|Tutki tornia. Rastita.": {
   "Miten tämä torni seisoo? #fi2s-om-t-smal": "huterasti~vakaasti",
   "Mistä kohdasta tämä torni on levein? #fi2s-om-t-bred": "alhaalta~ylhäältä",
   "Mistä kohdasta tämä torni on levein? #fi2s-om-t-smal": "ylhäältä~alhaalta",
   "Miten tämä torni seisoo? #fi2s-om-t-bred": "vakaasti~huterasti"
  },
  "sort|Tekeekö se tornista vakaan vai huteran? Rastita.": {
   "Torni on alhaalta leveä.": "vakaa~hutera",
   "Torni seisoo tyynyn päällä.": "hutera~vakaa",
   "Joku tönii pöytää.": "hutera~vakaa",
   "Torni on alhaalta kapea ja ylhäältä leveä.": "hutera~vakaa",
   "Painavin palikka on alimpana.": "vakaa~hutera",
   "Lattia on tasainen.": "vakaa~hutera",
   "Palikat ovat aivan reunalla.": "hutera~vakaa",
   "Palikat ovat suoraan toistensa päällä.": "vakaa~hutera",
   "Painavin palikka on ylimpänä.": "hutera~vakaa",
   "Rakennelmassa on kolmioita.": "vakaa~hutera"
  },
  "ask|Mieti ja rastita.": {
   "Yksi paperiarkki ei pysy pystyssä. Mitä voit tehdä?": "Kierrän sen putkeksi.~Kastelen sen./Leikkaan sen kahtia.",
   "Mihin laitat suurimman palikan?": "alimmaksi~ylimmäksi/viereen",
   "Mikä muoto tekee rakennelmasta jäykän?": "kolmio~aalto/piste",
   "Torni on kallellaan ikkunaan päin. Mitä teet?": "Suoristan alimman kerroksen.~Lisään painavan palikan ylös./Avaan ikkunan.",
   "Miksi korkea masto on alhaalta leveä?": "Se seisoo silloin vakaasti.~Se näyttää pienemmältä kuin onkaan./Linnut mahtuvat siihen."
  }
 },
 "G2-020": {
  "tf|Kirjoita O (oikein) tai V (väärin).": {
   "Kuva liikkuu eniten aivan niitin kohdalla.": "väärin~oikein",
   "Liuska kääntyy haaraniitin ympäri.": "oikein~väärin",
   "Kun toinen pää laskee, toinen nousee.": "oikein~väärin",
   "Kaukana niitistä kuva liikkuu enemmän.": "oikein~väärin",
   "Liuskan molemmat päät nousevat yhtä aikaa.": "väärin~oikein",
   "Liuska liimataan taustaan kiinni.": "väärin~oikein"
  },
  "ask|Mieti ja rastita.": {
   "Vedät liuskan vasenta päätä alas. Mihin oikeassa päässä oleva kala liikkuu?": "ylös~alas/ei mihinkään",
   "Työnnät liuskan vasenta päätä ylös. Mihin oikeassa päässä oleva kala liikkuu?": "alas~ylös/ei mihinkään",
   "Siirrät kuvan kauemmas niitistä. Miten se liikkuu?": "enemmän kuin ennen~vähemmän kuin ennen/ei lainkaan",
   "Miksi liuskaa ei liimata taustaan?": "Se ei pääsisi kääntymään.~Liima tekisi kuvasta liian painavan nostaa./Reikä ei näkyisi enää.",
   "Mikä leikkipuiston laite toimii samalla tavalla?": "keinulauta~liukumäki/hiekkalaatikko"
  }
 },
 "G2-586": {
  "match|Mikä osa kuuluu esineeseen? Yhdistä.": {
   "kuulakärkikynä #fi2s-oy5-stylo": "jousi",
   "leikkiauto #toys/car": "pyörä",
   "pullo #skruvflaska": "korkki",
   "taskulamppu #ficklampa": "lamppu",
   "paita #clothing/shirt": "nappi"
  },
  "tf|Voiko sen purkaa ja koota uudestaan? Ympyröi kyllä tai ei.": {
   "naula #tools/nail": "ei~kyllä",
   "leikkiauto, jossa on ruuveja #toys/car": "kyllä~ei",
   "kuulakärkikynä #fi2s-oy5-stylo": "kyllä~ei",
   "puinen viivain #classroom/ruler": "ei~kyllä",
   "talo rakennuspalikoista #toys/lego": "kyllä~ei",
   "kivi #fi2s-op-ensten": "ei~kyllä",
   "teräslusikka #teraslusikka": "ei~kyllä",
   "taiteltu laatikko #fi2s-om-pappeske": "kyllä~ei"
  },
  "match|Mitä osa tekee? Yhdistä.": {
   "paidan nappi #knapp": "pitää kankaan kiinni",
   "kynän jousi #fi2s-oy5-styloressort": "työntää kärjen ulos ja sisään",
   "auton pyörä #fi2s-om-hjul": "rullaa lattialla",
   "oven sarana #gangjarn": "kääntyy, kun kuljet sisään",
   "purkin kansi #fi2s-om-lokk": "estää hilloa valumasta"
  },
  "ask|Mieti ja rastita.": {
   "Asetat osat järjestykseen. Miksi?": "Silloin osaan koota esineen uudestaan.~Silloin osat on nopeampi heittää pois./Silloin osat pysyvät puhtaina.",
   "Leikkiauto on rikki. Mitä voit tehdä pyörille?": "Käytän ne uudessa rakennelmassa.~Heitän ne metsään./Laitan ne biojätteeseen.",
   "Leikkiauton ruuvi on tiukassa. Mitä teet?": "Otan ruuvimeisselin.~Lyön autoa kivellä./Vedän ruuvia sormilla ja hampailla.",
   "Rikkinäisessä radiossa on johto. Mihin se viedään?": "sähkölaitteiden keräykseen~lähimpään paperinkeräysastiaan/biojätteeseen",
   "Pienet ruuvit jäävät pöydälle. Mihin laitat ne?": "kannelliseen rasiaan~lattialle/suuhun, jotta kädet ovat vapaina",
   "Vanha televisio ei ole päällä. Miksi sitä ei silti avata?": "Siitä voi saada sähköiskun.~Osat ovat liian suuria käytettäviksi uudelleen./Se on liian painava.",
   "Ruuveja oli seitsemän, mutta laitoit takaisin vain viisi. Mitä voi tapahtua?": "Esine jää löysäksi.~Esineestä tulee vahvempi kuin ennen./Esine toimii entistä nopeammin.",
   "Kaksi samanlaista leikkiautoa on rikki eri kohdista. Mikä on viisasta?": "koota osista yksi ehjä auto~heittää molemmat heti pois/piilottaa ne kaappiin",
   "Kokosit kynän, mutta jousi jäi pöydälle. Mitä teet?": "Avaan kynän ja aloitan alusta.~Painan nappia vähän kovemmin./Heitän jousen roskiin.",
   "Miksi piirrät osat, kun irrotat ne?": "Piirros näyttää niiden paikat.~Silloin osat on helpompi myydä kirpputorilla./Silloin ei tarvita ruuvimeisseliä."
  }
 },
 "G3-718": {
  "sort|Kasvaako se Suomessa? Ympyröi kyllä tai ei.": {
   "banaani #fruits/banana": "ei~kyllä",
   "porkkana #vegetables/carrot": "kyllä~ei",
   "ananas #fruits/pineapple": "ei~kyllä",
   "riisi #At the Supermarket/rice": "ei~kyllä",
   "omena #fruits/apple": "kyllä~ei",
   "kaakao #kakaopulver": "ei~kyllä",
   "appelsiini #At the Supermarket/orange": "ei~kyllä",
   "mansikka #fruits/strawberry": "kyllä~ei",
   "ruis #roggen": "kyllä~ei",
   "peruna #At the Supermarket/potato": "kyllä~ei",
   "kaura #hafer": "kyllä~ei"
  },
  "match|Mistä sen saa? Yhdistä.": {
   "hunaja #breakfast/honey": "mehiläispesästä",
   "ahven #abborre": "vedestä",
   "mustikka #blabarsris": "metsän varvusta",
   "peruna #At the Supermarket/potato": "pellon mullasta",
   "omena #fruits/apple": "puutarhan puusta"
  },
  "sort|Missä se kasvaa? Rastita.": {
   "appelsiini #At the Supermarket/orange": "puussa~pellolla/metsässä",
   "omena #fruits/apple": "puussa~pellolla/metsässä",
   "puolukka #fi2s-ox2-lingon": "metsässä~pellolla/puussa",
   "peruna #At the Supermarket/potato": "pellolla~puussa/metsässä",
   "sieni #fi2s-ox2-svamp": "metsässä~pellolla/puussa",
   "päärynä #fruits/pear": "puussa~pellolla/metsässä",
   "kirsikka #fruits/cherry": "puussa~pellolla/metsässä",
   "kaura #hafer": "pellolla~puussa/metsässä",
   "mustikka #blabarsris": "metsässä~pellolla/puussa",
   "ruis #roggen": "pellolla~puussa/metsässä",
   "porkkana #vegetables/carrot": "pellolla~puussa/metsässä"
  },
  "ask|Mikä on oikein? Rastita.": {
   "On tammikuu, ja syöt suomalaista porkkanaa. Miten se on mahdollista?": "Se on ollut viileässä varastossa.~Se kasvoi lumen alla./Se tuli samana aamuna pellolta.",
   "Mitä kaurasta voi tehdä?": "puuroa~hunajaa/appelsiinimehua",
   "Mistä näet, missä ruoka on kasvanut?": "pakkauksesta~ruoan koosta/ruoan väristä",
   "Mistä ruisleivän jauhot tehdään?": "rukiin jyvistä~rukiin juurista/kuivatuista perunoista",
   "Miksi banaani ei kasva Suomen pelloilla?": "Täällä on banaanille liian kylmää.~Pellot ovat banaanille liian pieniä./Maa on liian pehmeää."
  },
  "fill|Etsi taulukosta. Kirjoita.": {
   "sininen marja:": "mustikka",
   "hedelmä puutarhassa syksyllä:": "omena",
   "vilja, josta tehdään tummaa leipää:": "ruis",
   "punainen marja alkukesällä:": "mansikka",
   "keltainen juures:": "lanttu"
  }
 },
 "G2-123": {
  "sort|Onko se tehty maidosta? Ympyröi kyllä tai ei.": {
   "pirtelö #desserts and sweets/milkshake": "kyllä~ei",
   "kinkku #fi2s-om-skinke": "ei~kyllä",
   "voi #At the Supermarket/butter": "kyllä~ei",
   "kananmuna #At the Supermarket/egg": "ei~kyllä",
   "mehu #At the Supermarket/juice": "ei~kyllä",
   "juusto #At the Supermarket/cheese": "kyllä~ei",
   "hillo #breakfast/jam": "ei~kyllä",
   "jogurtti #fi2s-oy1-yaourt": "kyllä~ei",
   "hunaja #breakfast/honey": "ei~kyllä"
  },
  "match|Mitä syntyy? Yhdistä.": {
   "Maito juoksetetaan ja massa puristetaan.": "juusto",
   "Kermaa kirnutaan.": "voi",
   "Maitoon lisätään hapatetta, ja se sakenee.": "jogurtti",
   "Kerma vatkataan ilmavaksi vaahdoksi.": "kermavaahto"
  },
  "tf|Kirjoita O (oikein) tai V (väärin).": {
   "Jogurtin tekevät bakteerit.": "oikein~väärin",
   "Voita tehdään kermasta.": "oikein~väärin",
   "Juusto tehdään kermavaahdosta.": "väärin~oikein",
   "Maito tulee meijeriin tölkeissä.": "väärin~oikein",
   "Hera on kovaa ja keltaista.": "väärin~oikein",
   "Kaurajuoma ei ole maitoa.": "oikein~väärin"
  },
  "ask|Mikä on oikein? Rastita.": {
   "Miksi maito kuumennetaan meijerissä?": "Kuumuus tappaa bakteereja.~Kuuma maito on makeaa./Maito muuttaa väriä.",
   "Ravistat kermaa purkissa kauan. Mitä syntyy?": "voita~mehua/hunajaa",
   "Mitä jää jäljelle, kun juustomassa otetaan maidosta?": "heraa~kermaa ja sokeria/jauhoja",
   "Mistä leipäjuuston ruskeat täplät tulevat?": "uunin kuumuudesta~ruskean lehmän maidosta/lisätystä kaakaosta",
   "Milloin lehmä alkaa antaa maitoa?": "kun se on saanut ensimmäisen vasikkansa~kun se on täyttänyt yhden viikon/kun se pääsee kesällä laitumelle"
  }
 },
 "G2-047": {
  "match|Mikä kala se on? Yhdistä.": {
   "Sillä on pitkä kuono ja terävät hampaat. #gadda": "hauki",
   "Se on pieni ja hopeinen. #fi2s-om-muikku": "muikku",
   "Sillä on tummia raitoja ja punaiset evät. #abborre": "ahven"
  },
  "tf|Kirjoita O (oikein) tai V (väärin).": {
   "Muikut elävät aina yksin.": "väärin~oikein",
   "Lintu voi takertua siimaan.": "oikein~väärin",
   "Siiman saa jättää rannalle.": "väärin~oikein",
   "Raidat auttavat ahventa piiloutumaan.": "oikein~väärin",
   "Kala nukkuu yöt kuivalla maalla.": "väärin~oikein",
   "Vesi virtaa kidusten läpi.": "oikein~väärin",
   "Hauen kuono on lyhyt ja pyöreä.": "väärin~oikein",
   "Hauki syö toisia kaloja.": "oikein~väärin"
  }
 },
 "G2-803": {
  "sort|Mitä ruoka antaa paljon? Rastita.": {
   "kananmuna #At the Supermarket/egg": "rakennusaineita~energiaa/vitamiineja",
   "pasta #At the Supermarket/pasta": "energiaa~rakennusaineita/vitamiineja",
   "puuro #breakfast/porridge": "energiaa~rakennusaineita/vitamiineja",
   "kala #At the Supermarket/fish": "rakennusaineita~energiaa/vitamiineja",
   "juusto #At the Supermarket/cheese": "rakennusaineita~energiaa/vitamiineja",
   "jogurtti #breakfast/yoghurt": "rakennusaineita~energiaa/vitamiineja",
   "peruna #At the Supermarket/potato": "energiaa~rakennusaineita/vitamiineja",
   "leipä #At the Supermarket/bread": "energiaa~rakennusaineita/vitamiineja",
   "riisi #At the Supermarket/rice": "energiaa~rakennusaineita/vitamiineja",
   "mustikka #blabarsris": "vitamiineja~energiaa/rakennusaineita",
   "paprika #vegetables/bell_pepper": "vitamiineja~energiaa/rakennusaineita",
   "appelsiini #fruits/orange": "vitamiineja~energiaa/rakennusaineita",
   "porkkana #vegetables/carrot": "vitamiineja~energiaa/rakennusaineita",
   "mansikka #fruits/strawberry": "vitamiineja~energiaa/rakennusaineita"
  },
  "ask|Mieti ja rastita.": {
   "Mitä luut ja hampaat tarvitsevat paljon?": "kalsiumia~sokeria/suolaa",
   "Olet juossut, ja sinulla on jano. Mikä on paras juoma?": "vesi~limonadi/energiajuoma",
   "Et saa syödä kalaa. Mistä muusta saat rakennusaineita?": "pavuista~vedestä/mehusta",
   "Miksi lautasella on hyvä olla montaa väriä?": "Eri kasviksissa on eri vitamiineja.~Värit lämmittävät ruokaa./Silloin ei tarvitse juoda vettä.",
   "Miksi syömme aamulla?": "Keho tarvitsee energiaa.~Vatsa on täynnä./Hiukset kasvavat.",
   "Söit aamulla vain mehua. Kello kymmenen olet väsynyt. Mitä keholta puuttuu?": "energiaa~unta seuraavaksi yöksi/suolaa",
   "Mistä saat kalsiumia, jos et juo maitoa?": "kaurajuomasta, johon sitä on lisätty~pelkästä omenamehusta/vichyvedestä, jossa on paljon kuplia",
   "Eväänä on leipää ja vettä. Mitä lisäät, jotta saat vitamiineja?": "porkkanan~toisen leivän/toisen vesipullon",
   "Ystävä ei syö lihaa. Mitä sanot?": "”Selvä! Mistä ruoista sinä pidät?”~”Et voi kasvaa, jos et syö samaa kuin minä.”/”Maista vain, en kerro kenellekään.”",
   "On helle, ja pelaat ulkona tunnin. Mitä keho tarvitsee erityisesti?": "vettä~kuumaa keittoa/lisää vaatteita"
  },
  "gap|Lue ja kirjoita sanat.": {
   "Puurosta ja leivästä saat ___.": "energiaa",
   "Kalasta saat ___.": "rakennusaineita",
   "Marjoista ja kasviksista saat ___.": "vitamiineja",
   "Keho ___ rakennusaineista.": "kasvaa",
   "Niitä on ___ ja pavuissa.": "kalassa",
   "Energiaa saat esimerkiksi ___.": "perunasta",
   "Kun juokset, tarvitset ___.": "energiaa",
   "Kun hikoilet, tarvitset ___.": "vettä",
   "Kun kasvat, tarvitset ___.": "rakennusaineita",
   "Luut ja hampaat tarvitsevat ___.": "kalsiumia",
   "Porkkanassa on ___.": "vitamiineja",
   "Paras janojuoma on ___.": "vesi",
   "Lautasella on ___, perunaa ja kalaa.": "kasviksia",
   "Perunasta saat ___ ja kalasta rakennusaineita.": "energiaa",
   "Perunasta saat energiaa ja kalasta ___.": "rakennusaineita"
  }
 },
 "G2-134": {
  "sort|Tarvitaanko sitä, kun keitetään keittoa? Ympyröi kyllä tai ei.": {
   "silitysrauta #around the house/iron": "ei~kyllä",
   "vasara #tools/hammer": "ei~kyllä",
   "kuorimaveitsi #kitchen tools/peeler": "kyllä~ei",
   "leivänpaahdin #kitchen tools/toaster": "ei~kyllä",
   "viivain #classroom/ruler": "ei~kyllä",
   "desilitran mitta #fi2s-op-dl": "kyllä~ei",
   "kauha #kitchen tools/ladle": "kyllä~ei",
   "veitsi #kitchen tools/knife": "kyllä~ei",
   "kattila #kitchen tools/pot": "kyllä~ei"
  }
 },
 "G2-693": {
  "sort|Kestääkö se monta eväsretkeä? Ympyröi kyllä tai ei.": {
   "eväsrasia #brotdose": "kyllä~ei",
   "mehutölkki #beach/juice_box": "ei~kyllä",
   "teräslusikka #teraslusikka": "kyllä~ei",
   "vesipullo #trinkflasche": "kyllä~ei",
   "paperiservietti #fi2s-om-papirserviett": "ei~kyllä",
   "kangasliina #fi2s-ox2-tvatyg": "kyllä~ei",
   "käytetty talouspaperi #fi2s-om-brukttork": "ei~kyllä",
   "ohut muovipussi #fi2s-op-plastpase": "ei~kyllä"
  },
  "ask|Mitä teet? Rastita.": {
   "Millainen juomapullo sopii retkelle?": "pestävä ja täytettävä~sellainen, jonka voi heittää heti pois/pullo ilman korkkia",
   "Et jaksa syödä leipää loppuun. Mitä teet?": "Suljen sen rasiaan ja syön myöhemmin.~Heitän sen pensaaseen, kun kukaan ei näe./Jätän sen kannolle.",
   "Omenassa on ruskea kohta. Mitä teet?": "Leikkaan sen pois ja syön loput.~Heitän omenan pois./Vien omenan sekajätteeseen kotiin.",
   "Löydät polulta karkkipaperin. Mitä voit tehdä?": "Laitan sen roskapussiin.~Potkaisen sen ojaan./Kerron, etten pudottanut sitä itse.",
   "Metsässä ei ole roskista. Mitä teet roskille?": "Vien ne mukanani.~Peitän ne sammalella./Työnnän ne kannon alle piiloon."
  },
  "match|Mihin roska kuuluu kotona? Yhdistä.": {
   "omenankara #fi2s-on-epleskrott": "biojäte",
   "mehutölkki #beach/juice_box": "kartonki",
   "lasipurkki #fi2s-op-syltburk": "lasi",
   "muovipussi #fi2s-op-plastpase": "muovipakkaukset"
  },
  "ask|Mieti ja rastita.": {
   "Miksi eväsrasia on parempi kuin kertakäyttöpussi?": "Sitä voi käyttää monta kertaa.~Se on painavampi repussa./Ruoka lämpenee rasiassa.",
   "Miksi metsään ei jätetä edes banaaninkuorta?": "Se maatuu hitaasti eikä kuulu sinne.~Se tekee sammalesta keltaista./Se on lintujen mielestä liian kylmä.",
   "Miksi luokka laskee roskat kahdella retkellä?": "Näemme, vähenivätkö ne.~Roskia on tuplasti./Lajitella ei tarvitse.",
   "Miksi ruokaa ei kannata heittää pois?": "Sen tekemiseen on mennyt vettä ja työtä.~Roskiksesta tulee liian raskas nostaa./Ruoka ei mahdu roskikseen.",
   "Ensimmäisellä retkellä oli 7 muovipussia, toisella 2. Mikä voi olla syy?": "Moni otti eväsrasian.~Moni otti kaksi pussia./Toinen retki oli pidempi, ja kaikki söivät enemmän."
  }
 },
 "G2-885": {
  "sort|Mihin se kuuluu? Rastita.": {
   "piirustuspaperi #classroom/paper": "paperi~biojäte/pantti",
   "kirjekuori #post office/envelope": "paperi~biojäte/pantti",
   "omenankara #fi2s-on-epleskrott": "biojäte~paperi/pantti",
   "kananmunan kuori #fi2s-on-eggeskall": "biojäte~paperi/pantti",
   "limonadipullo #fi2s-om-panttipullo": "pantti~paperi/biojäte",
   "vanha vihko #classroom/notebook": "paperi~biojäte/pantti",
   "juomatölkki #fi2s-om-panttitolkki": "pantti~paperi/biojäte"
  },
  "match|Mitä siitä voi tehdä? Yhdistä.": {
   "tyhjä lasipurkki": "kynttilälyhty",
   "vanha T-paita": "kangaskassi",
   "maitotölkki": "taimiruukku",
   "vanha sukka": "käsinukke",
   "kenkälaatikko": "nukkekoti"
  },
  "sort|Mitä teen? Rastita.": {
   "Ostan vain sen, mitä tarvitsen.": "vähennän~käytän uudelleen/kierrätän",
   "Teen sukasta käsinuken.": "käytän uudelleen~vähennän/kierrätän",
   "Sammutan valon, kun lähden.": "vähennän~käytän uudelleen/kierrätän",
   "Laitan sanomalehden paperinkeräykseen.": "kierrätän~vähennän/käytän uudelleen",
   "Vien lasipurkin lasinkeräykseen.": "kierrätän~vähennän/käytän uudelleen",
   "Löydän pelin kirpputorilta.": "käytän uudelleen~vähennän/kierrätän",
   "Lainaan kirjoja kirjastosta.": "käytän uudelleen~vähennän/kierrätän",
   "Käyn lyhyessä suihkussa.": "vähennän~käytän uudelleen/kierrätän",
   "Palautan tölkin pulloautomaattiin.": "kierrätän~vähennän/käytän uudelleen",
   "Saan siskon vanhan talvitakin.": "käytän uudelleen~vähennän/kierrätän",
   "Otan ruokaa sen verran kuin syön.": "vähennän~käytän uudelleen/kierrätän",
   "Laitan omenankaran biojätteeseen.": "kierrätän~vähennän/käytän uudelleen"
  },
  "ask|Mieti ja rastita.": {
   "Takki on jäänyt pieneksi. Mitä teet sille?": "Annan sen toiselle.~Heitän sen pois./Piilotan sen.",
   "Mitä keräyspaperista tehdään?": "uutta paperia~lasipurkkeja/multaa pellolle ja puutarhaan",
   "Mikä on luonnolle kaikkein parasta?": "ostaa vähemmän uutta~heittää kaikki samaan astiaan/ostaa kaikki joka vuosi uutena",
   "Mistä tiedät, mihin astiaan roska kuuluu kotona?": "jäteastian ohjeesta~roskan hajusta/roskan painosta",
   "Housuihin tuli reikä. Mikä säästää luontoa eniten?": "paikata reikä~ostaa kahdet uudet housut/leikata reikä suuremmaksi"
  }
 },
 "G2-023": {
  "tf|Muuttuuko se mullaksi? Ympyröi kyllä tai ei.": {
   "teräslusikka #teraslusikka": "ei~kyllä",
   "paperi #fi2s-ox2-papperstuss": "kyllä~ei",
   "lehti #fi2s-ox2-lovbrunt": "kyllä~ei",
   "omenankara #fi2s-ox2-applekarna": "kyllä~ei",
   "kivi #fi2s-op-ensten": "ei~kyllä",
   "muovipussi #fi2s-ox2-plastpase": "ei~kyllä"
  },
  "match|Mitä auttaja tekee maassa? Yhdistä.": {
   "kastemato #daggmask": "vetää lehtiä",
   "siira #gradsugga": "pureskelee",
   "bakteeri #fi2s-ox2-bakterier": "loput",
   "sieni #fi2s-ox2-svamp": "rihmoja"
  },
  "tf|Kirjoita O (oikein) tai V (väärin).": {
   "Muovipussin voi jättää metsään.": "väärin~oikein",
   "Pikkueläimistä maassa ei ole hyötyä.": "väärin~oikein",
   "Kivi maatuu kuudessa viikossa.": "väärin~oikein",
   "Kastemadot auttavat tekemään multaa.": "oikein~väärin",
   "Lehti maatuu kesällä nopeammin kuin talvella.": "oikein~väärin",
   "Uudet kasvit saavat mullasta ravinteita.": "oikein~väärin"
  }
 },
 "G2-694": {
  "tf|Säästääkö se sähköä tai vettä? Ympyröi kyllä tai ei.": {
   "Annat hanan tippua. #kran": "ei~kyllä",
   "Käyt lyhyessä suihkussa. #dusche": "kyllä~ei",
   "Televisio on päällä, vaikka kukaan ei katso. #platt-tv": "ei~kyllä",
   "Ikkuna on auki, kun patteri on kuuma. #fi2s-om-vinduapent": "ei~kyllä",
   "Jätät jääkaapin oven auki. #fi2s-om-kjolapent": "ei~kyllä",
   "Pesukone täytetään ennen pesua. #waschmaschine-voll": "kyllä~ei",
   "Suljet hanan, kun harjaat hampaita. #wasserhahn-zudrehen": "kyllä~ei",
   "Sammutat valon, kun lähdet. #fi2s-oy1-eteint": "kyllä~ei"
  },
  "sort|Tarvitseeko se sähköä? Ympyröi kyllä tai ei.": {
   "kirja #classroom/book": "ei~kyllä",
   "tuoli #around the house/chair": "ei~kyllä",
   "jääkaappi #kyl": "kyllä~ei",
   "polkupyörä #vehicles/bicycle": "ei~kyllä",
   "leivänpaahdin #around the house/toaster": "kyllä~ei",
   "harja #around the house/broom": "ei~kyllä",
   "televisio #platt-tv": "kyllä~ei",
   "lamppu #around the house/lamp": "kyllä~ei"
  },
  "tf|Kirjoita O (oikein) tai V (väärin).": {
   "Kova tuuli tuottaa enemmän sähköä kuin heikko.": "oikein~väärin",
   "Tuulivoimala toimii parhaiten tyynellä säällä.": "väärin~oikein",
   "Pistorasia tekee sähkön itse.": "väärin~oikein",
   "Veden lämmittämiseen ei tarvita energiaa.": "väärin~oikein",
   "Puhelimen laturin voi irrottaa, kun akku on täynnä.": "oikein~väärin",
   "Tippuva hana kuluttaa vettä myös yöllä.": "oikein~väärin",
   "Jääkaapin ovea kannattaa pitää auki kesällä.": "väärin~oikein",
   "Tyhjä pesukone pesee säästäen.": "väärin~oikein",
   "Kylmä vesi kuluttaa vähemmän energiaa kuin kuuma.": "oikein~väärin",
   "Suomessa sähköä tehdään myös virtaavalla vedellä.": "oikein~väärin"
  },
  "ask|Mieti ja rastita.": {
   "Omar on suihkussa 10 minuuttia, Aino 5 minuuttia. Mikä on oikein?": "Aino käyttää vähemmän vettä.~Omar käyttää vähemmän vettä./Molemmat käyttävät täsmälleen yhtä paljon.",
   "Miksi lyhyt lämmin suihku säästää myös sähköä?": "Vettä lämmitetään vähemmän.~Valo sammuu itsestään./Saippua kestää pidempään.",
   "Kotona on viileää. Mitä voit tehdä ilman sähköä?": "Puen villapaidan.~Sytytän kaikki lamput./Avaan ikkunan.",
   "Kaksi puolityhjää pesukonetta vai yksi täysi: mikä säästää?": "yksi täysi~kaksi puolityhjää/aivan sama",
   "On tyyni päivä. Mitä tuulivoimalalle tapahtuu?": "Se tekee vähän sähköä.~Se tekee enemmän sähköä kuin myrskyllä./Se alkaa kuljettaa vettä."
  },
  "letters|Laske.": {
   "Suihku käyttää 10 litraa vettä minuutissa. Montako litraa kuluu 5 minuutissa?": "50 litraa",
   "Suihku käyttää 10 litraa vettä minuutissa. Montako litraa kuluu 6 minuutissa?": "60 litraa",
   "Suihku käyttää 10 litraa vettä minuutissa. Montako litraa kuluu 4 minuutissa?": "40 litraa",
   "Suihku käyttää 10 litraa vettä minuutissa. Montako litraa kuluu 8 minuutissa?": "80 litraa",
   "Suihku käyttää 10 litraa vettä minuutissa. Montako litraa kuluu 3 minuutissa?": "30 litraa"
  }
 },
 "G2-903": {
  "ask|Mitä krassi on saanut? Rastita.": {
   "Mitä tämä krassi on saanut? #fi2s-om-karseG": "valoa ja vettä~pelkkää vettä",
   "Mitä tämä krassi on saanut? #fi2s-om-karseB": "valoa mutta ei vettä~vettä mutta ei valoa",
   "Mitä tämä krassi on saanut? #fi2s-om-karseY": "vettä mutta ei valoa~valoa ja vettä"
  },
  "match|Mitä krassi on saanut? Yhdistä.": {
   "vihreä ja lyhyt #fi2s-om-karseG": "valoa ja vettä",
   "ruskea ja kuiva #fi2s-om-karseB": "valoa mutta ei vettä",
   "keltainen ja pitkä #fi2s-om-karseY": "vettä mutta ei valoa"
  },
  "ask|Mieti ja rastita.": {
   "Mikä auttaa kasvia pysymään vihreänä?": "valo~pimeys/pumpuli",
   "Haluat tietää, tarvitseeko krassi valoa. Minkä pitää olla eri lailla?": "vain valon~valon, veden ja siementen/ei minkään",
   "Miksi siemen voi itää ilman multaa?": "Siemenessä on ravintoa alkuun.~Pumpuli muuttuu mullaksi./Siemen ei tarvitse ravintoa.",
   "Kuinka usein katsotte krassia, jotta näette, miten se muuttuu?": "joka päivä~kerran kuussa/vasta kun se on syöty",
   "Jokaiseen astiaan tulee yhtä monta siementä. Miksi?": "Silloin tuloksia voi verrata.~Silloin krassia riittää kaikille./Silloin astia tulee täyteen.",
   "Keltainen krassi siirretään ikkunalle muutamaksi päiväksi. Mitä arvelet?": "Se vihertyy.~Siitä tulee vielä keltaisempi./Se muuttuu takaisin siemeneksi.",
   "Kaapin krassi on 8 cm ja keltainen, ikkunan krassi 5 cm ja vihreä. Kumpi voi paremmin?": "ikkunan krassi~kaapin krassi/molemmat yhtä hyvin",
   "Astia 2 jäi ilman valoa ja vettä, ja krassi kuoli. Miksi emme tiedä syytä?": "Muutimme kahta asiaa.~Katsoimme krassia liian harvoin./Siemenet olivat liian pieniä.",
   "Siemenet itivät pimeässä kaapissa. Mitä se kertoo?": "Siemen voi itää ilman valoa.~Krassi ei tarvitse koskaan valoa./Krassi kasvaa parhaiten pimeässä.",
   "Astia 1 saa valoa ja vettä. Astia 2 saa vain vettä. Mitä tutkimme?": "tarvitseeko krassi valoa~tarvitseeko krassi vettä/maistuuko krassi hyvältä"
  }
 },
 "G2-601": {
  "sort|Voiko eläin kuljettaa siitepölyä kukasta kukkaan? Ympyröi kyllä tai ei.": {
   "siili #forest creatures/hedgehog": "ei~kyllä",
   "kukkakärpänen #fi2s-om-blomsterflue": "kyllä~ei",
   "kastemato #daggmask": "ei~kyllä",
   "ahven #abborre": "ei~kyllä",
   "kimalainen #humla-ovan": "kyllä~ei",
   "hauki #gadda": "ei~kyllä",
   "perhonen #nokkosperhonen": "kyllä~ei",
   "mehiläinen #insects and bugs/bee": "kyllä~ei"
  },
  "tf|Kirjoita O (oikein) tai V (väärin).": {
   "Kimalainen tarvitsee kukkia koko kesän.": "oikein~väärin",
   "Mustikka kasvaa ilman kukkaa.": "väärin~oikein",
   "Kukka houkuttelee värillä ja tuoksulla.": "oikein~väärin",
   "Kimalainen kantaa mustikat pesäänsä.": "väärin~oikein",
   "Kimalainen syö puun lehtiä.": "väärin~oikein",
   "Siitepöly on pieni eläin.": "väärin~oikein",
   "Kimalainen juo kukasta mettä.": "oikein~väärin",
   "Siitepöly on hienoa, usein keltaista jauhetta.": "oikein~väärin"
  },
  "gap|Lue ja kirjoita sanat.": {
   "Kimalainen ___ kukkaan.": "laskeutuu",
   "Se juo ___.": "mettä",
   "Keltainen ___ tarttuu sen karvoihin.": "siitepöly",
   "Siitepöly on keltaista ___.": "jauhetta",
   "Kimalainen ___ sitä uuteen kukkaan.": "kuljettaa",
   "Silloin kukasta voi kasvaa ___.": "marja",
   "Kukka houkuttelee ___ ja tuoksulla.": "värillä",
   "Kimalainen tulee ___.": "juomaan",
   "Siihen tarttuu ___.": "siitepölyä",
   "Kun kimalainen ___ eteenpäin, siitepöly kulkee mukana.": "lentää",
   "Uuteen kukkaan kasvaa ___.": "siemeniä",
   "Näin saamme ___.": "mustikoita",
   "Ne ___ siitepölyä.": "kuljettavat",
   "Ilman niitä saisimme vähemmän ___.": "marjoja",
   "Siksi kylvämme ___.": "kukkia"
  },
  "ask|Mieti ja rastita.": {
   "Kesällä on vähän kimalaisia. Mitä on silloin syksyllä vähemmän?": "marjoja~sieniä/perunoita",
   "Mikä auttaa kimalaisia?": "kylvää kukkia~leikata kaikki ruoho aivan lyhyeksi/pyydystää ne purkkiin",
   "On toukokuu, ja pihassa on voikukkia. Miksi kimalainen ilahtuu niistä?": "Se saa ruokaa.~Se nukkuu niiden päällä./Se kerää niistä lehtiä pesänsä katoksi.",
   "Mitä kukka saa kimalaiselta?": "siitepölyä toisesta kukasta~vettä läheisestä purosta/uuden värin",
   "Mitä kimalainen saa kukasta?": "mettä~leipää/suolaa"
  }
 },
 "G2-743": {
  "sort|Laske jalat. Onko se hyönteinen? Ympyröi kyllä tai ei.": {
   "etana #snigel": "ei~kyllä",
   "hämähäkki #spindel-ovan": "ei~kyllä",
   "siira #fi2s-oy1-cloporteA": "ei~kyllä",
   "muurahainen #insects and bugs/ant": "kyllä~ei",
   "kastemato #daggmask": "ei~kyllä",
   "kärpänen #fi2s-op-fluga": "kyllä~ei",
   "mehiläinen #honungsbi": "kyllä~ei",
   "leppäkerttu #nyckelpiga-ovan": "kyllä~ei"
  },
  "ask|Mieti ja rastita.": {
   "Milloin haavista löytyy eniten eläimiä?": "lämpimänä kesäpäivänä~pakkasella/rankkasateessa ja myrskyssä",
   "Miksi vapautamme eläimet?": "Ne löytävät ulkoa ruokansa.~Ne ovat liian painavia kannettaviksi./Ne eivät pidä väreistä.",
   "Montako jalkaa hämähäkillä on?": "8~6/4",
   "Mihin tarvitset luuppia?": "Näen pienet asiat suurempina.~Pyydystän sillä eläimiä./Kuulen paremmin.",
   "Eläin elää mullassa, eikä sillä ole jalkoja. Kuka se on?": "kastemato~muurahainen/kärpänen",
   "Hämähäkki on yhtä pieni kuin moni hyönteinen. Miksi se ei ole hyönteinen?": "Sillä on liikaa jalkoja.~Sillä on liian vähän jalkoja./Se osaa kutoa verkon.",
   "Mitä samaa on kastemadolla ja etanalla?": "Kummallakaan ei ole jalkoja.~Kummallakin on talo selässä./Kummallakin on kuusi jalkaa ja siivet.",
   "Mitä samaa on muurahaisella ja kärpäsellä?": "Molemmilla on kuusi jalkaa.~Molemmat hyppäävät hyvin pitkälle./Molemmat asuvat keossa.",
   "Eläimellä on kuusi jalkaa mutta ei siipiä. Voiko se olla hyönteinen?": "Voi, sillä jalat ratkaisevat.~Ei voi, kaikki hyönteiset lentävät./Ei voi, se on hämähäkki.",
   "Miksi laskemme jalat emmekä pilkkuja?": "Hyönteisillä on aina kuusi jalkaa.~Jokaisella hyönteisellä on pilkkuja./Pilkut ovat liian pieniä nähdä."
  },
  "tf|Kirjoita O (oikein) tai V (väärin).": {
   "Mehiläisellä on kahdeksan jalkaa.": "väärin~oikein",
   "Kahdella muurahaisella on yhteensä 12 jalkaa.": "oikein~väärin",
   "Hämähäkki on kahdeksanjalkainen hyönteinen.": "väärin~oikein",
   "Kahdella kärpäsellä on yhteensä 16 jalkaa.": "väärin~oikein",
   "Etana liikkuu ilman jalkoja.": "oikein~väärin",
   "Hämähäkillä on kaksi jalkaa enemmän kuin hyönteisellä.": "oikein~väärin",
   "Kastemadolla on kuusi hyvin lyhyttä jalkaa.": "väärin~oikein",
   "Leppäkertulla on yhtä monta jalkaa kuin muurahaisella.": "oikein~väärin",
   "Kolmella mehiläisellä on yhteensä 18 jalkaa.": "oikein~väärin",
   "Kahdella hämähäkillä on yhteensä 12 jalkaa.": "väärin~oikein"
  },
  "match|Kuka se on? Yhdistä.": {
   "etana #snigel": "liikkuu hitaasti ja jättää limaa",
   "hämähäkki #spindel-ovan": "kutoo verkon ja odottaa saalista",
   "leppäkerttu #nyckelpiga-ovan": "syö kirvoja, ja sillä on pilkkuja",
   "muurahainen #insects and bugs/ant": "elää suuressa joukossa keossa",
   "kärpänen #fi2s-op-fluga": "surisee ikkunassa ja laskeutuu ruoan päälle"
  }
 },
 "G2-696": {
  "sort|Onko kukka keltainen vai muunvärinen? Rastita.": {
   "voikukka #pflanze-loewenzahn": "keltainen~muu väri",
   "niittyleinikki #pflanze-hahnenfuss": "keltainen~muu väri",
   "puna-apila #pflanze-rotklee": "muu väri~keltainen",
   "harakankello #pflanze-wiesenglockenblume": "muu väri~keltainen",
   "siankärsämö #pflanze-schafgarbe": "muu väri~keltainen"
  },
  "ask|Mikä kasvi se on? Lue ja rastita.": {
   "Kukka on punertava pallo. Lehdessä on kolme osaa.": "puna-apila~siankärsämö/voikukka",
   "Kukka on kiiltävän keltainen, ja siinä on viisi terälehteä.": "niittyleinikki~voikukka/päivänkakkara",
   "Sen keskusta on keltainen, ja ympärillä on valkoisia terälehtiä.": "päivänkakkara~puna-apila/niittyleinikki",
   "Monta pientä valkoista kukkaa on tiiviisti yhdessä.": "siankärsämö~päivänkakkara/harakankello",
   "Sinivioletti kukka on kuin pieni kello ohuessa varressa.": "harakankello~niittyleinikki/siankärsämö",
   "Kukka on keltainen. Siitä tulee valkoinen hahtuvapallo.": "voikukka~harakankello/puna-apila"
  },
  "fill|Mikä kasvi olen? Kirjoita.": {
   "Olen kiiltävän keltainen mutta myrkyllinen. Lehmä jättää minut syömättä.": "niittyleinikki",
   "Lapset puhaltavat minuun, kun olen valkoinen. Silloin siemeneni lentävät.": "voikukka",
   "Minulla on keltainen keskusta ja paljon valkoisia terälehtiä.": "päivänkakkara",
   "Lehteni muistuttavat höyheniä. Ylhäällä on monta pientä kukkaa.": "siankärsämö",
   "Kimalainen käy punertavassa pallossani. Lehdessäni on kolme osaa.": "puna-apila",
   "Olen sinivioletti ja muistutan pientä kelloa.": "harakankello"
  }
 },
 "G2-600": {
  "sort|Mikä auttaa siementä matkalla? Rastita.": {
   "terho #fi2s-oy1-gland": "eläin~tuuli",
   "pihlajanmarja #ronnbar": "eläin~tuuli",
   "takiainen #fi2s-om-borre": "eläin~tuuli",
   "vaahteran siemen #ahornfrucht": "tuuli~eläin",
   "lehmuksen siemen #lindenfrucht": "tuuli~eläin",
   "mustikka #blabarsris": "eläin~tuuli",
   "voikukan siemen #pusteblume": "tuuli~eläin",
   "koivun siemen #fi2s-om-bjorkefro": "tuuli~eläin"
  },
  "tf|Kirjoita O (oikein) tai V (väärin).": {
   "Siemen syntyy kasvissa.": "oikein~väärin",
   "Siemen itää parhaiten koiran turkissa.": "väärin~oikein",
   "Tuuli voi kuljettaa siemeniä.": "oikein~väärin",
   "Lintu auttaa siementä matkustamaan.": "oikein~väärin",
   "Joillakin siemenillä on siipi.": "oikein~väärin",
   "Voikukka kävelee juurillaan.": "väärin~oikein",
   "Siemen kuolee aina talvella.": "väärin~oikein",
   "Kaikki siemenet ovat yhtä suuria.": "väärin~oikein"
  },
  "match|Miten siemen matkustaa? Yhdistä.": {
   "vaahteran siemen #ahornfrucht": "pyörii alas siiven varassa",
   "voikukan siemen #pusteblume": "leijuu pienellä laskuvarjolla",
   "kookospähkinä #fruits/coconut": "kelluu meressä",
   "terho #fi2s-oy1-gland": "piilotetaan maahan talven varalle",
   "takiainen #fi2s-om-borre": "tarttuu eläimen turkkiin",
   "pihlajanmarja #ronnbar": "joutuu linnun vatsaan"
  },
  "ask|Mieti ja rastita.": {
   "Miksi marjoilla on usein kirkas väri?": "Linnut huomaavat ne.~Marja on silloin kevyempi kantaa./Väri lämmittää siementä.",
   "Orava unohtaa siemenen maahan. Mitä voi tapahtua?": "Siitä kasvaa puu.~Siemen muuttuu kiveksi./Orava sairastuu.",
   "Mikä auttaa siementä lentämään?": "siipi tai kevyet haivenet~paksu ja kova kuori/pitkä juuri",
   "Miksi siemenen on hyvä matkustaa kauas?": "Uusi kasvi saa tilaa ja valoa.~Siemen löytää matkalta ruokaa./Siemen pysyy silloin kuivana.",
   "Koira juoksi pellon laidassa. Turkissa on takiaisia. Mitä koira teki kasville?": "Se kuljetti siemeniä.~Se söi kasvin juuret./Se kasteli kasvin."
  },
  "ask|Mitä tekstissä kerrotaan? Rastita.": {
   "Mitä unohtuneesta terhosta voi tulla?": "uusi tammi~uusi närhi/uusi koivu",
   "Mitä tilhi syö?": "pihlajanmarjoja~terhoja/kärpäsiä",
   "Missä takiainen putoaa maahan?": "kotipihalla~pellon laidassa/metsässä",
   "Mikä siemeniä kuljettaa?": "tuuli~orava/vesi",
   "Mitä kauempana puusta on enemmän?": "valoa~varjoa/lunta",
   "Mihin närhi piilottaa ruokansa?": "maahan~pesään/jokeen",
   "Mikä siemenestä voi kasvaa?": "pihlaja~tilhi/koivu",
   "Mitä takiaisessa on?": "pieniä koukkuja~pitkä siipi/makeaa mehua",
   "Mihin yksi siemen laskeutuu?": "kivien väliin~järveen/linnun pesään",
   "Miten siemen tulee alas?": "Se pyörii.~Se putoaa kuin kivi./Se liukuu runkoa pitkin."
  }
 },
 "G2-602": {
  "letters|Laske lajit.": {
   "Montako eri lajia luokka löysi?": "3"
  },
  "letters|Laske.": {
   "Montako eri lajia luokka löysi?": "4"
  },
  "ask|Mieti ja rastita.": {
   "Miten saisitte nurmikolle enemmän lajeja?": "Leikkaamme ruohoa harvemmin.~Leikkaamme ruohon joka päivä./Tallomme sen lujaksi.",
   "Löysit kymmenen voikukkaa. Montako lajia se on?": "yksi laji~kymmenen lajia/viisi lajia",
   "Laskette ruudun uudestaan syyskuussa. Miksi luku voi muuttua?": "Lajit vaihtuvat vuodenajan mukana.~Ruutu kutistuu syksyllä./Ruutu on silloin lähempänä koulua.",
   "Miksi aidan vieressä oli enemmän lajeja?": "Ruoho saa kasvaa siellä rauhassa.~Nurmikolla paistoi aurinko./Luokka laski siellä kahteen kertaan, ensin aamulla.",
   "Miksi molemmat ruudut ovat yhtä suuria?": "Silloin niitä voi verrata.~Silloin eläimet eivät pääse pois./Silloin molemmissa on yhtä monta lajia."
  }
 },
 "G2-833": {
  "match|Mitä merkki tarkoittaa? Yhdistä.": {
   "#fi2s-om-m-stuga": "talo tai mökki",
   "#fi2s-om-m-bro": "silta",
   "#fi2s-om-m-sjo": "järvi",
   "#fi2s-om-m-hojd": "mäki",
   "#fi2s-om-m-ang": "niitty",
   "#fi2s-om-m-sten": "iso kivi",
   "#fi2s-om-m-stig": "polku"
  },
  "tf|Kirjoita O (oikein) tai V (väärin).": {
   "Rastilippu on oranssi ja valkoinen.": "oikein~väärin",
   "Rastilipun saa viedä kotiin muistoksi.": "väärin~oikein",
   "Korkeuskäyrät ovat polkuja.": "väärin~oikein",
   "Keltainen väri tarkoittaa vettä.": "väärin~oikein",
   "Yksin saa jatkaa, jos pari pysähtyy.": "väärin~oikein",
   "Polku on kartalla katkoviiva.": "oikein~väärin",
   "Kartta käännetään samoin päin kuin maasto.": "oikein~väärin",
   "Valkoinen väri tarkoittaa metsää.": "oikein~väärin",
   "Suunnistuskartalla vesi on sinistä.": "oikein~väärin",
   "Kartta näyttää maaston sivulta päin.": "väärin~oikein"
  }
 },
 "G2-588": {
  "sort|Onko se vettä vai maata? Rastita.": {
   "pelto": "maata~vettä",
   "saari": "maata~vettä",
   "puro": "vettä~maata",
   "joki": "vettä~maata",
   "niemi": "maata~vettä",
   "mäki": "maata~vettä",
   "järvi": "vettä~maata",
   "kallio": "maata~vettä",
   "lampi": "vettä~maata",
   "lahti": "vettä~maata"
  },
  "match|Mistä voit rakentaa sen? Yhdistä.": {
   "mäki": "hiekkakasa",
   "suuri kivi": "pikkukivi",
   "metsä": "oksia ja käpyjä",
   "talo": "rasia",
   "joki": "sininen naru",
   "järvi": "vesivati"
  },
  "ask|Mieti ja rastita.": {
   "Katsot pienoismallia suoraan ylhäältä ja piirrät sen. Minkä teit?": "kartan~muotokuvan/kalenterin",
   "Mikä ero on niemellä ja saarella?": "Niemelle pääsee kävellen.~Niemellä ei voi kasvaa yhtään puuta./Niemi on aina suurempi.",
   "Mistä joki alkaa?": "korkealta~meren pohjasta/joka kerta sillan alta",
   "Miksi mallin joki on vain naru?": "Malli on paljon pienempi.~Oikeassa joessa ei ole kesällä vettä./Naru on märkä.",
   "Järvessä on lahti ja niemi. Kumpi on vettä?": "lahti~niemi/molemmat"
  }
 },
 "G2-034": {
  "ask|Mieti ja rastita.": {
   "Aada piirsi kirjaston hyvin suureksi. Mitä se voi kertoa?": "Aada käy siellä usein.~Kirjasto on kaupungin korkein talo./Aada ei tiedä, missä se on.",
   "Kaverin kartta on erilainen kuin sinun. Miksi?": "Hän muistaa eri asioita.~Hän piirsi väärin./Hänen kynänsä on huono.",
   "Mikä auttaa eniten, kun kuljet uutta reittiä?": "selvät maamerkit~pysäköidyt autot/pilvien muodot",
   "Miksi pysäköity auto on huono maamerkki?": "Se voi ajaa pois.~Se on liian suuri ja painava./Se on aina punainen.",
   "Mikä on hyvä maamerkki?": "kirkon torni~istuva lintu/vesilätäkkö"
  }
 },
 "G2-118": {
  "tf|Onko se turvallista? Ympyröi kyllä tai ei.": {
   "Kahlaan ensin ja tunnustelen pohjaa.": "kyllä~ei",
   "Uin yksin, kun muut syövät eväitä.": "ei~kyllä",
   "Uin kauas patjan perässä.": "ei~kyllä",
   "Menen veteen vain aikuisen kanssa.": "kyllä~ei",
   "Huudan apua leikilläni.": "ei~kyllä",
   "Painan kaverin veden alle.": "ei~kyllä",
   "Kävelen märällä laiturilla rauhallisesti.": "kyllä~ei",
   "Hyppään pää edellä vieraaseen veteen.": "ei~kyllä",
   "Uin rannan suuntaisesti, en ulapalle päin.": "kyllä~ei",
   "Juoksen kilpaa liukkaalla laiturilla.": "ei~kyllä",
   "Puen pelastusliivit ennen veneretkeä.": "kyllä~ei",
   "Nousen vedestä, kun minulla on kylmä.": "kyllä~ei"
  },
  "pick|Mitä otat mukaan kesäiselle rannalle? Rastita kolme.": {
   "rumpu #music/drum": "ei",
   "aurinkovoide #beach/sunscreen": "kyllä",
   "aurinkohattu #accessories/sun_hat": "kyllä",
   "lamppu #around the house/lamp": "ei",
   "pelastusliivit #summer/life_jacket": "kyllä",
   "lapaset #winter/mittens": "ei",
   "villahuivi #accessories/scarf": "ei",
   "uimapuku #beach/swimsuit": "kyllä"
  },
  "ask|Mitä teet? Rastita.": {
   "Sinua palelee, ja huulesi ovat siniset. Mitä teet?": "Nousen vedestä.~Uin vielä kaksi kertaa laiturille./Sukellan, jotta tottuisin veteen.",
   "Joku huutaa leikillään apua. Miksi se on huono ajatus?": "Oikeaa hätää ei enää uskota.~Rannalla ei saa puhua kovaa./Ääni kuluu loppuun.",
   "Lapsi putoaa laiturilta veteen. Mitä teet ensin?": "Huudan aikuista.~Hyppään hänen peräänsä./Lähden kotiin kertomaan siitä äidille.",
   "Vesi on sameaa, etkä tiedä, miten syvää siinä on. Mitä teet?": "Kysyn aikuiselta.~Sukellan ja katson pohjaa./Hyppään laiturilta jalat edellä.",
   "Uimapatja lipuu ulapalle. Mitä teet?": "Annan sen mennä.~Uin sen perään./Lähetän pikkuveljen hakemaan sen.",
   "Rannalla ei ole pelastusrengasta. Mitä voit heittää?": "ison rantapallon~kiven/pyyhkeen"
  },
  "ask|Mieti ja rastita.": {
   "Järven vesi näyttää tyyneltä ja syvältä. Miksi et sukella siihen?": "Pinnan alla voi olla kivi.~Tyyni vesi on aina jäistä./Kalat nukkuvat silloin.",
   "Pelastusrengas on rannalla telineessä. Saako sillä leikkiä?": "Ei, sitä voidaan tarvita heti.~Saa, jos muut eivät näe./Saa, jos sen palauttaa illalla.",
   "Uimari on kaukana. Heität renkaan, mutta se ei yllä. Mitä teet?": "Huudan lisää ja soitan 112.~Uin renkaan luo./Lähden pois rannalta.",
   "Isoveli sanoo: ”Olen hyvä uimari, en tarvitse liivejä veneessä.” Mitä vastaat?": "”Vene voi kaatua. Kaikki pukevat liivit.”~”Saat sitten minun liivini.”/”Hyvä, mennään pian.”",
   "Pikkusisko leikkii rantavedessä. Miksi aikuinen ei lue kirjaa?": "Lapsi voi vajota aivan hiljaa.~Kirja voisi kastua./Rannalla on huono valo."
  }
 },
 "G2-025": {
  "tf|Onko se järkevää? Ympyröi kyllä tai ei.": {
   "Juoksen märällä reunalla.": "ei~kyllä",
   "Peseydyn ennen altaaseen menoa.": "kyllä~ei",
   "Uin altaan poikki muiden uimareiden edestä.": "ei~kyllä",
   "Pysyn siellä, missä aikuinen näkee minut.": "kyllä~ei",
   "Pidän kaveria veden alla.": "ei~kyllä",
   "Hyppään syvään päähän, vaikka en osaa uida.": "ei~kyllä",
   "Kävelen altaan reunalla rauhallisesti.": "kyllä~ei",
   "Kerron aikuiselle, jos vesi pelottaa.": "kyllä~ei"
  },
  "gap|Lue ja kirjoita sanat.": {
   "Kun kellun, ___ kannattelee minua.": "vesi",
   "Hengitän rauhassa, ja ___ on ilmaa.": "keuhkoissa",
   "Silloin olen kuin pieni ___.": "vene",
   "Potkaisen vauhtia altaan ___.": "seinästä",
   "Näin ___ pitkälle kuin hauki.": "liu’un",
   "Näin liu’un pitkälle kuin ___.": "hauki",
   "Puhallan veteen ___.": "kuplia",
   "Sitten kastan koko ___.": "pään",
   "Avaan ___ ja näen altaan pohjan.": "silmät",
   "Selälläni katson ___.": "kattoon",
   "Korvat ovat ___.": "vedessä",
   "Potkin ___ pieniä potkuja.": "jaloilla",
   "Ennen uintia käyn ___ ja pesen hiukset.": "suihkussa",
   "Ennen uintia käyn suihkussa ja pesen ___.": "hiukset",
   "En ___.": "juokse"
  },
  "ask|Mieti ja rastita.": {
   "Milloin keho kelluu parhaiten?": "kun keuhkoissa on ilmaa~kun nyrkit ovat tiukasti kiinni/kun potkin joka suuntaan",
   "Miksi uimahallissa käydään ensin suihkussa?": "Vesi pysyy puhtaana.~Suihku opettaa uimaan./Muuten uimapuku kutistuu.",
   "Vesi menee nenään, ja sinua yskittää. Mitä teet?": "Tartun reunaan ja lepään.~Uin heti syvään päähän./Sukellan uudestaan pidemmälle.",
   "Kaveri ei uskalla kastaa päätään. Mitä sanot?": "”Ei haittaa, puhalletaan kuplia.”~”Minä opin tuon jo vauvana.”/”Kaikki muutkin osaavat.”",
   "Osaat uida yhden altaan pituuden. Saatko mennä järveen yksin?": "En, aikuinen on aina mukana.~Saan, jos järvi on pieni./Saan, jos vesi on lämmintä."
  }
 },
 "G2-117": {
  "pick|Mitä turvallisessa pyörässä on? Rastita neljä.": {
   "ilmapallo #toys/balloon": "ei",
   "valkoinen etuvalo #fi2s-om-etuvalo": "kyllä",
   "heijastimet #fi2s-om-heijastin": "kyllä",
   "rumpu #music/drum": "ei",
   "jarrut #fi2s-om-jarru": "kyllä",
   "soittokello #fi2s-om-kello": "kyllä",
   "kruunu #accessories/crown": "ei",
   "leija #toys/kite": "ei",
   "punainen takavalo #fi2s-om-takavalo": "kyllä"
  },
  "tf|Onko se turvallista? Ympyröi kyllä tai ei.": {
   "Otan kaverin tavaratelineelle.": "ei~kyllä",
   "Kypärä roikkuu ohjaustangossa, kun ajan.": "ei~kyllä",
   "Soitan kelloa, ennen kuin ohitan kävelijän.": "kyllä~ei",
   "Ajan pimeässä ilman valoa.": "ei~kyllä",
   "Talutan pyörän suojatien yli.": "kyllä~ei",
   "Katson puhelinta, kun poljen.": "ei~kyllä",
   "Ajan tien oikeaa reunaa.": "kyllä~ei",
   "Pidän molemmat kädet ohjaustangossa.": "kyllä~ei",
   "Ajan läheltä kävelijää varoittamatta.": "ei~kyllä",
   "Kokeilen jarruja ennen lähtöä.": "kyllä~ei"
  },
  "match|Mihin tarvitset sitä? Yhdistä.": {
   "takavalo #fi2s-om-takavalo": "Takana tuleva auto näkee sinut.",
   "soittokello #fi2s-om-kello": "Kävelijä kuulee, että tulet.",
   "jarrut #fi2s-om-jarru": "Pyörä pysähtyy ajoissa.",
   "kypärä #fi2s-om-kypara": "Pää on suojassa, jos kaadut.",
   "etuvalo #fi2s-om-etuvalo": "Näet pimeällä tien edessäsi."
  },
  "ask|Mitä teet? Rastita.": {
   "Ilta hämärtyy. Mitä laitat päälle?": "valon eteen ja taakse~vain valon taakse/aurinkolasit silmille",
   "Kypärä valuu niskaan. Mitä teet?": "Kiristän remmin.~Käännän kypärän ylösalaisin./Ajan ilman kypärää.",
   "Jarrut eivät toimi. Mitä teet?": "Jätän pyörän kotiin.~Jarrutan kengillä koko matkan./Ajan vain alamäkeen.",
   "Kypärä sai kovan iskun, kun kaaduit. Mitä nyt?": "Hankimme uuden kypärän.~Teippaamme halkeaman./Käytän sitä kesällä.",
   "Rengas tuntuu pehmeältä. Mitä teet ennen lähtöä?": "Pyydän apua sen pumppaamiseen.~Ajan niin lujaa kuin voin./Istun takana.",
   "Jalkakäytävällä kävelee vanha mies. Mitä teet?": "Hidastan ja soitan kelloa.~Ajan läheltä ohi mitään sanomatta./Huudan, että hänen pitää väistyä."
  }
 },
 "G2-681": {
  "pick|Mitä teet, ennen kuin ajat? Rastita kaksi.": {
   "riisun kypärän": "ei",
   "kokeilen jarrua": "kyllä",
   "suljen silmät": "ei",
   "kiristän remmin": "kyllä",
   "laitan kengät jalkaan": "kyllä",
   "ohitan jonon": "ei"
  },
  "tf|Onko se turvallista? Ympyröi kyllä tai ei.": {
   "Ajan aivan kaverin takana.": "ei~kyllä",
   "Kiristän kypärän remmin leuan alla.": "kyllä~ei",
   "Harjoittelen autotiellä.": "ei~kyllä",
   "Ajamme yksi kerrallaan radalla.": "kyllä~ei",
   "Ajan paljain jaloin.": "ei~kyllä",
   "Katson taakse, ennen kuin käännyn.": "kyllä~ei",
   "Ajamme kahdestaan samalla laudalla.": "ei~kyllä",
   "Jätän kypärän roikkumaan tankoon.": "ei~kyllä",
   "Kokeilen jarrua, ennen kuin menen jonoon.": "kyllä~ei",
   "Pidän molemmat kädet tangossa.": "kyllä~ei"
  },
  "ask|Mitä teet? Rastita.": {
   "Maassa on vettä ja märkiä lehtiä. Mitä teet?": "Hiljennän ajoissa.~Potkin lisää vauhtia./Jarrutan vasta mutkassa niin kovaa kuin voin.",
   "Haluat kääntyä. Miksi katsot ensin taakse?": "Takana voi tulla joku.~Näen, kuka voittaa./Lauta kulkee itsestään.",
   "Kävelijä tulee vastaan kapealla tiellä. Mitä teet?": "Hidastan ja väistän.~Potkin nopeasti hänen ohitseen./Ajan aivan hänen jalkojensa vierestä.",
   "Kaveri kaatui radalla. Mitä teet?": "Pysähdyn ja autan.~Ajan hänen ympärillään./Nauran ja jatkan maaliin asti.",
   "Jarru narisee eikä pidä. Mitä teet?": "Pysähdyn ja kerron aikuiselle.~Ajan vielä mäen alas./Annan laudan kaverille."
  }
 },
 "G2-612": {
  "sort|Suojaako se sinua auringolta? Ympyröi kyllä tai ei.": {
   "aurinkohattu #accessories/sun_hat": "kyllä~ei",
   "paita #fi2s-ox3-tshirt": "kyllä~ei",
   "pallo #toys/ball": "ei~kyllä",
   "ämpäri #beach/bucket": "ei~kyllä",
   "aurinkovoide #beach/sunscreen": "kyllä~ei",
   "lapio #beach/shovel": "ei~kyllä",
   "aurinkolasit #accessories/sunglasses": "kyllä~ei",
   "päivänvarjo #beach/beach_umbrella": "kyllä~ei",
   "leija #toys/kite": "ei~kyllä",
   "omena #fruits/apple": "ei~kyllä"
  },
  "tf|Ukkonen jyrisee. Onko se järkevää? Ympyröi kyllä tai ei.": {
   "Uin nopeasti toiselle rannalle.": "ei~kyllä",
   "Nousen heti vedestä.": "kyllä~ei",
   "Menen korkean puun alle.": "ei~kyllä",
   "Jään veneeseen keskelle järveä.": "ei~kyllä",
   "Jään keskelle aukeaa peltoa.": "ei~kyllä",
   "Menen sisälle.": "kyllä~ei",
   "Odotan autossa, että ukkonen menee ohi.": "kyllä~ei",
   "Kiipeän mäelle katsomaan salamoita.": "ei~kyllä",
   "Jätän uinnin toiseen päivään.": "kyllä~ei",
   "Lähden pois laiturilta.": "kyllä~ei"
  },
  "ask|Mitä teet? Rastita.": {
   "Uit järvessä ja kuulet jyrinää. Mitä teet?": "Nousen heti vedestä.~Sukellan, kunnes se loppuu./Uin laiturin alle suojaan.",
   "Olet retkellä, ja ukkonen tulee lähelle. Minne menet?": "autoon tai sisälle~ison kuusen alle/keskelle avointa niittyä",
   "Olet koko päivän ulkona auringossa. Mitä teet ensin?": "Laitan hatun ja aurinkovoidetta.~Puen villapaidan./Nukun auringossa.",
   "On 28 astetta lämmintä, ja pelaat palloa. Mitä teet välillä?": "Juon vettä varjossa.~Juoksen vielä kovempaa./Laitan pipon päähän.",
   "Auto seisoo auringossa. Miksi koiraa ei jätetä sinne?": "Auto kuumenee nopeasti.~Auto on koiralle liian pieni./Koira kaipaa omaa leluaan.",
   "Missä on hyvä leikkiä helteellä?": "talon tai puiden varjossa~autossa, jonka ikkunat ovat kiinni/mustalla asfaltilla"
  },
  "match|Mikä neuvo sopii? Yhdistä.": {
   "Kuulen jyrinää uimarannalla.": "Nouse vedestä ja mene sisälle.",
   "Aurinko häikäisee silmiäni.": "Laita aurinkolasit.",
   "Minulla on helteellä kova jano.": "Juo vettä.",
   "Hiekka polttaa jalkapohjiani.": "Laita sandaalit jalkaan.",
   "Nenäni punoittaa auringossa.": "Laita hattu ja mene varjoon."
  },
  "tf|Kirjoita O (oikein) tai V (väärin).": {
   "Varjossa on helteellä viileämpää.": "oikein~väärin",
   "Hattu suojaa päätä ja niskaa.": "oikein~väärin",
   "Näemme salaman, ennen kuin kuulemme jyrinän.": "oikein~väärin",
   "Aurinkovoide suojaa ukkoselta.": "väärin~oikein",
   "Jyrinä tarkoittaa, että ukkonen on ohi.": "väärin~oikein",
   "Aurinko paistaa voimakkaimmin illalla.": "väärin~oikein",
   "Ukkosella laituri on turvallinen paikka.": "väärin~oikein",
   "Salama iskee usein korkeaan kohtaan.": "oikein~väärin",
   "Pilvisenäkin päivänä iho voi palaa.": "oikein~väärin",
   "Helteellä pitää juoda vähemmän.": "väärin~oikein"
  },
  "ask|Mieti ja rastita.": {
   "Taivas on pilvessä, mutta iho palaa. Miten se on mahdollista?": "Säteilyä pääsee pilvien läpi.~Pilvet ovat kuumia./Sade polttaa ihoa.",
   "Kaveria huimaa helteellä, ja hänen päähänsä sattuu. Mitä teet?": "Vien hänet varjoon ja haen aikuisen.~Leikin yksin loppuun./Pyydän häntä juoksemaan.",
   "Näet salaman ja kuulet jyrinän heti sen jälkeen. Mitä se kertoo?": "Ukkonen on aivan lähellä.~Ukkonen on jo ohi./Ukkonen on kaukana.",
   "Miksi varjo siirtyy päivän aikana pois hiekkalaatikolta?": "Aurinko näyttää liikkuvan taivaalla.~Hiekka työntää sitä./Varjo kutistuu kuumuudessa.",
   "Laitoit aurinkovoidetta aamulla ja uit monta kertaa. Mitä teet nyt?": "Laitan voidetta uudestaan.~Voide riittää koko viikoksi./Kuivaan ihon auringossa."
  }
 }
};
const SEQ = {
 "G2-045": [
  [
   "Kesällä hirvi syö vesikasveja. #fi2s-sm-hirvikesa",
   "Syksyllä sonnilla on suuret sarvet. #fi2s-sm-hirvisyksy",
   "Talvella sarvet putoavat. #fi2s-sm-hirvitalvi"
  ],
  [
   "Keväällä syntyy vasa. #fi2s-sm-hirvikevat",
   "Kesällä hirvi syö vesikasveja. #fi2s-sm-hirvikesa",
   "Syksyllä sonnilla on suuret sarvet. #fi2s-sm-hirvisyksy",
   "Talvella sarvet putoavat. #fi2s-sm-hirvitalvi"
  ],
  [
   "Keväällä naaras synnyttää punaruskean vasan.",
   "Kesällä hirvet syövät lehtiä ja vesikasveja.",
   "Syksyllä sonnin sarvet ovat suurimmillaan.",
   "Talvella sonni pudottaa sarvensa."
  ],
  [
   "Keväällä syntyy vasa. #fi2s-sm-hirvikevat",
   "Kesällä hirvi syö vesikasveja. #fi2s-sm-hirvikesa",
   "Syksyllä sonnilla on suuret sarvet. #fi2s-sm-hirvisyksy",
   "Talvella sarvet putoavat. #fi2s-sm-hirvitalvi"
  ]
 ],
 "G2-064": [
  [
   "Hammas on tiukasti kiinni. #fi2s-oy4-dent1",
   "Hammas heiluu. #fi2s-oy4-dent2",
   "Hammas on irronnut. #fi2s-oy4-dent3",
   "Uusi hammas kasvaa. #fi2s-oy4-dent4"
  ]
 ],
 "G2-800": [
  [
   "Kastele kädet.",
   "Ota saippuaa.",
   "Hankaa kauan, myös sormien välit.",
   "Huuhtele saippua pois.",
   "Kuivaa lopuksi kädet."
  ]
 ],
 "G2-680": [
  [
   "Odota, että bussi on pysähtynyt.",
   "Nouse sisään ja näytä korttisi.",
   "Istu ja kiinnitä turvavyö.",
   "Paina nappia ennen omaa pysäkkiäsi.",
   "Astu ulos ja odota, että bussi lähtee."
  ]
 ],
 "G2-685": [
  [
   "Hälytys soi. Jätätte kaiken kesken.",
   "Menette jonoon ovelle.",
   "Kävelette rauhassa ulos.",
   "Tulette kokoontumispaikalle.",
   "Lopuksi opettaja laskee oppilaat."
  ],
  [
   "Hälytys soi. Jätätte kaiken kesken.",
   "Menette jonoon ovelle.",
   "Kävelette rauhassa ulos.",
   "Tulette kokoontumispaikalle.",
   "Lopuksi opettaja laskee oppilaat."
  ]
 ],
 "G2-686": [
  [
   "Kerro ensin, mitä on tapahtunut.",
   "Kerro osoite ja kunta.",
   "Vastaa sitten kysymyksiin.",
   "Tee niin kuin sinua neuvotaan.",
   "Lopeta vasta, kun saat luvan."
  ]
 ],
 "G2-810": [
  [
   "Pysähdytään ja hengitetään.",
   "Molemmat kertovat vuorotellen, mitä tapahtui.",
   "Keksitään monta ratkaisua.",
   "Valitaan niistä se, joka sopii molemmille.",
   "Lopuksi kokeillaan ratkaisua."
  ],
  [
   "Pysähdytään ja hengitetään.",
   "Molemmat kertovat vuorotellen, mitä tapahtui.",
   "Keksitään monta ratkaisua.",
   "Valitaan niistä se, joka sopii molemmille.",
   "Lopuksi kokeillaan ratkaisua."
  ]
 ],
 "G1-635": [
  [
   "#mane1",
   "#mane2",
   "#mane3",
   "#mane4"
  ]
 ],
 "G2-745": [
  [
   "Käännä pullon yläosa suu alaspäin.",
   "Laita pullon suulle pumpulia.",
   "Kaada pumpulin päälle hiekkaa.",
   "Laita soraa hiekan päälle.",
   "Kaada lopuksi likainen vesi."
  ]
 ],
 "G3-067": [
  [
   "Sade imeytyy maahan.",
   "Pumppu nostaa pohjaveden vesilaitokseen.",
   "Vesilaitos puhdistaa veden.",
   "Puhdas vesi odottaa vesitornissa.",
   "Lopuksi se virtaa putkea pitkin hanaan."
  ]
 ],
 "G2-682": [
  [
   "Laita kuiva paperi lasin pohjalle.",
   "Käännä lasi ylösalaisin.",
   "Paina lasi suoraan alas veteen.",
   "Nosta lasi suoraan ylös.",
   "Tunnustele lopuksi paperia."
  ]
 ],
 "G2-071": [
  [
   "Leikkaa pahvista pieni kärki ja iso pyrstö.",
   "Kiinnitä ne pillin päihin.",
   "Aikuinen kiinnittää pillin kynän pyyhekumiin.",
   "Paina valmis viiri muovailuvahaan.",
   "Vie viiri lopuksi tuuleen."
  ]
 ],
 "G2-701": [
  [
   "Piirrä ensin suunnitelma.",
   "Etsi tölkki, tikut ja korkit.",
   "Kiinnitä korkit tikkujen päihin.",
   "Kiinnitä tikut pyörineen tölkin alle.",
   "Kokeile autoa lopuksi luiskassa."
  ]
 ],
 "G2-020": [
  [
   "Leikkaa kuva, tausta ja liuska. #fi2s-sx2-kort1",
   "Tee reikä taustaan ja liuskaan. #fi2s-sx2-kort2",
   "Työnnä haaraniitti reikien läpi. #fi2s-sx2-kort3",
   "Kiinnitä kuva lopuksi ja liikuta liuskaa. #fi2s-sx2-kort4"
  ],
  [
   "Piirrä ensin kuva paperille.",
   "Leikkaa kuva ja liuska.",
   "Tee reikä taustaan ja liuskaan.",
   "Työnnä haaraniitti reikien läpi.",
   "Kiinnitä kuva lopuksi liuskan päähän."
  ]
 ],
 "G3-718": [
  [
   "Maanviljelijä kylvää rukiin syksyllä.",
   "Ruis talvehtii lumen alla.",
   "Seuraavana kesänä puimuri kerää jyvät.",
   "Mylly jauhaa jyvistä jauhoja.",
   "Lopuksi leipuri leipoo leivän."
  ]
 ],
 "G2-123": [
  [
   "lehmä lypsetään #fi2s-sm-melking",
   "auto hakee maidon #fi2s-sm-maitoauto",
   "meijeri kuumentaa maidon #fi2s-sm-meieri",
   "maito on tölkissä #mjolkpaket-ensam"
  ],
  [
   "Maito tulee meijeriin.",
   "Maitoon lisätään juoksetetta, ja se saostuu.",
   "Hera valutetaan pois.",
   "Juustomassa puristetaan muottiin.",
   "Lopuksi juusto kypsyy hyllyllä."
  ]
 ],
 "G2-047": [
  [
   "verkko nostetaan #fi2s-sm-kalaverkko",
   "kala perataan #fi2s-sm-kalaperkaus",
   "kala paistetaan #fi2s-sm-kalapannu",
   "kala syödään #fi2s-sm-kalalautanen"
  ]
 ],
 "G2-134": [
  [
   "kuori #fi2s-om-gulrotskrell",
   "paloittele #fi2s-om-sskjaer",
   "keitä #fi2s-om-skok",
   "syö #fi2s-om-sspis"
  ],
  [
   "Pese kädet ja kasvikset.",
   "Kuori ja paloittele kasvikset.",
   "Keitä palat vedessä pehmeiksi.",
   "Lisää herneet ja maito ja kuumenna.",
   "Mausta lopuksi suolalla ja tillillä."
  ]
 ],
 "G2-023": [
  [
   "Lehti putoaa maahan.",
   "Pikkueläimet ja sienet hajottavat sen.",
   "Lehdestä tulee multaa.",
   "Uusi kasvi saa mullasta ravinteita."
  ]
 ],
 "G2-694": [
  [
   "Tuuli pyörittää tuulivoimalan lapoja.",
   "Voimalan sisällä oleva laite tekee sähköä.",
   "Sähkö kulkee pitkiä johtoja pitkin kaupunkiin.",
   "Sieltä se tulee kotisi pistorasiaan.",
   "Lopuksi lamppu syttyy."
  ]
 ],
 "G2-903": [
  [
   "Laita astiaan pumpulia.",
   "Kastele pumpuli.",
   "Ripottele siemenet märän pumpulin päälle.",
   "Vie astia ikkunalle.",
   "Leikkaa krassi noin viikon päästä."
  ]
 ],
 "G2-601": [
  [
   "kimalainen laskeutuu kukkaan #fi2s-om-humle1",
   "siitepöly tarttuu karvoihin #fi2s-om-humle2",
   "kimalainen lentää uuteen kukkaan #fi2s-om-humle3",
   "kukasta kasvaa omena #fruits/apple"
  ],
  [
   "Kimalainen lentää mustikan kukkaan juomaan mettä.",
   "Siitepölyä tarttuu sen karvoihin.",
   "Kimalainen jatkaa toiseen mustikan kukkaan.",
   "Siellä siitepölyä putoaa kukkaan.",
   "Lopuksi kukasta kasvaa mustikka."
  ]
 ],
 "G2-034": [
  [
   "Lähden kotiovelta.",
   "Kävelen risteykseen asti.",
   "Kävelen risteyksestä järvelle.",
   "Järven jälkeen näen jo koulun.",
   "Tulen koulun pihalle."
  ],
  [
   "Laitan kypärän päähän.",
   "Lähdemme kotipihalta.",
   "Ajamme sillalle.",
   "Sillan jälkeen talutamme pyörät tien yli.",
   "Lukitsen pyörän telineeseen."
  ],
  [
   "Kävelen kotoa pysäkille.",
   "Nousen bussiin.",
   "Bussi ajaa sillan yli.",
   "Jään pois koulun pysäkillä.",
   "Kävelen pysäkiltä luokkaan."
  ],
  [
   "Palautan kirjat kirjastoon.",
   "Lähden kirjaston ovesta.",
   "Kävelen puiston läpi.",
   "Käännyn omalle kadulle.",
   "Avaan kotioven."
  ],
  [
   "Pakkaan uimapuvun kassiin.",
   "Lähdemme kotoa.",
   "Kävelemme torin poikki.",
   "Torin jälkeen näemme uimahallin katon.",
   "Ostamme liput uimahallissa."
  ]
 ],
 "G2-117": [
  [
   "Katson ensin, että renkaissa on ilmaa.",
   "Sitten kokeilen jarruja.",
   "Laitan kypärän päähän ja remmin kiinni.",
   "Nousen pyörän selkään.",
   "Lähden liikkeelle, kun tie on vapaa."
  ]
 ],
 "G2-681": [
  [
   "Laita kypärä päähän ja kiinnitä remmi.",
   "Kokeile jarrua kypärä päässä.",
   "Mene jonoon ja odota vuoroasi.",
   "Aja rata läpi.",
   "Jarruta ja pysähdy viivalle."
  ]
 ],
 "G2-698": [
  [
   "mustikka #blabarsris",
   "metsämyyrä #fi2s-on2-veldmuis",
   "kettu #forest creatures/fox"
  ],
  [
   "koivun lehti #bjorklov",
   "toukka #fi2s-op-larv",
   "talitiainen #talgoxe"
  ],
  [
   "kuusen siemen #grankotte",
   "orava #ekorre",
   "haukka #birds 2/hawk"
  ],
  [
   "heinä #spring/grass",
   "jänis #hare",
   "ilves #gaupe"
  ],
  [
   "heinän siemen #spring/grass",
   "hiiri #forest creatures/mouse",
   "pöllö #forest creatures/owl"
  ]
 ],
 "G2-118": [
  [
   "Huuda apua niin lujaa kuin jaksat.",
   "Heitä pelastusrengas veteen.",
   "Vetäkää köydestä yhdessä uimari rantaan.",
   "Pitäkää hänet lämpimänä ja soittakaa 112."
  ],
  [
   "Huuda aikuista apuun.",
   "Heitä uimarille jotakin kelluvaa.",
   "Auta aikuista vetämään uimari maalle.",
   "Laita uimarin ympärille kuiva huopa."
  ],
  [
   "Näet, että joku on hädässä.",
   "Huudat apua kovalla äänellä.",
   "Aikuinen soittaa numeroon 112.",
   "Ambulanssi tulee rantaan."
  ],
  [
   "Kaveri putoaa laiturilta veteen.",
   "Huudat apua ja heität pelastusrenkaan.",
   "Kaveri tarttuu renkaaseen.",
   "Aikuinen auttaa hänet ylös."
  ],
  [
   "Kuulet avunhuudon rannalta.",
   "Juokset hakemaan aikuisen.",
   "Aikuinen heittää pelastusrenkaan.",
   "Uimari vedetään rantaan."
  ]
 ],
 "G2-025": [
  [
   "kastaa päänsä #fi2s-sx2-doppa",
   "liukuu seinästä #fi2s-sx2-glid",
   "kelluu selällään #fi2s-sx2-flytrygg",
   "ui selällään #fi2s-sx2-simrygg"
  ],
  [
   "puhaltaa kuplia #fi2s-sx2-bubblor",
   "kelluu selällään #fi2s-sx2-flytrygg",
   "liukuu seinästä #fi2s-sx2-glid",
   "ui vatsallaan #fi2s-sx2-simmage"
  ],
  [
   "puhaltaa kuplia #fi2s-sx2-bubblor",
   "kastaa päänsä #fi2s-sx2-doppa",
   "kelluu selällään #fi2s-sx2-flytrygg",
   "ui selällään #fi2s-sx2-simrygg"
  ],
  [
   "kastaa päänsä #fi2s-sx2-doppa",
   "kelluu selällään #fi2s-sx2-flytrygg",
   "liukuu seinästä #fi2s-sx2-glid",
   "ui vatsallaan #fi2s-sx2-simmage"
  ],
  [
   "puhaltaa kuplia #fi2s-sx2-bubblor",
   "kastaa päänsä #fi2s-sx2-doppa",
   "liukuu seinästä #fi2s-sx2-glid",
   "ui vatsallaan #fi2s-sx2-simmage"
  ]
 ]
};
const PLACE = {"G3-712":{"big":"kerrokset","at":{"korkeat puut":[26,66],"sammalet":[214,262],"varvut, heinät ja kukat":[204,182],"pensaat ja pienet puut":[152,182],"kenttäkerros: varvut, heinät ja kukat":[204,182],"puukerros: korkeat puut":[26,66],"pohjakerros: sammalet":[214,262],"pensaskerros: pensaat ja pienet puut":[152,182]}},"G2-046":{"big":"suoleikkaus","at":{"ruskea turve":[330,196],"vesi":[222,52],"elävä sammal":[130,46]}},"G2-018":{"big":"organ","at":{"keuhkot":[20,110],"suolisto":[20,212],"sydän":[222,110],"mahalaukku":[222,172],"aivot":[34,32],"Ne täyttyvät ilmasta, kun hengität sisään.":[20,110],"Se pumppaa verta koko kehoon.":[222,110],"Se ottaa ruoan vastaan ja sekoittaa sen.":[222,172],"Se ottaa ravinnon talteen ruoasta.":[20,212],"Ne ajattelevat ja ohjaavat koko kehoa.":[34,32]}},"G2-064":{"big":"maito|aikuinen","at":{"kulmahampaat":[[260,35],[272,43]],"välihampaat":[290,86],"poskihampaat":[[282,121],[294,138]],"etuhampaat":[[150,21],[150,29]]}},"G2-745":{"big":"suodatin","at":{"hiekka":[310,130],"pumpuli":[310,168],"sora":[310,90]}},"G3-067":{"big":"hanavesi","at":{"putki":[312,184],"vesilaitos":[216,80],"hana":[420,138],"vesitorni":[318,48],"pohjavesi":[46,228]}},"G2-047":{"big":"kala","at":{"pää":[40,66],"pyrstö":[414,110],"evä":[150,26],"suomu":[300,32],"kidus":[96,192]}},"G2-696":{"big":"niittykasvi","at":{"juuri":[112,192],"varsi":[120,84],"lehti":[364,106],"kukka":[330,46]}},"G2-833":{"big":"orientering","at":{"laavulla":[252,52],"mökin luona":[564,84],"ison kiven luona":[150,186],"polun haarassa":[476,118],"sillalla":[342,140],"niityllä":[610,186],"laiturilla":[438,212],"mäen päällä":[106,72]}},"G2-588":{"big":"maisema","at":{"saari":[404,220],"niemi":[270,98],"järvi":[230,178],"mäki":[22,52],"joki":[196,90],"lahti":[108,170]}},"G2-034":{"big":"koulumatka","at":{"kauppa":[174,46],"koti":[24,88],"järvi":[264,122],"koulu":[424,66],"risteys":[196,212]}},"G2-681":{"big":"bana","at":{"Odotat vuoroasi.":[92,220],"Jarrutat ja pysähdyt.":[368,46],"Väistät kartioita.":[224,152],"Olet perillä.":[104,98],"Käännyt mutkassa.":[588,156],"Ajat suoraan kapeaa rataa.":[420,152]}}};
/** the sentences that do not belong to the numbered ones */
const LIIKA = {
 "G2-685": [
  "Haette takit naulakosta.",
  "Menette hissillä alas.",
  "Pakkaatte reput.",
  "Juoksette koteihinne.",
  "Piiloudutte vessaan."
 ],
 "G2-810": [
  "Huudetaan, kumpi on oikeassa.",
  "Haetaan muut puolustamaan.",
  "Ei puhuta viikkoon.",
  "Rikotaan toisen piirustus.",
  "Kerrotaan riidasta kaikille."
 ],
 "G2-020": [
  "Liimaa liuska kiinni taustaan.",
  "Taita liuska neljään osaan.",
  "Teippaa reikä umpeen.",
  "Kastele kortti vedellä.",
  "Leikkaa haaraniitti kahtia."
 ]
};
module.exports = { FACTS, SEQ, PLACE, LIIKA };
