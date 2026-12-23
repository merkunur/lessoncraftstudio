/**
 * _no-world-1-krle.js: 1. trinn, KRLE: høytider, fortellinger, å undre seg, rett og galt. Every page TELLS («kristne forteller
 * at …», «i fortellingen …») and asks what happens in the story, never what a child believes. No prayer, no song to God, no
 * page on which a child has to take part in a faith (fritaksrett). The Prophet Muhammad is never drawn. A humanist answer
 * stands beside the religious ones with the same weight.
 */
'use strict';
const D = require('./_no-world-1-art.js');
module.exports = (K) => {
  const P = [];
  const JN = ['ja', 'nei'], ORD = 'Hva kommer først i fortellingen?';

  /* ================= høytider */
  const HT = [['su/jul-stall', 'jul', 'desember', 'Kristne feirer at Jesus ble født.'], ['su/diya', 'divali', 'oktober eller november', 'Hinduer tenner lys.'], ['w:korset', 'påske', 'mars eller april', 'Kristne feirer at Jesus sto opp.'], ['!vesak', 'vesak', 'mai eller juni', 'Buddhister feirer Buddha.'], ['su/chanukkia', 'hanukka', 'november eller desember', 'Jøder tenner lys i åtte dager.'], ['c:idfest', 'id', 'flytter seg fra år til år', 'Muslimer feirer etter fasten.']];
  P.push({ id: 'G1-766', per: 2, title: 'Høytider gjennom året', but: 'Kjenne igjen noen høytider og vite hvem som feirer dem.',
    ins: ['Hvilket ord hører til bildet? Trekk strek. Tegn en dag du feirer.', 'Hvem feirer, og hva? Trekk strek. Er det en religiøs høytid? Kryss av.', 'Hvilken høytid er det? Skriv. Hvem feirer? Kryss av. Skriv om en feiring.'],
    how: 'Heng opp et årshjul med tolv måneder. Fest høytidene med klype. Id får en egen klype som dere flytter hvert år. Spør familiene om dager de feirer.',
    know: 'Muslimer følger månekalenderen, som har ti eller elleve dager færre enn vår. Derfor flytter id seg. Jul og 17. mai har fast dato. 17. mai er en nasjonaldag, ikke en religiøs høytid. Mange feirer jul uten å være kristne. Humanister har blant annet navnefest og humanistisk konfirmasjon.',
    safe: 'Ikke be et barn forklare en hel religion. Noen familier feirer få eller ingen høytider, og det er like fint.',
    lv: (lv, c) => {
      const R1 = HT.map(([f, n]) => [f, '', '', n, 'bildet av ' + n, n]), R2 = HT.map(([f, n, , t]) => [f, n, '', t]);
      const rel = [['su/jul-stall', 'jul'], ['su/diya', 'divali'], ['c:idfest', 'id'], ['!vesak', 'vesak'], ['su/chanukkia', 'hanukka']], ikke = [['!barnetog', '17. mai'], ['su/geburtstagstorte', 'bursdag'], ['c:nyar', 'nyttårsaften']];
      const q = [['Hvem feirer id?', 'muslimer', ['hinduer', 'buddhister']], ['Hvem feirer divali?', 'hinduer', ['jøder', 'kristne']], ['Hvem feirer hanukka?', 'jøder', ['muslimer', 'buddhister']], ['Hvem feirer vesak?', 'buddhister', ['kristne', 'muslimer']], ['Hvorfor flytter id seg fra år til år?', 'Månen bestemmer datoen.', ['Kongen bestemmer datoen.', 'Skolen bestemmer datoen.']]];
      if (lv === 1) return [c.relie('Hvilket ord hører til bildet? Trekk strek.', R1, 4, { min: 78, max: 100, lw: 200, rw: 280 }), c.dessine('Tegn en dag du og familien din feirer.', '', { min: 170, max: 280 })];
      if (lv === 2) return [c.relie('Hvem feirer, og hva? Trekk strek.', R2, 4, { min: 66, max: 82, lw: 240, rw: 330 }), c.vf('Er det en religiøs høytid? Kryss av.', rel, ikke, 4, { labels: JN, min: 62, max: 68, figMax: 74 })];
      return [c.mots('Hvilken høytid er det? Skriv.', HT.map(([f, n]) => [f, '', n]), 4, { cols: 2, min: 66, max: 80 }), c.q('Hva er riktig? Kryss av.', q, 2), c.ecris('Skriv om en dag du feirer.', 2, 'Hos oss')];
    } });

  P.push({ id: 'G1-775', per: 2, title: 'Advent, lucia og jul', but: 'Fortelle om skikker i desember og hvor de kommer fra.',
    ins: ['Hvilket ord hører til bildet? Trekk strek. Tegn noe fra desember.', 'Hvilket ord hører til bildet? Trekk strek. Hvor hører det til? Kryss av.', 'Skriv ordet. Fortelling om Jesus eller gammel skikk? Kryss av. Skriv.'],
    how: 'Tenn et lys for hver uke i advent og fortell hvorfor. Bak lussekatter den 13. desember. Sett ut julenek til fuglene.',
    know: 'Advent betyr komme. Kristne venter på jul og tenner fire lys, ofte lilla. Luciadagen er 13. desember. Nissen, julenek og grøt er gamle skikker i Norge. Julenissen med rød drakt er nyere.',
    safe: 'Noen familier feirer ikke jul. De kan fortelle om lys og feiringer hos seg. Bruk gjerne lys med batteri.',
    lv: (lv, c) => {
      const O = [['!adventslys', 'adventslys'], ['su/luciatag', 'luciatog'], ['su/lussekatt', 'lussekatt'], ['!julenek', 'julenek'], ['!nisse', 'nisse'], ['su/jul-stall', 'julekrybbe']];
      const kr = [['su/jul-stall', 'barnet i krybba'], ['su/jul-herdar', 'gjeterne'], ['su/jul-visemannen', 'vismennene']], sk = [['!nissegrot', 'nissen med grøt'], ['!julenek', 'julenek til fuglene'], ['christmas/gingerbread', 'pepperkaker'], ['!juletre', 'juletre med lys']];
      const kol = ['fortellingen om Jesus', 'gammel skikk'];
      const q = [['Når er luciadagen?', '13. desember', ['1. desember', '24. desember']], ['Hvor mange lys tenner vi i advent?', 'fire', ['to', 'ti']], ['Hvem får mat av juleneket?', 'fuglene', ['kattene', 'fiskene']]];
      const tri = (n, a, b) => c.tri('Hvor hører det til? Kryss av.', kol, [kr, sk], n, { colW: 130, min: a, max: b });
      if (lv === 1) return [c.relie('Hvilket ord hører til bildet? Trekk strek.', O.map(([f, n]) => [f, '', '', n, 'bildet av ' + n, n]), 4, { min: 78, max: 100, lw: 200, rw: 280 }), c.dessine('Tegn noe du liker i desember.', '', { min: 170, max: 280 })];
      if (lv === 2) return [c.relie('Hvilket ord hører til bildet? Trekk strek.', O.map(([f, n]) => [f, '', '', n, 'bildet av ' + n, n]), 3, { min: 66, max: 80, lw: 200, rw: 280 }), tri(4, 58, 68)];
      return [c.mots('Hva heter det? Skriv.', O.map(([f, n]) => [f, '', n]), 4, { cols: 2, min: 60, max: 72 }), tri(3, 56, 68), c.ecris('Hva gjør du i desember?', 2, 'I desember')];
    } });

  const JUL = [['su/jul-angel', 'Maria får vite at hun skal få et barn.'], ['su/jul-resan', 'Maria og Josef reiser til Betlehem.'], ['su/jul-stall', 'Jesus blir født og ligger i en krybbe.'], ['su/jul-herdar', 'Gjeterne får vite det på marka.'], ['su/jul-visemannen', 'Vismennene følger stjerna.']];
  P.push({ id: 'G1-776', per: 2, title: 'Julefortellingen: hva kristne forteller', but: 'Gjenfortelle julefortellingen i riktig rekkefølge.',
    ins: ['Hva kommer først i fortellingen? Skriv 1, 2 og 3. Tegn det du husker best.', 'Hva kommer først i fortellingen? Skriv 1 til 5. Kryss av svaret.', 'Hva kommer først? Skriv 1 til 5. Sant eller usant? Kryss av. Skriv.'],
    how: 'Fortell historien med figurer mens barna sitter i ring. Stopp og spør: Hva skjer nå? La barna stille bildene i rekkefølge på gulvet.',
    know: 'Kristne forteller at Jesus ble født i Betlehem, og at han er Guds sønn. Maria og Josef kom fra Nasaret. Fortellingen om gjeterne står hos Lukas, og den om vismennene står hos Matteus. Muslimer forteller også om Maria og Jesus, og kaller dem Maryam og Isa.',
    read: ['Kristne forteller: En engel kommer til Maria i Nasaret og sier at hun skal få et barn. Maria og Josef må reise til Betlehem. Der er det fullt overalt. Jesus blir født, og Maria legger ham i en krybbe. Ute på marka får gjeterne høre nyheten, og de går for å se barnet. Langt borte ser noen vismenn en stjerne. De følger den og kommer med gaver.'],
    lv: (lv, c) => {
      const q = [['Hvem kommer til Maria med nyheten?', 'en engel', ['en konge', 'en nabo']], ['Hvorfor sover de ikke i et hus?', 'Det er fullt.', ['Det er kaldt.', 'Det er mørkt.']], ['Hva har vismennene med seg?', 'gaver', ['mat til sauene', 'en bok']], ['Hvor bor Maria først?', 'i Nasaret', ['i Jerusalem', 'i Roma']]];
      const s = ['En engel kommer til Maria.', 'Det er fullt overalt i Betlehem.', 'Vismennene kommer med gaver.', 'Gjeterne går for å se barnet.'], u = ['Maria og Josef reiser med båt.', 'Vismennene følger månen.', 'Gjeterne passer kyr.', 'Vismennene bor i Betlehem.'];
      if (lv === 1) return [c.ordre(ORD + ' Skriv 1, 2 og 3.', [JUL[1], JUL[2], JUL[4]], { max: 240 }), c.dessine('Tegn det du husker best.', '', { min: 230, max: 360 })];
      if (lv === 2) return [c.etapes(ORD + ' Skriv 1 til 5.', JUL, { min: 66, max: 76 }), c.q('Hva hører vi i fortellingen? Kryss av.', q, 2)];
      return [c.etapes(ORD + ' Skriv 1 til 5.', JUL, { min: 60, max: 66 }), c.vf('Sant eller usant i fortellingen? Kryss av.', s, u, 3, { min: 42, max: 46 }), c.ecris('Skriv én setning fra fortellingen.', 1, '')];
    } });

  P.push({ id: 'G2-910', per: 2, title: 'To familier feirer: id og jul', but: 'Sammenligne to feiringer og finne det som er likt og ulikt.',
    ins: ['Yusuf feirer id, og Emma feirer jul. Hvem hører det til? Kryss av. Tegn.', 'Yusuf, Emma eller begge? Kryss av. Hva er likt? Tegn.', 'Yusuf, Emma eller begge? Kryss av. Hva er likt? Skriv.'],
    how: 'Les de to tekstene. Tegn to ringer som går over i hverandre: Id i den ene, jul i den andre, og det som er likt, i midten.',
    know: 'Id al-fitr kommer etter ramadan, måneden da mange voksne muslimer faster mens det er lyst. Små barn faster ikke. Emma feirer jul den 24. desember. Yusuf og Emma er oppdiktede, og andre familier gjør det på sin måte.',
    safe: 'Muslimer feirer ulikt, og kristne feirer ulikt. Spør aldri et barn: Er det slik hos dere alle?',
    lv: (lv, c) => {
      const T1 = ['Yusuf våkner tidlig. Ramadan er slutt, og i dag er det id. Familien går i moskeen og sier «Id mubarak». Så spiser de god mat med mange gjester. Barna får gaver.', 'Emma pynter juletreet. I dag er det julaften. Familien går i kirken og setter ut grøt til nissen. Så spiser de god mat med besteforeldrene. Barna får gaver.'];
      const to = [c.lis('', T1[0], '!yusuf', { size: 58 }), c.lis('', T1[1], '!emma', { size: 58 })];
      const y = [['su/moske', 'går i moskeen'], ['!idkort', 'sier «Id mubarak»']], e = [['w:kyrkan', 'går i kirken'], ['!juletre', 'pynter juletre'], ['!nissegrot', 'setter ut grøt til nissen']], b = [['christmas/present', 'får gaver'], ['!festmat', 'spiser god mat'], ['1:famille5', 'er sammen med familien']];
      if (lv === 1) return [...to, c.tri('Hvem hører det til? Kryss av.', ['Yusuf', 'Emma'], [y, e.slice(0, 1).concat(e.slice(2))], 3, { min: 62, max: 80 }), c.dessine('Hva er festmat for deg? Tegn.', '', { min: 120, max: 220 })];
      if (lv === 2) return [...to, c.tri('Hvem gjør det? Kryss av.', ['Yusuf', 'Emma', 'begge'], [y, e, b], 4, { colW: 96, min: 62, max: 72 }), c.dessine('Tegn noe som er likt i de to festene.', '', { min: 80, max: 200 })];
      return [...to, c.tri('Hvem gjør det? Kryss av.', ['Yusuf', 'Emma', 'begge'], [y, e, b], 4, { colW: 96, min: 62, max: 72 }), c.ecris('Hva er likt hos Yusuf og Emma?', 1, 'Begge')];
    } });

  /* ================= å undre seg, rett og galt */
  const FORT = [['ærlig', 'Mia finner en lommebok på bussen. Hun gir den til sjåføren.', 'accessories/wallet'], ['hjelpsom', 'Jonas ser at Amina mister bøkene. Han plukker dem opp sammen med henne.', '!boeker'], ['rettferdig', 'Det er fire boller og fire barn. Sara gir én til hver.', '!boller']];
  P.push({ id: 'G1-654', replaces: true, per: 3, title: 'Ærlig, hjelpsom og rettferdig', but: 'Kjenne igjen ærlige, hjelpsomme og rettferdige handlinger.',
    ins: ['Er det greit? Kryss av. Tegn en gang du hjalp noen.', 'Ærlig, hjelpsom eller rettferdig? Trekk strek. Hva gjør du? Kryss av.', 'Les. Hvilket ord passer? Skriv. Hva gjør du? Kryss av. Skriv om deg selv.'],
    how: 'Les historiene og stopp før slutten. Spør: Hva kan barnet gjøre? Hvordan blir det for den andre? Velg ett ord som klassen øver på hele uka.',
    know: 'Å være rettferdig er ikke alltid å gi alle det samme. Den som har brukket beinet, trenger heisen. Alle gjør feil. Da kan vi si det som det er og prøve å gjøre det godt igjen.',
    lv: (lv, c) => {
      const ja = [['k:hjalpupp', 'hjelpe en som har falt'], ['k:delar', 'dele fargene'], ['k:b6', 'bytte på'], ['!lommebokgi', 'gi tilbake lommeboka'], ['k:trostar', 'trøste en venn']].slice(0, 5), nei = [['k:knuffar', 'dytte for å komme først'], ['6:sol-cache', 'gjemme tingene til andre'], ['k:skrattar', 'le av noen'], ['k:river', 'ødelegge det andre bygger']];
      const R = FORT.map(([o, t, f]) => [f, { ærlig: 'Mia gir lommeboka til sjåføren.', hjelpsom: 'Jonas plukker opp bøkene sammen med Amina.', rettferdig: 'Sara gir én bolle til hver.' }[o], '', o]);
      const q = [['Ballen din knuser en rute. Ingen så det. Hva er ærlig?', 'Jeg sier fra at det var meg.', ['Jeg sier at det var vinden.', 'Jeg løper hjem.']], ['En ny gutt i klassen finner ikke garderoben. Hva er hjelpsomt?', 'Jeg viser ham veien.', ['Jeg sier at han må lete selv.', 'Jeg ler av ham.']], ['Alle vil huske. Hva er rettferdig?', 'Vi bytter på.', ['Den sterkeste bestemmer.', 'Den som roper høyest, får huske.']], ['Du fikk for mye penger igjen i butikken. Hva er ærlig?', 'Jeg gir pengene tilbake.', ['Jeg gjemmer dem.', 'Jeg kjøper is og sier ingenting.']]];
      if (lv === 1) return [c.vf('Er det greit å gjøre? Kryss av.', ja, nei, 4, { labels: JN, min: 66, max: 84 }), c.dessine('Tegn en gang du hjalp noen.', '', { min: 190, max: 300 })];
      if (lv === 2) return [c.relie('Hvilket ord passer? Trekk strek.', R, 3, { min: 74, max: 90, lw: 360, rw: 220 }), c.q('Hva gjør du? Kryss av.', q, 2, { stack: true })];
      return [c.lis('', FORT.map((x) => x[1]), ''), c.mots('Bruk hvert ord én gang: ærlig, hjelpsom, rettferdig.', R.map(([f, , , o], i) => [f, ['Mia er', 'Jonas er', 'Sara er'][i], o]), 3, { min: 66, max: 78, nobank: true }), c.q('Hva gjør du? Kryss av.', q, 1, { stack: true }), c.ecris('Når var du hjelpsom?', 1, 'Jeg hjalp')];
    } });

  const TANKE = ['En venn er alltid enig med meg.', 'Et dyr kan være en ekte venn.', 'Jeg kan ha en venn jeg aldri har møtt.', 'Man må ha mange venner.', 'Venner kan være uvenner av og til.', 'En voksen kan være venn med et barn.'];
  P.push({ id: 'G1-978', slug: 'philosophy-circle-what-is-a-friend', type: 'feelings', point: '1:philosophical-circle', reuse: true, strand: 'Social-Emotional Learning', skillEn: 'Think, listen to others and say what I think a friend is.', en: ['Philosophy Circle: What Is a Friend?', 'Do you agree? Color a face. Talk. Draw a friend.', 'Do you agree? Mark a face before and after the talk.', 'Mark a face before and after the talk. Write one reason.'],
    per: 3, title: 'Samtalesirkelen: Hva er en venn?', but: 'Tenke selv, lytte til andre og si hva jeg mener om vennskap.',
    ins: ['Er du enig? Sett ring rundt et ansikt. Snakk sammen. Tegn en venn.', 'Er du enig? Sett ring før og etter samtalen. Kryss av. Tegn en god venn.', 'Er du enig? Sett ring før og etter samtalen. Skriv hvorfor. Tegn.'],
    how: 'Sitt i ring. Les én tanke om gangen, og la alle velge et ansikt først. Bruk en snakkepinne eller en ball. Spør: Hvorfor mener du det? Kan noen se det på en annen måte? Velg på nytt etterpå.',
    know: 'I en filosofisk samtale finnes det ikke ett riktig svar. Å skifte mening fordi du har tenkt, er en styrke. Fasiten er tom med vilje.',
    safe: 'Bruk ikke navn på barn i samtalen. Noen barn har ingen venn akkurat nå. Snakk om venner på en måte som gir håp.',
    lv: (lv, c) => {
      const L = c.prends(TANKE, lv === 1 ? 2 : 3), FJ = [['w:hallermedW', 'enig'], ['w:vetinteW', 'usikker'], ['w:hallerinteW', 'uenig']], ark = c.ark(lv === 1 ? 'Er du enig, usikker eller uenig? Sett ring.' : 'Enig, usikker eller uenig? Sett ring før og etter samtalen.', L, lv === 1 ? FJ : FJ.concat(FJ), { faces: true, group: lv === 1 ? null : ['før', 'etter'], colW: lv === 1 ? 88 : 66, min: 66, max: 96, key: 'Her finnes det ikke noe riktig svar.' });
      if (lv === 1) return [ark, c.dessine('Hva gjør en god venn? Tegn.', '', { min: 240, max: 380 })];
      if (lv === 2) return [ark, c.liste('Hva skjedde i samtalen? Kryss av.', ['Jeg lyttet til en annen.', 'Jeg sa hva jeg mener.', 'Jeg skiftet mening.', 'Jeg mener det samme som før.'], { cols: 2, min: 50, max: 64 }), c.dessine('Hva gjør en god venn? Tegn.', '', { min: 90, max: 190 })];
      return [ark, c.ecris('Velg en av tankene. Hva mener du, og hvorfor?', 3, 'Jeg mener det fordi'), c.dessine('Tegn det du tenker på.', '', { min: 92, max: 170 })];
    } });

  const VALG = [['!tikrone', 'Du finner en tikrone i garderoben.', ['Jeg gir den til læreren.', 'Jeg spør hvem som har mistet den.'], ['Jeg putter den i lomma og sier ingenting.', 'Jeg kaster den i bekken.']], ['k:ensam', 'En i klassen får ikke være med i leken.', ['Jeg sier: Kom, du kan være med oss!', 'Jeg ber en voksen hjelpe til.'], ['Jeg sier at leken er full.', 'Jeg ler sammen med de andre.']], ['!knustvase', 'Du knuste en vase. Ingen så det.', ['Jeg sier fra at det var meg.', 'Jeg henter en voksen og forteller det.'], ['Jeg sier at det var hunden.', 'Jeg gjemmer bitene og er stille.']], ['!sistebolle', 'To barn vil ha den siste bollen.', ['Vi deler den i to.', 'Vi trekker lodd om den.'], ['Jeg griper den og løper.', 'Den sterkeste får den.']]];
  P.push({ id: 'G1-979', slug: 'what-is-the-right-thing-to-do', type: 'feelings', point: '1:what-is-right', strand: 'Social-Emotional Learning', skillEn: 'Think about what is right to do and find an ending that is good for others.', en: ['What Is the Right Thing to Do?', 'Listen to the story. What could you do? Check the box. Draw the ending.', 'Listen. Check what you could do. Draw one ending.', 'Read. Check what you could do. Write why with “because”.'],
    per: 3, title: 'Hva er rett å gjøre?', but: 'Tenke over hva som er rett, og finne en slutt som er god for andre.',
    ins: ['Hør historien. Hva kan du gjøre? Kryss av. Tegn slutten.', 'Hør historiene. Hva kan du gjøre? Kryss av. Tegn en slutt.', 'Les historiene. Hva kan du gjøre? Kryss av. Skriv hvorfor med «fordi».'],
    how: 'Les historien og la barna spille en slutt. Prøv flere slutter. Spør: Hvordan føles det for den andre? Ville du likt at noen gjorde det mot deg?',
    know: 'Mange religioner og livssyn har en regel som ligner denne: Gjør mot andre det du vil at de skal gjøre mot deg. Ofte finnes det mer enn én god løsning.',
    lv: (lv, c) => {
      const k = lv === 1 ? 2 : 3, L = c.prends(VALG, k), rows = L.map(([f, t, g, d]) => [f, t, c.un(g.concat(g, g).slice(0, 5)), d]);
      const plass = c.to(k), q = (st) => { const p = K.ask('Hva kan du gjøre? Kryss av.', rows.map(([f, t, a, w], i) => { const n = lv === 3 ? 2 : 1, o = w.slice(0, n), r = n === 1 ? plass[i] : (c.no + i) % 3; o.splice(r, 0, a); return { q: t, f: c.fig(f), o, r }; }), { stack: st, min: 88, max: 140 }); return p; };
      if (lv === 1) return [q(true), c.dessine('Hvordan går det til slutt? Tegn.', '', { min: 200, max: 330 })];
      if (lv === 2) return [q(true), c.dessine('Velg en historie. Tegn slutten.', '', { min: 130, max: 260 })];
      return [q(true), c.ecris('Velg en historie. Hvorfor er det rett å gjøre det? Bruk «fordi».', 3, '')];
    } });

  const VERD = [['su/bibel-skapelsen-2', 'Noen kristne og jøder forteller at Gud skapte verden på seks dager.', 'kristne og jøder'], ['!skaperverk', 'Muslimer forteller at Allah skapte alt som finnes.', 'muslimer'], ['!lotus', 'Noen hinduer forteller at Brahma kom ut av en lotusblomst og skapte verden.', 'hinduer'], ['!smell', 'Humanister og mange andre viser til forskerne: Alt begynte med det store smellet for lenge, lenge siden.', 'forskerne']];
  P.push({ id: 'G1-980', slug: 'how-did-the-world-begin-many-answers', type: 'reading-comprehension', point: '1:how-the-world-began', strand: 'Social Studies', skillEn: 'Listen to four answers to how the world began and wonder with others.', en: ['How Did the World Begin? Many Answers', 'Listen to three children. Draw a line to the picture. Draw what you wonder about.', 'Listen to four children. Draw a line to the picture. Draw.', 'Read four answers. Draw a line to the picture. Write a question.'],
    per: 3, title: 'Hvordan ble verden til? Mange svar', but: 'Lytte til ulike svar på hvordan verden ble til, og undre seg selv.',
    ins: ['Hør hva barna forteller. Hvilket bilde passer? Trekk strek. Tegn.', 'Hør fire svar. Hvilket bilde passer? Trekk strek. Tegn det du tenker.', 'Les fire svar. Hvilket bilde passer? Trekk strek. Tegn og skriv.'],
    how: 'Les svarene med samme stemme og samme tid til hvert. Ingen av dem er merket som det riktige. La barna undre seg høyt: Hva var der før?',
    know: 'Mennesker har spurt om dette til alle tider. Religionene gir svar gjennom fortellinger. Forskere studerer stjerner og stoffer og har funnet ut at universet er nesten 14 milliarder år gammelt. Mange troende mener at begge deler kan være sant på hver sin måte. Bilal forteller det muslimer tror, Miriam det jøder og kristne tror, Anjali det mange hinduer tror. Oskar forteller hva forskere har funnet ut.',
    safe: 'Et barn skal ikke måtte si hva det tror på. «Jeg vet ikke» og «jeg undrer meg» er gode svar.',
    lv: (lv, c) => {
      const F = { 'kristne og jøder': 'I fortellingen lager Gud havet og landet.', muslimer: 'Vi sier at Allah skapte sola, månen og dyrene.', hinduer: 'Vi forteller om Brahma og lotusblomsten.', forskerne: 'Forskerne sier at alt begynte med et stort smell.' };
      const NAVN = { 'kristne og jøder': 'Miriam', muslimer: 'Bilal', hinduer: 'Anjali', forskerne: 'Oskar' };
      const R = VERD.map(([f, , k]) => ['', `${NAVN[k]}: «${F[k]}»`, f, '', NAVN[k], 'bildet til ' + NAVN[k]]);
      const m = (n, a, b) => c.relie('Hvilket bilde passer? Trekk strek.', n < 4 ? c.prends(R.slice(0, 3), n - 1).concat([R[3]]) : R, n, { lw: 400, rw: 190, min: a, max: b, figMax: 84, fri: true });
      if (lv === 1) return [m(3, 92, 112), c.dessine('Hva lurer du på om verden? Tegn.', '', { min: 200, max: 340 })];
      if (lv === 2) return [m(4, 84, 100), c.dessine('Hva tenker du? Tegn.', '', { min: 160, max: 280 })];
      return [m(4, 80, 92), c.dessine('Hva tenker du? Tegn.', '', { min: 100, max: 180 }), c.ecris('Skriv et spørsmål du har.', 1, '')];
    } });

  /* ================= fortellinger */
  const story = (o) => P.push({ per: 4, type: 'reading-comprehension', strand: 'Social Studies', ...o });
  const NOA = [['su/bibel-noa-1', 'Noa bygger en ark.'], ['su/bibel-noa-2', 'Dyrene kommer to og to.'], ['su/bibel-noa-3', 'Det regner og regner.'], ['su/bibel-noa-4', 'Regnbuen kommer på himmelen.']];
  story({ id: 'G1-981', slug: 'noah-and-the-ark', point: '1:noah-story', skillEn: 'Retell the story of Noah in order and say what the rainbow means in it.', en: ['Noah and the Ark: Tell It in Order', 'Listen to the story. Number three pictures. Draw the animals.', 'Listen. Number four pictures. Check the right answer.', 'Listen. Number four pictures. Check the answer. Write a promise.'],
    title: 'Noa og arken: hva skjer først?', but: 'Gjenfortelle historien om Noa og si hva regnbuen betyr i den.',
    ins: ['Hør fortellingen. Hva kommer først? Skriv 1, 2 og 3. Tegn to dyr.', 'Hør fortellingen. Hva kommer først i fortellingen? Skriv 1 til 4. Kryss av.', 'Hør fortellingen. Skriv 1 til 4. Kryss av. Skriv et løfte.'],
    how: 'Les fortellingen under «Les høyt» med lyder: hammerslag, regn og stillhet. Barna er dyr som går to og to inn i arken.',
    know: 'Fortellingen står i Bibelen, i jødenes Tora og i Koranen, der Noa heter Nuh. For mange handler den om håp og om å ta vare på alt som lever.',
    read: 'I fortellingen ber Gud Noa om å bygge en stor båt, en ark. Dyrene kommer to og to og går om bord. Så regner det i førti dager, og vannet stiger. Arken flyter trygt. Til slutt synker vannet. Noa sender ut en due, og den kommer tilbake med en grønn kvist. På himmelen ser de en regnbue. Den er et tegn på løftet fra Gud: En slik flom skal aldri komme igjen.',
    lv: (lv, c) => {
      const q = [['Hva er regnbuen tegn på i fortellingen?', 'et løfte', ['en ny storm', 'en lang vinter']], ['Hva skjer når regnet er slutt?', 'Vannet synker.', ['Vannet stiger.', 'Det blir vinter.']], ['Hvor mange dager regner det?', 'førti', ['to', 'hundre']], ['Hvem ber Noa om å bygge?', 'Gud', ['en konge', 'naboen']]];
      if (lv === 1) return [c.ordre(ORD + ' Skriv 1, 2 og 3.', [NOA[0], NOA[1], NOA[3]], { max: 240 }), c.dessine('Tegn to dyr som går om bord i arken.', '', { min: 230, max: 360 })];
      if (lv === 2) return [c.ordre(ORD + ' Skriv 1 til 4.', NOA, { cols: 2, min: 116, max: 140 }), c.q('Hva hører vi i fortellingen? Kryss av.', q, 3)];
      return [c.ordre(ORD + ' Skriv 1 til 4.', NOA, { cols: 2, min: 108, max: 124 }), c.q('Hva hører vi i fortellingen? Kryss av.', q, 2), c.ecris('Et løfte er noe vi holder. Skriv et løfte du kan holde.', 2, 'Jeg lover')];
    } });

  const SAU = [['!sau1', 'Gjeteren har hundre sauer.'], ['!sau2', 'Han ser at én sau er borte.'], ['!sau3', 'Han leter til han finner den.'], ['!sau4', 'Han går hjem og er glad.']];
  story({ id: 'G1-982', slug: 'the-sheep-that-was-lost', point: '1:lost-sheep', skillEn: 'Retell the parable of the lost sheep and say what it tells.', en: ['The Sheep That Was Lost', 'Listen to the story. Number three pictures. Draw the sheep.', 'Listen. Number four pictures. Check the right answer.', 'Listen. Number four pictures. Check the answer. Draw and write.'],
    title: 'Sauen som ble borte', but: 'Gjenfortelle lignelsen om sauen og si hva Jesus ville fortelle.',
    ins: ['Hør fortellingen. Hva kommer først? Skriv 1, 2 og 3. Tegn sauen.', 'Hør fortellingen. Hva kommer først i fortellingen? Skriv 1 til 4. Kryss av.', 'Hør fortellingen. Skriv 1 til 4. Kryss av. Tegn og skriv om å bli funnet.'],
    how: 'Les fortellingen og lek den: Én er sauen som gjemmer seg, én leter, og alle jubler når sauen er funnet.',
    know: 'Dette er en lignelse: en fortelling som vil si noe mer. Kristne forteller at Jesus brukte lignelser for å forklare hvordan Gud er. Lignelsen står i Lukasevangeliet, kapittel 15.',
    read: 'Kristne forteller at Jesus sa: En gjeter har hundre sauer. En kveld teller han dem, og én er borte. Han lar de nittini andre stå og går for å lete. Han leter bak steiner og i kratt, helt til han finner den. Han løfter sauen opp på skuldrene og bærer den hjem. «Gled dere sammen med meg!» roper han til naboene. «Jeg har funnet sauen som var borte!»',
    lv: (lv, c) => {
      const q = [['Hva vil fortellingen si oss?', 'Hver eneste én er viktig.', ['Sauer er best på fjellet.', 'Man må ha mange dyr.']], ['Hvor mange sauer lar han stå igjen?', 'nittini', ['to', 'ti']], ['Hvem roper gjeteren til når han kommer hjem?', 'naboene', ['kongen', 'sauene']], ['Hvem fortalte historien?', 'Jesus', ['Noa', 'Moses']]];
      if (lv === 1) return [c.ordre(ORD + ' Skriv 1, 2 og 3.', [SAU[1], SAU[2], SAU[3]], { max: 240 }), c.dessine('Tegn sauen når den er hjemme igjen.', '', { min: 230, max: 360 })];
      if (lv === 2) return [c.ordre(ORD + ' Skriv 1 til 4.', SAU, { cols: 2, min: 116, max: 176 }), c.q('Hva hører vi i fortellingen? Kryss av.', q, 2)];
      return [c.ordre(ORD + ' Skriv 1 til 4.', SAU, { cols: 2, min: 108, max: 120 }), c.q('Hva hører vi i fortellingen? Kryss av.', q, 1), c.dessine('Tegn noe du hadde mistet og fant igjen.', '', { min: 90, max: 170 }), c.ecris('Hvordan føltes det?', 1, 'Jeg ble')];
    } });

  const KAM = [['!kamel1', 'Kamelen gråter i hagen.'], ['!kamelrolig', 'Kamelen blir rolig.'], ['!kamel2', 'Eieren får høre at han må være god mot den.']];
  story({ id: 'G1-983', slug: 'the-camel-that-cried', point: '1:the-crying-camel', skillEn: 'Retell an Islamic story about being good to animals.', en: ['Muhammad and the Camel That Cried', 'Listen to the story. Number three pictures. Draw the camel.', 'Listen. Number three pictures. True or not true?', 'Listen. Number three pictures. True or not true? Write.'],
    title: 'Muhammad og kamelen som gråt', but: 'Gjenfortelle en islamsk fortelling om å være god mot dyr.',
    ins: ['Hør fortellingen. Hva kommer først? Skriv 1, 2 og 3. Tegn kamelen.', 'Hør fortellingen. Hva kommer først? Skriv 1, 2 og 3. Kryss av.', 'Hør fortellingen. Skriv 1, 2 og 3. Sant eller usant? Kryss av. Tegn og skriv.'],
    how: 'Les fortellingen rolig og stopp når kamelen gråter: Hvorfor er den lei seg? Snakk om hvordan vi ser at et dyr ikke har det godt.',
    know: 'Mange muslimer tegner ikke profeten Muhammad, av respekt. Derfor er han ikke med på bildene, og klassen tegner ham heller ikke. Fortellingen er en hadith, en overlevering om det Muhammad sa og gjorde (Abu Dawud). Mange muslimer sier «fred være med ham» etter navnet hans. Mannen på bildet er eieren av kamelen, ikke Muhammad.',
    read: 'Muslimer forteller: En dag kom profeten Muhammad inn i en hage. Der sto en kamel. Da den så ham, gråt den. Muhammad gikk bort til den og strøk den til den ble rolig. «Hvem eier denne kamelen?» spurte han. En ung mann kom fram. Muhammad sa: «Du må være god mot dyret du har fått ansvar for. Den er sulten, og den er sliten av å arbeide for mye.»',
    lv: (lv, c) => {
      const s = ['Kamelen er sulten.', 'Kamelen har arbeidet for mye.', 'Kamelen gråter når den ser Muhammad.', 'Muhammad snakker med eieren.'], u = ['Kamelen har spist for mye.', 'Eieren skal gi kamelen mer arbeid.', 'Muhammad går forbi uten å stoppe.', 'Kamelen er lei seg fordi det regner.'];
      const q = [['Hva gjør Muhammad for at kamelen skal bli rolig?', 'Han stryker den.', ['Han synger for den.', 'Han binder den.']], ['Hva spør Muhammad om?', 'hvem som eier kamelen', ['hva kamelen heter', 'hvor gammel kamelen er']], ['Hvem kommer fram når Muhammad spør?', 'en ung mann', ['en gammel kone', 'et barn']]];
      const o = (b) => c.ordre(ORD + ' Skriv 1, 2 og 3.', KAM, { max: b });
      if (lv === 1) return [o(230), c.dessine('Tegn kamelen når den har det godt.', '', { min: 230, max: 340 })];
      if (lv === 2) return [o(210), c.vf('Sant eller usant i fortellingen? Kryss av.', s, u, 4, { min: 42, max: 54 }), c.q('Hva er riktig? Kryss av.', q, 1, { stack: true })];
      return [o(190), c.vf('Sant eller usant i fortellingen? Kryss av.', s, u, 3, { min: 42, max: 48 }), c.dessine('Tegn hvordan du er god mot et dyr.', '', { min: 90, max: 160 }), c.ecris('Skriv hva du gjør.', 1, 'Jeg')];
    } });

  const SVA = [['!svane1', 'En pil treffer svanen.'], ['!svane2', 'Siddhartha finner svanen og steller den.'], ['!svane3', 'Guttene spør en klok mann.'], ['!svane4', 'Svanen er frisk og flyr.']];
  story({ id: 'G1-984', slug: 'siddhartha-and-the-swan', point: '1:siddhartha-and-the-swan', skillEn: 'Retell the Buddhist story of the swan and give a reason for what is right.', en: ['Siddhartha and the Swan', 'Listen. Number three pictures. Draw the swan.', 'Listen. Number four pictures. Check the right answer.', 'Listen. Number four pictures. Check the answer. Write what you think.'],
    title: 'Siddhartha og svanen', but: 'Gjenfortelle en buddhistisk fortelling og si hva jeg mener er rett.',
    ins: ['Hør fortellingen. Hva kommer først? Skriv 1, 2 og 3. Tegn svanen.', 'Hør fortellingen. Hva kommer først i fortellingen? Skriv 1 til 4. Kryss av.', 'Hør fortellingen. Skriv 1 til 4. Kryss av. Hva mener du? Bruk «fordi».'],
    how: 'Les fortellingen og stopp når guttene krangler: Hvem skal få svanen? La barna stille seg ved vinduet eller døra og si hvorfor. Les så slutten.',
    know: 'Siddhartha var en prins som senere ble kalt Buddha. Buddhister forteller historien for å vise at vi ikke skal skade noe som lever. Den finnes i flere varianter.',
    read: 'Buddhister forteller: Prins Siddhartha gikk i hagen. Da falt en svane ned foran ham. En pil satt i vingen. Fetteren Devadatta hadde skutt den. Siddhartha trakk pila forsiktig ut og stelte såret. «Svanen er min, jeg traff den!» sa Devadatta. «Nei, den lever. Jeg tar vare på den», sa Siddhartha. De gikk til en klok mann. Han sa: «Den som redder et liv, har større rett enn den som prøver å ta det.» Da svanen var frisk, fløy den fri.',
    lv: (lv, c) => {
      const q = [['Hvem får svanen, sier den kloke mannen?', 'den som redder livet', ['den som skjøt pila', 'den som roper høyest']], ['Hvem skjøt pila?', 'Devadatta', ['Siddhartha', 'den kloke mannen']], ['Hvor går Siddhartha når svanen faller ned?', 'i hagen', ['på stranda', 'i byen']], ['Hva vil fortellingen vise?', 'Vi skal ikke skade det som lever.', ['Vi skal øve på å skyte.', 'Svaner er farlige.']]];
      if (lv === 1) return [c.ordre(ORD + ' Skriv 1, 2 og 3.', [SVA[0], SVA[1], SVA[3]], { max: 240 }), c.dessine('Tegn svanen når den er fri.', '', { min: 230, max: 360 })];
      if (lv === 2) return [c.ordre(ORD + ' Skriv 1 til 4.', SVA, { cols: 2, min: 116, max: 176 }), c.q('Hva hører vi i fortellingen? Kryss av.', q, 2)];
      return [c.ordre(ORD + ' Skriv 1 til 4.', SVA, { cols: 2, min: 108, max: 160 }), c.q('Hva hører vi i fortellingen? Kryss av.', q, 1), c.ecris('Hvem mener du skal ha svanen? Bruk «fordi».', 2, 'Jeg mener')];
    } });

  return P;
};
