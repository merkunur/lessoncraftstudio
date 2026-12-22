/**
 * How a förskoleklass vikarielektion begins (2026-12-22, after the native review): ten minutes of play in the ring, never
 * a worksheet; the opening page is an extra one for children who finish early. `rings`: per subject [from week, play],
 * nothing the class has not met by that week; lists/build-sv-weeks.js takes the play that has waited longest. `pauses`: the
 * movement break printed between the two pages. Nobody is out of a game, nobody is measured or weighed against a
 * classmate, nobody has to touch another child, and whoever does not want to take part may watch.
 */
'use strict';
const rings = {
  math: [
    [1, 'Kims lek: lägg fem saker från klassrummet på golvet, till exempel en sax, en bok, en krita, en kloss och ett suddgummi. Säg vad de heter tillsammans. Alla blundar, du tar bort en sak. ”Vad är borta?” Den som vill får gömma nästa sak. Lägg till en sjätte sak när det går lätt.'],
    [1, 'Gör som jag säger: ”Lägg handen på huvudet. Under hakan. Bakom ryggen. Bredvid foten. Mellan knäna.” Börja långsamt och öka takten. Låt sedan två eller tre barn säga var händerna ska vara.'],
    [2, 'Låt fem barn hämta var sin sak som får ligga i handen. Lägg sakerna på en rad i ringen och jämför dem två och två: ”Vilken är längre? Vilken är kortare?” Flytta dem tills de ligger från den kortaste till den längsta. Byt saker och gör om.'],
    [3, 'Stora och små steg: res er och gå runt i ringen med jättesteg, sedan med mussteg. Säg ”stor”, ”liten”, ”hög” och ”låg” i blandad ordning, så gör barnen rörelser som passar. Låt ett barn i taget vara den som säger.'],
    [4, 'Gör ett mönster med kroppen: klapp, knä, klapp, knä. Barnen kommer in när de hör hur det går. Byt till klapp, klapp, stamp. Låt några barn hitta på var sitt mönster som alla gör.'],
    [6, 'Räkna runt i ringen från 1 till 10: varje barn säger nästa tal, och den som säger tio sätter sig på huk. Börja om från 1 med nästa barn, tills alla sitter på huk. Den som är osäker får hjälp av hela ringen.'],
    [7, 'Fingerlek: ”Visa tre fingrar. Visa tre på ett annat sätt. Visa fem med två händer.” Titta på varandras händer: hur många olika sätt finns det? Fortsätt med fyra och sex.'],
    [8, 'Hoppa talet: håll upp så många fingrar du vill, högst tio. Barnen räknar tyst och hoppar sedan lika många gånger på stället. Låt ett barn i taget visa fingrarna.'],
    [10, 'Formjakt med ögonen: ”Jag ser något i rummet som är en cirkel.” Barnen gissar vad det är. Fortsätt med rektangel, kvadrat och triangel. Den som gissar rätt får välja nästa sak.'],
    [14, 'Raketen: sitt på huk och räkna ner från 10 till 1 tillsammans, res er lite för varje tal och hoppa på ”noll”. Gör om viskande. Låt sedan ett barn räkna ner medan de andra är raketer.'],
    [17, 'Kön: låt fem barn ställa sig på rad. ”Vem är första i kön? Vem är tredje? Vem är sist?” Vänd kön åt andra hållet och fråga igen. Byt till fem nya barn. Den som inte vill stå framme får svara.'],
    [18, 'Räkna till 20 med hela kroppen: klappa på varje tal och hoppa på 10 och på 20. Gör om, och låt barnen välja ett annat tal där alla stampar.'],
    [19, 'Göm fingrarna: visa fem fingrar. Göm några bakom ryggen och visa resten. ”Hur många är gömda?” Barnen svarar med sina egna fingrar. Låt dem sedan göra likadant två och två.'],
    [22, 'Lådan: räkna högt när du lägger fyra klossar i en låda eller en påse. Lägg i två till, en i taget: ”fem, sex”. ”Hur många är det nu?” Räkna efter tillsammans. Ta sedan ut en och fråga igen.'],
  ],
  literacy: [
    [1, 'Rulla en boll eller en garnboll till någon i ringen och säg: ”Hej! Jag heter ___.” Den som får bollen säger sitt namn och rullar vidare till någon som inte har haft den. Så lär du dig namnen. Den som inte vill säga något rullar bara vidare.'],
    [1, 'Blunda och lyssna: var alldeles tysta medan du räknar till tjugo för dig själv. ”Vad hörde ni?” Gör sedan tre ljud bakom ryggen, till exempel med nycklar, papper och en knackning. Barnen gissar vad det var. Låt ett barn göra nästa ljud.'],
    [1, 'Viskleken: viska ett ord till barnet bredvid dig. Det viskar vidare, och så går ordet runt i ringen. Vad blev det till slut? Skratta tillsammans om ordet har blivit ett annat, och låt sedan ett barn välja nästa ord.'],
    [2, 'Två saker i ordning: ”Klappa i händerna och ta dig på näsan.” Barnen väntar tills du har sagt allt och gör det sedan i rätt ordning. Fortsätt med nya par av rörelser. Låt ett par barn hitta på var sin uppmaning.'],
    [3, 'Gissa saken: beskriv något i rummet utan att säga vad det är: ”Den är röd, man kan sitta på den.” Den som gissar rätt får beskriva nästa sak, med viskande hjälp av dig om det behövs.'],
    [6, 'Säg ”Ole dole doff” tillsammans och klappa takten på knäna. Säg den starkt, svagt, fort och långsamt. Låt barnen lära dig en ramsa som de kan. (Hela ramsan: Ole dole doff, kinke lane koff, koffe lane, binke bane, ole dole doff.)'],
    [7, 'Rimleken: ”Jag tänker på något som rimmar på hus. Det är litet och piper.” (Mus.) Fortsätt: rimmar på sol och man sitter på den (stol), rimmar på bok och man fiskar med den (krok), rimmar på katt och sitter på huvudet (hatt). Hitta sedan på tokiga rim på ett ord som barnen väljer.'],
    [8, 'Klappa namn: säg ditt förnamn och klappa en gång för varje stavelse. Gå runt ringen och klappa varje barns namn tillsammans. Vilka namn har lika många klappar som ditt?'],
    [9, 'Första ljudet: ”Jag ser något som börjar på sss.” (Till exempel stol, sax eller sko.) Dra ut ljudet, säg inte bokstavens namn. Låt barnen gissa. Fortsätt med mmm och lll.'],
    [10, 'Robotspråket: roboten pratar ett ljud i taget: ”s – o – l”. Barnen säger ordet och pekar uppåt mot solen. Fortsätt med korta ord som man kan peka på eller göra: ”n – ä – s – a”, ”f – o – t”, ”g – å”.'],
    [14, 'Ordpussel: säg två ord och låt barnen lägga ihop dem: ”snö – gubbe”, ”tand – borste”, ”fot – boll”, ”regn – båge”. Rita gärna det nya ordet i luften. Låt sedan två barn säga var sitt ord och hör vad det blir.'],
    [15, 'Långt eller kort ord: säg ett ord. Är det långt sträcker barnen ut armarna, är det kort håller de händerna nära varandra. ”Bi, paraply, ko, krokodil, tåg, tomat.” Klappa för att vara säker. (Kon är stor, men ordet är kort.)'],
    [18, 'Skriv i luften: visa en bokstav som klassen har på väggen. Skriv den stort i luften med hela armen tillsammans och säg ljudet. Låt ett barn peka ut nästa bokstav.'],
    [22, 'Berätta tillsammans: ”Det var en gång en liten räv som hittade en nyckel.” Varje barn som vill lägger till en mening. Hjälp till med ”Och då …?” Du avslutar sagan med ”Snipp, snapp, snut, så var sagan slut.”'],
  ],
  science: [
    [1, 'Gå som djur: res er och gå runt som en björn, hoppa som en groda, smyg som en katt och flaxa som en kråka. Låt barnen föreslå djur och visa hur de rör sig.'],
    [1, 'Titta ut genom fönstret tillsammans. ”Hur är vädret i dag? Rör sig träden?” Gör vädret med händerna: regna med fingrarna mot golvet, blås som vinden och skin som solen. Den som vill får välja nästa väder.'],
    [1, 'Var ett träd: stå på ett ben eller på två, sträck upp grenarna och vaja i vinden. Först blåser det lite, sedan storm, sedan blir det vindstilla. Hur gör man för att inte ramla? Prova tillsammans.'],
    [5, 'Djurgåtor: ”Jag har taggar och rullar ihop mig. Vem är jag?” (Igelkotten.) ”Jag har röd päls och yvig svans och äter kottar.” (Ekorren.) ”Jag har långa öron och hoppar.” (Haren.) Låt barnen göra egna gåtor.'],
    [7, 'Frysleken: alla rör sig fritt på sin plats. När du säger ”hösten” dalar alla ner som löv, när du säger ”vintern” fryser de till is. Säg ”våren”, så tinar ni och sträcker på er. Gör om några gånger.'],
    [9, 'Lever det? Säg en sak i taget: ”en ko, en sten, en blomma, en bil, en myra”. Lever den reser barnen sig, annars sitter de stilla. Prata om det som är knepigt: bilen rör sig, men den äter inte och växer inte.'],
    [12, 'Dag och natt: när du säger ”natt” lägger sig barnen ner och sover, när du säger ”dag” reser de sig, gäspar och sträcker på sig. Lägg till djuren: på natten vaknar ugglan och flyger tyst. Växla några gånger.'],
    [13, 'Sjung ”Huvud, axlar, knä och tå” och peka. Sjung en gång fort och en gång långsamt. Säg sedan en kroppsdel som inte är med i sången, till exempel armbågen eller hakan, och låt alla peka på sin egen.'],
    [17, 'Skicka vinden: knyt en pappersremsa eller en sjal till en liten boll och skicka runt den i ringen. ”Hur känns den? Är den lätt eller tung, mjuk eller hård?” Varje barn säger ett ord om hur den känns eller skickar vidare.'],
    [21, 'Putta och dra i luften: putta en tung låda, dra en pulka i snön, putta igång en gunga, dra i ett rep. Hur ser kroppen ut när det är tungt? Låt barnen hitta på fler saker att putta eller dra.'],
    [28, 'Fröet: alla är små frön på golvet. Du regnar med fingrarna och är solen med armarna. Då växer fröna sakta: först en rot, sedan en stjälk och till sist en blomma som öppnar sig. Gör om, och låt ett barn vara solen.'],
  ],
  social: [
    [1, 'Skicka klappen: titta på barnet bredvid dig och klappa en gång. Det vänder sig till nästa och klappar. Hur fort kan klappen gå runt? Skicka den åt andra hållet. Skicka sedan ett leende på samma sätt.'],
    [1, 'Byt plats: sitt i ring. ”Alla som tycker om att bada byter plats.” Fortsätt med ”som tycker om att rita”, ”som tycker om regn”, ”som har strumpor”. Alla har alltid en plats. Låt barnen säga vad det ska vara.'],
    [1, 'Spegeln: barnen står två och två. Den ena rör sig långsamt, den andra är spegeln och gör likadant. Byt efter en stund. Är ni ojämnt antal är du med.'],
    [3, 'Känslostatyer: säg en känsla: ”glad, arg, rädd, ledsen, förvånad”. Alla blir en staty som visar den. Titta er omkring: ser alla statyer likadana ut? Avsluta med en glad staty.'],
    [5, 'Pratstenen: skicka runt en sten eller en kloss. Bara den som håller i den pratar: ”Jag tycker om att …” Den som inte vill säga något skickar vidare. Alla andra lyssnar.'],
    [7, 'En snäll sak: vänd dig till barnet bredvid dig och säg något vänligt, till exempel ”Vad roligt att du är här.” Barnet säger något vänligt till nästa, hela ringen runt. Hjälp till med förslag om det behövs.'],
    [10, 'Rösta om leken: ”Ska vi hoppa som kängurur eller gå som pingviner?” Räkna händerna högt tillsammans. Gör det som fick flest röster, och sedan det andra också.'],
    [17, 'Trafikljuset: ”Grönt” – gå runt i ringen. ”Gult” – sakta ner. ”Rött” – stå stilla. Byt färg i blandad ordning. Låt ett barn vara trafikljuset.'],
    [18, 'Hjälp varandra: håll i en stor filt eller en jacka tillsammans runt kanten och lägg en mjuk boll eller en ihoprullad vante på den. Kan ni få den att hoppa utan att den ramlar? Finns ingen filt, skickar ni bollen runt ringen med bara armbågarna.'],
    [22, 'Land och hav: alla står på ”stranden”. Säger du ”hav” simmar barnen på stället, säger du ”land” går de på stället. Säg orden i blandad ordning, ibland två gånger i rad.'],
    [25, 'Vad jobbar jag med? Visa utan ord hur en brandman, en bagare och en frisör arbetar. Barnen gissar. Låt sedan de barn som vill visa ett yrke.'],
    [27, 'Åk med: ”Nu åker vi buss.” Alla håller i ratten och svänger tillsammans. Åk tåg, ro en båt, flyg ett flygplan och cykla. Låt barnen välja vad ni åker med härnäst.'],
  ],
};
const pauses = [
  'Res er. Sträck er mot taket, skaka loss händerna och hoppa tio små hopp på stället.',
  'Gå på stället som i djup snö, sedan som på hal is och till sist på tå. Skaka loss benen.',
  'Klappa fem gånger framför er, fem gånger över huvudet och fem gånger bakom ryggen. Gör om lite fortare.',
  'Var en robot som får slut på batteriet: rör er kantigt, långsammare och långsammare, tills ni står alldeles stilla.',
  'Stå på ett ben medan du räknar till tio. Byt ben. Den som vill blundar en liten stund.',
  'Skaka ena handen, den andra handen, ena foten och den andra foten, åtta gånger var. Gör om med fyra och med två.',
  'Var ett popcorn: börja på huk, låt det bli varmare och varmare och poppa upp när du klappar.',
  'Rita en stor sol i luften med ena armen och sedan med den andra. Rita den med näsan också.',
  'Smyg på stället som en katt, stampa som en elefant och hoppa som en hare. Sätt er tyst som en mus.',
  'Lyft axlarna mot öronen, håll kvar och släpp. Gör det tre gånger. Gäspa stort och sträck på hela kroppen.',
];
module.exports = { rings, pauses };
