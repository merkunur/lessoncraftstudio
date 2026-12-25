/**
 * fi-lit-1-oikein.js: words, wrong spellings and cards for four pages of Batch fi-lit-1 (2026-12-24): G1-495, G1-519, G1-552, G1-510.
 * A wrong spelling is one a Finnish child writes: a long sound with one letter, a short one with two, a letter left out. It is never a
 * word of its own that would also fit the picture.
 */
'use strict';
module.exports = {
  PITKA: ['uuni', 'aasi', 'siili', 'saari', 'ruusu', 'käärme', 'kuu', 'päärynä', 'haarukka', 'hiiri', 'juusto', 'luumu', 'liima', 'suu', 'saappaat', 'seepra', 'tiikeri', 'tyyny', 'kiivi', 'viivain', 'kaali', 'laama'],
  /** words without a picture for the row of eight, four long and four short for each copy */
  PITKAT: ['tuuli', 'suuri', 'kuuma', 'viisi', 'niitty', 'piiri', 'riisi', 'vaara', 'kaari', 'sääri', 'kuula', 'luuta', 'puuro', 'huuli', 'tyyni', 'vaaka', 'raaka', 'saavi', 'kiire', 'piikki'],
  LYHYTT: ['nimi', 'sana', 'katu', 'satu', 'meri', 'tori', 'lumi', 'kesä', 'mäki', 'tupa', 'sade', 'ilta', 'musta', 'halpa', 'kylä', 'rima', 'kone', 'valo', 'sata', 'pata'],
  LYHYT: ['susi', 'lasi', 'omena', 'lintu', 'nenä', 'muna', 'talo', 'norsu', 'silta', 'kala', 'käsi', 'kana', 'kissa', 'kello', 'kirja', 'kynä', 'mato', 'peruna', 'pallo', 'vene', 'juna', 'jalka', 'lahja', 'hevonen', 'orava', 'sukka', 'silmä', 'tähti', 'sormi', 'karhu', 'pilvi', 'pipo', 'pesä', 'järvi'],
  VPARI: [['kala', 'kaali'], ['lumi', 'luumu'], ['sana', 'saari'], ['pilvi', 'piiri'], ['kylä', 'tyyny'], ['pesä', 'pää'], ['susi', 'suuri'], ['rima', 'riisi'], ['nimi', 'niitty']],
  /** a sentence with one vowel of the wrong length; the word written right */
  VVIRHE: [['Hiri syö juustoa.', 'Hiiri'], ['Aino syö lumuja.', 'luumuja'], ['Pöydällä on rusu.', 'ruusu'], ['Kaala ui järvessä.', 'Kala'], ['Sili nukkuu lehtien alla.', 'Siili'], ['Leo etsii kyynää.', 'kynää'], ['Juuna tulee pian.', 'Juna'], ['Kana muni muunan.', 'munan'], ['Asi syö heinää.', 'Aasi'], ['Tikeri on suuri kissa.', 'Tiikeri'], ['Iisä ajaa autoa.', 'Isä'], ['Tuuli heiluttaa puta.', 'puuta'], ['Omeena putoaa puusta.', 'Omena'], ['Tyny on pehmeä.', 'Tyyny'], ['Vesii on kylmää.', 'Vesi']],
  KATSO: {
    1: ['kala', 'talo', 'sana', 'juna', 'muna', 'vene', 'käsi', 'kynä', 'lumi', 'pesä', 'nenä', 'susi', 'lasi', 'pipo', 'orava', 'omena', 'silta', 'lintu', 'karhu', 'pilvi', 'maito', 'auto', 'kivi', 'sormi', 'jalka'],
    2: ['kukka', 'pallo', 'kissa', 'matto', 'kello', 'saari', 'hiiri', 'uuni', 'takki', 'reppu', 'tyttö', 'hattu', 'kuuma', 'suuri', 'pullo', 'sukka', 'lokki', 'ruusu', 'siili', 'mökki', 'tyyny', 'hylly', 'viisi', 'kukko', 'lukko', 'juusto', 'luumu', 'kakku', 'lammas', 'kettu'],
    3: ['ikkuna', 'sammakko', 'mustikka', 'lusikka', 'perhonen', 'hevonen', 'aurinko', 'peruna', 'päärynä', 'haarukka', 'lepakko', 'tomaatti', 'kirsikka', 'vasikka', 'lautanen', 'sitruuna', 'mansikka', 'ystävä', 'tiistai', 'keittiö', 'raketti', 'makkara', 'simpukka', 'kirahvi', 'ämpäri'],
  },
  KVIRKE: ['Kissa istuu matolla.', 'Takki on uusi.', 'Hiiri asuu kolossa.', 'Pallo on repussa.', 'Uuni on kuuma.'],
  /** [right, wrong, wrong, -, level] */
  VAARIN: [
    ['kala', 'kaala', 'kla', 1], ['juna', 'juuna', 'jna', 1], ['talo', 'taalo', 'tlo', 1], ['vene', 'veene', 'vne', 1], ['muna', 'munna', 'mna', 1], ['lasi', 'laasi', 'lsi', 1],
    ['kynä', 'kunä', 'knä', 1], ['silta', 'siilta', 'slta', 1], ['lintu', 'liintu', 'lntu', 1], ['nenä', 'neenä', 'nnä', 1], ['susi', 'sussi', 'ssi', 1], ['karhu', 'kahru', 'krhu', 1],
    ['pilvi', 'piilvi', 'pivi', 1], ['norsu', 'norssu', 'nosu', 1], ['jalka', 'jaalka', 'jlka', 1], ['sormi', 'soormi', 'srmi', 1], ['käsi', 'kääsi', 'ksi', 1],
    ['hiiri', 'hiri', 'hiirri', 2], ['reppu', 'repu', 'rppu', 2], ['tyttö', 'tytö', 'tyyttö', 2], ['ruusu', 'rusu', 'ruussu', 2], ['hattu', 'hatu', 'httu', 2], ['takki', 'taki', 'tkki', 2],
    ['juusto', 'justo', 'juuto', 2], ['aasi', 'asi', 'aassi', 2], ['luumu', 'lumu', 'luummu', 2], ['tyyny', 'tyny', 'tyynny', 2], ['mökki', 'möki', 'möökki', 2], ['nukke', 'nuke', 'nuukke', 2],
    ['lammas', 'lamas', 'lamma', 2], ['pullo', 'pulo', 'puullo', 2], ['käärme', 'kärme', 'kääme', 2],
    ['mustikka', 'mustika', 'musikka', 3], ['sammakko', 'samakko', 'sammako', 3], ['perhonen', 'pehonen', 'perhone', 3], ['haarukka', 'harukka', 'haaruka', 3], ['ikkuna', 'ikuna', 'ikkunna', 3],
    ['lusikka', 'lusika', 'luusikka', 3], ['päärynä', 'pärynä', 'päärnä', 3], ['hevonen', 'hevone', 'hevoonen', 3], ['peruna', 'pruna', 'peruuna', 3], ['tiikeri', 'tikeri', 'tiikerri', 3],
    ['makkara', 'makara', 'makkra', 3], ['sitruuna', 'sitruna', 'siitruuna', 3], ['lautanen', 'latanen', 'lautannen', 3], ['lepakko', 'lepako', 'lpakko', 3],
    ['pesä', 'peesä', 'psä', 1], ['pipo', 'piipo', 'ppo', 1], ['mato', 'maato', 'mto', 1], ['omena', 'omeena', 'omna', 1], ['orava', 'oraava', 'orva', 1], ['järvi', 'jäärvi', 'jrvi', 1], ['tähti', 'täähti', 'tähi', 1], ['kirja', 'kiirja', 'krja', 1], ['lapio', 'laapio', 'lpio', 1], ['avain', 'avaain', 'avan', 1], ['koira', 'koirra', 'koia', 1], ['auto', 'autto', 'ato', 1], ['hame', 'haame', 'hme', 1],
    ['siili', 'sili', 'siilli', 2], ['seepra', 'sepra', 'seeppra', 2], ['pöllö', 'pölö', 'pöölö', 2], ['mekko', 'meko', 'meekko', 2], ['lukko', 'luko', 'lkko', 2], ['kakku', 'kaku', 'kaakku', 2], ['kukko', 'kuko', 'kuukko', 2], ['kettu', 'ketu', 'keettu', 2], ['tikka', 'tika', 'tiikka', 2], ['toukka', 'touka', 'tokka', 2], ['hylly', 'hyly', 'hyylly', 2], ['teippi', 'teipi', 'teppi', 2], ['lippis', 'lipis', 'liippis', 2], ['noppa', 'nopa', 'nooppa', 2], ['maissi', 'maisi', 'massi', 2],
    ['kirahvi', 'kirahi', 'kiraahvi', 3], ['raketti', 'raketi', 'raaketti', 3], ['mansikka', 'mansika', 'masikka', 3], ['tomaatti', 'tomaati', 'tomatti', 3], ['leppäkerttu', 'lepäkerttu', 'leppäkertu', 3], ['kilpikonna', 'kilpikona', 'kilpikkonna', 3],
  ].map(([a, b, c, n]) => [a, b, c, null, n]),
  /** a sentence with one misspelled word; the word written right */
  VIRHEET: [['Repussa on kirja ja omna.', 'omena'], ['Lapset leikivät ulkona.', 'leikkivät'], ['Mumi keittää puuroa.', 'Mummi'], ['Lintu lentä pois.', 'lentää'], ['Aurinko paista tänään.', 'paistaa'], ['Koira haukuu pihalla.', 'haukkuu'], ['Leo pesee haampaat.', 'hampaat'], ['Orava kiipeä puuhun.', 'kiipeää'], ['Me syöme keittoa.', 'syömme'], ['Tytö hyppää korkealle.', 'Tyttö'], ['Talvella on kylmmä.', 'kylmä'], ['Syön aamulla purroa.', 'puuroa'], ['Kukka on punanen.', 'punainen'], ['Reppu on pöydälä.', 'pöydällä'], ['Isä ajaa autola töihin.', 'autolla']],
  /** [where, greeting, lines, to whom, wrong, from whom, wrong] */
  MATKA: [
    ['mökillä', 'Hei mummi!', ['Olen mökillä. Näin eilen siilin.', 'Terveisin Aino'], 'mummille', ['ukille', 'siilille'], 'Aino', ['mummi', 'Leo']],
    ['järvellä', 'Hei ukki!', ['Olen järvellä. Sain ison kalan!', 'Terveisin Leo'], 'ukille', ['kalalle', 'isälle'], 'Leo', ['ukki', 'Aino']],
    ['metsässä', 'Hei Noora!', ['Olen metsässä. Meillä on teltta.', 'Terveisin Aino'], 'Nooralle', ['Ainolle', 'mummille'], 'Aino', ['Noora', 'ukki']],
    ['kylässä', 'Hei äiti!', ['Olen kylässä. Saimme lettuja.', 'Terveisin Leo'], 'äidille', ['Leolle', 'ukille'], 'Leo', ['äiti', 'Aino']],
    ['leirillä', 'Hei kummi!', ['Olen leirillä. Laulamme joka ilta.', 'Terveisin Aino'], 'kummille', ['Leolle', 'äidille'], 'Aino', ['kummi', 'Leo']],
  ],
  KIRJE: [['Kaveri muutti toiseen kaupunkiin.'], ['Kirjoita vanhalle eskarikaverille.'], ['Ystävä asuu kaukana.'], ['Kiitä jotakuta lahjasta tai avusta.'], ['Kerro tutulle aikuiselle koulusta.']],
};
