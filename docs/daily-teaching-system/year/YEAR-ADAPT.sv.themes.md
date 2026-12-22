# YEAR-ADAPT: förskolans teman (sv, grade P, ages 3-5)

Batch sv-p-themes, 2026-12-22. List: `frontend/content/units/lists/sv-forskola-teman.json` (36 units, one plan `plans.P`). Built from Lpfö 18 (all 46 LPFO lines), the German pattern (`YEAR-ADAPT.de.kita-themen.md`) and about 800 Swedish sheet pictures that were looked at one by one. Written in Swedish from the start; no unit is a translation.

**Each lesson carries** `title`, `goal` (what the child does), `lines` (the Lpfö lines of its teaching point, from the crosswalk), `activity` (one line for the teacher: play, talk, song or movement before any sheet), `pages` (exact slugs, each used once in the year). The units builder writes `routine`, the five day lines per week and `check` from `goal` + `activity`; `why` on a unit is for the unit's intro.

**Slug:** `<tema>-forskola`. Teachers search for «tema … förskola» / «… i förskolan»; it also keeps the pages apart from the `-forskoleklass` units.

## Counts

| | bar | this year |
|---|---|---|
| Lessons, P theme | 164 | **234** in 36 units, 40 weeks (de 197, en 204) |
| existing pages | | 184 lessons, 231 different pages of 100 types |
| sibling (type exists in de/en) | | 31 lessons on 29 types |
| NEEDS | at most 25 | 19 |

With only the existing pages 184 lessons can be built at once, above the bar. Two units have fewer than the four lessons the assembler asks for until their new pages exist: Samernas nationaldag 3 of 4 (needs `sv-theme-8`) and Vi är rädda om naturen 3 of 6 (needs `sv-theme-1`, K-782 or K-823).

## Choices

- **Pacing.** 40 weeks from inskolningen in August to midsommar; four units run two weeks (välkommen, höstskogen, vinter och snö, sommar). A 36-week year drops up to four one-week units that are not tied to a date (Husdjur, Rymden, Bygg, Vid dammen). No unit builds on an earlier one, so a förskola can start in any month.
- **Dates that move.** Fettisdagen (February to early March), påsk (22 March to 25 April) and sportlov (weeks 7-10 by region) move; the unit text says so. Spring comes in March in Skåne and in May in Norrbotten: Vårtecken, Vi sår och odlar and kosläppet are written for "när det händer hos er".
- **Few sheets, one action.** Five to seven activities a week, each with one sheet or one booklet. Colour-by-number and dot-to-dot appear 5 + 1 times and are marked "för de äldsta". No letter of the week, no number writing, no weekly tracing drills: that is förskoleklass work.
- **Teacher reads, child points.** Sheets whose instruction asks for 1-2-3 in boxes (K-978, K-102, K-807, K-086, K-968, K-382, K-969) are used as talking pictures: the child points, the adult writes. The builder should say so in the routine.
- **A bilderbok nearly every week** (`smabocker-k629` + the talk page `k631`): 47 booklets of our own, each once. No text of another author is used; songs are named by title only (traditional).
- **Everyone is in it.** Families of all kinds, two homes, hijab, wheelchair and rollator, signs, home languages; lucia and clothes for any child; festivals asked of the families, never guessed.
- **Samernas nationaldag** uses only what samer.se and sametinget.se say: the day, the flag, three greetings, the reindeer year. No costume, kåta craft or invented jojk. The reindeer colouring sheet was rejected because it has a Christmas tree.
- **Halloween lightly:** one pumpkin in the light-and-dark week. **Förskolan is not confessional:** the advent, jul and påsk units describe customs, no worship.
- **Safety is one rule each:** svamp (titta, visa en vuxen, smaka inte), brasa (stå utanför ringen), vatten (alltid en vuxen, flytväst), vilse (stanna vid ett träd), reflex.
- **Rejected after looking:** K-751 (six read lines), K-932 (school staff), K-712 (whiteboard classroom), K-104 beyond one page, K-044 påsk (a cross), 4 juli and thanksgiving cards, K-445 (writing numbers), thin line strips K-236/244-246/385/386, K-357/K-366 (five bins).

## The units in order

### 1. Välkommen till förskolan — `svp-valkommen` (8 aktiviteter, 2 v, August)

Inskolningen: trygghet först. Sidorna visar rummet, dagen och kroken; ingen sida kräver att barnet redan kan något.

- Språk: Mina leksaker — `K:read-picture-book` — K-629 K-631
- Språk: Vad finns i vårt rum? — `K:word-picture-match` — K-324
- Matematik: Hur många är vi i dag? — `P:how-many-are-we` — **NEEDS sv-theme-17**
- Natur, samhälle, jag och vi: Min krok i hallen — `P:my-coat-hook` — **NEEDS sv-theme-9**
- Natur, samhälle, jag och vi: Så ser dagen ut — `K:my-day` — **sibling** K-886
- Natur, samhälle, jag och vi: Allt har sin plats — `K:put-materials-back` — **sibling** K-871
- Rörelse, bygg och skapande: Rita en nalle — `K:how-to-draw` — K-402
- Rörelse, bygg och skapande: Rör oss i samlingen — `K:move-and-count` — K-088

### 2. Jag är jag — `svp-jag-ar-jag` (6 aktiviteter, 1 v, September)

Efter inskolningen: jaget, kroppen och det egna ordet. Integriteten kommer tidigt och utan skrämsel.

- Språk: Kan du flyga som en fågel? — `K:read-picture-book` — K-629 K-631
- Språk: Kroppens delar — `K:word-picture-match` — K-324
- Matematik: Stor och liten — `K:compare-size-extremes` — K-032
- Natur, samhälle, jag och vi: Det här kan jag — `K:i-can` — **sibling** K-705
- Natur, samhälle, jag och vi: Min kropp är min — `K:space-bubble` — K-710
- Rörelse, bygg och skapande: Rörelsekort för alla väder — `K:move-in-all-weathers` — K-101

### 3. Känslor och kompisar — `svp-kanslor` (7 aktiviteter, 1 v, September)

Gruppen är ny. Här får den ord för det som händer när flera vill samma sak.

- Språk: Åska! Katten är rädd — `K:read-picture-book` — K-629 K-631
- Språk: Hur ser glad ut? — `K:word-picture-match` — K-324
- Matematik: Lika som bär — `K:same-different-visual` — K-058
- Natur, samhälle, jag och vi: När känslan blir stor — `K:calm-down` — K-708
- Natur, samhälle, jag och vi: Vi delar och turas om — `K:take-turns-share` — K-713
- Natur, samhälle, jag och vi: Två kompisar och en leksak — `K:solve-a-toy-problem` — **sibling** K-873
- Rörelse, bygg och skapande: Jag och min vän — `K:me-and-a-friend` — K-750

### 4. Min familj och mitt hem — `svp-familj` (6 aktiviteter, 1 v, September)

Alla slags familjer utan att någon behöver förklara sig: ett hem, två hem, två mammor, familjehem, syskon.

