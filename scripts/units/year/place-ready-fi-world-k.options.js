'use strict';
// Esiopetus: ympäristö, tekniikka and terveys (science), minä ja meidän yhteisömme with katsomuskasvatus and tunnetaidot (social), 2026-12-27. See place-ready-fi-units.js.
// Every choice was made with the text of the pages in view.
const SCI = ['fik-ymp-syksy', 'fik-ymp-ruoka', 'fik-ymp-valo', 'fik-ymp-keho', 'fik-ymp-talvi', 'fik-ymp-tutkijat', 'fik-ymp-tekniikka', 'fik-ymp-kevat', 'fik-ymp-turvassa'];
const SOC = ['fik-yht-ryhma', 'fik-yht-tunteet', 'fik-yht-perhe-ja-ennen', 'fik-yht-oikeudet', 'fik-kat-juhlat', 'fik-yht-lahella', 'fik-yht-media-ja-kauppa', 'fik-yht-kohti-koulua'];
module.exports = {
  lists: ['fi-science-k', 'fi-social-k'], grade: 'K',
  UNITS: Object.fromEntries([...SCI, ...SOC].map((id) => [id, { endDays: 1 }])),
  PLANS: [{
    id: 'plan-k-science', slug: 'vuosisuunnitelma-ymparisto-ja-terveys-esiopetus', grade: 'K', subject: 'science',
    title: 'Ympäristö, tekniikka ja terveys, esiopetus: vuosisuunnitelma {weeks} viikolle',
    metaTitle: 'Esiopetuksen vuosisuunnitelma: luonto ja terveys',
    metaDescription: 'Esiopetuksen vuosisuunnitelma: {units} jaksoa syksyn metsästä pieniin tutkijoihin ja turvataitoihin, noin {weeks} viikkoa, tuokiot ja arkit viikoittain.',
    units: SCI,
  }, {
    id: 'plan-k-social', slug: 'vuosisuunnitelma-mina-ja-meidan-yhteisomme-esiopetus', grade: 'K', subject: 'social',
    title: 'Minä ja meidän yhteisömme, esiopetus: vuosisuunnitelma {weeks} viikolle',
    metaTitle: 'Minä ja meidän yhteisömme: vuosisuunnitelma',
    metaDescription: 'Esiopetuksen vuosisuunnitelma: {units} jaksoa ryhmäytymisestä tunnetaitoihin, juhliin, mediaan ja koulun aloitukseen, noin {weeks} viikkoa, tuokiot viikoittain.',
    units: SOC,
  }],
  OPT: {
    // copies 4, 9 and 14 show rolls and 5 (the exit page) flat bread; the others show the baking of one season
    'P:baking-steps': { prefer: ['k987-4', 'k987-5', 'k987-9', 'k987-14'] },
    // the autumn forest: copies 1, 6 and 11; the exit page is copy 5, which fits every season (copy 2 is the spring walk)
    'P:forest-bingo': { prefer: ['bingo-k998', 'k998-5', 'k998-6', 'k998-11'] },
    // the language lane teaches with copies 1, 2, 6, 11 of these two sheets: other copies here
    'K:words-affect-others': { prefer: ['k081-3', 'k081-4', 'k081-7', 'k081-12'] },
    'K:ways-to-send-a-message': { prefer: ['k739-4', 'k739-5', 'k739-8', 'k739-13'] },
    'P:our-flag': { avoid: ['k156-2', 'k156-7'] },
  },
};
