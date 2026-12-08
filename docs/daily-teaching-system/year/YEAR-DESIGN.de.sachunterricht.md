# Year design: German Sachunterricht, Klasse 1 to 3

Daily Teaching System, step 1 of German Sachunterricht (2026-12-08). The design is `scripts/units/year/design.de.sachunterricht.json`; it passes `node scripts/units/year/check-design.js --loc=de --subject=sachunterricht` and all 16 of its poisons. The matching is `scripts/units/year/match.de.sachunterricht.json`. Nothing is built or published yet.

## Rulings

- **One subject, Sachunterricht**, rebuilt for German schools, not translated from the English science, social studies and health designs. No US content (no 911, no MyPlate, no US government, dollars or holidays).
- **Standards: the three Länder curricula already in the registry.** The KMK has no Sachunterricht standards, so the national registry `de` has none (measured: `curricula/de/framework.json` holds only KMK Deutsch and Mathematik). The GDSU Perspektivrahmen (Klinkhardt, 2nd ed. 2013) is a book with no official free text we could cite, so it is used only as the structure of the year (the five perspectives: sozialwissenschaftlich, naturwissenschaftlich, geographisch, historisch, technisch), not as cited lines. The Länder curricula are in the registry with official wording and crosswalk rows: NRW Lehrplan Sachunterricht 2021 (`de-nw`, 98 lines, bands 1/2 and 3/4), Bayern LehrplanPLUS HSU (`de-by`, 134 lines, bands 1/2 and 3/4), Sachsen Lehrplan Sachunterricht (`de-sn`, 40 lines of Klasse 1-2 and 3). Nothing had to be added to the registry.
- **Every lesson cites the lines of all three Länder it teaches** (`cites: { nw, by, sn }`); its `standard` is the NRW line where NRW has one, else Bayern, else Sachsen. Klasse 1 and 2 cite only lines of the 1/2 band; Klasse 3 cites 3/4 (NRW, Bayern) or 3 (Sachsen) and may revisit 1/2. Lines of Klasse 4 alone (Sachsen Klasse 4) are never cited.
- **Three lessons a week** in every Klasse: Three Sachunterricht lessons a week in Klasse 1, 2 and 3 (96, 99 and 93 lessons a year). The Stundentafeln differ by Land: Sachsen 3, 3, 2 (Klasse 4: 3); NRW 5 hours for the two years of the Schuleingangsphase together (2.5 a year) and 2 to 3 in Klasse 3; Bayern teaches HSU in Jahrgangsstufe 1/2 inside the Grundlegender Unterricht (about 3) and 3 hours in Jahrgangsstufe 3. Three is the common upper value; a school with 2 hours drops the third session of a week (the experiment lessons of 3 days are marked so a teacher can shorten them).

## The year

| Klasse | Teaching weeks | Lessons a week | Class days | Units | Lessons | Days used |
|---|---|---|---|---|---|---|
| 1 | 32 | 3 | 96 | 8 | 34 | 95 |
| 2 | 33 | 3 | 99 | 9 | 36 | 99 |
| 3 | 31 | 3 | 93 | 8 | 33 | 92 |

A unit counts its lessons plus three days for the end of the unit (review, check, project). Weeks without Sachunterricht are the weeks of the German mathematics design (Einschulung, Advent, Projektwoche, single days, VERA 3, Klassenfahrt, last week).

### Klasse 1

**1. Wir sind eine Klasse** (4 lessons, 11 days). Der Schulanfang braucht zuerst die Gemeinschaft: sich kennen, Gefühle zeigen, Regeln vereinbaren und gemeinsam entscheiden.

- Ich bin ich: Das macht mich besonders — Die Kinder stellen sich mit Namen, Lieblingssachen und Stärken vor und entdecken, was jedes Kind der Klasse einzigartig macht. *[BY HSU1/2.2.1.1; SN SU.1-2.1.1; source: new]*
- Gefühle erkennen und zeigen — Die Kinder benennen Gefühle an Gesichtern und in Situationen, sagen, wie sie sich selbst fühlen, und probieren Wege aus, mit Wut und Ärger umzugehen. *[NW SU.1.1.s1; BY HSU1/2.2.2.1, HSU1/2.2.2.2; source: point:K:feelings; tool: Gefühlswetter]*
- Unsere Klassenregeln — Die Kinder vereinbaren gemeinsam Regeln für das Zusammenleben in der Klasse, begründen, wozu jede Regel gut ist, und prüfen nach einer Woche, ob sie sie einhalten. *[NW SU.1.1.s2; BY HSU1/2.1.1.3; SN SU.1-2.1.1; source: new]*
- Abstimmen und Streit fair lösen — Die Kinder stimmen über einen Vorschlag der Klasse ab, setzen die Mehrheitsentscheidung um und lösen einen Streit, indem sie sich in das andere Kind hineinversetzen und einen Kompromiss suchen. *[NW SU.1.1.s3; BY HSU1/2.1.1.1, HSU1/2.1.1.2, HSU1/2.1.1.4; source: new]*

**2. Sicher auf dem Schulweg** (4 lessons, 11 days). Verkehrserziehung gleich zu Schulbeginn: Die Kinder gehen ihren Schulweg im Herbst, wenn es früh dunkel wird.

- Die Fußgängerampel: Rot heißt stehen — Die Kinder lesen die Fußgängerampel richtig, warten bei Rot am Bordstein und gehen bei Grün erst nach dem Blick nach links, rechts und wieder links. *[NW SU.4.3.s2; BY HSU1/2.5.3.3; SN SU.1-2.5.3; source: point:K:road-safety]*
- Sicher über die Straße: Zebrastreifen und Lücken — Die Kinder überqueren die Straße am Zebrastreifen und an Stellen ohne Ampel sicher, erkennen Sichthindernisse wie parkende Autos und üben die Schritte Halt, Schauen, Gehen. *[BY HSU1/2.5.3.2; SN SU.1-2.5.3; source: new]*
- Sehen und gesehen werden — Die Kinder erklären, warum helle Kleidung, Reflektoren und Licht im Dunkeln schützen, und prüfen ihre eigene Jacke und ihren Ranzen auf Sichtbarkeit. *[NW SU.4.3.s2; BY HSU1/2.5.3.3; SN SU.1-2.2.5; source: new]*
- Mein Schulweg: Zeichen und gefährliche Stellen — Die Kinder zeichnen ihren Schulweg als eigene Karte, tragen die Verkehrszeichen ein, die sie unterwegs sehen, und markieren sichere und gefährliche Stellen. *[NW SU.4.1.s1, SU.4.3.s2; BY HSU1/2.5.1.3; SN SU.1-2.5.1; source: point:1:road-signs]*

**3. Herbst: Bäume, Blätter und Früchte** (4 lessons, 12 days). Der Herbst liefert die Anschauung vor der Tür: Blätter, Früchte und Tiere, die sich auf den Winter vorbereiten.

- Der Baum: Wurzel, Stamm und Krone — Die Kinder benennen Wurzel, Stamm, Ast, Zweig, Krone und Laubblatt an einem Baum und unterscheiden einen Laubbaum von einem Nadelbaum. *[NW SU.3.1.s2; SN SU.1-2.3.2; source: new]*
- Laubbäume an ihren Blättern erkennen (3 days) — Die Kinder sammeln auf einem Herbstspaziergang Blätter und Früchte und bestimmen fünf heimische Laubbäume mit einer Bildbestimmungskarte. *[BY HSU1/2.3.1.1; SN SU.1-2.3.2; source: teacher-led]*
- Obst und Gemüse: Was im Herbst reif ist — Die Kinder unterscheiden heimisches Obst und Gemüse, ordnen es der Jahreszeit seiner Ernte zu und sagen, welchen Teil der Pflanze wir essen. *[BY HSU1/2.3.1.6, HSU1/2.3.1.7; source: point:K:fruit-vegetable]*
- Wie Bäume und Tiere sich auf den Winter vorbereiten — Die Kinder beobachten, wie Laubbäume ihre Blätter verlieren, und beschreiben, wie Zugvögel, Eichhörnchen und Igel sich auf den Winter vorbereiten. *[NW SU.3.1.s3; BY HSU1/2.3.1.5; SN SU.1-2.3.1; source: point:K:seasons]*

**4. Mein Körper und meine Sinne** (4 lessons, 12 days). Der eigene Körper ist das nächste Sachthema: Teile benennen, die Sinne erforschen und lernen, dass der Körper dem Kind gehört.

- Mein Körper: Teile benennen — Die Kinder benennen die Teile ihres Körpers vom Kopf bis zum Fuß mit den richtigen Wörtern, auch die Geschlechtsteile, und beschriften eine Körperfigur. *[NW SU.2.2.s2; SN SU.1-2.2.3; source: point:1:body-parts]*
- Unsere fünf Sinne — Die Kinder ordnen Dinge dem Sinn zu, mit dem sie sie wahrnehmen, benennen das Sinnesorgan und sagen, wie Menschen leben, denen ein Sinn fehlt. *[NW SU.2.2.s3; BY HSU1/2.2.1.2; source: point:1:five-senses]*
- Sinne erforschen: tasten, riechen, hören, schmecken (3 days) — Die Kinder untersuchen an Sinnesstationen, was ihre Sinne leisten, und halten fest, welcher Sinn ihnen geholfen hat. *[NW SU.2.2.s3; BY HSU1/2.2.1.2; source: teacher-led]*
- Mein Körper gehört mir: Nein sagen — Die Kinder unterscheiden angenehme und unangenehme Berührungen, sagen deutlich Nein, achten die Grenzen anderer und wissen, welchem Erwachsenen sie sich anvertrauen. *[NW SU.2.2.s1; BY HSU1/2.2.1.3; SN SU.1-2.2.3; source: new]*

