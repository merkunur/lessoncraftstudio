/**
 * German texts of the Klasse-2 dk pages of Batch DE-SU-C (German Sachunterricht Klasse 2, 2026-12-17): the English
 * (dk-*, t1-*) and Swedish (noso-sv-2) layouts made German by germanK (types/_shared/su-de-k-german.js). Each entry
 * maps every printed source text to its German; a page with a source text missing here refuses, it never prints the
 * source. LOESUNG_DK holds the German teacher page («Lösung») of each type whose source build has none.
 * Read by data/sach/su-de-2c-german.js (Object.assign into its GERMAN); nothing else reads this file.
 *
 * German facts changed on purpose (each also said on the teacher page where it matters):
 *  - G2-615: Germany has no bicycle-helmet law; the German page is about «Regeln und Gesetze» and calls each one a Regel.
 *  - G2-617: German mail is carried by a company, not the state: the mail carrier is left out of the town (swap).
 *  - G2-626: the highway of 1935 becomes a Landstraße of 1955; the towns get German names.
 *  - G2-753: the Swedish church picture is left out (a church only on a Fest page); its level-3 sort of four may stand 3:1 (min 1), so the answers follow no fixed pattern.
 *  - G2-915 (twin of G1-668): the savings are in euros.
 */
'use strict';

const K = require('./su-de-k-german.js');

const WL = { 'writing lines': 'Schreiblinien' };
const SVK = /( · |: )/;
const SVT = { Facit: 'Lösung', 'Till läraren': 'Für die Lehrkraft', 'Säkerhet': 'Sicherheit', 'writing lines': 'Schreiblinien' };
const SANT = [[/\bfalskt\b/g, 'stimmt nicht'], [/\bsant\b/g, 'stimmt']];
const WB = { 'Word bank:': 'Wörter:' };
const numbered = (map, max) => { const o = {}; for (const [en, de] of Object.entries(map)) for (let n = 1; n <= max; n++) o[`${n}. ${en}`] = `${n}. ${de}`; return o; };

/** G2-915: the one-dollar bill becomes a 1-euro coin (gold ring, silver centre, as the real coin; 0 0 100 44), the price tag
 * «$5» becomes «5 €», and «$ [box]» becomes «[box] €» (the euro sign after the number, as German writes it) */
