/**
 * The two moments without a sheet of the Norwegian substitute lessons norsk of 2. trinn (no-units-2, 2026-12-22), as lists/no-rings.js
 * for 1. trinn: 45 minutes hold two sheets, not four. The lesson opens with a language game said aloud or written on the board and
 * ends with a book, a quiet game or a look back; the sheets of these two moments stay in the pack as spare ones (`spare`).
 * [from which week, text]: a game comes when the units of 2. trinn (calendar of no-units-2) have reached what it needs. Nothing
 * here asks for things from home, and no answer is on a sheet of the pack.
 * (grade, subject, week or time of year, key) → the text of `together`, or null.
 */
'use strict';
const morning = [
  [1, 'Hei, jeg heter: Skriv navnet ditt på tavla, og si én ting du liker. Så går runden: Hvert barn sier navnet sitt og én ting det liker. Den som ikke vil si mer enn navnet, vinker til neste. Spør til slutt: «Hvem husker hva Omar liker?» Bruk et navn fra klassen.'],
  [1, 'Hvem er borte? Fem barn stiller seg foran tavla, og klassen ser nøye på dem. Alle lukker øynene, og du gir ett av barna et lite tegn om å sette seg. Hvem mangler? Den som vet det, svarer med en hel setning: «Det er Ida som er borte.»'],
  [1, 'Månedsordet: Skriv måneden vi er i, loddrett på tavla, én bokstav på hver linje, for eksempel NOVEMBER. Finn sammen et ord til hver bokstav: nøtt, ost, vott. Når alle linjene har et ord, leser klassen lista høyt. Neste runde bruker dere navnet på skolen eller på byen.'],
  [2, 'Bokstavstigen: Skriv «sol» på tavla. Klassen bytter én bokstav om gangen og får et nytt ord: sol, sal, sag, dag, lag. Hvor langt kommer dere? Når det stopper, begynner dere på nytt med «bil». Ordet må finnes; en som er usikker, lager en setning med det.'],
  [3, 'Jeg tenker på en ting: Velg en ting i klasserommet, og hold det hemmelig. Klassen stiller spørsmål som du svarer ja eller nei på: «Er den av tre? Kan vi skrive med den?» Etter ti spørsmål må de gjette. Så velger et barn en ny ting.'],
  [4, 'Tre vennlige måter: Du trenger en blyant. Hvordan spør du? La tre barn si det på hver sin måte, også med stemmen og ansiktet. Klassen forteller hvilken måte som gir lyst til å hjelpe. Prøv igjen: Du vil være med i en lek.'],
  [5, 'Strek eller klapp: Si «tak». Er vokalen lang, drar alle hendene fra hverandre. Si «takk». Er den kort, klapper alle én gang. Fortsett med pen, penn, lete, lette, våt, vått. Si ordene slik du pleier. Noen sier dem på en annen måte hjemme, og det er greit.'],
  [7, 'Tavleord: Skriv «ba_e» på tavla. Hva blir det med én k, og hva blir det med to? Bake og bakke. Gjør det samme med «pu_e» og t, og med «vi_e» og n. Et barn lager en setning med hvert ord, så alle hører forskjellen.'],
  [8, 'Tegn i lufta: Les en setning med stemmen din, og la klassen tegne tegnet i lufta: punktum, spørsmålstegn eller utropstegn. «Hvor er skoene mine?» «Det regner.» «Se opp!» Så leser et barn «Du kommer i morgen» på to måter, og klassen hører forskjellen.'],
  [9, 'Spørsmål til svaret: Skriv et svar på tavla: «Klokka åtte.» Hva kan spørsmålet være? «Når begynner skolen?» «Når legger du deg?» Samle fire spørsmål. Nye svar: «En blå drage.» «Fordi det er glatt.» Hvilket spørreord trenger dere til hvert av dem?'],
  [10, 'Setningen vokser: Skriv «Oda løper.» på tavla. Et barn svarer på «Hvor?», et annet på «Når?» og et tredje på «Hvorfor?». Skriv inn svarene, og les setningen sammen hver gang. Hvor lang kan den bli før dere går tom for pust?'],
  [12, 'Hva tror du nå? Fortell en historie i tre biter: «Bamsen lå alene på bussen.» Stopp. Hva skjer nå, og hvorfor tror dere det? Fortell videre: «Sjåføren satte den foran, ved ruta.» Stopp igjen. Klassen finner på slutten.'],
  [13, 'Sj, kj eller k: Skriv de tre i hvert sitt hjørne av tavla. Si et ord: skje, kjole, kake, sjø, katt, kylling, ski, ku. Klassen peker mot hjørnet der lyden hører til. Kylling lurer mange: Vi skriver k, og lyden er som i kjole. Mange sier sj og kj likt; da ser dere på bokstavene i ordet.'],
  [15, 'Fire hint: Beskriv en figur fra et eventyr klassen kjenner, uten navnet: «Han er stor. Han bor under en bru. Han er alltid sulten. Han hater lyden av små føtter.» Barna venter til alle hintene er lest. To og to lager så tre hint om en ny figur, og klassen gjetter.'],
  [18, 'Ord på rekke: Si «En reise til byen: Jeg ser et tog.» Neste barn gjentar toget og legger til én ting: «Jeg ser et tog og ei bru.» Bruk en, ei eller et foran hvert ord. Stopp på åtte. Hvem kan si alle?'],
  [19, 'Sett deg, reis deg: Er ordet et navn på en ting eller et dyr, sitter klassen. Er det noe vi gjør, reiser alle seg. Sier ordet hvordan noe er, strekker de armene ut. Prøv: hest, hoppe, myk, spade, synge, gul. Etterpå finner barna ordene.'],
  [21, 'Fortellingen går rundt: «En dag fant to søsken en nøkkel i snøen.» Hvert barn legger til én setning og begynner med så, etterpå, plutselig eller men. Etter ti setninger sier et barn «til slutt». Velg en tittel sammen.'],
  [23, 'Ordet i sekken: Skriv jul, hjul, gjest og hjelp på tavla. Klassen leser: Hva er likt når vi sier dem, og hva er ulikt når vi skriver dem? Visk ut den første delen av ordene. Hvem husker hvordan de begynte? Sett inn igjen, og les.'],
  [25, 'Blikket som husker: Skriv «hvor» på tavla. Klassen ser på det i fem sekunder, lukker øynene og skriver det på pulten med fingeren. Åpne, og se etter. Gjør det samme med «også», «hvit» og «jeg». Hvilken bokstav var det lett å glemme?'],
  [27, 'I dag og i går: Hopp én gang, og si «Jeg hopper.» Klassen sier hva du gjorde i går: «Du hoppet.» Fortsett med danse, sove, spise og lese. Noen verb gjør som de vil: sove blir sov. La barna finne et verb og vise det.'],
  [29, 'Sant om dyr: Si to setninger om et dyr, én som er sann, og én som er tull: «En sau har ull. En sau legger egg.» Klassen sier hvilken som stemmer. Så lager barna to setninger hver med en læringsvenn. Er dere usikre på om noe er sant, skriver du det på tavla til læreren.'],
  [32, 'Bygg et ord: Skriv «sol» på tavla. Hvilke ord kan vi lage med det? Solbriller, solsikke, solskinn. Skriv dem i ett. Gjør det samme med «snø» og «bok». Finn også på et ord som ikke finnes, og forklar hva det betyr.'],
  [34, 'Andre ord for det samme: Skriv «Det var gøy.» på tavla. Hvilke ord kan stå i stedet for gøy? Morsomt, fint, artig. Les setningen med hvert av dem. Ta så «Hun løp.» og «Han var sint.» Hvilke ord sier mest?'],
  [35, 'Vers på vers: Skriv «Det satt en liten mus» på tavla. Hva kan komme på neste linje når den skal slutte på et ord som rimer på mus? Samle tre forslag, og velg ett. Lag to linjer til, og les verset sammen mens dere tramper takten.'],
  [37, 'Oppskrift på en god dag: Klassen lager en oppskrift sammen. «Du trenger: to venner, en ball og litt sol.» Skriv tingene på tavla, og tre setninger om hva man gjør: først, så og til slutt. Les den som en ekte oppskrift.'],
];
const closing = [
  [1, 'Høytlesing: Velg ei bok fra klasserommet, og les høyt i fem minutter. Barna kan legge hodet på armene. Stopp på et spennende sted, og spør: «Hva tror dere skjer?» Legg et merke i boka, så læreren kan lese videre.'],
  [1, 'Leselyst i ro: Hver elev tar ei bok som ligger framme, og leser alene i fem minutter. Den som er ferdig med boka si, begynner forfra. To elever leser til slutt en setning de likte, og sier hvorfor.'],
  [1, 'Stille hender: Tegn rundt den ene hånda med pekefingeren på den andre: opp når du puster inn, ned når du puster ut. Gjør det to ganger. Hvisk så: «Hva fikk du til i dag?» Tre barn som vil, svarer.'],
  [2, 'Dagens ord: Hvert barn velger et ord fra timen og skriver det på et lite ark eller i boka si, så pent det kan. Fire barn leser ordet sitt. Skriv dem på tavla, og finn det lengste.'],
  [3, 'Lytt ut: Sitt stille i et halvt minutt, og hør etter lyder utenfor klasserommet. Hva hørte dere? Hvert svar er en hel setning: «Jeg hørte noen som lo.» Prøv en gang til. Er det en ny lyd?'],
  [5, 'Tegn det jeg sier: Alle har et blankt ark. Si tre setninger, og vent etter hver: «Midt på arket står et hus. Bak huset er det et tre. På taket sitter en fugl.» Barna viser tegningene for hverandre. Hva ble likt, og hva ble forskjellig?'],
  [7, 'Vent på tur: Still et spørsmål uten riktig svar: «Hvor ville du reist med en båt?» Barna tenker stille og forteller det til en læringsvenn. Den andre gjentar det den hørte. To par forteller for hele klassen hva vennen sa.'],
  [9, 'Setningen om timen: Klassen lager tre setninger om det dere har gjort. Du skriver dem på tavla uten store bokstaver og punktum. Barna retter: Hvor skal de stå? Les den ferdige teksten sammen, og la den stå til læreren.'],
  [11, 'Hva husker vi? Velg teksten fra et av arkene. Et barn sier én ting om den, det neste sier én ting til. Etter fire setninger spør du: «Hva var det viktigste?» Er ikke alle enige, forklarer de hvorfor.'],
  [14, 'Rolig gåte: «Jeg har mange blader, men jeg er ikke et tre. Hva er jeg?» Ei bok. «Jeg går hele dagen, men jeg står på veggen.» Klokka. Barna tenker i ro før de svarer. Den som vil, lager en gåte om en ting i rommet.'],
  [17, 'Et godt ord til en venn: Den som vil, sier noe fint om det en annen gjorde i timen: «Du ventet på meg.» Begynn selv med noe du har sett klassen gjøre. Tre eller fire er nok. Etterpå rydder alle plassen sin.'],
  [20, 'Beskriv og gjett: Et barn beskriver noe i rommet med tre ord: «Rund, hard og hvit.» Klassen gjetter. Den som har rett, velger det neste. Ingen mennesker er med i leken, bare ting. Avslutt etter fem runder.'],
  [23, 'Titler: Tenk på en av tekstene dere har lest i dag. Finn på en ny tittel. Skriv fem forslag på tavla, og les dem med spennende stemme. Hvilken tittel gjør at dere vil lese boka? Klassen klapper for alle.'],
  [26, 'I går og i dag: Hvert barn tenker ut en setning om noe det gjorde på skolen i går, eller noe det gjør i dag. Fire barn sier sin. Klassen peker bakover for i går og ned i gulvet for i dag.'],
  [30, 'Ett nytt faktum: «Visste du at en edderkopp har åtte bein?» Finn sammen ut hva klassen lærte om et dyr eller en ting denne uka. Hvert faktum begynner med «Visste du at». Skriv to av dem på tavla til læreren.'],
  [34, 'Les med to stemmer: Skriv to linjer på tavla: «Hvem banker på?» «Bare vinden i natten.» Halve klassen leser den første, resten den andre. Bytt. Les så stille som mulig, og til slutt som om dere står på hvert sitt fjell.'],
  [36, 'Et brev til læreren: Klassen forteller, og du skriver på tavla eller på et ark: «Kjære …», tre setninger om timen, «Hilsen» og navnet på klassen. Les brevet sammen. Har alle setningene stor bokstav og punktum? Legg det på pulten.'],
];
const BANK = { morning, closing }, AT = { early: 5, middle: 18, late: 34 }, WEEKS = 38;
/** the game of a week: among those the class has reached, the one used least, and of these the newest */
const PLAN = Object.fromEntries(Object.entries(BANK).map(([key, list]) => {
  const uses = list.map(() => 0), at = {};
  const take = (w, not) => { let best = -1; list.forEach(([from], i) => { if (from <= w && i !== not && (best < 0 || uses[i] < uses[best] || (uses[i] === uses[best] && from > list[best][0]))) best = i; }); return best; };
  let last = -1;
  for (let w = 1; w <= WEEKS; w++) { last = take(w, last); uses[last]++; at[w] = list[last][1]; }
  for (const [p, w] of Object.entries(AT)) { const i = take(w, -1); uses[i]++; at[p] = list[i][1]; }
  return [key, at];
}));
module.exports = (grade, subject, at, key) => (grade === '2' && subject === 'literacy' && PLAN[key] ? PLAN[key][at] || null : null);
module.exports.BANK = BANK;