- Språk: Mina två hem — `K:read-picture-book` — K-629 K-631
- Språk: Min lillebror — `K:read-picture-book` — K-629 K-631
- Matematik: Inuti och utanför — `K:position-words` — K-067
- Natur, samhälle, jag och vi: Alla slags familjer — `K:many-kinds-of-families` — K-714
- Natur, samhälle, jag och vi: Så gör vi hemma — `K:family-traditions` — K-978
- Rörelse, bygg och skapande: Dockskåpet — `K:pre-writing-strokes` — K-428

### 5. Äpplen och skörd — `svp-applen-och-skord` (6 aktiviteter, 1 v, September)

Svenska äpplen är mogna i september. Smaka, känn och koka innan någon sida tas fram.

- Språk: Mums, grönsaker! — `K:read-picture-book` — K-629 K-631
- Språk: Frukt i korgen — `K:word-picture-match` — K-324
- Matematik: Skördebordet — `P:harvest-table-count` — **sibling** K-984
- Matematik: Vi kokar äppelmos — `P:kitchen-lab` — **sibling** K-796
- Natur, samhälle, jag och vi: Från åkern till bordet — `K:harvest-festival` — K-964
- Rörelse, bygg och skapande: Måla äpplet — `K:colour-by-number` — K-394

### 6. I höstskogen — `svp-i-hostskogen` (9 aktiviteter, 2 v, October)

Skogen som rum för lek. Allemansrätten i två meningar och en enda svampregel: visa en vuxen.

- Språk: I skogen — `K:read-picture-book` — K-629 K-631
- Språk: Höst vid stugan — `K:picture-talk` — K-083
- Matematik: Lägg mönster med naturens saker — `P:nature-pattern-mat` — **NEEDS sv-theme-14**
- Natur, samhälle, jag och vi: Höstpromenaden — `K:autumn-finds-sort` — K-745
- Natur, samhälle, jag och vi: Titta på svampen och visa en vuxen — `P:mushroom-show-an-adult` — **NEEDS sv-theme-5**
- Natur, samhälle, jag och vi: Får jag göra så i naturen? — `K:right-of-public-access` — K-746
- Natur, samhälle, jag och vi: Skogsbingo — `P:forest-bingo` — **sibling** K-998
- Rörelse, bygg och skapande: Löven faller — `K:pre-writing-strokes` — K-423
- Rörelse, bygg och skapande: Hjälp ekorren till kotten — `K:mazes` — K-405

### 7. Skogens djur på hösten — `svp-skogens-djur` (6 aktiviteter, 1 v, October)

De djur barnen kan möta, och vad de gör just nu: äter, gömmer, bygger bo.

- Språk: Igelkotten bygger bo — `K:read-picture-book` — K-629 K-631
- Språk: Älgen — `K:read-picture-book` — K-629 K-631
- Matematik: Tung eller lätt? — `K:heavy-light` — K-038
- Natur, samhälle, jag och vi: Djuren inför vintern — `K:animals-prepare-for-winter` — K-963
- Rörelse, bygg och skapande: Smyga, skutta, kliva — `K:act-out-verbs` — K-935
- Rörelse, bygg och skapande: Räven i skogen — `K:colour-by-number` — K-393

### 8. Världen hos oss — `svp-varlden-hos-oss` (6 aktiviteter, 1 v, October)

FN-dagen 24 oktober. Vi utgår från språken och maten som finns i gruppen, inte från länder på kartan. Finska, jiddisch, meänkieli, romani chib och samiska är Sveriges nationella minoritetsspråk och får höras den här veckan.

- Språk: En sak, många språk — `K:bilingual-cards` — K-906
- Språk: Noa talar med händerna — `K:read-picture-book` — K-629 K-631
- Matematik: Vi röstar om en bok — `K:class-vote` — K-726
- Natur, samhälle, jag och vi: Mat i våra familjer — `K:food-from-around-the-world` — K-779
- Natur, samhälle, jag och vi: Leksaker och färger är för alla — `K:things-for-everyone` — K-103
- Rörelse, bygg och skapande: Sånger från våra språk — `K:songs-from-around-the-world` — **sibling** K-791

### 9. Mörker, lyktor och reflexer — `svp-morker-och-ljus` (8 aktiviteter, 1 v, November)

Höstlov och Halloween får plats med en pumpa, utan skräck. Reflexen är det viktiga: i mörka kläder syns man på 20-30 meter, med reflex på omkring 125.

- Språk: På himlen — `K:read-picture-book` — K-629 K-631
- Språk: Vad är det som låter? — `K:listening-to-noises` — K-903
- Matematik: Lyktornas mönster — `P:lantern-patterns` — **sibling** K-986
- Natur, samhälle, jag och vi: Ljus, skymning och mörker — `K:light-helps-us-see` — K-898
- Natur, samhälle, jag och vi: Skuggteatern — `K:flashlight-shadows` — K-967
- Natur, samhälle, jag och vi: Jag syns i mörkret — `P:be-seen` — **sibling** K-997
- Natur, samhälle, jag och vi: Vad behöver el? — `K:electricity-detectives` — K-975
- Rörelse, bygg och skapande: Musen och pumpan — `K:mazes` — K-405

### 10. Husdjur — `svp-husdjur` (6 aktiviteter, 1 v, November)

Barnen kan mycket om djur, också den som inte har något eget. Varsamheten är målet.

- Språk: Husdjur — `K:read-picture-book` — K-629 K-631
- Språk: Var är min katt? — `K:read-picture-book` — K-629 K-631
- Matematik: På, under, bredvid — `K:position-words` — K-064
- Natur, samhälle, jag och vi: Vi är försiktiga med djuren — `K:caring-for-animals` — K-971
- Rörelse, bygg och skapande: Rita en katt — `K:how-to-draw` — K-401
- Rörelse, bygg och skapande: Valpen vill ha sin boll — `K:mazes` — K-406

### 11. Alla barns rättigheter — `svp-barnkonventionen` (7 aktiviteter, 1 v, November)

Barnkonventionens dag 20 november. Rättigheterna blir verkliga när barnen får bestämma något på riktigt den veckan.

- Språk: Jag berättar, du skriver — `K:dictate-a-story` — K-907
- Matematik: En till varje barn — `K:one-to-one` — K-012
- Natur, samhälle, jag och vi: Varje barn har rätt till — `K:rights-of-every-child` — **NEEDS sv-theme-2**
- Natur, samhälle, jag och vi: Olika barn behöver olika — `K:helping-others` — K-786
- Natur, samhälle, jag och vi: Barnrådet — `K:children-conference` — **sibling** K-966
- Natur, samhälle, jag och vi: Stora frågor — `K:big-questions` — K-785
- Rörelse, bygg och skapande: Vi hittar på en lek — `K:invent-a-game` — K-100

### 12. Vi bygger och konstruerar — `svp-bygg` (6 aktiviteter, 1 v, November)

Bygget är ett språk. Raset är en del av leken, och där finns glädjen i att lyckas till slut.

