/** _it-world-k-famiglia.js: Italian pages of the unit «La mia famiglia e la mia storia» (itk-soc-famiglia), 5 anni. The form of an entry stands in _it-world-k-autunno.js. */
'use strict';
const K = require('./_it-world-k-kit.js'), Z = require('./_it-world-k-parti.js');
const { kies, klopt, alle, lijn, eigen, teken, add } = K, { gi } = Z, { LIST, p } = Z.libro();

/* ---------------------------------------------------------------- K-714 */
const FA = { nonna: ['una nonna e una bambina', 'x:gezin#oma1', 2], nonni: ['due nonni e un bambino', 'x:gezin#opaoma', 3], papa: ['un papà e una bambina', 'x:gezin#een1', 2], mamma3: ['una mamma e tre bambini', 'x:gezin#een3', 4], due1: ['mamma, papà e un bambino', 'x:gezin#twee1', 3], mamme: ['due mamme e una bambina', 'k:aidit', 3], groot: ['una nonna, due genitori e due bambini', 'x:gezin#groot', 5], cinque: ['due genitori e tre bambini', 'x:gezin#vijf', 5], case: ['una bambina con due case', 'i:duecase', 3], tanti: ['due nonni, un papà e tre bambini', 'i:tanti', 6] }, fa = (k) => FA[k].slice(0, 2);
p('K-714', 'famiglie', 'Tante famiglie, tutte famiglie',
  ['Ascolta. Quale famiglia è? Cerchiala.', 'Quante persone ci sono? Contale e tira una linea.', 'Ascolta: è vero? Cerchia il pollice. Poi disegna chi fa parte della tua famiglia.'],
  'Il bambino scopre che ci sono tante famiglie diverse, conta le persone e racconta con un disegno chi fa parte della sua.', 'Scopro che ci sono tante famiglie diverse.',
  {
    zonder: ['cuori'],
    weten: 'Una famiglia può essere grande o piccola, vivere in una casa o in due. Nessuna è «quella normale».', letop: 'Il bambino sceglie chi disegnare: anche una zia, un’amica o il gatto. Non chiedete mai «Chi manca?» e non fate domande sulla vita privata.',
    lv: [
      { zo: 'Leggete la frase due volte. Il bambino guarda le due famiglie, conta i grandi e i bambini e cerchia quella giusta.',
        b: [kies({ n: 4, k: 2, h: 690, picMax: 190, namen: false, free: true, bank: [['In questa famiglia ci sono una mamma e tre bambini.', 'mamma3', ['papa', 'cinque', 'nonna']], ['In questa famiglia ci sono una nonna e una bambina.', 'nonna', ['nonni', 'groot', 'mamma3']], ['In questa famiglia ci sono due nonni e un bambino.', 'nonni', ['nonna', 'tanti', 'papa']], ['In questa famiglia ci sono un papà e una bambina.', 'papa', ['due1', 'cinque', 'nonni']], ['In questa famiglia ci sono la mamma, il papà e un bambino.', 'due1', ['papa', 'cinque', 'mamma3']], ['La bambina ha due case: una con la mamma e una con il papà.', 'case', ['tanti', 'nonna', 'cinque']], ['In questa famiglia ci sono due mamme e una bambina.', 'mamme', ['papa', 'groot', 'nonni']], ['In questa famiglia ci sono due nonni, un papà e tre bambini.', 'tanti', ['nonni', 'due1', 'case']]].map(([say, r, x]) => ({ say, r: fa(r), x: x.map(fa) })) })], praat: 'Che cosa fa felice una famiglia?' },
      { zo: 'Dite prima chi vedete. Poi il bambino conta tutte le persone, grandi e piccole, e cerca lo stesso numero di punti.',
        b: [lijn({ n: 4, h: 690, picMax: 140, niet: (x, o) => x.n === o.n, paren: Object.keys(FA).map((k) => ({ l: fa(k), r: [`${FA[k][2]} punti`, 'i:puntini#' + FA[k][2]], n: FA[k][2], say: `Quante persone ci sono? ${K.cap(FA[k][0])}.` })) })], praat: 'Si può essere una famiglia anche in due? Sì!' },
      { zo: 'Leggete le frasi con calma e parlatene. Pollice in su: è vero. Pollice in giù: non è vero. Poi ogni bambino disegna chi vuole lui e lo racconta, se ha voglia.',
        b: [klopt({ n: 4, h: 440, bank: [{ t: 'Una famiglia può essere grande o piccola.', ok: true }, { t: 'In famiglia ci si aiuta.', ok: true }, { t: 'Un bambino può avere due case.', ok: true }, { t: 'Anche i nonni e gli zii fanno parte della famiglia.', ok: true }, { t: 'Ci si vuole bene anche se si abita lontano.', ok: true }, { t: 'Un bambino adottato è figlio dei suoi genitori.', ok: true }, { t: 'Tutte le famiglie hanno quattro persone.', ok: false, key: 'possono essere di più o di meno' }, { t: 'In una famiglia tutti hanno gli stessi capelli.', ok: false, key: 'possono essere diversi' }, { t: 'Tutte le famiglie mangiano la stessa cosa.', ok: false, key: 'ognuna ha le sue abitudini' }, { t: 'In famiglia non si litiga mai.', ok: false, key: 'capita, e poi si fa pace' }] }), teken({ h: 240 })], key: 'Ogni disegno è giusto.', praat: 'Che cosa fate insieme che ti piace tanto?' },
    ],
  });
