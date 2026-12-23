/**
 * _nl-world-k-mens-b.js: the Dutch groep 2 pages of batch nl-world-k, mens en maatschappij, part b: mijn familie en onze feesten,
 * tijd en vroeger, vrienden. Feasts stand side by side; a page tells what people see and do, never what is true.
 */
'use strict';
const K = require('./_nl-world-k-kit.js'), Z = require('./_nl-world-k-blok.js');
const { kies, tabel, oordeel, klopt, hoor, orde, alle, lijn, eigen, proef, teken, vrij, wissel, plaat, add, wOf, pic, cell, V } = K;
const LIST = [], { D } = require('../../../data/sach/nl-world-k.js');
add(D);
const p = (id, mode, title, lv, doel, spec, nieuw) => LIST.push({ id, mode, title, lv, doel, spec: { doel, ...spec }, ...(nieuw ? { nieuw } : {}) });

/* ================================================================ 4. mijn familie en onze feesten */
const SINT_JA = [['de mijter', 'n:mijter'], ['een schoen met een wortel', 'n:schoen'], ['een cadeau met een gedicht', 'n:gedicht'], ['een chocoladeletter', 'n:chocoletter'], ['pepernoten', 'x:pepernoten'], ['de staf', 'x:staf'], ['het grote boek', 'x:grootboek'], ['het witte paard', 'x:schimmel']];
const SINT_NEE = [['een kerstboom', 'n:lichtboom'], ['een paasei', 'spring/easter_egg'], ['een oranje tompouce', 'n:tompouce'], ['een lampion', 'x:lampion'], ['oliebollen', 'n:oliebol'], ['een verjaardagstaart', 'su/geburtstagstorte'], ['een pompoen', 'vegetables/pumpkin'], ['een vlag met een wimpel', 'n:vlagwimpel']];
const SINT = [['Sinterklaas komt aan met de boot', 'boot'], ['de schoen zetten', 'schoen'], ['pakjesavond', 'avond'], ['Sinterklaas gaat weer weg', 'weg']];
const sint = (l, v) => l.map((i) => ({ w: SINT[i][0], p: `x:sint#${SINT[i][1]}${v}` }));
p('K-989', 'sinterklaas', 'Sinterklaas: van de boot tot pakjesavond',
  ['Wat gebeurt er eerst? Schrijf 1, 2 en 3. Omcirkel wat bij Sinterklaas hoort.', 'Schrijf 1, 2, 3 en 4. Omcirkel wat bij Sinterklaas hoort.', 'Schrijf 1 tot en met 4. Klopt het? Teken een cadeau voor een vriend.'],
  'Vertellen wat er rond het sinterklaasfeest gebeurt en in welke volgorde.',
  {
    letop: 'Niet ieder kind viert Sinterklaas thuis. Vraag open: “Wat doen jullie in december?” Houd het klein en laat geen kind vertellen hoeveel cadeaus het kreeg.',
    weten: 'Half november komt Sinterklaas aan in Nederland; pakjesavond is op 5 december. Daarna gaat hij weer weg. Tel samen de nachtjes op de kalender.',
    lv: [
      { zo: 'Vertel eerst zelf het verhaal en laat het kind daarna de plaatjes op volgorde zetten. Onderaan omcirkelt het wat bij dit feest hoort.', b: [orde({ cols: 3, h: 250, nr: true, rijen: [sint([0, 1, 2], 0), sint([1, 2, 3], 2), sint([0, 1, 3], 4), sint([0, 2, 3], 5), sint([0, 1, 2], 7)] }), alle({ need: 4, n: 8, cols: 4, h: 430, vol: true, picMax: 150, say: 'Wat hoort bij Sinterklaas?', ja: SINT_JA, nee: SINT_NEE })], praat: 'Welk sinterklaasliedje ken jij?' },
      { zo: 'Vertel het verhaal nog niet, maar vraag: “Wat zie je? Wat komt daarna?” Het kind schrijft de nummers. Onderaan omcirkelt het alles wat bij dit feest hoort.', b: [orde({ cols: 4, h: 220, nr: true, rijen: [0, 2, 4, 5, 7].map((v) => sint([0, 1, 2, 3], v)) }), alle({ need: 5, n: 10, cols: 5, h: 450, vol: true, picMax: 120, say: 'Wat hoort bij Sinterklaas?', ja: SINT_JA, nee: SINT_NEE })], praat: 'Wat kun je doen als wachten op pakjesavond lang duurt?' },
      { zo: 'Boven zet het kind het verhaal op volgorde. Dan lees je de zinnen voor: klopt dat? Onderaan bedenkt het een cadeau dat goed past bij een vriend of vriendin.', b: [orde({ cols: 4, h: 200, nr: true, rijen: [1, 3, 5, 6, 0].map((v) => sint([0, 1, 2, 3], v)) }), klopt({ n: 3, h: 270, bank: [{ t: 'Pakjesavond is op 5 december.', ok: true }, { t: 'Bij een cadeau hoort vaak een gedicht.', ok: true }, { t: 'In een schoen kun je een wortel voor het paard leggen.', ok: true }, { t: 'Sinterklaas komt aan met een boot.', ok: true }, { t: 'Je zet je schoen klaar in de zomervakantie.', ok: false }, { t: 'Bij Sinterklaas zoeken we gekleurde eieren.', ok: false }, { t: 'Sinterklaas draagt een helm.', ok: false }, { t: 'Op pakjesavond steken we vuurwerk af.', ok: false }] }), teken({ h: 200 })], key: 'In het vak: een cadeau dat bij de vriend past. Vraag: “Waarom is hij of zij daar blij mee?”', praat: 'Wat is leuker: iets krijgen of iets geven?' },
    ],
  });

const GEZINNEN = [['oma1', 'Dit kind woont bij oma.', 2, 'een oma met een kind'], ['opaoma', 'Dit kind woont bij opa en oma.', 3, 'een opa en een oma met een kind'], ['een1', 'Hier wonen één volwassene en één kind.', 2, 'één volwassene met een kind'], ['een3', 'Hier wonen één volwassene en drie kinderen.', 4, 'één volwassene met drie kinderen'], ['twee1', 'Hier wonen een moeder, een vader en één kind.', 3, 'een moeder en een vader met een kind'], ['papas', 'Hier wonen twee vaders en twee kinderen.', 4, 'twee vaders met twee kinderen'], ['mamas', 'Hier wonen twee moeders en één kind.', 3, 'twee moeders met een kind'], ['groot', 'Hier woont oma bij het gezin in huis.', 5, 'een oma, twee ouders en twee kinderen'], ['vijf', 'Hier wonen een moeder, een vader en drie kinderen.', 5, 'een moeder en een vader met drie kinderen']];
const gezin = ([k, , , w]) => [w, 'x:gezin#' + k];
const GX = { oma1: ['papas', 'twee1', 'een3', 'mamas'], opaoma: ['een1', 'mamas', 'een3', 'papas', 'twee1'], een1: ['papas', 'vijf', 'opaoma', 'mamas'], een3: ['een1', 'papas', 'groot', 'mamas'], twee1: ['een3', 'mamas', 'papas', 'oma1'], papas: ['een3', 'mamas', 'vijf', 'een1'], mamas: ['papas', 'twee1', 'een1', 'een3'], groot: ['papas', 'mamas', 'een3', 'twee1'], vijf: ['een3', 'papas', 'opaoma', 'mamas'] };
const byK = Object.fromEntries(GEZINNEN.map((q) => [q[0], q]));
p('K-714', 'gezinnen', 'Wie wonen er bij jou in huis?',
  ['Luister. Welk gezin is het? Omcirkel het.', 'Hoeveel mensen wonen hier? Tel ze en omcirkel het getal.', 'Teken wie bij jou horen. Wat doen jullie graag samen? Kleur het.'],
  'Vertellen wie er bij je thuis horen en zien dat elk gezin anders is.',
  {
    letop: 'Een kind kan op twee plekken wonen, bij een pleeggezin of bij familie. Vraag nooit: “Waar is je vader?” Zeg: “Wie horen er bij jou?” Huisdieren tellen mee als het kind dat wil.',
    lv: [
      { zo: 'Lees rustig voor wie er in huis wonen. Het kind kijkt en telt, en omcirkelt het goede gezin.', b: [kies({ n: 4, k: 2, h: 690, picMax: 160, free: true, namen: false, bank: GEZINNEN.map((q) => ({ say: q[1], r: gezin(q), g: q[0], x: GX[q[0]].map((k) => gezin(byK[k])) })) })], praat: 'Wie wonen er bij jou? Woon je op één plek of op twee?' },
      { zo: 'Vraag eerst: “Wie zie je?” Daarna telt het kind alle mensen, groot en klein, en omcirkelt het getal.', b: [kies({ n: 4, k: 3, h: 690, picMax: 104, leadW: 240, free: true, dubbel: 2, namen: false, bank: GEZINNEN.map((q) => ({ say: 'Hoeveel mensen wonen hier?', lead: 'x:gezin#' + q[0], r: ['het getal ' + q[2], 'x:getal#' + q[2]], x: [q[2] - 1, q[2] + 1, q[2] + 2].filter((z) => z > 0).map((z) => ['het getal ' + z, 'x:getal#' + z]) })) })], praat: 'Wie zit er weleens bij jou aan tafel?' },
      { zo: 'Vraag: “Wie horen er bij jou?” Dat kunnen mensen zijn die in een ander huis wonen, en ook dieren. Daarna kleurt het kind wat ze graag samen doen.', b: [teken({ h: 440 }), eigen({ rijen: [{ lead: 'o:coeur', say: 'Wat doen jullie graag samen?', o: [['samen eten', 's:sab-gouter'], ['voorlezen', 'a:saga'], ['wandelen', 'n:lopen'], ['bakken', 's:p4'], ['fietsen', 'n:achterop'], ['bellen met iemand ver weg', 'a:fjarr'], ['een spel doen', 'toys/dice'], ['muziek maken', 's:lien-musique']] }], k: 4, h: 240 })], key: 'Alles is goed. Schrijf de namen erbij die het kind noemt.', praat: 'Wie helpt jou thuis? En wie help jij?' },
    ],
  });