**5. Gesund essen, Zähne putzen, fit bleiben** (4 lessons, 11 days). Gesundheitserziehung mit dem Pausenbrot vor Augen, rechtzeitig vor der Erkältungszeit und den Feiertagen.

- Ein gesundes Frühstück und Pausenbrot — Die Kinder unterscheiden Lebensmittel für jeden Tag von solchen für selten und stellen ein gesundes Frühstück und Pausenbrot mit Getränk zusammen. *[NW SU.2.1.s1; BY HSU1/2.2.1.4; SN SU.1-2.2.2; source: point:K:healthy-food]*
- Der Ernährungskreis — Die Kinder ordnen Lebensmittel den Gruppen des Ernährungskreises zu, wissen, dass Wasser das wichtigste Getränk ist, und sagen, wovon man viel und wovon man wenig essen soll. *[BY HSU1/2.2.1.5; SN SU.1-2.2.1; source: new]*
- Zähne putzen mit KAI — Die Kinder putzen ihre Zähne in der KAI-Reihenfolge (Kauflächen, Außenflächen, Innenflächen), wissen, warum Zucker den Zähnen schadet, und waschen sich richtig die Hände. *[NW SU.2.1.s1; BY HSU1/2.2.1.3; SN SU.1-2.2.1; source: point:1:healthy-habits]*
- Bewegung, Schlaf und Freizeit — Die Kinder beschreiben, wie Bewegung, Schlaf und Ruhe ihre Gesundheit beeinflussen, und planen eine Woche mit aktiver und ruhiger Freizeit. *[NW SU.2.1.s2; BY HSU1/2.2.2.3, HSU1/2.2.2.4; source: new]*

**6. Zeit: Tag, Jahr, früher und heute** (6 lessons, 15 days). Im Winter rückt die Zeit in den Blick: Tagesablauf, Kalender, Feste, die eigene Lebensgeschichte und das Leben früher.

- Mein Tag: morgens, mittags, abends — Die Kinder ordnen Tätigkeiten ihrem Tagesablauf zu, unterscheiden Tag und Nacht und benutzen die Wörter morgens, mittags, abends, gestern, heute und morgen. *[BY HSU1/2.4.1.1; SN SU.1-2.1.1; source: point:K:day-night; tool: Unser Tag]*
- Woche, Monat, Jahr: der Jahreskreis — Die Kinder nennen Wochentage und Monate in der richtigen Reihenfolge, ordnen die Monate den Jahreszeiten zu und tragen die Geburtstage der Klasse in einen Jahreskreis ein. *[NW SU.6.1.s1; BY HSU1/2.4.1.2; source: new; tool: Kalendertafel]*
- Feste im Jahreslauf — Die Kinder ordnen Feste wie Erntedank, Sankt Martin, Weihnachten, Fasching, Ostern und Zuckerfest ihrer Zeit im Jahr zu und erzählen von einem Fest ihrer Familie. *[BY HSU1/2.4.1.3; source: new]*
- Meine Zeitleiste: von der Geburt bis heute — Die Kinder legen mit Fotos und Bildern eine Zeitleiste ihres Lebens an, ordnen Ereignisse vom Baby bis zur Einschulung und erzählen sie mit früher, dann und heute. *[NW SU.6.1.s2; BY HSU1/2.4.2.1; SN SU.1-2.6.1; source: new]*
- Spielzeug früher und heute — Die Kinder vergleichen Spielzeug und Alltagsdinge von früher und heute, befragen ältere Menschen und erklären, woran sie das Alter eines Gegenstands erkennen. *[NW SU.6.2.s1; BY HSU1/2.4.2.2, HSU1/2.4.2.3; source: new]*
- Wahr oder erfunden? Sachbuch und Märchen — Die Kinder unterscheiden, was in einem Sachbuch über Ritter und Burgen wirklich so war und was in einem Märchen erfunden ist, und begründen ihre Zuordnung. *[NW SU.6.3.s1; BY HSU1/2.4.3.1, HSU1/2.4.3.2; source: new]*

**7. Frühling: Frühblüher und Samen** (4 lessons, 12 days). Im Frühjahr wachsen die Pflanzen sichtbar: Frühblüher bestimmen, Samen keimen lassen, ein Beet anlegen.

- Frühblüher erkennen — Die Kinder erkennen Schneeglöckchen, Krokus, Tulpe und Narzisse an Blüte und Blatt, wissen, dass sie aus einer Zwiebel wachsen, und suchen sie im Schulgelände. *[SN SU.1-2.3.3; BY HSU1/2.3.1.1, HSU1/2.3.1.5; source: new]*
- Die Teile einer Pflanze — Die Kinder benennen Wurzel, Stängel, Blatt, Blüte und Samen an einer echten Pflanze und sagen, wozu jeder Teil der Pflanze gut ist. *[NW SU.3.1.s2; SN SU.1-2.3.3; source: point:1:plant-parts]*
- Bohnen keimen lassen und beobachten (3 days) — Die Kinder legen Bohnen in ein Glas, beobachten über mehrere Tage, wie Wurzel und Keimblätter wachsen, und halten ihre Beobachtungen in einem Bohnentagebuch fest. *[SN SU.1-2.3.3, SU.1-2.3.4; source: point:1:life-cycles]*
- Säen und pflegen: Was Pflanzen zum Wachsen brauchen — Die Kinder säen Kresse oder Sonnenblumen, prüfen in einem Versuch, was Pflanzen zum Wachsen brauchen (Wasser, Licht, Wärme), und pflegen ihr Beet mit geeignetem Werkzeug. *[NW SU.3.1.s3; SN SU.1-2.3.4; source: point:K:plant-needs]*

**8. Tiere um uns: Haustiere und Bauernhof** (4 lessons, 11 days). Zum Schuljahresende draußen: Haustiere verstehen, den Bauernhof kennenlernen und sehen, was Tiere uns geben.

- Haustiere richtig pflegen — Die Kinder unterscheiden Haustiere, Nutztiere und Wildtiere und beschreiben, was ein Haustier jeden Tag zum Leben braucht. *[BY HSU1/2.3.1.8; SN SU.1-2.3.5; source: point:K:animal-groups-homes]*
- Hund und Katze verstehen — Die Kinder lesen die Körpersprache von Hund und Katze und kennen Regeln für den sicheren Umgang mit eigenen und fremden Tieren. *[BY HSU1/2.3.1.8; SN SU.1-2.3.5; source: new]*
- Tiere auf dem Bauernhof und ihre Kinder — Die Kinder benennen Tiere auf dem Bauernhof mit ihren Jungen (Kuh und Kalb, Schwein und Ferkel, Huhn und Küken) und beschreiben, wie Körperbau und Futter zusammenpassen. *[NW SU.3.1.s1; BY HSU1/2.3.1.7; source: point:K:animal-babies]*
- Was uns die Tiere geben — Die Kinder ordnen Erzeugnisse wie Milch, Käse, Eier, Wolle und Honig dem Tier zu und erklären, warum Menschen Nutztiere halten. *[BY HSU1/2.3.1.7; SN SU.1-2.3.5; source: new]*

### Klasse 2

**1. Familie, Wünsche und Werbung** (4 lessons, 11 days). Das Zusammenleben weitet sich von der Klasse auf Familie und Alltag: Familien sind verschieden, Wünsche kosten Geld, Werbung will etwas von uns.

- Familien sind verschieden — Die Kinder beschreiben, wer zu ihrer Familie gehört, lernen verschiedene Familienformen kennen und zeichnen einen Familienstammbaum über drei Generationen. *[NW SU.1.3.s1; BY HSU1/2.1.1.5; source: point:1:family-generations]*
- Was wir brauchen und was wir uns wünschen — Die Kinder unterscheiden Grundbedürfnisse wie Essen, Kleidung und Geborgenheit von Wünschen und erklären, welche Dinge und Dienstleistungen sie zum Leben brauchen. *[NW SU.1.2.s1; BY HSU1/2.1.2.2; source: point:K:wants-needs]*
- Einkaufen mit Taschengeld — Die Kinder lesen Preise im Kaufladen, entscheiden mit einem festen Betrag, was sie sich leisten können, und begründen, ob sie etwas brauchen oder es sich wünschen. *[NW SU.1.2.s3; BY HSU1/2.1.2.3; source: new; tool: Die Geldmatte]*
- Werbung und Medien in meinem Alltag — Die Kinder unterscheiden Medien in ihrem Alltag, führen ein Medientagebuch und untersuchen, wie Werbung Wünsche weckt. *[NW SU.1.2.s2; BY HSU1/2.1.2.1; SN SU.1-2.1.2; source: new]*

**2. Unser Ort: Pläne und Wege** (4 lessons, 11 days). Die räumliche Orientierung wächst vom Klassenzimmer zum Wohnort; dazu sicheres Unterwegssein mit Bus und Roller.

