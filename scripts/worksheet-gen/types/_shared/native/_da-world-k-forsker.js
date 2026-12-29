/**
 * _da-world-k-forsker.js: the Danish pages of the børnehaveklasse for the unit "Vi er forskere" (dak-nat-forsker). The form of an entry:
 * _da-world-k-efteraar.js.
 */
'use strict';
const K = require('./_da-world-k-kit.js');
const { SV, T, V, cell, num, pic, kies, tabel, hoor, orde, alle, proef, teken, vrij, add, wOf } = K;
add(require('../../../data/sach/da-world-k.js').D);
const LIST = [];
const p = (id, mode, title, lv, full, short, spec, nieuw) => LIST.push({ id, mode, title, lv, doel: short, full, short, spec: { doel: full, ...spec }, ...(nieuw ? { nieuw } : {}) });
const nr = (env) => SV.noOf(env.ctx);

/* ---------------------------------------------------------------- K-896 */
add({ vaegt: ['en vægt', 'kitchen tools/kitchen_scale'], maalebaeger: ['et målebæger', 'kitchen tools/measuring_cup'] });
const VA = ['lup', 'vaegt', 'lineal', 'maalebaeger'];
const OPG = [['lup', 'Vi vil se mariehønens prikker helt tæt på.', 'su/nyckelpiga-ovan'], ['lup', 'Vi vil se de fine årer i et blad.', 'o:dore#bouleau'], ['lup', 'Vi vil se myrens ben helt tæt på.', 'su/myra-ovan'], ['lup', 'Vi vil se, om der bor noget småt i mosset.', 'su/mossa'], ['vaegt', 'Vi vil finde ud af, hvor meget stenen vejer.', 'o:caillou'], ['vaegt', 'Vi vil finde ud af, hvor meget kartoflen vejer.', 'vegetables/potato'], ['vaegt', 'Vi vil finde ud af, hvor tungt æblet er.', 'fruits/apple'], ['lineal', 'Vi vil finde ud af, hvor lang pinden er.', 'o:baton'], ['lineal', 'Vi vil finde ud af, hvor lang regnormen er.', 'su/daggmask'], ['lineal', 'Vi vil finde ud af, hvor lang koglen er.', 'su/grankotte'], ['maalebaeger', 'Vi vil finde ud af, hvor mange deciliter vand der er i kanden.', 'around the house/watering_can'], ['maalebaeger', 'Vi skal bruge to deciliter mælk til dejen.', 'su/mjolkpaket-ensam'], ['maalebaeger', 'Vi vil finde ud af, hvor mange deciliter jord der er i potten.', 'o:pot']];
const RESULTAT = [['vaegt', 'Forskeren siger: Den vejer to kilo.'], ['lineal', 'Forskeren siger: Den er ti centimeter lang.'], ['maalebaeger', 'Forskeren siger: Der er fem deciliter vand.'], ['lup', 'Forskeren siger: Jeg så, at der er hår på fluens ben.']];
p('K-896', 'redskab', 'Forskerens redskaber: lup, vægt og lineal',
  ['Hvad skal forskeren bruge? Sæt ring om ét redskab i hver række.', 'Hvad finder vi ud af det med? Farv ringen. Sæt nederst ring om det, forskeren brugte.', 'Lyt til forskerens spørgsmål. Sæt ring om redskabet. Tegn nederst det, du vil undersøge.'],
  'Barnet bruger lup, vægt, lineal og målebæger, fortæller, hvad hvert redskab kan, og vælger det, der passer til spørgsmålet.', 'Jeg vælger det rigtige redskab, når jeg undersøger noget.',
  {
    letop: 'Se aldrig på solen gennem luppen, og lad den ikke ligge i en solrig vindueskarm.',
    weten: 'Hvert redskab har sin opgave: Luppen gør det små stort, vægten viser, hvor tungt noget er, linealen viser længden i centimeter, og målebægeret viser, hvor meget der er i deciliter. Et termometer måler, hvor varmt det er.',
    lv: [
      { zo: 'Læg de rigtige redskaber frem, og prøv dem alle. Læs så, hvad forskerne vil. Barnet sætter ring om det redskab, de skal bruge.',
        b: [kies({ n: 4, h: 690, picMax: 138, leadW: 160, free: true, bank: OPG.map(([r, say, lead]) => ({ g: r, say, lead, r, x: VA.filter((q) => q !== r) })) })], praat: 'Hvilket redskab har du brugt før? Til hvad?' },
      { zo: 'Kolonnerne er lup, vægt, lineal og målebæger. Læs sætningen til rækken. Barnet farver én ring. Nederst er opgaven vendt om: Forskeren fortæller, hvad der kom ud af det, og barnet finder redskabet.',
        b: [tabel({ n: 4, h: 470, headH: 112, colPx: 78, leadW: 120, kop: VA.map((q) => [q, wOf(q).replace(/^(en|et) /, ''), K.pOf(q)]), bak: VA.map((q) => OPG.filter((r) => r[0] === q).map(([, say, l]) => ({ t: [say.replace(/\.$/, ''), l], say, key: wOf(q) }))) }), kies({ n: 2, h: 226, picMax: 84, free: true, bank: RESULTAT.map(([r, say]) => ({ g: r, say, r, x: VA.filter((q) => q !== r) })) })], praat: 'Hvordan måler vi bordet, hvis linealen er for kort?' },
      { zo: 'Nu har forskeren et spørgsmål, og barnet bestemmer selv, hvordan man finder svaret. Nederst tegner det noget, det gerne vil undersøge. Skriv barnets spørgsmål ved siden af tegningen.',
        b: [kies({ n: 4, k: 4, h: 480, picMax: 100, leadW: 130, free: true, bank: [['lup', 'Er der hår på edderkoppens ben?', 'su/spindel-ovan'], ['lup', 'Hvordan ser den lille blomst ud indeni?', 'su/pflanze-rotklee'], ['vaegt', 'Hvor mange gram vejer bamsen?', 'toys/teddy_bear'], ['vaegt', 'Hvor meget vejer brødet?', 'At the Supermarket/bread'], ['lineal', 'Hvor meget er bønneplanten vokset siden mandag?', 'o:haricot#6'], ['lineal', 'Hvilken gulerod er længst, din eller min?', 'vegetables/carrot'], ['maalebaeger', 'Hvor mange deciliter vand kan der være i spanden?', 'g:spand'], ['maalebaeger', 'Hvor mange deciliter vand får planten på en uge?', 'x:potteplante']].map(([r, say, lead]) => ({ g: r, say, lead, r, x: VA.filter((z) => z !== r) })) }), teken({ h: 200 })], praat: 'Hvad undrer I jer over i dag? Hvilket redskab skal I bruge?' },
    ],
  });

