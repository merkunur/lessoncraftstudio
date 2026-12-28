'use strict';
// Dansk (sprog), børnehaveklassen (2026-12-28): 19 units, 121 lessons. See place-ready-units.js. Every choice was made with the text of the pages in view.
const D1 = { planDays: 1 };
const OPT = {
  'jeg-skriver-mit-navn': { tool: 'letter-studio' },
  // K-914: level 1 here (words that only begin alike), levels 2 and 3 in the unit on sounds
  'K:same-or-different-words': { core: { 'K-914': 1 }, noHard: ['K-914'] },
  'er-den-foerste-lyd-ens': { noEasy: ['K-914'] },
  'ugens-bogstav-form-navn-og-lyd': { titles: { 'K-317': 'Ugens bogstav S' }, prefer: ['ugens-bogstav-k317', 'ugens-bogstav-let-k317-15-s', 'ugens-bogstav-svaer-k317-30-s', 'ugens-bogstav-k317-2-m', 'ugens-bogstav-k317-9-l'] },
  'rundt-og-rundt-cirkler-og-andre': { prefer: ['tegn-efter-stregerne-let-k421-3'] },   // copy 2 shows an Easter egg
  'skriv-e-f-og-ugens-bogstav': { prefer: ['bogstavtraening-k238', 'bogstavtraening-let-k238-35-e', 'bogstavtraening-svaer-k238-64-e', 'bogstavtraening-k238-7-f'] },
  'bogstavjagt-i-klassen': { prefer: ['bogstavkendskab-k616-19-s', 'bogstavkendskab-let-k616-48-s', 'bogstavkendskab-svaer-k616-77-s', 'bogstavkendskab-k616-13-m'] },
  'mine-foerste-ord': { prefer: ['skriv-ordene-efter-svaer-grontsager-k310-273'] },   // default hard page and copy 197: BASEBALL; 224: Easter words in May
  'de-smaa-ord-jeg-er-en': { prefer: ['hyppige-ord-k392-103-jeg', 'hyppige-ord-k392-105-er', 'hyppige-ord-let-k392-3-jeg', 'hyppige-ord-svaer-k392-203-jeg'] },
  'skriv-a-b-c-og-d': { tool: 'letter-studio' },
  'hvor-gemmer-bogstavet-sig': { titles: { 'K-327': 'Find bogstavet i ordene, og tæl' } },
  'K:count-syllables': { tool: 'syllable-splitter' },
  'foerst-saa-og-til-sidst': { tool: 'story-line' },
  'K:category-sort': { tool: 'sorting-hoops', prefer: ['ordforraad-k235-3'] },
  'K:category-odd-one-out': { tool: 'wodb' },
  'tosprogede-billedkort': { titles: { 'K-350': 'Tosprogede billedkort: dansk og engelsk' }, prefer: ['ordkort-med-billeder-zoodyr-k350', 'ordkort-med-billeder-let-krybdyr-og-padder-k350-5-en', 'ordkort-med-billeder-svaer-aktiviteter-k350-3-en', 'ordkort-med-billeder-toj-k350-3-en'] },
  'prik-til-prik-i-alfabetets-raekkefoelge': { prefer: ['prik-til-prik-k309-2', 'prik-til-prik-k309-3'] },
  'skriv-ae-oe-og-aa': { tool: 'letter-studio' },
  'hvor-mange-lyde-hoerer-du': { tool: 'sound-boxes' },
  'K:sound-position': { titles: { 'K-326': 'Hvor i ordet hører du lyden?' } },
  'find-ordet-til-billedet': { tool: 'picture-word-wall' },
  'ordkort-med-billeder': { tool: 'picture-word-wall' },
  'byg-ord-med-bogstavbrikker': { tool: 'letter-tiles' },
  billedbanko: { core: { 'K-574': 1 }, noHard: ['K-574'] },
  'vi-laeser-en-lille-bog-sammen': { titles: { 'K-630': 'Minibog at farvelægge: Frugt i skålen' }, prefer: ['miniboeger-k630-frugtiskalen', 'miniboeger-k630-mitpenalhus', 'miniboeger-k630-bilerpavejen'] },
};
const F = 'da-literacy-k', LIST = require('fs').existsSync(__dirname + '/../../../frontend/content/units/lists/' + F + '.json') ? require('../../../frontend/content/units/lists/' + F + '.json') : { units: [] };
for (const u of LIST.units) for (const p of u.points) { const k = p.id || p.point; OPT[k] = { ...D1, ...(OPT[k] || {}) }; }
const UNITS = Object.fromEntries(LIST.units.map((u) => [u.id, { endDays: 1 }]));
module.exports = {
  lists: [F], grade: 'K', UNITS, OPT,
  PLANS: [{
    id: 'plan-k-literacy', slug: 'aarsplan-dansk-boernehaveklassen', grade: 'K', subject: 'literacy',
    title: 'Dansk i børnehaveklassen: årsplan for {weeks} skoleuger',
    metaTitle: 'Årsplan for dansk i 0. klasse: {units} forløb uge for uge',
    metaDescription: 'Årsplan for dansk og sprog i børnehaveklassen: {units} forløb fra lyttelege, rim og bogstaver til de første ord og bogen om mig, med lektionerne for {weeks} skoleuger.',
    units: LIST.units.map((u) => u.id),
  }],
};