function euro915(de) {
  const per = (de.meta.items.find((x) => /^per:/.test(x)) || 'per:1').slice(4);
  // the colours of the SK palette (dk-social-1-art.js: goldFrame, goldDark, silver, ink), the value as one large «1 €»
  // (the 1-€ coin: gold ring, silver centre; the 2-€ coin the other way round)
  const [ring, mid] = per === '2' ? ['#C9CDD2', '#C9A13B'] : ['#C9A13B', '#C9CDD2'];
  const coin = '<circle cx="50" cy="22" r="20" fill="' + ring + '" stroke="#9C7A22" stroke-width="2"/><circle cx="50" cy="22" r="14" fill="' + mid + '" stroke="#9C7A22" stroke-width="1"/>' +
    '<text x="50" y="27" text-anchor="middle" font-family="Baloo 2, cursive" font-weight="700" font-size="14" fill="#2B2522">' + per + ' €</text>';
  let h = de.bodyHtml.replace(/(<g data-s1-drawn="dollar"[^>]*>)[\s\S]*?(<\/g>)/, (m, o, c) => o + coin + c);
  h = h.replace(/(data-s1-price="1"[^>]*>)\$(\d+)</g, '$1$2 €<');
  h = h.replace(/(<span class="g1-text" data-dk-box(?:="")? style="[^"]*">)\$(<\/span>)(\s*)(<div[^>]*data-dk-numbox[^>]*><\/div>)/, (m, o, c, sp, box) => box + o + '€' + c);
  const left = /.{0,80}\$.{0,40}/.exec(h.replace(/<style[\s\S]*?<\/style>/g, ''));
  if (left) throw new Error('G2-915: a dollar sign is left on the German page: ' + left[0]);
  return { ...de, bodyHtml: h };
}

/** a sentence frame that opens with «Der/Die/Das» or «Die/Der/Das»: the article goes and the child writes it with the
 * noun into the first blank (the German frame then fits its card; render lint 2026-12-17) */
function dropArticle(de) {
  return { ...de, bodyHtml: de.bodyHtml.replace(/<span class="g1-text" data-dk-box(?:="")? style="[^"]*">(?:Der\/Die\/Das|Die\/Der\/Das)<\/span>/g, '') };
}
/** G2-617: the frame as above; the flag on the school's pole was the flag of the United States: a German school has no
 * flagpole, so the pole goes */
function post617(de) {
  const d = dropArticle(de);
  // the road-works sign reads STRASSEN / BAU: the longer word is set to the sign's width (review DE-SU-C row 40)
  return { ...d, bodyHtml: d.bodyHtml.replace(/<g data-s2-drawn="flagpole"[^>]*>[\s\S]*?<\/g>/g, '')
    // (the word gets 72 % of the diamond's width, measured from the sign's own path: the signs differ in size per level)
    .replace(/(<g data-s2-sign="ROAD WORK">[\s\S]*?<path d="M([\d.]+),[\d.]+ L([\d.]+),[^>]*>[\s\S]*?)font-size="([\d.]+)"( fill="#3A3530">STRASSEN<\/text>)/g, (m, pre, x0, x1, fs, post) => `${pre}font-size="${Math.max(9, +fs - 0.5)}" textLength="${Math.round((x1 - x0) * 2 * 0.72)}" lengthAdjust="spacingAndGlyphs"${post}`) };
}
/** G2-624: «BÜCHEREI» is longer than «LIBRARY»: on its sign it is set to the sign's width; the small flag of the United
 * States on a pole (red, two white stripes, a blue corner) becomes the German flag (black, red, gold) in the same box */
function post624(de) {
  const flag = (m, x, y, w, h) => { const s = (+h / 3).toFixed(2); return [['#3A3530', 0], ['#B22234', 1], ['#E6B422', 2]].map(([c, k]) => `<rect x="${x}" y="${(+y + k * s).toFixed(2)}" width="${w}" height="${s}" fill="${c}"></rect>`).join(''); };
  de = { ...de, bodyHtml: de.bodyHtml.replace(/<rect x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)" fill="#B22234"><\/rect>(?:<rect [^>]*fill="#FFFFFF"><\/rect>){2}<rect [^>]*fill="#3C3B6E"><\/rect>/g, flag) };
  if (/#3C3B6E/i.test(de.bodyHtml)) throw new Error('G2-624: a US flag is left on the German page');
  return { ...de, bodyHtml: de.bodyHtml.replace(/(<text [^>]*?)font-size="9"([^>]*>)BÜCHEREI<\/text>/g, (m, a, b) => a + 'font-size="9" textLength="37" lengthAdjust="spacingAndGlyphs"' + b + 'BÜCHEREI</text>') };
}

/** G2-618: the small panel beside the child's drawing holds short frames (the card frames keep «Er hat sich verändert, weil») */
function post618(de) {
  const i = de.bodyHtml.indexOf('data-s2-frame="near"');
  if (i < 0) return de;
  const tail = de.bodyHtml.slice(i).split('>So hat er sich verändert:</span>').join('>Das ist neu:</span>').split('>Er hat sich verändert, weil</span>').join('>Der Grund ist:</span>');
  return { ...de, bodyHtml: de.bodyHtml.slice(0, i) + tail };
}

const GERMAN_DK = {
  /* ---------------------------------------------------------------- G2-618 Wie sich Orte verändern */
  'G2-618': { post: post618, swap: K.swapField('data/social/dk-social-2.js', 'PLACE_CHANGES', (all) => all.filter((p) => p.id !== 'desert')), labels: { ...WL,
    ...numbered({
      'An empty lot in spring and in summer: neighbors planted a garden.': 'Eine leere Fläche im Frühling und im Sommer: Nun ist dort ein Garten.',
      'A field long ago and today: it became a neighborhood.': 'Ein Feld früher und heute: Jetzt stehen dort Wohnhäuser.',
      'A fishing village long ago and today: it became a city.': 'Ein Fischerdorf früher und heute: Es ist eine Stadt geworden.',
      'A beach long ago and today: the waves washed sand away.': 'Ein Strand früher und heute: Die Wellen haben Sand weggespült.',
      'A hill in winter and in spring: the trees grow new leaves.': 'Ein Hügel im Winter und im Frühling: Die Bäume bekommen neue Blätter.',
      'A pond in winter and in spring: the ice melts.': 'Ein Teich im Winter und im Frühling: Das Eis schmilzt.',
      'A desert, dry and after a rare rain: flowers bloom.': 'Eine Wüste, trocken und nach einem seltenen Regen: Blumen blühen.',
    }, 3),
    before: 'vorher', after: 'nachher', 'Nature changed this place.': 'Das war die Natur.', 'People changed this place.': 'Das waren Menschen.',
    'It changed because': 'Er hat sich verändert, weil', 'a place near our school': 'ein Ort nahe bei unserer Schule', 'It changed:': 'So hat er sich verändert:',
  } },

  /* ---------------------------------------------------------------- G2-612 Sonne, Hitze und Kälte */
  'G2-612': { labels: { ...WL,
    'Some things protect us in more than one kind of weather. Draw all the lines you can.': 'Manches schützt uns bei mehr als einem Wetter. Zieh alle Linien, die du findest.',
    'a snowy day': 'ein Schneetag', 'a sunny beach': 'ein sonniger Strand', sunscreen: 'Sonnencreme', 'a winter coat': 'eine Winterjacke', 'a sun hat': 'ein Sonnenhut', mittens: 'Fäustlinge',
    'a cloudy spring day': 'ein bewölkter Frühlingstag', 'a hot playground': 'ein heißer Spielplatz', 'a water bottle': 'eine Trinkflasche', 'a shade tree': 'ein Baum, der Schatten gibt',
    'thermometer at 40': 'ein Thermometer, das große Hitze zeigt', 'We need sunscreen on a cloudy day too because': 'Auch bei Wolken brauchen wir Sonnencreme, weil',
  } },

  /* ---------------------------------------------------------------- G2-627 Werkzeuge und Können */
  'G2-627': { labels: { ...WL,
    'a tool or machine: color blue': 'ein Werkzeug oder eine Maschine: blau anmalen', 'a skill: color orange': 'etwas, das man weiß und kann: orange anmalen',
    'The builder uses or knows:': 'Der Handwerker benutzt oder weiß:', 'The baker uses or knows:': 'Der Bäcker benutzt oder weiß:', 'The farmer uses or knows:': 'Die Bäuerin benutzt oder weiß:',
    'a good way to measure wood': 'wie man Holz genau misst', 'a drill to make holes': 'eine Bohrmaschine, um Löcher zu bohren', 'a ladder to climb up': 'eine Leiter, um hochzusteigen',
    'how to read a building plan': 'wie man einen Bauplan liest', 'a whisk to beat eggs': 'einen Schneebesen, um Eier zu schlagen', 'a way to shape dough': 'wie man Teig formt',
    'a mixer to mix dough': 'eine Knetmaschine, um Teig zu kneten', 'an oven to bake bread': 'einen Backofen, um Brot zu backen', 'a watering can to water plants': 'eine Gießkanne, um Pflanzen zu gießen',
    'a wheelbarrow to carry dirt': 'eine Schubkarre, um Erde zu fahren', 'a way to keep cows healthy': 'wie man Kühe gesund hält', 'which seeds grow best': 'welche Samen am besten wachsen',
    'a way to build a strong wall': 'wie man eine feste Mauer baut', 'a good time to plant seeds': 'wann man am besten sät', 'a tractor to plow the field': 'einen Traktor, um das Feld zu pflügen',
    'a shovel to dig': 'eine Schaufel, um zu graben', 'how long to bake bread': 'wie lange Brot backen muss', 'the steps to make bread': 'wie man Brot Schritt für Schritt macht',
    'a rolling pin to roll dough': 'ein Nudelholz, um Teig auszurollen', 'a hammer to hit nails': 'einen Hammer, um Nägel einzuschlagen', 'a saw to cut wood': 'eine Säge, um Holz zu sägen',
    'The baker uses': 'Der Bäcker benutzt', 'to make more bread because': ', um mehr Brot zu backen, weil',
  } },

  /* ---------------------------------------------------------------- G1-667 Arbeit und Lohn */
  'G1-667': { labels: { ...WL,
    '“I am paid to drive people.”': '„Ich verdiene Geld mit Busfahren.“', '“I am paid for the food I grow and sell.”': '„Ich baue Obst und Gemüse an und verkaufe es.“',
    '“I am paid to check teeth.”': '„Ich untersuche und behandle Zähne.“', '“I am paid to bake bread.”': '„Ich verdiene Geld mit Brotbacken.“',
    'What can a family spend its pay on? Circle.': 'Wofür kann eine Familie ihr Geld ausgeben? Kreise ein.',
    'the sun': 'die Sonne', food: 'Essen', 'rent for a home': 'die Miete', clothes: 'Kleidung', 'a hug': 'eine Umarmung', shoes: 'Schuhe', 'a rainbow': 'ein Regenbogen',
    'I would like to be a': 'Später möchte ich das werden:', 'I would be paid to': 'Dafür bekomme ich Geld:',
  } },

  /* ---------------------------------------------------------------- G2-611 Stopp, nachdenken, entscheiden */
  'G2-611': { labels: { ...WL, ...WB,
    'Stop.': 'Stopp.', 'Think.': 'Denk nach.', 'Choose.': 'Entscheide.', 'helmet on my head': 'Helm auf dem Kopf', 'helmet on the bike': 'Helm am Fahrrad',
    'no life jacket': 'ohne Schwimmweste', 'wearing a life jacket': 'mit Schwimmweste', 'What could happen?': 'Was könnte passieren?', 'in the street': 'auf der Straße', 'on the sidewalk': 'auf dem Gehweg',
    'a grown-up watching': 'ein Erwachsener passt auf', 'no grown-up': 'kein Erwachsener da', buckled: 'geschlossen', snug: 'fest', low: 'tief',
    'A helmet sits': 'Der Helm sitzt', 'on my forehead and fits': 'auf der Stirn und sitzt', 'It is always': 'Der Kinnriemen ist immer',
  } },

  /* ---------------------------------------------------------------- G2-614 Unsere Klassenvereinbarung */
  'G2-614': { labels: { ...WL,
    'Walk in the hallway.': 'Im Flur gehen wir langsam.', 'Be kind to others.': 'Wir sind freundlich zueinander.', 'Take turns.': 'Wir wechseln uns ab.', 'Keep your hands to yourself.': 'Wir behalten die Hände bei uns.',
    'Listen when others talk.': 'Wir hören zu, wenn andere sprechen.', 'Clean up after yourself.': 'Wir räumen unsere Sachen auf.',
    'Word box:': 'Wörter:', learn: 'lernen', 'feel safe': 'sicher sein', play: 'spielen', 'be friends': 'Freunde sein', 'get along': 'miteinander auskommen',
    'I think our most important rule is number': 'Ich finde, unsere wichtigste Regel ist Nummer', 'It helps us': 'Mit dieser Regel können wir besser',
    'My partner thinks it is number': 'Mein Partnerkind findet: Nummer', 'How are our ideas alike and different? Write a word in each part.': 'Was ist bei uns gleich, was ist verschieden? Schreibe in jeden Teil ein Wort.',
    'Only me': 'nur ich', 'Both of us': 'wir beide', 'Only my partner': 'nur mein Partnerkind', 'My view': 'Meine Meinung', 'I think our most important rule is': 'Ich finde, unsere wichtigste Regel ist:',
    because: 'weil', "My partner's view": 'Die Meinung meines Partnerkinds', 'My partner thinks our most important rule is': 'Mein Partnerkind findet, unsere wichtigste Regel ist:',
    'How are our views alike and different?': 'Was ist bei unseren Meinungen gleich, was ist verschieden?', 'Our class agreement: We will': 'Wir vereinbaren: Wir wollen', 'and we will': 'und wir wollen',
  } },

  /* ---------------------------------------------------------------- G2-615 Regeln und Gesetze in unserem Ort */
  'G2-615': { labels: { ...WL,
    Problems: 'Probleme', A: 'A', B: 'B', C: 'C', D: 'D', 'trash on the ground': 'Müll auf dem Boden', 'a hurt head': 'ein verletzter Kopf', 'crashes at corners': 'Unfälle an Kreuzungen',
    'a pet chasing children': 'ein Hund, der Kinder jagt', 'Wear a helmet on a bike.': 'Trag beim Radfahren einen Helm.', 'Do not litter.': 'Lass keinen Müll liegen.',
    'Stop at a red light.': 'Bleib bei Rot an der Ampel stehen.', 'Keep dogs on a leash in the park.': 'Führe Hunde im Park an der Leine.', 'It stops problem': 'Sie verhindert Problem',
    'The law:': 'Die Regel:', 'Our community needs this law because': 'Unser Ort braucht diese Regel, weil',
  } },

  /* ---------------------------------------------------------------- G2-617 Was die Gemeinde für uns tut (no mail carrier: in Germany a company) */
  'G2-617': { post: post617, swap: K.swapField('data/social/dk-social-2.js', 'SERVICE_PLACES', (all) => all.filter((p) => p.id !== 'mail')), labels: { ...WL,
    'A government service is work the town, the state or the country does for everyone.': 'Die Gemeinde, das Bundesland und der Staat tun Arbeit für alle Menschen. Das heißt öffentlicher Dienst.',
    SCHOOL: 'SCHULE', PARK: 'PARK', 'TOY STORE': 'SPIELWAREN', LIBRARY: 'BÜCHEREI', PIZZA: 'PIZZA', 'FIRE STATION': 'FEUERWEHR', ROAD: 'STRASSEN', WORK: 'BAU',
    'Who does it help?': 'Wem hilft das?', The: 'Die/Der/Das', helps: 'hilft', 'This service:': 'Dieser Dienst:', 'It helps everyone because': 'Er hilft allen, weil',
  } },

  /* ---------------------------------------------------------------- G2-757 Wer macht was in unserem Ort? */
  'G2-757': { labels: { ...WL,
    'The Book Sale at the Library (in a made-up town)': 'Der Bücherflohmarkt in der Bücherei (in einem ausgedachten Ort)', 'The library needs money for new books.': 'Die Bücherei braucht Geld für neue Bücher.',
    'The head librarian plans a book sale.': 'Die Leiterin der Bücherei plant einen Bücherflohmarkt.', 'The head librarian picks the date and the prices.': 'Die Leiterin der Bücherei legt den Tag und die Preise fest.',
    'Families give books they have finished for the sale.': 'Familien geben Bücher, die sie ausgelesen haben, für den Flohmarkt ab.', 'Volunteers sort the books into boxes.': 'Freiwillige sortieren die Bücher in Kisten.',
    'Our class makes signs that show the prices.': 'Unsere Klasse malt Schilder mit den Preisen.', 'The job': 'Die Aufgabe', 'Who does it': 'Wer macht das?',
    'Giving finished books for the sale.': 'Ausgelesene Bücher für den Flohmarkt abgeben.', 'our class': 'unsere Klasse', 'Making signs that show the prices.': 'Schilder mit den Preisen malen.',
    'the head librarian': 'die Leiterin der Bücherei', 'Planning the sale and picking the date.': 'Den Flohmarkt planen und den Tag festlegen.', families: 'die Familien',
    'Clean-Up Day at Pine Park (in a made-up town)': 'Aufräumtag im Kiefernpark (in einem ausgedachten Ort)', 'Pine Park is full of litter.': 'Im Kiefernpark liegt überall Müll.',
    'The mayor picks a Saturday for clean-up day.': 'Die Bürgermeisterin legt einen Samstag als Aufräumtag fest.', 'The mayor asks people in town to come and help.': 'Die Bürgermeisterin bittet die Menschen im Ort, zu kommen und zu helfen.',
    'Volunteers pick up the litter. They work without pay.': 'Freiwillige sammeln den Müll auf. Sie arbeiten ohne Lohn.', 'City workers haul the full bags away in a truck.': 'Mitarbeiter der Stadt fahren die vollen Säcke mit einem Lastwagen weg.',
    'Our class makes posters about clean-up day.': 'Unsere Klasse malt Plakate für den Aufräumtag.', 'Picking the day and asking people to help.': 'Den Tag festlegen und die Menschen um Hilfe bitten.',
    'Making posters about clean-up day.': 'Plakate für den Aufräumtag malen.', 'city workers': 'die Mitarbeiter der Stadt', 'Hauling the full bags away in a truck.': 'Die vollen Säcke mit dem Lastwagen wegfahren.',
    'the mayor': 'die Bürgermeisterin', 'Picking up the litter without pay.': 'Den Müll ohne Lohn aufsammeln.', volunteers: 'die Freiwilligen', 'Sorting the books into boxes.': 'Die Bücher in Kisten sortieren.',
    'Who is the leader in charge of the book sale?': 'Wer leitet alles?', 'Who is the leader in charge of clean-up day?': 'Wer leitet alles?',
    'A class job I am responsible for:': 'Mein Klassendienst:', 'If I do not do it,': 'Mache ich ihn nicht,',
  } },

  /* ---------------------------------------------------------------- G2-584 Materialien und ihre Eigenschaften */
  'G2-584': { post: dropArticle, labels: { ...WL,
    'hard or soft': 'hart oder weich', 'bends or stays stiff': 'biegt sich oder bleibt steif', 'paper towel': 'Küchenpapier', hard: 'hart', soft: 'weich', bends: 'biegt sich', 'stays stiff': 'bleibt steif',
    'plastic lid': 'Plastikdeckel', 'metal spoon': 'Metalllöffel', sponge: 'Schwamm', 'rubber band': 'Gummiband', 'wood block': 'Holzklotz', 'rough or smooth': 'rau oder glatt',
    'soaks up water or does not': 'saugt Wasser auf oder nicht', rough: 'rau', smooth: 'glatt', 'soaks up water': 'saugt Wasser auf', 'does not': 'saugt nicht',
    'Sort our materials two ways. Write their names.': 'Sortiere unsere Materialien auf zwei Arten. Schreibe ihre Namen auf.', The: 'Der/Die/Das', is: 'ist', ', and': 'und',
  } },

  /* ---------------------------------------------------------------- G2-585 Welches Material hält dicht? */
  // level 1 writes no number (only nass or trocken): the box does not ask for «20+» there (review DE-SU-C row 42)
  'G2-585': { post: (de) => (de.meta.level === 1 ? { ...de, bodyHtml: de.bodyHtml.split(' Wenn es nie durchgetropft ist, schreibe 20+.</span>').join('</span>') } : de), labels: { ...WL,
    'Our toy sits under each roof. We drip water on it, one drop at a time. We stop at 20 drops. If it never leaked, write 20+.': 'Unser Spielzeug steht unter jedem Dach. Wir tropfen Wasser darauf, Tropfen für Tropfen. Nach 20 Tropfen hören wir auf. Wenn es nie durchgetropft ist, schreibe 20+.',
    'Was the toy wet?': 'War das Spielzeug nass?', 'plastic wrap': 'Frischhaltefolie', wet: 'nass', dry: 'trocken', paper: 'Papier', cloth: 'Stoff', foil: 'Alufolie', 'paper towel': 'Küchenpapier',
    'drops before it leaked': 'Tropfen, bis es durchtropfte', 'The best material for an umbrella is': 'Das beste Material für einen Regenschirm ist', because: 'weil',
    'The best material for a towel is': 'Das beste Material für ein Handtuch ist',
  } },

  /* ---------------------------------------------------------------- G2-586 Aus denselben Teilen etwas Neues bauen */
  'G2-586': { labels: { ...WL,
    'We have 10 pieces. Use them all for object 1. Then take it apart and use them for object 2.': 'Wir haben 10 Bausteine. Baue mit allen Bausteinen Bauwerk 1. Nimm es dann auseinander und baue damit Bauwerk 2.',
    'object 1': 'Bauwerk 1', 'object 2': 'Bauwerk 2', 'pieces I used:': 'Anzahl der Bausteine:', 'Did both objects use the same number of pieces?': 'Haben beide Bauwerke gleich viele Bausteine?',
    yes: 'ja', no: 'nein', 'I used the pieces again by': 'So habe ich umgebaut:',
  } },

  /* ---------------------------------------------------------------- G2-597 Kann es sich zurückverwandeln? */
  'G2-597': { labels: { ...WL, ...WB,
    ice: 'Eis', water: 'Wasser', 'can change back': 'kann sich zurückverwandeln', 'cannot change back': 'kann sich nicht zurückverwandeln', 'wet clay': 'nasser Ton', 'a fired pot': 'ein gebrannter Topf',
    'cake batter': 'Kuchenteig', 'a cupcake': 'ein Muffin', chocolate: 'Schokolade', 'melted chocolate': 'geschmolzene Schokolade', BUTTER: 'BUTTER', butter: 'Butter', 'melted butter': 'geschmolzene Butter',
    'raw eggs': 'ein rohes Ei', 'a cooked egg': 'ein Spiegelei', bread: 'Brot', toast: 'Toast', cold: 'Kälte', heat: 'Wärme',
    'The changes that cannot go back all used': 'Alle Veränderungen, die nicht zurückgehen, brauchten',
  } },

  /* ---------------------------------------------------------------- G2-590 Wasser oder Land? Der Globusball */
  'G2-590': { labels: { ...WL,
    'We toss the globe 10 times. Where does the catcher’s right thumb land?': 'Wir werfen den Globusball 10-mal. Wo liegt beim Fangen der rechte Daumen?',
    'We toss the globe 30 times. Where does the catcher’s right thumb land?': 'Wir werfen den Globusball 30-mal. Wo liegt beim Fangen der rechte Daumen?',
    'Write W for water or L for land after each catch.': 'Schreibe nach jedem Fang W für Wasser oder L für Land.', tally: 'Strichliste', total: 'zusammen', water: 'Wasser', land: 'Land',
    'There were more:': 'Es gab mehr:', 'the same': 'gleich viele', catches: 'Fänge', 'Most of Earth is covered by': 'Der größte Teil der Erde ist bedeckt mit',
    'We caught water': 'Wasser hatten wir', 'times and land': 'Mal, Land', 'times.': 'Mal.',
  } },

  /* ---------------------------------------------------------------- G2-587 Land und Wasser auf der Karte */
  'G2-587': { labels: { ...WL, ...WB,
    'Key:': 'Legende:', 'land (green or brown)': 'Land (grün oder braun)', 'water (blue)': 'Wasser (blau)',
    'Color the key boxes first. Then color the land and the water on the map.': 'Male erst die Legende an, dann die Karte.',
    hill: 'Hügel', ocean: 'Meer', river: 'Fluss', lake: 'See', 'my made-up island': 'meine ausgedachte Insel', 'My key: draw each symbol and write what it shows.': 'Meine Legende: Male jedes Zeichen und schreibe dazu, was es zeigt.',
  } },

  /* ---------------------------------------------------------------- G2-588 Ein Landschaftsmodell bauen */
  'G2-588': { labels: { ...WL, ...WB,
    'Circle each landform you made in your model.': 'Kreise alles ein, was du in deinem Modell gebaut hast.', mountain: 'Berg', valley: 'Tal', hill: 'Hügel', lake: 'See', plain: 'Ebene',
    'our model': 'unser Modell', 'our model from the side': 'unser Modell von der Seite', 'our model from above (a map)': 'unser Modell von oben (eine Karte)',
    'Label three landforms on your map with words from the word bank.': 'Beschrifte drei Formen auf deiner Karte mit Wörtern aus dem Wörterkasten.',
    'My key: draw each symbol and name it.': 'Meine Legende: Male jedes Zeichen und schreibe seinen Namen dazu.',
  } },

  /* ---------------------------------------------------------------- G2-589 Wasser auf der Erde: fest, flüssig, salzig, süß */
  'G2-589': { labels: { ...WL, ...WB,
    'liquid water': 'flüssiges Wasser', 'solid water': 'festes Wasser', '✂ cut out': '✂ ausschneiden', snowflakes: 'Schneeflocken', river: 'Fluss', ocean: 'Meer', icicle: 'Eiszapfen',
    'a snowy mountain top': 'ein verschneiter Berggipfel', puddle: 'Pfütze', 'frozen pond': 'zugefrorener Teich', rain: 'Regen',
    'Glue each card in its box. Some boxes may stay empty.': 'Klebe jede Karte in ihr Feld. Manche Felder bleiben vielleicht leer.',
    'liquid, salty': 'flüssig, Salzwasser', 'liquid, fresh': 'flüssig, Süßwasser', 'solid, salty': 'fest, Salzwasser', 'solid, fresh': 'fest, Süßwasser',
    rivers: 'in Flüssen', 'the ocean': 'im Meer', puddles: 'in Pfützen', 'Most of Earth’s water is in': 'Das meiste Wasser der Erde ist',
  } },

  /* ---------------------------------------------------------------- G2-601 Bestäuben spielen */
  'G2-601': { labels: { ...WL,
    'Our chalk is the pollen. A flower makes seeds only with pollen from a flower of the same kind.': 'Unsere Kreide ist der Pollen. Eine Blume macht nur mit Pollen ihrer eigenen Art Samen.',
    'If a flower got chalk from another flower, color its circle with that chalk color.': 'Bekommt eine Blume Kreide von einer anderen, male ihren Kreis in dieser Farbe an.',
    'our garden: 2 sunflowers': 'Unser Garten: 2 Sonnenblumen', 'our garden: 4 sunflowers': 'Unser Garten: 4 Sonnenblumen', 'got pollen from another flower': 'hat Pollen von einer anderen Blume bekommen',
    'Draw yellow dots of pollen on one flower. Write the word pollen here:': 'Male gelbe Pollenpunkte auf eine Blume. Schreibe hier das Wort Pollen:',
    'Many flowers need a visitor to make seeds because': 'Viele Blumen brauchen einen Besucher, weil',
  } },

  /* ---------------------------------------------------------------- G2-604 Wo Pflanzen wachsen */
  'G2-604': { labels: { ...WL,
    cactus: 'Kaktus', 'water lily': 'Seerose', fern: 'Farn', 'a shady forest floor': 'ein schattiger Waldboden', 'a desert': 'eine Wüste', 'a pond': 'ein Teich',
    'Circle the part that helps each plant grow there.': 'Kreise ein, was jeder Pflanze hilft, dort zu wachsen.', 'leaves that float': 'Blätter, die schwimmen',
    'big leaves to catch a little light': 'große Blätter für wenig Licht', 'a thick stem that holds water': 'ein dicker Stamm voll Wasser',
    'The cactus grows well there because': 'Der Kaktus wächst dort gut, weil', 'The fern grows well there because': 'Der Farn wächst dort gut, weil', 'The water lily grows well there because': 'Die Seerose wächst dort gut, weil',
  } },

  /* ---------------------------------------------------------------- G2-605 Mir geht es gut: Körper, Gefühle, Freundschaften */
  'G2-605': { labels: { ...WL,
    'my friendships': 'meine Freundschaften', 'my feelings': 'meine Gefühle', 'my body': 'mein Körper', '✂ cut out': '✂ ausschneiden', 'sharing crayons': 'Buntstifte teilen',
    'I feel worried.': 'Ich mache mir Sorgen.', 'telling a grown-up a worry': 'über eine Sorge reden', Z: 'Z', z: 'z', 'sleeping at night': 'nachts schlafen',
    'Do you want to play?': 'Willst du mitspielen?', 'inviting a friend to play': 'zum Mitspielen einladen', 'running fast': 'schnell rennen', 'a deep breath to calm down': 'bei Wut tief durchatmen',
    'eating an apple': 'einen Apfel essen', 'drawing to feel better': 'malen, damit es mir besser geht', 'Your turn!': 'Du bist dran!', 'taking turns in a game': 'sich beim Spielen abwechseln',
    'Write one more thing you do under each part.': 'Schreibe unter jeden Teil noch etwas, das du tust.',
  } },

  /* ---------------------------------------------------------------- G2-608 Mein Gesundheitsziel */
  'G2-608': { labels: { ...WL,
    'My goal: circle one.': 'Mein Ziel: Kreise eins ein.', 'drink water at lunch': 'mittags Wasser trinken', 'brush for two minutes': 'zwei Minuten Zähne putzen', 'play actively every day': 'jeden Tag draußen toben',
    'go to bed on time': 'pünktlich ins Bett gehen', 'My helper: the grown-up who will help me': 'Wer mir hilft: ein Erwachsener', 'Color a sun each day you keep your goal.': 'Male an jedem Tag, an dem du dein Ziel schaffst, eine Sonne an.',
    ...Object.fromEntries(Array.from({ length: 14 }, (x, i) => [`day ${i + 1}`, `Tag ${i + 1}`])), glass: 'Glas', child: 'Kind',
    'My goal is to': 'Mein Ziel:', 'First I will': 'Zuerst werde ich', 'Every day I will': 'Jeden Tag werde ich', 'If I forget, I will': 'Wenn ich es vergesse,', 'My goal matters because': 'Mein Ziel ist wichtig, weil',
  } },

  /* ---------------------------------------------------------------- G1-666 Waren und Dienstleistungen */
  'G1-666': { labels: { ...WL,
    'goods: color yellow': 'Waren: gelb anmalen', 'services: color green': 'Dienstleistungen: grün anmalen', 'a checkup at the doctor': 'eine Untersuchung beim Arzt', 'a tooth cleaning': 'eine Zahnreinigung',
    bananas: 'Bananen', 'mail brought to your home': 'Post nach Hause bringen', 'a bus ride': 'eine Busfahrt', 'a haircut': 'Haare schneiden', apples: 'Äpfel', bread: 'Brot', milk: 'Milch', 'a kite': 'ein Drachen',
    'a T-shirt': 'ein T-Shirt', 'story time at the library': 'Vorlesestunde in der Bücherei', 'Read the labels. Circle each label about a good from our town.': 'Lies die Schilder. Kreise jedes Schild ein, das eine Ware aus unserem Ort nennt.',
    'Our town': 'Unser Ort', bakery: 'Bäckerei', 'dairy farm': 'Milchbauernhof', 'apple orchard': 'Apfelplantage', homes: 'Wohnhäuser',
    'Apples: picked in our town.': 'Äpfel: in unserem Ort gepflückt.', 'Bread: baked in our town.': 'Brot: in unserem Ort gebacken.', 'Milk: from our town’s farm.': 'Milch: vom Bauernhof in unserem Ort.',
    'Pineapple: grown far away in Costa Rica.': 'Ananas: weit weg in Costa Rica gewachsen.', 'Bananas: grown far away in Ecuador.': 'Bananen: weit weg in Ecuador gewachsen.',
  } },

  /* ---------------------------------------------------------------- G2-624 Zwei Berichte vom selben Tag */
  'G2-624': { post: post624, labels: { ...WL,
    'Two people tell about the day the new library opened.': 'Zwei Menschen erzählen von dem Tag, an dem die neue Bücherei eröffnet wurde.',
    'Both stories say it: underline it in blue': 'Das steht in beiden Berichten: blau unterstreichen', 'Only one story says it: underline it in orange': 'Das steht nur in einem Bericht: orange unterstreichen',
    LIBRARY: 'BÜCHEREI', "Ava's story": 'Emmas Bericht', 'Our new library opened on Saturday.': 'Am Samstag hat die Bücherei eröffnet.', 'I went with my grandpa.': 'Ich bin mit meinem Opa hingegangen.',
    'Lots of people came.': 'Es kamen sehr viele Leute.', 'We watched a puppet show.': 'Wir haben ein Puppentheater angeschaut.', "Ms. Lin's story": 'Bericht von Frau Lindner',
    'The new library opened on Saturday.': 'Am Samstag wurde die Bücherei eröffnet.', 'Many people came.': 'Viele Menschen kamen.', 'There was a puppet show.': 'Es gab ein Puppentheater.',
    'A volunteer ran it.': 'Eine Helferin hat es gespielt.', 'Every shelf was full of books.': 'Jedes Regal war voller Bücher.',
    'Two people tell about the day the new playground opened.': 'Zwei Menschen erzählen von dem Tag, an dem der neue Spielplatz eröffnet wurde.', "Sam's story": 'Sams Bericht',
    'The new playground opened on Monday.': 'Am Montag wurde der Spielplatz eröffnet.', 'The sun was shining.': 'Die Sonne schien.', 'My friend and I raced on the bridge.': 'Ich bin mit Tim um die Wette gerannt.',
    'Lots of kids came to play.': 'Viele Kinder kamen zum Spielen.', "Ms. Cole's story": 'Bericht von Frau Koch', 'I checked every bolt that morning.': 'Ich habe jede Schraube geprüft.',
    'It was a sunny day.': 'Es war ein sonniger Tag.', 'I want to go back tomorrow.': 'Ich will morgen wieder hin.', 'We put wood chips under the swings.': 'Wir haben Holzschnitzel gestreut.',
    'Two people tell about the day of the town parade.': 'Zwei Menschen erzählen vom Tag des Festumzugs.', "Leo's story": 'Leos Bericht', 'Our town had a parade on Sunday.': 'Am Sonntag hatten wir einen Festumzug.',
    "I sat on my dad's shoulders.": 'Ich saß auf Papas Schultern.', 'A band played music.': 'Eine Kapelle hat Musik gemacht.', 'The fire truck came last.': 'Das Feuerwehrauto kam als Letztes.',
    "Mr. Diaz's story": 'Bericht von Herrn Demir', 'The town parade was on Sunday.': 'Der Festumzug war am Sonntag.', 'Our band played music.': 'Unsere Kapelle hat Musik gemacht.',
    'We walked a long way.': 'Wir sind einen weiten Weg gegangen.', 'I waved a little flag.': 'Ich habe ein Fähnchen geschwenkt.', 'My drum was heavy.': 'Meine Trommel war schwer.',
    'I got my first library card!': 'Ich bekam einen Büchereiausweis!', 'They noticed different things because': 'Sie haben auf verschiedene Dinge geachtet, weil',
  } },

  /* ---------------------------------------------------------------- G2-625 Fragen an ein altes Bild (the picture is drawn, review row 17) */
  'G2-625': { labels: { ...WL,
    HARDWARE: 'EISENWAREN', BANK: 'BANK', 'Main Street, about 1910': 'Hauptstraße, um 1910', 'Find these and circle them in the photo:': 'Finde diese Dinge auf dem Bild und kreise sie ein:',
    'a streetcar': 'eine Straßenbahn', 'an old car': 'ein altes Auto', 'a horse and wagon': 'ein Pferdewagen', 'the bank': 'die Bank', 'a man in a hat': 'ein Mann mit Hut',
    'I wonder why': 'Ich frage mich, warum', 'I see': 'Ich sehe …', 'things in the photo': '(Dinge auf dem Bild)', 'I think': 'Ich glaube, damals …', 'what life was like then': '(So war das Leben damals.)',
    'I wonder': 'Ich frage mich: …', 'two questions': '(zwei Fragen)', 'three questions': '(drei Fragen)', 'How could we find out? We could': 'So finden wir es heraus:',
  } },

  /* ---------------------------------------------------------------- G2-626 Warum hat sich unser Ort verändert? */
  'G2-626': { labels: { ...WL,
    ...Object.fromEntries([['Oak Bend', 'Eichenau'], ['Sandy Creek', 'Sandbach'], ['Pine Hill', 'Kiefernberg'], ['Mill River', 'Mühlbach']].flatMap(([en, de]) => [[`${en} at first`, `${de} am Anfang`], [`${en} later`, `${de} später`], [`The story of ${en}`, `Die Geschichte von ${de}`]])),
    'In 1880, Oak Bend had twelve farms and a few houses.': '1880 hatte Eichenau zwölf Bauernhöfe und ein paar Häuser.', 'In 1885, a railroad station opened in town.': '1885 wurde im Ort ein Bahnhof eröffnet.',
    'Farmers could now send their crops to the city by train.': 'Die Bauern konnten ihre Ernte jetzt mit dem Zug in die Stadt schicken.', 'Because of the railroad, new stores and houses were built.': 'Wegen der Eisenbahn wurden neue Geschäfte und Häuser gebaut.',
    'Circle the most likely reason the town grew.': 'Kreise den Grund ein, warum der Ort am wahrscheinlichsten gewachsen ist.', 'The railroad came.': 'Die Eisenbahn kam.', 'It snowed a lot.': 'Es hat viel geschneit.',
    'Copy the sentence that says the town grew and tells why.': 'Schreibe den Satz ab, der sagt, dass der Ort gewachsen ist, und warum.', 'A big storm hit.': 'Ein großer Sturm kam.',
    'In 1930, Sandy Creek was far from other towns.': '1950 lag Sandbach weit weg von anderen Orten.', 'In 1935, a new highway to the city was built.': '1955 wurde eine neue Landstraße in die Stadt gebaut.',
    'Now trucks and cars could get there fast.': 'Jetzt kamen Lastwagen und Autos schnell dorthin.', 'Because of the highway, new shops and homes were built.': 'Wegen der Straße wurden neue Läden und Wohnhäuser gebaut.',
    'A highway was built.': 'Eine Straße wurde gebaut.', STORE: 'LADEN', SCHOOL: 'SCHULE',
    'In 1920, Pine Hill had one store and one school.': '1920 hatte Kiefernberg einen Laden und eine Schule.', 'In 1925, a shoe factory opened there.': '1925 wurde dort eine Schuhfabrik eröffnet.',
    "Because of the factory's jobs, many families moved to Pine Hill.": 'Wegen der Arbeit in der Fabrik zogen viele Familien nach Kiefernberg.', 'Soon the town needed a second school.': 'Bald brauchte der Ort eine zweite Schule.',
    'A factory opened.': 'Eine Fabrik wurde eröffnet.', 'A famous singer visited.': 'Eine berühmte Sängerin kam zu Besuch.', 'People liked the weather.': 'Den Menschen gefiel das Wetter.',
    'In 1900, Mill River was a small town.': '1900 war Mühlbach ein kleiner Ort.', 'People had to row boats across the river.': 'Die Menschen mussten mit dem Boot über den Fluss rudern.',
    'In 1910, a bridge was built over the river.': '1910 wurde eine Brücke über den Fluss gebaut.', 'Because of the bridge, many new families moved to town.': 'Wegen der Brücke zogen viele neue Familien in den Ort.',
    'A bridge was built.': 'Eine Brücke wurde gebaut.', 'is less likely because': 'passt weniger, weil',
  } },

  /* ---------------------------------------------------------------- G1-642 Ein Floß planen */
  'G1-642': { labels: { ...WL,
    'Check the materials you used.': 'Hake die Materialien ab, die du benutzt hast.', 'craft sticks': 'Eisstiele', 'foam tray': 'Styroporschale', corks: 'Korken', straws: 'Strohhalme', tape: 'Klebeband',
    'Our raft must carry 10 pennies:': 'Unser Floß muss 10 Ein-Cent-Münzen tragen:', 'color the raft': 'Male das Floß an.', 'my raft': 'mein Floß', 'part 1:': 'Teil 1:', 'part 2:': 'Teil 2:', 'part 3:': 'Teil 3:',
    'My raft will float because': 'Mein Floß wird schwimmen, weil',
  } },

  /* ---------------------------------------------------------------- G2-915 Sparen für ein Ziel (twin of G1-668, in euros) */
  'G2-915': { labels: { ...WL,
    ...(() => {
      const o = {};
      const GOAL = { book: ['ein Buch', 'Es'], kite: ['einen Drachen', 'Er'], ball: ['einen Ball', 'Er'] };
      for (const n of ['Kim', 'Ben', 'Nia', 'Leo']) {
        for (const [g, [acc, pr]] of Object.entries(GOAL)) for (const [per, p] of [[1, 3], [1, 5], [2, 10]]) o[`${n} saves $${per} each week to buy a ${g}. It costs $${p}.`] = `${n} spart jede Woche ${per} € für ${acc}. ${pr} kostet ${p} €.`;
        o[`Color one part for each week ${n} saves, until the jar is full.`] = `Male für jede Woche, in der ${n} spart, einen Teil an, bis das Glas voll ist.`;
        o[`How many weeks does ${n} need to save?`] = `Wie viele Wochen muss ${n} sparen?`;
        o[`Why did ${n} save?`] = `Warum hat ${n} gespart?`;
        for (let k = 1; k <= 5; k++) o[`After ${k} week${k === 1 ? '' : 's'}, ${n} has`] = `Nach ${k} Woche${k === 1 ? '' : 'n'} hat ${n}`;
      }
      return o;
    })(),
    '$1 each week': 'jede Woche 1 €', '$2 each week': 'jede Woche 2 €', 'the savings jar': 'das Sparglas', 'to spend it all today': 'um heute alles auszugeben', 'to buy it later': 'um es später zu kaufen',
    'my goal ($20 or less)': 'mein Ziel (höchstens 20 €)', 'My goal costs $': 'Mein Ziel kostet (in Euro)', 'If I save $1 a week, I need': 'Mit 1 € pro Woche:', 'If I save $2 a week, I need': 'Mit 2 € pro Woche:', 'weeks.': 'Wochen.',
  }, post: euro915 },

  /* ================================================================ noso-sv-2 (Swedish source; split at « · » and «: ») */
  /* G2-753 Natur und Gebautes rund um die Schule: the church picture out (a church only on a Fest page) */
  'G2-753': { split: SVK, inner: 20, rules: SANT, swap: K.swapField('data/noso/noso-sv-2.js', 'LANDSKAP', (all) => Object.assign(all.filter((x) => x.text !== 'kyrka'), { min: 1 })), labels: { ...SVT,
    'Har naturen eller människor gjort det? Kryssa natur eller kultur.': 'Hat das die Natur gemacht oder Menschen? Kreuze an: Natur oder von Menschen gemacht.',
    natur: 'Natur', kultur: 'von Menschen gemacht',
    "Gå tillsammans med en vuxen. Stanna innan ni går över en väg.": "Geh nur mit einem Erwachsenen. Bleib stehen, bevor ihr über eine Straße geht.",
    "Ett berg är en del av kulturlandskapet.": "Einen Berg haben Menschen gemacht.",
    "Kulturlandskapet har människor format.": "Felder und Straßen haben Menschen angelegt.",
    "Människor har gjort havet.": "Menschen haben das Meer gemacht.",
    "En stenmur är en del av kulturlandskapet.": "Eine Steinmauer haben Menschen gebaut.",
    "Naturlandskapet har naturen själv gjort.": "Manche Dinge macht die Natur ganz allein.",
    "En motorväg är en del av naturlandskapet.": "Die Natur hat eine Autobahn gemacht.",
    "En parkering är en del av naturlandskapet.": "Die Natur hat einen Parkplatz gemacht.",
    bro: 'Brücke', 'å': 'Fluss', berg: 'Berg', 'åker': 'Feld', hus: 'Haus', 'sjö': 'See', 'väderkvarn': 'Windmühle', hav: 'Meer',
    'Rita något runt skolan som människor har byggt.': 'Male etwas rund um die Schule, das Menschen gebaut haben.', 'Gå tillsammans med en vuxen och stanna vid vägen.': 'Geh nur mit einem Erwachsenen und bleib an jeder Straße stehen.',
    'Natur eller kultur? Kryssa.': 'Natur oder von Menschen gemacht? Kreuze an.', 'Stämmer det? Kryssa.': 'Stimmt das? Kreuze an.', sant: 'stimmt', falskt: 'stimmt nicht',
    'En åker är en del av kulturlandskapet.': 'Ein Feld haben Menschen angelegt.', 'Människor har byggt berget.': 'Menschen haben den Berg gebaut.', 'Rita en sak från kulturlandskapet runt skolan.': 'Male etwas rund um die Schule, das Menschen gemacht haben.',
    'En sjö är en del av naturlandskapet.': 'Einen Bergsee hat die Natur gemacht.', 'Människor har byggt vägen.': 'Menschen haben die Straße gebaut.', 'Ett hus är en del av naturlandskapet.': 'Die Natur hat ein Haus gemacht.',
    'Skriv två saker i kulturlandskapet runt skolan.': 'Schreibe zwei Dinge rund um die Schule auf, die Menschen gemacht haben.',
    'Naturlandskapet har naturen själv gjort: berg, sjöar, åar och hav. Kulturlandskapet har människor format: åkrar, vägar, hus, broar och stenmurar. Skogen kan vara båda (en planterad skog är kultur), så den sorteras inte. Gå en runda runt skolan och pricka av.':
      'Die Natur hat Berge, Seen, Flüsse und das Meer gemacht (ein Baggersee oder ein Stausee ist von Menschen gemacht). Menschen haben Felder, Straßen, Häuser, Brücken und Mauern angelegt. Ein Wald kann beides sein (einen gepflanzten Forst haben Menschen angelegt), deshalb wird er nicht sortiert. Machen Sie einen Rundgang um die Schule; die Kinder haken ab.',
    'Barnen går tillsammans med en vuxen och stannar innan de går över en väg.': 'Die Kinder gehen mit einem Erwachsenen und bleiben stehen, bevor sie über eine Straße gehen.',
    'Barnen går tillsammans med en vuxen och stannar vid varje väg.': 'Die Kinder gehen mit einem Erwachsenen und bleiben an jeder Straße stehen.',
    'Natur- och kulturlandskapet': 'Natur und von Menschen Gemachtes',
  } },
  /* G2-745 Wir filtern schmutziges Wasser */
  'G2-745': { split: SVK, inner: 20, rules: [...SANT, [/\bgrus\b/g, 'Kies'], [/\bsand\b/g, 'Sand'], [/\bkaffefilter\b/g, 'Kaffeefilter']], labels: { ...SVT,
    'Titta på filtret. Skriv rätt nummer vid varje ord.': 'Schau dir den Filter an. Schreibe die richtige Nummer zu jedem Wort.', kaffefilter: 'Kaffeefilter', sand: 'Sand', grus: 'Kies',
    'Gissa först. Ringa in.': 'Vermute zuerst. Kreise ein.', 'Jag tror att vattnet blir:': 'Ich glaube, das Wasser wird:', 'mycket klarare': 'viel klarer', 'lite klarare': 'ein bisschen klarer', 'lika smutsigt': 'genauso schmutzig',
    'Rita vattnet före och efter filtret.': 'Male das Wasser vor und nach dem Filtern.', 'före': 'vorher', efter: 'nachher', 'Drick aldrig vattnet, inte ens när det ser rent ut.': 'Trink das Wasser nie, auch wenn es sauber aussieht.',
    'Hur bygger du filtret? Skriv 1 till 5 i rätt ordning.': 'Wie baust du den Filter? Schreibe 1 bis 5 in der richtigen Reihenfolge.', 'Häll i ett lager sand.': 'Schütte eine Schicht Sand hinein.',
    'Häll det smutsiga vattnet genom filtret.': 'Gieß das schmutzige Wasser durch den Filter.', 'Häll i ett lager grus överst.': 'Schütte oben eine Schicht Kies darauf.',
    'Lägg ett kaffefilter i flaskhalsen.': 'Leg einen Kaffeefilter in den Flaschenhals.', 'En vuxen klipper av en petflaska och vänder toppen nedåt.': 'Ein Erwachsener schneidet die Plastikflasche durch und dreht das Oberteil um.',
    'Kryssa.': 'Kreuze an.', 'Varför får du inte dricka vattnet efter filtret?': 'Warum darfst du das gefilterte Wasser nicht trinken?', 'Det kan finnas bakterier kvar.': 'Es können noch Keime darin sein.', 'Det är för kallt.': 'Es ist zu kalt.', 'Ja, nu är det rent.': 'Ja, jetzt ist es sauber.', 'Ja, nu är vattnet helt rent.': 'Ja, jetzt ist das Wasser ganz sauber.', 'Sanden fångar små smutsbitar som gruset släpper igenom.': 'Der Sand hält kleine Schmutzteilchen fest, die der Kies durchlässt.', 'Nej, det kan finnas bakterier kvar.': 'Nein, es können noch Keime darin sein.',
    'Rita vattnet efter filtret.': 'Male das Wasser nach dem Filtern.', 'Skriv rätt nummer vid varje ord.': 'Schreibe die richtige Nummer zu jedem Wort.', 'Stämmer det? Kryssa.': 'Stimmt das? Kreuze an.',
    'Filtret tar bort allt som är farligt i vattnet.': 'Der Filter holt alles Gefährliche aus dem Wasser.', sant: 'stimmt', falskt: 'stimmt nicht', 'Vattnet blir klarare efter filtret.': 'Nach dem Filtern ist das Wasser klarer.',
    'Sanden tar bort mindre bitar.': 'Der Sand hält kleinere Teilchen zurück.', 'Varför blir vattnet klarare? Skriv.': 'Warum wird das Wasser klarer? Schreibe.', 'Gruset fångar de allra minsta smutsbitarna.': 'Der Kies hält die allerkleinsten Schmutzteilchen fest.',
    'Gruset tar bort de stora bitarna.': 'Der Kies hält die großen Teile zurück.', 'Vi filtrerar vatten': 'Wir filtern Wasser',
    'Klipp en petflaska, vänd toppen nedåt och ställ den i en burk. Lägg kaffefilter, sand och grus i lager. Barnen gissar först, häller sedan det smutsiga vattnet genom filtret och ritar före och efter.':
      'Schneiden Sie eine Plastikflasche durch, drehen Sie das Oberteil um und stellen Sie es in ein Glas. Legen Sie Kaffeefilter, Sand und Kies in Schichten hinein. Die Kinder vermuten zuerst, gießen dann das schmutzige Wasser durch den Filter und malen es vorher und nachher.',
    'Det filtrerade vattnet är inte drickbart: bakterier finns kvar. En vuxen klipper flaskan.': 'Das gefilterte Wasser ist kein Trinkwasser: Keime bleiben darin. Die Flasche schneidet ein Erwachsener durch.',
  } },
  /* G2-744 Wohin verschwindet das Wasser? */
  'G2-744': { split: SVK, inner: 20, rules: [...SANT, [/halvfullt fat/g, 'halb volle Schale'], [/nästan tomt fat/g, 'fast leere Schale'], [/fullt fat/g, 'volle Schale'], [/tomt fat/g, 'leere Schale']], labels: { ...SVT,
    'Vattnet försvinner ur fatet. Skriv 1, 2, 3, 4 i rätt ordning.': 'Das Wasser verschwindet aus der Schale. Schreibe 1, 2, 3, 4 in der richtigen Reihenfolge.', 'Rita fatet som det ser ut i dag.': 'Male die Schale so, wie sie heute aussieht.',
    'Rita ett streck där vattnet är i fatet varje dag.': 'Zeichne jeden Tag einen Strich, wo das Wasser in der Schale steht.', 'Smaka inte på vattnet i faten.': 'Probiere das Wasser in den Schalen nicht.', 'Rita ett streck där vattnet är varje dag.': 'Zeichne jeden Tag einen Strich, wo das Wasser steht.', dag: 'Tag', kranvatten: 'Leitungswasser', saltvatten: 'Salzwasser',
    ...Object.fromEntries(Array.from({ length: 7 }, (x, i) => [`dag ${i + 1}`, `Tag ${i + 1}`])), 'Kryssa.': 'Kreuze an.',
    'Vad finns kvar i fatet med saltvatten när vattnet är borta?': 'Was bleibt in der Schale mit Salzwasser, wenn das Wasser weg ist?', salt: 'Salz', ingenting: 'nichts', sand: 'Sand',
    'Så ser fatet med saltvatten ut till sist:': 'So sieht die Schale mit Salzwasser am Ende aus:', 'Vart tar vattnet vägen?': 'Wohin verschwindet das Wasser?', 'Det blir till salt.': 'Es wird zu Salz.',
    'Det sjunker ner genom fatet.': 'Es sickert durch die Schale.', 'Det blir vattenånga i luften.': 'Es wird zu Wasserdampf in der Luft.', 'Stämmer det? Kryssa.': 'Stimmt das? Kreuze an.',
    'Vattnet avdunstar snabbare i solen än i skuggan.': 'In der Sonne verdunstet das Wasser schneller als im Schatten.', sant: 'stimmt', falskt: 'stimmt nicht', 'Vattnet i fatet blir mer och mer.': 'Das Wasser in der Schale wird immer mehr.',
    'Saltet avdunstar också.': 'Das Salz verdunstet auch.', 'Vad hände med vattnet i faten? Skriv.': 'Was ist mit dem Wasser in den Schalen passiert? Schreibe.',
    'Vatten kan avdunsta utan att koka.': 'Wasser kann verdunsten, ohne zu kochen.', 'Vattenånga kan man inte se.': 'Wasserdampf kann man nicht sehen.', 'Mätdagbok': 'Messtagebuch', avdunstning: 'Verdunstung',
    'Ställ två fat på en ljus plats: ett med kranvatten och ett med saltvatten. Märk vattenytan med en penna. Barnen tittar varje dag och ritar ett streck där vattnet är. När vattnet har avdunstat ligger saltet kvar i det ena fatet.':
      'Stellen Sie zwei Schalen an einen hellen Platz: eine mit Leitungswasser, eine mit Salzwasser. Markieren Sie den Wasserstand mit einem Stift. Die Kinder schauen jeden Tag nach und zeichnen einen Strich, wo das Wasser steht. Wenn das Wasser verdunstet ist, bleibt in der einen Schale das Salz zurück.',
    "Ställ två fat på en ljus plats: ett med kranvatten och ett med saltvatten. Märk vattenytan med en tuschpenna på kanten. Barnen tittar varje dag och ritar ett streck i det lilla fatet på bladet där vattnet är. Det röda märket visar var vattnet var från början. När vattnet har avdunstat ligger saltet kvar i det ena fatet.": "Stellen Sie zwei Schalen an einen hellen Platz: eine mit Leitungswasser, eine mit Salzwasser. Markieren Sie den Wasserstand mit einem Folienstift am Rand. Die Kinder schauen jeden Tag nach und zeichnen in die kleine Schale auf dem Blatt einen Strich, wo das Wasser steht. Die rote Marke zeigt, wo das Wasser am Anfang stand. Wenn das Wasser verdunstet ist, bleibt in der einen Schale das Salz zurück.",
    'Barnen smakar inte på vattnet. En vuxen häller upp vattnet.': 'Die Kinder probieren das Wasser nicht. Ein Erwachsener gießt das Wasser ein.',
  } },
  /* G2-743 Kleintiere im Gras */
  'G2-743': { split: SVK, inner: 20, rules: [...SANT, [/(\d+) ben\b/g, '$1 Beine']], labels: { ...SVT,
    'Pricka av de smådjur du hittar.': 'Hake die Kleintiere ab, die du findest.', 'snäcka': 'Schnecke', 'snäcka (snigel med skal)': 'Schnecke mit Haus', 'annat smådjur': 'anderes Kleintier', 'Är det en insekt, en spindel eller ett annat smådjur? Kryssa.': 'Ist es ein Insekt, eine Spinne oder ein anderes Kleintier? Kreuze an.', 'En daggmask är en insekt.': 'Ein Regenwurm ist ein Insekt.',  'Humlan är en insekt.': 'Die Hummel ist ein Insekt.', 'trollslända': 'Libelle', myra: 'Ameise', spindel: 'Spinne', nyckelpiga: 'Marienkäfer', snigel: 'Nacktschnecke',
    'Räkna benen. Skriv hur många.': 'Wie viele Beine hat jedes Tier? Schreibe, wie viele.', ben: 'Beine', daggmask: 'Regenwurm', 'Rita ett smådjur du såg i luppen.': 'Male ein Kleintier, das du in der Becherlupe gesehen hast.',
    'Var varsam med djuren. Släpp dem där du hittade dem.': 'Geh vorsichtig mit den Tieren um. Lass sie dort frei, wo du sie gefunden hast.', 'fjäril': 'Schmetterling', humla: 'Hummel',
    'Är det en insekt? Kryssa.': 'Ist es ein Insekt? Kreuze an.', insekt: 'Insekt', 'inte insekt': 'kein Insekt', 'Rita ett smådjur med alla sina ben.': 'Male ein Kleintier mit allen seinen Beinen.',
    'Stämmer det? Kryssa.': 'Stimmt das? Kreuze an.', 'En spindel är en insekt.': 'Eine Spinne ist ein Insekt.', sant: 'stimmt', falskt: 'stimmt nicht', 'Daggmasken har inga ben.': 'Der Regenwurm hat keine Beine.',
    'En spindel har åtta ben.': 'Eine Spinne hat acht Beine.', 'Hur vet du att myran är en insekt? Skriv.': 'Woran erkennst du, dass die Ameise ein Insekt ist? Schreibe.', 'Snigeln är en insekt.': 'Die Nacktschnecke ist ein Insekt.',
    'Spindeln har fler ben än humlan.': 'Die Spinne hat mehr Beine als die Hummel.', 'Myran har åtta ben.': 'Die Ameise hat acht Beine.', 'Fjärilen är en insekt.': 'Der Schmetterling ist ein Insekt.', 'Smådjur i gräset': 'Kleintiere im Gras', 'myran har sex ben': 'Die Ameise hat sechs Beine.',
    'Barnen letar i gräset med håv och lupp, tittar på djuren i en burk med lufthål och räknar benen. En insekt har sex ben, en spindel åtta.':
      'Die Kinder suchen mit Kescher und Becherlupe im Gras, betrachten die Tiere in einem Glas mit Luftlöchern und zählen die Beine. Ein Insekt hat sechs Beine, eine Spinne acht.',
    "Barnen letar i gräset med håv och lupp, tittar på djuren i en burk med lufthål och räknar benen. En insekt har sex ben, en spindel åtta. Daggmaskar, sniglar och snäckor har inga ben. På bilderna syns djuren uppifrån, så att alla ben går att räkna.": "Die Kinder suchen mit Kescher und Becherlupe im Gras, betrachten die Tiere in einem Glas mit Luftlöchern und zählen die Beine. Ein Insekt hat sechs Beine, eine Spinne acht. Regenwürmer und Schnecken haben keine Beine. Die Bilder zeigen die Tiere von oben, so kann man alle Beine zählen.",
    'Var varsam med djuren och släpp alla där de hittades. Burken har lufthål och står i skuggan.': 'Gehen Sie vorsichtig mit den Tieren um und lassen Sie alle dort frei, wo sie gefunden wurden. Das Glas hat Luftlöcher und steht im Schatten.',
  } },
};

/* ================================================================ what counts on the open writing of the Swedish-source pages (added to their own teacher page) */
const OWN_DK = {
  'G2-743': (de) => de.bodyHtml.includes('Woran erkennst du, dass die Ameise ein Insekt ist?') && 'Es zählt: Die Ameise hat sechs Beine. Auch richtig: Ihr Körper hat drei Teile, sie hat Fühler.',
  'G2-744': (de) => de.bodyHtml.includes('Was ist mit dem Wasser in den Schalen passiert?') && 'Es zählt z. B. „Das Wasser ist verdunstet.“ oder „Es ist als Wasserdampf in die Luft gegangen.“ Wer bemerkt, dass in der Salzwasser-Schale das Salz übrig bleibt, hat genau beobachtet.',
  'G2-745': (de) => de.bodyHtml.includes('Warum wird das Wasser klarer?') && 'Es zählt z. B. „Kies und Sand halten den Schmutz fest.“ oder „Der Filter hält die Teilchen zurück.“ Wichtig im Gespräch: Klares Wasser ist noch kein Trinkwasser.',
  'G2-753': (de) => de.bodyHtml.includes('Schreibe zwei Dinge rund um die Schule auf') && 'Es zählt alles, was Menschen rund um die Schule gebaut oder angelegt haben, z. B. der Zaun, der Schulhof, die Straße, der Fahrradständer oder ein Beet.',
};

/* ================================================================ the teacher pages (Lösung) of the English dk types */
const path = require('path');
const WGD = path.join(__dirname, '..', '..');
const cheerio = require(require.resolve('cheerio', { paths: [WGD] }));
const clean = (s) => s.replace(/\s+/g, ' ').trim();
/** the page's [data-dk-answer] elements in reading order: [answer, German text] */
const answers = (de) => { const $ = cheerio.load(de.bodyHtml, null, false); const r = []; $('[data-dk-answer]').each((i, e) => r.push([$(e).attr('data-dk-answer'), clean($(e).text())])); return r; };
const has = (de, s) => de.bodyHtml.includes(s);
const uniq = (xs) => [...new Set(xs)];
// whole sentences stand one after the other; items with a comma of their own are parted by « / »
const list = (xs) => { const u = uniq(xs); return u.every((x) => /[.!?“]$/.test(x)) ? u.join(' ') : u.some((x) => x.includes(',')) ? u.join(' / ') : u.join(', '); };
const KEY = (text) => ({ label: 'Lösung', text });
const OWN = (text) => ({ label: 'Der eigene Teil des Kindes', text });
const HOWTO = (text) => ({ label: 'So geht es', text });
const SAFE = (text) => ({ label: 'Sicherheit', text });
const NOTE = (text) => ({ label: 'Hinweis für die Lehrkraft', text });
const NOFALSE = 'Hier gibt es keine falsche Antwort.';
/** «name: a, b; name: c.» from the answers, in the order of NAMES */
const grouped = (de, NAMES, fix = (x) => x) => Object.entries(NAMES).map(([k, n]) => [n, answers(de).filter(([a]) => a === k).map(([, t]) => fix(t))]).filter(([, xs]) => xs.length).map(([n, xs]) => `${n}: ${list(xs)}`).reduce((acc, g) => (acc ? acc + (/[.!?“]$/.test(acc) ? ' ' : '; ') + g : g), '').replace(/([^.!?“])$/, '$1.');
const rightOnes = (de) => answers(de).filter(([a]) => a === 'right').map(([, t]) => t);
const numberedList = (xs) => xs.map((x, i) => `${i + 1}. ${x}`).join(' ');

const WEATHER_DE = { snow: 'Schneetag', cloudy: 'bewölkter Frühlingstag', hot: 'heißer Spielplatz', beach: 'sonniger Strand' };
const PROTECT_DE = { coat: 'Winterjacke', mittens: 'Fäustlinge', sunscreen: 'Sonnencreme', 'sun-hat': 'Sonnenhut', water: 'Trinkflasche', shade: 'Schatten unter einem Baum' };
const JOB_DE = { farmer: 'Bauer oder Bäuerin', baker: 'Bäcker oder Bäckerin', 'bus-driver': 'Busfahrer oder Busfahrerin', dentist: 'Zahnarzt oder Zahnärztin' };
const LAW_DE = { red: ['Bleib bei Rot an der Ampel stehen.', 'Unfälle an Kreuzungen'], leash: ['Führe Hunde im Park an der Leine.', 'ein Hund, der Kinder jagt'], litter: ['Lass keinen Müll liegen.', 'Müll auf dem Boden'], helmet: ['Trag beim Radfahren einen Helm.', 'ein verletzter Kopf'] };
const SIGN_DE = { FEUERWEHR: 'Feuerwehr', 'BÜCHEREI': 'Bücherei', PARK: 'Park', PIZZA: 'Pizzeria', SPIELWAREN: 'Spielwarenladen', SCHULE: 'Schule', STRASSENBAU: 'Straßenbau' };
const WHO_DE = { mayor: 'die Bürgermeisterin', workers: 'die Mitarbeiter der Stadt', volunteers: 'die Freiwilligen', class: 'unsere Klasse', librarian: 'die Leiterin der Bücherei', families: 'die Familien' };
const MAT_DE = { 'wood-block': ['Holzklotz', 'hart', 'bleibt steif', 'glatt', 'saugt nicht'], sponge: ['Schwamm', 'weich', 'biegt sich', 'rau', 'saugt Wasser auf'], 'metal-spoon': ['Metalllöffel', 'hart', 'bleibt steif', 'glatt', 'saugt nicht'],
  'rubber-band': ['Gummiband', 'weich', 'biegt sich', 'glatt', 'saugt nicht'], 'paper-towel': ['Küchenpapier', 'weich', 'biegt sich', 'rau', 'saugt Wasser auf'], 'plastic-lid': ['Plastikdeckel', 'hart', 'biegt sich', 'glatt', 'saugt nicht'] };
const ROOF_DE = { 'plastic-wrap': ['Frischhaltefolie', 1], foil: ['Alufolie', 1], paper: ['Papier', 0], cloth: ['Stoff', 0], 'paper-towel': ['Küchenpapier', 0] };
const CHANGE_DE = { ice: 'Eis → Wasser', clay: 'nasser Ton → ein gebrannter Topf', batter: 'Kuchenteig → ein Muffin', chocolate: 'Schokolade → geschmolzene Schokolade', butter: 'Butter → geschmolzene Butter', egg: 'ein rohes Ei → ein Spiegelei', bread: 'Brot → Toast' };
const CARD_DE = { sharing: 'Buntstifte teilen', worry: 'über eine Sorge reden', sleep: 'nachts schlafen', inviting: 'zum Mitspielen einladen', running: 'schnell rennen',
  breath: 'bei Wut tief durchatmen', apple: 'einen Apfel essen', drawing: 'malen, damit es mir besser geht', turns: 'sich beim Spielen abwechseln' };
const BIN_DE = { friendships: 'meine Freundschaften', feelings: 'meine Gefühle', body: 'mein Körper' };
const MAPTAG_DE = { hill: 'Hügel', lake: 'See', ocean: 'Meer', river: 'Fluss' };
const GOAL_DE = { book: 'das Buch', kite: 'der Drachen', ball: 'der Ball' };

const LOESUNG_DK = {
  'G2-618': (de) => [KEY(numberedList(rightOnes(de))),
    has(de, 'Er hat sich verändert, weil') && OWN('Es zählt ein Grund, den man auf den Bildern sieht, z. B. „… weil das Eis in der Wärme geschmolzen ist.“ oder „… weil Menschen dort Häuser gebaut haben.“'
      + (has(de, 'ein Ort nahe bei unserer Schule') ? ' Beim Ort nahe der Schule zählt eine echte Veränderung, die das Kind gesehen oder erfragt hat (z. B. eine neue Baustelle, ein gefällter Baum).' : ''))],
  'G2-612': (de) => { const $ = cheerio.load(de.bodyHtml, null, false); const rows = []; $('[data-g2-must]').each((i, e) => rows.push([WEATHER_DE[$(e).attr('data-g2-weather')], $(e).attr('data-g2-must').split(',').filter(Boolean).map((p) => PROTECT_DE[p]).join(', ')]));
    return [KEY(rows.map(([w, p], i) => `${i + 1}. ${w}: ${p}`).join('; ') + '.'), HOWTO('Manches schützt bei mehr als einem Wetter, z. B. die Sonnencreme am Strand und an einem bewölkten Tag. Jede richtige Linie zählt. Auch richtig: die Trinkflasche bei jedem Wetter, der Sonnenhut am Frühlingstag, die Sonnencreme am Schneetag.'),
      has(de, 'Auch an einem bewölkten Tag') && OWN('Es zählt z. B. „… weil die Sonne auch durch die Wolken scheint und die Haut verbrennen kann.“')]; },
  'G2-627': (de) => [KEY(grouped(de, { tool: 'Blau (Werkzeug oder Maschine)', skill: 'Orange (etwas, das man weiß und kann)' })),
    has(de, 'um mehr Brot zu backen') && OWN('Es zählt ein Werkzeug oder eine Maschine des Bäckers mit einem Grund, z. B. „Der Bäcker benutzt eine Knetmaschine, um mehr Brot zu backen, weil sie schneller knetet als die Hand.“')],
  'G1-667': (de) => { const A = answers(de); const jobs = A.filter(([a]) => JOB_DE[a]).map(([a, t]) => `${t} – ${JOB_DE[a]}`);
    return [KEY(numberedList(jobs) + ` Geld ausgeben kann die Familie für: ${list(A.filter(([a]) => a === 'right').map(([, t]) => t))}. Das kann man nicht kaufen: ${list(A.filter(([a]) => a === 'no').map(([, t]) => t))}.`),
      has(de, 'Später möchte ich') && OWN('Es zählt ein echter Beruf und was man dort tut, z. B. „Später möchte ich das werden: Tierärztin. Dafür bekomme ich Geld: Ich mache kranke Tiere gesund.“')]; },
  'G2-611': (de) => { const A = answers(de);
    return [KEY(`Sicher: ${list(A.filter(([a]) => a === 'safe').map(([, t]) => t))}. Nicht sicher: ${list(A.filter(([a]) => a === 'no').map(([, t]) => t))}.` + (has(de, 'Der Kinnriemen') ? ' Der Helm sitzt tief auf der Stirn und sitzt fest. Der Kinnriemen ist immer geschlossen.' : '')),
      has(de, 'Was könnte passieren?') && OWN('Es zählt jede echte Gefahr, z. B. „Ein Auto kann mich anfahren.“ oder „Ich kann untergehen.“'),
      HOWTO('Stopp, nachdenken, entscheiden: Sprechen Sie bei jedem Bilderpaar zuerst darüber, was passieren könnte, dann kreisen die Kinder ein.')]; },
  'G2-614': (de) => [KEY(NOFALSE + ' Jede Regel und jede Meinung zählt, wenn das Kind einen Grund nennt. Beim Vergleich steht in der Mitte, was beide gesagt haben.'),
    HOWTO('Die Kinder arbeiten zu zweit: Erst schreibt jedes Kind seine Meinung auf, dann vergleichen sie.' + (has(de, 'Unsere Klassenvereinbarung') ? ' Die Klassenvereinbarung schreiben beide gemeinsam.' : ''))],
  'G2-615': (de) => [KEY(numberedList(de.meta.items.map((x) => { const [law, letter] = x.split(':'); return `${LAW_DE[law][0]} – ${letter} (${LAW_DE[law][1]})`; }))),
    NOTE('Rot an der Ampel, Müll und die Leinenpflicht regeln Gesetze und die Verordnungen des Ortes. Einen Helm beim Radfahren schreibt in Deutschland kein Gesetz vor; er ist eine wichtige Regel, die schützt.'),
    has(de, 'Unser Ort braucht diese Regel') && OWN('Es zählt eine Regel mit einem Grund, der sagt, wen sie schützt, z. B. „… weil sonst Kinder an der Kreuzung angefahren werden.“')],
  'G2-617': (de) => [KEY(grouped(de, { service: 'Öffentlicher Dienst', business: 'Geschäft' }, (t) => SIGN_DE[t] || t)),
    NOTE('Öffentliche Dienste bezahlen alle Menschen gemeinsam mit ihren Steuern; ein Geschäft verkauft etwas und verdient damit Geld.'),
    has(de, 'Wem hilft das?') && OWN('Es zählt z. B. „Die Feuerwehr hilft allen, wenn es brennt.“ oder „Die Bücherei hilft Kindern, Bücher auszuleihen.“'),
    has(de, 'Er hilft allen, weil') && OWN('Es zählt ein öffentlicher Dienst mit einem Grund, z. B. „Dieser Dienst: die Schule. Er hilft allen, weil alle Kinder dort lernen dürfen.“')],
  'G2-757': (de) => { const A = answers(de); const jobs = A.filter(([a]) => /~$/.test(a)).map(([a, t]) => `${t.replace(/\.$/, '')} – ${WHO_DE[a.slice(0, -1)]}`);
    return [KEY(numberedList(jobs) + (rightOnes(de).length ? ` Wer leitet: ${rightOnes(de).join(', ')}.` : '')),
      has(de, 'Mein Klassendienst') && OWN('Es zählt ein echter Klassendienst mit seiner Folge, z. B. „Mein Klassendienst: der Tafeldienst. Mache ich ihn nicht, ist die Tafel morgen nicht sauber.“')]; },
  'G2-584': (de) => { const four = has(de, 'rau oder glatt'); const rows = de.meta.mats.map((m) => { const [n, ...p] = MAT_DE[m]; return `${n}: ${(four ? p : p.slice(0, 2)).join(', ')}`; });
    return [KEY('Erwartet: ' + rows.join('; ') + '. Es zählt, was die Kinder beim Testen wirklich herausfinden.'),
      has(de, 'Sortiere unsere Materialien auf zwei Arten') && OWN('Es zählt jede Sortierung nach zwei Eigenschaften aus dem Test (z. B. hart – weich, saugt Wasser auf – saugt nicht), bei der jedes Material richtig liegt.'),
      has(de, 'Der/Die/Das') && OWN('Es zählt ein Material mit drei Eigenschaften aus dem Test, z. B. „Der Löffel ist hart, glatt und bleibt steif.“')]; },
  'G2-585': (de) => [KEY('Erwartet: ' + de.meta.mats.map((m) => `${ROOF_DE[m][0]}: ${ROOF_DE[m][1] ? (has(de, 'Tropfen, bis es durchtropfte') ? 'trocken (20+)' : 'trocken') : 'nass'}`).join('; ') + '. Es zählt, was die Klasse gezählt hat.'),
    has(de, 'Das beste Material für einen Regenschirm') && OWN('Es zählt z. B. „Das beste Material für einen Regenschirm ist Frischhaltefolie, weil kein Wasser durchkommt.“ und „Das beste Material für ein Handtuch ist Stoff, weil er Wasser aufsaugt.“ (Ein Handtuch ist aus Stoff; Küchenpapier zählt auch.)'),
    SAFE('Verschüttetes Wasser sofort aufwischen, damit niemand ausrutscht.')],
  'G2-586': (de) => [KEY(has(de, 'Haben beide Bauwerke gleich viele Bausteine?') ? 'Beide Bauwerke haben 10 Bausteine: ja. Aus denselben Teilen kann man etwas Neues bauen.' : 'Beide Bauwerke sind aus denselben 10 Bausteinen gebaut. Es zählt jedes Bauwerk, das alle Bausteine benutzt.'),
    has(de, 'So habe ich umgebaut:') && OWN('Es zählt z. B. „Ich habe Bauwerk 1 auseinandergenommen und aus denselben Bausteinen Bauwerk 2 gebaut.“')],
  'G2-597': (de) => [KEY(numberedList(de.meta.pairs.map((x) => { const [k, id] = x.split(':'); return `${CHANGE_DE[id]}: ${k === 'can' ? 'kann sich zurückverwandeln' : 'kann sich nicht zurückverwandeln'}`; })) + (has(de, 'Alle Veränderungen, die nicht zurückgehen') ? ' Alle Veränderungen, die nicht zurückgehen, brauchten Wärme. Es zählt das Wort aus dem Kasten: Wärme.' : '')),
    SAFE('Heißes (Ofen, Herd, Toaster) bedient nur ein Erwachsener.')],
  'G2-590': (de) => [KEY('Erwartet: Der Daumen landet öfter auf Wasser als auf Land, ' + (has(de, '30-mal') ? 'ungefähr bei 20 bis 22 von 30 Fängen' : 'ungefähr bei 7 von 10 Fängen') + ', denn etwa drei Viertel der Erde sind mit Wasser bedeckt. Es zählt die Strichliste der Klasse.' + (has(de, 'Der größte Teil der Erde') ? ' Der größte Teil der Erde ist bedeckt mit Wasser.' : '')),
    SAFE('Den Ball sanft und von unten werfen; genug Abstand zwischen den Kindern.')],
  'G2-587': (de) => [KEY('Land grün oder braun, Wasser blau (das Meer, der See und der Fluss).' + (has(de, 'Wörter:') ? ' Die Zahlen auf dieser Karte: ' + de.meta.tags.map((t) => { const [n, k] = t.split(':'); if (!MAPTAG_DE[k]) throw new Error('G2-587: no German word for ' + k); return n + ' = ' + MAPTAG_DE[k]; }).join(', ') + '. Es zählt jedes Wort, das an der richtigen Stelle steht, auch wenn es noch nicht ganz richtig geschrieben ist.' : '')),
    has(de, 'meine ausgedachte Insel') && OWN('Es zählt eine ausgedachte Insel mit Land und Wasser und eine Legende, in der jedes Zeichen erklärt ist.')],
  'G2-588': (de) => [KEY(NOFALSE + ' Es zählt, was das Kind in seinem Modell wirklich gebaut hat.' + (has(de, 'Beschrifte drei Formen') ? ' Auf der Karte von oben steht jeder Name bei der passenden Form.' : '')),
    has(de, 'Meine Legende') && OWN('Es zählt eine Legende, in der jedes Zeichen der Karte gemalt und benannt ist (z. B. ein Dreieck für den Berg).')],
  'G2-589': (de) => [KEY(grouped(de, { liquid: 'Flüssiges Wasser', solid: 'Festes Wasser', 'liquid + salty': 'Flüssig, Salzwasser', 'liquid + fresh': 'Flüssig, Süßwasser', 'solid + fresh': 'Fest, Süßwasser' }) + (has(de, 'Das meiste Wasser der Erde ist') ? ' Das meiste Wasser der Erde ist im Meer. Es zählt „im Meer“ aus dem Wörterkasten.' : '')),
    has(de, 'fest, Salzwasser') && NOTE('Das Feld „fest, Salzwasser“ bleibt leer.')],
  'G2-601': (de) => [KEY('Eine Sonnenblume bekommt nur Samen, wenn Pollen von einer anderen Sonnenblume zu ihr kommt. Es zählt, was die Kinder mit der Kreide wirklich gespielt haben.'),
    has(de, 'brauchen einen Besucher') && OWN('Es zählt z. B. „… weil Bienen und andere Insekten den Pollen von Blume zu Blume tragen.“'),
    SAFE('Nach dem Spiel mit der Kreide die Hände waschen.')],
  'G2-604': (de) => [KEY('Kaktus – eine Wüste' + (has(de, 'ein dicker Stamm') ? ' (ein dicker Stamm voll Wasser)' : '') + '; Farn – ein schattiger Waldboden' + (has(de, 'ein dicker Stamm') ? ' (große Blätter für wenig Licht)' : '') + '; Seerose – ein Teich' + (has(de, 'ein dicker Stamm') ? ' (Blätter, die schwimmen)' : '') + '.'),
    has(de, 'wächst dort gut, weil') && OWN('Es zählt der passende Pflanzenteil als Grund, z. B. „Der Kaktus wächst dort gut, weil sein dicker Stamm Wasser speichert.“')],
  'G2-605': (de) => [KEY(Object.entries(BIN_DE).map(([b, n]) => [n, de.meta.cards.filter((c) => c.startsWith(b + ':')).map((c) => CARD_DE[c.split(':')[1]])]).filter(([, xs]) => xs.length).map(([n, xs]) => `${n}: ${list(xs)}`).join('; ') + '.'),
    has(de, 'Schreibe unter jeden Teil') && OWN('Es zählt unter jedem Teil etwas, das das Kind wirklich tut, z. B. „Fahrrad fahren“ (Körper), „mit einem Kind reden“ (Freundschaften), „tief durchatmen“ (Gefühle).')],
  'G2-608': (de) => [KEY(NOFALSE + ' Es zählt ein Ziel, das das Kind selbst gewählt hat, und ein Erwachsener, der hilft.'),
    has(de, 'Zuerst werde ich') && OWN('Ein guter Plan nennt einen ersten Schritt und etwas, das jeden Tag passiert, z. B. „Mein Ziel: mittags Wasser trinken. Zuerst werde ich eine Trinkflasche einpacken. Jeden Tag werde ich sie in der Pause auffüllen.“'
      + (has(de, 'Wenn ich es vergesse') ? ' Auf Stufe 3 zählt außerdem, was das Kind tut, wenn es das Ziel vergisst, und warum das Ziel wichtig ist.' : ''))],
  'G1-666': (de) => [KEY(grouped(de, { good: 'Waren (gelb)', service: 'Dienstleistungen (grün)' }) + (rightOnes(de).length ? ` Die Schilder mit Waren aus unserem Ort: ${rightOnes(de).map((t) => '„' + t.replace(/\.$/, '') + '“').join(', ')}.` : '')),
    HOWTO('Waren sind Dinge, die man kaufen und anfassen kann; Dienstleistungen sind Arbeiten, die Menschen für uns tun.')],
  'G2-624': (de) => [KEY(grouped(de, { both: 'Blau (in beiden Berichten)', one: 'Orange (nur in einem Bericht)' })),
    has(de, 'Sie haben auf verschiedene Dinge geachtet') && OWN('Es zählt ein Grund, der zu den beiden Menschen passt, z. B. „… weil der eine dort gearbeitet hat und der andere dort gespielt hat.“')],
  'G2-625': (de) => [KEY((has(de, 'Finde diese Dinge') ? 'Auf dem Bild: eine Straßenbahn, ein altes Auto, ein Pferdewagen, die Bank und ein Mann mit Hut. ' : '') + 'Bei den Fragen gibt es keine falsche Antwort.'),
    OWN('Es zählt, was man auf dem Bild wirklich sieht. Gute Fragen fragen nach dem Leben damals, z. B. „Warum fuhren Pferdewagen neben Autos?“' + (has(de, 'Wie könnten wir es herausfinden?') ? ' Herausfinden kann man es z. B. im Stadtarchiv, im Heimatmuseum, bei den Großeltern oder in Büchern.' : ''))],
  'G2-626': (de) => { const A = answers(de); const clue = A.find(([a]) => a === 'clue'); const no = A.filter(([a]) => a === 'no').map(([, t]) => t);
    return [KEY(`Der Satz zum Abschreiben: ${clue ? clue[1] : ''} Der wahrscheinlichste Grund: ${rightOnes(de).join(' ')} Beim Abschreiben zählt der ganze Satz; vergleichen Sie ihn Wort für Wort mit dem Kind.`),
      has(de, 'passt weniger, weil') && OWN(`Es zählt ein Grund, der zur Geschichte passt, z. B. „${(no[0] || '').replace(/\.$/, '')}“ passt weniger, weil davon keine neuen Häuser gebaut werden.`)]; },
  'G1-642': (de) => [KEY(NOFALSE + ' Es zählt das Floß, das die Gruppe wirklich plant und baut, und die Materialien, die sie benutzt.'),
    has(de, 'Teil 1:') && OWN('Ein Teil ist gut beschriftet, wenn Material und Aufgabe dastehen, z. B. „Teil 1: Korken – sie schwimmen oben.“' + (has(de, 'Mein Floß wird schwimmen, weil') ? ' Es zählt z. B. „… weil Korken und Styropor leicht sind und auf dem Wasser schwimmen.“' : '')),
    SAFE('Die Wanne nur halb mit Wasser füllen; Verschüttetes sofort aufwischen.')],
  'G2-915': (de) => { const it = Object.fromEntries(de.meta.items.map((x) => x.split(':'))); const goal = Object.keys(it).find((k) => GOAL_DE[k]); const n = de.meta.name;
    const per = +(it.per || 1);
    return [KEY(`${n} braucht ${it[goal] / per} Wochen, denn ${GOAL_DE[goal]} kostet ${it[goal]} € und ${n} spart jede Woche ${per} €.` + (it.after ? ` Nach ${it.after} Wochen hat ${n} ${it.after * per} €.` : '') + ` ${n} hat gespart, um es später zu kaufen.`),
      has(de, 'mein Ziel (höchstens 20 €)') && OWN(per === 2 ? 'Es zählt ein Ziel bis 20 € und die passende Zahl Wochen: mit 2 € pro Woche halb so viele Wochen, wie das Ziel Euro kostet (ein Ziel für 9 € braucht 5 Wochen, dann ist 1 € übrig).' : 'Es zählt ein Ziel bis 20 € und die passende Zahl Wochen: so viele Wochen, wie das Ziel Euro kostet, weil das Kind jede Woche 1 € spart.')]; },
};

module.exports = { OWN_DK, GERMAN_DK, LOESUNG_DK, WL, SVK, SVT };
