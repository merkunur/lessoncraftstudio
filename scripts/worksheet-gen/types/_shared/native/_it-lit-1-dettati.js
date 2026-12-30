/**
 * _it-lit-1-dettati.js: the dictations of Italian classe prima (Batch it-lit-1, 2026-12-30): G1-163 (syllables, first words), G1-723 (words)
 * in STAMPATO MAIUSCOLO, G1-053 in four units. The words to write stand on the teacher page only; no word of the dictation is printed on
 * the child's page. Level 1 short words, level 2 longer ones, level 3 whole sentences.
 */
'use strict';
const P = require('./_it-lit-1-parti.js');
const { X, C, sec } = P;
const w = (s) => s.split(' '), pr = (s) => s.split(' ').map((x) => x.split('/'));
const has = (re) => (q) => re.test(q);

const D = {
  'G1-163': { st: 5, short: 'sillabe e prime parole',
    syl: w('MA LO SI NE RU VA PO TE LA MI SO NU RE VI PA TO LE MU SA NI RO VE PI TU'),
    l2: w('mela luna nave topo pera rana lupo vaso rosa sole naso rete pino mare neve tana ramo vela nome sale'), p2: pr('luna/lana topo/tipo rana/lana nave/neve vaso/naso mano/nano sale/sole vela/velo pino/vino tana/lana pera/vera mela/tela muro/puro nota/nata rosa/riso'),
    l3: w('patata limone matita melone sapone panino moneta sirena savana'), f3: [['La nave va.', 'nave'], ['Il lupo è solo.', 'lupo'], ['La mela è mia.', 'mela'], ['Il vaso è nuovo.', 'vaso'], ['La rosa è mia.', 'rosa'], ['Il topo è in tana.', 'topo'], ['La pera è matura.', 'pera'], ['La luna è piena.', 'luna']] },
  'G1-723': { st: 7, short: 'parole con le lettere già note',
    l1: w('pino vaso dito fata tubo dado nido fumo zio bue filo dono muro rete lupo fiume fila'), p1: pr('dito/dita vaso/naso dado/dato fumo/fune bue/due zio/zia filo/fila vela/tela zero/vero fiore/fiori tuta/muta nido/lido bene/bere luna/duna pane/cane'.replace(' pane/cane', '')),
    l2: w('sedia banana farina balena zaino medusa abete divano radio fiore patata matita limone sirena'), p2: pr('sedia/media zaino/nano fiore/fiume matita/patata divano/divino balena/banana tavolo/favola radio/sale limone/melone sapone/salone moneta/pineta farina/marina sereno/sirena savana/lavata'.replace('zaino/nano ', '').replace(' radio/sale', '').replace(' tavolo/favola', '')),
    f3: [['Il nido è pieno.', 'nido'], ['Zoe vede due dadi.', 'dado'], ['La fata è buona.', 'fata'], ['Lo zaino è nuovo.', 'zaino'], ['Il dito fa male.', 'dito'], ['La radio suona.', 'radio'], ['La balena nuota.', 'balena'], ['Il divano è viola.', 'divano'], ['Bea ama la banana.', 'banana']] },
  'G1-053:c-g': { st: 10, short: 'parole con C e G', ask: 'Rileggi le tue parole. La C o la G ha il suono duro o dolce?', opts: ['duro', 'dolce'], of: (q) => (/[cg][ei]/.test(q) ? 1 : 0),
    l1: w('cane casa lago gufo coda oca gola cubo gara luce cena giro gelo dieci riga gita voce cibo'), p1: pr('cane/pane giro/ghiro gita/dita noci/voci cubo/tubo luce/luna cena/pena riga/riva gola/vola lago/lato gelo/velo coda/moda'),
    l2: w('chiave oche gelato funghi pulcino chiodo pagina laghi barche amici lumaca cintura vigile regina corona radici'), p2: pr('chiave/chiodo oche/oca funghi/fungo gelato/gelo amici/amiche barche/barca laghi/lago vicino/vicina cintura/cultura regina/farina'),
    f3: [['Le oche sono sul lago.', null], ['Gino cena di sera.', null], ['Il gufo vola di sera.', 'gufo'], ['Luca ha dieci noci.', 'noci'], ['Il gelato è al limone.', 'gelato'], ['La lumaca va piano.', 'lumaca'], ['Il fuoco è caldo.', 'fuoco'], ['Le barche sono sul lago.', null], ['Il pulcino cerca il cibo.', 'pulcino'], ['La chiave è nuova.', 'chiave'], ['La casa è vicino al fiume.', 'casa']] },
  'G1-053:gn-gli-sc': { st: 11, short: 'parole con GN, GLI e SC', sapere: [1, 2], nota: 'In Toscana, a Roma e in altre zone la C di cena, tra due vocali, si dice quasi come SC: diciamo la parola da sola, senza articolo, e spieghiamo che cosa vuol dire.', ask: 'Rileggi le tue parole. Quale suono difficile hanno?', opts: ['gn', 'gli', 'sc'], q: [[2, 2, 2], [3, 2, 3]], of: (q) => (/gn/.test(q) ? 0 : /gli/.test(q) ? 1 : 2),
    l1: w('ragno foglia pesce bagno pigna aglio legno sogno figlio maglia scena cigno pugno liscio fascia uscita'), p1: pr('figlio/filo sogno/sono scena/cena foglia/foglio aglio/ago cigno/cibo legno/lego pugno/pigna maglia/maga ragno/rana'),
    l2: w('montagna coniglio sciarpa cuscino lavagna piscina conchiglia maglione scivolo cicogna segnale sciame'), p2: pr('coniglio/consiglio maglione/maglia bagnato/bagno sciame/sciarpa cuscino/cugino lavagna/lasagna montagna/campagna foglio/figlio maglia/paglia sogno/segno scena/cena'),
    f3: [['Il cigno nuota nel fiume.', 'cigno'], ['Il coniglio mangia una foglia.', 'coniglio', 'foglia'], ['Il pesce esce la sera.', 'pesce'], ['Lo gnomo dorme sul cuscino.', 'gnomo', 'cuscino'], ['Il ragno è in bagno.', 'ragno'], ['La sciarpa è di lana.', 'sciarpa'], ['Il maglione è nuovo.', 'maglione'], ['La foglia cade dal ramo.', 'foglia']] },
  'G1-053:qu-cu-cqu': { st: 12, lisa: w('scuola subacqueo questo questa'), short: 'parole con QU, CU e CQU', ask: 'Rileggi le tue parole. QU, CU o CQU?', opts: ['qu', 'cu', 'cqu'], q: [[3, 2, 1], [3, 2, 3]], of: (q) => (/cqu/.test(q) ? 2 : /qu/.test(q) ? 0 : 1),
    l1: w('cuore cinque questo cuoco acqua quale quando cuoio qui dunque quota scuola'), p1: pr('quanto/canto quasi/casi qui/chi quota/ruota cinque/cinema questa/pesca cuoco/cuoio cuore/cuoio'.replace('questa/pesca', 'questa/questo')),
    l2: w('quaderno aquilone acquario scuola quindici liquido cuocere aquila subacqueo acquatico'), p2: pr('quindici/dodici aquilone/pantalone quaderno/quando cuocere/cuore qualcuno/quale acquario/acqua'.replace('aquilone/pantalone ', '')).concat(pr('quasi/casi quanto/canto qui/chi quota/ruota')),
    f3: [['Il cuoco beve acqua.', 'cuoco', 'acqua'], ['Il mio quaderno è qui.', 'quaderno'], ['Quando piove, resto a casa.', null], ['Questo cuore è per te.', 'cuore'], ['Il mio aquilone vola.', 'aquilone'], ['Nel mio acquario nuota un pesce.', 'acquario', 'pesce'], ['Quale mela vuoi?', 'mela'], ['Questo cane beve acqua.', 'cane', 'acqua']] },
  'G1-053:doppie': { st: 13, short: 'parole con le doppie', sapere: [1, 2, 3], nota: 'In alcune regioni le doppie si sentono poco quando si parla. Diciamo la parola in modo naturale, senza allungare troppo la doppia, e ripassiamo le parole a gruppi.', ask: 'Rileggi le tue parole. C’è una doppia?', opts: ['sì', 'no'], of: (q) => (/([a-z])\1/.test(q) ? 0 : 1),
    l1: w('gatto palla letto pizza mucca penna tetto latte gallo rosso luna topo cane rosa pane sole'), p1: pr('pala/palla casa/cassa note/notte sete/sette tono/tonno pena/penna rosa/rossa nono/nonno cane/canne moto/motto'.replace(' moto/motto', '')),
    l2: w('cavallo cappello gallina farfalla bottone tappeto coccinella carota patata limone matita anello uccello tavolo'), p2: pr('pala/palla casa/cassa note/notte sete/sette tono/tonno pena/penna rosa/rossa capello/cappello papa/pappa copia/coppia'.replace(' papa/pappa', '')),
    f3: [['La gallina è sul tetto.', 'gallina', 'tetto'], ['Il gatto dorme nella cassa.', 'gatto', 'cassa'], ['La mucca è bella.', 'mucca'], ['Il cavallo beve al fiume.', 'cavallo'], ['La pizza è nel piatto.', 'pizza', 'piatto'], ['La farfalla è sul fiore.', 'farfalla', 'fiore'], ['Il gatto dorme sul letto.', 'gatto', 'letto'], ['La palla è rossa.', 'palla'], ['Il cappello è giallo.', 'cappello']] },
};

