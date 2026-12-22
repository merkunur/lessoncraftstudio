/**
 * no-lit-k.js: words and pictures of the Norwegian pages for the oldest kindergarten children (batch no-lit-k, Daily Teaching
 * System, 2026-12-22). A word stands for exactly one picture; the pictures of the first-grade years come from no-lit-1-bilder.js
 * and no-lit-2-bilder.js, here stand the others. The number of syllables and the sounds are worked out from the spelling with
 * sounds of no-lit-1-bilder.js; words whose sounds differ too much between the dialects (kj/skj, rs, tj) are never asked for.
 */
'use strict';
const B1 = require('./no-lit-1-bilder.js'), B2 = require('./no-lit-2-bilder.js');
const MORE = {
  snømann: 'winter/snowman', gubbe: 'winter/snowman', fotball: 'd:ding-voetbal', isbjørn: 'winter/polar_bear', solhatt: 'accessories/sun_hat', bokhylle: 'around the house/bookshelf', hylle: 'furniture/shelf', fuglehus: 'spring/birdhouse', sjøløve: 'ocean life/sea_lion', sjø: 'beach/wave',
  vannmelon: 'fruits/watermelon', sandslott: 'beach/sandcastle', mango: 'fruits/mango', kattunge: 'art:kattunge', snøskuffe: 'art:snoskuffe', støvsuger: 'art:dammsugare', kosedyr: 'toys/teddy_bear', bamse: 'toys/teddy_bear', vekkerklokke: 'around the house/alarm_clock',
  telefon: 'around the house/telephone', mobil: 'd:blad-message', nettbrett: 'classroom/tablet', matboks: 'classroom/lunchbox', sekk: 'camping/backpack', tursekk: 'camping/backpack', sovepose: 'camping/sleeping_bag', regnjakke: 'art:regnjacka', refleks: 'art:refleks', hjelm: 'art:casque-velo',
  redningsvest: 'summer/life_jacket', søppeldunk: 'around the house/trash_can', vaskesvamp: 'kitchen tools/sponge', håv: 'beach/net', rive: 'around the house/rake', kakao: 'winter/cocoa', fargestift: 'classroom/crayon', vask: 'around the house/sink', hode: 'body parts/head', trillebil: 'toys/car',
  paraply: 'spring/umbrella', solbriller: 'accessories/sunglasses', briller: 'accessories/sunglasses', løvhaug: 'art:lovhog', troll: 'art:ogre', maurtue: 'art:myrstack', edderkoppnett: 'art:edderkoppnett', hvit_hest: 'animals/horse', skilpadde: 'forest creatures/turtle', and: 'farm animals/duck',
  lyspære: 'd:to-lyspaere', datamus: 'd:bis-muis', kronemynt: 'd:to-mynt', heisekran: 'vehicles/crane', ukeblad: 'd:to-ukeblad', drage_i_lufta: 'spring/kite', ildsprutende_drage: 'Things That Fly/dragon', hageslange: 'around the house/hose', vannkran: 'around the house/faucet', knipetang: 'tools/pliers', tang_i_havet: 'ocean life/seaweed', kongekrone: 'accessories/crown', dyret_mus: 'farm animals/mouse', dyret_slange: 'zoo animals/snake', blad_på_treet: 'spring/leaf', frukten_pære: 'fruits/pear',
  anorakk: 'd:ord-anorakk', naust: 'd:ord-naust', kopplam: 'd:ord-kopplam', kvist: 'd:ord-kvist', fjæra: 'd:ord-fjaere', lykt: 'camping/lantern', snøfnugg: 'winter/snowflake', reir: 'camping/nest', stein: 'd:stein-1', tærne: 'd:taer-1', tå: 'd:taer-1', pannekake: 'd:pannekake-1', penn: 'classroom/pen', grøt: 'breakfast/porridge', skål: 'kitchen tools/bowl',
  bibliotekaren: 'occupations/librarian', legen: 'hospital/doctor', brannkonstabelen: 'art:brandman-norden', dyrlegen: 'occupations/veterinarian', postbudet: 'art:brevbarare-norden', vaktmesteren: 'art:vaktmastare', frisøren: 'occupations/barber', bilmekanikeren: 'occupations/mechanic', helsesykepleieren: 'art:skolskoterska', kokken: 'occupations/chef', politibetjenten: 'occupations/police_officer', bakeren: 'occupations/baker', bonden: 'occupations/farmer',
  bibliotek: 'art:buecherei', skog: 'camping/forest', strand: 'd:strand-1', hytte: 'winter/cabin', ferge: 'art:skargardsfarja', høyt_fjell: 'camping/mountain', bestefar: 'd:mens-papi', bestemor: 'd:mens-mamie', pappakake: 'bakery/cake', bursdagskake: '4th of July/cake', syltetøy: 'At the Supermarket/jam', gulrøtter: 'vegetables/carrot', sagebrus: 'tools/handsaw',
  honning: 'breakfast/honey', nøtt: 'miscellaneous/acorn', bie: 'insects and bugs/bee', humle: 'art:humla-ovan', piggsvin: 'forest creatures/hedgehog', edderkopp: 'insects and bugs/spider', meis: 'art:talgoxe-holk', badebukse: 'clothing/shorts', bekk: 'camping/river', ull: 'farm animals/sheep', telt: 'camping/tent', termometer: 'hospital/thermometer', plaster: 'hospital/bandage', tau: 'camping/rope', badeball: 'beach/beach_ball', kjelke: 'd:kjelke-1', hoppetau: 'd:hoppetau-1', flaske: 'kitchen tools/bottle',
  sandaler: 'beach/sandals', gummistøvler: 'spring/rain_boots', lue: 'winter/hat', skjerf: 'winter/scarf', votter: 'winter/mittens', sopp: 'vegetables/mushroom', svart_katt: 'animals/cat', brødskive: 'breakfast/toast', sølvskje: 'kitchen tools/spoon', dyne: 'furniture/bed', glad: 'emotions/happy', lei_seg: 'emotions/sad', sint: 'emotions/angry', redd: 'emotions/scared', trøtt: 'emotions/tired', overrasket: 'emotions/surprised',
};
const P = (w) => (MORE[w] || (B1[w] && B1[w].p) || (B2[w] && B2[w].p) || (() => { throw new Error('no-lit-k: no picture for ' + w); })()).replace(/^art:/, 'sachunterricht/');
/** "ku" -> ['ku', path]; "ku=map/fil" gives the path itself; an underscore is a space */
const p = (t) => { const i = t.indexOf('='); return i > 0 ? [t.slice(0, i).replace(/_/g, ' '), t.slice(i + 1).replace(/^art:/, 'sachunterricht/').replace(/__/g, ' ')] : [t.replace(/_/g, ' '), P(t)]; };
const ps = (s) => (Array.isArray(s) ? s : s.split(/\s+/)).map((x) => (Array.isArray(x) ? x : p(x)));
/** one right picture among wrong ones: v('Hvem sier mø?', 'ku', 'hest sau gris') */
const v = (say, r, x, more = {}) => ({ say, r: Array.isArray(r) ? r : p(r), x: ps(x), ...more });
/** the sounds of a word, from the bank of first grade */
const LYD = (w) => (B1[w] && B1[w].g ? B1[w].g.split(' ').map((q) => q.split(':')[1]).filter((q) => q !== '-').flatMap((q) => (q === 'ngk' ? ['ng', 'k'] : [q])) : null);
const VOK = /^(a|e|i|o|u|y|æ|ø|å|aa|ee|ii|oo|uu|yy|ææ|øø|åå|au|ei|øy|ai)$/;
const HAND = { regnjakke: 3, pannekake: 4, sjøstjerne: 3, skilpadde: 3, støvsuger: 3, vannmelon: 3, telefon: 3, paraply: 3, refleks: 2, mango: 2, bamse: 2, regnbue: 3, kikkert: 2, stein: 1, sky: 1, hjelm: 1, ferge: 2, skål: 1, brannbil: 2, skjerf: 1, kjelke: 2, piggsvin: 2, gaupe: 2, and: 1, naust: 1, bie: 2, tau: 1 };
const STAV = (w) => HAND[w] || (LYD(w) || []).filter((q) => VOK.test(q)).length;
module.exports = { MORE, P, p, ps, v, LYD, STAV, VOK };
