/**
 * _no-last5-pages.js: the three research sheets for the last goals of LK20 that no lesson taught (batch no-last5, Daily Teaching System,
 * 2026-12-23): G2-149 folkegrupper i Norge (KM14728), G3-168 samenes status som urfolk (KM14671), G3-169 måltidsskikker (KM13624).
 * The class takes every answer from a source that the people themselves have made; the sheet says nothing about any people but the names
 * and the official status (Sametinget, Regjeringen, Grunnloven § 108). So: no picture, no fact and no example about Sami life here, and
 * none may be added before a Sami reader has read it (stage-p/HELD-MINORITIES.md). The only questions with a right answer are about sources.
 */
'use strict';
const K = require('./_no-world-3-kit.js');
const P = [];
const EGET = 'elevens eget svar fra kilden';
/** what kind of source it is: boxes to tick, nothing right or wrong */
const slag = (c, h, L) => ({ ...c.liste(h, L, { cols: 3 }), key: 'etter kilden dere bruker' });
const tabell = (c, h, cols, rows, p) => c.table(h, cols, rows, { min: 46, max: 64, key: EGET, ...p });
const linjer = (c, h, n, start, rep) => c.ecris(h, n, start || '', { rep: rep || 'eget svar fra kilden' });

/* ---------------------------------------------------------------- 2. trinn: folkegrupper i Norge */
P.push({ id: 'G2-149', slug: 'peoples-of-norway-research', type: 'reading-comprehension', age: '7-9', band: 'G2', point: '2:peoples-of-norway-research',
  en: ['Peoples of Norway: We Find Out', 'Which people do you read about? Tick, draw and write a word.', 'Tick the people. Write the source and what you found out.', 'Compare two peoples in the table. Tick, and write what is the same.'],
  title: 'Folkegrupper i Norge: Vi finner ut mer', but: 'Finne ut noe om en folkegruppe i Norge og si hvem kilden kommer fra.',
  ins: ['Hvilket folk leser dere om? Kryss av, tegn, og skriv et ord.', 'Kryss av for folket. Skriv hvem som forteller, og hva dere fant ut.', 'Sammenlign to folk i tabellen. Kryss av, og skriv hva som er likt.'],
  how: 'Les arket høyt. Vis eller les kilden to ganger. Si navnet på den som har laget den, og skriv det på tavla. Den som ikke skriver ennå, tegner og forteller.',
  know: 'Samene er urfolk i Norge. Jøder, kvener/norskfinner, romer, romanifolk/tatere og skogfinner er nasjonale minoriteter. Velg en kilde som folket selv står bak: NRK Sápmi, et samisk museum, Sametinget eller en barnebok av en samisk forfatter. Om de andre kan dere spørre Kvensk institutt, Norsk Skogfinsk Museum, Glomdalsmuseet, Jødisk Museum i Oslo eller biblioteket.',
  safe: 'Vi kler oss ikke ut. Ingen elev skal svare for et helt folk, og den som selv hører til, bestemmer alene om hun eller han vil fortelle.',
  lv: (lv, c) => {
    const FOLK = ['samer (urfolk)', 'jøder', 'kvener/norskfinner', 'romer', 'romanifolk/tatere', 'skogfinner'];
    const TEMA = [['språket', 'Hvilket språk hørte dere? Skriv et ord.', 'ord på språket', 'Tegn det et av ordene betyr.'], ['musikk og sang', 'Hva handlet sangen om?', 'musikk', 'Tegn det sangen handler om.'], ['familien', 'Hvem er med i familien?', 'familie', 'Tegn hvem som er med i familien.'], ['skole og lek', 'Hva gjør barna når de har fri?', 'lek', 'Tegn noe barna liker å gjøre.'], ['en viktig dag', 'Hvilken dag feirer de? Når er den?', 'en viktig dag', 'Tegn noe som skjer den dagen.']], t = c.un(TEMA);
    const Q = [['Dere vil vite hvordan barn i et folk har det i dag. Hvem spør dere?', 'et barn fra folket', ['en turist fra i fjor', 'en som selger suvenirer']], ['Boka forteller om én familie. Hva vet dere da?', 'noe om den familien', ['noe om alle i folket', 'noe om alle i Norge']], ['Hvorfor skriver dere navnet på boka?', 'så andre kan finne den', ['så arket blir fullt', 'så boka blir finere']], ['Hva gjør dere når dere ikke forstår et ord i kilden?', 'spør eller slår det opp', ['later som ingenting', 'finner på noe selv']], ['Dere finner ikke svaret i kilden. Hva gjør dere?', 'leter i en kilde til', ['gjetter og skriver det', 'sier at det ikke finnes']]];
    const Q3 = [['Boka er femti år gammel. Hva passer den best til?', 'å vite noe om før', ['å vite noe om i dag', 'å vite noe om neste år']], ['To kilder sier ikke det samme. Hva gjør dere?', 'ser hvem som har laget dem', ['tar den med flest bilder', 'tar den som er kortest']], ['En film viser en fest. Hva vet dere ikke da?', 'hvordan en vanlig dag er', ['at noen feirer noe', 'at noen har laget filmen']], ['Hvem kan best si hva folket vil bli kalt?', 'de som hører til folket', ['de som tegner kartet', 'de som bor lengst unna']], ['Noen sier: «Alle i det folket liker det samme.» Hva svarer dere?', '«Folk i samme folk er ulike.»', ['«Ja, det gjelder alle folk.»', '«Ja, det sto sikkert i boka.»']]];
    if (lv === 1) return [slag(c, 'Hvilket folk leser dere om? Kryss av.', FOLK), linjer(c, 'Hva heter kilden, og hvem har laget den?', 1, '', 'eget svar: navnet på kilden og på den som har laget den'), { ...c.dessine(t[3]), key: 'egen tegning fra kilden' }, linjer(c, 'Skriv et ord dere lærte.', 1, '', 'eget svar: et ord fra kilden'), c.q('', Q, 1)];
    if (lv === 2) return [slag(c, 'Hvilket folk leser dere om? Kryss av.', FOLK), tabell(c, 'Hvor vet dere det fra?', [['kilden heter', 325], ['laget av', 325]], [['', '']], { min: 50, max: 58 }), linjer(c, t[1], 2), linjer(c, t[0] === 'familien' ? 'Hva gjør familien sammen?' : 'Hvem er med i familien i kilden?', 1), linjer(c, 'Hva lurer dere fortsatt på?', 1, '', 'eget spørsmål')];
    return [tabell(c, 'Skriv navnet på det andre folket øverst. Fyll ut.', [['', 170], ['samer', 240], ['et folk til', 240]], [['navn på folket', 'samer', ''], [t[0] === 'familien' ? 'dette gjør familien sammen' : t[2], '', ''], ['hvem er med i familien', '', ''], ['kilde', '', '']], { min: 48, max: 58 }), linjer(c, 'Hva er likt for barna i de to kildene?', 2), c.q('', Q3, 1), linjer(c, 'Hva lurer dere fortsatt på?', 1, '', 'eget spørsmål')];
  } });

