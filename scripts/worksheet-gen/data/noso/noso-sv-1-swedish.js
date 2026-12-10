/**
 * Batch NOSO-1 (2026-12-09): the Swedish texts of the seven English types made Swedish for the Swedish NO/SO year
 * (types/_shared/noso-sv-1.js swedify). Each English text a page can print -> the Swedish a lågstadielärare writes
 * (du-form, short). A page text missing here makes the Swedish page refuse, never print English.
 * Titles and instructions live in i18n/strings.sv.json and level-instructions.json.
 * The picture changes the German pages made are made for the Swedish ones too: a Swedish school has a kapprum with
 * hooks, not American lockers (K-712), and no yellow school bus or lunch pail (G1-658).
 */
'use strict';
const GER = require('../sach/su-de-1-german.js').GERMAN;
const DK = require('../../types/_shared/dk-kinder.js');
const SK = require('../social/dk-social-k.js');
const G3 = require('../science/dk-g3.js');

const SWEDISH = {
  'K-712': { html: GER['K-712'].html, labels: {
    or: 'eller',
    'one more class rule': 'en klassregel till',
  } },
  'K-713': { labels: {
    'me helping a friend': 'Så hjälper jag en kompis.',
  } },
  // K-716: with two pairs the right column runs straight across half the time, and a straight row gives the answer by
  // place (review). The Swedish page deals THREE pairs at level 1 (three of the four, at random), so the right column is
  // a derangement as at levels 2-3: no row is ever straight across.
  'K-716': {
    swap() {
      const mode = DK.MODES['sk-then-now'];
      DK.MODES['sk-then-now'] = function swedishThenNow(d, rng, ctx) {
        if (d.n !== 2) return mode.call(this, d, rng, ctx);
        const pool = SK.THEN_NOW; SK.THEN_NOW = rng.sample(pool, 3);
        try { return mode.call(this, { ...d, n: 3 }, rng, ctx); } finally { SK.THEN_NOW = pool; }
      };
      return () => { DK.MODES['sk-then-now'] = mode; };
    },
    labels: {
    'long ago': 'förr',
    today: 'i dag',
    'a toy a grown-up at home played with long ago': 'En leksak som någon i min familj lekte med förr.',
  } },
  'K-726': {
    textChecks: [{ drop: /the tie rule is not/, selector: '[data-sk-tie]', sv: 'Får två böcker lika många röster röstar vi igen om de två.' }],
    labels: {
      'My vote: circle one book.': 'Min röst: Ringa in en bok.',
      'Our votes: color one box for each vote.': 'Våra röster: Färglägg en ruta för varje röst.',
      'The book with the most votes wins. Color the star by the book that won.': 'Boken med flest röster vinner. Färglägg stjärnan vid den boken.',
      'If two books tie for the most votes, we vote again on just those two.': 'Får två böcker lika många röster röstar vi igen om de två.',
      'Did my book win?': 'Vann min bok?',
      yes: 'ja',
      no: 'nej',
      'We all read the book that won.': 'Vi läser alla boken som vann.',
      'a new vote: choice 1': 'Ny omröstning: förslag 1',
      'choice 2': 'förslag 2',
    } },
  'G1-658': {
    swap: GER['G1-658'].swap,
    labels: {
      'long ago': 'förr',
      today: 'i dag',
      'a game on a tablet': 'ett spel på en surfplatta',
      'a computer': 'en dator',
      'a big school': 'en stor skola',
      'a one-room school': 'en skola med bara ett klassrum',
      'a hoop and stick': 'ett tunnband och en pinne',
      'a pen you dip in ink': 'en penna som man doppar i bläck',
      'A child said:': 'Ett barn säger:',
      '“We watch a video in class.”': '”Vi tittar på en film i klassen.”',
      '“I type on a computer at school.”': '”Jag skriver på en dator i skolan.”',
      '“I write on a small slate.”': '”Jag skriver på en liten griffeltavla.”',
      '“I play a game on a tablet.”': '”Jag spelar ett spel på en surfplatta.”',
      '“I dip my pen in ink.”': '”Jag doppar min penna i bläck.”',
      '“Big and little children learn in one room.”': '”Stora och små barn lär sig i samma rum.”',
      '“In winter the teacher lights the stove in our classroom.”': '”På vintern eldar läraren i kaminen i vårt klassrum.”',
      '“We print our pictures on a printer.”': '”Vi skriver ut våra teckningar på skrivaren.”',
      'I would like to go to school': 'Jag skulle vilja gå i skolan',
      because: 'för att',
      'writing lines': 'skrivrader',
    },
  },
  'G2-595': { labels: {
    'Use ice cubes of the same size. Put them all out at the same time.': 'Ta lika stora isbitar. Lägg ut alla samtidigt.',
    'Color the ice that is still left in each box.': 'Färglägg isen som finns kvar i varje ruta.',
    // January: no sun in a Swedish classroom; the warm place is the window
    'in the sun': 'vid fönstret',
    'in the shade': 'i skuggan',
    start: 'start',
    '10 minutes': '10 minuter',
    '20 minutes': '20 minuter',
    '30 minutes': '30 minuter',
    'melted fastest:': 'smälte först:',
    'melted slowest:': 'smälte sist:',
    'The tray and the mitten sit in the shade, next to the shade cube.': 'Plåten och vanten ligger i skuggan, bredvid isbiten i skuggan.',
    'in a mitten': 'i en vante',
    '(in the shade)': '(i skuggan)',
    'on a metal tray': 'på en plåt',
    'The warmest place was': 'Den varmaste platsen var',
    '. I know because': '. Det vet jag eftersom',
    'writing lines': 'skrivrader',
  } },
  // G3-610: the Swedish year design (åk 1) has THREE steps, not the American five with an I-message: the Swedish build
  // deals the three (the English bank is restored at once)
  'G3-610': {
    swap() {
      const steps = G3.CONFLICT_STEPS;
      G3.CONFLICT_STEPS = ['Stop and calm down.', 'Say how you feel.', 'Find a solution together.'];
      return () => { G3.CONFLICT_STEPS = steps; };
    },
    // the cut cards (the steps and the sort) in 16 px (the steps) and 15 px (the sort) (native review: the English 12-13 px is too small for åk 1),
    // each card (and the step boxes it is glued in) a little taller so three lines fit
    // (the step cards taller, the sort cards wider: the level-3 sort bins have no room for taller cards)
    html: (h) => h.replace(/(<div class="dk-cut"[^>]*data-g2-card="step\d"[^>]*height:)60px;("><span class="g1-small"[^>]*font-size:)13px;line-height:16px/g, (m, a, b) => `${a}72px;${b}16px;line-height:18px`)
      .replace(/(data-g2-bin="step-\d" style="flex-shrink:0;width:124px;height:)68px/g, (m, a) => `${a}80px`)
      .replace(/(<div class="dk-cut"[^>]*data-g2-card="(?!step)[^"]*"[^>]*width:)140px;(height:60px;"><span class="g1-small"[^>]*width:)124px;font-size:12px;line-height:15px/g, (m, a, b) => `${a}160px;${b}146px;font-size:15px;line-height:17px`),
    labels: {
    'The steps on our talk-it-out mat:': 'Stegen när vi löser en konflikt:',
    'Stop and calm down.': 'Stanna och lugna dig.',
    'Say how you feel.': 'Säg hur du känner.',
    'Find a solution together.': 'Hitta en lösning tillsammans.',
    'My turn!': 'Min tur!',
    'Two friends both want the same swing at recess.': 'Två kompisar vill ha samma gunga på rasten.',
    'Circle every fair solution:': 'Ringa in alla rättvisa lösningar:',
    'play together': 'leka tillsammans',
    'grab it first': 'springa och ta gungan före den andra',
    'say something mean': 'säga något elakt',
    'take turns': 'turas om',
    'use a timer and switch': 'ta tid och byta',
    'tell them to go away': 'säga åt den andra att gå',
    'Draw the two friends after they work it out.': 'Rita de två kompisarna när de har löst det.',
    'Glue the steps in order, 1 to 5.': 'Klistra stegen i rätt ordning, 1 till 3.',
    '✂ cut out': '✂ klipp ut',
    'I feel': 'Jag känner mig',
    when: 'när',
    'We could': 'Vi kan',
    'Draw your solution.': 'Rita er lösning.',
    'writing lines': 'skrivrader',
    'We can work it out': 'Det kan vi lösa själva',
    'Get a grown-up right away': 'Hämta en vuxen direkt',
    'We both want the same swing.': 'Vi vill båda ha samma gunga.',
    'My friend keeps changing the rules of the game.': 'Kompisen ändrar reglerna hela tiden.',
    'Someone says they will hurt someone.': 'Någon hotar att göra illa någon.',
    'Someone got hurt.': 'Någon har gjort sig illa.',
    'Someone is hitting or pushing.': 'Någon slår eller knuffar.',
    'We cannot agree on which game to play.': 'Vi vill leka olika lekar.',
    'When I coached a pair, I helped them': 'Jag hjälpte två kompisar att',
  } },
};
module.exports = { SWEDISH };