const FEEST = [
  ['verjaardag', 'Noor is jarig. Ze blaast vijf kaarsjes uit.', ['een taart met vijf kaarsjes', 'x:taartje#5']], ['kerst', 'Bij Kerst staat er een boom met lichtjes in huis.', ['een boom met lichtjes', 'n:lichtboom']],
  ['suikerfeest', 'Bij het Suikerfeest komt er bezoek en zijn er zoete koekjes met thee.', ['koekjes en thee', 'n:koekjesthee']], ['divali', 'Bij Divali zetten mensen kleine olielampjes neer.', ['kleine olielampjes', 'n:lampjes']],
  ['chanoeka', 'Bij Chanoeka komt er elke avond een kaarsje bij op de kandelaar.', ['een kandelaar met kaarsen op een rij', 'n:kaarsen8']], ['sintmaarten', 'Bij Sint-Maarten lopen kinderen in het donker langs de deuren met een lampion.', ['een lampion', 'x:lampion']],
  ['koningsdag', 'Op Koningsdag hangt de vlag uit met een oranje wimpel.', ['een vlag met een oranje wimpel', 'n:vlagwimpel']], ['oudnieuw', 'Op oudejaarsavond eten veel mensen oliebollen.', ['oliebollen', 'n:oliebol']],
  ['carnaval', 'Bij carnaval verkleden mensen zich en lopen ze in een optocht.', ['kinderen in verkleedkleren', 's:fr-carnaval']],
];
const FEESTV = { verjaardag: 'een verjaardag', kerst: 'Kerst', suikerfeest: 'het Suikerfeest', divali: 'Divali', chanoeka: 'Chanoeka', sintmaarten: 'Sint-Maarten', koningsdag: 'Koningsdag', oudnieuw: 'oudejaarsavond', carnaval: 'carnaval' };
// pictures that really belong to more than one feast never stand beside each other
const SAMENF = { verjaardag: ['suikerfeest', 'divali'], kerst: ['suikerfeest', 'chanoeka', 'divali'], suikerfeest: ['verjaardag', 'kerst', 'divali'], divali: ['suikerfeest', 'chanoeka', 'kerst', 'sintmaarten'], chanoeka: ['oudnieuw', 'divali', 'suikerfeest', 'kerst'], sintmaarten: ['divali', 'carnaval'], koningsdag: ['carnaval'], oudnieuw: ['suikerfeest', 'chanoeka'], carnaval: ['oudnieuw', 'sintmaarten', 'koningsdag'] };
const feestx = (g) => FEEST.filter((q) => q[0] !== g && !SAMENF[g].includes(q[0])).map((q) => q[2]);
p('K-965', 'feesten', 'Feesten in onze families: wat hoort erbij?',
  ['Luister. Wat hoort bij dit feest? Omcirkel het.', 'Luister naar het feest. Welk plaatje hoort erbij? Omcirkel het.', 'Wat doen mensen op bijna elk feest? Omcirkel. Teken jouw feest.'],
  'Feesten van verschillende families kennen en vertellen hoe jij feestviert.',
  {
    zonder: ['mane', 'stjarna'],
    letop: 'Alle feesten zijn even belangrijk. Vraag een kind niet om “voor zijn geloof” te praten; ieder kind mag vertellen, niemand hoeft.',
    weten: 'Het Suikerfeest, Divali en Chanoeka vallen elk jaar op een andere datum. Kijk op de kalender wanneer ze dit jaar zijn. Koningsdag is op 27 april, of op 26 april als de 27e een zondag is.',
    lv: [
      { zo: 'Lees de zin voor. Het kind zoekt wat erbij hoort. Vertel er iets meer over en vraag wie dit feest kent.', b: [kies({ n: 3, k: 3, h: 690, picMax: 160, bank: FEEST.map(([g, say, r]) => ({ g, say, r, x: feestx(g) })) })], praat: 'Welk feest vier jij thuis?' },
      { zo: 'Vertel eerst kort hoe mensen deze feesten vieren. Dek het blad af. Stel daarna de vragen; er staan vier plaatjes in de rij.', weten: 'Divali: olielampjes. Suikerfeest: bezoek, koekjes en thee. Chanoeka: elke avond een kaars erbij op de kandelaar. Sint-Maarten: in het donker met een lampion langs de deuren. Oudejaarsavond: oliebollen.', b: [kies({ n: 4, k: 4, h: 690, picMax: 130, free: true, bank: FEEST.map(([g, , r]) => ({ g, say: `Welk plaatje hoort bij ${FEESTV[g]}?`, r, x: feestx(g) })) })], praat: 'Bij welke feesten hoort licht? Waarom steken mensen dan lichtjes aan, denk je?' },
      { zo: 'Praat eerst over de feesten die de kinderen kennen. Wat komt steeds terug? Het kind omcirkelt vier dingen. Daarna tekent het een eigen feest: thuis, bij familie of op school.', b: [alle({ need: 4, n: 8, cols: 4, h: 350, picMax: 124, say: 'Wat doen mensen op bijna elk feest?', ja: [['samen eten', 's:sab-gouter'], ['zingen', 'a:sjunger'], ['dansen', 'a:dansar'], ['cadeautjes geven', 'x:geef'], ['bezoek krijgen', 'w:halsapa']], nee: [['een band plakken', 'x:bandplak'], ['ruziemaken', 'a:drarbil'], ['ziek in bed liggen', 'a:hemmasjuk'], ['de vloer schoonmaken', 's:qui-entretien'], ['alleen aan de computer werken', 's:qui-directeur']] }), teken({ h: 330 })], praat: 'Hoe maak je een feest fijn voor iedereen?' },
    ],
  });

const GEB = { kerk: ['een kerk', 'x:kerk'], moskee: ['een moskee', 'x:moskee'], synagoge: ['een synagoge', 'x:synagoge'], mandir: ['een mandir, een tempel van hindoes', 'x:mandir'] };
const TOP = { kerk: ['een haan', 'x:top#haan'], moskee: ['een halve maan', 'x:top#maan'], synagoge: ['een ster met zes punten', 'x:top#ster'], mandir: ['een oranje vlaggetje', 'x:top#vlag'] };
const ANDERG = [['een school', 'n:school'], ['een supermarkt', 'n:supermarkt'], ['een station', 'n:station'], ['een molen', 'n:korenmolen']];
p('K-780', 'gebouwen', 'Kerk, moskee, synagoge en tempel: bijzondere gebouwen',
  ['Luister. Welk gebouw is het? Omcirkel het.', 'Welk teken zie je op het gebouw? Trek een lijn.', 'Hoe doe je op zo’n plek? Kleur een duim. Teken een mooi gebouw.'],
  'Gebouwen herkennen waar mensen samenkomen en je er netjes gedragen.',
  {
    zonder: ['mane', 'stjarna'],
    weten: 'Niet elke kerk heeft een haan en niet elke moskee heeft een koepel; sommige gebouwen zien er van buiten heel gewoon uit. Maak een wandeling en kijk wat er in jullie buurt staat.',
    lv: [
      { zo: 'Lees voor wat je van buiten ziet. Het kind zoekt het gebouw. Vertel dat mensen er samenkomen om te zingen, te bidden, te luisteren of stil te zijn.',
        b: [kies({ n: 4, k: 3, h: 690, picMax: 146, free: true, bank: [{ say: 'Dit is een kerk. Zoek de hoge toren met een klok erop.', r: GEB.kerk, g: 1 }, { say: 'Dit is een moskee. Zoek de ronde koepel met een dunne toren ernaast.', r: GEB.moskee, g: 2 }, { say: 'Dit is een synagoge. Zoek de ster in de voorgevel.', r: GEB.synagoge, g: 3 }, { say: 'Dit is een mandir. Zoek de drie puntige torens naast elkaar.', r: GEB.mandir, g: 4 }].map((q) => ({ ...q, x: Object.values(GEB).filter((z) => z !== q.r).concat(ANDERG) })) })], praat: 'Welk van deze gebouwen heb jij weleens gezien? Waar?' },
      { zo: 'Kijk eerst samen goed naar elk gebouw. Wat zit erop? Rechts staat hetzelfde teken groot. Het kind trekt een lijn. Zeg erbij dat het vaak zo is, maar niet altijd.', b: [lijn({ n: 4, h: 690, picMax: 150, vast: true, paren: Object.keys(GEB).map((k) => ({ l: k === 'kerk' ? [GEB.kerk[0], 'x:kerk#haan'] : GEB[k], r: TOP[k] })) })], praat: 'Wat staat er boven op onze school?' },
      { zo: 'Vertel: “We gaan met de groep op bezoek.” Lees de zinnen voor. Onderaan tekent het kind een gebouw waar iedereen welkom is.', b: [klopt({ n: 4, h: 440, bank: [{ t: 'Ik praat zachtjes.', ok: true }, { t: 'Ik doe mijn schoenen uit als dat gevraagd wordt.', ok: true }, { t: 'Ik vraag wat ik niet begrijp.', ok: true }, { t: 'Ik kijk met mijn ogen en vraag of ik iets mag aanraken.', ok: true }, { t: 'Ik wacht als iemand stil zit te bidden.', ok: true }, { t: 'Ik ren rondjes tussen de mensen.', ok: false }, { t: 'Ik lach mensen uit die iets doen wat ik niet ken.', ok: false }, { t: 'Ik pak de kaarsen om ermee te spelen.', ok: false }, { t: 'Ik schreeuw om te horen hoe het galmt.', ok: false }] }), teken({ h: 236 })], praat: 'Waar word jij rustig?' },
    ],
  });

