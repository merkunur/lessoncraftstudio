'use strict';
// Ympäristöoppi (with terveystieto, tunne- ja turvataidot) and yhteiskunta with katsomusaineet, 2. luokka (2026-12-27). See place-ready-fi-units.js.
// Every choice was made with the text of the pages in view.
const S = ['metsa', 'keho', 'turvallisuus', 'tunnetaidot', 'taivas', 'vesi-ja-ilma', 'rakentaminen', 'ruoka', 'kestava', 'kevat', 'kartta', 'kesa'].map((x) => 'fi2-ymp-' + x);
const Y = ['fi2-yht-paatamme', 'fi2-yht-vanha-aika', 'fi2-kat-juhlat-ja-paikat', 'fi2-kat-pohdimme', 'fi2-yht-raha', 'fi2-yht-suomi-ja-maailma'];
module.exports = {
  lists: ['fi-science-2', 'fi-social-2'], grade: '2',
  UNITS: Object.fromEntries([...S, ...Y].map((x) => [x, { endDays: 1 }])),
  PLANS: [{
    id: 'plan-2-science', slug: 'vuosisuunnitelma-ymparistooppi-2-luokka', grade: '2', subject: 'science',
    title: 'Ympäristöoppi, 2. luokka: vuosisuunnitelma {weeks} kouluviikolle',
    metaTitle: 'Ympäristöopin vuosisuunnitelma, 2. luokka',
    metaDescription: 'Ympäristöopin vuosisuunnitelma 2. luokalle: {units} jaksoa syksyn metsästä turvalliseen kesään, noin {weeks} kouluviikkoa, oppitunnit ja arkit viikoittain.',
    units: S,
  }, {
    id: 'plan-2-social', slug: 'vuosisuunnitelma-katsomusaineet-ja-yhteiskunta-2-luokka', grade: '2', subject: 'social',
    title: 'Yhteiskunta ja katsomusaineet, 2. luokka: vuosisuunnitelma {weeks} kouluviikolle',
    metaTitle: 'Katsomusaineet ja yhteiskunta, 2. luokka: vuosi',
    metaDescription: 'Vuosisuunnitelma 2. luokalle: {units} jaksoa luokan sopimuksesta juhliin, yhteiseen pohdintaan ja kartalle, noin {weeks} kouluviikkoa, oppitunnit ja arkit viikoittain.',
    units: Y,
  }],
  OPT: {
    // the first copies stand in the language unit fi2-ai-kieli already
    'olen-eri-mielta-ja-kuuntelen-silti': { prefer: ['g2979-3', 'g2979-4', 'g2979-7', 'g2979-12'] },
  },
};
