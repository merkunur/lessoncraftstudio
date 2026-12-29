/**
 * _da-world-1-g.js: 1. klasse, familien før og nu (tidslinje, interview, skole, hjem, postkort) and the feasts (årshjul, Morten, advent, juleevangeliet).
 * School and home about 1920: Museum Vestsjælland, Børneliv for 100 år siden and Skole som i gamle dage. Religion always as "Bibelen fortæller".
 */
'use strict';
const D = require('./_da-world-1-art.js');
module.exports = (K) => {
  const P = [], JN = ['ja', 'nej'], navn = (L) => L.map(([f, n]) => [f, '', '', n, n, n]), Stort = (s) => s[0].toUpperCase() + s.slice(1);

  P.push({ id: 'G1-756', per: 2, title: 'Min tidslinje: fra baby til i dag', but: 'Sætte ting fra et barns liv i rækkefølge på en tidslinje.',
    ins: ['Hvad skete først? Skriv 1, 2 og 3. Tegn dig selv som mindre og nu.', 'Hvad skete først? Skriv 1 til 5. Tegn din egen tidslinje.', 'Læs om alderen. Skriv 1 til 5. Lav din egen tidslinje. Skriv et minde.'],
    how: 'Hæng en snor op med tallene 0 til 7. Børnene hænger deres tegninger op ved det rigtige tal. Fortæl et minde fra din egen skoletid.',
    know: 'En tidslinje går fra det ældste til det nyeste. Børn lærer at gå og tale på forskellige tidspunkter, og det er helt almindeligt. Næsten ingen kan huske noget fra før treårsalderen.',
    safe: 'Ikke alle børn kender deres tid som baby. Tidslinjen må begynde ved noget, barnet selv ved. Bed ikke om billeder af barnet som baby.',
    lv: (lv, c) => {
      const lige = c.no % 2 === 0, NV = lige ? 'Ida' : 'Ella', F = '6:age-bebe', G = '6:age-marche', KR = '6:age-quatrepattes', B = 'P:forskola', S = '!skolestart', CY = 'k:cyklar', LS = '!lesesammen';
      const tre = lige ? [[KR, 'Ida kravler.', 'kravler'], [G, 'Ida lærer at gå.', 'går'], [CY, 'Ida lærer at cykle.', 'cykler']] : [[F, 'Ella bliver født.', 'født'], [B, 'Ella går i børnehave.', 'børnehave'], [S, 'Ella begynder i skole.', 'skole']];
      const fem = lige ? [[F, 'Ida bliver født.', 'født'], [G, 'Ida lærer at gå.', 'går'], [B, 'Ida begynder i børnehave.', 'børnehave'], [S, 'Ida begynder i 0. klasse.', 'skole'], [LS, 'Ida går i 1. klasse og læser for en ven.', 'læser']] : [[F, 'Ella bliver født.', 'født'], [KR, 'Ella kravler.', 'kravler'], [G, 'Ella lærer at gå.', 'går'], [B, 'Ella går i børnehave.', 'børnehave'], [S, 'Ella begynder i skole.', 'skole']];
      const alder = lige ? [[G, 'Ida lærte at gå, da hun var 1 år.', 'går'], [F, 'Hun fik en lillesøster, da hun var 2 år.', 'lillesøster'], [B, 'Hun begyndte i børnehave, da hun var 3 år.', 'børnehave'], [CY, 'Hun lærte at cykle, da hun var 5 år.', 'cykler'], [S, 'Hun begyndte i skole, da hun var 6 år.', 'skole']] : [[G, 'Ella lærte at gå, da hun var 1 år.', 'går'], [B, 'Hun begyndte i børnehave, da hun var 3 år.', 'børnehave'], [F, 'Hun fik en lillebror, da hun var 4 år.', 'lillebror'], [CY, 'Hun lærte at cykle, da hun var 5 år.', 'cykler'], [S, 'Hun begyndte i skole, da hun var 6 år.', 'skole']];
      const tl = (h, L, a, b) => c.grand(h, 'tidslinje', [660, 220], () => D.tidslinje(L), { min: a, max: b, key: 'barnets egne oplevelser' });
      if (lv === 1) return [c.ordre(`Se på ${NV}s liv. Hvad skete først? Skriv 1, 2 og 3.`, tre, { max: 230 }), c.dessine('Tegn dig selv.', ['da jeg var mindre', 'nu'], { min: 220, max: 320 })];
      if (lv === 2) return [c.etapes(`Se på ${NV}s liv. Hvad skete først? Skriv 1 til 5.`, fem, { min: 62, max: 68 }), tl(c.vaih(['Tegn tre ting på din tidslinje.', 'Tegn tre ting, du har lært.', 'Tegn tre ting, du har leget med.', 'Tegn tre sjove ting fra dit liv.', 'Tegn, hvordan du er vokset.']), ['først', 'så', 'nu'], 200, 226)];
      return [c.etapes(`Hvor gammel var ${NV}? Hvad skete først? Skriv 1 til 5.`, alder, { min: 62, max: 63 }), tl('Lav din egen tidslinje. Skriv, hvor gammel du var.', ['', '', '', ''], 158, 226), c.ecris('Skriv om noget rart, du kan huske.', 1, 'Jeg kan huske')];
    } });

  P.push({ id: 'G1-657', replaces: true, per: 2, title: 'Vi interviewer en voksen om barndommen', but: 'Finde på spørgsmål og interviewe et menneske, der har levet længe.',
    ins: ['Hvem kan huske gamle dage? Sæt kryds. Vælg et spørgsmål. Tegn svaret.', 'Handler spørgsmålet om gamle dage? Sæt ring om. Vælg ét. Tegn svaret.', 'Handler det om gamle dage? Sæt ring om. Skriv et spørgsmål. Tegn svaret.'],
    how: 'Inviter en bedsteforælder, en nabo eller en medarbejder, der har været længe på skolen. Øv spørgsmålene først. Ét barn spørger, og de andre lytter. Sig tak til sidst.',
    know: 'Når et menneske fortæller om sit eget liv, er det en kilde til gamle dage. To mennesker kan huske det samme forskelligt. Billeder og ting hjælper med at huske.',
    safe: 'Den voksne behøver ikke at være i familie med barnet. Nogle har triste minder, og man må gerne sige: »Det vil jeg ikke svare på.«',
    lv: (lv, c) => {
      const Q = [['1:billes', 'Hvad legede du?'], ['1:pupitre', 'Hvordan var din skole?'], ['su/risengrod', 'Hvad fik I til aftensmad?'], ['beach/sandcastle', 'Hvad lavede du om sommeren?'], ['k:cyklar', 'Hvordan kom du i skole?'], ['toys/teddy_bear', 'Hvad var dit bedste legetøj?']];
      const ja = ['Hvad legede du, da du var lille?', 'Hvordan kom du i skole dengang?', 'Hvad fik I til aftensmad dengang?', 'Hvordan var din lærer i 1. klasse?'], nej = ['Hvad er klokken nu?', 'Hvad skal du købe i morgen?', 'Kan du lide min tegning?', 'Hvor ligger biblioteket?'];
      const val = (n) => c.choix('Hvilket spørgsmål vil du stille? Sæt kryds.', c.prends(Q, n), { cols: 3, max: 160 });
      if (lv === 1) return [c.coche('Hvem kan huske gamle dage? Sæt ét kryds.', [['1:grandsparents', 'mormor og morfar'], ['!mormor', 'farmor']], [['6:age-bebe', 'babyen'], ['6:age-quatrepattes', 'lillebror']], 1, 2, { cols: 3, min: 130, max: 170 }), val(3), c.dessine('Tegn det svar, du fik.', '', { min: 140, max: 250 })];
      const v = (a, b) => c.vf('Handler spørgsmålet om gamle dage? Sæt ring om.', ja, nej, 4, { labels: JN, min: a, max: b });
      if (lv === 2) return [v(42, 52), val(3), c.dessine('Tegn det svar, du fik.', '', { min: 130, max: 240 })];
      return [v(42, 50), c.ecris('Skriv dit eget spørgsmål. Begynd med Hvad, Hvor eller Hvordan.', 1, ''), c.ecris('Skriv det svar, du fik.', 2, 'Svaret var'), c.dessine('Tegn svaret.', '', { min: 92, max: 160 })];
    } });

  P.push({ id: 'G1-658', replaces: true, per: 2, title: 'Skole og leg før og nu', but: 'Sammenligne skole og leg for hundrede år siden med i dag.',
    ins: ['Før eller nu? Sæt ring om. Tegn jeres egen klasse.', 'Før eller nu? Sæt ring om. Hvad bruger vi nu i stedet? Træk streger.', 'Træk streger. Kun før eller også nu? Sæt ring om. Skriv, hvad du synes.'],
    how: 'Find et gammelt billede af jeres egen skole. Hold en kort time som i gamle dage, og hink og sjip i frikvarteret bagefter.',
    know: 'For hundrede år siden skrev de mindste med griffel på en lille tavle, og bagefter lærte de at skrive med pen og blæk. En kakkelovn varmede klassen. I frikvarteret hinkede de, sjippede og spillede kugler. Indtil omkring 1970 gik mange børn også i skole om lørdagen.',
    lv: (lv, c) => {
      const FO = [['1:ardoise', 'lille tavle og griffel'], ['1:porteplume', 'pen og blæk'], ['w:fotogen', 'petroleumslampe'], ['1:poele', 'kakkelovn']], NU = [['su/tablet-klick', 'tablet'], ['classroom/whiteboard', 'whiteboard'], ['w:laptop', 'computer'], ['w:ljudbok', 'lydbog']];
      const R = [['1:porteplume', 'pen og blæk', '!kulepenn', 'kuglepen'], ['1:poele', 'kakkelovn', 'around the house/heater', 'radiator'], ['1:ardoise', 'lille tavle', 'classroom/notebook', 'hæfte'], ['w:fotogen', 'petroleumslampe', 'w:taklampa', 'loftslampe']].map((x) => [...x, x[1], x[3]]);
      const og = ['Børn lærer at læse.', 'Børn hinker i frikvarteret.', 'Der er en lærer.', 'Børn sjipper i skolegården.', 'Børn lærer at regne.'], kun = ['Børn dypper pennen i blæk.', 'Læreren fyrer op i kakkelovnen.', 'De mindste skriver på en lille tavle.', 'Petroleumslampen lyser i klassen.'];
      const tri = (n, a, b) => c.tri('Var det i skolen før, eller er det nu? Sæt ring om.', ['før', 'nu'], [FO, NU], n, { min: a, max: b });
      if (lv === 1) return [tri(4, 66, 88), c.dessine('Tegn jeres egen klasse.', '', { min: 190, max: 300 })];
      if (lv === 2) return [tri(4, 56, 66), c.relie('Hvad bruger vi nu i stedet? Træk streger.', R, 4, { min: 60, max: 74, lw: 270, rw: 270 })];
      return [c.relie('Hvad bruger vi nu i stedet? Træk streger.', R, 3, { min: 52, max: 62, lw: 270, rw: 270 }), c.vf('Kun før eller også nu? Sæt ring om.', og, kun, 3, { labels: ['også nu', 'kun før'], min: 42, max: 48 }), c.ecris('Ville du gerne have gået i skole dengang? Hvorfor?', 1, '')];
    } });

  P.push({ id: 'G1-022', per: 2, title: 'Hjemme for hundrede år siden', but: 'Sammenligne et hjem for hundrede år siden med et hjem i dag.',
    ins: ['Find tingen på billedet. Skriv bogstavet. Hvad bruger vi nu? Træk streger.', 'Find seks ting. Skriv bogstavet. Hvad bruger vi nu? Træk streger.', 'Skriv bogstavet. Hvad brugte man det til? Skriv. Hvad ville du prøve?'],
    how: 'Se på billedet sammen, og sæt navn på det, I kender. Besøg et lokalt museum, eller lån gamle billeder på biblioteket.',
    know: 'For hundrede år siden lavede mange mad på et komfur, der blev fyret med brænde. Vandet blev hentet i spande ved en pumpe eller en brønd. En petroleumslampe gav lys om aftenen, og lokummet lå i gården. En slagbænk var bænk om dagen og seng om natten. Mange børn havde ikke deres egen seng. Nogle fik elektrisk lys før andre.',
    safe: 'Tal pænt om det: Nogle steder har man stadig brændeovn og lokum, for eksempel i et sommerhus.',
    lv: (lv, c) => {
      const TT = { vedspis: ['w:vedspis', 'komfur', 'w:spis', 'elkomfur'], vattenhink: ['w:vattenhink', 'vandspand', 'w:kran', 'vandhane'], fotogen: ['w:fotogen', 'petroleumslampe', 'w:taklampa', 'loftslampe'], soffa: ['w:soffa', 'slagbænk', 'w:sang', 'seng'], tvattbalja: ['w:tvattbalja', 'vaskebalje', 'w:tvattmaskin', 'vaskemaskine'], utedass: ['w:utedass', 'lokum', 'w:toalett', 'toilet'] };
      const ids = Object.keys(TT), use = lv === 1 ? c.prends(ids, 4) : lv === 3 ? c.prends(ids, 3) : ids, bog = c.melange('ABCDEF'.slice(0, use.length).split('')), L = Object.fromEntries(use.map((k, i) => [k, bog[i]]));
      const bil = { ...c.art('Sådan kunne et køkken se ud for hundrede år siden.', () => `<div style="display:flex;justify-content:center">${require('./_sv-world-1-art2.js').kitchen(lv === 3 ? 510 : 610, L)}</div>`, { min: lv === 3 ? 176 : 210, words: bog }), plain: true, kind: 'art' };
      const find = c.lettres('Find tingen på billedet. Skriv bogstavet.', use.map((k) => [TT[k][1], L[k]]), { cols: lv === 1 ? 2 : 3, min: 42, max: 52 });
      const R = ids.filter((k) => k !== 'soffa').map((k) => [TT[k][0], TT[k][1], TT[k][2], TT[k][3], TT[k][1], TT[k][3]]);
      const til = [['w:vedspis', 'På komfuret lavede man', 'mad'], ['w:vattenhink', 'I spanden bar man', 'vand'], ['w:fotogen', 'Petroleumslampen gav', 'lys'], ['w:tvattbalja', 'I baljen vaskede man', 'tøj']];
      if (lv === 1) return [bil, find, c.relie('Hvad bruger vi nu? Træk streger.', R, 3, { min: 58, max: 76, lw: 260, rw: 260 })];
      if (lv === 2) return [bil, find, c.relie('Hvad bruger vi nu? Træk streger.', R, 3, { min: 52, max: 58, lw: 260, rw: 260 })];
      return [bil, find, c.mots('Hvad brugte man det til? Skriv.', til, 3, { min: 52, max: 60 }), c.ecris('Hvad ville du gerne prøve i det gamle køkken?', 1, 'Jeg ville gerne prøve')];
    } });

  P.push({ id: 'G1-656', replaces: true, per: 2, title: 'Hvad fortæller et gammelt postkort?', but: 'Finde spor fra gamle dage på en tegning og et gammelt postkort.',
    ins: ['Se på gaden fra 1905. Hvad ser du? Sæt kryds. Tegn en gade nu.', 'Se på postkortet. Find stedet, året og navnet. Sæt kryds.', 'Se på postkortet. Sæt kryds. Skriv et postkort til en ven.'],
    how: 'Se på arket i to minutter uden at tale. Bagefter siger hvert barn én ting, det kan se, og én ting, det undrer sig over. Skriv til sidst et rigtigt postkort.',
    know: 'Postkort og billeder er spor fra gamle dage. Stemplet viser, hvor og hvornår kortet blev sendt. På frimærket var der tit et billede af kongen. Kortet og gaden er tegnet til arket. Tag gerne et ægte kort med.',
    lv: (lv, c) => {
      const m = D.postkort(c.no), gade = { ...c.grand('Sådan kunne en gade se ud i 1905.', 'gammelgade', [660, 230], () => D.gammelgade(c.no), { min: 200, max: 240, words: [c.no] }), plain: true }, kort = (a, b) => ({ ...c.grand('Et postkort fra gamle dage.', 'postkort', [660, 250], () => m.svg, { min: a, max: b, words: [m.sign] }), plain: true });
      const ja = [['farm animals/horse', 'en hest'], ['!vogn', 'en vogn'], ['!lyktestolpe', 'en gadelygte']], nej = [['vehicles/car', 'en bil'], ['toys/bicycle', 'en cykel'], ['1:smartphone', 'en mobil']];
      if (lv === 1) return [gade, c.coche('Hvad ser du på billedet? Sæt to krydser.', ja, nej, 2, 2, { cols: 4, min: 120, max: 150 }), c.dessine('Hvad ser du i en gade nu? Tegn.', '', { min: 130, max: 260 })];
      const sp = K.ask('Se på postkortet. Sæt kryds.', m.sporg.slice(0, lv === 2 ? 4 : 2), {});
      if (lv === 2) return [kort(220, 260), sp];
      return [kort(200, 230), sp, c.grand('Skriv et postkort til et menneske, du holder af.', 'tomtkort', [660, 200], () => D.tomtkort(), { min: 190, max: 210, key: 'barnets egen hilsen' })];
    } });

  P.push({ id: 'G1-766', per: 2, title: 'Årets højtider på årshjulet', but: 'Kende højtider og fester og finde dem på et årshjul.',
    ins: ['Hvilken fest er det? Træk streger. Tegn en dag, der er vigtig for dig.', 'Se på årshjulet. Skriv bogstavet ved festen. Hvornår er den? Sæt kryds.', 'Skoleåret begynder i august. Skriv 1 til 5. Sæt kryds. Skriv om en fest.'],
    how: 'Lav et stort årshjul på gulvet med de tolv måneder. Børnene lægger billeder af festerne ved den rigtige måned. Spørg også, hvilke andre fester klassens familier holder.',
    know: 'Fastelavn, påske og pinse flytter sig hvert år, for påsken følger månen. Allehelgen er den første søndag i november, og jul er altid den 25. december. Sankt Hans aften er den 23. juni. Muslimernes eid flytter sig cirka 11 dage tidligere hvert år og kan derfor ligge i alle måneder.',
    safe: 'Nogle familier holder andre fester end dem på arket, og nogle holder ingen. Barnet må også tegne en helt almindelig dag.',
    lv: (lv, c) => {
      const V = { hk: ['su/jul-visemannen', 'helligtrekonger', 1], fa: ['su/toendeslagning', 'fastelavn', 2], pa: ['easter/egg', 'påske', 3.5], sh: ['su/sankthans-baal', 'Sankt Hans', 6], ho: ['su/roggen', 'høstgudstjeneste', 9], al: ['w:ljusgrav', 'allehelgen', 11], ju: ['!juletre', 'jul', 12] }, IDS = Object.keys(V);
      const S5 = [['fa', 'pa', 'sh', 'al', 'ju'], ['pa', 'sh', 'ho', 'al', 'ju'], ['hk', 'fa', 'pa', 'sh', 'ju'], ['fa', 'pa', 'sh', 'ho', 'ju'], ['hk', 'pa', 'sh', 'ho', 'al']][(c.no - 1) % 5];
      const q = [['Hvilken måned er Sankt Hans i?', 'juni', ['december', 'februar']], ['Hvilken måned er jul i?', 'december', ['juni', 'marts']], ['Hvilken fest er om efteråret?', 'allehelgen', ['Sankt Hans', 'fastelavn']], ['Hvilken måned er allehelgen i?', 'november', ['september', 'januar']], ['Hvilken fest falder på samme dato hvert år?', 'jul', ['påske', 'fastelavn']]];
      const bog = c.melange('ABCDE'.split('')), at = Object.fromEntries(S5.map((k, i) => [k, bog[i]]));
      if (lv === 1) return [c.relie('Hvilken fest er det? Træk streger.', navn(S5.map((k) => V[k])), 4, { min: 78, max: 100, lw: 200, rw: 290 }), c.dessine('Tegn en dag, der er vigtig for dig.', '', { min: 170, max: 280 })];
      if (lv === 2) return [{ ...c.grand('Her er årets fester på et hjul.', 'aarshjul', [660, 290], () => D.aarshjul(Object.fromEntries(S5.map((k) => [V[k][2], at[k]]))), { min: 270, max: 292, words: [S5.join(), bog.join()] }), plain: true }, c.lettres('Hvilket bogstav har festen? Skriv.', c.melange(S5).map((k) => [Stort(V[k][1]), at[k]]), { cols: 2, min: 46, max: 56 }), c.q('Hvornår er festen? Sæt kryds.', q, 1)];
      const sk = ['ho', 'al', 'ju', 'hk', 'fa', 'pa', 'sh'].filter((k) => S5.includes(k));
      return [c.etapes('Skoleåret begynder i august. Hvilken fest kommer først? Skriv 1 til 5.', sk.map((k) => [V[k][0], Stort(V[k][1]), V[k][1]]), { cols: 2, min: 60, max: 74 }), c.q('Hvad er rigtigt? Sæt kryds.', q, 2), c.ecris('Skriv om en dag, der er vigtig for dig.', 2, 'En vigtig dag for mig er')];
    } });

  const MO = [['!morten1', 'Morten deler sin kappe med en tigger.', 'kappe'], ['!morten2', 'Folk vil have ham til biskop.', 'folk'], ['!morten3', 'Morten gemmer sig hos gæssene.', 'gemmer'], ['!morten4', 'Gæssene skræpper, og folk finder ham.', 'skræpper'], ['!morten5', 'Morten bliver biskop.', 'biskop']];
  P.push({ id: 'G1-180', slug: 'saint-martin-and-the-geese', en: { title: 'Saint Martin and the geese', instruction: 'Hear the legend. What happens first? Write 1, 2 and 3. Draw.', l: ['Hear the legend. What happens first? Write 1, 2 and 3. Draw.', 'Hear the legend. Write 1 to 5. What is right? Check one box.', 'Hear the legend. Write 1 to 5. Legend or custom today? Circle it. Write.'] }, per: 2, title: 'Mortensaften: Morten og gæssene', but: 'Genfortælle legenden om Morten og vide, hvad vi gør Mortensaften.',
    ins: ['Hør legenden. Hvad sker først? Skriv 1, 2 og 3. Tegn.', 'Hør legenden. Skriv 1 til 5. Hvad er rigtigt? Sæt kryds.', 'Hør legenden. Skriv 1 til 5. Legende eller skik i dag? Sæt ring om. Skriv.'],
    how: 'Fortæl legenden roligt, og vis billederne imens. Lad børnene lave gæssenes skræppen. Tal til sidst om, hvad der er en fortælling, og hvad vi gør i dag.',
    know: 'Mortensaften er den 10. november. Morten er det danske navn for Martin, som var biskop i byen Tours i Frankrig. En legende er en gammel fortælling, som ingen kan vide, om er sand. Før spiste man gåsesteg, men i dag spiser mange andesteg.',
    safe: 'Ikke alle familier holder Mortensaften, og nogle spiser ikke kød. Tal om det med respekt.',
    read: ['Legenden fortæller: Morten mødte en tigger, der frøs. Han skar sin kappe over og gav tiggeren det halve. Folk syntes så godt om Morten, at de ville have ham til biskop. Det turde han ikke, så han gemte sig hos gæssene. Men gæssene skræppede så højt, at folk fandt ham. Så blev Morten biskop.'],
    lv: (lv, c) => {
      const tre = [[0, 2, 4], [0, 1, 2], [1, 3, 4], [0, 3, 4], [1, 2, 3]][(c.no - 1) % 5].map((i) => MO[i]), ord = 'Hvad sker først i legenden?';
      const q = [['Hvorfor spiser mange andesteg Mortensaften?', 'Det er en gammel skik med gæssene fra legenden.', ['Ænderne er sultne om efteråret.', 'Morten kunne godt lide at bade.']], ['Hvorfor gemte Morten sig?', 'Han turde ikke blive biskop.', ['Han var bange for tiggeren.', 'Han legede med børnene.']], ['Hvordan fandt folk Morten?', 'De hørte gæssene.', ['De så hans spor.', 'Tiggeren sagde det.']], ['Hvorfor gav Morten tiggeren det halve af sin kappe?', 'Tiggeren frøs.', ['Kappen var for stor.', 'Kappen var grim.']]];
      const sag = [['', 'Morten deler sin kappe.'], ['', 'Morten gemmer sig hos gæssene.'], ['', 'Gæssene skræpper højt.'], ['', 'Folk finder Morten.']], skik = [['', 'Mange familier spiser andesteg.'], ['', 'Vi fejrer dagen den 10. november.'], ['', 'Vi fortæller om Morten i skolen.']];
      if (lv === 1) return [c.ordre(ord + ' Skriv 1, 2 og 3.', tre, { max: 230 }), c.dessine(c.un(['Tegn Morten hos gæssene.', 'Tegn en gås, der skræpper.', 'Tegn Morten og tiggeren.', 'Tegn det sted, hvor Morten gemmer sig.', 'Tegn tre gæs.']), '', { min: 170, max: 300 })];
      if (lv === 2) return [c.etapes(ord + ' Skriv 1 til 5.', MO, { min: 56, max: 66 }), { ...c.q('Hvad er rigtigt? Sæt kryds.', q, 1, { stack: true }) }];
      return [c.etapes(ord + ' Skriv 1 til 5.', MO, { min: 56, max: 60 }), c.tri('Er det legenden, eller er det en skik i dag? Sæt ring om.', ['legende', 'skik'], [sag, skik], 3, { min: 38, max: 44 }), c.ecris('Skriv én sætning om det, Morten gjorde.', 1, 'Morten')];
    } });

  P.push({ id: 'G1-775', per: 2, title: 'Advent, Lucia og jul', but: 'Fortælle om december: hvad hører til højtiden, og hvad er en skik?',
    ins: ['Hvilket ord passer til billedet? Træk streger. Tegn noget fra december.', 'Hvilket ord passer? Træk streger. Fortælling eller skik? Sæt kryds.', 'Skriv ordet. Fortælling eller skik? Sæt ring om. Sæt kryds ved svaret.'],
    how: 'Tænd et batterilys mere hver uge i advent, og tæl dem. Flet et julehjerte af papir. Børnene fortæller, hvad de selv laver i december.',
    know: 'Advent betyder komme: Kristne venter på jul i fire søndage. Luciadag er den 13. december, og luciaoptoget kom til Danmark fra Sverige i 1944. Den 24. december danser mange familier om juletræet. Den, der finder mandlen i risalamanden, får mandelgaven.',
    safe: 'Ikke alle familier holder jul. Spørg: Hvad kan du lide at lave om vinteren? Brug batterilys i klassen.',
    lv: (lv, c) => {
      const O = [['su/adventskrans-fire-lys', 'adventskrans'], ['su/luciatag', 'luciaoptog'], ['!juletre', 'juletræ'], ['su/julehjerte', 'julehjerte'], ['su/risengrod', 'risengrød'], ['su/da-nisse', 'nisse']];
      const fort = [['su/jul-stall', 'barnet i krybben'], ['su/jul-herdar', 'hyrderne og englen'], ['su/jul-visemannen', 'de vise mænd']], skik = [['!juletre', 'juletræet'], ['su/da-nisse', 'nissen'], ['su/risengrod', 'risengrøden'], ['su/julehjerte', 'julehjertet']];
      const q = [['Hvor mange lys er der i en adventskrans?', 'fire', ['to', 'ti']], ['Hvornår er det luciadag?', 'den 13. december', ['den 1. december', 'den 24. december']], ['Hvornår er det juleaften?', 'den 24. december', ['den 13. december', 'den 31. december']], ['Hvad gemmer mange i risalamanden?', 'en mandel', ['en nød med skal', 'en mønt']], ['Hvad fletter mange af papir?', 'julehjerter', ['juletræer', 'adventslys']]];
      const tri = (n, a, b) => c.tri('Er det fra Bibelens fortælling, eller er det en skik?', ['fortælling', 'skik'], [fort, skik], n, { table: true, colW: 96, min: a, max: b, seat: { rows: [[0, 1, 0, 1], [1, 0, 0, 1], [0, 1, 1, 0], [1, 0, 1, 0], [0, 0, 1, 1]], first: 2 } });
      if (lv === 1) return [c.relie('Hvilket ord passer til billedet? Træk streger.', navn(O), 4, { min: 78, max: 100, lw: 200, rw: 280 }), c.dessine('Tegn noget, du kan lide i december.', '', { min: 170, max: 280 })];
      if (lv === 2) return [c.relie('Hvilket ord passer til billedet? Træk streger.', navn(O), 4, { min: 58, max: 72, lw: 200, rw: 280 }), tri(4, 56, 70)];
      return [c.mots('Hvad er det? Skriv.', O.map(([f, n]) => [f, '', n]), 4, { cols: 2, min: 60, max: 72 }), c.vf('Er det fra Bibelens fortælling, eller er det en skik? Sæt ring om.', ['En engel taler til hyrderne.', 'Barnet bliver lagt i en krybbe.', 'De vise mænd følger en stjerne.', 'Maria og Josef rejser til Betlehem.'], ['Mange danser om juletræet.', 'Nissen får grød på loftet.', 'Klassen går i luciaoptog.', 'Børn hænger hjerter på træet.'], 4, { labels: ['fortælling', 'skik'], min: 42, max: 52 }), c.q('Hvad er rigtigt? Sæt kryds.', q, 1)];
    } });

  const JU = [['su/jul-angel', 'En engel kommer til Maria.', 'engel'], ['su/jul-resan', 'Maria og Josef rejser til Betlehem.', 'rejse'], ['su/jul-stall', 'Jesus bliver født og ligger i en krybbe.', 'krybbe'], ['su/jul-herdar', 'Hyrderne hører nyheden.', 'hyrder'], ['su/jul-visemannen', 'De vise mænd følger stjernen.', 'vise mænd']];
  P.push({ id: 'G1-776', per: 2, title: 'Juleevangeliet: Bibelen fortæller', but: 'Genfortælle juleevangeliet i den rigtige rækkefølge.',
    ins: ['Hør fortællingen. Hvad sker først? Skriv 1, 2 og 3. Tegn.', 'Hør fortællingen. Skriv 1 til 5. Sæt kryds ved svaret.', 'Hør fortællingen. Skriv 1 til 6. Rigtigt eller forkert? Sæt ring om. Skriv.'],
    how: 'Fortæl roligt, og vis billederne imens. Hold en pause: Hvad sker der nu? Til sidst fortæller børnene historien for en makker med egne ord.',
    know: 'Bibelen fortæller, at Jesus blev født i Betlehem, og derfor fejrer kristne jul. Fortællingen om hyrderne står i Lukasevangeliet, og fortællingen om de vise mænd står i Matthæusevangeliet. Også Koranen fortæller om Maria og Jesus.',
    safe: 'I lærer en fortælling at kende. Børnene skal ikke bede eller sige, hvad de tror på.',
    read: ['Bibelen fortæller: En engel kom til Maria i Nazaret og sagde, at hun skulle have et barn. Maria og Josef måtte rejse til Betlehem. Der var ikke plads til dem på herberget. Jesus blev født, og Maria lagde ham i en krybbe. Ude på marken hørte hyrderne nyheden om natten, og de gik hen for at se barnet. Langt borte så de vise mænd en stjerne. De fulgte den og kom med gaver.'],
    lv: (lv, c) => {
      const q = [['Hvorfor lå Jesus i en krybbe?', 'Der var ikke plads på herberget.', ['Det var for varmt udenfor.', 'Der var ingen huse i byen.']], ['Hvad havde de vise mænd med?', 'gaver', ['får', 'bøger']], ['Hvor boede Maria først?', 'i Nazaret', ['i Betlehem', 'i Rom']], ['Hvor var hyrderne, da de hørte nyheden?', 'på marken', ['i en båd', 'på torvet']], ['Hvorfor fejrer kristne jul?', 'De husker, at Jesus blev født.', ['De ønsker sig meget sne.', 'De fejrer det nye år.']]];
      const ja = ['De vise mænd fulgte en stjerne.', 'Hyrderne hørte nyheden om natten.', 'Maria lagde barnet i en krybbe.', 'Englen kom til Nazaret.'], nej = ['Hyrderne var på torvet.', 'Hyrderne blev på marken og sov.', 'De vise mænd boede ved siden af krybben.', 'Jesus blev født i Nazaret.'];
      const seks = ['En engel kommer til Maria.', 'Maria og Josef rejser.', 'Der er ikke plads på herberget.', 'Jesus bliver født.', 'Hyrderne hører nyheden.', 'De vise mænd kommer med gaver.'].map((t, i) => ['', t, ['engel', 'rejse', 'herberg', 'født', 'hyrder', 'vise mænd'][i]]), ord = 'Hvad sker først i fortællingen?';
      if (lv === 1) return [c.ordre(ord + ' Skriv 1, 2 og 3.', [[0, 1, 2], [1, 2, 4], [0, 2, 3], [1, 2, 3], [0, 1, 4]][(c.no - 1) % 5].map((i) => JU[i]), { max: 240 }), c.dessine(c.un(['Tegn det, du husker bedst.', 'Tegn krybben.', 'Tegn stjernen og de vise mænd.', 'Tegn hyrderne på marken.', 'Tegn rejsen til Betlehem.']), '', { min: 170, max: 360 })];
      if (lv === 2) return [c.etapes(ord + ' Skriv 1 til 5.', JU, { min: 54, max: 66 }), c.q('Hvad fortæller Bibelen? Sæt kryds.', q, 1)];
      return [c.etapes(ord + ' Skriv 1 til 6.', seks, { cols: 2, min: 50, max: 60 }), c.vf('Rigtigt eller forkert i fortællingen? Sæt ring om.', ja, nej, 3, { min: 40, max: 48 }), c.ecris('Skriv én sætning fra fortællingen.', 1, '')];
    } });

  return P;
};