const INSTR = [['een trommel', 'music/drum'], ['een gitaar', 'music/guitar'], ['een fluit', 'music/flute'], ['een viool', 'music/violin'], ['een accordeon', 'music/accordion'], ['een trompet', 'music/trumpet'], ['een harp', 'music/harp'], ['alleen stemmen', 'a:sjunger']];
const BEW = [['klappen', 'w:klapp'], ['draaien', 'w:snurr'], ['stampen', 'x:stamp'], ['dansen', 'a:dansar'], ['stil luisteren', 's:histoirelue'], ['in een kring lopen', 'a:ringdans']];
const LIEDR = [{ lead: 'music/note', say: 'Wat hoor je in het lied?', o: INSTR }, { lead: 'w:snurr', say: 'Wat doe je graag bij dit lied?', o: BEW }, { lead: 'o:rg-ecoute', say: 'Hoe klinkt het voor jou?', o: [['vrolijk', 'emotions/happy'], ['verdrietig', 'emotions/sad'], ['spannend', 'emotions/surprised'], ['slaperig', 'emotions/tired']] }];
// the child always sees the pattern at least twice before the question: [the part that comes back, how many signs are shown]
const RITME2 = [['ks', 4], ['sk', 5], ['kh', 5], ['hk', 4], ['sh', 4], ['hs', 5]], RITME3 = [['kks', 6], ['ssk', 7], ['khs', 7], ['shk', 6], ['hhk', 6], ['kss', 7], ['skh', 7], ['hks', 6]];
const RW = { k: ['klappen', 'o:tp-clap'], s: ['stampen', 'x:stamp'], h: ['zwaaien', 'o:bj-main'] };
const ritme = (l) => l.map(([m, len]) => { const t = (m + m + m).slice(0, len), r = (m + m + m)[len]; return { say: 'Wat komt er nu?', lead: `x:${len > 5 ? 'rijl' : 'rij'}#${t}?`, g: m, r: RW[r], x: ['k', 's', 'h'].filter((q) => q !== r).map((q) => RW[q]) }; });
p('K-791', 'liedkaart', 'Een lied van ver of dichtbij: onze liedkaart',
  ['Luister naar het lied. Wat hoor je? Wat doe je erbij? Kleur het.', 'Klap en stamp mee. Wat komt er nu? Omcirkel. Vul de liedkaart in.', 'Langer ritme: wat komt er nu? Omcirkel het. Teken waar het lied over gaat.'],
  'Naar een lied uit een ander land luisteren, meedoen en erover vertellen.',
  {
    weten: 'Vraag ouders om een lied uit hun eigen kindertijd, in hun eigen taal. Neem het op, zodat iedereen het vaker kan horen. Zeg in welk land of in welke taal het wordt gezongen.',
    lv: [
      { zo: 'Luister twee keer: eerst met de ogen dicht, dan bewegend. Daarna kleurt het kind in elke rij wat het hoorde, deed en voelde.', b: [eigen({ rijen: LIEDR, k: 3, h: 690, leadW: 130, picMax: 150 })], key: 'Alles is goed; ieder kind hoort en voelt het anders.', praat: 'Wie kent een lied in een andere taal? Wil je het voorzingen?' },
      { zo: 'Doe het ritme eerst samen: klappen, stampen, zwaaien. Zeg de rij hardop en laat het kind op de plek van het vraagteken zelf het goede doen. Vul daarna de liedkaart in.', b: [kies({ n: 2, k: 3, h: 320, leadW: 270, picMax: 116, free: true, bank: ritme(RITME2) }), eigen({ rijen: LIEDR.slice(0, 2), k: 4, h: 350 })], praat: 'Welk ritme past bij ons lied?' },
      { zo: 'Doe elk ritme samen en zoek het stukje dat steeds terugkomt. Daarna tekent het kind waar het lied over gaat. Schrijf de naam van het lied en de taal erbij.', b: [kies({ n: 3, k: 3, h: 440, leadW: 400, picMax: 78, free: true, bank: ritme(RITME3) }), teken({ h: 236 })], praat: 'Wat vertelt het lied? Kun je dat horen zonder de woorden te kennen?' },
    ],
  });

const DUIM3 = [['ja', 'm:tommel'], ['nee', 'x:duimneer'], ['ik weet het nog niet', 'o:ico-pense']];
const GROOT = [{ lead: 'o:caillou', say: 'Kan een steen blij zijn?' }, { lead: 'toys/teddy_bear', say: 'Kan een knuffel een vriend zijn?' }, { lead: 'pets/cat', say: 'Kan een kat denken?' }, { lead: 'o:rep-arbre', say: 'Is een boom ook iemand?' }, { lead: 'o:lune', say: 'Zou er iemand op een andere ster wonen?' }, { lead: 'o:ico-coeurvite', say: 'Kun je van iemand houden die je nooit ziet?' }, { lead: 'accessories/crown', say: 'Is een koning altijd gelukkig?' }, { lead: 'toys/dinosaur', say: 'Is het jammer dat er geen dinosaurussen meer zijn?' }].map((q) => ({ ...q, o: DUIM3 }));
p('K-790', 'grotevraag', 'Eén grote vraag, veel antwoorden',
  ['Wat denk jij? Kleur een rondje en vertel waarom.', 'Wat denk jij? En je vriend? Kleur allebei een rondje.', 'Denk eerst na. Praat dan samen. Teken jouw antwoord.'],
  'Nadenken over een grote vraag, je antwoord uitleggen en naar anderen luisteren.',
  {
    letop: 'Op deze vragen bestaat geen vast antwoord. Zeg niet wat u zelf vindt, maar vraag: “Waarom denk je dat? Wie denkt iets anders?” Kinderen krijgen thuis verschillende antwoorden; die mogen naast elkaar staan.',
    lv: [
      { zo: 'Lees één vraag voor en geef het kind tijd om na te denken. Ja, nee of “ik weet het nog niet” zijn alle drie goed.', b: [eigen({ rijen: GROOT, n: 3, k: 3, h: 690, leadW: 170, picMax: 130 })], key: 'Er is geen goed of fout antwoord.', praat: 'Wie dacht eerst ja en nu nee? Je mag van gedachten veranderen.' },
      { zo: 'Het kind kleurt het linker rondje, een ander kind het oranje rondje. Daarna vertellen ze elkaar waarom.', b: [eigen({ rijen: GROOT, n: 4, k: 3, h: 690, leadW: 140, picMax: 100, twee: true })], key: 'Er is geen goed of fout antwoord.', praat: 'Wat zei je vriend dat jij nog niet had bedacht?' },
      { zo: 'Stel de vraag in de kring. Eerst is iedereen een minuutje stil om te denken. Na het gesprek kleurt het kind een rondje en tekent het in het grote vak waarom het dat denkt.', b: [eigen({ rijen: GROOT, n: 1, k: 3, h: 210, leadW: 190, picMax: 130 }), teken({ h: 470 })], key: 'Er is geen goed of fout antwoord. Schrijf op wat het kind bij de tekening vertelt.', praat: 'Welke grote vraag heb jij zelf?' },
    ],
  });

