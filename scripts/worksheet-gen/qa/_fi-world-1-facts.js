/**
 * _fi-world-1-facts.js: what is true on the pages of batch fi-world-1, question by question, read one by one by the author apart
 * from the banks (answer~wrong answers; two right answers that never stand together: a|b). verify-fi-world-1.js compares every
 * page with it; a sentence that is not here has not been read and fails. What a drawing or a sum decides is worked out by
 * _fi-world-1-laske.js.
 */
'use strict';
module.exports = {
 "G1-754": {
  "sort|Lehtipuu vai havupuu? Rastita.": {
   "vaahtera #fi1-oy1-feuilleErable": "lehtipuu",
   "kataja #fi1-ow-enkvist": "havupuu",
   "pihlaja #ronnlov": "lehtipuu",
   "tammi #eichenblatt": "lehtipuu",
   "kuusi #fichtenzweig": "havupuu",
   "haapa #fi1-om-haapa": "lehtipuu"
  },
  "match|Mitä osa tekee? Yhdistä viivalla.": {
   "kuori": "suojaa puuta kuin takki",
   "lehti": "kerää auringon valoa",
   "juuri": "imee vettä maasta|pitää puun kiinni maassa",
   "runko": "pitää puun pystyssä",
   "siemen": "kasvaa uudeksi puuksi",
   "oksa": "kantaa lehdet ja kävyt"
  },
  "tf|Kirjoita O (oikein) tai V (väärin).": {
   "Juuret ovat maan alla.": "oikein",
   "Koivussa on neulaset.": "väärin",
   "Runko kasvaa lehdestä.": "väärin",
   "Juuret ovat puussa ylimpänä.": "väärin",
   "Oksat kasvavat rungosta.": "oikein",
   "Kuusi on vihreä myös talvella.": "oikein",
   "Mänty pudottaa syksyllä kaikki neulasensa.": "väärin",
   "Koivu pudottaa lehtensä syksyllä.": "oikein"
  }
 },
 "G1-764": {
  "match|Mikä lehti kuuluu samaan puuhun? Yhdistä viivalla.": {
   "siemenet, joilla on siivet #ahornfrucht": "vaahteran lehti",
   "norkot #bjorkhange": "koivun lehti",
   "punaiset marjat #ronnbar": "pihlajan lehti",
   "terho #fi1-oy1-gland": "tammen lehti"
  },
  "match|Millainen puun lehti on? Yhdistä viivalla.": {
   "vaahtera #fi1-oy1-feuilleErable": "iso, teräviä kärkiä",
   "haapa #fi1-om-haapa": "melkein pyöreä",
   "pihlaja #ronnlov": "monta pientä lehteä yhdessä varressa",
   "koivu #bjorklov": "pieni kolmio, hampaita reunassa",
   "tammi #eichenblatt": "pitkä, pyöreitä mutkia reunassa"
  },
  "match|Mikä kuuluu samaan puuhun? Yhdistä viivalla.": {
   "terho #fi1-oy1-gland": "tammen lehti",
   "norkot #bjorkhange": "koivun lehti",
   "punaiset marjat #ronnbar": "pihlajan lehti",
   "siemenet, joilla on siivet #ahornfrucht": "vaahteran lehti"
  },
  "ask|Mikä puu minä olen? Rastita.": {
   "Siemeneni pyörivät kuin potkuri.": "vaahtera~pihlaja/tammi",
   "Linnut syövät punaisia marjojani.": "pihlaja~koivu/vaahtera",
   "Terhoillani on pieni hattu.": "tammi~haapa/koivu",
   "Runkoni on valkoinen.": "koivu~haapa/tammi",
   "Lehteni havisevat pienessäkin tuulessa.": "haapa~tammi/pihlaja"
  },
  "fill|Mistä puusta lehti on? Kirjoita.": {
   "#bjorklov": "koivu",
   "#eichenblatt": "tammi",
   "#ronnlov": "pihlaja",
   "#fi1-om-haapa": "haapa",
   "#fi1-oy1-feuilleErable": "vaahtera"
  },
  "ask|Mikä puu minä olen? Lue ja rastita.": {
   "Runkoni on valkoinen.": "koivu~haapa/tammi",
   "Siemeneni pyörivät kuin potkuri.": "vaahtera~pihlaja/tammi",
   "Linnut syövät punaisia marjojani.": "pihlaja~koivu/vaahtera",
   "Lehteni havisevat pienessäkin tuulessa.": "haapa~tammi/pihlaja",
   "Terhoillani on pieni hattu.": "tammi~haapa/koivu"
  }
 },
 "G1-951": {
  "match|Mihin puuhun oksa kuuluu? Yhdistä viivalla.": {
   "pitkät neulaset, pareittain #tallkvist": "mänty",
   "lyhyet neulaset, yksitellen #fichtenzweig": "kuusi",
   "terävät neulaset, kolme yhdessä #fi1-ow-enkvist": "kataja"
  },
  "match|Mitä puussa kasvaa? Yhdistä viivalla.": {
   "siniset marjat #fi1-ow-enbar": "kataja",
   "pitkä käpy #grankotte": "kuusi",
   "pieni, pyöreä käpy #camping/pinecone": "mänty"
  },
  "match|Mikä puu se on? Lue ja yhdistä viivalla.": {
   "Siinä on siniset marjat.": "kataja",
   "Neulaset ovat pareittain.": "mänty",
   "Pitkät kävyt roikkuvat.": "kuusi",
   "Käpy on pieni ja pyöreä.": "mänty",
   "Neulaset ovat lyhyitä.": "kuusi",
   "Se on usein matala pensas.": "kataja"
  },
  "match|Montako neulasta kasvaa yhdessä? Yhdistä viivalla.": {
   "männyn oksa #tallkvist": "kaksi",
   "katajan oksa #fi1-ow-enkvist": "kolme",
   "kuusen oksa #fichtenzweig": "yksi"
  },
  "match|Mikä oksa kuuluu puuhun? Yhdistä viivalla.": {
   "kuusi #tanne": "lyhyet neulaset",
   "kataja #en": "terävät neulaset",
   "mänty #tall": "pitkät neulaset"
  },
  "ask|Mikä minä olen? Rastita.": {
   "Marjojani käytetään mausteena.": "kataja~mänty/kuusi",
   "Minut koristellaan usein jouluksi.": "kuusi~mänty/kataja",
   "Kun olen vanha, runkoni on ylhäältä oranssi.": "mänty~kuusi/kataja"
  },
  "sort|Lue. Kuusi, mänty vai kataja? Rastita.": {
   "Neulaset ovat pitkiä ja kasvavat pareittain.": "mänty",
   "Pitkät kävyt roikkuvat oksista.": "kuusi",
   "Se koristellaan usein jouluksi.": "kuusi",
   "Se on usein matala pensas.": "kataja",
   "Siinä on sinisiä marjoja.": "kataja",
   "Vanhan puun runko on ylhäältä oranssi.": "mänty",
   "Käpy on pieni ja pyöreä.": "mänty",
   "Neulaset ovat lyhyitä ja kasvavat yksitellen.": "kuusi",
   "Neulaset kasvavat kolmen ryhmissä ja pistävät.": "kataja"
  }
 },
 "G1-769": {
  "tf|Onko se viisasta? Ympyröi kyllä tai ei.": {
   "Katson sientä suurennuslasilla. #lupp": "kyllä",
   "Annan sienen koiralle. #animals/dog": "ei",
   "Näytän sienen aikuiselle. #fi1-sp-svampvisa": "kyllä",
   "Potkaisen sienen rikki. #karljohan": "ei",
   "Piirrän sienen. #fi1-om-sopptegning": "kyllä",
   "Maistan sientä. #fi1-om-fluesopp": "ei",
   "Pesen kädet retken jälkeen. #fi1-sk-tvatta": "kyllä",
   "Vien sienen salaa kotiin. #kantarell": "ei"
  },
  "ask|Mitä sinä teet? Rastita.": {
   "Lapsi on syönyt sientä. Mitä aikuisen pitää saada tietää?": "miltä sieni näytti~kuka löysi sienen ensin/missä eväät syötiin",
   "Löydät punaisen sienen, jossa on valkoisia pilkkuja. Mitä teet?": "Katson ja piirrän sen.~Otan siitä pienen palan./Otan sen mukaan eväsrasiaan.",
   "Pikkuveli pistää sienen suuhun. Mitä teet?": "Huudan heti aikuisen apuun.~Odotan, mitä tapahtuu./Annan hänelle vettä enkä kerro kenellekään."
  },
  "tf|Kirjoita O (oikein) tai V (väärin).": {
   "Lakki on sienessä ylimpänä.": "oikein",
   "Osa sienistä on myrkyllisiä.": "oikein",
   "Myrkyllisen sienen tuntee aina mausta.": "väärin",
   "Kaikkia sieniä voi syödä.": "väärin",
   "Sieni on eläin.": "väärin",
   "Valkokärpässieni on myrkyllinen.": "oikein",
   "Lakki on sienessä alimpana.": "väärin",
   "Sienellä on rihmoja maan alla.": "oikein"
  }
 },
 "G1-753": {
  "sort|Nukkuuko eläin vai onko se hereillä talvella? Rastita.": {
   "mäyrä #forest creatures/badger": "nukkuu",
   "hirvi #animals/moose": "on hereillä",
   "karhu #forest creatures/bear": "nukkuu",
   "ilves #gaupe": "on hereillä",
   "siili #forest creatures/hedgehog": "nukkuu",
   "metsäjänis #fi1-ox3-vithare": "on hereillä",
   "orava #ekorre": "on hereillä",
   "lepakko #animals/bat": "nukkuu",
   "kettu #animals/fox": "on hereillä"
  },
  "match|Mitä eläin tekee talvella? Yhdistä viivalla.": {
   "siili #forest creatures/hedgehog": "on kerällä lehtien alla",
   "orava #ekorre": "syö ruokaa varastostaan",
   "lepakko #animals/bat": "roikkuu liikkumatta kolossa",
   "karhu #forest creatures/bear": "nukkuu talviunta pesässä",
   "metsäjänis #fi1-ox3-vithare": "saa valkoisen turkin",
   "hirvi #animals/moose": "kahlaa pitkillä jaloillaan lumessa"
  },
  "fill|Kuka se on? Kirjoita.": {
   "Sillä on pitkät jalat ja sorkat: #animals/moose": "hirvi",
   "Turkki on nyt valkoinen: #fi1-ox3-vithare": "jänis",
   "Se nukkuu koko talven: #forest creatures/bear": "karhu",
   "Se saalistaa lumella: #animals/fox": "kettu",
   "Se on kerännyt varaston: #ekorre": "orava"
  },
  "tf|Kirjoita O (oikein) tai V (väärin).": {
   "Karhu nukkuu talviunta.": "oikein",
   "Orava kerää syksyllä ruokaa.": "oikein",
   "Kettu muuttaa talveksi etelään.": "väärin",
   "Hirvi on hereillä koko talven.": "oikein",
   "Orava nukkuu lokakuusta toukokuuhun.": "väärin",
   "Siili leikkii lumessa koko talven.": "väärin",
   "Metsäjäniksellä on talvella valkoinen turkki.": "oikein",
   "Hirvi nukkuu talviunta pesässä.": "väärin"
  }
 },
 "G1-952": {
  "sort|Mitä lintu tekee, kun talvi tulee? Rastita.": {
   "haarapääsky #fi1-op-svala": "lentää etelään",
   "harakka #fi1-om-skjaere": "jää tänne",
   "käki #fi1-op-gok": "lentää etelään",
   "sinitiainen #fi1-op-blames": "jää tänne",
   "västäräkki #fi1-ow-sadesarla": "lentää etelään",
   "punatulkku #fi1-ow-domherre": "jää tänne",
   "kurki #kranich": "lentää etelään",
   "talitiainen #fi1-ow-talgoxe": "jää tänne"
  },
  "ask|Mikä on oikein? Rastita.": {
   "Mitä talitiainen syö talvella?": "siemeniä lintulaudalta~pieniä kaloja/veden päällä lentäviä hyttysiä",
   "Miksi pääsky lentää syksyllä pois?": "Se ei löydä talvella hyönteisiä.~Sen poikaset asuvat etelässä./Se pelkää pimeää.",
   "Minkä linnun näemme pihalla tammikuussa?": "harakan~pääskyn/käen",
   "Milloin västäräkki palaa Suomeen?": "keväällä~jouluksi/kun lunta on eniten",
   "Milloin laulujoutsen lähtee?": "kun järvet jäätyvät~kun koulu alkaa/kun päivä on pisin"
  },
  "fill|Mikä lintu se on? Kirjoita nimi.": {
   "#fi1-op-gok": "käki",
   "#fi1-ow-domherre": "punatulkku",
   "#fi1-ow-talgoxe": "talitiainen",
   "#fi1-om-skjaere": "harakka",
   "#fi1-op-svala": "pääsky",
   "#fi1-ow-sadesarla": "västäräkki"
  }
 },
 "G1-018": {
  "pick|Mitä pakkaat retkireppuun? Rastita neljä.": {
   "kuivat sukat #fi1-ow-strumpor": "kyllä",
   "televisio #around the house/television": "ei",
   "eväät #fi1-ow-matlada": "kyllä",
   "kattila #kitchen tools/pot": "ei",
   "vesipullo #trinkflasche": "kyllä",
   "istuinalusta #fi1-ow-sittdyna": "kyllä",
   "tietokone #fi1-ow-laptop": "ei",
   "tyyny #around the house/pillow": "ei",
   "sadetakki #clothing/raincoat": "kyllä",
   "lamppu #furniture/lamp": "ei"
  },
  "sort|Mihin säähän vaate sopii? Rastita.": {
   "t-paita #clothing/t-shirt": "aurinko",
   "kumisaappaat #fi1-ow-stovlar": "sade",
   "sydvesti #fi1-ow-sydvast": "sade",
   "kuravaatteet #fi1-ow-regnstall": "sade",
   "lenkkarit #fi1-ow-gympaskor": "aurinko",
   "pipo ja lapaset #fi1-ow-mossvant": "pakkanen",
   "toppahaalari #fi1-ow-overall": "pakkanen",
   "kaulaliina #winter/scarf": "pakkanen",
   "lippis #fi1-ow-keps": "aurinko",
   "shortsit #fi1-ow-shorts": "aurinko",
   "talvikengät #fi1-ow-vinterskor": "pakkanen"
  }
 },
 "G1-770": {
  "match|Mikä piste sopii? Yhdistä viivalla.": {
   "maistan #body parts/tongue": "omenan paloja|ruisleivän paloja|porkkanan paloja|juuston paloja",
   "tunnustelen #body parts/hand": "pussissa villaa|pussissa käpy|pussissa kivi",
   "kuuntelen #body parts/ear": "kello|rumpu|triangeli",
   "haistan #fi1-om-haistaa": "purkissa kanelia|purkissa kahvia|purkissa männyn neulasia|purkissa kukkia"
  },
  "ask|Mitä aistia käytät? Rastita.": {
   "Villa on pehmeää.": "tunto~maku/kuulo",
   "Lehti on keltainen.": "näkö~maku/kuulo",
   "Kivi on kylmä.": "tunto~kuulo/maku",
   "Sitruuna on hapan.": "maku~kuulo/näkö",
   "Kahvi tuoksuu.": "haju~kuulo/tunto",
   "Kello soi.": "kuulo~maku/haju"
  },
  "fill|Kirjoita puuttuva sana.": {
   "Haistan #body parts/nose": "nenällä",
   "Tunnustelen #body parts/hand": "sormilla",
   "Maistan #body parts/tongue": "kielellä",
   "Kuulen #body parts/ear": "korvilla",
   "Näen #body parts/eye": "silmillä"
  }
 },
 "G1-065": {
  "tf|Kirjoita O (oikein) tai V (väärin).": {
   "Jalka taipuu polvesta.": "oikein",
   "Reisi taipuu keskeltä.": "väärin",
   "Pää kääntyy nilkan avulla.": "väärin",
   "Jalka taipuu kyynärpäästä.": "väärin",
   "Käsi taipuu kyynärpäästä.": "oikein",
   "Jalkaterä liikkuu nilkasta.": "oikein",
   "Pää kääntyy kaulan avulla.": "oikein",
   "Käsi taipuu polvesta.": "väärin"
  },
  "match|Mitä luu tekee? Yhdistä viivalla.": {
   "kallo #fi1-oy1-osCrane": "aivojen suoja",
   "reisiluu #fi1-oy1-osFemur": "jalan vahva tuki",
   "selkäranka #fi1-oy1-osColonne": "koko vartalon tuki",
   "kylkiluut #fi1-oy1-osCotes": "sydämen ja keuhkojen suoja"
  },
  "tf|Suojaako luu jotakin vai tukeeko se kehoa? Rastita.": {
   "kallo #fi1-oy1-osCrane": "suojaa",
   "reisiluu #fi1-oy1-osFemur": "tukee",
   "sääriluu #fi1-oy1-osTibia": "tukee",
   "kylkiluut #fi1-oy1-osCotes": "suojaa"
  }
 },
 "G1-067": {
  "sort|Mitä keho tekee? Rastita.": {
   "Pyöräilen. #fi1-sk-cyklar": "liikkuu",
   "Nukun makuupussissa. #slaapzak": "nukkuu",
   "Kirjoitan kirjaimia. #classroom/pencil": "oppii",
   "Opettelen lukemaan. #fi1-sk-lasa": "oppii",
   "Nukun yöllä. #fi1-sk-sover": "nukkuu",
   "Hypin. #fi1-sw-hoppa": "liikkuu",
   "Juoksen pihalla. #fi1-sw-springa": "liikkuu",
   "Lasken laskuja. #fi1-sk-rakna": "oppii"
  },
  "tf|Kirjoita O (oikein) tai V (väärin).": {
   "On hyvä liikkua joka päivä.": "oikein",
   "Aikuinen tarvitsee enemmän unta kuin lapsi.": "väärin",
   "Lapsi nukkuu eniten yöllä.": "oikein",
   "Keho kasvaa myös, kun nukun.": "oikein",
   "Päivässä ja yössä on yhteensä 12 tuntia.": "väärin",
   "Välitunnilla keho liikkuu.": "oikein",
   "Kun nukun, sydän ei lyö.": "väärin",
   "Kerran viikossa liikkuminen riittää.": "väärin"
  }
 },
 "G1-771": {
  "letters|Mihin kohtaan ruoka kuuluu? Kirjoita A, B tai C.": {
   "peruna #vegetables/potato": "B",
   "tomaatti #vegetables/tomato": "A",
   "linssit #fi1-ox2-linser": "C",
   "kaali #vegetables/cabbage": "A",
   "riisi #schale-reis": "B",
   "muna #breakfast/boiled_egg": "C",
   "porkkana #vegetables/carrot": "A",
   "parsakaali #vegetables/broccoli": "A",
   "kana #fi1-oy4-poulet": "C",
   "pasta #At the Supermarket/pasta": "B",
   "pavut #fi1-ox2-bonor": "C",
   "kala #torsk": "C"
  },
  "ask|Mikä on oikein? Rastita.": {
   "Mikä kuuluu samaan osaan kuin salaatti?": "kurkku~riisi/kana",
   "Lautasella on kalaa ja perunaa. Mitä puuttuu?": "porkkanaa~riisiä/munaa",
   "Mitä juomme ruoan kanssa, kun on jano?": "vettä~limsaa/kaakaota",
   "Lautasella on kaalia ja papuja. Mitä puuttuu?": "perunaa~tomaattia/linssejä",
   "Puolet lautasesta on pastaa. Mitä panet pastan tilalle?": "parsakaalia~kalaa/leipää",
   "Mikä voi olla kanan tilalla?": "pavut~riisi/kurkku",
   "Lautasella on riisiä ja kanaa. Mitä puuttuu?": "salaattia~pastaa/linssejä",
   "Mikä voi olla perunan tilalla?": "riisi~muna/porkkana",
   "Lautasella on vain kasviksia. Mitä puuttuu?": "peruna ja kala~tomaatti ja kaali/pelkkä juoma",
   "Lautasella on kurkkua ja linssejä. Mitä puuttuu?": "riisiä~tomaattia/kanaa"
  }
 },
 "G1-973": {
  "tf|Tuleeko ruokahetkestä mukava kaikille? Ympyröi kyllä tai ei.": {
   "Pesemme kädet. #fi1-sk-tvatta": "kyllä",
   "Vien astiani pois. #fi1-sm-vieastiat": "kyllä",
   "Nauramme toisen ruoalle. #fi1-sm-nauraaruoalle": "ei",
   "Kaikki huutavat yhtä aikaa. #fi1-sy6-parlenttous": "ei",
   "Heittelemme tavaroita. #fi1-sk-kastar": "ei",
   "Juoksemme pöytien välissä. #fi1-sm-m_lop": "ei",
   "Puhumme rauhallisesti. #fi1-sm-m_snakk": "kyllä",
   "Otan sen verran kuin jaksan syödä. #fi1-sm-ottaaruokaa": "kyllä",
   "Yskimme ruoan päälle. #fi1-sk-hostut": "ei",
   "Otamme kaikki mukaan. #fi1-sk-bjuder": "kyllä"
  },
  "ask|Mieti ja rastita.": {
   "Miksi istumme rauhassa?": "Kaikki ehtivät syödä.~Ruoka muuttuu lämpimämmäksi./Ruokatunti loppuu aikaisemmin.",
   "Miksi pesemme kädet ennen ruokaa?": "Lika ja bakteerit lähtevät.~Sormet pysyvät kylminä./Vatsa tulee täyteen.",
   "Miksi otan ensin vähän ruokaa?": "Ruokaa ei mene roskiin.~Ruokala menee aikaisin kiinni./Saan silloin isomman lautasen.",
   "Et tunne ruokaa. Mitä voit tehdä?": "Voin maistaa pienen palan.~Voin sanoa, että ruoka on pahaa./Voin heittää ruoan lattialle."
  }
 },
 "G1-972": {
  "tf|Kirjoita O (oikein) tai V (väärin).": {
   "Uuteen ruokaan oppii vähitellen.": "oikein",
   "Sokeri on hapanta.": "väärin",
   "Kaverit voivat pitää eri ruoista.": "oikein",
   "Sitruuna on hapan.": "oikein",
   "Maistamme hampailla.": "väärin",
   "Kieli maistaa makuja.": "oikein",
   "Kaikki lapset maistavat ruoan samalla tavalla.": "väärin",
   "Banaani on suolainen.": "väärin",
   "Sama ruoka maistuu eri ihmisistä erilaiselta.": "oikein",
   "Nenä auttaa maistamisessa.": "oikein",
   "Jos minä en pidä ruoasta, kukaan ei pidä siitä.": "väärin",
   "Hunaja on suolaista.": "väärin",
   "Maku tuntuu huulissa.": "väärin",
   "Uusi ruoka voi maistua paremmalta toisella kerralla.": "oikein",
   "Suola tekee ruoasta makeaa.": "väärin",
   "Kahvi on kitkerää.": "oikein"
  }
 },
 "G1-855": {
  "match|Kuka tekee työn? Yhdistä viivalla.": {
   "mylläri #fi1-om-jauhosakki": "jauhaa jyvistä jauhoja",
   "kuljettaja #occupations/truck_driver": "vie leivät kauppaan",
   "viljelijä #occupations/farmer": "kylvää ja pui rukiin",
   "leipuri #occupations/baker": "tekee taikinan ja paistaa sen",
   "myyjä #occupations/cashier": "panee leivät hyllyyn ja ottaa maksun"
  },
  "ask|Lue ja rastita.": {
   "Miksi leipä paistetaan uunissa?": "Kuumuus kypsentää sen.~Uuni jauhaa siitä jauhoja./Siellä se pysyy kylmänä.",
   "Mitä käy, jos kuljettaja ei tule?": "Kauppa ei saa leipää.~Uuni ei enää lämpene./Ruis lakkaa kasvamasta.",
   "Mitä käy, jos ruis ei kasva pellolla?": "Jauhoja ei saada.~Leipiä tulee enemmän./Mylly jauhaa nopeammin.",
   "Mitä leipuri lisää jauhoihin?": "vettä~olkia/heinää",
   "Miksi viljelijä säästää osan jyvistä?": "Hän kylvää ne ensi vuonna.~Hän antaa ne leipurille leiväksi./Hän vie ne heti kauppaan."
  }
 },
 "G1-751": {
  "match|Mitä saamme eläimeltä? Yhdistä viivalla.": {
   "lammas #farm animals/sheep": "villa",
   "mehiläinen #honungsbi": "hunaja",
   "kana #farm animals/hen": "muna",
   "lehmä #farm animals/cow": "maito"
  },
  "pick|Mikä tulee eläimeltä? Rastita kaksi.": {
   "villa #fi1-om-ull": "kyllä",
   "maito #fi1-op-mjolk": "kyllä",
   "porkkana #vegetables/carrot": "ei",
   "peruna #vegetables/potato": "ei",
   "mansikka #fruits/strawberry": "ei",
   "omena #fruits/apple": "ei",
   "juusto #At the Supermarket/cheese": "kyllä",
   "muna #breakfast/boiled_egg": "kyllä",
   "ruis #roggen": "ei",
   "hunaja #breakfast/honey": "kyllä"
  },
  "tf|Kirjoita O (oikein) tai V (väärin).": {
   "Juusto tehdään maidosta.": "oikein",
   "Lampaan villa kasvaa takaisin.": "oikein",
   "Tipu kuoriutuu munasta.": "oikein",
   "Villapaita tehdään hunajasta.": "väärin",
   "Kana antaa maitoa.": "väärin",
   "Lammas munii munia.": "väärin",
   "Mehiläiset tekevät juustoa.": "väärin",
   "Lampaalla on villaa.": "oikein",
   "Munat kasvavat pellolla.": "väärin",
   "Voi tehdään munista.": "väärin",
   "Lehmä antaa maitoa.": "oikein",
   "Mehiläiset tekevät hunajaa.": "oikein",
   "Lapaset neulotaan villasta.": "oikein",
   "Kukko munii munia.": "väärin",
   "Kana munii munia.": "oikein",
   "Villa saadaan kanasta.": "väärin",
   "Voi tehdään kermasta.": "oikein",
   "Jogurtti tehdään munista.": "väärin",
   "Hunaja tehdään maidosta.": "väärin",
   "Juusto tehdään viljasta.": "väärin",
   "Kananmunasta voi kuoriutua tipu.": "oikein"
  },
  "match|Mitä siitä tehdään? Yhdistä viivalla.": {
   "villa #fi1-om-ull": "lapanen",
   "muna #breakfast/boiled_egg": "munakokkeli",
   "maito #fi1-op-mjolk": "juusto"
  },
  "fill|Mikä eläin se on? Kirjoita nimi.": {
   "Se munii munia:": "kana",
   "Se ammuu ja antaa maitoa:": "lehmä",
   "Siltä saamme villaa:": "lammas",
   "Se tekee hunajaa:": "mehiläinen"
  }
 },
 "G1-954": {
  "sort|Mihin ryhmään ruoka kuuluu? Rastita.": {
   "näkkileipä #fi1-om-knekkebrod": "vilja",
   "porkkana #vegetables/carrot": "kasvis tai hedelmä",
   "sämpylä #fi1-om-grovrundstykke": "vilja",
   "hummus #fi1-om-hummus": "juusto, muna ja muut",
   "kurkku #vegetables/cucumber": "kasvis tai hedelmä",
   "banaani #fruits/banana": "kasvis tai hedelmä",
   "keitetty muna #breakfast/boiled_egg": "juusto, muna ja muut",
   "tomaatti #vegetables/tomato": "kasvis tai hedelmä",
   "puuro #breakfast/oatmeal": "vilja",
   "jogurtti #fi1-oy1-yaourt": "juusto, muna ja muut"
  },
  "ask|Mieti ja rastita.": {
   "Puuro ja banaani. Mikä sopii vielä mukaan?": "lasi maitoa~karkkipussi/toinen banaani",
   "Mikä juoma sopii parhaiten janoon?": "vesi~limsa/mehu",
   "Miksi syöt välipalaa koulun jälkeen?": "Jaksan leikkiä ja tehdä läksyt.~Saan jättää päivällisen aina väliin./Voin nukkua illalla vähemmän.",
   "Porkkana ja keitetty muna. Mitä puuttuu?": "näkkileipä~toinen porkkana/toinen muna",
   "Ruisleipä ja juusto. Mitä puuttuu?": "kurkku~toinen juusto/toinen leipä",
   "Miksi välipala on pienempi kuin lounas?": "Jaksan syödä myös päivällisen.~Keho ei tarvitse illalla ruokaa./Koulussa ei saa syödä enempää.",
   "Välipalalla on omena ja banaani. Mitä puuttuu?": "leipä ja maito~päärynä ja kurkku/pelkkä karkki",
   "Välipalalla on näkkileipä ja juusto. Mitä lisäät?": "tomaatin~toisen juuston/keksin",
   "Välipalalla on jogurtti ja marjoja. Mitä lisäät?": "leivän~maidon/jäätelön",
   "Syöt välipalaksi vain karkkia. Mitä tapahtuu?": "Minulla on pian taas nälkä.~Jaksan hyvin koko illan./Hampaani vahvistuvat."
  }
 },
 "G1-834": {
  "pick|Eetu on allerginen maidolle. Mitä Eetu ei saa syödä tai juoda? Rastita kaksi.": {
   "jogurtti #fi1-oy1-yaourt": "kyllä",
   "maito #fi1-op-mjolk": "kyllä",
   "kurkku #vegetables/cucumber": "ei",
   "omena #fruits/apple": "ei",
   "porkkana #vegetables/carrot": "ei",
   "juusto #At the Supermarket/cheese": "kyllä",
   "peruna #vegetables/potato": "ei",
   "banaani #fruits/banana": "ei",
   "päärynä #fruits/pear": "ei"
  },
  "tf|Onko se viisasta, kun jollakin on allergia? Ympyröi kyllä tai ei.": {
   "Pesemme kädet ruoan jälkeen. #fi1-sk-tvatta": "kyllä",
   "Kerromme aikuiselle. #fi1-sk-berattar": "kyllä",
   "Syömme samalla lusikalla. #fi1-sk-delasked": "ei",
   "Nauramme toisen ruoalle. #fi1-sm-nauraaruoalle": "ei",
   "Yskimme ruoan päälle. #fi1-sk-hostut": "ei",
   "Juomme samasta lasista. #fi1-sk-delaglas": "ei",
   "Syömme kukin omaa ruokaa. #fi1-sp-lunch": "kyllä",
   "Kysymme, mitä kaikki voivat syödä. #fi1-sk-fraga": "kyllä"
  },
  "pick|Aino on allerginen munalle. Mitä Aino ei saa syödä tai juoda? Rastita kaksi.": {
   "peruna #vegetables/potato": "ei",
   "banaani #fruits/banana": "ei",
   "munakokkeli #fi1-om-eggerore": "kyllä",
   "keitetty muna #breakfast/boiled_egg": "kyllä",
   "paistettu muna #breakfast/fried_egg": "kyllä",
   "päärynä #fruits/pear": "ei",
   "kurkku #vegetables/cucumber": "ei",
   "porkkana #vegetables/carrot": "ei",
   "omena #fruits/apple": "ei"
  },
  "pick|Amir on allerginen pähkinöille. Mitä Amir ei saa syödä tai juoda? Rastita kaksi.": {
   "pähkinäsekoitus #fi1-om-notteblanding": "kyllä",
   "banaani #fruits/banana": "ei",
   "kurkku #vegetables/cucumber": "ei",
   "saksanpähkinät #walnuesse": "kyllä",
   "peruna #vegetables/potato": "ei",
   "porkkana #vegetables/carrot": "ei",
   "pähkinät #notter": "kyllä",
   "omena #fruits/apple": "ei",
   "päärynä #fruits/pear": "ei"
  },
  "pick|Sofia on allerginen kalalle. Mitä Sofia ei saa syödä tai juoda? Rastita kaksi.": {
   "porkkana #vegetables/carrot": "ei",
   "kalapihvit #fi1-om-fiskekaker": "kyllä",
   "turska #torsk": "kyllä",
   "päärynä #fruits/pear": "ei",
   "silakka #silakka": "kyllä",
   "peruna #vegetables/potato": "ei",
   "omena #fruits/apple": "ei",
   "kurkku #vegetables/cucumber": "ei",
   "banaani #fruits/banana": "ei"
  },
  "pick|Onni on allerginen vehnälle. Mitä Onni ei saa syödä tai juoda? Rastita kaksi.": {
   "vehnäleipä #bakery/bread": "kyllä",
   "banaani #fruits/banana": "ei",
   "vehnäpulla #bakery/bun": "kyllä",
   "päärynä #fruits/pear": "ei",
   "kurkku #vegetables/cucumber": "ei",
   "peruna #vegetables/potato": "ei",
   "vehnäpasta #At the Supermarket/pasta": "kyllä",
   "porkkana #vegetables/carrot": "ei",
   "omena #fruits/apple": "ei"
  },
  "pick|Eetu on allerginen maidolle. Mitä Eetu ei saa syödä tai juoda? Rastita kolme.": {
   "maito #fi1-op-mjolk": "kyllä",
   "kurkku #vegetables/cucumber": "ei",
   "päärynä #fruits/pear": "ei",
   "jogurtti #fi1-oy1-yaourt": "kyllä",
   "porkkana #vegetables/carrot": "ei",
   "juusto #At the Supermarket/cheese": "kyllä",
   "omena #fruits/apple": "ei",
   "peruna #vegetables/potato": "ei",
   "banaani #fruits/banana": "ei"
  },
  "ask|Mieti ja rastita.": {
   "Sinulla on syntymäpäivä. Mitä kysyt aikuiselta?": "Mitä kaikki voivat syödä?~Kuka saa eniten kakkua?/Kuka leikkaa kakun?",
   "Eetu muuttuu punaiseksi ja yskii ruoan jälkeen. Mitä teet?": "Haen heti aikuisen.~Odotan tunnin loppuun asti./Pyydän kaikkia olemaan hiljaa.",
   "Mikä on totta allergiasta?": "Kukaan ei valitse sitä itse.~Se tarttuu kaverista./Se menee ohi, kun syö enemmän.",
   "Kaveri haluaa vaihtaa ruokaa kanssasi. Mitä sanot?": "Syödään molemmat omia eväitä.~Ota vain kaikki./Vaihdetaan, mutta ei kerrota kenellekään.",
   "Amir muuttuu punaiseksi ja yskii ruoan jälkeen. Mitä teet?": "Haen heti aikuisen.~Odotan tunnin loppuun asti./Pyydän kaikkia olemaan hiljaa.",
   "Aino muuttuu punaiseksi ja yskii ruoan jälkeen. Mitä teet?": "Haen heti aikuisen.~Odotan tunnin loppuun asti./Pyydän kaikkia olemaan hiljaa.",
   "Sofia muuttuu punaiseksi ja yskii ruoan jälkeen. Mitä teet?": "Haen heti aikuisen.~Odotan tunnin loppuun asti./Pyydän kaikkia olemaan hiljaa.",
   "Onni muuttuu punaiseksi ja yskii ruoan jälkeen. Mitä teet?": "Haen heti aikuisen.~Odotan tunnin loppuun asti./Pyydän kaikkia olemaan hiljaa.",
   "Mistä huomaat, että kaveri tarvitsee apua?": "Hänen on vaikea hengittää.~Hän syö omia eväitään./Hän pyytää lisää vettä.",
   "Et tiedä, sopiiko keksi kaverille. Mitä teet?": "Kysyn aikuiselta ensin.~Annan maistaa pienen palan./Sanon, että se sopii varmasti.",
   "Kaveri ei voi syödä kakkua juhlassa. Mikä on mukavaa?": "Hänelle on oma herkku.~Hän katsoo, kun muut syövät./Hän lähtee kotiin ennen muita.",
   "Miksi pesemme pöydän ruoan jälkeen?": "Pienikin muru voi olla vaarallinen.~Pöytä kuluu muuten nopeammin./Ruoka loppuu muuten nopeammin.",
   "Miksi luemme pakkauksesta, mitä ruoassa on?": "Jokin aine voi tehdä kaverin sairaaksi.~Siinä neuvotaan, missä pöydässä syödään./Siinä kerrotaan, miltä ruoka maistuu."
  },
  "pick|Aino on allerginen munalle. Mitä Aino ei saa syödä tai juoda? Rastita kolme.": {
   "omena #fruits/apple": "ei",
   "munakokkeli #fi1-om-eggerore": "kyllä",
   "paistettu muna #breakfast/fried_egg": "kyllä",
   "peruna #vegetables/potato": "ei",
   "keitetty muna #breakfast/boiled_egg": "kyllä",
   "banaani #fruits/banana": "ei",
   "porkkana #vegetables/carrot": "ei",
   "päärynä #fruits/pear": "ei",
   "kurkku #vegetables/cucumber": "ei"
  },
  "pick|Amir on allerginen pähkinöille. Mitä Amir ei saa syödä tai juoda? Rastita kolme.": {
   "saksanpähkinät #walnuesse": "kyllä",
   "porkkana #vegetables/carrot": "ei",
   "päärynä #fruits/pear": "ei",
   "pähkinäsekoitus #fi1-om-notteblanding": "kyllä",
   "pähkinät #notter": "kyllä",
   "banaani #fruits/banana": "ei",
   "kurkku #vegetables/cucumber": "ei",
   "omena #fruits/apple": "ei",
   "peruna #vegetables/potato": "ei"
  },
  "pick|Sofia on allerginen kalalle. Mitä Sofia ei saa syödä tai juoda? Rastita kolme.": {
   "omena #fruits/apple": "ei",
   "kalapihvit #fi1-om-fiskekaker": "kyllä",
   "silakka #silakka": "kyllä",
   "kurkku #vegetables/cucumber": "ei",
   "peruna #vegetables/potato": "ei",
   "turska #torsk": "kyllä",
   "porkkana #vegetables/carrot": "ei",
   "banaani #fruits/banana": "ei",
   "päärynä #fruits/pear": "ei"
  },
  "pick|Onni on allerginen vehnälle. Mitä Onni ei saa syödä tai juoda? Rastita kolme.": {
   "vehnäpulla #bakery/bun": "kyllä",
   "kurkku #vegetables/cucumber": "ei",
   "banaani #fruits/banana": "ei",
   "peruna #vegetables/potato": "ei",
   "vehnäpasta #At the Supermarket/pasta": "kyllä",
   "vehnäleipä #bakery/bread": "kyllä",
   "päärynä #fruits/pear": "ei",
   "omena #fruits/apple": "ei",
   "porkkana #vegetables/carrot": "ei"
  },
  "tf|Eetu on allerginen maidolle. Voiko hän syödä tämän? Ympyröi kyllä tai ei.": {
   "Kasviskeitto: peruna, porkkana, vesi": "kyllä",
   "Perunamuusi: peruna, maito, voi": "ei",
   "Kalakeitto: kala, peruna, maito": "ei",
   "Lettu: maito, muna, vehnäjauho": "ei",
   "Munakas: muna, maito, kinkku": "ei",
   "Riisipuuro: riisi, vesi, suola": "kyllä",
   "Raaste: porkkana, omena": "kyllä",
   "Kalapulla: kala, peruna, sipuli": "kyllä",
   "Mysli: kaura, pähkinä, rusina": "kyllä",
   "Retkisekoitus: pähkinä, rusina, omena": "kyllä",
   "Marjakiisseli: marjat, vesi, sokeri": "kyllä"
  },
  "tf|Aino on allerginen munalle. Voiko hän syödä tämän? Ympyröi kyllä tai ei.": {
   "Kalapuikko: kala, vehnäjauho, muna": "ei",
   "Riisipuuro: riisi, vesi, suola": "kyllä",
   "Kalapulla: kala, peruna, sipuli": "kyllä",
   "Marjakiisseli: marjat, vesi, sokeri": "kyllä",
   "Retkisekoitus: pähkinä, rusina, omena": "kyllä",
   "Lettu: maito, muna, vehnäjauho": "ei",
   "Munakas: muna, maito, kinkku": "ei",
   "Kasviskeitto: peruna, porkkana, vesi": "kyllä",
   "Raaste: porkkana, omena": "kyllä",
   "Perunamuusi: peruna, maito, voi": "kyllä",
   "Mysli: kaura, pähkinä, rusina": "kyllä"
  },
  "tf|Amir on allerginen pähkinöille. Voiko hän syödä tämän? Ympyröi kyllä tai ei.": {
   "Marjakiisseli: marjat, vesi, sokeri": "kyllä",
   "Mysli: kaura, pähkinä, rusina": "ei",
   "Riisipuuro: riisi, vesi, suola": "kyllä",
   "Kalapulla: kala, peruna, sipuli": "kyllä",
   "Pähkinäkeksi: pähkinä, vehnäjauho, sokeri": "ei",
   "Raaste: porkkana, omena": "kyllä",
   "Kasviskeitto: peruna, porkkana, vesi": "kyllä",
   "Retkisekoitus: pähkinä, rusina, omena": "ei",
   "Perunamuusi: peruna, maito, voi": "kyllä"
  },
  "tf|Sofia on allerginen kalalle. Voiko hän syödä tämän? Ympyröi kyllä tai ei.": {
   "Kalapuikko: kala, vehnäjauho, muna": "ei",
   "Kasviskeitto: peruna, porkkana, vesi": "kyllä",
   "Kalakeitto: kala, peruna, maito": "ei",
   "Kalapulla: kala, peruna, sipuli": "ei",
   "Raaste: porkkana, omena": "kyllä",
   "Perunamuusi: peruna, maito, voi": "kyllä",
   "Mysli: kaura, pähkinä, rusina": "kyllä",
   "Riisipuuro: riisi, vesi, suola": "kyllä",
   "Marjakiisseli: marjat, vesi, sokeri": "kyllä",
   "Retkisekoitus: pähkinä, rusina, omena": "kyllä"
  },
  "tf|Onni on allerginen vehnälle. Voiko hän syödä tämän? Ympyröi kyllä tai ei.": {
   "Perunamuusi: peruna, maito, voi": "kyllä",
   "Kalapulla: kala, peruna, sipuli": "kyllä",
   "Retkisekoitus: pähkinä, rusina, omena": "kyllä",
   "Pähkinäkeksi: pähkinä, vehnäjauho, sokeri": "ei",
   "Lettu: maito, muna, vehnäjauho": "ei",
   "Kasviskeitto: peruna, porkkana, vesi": "kyllä",
   "Kalapuikko: kala, vehnäjauho, muna": "ei",
   "Raaste: porkkana, omena": "kyllä",
   "Marjakiisseli: marjat, vesi, sokeri": "kyllä",
   "Mysli: kaura, pähkinä, rusina": "kyllä",
   "Riisipuuro: riisi, vesi, suola": "kyllä"
  }
 },
 "G1-758": {
  "pick|Kuka näkyy pimeässä hyvin? Rastita kaksi.": {
   "heijastinliivi #fi1-sm-valo_liivi": "kyllä",
   "tummat vaatteet #fi1-sm-valo_tumma": "ei",
   "heijastin #fi1-sm-valo_heijastin": "kyllä"
  },
  "ask|Lue ja rastita.": {
   "Heijastin on aivan naarmuinen. Mitä teet?": "Pyydän uuden.~Panen sen taskuun./Käännän sen piiloon.",
   "Missä heijastin on hyvä?": "polven korkeudella~taskun pohjalla/repun sisällä",
   "Milloin heijastin auttaa eniten?": "pimeällä~keskipäivällä/auringossa",
   "Miksi käytät heijastinta?": "Kuljettaja näkee minut.~Näen itse paremmin./Pysyn sillä lämpimänä."
  },
  "pick|Missä heijastin näkyy? Rastita kaksi.": {
   "takin hihassa #clothing/coat": "kyllä",
   "laatikossa #fi1-op-lada": "ei",
   "repun kyljessä #fi1-ow-ryggsack": "kyllä",
   "taskun sisällä #fi1-om-taskuheijastin": "ei"
  },
  "pick|Mitkä loistavat auton valossa? Rastita kaksi.": {
   "heijastinliivi #fi1-sm-valo_liivi": "kyllä",
   "villahuivi #winter/scarf": "ei",
   "lapaset #winter/mittens": "ei",
   "heijastin #refleks": "kyllä"
  },
  "tf|Kirjoita O (oikein) tai V (väärin).": {
   "Heijastin loistaa, kun auton valo osuu siihen.": "oikein",
   "Vain pienet lapset tarvitsevat heijastimen.": "väärin",
   "Myös aikuinen tarvitsee heijastimen.": "oikein",
   "Kuljettaja näkee mustan takin parhaiten.": "väärin",
   "Heijastin auttaa eniten keskipäivällä.": "väärin",
   "Taskussa oleva heijastin toimii hyvin.": "väärin",
   "Pyörässä pitää olla valo pimeällä.": "oikein",
   "Heijastin loistaa myös laatikossa.": "väärin",
   "Heijastin on hyvä polven korkeudella.": "oikein",
   "Heijastimia on hyvä olla molemmilla puolilla.": "oikein",
   "Naarmuinen heijastin kannattaa vaihtaa uuteen.": "oikein",
   "Likaisen heijastimen voi pyyhkiä puhtaaksi.": "oikein",
   "Kun minä näen auton, kuljettaja näkee aina minut.": "väärin",
   "Heijastin tekee itse valoa kuin lamppu.": "väärin",
   "Takin alla oleva heijastin näkyy hyvin.": "väärin",
   "Heijastinta tarvitaan pimeällä talvella mutta ei syksyllä.": "väärin",
   "Katuvalojen alla heijastin on silti hyödyksi.": "oikein",
   "Kuljettaja näkee heijastimen paljon aiemmin kuin tumman takin.": "oikein",
   "Heijastin toimii vain, jos siihen osuu valo.": "oikein",
   "Valkoinen pipo loistaa yhtä hyvin kuin heijastin.": "väärin"
  }
 },
 "G1-629": {
  "sort|Näetkö, mitä laatikossa on? Rastita.": {
   "Laatikossa palaa taskulamppu. #camping/flashlight": "näen",
   "Luukku on kiinni. #fi1-sw-lada0": "en näe",
   "Laatikkoon tulee lampun valoa. #lampa": "näen",
   "Kaikki reiät on teipattu kiinni. #fi1-op-lada": "en näe",
   "Laatikko on pimeässä kaapissa. #fi1-ow-dorr": "en näe",
   "Luukku on auki. #fi1-sw-lada1": "näen"
  },
  "tf|Kirjoita O (oikein) tai V (väärin).": {
   "Kissakin tarvitsee vähän valoa.": "oikein",
   "Tarvitsen valoa, jotta näen.": "oikein",
   "Päivällä valo tulee auringosta.": "oikein",
   "Peili tekee itse valoa.": "väärin",
   "Näen aivan pimeässä, kun odotan kauan.": "väärin",
   "Silmistä lähtee valoa kuin lampusta.": "väärin",
   "Aivan pimeässä näen värit hyvin.": "väärin",
   "Taskulamppu auttaa näkemään.": "oikein"
  }
 },
 "G1-630": {
  "tf|Pääseekö valo läpi? Ympyröi kyllä tai ei.": {
   "suojalasit #fi1-ox2-skyddsglas": "kyllä",
   "kivi #fi1-ow-sten": "ei",
   "puhdas ikkuna #around the house/window": "kyllä",
   "tyhjä lasi #glas": "kyllä",
   "lauta #fi1-ox2-planka": "ei",
   "uimalasit #accessories/goggles": "kyllä",
   "paksu kirja #classroom/book": "ei",
   "puinen ovi #fi1-ow-dorr": "ei"
  },
  "ask|Mikä on oikein? Rastita.": {
   "Lyhdyn valo näkyy vähän paperin läpi. Millainen paperi on?": "ohut~paksu/musta",
   "Haluat pimeän huoneen yöksi. Mikä sopii ikkunaan?": "paksu verho~kirkas muovi/ohut lasi",
   "Valo ei pääse esineen läpi. Mitä esineen taakse tulee?": "varjo~sateenkaari/kaiku",
   "Miksi ikkuna tehdään lasista?": "Valo pääsee sisään.~Huone pysyy silloin pimeänä./Ikkunasta tulee painava.",
   "Panet kolme ohutta paperia päällekkäin. Mitä valolle tapahtuu?": "Sitä pääsee läpi vähemmän.~Sitä pääsee läpi enemmän./Valolle ei tapahdu mitään.",
   "Miksi aurinkolasit ovat tummat?": "Ne päästävät läpi vähemmän valoa.~Ne lämmittävät silmiä talvella./Ne lisäävät auringon valoa.",
   "Miksi mehulasin läpi ei näe kunnolla?": "Mehu päästää läpi vain vähän valoa.~Lasi on kylmempi kuin mehu./Mehu liikkuu lasissa koko ajan.",
   "Haluat nähdä, mitä purkissa on. Millainen purkki sopii?": "lasinen~metallinen/puinen",
   "Teet varjoteatteria. Mistä teet hahmon?": "pahvista~kirkkaasta muovista/lasista"
  }
 },
 "G2-689": {
  "tf|Onko varjo oikeassa paikassa? Ympyröi kyllä tai ei.": {
   "Katso puun varjoa. #fi1-sm-sk_tre_h": "kyllä",
   "Katso lapsen varjoa. #fi1-sm-skf_barn_v": "ei",
   "Katso puun varjoa. #fi1-sm-skf_tre_h": "ei",
   "Katso kiven varjoa. #fi1-sm-skf_stein_h": "ei",
   "Katso kiven varjoa. #fi1-sm-skf_stein_v": "ei",
   "Katso lapsen varjoa. #fi1-sm-sk_barn_v": "kyllä",
   "Katso kiven varjoa. #fi1-sm-sk_stein_v": "kyllä",
   "Katso puun varjoa. #fi1-sm-sk_tre_v": "kyllä",
   "Katso kiven varjoa. #fi1-sm-sk_stein_h": "kyllä",
   "Katso puun varjoa. #fi1-sm-skf_tre_v": "ei",
   "Katso lapsen varjoa. #fi1-sm-skf_barn_h": "ei",
   "Katso lapsen varjoa. #fi1-sm-sk_barn_h": "kyllä"
  },
  "ask|Mieti ja rastita.": {
   "Milloin varjosi on pitkä?": "kun aurinko on matalalla~kun aurinko on laskenut/kun aurinko on pilven takana",
   "On aivan pimeää. Missä varjo on?": "Varjoa ei ole.~seinällä oven vieressä/katossa lampun alla",
   "Aurinko on selkäsi takana. Missä varjosi on?": "edessäni~selkäni takana/pääni päällä",
   "Nalle siirtyy lähemmäs lamppua. Mitä varjolle tapahtuu?": "Se suurenee.~Se häviää./Se pysyy samana."
  },
  "fill|Kirjoita puuttuva sana.": {
   "Valo tulee tästä. Se on #sol": "aurinko",
   "Kiven taakse syntyy #fi1-sm-sk_stein_v": "varjo",
   "Valon pysäyttää #fi1-ow-sten": "kivi"
  }
 },
 "G1-636": {
  "sort|Milloin sen näkee parhaiten? Rastita.": {
   "sateenkaari #fi1-ow-regnbage": "päivällä",
   "aurinko #fi1-ow-dagsol": "päivällä",
   "sininen taivas #fi1-ow-blahimmel": "päivällä",
   "Otava #fi1-ow-karlavagnen": "yöllä",
   "tähdet #fi1-ow-stjarnorna": "yöllä",
   "tähdenlento #fi1-ow-stjarnfall": "yöllä",
   "revontulet #fi1-ow-norrsken": "yöllä"
  },
  "tf|Kirjoita O (oikein) tai V (väärin).": {
   "Aurinko on tähti.": "oikein",
   "Kuu on tähti.": "väärin",
   "Kuu voi näkyä myös päivällä.": "oikein",
   "Tähdet sammuvat aamulla.": "väärin",
   "Revontulia näkee vain pimeällä.": "oikein",
   "Kuu on suurempi kuin aurinko.": "väärin",
   "Aurinko on paljon suurempi kuin maapallo.": "oikein",
   "Revontulet ovat loistavia pilviä.": "väärin",
   "Otavassa on seitsemän kirkasta tähteä.": "oikein",
   "Kuu näyttää joka yö samanlaiselta.": "väärin",
   "Otavan näkee parhaiten keskellä päivää.": "väärin",
   "Lapissa näkee revontulia useammin kuin Helsingissä.": "oikein",
   "Tähdet ovat taivaalla myös päivällä.": "oikein",
   "Aurinko sammuu illalla.": "väärin",
   "Kuu loistaa, koska aurinko valaisee sitä.": "oikein",
   "Tähdet näyttävät pieniltä, koska ne ovat kaukana.": "oikein",
   "Kuu on lähempänä aurinkoa kuin maapalloa.": "väärin",
   "Tähdet näkyvät parhaiten kaupungin valoissa.": "väärin"
  }
 },
 "G1-637": {
  "ask|Katso rivejä ja rastita.": {
   "Montako tuntia on koko vuorokaudessa?": "24 tuntia~12 tuntia/20 tuntia",
   "Missä aurinko ei laske lainkaan kesäkuussa?": "Utsjoella~ei kummassakaan/Helsingissä",
   "Milloin Helsingissä on enemmän valoisia tunteja kuin joulukuussa?": "kesäkuussa~ei koskaan/jouluaattona",
   "Missä aurinko ei nouse lainkaan joulukuussa?": "Utsjoella~Helsingissä/ei kummassakaan"
  }
 },
 "G1-777": {
  "ask|Seuraa keltaista reittiä. Rastita.": {
   "Missä kohdassa ylität tien?": "suojatiellä~mutkassa/autojen välissä"
  }
 },
 "G1-767": {
  "tf|Onko se turvallista? Ympyröi kyllä tai ei.": {
   "Ylitän tien suojatiellä. #fi1-sm-kryssfelt": "kyllä",
   "Kuljen siltaa pitkin. #fi1-sm-kryssbru": "kyllä",
   "Kävelen, kun valo on vihreä. #fi1-sy6-tv-passagevert": "kyllä",
   "Oikaisen junaradan yli. #fi1-sm-krysstog": "ei",
   "Ylitän tien mutkassa. #fi1-sm-krysssving": "ei",
   "Ylitän tien autojen välistä. #fi1-sm-kryssbiler": "ei"
  },
  "ask|Mikä on viisasta? Rastita.": {
   "Auto on pysähtynyt suojatien eteen. Mitä teet?": "Katson vielä molempiin suuntiin.~Juoksen yli katsomatta./Katson puhelinta ja kävelen.",
   "Tulet bussista ja haluat ylittää tien. Mitä teet?": "Odotan, että bussi lähtee.~Kävelen yli bussin edestä./Juoksen yli bussin takaa.",
   "Tiellä ei ole jalkakäytävää. Missä kävelet?": "tien reunassa~keskellä tietä/autojen välissä",
   "Valo muuttuu vihreäksi, mutta auto tulee yhä. Mitä teet?": "Odotan, että auto pysähtyy.~Kävelen, koska valo on vihreä./Vilkutan ja juoksen.",
   "Pallo vierii tielle. Mitä teet?": "Pyydän aikuista apuun.~Juoksen pallon perään./Huudan autoja pysähtymään.",
   "Lumikasa peittää näkymän tielle. Mitä teet?": "Siirryn paikkaan, josta näen.~Hyppään kasan yli tielle./Kurkotan kasan takaa tielle."
  }
 },
 "G1-950": {
  "match|Kuka tulee auttamaan? Yhdistä viivalla.": {
   "Joku murtautuu taloon. #fi1-sm-innbrudd": "poliisi",
   "Joku makaa maassa eikä herää. #fi1-sk-medvetslos": "ambulanssi",
   "Talo palaa. #fi1-sm-huset_brenner": "paloauto"
  },
  "tf|Soitanko heti 112? Ympyröi kyllä tai ei.": {
   "Joku makaa maassa eikä herää. #fi1-sk-medvetslos": "kyllä",
   "Kaadoin maidon. #fi1-sy6-laitrenverse": "ei",
   "Lapaseni on kadonnut. #fi1-om-votteborte": "ei",
   "Polveeni tuli naarmu. #fi1-ow-skrubbsar": "ei",
   "Kynäni on hukassa. #fi1-om-blyanttrill": "ei",
   "Talo palaa. #fi1-sm-huset_brenner": "kyllä",
   "Joku murtautuu taloon. #fi1-sm-innbrudd": "kyllä",
   "Joku on pudonnut jäihin. #fi1-sk-isvak": "kyllä"
  },
  "ask|Mitä teet puhelimessa? Rastita.": {
   "Milloin voit lopettaa puhelun?": "kun saan luvan~kun joku vastaa/kun olen sanonut nimeni",
   "Mitä kerrot ensin?": "mitä on tapahtunut~minkä ikäinen olet/kuka on opettajasi",
   "Soitit vahingossa numeroon 112. Mitä teet?": "Sanon, että soitin vahingossa.~Lopetan puhelun heti./Olen aivan hiljaa.",
   "Et tiedä osoitetta. Mitä teet?": "Kerron, mitä näen ympärilläni.~Lopetan puhelun heti./Sanon jonkin osoitteen, jonka keksin."
  }
 },
 "G1-835": {
  "tf|Voiko se auttaa, kun jännittää? Ympyröi kyllä tai ei.": {
   "Teen sen kaverin kanssa. #fi1-sk-b5": "kyllä",
   "Hengitän rauhassa. #fi1-sk-andas": "kyllä",
   "Piilotan toisen tavarat. #fi1-sy6-sol-cache": "ei",
   "Kerron aikuiselle. #fi1-sk-berattar": "kyllä",
   "Lyön jotakuta. #fi1-sk-slar": "ei",
   "Pyydän halauksen. #fi1-sk-kram": "kyllä",
   "Nauran sille, jota jännittää. #fi1-sk-skrattar": "ei",
   "Lepään hetken. #fi1-sp-vilar": "kyllä"
  },
  "ask|Mikä voi auttaa? Rastita.": {
   "Pekkaa jännittää puhua luokan edessä. Mikä voi auttaa?": "harjoitella ensin kaverille~puhua niin nopeasti kuin pystyy/nauraa muille",
   "Huomaat, että kaveria jännittää. Mitä voit sanoa?": "Mennään yhdessä.~Älä ole vauva./Pidä nyt kiirettä!",
   "Sama huoli painaa vatsassa joka päivä. Mitä teet?": "Kerron siitä aikuiselle.~Odotan, että unohdan sen./Pidän sen salassa kaikilta.",
   "Saako koululaista jännittää?": "Kyllä, kaikkia jännittää joskus.~Ei, vain vauvoja jännittää./Ei, silloin pitää lähteä kotiin.",
   "Lauraa jännittää uiminen. Mitä hän voi tehdä?": "kertoa opettajalle~mennä uimaan yksin/olla kertomatta kenellekään"
  }
 },
 "G1-838": {
  "tf|Onko kaikilla hauskaa? Ympyröi kyllä tai ei.": {
   "Lapset keinuvat vuorotellen. #fi1-sk-b6": "kyllä",
   "Yhdelle nauretaan joka päivä. #fi1-sk-skrattar": "ei",
   "Yksi ei pääse koskaan mukaan. #fi1-sk-ensam": "ei",
   "Yhtä tönitään yhä uudelleen. #fi1-sk-knuffar": "ei",
   "Lapset rakentavat yhdessä. #fi1-sk-bygger": "kyllä",
   "Lapset leikkivät keinulla yhdessä. #fi1-sk-b5": "kyllä",
   "Kaikki otetaan mukaan. #fi1-sk-bjuder": "kyllä"
  },
  "tf|Onko se leikkiä vai pitääkö sen loppua? Rastita.": {
   "Lapset juoksevat kilpaa, ja kaikki nauravat.": "leikkiä",
   "Iidan pipo piilotetaan joka päivä.": "pitää loppua",
   "Leo sanoo seis, ja leikki loppuu heti.": "leikkiä",
   "Muut pääsevät aina mukaan, mutta Aatu ei koskaan.": "pitää loppua",
   "Lapset rakentavat majaa, ja kaikki ovat mukana.": "leikkiä",
   "Emmalle sanotaan rumasti koko viikon.": "pitää loppua",
   "Leo sanoo seis, mutta häntä tönitään taas.": "pitää loppua",
   "Lapset leikkivät hippaa, ja kiinniottaja vaihtuu.": "leikkiä",
   "Aatu hävisi pelin. Muut kysyvät: ”Pelataanko uudelleen?”": "leikkiä",
   "Kaveri kutittaa. Hän lopettaa, kun sanon ei.": "leikkiä",
   "Viestiryhmässä pilkataan Iidaa viikosta toiseen.": "pitää loppua",
   "Leikissä sama lapsi on aina se, jota lyödään.": "pitää loppua",
   "Leon reppu heitetään taas lumeen. Muut nauravat.": "pitää loppua",
   "Lapset heittelevät lunta, ja jokainen haluaa olla mukana.": "leikkiä",
   "Lapset esittävät leijonia. Jokainen saa karjua vuorollaan.": "leikkiä",
   "Muut lähtevät karkuun heti, kun Elias tulee.": "pitää loppua"
  },
  "ask|Mikä on oikein? Rastita.": {
   "Onko kiusaamisesta kertominen kantelua?": "Ei, se on auttamista.~Kyllä, asia pitää hoitaa yksin./Kyllä, jos on 1. luokalla.",
   "Kerroit, mutta kiusaaminen jatkuu. Mitä teet?": "Kerron uudelleen tai toiselle aikuiselle.~En enää kerro kenellekään mitään./Jään pois koulusta.",
   "Näet, että jotakuta kiusataan. Mitä teet?": "Haen aikuisen.~Katson muualle ja kävelen pois./Nauran muiden mukana.",
   "Lasta kiusataan yhä uudelleen. Mikä on totta?": "Se ei ole hänen syynsä.~Hänen pitää vain kestää se./Se loppuu, kun hän on hiljaa.",
   "Kiusaaja sanoo: ”Se oli vain leikkiä.” Mistä tiedät, onko se totta?": "Leikissä kaikilla on hauskaa.~Leikissä juostaan kovaa./Leikissä yksi päättää kaikesta.",
   "Kuka on vastuussa siitä, että kiusaaminen loppuu?": "koulun aikuiset~kiusattu lapsi/lapsen kaverit",
   "Miten voit auttaa, vaikka et uskalla sanoa seis?": "Haen aikuisen paikalle.~Katson, mitä sitten tapahtuu./Lähden heti kotiin.",
   "Mikä erottaa kiusaamisen riidasta?": "Se toistuu, ja toisen on vaikea puolustautua.~Siinä puhutaan kovemmalla äänellä kuin riidassa./Siinä on mukana aina monta lasta.",
   "Kiusattu pyytää, ettet kerro. Mitä teet?": "Kerron silti aikuiselle.~Lupaan olla hiljaa./Kerron siitä kiusaajalle."
  }
 },
 "G1-953": {
  "sort|Onko se uimapuvun tai uimahousujen alla? Ympyröi kyllä tai ei.": {
   "pippeli": "kyllä",
   "pimppi": "kyllä",
   "polvi": "ei",
   "kyynärpää": "ei",
   "nenä": "ei",
   "käsi": "ei",
   "peppu": "kyllä"
  },
  "tf|Onko se oikein? Ympyröi kyllä tai ei.": {
   "Haluat itse halata mummia. #situation-oma-umarmung": "kyllä",
   "Aikuinen halaa, vaikka et halua. #fi1-sm-eihalausta": "ei",
   "Joku kutittaa, vaikka sanot seis. #fi1-sk-kittlanej": "ei",
   "Vilkutat, kun et halua halata. #fi1-sk-vinkja": "kyllä",
   "Te molemmat haluatte läpsäistä ylävitoset. #fi1-sk-high": "kyllä",
   "Sinua pyydetään pitämään paha salaisuus. #situation-geheimnis": "ei",
   "Haluat olla vessassa yksin. #fi1-sm-doalene": "kyllä"
  },
  "ask|Mitä voit sanoa tai tehdä? Rastita.": {
   "Joku haluaa koskea uimapuvun alle. Mitä teet?": "Sanon ei, lähden pois ja kerron aikuiselle.~Olen aivan hiljaa ja odotan./En kerro siitä kenellekään.",
   "Sinulla on paha salaisuus. Mitä teet?": "Kerron sen aikuiselle.~Pidän sen aina itselläni./En ajattele sitä enää.",
   "Kaveri sanoo leikissä seis. Mitä teet?": "Lopetan heti.~Jatkan vielä vähän./Nauran ja kutitan lisää.",
   "Täti haluaa halata, mutta sinä et halua. Mitä voit tehdä?": "Sanon: ”Ei kiitos.”~Minun on pakko halata./Voin tönäistä tätiä kovaa.",
   "Milloin lääkäri saa tutkia peppusi?": "kun olen kipeä ja tuttu aikuinen on mukana~kun siitä ei saa kertoa kotona kenellekään/aina, kun lääkäri vain itse haluaa",
   "Kerroit, mutta aikuinen ei kuunnellut. Mitä teet?": "Kerron toiselle aikuiselle.~En kerro siitä enää koskaan./Uskon, että se oli minun syyni.",
   "Miten tunnet hyvän salaisuuden?": "Siitä tulee iloinen olo, ja se kerrotaan pian.~Se painaa vatsassa koko viikon ajan./Siitä ei saa puhua koskaan kenellekään.",
   "Kuka päättää, saako sinua halata?": "minä itse~se, joka haluaa halata/se, joka on vanhin"
  }
 },
 "G1-651": {
  "ask|Mitä teet? Rastita.": {
   "Aikuisella ei ole aikaa kuunnella. Mitä teet?": "Kerron toiselle aikuiselle.~En enää kerro./Odotan, että asia unohtuu itsestään.",
   "Vieras aikuinen pyytää sinut autoonsa. Mitä teet?": "Sanon ei ja lähden pois.~Menen katsomaan autoa./Kerron, missä asun.",
   "Et uskalla sanoa asiaa ääneen. Mitä voit tehdä?": "Piirrän tai kirjoitan sen.~Voin odottaa, että unohdan sen./Minun pitää selvitä yksin.",
   "Mitä voit tehdä, jos jokin kotona pelottaa?": "kertoa koulun aikuiselle~ajatella, että se on minun syyni/pitää se salassa kaikilta",
   "Kaveri kertoo, että häntä pelottaa. Mitä teet?": "Menemme yhdessä aikuisen luo.~Nauran hänelle./Kerron siitä koko luokalle.",
   "Joku pyytää sinua pitämään pahan salaisuuden. Mitä teet?": "Kerron sen aikuiselle.~Olen hiljaa./Lupaan olla kertomatta.",
   "Soitat numeroon 116 111. Miten aloitat?": "Kerron, mikä minua pelottaa.~Lopetan puhelun saman tien./Sanon, että soitin väärin.",
   "Aikuinen tekee väärin ja sanoo: ”Tämä on sinun syysi.” Mikä on totta?": "Se ei ole minun syyni.~Minun pitää korjata asia yksin./En saa puhua asiasta.",
   "Miksi paha salaisuus kannattaa kertoa?": "Aikuinen voi silloin auttaa.~Kaikki saavat silloin tietää siitä./Kukaan ei usko sitä.",
   "Mikä on hyvä salaisuus?": "äidin syntymäpäivälahja~asia, joka itkettää/asia, jota en uskalla kertoa",
   "Kaveri näyttää mustelman ja pyytää, ettet kerro. Mitä teet?": "Kerron siitä opettajalle.~Lupaan olla ihan hiljaa siitä./Näytän sen muille lapsille.",
   "Kerroit, mutta mikään ei muuttunut. Mitä teet?": "Kerron uudelleen tai toiselle.~Päätän, että se oli viimeinen kerta./Alan pitää kaiken salassa."
  }
 },
 "G1-841": {
  "tf|Saatko ottaa sen itse? Ympyröi kyllä tai ei.": {
   "nalle #toys/teddy_bear": "kyllä",
   "lasi vettä #glasvatten": "kyllä",
   "omena #fruits/apple": "kyllä",
   "yskänlääke #fi1-oy6-sirop": "ei",
   "pyykinpesuaine #fi1-oy6-lessive": "ei",
   "pesukapselit #fi1-oy6-capsules": "ei",
   "tabletit #fi1-oy6-medicament": "ei",
   "väriliitu #classroom/crayon": "kyllä"
  },
  "ask|Lue ja rastita.": {
   "Kuka päättää, mitä lääkettä tarvitset, kun korva on kipeä?": "lääkäri~pikkusisko/paras kaverini",
   "Olet kipeä ja makaat sängyssä. Kuka voi antaa lääkkeen?": "äiti, isä tai muu tuttu aikuinen~pikkuveli/luokkakaveri",
   "Sinulla on lääke, jota otat koulupäivän aikana. Kuka auttaa?": "koulun aikuinen, josta on sovittu~vierustoveri/isompi oppilas pihalta"
  },
  "match|Mitä merkki kertoo? Yhdistä viivalla.": {
   "#fi1-om-g-vlam": "syttyy helposti: ei tulen lähelle",
   "#fi1-om-g-bijtend": "syövyttää ihoa ja silmiä",
   "#fi1-om-g-doodshoofd": "myrkyllistä: ei saa syödä eikä juoda"
  },
  "ask|Mitä teet? Rastita.": {
   "Kipeä kaveri tarjoaa sinulle lääkettään. Mitä sanot?": "Ei kiitos, se on vain sinun.~Kiitos, otan heti kaksi./Saat vaihdossa minun lääkettäni.",
   "Päähäsi koskee. Mitä teet?": "Kerron tutulle aikuiselle.~Otan itse tabletin kaapista./Kysyn lääkettä kaverilta.",
   "Pikkusisko juo pesuainetta. Mitä teet?": "Haen heti aikuisen.~Odotan, tuleeko hän kipeäksi./Kerron siitä vasta huomenna.",
   "Löydät lattialta tabletin. Mitä teet?": "Haen aikuisen.~Maistan, onko se karkki./Panen sen taskuuni."
  },
  "match|Mitä voi tapahtua? Yhdistä viivalla.": {
   "#fi1-om-g-vlam": "voi syttyä palamaan",
   "#fi1-om-g-doodshoofd": "voi tehdä hyvin kipeäksi, jos sitä nielee",
   "#fi1-om-g-bijtend": "voi syövyttää reiän vaatteeseen ja vahingoittaa silmiä"
  }
 },
 "G1-896": {
  "tf|Onko se viisasta? Ympyröi kyllä tai ei.": {
   "Kerron, jos jokin pelottaa.": "kyllä",
   "Pidän salasanani salassa kavereilta.": "kyllä",
   "Jaan kaverin kuvan kysymättä lupaa.": "ei",
   "Kysyn luvan, ennen kuin lataan pelin.": "kyllä",
   "Painan kaikkea, mikä vilkkuu.": "ei",
   "Kirjoitan toisille ilkeitä viestejä.": "ei",
   "Kysyn luvan, ennen kuin otan kuvan.": "kyllä",
   "Kerron osoitteeni vieraalle pelissä.": "ei",
   "Näytän aikuiselle oudon linkin enkä avaa sitä.": "kyllä",
   "Annan salasanani, jos toinen pyytää nätisti.": "ei",
   "Kerron pelissä, missä koulussa olen.": "ei",
   "Lupaan tavata ihmisen, jonka tunnen vain netistä.": "ei",
   "Lopetan pelin, kun sovittu aika loppuu.": "kyllä",
   "Kysyn kaverilta, saako hänen kuvansa lähettää.": "kyllä",
   "Käytän pelissä keksittyä nimeä.": "kyllä",
   "Lähetän salaa kuvan kaverista itkemässä.": "ei"
  },
  "ask|Mitä teet? Rastita.": {
   "Video on pelottava. Mitä teet?": "Suljen sen ja kerron aikuiselle.~Katson sen yksin loppuun./Näytän sen pikkusiskolle.",
   "Joku kirjoittaa sinulle pelissä ilkeästi. Mitä teet?": "Näytän viestin aikuiselle.~Vastaan vielä ilkeämmin./Poistan viestin enkä kerro kenellekään.",
   "Peli pyytää rahaa. Mitä teet?": "Kysyn aikuiselta.~Painan heti kyllä./Pyydän rahaa kaverilta.",
   "Vieras pyytää netissä kuvaasi. Mitä teet?": "En vastaa. Kerron aikuiselle.~Lähetän hänelle kauniin kuvan./Kysyn, missä hän asuu.",
   "Joku kirjoittaa olevansa 7-vuotias. Mistä tiedät, onko se totta?": "En voi tietää sitä varmasti.~Hän kirjoittaa sen kahdesti peräkkäin./Hänen kuvassaan on lapsi.",
   "Outo kuva tulee mieleesi vielä illalla. Mitä teet?": "Puhun siitä aikuisen kanssa.~Katson sen vielä kerran./Yritän vain olla hiljaa.",
   "Miksi kysyt luvan, ennen kuin jaat kuvan?": "Kuva kuuluu sille, joka on kuvassa.~Kuvasta tulee silloin tarkempi./Muut eivät muuten näe kuvaa.",
   "Video väittää, että koirat osaavat lentää. Mitä ajattelet?": "Se on keksitty.~Se on totta, koska se on videolla./Videoon ei voi lisätä mitään.",
   "Miksi salasana pidetään salassa?": "Muuten joku muu voi käyttää tiliäni.~Muuten peli muuttuu vaikeammaksi./Muuten peli maksaa enemmän."
  }
 },
 "G1-041": {
  "tf|Teenkö sen itse vai odotanko aikuista? Rastita.": {
   "Panen takin ja kengät paikoilleen. #fi1-sw-hallskor": "itse",
   "Voitelen leivän ja juon maitoa. #fi1-sm-syovalipalan": "itse",
   "Paistan uunissa pullaa. #around the house/oven": "odotan",
   "Sytytän kynttilän. #christmas/candle": "odotan",
   "Keitän liedellä makaronia. #fi1-om-liesi": "odotan",
   "Avaan, kun joku soittaa ovikelloa. #fi1-om-ovikello": "odotan",
   "Panen lautasen tiskikoneeseen. #around the house/dishwasher": "itse",
   "Teen läksyt. #fi1-sm-tekeelaksyt": "itse",
   "Luen kirjaa sohvalla.": "itse",
   "Ripustan märän takin kuivumaan.": "itse",
   "Avaan, kun joku soittaa ovikelloa.": "odotan",
   "Sytytän pöydälle kynttilöitä.": "odotan",
   "Lämmitän keittoa liedellä.": "odotan",
   "Lähetän viestin, että olen kotona.": "itse",
   "Panen pizzan uuniin.": "odotan",
   "Kuorin banaanin ja otan lasin vettä.": "itse"
  },
  "ask|Mitä teet, kun olet yksin kotona? Rastita.": {
   "Yksinolo pelottaa. Mitä teet?": "Soitan aikuiselle.~En kerro siitä kenellekään./Lähden ulos etsimään seuraa.",
   "Haluat mennä kaverin luo. Mitä teet ensin?": "Kysyn luvan aikuiselta.~Jätän oven auki ja lähden./Menen ja kerron illalla.",
   "Palovaroitin soi, ja huoneessa on savua. Mitä teet?": "Menen ulos, suljen oven ja soitan 112.~Kerään lelut reppuun ja lähden sitten ulos./Menen sängyn alle piiloon ja odotan siellä.",
   "Sähköt katkeavat, ja tulee pimeää. Mikä on viisasta?": "käyttää taskulamppua~sytyttää kynttilä yksin/korjata lamppu itse",
   "Sormeen tulee pieni haava. Mitä teet?": "Pesen sen ja panen laastarin.~Panen käsineet käteen./En kerro siitä kenellekään."
  }
 },
 "G1-019": {
  "tf|Toimiiko lapsi oikein? Ympyröi kyllä tai ei.": {
   "Sofia kävelee jäällä isän kanssa. Isä on tutkinut jään.": "kyllä",
   "Aatu hakee pallon jäältä yksin.": "ei",
   "Venla hyppii jäällä laiturin vieressä.": "ei",
   "Omar menee lumiselle jäälle yksin.": "ei",
   "Eetu jää rannalle ja odottaa aikuista.": "kyllä",
   "Joku on pudonnut jäihin. Elsa huutaa rannalta apua.": "kyllä",
   "Leo näkee jäässä reiän. Hän kertoo siitä rannalta aikuiselle.": "kyllä",
   "Oskari menee jäälle yksin.": "ei",
   "Aino luistelee äidin kanssa. Äiti on tutkinut jään.": "kyllä",
   "Iida kävelee jäällä kaislikon vieressä.": "ei"
  },
  "ask|Mikä on oikein? Rastita.": {
   "Milloin lapsi saa mennä jäälle?": "aikuisen kanssa~kaverin kanssa/yksin aamulla",
   "Mitä lumi voi tehdä jäällä?": "peittää reiän~sulattaa avannon/vahvistaa jäätä",
   "Kuka tutkii, kestääkö jää?": "aikuinen~rohkein kaveri/nopein luistelija",
   "Joku on pudonnut jäihin. Mitä teet?": "Soitan 112.~Kävelen luokse./Lähden pois."
  }
 },
 "G2-595": {
  "tf|Sulaako jää täällä? Ympyröi kyllä tai ei.": {
   "patterin vieressä #fi1-sy6-g-radiateur": "kyllä",
   "pakastimessa #fi1-sy6-g-congel": "ei",
   "pöydällä #fi1-sy6-g-table": "kyllä",
   "jääkaapissa #fi1-sy6-g-frigo": "kyllä",
   "ulkona 10 asteen pakkasessa #fi1-sm-isfrost": "ei",
   "kädessä #fi1-sy6-g-main": "kyllä"
  },
  "ask|Mieti ja rastita.": {
   "Mitä pitää muistaa, kun mittaamme aikaa?": "Aloitamme yhtä aikaa.~Vaihdamme jään isompaan./Siirrämme jäätä koko ajan.",
   "Mitä jäästä tulee, kun se sulaa?": "vettä~lunta/höyryä",
   "Mistä jääpala on tehty?": "jäätyneestä vedestä~lasista/muovista",
   "Miksi jääpalat ovat samankokoisia?": "Silloin vain paikka on eri.~Jää on silloin kauniimpaa./Pienet palat eivät sula."
  }
 },
 "G1-772": {
  "match|Kenen jäljet ne ovat? Yhdistä viivalla.": {
   "#fi1-om-spskjaere": "harakka",
   "#fi1-om-sphare": "metsäjänis",
   "#fi1-om-spelg": "hirvi",
   "#fi1-om-sprev": "kettu",
   "#fi1-om-spekorn": "orava"
  },
  "ask|Lue jäljestä. Kuka siitä on mennyt? Rastita.": {
   "Jälki on iso, ja siinä on kaksi sorkkaa.": "hirvi~kettu/orava",
   "Edessä on kaksi pitkää jälkeä ja takana kaksi pientä.": "metsäjänis~hirvi/harakka",
   "Lyhyet hypyt vievät puulta puulle.": "orava~hirvi/harakka",
   "Kolme varvasta osoittaa eteen ja yksi taakse.": "harakka~metsäjänis/kettu",
   "Pienet jäljet ovat peräkkäin suorassa jonossa.": "kettu~hirvi/harakka"
  },
  "fill|Kenen jäljet ne ovat? Kirjoita eläimen nimi.": {
   "#fi1-om-sphare": "jänis",
   "#fi1-om-spelg": "hirvi",
   "#fi1-om-sprev": "kettu",
   "#fi1-om-spekorn": "orava",
   "#fi1-om-spskjaere": "harakka"
  }
 },
 "G1-957": {
  "pick|Mitä annamme linnuille? Rastita kaksi.": {
   "auringonkukan siemenet #sonnenblumenkerne": "kyllä",
   "kaura #fi1-om-havre": "kyllä",
   "karkit #At the Supermarket/candy": "ei",
   "suolapähkinät #fi1-om-saltnotter": "ei",
   "perunalastut #fi1-ow-chips": "ei",
   "homeinen leipä #fi1-ow-mogligt": "ei",
   "suolattomat pähkinät #notter": "kyllä",
   "talipallo #fi1-ow-talgboll": "kyllä"
  },
  "ask|Kuka minä olen? Lue ja rastita.": {
   "Pääni ja vatsani ovat keltaiset, ja siipeni ovat ruskeat.": "keltasirkku~harakka/käpytikka",
   "Olen pieni, ja pääni on ylhäältä sininen.": "sinitiainen~harakka/punatulkku",
   "Rintani on punainen, ja pääni on ylhäältä musta.": "punatulkku~sinitiainen/keltasirkku",
   "Vatsani on keltainen, ja siinä on musta raita.": "talitiainen~punatulkku/harakka",
   "Olen mustavalkoinen, ja pyrstöni on pitkä.": "harakka~sinitiainen/punatulkku",
   "Nakutan puun runkoa nokallani.": "käpytikka~keltasirkku/talitiainen"
  },
  "fill|Mikä lintu se on? Kirjoita nimi.": {
   "#fi1-om-skjaere": "harakka",
   "#fi1-om-keltasirkku": "keltasirkku",
   "#fi1-ow-domherre": "punatulkku",
   "#fi1-op-blames": "sinitiainen",
   "#fi1-om-kapytikka": "käpytikka",
   "#fi1-ow-talgoxe": "talitiainen"
  },
  "tf|Kirjoita O (oikein) tai V (väärin).": {
   "Likainen ruokintapaikka voi levittää linnuille tauteja.": "oikein",
   "Suola on linnuille hyväksi.": "väärin",
   "Harakka nukkuu talviunta.": "väärin",
   "Homeinen leipä sopii linnuille.": "väärin",
   "Punatulkku muuttaa jouluksi etelään.": "väärin",
   "Talitiainen on täällä koko talven.": "oikein",
   "Pakkasella linnut tarvitsevat paljon ruokaa.": "oikein",
   "Auringonkukan siemenet sopivat linnuille.": "oikein"
  }
 },
 "G1-162": {
  "match|Mikä sopii vuodenaikaan? Yhdistä viivalla.": {
   "talvi #fi1-sy6-hiver": "lunta ja pakkasta|toppahaalari|hiihdän ladulla|Puun oksilla on lunta.|12 astetta pakkasta",
   "syksy #fi1-sy6-automne": "tuuli vie lehtiä|sadevaatteet, kun lehdet putoavat|haravoin keltaisia lehtiä|Puun lehdet ovat keltaisia ja putoavat.|8 astetta, lehdet putoavat",
   "kesä #fi1-sy6-ete": "vuoden lämpimintä|shortsit|uin järvessä|Puun lehdet ovat isoja ja vihreitä.|22 astetta, uintisää",
   "kevät #fi1-sy6-printemps": "jääpuikot sulavat|kumisaappaat, kun lumi sulaa|kylvän siemeniä|Puun silmut aukeavat.|5 astetta, lumi sulaa"
  }
 },
 "G1-042": {
  "pick|Mitä Aino pukee ulos? Rastita neljä.": {
   "talvikengät #fi1-ow-vinterskor": "kyllä",
   "toppahaalari #fi1-ow-overall": "kyllä",
   "lippis #fi1-ow-keps": "ei",
   "pipo ja lapaset #fi1-ow-mossvant": "kyllä",
   "shortsit #fi1-ow-shorts": "ei",
   "kaulaliina #winter/scarf": "kyllä",
   "sandaalit #fi1-ow-sandaler": "ei",
   "villasukat #fi1-om-villasukat": "kyllä",
   "uimapuku #clothing/swimsuit": "ei"
  },
  "pick|Mitä Leo pukee ulos? Rastita neljä.": {
   "uimapuku #clothing/swimsuit": "ei",
   "toppahaalari #fi1-ow-overall": "kyllä",
   "pipo ja lapaset #fi1-ow-mossvant": "kyllä",
   "kaulaliina #winter/scarf": "kyllä",
   "sandaalit #fi1-ow-sandaler": "ei",
   "villasukat #fi1-om-villasukat": "kyllä",
   "shortsit #fi1-ow-shorts": "ei",
   "talvikengät #fi1-ow-vinterskor": "kyllä",
   "lippis #fi1-ow-keps": "ei"
  },
  "pick|Mitä Iida pukee ulos? Rastita neljä.": {
   "talvikengät #fi1-ow-vinterskor": "kyllä",
   "pipo ja lapaset #fi1-ow-mossvant": "kyllä",
   "kaulaliina #winter/scarf": "kyllä",
   "sandaalit #fi1-ow-sandaler": "ei",
   "uimapuku #clothing/swimsuit": "ei",
   "toppahaalari #fi1-ow-overall": "kyllä",
   "villasukat #fi1-om-villasukat": "kyllä",
   "lippis #fi1-ow-keps": "ei",
   "shortsit #fi1-ow-shorts": "ei"
  },
  "pick|Mitä Onni pukee ulos? Rastita neljä.": {
   "pipo ja lapaset #fi1-ow-mossvant": "kyllä",
   "kaulaliina #winter/scarf": "kyllä",
   "toppahaalari #fi1-ow-overall": "kyllä",
   "lippis #fi1-ow-keps": "ei",
   "villasukat #fi1-om-villasukat": "kyllä",
   "shortsit #fi1-ow-shorts": "ei",
   "sandaalit #fi1-ow-sandaler": "ei",
   "uimapuku #clothing/swimsuit": "ei",
   "talvikengät #fi1-ow-vinterskor": "kyllä"
  },
  "pick|Mitä Maya pukee ulos? Rastita neljä.": {
   "kaulaliina #winter/scarf": "kyllä",
   "uimapuku #clothing/swimsuit": "ei",
   "lippis #fi1-ow-keps": "ei",
   "toppahaalari #fi1-ow-overall": "kyllä",
   "villasukat #fi1-om-villasukat": "kyllä",
   "pipo ja lapaset #fi1-ow-mossvant": "kyllä",
   "talvikengät #fi1-ow-vinterskor": "kyllä",
   "shortsit #fi1-ow-shorts": "ei",
   "sandaalit #fi1-ow-sandaler": "ei"
  },
  "sort|Mikä kerros se on? Rastita.": {
   "huppari #clothing/hoodie": "välikerros",
   "aluspaita #fi1-ow-linne": "aluskerros",
   "talvikengät #fi1-ow-vinterskor": "päällyskerros",
   "kerrasto #fi1-om-kerrasto": "aluskerros",
   "villapaita #fi1-ow-stickad": "välikerros",
   "toppahaalari #fi1-ow-overall": "päällyskerros",
   "ohut pitkähihainen paita #fi1-ow-langarm": "aluskerros",
   "villasukat #fi1-om-villasukat": "välikerros",
   "talvitakki #clothing/coat": "päällyskerros"
  },
  "ask|Mitä teet? Rastita.": {
   "Kengät puristavat varpaita. Mitä teet?": "Kerron, että tarvitsen isommat kengät.~Vedän nauhat vielä tiukemmalle./Puen kaksi paria paksuja sukkia lisää.",
   "Lapaset ovat märät. Mitä teet?": "Vaihdan kuivat lapaset.~Jatkan leikkiä märillä lapasilla./Panen lumiset lapaset taskuun.",
   "Poskeen tulee valkoinen läikkä. Mitä teet?": "Menen sisälle ja kerron aikuiselle.~Hieron poskea lumella./Jään ulos leikkimään.",
   "Hiki tulee, kun hiihdät. Mitä teet?": "Otan yhden kerroksen pois.~Puen vielä yhden kerroksen./Hiihdän vielä kovempaa."
  }
 },
 "G1-013": {
  "match|Mikä osa siihen kuuluu? Yhdistä niin, että jokainen osa saa parin.": {
   "ovi #fi1-ow-dorr": "sarana",
   "reppu #fi1-ow-ryggsack": "solki",
   "kenkä #fi1-ow-kardsko": "tarranauha",
   "takki #fi1-ow-jackzip": "vetoketju",
   "pullo #fi1-ow-skruvflaska": "kierrekorkki",
   "pyörä #toys/bicycle": "lukko"
  },
  "ask|Miten avaat sen? Rastita.": {
   "Millä avaat lukon?": "avaimella~korkilla/langalla",
   "Mitä kuulet, kun avaat tarranauhan?": "ritinää~soittoa/veden solinaa",
   "Miten avaat pullon?": "Kierrän korkkia.~Vedän vedintä alaspäin./Painan solkea sivuilta.",
   "Miten avaat takin vetoketjun?": "Vedän vetimen alas.~Kierrän sitä ympäri./Painan nappia.",
   "Mikä osa antaa oven kääntyä?": "sarana~kynnys/ikkuna"
  },
  "ask|Mitä tapahtuu? Rastita.": {
   "Pyörän lukko jää auki. Mitä voi tapahtua?": "Joku vie pyörän.~Pyörä ei enää liiku./Renkaat tyhjenevät.",
   "Takin vetoketju on rikki. Mitä tapahtuu?": "Takki jää auki.~Takki tulee lämpimämmäksi./Takki menee lukkoon.",
   "Tarranauha on täynnä nukkaa. Mitä tapahtuu?": "Kenkä ei pysy kiinni.~Kenkä tulee liian pieneksi./Kenkä pysyy tiukemmin kiinni.",
   "Repun solki jää auki. Mitä voi tapahtua?": "Tavaroita putoaa.~Reppu tulee täyteen./Reppu menee lukkoon.",
   "Pullon korkki jää auki. Mitä voi tapahtua?": "Vesi valuu ulos.~Pullo menee lukkoon./Vesi jäätyy pullossa."
  },
  "fill|Mikä osa se on? Kirjoita.": {
   "Repussa naksahtaa #fi1-ow-spanne": "solki",
   "Kengässä on #fi1-ow-krokar": "tarranauha",
   "Takin edessä on #fi1-ow-kuggar": "vetoketju",
   "Pyörässä on #around the house/lock": "lukko",
   "Oven kääntyvä osa on #fi1-ow-gangjarn": "sarana"
  },
  "ask|Miten se toimii? Rastita.": {
   "Miten avaat pullon?": "Kierrän korkkia.~Vedän vedintä alaspäin./Painan solkea sivuilta.",
   "Millä avaat lukon?": "avaimella~korkilla/langalla",
   "Miten avaat takin vetoketjun?": "Vedän vetimen alas.~Kierrän sitä ympäri./Painan nappia.",
   "Mikä osa antaa oven kääntyä?": "sarana~kynnys/ikkuna",
   "Mitä kuulet, kun avaat tarranauhan?": "ritinää~soittoa/veden solinaa"
  }
 },
 "G1-898": {
  "sort|Onko se pehmeä vai kova? Rastita.": {
   "nalle #toys/teddy_bear": "pehmeä",
   "kivi #fi1-ow-sten": "kova",
   "tyyny #fi1-ow-kudde": "pehmeä",
   "lauta #fi1-ox2-planka": "kova",
   "lusikka #around the house/spoon": "kova",
   "pumpuli #fi1-om-bomull": "pehmeä",
   "vasara #around the house/hammer": "kova",
   "lapanen #fi1-ox2-ullvante": "pehmeä",
   "villa #fi1-om-ull": "pehmeä",
   "avain #fi1-om-nokkel": "kova"
  },
  "sort|Onko se sileä vai karhea? Rastita.": {
   "jääpala #fi1-ox2-isbit": "sileä",
   "ovimatto #fi1-om-doermatte": "karhea",
   "lasi #glas": "sileä",
   "lautanen #around the house/plate": "sileä",
   "kaarna #fi1-oy1-ecorce": "karhea",
   "peili #around the house/mirror": "sileä",
   "käpy #camping/pinecone": "karhea",
   "hiekkapaperi #fi1-om-sandpapir": "karhea"
  },
  "ask|Mieti ja rastita.": {
   "Mikä ei ole karhea?": "ikkuna~hiekkapaperi/käpy",
   "Mikä ei ole pehmeä?": "naula~villa/tyyny",
   "Millaisen pinnan teet liukumäkeen?": "sileän~karhean/pehmeän",
   "Mikä on kova ja karhea?": "kaarna~peili/tyyny",
   "Mikä on kova ja sileä?": "lautanen~villa/käpy",
   "Millainen kengän pohja pitää liukkaalla?": "karhea~sileä/märkä"
  }
 },
 "G1-012": {
  "pick|Mistä saa pantin? Rastita kolme.": {
   "iso muovipullo #fi1-ow-petstor": "kyllä",
   "voidetuubi #fi1-ow-tub": "ei",
   "maitopurkki #fi1-ow-mjolk": "ei",
   "hillopurkki #fi1-ow-glasburk": "ei",
   "juomatölkki #fi1-ow-laskburk": "kyllä",
   "pieni muovipullo #fi1-ow-petliten": "kyllä",
   "säilyketölkki #fi1-ow-konserv": "ei"
  },
  "tf|Kirjoita O (oikein) tai V (väärin).": {
   "Pullon pitää olla tyhjä, kun sen palauttaa.": "oikein",
   "Lasinen hillopurkki kuuluu panttikoneeseen.": "väärin",
   "Vanhasta tölkistä tehdään uusi.": "oikein",
   "Panttikone maksaa täysistä pulloista.": "väärin",
   "Tölkistä saa enemmän rahaa kuin isosta pullosta.": "väärin",
   "Kaupasta saa rahaa, kun palauttaa pulloja.": "oikein",
   "Maitopurkista saa pantin.": "väärin",
   "Panttikone lukee viivakoodin.": "oikein"
  }
 },
 "G1-626": {
  "ask|Mitä tapahtuu? Rastita.": {
   "Tartut kädellä soivaan triangeliin. Mitä äänelle tapahtuu?": "Se loppuu.~Se voimistuu./Se pysyy samana.",
   "Hyräilet. Missä tunnet värähtelyn?": "kurkussa~polvissa/varpaissa",
   "Lyöt rumpua. Mitä riisille tapahtuu?": "Se hyppii.~Se pysyy paikallaan./Se tarttuu kalvoon.",
   "Milloin kuminauha soi?": "kun se värähtelee~kun se on paikallaan/kun se katkeaa",
   "Viivain värisee pöydän reunalla. Miten saat äänen loppumaan?": "tarttumalla~lyömällä uudelleen/puhaltamalla",
   "Miksi riisi hyppii soivan rummun päällä?": "Kalvo värähtelee.~Riisi on märkää./Riisi on kuumaa.",
   "Sinä puhut. Mikä kurkussasi värähtelee?": "äänihuulet~hampaat/hiukset",
   "Miten saat kuminauhasta kovemman äänen?": "Näpäytän kovempaa.~Pidän siitä kiinni./Kastelen sen.",
   "Rumpu soi. Panet käden kalvon päälle. Mitä tapahtuu?": "Ääni loppuu.~Ääni voimistuu./Rumpu lämpenee."
  }
 },
 "G1-628": {
  "pick|Milloin kuulet parhaiten? Rastita yksi kuva.": {
   "Naru on kireällä. #fi1-sx2-burkspant": "kyllä",
   "Naru on löysällä. #fi1-sx2-burkslak": "ei",
   "Naru koskee tuoliin. #fi1-sx2-burkstol": "ei"
  },
  "ask|Lue ja rastita.": {
   "Kaveri menee kulman taakse. Mitä narulle tapahtuu?": "Se koskee seinään.~Se katkeaa heti./Se kiristyy itsestään.",
   "Naru koskee oveen. Mitä tapahtuu?": "Ääni ei kuulu kunnolla.~Ääni voimistuu./Naru lämpenee.",
   "Molemmat puhuvat yhtä aikaa. Mitä tapahtuu?": "Kumpikaan ei kuule toista.~Naru katkeaa./Kummankin ääni voimistuu.",
   "Kaveri pitää kiinni narun keskeltä. Mitä värinälle tapahtuu?": "Se pysähtyy.~Se voimistuu./Se muuttuu valoksi."
  },
  "tf|Kirjoita O (oikein) tai V (väärin).": {
   "Mukin pohja värähtelee.": "oikein",
   "Hiljainenkin puhe voi kuulua.": "oikein",
   "Purkkipuhelin tarvitsee pariston.": "väärin",
   "Purkkipuhelin toimii ilman sähköä.": "oikein",
   "Purkkipuhelin toimii vain huutamalla.": "väärin",
   "Löysä naru kuljettaa ääntä parhaiten.": "väärin",
   "Naru vie värinän mukista toiseen.": "oikein",
   "Purkkipuhelin toimii parhaiten ilman narua.": "väärin",
   "Pahvimuki käy purkkipuhelimeen.": "oikein",
   "Purkkipuhelimen voi ladata yöllä.": "väärin",
   "Kuuntelija panee mukin otsalle.": "väärin",
   "Purkkipuhelin soi kuin kännykkä.": "väärin",
   "Kireä naru kuljettaa ääntä paremmin kuin löysä.": "oikein",
   "Purkkipuhelimella kuulee vain sen, joka on narun toisessa päässä.": "oikein",
   "Naru pitää kastella ennen puhelua.": "väärin",
   "Kun naru ei värise, ääni ei kulje.": "oikein"
  }
 },
 "G1-975": {
  "match|Mikä auttaa? Yhdistä viivalla.": {
   "Lapanen katoaa. #fi1-om-votteborte": "nimilappu",
   "Maito kaatuu. #fi1-sy6-laitrenverse": "muki, jossa on kansi",
   "Koulutie on pimeä. #barn-morkt": "heijastin",
   "Reppu on painava. #fi1-om-tungsekk": "pyörät ja kahva"
  }
 },
 "G1-899": {
  "match|Mikä vesi se on? Yhdistä viivalla.": {
   "#fi1-sm-joki": "leveä vesi, joka virtaa ja jolla on veneitä",
   "#fi1-sw-pol": "pieni vesi pihalla sateen jälkeen",
   "#fi1-sx2-sjo": "iso vesi, jonka ympärillä on maata",
   "#fi1-sw-hav": "niin iso, ettei vastaranta näy",
   "#fi1-sx2-back": "kapea vesi, joka virtaa"
  },
  "ask|Lue ja rastita.": {
   "Mikä vesi häviää usein, kun aurinko paistaa?": "lätäkkö~joki/meri",
   "Minkä yli voi usein hypätä?": "puron~järven/meren",
   "Missä vedessä on suolaa?": "meressä~purossa/järvessä",
   "Mikä vesi virtaa?": "joki~lampi/lätäkkö"
  },
  "fill|Mikä vesi se on? Kirjoita.": {
   "#fi1-sw-hav": "meri",
   "#fi1-sx2-sjo": "järvi",
   "#fi1-sx2-back": "puro",
   "#fi1-sm-joki": "joki",
   "#fi1-sm-lampi": "lampi"
  }
 },
 "G1-642": {
  "pick|Mikä kelluu? Rastita kaksi.": {
   "lauta #fi1-ox2-planka": "kyllä",
   "kivi #fi1-ow-sten": "ei",
   "puutikut #fi1-ow-pinnar": "kyllä",
   "naulat #fi1-ox2-spikar": "ei",
   "mutteri #fi1-om-mutter": "ei",
   "korkit #fi1-ow-korkar": "kyllä",
   "avain #fi1-om-nokkel": "ei",
   "tyhjä maitopurkki #fi1-op-mjolk": "kyllä"
  },
  "tf|Kirjoita O (oikein) tai V (väärin).": {
   "Korkki kelluu.": "oikein",
   "Rautanaula kelluu.": "väärin",
   "Lautta nousee, kun lisään kolikoita.": "väärin",
   "Avain kelluu.": "väärin",
   "Tyhjä, suljettu maitopurkki kelluu.": "oikein",
   "Naru pitää tikut yhdessä.": "oikein",
   "Leveä lautta pysyy hyvin pystyssä.": "oikein",
   "Kivi kelluu kuin korkki.": "väärin",
   "Lautta uppoaa, jos paino on liian suuri.": "oikein",
   "Pieni esine kelluu aina.": "väärin",
   "Avattu maitopurkki voi täyttyä vedellä ja upota.": "oikein",
   "Kapea lautta kestää enemmän kuin leveä.": "väärin",
   "Kolikot kannattaa jakaa tasaisesti lautalle.": "oikein",
   "Painava esine uppoaa aina.": "väärin",
   "Suuri tukki kelluu, vaikka se on painava.": "oikein",
   "Lautta kelluu paremmin, kun siihen tehdään reikä.": "väärin"
  }
 },
 "G1-761": {
  "pick|Mitä kissa tarvitsee? Rastita kaksi.": {
   "kissanruoka #fi1-ow-torrfoder": "kyllä",
   "kova musiikki #lautsprecher-nah": "ei",
   "suklaa #At the Supermarket/chocolate_bar": "ei",
   "raapimapuu #fi1-ow-klosbrada": "kyllä",
   "lippis #fi1-ow-keps": "ei",
   "vesi #fi1-ow-vattenskal": "kyllä",
   "karkit #At the Supermarket/candy": "ei",
   "hiekkalaatikko #fi1-om-kissanhiekka": "kyllä"
  },
  "pick|Mitä kani tarvitsee? Rastita kaksi.": {
   "lippis #fi1-ow-keps": "ei",
   "vähän vihanneksia #vegetables/carrot": "kyllä",
   "vesi #fi1-ow-vattenskal": "kyllä",
   "karkit #At the Supermarket/candy": "ei",
   "kova musiikki #lautsprecher-nah": "ei",
   "puhdas häkki #fi1-ow-bur": "kyllä",
   "suklaa #At the Supermarket/chocolate_bar": "ei",
   "heinä #fi1-oy1-foin": "kyllä"
  },
  "pick|Mitä koira tarvitsee? Rastita kaksi.": {
   "koiranruoka #futtersack": "kyllä",
   "lippis #fi1-ow-keps": "ei",
   "hihna ulkoiluun #fi1-om-band": "kyllä",
   "kova musiikki #lautsprecher-nah": "ei",
   "suklaa #At the Supermarket/chocolate_bar": "ei",
   "karkit #At the Supermarket/candy": "ei",
   "vesi #fi1-ow-vattenskal": "kyllä",
   "paikka nukkumiseen #niche": "kyllä"
  },
  "pick|Mitä marsu tarvitsee? Rastita kaksi.": {
   "karkit #At the Supermarket/candy": "ei",
   "puhdas häkki #fi1-ow-bur": "kyllä",
   "suklaa #At the Supermarket/chocolate_bar": "ei",
   "vesi #fi1-ow-vattenskal": "kyllä",
   "lippis #fi1-ow-keps": "ei",
   "vähän vihanneksia #vegetables/cucumber": "kyllä",
   "kova musiikki #lautsprecher-nah": "ei",
   "heinä #fi1-oy1-foin": "kyllä"
  },
  "pick|Mitä kultakala tarvitsee? Rastita kaksi.": {
   "kalanruoka #fi1-om-fiskefor": "kyllä",
   "akvaario #poisson-aquarium": "kyllä",
   "karkit #At the Supermarket/candy": "ei",
   "kova musiikki #lautsprecher-nah": "ei",
   "puhdas vesi #fi1-om-vesisanko": "kyllä",
   "suklaa #At the Supermarket/chocolate_bar": "ei",
   "lippis #fi1-ow-keps": "ei"
  },
  "pick|Mitä kissa tarvitsee? Rastita kolme.": {
   "raapimapuu #fi1-ow-klosbrada": "kyllä",
   "hiekkalaatikko #fi1-om-kissanhiekka": "kyllä",
   "lippis #fi1-ow-keps": "ei",
   "suklaa #At the Supermarket/chocolate_bar": "ei",
   "vesi #fi1-ow-vattenskal": "kyllä",
   "karkit #At the Supermarket/candy": "ei",
   "kova musiikki #lautsprecher-nah": "ei",
   "kissanruoka #fi1-ow-torrfoder": "kyllä"
  },
  "tf|Onko se hyvää hoitoa? Ympyröi kyllä tai ei.": {
   "Kissa saa nukkua rauhassa.": "kyllä",
   "Olen eläimen lähellä rauhallinen.": "kyllä",
   "Kissaa vedetään hännästä.": "ei",
   "Annan eläimelle suklaata.": "ei",
   "En anna ruokaa viikonloppuna.": "ei",
   "Herätän eläimen, kun se nukkuu.": "ei",
   "Annan puhdasta vettä joka päivä.": "kyllä",
   "Kerron aikuiselle, jos eläin on kipeä.": "kyllä",
   "Koira pääsee ulos joka päivä.": "kyllä",
   "Marsun häkkiä ei koskaan puhdisteta.": "ei",
   "Kultakalalla on tilaa uida.": "kyllä",
   "Vaihdan osan vedestä aikuisen kanssa.": "kyllä",
   "Akvaarion vettä ei koskaan vaihdeta.": "ei",
   "Kanilla on toinen kani kaverina.": "kyllä",
   "Koira odottaa kuumassa autossa.": "ei",
   "Marsulla on toinen marsu kaverina.": "kyllä",
   "Naputan akvaarion lasia.": "ei",
   "Kani on viikon yksin.": "ei"
  },
  "pick|Mitä kani tarvitsee? Rastita kolme.": {
   "suklaa #At the Supermarket/chocolate_bar": "ei",
   "karkit #At the Supermarket/candy": "ei",
   "vesi #fi1-ow-vattenskal": "kyllä",
   "vähän vihanneksia #vegetables/carrot": "kyllä",
   "kova musiikki #lautsprecher-nah": "ei",
   "heinä #fi1-oy1-foin": "kyllä",
   "lippis #fi1-ow-keps": "ei",
   "puhdas häkki #fi1-ow-bur": "kyllä"
  },
  "pick|Mitä koira tarvitsee? Rastita kolme.": {
   "paikka nukkumiseen #niche": "kyllä",
   "karkit #At the Supermarket/candy": "ei",
   "suklaa #At the Supermarket/chocolate_bar": "ei",
   "vesi #fi1-ow-vattenskal": "kyllä",
   "hihna ulkoiluun #fi1-om-band": "kyllä",
   "lippis #fi1-ow-keps": "ei",
   "kova musiikki #lautsprecher-nah": "ei",
   "koiranruoka #futtersack": "kyllä"
  },
  "pick|Mitä marsu tarvitsee? Rastita kolme.": {
   "suklaa #At the Supermarket/chocolate_bar": "ei",
   "vesi #fi1-ow-vattenskal": "kyllä",
   "vähän vihanneksia #vegetables/cucumber": "kyllä",
   "lippis #fi1-ow-keps": "ei",
   "kova musiikki #lautsprecher-nah": "ei",
   "heinä #fi1-oy1-foin": "kyllä",
   "puhdas häkki #fi1-ow-bur": "kyllä",
   "karkit #At the Supermarket/candy": "ei"
  },
  "pick|Mitä kultakala tarvitsee? Rastita kolme.": {
   "akvaario #poisson-aquarium": "kyllä",
   "karkit #At the Supermarket/candy": "ei",
   "suklaa #At the Supermarket/chocolate_bar": "ei",
   "puhdas vesi #fi1-om-vesisanko": "kyllä",
   "kova musiikki #lautsprecher-nah": "ei",
   "kalanruoka #fi1-om-fiskefor": "kyllä",
   "lippis #fi1-ow-keps": "ei"
  },
  "sort|Kuinka usein se tehdään? Rastita.": {
   "Siivoan hiekkalaatikon.": "joka päivä",
   "Ostan lisää ruokaa.": "harvemmin",
   "Vaihdan juomaveden.": "joka päivä",
   "Pesen koko hiekkalaatikon.": "harvemmin",
   "Katson, että eläin voi hyvin.": "joka päivä",
   "Pesen koko häkin.": "harvemmin",
   "Ulkoilutan koiraa aikuisen kanssa.": "joka päivä",
   "Pesen koiran pedin.": "harvemmin",
   "Annan marsulle heinää.": "joka päivä",
   "Annan kalalle vähän ruokaa.": "joka päivä"
  }
 },
 "G1-768": {
  "sort|Miten eläin voi? Rastita.": {
   "Koira heiluttaa häntää, ja sen suu on auki. #hund-freut-sich": "hyvä olla",
   "Koira murisee ja näyttää hampaita. #hund-knurrt": "haluaa rauhaa",
   "Koira kyyristyy, ja häntä on alhaalla. #hund-hat-angst": "haluaa rauhaa",
   "Kissa kehrää ja on rento. #katze-schnurrt": "hyvä olla",
   "Kissa sähisee, ja karvat ovat pystyssä. #katze-faucht": "haluaa rauhaa",
   "Kissa painautuu matalaksi, korvat sivuilla. #katze-hat-angst": "haluaa rauhaa"
  },
  "ask|Mitä teet? Rastita.": {
   "Koira syö. Mitä teet?": "Annan sen syödä rauhassa.~Otan siltä ruokakupin pois./Silitän sitä samalla.",
   "Vieras koira tulee luoksesi ilman omistajaa. Mitä teet?": "Seison aivan paikallani.~Juoksen karkuun./Huudan sille kovaa.",
   "Vieras koira murisee. Mitä teet?": "Menen rauhallisesti kauemmas.~Huudan ja juoksen kovaa./Taputan sitä päähän.",
   "Kissa nukkuu. Mitä teet?": "Annan sen nukkua.~Nostan sen syliini./Herätän sen leikkimään.",
   "Haluat silittää naapurin koiraa. Mitä teet ensin?": "Kysyn naapurilta luvan.~Juoksen koiran luo./Halaan koiraa kaulasta."
  },
  "ask|Miksi? Rastita.": {
   "Miksi syövää koiraa ei häiritä?": "Se voi puolustaa ruokaansa.~Se ei pidä ruoastaan./Se haluaa syödä kädestä.",
   "Miksi kysyt luvan, ennen kuin silität koiraa?": "Omistaja tuntee koiransa.~Koira ymmärtää kysymyksen./Koira saa silloin ruokaa.",
   "Miksi koira murisee?": "Se haluaa olla rauhassa.~Se haluaa, että halaat sitä./Se kutsuu sinua leikkimään.",
   "Miksi et juokse vierasta koiraa karkuun?": "Koira voi lähteä perään.~Koira ei näe juoksevaa lasta./Koira pelkää silloin sinua.",
   "Miksi nukkuvaa kissaa ei nosteta syliin?": "Se voi säikähtää.~Se on silloin painavampi./Se nukkuu silloin pidempään."
  },
  "match|Mitä eläin kertoo? Yhdistä viivalla.": {
   "#hund-hat-angst": "”Minua pelottaa. Älä tule lähemmäs.”",
   "#hund-freut-sich": "”Tule, leikitään!”",
   "#katze-schnurrt": "”Silitä vielä, olen rauhallinen.”",
   "#hund-knurrt": "”Pysy kaukana! Olen vihainen.”"
  }
 },
 "G1-014": {
  "match|Kuka on kenenkin poikanen? Yhdistä viivalla.": {
   "uuhi #farm animals/sheep": "karitsa",
   "lehmä #farm animals/cow": "vasikka",
   "tamma #fi1-ow-sto": "varsa",
   "kana #farm animals/hen": "tipu",
   "emakko #fi1-ow-sugga": "porsas"
  },
  "ask|Kuuntele arvoitus. Kuka minä olen? Rastita.": {
   "Kiekun aamulla kovaa. Kuka minä olen?": "kukko~kana/karju",
   "Munin munia. Kuka minä olen?": "kana~kukko/lehmä",
   "Olen vasikan isä. Kuka minä olen?": "sonni~pässi/ori",
   "Annan maitoa ja ammun. Kuka minä olen?": "lehmä~sonni/emakko",
   "Olen karitsan isä. Kuka minä olen?": "pässi~karju/kukko"
  },
  "fill|Mikä poikasen nimi on? Kirjoita.": {
   "Kana ja kukko: #farm animals/chick": "tipu",
   "Tamma ja ori: #fi1-ow-fol": "varsa",
   "Emakko ja karju: #fi1-ow-kulting": "porsas",
   "Uuhi ja pässi: #farm animals/lamb": "karitsa",
   "Lehmä ja sonni: #farm animals/calf": "vasikka"
  },
  "ask|Kuka minä olen? Rastita.": {
   "Munin munia. Kuka minä olen?": "kana~kukko/lehmä",
   "Kiekun aamulla kovaa. Kuka minä olen?": "kukko~kana/karju",
   "Hirnun ja laukkaan. Kuka minä olen?": "tamma~uuhi/emakko",
   "Röhkin ja makaan mudassa. Kuka minä olen?": "emakko~lehmä/uuhi",
   "Annan maitoa ja ammun. Kuka minä olen?": "lehmä~sonni/emakko"
  },
  "fill|Kuka on isä? Kirjoita.": {
   "Emakko ja porsas: #fi1-ow-kulting": "karju",
   "Kana ja tipu: #farm animals/chick": "kukko",
   "Tamma ja varsa: #fi1-ow-fol": "ori",
   "Lehmä ja vasikka: #farm animals/calf": "sonni",
   "Uuhi ja karitsa: #farm animals/lamb": "pässi"
  },
  "fill|Kirjoita puuttuva sana.": {
   "Sonni ja vasikka. Emo on #farm animals/calf": "lehmä",
   "Emakko ja porsas. Isä on #fi1-ow-kulting": "karju",
   "Tamma ja varsa. Isä on #fi1-ow-fol": "ori",
   "Uuhi ja pässi. Poikanen on #farm animals/lamb": "karitsa",
   "Lehmä ja vasikka. Isä on #farm animals/calf": "sonni",
   "Karju ja porsas. Emo on #fi1-ow-kulting": "emakko",
   "Kukko ja tipu. Emo on #farm animals/chick": "kana",
   "Emakko ja karju. Poikanen on #fi1-ow-kulting": "porsas",
   "Uuhi ja karitsa. Isä on #farm animals/lamb": "pässi",
   "Tamma ja ori. Poikanen on #fi1-ow-fol": "varsa",
   "Kana ja tipu. Isä on #farm animals/chick": "kukko",
   "Kana ja kukko. Poikanen on #farm animals/chick": "tipu",
   "Lehmä ja sonni. Poikanen on #farm animals/calf": "vasikka",
   "Ori ja varsa. Emo on #fi1-ow-fol": "tamma",
   "Pässi ja karitsa. Emo on #farm animals/lamb": "uuhi"
  }
 },
 "G1-765": {
  "match|Mikä kevään merkki se on? Yhdistä viivalla.": {
   "#blasippa": "sinivuokko",
   "#humla-ovan": "kimalainen",
   "#tussilago": "leskenlehti",
   "#fi1-ow-sadesarla": "västäräkki",
   "#fi1-sy6-toitsoleil": "sulava lumi",
   "#fi1-ow-knoppkvist": "silmut",
   "#videkissar": "pajunkissat",
   "#vitsippa": "valkovuokko",
   "#fi1-sx2-back": "puro",
   "valkovuokko #vitsippa": "valkoinen kukka metsässä",
   "sulava lumi #fi1-sy6-toitsoleil": "tippuu katolta vetenä",
   "silmut #fi1-ow-knoppkvist": "aukeavat lehdiksi",
   "pajunkissat #videkissar": "pehmeät ja harmaat",
   "västäräkki #fi1-ow-sadesarla": "keikuttaa pitkää pyrstöään",
   "leskenlehti #tussilago": "kukkii keltaisena ojan reunassa",
   "puro #fi1-sx2-back": "virtaa ja solisee",
   "sinivuokko #blasippa": "sininen kukka metsässä",
   "kimalainen #humla-ovan": "surisee kukasta kukkaan"
  },
  "tf|Onko se kevään merkki? Ympyröi kyllä tai ei.": {
   "Kimalainen herää. #humla-ovan": "kyllä",
   "Luistelemme jäällä. #skridskor-hjalm": "ei",
   "Leskenlehti kukkii. #tussilago": "kyllä",
   "Västäräkki palaa Suomeen. #fi1-ow-sadesarla": "kyllä",
   "Laulamme Lucia-kulkueessa. #luciatag": "ei",
   "Pajunkissat avautuvat. #videkissar": "kyllä",
   "Kantarellit kasvavat metsässä. #kantarell": "ei",
   "Punaiset lehdet putoavat. #lovhog": "ei",
   "Silmut aukeavat oksissa. #fi1-ow-knoppkvist": "kyllä",
   "Sinivuokko kukkii. #blasippa": "kyllä",
   "Valkovuokko kukkii. #vitsippa": "kyllä",
   "Lumi sulaa katolta. #fi1-sy6-toitsoleil": "kyllä",
   "Puro solisee taas. #fi1-sx2-back": "kyllä"
  },
  "fill|Mikä kasvi se on? Kirjoita.": {
   "#videkissar": "pajunkissat",
   "#blasippa": "sinivuokko",
   "#tussilago": "leskenlehti",
   "#vitsippa": "valkovuokko"
  },
  "tf|Kirjoita O (oikein) tai V (väärin).": {
   "Valkovuokko kasvaa metsässä.": "oikein",
   "Leskenlehti kukkii jouluna.": "väärin",
   "Pajunkissat putoavat pilvistä.": "väärin",
   "Sinivuokon saa kaivaa metsästä mukaan.": "väärin",
   "Sinivuokko on punainen.": "väärin",
   "Leskenlehti on keltainen.": "oikein",
   "Pajunkissat ovat pajun oksissa.": "oikein",
   "Valkovuokko on myrkyllinen.": "oikein"
  }
 },
 "G1-955": {
  "match|Mihin välinettä käytetään? Yhdistä viivalla.": {
   "harava #fi1-oy1-rateau": "tasoitan mullan",
   "ruukku #fi1-oy1-terre": "istutan siihen kukan",
   "kastelukannu #fi1-oy1-arrosoir": "annan taimille vettä",
   "lapio #fi1-oy1-beche": "kaivan syvän kuopan"
  },
  "fill|Mikä väline se on? Kirjoita.": {
   "#fi1-oy1-rateau": "harava",
   "#fi1-oy1-arrosoir": "kastelukannu",
   "#fi1-oy1-beche": "lapio",
   "#fi1-oy1-terre": "ruukku"
  }
 },
 "G1-640": {
  "match|Kuka on kenenkin poikanen? Yhdistä viivalla.": {
   "lokki #birds 2/seagull": "lokin poikanen",
   "lehmä #farm animals/cow": "vasikka",
   "lammas #farm animals/sheep": "karitsa",
   "kana #farm animals/hen": "tipu",
   "joutsen #laulujoutsen": "joutsenen poikanen",
   "hirvi #fi1-om-hirviemo": "vasa"
  },
  "tf|Onko se samaa vai erilaista? Rastita.": {
   "Lehmällä ja vasikalla on sorkat.": "samaa",
   "Lokilla ja sen poikasella on nokka.": "samaa",
   "Hirvellä ja vasalla on pitkät jalat.": "samaa",
   "Joutsen on valkoinen. Poikanen on harmaa.": "erilaista",
   "Hirvi on tummanruskea. Vasa on punaruskea.": "erilaista",
   "Lehmällä on utareet. Vasikalla ei ole.": "erilaista",
   "Kanalla on höyhenet. Tipulla on untuvat.": "erilaista",
   "Lampaalla ja karitsalla on neljä jalkaa.": "samaa",
   "Kanalla ja tipulla on siivet.": "samaa",
   "Lammas on painava. Karitsa on kevyt.": "erilaista"
  },
  "fill|Mikä poikasen nimi on? Kirjoita.": {
   "Hevosen poikanen on #fi1-ow-fol": "varsa",
   "Lehmän poikanen on #farm animals/calf": "vasikka",
   "Kanan poikanen on #farm animals/chick": "tipu",
   "Hirven poikanen on #fi1-om-hirvenvasa": "vasa",
   "Lampaan poikanen on #farm animals/lamb": "karitsa"
  }
 },
 "G1-530": {
  "match|Mitä karttamerkki tarkoittaa? Yhdistä viivalla.": {
   "#fi1-om-m-puu": "puu",
   "#fi1-om-m-hiekka": "hiekkalaatikko",
   "#fi1-om-m-penkki": "penkki",
   "#fi1-om-m-kiipeily": "kiipeilyteline",
   "#fi1-om-m-pyorateline": "pyöräteline",
   "#fi1-om-m-tanko": "lipputanko",
   "#fi1-om-m-keinu": "keinut"
  }
 },
 "G1-778": {
  "sort|Kuuluuko se luontoon vai onko ihminen tehnyt sen? Rastita.": {
   "jäkälä": "kuuluu luontoon",
   "pilvi": "kuuluu luontoon",
   "talo": "ihminen on tehnyt",
   "muurahainen": "kuuluu luontoon",
   "silta": "ihminen on tehnyt",
   "tie": "ihminen on tehnyt",
   "puro": "kuuluu luontoon",
   "penkki": "ihminen on tehnyt",
   "iso kivi": "kuuluu luontoon",
   "liikennemerkki": "ihminen on tehnyt",
   "käpy": "kuuluu luontoon",
   "hämähäkinverkko": "kuuluu luontoon",
   "laituri": "ihminen on tehnyt",
   "aita": "ihminen on tehnyt",
   "polttopuupino": "ihminen on tehnyt",
   "muurahaiskeko": "kuuluu luontoon",
   "katulamppu": "ihminen on tehnyt",
   "sammal": "kuuluu luontoon",
   "postilaatikko": "ihminen on tehnyt",
   "linnunpesä": "kuuluu luontoon"
  }
 },
 "G2-687": {
  "match|Mitä hän käyttää työssään? Yhdistä viivalla.": {
   "pelastaja #occupations/firefighter": "paloautoa",
   "siivooja #occupations/janitor": "pölynimuria",
   "kokki #occupations/cook": "kattilaa",
   "terveydenhoitaja #skolskoterska": "kuumemittaria",
   "kampaaja #occupations/barber": "saksia",
   "kirjastonhoitaja #occupations/librarian": "kirjoja"
  },
  "ask|Kuka minä olen? Lue ja rastita.": {
   "Teen teille kouluruoan.": "kokki~kirjastonhoitaja/kampaaja",
   "Mittaan pituutesi ja kuuntelen huoliasi.": "terveydenhoitaja~kampaaja/pelastaja",
   "Leikkaan hiuksesi.": "kampaaja~siivooja/kokki",
   "Minulta voit lainata satuja ja lehtiä.": "kirjastonhoitaja~pelastaja/siivooja",
   "Pidän koulun puhtaana.": "siivooja~terveydenhoitaja/kirjastonhoitaja",
   "Sammutan tulipaloja.": "pelastaja~kokki/terveydenhoitaja"
  },
  "fill|Mikä ammatti se on? Kirjoita.": {
   "#occupations/firefighter": "pelastaja",
   "#occupations/cook": "kokki",
   "#occupations/janitor": "siivooja",
   "#occupations/librarian": "kirjastonhoitaja",
   "#occupations/barber": "kampaaja",
   "#skolskoterska": "terveydenhoitaja"
  }
 },
 "G1-661": {
  "tf|Pidetäänkö paikasta huolta? Ympyröi kyllä tai ei.": {
   "Lajittelemme roskat. #fi1-sk-sorterar": "kyllä",
   "Kastelemme taimia. #fi1-sy1-arrose": "kyllä",
   "Penkkiin piirretään. #fi1-sm-tagging": "ei",
   "Roska heitetään nurmikolle. #fi1-sy6-dechetparc": "ei",
   "Puusta katkaistaan oksia. #fi1-sm-knekkgrein": "ei",
   "Pidämme puron puhtaana. #fi1-sw-back": "kyllä",
   "Keräämme roskat säkkiin. #fi1-om-ruskpose": "kyllä"
  },
  "sort|Mihin se viedään? Rastita.": {
   "maitopurkki #fi1-op-mjolk": "kartonki",
   "munankuoret #fi1-om-eggeskall": "biojäte",
   "iso pullo #fi1-ow-petstor": "pantti",
   "pahvilaatikko #fi1-op-lada": "kartonki",
   "juomatölkki #fi1-ow-laskburk": "pantti",
   "omenankara #fi1-om-epleskrott": "biojäte"
  }
 },
 "G1-653": {
  "match|Mikä sääntö sopii paikkaan? Yhdistä viivalla.": {
   "ruokala #fi1-sm-ottaaruokaa": "Viemme astiat pois.",
   "bussi #vehicles/bus": "Käytämme turvavyötä.",
   "uimahalli #fi1-sm-svommehall": "Peseydymme ensin.",
   "suojatie #fi1-sm-kryssfelt": "Katsomme joka suuntaan.",
   "kirjasto #fi1-sp-bibliotek": "Puhumme hiljaa."
  },
  "ask|Missä lapset ovat? Rastita.": {
   "”Palauta lainat ajoissa.”": "kirjastossa~metsässä/liikuntasalissa",
   "”Ota sen verran kuin jaksat syödä.”": "ruokalassa~uimahallissa/pihalla",
   "”Kiinnitä vyö, nyt lähdetään.”": "bussissa~metsässä/kirjastossa",
   "”Pysähdy ja katso, ennen kuin astut tielle.”": "suojatien edessä~ruokalassa/kirjastossa",
   "”Peseydy, ennen kuin menet altaaseen.”": "uimahallissa~kirjastossa/bussissa"
  },
  "ask|Miksi sääntö on tehty? Rastita.": {
   "Miksi peseydymme ennen uimista?": "Vesi pysyy puhtaana.~Vesi lämpenee nopeammin./Opimme sukeltamaan paremmin.",
   "Miksi puhumme kirjastossa hiljaa?": "Muut saavat lukea rauhassa.~Kirjoja on silloin enemmän./Kirjasto menee kiinni.",
   "Miksi käytämme bussissa turvavyötä?": "Se suojaa, jos bussi jarruttaa.~Bussi kulkee sen avulla nopeammin./Istuin pysyy silloin lämpimänä."
  }
 },
 "G1-836": {
  "tf|Onko se ystävällistä? Ympyröi kyllä tai ei.": {
   "”Saanko tulla mukaan?” #fi1-sk-fraga": "kyllä",
   "”Tule sinäkin mukaan!” #fi1-sk-bjuder": "kyllä",
   "”Käytetään samoja kyniä.” #fi1-sk-delar": "kyllä",
   "”Anna tänne, se on minun!” #fi1-sy6-sol-tire": "ei",
   "”Mene pois siitä!” #fi1-sk-knuffar": "ei",
   "”Hähää, sinä itket!” #fi1-sk-skrattar": "ei",
   "”Tornisi on ruma.” #fi1-sk-river": "ei",
   "”Onko kaikki hyvin?” #fi1-sk-trostar": "kyllä",
   "”Et saa tulla mukaan.” #fi1-sk-ensam": "ei",
   "”Autanko sinut ylös?” #fi1-sk-hjalpupp": "kyllä"
  },
  "ask|Mitä voit sanoa tai tehdä? Rastita.": {
   "Haluat mukaan leikkiin. Mitä sanot?": "Saanko tulla mukaan?~Minä rikon teidän leikkinne!/Te olette tyhmiä.",
   "Joku on välitunnilla yksin. Mitä teet?": "Kysyn, lähteekö hän leikkimään.~Kävelen kauempaa ohi./Osoitan häntä ja nauran.",
   "Olitte riidassa. Mitä voit sanoa?": "Aloitetaanko alusta?~En puhu sinulle enää ikinä./Minä voitin, sinä hävisit.",
   "Tönäisit kaveria vahingossa. Mitä sanot?": "Anteeksi! Sattuiko sinuun?~Se oli sinun vikasi./Et saa itkeä.",
   "Pyysit anteeksi, mutta kaveri on yhä surullinen. Mitä teet?": "Annan hänelle aikaa.~Vaadin, että hän leppyy heti./Suutun hänelle.",
   "Kuulit vain toisen puolen riidasta. Mitä teet?": "Kysyn myös toiselta.~Päätän heti, kuka on syyllinen./Kerron siitä koko koululle.",
   "Kaverisi nauraa toisen puheelle. Mitä voit sanoa?": "Lopeta, tuo tuntuu pahalta.~Naura vielä kovempaa!/Matki sinäkin häntä!",
   "Uusi lapsi ei puhu vielä suomea. Miten pyydät hänet mukaan?": "Näytän käsillä ja eleillä, mitä leikimme.~Puhun hänelle nopeammin kuin muille./Odotan, että hän on oppinut kielen.",
   "Te haluatte saman pallon. Mikä on reilu ratkaisu?": "Pelaamme yhdessä.~Nopein saa pitää pallon./Piilotan pallon."
  },
  "tf|Auttaako se sopimaan riidan? Ympyröi kyllä tai ei.": {
   "Kuuntelen, mitä toinen sanoo.": "kyllä",
   "Pyydän anteeksi, jos tein väärin.": "kyllä",
   "Haukun häntä muille.": "ei",
   "Kerron riidasta luokalle vain oman puoleni.": "ei",
   "Rikon toisen piirustuksen.": "ei",
   "Sanon, etten koskaan leiki hänen kanssaan.": "ei",
   "Pyydän aikuista auttamaan.": "kyllä",
   "Kerron, miltä minusta tuntuu.": "kyllä",
   "Ehdotan, että aloitamme alusta.": "kyllä",
   "Huudan niin kovaa, ettei toinen saa puhua.": "ei"
  }
 },
 "G1-837": {
  "match|Mikä auttaa? Yhdistä viivalla.": {
   "Luokassa on kova melu. #fi1-sm-stoy": "kuulosuojaimet",
   "Teksti on pitkä. #fi1-om-langtekst": "äänikirja",
   "On vaikea istua paikallaan. #fi1-sm-uroligstol": "pieni tauko",
   "Kirjaimet ovat pieniä. #fi1-sm-smaabok": "suurennuslasi"
  },
  "ask|Mikä voi auttaa? Rastita.": {
   "Leo kirjoittaa hitaasti. Mikä auttaa häntä?": "Hän saa lisäaikaa.~Kaikki hoputtavat häntä./Hänen työnsä otetaan pois.",
   "Saara käyttää kuulolaitetta. Mikä auttaa häntä?": "Puhuja katsoo häneen päin.~Puhuja seisoo hänen takanaan./Kaikki puhuvat yhtä aikaa.",
   "Mira ei ymmärrä tehtävää. Mikä auttaa häntä?": "Hän kysyy uudelleen.~Hän piilottaa paperin./Hän esittää, että osaa.",
   "Uusi oppilas opettelee vielä suomea. Mikä auttaa häntä?": "Hän näkee sanan ja kuvan yhdessä.~Hänelle puhutaan hyvin nopeasti./Hänet jätetään yksin.",
   "Helmi kulkee pyörätuolilla. Mikä auttaa häntä?": "Tavarat eivät ole kulkutiellä.~Luokan ovi pidetään kiinni./Reput jätetään lattialle."
  }
 },
 "G1-773": {
  "tf|Kirjoita O (oikein) tai V (väärin).": {
   "Eniten ääniä saanut ehdotus voittaa.": "oikein",
   "Luokan pisin oppilas valitsee voittajan.": "väärin",
   "Luokkakokouksessa saa olla eri mieltä.": "oikein",
   "Vain opettaja saa äänestää.": "väärin",
   "Jokaisella on yksi ääni.": "oikein",
   "Kovimmin huutava päättää asian.": "väärin",
   "Jokainen saa ehdottaa.": "oikein",
   "Vanhin oppilas saa kaksi ääntä.": "väärin"
  }
 },
 "G1-654": {
  "tf|Onko se hyvä tapa toimia? Ympyröi kyllä tai ei.": {
   "Vuorottelen keinussa. #fi1-sk-b6": "kyllä",
   "Autan kaverin ylös. #fi1-sk-hjalpupp": "kyllä",
   "Piilotan toisen tavarat. #fi1-sy6-sol-cache": "ei",
   "Rikon toisen rakennuksen. #fi1-sk-river": "ei",
   "Tönin muita jonossa. #fi1-sk-knuffar": "ei",
   "Nauran toiselle. #fi1-sk-skrattar": "ei",
   "Lohdutan kaveria. #fi1-sk-trostar": "kyllä",
   "Palautan lompakon. #fi1-sm-lommebokgi": "kyllä",
   "Annan toisen käyttää kyniäni. #fi1-sk-delar": "kyllä"
  },
  "match|Mikä sana sopii? Yhdistä viivalla.": {
   "Lapset vuorottelevat keinussa. #fi1-sk-b6": "reilu",
   "Lapsi nostaa kaatuneen kaverin pystyyn. #fi1-sk-hjalpupp": "auttavainen",
   "Lapsi palauttaa lompakon. #fi1-sm-lommebokgi": "rehellinen"
  },
  "ask|Mitä teet? Rastita.": {
   "Pallosi rikkoo ikkunan. Kukaan ei nähnyt. Mikä on rehellistä?": "Kerron, että minä rikoin sen.~Sanon, että tuuli rikkoi sen./Juoksen heti kotiin.",
   "Uusi oppilas ei löydä naulakkoa. Miten autat?": "Näytän, missä se on.~Sanon: ”Etsi itse.”/Nauran hänelle.",
   "Saat kaupassa liikaa rahaa takaisin. Mikä on rehellistä?": "Annan liiat rahat takaisin.~Piilotan rahat taskuun./Ostan heti jäätelön.",
   "Kaikki haluavat keinua. Mikä on reilua?": "Keinumme vuorotellen.~Vahvin saa päättää./Kovimmin huutava saa keinun."
  },
  "fill|Mikä sana sopii? Kirjoita.": {
   "Joku palauttaa lompakon. Hän on #fi1-sm-lommebokgi": "rehellinen",
   "Joku nostaa kaverin ylös. Hän on #fi1-sk-hjalpupp": "auttavainen",
   "Joku antaa vuoron toiselle. Hän on #fi1-sk-b6": "reilu"
  }
 },
 "G1-043": {
  "match|Mikä oikeus se on? Yhdistä viivalla.": {
   "#recht-mitbestimmung": "mielipide",
   "#fi1-sk-kram": "rakkaus",
   "#recht-schutz": "suojelu",
   "#fi1-sk-hemmasjuk": "hoito",
   "#recht-spiel": "leikki",
   "#recht-bildung": "koulu"
  },
  "sort|Onko se oikeus vai toive? Rastita.": {
   "Saan tavata kavereita.": "oikeus",
   "Saan juoda puhdasta vettä.": "oikeus",
   "Saan oman ponin.": "toive",
   "Saan uuden puhelimen.": "toive",
   "Saan karkkia joka päivä.": "toive",
   "Saan ruokaa joka päivä.": "oikeus",
   "Saan mennä huvipuistoon.": "toive",
   "Saan puhua omaa äidinkieltäni.": "oikeus",
   "Saan valvoa koko yön.": "toive",
   "Saan apua, jos olen vaarassa.": "oikeus",
   "Saan asua turvallisessa kodissa.": "oikeus",
   "Saan nimen, kun synnyn.": "oikeus",
   "Saan syödä pizzaa joka ilta.": "toive",
   "Saan koiranpennun.": "toive",
   "Saan jättää läksyt tekemättä.": "toive",
   "Saan lentää kuuhun.": "toive",
   "Saan levätä, kun olen väsynyt.": "oikeus",
   "Saan sanoa mielipiteeni, kun asia koskee minua.": "oikeus",
   "Saan tabletin syntymäpäivänä.": "toive",
   "Saan tietää asioista, jotka koskevat minua.": "oikeus"
  },
  "ask|Mikä on totta? Rastita.": {
   "Kuka huolehtii siitä, että oikeudet toteutuvat?": "aikuiset~lapset yksin/ei kukaan",
   "Aatu teki väärin. Mitä hänen oikeuksilleen tapahtuu?": "Hänellä on ne yhä.~Hän menettää ne./Hän saa ne takaisin aikuisena.",
   "Kenellä on lapsen oikeudet?": "jokaisella lapsella~vain kilteillä lapsilla/vain koululaisilla",
   "Mihin lapsella on oikeus, kun hän on väsynyt?": "lepoon~lahjaan/omaan puhelimeen"
  }
 },
 "G1-846": {
  "match|Mikä perhe se on? Yhdistä viivalla.": {
   "#fi1-sy1-grandsparents": "mummo, ukki ja lapsi",
   "#fi1-sf-pappa": "isä ja kaksi lasta",
   "#fi1-sf-tvamammor": "kaksi äitiä ja kaksi lasta",
   "#fi1-sf-tvapappor": "kaksi isää ja yksi lapsi",
   "#fi1-sf-mamma": "äiti ja yksi lapsi",
   "#fi1-sf-mammapappa": "äiti, isä ja kaksi lasta"
  },
  "pick|Mitä jokainen lapsi tarvitsee? Rastita kaksi.": {
   "hoitoa sairaana #fi1-sk-hemmasjuk": "kyllä",
   "karkkeja #At the Supermarket/candy": "ei",
   "uusi puhelin #fi1-oy1-smartphone": "ei",
   "unta #fi1-sk-sover": "kyllä",
   "leija #toys/kite": "ei",
   "ruokaa #fi1-sp-lunch": "kyllä",
   "vaatteita #clothing/t-shirt": "kyllä",
   "iso televisio #platt-tv": "ei",
   "huolenpitoa #fi1-sk-kram": "kyllä"
  },
  "ask|Lue ja rastita.": {
   "Kuka laittaa Veeran luona päivällistä tiistaisin?": "ukki~äiti/mummo",
   "Milloin Joonaksen perhe siivoaa?": "lauantaisin~sunnuntaisin/maanantaisin",
   "Mitä kieltä puhutaan Joonaksen äidin luona?": "arabiaa~suomea/ruotsia",
   "Kuka lukee Veeralle iltaisin?": "mummo~ukki/äiti",
   "Montako kotia Joonaksella on?": "kaksi~yksi/kolme",
   "Kuinka monta äitiä Joonaksella on?": "kaksi~yksi/ei yhtään",
   "Mitä teksti kertoo molemmista lapsista?": "Heillä on isä.|Aikuinen pitää heistä huolta.~He asuvat rivitalossa./He ovat kesällä meren rannalla./Heillä on koira./He asuvat maalla.",
   "Kenen luona Samir on kesällä kaksi viikkoa?": "isän~isäpuolen/isoveljen",
   "Montako lasta perheessä on Elsan lisäksi?": "neljä~viisi/kuusi",
   "Kuka on Omarin luona yön, kun äiti on töissä?": "isoäiti~isä/naapuri",
   "Kuka asuu Samirin ja äidin kanssa?": "isäpuoli~isä/isoveli",
   "Mitä Omar syö aamulla, kun äiti on ollut yöllä töissä?": "puuroa~leipää/jogurttia",
   "Minä päivänä Ainon isoveli voi olla kotona?": "lauantaina~tiistaina/torstaina"
  }
 },
 "G1-657": {
  "pick|Kuka muistaa vanhoja aikoja? Rastita yksi kuva.": {
   "vauva #fi1-sy6-age-bebe": "ei",
   "mummo ja ukki #fi1-sy1-grandsparents": "kyllä",
   "pikkuveli #fi1-sy6-age-quatrepattes": "ei",
   "mummi #fi1-sm-mormor": "kyllä"
  },
  "tf|Kertooko vastaus vanhasta ajasta? Ympyröi kyllä tai ei.": {
   "Mitä ruokaa teillä syötiin?": "kyllä",
   "Pidätkö minun piirroksestani?": "ei",
   "Millaisia talvet olivat?": "kyllä",
   "Mitä ostat kaupasta huomenna?": "ei",
   "Onko nimesi Maija?": "ei",
   "Mitä leikit, kun olit pieni?": "kyllä",
   "Mitä kello on nyt?": "ei",
   "Miten kuljit kouluun?": "kyllä",
   "Millainen oli ensimmäinen opettajasi?": "kyllä",
   "Sataako ulkona?": "ei",
   "Mitä leluja sinulla oli?": "kyllä",
   "Miten vietitte juhlia, kun olit lapsi?": "kyllä",
   "Mitä teet ensi viikolla?": "ei",
   "Missä asuit, kun menit kouluun?": "kyllä",
   "Mikä on puhelinnumerosi?": "ei",
   "Onko sinulla nyt jano?": "ei"
  }
 },
 "G1-658": {
  "sort|Mitä koulussa oli ennen ja mitä on nyt? Rastita.": {
   "puu-uuni #fi1-oy1-poele": "ennen",
   "tietokone #fi1-ow-laptop": "nyt",
   "öljylamppu #fi1-ow-fotogen": "ennen",
   "kivitaulu #fi1-oy1-ardoise": "ennen",
   "tabletti #tablet-klick": "nyt",
   "kynä ja muste #fi1-oy1-porteplume": "ennen",
   "valkotaulu #classroom/whiteboard": "nyt",
   "äänikirja #fi1-ow-ljudbok": "nyt"
  },
  "match|Mitä käytämme nyt sen tilalla? Yhdistä viivalla.": {
   "käpylehmä #fi1-om-kapylehma": "pehmolelu",
   "kynä ja muste #fi1-oy1-porteplume": "kuulakärkikynä",
   "puu-uuni #fi1-oy1-poele": "patteri",
   "sukset koulutiellä #fi1-om-puusukset": "koulubussi",
   "kivitaulu #fi1-oy1-ardoise": "vihko"
  },
  "tf|Vain ennen vai myös nyt? Rastita.": {
   "Lapset opettelevat lukemaan.": "myös nyt",
   "Opettaja lämmittää luokan puilla.": "vain ennen",
   "Luokassa on opettaja.": "myös nyt",
   "Kylään tulee kiertokoulu.": "vain ennen",
   "Lapset leikkivät välitunnilla.": "myös nyt",
   "Lapset kirjoittavat kivitauluun.": "vain ennen",
   "Lapset kastavat kynän musteeseen.": "vain ennen",
   "Lapset laskevat.": "myös nyt"
  }
 },
 "G1-022": {
  "match|Mitä käytämme nyt? Yhdistä viivalla.": {
   "vesiämpäri #fi1-ow-vattenhink": "hana",
   "öljylamppu #fi1-ow-fotogen": "kattolamppu",
   "puuhella #fi1-ow-vedspis": "sähköliesi",
   "ulkohuussi #fi1-ow-utedass": "vessa",
   "puusohva #fi1-ow-soffa": "sänky",
   "pesusoikko #fi1-ow-tvattbalja": "pesukone"
  },
  "fill|Mihin sitä käytettiin? Kirjoita.": {
   "Puuhellalla laitettiin #fi1-ow-vedspis": "ruokaa",
   "Pesusoikossa pestiin #fi1-ow-tvattbalja": "vaatteita",
   "Öljylamppu antoi #fi1-ow-fotogen": "valoa",
   "Ämpärissä kannettiin #fi1-ow-vattenhink": "vettä"
  }
 },
 "G1-958": {
  "sort|Mitä sillä teet? Rastita.": {
   "äänikirja #fi1-ow-ljudbok": "kuuntelen",
   "lastenlehti #kinderzeitschrift": "luen",
   "radio #radio": "kuuntelen",
   "oma video #fi1-sm-filmlag": "katson",
   "televisio #around the house/television": "katson",
   "kirja #classroom/book": "luen",
   "sanomalehti #fi1-om-avis": "luen"
  },
  "tf|Sopiiko ruutu tähän hetkeen? Ympyröi kyllä tai ei.": {
   "Laskemme koulussa tabletilla. #tablet-klick": "kyllä",
   "On aika nukkua. #fi1-sk-sover": "ei",
   "Etsimme linnun nimeä. #fi1-sm-fuglskjerm": "kyllä",
   "Syömme yhdessä. #fi1-sp-lunch": "ei",
   "Pelaamme pihalla jalkapalloa. #fi1-sk-fotboll": "ei",
   "Soitamme mummille. #fi1-sm-bestemorskjerm": "kyllä",
   "Ylitän tietä. #fi1-sy6-tv-telephone": "ei",
   "Teemme yhdessä videota. #fi1-sm-filmlag": "kyllä",
   "Katsomme yhdessä videon ja puhumme siitä.": "kyllä",
   "Katson näyttöä vielä sängyssä yöllä.": "ei",
   "Etsimme netistä kakun ohjeen.": "kyllä",
   "Katson videota, kun kaveri kertoo surustaan.": "ei",
   "Lähetämme piirustuksen kuvana tädille.": "kyllä",
   "Pelaan, vaikka läksyt ovat tekemättä.": "ei",
   "Kuuntelemme äänikirjaa pitkällä automatkalla.": "kyllä",
   "Katson puhelinta portaissa.": "ei"
  },
  "ask|Mikä sopii parhaiten? Rastita.": {
   "Mainos tulee kesken videon. Mitä se haluaa?": "että ostan jotakin~että suljen videon/että soitan ystävälle",
   "Kaveri on kylässä, ja laitteita on yksi. Mikä sopii?": "pelata vuorotellen~pelata itse koko ajan/riidellä laitteesta",
   "Miksi ruutu kannattaa sulkea ennen nukkumaanmenoa?": "Nukahdan helpommin.~Aamulla ei saa pelata./Peli muistaa silloin pisteet.",
   "Olet pelannut kauan. Mistä huomaat, että on tauon aika?": "Silmiä kirvelee.~Peli on hauska./Ulkona alkaa sataa.",
   "Peli on 12-vuotiaille. Olet 7. Mitä teet?": "Valitsen toisen pelin.~Valehtelen ikäni./Pelaan sitä salaa."
  }
 },
 "G1-757": {
  "tf|Onko se totta vai satua? Rastita.": {
   "joutsen #laulujoutsen": "totta",
   "kotitonttu, joka vartioi taloa #fi1-ow-tomte": "satua",
   "keiju, jolla on taikasauva #fee": "satua",
   "maahinen, joka asuu maan alla #fi1-ow-vatte": "satua",
   "hirvi #animals/moose": "totta",
   "lepakko #animals/bat": "totta",
   "kettu #animals/fox": "totta",
   "karhu #forest creatures/bear": "totta"
  },
  "tf|Voiko se tapahtua oikeasti? Rastita.": {
   "Hyppäsin eilen narua.": "voi",
   "Joutsen lentää etelään syksyllä.": "voi",
   "Hirvi soitti minulle puhelimella.": "ei voi",
   "Pannukakku karkasi ja puhui.": "ei voi",
   "Kettu osti kaupasta makkaraa.": "ei voi",
   "Keiju muutti kurpitsan autoksi.": "ei voi",
   "Sänkyni lensi yöllä kuuhun.": "ei voi",
   "Hirvi ui järven yli.": "voi",
   "Mummi leipoi pullaa.": "voi",
   "Karhu nukkuu talvella pesässä.": "voi",
   "Isä paistaa lettuja.": "voi",
   "Saappaat juoksevat itse kouluun.": "ei voi",
   "Lohikäärme sammuttaa nuotion pyrstöllään.": "ei voi",
   "Orava lähettää tädille kortin.": "ei voi",
   "Etana voittaa auton kilpailussa.": "ei voi",
   "Kurki tanssii keväällä suolla.": "voi",
   "Luokka lähtee metsäretkelle.": "voi",
   "Jänis vaihtaa turkkinsa valkoiseksi talveksi.": "voi",
   "Lepakko nukkuu pää alaspäin.": "voi",
   "Kuu tulee kylään ja juo teetä.": "ei voi"
  },
  "ask|Mistä tiedät? Rastita.": {
   "Haluat tietää, mitä hirvi syö. Mistä etsit?": "tietokirjasta~satukirjasta/laulukirjasta",
   "Kirjassa kettu juttelee kukon kanssa. Mikä kirja se on?": "satukirja~tietokirja/sanakirja",
   "Sadussa karhu puhuu. Mikä sadussa on keksittyä?": "Karhu osaa puhua.~Karhulla on turkki./Karhu asuu metsässä.",
   "Mistä saat selville, onko asia totta?": "Kysyn aikuiselta tai tutkin asiaa.~Valitsen hauskimman vastauksen./Uskon ensimmäistä vastausta.",
   "Miksi satuja kerrotaan, vaikka ne ovat keksittyjä?": "Ne ovat hauskoja ja opettavat.~Niistä näkee, mitä huomenna tapahtuu./Ne ovat aina totta.",
   "Mainoksessa kissa soittaa kitaraa. Mitä ajattelet?": "Kuva on tehty koneella.~Kuva on varmasti totta./Jotkin kissat osaavat soittaa.",
   "Kaveri kertoo nähneensä keijun. Mitä voit kysyä?": "Mistä tiedät, että se oli keiju?~Saanko minäkin keijun?/Miksi et ottanut sitä kiinni?",
   "Kaksi lasta väittää eri asiaa hirvestä. Miten tarkistatte?": "Katsomme tietokirjasta.~Uskomme sitä, joka huutaa./Heitämme kolikkoa."
  }
 },
 "G1-666": {
  "sort|Onko se tavara vai palvelu? Rastita.": {
   "tuoli #furniture/chair": "tavara",
   "polkupyörä #toys/bicycle": "tavara",
   "pallo #toys/ball": "tavara",
   "hampaiden tarkastus #fi1-ow-tandlak": "palvelu",
   "bussimatka #fi1-sy6-qui-bus": "palvelu",
   "auton korjaus #occupations/mechanic": "palvelu",
   "hiustenleikkuu #occupations/barber": "palvelu",
   "leipä #bakery/bread": "tavara",
   "villapaita #fi1-ow-stickad": "tavara",
   "pöytälamppu": "tavara",
   "ikkunoiden pesu": "palvelu",
   "passikuvan ottaminen": "palvelu",
   "taksimatka": "palvelu",
   "uudet saappaat": "tavara",
   "tuore kala": "tavara",
   "kukkakimppu": "tavara",
   "uimaopetus": "palvelu"
  },
  "ask|Lue ja rastita.": {
   "Pyöräsi on rikki. Mitä palvelua tarvitset?": "pyörän korjausta~hiustenleikkuuta/uutta kypärää",
   "Bussinkuljettaja ajaa sinut uimahalliin. Mistä maksat?": "matkasta~koko bussista/uimapuvusta",
   "Puuseppä tekee pöydän ja myy sen. Mikä pöytä on?": "tavara~palvelu/lahja",
   "Leipuri myy sinulle leivän. Mikä leipä on?": "tavara~palvelu/ammatti",
   "Mitä saat kampaajalta?": "palvelun~polkupyörän/leivän",
   "Suutari korjaa vanhat kenkäsi. Mitä ostat?": "korjauksen~uudet kengät/kenkäkaupan",
   "Lainaat kirjan kirjastosta. Mitä kirjasto antaa?": "palvelun~palkan/lahjan",
   "Tarjoilija tuo leivän pöytään. Mikä on palvelua?": "leivän tuominen~leipä/pöytä",
   "Mistä maksat, kun kampaaja leikkaa hiuksesi?": "hänen työstään~hiuksista/saksista",
   "Miksi bussimatkaa ei voi viedä kotiin?": "Se on palvelu.~Se on tavara./Se on lahja."
  }
 },
 "G1-668": {
  "ask|Lue ja rastita.": {
   "Mitä säästäminen tarkoittaa?": "Panen rahaa talteen.~Käytän kaiken rahan./Annan rahani pois.",
   "Mikä toive ei maksa mitään?": "retki mummin kanssa metsään~uusi, sininen polkupyörä/lippu huvipuistoon perheelle",
   "Venla ostaa jäätelön purkin rahoilla. Mitä tapahtuu?": "Hän säästää kauemmin.~Hän saa toiveensa heti./Purkin rahat lisääntyvät.",
   "Samir saa lahjaksi 5 euroa ja panee ne purkkiin. Mitä tapahtuu?": "Toive toteutuu viikkoa aiemmin.~Toive tulee kalliimmaksi./Purkki tyhjenee.",
   "Elli ostaa jäätelön purkin rahoilla. Mitä tapahtuu?": "Hän säästää kauemmin.~Hän saa toiveensa heti./Purkin rahat lisääntyvät.",
   "Onni saa lahjaksi 5 euroa ja panee ne purkkiin. Mitä tapahtuu?": "Toive toteutuu viikkoa aiemmin.~Toive tulee kalliimmaksi./Purkki tyhjenee.",
   "Iris saa lahjaksi 3 euroa ja panee ne purkkiin. Mitä tapahtuu?": "Toive toteutuu viikkoa aiemmin.~Toive tulee kalliimmaksi./Purkki tyhjenee.",
   "Samir ostaa jäätelön purkin rahoilla. Mitä tapahtuu?": "Hän säästää kauemmin.~Hän saa toiveensa heti./Purkin rahat lisääntyvät.",
   "Elli saa lahjaksi 4 euroa ja panee ne purkkiin. Mitä tapahtuu?": "Toive toteutuu viikkoa aiemmin.~Toive tulee kalliimmaksi./Purkki tyhjenee.",
   "Onni ostaa jäätelön purkin rahoilla. Mitä tapahtuu?": "Hän säästää kauemmin.~Hän saa toiveensa heti./Purkin rahat lisääntyvät.",
   "Venla saa lahjaksi 4 euroa ja panee ne purkkiin. Mitä tapahtuu?": "Toive toteutuu viikkoa aiemmin.~Toive tulee kalliimmaksi./Purkki tyhjenee.",
   "Iris ostaa jäätelön purkin rahoilla. Mitä tapahtuu?": "Hän säästää kauemmin.~Hän saa toiveensa heti./Purkin rahat lisääntyvät."
  },
  "tf|Auttaako se säästämään? Ympyröi kyllä tai ei.": {
   "Odotan, vaikka se on vaikeaa.": "kyllä",
   "Mietin, mitä todella haluan.": "kyllä",
   "Vertaan hintoja kahdessa kaupassa.": "kyllä",
   "Ostan joka päivä karkkia.": "ei",
   "Ostan kaiken, mitä mainos ehdottaa.": "ei",
   "Jätän rahat pihalle.": "ei",
   "Käytän rahat heti ensimmäisenä päivänä.": "ei",
   "Panen rahat purkkiin.": "kyllä"
  }
 },
 "G1-766": {
  "match|Mikä juhla se on? Yhdistä viivalla.": {
   "#fi1-om-juletre": "joulu",
   "#fi1-om-ylioppilaslakki": "vappu",
   "#juhannuskokko": "juhannus",
   "#fi1-om-laskiaispulla": "laskiainen",
   "#fi1-ow-agg": "pääsiäinen",
   "#fi1-sm-aitienpaiva": "äitienpäivä",
   "#itsenaisyyspaivan-koti": "itsenäisyyspäivä"
  },
  "match|Milloin juhla on? Yhdistä viivalla.": {
   "vappu #fi1-om-ylioppilaslakki": "toukokuun 1. päivänä",
   "itsenäisyyspäivä #itsenaisyyspaivan-koti": "joulukuun 6. päivänä",
   "juhannus #juhannuskokko": "kesäkuussa",
   "laskiainen #fi1-om-laskiaispulla": "helmi- tai maaliskuussa"
  },
  "ask|Lue ja rastita.": {
   "Mikä juhla on joka vuosi samana päivänä?": "vappu~pääsiäinen/laskiainen",
   "Mikä juhla on noin seitsemän viikkoa ennen pääsiäistä?": "laskiainen~itsenäisyyspäivä/joulu",
   "Vappu oli eilen. Mikä kuukausi on nyt?": "toukokuu~huhtikuu/syyskuu",
   "Koulu loppui kolme viikkoa sitten. Mikä juhla on nyt?": "juhannus~äitienpäivä/vappu",
   "Mikä juhla on ennen joulua mutta isänpäivän jälkeen?": "itsenäisyyspäivä~vappu/juhannus"
  }
 },
 "G1-028": {
  "match|Mikä Suomen tunnus se on? Yhdistä viivalla.": {
   "#bjork": "rauduskoivu",
   "#abborre": "ahven",
   "#laulujoutsen": "laulujoutsen",
   "#forest creatures/bear": "karhu",
   "#fi1-om-kielo": "kielo",
   "#fi1-om-graniitti": "graniitti"
  },
  "tf|Onko se Suomen kansallinen tunnus? Ympyröi kyllä tai ei.": {
   "karhu #forest creatures/bear": "kyllä",
   "rauduskoivu #bjork": "kyllä",
   "auringonkukka #flowers/sunflower": "ei",
   "kielo #fi1-om-kielo": "kyllä",
   "hirvi #animals/moose": "ei",
   "kettu #animals/fox": "ei",
   "graniitti #fi1-om-graniitti": "kyllä",
   "siili #forest creatures/hedgehog": "ei",
   "ahven #abborre": "kyllä",
   "laulujoutsen #laulujoutsen": "kyllä"
  },
  "ask|Lue ja rastita.": {
   "Milloin lippu nostetaan aamulla salkoon?": "kello 8~kello 6/kello 12",
   "Mikä kuvio lipussa on?": "risti~tähti/ympyrä",
   "Montako kynttilää ikkunalla palaa itsenäisyyspäivän iltana?": "kaksi~yksi/neljä",
   "Mikä eläin on Suomen vaakunassa?": "leijona~karhu/hirvi",
   "Mikä juhla on 6. joulukuuta?": "itsenäisyyspäivä~juhannus/pääsiäinen",
   "Mikä on Suomen pääkaupunki?": "Helsinki~Turku/Tukholma",
   "Minä päivänä Suomen lippu nostetaan salkoon?": "itsenäisyyspäivänä~laskiaisena/palmusunnuntaina"
  },
  "fill|Kirjoita tunnuksen nimi.": {
   "Kansalliskivi on #fi1-om-graniitti": "graniitti",
   "Kansalliskukka on #fi1-om-kielo": "kielo",
   "Kansallislintu on #laulujoutsen": "laulujoutsen",
   "Kansalliskala on #abborre": "ahven",
   "Kansalliseläin on #forest creatures/bear": "karhu",
   "Kansallispuu on #bjork": "rauduskoivu"
  }
 },
 "G1-775": {
  "match|Mikä sana sopii kuvaan? Yhdistä viivalla.": {
   "#christmas/gingerbread": "piparkakku",
   "#fi1-om-lahjapaketti": "joululahja",
   "#fi1-om-juletre": "joulukuusi",
   "#fi1-om-adventslys": "adventtikynttilät",
   "#grot": "riisipuuro",
   "#luciakrona": "Lucian kruunu"
  },
  "sort|Kuuluuko se kristittyjen kertomukseen vai onko se tapa? Rastita.": {
   "lapsi seimessä #jul-stall": "kertomus",
   "paimenet ja enkeli #jul-herdar": "kertomus",
   "piparkakut #christmas/gingerbread": "tapa",
   "lahjat #fi1-om-lahjapaketti": "tapa",
   "riisipuuro #grot": "tapa",
   "joulukuusi #fi1-om-juletre": "tapa",
   "tietäjät ja tähti #jul-visemannen": "kertomus"
  },
  "fill|Mikä se on? Kirjoita.": {
   "#grot": "riisipuuro",
   "#christmas/gingerbread": "piparkakku",
   "#fi1-om-juletre": "joulukuusi",
   "#fi1-om-lahjapaketti": "joululahja",
   "#fi1-om-adventslys": "adventtikynttilät"
  },
  "ask|Lue ja rastita.": {
   "Mistä kaupungista joulurauha julistetaan?": "Turusta~Helsingistä/Oulusta",
   "Minä päivänä on Lucian päivä?": "13. joulukuuta~1. joulukuuta/24. joulukuuta",
   "Montako kynttilää adventtina sytytetään?": "neljä~kaksi/kymmenen",
   "Milloin on jouluaatto?": "24. joulukuuta~6. joulukuuta/31. joulukuuta"
  }
 },
 "G1-776": {
  "ask|Mitä kertomuksessa sanotaan? Rastita.": {
   "Missä paimenet olivat, kun he kuulivat uutisen?": "kedolla~veneessä/torilla",
   "Mitä tietäjillä oli mukanaan?": "lahjoja~lampaita/kirjoja",
   "Miksi kristityt viettävät joulua?": "He muistavat Jeesuksen syntymää.~He toivovat paljon lunta./He juhlivat vuoden vaihtumista.",
   "Miksi Jeesus nukkui seimessä?": "Majatalossa ei ollut tilaa.~Ulkona oli liian kuuma./Kaupungissa ei ollut taloja.",
   "Missä kaupungissa Maria asui ensin?": "Nasaretissa~Betlehemissä/Roomassa"
  },
  "tf|Mitä kertomuksessa sanotaan? Kirjoita O (oikein) tai V (väärin).": {
   "Tietäjät seurasivat tähteä.": "oikein",
   "Paimenet jäivät kedolle nukkumaan.": "väärin",
   "Jeesus syntyi Nasaretissa.": "väärin",
   "Maria pani lapsen nukkumaan seimeen.": "oikein",
   "Enkeli tuli Nasaretiin.": "oikein",
   "Paimenet kuulivat uutisen yöllä.": "oikein",
   "Paimenet olivat torilla.": "väärin",
   "Tietäjät asuivat seimen vieressä.": "väärin"
  }
 },
 "G2-910": {
  "sort|Kuka tekee niin kertomuksessa? Rastita.": {
   "juhlii joulukuussa": "Eetu",
   "panee pöydälle peilin ja versoja #fi1-sm-nouruz": "Darja",
   "syö nakkeja ja perunasalaattia #fi1-om-nakit": "Eetu",
   "syö täytettyjä nyyttejä #fi1-om-nyytit": "Mei",
   "katsoo ilotulitusta #neujahr": "Eetu",
   "saa punaisen kuoren #fi1-om-hongbao": "Mei",
   "juhlii, kun kevät alkaa": "Darja",
   "sanoo ”Nouruz mobarak!”": "Darja",
   "ripustaa punaisia lyhtyjä #fi1-om-punalyhty": "Mei",
   "syö hyvää ruokaa": "molemmat",
   "tapaa isovanhempia #fi1-sy1-grandsparents": "molemmat",
   "juhlii uutta vuotta": "molemmat"
  },
  "tf|Kirjoita O (oikein) tai V (väärin).": {
   "Molemmat perheet toivottavat hyvää juhlaa.": "oikein",
   "Darjan uusi vuosi alkaa joulukuussa.": "väärin",
   "Darjan isovanhemmat eivät tule juhlaan.": "väärin",
   "Eetun perhe syö kalaa ja riisiä.": "väärin",
   "Molemmat perheet syövät nakkeja.": "väärin",
   "Kumpikin perhe syö juhlaruokaa.": "oikein",
   "Isovanhemmat ovat mukana molemmissa juhlissa.": "oikein",
   "Mein kotona on punaisia lyhtyjä.": "oikein",
   "Mein isovanhemmat eivät tule juhlaan.": "väärin",
   "Eetu saa punaisen kuoren.": "väärin",
   "Darjan juhla on keväällä.": "oikein",
   "Molemmat perheet katsovat ilotulitusta.": "väärin",
   "Mein uusi vuosi alkaa joulukuussa.": "väärin"
  }
 },
 "G1-044": {
  "ask|Lue ja rastita.": {
   "Mikä on Suomen kansallislaulu?": "Maamme~Jaakko kulta/Piiri pieni pyörii",
   "Minä päivänä on itsenäisyyspäivä?": "6. joulukuuta~24. joulukuuta/1. toukokuuta",
   "Minä vuonna Suomi itsenäistyi?": "vuonna 1917~vuonna 2017/vuonna 1817",
   "Kuka kutsuu vieraat Linnan juhliin?": "presidentti~opettaja/kuningas",
   "Mitä itsenäisyys tarkoittaa?": "Suomi päättää itse asioistaan.~Suomi on maailman suurin maa./Suomessa ei ole lakeja.",
   "Kuka päättää Suomen laeista?": "eduskunta~naapurimaan kuningas/Suomen pankki",
   "Mummi on 70-vuotias. Oliko Suomi itsenäinen, kun hän syntyi?": "Kyllä, se oli jo itsenäinen.~Ei, se itsenäistyi vasta myöhemmin./Suomea ei ollut silloin olemassa.",
   "Miksi 6. joulukuuta on Suomen juhlapäivä?": "Silloin Suomi itsenäistyi.~Silloin on vuoden lyhin päivä./Silloin lapset saavat lahjoja.",
   "Miksi koulussa juhlitaan jo ennen 6. joulukuuta?": "Itsenäisyyspäivä on vapaapäivä.~Juhlapäivä vaihtuu joka vuosi./Juhla kestää koko viikon."
  }
 },
 "G1-047": {
  "match|Lue virke. Yhdistä se kuvaan.": {
   "Rattikelkassa on ohjauspyörä.": "kuva: Rattikelkassa on ohjauspyörä.",
   "Lounaaksi on hernekeittoa.": "kuva: Lounaaksi on hernekeittoa.",
   "Pullassa on kermavaahtoa.": "kuva: Pullassa on kermavaahtoa.",
   "Liukuri on pyöreä.": "kuva: Liukuri on pyöreä.",
   "Laskiaisena lasketaan mäkeä.": "kuva: Laskiaisena lasketaan mäkeä."
  },
  "pick|Mitkä ovat hyviä mäen sääntöjä? Rastita kaksi.": {
   "Kävelen ylös mäen reunaa #fi1-sm-ylosreunaa": "kyllä",
   "Käytän kypärää #fi1-sm-makikypara": "kyllä",
   "Seison keskellä mäkeä #fi1-sm-keskellamakea": "ei",
   "Lasken tielle asti #fi1-sm-makitie": "ei"
  },
  "tf|Kirjoita O (oikein) tai V (väärin).": {
   "Pulkka liukuu hyvin kovalla lumella.": "oikein",
   "Monessa koulussa lasketaan laskiaisena mäkeä.": "oikein",
   "Laskiaispulla syödään jouluna.": "väärin",
   "Pulkka liukuu hyvin hiekassa.": "väärin",
   "Mäessä on turvallista laskea, kun joku seisoo edessä.": "väärin",
   "Hernekeiton kanssa syödään usein sinappia.": "oikein",
   "Laskiainen on kesällä.": "väärin",
   "Laskiainen on ennen pääsiäistä.": "oikein"
  }
 },
 "G1-024": {
  "match|Mikä sana sopii kuvaan? Yhdistä viivalla.": {
   "#fi1-ow-tomgrav": "tyhjä hauta",
   "#rairuoho": "rairuoho",
   "#fi1-om-mammi": "mämmi",
   "#fi1-ow-korset": "risti",
   "#fi1-om-virpomisvitsa": "virpomisvitsa",
   "#fi1-ow-agg": "maalattu muna"
  },
  "sort|Kuuluuko se kristittyjen kertomukseen vai onko se tapa? Rastita.": {
   "tyhjä hauta #fi1-ow-tomgrav": "kertomus",
   "rairuoho #rairuoho": "tapa",
   "mämmi #fi1-om-mammi": "tapa",
   "virpomisvitsa #fi1-om-virpomisvitsa": "tapa",
   "maalattu muna #fi1-ow-agg": "tapa",
   "Jeesus ja aasi #fi1-sw-palmson": "kertomus",
   "risti #fi1-ow-korset": "kertomus"
  },
  "ask|Lue ja rastita.": {
   "Mitä virpomisvitsaan sidotaan?": "höyheniä~käpyjä/kynttilöitä",
   "Minä päivänä hauta oli kertomuksessa tyhjä?": "sunnuntaina~perjantaina/torstaina",
   "Miksi rairuoho kylvetään ennen pääsiäistä?": "Se ehtii kasvaa.~Se kukkii./Se on halpaa.",
   "Mitä virpoja antaa?": "koristellun oksan~hernekeittoa/joulukortin",
   "Mitä kristityt uskovat pääsiäisenä?": "Jeesus elää.~Kevät tulee./Lumi sulaa.",
   "Millä ihmiset tervehtivät Jeesusta kertomuksessa?": "palmunoksilla~lipuilla/kynttilöillä"
  }
 },
 "G1-023": {
  "sort|Tapahtuuko se ramadanin aikana vai juhlassa? Rastita.": {
   "Illalla syödään ensin taateli.": "ramadan",
   "Perhe odottaa auringonlaskua.": "ramadan",
   "Aikuiset eivät syö päivällä.": "ramadan",
   "Amina pukee hienoimmat vaatteensa.": "juhla",
   "Sanotaan: ”Id mubarak!”": "juhla",
   "Perhe käy sukulaisten luona.": "juhla",
   "Lapset saavat lahjoja.": "juhla"
  },
  "tf|Mitä kertomuksessa sanotaan? Kirjoita O (oikein) tai V (väärin).": {
   "Perhe käy sukulaisten luona.": "oikein",
   "Ramadan kestää kuukauden.": "oikein",
   "Juhlapäivänä paastotaan.": "väärin",
   "Kaikkien lasten pitää paastota.": "väärin",
   "Ramadan kestää yhden päivän.": "väärin",
   "Juhla on ennen ramadania.": "väärin",
   "Lapset saavat makeisia.": "oikein",
   "Perhe antaa niille, joilla on vähän.": "oikein"
  },
  "ask|Lue ja rastita.": {
   "Mitä juhlassa toivotetaan?": "Id mubarak!~Hyvää joulua!/Hyvää juhannusta!",
   "Mitä moni syö ensin illalla?": "taatelin~kananmunan/porkkanan",
   "Mitä muslimien kalenteri seuraa?": "kuuta~säätä/lukuvuotta",
   "Kenen ei tarvitse paastota?": "pienten lasten~Aminan isän/kaikkien aikuisten"
  }
 },
 "G1-026": {
  "match|Mihin juhlaan se kuuluu? Yhdistä viivalla.": {
   "valkovuokot #fi1-om-valkovuokko": "äitienpäivä",
   "koulun viimeinen päivä #fi1-sm-kevatjuhla": "kevätjuhla",
   "munkki ja serpentiini #vappumunkki": "vappu",
   "kokko järven rannalla #juhannuskokko": "juhannus"
  },
  "sort|Kuuluuko se vappuun vai juhannukseen? Rastita.": {
   "sima #sima": "vappu",
   "munkki #vappumunkki": "vappu",
   "vuoden valoisin yö #weather/sun": "juhannus",
   "koivu oven vieressä #bjork": "juhannus",
   "kokko #juhannuskokko": "juhannus",
   "ylioppilaslakki #fi1-om-ylioppilaslakki": "vappu",
   "tippaleipä": "vappu",
   "opiskelijan valkoinen lakki": "vappu",
   "koivunoksat oven vieressä": "juhannus",
   "ilmapallot": "vappu",
   "kukkaseppele": "juhannus",
   "saunavihta": "juhannus",
   "serpentiini": "vappu",
   "keskikesän valoisa yö": "juhannus"
  },
  "ask|Lue ja rastita.": {
   "Miksi kokko poltetaan rannalla?": "Vesi on lähellä.~Siellä on puita./Siellä on lämmin.",
   "Ketä muuta onnitellaan äitienpäivänä?": "isoäitiä~pikkuveljeä/naapuria",
   "Milloin kokkoa ei saa polttaa?": "kun on metsäpalovaroitus~kun yö on valoisa/kun on lämmintä",
   "Kesäloma alkoi eilen. Mikä juhla on vielä tulossa?": "juhannus~vappu/laskiainen",
   "Mikä tekee juhannusyöstä valoisan?": "aurinko~kuu/katulamppu"
  }
 },
 "G1-979": {
  "ask|Mitä voit tehdä? Rastita.": {
   "Löydät naulakolta kahden euron kolikon. #fi1-om-kolikko": "Vien sen opettajalle.|Kysyn, kuka on hukannut rahaa.~Panen sen taskuun enkä sano mitään.",
   "Yksi lapsi ei pääse mukaan leikkiin. #fi1-sk-ensam": "Sanon: ”Tule meidän kanssamme!”|Pyydän aikuista auttamaan.~Sanon, että leikki on täynnä.",
   "Rikoit maljakon. Kukaan ei nähnyt sitä. #fi1-om-knustvase": "Haen aikuisen ja kerron hänelle.|Kerron, että minä rikoin sen.~Sanon, että koira teki sen.",
   "Kaksi lasta haluaa viimeisen pullan. #fi1-sm-viimeinenpulla": "Heitämme noppaa pullasta.|Puolitamme pullan.~Nappaan sen ja juoksen pois.",
   "Voitit pelin, ja kaverisi itkee. Mitä teet?": "Sanon, että hän pelasi hyvin.~Huudan, että olen paras./Nauran hänelle.",
   "Luokassa on uusi lapsi. Hän istuu yksin. Mitä teet?": "Kysyn, tuleeko hän viereeni.~Vaihdan paikkaa kauemmas./Kuiskin hänestä muille.",
   "Löydät pihalta linnun, joka ei pääse lentoon. Mitä teet?": "Haen aikuisen katsomaan.~Heitän sen ilmaan./Vien sen salaa kotiin.",
   "Lupasit auttaa ukkia, mutta kaveri pyytää uimaan. Mitä teet?": "Autan ensin ukkia.~Unohdan lupaukseni./Sanon ukille, että olen kipeä.",
   "Sait vahingossa kaksi karkkia, ja kaveri jäi ilman. Mitä teet?": "Annan toisen hänelle.~Syön molemmat nopeasti./Sanon, että sain vain yhden.",
   "Kaveri kertoo sinulle salaisuuden: hän pelkää pimeää. Mitä teet?": "En kerro siitä muille.~Kerron sen välitunnilla kaikille./Sammutan valot, jotta hän pelästyy."
  }
 },
 "G1-021": {
  "match|Mitä kuvassa tapahtuu? Yhdistä viivalla.": {
   "#fi1-sm-tanssi": "Otto tanssii.",
   "#fi1-sm-polttopuut": "Äiti kantaa polttopuita.",
   "#fi1-sm-pinkkireppu": "Eino pitää vaaleanpunaisesta repusta.|Samir pitää vaaleanpunaisesta repusta.|Onni pitää vaaleanpunaisesta repusta.|Aatu pitää vaaleanpunaisesta repusta.|Leo pitää vaaleanpunaisesta repusta.",
   "#fi1-sm-jaakiekko": "Ella pelaa jääkiekkoa.",
   "#fi1-sm-ompelu": "Aaro ompelee tyynyä."
  },
  "tf|Kirjoita O (oikein) tai V (väärin).": {
   "Kaikki saavat itkeä, kun sattuu.": "oikein",
   "Majan rakentaminen on poikien työtä.": "väärin",
   "Vaaleanpunainen on tyttöjen väri.": "väärin",
   "Ruoanlaitto on äidin työtä.": "väärin",
   "Tyttö saa itkeä, mutta poika ei saa.": "väärin",
   "Isä voi ommella verhot.": "oikein",
   "Jääkiekko sopii tytöille ja pojille.": "oikein",
   "Äiti voi korjata auton.": "oikein",
   "Poika saa tanssia balettia.": "oikein",
   "Autoleikit ovat vain pojille.": "väärin",
   "Tyttö osaa korjata pyörän, kun hän on oppinut sen.": "oikein",
   "Poika ei saa pitää koruja.": "väärin",
   "Ammatin oppii opiskelemalla.": "oikein",
   "Siivoaminen kuuluu tytöille.": "väärin",
   "Tytön pitää leikkiä hiljaa.": "väärin",
   "Nukella leikkii se, joka haluaa.": "oikein",
   "Auton ajaminen on isän tehtävä.": "väärin",
   "Isä voi jäädä kotiin hoitamaan vauvaa.": "oikein",
   "Pitkä tukka sopii kenelle tahansa.": "oikein",
   "Pojan pitää valita sininen takki.": "väärin"
  },
  "ask|Lue ja rastita.": {
   "Kuka kotona voi pestä pyykkiä?": "jokainen, joka on oppinut sen~vain äiti/vain mummo",
   "Kaupassa lukee: ”Tyttöjen lelut.” Eero haluaa sieltä nuken. Mitä ajattelet?": "Lelut kuuluvat kaikille.~Eero saa ostaa vain auton./Eeron pitää kysyä tytöiltä.",
   "Ella haluaa mukaan jääkiekkoon. Mitä sanot?": "Tule mukaan pelaamaan!~Tämä on poikien peli./Saat vain katsoa.",
   "Kuka voi olla isona pelastaja?": "jokainen, joka opiskelee~vain pitkä mies/vain pelastajan lapsi",
   "Joku sanoo Otolle: ”Tanssi on vain tytöille.” Mitä voit vastata?": "Kaikki saavat tanssia.~Lopeta sitten koko tanssiminen./Tanssi salaa kotona.",
   "Mistä tiedät, mistä kaveri pitää?": "Kysyn häneltä.~Katson, onko hän tyttö vai poika./Katson hänen reppunsa väriä."
  }
 },
 "G1-980": {
  "match|Mikä kuva sopii kertomukseen? Yhdistä viivalla.": {
   "Kalevala: ”Maailma syntyi linnun munasta.”": "kuva: Kalevala",
   "Monet hindut: ”Lootuksenkukasta tuli Brahma, joka loi maailman.”": "kuva: monet hindut",
   "Tutkijat: ”Kaikki alkoi alkuräjähdyksestä.”": "kuva: tutkijat",
   "Kristityt ja juutalaiset: ”Jumala loi valon, eläimet ja ihmiset.”": "kuva: kristityt ja juutalaiset",
   "Kalevala: ”Keltuaisesta tuli aurinko.”": "kuva: Kalevala",
   "Tutkijat: ”Kaikki oli ensin hyvin pientä ja kuumaa.”": "kuva: tutkijat",
   "Kristityt ja juutalaiset: ”Jumala loi meren ja maan.”": "kuva: kristityt ja juutalaiset",
   "Monet hindut: ”Kaunis kukka nousi vedestä, ja siitä tuli Brahma.”": "kuva: monet hindut"
  },
  "match|Kuka kertoo näin? Yhdistä viivalla.": {
   "”Kaunis kukka nousi vedestä, ja siitä tuli Brahma.”": "monet hindut",
   "”Jumala loi valon, eläimet ja ihmiset.”": "kristityt ja juutalaiset",
   "”Kaikki oli ensin hyvin pientä ja kuumaa.”": "tutkijat",
   "”Keltuaisesta tuli aurinko.”": "Kalevala",
   "”Jumala loi meren ja maan.”": "kristityt ja juutalaiset",
   "”Lootuksenkukasta tuli Brahma, joka loi maailman.”": "monet hindut",
   "”Kaikki alkoi alkuräjähdyksestä.”": "tutkijat",
   "”Maailma syntyi linnun munasta.”": "Kalevala"
  }
 },
 "G1-046": {
  "match|Mikä se on? Yhdistä viivalla.": {
   "#altare": "alttari",
   "#gravsten": "hautakivi",
   "#kyrkklocka": "kello",
   "#fi1-om-tsasouna": "tsasouna",
   "#fi1-om-urut": "urut"
  },
  "match|Mitä siitä tiedetään? Yhdistä viivalla.": {
   "saarnatuoli #predikstol": "paikka, josta pappi puhuu",
   "kello #kyrkklocka": "esine, joka soi tapulissa",
   "hautakivi #gravsten": "muistomerkki, jossa on nimi ja vuosia",
   "tsasouna #fi1-om-tsasouna": "ortodoksien pieni rukoushuone",
   "kastemalja #dopfunt": "astia, josta valellaan vettä vauvan päähän",
   "urut #fi1-om-urut": "iso soitin, joka säestää laulua"
  },
  "tf|Kirjoita O (oikein) tai V (väärin).": {
   "Kirkossa puhutaan hiljaisella äänellä.": "oikein",
   "Kuka tahansa saa käydä katsomassa kirkkoa.": "oikein",
   "Hautausmaalla kuljetaan rauhallisesti.": "oikein",
   "Tapuli on hautausmaan portti.": "väärin",
   "Kastemalja on kynttilöitä varten.": "väärin",
   "Kirkkoon pääsee vain jouluna.": "väärin",
   "Hautausmaalla saa pelata jalkapalloa.": "väärin",
   "Hautakivessä on kuolleen nimi.": "oikein"
  }
 },
 "G1-983": {
  "tf|Mitä kertomuksessa sanotaan? Kirjoita O (oikein) tai V (väärin).": {
   "Kamelilla on nälkä.": "oikein",
   "Kameli itkee, koska sataa.": "väärin",
   "Muhammad kävelee kamelin ohi.": "väärin",
   "Kameli on syönyt liikaa.": "väärin",
   "Omistaja on nuori mies.": "oikein",
   "Kameli seisoo puutarhassa.": "oikein",
   "Kameli juoksee karkuun.": "väärin",
   "Kameli on tehnyt liikaa työtä.": "oikein",
   "Kamelia ei ole hoidettu hyvin.": "oikein",
   "Muhammad haluaa tietää, kenen kameli on.": "oikein",
   "Kameli on eksynyt metsään.": "väärin",
   "Muhammad ottaa kamelin itselleen.": "väärin",
   "Omistaja saa kiitoksen hyvästä hoidosta.": "väärin",
   "Kameli rauhoittuu, kun sitä silitetään.": "oikein",
   "Kameli on iloinen, kun Muhammad tulee.": "väärin",
   "Omistaja kuulee, että eläin on hänen vastuullaan.": "oikein"
  },
  "ask|Mitä kertomuksessa sanotaan? Rastita.": {
   "Mitä Muhammad haluaa tietää?": "kenen kameli se on~mikä kamelin nimi on/kuinka vanha kameli on",
   "Mitä omistajan pitää tehdä?": "hoitaa eläintä hyvin~myydä eläin torilla/antaa eläimelle lisää työtä",
   "Miten Muhammad rauhoittaa kamelin?": "Hän silittää sitä.~Hän laulaa sille./Hän sitoo sen puuhun."
  }
 },
 "G1-984": {
  "ask|Mitä kertomuksessa sanotaan? Rastita.": {
   "Kuka ampui nuolen?": "Devadatta~Siddhartha/viisas mies",
   "Mitä kertomus haluaa opettaa?": "Elävää ei saa vahingoittaa.~Pitää harjoitella ampumista./Joutsenet ovat vaarallisia.",
   "Missä Siddhartha kävelee, kun joutsen putoaa?": "puutarhassa~rannalla/kaupungissa",
   "Mitä sukua Devadatta on Siddharthalle?": "serkku~veli/setä",
   "Kuka saa joutsenen viisaan miehen mielestä?": "se, joka pelastaa sen~se, joka ampui sen/se, joka tuli ensin"
  },
  "tf|Mitä kertomuksessa sanotaan? Kirjoita O (oikein) tai V (väärin).": {
   "Kumpikin serkku haluaa joutsenen.": "oikein",
   "Joutsen saa lähteä, kun se on terve.": "oikein",
   "Joutsen kuuluu sille, jonka nuoli osui.": "väärin",
   "Siddhartha pitää joutsenen häkissä.": "väärin",
   "Devadatta hoitaa haavan.": "väärin",
   "Joutsen putosi, koska sen siipi oli märkä.": "väärin",
   "Siddhartha ei ampunut nuolta.": "oikein",
   "Viisas mies kuuntelee, ennen kuin päättää.": "oikein"
  }
 }
};