- Språk: Kojan — `K:read-picture-book` — K-629 K-631
- Matematik: Runt, fyrkantigt, trekantigt — `K:shape-naming` — K-368
- Matematik: Bygg som på bilden — `P:build-like-the-picture` — **NEEDS sv-theme-13**
- Natur, samhälle, jag och vi: Torn och broar — `K:build-towers-bridges` — K-749
- Natur, samhälle, jag och vi: Jag provar en gång till — `K:keep-trying` — **sibling** K-870
- Rörelse, bygg och skapande: Formhuset — `K:pre-writing-strokes` — K-430

### 13. Advent — `svp-advent` (6 aktiviteter, 1 v, December)

Adventsljusstaken med fyra ljus räknar veckorna. Förskolan berättar om seden; den gör ingen andakt.

- Språk: Var är bullarna? — `K:read-picture-book` — K-629 K-631
- Matematik: Vi tänder ljusen — `P:advent-wreath-count` — **sibling** K-988
- Matematik: Pepparkakor steg för steg — `P:baking-steps` — **sibling** K-987
- Natur, samhälle, jag och vi: Snälla ord och snälla händer — `K:kind-words` — K-709
- Rörelse, bygg och skapande: Bakdag — `K:pre-writing-strokes` — K-429
- Rörelse, bygg och skapande: Två nästan lika paket — `K:spot-the-difference` — K-397

### 14. Lucia — `svp-lucia` (5 aktiviteter, 1 v, December)

Lucia 13 december. Alla får välja: lucia, tärna, stjärngosse, tomte eller pepparkaka, oberoende av kön. Ingen måste stå på scen.

- Språk: Luciatåget — `K:read-picture-book` — K-629 K-631
- Språk: Ramsor i takt — `K:rhyme-and-beat-in-poems` — K-910
- Matematik: Hur många ljus i tåget? — `P:lucia-procession-count` — **NEEDS sv-theme-3**
- Natur, samhälle, jag och vi: Alla får vara lucia — `K:things-for-everyone` — K-103
- Rörelse, bygg och skapande: Vi spelar en ljudsaga — `K:sound-story` — K-084

### 15. Jul och andra vinterfester — `svp-jul-och-hogtider` (5 aktiviteter, 1 v, December)

Alla firar inte jul. Förskolan visar julens seder i Sverige och frågar vad varje familj gör; inget barn får vara ensam företrädare för en högtid.

- Språk: Snart är det jul — `K:read-picture-book` — K-629 K-631
- Språk: Julens ord — `K:word-picture-match` — K-324
- Matematik: Vilken är annorlunda? — `K:same-different-visual` — K-039
- Natur, samhälle, jag och vi: Högtider i våra familjer — `K:festivals-of-the-world` — K-965
- Rörelse, bygg och skapande: Julfest — `K:pre-writing-strokes` — K-429

### 16. Vinter och snö — `svp-vinter-och-sno` (10 aktiviteter, 2 v, January)

Börjar när förskolan öppnar efter nyår; tjugondag Knut är den 13 januari. Där det inte finns snö används is från frysen.

- Språk: Ut i snön — `K:read-picture-book` — K-629 K-631
- Språk: Björnens vinter — `K:read-picture-book` — K-629 K-631
- Språk: Vad ser du i vinterbilden? — `K:picture-talk` — K-083
- Matematik: Vem har gått här? — `P:snow-tracks` — **sibling** K-990
- Matematik: Vid fågelbordet — `P:bird-table-count` — **NEEDS sv-theme-10**
- Matematik: Vi dansar ut granen — `P:tree-coming-down` — **NEEDS sv-theme-4**
- Natur, samhälle, jag och vi: Snön smälter — `K:snow-ice-melt` — K-747
- Natur, samhälle, jag och vi: Varmt och kallt — `K:weather-temperature` — K-211
- Rörelse, bygg och skapande: Pulkan hem till stugan — `K:mazes` — K-405
- Rörelse, bygg och skapande: Snöängel och snöboll — `K:move-in-all-weathers` — K-101

### 17. Klä på dig! — `svp-klader` (6 aktiviteter, 1 v, January)

Hallen på vintern är årets bästa lektion i självständighet. Avsätt tid; målet är att få klara det själv.

- Språk: Mina kläder — `K:read-picture-book` — K-629 K-631
- Matematik: Två och två: stövlar — `P:boot-pairs` — **sibling** K-989
- Matematik: Vilket plagg är annorlunda? — `K:same-different-visual` — K-039
- Natur, samhälle, jag och vi: Först och sedan i hallen — `P:dressing-order` — **sibling** K-991
- Natur, samhälle, jag och vi: Vad behöver jag i dag? — `K:weather-ready` — K-690
- Rörelse, bygg och skapande: En regnig dag — `K:pre-writing-strokes` — K-418

### 18. Samernas nationaldag — `svp-samernas-nationaldag` (4 aktiviteter, 1 v, February)

6 februari. Samerna är Sveriges urfolk och lever här nu, i alla slags yrken. Vi använder bara det som samer själva berättar på samer.se och sametinget.se. Ingen klär ut sig till same, ingen kåta eller kolt som pyssel, ingen påhittad jojk.

- Språk: Renen — `K:read-picture-book` — K-629 K-631
- Matematik: Renens år — `P:reindeer-year` — **NEEDS sv-theme-8**
- Natur, samhälle, jag och vi: Grattis på nationaldagen! — `K:sami-national-day` — K-104
- Rörelse, bygg och skapande: Ute i vintern — `K:move-in-all-weathers` — K-101

### 19. Frisk och stark — `svp-frisk-och-stark` (7 aktiviteter, 1 v, February)

Förkylningstid. Barnen lär sig det de kan göra själva, utan att någon mat eller kropp kallas fel.

- Språk: Hos tandläkaren — `K:read-picture-book` — K-629 K-631
- Språk: God natt! — `K:read-picture-book` — K-629 K-631
- Matematik: Rör dig och räkna — `K:move-and-count` — K-088
- Natur, samhälle, jag och vi: Borsta tänderna — `K:tooth-brushing` — K-968
- Natur, samhälle, jag och vi: Tvätta händerna i ordning — `K:hygiene-habits` — K-382
- Natur, samhälle, jag och vi: Vuxna som jag litar på — `K:trusted-adults` — K-707
- Rörelse, bygg och skapande: Badstund — `K:pre-writing-strokes` — K-425

### 20. Rörelse och lek — `svp-rorelse-och-lek` (6 aktiviteter, 1 v, February)

Sportlovsveckorna ligger olika i landet, så temat går att flytta. Ingen tävlan och ingen tid; banan ändras så att alla kan.

- Språk: Vem hoppar? — `K:read-picture-book` — K-629 K-631
- Matematik: Hopp, klapp och tärning — `K:move-and-count` — K-088
- Natur, samhälle, jag och vi: Vill du vara med? — `K:making-a-new-friend` — K-807
- Natur, samhälle, jag och vi: Hjälmen på — `K:safety-gear` — K-803
- Rörelse, bygg och skapande: Hinderbanan — `P:movement-course` — **NEEDS sv-theme-12**
- Rörelse, bygg och skapande: Lär ut en lek: kurragömma — `K:teach-a-game` — K-086