/* ================================================================ 5. dag, week en heel lang geleden */
const LANG = { dino: ['dinosaurussen', 's:lt-dino'], mammoet: ['jagers en een mammoet', 'x:mammoet'], hunebed: ['een hunebed', 'x:hunebedweide'], ridder: ['een ridder bij een kasteel', 's:lt-chateau'], oma: ['oma als kind', 's:lt-mamie'], ik: ['nu', 's:lt-moi'] };
const lang = (l) => l.map((k) => ({ w: LANG[k][0], p: LANG[k][1] }));
p('K-095', 'langgeleden', 'Heel, heel lang geleden: van dinosaurus tot nu',
  ['Wat was het eerst? Schrijf 1, 2 en 3. Teken iets van nu.', 'Van heel lang geleden tot nu: schrijf 1 tot en met 5. Teken later.', 'Schrijf 1 tot en met 4. Wat hoorde bij een ridder? Omcirkel het.'],
  'Weten dat er heel lang geleden al van alles was en dat op volgorde zetten.',
  {
    weten: 'Dinosaurussen en mensen hebben nooit tegelijk geleefd: toen de eerste mensen kwamen, waren de dinosaurussen al heel lang verdwenen. Jaartallen zijn voor kleuters nog te groot; het gaat om de volgorde.',
    lv: [
      { zo: 'Span een lang touw door het lokaal: aan het ene eind “heel lang geleden”, aan het andere eind “nu”. Hang er prenten aan. Daarna schrijft het kind hier de nummers.', b: [orde({ cols: 2, h: 690, last: true, rijen: [['dino', 'ridder', 'ik'], ['mammoet', 'ridder', 'ik'], ['dino', 'hunebed', 'ik'], ['dino', 'mammoet', 'oma'], ['hunebed', 'ridder', 'ik']].map(lang) })], key: 'In het lege vak tekent het kind iets van nu.', praat: 'Wat zou je aan iemand van heel lang geleden willen vragen?' },
      { zo: 'Vertel bij elk plaatje een klein verhaal. Vraag dan: wat was er het eerst? En wat is er nu? In het lege vak tekent het kind wat er na nu komt.', b: [orde({ cols: 2, h: 700, last: true, rijen: [['dino', 'mammoet', 'ridder', 'oma', 'ik'], ['dino', 'hunebed', 'ridder', 'oma', 'ik'], ['mammoet', 'hunebed', 'ridder', 'oma', 'ik'], ['dino', 'mammoet', 'hunebed', 'ridder', 'ik'], ['dino', 'mammoet', 'hunebed', 'ridder', 'oma']].map(lang) })], key: 'In het lege vak: later, als ik groot ben.', praat: 'Hoe weten we hoe het vroeger was? Denk aan botten, oude spullen en verhalen.' },
      { zo: 'Boven staan vier plaatjes van heel lang geleden tot nu. Onder zoekt het kind wat bij een ridder hoorde. Telefoons en auto’s waren er toen nog niet.', b: [orde({ cols: 4, h: 210, nr: true, rijen: [['dino', 'mammoet', 'ridder', 'ik'], ['mammoet', 'hunebed', 'ridder', 'oma'], ['dino', 'hunebed', 'ridder', 'ik'], ['hunebed', 'ridder', 'oma', 'ik'], ['dino', 'ridder', 'oma', 'ik']].map(lang) }), alle({ need: 4, n: 8, cols: 4, h: 450, vol: true, picMax: 150, say: 'Wat hoorde bij een ridder?', ja: [['een kasteel', 'x:kasteel'], ['een zwaard', 'x:zwaard'], ['een helm', 'x:ridderhelm'], ['een paard', 'n:paard'], ['een schild', 'x:schild'], ['een kaars', 'o:bougie']], nee: [['een telefoon', 'o:au-tel'], ['een auto', 'vehicles/car'], ['een televisie', 'o:fil#tele'], ['een vliegtuig', 'vehicles/airplane'], ['een fiets', 'vehicles/bicycle'], ['een zaklamp', 'tools/flashlight'], ['een koelkast', 'o:fil#frigo']] })], praat: 'Zou jij in een kasteel willen wonen? Wat zou je missen?' },
    ],
  });

const VN = [[['een olielamp', 'o:av-lampe'], ['een lamp op stroom', 'around the house/lamp'], 'licht maken'], [['een wasbord', 'o:av-lavoir'], ['een wasmachine', 'o:fil#laveLinge'], 'kleren wassen'], [['een telefoon met een draaischijf', 'o:av-tel'], ['een mobiele telefoon', 'o:au-tel'], 'bellen'], [['een pen met een inktpot', 'o:av-plume'], ['een balpen', 'm:kulepenn'], 'schrijven'], [['een paard en wagen', 'x:paardwagen'], ['een vrachtwagen', 'vehicles/truck'], 'spullen vervoeren'], [['een houtkachel', 'o:av-poele'], ['een verwarming', 'o:au-radiateur'], 'warm worden'], [['een leesplankje', 'n:leesplank'], ['een digibord', 'n:digibord'], 'leren lezen'], [['een waterpomp', 'n:handpomp'], ['een kraan', 'o:robinet'], 'water halen'], [['klompen', 'n:klompen'], ['sportschoenen', 'n:sneakers'], 'aan je voeten'], [['een bezem', 'around the house/broom'], ['een stofzuiger', 'o:fil#aspirateur'], 'de vloer schoonmaken']];
const VNV = VN.filter((q) => !/bezem|klompen/.test(q[0][0]));
p('K-716', 'vroegernu', 'Vroeger en nu: hoe deden ze dat zonder stroom?',
  ['Waarvoor is het? Trek een lijn van vroeger naar nu.', 'Van vroeger of van nu? Kleur het goede rondje.', 'De stroom valt uit. Wat werkt nog? Omcirkel het. Teken een avond zonder stroom.'],
  'Oude en nieuwe spullen vergelijken en vertellen hoe mensen het vroeger deden.',
  {
    weten: 'Vraag een opa of oma om in de klas te vertellen, of leen een oud voorwerp. Sommige oude dingen gebruiken we nog steeds: een bezem en een kaars zijn niet verdwenen.',
    lv: [
      { zo: 'Links staat iets van vroeger. Rechts staat waarmee we nu hetzelfde doen. Vraag steeds: wat deden ze ermee?', b: [lijn({ n: 5, h: 700, picMax: 122, noem: true, paren: VNV.map(([l, r, w]) => ({ l, r, say: `${K.cap(l[0])}: daarmee kun je ${w}.`.replace('daarmee kun je warm worden', 'daar werd vroeger het hele huis warm van').replace('daarmee kun je leren lezen', 'daarmee leer je lezen') })) })], praat: 'Wat vind jij handiger: het oude of het nieuwe?' },
      { zo: 'Boven staan een oude foto en een nieuwe foto. Het kind bekijkt elk ding en kleurt een rondje onder vroeger of nu.', b: [tabel({ n: 6, h: 690, headH: 124, colPx: 90, leadW: 160, kop: [['vroeger', 'vroeger', 'o:ico-autrefois'], ['nu', 'nu', 'o:ico-aujourdhui']], bak: [0, 1].map((i) => VNV.filter((q) => q[0][0] !== 'een houtkachel').map((q) => q[i])) })], praat: 'Wat zou je opa of oma vroeger in de klas hebben gezien?' },
      { zo: 'Vertel: “De stroom valt uit. Alles met een stekker doet het niet meer.” Het kind omcirkelt wat nog wel werkt. Onderaan tekent het wat het zou doen op een avond zonder stroom.', b: [alle({ need: 4, n: 9, cols: 3, h: 480, picMax: 128, say: 'De stroom valt uit. Wat werkt nog wel?', ja: [['een kaars', 'o:bougie'], ['een bezem', 'around the house/broom'], ['een boek', 'classroom/book'], ['een fiets', 'vehicles/bicycle'], ['een houtkachel', 'o:av-poele'], ['een pen met een inktpot', 'o:av-plume'], ['een potlood', 'classroom/pencil']], nee: [['een televisie', 'o:fil#tele'], ['een wasmachine', 'o:fil#laveLinge'], ['een stofzuiger', 'o:fil#aspirateur'], ['een broodrooster', 'o:fil#grillePain'], ['een koelkast', 'o:fil#frigo'], ['een strijkijzer', 'o:fil#fer'], ['een digibord', 'n:digibord']] }), teken({ h: 196 })], praat: 'Hoe maakten mensen vroeger hun eten warm?' },
    ],
  });

