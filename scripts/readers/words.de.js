'use strict';
/**
 * The German word list of the readers (Daily Teaching System, Part 8.4): the words an Erstlesebuch may use. Each word
 * is parsed BY RULE from the scope (gate.de.js) and recorded with its stage in lexicon.de.json; a reviewer reads that
 * file once. Nouns are written with their capital (the companion page and the warm-up print them so). Every form a book
 * prints is listed as it stands (malt, male, malen): German inflects, so no ending is added by the gate.
 *
 * Klasse 1 words only: no Dehnungs-h or silent h (Kuh, sehen), no doubled vowel (Tee, Boot), no chs (Fuchs). The words
 * are grouped by the stage at which they become readable (scope.de.js); a group may hold earlier words a book needs.
 *
 * NAMES are the children and animals of the series (one character each across the books: Lea and Leo are siblings,
 * Lena and Tim are friends, Mio is Opa's cat). RARE / CARE: words a book prints only when it allows them.
 */
const WORDS = [
  // stage 1-2: m a l i
  'Mama', 'Lama', 'lila', 'im', 'mal', 'am',
  // stage 3: o s
  'Oma', 'so', 'also', 'los', 'Limo', 'Salami',
  // stage 4: e r
  'Rose', 'rosa', 'Esel', 'Sessel', 'Messer', 'Rolle', 'er', 'es', 'alle', 'Ella',
  // stage 5: u n
  'male', 'malen', 'Nase', 'Rasen', 'Rosen', 'Nuss', 'Sonne', 'Mann', 'Name', 'nur', 'nun', 'uns', 'an', 'in', 'um',
  'rennen', 'rollen', 'lesen', 'Melone', 'Rosine', 'Insel', 'unser', 'einen',
  // stage 6: t ei
  'isst', 'ein', 'eine', 'Eis', 'Ei', 'Eimer', 'Seil', 'nett', 'Tante', 'Tomate', 'Tor', 'Ente', 'rennt', 'malt',
  'Teil', 'Seite', 'Leiter', 'mein', 'meine', 'sein', 'nein', 'allein', 'Note', 'Mutter', 'Motor', 'rot', 'Ast',
  'Nest', 'Turm', 'Tasse', 'rein', 'mit', 'ist', 'Tisch', 'Tinte', 'Laterne', 'leise', 'Reise', 'Meise', 'Ameise',
  // stage 7: f h
  'Hase', 'Hose', 'Hut', 'Ofen', 'Affe', 'Hof', 'Film', 'fast', 'fein', 'fern', 'Hammer', 'Himmel', 'Heft',
  'hat', 'Hals', 'heiß', 'heute', 'Hasen', 'helfen', 'hilft', 'Faden',
  // stage 8: w d
  'Wind', 'wild', 'wo', 'Wasser', 'Hund', 'Hand', 'Wald', 'Dose', 'Dino', 'Rad', 'Ende', 'den', 'dem', 'wer', 'will',
  'was', 'Wolle', 'Wolf', 'Feder', 'Wurm', 'warm', 'Delfin', 'Omas', 'Wolke', 'du', 'da', 'dann', 'Wal', 'Wiese',
  'wir', 'Nadel', 'Drache', 'oder', 'wann', 'Weide', 'Weste', 'und', 'der', 'das', 'feiner', 'ins',
  // stage 9: au p
  'Opa', 'Papa', 'Haus', 'Maus', 'Auto', 'Autos', 'Raupe', 'Pause', 'Pinsel', 'Puppe', 'Pappe', 'Tulpe', 'laut',
  'Traum', 'auf', 'aus', 'Ampel', 'Paket', 'Pilot', 'Pirat', 'Pudel', 'Laus', 'raus', 'rauf', 'Lupe', 'Suppe',
  // stage 10: k b
  'baut', 'bauen', 'Kater', 'Kino', 'Kamel', 'Ball', 'Bus', 'Banane', 'Bananen', 'Baum', 'bunt', 'Brot', 'Kakao',
  'Torte', 'Kasse', 'kalt', 'Kiste', 'Bauer', 'Kanu', 'Bett', 'Brille', 'Blume', 'Keks', 'Kekse', 'kann', 'Kopf',
  'bellen', 'Boden', 'Bambus', 'Berg', 'Bild', 'Biber', 'Kerze', 'klein', 'Koffer', 'Kuss', 'Kuli', 'Krone',
  // stage 11-12 (sch g ch z): needed by the picture readers of levels B and C
  'sagt', 'gelb', 'esse', 'Apfel', 'Birne', 'Banane', 'schwimmen', 'Schirm', 'regnet', 'Tag', 'ganzen', 'patsche', 'habe', 'Hunger', 'gut', 'schnell',
  // stage 13: ä ö ü
  'Blätter',
];
const NAMES = ['Mila', 'Lilli', 'Lea', 'Leo', 'Emil', 'Lena', 'Nina', 'Nils', 'Anna', 'Ole', 'Tim', 'Tom', 'Tina', 'Mio', 'Lotte'];
/** a parse the rule cannot give (none yet: German is read by rule) */
const PARSES = {};
/** words a book prints only where it allows them */
const RARE = ['ross', 'saal'];
const CARE = [];
module.exports = { WORDS: [...new Set(WORDS)], NAMES, PARSES, RARE, CARE };
