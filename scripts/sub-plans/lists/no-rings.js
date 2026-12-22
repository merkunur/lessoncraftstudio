/**
 * The two moments without a sheet of the Norwegian substitute lessons norsk of 1. trinn (2026-12-22, batch no-units-1): four sheets
 * in 45 minutes are too many for six-year-olds. The lesson opens in the ring with a language game said aloud and ends with a rhyme,
 * a book or a quiet game; the two moments between have one sheet each. The sheets of these two moments stay in the pack as spare
 * ones (`spare`), for later in the day. [from which week, text]: a game comes when the class has had what it needs. Nothing here
 * asks for things from home or for a word a child of this class may not know from the lessons.
 * oral(grade, subject, week or position, key) → the text of `together`, or null where the lesson keeps its four sheets.
 */
'use strict';
const morning = [
  [1, 'Hvem er her? Si navnet ditt, og klapp det: «Ka-ri», to klapp. Så går turen rundt i ringen: Hvert barn sier navnet sitt, og alle klapper det sammen. Den som heller vil være stille, vinker, og du sier navnet. Hvem har like mange klapp som deg?'],
  [1, 'Kongen befaler: Du er kongen, og klassen gjør bare det som begynner med «Kongen befaler». «Kongen befaler: Ta deg på nesa!» Sier du bare «Hopp!», skal alle stå stille. Ingen går ut av leken. Bytt konge etter seks befalinger.'],
  [2, 'Lytt med lukkede øyne: Alle lukker øynene i et halvt minutt. Etterpå forteller barna hva de hørte: en stol, en bil, noen som hostet. Lag så tre lyder bak ryggen din med nøkler, et ark og en blyant. Hvem kjenner dem igjen?'],
  [2, 'Snakkesteinen: Ta en liten ting i hånda. Bare den som har tingen, snakker, og alle andre lytter. Spør: «Hva liker du å leke ute?» Send tingen rundt. Det er lov å sende den videre uten å si noe. Spør til slutt: «Hva husker du at en annen sa?»'],
  [3, 'Robotspråk: Snakk som en robot, og del ordet i lyder: «s - o - l». Klassen trekker lydene sammen og sier «sol». Fortsett med is, mus, bil og båt. Si lyden og ikke navnet på bokstaven. Etterpå hvisker du et ord til et barn, som får være robot.'],
  [4, 'Mitt skip er lastet med: «Mitt skip er lastet med noe som begynner med lyden sss.» Hold på lyden. Barna foreslår: saft, sekker, sitroner. Etter seks ord bytter dere last. Ta en lyd klassen har lært; se på bokstavene som henger på veggen.'],
  [5, 'Rimstafett: Si «hus». Hvem vet et ord som rimer? Mus, lus. Fortsett med ball, katt og sol. Tulleord er også lov så lenge de rimer. Når ingen vet flere, velger et barn et nytt ord å starte med.'],
  [6, 'Hviskeleken: Hvisk en kort setning til barnet ved siden av deg: «Katten sover i senga.» Setningen går fra øre til øre rundt i ringen. Den siste sier den høyt. Ble den den samme? Prøv en gang til med en setning som et barn finner på.'],
  [8, 'Gåter: «Jeg er rund og gul. Jeg skinner om dagen. Hva er jeg?» Alle venter til du har sagt ferdig. Lag tre til om dyr og ting i klasserommet. Så tenker et barn på et dyr og gir klassen tre hint.'],
  [10, 'Bokstav i lufta: Snu ryggen til klassen, og tegn en stor bokstav i lufta, så ser alle den riktig vei. Klassen sier lyden. Ta fire bokstaver klassen har lært. Deretter tegner barna for hverandre to og to, også med ryggen til den som gjetter.'],
  [12, 'Tell lydene: Si «is» sakte, og løft en finger for hver lyd: to. Klassen gjør det sammen med deg: sol, båt, tre, fisk. Be alle vise fingrene samtidig. Er noen uenige, sier dere ordet en gang til, enda saktere.'],
  [14, 'Kofferten: «Jeg pakker kofferten og legger ned en genser.» Den neste sier setningen om igjen og legger ned én ting til. Stopp når det er seks ting i kofferten, og begynn på nytt et annet sted i ringen. Glemmer noen noe, viser de andre det med hendene.'],
  [16, 'Bytt første lyd: Skriv «mus» på tavla, og les det sammen. Visk ut m-en, og skriv h. Hva står det nå? Fortsett: sil, bil; katt, hatt; ball, fall. Hver gang sier klassen hvilken bokstav som er ny. Et barn får viske ut.'],
  [18, 'Alfabetet på rad: Si alfabetet sammen, én bokstav hver. Den som sier bokstaven sin, reiser seg. Klarer dere å komme helt til å? Ta en runde til, og hvisk. Spør til slutt: «Hvilken bokstav kommer rett etter m? Og rett før s?»'],
  [21, 'Lang eller kort: Si «sol», og dra hendene fra hverandre: lang vokal. Si «katt», og klapp: kort vokal. La klassen vise det med hendene: bil, ball, hus, buss, båt. Si ordene slik du pleier. Hører noen det på en annen måte hjemme, er det også riktig.'],
  [24, 'Hemmelig ord: Tenk på et ord med fire bokstaver, og tegn fire streker på tavla. Klassen foreslår én bokstav om gangen. Finnes den i ordet, skriver du den på rett plass. Prøv «fisk» først. Etterpå velger et barn et ord og hvisker det til deg.'],
  [26, 'Ordet som forsvant: Skriv fem korte ord på tavla, for eksempel bok, is, tre, lampe og buss. Les dem sammen. Alle lukker øynene, og du visker ut ett. Hvilket mangler? Den som vet det, hjelper deg med å skrive det på nytt.'],
  [28, 'Fortell videre: «En morgen sto det en elg i skolegården.» Fem barn legger til én setning hver. Gjenta sammen: Hvem var med? Hvor var de? Hva skjedde? Finn på en slutt i fellesskap.'],
  [30, 'Sant eller tull? Si en setning om klasserommet: «Klokka henger over døra.» Er det sant, viser alle tommelen opp. Er det tull, retter klassen setningen. Etter fem setninger lager et barn en ny.'],
  [32, 'Setninger som vokser: Si «Hunden løper.» Hvor løper den? «Hunden løper i skogen.» Når? «Hunden løper i skogen om kvelden.» La setningen bli så lang som mulig, og si den sammen. Begynn på nytt med «Bestefar baker.»'],
  [34, 'Først, så, til slutt: Gjør tre ting uten å snakke: Ta ei bok, bla i den, og legg den på plass. Klassen forteller i tre setninger: «Først … Så … Til slutt …» Etterpå finner et barn på tre ting og viser dem.'],
  [37, 'Motsatt: Du sier «stor», klassen svarer «liten». Fortsett med varm, full, lang og åpen. Ta så med kroppen: Du går tungt, de går lett. Noen ord har to svar: Det motsatte av gammel kan være både ny og ung. Godta begge.'],
];
const closing = [
  [1, 'Høytlesing: Velg ei bildebok fra klasserommet, og les de første sidene. Stopp når det blir spennende. To barn forteller hva de tror skjer. Les videre så langt dere rekker, og legg igjen et merke i boka til læreren.'],
  [1, 'Fingrene sover: Alle legger hendene på pulten. Si med lav stemme: «Tommelen sover. Pekefingeren sover …» Finger for finger blir det stille. Når alle ti sover, hvisker du: «Hva var fint i denne timen?» Tre barn hvisker et svar.'],
  [3, 'En regle: Be barna lære deg en regle eller en sang de kan. Si den sammen høyt, så hviskende, så bare med leppene. Kan ikke klassen noen sammen, sier du «Bake kake søte», og de lager bevegelser til.'],
  [5, 'Tegn i lufta: Barna tegner sakte et hus, ei bølge og en sol i lufta med fingeren. Si hva streken gjør: opp, ned, rundt. Etterpå gjør de det med lukkede øyne. Til slutt tegner ett barn noe, og klassen gjetter.'],
  [6, 'Hva er borte? Legg fem ting fra klasserommet på et bord: et viskelær, en linjal, ei bok, en blyant og en kopp. Si navnene sammen. Alle lukker øynene, og du tar bort én. Hvem ser hva som mangler? Et barn får ta bort den neste.'],
  [9, 'Ut av vinduet: Still dere ved vinduet. Den som vil, sier én setning som begynner med «Jeg ser» eller «Jeg hører». Gjenta noen av setningene rolig. Strekk dere sammen mot taket, og gå stille tilbake til plassene.'],
  [12, 'Les med tegn: Les en kort fortelling eller et dikt høyt. Avtal to tegn på forhånd: Hører barna om et dyr, lager de ører. Hører de en farge, peker de på noe med den fargen. Etterpå spør du hvilket dyr de husker.'],
  [15, 'Gode ord: Begynn selv: «Jeg så at dere ventet på hverandre.» Den som vil, forteller om noe bra et annet barn gjorde i timen. Tre eller fire er nok. Gi alle en tommel opp før dere rydder.'],
  [20, 'Lesekos: Hvert barn velger ei bok det har lest før, og leser i fem minutter, alene eller med en læringsvenn. Å se på bildene er også bra. Gå rundt, og la to barn lese en setning for deg.'],
  [24, 'Fullfør setningen: Si en setning fra et av arkene i dag, men stopp før det siste ordet. Klassen sier det som mangler. Ta fire setninger. Så velger et barn en setning fra arket sitt og leser den på samme måte.'],
  [28, 'Dagens ord: Hvilket ord i dag var fint, rart eller langt? Skriv tre forslag på tavla. Les dem i deler, og klapp. Klassen velger ett og lager en setning med det. Visk ut tavla når dere er ferdige.'],
  [31, 'Fortell det igjen: Hvem kan fortelle i tre setninger hva et av arkene handlet om? De andre lytter og viser tommelen opp hvis de er enige. Et barn til forteller hva som var morsomst.'],
  [35, 'En hilsen til læreren: Hva vil klassen fortelle om timen? Skriv to setninger fra barna på et ark, med stor bokstav og punktum. Les dem sammen, og legg arket på lærerens pult.'],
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
module.exports = (grade, subject, at, key) => (grade === '1' && subject === 'literacy' && PLAN[key] ? PLAN[key][at] || null : null);
module.exports.BANK = BANK;