/* ---------------------------------------------------------------- 3. trinn: urfolk */
const TEMA3 = ['skole og språk', 'arbeid', 'musikk og kunst', 'å være med og bestemme', 'hverdagen til barna'];
P.push({ id: 'G3-168', slug: 'sami-indigenous-status-research', type: 'reading-comprehension', age: '8-10', band: 'G3', point: '3:sami-indigenous-status-research',
  en: ['Why Are the Sami an Indigenous People? We Research', 'Name your source and write one reason. Write about then and now, and tick.', 'Write who made the sources, two reasons, and what was before and is now.', 'Compare two sources. Write the reasons and what you will say to the class.'],
  title: 'Hvorfor har samene status som urfolk? Vi undersøker', but: 'Finne grunner til at samene er urfolk, i kilder som samer selv har laget.',
  ins: ['Skriv navnet på kilden og en grunn. Skriv om før og nå, og kryss av.', 'Skriv hvem som har laget kildene. Skriv to grunner, og om før og nå.', 'Sammenlign to kilder. Skriv grunnene og det dere vil si til klassen.'],
  how: 'Finn to kilder på forhånd, og se gjennom dem. Én skal forklare ordet urfolk, og én skal fortelle om livet i dag. Hver gruppe presenterer til slutt grunnene sine og sier hvem de har dem fra.',
  know: 'Sametinget skriver om Sápmi: «Det samiske folket har bodd i disse områdene lenge før landegrensene ble etablert.» Norge sluttet seg til ILO-konvensjonen om urfolk i 1990, og siden 2023 står ordet urfolk i Grunnloven § 108. Velg kilder som samer selv har laget: Sametinget, NRK Sápmi, et samisk museum (RiddoDuottarMuseat, Várdobáiki, Árran eller Saemien Sijte) eller en bok av en samisk forfatter.',
  safe: 'Snakk om samer som lever i dag, ikke bare om før. Vi kler oss ikke ut. Ingen elev skal svare for et folk, og en samisk elev bestemmer alene om hun eller han vil fortelle.',
  lv: (lv, c) => {
    const tema = c.un(TEMA3);
    const Q = [['Dere vil vite hvordan noen lever i dag. Hvilken kilde passer best?', 'et intervju fra i år', ['en bok fra 1950', 'en reklame for en reise']], ['Hvorfor skriver dere hvem som har laget kilden?', 'så andre kan sjekke svaret', ['så arket ser finere ut', 'så teksten blir lengre']], ['Kilden forteller om én familie. Hva vet dere da?', 'noe om akkurat den familien', ['hvordan alle i folket lever', 'hvordan alle levde før i tida']], ['En tekst har verken navn eller dato. Hva gjør dere?', 'sjekker svaret i en kilde til', ['skriver av alt sammen', 'sier at alt er løgn']], ['Hvem spør dere først når dere vil vite noe om et folk?', 'noen som selv hører til folket', ['noen som har reist forbi', 'noen som har sett en film om det']]];
    const HVORFOR = 'Hvorfor har samene status som urfolk i Norge?';
    if (lv === 1) return [linjer(c, 'Hva heter kilden, og hvem har laget den?', 1, '', 'eget svar: navnet på kilden og på den som har laget den'), linjer(c, HVORFOR + ' Skriv en grunn fra kilden.', 2, 'En grunn er at', 'eget svar fra kilden, se også «Godt å vite»'), tabell(c, `Før og nå: ${tema}`, [['før', 325], ['nå', 325]], [['', '']], { min: 76, max: 110 }), c.q('', Q, 1), linjer(c, 'Hva lurer dere fortsatt på?', 1, '', 'eget spørsmål')];
    if (lv === 2) return [tabell(c, 'Kildene våre', [['kilden heter', 260], ['laget av', 260], ['år', 130]], [['', '', ''], ['', '', '']], { min: 44, max: 52 }), linjer(c, HVORFOR + ' Skriv to grunner fra kildene.', 4, '', 'eget svar fra kildene, se også «Godt å vite»'), tabell(c, `Før og nå: ${tema}`, [['før', 325], ['nå', 325]], [['', '']], { min: 84, max: 130 }), linjer(c, 'Hva lurer dere fortsatt på?', 2, '', 'eget spørsmål')];
    return [tabell(c, HVORFOR, [['', 150], ['kilde 1', 250], ['kilde 2', 250]], [['laget av, år', '', ''], ['grunner', '', ''], ['Hvorfor stoler vi på den?', '', '']], { min: 60, max: 90, key: 'elevens eget svar fra kildene, se også «Godt å vite»' }), tabell(c, `Før og nå: ${tema}`, [['før', 325], ['nå', 325]], [['', '']], { min: 70, max: 100 }), linjer(c, 'Skriv det dere vil si til klassen. Si hvem dere vet det fra.', 4), linjer(c, 'Hva lurer dere fortsatt på?', 1, '', 'eget spørsmål')];
  } });

