'use strict';
// Äidinkieli ja kirjallisuus, 3. luokka (2026-12-27). What the batch decides: words, hours, levels, tools, readers, copies that fit the week. See place-ready-fi-units.js.
/** a reading hour: the class reads the first book, the ticket and the screen are the next two of the same hour */
const pict = (n, a, b, c, more = {}) => ({ prefer: [a, b, c].map((x) => 'minikirjat-k629-' + x).concat('minikirjat-k631-' + a), titles: { 'K-629': 'Kuvallinen minikirja, ' + n, 'K-631': 'Lue ja juttele' }, exitType: 'K-629', ...more });
const two = { planDays: 2 }, three = { planDays: 3 };
module.exports = {
  lists: ['fi-literacy-3'], grade: '3',
  // one closing hour where the unit itself ends in performances or talks
  UNITS: { 'fi3-ai-puhe': { endDays: 1 }, 'fi3-ai-kielet': { endDays: 1 }, 'fi3-ai-runo-naytelma': { endDays: 1 }, 'fi3-ai-tieto': { endDays: 1 } },
  PLANS: [{
    id: 'plan-3-literacy', slug: 'vuosisuunnitelma-aidinkieli-3-luokka', grade: '3', subject: 'literacy',
    title: 'Äidinkieli ja kirjallisuus, 3. luokka: vuosisuunnitelma {weeks} kouluviikolle',
    metaTitle: 'Äidinkielen vuosisuunnitelma, 3. luokka',
    metaDescription: 'Äidinkielen vuosisuunnitelma 3. luokalle: {units} jaksoa kirjan valinnasta mielipidekirjoitukseen, noin {weeks} kouluviikkoa, oppitunnit ja kartoitukset jaksoittain.',
    units: ['fi3-ai-kirjat', 'fi3-ai-strategiat', 'fi3-ai-substantiivi', 'fi3-ai-sadut', 'fi3-ai-verbi', 'fi3-ai-sanaluokat', 'fi3-ai-tarina', 'fi3-ai-oikeinkirjoitus', 'fi3-ai-valimerkit', 'fi3-ai-puhe', 'fi3-ai-kielet', 'fi3-ai-kalevala', 'fi3-ai-runo-naytelma', 'fi3-ai-tieto', 'fi3-ai-sanat', 'fi3-ai-teksteja', 'fi3-ai-verkko'],
    free: [{ week: 1, what: 'start' }, { week: 19, what: 'middle' }, { week: 37, what: 'end' }, { week: 38, what: 'spare' }],
  }],
  OPT: {
    // 1 kirjat (elokuu)
    '3:find-a-book-in-the-library': two, '3:prepare-reading-aloud': { tool: 'reading-easel' },
    'minikirjat-kolme-pulmaa': pict('taso H', 'nallevaarassarepussa', 'sumussasoitrumpetti', 'avainvaillalukkoa'),
    // 2 strategiat (syyskuu)
    '3:context-clues': two,
    'minikirjat-miten-se-toimii': pict('taso H', 'tahtipolvenkorkeudella', 'kuvanurinpain', 'hissimaansisaan'),
    // 3 substantiivi ja adjektiivi (syys-lokakuu)
    '3:noun-four-forms': two, '3:what-the-ending-tells': two,
    // 4 sadut (lokakuu)
    'minikirjat-tarina-vai-tieto': pict('taso H', 'passimuurilla', 'vinopikkuastia', 'linnajossaasutaan'),
    '3:tales-from-around-the-world': two, '3:write-a-fairy-tale': three,
    // 5 verbi (marraskuu)
    'persoonamuodot-mina-luen-sina-luet-han': two, 'verbit-lauseissa-olla-tulla-menna-ja': two, '3:past-tense-verbs': two,
    // 6 sanaluokat (marraskuu)
    '3:numerals': two, '3:parts-of-speech': two,
    // 7 tarina (joulukuu, kolme viikkoa)
    'minikirjat-miten-tarina-paattyy': pict('taso H', 'lainattumaalivahti', 'kaksitoistavastaanyksitoista', 'tahtijokaliikkuu'),
    '3:describe-the-setting': two, '3:write-story-from-plan': three, '3:revise-a-story': two, 'kaksi-tahtea-ja-toive-rakentava-palaute': two,
    // 8 oikeinkirjoitus (tammikuu)
    '3:double-consonant-before-ending': two, '3:sentence-dictation': { tool: 'dictation-desk' }, '3:proofread-own-text': two,
    // 9 välimerkit (tammi-helmikuu)
    '3:comma-before-men': two, '3:dialogue-and-description': two, 'johtolause-alussa-tai-lopussa': two,
    // 10 puhe (helmikuu)
    '3:short-talk': three, '3:feedback-on-a-talk': two,
    // 11 kielet (helmikuu): every harder copy of the page about related languages asks for a held language
    '3:finnish-and-its-relatives': { noHard: ['G3-045'] },
    // 12 Kalevala (helmi-maaliskuu)
    '3:kalevala-tales': two, '3:write-a-spell': two,
    'minikirjat-aarteita-ja-soittimia': pict('taso I', 'yhdeksanlukkoa', 'keisarinnanlaiva', 'mikasoittimessavarisee'),
    // 13 runo, sarjakuva, näytelmä (maaliskuu)
    'elainsadusta-sarjakuvaksi': two, '3:perform-a-play': three, '3:read-aloud-to-an-audience': two,
    // 14 tieto (maalis-huhtikuu)
    '3:write-a-fact-text': two, '3:interview': two,
    'minikirjat-kysy-kuin-tutkija': pict('taso I', 'ilmapallojokamittaasaan', 'puoliksisuolainen', 'laivakiipeaajaalle'),
    // 15 sanat (huhtikuu)
    '3:dictionary-glossary': two,
    'minikirjat-sanat-matkustavat': pict('tasot H ja I', 'pyorailmanpolkimia', 'pullamaailmalta', 'savuapellonylla'),
    // 16 tekstejä (huhtikuu)
    '3:write-a-letter-or-invitation': two, '3:write-a-report': two, 'mielipidekirjoitus-minun-mielestani': two,
    // 17 verkko, puhtaaksi, katsaus (toukokuu)
    '3:write-on-a-computer': two,
    'minikirjat-kesan-lukupino': pict('tasot H ja I', 'kevatkaveleepohjoiseen', 'tanssinayttaatien', 'suonappaasaappaan'),
  },
};
// copies that fit the week and differ from each other: core, exit, easier, harder (what is left out stays with the program)
const PREFER = {
  '3:prepare-reading-aloud': 'g3737-2 g3737-5', '3:story-evidence': 'g3738 g3738-4 g3738-8 g3738-11', '3:characters-actions': 'g3739 g3739-2 g3739-7', '3:central-message': 'g3740 g3740-2', '3:story-discussion': 'g3678 g3678-3 g3678-14',
  '3:prior-knowledge': 'g3670 g3670-2', '3:mark-key-words': 'g3671-2 g3671-3', '3:main-idea-key-details': 'g3672 g3672-3', '3:mind-map': 'g3003-3 g3003-5 g3003-8', '3:context-clues': 'g3973-4 g3973-2 g3973-7', '3:events-cause-effect': 'g3501 g3501-3 g3501-12', '3:opinion-and-reasons': 'g3548 g3548-5',
  '3:adjective-suffixes-ig-lich': 'g3984-2 g3984-5',
  '3:chapters-scenes-stanzas': 'g3684 g3684-2 g3684-9 g3684-12', '3:transform-a-text': 'g3060 g3060-5',
  '3:story-opening': 'g3744 g3744-3', '3:describe-the-setting': 'g3745 g3745-5', '3:write-story-from-plan': 'g3748 g3748-7', '3:time-words-in-stories': 'g3746 g3746-3 g3746-8', '3:story-endings': 'g3837 g3837-13', '3:revise-a-story': 'g3749 g3749-7',
  '3:spell-common-words': 'g3770 g3770-8', '3:compound-nouns-and-linking-letters': 'g3441 g3441-5', '3:hyphen-in-compounds': 'g3017 g3017-3', '3:capital-or-small-letter': 'g3769 g3769-4', '3:proofread-own-text': 'g3668-4 g3668-3 g3668-13',
  '3:compare-languages': 'g3986 g3986-2 g3986-10', 'ruotsi-suomen-toinen-kansalliskieli': 'g3986-4 g3986-5 g3986-7 g3986-13',
  '3:write-a-spell': 'g3019 g3019-4 g3019-7 g3019-15', '3:poem-rhyme-simile-repetition': 'g3755 g3755-5 g3755-9',
  '3:write-a-poem': 'g3756-2 g3756-3 g3756-8 g3756-12', '3:comics-and-picture-books': 'g3758 g3758-5 g3758-15', '3:freeze-frames': 'g3688-2 g3688-5', '3:perform-a-play': 'g3689-2 g3689-5', '3:make-a-poster': 'g3783-2 g3783-4 g3783-13', '3:read-aloud-to-an-audience': 'g3687 g3687-5 g3687-7',
  '3:answer-with-evidence': 'g3760 g3760-5 g3760-7', '3:text-features-search-tools': 'g3761 g3761-2 g3761-7 g3761-12', '3:maps-diagrams-photos': 'g3765 g3765-3 g3765-14', '3:who-wrote-it-and-why': 'g3763 g3763-3 g3763-7', '3:take-notes-and-sort': 'g3764 g3764-3 g3764-12', '3:write-a-fact-text': 'g3766 g3766-2 g3766-8', '3:interview': 'g3683 g3683-3 g3683-12', '3:search-words': 'g3762 g3762-2',
  '3:root-words-in-context': 'g3399 g3399-5', '3:prefix-stem-suffix': 'g3450 g3450-2 g3450-8', '3:word-fields': 'g3397 g3397-5', '3:abc-order-third-letter': 'g3972 g3972-5', '3:dictionary-glossary': 'g3772 g3772-2 g3772-6', '3:old-and-new-words': 'g3113 g3113-5',
  '3:write-for-a-reader': 'g3704 g3704-5', '3:write-a-letter-or-invitation': 'g3779 g3779-4 g3779-7 g3779-13', '3:describe-an-object': 'g3705 g3705-3', '3:write-instructions': 'g3706 g3706-5 g3706-7', '3:write-a-report': 'g3703 g3703-3 g3703-7 g3703-12', '3:book-review': 'g3780 g3780-4', 'mielipidekirjoitus-minun-mielestani': 'g3694 g3694-5 g3694-10',
  '3:write-on-a-computer': 'g3781 g3781-5', 'kuka-viestini-lukee-kirjoitan-verkkoon': 'g3784 g3784-5 g3784-7', '3:kind-words-online': 'g3816 g3816-4', '3:check-a-claim': 'g3047 g3047-3', '3:ask-permission-and-name-the-maker': 'g3020 g3020-4', '3:check-my-handwriting': 'g3459 g3459-2', '3:final-copy': 'g3782-4 g3782',
};
for (const [k, v] of Object.entries(PREFER)) module.exports.OPT[k] = { ...(module.exports.OPT[k] || {}), prefer: v.split(' ') };