- Von oben gesehen: Pläne lesen und zeichnen — Die Kinder erkennen Dinge von oben, lesen einen einfachen Plan des Klassenzimmers und zeichnen ihren Tisch und den Raum als Grundriss. *[NW SU.4.1.s2; BY HSU1/2.5.1.4, HSU1/2.5.1.5; SN SU.1-2.5.1; source: point:K:birds-eye-view]*
- Unser Wohnort: Stadt oder Land? — Die Kinder vergleichen ein Dorf und eine Stadt, beschreiben, was es in ihrem Wohnort gibt (Schule, Bücherei, Spielplatz, Rathaus), und sagen, was ihnen dort wichtig ist. *[NW SU.4.1.s3, SU.4.2.s1; BY HSU1/2.5.1.1, HSU1/2.5.1.2; SN SU.1-2.5.1, SU.1-2.5.2; source: new]*
- Unterwegs zu Fuß, mit Bus und Bahn — Die Kinder beschreiben, wie Menschen und Waren in ihrem Ort unterwegs sind, und üben das sichere Verhalten an der Haltestelle und im Bus. *[NW SU.4.3.s1; BY HSU1/2.5.3.1, HSU1/2.5.3.2; SN SU.1-2.5.3; source: point:K:transport-flying]*
- Mit dem Roller durch den Parcours — Die Kinder fahren mit Roller oder Fahrrad einen Parcours auf dem Schulhof, achten auf ihre Umgebung und reagieren rasch auf unerwartete Hindernisse. *[NW SU.4.3.s3; BY HSU1/2.5.3.4; source: teacher-led]*

**3. Luft, Wind und Wetter** (4 lessons, 11 days). Im Herbst lassen sich Luft und Wind spüren und das Wetter mit dem Thermometer messen.

- Luft ist nicht nichts — Die Kinder zeigen mit einfachen Versuchen, dass Luft Raum einnimmt und Wasser verdrängt, und halten Vermutung und Beobachtung fest. *[NW SU.3.2.s2; BY HSU1/2.3.3.1; SN SU.1-2.4.2; source: teacher-led]*
- Wind ist bewegte Luft — Die Kinder bauen ein Windrad oder eine Windfahne, beobachten den Wind eine Woche lang und erklären, warum saubere Luft für Menschen, Tiere und Pflanzen lebenswichtig ist. *[BY HSU1/2.3.3.2; SN SU.1-2.4.2; source: new]*
- Das Thermometer: Temperatur messen — Die Kinder lesen ein Thermometer in Grad Celsius ab, messen drinnen und draußen und tragen Temperatur und Wetterzeichen eine Woche lang in einen Wetterkalender ein. *[BY HSU1/2.3.3.3; SN SU.1-2.4.3; source: point:K:weather-temperature; tool: Klassendiagramm]*
- Bei Gewitter, Hitze und Glätte richtig handeln — Die Kinder lesen eine Wettervorhersage mit Wetterzeichen und entscheiden, wie sie sich bei Gewitter, großer Hitze und Glätte richtig verhalten und kleiden. *[BY HSU1/2.3.3.4; SN SU.1-2.4.4; source: point:1:weather]*

**4. Feuer, Notruf 112 und Berufe** (4 lessons, 11 days). Feuer und Notruf vor der Advents- und Kerzenzeit; dazu die Menschen, die bei uns helfen und arbeiten.

- Feuer: nützlich und gefährlich — Die Kinder unterscheiden, wo Feuer uns nützt und wo es gefährlich wird, und üben die Regeln für den Umgang mit Kerzen, Streichhölzern und Feuerzeugen. *[BY HSU1/2.3.2.3; SN SU.1-2.2.5; source: new]*
- Brandschutz in unserer Schule — Die Kinder finden Rauchmelder, Feuerlöscher, Fluchtwegschilder und Sammelplatz im Schulhaus und üben den Ablauf eines Probealarms. *[BY HSU1/2.3.2.3; source: teacher-led]*
- Notruf 112 und erste Hilfe — Die Kinder wählen im Rollenspiel den Notruf 112, beantworten die W-Fragen und helfen bei kleinen Verletzungen mit Pflaster und Kühlen. *[SN SU.1-2.2.4, SU.1-2.2.5; BY HSU1/2.3.2.3; source: new]*
- Berufe in unserem Ort — Die Kinder erkunden Berufe aus ihrem Alltag, befragen einen Menschen über seine Arbeit und ordnen Berufe Arbeitsfeldern wie Handwerk, Landwirtschaft, Industrie und Dienstleistung zu. *[NW SU.5.3.s1, SU.5.3.s2; BY HSU1/2.6.1.3; source: point:K:community-helpers]*

**5. Licht, Schatten und Magnete** (4 lessons, 11 days). In der dunklen Jahreszeit werden Licht und Schatten erfahrbar; Magnete führen zu den Naturphänomenen weiter.

- Die Sonne: Licht, Wärme, Tag und Nacht — Die Kinder unterscheiden natürliche und künstliche Lichtquellen, beschreiben, wie die Sonne Licht und Wärme gibt, und erklären, warum es Tag und Nacht wird. *[NW SU.3.2.s3; SN SU.1-2.4.1; source: point:2:day-and-night]*
- Licht geht durch – oder nicht — Die Kinder prüfen mit der Taschenlampe, welche Stoffe Licht durchlassen, welche es aufhalten und welche es spiegeln, und tragen ihre Ergebnisse in eine Tabelle ein. *[NW SU.3.2.s2; SN SU.1-2.4.1; source: teacher-led]*
- Wie ein Schatten entsteht — Die Kinder erzeugen Schatten mit einer Lampe, erklären, wann der Schatten groß und wann er klein wird, und umfahren draußen ihren eigenen Schatten. *[NW SU.3.2.s3; SN SU.1-2.4.1; source: new]*
- Was zieht der Magnet an? — Die Kinder vermuten und testen, welche Gegenstände ein Magnet anzieht, und ordnen sie in zieht an und zieht nicht an. *[NW SU.3.2.s3; BY HSU1/2.3.2.1; source: teacher-led]*

**6. Wasser und andere Stoffe untersuchen** (4 lessons, 11 days). Forschen mit Alltagsstoffen: Wasser, Salz, Zucker, Holz und Metall werden mit Versuchen untersucht.

- Wasser ist flüssig — Die Kinder untersuchen in Versuchen, dass Wasser fließt, Tropfen bildet und die Form des Gefäßes annimmt, und halten Vermutung und Beobachtung fest. *[NW SU.3.2.s2; SN SU.1-2.4.5; source: teacher-led]*
- Was löst sich in Wasser? — Die Kinder vermuten und prüfen, ob sich Salz, Zucker, Sand, Kakao und Öl in Wasser lösen, und tragen ihre Ergebnisse in eine Tabelle ein. *[NW SU.3.2.s2; BY HSU1/2.3.2.1; SN SU.1-2.4.5; source: new]*
- Stoffe mit allen Sinnen untersuchen — Die Kinder untersuchen Holz, Metall, Glas, Papier, Kunststoff und Wolle mit allen Sinnen und ordnen Gegenstände nach dem Stoff, aus dem sie gemacht sind. *[NW SU.3.2.s1; BY HSU1/2.3.2.1; source: point:1:materials-recycling; tool: Sortierreifen]*
- Vorsicht: gefährliche Flüssigkeiten — Die Kinder erkennen Warnzeichen auf Flaschen, unterscheiden Getränke von Putzmitteln und wissen, dass sie unbekannte Flüssigkeiten nie probieren. *[SN SU.1-2.4.6, SU.1-2.2.5; source: new]*

**7. Achtsam mit der Umwelt: Müll, Wasser, Energie** (4 lessons, 11 days). Umweltschutz im Alltag der Kinder: Müll trennen und vermeiden, Wasser und Strom sparen, den Schulhof pflegen.

- Müll trennen: Welche Tonne? — Die Kinder sortieren Abfall in Papier, Verpackung, Glas, Bio- und Restmüll und erklären, warum Müll getrennt wird. *[NW SU.4.2.s3; BY HSU1/2.3.2.2; source: point:K:recycling]*
- Müll vermeiden und wiederverwenden — Die Kinder vergleichen Pausenbrote mit und ohne Müll und sammeln Ideen, wie die Klasse Müll vermeiden und Dinge wiederverwenden kann. *[BY HSU1/2.3.2.2, HSU1/2.5.2.2; NW SU.4.2.s3; source: new]*
- Wasser und Strom sparen — Die Kinder suchen in Klasse und Zuhause Geräte, die Strom brauchen, und Stellen, wo Wasser fließt, und schlagen vor, wie man Wasser und Energie sparen kann. *[NW SU.3.3.s1; SN SU.1-2.4.7; source: new]*
- Unser Schulhof: nutzen und schützen — Die Kinder erkunden, wie ihr Schulhof genutzt und gestaltet ist, und machen Vorschläge, wie sie ihn verbessern und pfleglich behandeln. *[NW SU.4.2.s2; BY HSU1/2.5.2.1, HSU1/2.5.2.2; source: teacher-led]*

**8. Wiese und Hecke: Pflanzen und Tiere** (4 lessons, 11 days). Im Frühsommer blüht die Wiese: Pflanzen bestimmen, Tiere beobachten, Nahrungsbeziehungen entdecken.

