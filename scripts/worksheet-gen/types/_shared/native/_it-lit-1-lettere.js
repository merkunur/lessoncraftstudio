/**
 * _it-lit-1-lettere.js: the letters of Italian classe prima, two at a time (Batch it-lit-1, 2026-12-30): G1-710 A E O · G1-711 I U · G1-714 M L ·
 * G1-716 S N · G1-719 R V · G1-720 P T · G1-724 F D · G1-725 B Z (STAMPATO MAIUSCOLO, tappe 1 to 7) and G1-727 J K W X Y (small print).
 * One engine; what a page may use comes from the tappa of our libretti. Letters that are easily confused never stand on one page: no
 * picture of M, L with one of N, none of F with V, P with B, T with D, S with Z (NOT). The picture in the letter card is no answer.
 */
'use strict';
const P = require('./_it-lit-1-parti.js');
const { X, C, sec } = P;

const START = {
  A: 'ape albero anello ananas arancia anatra asino armadio agnello aquilone arcobaleno altalena', E: 'elefante erba', O: 'orso oca orologio ombrello orecchio onda', I: 'imbuto igloo insalata', U: 'uova uccello unghia',
  M: 'moto mucca matita melone miele maglietta martello medusa mulino maschera montagna maiale mela', L: 'libro limone leone lampada letto lumaca latte lavagna luna lama', S: 'sole sale serpente semaforo salvadanaio secchio sega', N: 'naso nido noci nuvola nota',
  R: 'rosa razzo riccio righello robot radio rinoceronte rondine rastrello rana', V: 'violino verme vulcano vestito vaso', P: 'pera pane pesce palla penna pinguino panda pomodoro polpo patata pecora pesca pentola padella pettine peperone pulcino pala',
  T: 'telefono tenda tavolo tigre tamburo tartaruga tazza tulipano topo', F: 'fiore farfalla fungo forbici forno forchetta foca faro finestra formaggio fata fontana formica fuoco', D: 'dado dito dinosauro dente domino divano', B: 'banana balena borsa bambola bottone barca', Z: 'zaino zucca zanzara',
};
const pool = (l) => START[l].split(' ');
/** what never stands beside the letters of the page: the sound that is easily taken for them, and what begins with the letter in two ways */
const NOT = { M: 'N', L: '', S: 'Z', N: 'M', R: 'L', V: 'F', P: 'BD', T: 'D', F: 'V', D: 'TB', B: 'DP', Z: 'S', A: '', E: '', O: '', I: '', U: '' };
const DATA = {
  'G1-710': { L: ['A', 'E', 'O'], st: 1, head: ['aereo', 'elicottero', 'occhio'], other: 'mela sole luna mano rana topo pera lupo nave dado fiore banana libro volpe gatto', ends: { A: 'oca mela luna rana rosa banana zebra', E: 'ape sole nave leone cane pane elefante', O: 'orso topo lupo dado albero naso libro' } },
  'G1-711': { L: ['I', 'U'], st: 1, head: ['isola', 'uva'], other: 'mela sole luna mano rana topo pera lupo nave dado fiore banana libro volpe gatto', all5: 'ape anello arancia asino anatra;elefante erba elicottero;imbuto igloo insalata;orso oca ombrello orologio;uova uccello unghia' },
  'G1-714': { L: ['M', 'L'], st: 2, head: ['mano', 'lupo'], syl: 'mano=MA matita=MA maiale=MA mela=ME melone=ME medusa=ME moto=MO mulino=MU libro=LI limone=LI leone=LE luna=LU lumaca=LU lama=LA lavagna=LA', words: ['mela', 'miele', 'lama', 'olio'], few: true, copy: ['mela', 'miele', 'lama', 'mele', 'mulo', 'olio', 'lima'], read: ['MELA', 'MIELE', 'LAMA', 'MULO', 'ALI', 'LIMA', 'MELO', 'OLIO'],
    sent: [['La mela è mia.', 'mela'], ['Il miele è mio.', 'miele'], ['Il lama mi ama.', 'lama'], ['Lia ama la mela.', 'mela'], ['Leo ama il miele.', 'miele'], ['Lola ama il lama.', 'lama'], ['È olio.', 'olio'], ['È miele.', 'miele'], ['È mia la mela!', 'mela']], dict: ['MA', 'LE', 'MI', 'LO', 'MU', 'LA', 'ME', 'LI', 'MO', 'LU'] },
  'G1-716': { L: ['S', 'N'], st: 3, head: ['sedia', 'nave'], syl: 'sole=SO sale=SA semaforo=SE sega=SE sedia=SE nave=NA naso=NA nido=NI noci=NO nuvola=NU nota=NO', words: ['sole', 'naso', 'sale', 'luna', 'leone', 'limone', 'mano', 'melone', 'maiale'], copy: ['luna', 'naso', 'sole', 'nome', 'sale', 'limone'], read: ['SOLE', 'NASO', 'NOME', 'LUNA', 'SALE', 'SEMI', 'NONNO'],
    sent: [['Il leone è solo.', 'leone'], ['C’è la luna.', 'luna'], ['Il naso è mio.', 'naso'], ['C’è il sole.', 'sole'], ['Lina ama il melone.', 'melone'], ['Noemi usa il sale.', 'sale'], ['Elena usa la mano.', 'mano'], ['Simone ama il limone.', 'limone']], dict: ['SO', 'NA', 'SI', 'NE', 'SU', 'NO', 'SA', 'NI', 'SE', 'NU'] },
  'G1-719': { L: ['R', 'V'], st: 4, head: ['ragno', 'volpe'], syl: 'rosa=RO rana=RA radio=RA righello=RI robot=RO regalo=RE rinoceronte=RI vaso=VA vestito=VE', words: ['rana', 'rosa', 'vaso', 'nave', 'uva', 'uova', 'luna'], copy: ['rana', 'nave', 'rosa', 'vaso', 'neve', 'uva', 'ramo'], read: ['RANA', 'NAVE', 'MARE', 'NEVE', 'VELA', 'RAMO', 'ROSA'],
    sent: [['La nave va.', 'nave'], ['La rana va via.', 'rana'], ['Il vaso è nuovo.', 'vaso'], ['Mara ama la rosa.', 'rosa'], ['Mario vuole un melone.', 'melone'], ['In mare c’è una nave.', 'nave'], ['Il leone vive in savana.', 'leone']], dict: ['RA', 'VE', 'RO', 'VI', 'RU', 'VA', 'RE', 'VO', 'RI', 'VU'] },
  'G1-720': { L: ['P', 'T'], st: 5, head: ['pizza', 'torta'], syl: 'pera=PE pane=PA patata=PA pala=PA peperone=PE pecora=PE pomodoro=PO padella=PA telefono=TE tavolo=TA topo=TO tulipano=TU', words: ['pane', 'pera', 'topo', 'lupo', 'moto', 'patata', 'matita', 'ape', 'pala'], copy: ['pane', 'topo', 'pera', 'moto', 'lupo', 'patata', 'matita'], read: ['PANE', 'TOPO', 'LUPO', 'RETE', 'PINO', 'MOTO', 'PERA'],
    sent: [['Il topo tira la rete.', 'topo'], ['Tina posa la matita.', 'matita'], ['Il lupo è in tana.', 'lupo'], ['Papà è in moto.', 'moto'], ['La pera è matura.', 'pera'], ['La patata è salata.', 'patata'], ['Rita vuole il pane.', 'pane'], ['Tito usa la pala.', 'pala']], dict: ['PA', 'TO', 'PE', 'TI', 'PU', 'TA', 'PI', 'TE', 'PO', 'TU'] },
  'G1-724': { L: ['F', 'D'], st: 6, head: ['foglia', 'delfino'], syl: 'foca=FO faro=FA fata=FA fontana=skip dado=DA dito=DI dinosauro=DI domino=DO divano=DI finestra=FI formica=skip', words: ['dado', 'dito', 'fata', 'fiore', 'nido', 'sedia', 'radio', 'divano', 'medusa'], copy: ['dado', 'dito', 'fata', 'nido', 'fiore', 'sedia'], read: ['FATA', 'DADO', 'FUMO', 'DITO', 'NIDO', 'FIORE', 'DONO'],
    sent: [['Dino vede un fiore.', 'fiore'], ['La fata fa un dono per Ada.', 'fata'], ['Edo tira il dado.', 'dado'], ['Il nido è pieno.', 'nido'], ['Dario ripara la sedia.', 'sedia'], ['La radio suona.', 'radio'], ['La medusa nuota.', 'medusa'], ['Il divano è nuovo.', 'divano']], dict: ['FA', 'DO', 'FI', 'DE', 'FU', 'DA', 'FE', 'DI', 'FO', 'DU'] },
  'G1-725': { L: ['B', 'Z'], st: 7, head: ['bicicletta', 'zebra'], syl: 'banana=BA balena=BA zaino=skip', own: ['banana', 'balena', 'zaino', 'abete'], words: ['banana', 'balena', 'zaino', 'abete', 'fata', 'nido', 'topo'], copy: ['banana', 'zaino', 'balena', 'abete', 'zio', 'tubo'], read: ['ZIO', 'BUE', 'TUBO', 'ZAINO', 'BANANA', 'ABETE', 'ZERO'],
    sent: [['Bea vuole una banana.', 'banana'], ['Lo zaino è pieno.', 'zaino'], ['La balena nuota in mare.', 'balena'], ['Zoe posa lo zaino.', 'zaino'], ['Tobia ama la banana.', 'banana'], ['C’è una balena!', 'balena'], ['Fuori c’è un abete.', 'abete'], ['Zoe vede una fata.', 'fata'], ['Tobia ama il topo.', 'topo'], ['Lo zio è in moto.', 'moto'], ['Bea tira il dado.', 'dado'], ['Bea vede un nido.', 'nido']], dict: ['BA', 'ZO', 'BE', 'ZI', 'BU', 'ZA', 'BO', 'ZE', 'BI', 'ZU'] },
};
const LOOK = { A: 'V H R N E', E: 'F B H L R', O: 'Q C D G U', I: 'L T E H F', U: 'V O N D C', M: 'N H A V E', L: 'I T E F H', S: 'C G E B O', N: 'H Z M V A', R: 'P B D F A', V: 'U A N M Z', P: 'R F B E D', T: 'I F L E H', F: 'E T P R L', D: 'O C Q G U', B: 'R E S P H', Z: 'N S T E V' }; // the 21 Italian letters only: J K W X Y come in May
const and = (l) => (l.length > 1 ? l.slice(0, -1).join(', ') + ' e ' + l[l.length - 1] : l[0]);
const VOC = new Set([...'AEIOU']);

