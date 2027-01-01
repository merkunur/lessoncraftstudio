/**
 * it.units-lit-1a-checks.js (it-units-lit-k1, 2026-12-31): the cards of the checks of the first four units of italiano, classe prima: le vocali; parlare e ascoltare; M, L, S, N; le rime. Weeks 1 to 6 of the year.
 * A child reads and writes only the letters taught so far: in the first check A E I O U, in the third also M L S N (and È, IL, UN, NON, LA). A question never prints the word whose letter, syllable or rhyme it asks for: the picture
 * stands there, the insegnante reads and says the names. The later units of the class have their own file (it-units-lit-1b).
 */
'use strict';
const engine = require('./_unit-checks-engine.js'), F = require('./_it-units-lit-k-checks-figs.js'), { E, W } = engine.H;
const nm = (w) => w.replace(/_/g, ' '), o = (w) => ({ h: () => F.pic(w), c: nm(w) });
const V = (q, ws, fig, more) => ({ q, fig, o: ws.split(' ').map(o), ...more });
const fig = (w, px = 58) => () => F.lead(w, px);
const H = {'ape': 'Fa il miele.', 'orso': 'Dorme tutto l’inverno.', 'elefante': 'Ha la proboscide.', 'uva': 'Si mangia a chicchi.', 'imbuto': 'Serve per riempire la bottiglia.', 'anello': 'Si porta al dito.', 'elicottero': 'Vola e resta fermo in aria.', 'orologio': 'Ha le lancette.', 'ombrello': 'Si apre quando piove.', 'igloo': 'È una casa di ghiaccio.', 'albero': 'Ha il tronco e i rami.', 'ananas': 'È un frutto con il ciuffo.', 'uova': 'Le fa la gallina.', 'occhiali': 'Aiutano a vedere bene.', 'luna': 'Si vede di notte.', 'mano': 'Ha cinque dita.', 'sole': 'Scalda la terra.', 'naso': 'Sente gli odori.', 'limone': 'È giallo e aspro.', 'mela': 'È un frutto.', 'nuvola': 'Porta la pioggia.', 'moto': 'Ha due ruote e il motore.', 'sedia': 'Ha quattro gambe.', 'lumaca': 'Va piano piano.', 'pane': 'Lo fa il fornaio.', 'tartaruga': 'Nasconde la testa.', 'telefono': 'Squilla e rispondiamo.', 'gelato': 'Si scioglie al sole.'};
const vocale = (w, r, ...x) => W(H[w] + ' Con quale vocale comincia?', { fig: fig(w), who: w }, r, ...x), sill = (w, r, ...x) => W(H[w] + ' Con quale sillaba comincia?', { fig: fig(w), who: w }, r, ...x);
const scrivi = (q, w, r) => E(H[w] + ' ' + q, '', r, '', { fig: fig(w), who: w });
const leggi = (word, ws) => V('Leggi la parola. Quale figura è?', ws, undefined, { s: word, big: 1 });
const manca = (s, w, r, ...x) => W('Guarda la figura e leggi. Quale parola manca?', { s, big: 1, fig: fig(w) }, r, ...x);
const rima = (w, ws) => V('Quale fa rima con la figura nel riquadro?', ws, fig(w), { who: w });
/** the counts are drawn (a printed 2, 3, 4 would be read as the card's size and the program refuses two boxes alike) */
const batti = (w, n) => ({ q: H[w] + ' Quante sillabe senti?', fig: fig(w), who: w, fast: 1, right: n + ' battiti', o: [2, 3, 4].map((k) => ({ h: () => F.dots(k), c: k + ' battiti' })) });