LIST[LIST.length - 1].sensitive = true;

/* ---------------------------------------------------------------- K-978 */
const AB = [['compleanno', 'Oggi qualcuno compie gli anni.', ['il compleanno', 'i:fare#compleanno'], ['le candeline', 'i:candeline']], ['pasta', 'La domenica facciamo la pasta in casa.', ['fare la pasta', 'i:fare#pasta'], ['il mattarello', 'kitchen tools/rolling_pin']], ['storia', 'Prima di dormire ascoltiamo una storia.', ['la storia prima di dormire', 's:j-histoire'], ['il libro', 'classroom/book']], ['telefono', 'Chiamiamo la nonna che abita lontano: ci vediamo sullo schermo.', ['la videochiamata con la nonna', 'i:videochiamata'], ['il cellulare', 'o:au-tel']], ['bosco', 'Facciamo una lunga passeggiata nel bosco.', ['la passeggiata nel bosco', 'x:turskog'], ['gli scarponi', 'i:scarponi']], ['te', 'Quando arriva un ospite, prepariamo il tè alla menta.', ['il tè alla menta', 'i:fare#te'], ['la teiera', 'i:teiera']], ['nonni', 'Oggi pranziamo dai nonni.', ['il pranzo dai nonni', 'i:fare#pranzo'], ['i piatti', 'o:couvert']], ['musica', 'Quando siamo insieme, suoniamo.', ['suonare insieme', 's:lien-musique'], ['il tamburo', 'music/drum']]];
const VX = { compleanno: 'nonni', nonni: 'compleanno' };
p('K-978', 'tradizioni', 'In casa nostra facciamo così: le tradizioni di famiglia',
  ['Un bambino racconta. Cerchia la figura giusta.', 'Che cosa serve? Tira una linea.', 'Che cosa ti piacerebbe fare? Colora il cerchio. Poi disegna una cosa che ti piace fare con la tua famiglia.'],
  'Il bambino ascolta le abitudini di famiglie diverse, le riconosce nelle figure e racconta con «Da noi…» una cosa che gli piace.', 'Racconto le abitudini di casa con «Da noi…».',
  {
    weten: 'Le abitudini cambiano da una casa all’altra: nessuna è di tutti e nessuna è migliore.', letop: 'Il bambino racconta solo quello che vuole. Se non ha voglia di parlare di casa, disegna una cosa che si fa a scuola.',
    lv: [
      { zo: 'Leggete che cosa racconta il bambino. Il bambino della sezione cerca la figura e la cerchia.',
        b: [kies({ n: 4, h: 690, picMax: 176, free: true, bank: AB.map(([k, say, r], i) => ({ g: k, say: `«${say}»`, r, x: AB.filter((q) => q[0] !== k && q[0] !== VX[k]).map((q) => q[2]).filter((_, j) => (i + j) % 2 === 0) })) })], praat: 'Che cosa facciamo ogni giorno nella nostra sezione?' },
      { zo: 'Guardate che cosa fa la famiglia a sinistra. Il bambino cerca a destra la cosa che serve e tira una linea.',
        b: [lijn({ n: 5, h: 690, picMax: 118, noem: true, paren: AB.map(([, , l, r]) => ({ l, r })) })], praat: 'Che cosa usa la tua famiglia nei giorni di festa?' },
      { zo: 'Nella riga in alto il bambino colora il cerchio sotto quello che vorrebbe provare. Poi disegna una cosa che gli piace fare e la racconta: «Da noi…».',
        b: [(env) => eigen({ rijen: [{ lead: 'o:coeur', say: 'Che cosa ti piacerebbe fare?', o: [0, 1, 3, 6].map((j) => AB[(gi(env) + j) % 8][2]) }], n: 1, k: 4, h: 230, leadW: 90 })(env), teken({ h: 450 })], key: 'Tutte le risposte sono giuste.', praat: 'Che cosa di nuovo ha raccontato il tuo amico?' },
    ],
  });

