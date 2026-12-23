/**
 * _no-world-1-sam-a.js: 1. trinn, samfunnsfag and livsmestring: vi i klassen, trygg i trafikken, jeg og familien, følelser og
 * grenser. A page about feelings, the body or a hard day never keys what the child feels; the grown-up to talk to is always named.
 */
'use strict';
const D = require('./_no-world-1-art.js');
module.exports = (K) => {
  const P = [];
  const JN = ['ja', 'nei'];

  /* ================= vi i klassen */
  P.push({ id: 'K-712', per: 1, title: 'Klassereglene våre', but: 'Fortelle hvilke regler som gjør det godt å være i klassen.',
    ins: ['Er det en god regel? Kryss av. Velg én regel dere trenger mest.', 'Er det en god regel? Kryss av. Hvorfor har vi regelen? Kryss av.', 'Hvorfor har vi regelen? Kryss av. Skriv en regel og tegn den.'],
    how: 'Lag reglene sammen den første uka. Si hva vi gjør, ikke hva vi ikke gjør: «Vi går inne» i stedet for «Ikke løp». Heng opp tre til fem regler og prøv dem i en uke.',
    know: 'Barn følger lettere regler de har vært med på å lage. En god regel er kort, og den gjelder alle, også de voksne.',
    lv: (lv, c) => {
      const ja = [['c:handupp', 'Vi rekker opp hånda.'], ['k:b6', 'Vi venter på tur.'], ['6:couloir', 'Vi går rolig inne.'], ['6:debarrasse', 'Vi rydder etter oss.'], ['k:hjalpupp', 'Vi hjelper hverandre.'], ['k:bjuder', 'Alle får være med.']], nei = [['6:couloircourt', 'Vi løper i gangen.'], ['6:parlenttous', 'Alle snakker samtidig.'], ['k:kastar', 'Vi kaster ting på hverandre.'], ['k:river', 'Vi ødelegger det andre har bygd.'], ['k:skrattar', 'Vi ler når noen er lei seg.'], ['6:feutresparterre', 'Vi lar ting ligge på gulvet.']];
      const q = [['Hvorfor rekker vi opp hånda?', 'så alle kan bli hørt', ['så vi blir slitne i armen', 'så læreren får gå hjem']], ['Hvorfor går vi rolig inne?', 'så ingen faller', ['så skoene blir nye', 'så klokka går fortere']], ['Hvorfor rydder vi sammen?', 'så vi finner tingene igjen', ['så vi slipper friminutt', 'så rommet blir mindre']], ['Hvorfor venter vi på tur?', 'så det blir rettferdig', ['så det tar hele dagen', 'så noen aldri får prøve']]];
      const velg = c.choix('Hvilken regel trenger dere mest? Kryss av én.', c.prends(ja, 3), { cols: 3, max: 230 });
      if (lv === 1) return [c.vf('Er det en god regel? Kryss av.', ja, nei, 4, { labels: JN, min: 62, max: 80 }), velg];
      if (lv === 2) return [c.vf('Er det en god regel? Kryss av.', ja, nei, 4, { labels: JN, min: 66, max: 80 }), c.q('Hvorfor har vi regelen? Kryss av.', q, 2, { stack: true })];
      return [c.q('Hvorfor har vi regelen? Kryss av.', q, 3, { stack: true }), c.ecris('Skriv en god regel for klassen.', 1, 'Vi'), c.dessine('Tegn regelen.', '', { min: 100, max: 220 })];
    } });

  P.push({ id: 'G1-653', replaces: true, per: 1, title: 'Regler på ulike steder', but: 'Fortelle hvilke regler som gjelder på ulike steder, og hvorfor.',
    ins: ['Hvilken regel passer på stedet? Trekk strek. Tegn et sted og en regel.', 'Hvilken regel passer? Trekk strek. Hvor er barna? Les og kryss av.', 'Hvor er barna? Kryss av. Hvorfor har vi regelen? Kryss av. Skriv en regel.'],
    how: 'Gå en regelrunde på skolen: gangen, garderoben, biblioteket og skolegården. Spør på hvert sted: Hva gjør vi her? Hvorfor?',
    know: 'Noen regler er bestemt i loven, andre bestemmer stedet selv. I skogen gjelder allemannsretten: Vi kan gå og leke der, men vi skal ta hensyn og ikke etterlate søppel.',
    lv: (lv, c) => {
      const R = [['P:bibliotek', 'biblioteket', 'c:viska', 'Vi hvisker.'], ['!svommehall', 'bassenget', '!dusj', 'Vi dusjer først.'], ['c:skog', 'skogen', '!ruskpose', 'Vi tar med søpla hjem.'], ['vehicles/bus', 'bussen', 'c:buss', 'Vi sitter med belte.'], ['!kryssfelt', 'gangfeltet', '6:tv-regarde', 'Vi ser til begge sider.']];
      const q = [['«Hysj! Folk leser her.»', 'på biblioteket', ['i skogen', 'i gymsalen']], ['«Husk å dusje før du hopper uti.»', 'i svømmehallen', ['på biblioteket', 'på bussen']], ['«Ta på beltet, nå kjører vi.»', 'på bussen', ['i skogen', 'på biblioteket']], ['«Vi tar med matpapiret hjem.»', 'i skogen', ['på kjøkkenet', 'i svømmehallen']], ['«Stopp og se før du går.»', 'ved gangfeltet', ['på kjøkkenet', 'på biblioteket']]];
      const w = [['Hvorfor dusjer vi før vi bader?', 'så vannet holder seg rent', ['så vi blir kalde', 'så håret vokser']], ['Hvorfor hvisker vi på biblioteket?', 'så andre får lese i fred', ['så bøkene får sove i hylla', 'så vi ikke lærer noe']], ['Hvorfor tar vi med søpla fra skogen?', 'så dyrene ikke skader seg', ['så sekken blir tung', 'så trærne ser oss når vi går']]];
      if (lv === 1) return [c.relie('Hvilken regel passer på stedet? Trekk strek.', R, 4, { min: 76, max: 96 }), c.dessine('Tegn et sted og en regel som gjelder der.', '', { min: 160, max: 280 })];
      if (lv === 2) return [c.relie('Hvilken regel passer på stedet? Trekk strek.', R, 5, { min: 60, max: 72 }), c.q('Hvor er barna? Kryss av.', q, 2)];
      return [c.q('Hvor er barna? Kryss av.', q, 2), c.q('Hvorfor har vi regelen? Kryss av.', w, 2, { stack: true }), c.ecris(`Skriv en regel som passer ${c.un(['i skolegården', 'i garderoben', 'i gymsalen', 'på do', 'i matpausen'])}.`, 2, 'Her')];
    } });

  P.push({ id: 'G1-836', per: 1, title: 'Å få venner og bli venner igjen', but: 'Finne ord som hjelper når vi vil leke sammen eller har vært uvenner.',
    ins: ['Er det vennlig? Kryss av. Tegn deg og en venn.', 'Hva kan du si? Kryss av. Hva skjer først? Skriv 1 til 4.', 'Hva skjer først? Skriv 1 til 4. Hva kan du si? Kryss av. Skriv noe hyggelig.'],
    how: 'Øv i ringen: «Kan jeg være med?» «Unnskyld.» «Skal vi prøve igjen?» La to og to spille en krangel og finne en slutt som er grei for begge.',
    know: 'Vi trenger ikke være bestevenner med alle, men vi kan være vennlige mot alle. Å be om å få være med er vanskelig for mange. Noen skoler har en vennebenk.',
    safe: 'Pass på dem som står alene ofte. Ikke be barnet fortelle om det foran klassen.',
    lv: (lv, c) => {
      const ja = [['k:bjuder', 'Bli med, du også!'], ['k:trostar', 'Går det bra med deg?'], ['k:hjalpupp', 'Skal jeg hjelpe deg opp?'], ['k:fraga', 'Kan jeg være med?'], ['k:delar', 'Vi kan dele fargene.']], nei = [['k:skrattar', 'Ha ha, du gråter!'], ['k:knuffar', 'Flytt deg!'], ['k:river', 'Tårnet ditt er stygt.'], ['6:sol-tire', 'Gi meg den, den er min!'], ['k:ensam', 'Du får ikke være med oss.']];
      const S = [['k:b1', 'De krangler om huska.'], ['k:b2', 'De stopper opp.'], ['k:b3', 'De snakker sammen.'], ['k:b6', 'De bytter på å huske.']];
      const q = [['Du vil være med i leken. Hva sier du?', 'Kan jeg være med?', ['Jeg ødelegger leken!', 'Dere er dumme.']], ['Du dyttet noen uten å mene det. Hva sier du?', 'Unnskyld! Slo du deg?', ['Det var din feil.', 'Du må ikke gråte.']], ['Noen sitter alene på vennebenken. Hva gjør du?', 'Jeg spør: Skal vi leke?', ['Jeg går en omvei.', 'Jeg peker og ler.']], ['Dere har vært uvenner. Hva kan du si?', 'Skal vi prøve igjen?', ['Jeg snakker aldri med deg.', 'Jeg fikk alt, og du fikk ingenting.']]];
      const ord = c.etapes('Hva skjer først? Skriv 1 til 4.', S, { min: 60, max: 72, cols: 2 });
      if (lv === 1) return [c.vf('Er det vennlig? Kryss av.', ja, nei, 4, { labels: JN, min: 64, max: 84 }), c.dessine('Tegn deg og en venn. Hva gjør dere?', '', { min: 180, max: 300 })];
      if (lv === 2) return [c.q('Hva er lurt å si eller gjøre? Kryss av.', q, 3, { stack: true }), ord];
      return [ord, c.q('Hva er lurt å si eller gjøre? Kryss av.', q, 2, { stack: true }), c.ecris('Skriv noe hyggelig til en i klassen.', 2, 'Jeg liker at du')];
    } });

  P.push({ id: 'G1-838', per: 2, title: 'Lek, erting eller mobbing?', but: 'Se forskjell på lek og mobbing og vite hvem vi sier fra til.',
    ins: ['Er alle med på leken? Kryss av. Hvem kan du si fra til? Kryss av.', 'Er det lek, eller må det stoppe? Kryss av. Tegn en voksen du stoler på.', 'Er det lek, eller må det stoppe? Kryss av. Hva gjør du? Skriv.'],
    how: 'Les setningene rolig og snakk om én om gangen. Spør: Er begge glade? Kan den ene si stopp? Skjer det igjen og igjen?',
    know: 'I leken har alle det gøy, og stopp betyr stopp. Mobbing er når noen er slemme mot en annen igjen og igjen, og den som blir utsatt, ikke klarer å stoppe det. Også én enkelt hendelse må tas på alvor: Alle som arbeider på skolen, har plikt til å følge med og si fra. Alle elever har rett til et trygt skolemiljø.',
    safe: 'Forteller et barn om mobbing, skal skolen undersøke og gjøre noe med det. Snakk med barnet på tomannshånd. Bruk aldri navn fra klassen som eksempel.',
    lv: (lv, c) => {
      const lek = [['k:b6', 'De bytter på å huske.'], ['k:bygger', 'De bygger sammen.'], ['c:hoppa', 'De hopper og har det gøy.'], ['k:b5', 'De husker sammen.']], stop = [['k:skrattar', 'De ler av én igjen og igjen.'], ['k:ensam', 'Én får ikke være med.'], ['k:knuffar', 'Én dytter en annen igjen og igjen.']];
      const ls = ['De løper om kapp, og alle ler.', 'De bygger en hytte, og alle er med.', 'Hun sier stopp, og de stopper leken.', 'De leker sisten og bytter på å ha den.'], ms = ['De gjemmer lua hans hver dag. Han gråter.', 'De sier stygge ord til henne hele uka.', 'Alle får bli med, men aldri Adam.', 'Hun sier stopp, men de dytter henne igjen.'];
      const q = [['Du ser at noen blir plaget. Hva gjør du?', 'Jeg henter en voksen.', ['Jeg later som ingenting.', 'Jeg ler sammen med de andre.']], ['Noen plager deg igjen og igjen. Hva er sant?', 'Det er ikke din feil.', ['Du må tåle det.', 'Det går over hvis du tier.']], ['Du sa fra, men det hjalp ikke. Hva gjør du?', 'Jeg sier fra til en voksen til.', ['Jeg gir opp.', 'Jeg holder meg hjemme fra skolen.']], ['Er det å sladre når du sier fra om mobbing?', 'Nei, det er å hjelpe.', ['Ja, du skal ordne det selv.', 'Ja, hvis du går på 1. trinn.']]];
      const hv = c.liste('Hvem kan du si fra til? Kryss av. Du kan velge flere.', c.melange([['1:prof', 'læreren'], ['f:mammapappa', 'de hjemme'], ['su/skolskoterska', 'helsesykepleier'], ['1:grandsparents', 'besteforeldre']]), { cols: 2, min: 72, max: 100 });
      if (lv === 1) return [c.vf('Er alle med på leken? Kryss av.', lek, stop, 4, { labels: JN, min: 66, max: 86 }), hv];
      if (lv === 2) return [c.vf('Er det lek, eller må det stoppe? Kryss av.', ls, ms, 3, { labels: ['lek', 'må stoppe'], min: 46, max: 58 }), c.q('Hva er riktig? Kryss av.', q, 2, { stack: true }), c.dessine('Tegn en voksen du kan snakke med.', '', { min: 90, max: 170 })];
      return [c.vf('Er det lek, eller må det stoppe? Kryss av.', ls, ms, 3, { labels: ['lek', 'må stoppe'], min: 46, max: 56 }), c.q('Hva er riktig? Kryss av.', q, 2, { stack: true }), c.ecris('Hva kan du gjøre når noen står alene?', 2, 'Jeg kan')];
    } });

  P.push({ id: 'G1-837', per: 2, title: 'Vi lærer på ulike måter', but: 'Fortelle hva som hjelper meg når jeg skal lære noe nytt.',
    ins: ['Hva hjelper barnet? Trekk strek. Hva hjelper deg? Kryss av.', 'Hva hjelper barnet? Trekk strek. Hva hjelper deg? Kryss av. Tegn.', 'Hva kan hjelpe? Kryss av. Hva hjelper deg? Kryss av og skriv.'],
    how: 'Vis hjelpemidlene i klasserommet: hørselvern, stor skrift, lydbok og pausekort. Alle får prøve. Da blir det vanlig å bruke det man trenger.',
    know: 'Noen trenger ro, noen trenger å høre, og noen må bevege seg. Et hjelpemiddel er som briller: Det gir ingen fordel, det gjør det mulig å være med.',
    safe: 'Ikke bruk barn i klassen som eksempel. Ingen skal måtte fortelle hva de strever med.',
    lv: (lv, c) => {
      const R = [['!stoy', 'Det er mye bråk.', 'w:horselkapor', 'hørselvern'], ['!smaabok', 'Små bokstaver.', 'o:lupp', 'lupe'], ['!uroligstol', 'Kroppen er urolig.', '!pauselop', 'en liten pause ute'], ['!langtekst', 'Teksten er lang.', 'w:ljudbok', 'lydbok']];
      const H = [['w:horselkapor', 'å ha det stille'], ['w:ljudbok', 'å høre det'], ['!pauselop', 'å bevege meg'], ['!lesesammen', 'å få hjelp av en venn'], ['c:handupp', 'å spørre læreren']];
      const q = [['Sara hører dårlig. Hva hjelper?', 'at hun kan se den som snakker', ['å stå bak henne og snakke', 'å slukke lyset']], ['Leo blir sliten av å skrive. Hva hjelper?', 'en liten pause', ['å skrive uten stopp', 'å få en knekt blyant']], ['Mia forstår ikke oppgaven. Hva hjelper?', 'å spørre en gang til', ['å gjemme arket', 'å late som ingenting']], ['Omar kan ikke lese alt ennå. Hva hjelper?', 'å høre teksten først', ['å få lengre tekst', 'å snu boka opp ned']]];
      const meg = (n, a, b) => c.liste('Hva hjelper deg? Kryss av. Du kan velge flere.', c.prends(H, n), { cols: 2, min: a, max: b });
      if (lv === 1) return [c.relie('Hva hjelper barnet? Trekk strek.', R, 3, { min: 82, max: 104 }), meg(4, 72, 104)];
      if (lv === 2) return [c.relie('Hva hjelper barnet? Trekk strek.', R, 4, { min: 70, max: 82 }), meg(4, 66, 78), c.dessine('Tegn deg selv når du lærer best.', '', { min: 88, max: 200 })];
      return [c.q('Hva kan hjelpe? Kryss av.', q, 2, { stack: true }), meg(4, 60, 84), c.ecris('Fortell når du lærer best.', 2, 'Jeg lærer best når')];
    } });

  P.push({ id: 'G1-773', per: 2, title: 'Klassemøte: forslag og avstemning', but: 'Telle stemmer og forstå hvordan klassen bestemmer sammen.',
    ins: ['Tell stemmene. Skriv tallet. Hva vant? Kryss av. Tegn ditt forslag.', 'Tell stemmene og skriv tallet. Hva vant? Kryss av. Sant eller usant?', 'Tell stemmene. Hva vant? Kryss av. Skriv ditt eget forslag og hvorfor.'],
    how: 'Hold et ekte klassemøte om noe barna virkelig får bestemme, for eksempel en lek på fredag. Velg en ordstyrer. Alle har én stemme. Tell høyt sammen.',
    know: 'Barn har rett til å si hva de mener. En avstemning er én måte å bestemme på. Flertallet vinner, men vi hører på dem som ville noe annet også.',
    lv: (lv, c) => {
      const ALT = [['k:fotboll', 'fotball'], ['P:sjunger', 'synge'], ['k:bygger', 'bygge'], ['c:skog', 'tur i skogen'], ['P:malarbord', 'male']];
      const v = c.prends(ALT, 3), tal = [[7, 4, 9], [5, 8, 6], [9, 3, 7], [4, 10, 8], [8, 6, 5]][(c.no - 1) % 5], t = lv === 1 ? tal.map((x) => Math.max(2, x - 2)) : tal, best = v[t.indexOf(Math.max(...t))][1], rest = v.map((x) => x[1]).filter((x) => x !== best);
      const tab = c.art('Hver strek er én stemme. Tell og skriv tallet.', (px) => D.stemmer(K, v.map((x, i) => [c.fig(x[0]), x[1], t[i]]), px), { min: 210, max: 270, key: v.map((x, i) => `${x[1]} ${t[i]}`).join(' · '), words: [v.map((x) => x[1]).join(), t.join()], wt: 1 });
      const o = rest.slice(), r = c.no % 3; o.splice(r, 0, best); const minst = v[t.indexOf(Math.min(...t))][1], o2 = v.map((x) => x[1]).filter((x) => x !== minst), r2 = (c.no + 1) % 3; o2.splice(r2, 0, minst);
      const sp = K.ask('Se på stemmene og kryss av.', [{ q: 'Hva fikk flest stemmer?', o, r }].concat(lv > 1 ? [{ q: 'Hva fikk færrest stemmer?', o: o2, r: r2 }] : []), {});
      const s = ['Alle har én stemme hver.', 'Vi hører på den som snakker.', 'Det er lov å mene noe annet enn en venn.', 'Alle kan komme med forslag.'], u = ['Den eldste får to stemmer.', 'Bare læreren får stemme.', 'Vi ler av forslag vi ikke liker.', 'Den som roper høyest, bestemmer.'];
      if (lv === 1) return [tab, sp, c.dessine('Hva vil du gjøre på fredag? Tegn forslaget ditt.', '', { min: 180, max: 300 })];
      if (lv === 2) return [tab, sp, c.vf('Sant eller usant? Kryss av.', s, u, 3, { min: 42, max: 54 })];
      return [tab, sp, c.ecris('Skriv forslaget ditt og hvorfor.', 3, 'Jeg foreslår')];
    } });

  /* ================= trygg i trafikken */
  const TRYGT = [['!kryssfelt', 'i gangfeltet', 'gangfelt'], ['!kryssbru', 'på gangbrua', 'gangbru'], ['6:tv-passagevert', 'når mannen er grønn', 'grønt lys']], UTRYGT = [['!kryssbiler', 'mellom parkerte biler', 'mellom biler'], ['!krysssving', 'i en sving', 'i en sving'], ['!krysstog', 'over togskinnene', 'over skinnene']];
  P.push({ id: 'G1-767', per: 2, title: 'Hvor er det trygt å krysse veien?', but: 'Velge et trygt sted å krysse og vite hva vi gjør før vi går.',
    ins: ['Er det trygt å krysse her? Kryss av. Hva gjør du først? Skriv 1 til 3.', 'Er det trygt? Kryss av. Hva gjør du først? Skriv 1 til 4.', 'Hva gjør du først? Skriv 1 til 4. Hva er lurt? Kryss av. Skriv en regel.'],
    how: 'Gå ut og øv på ordentlig ved et gangfelt nær skolen. La barna stoppe, se, lytte og få øyekontakt med sjåføren før dere går sammen.',
    know: 'Biler skal stoppe for den som skal over i et gangfelt, men vi kan aldri være sikre på at føreren har sett oss. Små barn er vanskelige å se mellom parkerte biler.',
    safe: 'Barn på seks og sju år trenger en voksen i trafikken. De ser og hører ikke alltid hvor bilen kommer fra. De voksne har ansvaret. Uten fortau går vi på venstre side av veien. Da ser vi bilene som kommer mot oss. Er det farlig der, kan vi gå på høyre side.',
    lv: (lv, c) => {
      const S = [['k:st1', 'Jeg stopper.'], ['k:st2', 'Jeg ser til begge sider.'], ['k:st3', 'Jeg venter til bilen har stoppet.'], ['k:st4', 'Jeg går rolig over.']];
      const q = [['En bil står stille ved gangfeltet. Hva gjør du?', 'Jeg ser på sjåføren før jeg går.', ['Jeg løper med en gang.', 'Jeg ser ned på mobilen og går.']], ['Ballen triller ut i veien. Hva gjør du?', 'Jeg stopper og roper på en voksen.', ['Jeg løper etter ballen.', 'Jeg kryper under bilen.']], ['Du går av bussen og skal over veien. Hva gjør du?', 'Jeg venter til bussen har kjørt.', ['Jeg går over rett foran bussen.', 'Jeg løper bak bussen.']], ['Det finnes ikke fortau. Hva gjør du?', 'Jeg går helt ute på venstre side, sammen med en voksen.', ['Jeg går midt i veien.', 'Jeg går i grøfta og ser på mobilen hele tida.']]];
      const tf = (n, a, b) => c.vf('Er det trygt å krysse her? Kryss av.', TRYGT.map((x) => [x[0], x[1][0].toUpperCase() + x[1].slice(1) + '.']), UTRYGT.map((x) => [x[0], x[1][0].toUpperCase() + x[1].slice(1) + '.']), n, { labels: JN, min: a, max: b, figMax: 100 });
      const st = c.ordre('Hva gjør du først? Skriv 1 til 4.', S, { cols: 2, min: 104, max: lv === 3 ? 160 : 124 });
      if (lv === 1) return [tf(4, 82, 104), c.ordre('Hva gjør du først? Skriv 1, 2 og 3.', [S[0], S[1], S[3]], { max: 220 })];
      if (lv === 2) return [tf(4, 66, 76), st];
      return [st, c.q('Hva er lurt? Kryss av.', q, 1, { stack: true }), c.ecris('Skriv en regel for trygg skolevei.', 2, 'Før jeg går over veien,')];
    } });

  P.push({ id: 'G1-777', per: 2, title: 'Skoleveien min: kart og trygg vei', but: 'Følge en vei på kartet og vite hvor det er trygt å gå.',
    ins: ['Se på kartet. Hvilket tall har stedet? Skriv. Tegn noe på skoleveien din.', 'Følg den gule linja. Kryss av. Hvordan kommer du til skolen? Kryss av.', 'Se på kartet. Kryss av. Tegn ditt eget kart og skriv hva du passer på.'],
    how: 'Ta fram kartet over nærmiljøet og finn skolen. La barna fortelle hva de går forbi. Tegn et stort kart på gulvet med maskeringsteip og gå på det.',
    know: 'På et kart ser vi alt ovenfra. Tegn viser hva som er hva. Noen går, noen sykler sammen med en voksen, og noen tar skolebuss, ferge eller taxi.',
    safe: 'Ikke skriv ordentlige adresser på arket. Skoleveien øver barnet på sammen med en voksen.',
    lv: (lv, c) => {
      const m = D.skolevei(c.no), kart = { ...c.grand('Se på kartet. Den gule linja er veien til skolen.', 'skolevei', [660, 300], () => m.svg, { min: [262, 243, 230][lv - 1], max: 300, words: [m.sign] }), plain: true };
      const sted = c.lettres('Hvilket tall har stedet på kartet?', m.steder.map(([t, n, f]) => [t, String(n), t, f]), { cols: 2, min: 72, max: 78, figMax: 62 });
      const sp = (n) => K.ask('Følg den gule linja. Kryss av.', m.sporsmal.slice(0, n), {});
      const meg = c.liste('Hvordan kommer du til skolen? Kryss av.', [['6:rue-cartable', 'jeg går'], ['k:cyklar', 'jeg sykler'], ['vehicles/bus', 'med buss'], ['vehicles/car', 'med bil'], ['vehicles/ferry', 'med ferge'], ['su/taxi-europa', 'med taxi']], { cols: 3, min: 68, max: 84 });
      if (lv === 1) return [kart, sted, c.dessine('Tegn noe du ser på skoleveien din.', '', { min: 104, max: 220 })];
      if (lv === 2) return [kart, sp(2), meg];
      return [kart, sp(1), c.dessine('Tegn kart over skoleveien din. Tegn huset, veien og skolen.', '', { min: 150, max: 210 }), c.ecris('Hva må du passe på?', 1, 'Jeg passer på')];
    } });

  P.push({ id: 'G1-758', per: 2, title: 'Synlig i mørket: refleks og lys', but: 'Forstå hvorfor vi bruker refleks, og hvor den skal være.',
    ins: ['Hvem er lett å se i mørket? Kryss av. Tegn refleks på barnet.', 'Hvem er lett å se i mørket? Kryss av. Sant eller usant? Kryss av. Tegn.', 'Sant eller usant? Kryss av. Tegn refleks på barnet. Skriv et råd.'],
    how: 'Slå av lyset og lys med lommelykt på en refleks og på en mørk jakke. Stå langt unna. La barna sjekke refleksene på sine egne klær og sekker.',
    know: 'Uten refleks ser bilføreren deg først på 25 til 30 meters avstand. Med refleks ser føreren deg på omtrent 140 meters avstand. Heng refleksen lavt, så billyset treffer den. Refleksdagen er i oktober.',
    lv: (lv, c) => {
      const se = c.coche('Hvem er lett å se i mørket? Kryss av.', [['su/barn-reflex', 'med refleks'], ['su/barn-vast', 'med refleksvest']], [['su/barn-morkt', 'i mørke klær']], 2, 1, { cols: 3, min: 150, max: lv === 1 ? 262 : 190, figMax: 200 });
      const s = ['Refleksen lyser når billyset treffer den.', 'Refleksen skal henge lavt.', 'Også voksne trenger refleks.', 'Vi bruker refleks når det er mørkt.', 'En sykkel må ha lys når det er mørkt.'], u = ['Refleksen lyser av seg selv i skuffen.', 'En refleks i lomma virker godt.', 'Bilføreren ser svarte klær best.', 'Bare små barn trenger refleks.', 'Refleks virker best midt på dagen.'];
      const teg = c.grand('Tegn refleks der bilføreren kan se den: på armer, bein og sekk.', 'reflektegn', [660, 230], () => D.reflektegn(c.no), { min: lv === 1 ? 230 : 190, max: lv === 1 ? 330 : 240, key: 'refleks på begge sider, helst lavt: ved knærne, på ermene og på sekken', words: [c.no] });
      if (lv === 1) return [se, teg];
      if (lv === 2) return [se, c.vf('Sant eller usant? Kryss av.', s, u, 4, { min: 42, max: 50 }), teg];
      return [c.vf('Sant eller usant? Kryss av.', s, u, 5, { min: 42, max: 50 }), teg, c.ecris('Skriv et råd til noen som går i mørke klær.', 2, 'Husk')];
    } });

  P.push({ id: 'G1-950', per: 2, title: 'Nødnumre: 110, 112 og 113', but: 'Vite hvilket nummer vi ringer når noen trenger hjelp med en gang.',
    ins: ['Hvem hjelper? Trekk strek. Ringe med en gang? Kryss av.', 'Hvem ringer vi? Kryss av. Ringe eller spørre en voksen? Kryss av.', 'Skriv nummeret. Ringe eller spørre en voksen? Kryss av. Hva sier du? Skriv.'],
    how: 'Øv med en lekemobil. Barna sier hva som har skjedd, hvor de er, og hva de heter. De legger ikke på før den voksne i telefonen sier fra.',
    know: '110 er brann, 112 er politi, og 113 er ambulanse. Ringer man feil nødnummer, blir man satt over. Appen Hjelp 113 viser hvor telefonen er. En låst mobil kan også ringe nødnummer.',
    safe: 'Vi ringer aldri nødnummer på tull. Er en voksen i nærheten, roper vi på den voksne først.',
    lv: (lv, c) => {
      const R = [['su/brannbil', 'Det brenner.', '!n110', '110 brann'], ['!politibil', 'Noen bryter seg inn.', '!n112', '112 politi'], ['su/ambulans-norden', 'Noen våkner ikke.', '!n113', '113 ambulanse']];
      const ring = [['!huset_brenner', 'Det brenner i et hus.'], ['k:medvetslos', 'Noen ligger og våkner ikke.'], ['!innbrudd', 'Noen bryter seg inn i huset.'], ['k:isvak', 'Noen har falt gjennom isen.']], spor = [['w:skrubbsar', 'Jeg har skrubbet kneet.'], ['!votteborte', 'Jeg har mistet votten.'], ['6:laitrenverse', 'Jeg har sølt melk.'], ['!blyanttrill', 'Blyanten min er borte.']];
      const q = [['Det brenner i søppelkassa.', '110', ['112', '113']], ['Bestefar faller om og puster rart.', '113', ['110', '112']], ['Noen knuser et vindu og stjeler.', '112', ['113', '110']], ['Du lukter brann og ser røyk.', '110', ['113', '112']]];
      const tf = (n, a, b) => c.vf('Ringe nødnummer, eller spørre en voksen? Kryss av.', ring, spor, n, { labels: ['ringe', 'spørre'], min: a, max: b, figMax: 90 });
      const nr = c.mots('Skriv nummeret.', [['su/brannbil', 'brann', '110'], ['!politibil', 'politi', '112'], ['su/ambulans-norden', 'ambulanse', '113']], 3, { min: 62, max: 74, bankLab: 'Tall:' });
      if (lv === 1) return [c.relie('Hvem hjelper? Trekk strek.', R, 3, { min: 82, max: 108 }), tf(4, 68, 86)];
      if (lv === 2) return [c.q('Hvilket nummer ringer du? Kryss av.', q, 3), tf(4, 62, 72)];
      return [nr, tf(3, 64, 70), c.ecris('Hva sier du i telefonen? Fortell hva som har skjedd, og hvor du er.', 2, 'Hei, jeg heter')];
    } });

  /* ================= jeg og familien */
  P.push({ id: 'G1-756', per: 2, title: 'Tidslinja mi: fra baby til skolebarn', but: 'Sette hendelser i eget liv i rekkefølge på en tidslinje.',
    ins: ['Hva skjer først i livet til Nora? Skriv 1 til 3. Tegn deg selv før og nå.', 'Hva skjer først i livet til Nora? Skriv 1 til 5. Tegn på tidslinja di.', 'Hva skjer først i livet til Nora? Skriv 1 til 5. Lag din egen tidslinje.'],
    how: 'Lag en snor på veggen med tall fra 0 til 6. Heng opp tegninger der de hører hjemme. Fortell om noe du selv husker fra da du var seks.',
    know: 'En tidslinje går fra det som var først, til det som er nå. Barn begynner å gå og snakke til ulik tid, og det er helt vanlig. Vi husker sjelden noe fra før vi var tre år.',
    safe: 'Noen barn vet lite om tida som baby, for eksempel barn i fosterhjem eller adopterte barn. Alle kan velge hendelser de vet om, eller begynne i barnehagen.',
    lv: (lv, c) => {
      const S = [['6:age-bebe', 'Nora blir født.'], ['6:age-marche', 'Nora lærer å gå.'], ['P:forskola', 'Nora går i barnehagen.'], ['!skolestart', 'Nora begynner på skolen.']], S5 = S.slice(0, 1).concat([['6:age-quatrepattes', 'Nora krabber.']], S.slice(1));
      const tl = (h, L, a, b) => c.grand(h, 'tidslinje', [660, 220], () => D.tidslinje(L), { min: a, max: b, key: 'elevens egne hendelser' });
      if (lv === 1) return [c.ordre('Dette er livet til Nora. Hva skjer først? Skriv 1, 2 og 3.', [S[0], S[2], S[3]], { max: 230 }), c.dessine('Tegn deg selv.', ['da jeg var liten', 'nå'], { min: 220, max: 320 })];
      if (lv === 2) return [c.etapes('Dette er livet til Nora. Hva skjer først? Skriv 1 til 5.', S5, { min: 64, max: 68 }), tl('Tegn på tidslinja di.', ['født', '', 'nå'], 200, 226)];
      return [c.etapes('Dette er livet til Nora. Hva skjer først? Skriv 1 til 5.', S5, { cols: 2, min: 66, max: 76 }), tl('Lag tidslinja di. Skriv hvor gammel du var.', ['', '', '', ''], 200, 226), c.ecris('Fortell om noe du husker.', 1, 'Jeg husker')];
    } });

  P.push({ id: 'G1-657', replaces: true, per: 2, title: 'Vi intervjuer en eldre person', but: 'Lage spørsmål og spørre en eldre person om livet før.',
    ins: ['Hvem kan fortelle? Kryss av. Velg et spørsmål. Tegn svaret.', 'Får du vite noe om livet før? Kryss av. Velg et spørsmål. Tegn svaret.', 'Får du vite noe om livet før? Kryss av. Skriv et spørsmål. Tegn svaret.'],
    how: 'Inviter en besteforelder, en nabo eller en ansatt på skolen. Øv på spørsmålene først. Ett barn spør, de andre lytter. Takk til slutt.',
    know: 'Det folk forteller om eget liv, er en kilde til historien. To personer kan huske det samme ulikt. Bilder og gjenstander hjelper oss å huske.',
    safe: 'Den som skal intervjues, må ikke være i slekt. Noen har vonde minner. Det er lov å la være å svare.',
    lv: (lv, c) => {
      const Q = [['1:billes', 'Hva lekte du med?'], ['1:pupitre', 'Hvordan var skolen?'], ['o:grot', 'Hva spiste dere?'], ['beach/sandcastle', 'Hva gjorde du om sommeren?'], ['!avis', 'Hvordan fikk dere nyheter?'], ['k:cyklar', 'Hvordan kom du til skolen?']];
      const god = ['Hva lekte du da du var liten?', 'Hvordan kom du til skolen?', 'Hva spiste dere til middag?', 'Hva hadde dere ikke hjemme?'], dar = ['Heter du Kari?', 'Hvorfor er du så gammel?', 'Kan vi slutte nå?', 'Er du ferdig snart?'];
      const vis = (n) => c.choix('Velg et spørsmål du vil stille. Kryss av.', c.prends(Q, n), { cols: 3, max: 160 });
      if (lv === 1) return [c.coche('Hvem kan fortelle om gamle dager? Kryss av.', [['1:grandsparents', 'besteforeldre'], ['!mormor', 'mormor']], [['6:age-bebe', 'en baby'], ['6:age-quatrepattes', 'lillebror']], 1, 2, { cols: 3, min: 130, max: 170 }), vis(3), c.dessine('Tegn det du fikk vite.', '', { min: 140, max: 250 })];
      if (lv === 2) return [c.vf('Får du vite noe om livet før? Kryss av.', god, dar, 4, { labels: JN, min: 42, max: 52 }), vis(3), c.dessine('Tegn det du fikk vite.', '', { min: 130, max: 240 })];
      return [c.vf('Får du vite noe om livet før? Kryss av.', god, dar, 4, { labels: JN, min: 42, max: 50 }), c.ecris('Skriv et spørsmål som begynner med «Hva» eller «Hvordan».', 2, ''), c.ecris('Skriv svaret du fikk.', 2, 'Svaret var'), c.dessine('Tegn svaret.', '', { min: 92, max: 160 })];
    } });

  P.push({ id: 'G1-658', replaces: true, per: 2, title: 'Skolen før og nå', but: 'Sammenligne skolen da besteforeldre og oldeforeldre var små, med skolen nå.',
    ins: ['Er det skolen før eller skolen nå? Kryss av. Tegn klasserommet ditt.', 'Før eller nå? Kryss av. Hva har vi i stedet nå? Trekk strek.', 'Hva har vi i stedet nå? Trekk strek. Bare før, eller nå også? Kryss av. Skriv.'],
    how: 'Spør på biblioteket eller museet om et gammelt skolebilde fra stedet dere bor på. Lek en skoletime fra gamle dager, og hopp paradis i friminuttet.',
    know: 'For hundre år siden satt barna ved pulter på rekke, og læreren satt ved kateteret. Mange gikk på skole annenhver dag på landet. Noen gikk på ski til skolen.',
    lv: (lv, c) => {
      const for_ = [['1:ardoise', 'steintavle'], ['1:porteplume', 'penn og blekk'], ['1:pupitre', 'pult med lokk'], ['!kateter', 'kateter'], ['1:poele', 'vedovn i klasserommet']], na = [['su/tablet-klick', 'nettbrett'], ['classroom/whiteboard', 'hvit tavle'], ['w:laptop', 'PC'], ['w:ljudbok', 'lydbok']];
      const R = [['1:porteplume', 'penn og blekk', '!kulepenn', 'kulepenn'], ['1:poele', 'vedovn', 'around the house/heater', 'elektrisk ovn'], ['1:ardoise', 'steintavle', 'classroom/notebook', 'skrivebok'], ['!skitilskole', 'på ski til skolen', 'vehicles/bus', 'skolebuss']];
      const bg = ['Barna lærer å lese.', 'Barna leker i friminuttet.', 'Barna har en lærer.', 'Barna lærer å regne.'], bf = ['Barna skriver på steintavle.', 'Barna dypper pennen i blekk.', 'Læreren fyrer i vedovnen.', 'Alle sitter i pulter med lokk.'];
      const tri = (n, a, b) => c.tri('Er det fra skolen før eller skolen nå? Kryss av.', ['før', 'nå'], [for_, na], n, { min: a, max: b });
      if (lv === 1) return [tri(4, 66, 88), c.dessine('Tegn klasserommet ditt.', '', { min: 190, max: 300 })];
      if (lv === 2) return [tri(5, 56, 62), c.relie('Hva har vi i stedet nå? Trekk strek.', R, 3, { min: 66, max: 78 })];
      return [c.relie('Hva har vi i stedet nå? Trekk strek.', R, 4, { min: 60, max: 68 }), c.vf('Bare før, eller både før og nå? Kryss av.', bg, bf, 3, { labels: ['både før og nå', 'bare før'], min: 42, max: 48 }), c.ecris('Ville du gått på skole før? Hvorfor?', 2, '')];
    } });

  P.push({ id: 'G1-656', replaces: true, per: 2, title: 'Et gammelt postkort og et gammelt bilde', but: 'Finne ut noe om livet før ved å se nøye på et postkort og et bilde.',
    ins: ['Se på tegningen av en gate i 1905. Hva ser du? Kryss av. Tegn.', 'Se på postkortet. Finn stedet, året og hvem som skrev. Kryss av.', 'Se på postkortet. Kryss av. Skriv et postkort til en venn.'],
    how: 'Se på arket i to minutter uten å snakke. Så forteller hvert barn én ting de ser, og én ting de lurer på. Skriv et ekte postkort til slutt.',
    know: 'Postkort og bilder er spor etter livet før. Stempelet viser hvor og når kortet ble sendt. Tegningen av gata og kortet er laget til arket. Ta gjerne med et ekte fra museet eller hjemmefra.',
    lv: (lv, c) => {
      const m = D.postkort(c.no), bilde = (a, b) => ({ ...c.grand('Slik kunne en gate se ut i 1905. (Tegning)', 'gammelgate', [660, 230], () => D.gammelgate(c.no), { min: a, max: b, words: [c.no] }), plain: true }), kort = (a, b) => ({ ...c.grand('Et postkort for lenge siden.', 'postkort', [660, 250], () => m.svg, { min: a, max: b, words: [m.sign] }), plain: true });
      const ja = [['animals/horse', 'hest'], ['!vogn', 'vogn'], ['!lyktestolpe', 'gatelykt']], nei = [['vehicles/car', 'bil'], ['su/platt-tv', 'tv'], ['1:smartphone', 'mobil']];
      if (lv === 1) return [bilde(200, 240), c.coche('Hva ser du på bildet? Kryss av.', ja, nei, 2, 2, { cols: 4, min: 120, max: 150 }), c.dessine('Hva ser du i gata der du bor nå? Tegn.', '', { min: 130, max: 260 })];
      const sp = K.ask('Se på postkortet. Kryss av.', m.sporsmal.slice(0, lv === 2 ? 4 : 2), {});
      if (lv === 2) return [kort(220, 260), sp];
      return [kort(200, 230), sp, c.grand('Skriv et postkort til noen du er glad i.', 'tomtkort', [660, 200], () => D.tomtkort(), { min: 190, max: 210, key: 'elevens egen hilsen' })];
    } });

  /* ================= følelser og grenser */
  const FL = [['1:joie', 'glad'], ['1:tristesse', 'lei seg'], ['1:colere', 'sint'], ['1:peur', 'redd']];
  P.push({ id: 'G1-969', per: 3, title: 'Følelsene mine: glad, sint, redd og lei seg', but: 'Sette ord på følelser og fortelle hva som hjelper meg.',
    ins: ['Hvordan har barnet det? Trekk strek. Hvordan har du det i dag? Kryss av.', 'Hva kan barnet føle? Kryss av. Hva hjelper når du er sint? Kryss av.', 'Skriv ordet til ansiktet. Hva hjelper? Kryss av. Skriv om en følelse.'],
    how: 'Se i speilet og lag ansiktene. Snakk om hvor følelsen sitter i kroppen: i magen, i halsen eller i hendene. Lag et følelseshjørne med puter.',
    know: 'Alle følelser er lov. Det er ikke alt vi kan gjøre med dem: Vi kan være sinte, men vi slår ikke. To barn kan føle ulikt om det samme.',
    safe: 'Ser et barn ofte redd eller trist ut, snakker du med barnet på tomannshånd og med hjemmet eller helsesykepleier.',
    lv: (lv, c) => {
      const R = [['1:joie', '', '!gladkake', 'glad'], ['1:tristesse', '', '!isgrat', 'lei seg'], ['1:colere', '', '!taarnsint', 'sint'], ['1:peur', '', '!tordenredd', 'redd']].map(([a, , d, e]) => [a, e, d, { glad: 'Det er bursdag.', 'lei seg': 'Isen falt.', sint: 'Tårnet ble revet.', redd: 'Det tordner.' }[e], e, 'ansiktet: ' + e]);
      const q = [['Emil får være med på leken. Hva tror du han føler?', 'Han er glad.', ['Han er redd.', 'Han er sint.']], ['Nora mister bamsen sin. Hva tror du hun føler?', 'Hun er lei seg.', ['Hun er stolt.', 'Hun er glad.']], ['Noen ødela tårnet til Ali. Hva tror du han føler?', 'Han er sint.', ['Han er glad.', 'Han er stolt.']], ['Ida hører et høyt smell i mørket. Hva tror du hun føler?', 'Hun er redd.', ['Hun er stolt.', 'Hun er mett.']]];
      const ja = [['k:andas', 'puste rolig'], ['k:kram', 'få en klem'], ['k:berattar', 'snakke med en voksen'], ['c:springa', 'løpe en runde'], ['3:lugntrum', 'være litt i fred']];
      const nei = [['k:slar', 'slå noen'], ['k:kastar', 'kaste ting på noen'], ['k:knuffar', 'dytte noen']];
      const meg = c.choix('Hvordan har du det i dag? Kryss av.', c.melange(FL), { cols: 4, max: 150 });
      if (lv === 1) { const p = c.relie('Hvordan har barnet det på bildet? Trekk strek.', R, 4, { min: 82, max: 104, lw: 220, rw: 340 }); p.key += '. Barna kan også velge annerledes. Spør: Hvorfor tror du det?'; return [p, meg]; }
      if (lv === 2) return [c.q('Hva føler barnet? Kryss av.', q, 3), c.vf('Hva er greit å gjøre når du er sint? Kryss av.', ja, nei, 4, { labels: JN, min: 58, max: 68 })];
      return [c.mots('Hvordan har barnet det? Skriv.', FL.map(([f, t]) => [f, '', t]), 4, { cols: 2, min: 60, max: 72 }), c.vf('Hva er greit å gjøre når du er sint? Kryss av.', ja, nei, 3, { labels: JN, min: 58, max: 64 }), c.ecris('Når var du glad sist? Hva skjedde?', 2, 'Jeg var glad da')];
    } });

  P.push({ id: 'G1-835', per: 3, title: 'Når jeg gruer meg: hva kan hjelpe?', but: 'Snakke om å grue seg og finne ting som kan hjelpe.',
    ins: ['Kan det hjelpe når du gruer deg? Kryss av. Pust med hånda.', 'Kan det hjelpe? Kryss av. Pust med hånda. Tegn det som hjelper deg.', 'Hva kan du gjøre? Kryss av. Pust med hånda. Skriv hva som hjelper deg.'],
    how: 'Pust sammen: Følg fingrene med pekefingeren. Pust inn når du går opp, og ut når du går ned. Gjør det rolig, fem fingrer.',
    know: 'Å grue seg er vanlig, og det går ofte over når vi har begynt. Vi kan grue oss og glede oss på samme tid. Mange får vondt i magen.',
    safe: 'Gruer et barn seg ofte, sover dårlig eller ikke vil gå på skolen, snakker dere med hjemmet og helsesykepleier.',
    lv: (lv, c) => {
      const ja = [['k:andas', 'puste rolig'], ['k:berattar', 'si det til en voksen'], ['k:kram', 'få en klem'], ['k:b5', 'gjøre det sammen med noen'], ['P:vilar', 'hvile litt']], nei = [['k:slar', 'slå noen'], ['6:sol-cache', 'gjemme tingene til andre'], ['k:skrattar', 'le av andre som gruer seg']];
      const q = [['Lea gruer seg til å svømme. Hva kan hun gjøre?', 'si det til læreren', ['bade alene', 'aldri si det til noen']], ['Per gruer seg til å snakke høyt. Hva kan hjelpe?', 'å øve for en venn først', ['å bli ledd av', 'å snakke så fort du kan']], ['Du ser at noen gruer seg. Hva kan du si?', 'Vi kan gå sammen.', ['Ikke vær så barnslig.', 'Skynd deg!']], ['Er det lov å grue seg?', 'Ja, alle gjør det av og til.', ['Nei, bare babyer gjør det.', 'Nei, da må du gå hjem.']]];
      const hand = (a, b) => ({ ...c.grand('Følg hånda med fingeren. Pust inn når du går opp, og ut når du går ned.', 'pustehand', [660, 220], () => D.pustehand(), { min: a, max: b }), kind: 'art' });
      const tf = (n, a, b) => c.vf('Kan det hjelpe når du gruer deg? Kryss av.', ja, nei, n, { labels: JN, min: a, max: b });
      if (lv === 1) return [tf(4, 62, 78), hand(200, 236)];
      if (lv === 2) return [tf(4, 63, 70), hand(155, 200), c.dessine('Hva hjelper deg? Tegn.', '', { min: 88, max: 190 })];
      return [c.q('Hva kan hjelpe? Kryss av.', q, 2, { stack: true }), hand(170, 226), c.ecris('Hva hjelper deg når du gruer deg?', 1, 'Det hjelper å')];
    } });

  P.push({ id: 'G1-953', per: 3, title: 'Kroppen min: jeg bestemmer', but: 'Bruke riktige ord om kroppen og vite at jeg bestemmer over min egen kropp.',
    ins: ['Er det under badetøyet? Kryss av. Er det greit? Kryss av.', 'Er det under badetøyet? Kryss av. Hva kan du si? Kryss av.', 'Er det greit? Kryss av. Hva kan du si? Kryss av. Skriv navnet på en voksen.'],
    how: 'Bruk ordene rolig og tydelig: tiss, tissefant eller penis, tissekone eller vulva, og rumpe. Det som er under badetøyet, er privat. Øv på å si stopp med tydelig stemme.',
    know: 'Barn som har ord for kroppen, kan lettere fortelle når noe er galt. En lege kan undersøke tissen når det trengs, sammen med en voksen barnet er trygg på. En god hemmelighet blir snart fortalt. En vond klump i magen skal vi fortelle om.',
    safe: 'Si klart: Det er aldri barnets feil. Forteller et barn om overgrep, lytter du, spør lite og lover ikke å tie. Ikke kontakt den det gjelder. Du skal selv melde til barnevernet med en gang. Alarmtelefonen for barn og unge er 116 111.',
    lv: (lv, c) => {
      const pr = [['', 'tissefant (penis)'], ['', 'tissekone (vulva)'], ['', 'rumpa']], sy = [['', 'kneet'], ['', 'hånden'], ['', 'albuen'], ['', 'nesa']];
      const kropp = { ...c.grand('Det som er under badetøyet, er privat. Barna på bildet har badetøy.', 'badetoy', [660, 210], () => D.badetoy(c.no), { min: 166, max: 220, words: [c.no] }), plain: true };
      const ja = [['k:kram', 'Du vil gi en klem.'], ['k:high', 'Vi gir high five.'], ['k:vinkja', 'Du vil vinke i stedet for å gi en klem.'], ['!doalene', 'Du vil være alene på do.']], nei = [['k:kittlanej', 'Noen kiler deg når du sier stopp.'], ['su/situation-geheimnis', 'Noen ber deg holde noe vondt hemmelig.'], ['su/situation-oma-umarmung', 'En voksen klemmer deg når du ikke vil.']];
      const q = [['Noen vil ta på deg under badetøyet. Hva sier du?', 'Stopp! Og så går jeg til en voksen.', ['Jeg sier det ikke til noen.', 'Det er min feil, så jeg er helt stille.']], ['Tante vil ha en klem, men du vil ikke. Hva kan du gjøre?', 'Jeg kan vinke i stedet.', ['Jeg må gi en klem.', 'Jeg kan dytte henne.']], ['Du har en vond hemmelighet. Hva gjør du?', 'Jeg forteller det til en voksen.', ['Jeg gjemmer den for alltid.', 'Jeg skriver den på tavla i klassen.']], ['Vennen din sier stopp i leken. Hva gjør du?', 'Jeg stopper med en gang.', ['Jeg fortsetter litt til.', 'Jeg ler og kiler mer.']]];
      const tf = (n, a, b) => c.vf('Er det greit? Kryss av.', ja, nei, n, { labels: JN, min: a, max: b });
      // every sheet has both words, for a girl and for a boy: two or three of the four rows are under the swimwear, two rows always tissefant and tissekone
      const begge = { rows: [[[0, 0, 1, 1], [1, 1, 0, 0], [0, 0, 1, 0], [1, 0, 0, 0], [0, 1, 0, 1]], [[0, 1, 1, 0], [1, 0, 0, 1], [0, 0, 0, 1], [0, 1, 0, 0], [1, 0, 1, 0]]][lv - 1], first: 2 };
      if (lv === 1) return [kropp, c.tri('Er det under badetøyet? Kryss av.', ['ja', 'nei'], [pr.map((x) => x[1]), sy.map((x) => x[1])], 4, { min: 40, max: 50, seat: begge }), tf(2, 63, 74)];
      if (lv === 2) return [kropp, c.tri('Er det under badetøyet? Kryss av.', ['ja', 'nei'], [pr.map((x) => x[1]), sy.map((x) => x[1])], 4, { min: 42, max: 48, seat: begge }), c.q('Hva kan du si eller gjøre? Kryss av.', q, 1, { stack: true })];
      return [tf(4, 60, 74), c.q('Hva kan du si eller gjøre? Kryss av.', q, 1, { stack: true }), c.ecris('Hvem kan du snakke med? Skriv navnet på to voksne.', 2, '')];
    } });

  P.push({ id: 'G1-651', replaces: true, per: 3, title: 'Hvem kan jeg snakke med?', but: 'Finne trygge voksne jeg kan gå til når noe er vanskelig.',
    ins: ['Hvem hjelper her? Trekk strek. Tegn to voksne du kan snakke med.', 'Hva gjør du? Kryss av. Tegn og skriv på hånda di.', 'Hva gjør du? Kryss av. Skriv hvem du kan snakke med på hver finger.'],
    how: 'Tegn rundt hånda og skriv eller tegn en trygg voksen på hver finger. Noen har mange, noen har få. Hjelp barn som ikke finner noen, og tilby deg selv. Snakk også om at flere voksne kan hjelpe med det samme.',
    know: 'En trygg voksen lytter og hjelper, og blir ikke sint fordi barnet forteller. Alarmtelefonen for barn og unge er 116 111. Den er gratis og åpen hele døgnet.',
    safe: 'Har du grunn til å tro at et barn blir mishandlet eller utsatt for alvorlig omsorgssvikt, skal du selv melde til barnevernet med en gang.',
    lv: (lv, c) => {
      const R = [['!vondtmage', 'Jeg har ofte vondt i magen.', 'su/skolskoterska', 'helsesykepleier'], ['k:ensam', 'Jeg er alene i friminuttet.', '!inspeksjon', 'den som har vakt'], ['!mareritt', 'Jeg hadde en vond drøm.', 'f:mamma', 'de hjemme'], ['!smaabok', 'Jeg får ikke til å lese.', '1:prof', 'læreren']];
      const q = [['Du er lei deg på skolen. Hva gjør du?', 'Jeg går til læreren.', ['Jeg gjemmer meg i skogen.', 'Jeg later som jeg er syk.']], ['Den voksne har ikke tid. Hva gjør du?', 'Jeg spør igjen, eller jeg går til en annen.', ['Jeg gir opp.', 'Jeg skriker og går hjem fra skolen.']], ['Noe hjemme gjør deg redd. Hva er lurt?', 'å fortelle det til en voksen på skolen', ['å tro at det er min feil', 'å holde det hemmelig for alle på skolen']], ['En venn forteller at han er redd. Hva gjør du?', 'Vi går til en voksen sammen.', ['Jeg ler av ham.', 'Jeg sier det til alle i gata.']], ['Noen ber deg holde en vond hemmelighet. Hva gjør du?', 'Jeg forteller det til en trygg voksen.', ['Jeg er stille.', 'Jeg skriver den på veggen i gangen.']], ['Du er redd for å si det høyt. Hva kan du gjøre?', 'Jeg kan tegne eller skrive det.', ['Jeg kan vente til jeg glemmer det.', 'Jeg må være modig alene.']]];
      const hand = (h, a, b) => c.grand(h, 'hjelpehand', [660, 260], () => D.hjelpehand(), { min: a, max: b, key: 'elevens egne trygge voksne' });
      const nr = K.rule('Alarmtelefonen for barn og unge: 116 111. Det er gratis, og de svarer hele døgnet.');
      if (lv === 1) { const p = c.relie('Hvem kan hjelpe her? Trekk strek.', R, 3, { min: 78, max: 104 }); p.key += '. Andre voksne kan også være riktige svar.'; return [p, c.dessine('Tegn to voksne du kan snakke med.', ['på skolen', 'hjemme eller andre steder'], { min: 180, max: 290 }), nr]; }
      if (lv === 2) return [c.q('Hva gjør du? Kryss av.', q, 2, { stack: true }), hand('Tegn eller skriv en trygg voksen på fingrene.', 240, 300), nr];
      return [c.q('Hva gjør du? Kryss av.', q, 1, { stack: true }), hand('Skriv en trygg voksen på hver finger.', 236, 286), c.ecris('Hva kan du si til den voksne?', 1, 'Kan jeg'), nr];
    } });

  P.push({ id: 'G1-896', per: 3, title: 'Trygg på nett: si fra til en voksen', but: 'Vite hva vi gjør når noe på skjermen er ekkelt eller rart.',
    ins: ['Hva gjør du først? Skriv 1, 2 og 3. Er det lurt? Kryss av.', 'Skriv 1 til 4. Er det lurt? Kryss av. Hva gjør du? Kryss av.', 'Er det lurt? Kryss av. Hva gjør du? Kryss av. Skriv en regel.'],
    how: 'Øv på det med et ekte nettbrett: Legg skjermen ned, gå til en voksen, fortell. Si at ingen blir sinte fordi noen forteller.',
    know: 'Alt på nett er ikke sant, og ikke alle er den de sier de er. Et passord er hemmelig, men de hjemme kan få vite det. Vi spør før vi tar og deler bilder av andre.',
    safe: 'Får et barn se noe skremmende, trøster du først og snakker etterpå. Tips politiet hvis en ukjent voksen kontakter barnet på nett.',
    lv: (lv, c) => {
      const S = [['k:sk1', 'Det dukker opp noe ekkelt.'], ['k:sk2', 'Jeg legger ned skjermen.'], ['k:sk3', 'Jeg går til en voksen.'], ['k:sk4', 'Vi snakker om det.']];
      const ja = ['Jeg spør før jeg laster ned et spill.', 'Jeg forteller når noe er ekkelt.', 'Jeg spør før jeg tar bilde av noen.', 'Jeg holder passordet hemmelig for venner.'], nei = ['Jeg sier adressen min til noen jeg ikke kjenner.', 'Jeg deler et bilde av en venn uten å spørre.', 'Jeg trykker på alt som blinker.', 'Jeg skriver stygge ting til andre.'];
      const q = [['En du ikke kjenner, vil ha et bilde av deg. Hva gjør du?', 'Jeg svarer ikke og sier fra til en voksen.', ['Jeg sender et fint bilde.', 'Jeg spør hvor han bor.']], ['Noen skriver noe stygt til deg i et spill. Hva gjør du?', 'Jeg viser det til en voksen.', ['Jeg skriver noe verre.', 'Jeg holder det for meg selv.']], ['Et spill vil ha penger. Hva gjør du?', 'Jeg spør en voksen.', ['Jeg trykker ja.', 'Jeg henter bankkortet.']], ['En film er skummel. Hva gjør du?', 'Jeg slår den av.', ['Jeg ser den alene i mørket.', 'Jeg viser den til lillesøster.']]];
      if (lv === 1) return [c.ordre('Hva gjør du først? Skriv 1, 2 og 3.', S.slice(1), { max: 230 }), c.vf('Er det lurt? Kryss av.', ja, nei, 4, { labels: JN, min: 46, max: 80 })];
      if (lv === 2) return [c.ordre('Hva skjer først? Skriv 1 til 4.', S, { cols: 2, min: 104, max: 124 }), c.vf('Er det lurt? Kryss av.', ja, nei, 3, { labels: JN, min: 46, max: 54 }), c.q('Hva gjør du? Kryss av.', q, 1, { stack: true })];
      return [c.vf('Er det lurt? Kryss av.', ja, nei, 3, { labels: JN, min: 46, max: 56 }), c.q('Hva gjør du? Kryss av.', q, 2, { stack: true }), c.ecris('Skriv en regel for skjermen.', 2, 'Når jeg er på nett,')];
    } });

  P.push({ id: 'G1-958', per: 3, title: 'Vi og skjermen: når passer det?', but: 'Snakke om når skjermen er til hjelp, og når vi gjør noe annet.',
    ins: ['Passer det med skjerm nå? Kryss av. Hva kan du gjøre i stedet? Tegn.', 'Passer det med skjerm? Kryss av. Hva passer best? Kryss av. Tegn.', 'Passer det med skjerm? Kryss av. Lag en avtale om skjerm hjemme.'],
    how: 'Snakk om hva barna bruker skjerm til uten å dømme. Lag en liste over ting som er morsomme uten skjerm, og prøv en av dem i neste friminutt.',
    know: 'Helsedirektoratet råder barn fra 6 til 12 år til høyst 1 til 1,5 timer skjermtid om dagen i fritida, gjerne mindre. Skjerm om kvelden kan gjøre det vanskeligere å sovne. Søvn, lek og bevegelse skal ha plass.',
    safe: 'Familier har ulike regler. Ingen skal føle seg dum fordi de har mye eller lite skjerm.',
    lv: (lv, c) => {
      const ja = ['Vi har videosamtale med bestemor.', 'Vi regner på nettbrett på skolen.', 'Vi finner navnet på en fugl.', 'Vi lager en film sammen.'], nei = ['Vi går over veien.', 'Det er leggetid.', 'Vi spiser middag sammen.', 'En venn forteller noe viktig.'];
      const pj = [['!filmlag', 'lage en film sammen'], ['!bestemorskjerm', 'ringe bestemor'], ['!fuglskjerm', 'finne ut noe om en fugl'], ['su/tablet-klick', 'regne på skolen']], pn = [['6:tv-telephone', 'gå over veien'], ['k:sover', 'når vi skal sove'], ['P:lunch', 'når vi spiser sammen'], ['k:fotboll', 'når vi leker ute']];
      const q = [['Du skal sove om litt. Hva passer best?', 'å høre en bok', ['å spille et spill til', 'å se en skummel film']], ['Du har spilt lenge, og øynene er slitne. Hva passer?', 'å gå ut og leke', ['å bytte til en annen skjerm', 'å slå på mer lys i skjermen']], ['Vennen din er på besøk. Hva passer best?', 'å finne på noe sammen', ['å spille alene', 'å se bort hele tida']]];
      const pic = (n, a, b) => c.vf('Passer det med skjerm? Kryss av.', pj, pn, n, { labels: JN, min: a, max: b });
      if (lv === 1) return [pic(4, 66, 88), c.dessine('Hva liker du å gjøre uten skjerm? Tegn.', '', { min: 190, max: 300 })];
      if (lv === 2) return [pic(3, 62, 72), c.q('Hva passer best? Kryss av.', q, 2, { stack: true }), c.dessine('Hva liker du å gjøre uten skjerm? Tegn.', '', { min: 76, max: 150 })];
      return [c.vf('Passer det med skjerm? Kryss av.', ja, nei, 4, { labels: JN, min: 42, max: 50 }), c.q('Hva passer best? Kryss av.', q, 1, { stack: true }), c.ecris('Lag en avtale. Når bruker du skjerm, og når legger du den bort?', 3, 'Jeg legger bort skjermen når')];
    } });

  return P;
};
