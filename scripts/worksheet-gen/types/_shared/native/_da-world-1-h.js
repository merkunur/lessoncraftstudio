/**
 * _da-world-1-h.js: 1. klasse, at undre sig (en ven, hvad er rigtigt, ærlig, hvordan begyndte verden) and the stories of the Bible
 * (Skabelsen, Noa, David, det mistede får). Told as "Bibelen fortæller", in our own words; nobody is asked what he or she believes.
 */
'use strict';
const D = require('./_da-world-1-art.js');
module.exports = (K) => {
  const P = [], JN = ['ja', 'nej'], ORD = 'Hvad sker først i fortællingen?', etap = (L) => L;

  P.push({ id: 'G1-978', per: 2, title: 'Samtalekredsen: Hvad er en ven?', but: 'Tænke selv, lytte til andre og fortælle, hvordan en ven er.',
    ins: ['Er du enig? Sæt ring om ét ansigt. Tal om det. Tegn en god ven.', 'Sæt ring om din mening før og efter samtalen. Sæt kryds. Tegn.', 'Sæt ring om din mening før og efter samtalen. Skriv hvorfor. Tegn.'],
    how: 'Sid i en kreds. Læs én sætning ad gangen, og lad alle vælge et ansigt først. Den, der taler, holder en bold. Spørg: Hvorfor tænker du det? Kan man se det på en anden måde? Vælg igen til sidst.',
    know: 'Her er der ikke ét rigtigt svar. Det er fint at skifte mening, når man har tænkt sig om.',
    safe: 'Brug ikke navne på børn i klassen. Måske er der et barn, som ikke har en ven lige nu. Tal om, at man altid kan få nye venner.',
    lv: (lv, c) => {
      const T = ['En ven er altid enig med mig.', 'Man kan skændes med en ven.', 'En ven kan være meget ældre end mig.', 'Et dyr kan være en ven.', 'En god ven siger altid sandheden.', 'Man kan have mange venner.', 'Man kan have en ven, man aldrig har set.'];
      const L = c.prends(T, lv === 1 ? 2 : 3), F = [['w:hallermedW', 'enig'], ['w:vetinteW', 'ved ikke'], ['w:hallerinteW', 'uenig']];
      const ark = c.ark(lv === 1 ? 'Hvad mener du? Sæt ring om ét ansigt.' : 'Hvad mener du? Sæt ring om et ansigt før og efter samtalen.', L, lv === 1 ? F : F.concat(F), { faces: true, group: lv === 1 ? null : ['før', 'efter'], colW: lv === 1 ? 92 : 66, min: 66, max: 96, key: 'Der er ikke ét rigtigt svar.' });
      if (lv === 1) return [ark, c.dessine('Hvad gør en god ven? Tegn.', '', { min: 240, max: 380 })];
      if (lv === 2) return [ark, c.liste('Hvad skete der i samtalen? Du må sætte flere krydser.', ['Jeg lyttede til en anden.', 'Jeg sagde, hvad jeg tænker.', 'Jeg skiftede mening.', 'Jeg mener det samme som før.'], { cols: 2, min: 50, max: 64 }), c.dessine('Hvad gør en god ven? Tegn.', '', { min: 90, max: 190 })];
      return [ark, c.ecris('Vælg én sætning. Hvad mener du, og hvorfor?', 3, 'Det mener jeg, fordi'), c.dessine('Tegn det, du tænker på.', '', { min: 92, max: 170 })];
    } });

  P.push({ id: 'G1-979', per: 2, title: 'Hvad er rigtigt at gøre?', but: 'Tænke over, hvad der er rigtigt, og finde en god slutning.',
    ins: ['Hør historierne. Hvad kan du gøre? Sæt kryds. Tegn en slutning.', 'Hør historierne. Hvad kan du gøre? Sæt kryds. Vælg én, og tegn slutningen.', 'Læs historierne. Hvad kan du gøre? Sæt kryds. Skriv, hvorfor det er rigtigt.'],
    how: 'Læs historien, og lad børnene spille slutningen. Prøv flere slutninger. Spørg: Hvordan føles det for den anden? Ville du gerne have, at nogen gjorde det mod dig?',
    know: 'I mange religioner og livssyn findes den samme tanke: Gør mod andre, som du gerne vil have, at de gør mod dig. Der er tit flere gode løsninger. I samtalen er alle gode ideer velkomne.',
    safe: 'En god hemmelighed, for eksempel om en gave, må man gerne gemme på. En hemmelighed, der gør ondt i maven, skal man altid fortælle til en voksen.',
    lv: (lv, c) => {
      const V = [['!tier', 'Du finder en tier på gulvet i garderoben.', ['Jeg giver den til min lærer.', 'Jeg spørger, hvem der har tabt den.'], ['Jeg putter den i lommen.', 'Jeg køber slik for den.']], ['k:ensam', 'Et barn må ikke være med i legen.', ['Jeg siger: »Kom og leg med os!«', 'Jeg henter en voksen.'], ['Jeg siger, at der ikke er plads til flere.', 'Jeg griner sammen med de andre.']], ['!knustvase', 'Du har ødelagt en vase. Ingen så det.', ['Jeg siger, at det var mig.', 'Jeg henter en voksen og fortæller det.'], ['Jeg siger, at det var hunden.', 'Jeg gemmer skårene.']], ['!viimeinenpulla', 'To børn vil have den sidste bolle.', ['Vi deler bollen i to.', 'Vi trækker lod om den.'], ['Jeg tager den og løber.', 'Den stærkeste får den.']]];
      const k = lv === 1 ? 2 : 3, L = c.prends(V, k), at = c.to(k), V3 = [['En ven har fortalt dig en hemmelighed om en gave. Hvad gør du?', 'Jeg tier stille om gaven.', ['Jeg fortæller det til hele klassen.', 'Jeg skriver det på tavlen.']], ['Du får for mange penge tilbage i butikken. Hvad gør du?', 'Jeg giver pengene tilbage.', ['Jeg løber hurtigt hjem.', 'Jeg siger, at det er mine penge.']], ['Du har lovet at lege med Ida, men nu vil Noah også lege. Hvad gør du?', 'Jeg spørger, om vi kan lege alle tre.', ['Jeg går fra Ida uden at sige noget.', 'Jeg siger, at Ida er kedelig.']], ['En ven har glemt sin mad. Hvad gør du?', 'Jeg går med ham hen til en voksen.', ['Jeg spiser min mad lige foran ham.', 'Jeg siger, at det er hans egen skyld.']], ['Du sagde noget grimt til din søster. Hvad gør du?', 'Jeg siger undskyld.', ['Jeg siger det en gang til.', 'Jeg lader, som om hun hørte forkert.']]];
      const q = K.ask('Hvad kan du gøre? Sæt kryds.', L.map(([f, t, g, d], i) => { const o = d.slice(0, 1), r = at[i]; o.splice(r, 0, c.un(g.concat(g, g).slice(0, 5))); return { q: t, f: c.fig(f), o, r }; }), { stack: true, min: 88, max: 140 });
      if (lv === 1) return [q, c.dessine('Hvordan ender historien? Tegn.', '', { min: 200, max: 330 })];
      if (lv === 2) return [q, c.dessine('Vælg én historie. Tegn slutningen.', '', { min: 130, max: 260 })];
      return [c.q('Hvad kan du gøre? Sæt kryds.', V3, 3, { stack: true }), c.ecris('Vælg én historie. Hvorfor er det rigtigt at gøre sådan?', 2, 'Det er rigtigt, fordi')];
    } });

  P.push({ id: 'G1-654', replaces: true, per: 1, title: 'Ærlig, hjælpsom og retfærdig', but: 'Kende forskel på at være ærlig, hjælpsom og retfærdig.',
    ins: ['Er det godt gjort? Sæt ring om. Tegn en gang, hvor du hjalp nogen.', 'Hvilket ord passer? Træk streger. Hvad gør du? Sæt kryds.', 'Hvilket ord passer? Skriv. Hvad gør du? Sæt kryds. Skriv om dig selv.'],
    how: 'Læs en situation, og stop før slutningen. Spørg: Hvad kan barnet gøre? Hvordan føles det for den anden? Vælg ét ord, som klassen øver hele ugen.',
    know: 'Retfærdigt er ikke altid, at alle får lige meget. Et barn med et brækket ben må gerne tage elevatoren. Alle laver fejl. Så kan man sige sandheden og prøve at gøre det godt igen.',
    lv: (lv, c) => {
      const ja = [['k:hjalpupp', 'Jeg hjælper min ven op.'], ['k:delar', 'Jeg låner mine farver ud.'], ['k:b6', 'Vi skiftes til at gynge.'], ['!lommebokgi', 'Jeg giver pungen tilbage.'], ['k:trostar', 'Jeg trøster min ven.']], nej = [['k:knuffar', 'Jeg skubber i køen.'], ['6:sol-cache', 'Jeg gemmer en andens ting.'], ['k:skrattar', 'Jeg griner ad en anden.'], ['k:river', 'Jeg vælter en andens tårn.']];
      const R = [['!lommebokgi', 'Barnet giver pungen tilbage.', '', 'ærlig', 'pungen', 'ærlig'], ['k:hjalpupp', 'Barnet løfter en ven op.', '', 'hjælpsom', 'ven op', 'hjælpsom'], ['k:b6', 'Børnene skiftes til at gynge.', '', 'retfærdig', 'gynge', 'retfærdig']];
      const q = [['Din bold knuser en rude. Ingen så det. Hvad er ærligt?', 'Jeg siger, at det var mig.', ['Jeg siger, at det var vinden.', 'Jeg løber hjem.']], ['En ny elev kan ikke finde garderoben. Hvordan hjælper du?', 'Jeg viser vej.', ['Jeg siger: »Find den selv.«', 'Jeg griner ad ham.']], ['Der er seks boller til tre børn. Hvad er retfærdigt?', 'Vi får to boller hver.', ['Den største får fire boller.', 'Den, der kommer først, får alle boller.']], ['Du kom til at vælte en vens tårn. Han så det ikke. Hvad er ærligt?', 'Jeg fortæller ham det.', ['Jeg giver en anden skylden.', 'Jeg skynder mig væk.']]];
      const hul = [['!lommebokgi', 'Barnet giver pungen tilbage. Barnet er', 'ærlig'], ['k:hjalpupp', 'Barnet løfter en ven op. Barnet er', 'hjælpsom'], ['k:b6', 'Børnene skiftes til at gynge. Barnet er', 'retfærdig']].map(([f, t, a]) => [f, t.replace(/Barnet er$/, 'Det er'), { 'ærlig': 'ærligt', hjælpsom: 'hjælpsomt', 'retfærdig': 'retfærdigt' }[a]]);
      if (lv === 1) return [c.vf('Er det godt gjort? Sæt ring om.', ja, nej, 4, { labels: JN, min: 66, max: 84 }), c.dessine('Tegn en gang, hvor du hjalp nogen.', '', { min: 190, max: 300 })];
      if (lv === 2) return [c.relie('Hvordan er barnet? Træk streger.', R, 3, { min: 74, max: 90, lw: 370, rw: 210 }), c.q('Hvad gør du? Sæt kryds.', q, 2, { stack: true })];
      return [c.mots('Hvilket ord passer? Skriv.', hul, 3, { min: 62, max: 78 }), c.q('Hvad gør du? Sæt kryds.', q, 1, { stack: true }), c.ecris('Hvornår har du hjulpet nogen?', 2, 'Jeg hjalp')];
    } });

  P.push({ id: 'G1-980', per: 2, title: 'Hvordan begyndte verden? Mange svar', but: 'Lytte til forskellige svar på, hvordan verden begyndte, og undre sig.',
    ins: ['Hør børnenes svar. Hvilket billede passer? Træk streger. Tegn.', 'Hør børnenes svar. Hvilket billede passer? Træk streger. Sæt kryds.', 'Fortælling eller forskning? Sæt ring om. Tegn. Skriv et spørgsmål.'],
    how: 'Læs de fire svar lige roligt, og vis respekt for dem alle. Spørg bagefter: Hvad undrer du dig over?',
    know: 'Mennesker har altid spurgt om dette. Bibelen fortæller, at Gud skabte verden. Koranen fortæller, at Allah skabte verden. Forskere har regnet ud, at universet er næsten 14 milliarder år gammelt. For mange, der tror på Gud, passer det fint sammen.',
    safe: 'Et barn behøver ikke at sige, hvad det tror på. »Jeg ved det ikke« er også et godt svar.',
    read: ['Freja siger: »Bibelen fortæller, at Gud skabte verden.« Yusuf siger: »Koranen fortæller, at Allah skabte verden.« Emil siger: »Jeg tror på det, forskerne har fundet ud af: Først var alting meget varmt og tæt, og så bredte det sig ud.« Alma siger: »Jeg ved det ikke. Jeg undrer mig.«'],
    lv: (lv, c) => {
      const R = [['', 'Freja: »Bibelen fortæller, at Gud skabte verden.«', '!bibelen', '', 'Freja', 'Bibelens fortælling'], ['', 'Yusuf: »Koranen fortæller, at Allah skabte verden.«', 'su/koranen', '', 'Yusuf', 'Koranen'], ['', 'Emil: »Forskerne siger, at alting først var varmt og tæt.«', '!smell', '', 'Emil', 'forskernes svar'], ['', 'Alma: »Jeg ved det ikke. Jeg undrer mig.«', 'w:vetinteW', '', 'Alma', 'jeg ved det ikke']];
      const m = (n, a, b) => c.relie('Hvilket billede passer til svaret? Træk streger.', n < 4 ? [R[0], R[1], R[2 + (c.no % 2)]] : R, n, { lw: 420, rw: 170, min: a, max: b, figMax: 84, fri: true });
      const q = [['»Vi læser om det i kirken.«', 'Freja', ['Emil', 'Alma']], ['»Vi læser om det i moskeen.«', 'Yusuf', ['Alma', 'Emil']], ['»Man kan måle det med store kikkerter.«', 'Emil', ['Freja', 'Yusuf']], ['»Jeg tænker stadig over det.«', 'Alma', ['Freja', 'Emil']]];
      if (lv === 1) return [m(3, 92, 112), c.dessine('Hvad undrer du dig over? Tegn.', '', { min: 200, max: 340 })];
      if (lv === 2) return [m(4, 84, 100), c.q('Hvem kunne også sige det? Sæt kryds.', q, 2)];
      const fo = ['Gud skabte lyset på den første dag.', 'Allah skabte himlen og jorden.', 'Gud hvilede på den syvende dag.', 'Gud skabte dyrene på den sjette dag.'].map((t) => ['', t]), fk = ['Universet er næsten 14 milliarder år gammelt.', 'Først var alting meget tæt og varmt.', 'Jorden er meget ældre end dinosaurerne.', 'Universet bliver ved med at vokse.'].map((t) => ['', t]);
      return [c.tri('Er det fra en religions fortælling, eller er det forskning? Sæt ring om.', ['fortælling', 'forskning'], [fo, fk], 4, { min: 46, max: 58 }), c.dessine('Hvad undrer du dig over i verden? Tegn.', '', { min: 130, max: 230 }), c.ecris('Skriv et stort spørgsmål om verden.', 2, '')];
    } });

  const SK = [['!dag1', 'lys og mørke'], ['!dag2', 'himlen'], ['!dag3', 'jord, hav og planter'], ['!dag4', 'sol, måne og stjerner'], ['!dag5', 'fisk og fugle'], ['!dag6', 'dyr og mennesker'], ['!dag7', 'Gud hviler.']];
  P.push({ id: 'G1-179', slug: 'creation-in-seven-days', en: { title: 'The Creation: Seven Days in the Bible', instruction: 'Hear the story. What belongs to the day? Draw lines. Draw one day.', l: ['Hear the story. What belongs to the day? Draw lines. Draw one day.', 'Hear the story. Which day is it? Write the numbers. Check the answer.', 'Hear the story. Write the days in order, 1 to 7. Write about one day.'] }, per: 2,
    title: 'Skabelsen: Bibelen fortæller om syv dage', but: 'Genfortælle Bibelens fortælling om de syv dage i rækkefølge.',
    ins: ['Hør fortællingen. Hvad hører til dagen? Træk streger. Tegn en dag.', 'Hør fortællingen. Hvilken dag er det? Skriv tallet. Sæt kryds.', 'Hør fortællingen. Skriv dagene fra 1 til 7. Sæt kryds. Skriv om én dag.'],
    how: 'Læs fortællingen langsomt, og vis en finger for hver dag. Del derefter dagene ud til syv små grupper, som tegner eller viser deres dag. Tal til sidst: Hvorfor mon Gud hviler i historien?',
    know: 'Det er den første fortælling i Bibelen, i Første Mosebog. Den er vigtig for både jøder og kristne. Også Koranen fortæller, at Gud skabte verden. Fortællingen handler om, at verden er god.',
    safe: 'Sig »Bibelen fortæller«. Børnene lærer en fortælling at kende og skal ikke sige, om de tror på den.',
    read: ['Bibelen fortæller: Den første dag skabte Gud lyset og skilte det fra mørket. Den anden dag skabte han himlen. Den tredje dag kom den tørre jord frem af havet, og der voksede planter og træer. Den fjerde dag kom solen, månen og stjernerne. Den femte dag kom fiskene i havet og fuglene i luften. Den sjette dag kom dyrene på land og menneskene. Den syvende dag hvilede Gud.'],
    lv: (lv, c) => {
      const D7 = ['første', 'anden', 'tredje', 'fjerde', 'femte', 'sjette', 'syvende'], fire = [[0, 2, 3, 6], [0, 1, 4, 5], [1, 2, 4, 6], [0, 3, 4, 5], [1, 3, 5, 6]][(c.no - 1) % 5];
      const q = [['Hvad kommer lige efter solen og månen?', 'fiskene og fuglene', ['menneskene', 'lyset']], ['Hvad er der, før der er planter?', 'himlen', ['fuglene', 'menneskene']], ['Hvornår kommer menneskene?', 'samme dag som dyrene på land', ['før solen og månen', 'samme dag som lyset']], ['Hvad gør Gud til sidst?', 'Han hviler.', ['Han skaber lyset.', 'Han skaber havet.']], ['Hvad kommer allerførst?', 'lyset', ['fiskene', 'planterne']]];
      if (lv === 1) return [c.relie('Hvad fortæller Bibelen om dagen? Træk streger.', fire.map((i) => ['', `Den ${D7[i]} dag`, SK[i][0], SK[i][1], `dag ${i + 1}`, SK[i][1]]), 4, { min: 74, max: 92, lw: 210, rw: 370, fri: true }), c.dessine('Tegn den dag, du bedst kan lide.', '', { min: 150, max: 280 })];
      if (lv === 2) { const giv = [[0, 3, 6], [0, 2, 5], [1, 3, 6], [0, 4, 6], [1, 4, 5]][(c.no - 1) % 5], rest = [0, 1, 2, 3, 4, 5, 6].filter((i) => !giv.includes(i)); return [{ ...c.art('Tre dage har fået deres tal.', (px) => `<div style="display:flex;gap:10px;width:675px;height:${px}px">${giv.map((i) => `<div class="l2-card" style="flex:1 1 0;min-width:0;display:flex;align-items:center;gap:8px;padding:0 10px"><span class="s1-word" data-dk-box style="font-size:26px">${i + 1}</span>${K.S.fig(K.fig(SK[i][0]), px - 26, i)}<span class="w1-cap" data-dk-box style="font-size:15px;line-height:1.15">${SK[i][1]}</span></div>`).join('')}</div>`, { min: 78, max: 88, words: giv }), plain: true }, c.lettres('Hvilken dag er det? Skriv de fire tal, der mangler.', c.melange(rest).map((i) => [SK[i][1], String(i + 1), SK[i][1], SK[i][0]]), { cols: 2, min: 80, max: 104, figMax: 92 }), c.q('Hvad fortæller Bibelen? Sæt kryds.', q, 1)]; }
      return [c.etapes(ORD.replace('sker', 'kommer') + ' Skriv 1 til 7.', SK.map(([f, t]) => [f, t, t]), { cols: 2, min: 68, max: 80 }), c.q('Hvad fortæller Bibelen? Sæt kryds.', q, 1), c.ecris('Vælg en dag. Hvad sker der den dag?', 2, 'Den')];
    } });

  const NOA = [['su/bibel-noa-1', 'Noa bygger en ark.', 'bygger'], ['su/bibel-noa-2', 'Dyrene kommer to og to.', 'dyrene'], ['su/bibel-noa-3', 'Det regner og regner.', 'regner'], ['su/bibel-noa-4', 'Duen kommer med et olivenblad, og regnbuen ses.', 'regnbuen']];
  P.push({ id: 'G1-981', per: 2, title: 'Noas ark', but: 'Genfortælle historien om Noa og sige, hvad regnbuen betyder i den.',
    ins: ['Hør fortællingen. Hvad sker først? Skriv 1, 2 og 3. Tegn to dyr.', 'Hør fortællingen. Skriv 1 til 4. Sæt kryds ved svaret.', 'Hør fortællingen. Skriv 1 til 6. Sæt kryds. Skriv et løfte.'],
    how: 'Læs højt med lyde: hammerslag, regn og stilhed. Børnene er dyr, der går to og to ind i arken.',
    know: 'Fortællingen står i Bibelen, og jøder, kristne og muslimer kender den. I Koranen hedder Noa Nuh. For mange handler den om håb og om at passe på alt, der lever.',
    safe: 'Nogle børn tænker på dem, der ikke kom med i arken. Lyt til dem, og mind om, at det er en gammel fortælling.',
    read: ['Bibelen fortæller, at Gud bad Noa om at bygge et stort skib, en ark. Dyrene kom to og to og gik om bord. Så regnede det i fyrre dage, og vandet steg. Arken flød sikkert på vandet. Til sidst sank vandet. Noa sendte en due ud, og den kom tilbage med et olivenblad. På himlen stod en regnbue. Den var tegn på et løfte fra Gud: Sådan en oversvømmelse skal aldrig komme igen.'],
    lv: (lv, c) => {
      const q = [['Hvad er regnbuen tegn på i fortællingen?', 'et løfte', ['en ny storm', 'en lang vinter']], ['Hvad sker der, da regnen er holdt op?', 'Vandet synker.', ['Vandet stiger.', 'Det bliver vinter.']], ['Hvor mange dage regner det?', 'fyrre', ['to', 'hundrede']], ['Hvem beder Noa om at bygge?', 'Gud', ['en konge', 'naboen']], ['Hvad er en ark i fortællingen?', 'et stort skib', ['et højt tårn', 'en lang bro']]];
      const tre = [[0, 1, 3], [0, 2, 3], [1, 2, 3], [0, 1, 2], [0, 1, 3]][(c.no - 1) % 5].map((i) => NOA[i]);
      if (lv === 1) return [c.ordre(ORD + ' Skriv 1, 2 og 3.', tre, { max: 240 }), c.dessine(c.un(['Tegn to dyr, der går om bord i arken.', 'Tegn to fugle på vej til arken.', 'Tegn to dyr med pels på vej til arken.', 'Tegn duen med bladet.', 'Tegn regnbuen over arken.']), '', { min: 230, max: 360 })];
      if (lv === 2) return [c.ordre(ORD + ' Skriv 1 til 4.', NOA, { cols: 2, min: 116, max: 140 }), c.q('Hvad hører vi i fortællingen? Sæt kryds.', q, 3)];
      return [c.etapes(ORD + ' Skriv 1 til 6.', [['Noa får besked på at bygge.', 'besked'], ['Noa bygger en ark.', 'bygger'], ['Dyrene kommer to og to.', 'dyrene'], ['Det regner og regner.', 'regner'], ['Duen kommer med et olivenblad.', 'duen'], ['Regnbuen ses på himlen.', 'regnbuen']].map(([t, k]) => ['', t, k]), { cols: 2, min: 52, max: 66 }), c.q('Hvad hører vi i fortællingen? Sæt kryds.', q, 2), c.ecris('Et løfte er noget, man holder. Skriv et løfte, du kan holde.', 2, 'Jeg lover,')];
    } });

  const DA5 = [['!david1', 'David passer får.', 'får'], ['!david2', 'Goliat råber ad alle.', 'råber'], ['!david3', 'David finder fem glatte sten.', 'sten'], ['!david4', 'David svinger sin slynge.', 'slynge'], ['!david5', 'Goliat falder, og David har vundet.', 'vundet']];
  P.push({ id: 'G1-178', slug: 'david-and-goliath', en: { title: 'David and Goliath', instruction: 'Hear the story. What happens first? Write 1, 2 and 3. Draw a time you were brave.', l: ['Hear the story. What happens first? Write 1, 2 and 3. Draw a time you were brave.', 'Hear the story. Write 1 to 5. Which words fit David? Check two or more.', 'Hear the story. Write 1 to 5. True or false? Circle it. Finish the sentence.'] }, per: 2,
    title: 'David og Goliat', but: 'Genfortælle historien om David og tale om at være lille og modig.',
    ins: ['Hør fortællingen. Skriv 1, 2 og 3. Tegn en gang, hvor du var modig.', 'Hør fortællingen. Skriv 1 til 5. Hvilke ord passer til David? Sæt kryds.', 'Hør fortællingen. Skriv 1 til 5. Rigtigt eller forkert? Sæt ring om. Skriv.'],
    how: 'Fortæl historien, og lad børnene stå på en stol som Goliat og sidde på hug som David. Tal om, hvordan man kan være bange og modig på samme tid.',
    know: 'Fortællingen står i Bibelen, i Første Samuelsbog. Mange nævner den, når den lille vinder over den store. David blev senere konge. Der er ikke ét rigtigt svar på, hvilke ord der passer til David: Lad børnene sige hvorfor.',
    safe: 'Det er en gammel fortælling. I dag løser vi en strid med ord, og man kaster aldrig med sten.',
    read: ['Bibelen fortæller: David var hyrde og passede sin fars får. En dag kom han hen til soldaterne. Der stod kæmpen Goliat og råbte, at han var den stærkeste. Alle var bange. David sagde: »Jeg går ud til ham.« Han fik en tung rustning på, men han kunne ikke gå i den. Så tog han den af og fandt fem glatte sten ved bækken. Han svingede sin slynge, og stenen ramte Goliats pande. Den store kæmpe faldt, og den lille hyrde havde vundet.'],
    lv: (lv, c) => {
      const tre = [[0, 2, 4], [1, 2, 3], [0, 1, 4], [1, 3, 4], [0, 2, 3]][(c.no - 1) % 5].map((i) => DA5[i]);
      const ja = ['Goliat råbte, at han var den stærkeste.', 'De andre soldater var bange.', 'Rustningen var for tung til David.', 'Stenen ramte Goliat i panden.'], nej = ['David var en kæmpe.', 'Goliat var bange for fårene.', 'David red på en hest.', 'David beholdt rustningen på.'];
      const ord = c.liste('Hvilke ord passer til David? Sæt kryds ved to eller flere.', c.melange(['modig', 'lille', 'bange', 'stærk', 'klog', 'hurtig']), { cols: 3, min: 46, max: 58 });
      if (lv === 1) return [c.ordre(ORD + ' Skriv 1, 2 og 3.', tre, { max: 240 }), c.dessine('Tegn en gang, hvor du var modig.', '', { min: 220, max: 340 })];
      if (lv === 2) return [c.etapes(ORD + ' Skriv 1 til 5.', DA5, { min: 58, max: 70 }), ord];
      return [c.etapes(ORD + ' Skriv 1 til 5.', DA5, { min: 56, max: 60 }), c.vf('Rigtigt eller forkert i fortællingen? Sæt ring om.', ja, nej, 3, { min: 38, max: 44 }), c.ecris('Skriv sætningen færdig.', 1, 'Jeg var modig, da jeg')];
    } });

  const FAAR = [['!sau1', 'Hyrden har hundrede får.', 'hundrede'], ['!sau2', 'Han ser, at ét får mangler.', 'mangler'], ['!sau3', 'Han leder, til han finder det.', 'leder'], ['!sau4', 'Han bærer det hjem og er glad.', 'hjem']];
  P.push({ id: 'G1-982', per: 2, title: 'Det mistede får', but: 'Genfortælle lignelsen om fåret og sige, hvad den kan betyde.',
    ins: ['Hør fortællingen. Hvad sker først? Skriv 1, 2 og 3. Tegn fåret.', 'Hør fortællingen. Skriv 1 til 4. Sæt kryds ved svaret.', 'Hør fortællingen. Skriv 1 til 6. Sæt kryds. Tegn og skriv.'],
    how: 'Læs fortællingen, og leg den: Ét barn er fåret, der gemmer sig, ét barn leder, og alle jubler, når fåret er fundet.',
    know: 'Det er en lignelse: en fortælling, der vil sige noget mere. Bibelen fortæller, at Jesus fortalte lignelser. Denne står i Lukasevangeliet, kapitel 15. Mange kristne siger, at den betyder: Alle er lige vigtige.',
    read: ['Bibelen fortæller, at Jesus sagde: En hyrde har hundrede får. En aften tæller han dem, og ét mangler. Han lader de nioghalvfems får stå og går ud for at lede. Han leder bag sten og buske, til han finder det. Han lægger fåret op på skuldrene og bærer det hjem. »Vær glade sammen med mig!« råber han til naboerne. »Jeg har fundet det får, der var blevet væk.«'],
    lv: (lv, c) => {
      const q = [['Hvad kan fortællingen betyde?', 'Hver eneste er vigtig.', ['Får bor bedst på en hede.', 'Man skal have mange dyr.']], ['Hvor mange får bliver tilbage, mens han leder?', 'nioghalvfems', ['to', 'ti']], ['Hvem råber hyrden til, da han kommer hjem?', 'naboerne', ['kongen', 'fårene']], ['Hvem fortalte historien?', 'Jesus', ['Noa', 'David']], ['Hvornår opdager hyrden, at ét får mangler?', 'da han tæller dem', ['da han spiser', 'da han vågner næste dag']]];
      const tre = [[1, 2, 3], [0, 1, 2], [0, 2, 3], [0, 1, 3], [1, 2, 3]][(c.no - 1) % 5].map((i) => FAAR[i]);
      if (lv === 1) return [c.ordre(ORD + ' Skriv 1, 2 og 3.', tre, { max: 240 }), c.dessine(c.un(['Tegn fåret, da det er hjemme igen.', 'Tegn det sted, hvor fåret har gemt sig.', 'Tegn hyrden med fåret på skuldrene.', 'Tegn naboerne, der er glade.', 'Tegn fåret helt alene.']), '', { min: 230, max: 360 })];
      if (lv === 2) return [c.ordre(ORD + ' Skriv 1 til 4.', FAAR, { cols: 2, min: 116, max: 176 }), c.q('Hvad hører vi i fortællingen? Sæt kryds.', q, 2)];
      return [c.etapes(ORD + ' Skriv 1 til 6.', [['Hyrden har hundrede får.', 'hundrede'], ['Han ser, at ét får mangler.', 'mangler'], ['Han går ud for at lede.', 'leder'], ['Han finder det mistede får.', 'finder'], ['Han lægger det op på skuldrene.', 'skuldre'], ['Han kommer hjem og er glad.', 'hjem']].map(([t, k]) => ['', t, k]), { cols: 2, min: 50, max: 62 }), c.q('Hvad hører vi i fortællingen? Sæt kryds.', q, 1), c.dessine('Tegn noget, du havde mistet og fandt igen.', '', { min: 90, max: 170 }), c.ecris('Hvordan føltes det?', 1, 'Jeg blev')];
    } });

  return P;
};