const GROEI = ['een baby in de wieg', 'een baby die kruipt', 'een peuter die loopt', 'een kleuter die naar school gaat', 'een volwassene'];
const LEEFTIJD = [[['een baby', 'x:groei#0'], ['een flesje melk', 'o:biberon']], [['een baby die kruipt', 'x:groei#1'], ['een rammelaar', 'o:hochet']], [['een peuter', 'x:groei#2'], ['een taart met twee kaarsjes', 'x:taartje#2']], [['een kleuter', 'x:groei#3'], ['een taart met vijf kaarsjes', 'x:taartje#5']], [['een volwassene', 'x:groei#4'], ['een autosleutel', 'x:autosleutel']]];
const groei = (l, v) => l.map((i) => ({ w: GROEI[i], p: `x:groei#${i}${v}` }));
p('G1-756', 'tijdlijn', 'Mijn tijdlijn: van baby tot nu',
  ['Van klein naar groot: schrijf 1, 2, 3 en 4.', 'Wat hoort bij wie? Trek een lijn. Schrijf dan 1, 2 en 3.', 'Teken jezelf als baby, nu en later als je groot bent.'],
  'Een tijdlijn van het eigen leven maken: toen ik een baby was, nu en later.',
  {
    letop: 'Niet ieder kind heeft een babyfoto of kent zijn verhaal. Een tekening is net zo goed.',
    lv: [
      { zo: 'Het kind ziet hoe een baby groter wordt. Wat kon je eerst en wat later? Het schrijft de nummers.', b: [orde({ cols: 2, h: 690, rijen: [groei([0, 1, 2, 3], 1), groei([0, 1, 2, 3], 5), groei([1, 2, 3, 4], 2), groei([0, 2, 3, 4], 0), groei([0, 1, 3, 4], 3)] })], praat: 'Wat kon jij als baby nog niet?' },
      { zo: 'Boven: wat hoort bij wie? Onder zet het kind de plaatjes op volgorde.', b: [lijn({ n: 3, h: 420, picMax: 120, paren: LEEFTIJD.map(([l, r]) => ({ l: [l[0], l[1] + '4'], r })), niet: (a, b) => /baby/.test(a.l[0]) && /baby/.test(b.l[0]) }), orde({ cols: 3, h: 250, nr: true, rijen: [groei([0, 2, 3], 6), groei([1, 3, 4], 0), groei([0, 1, 2], 3), groei([2, 3, 4], 1), groei([0, 2, 4], 5)] })], praat: 'Hoeveel jaar ben je? Hoeveel kaarsjes stonden er op je taart?' },
      { zo: 'Het kind tekent drie keer zichzelf: links als baby, in het midden nu, rechts als volwassene. Vraag thuis welke dingen erbij horen: mijn eerste woord, mijn eerste stapjes, mijn eerste schooldag.', b: [vrij(() => ({ html: `<div style="display:flex;justify-content:space-between;width:${V}px;height:96px">${['o:biberon', 'accessories/backpack', 'x:autosleutel'].map((q) => `<div data-dk-box style="width:216px;display:flex;justify-content:center">${pic(q, 88, 88, K.again)}</div>`).join('')}</div>`, words: ['toen', 'nu', 'later'] })), teken({ n: 3, h: 330 }), eigen({ rijen: [{ lead: 'o:ico-pense', say: 'Wat wil je later graag doen?', o: [['dieren beter maken', 'occupations/veterinarian'], ['branden blussen', 'occupations/firefighter'], ['koken', 'occupations/chef'], ['bouwen', 'occupations/construction_worker'], ['muziek maken', 'occupations/musician'], ['lesgeven', 'occupations/teacher'], ['een bus besturen', 'n:buschauffeur'], ['op een boerderij werken', 'occupations/farmer']] }], k: 4, h: 230 })], key: 'Alles is goed. Schrijf bij elk vak een zin die het kind zegt.', praat: 'Wat is er veranderd sinds je in groep 1 zat?' },
    ],
  });

/* ================================================================ 6. vrienden en samen spelen */
p('K-807', 'nieuwevriend', 'Een nieuwe vriend maken: mag ik meedoen?',
  ['Is dit een goede manier om mee te doen? Kleur een duim.', 'Kijken, hoi zeggen, vragen, spelen: schrijf 1 tot en met 4.', 'Wat kun je zeggen of doen? Omcirkel 1, 2 of 3. Teken met wie jij wilt spelen.'],
  'Op een aardige manier contact maken en vragen of je mee mag spelen.',
  {
    lv: [
      { zo: 'Er spelen al twee kinderen. Een ander kind wil meedoen. Doet het dat op een fijne manier?', b: [oordeel({ n: 4, h: 690, bank: [{ ok: true, p: 'a:hej', say: 'Dit kind zegt: “Hoi!”' }, { ok: true, p: 'a:fraga', say: 'Dit kind vraagt: “Mag ik meedoen?”' }, { ok: true, p: 'a:bjuder', say: 'Dit kind zegt: “Kom erbij!”' }, { ok: true, p: 'a:leker', say: 'Ze gooien de bal naar elkaar toe.' }, { ok: true, p: 'a:ser', say: 'Dit kind kijkt eerst wat de anderen spelen.' }, { ok: false, p: 'a:knuffar#*', say: 'Dit kind duwt om erbij te komen.', key: 'duwen' }, { ok: false, p: 's:arrache#*', say: 'Dit kind pakt het speelgoed af.', key: 'afpakken' }, { ok: false, p: 'a:tarmossan#*', say: 'Dit kind pakt de pet van een ander.', key: 'een pet afpakken' }, { ok: false, p: 'a:river#*', say: 'Dit kind maakt hun toren stuk.', key: 'de toren stukmaken' }] })], praat: 'Wat zeg jij als je mee wilt doen?' },
      { zo: 'Vertel het verhaal: een kind kijkt eerst wat de anderen doen, zegt hoi, vraagt of het mee mag doen, en dan spelen ze samen. Het kind schrijft de nummers.', b: [orde({ cols: 2, h: 690, rijen: [0, 5, 2, 7, 4].map((v) => [['eerst kijken', 'ser'], ['hoi zeggen', 'hej'], ['vragen of je mee mag doen', 'fraga'], ['samen spelen', 'leker']].map(([w, k]) => ({ w, p: `a:${k}#${v}` }))) })], praat: 'Wat doe je als ze zeggen: “Nu even niet”?' },
      { zo: 'Lees voor wat er gebeurt en lees dan de drie zinnen. Welke zin helpt het meest? Onderaan tekent het kind iemand met wie het graag eens wil spelen.', b: [hoor({ n: 3, h: 440, leadW: 200, bank: [
        { v: 'Er zit een nieuw kind alleen op de bank.', lead: 'a:ensam', r: 'Hoi, zullen we samen spelen?', x: ['Dat is mijn bank, ga maar weg.', 'Jij zit altijd alleen.', 'Ik heb al genoeg vrienden.'] }, { v: 'Je wilt meedoen met een spel dat al bezig is.', lead: 'a:fraga', r: 'Mag ik de volgende keer meedoen?', x: ['Jullie spel is toch stom.', 'Nu ben ik de baas van het spel.', 'Ik pak de bal en ren weg.'] },
        { v: 'Je weet niet hoe een kind heet.', lead: 'a:hej', r: 'Hoe heet jij? Ik ben Sam.', x: ['Hé jij daar, kom eens hier!', 'Ik noem jou gewoon Rooie.', 'Ik hoef niet te weten wie jij bent.'] }, { v: 'Een kind spreekt nog geen Nederlands.', lead: 'o:bj-main', r: 'Ik wijs en laat zien wat we spelen.', x: ['Ik zeg het nog een keer, maar dan heel hard.', 'Dan kun je niet meedoen.', 'Ik loop weg, want je verstaat me niet.'] },
        { v: 'De ander zegt: “Ik wil nu liever alleen spelen.”', lead: 's:du-dessin', r: 'Goed, dan misschien straks.', x: ['Dan ben je mijn vriend niet meer.', 'Ik ga toch naast je zitten, of je wilt of niet.', 'Dan zeg ik het tegen iedereen.'] }, { v: 'Je hebt samen fijn gespeeld en moet naar huis.', lead: 'n:lopen', r: 'Zullen we morgen weer samen spelen?', x: ['Volgende keer kies ik iemand anders.', 'Je was te langzaam met rennen.', 'Ruim jij alles maar op.'] },
      ] }), teken({ h: 236 })], praat: 'Hoe voelt het als iemand jou vraagt om mee te spelen?' },
    ],
  });

