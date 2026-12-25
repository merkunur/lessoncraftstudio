'use strict';
// Äidinkieli ja kirjallisuus, 2. luokka (2026-12-26). What the batch decides: words, hours, levels, tools, readers. See place-ready-fi-units.js.
const F = (...ids) => ids.map((x) => 'minikirjat-k628-' + x);
const T = (...ids) => ids.map((x) => 'minikirjat-k629-' + x);
/** a reading hour: the class reads the first book, the ticket and the screen are the next two of the same hour */
const first = (n, a, b, c, more = {}) => ({ prefer: [...F(a, b, c), 'minikirjat-k631-' + a], titles: { 'K-628': 'Tavutettu minikirja, ' + n, 'K-631': 'Lue ja juttele' }, exitType: 'K-628', ...more });
const pict = (n, a, b, c, more = {}) => ({ prefer: [...T(a, b, c), 'minikirjat-k631-' + a], titles: { 'K-629': 'Kuvallinen minikirja, ' + n, 'K-631': 'Lue ja juttele' }, exitType: 'K-629', ...more });
const two = { planDays: 2 };
module.exports = {
  lists: ['fi-literacy-2'], grade: '2', UNITS: {},
  PLANS: [{
    id: 'plan-2-literacy', slug: 'vuosisuunnitelma-aidinkieli-2-luokka', grade: '2', subject: 'literacy',
    title: 'Äidinkieli ja kirjallisuus, 2. luokka: vuosisuunnitelma {weeks} kouluviikolle',
    metaTitle: 'Äidinkielen vuosisuunnitelma, 2. luokka',
    metaDescription: 'Äidinkielen vuosisuunnitelma 2. luokalle: {units} jaksoa lukemisen keinoista omaan esitelmään, noin {weeks} kouluviikkoa, oppitunnit ja minikirjat jaksoittain.',
    units: ['fi2-ai-lukeminen', 'fi2-ai-kesto', 'fi2-ai-tavutus', 'fi2-ai-virke', 'fi2-ai-puhe', 'fi2-ai-kirjat', 'fi2-ai-sadut-runot', 'fi2-ai-yhdyssanat', 'fi2-ai-tarina', 'fi2-ai-sanat', 'fi2-ai-tieto', 'fi2-ai-ohje-kirje', 'fi2-ai-kasiala', 'fi2-ai-kieli', 'fi2-ai-media', 'fi2-ai-oppiminen'],
    free: [{ week: 1, what: 'start' }, { week: 19, what: 'middle' }, { week: 37, what: 'end' }, { week: 38, what: 'spare' }],
  }],
  OPT: {
    // 1 lukemisen keinot (elokuu)
    '2:reading-in-phrases': { ...two, tool: 'reading-easel' },
    'minikirjat-vaiheet-15-ja-16': first('vaiheet 15 ja 16', 'gorillajabanaani', 'prinssijasammakko', 'danieljafagotti'),
    '2:hard-words-detective': two, '2:questions-on-and-between-lines': two,
    'kuvalliset-minikirjat-lukuparin-kanssa': pict('taso E', 'mummolakaupungissa', 'minnetamamenee', 'pallolatakossa'),
    // 2 yksi vai kaksi kirjainta (syyskuu)
    '2:short-or-long-vowel': two, 'minikirjat-perunamaa-ja-nuotio': pict('taso E', 'hyvastiperuna', 'nuotiolla', 'ukkonen'),
    '2:spelling-rules': two, 'm-n-r-ja-s-yksi': two, 'kumpi-on-oikein-lajittele-sanat': { ...two, titles: { 'G2-324': 'Kumpi on oikein: yksi vai kaksi?' } },
    'minikirjat-koulupaivasta': pict('taso E', 'palohalytys', 'terveydenhoitajalla', 'siskonlaksyt'),
    '2:vowel-length-word-pairs': two, 'kukka-ja-kukat-kaksoiskonsonantti-lyhenee': two, '2:dictation-vowel-length': two,
    'valitsen-minikirjan-ja-perustelen': pict('taso F', 'kukakulkipihalla', 'koiratoissa', 'apuatulee'),
    // 3 tavutus, äng-äänne, pitkät sanat (lokakuu)
    '2:syllable-rules': two, 'tavupalapeli-kokoa-sanat': { tool: 'syllable-splitter' },
    'minikirjat-vaihe-17-pitkat-sanat': first('vaihe 17', 'makuupussimetsassa', 'sadetakkijasaappaat', 'pizzapalaauunissa'),
    '2:word-monsters': two, '2:nk-to-ng': two, '2:vowel-harmony': two,
    'minikirjat-syysmetsasta': pict('taso F', 'kolmetuttuapuuta', 'missarastion', 'minnesarvetkatosivat'),
    // 4 virke (loka-marraskuu)
    '2:sentence-boundaries': two, '2:sentence-types': two, '2:expansion-test': two,
    'minikirjan-kysymykset': pict('taso F', 'kukasammuttikuun', 'valomerella', 'vaarinsatalehmaa'),
    // 5 puhe (marraskuu)
    '2:tell-an-event-orally': { ...two, tool: 'story-line' }, '2:build-on-others-talk': two, '2:give-oral-instructions': two, '2:words-do-something': two,
    'minikirja-aaneen-ryhmalle': pict('taso F', 'merellakouluun', 'millainensaatanaanon', 'mistareiattulivat'),
    // 6 kirjat (marraskuu)
    '2:read-and-answer': {}, '2:two-versions-of-a-tale': two, '2:library-visit': two, '2:book-profile': two,
    'minikirjat-jannittava-ilta': pict('taso G', 'pimeatalo', 'nosturiikkunantakana', 'minuuttiaikaa'),
    'minikirjat-pihan-elaimista-talven-tullen': pict('taso G', 'piikikasvieras', 'karhunvuosi', 'kaupunkineulasista'),
    // 7 sadut, runot, kiusankappaleet (marras-joulukuu)
    '2:fairy-tale-features': two, '2:play-a-character': two, '2:write-short-fairy-tale': two, 'lausun-runon': two,
    'minikirjat-vanhoja-tarinoita-uudelleen': pict('taso G', 'kettujakarhukalassa', 'tulikettu', 'rouvanokka'),
    'minikirjat-esirippu-aukeaa': pict('taso G', 'kuiskaaja', 'yokoulu', 'kaksikynttilaa'),
    // 8 tarina (joulukuu, tammikuu)
    '2:describe-a-picture': two, '2:retell-with-starters': { ...two, tool: 'story-line' }, 'noppatarina-noppa-keksii-aiheen': two, '2:story-beginning-ending': two, '2:describe-a-character': two, '2:plan-story-map': two, '2:write-story-three-parts': { planDays: 3 }, '2:revise-edit-story': two,
    'minikirjat-ennen-joulua': pict('tasot E ja G', 'vielamontayota', 'piparit', 'lapasenarvoitus'),
    'minikirjan-alku-ja-loppu': pict('taso G', 'uusitulokas', 'milloinkonelaskeutuu', 'mumminuusipyora'),
    'minikirjat-matkalla-talvella': pict('taso G', 'yojunapohjoiseen', 'saunavuoro', 'kenenporo'),
    // 9 yhdyssanat, aakkoset (tammi-helmikuu)
    '2:compound-words': two, 'viimeinen-osa-kertoo-mika-se-on': two, '2:compound-or-two-words': two, '1:alphabetical-order': two, 'etsi-jarjesta-ja-kirjoita-aakkoset': two,
    'minikirjat-lumesta': pict('tasot F ja G', 'norpanlumipesa', 'hiihtopaiva', 'lumilinna'),
    // 10 sanat (helmikuu)
    '2:two-meanings-in-sentences': two, '2:describe-precisely-with-adjectives': two,
    'minikirjat-ystavanpaivasta-ja-laskiaisesta': pict('tasot E ja F', 'punainenkuori', 'laskiainen', 'haat'),
    'minikirjat-kirjojen-maailmasta': pict('taso H', 'virhesivullayhdeksan', 'kissajokakuunteli', 'luuautotallissa'),
    // 11 tieto (maaliskuu)
    '2:animal-fact-file': { titles: { 'G2-339': 'Metsän eläimet: ympyröi oikeat tiedot', 'G2-340': 'Metsän eläimet: eläinkortti sanapankin avulla' } },
    'elainkortista-omiksi-virkkeiksi': { ...two, titles: { 'G2-341': 'Metsän eläimet: kirjoita kolme lausetta' } }, '2:compare-two-animals': two, '2:draft-facts-closing': two,
    'minikirjat-suomen-villielaimista': pict('taso H', 'neljapoikasta', 'susisuomessa', 'kukahuutaapimeassa'),
    'minikirjat-planeetoista-ja-tuulesta': pict('taso H', 'minnelomalle', 'puuroatuulesta', 'jokilahteemerelle'),
    // 12 ohje, kirje (maalis-huhtikuu)
    '2:write-an-instruction': two, '2:write-an-invitation': two, '2:friendly-letter': two, '2:animal-poster': two,
    'minikirjat-paasiaisen-ajasta': pict('tasot E ja G', 'kukasoirairuohon', 'virpojat', 'huuhuhuu'),
    'minikirjat-kirje-ja-posti': pict('taso I', 'kirjeamerikasta', 'postiylijaan', 'yksimutteriyli'),
    // 13 käsiala, näppäimet, sanelu (huhtikuu)
    '2:copy-correctly': two, '2:practise-learning-words': two, '2:typing-fluency': two, '2:sentence-dictation': two, '2:fair-copy': two,
    'minikirjat-koodi-ja-lihakset': pict('taso H', 'kooditaululla', 'bussikarkaa', 'herrakolinen'),
    // 14 kieli (huhti-toukokuu)
    '2:spoken-and-written-language': two, '2:dialects-ikke': two, '2:languages-around-us': two, '2:body-language-and-views': two, '2:voice-and-effect': two,
    'minikirjat-mie-olen-eero': pict('taso F', 'mieoleneero', 'hyvaavappua', 'yksipaaskynen'),
    'minikirjat-laulusta-ja-sormilla-lukemisesta': pict('taso I', 'tohtorijokakuunteli', 'valaanuusilaulu', 'valotpois'),
    // 15 media (toukokuu)
    'teen-sarjakuvan': two, '2:digital-story': two, '2:game-rules': two, '2:present-with-cue-cards': two, '2:publish-and-share': two,
    'minikirjat-jannitysta-ja-pelia': pict('taso I', 'yovahdinkauhu', 'bubituleepeliin', 'koysipitaa'),
    'minikirjasta-esitelmaksi': pict('taso I', 'kukaseurasiketa', 'lohenportaat', 'kuusitoistaaamua'),
    // 16 luen jo sujuvasti (toukokuu)
    '2:read-aloud-with-marks': two, '2:repeated-reading': two, '2:before-during-after-reading': two, '2:my-practice-plan': two,
    'minikirjat-kahden-sukupolven-tarinat': pict('taso I', 'koulumatkakasvaa', 'mattomuistaa', 'mumminsalainenpaikka'),
    'kesan-lukupino-2-luokka': pict('tasot F ja I', 'unikekolentaamereen', 'yoilmanpimeaa', 'kukaantoijarvellenimen'),
  },
};
// copies that fit the week (no winter text in May, no summer text in January)
const PREFER = {
  '2:pictures-in-the-head': ['g2713', 'g2713-3'], '2:partner-reading': ['g2654', 'g2654-5'],
  '2:discussion-roles': ['g2657-4', 'g2657-2'], '2:build-on-others-talk': ['g2727', 'g2727-3', 'g2727-5'], '2:give-oral-instructions': ['g2732', 'g2732-3', 'g2732-5'],
  '2:story-beginning-ending': ['g2733', 'g2733-4', 'g2733-5', 'g2733-14'], '2:plan-story-map': ['g2735', 'g2735-3'], '2:write-story-three-parts': ['g2736', 'g2736-5', 'g2736-3', 'g2736-14'],
  '2:plural-nouns': ['g2349', 'g2349-2', 'g2349-4'],
  '2:write-an-instruction': ['g2741', 'g2741-4', 'g2741-5', 'g2741-9'], '2:copy-correctly': ['g2642', 'g2642-2', 'g2642-3', 'g2642-12'], '2:fair-copy': ['g2919', 'g2919-4', 'g2919-5'],
  'teen-sarjakuvan': ['g1507', 'g1507-3', 'g1507-2'], '2:digital-story': ['g2012-2', 'g2012-4', 'g2012-3'], '2:talk-about-a-film': ['g2013-3', 'g2013-5', 'g2013-4'], '2:game-rules': ['g2014', 'g2014-3', 'g2014-4'],
  '2:repeated-reading': ['g2763', 'g2763-3', 'g2763-4', 'g2763-12'], '2:before-during-after-reading': ['g2874', 'g2874-3', 'g2874-4', 'g2874-13'],
  'lue-ja-vastaa-oikein-vai-vaarin': ['g1504', 'g1505', 'g1504-5', 'g1505-2', 'g1504-12'],
};
for (const [k, v] of Object.entries(PREFER)) module.exports.OPT[k] = { ...(module.exports.OPT[k] || {}), prefer: v };
