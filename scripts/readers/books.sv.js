'use strict';
/**
 * Småböckerna (Daily Teaching System, Part 8.4): the Swedish readers, written in Swedish for åk 1 (never translated from
 * the English or the German books). Pilot of 12 (2026-12-09): 5 ljudenliga småböcker and 7 småböcker med bilder.
 *
 *   first   ljudenliga småböcker: every word can be sounded out (ljudas) with the letters of the book's STEG
 *           (scope.sv.js: ljudningsordningen) or is a hjärteord of the stage. No picture on the text pages: the child
 *           reads and draws. From stage 7 on a page has two sentences.
 *   theme   småböcker med bilder (nivå A to C): one library picture a page; the adult and the child NAME THE PICTURES
 *           together before reading; the rest is the level's ordbilder (sight words) and words readable by then.
 *           `newWords` (three at most) are read together first.
 *
 * One sheet folded twice: a cover and three pages. " | " marks the line break on the printed page. `talk` = two
 * questions for the adult after reading, each with ONE right answer in the book; `note` = the line for the teacher.
 * Names are one character across the series: Leo draws, Fia is a mouse, Vera looks for her rabbit Tuva, Sota is Pia's
 * dog, Max and Wilma go to the circus.
 * Checked by `node scripts/readers/gate.sv.js`: a book with a word its stage has not taught does not build.
 */