const VR_JA = [['samen spelen', 'a:leker'], ['troosten', 'a:trostar'], ['eerlijk delen', 'a:delar'], ['helpen als je valt', 'a:hjalpupp'], ['op elkaar wachten', 's:velogarde'], ['elkaar een high five geven', 'a:high'], ['samen naar school lopen', 'w:skogsgang']], VR_NEE = [['uitlachen', 'a:skrattar#3'], ['buitensluiten', 'a:stangerute#5'], ['duwen', 'a:knuffar#1'], ['aan het haar trekken', 'x:haartrek#4'], ['slaan', 'a:slar#7'], ['alles zelf houden', 'a:tarallt#0'], ['iets afpakken', 's:arrache#6']];
const WIE = [['een vriend', 'x:wie#vriend'], ['een broer of zus', 'x:wie#broer'], ['een oma of opa', 'x:wie#oma'], ['de juf of de meester', 'x:wie#juf'], ['de buurvrouw', 'x:wie#buur']];
p('K-074', 'vriendenblijven', 'Vrienden blijven: wat doen vrienden voor elkaar?',
  ['Wat doen vrienden? Omcirkel drie plaatjes.', 'Wat doen vrienden voor elkaar? Omcirkel er vijf.', 'Met wie doe jij dit? Kleur het rondje. Teken iemand die belangrijk is.'],
  'Vertellen wat je doet om vrienden te blijven en met wie je een band hebt.',
  {
    letop: 'Vraag niet: “Wie is je beste vriend?” Een kind dat niemand kan noemen, heeft juist een maatje nodig. Je kunt ook bevriend zijn met een neef, een buurvrouw of een oma.',
    lv: [
      { zo: 'Bespreek elk plaatje: doe je dit als je vrienden wilt blijven? Het kind omcirkelt er drie.', b: [alle({ need: 3, n: 6, cols: 2, h: 690, say: 'Wat doen vrienden?', ja: VR_JA, nee: VR_NEE })], praat: 'Wat deed een vriend weleens voor jou?' },
      { zo: 'Er zijn vijf plaatjes waarop kinderen iets doen wat vrienden voor elkaar doen.', b: [alle({ need: 5, n: 10, cols: 2, h: 710, say: 'Wat doen vrienden voor elkaar?', ja: VR_JA, nee: VR_NEE })], praat: 'Ook vrienden hebben weleens ruzie. Hoe maak je het dan weer goed?' },
      { zo: 'Lees de vraag voor. Het kind kleurt een rondje onder iedereen met wie het dit doet; het mogen er meer zijn. Daarna tekent het iemand die belangrijk is en wat ze samen doen.', b: [eigen({ rijen: [{ lead: 'a:lashorna', say: 'Met wie kijk je graag een boek?', o: WIE }, { lead: 'a:leker', say: 'Met wie speel je buiten?', o: WIE }, { lead: 'a:trostar', say: 'Naar wie ga je als je verdrietig bent?', o: WIE }, { lead: 'a:high', say: 'Met wie lach je veel?', o: WIE }], n: 2, k: 4, h: 360, leadW: 130 }), teken({ h: 312 })], key: 'Alles is goed, ook als er maar één rondje is gekleurd.', praat: 'Wat maakt iemand een fijne vriend?' },
    ],
  });

const VERLIEFD_JA = [['een tekening met een hart geven', 'o:h-lettre1'], ['kriebels in je buik', 'x:kriebel#2'], ['rode wangen krijgen', 'x:blos#0'], ['graag naast elkaar zitten', 'x:bankje#1'], ['aan iemand denken', 'x:denkaan']], VERLIEFD_NEE = [['een schep', 'toys/shovel'], ['een beker', 'kitchen tools/cup'], ['hard aan het haar trekken', 'a:haret#5'], ['een gat in je sok', 'o:chaussettetrou'], ['iemand duwen', 'a:knuffar#3'], ['de tanden poetsen', 'a:borsta#6']];
const paren = (h) => vrij(() => ({ html: `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;width:${V}px;height:${h}px">${[0, 1, 2, 3].map((n) => cell(pic('x:paar#' + n, 158, h - 10), `height:${h}px;padding:3px`, 'data-vk-look="1"')).join('')}</div>`, words: ['paren'], namen: 'Boven: een vrouw en een man, twee vrouwen, twee mannen, een oude vrouw en een oude man.' }));
p('K-220', 'verliefd', 'Verliefd zijn: kriebels in je buik',
  ['Wat kan bij verliefd zijn horen? Omcirkel drie plaatjes.', 'Klopt het wat je over verliefd zijn hoort? Kleur een duim.', 'Vraag je het eerst? Luister en kleur een duim. Teken een hart.'],
  'Vertellen hoe verliefd zijn voelt en eerst vragen voordat je iemand aanraakt.',
  {
    letop: 'Verliefd zijn kan, maar hoeft niet. Plaag kinderen niet met “verkering”. Vraagt een kind meer, antwoord dan kort en eerlijk. Vertelt een kind iets waar u zich zorgen over maakt, blijf rustig, beloof geen geheimhouding en volg de meldcode van de school.',
    lv: [
      { zo: 'Bekijk eerst de paren bovenaan: allemaal mensen die verliefd zijn op elkaar. Vraag: hoe zie je dat? Daarna omcirkelt het kind wat bij verliefd zijn kan horen.', b: [paren(140), alle({ need: 3, n: 6, cols: 3, h: 510, vol: true, picMax: 170, say: 'Wat kan bij verliefd zijn horen?', ja: VERLIEFD_JA, nee: VERLIEFD_NEE })], praat: 'Is verliefd zijn hetzelfde als vrienden zijn?' },
      { zo: 'Bekijk eerst de paren bovenaan. Lees dan de zinnen voor. Klopt het?', b: [paren(130), klopt({ n: 5, h: 540, bank: [{ t: 'Als je verliefd bent, kun je kriebels in je buik voelen.', ok: true }, { t: 'Een vrouw kan verliefd zijn op een man of op een vrouw.', ok: true }, { t: 'Oude mensen kunnen ook verliefd zijn.', ok: true }, { t: 'Je hoeft niet verliefd te zijn. Dat is ook goed.', ok: true }, { t: 'Je mag zelf weten of je het vertelt.', ok: true }, { t: 'Als jij verliefd bent, moet de ander dat ook zijn.', ok: false }, { t: 'Je mag iemand uitlachen die verliefd is.', ok: false }, { t: 'Iedereen in de klas moet verliefd zijn op iemand.', ok: false }, { t: 'Alleen jonge mensen kunnen verliefd zijn.', ok: false }] })], praat: 'Hoe laten mensen zien dat ze van elkaar houden?' },
      { zo: 'Lees voor wat een kind doet. Is dat fijn voor allebei? Een kus of een knuffel is alleen fijn als allebei het willen. In het vak tekent het kind een hart voor iemand om wie het geeft.', b: [klopt({ n: 5, h: 480, bank: [{ t: 'Ik vraag: wil je mijn hand vasthouden?', ok: true }, { t: 'Ze zegt nee. Dan doe ik het niet.', ok: true }, { t: 'Ik geef hem een tekening en wacht af of hij hem leuk vindt.', ok: true }, { t: 'Ik zeg nee tegen een kus. Dat mag altijd.', ok: true }, { t: 'Ik vraag eerst of je een knuffel wilt.', ok: true }, { t: 'Ik geef gewoon een kus, zonder te vragen.', ok: false }, { t: 'Ik houd je vast, ook al wil je los.', ok: false }, { t: 'Ik loop de hele dag achter je aan, ook als je stop zegt.', ok: false }, { t: 'Ik vertel aan iedereen op wie jij verliefd bent.', ok: false }] }), teken({ h: 196 })], praat: 'Hoe zeg je op een aardige manier nee?' },
    ],
  }, { slug: 'being-in-love', name: 'Being in Love: What Can It Feel Like?' });

