/**
 * _da-world-1-f.js: 1. klasse, klassen og trafikken (regler, venner, drilleri og mobning, at lære, klassemøde, alle må, skolevej, refleks, bane, nødkort).
 */
'use strict';
const D = require('./_da-world-1-art.js');
module.exports = (K) => {
  const P = [], JN = ['ja', 'nej'];

  P.push({ id: 'G1-653', replaces: true, per: 1, title: 'Regler på forskellige steder', but: 'Fortælle, hvilke regler der gælder forskellige steder, og hvorfor.',
    ins: ['Hvilken regel passer til stedet? Træk streger. Tegn et sted og en regel.', 'Hvilken regel passer? Træk streger. Hvor er børnene? Sæt kryds.', 'Hvor er børnene? Sæt kryds. Hvorfor har vi reglen? Sæt kryds. Skriv.'],
    how: 'Gå en regelrunde på skolen: gangen, garderoben, spisepladsen og legepladsen. Spørg hvert sted: Hvordan er vi her? Hvorfor?',
    know: 'Nogle regler står i loven, for eksempel at man skal bruge sele i bilen. Andre bestemmer stedet selv, for eksempel i svømmehallen. En god regel har en grund, som et barn kan forstå.',
    lv: (lv, c) => {
      const R = [['P:bibliotek', 'bibliotek', 'c:viska', 'Vi taler stille.'], ['!svommehall', 'svømmehal', '!suihku', 'Vi vasker os først.'], ['c:skog', 'skov', '!band', 'Vi har hunden i snor.'], ['vehicles/bus', 'bus', 'c:buss', 'Vi sidder ned, når den kører.'], ['!kryssfelt', 'fodgængerfelt', '6:tv-regarde', 'Vi ser os godt for.']];
      const q = [['»Husk at aflevere bøgerne til tiden.«', 'på biblioteket', ['i skoven', 'i gymnastiksalen']], ['»Vask dig, før du går i vandet.«', 'i svømmehallen', ['på biblioteket', 'i bussen']], ['»Bliv siddende, til vi holder stille.«', 'i bussen', ['i skoven', 'på biblioteket']], ['»Lad blomsterne stå, så andre også kan se dem.«', 'i skoven', ['i svømmehallen', 'i klassen']], ['»Ræk hånden op, når du vil sige noget.«', 'i klassen', ['i bussen', 'i skoven']]];
      const w = [['Hvorfor vasker vi os, før vi bader?', 'Så holder vandet sig rent.', ['Så bliver vandet varmere.', 'Så kan vi dykke dybere.']], ['Hvorfor taler vi stille på biblioteket?', 'Så kan andre læse i ro.', ['Så kommer der flere bøger.', 'Så lukker biblioteket senere.']], ['Hvorfor sidder vi ned i bussen?', 'Så falder vi ikke, når den bremser.', ['Så kører bussen hurtigere.', 'Så bliver sædet varmt.']], ['Hvorfor tager vi affaldet med hjem fra skoven?', 'Så er der rent for dyr og mennesker.', ['Så bliver tasken tungere.', 'Så vokser træerne ikke.']]];
      if (lv === 1) return [c.relie('Hvilken regel passer til stedet? Træk streger.', R, 4, { min: 70, max: 88, lw: 284, rw: 320 }), c.dessine('Tegn et sted og en regel, der gælder der.', '', { min: 160, max: 280 })];
      if (lv === 2) return [c.relie('Hvilken regel passer til stedet? Træk streger.', R, 5, { min: 60, max: 72, lw: 284, rw: 320 }), c.q('Hvor er børnene? Sæt kryds.', q, 2)];
      return [c.q('Hvor er børnene? Sæt kryds.', q, 2), c.q('Hvorfor har vi reglen? Sæt kryds.', w, 2, { stack: true }), c.ecris(`Skriv en regel, der passer ${c.un(['på legepladsen', 'i garderoben', 'i gymnastiksalen', 'på en tur i skoven', 'i jeres klasse'])}.`, 1, 'Her')];
    } });

  P.push({ id: 'G1-836', per: 1, title: 'At få venner og blive gode venner igen', but: 'Finde ord, når man vil være med i en leg eller være venner igen.',
    ins: ['Er det venligt? Sæt ring om. Tegn dig og en ven i frikvarteret.', 'Hvad kan du sige eller gøre? Sæt kryds. Skriv 1, 2, 3 og 4.', 'Hjælper det efter et skænderi? Sæt ring om. Sæt kryds. Skriv.'],
    how: 'Øv sætningerne i rundkreds: »Må jeg være med?« »Undskyld.« »Skal vi begynde forfra?« To børn spiller et lille skænderi og finder en slutning, begge kan lide.',
    know: 'Man behøver ikke at være bedste venner med alle, men man kan være venlig mod alle. Det er svært for mange at spørge, om de må være med. Nogle skoler har en venskabsbænk: Den, der sidder der, vil gerne lege.',
    safe: 'Hold øje med et barn, der tit er alene, og tal med det på tomandshånd. Bed det ikke om at fortælle om det foran klassen.',
    lv: (lv, c) => {
      const ja = [['k:bjuder', '»Kom og vær med!«'], ['k:trostar', '»Er du ked af det?«'], ['k:hjalpupp', '»Skal jeg hjælpe dig op?«'], ['k:fraga', '»Må jeg være med?«'], ['k:delar', '»Vi kan dele farverne.«']], nej = [['k:skrattar', '»Ha ha, du græder!«'], ['k:knuffar', '»Gå væk med dig!«'], ['k:river', '»Dit tårn er grimt.«'], ['6:sol-tire', '»Giv mig den, den er min!«'], ['k:ensam', '»Du må ikke være med.«']];
      const S = [['k:b1', 'Børnene skændes om gyngen.', 'skændes'], ['k:b2', 'De stopper.', 'stopper'], ['k:b3', 'De taler om det.', 'taler'], ['k:b6', 'De gynger på skift.', 'gynger']];
      const q = [['De andre bygger en hule. Du har også lyst. Hvad siger du?', '»Må jeg være med?«', ['»Jeg ødelægger jeres leg!«', '»I er dumme.«']], ['Du kom til at skubbe en ven. Hvad siger du?', '»Undskyld! Slog du dig?«', ['»Det var din egen skyld.«', '»Du må ikke græde.«']], ['Et barn er alene i frikvarteret. Hvad gør du?', 'Jeg spørger, om vi skal lege.', ['Jeg går i en stor bue udenom.', 'Jeg peger og griner.']], ['I har været uvenner. Hvad kan du sige?', '»Skal vi begynde forfra?«', ['»Jeg taler aldrig med dig mere.«', '»Jeg vandt, og du tabte.«']]];
      const hj = ['Vi lytter til hinanden.', 'Jeg siger undskyld og mener det.', 'Vi finder på noget, som begge kan lide.', 'Vi beder en voksen om hjælp.'], ik = ['Vi råber, til den ene græder.', 'Jeg vender ryggen til og griner.', 'Jeg fortæller alle, at det er hans skyld.', 'Jeg gemmer hendes jakke.'];
      if (lv === 1) return [c.vf('Er det venligt? Sæt ring om.', ja, nej, 4, { labels: JN, min: 64, max: 84 }), c.dessine('Tegn dig og en ven i frikvarteret.', '', { min: 180, max: 300 })];
      if (lv === 2) return [c.q('Hvad kan du sige eller gøre? Sæt kryds.', q, 3, { stack: true }), c.ordre('Hvad sker først? Skriv 1, 2, 3 og 4.', S, { cols: 4, min: 150, max: 180 })];
      return [c.vf('Hjælper det efter et skænderi? Sæt ring om.', hj, ik, 4, { labels: JN, min: 42, max: 54 }), c.q('Hvad kan du sige eller gøre? Sæt kryds.', q, 2, { stack: true }), c.ecris('Skriv noget rart til et barn i klassen.', 1, 'Jeg kan godt lide, når')];
    } });

  P.push({ id: 'G1-838', pligt: true, per: 1, title: 'Leg, drilleri eller mobning?', but: 'Se forskel på leg og mobning og vide, hvem man kan sige det til.',
    ins: ['Er legen sjov for alle? Sæt ring om. Hvem kan du sige det til? Sæt kryds.', 'Er det leg, eller skal det stoppe? Sæt ring om. Sæt kryds. Tegn.', 'Er det leg, eller skal det stoppe? Sæt ring om. Sæt kryds. Skriv.'],
    how: 'Læs sætningerne roligt, og tal om én ad gangen. Spørg: Er det sjovt for alle? Kan den anden sige stop? Sker det igen og igen?',
    know: 'I en leg har alle det sjovt, og stop betyder stop. Drilleri er kun sjovt, hvis begge griner, og det holder op, når den ene siger stop. Mobning gør ondt, det sker igen og igen, og det er svært at stoppe alene. Alle danske skoler skal have en plan mod mobning, en antimobbestrategi. Et barn kan også ringe til BørneTelefonen på 116 111.',
    safe: 'Brug ikke børn fra klassen som eksempler. Fortæller et barn om mobning, så tal med det alene, og følg skolens antimobbestrategi.',
    lv: (lv, c) => {
      const sjov = [['k:b6', 'Børnene gynger på skift.'], ['k:bygger', 'Børnene bygger sammen.'], ['k:bjuder', 'Alle bliver budt med.'], ['P:sjunger', 'Børnene synger sammen.']], ikke = [['k:skrattar', 'De griner ad den samme hver dag.'], ['k:ensam', 'Én må aldrig være med.'], ['k:knuffar', 'Én bliver skubbet igen og igen.']];
      const ls = ['Børnene løber om kap, og alle griner.', 'Børnene bygger en hule, og alle er med.', 'Emil siger stop, og legen stopper med det samme.', 'Børnene leger tagfat, og alle skiftes til at være den.'], ms = ['Almas hue bliver gemt hver dag.', 'De siger grimme ting til Noah hele ugen.', 'De andre må altid være med, men Freja må aldrig.', 'Emil siger stop, men de skubber ham igen.'];
      const q = [['Du ser, at et barn bliver mobbet. Hvad gør du?', 'Jeg henter en voksen.', ['Jeg ser væk og går min vej.', 'Jeg griner sammen med de andre.']], ['Et barn bliver mobbet igen og igen. Hvad er sandt?', 'Det er ikke barnets skyld.', ['Barnet skal bare finde sig i det.', 'Det holder op, hvis barnet tier stille.']], ['Du har sagt det, men mobningen bliver ved. Hvad gør du?', 'Jeg siger det igen til en voksen.', ['Jeg fortæller det aldrig mere.', 'Jeg bliver væk fra skolen.']], ['Er det sladder at fortælle en voksen om mobning?', 'Nej, det er at hjælpe.', ['Ja, man skal klare det alene.', 'Ja, når man går i 1. klasse.']]];
      const hvem = c.liste('Hvem kan du sige det til? Du må gerne sætte flere krydser.', c.melange([['1:prof', 'en lærer'], ['f:mammapappa', 'de voksne hjemme'], ['su/skolskoterska', 'sundhedsplejersken'], ['1:grandsparents', 'bedsteforældre']]), { cols: 2, min: 72, max: 100 });
      if (lv === 1) return [c.vf('Er legen sjov for alle? Sæt ring om.', sjov, ikke, 4, { labels: JN, min: 66, max: 86 }), hvem];
      const v = (a, b) => c.vf('Er det leg, eller skal det stoppe? Sæt ring om.', ls, ms, 3, { labels: ['leg', 'skal stoppe'], min: a, max: b });
      if (lv === 2) return [v(46, 58), c.q('Hvad er rigtigt? Sæt kryds.', q, 2, { stack: true }), c.dessine('Tegn en voksen, du kan sige det til.', '', { min: 90, max: 170 })];
      return [v(46, 56), c.q('Hvad er rigtigt? Sæt kryds.', q, 2, { stack: true }), c.ecris('Hvad kan du gøre, når et barn er alene i frikvarteret?', 2, 'Jeg kan')];
    } });

  P.push({ id: 'G1-837', per: 1, title: 'Vi lærer på hver vores måde', but: 'Fortælle, hvad der hjælper mig og andre med at lære noget nyt.',
    ins: ['Hvad hjælper? Træk streger. Hvad hjælper dig? Sæt kryds.', 'Hvad hjælper? Træk streger. Hvad hjælper dig? Sæt kryds. Tegn.', 'Hvad kan hjælpe? Sæt kryds. Hvad hjælper dig? Sæt kryds, og skriv.'],
    how: 'Vis de ting, der kan hjælpe i klassen: høreværn, lydbog, lup og et kort til en pause. Alle prøver dem. Så bliver det helt almindeligt at bruge det, man har brug for.',
    know: 'Nogle har brug for ro, nogle for mere tid, nogle for et høreapparat, og nogle for at bevæge sig. Et barn, der er ved at lære dansk, har glæde af billeder og rolig tale. Et hjælpemiddel er ligesom et par briller: Med det kan man være med.',
    safe: 'Brug ikke børn fra klassen som eksempler. Ingen skal fortælle, hvad der er svært.',
    lv: (lv, c) => {
      const R = [['!stoy', 'Der er meget larm.', 'w:horselkapor', 'høreværn'], ['!smaabok', 'Bogstaverne er små.', 'o:lupp', 'en lup'], ['!uroligstol', 'Det er svært at sidde stille.', 'c:springa#3', 'en pause med bevægelse'], ['!langtekst', 'Teksten er lang.', 'w:ljudbok', 'en lydbog']].map((x) => [...x, x[1], x[3]]);
      const H = [['w:horselkapor', 'når der er ro'], ['w:ljudbok', 'når jeg lytter'], ['c:springa#3', 'når jeg bevæger mig'], ['!lesesammen', 'når vi er to sammen'], ['c:handupp', 'når jeg spørger'], ['P:malarbord', 'når jeg tegner']];
      const q = [['Clara bruger høreapparat. Hvad hjælper hende?', 'Den, der taler, ser på hende.', ['Den, der taler, står bag hende.', 'Alle taler på én gang.']], ['Oskar skriver langsomt. Hvad hjælper ham?', 'Han får mere tid.', ['De andre siger, at han skal skynde sig.', 'Hans opgave bliver taget fra ham.']], ['Ida forstår ikke opgaven. Hvad hjælper hende?', 'Hun spørger en gang til.', ['Hun gemmer arket.', 'Hun lader, som om hun kan den.']], ['En ny elev er ved at lære dansk. Hvad hjælper eleven?', 'at se ordet sammen med et billede', ['at høre meget hurtig tale', 'at sidde helt alene']], ['Liam kører i kørestol. Hvad hjælper ham?', 'Gulvet er ryddet.', ['Døren er låst.', 'Taskerne ligger på gulvet.']]];
      const mig = (n, a, b) => c.liste('Hvad hjælper dig med at lære? Du må sætte flere krydser.', c.prends(H, n), { cols: 2, min: a, max: b });
      if (lv === 1) return [c.relie('Hvad hjælper? Træk streger.', R, 3, { min: 82, max: 104, lw: 320, rw: 270 }), mig(4, 72, 104)];
      if (lv === 2) return [c.relie('Hvad hjælper? Træk streger.', R, 4, { min: 66, max: 82, lw: 320, rw: 270 }), mig(4, 62, 78), c.dessine('Tegn det sted, hvor du lærer bedst.', '', { min: 88, max: 200 })];
      return [c.q('Hvad kan hjælpe? Sæt kryds.', q, 2, { stack: true }), mig(4, 60, 84), c.ecris('Hvornår lærer du bedst?', 1, 'Jeg lærer bedst, når')];
    } });

  P.push({ id: 'G1-773', per: 1, title: 'Klassemøde: forslag og afstemning', but: 'Tælle stemmer og forstå, hvordan en klasse beslutter noget sammen.',
    ins: ['Tæl stemmerne, og skriv tallet. Hvad vandt? Sæt kryds. Tegn dit forslag.', 'Tæl stemmerne, og skriv tallet. Sæt kryds. Rigtigt eller forkert? Sæt ring om.', 'Tæl stemmerne, og skriv tallet. Sæt kryds. Skriv dit forslag.'],
    how: 'Hold et rigtigt klassemøde om noget, børnene virkelig bestemmer, for eksempel fredagens leg. Vælg en ordstyrer. Alle har én stemme. Tæl stemmerne højt sammen.',
    know: 'Ved en afstemning vinder det forslag, der får flest stemmer, men man lytter også til de andre. Børn har ret til at sige deres mening. På mange skoler vælger klassen også nogen til elevrådet.',
    lv: (lv, c) => {
      const ALT = [['k:fotboll', 'fodbold'], ['P:sjunger', 'sang'], ['k:bygger', 'byggeklodser'], ['c:skog', 'skovtur'], ['P:malarbord', 'maling']];
      const v = c.prends(ALT, 3), t = [[[5, 3, 6], [3, 6, 4], [6, 2, 5], [2, 5, 4], [6, 4, 3]], [[7, 4, 8], [5, 8, 6], [8, 3, 6], [3, 7, 5], [8, 6, 4]], [[5, 1, 3], [1, 6, 3], [2, 5, 1], [6, 2, 1], [1, 2, 4]]][lv - 1][(c.no - 1) % 5], best = v[t.indexOf(Math.max(...t))][1], an = v.map((x) => x[1]).filter((x) => x !== best);
      const tab = c.art('Én streg er én stemme. Tæl, og skriv tallet.', (px) => D.stemmer(K, v.map((x, i) => [c.fig(x[0]), x[1], t[i]]), px), { min: 210, max: 270, key: v.map((x, i) => `${x[1]} ${t[i]}`).join(' · '), words: [v.map((x) => x[1]).join(), t.join()], wt: 1 });
      const o = an.slice(), r = c.no % 3; o.splice(r, 0, best); const mi = v[t.indexOf(Math.min(...t))][1], o2 = v.map((x) => x[1]).filter((x) => x !== mi), r2 = (c.no + 1) % 3; o2.splice(r2, 0, mi);
      const kys = K.ask('Se på stemmerne. Sæt kryds.', [{ q: 'Hvad fik flest stemmer?', o, r }].concat(lv > 1 ? [{ q: 'Hvad fik færrest stemmer?', o: o2, r: r2 }] : []), {});
      const alt = t.reduce((x, y) => x + y, 0), ero = Math.max(...t) - Math.min(...t), tal = (a, w, k) => { const x = w.map(String), rr = (c.no + k) % 3; x.splice(rr, 0, String(a)); return { o: x, r: rr }; };
      const kys3 = K.ask('Regn ud. Sæt kryds.', [{ q: 'Hvor mange stemmer er der i alt?', ...tal(alt, [alt - 2, alt === 10 ? 9 : alt + 1], 0) }, { q: `Hvor mange flere stemmer fik ${best} end ${mi}?`, ...tal(ero, [ero + 2, ero - 1], 2) }]);
      const s = ['Alle har én stemme.', 'Man må gerne være uenig på et klassemøde.', 'Forslaget med flest stemmer vinder.', 'Alle må komme med et forslag.'], u = ['Den ældste elev har to stemmer.', 'Kun læreren må stemme.', 'Den højeste i klassen vælger vinderen.', 'Den, der råber højest, bestemmer.'];
      if (lv === 1) return [tab, kys, c.dessine('Hvad vil du gerne lave på fredag? Tegn dit forslag.', '', { min: 180, max: 300 })];
      if (lv === 2) return [tab, kys, c.vf('Rigtigt eller forkert? Sæt ring om.', s, u, 3, { min: 42, max: 54 })];
      return [tab, kys3, c.ecris('Skriv dit eget forslag, og sig hvorfor.', 3, 'Jeg foreslår,')];
    } });

  P.push({ id: 'G1-021', per: 1, title: 'Hvem må? Alle må! Piger og drenge', but: 'Vide, at lege, farver og fritid er for alle.',
    ins: ['Hvad sker der på billedet? Træk streger. Tegn det, du gerne vil lære.', 'Hvad sker der? Træk streger. Rigtigt eller forkert? Sæt ring om.', 'Rigtigt eller forkert? Sæt ring om. Sæt kryds. Skriv, hvad du vil lære.'],
    how: 'Bed børnene rejse sig, hvis de kan lide fodbold, dans, at sy eller at bage. Se rundt: Hvem står op? Tal om, hvorfor nogen tror, at noget kun er for piger eller kun for drenge.',
    know: 'Børn hører tit, at en farve eller en leg kun er for piger eller kun for drenge. Det passer ikke. Alle må lege, lære og blive det, de gerne vil.',
    safe: 'Del ikke klassen i piger og drenge til opgaven. Ingen skal forklare, hvad de kan lide.',
    lv: (lv, c) => {
      const NV = ['Emil', 'Samir', 'Noah', 'Liam', 'Oskar'][(c.no - 1) % 5], O = [['k:fotboll', 'Amina spiller fodbold.'], ['!jaakiekko', 'Freja spiller ishockey.'], ['!tanssi', 'Otto danser.'], ['!ompelu', 'Aksel syr en pude.'], ['!polttopuut', 'Mor bærer brænde.'], ['!pinkkireppu', `${NV} har en lyserød taske.`]].map(([f, t]) => [f, '', '', t, t, t]);
      const s = ['Alle må græde, når det gør ondt.', 'Alle må danse ballet.', 'Håndbold er for alle.', 'En far kan sy gardiner.', 'En mor kan køre traktor.'], u = ['Lyserød er kun for piger.', 'Kun drenge må bygge huler.', 'Det er mødre, der skal lave mad.', 'Piger leger ikke med biler.', 'En pige må græde, men en dreng må ikke.'];
      const q = [['Et barn siger til Otto: »Dans er kun for piger.« Hvad kan du svare?', '»Alle må danse.«', ['»Så hold op med at danse.«', '»Så dans i smug derhjemme.«']], ['Freja vil være med til ishockey. Hvad siger du?', '»Kom og spil med!«', ['»Det er kun for drenge.«', '»Du må kun se på.«']], ['Hvem må vælge en lyserød taske?', 'alle, der kan lide den', ['kun børn, der går i børnehave', 'kun piger']], ['Hvem kan blive brandmand?', 'alle, der tager uddannelsen', ['kun mænd, der er rigtig høje', 'kun en brandmands søn']], ['Hvem kan lære at strikke?', 'alle, der øver sig', ['kun bedstemødre', 'kun piger']]];
      const rel = (n, a, b) => c.relie('Hvad sker der på billedet? Træk streger.', O, n, { min: a, max: b, lw: 190, rw: 360 });
      if (lv === 1) return [rel(4, 78, 102), c.dessine('Hvad vil du gerne lære? Tegn.', '', { min: 170, max: 280 })];
      if (lv === 2) return [rel(4, 62, 78), c.vf('Rigtigt eller forkert? Sæt ring om.', s, u, 4, { min: 42, max: 54 })];
      return [c.vf('Rigtigt eller forkert? Sæt ring om.', s, u, 4, { min: 42, max: 52 }), c.q('Hvad er rigtigt? Sæt kryds.', q, 1, { stack: true }), c.ecris('Hvad vil du gerne lære? Hvorfor?', 2, 'Jeg vil gerne lære')];
    } });

  P.push({ id: 'G1-777', per: 1, title: 'Min skolevej: et kort', but: 'Følge en vej på et kort og finde stederne på vej til skole.',
    ins: ['Se på kortet. Skriv stedets tal. Tegn noget fra din egen skolevej.', 'Følg den gule vej. Sæt kryds. Hvordan kommer du i skole? Sæt kryds.', 'Følg vejen hjem. Sæt kryds. Tegn dit eget kort. Skriv om skolevejen.'],
    how: 'Find skolen på et kort over området. Børnene fortæller, hvad de kommer forbi. Lav et stort kort på gulvet med tape, og gå langs det.',
    know: 'På et kort ser man alting fra oven. Den bedste skolevej er den, hvor man skal over vejen færrest gange. Det er ikke altid den korteste. Nogle går, nogle cykler med en voksen, og nogle kommer med bus eller bil.',
    safe: 'Barnet skriver ikke sin adresse på arket. Skolevejen øves sammen med en voksen.',
    lv: (lv, c) => {
      const m = D.skolevej(c.no), kort = { ...c.grand('Se på kortet. Den gule vej går til skolen.', 'skolevej', [660, 300], () => m.svg, { min: [262, 243, 230][lv - 1], max: 300, words: [m.sign] }), plain: true };
      const sted = c.lettres('Hvilket tal står ved stedet? Skriv.', m.steder.map(([t, n, f]) => [t, String(n), t, f]), { cols: 2, min: 72, max: 78, figMax: 62 });
      const mig = c.liste('Hvordan kommer du i skole? Sæt kryds.', [['6:rue-cartable', 'Jeg går.'], ['k:cyklar', 'på cykel'], ['vehicles/bus', 'med bus'], ['vehicles/car', 'i bil'], ['!potkulauta', 'på løbehjul'], ['vehicles/train', 'med tog']], { cols: 3, min: 68, max: 84 });
      if (lv === 1) return [kort, sted, c.dessine('Tegn noget, du ser på din skolevej.', '', { min: 104, max: 220 })];
      if (lv === 2) return [kort, K.ask('Følg den gule vej. Sæt kryds.', m.sporg.filter((_, i) => i !== c.no % 3), {}), mig];
      return [kort, K.ask('Følg den gule vej den anden vej. Sæt kryds.', [m.hjem], {}), c.dessine('Tegn et kort over din skolevej: hjem, vej og skole.', '', { min: 150, max: 210 }), c.ecris('Hvor skal du passe særlig godt på?', 1, 'Jeg passer på')];
    } });

  P.push({ id: 'G1-758', per: 2, title: 'Refleks: Bliver du set i mørket?', but: 'Vide, hvorfor man bruger refleks, og hvor den skal sidde.',
    ins: ['Bliver man set i mørket? Sæt kryds. Tegn reflekserne, hvor de skal være.', 'Rigtigt eller forkert? Sæt ring om. Tegn reflekserne.', 'Rigtigt eller forkert? Sæt ring om. Tegn reflekserne. Skriv et råd.'],
    how: 'Sluk lyset, og lys med en lommelygte på en refleks og på en mørk jakke. Stå langt væk. Bagefter ser børnene efter reflekser på deres eget tøj og på tasken.',
    know: 'En refleks sender lyset fra billygten tilbage, så bilisten ser dig i god tid. Den skal kunne ses både forfra og bagfra, gerne i knæhøjde. En refleksvest virker bedst. På en cykel er lygten hvid foran og rød bagpå.',
    safe: 'Ikke alle har en hel refleks. Hav nogle ekstra i klassen, og giv dem uden at gøre et nummer ud af det.',
    lv: (lv, c) => {
      const eka = [() => c.coche('Hvem bliver set godt i mørket? Sæt to krydser.', [['!valo_heijastin', 'med refleks'], ['!valo_liivi', 'med refleksvest']], [['!valo_tumma', 'i mørkt tøj']], 2, 1, { cols: 3, min: 170, max: 262, figMax: 200 }),
        () => c.q('Hvad er rigtigt? Sæt kryds.', [['Hvor skal refleksen være?', 'uden på tøjet', ['nede i lommen', 'inde i tasken']], ['Refleksen er ridset og slidt. Hvad gør du?', 'Jeg spørger en voksen om en ny.', ['Jeg putter den i lommen.', 'Jeg vender den om.']]], 2, { max: 130 }),
        () => c.coche('Hvor kan refleksen ses? Sæt to krydser.', [['w:ryggsack', 'uden på tasken'], ['clothing/coat', 'på ærmet']], [['!taskuheijastin', 'nede i lommen'], ['P:lada', 'i en kasse']], 2, 2, { cols: 4, min: 170, max: 262 }),
        () => c.q('Hvad er rigtigt? Sæt kryds.', [['Hvornår hjælper refleksen mest?', 'når det er mørkt', ['midt på dagen', 'når solen skinner']], ['Hvorfor bruger du refleks?', 'Så kan bilisten se mig.', ['Så kan jeg selv se bedre.', 'Så kan jeg holde varmen.']]], 2, { max: 130 }),
        () => c.coche('Hvad lyser op, når en billygte rammer det? Sæt to krydser.', [['su/refleks', 'en refleks'], ['!valo_liivi', 'en refleksvest']], [['winter/scarf', 'et halstørklæde'], ['winter/mittens', 'et par vanter']], 2, 2, { cols: 4, min: 170, max: 262 })][(c.no - 1) % 5];
      const ja = ['Refleksen lyser, når en billygte rammer den.', 'En refleks skal kunne ses både forfra og bagfra.', 'Alle har brug for refleks i mørke.', 'En refleksvest ses rigtig godt.', 'Cyklen skal have lys på, når det er mørkt.'], nej = ['En refleks i lommen virker fint.', 'Bilisten ser en sort jakke bedst.', 'Kun små børn har brug for refleks.', 'Refleksen hjælper mest midt på dagen.', 'Baglygten på cyklen er hvid.'];
      const w = (c.no + lv - 2) % 5, [hp, nv, bil, key] = D.REFLEKS[w] || [];
      const tegn = w === 4 ? c.dessine('Tegn dig selv på vej til skole i mørket. Hvor er dine reflekser?', '', { min: [230, 200, 170][lv - 1], max: lv === 1 ? 330 : 300 }) : c.grand(hp, nv, [660, 230], () => bil(c.no), { min: [230, 200, 170][lv - 1], max: lv === 1 ? 330 : 240, key, words: [w] });
      if (lv === 1) return [eka(), tegn];
      if (lv === 2) return [c.vf('Rigtigt eller forkert? Sæt ring om.', ja, nej, 5, { min: 46, max: 62 }), tegn];
      return [c.vf('Rigtigt eller forkert? Sæt ring om.', ja, nej, 4, { min: 42, max: 50 }), tegn, c.ecris('Skriv et råd til et barn, der går i mørkt tøj i mørket.', 2, 'Husk')];
    } });

  P.push({ id: 'G2-681', per: 1, title: 'Banen på løbehjul eller cykel: bremse og sving', but: 'Læse en bane på et kort og øve sig i at bremse, svinge og se sig bagud.',
    ins: ['Se på banen. Skriv bogstaverne. Hvad gør du, før du kører? Sæt kryds.', 'Se på banen. Skriv bogstaverne. Er det sikkert? Sæt ring om.', 'Skriv 1 til 5. Hvad gør du? Sæt kryds. Tegn din egen bane.'],
    how: 'Tegn banen i skolegården med kridt og kegler. Gå den først, og kør den bagefter. Øv at se sig bagud: En voksen viser fingre bag barnet, og barnet siger tallet, mens det kører.',
    know: 'Hjelmen sidder lige, og remmen er spændt under hagen. Man prøver bremsen, før man kører, og ikke først nede ad bakken. Børn under 6 år må kun cykle i trafikken sammen med nogen, der er fyldt 15 år.',
    safe: 'Banen er et sted uden biler. Alle har hjelm og sko på, og én kører ad gangen. En voksen står ved stoplinjen.',
    lv: (lv, c) => {
      const TX = { start: 'Du venter på din tur.', slalom: 'Du kører uden om keglerne.', smal: 'Du kører lige ud på det smalle stykke.', svang: 'Du drejer i svinget.', stopp: 'Du bremser og stopper.', mal: 'Du er i mål.' };
      const use = lv === 1 ? c.un([['start', 'slalom', 'stopp'], ['slalom', 'svang', 'mal'], ['start', 'smal', 'stopp'], ['smal', 'svang', 'mal'], ['slalom', 'smal', 'stopp']]) : Object.keys(TX), L = c.melange(use), at = Object.fromEntries(L.map((x, i) => [x, 'ABCDEF'[i]]));
      const bane = { ...c.art('Se på banen. Den er i skolegården.', (px) => `<div style="display:flex;justify-content:center;width:675px">${D.daSvg(require('./_sv-world-2-art2.js').bana(Math.min(675, Math.floor(px * 2.7)), at))}</div>`, { min: lv === 2 ? 222 : 236, max: 250, words: L }), plain: true };
      const ja = ['Jeg spænder altid remmen under hagen.', 'Jeg prøver bremsen, før jeg kører.', 'Jeg har begge hænder på styret.', 'Jeg ser mig bagud, før jeg svinger.', 'Vi kører én ad gangen på banen.'], nej = ['Jeg kører med bare tæer.', 'Vi kører to på det samme løbehjul.', 'Jeg kører helt tæt på den foran.', 'Jeg øver mig på en vej med biler.', 'Hjelmen hænger på styret.'];
      const st = ['Tag hjelmen på, og spænd remmen.', 'Prøv bremsen med hjelmen på.', 'Bremsen virker. Stil dig i kø, og vent på din tur.', 'Kør banen igennem.', 'Brems, og stop ved linjen.'];
      const q = [['Der er vand og våde blade på jorden. Hvad gør du?', 'Jeg sætter farten ned i god tid.', ['Jeg sætter mere fart på.', 'Jeg bremser hårdt midt i svinget.']], ['Du vil svinge. Hvorfor ser du dig bagud først?', 'Der kan komme nogen bagfra.', ['Så kan jeg se, hvem der vinder.', 'Så kører jeg af mig selv.']], ['En fodgænger kommer imod dig. Hvad gør du?', 'Jeg kører langsomt og holder til side.', ['Jeg kører hurtigt forbi.', 'Jeg kører helt tæt på.']], ['Bremsen virker ikke. Hvad gør du?', 'Jeg stopper og siger det til en voksen.', ['Jeg kører ned ad bakken en gang til.', 'Jeg låner det ud til en ven.']], ['En ven vælter på banen. Hvad gør du?', 'Jeg stopper og hjælper.', ['Jeg kører rundt om ham.', 'Jeg griner og kører videre.']]];
      const bog = (o) => c.lettres('Hvad gør du hvert sted? Skriv bogstavet.', c.melange(use).map((k) => [TX[k], at[k], TX[k].replace(/\.$/, '')]), o);
      if (lv === 1) return [bane, bog({ cols: 1, min: 46, max: 60 }), c.coche('Hvad gør du, før du kører? Sæt to krydser.', ['Jeg spænder remmen.', 'Jeg prøver bremsen.', 'Jeg tager sko på.'], ['Jeg tager hjelmen af.', 'Jeg lukker øjnene.', 'Jeg kører foran køen.'], 2, 2, { cols: 2, min: 46, max: 60 })];
      if (lv === 2) return [bane, bog({ cols: 2, min: 48, max: 62 }), c.vf('Er det sikkert? Sæt ring om.', ja, nej, 3, { labels: JN, min: 40, max: 50 })];
      return [c.etapes('Hvad gør du først? Skriv 1 til 5.', st.map((t, i) => ['', t, ['hjelm', 'bremse', 'kø', 'kør', 'stop'][i]]), { min: 38, max: 46 }), c.q('Hvad gør du? Sæt kryds.', q, 1, { stack: true }), c.dessine(c.un(['Tegn din egen bane med start, kegler, sving, stoplinje og mål.', 'Tegn en bane med to sving og en smal bro.', 'Tegn en bane med seks kegler.', 'Tegn en bane, hvor man skal stoppe to gange.', 'Tegn en bane, hvor man ser sig bagud tre gange.']), '', { min: 150, max: 260 })];
    } });

  const RING = [['!huset_brenner', 'Et hus brænder.'], ['k:medvetslos', 'Én ligger på jorden og vågner ikke.'], ['!innbrudd', 'En tyv bryder ind i et hus.'], ['k:isvak', 'Én er faldet gennem isen.']], SIG = [['!knae', 'Jeg har slået knæet.'], ['!votteborte', 'Min vante er væk.'], ['6:laitrenverse', 'Jeg har spildt min mælk.'], ['!blyanttrill', 'Min blyant er væk.']];
  P.push({ id: 'G1-950', per: 1, title: '1-1-2: mit nødkort med et nummer til en voksen', lines: ['1-1-2: mit nødkort med', 'et nummer til en voksen'], but: 'Vide, hvornår man ringer 1-1-2, og hvem man ellers siger det til.',
    ins: ['Hvem kommer og hjælper? Træk streger. Ringer jeg 1-1-2? Sæt ring om.', 'Ringer jeg 1-1-2? Sæt ring om. Hvad siger du? Sæt kryds. Udfyld kortet.', 'Skriv 1, 2, 3 og 4. Udfyld nødkortet sammen med en voksen. Skriv.'],
    how: 'Øv med en legetelefon. Barnet siger, hvad der er sket, hvor det er, og hvad det hedder. Det lægger først på, når den voksne på alarmcentralen siger, at det må.',
    know: 'I Danmark er der ét nummer, 1-1-2, til politi, brandvæsen og ambulance. De fleste mobiltelefoner sender selv stedet til alarmcentralen, men barnet skal stadig kunne sige, hvor det er.',
    safe: 'Man ringer aldrig 1-1-2 for sjov. Er der en voksen i nærheden, så råber barnet først på den voksne. Kortet udfyldes sammen med en voksen og bliver i tasken, ikke på væggen.',
    lv: (lv, c) => {
      const R = [['!huset_brenner', 'Et hus brænder.', 'su/brannbil', 'brandvæsen'], ['!innbrudd', 'En tyv bryder ind i et hus.', 'su/da-politibil', 'politi'], ['k:medvetslos', 'Én ligger på jorden og vågner ikke.', 'su/ambulans-norden', 'ambulance']];
      const tf = (n, a, b) => c.vf('Ringer jeg 1-1-2 med det samme? Sæt ring om.', RING, SIG, n, { labels: JN, min: a, max: b, figMax: 90 });
      const q = [['Hvad siger du først?', 'hvad der er sket', ['hvor gammel du er', 'hvad din lærer hedder']], ['Du kender ikke adressen. Hvad gør du?', 'Jeg fortæller, hvad jeg kan se.', ['Jeg lægger på med det samme.', 'Jeg finder selv på en adresse.']], ['Hvornår må du lægge på?', 'når jeg får lov', ['når de tager telefonen', 'når jeg har sagt mit navn']], ['Du kom til at ringe 1-1-2. Hvad gør du?', 'Jeg siger, at det var en fejl.', ['Jeg lægger hurtigt på.', 'Jeg er helt stille.']]];
      const kort = (a, b) => c.art('Mit nødkort', (px) => `<div class="l2-card" style="width:675px;height:${px - 4}px;box-sizing:border-box;padding:10px 18px;display:flex;flex-direction:column;justify-content:space-evenly;border-color:#D8443A">${K.K.fieldRow('Jeg hedder:', 632, 40)}<div style="display:flex;gap:16px">${K.K.fieldRow('Adresse:', 376, 40)}${K.K.fieldRow('By:', 240, 40)}</div><div style="display:flex;gap:16px">${K.K.fieldRow('Min voksne:', 330, 40)}${K.K.fieldRow('Telefon:', 286, 40)}</div><div class="w1-cap" data-dk-box style="font-size:18px">Politi, brandvæsen og ambulance: 1-1-2.</div></div>`, { min: a, max: b, key: 'barnets egne oplysninger; udfyldes sammen med en voksen' });
      if (lv === 1) return [c.relie('Hvem kommer og hjælper? Træk streger.', R, 3, { min: 82, max: 104, lw: 310, rw: 260 }), c.regle('Nummeret er altid det samme: 1-1-2.'), tf(4, 62, 78)];
      if (lv === 2) return [tf(3, 60, 68), c.q('Hvad gør du, når du ringer 1-1-2? Sæt kryds.', q, 1), kort(180, 200)];
      return [c.etapes('Hvad gør jeg først? Skriv 1, 2, 3 og 4.', ['Jeg går et sikkert sted hen og ringer 1-1-2.', 'Jeg siger, hvad der er sket, og hvor jeg er.', 'Jeg svarer på spørgsmål og gør, som de siger.', 'Jeg lægger på, når jeg får lov.'].map((t, i) => ['', t, ['ringer', 'siger', 'svarer', 'lægger på'][i]]), { min: 48, max: 62 }), kort(190, 230), c.ecris('Hvad siger du, når alarmcentralen svarer?', 2, 'Der er sket det, at')];
    } });

  return P;
};
