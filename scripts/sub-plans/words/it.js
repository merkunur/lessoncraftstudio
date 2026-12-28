'use strict';
/**
 * Italian: the lists of the picture-word rule (scripts/sub-plans/picture-words.js, 2026-12-28). A script of a week lesson names
 * only things its page shows. A noun of the picture library found in a script is allowed without the page when it is one of these:
 *   direction  a library word that is also a word of the directions (what to draw, where to write, people, actions)
 *   generic    a thing of the classroom or the body
 *   homographs a form that is mostly not the picture ("sale" he goes up, "pesca", "riga")
 *   examples   point id → word → reason: the example words of a point's rule, said or written on the board
 *   drawn      worksheet type → the things the type draws itself (not library pictures), read from its pages
 * The teams write `examples`, `drawn` and `homographs` in a file of their own, lists/sub-words.<loc>-<lane>.js
 * (module.exports = { examples: {}, drawn: {}, homographs: [] }), never here. Never widen `direction` to silence a finding.
 */
const generic = (list) => Object.fromEntries(list.map((w) => [w, 'the classroom or the body']));
const lanes = require('../lists/_lanes.js').words('it');
module.exports = {
  letter: '[a-zàèéìíîòóùú]',
  letters: 'a-zàèéìíîòóùú',
  generic: generic([
    'lavagna', 'carta', 'foglio', 'fogli', 'matita', 'matite', 'pastello', 'pastelli', 'penna', 'penne', 'pennarello', 'pennarelli', 'gomma', 'libro',
    'libri', 'quaderno', 'quaderni', 'sedia', 'sedie', 'banco', 'banchi', 'tavolo', 'tavoli', 'porta', 'porte', 'finestra', 'finestre', 'orologio',
    'orologi', 'calendario', 'righello', 'righelli', 'forbici', 'colla', 'astuccio', 'zaino', 'scatola', 'scatole', 'libreria', 'mano', 'mani', 'dito',
    'dita', 'pollice', 'bocca', 'labbro', 'labbra', 'dente', 'denti', 'lingua', 'occhio', 'occhi', 'orecchio', 'orecchie', 'mento', 'braccio', 'braccia',
    'ginocchio', 'ginocchia', 'testa', 'corpo', 'piede', 'piedi', 'cubetto', 'cubetti']),
  direction: new Set([
    'cerchio', 'cerchi', 'anello', 'anelli', 'quadrato', 'quadrati', 'rettangolo', 'rettangoli', 'triangolo', 'triangoli', 'rombo', 'rombi', 'lettera',
    'lettere', 'casella', 'caselle', 'carta', 'carte', 'chiave', 'crocetta', 'croce', 'puzzle', 'famiglia', 'famiglie', 'linea', 'linee', 'puntino',
    'puntini', 'pagina', 'pagine', 'disegno', 'disegni', 'immagine', 'immagini', 'parola', 'parole', 'numero', 'numeri', 'bilancia', 'bilance', 'scala',
    'scale', 'albero', 'alberi', 'bandiera', 'scaffale', 'bussola', 'cubo', 'cubi', 'dado', 'dadi', 'cuore', 'cuori', 'specchio', 'casa', 'case',
    'scivolo', 'arancione', 'acqua', 'pianta', 'piante', 'foglia', 'foglie', 'bambino', 'bambina', 'bambini', 'neonato', 'fratello', 'sorella', 'mamma',
    'papà', 'madre', 'padre', 'nonna', 'nonno', 'zia', 'zio', 'cugino', 'cugina', 'maestra', 'maestro', 'insegnante', 'classe', 'scuola', 'viso',
    'faccia', 'regalo', 'luce', 'cibo', 'gamba', 'capelli', 'ghiaccio', 'torre', 'stella', 'stelle', 'sasso', 'strada', 'strade', 'freccia', 'frecce',
    'cartello', 'treno', 'righe', 'fila', 'file', 'gioco', 'moneta', 'monete', 'banconota', 'banconote', 'palla', 'sfera', 'sfere', 'cilindro',
    'piramide', 'cono', 'corda', 'macchina', 'angolo', 'angoli', 'metà', 'lancetta', 'lancette', 'termometro', 'colonna', 'colonne', 'gradino', 'catena',
    'euro', 'perla', 'perle', 'bordo', 'marzo', 'segno', 'leggere', 'scrivere', 'disegnare', 'colorare', 'camminare', 'saltare', 'correre', 'sedersi',
    'mangiare', 'giocare', 'cantare', 'contare', 'dormire', 'bere', 'rosso', 'blu', 'verde', 'giallo', 'nero', 'bianco', 'rosa', 'viola', 'marrone',
    'grigio']),
  homographs: new Set(['sale', 'soli', 'ancora', 'pesca', 'riga', 'sette', 'ora', 'ore', 'tappo', 'mora', 'sega', 'punta', 'torta', 'fine', 'sera', 'spesa', 'rete', 'lira', 'tasto', ...lanes.homographs]),
  examples: lanes.examples,
  drawn: lanes.drawn,
};
