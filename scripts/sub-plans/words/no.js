'use strict';
/**
 * Norwegian (bokmål): the lists of the picture-word rule (scripts/sub-plans/picture-words.js, 2026-12-21). A script of a
 * week lesson names only things its page shows. A Norwegian noun of the picture library found in a script is allowed
 * without the page when it is one of these:
 *   direction  a library word that is also a word of the directions (what to draw, where to write, people, actions)
 *   generic    a thing of the classroom or the body, with the reason
 *   examples   point id → word → reason: the example words of a point's rule, said or written on the board
 *   drawn      worksheet type → the things the type draws itself (not library pictures), read from its pages
 * The Norwegian team fills `examples` and `drawn` while it writes the scripts. Never widen `direction` to silence a
 * finding about a picture.
 */
const generic = (list) => Object.fromEntries(list.map((w) => [w, 'the classroom or the body']));
module.exports = {
  letter: '[a-zæøåéèêòôó]',
  letters: 'a-zæøåéèêòôó',
  generic: generic(['tavle', 'tavla', 'tavlen', 'papir', 'papiret', 'ark', 'arket', 'blyant', 'blyanter', 'blyanten', 'fargeblyant', 'fargeblyanter', 'penn', 'penner', 'tusj', 'tusjer', 'fargestift', 'fargestifter', 'viskelær',
    'bok', 'bøker', 'boka', 'skrivebok', 'stol', 'stoler', 'pult', 'pulter', 'pulten', 'bord', 'dør', 'dører', 'vindu', 'vinduer', 'klokke', 'klokka', 'klokken', 'kalender', 'linjal', 'linjaler', 'saks', 'sakser', 'lim',
    'bokhylle', 'hånd', 'hender', 'finger', 'fingre', 'tommel', 'munn', 'leppe', 'lepper', 'tann', 'tenner', 'tunge', 'øye', 'øyne', 'øre', 'ører', 'hake', 'arm', 'armer', 'kne', 'knær', 'hode', 'kropp', 'fot', 'føtter', 'kloss', 'klosser']),
  direction: new Set(['sirkel', 'sirkler', 'ring', 'ringer', 'kvadrat', 'kvadrater', 'rektangel', 'rektangler', 'trekant', 'trekanter', 'rombe', 'bokstav', 'bokstaver', 'rute', 'ruter', 'boks', 'bokser', 'eske', 'esker', 'kort',
    'nøkkel', 'kryss', 'puslespill', 'familie', 'familier', 'linje', 'linjer', 'prikk', 'prikker', 'side', 'sider', 'bilde', 'bilder', 'ord', 'tall', 'vekt', 'vekter', 'trapp', 'tre', 'trær', 'flagg', 'hylle', 'kompass', 'kube',
    'kuber', 'terning', 'terninger', 'hjerte', 'hjerter', 'speil', 'hus', 'sklie', 'oransje', 'vann', 'plante', 'planter', 'blad', 'blader', 'gutt', 'jente', 'baby', 'bror', 'søster', 'mamma', 'pappa', 'mor', 'far', 'bestemor',
    'bestefar', 'tante', 'onkel', 'fetter', 'barn', 'lærer', 'klasse', 'skole', 'ansikt', 'gave', 'lys', 'mat', 'bein', 'hår', 'is', 'tårn', 'stjerne', 'stjerner', 'stein', 'steiner', 'vei', 'veier', 'pil', 'piler', 'skilt',
    'tog', 'mål', 'rad', 'rader', 'spill', 'mynt', 'mynter', 'seddel', 'sedler', 'ball', 'sylinder', 'kule', 'kuler', 'pyramide', 'kjegle', 'snor', 'maskin', 'hjørne', 'hjørner', 'halvdel', 'viser', 'visere', 'termometer',
    'søyle', 'søyler', 'trinn', 'kjede', 'krone', 'kroner', 'perle', 'perler', 'kant', 'kanter', 'mars', 'får', 'merke', 'rett', 'går', 'hopp',
    // library entries that are Norwegian verbs or colours of the directions
    'lese', 'skrive', 'tegne', 'male', 'gå', 'hoppe', 'løpe', 'stå', 'sitte', 'spise', 'leke', 'synge', 'telle', 'sove', 'drikke', 'rød', 'blå', 'grønn', 'gul', 'svart', 'hvit', 'rosa', 'lilla', 'brun', 'grå']),
  // words of every script that are spelled like a library picture; only this form is let through, never the rest of the entry
  homographs: new Set(['skje', 'timer', 'pass', 'rør', 'lime', 'koster', 'husker', 'huske', 'elev', 'elever', 'regn', 'telt', 'ender', 'høy', 'hatt']),
  examples: {
    // natur and nærmiljø og samfunn of the last year in barnehage (no-units-world-k)
    'K:animal-home': { frosk: 'the page is about the frog', frosker: 'the children hop like the animal of the page' }, 'P:safe-at-the-water': { vest: 'the children on the page wear one' },
    'K:shared-meal': { tallerken: 'the children pretend before the page', glass: 'the children pretend before the page' }, 'K:human-life-cycle': { krabber: 'how a baby moves' }, 'K:flashlight-shadows': { bamse: 'a toy of the room before the page' }, 'K:food-from-around-the-world': { suppe: 'the children pretend before the page', brød: 'the children pretend before the page' }, 'K:what-things-are-for': { kopp: 'a cup of the room before the page' }, 'K:animal-food': { ekorn: 'the children pretend before the page' }, 'K:calm-down': { blomst: 'the children pretend before the page' }, 'K:making-a-new-friend': { bamser: 'a toy of the room before the page' }, 'K:helping-others': { bamse: 'a toy of the room before the page' }, 'K:safety-gear': { sykler: 'what the child on the page does' }, 'K:safe-places-to-play': { bil: 'a word of the talk, no picture' }, 'K:town-and-country': { skog: 'the place where the children live' },
    // naturfag and samfunnsfag of 1. trinn (no-units-world-1)
    '1:map-key': { kart: 'the page is a map' },
    // norsk of 2. trinn (no-units-2)
    '1:alphabetical-order': {'and': 'on the board: ku, and, sau', 'sau': 'on the board: ku, and, sau; sol, sau', 'sol': 'on the board', 'bil': 'on the board', 'hest': 'on the board', 'måne': 'on the board'},
    '2:question-words': {'banan': 'the example sentence on the board', 'katt': 'drawn on the board'},
    '1:word-families-syllable-reading': {'gris': 'on the board: gris + unge'},
    '1:word-classes': {'hest': 'on the board: hest, hoppe'},
    '2:j-sound': {'hjelm': 'on the board'},
    '2:compound-words': {'fotball': 'on the board'},
    // norsk of 1. trinn (no-units-1)
    'K:rhyme': { sko: 'said before the page: sko, klo and sko, bord' },
    'K:category-sort': { pære: 'the example of a whole sentence' },
    'K:segment-phonemes': { sol: 'on the board', is: 'on the board' },
    'K:cvc-build': { sol: 'on the board', hus: 'drawn on the board' },
    '1:blends-start': { sko: 'on the board' },
    '1:long-or-short-vowel': { hatt: 'said before the page: hat, hatt' },
    '1:phoneme-boxes': { is: 'on the board' },
    'K:pre-writing-strokes': { ost: 'a circle can become a cheese', ball: 'a circle can become a ball' },
    'K:position-words': { tau: 'a rope laid in a ring on the floor, used before the page' },
    '1:coins': { lommebok: 'the frame round each group of coins; the page itself says «pung», which no Norwegian teacher reads aloud (review 2026-12-22)' },
    '1:make-10': { kopp: 'the cup that hides some of ten blocks on the table; the page prints the word too' },
    'K:shadow-closure': { lampe: 'the lamp of the classroom that makes the shadow of a hand' },
  },
  drawn: {
    'G2-244': ['kurv', 'kurver', 'kurven', 'kurvene'], // the two baskets the shapes are sorted into
    'G1-422': ['gjerde', 'gjerder'], // the barriers that close a street of the maze
    'G2-216': ['kurv', 'kurver', 'kurven', 'kurvene'], // the baskets the pile is shared between
    'G3-309': ['kurv', 'kurver', 'kurven', 'kurvene'],
    'G2-291': ['prislapp', 'prislapper'], // the price tags under the things
    'G2-292': ['prislapp', 'prislapper'],
    'G2-293': ['prislapp', 'prislapper'],
  },
};

