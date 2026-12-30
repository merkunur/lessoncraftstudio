/** _it-mat-2-nuovo.dati.js: the content of the three new types of batch it-mat-2 (G2-214, G2-215, G2-280); STR is written by mk-mete.js. */
'use strict';
const PAROLE = { 103: 'centotré', 104: 'centoquattro', 105: 'centocinque', 106: 'centosei', 108: 'centotto', 113: 'centotredici', 114: 'centoquattordici', 115: 'centoquindici', 116: 'centosedici', 118: 'centodiciotto', 130: 'centotrenta', 131: 'centotrentuno', 140: 'centoquaranta', 141: 'centoquarantuno', 150: 'centocinquanta', 151: 'centocinquantuno', 160: 'centosessanta', 161: 'centosessantuno', 180: 'centottanta', 181: 'centottantuno' };
const PD = ['numeri pari', 'numeri dispari'], CI = ['una cifra', 'due cifre'], MM = (n) => [`minori di ${n}`, `maggiori di ${n}`], T5 = (n) => [`tabellina del ${n}`, 'altri numeri'];
const PV = ['piene', 'vuote'], GP = ['grandi', 'piccole'], TQ = ['tre lati', 'quattro lati'], LC = ['solo linee dritte', 'anche linee curve'], QA = ['quadrati', 'altre figure'];
const VO = ['volano', 'non volano'], RU = ['con le ruote', 'senza ruote'], MA = ['si mangiano', 'non si mangiano'], SC = ['cose di scuola', 'cose di cucina'];
/** level 1: [kind, group A, group B, the right rule, two wrong ones] */
const G1 = [
  [['n', [2, 14, 20, 8], [7, 3, 15, 11], PD, [MM(10), T5(5)]], ['f', [['tri', 1, 1], ['trir', 0, 0], ['tri', 1, 0], ['trir', 0, 1]], [['quad', 0, 1], ['rect', 1, 0], ['trap', 1, 1], ['rombo', 0, 0]], TQ, [PV, GP]], ['p', ['At the Supermarket/bread', 'At the Supermarket/grapes', 'At the Supermarket/carrot'], ['around the house/key', 'around the house/lamp', 'tools/hammer'], MA, [RU, SC]]],
  [['n', [15, 4, 18, 11], [42, 23, 57, 30], MM(20), [PD, CI]], ['f', [['quad', 0, 1], ['trir', 1, 0], ['penta', 1, 1], ['rombo', 0, 0]], [['cerchio', 1, 0], ['mezzo', 1, 1], ['goccia', 0, 1], ['cerchio', 0, 0]], LC, [GP, PV]], ['p', ['spring/butterfly', 'birds 2/robin', 'spring/bee'], ['pets/fish', 'animals/cat', 'animals/dog'], VO, [['nell’acqua', 'sulla terra'], ['quattro zampe', 'due zampe']]]],
  [['n', [6, 3, 9, 8], [20, 12, 31, 15], CI, [PD, T5(3)]], ['f', [['rect', 0, 1], ['tri', 1, 1], ['cerchio', 0, 1], ['quad', 1, 1]], [['trir', 1, 0], ['rombo', 0, 0], ['quad', 1, 0], ['mezzo', 0, 0]], PV, [GP, TQ]], ['p', ['classroom/pencil', 'classroom/eraser', 'classroom/notebook'], ['kitchen tools/plate', 'kitchen tools/spoon', 'kitchen tools/mug'], SC, [MA, RU]]],
  [['n', [20, 5, 35, 15], [12, 33, 6, 21], T5(5), [PD, CI]], ['f', [['tri', 1, 0], ['quad', 1, 1], ['cerchio', 1, 0], ['trap', 1, 1]], [['trir', 0, 1], ['rect', 0, 0], ['quad', 0, 1], ['goccia', 0, 0]], GP, [PV, LC]], ['p', ['vehicles/bicycle', 'vehicles/truck', 'vehicles/bus'], ['vehicles/sailboat', 'toys/ball', 'toys/kite'], RU, [VO, SC]]],
  [['n', [30, 80, 10, 50], [51, 24, 86, 7], ['finiscono con 0', 'altri numeri'], [PD, MM(40)]], ['f', [['quad', 1, 0], ['quad', 0, 1], ['quad', 1, 1], ['quad', 0, 0]], [['rect', 1, 1], ['tri', 0, 0], ['cerchio', 0, 1], ['trap', 1, 0]], QA, [PV, GP]], ['p', ['pets/fish', 'ocean life/whale', 'ocean life/dolphin'], ['farm animals/cow', 'animals/horse', 'animals/rabbit'], ['nell’acqua', 'sulla terra'], [VO, ['animali grandi', 'animali piccoli']]]],
];
/** level 2: four groups with the labels a teacher accepts, an order, one number too many */
const G2 = [
  { G: [[[40, 10, 90, 70], 'finiscono con 0 (oppure: decine intere, pari)'], [[25, 29, 21, 26], 'sono tra 20 e 30 (oppure: hanno 2 decine)'], [['pentola', 'cucchiaio', 'piatto', 'tazza'], 'cose di cucina'], [['penna', 'quaderno', 'gomma', 'astuccio'], 'cose di scuola']], O: [['formica', 'gatto', 'cavallo', 'elefante'], 'Dal più piccolo al più grande (oppure: dal più leggero al più pesante)'], E: ['minori di 50', [12, 48, 51, 33], 51] },
  { G: [[[15, 45, 5, 35], 'finiscono con 5 (oppure: tabellina del 5, dispari)'], [[61, 67, 60, 64], 'hanno 6 decine (oppure: sono tra 59 e 70)'], [['tavolo', 'sedia', 'letto', 'armadio'], 'mobili (oppure: cose di casa)'], [['maglia', 'pantaloni', 'calze', 'giacca'], 'vestiti']], O: [['secondo', 'minuto', 'ora', 'giorno'], 'Dal più corto al più lungo (oppure: dal più breve al più lungo)'], E: ['numeri pari', [35, 8, 22, 40], 35] },
  { G: [[[7, 3, 9, 4], 'una cifra (oppure: minori di 10)'], [[44, 11, 77, 22], 'due cifre uguali (oppure: tabellina dell’11)'], [['pane', 'riso', 'formaggio', 'mela'], 'si mangiano'], [['acqua', 'latte', 'tè', 'succo'], 'si bevono']], O: [['gennaio', 'marzo', 'maggio', 'luglio'], 'Dal primo all’ultimo mese dell’anno, come nel calendario (oppure: un mese sì e uno no)'], E: ['tabellina del 5', [10, 25, 32, 40], 32] },
  { G: [[[22, 28, 20, 24], 'numeri pari (oppure: hanno 2 decine)'], [[19, 59, 9, 39], 'finiscono con 9 (oppure: dispari)'], [['treno', 'autobus', 'bicicletta', 'camion'], 'mezzi con le ruote (oppure: vanno sulla terra)'], [['barca', 'nave', 'canoa', 'traghetto'], 'vanno sull’acqua']], O: [['piuma', 'matita', 'libro', 'bicicletta'], 'Dal più leggero al più pesante (oppure: dal più piccolo al più grande)'], E: ['maggiori di 60', [61, 75, 90, 58], 58] },
  { G: [[[38, 31, 34, 30], 'hanno 3 decine (oppure: sono tra 29 e 40)'], [[42, 2, 62, 12], 'finiscono con 2 (oppure: pari)'], [['chitarra', 'violino', 'arpa', 'contrabbasso'], 'strumenti con le corde'], [['flauto', 'tromba', 'clarinetto', 'sassofono'], 'strumenti a fiato']], O: [['mattina', 'mezzogiorno', 'pomeriggio', 'sera'], 'Dal mattino alla sera (come passa il tempo)'], E: ['due cifre', [10, 7, 46, 99], 7] },
];
/** level 3: six numbers and two rules [name A, name B, A, B] */
const G3 = [
  { N: [5, 12, 18, 25, 30, 41], R: [['pari', 'dispari', [12, 18, 30], [5, 25, 41]], ['minori di 20', 'maggiori di 20', [5, 12, 18], [25, 30, 41]]] },
  { N: [4, 9, 16, 21, 27, 30], R: [['pari', 'dispari', [4, 16, 30], [9, 21, 27]], ['minori di 20', 'maggiori di 20', [4, 9, 16], [21, 27, 30]]] },
  { N: [3, 8, 14, 19, 20, 35], R: [['una cifra', 'due cifre', [3, 8], [14, 19, 20, 35]], ['dispari', 'pari', [3, 19, 35], [8, 14, 20]]] },
  { N: [7, 10, 13, 20, 32, 40], R: [['finiscono con 0', 'non finiscono con 0', [10, 20, 40], [7, 13, 32]], ['minori di 15', 'maggiori di 15', [7, 10, 13], [20, 32, 40]]] },
  { N: [6, 11, 15, 24, 45, 50], R: [['tabellina del 5', 'altri numeri', [15, 45, 50], [6, 11, 24]], ['minori di 20', 'maggiori di 20', [6, 11, 15], [24, 45, 50]]] },
];
/** V near to far as seen from the own seat · P ways to walk · E [thing, does a child get in] */
const C1 = [
  { V: ['la tua gomma', 'la porta dell’aula', 'il cortile'], P: ['dal mio banco alla porta', 'dalla porta alla lavagna', 'da un muro all’altro dell’aula'], E: [['Una scatola da scarpe', 0], ['Un’automobile', 1]] },
  { V: ['il tuo astuccio', 'la finestra', 'il cancello della scuola'], P: ['dal mio banco alla finestra', 'dalla cattedra al mio banco', 'da un angolo all’altro dell’aula'], E: [['Una tenda da campeggio', 1], ['Un cestino della carta', 0]] },
  { V: ['la tua sedia', 'la lavagna', 'la strada'], P: ['dal mio banco alla lavagna', 'dalla porta alla finestra', 'dalla mia aula all’aula vicina'], E: [['Una busta per lettere', 0], ['Una vasca da bagno', 1]] },
  { V: ['il tuo quaderno', 'la cattedra', 'la palestra'], P: ['dal mio banco alla cattedra', 'dalla cattedra alla porta', 'lungo il muro del corridoio'], E: [['La scatola di una lavatrice', 1], ['Un sacchetto del pane', 0]] },
  { V: ['la tua matita', 'l’armadio della classe', 'la fermata dell’autobus'], P: ['dal mio banco all’armadio', 'dall’armadio alla porta', 'dalla porta dell’aula al bagno'], E: [['Un astuccio', 0], ['Un ascensore', 1]] },
];
const C2 = [
  { Q: [['Quanto è largo il banco?', 'spanna', 'passo'], ['Quanto è lungo il corridoio?', 'passo', 'dito'], ['Quanto è larga la lavagna?', 'braccia', 'dito'], ['Quanto è spesso il libro?', 'dito', 'braccia']], R: ['la mia sedia, in spanne', 'l’armadio, in braccia', 'l’aula, in passi'] },
  { Q: [['Quanto è lunga la gomma?', 'dito', 'passo'], ['Quanto è lungo il cortile?', 'passo', 'spanna'], ['Quanto è alta la sedia?', 'spanna', 'passo'], ['Quanto è lungo il muro?', 'braccia', 'dito']], R: ['il mio banco, in spanne', 'il corridoio, in braccia', 'il quaderno, in dita'] },
  { Q: [['Quanto è lunga la palestra?', 'passo', 'dito'], ['Quanto è lunga la matita?', 'dito', 'braccia'], ['Quanto è larga la cattedra?', 'spanna', 'passo'], ['Quanto è largo l’armadio?', 'braccia', 'dito']], R: ['la mia sedia, in spanne', 'la gomma, in dita', 'il corridoio, in passi'] },
  { Q: [['Quanto è spesso il quaderno?', 'dito', 'spanna'], ['Quanto è larga la finestra?', 'spanna', 'passo'], ['Quanto è lungo il muro?', 'braccia', 'dito'], ['Quanto dista la palestra?', 'passo', 'dito']], R: ['il mio banco, in spanne', 'la lavagna, in braccia', 'l’aula, in passi'] },
  { Q: [['Quanto è larga la porta?', 'spanna', 'passo'], ['Quanto è lunga la penna?', 'dito', 'braccia'], ['Quanto è lunga l’aula?', 'passo', 'dito'], ['Quanto è largo il tappeto?', 'braccia', 'dito']], R: ['la mia sedia, in spanne', 'la gomma, in dita', 'il corridoio, in passi'] },
];
/** A who, steps, metres, more steps · B two distances · C the same way, two numbers of steps */
const DIF = ['Chi ha il passo più lungo?', 'chi fa meno passi copre più strada con ogni passo'], CP = (a, m, b, n, w) => [`${w}: ${a} conta ${m} passi, ${b} ne conta ${n}.`, [DIF[0], m < n ? a : b, m < n ? b : a], DIF[1]];
const C3 = [
  { A: ['Omar', 10, 5, 20], B: ['il corridoio', 'l’aula'], C: CP('Emma', 18, 'il maestro', 12, 'Stesso corridoio') },
  { A: ['Giulia', 10, 6, 5], B: ['la palestra', 'l’aula'], C: CP('Amir', 14, 'Giulia', 21, 'Stessa palestra') },
  { A: ['Chen', 10, 4, 20], B: ['l’aula', 'il cortile'], C: CP('Ginevra', 16, 'il papà', 10, 'Stesso marciapiede') },
  { A: ['Ioana', 5, 3, 10], B: ['il corridoio', 'la biblioteca'], C: CP('Mattia', 15, 'la nonna', 20, 'Stesso cortile') },
  { A: ['Leonardo', 4, 2, 10], B: ['l’aula', 'la palestra'], C: CP('Blessing', 24, 'la zia', 17, 'Stesso sentiero') },
];
const STR = {"G2-214":["7-9",["Guarda i due gruppi. Cerchia la regola giusta.","Scopri la regola e scrivi l’etichetta.","Gli stessi numeri, divisi in due modi: scrivi le regole."],"Scoprire con quale criterio sono stati divisi o messi in ordine gli oggetti."],"G2-215":["7-9",["Vicino o lontano? Metti in ordine. Poi stima e conta i passi.","Quale misura del corpo va bene? Stima e misura.","Quanto è lungo il mio passo? Misura e calcola."],"Stimare e misurare distanze e grandezze con il proprio corpo."],"G2-280":["7-9",["Conta le palline di ogni asta e scrivi il numero.","Disegna le palline. Poi scrivi il numero in cifre.","Aggiungi e cambia: 10 palline diventano una."],"Leggere e disegnare numeri fino a 300 sull’abaco con h, da, u."]};
module.exports = { PAROLE, G1, G2, G3, C1, C2, C3, STR };
