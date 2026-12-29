/**
 * _da-world-1-b.js: 1. klasse, kroppen og smagen, vejret, temperaturen, dagens længde, himlen.
 * Months: DMI, normals 1991-2020, rounded. Hours of light: Copenhagen, the first day of the month, rounded (timeanddate.com).
 */
'use strict';
const D = require('./_da-world-1-art.js');
module.exports = (K) => {
  const P = [];

  P.push({ id: 'G1-065', per: 1, title: 'Hals, albue og knæ: Her kan jeg bøje mig', but: 'Finde kroppens led og fortælle, hvad nogle af knoglerne gør.',
    ins: ['Find leddene. Skriv bogstavet. Rigtigt eller forkert? Sæt ring om.', 'Skriv bogstavet for hvert led. Hvad gør knoglen? Træk streger.', 'Skriv leddets navn. Beskytter eller bærer knoglen? Sæt ring om.'],
    how: 'Find først leddene på jer selv: Rør ved dem, bøj dem, og mærk, hvordan knoglerne bevæger sig. Vis derefter det samme sted på tegningen.',
    know: 'Et led er et sted, hvor to knogler mødes, så kroppen kan bøje sig. Lårbenet er den største af kroppens lange knogler. I halsen sidder syv små hvirvler oven på hinanden.',
    safe: 'Har et barn en krop, der bevæger sig anderledes, så tal om, hvad hvert led gør, og ikke om det, der mangler.',
    lv: (lv, c) => {
      const L0 = lv === 1 ? ['halsen', 'albuen', 'knæet', 'anklen'] : ['halsen', 'skulderen', 'albuen', 'håndleddet', 'knæet', 'anklen'], L = c.melange(L0), at = Object.fromEntries(L.map((x, i) => [x, 'ABCDEF'[i]]));
      const billede = { ...c.grand(lv === 3 ? 'Se på tegningen.' : 'Rør ved leddene på dig selv. Find dem så på tegningen.', 'krop', [440, 240], () => D.krop(at), { min: [214, 184, 148][lv - 1], max: lv === 1 ? 300 : 236 }), plain: true };
      const ben = [['1:osCrane', 'kraniet', '', 'beskytter hjernen'], ['1:osCotes', 'ribbenene', '', 'beskytter hjerte og lunger'], ['1:osColonne', 'rygsøjlen', '', 'holder kroppen oprejst'], ['1:osFemur', 'lårbenet', '', 'bærer dig, når du står']];
      const bog = (o) => c.lettres('Hvilket bogstav står ved leddet? Skriv.', L0.slice().sort().map((t) => [t, at[t]]), o);
      if (lv === 1) return [billede, bog({ min: 44, max: 54 }), c.vf('Rigtigt eller forkert? Sæt ring om.', ['Armen bøjer i albuen.', 'Benet bøjer i knæet.', 'Foden bevæger sig i anklen.', 'Hovedet drejer på halsen.'], ['Armen bøjer i knæet.', 'Benet bøjer i albuen.', 'Hovedet drejer i anklen.', 'Låret bøjer midt på.'], 3, { min: 44, max: 60 })];
      if (lv === 2) return [billede, bog({ cols: 3, min: 42 }), c.relie('Hvad gør knoglen? Træk streger.', ben, 4, { lw: 240, rw: 340, min: 50, max: 62 })];
      return [billede, c.mots('Hvilket led står ved bogstavet? Skriv navnet.', 'ABCDEF'.split('').map((l, i) => ['', l, L[i]]), 6, { cols: 2, min: 44, max: 50, fixe: true }), c.vf('Beskytter knoglen, eller bærer den? Sæt ring om.', [['1:osCrane', 'kraniet'], ['1:osCotes', 'ribbenene']], [['1:osTibia', 'skinnebenet'], ['1:osFemur', 'lårbenet']], 3, { labels: ['beskytter', 'bærer'], min: 38, max: 50 })];
    } });

  P.push({ id: 'G1-972', per: 1, title: 'Sødt, salt, surt eller bittert? Smagsprøver', but: 'Kende fire smage og opdage, at vi kan lide forskellig mad.',
    ins: ['Smag. Hvordan smager det? Sæt kryds. Tegn det, du bedst kunne lide.', 'Hvordan smager det? Sæt kryds. Rigtigt eller forkert? Sæt ring om.', 'Smag, og sæt kryds. Rigtigt eller forkert? Sæt ring om. Spørg, og skriv.'],
    how: 'Skær små stykker, og stil dem frem på bordene. Smag på én ting ad gangen, og drik lidt vand imellem. Barnet sætter kryds ved det, det selv smager. »Jeg er i tvivl« er også et godt svar.',
    know: 'Tungen kan smage fem grundsmage: sødt, surt, salt, bittert og umami. To børn kan godt smage det samme på hver sin måde. Man skal ofte smage på ny mad mange gange, før man kan lide den.',
    safe: 'Spørg hjemmene om allergi først. Ingen skal smage eller synke noget: Man må også nøjes med at lugte og se. Skær maden i små stykker.',
    lv: (lv, c) => {
      const M = [['fruits/apple', 'æble'], ['fruits/lemon', 'citron'], ['fruits/strawberry', 'jordbær'], ['su/kakaopulver', 'kakao uden sukker'], ['fruits/grapefruit', 'grapefrugt'], ['fruits/banana', 'banan'], ['!suolakurkku', 'syltet agurk']], k = lv === 1 ? 3 : 4, L = c.prends(M, k - 1);
      L.splice((c.no + lv) % k, 0, ['w:chips', 'chips']); // something salt on every sheet: the title and a column ask for it
      const ark = c.ark(lv === 1 ? 'Hvordan smager det? Sæt kryds.' : 'Hvordan smager det? Kan du lide det? Sæt kryds.', L, ['sødt', 'salt', 'surt', 'bittert'].concat(lv === 1 ? [] : [['w:hallermedW', 'godt'], ['w:hallerinteW', 'ikke godt']]), { colW: lv === 1 ? 88 : 76, min: 54, max: 78, key: 'elevens egne krydser; to børn kan smage det samme på hver sin måde' });
      const vf = [['Vi kan godt lide forskellig mad.', 'Citron smager surt.', 'Tungen kan smage.', 'Man kan vænne sig til ny mad.'], ['Banan smager salt.', 'Alle børn kan lide det samme.', 'Sukker smager surt.', 'Tænderne kan smage.']];
      if (lv === 1) return [ark, c.dessine('Tegn det, du bedst kunne lide.', '', { min: 170, max: 320 })];
      if (lv === 2) return [ark, c.vf('Rigtigt eller forkert? Sæt ring om.', vf[0], vf[1], 4, { min: 42, max: 56 })];
      return [ark, c.vf('Rigtigt eller forkert? Sæt ring om.', vf[0], vf[1], 3, { min: 42, max: 48 }), c.ecris('Spørg en ven. Hvad kan I begge to lide? Skriv.', 1, 'Vi kan begge to lide')];
    } });

  P.push({ id: 'G1-162', per: 2, title: 'Vejret gennem året i Danmark', but: 'Fortælle om vejret i de fire årstider og læse grader.',
    ins: ['Hvad passer til årstiden? Træk streger. Tegn vejret i dag.', 'Hvad passer til årstiden? Træk streger. Læs graderne, og sæt kryds.', 'Læs graderne, og sæt kryds. Skriv om vejret.'],
    how: 'Hæng et termometer uden for vinduet i skyggen. Læs graderne hver dag på samme tid, og skriv dem i vejrkalenderen. Tal om, hvilket tøj der passer til vejret.',
    know: 'Tallene er DMI’s gennemsnit for hele landet i årene 1991 til 2020, rundet af. Januar og februar er de koldeste måneder, og juli og august er de varmeste. Det regner i alle årets måneder. Der kan komme frost og lidt sne om vinteren, men mange vinterdage er bare våde og grå.',
    lv: (lv, c) => {
      const SAET = [[['!snovaer', 'frost og måske lidt sne'], ['g:bogblad', 'nye, lysegrønne blade'], ['o:termvarm', 'årets varmeste dage'], ['!lovvind', 'blæst og faldende blade']], [['o:stjarnor', 'mørkt, når skolen begynder'], ['around the house/watering_can', 'jeg sår frø i haven'], ['clothing/swimsuit', 'jeg bader ved stranden'], ['around the house/rake', 'jeg river blade sammen']], [['', 'Bøgen har ingen blade.'], ['', 'Bøgens første blade folder sig ud.'], ['', 'Bøgens blade er store og mørkegrønne.'], ['', 'Bøgens blade bliver gule og falder.']], [['', 'januar: omkring 2 grader'], ['', 'april: omkring 7 grader'], ['', 'juli: omkring 17 grader'], ['', 'oktober: omkring 9 grader']], [['su/julehjerte', 'Vi klipper julehjerter.'], ['easter/egg', 'Vi maler påskeæg.'], ['su/sankthans-baal', 'Vi ser på sankthansbålet.'], ['su/kastanie', 'Vi samler kastanjer.']]][(c.no + lv - 2) % 5];
      const R4 = [['6:hiver', 'vinter'], ['6:printemps', 'forår'], ['6:ete', 'sommer'], ['6:automne', 'efterår']].map((x, i) => [...x, ...SAET[i]]);
      const G = [[['januar', 2], ['april', 7], ['juli', 17], ['oktober', 9]], [['december', 3], ['maj', 11], ['august', 17], ['november', 6]], [['februar', 2], ['marts', 3], ['juni', 15], ['september', 14]], [['november', 6], ['januar', 2], ['april', 7], ['august', 17]], [['oktober', 9], ['december', 3], ['maj', 11], ['juli', 17]]][(c.no - 1) % 5], i_ = (x) => 'i ' + x, N = G.map((g) => g[0]);
      const kold = G.reduce((a, b) => (b[1] < a[1] ? b : a)), varm = G.reduce((a, b) => (b[1] > a[1] ? b : a)), mel = G.find((g) => g[1] > 5 && g !== varm);
      const raek = { ...c.grand('Så varmt er der i gennemsnit i fire måneder.', 'grader', [660, 182], () => D.maaneder(G), { min: 171, max: 210, words: [G.join()] }), plain: true };
      const QQ = [['Hvornår er der koldest?', i_(kold[0]), N.filter((x) => x !== kold[0]).slice(0, 2).map(i_)], ['Hvornår er der varmest?', i_(varm[0]), N.filter((x) => x !== varm[0]).slice(1, 3).map(i_)], [`Hvilken måned har ${mel[1]} grader?`, mel[0], N.filter((x) => x !== mel[0]).slice(0, 2)]];
      const sp = (L) => K.ask('Se på graderne. Sæt kryds.', L.map(([q, a, w], i) => { const o = w.slice(), r = (c.no + i) % 3; o.splice(r, 0, a); return { q, o, r }; }));
      if (lv === 1) return [c.relie('Hvad passer til årstiden? Træk streger.', R4, 4, { min: 72, max: 96, lw: 246, rw: 330 }), c.dessine('Tegn vejret i dag. Tegn også dit tøj.', '', { min: 170, max: 300 })];
      if (lv === 2) return [c.relie('Hvad passer til årstiden? Træk streger.', R4, 4, { min: 60, max: 74, lw: 236, rw: 340 }), raek, sp([QQ[(c.no - 1) % 3]])];
      return [raek, sp([QQ[c.no % 3], QQ[(c.no + 1) % 3]]), c.ecris('Hvilken årstid kan du bedst lide? Hvordan er vejret da?', 2, 'Jeg kan bedst lide'), c.ecris('Hvor mange grader er der ude i dag?', 1, 'I dag er der')];
    } });

  P.push({ id: 'G1-073', per: 2, title: 'Vi måler: i klassen og i skolegården', but: 'Læse et termometer hver dag på samme tid og sammenligne tallene.',
    ins: ['Farv op til tallet. Hvor er der varmest? Sæt kryds. Sæt ring om.', 'Læs tabellen, og sæt kryds. Mål selv, og skriv graderne.', 'Mål tre steder, og skriv graderne. Sæt kryds. Forklar forskellen.'],
    how: 'Vælg et fast tidspunkt og to steder: i klassen og ude i skyggen. Vent nogle minutter, til søjlen står stille. Læs med øjet lige ud for søjlens top.',
    know: 'Vi måler i grader celsius, som skrives °C. Man kan kun sammenligne tal, der er målt på samme måde. I solen viser termometret mere end i skyggen. Luftens temperatur måles i skygge.',
    safe: 'En voksen hænger termometret op ude og tager det ned igen.',
    lv: (lv, c) => {
      const kl = c.un([20, 19, 21, 20, 22]), ude = c.un([8, 5, 11, 3, 7]);
      if (lv === 1) return [{ ...c.grand('Farv søjlen rød op til tallet.', 'termofarv', [660, 240], () => D.termo([['i klassen', kl], ['i skolegården', ude]], 'farv'), { min: 200, max: 232, words: [kl, ude], key: `i klassen farves op til ${kl}, i skolegården op til ${ude}` }) }, c.q('Se på de to termometre. Sæt kryds.', [['Hvor er der varmest?', 'i klassen', ['i skolegården']], ['Hvor er der koldest?', 'i skolegården', ['i klassen']]], 1, { min: 66 }), c.vf('Er det en god måde at måle på? Sæt ring om.', ['Jeg venter, til søjlen står stille.', 'Jeg måler hver dag på samme tid.', 'Jeg læser med øjet lige ud for søjlen.', 'Jeg skriver tallet ned.'], ['Jeg holder om kuglen med hånden.', 'Jeg læser med det samme uden at vente.', 'Jeg ryster termometret først.', 'Jeg måler oppe på radiatoren.'], 3, { labels: ['ja', 'nej'], min: 44, max: 56 })];
      const U = ['mandag', 'tirsdag', 'onsdag', 'torsdag', 'fredag'], T = c.un([[7, 4, 2, 5, 9], [6, 8, 11, 12, 9], [10, 8, 7, 5, 6], [9, 12, 14, 13, 8], [3, 5, 8, 6, 7]]), hi = U[T.indexOf(Math.max(...T))], lo = U[T.indexOf(Math.min(...T))], andre = (x, k) => { const o = U.filter((d) => d !== x); return [o[(c.no + k) % 4], o[(c.no + k + 2) % 4]]; };
      if (lv === 2) { const i = (c.no * 2) % 5, o = T.filter((_, j) => j !== i), QQ = [['Hvilken dag var den varmeste?', hi, andre(hi, 0)], ['Hvilken dag var den koldeste?', lo, andre(lo, 1)], [`Hvor mange grader var der ${U[i]}?`, T[i] + ' °C', [o[0] + ' °C', o[2] + ' °C']]].filter((_, j) => j !== c.no % 3);
        return [c.art('I skolegården kl. 10. Læs tabellen.', () => D.tabel(['grader (°C)'], U, [T]), { min: 78, words: [T.join()] }), K.ask('Sæt kryds.', QQ.map(([q, a, w], j) => { const x = w.slice(), r = (c.no + j) % 3; x.splice(r, 0, a); return { q, o: x, r }; })), c.art('Vores egen uge. Mål på samme tid hver dag, og skriv °C.', (px) => D.tabel(['i klassen', 'ude'], U, null, px), { min: 134, max: 210, key: 'klassens egne målinger' })]; }
      const q = [['I solen viser termometret 24 °C. Hvad viser det i skyggen lige ved siden af?', 'mindre end 24 °C', ['mere end 24 °C', 'altid 0 °C']], ['Hvordan kan jeg sammenligne to dage?', 'Jeg måler på samme tid.', ['Jeg måler, når jeg husker det.', 'Jeg måler et nyt sted hver dag.']], ['Søjlen stiger stadig. Hvad gør du?', 'Jeg venter, før jeg læser.', ['Jeg læser med det samme.', 'Jeg trykker på kuglen.']], ['Hvor måler man luftens temperatur?', 'i skyggen', ['på radiatoren', 'i hånden']], ['Hvad skriver man efter tallet?', '°C', ['kg', 'cm']]];
      return [c.art('Mål tre steder på den samme dag og på samme tid.', (px) => D.tabel(['i solen', 'i skyggen', 'i klassen'], ['klokken', 'grader'], null, px), { min: 184, max: 270, key: 'klassens egne målinger' }), c.q('Hvad er rigtigt? Sæt kryds.', [q[(c.no - 1) % 5]], 1, { stack: true, max: 190 }), c.ecris('Hvor var der varmest? Hvorfor, tror du?', 2, 'Der var varmest')];
    } });

  const TIM = { januar: 7, februar: 9, marts: 11, april: 13, maj: 15, juni: 17, august: 16, september: 14, oktober: 12, november: 9, december: 7 };
  P.push({ id: 'G1-637', replaces: true, per: 2, title: 'Hvor lang er dagen?', but: 'Sammenligne, hvor mange timer solen er oppe hen over året.',
    ins: ['Gul: Solen er oppe. Blå: Solen er nede. Sæt kryds. Tegn.', 'Farv de timer gule, hvor solen er oppe. Sæt kryds.', 'Farv timerne gule. Hvordan ændrer dagen sig? Sæt kryds. Skriv.'],
    how: 'Én firkant er én time, og et døgn har 24 timer. På niveau 2 og 3 farver børnene firkanterne fra venstre, og derefter sammenligner I rækkerne. Find solens tider for jeres egen by, og tegn en række mere på tavlen.',
    know: 'Tallene gælder for København den første dag i måneden og er rundet af til hele timer. Årets korteste dag er omkring den 21. december med cirka 7 timers dagslys. Den længste er omkring den 21. juni med cirka 17 og en halv time. I Skagen er vinterdagen endnu kortere end i Gedser.',
    lv: (lv, c) => {
      const M = [['september', 'december', 'marts', 'juni'], ['oktober', 'december', 'april', 'juni'], ['november', 'december', 'maj', 'juni'], ['august', 'december', 'februar', 'juni'], ['oktober', 'december', 'marts', 'juni']][(c.no - 1) % 5], m = c.melange(lv === 1 ? M.slice(1) : M), i_ = (x) => 'i ' + x, kort = m.reduce((a, b) => (TIM[b] < TIM[a] ? b : a)), lang = m.reduce((a, b) => (TIM[b] > TIM[a] ? b : a));
      const sp = (L) => K.ask('Se på rækkerne. Sæt kryds.', L.map(([q, a, w], i) => { const o = w.slice(0, 2), r = (c.no + i) % 3; o.splice(r, 0, a); return { q, o, r }; }), {});
      const Q1 = ['Hvornår er dagen kortest?', i_(kort), m.filter((x) => x !== kort).map(i_)], Q2 = ['Hvornår er dagen længst?', i_(lang), m.filter((x) => x !== lang).map(i_)];
      if (lv === 1) return [{ ...c.art('Så længe er solen oppe i København. Gul: Solen er oppe. Blå: Solen er nede.', (px) => D.lysbaand(m.map((x) => [x, TIM[x]]), true, px), { min: 170, max: 200, words: [m.join()] }), plain: true }, sp([Q1, Q2]), c.dessine('Hvad laver du ude, når solen skinner? Tegn.', '', { min: 160, max: 250 })];
      if (lv === 2) return [c.art('Så længe er solen oppe i København. Farv de timer gule.', (px) => D.lysbaand(m.map((x) => [x, TIM[x]]), false, px), { min: 220, max: 260, words: [m.join()], key: m.map((x) => `${x}: ${TIM[x]} firkanter`).join(' · ') }), sp([Q1, Q2, ['Hvor mange timer er der i et helt døgn?', '24 timer', ['12 timer', '20 timer']]])];
      const F = [['januar', 'marts', 'maj', 'juni'], ['august', 'september', 'oktober', 'november'], ['februar', 'marts', 'april', 'maj'], ['juni', 'august', 'oktober', 'december'], ['december', 'februar', 'april', 'juni']][(c.no - 1) % 5], op = TIM[F[3]] > TIM[F[0]], d1 = TIM[F[1]] - TIM[F[0]], st = op ? 'længere' : 'kortere';
      return [c.art('Så længe er solen oppe i København. Farv de timer gule.', (px) => D.lysbaand(F.map((x) => [x, TIM[x]]), false, px), { min: 210, max: 250, words: [F.join()], key: F.map((x) => `${x}: ${TIM[x]} firkanter`).join(' · ') }), sp([[`Hvad sker der med dagen fra ${F[0]} til ${F[3]}?`, `Den bliver ${st}.`, [`Den bliver ${op ? 'kortere' : 'længere'}.`, 'Den er lige lang hele tiden.']], c.no % 2 ? [`Hvor mange timers forskel er der på ${F[0]} og ${F[1]}?`, `${Math.abs(d1)} ${Math.abs(d1) === 1 ? 'time' : 'timer'}`, [`${Math.abs(d1) + 3} timer`, `${Math.abs(d1) + 6} timer`]] : ['Hvornår er årets korteste dag?', 'i december', ['i juni', 'i marts']]]), c.ecris('Hvad kan du godt lide at lave, når det er mørkt?', 1, 'Når det er mørkt,')];
    } });

  P.push({ id: 'G1-636', replaces: true, per: 2, title: 'Himlen om dagen og om natten', but: 'Fortælle, hvad man kan se på himlen om dagen og om natten.',
    ins: ['Hvornår kan du bedst se det? Sæt kryds. Tegn himlen dag og nat.', 'Tegn himlen dag og nat. Rigtigt eller forkert? Sæt ring om.', 'Rigtigt eller forkert? Sæt ring om. Tegn nattehimlen. Skriv om den.'],
    how: 'Se på himlen om morgenen i december: Det er tit mørkt endnu, når børnene går hjemmefra. Led også efter månen om dagen. Spørg, hvem der har set Karlsvognen.',
    know: 'Solen er en stjerne. De andre stjerner er der også om dagen, men solen lyser så kraftigt, at vi ikke kan se dem. Månen får sit lys fra solen, og man kan nogle gange se den om dagen. Karlsvognen består af syv klare stjerner.',
    safe: 'Man må aldrig kigge direkte på solen, heller ikke med solbriller.',
    lv: (lv, c) => {
      const nat = [['w:stjarnorna', 'stjernerne'], ['w:stjarnfall', 'et stjerneskud'], ['w:karlavagnen', 'Karlsvognen']], dag = [['w:dagsol', 'solen'], ['w:regnbage', 'en regnbue'], ['w:blahimmel', 'den blå himmel']];
      const ja = ['Solen er en stjerne.', 'Man kan nogle gange se månen om dagen.', 'Solen er meget større end jorden.', 'Stjernerne er der også om dagen.', 'Månen er mindre end solen.'], nej = ['Karlsvognen er en planet.', 'Månen er en stjerne.', 'Stjernerne slukkes om morgenen.', 'Månen laver selv sit lys.', 'Et stjerneskud ses bedst midt på dagen.'];
      const to = (h, a, b) => c.dessine(h, ['om dagen', 'om natten'], { min: a, max: b });
      if (lv === 1) return [c.tri('Hvornår kan du bedst se det? Sæt kryds.', [['o:sol', 'om dagen'], ['o:stjarnor', 'om natten']], [dag, nat], 4, { min: 62, max: 82 }), to('Tegn himlen.', 180, 300)];
      if (lv === 2) return [to('Tegn himlen.', 170, 280), c.vf('Rigtigt eller forkert? Sæt ring om.', ja, nej, 5, { min: 44, max: 56 })];
      return [c.vf('Rigtigt eller forkert? Sæt ring om.', ja.slice(2).concat('Karlsvognen består af syv klare stjerner.'), nej.slice(2).concat('Karlsvognen ses bedst midt på dagen.'), 5, { min: 42, max: 50 }), c.dessine(c.un(['Tegn nattehimlen med Karlsvognen.', 'Tegn nattehimlen med månen, som den ser ud i dag.', 'Tegn nattehimlen med et stjerneskud.', 'Tegn nattehimlen over dit hus.', 'Tegn nattehimlen med måne og stjerner.']), '', { min: 130, max: 230 }), c.ecris('Hvad kan du se på himlen, når det er mørkt? Skriv.', 2, 'Når det er mørkt, kan jeg se')];
    } });

  return P;
};
