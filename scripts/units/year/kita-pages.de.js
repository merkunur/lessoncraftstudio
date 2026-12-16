#!/usr/bin/env node
/**
 * Chooses the EXACT German pages each Kita-Themen lesson hands out (G5d, 2026-12-16) and writes them into the list
 * frontend/content/units/lists/de-kita-themen.json as `pages` (scripts/units/year/kita-defs.de.js then hands out those
 * pages instead of types: assemble.js requires a theme lesson to name 1 to 3 exact pages, each handed out once a year).
 *
 * Input: a page table of the German pages of the list's types, one line per page "slug \t theme \t title \t words",
 * read from the live manifests on the server (the picture theme, the page title, the pictured words). For each lesson
 * and each of its types (at most three) the page that fits the theme best: a hit of the unit's theme words or the row's
 * `hint` in the page's address, theme, title or words counts 10, the level 3 (leicht), 2 (core), 0 (schwer), because the
 * children are 3 to 6; a page already handed out by another theme is never taken. Lessons with the fewest candidates
 * choose first. A lesson whose pages carry no theme word is listed (`nofit`): read those and set `pages` by hand in the
 * list (a row's `pages` set by hand is kept unless --all).
 *
 *   node scripts/units/year/kita-pages.de.js --table=<pageinfo.tsv> [--all] [--write]
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..', '..');
const arg = (k) => { const a = process.argv.find((x) => x.startsWith('--' + k + '=')); return a ? a.split('=').slice(1).join('=') : null; };
const LISTF = path.join(REPO, 'frontend/content/units/lists/de-kita-themen.json');
const list = JSON.parse(fs.readFileSync(LISTF, 'utf8'));
const { pagesOf } = require('../catalog.js');
const pages = pagesOf('de');
const fold = (s) => String(s || '').toLowerCase().replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u').replace(/ß/g, 'ss').replace(/[^a-z0-9]+/g, ' ');
const info = new Map();
for (const line of fs.readFileSync(arg('table'), 'utf8').split('\n')) {
  const [slug, theme, title, words] = line.split('\t');
  if (slug) info.set(slug, ' ' + fold([slug.replace(/-/g, ' '), theme, title, words].join(' ')) + ' ');
}
// the words of each theme as pages name them (folded); the stems match inside longer words
const THEME = {
  ankommen: 'klassenzimmer kita gruppe schule regeln aufraumen spielecke freispiel', 'ich-bin-ich': 'korper gesicht ich name hand familie kind kinder',
  gefuehle: 'gefuhl emotion freude traurig wut angst frohlich', familie: 'familie mama papa oma opa baby haus zuhause',
  apfel: 'apfel obst baum fruchte birne', erntedank: 'ernte erntedank gemuse kurbis korn getreide brot obst',
  herbst: 'herbst blatt laub kurbis igel pilz kastanie eichel drachen', bauernhof: 'bauernhof kuh schwein huhn pferd schaf traktor bauer',
  'sankt-martin': 'martin laterne licht mantel pferd', haustiere: 'haustier hund katze hamster kaninchen vogel fisch',
  baustelle: 'baustelle werkzeug bagger kran hammer bauen haus', baecker: 'backerei backer brot brotchen kuchen keks backen',
  advent: 'advent weihnacht kerze stern geschenk tannenbaum plätzchen platzchen nikolaus', winter: 'winter schnee schneemann eis kalt schlitten mutze handschuh',
  spielzeug: 'spielzeug ball puppe bauklotz teddy spiel', kleidung: 'kleidung jacke hose schuh mutze kleid socke pullover',
  weltall: 'weltall rakete mond stern planet sonne astronaut', fasching: 'fasching karneval kostum maske clown verkleid',
  freundschaft: 'freund freundschaft paar herz teilen zusammen', 'gesund-essen': 'essen obst gemuse gesund lebensmittel fruhstuck',
  'gesund-bleiben': 'gesund zahn hande waschen schlaf korper arzt bewegung', wetter: 'wetter regen sonne wolke wind gewitter schirm',
  post: 'post brief paket briefkasten postbote', berufe: 'beruf arzt polizei feuerwehr backer werkzeug arbeit',
  feuerwehr: 'feuerwehr feuer loschen feuerwehrauto helm', ostern: 'ostern osterei hase ei kuken fruhling',
  fruehling: 'fruhling blume blute kuken nest vogel tulpe', garten: 'garten blume pflanze samen giesskanne gemuse beet',
  krabbeltiere: 'insekt kafer biene raupe schmetterling marienkafer ameise wurm krabbeltier', teich: 'teich frosch ente fisch wasser seerose libelle',
  fahrzeuge: 'fahrzeug auto bus zug traktor flugzeug lkw fahrrad', verkehr: 'verkehr ampel strasse zebrastreifen auto fahrrad',
  zoo: 'zoo lowe elefant giraffe affe zebra tier', meer: 'meer meeresleben fisch strand muschel krabbe wal',
  sommer: 'sommer strand sonne eis schwimm sand urlaub', wald: 'wald baum igel fuchs eule pilz reh tannenzapfen',
};
// the same themes in the pages' own picture words and theme names (the library's ids are English)
const THEME_EN = {
  ankommen: 'classroom school pencil scissors crayon backpack', 'ich-bin-ich': 'body face hand eye nose mouth parts boy girl',
  gefuehle: 'emotion happy sad angry scared surprised', familie: 'family mother father grandma grandpa baby house home',
  apfel: 'apple fruit tree pear', erntedank: 'harvest vegetable carrot potato wheat corn bread farm',
  herbst: 'autumn fall leaf leaves pumpkin hedgehog mushroom chestnut acorn', bauernhof: 'farm cow pig chicken horse sheep tractor barn',
  'sankt-martin': 'lantern light candle moon star horse', haustiere: 'pet dog cat hamster rabbit parrot goldfish',
  baustelle: 'construction tool hammer saw crane excavator digger brick', baecker: 'bakery bread cake cookie pretzel baker croissant',
  advent: 'christmas candle star gift present tree santa', winter: 'winter snow snowman ice cold sled mitten scarf',
  spielzeug: 'toy ball doll teddy blocks puzzle kite', kleidung: 'clothes clothing jacket shoe hat dress sock shirt',
  weltall: 'space rocket moon star planet sun astronaut', fasching: 'costume mask clown carnival party balloon',
  freundschaft: 'friend heart valentine together', 'gesund-essen': 'food fruit vegetable healthy breakfast apple carrot',
  'gesund-bleiben': 'health healthy teeth toothbrush soap wash sleep doctor', wetter: 'weather rain sun cloud wind umbrella storm',
  post: 'mail letter post envelope stamp parcel', berufe: 'job jobs doctor police firefighter worker community',
  feuerwehr: 'fire firefighter firetruck helmet hose', ostern: 'easter egg bunny rabbit chick spring',
  fruehling: 'spring flower blossom chick nest bird tulip', garten: 'garden flower plant seed watering vegetable',
  krabbeltiere: 'insect bug beetle bee caterpillar butterfly ladybug ant worm', teich: 'pond frog duck fish water lily dragonfly',
  fahrzeuge: 'vehicle transport car bus train truck plane bicycle', verkehr: 'traffic road street car bicycle crossing light',
  zoo: 'zoo lion elephant giraffe monkey zebra', meer: 'sea ocean beach fish shell crab whale',
  sommer: 'summer beach sun ice cream swim sand', wald: 'forest tree hedgehog fox owl mushroom deer',
};
// pages of a US holiday never go into a German Kita week
const NEVER = /4-juli|4th_of_july|erntedankfest|thanksgiv|halloween/;
const GENERIC = new Set('leicht schwer stufe fassung typ nutzt die der das und mit ohne vorschule deutsche bilder bildern seite seiten'.split(' '));
const words = (s) => fold(s).split(' ').filter((w) => w.length >= 4 && !GENERIC.has(w));
const rows = [];
for (const u of list.units) {
  const th = u.id.replace(/^dep-/, '');
  const tw = ((THEME[th] || '') + ' ' + (THEME_EN[th] || '')).split(' ').filter(Boolean);
  for (const r of u.points) rows.push({ u, th, r, tw, hw: words(r.hint) });
}
const used = new Map();
for (const x of rows) if (x.r.pages && !process.argv.includes('--all')) for (const s of x.r.pages) used.set(s, x.u.id);
const candidates = (t) => { const g = pages.get(t); return g ? [...g.easy.map((y) => [y.slug, 3]), ...g.core.map((y) => [y.slug, 2]), ...g.hard.map((y) => [y.slug, 0])] : []; };
const todo = rows.filter((x) => !x.r.pages || process.argv.includes('--all'));
todo.sort((a, b) => Math.min(...a.r.types.map((t) => candidates(t).length)) - Math.min(...b.r.types.map((t) => candidates(t).length)));
const nofit = [], none = [];
for (const x of todo) {
  const chosen = [];
  let fit = false;
  for (const t of x.r.types.slice(0, 3)) {
    let best = null;
    for (const [slug, lv] of candidates(t)) {
      if (used.has(slug)) continue;
      if (NEVER.test(slug) || NEVER.test(info.get(slug) || '')) continue;
      const hay = info.get(slug) || ' ' + fold(slug.replace(/-/g, ' ')) + ' ';
      const hits = x.tw.filter((w) => hay.includes(' ' + w) || hay.includes(w + ' ')).length + 2 * x.hw.filter((w) => hay.includes(w)).length;
      const score = 10 * hits + lv;
      if (!best || score > best.score) best = { slug, score, hits };
    }
    if (!best) continue;
    chosen.push(best.slug); used.set(best.slug, x.u.id);
    if (best.hits) fit = true;
  }
  if (!chosen.length) { none.push(x.u.id + ' ' + x.r.point + ' (' + x.r.types.join(' ') + ')'); continue; }
  x.r.pages = chosen;
  if (!fit) nofit.push(x.u.id + '  ' + x.r.point + '#' + x.r.id + '  ' + chosen.join(' '));
}
console.log('lessons ' + rows.length + ', chosen now ' + (todo.length - none.length) + ', no theme word ' + nofit.length + ', no page left ' + none.length);
for (const s of none) console.log('NONE   ' + s);
for (const s of nofit) console.log('nofit  ' + s);
if (none.length) process.exit(1);
if (process.argv.includes('--write')) { fs.writeFileSync(LISTF, JSON.stringify(list, null, 1) + '\n'); console.log('written'); }