- Pflanzen der Wiese bestimmen — Die Kinder bestimmen sechs Wiesenpflanzen mit einer Bildbestimmungskarte und wissen, dass sie unbekannte und giftige Pflanzen nicht essen. *[NW SU.3.1.s2; BY HSU1/2.3.1.1, HSU1/2.3.1.9; source: new]*
- Tiere in Wiese und Hecke — Die Kinder lernen Igel, Amsel, Schnecke, Biene und Regenwurm kennen und beschreiben, wie Körperbau und Nahrung zu ihrem Lebensraum passen. *[NW SU.3.1.s1; BY HSU1/2.3.1.3; SN SU.1-2.3.5; source: point:1:habitats-needs]*
- Wer frisst wen? Nahrungsketten — Die Kinder legen einfache Nahrungsketten wie Pflanze, Schnecke, Amsel und erklären, wie Tiere von Pflanzen und anderen Tieren abhängen. *[NW SU.3.1.s3; BY HSU1/2.3.1.4; source: new]*
- Wie Pflanzen sich ausbreiten — Die Kinder vergleichen Samen von Löwenzahn, Ahorn und Klette, erproben, wie sie fliegen oder haften, und erklären, wie die Form zur Verbreitung passt. *[BY HSU1/2.3.1.2; SN SU.1-2.3.3; source: teacher-led]*

**9. Werkzeuge, Türme und Fahrzeuge** (4 lessons, 11 days). Technisches Lernen zum Schuljahresende: Werkzeuge sicher nutzen, bauen, testen und nach Plan konstruieren.

- Werkzeuge sicher benutzen — Die Kinder benennen Schere, Säge, Hammer, Zange und Schraubendreher, erklären, welche Arbeit jedes Werkzeug erleichtert, und halten die Sicherheitsregeln ein. *[NW SU.5.2.s1, SU.5.2.s2; BY HSU1/2.6.1.1, HSU1/2.6.1.2; source: new]*
- Ein Turm, der stehen bleibt — Die Kinder bauen einen möglichst hohen Turm, prüfen ihn mit dem Wackeltest und begründen, warum eine breite Grundfläche und ein Verbund ihn standfest machen. *[NW SU.5.1.s2; BY HSU1/2.6.2.1; source: teacher-led]*
- Fahrzeuge bauen, die rollen — Die Kinder bauen ein Fahrzeug aus Pappe, Korken und Holzstäben, testen es auf einer Rampe und prüfen, wie Räder, Achsen und Neigung das Rollen verändern. *[NW SU.5.1.s1; BY HSU1/2.6.2.2; source: teacher-led]*
- Nach Plan bauen: Modellzeichnung und Bauwerke — Die Kinder bauen nach einer einfachen Anleitung, zeichnen eine eigene Modellzeichnung und beschreiben, wie bekannte Bauwerke ihrer Region gebaut sind. *[NW SU.5.1.s3; BY HSU1/2.6.2.3, HSU1/2.6.2.4; source: new]*

### Klasse 3

**1. Kinderrechte, Mitbestimmung und Medien** (4 lessons, 11 days). Klasse 3 beginnt mit den eigenen Rechten: wählen, mitbestimmen, verschiedene Kulturen achten und Medien klug nutzen.

- Kinder haben Rechte — Die Kinder lernen die wichtigsten Kinderrechte kennen, finden Beispiele aus ihrer Schule und sagen, wo Kinder ihr Recht auf Mitbestimmung nutzen können. *[NW SU.1.1.k4; BY HSU3/4.1.1.6, HSU3/4.1.1.2; source: new]*
- Wählen und mitbestimmen: Klasse und Gemeinde — Die Kinder wählen eine Klassensprecherin oder einen Klassensprecher nach demokratischen Regeln, handeln Kompromisse aus und beschreiben, wer in der Gemeinde entscheidet. *[NW SU.1.1.k1, SU.1.1.k2, SU.1.1.k3; BY HSU3/4.1.1.1, HSU3/4.1.1.3, HSU3/4.1.1.4, HSU3/4.1.1.5; source: new]*
- Feste und Bräuche verschiedener Kulturen — Die Kinder befragen Mitschüler und Familien zu Festen und Bräuchen, vergleichen sie mit eigenen Festen und finden Gemeinsamkeiten und Unterschiede. *[NW SU.1.3.k1, SU.1.3.k2; BY HSU3/4.1.1.8; SN SU.3.1.1; source: new]*
- Medien klug nutzen — Die Kinder unterscheiden Medien nach ihrer Funktion, prüfen, ob eine Darstellung echt ist, und vereinbaren Regeln für Bildschirmzeit, den Schutz ihrer Daten und was sie bei Beleidigungen im Netz tun. *[NW SU.1.2.k1, SU.1.2.k3, SU.1.1.k5, SU.1.1.k6; BY HSU3/4.1.2.1, HSU3/4.1.2.2; SN SU.3.1.3; source: new]*

**2. Der Wald** (4 lessons, 11 days). Der Lebensraum Wald im Herbst: Stockwerke, Bäume und Tiere, Nahrungsnetz und der Schutz des Waldes; dazu Wiese und Teich im Vergleich.

- Die Stockwerke des Waldes — Die Kinder beschreiben die Stockwerke des Waldes, bestimmen Bäume und Tiere und erklären, wie Specht, Eichhörnchen und Fuchs an das Leben im Wald angepasst sind. *[NW SU.3.1.k1; BY HSU3/4.3.1.1, HSU3/4.3.1.2; source: point:2:habitats-adaptations]*
- Nahrungsnetz im Wald und der Mensch — Die Kinder legen ein Nahrungsnetz des Waldes, erklären, was passiert, wenn eine Art fehlt, und bewerten, wie Menschen den Wald schützen oder schädigen. *[NW SU.3.1.k2, SU.3.1.k3; BY HSU3/4.3.1.4; source: new]*
- Lebensräume vergleichen: Wald, Wiese und Teich — Die Kinder messen Temperatur, Licht und Boden in Wald, Wiese und am Teich, beobachten Kleintiere mit der Becherlupe und erklären die Unterschiede. *[BY HSU3/4.3.1.3; SN SU.3.3.3; source: teacher-led]*
- Vom Laich zum Frosch — Die Kinder beschreiben die Entwicklung des Frosches vom Laich über die Kaulquappe bis zum Frosch und vergleichen sie mit der des Schmetterlings. *[BY HSU3/4.3.1.5; source: point:3:life-cycles-compare]*

**3. Vom Korn zum Brot: Getreide und Kartoffel** (4 lessons, 11 days). Zur Erntezeit: Getreide und Kartoffel als Grundnahrungsmittel, vom Feld bis auf den Teller.

- Getreidearten erkennen — Die Kinder unterscheiden Weizen, Roggen, Gerste, Hafer und Mais an Ähre, Rispe und Kolben und benennen die Teile der Getreidepflanze. *[SN SU.3.3.1; source: new]*
- Vom Korn zum Brot — Die Kinder ordnen die Schritte vom Säen bis zum Brot und vergleichen, wie Brot beim Bäcker von Hand und in der Brotfabrik hergestellt wird. *[SN SU.3.3.1; BY HSU3/4.3.1.7, HSU3/4.6.1.3; NW SU.5.3.k1; source: new]*
- Die Kartoffel: Anbau und Verwendung — Die Kinder beschriften eine Kartoffelpflanze, beschreiben, wie Kartoffeln angebaut werden, und unterscheiden Pflanzenteile, die wir essen, von giftigen. *[SN SU.3.3.1; BY HSU3/4.3.1.7; source: point:2:plant-parts]*
- Woher unsere Lebensmittel kommen — Die Kinder lesen einen Saisonkalender, unterscheiden regionale und weit gereiste Lebensmittel und stellen einen umweltfreundlichen Einkaufskorb zusammen. *[SN SU.3.3.2; BY HSU3/4.3.1.8, HSU3/4.3.1.9, HSU3/4.1.2.4, HSU3/4.1.2.5; NW SU.1.2.k2; source: new]*

**4. Wasser: fest, flüssig, gasförmig** (4 lessons, 12 days). Experimentieren lernen am Wasser: Zustandsformen, Wasserkreislauf und ein selbst geplanter Versuch.

- Eis, Wasser, Wasserdampf (3 days) — Die Kinder beobachten in Versuchen, wie Wasser gefriert, schmilzt, verdunstet und kondensiert, und benutzen die Fachwörter in ihrem Versuchsprotokoll. *[SN SU.3.4.2; BY HSU3/4.3.3.1; NW SU.3.2.k1; source: teacher-led]*
- Der Wasserkreislauf und das Wetter — Die Kinder beschreiben den Kreislauf des Wassers mit den Fachwörtern verdunsten, kondensieren, Niederschlag und versickern und lesen eine Wettervorhersage aus Zeitung oder Internet. *[SN SU.3.4.3, SU.3.4.1; BY HSU3/4.3.3.2; source: point:3:water-cycle]*
- Schwimmen und Sinken: einen Versuch planen — Die Kinder planen einen fairen Versuch zum Schwimmen und Sinken, verändern nur eine Sache (Stoff oder Form), schreiben ein Versuchsprotokoll und ziehen eine Schlussfolgerung. *[SN SU.3.4.4, SU.3.6.1; NW SU.3.2.k5; source: point:3:investigation]*
- Wasser ist kostbar: schützen und sparen — Die Kinder erklären, warum Wasser Lebensgrundlage ist, schätzen ihren Wasserverbrauch und beschreiben, was Wasser verschmutzt und wie man es schützt. *[BY HSU3/4.3.3.3, HSU3/4.3.3.4; NW SU.2.1.k1; source: new]*