const header = (D) => X.row(D.L.map((g, i) => X.cream(X.row(`<span class="no-t" data-dk-box style="font-size:38px;line-height:46px;color:${X.T.teal}">${g}</span>` + P.pc(D.head[i], 50) + (VOC.has(g) ? '' : `<span class="no-t" data-dk-box style="font-size:17px;line-height:22px;color:#3A3530">${'AEIOU'.split('').map((v) => g + v).join(' ')}</span>`), 12, 'justify-content:center;width:100%'), Math.floor((X.W - (D.L.length - 1) * 10) / D.L.length), 60, 'padding:0 10px;')).join(''), 10);

function hears(D, v, rng) {
  const other = (g) => { const bad = NOT[g] + g; return D.st === 1 ? D.other.split(' ') : Object.keys(START).filter((l) => !D.L.includes(l) && !D.L.some((q) => NOT[q].includes(l)) && !bad.includes(l)).flatMap((l) => pool(l).slice(0, 4)); };
  return X.col(D.L.map((g, i) => { const ok = pool(g).filter((w) => !D.head.includes(w)), k = Math.min(ok.length > 3 ? 2 + ((v + i) % 2) : 2, ok.length), tot = 6; return P.rowOf(i, () => X.snd(g, 30) + `<div style="flex:1 1 auto">${P.picMulti(rng, X.vuoro(ok, k, v, 'h' + g), X.deal(other(g), tot - k, v, 'n' + g), { sz: D.L.length > 2 ? 52 : 58, justify: 'space-between', wrap: false, calc: 'inizia:' + g })}</div>`, D.L.length > 2 ? 72 : 78); }).join(''), 6);
}
function page(id, { level, v }, rng) {
  const D = DATA[id], vow = D.st === 1, name = D.L.map((g) => g); let h = header(D);
  if (level === 1) {
    h += sec(`Di’ il nome delle figure. Cerchia quelle che cominciano con ${D.L.length > 2 ? 'la vocale della riga' : 'il suono della riga'}.`, () => hears(D, v, rng));
    h += sec('Cerca nella riga la lettera uguale alla prima e cerchiala tutte le volte.', () => P.trova(rng, D.L.map((g, i) => [g, LOOK[g].split(' '), 3 + ((v + i * 2) % 3)])));
    h += sec(`Scrivi ${and(name)}: parti dal numero 1.`, () => X.col(D.L.map((g) => P.writeLetter(g)).join(''), 6));
    if (D.L.length === 2 && vow) h += sec(`Colora di giallo la ${D.L[0]} e di rosso la ${D.L[1]}.`, () => X.cream(X.nth(['IUUIIUIU', 'UIIUUIIU', 'IIUIUUIU', 'UUIIUIUI', 'IUIUUIIU'], v).split('').map((g) => `<span data-dk-box data-lc-open="1" style="font-family:'Baloo 2',cursive;font-weight:700;font-size:62px;line-height:74px;color:#FFFFFF;-webkit-text-stroke:2.4px ${X.T.ink}">${g}</span>`).join(''), X.W, 86, 'justify-content:space-around;'));
    if (!vow) h += sec('Leggiamo insieme le sillabe.', () => P.leggiInsieme(X.vuoro(D.L.flatMap((g) => 'AEIOU'.split('').map((q) => g + q)), 7, v, 'sy')));
    return h;
  }
  if (vow) {
    if (level === 2) {
      const its = X.unpat(rng, D.L.flatMap((g, i) => X.vuoro(pool(g).concat(D.head[i]).filter((w) => w !== D.head[i] || pool(g).length < 4), g === 'E' ? 2 : 3 - (D.L.length > 2 ? 1 : 0), v, 'c' + g).map((w) => [w, g])), (q) => q[1] === D.L[0]);
      h += sec('Con quale vocale comincia? Cerchia la vocale giusta.', () => P.chips(rng, its.map(([w, g]) => [w, g, ...(D.L.length > 2 ? D.L.filter((q) => q !== g) : [D.L.find((q) => q !== g), X.nth(['A', 'E', 'O'], v + w.length)])]), { n: 3, cols: 2, sz: 58, h: 76, calc: 'inizia' }));
      h += sec('Leggi le vocali in fila, prima avanti e poi indietro.', () => P.leggiInsieme(X.nth(D.ends ? ['AOEAEOA', 'OEAOAEO', 'EAOEOAE', 'AEOOAEA', 'OAEAOEO'].map((q) => [...q]) : [['A', 'O', 'E', 'I', 'A', 'U', 'O'], ['O', 'E', 'A', 'U', 'I', 'O', 'E'], ['E', 'A', 'U', 'O', 'I', 'E', 'A'], ['I', 'O', 'A', 'E', 'U', 'A', 'I'], ['U', 'E', 'O', 'A', 'I', 'U', 'E']], v)));
      h += sec('Guarda la vocale e scrivila nei quadretti.', () => X.col(D.L.map((g) => P.quadri([{ ch: g }, null, null, null, null, { ch: g, mode: 'trace' }, null, null, null, null, null, null, null, null, null, null, null])).join(''), 6));
      return h;
    }
    if (D.ends) {
      h += sec('Con quale vocale finisce la parola? Scrivi la vocale.', () => { const its = P.stanzeOrder(rng, ['A', 'E', 'O'].flatMap((g, i) => X.vuoro(D.ends[g].split(' '), 2, v, 'e' + g).map((w) => [w, i])), 3); P.say(its.map((q) => q[0])); return X.grid(its.map(([w, i], k) => P.rowOf(k, () => P.pc(w, 60) + X.ans('AEO'[i], { w: 44, h: 44, calc: 'finisce:' + w }), 80, (X.W - 20) / 3)), 3); });
      h += sec('Ascolta le due parole. Finiscono con la stessa vocale? Cerchia sì o no.', () => { const same = [['mela', 'luna'], ['topo', 'lupo'], ['sole', 'nave'], ['rosa', 'rana'], ['pane', 'leone'], ['orso', 'naso'], ['zebra', 'oca']], diff = [['mela', 'topo'], ['sole', 'luna'], ['lupo', 'nave'], ['rana', 'cane'], ['pane', 'orso'], ['naso', 'rosa'], ['leone', 'oca']]; const k = 1 + (v % 3), l = X.unpat(rng, X.vuoro(same, k, v, 's').map((p) => [p, true]).concat(X.vuoro(diff, 4 - k, v, 'd').map((p) => [p, false])), (q) => q[1]); X.readAloud('Le parole da dire', X.rows(l.map((q) => q[0].join(', ')), ' · ')); return X.grid(l.map((q, i) => P.rowOf(i, () => X.pick(['SÌ', 'NO'], q[1] ? 0 : 1, { h: 38, minW: 66, fs: 20, calc: 'uguali:' + q[0].join(',') }), 56, P.H2, 'justify-content:space-around;')), 2); });
    } else {
      const g5 = D.all5.split(';').map((s) => s.split(' '));
      h += sec('Con quale vocale comincia? Scrivi la vocale.', () => { const its = P.stanzeOrder(rng, 'AEIOU'.split('').map((g, i) => [X.nth(X.deal(g5[i], g5[i].length, 1, 'v' + g), v), i]).concat([[X.nth(X.deal(g5[(v * 2) % 5].slice().reverse(), g5[(v * 2) % 5].length, 1, 'w'), v + 1), (v * 2) % 5]]), 5).filter((q, i, a) => a.findIndex((z) => z[0] === q[0]) === i); P.say(its.map((q) => q[0])); return X.grid(its.map(([w, i], k) => P.rowOf(k, () => P.pc(w, 60) + X.ans('AEIOU'[i], { w: 44, h: 44, calc: 'inizia:' + w }), 80, (X.W - 20) / 3)), 3); });
      h += sec('A, E, I, O, U: quale vocale manca nella fila? Scrivi la vocale.', () => { const V5 = 'AEIOU'.split(''), miss = X.rot([1, 3, 0, 4, 2], v).slice(0, 4); return X.grid(miss.map((m, i) => P.rowOf(i, () => X.row(V5.map((q, j) => (j === m ? X.ans(q, { w: 36, h: 38, calc: 'fila' }) : X.t(q, 24, { read: false }))).join(''), 12, 'flex:1 1 auto;justify-content:space-around'), 58, P.H2)), 2); });
    }
    h += sec('Ascolta e scrivi le vocali che senti.', () => P.dettato(X.nth(D.ends ? [['O', 'A', 'E', 'A', 'O', 'E'], ['E', 'O', 'A', 'E', 'A', 'O'], ['A', 'E', 'O', 'O', 'E', 'A'], ['O', 'E', 'A', 'O', 'A', 'E'], ['E', 'A', 'O', 'A', 'E', 'O']] : [['U', 'A', 'I', 'E', 'O', 'U'], ['I', 'O', 'U', 'A', 'E', 'I'], ['O', 'I', 'E', 'U', 'A', 'I'], ['E', 'U', 'O', 'I', 'U', 'A'], ['A', 'I', 'U', 'O', 'I', 'E']], v), { cols: 6, one: true, label: 'Le vocali da dire' }));
    return h;
  }
  const S = D.syl.split(' ').map((x) => x.split('=')).filter((q) => q[1] !== 'skip');
  if (level === 2) {
    const three = D.own ? X.vuoro(D.own, 2, v, 'w').concat(X.vuoro(D.words.filter((q) => !D.own.includes(q)), 1, v, 'w1')) : X.vuoro(D.words, 3, v, 'w'), cop = X.vuoro(D.copy, 3, v, 'co'), enough = S.length >= 6;
    if (enough) h += sec('Di’ il nome della figura. Con quale sillaba comincia? Cerchia la sillaba.', () => P.chips(rng, P.libere(S, 6, v, 'sil', three.concat(cop)).map(([w, s]) => [w, s, ...X.vuoro('AEIOU'.split('').filter((q) => q !== s[1]), 2, v + s.charCodeAt(1), w).map((q) => s[0] + q)]), { n: 3, cols: 2, sz: 48, h: 60, gap: 6, fs: 21, minW: 50, calc: 'sillaba' }));
    else h += sec('Ascolta e cerchia la sillaba che senti.', () => P.ascolta(rng, X.vuoro(D.dict, 6, v, 'asc').map((s, i) => [s, ...X.vuoro(D.dict.filter((q) => q !== s && (q[0] === s[0] || q[1] === s[1])), 2, v + i, 'x' + s)]), { h: 52 }));
    h += sec('Leggi la parola e cerchia la sua figura.', () => P.leggi(rng, three.map((w, i) => [w, w, ...X.vuoro(D.words.filter((q) => q !== w), 2, v + i, 'z' + w)]), { h: 58, sz: 44 }));
    h += sec('Leggi la parola e copiala: una lettera per quadretto.', () => X.col(cop.map((w) => P.quadWord(w, { n: 17 })).join(''), 6));
    return h;
  }
  const wr = D.own ? X.rot(D.own, [0, 2, 1, 3, 2][(v - 1) % 5] + Math.floor((v - 1) / 5)) : X.vuoro(D.words.filter((w) => w !== 'abete' && w !== 'naso'), D.few ? 2 : 4, v, 'l3'), fr = P.frasi(D.sent, D.few ? 2 : 3, v, 'fr', wr);
  h += sec('Scrivi il nome della figura: una sillaba per casella.', () => P.scrivi(wr.map((w) => [w, []]), { h: 74 }));
  h += sec('Leggi la frase e cerchia la figura giusta.', () => P.leggi(rng, fr.map((q, i) => [q[0], q[1], ...X.vuoro(D.words.filter((w) => w !== q[1] && !P.tok(q[0]).includes(w)), 2, v + i, 'q' + q[1])]), { fs: 21, h: 66 }));
  if (D.few) h += sec('Leggi le parole e copiale: una lettera per quadretto.', () => X.col(P.libere(D.copy, 3, v, 'c3', wr).map((w) => P.quadWord(w, { n: 17 })).join(''), 6));
  h += sec('Ascolta e scrivi le sillabe che senti.', () => P.dettato(X.vuoro(D.dict, 6, v, 'di'), { cols: 3, label: 'Le sillabe da dire' }));
  return h;
}

