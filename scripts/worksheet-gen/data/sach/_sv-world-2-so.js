/**
 * _sv-world-2-so.js: the words of the Swedish årskurs 2 pages in SO (batch sv-world-2). Written in Swedish for Swedish
 * eight-year-olds; every fact with its source in stage-p/sv/world-2/SOURCES.md. { q, a, w } = a question, its one right
 * answer, its wrong ones.
 */
'use strict';
const P = (pic) => ({ pic }), A = (art) => ({ art }), O = (own) => ({ own }), S = (osc) => ({ osc }), C = (sc) => ({ sc }), J = (obj) => ({ obj });
const it = (f, text, short) => ({ f, text, short });
const q = (text, a, w, f) => ({ q: text, a, w, f });

module.exports = {
  /* ---- livsfrågor */
  SORG: {
    text: [
      { om: 'en hund', who: 'Bosse', t: ['Elis hund Bosse var femton år.', 'I höstas blev han svag, och en dag dog han.', 'Elis grät mycket.', 'Ibland blev han arg. Ibland skrattade han åt något roligt som Bosse hade gjort.', 'Nu har Elis en bild av Bosse på väggen.'], fr: [q('Hur kände sig Elis?', 'Han kände olika saker.', ['Han kände inget.', 'Han var bara glad.']), q('Vad har Elis på väggen?', 'en bild av Bosse', ['en karta', 'en ny hund'])] },
      { om: 'en morfar', who: 'morfar', t: ['Almas morfar var gammal och sjuk.', 'I våras dog han.', 'Först kändes allt tomt.', 'Alma kunde vara ledsen på morgonen och leka på rasten samma dag.', 'På lördagar lagar familjen morfars favoritsoppa och berättar om honom.'], fr: [q('Hur kändes det först?', 'Det kändes tomt.', ['Det kändes roligt.', 'Det kändes som vanligt.']), q('Vad gör familjen på lördagar?', 'De lagar soppa och berättar.', ['De glömmer morfar.', 'De får inte prata om honom.'])] },
      { om: 'en katt', who: 'Missan', t: ['Samiras katt Missan var med i familjen i tio år.', 'I vintras blev hon sjuk och dog.', 'Samira ville inte prata om det.', 'Efter en vecka berättade hon för sin lärare.', 'Hon ritade Missan, och då kändes det lite lättare.'], fr: [q('Vem berättade Samira för?', 'sin lärare', ['ingen', 'en granne']), q('Vad gjorde det lite lättare?', 'Hon ritade Missan.', ['Hon glömde Missan.', 'Hon fick en leksak.'])] },
      { om: 'en farmor', who: 'farmor', t: ['Viggos farmor dog i somras.', 'Viggo blev arg och sparkade på en sten.', '”Det är okej att vara arg”, sa pappa.', 'De satt tysta en stund.', 'Sedan tände de ett ljus och tittade på bilder av farmor.'], fr: [q('Vad sa pappa?', 'Det är okej att vara arg.', ['Sluta vara arg.', 'Prata inte om farmor.']), q('Vad gjorde de sedan?', 'De tände ett ljus.', ['De köpte en sten.', 'De gick och badade.'])] },
      { om: 'en kanin', who: 'Snö', t: ['Noors kanin Snö låg stilla i buren en morgon. Snö var död.', 'Noor blev både ledsen och orolig.', '”Var det mitt fel?” undrade hon.', '”Nej”, sa mamma. ”Snö var gammal.”', 'De begravde Snö i trädgården och sjöng en sång.'], fr: [q('Var det Noors fel?', 'Nej, Snö var gammal.', ['Ja, det var hennes fel.', 'Ja, för hon var arg.']), q('Vad gjorde de i trädgården?', 'De begravde Snö och sjöng.', ['De letade efter Snö.', 'De byggde en bur.'])] },
    ],
    ord: ['ledsen', 'arg', 'tom', 'orolig', 'lugn', 'glad'],
    minnas: [{ l: { f: O('ljusgrav'), key: 'gravljuset' }, r: 'tända ljus vid graven' }, { l: { f: O('album'), key: 'albumet' }, r: 'titta på bilder' }, { l: { f: C('berattar'), key: 'de som pratar' }, r: 'berätta om den som dog' }, { l: { f: P('music/note'), key: 'noten' }, r: 'sjunga en sång' }, { l: { f: P('toys/crayons'), key: 'kritorna' }, r: 'rita ett minne' }, { l: { f: S('lagarmat'), key: 'maten' }, r: 'laga favoritmaten' }],
    ja: ['Det är okej att gråta.', 'Det är okej att skratta ibland också.', 'Den som är död kan inte vakna igen.', 'Ingen dör för att du har varit arg.', 'Man kan sakna någon länge.', 'Man får prata om den som har dött.'],
    nej: ['Den som är död sover bara.', 'Man måste vara ledsen hela tiden.', 'Alla sörjer på samma sätt.', 'Man får inte prata om den som har dött.', 'Det är barnets fel när någon dör.'],
  },
  /* ---- kartan */
  NORDEN: {
    land: [{ w: 'Sverige', f: O('flSverige'), s: 'Stockholm', tack: 'tack' }, { w: 'Norge', f: O('flNorge'), s: 'Oslo', tack: 'takk' }, { w: 'Danmark', f: O('flDanmark'), s: 'Köpenhamn', tack: 'tak' }, { w: 'Finland', f: O('flFinland'), s: 'Helsingfors', tack: 'kiitos' }, { w: 'Island', f: O('flIsland'), s: 'Reykjavik', tack: 'takk' }],
    fraga: [q('Vad heter Norges huvudstad?', 'Oslo', ['Bergen', 'Helsingfors']), q('Vad heter Finlands huvudstad?', 'Helsingfors', ['Oslo', 'Åbo']), q('Vad heter Danmarks huvudstad?', 'Köpenhamn', ['Reykjavik', 'Malmö']), q('Vad heter Islands huvudstad?', 'Reykjavik', ['Köpenhamn', 'Oslo']), q('Vad heter Sveriges huvudstad?', 'Stockholm', ['Göteborg', 'Uppsala'])],
    sprak: [q('”Kiitos” betyder tack. Vilket språk är det?', 'finska', ['danska', 'norska']), q('Vilket språk är inte släkt med svenskan?', 'finska', ['norska', 'danska']), q('Vilka språk liknar varandra mest?', 'norska och danska', ['finska och danska', 'finska och norska'])],
    ja: ['Norge och Sverige har en lång gräns mot varandra.', 'Island är en ö.', 'En bro går mellan Sverige och Danmark.', 'Finska är ett av Sveriges nationella minoritetsspråk.', 'Danmark ligger söder om Norge.', 'Finland ligger öster om Sverige.'],
    nej: ['Danmark ligger norr om Sverige.', 'Island har en gräns mot Sverige.', 'Finska är nästan samma språk som svenska.', 'Oslo ligger i Danmark.', 'Finland ligger väster om Norge.'],
  },
  LAND: {
    djur: [{ f: P('animals/moose'), d: 'älg', k: 'Jämtland' }, { f: P('animals/wolf'), d: 'varg', k: 'Värmland' }, { f: O('brunbjorn'), d: 'brunbjörn', k: 'Härjedalen' }, { f: A('kranich'), d: 'trana', k: 'Västergötland' }, { f: A('gaupe'), d: 'lodjur', k: 'Hälsingland' }, { f: A('havsorn'), d: 'havsörn', k: 'Uppland' }, { f: P('animals/swan'), d: 'knölsvan', k: 'Östergötland' }, { f: P('forest creatures/hedgehog'), d: 'igelkott', k: 'Gotland' }, { f: P('forest creatures/beaver'), d: 'bäver', k: 'Ångermanland' }, { f: P('zoo animals/otter'), d: 'utter', k: 'Småland' }, { f: P('zoo animals/seal'), d: 'knubbsäl', k: 'Bohuslän' }, { f: A('radjur'), d: 'rådjur', k: 'Västmanland' }],
    sok: ['Skåne', 'Gotland', 'Öland', 'Lappland', 'Dalarna', 'Småland', 'Halland', 'Jämtland', 'Uppland', 'Värmland', 'Blekinge', 'Norrbotten', 'Bohuslän', 'Västerbotten', 'Dalsland', 'Hälsingland'],
    ja: ['Sverige har 25 landskap.', 'Landskapen är mycket gamla.', 'Vi använder landskapens namn när vi berättar var vi bor.', 'Varje landskap har ett eget djur.', 'Regionerna sköter sjukhus och bussar i länen.', 'Gränserna för län och landskap är inte alltid desamma.'],
    nej: ['Landskapen bestämmer över sjukhusen.', 'Sverige har 100 landskap.', 'Landskap är bara ett annat ord för stad.', 'Alla landskap har samma djur.', 'Landskapen blev till i fjol.'],
    alla: 'Skåne kronhjort, Blekinge ekoxe, Halland lax, Småland utter, Öland näktergal, Gotland igelkott, Västergötland trana, Östergötland knölsvan, Bohuslän knubbsäl, Dalsland korp, Värmland varg, Närke hasselmus, Södermanland fiskgjuse, Västmanland rådjur, Uppland havsörn, Dalarna berguv, Gästrikland tjäder, Hälsingland lodjur, Härjedalen brunbjörn, Medelpad skogshare, Jämtland älg, Ångermanland bäver, Västerbotten storspov, Norrbotten lavskrika, Lappland fjällräv.',
  },
  /* ---- religioner */
  ABRAHAM: {
    text: ['Berättelsen om Abraham finns i både Toran och Bibeln.', 'I berättelsen säger Gud till Abraham att flytta till ett nytt land.', 'På natten ser Abraham stjärnorna. Gud lovar att det ska bli lika många i hans släkt som det finns stjärnor.', 'Abraham och Sara är gamla. Då får de en son, Isak.', 'Också Koranen berättar om honom: Ibrahim. Judar säger ofta Avraham.'],
    steg: [it(S('abvandring'), 'De flyttar till ett nytt land.'), it(S('abstjarnor'), 'Gud visar stjärnorna.'), it(S('abvagga'), 'Isak föds.')],
    namn: [{ l: { text: 'judendomen' }, r: 'Avraham' }, { l: { text: 'kristendomen' }, r: 'Abraham' }, { l: { text: 'islam' }, r: 'Ibrahim' }],
    bok: [{ l: { f: A('torarulle'), text: 'Toran' }, r: 'judendomen' }, { l: { f: O('bibeln'), text: 'Bibeln' }, r: 'kristendomen' }, { l: { f: A('koranen'), text: 'Koranen' }, r: 'islam' }],
    fraga: [q('Vad lovar Gud när Abraham ser stjärnorna?', 'en stor släkt', ['ett stort hus', 'en lång natt']), q('Vad heter sonen som Sara får?', 'Isak', ['Ibrahim', 'Noa']), q('Vad heter Abraham i Koranen?', 'Ibrahim', ['Isak', 'Mose']), q('Vart ska Abraham flytta?', 'till ett nytt land', ['till en ö i norr', 'till ett slott'])],
    ja: ['Judar, kristna och muslimer berättar om Abraham.', 'De tre religionerna tror på en enda gud.', 'I Koranen heter Abraham Ibrahim.', 'Berättelsen om Abraham är mycket gammal.', 'Abraham finns i både Toran och Bibeln.'],
    nej: ['Bara en religion berättar om Abraham.', 'De tre religionerna har samma heliga bok.', 'Ibrahim och Abraham är två olika personer.', 'Toran är muslimernas heliga bok.', 'Koranen är judarnas heliga bok.'],
  },
  MUHAMMAD: {
    text: ['Muhammad växte upp i staden Mecka för ungefär 1 400 år sedan. Muslimer kallar honom profet.', 'Muslimer berättar att han var ensam i en grotta. Då kom ängeln Gabriel till honom med Guds ord.', 'Muhammad berättade för andra, och orden skrevs ner.', 'De blev Koranen, muslimernas heliga bok.'],
    mer: 'Koranen berättar också om Noa, Abraham, Mose, Maria och Jesus.',
    steg: [it(S('mecka'), 'Muhammad bor i Mecka.'), it(S('grottan'), 'I grottan får han höra Guds ord.'), it(S('skrivs'), 'Orden skrivs ner.'), it(A('koranen'), 'Orden blir en bok, Koranen.')],
    fraga: [q('Vad heter muslimernas heliga bok?', 'Koranen', ['Toran', 'Bibeln']), q('I vilken stad växte Muhammad upp?', 'Mecka', ['Jerusalem', 'Betlehem']), q('Vem kom till Muhammad i grottan, enligt muslimer?', 'ängeln Gabriel', ['Mose', 'en kung']), q('Vad blev orden till?', 'en bok', ['en stad', 'en grotta'])],
    ja: ['Muhammad växte upp i Mecka.', 'Muslimer kallar Muhammad för profet.', 'Koranen är muslimernas heliga bok.', 'Många muslimer vill inte att man ritar Muhammad.', 'Muslimer berättar om ängeln Gabriel.'],
    nej: ['Koranen är en ny bok.', 'Muhammad växte upp i Jerusalem.', 'Muslimer tror att Muhammad är Gud.', 'Koranen skrevs först på svenska.', 'Toran är muslimernas heliga bok.'],
    bada: ['Noa', 'Mose', 'Abraham', 'Maria', 'Jesus'], bara: ['Lucia', 'Buddha', 'Luther'],
  },
  GYLLENE: {
    ord: [{ k: 'kristendomen', t: 'Allt vad ni vill att människorna skall göra för er, det skall ni också göra för dem.' }, { k: 'judendomen', t: 'Det som är dig själv förhatligt, skall du inte göra mot din nästa.', enkelt: 'Med enkla ord: Gör inte det mot andra som du själv inte tycker om.' }, { k: 'islam', egna: true, t: 'Muslimer berättar att Muhammad lärde ut regeln så här: Önska andra samma goda saker som du önskar dig själv.' }, { k: 'många människor, med eller utan religion', t: 'Behandla andra så som du själv vill bli behandlad.' }],
    fraga: [q('Lo står ensam på rasten. Vad gör du om du följer regeln?', 'Jag frågar om Lo vill vara med.', ['Jag låtsas att jag inte ser.', 'Jag säger att alla platser är upptagna.'], C('ensam')), q('En kompis tappar sina böcker. Vad gör du?', 'Jag hjälper till att plocka upp.', ['Jag går förbi.', 'Jag säger: skyll dig själv.']), q('Du och Omar vill ha samma boll. Vad gör du?', 'Jag föreslår att vi turas om.', ['Jag tar den först.', 'Jag gömmer bollen.']), q('En ny elev hittar inte matsalen. Vad gör du?', 'Jag visar vägen.', ['Jag pekar åt fel håll.', 'Jag väntar på att någon annan hjälper.']), q('Du har sagt något som gjorde Tova ledsen. Vad gör du?', 'Jag säger förlåt.', ['Jag säger det igen.', 'Jag säger att det var Tovas fel.']), q('Din bänkkamrat har glömt sin penna. Vad gör du?', 'Jag lånar ut en.', ['Jag säger att det är synd.', 'Jag säger att jag inte har någon.'])],
  },
  /* ---- historia */
  SKOLA: {
    da: [it(O('griffel'), 'skriva på griffeltavla'), it(O('psalmbok'), 'sjunga en psalm varje morgon'), it(O('kamin'), 'elda i klassrummets kamin'), it(O('matlada'), 'ta med lunch hemifrån varje dag'), it(P('vegetables/potato'), 'vara ledig för att plocka potatis')],
    nu: [it(P('kitchen tools/plate'), 'få gratis lunch i skolan'), it(P('classroom/tablet'), 'skriva på surfplatta'), it(O('whiteboard'), 'titta på en whiteboard'), it(P('around the house/computer'), 'söka fakta på en dator')],
    bada: [it(P('activities/knitting'), 'ha slöjd'), it(P('toys/ball'), 'leka på rasten'), it(J('bok'), 'läsa i en bok'), it(O('tavla'), 'räkna matte'), it(P('classroom/pencil'), 'skriva med penna')],
    fraga: [q('Förr fick en lärare slå barn. För ungefär 70 år sedan blev det förbjudet i folkskolan. Vilket år var det?', '1958', ['1858', '2018']), q('Varför skrev många barn på griffeltavla förr?', 'Papper var dyrt.', ['Det fanns inga pennor.', 'Det var lag på det.']), q('Sedan 1979 säger lagen: ingen får slå barn. Var gäller det?', 'överallt', ['bara i skolan', 'bara hemma'])],
  },
  TEKNIK: {
    par: [{ l: { f: O('brevet'), text: 'brev' }, r: { f: O('smsmobil'), text: 'sms' } }, { l: { f: S('angtag'), text: 'ångtåg' }, r: { f: S('eltag'), text: 'eltåg' } }, { l: { f: O('kassett'), text: 'kassettband' }, r: { f: O('strom'), text: 'musik i mobilen' } }, { l: { f: A('telefon-vev'), text: 'telefon med vev' }, r: { f: O('telefon'), text: 'mobil' } }, { l: { f: O('tvfarg'), text: 'tjock tv' }, r: { f: A('platt-tv'), text: 'platt tv' } }],
    prata: [it(O('brevet'), 'brev'), it(O('smsmobil'), 'sms'), it(A('telefon-vev'), 'telefon med vev'), it(O('vykort'), 'vykort')],
    resa: [it(S('angtag'), 'ångtåg'), it(S('eltag'), 'eltåg'), it(P('vehicles/bicycle'), 'cykel'), it(P('farm animals/horse'), 'häst')],
    leka: [it(O('sudd'), 'snurra'), it(P('toys/video_game'), 'tv-spel'), it(P('toys/doll'), 'docka'), it(P('toys/domino'), 'domino')],
    fraga: [q('Vad driver ett ångtåg?', 'ånga från kokande vatten', ['el från en ledning', 'ett stort batteri']), q('Vad är snabbast?', 'ett sms', ['ett brev', 'ett vykort']), q('Vad är likadant med brev och sms?', 'Man skickar ord till någon.', ['Man behöver frimärke.', 'Man behöver ström.']), q('Var får ett eltåg sin kraft?', 'från ledningen ovanför tåget', ['från kol i en ugn', 'från bensin i en tank']), q('När var kassettband vanligast?', 'för ungefär 40 år sedan', ['för 5 år sedan', 'för 200 år sedan'])],
  },
  LINJE: { // namn, född, färg-tv hemma, barn, mobil, barnbarn
    p: [['Mormor Inga', 1956, 1972, 1984, 1998, 2017], ['Farmor Leila', 1958, 1974, 1986, 1999, 2018], ['Morfar Sten', 1955, 1971, 1985, 1997, 2016], ['Farfar Karim', 1957, 1973, 1987, 2000, 2018], ['Mormor Gun', 1959, 1975, 1988, 1998, 2017]],
    tid: { fodd: P('hospital/bracelet') },
  },
  TID: {
    da: ['I går åt vi soppa.', 'I somras badade jag i sjön.', 'Förra veckan var jag sjuk.', 'När mormor var liten hade hon inte mobil.', 'I morse regnade det.', 'Jag gick på förskolan när jag var fyra.'],
    nu: ['Just nu läser jag en mening.', 'Jag är åtta år nu.', 'Vi har lektion just nu.', 'Nu sitter jag på en stol.', 'Jag går i tvåan nu.'],
    fram: ['I morgon ska vi baka.', 'Nästa år ska jag börja trean.', 'På lördag ska jag träffa farfar.', 'När jag blir vuxen ska jag resa.', 'I kväll ska jag titta på film.'],
    verb: [['I går åt jag.', 'Nu äter jag.', 'I morgon ska jag äta.'], ['I går lekte jag.', 'Nu leker jag.', 'I morgon ska jag leka.'], ['I går sprang jag.', 'Nu springer jag.', 'I morgon ska jag springa.'], ['I går ritade jag.', 'Nu ritar jag.', 'I morgon ska jag rita.'], ['I går läste jag.', 'Nu läser jag.', 'I morgon ska jag läsa.'], ['I går sjöng jag.', 'Nu sjunger jag.', 'I morgon ska jag sjunga.'], ['I går simmade jag.', 'Nu simmar jag.', 'I morgon ska jag simma.'], ['I går skrev jag.', 'Nu skriver jag.', 'I morgon ska jag skriva.']],
  },
  /* ---- landskapet */
  KARTA: { min: [it(P('around the house/door'), 'ditt hem'), it(O('bibliotek'), 'biblioteket'), it(P('camping/pine_tree'), 'en skog eller park'), it(P('toys/swing'), 'en lekplats'), it(O('affar'), 'en affär'), it(P('camping/lake'), 'vatten'), it(P('vehicles/bus'), 'en busshållplats'), it(P('toys/ball'), 'platsen där du leker')] },
  HOJD: {
    steg: [it(S('land1'), 'Tjock is trycker ner landet.'), it(S('land2'), 'Isen har smält. Vattnet står högt.'), it(S('land3'), 'Landet har stigit. Båten ligger vid ringen.'), it(S('land4'), 'Viken är en äng. Ringen sitter kvar.')],
    ja: ['Isen var tung och tryckte ner landet.', 'Landet stiger fortfarande på många platser.', 'Vid Höga kusten har landet stigit nästan 300 meter sedan isen smälte.', 'Ringen i berget var till för båtar.', 'Där det är äng nu kan det ha varit vatten förr.'],
    nej: ['Någon har burit upp ringen till ängen.', 'Landet stiger en meter varje dag.', 'Isen gjorde landet lättare.', 'Landet slutade stiga när isen smälte.', 'Ängen var alltid en äng.'],
  },
  /* ---- tillsammans */
  OVERENS: {
    bra: ['Vi lyssnar på varandra.', 'Alla får vara med i leken.', 'Vi hjälper den som ber om hjälp.', 'Vi säger förlåt när vi har gjort fel.', 'Vi väntar på vår tur.', 'Vi får tycka olika.'],
    inte: ['Den som pratar högst bestämmer.', 'Bara de snabba får vara med.', 'Vi skrattar åt den som säger fel.', 'Den som tycker annorlunda får gå.', 'Pojkarna bestämmer på rasten.'],
    fraga: [q('Du och Tova tycker olika. Vad säger du?', 'Jag tycker inte som du, men berätta.', ['Du har alltid fel.', 'Tyst, nu bestämmer jag.']), q('Klassen ska välja en lek. Vad är rättvist?', 'Alla får säga vad de tycker.', ['Den längsta bestämmer.', 'De två första i kön bestämmer.']), q('Någon har en annan åsikt än du. Vad gör du?', 'Jag lyssnar till slut.', ['Jag går därifrån.', 'Jag pratar högre.']), q('Vad är en åsikt?', 'det som jag tycker', ['det som alla måste tycka', 'det som är förbjudet'])],
  },
  LAGAR: {
    lag: [it(S('balte'), 'Alla i bilen ska ha bälte.'), it(A('casque-velo'), 'Barn under 15 år ska ha hjälm när de cyklar.'), it(P('classroom/backpack'), 'Barn i Sverige ska gå i skolan.'), it(C('kram'), 'Ingen får slå ett barn.'), it(O('tomburk'), 'Man får inte slänga skräp i naturen.')],
    regel: [it(S('handupp'), 'Vi räcker upp handen.'), it(O('gympaskor'), 'Skorna ska stå i hallen.'), it(P('kitchen tools/plate'), 'Vi ställer undan tallriken efter maten.'), it(P('toys/ball'), 'Bollen ska tillbaka i lådan efter rasten.'), it(J('bok'), 'Vi läser tyst efter lunchen.')],
    varfor: [{ l: { f: S('balte'), text: 'bilbälte' }, r: 'Du sitter kvar om bilen krockar.' }, { l: { f: A('casque-velo'), text: 'cykelhjälm' }, r: 'Huvudet skyddas om du ramlar.' }, { l: { f: P('classroom/backpack'), text: 'gå i skolan' }, r: 'Alla barn får lära sig saker.' }, { l: { f: O('tomburk'), text: 'inget skräp i naturen' }, r: 'Djur och människor skadar sig inte.' }],
    fraga: [q('Vem gäller en lag för?', 'alla i landet', ['bara barn', 'bara klassen']), q('Vem bestämmer Sveriges lagar?', 'riksdagen', ['skolans rektor', 'kungen']), q('Vem bestämmer reglerna i ett klassrum?', 'läraren och klassen', ['riksdagen', 'polisen'])],
  },
  VAN: {
    god: ['lyssnar när du berättar', 'säger förlåt', 'låter dig vara med', 'tröstar när du är ledsen', 'håller sina löften', 'blir glad när det går bra för dig'],
    inte: ['viskar om dig', 'säger att du måste välja bort andra', 'skrattar när du ramlar', 'lånar saker utan att fråga', 'knuffas för att få komma först'],
    steg: [it(null, 'Börja: säg vad som hände.'), it(null, 'Lyssna på din kompis innan du säger förlåt.'), it(null, 'Säg förlåt och mena det.'), it(null, 'Fråga till sist: Vad kan jag göra nu?')],
    fraga: [q('Du råkade säga ett elakt ord till Omar. Vad lagar vänskapen?', 'Jag säger förlåt och frågar hur han mår.', ['Jag väntar tills han glömmer.', 'Jag säger att det var ett skämt.']), q('Nova sa förlåt, men du är fortfarande ledsen. Vad säger du?', 'Tack. Jag behöver en liten stund.', ['Du får aldrig leka med mig.', 'Det gör inget, fast det gör ont.']), q('Två kompisar vill leka var sin lek. Vad kan de göra?', 'leka båda lekarna, först den ena och sedan den andra', ['bråka tills en ger sig', 'sluta vara vänner']), q('Du och Lova vill inte alltid leka samma sak. Är ni vänner ändå?', 'Ja, vänner får vilja olika.', ['Nej, vänner tycker alltid lika.', 'Nej, då måste ni byta vänner.'])],
  },
  JAG: {
    ja: ['Jag blir ledsen när jag inte får vara med.', 'Jag blir arg när någon tar min penna.', 'Jag behöver lite lugn och ro.', 'Jag blir rädd när du skriker.', 'Jag vill att vi turas om.', 'Jag blir trött när det är högt ljud.'],
    nej: ['Du är så dum.', 'Du förstör alltid allt.', 'Du får aldrig vara med mer.', 'Allt är ditt fel.', 'Du lyssnar aldrig.'],
    fraga: [q('Lo tar din boll. Vad är ett jag-budskap?', 'Jag blir arg när du tar bollen.', ['Du är en tjuv.', 'Du tar alltid allt.'], S('tarboll')), q('Det är för högt ljud i klassrummet. Vad är ett jag-budskap?', 'Jag behöver mer lugn.', ['Ni är hemska.', 'Du låter värst.']), q('Tova viskar om dig. Vad är ett jag-budskap?', 'Jag blir ledsen när du viskar.', ['Du är falsk.', 'Du är ingen att lita på.']), q('Din kompis kommer för sent. Vad är ett jag-budskap?', 'Jag blir orolig när du inte kommer.', ['Du kan inte klockan.', 'Du kommer alltid för sent.'])],
    lage: ['Någon tränger sig före i kön.', 'En kompis avbryter dig när du berättar.', 'Du får inte vara med i leken.', 'Någon ritar på ditt papper.', 'Din kompis glömmer att lämna tillbaka din bok.'],
    ex: { 'Någon tränger sig före i kön.': '”Jag blir arg när du tränger dig före. Jag vill att du ställer dig sist”', 'En kompis avbryter dig när du berättar.': '”Jag blir ledsen när du avbryter mig. Jag vill berätta klart”', 'Du får inte vara med i leken.': '”Jag blir ledsen när jag inte får vara med. Jag vill leka med er”', 'Någon ritar på ditt papper.': '”Jag blir arg när du ritar på mitt papper. Jag vill att du frågar först”', 'Din kompis glömmer att lämna tillbaka din bok.': '”Jag blir orolig när du glömmer min bok. Jag vill ha den i morgon”' },
    regel: 'Jag känner … när … Jag vill …',
  },
  SKVALLRA: {
    vuxen: ['Ett barn blir knuffat varje rast.', 'Någon klättrar på skolans tak.', 'Någon säger: ”Du får inte berätta det här för någon.” Det känns fel.', 'En liten pojke gråter och har slagit huvudet.', 'Någon hittar en burk med tabletter på gården.', 'Någon hotar en kompis på nätet.'],
    sjalv: ['Vera har två olika strumpor.', 'Omar har målat en blå sol.', 'Sixten hoppade över en rad i boken.', 'Lova tog två knäckebröd.', 'Elis sitter på en annan stol än i går.'],
    fraga: [q('Vad betyder det att skvallra?', 'att säga något bara för att någon ska få skäll', ['att be om hjälp', 'att prata med en vuxen']), q('Vad ska du göra om en vuxen inte lyssnar?', 'berätta för en annan vuxen', ['hålla tyst', 'vänta till nästa vecka']), q('En kompis har ont och ber dig hålla tyst. Vad gör du?', 'Jag berättar för en vuxen.', ['Jag håller tyst.', 'Jag berättar för alla i klassen.']), q('Någon har fel färg på sin sol. Vad gör du?', 'Jag låter det vara.', ['Jag säger det till läraren.', 'Jag säger det till hela klassen.'])],
    regel: 'Är någon ledsen, rädd eller i fara? Berätta alltid för en vuxen.',
  },
  NATVETT: {
    fraga: [q('”Vad heter du och var bor du?”', 'Jag svarar inte. Jag visar en vuxen.', ['Jag skriver min adress.', 'Jag skriver bara gatan.'], O('adress')), q('”Skicka en bild på dig!”', 'Nej. Jag visar en vuxen.', ['Jag skickar en gammal bild.', 'Jag skickar en bild på min kompis.'], O('smsmobil')), q('”Ge mig ditt lösenord, så får du guld i spelet.”', 'Nej. Lösenordet är hemligt.', ['Jag ger halva lösenordet.', 'Jag byter mot ett annat lösenord.'], O('losenord')), q('”Berätta inte för någon att vi skriver.”', 'Jag berättar för en vuxen direkt.', ['Jag lovar att vara tyst.', 'Jag tar bort allt och säger inget.'], O('blockera')), q('”Du är sämst! Ingen gillar dig.”', 'Jag sparar det och visar en vuxen.', ['Jag skriver något ännu värre.', 'Jag tänker att det är sant.'], O('smsmobil')), q('”Jag är också åtta. Ska vi ses i parken?”', 'Nej. Jag berättar för en vuxen.', ['Ja, om det är nära.', 'Ja, om jag tar med en kompis.'], O('smsmobil'))],
    ja: ['Man kan blockera någon som är elak.', 'En vuxen på nätet kan låtsas vara ett barn.', 'Det är aldrig ditt fel om någon är elak på nätet.', 'Man frågar innan man lägger ut en bild på en kompis.', 'Ett lösenord är hemligt för kompisar också.'],
    nej: ['Alla på nätet säger sin riktiga ålder.', 'Man måste svara på alla meddelanden.', 'Man får lägga ut vilka bilder man vill på andra.', 'En bästa kompis ska få ditt lösenord.', 'Man får skäll om man visar en vuxen.'],
    regel: 'Känns något fel? Visa en vuxen du litar på. Du kan också ringa Bris:\u00A0116\u00A0111.',
  },
  MODELL: {
    form: [{ f: S('fjall'), w: 'fjäll', d: 'Högt berg. Högst upp växer inga träd.' }, { f: S('dal'), w: 'dal', d: 'Låg mark mellan två höjder.' }, { f: S('sjo'), w: 'sjö', d: 'Vatten med land runt om.' }, { f: S('oo'), w: 'ö', d: 'Land med vatten runt om.' }, { f: S('asen'), w: 'ås', d: 'Lång och smal höjd av grus och sand.' }, { f: S('slatt'), w: 'slätt', d: 'Platt och öppen mark.' }],
    steg: [it(null, 'Titta först på en bild av ett landskap.'), it(null, 'Bygg berg, dal och ås av fuktig sand.'), it(null, 'Häll vatten i sjön när sanden är klar.'), it(null, 'Sätt till sist ut skyltar med namnen.')],
    fraga: [q('Du öser upp sand till en lång och smal höjd. Vad bygger du?', 'en ås', ['en sjö', 'en dal']), q('Du gör en grop och häller i vatten. Vad bygger du?', 'en sjö', ['ett fjäll', 'en slätt']), q('Det är land i mitten och vatten runt om. Vad är det?', 'en ö', ['en sjö', 'en ås']), q('Var rinner en bäck i din modell?', 'från fjället ner i dalen', ['från dalen upp på fjället', 'uppe på åsen']), q('Vad är en modell av ett landskap?', 'något stort som man bygger i liten storlek', ['något litet som man bygger i stor storlek', 'en platt teckning på ett papper'])],
  },
  /* ---- pengar */
  PENG: { sak: [['en boll', 30, P('toys/ball')], ['en bok', 40, J('bok')], ['ett äpple', 5, P('fruits/apple')], ['en kortlek', 20, P('toys/cards')], ['en reflexväst', 45, J('reflexvast')], ['en ballong', 10, P('toys/balloon')], ['kritor', 25, P('toys/crayons')], ['en drake', 35, P('toys/kite')], ['en glass', 20, P('At the Supermarket/ice_cream')], ['en kaka', 15, P('At the Supermarket/cookie')]], spara: [['en cykellampa', 80, 20], ['ett spel', 100, 25], ['en fotboll', 90, 30], ['en ryggsäck', 150, 50], ['en ficklampa', 80, 20], ['en bok om hajar', 120, 60]] },
  GORA: {
    kedja: [{ v: 'bröd', s: [it(P('occupations/baker'), 'Bagaren bakar brödet.'), it(P('occupations/cashier'), 'Affären säljer brödet.'), it(P('At the Supermarket/basket'), 'Lo har köpt brödet och bär hem det.')] }, { v: 'möss', s: [it(P('activities/knitting'), 'Stina stickar mössan.'), it(P('occupations/cashier'), 'Butiken säljer mössan.'), it(P('clothing/beanie'), 'Omar har köpt mössan. Nu tar han på sig den.')] }, { v: 'morot', s: [it(P('occupations/farmer'), 'Bonden odlar morötterna.'), it(P('occupations/cashier'), 'Affären säljer morötterna.'), it(P('At the Supermarket/carrot'), 'Vera har köpt morötterna. Nu äter hon en.')] }, { v: 'bord', s: [it(P('occupations/carpenter'), 'Snickaren bygger bordet.'), it(P('occupations/cashier'), 'Butiken säljer bordet.'), it(P('around the house/table'), 'Familjen har köpt bordet. Nu äter de vid det.')] }, { v: 'tröja', s: [it(P('occupations/tailor'), 'Skräddaren syr tröjan.'), it(P('occupations/cashier'), 'Butiken säljer tröjan.'), it(P('clothing/sweater'), 'Elis har köpt tröjan. Nu tar han på sig den.')] }],
    gor: ['Bonden odlar potatis.', 'Bagaren bakar bullar.', 'Skräddaren syr en jacka.', 'Snickaren bygger en stol.', 'Fabriken tillverkar pennor.'],
    saljer: ['Någon står i kassan i affären.', 'Någon tar betalt för blommor på torget.', 'Någon sätter prislappar i butiken.', 'Någon tar betalt för korv i kiosken.'],
    koper: ['Pappa betalar för mjölk.', 'Skolan betalar för nya böcker.', 'Nova lägger ett äpple i korgen och betalar.', 'Farmor betalar för en ny lampa.'],
    fraga: [q('Vad gör en producent?', 'gör en vara', ['köper en vara', 'slänger en vara']), q('Vad gör en konsument?', 'köper och använder en vara', ['odlar en vara', 'bygger en affär']), q('Bonden köper en ny mössa. Vad är bonden då?', 'konsument', ['producent', 'säljare']), q('Mjöl blir bröd. Vem är producent av brödet?', 'bagaren', ['den som äter brödet', 'den som säljer brödet i affären'])],
  },
  REKLAM: {
    rek: [it(A('werbung-riegel'), '”Köp Kraftkakan! Då blir du starkast!”'), it(A('werbung-saft'), '”Solsaft: köp två, betala för en!”'), it(A('werbung-schuhe'), '”Skorna som alla vill ha!”'), it(A('werbung-spielzeug'), '”Köp Blixtbilen innan den tar slut!”'), it(P('toys/video_game'), '”Kalles favoritspel. Han får pengar för att visa det.”')],
    ej: [it(P('weather/rainy'), '”I morgon blir det regn.”'), it(O('utgang'), 'Skylten visar nödutgången.'), it(P('camping/map'), 'Kartan visar vägen till badet.'), it(O('bibliotek'), 'Biblioteket har öppet till klockan 18.'), it(J('bok'), 'Sagan handlar om ett troll.')],
    trick: [{ l: { f: A('werbung-riegel'), text: '”Då blir du starkast!”' }, r: 'lovar för mycket' }, { l: { f: A('werbung-schuhe'), text: '”Alla vill ha dem!”' }, r: 'säger att alla andra har' }, { l: { f: A('werbung-spielzeug'), text: '”Snart är den slut!”' }, r: 'vill att du ska ha bråttom' }, { l: { f: A('werbung-saft'), text: '”Köp två, betala för en!”' }, r: 'lockar med lågt pris' }],
    fraga: [q('Vad vill reklamen?', 'att du ska köpa något', ['att du ska sova gott', 'att du ska lära dig läsa']), q('En reklam säger: ”Du blir starkast av kakan.” Vad tänker du?', 'Det stämmer nog inte.', ['Då måste jag köpa den.', 'Alla starka äter kakan.']), q('Någon får pengar för att visa ett spel i en film. Vad är det?', 'reklam', ['en nyhet', 'en saga']), q('Vad ska man kunna se på reklam?', 'att det är reklam', ['att den är sann', 'att den är för barn'])],
    regel: 'Fråga dig själv: Vem har gjort det här? Vad vill de att jag ska göra?',
  },
  LOPPIS: {
    steg: [it(null, 'Bestäm först var och när loppisen ska vara.'), it(null, 'Samla in saker som ni får sälja.'), it(null, 'Skriv prislappar till sakerna ni har samlat in.'), it(null, 'Sälj och räkna pengarna.'), it(null, 'Rösta till sist om vad pengarna ska användas till.')],
    sak: [['en bok', 5], ['en boll', 10], ['ett pussel', 8], ['en bil', 4], ['en mugg', 3], ['ett spel', 12], ['ett gosedjur', 6], ['en burk pärlor', 7]],
    fler: { 'en bok': '# böcker', 'en boll': '# bollar', 'ett pussel': '# pussel', 'en bil': '# bilar', 'en mugg': '# muggar', 'ett spel': '# spel', 'ett gosedjur': '# gosedjur', 'en burk pärlor': '# burkar pärlor' },
    pic: { 'en bok': J('bok'), 'en boll': P('toys/ball'), 'ett pussel': P('activities/puzzle'), 'en bil': P('toys/car'), 'en mugg': P('kitchen tools/mug'), 'ett spel': P('toys/cards'), 'ett gosedjur': P('toys/teddy_bear'), 'en burk pärlor': O('parlburk') },
    fraga: [q('Vad gör ni innan ni säljer en sak hemifrån?', 'frågar hemma', ['gömmer den', 'lovar bort den']), q('Hur bestämmer klassen vad pengarna går till?', 'Vi röstar.', ['Den som sålde mest bestämmer.', 'Den som är äldst bestämmer.']), q('Ingen köper muggen för 10 kronor. Vad kan ni göra?', 'sänka priset', ['höja priset', 'ta bort skylten'])],
  },
  /* ---- trafik, eld, vård */
  BUSS: {
    pic: { bra: [it(A('haltestelle-richtig'), 'stå stilla en bit från vägen'), it(A('im-bus-festhalten'), 'hålla i sig')], fel: [it(A('haltestelle-draengeln'), 'knuffas vid bussen')] },
    steg: [it(null, 'Gå till hållplatsen i god tid.'), it(null, 'Stå stilla vid hållplatsen tills bussen har stannat.'), it(null, 'Gå på en i taget.'), it(null, 'Sätt dig och ta på bältet.'), it(null, 'Sitt kvar tills bussen har stannat vid skolan.')],
    ja: ['Jag väntar tills bussen har stannat.', 'Jag tar på bältet om det finns.', 'Jag väntar tills bussen har åkt innan jag går över vägen.', 'Jag har reflex på jackan när det är mörkt.', 'Ryggsäcken står på golvet framför mig.'],
    nej: ['Jag springer över vägen framför bussen.', 'Jag leker kull vid hållplatsen.', 'Jag står upp fast det finns en ledig plats.', 'Jag går ut på vägen för att se om bussen kommer.', 'Jag pratar med föraren medan bussen kör.'],
    fraga: [q('Du går av bussen och ska över vägen. Vad gör du?', 'Jag väntar tills bussen har åkt.', ['Jag går framför bussen.', 'Jag går tätt bakom bussen.']), q('Din mössa blåser ut på vägen. Vad gör du?', 'Jag ber en vuxen om hjälp.', ['Jag springer efter den.', 'Jag kryper fram till den.']), q('Varför är det farligt att gå framför bussen?', 'Bilförarna ser mig inte.', ['Då blir bussen försenad.', 'Då kommer jag för sent.']), q('Bussen är sen. Vad gör du?', 'Jag väntar på hållplatsen.', ['Jag går längs vägen.', 'Jag åker med någon jag inte känner.'])],
  },
  ELD: {
    nytta: [it(P('camping/campfire'), 'grilla korv med en vuxen'), it(P('around the house/fireplace'), 'värma huset med en kamin'), it(P('christmas/candle'), 'lysa upp när det är mörkt'), it(P('camping/grill'), 'laga mat på grillen med en vuxen')],
    fara: [it(A('kerze-am-vorhang'), 'ett ljus nära gardinen'), it(A('streichhoelzer'), 'barn som leker med tändstickor'), it(A('feuerzeug'), 'barn som leker med en tändare'), it(P('around the house/stove'), 'en handduk på en varm spis')],
    steg: [it(null, 'Rädda den som är i fara.'), it(null, 'Varna alla andra.'), it(null, 'Larma: ring 112.'), it(null, 'En vuxen släcker, om det går utan fara.')],
    ja: ['En vuxen är med när man tänder ljus.', 'Man släcker alla ljus innan man går ut ur rummet.', 'Ljus ska stå en bit från gardinen.', 'Vid brand ringer man 112.', 'En brandvarnare piper när det blir rök.', 'Hittar jag en tändare ger jag den till en vuxen.'],
    nej: ['Man gömmer sig under sängen när det brinner.', 'Man får elda överallt när det är torrt ute.', 'Man leker med tändstickor om man har vatten bredvid.', 'Man tar batteriet ur brandvarnaren för att få det tyst.', 'Man hämtar sina leksaker först när det brinner.'],
    fraga: [q('Vilket nummer ringer du när det brinner?', '112', ['116 111', '1177']), q('Det brinner i köket. Vad gör du?', 'Jag varnar alla och går ut.', ['Jag hämtar mina leksaker.', 'Jag gömmer mig under sängen.']), q('Vad frågar 112 om?', 'vad som har hänt och var', ['vad du åt till lunch', 'när skolan slutar']), q('Det är torrt i skogen och eldningsförbud. Vad gör ni?', 'äter kall matsäck', ['gör en liten eld', 'eldar vid en stubbe'])],
  },
  UTRYM: {
    steg: [it(S('larmet'), 'Larmet låter. Lyssna på läraren.'), it(S('gangledet'), 'Gå lugnt ut. Lämna sakerna.'), it(S('uppstallda'), 'Ställ er på samlingsplatsen.'), it(S('raknar'), 'Läraren räknar alla.')],
    ja: ['Vi går lugnt i led.', 'Vi lämnar väskor och jackor.', 'Vi stannar på samlingsplatsen.', 'Vi lyssnar på läraren.', 'Vi säger till om någon saknas.'],
    nej: ['Vi springer och knuffas.', 'Vi hämtar jackan i hallen först.', 'Vi går in igen när det blir tyst.', 'Vi gömmer oss i kapprummet.', 'Vi går hem utan att säga till.'],
    fraga: [q('Larmet går när du är på toaletten. Vad gör du?', 'Jag går ut och hittar en vuxen.', ['Jag stannar kvar.', 'Jag går till klassrummet och väntar.']), q('Vad betyder den gröna skylten med en springande gubbe?', 'Här är nödutgången.', ['Här får man springa.', 'Här är gympasalen.']), q('Varför räknar läraren alla ute?', 'för att veta att ingen är kvar inne', ['för att se vem som var först', 'för att dela in lag']), q('Du kommer på att boken ligger kvar inne. Vad gör du?', 'Jag låter den ligga.', ['Jag springer in snabbt.', 'Jag skickar en kompis.'])],
  },
  VARD: {
    cols: ['vårdcentral', 'tandläkare', 'skolsköterska'],
    vc: ['Alma har haft ont i örat i två dagar.', 'Pappa har hostat i tre veckor.', 'Lillebror har fått utslag på hela magen.', 'Farmor vill prata med en läkare om sitt knä.'],
    tand: ['Det gör ont i en tand när Omar tuggar.', 'Tova ska få tänderna undersökta.', 'En bit av Elis framtand har gått av.', 'Nova får veta hur hon ska borsta längst bak.'],
    skol: ['Sixten får ont i magen på lektionen.', 'Alla i klassen ska mäta hur långa de är.', 'Noor skrapar knät på rasten.', 'Tvåan ska testa synen i skolan.'],
    par: [{ l: { f: O('vardcentral'), key: 'huset' }, r: 'vårdcentral' }, { l: { f: P('body parts/tooth'), key: 'tanden' }, r: 'tandläkare' }, { l: { f: A('skolskoterska'), key: 'sköterskan' }, r: 'skolsköterska' }],
    fraga: [q('Vart ringer en vuxen för att fråga om sjukdom?', '1177', ['112', '116 111']), q('Någon har ramlat och vaknar inte. Vart ringer du?', '112', ['1177', 'tandläkaren']), q('Vad kostar det för barn att gå till tandläkaren?', 'ingenting', ['hundra kronor', 'en veckopeng']), q('Vem kan du prata med i skolan om du är orolig?', 'skolsköterskan', ['bussföraren', 'tandläkaren'])],
  },
};