### 21. Bageriet och fettisdagen — `svp-bageri-och-semlor` (6 aktiviteter, 1 v, February)

Fettisdagen flyttar med påsken (februari eller början av mars). Kolla allergier: semlan kan göras utan mandel, ägg och mjölk.

- Språk: Från frö till bröd — `K:read-picture-book` — K-629 K-631
- Språk: I bageriet — `K:word-picture-match` — K-324
- Matematik: Bygg en semla — `P:baking-steps` — **sibling** K-987
- Matematik: Vi dukar — `K:shared-meal` — K-969
- Natur, samhälle, jag och vi: Vad äter vi med? — `K:food-from-around-the-world` — K-779
- Rörelse, bygg och skapande: Snurror i bageriet — `K:pre-writing-strokes` — K-424

### 22. Rymden — `svp-rymden` (6 aktiviteter, 1 v, March)

Barnens egen favorit i mörka mars. Fantasin får styra raketen.

- Språk: Till månen — `K:read-picture-book` — K-629 K-631
- Språk: Rymdens ord — `K:word-picture-match` — K-324
- Matematik: Runt eller rektangel? — `K:scene-search` — K-371
- Natur, samhälle, jag och vi: Dag och natt — `K:day-night` — K-208
- Rörelse, bygg och skapande: Vad kan cirkeln bli? — `K:turn-a-shape-into-a-picture` — **sibling** K-770
- Rörelse, bygg och skapande: Raketen lyfter — `K:pre-writing-strokes` — K-419

### 23. Vatten: flyter det? — `svp-vatten` (6 aktiviteter, 1 v, March)

Världsvattendagen 22 mars. En balja per tre barn räcker långt. En vuxen är alltid vid vattnet.

- Språk: Is, vatten och ånga — `K:read-picture-book` — K-629 K-631
- Matematik: Vilken rymmer mest? — `K:which-holds-more` — **sibling** K-885
- Natur, samhälle, jag och vi: Vilken båt bär mest? — `K:boat-compare` — K-974
- Natur, samhälle, jag och vi: På land, i vatten och i luften — `K:transport-flying` — K-210
- Rörelse, bygg och skapande: Rita en båt — `K:how-to-draw` — K-402
- Rörelse, bygg och skapande: Seglatsen till ön — `K:mazes` — K-407

### 24. Sagor, ljud och teater — `svp-sagor-och-teater` (7 aktiviteter, 1 v, March)

Folksagor och visor som tillhör alla. Berätta utan bok, med saker och ljud.

- Språk: Bockarna Bruse — `K:story-sequencing` — K-743
- Språk: Vilka är med i pjäsen? — `K:characters-in-a-play` — K-944
- Språk: Klassens teater — `K:read-picture-book` — K-629 K-631
- Matematik: Liten, större, störst — `K:pre-writing-strokes` — K-432
- Natur, samhälle, jag och vi: Vi bygger instrument — `K:build-instruments` — **sibling** K-784
- Rörelse, bygg och skapande: Björnen sover — `P:song-in-pictures` — **NEEDS sv-theme-15**
- Rörelse, bygg och skapande: Ljudsagan om stort och smått — `K:sound-story` — K-084

### 25. Vårtecken — `svp-vartecken` (6 aktiviteter, 1 v, March)

Våren kommer i mars i söder och i maj i norr: flytta temat till era första knoppar. Våffeldagen är den 25 mars.

- Språk: Svalan — `K:read-picture-book` — K-629 K-631
- Språk: Våffeldagen — `K:read-picture-book` — K-629 K-631
- Matematik: Vilken blomma är annorlunda? — `K:same-different-visual` — K-039
- Natur, samhälle, jag och vi: Vårbingo — `P:forest-bingo` — **sibling** K-998
- Natur, samhälle, jag och vi: Fåglar som flyttar och stannar — `P:birds-that-leave` — **NEEDS sv-theme-18**
- Rörelse, bygg och skapande: Ankan och fjärilen — `K:pre-writing-strokes` — K-420

### 26. Påsk — `svp-pask` (6 aktiviteter, 1 v, April)

Påsken flyttar mellan slutet av mars och slutet av april. Påskris och påskkärringar visas som svenska seder. Den som inte firar är med på vårens sätt.

- Språk: Glad påsk! — `K:read-picture-book` — K-629 K-631
- Språk: Hönans ägg — `K:read-picture-book` — K-629 K-631
- Matematik: Mönster på ägget — `P:easter-egg-patterns` — **sibling** K-995
- Natur, samhälle, jag och vi: Så gör vi när vi har fest — `K:family-traditions` — K-978
- Rörelse, bygg och skapande: Kycklingen och ägget — `K:mazes` — K-406
- Rörelse, bygg och skapande: Runt, runt ägget — `K:pre-writing-strokes` — K-421

### 27. Vi är rädda om naturen — `svp-radda-om-naturen` (6 aktiviteter, 1 v, April)

Skräpplockardagarna pågår under våren (Håll Sverige Rent). Barnen gör det de kan; jordens problem är de vuxnas ansvar.

- Språk: Vi pantar — `K:read-picture-book` — K-629 K-631
- Matematik: Vad hittade vi mest av? — `K:make-a-picture-graph` — **sibling** K-823
- Natur, samhälle, jag och vi: Pantas eller inte? — `K:recycling` — **NEEDS sv-theme-1**
- Natur, samhälle, jag och vi: Laga i stället för att slänga — `K:repair-not-throw-away` — K-976
- Natur, samhälle, jag och vi: Våra egna skyltar — `K:picture-signs-for-order` — **sibling** K-782
- Rörelse, bygg och skapande: Sopbilen i stan — `K:spot-the-difference` — K-399

### 28. Vi sår och odlar — `svp-vi-sar-och-odlar` (7 aktiviteter, 1 v, April)

Så inne i april, plantera ut när frosten är över. Barnen sköter det de har sått resten av terminen.

- Språk: Solrosen — `K:read-picture-book` — K-629 K-631
- Språk: Daggmasken — `K:read-picture-book` — K-629 K-631
- Matematik: Fler eller färre blommor — `K:compare-groups` — K-641
- Natur, samhälle, jag och vi: Min frödagbok — `K:seed-journal` — K-702
- Natur, samhälle, jag och vi: Vår odlingslåda — `K:kita-garden` — **sibling** K-972
- Natur, samhälle, jag och vi: Skalet blir jord — `P:peel-to-soil` — **NEEDS sv-theme-11**
- Rörelse, bygg och skapande: Nyckelpigan till solrosen — `K:mazes` — K-406

### 29. Valborg och vitsippor — `svp-valborg` (6 aktiviteter, 1 v, April)

Valborgsmässoafton 30 april. Brasan är de vuxnas; barnen sjunger, håller avståndet och letar vitsippor.

