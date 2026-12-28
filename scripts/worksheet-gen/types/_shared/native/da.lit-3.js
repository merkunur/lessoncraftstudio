/**
 * da.lit-3.js: the Danish pages of 112 worksheet types for dansk in 3. klasse and the Danish catalogue page of the verb table G2-485
 * (Batch da-lit-3, Daily Teaching System, 2026-12-28). Written in Danish, no text is translated:
 *   _da-lit-3-sider-a.js    choosing a book, reading strategies for stories and fact texts, key words, unknown words, cause, fact or opinion
 *   _da-lit-3-sider-b.js    nouns, adjectives, word classes, verbs in all tenses, r or no r
 *   _da-lit-3-sider-c.js    writing a story, og and at, words that sound alike, spelling, the dictionary, dictation, proofreading
 *   _da-lit-3-sider-d.js    fairy tale, fable, legend, Nordic gods, authors, sin or hans, de or dem, nogen or nogle, ligge or lægge
 *   _da-lit-3-sider-e.js    fact books, searching the web, tables, interview, a fact text, sentence marks, commas, subject and verb, dialogue
 *   _da-lit-3-sider-f.js    poems, songs, riddles, three kinds of text
 *   _da-lit-3-sider-g.js    opinions, talking and listening, the way on a map, giving a talk, compound words, sayings
 *   _da-lit-3-sider-h.js    reading together, fluency, comic strips, poster, drama, letter, review, news, describing a thing
 *   _da-lit-3-sider-i.js    checking a claim, copyright, the computer, the net, handwriting, Norwegian, Swedish, dialects, old and new words
 *   _da-lit-3-sider-j.js    the verb table (catalogue page only; a maker keeps its own page)
 * Every word a child reads alone stands in the word list of the batch: qa/verify-da-lit-3.js proves it.
 */
