/** _da-world-1-j.js: 1. klasse, påske and faith houses, celebrations, our place, jobs, Denmark on the map and the symbols of the country. */
'use strict';
const D = require('./_da-world-1-art.js');
module.exports = (K) => {
  const P = [], RF = ['rigtigt', 'forkert'], JN = ['ja', 'nej'];
  const kort = (o, a, b, h, key) => [h, 'danmarkskort', [440, 363], () => D.kort(o), { min: a, max: b, key }];

  const PA = [['c:palmson', 'Palmesøndag: Jesus rider ind i Jerusalem.', 'palmer'], ['c:maltiden', 'Skærtorsdag: Jesus spiser med sine venner.', 'måltid'], ['c:langfredag', 'Langfredag: Jesus dør på korset.', 'kors'], ['c:paskdagen', 'Påskedag: Graven er tom.', 'grav']];
  P.push({ id: 'G1-024', per: 2, title: 'Påske: Bibelen fortæller, og sådan gør vi', but: 'Skelne mellem fortællingen om påsken og skikkene i påsken.',
    ins: ['Hvilket ord passer til billedet? Træk streger. Farv påskeægget.', 'Hvad sker først? Skriv 1 til 4. Fortælling eller skik? Sæt ring om.', 'Fortælling eller skik? Sæt ring om. Læs spørgsmålene, og sæt kryds.'],
    how: 'Fortæl historien én dag og tal om skikkene en anden dag, så de ikke bliver blandet sammen. Klip gækkebreve, og skriv et vers med prikker i stedet for navnet.',
    know: 'Påsken er den vigtigste kristne fest. Kristne tror, at Jesus stod op fra de døde. Mange danskere samles til påskefrokost med æg og sild. Skærtorsdag, langfredag og 2. påskedag er helligdage, og så har skolen lukket.',
    safe: 'Der er død i fortællingen. Fortæl den kort og roligt. Børnene lærer om påsken. De skal ikke bede eller sige, hvad de tror på.',
    read: ['Bibelen fortæller: Jesus red på et æsel ind i Jerusalem. Folk var glade og viftede med palmegrene. Torsdag spiste han et sidste måltid med sine venner. Fredag døde han på korset og blev lagt i en grav. Søndag morgen var graven tom. Kristne tror, at Jesus lever. Derfor er påsken en glædesfest for dem.'],
    lv: (lv, c) => {
      const skik = [['w:agg', 'et malet påskeæg'], ['su/da-gaekkebrev', 'et gækkebrev'], ['farm animals/chick', 'en gul påskekylling']], fo = [['c:palmson', 'Jesus på æslet'], ['w:korset', 'korset'], ['w:tomgrav', 'den tomme grav']];
      const tri = (n, a, b) => c.tri('Er det fra Bibelens fortælling, eller er det en skik? Sæt ring om.', ['fortælling', 'skik'], [fo, skik], n, { min: a, max: b });
      const q = [['Hvad skal du gætte, når du får et gækkebrev?', 'hvem der har sendt det', ['hvor mange æg der er', 'hvornår skolen begynder']], ['Hvilken ugedag er graven tom i fortællingen?', 'søndag', ['fredag', 'torsdag']], ['Hvad står der i et gækkebrev i stedet for navnet?', 'prikker', ['et telefonnummer', 'en adresse']], ['Hvorfor er påsken en glædesfest for kristne?', 'De tror, at Jesus lever.', ['De får meget chokolade og slik.', 'De har fri fra skole og arbejde.']], ['Hvem spiser Jesus sammen med skærtorsdag?', 'sine venner', ['soldaterne', 'en konge']]];
      const aeg = c.art(c.vaih(['Farv dit eget påskeæg.', 'Tegn striber på påskeægget. Farv det.', 'Tegn prikker på påskeægget. Farv det.', 'Tegn blomster på påskeægget. Farv det.', 'Find på dit eget mønster til påskeægget. Farv det.']), (px) => `<div style="display:flex;justify-content:center"><svg viewBox="0 0 300 200" width="${Math.round(px * 1.5)}" height="${px}"><ellipse cx="150" cy="104" rx="70" ry="92" fill="#FFFFFF" stroke="#3A3530" stroke-width="4"/><path d="M82,${80 + c.no * 3} q17,-18 34,0 t34,0 t34,0 t34,0 M81,${118 + c.no * 2} L219,${118 + c.no * 2} M88,${142 + c.no} L212,${142 + c.no}" fill="none" stroke="#3A3530" stroke-width="3"/></svg></div>`, { min: 170, max: 260, key: 'barnets egne farver' });
      if (lv === 1) return [c.relie('Hvilket ord passer til billedet? Træk streger.', skik.concat(fo.slice(0, 2)).map(([f, t]) => [f, '', '', t, t, t]), 5, { min: 66, max: 84, lw: 200, rw: 280 }), aeg];
      if (lv === 2) return [c.etapes('Hvad sker først i fortællingen? Skriv 1 til 4.', PA, { min: 60, max: 66 }), tri(4, 58, 68)];
      return [c.vf('Er det fra Bibelens fortælling, eller er det en skik? Sæt ring om.', ['Folk vifter med palmegrene.', 'Jesus rider på et æsel.', 'Stenen er væk fra graven.', 'Jesus bliver lagt i en grav.'], ['Nogle klipper et brev med huller.', 'Børn leder efter æg i haven.', 'Mange spiser påskefrokost.', 'Vi pynter med gule kyllinger.'], 4, { labels: ['fortælling', 'skik'], min: 50, max: 62 }), c.q('Læs, og sæt kryds.', q, 2)];
    } });

  const HUS = [['g:kirke', 'kirke', 'kristne'], ['su/moske', 'moské', 'muslimer'], ['su/synagoge', 'synagoge', 'jøder']];
  P.push({ id: 'K-780', per: 1, title: 'Kirke, moské og synagoge: hvor mødes man?', but: 'Kende tre bygninger, hvor mennesker mødes om deres tro.',
    ins: ['Hvilken bygning er det? Træk streger. Tegn et sted, hvor man mødes.', 'Hvem mødes her? Træk streger. Hvilken bygning er det? Sæt kryds.', 'Rigtigt eller forkert? Sæt ring om. Skriv navnet på bygningen. Skriv.'],
    how: 'Find de tre slags bygninger på et kort over Danmark. Er der en i nærheden, så aftal et besøg. Lad børnene finde på spørgsmål hjemmefra.',
    know: 'Tårnet på kirken har klokker, moskeen har tit en kuppel, og på synagogen ses tit davidsstjernen. I Danmark mødes mange muslimer i helt almindelige bygninger. Synagogen i Krystalgade i København er fra 1833. Mange mennesker går ingen af stederne.',
    safe: 'Spørg ikke et barn, hvad det tror på, og lad ingen være ekspert på sin families tro, uden at barnet selv vil.',
    lv: (lv, c) => {
      const navn = HUS.map(([f, n]) => [f, '', '', n, n, n]), hvem = HUS.map(([f, n, h]) => [f, n, '', h, n, h]);
      const q = [['Et højt tårn har klokker, der ringer. Hvilken bygning er det?', 'en kirke', ['en moské', 'en synagoge']], ['Her vasker man hænder og fødder før bønnen. Hvilken bygning er det?', 'en moské', ['en kirke', 'en synagoge']], ['Over døren er der en davidsstjerne. Hvilken bygning er det?', 'en synagoge', ['en kirke', 'en moské']], ['Et skib hænger under loftet. Hvilken bygning er det?', 'en kirke', ['en synagoge', 'en moské']], ['En imam leder bønnen. Hvilken bygning er det?', 'en moské', ['en synagoge', 'en kirke']]];
      const ja = ['Muslimer mødes i en moské.', 'Jøder mødes i en synagoge.', 'Kristne mødes i en kirke.', 'Man kan også mødes i en almindelig bygning.'], nej = ['Alle kirker har en kuppel.', 'Man må løbe rundt mellem dem, der beder.', 'En synagoge er en slags butik.', 'Moskeens høje tårn viser vej for skibe.'];
      if (lv === 1) return [c.relie('Hvilken bygning er det? Træk streger.', navn, 3, { min: 100, max: 128, figMax: 110, lw: 230, rw: 250 }), c.dessine(c.un(['Tegn en kirke, en moské eller en synagoge.', 'Tegn et sted, hvor mange mennesker mødes.', 'Tegn en bygning med et højt tårn.', 'Tegn en bygning med en kuppel.', 'Tegn en dør, der er åben for alle.']), '', { min: 180, max: 290 })];
      if (lv === 2) return [c.relie('Hvem mødes her? Træk streger.', hvem, 3, { min: 86, max: 108, lw: 270, rw: 220 }), c.q('Hvilken bygning er det? Sæt kryds.', q, 3)];
      return [c.vf('Er det rigtigt eller forkert? Sæt ring om.', ja, nej, 4, { labels: RF, min: 44, max: 54 }), c.mots('Hvad hedder bygningen? Skriv.', HUS.map(([f, n]) => [f, 'Det er en', n]), 3, { min: 68, max: 84 }), c.ecris('Hvad vil du spørge om, hvis du er på besøg?', 1, '')];
    } });

  P.push({ id: 'G1-046', per: 1, title: 'Vi besøger kirken og kirkegården', but: 'Kende steder og ting i en dansk kirke og vide, hvad de bruges til.',
    ins: ['Find stedet på tegningen. Skriv bogstavet. Træk streger.', 'Find seks ting. Skriv bogstavet. Hvad passer sammen? Træk streger.', 'Find tingene. Skriv bogstavet. Rigtigt eller forkert? Sæt ring om. Skriv.'],
    how: 'Aftal et besøg i den nærmeste kirke. Ved besøget kigger, spørger og lytter I. På kirkegården går I stille. Er der ingen kirke i nærheden, så brug tegningen.',
    know: 'Tegningen viser en folkekirke. Skibet under loftet er en gammel dansk skik, og i mange gamle kirker er der malerier på de hvide vægge. Våbenhuset er den lille bygning ved døren.',
    safe: 'Et besøg er undervisning. I beder ikke og synger ikke salmer. Fortæl hjemmene om besøget i god tid. En kirkegård kan minde et barn om en sorg.',
    lv: (lv, c) => {
      const ude = ['tårnet', 'uret', 'våbenhuset', 'vinduet', 'korset', 'kirkegården'], inde = ['alteret', 'prædikestolen', 'døbefonten', 'orglet', 'kirkeskibet', 'bænkene'];
      const N = lv === 1 ? c.prends(ude, 4) : c.prends(inde, lv === 2 ? 6 : 4), b = c.melange('abcdef'.slice(0, N.length).split('')), L = Object.fromEntries(N.map((k, i) => [k, b[i]]));
      const tegn = { ...c.grand(lv === 1 ? 'Se på kirken udefra.' : 'Se på kirken indefra.', lv === 1 ? 'kirken udefra' : 'kirken indefra', [660, 250], () => (lv === 1 ? D.kirkeude(L) : D.kirkeinde(L)), { min: lv === 3 ? 166 : 210, max: 256, words: b }), plain: true };
      const find = c.lettres('Find stedet på tegningen. Skriv bogstavet.'.replace('stedet', lv === 1 ? 'stedet' : 'tingen'), N.map((k) => [k, L[k]]), { cols: lv === 2 ? 3 : 2, min: 42, max: 54 });
      const nav = [['su/kyrkklocka', 'en kirkeklokke'], ['su/gravsten', 'en gravsten'], ['!kirkeskib', 'et kirkeskib'], ['su/altare', 'et alter'], ['su/dopfunt', 'en døbefont']].map(([f, n]) => [f, '', '', n, n, n]);
      const brug = [['!urut', 'orgel', 'giver musik til sangen'], ['su/dopfunt', 'døbefont', 'har vand til en dåb'], ['su/predikstol', 'prædikestol', 'er stedet, hvor præsten taler'], ['su/kyrkklocka', 'klokke', 'ringer i tårnet'], ['su/gravsten', 'gravsten', 'viser, hvem der er begravet her'], ['!kirkeskib', 'kirkeskib', 'hænger som pynt under loftet']].map(([f, n, t]) => [f, n, '', t, n, t]);
      const ja = ['Orglet giver musik.', 'Præsten taler fra prædikestolen.', 'Der er vand i døbefonten ved en dåb.', 'På en gravsten kan man læse et navn.'], nej = ['Kirkeskibet sejler på en sø.', 'Klokken hænger under bænken.', 'På kirkegården må man lege fangeleg.', 'Døbefonten er en komfur.'.replace('en komfur', 'et komfur')];
      if (lv === 1) return [tegn, find, c.relie('Hvad er det? Træk streger.', nav, 3, { min: 58, max: 74, lw: 200, rw: 260 })];
      if (lv === 2) return [tegn, find, c.relie('Hvad passer til tingen? Træk streger.', brug, 3, { min: 52, max: 62, lw: 230, rw: 330 })];
      return [tegn, find, c.vf('Er det rigtigt eller forkert? Sæt ring om.', ja, nej, 4, { labels: RF, min: 42, max: 52 }), c.ecris('Hvad vil du gerne spørge om ved besøget?', 1, '')];
    } });

  P.push({ id: 'G3-095', per: 1, title: 'Når et barn får et navn: dåb og navnefest', but: 'Kende to måder at fejre, at et barn har fået et navn.',
    ins: ['Hør om to familier. Er det dåb eller navnefest? Sæt ring om. Tegn.', 'Hør om to familier. Dåb, navnefest eller begge? Sæt kryds. Tegn.', 'Læs om to familier. Rigtigt eller forkert? Sæt ring om. Skriv om dit navn.'],
    how: 'Læs begge fortællinger lige roligt. Lad børnene spørge hjemme, hvis de har lyst: Hvem valgte mit navn? Hvad betyder det?',
    know: 'Alle børn i Danmark skal have et navn, inden de er et halvt år. Nogle bliver døbt, andre får en navnefest eller slet ingen fest. Ved en dåb i folkekirken er der mindst to faddere. Familier har mange måder at byde et barn velkommen på. Familierne på siden er fundet på.',
    safe: 'Spørg ikke: »Er du døbt?«. Barnet fortæller selv, hvis det har lyst. Alle navne er lige gode.',
    lv: (lv, c) => {
      const to = [c.lis('', 'Oskars lillesøster bliver døbt i kirken. Hun har en lang, hvid kjole på. Præsten siger hendes navn og hælder vand på hendes hoved tre gange. To faddere er med. Bagefter er der kage.', '!daab', { size: 74 }), c.lis('', 'Mayas lillebror får en navnefest derhjemme. Far læser hans navn højt, og alle klapper. Farmor synger en sang. Bagefter er der kage.', '!navnefest', { size: 74 })];
      const DB = [['', 'Præsten hælder vand på hovedet.'], ['', 'Familien er i kirken.'], ['', 'To faddere er med.'], ['', 'Barnet har en lang, hvid kjole på.']], NF = [['', 'Festen er derhjemme.'], ['', 'Far læser højt.'], ['', 'Farmor synger en sang.'], ['', 'Alle klapper.']], BG = [['', 'Der er kage bagefter.'], ['', 'Nogen siger barnets navn højt.'], ['', 'Festen handler om et lille barn.']];
      const ja = ['Præsten hælder vand på hovedet tre gange.', 'Navnefesten er derhjemme.', 'Begge familier spiser kage.', 'Der er to faddere med til dåben.'], nej = ['Farmor hælder vand på Mayas lillebror.', 'Oskars lillesøster får en navnefest.', 'Begge familier er i kirken.', 'Kun den ene familie spiser kage.'];
      if (lv === 1) return [...to, c.tri('Er det dåben eller navnefesten? Sæt ring om.', ['dåb', 'navnefest'], [DB, NF], 4, { min: 46, max: 56 }), c.dessine(c.un(['Tegn en kage med dit eget navn på.', 'Tegn en gave til et lille barn.', 'Tegn en fest for et lille barn.', 'Tegn et smukt navneskilt med dit navn.', 'Tegn din familie til en fest.']), '', { min: 110, max: 230 })];
      if (lv === 2) return [...to, c.tri('Hvor sker det? Sæt kryds.', ['dåb', 'navnefest', 'begge'], [DB, NF, BG], 5, { min: 42, max: 52, table: true }), c.dessine('Tegn det, der er ens ved de to fester.', '', { min: 80, max: 190 })];
      return [...to, c.vf('Er det rigtigt eller forkert? Sæt ring om.', ja, nej, 4, { labels: RF, min: 42, max: 50 }), c.ecris('Skriv om dit eget navn.', 1, 'Jeg hedder'), c.ecris('Hvad kan du godt lide ved dit navn?', 1, 'Mit navn')];
    } });

  P.push({ id: 'G2-910', per: 1, title: 'To familier fejrer: eid og jul', but: 'Sammenligne to fester og finde det, der er ens.',
    ins: ['Hvem gør det i fortællingen? Sæt ring om. Tegn mad til en fest.', 'Hvem gør det, en af dem eller begge? Sæt kryds. Tegn det, der er ens.', 'Læs. Rigtigt eller forkert? Sæt ring om. Skriv om festerne.'],
    how: 'Læs begge fortællinger lige roligt. Tegn to cirkler på tavlen, som går ind over hinanden. Skriv det, der er ens, i midten.',
    know: 'Eid al-fitr er festen efter ramadan. Den flytter sig fra år til år: Festen ligger cirka 11 dage tidligere for hvert år. Man beder, besøger hinanden og spiser god mad. Juleaften er den 24. december. Familierne på siden er fundet på, og andre familier fejrer på deres egen måde.',
    safe: 'Spørg ikke et barn: »Gør I sådan hos jer?«. Familier fejrer på hver sin måde, eller slet ikke.',
    lv: (lv, c) => {
      const to = [c.lis('', 'Ayas familie fejrer eid, når ramadan er slut. Aya får nyt tøj på. Om morgenen er der bøn i moskeen. Så siger de: »Eid mubarak!« De spiser søde kager. Bedsteforældrene er på besøg, og Aya får en gave.', 'su/moske', { size: 74 }), c.lis('', 'Oskars familie fejrer jul den 24. december. De spiser flæskesteg, kartofler og risalamande. De danser om juletræet og synger. Bedsteforældrene er på besøg, og Oskar får en gave.', '!juletre', { size: 74 })];
      const A = [['', 'fejrer, når ramadan er slut'], ['', 'siger: »Eid mubarak!«'], ['', 'får nyt tøj på'], ['', 'har været til bøn i moskeen']], O = [['', 'danser om et træ'], ['', 'fejrer i december'], ['', 'spiser flæskesteg'], ['', 'spiser risalamande']], B = [['', 'får en gave'], ['', 'har besøg af bedsteforældre'], ['', 'spiser god mad']];
      const ja = ['Begge familier har besøg af bedsteforældre.', 'Begge børn får en gave.', 'Ayas fest er efter ramadan.', 'Oskars familie danser om juletræet.'], nej = ['Oskar siger: »Eid mubarak!«', 'Aya danser om juletræet.', 'Begge fester er den 24. december.', 'Kun den ene familie spiser god mad.'];
      if (lv === 1) return [...to, c.tri('Hvem gør det i fortællingen? Sæt ring om.', ['Aya', 'Oskar'], [A, O], 4, { min: 44, max: 56 }), c.dessine(c.un(['Tegn den mad, du bedst kan lide til en fest.', 'Tegn et bord, der er dækket til fest.', 'Tegn en kage til en fest.', 'Tegn det tøj, du har på til en fest.', 'Tegn en lampe eller et lys til en fest.']), '', { min: 100, max: 220 })];
      if (lv === 2) return [...to, c.tri('Hvem gør det i fortællingen? Sæt kryds.', ['Aya', 'Oskar', 'begge'], [A, O, B], 5, { min: 40, max: 52, table: true }), c.dessine('Tegn det, der er ens ved de to fester.', '', { min: 70, max: 190 })];
      return [...to, c.vf('Er det rigtigt eller forkert? Sæt ring om.', ja, nej, 4, { labels: RF, min: 42, max: 50 }), c.ecris('Hvad er forskelligt ved de to fester?', 1, '')];
    } });

  P.push({ id: 'G1-778', per: 2, title: 'På opdagelse i lokalområdet', but: 'Undersøge stedet omkring skolen og fortælle, hvad jeg fandt.',
    ins: ['Gå på opdagelse. Sæt kryds ved det, I ser. Tegn noget fra turen.', 'Sæt kryds ved det, I ser. Natur eller lavet af mennesker? Sæt ring om. Tegn.', 'Hvad ser I? Sæt kryds. Natur eller mennesker? Sæt ring om. Tegn, og skriv.'],
    how: 'Gå en halv time, og stop fire steder: kig, lyt og mærk. Tag et underlag og en blyant med til hvert barn. Find ud af, hvor navnet på en vej kommer fra.',
    know: 'Selv på et lille sted er der spor af mennesker fra før: en gammel vej, et stengærde, en mindesten. Nogle af husene er ældre end noget menneske, der lever.',
    safe: 'Gå to og to med refleksveste på. Der går en voksen forrest og en bagest. Aftal på forhånd, hvor I går over vejen. Ved vand står der en voksen mellem børnene og vandet.',
    lv: (lv, c) => {
      const S = [['!bibliotek', 'et bibliotek'], ['g:kirke', 'en kirke'], ['P:parken', 'en legeplads'], ['w:affar', 'en købmand'], ['!legekontor', 'et lægehus'], ['!idrettsplass', 'en fodboldbane'], ['!minnestein', 'en mindesten'], ['g:gadekaer', 'et gadekær'], ['!baek', 'en bæk'], ['g:bindhus', 'et gammelt hus']], L = c.prends(S, 6), vis = (a, b, n) => c.liste('Hvad ser I? Sæt kryds.', L.slice(0, n || 6), { cols: 2, min: a, max: b });
      const mk = (n, na, me, a, b) => c.tri('Er det natur, eller er det lavet af mennesker? Sæt ring om.', ['natur', 'mennesker'], [na.map((t) => ['', t]), me.map((t) => ['', t])], n, { min: a, max: b });
      const teg = c.un(['Tegn det bedste, du så på turen.', 'Tegn en dør eller et hus, du så.', 'Tegn noget meget gammelt, du så.', 'Tegn noget meget småt, du fandt.', 'Tegn vejen, I gik.']);
      if (lv === 1) return [vis(62, 78), c.dessine(teg, '', { min: 240, max: 400 })];
      if (lv === 2) return [vis(64, 70), mk(4, ['en myre', 'en stor sten', 'en sky', 'græs', 'en fugl'], ['en bro', 'en bænk', 'en vej', 'et skilt', 'et hus'], 42, 50), c.dessine(teg, '', { min: 90, max: 190 })];
      return [vis(64, 70, 4), mk(4, ['en kogle', 'en fuglerede', 'et spindelvæv', 'mos', 'en myretue'], ['et hegn', 'en gadelampe', 'et brolagt torv', 'en flagstang', 'et busskur'], 42, 46), c.dessine(teg, '', { min: 74, max: 150 }), c.ecris('Skriv, hvad du fandt, og hvor det var.', 2, 'Jeg fandt')];
    } });

  const ST = [['!bibliotek', 'biblioteket', 'Her låner vi bøger.', 'Jeg skal finde noget at læse i ferien.', 'låne bøger'], ['!legekontor', 'lægehuset', 'Her undersøger lægen os.', 'Jeg har ondt i øret.', 'få hjælp, når man er syg'], ['!brannstasjon', 'brandstationen', 'Her holder brandbilerne klar.', 'Vi skal se, hvor stigevognen står.', 'se en brandbil'], ['!raadhus', 'rådhuset', 'Her arbejder kommunen.', 'Vi skal møde borgmesteren.', 'møde borgmesteren'], ['!idrettsplass', 'fodboldbanen', 'Her træner vi og spiller kamp.', 'Støvlerne er pakket. Jeg står på mål i dag.', 'spille fodbold'], ['!genbrug', 'genbrugspladsen', 'Her sorterer vi store ting, vi ikke bruger mere.', 'Bilen er fuld af pap og gamle rør.', 'aflevere pap'], ['!station', 'stationen', 'Her holder toget.', 'Vi skal rejse til Odense. Vi har billetter.', 'stå på toget']];
  P.push({ id: 'G1-959', per: 1, title: 'Steder i vores by', but: 'Fortælle, hvad man kan på almindelige steder i byen.',
    ins: ['Hvad gør man der? Træk streger. Tegn et sted, du kender.', 'Hvad gør man der? Træk streger. Hvor skal de hen? Sæt kryds.', 'Hvor skal de hen? Sæt kryds. Hvad hedder stedet? Skriv. Skriv en sætning.'],
    how: 'Find stederne på et kort over jeres kommune, og sæt en nål ved dem, børnene kender. Nogle steder ligger måske i en by i nærheden. Tal om, hvem der arbejder der.',
    know: 'Danmark er delt i 98 kommuner. Kommunen står for blandt andet skoler, børnehaver, biblioteker og affald. Kommunen har et rådhus og en borgmester.',
    lv: (lv, c) => {
      const R = ST.map(([f, n, g]) => [f, n, '', g, n, g]), q = ST.map(([, n, , s], i) => [`»${s}«`, n, [ST[(i + 2) % 7][1], ST[(i + 4) % 7][1]]]);
      if (lv === 1) return [c.relie('Hvad gør man der? Træk streger.', R, 4, { min: 78, max: 102, lw: 280, rw: 320 }), c.dessine('Tegn et sted, du kender. Hvad gør du der?', '', { min: 170, max: 280 })];
      if (lv === 2) return [c.relie('Hvad gør man der? Træk streger.', R, 5, { min: 62, max: 74, lw: 280, rw: 320 }), c.q('Hvor skal de hen? Sæt kryds.', q, 2)];
      return [c.q('Hvor skal de hen? Sæt kryds.', q, 2), c.mots('Hvad hedder stedet? Skriv.', ST.map(([f, n]) => [f === '!idrettsplass' ? f : f + '0', '', n]), 4, { cols: 2, min: 70, max: 84 }), c.ecris('Vælg et sted. Hvad kan man der?', 2, 'Jeg vælger')];
    } });

  P.push({ id: 'G1-855', per: 1, title: 'Mange jobs, ét rugbrød', but: 'Fortælle, hvem der er med til at lave et rugbrød.',
    ins: ['Hvad sker først? Skriv 1, 2, 3 og 4. Tegn din egen rugbrødsmad.', 'Hvad sker først? Skriv 1 til 5. Hvem gør det? Træk streger.', 'Skriv 1 til 5. Læs, og sæt kryds. Skriv et svar.'],
    how: 'Knus korn mellem to sten, og se melet komme frem. Smag på rugbrød, og find kernerne. Tæl til sidst, hvor mange mennesker der skal til for ét brød.',
    know: 'Rug kan dyrkes i Danmark, og rugbrød har været danskernes daglige brød i mere end 1000 år. Dejen hæver med surdej, og den gør brødet lidt syrligt. I dag bliver meget rugbrød bagt på fabrik, hvor maskiner hjælper bagerne.',
    safe: 'Spørg om allergi og cøliaki, før I smager. Der er gluten i rug.',
    lv: (lv, c) => {
      const S = [['su/maehdrescher', 'Landmanden høster rugen.', 'mark'], ['!jauhosakki', 'Møllen maler kornet til mel.', 'mel'], ['!taikina', 'Bageren laver dejen.', 'dej'], ['bakery/oven', 'Brødet bliver bagt i ovnen.', 'ovn'], ['!rugbroed', 'Rugbrødet er færdigt.', 'brød']];
      const hvem = [['occupations/farmer', 'landmanden', '', 'sår og høster rugen'], ['!moelleren', 'mølleren', '', 'maler kornet til mel'], ['occupations/baker', 'bageren', '', 'laver dejen og bager den'], ['occupations/truck_driver', 'chaufføren', '', 'kører brødet til butikken'], ['occupations/cashier', 'butiksassistenten', '', 'tager imod betaling i butikken']];
      const q = [['Hvad blander bageren melet med?', 'vand og surdej', ['halm og våde blade', 'jord og sand']], ['Hvilken farve har et rugbrød?', 'brun', ['hvid', 'grøn']], ['Hvorfor skal dejen i ovnen?', 'Varmen gør den til brød.', ['Ovnen maler den til mel.', 'Der bliver den ved med at være kold.']], ['Hvad sker der, hvis rugen ikke gror på marken?', 'Der bliver ikke noget mel.', ['Der bliver flere brød.', 'Møllen maler bare lidt hurtigere.']], ['Hvor kører chaufføren brødet hen?', 'til butikken', ['til møllen', 'til marken']]];
      const fire = c.un([[0, 1, 2, 4], [0, 1, 3, 4], [0, 2, 3, 4], [1, 2, 3, 4], [0, 1, 2, 3]]).map((i) => S[i]);
      if (lv === 1) return [c.ordre('Hvad sker først? Skriv 1, 2, 3 og 4.', fire.map(([f, , s]) => [f, { mark: 'høst', mel: 'mel', dej: 'dej', ovn: 'i ovnen', 'brød': 'færdigt brød' }[s], s]), { cols: 4, min: 170, max: 210 }), c.dessine(c.un(['Tegn den rugbrødsmad, du bedst kan lide.', 'Tegn pålæg og grønt på en rugbrødsmad.', 'Tegn en rugbrødsmad, der ligner et ansigt.', 'Tegn en madpakke med tre rugbrødsmadder.', 'Tegn dig selv, når du spiser rugbrød.']), '', { min: 220, max: 340 })];
      if (lv === 2) return [c.etapes('Fra mark til bord: Hvad sker først? Skriv 1 til 5.', S, { min: 56, max: 72 }), c.relie('Hvem gør det? Træk streger.', hvem, 4, { min: 50, max: 62, lw: 250, rw: 330 })];
      return [c.etapes('Fra mark til bord: Hvad sker først? Skriv 1 til 5.', [['', 'Landmanden sår rug på marken.', 'sår'], ['', 'Rugen gror og bliver moden.', 'gror'], ['', 'Møllen maler kornet til mel.', 'mel'], ['', 'Bageren bager brød af melet.', 'bager'], ['', 'Chaufføren kører brødet til butikken.', 'butik']], { min: 42, max: 58 }), c.q('Læs, og sæt kryds.', q.slice(0, 4), 1), c.ecris('Hvem hjælper ellers, så du kan få rugbrød?', 2, 'Der er også')];
    } });

  P.push({ id: 'G1-661', replaces: true, per: 1, title: 'Vi passer på vores sted', but: 'Finde det, der skal ryddes op, og fortælle, hvordan vi passer på.',
    ins: ['Find fem stykker affald, og sæt ring om dem. Passer vi på? Sæt ring om.', 'Find syv stykker affald. Passer vi på stedet? Sæt ring om. Tegn.', 'Find syv stykker affald. Hvor skal det hen? Sæt kryds. Skriv et løfte.'],
    how: 'Hold en oprydningsdag nær skolen. I skal bruge handsker, sække og affaldstænger. Tæl, hvad I finder, og sortér det, som kommunen siger.',
    know: 'Hvert forår holder Danmarks Naturfredningsforening Affaldsindsamlingen, og mange skoler er med. Plast bliver liggende i naturen meget længe, og dyr kan komme til at spise det. For flasker og dåser med pantmærke får man pant.',
    safe: 'Børn rører ikke glasskår, kanyler eller cigaretskod. De kalder på en voksen. Alle vasker hænder bagefter.',
    lv: (lv, c) => {
      const n = lv === 1 ? 5 : 7, m = D.affald(c.no, n), bil = c.grand(`Find ${n === 5 ? 'fem' : 'syv'} stykker affald, og sæt ring om dem.`, 'affald', [660, 290], () => m.svg, { min: [280, 240, 228][lv - 1], max: 300, key: m.navn.join(', '), words: [m.sign] });
      const ja = [['k:sorterar', 'Vi sorterer affaldet.'], ['!ruskpose', 'Vi samler affald i en sæk.'], ['1:arrose', 'Vi vander en lille plante.'], ['!renbaek', 'Vi holder bækken ren.']], nej = [['6:dechetparc', 'Affald bliver smidt på græsset.'], ['!knekkgrein', 'Grene bliver brækket af et træ.'], ['!tagging', 'Nogen maler på bænken.']];
      const vf = (k, a, b) => c.vf('Passer vi på stedet? Sæt ring om.', ja, nej, k, { labels: JN, min: a, max: b });
      const kol = [['!kassepapp', 'pap'], ['!pantautomat', 'pant'], ['!matpose', 'madaffald']], pools = [[['P:lada', 'en papkasse']], [['g:pant#daaseA', 'en tom sodavandsdåse'], ['g:pant#storC', 'en stor, tom flaske'], ['g:pant#plastB', 'en lille, tom vandflaske'], ['g:pant#glasA', 'en tom flaske af glas']], [['!eggeskall', 'æggeskaller'], ['!epleskrott', 'et æbleskrog']]];
      if (lv === 1) return [bil, vf(4, 60, 76)];
      if (lv === 2) return [bil, vf(3, 62, 70), c.dessine(c.un(['Hvor vil du rydde op? Tegn.', 'Tegn det affald, du tit ser.', 'Tegn dig selv med en affaldssæk.', 'Tegn et rent sted, du godt kan lide.', 'Tegn et skilt: Pas på naturen.']), '', { min: 92, max: 130 })];
      return [bil, c.tri('Hvor skal det hen? Sæt kryds.', kol, pools, 3, { colW: 112, min: 60, max: 64 }), c.ecris('Skriv et løfte om jeres sted.', 1, 'Jeg vil')];
    } });

  const OE = ['Jylland', 'Fyn', 'Sjælland', 'Bornholm'];
  P.push({ id: 'G1-177', slug: 'denmark-first-map', en: { title: 'Denmark on the Map: Jylland and the Islands', instruction: 'Color Denmark green and the sea blue. What is the place called? Write its name.', l: ['Color Denmark green and the sea blue. What is the place called? Write its name.', 'Find the letters on the map. What are the places called? Write. Check the answer.', 'Read the map. Where do you live? Draw a dot. Draw the bridge. Write a sentence.'] }, per: 1,
    title: 'Danmark på kortet: Jylland og de mange øer', but: 'Finde Jylland, Fyn, Sjælland og Bornholm på et kort.',
    ins: ['Farv Danmark grønt og vandet blåt. Hvad hedder stedet? Skriv navnet.', 'Find bogstaverne på kortet. Hvad hedder stederne? Skriv. Sæt kryds.', 'Læs kortet. Hvor bor du? Tegn en prik. Tegn broen. Sæt kryds. Skriv.'],
    how: 'Læg et stort kort på gulvet, så nord vender den rigtige vej. Lad børnene gå fra Jylland til Fyn og videre til Sjælland. Find jeres egen by sammen.',
    know: 'Jylland hænger sammen med Tyskland. Det kalder man en halvø. Resten af Danmark er øer, flere end 400 med navn. Sjælland er den største ø på kortet, og her ligger København. Storebæltsbroen går mellem Fyn og Sjælland. Kortet er tegnet enkelt, og nogle små øer mangler. Færøerne og Grønland er også med i rigsfællesskabet. De ligger langt mod nordvest og er ikke med på kortet.',
    lv: (lv, c) => {
      const b = c.melange(['A', 'B', 'C', 'D']), par = lv === 1 ? [['Jylland', 'Sjælland'], ['Jylland', 'Fyn'], ['Sjælland', 'Bornholm'], ['Jylland', 'Bornholm'], ['Fyn', 'Sjælland']][(c.no - 1) % 5] : OE, L = Object.fromEntries(par.map((k, i) => [k, lv === 1 ? 'AB'[i] : b[i]]));
      const linjer = Object.entries(L).sort((x, y) => (x[1] < y[1] ? -1 : 1)).map(([k, x]) => ['', `${x} er`, k]);
      const q = [['Hvilket af stederne er en halvø og hænger sammen med Tyskland?', 'Jylland', ['Fyn', 'Sjælland']], ['Hvilken ø ligger mellem Jylland og Sjælland?', 'Fyn', ['Bornholm', 'Læsø']], ['Hvilken ø ligger alene langt mod øst?', 'Bornholm', ['Fyn', 'Sjælland']], ['Hvilken dansk ø på kortet er størst?', 'Sjælland', ['Bornholm', 'Fyn']], ['Du sejler fra Sjælland til Bornholm. Hvad sejler du på?', 'havet', ['en å', 'en sø']]];
      if (lv === 1) return [c.grand(...kort({ bog: L }, 370, 440, 'Farv Danmark grønt og vandet blåt. Farv ikke Tyskland og Sverige.', 'Danmark grønt, vandet blåt; Tyskland og Sverige farves ikke')), c.mots('Hvad hedder stedet? Skriv.', linjer, 2, { fixe: true, cols: 2, min: 66, max: 80 })];
      if (lv === 2) return [{ ...c.grand(...kort({ bog: L, farv: true }, 290, 340, 'Se på kortet.')), plain: true }, c.mots('Hvad hedder stederne? Skriv.', linjer, 4, { fixe: true, cols: 2, min: 62, max: 76 }), c.q('Hvad viser kortet? Sæt kryds.', q, 1)];
      return [c.grand(...kort({ navne: OE }, 300, 350, 'Tegn en rød prik, hvor du bor. Tegn en bro fra Fyn til Sjælland.', 'barnets egen prik; en streg over vandet mellem Fyn og Sjælland')), c.q('Hvad viser kortet? Sæt kryds.', q, 2), c.ecris('Skriv en sætning om det sted, hvor du bor.', 1, 'Jeg bor', 'barnets egen sætning: i Jylland, på Fyn, på Sjælland, på Bornholm')];
    } });

  P.push({ id: 'G1-176', slug: 'symbols-of-denmark', en: { title: 'Symbols of Denmark: The Flag, the King, the Queen', instruction: 'Which flag is Danish? Check it. Color the flag. Check the answer.', l: ['Which flag is Danish? Check it. Color the flag. Check the answer.', 'Finish the flag and color it. Which word fits? Draw lines.', 'Draw and color the flag. What is it? Draw lines. When do we fly the flag? Write.'] }, per: 2,
    title: 'Flaget, kongen og dronningen', but: 'Kende det danske flag og flere tegn på Danmark.',
    ins: ['Hvilket flag er dansk? Sæt kryds. Farv flaget. Hvad er rigtigt? Sæt kryds.', 'Tegn flaget færdigt, og farv det. Hvilket ord passer? Træk streger.', 'Tegn og farv flaget. Hvad er det? Træk streger. Hvornår flager vi? Skriv.'],
    how: 'Find rødt og hvidt i klassen. Tal om, hvor børnene har set flaget: på fødselsdagsbordet, på en flagstang, til en fodboldkamp. Gå ud, og se efter flagstænger.',
    know: 'Det danske flag hedder Dannebrog. Frederik 10. har været konge siden den 14. januar 2024, og Mary er dronning. De bor på Amalienborg i København. Svanen er Danmarks nationalfugl. Til fødselsdag bruger mange familier flaget, også familier med rødder i andre lande.',
    lv: (lv, c) => {
      const farv = (m, h, a, b) => c.grand(h, 'dannebrog', [660, 196], () => D.flagfarve(m), { min: a, max: b, key: 'rødt flag med et hvidt kors; korset er lidt til venstre' });
      const q = [['Hvad hedder det danske flag?', 'Dannebrog', ['Danevirke', 'Danmarkskort']], ['Hvad er der på det danske flag?', 'et hvidt kors', ['en gul sol', 'en blå stjerne']], ['Hvad hedder den danske konge?', 'Frederik', ['Mads', 'Peter']], ['Hvad hedder den danske dronning?', 'Mary', ['Maja', 'Sofie']], ['Hvor bor kongen og dronningen?', 'på et slot', ['i et fyrtårn', 'i et sommerhus']]];
      const TE = [['!flDanmark', 'Dannebrog', 'det danske flag'], ['!kongekrone', 'en krone', 'et tegn på kongen og kongehuset'], ['!svane', 'en svane', 'Danmarks nationalfugl'], ['!amalienborg', 'Amalienborg', 'kongens og dronningens slot']];
      if (lv === 1) return [c.coche('Hvilket flag er dansk? Sæt kryds.', [['!flDanmark', '']], [['!flSverige', ''], ['!flNorge', ''], ['!flFinland', ''], ['!flIsland', '']], 1, 4, { cols: 5 }), farv('hele', 'Farv det danske flag.', 176, 230), c.q('Hvad er rigtigt? Sæt kryds.', [q[(c.no - 1) % 5], q[(c.no + 1) % 5]], 2, { fixe: true })];
      if (lv === 2) return [farv('halvt', 'Tegn flaget færdigt, og farv det.', 190, 250), c.relie('Hvilket ord passer til billedet? Træk streger.', TE.map(([f, n]) => [f, '', '', n, n, n]), 3, { min: 78, max: 106, lw: 210, rw: 250 })];
      return [farv('', 'Tegn flaget ved hjælp af mærkerne, og farv det.', 170, 210), c.relie('Hvad er det? Træk streger.', TE.map(([f, n, t]) => [f, n, '', t, n, t]), 4, { min: 62, max: 76, lw: 260, rw: 310 }), c.ecris('Hvornår flager vi? Skriv.', 1, 'Vi flager, når')];
    } });

  return P;
};