**5. Magnete und elektrischer Strom** (4 lessons, 12 days). Physikalische Phänomene im Winter: Magnetkraft, Stromkreise, Sicherheit und Energie.

- Magnete: Pole und Kraft — Die Kinder finden Nord- und Südpol eines Magneten, prüfen, ob die Magnetkraft durch Papier, Holz und Wasser wirkt, und messen ihre Reichweite. *[NW SU.3.2.k5; source: teacher-led]*
- Ein Stromkreis: Leiter und Nichtleiter (3 days) — Die Kinder bauen mit Batterie, Kabeln und Lämpchen einen geschlossenen Stromkreis, zeichnen ihn mit Schaltzeichen und prüfen, welche Stoffe den Strom leiten. *[NW SU.3.3.k1; BY HSU3/4.3.2.1, HSU3/4.3.2.2, HSU3/4.3.2.3; source: new]*
- Sicher mit Strom umgehen — Die Kinder erkennen Gefahren im Umgang mit Strom im Haushalt und draußen und begründen die passenden Sicherheitsregeln. *[NW SU.3.3.k2; BY HSU3/4.3.2.4; source: new]*
- Strom erzeugen und Energie sparen — Die Kinder unterscheiden Wind, Sonne und Wasser von Kohle, Erdgas und Erdöl als Energieträger und entwickeln Ideen, wie sie selbst Energie sparen. *[NW SU.3.3.k3, SU.3.3.k4; BY HSU3/4.3.2.5, HSU3/4.3.2.6; source: new]*

**6. Gesund bleiben: Sinne, Erste Hilfe, Grenzen** (4 lessons, 11 days). Gesundheitserziehung in Klasse 3: das Auge, den Körper schützen, erste Hilfe leisten, Grenzen setzen.

- Das Auge — Die Kinder beschriften das Auge, beobachten die Pupille im Hellen und Dunkeln und erklären, wie sie ihre Augen schützen. *[BY HSU3/4.2.1.2; SN SU.3.2.1; source: new]*
- Den Körper schützen: Lärm, Sonne, Drogen — Die Kinder beschreiben, wie Ohren, Augen und Haut vor Lärm und Sonne geschützt werden, und erklären, warum Rauchen, Alkohol und andere Drogen dem Körper schaden. *[SN SU.3.2.2; NW SU.2.1.k1, SU.2.1.k2; source: point:2:healthy-habits-why]*
- Erste Hilfe bei kleinen Verletzungen — Die Kinder versorgen kleine Wunden, kühlen Prellungen, helfen bei Nasenbluten und setzen einen Notruf mit den W-Fragen ab. *[BY HSU3/4.2.1.5; source: teacher-led]*
- Mein Körper gehört mir: Gefühle und Grenzen — Die Kinder achten ihre Gefühle, unterscheiden gute und schlechte Geheimnisse und Berührungen, setzen Grenzen und wissen, wo sie Hilfe finden. *[BY HSU3/4.2.1.1, HSU3/4.2.2.1, HSU3/4.2.2.2; NW SU.2.2.k5; source: new]*

**7. Orientierung: Himmelsrichtungen, Karten und Verkehr** (5 lessons, 13 days). Der Heimatort wird kartiert: Himmelsrichtungen, Karten, der Landkreis und das sichere Fahrrad vor der Radfahrausbildung.

- Himmelsrichtungen und Kompass — Die Kinder bestimmen die Himmelsrichtungen mit Sonnenstand und Kompass und beschreiben Wege im Schulgelände mit Norden, Osten, Süden und Westen. *[NW SU.4.1.k1; BY HSU3/4.5.1.1; SN SU.3.5.1; source: point:2:cardinal-directions]*
- Vom Modell zur Karte: Legende und Maßstab — Die Kinder bauen ein Modell des Klassenzimmers, zeichnen daraus eine Karte mit Legende und lesen eine Ortskarte mit Kartenzeichen und Maßstab. *[NW SU.4.1.k2; BY HSU3/4.5.1.2, HSU3/4.5.1.3; SN SU.3.5.2; source: new]*
- Unser Ort im Landkreis, Land und in Europa — Die Kinder zeigen ihren Wohnort auf Karten des Landkreises, des Bundeslandes und Deutschlands und ordnen Deutschland in Europa und die Welt ein. *[NW SU.4.1.k3; BY HSU3/4.5.1.4; SN SU.3.5.3; source: point:3:continents-oceans]*
- Das verkehrssichere Fahrrad — Die Kinder prüfen ein Fahrrad auf Verkehrssicherheit (Bremsen, Licht, Klingel, Reflektoren), kennen die Verkehrszeichen für Radfahrer und üben im Schonraum. *[SN SU.3.5.4; BY HSU3/4.5.3.4; NW SU.4.3.k3; source: point:2:road-signs]*
- Gefahren im Verkehr vorausdenken — Die Kinder erkennen gefährliche Verkehrssituationen wie den toten Winkel, denken das Verhalten anderer voraus und vergleichen Verkehrsmittel nach Sicherheit und Umwelt. *[BY HSU3/4.5.3.3, HSU3/4.5.3.5, HSU3/4.5.3.6; NW SU.4.3.k2; source: new]*

**8. Früher und heute: Zeit und Geschichte** (4 lessons, 11 days). Geschichte wird greifbar: Zeiträume, die Steinzeit, Spuren der Vergangenheit im eigenen Ort und Erfindungen.

- Zeitleiste: Jahr, Jahrzehnt, Jahrhundert — Die Kinder legen eine Zeitleiste über hundert Jahre an, tragen Ereignisse aus ihrer Familie ein und benutzen die Begriffe Jahrzehnt und Jahrhundert. *[NW SU.6.1.k1, SU.6.1.k3; BY HSU3/4.4.1.1; source: new]*
- Leben in der Steinzeit — Die Kinder vergleichen Wohnen, Essen, Werkzeug und Kleidung in der Steinzeit mit heute und erklären, wie die Menschen sesshaft wurden. *[NW SU.6.2.k1, SU.6.1.k4, SU.6.2.k2; source: new]*
- Spuren der Vergangenheit in unserem Ort — Die Kinder untersuchen alte Gebäude, Fotos und Gegenstände als Quellen, besuchen ein Museum und unterscheiden, was eine Sage erfindet und was Quellen belegen. *[BY HSU3/4.4.1.2, HSU3/4.4.2.1, HSU3/4.4.2.2, HSU3/4.4.2.3, HSU3/4.4.3.1, HSU3/4.4.3.2; SN SU.3.1.2; NW SU.6.3.k1, SU.6.3.k2; source: teacher-led]*
- Erfindungen verändern den Alltag — Die Kinder ordnen die Entwicklung eines Alltagsgegenstands wie Fahrrad oder Waschmaschine und erklären, welches Prinzip die Arbeit erleichtert und wie Werkzeuge und Maschinen das Leben verändert haben. *[BY HSU3/4.6.1.1, HSU3/4.4.2.4, HSU3/4.6.1.2, HSU3/4.5.3.2; NW SU.5.2.k2; source: new]*

## Curriculum coverage

| Land | Lines 1/2 | cited in Klasse 1-2 | Lines 3/4 (Sachsen: 3) | cited in Klasse 3 | left to Klasse 4, with reason |
|---|---|---|---|---|---|
| NRW (Lehrplan Sachunterricht 2021) | 39 | 39 | 59 | 37 | 22 |
| Bayern (LehrplanPLUS HSU) | 59 | 59 | 75 | 54 | 21 |
| Sachsen (Lehrplan Sachunterricht) | 23 | 23 | 17 | 17 | 0 |

Every line of the 1/2 band of all three Länder is taught in Klasse 1 or 2. Every Sachsen line of Klasse 3 is taught in Klasse 3. The 3/4 lines of NRW and Bayern that Klasse 3 does not teach belong to the second year of the double grade and are named in `notCovered` of Klasse 3 with the reason:

- Klasse 4: Sexualerziehung (Pubertät, Zeugung und Geburt, Verhütung, Vielfalt) wird in der Regel in Klasse 4 mit Elternabend unterrichtet; Klasse 3 behandelt Körpergrenzen und Schutz. (NW SU.1.3.k4, NW SU.2.2.k2, NW SU.2.2.k3, NW SU.2.2.k4, BY HSU3/4.2.1.3, BY HSU3/4.2.1.4)
- Klasse 4: Bau und Funktionen des Körpers (Blutkreislauf, Verdauung, Atmung als Stoffkreislauf) bauen auf der Sinneslehre von Klasse 3 auf. (NW SU.2.2.k1, NW SU.3.2.k2)
- Klasse 4: Verbrennung und Löschmethoden im Versuch setzen die Stoffkunde voraus; Klasse 2 behandelt Brandschutz und Notruf. (NW SU.3.2.k4, BY HSU3/4.3.2.7)
- Klasse 4: Nutzen und Gefahren von Stoffeigenschaften (Lösen fester Stoffe, Verbrennung) folgen auf die Wasserversuche von Klasse 3. (NW SU.3.2.k3)
- Klasse 4: Brückenbau, Stabilität und Balancegeräte sind das Bauprojekt der Jahrgangsstufe 4; Klasse 2 baut Türme und Fahrzeuge. (NW SU.5.1.k1, NW SU.5.1.k2, BY HSU3/4.6.2.1, BY HSU3/4.6.2.2, BY HSU3/4.6.2.3, BY HSU3/4.6.2.4, BY HSU3/4.6.2.5, BY HSU3/4.6.2.6)
- Klasse 4: EVA-Prinzip, Programmieren und die Bewertung digitaler Entwicklungen gehören zur Medienkompetenz am Ende der Grundschule. (NW SU.5.1.k3, NW SU.5.1.k4, NW SU.5.2.k3)
- Klasse 4: Lebensweisen in anderen Räumen, Interessen an der Raumgestaltung und Raumschutz folgen auf die Karten des Heimatorts in Klasse 3. (NW SU.4.2.k1, NW SU.4.2.k2, NW SU.4.2.k3, BY HSU3/4.5.2.1, BY HSU3/4.5.2.2, BY HSU3/4.5.2.3, BY HSU3/4.5.2.4)
- Klasse 4: Gründe der Mobilität, Verkehr und Umwelt in der Region und das digitale Orientieren im ÖPNV gehören zur Radfahrausbildung und zum Raum Region. (NW SU.4.3.k1, BY HSU3/4.5.3.1, BY HSU3/4.5.3.7)
- Klasse 4: Vorurteile, Stereotype und Rollenklischees werden mit der Pubertät und der Berufswelt im vierten Schuljahr bearbeitet. (NW SU.1.3.k3, BY HSU3/4.1.1.7)
- Klasse 4: Werbung, Standort der Ware und Massenproduktion vertiefen die Konsumbildung aus Klasse 2 und 3 (Taschengeld, regionale Lebensmittel). (BY HSU3/4.1.2.3, BY HSU3/4.6.1.4)
- Klasse 4: Historische Ereignisse im Kontext (Mittelalter, Herrschaftsformen) und Zukunftsentwürfe im Rollenspiel folgen auf Steinzeit und Ortsgeschichte. (NW SU.6.1.k2, NW SU.6.2.k3)
- Klasse 4: Schönheitsideale, Körperbilder und Freizeitangebote der erweiterten Umgebung gehören zu Pubertät und Selbstbild im vierten Schuljahr. (BY HSU3/4.2.2.3, BY HSU3/4.2.2.4)
- Klasse 4: Der Vergleich Wolf und Hund folgt auf die Haustierpflege von Klasse 1 und den Wald von Klasse 3. (BY HSU3/4.3.1.6)
- Klasse 4: Berufe mit Blick auf Gender und Arbeitsorganisation folgen auf die Berufe im Ort von Klasse 2. (NW SU.5.3.k2)
- Klasse 4: Aufbau und Funktion technischer Geräte werden mit dem Stromkreis-Wissen aus Klasse 3 in Klasse 4 untersucht. (NW SU.5.2.k1)

The German topics the brief expects, all in the design: Verkehrserziehung und Schulweg (K1, K2 Roller, K3 Fahrrad), Feuerwehr und Notruf 112 (K2), Wald (K3), Wasser (K2, K3), Luft (K2), Strom (K3), Magnetismus (K2, K3), Jahreszeiten und Wetter (K1, K2), Pflanzen und Tiere der Heimat (K1 Herbst/Frühling/Bauernhof, K2 Wiese und Hecke, K3 Wald), Körper und Gesundheit (K1, K3), Ernährung (K1, K3 Getreide), Zähne (K1), Familie und Zusammenleben (K1, K2), Kinderrechte (K3), Heimatort und Karte/Plan (K2, K3), früher und heute (K1, K3), Berufe (K2), Müll und Umwelt (K2), Medien (K2, K3).

## Worksheet types

Of 103 lessons, 35 stand on a teaching point that already has a published German page (source `point:`), 14 of them with an exact fit. 51 lessons are `new` (a new page) and 17 `teacher-led` (an experiment or Unterrichtsgang with a recording sheet).

### Reused as they are: 85 types published in German

K-344 Mein Gesicht: Beschrifte die Teile · K-319 Gefühle erkennen: Gesicht und Wort verbinden · K-331 Wie fühlst du dich? Kreise das Gesicht ein · K-333 Angenehm oder unangenehm? Gesichter sortieren · K-335 Wie fühle ich mich heute? · K-369 Verkehrserziehung: Was zeigt die Ampel? · K-373 Verkehrserziehung: Ampeln ausmalen · K-374 Sicher über die Straße gehen: Schritt für Schritt · G1-384 Verkehrszeichen und ihre Bedeutung für Kinder · G1-376 Teile der Pflanze · K-202 Obst und Gemüse · G2-363 Welche Teile der Pflanze essen wir? · K-341 Der Baum in den vier Jahreszeiten · K-338 Welche Jahreszeit ist das? · K-339 Jahreszeitenuhr: Was kommt als Nächstes? · G1-356 Der Körper: Wörter schreiben · K-354 Der Körper · G1-357 Die fünf Sinne: nach Sinn sortieren · G1-358 Die fünf Sinne: Welcher Sinn? · G1-360 Sinnesorgane beschriften · K-355 Die fünf Sinne · G1-361 Die fünf Sinne: Ich höre ... · K-203 Gesunde und ungesunde Lebensmittel · G1-403 Zähneputzen: vorher, beim Putzen oder danach? · G1-404 Keime stoppen: Was hilft? · K-382 Richtig Hände waschen · G1-405 Wochenplan für gesunde Gewohnheiten zum Abhaken · K-208 Tag und Nacht · K-322 Die vier Jahreszeiten: Bilder zuordnen · G2-364 Teile der Pflanze und ihre Aufgaben · G1-388 Vom Samen zur Pflanze · K-376 Was Pflanzen zum Wachsen brauchen · K-204 Haustiere und Wildtiere · K-209 Bauernhof- und Wildtiere · K-383 Tierwohnungen: Nest, Bau und Biberburg · K-205 Tierkinder · G1-385 Generationen in der Familie: von Alt nach Jung · G1-386 Stammbaum ausfüllen: Namen mit Hinweisen eintragen · G1-387 Stammbaum-Vorlage für Kinder zum Ausfüllen · G2-362 Verwandtschaft in der Familie: Rätsel · K-212 Wünsche und Bedürfnisse · K-377 Vogelperspektive: von der Seite und von oben · G1-528 Schatzsuche: Folge den Schritten · G1-529 Beschreibe den Weg · K-210 Fahrzeuge zu Land, zu Wasser und in der Luft · K-206 Was kann fliegen? · G1-399 Schwimmen und Sinken: Versuch mit Vermutung · K-365 Wettersymbole: Ist es kalt, warm oder heiß? · K-364 Wetter beobachten: meine Woche · K-356 Wettersymbole · G1-362 Wettersymbole: Wetterwörter schreiben · G1-363 Wettersymbole: Wetterbericht lesen · K-213 Berufe und ihre Werkzeuge · G2-368 Warum gibt es Tag und Nacht? · G1-378 Sonne, Erde und Mond · K-057 Welcher Schatten passt? · G1-364 Mülltrennung: Woraus ist es gemacht? · G2-348 Mülltrennung: Was passt nicht dazu? · K-214 Natürlich und von Menschen gemacht · K-357 Mülltrennung · K-366 Mülltrennung: Welche Tonne? · K-367 Mülltrennung: Tonnen ausmalen · G1-365 Mülltrennung: Das trenne ich zu Hause · G1-398 Lebensräume der Tiere: Wald, Wiese, Teich und Meer · G1-406 Lebensraum: Welches Tier lebt hier nicht? · G1-407 Was brauchen Tiere? Nahrung und ein Zuhause · G1-202 Wo leben die Tiere? · G1-206 Was fressen die Tiere? · G2-380 Angepasst an den Lebensraum: Welches Tier ist es? · G2-381 Forscherblatt: Lebensraum Teich · G3-393 Schmetterling und Frosch: Entwicklung im Vergleich · G1-389 Vom Laich zum Frosch: ausschneiden und kleben · G3-385 Wasserkreislauf beschriften · G3-400 Versuchsprotokoll: Schwimmen und Sinken · G2-382 Schwimmt Knete? Versuch mit Knetkugel und Knetboot · G2-383 Schwimmen und Sinken: Richtig oder falsch? · G1-408 Schwer oder leicht? Schwimmen und Sinken an der Balkenwaage · G2-379 Hygiene und Gesundheit: Warum machen wir das? · G2-369 Himmelsrichtungen: die Windrose ergänzen · G2-371 Himmelsrichtungen auf der Karte · G1-379 Kartenzeichen und Legende lesen · G3-396 Kontinente und Ozeane · G2-370 Die Kontinente beschriften · G2-360 Verkehrserziehung: Gefahr-, Verbots- und Gebotszeichen · G2-361 Verkehrszeichen-Quiz für die Grundschule

### Unfit as they are: 2

- G1-207 Die vier Lebensmittelgruppen: the US four food groups; German schools teach the DGE Ernährungskreis. Replaced by a new German type (lessons de-su-1-018).
- G1-650 Fire Safety and Calling 911: calls 911; the German emergency number is 112 (Feuerwehr) / 110 (Polizei). Replaced by a new German type (lessons de-su-2-013, de-su-2-015, de-su-3-023).

### To make German: 55 types

German strings already exist and only need publishing (3): K-565 Gefühlsthermometer · G1-530 Zeichne deine eigene Karte · K-563 Das Zimmer von oben

English only (52); size S = German strings only, M = strings + German pictures or word bank, L = content rebuilt for Germany:

| Type | Title | Size | Lessons |
|---|---|---|---|
| K-715 | Family Traditions | L | de-su-1-023, de-su-3-003 |
| G1-667 | Jobs and Earning Money | L | de-su-2-003 |
| G1-668 | Saving for a Goal | L | de-su-2-003 |
| G2-607 | Ad Detective | L | de-su-2-004, de-su-3-004 |
| G1-659 | City, Suburb and Small Town | L | de-su-2-006 |
| G3-607 | Our Home Fire Escape Plan | L | de-su-2-014 |
| G2-620 | Winter Traditions Families May Keep | L | de-su-3-003 |
| G3-627 | Resources at the Bakery | L | de-su-3-010 |
| G2-621 | Where Does It Come From? | L | de-su-3-012 |
| G3-611 | Saying No and Walking Away | L | de-su-3-024 |
| G3-626 | Life Then and Now | L | de-su-3-031 |
| G1-656 | Clues in an Old Postcard | L | de-su-3-032 |
| K-712 | Our Class Rules | M | de-su-1-003 |
| K-710 | My Space Bubble: Ask First | M | de-su-1-016 |
| K-707 | Trusted Grown-Ups | M | de-su-1-016 |
| G1-651 | Say No, Go Away, Tell | M | de-su-1-016 |
| K-716 | Long Ago and Today | M | de-su-1-025 |
| G1-658 | School and Play Long Ago and Today | M | de-su-1-025 |
| K-714 | Many Kinds of Families | M | de-su-2-001 |
| K-690 | Ready for the Weather | M | de-su-2-012 |
| G1-644 | Ask a Grown-Up First | M | de-su-2-024 |
| G1-661 | Caring for Our Park | M | de-su-2-028 |
| G2-627 | Tools and Skills for the Job | M | de-su-2-033 |
| G3-622 | Ways to Decide | M | de-su-3-002 |
| G3-629 | Deciding Together | M | de-su-3-002 |
| G3-604 | Sleep, Screens and Play | M | de-su-3-004 |
| G2-589 | Where Is Water on Earth? | M | de-su-3-016 |
| G3-609 | Big Feelings: Name It, Calm It | M | de-su-3-024 |
| G3-615 | Using a Map Scale | M | de-su-3-026 |
| G3-616 | Our Community Grid Map | M | de-su-3-026 |
| G3-625 | A Double Timeline | M | de-su-3-030 |
| G2-625 | Questions About an Old Photograph | M | de-su-3-032 |
| G3-624 | Primary or Secondary? | M | de-su-3-032 |
| K-726 | Our Class Vote | S | de-su-1-004, de-su-3-002 |
| K-713 | Taking Turns and Sharing | S | de-su-1-004 |
| K-706 | Sleep and Play Help Me Grow | S | de-su-1-020 |
| G1-657 | Ask Someone Older | S | de-su-1-025 |
| K-702 | My Bean Seed Journal | S | de-su-1-029 |
| G2-599 | Do Plants Need Light and Water? | S | de-su-1-030 |
| K-688 | Wind Watch | S | de-su-2-010 |
| G1-630 | Does Light Go Through? | S | de-su-2-018 |
| G1-631 | Mirrors Bounce Light | S | de-su-2-018 |
| G1-632 | Shadows Near and Far | S | de-su-2-019 |
| G1-634 | My Shadow Through the Day | S | de-su-2-019 |
| G3-585 | What Do Magnets Pull? | S | de-su-2-020, de-su-3-017 |
| G2-600 | Seeds on the Move | S | de-su-2-032 |
| K-695 | A Harder Push, a Farther Roll | S | de-su-2-035 |
| K-697 | Make the Ball Hit the Cup | S | de-su-2-035 |
| G2-602 | Schoolyard Survey | S | de-su-3-007 |
| G2-596 | Melt It, Freeze It Back | S | de-su-3-013 |
| G2-595 | Where Does Ice Melt Fastest? | S | de-su-3-013 |
| G3-586 | Magnet Force from a Distance | S | de-su-3-017 |

Sizes: 19 S, 21 M, 12 L. Several L types are better replaced by the new German type of the same lesson than rebuilt (the US four food groups, 911, dollars, US holidays); the batch estimate below counts them once, as new types.

### New types: 74

| New type | Lessons that use it |
|---|---|
| Steckbrief „Das bin ich“ | de-su-1-001 Ich bin ich: Das macht mich besonders |
| Klassenregeln (Bildregeln + Ampel) | de-su-1-003 Unsere Klassenregeln |
| Abstimmen und Streitbrücke | de-su-1-004 Abstimmen und Streit fair lösen |
| Sichere und gefährliche Stellen an der Straße | de-su-1-006 Sicher über die Straße: Zebrastreifen und Lücken |
| Sichtbar im Dunkeln | de-su-1-007 Sehen und gesehen werden |
| Meine Schulwegkarte | de-su-1-008 Mein Schulweg: Zeichen und gefährliche Stellen |
| Baum beschriften, Laub- oder Nadelbaum | de-su-1-009 Der Baum: Wurzel, Stamm und Krone |
| Bildbestimmungskarte (Bäume, Frühblüher, Wiesenpflanzen) | de-su-1-010 Laubbäume an ihren Blättern erkennen; de-su-1-027 Frühblüher erkennen; de-su-2-029 Pflanzen der Wiese bestimmen |
| Erntekalender Obst und Gemüse | de-su-1-011 Obst und Gemüse: Was im Herbst reif ist |
| Tiere im Winter (Zugvogel, Winterruhe, Vorrat) | de-su-1-012 Wie Bäume und Tiere sich auf den Winter vorbereiten |
| Laufzettel für Stationen und Parcours | de-su-1-015 Sinne erforschen: tasten, riechen, hören, schmecken; de-su-2-008 Mit dem Roller durch den Parcours |
| Ja-Gefühl, Nein-Gefühl: Grenzen und Vertrauenspersonen | de-su-1-016 Mein Körper gehört mir: Nein sagen; de-su-3-024 Mein Körper gehört mir: Gefühle und Grenzen |
| Pausenbrot und Brotdose packen | de-su-1-017 Ein gesundes Frühstück und Pausenbrot |
| Der Ernährungskreis | de-su-1-018 Der Ernährungskreis |
| Zähneputzen nach KAI | de-su-1-019 Zähne putzen mit KAI |
| Wochenplan fit und ausgeruht | de-su-1-020 Bewegung, Schlaf und Freizeit |
| Mein Tagesablauf (Leiste) | de-su-1-021 Mein Tag: morgens, mittags, abends |
| Jahreskreis: Monate, Wochentage, Geburtstage | de-su-1-022 Woche, Monat, Jahr: der Jahreskreis |
| Festekalender im Jahreslauf | de-su-1-023 Feste im Jahreslauf; de-su-3-003 Feste und Bräuche verschiedener Kulturen |
| Zeitleiste (eigenes Leben, 100 Jahre) | de-su-1-024 Meine Zeitleiste: von der Geburt bis heute; de-su-3-030 Zeitleiste: Jahr, Jahrzehnt, Jahrhundert |
| Früher und heute: Bildpaare und Interviewbogen | de-su-1-025 Spielzeug früher und heute |
| Wahr oder erfunden? | de-su-1-026 Wahr oder erfunden? Sachbuch und Märchen |
| Beobachtungstagebuch (Keimung) | de-su-1-029 Bohnen keimen lassen und beobachten |
| Versuchsprotokoll: vermuten, beobachten, Ergebnis | de-su-1-030 Säen und pflegen: Was Pflanzen zum Wachsen brauchen; de-su-2-009 Luft ist nicht nichts; de-su-2-018 Licht geht durch – oder nicht; de-su-2-020 Was zieht der Magnet an?; de-su-2-021 Wasser ist flüssig; de-su-3-013 Eis, Wasser, Wasserdampf; de-su-3-017 Magnete: Pole und Kraft |
| Pflegeplan für ein Haustier | de-su-1-031 Haustiere richtig pflegen |
| Körpersprache von Hund und Katze | de-su-1-032 Hund und Katze verstehen |
| Was uns die Tiere geben | de-su-1-034 Was uns die Tiere geben |
| Einkaufen mit Taschengeld (Euro) | de-su-2-003 Einkaufen mit Taschengeld |
| Werbedetektiv und Medientagebuch | de-su-2-004 Werbung und Medien in meinem Alltag |
| Grundriss zeichnen | de-su-2-005 Von oben gesehen: Pläne lesen und zeichnen |
| Stadt oder Dorf: unser Wohnort | de-su-2-006 Unser Wohnort: Stadt oder Land? |
| An der Haltestelle und im Bus | de-su-2-007 Unterwegs zu Fuß, mit Bus und Bahn |
| Windbeobachtung | de-su-2-010 Wind ist bewegte Luft |
| Richtig handeln bei Gewitter, Hitze, Glätte | de-su-2-012 Bei Gewitter, Hitze und Glätte richtig handeln |
| Feuer: nützlich und gefährlich | de-su-2-013 Feuer: nützlich und gefährlich |
| Brandschutz-Suchkarte und Alarmplan | de-su-2-014 Brandschutz in unserer Schule |
| Notruf 112 mit den W-Fragen | de-su-2-015 Notruf 112 und erste Hilfe; de-su-3-023 Erste Hilfe bei kleinen Verletzungen |
| Berufe und Arbeitsfelder, Interviewbogen | de-su-2-016 Berufe in unserem Ort |
| Lichtquellen sortieren | de-su-2-017 Die Sonne: Licht, Wärme, Tag und Nacht |
| Schatten: Lampe, Ding, Schatten | de-su-2-019 Wie ein Schatten entsteht |
| Löseversuch | de-su-2-022 Was löst sich in Wasser? |
| Gefahrensymbole und gefährliche Flüssigkeiten | de-su-2-024 Vorsicht: gefährliche Flüssigkeiten |
| Müll vermeiden (Pausenbrot ohne Müll) | de-su-2-026 Müll vermeiden und wiederverwenden |
| Energiedetektive: Strom und Wasser sparen | de-su-2-027 Wasser und Strom sparen |
| Schulhof erkunden: nutzen und schützen | de-su-2-028 Unser Schulhof: nutzen und schützen |
| Tiere heimischer Lebensräume (Wiese, Hecke, Wald, Teich) | de-su-2-030 Tiere in Wiese und Hecke |
| Nahrungskette und Nahrungsnetz | de-su-2-031 Wer frisst wen? Nahrungsketten; de-su-3-006 Nahrungsnetz im Wald und der Mensch |
| Wie Samen reisen | de-su-2-032 Wie Pflanzen sich ausbreiten |
| Werkzeuge und ihre Sicherheitsregeln | de-su-2-033 Werkzeuge sicher benutzen |
| Bau- und Testprotokoll (Turm, Fahrzeug) | de-su-2-034 Ein Turm, der stehen bleibt; de-su-2-035 Fahrzeuge bauen, die rollen |
| Bauanleitung und Modellzeichnung | de-su-2-036 Nach Plan bauen: Modellzeichnung und Bauwerke |
| Kinderrechte | de-su-3-001 Kinder haben Rechte |
| Wahl in der Klasse, Entscheiden in der Gemeinde | de-su-3-002 Wählen und mitbestimmen: Klasse und Gemeinde |
| Medien-Check und Bildschirmregeln | de-su-3-004 Medien klug nutzen |
| Die Stockwerke des Waldes | de-su-3-005 Die Stockwerke des Waldes |
| Messkarte für Lebensräume | de-su-3-007 Lebensräume vergleichen: Wald, Wiese und Teich |
| Getreidearten und Getreidepflanze | de-su-3-009 Getreidearten erkennen |
| Vom Korn zum Brot | de-su-3-010 Vom Korn zum Brot |
| Die Kartoffelpflanze | de-su-3-011 Die Kartoffel: Anbau und Verwendung |
| Saisonkalender und regionaler Einkauf | de-su-3-012 Woher unsere Lebensmittel kommen |
| Eine Wettervorhersage lesen | de-su-3-014 Der Wasserkreislauf und das Wetter |
| Wasser schützen und sparen | de-su-3-016 Wasser ist kostbar: schützen und sparen |
| Stromkreis mit Schaltzeichen, Leiter und Nichtleiter | de-su-3-018 Ein Stromkreis: Leiter und Nichtleiter |
| Suchbild: Gefahren mit Strom | de-su-3-019 Sicher mit Strom umgehen |
| Energieträger: endlich oder unbegrenzt | de-su-3-020 Strom erzeugen und Energie sparen |
| Sinnesorgan beschriften (Auge) | de-su-3-021 Das Auge |
| Den Körper schützen: Lärm, Sonne, Drogen | de-su-3-022 Den Körper schützen: Lärm, Sonne, Drogen |
| Ortskarte: Legende und Maßstab | de-su-3-026 Vom Modell zur Karte: Legende und Maßstab |
| Stufenkarte: Ort, Landkreis, Land, Deutschland, Europa | de-su-3-027 Unser Ort im Landkreis, Land und in Europa |
| Das verkehrssichere Fahrrad | de-su-3-028 Das verkehrssichere Fahrrad |
| Gefahren im Verkehr vorausdenken | de-su-3-029 Gefahren im Verkehr vorausdenken |
| Steinzeit und heute | de-su-3-031 Leben in der Steinzeit |
| Quellenkarte (Ortsgeschichte, Sage oder Quelle) | de-su-3-032 Spuren der Vergangenheit in unserem Ort |
| Erfindungen: Bildfolge eines Alltagsgegenstands | de-su-3-033 Erfindungen verändern den Alltag |