'use strict';
const X = require('./_da-lit-3-kit.js');
const SIDER = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i'].map((f) => require('./_da-lit-3-sider-' + f + '.js'));
const SKEMA = require('./_da-lit-3-sider-j.js');
/** the description of the page (120 to 170 characters) and its short clause */
const SKILL = {
  'G3-676': ["Eleven læser bagsiden af fire bøger, finder ud af, hvilken slags bøger det er, vælger en, der passer, og begrunder sit valg.", "Bruge bagsiden til at vælge en bog, der passer."],
  'G3-269': ["Eleven finder bøger på biblioteket: skønlitteratur efter forfatterens efternavn og fagbøger efter det nummer, emnet har.", "Finde en bog på hylden efter navn eller nummer."],
  'G3-737': ["Eleven læser en kort tekst med replikker flere gange, planlægger pauser og tryk og bruger stemmen, så man hører, hvem der taler.", "Læse højt med pauser, tryk og stemme."],
  'G3-738': ["Eleven finder svar, der står direkte i teksten, tænker sig til svar mellem linjerne og viser de ord, der hjalp på vej.", "Finde svar på linjen og mellem linjerne."],
  'G3-739': ["Eleven ser på, hvad en person i historien gør og siger, finder ud af, hvad personen føler, og viser det med ord fra teksten.", "Finde ud af, hvad en person føler, og vise hvorfor."],
  'G3-740': ["Eleven læser en historie, finder ud af, hvad den vil fortælle os, bruger ordet tema og viser det sted i teksten, der passer til.", "Finde temaet i en historie og vise, hvor det står."],
  'G3-678': ["Eleven taler om en tekst ud fra fire spørgsmål, fortæller, hvad der undrer, og lytter til, hvad de andre i gruppen har set.", "Tale om en bog og lytte til de andres tanker."],
  'G3-741': ["Eleven skriver titel, forfatter og sidetal i en læselog og vælger det vigtigste i et kapitel, så det kan stå i en enkelt sætning.", "Skrive læselog og det vigtigste i et kapitel."],
  'G3-670': ["Eleven bruger det, man ved i forvejen, stiller spørgsmål til en fagtekst og ser bagefter efter, hvad teksten svarede på.", "Bruge sin viden og stille spørgsmål før læsning."],
  'G3-671': ["Eleven finder de vigtigste ord i hvert afsnit af en fagtekst, skriver dem ned og fortæller teksten igen ud fra ordene.", "Finde nøgleord i en fagtekst og fortælle med dem."],
  'G3-672': ["Eleven siger med få ord, hvad et afsnit mest handler om, vælger eller skriver en overskrift og finder detaljer, der hører til.", "Finde det vigtigste i et afsnit og detaljerne til."],
  'G3-003': ["Eleven samler det vigtigste fra en fagtekst i et tankekort med grene og bruger kortet til at fortælle, når teksten er lagt væk.", "Samle viden i et tankekort og fortælle ud fra det."],
  'G3-973': ["Eleven møder et ukendt ord, læser sætningerne omkring det, finder spor i teksten og forklarer med egne ord, hvad ordet må betyde.", "Finde ud af et ukendt ord med spor i teksten."],
  'G3-501': ["Eleven læser en fagtekst, finder ud af, hvad der sker, og hvorfor det sker, og binder årsag og virkning sammen med fordi og derfor.", "Finde årsag og virkning med fordi og derfor."],
  'G3-548': ["Eleven skelner mellem fakta, som man kan tjekke, og meninger, som man kan være uenig i, og skriver selv sætninger af begge slags.", "Skelne mellem fakta og mening i en tekst."],
  'G3-151': ["Eleven bøjer navneord i ental og flertal, ubestemt og bestemt, og husker det r, man ikke hører til sidst i ord som bilerne.", "Skrive navneord i de fire former."],
  'G3-533': ["Eleven skriver navneord, der får en ny vokal i flertal, som bog og bøger, og bruger dem i sætninger, hvor der er mere end én.", "Skrive navneord, der skifter vokal i flertal."],
  'G3-532': ["Eleven sorterer navneord efter, hvordan de danner flertal, og kender dem, der er ens i ental og flertal, som får og mus.", "Danne flertal af navneord, også dem, der er ens."],
  'G3-452': ["Eleven bøjer tillægsord, så de passer til navneordet: efter en, efter et og i flertal, og bruger dem til at beskrive ting.", "Bøje tillægsord, så de passer til navneordet."],
  'G3-657': ["Eleven sammenligner ting med -ere og -est, med mere og mest foran lange ord og med de ord, der har deres helt egne former.", "Sammenligne med større, størst, mere og mest."],
  'G3-984': ["Eleven danner tillægsord med -ig og -lig ud fra andre ord, bruger dem i sætninger og husker det g til sidst, man ikke hører.", "Danne og stave tillægsord på -ig og -lig."],
  'G3-743': ["Eleven finder navneord, udsagnsord og tillægsord i en tekst, bruger en prøve til hver ordklasse og skifter ordene ud med andre.", "Finde navneord, udsagnsord og tillægsord."],
  'G3-152': ["Eleven skriver udsagnsord i datid med -ede og -te, kender dem, der får en helt ny form, og fortæller om noget, der er sket.", "Skrive datid med -ede, -te eller en ny form."],
  'G3-656': ["Eleven danner førnutid med har eller er og den rigtige form af udsagnsordet og bruger den om noget, der allerede er sket.", "Danne førnutid med har eller er."],
  'G3-742': ["Eleven skriver om det, der ikke er sket endnu, med skal, vil eller nutid og et ord for tiden, og laver planer og spådomme.", "Skrive om fremtiden med skal, vil og ord for tiden."],
  'G3-060': ["Eleven skriver en kort tekst om fra nutid til datid eller fra jeg til hun eller han og passer på, at alle ordene følger med.", "Skrive en tekst om til datid eller til en anden person."],
  'G3-744': ["Eleven kender tre måder at begynde en historie på, med en replik, en handling eller et sted, og skriver sine egne begyndelser.", "Skrive en begyndelse, der får læseren til at læse videre."],
  'G3-745': ["Eleven beskriver et sted med det, man kan se, høre, lugte og mærke, og ser, hvordan ordene om stedet ændrer stemningen.", "Beskrive et sted med flere sanser."],
  'G3-748': ["Eleven planlægger en historie med hvem, hvor, problem, vendepunkt og slutning og skriver den, så læseren kan følge med.", "Planlægge en historie og skrive efter planen."],
  'G3-746': ["Eleven driver en historie frem med ord som pludselig, bagefter og til sidst og sætter udsagnsordet lige efter tidsordet.", "Bruge ord for tiden, når man fortæller."],
  'G3-004': ["Eleven deler en tekst i afsnit, giver hvert afsnit ét emne og en overskrift og begynder på en ny linje, når emnet skifter.", "Dele en tekst i afsnit med hvert sit emne."],
  'G3-837': ["Eleven læser en historie uden slutning, finder ud af, hvad læseren gerne vil vide, og skriver en slutning, der løser problemet.", "Skrive en slutning, der passer til begyndelsen."],
  'G3-749': ["Eleven gør en kladde bedre ved at skrive til, slette det, der ikke hører med, og bytte ord ud med nogle, der er mere præcise.", "Forbedre en kladde: skrive til, slette og bytte ud."],
  'G3-750': ["Eleven giver respons på en kammerats tekst: to ting, der er gode, og et ønske, som viser, hvordan teksten kan blive bedre.", "Give ros og et ønske, der hjælper den, der skriver."],
  'G3-759': ["Eleven skriver at foran et udsagnsord i navnemåde og og mellem to ord af samme slags, selv om de to ord tit lyder ens.", "Vælge mellem og og at foran et udsagnsord."],
  'G3-771': ["Eleven læser og skriver ord, der lyder ens, men staves forskelligt, og bruger sætningen til at finde ud af, hvilket ord det er.", "Skrive det rigtige af to ord, der lyder ens."],
  'G3-153': ["Eleven vælger mellem e og æ i ord med en kort vokal og finder et ord i den samme familie, der viser, hvordan ordet staves.", "Vælge e eller æ med hjælp fra ordets familie."],
  'G3-154': ["Eleven skriver to ens konsonanter i ord som gammel og kun én, når der kommer en ny konsonant lige efter, som i ordet gamle.", "Skrive én konsonant, når der kommer en ny lige efter."],
  'G3-770': ["Eleven øver ord, som mange staver forkert, finder det sted i ordet, der driller, og laver sine egne huskeregler og sin egen liste.", "Øve svære ord og finde på en huskeregel."],
  'G3-772': ["Eleven sætter ord i alfabetisk orden, slår op i ordbogen og læser et opslag med ordklasse, bøjning, betydning og eksempel.", "Finde et ord i ordbogen og læse opslaget."],
  'G3-103': ["Eleven lytter til hele sætninger, siger dem selv, skriver dem og retter dem bagefter med en liste over det, man skal se efter.", "Skrive hele sætninger efter diktat og rette dem."],
  'G3-668': ["Eleven retter en tekst i runder og leder efter én slags fejl ad gangen: stort bogstav, tegn, r i nutid og sammensatte ord.", "Rette en tekst, én slags fejl ad gangen."],
  'G3-751': ["Eleven læser et folkeeventyr, finder det, der er typisk, for eksempel tallet tre, magi og modsætninger, og viser det i teksten.", "Finde folkeeventyrets kendetegn i en tekst."],
  'G3-979': ["Eleven skelner mellem eventyr, fabel og sagn, begrunder det med teksten og skriver selv et sagn om et sted, man kender.", "Kende forskel på eventyr, fabel og sagn."],
  'G3-752': ["Eleven læser korte eventyr fra forskellige lande, finder det vigtigste i dem og ser, hvad der er ens, og hvad der er forskelligt.", "Læse og sammenligne eventyr fra flere lande."],
  'G3-754': ["Eleven læser en kort nordisk myte, finder ud af, hvem guderne er, og hvad de kan, og fortæller myten med sine egne ord.", "Læse og genfortælle en nordisk myte."],
  'G3-757': ["Eleven læser om en dansk forfatter, finder oplysninger om liv og bøger, samler dem i et faktakort og sammenligner to forfattere.", "Læse om en forfatter og lave et faktakort."],
  'G3-753': ["Eleven planlægger et eventyr med en helt, en, der er ond, prøver og en magisk ting og skriver det med de ord, eventyr plejer at bruge.", "Planlægge og skrive sit eget eventyr."],
  'G3-001': ["Eleven skriver sin, sit eller sine, når det er personens egen ting, og hans, hendes eller deres, når det er en andens.", "Vælge mellem sin, sit, sine, hans og hendes."],
  'G3-002': ["Eleven bruger prøven med vi og os til at finde ud af, om der skal stå de eller dem, og skriver ordene i sine egne sætninger.", "Vælge mellem de og dem med prøven vi og os."],
  'G3-155': ["Eleven skriver da om det, der skete én bestemt gang, og når om det, der sker hver gang, eller som først skal ske senere.", "Vælge mellem da og når i en sætning."],
  'G3-760': ["Eleven læser en hel fagside med tekst, faktaboks og billedtekst, finder svar og forklarer, hvad de tre dele kan bruges til.", "Finde svar i tekst, faktaboks og billedtekst."],
  'G3-761': ["Eleven finder oplysninger i en fagbog med indholdsfortegnelsen forrest og stikordsregisteret bagest og ved, hvornår man bruger hvad.", "Finde den rigtige side i en fagbog."],
  'G3-762': ["Eleven vælger to eller tre præcise søgeord, læser de korte svar, der kommer frem, og vurderer, hvilken side der er bedst at åbne først.", "Søge på nettet og vælge det bedste svar."],
  'G3-763': ["Eleven finder ud af, hvem der har skrevet en tekst, hvem den er til, og om den skal oplyse, underholde eller få læseren til noget.", "Finde afsender, modtager og formål i en tekst."],
  'G3-764': ["Eleven noterer det vigtigste i en fagtekst som korte stikord og bruger dem til at fortælle eller skrive teksten igen bagefter.", "Skrive stikord og bruge dem bagefter."],
  'G3-765': ["Eleven læser en tabel og et søjlediagram, finder svar i dem, tegner selv søjler og fortæller med ord, hvad tallene viser.", "Læse og lave tabeller og søjlediagrammer."],
  'G3-683': ["Eleven skelner mellem åbne og lukkede spørgsmål, skriver gode spørgsmål i rækkefølge og noterer svarene i et interview.", "Stille åbne spørgsmål i et interview."],
  'G3-766': ["Eleven bygger en fagtekst op med overskrift, indledning, afsnit og slutning, finder viden om emnet og skriver den med sine egne ord.", "Skrive en fagtekst med overskrift og afsnit."],
  'G3-767': ["Eleven hører, hvor en sætning slutter, sætter punktum, spørgsmålstegn eller udråbstegn og begynder den næste med stort bogstav.", "Sætte punktum, spørgsmålstegn og udråbstegn."],
  'G3-769': ["Eleven skriver navne med stort begyndelsesbogstav, ugedage, måneder og sprog med lille begyndelsesbogstav og kender forskel på I og i.", "Bruge stort og lille begyndelsesbogstav."],
  'G3-768': ["Eleven sætter komma mellem de ting, der bliver remset op, og lader det være foran det sidste »og« eller »eller« i remsen.", "Sætte komma, når man remser op."],
  'G3-660': ["Eleven finder udsagnsleddet ved at flytte sætningen til en anden tid og ser, at det nogle gange består af et hjælpeord og et hovedord.", "Finde udsagnsleddet i en sætning."],
  'G3-661': ["Eleven finder grundleddet ved at spørge hvem eller hvad sammen med udsagnsleddet, også når grundleddet består af flere ord.", "Finde grundleddet i en sætning."],
  'G3-156': ["Eleven binder to hele sætninger sammen med men, for eller så og sætter komma lige foran det ord, der binder dem sammen.", "Sætte komma, når to sætninger bindes sammen."],
  'G3-747': ["Eleven skriver replikker med anførselstegn og komma, begynder på en ny linje, når en ny taler, og varierer ordet sagde.", "Skrive replikker med anførselstegn."],
  'G3-971': ["Eleven binder sætninger sammen med fordi, men og derfor, så meningen bliver klar, og sætter ordene i den rigtige rækkefølge.", "Binde sætninger sammen med fordi, men og derfor."],
  'G3-755': ["Eleven læser et digt højt, finder ord, der rimer, forklarer et sprogligt billede og skriver selv videre i den samme rytme.", "Finde rim og sproglige billeder i et digt."],
  'G3-756': ["Eleven skriver egne digte ud fra sanser og farver, prøver en fast form med elleve ord og læser digtet højt for en makker.", "Skrive digte med sanser og en fast form."],
  'G3-158': ["Eleven læser et vers fra en gammel dansk sang, finder rim, forklarer gamle ord og ser, at en sangtekst er bygget som et digt.", "Læse et vers fra en sang som et digt."],
  'G3-157': ["Eleven leger med sproget i bogstavrim, vittigheder og gåder, forklarer ord, der betyder to ting på én gang, og laver sine egne.", "Lege med ord, der begynder ens eller betyder to ting."],
  'G3-684': ["Eleven ser på, hvordan en tekst er stillet op, kender forskel på historie, digt og skuespil og bruger ord som vers, replik og afsnit.", "Kende forskel på historie, digt og skuespil."],
  'G3-773': ["Eleven siger sin mening og giver en begrundelse, der passer til, finder noget for og noget imod og lytter til en makkers svar.", "Sige sin mening og begrunde den."],
  'G3-005': ["Eleven spørger, kommenterer og bygger videre på det, andre siger, så gruppen når frem til noget sammen, og alle kommer til orde.", "Bygge videre på andres idéer i en samtale."],
  'G3-774': ["Eleven lytter til en makker, viser det ved at sige det samme med egne ord og spørger, når der er noget, der ikke er klart.", "Lytte og genfortælle, hvad den anden mener."],
  'G3-976': ["Eleven lytter til en kort tekst, som læreren læser højt, noterer det vigtigste og siger, hvad den, der fortæller, gerne vil sige.", "Lytte til en tekst og finde det vigtigste."],
  'G3-775': ["Eleven følger en vej på et kort over en lille by og skriver selv en vejbeskrivelse med højre, venstre, ligeud og gadenavne.", "Følge og skrive en vejbeskrivelse."],
  'G3-776': ["Eleven planlægger en fremlæggelse med begyndelse, midte og slutning, skriver korte stikord og vælger et billede eller en ting.", "Planlægge en fremlæggelse med stikord."],
  'G3-777': ["Eleven øver stemme, øjne og ro foran klassen, følger gode råd og giver venlig respons på en fremlæggelse, ikke på personen.", "Fremlægge tydeligt og give venlig respons."],
  'G3-778': ["Eleven hører, hvordan stemme og tryk ændrer det, en sætning betyder, og prøver den samme sætning og samtale på flere måder.", "Bruge stemme og tryk til at vise, hvad man mener."],
  'G3-441': ["Eleven sætter to ord sammen til ét med e, s eller ingenting imellem og ser, at det sidste ord bestemmer, om det hedder en eller et.", "Lave sammensatte ord med e, s eller ingenting."],
  'G3-442': ["Eleven ordner ord i grupper, finder det ord, der dækker hele gruppen, og bruger det, når et ord skal forklares for en anden.", "Ordne ord i grupper og forklare dem."],
  'G3-970': ["Eleven læser almindelige danske talemåder i en sætning, finder ud af, hvad de betyder, og bruger dem selv i en lille historie.", "Forstå og bruge danske talemåder."],
  'G3-268': ["Eleven læser den samme tekst højt sammen med en makker, i kor, som ekko og på skift, og viser bagefter, at teksten er forstået.", "Læse højt med en makker på tre måder."],
  'G3-064': ["Eleven læser hyppige ord uden at stave sig frem, finder dem hurtigt igen og kender endelserne -lig, -hed og -ende i de lange ord.", "Genkende hyppige ord og endelser med det samme."],
  'G3-267': ["Eleven læser den samme tekst højt i et minut på tre forskellige dage, følger sin egen fremgang og viser, at teksten er forstået.", "Følge sin egen læsehastighed og forstå teksten."],
  'G3-053': ["Eleven følger personer og ting gennem en tekst, når de bliver kaldt han, hun, den eller min, og skriver selv, så ingen er i tvivl.", "Vide, hvem han, hun, den og min handler om."],
  'G3-758': ["Eleven læser en lille tegneserie, kender talebobler, tankebobler og lydord og laver ruder, hvor ord og billede fortæller sammen.", "Læse og lave en tegneserie med bobler og lydord."],
  'G3-266': ["Eleven læser en kort fabel, vælger de vigtigste øjeblikke og fortæller den igen som tegneserie med billeder og korte replikker.", "Fortælle en fabel som tegneserie."],
  'G3-783': ["Eleven planlægger en plakat, vælger de få ord, der er vigtige, og sætter overskrift, billede og tekst, så man ser det på afstand.", "Lave en plakat med få ord og et billede."],
  'G3-688': ["Eleven læser en kort scene, vælger de vigtigste øjeblikke og viser dem med krop og ansigt uden at tale og uden at bevæge sig.", "Vise en scene med kroppen uden at tale."],
  'G3-689': ["Eleven læser et kort skuespil med fordelte roller, bruger ordet i parentes og planlægger, hvordan rollen skal gå og tale.", "Læse og spille et lille skuespil med roller."],
  'G3-687': ["Eleven vælger et stykke fra en bog, øver det flere gange, planlægger pauserne og de svære ord og læser det højt for nogle, der lytter.", "Øve et stykke og læse det højt for andre."],
  'G3-779': ["Eleven skriver et brev til en, man ikke kender, med sted og dato, hilsen, en forklaring om, hvem man er, et ønske, afslutning og navn.", "Skrive et brev med alle dets dele."],
  'G3-704': ["Eleven ser på, hvem der skal læse en tekst, og vælger hilsen, ord og forklaring, så det passer til en ven eller til skolelederen.", "Skrive, så det passer til den, der skal læse."],
  'G3-780': ["Eleven skelner mellem det, en bog handler om, og det, nogen synes om den, og skriver selv en kort anmeldelse med en begrundelse.", "Skrive en kort anmeldelse med en begrundelse."],
  'G3-703': ["Eleven finder hvad, hvem, hvor og hvornår i en kort nyhed og skriver sin egen med en god rubrik, hvor det vigtigste kommer først.", "Læse og skrive en kort nyhed med en rubrik."],
  'G3-694': ["Eleven skriver en tekst, der begynder med en mening, giver to begrundelser med hver sit eksempel og slutter med ordet derfor.", "Skrive sin mening med begrundelser og eksempler."],
  'G3-705': ["Eleven beskriver en ting med farve, form, størrelse, materiale og kendetegn så nøjagtigt, at ejeren kan kende den mellem mange.", "Beskrive en ting, så ejeren kan kende den."],
  'G3-047': ["Eleven tjekker en påstand ved at se, hvem der siger det, hvornår det er skrevet, og om andre gode kilder siger det samme.", "Tjekke en påstand i flere kilder."],
  'G3-020': ["Eleven ved, at den, der har lavet et billede eller en tekst, bestemmer over det, spørger om lov, skriver kilden og bruger egne ord.", "Spørge om lov og skrive, hvem der har lavet det."],
  'G3-781': ["Eleven bruger klip, sæt ind, fortryd og stavekontrol, når en tekst skal rettes, og læser selv efter fejl, som computeren ikke ser.", "Skrive og rette en tekst på computer."],
  'G3-784': ["Eleven tænker over, hvem der læser med på nettet, og hvor længe det bliver der, og skriver kommentarer, der hjælper andre.", "Tænke på dem, der læser med på nettet."],
  'G3-816': ["Eleven ser, at en kort besked kan læses på flere måder, når man ikke kan høre stemmen, og skriver den venligt og klart.", "Skrive en besked, som ingen misforstår."],
  'G3-782': ["Eleven skriver i hånden, så andre kan læse det: jævn størrelse, plads mellem ordene, bogstaver på linjen og god sammenbinding.", "Skrive i hånden, så andre kan læse det."],
  'G3-162': ["Eleven sammenligner ord på dansk, norsk og svensk, ser, hvor meget de ligner hinanden, og passer på ord, der betyder noget andet.", "Forstå ord på norsk og svensk."],
  'G3-159': ["Eleven finder mønstre mellem danske og svenske ord, for eksempel g og k eller b og p, og bruger dem til at forstå svensk.", "Bruge mønstre til at forstå svenske ord."],
  'G3-161': ["Eleven læser en kort tekst på norsk bokmål, bruger de ord, der ligner dansk, og viser på dansk, hvad teksten handler om.", "Læse en kort norsk tekst og svare på dansk."],
  'G3-262': ["Eleven læser ord fra dialekter i flere dele af landet, skriver dem på rigsdansk og ved, at alle måder at tale på er lige gode.", "Kende dialektord fra flere dele af Danmark."],
  'G3-986': ["Eleven sammenligner det samme ord på flere sprog, ser, hvilke der ligner hinanden, og bruger det sprog, man selv kender.", "Sammenligne et ord på flere sprog."],
  'G3-113': ["Eleven forklarer gamle ord, som er ved at gå af brug, og nye ord, som er kommet til, og ser, at sproget følger med tingene.", "Forklare gamle ord og nye ord i dansk."],
  'G3-707': ["Eleven ser forskel på det sprog, vi taler, og det, vi skriver, og laver en talt fortælling om til en tekst med hele sætninger.", "Kende forskel på tale og skrift."],
};
// these name no onlyLocales, so the loader counts Danish as printed, but there was no Danish page
const REPLACES = new Set(['G3-501', 'G3-548', 'G3-533', 'G3-532']);
// every page of the batch is a 3. klasse page
const chain = (id) => (spec) => ({
  ...(spec.themeAxis && spec.themeAxis.applicable ? { levelSetThemeless: true } : {}),
  skillSentence: { ...(spec.skillSentence || {}), da: { full: SKILL[id][0], short: SKILL[id][1] } }, ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), da: '8-10' },
});
const entry = (id, build) => [id, { build, ...(REPLACES.has(id) ? { replaces: true } : {}), verify: X.verifyAll, levelSetWords: X.levelSetWords, chain: chain(id) }];
module.exports = Object.fromEntries([
  ...SIDER.flatMap((M) => Object.keys(M.PAGES).filter((id) => SKILL[id]).map((id) => entry(id, (args, ctx) => M.build(id, args, ctx)))),
  ['G2-485', { chain: SKEMA.chain('G2-485', {"t":"Skema over udsagnsord: at læse, læser, læste, har læst","l":["Skriv den form, der mangler i hver linje.","Skriv tre former ud fra den ene, der står.","Skriv alle former, og brug dem i sætninger."],"k":["Eleven bøjer udsagnsord i et skema med navnemåde, nutid, datid og førnutid og bruger formerne i sætninger om nu og om i går.","Bøje udsagnsord i navnemåde, nutid, datid og førnutid."]}) }],
]);
