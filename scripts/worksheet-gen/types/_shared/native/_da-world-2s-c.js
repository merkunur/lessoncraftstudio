/**
 * _da-world-2s-c.js: 2. klasse, fortællinger fra Det Gamle Testamente (Abraham, Josef, Moses, Jonas, hvem hører til hvilken fortælling).
 * Retold in own words after 1. Mosebog 12-21 and 37-45, 2. Mosebog 1-14 and Jonas' Bog; sources in da/world-2s/SOURCES.md. The sacrifice of
 * Isak is not told at this age; the ten plagues are one short sentence.
 */
'use strict';
module.exports = (K) => {
  const P = [];

  P.push({ id: 'G2-030', title: 'Abraham: én fortælling, tre religioner', but: 'Kende Abraham og vide, at jøder, kristne og muslimer fortæller om ham.',
    ins: ['Hør fortællingen. Skriv 1, 2, 3 og 4. Rigtigt eller forkert? Sæt ring om.', 'Hør fortællingen. Skriv 1, 2, 3 og 4. Hvad hører sammen? Træk streger.', 'Hør fortællingen. Sæt kryds. Skriv ordet. Hvad tænker Abraham? Skriv.'],
    how: 'Læs fortællingen højt, og lad børnene lukke øjnene, når Abraham ser på stjernerne. Spørg: Hvad venter I selv på? Fortæl bagefter, at tre religioner kender Abraham.',
    know: 'Jøder, kristne og muslimer fortæller alle om Abraham. På arabisk hedder han Ibrahim, og i islam er han en vigtig profet. Hos jøderne er han folkets stamfar. Fortællingerne ligner hinanden, men de er ikke helt ens.',
    safe: 'Fortællingen om, at Abraham skulle ofre sin søn, passer ikke til 2. klasse. Bed ikke et barn om at forklare sin religion for de andre.',
    read: 'Bibelen fortæller om Abraham og Sara. De er gamle, og de har ikke fået et barn sammen. En dag siger Gud: »Tag af sted til det land, jeg vil vise dig.« Abraham og Sara pakker teltet sammen og rejser langt med deres dyr. En nat står Abraham uden for teltet. Gud siger: »Se op, og tæl stjernerne. Så mange skal din familie blive.« Abraham tror på det, selv om han er gammel. Der går mange år. Så får Sara en lille søn. Han kommer til at hedde Isak, og Sara ler af glæde.',
    lv: (lv, c) => {
      const B = [['!abr1', 'Abraham og Sara er gamle og har ikke fået et barn sammen.', 'uden barn'], ['!abr2', 'De rejser langt med deres dyr.', 'rejsen'], ['!abr3', 'Abraham ser på stjernerne.', 'stjernerne'], ['!abr4', 'Sara får en lille søn, Isak.', 'Isak']];
      const ja = ['Abraham og Sara bor i telt.', 'Gud lover Abraham en stor familie.', 'Abraham tror på løftet.', 'Sara ler af glæde.'], nej = ['Abraham og Sara er børn.', 'De sejler med et stort skib.', 'Abraham tæller sandkornene på stranden.', 'Sara får en kamel i gave.'];
      const R = [['su/torarulle', 'Jøder læser om Abraham i', '', 'Toraen.', 'jøder', 'Toraen'], ['!bibelen', 'Kristne læser om Abraham i', '', 'Bibelen.', 'kristne', 'Bibelen'], ['su/koranen', 'Muslimer læser om Abraham i', '', 'Koranen.', 'muslimer', 'Koranen'], ['', 'På arabisk hedder Abraham', '', 'Ibrahim.', 'arabisk', 'Ibrahim'], ['', 'Abrahams og Saras søn hedder', '', 'Isak.', 'sønnen', 'Isak']].map((x) => (x[0] ? ['', x[1], '', x[3], x[4], x[5]] : x));
      const q = [['Hvad lover Gud Abraham?', 'en stor familie', ['et stort skib', 'et slot af guld']], ['Hvorfor er det svært at tro på løftet?', 'Abraham og Sara er gamle.', ['Der er ingen stjerner på himlen.', 'De har allerede mange børn.']], ['Hvad hedder Abraham på arabisk?', 'Ibrahim', ['Isak', 'Josef']], ['Hvem fortæller om Abraham?', 'jøder, kristne og muslimer', ['kun kristne', 'kun folk i det gamle Grækenland']], ['Hvad hedder sønnen?', 'Isak', ['Moses', 'Jonas']]];
      if (lv === 1) return [c.ordre('Hør fortællingen. Hvad sker først? Skriv 1, 2, 3 og 4.', B, { cols: 4, min: 216, max: 240 }), c.vf('Rigtigt eller forkert? Sæt ring om.', ja, nej, 4, { min: 46, max: 60 })];
      if (lv === 2) return [c.ordre('Hør fortællingen. Hvad sker først? Skriv 1, 2, 3 og 4.', B, { cols: 4, min: 214, max: 230 }), c.relie('Hvad hører sammen? Træk streger.', R, 4, { min: 50, max: 66, lw: 330, rw: 220, fri: true })];
      const mo = [['', 'Abraham og Sara bor i et', 'telt'], ['', 'Om natten ser Abraham på', 'stjernerne'], ['', 'Muslimer kalder Abraham for', 'Ibrahim'], ['', 'Sara får en søn, som hedder', 'Isak'], ['', 'Jødernes hellige skrift hedder', 'Toraen']];
      return [c.q('Hvad er rigtigt? Sæt kryds.', q.slice(0, 4).filter((x) => x[1] !== 'Ibrahim'), 1, { stack: true }), c.mots('Skriv det ord, der mangler.', mo, 3, { min: 44, max: 52 }), c.lis('', 'Abraham står alene under stjernerne om natten.', '!abr3'), c.ecris('Hvad tænker Abraham? Skriv det, du tror.', 2, '')];
    } });

  const JOS = [['!jo1', 'Josef får en farvet kjortel.', 'kjortlen'], ['!jo2', 'Brødrene sætter ham i en brønd.', 'brønden'], ['!jo3', 'Josef kommer til Egypten.', 'Egypten'], ['!jo4', 'Josef forklarer faraos drøm.', 'drømmen'], ['!jo5', 'Josef samler korn.', 'kornet'], ['!jo6', 'Josef tilgiver sine brødre.', 'tilgivelsen']];
  P.push({ id: 'G2-197', slug: 'joseph-and-his-brothers', en: { title: 'Joseph and His Brothers', instruction: 'Listen to the story of Joseph, and put the pictures in order.', l: ['Listen to the story. Number the pictures. Circle true or false.', 'Listen to the story. Number the six pictures. Cross the feeling.', 'Listen to the story. Number the six pictures. Why did Joseph forgive? Write.'] },
    title: 'Josef og hans brødre', but: 'Fortælle om Josef og hans brødre og tale om misundelse og tilgivelse.',
    ins: ['Hør fortællingen. Skriv 1, 2, 3 og 4. Rigtigt eller forkert? Sæt ring om.', 'Hør fortællingen. Skriv 1 til 6. Hvordan har de det? Sæt kryds.', 'Hør fortællingen. Skriv 1 til 6. Hvorfor tilgav Josef? Skriv.'],
    how: 'Læs fortællingen højt i to dele, og hold pause ved brønden: Hvad tror I, der sker nu? Leg bagefter mødet mellem Josef og brødrene. Hvad kan man sige i stedet for at skubbe?',
    know: 'Fortællingen om Josef står i Første Mosebog i Bibelen. Josef er faderens yndlingssøn, og brødrene er misundelige. I Koranen hedder han Yusuf.',
    safe: 'Tal om misundelse uden at spørge, hvem der er misundelig derhjemme. At tilgive betyder ikke, at det, der skete, var i orden.',
    read: 'Bibelen fortæller om Josef, som har mange brødre. Hans far giver ham en flot, farvet kjortel. Brødrene er misundelige, og en dag sætter de ham ned i en tom brønd. Bagefter sælger de ham til nogle købmænd, som tager ham med til Egypten. I Egypten har kongen, farao, en mærkelig drøm, og Josef forklarer den: »Først kommer der syv gode år. Så kommer der syv år uden korn.« Farao beder Josef om at samle korn til de dårlige år. Så bliver der tørke, og Josefs brødre kommer og vil købe korn. De kan ikke genkende ham, men han kan genkende dem. Josef græder og siger: »Det er mig, Josef. Jeg tilgiver jer.«',
    lv: (lv, c) => {
      const h = 'Hør fortællingen. Hvad sker først? ';
      const ja = ['Brødrene er misundelige på Josef.', 'Købmænd tager Josef med på rejsen.', 'Farao har en mærkelig drøm.', 'Brødrene kan ikke genkende Josef, da de ses igen.'], nej = ['Josef har ingen brødre.', 'Josef bliver konge i Danmark.', 'Farao drømmer om en cykel.', 'Josef siger: »Jeg tilgiver jer ikke.«'];
      const q = [['Josef får kjortlen. Brødrene får ingen. Hvordan har brødrene det?', 'misundelige', ['glade', 'trætte']], ['Josef sidder i brønden. Hvordan har han det?', 'bange', ['stolt', 'misundelig']], ['Brødrene får at vide, at manden er Josef. Hvordan har de det først?', 'forskrækkede', ['søvnige', 'stolte']], ['Josef krammer sine brødre. Hvordan har han det?', 'glad', ['misundelig', 'sur']]];
      if (lv === 1) return [c.ordre(h + 'Skriv 1, 2, 3 og 4.', [JOS[0], JOS[1], JOS[4], JOS[5]], { cols: 4, min: 200, max: 230 }), c.vf('Rigtigt eller forkert? Sæt ring om.', ja, nej, 4, { min: 46, max: 60 })];
      if (lv === 2) return [c.ordre(h + 'Skriv 1 til 6.', JOS, { cols: 3, min: 168, max: 190 }), c.q('Hvordan har de det? Sæt kryds.', q, 2)];
      return [c.ordre(h + 'Skriv 1 til 6.', JOS, { cols: 3, min: 168, max: 186 }), c.ecris('Hvorfor tilgav Josef sine brødre? Skriv det, du tror.', 2, 'Josef tilgav, fordi'), c.ecris(c.vaih(['Hvad kan brødrene sige til Josef?', 'Hvad kunne brødrene have gjort i stedet?', 'Hvad vil du sige til en ven, der er misundelig?', 'Er det svært at tilgive? Hvorfor?', 'Hvad tænker Josef nede i brønden?']), 1, '')];
    } });

  P.push({ id: 'G1-025', title: 'Moses: fra sivkurven til friheden', but: 'Fortælle om Moses og vide, hvorfor jøder fejrer pesach.',
    ins: ['Hør fortællingen. Skriv 1, 2, 3 og 4. Rigtigt eller forkert? Sæt ring om.', 'Hør fortællingen. Skriv 1, 2, 3 og 4. Hvad står på bordet? Træk streger.', 'Hør fortællingen. Skriv 1, 2, 3 og 4. Skriv ordet. Skriv om at være fri.'],
    how: 'Læs fortællingen højt, og byg havet af to blå tæpper: Klassen går igennem midten. Smag gerne på et stykke matza sammen, når I kender børnenes allergier.',
    know: 'Ved pesach husker jøder, at folket blev frit og gik ud af Egypten. Familien spiser matza, som er brød uden gær, og fortæller historien igen. Pesach ligger om foråret. Bibelens fortælling står i Anden Mosebog. I Koranen hedder Moses Musa.',
    safe: 'Nævn kun kort, at farao lader små drenge dø. Bed ikke et jødisk barn om at være ekspert, men lad det gerne fortælle, hvis det selv vil.',
    read: 'Bibelen fortæller, at Israels folk er slaver i Egypten. Farao, som er konge, er bange for, at de skal blive for mange. En mor lægger sin lille søn i en kurv og gemmer ham mellem sivene ved floden. Faraos datter finder kurven og kalder drengen Moses. Da Moses er voksen, siger han til farao: »Lad mit folk gå!« Farao siger nej igen og igen. Så rammer ti plager landet. Til sidst må folket gå. Ved havet deler vandet sig, og de går over på den anden side. Nu er de frie. I dag sidder jødiske familier ved pesachbordet og fortæller historien igen.',
    lv: (lv, c) => {
      const B = [['c:vass', 'Moses ligger i en kurv ved floden.', 'kurven'], ['c:farao', 'Moses taler med farao.', 'farao'], ['c:havet', 'Folket går gennem havet.', 'havet'], ['c:seder', 'I dag fejrer en familie pesach.', 'pesach']];
      const ja = ['Faraos datter finder drengen.', 'Farao siger nej mange gange.', 'Folket er slaver i Egypten.', 'Matza er brød uden gær.'], nej = ['Moses bliver født i Danmark.', 'Farao siger ja med det samme.', 'Folket cykler ud af Egypten.', 'Pesach er en fest for en ny cykel.'];
      const S = [['w:matza', 'matza', 'De havde så travlt, at brødet ikke nåede at hæve.', 'brødet'], ['!bitter', 'bitre urter', 'Livet som slave var hårdt.', 'det hårde liv'], ['', 'saltvand', 'Folket græd mange tårer.', 'tårerne']].map(([f, a, b, s]) => [f, a, '', b, a, s]);
      const mo = [['', 'Moses’ mor gemmer ham i en', 'kurv'], ['', 'Moses siger »Lad mit folk gå!« til', 'farao'], ['', 'Farao bestemmer over folket. De er', 'slaver'], ['', 'Brød uden gær hedder', 'matza'], ['', 'Den jødiske fest om foråret hedder', 'pesach']];
      if (lv === 1) return [c.ordre('Hør fortællingen. Hvad sker først? Skriv 1, 2, 3 og 4.', B, { cols: 4, min: 206, max: 236 }), c.vf('Rigtigt eller forkert? Sæt ring om.', ja, nej, 4, { min: 46, max: 60 })];
      if (lv === 2) return [c.ordre('Hør fortællingen. Hvad sker først? Skriv 1, 2, 3 og 4.', B, { cols: 4, min: 206, max: 226 }), c.relie('Hvad står på pesachbordet, og hvad husker man? Træk streger.', S, 3, { min: 72, max: 100, lw: 210, rw: 370, fri: true })];
      return [c.ordre('Hør fortællingen. Hvad sker først? Skriv 1, 2, 3 og 4.', B, { cols: 4, min: 200, max: 214 }), c.mots('Skriv det ord, der mangler.', mo, 3, { min: 44, max: 52 }), c.ecris(c.vaih(['Hvad betyder det at være fri? Skriv.', 'Hvad er du fri til at bestemme selv?', 'Hvad ville du sige til farao?', 'Hvorfor fortæller familien historien hvert år?', 'Hvad tager du med, hvis du skal rejse hurtigt?']), 2, '')];
    } });

  const JON = [['!jn1', 'Jonas løber væk fra sin opgave.', 'han løber væk'], ['!jn2', 'Der bliver storm på havet.', 'stormen'], ['!jn3', 'En stor fisk sluger Jonas.', 'fisken'], ['!jn4', 'Jonas beder i fiskens mave.', 'i maven'], ['!jn5', 'Jonas kommer op på stranden.', 'stranden']];
  P.push({ id: 'G2-196', slug: 'jonah-and-the-whale', en: { title: 'Jonah and the Whale', instruction: 'Listen to the story of Jonah, and put the pictures in order.', l: ['Listen to the story. Number the pictures. Draw what Jonah sees.', 'Listen to the story. Number the five pictures. Cross the right answer.', 'Listen to the story. Number the five pictures. What does Jonah say? Write.'] },
    title: 'Jonas og hvalen', but: 'Fortælle om Jonas og tale om at prøve igen.',
    ins: ['Hør fortællingen. Skriv 1, 2 og 3. Tegn, hvad Jonas ser i maven.', 'Hør fortællingen. Skriv 1 til 5. Hvad er rigtigt? Sæt kryds.', 'Hør fortællingen. Skriv 1 til 5. Hvad siger Jonas? Skriv.'],
    how: 'Læs fortællingen højt, og lav stormen med hænder og stemmer. Tal sammen: Har I haft lyst til at løbe fra noget svært? Hvad hjalp jer med at prøve igen?',
    know: 'Fortællingen står i Jonas’ Bog i Bibelen. Dér står der »en stor fisk«, men de fleste siger »hvalen«. Jonas vil ikke af sted, for han tror, at Gud vil tilgive byen (Jonas 4,2). I flere danske kirker er Jonas malet på væg eller loft, for eksempel i Tirsted på Lolland. Se efter ham, hvis I besøger en gammel kirke. I Koranen hedder han Yunus.',
    read: 'Bibelen fortæller om Jonas. Gud siger til ham: »Gå til den store by Nineve, og sig, at de skal holde op med at være onde.« Jonas vil ikke. Han løber den modsatte vej og går om bord på et skib. Så kommer der storm, og bølgerne er høje som huse. »Det er min skyld,« siger Jonas. »Kast mig i havet.« Det gør de, og stormen lægger sig. En stor fisk sluger Jonas. I tre dage sidder han i fiskens mave, og han beder til Gud. Så spytter fisken ham op på stranden. Nu går Jonas til Nineve, og folk lytter til ham.',
    lv: (lv, c) => {
      const q = [['Hvorfor løber Jonas væk?', 'Han vil ikke løse opgaven.', ['Han vil svømme om kap med fiskene.', 'Han vil fange en fisk.']], ['Hvor længe er Jonas i fiskens mave?', 'tre dage', ['et helt år', 'fem minutter']], ['Hvad gør Jonas til sidst?', 'Han går til Nineve og løser opgaven.', ['Han bliver kaptajn på skibet.', 'Han flytter ind i fisken og bor der.']], ['Hvilket dyr står der i Bibelen?', 'en stor fisk', ['en stor krokodille', 'en stor søløve']], ['Hvad kan man lære af Jonas?', 'Man kan få en chance til.', ['Man skal altid løbe væk.', 'Man må aldrig sejle.']]];
      const h = 'Hør fortællingen. Hvad sker først? ';
      if (lv === 1) return [c.ordre(h + 'Skriv 1, 2 og 3.', c.no % 2 ? [JON[0], JON[2], JON[4]] : [JON[1], JON[2], JON[4]], { cols: 3, min: 214, max: 250 }), c.dessine('Tegn, hvad Jonas ser inde i den store fisk.', '', { min: 230, max: 360 })];
      if (lv === 2) return [c.ordre(h + 'Skriv 1 til 5.', JON, { cols: 3, min: 160, max: 180 }), c.q('Hvad er rigtigt? Sæt kryds.', q, 1, { stack: true })];
      return [c.ordre(h + 'Skriv 1 til 5.', JON, { cols: 3, min: 160, max: 180 }), c.ecris('Jonas sidder i maven på den store fisk. Hvad siger han?', 2, 'Jeg er'), c.ecris(c.vaih(['Hvornår har du prøvet igen, selv om det var svært?', 'Hvad kan man sige til en ven, der ikke tør?', 'Hvad ville du gøre inde i fisken?', 'Hvad gør Jonas anderledes anden gang?', 'Hvad er svært, men godt at gøre?']), 1, '')];
    } });

  P.push({ id: 'G2-750', title: 'Hvem hører til hvilken fortælling?', but: 'Genkende seks personer fra Bibelens fortællinger på det, der hører til dem.',
    ins: ['Hvem hører til billedet? Træk streger. Hvem er det? Sæt kryds.', 'Læs gåden. Hvem er det? Skriv navnet. Rigtigt eller forkert? Sæt ring om.', 'Læs gåden. Hvem er det? Skriv navnet. Skriv selv en gåde.'],
    how: 'Læg seks ting i en kasse: en stjerne, en fugl, en sten, en farvet trøje, en kurv og en fisk. Et barn trækker en ting og fortæller, hvem den hører til.',
    know: 'De seks fortællinger står i Det Gamle Testamente, som er den første og længste del af den kristne Bibel. Alle seks fortællinger står også i jødernes hellige skrifter. Koranen fortæller også om personerne.',
    lv: (lv, c) => {
      const T = [['!due', 'Noa'], ['!slynge', 'David'], ['!kjortel', 'Josef'], ['!sivkurv', 'Moses'], ['!hval', 'Jonas'], ['!stjernehimmel', 'Abraham']].map(([f, n]) => [f, '', '', n, n, n]);
      const G = [['Jeg byggede et stort skib til dyrene.', 'Noa', ['Jonas', 'Moses']], ['Jeg var lille, men jeg turde møde Goliat.', 'David', ['Josef', 'Abraham']], ['Jeg tilgav mine brødre.', 'Josef', ['Noa', 'David']], ['Jeg sagde: »Lad mit folk gå!«', 'Moses', ['Jonas', 'Abraham']], ['Jeg var tre dage i maven på en fisk.', 'Jonas', ['Noa', 'Josef']], ['Jeg fik en søn, da jeg var meget gammel.', 'Abraham', ['Moses', 'David']]];
      if (lv === 1) return [c.relie('Hvem hører til billedet? Træk streger.', T, 5, { min: 66, max: 84, lw: 200, rw: 230 }), c.q('Hvem er jeg? Sæt kryds.', G, 2)];
      const GG = [['', 'En due kom til mit skib med en gren:', 'Noa'], ['', 'Jeg passede får og var god med min slynge:', 'David'], ['', 'Jeg fik en farvet kjortel af min far:', 'Josef'], ['', 'Jeg lå i en kurv ved floden:', 'Moses'], ['', 'Jeg løb væk og blev slugt af en fisk:', 'Jonas'], ['', 'Jeg så op på stjernerne om natten:', 'Abraham']];
      const ja = ['Noa tog dyr med i skibet.', 'Josef kom til Egypten.', 'David var hyrde.', 'Moses gik gennem havet med folket.'], nej = ['Jonas byggede et stort skib til dyrene.', 'Goliat var mindre end David.', 'Abraham blev slugt af en fisk.', 'Moses fik en farvet kjortel af sin far.'];
      if (lv === 2) return [c.mots('Læs gåden. Hvem er det? Skriv navnet.', GG, 5, { min: 50, max: 58 }), c.vf('Rigtigt eller forkert? Sæt ring om.', ja, nej, 4, { min: 44, max: 54 })];
      return [c.mots('Læs gåden. Hvem er det? Skriv navnet.', GG.map((x, i) => (i % 2 === c.no % 2 ? x : ['', G[i][0].replace(/\.$/, ':').replace(/!«$/, '!«:'), x[2]])), 5, { min: 48, max: 56 }), c.ecris('Skriv selv en gåde om en af dem. Lad en ven gætte.', 3, 'Jeg'), c.ecris('Hvilken fortælling kan du bedst lide? Hvorfor?', 1, '')];
    } });

  return P;
};
