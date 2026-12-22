/**
 * no-lit-1-bokstaver.js: what the letter lessons of Norwegian 1. trinn print besides single words (Batch no-lit-1, 2026-12-22).
 *   NOKKEL   the key picture of a letter (the sound is IN the word: «å som i båt»)
 *   SETNING  one sentence per picture, readable at the steg of its lesson: letters taught, hjerteord of the steg before or with it
 *   VIT      what a teacher needs to know about the sounds of a lesson
 *   U_O      words with a written u that is said like the o in sol: never a sound or a dictation item
 *   NAVN     Norwegian letter names
 */
'use strict';
module.exports = {
  NOKKEL: { s: 'sol', o: 'ost', l: 'lampe', i: 'is', e: 'esel', r: 'rev', m: 'mus', a: 'ape', t: 'telt', n: 'nese', 'å': 'båt', v: 'vott', b: 'bil', u: 'ulv', f: 'fisk', k: 'kake', d: 'dør', g: 'gris', 'ø': 'øre', h: 'hus', j: 'jente', p: 'pære', y: 'fly', 'æ': 'pære', ei: 'geit', 'øy': 'øye', au: 'sau', ng: 'ring', nk: 'benk' },
  NAVN: { c: 'se', q: 'ku', w: 'dobbelt-ve', x: 'eks', z: 'sett' },
  U_O: ['bukse', 'tunge', 'dukke', 'ung', 'unge', 'dunk', 'mugge'],
  LIKT: [['hest', 'esel'], ['høne', 'hane'], ['katt', 'tiger'], ['due', 'måke'], ['lue', 'hatt'], ['tre', 'skog'], ['sau', 'lam'], ['brev', 'papir'], ['kopp', 'glass'], ['sekk', 'ryggsekk'], ['hus', 'hytte'], ['penn', 'blyant'], ['vott', 'hanske'], ['rose', 'blomst'], ['gutt', 'jente'], ['rein', 'elg'], ['sol', 'måne'], ['mygg', 'bie'], ['tog', 'bil'], ['bil', 'buss'], ['ku', 'kalv'], ['fugl', 'due'], ['pære', 'eple']],
  SETNING: {
    2: [['Jeg ser en sel.', 'sel'], ['Jeg ser en rose.', 'rose'], ['Siri ser is.', 'is'], ['Emil ser en sol.', 'sol'], ['Mor ser en rose.', 'rose'], ['Siri ser en sel.', 'sel'], ['Jeg ser is.', 'is'], ['Siri ser en sol.', 'sol']],
    3: [['Nina ser et tre.', 'tre'], ['Mor tar en melon.', 'melon'], ['Det er en stol.', 'stol'], ['Emil ser et telt.', 'telt'], ['Jeg ser en lama.', 'lama'], ['Nora tar en ost.', 'ost'], ['Siri ser et esel.', 'esel'], ['Det er en sitron.', 'sitron'], ['Ali tar en tomat.', 'tomat'], ['Det er en nese.', 'nese']],
    4: [['Bo ser en båt.', 'båt'], ['Vera ser en rev.', 'rev'], ['Her er en bil.', 'bil'], ['Mor tar en banan.', 'banan'], ['Det er et brev.', 'brev'], ['Nina ser en måne.', 'måne'], ['Her er et bål.', 'bål'], ['Tobias ser en larve.', 'larve'], ['Her er en bever.', 'bever'], ['Nora ser en bie.', 'bie']],
    5: [['Fatima har en kanin.', 'kanin'], ['Karim tar en fisk.', 'fisk'], ['Nina har en lue.', 'lue'], ['Her er en sko.', 'sko'], ['Jeg ser en ku.', 'ku'], ['Far leser en bok.', 'bok'], ['Mor baker en kake.', 'kake'], ['Her er en mus.', 'mus'], ['Ulven er ute.', 'ulv'], ['Vi ser en måke.', 'måke'], ['Nora har en krone.', 'krone']],
    6: [['Ada har en drage.', 'drage'], ['Adam ser en gris.', 'gris'], ['Hun har en gulrot.', 'gulrot'], ['Det er en dør.', 'dør'], ['Han ser en løve.', 'løve'], ['Ida har en gave.', 'gave'], ['Frida ser en tiger.', 'tiger'], ['Vi ser en ugle.', 'ugle'], ['Han tar en løk.', 'løk'], ['Hun ser en delfin.', 'delfin']],
    7: [['Jonas har en hest.', 'hest'], ['Han er i et hus.', 'hus'], ['Pia vil ha et eple.', 'eple'], ['Hun kan se en hane.', 'hane'], ['Det er en bjørn.', 'bjørn'], ['Filip har en hamster.', 'hamster'], ['Høna er i hagen.', 'høne'], ['Pia har en lampe.', 'lampe'], ['Far tar en potet.', 'potet'], ['Min pute er fin.', 'pute'], ['Hun har en spade.', 'spade']],
    8: [['De ser et fly.', 'fly'], ['Her er en pære.', 'pære'], ['Hvor er min blyant?', 'blyant'], ['Der er en gryte.', 'gryte'], ['Ylva vil ha en pære.', 'pære'], ['Lydia har en blyant.', 'blyant'], ['De har en lykt.', 'lykt'], ['Vi ser et fly.', 'fly'], ['Der er en fjær.', 'fjær'], ['Ylva tar et blåbær.', 'blåbær']],
    10: [['Sauen spiser gress.', 'sau'], ['Jeg ser et bein.', 'bein'], ['Mauren er liten.', 'maur'], ['Eirik har et tau.', 'tau'], ['Haien svømmer fort.', 'hai'], ['Heidi ser et reir.', 'reir'], ['Her er et øye.', 'øye'], ['Reinen er ute i snøen.', 'rein'], ['Laila har en fløyte.', 'fløyte'], ['Vi ror til en øy.', 'øy']],
    11: [['Ella har en ballong.', 'ballong'], ['Vi sitter på en benk.', 'benk'], ['Slangen er lang.', 'slange'], ['Ringen er blank.', 'ring'], ['Jeg ligger i en seng.', 'seng'], ['Vi finner en kongle.', 'kongle'], ['Her er en finger.', 'finger'], ['En pingvin kan svømme.', 'pingvin'], ['Emma fikk en ring.', 'ring'], ['Det er en slange!', 'slange']],
  },
  VIT: {
    1: ['Hold lyden: sss, lll. Si lyden, ikke navnet på bokstaven.', 'O-lyden er den i sol og ost.', 'Mange sier sol med tykk l. Det er riktig, og lyden skrives med l.'],
    2: ['E-lyden er den i esel. I er og her høres e ut som æ; derfor er er et hjerteord.', 'Rulle-r og skarre-r er like riktige.'],
    3: ['T og n lages på samme sted i munnen: t er kort, n kan holdes.'],
    4: ['Å-lyden er den i båt. Ord som tog og sove har å-lyd, men skrives med o; de er ikke med her.'],
    5: ['U-lyden er den i mus. K sier k her; ord som kino kommer på 2. trinn.'],
    6: ['D og g høres i alle ordene på arket. Ord med stum d, som hund og rød, kommer på 2. trinn.'],
    7: ['H er bare luft. P er et lite smell med leppene, uten stemme. Hold hånda foran munnen og kjenn. J finnes i ord som skrives med j; hj og gj kommer på 2. trinn.'],
    8: ['Y og i ligner: ved y er leppene runde. Æ er en egen bokstav, og vi hører den i pære.'],
    10: ['Ei, øy og au er to vokaler som glir sammen til én lyd. Skriv dem i samme rute.', 'I dialekter kan ordene høres annerledes ut, for eksempel bein og ben. Si ordet slik det skrives når dere arbeider med arket.'],
    11: ['Ng er én lyd, den siste i ring. Nk er samme lyd med k etter.', 'Skriv ng i samme rute, og nk i samme rute.'],
  },
};