// (no-units-k) språk of barnehage: words said before the page
for (const [p, w] of Object.entries({"K:animal-groups-homes":{"bonde":"the farmer who cares, said","kurv":"the basket a pet sleeps in, said"},"K:ask-for-help":{"fugl":"the example the adult plays"},"K:day-night":{"måne":"a small drawing the adult puts beside the word on the box","sol":"a small drawing the adult puts beside the word on the box"},"K:feelings":{"hatt":"the verb «ha», not the hat"},"K:hygiene-habits":{"hatt":"the verb «ha», not the hat"},"K:fruit-vegetable":{"eple":"a small drawing the adult puts beside the word on the box","gulrot":"a small drawing the adult puts beside the word on the box"},"K:natural-made":{"hammer":"a small drawing the adult puts beside the word on the box","blad":"a small drawing the adult puts beside the word on the box","tre":"said or played before the page"},"K:long-and-short-words":{"marihøne":"said or played before the page","tog":"said or played before the page"},"K:place-words":{"bamse":"the teddy bear on the floor, before the page","kloss":"said or played before the page"},"K:pre-writing-strokes":{"båter":"printed on the page, which has no list of its pictures","biler":"printed on the page, which has no list of its pictures","fly":"printed on the page, which has no list of its pictures","rakett":"printed on the page, which has no list of its pictures","bølge":"the shape of the line","ost":"a circle can become a cheese","ball":"a circle can become a ball"},"K:recycling":{"eple":"a small drawing the adult puts beside the word on the box","flaske":"a small drawing the adult puts beside the word on the box","boks":"a small drawing the adult puts beside the word on the box"},"K:road-safety":{"lampe":"the lamps of the traffic light, printed"},"K:seasons":{"blomst":"the sign on the page","snøfnugg":"the sign on the page","sol":"the sign on the page","blad":"the sign on the page","støvler":"on one of the pages; said on the others"},"K:transport-flying":{"bølge":"a small drawing the adult puts beside the word on the box","sky":"a small drawing the adult puts beside the word on the box","fly":"the verb","vei":"a small drawing the adult puts beside the word on the box"},"K:weather-temperature":{"sol":"a small drawing the adult puts beside the word on the box","snøfnugg":"a small drawing the adult puts beside the word on the box"}})) module.exports.examples[p] = { ...(module.exports.examples[p] || {}), ...w };
