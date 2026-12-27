'use strict';
// Ympäristöoppi (with terveystieto, tunne- ja turvataidot) and yhteiskunta with katsomusaineet, 3. luokka (2026-12-27). See place-ready-fi-units.js.
// Every choice was made with the text of the pages in view.
const SCI = ['fi3-ymp-metsa', 'fi3-ymp-elaimet', 'fi3-ymp-keho', 'fi3-ymp-turvataidot', 'fi3-ymp-avaruus', 'fi3-ymp-aineet', 'fi3-ymp-energia', 'fi3-ymp-voimat', 'fi3-ymp-tekniikka', 'fi3-ymp-saa', 'fi3-ymp-suomi', 'fi3-ymp-kestava', 'fi3-ymp-pyora', 'fi3-ymp-vedet'];
const SOC = ['fi3-yht-esihistoria', 'fi3-kat-pohdimme', 'fi3-yht-suomi', 'fi3-kat-suomessa', 'fi3-yht-oikeudet', 'fi3-yht-kotiseutu', 'fi3-yht-media-ja-raha'];
module.exports = {
  lists: ['fi-science-3', 'fi-social-3'], grade: '3',
  UNITS: Object.fromEntries([...SCI, ...SOC].map((k) => [k, { endDays: 1 }])),
  PLANS: [{
    id: 'plan-3-science', slug: 'vuosisuunnitelma-ymparistooppi-3-luokka', grade: '3', subject: 'science',
    title: 'Ympäristöoppi, 3. luokka: vuosisuunnitelma {weeks} kouluviikolle',
    metaTitle: 'Ympäristöopin vuosisuunnitelma, 3. luokka',
    metaDescription: 'Ympäristöopin vuosisuunnitelma 3. luokalle: {units} jaksoa metsästä Itämereen, kehosta sähköön ja Suomen karttaan, noin {weeks} kouluviikkoa, oppitunnit ja arkit.',
    units: SCI,
  }, {
    id: 'plan-3-social', slug: 'vuosisuunnitelma-yhteiskunta-ja-katsomusaineet-3-luokka', grade: '3', subject: 'social',
    title: 'Yhteiskunta, historia ja katsomusaineet, 3. luokka: vuosisuunnitelma {weeks} kouluviikolle',
    metaTitle: 'Katsomusaineet ja yhteiskunta, 3. luokka: vuosi',
    metaDescription: 'Vuosisuunnitelma 3. luokalle: {units} jaksoa kivikaudesta itsenäiseen Suomeen, katsomuksista kotiseutuun, mediaan ja rahaan, noin {weeks} kouluviikkoa.',
    units: SOC,
  }],
  OPT: {
    // the reading unit fi3-ai-verkko holds the first copies of the message without a face
    'ryhmaviesti': { prefer: ['tunnetaidot-g3816-4', 'tunnetaidot-g3816-5', 'tunnetaidot-g3816-3', 'tunnetaidot-helppo-g3816-8', 'tunnetaidot-vaikea-g3816-13'], avoid: ['tunnetaidot-g3816', 'tunnetaidot-g3816-2', 'tunnetaidot-helppo-g3816-6', 'tunnetaidot-vaikea-g3816-11'] },
  },
};