const pic = (theme, noun, ...words) => ({ theme, noun, words });
module.exports = [
  // ── Ljudenliga småböcker ──
  { id: 'leo-ritar', series: 'first', stage: 3, title: 'Leo ritar',
    pages: ['Leo ritar solen. | Solen är stor.', 'Leo ritar tre rosor. | Rosorna är lila.', 'Leo ritar mormor. | Mormor ler!'],
    talk: ['Vad ritar Leo först?', 'Vem ler på sista sidan?'],
    note: 'Nytt i den här boken: n, e och t, och två konsonanter i rad (tre, mormor). Hjärteordet ”är”. Ljuda ihop: ri-tar, so-len, ro-sor. På varje sida ritar barnet det som Leo ritar.' },
  { id: 'fia-och-osten', series: 'first', stage: 4, title: 'Fia och osten',
    pages: ['Musen Fia är liten. | Fia ser osten.', 'Osten är stor. | Fia tar mer och mer.', 'Nu är osten liten | och Fia är så stor!'],
    talk: ['Vilket djur är Fia?', 'Vad tar Fia mer och mer av?'],
    note: 'Nytt i den här boken: u, f och å (musen, Fia, så). Hjärteorden ”och” och ”är”. Sista sidan vänder på första: nu är osten liten och musen stor. Barnet ritar Fia före och efter.' },
  { id: 'var-ar-tuva', series: 'first', stage: 5, title: 'Var är Tuva?',
    pages: ['Vera letar. | Var är kaninen Tuva?', 'Vera letar ute. | Tuva är inte ute.', 'Vera letar i väskan. | Tuva är i väskan!'],
    talk: ['Vem letar Vera efter?', 'Var är Tuva på sista sidan?'],
    note: 'Nytt i den här boken: k, ä och v (Vera, kaninen, väskan). Nu kan barnet ljuda ordet är själv. Läs frågan på sidan 2 med frågande röst. Ka-ni-nen: tryck på andra stavelsen. Barnet ritar Tuva i väskan.' },
  { id: 'sota-graver', series: 'first', stage: 7, allow: ['pias'], title: 'Sota gräver',
    pages: ['Pia går ut med Sota. | De går till parken.', 'Sota gräver i sanden. | Vad har Sota där?', 'Det är Pias nya spade! | Pia är så glad.'],
    talk: ['Vad gräver Sota i?', 'Vad hittar Sota i sanden?'],
    note: 'Nytt i den här boken: g, y och p (gräver, nya, Pia). Hjärteorden ”med”, ”de”, ”till”, ”vad” och ”det”. Sota är Pias hund. Pias spade: s:et visar att spaden är Pias.' },
  { id: 'max-och-wilma-pa-cirkus', series: 'first', stage: 9, title: 'Max och Wilma på cirkus', coverLines: 'Max och Wilma | på cirkus',
    pages: ['Max och Wilma | åker taxi. | De ska på cirkus.', 'Tre akrobater | går på lina. | Max är glad.', 'Sedan får Wilma | gå på lina också. | Hon är så nöjd!'],
    talk: ['Hur åker Max och Wilma till cirkusen?', 'Vem får gå på lina på sista sidan?'],
    note: 'Nytt i den här boken: c, x och w (cirkus, Max, taxi, Wilma). c före i låter som s, x som ks. Hjärteordet ”också”. A-kro-ba-ter: ljuda i stavelser.' },
  // ── Småböcker med bilder ──
  { id: 'i-skogen', series: 'theme', level: 'A', title: 'I skogen', newWords: ['skogen'],
    cover: pic('forest creatures', 'fox'),
    pics: [pic('forest creatures', 'fox', 'räv'), pic('forest creatures', 'squirrel', 'ekorre'), { ...pic('zoo animals', 'moose', 'älg'), scale: 1.15 }],
    pages: ['Här är en räv.', 'Här är en ekorre.', 'Här är en stor älg!'],
    talk: ['Vilket djur kommer först i boken?', 'Vilket djur är stort?'],
    note: 'Benämn bilderna tillsammans före läsningen: en räv, en ekorre, en älg. Läs sedan det nya ordet skogen tillsammans. Meningen är densamma på varje sida; på sista sidan kommer ordet stor till.' },
  { id: 'mina-leksaker', series: 'theme', level: 'A', title: 'Mina leksaker', newWords: ['leksaker'],
    cover: pic('toys', 'car'),
    pics: [pic('toys', 'car', 'bil'), pic('toys', 'boat', 'båt'), pic('toys', 'train', 'tåg')],
    pages: ['Det här är min bil.', 'Det här är min båt.', 'Och det här är | mitt tåg!'],
    talk: ['Vilken leksak kommer först i boken?', 'Vilken leksak åker på räls?'],
    note: 'Benämn bilderna tillsammans före läsningen och läs det nya ordet leksaker tillsammans. Min bil, min båt, men mitt tåg: det heter ett tåg. Barnet läser det, men behöver inte förklara det.' },
  { id: 'jag-har-frukt', series: 'theme', level: 'A', title: 'Jag har frukt', newWords: ['frukt'],
    cover: pic('fruits', 'apple'),
    pics: [pic('fruits', 'apple', 'äpple'), pic('fruits', 'pear', 'päron'), pic('fruits', 'pineapple', 'ananas')],
    pages: ['Jag har ett äpple.', 'Jag har ett päron.', 'Och jag har en ananas!'],
    talk: ['Vilken frukt kommer först i boken?', 'Vilken frukt har en krona av gröna blad?'],
    note: 'Benämn bilderna tillsammans före läsningen och läs det nya ordet frukt tillsammans. Ett äpple, ett päron, men en ananas: om det heter en eller ett hör till ordet. Läs med fingret under varje ord.' },
  { id: 'vem-ar-storst', series: 'theme', level: 'B', title: 'Vem är störst?', newWords: ['störst'],
    cover: pic('farm animals', 'bull'),
    pics: [{ ...pic('farm animals', 'calf', 'kalven'), scale: 0.6 }, { ...pic('farm animals', 'cow', 'kon'), scale: 0.85 }, { ...pic('farm animals', 'bull', 'tjuren'), scale: 1.15 }],
    pages: ['Kalven är liten.', 'Kon är stor.', 'Och tjuren är störst!'],
    talk: ['Vem är minst i boken?', 'Vem är störst?'],
    note: 'Benämn bilderna tillsammans före läsningen: en kalv (kons unge), en ko, en tjur. Läs det nya ordet störst tillsammans. Stor, större, störst: barnet kan visa med händerna hur stora djuren är.' },
  { id: 'vi-aker', series: 'theme', level: 'B', title: 'Vi åker!',
    cover: pic('vehicles', 'bus'),
    // (review 2026-12-09) the version to colour takes the simple family car, not the thin-line sports car of 'vehicles bw'
    pics: [{ ...pic('vehicles', 'car', 'bil'), bw: 'vehicles bw 2' }, pic('vehicles', 'bus', 'buss'), pic('vehicles', 'boat', 'båt')],
    pages: ['Vi åker bil.', 'Vi åker buss.', 'Och nu åker vi | båt till mormor!'],
    talk: ['Hur åker barnen först?', 'Hur åker barnen på sista sidan?'],
    note: 'Benämn bilderna tillsammans före läsningen. Vi åker bil, vi åker buss: här står inget en före fordonet. På sista sidan byter orden plats (nu åker vi): läs meningen två gånger.' },
  { id: 'ut-i-snon', series: 'theme', level: 'C', title: 'Ut i snön!',
    cover: pic('winter', 'hat'),
    pics: [pic('weather', 'jacket', 'jackan'), pic('winter', 'hat', 'mössan'), pic('winter', 'mittens', 'vantarna')],
    pages: ['Det snöar! | Jag tar på mig jackan.', 'Jag tar på mig mössan.', 'Och vantarna! | Nu går jag ut i snön.'],
    talk: ['Vad tar barnet på sig först?', 'Vart går barnet på sista sidan?'],
    note: 'Benämn bilderna tillsammans före läsningen: jackan, mössan, vantarna. Sista sidan bryter mönstret: ”Och vantarna!” är en kort mening. Barnet kan visa i vilken ordning det själv klär på sig.' },
  { id: 'vad-ater-djuren', series: 'theme', level: 'C', title: 'Vad äter djuren?', newWords: ['djuren', 'möss'],
    cover: pic('zoo animals', 'moose'),
    pics: [pic('zoo animals', 'moose', 'älgen'), pic('forest creatures', 'hedgehog', 'igelkotten'), pic('forest creatures', 'owl', 'ugglan')],
    pages: ['Älgen äter löv | och kvistar.', 'Igelkotten äter | maskar och sniglar.', 'Och vad äter ugglan? | Ugglan äter möss!'],
    talk: ['Vad äter älgen?', 'Vilket djur äter möss?'],
    note: 'En liten faktabok. Benämn bilderna tillsammans före läsningen och läs de nya orden djuren och möss (en mus, flera möss). Igelkotten äter också skalbaggar och andra småkryp. Sista sidan ställer en fråga: låt barnet gissa innan det läser svaret.' },
];
