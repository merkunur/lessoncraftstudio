/**
 * _no-world-1-nat-b.js: 1. trinn, naturfag, January to June: vær, vinter og himmel, lys og lyd, ting, stoffer og oppfinnelser,
 * vår, blomster og dyr. What a child finds out in a test is never keyed: the result can differ from room to room.
 */
'use strict';
const D = require('./_no-world-1-art.js');
module.exports = (K) => {
  const P = [];

  /* ================= vær, vinter og himmel */
  P.push({ id: 'G1-162', per: 3, title: 'Været gjennom året: snø, vind og sol', but: 'Fortelle om været i de fire årstidene og lese av temperaturen.',
    ins: ['Hvilket vær passer til årstida? Trekk strek. Tegn været i dag.', 'Hvilket vær passer? Trekk strek. Les av gradene og kryss av.', 'Les av gradene og kryss av. Skriv om været der du bor.'],
    how: 'Heng et termometer utenfor vinduet. Les av gradene samme tid hver dag og skriv dem på en plakat. Snakk om klær som passer.',
    know: 'Været er ulikt på kysten og i innlandet. Ved kysten regner det ofte om vinteren, i innlandet er det kaldere og mer snø. Kuldegrader skrives med minus foran. Vann fryser ved 0 grader.',
    lv: (lv, c) => {
      const R = [['6:hiver', 'vinter', '!snovaer', 'snø og kulde'], ['6:printemps', 'vår', '6:toitsoleil', 'istappene smelter'], ['6:ete', 'sommer', 'o:termvarm', 'varmest i året'], ['6:automne', 'høst', '!lovvind', 'vinden tar løvet']];
      const G = [[['januar', -8], ['april', 4], ['juli', 17], ['oktober', 6]], [['desember', -6], ['mars', -1], ['juni', 15], ['september', 10]], [['februar', -7], ['mai', 11], ['august', 16], ['november', 1]], [['november', -2], ['januar', -9], ['april', 5], ['juni', 14]], [['oktober', 5], ['desember', -5], ['mai', 10], ['juli', 18]]][(c.no - 1) % 5];
      const minst = G.reduce((a, b) => (b[1] < a[1] ? b : a))[0], mest = G.reduce((a, b) => (b[1] > a[1] ? b : a))[0], N = G.map((g) => g[0]), kulde = G.filter((g) => g[1] < 0).map((g) => g[0]), minus = kulde[(c.no) % kulde.length], pluss = N.filter((n) => !kulde.includes(n));
      const rad = { ...c.grand('Slik var det ett år ved en skole i innlandet.', 'grader', [660, 170], () => D.grader(G), { min: 160, max: 200, words: [G.join()] }), plain: true };
      const spm = (n) => K.ask('Se på gradene. Kryss av.', [['Hvilken måned var kaldest?', minst, N.filter((x) => x !== minst).slice(0, 2)], ['Hvilken måned var varmest?', mest, N.filter((x) => x !== mest).slice(1, 3)], ['I hvilken måned var det kuldegrader?', minus, pluss.slice(0, 2)]].slice(0, n).map(([q, a, w], i) => { const o = w.slice(), r = (c.no + i) % 3; o.splice(r, 0, a); return { q, o, r }; }));
      if (lv === 1) return [c.relie('Hvilket vær passer til årstida? Trekk strek.', R, 4, { min: 72, max: 96 }), c.dessine('Tegn været i dag. Tegn klærne dine også.', '', { min: 180, max: 300 })];
      if (lv === 2) return [c.relie('Hvilket vær passer til årstida? Trekk strek.', R, 4, { min: 60, max: 74 }), rad, spm(1)];
      return [rad, spm(2), c.ecris('Hvilken årstid liker du best? Hvordan er været da?', 2, 'Jeg liker'), c.ecris('Hvor mange grader er det ute i dag?', 1, 'I dag er det')];
    } });

  P.push({ id: 'G2-595', per: 3, title: 'Hvor smelter isbiten raskest?', but: 'Gjette, prøve og fortelle hvor en isbit smelter raskest.',
    ins: ['Smelter isen her? Kryss av. Gjett, prøv og tegn det som hendte.', 'Smelter isen her? Kryss av. Mål tida og skriv. Hvordan ser isen ut? Kryss av.', 'Mål tida og skriv. Hvordan ser isen ut? Kryss av. Fortell det dere fant ut.'],
    how: 'Bruk små, like store isbiter på små tallerkener. Sett dem på ulike steder samtidig, og ta tida. Fire grupper kan passe på hvert sitt sted. På bordet, i kjøleskapet og i votten tar det lang tid, opptil flere timer: Se etter 20 minutter, og se på dem igjen før dere går hjem.',
    know: 'Is smelter når det er varmere enn 0 grader. Jo varmere det er rundt isen, jo raskere går det. I fryseren er det rundt 18 kuldegrader, så der smelter den ikke.',
    lv: (lv, c) => {
      const FORT = [['6:g-radiateur', 'ved ovnen'], ['6:g-main', 'i hånda'], ['!isvindu', 'i vinduet']], SENT = [['6:g-table', 'på bordet'], ['6:g-frigo', 'i kjøleskapet'], ['!isvott', 'i en vott']], S = [SENT[0], FORT[0], FORT[1], SENT[1]], nei = [['6:g-congel', 'i fryseren'], ['!isfrost', 'ute i ti kuldegrader']];
      const q = [['Hvorfor bruker vi like store isbiter?', 'så vi prøver likt overalt', ['så isen får en finere farge', 'så det ser pent ut']], ['Hva blir isen til når den smelter?', 'vann', ['snø', 'damp']], ['Hva er isen laget av?', 'vann som har frosset', ['glass', 'hvit sand']], ['Hva må vi huske når vi tar tida?', 'å starte alle samtidig', ['å synge høyt', 'å flytte på isen hele tida']]];
      const tid = c.mots('Mål tida. Hvor mange minutter tok det?', FORT, 2, { nobank: true, min: 62, max: 76 }); tid.key = 'gruppas egne målinger; tida kan bli ulik';
      const etter = (n) => c.ark('Hvordan ser isen ut etter 20 minutter? Kryss av.', c.prends(SENT, n), ['helt borte', 'litt mindre', 'nesten lik'], { min: 62, max: 80, key: 'gruppas egne kryss; det kan bli ulikt' });
      const smelt = (n, a, b) => c.vf('Smelter isen her? Kryss av.', S, nei, n, { labels: ['ja', 'nei'], min: a, max: b });
      if (lv === 1) return [smelt(3, 64, 84), c.choix('Hvor tror du isen smelter først? Kryss av ett sted. Prøv etterpå.', c.melange(c.prends(FORT, 2).concat(c.prends(SENT, 1))), { cols: 3, max: 170 }), c.dessine('Tegn hva som hendte med isen.', '', { min: 150, max: 280 })];
      if (lv === 2) return [smelt(3, 62, 72), tid, etter(2)];
      return [tid, etter(2), c.q('Tenk etter og kryss av.', q, 1, { stack: true }), c.ecris('Fortell hvor isen smeltet først.', 1, 'Isen smeltet først')];
    } });

  P.push({ id: 'G1-772', per: 3, title: 'Spor i snøen: hvem har gått her?', but: 'Kjenne igjen sporene til dyr som går i snøen om vinteren.',
    ins: ['Hvem har laget sporet? Trekk strek. Tegn et spor.', 'Hvem har laget sporet? Trekk strek. Les om sporet og kryss av.', 'Hvem har laget sporet? Skriv. Les og kryss av. Tegn og skriv.'],
    how: 'Gå ut etter nysnø og let etter spor. Lag egne spor først: Gå, hopp og løp. Se hvordan sporene endrer seg.',
    know: 'Haren setter de lange bakføttene foran forføttene når den hopper. Reven går i en rett linje. Elgen har klauver og lager store spor. Ekornet har små hopp, ofte fra tre til tre.',
    safe: 'Vi følger sporet litt og snur. Dyrene trenger ro om vinteren.',
    lv: (lv, c) => {
      const R = [['!sprev', 'spor 1', 'animals/fox', 'reven'], ['!sphare', 'spor 2', '3:vithare', 'haren'], ['!spelg', 'spor 3', 'animals/moose', 'elgen'], ['!spskjaere', 'spor 4', '!skjaere', 'skjæra'], ['!spekorn', 'spor 5', 'su/ekorre', 'ekornet']].map(([a, , d, e]) => [a, '', d, e, 'sporet etter ' + e, e]);
      const q = [['To lange føtter foran, to små bak.', 'haren', ['elgen', 'skjæra']], ['Store spor med to klauver.', 'elgen', ['reven', 'ekornet']], ['Tre tær fram og én bak.', 'skjæra', ['haren', 'reven']], ['En rett rekke med små poter.', 'reven', ['elgen', 'skjæra']], ['Små hopp fra tre til tre.', 'ekornet', ['elgen', 'skjæra']]];
      const nv = [['!sprev', '', 'rev'], ['!sphare', '', 'hare'], ['!spelg', '', 'elg'], ['!spskjaere', '', 'skjære'], ['!spekorn', '', 'ekorn']];
      if (lv === 1) return [c.relie('Hvem har laget sporet? Trekk strek.', R.slice(0, 4), 4, { min: 76, max: 100, lw: 200, rw: 300 }), c.dessine('Tegn sporet etter støvelen din.', '', { min: 170, max: 260 })];
      if (lv === 2) return [c.relie('Hvem har laget sporet? Trekk strek.', R, 5, { min: 62, max: 78, lw: 200, rw: 300 }), c.q('Les om sporet. Hvem er det? Kryss av.', q, 2)];
      return [c.mots('Hvem har laget sporet? Skriv.', nv, 4, { cols: 2, min: 66, max: 80 }), c.q('Les om sporet. Hvem er det? Kryss av.', q, 1), c.dessine('Tegn et spor i snøen.', '', { min: 110, max: 200 }), c.ecris('Hvem har gått der, og hvor skal den?', 2, '')];
    } });

  P.push({ id: 'G1-957', per: 3, title: 'Fuglene på fuglebrettet', but: 'Kjenne igjen vinterfugler på fuglebrettet og telle dem.',
    ins: ['Tell fuglene på bildet. Skriv tallet. Er det mat for fugler? Kryss av.', 'Tell fuglene. Skriv tallet. Hvem er det? Les og kryss av.', 'Skriv navnet på fuglen. Er det sant? Kryss av. Skriv det du ser.'],
    how: 'Heng opp et fuglebrett ved vinduet. Tell i ti minutter hver dag, og skriv det største antallet dere ser samtidig av hver fugl.',
    know: 'Hannen hos dompapen er rød på brystet, hunnen er gråbrun. Kjøttmeisen har svart hode og en svart stripe på magen. BirdLife Norge har fugletelling i hagen siste helg i januar.',
    safe: 'Hold brettet rent, så fuglene ikke blir syke. Vi gir ikke salt mat eller mugnet brød.',
    lv: (lv, c) => {
      const B = { talgoxe: 'kjøttmeis', blames: 'blåmeis', domherre: 'dompap', graspurv: 'gråspurv', skata: 'skjære' }, F = { talgoxe: 'w:talgoxe', blames: 'P:blames', domherre: 'w:domherre', graspurv: '!graspurv', skata: '!skjaere' };
      const valg = c.prends(Object.keys(B), 3), tal = [[3, 1, 2], [1, 4, 2], [2, 3, 1], [4, 2, 1], [2, 1, 4]][(c.no - 1) % 5], bilde = { ...c.grand('Se på fuglene ved fuglebrettet.', 'fuglebrett', [600, 260], () => D.fuglebrett(K, valg.map((v, i) => [F[v], tal[i]]), c.no), { min: lv === 1 ? 250 : 220, max: 275, words: [valg.join(), tal.join()] }), plain: true };
      const tell = c.lettres('Hvor mange ser du på hele bildet? Skriv tallet.', valg.map((v, i) => [B[v], String(tal[i]), B[v], F[v]]), { cols: 3, min: 62, max: 80 });
      const mat = [['w:talgboll', 'meisebolle'], ['su/sonnenblumenkerne', 'solsikkefrø'], ['!havre', 'havre'], ['fruits/apple', 'eple']], ikke = [['w:mogligt', 'mugnet brød'], ['w:chips', 'potetchips'], ['At the Supermarket/candy', 'godteri'], ['!saltnotter', 'salte nøtter']];
      const q = [['Jeg er gul på magen og har en svart stripe.', 'kjøttmeis', ['dompap', 'skjære']], ['Jeg har rødt bryst og svart hette.', 'dompap', ['blåmeis', 'gråspurv']], ['Jeg er svart og hvit og har lang hale.', 'skjære', ['blåmeis', 'gråspurv']], ['Jeg er liten og har blå hette.', 'blåmeis', ['skjære', 'dompap']]];
      if (lv === 1) return [bilde, tell, c.coche('Hva kan fuglene spise? Kryss av.', mat, ikke, 2, 2, { cols: 4, min: 120, max: 160 })];
      if (lv === 2) return [bilde, tell, c.q('Hvem er jeg? Les og kryss av.', q, 2)];
      return [c.mots('Hvem er det? Skriv navnet.', Object.keys(B).map((k) => [F[k], '', B[k]]), 4, { cols: 2, min: 62, max: 76 }), c.vf('Er det sant? Kryss av.', ['Fuglebrettet må være rent.', 'Fuglene trenger mat når det er kaldt.', 'Kjøttmeisen er her hele vinteren.', 'Solsikkefrø er god fuglemat.'], ['Fuglene liker salte potetchips best.', 'Dompapen reiser sørover til jul.', 'Mugnet brød er bra for fuglene.', 'Fuglene spiser bare om sommeren.'], 4, { labels: ['ja', 'nei'], min: 42, max: 52 }), c.ecris('Hvilke fugler har dere sett ved skolen? Skriv.', 2, 'Vi har sett')];
    } });

  P.push({ id: 'G1-636', replaces: true, per: 3, title: 'Himmelen om dagen og om natta', but: 'Fortelle hva vi ser på himmelen om dagen, og hva vi ser om natta.',
    ins: ['Når ser vi det? Kryss av. Tegn himmelen om dagen og om natta.', 'Tegn himmelen om dagen og om natta. Sant eller usant? Kryss av.', 'Sant eller usant? Kryss av. Tegn og skriv om himmelen om natta.'],
    how: 'Gå ut og se på himmelen når dere kommer til skolen om morgenen. I desember er den fortsatt mørk mange steder. Se etter månen om dagen også.',
    know: 'Sola er en stjerne. De andre stjernene er der om dagen også, men sola lyser så sterkt at vi ikke ser dem. Månen kan vi se både om dagen og om natta. Nordlys ser vi når det er mørkt.',
    safe: 'Se aldri rett på sola, heller ikke med solbriller.',
    lv: (lv, c) => {
      const natt = [['w:stjarnorna', 'stjerner'], ['w:norrsken', 'nordlys'], ['w:stjarnfall', 'stjerneskudd'], ['w:karlavagnen', 'Karlsvogna']], dag = [['w:dagsol', 'sola'], ['w:regnbage', 'regnbue'], ['w:blahimmel', 'blå himmel']];
      const s = ['Sola er en stjerne.', 'Månen kan synes om dagen også.', 'Sola er mye større enn jorda.', 'Vi kan bare se nordlys når det er mørkt.', 'Stjernene er der om dagen også.'], u = ['Månen er større enn sola.', 'Månen er en stjerne.', 'Stjernene faller ned om dagen.', 'Nordlys er skyer som lyser.', 'Sola er et stort dyr.'];
      const to = (h, a, b) => c.dessine(h, ['om dagen', 'om natta'], { min: a, max: b });
      if (lv === 1) return [c.tri('Når ser vi det best? Kryss av.', [['o:sol', 'om dagen'], ['o:stjarnor', 'om natta']], [dag, natt], 4, { min: 62, max: 82 }), to('Tegn himmelen.', 180, 300)];
      if (lv === 2) return [to('Tegn himmelen.', 170, 280), c.vf('Sant eller usant? Kryss av.', s, u, 5, { min: 44, max: 56 })];
      return [c.vf('Sant eller usant? Kryss av.', s, u, 6, { min: 42, max: 50 }), c.dessine('Tegn himmelen om natta. Tegn gjerne nordlys.', '', { min: 130, max: 230 }), c.ecris('Skriv om himmelen om natta.', 2, 'Om natta ser jeg')];
    } });

  P.push({ id: 'G1-637', replaces: true, per: 3, title: 'Hvor lang er dagen? Oslo og Tromsø', but: 'Sammenligne hvor mange timer sola er oppe til ulike tider av året.',
    ins: ['Gult: Sola er oppe. Blått: Sola er nede. Se på stripene. Kryss av og tegn.', 'Les tallene og fargelegg timene med sol. Kryss av.', 'Fargelegg timene med sol i Oslo og Tromsø. Kryss av og skriv.'],
    how: 'Hver rute er én time. Et døgn har 24 ruter. Barna fargelegger fra venstre, og så sammenligner dere. Finn tallene for stedet der dere bor på yr.no.',
    know: 'Tallene er regnet ut for den 21. i måneden og rundet av til hele timer: tida fra sola står opp, til den går ned. I Tromsø er sola nede hele døgnet i desember. Det kalles mørketid. I juni går den ikke ned: Det er midnattssol. Midt på dagen er det likevel noen timer med blått lys i Tromsø i desember. Det kalles tusmørke eller blåtime.',
    lv: (lv, c) => {
      const O = D.TIMER.Oslo, T = D.TIMER.Tromsø, M = [['september', 'desember', 'mars', 'juni'], ['oktober', 'desember', 'april', 'juni'], ['november', 'desember', 'mars', 'mai'], ['august', 'desember', 'februar', 'juni'], ['oktober', 'desember', 'mars', 'juni']][(c.no - 1) % 5], m = c.melange(lv === 1 ? M.slice(1) : M);
      const kort = m.reduce((a, b) => (O[b] < O[a] ? b : a)), lang = m.reduce((a, b) => (O[b] > O[a] ? b : a)), sp = (L) => K.ask('Se på stripene og kryss av.', L.map(([q, a, w], i) => { const o = w.slice(0, 2), r = (c.no + i) % 3; o.splice(r, 0, a); return { q, o, r }; }), {});
      const Q1 = ['Når er dagen kortest?', kort, m.filter((x) => x !== kort)], Q2 = ['Når er dagen lengst?', lang, m.filter((x) => x !== lang)];
      if (lv === 1) return [{ ...c.art('Så lenge er sola oppe i Oslo. Gult: Sola er oppe. Blått: Sola er nede.', (px) => D.striper(m.map((x) => [x, O[x]]), true, px), { min: 170, max: 200, words: [m.join()] }), plain: true }, sp([Q1, Q2]), c.dessine('Hva gjør du ute når sola er oppe? Tegn.', '', { min: 170, max: 260 })];
      if (lv === 2) return [c.art('Så mange timer er sola oppe i Oslo. Fargelegg timene med sol gule.', (px) => D.striper(m.map((x) => [x, O[x]]), false, px), { min: 220, max: 260, words: [m.join()], key: m.map((x) => `${x} ${O[x]} ruter`).join(' · ') }), sp([Q1, Q2, ['Hvor mange timer har et helt døgn?', '24 timer', ['12 timer', '10 timer']]])];
      const by = [['desember', T], ['desember', O], ['juni', T], ['juni', O]], rd = [0, 1, 2, 3].map((i) => by[(i + c.no) % 4]);
      return [c.art('Så mange timer er sola oppe. Fargelegg timene med sol gule.', (px) => D.striper(rd.map(([x, B]) => [`${x}, ${B === T ? 'Tromsø' : 'Oslo'}`, B[x]]), false, px, 160), { min: 220, max: 250, words: [c.no], key: rd.map(([x, B]) => `${B === T ? 'Tromsø' : 'Oslo'} i ${x}: ${B[x]} ruter`).join(' · ') }), sp([['Hvor er sola nede hele døgnet i desember?', 'i Tromsø', ['i Oslo', 'begge steder']], ['Hvor er sola oppe hele døgnet i juni?', 'i Tromsø', ['ingen av stedene', 'i Oslo']]]), c.ecris('Hva liker du å gjøre når det er mørkt ute?', 2, 'Når det er mørkt,')];
    } });

  /* ================= lys og lyd */
  P.push({ id: 'G1-630', replaces: true, per: 3, title: 'Går lyset gjennom?', but: 'Prøve hva som slipper lys gjennom, og fortelle hva vi fant ut.',
    ins: ['Slipper det lys gjennom? Kryss av. Prøv med lommelykt.', 'Prøv med lommelykt. Kryss av det dere så. Hva er riktig? Kryss av.', 'Prøv med lommelykt. Kryss av. Skriv om det dere fant ut.'],
    how: 'Lys med lommelykta på tingen og hold et hvitt ark bak. Ser dere mye lys på arket, litt lys eller ikke noe lys?',
    know: 'Klart glass slipper gjennom nesten alt lyset. Matpapir slipper gjennom litt, og papp stopper det. Når lyset blir stoppet, blir det skygge bak tingen.',
    safe: 'Lys aldri i øynene til noen.',
    lv: (lv, c) => {
      const T = [['su/glas', 'glass'], ['!matpapir', 'matpapir'], ['P:lada', 'papp'], ['su/aluminiumrulle', 'aluminiumsfolie'], ['P:tygbit', 'tynt stoff'], ['w:kasse', 'plastpose']];
      const ja = [['around the house/window', 'et rent vindu'], ['su/glas', 'et tomt glass'], ['accessories/goggles', 'svømmebriller'], ['2:skyddsglas', 'vernebriller']], nei = [['w:dorr', 'en tredør'], ['classroom/book', 'en tykk bok'], ['w:sten', 'en stein'], ['2:planka', 'en planke']];
      const ark = (k, a, b) => c.ark('Prøv med lommelykt. Hva så dere? Kryss av.', c.prends(T, k), [['!lysalt', 'mye lys'], ['!lyslitt', 'litt lys'], ['!lysikke', 'ikke noe lys']], { min: a, max: b });
      const q = [['Hva er bak tingen når lyset blir stoppet?', 'en skygge', ['en regnbue', 'et ekko']], ['Du vil ha det mørkt om natta. Hva passer i vinduet?', 'en tykk gardin', ['klar plast', 'et glass']], ['Hvorfor er vinduer laget av glass?', 'for å slippe inn lyset', ['for å gjøre rommet mørkt', 'for å lage lyd']]];
      if (lv === 1) return [c.vf('Slipper det lys gjennom? Kryss av.', ja, nei, 4, { labels: ['ja', 'nei'], min: 62, max: 80 }), ark(3, 58, 76)];
      if (lv === 2) return [ark(5, 58, 72), c.q('Hva er riktig? Kryss av.', q, 1)];
      return [ark(4, 56, 70), c.q('Hva er riktig? Kryss av.', q, 1), c.ecris('Hva fant dere ut?', 2, 'Vi fant ut at')];
    } });

  P.push({ id: 'G2-689', per: 3, title: 'Slik blir en skygge til', but: 'Fortelle hvordan en skygge blir til, og hvor den havner.',
    ins: ['Er skyggen på rett sted? Kryss av. Gå ut og tegn skyggen din.', 'Er skyggen på rett sted? Kryss av. Hva skjer med skyggen? Kryss av.', 'Skriv ordene som mangler. Kryss av. Tegn skyggen på veggen.'],
    how: 'Gå ut en solrik dag og finn skyggene. Hvor er sola, og hvor er skyggen? Prøv inne med lommelykt, en kosebamse og en vegg.',
    know: 'En skygge blir til når en ting stopper lyset. Skyggen er alltid på motsatt side av lyset. Flytter vi tingen nærmere lampa, blir skyggen på veggen større. Når sola står lavt, blir skyggene lange.',
    safe: 'Se aldri rett på sola, og lys ikke i øynene til noen.',
    lv: (lv, c) => {
      const ja = ['tre', 'flagg', 'barn', 'stein'].flatMap((x) => [['!sk_' + x + '_v', ''], ['!sk_' + x + '_h', '']]), nei = ['tre', 'flagg', 'barn', 'stein'].flatMap((x) => [['!skf_' + x + '_v', ''], ['!skf_' + x + '_h', '']]);
      const NM = { tre: 'treet', flagg: 'flaggstanga', barn: 'barnet', stein: 'steinen' }, tx = (L) => L.map(([f]) => [f, `Skyggen til ${NM[/_(\w+)_/.exec(f)[1]]}`]);
      const q = [['Bamsen kommer nærmere lampa. Hva skjer med skyggen?', 'Den blir større.', ['Den blir borte.', 'Den blir grønn.']], ['Sola er bak deg. Hvor er skyggen din?', 'foran meg', ['bak meg', 'over meg']], ['Det er helt mørkt. Hvor er skyggen?', 'Det er ingen skygge.', ['på veggen', 'i taket']], ['Når er skyggen din lang?', 'når sola står lavt', ['når sola er borte', 'når det er helt mørkt']]];
      if (lv === 1) return [c.vf('Er skyggen på rett sted? Kryss av.', tx(ja), tx(nei), 4, { labels: ['ja', 'nei'], min: 74, max: 96, figMax: 90 }), c.dessine('Gå ut i sola. Tegn deg selv, sola og skyggen.', '', { min: 180, max: 270 })];
      if (lv === 2) return [c.vf('Er skyggen på rett sted? Kryss av.', tx(ja), tx(nei), 4, { labels: ['ja', 'nei'], min: 70, max: 80 }), c.q('Tenk etter og kryss av.', q, 2, { stack: true })];
      return [c.mots('Skriv ordet som mangler.', [['o:sol', 'Lyset kommer fra', 'sola'], ['w:sten', 'Lyset blir stoppet av', 'steinen'], ['!sk_stein_v', 'Bak steinen blir det', 'skygge']], 3, { min: 62, max: 68 }), c.q('Tenk etter og kryss av.', q, 1, { stack: true }), c.grand('Lampa lyser på ballen. Tegn skyggen på veggen.', 'lampevegg', [660, 190], () => D.lampevegg(c.no), { min: 170, max: 192, key: 'en rund skygge på veggen, rett overfor lampa', words: [c.no] })];
    } });

  P.push({ id: 'G1-626', replaces: true, per: 3, title: 'Lydstasjoner: kjenn at det dirrer', but: 'Oppdage at det dirrer når noe lager lyd.',
    ins: ['Prøv stasjonene. Kryss av det du merket. Tegn stasjonen du likte best.', 'Prøv stasjonene. Kryss av. Hva dirrer? Kryss av.', 'Prøv stasjonene. Kryss av. Hva dirrer? Kryss av. Skriv.'],
    how: 'Lag stasjoner: strikk over en boks, linjal på bordkanten, ris på en tromme og hånda på halsen mens du nynner. Gi hver gruppe to minutter på hver.',
    know: 'Lyd blir til når noe dirrer, altså rister veldig fort fram og tilbake. Det kalles å vibrere. Når vi stopper dirringen med hånda, stopper lyden.',
    safe: 'Vi slår ikke hardt og roper ikke inn i øret til noen. Ørene skal ha det godt.',
    lv: (lv, c) => {
      const S = [['P:gummilada', 'strikk over en boks'], ['!linjalbord', 'linjal på bordkanten'], ['!ristromme', 'ris på en tromme'], ['!nynne', 'nynne med hånda på halsen'], ['!triangel', 'slå på et triangel']];
      const ark = (k, a, b) => c.ark('Hva merket du? Kryss av.', c.prends(S, k), [['body parts/hand', 'kjente det'], ['body parts/eye', 'så det'], ['body parts/ear', 'hørte det']], { min: a, max: b });
      const q = [['Du knipser på strikken. Hva dirrer?', 'strikken', ['bordet', 'lampa']], ['Du slår på tromma. Hva skjer med risen?', 'Den hopper.', ['Den smelter.', 'Den vokser.']], ['Du holder fast triangelet. Hva skjer med lyden?', 'Den stopper.', ['Den blir høyere.', 'Den blir rød.']], ['Du nynner. Hvor kjenner du at det dirrer?', 'på halsen', ['i håret', 'på skoene']]];
      if (lv === 1) return [ark(3, 66, 92), c.dessine('Tegn stasjonen du likte best.', '', { min: 200, max: 330 })];
      if (lv === 2) return [ark(4, 66, 80), c.q('Hva skjer? Kryss av.', q, 2)];
      return [ark(4, 62, 66), c.q('Hva skjer? Kryss av.', q, 1), c.ecris('Hva dirret mest? Fortell.', 2, 'Det dirret mest da')];
    } });

  P.push({ id: 'G1-161', per: 3, title: 'Lyd fra luft: blåse, plystre og pipe', but: 'Lage lyd med luft og høre forskjell på lyse og mørke toner.',
    ins: ['Hvordan lager vi lyden? Trekk strek. Prøv og tegn.', 'Hvordan lager vi lyden? Trekk strek. Lys eller mørk tone? Skriv 1, 2 og 3.', 'Skriv 1, 2 og 3. Sant eller usant? Kryss av. Skriv om en lyd.'],
    how: 'Hell ulik mengde vann i tre like flasker. Blås over tuten, ikke ned i flaska. Barna lytter og stiller dem i rekke fra den mørkeste til den lyseste tonen.',
    know: 'Når vi blåser over flaska, er det lufta inni som dirrer. Mye vann gir lite luft, og da blir tonen lys. Lite vann gir mye luft og en mørk tone. Om våren lager mange seljefløyte når sevja stiger.',
    safe: 'Hvert barn har sin egen flaske og sitt eget sugerør.',
    lv: (lv, c) => {
      const R = [['2:flaska1', 'flaska', '', 'blåse over tuten'], ['!blokkfloyte', 'blokkfløyta', '', 'blåse og flytte fingrene'], ['2:ballong', 'ballongen', '', 'slippe lufta sakte ut'], ['2:grasstra', 'gresstrået', '', 'holde det mellom tomlene og blåse']];
      const fl = [['2:flaska1', 'lite vann'], ['2:flaska2', 'litt mer vann'], ['2:flaska3', 'mest vann']], rekke = c.ordre('Blås over tuten. Skriv 1 ved den mørkeste tonen og 3 ved den lyseste.', fl, { max: 200 });
      const s = ['Når vi blåser i fløyta, dirrer lufta.', 'Mye vann i flaska gir en lys tone.', 'Vi kan plystre med leppene.', 'Lite vann i flaska gir en mørk tone.'], u = ['Fløyta lager lyd uten luft.', 'Vi blåser rett ned i vannet for å få tonen.', 'Alle flasker gir samme tone.', 'En ballong uten luft piper høyest.'];
      if (lv === 1) return [c.relie('Hvordan lager vi lyden? Trekk strek.', R, 3, { min: 76, max: 100, lw: 250, rw: 330 }), c.dessine('Lag en lyd med luft. Tegn hvordan du gjorde.', '', { min: 200, max: 320 })];
      if (lv === 2) return [c.relie('Hvordan lager vi lyden? Trekk strek.', R, 4, { min: 60, max: 74, lw: 250, rw: 330 }), rekke];
      return [rekke, c.vf('Sant eller usant? Kryss av.', s, u, 4, { min: 42, max: 52 }), c.ecris('Hvordan laget du lyd med luft?', 2, 'Jeg blåste')];
    } });

  P.push({ id: 'G1-628', replaces: true, per: 3, title: 'Boksetelefonen: hører du meg?', but: 'Lage en boksetelefon og prøve når vi hører best.',
    ins: ['Hva gjør vi først? Skriv 1, 2 og 3. Når hører vi best? Kryss av. Tegn.', 'Skriv 1, 2 og 3. Sant eller usant? Kryss av. Mål snora.', 'Sant eller usant? Kryss av. Mål og skriv det dere fant ut.'],
    how: 'Dere trenger to pappbegre og fem meter hyssing. Gå så langt fra hverandre at snora blir stram. Én snakker lavt, én lytter. Bytt.',
    know: 'Stemmen får bunnen i begeret til å dirre. Dirringen går gjennom snora til det andre begeret. Snora må være stram og kan ikke røre ved noe.',
    safe: 'En voksen lager hullene. Bruk pappbegre, ikke skarpe blikkbokser. Legg aldri snora rundt halsen, og rop ikke i begeret.',
    lv: (lv, c) => {
      const S = [['!bt1', 'Lag et hull i bunnen.'], ['!bt2', 'Tre snora gjennom og knyt en knute.'], ['2:burkspant', 'Stram snora og snakk.']], st = c.ordre('Hva gjør vi først? Skriv 1, 2 og 3.', S, { max: 210 });
      const best = c.coche('Når hører vi best? Kryss av ett bilde.', [['2:burkspant', 'snora er stram']], [['2:burkslak', 'snora er slakk'], ['2:burkstol', 'snora ligger mot stolen']], 1, 2, { cols: 3, min: 130, max: 180 });
      const s = ['Vi holder begeret mot øret når vi lytter.', 'Én snakker, og én lytter.', 'Bunnen i begeret dirrer.', 'Dirringen går gjennom snora.'], u = ['Boksetelefonen virker best uten snor.', 'Begge snakker samtidig.', 'Boksetelefonen trenger batteri.', 'Snora virker best når den er våt.'];
      const maal = c.mots('Mål snora med målebånd.', [['', 'Snora var så mange meter:', '']], 1, { nobank: true, min: 52, max: 60 }); maal.key = 'gruppas egen måling';
      if (lv === 1) return [st, best, c.dessine('Tegn boksetelefonen din.', '', { min: 110, max: 230 })];
      if (lv === 2) return [st, c.vf('Sant eller usant? Kryss av.', s, u, 4, { min: 44, max: 56 }), maal];
      return [c.vf('Sant eller usant? Kryss av.', s, u, 4, { min: 42, max: 52 }), best, maal, c.ecris('Hva fant dere ut?', 2, 'Vi hørte best da')];
    } });

  /* ================= ting, stoffer og oppfinnelser */
  P.push({ id: 'G1-898', per: 4, title: 'Sorter etter egenskap: myk, hard, glatt og ru', but: 'Kjenne på ting og sortere dem etter hvordan de kjennes ut.',
    ins: ['Er det mykt eller hardt? Kryss av. Finn ting i klasserommet og tegn.', 'Er det mykt eller hardt? Er det glatt eller ru? Kryss av.', 'Glatt eller ru? Kryss av. Hva passer ikke? Kryss av. Skriv.'],
    how: 'Legg ting i en pose. Barna kjenner uten å se og sier ett ord: myk, hard, glatt eller ru. Så sorterer dere tingene på to måter.',
    know: 'En egenskap er noe vi kan si om en ting: Den er myk, hard, glatt, ru, tung eller lett. Samme ting kan ha flere egenskaper. Et glass er både hardt og glatt.',
    lv: (lv, c) => {
      const myk = [['!ull', 'ull'], ['w:kudde', 'pute'], ['2:ullvante', 'vott'], ['toys/teddy_bear', 'bamse'], ['!bomull', 'bomull']], hard = [['w:sten', 'stein'], ['!nokkel', 'nøkkel'], ['around the house/hammer', 'hammer'], ['2:planka', 'planke'], ['around the house/spoon', 'skje']];
      const glatt = [['su/glas', 'glass'], ['around the house/mirror', 'speil'], ['around the house/plate', 'tallerken'], ['2:isbit', 'isbit']], ru = [['1:ecorce', 'bark'], ['!sandpapir', 'sandpapir'], ['w:tallkotte', 'kongle'], ['!doermatte', 'dørmatte']];
      const mh = (n, a, b) => c.tri('Er det mykt eller hardt? Kryss av.', ['mykt', 'hardt'], [myk, hard], n, { min: a, max: b }), gr = (n, a, b) => c.tri('Er det glatt eller ru? Kryss av.', ['glatt', 'ru'], [glatt, ru], n, { min: a, max: b });
      const q = [['Tre av tingene er myke. Hvilken ting passer ikke?', 'spiker', ['pute', 'ull', 'bamse']], ['Tre av tingene er harde. Hvilken ting passer ikke?', 'skjerf', ['stein', 'hammer', 'nøkkel']], ['Tre av tingene er glatte. Hvilken ting passer ikke?', 'bark', ['speil', 'glass', 'is']], ['Tre av tingene er ru. Hvilken ting passer ikke?', 'speil', ['bark', 'sandpapir', 'kongle']]];
      if (lv === 1) return [mh(4, 64, 84), c.dessine('Finn ting i klasserommet. Tegn dem på rett sted.', ['mykt', 'hardt'], { min: 180, max: 300 })];
      if (lv === 2) return [mh(4, 56, 64), gr(4, 56, 64)];
      return [gr(4, 56, 62), c.q('Hvilken ting passer ikke? Kryss av.', q, 2), c.ecris('Velg en ting i klasserommet. Skriv to egenskaper.', 2, 'Tingen er')];
    } });

  P.push({ id: 'G1-642', replaces: true, per: 4, title: 'Vi bygger en flåte', but: 'Planlegge, bygge og prøve en flåte som kan bære mynter.',
    ins: ['Hva flyter? Kryss av. Bygg en flåte og tegn den. Tell og skriv.', 'Hva bruker dere? Kryss av. Tegn flåten. Sant eller usant? Tell og skriv.', 'Tegn flåten og skriv navn på delene. Kryss av. Hva kan bli bedre? Skriv.'],
    how: 'Jobb to og to. Tegn først, bygg etterpå. Legg på én mynt om gangen til flåten synker. Gjør den bedre og prøv en gang til.',
    know: 'Tre og kork flyter. En tom, lukket melkekartong flyter godt fordi den er full av luft. En bred flåte velter ikke så lett som en smal.',
    safe: 'Prøv i en balje inne. Ved vann er alltid en voksen med.',
    lv: (lv, c) => {
      const flyt = [['w:korkar', 'korker'], ['w:pinnar', 'pinner'], ['P:mjolk', 'lukket, tom kartong'], ['2:planka', 'planke']], synk = [['w:sten', 'stein'], ['!nokkel', 'nøkkel'], ['2:spikar', 'spiker'], ['!mutter', 'mutter']];
      const ting = [['w:korkar', 'korker'], ['w:pinnar', 'pinner'], ['P:mjolk', 'melkekartong'], ['w:snore', 'hyssing'], ['w:tejp', 'teip'], ['2:sugror', 'sugerør']];
      const s = ['En bred flåte ligger godt på vannet.', 'Kork flyter.', 'Snora holder pinnene sammen.', 'En tom, lukket kartong flyter.'], u = ['En stein flyter som en kork.', 'Flåten flyter høyere med mynter på.', 'Vi legger på alle myntene med en gang.', 'En spiker av jern flyter.'];
      const ant = c.mots('Legg på én mynt om gangen.', [['', 'Så mange mynter bar flåten:', '']], 1, { nobank: true, min: 52, max: 60 }); ant.key = 'gruppas eget tall';
      if (lv === 1) return [c.coche('Hva flyter? Kryss av.', flyt, synk, 2, 2, { cols: 4, min: 120, max: 160 }), c.dessine('Bygg en flåte. Tegn den.', '', { min: 230, max: 380 }), ant];
      if (lv === 2) return [c.liste('Hva bruker dere? Kryss av.', c.melange(ting), { cols: 3, min: 58, max: 74 }), c.dessine('Tegn flåten før dere bygger.', '', { min: 150, max: 260 }), c.vf('Sant eller usant? Kryss av.', s, u, 3, { min: 42, max: 50 }), ant];
      return [c.dessine('Tegn flåten. Skriv navn på delene.', '', { min: 170, max: 280 }), c.vf('Sant eller usant? Kryss av.', s, u, 3, { min: 42, max: 50 }), ant, c.ecris('Hva kan gjøre flåten bedre?', 2, 'Neste gang')];
    } });

  P.push({ id: 'G1-975', slug: 'my-invention', type: 'science-match', point: '1:my-invention', strand: 'Science', skillEn: 'Choose a small everyday problem, draw an invention and explain how it helps.', en: ['My Invention', 'Which thing helps? Draw a line. Choose a problem and draw an invention.', 'Which thing helps? Draw a line. Draw, name it and add two arrows.', 'Choose a problem. Draw, name, add arrows and write how to make it better.'],
    per: 4, title: 'Min oppfinnelse', but: 'Finne på en ting som løser et lite problem, og forklare hvordan den virker.',
    ins: ['Hva hjelper? Trekk strek. Velg et problem og tegn en oppfinnelse.', 'Hva hjelper? Trekk strek. Tegn en oppfinnelse. Skriv hva den heter.', 'Velg et problem. Tegn oppfinnelsen din. Skriv hva den heter og gjør.'],
    how: 'Start med å finne små problemer i hverdagen: Hva irriterer deg? La barna tegne først og snakke to og to om hva delene gjør. Bygg gjerne med gjenbruk.',
    know: 'En oppfinnelse trenger ikke være en maskin. Den kan være en snor mellom to votter. Den norske oppfinneren Erik Rotheim fant opp sprayboksen i 1920-årene.',
    lv: (lv, c) => {
      const R = [['!votteborte', 'Votten blir borte.', 'winter/mittens', 'en lang snor'], ['6:laitrenverse', 'Melka velter.', '!kopplokk', 'kopp med lokk'], ['!tungsekk', 'Sekken er tung.', '!hjulsekk', 'hjul og håndtak'], ['su/barn-morkt', 'Det er mørkt ute.', 'su/refleks', 'refleks']];
      const PR = [['!votteborte', 'Votten blir borte.'], ['6:laitrenverse', 'Melka velter.'], ['!tungsekk', 'Sekken er tung.'], ['su/barn-morkt', 'Det er mørkt ute.'], ['!vaatsko', 'Skoen blir våt.'], ['!blyanttrill', 'Blyanten triller ned.']];
      if (lv === 1) return [c.relie('Hva hjelper? Trekk strek.', R, 3, { min: 74, max: 92 }), c.choix('Velg et problem. Kryss av.', c.prends(PR, 2), { cols: 2, max: 150 }), c.dessine('Tegn en ting som hjelper.', '', { min: 160, max: 280 })];
      if (lv === 2) return [c.relie('Hva hjelper? Trekk strek.', R, 4, { min: 64, max: 70 }), c.dessine(`${c.un(['Skoen blir våt.', 'Blyanten triller ned.', 'Lua blir borte.', 'Nøkkelen blir borte.', 'Isen smelter fort.'])} Tegn noe som hjelper. Tegn to piler.`, '', { min: 180, max: 290 }), c.ecris('Hva heter oppfinnelsen din?', 1, 'Den heter')];
      return [c.choix('Velg et problem, eller finn et eget.', c.prends(PR, 3), { cols: 3, max: 130 }), c.dessine('Tegn oppfinnelsen. Tegn to piler som viser hva delene gjør.', '', { min: 170, max: 260 }), c.ecris('Hva heter den, og hva gjør den?', 2, 'Den heter'), c.ecris('Hva kan gjøre den enda bedre?', 1, 'Den blir bedre med')];
    } });

  /* ================= vår, blomster og dyr */
  P.push({ id: 'G1-765', per: 5, title: 'Vårtegn: hestehov, blåveis og hvitveis', but: 'Kjenne igjen de første blomstene og andre tegn på vår.',
    ins: ['Hvordan ser den ut? Trekk strek. Tegn et vårtegn.', 'Hvordan ser den ut? Trekk strek. Er det et vårtegn? Kryss av.', 'Skriv navnet på blomsten. Sant eller usant? Kryss av. Skriv.'],
    how: 'Gå den samme turen hver uke fra mars til mai. Skriv dato når dere finner den første hestehoven. Ta bilde i stedet for å plukke alle.',
    know: 'Hestehoven er gul og kommer først, ofte i veikanten. Blåveis og hvitveis vokser i skogen før trærne får blader. Gåsungene sitter på selja. I nord og i fjellet kommer våren senere.',
    safe: 'Blåveis og hvitveis er giftige å spise. Vi plukker bare noen få og graver aldri opp planter med rot. Vask hendene etterpå.',
    lv: (lv, c) => {
      const R = [['su/tussilago', 'hestehov', '', 'gul som sola'], ['su/blasippa', 'blåveis', '', 'blå blomst'], ['su/vitsippa', 'hvitveis', '', 'hvit blomst'], ['su/videkissar', 'gåsunger', '', 'myke og grå']];
      const ja = [['su/tussilago', 'Hestehoven blomstrer.'], ['w:sadesarla', 'Linerla kommer tilbake.'], ['6:toitsoleil', 'Snøen smelter på taket.'], ['w:knoppkvist', 'Trærne får knopper.'], ['su/humla-ovan', 'Humla våkner.']], nei = [['su/kantarell', 'Vi plukker sopp i skogen.'], ['su/lovhog', 'Bladene blir røde og faller.'], ['su/skridskor-hjalm', 'Isen er tykk.'], ['su/luciatag', 'Vi går i luciatog.']];
      const nv = [['su/tussilago', '', 'hestehov'], ['su/blasippa', '', 'blåveis'], ['su/vitsippa', '', 'hvitveis'], ['su/videkissar', '', 'gåsunger']];
      if (lv === 1) return [c.relie('Hvordan ser den ut? Trekk strek.', R, 4, { min: 74, max: 98 }), c.dessine('Tegn et vårtegn du har sett.', '', { min: 190, max: 300 })];
      if (lv === 2) return [c.relie('Hvordan ser den ut? Trekk strek.', R, 4, { min: 60, max: 70 }), c.vf('Er det et vårtegn? Kryss av.', ja, nei, 4, { labels: ['ja', 'nei'], min: 58, max: 68 })];
      return [c.mots('Hva heter den? Skriv.', nv, 4, { cols: 2, min: 66, max: 82 }), c.vf('Sant eller usant? Kryss av.', ['Hestehoven er gul.', 'Hvitveisen vokser i skogen.', 'Gåsungene sitter på en busk.', 'Vi skal la noen blomster stå.'], ['Blåveisen er rød.', 'Hestehoven blomstrer til jul.', 'Vi skal grave opp blåveisen med rota.', 'Hvitveisen er god å spise.'], 4, { min: 42, max: 52 }), c.ecris('Hvilket vårtegn har du sett? Hvor var det?', 2, 'Jeg har sett')];
    } });

  P.push({ id: 'G1-955', per: 5, title: 'Så og plante: hva gjør vi først?', but: 'Så frø i riktig rekkefølge og vite hva vi bruker tingene til.',
    ins: ['Hva gjør vi først? Skriv 1, 2 og 3. Tegn det du sådde.', 'Hva gjør vi først? Skriv 1 til 4. Hva bruker vi tingen til? Trekk strek.', 'Skriv 1 til 4. Skriv hva tingen heter. Fortell hvordan du sår.'],
    how: 'Så inne i april og sett plantene ut når nattefrosten er over. Reddiker og karse går fort. Skriv navn og dato på hver potte.',
    know: 'Et frø trenger vann, varme og luft for å spire. Når planten har kommet opp, trenger den lys også. Reddiker er klare å spise omtrent fire uker etter at de spirer.',
    safe: 'Vask hendene etter arbeid i jorda. Vi spiser ikke frø fra pakken.',
    lv: (lv, c) => {
      const S4 = [['w:sa1', 'Lag et hull i jorda.'], ['w:sa2', 'Legg frøene i hullet.'], ['w:sa3', 'Dekk til med jord.'], ['w:sa5', 'Høst reddikene.']], S3 = [S4[0], S4[1], S4[2]];
      const RE = [['1:beche', 'spaden', '', 'grave dype hull'], ['1:rateau', 'riva', '', 'gjøre jorda jevn'], ['1:arrosoir', 'vannkanna', '', 'gi plantene vann'], ['1:terre', 'blomsterpotta', '', 'ha jord og en plante i']];
      const nv = [['1:beche', '', 'spade'], ['1:rateau', '', 'rive'], ['1:arrosoir', '', 'vannkanne'], ['1:terre', '', 'blomsterpotte']];
      if (lv === 1) return [c.ordre('Hva gjør vi først? Skriv 1, 2 og 3.', S3, { max: 240 }), c.dessine('Tegn det du sådde. Tegn hva du tror skal vokse opp.', '', { min: 210, max: 340 })];
      if (lv === 2) return [c.ordre('Hva gjør vi først? Skriv 1 til 4.', S4, { max: 210 }), c.relie('Hva bruker vi tingen til? Trekk strek.', RE, 4, { min: 56, max: 72 })];
      return [c.ordre('Hva gjør vi først? Skriv 1 til 4.', S4, { max: 170 }), c.mots('Hva heter tingen? Skriv.', nv, 4, { cols: 2, min: 58, max: 72 }), c.ecris('Fortell hvordan du sår et frø.', 3, 'Først')];
    } });

  P.push({ id: 'G1-640', replaces: true, per: 5, title: 'Ungen ligner, men er ikke helt lik', but: 'Se hva som er likt og ulikt hos et dyr og ungen til dyret.',
    ins: ['Hvem hører sammen? Trekk strek. Tegn et dyr og ungen.', 'Hvem hører sammen? Trekk strek. Likt eller ulikt? Kryss av.', 'Hva heter ungen? Skriv. Likt eller ulikt? Kryss av. Skriv om et dyr.'],
    how: 'Vis bilder av dyr og unger. La barna finne to ting som er like, og én ting som er ulik. Besøk en gård i lamminga om dere kan.',
    know: 'Elgkalven er rødbrun om sommeren og mørkere om høsten. Måkeungen er brun og flekkete i flere år før den blir hvit og grå. Søsken i samme kull kan også se ulike ut.',
    lv: (lv, c) => {
      const R = [['farm animals/sheep', 'sau', 'farm animals/lamb', 'lam'], ['farm animals/cow', 'ku', 'farm animals/calf', 'kalv'], ['w:sto', 'hest', 'w:fol', 'føll'], ['farm animals/hen', 'høne', 'farm animals/chick', 'kylling'], ['farm animals/duck', 'and', 'farm animals/duckling', 'andunge'], ['birds 2/seagull', 'måke', '!maakeunge', 'måkeunge']].map(([a, b, d, e]) => [a, b, d, '', b, e]);
      const likt = ['Måka og ungen har nebb.', 'Sauen og lammet har fire bein.', 'Kua og kalven har klauver.', 'Høna og kyllingen har vinger.', 'Hesten og føllet har hover.'], ulikt = ['Måka er hvit og grå. Ungen er brun.', 'Høna har fjær. Kyllingen har dun.', 'Kua har stort jur. Kalven har ikke det.', 'Hesten er stor. Føllet er lite.', 'Sauen er tung. Lammet er lett.'];
      const nv = [['farm animals/sheep', 'Ungen til sauen er et', 'lam'], ['farm animals/cow', 'Ungen til kua er en', 'kalv'], ['w:sto', 'Ungen til hesten er et', 'føll'], ['farm animals/hen', 'Ungen til høna er en', 'kylling']];
      if (lv === 1) return [c.relie('Hvem hører sammen? Trekk strek.', R, 4, { min: 74, max: 98 }), c.dessine('Tegn et dyr og ungen til dyret.', '', { min: 190, max: 300 })];
      if (lv === 2) return [c.relie('Hvem hører sammen? Trekk strek.', R, 5, { min: 58, max: 70 }), c.vf('Er det likt eller ulikt hos de to? Kryss av.', likt, ulikt, 4, { labels: ['likt', 'ulikt'], min: 42, max: 54 })];
      return [c.mots('Hva heter ungen? Skriv.', nv, 4, { min: 56, max: 66 }), c.vf('Er det likt eller ulikt hos de to? Kryss av.', likt, ulikt, 3, { labels: ['likt', 'ulikt'], min: 42, max: 52 }), c.ecris('Velg et dyr. Hva er likt, og hva er ulikt?', 2, 'Ungen')];
    } });

  P.push({ id: 'G1-761', per: 5, title: 'Vi steller kjæledyret', but: 'Fortelle hva et kjæledyr trenger hver dag for å ha det godt.',
    ins: ['Hva trenger dyret? Kryss av. Tegn et dyr som har det godt.', 'Hva trenger dyret? Kryss av. Er det godt stell? Kryss av.', 'Hva trenger dyret? Kryss av. Er det godt stell? Kryss av. Lag en plan.'],
    how: 'Lag en liste sammen: Hva må gjøres hver dag, og hva må gjøres hver uke? La barna fortelle om dyr de kjenner. Et dyr kan være hos besteforeldre eller naboen også.',
    know: 'Kaniner og marsvin trenger høy hele tida, rent vann og selskap av andre av samme slag. Hunden trenger tur flere ganger om dagen. Katta trenger ren kattedo. En voksen har alltid ansvaret.',
    lv: (lv, c) => {
      const A = c.un([['katta', 'pets/cat', [['w:torrfoder', 'kattemat'], ['w:kattlada', 'kattedo'], ['w:vattenskal', 'vann'], ['w:klosbrada', 'klorestativ']], 'Katta sover i ro.', 'Vi drar katta i halen.'], ['kaninen', 'pets/rabbit', [['1:foin', 'høy'], ['w:vattenskal', 'vann'], ['vegetables/carrot', 'litt grønnsaker'], ['w:bur', 'et rent bur']], 'Kaninen har en venn i buret.', 'Vi lar kaninen være alene i en uke.'], ['hunden', 'pets/dog', [['su/futtersack', 'hundemat'], ['w:vattenskal', 'vann'], ['!band', 'bånd til tur'], ['su/niche', 'et sted å sove']], 'Hunden får gå tur hver dag.', 'Hunden sitter i en varm bil.'], ['marsvinet', 'pets/guinea_pig', [['1:foin', 'høy'], ['w:vattenskal', 'vann'], ['vegetables/cucumber', 'litt grønnsaker'], ['w:bur', 'et rent bur']], 'Marsvinet bor sammen med en venn.', 'Vi vasker aldri buret til marsvinet.'], ['gullfisken', 'pets/goldfish', [['su/poisson-aquarium', 'akvarium'], ['!fiskefor', 'fiskemat'], ['P:hink', 'rent vann'], ['P:nackros', 'planter i vannet']], 'Gullfisken har god plass.', 'Vi heller saft i vannet.']]);
      const ikke = [['At the Supermarket/candy', 'godteri'], ['su/lautsprecher-nah', 'høy musikk'], ['At the Supermarket/chocolate_bar', 'sjokolade'], ['w:keps', 'caps']], [dyr, bilde, ja, g, d] = A;
      const tr = c.coche(`Hva trenger ${dyr}? Kryss av.`, ja, ikke, lv === 1 ? 2 : 3, lv === 1 ? 2 : 3, { cols: lv === 1 ? 4 : 3, min: 116, max: lv === 1 ? 170 : 140 });
      const go = ['Vi gir rent vann hver dag.', 'Vi sier fra til en voksen når dyret er sykt.', 'Vi er rolige når vi klapper dyret.', g], da = ['Vi gir dyret sjokolade.', 'Vi vekker dyret når det sover.', 'Vi glemmer maten i helga.', d];
      if (lv === 1) return [{ ...c.lis('', `Dette er ${dyr}.`, bilde), kind: 'text' }, tr, c.dessine(`Tegn ${dyr} når ${/marsvinet/.test(dyr) ? 'det' : 'den'} har det godt.`, '', { min: 230, max: 340 })];
      if (lv === 2) return [{ ...c.lis('', `Dette er ${dyr}.`, bilde), kind: 'text' }, tr, c.vf('Er det godt stell? Kryss av.', go, da, 4, { labels: ['ja', 'nei'], min: 42, max: 52 })];
      return [tr, c.vf('Er det godt stell? Kryss av.', go, da, 3, { labels: ['ja', 'nei'], min: 42, max: 48 }), c.ecris(`Hva må vi gjøre for ${dyr} hver dag?`, 1, 'Hver dag'), c.ecris('Hva må vi gjøre hver uke?', 1, 'Hver uke')];
    } });

  return P;
};
