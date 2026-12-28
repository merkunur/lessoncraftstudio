'use strict';
/** The poisons of gate.es.js (--poison): each rule in both directions. P = a book or word made wrong on purpose must fail with the named rule; OK = what
 *  is right must pass. */
const G = require('./gate.es.js');
const { checkBook, checkLexicon, checkLevels, checkTogether, checkSigns, buildLexicon, parse, sentences, syllables, wordsOf, warmUp, refuseFirst, LEVELS, FORBIDDEN, caps, stageName } = G;
module.exports = ({ lex, fail, books, LIVE, LIVE_LEX, isLive }) => {
  const note = (n, w, h) => 'Nuevo en la etapa ' + n + ': prueba (' + w.map((x) => '“' + x + '”').join(', ') + ').' + (h ? ' Palabras de un vistazo: ' + h.map((x) => '“' + x + '”').join(', ') + '.' : '');
  const early = (o) => ({ id: 'zz-prueba', series: 'first', stage: 4, title: 'La sopa', pages: ['Tito toma sopa.', 'La mula pasa. | Tito nota la mula.', 'Una paloma se asoma.'], talk: ['¿Quién toma sopa?', '¿Quién se asoma?'], answers: ['Tito', 'Una paloma'], note: note(4, ['toma', 'nota']), ...o });
  const late = (o) => early({ stage: 13, title: 'El gallo', pages: ['El gallo canta. | Yolanda no.', 'Yolanda va a la calle. | El gallo la mira.', 'El pollo llega | a la silla. | ¡Se sube!'], talk: ['¿Quién canta?', '¿A dónde llega el pollo?'], answers: ['El gallo', 'A la silla'], note: note(13, ['calle', 'pollo']), ...o, ...(o && o.answers ? {} : { answers: ['Yolanda no', 'A la silla'] }) });
  const theme = (level, o) => { const n = LEVELS[level].pages || 3; const p = { theme: 'animals', noun: 'cat', words: ['gato'] }; return { id: 'zz-nivel', series: 'theme', level, title: 'Mi papá', cover: p, pics: Array(n).fill(p), pages: ['Aquí está el gato.', 'El gato va | en un avión.', ...Array(n - 2).fill('El gato ve | una paloma.')], talk: ['¿En qué va el gato?', '¿Qué ve?'], answers: ['En un avión', 'Una paloma'], note: 'Prueba.', newWords: ['avión'], ...o }; };
  const run = (b) => checkBook(b, lex); const page = (mk, t, o) => { const b = mk(o); b.pages = [t, ...b.pages.slice(1)]; return run(b); };
  const st = (w) => { const r = parse(w); return r.refuse ? 'refused' : r.stage; };
  const sign = (t, rule) => ['signs: ' + t, rule, () => checkSigns(t, 'page 1')];
  const pic0 = (theme_, noun, words) => ({ pics: [{ theme: theme_, noun, words }, ...theme('C').pics.slice(1)] });
  const P = [
    ['a word of a later etapa (gato at etapa 4)', 'F1', () => page(early, 'Tito nota un gato.')],
    ['a word read at sight before its etapa (hace at etapa 4)', 'F1', () => page(early, 'Tito hace sopa.')],
    ['a word outside the list', 'not in the word list', () => page(early, 'Tito topema la sopa.')],
    ['a title with an untaught word', 'F1 title', () => run(early({ title: 'La noche' }))],
    ['a book without one word of its etapa', 'no word of etapa', () => run(early({ title: 'Lola', pages: ['Lola ama la mesa.', 'La mula pasa.', 'Lola se asoma.'] }))],
    ['twelve words on a page of etapa 4', 'F4', () => page(early, 'Tito toma, Tito toma, | Tito toma, Tito toma, | Tito toma, Tito toma.')],
    ['five sentences on a page', 'sentences', () => page(late, 'No. No. No. No. | El gallo canta.')],
    ['two pages of one sentence at etapa 13', 'two pages of one sentence', () => run(late({ pages: ['El gallo canta.', 'Yolanda va a la calle.', 'El pollo llega | a la silla. | ¡Se sube!'] }))],
    ['one word alone on the last line', 'alone', () => page(early, 'Tito toma | sopa.')],
    ['a line of 23 characters', 'F7', () => page(late, 'El gallo canta en casa. | Yolanda no.')],
    ['five lines at etapa 4', 'F7', () => page(early, 'Tito | toma | sopa | y toma | sopa y pan.')],
    ['a picture in a decodable book', 'no picture', () => run(early({ cover: { theme: 'animals', noun: 'cat', words: [] } }))],
    ['a word that needs care', 'F5', () => page(late, 'El gallo canta. | El ' + LIVE.CARE[0] + ' no.')],
    ['a warm-up word of a later etapa', 'F6', () => run(early({ warm: ['tina', 'tuna', 'mono', 'pato', 'moto', 'gato'] }))],
    ['a warm-up word that stands in the book', 'stands in the book', () => run(early({ warm: ['tina', 'tuna', 'mono', 'pato', 'moto', 'nota'] }))],
    ['a warm-up of five words', 'F6', () => run(early({ warm: ['tina', 'tuna', 'mono', 'pato', 'moto'] }))],
    ['a warm-up with two words of the etapa', 'fewer than three', () => run(early({ warm: ['tina', 'tuna', 'mesa', 'puma', 'sapo', 'pala'] }))],
    // Q
    ['no answers', 'Q:', () => run(early({ answers: undefined }))],
    ['an answer that stands on no page', 'stands on no page', () => run(early({ answers: ['El lobo', 'Una paloma'] }))],
    ['the title answers a question', 'the title already answers', () => run(early({ title: 'Una paloma' }))],
    ['the cover answers a question', 'the cover picture already answers', () => run(theme('C', { answers: ['En un avión', 'El gato'] }))],
    ['the question holds its answer', 'the question holds', () => run(early({ talk: ['¿Qué toma Tito?', '¿Quién se asoma?'] }))],
    ['another question gives the answer away', 'gives its answer away', () => run(early({ talk: ['¿Quién toma sopa?', '¿Quién se asoma y ve a Tito?'] }))],
    ['two questions with one answer', 'the same answer', () => run(early({ answers: ['Una paloma', 'La paloma'] }))],
    ['an answer to infer at etapa 4', 'infer', () => run(early({ answers: ['~Tito', 'Una paloma'] }))],
    ['a question about the cover', 'about a page or a picture', () => run(early({ talk: ['¿Quién está en la portada?', '¿Quién se asoma?'] }))],
    ['Q-A a question in the first person', 'Q-A', () => run(theme('C', { talk: ['¿En qué voy?', '¿Qué ve?'] }))],
    ['Q-A «para mí»', 'Q-A', () => run(theme('C', { talk: ['¿Qué hay para mi gato?', '¿Qué ve?'] }))],
    ['Q-B «primero» against the cover', 'Q-B', () => run({ ...theme('C'), ...pic0('animals', 'dog', ['gato']), talk: ['¿Qué ve primero?', '¿Qué ve?'] })],
    ['Q-C two readings', 'Q-C', () => run(early({ talk: ['¿Qué animal mira Tito?', '¿Quién se asoma?'] }))],
    ['Q-C two readings with a noun', 'Q-C', () => run(early({ talk: ['¿Qué animal busca la mamá?', '¿Quién se asoma?'] }))],
    ['Q-D «cómo es» in a picture reader', 'Q-D', () => run(theme('C', { talk: ['¿Cómo es el gato?', '¿Qué ve?'] }))],
    ['the picture of the cover answers although the cover names no word', 'the cover picture already answers', () => run(theme('C', { cover: { theme: 'animals', noun: 'cat', words: [] }, answers: ['En un avión', 'El gato'] }))],
    ['D «para abuela»', 'D page', () => page(late, 'Un gallo para abuela. | ¡Qué bueno!')],
    ['D «de tío» in an answer', 'D answer', () => run(late({ answers: ['De tío', 'A la silla'] }))],
    ['YO «Yo veo la vaca»', 'YO', () => page((o) => theme('C', o), 'Yo veo un gato.')],
    ['MX a car called coche', 'MX', () => page(late, 'El gallo ve un coche. | ¡Qué bueno!')],
    ['MX vosotros', 'MX note', () => run(late({ note: note(13, ['calle']) + ' Leed vosotros.' }))],
    ['WRONG through the window', 'WRONG', () => page(late, 'Por la ventana pasan | dos gallos.')],
    ['WRONG under a tree in the rain', 'WRONG', () => page(late, 'Llueve. Vamos todos | bajo un árbol.')],
    ['WRONG bread for the ducks', 'WRONG', () => page(late, 'Yolanda le da pan | al pato.')],
    ['WRONG a snowman in December', 'WRONG', () => page(late, 'En diciembre nieva | en la calle.')],
    ['SAFE a child who swims', 'SAFE', () => page(late, 'Yolanda va a nadar. | ¡Qué bueno!')],
    ['SAFE a fire', 'SAFE', () => page(late, 'La fogata es alta. | ¡Qué bueno!')],
    ['FAM «¿Qué hace tu papá?» in the note', 'FAM', () => run(late({ note: note(13, ['calle']) + ' ¿Qué hace tu papá en la noche?' }))],
    ['T7 a dromedary called camello', 'T7', () => run(theme('C', pic0('zoo animals', 'camel', ['gato'])))],
    ...Object.keys(FORBIDDEN).slice(0, 12).map((k) => ['T6 ' + k, 'T6', () => run(theme('C', { cover: { theme: k.split('/')[0], noun: k.split('/')[1], words: ['gato'] } }))]),
    ['E ten later books without a name of today', 'E: of', () => checkTogether(Array.from({ length: 10 }, (_, i) => ({ id: 'zz' + i, title: 'Prueba ' + 'abcdefghij'[i], pages: ['Lola va.'] })))],
    ['K2 two titles nearly the same', 'K2', () => checkTogether([{ id: 'a', title: 'El gato' }, { id: 'b', title: 'Los gatos' }])],
    // N
    ['a note without its opening', 'the note opens', () => run(early({ note: 'Prueba.' }))],
    ['a note with the number of another etapa', 'speaks of etapa', () => run(early({ note: note(5, ['toma']) }))],
    ['a note with a word that is not in the book', 'stands not in the book', () => run(early({ note: note(4, ['toma', 'tuna']) }))],
    ['a note with a word of another etapa', 'is not new at etapa', () => run(early({ note: note(4, ['paloma']) }))],
    ['a note that leaves out a word read at sight', 'does not name', () => page(early, 'Tito toma el mole.')],
    ['a note that names a word read at sight the book has not', 'no word read at sight', () => run(early({ note: note(4, ['toma'], ['el']) }))],
    ['a figure without a source', 'without a source', () => run(early({ note: note(4, ['toma']) + ' Una mula carga 80 kilos.' }))],
    ['a figure in words without a source', 'without a source', () => run(early({ note: note(4, ['toma']) + ' Una mula salta dos metros.' }))],
    // P
    sign('"¡Ven!", dice Lía.', 'quotation marks'), sign('«¡Ven!», dice Lía.', 'quotation marks'), sign('¡Ven pa\' acá!', 'an apostrophe'), sign('— ¡Ven! dice Lía.', 'long dash'), sign('“¡Ven!, dice Lía.', 'without its'), sign('“Ven,” dice Lía.', 'the comma stands after'),
    sign('Lía dice: “Ven.”', 'the full stop stands after'), sign('“¡Ven!” dice Lía.', 'a comma is missing'), sign('Lía mira: “¡Ven!”', 'a full stop is missing after'), sign('Lía dice “Ven”.', 'a colon is missing'), sign('Que rico!', 'stand in pairs'), sign('¿Quién es', 'stand in pairs'), sign('¿ Quién es?', 'a space beside'),
    sign('¿Que ves?', 'question word'), sign('¿De quien es?', 'question word'), sign('¡Que rico!', 'carry the accent'), sign('Sólo un gato.', 'an accent too many'), sign('El arbol es alto.', 'lacks its accent'), sign('Voy a el mar.', 'al, del'), sign('La agua sale.', 'el agua'), sign('Padre y hijo.', 'e before'), sign('Siete o ocho.', 'u before'),
    sign('Lía ve , y va.', 'a space too many'), sign('Lía va...', '… is one sign'), sign('Es gratis.', 'gratis'),
    // the raya: from nivel G on, never before
    ['RAYA quotation marks for speech at nivel G', 'RAYA', () => page((o) => theme('G', o), '“¡Ven!”, dice el gato. | El pato va.')],
    ['RAYA quotation marks for speech at nivel I, after a colon', 'RAYA', () => page((o) => theme('I', o), 'El gato dice: | “¡Ven aquí!”.')],
    ['a raya at nivel F', 'no long dash', () => page((o) => theme('F', o), '—¡Ven! —dice el gato. | El pato va.')],
    ['a raya in a decodable book of etapa 17', 'no long dash', () => page((o) => late({ ...o, stage: 17 }), '—¡Ven! —dice Yolanda. | El gallo va.')],
    ...[['— ¡Ven! —dice el gato.', 'right before its word'], ['—¡Ven!—dice el gato.', 'a space before the raya'], ['—Ven, —dice el gato.', 'no comma'], ['—¡Ven! dice el gato.', 'a raya is missing'], ['—Ven —dice el gato—', 'no raya at the end'], ['—Ven —dice el gato. —¡Ya voy!', 'begin a new line'], ['—Ven —dice el gato. El pato va.', 'begin a new line']]
      .map(([t, why]) => ['RAYA: ' + t, 'RAYA', () => checkSigns(t, 'page 1', true).filter((m) => m.includes(why))]),
    ['PAG «la segunda página» in a question', 'PAG', () => run(early({ talk: ['¿Quién toma sopa en la segunda página?', '¿Quién se asoma?'] }))],
    ['PAG «la primera página» in the note', 'PAG', () => run(early({ note: note(4, ['toma']) + ' Lean la primera página con miedo.' }))],
    ['POSA a cat', 'POSA', () => page(late, 'El gato se posa | en la silla. ¡Ay!')],
    ['POSA a frog beside a bird', 'POSA', () => page(late, 'La paloma mira. | El sapo se posa ahí.')],
    ['POSA in a question', 'POSA', () => run(early({ talk: ['¿En qué mueble se posa?', '¿Quién se asoma?'], pages: ['Tito toma sopa.', 'La mula pasa. | Tito nota la mula.', 'Tina se asoma.'] }))],
    ['a page without a sign at its end', 'no sign at the end', () => page(early, 'Tito toma sopa')],
    ['a title with two capitals', 'P title', () => run(late({ title: 'El Gallo Amarillo' }))],
    // the picture readers
    ['a cover the book does not show', 'cover picture is not', () => run(theme('C', { cover: { theme: 'animals', noun: 'whale', words: ['ballena'] } }))],
    ['a word nobody carries', 'T1', () => page((o) => theme('A', o), 'Aquí hay un gato gris.')],
    ['the picture word is not in the text', 'T2', () => page((o) => theme('C', o), 'Aquí está un perro.')],
    ['four new words', 'T1', () => run(theme('C', { newWords: ['a', 'b', 'c', 'd'] }))],
    ['a new word the book never uses', 'nowhere', () => run(theme('C', { newWords: ['avión', 'marimba'] }))],
    ...Object.keys(LEVELS).map((k) => [(LEVELS[k].words + 1) + ' words at nivel ' + k, 'T3', () => page((o) => theme(k, o), Array(LEVELS[k].words).fill('no').join(' ') + ' gato.')]),
    ['two sentences at nivel A', 'sentences', () => page((o) => theme('A', o), '¡Mira! | Es un gato.')],
    ['a nivel G book of three pages', '7 pages', () => run({ ...theme('C'), level: 'G' })],
    ['five short lines at nivel G (large type)', 'T4', () => page((o) => theme('G', o), 'El gato | va. | Ya no. | Ya sí. | Y se va.')],
    ['six lines at nivel I', 'F7', () => page((o) => theme('I', o), 'El | gato | va | aquí | y allá | y ya no.')],
    ['a sight word at two levels', 'S1', () => checkLevels({ A: { sight: ['el', 'un'] }, B: { sight: ['El'] } })],
    ['one title twice', 'the title', () => checkTogether([{ id: 'a', title: 'La mesa' }, { id: 'b', title: '¡La mesa!' }])],
    ['one cover twice in a level', 'K1', () => checkTogether([theme('A', { id: 'a' }), theme('A', { id: 'b', title: 'Otro' })])],
    ['lexicon: syllables that spell another word', 'L1', () => checkLexicon({ mesa: { syl: 'me-so', stage: 3 } }, {})],
    ['list: one word with and without its accent', 'L3', () => { try { buildLexicon({ WORDS: ['arbol', 'árbol'], NAMES: [] }); return []; } catch (e) { return [e.message]; } }],
    ['warm-up: a word of another etapa', 'L4', () => checkLexicon(lex, { 3: ['mula'] })],
    ...[['mamá', 2], ['lee', 2], ['sapo', 3], ['asoma', 3], ['pato', 4], ['nota', 4], ['sol', 5], ['león', 5], ['tenis', 5], ['rosa', 6], ['torre', 6], ['pera', 6], ['dedo', 7], ['siete', 7], ['ruido', 7], ['baúl', 8], ['vaso', 8], ['nube', 8], ['casa', 9], ['queso', 9], ['caracol', 9], ['gato', 10], ['guitarra', 10], ['foca', 11], ['leche', 11], ['uña', 11], ['jabón', 12], ['gente', 12], ['girasol', 12], ['llave', 13], ['yoyo', 13],
      ['hoja', 14], ['zapato', 14], ['cena', 14], ['libro', 15], ['tren', 15], ['flor', 15], ['tlacuache', 15], ['pingüino', 16], ['taxi', 16], ['kilo', 16], ['resbaladilla', 17], ['mariposa', 9]].map(([w, n]) => ['etapa: ' + w + ' waits for etapa ' + n, 'etapa', () => (st(w) === n ? ['etapa'] : ['etap ' + st(w)])]),
    ...[['señorñ', 'no vowel|outside|cannot'], ['aaah', 'three equal'], ['pizza', 'double consonant'], ['ápíz', 'two accents'], ['psst', 'no vowel|double|equal'], ['l’uva', 'outside']].slice(1).map(([w, why]) => ['the list refuses ' + w, 'yes', () => [new RegExp(why).test(parse(w).refuse || '') ? 'yes' : 'no: ' + parse(w).refuse]]),
  ];
  const is = (entry, want) => ['syllables: ' + want, () => { const got = parse(entry).syl; return got === want ? [] : ['got ' + got]; }];
  const sen = (t, n) => ['sentences: ' + t, () => (sentences(t) === n ? [] : ['got ' + sentences(t)])];
  const fine = (t) => ['signs that are right: ' + t, () => checkSigns(t, 'page 1')];
  const OK = [
    ...[['mesa', 'me-sa'], ['pasto', 'pas-to'], ['perro', 'pe-rro'], ['calle', 'ca-lle'], ['leche', 'le-che'], ['libro', 'li-bro'], ['atlas', 'a-tlas'], ['tlacuache', 'tla-cua-che'], ['instante', 'ins-tan-te'], ['monstruo', 'mons-truo'], ['día', 'dí-a'], ['dio', 'dio'], ['león', 'le-ón'], ['baúl', 'ba-úl'], ['agua', 'a-gua'], ['guitarra', 'gui-ta-rra'], ['pingüino', 'pin-güi-no'], ['queso', 'que-so'], ['hoy', 'hoy'], ['reina', 'rei-na'],
      ['huevo', 'hue-vo'], ['ciudad', 'ciu-dad'], ['leer', 'le-er'], ['enorme', 'e-nor-me'], ['abeja', 'a-be-ja'], ['inglés', 'in-glés'], ['doctor', 'doc-tor'], ['camión', 'ca-mión'], ['yoyo', 'yo-yo'], ['chapulín', 'cha-pu-lín'], ['*piz-za', 'piz-za'], ['*pop-corn', 'pop-corn']].map(([e, w]) => is(e, w)),
    sen('“¡Ven!”, dice Lía.', 1), sen('“¿Mis lentes?”, dice papá. En la mesa no están.', 2), sen('Lía ríe. “¡Ven!”.', 2), sen('¿Dónde está Leo? ¡Aquí!', 2), sen('Y luego… un gato.', 1), sen('Una paloma se asoma: “¡Es mío!”.', 1),
    ...['“¡Ven!”, dice Lía.', 'Lía dice: “Ven”.', 'La nube los ve: “¡Son dos!”.', '¿Y eso?', '¿Me da avena?', '¡No, Motas, no!', 'El agua está fría.', 'Un águila y una abeja.', 'Solo veo un gato.', '“¿Qué miran?”, dice Rita.', 'Siete u ocho.', '¡Qué rico!', 'Lo pinté ayer.', '¿De quién es?', 'Este es mi perro.', 'Hay barcos y hielo.'].map(fine),
    ...['—¿Me ayudas? | —dice Regina. | —Sí —contesta Iker—. | ¡Vamos ya!', 'El gato no baja. | —¡Baja! —grita Renata. | El gato no quiere.', '—Ven —dice Lía—, | que ya es de noche.', 'La palabra “luna” | está en el pizarrón.', 'Regina mira: | —¡Es mío!'].map((t) => ['RAYA that is right: ' + t, () => checkSigns(t, 'page 1', true)]),
    ['a good page of nivel G with speech', () => page((o) => theme('G', o), '—¡Ven! —dice el gato. | El pato va.')],
    ['RAYA: what is read from a letter stands in “ ” (allow)', () => page((o) => theme('G', { ...o, allow: ['comillas'] }), 'El gato lee: | “Ven aquí”.')],
    ['RAYA: a voice counts as one sentence with its narrator', () => (sentences('—¿Me ayudas? —dice Regina.') === 1 && sentences('—Sí —contesta Iker—. ¡Vamos!') === 2 ? [] : ['got ' + sentences('—¿Me ayudas? —dice Regina.')])],
    ['RAYA: the voices of a page', () => (JSON.stringify(G.paragraphs('Va Lía. | —¡Ven! —dice Iker. | El gato no va. | —Yo sí —dice Lía—. ¡Ya voy!')) === JSON.stringify(['Va Lía.', '—¡Ven! —dice Iker.', 'El gato no va.', '—Yo sí —dice Lía—. ¡Ya voy!']) ? [] : ['paragraphs'])],
    ['RAYA: the line breaker begins each voice on a line', () => { const x = require('./wrap.es.js').wrap('El gato no baja. —¡Baja! —grita Renata. El gato no quiere.', 5); return x ? checkSigns(x, 'page 1', true) : ['no break']; }],
    ['RAYA: the note may name the sign', () => checkSigns('Aquí el diálogo empieza con guion largo (—).', 'note')],
    ['PAG not: al principio, en la última página, la página 2', () => run(early({ note: note(4, ['toma']) + ' Lean el principio y la última página con miedo. Miren la página 2.' }))],
    ['POSA not: a dove, everybody for a photo', () => [...page(late, 'La paloma se posa | en la silla. ¡Ay!'), ...page(late, 'Todos posan. ¡Uno, dos! | Ya está la foto.')].filter((m) => m.includes('POSA'))],
    ['dice is read at sight at etapa 5 and sounded out from etapa 14', () => (!refuseFirst('dice', 5, lex) && refuseFirst('dice', 4, lex) && lex.dice.stage === 14 ? [] : ['dice'])],
    ['both cases from the first book on', () => (!caps({ series: 'first', stage: 2 }) && !caps({ series: 'theme', level: 'A' }) ? [] : ['caps'])],
    ['the name of an etapa', () => (stageName(2) === 'm, l' ? [] : [stageName(2)])],
    ['a chip in syllables, a word read at sight undivided', () => { const s = syllables({ id: 'x', series: 'first', stage: 5 }, lex); return s.chip('mesa') === 'me-sa' && s.chip('dice') === 'dice' && s.text('La mesa.') === 'La mesa.' ? [] : [s.chip('mesa') + s.chip('dice')]; }],
    ['a good book of etapa 4', () => run(early())], ['a good book of etapa 13', () => run(late({ answers: ['~Yolanda', 'A la silla'], talk: ['¿Quién no canta?', '¿A dónde llega el pollo?'] }))],
    ['a good book with its own warm-up', () => run(early({ warm: ['tina', 'tuna', 'mono', 'pato', 'moto', 'pan'].map((w) => (w === 'pan' ? 'mesa' : w)) }))],
    ['a care word the book allows', () => page(late, 'El gallo canta. | El ' + LIVE.CARE[0] + ' no.', { allow: [LIVE.CARE[0]] }).filter((m) => m.includes('F5'))],
    ['a figure with its source', () => run(early({ note: note(4, ['toma']) + ' Una mula carga 80 kilos.', src: ['mula'] }))],
    ['a page named in the note is no figure', () => run(early({ note: note(4, ['toma']) + ' Miren la página 2 y la página 4.' }))],
    ['Q-C both readings give one answer: allowed', () => run(early({ allow: ['dos lecturas'], talk: ['¿Qué animal mira Tito?', '¿Quién se asoma?'], answers: ['La mula', 'Una paloma'] }))],
    ['Q-B «primero» when the cover is page 2', () => run(theme('C', { talk: ['¿A qué sube primero el gato?', '¿Qué ve?'] }))],
    ['D the article, a call, a possessive', () => ['El abuelo va.', '“Abuelo, ¡ven!”.', '¡Abuela! ¡Ven!', 'Es mi abuelo.', '¡Hola, abuela!', 'Los abuelos y las tías.', 'Para el tío y la tía.'].flatMap(G.bareKin)],
    ['YO against another person: allowed', () => page((o) => theme('C', { ...o, allow: ['yo'] }), 'Yo veo un gato.')],
    ['FAM not: «en tu casa», a mother of the book', () => run(late({ answers: ['~Yolanda', 'A la silla'], talk: ['¿Quién no canta?', '¿A dónde llega el pollo?'], note: note(13, ['calle']) + ' ¿Qué se oye en tu casa por la mañana?' }))],
    ['SAFE a child who swims beside an adult', () => page(late, 'Yolanda va a nadar. | ¡Qué bueno!', { note: note(13, ['calle']) + ' Siempre con un adulto.' }).filter((m) => m.includes('SAFE'))],
    ['WRONG not: in front of the window, under a tree in the sun', () => [...page(late, 'Frente a la ventana | pasan dos gallos.'), ...page(late, 'Hay sol. Yolanda duerme | bajo un árbol.')].filter((m) => m.includes('WRONG'))],
    ['MX not: ustedes, carro', () => page(late, '¿Vieron ustedes el carro? | ¡Qué bueno!').filter((m) => m.includes('MX'))],
    ['E one book in five with a name of today', () => checkTogether(Array.from({ length: 10 }, (_, i) => ({ id: 'zz' + i, title: 'Prueba ' + 'abcdefghij'[i], pages: [i % 5 ? 'Lola va.' : 'Ximena va.'] })))],
    ...['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'].map((k) => ['a good picture reader of nivel ' + k, () => run(theme(k, k >= 'C' ? { newWords: [] } : {}))]),
    ['every warm-up list holds eight words or more', () => Object.entries(LIVE.WARM).filter(([, v]) => v.length < 8).map(([k]) => k)],
    ['six warm-up words in every decodable book', () => books.filter((b) => b.series === 'first' && warmUp(b).length !== 6).map((b) => b.id)],
    ['words added by a part leave the first 60 books as they are', () => { const L2 = { ...lex, mesa: { syl: 'me-sa', stage: 17, why: 'x' } }; return books.filter(isLive).filter((b) => JSON.stringify([warmUp(b), wordsOf(b, L2), checkBook(b, L2)]) !== JSON.stringify([warmUp(b), wordsOf(b, LIVE_LEX), []])).map((b) => b.id); }],
    ['every real book passes', () => books.flatMap((b) => checkBook(b, lex))],
  ];
  let caught = 0;
  for (const [name, rule, go] of P) { const got = go(); if (got.some((m) => m.includes(rule))) caught++; else fail('POISON not caught: ' + name + ' (wanted ' + rule + '; got ' + (got.join(' | ') || 'nothing') + ')'); }
  for (const [name, go] of OK) { const got = go(); if (got.length) fail('POISON (must pass) refused: ' + name + ' (' + got.join(' | ') + ')'); else caught++; }
  console.log(caught + ' of ' + (P.length + OK.length) + ' poisons caught (' + OK.length + ' of them must pass)');
};
