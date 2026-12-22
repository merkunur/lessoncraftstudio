'use strict';
/**
 * Dutch: the lists of the picture-word rule (scripts/sub-plans/picture-words.js, 2026-12-21). A script of a week lesson
 * names only things its page shows. A Dutch noun of the picture library found in a script is allowed without the page when
 * it is one of these:
 *   direction  a library word that is also a word of the directions (what to draw, where to write, people, actions)
 *   generic    a thing of the classroom or the body, with the reason
 *   examples   point id → word → reason: the example words of a point's rule, said or written on the board
 *   drawn      worksheet type → the things the type draws itself (not library pictures), read from its pages
 * The Dutch team fills `examples` and `drawn` while it writes the scripts. Never widen `direction` to silence a finding
 * about a picture.
 */
const generic = (list) => Object.fromEntries(list.map((w) => [w, 'the classroom or the body']));
module.exports = {
  letter: '[a-zäëïöüéèêóáí]',
  letters: "a-zäëïöüéèêóáí'",
  generic: generic(['bord', 'digibord', 'papier', 'blad', 'bladen', 'potlood', 'potloden', 'kleurpotlood', 'kleurpotloden', 'pen', 'pennen', 'stift', 'stiften', 'krijt', 'krijtje', 'krijtjes', 'gum', 'gummen', 'boek', 'boeken',
    'schrift', 'schriften', 'wisbordje', 'wisbordjes', 'etui', 'stoel', 'stoelen', 'tafel', 'tafels', 'deur', 'deuren', 'raam', 'ramen', 'klok', 'kalender', 'liniaal', 'linialen', 'schaar', 'scharen', 'lijm', 'kast', 'boekenkast',
    'hand', 'handen', 'vinger', 'vingers', 'duim', 'duimen', 'mond', 'lip', 'lippen', 'tand', 'tanden', 'tong', 'oog', 'ogen', 'oor', 'oren', 'kin', 'arm', 'armen', 'knie', 'knieën', 'hoofd', 'lichaam', 'voet', 'voeten']),
  direction: new Set(['cirkel', 'cirkels', 'rondje', 'vierkant', 'vierkanten', 'rechthoek', 'rechthoeken', 'driehoek', 'driehoeken', 'ruit', 'letter', 'letters', 'hokje', 'vakje', 'doos', 'dozen', 'kaart', 'kaarten', 'sleutel',
    'kruis', 'puzzel', 'puzzels', 'familie', 'families', 'gezin', 'lijn', 'lijnen', 'punt', 'punten', 'stip', 'stippen', 'pagina', 'plaatje', 'plaatjes', 'woord', 'woorden', 'getal', 'getallen', 'weegschaal', 'trap', 'boom',
    'vlag', 'plank', 'ring', 'kompas', 'kubus', 'kubussen', 'hart', 'harten', 'spiegel', 'huis', 'huizen', 'glijbaan', 'oranje', 'water', 'plant', 'planten', 'blad', 'jongen', 'meisje', 'baby', 'broer', 'zus', 'moeder', 'vader',
    'mama', 'papa', 'oma', 'opa', 'tante', 'oom', 'neef', 'nicht', 'kind', 'kinderen', 'leraar', 'juf', 'meester', 'klas', 'school', 'gezicht', 'cadeau', 'licht', 'eten', 'benen', 'haar', 'ijs', 'toren', 'torens', 'ster',
    'sterren', 'steen', 'stenen', 'weg', 'wegen', 'pad', 'pijl', 'pijlen', 'bord', 'borden', 'trein', 'rij', 'rijen', 'spel', 'munt', 'munten', 'biljet', 'biljetten', 'bal', 'dobbelsteen', 'dobbelstenen', 'cilinder', 'bol',
    'piramide', 'kegel', 'touw', 'machine', 'strook', 'hoek', 'hoeken', 'stuk', 'stukken', 'helft', 'wijzer', 'wijzers', 'thermometer', 'grafiek', 'stap', 'stappen', 'ketting', 'brug', 'kralen', 'was', 'mars', 'kop', 'maat',
    // library entries that are Dutch verbs or colours of the directions
    'lezen', 'schrijven', 'tekenen', 'kleuren', 'verven', 'lopen', 'springen', 'rennen', 'staan', 'zitten', 'spelen', 'zingen', 'tellen', 'slapen', 'drinken', 'kijken', 'rood', 'blauw', 'groen', 'geel', 'zwart', 'wit', 'roze',
    'paars', 'bruin', 'grijs']),
  // words of every script that are spelled like a library picture; only this form is let through, never the rest of the entry
  homographs: new Set(['elf', 'bij', 'kan', 'meer', 'want', 'net', 'heet', 'hen', 'sla', 'kom', 'bang', 'blij', 'boos', 'moe', 'leerling', 'leerlingen', 'dansen', 'bakken']),
  examples: {
    '3:two-attribute-sort': { bril: 'the two circles on the board: who wears glasses, who wears trainers' },
  },
  drawn: {
    'G1-422': ['hek'], // the barriers that close a street of the maze
    'G3-345': ['balk'], // the red column of the thermometer
  },
};