- Språk: Fåglar — `K:read-picture-book` — K-629 K-631
- Språk: Vårramsan — `K:rhyme-and-beat-in-poems` — K-910
- Matematik: Brasan i kvällen — `K:colour-by-number` — K-393
- Natur, samhälle, jag och vi: Var står vi vid brasan? — `P:bonfire-distance` — **NEEDS sv-theme-6**
- Natur, samhälle, jag och vi: Krama ett träd om du är vilse — `K:lost-in-the-forest` — K-102
- Rörelse, bygg och skapande: Framför brasan — `K:spot-the-difference` — K-399

### 30. På bondgården — `svp-bondgarden` (7 aktiviteter, 1 v, May)

Kosläppen sker under våren, tidigare i söder än i norr. Alla kor i Sverige som ger mjölk ska få gå på bete på sommaren.

- Språk: Mu, bä och noff! — `K:read-picture-book` — K-629 K-631
- Språk: Kon ska ut — `K:read-picture-book` — K-629 K-631
- Språk: Vad finns på gården? — `K:word-picture-match` — K-324
- Matematik: Från prick till prick: hönan — `K:dot-to-dot-sequence` — K-294
- Natur, samhälle, jag och vi: Djurens ungar — `K:animal-babies` — K-205
- Natur, samhälle, jag och vi: Gårdens djur och vilda djur — `K:animal-groups-homes` — K-209
- Rörelse, bygg och skapande: Rita en ko — `K:how-to-draw` — K-401

### 31. Småkryp — `svp-smakryp` (6 aktiviteter, 1 v, May)

Vänd stenen, titta, lägg tillbaka den. Djuren bor där.

- Språk: Biet hjälper — `K:read-picture-book` — K-629 K-631
- Språk: I gräset — `K:read-picture-book` — K-629 K-631
- Matematik: Ben eller inga ben? — `K:garden-minibeasts` — K-973
- Natur, samhälle, jag och vi: Småkryp på gården — `K:garden-minibeasts` — K-973
- Natur, samhälle, jag och vi: Från larv till fjäril — `P:caterpillar-to-butterfly` — **sibling** K-996
- Rörelse, bygg och skapande: Snigeln till jordgubben — `K:mazes` — K-405

### 32. Vid dammen — `svp-vid-dammen` (6 aktiviteter, 1 v, May)

Vid vatten gäller alltid armlängds avstånd till en vuxen. Alla groddjur i Sverige är fridlysta: titta, flytta inte.

- Språk: Gåtor om djur — `K:describe-and-say-more` — K-928
- Språk: Groda, ödla och sköldpadda — `K:word-picture-match` — K-324
- Matematik: Ankan i dammen — `K:colour-by-number` — K-393
- Natur, samhälle, jag och vi: Var bor grodan? — `K:animal-home` — **sibling** K-692
- Natur, samhälle, jag och vi: Vad äter djuren? — `K:animal-food` — K-691
- Rörelse, bygg och skapande: Rita en groda — `K:how-to-draw` — K-403

### 33. Trafik och fordon — `svp-trafik-och-fordon` (6 aktiviteter, 1 v, May)

En vuxen har alltid ansvaret i trafiken. Barnen övar på att stanna, titta och hålla handen.

- Språk: Vi åker — `K:read-picture-book` — K-629 K-631
- Språk: Röd, gul och grön — `K:read-picture-book` — K-629 K-631
- Matematik: Tung eller lätt bil? — `K:heavy-light` — K-038
- Natur, samhälle, jag och vi: Trafikljuset — `K:road-safety` — K-369
- Natur, samhälle, jag och vi: Bilen på rampen — `K:ramp-to-target` — **sibling** K-697
- Rörelse, bygg och skapande: Rita ett tåg — `K:how-to-draw` — K-403

### 34. Vårt närområde — `svp-vart-naromrade` (7 aktiviteter, 1 v, May)

Gå ut och hälsa på: biblioteket, brandstationen, affären. Yrkena visas av alla slags människor.

- Språk: På biblioteket — `K:read-picture-book` — K-629 K-631
- Språk: Skyltar runt oss — `K:print-around-us` — K-905
- Matematik: Kartan över vår väg — `K:neighborhood-map` — K-723
- Natur, samhälle, jag och vi: Vem jobbar med vad? — `K:community-helpers` — K-213
- Natur, samhälle, jag och vi: Brandkårens saker — `P:fire-brigade-kit` — **sibling** K-994
- Natur, samhälle, jag och vi: Vi ringer 112 — `K:emergency-112` — K-970
- Rörelse, bygg och skapande: Brandmannen till bilen — `K:mazes` — K-405

### 35. Sveriges nationaldag — `svp-nationaldagen` (6 aktiviteter, 1 v, June)

6 juni är Sveriges nationaldag, och helgdag sedan 2005. Dagen är till för alla som bor här; barnets andra flaggor får plats bredvid.

- Språk: I skärgården — `K:read-picture-book` — K-629 K-631
- Matematik: Vi räknar in festen — `K:move-and-count` — K-088
- Natur, samhälle, jag och vi: Flaggan och mina flaggor — `P:our-flag` — **NEEDS sv-theme-16**
- Natur, samhälle, jag och vi: Vad ska vi göra på festen? — `K:class-vote` — K-726
- Natur, samhälle, jag och vi: Stad och land — `K:town-and-country` — K-777
- Rörelse, bygg och skapande: En dag i parken — `K:spot-the-difference` — K-399

### 36. Sommar, hav och midsommar — `svp-sommar-och-midsommar` (10 aktiviteter, 2 v, June)

Midsommarafton är alltid en fredag mellan 19 och 25 juni; många förskolor firar några dagar tidigare. Sista temat: avsluta med det barnen vill göra igen.

- Språk: Midsommar — `K:read-picture-book` — K-629 K-631
- Språk: Till stranden — `K:read-picture-book` — K-629 K-631
- Språk: Vi plockar blåbär — `K:read-picture-book` — K-629 K-631
- Matematik: Midsommarkransen — `P:flower-wreath-pattern` — **NEEDS sv-theme-7**
- Matematik: Sandslottet — `K:colour-by-number` — K-393
- Natur, samhälle, jag och vi: Alltid en vuxen vid vattnet — `P:safe-at-the-water` — **NEEDS sv-theme-19**
- Natur, samhälle, jag och vi: Solen värmer — `K:sun-warms` — **sibling** K-703
- Natur, samhälle, jag och vi: Trygg sommarlek — `K:safe-places-to-play` — K-804
- Rörelse, bygg och skapande: Glassdag — `K:pre-writing-strokes` — K-431
- Rörelse, bygg och skapande: Labyrinten i havet — `K:mazes` — K-413

## NEEDS (new pages, 19)

All are one action, thick lines, large pictures, in three levels. All 19 also fit the Norwegian barnehage (last column). 17 need a new P point; 2 join an existing point as a new type.

