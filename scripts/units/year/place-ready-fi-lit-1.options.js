'use strict';
// Äidinkieli ja kirjallisuus, 1. luokka (2026-12-25). What the batch decides: words, hours, levels, tools, readers. See place-ready-fi-units.js.
const U = {};
const F = (...ids) => ids.map((x) => 'minikirjat-k628-' + x);
const T = (...ids) => ids.map((x) => 'minikirjat-k629-' + x);
/** a reading hour: the class reads the first book, the ticket and the screen are the next two of the same vaihe or taso */
const first = (n, a, b, c, more = {}) => ({ prefer: [...F(a, b, c), 'minikirjat-k631-' + a], titles: { 'K-628': 'Tavutettu minikirja, vaihe ' + n, 'K-631': 'Lue ja juttele' }, exitType: 'K-628', ...more });
const pict = (n, a, b, c, more = {}) => ({ prefer: [...T(a, b, c), 'minikirjat-k631-' + a], titles: { 'K-629': 'Kuvallinen minikirja, taso ' + n, 'K-631': 'Lue ja juttele' }, exitType: 'K-629', ...more });
module.exports = {
  lists: ['fi-literacy-1'], grade: '1', UNITS: { ...U, 'fi1-ai-juhla': { ...(U['fi1-ai-juhla'] || {}), endDays: 1 } },
  PLANS: [{
    id: 'plan-1-literacy', slug: 'vuosisuunnitelma-aidinkieli-1-luokka', grade: '1', subject: 'literacy',
    title: 'Äidinkieli ja kirjallisuus, 1. luokka: vuosisuunnitelma {weeks} kouluviikolle',
    metaTitle: 'Äidinkielen vuosisuunnitelma, 1. luokka',
    metaDescription: 'Äidinkielen vuosisuunnitelma 1. luokalle: {units} jaksoa ensimmäisistä kirjaimista kevätjuhlaan, noin {weeks} kouluviikkoa, oppitunnit ja minikirjat jaksoittain.',
    units: ['fi1-ai-kirjaimet-1', 'fi1-ai-puhe', 'fi1-ai-kirjaimet-2', 'fi1-ai-lukuhetki', 'fi1-ai-kirjaimet-3', 'fi1-ai-tavut', 'fi1-ai-lorut', 'fi1-ai-pitkat-aanteet', 'fi1-ai-sanat', 'fi1-ai-lauseet', 'fi1-ai-tekstaus', 'fi1-ai-tarinat', 'fi1-ai-kirjoitan', 'fi1-ai-tieto', 'fi1-ai-merkitykset', 'fi1-ai-juhla'],
    free: [{ week: 1, what: 'start' }, { week: 19, what: 'middle' }, { week: 37, what: 'end' }, { week: 38, what: 'spare' }],
  }],
  OPT: {
    // 1 ensimmäiset kirjaimet: a i u s, o l e
    '1:letter-sound-intro': { planDays: 4, tool: 'letter-studio' },
    '1:handwriting-start-and-line': { planDays: 2, tool: 'letter-studio' },
    '1:word-families-syllable-reading': { planDays: 2, tool: 'blending-board' },
    'kirjaimet-o-l-ja-e': { planDays: 3, tool: 'letter-studio' },
    'K:word-picture-match': { planDays: 2 },
    'minikirjat-vaihe-2': first(2, 'isosusi', 'alijalelu', 'lilaosaa'),
    'K:segment-phonemes': { tool: 'sound-boxes' },
    // 2 puhe
    '1:talk-rules': { planDays: 2 }, '1:show-and-tell': { planDays: 2 }, '1:follow-oral-instructions': { planDays: 2 }, '1:opinion-and-reason': { planDays: 2 },
    'minikirjat-vaihe-2-parin-kanssa': first(2, 'susijaaasi', 'isolasi', 'elojaisosali'),
    // 3 n m, t r, ä k
    'kirjaimet-n-ja-m': { planDays: 3, noHard: ['G1-714'], tool: 'letter-studio' }, 'kirjoitan-sanoja-n-ja-m': { planDays: 2, core: { 'G1-714': 3 }, tool: 'letter-tiles' },
    'minikirjat-vaihe-3': first(3, 'lumisulaa', 'omanimi', 'elsanuni'),
    'kuuluuko-n-sanassa': { titles: { 'K-325': 'Äänne sanan sisällä' }, prefer: ['viikon-kirjain-k325', 'viikon-kirjain-k325-13-m', 'viikon-kirjain-helppo-k325-23-n', 'viikon-kirjain-vaikea-k325-33-n'] },
    'kirjaimet-t-ja-r': { planDays: 3, noHard: ['G1-716'], tool: 'letter-studio' }, 'rakenna-sana-t-ja-r': { planDays: 2, core: { 'G1-716': 3 }, tool: 'letter-tiles' },
    'minikirjat-vaihe-4': first(4, 'ainoui', 'matojalintu', 'raisamaalaa'),
    'kuuluuko-t-sanassa': { titles: { 'K-325': 'Äänne sanan sisällä' }, prefer: ['viikon-kirjain-k325-2-t', 'viikon-kirjain-k325-16-r', 'viikon-kirjain-helppo-k325-24-t', 'viikon-kirjain-vaikea-k325-34-t'] },
    'kirjaimet-a-ja-k': { planDays: 3, tool: 'letter-studio' },
    'minikirjat-vaihe-5': first(5, 'kanikarkaa', 'akijakeksi', 'aitikatso'),
    // 4 lukuhetki
    '1:book-talk': { planDays: 2 }, '1:story-sequencing': { planDays: 2, tool: 'story-line' }, '1:borrow-a-library-book': { planDays: 2 }, '1:show-a-story-your-way': { planDays: 2 },
    'minikirjat-vaiheet-3-5': first(5, 'mikaseon', 'kesajakeinu', 'kukaonmarka'),
    // 5 p v, h j, y ö d
    'kirjaimet-p-ja-v': { planDays: 2, tool: 'letter-studio' }, 'minikirjat-vaihe-6': first(6, 'paavojapipo', 'vauvanauraa', 'koulualkaa'),
    'kirjaimet-h-ja-j': { planDays: 2, tool: 'letter-studio' }, 'minikirjat-vaihe-7': first(7, 'juhohiihtaa', 'hiirijajuusto', 'maijajasieni'),
    'kirjaimet-y-o-ja-d': { planDays: 3, tool: 'letter-studio' }, 'minikirjat-vaihe-8': first(8, 'pyryjalyhty', 'kylmaloyly', 'vainoloytaakoyden'),
    '1:front-or-back-vowel': { planDays: 2, prefer: ['kielellinen-tietoisuus-g1001', 'kielellinen-tietoisuus-g1001-3'] }, 'K:vowels-consonants': { prefer: ['kirjaintuntemus-k230-2', 'kirjaintuntemus-k230-5'] }, 'K:cvc-build': { tool: 'letter-tiles' }, '1:phoneme-boxes': { tool: 'sound-boxes' }, 'K:alphabet-order': { planDays: 2 },
    // 6 tavut
    'tavutaulukko-lue-tavuja': { tool: 'blending-board' }, 'yhdista-tavut-sanaksi': {}, '1:syllables-split': { planDays: 2, prefer: ['tavutus-vaatteet-g1305-2', 'tavutus-kevat-g1305-6'], tool: 'syllable-splitter' },
    'minikirjat-tavuviivoin-ja-ilman': first(8, 'hyvaayotaeevi', 'taysisyli', 'poytaontyhja'),
    'umpitavut-tavu-paattyy-konsonanttiin': { planDays: 2 }, 'kuvalliset-minikirjat-taso-a': pict('A', 'silmasuujamina', 'kukaoniso', 'missaruokaon'),
    'puuttuva-tavu-ja-tavusekoitus': { types: ['G1-327', 'G1-326'] }, 'kaksi-vai-kolme-tavua': { types: ['G1-313', 'G1-328'], exitType: 'G1-328' },
    // 7 lorut
    'riimiketjut-ja-lorun-viimeinen-sana': { prefer: ['riimisanat-g1344-6', 'riimisanat-g1344-4'] },
    'loruja-ja-pienia-runoja': { planDays: 2 }, '1:riddles': { planDays: 2 }, '1:write-in-the-style-of': { planDays: 2 }, '1:recite-poem': { planDays: 2 },
    'minikirja-joulu-tulee': pict('C', 'joulutulee', 'uloslumeen', 'siilintalvi'),
    // 8 pitkät äänteet
    // fi-defects: G1-380 level 3 and G1-394 levels 1 and 2 must not stand in a lesson
    '1:digraphs': { noHard: ['G1-380'] }, 'missa-kohdassa-pitka-vokaali-kuuluu': { core: { 'G1-394': 3 }, noEasy: ['G1-394'] },
    '1:first-double-consonants': { planDays: 2 }, 'viikon-kaksoiskonsonantti': { titles: { 'G1-311': 'Viikon kaksoiskonsonantti' } },
    'minikirjat-vaihe-9': first(9, 'mummonpulla', 'kissajahissi', 'hassukello'), '1:tuli-tuuli-tulli': { planDays: 2 },
    'minikirjat-vaihe-10': first(10, 'kissajapallo', 'kukasoikakun', 'hattulentaa'), 'kaksi-vokaalia-samassa-tavussa-ai-oi': { planDays: 2, tool: 'letter-studio' }, '1:ng-and-nk': { planDays: 2 },
    // 9 sanat
    'yhdista-sana-ja-kuva': { tool: 'picture-word-wall' }, '1:spell-picture-words': { tool: 'letter-tiles' }, 'kirjoita-kuvan-sana': { prefer: ['kirjoita-kuvan-sana-huonekalut-mv-g1260-2'] },
    'minikirjat-vaihe-11': first(11, 'oravajaomena', 'lapanenhukassa', 'sateellametsassa'), 'minikirjat-vaihe-12': first(12, 'haluankoiran', 'vihreaovi', 'pimeametsa'),
    'sanelu-kirjoitan-sanoja-kuulemani-mukaan': { planDays: 2, tool: 'dictation-desk' },
    // 10 lauseet (every core page of G1-249 has a word with b or f: the first level, which holds a clean copy, is the page of the hour)
    '1:read-and-follow': { prefer: ['lue-ja-tee-merielama-g1338-3', 'lue-ja-tee-lelut-g1338-5'] }, 'totta-vai-tarua-lue-ja-tarkista': { prefer: ['lue-ja-tee-saa-g1341-3', 'lue-ja-tee-huonekalut-g1341-4', 'lue-ja-tee-ranta-g1341-5'] }, '1:question-words': { prefer: ['kysymyssanat-g1353', 'kysymyssanat-g1353-3', 'kysymyssanat-g1353-4'] },
    '1:unscramble-sentence': { core: { 'G1-249': 1 }, noHard: ['G1-249'] },
    'K:capital-letter': { planDays: 2 }, 'minikirjat-vaihe-13': first(13, 'tyhjarengas', 'kengathukassa', 'kuningasnukkuu'),
    'kuvalliset-minikirjat-tasot-b-ja-c': pict('B', 'marjat', 'jarvella', 'oleniloinen'),
    // 11 tekstaus
    'K:letter-formation': { planDays: 2, tool: 'letter-studio' }, 'isot-kirjaimet-viivastolla': { planDays: 2, tool: 'letter-studio' }, 'vokaalit-seka-a-o-ja-a': { tool: 'letter-studio' },
    // the words of K-311 and K-290 stand in the drawing: these copies have no b, f or g (taught in the seventh lesson)
    'K:word-sentence-tracing': { prefer: ['sanojen-jaljentaminen-paasiainen-mv-k311-99', 'sanojen-jaljentaminen-maatilan-elaimet-k290-126', 'sanojen-jaljentaminen-vihannekset-k311-178'], noHard: ['K-311'] },
    'minikirjat-vaihe-14': first(14, 'kilpikonnakarkaa', 'muurahaisenmatka', 'perunoitamaasta'), 'b-f-ja-g-seka-vieraat': { planDays: 2, tool: 'letter-tiles' },
    'minikirjat-vaihe-15': first(15, 'bussieitule', 'robottieitottele', 'sofianfarkut'),
    // 12 tarinat
    '1:story-key-details': { planDays: 2 }, '1:retell-and-lesson': { planDays: 2 }, '1:characters-and-setting-in-a-play': { planDays: 2 }, '1:feeling-and-sense-words': { tool: 'feelings-check-in' },
    'minikirjat-vaihe-16': first(16, 'traktorijumissa', 'kolmeporkkanaa', 'lamppusammuu'), 'pieni-kirja-ja-juttelu': pict('D', 'lentavalettu', 'pyoraonrikki', 'naapurinkoira'),
    // 13 kirjoitan
    '1:write-about-myself': { planDays: 2 }, '1:story-writing': { planDays: 2 }, 'kirjoitan-postikortin': { planDays: 2 }, 'minikirja-ja-oma-sivu': pict('D', 'maalaammemetsan', 'torilla', 'soitammeyhdessa'),
    // 14 tieto
    '1:info-text-key-details': { planDays: 2 }, '1:research-card': { planDays: 2 }, '1:all-about-a-topic': { planDays: 2 }, 'minikirjat-elaimista-ja-luonnosta': pict('E', 'mehilainen', 'kukakasvaalammessa', 'oravanvarasto'),
    // 15 merkitykset
    '1:opposites': { planDays: 2 }, '1:root-words': { planDays: 2 }, 'minikirjat-vaihe-17': first(17, 'polkupyoralainassa', 'jaakaapinovi', 'kesamokinsalaisuus'),
    // 16 juhla
    '1:greeting-card': { planDays: 2 }, '1:spring-party-programme': { planDays: 2 }, 'kesan-lukupino': pict('E', 'heiluvahammas', 'laskenlampaat', 'kukapelkaadinoa'),
  },
};
// Before the lesson "B, F ja G sekä vieraat" no page may ask for b, f, g or a loan letter (2026-12-25): the copies that print or ask for one
// (drafts/untaught.json, made by alt.js from the live pages and their keys) are avoided by every lesson before it.
{
  // the list and the pages file are read beside this file: in the repo they lie in lists/ and here
  const fs = require('fs'), path = require('path'), at = (...p) => p.map((x) => path.join(__dirname, x)).find((x) => fs.existsSync(x));
  const list = JSON.parse(fs.readFileSync(at('../../../frontend/content/units/lists/fi-literacy-1.json', 'fi-literacy-1.json'), 'utf8')).units, bad = require('./fi-lit-1-untaught.json'), O = module.exports.OPT;
  let done = false;
  for (const u of list) for (const l of u.points) {
    const k = l.id || l.point; if (k === 'b-f-ja-g-seka-vieraat') done = true;
    const b = done ? [] : bad.filter((s) => (l.types || []).some((t) => new RegExp('-' + t.replace('-', '').toLowerCase() + '(-|$)').test(s)));
    if (b.length) { O[k] = O[k] || {}; O[k].avoid = (O[k].avoid || []).concat(b); }
  }
}