const units = {
  'it1-ita-vocali': {
    'K-571': ['Di’ il nome della figura. Cerchia la sua prima vocale.', vocale('ape', 'A', 'O', 'E'), vocale('orso', 'O', 'U', 'A'), vocale('elefante', 'E', 'I', 'A'), vocale('uva', 'U', 'A', 'I'), vocale('imbuto', 'I', 'U', 'E'), vocale('anello', 'A', 'E', 'O'), vocale('elicottero', 'E', 'I', 'O'), vocale('orologio', 'O', 'A', 'U')],
    'K-257': ['Di’ il nome della figura. Scrivi la sua prima vocale.', scrivi('Quale vocale senti all’inizio?', 'ombrello', 'O'), scrivi('Quale vocale senti all’inizio?', 'igloo', 'I'), scrivi('Quale vocale senti all’inizio?', 'albero', 'A'), scrivi('Quale vocale senti all’inizio?', 'ananas', 'A'), scrivi('Quale vocale senti all’inizio?', 'uova', 'U'), scrivi('Quale vocale senti all’inizio?', 'occhiali', 'O')] },
  'it1-ita-parlare': {
    'G1-738': ['Ascolta tutta la consegna fino in fondo, poi cerchia.', V('Cerchia l’animale che non vola.', 'gatto farfalla ape'), V('Cerchia un frutto, ma non la mela.', 'pera mela pane'), V('Non cerchiare la palla e nemmeno il libro.', 'cubo palla libro'),
      V('Cerchia l’animale che non ha zampe.', 'pesce gallina cane'), V('Non cerchiare la luna e nemmeno la stella.', 'sole luna stella'), V('Cerchia un mezzo che va su strada, ma non l’autobus.', 'moto autobus barca')],
    'G1-733': ['Ascolta che cosa racconta il libro e rispondi. Cerchia la figura.', V('La gattina Mina cade nello stagno. Una rana le insegna a nuotare. Chi aiuta Mina?', 'rana gallina riccio'), V('Il gufo ha paura del buio. La lumaca gli regala una lanterna. Che cosa riceve il gufo?', 'lanterna libro cuscino'),
      V('L’orso vuole il miele. Le api lo mandano via e lui scappa. Chi manda via l’orso?', 'ape lupo volpe'), V('Il re perde la corona. La ritrova in un nido, sull’albero. Dov’era la corona?', 'nido letto pozzo')] },
  'it1-ita-m-l-s-n': {
    'G1-683': ['Di’ il nome della figura. Cerchia la sua prima sillaba.', sill('luna', 'LU', 'LA', 'NU'), sill('mano', 'MA', 'NA', 'MO'), sill('sole', 'SO', 'SE', 'LO'), sill('naso', 'NA', 'MA', 'NO'), sill('limone', 'LI', 'LE', 'SI'), sill('mela', 'ME', 'MA', 'LE')],
    'G1-713': ['Leggi piano, suono dopo suono. Cerchia la figura giusta.', leggi('LANA', 'lana luna rana'), leggi('SALE', 'sale sole scala'), leggi('MELONE', 'melone mela limone'), leggi('LEONE', 'leone limone luna'), leggi('MANO', 'mano mela naso'), leggi('ISOLA', 'isola sole ape')],
    'G1-712': ['Guarda, leggi e cerchia la parola che manca.', manca('… È UN LIMONE.', 'mela', 'NON', 'IL', 'LA'), manca('… SOLE', 'sole', 'IL', 'LA', 'È'), manca('… LUNA', 'luna', 'LA', 'È', 'IL'), manca('… È UN LEONE.', 'nave', 'NON', 'LA', 'IL')],
    'G1-716': ['Di’ il nome della figura. Scrivi la sua prima sillaba.', scrivi('Quale sillaba senti all’inizio?', 'nuvola', 'NU'), scrivi('Quale sillaba senti all’inizio?', 'moto', 'MO'), scrivi('Quale sillaba senti all’inizio?', 'sedia', 'SE'), scrivi('Quale sillaba senti all’inizio?', 'lumaca', 'LU')] },
  'it1-ita-rime': {
    'G1-309': ['Di’ i nomi delle figure. Cerchia quella che fa rima.', rima('rana', 'lana gelato tenda'), rima('leone', 'pallone tigre nido'), rima('cuscino', 'pulcino letto uva'), rima('chiave', 'nave porta pera'), rima('castello', 'martello re foglia'), rima('farfalla', 'palla fiore ape')],
    'G1-003': ['Ascolta tutto l’indovinello, poi cerchia.', V('Ha la coda, ma non è un animale: vola nel vento. Che cos’è?', 'aquilone gatto foglia'), V('Ha le corde, ma non è una barca: suona. Che cos’è?', 'chitarra barca tamburo'),
      V('Ha i denti, ma non è un animale: taglia il legno. Che cos’è?', 'sega squalo martello'), V('Ha le ali, ma non ha le piume. Che cos’è?', 'aereo rondine moto')],
    'G1-313': ['Batti le mani, una volta per sillaba. Cerchia i puntini giusti.', batti('pane', 2), batti('tartaruga', 4), batti('lumaca', 3), batti('telefono', 4), batti('gelato', 3), batti('luna', 2)] },
};
/** the last part of every check: the alunno speaks, reads or writes while the insegnante watches */
const write = {
  'G1-964': [['vocali-a', 'Scrivi una riga di A, E, O. L’insegnante guarda come siedi e come tieni la matita.'], ['vocali-b', 'Scrivi una riga di I, U, A. L’insegnante guarda come siedi e come tieni la matita.']],
  'G1-737': [['oggetto-astuccio', 'Scegli una cosa del tuo astuccio, mostrala e racconta.'], ['oggetto-aula', 'Scegli una cosa dell’aula, mostrala e racconta.']],
  'K-628': [['libretto-letto', 'Leggi ad alta voce due pagine di un libretto che conosci.'], ['libretto-nuovo', 'Leggi ad alta voce due pagine di un libretto della classe.']],
  'G1-736': [['filastrocca-classe', 'Recita la filastrocca della pioggia.'], ['conta', 'Recita una conta e batti le mani a ogni sillaba.']],
};
module.exports = engine({ loc: 'it', name: 'units-lit-1a', units, year: {}, write });