/* ---------------------------------------------------------------- K-694 */
const SKUB = [['indkøbsvognen', 'a:k_kart'], ['den store kasse', 'a:k_lada'], ['gyngen', 'a:k_gunga'], ['barnevognen', 'a:k_barnvagn'], ['trillebøren', 'a:k_skottkarra']], TRAEK = [['kælken', 'a:d_pulka'], ['vognen', 'a:d_vagn'], ['rebet', 'a:d_rep'], ['skuffen', 'a:d_lada']];
const TV = { t: ['jeg skubber', 'x:pijl#duw'], v: ['jeg trækker', 'x:pijl#trek'] };
p('K-694', 'skubtraek', 'Skubbe eller trække?',
  ['Hvem skubber? Sæt ring om ét billede i hver række.', 'Bliver der skubbet eller trukket? Farv den rigtige ring.', 'Lyt. Skubber eller trækker du? Sæt ring om pilen. Tegn nederst dit eget eksempel.'],
  'Barnet skubber og trækker legetøj og andre ting, mærker, at begge dele kræver kræfter, og bruger ordene skubbe og trække.', 'Jeg kan fortælle, hvornår jeg skubber, og hvornår jeg trækker.',
  {
    weten: 'Når jeg skubber, går kraften væk fra mig. Når jeg trækker, kommer tingen hen mod mig.',
    letop: 'Tunge ting flytter vi kun sammen med en voksen. Hold fingrene væk fra dørsprækken.',
    lv: [
      { zo: 'Flyt en stol sammen først: Skub den, og træk den. Spørg ved hver række: Hvem skubber? Barnet sætter ring om billedet.',
        b: [kies({ n: 4, k: 2, h: 690, picMax: 150, free: true, namen: false, bank: SKUB.map((r, i) => ({ say: 'Hvem skubber?', r, key: 'billedet med ' + r[0], x: [TRAEK[i % 4], TRAEK[(i + 1) % 4]] })) })], praat: 'Hvad sker der, når du skubber blidt? Hvad sker der, når du skubber hårdt?' },
      { zo: 'Til venstre bliver der skubbet, til højre bliver der trukket. Barnet laver bevægelsen selv først og farver så ringen.',
        b: [tabel({ n: 6, h: 690, headH: 124, colPx: 96, leadW: 180, kop: [['skub', 'skubber', 'x:pijl#duw'], ['traek', 'trækker', 'x:pijl#trek']], bak: [SKUB, TRAEK].map((q) => q.map(([w, z]) => ({ t: [w, z], say: `Se på ${w}.` }))) })], praat: 'Find tre ting i klassen, man kan skubbe, og tre ting, man kan trække.' },
      { zo: 'Læs sætningen. Barnet laver bevægelsen i luften og sætter så ring om pilen. Går hånden væk fra kroppen, skubber man. Kommer hånden ind mod kroppen, trækker man.',
        b: [kies({ n: 4, k: 2, h: 480, picMax: 110, leadW: 150, free: true, dubbel: 2, namen: false, bank: [['Du ringer på dørklokken.', 'x:ding#bel', 't'], ['Du får strømpen op over hælen.', 'w:strumpor', 'v'], ['Du får guleroden op af jorden.', 'x:ding#wortel', 'v'], ['Du går bag vognen i butikken.', 'At the Supermarket/cart', 't'], ['Du står på broen og får båden ind til dig med rebet.', 'x:ding#boot', 'v'], ['Du får den sidste brik på plads med fingeren.', 'n:puzzel', 't'], ['Du putter en mønt i sparegrisen med fingeren.', 'x:ding#spaarpot', 't'], ['Du får lynlåsen helt op til hagen.', 'x:ding#rits', 'v']].map(([say, lead, w]) => ({ say, lead, r: TV[w], x: [TV[w === 't' ? 'v' : 't']] })) }), teken({ h: 200 })], praat: 'En dør kan man både skubbe og trække i. Hvordan ved du, hvad der er rigtigt?' },
    ],
  });

