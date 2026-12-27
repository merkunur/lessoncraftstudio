'use strict';
// Ympäristöoppi (with terveystieto, tunne- ja turvataidot) and yhteiskunta with katsomusaineet, 1. luokka (2026-12-26). See place-ready-fi-units.js.
// Every choice was made with the text of the pages in view.
module.exports = {
  lists: ['fi-science-1', 'fi-social-1'], grade: '1',
  UNITS: {
    'fi1-ymp-koulutie': { endDays: 1 }, 'fi1-ymp-syksy': { endDays: 1 }, 'fi1-ymp-keho': { endDays: 1 }, 'fi1-ymp-valo': { endDays: 1 }, 'fi1-ymp-turvataidot': { endDays: 1 }, 'fi1-ymp-ruoka': { endDays: 1 },
    'fi1-ymp-talvi': { endDays: 1 }, 'fi1-ymp-tekniikka': { endDays: 1 }, 'fi1-ymp-vesi': { endDays: 1 }, 'fi1-ymp-elaimet': { endDays: 1 }, 'fi1-ymp-kevat': { endDays: 1 }, 'fi1-ymp-pihakartta': { endDays: 1 },
    'fi1-yht-luokka': { endDays: 1 }, 'fi1-yht-perhe-ja-vanha-aika': { endDays: 1 }, 'fi1-yht-talven-juhlat': { endDays: 1 }, 'fi1-yht-media-ja-raha': { endDays: 1 }, 'fi1-kat-ihmettely': { endDays: 1 }, 'fi1-yht-kevaan-juhlat': { endDays: 1 },
  },
  PLANS: [{
    id: 'plan-1-science', slug: 'vuosisuunnitelma-ymparistooppi-1-luokka', grade: '1', subject: 'science',
    title: 'Ympäristöoppi, 1. luokka: vuosisuunnitelma {weeks} kouluviikolle',
    metaTitle: 'Ympäristöopin vuosisuunnitelma, 1. luokka',
    metaDescription: 'Ympäristöopin vuosisuunnitelma 1. luokalle: {units} jaksoa syksyn metsästä kevään pihakarttaan, noin {weeks} kouluviikkoa, oppitunnit ja arkit viikoittain.',
    units: ['fi1-ymp-koulutie', 'fi1-ymp-syksy', 'fi1-ymp-keho', 'fi1-ymp-valo', 'fi1-ymp-turvataidot', 'fi1-ymp-ruoka', 'fi1-ymp-talvi', 'fi1-ymp-tekniikka', 'fi1-ymp-vesi', 'fi1-ymp-elaimet', 'fi1-ymp-kevat', 'fi1-ymp-pihakartta'],
  }, {
    id: 'plan-1-social', slug: 'vuosisuunnitelma-katsomusaineet-ja-yhteiskunta-1-luokka', grade: '1', subject: 'social',
    title: 'Yhteiskunta ja katsomusaineet, 1. luokka: vuosisuunnitelma {weeks} kouluviikolle',
    metaTitle: 'Katsomusaineet ja yhteiskunta, 1. luokka: vuosi',
    metaDescription: 'Vuosisuunnitelma 1. luokalle: {units} jaksoa ryhmäytymisestä juhliin, mediaan ja yhteiseen ihmettelyyn, noin {weeks} kouluviikkoa, oppitunnit ja arkit viikoittain.',
    units: ['fi1-yht-luokka', 'fi1-yht-perhe-ja-vanha-aika', 'fi1-yht-talven-juhlat', 'fi1-yht-media-ja-raha', 'fi1-kat-ihmettely', 'fi1-yht-kevaan-juhlat'],
  }],
  OPT: {
    // the first copies stand in the speaking unit of äidinkieli (fi1-ai-puhe) already
    'monta-tunnetta-samaan-aikaan': { prefer: ['g1969-3', 'g1969-4', 'g1969-7', 'g1969-12'] },
    // the harder copies of the treasure map use the compass, which 1. luokka has not met
    'kerro-reitti-ja-loyda-aarre': { tool: 'arrow-strip', noHard: ['G1-528', 'G1-529'], // the maths unit fi1-ma-ohjelmointi hands out the other copies
      prefer: ['metsan-elaimet-g1528-5', 'kevat-g1528-4', 'helppo-ranta-g1528-5', 'kesa-g1529-2', 'vaatteet-g1529-5', 'helppo-lentavat-asiat-g1529-2'] },
  },
};