| id | point | title | the child does | lätt | mellan | svår | answer | lines | why nothing existing serves | no |
|---|---|---|---|---|---|---|---|---|---|---|
| sv-theme-1 | `K:recycling` | Pantas eller inte? | Ringar in det som ska in i pantautomaten. | 4 stora bilder, 2 pantas (burk, PET-flaska), 2 inte (banan, bok) | 6 bilder, 3 pantas | 6 bilder, 3 pantas, med mjölkpaket och glasburk som liknar | burk och PET-flaska med pantmärke ringas in | 2.2.21, 2.1.5 | K-357/K-366 har fem kärl och K-778 visar bara automaten som en av flera handlingar | ja (panteautomat) |
| sv-theme-2 | `K:rights-of-every-child` | Varje barn har rätt till | Färglägger hjärtat vid det som barnet gjort i dag; alla svar är rätta. | 4 stora scener: leka, vila, bli lyssnad på, få hjälp när man är sjuk | 6 scener: också gå i skola/förskola, vara trygg hemma | 6 scener och en ruta: rita en rättighet | inget facit; vuxensidan säger vilken rättighet varje bild visar | 1.1.1, 2.1.4 | K-751 har sex lästa rader med två kryssrutor och är för sexåringar | ja (barnekonvensjonen) |
| sv-theme-3 | `P:lucia-procession-count` (new) | Hur många ljus i luciatåget? | Räknar ljusen eller stjärnorna i tåget och färglägger lika många prickar. | 1-3 ljus, två tåg | 1-5, två tåg (ljus, stjärnor) | 1-5, tre tåg | lika många prickar som ljus | 2.2.18, 1.7.2 | K-988 (adventsstaken) räknar ett ljus per vecka; inget blad visar ett luciatåg | ja (Luciatoget 13. desember) |
| sv-theme-4 | `P:tree-coming-down` (new) | Vi dansar ut granen | Stryker det pynt som ligger i lådan och räknar det som hänger kvar. | 3 pynt, 1 tas ned | 4 pynt, 1-2 tas ned | 5 pynt, 1-3 tas ned | antalet som hänger kvar | 2.2.17, 2.2.18, 1.7.2 | minusbladen för förskoleklass har tal och tecken | ja (juletrefest, tyvendedag jul 13. januar) |
| sv-theme-5 | `P:mushroom-show-an-adult` (new) | Titta på svampen och visa en vuxen | Ringar in bilden där barnet gör rätt. | 1 par stora bilder: visar en vuxen / stoppar i munnen | 2 par: också bär utan att fråga | 3 par: också tvättar händerna efteråt | bilden där barnet visar en vuxen | 2.2.7, 1.8.1 | K-746 handlar om allemansrätten och K-804 om lekplatser; svampregeln finns ingenstans | ja (sopptur, Giftinformasjonen) |
| sv-theme-6 | `P:bonfire-distance` (new) | Var står vi vid brasan? | Färglägger barnen som står utanför ringen med en vuxen. | 1 scen: 2 barn utanför, 1 för nära | 1 scen: 3 utanför, 2 för nära | 2 scener | de som står utanför ringen | 2.2.7, 1.7.2 | inget blad om eld för små barn; K-970 handlar om att ringa 112 | ja (sankthansbål) |
| sv-theme-7 | `P:flower-wreath-pattern` (new) | Midsommarkransen | Ritar eller klistrar nästa blomma i kransen. | AB, två luckor, stora blommor | AB och ABB | ABC | blomman som fortsätter mönstret | 2.2.18, 1.7.2 | K-986 och K-995 har lyktor och ägg i rad; K-046 har små bilder i rutor | ja (sankthanskrans) |
| sv-theme-8 | `P:reindeer-year` (new) | Renens år | Drar streck från renen till platsen: kalven föds på våren, fjället på sommaren, skogen på vintern. | 2 årstider (sommar - fjäll, vinter - skog) | 3 årstider | 4 årstider: vår, sommar, höst, vinter | vår: kalven föds; sommar: fjället; höst: samling; vinter: skogslandet | 1.2.1, 2.2.20, 2.2.22 | K-104 är flaggan; inget blad visar renens år. Bara uppgifter från samer.se/renskotselaret; inga människor i dräkt, ingen kåta | ja (reinens år) |
| sv-theme-9 | `P:my-coat-hook` (new) | Min krok i hallen | Drar streck från barnets märke till samma märke på kroken. | 2 märken (sol, bil) | 3 märken | 4 märken, två som liknar varandra | samma märke | 2.2.1, 2.2.2, 2.2.12 | K-058 parar lösa bilder; hallen, den första plats barnet ska hitta, finns inte | ja (garderoben, min knagg) |
| sv-theme-10 | `P:bird-table-count` (new) | Vid fågelbordet | Räknar fåglarna vid bordet och ringar in bordet med flest. | 2 bord, 1-3 fåglar | 2 bord, 1-5 fåglar | 3 bord, 1-5 fåglar | bordet med flest fåglar | 2.2.18, 2.2.22 | K-641 har små bilder i rutor och inga svenska vinterfåglar (talgoxe, blåmes, domherre) | ja (fuglebrettet) |
| sv-theme-11 | `P:peel-to-soil` (new) | Skalet blir jord | Lägger tre bilder i ordning: skal, mask och kompost, jord med planta. | 3 stora bilder att klippa och klistra | 4 bilder | 4 bilder, en som inte hör dit (plastpåse) | skal, kompost med mask, jord, planta | 2.2.20, 2.2.21 | K-381 har andra händelser; boken Daggmasken saknar ett blad om ordningen | ja (kompost) |
| sv-theme-12 | `P:movement-course` (new) | Hinderbanan | Väljer tre rörelsekort och lägger dem på banan: kryp under, balansera, hoppa. | 3 rutor på banan, 4 kort (kryp, balansera, hoppa, rulla) | 4 rutor, 6 kort | 5 rutor, 8 kort | inget facit; barnen bygger och prövar banan. Ett av barnen på bilderna använder rullstol, ett rullator | 1.8.2, 1.8.4, 2.2.7, 2.2.25 | K-088 och K-101 visar enstaka rörelser; barnet planerar aldrig en bana | ja (hinderløype) |
| sv-theme-13 | `P:build-like-the-picture` (new) | Bygg som på bilden | Bygger med riktiga klossar efter en stor bild. | 3 klossar | 4-5 klossar | 6 klossar med bro | bygget liknar bilden; vuxensidan visar vilka klossar som behövs | 2.2.25, 2.2.18, 2.2.17 | K-749 är ett försök med egna torn; inget blad har en byggritning | ja (bygg som på bildet) |
| sv-theme-14 | `P:nature-pattern-mat` (new) | Lägg mönster med naturens saker | Lägger kottar, löv och stenar på rutorna och fortsätter mönstret. | AB, 6 stora rutor, 2 förtryckta par | AAB | ABC | mönstret fortsätter; det blir bäst med riktiga saker | 2.2.18, 1.8.3, 2.2.9 | K-046 har små tryckta bilder; ingen matta för riktiga fynd | ja (naturmønster) |
| sv-theme-15 | `P:song-in-pictures` (new) | Björnen sover | Lägger sångens tre bilder i ordning. | 3 stora bilder: sover, barnen smyger, björnen vaknar | 4 bilder | 4 bilder och en att rita | sover, smyger, vaknar | 1.7.2, 2.2.9, 2.2.10 | bildserierna saknar en traditionell sånglek; ingen sångtext trycks | ja (Bjørnen sover) |
| sv-theme-16 | `P:our-flag` (new) | Flaggan och mina flaggor | Färglägger Sveriges flagga och ritar en flagga som är viktig för barnet. | 1 stor flagga, 1 tom | 1 flagga, 2 tomma | 2 flaggor (Sverige, samerna), 1 tom | blå med gult kors; den andra flaggan är barnets | 1.7.2, 2.2.13, 2.2.1 | K-104 är den samiska flaggan; Sveriges flagga finns inte som blad | ja (17. mai, det norska flagget) |
| sv-theme-17 | `P:how-many-are-we` (new) | Hur många är vi i dag? | Färglägger en figur för varje barn som är här. | 10 stora figurer | 15 figurer | 20 figurer i två rader | lika många figurer som barn | 2.2.18, 2.2.19, 2.2.4 | räknebladen har tryckta mängder; här är mängden den egna gruppen | ja (hvor mange er vi i dag?) |
| sv-theme-18 | `P:birds-that-leave` (new) | Fåglar som flyttar och stannar | Drar streck från fågeln till solen (reser bort) eller fågelbordet (stannar). | 4 fåglar: svala, trana / talgoxe, skata | 6 fåglar: också gök / blåmes | 6 fåglar och en att rita | svala, trana, gök reser; talgoxe, skata, blåmes stannar | 2.2.20, 2.2.22 | K-206 (vad kan flyga) och K-963 (djuren inför vintern) skiljer inte på fåglarna | ja (trekkfugler) |
| sv-theme-19 | `P:safe-at-the-water` (new) | Alltid en vuxen vid vattnet | Ringar in barnet som är redo för vattnet. | 1 par: flytväst och en vuxen intill / ensam på bryggan | 2 par: också båten | 3 par: också isen | barnet med flytväst och en vuxen intill | 2.2.7, 2.2.2 | K-804 har en brygga som en av fyra bilder; flytvästen och den vuxnes avstånd visas inte | ja (flytevest, badevett) |