/* ---------------------------------------------------------------- K-099 */
add({ uBakke: ['en blank bakke', 'j:tarjotin'], uSand: ['sandpapir', 'j:hiekkapaperi'], uTaeppe: ['et gulvtæppe', 'su/rasymatto'], uTrae: ['et træbræt', 'j:puupoyta'], uUld: ['et uldtæppe', 'j:viltti'], uSaebe: ['våd sæbe', 'o:savon'], uSten: ['en ujævn sten', 'g:rusten'], uKogle: ['en kogle', 'su/grankotte'], uAsfalt: ['asfalt', 'j:asfaltti'], uGlas: ['en glasflaske', 'g:glasflaske'], uSaalRu: ['en sål med riller', 'j:pohja-uria'], uSaalGlat: ['en slidt sål', 'j:pohja-silea'], uGrus: ['en spand sand', 'j:hiekoitus'], uFlise: ['tørre fliser', 'g:fliser#toer'], uVaad: ['våde fliser', 'g:fliser#vaad'], uRutsj: ['en rutsjebane', 'g:rutsjebane'], hjemsko: ['hjemmesko', 'clothing/slippers~1'], grankvist: ['en grangren', 'su/fichtenzweig'], uldsok: ['strømper', 'w:strumpor~1'] });
const UNDER = [['et gulvtæppe', 'su/rasymatto'], ['et trægulv', 'j:puupoyta'], ['tørre fliser', 'g:fliser#toer'], ['våde fliser', 'g:fliser#vaad'], ['en blank bakke', 'j:tarjotin'], ['sandpapir', 'j:hiekkapaperi']];
p('K-099', 'glatru', 'Glat eller ru? Vi undersøger friktion',
  ['Hvordan føles det på hånden: glat eller ru? Farv den rigtige ring.', 'Glider skoen let, eller bremser den? Farv først dit gæt og så det, du så.', 'Lyt. Hvad passer bedst? Sæt ring om det. Gæt, prøv to underlag, og farv ringene.'],
  'Barnet mærker på overflader, trækker en sko hen over forskellige underlag og opdager, at den glider let på noget glat og bremser på noget ru.', 'Jeg undersøger, hvad der er glat, og hvad der er ru.',
  {
    weten: 'Når noget er ru, bremser det bevægelsen. Det kaldes friktion. Ordene glat og ru er nok til børnene.',
    letop: 'Tør de våde fliser, og tag bakkerne op lige efter forsøget, så ingen glider.',
    lv: [
      { zo: 'Mærk på rigtige ting med lukkede øjne først: en bakke, en kogle, sandpapir, en sten. Læs så navnet på billedet. Barnet farver ringen og viser med hånden, om den glider eller bremser.',
        b: [tabel({ n: 5, h: 690, headH: 124, colPx: 96, leadW: 170, kop: [['glat', 'glat', 'j:tarjotin'], ['ru', 'ru', 'j:hiekkapaperi']], bak: [['uSaebe', 'uGlas', 'uRutsj', 'uVaad'], ['uSten', 'uKogle', 'uTaeppe', 'grankvist', 'uAsfalt']] })], praat: 'Hvornår er det godt, at noget er glat? Hvornår er det ikke?' },
      { zo: 'Bind en snor i en sko, og læg noget tungt i den. Træk lige så stille i snoren på hvert underlag. I de to første kolonner farver barnet, hvad det gætter. I de to næste farver det, hvad det så. Et gæt må gerne være forkert: Det er sådan, man lærer.',
        b: [proef({ n: 4, h: 690, headH: 96, leadW: 150, kop: [['glider let', 'j:pitkalle'], ['bremser', 'j:pian']], bank: UNDER })], key: 'Forsøget har ikke ét rigtigt svar. Tit glider skoen lettest på bakken og bremser mest på sandpapir og tæppe. Det kommer også an på sålen.', praat: 'Hvordan får vi skoen til at glide endnu lettere?' },
      { zo: 'Læs spørgsmålet. Barnet sætter ring om billedet og fortæller hvorfor. Nederst gætter og prøver det to underlag som en forsker: samme sko, samme træk.',
        b: [kies({ n: 3, h: 420, picMax: 116, free: true, bank: [{ say: 'Der er is i skolegården. Hvad strør vi ud?', r: 'uGrus', x: ['uSaebe', 'mel', 'uGlas'] }, { say: 'Stien er glat. Hvilken sål står bedst fast?', r: 'uSaalRu', x: ['uSaalGlat', 'uldsok'] }, { say: 'Klodsen skal glide langt. Hvad skubber vi den hen over?', r: 'uBakke', x: ['uUld', 'uSand', 'uTaeppe'] }, { say: 'Klodsen skal stoppe hurtigt. Hvad skubber vi den hen over?', r: 'uSand', x: ['uBakke', 'uVaad', 'uGlas'] }, { say: 'Hvad er mest glat at gå på?', r: 'uVaad', x: ['uTaeppe', 'uAsfalt', 'uUld'] }, { say: 'Hvad gør et stykke træ glat, når vi gnider med det?', r: 'uSand', x: ['uBakke', 'haandklaede', 'uGlas'] }, { say: 'Du glider på gulvet i strømper. Hvad tager du på fødderne?', r: 'hjemsko', x: ['hue', 'vanter', 'uSaebe'] }] }), proef({ n: 2, h: 260, headH: 62, leadW: 130, kop: [['glider let', 'j:pitkalle'], ['bremser', 'j:pian']], bank: UNDER.filter((_, i) => i !== 3) })], praat: 'Hvordan går du, når fortovet er glat?' },
    ],
  });