p('K-709', 'lievewoorden', 'Lieve woorden en zachte handen',
  ['Zijn dit zachte handen? Kleur een duim.', 'Zijn dit lieve woorden? Kleur een duim omhoog of omlaag.', 'Hoe kun je het liever zeggen? Omcirkel nummer 1, 2 of 3.'],
  'Lieve woorden en zachte handen gebruiken en merken wat dat met iemand doet.',
  {
    lv: [
      { zo: 'Bekijk samen wat de handen doen. Voelt dat fijn voor de ander?', b: [oordeel({ n: 4, h: 690, bank: [{ ok: true, p: 'a:trostar', say: 'Een hand op je schouder.' }, { ok: true, p: 'a:high', say: 'Een high five.' }, { ok: true, p: 'a:hjalpupp', say: 'Iemand overeind helpen.' }, { ok: true, p: 'a:knyt', say: 'Een boks.' }, { ok: true, p: 's:caresse', say: 'Zachtjes de hond aaien.' }, { ok: false, p: 'a:slar#*', say: 'Slaan.' }, { ok: false, p: 'a:knuffar#*', say: 'Duwen.' }, { ok: false, p: 'x:haartrek#*', say: 'Aan het haar trekken.' }, { ok: false, p: 'a:kastar#*', say: 'Met een blok gooien.' }] })], praat: 'Wat kunnen handen allemaal voor liefs doen?' },
      { zo: 'Lees de zin voor met een gewone stem. Word je hier blij van, dan een duim omhoog. Doet het pijn vanbinnen, dan een duim omlaag.', b: [klopt({ n: 6, h: 690, bank: [{ t: 'Fijn dat je er bent.', ok: true }, { t: 'Zal ik je helpen?', ok: true }, { t: 'Sorry, dat was niet mijn bedoeling.', ok: true }, { t: 'Wil je met mij spelen?', ok: true }, { t: 'Dank je wel voor het lenen.', ok: true }, { t: 'Jij mag eerst.', ok: true }, { t: 'Jij hoort er niet bij.', ok: false }, { t: 'Wat ben jij dom.', ok: false }, { t: 'Ga weg, met jou speel ik nooit.', ok: false }, { t: 'Ha ha, jij kunt niet eens rennen.', ok: false }, { t: 'Jouw tekening is lelijk.', ok: false }, { t: 'Houd je mond, jij weet niks.', ok: false }] })], praat: 'Welk lief woord wil jij vandaag tegen iemand zeggen?' },
      { zo: 'Lees voor wat een kind zegt. Dat klinkt niet lief. Lees dan de drie andere zinnen. Welke is vriendelijk en zegt toch wat je bedoelt?', b: [hoor({ n: 4, h: 690, leadW: 100, bank: [
        { v: '“Geef hier!”', r: 'Mag ik het straks ook even?', x: ['Nu meteen, want ik wil het!', 'Jij hebt altijd alles.', 'Anders ben je mijn vriend niet.'] }, { v: '“Ga opzij!”', r: 'Mag ik er even langs, alsjeblieft?', x: ['Je staat ook altijd in de weg.', 'Als je niet gaat, duw ik je.', 'Schiet nou eens een beetje op.'] },
        { v: '“Dat kun jij toch niet.”', r: 'Zullen we het samen proberen?', x: ['Laat mij het maar doen, jij bent te klein.', 'Zelfs een baby kan dat.', 'Ik zei toch dat het mis zou gaan.'] }, { v: '“Stomme tekening!”', r: 'Vertel eens, wat heb je getekend?', x: ['De mijne is veel mooier dan die van jou.', 'Ik zie er helemaal niks in.', 'Gooi hem maar in de prullenbak.'] },
        { v: '“Jij mag niet meedoen.”', r: 'We zijn bijna klaar, dan kun jij erbij.', x: ['Zoek maar iemand anders.', 'Wij vinden jou niet leuk.', 'Alleen als je mij een snoepje geeft.'] }, { v: '“Hou op met dat geluid!”', r: 'Wil je wat zachter doen? Ik schrik ervan.', x: ['Je maakt me gek met je lawaai.', 'Jij bent altijd de drukste van de hele klas.', 'Dan ga ik nog veel harder doen.'] },
        { v: '“Jij hebt mijn toren stukgemaakt!”', r: 'Mijn toren viel om. Help je mee bouwen?', x: ['Dan maak ik die van jou ook stuk.', 'Jij mag nooit meer in de bouwhoek.', 'Dat deed je expres, dat weet ik zeker.'] }, { v: '“Nee! Weg!”', r: 'Ik wil nu even alleen zijn.', x: ['Ik vind jou niet lief.', 'Kom maar nooit meer bij mij terug.', 'Wat doe jij hier eigenlijk?'] },
      ] })], praat: 'Hoe klinkt het als je “alsjeblieft” zegt met een boze stem?' },
    ],
  });

const HN = { r: 'een rode deur', b: 'een blauwe deur', g: 'een groene deur', l: 'de boom staat links', x: 'de boom staat rechts', z: 'de zon schijnt', w: 'er is een wolk', k: 'er zit een kat', h: 'er loopt een hond' };
const huis = (c) => [`het huis met ${HN[c[0]]}, ${HN[c[1] === 'r' ? 'x' : 'l']}, ${HN[c[2]]}${c[3] ? ', ' + HN[c[3]] : ''}`, 'x:huisje#' + c];
p('K-827', 'luisteren', 'Goed luisteren: welk huis bedoel ik?',
  ['Luister. Welk huis bedoel ik? Omcirkel het.', 'Luister naar twee dingen. Welk huis is het? Omcirkel het.', 'Luister naar drie dingen. Welk huis is het? Omcirkel het.'],
  'Goed luisteren tot iemand is uitgepraat en onthouden wat er is gezegd.',
  {
    weten: 'Goed luisteren doe je met je hele lijf: je kijkt naar wie er praat, je handen zijn rustig en je wacht tot de ander klaar is. Oefen het ook andersom: het kind vertelt en u zoekt.',
    lv: [
      { zo: 'Lees de zin één keer voor. Pas als je klaar bent, mag het kind het potlood pakken. Wissel daarna van rol.', b: [kies({ n: 4, k: 3, h: 690, picMax: 146, free: true, namen: false, bank: [['Ik bedoel het huis met de rode deur.', 'rlz', ['blz', 'glz']], ['Ik bedoel het huis met de groene deur.', 'grw', ['rrw', 'brw']], ['Ik bedoel het huis met de blauwe deur.', 'brz', ['grz', 'rrz']], ['Ik bedoel het huis met de kat ervoor.', 'rlwk', ['rlwh', 'rlw']], ['Ik bedoel het huis met de hond ervoor.', 'brzh', ['brzk', 'brz']], ['Ik bedoel het huis waar de zon schijnt.', 'glz', ['glw', 'rlw']], ['Ik bedoel het huis waar niemand voor staat.', 'rrz', ['rrzk', 'rrzh']], ['Ik bedoel het huis met de wolk.', 'blw', ['blz', 'rlz']]].map(([say, r, x], i) => ({ say, g: i, r: huis(r), x: x.map(huis) })) })], praat: 'Waaraan merk je dat iemand naar jou luistert?' },
      { zo: 'Lees de zin rustig voor, één keer. Het kind moet twee dingen onthouden en zoekt dan pas.', b: [kies({ n: 4, k: 3, h: 690, picMax: 146, free: true, namen: false, bank: [['een rode deur en een kat', 'rlzk', ['blzk', 'rlzh', 'rlz']], ['een blauwe deur en een hond', 'brwh', ['brwk', 'grwh', 'brw']], ['een groene deur en een wolk', 'glw', ['glz', 'rlw', 'blw']], ['een groene deur en een kat', 'grzk', ['grzh', 'rrzk', 'grz']], ['een blauwe deur en een zon', 'brz', ['brw', 'rrz', 'grz']], ['een rode deur en een hond', 'rrwh', ['rrwk', 'brwh', 'rrw']], ['een kat en een zon', 'blzk', ['blwk', 'blzh', 'blz']], ['een hond en een wolk', 'glwh', ['glzh', 'glwk', 'glw']]].map(([s, r, x], i) => ({ say: `Ik bedoel het huis met ${s}.`, g: i, r: huis(r), x: x.map(huis) })) })], praat: 'Wat helpt jou om iets te onthouden?' },
      { zo: 'Lees de zin één keer rustig voor. Er zijn drie dingen om te onthouden en er staan vier huizen in de rij.', b: [kies({ n: 4, k: 4, h: 690, picMax: 124, free: true, namen: false, bank: ['rlzk', 'brwh', 'grzh', 'blwk', 'glzk', 'rrwh', 'blzh', 'grwk'].map((c, i) => { const DR = { r: 'b', b: 'g', g: 'r' }[c[0]], W2 = c[2] === 'z' ? 'w' : 'z', D2 = c[3] === 'k' ? 'h' : 'k'; return { say: `Ik bedoel het huis met ${HN[c[0]]}, een ${c[2] === 'z' ? 'zon' : 'wolk'} en een ${c[3] === 'k' ? 'kat' : 'hond'}.`, g: i, r: huis(c), x: [DR + c.slice(1), c.slice(0, 2) + W2 + c[3], c.slice(0, 3) + D2].map(huis) }; }) })], praat: 'Beschrijf zelf een huis. Kan de ander het vinden?' },
    ],
  });

const TAAK = [['knippen', 's:act-coupe'], ['schilderen', 'a:malar'], ['plakken', 'classroom/glue'], ['spullen zoeken', 'o:cartonboite'], ['tekenen', 's:du-dessin'], ['opruimen', 's:range-caisse']];
const SAMENMAKEN = [['een reuzenbloem', 'x:reuzenbloem'], ['een kartonnen huis', 'x:kartonhuis'], ['een lange trein van dozen', 'x:dozentrein'], ['een grote wandplaat', 'x:wandplaat']];
p('K-082', 'samenmaken', 'Samen iets groots maken',
  ['Wat maken jullie? Teken wie meedoet en trek een lijn naar de taak.', 'Kies samen. Teken wie meedoet. Trek een lijn naar elke taak.', 'Maak een plan met de groep. Hoe ging het? Teken wat jullie maakten.'],
  'Samen een plan maken, taken verdelen en het werk met elkaar afmaken.',
  {
    weten: 'Eén blad per groepje. Laat het groepje eerst praten en dan pas invullen. Zo leren kinderen kiezen, luisteren en een ander iets gunnen.',
    lv: [
      { zo: 'Twee kinderen werken samen. Ze kleuren wat ze gaan maken. Links tekenen ze zichzelf en ze trekken een lijn naar de taak die ze doen.', b: [eigen({ rijen: [{ lead: 'o:ico-pense', say: 'Wat maken jullie?', o: SAMENMAKEN }], k: 3, h: 200, leadW: 104 }), Z.taken({ n: 2, h: 480, taak: TAAK })], key: 'Alles is goed. Doet iemand twee taken, dan komen er twee lijnen.', praat: 'Wat doe je als jullie allebei hetzelfde willen doen?' },
      { zo: 'Vier kinderen werken samen. Ze kiezen wat ze maken, tekenen zichzelf en trekken een lijn naar een taak. Iedereen heeft iets te doen.', b: [eigen({ rijen: [{ lead: 'o:ico-pense', say: 'Wat maken jullie?', o: SAMENMAKEN }], k: 4, h: 170, leadW: 104 }), Z.taken({ n: 4, h: 510, taak: TAAK })], key: 'Alles is goed. Vraag: “Heeft iedereen een taak? Wie helpt wie?”', praat: 'Wat ging er samen beter dan alleen?' },
      { zo: 'Boven maken drie kinderen hun plan. Als het af is, kleuren ze samen hoe het ging en tekenen ze wat ze hebben gemaakt.', b: [Z.taken({ n: 3, h: 384, taak: TAAK }), eigen({ rijen: [{ lead: 'x:kijk', say: 'Hoe ging het samen?', o: [['we luisterden naar elkaar', 'o:rg-ecoute'], ['we hielpen elkaar', 'a:hjalpupp'], ['we maakten het af', 'a:t4'], ['iedereen deed mee', 'a:ringdans']] }], k: 4, h: 140, leadW: 90 }), teken({ h: 170 })], key: 'Alles is goed. Vraag: “Wat doen jullie de volgende keer anders?”', praat: 'Wat was moeilijk? Hoe hebben jullie dat opgelost?' },
    ],
  });