## Size estimate

- New types: **74** (each a German page type with three Stufen, built like the DE-1 to DE-3 literacy batches; 17 of the lessons are teacher-led and need only a recording sheet, which the shared Versuchsprotokoll, Laufzettel and Bauprotokoll types serve).
- Types to make German that are worth it: **43** (3 publish-only, 19 S, 21 M); the 12 L types are not rebuilt because a new German type of the same lesson replaces them.
- Together **117 types**, which is **7 Level-Set batches of about 18 types** (the DE-1 batch built 31 types in one run, DE-2 and DE-3 split into a/b/c): suggested order SU-1 to SU-4 the 74 new types by Klasse (about 18 each, Klasse 1 first), SU-5 to SU-7 the 43 make-German types (strings, German pictures and word banks), with the drawings (trees and leaves, Frühblüher, Wiese, Wald, Getreide, Körpersprache, German traffic and safety signs) made before SU-1 as one picture batch.
- Pictures: the new types need roughly 120 to 160 new library drawings (German trees and leaves, spring flowers, meadow plants, forest animals, grains and the potato plant, safety signs and GHS symbols, German festivals, Stone Age, a German Schulhaus with fire safety signs).

## Can the site carry one German subject Sachunterricht? (measured, no code changed)

**Answer: yes, with one new subject key `sachunterricht` and about ten small edits; nothing structural.** The engine is already subject-generic: units, plans and checks carry `subject` as a plain string, and every page takes its subject label from `ui[`subject_${subject}`]`. What is missing is the key in a few fixed lists, the label, the plan entries, and (the only real piece of work) the standards shown on the pages.

| Where | What must change | Size |
|---|---|---|
| `frontend/lib/units.ts:125` `SUBJECT_ORDER` | add `'sachunterricht'` after `'literacy'` (hub sections and plan order) | 1 line |
| `frontend/content/units/ui.de.json` | add `"subject_sachunterricht": "Sachunterricht"`; widen `hubMetaTitle` (today "Mathe und Deutsch, Klasse 1–3") to name Sachunterricht. Read by UnitsHub, UnitPage, UnitPlanPage, AssessmentsHub, CurriculumPage, my-teaching-page.ts and topic-teaching.ts with no further change. The other ten `ui.<loc>.json` need no key (the subject exists only in German) | 2 lines |
| `frontend/content/units/defs/de.json` `plans` | three plans `plan-1-sachunterricht` … `plan-3-sachunterricht`, slugs `stoffverteilung-sachunterricht-klasse-1/2/3`, titles "Sachunterricht Klasse N: Stoffverteilung für {weeks} Wochen" (same shape as `plan-1-math`) | data, written with the units |
| `scripts/units/pacing.js:41` `SUBJECT_SESSIONS` | `sachunterricht: 3` (the plan pages compute weeks from sessions a week) | 1 line |
| `scripts/units/assemble.js:26` `CONTENT_AREAS` | add `'sachunterricht'` so the three-day experiment lessons get their third session (`investigateDays`) | 1 line |
| `scripts/units/gates.js:115` (P9) | the same subject list, so a three-day Sachunterricht lesson is allowed | 1 line |
| `scripts/units/assemble.js` `lessonStandards` + `REGISTRY_OF` | **the one real change.** A lesson shows the crosswalk rows of its teaching point in the national registry `de`, which holds only KMK Deutsch and Mathematik; a Sachunterricht lesson would show no curriculum line at all. Two ways: (a) let assemble read the lesson's own `cites` (NRW, Bayern, Sachsen lines) from the Länder registries `de-nw`, `de-by`, `de-sn` for this subject, shown with the existing `shown()` helper (about 20 lines); or (b) add the cited Länder rows to the crosswalk of the points in `curricula/de/crosswalk-authored.json`. (a) is smaller and keeps the design as the single source; the design already stores the cites in that shape | ~20 lines |
| `scripts/units/year-map.js:79` | loops over `['math', 'literacy']` only; add `'sachunterricht'` for the year map (or leave the year map to the two subjects it was built for) | 1 line, optional |
| `scripts/units/coverage.js` | works unchanged: for subjects other than math/literacy it reads `pacing.teachingWeeks` from `design.de.sachunterricht.json` | none |
| `scripts/units/year/check-design.js` | **done in this step**: subject `sachunterricht` checks every cite against the three Länder registries (gate D3) and that every 1/2 line and every Klasse 3 line is taught or named in `notCovered` (new gate D10); 16 poisons, all caught; the other designs unchanged (de/en/sv math and literacy, en science/social/health give the same result as before) | done |
| Year checks (`scripts/assessments/`, `frontend/content/assessments/`) | not touched here (another agent's area). They take the subject from the unit definitions; `scripts/assessments/gates.js` treats only `literacy` as a writing subject, which is right for Sachunterricht | none expected |

Not needed: a new route, a new component, a database change, or anything in the other ten languages. The English `science`, `social` and `health` keys stay English-only; German keeps one key so the hub shows one section "Sachunterricht" instead of the three English content areas (the German labels `subject_science` / `subject_social` / `subject_health` in `ui.de.json` are unused leftovers and can stay).

