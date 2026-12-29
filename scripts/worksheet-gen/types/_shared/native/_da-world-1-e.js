/**
 * _da-world-1-e.js: 1. klasse, dyrene hos os og sundhed (gård, kæledyr, hund og kat, dagens rytme, madpakke, tallerken, allergi).
 * The signals of dog and cat: Videncenter for Dyrevelfærd og Fødevarestyrelsen, Familiedyr og dyrevelfærd (0.-3. klasse).
 */
'use strict';
const D = require('./_da-world-1-art.js');
module.exports = (K) => {
  const P = [], JN = ['ja', 'nej'], Stort = (s) => s[0].toUpperCase() + s.slice(1);

  P.push({ id: 'G1-014', per: 2, title: 'Hane, høne og kylling: gårdens familier', but: 'Kende navnene på gårdens dyr: mor, far og unge.',
    ins: ['Hvilken unge hører til dyret? Træk streger. Hør gåden, og sæt kryds.', 'Skriv det navn, der mangler. Læs gåden, og sæt kryds.', 'Skriv det navn, der mangler. Læs gåden, og sæt kryds. Skriv en gåde.'],
    how: 'Leg gårdens familier: Hvert barn får et kort med et dyr og finder sin familie ved at sige dyrets lyd. Bagefter siger familien sine tre navne højt.',
    know: 'Mor, far og unge har hvert sit navn: ko, tyr og kalv; høne, hane og kylling; får, vædder og lam; so, orne og pattegris; hoppe, hingst og føl. Danmark har flere svin end mennesker.',
    lv: (lv, c) => {
      const F = [['farm animals/cow', 'ko', 'tyr', 'kalv', 'farm animals/calf'], ['farm animals/hen', 'høne', 'hane', 'kylling', 'farm animals/chick'], ['farm animals/sheep', 'får', 'vædder', 'lam', 'farm animals/lamb'], ['w:sugga', 'so', 'orne', 'pattegris', 'w:kulting'], ['w:sto', 'hoppe', 'hingst', 'føl', 'w:fol']];
      const q = [['Jeg galer højt om morgenen. Hvem er jeg?', 'hanen', ['hønen', 'ornen']], ['Jeg lægger æg. Hvem er jeg?', 'hønen', ['hanen', 'koen']], ['Jeg giver mælk og siger muh. Hvem er jeg?', 'koen', ['tyren', 'soen']]].concat(lv === 1 ? [['Jeg er kalvens far. Hvem er jeg?', 'tyren', ['vædderen', 'hingsten']], ['Jeg er lammets far. Hvem er jeg?', 'vædderen', ['ornen', 'hanen']]] : [['Jeg vrinsker og løber i galop. Hvem er jeg?', 'hoppen', ['fåret', 'soen']], ['Jeg grynter og roder i jorden. Hvem er jeg?', 'soen', ['koen', 'fåret']]]);
      const m = F.map(([a, mo, , u, b]) => [a, mo, b, u, mo, u]), L = c.melange(F);
      if (lv === 1) return [c.relie('Hvilken unge hører til dyret? Træk streger.', m, 4, { min: 80, max: 112, lw: 230, rw: 250 }), c.q('Hør gåden. Hvem er jeg? Sæt kryds.', q, 1)];
      if (lv === 2) return [c.no % 2 ? c.mots('Hvad hedder ungen? Skriv.', L.map(([, mo, fa, u, b]) => [b, `${Stort(mo)} og ${fa} har en unge:`, u]), 5, { min: 60, max: 74 }) : c.mots('Hvad hedder faren? Skriv.', L.map(([, mo, fa, u, b]) => [b, `${Stort(mo)} og ${u}. Far er en`, fa]), 5, { min: 60, max: 74 }), c.q('Hvem er jeg? Sæt kryds.', q, 1)];
      const hul = L.slice(0, 4).map(([a, mo, fa, u, b], i) => (i % 3 === 0 ? [b, `${Stort(mo)} og ${u}. Far er en`, fa] : i % 3 === 1 ? [b, `${Stort(fa)} og ${u}. Mor er en`, mo === 'får' ? 'får' : mo] : [b, `${Stort(mo)} og ${fa} har en unge:`, u])).map((x) => (x[2] === 'får' ? [x[0], x[1].replace('er en', 'er et'), x[2]] : x));
      return [c.mots('Skriv det navn, der mangler.', hul, 4, { min: 56, max: 66 }), c.q('Hvem er jeg? Sæt kryds.', q, 1), c.ecris('Skriv selv en gåde om et dyr på gården.', 2, '')];
    } });

  P.push({ id: 'G1-751', per: 2, title: 'Hvad får vi fra dyrene?', but: 'Fortælle, hvad mennesker får fra gårdens dyr.',
    ins: ['Hvad får vi fra dyret? Træk streger. Hvad kommer fra et dyr? Sæt kryds.', 'Hvad hører sammen? Træk streger. Rigtigt eller forkert? Sæt ring om.', 'Hvilket dyr er det? Skriv. Rigtigt eller forkert? Sæt ring om. Skriv.'],
    how: 'Tag ting med hjemmefra: en uldsok, en smørpakke, et æg og et glas honning. Børnene finder ud af, hvilket dyr hver ting kommer fra.',
    know: 'Af mælk laver man ost, smør og yoghurt. Vi får også kød og skind fra dyr. Nogle familier spiser ikke svinekød, og nogle spiser slet ikke kød. Det er noget, man bestemmer hjemme hos sig selv.',
    lv: (lv, c) => {
      const R = [['farm animals/cow', 'ko', 'P:mjolk', 'mælk', 'ko', 'mælk'], ['farm animals/hen', 'høne', 'breakfast/boiled_egg', 'æg', 'høne', 'æg'], ['farm animals/sheep', 'får', '!ull', 'uld', 'får', 'uld'], ['su/honungsbi', 'bi', 'breakfast/honey', 'honning', 'bi', 'honning']];
      const hvad = [['P:mjolk', 'mælk', 'At the Supermarket/cheese', 'ost'], ['!ull', 'uld', '2:ullvante', 'vante'], ['breakfast/boiled_egg', 'æg', '!eggerore', 'røræg']];
      const dyr = [['P:mjolk', 'mælk'], ['breakfast/boiled_egg', 'æg'], ['!ull', 'uld'], ['breakfast/honey', 'honning'], ['At the Supermarket/cheese', 'ost']], plante = [['vegetables/carrot', 'gulerod'], ['vegetables/potato', 'kartoffel'], ['fruits/apple', 'æble'], ['su/roggen', 'rug'], ['fruits/strawberry', 'jordbær']];
      const navn = [['', 'Den siger muh og giver mælk:', 'ko'], ['', 'Den lægger æg:', 'høne'], ['', 'Vi klipper ulden af det:', 'får'], ['', 'Den laver honning:', 'bi']];
      if (lv === 1) return [c.relie('Hvad får vi fra dyret? Træk streger.', R, 3, { min: 76, max: 104 }), c.coche('Hvad kommer fra et dyr? Sæt to krydser.', dyr, plante, 2, 2, { cols: 4, min: 130, max: 250 })];
      if (lv === 2) return c.no % 2 ? [c.relie('Hvad får vi fra dyret? Træk streger.', R, 4, { min: 66, max: 84 }), c.vf('Rigtigt eller forkert? Sæt ring om.', ['Ost bliver lavet af mælk.', 'Man kan strikke vanter af uld.', 'Fårets uld vokser ud igen.', 'Kyllingen kommer ud af et æg.'], ['Smør bliver lavet af æg.', 'En uldtrøje bliver lavet af honning.', 'Hanen lægger æg.', 'Æg vokser på marken.'], 4, { min: 46, max: 60 })]
        : [c.relie('Hvad bliver det til? Træk streger.', hvad, 3, { min: 72, max: 96 }), c.vf('Rigtigt eller forkert? Sæt ring om.', ['Hønen lægger æg.', 'Bier laver honning.', 'Fåret har uld.', 'Koen giver mælk.'], ['Hønen giver mælk.', 'Vi får uld fra hønen.', 'Bier laver ost.', 'Fåret lægger æg.'], 4, { min: 46, max: 60 })];
      return [c.mots('Hvilket dyr er det? Skriv navnet.', navn, 4, { min: 50, max: 62 }), c.vf('Rigtigt eller forkert? Sæt ring om.', ['Ost bliver lavet af mælk.', 'Man kan strikke vanter af uld.', 'Smør bliver lavet af fløde.', 'Der kan komme en kylling ud af et æg.'], ['Vi får uld fra hønen.', 'Yoghurt bliver lavet af æg.', 'Honning bliver lavet af mælk.', 'Ost bliver lavet af korn.'], 3, { min: 42, max: 52 }), c.ecris('Vælg et dyr på gården. Hvad får vi fra det?', 2, '')];
    } });

  P.push({ id: 'G1-761', per: 2, title: 'Vi passer et kæledyr', but: 'Fortælle, hvad et kæledyr har brug for for at have det godt.',
    ins: ['Hvad skal dyret bruge? Sæt to krydser. Tegn dyret, når det har det godt.', 'Hvad skal dyret bruge? Sæt tre krydser. Er det god pasning? Sæt ring om.', 'Sæt kryds. Hvor tit gør man det? Sæt kryds. Hvad er vigtigst? Skriv.'],
    how: 'Tal om, hvad et dyr skal bruge hver dag: mad, vand, ro, bevægelse og selskab. Et barn uden kæledyr vælger et dyr, det gerne vil skrive om.',
    know: 'Et dyr er ikke et legetøj, og en voksen har altid ansvaret for det. Hunde, kaniner og marsvin er flokdyr, som ikke bør være alene. Bliver et dyr sygt, skal det til dyrlæge.',
    lv: (lv, c) => {
      const A = c.un([
        ['katten', 'pets/cat', [['w:torrfoder', 'kattemad'], ['!kissanhiekka', 'kattebakke'], ['w:vattenskal', 'vand'], ['w:klosbrada', 'kradsebræt']], 'Katten får lov til at sove i fred.', 'Nogen trækker katten i halen.', 'Jeg renser kattebakken.', 'Vi vasker hele kattebakken.'],
        ['kaninen', 'pets/rabbit', [['1:foin', 'hø'], ['w:vattenskal', 'vand'], ['vegetables/cucumber', 'lidt grønt'], ['w:bur', 'et rent bur']], 'Kaninen bor sammen med en anden kanin.', 'Kaninen er alene en hel uge.', 'Jeg giver kaninen hø.', 'Vi vasker hele buret.'],
        ['hunden', 'pets/dog', [['su/futtersack', 'hundemad'], ['w:vattenskal', 'vand'], ['!band', 'en snor'], ['su/niche', 'et sted at sove']], 'Hunden kommer ud hver dag.', 'Hunden venter i en varm bil.', 'Jeg går tur med hunden og en voksen.', 'Vi vasker hundens tæppe.'],
        ['marsvinet', 'pets/guinea_pig', [['1:foin', 'hø'], ['w:vattenskal', 'vand'], ['vegetables/cucumber', 'lidt grønt'], ['w:bur', 'et rent bur']], 'Marsvinet bor sammen med et andet marsvin.', 'Marsvinets bur står i stærk sol.', 'Jeg giver marsvinet hø.', 'Vi vasker hele buret.'],
        ['katten', 'farm animals/cat', [['w:kattlada', 'kattebakke'], ['w:vattenskal', 'vand'], ['w:torrfoder', 'kattemad'], ['w:kudde', 'et blødt sted']], 'Katten må selv komme, når den vil.', 'Nogen vækker katten med larm.', 'Jeg giver katten mad.', 'Vi vasker kattens pude.']]);
      const ej = [['At the Supermarket/candy', 'slik'], ['su/lautsprecher-nah', 'høj musik'], ['At the Supermarket/chocolate_bar', 'chokolade'], ['w:keps', 'kasket']], [navn, bil, ja, god, slem, dagl, sjael] = A;
      const n = lv === 2 ? 3 : 2, valg = c.coche(`Hvad skal ${navn} bruge? Sæt ${n === 3 ? 'tre' : 'to'} krydser.`, ja, ej, n, n, { cols: n === 3 ? 3 : 4, min: lv === 3 ? 100 : 116, max: lv === 1 ? 170 : 140 });
      const go = ['Jeg giver rent vand hver dag.', 'Jeg siger det til en voksen, hvis dyret er sygt.', 'Jeg er rolig, når jeg er tæt på dyret.', god], da = ['Jeg giver dyret chokolade.', 'Jeg vækker dyret, når det sover.', 'Jeg giver ikke mad i weekenden.', slem];
      const top = { ...c.lis('', `${Stort(navn)} skal passes hver dag.`, bil), kind: 'text' };
      if (lv === 1) return [top, valg, c.dessine('Tegn dyret, når det har det godt.', '', { min: 230, max: 340 })];
      if (lv === 2) return [top, valg, c.vf('Er det god pasning? Sæt ring om.', go, da, 4, { labels: JN, min: 42, max: 52 })];
      return [valg, c.tri('Hvor tit gør man det? Sæt kryds.', ['hver dag', 'sjældnere'], [[dagl, 'Vi skifter vandet.', 'Vi ser efter, at dyret har det godt.', 'Vi giver mad.'].map((t) => ['', t]), [['', 'Vi køber en ny pose mad.'], ['', sjael]]], 4, { table: true, min: 42, max: 50, colW: 100, seat: { rows: [[0, 1, 0, 1], [1, 0, 0, 1], [0, 0, 1, 1], [1, 0, 1, 0], [0, 1, 1, 0]], first: 3 } }), c.ecris(`Hvad er det vigtigste, når man passer ${navn}? Hvorfor?`, 2, 'Det vigtigste er')];
    } });

  P.push({ id: 'G1-768', per: 2, title: 'Hvad viser hunden og katten?', but: 'Se på hundens og kattens krop og vide, hvad jeg så gør.',
    ins: ['Vil dyret være med, eller vil det have ro? Sæt kryds. Hvad gør du?', 'Vil dyret være med, eller vil det have ro? Sæt kryds. Hvorfor? Sæt kryds.', 'Hvad siger dyret? Træk streger. Hvad gør du? Sæt kryds. Skriv et råd.'],
    how: 'Vis med kroppen: en glad hund, en bange hund, en kat, der vil hilse, og en kat, der vil have ro. De andre gætter.',
    know: 'En kat, der vil hilse, kommer med halen i vejret. Går den væk med halen nede, vil den ikke. En logrende hale betyder ikke altid, at hunden er glad: Man skal se på hele kroppen. I statens skove skal hunden være i snor, undtagen i en hundeskov.',
    safe: 'Gå aldrig hen til en hund uden at spørge ejeren først. Lad dyr være i fred, når de sover, æder eller går væk. Bliver et barn bidt, så skyl såret, og ring til en læge.',
    lv: (lv, c) => {
      const GL = [['su/hund-freut-sich', 'Hunden er løs i kroppen og har åben mund.'], ['su/katze-schnurrt', 'Katten spinder og ligger roligt.']], RO = [['su/hund-knurrt', 'Hunden knurrer og viser tænder.'], ['su/hund-hat-angst', 'Hunden dukker sig og har halen nede.'], ['su/katze-faucht', 'Katten hvæser og rejser pelsen.'], ['su/katze-hat-angst', 'Katten trykker sig ned mod gulvet.']];
      const q = [['Du vil gerne klappe naboens hund. Hvad gør du først?', 'Jeg spørger naboen om lov.', ['Jeg løber hen til hunden.', 'Jeg giver hunden et kram om halsen.']], ['Hunden spiser. Hvad gør du?', 'Jeg lader den spise i fred.', ['Jeg tager skålen fra den.', 'Jeg klapper den imens.']], ['Katten sover. Hvad gør du?', 'Jeg lader den sove.', ['Jeg løfter den op til mig.', 'Jeg vækker den, så vi kan lege.']], ['En fremmed hund knurrer. Hvad gør du?', 'Jeg går roligt væk.', ['Jeg råber og løber hurtigt.', 'Jeg klapper den på hovedet.']], ['En fremmed hund kommer uden sin ejer. Hvad gør du?', 'Jeg står helt stille.', ['Jeg løber væk.', 'Jeg råber højt ad den.']]];
      const Z = [['su/hund-freut-sich', '»Kom, vi leger!«', 'den glade hund'], ['su/hund-knurrt', '»Gå væk! Jeg vil være i fred.«', 'hunden, der knurrer'], ['su/katze-schnurrt', '»Her ligger jeg rigtig godt.«', 'katten, der spinder'], ['su/hund-hat-angst', '»Jeg er bange. Kom ikke tættere på.«', 'den bange hund']].map(([a, t, s]) => [a, '', '', t, s]);
      const hv = (o) => c.tri('Hvordan har dyret det? Sæt kryds.', ['har det godt', 'vil have ro'], [GL, lv === 2 ? [RO[2], RO[3], RO[0], RO[1]] : RO], 4, { table: true, colW: 100, seat: { rows: [[0, 1, 1, 0], [1, 0, 1, 1], [1, 1, 0, 0], [0, 1, 0, 1], [1, 0, 0, 1]], first: 2 }, ...o });
      if (lv === 1) return [hv({ min: 72, max: 100, figMax: 94 }), c.q('Hvad gør du? Sæt kryds.', q, 1, { stack: true })];
      const HV = [['Hvorfor skal en hund have ro, når den spiser?', 'Den vil passe på sin mad.', ['Den kan ikke lide maden.', 'Den vil spise af din hånd.']], ['Hvorfor løber du ikke fra en fremmed hund?', 'Så løber den måske efter mig.', ['Hunden kan ikke se mig, når jeg løber.', 'Hunden bliver træt.']], ['Hvorfor spørger du ejeren, før du klapper hunden?', 'Ejeren kender sin hund.', ['Hunden forstår spørgsmålet.', 'Så får hunden mad.']], ['Hvorfor løfter du ikke en kat, der sover?', 'Den kan blive forskrækket.', ['Den er tungere, når den sover.', 'Så sover den længere.']], ['Hvorfor knurrer en hund?', 'Den vil være i fred.', ['Den vil gerne have et kram.', 'Den vil gerne lege med mig.']]];
      if (lv === 2) return [hv({ min: 54, max: 66 }), c.q('Hvorfor? Sæt kryds.', HV, 2, { stack: true })];
      return [c.relie('Hvad siger dyret med kroppen? Træk streger.', Z, 4, { min: 64, max: 84, lw: 200, rw: 370 }), c.q('Hvad gør du? Sæt kryds.', q, 1, { stack: true }), c.ecris('En ven er bange for hunde. Skriv et godt råd.', 2, 'Når du møder en hund,')];
    } });

  P.push({ id: 'G1-067', per: 2, title: 'Dagens rytme: røre sig, tænke, spise og hvile', but: 'Se på en hel dag og fortælle, hvornår kroppen sover og rører sig.',
    ins: ['Hvad gør kroppen? Sæt kryds. Farv dagens otte dele.', 'Se på et barns dag. Sæt kryds. Farv din egen skoledag.', 'Farv to dage. Tæl søvnens timer. Rigtigt eller forkert? Sæt ring om. Skriv.'],
    how: ['', 'Én firkant er én time. ', 'Én firkant er én time. '].map((t) => `Vælg fem farver sammen: en til søvn, en til bevægelse, en til læring, en til mad og en til hvile. ${t}Børnene farver deres egen dag, som den er.`),
    know: 'Børn mellem 6 og 13 år har brug for 9 til 11 timers søvn. Kroppen vokser og hviler, mens vi sover. Børn skal røre sig mindst en time om dagen, og frikvarter og leg tæller med.',
    safe: 'Sammenlign ikke børnenes sengetider højt. Dagene ser forskellige ud hjemme.',
    lv: (lv, c) => {
      const KR = [[['k:sover', 'Barnet ligger i sengen.'], ['su/slaapzak', 'Barnet er på lejrtur om natten.']], [['c:springa#3', 'Barnet løber.'], ['c:hoppa#1', 'Barnet hopper.'], ['k:cyklar', 'Barnet cykler.']], [['k:rakna', 'Barnet regner.'], ['k:lasa', 'Barnet læser.']]];
      const farver = c.art('Vælg farverne sammen i klassen. Farv cirklerne.', () => D.dagkode(42, false), { min: 42 });
      const ja = ['Kroppen vokser også, når du sover.', 'I frikvarteret kan kroppen røre sig.', 'Et døgn har 24 timer.', 'Det er godt at røre sig hver dag.'], nej = ['Et døgn har 12 timer.', 'Voksne skal sove mere end børn.', 'Det er nok at røre sig én gang om ugen.', 'Hjertet holder pause, når du sover.'];
      if (lv === 1) return [c.tri('Hvad gør kroppen? Sæt kryds.', ['sover', 'rører sig', 'lærer'], KR, 3, { min: 60, max: 76 }), farver, c.art('Farv din dag: én farve til hver del.', (px) => D.ottedele(px), { min: 190, max: 270, key: 'elevens egen dag' })];
      const dg = D.dag(c.no), kl = (h) => `kl. ${h}`, w = (a, l) => l.filter((x) => x !== a).slice(0, 2);
      const QQ = [['Hvor mange timer sover barnet?', `${dg.sover} timer`, w(`${dg.sover} timer`, ['8 timer', '12 timer', '7 timer'])], ['Hvornår skal barnet sove?', kl(dg.bed), w(kl(dg.bed), [kl(18), kl(23)])], ['Hvornår vågner barnet?', kl(dg.up), w(kl(dg.up), [kl(9), kl(4)])]];
      const sp = (n) => K.S.ask('Se på barnets dag. Sæt kryds.', QQ.filter((_, i) => i !== c.no % 3).slice(0, n).map(([q, a, o], i) => { const x = o.slice(), r = (c.no + i) % 3; x.splice(r, 0, a); return { q, o: x, r }; }));
      if (lv === 2) return [{ ...c.art('Sådan ser et barns dag ud.', () => D.dagkode(42, true), { min: 42 }), plain: true }, { ...c.grand('Én firkant er én time. Tallene er klokken.', 'dagbillede', [675, 74], () => D.dagbillede(dg), { min: 74, words: [dg.h.join('')] }), plain: true }, sp(2), c.art('Farv din egen skoledag med de samme farver.', (px) => D.dagbaand(px), { min: 150, max: 220, key: 'elevens egen dag' })];
      return [farver, c.art('Farv en skoledag.', (px) => D.dagbaand(px, true), { min: 94, max: 130, key: 'elevens egen dag' }), c.art('Farv en søndag.', (px) => D.dagbaand(px, true), { min: 94, max: 130, key: 'elevens egen dag' }), c.mots('Tæl de timer, hvor du sover. Skriv tallene.', [['', 'skoledag:', 'elevens eget tal'], ['', 'søndag:', 'elevens eget tal']], 2, { cols: 2, nobank: true, min: 48 }), c.vf('Rigtigt eller forkert? Sæt ring om.', ja, nej, 2, { min: 40, max: 48 }), c.ecris('Hvad er anderledes om søndagen?', 1, 'Om søndagen')];
    } });

  const GROFT = [['g:rugbrodet', 'rugbrød'], ['!grovrundstykke', 'grovbolle'], ['!knekkebrod', 'knækbrød']], PAAL = [['At the Supermarket/cheese', 'ost'], ['breakfast/boiled_egg', 'æg'], ['!hummus', 'hummus'], ['!leverpostei', 'leverpostej'], ['!makrell', 'makrel']], GROENT = [['vegetables/carrot', 'gulerod'], ['vegetables/cucumber', 'agurk'], ['vegetables/tomato', 'tomat'], ['vegetables/broccoli', 'broccoli']];
  P.push({ id: 'G1-954', per: 2, title: 'Min madpakke: groft, pålæg og noget grønt', but: 'Sætte en madpakke sammen, der giver kræfter til hele skoledagen.',
    ins: ['Groft, pålæg eller grønt? Sæt kryds. Tegn din madpakke.', 'Groft, pålæg eller grønt? Sæt kryds. Hvad mangler der? Sæt kryds.', 'Hvad mangler der? Sæt kryds. Tegn en madpakke. Skriv, hvad der er i.'],
    how: 'Stil tre spørgsmål til en madpakke, I selv har pakket i klassen: Er der noget groft? Er der pålæg? Er der noget grønt? Kig ikke i børnenes egne madkasser.',
    know: 'Fødevarestyrelsen taler om madpakkehånden: grønt, brød, pålæg, fisk og frugt. Rester fra aftensmaden er også god mad. Vand er den bedste drik, når man er tørstig.',
    safe: 'Tal ikke om, hvad det enkelte barn har med. Maden er de voksnes ansvar. Kender du til allergier i klassen, så tag hensyn til dem.',
    lv: (lv, c) => {
      const kol = ['groft', 'pålæg', 'grønt'], pools = [GROFT, PAAL, GROENT];
      const q = [['Rugbrød og æg. Hvad mangler der?', 'agurk', ['mere rugbrød', 'ost']], ['Gulerod og leverpostej. Hvad mangler der?', 'rugbrød', ['tomat', 'mere leverpostej']], ['Grovbolle og broccoli. Hvad mangler der?', 'hummus', ['knækbrød', 'gulerod']], ['Hvad er bedst at drikke, når du er tørstig?', 'vand', ['sodavand', 'saftevand']], ['Hvorfor spiser du din madpakke?', 'Så har jeg kræfter til at lære og lege.', ['Så skal jeg aldrig have aftensmad.', 'Så kan jeg sove mindre om natten.']]];
      if (lv === 1) return [c.tri('Er det groft, pålæg eller grønt? Sæt kryds.', kol, pools, 5, { colW: 96, min: 58, max: 68 }), c.dessine('Tegn din madpakke med noget groft, pålæg og noget grønt.', '', { min: 160, max: 280 })];
      if (lv === 2) return [c.tri('Er det groft, pålæg eller grønt? Sæt kryds.', kol, pools, 4, { colW: 96, min: 56, max: 64 }), c.q('Hvad er rigtigt? Sæt kryds.', q, 2)];
      return [c.q('Hvad er rigtigt? Sæt kryds.', q, 2), c.dessine(c.un(['Tegn en madpakke, du godt kan lide.', 'Tegn en madpakke til en tur i skoven.', 'Tegn en madpakke uden kød.', 'Tegn en madpakke med rester fra i går.', 'Tegn en madpakke med mange farver.']), '', { min: 150, max: 260 }), c.ecris('Hvad er der i madpakken? Skriv.', 2, 'I madpakken er der')];
    } });

  P.push({ id: 'G1-771', per: 2, title: 'Tallerkenen: mest af det grønne og det grove', but: 'Fordele mad på en tallerken, så der er mest af det grønne og det grove.',
    ins: ['Hvor hører maden til? Skriv A, B eller C. Tegn din tallerken.', 'Hvor hører maden til? Skriv A, B eller C. Hvad mangler? Sæt kryds.', 'Hvad er rigtigt? Sæt kryds. Tegn din tallerken. Skriv, hvad der er på.'],
    how: 'Se på tallerkenen sammen: to store dele og en lille. Klip mad ud af reklamer, og læg den på papirtallerkener. Dæk et bord, og sig navnene højt.',
    know: 'Tallerkenen er et enkelt billede af et måltid og ikke en regel for hvert eneste måltid. To store dele er grøntsager og kartofler, ris, pasta eller brød. Den lille del er fisk, æg, bønner eller kød. Man kan sagtens spise en god middag uden kød.',
    safe: 'Tal om mad med respekt. Ingen kommenterer, hvad eller hvor meget en anden spiser.',
    lv: (lv, c) => {
      const A = [['vegetables/carrot', 'gulerod'], ['vegetables/broccoli', 'broccoli'], ['vegetables/tomato', 'tomat'], ['vegetables/cabbage', 'kål']], B = [['vegetables/potato', 'kartoffel'], ['su/schale-reis', 'ris'], ['At the Supermarket/pasta', 'pasta']], C = [['o:torsk', 'fisk'], ['breakfast/boiled_egg', 'æg'], ['2:bonor', 'bønner'], ['2:linser', 'linser'], ['4:poulet', 'kylling']];
      const n = lv === 1 ? [2, 1, 1] : [2, 2, 2], mad = c.prends(A, n[0]).map((x) => [x, 'A']).concat(c.prends(B, n[1]).map((x) => [x, 'B']), c.prends(C, n[2]).map((x) => [x, 'C']));
      const bog = c.lettres('Hvor hører maden til? Skriv A, B eller C.', mad.map(([[f, t], a]) => [t, a, t, f]), { cols: lv === 1 ? 2 : 3, min: 58, max: 74 });
      const tal = { ...c.grand('Tallerkenen har to store dele og en lille.', 'tallerken', [660, 230], () => D.tallerken(true), { min: lv === 3 ? 164 : 200, max: 240 }), plain: true };
      const egen = c.grand(c.vaih(['Tegn din egen mad på tallerkenen.', 'Tegn en varm ret på tallerkenen.', 'Tegn en tallerken uden kød.', 'Tegn sommermad på tallerkenen.', 'Tegn mad med tre slags grønt på tallerkenen.']), 'tomtallerken', [660, 230], () => D.tallerken(false), { min: lv === 1 ? 210 : 142, max: lv === 1 ? 240 : 190 });
      const q = [['Hvad hører til i samme del som broccoli?', 'gulerod', ['ris', 'kylling']], ['Der er fisk og kartofler på tallerkenen. Hvad mangler?', 'gulerødder', ['ris', 'æg']], ['Der er kål og bønner på tallerkenen. Hvad mangler?', 'kartofler', ['tomater', 'linser']], ['Hvad er bedst at drikke, når du er tørstig?', 'vand', ['sodavand', 'kakaomælk']]];
      if (lv === 1) return [tal, bog, egen];
      if (lv === 2) return [tal, bog, c.q('Hvad er rigtigt? Sæt kryds.', q, 2)];
      return [tal, c.q('Hvad er rigtigt? Sæt kryds.', q, 2), egen, c.ecris('Hvad er der på din tallerken? Skriv.', 1, 'På min tallerken er der')];
    } });

  P.push({ id: 'G1-973', per: 1, title: 'Spisepausen i vores klasse', but: 'Fortælle, hvordan spisepausen bliver rar for alle i klassen.',
    ins: ['Bliver spisepausen rar for alle? Sæt ring om. Tegn en rar spisepause.', 'Bliver spisepausen rar for alle? Sæt ring om. Hvorfor? Sæt kryds.', 'Hvad gør vi først? Skriv 1, 2, 3 og 4. Sæt kryds. Skriv en regel.'],
    how: 'Tal om, hvordan klassen gerne vil have det, når I spiser. Bliv enige om to regler, og hæng dem op. Læs gerne højt af en bog, mens I spiser.',
    know: 'Børn spiser mere, når der er ro og god tid. Mad er forskellig fra hjem til hjem, og det er helt i orden. På nogle skoler er der skolemad.',
    safe: 'Ingen kommenterer andres mad. Mangler et barn tit mad, så tal med hjemmet og med din leder.',
    lv: (lv, c) => {
      const ja = [['k:tvatta', 'Vi vasker hænder.'], ['P:lunch', 'Vi sidder ned og spiser.'], ['!m_snakk', 'Vi taler stille sammen.'], ['P:samling', 'Vi lytter til højtlæsning.'], ['k:bjuder', 'Alle bliver budt med.']], nej = [['!m_lop', 'Vi løber mellem bordene.'], ['!nauraaruoalle', 'Vi griner ad en andens mad.'], ['6:parlenttous', 'Alle råber på én gang.'], ['k:kastar', 'Vi kaster med ting.'], ['k:hostut', 'Vi hoster ud over maden.']];
      const q = [['Hvorfor vasker vi hænder, før vi spiser?', 'Så skyller vi snavs og bakterier væk.', ['Så bliver fingrene kolde.', 'Så bliver vi hurtigere mætte.']], ['Hvorfor sidder vi roligt?', 'Så får alle spist.', ['Så bliver maden varm.', 'Så bliver pausen kortere.']], ['Din ven har mad, du ikke kender. Hvad kan du sige?', '»Hvad er det, du spiser?«', ['»Adr, hvor ser det mærkeligt ud!«', '»Den mad må du ikke have med.«']], ['Du er færdig før de andre. Hvad gør du?', 'Jeg venter stille.', ['Jeg løber rundt om bordet.', 'Jeg skubber til de andre.']]];
      const foerst = [['k:tvatta', 'Jeg vasker hænder.'], ['w:matlada', 'Jeg åbner min madkasse med rene hænder.'], ['P:lunch', 'Jeg sidder og spiser.'], ['w:ryggsack', 'Jeg pakker madkassen væk.']], h = 'Bliver spisepausen rar for alle? Sæt ring om.';
      if (lv === 1) return [c.vf(h, ja, nej, 4, { labels: JN, min: 62, max: 84 }), c.dessine('Tegn en rar spisepause i klassen.', '', { min: 180, max: 320 })];
      if (lv === 2) return [c.vf(h, ja, nej, 4, { labels: JN, min: 66, max: 80 }), c.q('Hvad er rigtigt? Sæt kryds.', q, 2, { stack: true })];
      return [c.ordre('Hvad gør jeg først? Skriv 1, 2, 3 og 4.', foerst, { cols: 4, min: 150, max: 180 }), c.q('Hvad er rigtigt? Sæt kryds.', q, 2, { stack: true }), c.ecris('Skriv en god regel til klassen.', 2, 'Når vi spiser,')];
    } });

  P.push({ id: 'G1-834', per: 2, title: 'Allergi: Vi tager hensyn til hinanden', but: 'Vide, hvad fødevareallergi er, og tage hensyn til hinanden.',
    ins: ['Hvad må barnet ikke få? Sæt to krydser. Er det klogt? Sæt ring om.', 'Hvad må barnet ikke få? Sæt tre krydser. Hvad gør du? Sæt kryds.', 'Må barnet få det? Sæt ring om. Hvad gør du? Sæt kryds. Skriv et råd.'],
    how: 'Brug barnet på arket, som er opdigtet, og nævn ikke navne fra klassen. Øv et venligt spørgsmål: »Må du få det her?«',
    know: 'Ved allergi reagerer kroppen på mad, som er helt ufarlig for andre. Små børn er oftest allergiske over for mælk og æg. Allergi smitter ikke, og man vælger den ikke selv. Læs altid på pakken.',
    safe: 'Aftal med forældrene, hvad I gør, når et barn reagerer, og hvor medicinen er. Får et barn svært ved at trække vejret, så giv medicinen efter aftalen, og ring straks 1-1-2. Ingen prøver, om et barn kan tåle noget.',
    lv: (lv, c) => {
      const V = [['fruits/apple', 'æble'], ['vegetables/carrot', 'gulerod'], ['fruits/banana', 'banan'], ['vegetables/cucumber', 'agurk'], ['vegetables/potato', 'kartoffel'], ['fruits/pear', 'pære']];
      const A = c.un([['mælk', 'Emil', [['At the Supermarket/cheese', 'ost'], ['1:yaourt', 'yoghurt'], ['P:mjolk', 'mælk']]], ['æg', 'Alma', [['breakfast/boiled_egg', 'kogt æg'], ['breakfast/fried_egg', 'spejlæg'], ['!eggerore', 'røræg']]], ['nødder', 'Yusuf', [['su/notter', 'nødder'], ['su/walnuesse', 'valnødder'], ['!notteblanding', 'nøddemix']]], ['fisk', 'Freja', [['o:torsk', 'torsk'], ['!fiskekaker', 'fiskefrikadeller'], ['!makrell', 'makrel']]], ['hvede', 'Noah', [['bakery/bread', 'hvedebrød'], ['bakery/bun', 'hvedebolle'], ['At the Supermarket/pasta', 'hvedepasta']]]]);
      const [a, navn, ej] = A, n = lv === 1 ? 2 : 3, ok = c.prends(V, n);
      const valg = c.coche(`${navn} er allergisk over for ${a}. Hvad må ${navn} ikke få? Sæt ${n === 2 ? 'to' : 'tre'} krydser.`, ej, ok, n, n, { cols: 3 - (lv === 1 ? 1 : 0), min: 110, max: 190 });
      const godt = [['k:tvatta', 'Vi vasker hænder, når vi har spist.'], ['k:berattar', 'Vi siger det til en voksen.'], ['P:lunch', 'Vi spiser hver vores egen mad.'], ['k:fraga', 'Vi spørger, hvad alle må få.']], skidt = [['!nauraaruoalle', 'Vi griner ad en andens mad.'], ['k:delasked', 'Vi spiser med den samme ske.'], ['k:hostut', 'Vi hoster ud over maden.'], ['k:delaglas', 'Vi drikker af det samme glas.']];
      const q = [[`${navn} bliver rød og hoster efter maden. Hvad gør du?`, 'Jeg henter en voksen med det samme.', ['Jeg venter, til vi har fri fra skole.', 'Jeg beder alle om at være stille.']], ['Du har fødselsdag. Hvad spørger du en voksen om?', '»Hvad må alle i klassen få?«', ['»Hvem får mest kage?«', '»Hvem skal have den største kage?«']], ['En ven vil bytte mad med dig. Hvad siger du?', '»Vi spiser hver vores egen mad.«', ['»Tag bare det hele.«', '»Ja, men sig det ikke til nogen.«']], ['Hvad er rigtigt om allergi?', 'Man vælger den ikke selv.', ['Den smitter fra en ven.', 'Den går væk, når man spiser mere.']]];
      if (lv === 1) return [valg, c.vf(`Er det klogt, når nogen har allergi? Sæt ring om.`, godt, skidt, 3, { labels: JN, min: 60, max: 80 })];
      if (lv === 2) return [valg, c.q('Hvad gør du? Hvad er rigtigt? Sæt kryds.', q, 2, { stack: true })];
      const RET = [['Pandekage: mælk, æg, hvedemel', ['mælk', 'æg', 'hvede']], ['Fiskesuppe: fisk, kartoffel, mælk', ['fisk', 'mælk']], ['Nøddekage: nødder, hvedemel, sukker', ['nødder', 'hvede']], ['Risengrød: ris, mælk, salt', ['mælk']], ['Råkost: gulerod, æble', []], ['Omelet: æg, mælk, skinke', ['æg', 'mælk']], ['Fiskefilet: fisk, hvedemel, æg', ['fisk', 'hvede', 'æg']], ['Mysli: havre, nødder, rosiner', ['nødder']], ['Kartoffelmos: kartoffel, mælk, smør', ['mælk']], ['Fiskefrikadelle: fisk, kartoffel, løg', ['fisk']], ['Turblanding: nødder, rosiner, æble', ['nødder']], ['Grøntsagssuppe: kartoffel, gulerod, vand', []], ['Jordbærgrød: jordbær, vand, sukker', []]];
      const maa = c.vf(`${navn} er allergisk over for ${a}. Må ${navn} få det? Sæt ring om.`, RET.filter((x) => !x[1].includes(a) && x[1].length < 2).map((x) => x[0]), RET.filter((x) => x[1].includes(a)).map((x) => x[0]), 4, { labels: JN, min: 44, max: 58 });
      return [maa, c.q('Hvad gør du? Hvad er rigtigt? Sæt kryds.', q, 1, { stack: true }), c.ecris('Skriv et godt råd til klassen.', 2, 'Når vi spiser sammen,')];
    } });

  return P;
};