Pictures to check or draw: talgoxe, blåmes, domherre, skata, trana, gök, tussilago, vitsippa, kantarell, luciakrona, strut, julgran without crib or cross, flytväst on a child, valborgsbrasa, reflexväst.

## Siblings (Swedish native version of an existing type)

| type | point | used in | what must be native |
|---|---|---|---|
| K-886 | `K:my-day` | valkommen (Så ser dagen ut) | the förskola day: samling, ute, lunch, vila, mellanmål, hämtning |
| K-871 | `K:put-materials-back` | valkommen (Allt har sin plats) | förskola hall and shelves |
| K-705 | `K:i-can` | jag-ar-jag (Det här kan jag) | things a 3-5-year-old can: klä på sig, hoppa, hälla |
| K-873 | `K:solve-a-toy-problem` | kanslor (Två kompisar och en leksak) | as in German; Swedish instruction |
| K-984 | `P:harvest-table-count` | applen-och-skord (Skördebordet) | Swedish harvest: äpple, morot, potatis, squash, kål |
| K-796 | `P:kitchen-lab` | applen-och-skord (Vi kokar äppelmos) | äppelmos; dl, msk, tsk; no gas or oven for the child |
| K-998 | `P:forest-bingo` | i-hostskogen (Skogsbingo); vartecken (Vårbingo) | two sheets: höst (kotte, ekollon, lönnlöv, mossa, barrkvist, svamp "titta") and vår (tussilago, vitsippa, knopp, myra, fågelbo; blåsippa "titta, låt stå") |
| K-791 | `K:songs-from-around-the-world` | varlden-hos-oss (Sånger från våra språk) | only traditional songs, titles and languages, no printed lyrics; include a national minority language |
| K-986 | `P:lantern-patterns` | morker-och-ljus (Lyktornas mönster) | lyktor of glass jars, no Sankt Martin |
| K-997 | `P:be-seen` | morker-och-ljus (Jag syns i mörkret) | reflexväst, hängreflex, reflexband; left/right distances not needed |
| K-966 | `K:children-conference` | barnkonventionen (Barnrådet) | barnråd: outing, song, fruit |
| K-870 | `K:keep-trying` | bygg (Jag provar en gång till) | as in English; "inte än" |
| K-988 | `P:advent-wreath-count` | advent (Vi tänder ljusen) | NOT the wreath: Swedish adventsljusstake, four candles in a row |
| K-987 | `P:baking-steps` | advent (Pepparkakor steg för steg); bageri-och-semlor (Bygg en semla) | three native sequences: pepparkakor (December), semla (fettisdag; bulle, lock, fyllning, grädde), later våfflor (25 March) |
| K-990 | `P:snow-tracks` | vinter-och-sno (Vem har gått här?) | Swedish tracks: hare, räv, skata, älg, stövel |
| K-989 | `P:boot-pairs` | klader (Två och två: stövlar) | stövlar and vantar |
| K-991 | `P:dressing-order` | klader (Först och sedan i hallen) | strumpor, overall, stövlar, mössa, vantar |
| K-770 | `K:turn-a-shape-into-a-picture` | rymden (Vad kan cirkeln bli?) | as in English |
| K-885 | `K:which-holds-more` | vatten (Vilken rymmer mest?) | mjölkpaket, mugg, hink |
| K-784 | `K:build-instruments` | sagor-och-teater (Vi bygger instrument) | materials found in a förskola |
| K-995 | `P:easter-egg-patterns` | pask (Mönster på ägget) | eggs without religious signs |
| K-823 | `K:make-a-picture-graph` | radda-om-naturen (Vad hittade vi mest av?) | litter found: papper, burk, plast; no glass |
| K-782 | `K:picture-signs-for-order` | radda-om-naturen (Våra egna skyltar) | labels for shelves; no reading |
| K-972 | `K:kita-garden` | vi-sar-och-odlar (Vår odlingslåda) | pallkrage; sow in April, plant out after the last frost |
| K-996 | `P:caterpillar-to-butterfly` | smakryp (Från larv till fjäril) | nässelfjäril (Swedish species) if a picture exists |
| K-692 | `K:animal-home` | vid-dammen (Var bor grodan?) | Swedish common frog, pond, reeds |
| K-697 | `K:ramp-to-target` | trafik-och-fordon (Bilen på rampen) | as in English |
| K-994 | `P:fire-brigade-kit` | vart-naromrade (Brandkårens saker) | Swedish fire helmet, hose, 112 |
| K-703 | `K:sun-warms` | sommar-och-midsommar (Solen värmer) | as in English |

Six of them reach otherwise thin lines, so build these first: K-870 and K-705 (1.9.1, 2.2.2), K-782 and K-871 (2.3.2), K-966 (2.3.1, 2.3.3), K-770 (2.2.6).

## Lpfö lines

