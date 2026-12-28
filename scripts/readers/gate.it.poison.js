'use strict';
/** The poisons of gate.it.js (--poison): each rule in both directions. P = a book or word made wrong on purpose must fail with the named rule; OK = what
 *  is right must pass. */
const G = require('./gate.it.js');
const { checkBook, checkLexicon, checkLevels, checkTogether, checkSigns, buildLexicon, parse, sentences, syllables, sylOf, wordsOf, warmUp, refuseFirst, LEVELS, FORBIDDEN, caps, stageName } = G;
module.exports = ({ lex, fail, books, LIVE, LIVE_LEX, isLive }) => {
  const note = (n, w, h) => 'Novità della tappa ' + n + ': prova (' + w.map((x) => '«' + x + '»').join(', ') + ').' + (h ? ' Parole da riconoscere: ' + h.map((x) => '«' + x + '»').join(', ') + '.' : '');
  const early = (o) => ({ id: 'zz-prova', series: 'first', stage: 4, title: 'La sera', pages: ['La rana va via.', 'Mario lava | una mela.', 'Una nave viene.'], talk: ['Chi va via?', 'Che cosa viene?'], answers: ['La rana', 'Una nave'], note: note(4, ['rana', 'nave']), ...o });
  const late = (o) => early({ stage: 13, title: 'Una palla', pages: ['Il gatto dorme. | Anna no.', 'Anna tira una palla. | Il gatto salta!', 'La palla cade | in giardino. | Che tuffo!'], talk: ['Chi dorme?', 'Dove cade la palla?'], answers: ['Il gatto', 'In giardino'], note: note(13, ['gatto', 'palla']), ...o });
  const theme = (level, o) => { const n = LEVELS[level].pages || 3; const p = { theme: 'animals', noun: 'cat', words: ['gatto'] }; return { id: 'zz-livello', series: 'theme', level, title: 'Un amore', cover: p, pics: Array(n).fill(p), pages: ['Ecco il gatto.', 'Ora il gatto | va in sala.', ...Array(n - 2).fill('Il gatto vede | una mela.')], talk: ['Dove va il gatto?', 'Che cosa vede?'], answers: ['In sala', 'Una mela'], note: 'Prova.', ...o }; };
  const run = (b) => checkBook(b, lex); const page = (mk, t, o) => { const b = mk(o); b.pages = [t, ...b.pages.slice(1)]; return run(b); };
  const st = (w) => { const r = parse(w); return r.refuse ? 'refused' : r.stage; };
  const P = [
    ['a word of a later tappa (gatto at tappa 4)', 'F1', () => page(early, 'La rana e il gatto.')],
    ['a word read whole before its tappa (per at tappa 4)', 'F1', () => page(early, 'La rana va per via.')],
    ['a word outside the list', 'not in the word list', () => page(early, 'La rana mareria via.')],
    ['a title with an untaught word', 'F1 title', () => run(early({ title: 'La notte' }))],
    ['a book without one word of its tappa', 'no word of tappa', () => run(early({ title: 'Lola', pages: ['Lola ama la mela.', 'La luna sale.', 'Lola suona.'] }))],
    ['twelve words on a page of tappa 4', 'F4', () => page(early, 'La rana va, la rana va, la rana va, la rana va.')],
    ['five sentences on a page', 'sentences', () => page(late, 'Ora no. Ora no. | Ora no. Ora no. | Il gatto dorme.')],
    ['two pages of one sentence at tappa 13', 'two pages of one sentence', () => run(late({ pages: ['Il gatto dorme.', 'Anna tira una palla.', 'La palla cade | in giardino. | Che tuffo!'] }))],
    ['one word alone on the last line', 'alone', () => page(early, 'La rana va | via.')],
    ['a line of 20 characters in a book printed in capitals', 'F7', () => page(early, 'La rana nera va via.')],
    ['a line of 23 characters in small letters', 'F7', () => page(late, 'Il gatto dorme in alto. | Anna no.')],
    ['five lines at tappa 4', 'F7', () => page(early, 'La | rana | va | via | ora ora.')],
    ['a picture in a decodable book', 'no picture', () => run(early({ cover: { theme: 'animals', noun: 'cat', words: [] } }))],
    ['a word that needs care', 'F5', () => page(late, 'Il gatto dorme. | Il vino no.')],
    ['a warm-up word of a later tappa', 'F6', () => run(early({ warm: ['neve', 'uva', 'vela', 'mare', 'rosa', 'gatto'] }))],
    ['a warm-up word that stands in the book', 'stands in the book', () => run(early({ warm: ['neve', 'uva', 'vela', 'mare', 'rosa', 'nave'] }))],
    ['a warm-up of five words', 'F6', () => run(early({ warm: ['neve', 'uva', 'vela', 'mare', 'rosa'] }))],
    ['a warm-up with two words of the tappa', 'fewer than three', () => run(early({ warm: ['neve', 'uva', 'luna', 'sole', 'mela', 'naso'] }))],
    // Q
    ['no answers', 'Q:', () => run(early({ answers: undefined }))],
    ['an answer that stands on no page', 'stands on no page', () => run(early({ answers: ['Il lupo', 'Una nave'] }))],
    ['the title answers a question', 'the title already answers', () => run(early({ title: 'Una rana' }))],
    ['the cover answers a question', 'the cover picture already answers', () => run(theme('C', { answers: ['In sala', 'Il gatto'] }))],
    ['the question holds its answer', 'the question holds', () => run(early({ talk: ['La rana va via?', 'Che cosa viene?'] }))],
    ['two questions with one answer', 'the same answer', () => run(early({ answers: ['La rana', 'Una rana'] }))],
    ['an answer to infer at tappa 4', 'infer', () => run(early({ answers: ['~La rana', 'Una nave'] }))],
    ['a question about the cover', 'about a page or a picture', () => run(early({ talk: ['Chi c’è in copertina?', 'Che cosa viene?'] }))],
    // the review of batch 1 (2026-12-28)
    ['Q-A a question in the first person', 'Q-A', () => run(theme('C', { talk: ['Che cosa vedo al mare?', 'Che cosa vede?'] }))],
    ['Q-A «per me»', 'Q-A', () => run(theme('C', { talk: ['Che cosa c’è per me?', 'Che cosa vede?'] }))],
    ['Q-B «per primo» against the cover', 'Q-B', () => run({ ...theme('C'), pics: [{ theme: 'animals', noun: 'dog', words: ['gatto'] }, ...theme('C').pics.slice(1)], talk: ['Chi c’è per primo?', 'Che cosa vede?'] })],
    ['Q-C two readings', 'Q-C', () => run(early({ talk: ['Chi chiama Sara?', 'Che cosa viene?'] }))],
    ['Q-C two readings with an animal', 'Q-C', () => run(early({ talk: ['Quale animale vede la mamma?', 'Che cosa viene?'] }))],
    ['Q-D «com’è» in a picture reader', 'Q-D', () => run(theme('C', { talk: ['Com’è il gatto?', 'Che cosa vede?'] }))],
    ['the picture of the cover answers although the cover names no word', 'the cover picture already answers', () => run(theme('C', { cover: { theme: 'animals', noun: 'cat', words: [] }, answers: ['In sala', 'Il gatto'] }))],
    ['D «per nonno»', 'D page', () => page(late, 'Un gatto per nonno. | Che bello!')],
    ['D «È nonna!»', 'D page', () => page(late, 'Che mano è? | È nonna!')],
    ['D «di nonna» in an answer', 'D answer', () => run(late({ answers: ['Di nonna', 'In giardino'] }))],
    ['IO «Io vedo la mucca»', 'IO', () => page((o) => theme('C', o), 'Io vedo un gatto.')],
    ['TANA of a dog', 'TANA', () => page(early, 'Leo va in tana.')],
    ['WRONG through the window', 'WRONG', () => page(late, 'Dal finestrino passano | tre gatti.')],
    ['WRONG under a tree in the rain', 'WRONG', () => page(late, 'Piove. Andiamo tutti | sotto un albero.')],
    ['WRONG bread for the geese', 'WRONG', () => page(late, 'Anna dà il pane | alle oche.')],
    ['SAFE a child who swims', 'SAFE', () => page(late, 'Anna nuota. | Che bello!')],
    ['SAFE a roof', 'SAFE', () => page(late, 'Anna è sul tetto. | Che bello!')],
    ['T7 a dromedary called cammello', 'T7', () => run(theme('C', { pics: [{ theme: 'zoo animals', noun: 'camel', words: ['gatto'] }, ...theme('C').pics.slice(1)] }))],
    ...['sachunterricht/kastanie', 'occupations/police_officer', 'desserts and sweets/candy_cane', 'sachunterricht/vanha-purjelaiva'].map((k) => ['T6 ' + k, 'T6', () => run(theme('C', { cover: { theme: k.split('/')[0], noun: k.split('/')[1], words: ['gatto'] } }))]),
    ['E ten later books with the names of one country', 'E: of', () => checkTogether(Array.from({ length: 10 }, (_, i) => ({ id: 'zz' + i, title: 'Prova ' + 'abcdefghij'[i], pages: ['Anna va via.'] })))],
    // N
    ['a note without its opening', 'the note opens', () => run(early({ note: 'Prova.' }))],
    ['a note with a word that is not in the book', 'stands not in the book', () => run(early({ note: note(4, ['rana', 'neve']) }))],
    ['a note with a word of another tappa', 'is not new at tappa', () => run(early({ note: note(4, ['mela']) }))],
    ['a note that leaves out a word read whole', 'does not name', () => page(early, 'La rana è via.')],
    ['a note that names a word read whole the book has not', 'no word read whole', () => run(early({ note: note(4, ['rana'], ['il']) }))],
    ['a figure without a source', 'without a source', () => run(early({ note: note(4, ['rana']) + ' Una rana salta 2 metri.' }))],
    ['a figure in words without a source', 'without a source', () => run(early({ note: note(4, ['rana']) + ' Una rana salta due metri.' }))],
    // P
    ...[['“Vieni!” dice Lia.', 'quotation marks'], ["L'ape vola.", 'straight apostrophe'], ['«Vieni! dice Lia.', 'without its'], ['«Ho fame,» dice Lia.', 'the comma stands after'], ['«Vieni!», dice Lia.', 'no comma after'], ['«Ho fame» dice Lia.', 'a comma is missing'], ['«Ho fame.» dice Lia.', 'no full stop'], ['E’ sera.', 'È is written'], ['Non so perchè.', 'acute accent'], ['Un caffé.', 'grave accent'], ['Un pò di pane.', 'takes an apostrophe'], ['Qual’è il tuo?', 'qual è'], ['Vieni quì.', 'accent too many'], ['Un’orso dorme.', 'before a masculine'], ['Vieni , Lia.', 'a space too many'], ['E poi... via!', 'one sign'], ['PDF gratis.', 'never']].map(([t, r]) => ['signs: ' + t, r, () => checkSigns(t, 'x')]),
    ['a page without a sign at its end', 'no sign at the end', () => page(early, 'La rana va via')],
    // the picture readers
    ['a cover the book does not show', 'cover picture is not', () => run(theme('C', { cover: { theme: 'animals', noun: 'whale', words: ['balena'] } }))],
    ['a word nobody carries', 'T1', () => page((o) => theme('A', o), 'Ecco il gatto rosso.')],
    ['the picture word is not in the text', 'T2', () => page((o) => theme('C', o), 'Ecco un cane.')],
    ['four new words', 'T1', () => run(theme('C', { newWords: ['a', 'b', 'c', 'd'] }))],
    ['a new word the book never uses', 'nowhere', () => run(theme('C', { newWords: ['marimba'] }))],
    ...Object.keys(LEVELS).map((k) => [(LEVELS[k].words + 1) + ' words at livello ' + k, 'T3', () => page((o) => theme(k, o), Array(LEVELS[k].words).fill('ora').join(' ') + ' gatto.')]),
    ['two sentences at livello A', 'sentences', () => page((o) => theme('A', o), 'Ecco! | Ecco il gatto.')],
    ['a livello G book of three pages', '7 pages', () => run({ ...theme('C'), level: 'G' })],
    ['five short lines at livello G (large type)', 'T4', () => page((o) => theme('G', o), 'Il gatto | va. | Ora no. | Ora sì. | Ma va via.')],
    ['six lines at livello I', 'F7', () => page((o) => theme('I', o), 'Il | gatto | va | via | ora | e poi no.')],
    ['a line of 20 characters at livello B (capitals)', 'F7', () => page((o) => theme('B', o), 'Ecco il gatto nuovo!')],
    ...Object.entries(FORBIDDEN).slice(0, 1).map(([k]) => ['a forbidden picture', 'T6', () => run(theme('C', { cover: { theme: k.split('/')[0], noun: k.split('/')[1], words: ['gatto'] } }))]),
    ['a sight word at two levels', 'S1', () => checkLevels({ A: { sight: ['il', 'un'] }, B: { sight: ['Il'] } })],
    ['one title twice', 'the title', () => checkTogether([{ id: 'a', title: 'La mela' }, { id: 'b', title: 'La mela!' }])],
    ['one cover twice in a level', 'K1', () => checkTogether([theme('A', { id: 'a' }), theme('A', { id: 'b', title: 'Altro' })])],
    ['lexicon: syllables that spell another word', 'L1', () => checkLexicon({ mela: { syl: 'me-lo', stage: 2 } }, {})],
    ['list: one word with two stresses', 'L2', () => { try { buildLexicon({ WORDS: ['tàvolo', '=tavolo'], NAMES: [] }); return []; } catch (e) { return [e.message]; } }],
    ['warm-up: a word of another tappa', 'L4', () => checkLexicon(lex, { 3: ['mela'] })],
    ...[['io', 1], ['mela', 2], ['miele', 2], ['luna', 3], ['leone', 3], ['neve', 4], ['uovo', 4], ['topo', 5], ['fiore', 6], ['due', 6], ['zaino', 7], ['pa.ura', 5], ['bu.io', 7], ['orso', 8], ['con', 9], ['campo', 9], ['chiave', 9], ['guanto', 9], ['cena', 10], ['ciao', 10], ['cielo', 10], ['tàvolo', 10], ['=animale', 10], ['ragno', 11], ['foglia', 11], ['gli', 11], ['pesce', 11],
      ['sciarpa', 11], ['acqua', 12], ['quando', 12], ['cuore', 12], ['gatto', 13], ['occhio', 13], ['pizza', 13], ['treno', 14], ['pasta', 14], ['scuola', 14], ['strada', 14], ['maestra', 14], ['libro', 14], ['ho', 15], ['città', 15], ['po’', 15], ['tram', 16], ['ko-ala', 16], ['film', 16], ['arcobaleno', 17], ['ippopòtamo', 17]].map(([w, n]) => ['tappa: ' + w + ' waits for tappa ' + n, 'tappa', () => (st(w) === n ? ['tappa'] : ['got ' + st(w)])]),
    ...[['tavolo', 'stress'], ['Ettore', 'stress'], ['Jacopo', 'stress'], ['medico', 'stress'], ['saltano', 'stress'], ['pagina', 'stress'], ['farmacia', 'said apart'], ['paura', 'said apart'], ['Maria', 'said apart'], ['señor', 'outside'], ['psst', 'no vowel'], ['aaah', 'three equal'], ['l’uva', 'apostrophe']].map(([w, why]) => ['the list refuses ' + w, why, () => [parse(w).refuse || '']]),
  ];
  const is = (entry, want) => ['syllables: ' + want, () => { const got = /’./.test(entry) ? sylOf(entry, lex) : parse(entry).syl; return got === want ? [] : ['got ' + got]; }];
  const sen = (t, n) => ['sentences: ' + t, () => (sentences(t) === n ? [] : ['got ' + sentences(t)])];
  const fine = (t) => ['signs that are right: ' + t, () => checkSigns(t, 'x')];
  const OK = [
    ...[['mela', 'me-la'], ['mamma', 'mam-ma'], ['pasta', 'pa-sta'], ['nastro', 'na-stro'], ['maestra', 'ma-e-stra'], ['campo', 'cam-po'], ['comprare', 'com-pra-re'], ['acqua', 'ac-qua'], ['quaderno', 'qua-der-no'], ['ragno', 'ra-gno'], ['foglia', 'fo-glia'], ['famiglia', 'fa-mi-glia'], ['pesce', 'pe-sce'], ['leone', 'le-o-ne'], ['aèreo', 'a-e-re-o'], ['=aiuola', 'a-iuo-la'], ['gioia', 'gio-ia'], ['bu.io', 'bu-io'], ['cuoio', 'cuo-io'],
      ['ghiaia', 'ghia-ia'], ['mio', 'mi-o'], ['zia', 'zi-a'], ['più', 'più'], ['buoi', 'buoi'], ['zaino', 'zai-no'], ['ciao', 'cia-o'], ['cielo', 'cie-lo'], ['camicia', 'ca-mi-cia'], ['farmaci.a', 'far-ma-ci-a'], ['occhio', 'oc-chio'], ['viaggio', 'viag-gio'], ['atleta', 'a-tle-ta'], ['sci.are', 'sci-a-re'], ['tèrmometro', 'ter-mo-me-tro'], ['l’uva', 'l’u-va'], ['un’ape', 'u-n’a-pe'], ['dell’uovo', 'del-l’uo-vo'], ['quest’orso', 'que-st’or-so']].map(([a, b]) => is(a, b)),
    sen('«Vieni!» dice Lia.', 1), sen('«Ho fame», dice Lia.', 1), sen('Lia ride. «Vieni!»', 2), sen('«No!» «Sì!»', 2), sen('Dov’è Leo? È qui!', 2), sen('E poi… un gatto!', 1), sen('Lia: «La mela è mia!»', 1),
    ...['«Vieni!» dice Lia.', '«Ho fame», dice Lia.', 'Non so perché.', 'È un po’ tardi.', 'Un orso e un’ape.', 'Un caffè e un tè.', 'Qual è il tuo?', 'I segni « » sono due.', 'La casa di Lia è là.', '«È tuo, topo.»', 'Se ne va, ma sta qui.'].map(fine),
    ['non is read whole at tappa 3 and sounded out from tappa 8', () => (!refuseFirst('non', 3, lex) && lex.non.stage === 8 ? [] : ['non'])],
    ['l’uva is read at tappa 15, not at 14', () => (!refuseFirst('l’uva', 15, lex) && refuseFirst('l’uva', 14, lex) ? [] : ['l’uva'])],
    ['c’è is read whole at tappa 13 and sounded out at tappa 15', () => { const h = (n) => wordsOf({ id: 'x', series: 'first', stage: n, title: 'Prova', pages: ['Ora c’è Lia.'] }, lex).heart; return h(13).includes('c’è') && !h(15).includes('c’è') ? [] : [h(13) + '/' + h(15)]; }],
    ['capitals to tappa 7 and livello B, small letters after', () => (caps({ series: 'first', stage: 7 }) && !caps({ series: 'first', stage: 8 }) && caps({ series: 'theme', level: 'B' }) && !caps({ series: 'theme', level: 'C' }) ? [] : ['caps'])],
    ['the name of a tappa', () => (stageName(2) === 'M, L' && stageName(13) === 'le doppie' ? [] : [stageName(2) + ' ' + stageName(13)])],
    ['a chip in syllables, a word read whole undivided', () => { const s = syllables({ id: 'x', series: 'first', stage: 4 }, lex); return s.chip('rana') === 'ra-na' && s.chip('mamma') === 'mamma' && s.text('La rana.') === 'La rana.' ? [] : [s.chip('rana') + s.chip('mamma')]; }],
    ['a good book of tappa 4', () => run(early())], ['a good book of tappa 13', () => run(late())],
    ['a good book with its own warm-up', () => run(early({ warm: ['neve', 'uva', 'vela', 'mare', 'rosa', 'luna'] }))],
    ['a care word the book allows', () => page(late, 'Il gatto dorme. | Il vino no.', { allow: ['vino'] })],
    ['a figure with its source', () => run(early({ note: note(4, ['rana']) + ' Una rana salta 2 metri.', src: ['rana'] }))],
    ['a page named in the note is no figure', () => run(early({ note: note(4, ['rana']) + ' Guardate pagina 2 e pagina 4.' }))],
    ['Q-C both readings give one answer: allowed', () => run(early({ allow: ['due letture'], talk: ['Chi chiama Sara?', 'Che cosa viene?'] }))],
    ['Q-B «per primo» when the cover is page 2', () => run(theme('C', { talk: ['Dove va per primo il gatto?', 'Che cosa vede?'] }))],
    ['Q-C «E Sara, chi la lava?», «Chi è Sara?»', () => run(early({ talk: ['E Sara, chi la lava?', 'Chi è Sara?'], answers: ['La rana', 'Una nave'] }))],
    ['D the article, a call, a possessive', () => ['Il nonno va via.', '«Nonno, vieni!»', 'Nonna! Vieni!', 'È mio nonno.', 'La zia? Una luna.', 'Ciao nonno!', 'I nonni e le zie.', 'Per lo zio e la zia.', 'Ecco la nonna.'].flatMap(G.bareKin)],
    ['IO «Io suono» against another person: allowed; «sono io»', () => page((o) => theme('C', { ...o, allow: ['io'] }), 'Io vedo un gatto.')],
    ['TANA of a fox, and as a game the note tells', () => [...page(early, 'Il topo va in tana.').filter((m) => m.includes('TANA')), ...page(early, 'Leo va in tana.', { note: note(4, ['va', 'rana'], ['in']) + ' La tana è un gioco.' }).filter((m) => m.includes('TANA'))]],
    ['SAFE a child who swims beside an adult', () => page(late, 'Anna nuota. | Che bello!', { note: note(13, ['gatto', 'palla']) + ' Con un adulto accanto.' }).filter((m) => m.includes('SAFE'))],
    ['WRONG not: in front of the window, under a tree in the sun', () => [...page(late, 'Davanti al finestrino | passano tre gatti.'), ...page(late, 'Fa caldo. Anna dorme | sotto un albero.')].filter((m) => m.includes('WRONG'))],
    ['E one book in five with a name of today', () => checkTogether(Array.from({ length: 10 }, (_, i) => ({ id: 'zz' + i, title: 'Prova ' + 'abcdefghij'[i], pages: [i % 5 ? 'Anna va via.' : 'Omar va via.'] })))],
    ['Èttore is read et-to-re', () => (parse('Èttore').syl === 'et-to-re' ? [] : ['Ettore'])],
    ['an answer to infer at tappa 13', () => run(late({ answers: ['Il gatto', '~In un’aiuola'] }))],
    ...['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'].map((k) => ['a good picture reader of livello ' + k, () => run(theme(k))]),
    ['the elided word of a picture', () => run(theme('C', { pics: [{ theme: 'x', noun: 'y', words: ['orso'] }, { theme: 'animals', noun: 'cat', words: ['gatto'] }, { theme: 'animals', noun: 'cat', words: ['gatto'] }], pages: ['Ecco l’orso.', 'Ora il gatto | va in sala.', 'Il gatto vede | una mela.'] }))],
    ['every warm-up list holds eight words or more', () => Object.entries(LIVE.WARM).filter(([, v]) => v.length < 8).map(([k]) => k)],
    ['six warm-up words in every decodable book', () => books.filter((b) => b.series === 'first' && warmUp(b).length !== 6).map((b) => b.id)],
    ['words added by a part leave the first 60 books as they are', () => { const L2 = { ...lex, mela: { syl: 'me-la', stage: 17, why: 'x' } }; return books.filter(isLive).filter((b) => JSON.stringify([warmUp(b), wordsOf(b, L2), checkBook(b, L2)]) !== JSON.stringify([warmUp(b), wordsOf(b, LIVE_LEX), []])).map((b) => b.id); }],
    ['every real book passes', () => books.flatMap((b) => checkBook(b, lex))],
  ];
  let caught = 0;
  for (const [name, rule, go] of P) { const got = go(); if (got.some((m) => m.includes(rule))) caught++; else fail('POISON not caught: ' + name + ' (wanted ' + rule + '; got ' + (got.join(' | ') || 'nothing') + ')'); }
  for (const [name, go] of OK) { const got = go(); if (got.length) fail('POISON (must pass) refused: ' + name + ' (' + got.join(' | ') + ')'); else caught++; }
  console.log(caught + ' of ' + (P.length + OK.length) + ' poisons caught (' + OK.length + ' of them must pass)');
};