/* ---------------------------------------------------------------- K-697 */
const RAMPE = (h, g = 'lisse') => [['', 'en lav rampe', 'en halvhøj rampe', 'en høj rampe'][h], `o:pente#${h}.${g}`];
p('K-697', 'rampe', 'Rampen: Ram koppen!',
  ['Lyt til spørgsmålet: Hvor ruller bolden længst eller kortest? Sæt ring om én rampe i hver række.', 'Gæt, og prøv: Hvor mange klodser langt ruller bolden? Farv felterne.', 'Lyt til spørgsmålet. Sæt ring om det rigtige tal. Tegn nederst din egen bane.'],
  'Barnet lader en bold rulle ned ad et bræt på bøger, sammenligner, hvor langt den når, og ændrer rampen, til bolden rammer koppen.', 'Jeg prøver mig frem, til bolden rammer koppen.',
  {
    letop: 'Saml boldene op, så ingen falder over dem.',
    weten: 'Forskere ændrer kun én ting ad gangen: samme bold, samme sted at slippe den, en ny højde. Bolden får ikke et skub, vi slipper den bare.',
    lv: [
      { zo: 'Byg først to ramper af et bræt og nogle bøger, en lav og en høj. Slip bolden på dem begge. Læs så spørgsmålet til rækken. Barnet sætter ring om rampen.',
        b: [kies({ n: 3, k: 2, h: 690, picMax: 200, free: true, namen: false, bank: [[3, 1], [2, 1], [3, 2]].flatMap(([a, b], i) => ['lisse', 'tapis'].map((s, j) => { const lang = (i + j) % 2 === 0; return { g: s + a + b, say: (j ? 'Der ligger et tæppe for enden af begge ramper.' : 'Gulvet er glat.') + (lang ? ' Fra hvilken rampe ruller bolden længst?' : ' Fra hvilken rampe ruller bolden kortest?'), r: RAMPE(lang ? a : b, s), x: [RAMPE(lang ? b : a, s)] }; })) })], key: 'Fra en høj rampe ruller bolden længere end fra en lav.', praat: 'Hvorfor skubber vi ikke til bolden, når vi sammenligner to ramper?' },
      { zo: 'Se på billedet: Er rampen lav, halvhøj eller høj? Ligger der et tæppe for enden? Barnet gætter først: Det farver lige så mange felter, som der kan ligge klodser på vejen (rækken med spørgsmålstegnet). Så prøver I og måler med klodser. Barnet farver det, I så (rækken med øjet).',
        b: [vrij((env) => { const o = [['1.lisse', '2.lisse', '3.lisse'], ['3.tapis', '1.tapis', '2.tapis'], ['2.lisse', '2.tapis', '3.tapis'], ['3.lisse', '3.tapis', '1.tapis'], ['1.tapis', '1.lisse', '2.lisse']][(nr(env) - 1) % 5]; return { html: `<div data-vk-open="1" style="display:flex;flex-direction:column;gap:14px;width:${V}px">${o.map((q) => `<div style="display:flex;gap:12px;align-items:stretch">${cell(pic(`o:pente#${q}`, 190, 190), 'width:206px;height:214px;padding:4px')}<div style="flex:1 1 0;display:flex;flex-direction:column;gap:10px;justify-content:center">${['x:denk', 'x:kijk'].map((z) => `<div style="display:flex;gap:10px;align-items:center;height:98px">${pic(z, 60, 60, K.again)}<div style="display:flex;flex:1 1 0">${[1, 2, 3, 4, 5].map((n) => `<span data-dk-box style="flex:1 1 0;box-sizing:border-box;border:2.5px solid ${T.ink};${n > 1 ? 'border-left-width:0;' : ''}background:#fff;height:90px"></span>`).join('')}</div></div>`).join('')}</div></div>`).join('')}</div>`, words: o }; })], key: 'Gulvet og bolden giver svaret. Som regel når bolden længst fra den højeste rampe og kortere, når der ligger et tæppe.', praat: 'Gik det, som I gættede? Hvad overraskede jer?' },
      { zo: 'Se på billedet. Læs spørgsmålet og de tre svar, og ræk en finger mere op for hvert svar. Barnet sætter ring om tallet. Nederst tegner det en bane, som det gerne vil bygge.',
        b: [hoor({ n: 3, k: 3, h: 420, leadW: 178, bank: [
          { v: 'Bolden stopper, før den når koppen. Hvad gør vi ved rampen?', lead: 'o:pente#1.cible', r: 'gør den højere', x: ['tager en bog væk under den', 'lægger den fladt på gulvet'] }, { v: 'Bolden ruller for langt og forbi koppen. Hvad gør vi ved rampen?', lead: 'o:pente#3.depasse', r: 'gør den lidt lavere', x: ['gør den endnu højere', 'giver bolden et ekstra skub'] },
          { v: 'Vi sammenligner to ramper. Hvilken bold bruger vi?', lead: 'o:pente#2.lisse', r: 'den samme hver gang', x: ['en ny bold hver gang', 'først en stor og så en lille'] }, { v: 'Der ligger et tykt tæppe for enden. Hvad gør bolden?', lead: 'o:pente#2.tapis', r: 'den stopper hurtigere', x: ['den ruller længere end før', 'den ruller op igen'] },
          { v: 'Brættet ligger fladt på gulvet. Hvad gør bolden, når vi slipper den?', lead: 'o:pente#0.lisse', r: 'den bliver liggende', x: ['den ruller langt', 'den ruller frem og tilbage'] }, { v: 'Vi lægger en klods på rampen i stedet for bolden. Hvad gør klodsen?', lead: 'o:pente#2.cube', r: 'den glider eller bliver liggende', x: ['den ruller ligesom bolden', 'den ruller længere end bolden'] },
          { v: 'Hvordan får vi bolden til at rulle rigtig langt?', lead: 'o:pente#3.lisse', r: 'vi gør rampen høj', x: ['vi gør rampen lav', 'vi lægger et tæppe for enden'] }, { v: 'Rampen skal blive, som den er. Hvordan stopper bolden hurtigere på gulvet?', lead: 'o:pente#1.lisse', r: 'vi lægger et tæppe ud', x: ['vi tørrer gulvet helt glat', 'vi slipper bolden højere oppe'] },
        ] }), teken({ h: 250 })], praat: 'Hvor har du set en rigtig rampe? Hvem har brug for den?' },
    ],
  });