/* ------------------------------------------------------------------ J K W X Y */
function straniere({ level, v }, rng) {
  const L5 = ['j', 'k', 'w', 'x', 'y'], NAMES = 'j: i lunga · k: cappa · w: vu doppia · x: ics · y: ipsilon (o i greca)'; let h = '';
  if (level === 1) {
    X.note('I nomi delle lettere: ' + NAMES + '.');
    h += sec('Le lettere venute da lontano. Diciamo il loro nome.', () => X.row(L5.map((g) => X.cream(X.row(`<span class="no-t" data-dk-box style="font-size:30px;line-height:38px;color:${X.T.teal}">${g.toUpperCase()} ${g}</span>`, 0, 'justify-content:center;width:100%'), 127, 54, 'padding:0 6px;')).join(''), 10));
    h += sec('Quale di queste lettere c’è nel nome della figura? Cerchia la lettera.', () => P.chips(rng, X.vuoro([['jeans', 'j'], ['koala', 'k'], ['taxi', 'x'], ['yogurt', 'y'], ['yo-yo', 'y'], ['kiwi', 'k']], 4, v, 'jk').map(([w, g], i) => [w, g, ...X.vuoro(L5.filter((q) => q !== g && !w.includes(q)), 2, v + i, w)]), { h: 78, minW: 48, calc: 'contiene' }));
    h += sec('Cerca nella riga la lettera uguale alla prima e cerchiala tutte le volte.', () => P.trova(rng, X.vuoro([['j', ['i', 'l', 'g', 'y', 'f']], ['k', ['h', 'l', 't', 'x', 'f']], ['w', ['v', 'm', 'u', 'n', 'y']], ['x', ['k', 'v', 'z', 'y', 's']], ['y', ['v', 'g', 'j', 'u', 'x']]], 3, v, 'tr').map(([g, l], i) => [g, l, 3 + ((v + i) % 3)])));
    h += sec('Scrivi le lettere sulla riga.', () => X.col(X.vuoro(L5, 2, v, 'sc').map((g) => P.rigaLetter(g)).join(''), 4));
    return h;
  }
  if (level === 2) {
    h += sec('Quale lettera manca? Cerchia quella giusta.', () => P.gap(rng, X.vuoro([['kiwi', '', 'k', 'iwi', 'h', 'x'], ['kiwi', 'ki', 'w', 'i', 'x', 'j'], ['taxi', 'ta', 'x', 'i', 'k', 'w'], ['yogurt', '', 'y', 'ogurt', 'j', 'w'], ['jeans', '', 'j', 'eans', 'y', 'k'], ['koala', '', 'k', 'oala', 'x', 'j']], 4, v, 'jg'), { n: 3 }));
    h += sec('Guarda e ascolta il nome. Quale di queste lettere c’è?', () => { const N = X.vuoro([['Youssef', 'y'], ['Karim', 'k'], ['Walter', 'w'], ['Xin', 'x'], ['Jacopo', 'j'], ['Kevin', 'k'], ['Wanda', 'w'], ['Yara', 'y'], ['Jasmine', 'j']], 4, v, 'no'), pos = X.positions(rng, 4, 3); return X.grid(N.map(([n, g], i) => P.rowOf(i, () => `<div style="flex:1 1 auto">${X.t(n, 23, { read: false })}</div>` + P.wpick(rng, g, X.vuoro(L5.filter((q) => q !== g), 2, v + i, n), pos[i], { minW: 40, h: 34, calc: 'nome:' + n }), 56, P.H2)), 2); });
    h += sec('Leggi la parola e copiala.', () => X.col(X.vuoro(['kiwi', 'taxi', 'yogurt', 'jeans', 'koala', 'judo', 'karate'], 3, v, 'cp').map((w) => P.rigaDi(w, { trace: 1, X: 16 })).join(''), 4));
    return h;
  }
  h += sec('Leggi la frase. Va bene per la figura?', () => P.vero(rng, X.vuoro([['È un kiwi.', 'kiwi', true], ['È un taxi.', 'taxi', true], ['È uno yogurt.', 'yogurt', true], ['È uno yo-yo.', 'yo-yo', true], ['Sono i miei jeans.', 'jeans', true], ['È un koala.', 'koala', true]], 1 + (v % 3), v, 'si').concat(X.vuoro([['È un kiwi.', 'limone', false], ['È un taxi.', 'moto', false], ['È uno yogurt.', 'pane', false], ['È uno yo-yo.', 'palla', false], ['È un koala.', 'orso', false]], 3 - (v % 3), v, 'ko')), { h: 64 }));
  h += sec('Scrivi il nome della figura.', () => { const l = X.vuoro(['kiwi', 'yogurt', 'jeans', 'koala', 'yo-yo'], 2, v, 'l3'); P.say(l); return X.grid(l.map((w, i) => P.rowOf(i, () => P.pc(w, 54) + X.open(w, P.riga([], { w: P.H2 - 130, write: w })), 74, P.H2)), 2); });
  h += sec('Metti in ordine alfabetico: scrivi 1, 2, 3 accanto alle lettere.', () => { const sets = [['j', 'k', 'w'], ['k', 'w', 'x'], ['w', 'x', 'y'], ['j', 'w', 'y'], ['j', 'k', 'y'], ['k', 'x', 'y'], ['j', 'x', 'y']]; const two = X.vuoro(sets, 2, v, 'al'), ord = [[1, 2, 0], [2, 0, 1], [1, 0, 2], [2, 1, 0], [0, 2, 1]]; return X.grid(two.map((s, i) => P.rowOf(i, () => X.row(ord[(v + i * 2) % 5].map((k) => X.row(X.t(s[k], 25, { read: false }) + X.ans(k + 1, { w: 36, h: 36, calc: 'alfabeto' }), 6)).join(''), 22, 'flex:1 1 auto;justify-content:center'), 58, P.H2)), 2); });
  h += X.sec('Ascolta e scrivi le due parole.', () => P.dettato(X.vuoro(['taxi', 'kiwi', 'judo', 'koala'], 2, v, 'dt'), {}));
  return h;
}