/* ---------------------------------------------------------------- K-716 */
const ON = [[['il lavatoio', 'su/it-lavatoio'], ['la lavatrice', 'around the house/washing_machine'], 'per lavare i vestiti'], [['il lume a petrolio', 'su/lume-petrolio'], ['la lampadina', 'su/lampadina'], 'per fare luce'], [['il carretto con il cavallo', 'o:av-charrette'], ['l’automobile', 'vehicles/car'], 'per andare in un altro paese'], [['il telefono con la rotella', 'o:av-tel'], ['il cellulare', 'o:au-tel'], 'per telefonare'], [['la lettera', 'i:lettera'], ['il messaggio', 'i:messaggio'], 'per scrivere a un amico lontano'], [['la stufa a legna', 'su/stufa-legna'], ['il termosifone', 'o:au-radiateur'], 'per scaldare la stanza'], [['la cucina a legna', 'w:vedspis'], ['i fornelli elettrici', 'k:liesi'], 'per cucinare']];
add({ uCuc: ['il cucchiaio', 'kitchen tools/spoon'], uCorda: ['la corda per saltare', 'su/corda-saltare'], uScopa: ['la scopa', 'around the house/broom'], uAgo: ['le forbici', 'classroom/scissors'], uPalla: ['la palla', 'toys/ball'], uBiglie: ['le biglie', 'su/br-bolas-de-gude'], uTv: ['il televisore', 'o:fil#tele'], uAsp: ['l’aspirapolvere', 'around the house/vacuum_cleaner'], uTab: ['il tablet', 'o:tablette'], uLavast: ['la lavastoviglie', 'around the house/dishwasher'], uFrigo: ['il frigorifero', 'around the house/refrigerator'], uMicro: ['il forno a microonde', 'around the house/microwave'], uCell: ['il cellulare', 'o:au-tel'] });
p('K-716', 'unavolta', 'Una volta e oggi: come vivevano i bisnonni',
  ['Quale si usava una volta? Cerchialo.', 'Che cosa usiamo oggi al suo posto? Tira una linea.', 'Che cosa è rimasto quasi uguale? Cerchia tre figure. Poi disegna una cosa di una volta.'],
  'Il bambino confronta gli oggetti di una volta con quelli di oggi, dice a che cosa servono e scopre che cosa è rimasto quasi uguale.', 'Confronto le cose di una volta con quelle di oggi.',
  {
    weten: '«Una volta» qui vuol dire: quando i bisnonni erano bambini. In alcune case la lettera, la stufa a legna e la cucina a legna si usano ancora.', letop: 'Invitate un nonno, una nonna o una persona anziana del paese a raccontare. Così può partecipare anche chi non ha i nonni vicini.',
    lv: [
      { zo: 'Dite i nomi delle due cose. Servono tutte e due alla stessa cosa. Quale usavano i bisnonni da bambini? Il bambino la cerchia.',
        b: [kies({ n: 4, k: 2, h: 690, picMax: 150, bank: ON.map(([a, b, w]) => ({ say: `Servono ${w}. Quale si usava una volta?`, r: a, x: [b] })) })], praat: 'Quale di queste cose di una volta hai già visto? Dove?' },
      { zo: 'Leggete il nome della cosa di una volta e a che cosa serviva. Il bambino cerca a destra che cosa si usa oggi.',
        b: [lijn({ n: 5, h: 690, picMax: 118, noem: true, paren: ON.map(([l, r, w]) => ({ l, r, say: `${K.cap(l[0])}: serviva ${w}.` })) })], praat: 'Che cosa era più faticoso una volta?' },
      { zo: 'Dite i nomi delle sei figure. Quali tre cose c’erano già quando i bisnonni erano bambini e oggi sono quasi uguali? Il bambino le cerchia. Poi chiede a un nonno o a una persona anziana e disegna una cosa di una volta.',
        b: [alle({ need: 3, n: 6, cols: 3, h: 440, picMax: 160, say: 'Quali tre cose c’erano già una volta e sono quasi uguali?', ja: ['uCuc', 'uCorda', 'uScopa', 'uAgo', 'uPalla', 'uBiglie'], nee: ['uTv', 'uAsp', 'uTab', 'uLavast', 'uMicro', 'uCell'] }), teken({ h: 240 })], key: 'Il disegno mostra una cosa di una volta raccontata da una persona anziana.', praat: 'A che cosa giocavano i bambini senza televisore?' },
    ],
  });
module.exports = LIST;
