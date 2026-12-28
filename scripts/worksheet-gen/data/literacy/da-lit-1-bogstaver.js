/**
 * da-lit-1-bogstaver.js: what the letter lessons of Danish 1. klasse print (Batch da-lit-1, 2026-12-28).
 *   NOEGLE   the key picture of a letter (the sound is IN the word: »å som i bål«)
 *   LES      the words of a lesson: read, copied and dictated; each has a new letter and only letters met so far
 *   SAETNING one sentence per picture, readable at the trin of its lesson
 *   VID      what a teacher needs to know about the sounds of a lesson
 *   NAVN     Danish letter names
 */
'use strict';
module.exports = {
  NOEGLE: { s: 'sol', o: 'orm', l: 'lampe', i: 'is', m: 'mus', r: 'rose', e: 'elefant', a: 'abe', n: 'næse', t: 'tiger', 'å': 'bål', b: 'bil', v: 'vase', u: 'ur', f: 'fisk', h: 'hus', k: 'kat', d: 'dør', g: 'gås', p: 'pære', j: 'jakke', 'ø': 'øre', y: 'fly', 'æ': 'æble', ng: 'ring', nk: 'bænk' },
  NAVN: { c: 'se', q: 'ku', w: 'dobbelt-v', x: 'eks', z: 'zæt' },
  LIKT: [['høne', 'hane'], ['høne', 'kylling'], ['kat', 'tiger'], ['due', 'måge'], ['hue', 'hat'], ['træ', 'skov'], ['får', 'lam'], ['kop', 'glas'], ['blyant', 'pensel'], ['rose', 'blomst'], ['bi', 'myg'], ['tog', 'bus'], ['bil', 'bus'], ['fugl', 'due'], ['pære', 'æble'], ['tomat', 'æble'], ['æsel', 'hest'], ['skål', 'kop'], ['sø', 'ø'], ['lim', 'mælk'], ['sæl', 'hval'], ['abe', 'bamse'], ['sten', 'æg'], ['hund', 'ulv'], ['orm', 'slange'], ['pose', 'sæk'], ['gave', 'kasse'], ['gaffel', 'ske'], ['pande', 'gryde'], ['lys', 'lampe'], ['sko', 'støvler'], ['vante', 'sok'], ['kage', 'bolle'], ['papir', 'brev'], ['bog', 'papir']],
  LES: {
    1: 'sol is so lo si', 2: 'mor ser ler ris sal lim rar mel lam ram mos ror', 3: 'bi bil to ti ben tå nål bål bor nat sen tal lås mål ni så ren tomat', 4: 'hus mus fin får hal hår ur han hun hat far tur mur bus sur fat sofa ufo',
    5: 'ko kam kat du kan dal din dit kål kanin', 6: 'gås gul pil går gab pas pap papir kap', 7: 'jul føl løb dør sø løs søm jo hør ja', 8: 'by ny sy lys sæl bær æg dyr lyn sæk hæl tyk læs',
    10: 'ring seng lang sang ting tunge konge slange finger bænk tank skinke blink ung mange penge hænge synge ringe tænk vinke',
  },
  SAETNING: {
    2: [['Jeg ser en sol.', 'sol'], ['Mor ser is.', 'is'], ['Lea ser lim.', 'lim'], ['Mia ser ris.', 'ris'], ['Mia ser en sol.', 'sol'], ['Jeg ser lim.', 'lim'], ['Leo ser is.', 'is'], ['Mor ser ris.', 'ris'], ['Leo ser en sol.', 'sol']],
    3: [['Nina har en bil.', 'bil'], ['Det er en bi.', 'bi'], ['Mor har en banan.', 'banan'], ['Omar har en tomat.', 'tomat'], ['Det er en robot.', 'robot'], ['Nora har en lås.', 'lås'], ['Tobias ser en bi.', 'bi'], ['Bo har en robot.', 'robot'], ['Mia har en banan.', 'banan']],
    4: [['Vera har en hat.', 'hat'], ['Der er en mus.', 'mus'], ['Vi ser et hus.', 'hus'], ['Far har et får.', 'får'], ['Fia ser en bus.', 'bus'], ['Der er en sofa.', 'sofa'], ['Mor har et ur.', 'ur'], ['Noa har en telefon.', 'telefon'], ['Hun har en hat.', 'hat'], ['Han ser en mus.', 'mus']],
    5: [['Musa har en kat.', 'kat'], ['Der er en ko.', 'ko'], ['Far har en kam.', 'kam'], ['Ida ser en kanin.', 'kanin'], ['Omar har kakao.', 'kakao'], ['Oda kan se en ko.', 'ko'], ['Du har en kat.', 'kat'], ['Der er en kanin.', 'kanin'], ['Han har en kam.', 'kam'], ['Mor har kakao til Ida.', 'kakao']],
    6: [['Der går en gås.', 'gås'], ['Pia har en bil.', 'bil'], ['Far har papir.', 'papir'], ['Pia ser en gul sol.', 'sol'], ['Adam har en hat.', 'hat'], ['Pia kan se en gås.', 'gås'], ['En kat går på en sofa.', 'kat'], ['Her er papir til Pia.', 'papir'], ['Her går en ko.', 'ko'], ['Adam ser en gås.', 'gås']],
    7: [['Jonas ser en sø.', 'sø'], ['Maja har en kanin.', 'kanin'], ['Der er en dør.', 'dør'], ['Jeg ser en ø.', 'ø'], ['Jonas har en hat.', 'hat'], ['Maja løb til en bus.', 'bus'], ['Far ser en dør.', 'dør'], ['Hør! Der er en ko.', 'ko'], ['Vi kan se en sø.', 'sø'], ['Maja ser en ø.', 'ø']],
    8: [['Vi ser en sæl.', 'sæl'], ['Fia har et æg.', 'æg'], ['Ali har en ny bil.', 'bil'], ['Vi så et lyn.', 'lyn'], ['Mor har en ny sofa.', 'sofa'], ['Her er en sæk.', 'sæk'], ['Der er et æg til far.', 'æg'], ['Hun ser en sæl.', 'sæl'], ['Du har en ny hat.', 'hat'], ['Far har en sæk.', 'sæk']],
    10: [['Slangen er lang.', 'slange'], ['Emma har en ring.', 'ring'], ['Vi sidder på en bænk.', 'bænk'], ['Jeg ligger i en seng.', 'seng'], ['Mor skærer skinke.', 'skinke'], ['Kongen har en krone.', 'krone'], ['Der er en kylling.', 'kylling'], ['Hun har en ring på.', 'ring'], ['Elsa sidder på en gynge.', 'gynge'], ['Katten ligger i min seng.', 'seng'], ['Der sidder en slange i et træ.', 'slange']],
  },
  VID: {
    1: ['Hold lyden: sss, lll. Sig lyden, ikke bogstavets navn.', 'O-lyden er den i sol og orm. I ost og sok lyder o som å; de ord kommer senere.'],
    2: ['E-lyden er den i se og elefant. I er lyder e som æ; derfor husker vi er som helt ord.', 'Et r sidst i ordet smelter sammen med vokalen, som i mor. Det er rigtigt at høre det sådan.'],
    3: ['T og b er korte lyde. Sig dem uden at lægge et ø til: t, ikke tø.', 'Å-lyden er den i bål.'],
    4: ['V er først ¤ ordet her. Sidst i ordet lyder v som u, for eksempel i brev; det kommer senere.', 'U-lyden er den i mus. H er bare luft.'],
    5: ['D er kun først i ordet her. Det bløde d i mad og rød får sin egen lektion til foråret.', 'K er et lille pust bagest i munden, uden stemme.'],
    6: ['G er mest først i ordet her. Efter en vokal er det ofte stumt eller ændrer lyd, som i kage og bog; i æg hører vi det.', 'P er et lille pust med læberne. Hold hånden foran munden, og mærk luften.'],
    7: ['J-lyden er den i jul. Ord med hj, som hjul, kommer i 2. klasse.', 'Ø-lyden er den i sø. Læberne er runde.'],
    8: ['Y og i ligner hinanden: Ved y er læberne runde. Skift mellem i og y foran et spejl.', 'Æ er et bogstav for sig selv. Vi hører det i sæl.'],
    10: ['Ng er én lyd, den sidste i ring. Nk er den samme lyd med k efter.', 'Skriv ng i samme rude og nk i samme rude. I ringe og finger hører vi ikke noget g.'],
  },
};
