/**
 * The two moments without a sheet of the Norwegian substitute lessons norsk of 3. trinn (no-units-3, 2026-12-23), as lists/no-rings-2.js
 * for 2. trinn: 45 minutes hold two sheets, not four. The lesson opens with a language game said aloud or written on the board and
 * ends with a book, a quiet game or a look back; the sheets of these two moments stay in the pack as spare ones (`spare`).
 * [from which week, text]: a game comes when the units of 3. trinn (calendar of no-units-3) have reached what it needs. Nothing
 * here asks for things from home, and no answer is on a sheet of the pack.
 * (grade, subject, week or time of year, key) → the text of `together`, or null.
 */
'use strict';
const morning = [
  [1, 'To sanne og én usann: Skriv tre setninger om deg selv på tavla, to som er sanne, og én som ikke er det. Klassen stemmer over hvilken som er usann. Så lager to elever som vil, sine egne. Alle forteller med hele setninger.'],
  [1, 'Sola skinner på alle som: Si «Sola skinner på alle som liker suppe.» De det gjelder, reiser seg og setter seg igjen. Fortsett med «alle som kan plystre» og «alle som har spist frukt i dag». Så finner elevene på neste setning. Hold dere til ting det er greit å fortelle.'],
  [1, 'Ord i ordet: Skriv SOMMERFUGL på tavla. Hvilke ord kan vi lage av bokstavene? Sol, ur, gul og mer. To og to skriver i tre minutter, og hver bokstav brukes bare så mange ganger den står der. Hvert par leser det lengste ordet sitt.'],
  [2, 'Alfabetrekka: Seks elever skriver fornavnet sitt på tavla. Klassen sier hvilken rekkefølge navnene skal stå i. Hva gjør vi når to begynner på samme bokstav? Spør til slutt hvem som ville stått først og sist om hele klassen var med.'],
  [3, 'Ordkjede: Si «fiskebolle». Neste ord må begynne med slutten av det forrige: bolledeig, deigrull. Hvor lang blir kjeden? Stopper det opp, begynner dere på nytt med «skolegård». Ordet må gå an å forklare, men det behøver ikke å stå i ordboka.'],
  [4, 'Rykter: Hvisk en setning til den første i hver rekke: «Den trøtte katta til naboen sov i trillebåra.» Den går videre fra øre til øre, og den siste sier hva som kom fram. Skriv begge setningene på tavla. Hvilket ord forsvant først?'],
  [5, 'Overskriften først: Skriv overskriften «Hvalen som gikk seg bort» på tavla. Er det en fortelling eller en faktatekst? Hva tror dere den handler om, og hvilke ord venter dere å møte? Samle seks ord. Bytt så til «Slik puster hvalen», og gjør det samme.'],
  [6, 'Nøkkelord på tid: Fortell i ett minutt om noe du kan godt, for eksempel hvordan man baker brød. Elevene noterer bare tre ord. Etterpå forteller to elever det samme ved å se på ordene sine. Valgte de de samme?'],
  [7, 'Spørrestigen: Velg en ting i rommet. Klassen stiller spørsmål som begynner på hva, hvor, når, hvem, hvordan og hvorfor, ett av hvert. Hvilke spørsmål gir de lengste svarene? Skriv det beste på tavla.'],
  [9, 'Fakta eller mening: Si en setning. Kan den sjekkes, reiser elevene seg. Er det noe noen synes, blir de sittende. «Mjøsa er en innsjø.» «Mjøsa er flott.» «Onsdag kommer etter tirsdag.» Så lager elevene en setning hver til læringsvennen.'],
  [10, 'Sammenligningen: Skriv en katt, en buss og et fjell på tavla. Klassen lager så mange setninger som mulig der to av dem sammenlignes: «Bussen er tyngre enn katta.» Hvilket ord må til når du sammenligner alle tre?'],
  [11, 'Verb på vei: Et barn går over gulvet på en måte det velger selv. Klassen sier hva det gjør, og så hva det gjorde: «Hun lister seg. Hun listet seg.» Fire barn får prøve. Finn ett verb til som ikke er brukt.'],
  [12, 'I morgen: Skriv «I morgen» på tavla. Hver elev tenker ut en setning som begynner slik og sier hva som skal skje på skolen. Fire leser sin. Klassen hører etter om verbet kommer rett etter «i morgen». Prøv så med «Neste sommer».'],
  [13, 'Fortellingen med lyd: Begynn: «Klirr! Noe falt i kjelleren.» Hvem er der, og hva skjer? Fem elever legger til én setning hver. Den siste må løse problemet. Fortell så historien om igjen med en annen begynnelse, for eksempel at noen sier noe.'],
  [15, 'Si det med tegn: Skriv en setning uten tegn på tavla: «kommer du hjem nå». Hvor mange tegn passer til slutt? Klassen leser den som et spørsmål, og så som noe man roper. Prøv det samme med «det brenner i ovnen».'],
  [16, 'Handleturen: «Jeg gikk til butikken og kjøpte brød, saft og en spade.» Neste elev sier alt om igjen og legger til én ting. Klassen lager et lite hopp med fingeren der kommaet skal stå. Stopp på sju ting, og begynn på nytt.'],
  [17, 'Tre ønsker: Klassen har funnet ei lampe som oppfyller tre ønsker, men ønskene må være til nytte for flere enn en selv. To og to blir enige om ett. Samle fire forslag på tavla, og stem. Avslutt med å si hva som kunne gått galt i et eventyr.'],
  [19, 'Som en …: Skriv «Månen er rund som en …» på tavla. Samle fem forslag, også de rare. Gjør det samme med «Vinden høres ut som …» og «Snøen føles som …». Klassen velger de to bildene som er lettest å se for seg.'],
  [20, 'Skrivefeilen: Skriv «Hun liker og hoppe.» på tavla. Én liten ting er galt. Hvem finner den, og hvordan kan vi huske det neste gang? Lag en ny setning med samme feil sammen, og la en elev rette den.'],
  [22, 'Hilsen fra Norge: Hvordan sier dere hei, takk og ha det hjemme hos dere? Samle alle måtene, også dialekter og andre språk, og skriv dem på tavla slik de høres ut. Klassen leser dem i kor. Den som heller vil lytte, gjør det.'],
  [25, 'Ordfamilien: Skriv «venn» på tavla. Hvilke ord er i slekt med det? Vennlig, uvenn, venninne, vennskap. Lag et tre med ordene som greiner. Gjør det samme med «skriv». Hvilken familie blir størst på to minutter?'],
  [26, 'Hvor mange måter: Fire elever går over gulvet etter tur: en lister seg, en tramper, en rusler og en haster. Klassen finner ordet. Hvilke ord finnes for å snakke? Samle seks på tavla, og si «god morgen» på den måten.'],
  [28, 'Hvem har skrevet det: Skriv på tavla: «Kjøp to, betal for én!», «Det var en gang en smed» og «Potetplanten er giftig.» Hvor kan setningene stå, og hva vil den som skrev dem? Elevene lager én setning til av hver sort.'],
  [30, 'For og mot: Skriv «Alle bør ha gymsko på hele dagen» på tavla. Den ene halvdelen av klassen finner grunner for, den andre grunner mot, uansett hva de selv mener. To fra hver side sier sin grunn. Så bytter dere side.'],
  [32, 'Samme sak, ny leser: Du har glemt lua di på bussen. Hva skriver du til en venn, og hva skriver du til busselskapet? Lag begge meldingene sammen på tavla. Hvilke ord måtte dere bytte ut?'],
  [35, 'Lyd uten ord: Tegneserier er fulle av ord som splæsj, pang og bzzz. Hvilket ord passer til en dør i vinden, en frosk i vannet og en støvsuger? Finn på nye ord, skriv dem med store bokstaver, og les dem med stemmen de fortjener.'],
];
const closing = [
  [1, 'Høytlesing: Velg ei bok fra klasserommet, og les høyt i fem minutter. Elevene kan tegne mens de lytter. Stopp der det er spennende, og spør: «Hva ville du gjort?» Legg et merke i boka, så læreren kan lese videre.'],
  [1, 'Stille lesing: Hver elev leser i sin egen bok i fem minutter. Den som ikke har ei bok, velger en fra hylla. Til slutt sier tre elever navnet på boka si og én ting som nettopp skjedde.'],
  [2, 'Dagens setning: Hver elev skriver én setning om timen, så pent den kan. Fire leser sin. Velg en setning sammen, skriv den på tavla, og la den stå til læreren.'],
  [3, 'Hva hørte du: Sitt helt stille i ett minutt. Skriv så ned alle lydene dere hørte. Hvem har en lyd ingen andre skrev? Prøv en gang til. Er lydene de samme?'],
  [4, 'Billett ut: Hver elev får en lapp og skriver ett ord den lærte eller brukte i dag. Samle lappene, og les fem av dem høyt uten navn. Klassen lager en setning med to av ordene. Læreren får lappene.'],
  [6, 'Tegn det jeg leser: Les en beskrivelse høyt to ganger: «Tårnet er høyt og skjevt. Øverst er det et rundt vindu. Fra vinduet henger et langt rep.» Elevene tegner. Sammenlign tegningene to og to. Hva sto i teksten, og hva fant dere på selv?'],
  [8, 'Tre ord om teksten: Velg teksten på et av arkene. Hver elev skriver de tre viktigste ordene. Hvilke ord går igjen hos mange? Skriv dem på tavla, og la en elev fortelle hele teksten med dem.'],
  [10, 'Gåten på tavla: «Jo lenger jeg står og lyser, jo kortere blir jeg.» Et stearinlys. «Jeg er lett som ei fjær, men ingen klarer å holde meg lenge.» Pusten. Gi dem tid til å tenke. Så lager to og to en gåte om noe i rommet, og klassen gjetter.'],
  [12, 'Ros med innhold: Tenk på noe en annen gjorde bra i timen, og si akkurat hva det var: «Du forklarte det en gang til.» Begynn selv. Tre eller fire er nok. Så rydder alle.'],
  [14, 'Hva skjer på neste side: Les den første siden i ei bok ingen kjenner. Elevene skriver én setning om hva de tror skjer videre. Les neste side, og sammenlign. Boka blir liggende framme.'],
  [16, 'Replikken: Skriv «Jeg visste det» på tavla. Fire elever sier det etter tur: glad, sur, redd og stolt. Klassen gjetter hvilken det er. Hva gjorde stemmen? Lag en ny replikk sammen, og prøv igjen.'],
  [18, 'Ett dikt til: Les et dikt eller et vers fra ei bok i klasserommet to ganger. Hvilken linje likte dere best? Hvilke bilder så dere for dere? Finner dere ikke noe dikt, bruker dere en sang alle kan.'],
  [21, 'Fem på fem: Finn fem ting i rommet på fem stille minutter: noe med dobbel konsonant i navnet, noe med tre stavelser, noe som begynner med s, noe som er sammensatt, og noe som er vanskelig å skrive. Sammenlign listene.'],
  [24, 'Nytt ord i dag: Hvilket ord i dag var nytt eller uvanlig? Skriv det på tavla. Tre elever lager en setning med det. Kan dere bruke det igjen før skolen er slutt? Læreren får ordet i morgen.'],
  [27, 'Visste du at: To og to finner én ting de vet om et dyr, et land eller en maskin, og sier den slik: «Visste du at …?» Er noen i tvil, skriver dere spørsmålet på tavla. Da kan klassen finne det ut sammen med læreren.'],
  [30, 'En ting jeg lærte, en ting jeg lurer på: Elevene tenker i ett minutt og forteller det til læringsvennen. To par sier hva vennen sa, ikke hva de selv mente. Skriv ett av spørsmålene til læreren.'],
  [34, 'Hilsen til læreren: Klassen dikterer, og en elev eller du skriver: hva dere gjorde, hva som gikk godt, og hva dere vil gjøre mer av. Sjekk sammen: hilsen først, hele setninger, navnet på klassen til slutt.'],
  [36, 'Sommerlista: Hver elev foreslår noe å lese når det er fri: ei bok, en tegneserie, en oppskrift eller en brosjyre fra et sted. Skriv ti forslag på tavla. Hvem har lyst til å prøve noe nytt?'],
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
module.exports = (grade, subject, at, key) => (grade === '3' && subject === 'literacy' && PLAN[key] ? PLAN[key][at] || null : null);
module.exports.BANK = BANK;
