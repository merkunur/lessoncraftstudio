/** What the class does together without a sheet in the Italian substitute lessons, matematica, classe prima (it-units-trial, 2026-12-29): a game to begin with, a minute of movement
 *  after the first sheet, a game to end with. Nobody is out, nobody is compared, nothing asks about home. (grade, subject, week or time of year, kind) → text or null. UM2 adds its weeks. */
'use strict';
const morning = {
  early: 'Numeri battuti: batti piano le nocche sulla cattedra, da una a dieci volte. I bambini ascoltano in silenzio e poi mostrano il numero con le dita. Dopo tre volte batte un bambino.',
  middle: 'Indovina il numero: scrivi un numero fino a 20 su un foglietto e tienilo nascosto. I bambini fanno domande a cui si risponde solo sì o no: «È più grande di 10?» Segna alla lavagna quello che si è capito.',
  late: 'Il numero di oggi: scrivi 16 alla lavagna. A coppie i bambini cercano più calcoli possibili che danno 16. Raccoglietene otto e leggeteli insieme. La classe sceglie quello che nessuno si aspettava.',
};
const closing = {
  early: 'La fila che cambia: chiama cinque bambini in fila. La classe li guarda bene e chiude gli occhi, e intanto due si scambiano di posto. Chi si è spostato? Dov’era prima e dov’è adesso?',
  middle: 'Quante ne mancano a dieci? A coppie, uno mostra alcune dita e l’altro mostra quelle che mancano per arrivare a 10. Dopo cinque volte si cambia compagno.',
  late: 'Più lungo o più corto del banco? Di’ il nome di una cosa che si vede in classe. Chi pensa che sia più lunga del banco alza le braccia, chi pensa che sia più corta incrocia le braccia. Alla fine controllate le due più difficili con le spanne.',
};
const pause = {
  early: 'In piedi! Di’ un numero fino a cinque: tutti fanno tanti saltelli sul posto, leggeri. Poi ci si siede piano, contando da cinque a zero.',
  middle: 'Marcia sul posto: venti passi contati insieme ad alta voce. Al venti tutti si fermano come statue e fanno un respiro lungo.',
  late: 'Allungatevi: prima più alti che potete, poi più larghi, poi piccoli piccoli. Tre respiri lenti e ci si siede.',
};
const mine = (g, s) => String(g) === '1' && s === 'math';
module.exports = (g, s, when, kind) => (mine(g, s) && { morning, closing }[kind] && { morning, closing }[kind][when]) || null;
module.exports.pause = (g, s, when, kind) => (mine(g, s) && kind === 'math' && pause[when]) || null;
