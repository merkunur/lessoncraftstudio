/**
 * _no-world-1-facts.js: what is true on the pages of batch no-world-1, question by question, read one by one by the author apart
 * from the banks (answer~wrong answers; two right answers that never stand together: a|b). verify-no-world-1.js compares every
 * page with it; a sentence that is not here has not been read and fails. What a drawing decides is worked out by the gate.
 */
'use strict';
/** where the letters of the two labelled drawings stand (measured on the picture) */
const PLACE = { 'G1-754': { krona: [54, 34], 'en grein': [246, 62], stammen: [54, 138], 'røttene': [54, 214] }, 'G1-769': { hatten: [82, 44], skivene: [346, 118], stilken: [92, 136], 'trådene i jorda': [350, 204] } };
const NOAH = [['Noa bygger en ark. #bibel-noa-1', 'Dyrene kommer to og to. #bibel-noa-2', 'Det regner og regner. #bibel-noa-3', 'Regnbuen kommer på himmelen. #bibel-noa-4']];
const FACTS = {
 "G1-754": {
  "sort|Løvtre eller bartre? Kryss av.": {
   "kongle fra gran #grankotte": "bartre",
   "kongle fra furu #tallkotte": "bartre",
   "blad fra rogn #ronnlov": "løvtre",
   "kvist fra furu #tallkvist": "bartre",
   "blad fra eik #eichenblatt": "løvtre",
   "kvist fra gran #fichtenzweig": "bartre",
   "blad fra bjørk #bjorklov": "løvtre",
   "blad fra lønn #no1-oy1-feuilleErable": "løvtre"
  },
  "match|Hva gjør delen? Trekk strek.": {
   "røttene": "suger opp vann fra jorda",
   "bladene": "fanger lyset fra sola",
   "barken": "verner treet, som en jakke",
   "stammen": "holder treet oppe"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Bjørka mister bladene om høsten.": "sant",
   "Bjørka har nåler.": "usant",
   "Røttene er øverst på treet.": "usant",
   "Greinene vokser ut fra stammen.": "sant",
   "Grana mister alle nålene om høsten.": "usant",
   "Grana har nåler hele året.": "sant",
   "Stammen vokser ut fra et blad.": "usant",
   "Røttene er nede i jorda.": "sant"
  }
 },
 "G1-764": {
  "ask|Hvilket tre er jeg? Kryss av.": {
   "Kongla mi er lang og henger ned.": "grana~rogna/lønna",
   "Nålene mine sitter to og to.": "furua~grana/rogna",
   "Barken min er hvit.": "bjørka~furua/grana",
   "Bærene mine er røde. Fuglene liker dem.": "rogna~furua/bjørka",
   "Frøet mitt snurrer som en propell.": "lønna~eika/rogna",
   "Nøttene mine har en liten hatt.": "eika~rogna/bjørka"
  },
  "ask|Hvilket tre er jeg? Les og kryss av.": {
   "Barken min er hvit.": "bjørka~furua/grana",
   "Frøet mitt snurrer som en propell.": "lønna~eika/rogna",
   "Nålene mine sitter to og to.": "furua~grana/rogna",
   "Kongla mi er lang og henger ned.": "grana~rogna/lønna",
   "Bærene mine er røde. Fuglene liker dem.": "rogna~furua/bjørka",
   "Nøttene mine har en liten hatt.": "eika~rogna/bjørka"
  },
  "match|Hvilket blad eller hvilken kvist hører til? Trekk strek.": {
   "den lange kongla #grankotte": "kvisten fra gran",
   "raklene #bjorkhange": "bladet fra bjørk",
   "bærene #ronnbar": "bladet fra rogn",
   "nesene #ahornfrucht": "bladet fra lønn",
   "eikenøtta #no1-oy1-gland": "bladet fra eik"
  },
  "match|Hva hører til samme tre? Trekk strek.": {
   "den lille, runde kongla #tallkotte": "kvisten fra furu",
   "den lange kongla #grankotte": "kvisten fra gran",
   "nesene #ahornfrucht": "bladet fra lønn",
   "raklene #bjorkhange": "bladet fra bjørk",
   "eikenøtta #no1-oy1-gland": "bladet fra eik",
   "bærene #ronnbar": "bladet fra rogn"
  },
  "fill|Hvilket tre er det fra? Skriv.": {
   "#tallkvist": "furu",
   "#bjorklov": "bjørk",
   "#ronnlov": "rogn",
   "#eichenblatt": "eik",
   "#no1-oy1-feuilleErable": "lønn",
   "#fichtenzweig": "gran"
  }
 },
 "G1-769": {
  "tf|Er det lurt? Kryss av.": {
   "Vi viser soppen til en voksen. #no1-sp-svampvisa": "ja",
   "Vi gir soppen til hunden. #animals/dog": "nei",
   "Vi vasker hendene etter turen. #tvatta": "ja",
   "Vi putter soppen i munnen. #karljohan": "nei",
   "Vi tegner soppen. #no1-om-sopptegning": "ja",
   "Vi ser på soppen med lupe. #lupp": "ja",
   "Vi smaker på soppen. #no1-om-fluesopp": "nei",
   "Vi spiser en sopp vi fant. #kantarell": "nei"
  },
  "ask|Hva gjør du? Kryss av.": {
   "Hva vil en voksen vite når et barn har spist sopp?": "hvordan soppen ser ut~hvor mange trær det er i skogen/hva barnet har på seg",
   "Du finner en rød sopp med hvite prikker. Hva gjør du?": "Jeg ser og tegner.~Jeg tar en liten bit./Jeg tar den med i matboksen.",
   "Lillebror putter en sopp i munnen. Hva gjør du?": "Jeg roper på en voksen med en gang.~Jeg ser hva som skjer./Jeg gir ham vann og sier ingenting."
  },
  "tf|Sant eller usant? Kryss av.": {
   "Soppen har tråder i jorda.": "sant",
   "Vi må smake for å vite om en sopp er giftig.": "usant",
   "Hatten er nederst på soppen.": "usant",
   "Vi spør en voksen om sopp.": "sant",
   "Hatten er øverst på soppen.": "sant",
   "Noen sopper er giftige.": "sant",
   "Alle sopper kan spises.": "usant",
   "En sopp er et dyr.": "usant"
  }
 },
 "G1-753": {
  "sort|Sover det, eller er det våkent om vinteren? Kryss av.": {
   "reven #animals/fox": "er våkent",
   "flaggermusa #animals/bat": "sover",
   "gaupa #gaupe": "er våkent",
   "grevlingen #forest creatures/badger": "sover",
   "piggsvinet #forest creatures/hedgehog": "sover",
   "rypa #no1-ox3-ripa": "er våkent",
   "ekornet #ekorre": "er våkent",
   "bjørnen #bjorn-sover": "sover",
   "elgen #animals/moose": "er våkent",
   "haren #no1-ox3-vithare": "er våkent"
  },
  "match|Hva gjør dyret om vinteren? Trekk strek.": {
   "flaggermusa #animals/bat": "henger stille i en hule",
   "ekornet #ekorre": "spiser frø det har gjemt",
   "haren #no1-ox3-vithare": "får hvit pels",
   "piggsvinet #forest creatures/hedgehog": "ligger rullet sammen under løv",
   "bjørnen #bjorn-sover": "sover i hiet",
   "elgen #animals/moose": "spiser kvister og bark"
  },
  "fill|Hvem er det? Skriv.": {
   "Den spiser kvister: #animals/moose": "elg",
   "Den har gjemt frø: #ekorre": "ekorn",
   "Den jakter i snøen: #animals/fox": "rev",
   "Pelsen er hvit nå: #no1-ox3-vithare": "hare",
   "Den sover i hiet: #bjorn-sover": "bjørn"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Ekornet gjemmer mat om høsten.": "sant",
   "Ekornet sover fra oktober til mai.": "usant",
   "Reven flyr til varmere land.": "usant",
   "Haren har hvit pels om vinteren.": "sant",
   "Piggsvinet leker i snøen hele vinteren.": "usant",
   "Elgen er ute hele vinteren.": "sant",
   "Bjørnen sover i et hi.": "sant",
   "Elgen sover i et hi.": "usant"
  }
 },
 "G1-952": {
  "sort|Hva gjør fuglen om vinteren? Kryss av.": {
   "låvesvala #no1-op-svala": "flyr sørover",
   "trana #kranich": "flyr sørover",
   "gråspurven #no1-om-graspurv": "blir her",
   "linerla #sadesarla": "flyr sørover",
   "blåmeisen #no1-op-blames": "blir her",
   "dompapen #domherre": "blir her",
   "kjøttmeisen #talgoxe": "blir her",
   "gjøken #no1-op-gok": "flyr sørover",
   "skjæra #no1-om-skjaere": "blir her"
  },
  "ask|Hva er riktig? Kryss av.": {
   "Hva spiser kjøttmeisen om vinteren?": "frø fra fuglebrettet~is og snø/mygg over vannet",
   "Når kommer linerla tilbake?": "om våren~til jul/når det snør mest",
   "Hvem ser vi i hagen i januar?": "skjæra~låvesvala/gjøken",
   "Hvorfor flyr svala bort om høsten?": "Den finner ikke insekter om vinteren.~Den vil bade i snøen./Den er redd for mørket."
  },
  "fill|Hvem er det? Skriv navnet på fuglen.": {
   "#sadesarla": "linerle",
   "#domherre": "dompap",
   "#no1-op-svala": "svale",
   "#no1-op-gok": "gjøk",
   "#talgoxe": "kjøttmeis",
   "#no1-om-skjaere": "skjære"
  }
 },
 "G1-971": {
  "tf|Kan du prøve det selv, eller må du spørre noen? Kryss av.": {
   "Blåser bladet bort?": "prøve",
   "Hva heter kongle på engelsk?": "spørre",
   "Når ble skolen bygd?": "spørre",
   "Er steinen tyngre enn fjæra?": "prøve",
   "Hvem fant opp lupa?": "spørre",
   "Synker pinnen?": "prøve",
   "Ruller eikenøtta?": "prøve",
   "Hvem plantet treet?": "spørre",
   "Hva lekte bestemor med?": "spørre",
   "Flyter kongla?": "prøve"
  }
 },
 "G1-770": {
  "match|Hvilken stasjon passer? Trekk strek.": {
   "kjenne #body parts/hand": "pose med ull",
   "smake #body parts/tongue": "biter av eple",
   "lukte #body parts/nose": "glass med kanel",
   "lytte #body parts/ear": "en bjelle"
  },
  "ask|Hvilken sans bruker du? Kryss av.": {
   "Ulla er myk.": "følesans~smak/hørsel",
   "Sitronen er sur.": "smak~hørsel/syn",
   "Bjella ringer.": "hørsel~smak/lukt",
   "Steinen er kald.": "følesans~hørsel/smak",
   "Såpa dufter godt.": "lukt~smak/hørsel",
   "Det dufter kaffe.": "lukt~hørsel/følesans"
  },
  "fill|Skriv ordet som mangler.": {
   "Jeg lukter med #body parts/nose": "nesa",
   "Jeg ser med #body parts/eye": "øynene",
   "Jeg kjenner med #body parts/hand": "fingrene",
   "Jeg hører med #body parts/ear": "ørene",
   "Jeg smaker med #body parts/tongue": "tunga"
  }
 },
 "G1-954": {
  "sort|Hva er det? Kryss av.": {
   "banan #fruits/banana": "frukt og grønt",
   "makrell i tomat #no1-om-makrell": "pålegg",
   "knekkebrød #no1-om-knekkebrod": "grovt",
   "eple #fruits/apple": "frukt og grønt",
   "grovt rundstykke #no1-om-grovrundstykke": "grovt",
   "hummus #no1-om-hummus": "pålegg",
   "agurk #vegetables/cucumber": "frukt og grønt",
   "tomat #vegetables/tomato": "frukt og grønt",
   "egg #breakfast/boiled_egg": "pålegg",
   "leverpostei #no1-om-leverpostei": "pålegg",
   "grovbrød #no1-ox2-brod": "grovt",
   "ost #At the Supermarket/cheese": "pålegg",
   "gulrot #vegetables/carrot": "frukt og grønt"
  },
  "ask|Tenk etter og kryss av.": {
   "Hvorfor spiser vi matpakke?": "for å ha krefter til å leke og lære~for å slippe å leke i friminuttet/for å slippe å gå ut",
   "En grov brødskive med ost. Hva mangler?": "noe grønt~mer ost/mer brød",
   "Brød, makrell og eple. Hva passer å drikke?": "vann~brus/saft",
   "Knekkebrød og agurk. Hva mangler?": "pålegg~mer agurk/et knekkebrød til",
   "Gulrot og egg. Hva mangler?": "noe grovt~mer gulrot/et egg til"
  }
 },
 "G1-771": {
  "letters|Hvor hører maten hjemme? Skriv A, B eller C.": {
   "brokkoli #vegetables/broccoli": "A",
   "brød #no1-ox2-brod": "B",
   "egg #breakfast/boiled_egg": "C",
   "kål #vegetables/cabbage": "A",
   "linser #no1-ox2-linser": "C",
   "potet #vegetables/potato": "B",
   "gulrot #vegetables/carrot": "A",
   "tomat #vegetables/tomato": "A",
   "bønner #no1-ox2-bonor": "C",
   "pasta #At the Supermarket/pasta": "B",
   "ris #schale-reis": "B",
   "fisk #torsk": "C",
   "kylling #no1-oy4-poulet": "C"
  },
  "ask|Hva er riktig? Kryss av.": {
   "Hva kan det være mest av på tallerkenen?": "grønnsaker~pasta/kylling",
   "Hva passer best i glasset?": "vann~brus/saft",
   "Tallerkenen har kål og bønner. Hva mangler?": "potet~tomat/linser",
   "Tallerkenen har fisk og potet. Hva mangler?": "gulrot~ris/egg"
  }
 },
 "G1-834": {
  "tf|Er det lurt når noen har allergi? Kryss av.": {
   "Vi vasker hendene etter maten. #tvatta": "ja",
   "Vi smaker på maten til hverandre. #delasked": "nei",
   "Vi drikker av samme glass. #delaglas": "nei",
   "Vi spør hva vi kan ta med. #fraga": "ja",
   "Vi spiser vår egen mat. #no1-sp-lunch": "ja",
   "Vi sier fra til en voksen. #berattar": "ja",
   "Vi hoster over maten. #hostut": "nei",
   "Vi ler av maten til andre. #no1-sm-m_ler": "nei"
  },
  "ask|Tenk etter og kryss av.": {
   "Noah blir rød og hoster etter maten. Hva gjør du?": "Jeg henter en voksen med en gang.~Jeg venter til timen er ferdig./Jeg ber alle være stille.",
   "Du har bursdag. Hva spør du de voksne om?": "Hva kan alle i klassen spise?~Hvem er flinkest i klassen?/Hvem liker ikke meg?",
   "En venn vil bytte mat med deg. Hva sier du?": "Vi spiser hver vår mat.~Bare ta alt./Vi bytter, men sier det ikke.",
   "Hva er sant om allergi?": "Man velger det ikke selv.~Det smitter./Man vil bare ha noe annet.",
   "Amir blir rød og hoster etter maten. Hva gjør du?": "Jeg henter en voksen med en gang.~Jeg venter til timen er ferdig./Jeg ber alle være stille.",
   "Jonas blir rød og hoster etter maten. Hva gjør du?": "Jeg henter en voksen med en gang.~Jeg venter til timen er ferdig./Jeg ber alle være stille.",
   "Sofie blir rød og hoster etter maten. Hva gjør du?": "Jeg henter en voksen med en gang.~Jeg venter til timen er ferdig./Jeg ber alle være stille.",
   "Ida blir rød og hoster etter maten. Hva gjør du?": "Jeg henter en voksen med en gang.~Jeg venter til timen er ferdig./Jeg ber alle være stille."
  },
  "pick|Noah er allergisk mot melk. Hva må Noah ikke spise eller drikke? Kryss av.": {
   "ost #At the Supermarket/cheese": "ja",
   "yoghurt #no1-oy1-yaourt": "ja",
   "eple #fruits/apple": "nei",
   "banan #fruits/banana": "nei",
   "agurk #vegetables/cucumber": "nei",
   "melk #no1-op-mjolk": "ja",
   "potet #vegetables/potato": "nei",
   "gulrot #vegetables/carrot": "nei",
   "pære #fruits/pear": "nei"
  },
  "pick|Ida er allergisk mot egg. Hva må Ida ikke spise eller drikke? Kryss av.": {
   "gulrot #vegetables/carrot": "nei",
   "potet #vegetables/potato": "nei",
   "speilegg #breakfast/fried_egg": "ja",
   "eggerøre #no1-om-eggerore": "ja",
   "pære #fruits/pear": "nei",
   "agurk #vegetables/cucumber": "nei",
   "kokt egg #breakfast/boiled_egg": "ja",
   "eple #fruits/apple": "nei",
   "banan #fruits/banana": "nei"
  },
  "pick|Amir er allergisk mot nøtter. Hva må Amir ikke spise eller drikke? Kryss av.": {
   "nøtter #notter": "ja",
   "banan #fruits/banana": "nei",
   "valnøtter #walnuesse": "ja",
   "pære #fruits/pear": "nei",
   "gulrot #vegetables/carrot": "nei",
   "nøtteblanding #no1-om-notteblanding": "ja",
   "agurk #vegetables/cucumber": "nei",
   "eple #fruits/apple": "nei",
   "potet #vegetables/potato": "nei"
  },
  "pick|Sofie er allergisk mot fisk. Hva må Sofie ikke spise eller drikke? Kryss av.": {
   "eple #fruits/apple": "nei",
   "makrell i tomat #no1-om-makrell": "ja",
   "potet #vegetables/potato": "nei",
   "fiskekaker #no1-om-fiskekaker": "ja",
   "torsk #torsk": "ja",
   "agurk #vegetables/cucumber": "nei",
   "pære #fruits/pear": "nei",
   "banan #fruits/banana": "nei",
   "gulrot #vegetables/carrot": "nei"
  },
  "pick|Jonas er allergisk mot hvete. Hva må Jonas ikke spise eller drikke? Kryss av.": {
   "pasta av hvete #At the Supermarket/pasta": "ja",
   "pære #fruits/pear": "nei",
   "gulrot #vegetables/carrot": "nei",
   "hvetebrød #bakery/bread": "ja",
   "eple #fruits/apple": "nei",
   "hvetebolle #bakery/bun": "ja",
   "agurk #vegetables/cucumber": "nei",
   "banan #fruits/banana": "nei",
   "potet #vegetables/potato": "nei"
  }
 },
 "G1-751": {
  "match|Hva får vi fra dyret? Trekk strek.": {
   "bia #honungsbi": "honning",
   "kua #farm animals/cow": "melk",
   "sauen #farm animals/sheep": "ull",
   "høna #farm animals/hen": "egg"
  },
  "pick|Hva kommer fra et dyr? Kryss av.": {
   "honning #breakfast/honey": "ja",
   "gulrot #vegetables/carrot": "nei",
   "jordbær #fruits/strawberry": "nei",
   "egg #breakfast/boiled_egg": "ja",
   "potet #vegetables/potato": "nei",
   "ull #no1-om-ull": "ja",
   "ost #At the Supermarket/cheese": "ja",
   "eple #fruits/apple": "nei",
   "hvete #weizen": "nei",
   "melk #no1-op-mjolk": "ja"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Ost er laget av melk.": "sant",
   "Ulla vokser på et tre.": "usant",
   "Høna gir melk.": "usant",
   "Biene lager honning.": "sant",
   "Biene lager ost.": "usant",
   "Høna legger egg.": "sant",
   "Votter kan være laget av ull.": "sant",
   "Sauen legger egg.": "usant"
  },
  "fill|Hvem er det? Skriv navnet på dyret.": {
   "Den legger egg:": "høne",
   "Den lager honning:": "bie",
   "Den har ull:": "sau",
   "Den sier mø og gir melk:": "ku"
  }
 },
 "G1-972": {
  "tf|Sant eller usant? Kryss av.": {
   "Vi ler når noen ikke liker maten.": "usant",
   "To venner kan like ulike ting.": "sant",
   "Det er lov å ikke like noe.": "sant",
   "Alle må like det samme.": "usant",
   "Sitron er sur.": "sant",
   "Vi smaker med ørene.": "usant",
   "Sukker smaker surt.": "usant",
   "Tunga kjenner smak.": "sant"
  }
 },
 "G1-973": {
  "tf|Blir måltidet godt for alle? Kryss av.": {
   "Vi hoster over maten. #hostut": "nei",
   "Vi vasker hendene. #tvatta": "ja",
   "Vi kaster ting. #kastar": "nei",
   "Vi lar alle være med. #bjuder": "ja",
   "Vi rydder etter oss. #no1-sy6-debarrasse": "ja",
   "Vi sitter og spiser i ro. #no1-sp-lunch": "ja",
   "Alle roper samtidig. #no1-sy6-parlenttous": "nei",
   "Vi snakker rolig sammen. #no1-sm-m_snakk": "ja",
   "Vi ler av maten til noen. #no1-sm-m_ler": "nei",
   "Vi løper mellom bordene. #no1-sm-m_lop": "nei"
  },
  "ask|Tenk etter og kryss av.": {
   "Hva gjør vi når vi er ferdige?": "Vi rydder plassen vår.~Vi tar maten til andre./Vi legger papiret på gulvet.",
   "Hvorfor vasker vi hendene før vi spiser?": "for å få bort skitt og bakterier~for å få kalde fingre mens vi spiser/for å bli mette",
   "Hvorfor sitter vi i ro?": "så alle får spise ferdig~så maten blir varm/så klokka på veggen går fortere",
   "Noen har mat du ikke kjenner. Hva sier du?": "Så spennende! Hva er det?~Æsj!/Det der ser veldig rart ut."
  }
 },
 "G1-974": {
  "tf|Er det rent? Kryss av.": {
   "Katten går på benken. #no1-sm-kattbenk": "nei",
   "Vi skyller eplene. #no1-op-m_skolj": "ja",
   "Vi nyser i ermet. #nysarm": "ja",
   "Vi hoster over maten. #hostut": "nei",
   "Vi vasker opp med såpe. #no1-ox3-diskvatten": "ja",
   "Samme kniv til kylling og salat. #no1-om-kyllingkniv": "nei",
   "Vi lager mat med skitne hender. #no1-sm-skittenhand": "nei",
   "Vi har ren kniv og ren fjøl. #no1-om-renkniv": "ja"
  }
 },
 "G1-162": {
  "match|Hvilket vær passer til årstida? Trekk strek.": {
   "vinter #no1-sy6-hiver": "snø og kulde",
   "sommer #no1-sy6-ete": "varmest i året",
   "høst #no1-sy6-automne": "vinden tar løvet",
   "vår #no1-sy6-printemps": "istappene smelter"
  }
 },
 "G2-595": {
  "tf|Smelter isen her? Kryss av.": {
   "i fryseren #no1-sy6-g-congel": "nei",
   "på bordet #no1-sy6-g-table": "ja",
   "i kjøleskapet #no1-sy6-g-frigo": "ja",
   "i hånda #no1-sy6-g-main": "ja",
   "ute i ti kuldegrader #no1-sm-isfrost": "nei",
   "ved ovnen #no1-sy6-g-radiateur": "ja"
  },
  "ask|Tenk etter og kryss av.": {
   "Hva blir isen til når den smelter?": "vann~snø/damp",
   "Hvorfor bruker vi like store isbiter?": "så vi prøver likt overalt~så isen får en finere farge/så det ser pent ut",
   "Hva er isen laget av?": "vann som har frosset~glass/hvit sand",
   "Hva må vi huske når vi tar tida?": "å starte alle samtidig~å synge høyt/å flytte på isen hele tida"
  }
 },
 "G1-772": {
  "match|Hvem har laget sporet? Trekk strek.": {
   "#no1-om-spelg": "elgen",
   "#no1-om-sprev": "reven",
   "#no1-om-sphare": "haren",
   "#no1-om-spskjaere": "skjæra",
   "#no1-om-spekorn": "ekornet"
  },
  "ask|Les om sporet. Hvem er det? Kryss av.": {
   "Store spor med to klauver.": "elgen~reven/ekornet",
   "En rett rekke med små poter.": "reven~elgen/skjæra",
   "Små hopp fra tre til tre.": "ekornet~elgen/skjæra",
   "Tre tær fram og én bak.": "skjæra~haren/reven",
   "To lange føtter foran, to små bak.": "haren~elgen/skjæra"
  },
  "fill|Hvem har laget sporet? Skriv.": {
   "#no1-om-spelg": "elg",
   "#no1-om-sprev": "rev",
   "#no1-om-sphare": "hare",
   "#no1-om-spskjaere": "skjære",
   "#no1-om-spekorn": "ekorn"
  }
 },
 "G1-957": {
  "pick|Hva kan fuglene spise? Kryss av.": {
   "godteri #At the Supermarket/candy": "nei",
   "meisebolle #talgboll": "ja",
   "eple #fruits/apple": "ja",
   "salte nøtter #no1-om-saltnotter": "nei",
   "havre #no1-om-havre": "ja",
   "mugnet brød #mogligt": "nei",
   "potetchips #chips": "nei",
   "solsikkefrø #sonnenblumenkerne": "ja"
  },
  "ask|Hvem er jeg? Les og kryss av.": {
   "Jeg er liten og har blå hette.": "blåmeis~skjære/dompap",
   "Jeg er gul på magen og har en svart stripe.": "kjøttmeis~dompap/skjære",
   "Jeg har rødt bryst og svart hette.": "dompap~blåmeis/gråspurv",
   "Jeg er svart og hvit og har lang hale.": "skjære~blåmeis/gråspurv"
  },
  "fill|Hvem er det? Skriv navnet.": {
   "#talgoxe": "kjøttmeis",
   "#no1-op-blames": "blåmeis",
   "#domherre": "dompap",
   "#no1-om-graspurv": "gråspurv",
   "#no1-om-skjaere": "skjære"
  },
  "tf|Er det sant? Kryss av.": {
   "Kjøttmeisen er her hele vinteren.": "ja",
   "Fuglene liker salte potetchips best.": "nei",
   "Dompapen reiser sørover til jul.": "nei",
   "Fuglene trenger mat når det er kaldt.": "ja",
   "Fuglene spiser bare om sommeren.": "nei",
   "Solsikkefrø er god fuglemat.": "ja",
   "Fuglebrettet må være rent.": "ja",
   "Mugnet brød er bra for fuglene.": "nei"
  }
 },
 "G1-636": {
  "sort|Når ser vi det best? Kryss av.": {
   "regnbue #regnbage": "om dagen",
   "Karlsvogna #karlavagnen": "om natta",
   "stjerneskudd #stjarnfall": "om natta",
   "blå himmel #blahimmel": "om dagen",
   "stjerner #stjarnorna": "om natta",
   "sola #dagsol": "om dagen",
   "nordlys #norrsken": "om natta"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Nordlys er skyer som lyser.": "usant",
   "Sola er en stjerne.": "sant",
   "Vi kan bare se nordlys når det er mørkt.": "sant",
   "Sola er et stort dyr.": "usant",
   "Sola er mye større enn jorda.": "sant",
   "Stjernene faller ned om dagen.": "usant",
   "Månen kan synes om dagen også.": "sant",
   "Stjernene er der om dagen også.": "sant",
   "Månen er større enn sola.": "usant",
   "Månen er en stjerne.": "usant"
  }
 },
 "G1-637": {
  "ask|Se på stripene og kryss av.": {
   "Hvor mange timer har et helt døgn?": "24 timer~12 timer/10 timer",
   "Hvor er sola nede hele døgnet i desember?": "i Tromsø~i Oslo/begge steder",
   "Hvor er sola oppe hele døgnet i juni?": "i Tromsø~ingen av stedene/i Oslo"
  }
 },
 "G1-630": {
  "tf|Slipper det lys gjennom? Kryss av.": {
   "et tomt glass #glas": "ja",
   "en tredør #dorr": "nei",
   "en tykk bok #classroom/book": "nei",
   "vernebriller #no1-ox2-skyddsglas": "ja",
   "en planke #no1-ox2-planka": "nei",
   "svømmebriller #accessories/goggles": "ja",
   "et rent vindu #around the house/window": "ja",
   "en stein #sten": "nei"
  },
  "ask|Hva er riktig? Kryss av.": {
   "Hvorfor er vinduer laget av glass?": "for å slippe inn lyset~for å gjøre rommet mørkt/for å lage lyd",
   "Hva er bak tingen når lyset blir stoppet?": "en skygge~en regnbue/et ekko",
   "Du vil ha det mørkt om natta. Hva passer i vinduet?": "en tykk gardin~klar plast/et glass"
  }
 },
 "G2-689": {
  "tf|Er skyggen på rett sted? Kryss av.": {
   "Skyggen til steinen #no1-sm-sk_stein_h": "ja",
   "Skyggen til steinen #no1-sm-skf_stein_v": "nei",
   "Skyggen til treet #no1-sm-skf_tre_v": "nei",
   "Skyggen til flaggstanga #no1-sm-sk_flagg_v": "ja",
   "Skyggen til steinen #no1-sm-skf_stein_h": "nei",
   "Skyggen til treet #no1-sm-sk_tre_h": "ja",
   "Skyggen til treet #no1-sm-sk_tre_v": "ja",
   "Skyggen til flaggstanga #no1-sm-skf_flagg_v": "nei",
   "Skyggen til barnet #no1-sm-sk_barn_v": "ja",
   "Skyggen til barnet #no1-sm-skf_barn_v": "nei",
   "Skyggen til flaggstanga #no1-sm-skf_flagg_h": "nei",
   "Skyggen til flaggstanga #no1-sm-sk_flagg_h": "ja",
   "Skyggen til barnet #no1-sm-skf_barn_h": "nei",
   "Skyggen til steinen #no1-sm-sk_stein_v": "ja",
   "Skyggen til barnet #no1-sm-sk_barn_h": "ja",
   "Skyggen til treet #no1-sm-skf_tre_h": "nei"
  },
  "ask|Tenk etter og kryss av.": {
   "Sola er bak deg. Hvor er skyggen din?": "foran meg~bak meg/over meg",
   "Det er helt mørkt. Hvor er skyggen?": "Det er ingen skygge.~på veggen/i taket",
   "Bamsen kommer nærmere lampa. Hva skjer med skyggen?": "Den blir større.~Den blir borte./Den blir grønn.",
   "Når er skyggen din lang?": "når sola står lavt~når sola er borte/når det er helt mørkt"
  },
  "fill|Skriv ordet som mangler.": {
   "Lyset blir stoppet av #sten": "steinen",
   "Lyset kommer fra #sol": "sola",
   "Bak steinen blir det #no1-sm-sk_stein_v": "skygge"
  }
 },
 "G1-626": {
  "ask|Hva skjer? Kryss av.": {
   "Du slår på tromma. Hva skjer med risen?": "Den hopper.~Den smelter./Den vokser.",
   "Du holder fast triangelet. Hva skjer med lyden?": "Den stopper.~Den blir høyere./Den blir rød.",
   "Du knipser på strikken. Hva dirrer?": "strikken~bordet/lampa",
   "Du nynner. Hvor kjenner du at det dirrer?": "på halsen~i håret/på skoene"
  }
 },
 "G1-161": {
  "match|Hvordan lager vi lyden? Trekk strek.": {
   "ballongen #no1-ox2-ballong": "slippe lufta sakte ut",
   "blokkfløyta #no1-om-blokkfloyte": "blåse og flytte fingrene",
   "flaska #no1-ox2-flaska1": "blåse over tuten",
   "gresstrået #no1-ox2-grasstra": "holde det mellom tomlene og blåse"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Mye vann i flaska gir en lys tone.": "sant",
   "Vi blåser rett ned i vannet for å få tonen.": "usant",
   "Alle flasker gir samme tone.": "usant",
   "Vi kan plystre med leppene.": "sant",
   "En ballong uten luft piper høyest.": "usant",
   "Når vi blåser i fløyta, dirrer lufta.": "sant",
   "Lite vann i flaska gir en mørk tone.": "sant",
   "Fløyta lager lyd uten luft.": "usant"
  }
 },
 "G1-628": {
  "pick|Når hører vi best? Kryss av ett bilde.": {
   "snora ligger mot stolen #no1-sx2-burkstol": "nei",
   "snora er stram #no1-sx2-burkspant": "ja",
   "snora er slakk #no1-sx2-burkslak": "nei"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Vi holder begeret mot øret når vi lytter.": "sant",
   "Snora virker best når den er våt.": "usant",
   "Begge snakker samtidig.": "usant",
   "Bunnen i begeret dirrer.": "sant",
   "Boksetelefonen trenger batteri.": "usant",
   "Dirringen går gjennom snora.": "sant",
   "Én snakker, og én lytter.": "sant",
   "Boksetelefonen virker best uten snor.": "usant"
  }
 },
 "G1-898": {
  "sort|Er det mykt eller hardt? Kryss av.": {
   "ull #no1-om-ull": "mykt",
   "hammer #around the house/hammer": "hardt",
   "stein #sten": "hardt",
   "pute #kudde": "mykt",
   "bamse #toys/teddy_bear": "mykt",
   "planke #no1-ox2-planka": "hardt",
   "skje #around the house/spoon": "hardt",
   "vott #no1-ox2-ullvante": "mykt",
   "nøkkel #no1-om-nokkel": "hardt",
   "bomull #no1-om-bomull": "mykt"
  },
  "sort|Er det glatt eller ru? Kryss av.": {
   "tallerken #around the house/plate": "glatt",
   "kongle #tallkotte": "ru",
   "sandpapir #no1-om-sandpapir": "ru",
   "speil #around the house/mirror": "glatt",
   "bark #no1-oy1-ecorce": "ru",
   "isbit #no1-ox2-isbit": "glatt",
   "glass #glas": "glatt",
   "dørmatte #no1-om-doermatte": "ru"
  },
  "ask|Hvilken ting passer ikke? Kryss av.": {
   "Tre av tingene er ru. Hvilken ting passer ikke?": "speil~bark/sandpapir/kongle",
   "Tre av tingene er myke. Hvilken ting passer ikke?": "spiker~pute/ull/bamse",
   "Tre av tingene er harde. Hvilken ting passer ikke?": "skjerf~stein/hammer/nøkkel",
   "Tre av tingene er glatte. Hvilken ting passer ikke?": "bark~speil/glass/is"
  }
 },
 "G1-642": {
  "pick|Hva flyter? Kryss av.": {
   "spiker #no1-ox2-spikar": "nei",
   "planke #no1-ox2-planka": "ja",
   "korker #korkar": "ja",
   "stein #sten": "nei",
   "pinner #pinnar": "ja",
   "lukket, tom kartong #no1-op-mjolk": "ja",
   "nøkkel #no1-om-nokkel": "nei",
   "mutter #no1-om-mutter": "nei"
  },
  "tf|Sant eller usant? Kryss av.": {
   "En bred flåte ligger godt på vannet.": "sant",
   "En tom, lukket kartong flyter.": "sant",
   "En stein flyter som en kork.": "usant",
   "Vi legger på alle myntene med en gang.": "usant",
   "Snora holder pinnene sammen.": "sant",
   "Kork flyter.": "sant",
   "En spiker av jern flyter.": "usant",
   "Flåten flyter høyere med mynter på.": "usant"
  }
 },
 "G1-975": {
  "match|Hva hjelper? Trekk strek.": {
   "Votten blir borte. #no1-om-votteborte": "en lang snor",
   "Sekken er tung. #no1-om-tungsekk": "hjul og håndtak",
   "Det er mørkt ute. #barn-morkt": "refleks",
   "Melka velter. #no1-sy6-laitrenverse": "kopp med lokk"
  }
 },
 "G1-765": {
  "match|Hvordan ser den ut? Trekk strek.": {
   "hvitveis #vitsippa": "hvit blomst",
   "hestehov #tussilago": "gul som sola",
   "blåveis #blasippa": "blå blomst",
   "gåsunger #videkissar": "myke og grå"
  },
  "tf|Er det et vårtegn? Kryss av.": {
   "Humla våkner. #humla-ovan": "ja",
   "Isen er tykk. #skridskor-hjalm": "nei",
   "Vi plukker sopp i skogen. #kantarell": "nei",
   "Snøen smelter på taket. #no1-sy6-toitsoleil": "ja",
   "Vi går i luciatog. #luciatag": "nei",
   "Trærne får knopper. #knoppkvist": "ja",
   "Hestehoven blomstrer. #tussilago": "ja",
   "Bladene blir røde og faller. #lovhog": "nei",
   "Linerla kommer tilbake. #sadesarla": "ja"
  },
  "fill|Hva heter den? Skriv.": {
   "#videkissar": "gåsunger",
   "#tussilago": "hestehov",
   "#blasippa": "blåveis",
   "#vitsippa": "hvitveis"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Hestehoven er gul.": "sant",
   "Hvitveisen er god å spise.": "usant",
   "Vi skal grave opp blåveisen med rota.": "usant",
   "Gåsungene sitter på en busk.": "sant",
   "Blåveisen er rød.": "usant",
   "Hvitveisen vokser i skogen.": "sant",
   "Vi skal la noen blomster stå.": "sant",
   "Hestehoven blomstrer til jul.": "usant"
  }
 },
 "G1-955": {
  "match|Hva bruker vi tingen til? Trekk strek.": {
   "blomsterpotta #no1-oy1-terre": "ha jord og en plante i",
   "riva #no1-oy1-rateau": "gjøre jorda jevn",
   "vannkanna #no1-oy1-arrosoir": "gi plantene vann",
   "spaden #no1-oy1-beche": "grave dype hull"
  },
  "fill|Hva heter tingen? Skriv.": {
   "#no1-oy1-rateau": "rive",
   "#no1-oy1-arrosoir": "vannkanne",
   "#no1-oy1-terre": "blomsterpotte",
   "#no1-oy1-beche": "spade"
  }
 },
 "G1-640": {
  "match|Hvem hører sammen? Trekk strek.": {
   "høne #farm animals/hen": "kylling",
   "sau #farm animals/sheep": "lam",
   "måke #birds 2/seagull": "måkeunge",
   "and #farm animals/duck": "andunge",
   "hest #sto": "føll",
   "ku #farm animals/cow": "kalv"
  },
  "tf|Er det likt eller ulikt hos de to? Kryss av.": {
   "Kua har stort jur. Kalven har ikke det.": "ulikt",
   "Hesten og føllet har hover.": "likt",
   "Sauen og lammet har fire bein.": "likt",
   "Måka er hvit og grå. Ungen er brun.": "ulikt",
   "Kua og kalven har klauver.": "likt",
   "Høna har fjær. Kyllingen har dun.": "ulikt",
   "Hesten er stor. Føllet er lite.": "ulikt",
   "Måka og ungen har nebb.": "likt",
   "Høna og kyllingen har vinger.": "likt",
   "Sauen er tung. Lammet er lett.": "ulikt"
  },
  "fill|Hva heter ungen? Skriv.": {
   "Ungen til høna er en #farm animals/hen": "kylling",
   "Ungen til sauen er et #farm animals/sheep": "lam",
   "Ungen til hesten er et #sto": "føll",
   "Ungen til kua er en #farm animals/cow": "kalv"
  }
 },
 "G1-761": {
  "pick|Hva trenger katta? Kryss av.": {
   "godteri #At the Supermarket/candy": "nei",
   "kattedo #kattlada": "ja",
   "vann #vattenskal": "ja",
   "caps #keps": "nei",
   "klorestativ #klosbrada": "ja",
   "sjokolade #At the Supermarket/chocolate_bar": "nei",
   "kattemat #torrfoder": "ja",
   "høy musikk #lautsprecher-nah": "nei"
  },
  "pick|Hva trenger kaninen? Kryss av.": {
   "et rent bur #bur": "ja",
   "sjokolade #At the Supermarket/chocolate_bar": "nei",
   "høy musikk #lautsprecher-nah": "nei",
   "høy #no1-oy1-foin": "ja",
   "caps #keps": "nei",
   "vann #vattenskal": "ja",
   "godteri #At the Supermarket/candy": "nei",
   "litt grønnsaker #vegetables/carrot": "ja"
  },
  "pick|Hva trenger hunden? Kryss av.": {
   "caps #keps": "nei",
   "vann #vattenskal": "ja",
   "hundemat #futtersack": "ja",
   "sjokolade #At the Supermarket/chocolate_bar": "nei",
   "godteri #At the Supermarket/candy": "nei",
   "bånd til tur #no1-om-band": "ja",
   "et sted å sove #niche": "ja",
   "høy musikk #lautsprecher-nah": "nei"
  },
  "pick|Hva trenger marsvinet? Kryss av.": {
   "et rent bur #bur": "ja",
   "høy musikk #lautsprecher-nah": "nei",
   "godteri #At the Supermarket/candy": "nei",
   "litt grønnsaker #vegetables/cucumber": "ja",
   "vann #vattenskal": "ja",
   "sjokolade #At the Supermarket/chocolate_bar": "nei",
   "høy #no1-oy1-foin": "ja",
   "caps #keps": "nei"
  },
  "pick|Hva trenger gullfisken? Kryss av.": {
   "caps #keps": "nei",
   "høy musikk #lautsprecher-nah": "nei",
   "akvarium #poisson-aquarium": "ja",
   "planter i vannet #no1-op-nackros": "ja",
   "godteri #At the Supermarket/candy": "nei",
   "fiskemat #no1-om-fiskefor": "ja",
   "sjokolade #At the Supermarket/chocolate_bar": "nei",
   "rent vann #no1-op-hink": "ja"
  },
  "tf|Er det godt stell? Kryss av.": {
   "Vi glemmer maten i helga.": "nei",
   "Vi gir rent vann hver dag.": "ja",
   "Katta sover i ro.": "ja",
   "Vi drar katta i halen.": "nei",
   "Vi sier fra til en voksen når dyret er sykt.": "ja",
   "Vi vekker dyret når det sover.": "nei",
   "Vi gir dyret sjokolade.": "nei",
   "Marsvinet bor sammen med en venn.": "ja",
   "Vi vasker aldri buret til marsvinet.": "nei",
   "Gullfisken har god plass.": "ja",
   "Kaninen har en venn i buret.": "ja",
   "Hunden sitter i en varm bil.": "nei",
   "Vi lar kaninen være alene i en uke.": "nei",
   "Hunden får gå tur hver dag.": "ja",
   "Vi heller saft i vannet.": "nei",
   "Vi er rolige når vi klapper dyret.": "ja"
  }
 },
 "K-712": {
  "tf|Er det en god regel? Kryss av.": {
   "Vi venter på tur. #b6": "ja",
   "Vi løper i gangen. #no1-sy6-couloircourt": "nei",
   "Vi ødelegger det andre har bygd. #river": "nei",
   "Vi går rolig inne. #no1-sy6-couloir": "ja",
   "Vi kaster ting på hverandre. #kastar": "nei",
   "Vi rydder etter oss. #no1-sy6-debarrasse": "ja",
   "Vi rekker opp hånda. #handupp": "ja",
   "Vi lar ting ligge på gulvet. #no1-sy6-feutresparterre": "nei",
   "Vi hjelper hverandre. #hjalpupp": "ja",
   "Alle snakker samtidig. #no1-sy6-parlenttous": "nei",
   "Alle får være med. #bjuder": "ja",
   "Vi ler når noen er lei seg. #skrattar": "nei"
  },
  "ask|Hvorfor har vi regelen? Kryss av.": {
   "Hvorfor venter vi på tur?": "så det blir rettferdig~så det tar hele dagen/så noen aldri får prøve",
   "Hvorfor rekker vi opp hånda?": "så alle kan bli hørt~så vi blir slitne i armen/så læreren får gå hjem",
   "Hvorfor rydder vi sammen?": "så vi finner tingene igjen~så vi slipper friminutt/så rommet blir mindre",
   "Hvorfor går vi rolig inne?": "så ingen faller~så skoene blir nye/så klokka går fortere"
  }
 },
 "G1-653": {
  "match|Hvilken regel passer på stedet? Trekk strek.": {
   "skogen #skog": "Vi tar med søpla hjem.",
   "bassenget #no1-sm-svommehall": "Vi dusjer først.",
   "gangfeltet #no1-sm-kryssfelt": "Vi ser til begge sider.",
   "biblioteket #no1-sp-bibliotek": "Vi hvisker.",
   "bussen #vehicles/bus": "Vi sitter med belte."
  },
  "ask|Hvor er barna? Kryss av.": {
   "«Vi tar med matpapiret hjem.»": "i skogen~på kjøkkenet/i svømmehallen",
   "«Husk å dusje før du hopper uti.»": "i svømmehallen~på biblioteket/på bussen",
   "«Hysj! Folk leser her.»": "på biblioteket~i skogen/i gymsalen",
   "«Stopp og se før du går.»": "ved gangfeltet~på kjøkkenet/på biblioteket",
   "«Ta på beltet, nå kjører vi.»": "på bussen~i skogen/på biblioteket"
  },
  "ask|Hvorfor har vi regelen? Kryss av.": {
   "Hvorfor hvisker vi på biblioteket?": "så andre får lese i fred~så bøkene får sove i hylla/så vi ikke lærer noe",
   "Hvorfor tar vi med søpla fra skogen?": "så dyrene ikke skader seg~så sekken blir tung/så trærne ser oss når vi går",
   "Hvorfor dusjer vi før vi bader?": "så vannet holder seg rent~så vi blir kalde/så håret vokser"
  }
 },
 "G1-836": {
  "tf|Er det vennlig? Kryss av.": {
   "Du får ikke være med oss. #ensam": "nei",
   "Bli med, du også! #bjuder": "ja",
   "Vi kan dele fargene. #delar": "ja",
   "Ha ha, du gråter! #skrattar": "nei",
   "Skal jeg hjelpe deg opp? #hjalpupp": "ja",
   "Gi meg den, den er min! #no1-sy6-sol-tire": "nei",
   "Tårnet ditt er stygt. #river": "nei",
   "Går det bra med deg? #trostar": "ja",
   "Flytt deg! #knuffar": "nei",
   "Kan jeg være med? #fraga": "ja"
  },
  "ask|Hva er lurt å si eller gjøre? Kryss av.": {
   "Du vil være med i leken. Hva sier du?": "Kan jeg være med?~Jeg ødelegger leken!/Dere er dumme.",
   "Du dyttet noen uten å mene det. Hva sier du?": "Unnskyld! Slo du deg?~Det var din feil./Du må ikke gråte.",
   "Noen sitter alene på vennebenken. Hva gjør du?": "Jeg spør: Skal vi leke?~Jeg går en omvei./Jeg peker og ler.",
   "Dere har vært uvenner. Hva kan du si?": "Skal vi prøve igjen?~Jeg snakker aldri med deg./Jeg fikk alt, og du fikk ingenting."
  }
 },
 "G1-838": {
  "tf|Er alle med på leken? Kryss av.": {
   "De hopper og har det gøy. #hoppa": "ja",
   "Én får ikke være med. #ensam": "nei",
   "Én dytter en annen igjen og igjen. #knuffar": "nei",
   "De bygger sammen. #bygger": "ja",
   "De husker sammen. #b5": "ja",
   "De bytter på å huske. #b6": "ja",
   "De ler av én igjen og igjen. #skrattar": "nei"
  },
  "tf|Er det lek, eller må det stoppe? Kryss av.": {
   "Alle får bli med, men aldri Adam.": "må stoppe",
   "Hun sier stopp, og de stopper leken.": "lek",
   "De løper om kapp, og alle ler.": "lek",
   "De bygger en hytte, og alle er med.": "lek",
   "De gjemmer lua hans hver dag. Han gråter.": "må stoppe",
   "Hun sier stopp, men de dytter henne igjen.": "må stoppe",
   "De sier stygge ord til henne hele uka.": "må stoppe",
   "De leker sisten og bytter på å ha den.": "lek"
  },
  "ask|Hva er riktig? Kryss av.": {
   "Er det å sladre når du sier fra om mobbing?": "Nei, det er å hjelpe.~Ja, du skal ordne det selv./Ja, hvis du går på 1. trinn.",
   "Noen plager deg igjen og igjen. Hva er sant?": "Det er ikke din feil.~Du må tåle det./Det går over hvis du tier.",
   "Du sa fra, men det hjalp ikke. Hva gjør du?": "Jeg sier fra til en voksen til.~Jeg gir opp./Jeg holder meg hjemme fra skolen.",
   "Du ser at noen blir plaget. Hva gjør du?": "Jeg henter en voksen.~Jeg later som ingenting./Jeg ler sammen med de andre."
  }
 },
 "G1-837": {
  "match|Hva hjelper barnet? Trekk strek.": {
   "Teksten er lang. #no1-om-langtekst": "lydbok",
   "Kroppen er urolig. #no1-sm-uroligstol": "en liten pause ute",
   "Det er mye bråk. #no1-sm-stoy": "hørselvern",
   "Små bokstaver. #no1-sm-smaabok": "lupe"
  },
  "ask|Hva kan hjelpe? Kryss av.": {
   "Omar kan ikke lese alt ennå. Hva hjelper?": "å høre teksten først~å få lengre tekst/å snu boka opp ned",
   "Leo blir sliten av å skrive. Hva hjelper?": "en liten pause~å skrive uten stopp/å få en knekt blyant",
   "Sara hører dårlig. Hva hjelper?": "at hun kan se den som snakker~å stå bak henne og snakke/å slukke lyset",
   "Mia forstår ikke oppgaven. Hva hjelper?": "å spørre en gang til~å gjemme arket/å late som ingenting"
  }
 },
 "G1-773": {
  "tf|Sant eller usant? Kryss av.": {
   "Alle kan komme med forslag.": "sant",
   "Den som roper høyest, bestemmer.": "usant",
   "Alle har én stemme hver.": "sant",
   "Det er lov å mene noe annet enn en venn.": "sant",
   "Vi hører på den som snakker.": "sant",
   "Den eldste får to stemmer.": "usant",
   "Bare læreren får stemme.": "usant",
   "Vi ler av forslag vi ikke liker.": "usant"
  }
 },
 "G1-767": {
  "tf|Er det trygt å krysse her? Kryss av.": {
   "Over togskinnene. #no1-sm-krysstog": "nei",
   "Når mannen er grønn. #no1-sy6-tv-passagevert": "ja",
   "På gangbrua. #no1-sm-kryssbru": "ja",
   "I en sving. #no1-sm-krysssving": "nei",
   "Mellom parkerte biler. #no1-sm-kryssbiler": "nei",
   "I gangfeltet. #no1-sm-kryssfelt": "ja"
  },
  "ask|Hva er lurt? Kryss av.": {
   "Det finnes ikke fortau. Hva gjør du?": "Jeg går helt ute på venstre side, sammen med en voksen.~Jeg går midt i veien./Jeg går i grøfta og ser på mobilen hele tida.",
   "Du går av bussen og skal over veien. Hva gjør du?": "Jeg venter til bussen har kjørt.~Jeg går over rett foran bussen./Jeg løper bak bussen.",
   "Ballen triller ut i veien. Hva gjør du?": "Jeg stopper og roper på en voksen.~Jeg løper etter ballen./Jeg kryper under bilen.",
   "En bil står stille ved gangfeltet. Hva gjør du?": "Jeg ser på sjåføren før jeg går.~Jeg løper med en gang./Jeg ser ned på mobilen og går."
  }
 },
 "G1-777": {
  "ask|Følg den gule linja. Kryss av.": {
   "Hvor krysser du veien?": "i gangfeltet~i en sving/mellom biler"
  }
 },
 "G1-758": {
  "pick|Hvem er lett å se i mørket? Kryss av.": {
   "med refleksvest #barn-vast": "ja",
   "i mørke klær #barn-morkt": "nei",
   "med refleks #barn-reflex": "ja"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Bare små barn trenger refleks.": "usant",
   "Refleksen skal henge lavt.": "sant",
   "Også voksne trenger refleks.": "sant",
   "Refleksen lyser av seg selv i skuffen.": "usant",
   "Refleksen lyser når billyset treffer den.": "sant",
   "Refleks virker best midt på dagen.": "usant",
   "En sykkel må ha lys når det er mørkt.": "sant",
   "Vi bruker refleks når det er mørkt.": "sant",
   "Bilføreren ser svarte klær best.": "usant",
   "En refleks i lomma virker godt.": "usant"
  }
 },
 "G1-950": {
  "match|Hvem hjelper? Trekk strek.": {
   "Det brenner. #brannbil": "110 brann",
   "Noen våkner ikke. #ambulans-norden": "113 ambulanse",
   "Noen bryter seg inn. #no1-om-politibil": "112 politi"
  },
  "tf|Ringe nødnummer, eller spørre en voksen? Kryss av.": {
   "Noen bryter seg inn i huset. #no1-sm-innbrudd": "ringe",
   "Jeg har mistet votten. #no1-om-votteborte": "spørre",
   "Jeg har sølt melk. #no1-sy6-laitrenverse": "spørre",
   "Noen har falt gjennom isen. #isvak": "ringe",
   "Blyanten min er borte. #no1-om-blyanttrill": "spørre",
   "Noen ligger og våkner ikke. #medvetslos": "ringe",
   "Det brenner i et hus. #no1-sm-huset_brenner": "ringe",
   "Jeg har skrubbet kneet. #skrubbsar": "spørre"
  },
  "ask|Hvilket nummer ringer du? Kryss av.": {
   "Noen knuser et vindu og stjeler.": "112~113/110",
   "Det brenner i søppelkassa.": "110~112/113",
   "Bestefar faller om og puster rart.": "113~110/112",
   "Du lukter brann og ser røyk.": "110~113/112"
  },
  "fill|Skriv nummeret.": {
   "politi #no1-om-politibil": "112",
   "brann #brannbil": "110",
   "ambulanse #ambulans-norden": "113"
  }
 },
 "G1-657": {
  "pick|Hvem kan fortelle om gamle dager? Kryss av.": {
   "en baby #no1-sy6-age-bebe": "nei",
   "lillebror #no1-sy6-age-quatrepattes": "nei",
   "besteforeldre #no1-sy1-grandsparents": "ja",
   "mormor #no1-sm-mormor": "ja"
  },
  "tf|Får du vite noe om livet før? Kryss av.": {
   "Kan vi slutte nå?": "nei",
   "Hva hadde dere ikke hjemme?": "ja",
   "Hva lekte du da du var liten?": "ja",
   "Hvorfor er du så gammel?": "nei",
   "Hva spiste dere til middag?": "ja",
   "Heter du Kari?": "nei",
   "Er du ferdig snart?": "nei",
   "Hvordan kom du til skolen?": "ja"
  }
 },
 "G1-658": {
  "sort|Er det fra skolen før eller skolen nå? Kryss av.": {
   "hvit tavle #classroom/whiteboard": "nå",
   "penn og blekk #no1-oy1-porteplume": "før",
   "kateter #no1-om-kateter": "før",
   "nettbrett #tablet-klick": "nå",
   "pult med lokk #no1-oy1-pupitre": "før",
   "lydbok #ljudbok": "nå",
   "steintavle #no1-oy1-ardoise": "før",
   "vedovn i klasserommet #no1-oy1-poele": "før",
   "PC #laptop": "nå"
  },
  "match|Hva har vi i stedet nå? Trekk strek.": {
   "steintavle #no1-oy1-ardoise": "skrivebok",
   "penn og blekk #no1-oy1-porteplume": "kulepenn",
   "på ski til skolen #no1-sm-skitilskole": "skolebuss",
   "vedovn #no1-oy1-poele": "elektrisk ovn"
  },
  "tf|Bare før, eller både før og nå? Kryss av.": {
   "Barna leker i friminuttet.": "både før og nå",
   "Barna lærer å lese.": "både før og nå",
   "Barna dypper pennen i blekk.": "bare før",
   "Barna lærer å regne.": "både før og nå",
   "Alle sitter i pulter med lokk.": "bare før",
   "Barna har en lærer.": "både før og nå",
   "Barna skriver på steintavle.": "bare før",
   "Læreren fyrer i vedovnen.": "bare før"
  }
 },
 "G1-656": {
  "pick|Hva ser du på bildet? Kryss av.": {
   "bil #vehicles/car": "nei",
   "gatelykt #no1-om-lyktestolpe": "ja",
   "hest #animals/horse": "ja",
   "mobil #no1-oy1-smartphone": "nei",
   "tv #platt-tv": "nei",
   "vogn #no1-om-vogn": "ja"
  }
 },
 "G1-969": {
  "ask|Hva føler barnet? Kryss av.": {
   "Emil får være med på leken. Hva tror du han føler?": "Han er glad.~Han er redd./Han er sint.",
   "Noen ødela tårnet til Ali. Hva tror du han føler?": "Han er sint.~Han er glad./Han er stolt.",
   "Ida hører et høyt smell i mørket. Hva tror du hun føler?": "Hun er redd.~Hun er stolt./Hun er mett.",
   "Nora mister bamsen sin. Hva tror du hun føler?": "Hun er lei seg.~Hun er stolt./Hun er glad."
  },
  "tf|Hva er greit å gjøre når du er sint? Kryss av.": {
   "kaste ting på noen #kastar": "nei",
   "være litt i fred #no1-sx3-lugntrum": "ja",
   "snakke med en voksen #berattar": "ja",
   "slå noen #slar": "nei",
   "puste rolig #andas": "ja",
   "dytte noen #knuffar": "nei",
   "få en klem #kram": "ja",
   "løpe en runde #springa": "ja"
  },
  "fill|Hvordan har barnet det? Skriv.": {
   "#no1-oy1-tristesse": "lei seg",
   "#no1-oy1-colere": "sint",
   "#no1-oy1-peur": "redd",
   "#no1-oy1-joie": "glad"
  },
  "match|Hvordan har barnet det på bildet? Trekk strek.": {
   "lei seg #no1-oy1-tristesse": "ansiktet: lei seg",
   "glad #no1-oy1-joie": "ansiktet: glad",
   "redd #no1-oy1-peur": "ansiktet: redd",
   "sint #no1-oy1-colere": "ansiktet: sint"
  }
 },
 "G1-835": {
  "tf|Kan det hjelpe når du gruer deg? Kryss av.": {
   "få en klem #kram": "ja",
   "gjemme tingene til andre #no1-sy6-sol-cache": "nei",
   "le av andre som gruer seg #skrattar": "nei",
   "gjøre det sammen med noen #b5": "ja",
   "hvile litt #no1-sp-vilar": "ja",
   "si det til en voksen #berattar": "ja",
   "slå noen #slar": "nei",
   "puste rolig #andas": "ja"
  },
  "ask|Hva kan hjelpe? Kryss av.": {
   "Du ser at noen gruer seg. Hva kan du si?": "Vi kan gå sammen.~Ikke vær så barnslig./Skynd deg!",
   "Per gruer seg til å snakke høyt. Hva kan hjelpe?": "å øve for en venn først~å bli ledd av/å snakke så fort du kan",
   "Er det lov å grue seg?": "Ja, alle gjør det av og til.~Nei, bare babyer gjør det./Nei, da må du gå hjem.",
   "Lea gruer seg til å svømme. Hva kan hun gjøre?": "si det til læreren~bade alene/aldri si det til noen"
  }
 },
 "G1-953": {
  "sort|Er det under badetøyet? Kryss av.": {
   "tissefant (penis)": "ja",
   "albuen": "nei",
   "nesa": "nei",
   "hånden": "nei",
   "rumpa": "ja",
   "kneet": "nei",
   "tissekone (vulva)": "ja"
  },
  "tf|Er det greit? Kryss av.": {
   "Noen kiler deg når du sier stopp. #kittlanej": "nei",
   "Du vil være alene på do. #no1-sm-doalene": "ja",
   "En voksen klemmer deg når du ikke vil. #situation-oma-umarmung": "nei",
   "Du vil gi en klem. #kram": "ja",
   "Vi gir high five. #high": "ja",
   "Noen ber deg holde noe vondt hemmelig. #situation-geheimnis": "nei",
   "Du vil vinke i stedet for å gi en klem. #vinkja": "ja"
  },
  "ask|Hva kan du si eller gjøre? Kryss av.": {
   "Tante vil ha en klem, men du vil ikke. Hva kan du gjøre?": "Jeg kan vinke i stedet.~Jeg må gi en klem./Jeg kan dytte henne.",
   "Vennen din sier stopp i leken. Hva gjør du?": "Jeg stopper med en gang.~Jeg fortsetter litt til./Jeg ler og kiler mer.",
   "Du har en vond hemmelighet. Hva gjør du?": "Jeg forteller det til en voksen.~Jeg gjemmer den for alltid./Jeg skriver den på tavla i klassen.",
   "Noen vil ta på deg under badetøyet. Hva sier du?": "Stopp! Og så går jeg til en voksen.~Jeg sier det ikke til noen./Det er min feil, så jeg er helt stille."
  }
 },
 "G1-651": {
  "match|Hvem kan hjelpe her? Trekk strek.": {
   "Jeg får ikke til å lese. #no1-sm-smaabok": "læreren",
   "Jeg har ofte vondt i magen. #no1-sm-vondtmage": "helsesykepleier",
   "Jeg hadde en vond drøm. #no1-sm-mareritt": "de hjemme",
   "Jeg er alene i friminuttet. #ensam": "den som har vakt"
  },
  "ask|Hva gjør du? Kryss av.": {
   "Den voksne har ikke tid. Hva gjør du?": "Jeg spør igjen, eller jeg går til en annen.~Jeg gir opp./Jeg skriker og går hjem fra skolen.",
   "Noen ber deg holde en vond hemmelighet. Hva gjør du?": "Jeg forteller det til en trygg voksen.~Jeg er stille./Jeg skriver den på veggen i gangen.",
   "Noe hjemme gjør deg redd. Hva er lurt?": "å fortelle det til en voksen på skolen~å tro at det er min feil/å holde det hemmelig for alle på skolen",
   "En venn forteller at han er redd. Hva gjør du?": "Vi går til en voksen sammen.~Jeg ler av ham./Jeg sier det til alle i gata.",
   "Du er lei deg på skolen. Hva gjør du?": "Jeg går til læreren.~Jeg gjemmer meg i skogen./Jeg later som jeg er syk.",
   "Du er redd for å si det høyt. Hva kan du gjøre?": "Jeg kan tegne eller skrive det.~Jeg kan vente til jeg glemmer det./Jeg må være modig alene."
  }
 },
 "G1-896": {
  "tf|Er det lurt? Kryss av.": {
   "Jeg spør før jeg laster ned et spill.": "ja",
   "Jeg trykker på alt som blinker.": "nei",
   "Jeg sier adressen min til noen jeg ikke kjenner.": "nei",
   "Jeg forteller når noe er ekkelt.": "ja",
   "Jeg deler et bilde av en venn uten å spørre.": "nei",
   "Jeg holder passordet hemmelig for venner.": "ja",
   "Jeg spør før jeg tar bilde av noen.": "ja",
   "Jeg skriver stygge ting til andre.": "nei"
  },
  "ask|Hva gjør du? Kryss av.": {
   "Noen skriver noe stygt til deg i et spill. Hva gjør du?": "Jeg viser det til en voksen.~Jeg skriver noe verre./Jeg holder det for meg selv.",
   "En du ikke kjenner, vil ha et bilde av deg. Hva gjør du?": "Jeg svarer ikke og sier fra til en voksen.~Jeg sender et fint bilde./Jeg spør hvor han bor.",
   "Et spill vil ha penger. Hva gjør du?": "Jeg spør en voksen.~Jeg trykker ja./Jeg henter bankkortet.",
   "En film er skummel. Hva gjør du?": "Jeg slår den av.~Jeg ser den alene i mørket./Jeg viser den til lillesøster."
  }
 },
 "G1-958": {
  "tf|Passer det med skjerm? Kryss av.": {
   "lage en film sammen #no1-sm-filmlag": "ja",
   "gå over veien #no1-sy6-tv-telephone": "nei",
   "når vi spiser sammen #no1-sp-lunch": "nei",
   "ringe bestemor #no1-sm-bestemorskjerm": "ja",
   "når vi leker ute #fotboll": "nei",
   "finne ut noe om en fugl #no1-sm-fuglskjerm": "ja",
   "regne på skolen #tablet-klick": "ja",
   "når vi skal sove #sover": "nei",
   "Det er leggetid.": "nei",
   "Vi finner navnet på en fugl.": "ja",
   "Vi går over veien.": "nei",
   "Vi lager en film sammen.": "ja",
   "En venn forteller noe viktig.": "nei",
   "Vi spiser middag sammen.": "nei",
   "Vi regner på nettbrett på skolen.": "ja",
   "Vi har videosamtale med bestemor.": "ja"
  },
  "ask|Hva passer best? Kryss av.": {
   "Du har spilt lenge, og øynene er slitne. Hva passer?": "å gå ut og leke~å bytte til en annen skjerm/å slå på mer lys i skjermen",
   "Vennen din er på besøk. Hva passer best?": "å finne på noe sammen~å spille alene/å se bort hele tida",
   "Du skal sove om litt. Hva passer best?": "å høre en bok~å spille et spill til/å se en skummel film"
  }
 },
 "G1-774": {
  "match|Når sier vi det? Trekk strek.": {
   "når vi går #vinkja": "Ha det!",
   "når vi legger oss #sover": "God natt!",
   "når vi har spist #dukar": "Takk for maten!",
   "når vi møtes #no1-sm-hilse": "Hei!"
  },
  "match|Alle sier hei. Hvilket språk er det? Trekk strek.": {
   "Hola!": "spansk",
   "Hejsan!": "svensk",
   "Merhaba!": "tyrkisk",
   "Hello!": "engelsk",
   "Salaan!": "somali"
  }
 },
 "G1-846": {
  "pick|Hva trenger alle barn? Kryss av.": {
   "drage #toys/kite": "nei",
   "omsorg #kram": "ja",
   "mat #no1-sp-lunch": "ja",
   "stor tv #platt-tv": "nei",
   "hjelp når vi er syke #hemmasjuk": "ja",
   "mobil #no1-oy1-smartphone": "nei",
   "godteri #At the Supermarket/candy": "nei",
   "klær #clothing/t-shirt": "ja",
   "et sted å sove #sover": "ja"
  },
  "ask|Les om Mina og Elias. Kryss av.": {
   "Hvem lager middag hos Mina på tirsdag?": "bestefar~mamma/pappa",
   "Hvor mange hjem har Elias?": "to~ett/tre",
   "Hvor spiser Elias hos pappa?": "på gulvteppet~ved bordet/på trappa",
   "Hva er likt hos Mina og Elias?": "De får mat og omsorg.~De bor i samme hus./De har samme mamma."
  }
 },
 "G1-778": {
  "tf|Er det natur, eller har mennesker laget det? Kryss av.": {
   "et tre": "natur",
   "en bekk": "natur",
   "en maur": "natur",
   "et skilt": "mennesker",
   "en vei": "mennesker",
   "en benk": "mennesker",
   "et hus": "mennesker",
   "en stor stein": "natur",
   "en sky": "natur",
   "en bru": "mennesker"
  }
 },
 "G1-959": {
  "match|Hva gjør vi der? Trekk strek.": {
   "legekontor #no1-om-legekontor": "Legen undersøker oss.",
   "bibliotek #no1-om-bibliotek": "Vi låner bøker.",
   "idrettsplass #no1-om-idrettsplass": "Vi trener og spiller kamp.",
   "brannstasjon #no1-om-brannstasjon": "Brannbilene står klare.",
   "kommunehus #no1-om-kommunehus": "Kommunen har kontor her.",
   "butikk #affar": "Vi kjøper mat."
  },
  "fill|Hva heter stedet? Se på skiltet og skriv.": {
   "#no1-om-kommunehus": "kommunehus",
   "#no1-om-legekontor": "legekontor",
   "#no1-om-bibliotek": "bibliotek",
   "#affar": "butikk",
   "#no1-om-brannstasjon": "brannstasjon",
   "#no1-om-idrettsplass": "idrettsplass"
  },
  "ask|Hvor skal de? Kryss av.": {
   "«Vi trenger melk og brød.»": "butikk~legekontor/kommunehus",
   "«Vi skal møte ordføreren.»": "kommunehus~butikk/legekontor",
   "«Jeg har vondt i øret.»": "legekontor~kommunehus/butikk",
   "«Jeg vil se en brannbil.»": "brannstasjon~idrettsplass/bibliotek",
   "«Jeg vil låne en bok.»": "bibliotek~brannstasjon/idrettsplass",
   "«Jeg skal på fotballtrening.»": "idrettsplass~bibliotek/brannstasjon"
  }
 },
 "G2-687": {
  "match|Hva gjør de på jobben? Trekk strek.": {
   "fisker #no1-sm-fisker": "drar garn opp av sjøen",
   "bussjåfør #no1-sy6-qui-bus": "kjører folk trygt fram",
   "snekker #occupations/carpenter": "bygger hus",
   "bonde #occupations/farmer": "steller dyr og dyrker mat",
   "frisør #occupations/barber": "klipper hår",
   "sykepleier #no1-om-sykepleier2": "hjelper dem som er syke",
   "sykepleier #no1-om-sykepleier1": "hjelper dem som er syke"
  },
  "ask|Hvem er jeg? Kryss av.": {
   "Jeg er på sjøen med båten min.": "fisker~sykepleier/bussjåfør",
   "Jeg bruker saks og kam.": "frisør~bonde/sykepleier",
   "Jeg gir medisin og skifter bandasje.": "sykepleier~snekker/frisør",
   "Jeg åpner dørene på hver holdeplass.": "bussjåfør~frisør/fisker",
   "Jeg måler, sager og spikrer.": "snekker~fisker/bonde",
   "Jeg står tidlig opp og melker kuene.": "bonde~bussjåfør/snekker"
  },
  "fill|Hva heter yrket? Skriv.": {
   "#occupations/barber": "frisør",
   "#occupations/carpenter": "snekker",
   "#occupations/farmer": "bonde",
   "#no1-sy6-qui-bus": "bussjåfør",
   "#no1-sm-fisker": "fisker",
   "#no1-om-sykepleier2": "sykepleier",
   "#no1-om-sykepleier1": "sykepleier"
  }
 },
 "G1-661": {
  "tf|Tar vi vare på stedet? Kryss av.": {
   "Vi kaster papir på gresset. #no1-sy6-dechetparc": "nei",
   "Vi vanner blomstene. #no1-sy1-arrose": "ja",
   "Vi rydder søppel. #no1-om-ruskpose": "ja",
   "Vi tegner på benken. #no1-sm-tagging": "nei",
   "Vi sorterer søpla. #sorterar": "ja",
   "Vi knekker greiner på treet. #no1-sm-knekkgrein": "nei",
   "Vi lar bekken være ren. #back": "ja"
  },
  "sort|Hvor hører det til? Kryss av.": {
   "epleskrott #no1-om-epleskrott": "matavfall",
   "brusboks #pantburk": "pant",
   "pappeske #no1-op-lada": "papp",
   "melkekartong #no1-op-mjolk": "papp",
   "eggeskall #no1-om-eggeskall": "matavfall",
   "stor flaske #petstor": "pant"
  }
 },
 "G1-976": {
  "tf|Sant eller usant? Kryss av.": {
   "Vi feirer at skolen er slutt.": "usant",
   "Vi feirer Grunnloven 17. mai.": "sant",
   "Mennene møttes på en strand.": "usant",
   "Mennene møttes på Eidsvoll.": "sant",
   "Grunnloven er en bok om dyr.": "usant",
   "17. mai er bursdagen til kongen.": "usant",
   "Det var i 1814.": "sant",
   "Grunnloven sier hvordan landet skal styres.": "sant"
  }
 },
 "G1-977": {
  "match|Hva heter det? Trekk strek.": {
   "#no1-om-riksvaapen": "riksvåpenet",
   "#no1-om-stortinget": "Stortinget",
   "#kronan": "kongekrona",
   "#no1-om-kongen": "kongen"
  },
  "fill|Hva er det? Skriv.": {
   "#kronan": "krona",
   "#no1-om-riksvaapen": "riksvåpenet",
   "#flNorge": "flagget",
   "#no1-om-kongen": "kongen"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Det norske flagget er grønt.": "usant",
   "Løven holder en øks.": "sant",
   "Det er en løve i riksvåpenet.": "sant",
   "Folket velger Stortinget.": "sant",
   "Det er en elg i riksvåpenet.": "usant",
   "Det norske flagget har et kors.": "sant",
   "Kongen bestemmer lovene alene.": "usant",
   "Løven holder en ball.": "usant"
  }
 },
 "G1-766": {
  "match|Hvilket ord hører til bildet? Trekk strek.": {
   "#chanukkia": "hanukka",
   "#no1-om-vesak": "vesak",
   "#idfest": "id",
   "#korset": "påske",
   "#jul-stall": "jul",
   "#diya": "divali"
  },
  "match|Hvem feirer, og hva? Trekk strek.": {
   "divali #diya": "Hinduer tenner lys.",
   "jul #jul-stall": "Kristne feirer at Jesus ble født.",
   "hanukka #chanukkia": "Jøder tenner lys i åtte dager.",
   "id #idfest": "Muslimer feirer etter fasten.",
   "påske #korset": "Kristne feirer at Jesus sto opp.",
   "vesak #no1-om-vesak": "Buddhister feirer Buddha."
  },
  "tf|Er det en religiøs høytid? Kryss av.": {
   "bursdag #geburtstagstorte": "nei",
   "divali #diya": "ja",
   "jul #jul-stall": "ja",
   "17. mai #no1-sm-barnetog": "nei",
   "vesak #no1-om-vesak": "ja",
   "nyttårsaften #nyar": "nei",
   "id #idfest": "ja",
   "hanukka #chanukkia": "ja"
  },
  "fill|Hvilken høytid er det? Skriv.": {
   "#chanukkia": "hanukka",
   "#korset": "påske",
   "#idfest": "id",
   "#diya": "divali",
   "#no1-om-vesak": "vesak",
   "#jul-stall": "jul"
  },
  "ask|Hva er riktig? Kryss av.": {
   "Hvorfor flytter id seg fra år til år?": "Månen bestemmer datoen.~Kongen bestemmer datoen./Skolen bestemmer datoen.",
   "Hvem feirer vesak?": "buddhister~kristne/muslimer",
   "Hvem feirer hanukka?": "jøder~muslimer/buddhister",
   "Hvem feirer divali?": "hinduer~jøder/kristne",
   "Hvem feirer id?": "muslimer~hinduer/buddhister"
  }
 },
 "G1-775": {
  "match|Hvilket ord hører til bildet? Trekk strek.": {
   "#luciatag": "luciatog",
   "#lussekatt": "lussekatt",
   "#no1-om-julenek": "julenek",
   "#jul-stall": "julekrybbe",
   "#no1-om-adventslys": "adventslys",
   "#no1-om-nisse": "nisse"
  },
  "sort|Hvor hører det til? Kryss av.": {
   "julenek til fuglene #no1-om-julenek": "gammel skikk",
   "gjeterne #jul-herdar": "fortellingen om Jesus",
   "barnet i krybba #jul-stall": "fortellingen om Jesus",
   "pepperkaker #christmas/gingerbread": "gammel skikk",
   "juletre med lys #no1-om-juletre": "gammel skikk",
   "vismennene #jul-visemannen": "fortellingen om Jesus",
   "nissen med grøt #no1-om-nissegrot": "gammel skikk"
  },
  "fill|Hva heter det? Skriv.": {
   "#no1-om-adventslys": "adventslys",
   "#lussekatt": "lussekatt",
   "#no1-om-julenek": "julenek",
   "#jul-stall": "julekrybbe",
   "#luciatag": "luciatog",
   "#no1-om-nisse": "nisse"
  }
 },
 "G1-776": {
  "ask|Hva hører vi i fortellingen? Kryss av.": {
   "Hvorfor sover de ikke i et hus?": "Det er fullt.~Det er kaldt./Det er mørkt.",
   "Hva har vismennene med seg?": "gaver~mat til sauene/en bok",
   "Hvem kommer til Maria med nyheten?": "en engel~en konge/en nabo",
   "Hvor bor Maria først?": "i Nasaret~i Jerusalem/i Roma"
  },
  "tf|Sant eller usant i fortellingen? Kryss av.": {
   "Vismennene kommer med gaver.": "sant",
   "Gjeterne passer kyr.": "usant",
   "Vismennene følger månen.": "usant",
   "Maria og Josef reiser med båt.": "usant",
   "Det er fullt overalt i Betlehem.": "sant",
   "Gjeterne går for å se barnet.": "sant",
   "En engel kommer til Maria.": "sant",
   "Vismennene bor i Betlehem.": "usant"
  }
 },
 "G2-910": {
  "sort|Hvem hører det til? Kryss av.": {
   "går i kirken #kyrkan": "Emma",
   "går i moskeen #moske": "Yusuf",
   "sier «Id mubarak» #no1-om-idkort": "Yusuf",
   "setter ut grøt til nissen #no1-om-nissegrot": "Emma"
  },
  "sort|Hvem gjør det? Kryss av.": {
   "får gaver #christmas/present": "begge",
   "er sammen med familien #no1-sy1-famille5": "begge",
   "går i moskeen #moske": "Yusuf",
   "går i kirken #kyrkan": "Emma",
   "spiser god mat #no1-om-festmat": "begge",
   "sier «Id mubarak» #no1-om-idkort": "Yusuf",
   "pynter juletre #no1-om-juletre": "Emma",
   "setter ut grøt til nissen #no1-om-nissegrot": "Emma"
  }
 },
 "G1-654": {
  "tf|Er det greit å gjøre? Kryss av.": {
   "gjemme tingene til andre #no1-sy6-sol-cache": "nei",
   "hjelpe en som har falt #hjalpupp": "ja",
   "bytte på #b6": "ja",
   "ødelegge det andre bygger #river": "nei",
   "dele fargene #delar": "ja",
   "dytte for å komme først #knuffar": "nei",
   "le av noen #skrattar": "nei",
   "trøste en venn #trostar": "ja",
   "gi tilbake lommeboka #no1-sm-lommebokgi": "ja"
  },
  "match|Hvilket ord passer? Trekk strek.": {
   "Mia gir lommeboka til sjåføren. #accessories/wallet": "ærlig",
   "Sara gir én bolle til hver. #no1-om-boller": "rettferdig",
   "Jonas plukker opp bøkene sammen med Amina. #no1-om-boeker": "hjelpsom"
  },
  "ask|Hva gjør du? Kryss av.": {
   "Ballen din knuser en rute. Ingen så det. Hva er ærlig?": "Jeg sier fra at det var meg.~Jeg sier at det var vinden./Jeg løper hjem.",
   "En ny gutt i klassen finner ikke garderoben. Hva er hjelpsomt?": "Jeg viser ham veien.~Jeg sier at han må lete selv./Jeg ler av ham.",
   "Alle vil huske. Hva er rettferdig?": "Vi bytter på.~Den sterkeste bestemmer./Den som roper høyest, får huske.",
   "Du fikk for mye penger igjen i butikken. Hva er ærlig?": "Jeg gir pengene tilbake.~Jeg gjemmer dem./Jeg kjøper is og sier ingenting."
  },
  "fill|Bruk hvert ord én gang: ærlig, hjelpsom, rettferdig.": {
   "Sara er #no1-om-boller": "rettferdig",
   "Mia er #accessories/wallet": "ærlig",
   "Jonas er #no1-om-boeker": "hjelpsom"
  }
 },
 "G1-979": {
  "ask|Hva kan du gjøre? Kryss av.": {
   "Du knuste en vase. Ingen så det. #no1-om-knustvase": "Jeg sier fra at det var meg.|Jeg henter en voksen og forteller det.~Jeg sier at det var hunden./Jeg gjemmer bitene og er stille.",
   "To barn vil ha den siste bollen. #no1-om-sistebolle": "Vi deler den i to.|Vi trekker lodd om den.~Jeg griper den og løper./Den sterkeste får den.",
   "En i klassen får ikke være med i leken. #ensam": "Jeg ber en voksen hjelpe til.|Jeg sier: Kom, du kan være med oss!~Jeg sier at leken er full./Jeg ler sammen med de andre.",
   "Du finner en tikrone i garderoben. #no1-om-tikrone": "Jeg spør hvem som har mistet den.|Jeg gir den til læreren.~Jeg putter den i lomma og sier ingenting./Jeg kaster den i bekken."
  }
 },
 "G1-980": {
  "match|Hvilket bilde passer? Trekk strek.": {
   "Bilal: «Vi sier at Allah skapte sola, månen og dyrene.»": "bildet til Bilal",
   "Miriam: «I fortellingen lager Gud havet og landet.»": "bildet til Miriam",
   "Oskar: «Forskerne sier at alt begynte med et stort smell.»": "bildet til Oskar",
   "Anjali: «Vi forteller om Brahma og lotusblomsten.»": "bildet til Anjali"
  }
 },
 "G1-981": {
  "ask|Hva hører vi i fortellingen? Kryss av.": {
   "Hvor mange dager regner det?": "førti~to/hundre",
   "Hva skjer når regnet er slutt?": "Vannet synker.~Vannet stiger./Det blir vinter.",
   "Hva er regnbuen tegn på i fortellingen?": "et løfte~en ny storm/en lang vinter",
   "Hvem ber Noa om å bygge?": "Gud~en konge/naboen"
  }
 },
 "G1-982": {
  "ask|Hva hører vi i fortellingen? Kryss av.": {
   "Hvem roper gjeteren til når han kommer hjem?": "naboene~kongen/sauene",
   "Hvor mange sauer lar han stå igjen?": "nittini~to/ti",
   "Hvem fortalte historien?": "Jesus~Noa/Moses",
   "Hva vil fortellingen si oss?": "Hver eneste én er viktig.~Sauer er best på fjellet./Man må ha mange dyr."
  }
 },
 "G1-983": {
  "tf|Sant eller usant i fortellingen? Kryss av.": {
   "Eieren skal gi kamelen mer arbeid.": "usant",
   "Kamelen har spist for mye.": "usant",
   "Kamelen er sulten.": "sant",
   "Muhammad snakker med eieren.": "sant",
   "Kamelen gråter når den ser Muhammad.": "sant",
   "Kamelen er lei seg fordi det regner.": "usant",
   "Muhammad går forbi uten å stoppe.": "usant",
   "Kamelen har arbeidet for mye.": "sant"
  },
  "ask|Hva er riktig? Kryss av.": {
   "Hva gjør Muhammad for at kamelen skal bli rolig?": "Han stryker den.~Han synger for den./Han binder den.",
   "Hva spør Muhammad om?": "hvem som eier kamelen~hva kamelen heter/hvor gammel kamelen er",
   "Hvem kommer fram når Muhammad spør?": "en ung mann~en gammel kone/et barn"
  }
 },
 "G1-984": {
  "ask|Hva hører vi i fortellingen? Kryss av.": {
   "Hva vil fortellingen vise?": "Vi skal ikke skade det som lever.~Vi skal øve på å skyte./Svaner er farlige.",
   "Hvem skjøt pila?": "Devadatta~Siddhartha/den kloke mannen",
   "Hvem får svanen, sier den kloke mannen?": "den som redder livet~den som skjøt pila/den som roper høyest",
   "Hvor går Siddhartha når svanen faller ned?": "i hagen~på stranda/i byen"
  }
 }
};
module.exports = { FACTS, PLACE, NOAH };