/** which numbers of the dictation have the letter? */
function lettera(words, v) { for (let i = 0; i < 5; i++) { const g = X.nth(['a', 'e', 'i', 'o', 'u'], v + i), ok = words.map((q) => q.toLowerCase().includes(g)), n = ok.filter(Boolean).length; if (n >= 2 && n <= words.length - 2) return [g, ok]; } throw new Error('dettati: no letter for ' + words); }
const numeri = (ok) => X.multi(ok.map((r, i) => ({ text: String(i + 1), right: r })), { h: 40, minW: 48, fs: 20, justify: 'space-between', wrap: false, calc: 'numeri', keyText: ok.map((r, i) => (r ? i + 1 : 0)).filter(Boolean).join(', ') });

function dictation(k, { level, v }, rng) {
  const M = D[k]; let h = ''; const nota = () => { if (M.nota && M.sapere.includes(level)) X.note(M.nota); };
  if (level === 3) {
    const f = M.f3.filter((q) => q[1]), n = M.l3 ? 1 : 3, ws = M.l3 ? X.vuoro(M.l3, 4, v, 'l3') : [], seen = new Set(), fr = X.vuoro(f, f.length, v, 'f3').filter((q) => !seen.has(q[1]) && seen.add(q[1])).slice(0, M.l3 ? 2 : 3);
    if (ws.length) h += sec('Ascolta e scrivi le parole.', () => P.dettato(ws, { cols: 2, label: 'Le parole da dettare' }));
    h += sec(ws.length ? 'Ascolta e scrivi le frasi: tra due parole lascia un quadretto.' : 'Ascolta e scrivi le frasi.', () => P.dettato(fr.map((q) => q[0]), { cols: 1, label: 'Le frasi da dettare', gap: 6 }));
    h += sec('Quante parole ha ogni frase? Conta e scrivi il numero.', () => X.grid(fr.map((q, i) => X.card(X.row(`<span class="no-t" data-dk-box style="font-size:18px;line-height:24px;color:${X.T.teal}">${C('Frase')} ${i + 1}</span>` + X.ans(String(P.tok(q[0].replace(/’/g, ' ')).length), { w: 44, h: 40, calc: 'conta:' + q[0] }), 14, 'justify-content:center;width:100%'), (X.W - (fr.length - 1) * 10) / fr.length, 56)), fr.length));
    h += sec('Rileggi le tue frasi. Di che cosa parlano? Cerchia la figura giusta.', () => { const pool = [...new Set(f.map((q) => q[1]))]; const pos = X.positions(rng, fr.length, 3); return X.col(fr.map((q, i) => P.rowOf(i, () => `<div style="flex:1 1 auto"><span class="no-t" data-dk-box style="font-size:19px;line-height:26px;color:#3A3530">${C('Frase')} ${i + 1}</span></div>` + P.ppick(rng, q[1], X.vuoro(pool.filter((z) => z !== q[1] && z !== q[2] && !P.tok(q[0]).includes(z)), 2, v + i, 'p' + q[1]), pos[i], { sz: 44, calc: 'frase:' + q[0] }), 58)).join(''), 6); });
    h += sec('Scrivi tu una frase corta. Rileggila a voce alta.', () => (P.caps() ? P.writeLines(2) : P.righe(M.l3 ? 1 : 2)));
    X.note('L’ultima frase è libera: va bene ogni frase che si capisce. Leggiamo ogni frase intera, poi a pezzi, poi di nuovo intera.'); nota();
    return h;
  }
  const syll = level === 1 && M.syl, n = syll ? 9 : level === 1 ? 6 : 8, list = syll ? M.syl : level === 1 ? M.l1 : M.l2, words = M.opts ? X.unpat(rng, M.opts.length === 2 ? X.vuoro(list.filter((q) => M.of(q) === 0), Math.ceil(n / 2), v, 'a' + level).concat(X.vuoro(list.filter((q) => M.of(q) === 1), Math.floor(n / 2), v, 'b' + level)) : [0, 1, 2].flatMap((g) => X.vuoro(list.filter((q) => M.of(q) === g), M.q[level - 1][g], v, 'g' + g)), (q) => M.of(q) === 0) : X.vuoro(list, n, v, 'l' + level);
  if (syll) h += sec('Ascolta e cerchia la sillaba che senti.', () => P.ascolta(rng, X.vuoro(M.syl.filter((q) => !words.includes(q)), 6, v, 'as').map((s, i) => { const near = X.vuoro(M.syl.filter((q) => q !== s && !words.includes(q) && (q[0] === s[0] || q[1] === s[1])), 2, v + i, 'x' + s); return [s, ...near, ...X.vuoro(M.syl.filter((q) => q !== s && !words.includes(q) && !near.includes(q)), 2 - near.length, v + i, 'y' + s)]; }), { h: 56, label: 'Le sillabe da dire' }));
  else h += sec('Ascolta e cerchia la parola che senti.', () => P.ascolta(rng, P.libere(M['p' + level], 4, v, 'pp', words, (q) => q.join(' ')).map((q, i) => ((v + i * 3 + q[0].length) % 2 ? q : [q[1], q[0]])), { h: M.opts && n > 6 ? 48 : 56, gap: M.opts && n > 6 ? 5 : 8, fs: 22, minW: 96, label: 'Le parole da dire' }));
  h += sec(syll ? 'Ascolta e scrivi le sillabe.' : 'Ascolta e scrivi le parole.', () => P.dettato(words.map((q) => (syll ? q : q)), { cols: syll ? 3 : 2, label: syll ? 'Le sillabe da dettare' : 'Le parole da dettare', gap: M.opts && n > 6 ? 3 : 8 }));
  if (M.opts) h += sec(M.ask, () => { P.X.page(); return X.grid(words.map((q, i) => X.card(X.row(`<span class="no-t" data-dk-box style="font-size:18px;line-height:24px;width:20px;color:${X.T.teal}">${i + 1}</span>` + X.pick(M.opts, M.of(q), { h: 33, minW: 52, fs: 17, pad: 8, gap: 6, calc: 'suono:' + q, keyText: `${q}: ${M.opts[M.of(q)]}` }), 12, 'width:100%'), P.H2, n > 6 ? 40 : 46, 'padding:0 14px;')), 2, n > 6 ? 5 : 6); });
  else { const [g, ok] = lettera(words, v); h += sec(`Rileggi. Dove hai scritto la lettera ${g.toUpperCase()}? Cerchia quei numeri.`, () => numeri(ok)); }
  h += sec(syll ? 'Copri, ripeti a mente e scrivi di nuovo due sillabe.' : level === 1 ? 'Copri, ripeti a mente e scrivi di nuovo due parole.' : 'Scrivi di nuovo la parola più difficile.', () => P.writeLines(level === 1 && !M.opts ? 2 : 1));
  if (!M.opts) h += P.controllo(['Ho ascoltato bene.', 'Ho riletto tutto.', 'Ho corretto da solo o da sola.']);
  X.note(syll ? 'Diciamo ogni sillaba due volte, con calma.' : 'Diciamo ogni parola due volte, con calma, senza dividerla in sillabe.'); nota();
  return h;
}
const AIM = [(s) => `Ascolta e scrive ${s === 'sillabe e prime parole' ? 'le prime sillabe' : s.replace('parole', 'parole brevi')}.`, (s) => `Ascolta e scrive ${s.replace('sillabe e prime parole', 'parole di due sillabe').replace('parole con', 'parole più lunghe con')} e le rilegge.`, () => 'Ascolta una frase intera, la scrive con gli spazi giusti e la rilegge.'];
const PAGES = {};
for (const k of Object.keys(D)) PAGES[k] = { stage: D[k].st, lisa: D[k].lisa, short: 'dettato, ' + D[k].short, fn: (a, rng) => dictation(k, a, rng), aim: AIM.map((f) => f(D[k].short)), hint: ['Correggiamo insieme alla lavagna: ognuno mette a posto da sé, senza voto.', 'Teniamo le parole difficili in una scatola e le ripeschiamo domani.', 'Chi vuole detta la sua frase a chi sta vicino.'] };
module.exports = { PAGES, build: P.builder(PAGES), D };