/* ---------------------------------------------------------------- K-897 */
add({ jnogle: ['en nøgle af jern', 'o:clefer'], kugle: ['en jernkugle', 'o:billeacier'], plastlin: ['en plastlineal', K.D.plastlineal[1]] });
const JA = ['som', 'clips', 'skrue', 'moetrik', 'jnogle', 'kugle'], NEJ = ['traeklods', 'prop', 'plastlin', 'viskelaeder', 'elastikker', 'papir', 'uldgarn'];
const TREK = ['de trækker i hinanden', 'x:magdoet#aan'], STOED = ['de skubber hinanden væk', 'x:magdoet#weg'];
p('K-897', 'magnet', 'Hvad trækker magneten i?',
  ['Sidder den fast på magneten? Prøv, og farv den rigtige ring.', 'Hvilke fire ting sidder fast på magneten? Sæt ring om dem.', 'Hvad gør de to magneter? Sæt ring om svaret. Tegn fire forsøg, og farv ringene.'],
  'Barnet prøver med en stor magnet, hvad der sidder fast, og opdager, at jern gør det, men at træ, plast og papir ikke gør.', 'Jeg prøver, hvad magneten trækker i, og hvad den ikke trækker i.',
  {
    letop: 'Brug store, hele magneter. Små løse magneter er livsfarlige at sluge. Sker det, så kontakt en læge med det samme. Hold magneter væk fra telefoner og bankkort og fra mennesker med pacemaker. Søm og skruer deler den voksne ud.',
    weten: 'En magnet trækker i jern. Ikke alt metal sidder fast: Stanniol og mange nøgler bliver liggende. Derfor er det forsøget, der afgør det.',
    lv: [
      { zo: 'Lad barnet holde magneten hen til hver af de rigtige ting. Det gætter højt først, prøver så og farver ringen.',
        b: [tabel({ n: 6, h: 690, headH: 124, colPx: 90, kop: [['fast', 'sidder fast', 'o:aimant'], ['ikke', 'sidder ikke fast', 'x:magneetleeg']], bak: [JA.filter((q) => q !== 'kugle'), NEJ] })], praat: 'Hvor er der magneter i klassen? Tænk på tavlen eller på en dør i et skab.' },
      { zo: 'Sæt navn på billederne. Barnet sætter ring om de fire ting, som magneten trækker i. Efterprøv det med en rigtig magnet.',
        b: [alle({ need: 4, n: 9, cols: 3, h: 690, picMax: 146, say: 'Hvilke fire ting sidder fast på magneten?', ja: JA, nee: NEJ })], praat: 'Alt det, der sad fast, er af jern. Hvordan føles jern i hånden?' },
      { zo: 'Magnetens to ender har hver sin farve og hver sit mærke. To ender med samme farve skubber hinanden væk, to med forskellig farve trækker i hinanden. Prøv med to magneter først. Nederst tegner barnet fire ting, det har prøvet, og farver, om de sad fast.',
        b: [kies({ n: 3, k: 2, h: 366, leadW: 230, picMax: 104, free: true, namen: false, dubbel: 2, bank: [['rb', 1], ['rr', 0], ['br', 1], ['bb', 0], ['rb-o', 1], ['bb-o', 0], ['rr-o', 0], ['br-o', 1]].map(([k, ok]) => ({ say: 'Hvad gør de to magneter?', lead: 'g:magneter#' + k, r: ok ? TREK : STOED, x: [ok ? STOED : TREK] })) }), vrij(() => ({ html: `<div style="display:flex;gap:12px;width:${V}px">${[0, 1, 2, 3].map(() => `<div style="flex:1 1 0;display:flex;flex-direction:column;gap:8px"><div class="vk-draw" data-dk-box data-vk-draw="1" style="position:relative;height:200px"></div>${cell(`<div style="display:flex;gap:16px;align-items:center">${['o:aimant', 'x:magneetleeg'].map((q) => `<div style="display:flex;flex-direction:column;align-items:center;gap:4px">${pic(q, 52, 52, K.again)}${K.RING(T.ink)}</div>`).join('')}</div>`, 'height:104px;padding:4px')}</div>`).join('')}</div>` }))], key: 'De fire tegnefelter har ikke ét rigtigt svar: Barnet tegner det, I har prøvet.', praat: 'Kan magneten trække en clips gennem et stykke papir?' },
    ],
  });