Lessons per line (a lesson counts for each line of its point): 1.1.1 1 · 1.2.1 9 · 1.7.1 2 · 1.7.2 15 · 1.7.3 1 · 1.8.1 6 · 1.8.2 8 · 1.8.3 10 · 1.8.4 2 · 1.8.5 2 · 1.9.1 2 · 1.9.2 2 · 2.1.1 7 · 2.1.2 5 · 2.1.3 3 · 2.1.4 4 · 2.1.5 4 · 2.2.1 6 · 2.2.2 9 · 2.2.3 5 · 2.2.4 8 · 2.2.5 1 · 2.2.6 2 · 2.2.7 42 · 2.2.8 13 · 2.2.9 14 · 2.2.10 52 · 2.2.11 19 · 2.2.12 81 · 2.2.13 8 · 2.2.15 2 · 2.2.17 5 · 2.2.18 54 · 2.2.19 10 · 2.2.20 10 · 2.2.21 4 · 2.2.22 32 · 2.2.23 7 · 2.2.24 6 · 2.2.25 7 · 2.3.1 3 · 2.3.2 5 · 2.3.3 3 · 2.3.4 3.

**Open lines this year closes (7 of 9):** 1.9.1 (Jag provar en gång till, Det här kan jag), 2.1.3 (Stora frågor, Leksaker och färger är för alla), 2.2.2 (Först och sedan i hallen, Det här kan jag), 2.2.3 (Vi hittar på en lek, Vad kan cirkeln bli?), 2.2.6 (Vad kan cirkeln bli?, Jag berättar, du skriver), 2.2.13 (Så gör vi hemma, Högtider i våra familjer, Sånger från våra språk), 2.3.2 (Allt har sin plats, Våra egna skyltar, Vår odlingslåda). 1.9.1 and 2.3.2 depend on siblings. 1.2.1 and 2.2.15 are taught (Samernas nationaldag; En sak, många språk) and need no ruling.

**Rulings proposed** (for `docs/daily-teaching-system/curriculum-rulings/sv.json`; not written by this batch):

- `LPFO.2.2.14`: "Raden gäller barn som tillhör en nationell minoritet och kräver undervisning på barnets eget minoritetsspråk (finska, jiddisch, meänkieli, romani chib, samiska) av personal som kan språket. Ett svenskspråkigt material kan inte ge den undervisningen. Alla barn möter språken i En sak, många språk och på samernas nationaldag."
- `LPFO.2.2.16`: "Raden gäller barn som är döva, har en hörselnedsättning eller av andra skäl behöver svenskt teckenspråk. Teckenspråk är ett visuellt språk som lärs av tecknande vuxna och kamrater och kan inte läras ut med tryckta blad. Alla barn möter teckenspråket i boken Noas händer, med hänvisning till Svenskt teckenspråkslexikon."

**Crosswalk rows missing** for four points used here (the list carries a proposal in `lines`): `K:how-to-draw` 2.2.9 + 2.2.7, `K:safety-gear` 2.2.7, `K:road-safety` 2.2.7, `K:safe-places-to-play` 2.2.7.

## Facts and sources (read 2026-12-22)

- Samernas nationaldag 6 February: first Sami national meeting, Trondheim 1917, Elsa Laula Renberg one of the initiators; first celebrated 1993. Flag: red, blue, green, yellow from the traditional dress; the ring is sun (red) and moon (blue); Astrid Båhl, approved 1986. samer.se/samiskanationaldagen, samer.se/flaggan
- Reindeer year: calves are born in spring; summer in the mountains to the west, winter in the forest land to the east. samer.se/renskotselaret. This is the fjällsameby year; forest reindeer move less (samer.se/1097).
- Hej in the Sami languages: bures (nordsamiska), buoris (lulesamiska), burist (pitesamiska), bürest (umesamiska), buaregh (sydsamiska). sametinget.se/samiska-fraser
- All amphibians, reptiles and wild birds are protected (fridlysta), eggs and tadpoles too: naturvardsverket.se.
- Tjugondag Knut 13 January, julgransplundring: isof.se, nordiskamuseet.se.
- Fettisdagen: last day before Lent; today's semla is from the 20th century: isof.se, nordiskamuseet.se. Våffeldagen 25 March, from Vårfrudagen: isof.se, nordiskamuseet.se/utforska/hogtider/vaffeldagen.
- Påskris and påskkärringar: isof.se "Påskens alla dagar". Valborg 30 April with bonfire and spring songs: isof.se, nordiskamuseet.se.
- Lucia 13 December; pepparkaksgubbar and tomtar are later additions, common with young children: isof.se, nordiskamuseet.se. Adventsljusstake with four candles, one lit each Sunday: svenskakyrkan.se.
- Nationaldagen 6 June, public holiday since 2005 (before that svenska flaggans dag): nordiskamuseet.se, historiska.se. Midsommar: pole, dance, Små grodorna: nordiskamuseet.se, isof.se. Midsommarafton is the Friday 19-25 June (the day itself is the Saturday 20-26 June; one search summary mixed the two).
- FN-dagen 24 October (charter in force 1945): fn.se, unric.org. Barnkonventionens dag 20 November; Swedish law since 1 January 2020: unicef.se, skolverket.se, barnombudsmannen.se.
- Allemansrätten: pick what lies on the ground, never break living twigs; blåsippa is protected with stricter rules in some counties, so the text says "titta men låt den stå": naturvardsverket.se.
- Mushrooms: teach children not to taste; 112 in an emergency, Giftinformationscentralen 010-456 67 00: giftinformation.se.
- Reflex: seen at about 125 m, dark clothes 20-30 m, in dipped headlights: ntf.se, trafikverket.se. Water: never alone, arm's length, flytväst: svenskalivraddningssallskapet.se, 1177.se.
- Pant: cans and PET bottles with the Swedish pantmärke: pantamera.nu. Skräpplockardagarna in spring: hsr.se. Dairy cows must graze outdoors in summer: jordbruksverket.se.
- Förskola in finska, meänkieli, samiska is a right in the förvaltningsområden: skolverket.se. TAKK is not svenskt teckenspråk: spsm.se. Migrating and resident birds: nrm.se.

## Checks

`node scripts/units/draft-defs.js --loc=sv --list=… --repeat` (report only): 79 problems, all expected: 31 sibling lessons x 2 (type not yet Swedish) + 17 NEEDS on new points. No other refusal; the UNIT GAPS lines are one-sheet lessons, as in German. Own check: every page exists in the Swedish catalogue, none is used twice, each type belongs to its point, months in order, one to four lessons per block, metaTitle at most 60 and metaDescription 120-160 characters, ids unique.

## Unsure

- Isof and Nordiska museet were read through search extracts for lucia, valborg, fettisdag and midsommar, not page by page; the unit builder should open the page before quoting a year.
- sv-theme-18: nrm.se confirms swallows as migrants and talgoxe and blåmes as residents; for trana, gök and skata no source was found, so confirm them when the page is built.
- K-324 cards for rymden (Neptunus, satellit) and reptiler (alligator, gecko) are bolder than the theme needs; a Swedish pond set would be better if K-324 gets new cards.