const aim = (D) => { const g = and(D.L); return D.st === 1 ? [`Riconosce le vocali ${g} all’inizio delle parole, le trova in mezzo ad altre lettere e le scrive in stampato maiuscolo.`, `Sente con quale vocale comincia una parola e scrive ${g} nei quadretti.`, D.ends ? 'Sente la vocale alla fine della parola e la scrive da solo.' : 'Riconosce e scrive tutte e cinque le vocali.'] : [`Sente i suoni ${g} all’inizio delle parole, trova le lettere e le scrive in stampato maiuscolo.`, `Forma e legge sillabe e parole con ${g} e le lettere già note.`, `Scrive sillabe e parole con ${g} e legge brevi frasi.`]; };
const NOTE = { 'G1-710': 'La E di elefante e quella di erba non suonano uguali: è normale, la lettera è una sola e qui non si chiede la differenza.', 'G1-714': 'Si dice il suono: mmm, lll, non «emme» ed «elle».', 'G1-716': 'Si dice il suono: sss, nnn. La S di sole è quella dell’inizio parola; l’altra S, in mezzo a parole come rosa, si incontra leggendo, senza spiegarla.', 'G1-725': 'La Z suona in due modi, come in zebra e in zampa: vanno bene tutti e due, non è una domanda.', 'G1-719': 'Si dice il suono: rrr, vvv.', 'G1-720': 'P e T sono brevi: si dice il suono da solo, senza aggiungere una vocale.', 'G1-724': 'La F si può allungare, fff; la D è breve.' };
const PAGES = {};
for (const id of Object.keys(DATA)) { const D = DATA[id], A = aim(D); PAGES[id] = { stage: D.st, lisa: ['sì', 'no'], short: and(D.L), aim: A, fn: (a, rng) => { const h = page(id, a, rng); if (NOTE[id]) X.note(NOTE[id]); X.note('Le consegne le legge l’insegnante.'); return h; }, hint: ['Prima di scrivere, tracciamo la lettera grande in aria e poi con il dito sul banco.', 'Cerchiamo in aula altre cose che cominciano con questi suoni.', D.st === 1 ? 'Chi finisce legge le sue vocali a chi sta vicino.' : 'Chi finisce legge le sue parole a chi sta vicino.'] }; }
PAGES['G1-727'] = { stage: 16, short: 'j, k, w, x, y', fn: straniere, aim: ['Riconosce le lettere J, K, W, X, Y, ne dice il nome e le scrive.', 'Completa e legge parole e nomi con le lettere J, K, W, X, Y.', 'Legge frasi e scrive parole con le lettere J, K, W, X, Y.'], hint: ['L’alfabeto italiano ha 21 lettere; con queste cinque diventano 26.', 'Cerchiamo queste lettere nei nomi della classe.', 'Cerchiamo queste lettere su scatole, magliette e insegne.'] };
module.exports = { PAGES, build: P.builder(PAGES), DATA, START, NOT };
