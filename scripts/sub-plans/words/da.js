'use strict';
/**
 * Danish: the lists of the picture-word rule (scripts/sub-plans/picture-words.js, 2026-12-28). A script of a week lesson names
 * only things its page shows. A noun of the picture library found in a script is allowed without the page when it is one of these:
 *   direction  a library word that is also a word of the directions (what to draw, where to write, people, actions)
 *   generic    a thing of the classroom or the body
 *   homographs a form that is mostly not the picture ("skal", "bor", "får")
 *   examples   point id → word → reason: the example words of a point's rule, said or written on the board
 *   drawn      worksheet type → the things the type draws itself (not library pictures), read from its pages
 * The teams write `examples`, `drawn` and `homographs` in a file of their own, lists/sub-words.<loc>-<lane>.js
 * (module.exports = { examples: {}, drawn: {}, homographs: [] }), never here. Never widen `direction` to silence a finding.
 */
const generic = (list) => Object.fromEntries(list.map((w) => [w, 'the classroom or the body']));
const lanes = require('../lists/_lanes.js').words('da');
module.exports = {
  letter: '[a-zæøåéèêöäü]',
  letters: 'a-zæøåéèêöäü',
  generic: generic([
    'tavle', 'tavlen', 'papir', 'papiret', 'ark', 'arket', 'blyant', 'blyanter', 'blyanten', 'farveblyant', 'farveblyanter', 'pen', 'penne', 'tusch',
    'tuscher', 'farvekridt', 'kridt', 'viskelæder', 'bog', 'bøger', 'bogen', 'hæfte', 'hæfter', 'hæftet', 'stol', 'stole', 'bord', 'borde', 'bordet',
    'dør', 'døre', 'vindue', 'vinduer', 'ur', 'uret', 'kalender', 'lineal', 'linealer', 'saks', 'sakse', 'lim', 'limstift', 'reol', 'penalhus', 'kasse',
    'hånd', 'hænder', 'finger', 'fingre', 'tommelfinger', 'mund', 'læbe', 'læber', 'tand', 'tænder', 'tunge', 'øje', 'øjne', 'øre', 'ører', 'hage',
    'arm', 'arme', 'knæ', 'hoved', 'krop', 'fod', 'fødder', 'klods', 'klodser']),
  direction: new Set([
    'cirkel', 'cirkler', 'ring', 'ringe', 'kvadrat', 'kvadrater', 'rektangel', 'rektangler', 'trekant', 'trekanter', 'rombe', 'bogstav', 'bogstaver',
    'felt', 'felter', 'rude', 'ruder', 'boks', 'bokse', 'æske', 'æsker', 'kort', 'nøgle', 'kryds', 'puslespil', 'familie', 'familier', 'linje', 'linjer',
    'prik', 'prikker', 'side', 'sider', 'billede', 'billeder', 'ord', 'tal', 'vægt', 'vægte', 'trappe', 'træ', 'træer', 'flag', 'hylde', 'kompas',
    'terning', 'terninger', 'hjerte', 'hjerter', 'spejl', 'hus', 'huse', 'rutsjebane', 'orange', 'vand', 'plante', 'planter', 'blad', 'blade', 'dreng',
    'pige', 'baby', 'bror', 'søster', 'mor', 'far', 'mormor', 'farmor', 'morfar', 'farfar', 'bedstemor', 'bedstefar', 'tante', 'onkel', 'fætter',
    'kusine', 'barn', 'børn', 'lærer', 'klasse', 'skole', 'ansigt', 'gave', 'lys', 'mad', 'ben', 'hår', 'is', 'tårn', 'stjerne', 'stjerner', 'sten',
    'vej', 'veje', 'pil', 'pile', 'skilt', 'tog', 'mål', 'række', 'rækker', 'spil', 'mønt', 'mønter', 'seddel', 'sedler', 'bold', 'kugle', 'kugler',
    'cylinder', 'pyramide', 'kegle', 'snor', 'maskine', 'hjørne', 'hjørner', 'halvdel', 'viser', 'visere', 'termometer', 'søjle', 'søjler', 'trin',
    'kæde', 'krone', 'kroner', 'perle', 'perler', 'kant', 'kanter', 'marts', 'mærke', 'læse', 'skrive', 'tegne', 'male', 'gå', 'hoppe', 'løbe', 'stå',
    'sidde', 'spise', 'lege', 'synge', 'tælle', 'sove', 'drikke', 'rød', 'blå', 'grøn', 'gul', 'sort', 'hvid', 'lyserød', 'lilla', 'brun', 'grå']),
  homographs: new Set(['får', 'skal', 'bor', 'regn', 'ret', 'går', 'hop', 'lyver', 'arter', 'timer', 'pas', 'ske', 'rør', 'ender', 'husker', 'høj', ...lanes.homographs]),
  examples: lanes.examples,
  drawn: lanes.drawn,
};
