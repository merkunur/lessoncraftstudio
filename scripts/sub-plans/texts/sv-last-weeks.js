'use strict';
/**
 * Vikarielektioner, language sv: the teaching points that entered the svenska week lessons with the full svenska years of
 * åk 1-3 (batch sv-units-last, 2026-12-22). True of every page of the point's types in the lessons.
 */
module.exports = {
  loc: 'sv',
  points: {
    '2:rhyme-repeat-and-beat': {
      say: '”Läs dikten en gång tyst och en gång högt med din kompis, och klappa takten. Skriv sedan rimorden och hitta på egna rim.”',
      first: 'Läs dikten högt, en rad i taget, och låt klassen läsa efter. Fråga: ”Vilka ord låter lika på slutet?” Gör den första uppgiften på bladet tillsammans.',
      stuck: 'Läs två rader högt för barnet och dra ut på det sista ordet i varje rad. Låter de lika? Då rimmar de.',
    },
    '2:compound-or-two-words': {
      say: '”Läs meningen högt. Är det en sak med ett eget namn? Då skrivs orden ihop. Ringa in ordet som är rätt skrivet.”',
      first: 'Skriv ”snabbmat” och ”snabb mat” på tavlan. Fråga: ”Vilket kan man köpa på väg hem? Vilket låter som mat som springer fort?” Mellanrummet ändrar vad det betyder. Gör den första uppgiften på bladet tillsammans.',
      stuck: 'Barnet säger orden högt. Hörs de som ett enda ord utan paus skrivs de ihop.',
    },
    '3:main-idea-key-details': {
      say: '”Läs ett stycke i taget och fråga dig: Vad handlar hela stycket om? Välj en rubrik till varje stycke och skriv en detalj ur det.”',
      first: 'Läs det första stycket på bladet högt. Fråga: ”Vad handlar alla meningarna om?” Skriv klassens svar på tavlan och pröva det mot varje mening. Gör sedan den första uppgiften tillsammans.',
      stuck: 'Barnet läser stycket en gång till och säger med egna ord vad det handlar om, innan det svarar på bladet.',
    },
    '1:repeated-reading': {
      say: '”Läs texten tre gånger och fyll i en ring efter varje gång. Visa sedan vem som säger vad, och skriv en replik till.”',
      first: 'Läs texten högt medan alla följer raden med fingret. Läs den sedan tillsammans i kör. Gör den första uppgiften på bladet tillsammans.',
      stuck: 'Läs en mening och låt barnet läsa samma mening efter dig. Ta sedan nästa.',
    },
    '1:retell-and-lesson': {
      say: '”Läs fabeln. Berätta vad som händer först, sedan och till sist. Kryssa i vad fabeln vill lära oss.”',
      first: 'Läs berättelsen på bladet högt. Fråga: ”Vilka är med? Vad händer först?” Gör den första uppgiften på bladet tillsammans.',
      stuck: 'Läs berättelsen i små bitar. Efter varje bit berättar barnet med egna ord vad som hände.',
    },
    '1:syllables-split': {
      byType: {
        'G1-328': { say: '”Säg vad bilden heter och klappa ordet. Räkna klappen. Skriv ordet i rätt spalt: två stavelser eller tre stavelser.”', first: 'Klappa några namn i klassen tillsammans och räkna: Ma-ja, två klapp, Fat-i-ma, tre klapp. Gå igenom bilderna på bladet och bestäm vad de heter. Klappa det första ordet tillsammans och visa i vilken spalt det ska skrivas.', stuck: 'Barnet säger ordet långsamt och lägger en penna på bänken för varje klapp. Räkna pennorna: två eller tre?' },
      },
    },
    '2:logic-grid': {
      byType: {
        'G2-345': { say: '”Rutnätet är redan löst. En bock betyder att barnet har saken, ett kryss betyder att barnet inte har den. Läs varje mening och titta i rutnätet. Ringa in bocken om meningen är sann och krysset om den är falsk.”', first: 'Titta på det första rutnätet tillsammans. Fråga: ”Var sitter bockarna? Vad har varje barn?” Läs den första meningen högt, följ barnets rad med fingret och bestäm tillsammans om den är sann eller falsk.', stuck: 'Eleven lägger fingret på barnets namn och följer raden fram till bocken. Vad har barnet? Jämför med meningen. Läs ordet ”inte” en gång till.' },
      },
    },
    '2:compound-words': {
      byType: {
        'G2-331': { say: '”Dra ett streck från varje första bild till den bild som gör ordet färdigt. Skriv sedan det nya ordet på raden.”', first: 'Skriv ”fot” och ”boll” på tavlan. Fråga: ”Vilket ord blir det om vi sätter ihop dem?” Skriv fotboll i ett enda ord. Gå igenom bilderna på bladet, säg vad de heter och para ihop det första ordet tillsammans.', stuck: 'Barnet säger den första bilden och provar en bild i taget efter den: låter det som ett riktigt ord? Visa att det nya ordet skrivs ihop.' },
        'G2-332': { say: '”Läs orden. Sex av dem är gjorda av två ord. Ringa in de sex orden och skriv de två delarna på raderna.”', first: 'Skriv ”fotboll” och ”måla” på tavlan. Fråga: ”I vilket ord hittar ni två ord?” Dela fotboll: fot + boll. Läs alla orden på bladet högt tillsammans och hitta det första sammansatta ordet.', stuck: 'Barnet täcker slutet av ordet med fingret och läser början: är det ett riktigt ord? Läs sedan slutet: är det också ett ord? Då är ordet sammansatt.' },
      },
    },
    '3:logic-grids': {
      byType: {
        'G3-379': { say: '”Varje barn har två saker, en ur varje samling. Läs ledtrådarna. Sätt kryss där det inte kan stämma och bock där det måste stämma, i alla tre rutnäten.”', first: 'Visa de tre rutnäten på bladet: två visar vad barnen har, och ett visar vilka saker som hör ihop. Läs den första ledtråden högt och sätt bocken tillsammans. Visa att en bock ger kryss i resten av raden och kolumnen.', stuck: 'Eleven letar efter ledtråden som säger att två saker hör ihop: vet man vem som har den ena, vet man också vem som har den andra. Fyll i det i nästa rutnät.' },
      },
    },
  },
};
