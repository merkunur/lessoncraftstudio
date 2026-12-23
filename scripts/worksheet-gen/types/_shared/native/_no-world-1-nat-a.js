/**
 * _no-world-1-nat-a.js: 1. trinn, naturfag and mat og helse, August to January: høst i naturen, kroppen og sansene, matpakka og
 * skolemåltidet.
 */
'use strict';
const D = require('./_no-world-1-art.js');
module.exports = (K) => {
  const P = [];

  /* ================= høst i naturen */
  P.push({ id: 'G1-754', per: 1, title: 'Løvtre og bartre: rot, stamme og krone', but: 'Peke på delene av et tre og skille løvtre fra bartre.',
    ins: ['Se på trærne. Skriv bokstaven til hver del. Løvtre eller bartre? Kryss av.', 'Skriv bokstaven til hver del. Hva gjør delen? Trekk strek.', 'Skriv ordet til hver bokstav. Sant eller usant? Kryss av. Tegn et tre.'],
    how: 'Gå ut til et tre først. Kjenn på stammen, følg en grein med øynene og let etter røtter i bakken. Finn både blader og bar.',
    know: 'Løvtrær har blader som faller av om høsten. Bartrær har nåler. Grana og furua er grønne hele året. Bjørka har hvit bark, som kalles never.',
    lv: (lv, c) => {
      const PA = ['krona', 'stammen', 'en grein', 'røttene'], L = c.melange(PA), at = Object.fromEntries(L.map((x, i) => [x, 'ABCD'[i]]));
      const bilde = { ...c.grand('Bjørka er et løvtre. Grana er et bartre.', 'traer', [440, 250], () => D.traer(at), { min: [182, 176, 146][lv - 1], max: 262 }), plain: true };
      const lov = [['su/bjorklov', 'blad fra bjørk'], ['su/ronnlov', 'blad fra rogn'], ['su/eichenblatt', 'blad fra eik'], ['1:feuilleErable', 'blad fra lønn']], bar = [['su/fichtenzweig', 'kvist fra gran'], ['su/tallkvist', 'kvist fra furu'], ['su/grankotte', 'kongle fra gran'], ['w:tallkotte', 'kongle fra furu']];
      const gjor = [['', 'røttene', '', 'suger opp vann fra jorda'], ['', 'stammen', '', 'holder treet oppe'], ['', 'bladene', '', 'fanger lyset fra sola'], ['', 'barken', '', 'verner treet, som en jakke']];
      const kol = [['su/bjork', 'løvtre'], ['su/tanne', 'bartre']];
      if (lv === 1) return [bilde, c.lettres('Hvilken bokstav er det? Skriv.', PA.map((t) => [t, at[t]]), { min: 44, max: 54 }), c.tri('Løvtre eller bartre? Kryss av.', kol, [lov, bar], 3, { min: 56, max: 72 })];
      if (lv === 2) return [bilde, c.lettres('Hvilken bokstav er det? Skriv.', PA.map((t) => [t, at[t]]), { min: 44, max: 50 }), c.relie('Hva gjør delen? Trekk strek.', gjor, 4, { min: 46, max: 60, lw: 220, rw: 350 })];
      return [bilde, c.mots('Skriv ordet til bokstaven.', 'ABCD'.split('').map((l, i) => ['', l, L[i].replace(/^en /, '')]), 4, { cols: 2, min: 44, fixe: true }), c.vf('Sant eller usant? Kryss av.', ['Røttene er nede i jorda.', 'Bjørka mister bladene om høsten.', 'Grana har nåler hele året.', 'Greinene vokser ut fra stammen.'], ['Røttene er øverst på treet.', 'Grana mister alle nålene om høsten.', 'Bjørka har nåler.', 'Stammen vokser ut fra et blad.'], 3, { min: 42 }), c.dessine('Tegn et tre du kjenner. Tegn røttene også.', '', { min: 80, max: 200 })];
    } });

  const TRE = [['su/bjorkhange', 'raklene', 'su/bjorklov', 'bjørk', 'bjørka'], ['su/ronnbar', 'bærene', 'su/ronnlov', 'rogn', 'rogna'], ['su/ahornfrucht', 'nesene', '1:feuilleErable', 'lønn', 'lønna'], ['1:gland', 'eikenøtta', 'su/eichenblatt', 'eik', 'eika'], ['su/grankotte', 'den lange kongla', 'su/fichtenzweig', 'gran', 'grana'], ['w:tallkotte', 'den lille, runde kongla', 'su/tallkvist', 'furu', 'furua']];
  P.push({ id: 'G1-764', per: 1, title: 'Hvilket tre er det? Blader, frø og kongler', but: 'Kjenne igjen vanlige norske trær på blad, frø og kongle.',
    ins: ['Hvilket blad eller hvilken kvist hører til? Trekk strek. Lim inn eller tegn.', 'Hva hører til samme tre? Trekk strek. Hvilket tre er det? Kryss av.', 'Hvilket tre er det fra? Skriv. Les og kryss av. Tegn ditt eget blad.'],
    how: 'Samle blader, frø og kongler som ligger på bakken. Legg dem ved siden av bildene: Se på formen, kanten og størrelsen. Si navnene sammen.',
    know: 'Lønna har frø med vinger. De snurrer når de faller, og mange barn kaller dem neser. Frøene til grana og bjørka har også vinger, men de er mye mindre. Grankongla er lang, furukongla er liten og rund. Furunålene sitter to og to, grannålene en og en.',
    safe: 'Vi smaker ikke på bær eller frø vi finner ute.',
    lv: (lv, c) => {
      const R = TRE.map(([a, b, d, e]) => [a, b, d, '', b, (/gran|furu/.test(e) ? 'kvisten fra ' : 'bladet fra ') + e]);
      const q = [['Barken min er hvit.', 'bjørka', ['furua', 'grana']], ['Frøet mitt snurrer som en propell.', 'lønna', ['eika', 'rogna']], ['Bærene mine er røde. Fuglene liker dem.', 'rogna', ['furua', 'bjørka']], ['Nålene mine sitter to og to.', 'furua', ['grana', 'rogna']], ['Kongla mi er lang og henger ned.', 'grana', ['rogna', 'lønna']], ['Nøttene mine har en liten hatt.', 'eika', ['rogna', 'bjørka']]];
      if (lv === 1) return [c.relie('Hvilket blad eller hvilken kvist hører til? Trekk strek.', R.slice(0, 5), 3, { min: 74, max: 104 }), c.dessine('Lim inn eller tegn et blad du har funnet.', '', { min: 190, max: 320 })];
      if (lv === 2) return [c.relie('Hva hører til samme tre? Trekk strek.', R, 5, { min: 58, max: 76 }), c.q('Hvilket tre er jeg? Kryss av.', q, 2)];
      return [c.mots('Hvilket tre er det fra? Skriv.', TRE.map((b) => [b[2], '', b[3]]), 4, { cols: 2, min: 58 }), c.q('Hvilket tre er jeg? Les og kryss av.', q, 1), c.dessine('Tegn bladet ditt.', '', { min: 100, max: 180 }), c.ecris('Hvordan ser bladet ut? Skriv om formen eller fargen.', 2, 'Bladet mitt er')];
    } });

  P.push({ id: 'G1-769', per: 1, title: 'Sopp: vi ser, men smaker ikke', but: 'Kjenne delene av en sopp og være trygg når vi finner sopp.',
    ins: ['Skriv bokstaven til hver del. Er det lurt? Kryss av.', 'Skriv bokstaven til hver del. Hva gjør du? Kryss av.', 'Skriv ordet til bokstaven. Sant eller usant? Kryss av. Skriv et godt råd.'],
    how: 'Se under hatten med et lite speil. Da ser dere skivene uten å plukke soppen. Inne kan dere bruke sjampinjong fra butikken.',
    know: 'En sopp er verken plante eller dyr. Under jorda lever lange, tynne tråder. Det vi ser, er frukten. Soppen bryter ned gamle blader og gammel ved. Noen sopper har rør i stedet for skiver.',
    safe: 'Noen sopper er svært giftige og ligner på matsopp. Har et barn smakt på en ukjent sopp: Ring Giftinformasjonen, 22 59 13 00, hele døgnet. Er barnet alvorlig sykt: Ring 113. Ta vare på resten av soppen.',
    lv: (lv, c) => {
      const PA = lv === 1 ? ['hatten', 'stilken', 'skivene'] : ['hatten', 'stilken', 'skivene', 'trådene i jorda'], L = c.melange(PA), at = Object.fromEntries(L.map((x, i) => [x, 'ABCD'[i]]));
      const bilde = { ...c.grand('Se på soppen.', 'sopp', [440, 240], () => D.sopp(at), { min: [200, 170, 164][lv - 1], max: 250 }), plain: true };
      const ja = [['P:svampvisa', 'Vi viser soppen til en voksen.'], ['k:tvatta', 'Vi vasker hendene etter turen.'], ['o:lupp', 'Vi ser på soppen med lupe.'], ['!sopptegning', 'Vi tegner soppen.']], nei = [['!fluesopp', 'Vi smaker på soppen.'], ['su/kantarell', 'Vi spiser en sopp vi fant.'], ['animals/dog', 'Vi gir soppen til hunden.'], ['su/karljohan', 'Vi putter soppen i munnen.']];
      const q = [['Lillebror putter en sopp i munnen. Hva gjør du?', 'Jeg roper på en voksen med en gang.', ['Jeg ser hva som skjer.', 'Jeg gir ham vann og sier ingenting.']], ['Du finner en rød sopp med hvite prikker. Hva gjør du?', 'Jeg ser og tegner.', ['Jeg tar en liten bit.', 'Jeg tar den med i matboksen.']], ['Hva vil en voksen vite når et barn har spist sopp?', 'hvordan soppen ser ut', ['hvor mange trær det er i skogen', 'hva barnet har på seg']]];
      const sant = ['Noen sopper er giftige.', 'Hatten er øverst på soppen.', 'Soppen har tråder i jorda.', 'Vi spør en voksen om sopp.'], usant = ['Alle sopper kan spises.', 'Hatten er nederst på soppen.', 'En sopp er et dyr.', 'Vi må smake for å vite om en sopp er giftig.'];
      if (lv === 1) return [bilde, c.lettres('Hvilken bokstav er det? Skriv.', PA.map((t) => [t, at[t]]), { cols: 3, min: 46, max: 56 }), c.vf('Er det lurt? Kryss av.', ja, nei, 3, { labels: ['ja', 'nei'], min: 58, max: 76 })];
      if (lv === 2) return [bilde, c.lettres('Hvilken bokstav er det? Skriv.', PA.map((t) => [t, at[t]]), { min: 44, max: 50 }), c.q('Hva gjør du? Kryss av.', q, 2, { stack: true })];
      return [bilde, c.mots('Skriv ordet til bokstaven. Ord: hatten, stilken, skivene, trådene.', 'ABCD'.split('').map((l, i) => ['', l, L[i].split(' ')[0]]), 4, { cols: 2, min: 48, fixe: true, nobank: true }), c.vf('Sant eller usant? Kryss av.', sant, usant, 3, { min: 42, max: 50 }), c.ecris('Skriv et godt råd om sopp til en venn.', 2, 'Husk at')];
    } });

  P.push({ id: 'G1-753', per: 1, title: 'Dyrene om vinteren: hvem sover?', but: 'Fortelle hvordan norske dyr klarer seg gjennom vinteren.',
    ins: ['Sover dyret, eller er det våkent om vinteren? Kryss av. Tegn.', 'Sover dyret, eller er det våkent? Kryss av. Hva gjør dyret? Trekk strek.', 'Hvem er det? Skriv. Sant eller usant? Kryss av. Skriv om et dyr.'],
    how: 'Lek dyrene: Bjørnen kryper inn i hiet, ekornet henter nøtter, elgen gnager på en kvist. La barna gjette hvem det er.',
    know: 'Piggsvin og flaggermus ligger i dvale: Kroppen blir kald, og hjertet slår sakte. Bjørnen og grevlingen sover lettere og kan våkne. Ekornet er våkent og finner igjen mat det har gjemt. Noen steder på Vestlandet, særlig på Jæren, blir haren gråblå om vinteren, ikke hvit.',
    safe: 'Ser dere et piggsvin eller et hi, lar dere dyret være i fred.',
    lv: (lv, c) => {
      const sov = [['su/bjorn-sover', 'bjørnen'], ['forest creatures/hedgehog', 'piggsvinet'], ['animals/bat', 'flaggermusa'], ['forest creatures/badger', 'grevlingen']], vak = [['animals/moose', 'elgen'], ['animals/fox', 'reven'], ['3:vithare', 'haren'], ['su/ekorre', 'ekornet'], ['su/gaupe', 'gaupa'], ['3:ripa', 'rypa']];
      const gjor = [['3:vithare', 'haren', '', 'får hvit pels'], ['su/ekorre', 'ekornet', '', 'spiser frø det har gjemt'], ['su/bjorn-sover', 'bjørnen', '', 'sover i hiet'], ['animals/moose', 'elgen', '', 'spiser kvister og bark'], ['animals/bat', 'flaggermusa', '', 'henger stille i en hule'], ['forest creatures/hedgehog', 'piggsvinet', '', 'ligger rullet sammen under løv']];
      const hvem = [['3:vithare', 'Pelsen er hvit nå:', 'hare'], ['su/bjorn-sover', 'Den sover i hiet:', 'bjørn'], ['animals/moose', 'Den spiser kvister:', 'elg'], ['animals/fox', 'Den jakter i snøen:', 'rev'], ['su/ekorre', 'Den har gjemt frø:', 'ekorn']];
      const sant = ['Haren har hvit pels om vinteren.', 'Bjørnen sover i et hi.', 'Elgen er ute hele vinteren.', 'Ekornet gjemmer mat om høsten.'], usant = ['Elgen sover i et hi.', 'Piggsvinet leker i snøen hele vinteren.', 'Reven flyr til varmere land.', 'Ekornet sover fra oktober til mai.'];
      if (lv === 1) return [c.tri('Sover det, eller er det våkent om vinteren? Kryss av.', [['o:manen', 'sover'], ['o:sol', 'er våkent']], [sov, vak], 5, { min: 60, max: 78 }), c.dessine('Tegn et dyr i snøen.', '', { min: 140, max: 260 })];
      if (lv === 2) return [c.tri('Sover det, eller er det våkent om vinteren? Kryss av.', ['sover', 'er våkent'], [sov, vak], 4, { min: 56, max: 66 }), c.relie('Hva gjør dyret om vinteren? Trekk strek.', gjor, 4, { min: 56, max: 72, lw: 240, rw: 340 })];
      return [c.mots('Hvem er det? Skriv.', hvem, 3, { min: 60, max: 74 }), c.vf('Sant eller usant? Kryss av.', sant, usant, 4, { min: 42, max: 52 }), c.ecris('Velg et dyr. Hva gjør det om vinteren?', 2, 'Om vinteren')];
    } });

  P.push({ id: 'G1-952', per: 1, title: 'Trekkfugler og fugler som blir her', but: 'Skille mellom fugler som flyr sørover, og fugler som blir her.',
    ins: ['Flyr fuglen sørover, eller blir den her? Kryss av. Tegn en fugl.', 'Flyr fuglen sørover, eller blir den her? Kryss av. Hvorfor? Kryss av.', 'Skriv navnet på fuglen. Hvorfor? Kryss av. Skriv om en fugl.'],
    how: 'Se etter fugler i skolegården en gang i uka og skriv ned hvem dere ser. Når forsvinner linerla? Hvem er her fortsatt når snøen kommer?',
    know: 'Trekkfugler flyr sørover om høsten fordi det blir lite insekter her. Skjæra, gråspurven og kjøttmeisen blir her hele året. Noen arter gjør begge deler: Noen svarttroster reiser, andre blir.',
    lv: (lv, c) => {
      const bort = [['P:svala', 'låvesvala'], ['P:gok', 'gjøken'], ['w:sadesarla', 'linerla'], ['su/kranich', 'trana']], her = [['w:talgoxe', 'kjøttmeisen'], ['P:blames', 'blåmeisen'], ['!skjaere', 'skjæra'], ['w:domherre', 'dompapen'], ['!graspurv', 'gråspurven']];
      const kol = [['!sorover', 'flyr sørover'], ['!snotre', 'blir her']];
      const q = [['Hvorfor flyr svala bort om høsten?', 'Den finner ikke insekter om vinteren.', ['Den vil bade i snøen.', 'Den er redd for mørket.']], ['Hva spiser kjøttmeisen om vinteren?', 'frø fra fuglebrettet', ['is og snø', 'mygg over vannet']], ['Når kommer linerla tilbake?', 'om våren', ['til jul', 'når det snør mest']], ['Hvem ser vi i hagen i januar?', 'skjæra', ['låvesvala', 'gjøken']]];
      const navn = [['!skjaere', '', 'skjære'], ['w:talgoxe', '', 'kjøttmeis'], ['w:domherre', '', 'dompap'], ['P:svala', '', 'svale'], ['P:gok', '', 'gjøk'], ['w:sadesarla', '', 'linerle']];
      if (lv === 1) return [c.tri('Hva gjør fuglen om vinteren? Kryss av.', kol, [bort, her], 5, { min: 60, max: 80 }), c.dessine('Tegn en fugl du har sett ved skolen.', '', { min: 140, max: 250 })];
      if (lv === 2) return [c.tri('Hva gjør fuglen om vinteren? Kryss av.', kol, [bort, her], 4, { min: 56, max: 66 }), c.q('Hva er riktig? Kryss av.', q, 2, { stack: true })];
      return [c.mots('Hvem er det? Skriv navnet på fuglen.', navn, 4, { cols: 2, min: 58, max: 74 }), c.q('Hva er riktig? Kryss av.', q, 2, { stack: true }), c.ecris('Skriv om en fugl. Flyr den bort, eller blir den her?', 2, 'Fuglen')];
    } });

  P.push({ id: 'G1-971', slug: 'i-wonder-i-try-i-tell', type: 'science-sort', point: '1:i-wonder-i-find-out', strand: 'Science', skillEn: 'Ask a question about something from nature, find out and tell how.', en: ['I Wonder, I Try, I Tell', 'Choose a thing and a question. Draw what you did.', 'Try it or ask? Check the box. Find a thing. Choose a question about it. Draw.', 'Write a question. Draw. Tick how you found out. Finish the sentence.'],
    per: 1, title: 'Jeg undrer meg, jeg prøver, jeg forteller', but: 'Stille et spørsmål om naturen, finne svar og fortelle hvordan.',
    ins: ['Velg en ting og et spørsmål. Kryss av. Tegn det du gjorde.', 'Prøve eller spørre? Kryss av. Finn en ting. Velg et spørsmål om den. Tegn.', 'Prøve eller spørre? Kryss av. Skriv et spørsmål. Tegn og fortell.'],
    how: 'Finn tingene i skolegården. Barna jobber to og to: Først gjetter de, så prøver de, og til slutt forteller de. Ha klar en balje med vann og en vekt.',
    know: 'Å undre seg, prøve og fortelle er det en forsker gjør. Det er like fint å finne ut at gjetningen var feil. Noen spørsmål kan vi prøve selv. Andre må vi spørre noen om eller lese om.',
    safe: 'Vi smaker ikke på det vi finner. Vask hendene etterpå.',
    lv: (lv, c) => {
      const T = [['w:tallkotte', 'en kongle'], ['!fjaer', 'en fjær'], ['w:sten', 'en stein'], ['su/bjorklov', 'et blad'], ['o:pinne', 'en pinne'], ['beach/seashell', 'et skjell']], S = [['!synker', 'Synker tingen?'], ['!vektskal', 'Er tingen tung?'], ['!ruller', 'Ruller tingen?'], ['o:lupp', 'Er tingen ru?'], ['!flyrbort', 'Blåser tingen bort?']];
      const H = [['body parts/eye', 'Jeg så.'], ['body parts/hand', 'Jeg prøvde.'], ['!spor', 'Jeg spurte.']];
      const pr = ['Flyter kongla?', 'Er steinen tyngre enn fjæra?', 'Ruller eikenøtta?', 'Synker pinnen?', 'Blåser bladet bort?'], sp = ['Når ble skolen bygd?', 'Hvem plantet treet?', 'Hva heter kongle på engelsk?', 'Hvem fant opp lupa?', 'Hva lekte bestemor med?'];
      const vis = c.liste('Hvordan fant du det ut? Kryss av.', H, { cols: 3, min: 62, max: 84 });
      if (lv === 1) return [c.choix('Velg en ting. Kryss av.', c.prends(T, 3), { cols: 3, max: 150 }), c.choix('Velg et spørsmål. Kryss av.', c.prends(S, 3), { cols: 3, max: 150 }), c.dessine('Tegn det du gjorde.', '', { min: 150, max: 300 }), vis];
      if (lv === 2) return [c.vf('Kan du prøve det selv, eller må du spørre noen? Kryss av.', pr, sp, 4, { labels: ['prøve', 'spørre'], min: 42, max: 52 }), c.choix('Finn en ting ute. Velg et spørsmål om den. Kryss av.', c.prends(S, 3), { cols: 3, max: 140 }), c.dessine('Tegn.', ['tingen min', 'det jeg gjorde'], { min: 130, max: 260 }), vis];
      return [c.vf('Kan du prøve det selv, eller må du spørre noen? Kryss av.', pr, sp, 3, { labels: ['prøve', 'spørre'], min: 42, max: 46 }), c.ecris(`Skriv et spørsmål om ${c.un(['en kongle', 'en stein', 'en fjær', 'et blad', 'en pinne'])}.`, 1, ''), c.dessine('Tegn det du gjorde.', '', { min: 116, max: 240 }), vis, c.ecris('Fortell det du fant ut.', 2, 'Jeg fant ut at')];
    } });

  /* ================= kroppen og sansene */
  P.push({ id: 'G1-770', per: 2, title: 'Sansestasjoner: lukte, smake, kjenne og lytte', but: 'Bruke sansene på fire stasjoner og fortelle hva vi merker.',
    ins: ['Hvilken stasjon passer? Trekk strek. Tegn én ting fra hver stasjon.', 'Trekk strek. Hvilken sans bruker du? Kryss av. Skriv hva du merket.', 'Skriv ordet som mangler. Hvilken sans? Kryss av. Skriv om en stasjon.'],
    how: 'Lag fire bord: lukteglass (kanel, kaffe, sitron, såpe), smaksbiter, en pose å kjenne i og ting som lager lyd. Bytt når du ringer med en bjelle.',
    know: 'Vi har fem sanser: syn, hørsel, lukt, smak og følesans. Nesa hjelper tunga: Hold for nesa og smak på eple, så smaker det nesten ingenting.',
    safe: 'Spør om allergier før dere smaker. Ingen må smake. Vi lukter aldri på flasker vi ikke kjenner.',
    lv: (lv, c) => {
      const R = [['body parts/nose', 'lukte', '!lukteglass', 'glass med kanel'], ['body parts/tongue', 'smake', '!eplebiter', 'biter av eple'], ['body parts/hand', 'kjenne', '!stoffpose', 'pose med ull'], ['body parts/ear', 'lytte', 'christmas/bell', 'en bjelle']];
      const q = [['Det dufter kaffe.', 'lukt', ['hørsel', 'følesans']], ['Ulla er myk.', 'følesans', ['smak', 'hørsel']], ['Sitronen er sur.', 'smak', ['hørsel', 'syn']], ['Bjella ringer.', 'hørsel', ['smak', 'lukt']], ['Såpa dufter godt.', 'lukt', ['smak', 'hørsel']], ['Steinen er kald.', 'følesans', ['hørsel', 'smak']]];
      const ord = [['body parts/nose', 'Jeg lukter med', 'nesa'], ['body parts/tongue', 'Jeg smaker med', 'tunga'], ['body parts/ear', 'Jeg hører med', 'ørene'], ['body parts/eye', 'Jeg ser med', 'øynene'], ['body parts/hand', 'Jeg kjenner med', 'fingrene']];
      const eget = c.mots('Skriv eller tegn hva du merket.', [['body parts/nose', 'Jeg luktet', ''], ['body parts/tongue', 'Jeg smakte', ''], ['body parts/hand', 'Jeg kjente', ''], ['body parts/ear', 'Jeg hørte', '']], 2, { nobank: true, min: 58, max: 72 }); eget.key = 'elevens egne svar';
      if (lv === 1) return [c.relie('Hvilken stasjon passer? Trekk strek.', R, 4, { min: 66, max: 88 }), c.dessine('Tegn én ting fra hver stasjon.', ['lukte', 'smake', 'kjenne', 'lytte'], { min: 170, max: 260 })];
      if (lv === 2) return [c.relie('Hvilken stasjon passer? Trekk strek.', R, 4, { min: 58, max: 64 }), c.q('Hvilken sans bruker du? Kryss av.', q, 2), eget];
      return [c.mots('Skriv ordet som mangler.', ord, 4, { min: 58, max: 66 }), c.q('Hvilken sans bruker du? Kryss av.', q, 2), c.ecris('Hvilken stasjon likte du best? Fortell.', 2, 'Jeg likte')];
    } });

  /* ================= matpakka og skolemåltidet */
  const GROV = [['2:brod', 'grovbrød'], ['!knekkebrod', 'knekkebrød'], ['!grovrundstykke', 'grovt rundstykke']], GRON = [['vegetables/carrot', 'gulrot'], ['fruits/apple', 'eple'], ['vegetables/cucumber', 'agurk'], ['fruits/banana', 'banan'], ['vegetables/tomato', 'tomat']], PAL = [['At the Supermarket/cheese', 'ost'], ['!makrell', 'makrell i tomat'], ['breakfast/boiled_egg', 'egg'], ['!hummus', 'hummus'], ['!leverpostei', 'leverpostei']];
  P.push({ id: 'G1-954', per: 2, title: 'Matpakka mi: grovt, pålegg og noe grønt', but: 'Sette sammen en god matpakke med grovt brød, pålegg og noe grønt.',
    ins: ['Er det grovt, pålegg eller frukt og grønt? Kryss av. Tegn matpakka di.', 'Er det grovt, pålegg eller frukt og grønt? Kryss av. Hva mangler? Kryss av.', 'Hva mangler i matpakka? Kryss av. Tegn og skriv din egen matpakke.'],
    how: 'Se på matpakkene uten å si hva som er bra eller dårlig. Still tre spørsmål: Har jeg noe grovt? Har jeg pålegg? Har jeg noe grønt?',
    know: 'Helsedirektoratet anbefaler grove kornvarer og grønnsaker, frukt eller bær hver dag. Vann er den beste drikken når vi er tørste. Grovt brød gir energi som varer lenge.',
    safe: 'Barna bestemmer ikke alltid hva som er i matpakka. Vi kommenterer ikke maten til andre. Noen tåler ikke all slags mat.',
    lv: (lv, c) => {
      const kol = [['!grovskive', 'grovt'], ['!paaleggskive', 'pålegg'], ['!gronnskaal', 'frukt og grønt']], pools = [GROV, PAL, GRON];
      const q = [['En grov brødskive med ost. Hva mangler?', 'noe grønt', ['mer ost', 'mer brød']], ['Gulrot og egg. Hva mangler?', 'noe grovt', ['mer gulrot', 'et egg til']], ['Knekkebrød og agurk. Hva mangler?', 'pålegg', ['mer agurk', 'et knekkebrød til']], ['Brød, makrell og eple. Hva passer å drikke?', 'vann', ['brus', 'saft']], ['Hvorfor spiser vi matpakke?', 'for å ha krefter til å leke og lære', ['for å slippe å leke i friminuttet', 'for å slippe å gå ut']]];
      if (lv === 1) return [c.tri('Hva er det? Kryss av.', kol, pools, 5, { colW: 116, min: 58, max: 70 }), c.dessine('Tegn matpakka di: noe grovt, pålegg og noe grønt.', '', { min: 170, max: 290 })];
      if (lv === 2) return [c.tri('Hva er det? Kryss av.', kol, pools, 4, { colW: 116, min: 56, max: 64 }), c.q('Tenk etter og kryss av.', q, 2)];
      return [c.q('Tenk etter og kryss av.', q, 2), c.dessine('Tegn en matpakke du har lyst på.', '', { min: 150, max: 280 }), c.ecris('Skriv hva som er i matpakka di.', 2, 'I matpakka har jeg')];
    } });

  P.push({ id: 'G1-771', per: 2, title: 'Tallerkenen: halvparten grønt', but: 'Fordele maten på tallerkenen med omtrent halvparten grønnsaker.',
    ins: ['Hvor hører maten hjemme? Skriv A, B eller C. Tegn maten din.', 'Hvor hører maten hjemme? Skriv A, B eller C. Hva er riktig? Kryss av.', 'Skriv A, B eller C. Fyll tallerkenen din. Skriv hva du har på den.'],
    how: 'Legg et stort papir på gulvet og del det i tre deler. La barna legge matkort eller lekemat på riktig del. Snakk om hva de liker.',
    know: 'Helsedirektoratets kostråd: Grønnsaker, frukt og bær kan fylle omtrent halve tallerkenen. Potet, ris eller pasta og fisk, egg, bønner eller kjøtt fyller omtrent en fjerdedel hver.',
    safe: 'Middag er ulik i ulike hjem. Suppe, gryte og taco kan også ha mye grønt i seg. Ingen tallerken på arket er feil middag.',
    lv: (lv, c) => {
      const A = [['vegetables/carrot', 'gulrot'], ['vegetables/broccoli', 'brokkoli'], ['vegetables/tomato', 'tomat'], ['vegetables/cabbage', 'kål']], B = [['vegetables/potato', 'potet'], ['su/schale-reis', 'ris'], ['At the Supermarket/pasta', 'pasta'], ['2:brod', 'brød']], C = [['o:torsk', 'fisk'], ['breakfast/boiled_egg', 'egg'], ['2:bonor', 'bønner'], ['2:linser', 'linser'], ['4:poulet', 'kylling']];
      const n = lv === 1 ? [2, 1, 1] : [2, 2, 2], mat = c.prends(A, n[0]).map((x) => [x, 'A']).concat(c.prends(B, n[1]).map((x) => [x, 'B']), c.prends(C, n[2]).map((x) => [x, 'C']));
      const let3 = c.lettres('Hvor hører maten hjemme? Skriv A, B eller C.', mat.map(([[f, t], a]) => [t, a, t, f]), { cols: lv === 1 ? 2 : 3, min: 58, max: 74 });
      const tal = { ...c.grand('Tallerkenen har tre deler.', 'tallerken', [660, 230], () => D.tallerken(true), { min: lv === 3 ? 164 : 200, max: 240 }), plain: true };
      const tom = c.grand('Tegn maten din på tallerkenen.', 'tomtallerken', [660, 230], () => D.tallerken(false), { min: lv === 1 ? 210 : 180, max: 240 });
      const q = [['Hva kan det være mest av på tallerkenen?', 'grønnsaker', ['pasta', 'kylling']], ['Tallerkenen har fisk og potet. Hva mangler?', 'gulrot', ['ris', 'egg']], ['Tallerkenen har kål og bønner. Hva mangler?', 'potet', ['tomat', 'linser']], ['Hva passer best i glasset?', 'vann', ['brus', 'saft']]];
      if (lv === 1) return [tal, let3, tom];
      if (lv === 2) return [tal, let3, c.q('Hva er riktig? Kryss av.', q, 2)];
      return [tal, let3, tom, c.ecris('Skriv maten på tallerkenen din.', 1, 'Jeg har')].map((p, i) => (i === 2 ? { ...p, min: 170, max: 190 } : p));
    } });

  P.push({ id: 'G1-834', per: 2, title: 'Matallergi: vi tar hensyn til hverandre', but: 'Forstå hva matallergi er, og ta hensyn når vi spiser sammen.',
    ins: ['Hva må barnet ikke spise eller drikke? Kryss av. Er det lurt? Kryss av.', 'Hva må barnet ikke spise eller drikke? Kryss av. Hva gjør du? Kryss av.', 'Hva må barnet ikke spise eller drikke? Kryss av. Skriv et råd.'],
    how: 'Vis fram noen pakker og let etter orda melk, egg, nøtter, fisk og hvete i lista bakpå. De står med tykk skrift.',
    know: 'Ved matallergi reagerer kroppen på mat som er ufarlig for andre. Noen få blir alvorlig syke av en liten bit. Egg, melk, nøtter, peanøtter, fisk og hvete er vanlige årsaker. Allergi er ikke det samme som å ikke like noe.',
    safe: 'Barna på arket er oppdiktede. Ikke pek ut noen i klassen. Følg planen som er avtalt med hjemmet. Får et barn pustevansker eller hevelser i ansikt eller hals: Bruk adrenalinpennen hvis barnet har en, og ring 113 med en gang.',
    lv: (lv, c) => {
      const V = { eple: ['fruits/apple', 'eple'], gulrot: ['vegetables/carrot', 'gulrot'], banan: ['fruits/banana', 'banan'], agurk: ['vegetables/cucumber', 'agurk'], potet: ['vegetables/potato', 'potet'], paere: ['fruits/pear', 'pære'] };
      const A = c.un([['melk', 'Noah', [['At the Supermarket/cheese', 'ost'], ['1:yaourt', 'yoghurt'], ['P:mjolk', 'melk']]], ['egg', 'Ida', [['breakfast/boiled_egg', 'kokt egg'], ['breakfast/fried_egg', 'speilegg'], ['!eggerore', 'eggerøre']]], ['nøtter', 'Amir', [['su/notter', 'nøtter'], ['su/walnuesse', 'valnøtter'], ['!notteblanding', 'nøtteblanding']]], ['fisk', 'Sofie', [['o:torsk', 'torsk'], ['!makrell', 'makrell i tomat'], ['!fiskekaker', 'fiskekaker']]], ['hvete', 'Jonas', [['bakery/bread', 'hvetebrød'], ['bakery/bun', 'hvetebolle'], ['At the Supermarket/pasta', 'pasta av hvete']]]]);
      const [a, navn, ja] = A, nei = c.prends(Object.values(V), lv === 1 ? 2 : 3);
      const vel = c.coche(`${navn} er allergisk mot ${a}. Hva må ${navn} ikke spise eller drikke? Kryss av.`, ja, nei, lv === 1 ? 2 : 3, lv === 1 ? 2 : 3, { cols: lv === 1 ? 4 : 3, min: 110, max: 190 });
      const god = [['k:tvatta', 'Vi vasker hendene etter maten.'], ['k:berattar', 'Vi sier fra til en voksen.'], ['P:lunch', 'Vi spiser vår egen mat.'], ['k:fraga', 'Vi spør hva vi kan ta med.']], dar = [['!m_ler', 'Vi ler av maten til andre.'], ['k:delasked', 'Vi smaker på maten til hverandre.'], ['k:hostut', 'Vi hoster over maten.'], ['k:delaglas', 'Vi drikker av samme glass.']];
      const q = [[`${navn} blir rød og hoster etter maten. Hva gjør du?`, 'Jeg henter en voksen med en gang.', ['Jeg venter til timen er ferdig.', 'Jeg ber alle være stille.']], ['Du har bursdag. Hva spør du de voksne om?', 'Hva kan alle i klassen spise?', ['Hvem er flinkest i klassen?', 'Hvem liker ikke meg?']], ['En venn vil bytte mat med deg. Hva sier du?', 'Vi spiser hver vår mat.', ['Bare ta alt.', 'Vi bytter, men sier det ikke.']], ['Hva er sant om allergi?', 'Man velger det ikke selv.', ['Det smitter.', 'Man vil bare ha noe annet.']]];
      if (lv === 1) return [vel, c.vf('Er det lurt når noen har allergi? Kryss av.', god, dar, 4, { labels: ['ja', 'nei'], min: 60, max: 84 })];
      if (lv === 2) return [vel, c.q('Tenk etter og kryss av.', q, 2, { stack: true })];
      return [vel, c.q('Tenk etter og kryss av.', q, 1, { stack: true }), c.ecris('Skriv et godt råd til klassen.', 2, 'Når vi spiser,')];
    } });

  P.push({ id: 'G1-751', per: 2, title: 'Hva får vi fra dyrene?', but: 'Koble dyr på gården til maten og klærne vi får fra dem.',
    ins: ['Hva får vi fra dyret? Trekk strek. Hva kommer fra et dyr? Kryss av.', 'Hva får vi fra dyret? Trekk strek. Sant eller usant? Kryss av.', 'Skriv navnet på dyret. Sant eller usant? Kryss av. Skriv om et dyr.'],
    how: 'Ta med ull, et melkekartong og et egg. La barna kjenne på ulla og fortelle hvor tingene kommer fra.',
    know: 'Brunost lages av myse, som er til overs når vi lager hvit ost. Ekte geitost er laget av geitemelk. Bonden klipper sauen, og ulla vokser ut igjen. Biene lager honning av nektar fra blomster.',
    lv: (lv, c) => {
      const R = [['farm animals/cow', 'kua', 'P:mjolk', 'melk'], ['farm animals/hen', 'høna', 'breakfast/boiled_egg', 'egg'], ['farm animals/sheep', 'sauen', '!ull', 'ull'], ['su/honungsbi', 'bia', 'breakfast/honey', 'honning']];
      const dyr = [['P:mjolk', 'melk'], ['breakfast/boiled_egg', 'egg'], ['!ull', 'ull'], ['breakfast/honey', 'honning'], ['At the Supermarket/cheese', 'ost']], plante = [['vegetables/carrot', 'gulrot'], ['vegetables/potato', 'potet'], ['fruits/apple', 'eple'], ['su/weizen', 'hvete'], ['fruits/strawberry', 'jordbær']];
      const sant = ['Ost er laget av melk.', 'Høna legger egg.', 'Votter kan være laget av ull.', 'Biene lager honning.'], usant = ['Høna gir melk.', 'Ulla vokser på et tre.', 'Biene lager ost.', 'Sauen legger egg.'];
      const navn = [['', 'Den sier mø og gir melk:', 'ku'], ['', 'Den legger egg:', 'høne'], ['', 'Den har ull:', 'sau'], ['', 'Den lager honning:', 'bie']];
      if (lv === 1) return [c.relie('Hva får vi fra dyret? Trekk strek.', R, 3, { min: 76, max: 104 }), c.coche('Hva kommer fra et dyr? Kryss av.', dyr, plante, 2, 2, { cols: 4, min: 130, max: 250 })];
      if (lv === 2) return [c.relie('Hva får vi fra dyret? Trekk strek.', R, 4, { min: 66, max: 84 }), c.vf('Sant eller usant? Kryss av.', sant, usant, 4, { min: 46, max: 60 })];
      return [c.mots('Hvem er det? Skriv navnet på dyret.', navn, 4, { min: 50, max: 62 }), c.vf('Sant eller usant? Kryss av.', sant, usant, 3, { min: 42, max: 52 }), c.ecris('Velg et dyr på gården. Hva får vi fra det?', 2, 'Fra')];
    } });

  P.push({ id: 'G1-972', slug: 'taste-tests-sweet-salty-sour-bitter', type: 'five-senses', point: '1:taste-tests', strand: 'Science — Five Senses', skillEn: 'Taste small samples, name the taste and find that people like different things.', en: ['Sweet, Salty, Sour or Bitter? Taste Tests', 'Taste. Check the taste. Draw what you liked best.', 'Taste. Check the taste and a face.', 'Taste. Check the taste and a face. Compare with a partner.'],
    per: 2, title: 'Søtt, salt, surt eller bittert? Smaksprøver', but: 'Kjenne igjen smaker og oppdage at vi liker ulike ting.',
    ins: ['Smak på bitene. Hva smaker det? Kryss av. Tegn det du likte best.', 'Smak på bitene. Hva smaker det? Likte du det? Kryss av.', 'Smak på bitene. Hva smaker det? Kryss av. Spør en venn og skriv.'],
    how: 'Skjær opp små biter og sett dem på hvert bord. Smak én ting om gangen og drikk litt vann mellom hver. Barna krysser av det de selv kjenner.',
    know: 'Vi skiller gjerne mellom søtt, salt, surt, bittert og umami. Barn og voksne kan kjenne og like smaker ulikt. Man må ofte smake flere ganger før man liker noe nytt.',
    safe: 'Spør hjemmet om allergier først. Ingen må smake: Å lukte og se er også å være med. Skjær maten i små biter.',
    lv: (lv, c) => {
      const M = [['fruits/apple', 'eple'], ['fruits/lemon', 'sitron'], ['!fetaost', 'fetaost'], ['su/kakaopulver', 'kakao uten sukker'], ['fruits/grapefruit', 'grapefrukt'], ['fruits/banana', 'banan'], ['vegetables/cucumber', 'agurk'], ['!knekkebrod', 'knekkebrød']], k = lv === 1 ? 3 : 4, L = c.prends(M, k);
      const ark = c.ark(lv === 1 ? 'Hva smaker det? Kryss av.' : 'Hva smaker det, og hva synes du? Kryss av.', L, ['søtt', 'salt', 'surt', 'bittert'].concat(lv === 1 ? [] : [['w:hallermedW', 'godt'], ['w:hallerinteW', 'ikke for meg']]), { colW: lv === 1 ? 86 : 76, min: 56, max: 78, key: 'elevens egne svar; smaken kjennes ulikt' });
      const vf = [['Det er lov å ikke like noe.', 'To venner kan like ulike ting.', 'Sitron er sur.', 'Tunga kjenner smak.'], ['Alle må like det samme.', 'Vi ler når noen ikke liker maten.', 'Sukker smaker surt.', 'Vi smaker med ørene.']];
      if (lv === 1) return [ark, c.dessine('Tegn det du likte best.', '', { min: 170, max: 320 })];
      if (lv === 2) return [ark, c.vf('Sant eller usant? Kryss av.', vf[0], vf[1], 4, { min: 42, max: 56 })];
      return [ark, c.vf('Sant eller usant? Kryss av.', vf[0], vf[1], 3, { min: 42, max: 48 }), c.ecris('Spør en venn. Hva likte dere likt eller ulikt?', 1, 'Vi likte')];
    } });

  P.push({ id: 'G1-973', slug: 'our-school-meal', type: 'healthy-habits', point: '1:school-meal', strand: 'Health — Nutrition', skillEn: 'Say what makes a school meal a good time for everyone.', en: ['Our School Meal', 'Is it a good meal together? Check the box. Draw your lunch.', 'Is it a good meal together? Why? Check the box.', 'Check the box. Write a meal rule for the class.'],
    per: 2, title: 'Skolemåltidet vårt', but: 'Fortelle hva som gjør måltidet på skolen til en god stund for alle.',
    ins: ['Blir måltidet godt for alle? Kryss av. Tegn deg selv når du spiser.', 'Blir måltidet godt for alle? Kryss av. Hvorfor? Kryss av.', 'Blir måltidet godt for alle? Kryss av. Skriv en matregel for klassen.'],
    how: 'Spis sammen og legg merke til tre ting: lyden, tida og hvordan vi snakker. Bli enige om to regler og heng dem opp.',
    know: 'Helsedirektoratet anbefaler at elevene får minst 20 minutter til å spise, og at en voksen er med. Å spise sammen er også å høre til.',
    safe: 'Noen har lite mat med, noen har mat som er ny for andre. Følg med uten å spørre foran klassen.',
    lv: (lv, c) => {
      const ja = [['k:tvatta', 'Vi vasker hendene.'], ['P:lunch', 'Vi sitter og spiser i ro.'], ['!m_snakk', 'Vi snakker rolig sammen.'], ['6:debarrasse', 'Vi rydder etter oss.'], ['k:bjuder', 'Vi lar alle være med.']], nei = [['!m_lop', 'Vi løper mellom bordene.'], ['!m_ler', 'Vi ler av maten til noen.'], ['6:parlenttous', 'Alle roper samtidig.'], ['k:kastar', 'Vi kaster ting.'], ['k:hostut', 'Vi hoster over maten.']];
      const q = [['Hvorfor vasker vi hendene før vi spiser?', 'for å få bort skitt og bakterier', ['for å få kalde fingre mens vi spiser', 'for å bli mette']], ['Hvorfor sitter vi i ro?', 'så alle får spise ferdig', ['så maten blir varm', 'så klokka på veggen går fortere']], ['Noen har mat du ikke kjenner. Hva sier du?', 'Så spennende! Hva er det?', ['Æsj!', 'Det der ser veldig rart ut.']], ['Hva gjør vi når vi er ferdige?', 'Vi rydder plassen vår.', ['Vi tar maten til andre.', 'Vi legger papiret på gulvet.']]];
      if (lv === 1) return [c.vf('Blir måltidet godt for alle? Kryss av.', ja, nei, 4, { labels: ['ja', 'nei'], min: 62, max: 84 }), c.dessine('Tegn deg selv når du spiser på skolen.', '', { min: 180, max: 320 })];
      if (lv === 2) return [c.vf('Blir måltidet godt for alle? Kryss av.', ja, nei, 4, { labels: ['ja', 'nei'], min: 66, max: 80 }), c.q('Tenk etter og kryss av.', q, 2, { stack: true })];
      return [c.vf('Blir måltidet godt for alle? Kryss av.', ja, nei, 4, { labels: ['ja', 'nei'], min: 66, max: 76 }), c.q('Tenk etter og kryss av.', q, 1, { stack: true }), c.ecris('Skriv en matregel for klassen.', 2, 'Når vi spiser,')];
    } });

  P.push({ id: 'G1-974', slug: 'clean-kitchen-before-we-cook', type: 'healthy-habits', point: '1:clean-kitchen', strand: 'Health', skillEn: 'Put the steps before cooking in order and find what is not clean.', en: ['A Clean Kitchen: Before We Cook', 'Listen. Write 1 to 3. Is it clean? Check the box.', 'Listen. Write 1 to 5. Is it clean? Check the box.', 'Listen. Write 1 to 5. Is it clean? Write what you do.'],
    per: 2, title: 'Rent kjøkken: før vi lager mat', but: 'Gjøre seg klar til å lage mat på en ren og trygg måte.',
    ins: ['Hør teksten. Skriv 1, 2 og 3. Er det rent? Kryss av.', 'Hør teksten. Skriv 1 til 5. Er det rent? Kryss av.', 'Hør teksten. Skriv 1 til 5. Er det rent? Kryss av. Skriv hva du gjør.'],
    how: 'Les teksten i ruta høyt to ganger. Barna viser med bevegelser det de hører, og skriver så tallene. Gjør det samme på ordentlig før dere lager mat.',
    know: 'Såpe og vann tar bort det meste av bakteriene på hendene. Ta god tid: Folkehelseinstituttet sier 40 til 60 sekunder i alt. Hendene vasker vi til slutt, rett før vi tar i maten. Vi bruker egen kniv og fjøl til rå kylling, fordi den kan ha bakterier som gjør oss syke.',
    lv: (lv, c) => {
      const S5 = [['clothing/jacket', 'Heng bort jakka.'], ['!haar', 'Sett opp håret.'], ['clothing/apron', 'Ta på forkle.'], ['!benk', 'Vask benken.'], ['k:tvatta', 'Vask hendene.']], S3 = [S5[1], S5[2], S5[4]];
      const ja = [['P:m_skolj', 'Vi skyller eplene.'], ['k:nysarm', 'Vi nyser i ermet.'], ['!renkniv', 'Vi har ren kniv og ren fjøl.'], ['w:diskbenk', 'Vi vasker opp.']].slice(0, 3).concat([['3:diskvatten', 'Vi vasker opp med såpe.']]), nei = [['k:hostut', 'Vi hoster over maten.'], ['!kyllingkniv', 'Samme kniv til kylling og salat.'], ['!kattbenk', 'Katten går på benken.'], ['!skittenhand', 'Vi lager mat med skitne hender.']];
      const les = (n) => (n === 3 ? 'Først setter vi opp håret. Så tar vi på forkle. Til slutt vasker vi hendene.' : 'Først henger vi bort jakka. Så setter vi opp håret. Etterpå tar vi på forkle. Så vasker vi benken. Til slutt vasker vi hendene.');
      const vf = (n, a, b) => c.vf('Er det rent? Kryss av.', ja, nei, n, { labels: ['ja', 'nei'], min: a, max: b });
      if (lv === 1) return { parts: [c.lis('Hør teksten.', les(3), ''), c.ordre('Hva gjør vi først? Skriv 1, 2 og 3.', S3, { max: 230 }), vf(4, 60, 76)] };
      if (lv === 2) return [c.lis('Hør teksten.', les(5), ''), c.etapes('Hva gjør vi først? Skriv 1 til 5.', S5, { cols: 2, min: 60, max: 72 }), vf(3, 62, 70)];
      return [c.lis('Hør teksten.', les(5), ''), c.etapes('Hva gjør vi først? Skriv 1 til 5.', S5, { cols: 2, min: 60, max: 64 }), vf(2, 62, 70), c.ecris('Skriv to ting du gjør før du lager mat.', 2, 'Først')];
    } });

  return P;
};