/* ---------------------------------------------------------------- K-974 */
const TAL = ['', 'én', 'to', 'tre', 'fire', 'fem', 'seks', 'syv', 'otte', 'ni'];
const LAST = (b, n) => [`båden med ${TAL[n]} ${n === 1 ? 'kugle' : 'kugler'}`, `x:laad#${b}-${n}`];
p('K-974', 'baad', 'Hvilken båd bærer mest?',
  ['I hvilken båd er der flest kugler? Sæt ring om én båd i hver række.', 'Færrest kugler er nummer 1. Skriv 1, 2, 3 og 4.', 'Hvor mange kugler kan båden bære? Gæt, og prøv. Tegn nederst den stærkeste båd.'],
  'Barnet bygger små både af folie, mælkekarton eller bark, lægger kugler i dem én ad gangen, tæller og finder ud af, hvilken båd der bærer mest.', 'Jeg prøver, hvilken form på båden der bærer mest.',
  {
    letop: 'Kugler er ikke for børn, der stadig putter ting i munden. Tæl kuglerne op i kassen igen sammen. En voksen er ved vandet hele tiden.',
    weten: 'Når bådene er lavet af lige meget folie, bærer en bred båd med høje sider som regel mere end en smal eller helt flad båd.',
    lv: [
      { zo: 'Lav forsøget først: Form to stykker folie, der er lige store, til en smal og en bred båd, og læg kugler i én ad gangen. På arket tæller barnet kuglerne i bådene og sætter ring om den båd, der har flest.',
        b: [kies({ n: 4, k: 3, h: 690, picMax: 150, free: true, namen: false, bank: [[7, 4, 2], [6, 3, 5], [8, 5, 3], [5, 2, 4], [9, 6, 3], [7, 5, 6], [4, 1, 3], [8, 6, 7]].map(([r, ...x], i) => ({ say: 'I hvilken båd er der flest kugler?', r: LAST(i % 3, r), key: `båden med ${TAL[r]} kugler`, x: x.map((q, j) => LAST((i + j + 1) % 3, q)) })) })], praat: 'Hvad sker der, når der kommer én kugle for meget i båden?' },
      { zo: 'Barnet tæller kuglerne i hver båd. Båden med færrest kugler er nummer 1. Så skriver barnet 2, 3 og 4.',
        b: [orde({ cols: 2, h: 690, namen: false, rijen: [[2, 4, 5, 8], [1, 3, 6, 7], [3, 4, 6, 9], [2, 5, 6, 7], [1, 4, 7, 8]].map((l, i) => l.map((n, j) => ({ w: LAST(0, n)[0], p: LAST((i + j) % 3, n)[1] }))) })], praat: 'Hvor mange kugler er der i båd nummer 1 og 2 tilsammen?' },
      { zo: ['', '', '', '', ' I feltet med nummer 2 er der ingen båd: Dér tegner barnet en båd, I selv har formet.'].map((ekstra) => 'Barnet gætter, hvor mange kugler båden kan bære, og tegner lige så mange streger i feltet med spørgsmålstegnet. Så lægger det kugler i én ad gangen, til båden synker. I feltet med øjet tegner det en streg for hver kugle, båden kunne bære.' + ekstra),
        b: [vrij((env) => { const F = [[0, 1], [2, 0], [1, 2], [0, 1, 2], [2, -1]][(nr(env) - 1) % 5], H = F.length === 3 ? 104 : 160; return { html: `<div style="display:flex;flex-direction:column;gap:12px;width:${V}px">${F.map((q, i) => `<div style="display:flex;gap:12px;align-items:center;height:${H}px;width:${V}px">${num(i + 1)}${q < 0 ? '<div class="vk-draw" data-dk-box data-vk-draw="1" style="position:relative;width:150px;height:150px;flex-shrink:0"></div>' : cell(pic(`x:laad#${q}-0`, Math.min(130, H - 12), Math.min(130, H - 12)), `width:150px;height:${H - 6}px;padding:4px`)}${['x:denk', 'x:kijk'].map((q) => `<div class="vk-draw" data-dk-box data-vk-draw="1" style="position:relative;flex:1 1 0;height:${H - 4}px"><div style="position:absolute;left:6px;top:6px">${pic(q, 56, 56, K.again)}</div></div>`).join('')}</div>`).join('')}</div>`, words: F }; }), teken({ h: 340 })], key: 'Forsøget giver svaret.', praat: 'Hvad ændrede I ved båden? Bar den så mere eller mindre?' },
    ],
  });