const KRING5 = [['thuis', 'o:hm#volets'], ['onze klas', 'x:kring'], ['een club, zoals voetbal of zwemles', 'x:keus#voetbal'], ['onze buurt', 'n:rijtjeshuis'], ['familie die ergens anders woont', 'n:station']];
p('K-978', 'mijngroepen', 'Bij welke groepen hoor ik?',
  ['Wie zijn er bij jou thuis? En in de klas? Teken een paar mensen.', 'Kies drie groepen waar jij bij hoort. Kleur ze en teken wie erbij is.', 'Wie helpt de groep? Trek een lijn. Teken daarna jouw groepen.'],
  'Vertellen bij welke groepen je hoort en wat je daar samen doet.',
  {
    letop: 'Niet ieder kind zit op een club. Alles telt: een vriendenclubje, neven en nichten, de kinderen uit de straat.',
    lv: [
      { zo: 'Het kind tekent in het vak met het huis mensen van thuis, in het vak met de kring een paar kinderen uit de klas.', b: [teken({ n: 2, h: 440, bij: ['o:hm#volets', 'x:kring'] }), eigen({ rijen: [{ lead: 'x:kring', say: 'Wat doe je graag samen in de klas?', o: [['zingen', 'a:sjunger'], ['bouwen', 'a:bygger'], ['buiten spelen', 'a:leker'], ['voorlezen', 's:histoirelue'], ['samen eten', 'a:lunch']] }], k: 4, h: 230 })], key: 'Alles is goed.', praat: 'Wat doe je alleen thuis en niet op school?' },
      { zo: 'Bovenaan kiest het kind drie groepen. In elk vak tekent het daarna één van die groepen met de mensen erbij.', b: [eigen({ rijen: [{ lead: 'o:ico-moi', say: 'Bij welke groepen hoor jij?', o: KRING5 }], k: 5, h: 200, leadW: 84 }), teken({ n: 3, h: 470 })], key: 'Alles is goed. Laat het kind vertellen wat het in elke groep doet: spelen, leren, helpen.', praat: 'In welke groep ben jij de jongste? En de oudste?' },
      { zo: 'In een groep is er vaak iemand die helpt en let op de regels. Het kind zoekt wie bij welke groep hoort. Daarna tekent het twee eigen groepen.', b: [lijn({ n: 3, h: 420, paren: [{ l: ['de voetbalclub', 'x:keus#voetbal'], r: ['de trainer', 'n:trainer'] }, { l: ['de klas', 'x:kring'], r: ['de juf', 's:qui-maitresse'] }, { l: ['de bibliotheek', 'n:bieb'], r: ['de voorleesoma', 'n:voorleesoma'] }, { l: ['de bus', 'n:t-bus'], r: ['de buschauffeur', 'n:buschauffeur'] }, { l: ['de zwemles', 'n:zwembad'], r: ['de badjuf', 'x:badjuf'] }] }), teken({ n: 2, h: 256 })], praat: 'Hoe help jij in jouw groep?' },
    ],
  });

const NOOD = [
  { say: 'Dit kind is gevallen en heeft een schaafwond.', l: ['een geschaafde knie', 's:genou'], r: ['een pleister', 'su/pflaster'] }, { say: 'De arm van de jas zit vast.', l: ['een mouw die vastzit', 's:manchecoincee'], r: ['helpen met de mouw', 'o:ai-manche'] },
  { say: 'De tassen zijn te zwaar.', l: ['zware tassen', 'a:tung'], r: ['samen dragen', 'o:ai-porter'] }, { say: 'De melk is omgevallen.', l: ['omgevallen melk', 's:laitrenverse'], r: ['een doek', 'x:doek'] }, { say: 'Dit kind is alleen en wil graag meespelen.', l: ['alleen staan', 'a:ensam'], r: ['meenemen naar het spel', 'o:ai-main'] },
  { say: 'Dit kind wordt helemaal nat.', l: ['in de regen staan', 'a:blot'], r: ['samen onder de paraplu', 'o:ai-parapluie'] }, { say: 'Dit kind heeft dorst.', l: ['dorst hebben', 'a:torstig'], r: ['een glas water', 'o:verreeau'] },
];
p('K-786', 'helpen', 'Helpen: wie heeft wat nodig?',
  ['Wat helpt hier? Omcirkel het.', 'Wat heeft deze persoon nodig? Trek een lijn.', 'Hoe help je het best? Omcirkel nummer 1, 2 of 3.'],
  'Zien wat iemand nodig heeft, eerst vragen en dan helpen.',
  {
    lv: [
      { zo: 'Vertel wat er gebeurt. Vraag eerst: “Wat zou je zeggen?” Daarna omcirkelt het kind wat helpt.', b: [kies({ n: 4, k: 2, h: 690, picMax: 150, leadW: 210, free: true, bank: NOOD.map((q) => ({ say: q.say, lead: q.l[1], r: q.r, x: NOOD.map((z) => z.r).filter((z) => z !== q.r && !(q.r[1] === 'o:ai-main' && z[1] === 'o:ai-parapluie') && !(q.r[1] === 'o:ai-parapluie' && z[1] === 'o:ai-main')) })) })], praat: 'Wie heb jij vandaag geholpen?' },
      { zo: 'Links heeft iemand hulp nodig. Rechts staat wat helpt. Lees voor en laat het kind een lijn trekken.', b: [lijn({ n: 5, h: 700, picMax: 124, paren: NOOD })], praat: 'Wat zeg je als iemand geen hulp wil?' },
      { zo: 'Lees voor wat er gebeurt en lees dan de drie zinnen. Bij welke zin luister je goed naar de ander?', b: [hoor({ n: 4, h: 690, leadW: 190, bank: [
        { v: 'Je vriend krijgt zijn jas niet dicht.', lead: 's:blousonbloque', r: 'Ik vraag: zal ik je even helpen?', x: ['Ik trek de rits zo hard mogelijk omhoog.', 'Ik zeg: dat kon ik al toen ik vier was.', 'Ik loop alvast zonder hem naar buiten.'] }, { v: 'Een kind heeft zijn knie geschaafd.', lead: 's:genou', r: 'Ik blijf erbij en roep een volwassene.', x: ['Ik ren hard weg, want het bloedt.', 'Ik zeg dat hij niet zo hard moet huilen.', 'Ik smeer er zand op.'] },
        { v: 'Een kind bouwt iets en zegt: ik wil het zelf doen.', lead: 'a:t1', r: 'Ik kijk toe en help pas als hij het vraagt.', x: ['Ik leg vlug het laatste blok erop.', 'Ik zeg dat ik het veel beter kan.', 'Ik haal er een blok onderuit.'] }, { v: 'Een kind is verdrietig.', lead: 'a:nashand', r: 'Ik vraag wat er is en of ik mag blijven.', x: ['Ik zeg: doe niet zo raar.', 'Ik vertel aan iedereen dat ze huilt.', 'Ik pak haar vast, ook als ze dat niet wil.'] },
        { v: 'De buurvrouw draagt zware tassen.', lead: 'a:tung', r: 'Ik vraag: mag ik iets voor u dragen?', x: ['Ik trek een tas uit haar hand.', 'Ik kijk wat voor lekkers erin zit.', 'Ik zeg dat ze minder moet kopen.'] }, { v: 'Een kind heeft per ongeluk melk gemorst.', lead: 's:laitrenverse', r: 'Ik pak een doek en ruim mee op.', x: ['Ik roep hard: kijk, wat een kliederboel!', 'Ik schuif het bekertje naar iemand anders.', 'Ik wacht tot de juf het heeft gezien.'] },
      ] })], praat: 'Wanneer wil jij liever géén hulp?' },
    ],
  });

module.exports = LIST;