/* ---------------------------------------------------------------- 3. trinn: måltidsskikker */
P.push({ id: 'G3-169', slug: 'meal-customs-research', type: 'reading-comprehension', age: '8-10', band: 'G3', point: '3:meal-customs-research',
  en: ['Meal Customs: We Ask and Compare', 'Tick the meal. Write in the table what you found out. Tick an answer.', 'Fill in the table about three meals. Write why we eat together.', 'Compare three meals. Write what is the same, and what the class can do.'],
  title: 'Måltidsskikker: Vi spør og sammenligner', but: 'Finne ut hvordan folk spiser sammen, og snakke om hvorfor det er godt.',
  ins: ['Kryss av for måltidet dere leser om. Skriv i tabellen det dere fant ut.', 'Fyll ut tabellen om tre måltider. Skriv hvorfor vi spiser sammen.', 'Sammenlign tre måltider. Skriv hva som er likt, og hva klassen kan gjøre.'],
  how: 'La gruppene finne ett norsk måltid, ett samisk og ett fra en annen kultur, hvert fra sin kilde. Etterpå deler dere det dere fant, og snakker om hva som gjør at det er godt å spise sammen.',
  know: 'En skikk er noe mange pleier å gjøre, ikke noe alle gjør. Finn det samiske måltidet i en kilde som samer selv har laget: NRK Sápmi, et samisk museum, Sametingets bibliotek eller en bok av en samisk forfatter. Finn de andre i en kokebok, en film eller hos noen som vil fortelle.',
  safe: 'Ingen elev skal svare for en kultur eller fortelle hva familien spiste i går. Smaker dere på mat, sjekker du allergier og matregler først.',
  lv: (lv, c) => {
    const M = c.un(['en vanlig dag', 'når det kommer gjester', 'en fest eller en høytid', 'frokost', 'når vi spiser ute']);
    const Q = [['Kilden viser én familie ved bordet. Hva vet dere da?', 'hvordan den familien spiser', ['hvordan alle i landet spiser', 'hva alle liker best']], ['Du er gjest og kjenner ikke skikken. Hva gjør du?', 'ser på verten og spør', ['begynner å spise med en gang', 'ler av det de andre gjør']], ['Hva er en skikk?', 'noe mange pleier å gjøre', ['noe alle må gjøre', 'noe ingen gjør lenger']], ['Hvem spør dere om skikkene ved et bord?', 'de som spiser der', ['de som selger bordet', 'de som bor lengst unna']], ['En du spiser med, takker nei til kjøttet. Hva sier du?', '«Vil du ha noe annet?»', ['«Du må smake litt.»', '«Da får du ingenting.»']]];
    const R = [['Hva står på bordet?'], ['Hva gjør de før de spiser?'], ['Hvem spiser sammen?']];
    if (lv === 1) return [slag(c, 'Hva slags måltid leser dere om? Kryss av.', ['et norsk måltid', 'et samisk måltid', 'fra en annen kultur']), tabell(c, `Måltidet: ${M}`, [['spørsmål', 230], ['det sier kilden', 420]], R.concat([['Hvem har laget kilden?']]).map((r) => [r[0], '']), { min: 47, max: 60 }), c.q('', Q, 1), linjer(c, 'Hva er fint med å spise sammen med noen?', 2, '', 'egen mening, for eksempel: Vi får tid til å snakke sammen.')];
    if (lv === 2) return [tabell(c, `Tre måltider: ${M}`, [['', 150], ['norsk', 166], ['samisk', 166], ['fra en annen kultur', 168]], R.map((r) => [r[0], '', '', '']).concat([['Kilde', '', '', '']]), { min: 62, max: 84 }), linjer(c, 'Hvorfor er det godt å spise sammen? Skriv to grunner gruppa er enig om.', 3, '', 'egen mening, for eksempel: Vi får tid til å snakke, og ingen sitter alene.'), linjer(c, 'Hva vil dere spørre mer om?', 1, '', 'eget spørsmål')];
    return [tabell(c, `Tre måltider: ${M}`, [['', 150], ['norsk', 166], ['samisk', 166], ['fra en annen kultur', 168]], R.slice(0, 2).map((r) => [r[0], '', '', '']).concat([['Kilde, laget av', '', '', '']]), { min: 66, max: 88 }), tabell(c, 'Sammenlign de tre måltidene.', [['likt', 325], ['ulikt', 325]], [['', '']], { min: 84, max: 120 }), linjer(c, 'Klassen skal spise sammen. Skriv en plan som gjør at alle har det godt ved bordet.', 4, '', 'egen plan, for eksempel: Alle får en plass, vi venter på hverandre, og det finnes mat alle kan spise.')];
  } });

const ALL = Object.fromEntries(P.map((p) => [p.id, { ...p, full: p.but, short: p.but }]));
module.exports = { ALL, K };
