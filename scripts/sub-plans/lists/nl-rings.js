/**
 * The two moments without a sheet of the Dutch substitute lessons taal of groep 3 (2026-12-22, batch nl-units-1): four sheets in 45
 * minutes are too many for six-year-olds. The lesson opens in the circle with a language game said aloud and ends with a rhyme, a
 * book or a quiet game; the two moments between have one sheet each. The sheets of these two moments stay in the pack as spare ones
 * (`spare`), for the afternoon or the next day. [from which week, text]: a game comes when the class has had what it needs. Nothing
 * here asks for things from home or for a word a child of this class may not know from the lessons.
 * oral(grade, subject, week or position, key) → the text of `together`, or null where the lesson keeps its four sheets.
 */
'use strict';
const morning = [
  [1, 'Namen klappen: noem je eigen naam en klap de lettergrepen: “Ka-rin”, twee. De kinderen doen om de beurt hun naam, de klas klapt mee. Wie liever stil is, wijst een klasgenoot aan die de naam zegt. Sluit af met de vraag: “Wie heeft de langste naam om te klappen?”', { to: 12 }],
  [1, 'Wat hoor je? De kinderen doen hun ogen dicht. Maak achter een groot boek een geluid: sleutels, papier, een stoel die schuift, water in een beker. Wie het weet, steekt een vinger op. Laat daarna een kind het geluid maken.', { to: 20 }],
  [2, 'De juf of meester in de war: vertel dat je de regels van de kring niet kent. Praat door een kind heen, kijk weg als iemand iets zegt. De klas legt uit hoe het wél moet, en jij doet het voor. Laat daarna twee kinderen het laten zien.', { to: 14 }],
  [2, 'Vooraan hetzelfde: zeg “maan” en rek de eerste klank: mmm. Welke woorden beginnen ook zo? Muis, mand, melk. Doe daarna /s/ en /v/. Noem steeds de klank en niet de naam van de letter. Een naam van een kind uit de klas mag ook.', { to: 18 }],
  [3, 'Hakken als een robot: zeg “v - i - s” met stukjes ertussen. De klas plakt het woord en zegt “vis”. Ga door met kaas, mes, raam, roos. Bij elk woord hakt een kind het met de handen na. Daarna is een kind de robot; fluister het een woord in.', { later: 23, swap: [['“v - i - s”', '“s - t - oe - l”'], ['zegt “vis”', 'zegt “stoel”'], ['kaas, mes, raam, roos', 'kast, plant, broek, trein']] }],
  [4, 'Ik zie, ik zie: “Ik zie, ik zie iets en het begint met /k/.” Zeg de klank kort. De klas raadt: kast, kraan, klok. Het kind dat het raadt, kiest iets nieuws en fluistert het eerst in jouw oor.'],
  [5, 'Rijmketting: zeg “boot”. Een kind zegt een woord dat erop rijmt: rood. Zo gaat het door tot niemand meer iets weet. Verzonnen woorden mogen, als ze maar rijmen. Begin opnieuw met “kat”, “huis” en “boom”. Welke ketting werd de langste?'],
  [6, 'Hoor je de lange of de korte klank? Zeg “maan”: de armen gaan wijd. Zeg “man”: de handen gaan tegen elkaar. Ga door met boom, bom, zoon, zon, raam, ram. Spreek de woorden rustig uit en laat de klas ze eerst nazeggen.'],
  [8, 'Letters in de lucht: teken met je vinger een grote letter in de lucht en sta daarbij met je rug naar de klas, zodat niemand hem spiegelt. De kinderen zeggen de klank. Daarna tekenen ze in tweetallen een letter in de lucht voor elkaar.'],
  [10, 'Op reis: “Ik ga op reis en ik neem mee: een tent.” Het volgende kind zegt de zin na en doet er iets bij. Stop bij zes dingen en begin opnieuw bij een ander kind. Help met een gebaar als iemand iets is vergeten; dat hoort bij het spel.'],
  [12, 'Eén klank anders: zeg “kat”. Haal de /k/ weg en zet er een /m/ voor: “mat”. Vraag: “Wat krijg je met /r/? En met /l/?” Ga daarna door met “boek”: hoek, zoek, koek. De klas zegt eerst het woord en hakt het dan.'],
  [14, 'Raad mijn woord: “Het is een dier. Het is groot en grijs. Het heeft een slurf.” De klas wacht tot de laatste aanwijzing. Doe er zo drie. Daarna denkt een kind aan een dier of een ding en geeft zelf drie aanwijzingen.'],
  [16, 'Luister en doe: geef een opdracht van twee stappen. “Tik eerst op je neus en ga dan staan.” De klas wacht tot je klaar bent en doet het dan. Maak er langzaam drie stappen van. Wie wil een opdracht voor de klas bedenken?'],
  [19, 'Woord op het bord: schrijf “kat” en laat de klas het lezen. Veeg de k weg en schrijf een m. Wat staat er nu? Ga zo door: man, pan, pen, pet. Steeds verandert er één letter. Een kind wijst aan welke letter anders is.'],
  [22, 'Vol of leeg: schrijf vijf korte woorden op het bord, zoals “stap”, “klok”, “hand”, “brood”, “melk”. De klas leest ze samen. Alle ogen dicht: veeg één woord weg. Welk woord is weg? Schrijf het met hulp van de klas terug.', { early: 25, swap: [['“stap”, “klok”, “hand”, “brood”, “melk”', '“kat”, “boek”, “huis”, “neus”, “zoek”']] }],
  [27, 'Het alfabet doorgeven: zeg samen het alfabet op, elk kind één letter. Wie aan de beurt is, gaat staan. Lukt het rondje? Doe het dan fluisterend. Vraag tot slot: “Welke letter komt na de m? En welke vlak voor de s?”'],
  [28, 'Vertel verder: begin een verhaal. “Op een ochtend stond er een leeuw voor de school.” Vijf kinderen doen er elk één zin bij. Herhaal samen: wie was het, waar was het, wat gebeurde er? Bedenk met de klas een slot.', { later: 33, swap: [['“Op een ochtend stond er een leeuw voor de school.”', '“Op een avond lag er een brief onder mijn kussen.”']] }],
  [31, 'Lange woorden springen: zeg “tomaat”. De kinderen springen één keer voor elk stukje: to-maat. Doe ook “ballon”, “aardappel”, “olifant”, “boterham”. Vraag vóór het springen: “Hoeveel denk je?” Een kind kiest het volgende woord.'],
  [34, 'Waar of niet waar? Zeg een zin over de klas: “Er hangt een klok boven de deur.” Klopt het, dan steken de kinderen hun duim op. Klopt het niet, dan verbeteren ze de zin. Na vijf zinnen bedenkt een kind er een.'],
  [36, 'Andersom: jij zegt “groot”, de klas zegt “klein”. Ga door met open, warm, vol, licht, langzaam. Daarna met een beweging erbij: jij loopt zwaar, zij lopen licht. Bij welk woord zijn er twee antwoorden? “Oud” kan nieuw zijn en ook jong.'],
  [38, 'Eerst, dan, tot slot: doe iets voor zonder te praten: pak een boek, blader erin, zet het terug. De klas vertelt het in drie zinnen: “Eerst … Dan … Tot slot …” Een kind bedenkt daarna zelf drie dingen en doet ze voor.'],
];
const closing = [
  [1, 'Het boek van de week: kies een prentenboek uit de klas en lees de eerste bladzijden voor. Stop op een spannend moment. Twee kinderen vertellen hoe het verder kan gaan. Lees daarna het vervolg, of laat het liggen voor later op de dag.'],
  [1, 'Vingers slapen: de kinderen leggen hun handen op tafel. Jij zegt zacht: “De duim gaat slapen, de wijsvinger gaat slapen …” Vinger voor vinger wordt het stil. Als alle tien slapen, vraag je fluisterend: “Wat ging er goed vandaag?”'],
  [3, 'Een versje: zeg een versje dat de klas al kent, eerst samen, dan fluisterend, dan alleen met de lippen. Weet je er geen? Vraag het aan de kinderen, zij leren het jou. Laat het rijmwoord steeds weg en laat de klas het zeggen.'],
  [4, 'Teken in de lucht: de kinderen tekenen met hun vinger langzaam een huis, een boom, een golf. Daarna met de ogen dicht. Zeg bij elke lijn wat hij doet: omhoog, omlaag, rond. Tot slot tekent een kind iets en raadt de klas wat het is.'],
  [6, 'Wat is er weg? Leg vijf dingen uit de klas op een tafel: een krijtje, een kwast, een beker, een blok, een boek. Noem ze samen. Ogen dicht: haal er één weg. Wie weet het? Wissel daarna van plek in plaats van weghalen.'],
  [9, 'Uit het raam: kijk samen uit het raam. Wat zie je, wat hoor je? Elk kind dat wil, zegt één zin die begint met “Ik zie” of “Ik hoor”. Herhaal een korte zin rustig en rek je daarna met z’n allen uit.'],
  [12, 'Stil voorlezen met gebaren: lees een kort verhaal of een gedicht voor. Spreek twee gebaren af: komt er een dier voor, dan maken de kinderen oren; komt er een kleur voor, dan wijzen ze die in de klas aan.'],
  [16, 'Complimentenkring: jij begint: “Ik zag dat jullie goed op elkaar wachtten.” Wie wil, noemt iets wat een ander kind vandaag goed deed. Drie of vier zijn genoeg. Wie niets wil zeggen, geeft een knikje door.'],
  [20, 'Leesrust: ieder kind kiest een boekje dat het al eens heeft gelezen en leest er vijf minuten in, alleen of met een maatje. Plaatjes kijken is ook goed. Loop rond en laat twee kinderen een zin aan jou voorlezen.'],
  [24, 'Raad de zin: denk aan een zin die op het werkblad stond en zeg hem zonder het laatste woord. De klas vult hem aan. Doe het vier keer. Daarna mag een kind een zin van het blad kiezen en hem zo voorlezen.'],
  [29, 'Vertel het na: vraag wie in drie zinnen kan vertellen waar het verhaal of het blad van vandaag over ging. De klas luistert en steekt een duim op als het klopt. Een tweede kind vertelt wat het leukste stukje was.'],
  [33, 'Woord van de dag: laat de kinderen een mooi of gek woord van vandaag noemen. Schrijf er drie op het bord. Lees ze samen in stukjes en klap mee. De klas kiest er één en maakt er een zin mee. Veeg het bord schoon en neem afscheid.'],
  [38, 'Een briefje voor je juf of meester: vraag wat de klas wil vertellen over deze les. Schrijf twee zinnen van de kinderen op een blad, met een hoofdletter en een punt. Lees het samen voor en leg het op het bureau.'],
];
const BANK = { morning, closing }, AT = { early: 5, middle: 18, late: 34 }, WEEKS = 40;
/** the words of a game change with the year: { later: week, swap } from that week on, { early: week, swap } before it; { to: week } ends it */
const textAt = ([, text, o], w) => (o && o.swap && (o.later ? w >= o.later : w < o.early) ? o.swap.reduce((t, [a, b]) => { if (!t.includes(a)) throw new Error('nl-rings: ' + a); return t.replace(a, b); }, text) : text);
/** the game of a week: among those the class has reached, the one used least, and of these the newest */
const PLAN = Object.fromEntries(Object.entries(BANK).map(([key, list]) => {
  const uses = list.map(() => 0), at = {};
  const take = (w, not) => { let best = -1; list.forEach(([from, , o], i) => { if (from <= w && !(o && o.to < w) && i !== not && (best < 0 || uses[i] < uses[best] || (uses[i] === uses[best] && from > list[best][0]))) best = i; }); return best; };
  let last = -1;
  for (let w = 1; w <= WEEKS; w++) { last = take(w, last); uses[last]++; at[w] = textAt(list[last], w); }
  for (const [p, w] of Object.entries(AT)) { const i = take(w, -1); uses[i]++; at[p] = textAt(list[i], w); }
  return [key, at];
}));
module.exports = (grade, subject, at, key) => (grade === '1' && subject === 'literacy' && PLAN[key] ? PLAN[key][at] || null : null);
module.exports.BANK = BANK;