/* ---------------------------------------------------------------- K-055 */
add({ mPose: ['en plastpose', 'o:sachet'], mFolie: ['alufolie', 'o:alu'], mVoks: ['en voksdug', 'g:voksdug'], mRegn: ['en regnfrakke', K.D.regnjakke[1] + '~1'], mFlaske: ['en plastflaske', 'su/panttipullo'], mServiet: ['en papirserviet', 'm:papirserviett'], mRulle: ['køkkenrulle', 'o:essuietout'], mStof: ['et håndklæde', 'x:handdoek'], mUld: ['uldgarn', 'w:garn'], mPapir: ['papir', K.D.papir[1] + '~1'], mSok: ['strømper', 'w:strumpor'], mPap: ['pap', 'o:mat#carton'], mBluse: ['en T-shirt', K.D.tshirt[1] + '~1'], hSko: ['hjemmesko', 'clothing/slippers~2'], mPude: ['en pude', K.D.pude[1] + '~1'] });
const TAET = ['mPose', 'mFolie', 'mVoks', 'mRegn', 'mFlaske'], SUGER = ['mServiet', 'mRulle', 'mStof', 'mUld', 'mPapir', 'mPap'];
p('K-055', 'vandtaet', 'Vandtæt eller ej? En regnfrakke til bamsen',
  ['Dryp tre dråber. Bliver vandet oven på? Farv den rigtige ring.', 'Er det vandtæt? Farv den rigtige ring. Hjælp så bamsen: Sæt ring om det, der holder den tør.', 'Hvad skal vi bruge? Sæt ring om det. Tegn så bamsen helt tør i regnen.'],
  'Barnet drypper vand på forskellige materialer, ser, om de er vandtætte eller suger vand, og vælger det, der passer til opgaven.', 'Jeg undersøger, hvad der er vandtæt, og hvad der suger vand.',
  {
    letop: 'En plastpose kommer aldrig over hovedet, heller ikke på bamsen. Tør vand op fra gulvet med det samme.',
    lv: [
      { zo: 'Barnet drypper tre dråber vand på hvert materiale med en pipette eller et sugerør, altid tre: Så er det en ærlig prøve. Bliver vandet oven på som en lille kugle, eller bliver materialet vådt? Barnet farver ringen.',
        b: [tabel({ n: 4, h: 690, headH: 160, colPx: 114, leadW: 150, kop: [['taet', 'vandet bliver oven på', 'o:gouttesur#oui'], ['suger', 'suger vand', 'o:gouttesur#non']], bak: [TAET, SUGER] })], weten: 'Bliver dråben liggende et øjeblik på stoffet, så tryk let med fingeren, og se på bagsiden.', praat: 'Mærk på bagsiden: Er den våd?' },
      { zo: 'Lav den samme prøve med fem materialer, og sig ordet: Vandtæt betyder, at vandet ikke kommer igennem. Nederst regner det: Barnet vælger det, der holder bamsen tør.',
        b: [tabel({ n: 5, h: 520, headH: 112, colPx: 72, kop: [['taet', 'vandtæt', 'o:gouttesur#oui'], ['suger', 'suger vand', 'o:gouttesur#non']], sizes: [[2, 3], [2, 3]], bak: [TAET.filter((q) => q !== 'mRegn'), SUGER] }), kies({ n: 1, k: 3, h: 146, picMax: 122, leadW: 150, namen: false, bank: [{ say: 'Det regner. Hvad holder bamsens krop tør?', lead: 'o:ourspluie#1', r: 'mRegn', x: ['troje', 'mBluse'] }, { say: 'Bamsen går i vandpytter. Hvad holder fødderne tørre?', lead: 'spring/puddle', r: 'gummistovler', x: ['hSko', 'mSok'] }, { say: 'Det regner. Hvad kan bamsen gå under?', lead: 'o:ourspluie#1', r: 'paraply', x: [['et håndklæde', 'x:handdoek~2'], ['pap', 'o:mat#carton~2']] }] })], praat: 'Hvad er din regnjakke lavet af? Hvad er dine støvler lavet af?' },
      { zo: 'Læs, hvad der er brug for. Skal materialet holde vandet ude, eller skal det suge vandet op? Barnet sætter ring om billedet. Nederst tegner det bamsen i regnen med alt det, der holder den tør.',
        b: [kies({ n: 4, k: 3, h: 530, picMax: 122, free: true, bank: [
          { say: 'Der er spildt vand på bordet. Hvad tørrer vi op med?', r: 'mRulle', x: ['mFolie', 'mPose', 'mFlaske'] }, { say: 'Hulen udenfor skal have et tag, når det regner.', r: 'mVoks', x: ['mPap', 'mStof', 'mUld'] }, { say: 'Bogen skal være tør i den våde taske. Hvad lægger vi den i?', r: 'mPose', x: ['mServiet', 'mSok', 'mBluse'] }, { say: 'Hænderne er våde. Hvad tørrer vi dem i?', r: 'mStof', x: ['mVoks', 'mFolie', 'mFlaske'] },
          { say: 'Barnet går gennem vandpytterne. Hvad tager det på fødderne?', r: 'gummistovler', x: ['hSko', 'mSok', 'mPude'] }, { say: 'Kinden er våd. Hvad tørrer vi den helt blidt med?', r: 'mServiet', x: ['mFolie', 'mPose', 'mVoks'] }, { say: 'Vi skal have vand med på tur. Hvad hælder vi det i?', r: 'mFlaske', x: ['mPap', 'mSok', 'mServiet'] },
        ] }), teken({ h: 136 })], weten: 'En regnfrakke af køkkenrulle ville blive gennemblødt, og en karklud af plast ville ikke tørre noget op.', praat: 'Var en paraply af papir en god idé?' },
    ],
  });
module.exports = LIST;
