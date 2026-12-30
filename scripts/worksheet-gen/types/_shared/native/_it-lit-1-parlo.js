/**
 * _it-lit-1-parlo.js: talking, listening and rhymes in Italian classe prima (Batch it-lit-1, 2026-12-30): rules for talking together,
 * sitting and holding the pencil, counting-out rhymes, riddles, rhymes to say by heart, groups of words, words for feelings and senses, the
 * train of the alphabet. Rhymes, riddles and texts are written for these pages; «Ambarabà ciccì coccò» and «Un, due, tre, stella!» are
 * handed down by children and have no author. What the teacher reads aloud is not reading matter for the child.
 */
'use strict';
const P = require('./_it-lit-1-parti.js');
const { X, W, T, sec, pc, H2, C } = P;
const { pattern, PATT } = require('./_it-lit-1-corsivo.js');
const V = (l, k, v, s) => X.vuoro(l, k, v, s), w = (s) => s.split(' ');
/** what the teacher reads is printed as the class reads it: STAMPATO MAIUSCOLO in autumn */
const say = (s, fs = 20, o = {}) => X.t(C(s), fs, { read: false, ...o });
const box = (h) => `<div class="no-ans" data-dk-box style="width:${W}px;height:${h}px"></div>`;
const sino = (rng, items, o = {}) => { const l = X.unpat(rng, items, (q) => q[1]), a = o.words || ['SÌ', 'NO']; return X.col(l.map((q, i) => P.rowOf(i, () => `<div style="flex:1 1 auto">${say(q[0], o.fs || 19)}</div>` + X.pick(a, q[1] ? 0 : 1, { h: 34, minW: 54, fs: 17, gap: 8, read: false, calc: 'dire:' + q[0] }), o.h || 52)).join(''), o.gap || 6); };
const scelta = (rng, items, o = {}) => { const pos = X.positions(rng, items.length, 3); return X.col(items.map((q, i) => { const n = X.num(i), r = X.place(rng, C(q[1]), q.slice(2).map(C), pos[i]); return X.card(X.col(X.row(n + say(q[0], 19), 10) + `<div style="padding-left:30px">${X.pick(r.opts, r.right, { h: 36, minW: 90, fs: 17, pad: 11, gap: 8, read: false, calc: 'scelta:' + q[0] })}</div>`, 6), W, o.h || 88, 'padding:0 12px;'); }).join(''), o.gap || 7); };

/* ------------------------------------------------------------------ G1-679 rules for talking */
const REGOLE = ['Alzo la mano per parlare.', 'Ascolto chi parla.', 'Aspetto il mio turno.', 'Non rido di chi sbaglia.', 'Chiedo quando non ho capito.', 'Guardo chi parla.', 'Parlo a voce chiara.'];
const CASI = [['Omar alza la mano e aspetta.', true], ['Sofia parla mentre parla Leo.', false], ['Aisha guarda chi racconta.', true], ['Marco ride perché CHI ha sbagliato.', false], ['Emma chiede: «Puoi ripetere?»', true], ['Luca urla la risposta.', false], ['Leo aspetta il suo turno.', true], ['Nina gioca mentre un amico racconta.', false], ['Mei parla a voce chiara.', true], ['Diego finisce le frasi degli altri.', false]];
const DIRE = [['Non hai capito. Che cosa dici?', 'Puoi ripetere?', 'Sbagli tutto!', 'Basta, vado via!'], ['Vuoi parlare anche tu. Che cosa fai?', 'Alzo la mano.', 'Urlo più forte.', 'Tiro la maglia.'], ['Un compagno sbaglia una parola. Che cosa dici?', 'Ti aiuto io.', 'Non sai parlare!', 'Che ridere!'], ['Un’amica racconta. Che cosa fai?', 'Ascolto bene.', 'Canto.', 'Gioco con la penna.'], ['Non sei d’accordo. Che cosa dici?', 'Io la penso così.', 'Tu sei sciocco!', 'Sta’ zitto!'], ['Hai finito di parlare. Che cosa dici?', 'Ora tocca a te.', 'Parlo solo io!', 'Nessuno parli!'], ['Vuoi il libro di un compagno. Che cosa dici?', 'Me lo presti?', 'Dammelo!', 'È mio!']];
const regole = ({ level, v }, rng) => {
  let h = '';
  if (level === 1) {
    const l = [REGOLE[0], ...V(REGOLE.slice(1), 4, v, 'r')];
    h += sec('Ascolta le regole. Dopo la conversazione colora il cerchio se ci sei riuscito.', () => { X.readAloud('Regole da leggere', l.join(' ')); return X.row(pc('classroom/student', 150) + X.col(l.map((s) => X.card(X.row(say(s, 20, { style: 'width:400px' }) + P.ring(28), 10, 'width:100%;justify-content:space-between'), W - 166, 54, 'padding:0 14px;')).join(''), 7), 16); });
    h += sec('Quale regola manca? Disegnala.', () => box(150));
    h += sec('Il mio nome', () => P.writeLines(1));
    X.note('Ognuno guarda solo sé stesso: non diciamo chi non ci è riuscito.');
    return h;
  }
  if (level === 2) {
    const l0 = V(CASI.filter((q) => q[1]), 3, v, 'a').concat(V(CASI.filter((q) => !q[1]), 3, v, 'b')), chi = w('Luca Sofia Omar').find((n) => !l0.some((q) => q[0].includes(n))), l = l0.map((q) => [q[0].replace('CHI', chi), q[1]]);
    h += sec('Ascolta. Così si parla bene insieme? Cerchia SÌ o NO.', () => { X.readAloud('Frasi da leggere', 'Nell’ordine della scheda, una alla volta.'); return sino(rng, l, { h: 60 }); });
    h += sec('Scegli una regola per oggi e disegnala.', () => box(128));
    h += sec('A fine giornata colora: come è andata la mia regola?', () => P.controllo(['bene', 'così così', 'riprovo domani']));
    X.note('Parliamo di ogni caso: che cosa si può fare al posto suo?');
    return h;
  }
  h += sec('Ascolta e scegli le parole giuste.', () => { X.readAloud('Domande e risposte da leggere', 'Nell’ordine della scheda; le tre risposte si leggono due volte.'); return scelta(rng, V(DIRE, 4, v, 'd'), { h: 90 }); });
  h += sec('Scriviamo una regola della nostra classe.', () => P.writeLines(2));
  h += sec('Dopo la conversazione colora i cerchi.', () => P.controllo(['Ho ascoltato.', 'Ho parlato.', 'Ho aspettato il turno.']));
  X.note('La regola si decide insieme; chi vuole la detta all’insegnante.');
  return h;
};

/* ------------------------------------------------------------------ G1-964 sitting, holding the pencil */
const POSA = { 'art:sitzen-gut': 'seduta con la schiena dritta', 'art:sitzen-schief': 'sdraiata sul banco', 'art:stift-gut': 'tre dita sulla matita', 'art:stift-faust': 'matita nel pugno' };
const due = (rng, a, b2, first) => { const l = first ? [a, b2] : [b2, a]; return X.pick(l.map((q) => ({ html: pc(q, 116), text: POSA[q] })), l.indexOf(a), { h: 136, minW: 124, pad: 2, gap: 8, cls: 'no-pos', calc: 'posa:' + a }); };
/** the sheet as it lies for the right and for the left hand: its top leans to the side of the other hand */
const foglio = (left) => `<div data-dk-box data-lc-open="1" data-dump="foglio per chi scrive con la ${left ? 'sinistra: pende a destra' : 'destra: pende a sinistra'}" style="width:150px;height:140px;flex:none;line-height:0;overflow:hidden"><svg xmlns="http://www.w3.org/2000/svg" width="150" height="140" viewBox="0 0 150 140"><rect x="4" y="4" width="142" height="132" rx="10" fill="${T.creamDeep}"/><g transform="rotate(${left ? 20 : -20} 75 70)"><rect x="38" y="20" width="74" height="100" rx="3" fill="${T.white}" stroke="${T.grid}" stroke-width="1.6"/>${[38, 54, 70, 86, 102].map((y) => `<path d="M46 ${y} H104" stroke="${T.grid}" stroke-width="1.6"/>`).join('')}<path d="M46 34 H78" stroke="${T.teal}" stroke-width="3" stroke-linecap="round"/></g><g transform="translate(${left ? 58 : 92} 66) rotate(${left ? 215 : 145})"><path d="M-5 0 H5 V-40 H-5 Z" fill="${T.coral}"/><path d="M-5 0 H5 L0 11 Z" fill="${T.cream}" stroke="${T.ink}" stroke-width="1"/><path d="M-1.6 7.6 L0 11 L1.6 7.6 Z" fill="${T.ink}"/></g></svg></div>`;
const posa = ({ level, v }, rng) => {
  let h = ''; const pk = X.rot(Object.keys(PATT), v);
  const chk = (l) => P.controllo(l, 50);
  if (level === 1) {
    const f = v % 2 === 1;
    h += sec('Chi è pronto per scrivere? Cerchia la figura giusta.', () => X.row(P.rowOf(0, () => due(rng, 'art:sitzen-gut', 'art:sitzen-schief', f), 206, H2) + P.rowOf(1, () => due(rng, 'art:stift-gut', 'art:stift-faust', !f), 206, H2), 10));
    h += sec('Mettiti così e colora i cerchi.', () => { X.readAloud('Da leggere e fare insieme', 'Piedi a terra. Schiena dritta. Tre dita sulla matita: pollice, indice, medio. L’altra mano tiene il foglio.'); return chk(['piedi a terra', 'schiena dritta', 'tre dita', 'l’altra mano tiene il foglio']); });
    h += sec('Scalda le dita: parti dal punto e segui la riga.', () => X.col(pk.slice(0, 4).map(pattern).join(''), 6));
    X.note('Prima di scrivere: le dita fanno il ragno sul banco, poi pollice e indice si danno dei bacetti.');
    return h;
  }
  if (level === 2) {
    h += sec('Come sta il foglio? Colora il cerchio della tua mano.', () => X.row([['Scrivo|con la|destra', false], ['Scrivo|con la|sinistra', true]].map(([s, l]) => X.card(X.row(foglio(l) + X.col(s.split('|').map((z) => say(z, 19)).join('') + P.ring(40), 8, 'align-items:center;flex:1 1 auto'), 8, 'width:100%'), H2, 176, 'padding:0 8px;')).join(''), 10));
    h += sec('La mano è leggera? Premi piano, poi forte, poi piano.', () => X.row(['piano', 'forte', 'piano'].map((s) => X.col(`<span class="no-ans" data-dk-box style="width:${(W - 20) / 3}px;height:112px"></span>` + say(s, 17), 4, 'align-items:center')).join(''), 10));
    h += sec('Parti dal punto e segui la riga senza fermarti.', () => X.col(pk.slice(1, 4).map(pattern).join(''), 6));
    X.note('Chi scrive con la sinistra tiene la mano sotto la riga: così vede quello che scrive e non lo cancella. Lasciamo libero il gomito.');
    return h;
  }
  const cc = V([['piedi a terra', 1], ['schiena dritta', 1], ['tre dita sulla matita', 1], ['naso sul foglio', 0], ['matita nel pugno', 0], ['testa sul braccio', 0], ['una mano sul foglio', 1], ['piedi sulla sedia', 0]], 6, v, 'c');
  h += sec('Ascolta. Va bene per scrivere? Cerchia SÌ o NO.', () => { X.readAloud('Da leggere', 'Nell’ordine della scheda.'); return X.col(X.unpat(rng, cc, (q) => q[1]).map((q, i) => P.rowOf(i, () => `<div style="flex:1 1 auto">${say(q[0], 18)}</div>` + X.pick(['SÌ', 'NO'], q[1] ? 0 : 1, { h: 31, minW: 54, fs: 16, pad: 6, gap: 8, read: false, calc: 'va:' + q[0] }), 40)).join(''), 5); });
  h += sec('Segui le righe. Poi inventa tu l’ultima.', () => X.col(pk.slice(2, 5).map(pattern).join('') + P.quadEmpty(17), 6));
  h += sec('Disegnati mentre scrivi: dove sono i piedi, dov’è l’altra mano?', () => box(118));
  X.note('Riprendiamo questa scheda ogni due settimane: è un’abitudine, non una prova.');
  return h;
};

/* ------------------------------------------------------------------ G1-002 counting-out rhymes */
const CONTE = [
  { t: 'Ambarabà', r: ['Ambarabà ciccì coccò,', 'tre civette sul comò.'], rima: ['coccò', 'comò', 'civette', 'ambarabà'], p: 'birds/owl' },
  { t: 'La barchetta', r: ['Luna, lunetta,', 'dov’è la barchetta?', 'È in fondo al mare,', 'la vado a cercare.'], rima: ['lunetta', 'barchetta', 'conchiglia', 'mare'], p: 'barca' },
  { t: 'Topolino', r: ['Topo, topolino,', 'esci dal buchino!', 'Il gatto non c’è:', 'ora tocca a te!'], rima: ['topolino', 'buchino', 'formaggio', 'gatto'], p: 'topo' },
  { t: 'La mela', r: ['Mela, melina,', 'chi c’è in cucina?', 'C’è il cane Bubù:', 'esci tu!'], rima: ['melina', 'cucina', 'finestra', 'mela'], p: 'mela' },
  { t: 'Il treno', r: ['Treno, trenino,', 'fermati al giardino!', 'Chi vuole salire', 'lo deve dire!'], rima: ['trenino', 'giardino', 'stazione', 'treno'], p: 'treno' }];
const KIDS = w('EMMA OMAR SOFIA LEO AISHA DIEGO MEI NINA');
const CONTO = [['Un, due, tre, stella!', 4], ['Uno, due, tre, tocca a te!', 6], ['Esci tu!', 2], ['Uno, due, tre!', 3], ['Ora conto fino a sei!', 5]];
/** who is pointed at: the count goes round from the first child */
const chiTocca = (names, n) => names[(n - 1) % names.length];
const cerchio = (rng, v, i, o = {}) => { const m = 5, names = Array.from({ length: m }, (_, j) => KIDS[(j + v * 2 + i * 3) % 8]), c = CONTO[(v + i) % 5], who = chiTocca(names, c[1]), n = X.num(i); return X.card(X.col(X.row(n + say(`«${c[0]}»`, 19) + `<span class="no-t" data-dk-box style="font-size:16px;line-height:22px;color:${T.teal}">${C(`${c[1]} parole, comincia ${names[0]}`)}</span>`, 10) + `<div style="padding-left:30px">${X.pick(names, names.indexOf(who), { h: 42, minW: 88, fs: 18, gap: 10, read: false, calc: `conta:${c[1]}:${names.join('-')}` })}</div>`, 7), W, o.h || 100, 'padding:0 12px;'); };
const rimaCard = (l, p) => P.testo(l.map(C), { fs: 21, lh: 32, p, sz: 104, read: false });
const conta = ({ level, v }, rng) => {
  let h = ''; const R = X.nth(CONTE, v), R2 = X.nth(CONTE, v + 1);
  if (level === 1) {
    h += sec('Ascolta la conta e ripetila. Batti le mani.', () => { X.readAloud('Conta', R.r.join(' ')); return rimaCard(R.r, R.p); });
    h += sec(`Quale parola fa rima con ${R.rima[0].toUpperCase()}? Cerchiala.`, () => { const o = X.place(rng, R.rima[1].toUpperCase(), R.rima.slice(2).map((q) => q.toUpperCase()), v % 3); X.readAloud('Parole da leggere', o.opts.join(' · ')); return X.pick(o.opts, o.right, { h: 46, minW: 130, fs: 20, gap: 14, read: false, calc: 'rima:' + R.rima[0] }); });
    h += sec('Una parola, un bambino. A chi tocca? Cerchia il nome.', () => cerchio(rng, v, 0));
    h += sec('Colora un cerchio ogni volta che dici la conta.', () => X.cream(X.row(Array.from({ length: 8 }, () => P.ring(38)).join(''), 0, 'width:100%;justify-content:space-between'), W, 62, 'padding:0 24px;'));
    h += sec('Disegna una cosa della conta.', () => box(R.r.length === 2 ? 150 : 96));
    X.note('Facciamo la conta davvero, in cerchio, e poi giochiamo. Chi resta fuori fa la conta dopo.');
    return h;
  }
  if (level === 2) {
    h += sec('Ascolta e ripeti. Un gruppo dice una riga, un gruppo la riga dopo.', () => { X.readAloud('Conta', R2.r.join(' ')); return rimaCard(R2.r, R2.p); });
    h += sec('Una parola, un bambino. A chi tocca? Cerchia il nome.', () => X.col([0, 1, 2].map((i) => cerchio(rng, v + 1, i, { h: R2.r.length === 2 ? 116 : 98 })).join(''), 7));
    h += sec('Copia una riga della conta che ti piace. Se non basta, vai a capo.', () => P.writeLines(2));
    X.note('Indichiamo un bambino per ogni parola. Se le parole sono più dei bambini, il giro ricomincia.');
    return h;
  }
  const NEW = V([['Gatto, gattino,', 'sali sul', 'CAMINO', 'TETTO', 'DIVANO'], ['Pane, panetto,', 'salta sul', 'LETTO', 'PRATO', 'TAVOLO'], ['Luna, lunetta,', 'dammi una', 'FETTA', 'MELA', 'CAROTA'], ['Pesce, pesciolino,', 'nuota nel', 'CATINO', 'LAGO', 'SECCHIO'], ['Stella, stellina,', 'vola in', 'COLLINA', 'ALTO', 'MONTAGNA'], ['Rana, ranella,', 'dov’è la', 'PADELLA', 'FOGLIA', 'BARCHETTA']], 3, v, 'n'), pos = X.positions(rng, 3, 3);
  h += sec('Scegli la parola che fa rima: la conta è nuova!', () => { X.readAloud('Inizi da leggere', NEW.map((q) => `${q[0]} ${q[1]} …`).join(' ')); return X.col(NEW.map((q, i) => P.rowOf(i, () => `<div style="flex:1 1 auto">${say(C(q[0] + ' ' + q[1] + ' …'), 18)}</div>` + (() => { const o = X.place(rng, q[2], q.slice(3), pos[i]); return X.pick(o.opts, o.right, { h: 38, minW: 70, fs: 16, pad: 8, gap: 6, read: false, calc: 'nuova:' + q[0] }); })(), 66)).join(''), 7); });
  h += sec('A chi tocca? Cerchia il nome.', () => cerchio(rng, v + 2, 0));
  h += sec('Inventa una conta con la classe e scrivi la parola che fa rima.', () => P.quadEmpty(17));
  h += sec('Disegna la tua conta.', () => box(140));
  X.note('La conta inventata può non avere senso: basta che suoni bene.');
  return h;
};

/* ------------------------------------------------------------------ G1-003 riddles */
const IND = [['Ha i denti, ma non morde.', 'pettine', 'cane', 'scopa', 'cuscino'], ['Ha quattro gambe, ma non cammina.', 'tavolo', 'gatto', 'mucca', 'cavallo'], ['È sottile, punge e lavora con il filo.', 'ago', 'bottone', 'gatto', 'cane'], ['Porta sempre la sua casa sulla schiena.', 'lumaca', 'cavallo', 'gallina', 'rana'], ['Cammina tutto il giorno, ma resta sul muro.', 'orologio', 'treno', 'scala', 'topo'], ['Piccola piccola, apre una casa grande.', 'chiave', 'finestra', 'scala', 'palla'], ['Si apre quando piove.', 'ombrello', 'cappello', 'stivali', 'orologio'], ['È dolce e freddo, e si scioglie in mano.', 'gelato', 'mela', 'palla', 'carota'], ['Ha il cappello, ma non ha la testa.', 'fungo', 'cane', 'fiore', 'pera'], ['Fa luce e piano piano si accorcia.', 'candela', 'sole', 'lampada', 'stella'], ['Salta di foglia in foglia e fa cra cra.', 'rana', 'pesce', 'gatto', 'gallina'], ['Ha tante spine, ma non è una rosa.', 'riccio', 'topo', 'lumaca', 'cane']];
const DUE_IND = [['ombrello', ['Lo apro quando piove.', 'Lo tengo in mano.'], ['Si mangia.', 'Ha quattro zampe.']], ['gelato', ['È freddo.', 'Si mangia.'], ['Vola nel cielo.', 'Lo metto in testa.']], ['gatto', ['Fa le fusa.', 'Ha i baffi.'], ['Ha le ruote.', 'Vive nel mare.']], ['treno', ['Corre sui binari.', 'Porta tanta gente.'], ['Si beve.', 'Ha le piume.']], ['chiave', ['Apre la porta.', 'È piccola.'], ['Abbaia.', 'Cresce nel prato.']]];
const indovina = ({ level, v }, rng) => {
  let h = '';
  const ask = (l, o = {}) => { X.readAloud('Indovinelli da leggere', l.map((q, i) => `${i + 1}. ${q[0]}`).join(' ')); const pos = X.positions(rng, l.length, o.n || 4); return X.col(l.map((q, i) => { const n = X.num(i); return X.card(X.col(X.row(n + say(C(q[0]), 19), 10) + `<div style="padding-left:30px">${P.ppick(rng, q[1], q.slice(2, 1 + (o.n || 4)), pos[i], { sz: 66, gap: 14, calc: 'indovina:' + q[1] })}</div>`, 4), W, o.h || 124, 'padding:0 12px;'); }).join(''), 7); };
  if (level === 1) {
    h += sec('Ascolta l’indovinello e cerchia la figura giusta.', () => ask(V(IND, 4, v, 'a')));
    h += sec('Quale ti è piaciuto di più? Raccontalo a casa o a un amico.', () => P.controllo(['1', '2', '3', '4']).replace('justify-content:space-between', 'justify-content:space-around'));
    X.note('Leggiamo due volte. Chi ha capito aspetta con la mano sulla testa: così tutti hanno tempo.');
    return h;
  }
  if (level === 2) {
    const l = V(IND.filter((q) => /^(ombrello|orologio|rana|gelato|candela|fungo|ago)$/.test(q[1])), 3, v, 'b');
    h += sec('Ascolta e scrivi la prima lettera della risposta.', () => { X.readAloud('Indovinelli da leggere', l.map((q, i) => `${i + 1}. ${q[0]}`).join(' ')); return X.col(l.map((q, i) => P.rowOf(i, () => `<div style="flex:1 1 auto">${say(C(q[0]), 18)}</div>` + X.ans(q[1][0].toUpperCase(), { w: 50, h: 46, calc: 'lettera:' + q[1] }), 68)).join(''), 7); });
    h += sec('Ascolta e cerchia la figura della risposta.', () => ask(P.libere(IND, 2, v, 'c', l.map((q) => q[1]), (q) => q[1]), { h: 128 }));
    h += sec('Disegna una delle tre risposte.', () => box(110));
    X.note('Le risposte del primo esercizio: ' + l.map((q) => q[1]).join(', ') + '.');
    return h;
  }
  const D = X.nth(DUE_IND, v), D2 = X.nth(DUE_IND, v + 2);
  const cl = (K, i) => { const o = X.unpat(rng, K[1].map((s) => [s, true]).concat(K[2].map((s) => [s, false])), (q) => q[1]); return X.card(X.row(X.num(i) + pc(K[0], 100) + `<div style="flex:1 1 auto">${X.multi(o.map((q) => ({ text: C(q[0]), right: q[1] })), { h: 42, minW: 220, fs: 17, gap: 8, read: false, calc: 'indizi:' + K[0] })}</div>`, 12, 'width:100%'), W, 144, 'padding:0 12px;'); };
  h += sec('Quali due indizi vanno bene per la figura? Cerchiali.', () => { P.say([D[0], D2[0]]); X.readAloud('Indizi da leggere', [...D[1], ...D[2], ...D2[1], ...D2[2]].sort().join(' ')); return X.col(cl(D, 0) + cl(D2, 1), 8); });
  h += sec('Disegna una cosa segreta. Che cosa fa? Com’è?', () => box(170));
  h += sec('Scrivi il suo nome, poi coprilo con la mano.', () => P.quadEmpty(17));
  X.note('Il bambino dice due indizi, la classe indovina. L’indovinello si dice a voce, non si scrive.');
  return h;
};

/* ------------------------------------------------------------------ G1-736 rhymes by heart */
const FIL = [
  { t: 'Piove, piove', p: 'ombrello', l: ['Piove, piove, piove,', 'il gatto non si muove.', 'Piove sopra il tetto,', 'piove sopra il letto?', 'No, sul mio cappello', 'e sopra l’ombrello!'], r: [['piove', 'muove'], ['tetto', 'letto'], ['cappello', 'ombrello']] },
  { t: 'Nel prato', p: 'farfalla', l: ['Nel prato c’è un fiore,', 'è di un bel colore.', 'Arriva una farfalla,', 'è tutta tutta gialla.', 'Si posa sul mio dito:', '«Il volo è già finito!»'], r: [['fiore', 'colore'], ['farfalla', 'gialla'], ['dito', 'finito']] },
  { t: 'La luna', p: 'luna', l: ['La luna è nel cielo,', 'si copre con un velo.', 'La stella le sta accanto', 'e ascolta il suo canto.', 'Dorme la città:', 'silenzio, eccola qua!'], r: [['cielo', 'velo'], ['accanto', 'canto'], ['città', 'qua']] },
  { t: 'Il treno', p: 'treno', l: ['Parte adesso il treno,', 'di gente è tutto pieno.', 'Passa sopra il ponte', 'e gira intorno al monte.', 'Ecco la stazione:', 'scende un bel leone!'], r: [['treno', 'pieno'], ['ponte', 'monte'], ['stazione', 'leone']] },
  { t: 'Nell’orto', p: 'coniglio', l: ['Nell’orto di Marina', 'c’è una zucchina.', 'Vicino al cancello', 'c’è un ravanello.', 'Arriva un coniglio', 'e mangia con suo figlio.'], r: [['Marina', 'zucchina'], ['cancello', 'ravanello'], ['coniglio', 'figlio']] }];
const COPP = [['GATTO', 'PIATTO', 'TOPO', 'GALLO'], ['MANO', 'PIANO', 'MELA', 'NASO'], ['PALLA', 'STALLA', 'PANE', 'BALLO'], ['SOLE', 'VIOLE', 'SALE', 'LUNA'], ['CANE', 'RANE', 'CASA', 'CARTA'], ['LETTO', 'TETTO', 'LANA', 'LATTE'], ['NASO', 'VASO', 'NAVE', 'ROSA']];
const recito = ({ level, v }, rng) => {
  let h = ''; const F = X.nth(FIL, v), up = (s) => s.toUpperCase();
  if (level === 1) {
    h += sec('Ascolta e ripeti riga per riga, come l’eco.', () => { X.readAloud('Filastrocca', F.l.join(' ')); return P.testo(F.l.map(C), { t: C(F.t), fs: 21, lh: 32, p: F.p, sz: 120, read: false }); });
    h += sec('Quale parola della filastrocca fa rima? Cerchiala.', () => { const pos = X.positions(rng, 3, 3), all = F.r.flat(); return X.col(F.r.map(([a, b2], i) => P.rowOf(i, () => `<div style="width:150px">${say(up(a), 21)}</div>` + (() => { const o = X.place(rng, up(b2), V(all.filter((q) => q !== a && q !== b2), 2, v + i, 'o').map(up), pos[i]); return X.pick(o.opts, o.right, { h: 40, minW: 128, fs: 18, gap: 10, read: false, calc: 'rima:' + a }); })(), 60)).join(''), 7); });
    h += sec('Quante volte l’hai recitata? Colora.', () => X.cream(X.row(Array.from({ length: 8 }, () => P.ring(34)).join(''), 0, 'width:100%;justify-content:space-between'), W, 54, 'padding:0 24px;'));
    X.note('Prima tutti insieme, poi metà classe e metà classe, poi a memoria. Nessuno recita da solo se non vuole.');
    return h;
  }
  if (level === 2) {
    const pos = X.positions(rng, 3, 3), all = F.r.flat();
    h += sec('Ascolta: quale parola manca alla fine? Cerchiala.', () => { X.readAloud('Filastrocca intera', F.l.join(' ')); return X.col([0, 1, 2].map((i) => { const a = F.l[2 * i], b2 = F.l[2 * i + 1], g = F.r[i][1], cut = b2.lastIndexOf(g), o = X.place(rng, up(g), V(all.filter((q) => !F.r[i].includes(q)), 2, v + i, 'm').map(up), pos[i]), n = X.num(i); return X.card(X.col(X.row(n + say(up(a), 18), 10) + `<div style="padding-left:30px;display:flex;align-items:center;gap:5px;width:100%;box-sizing:border-box">${say(up(b2.slice(0, cut).trim()), 18)}<span class="no-ans" data-dk-box data-it-gap="1" style="width:92px;height:32px;border-style:dashed;border-width:1.6px"></span></div>` + `<div style="padding-left:30px">${X.pick(o.opts, o.right, { h: 36, minW: 110, fs: 17, gap: 9, read: false, calc: 'manca:' + g })}</div>`, 5), W, 134, 'padding:0 12px;'); }).join(''), 7); });
    h += sec('Disegna la filastrocca. Il disegno aiuta a ricordarla.', () => box(170));
    X.note('Copriamo le parole e recitiamo guardando solo il disegno.');
    return h;
  }
  h += sec('Trova la parola che fa rima. Cerchiala.', () => { const l = V(COPP, 4, v, 'c'), pos = X.positions(rng, 4, 3); X.readAloud('Parole da leggere', l.map((q) => q.join(', ')).join(' · ')); return X.col(l.map((q, i) => P.rowOf(i, () => `<div style="width:130px">${say(q[0], 21)}</div>` + (() => { const o = X.place(rng, q[1], q.slice(2), pos[i]); return X.pick(o.opts, o.right, { h: 40, minW: 120, fs: 18, gap: 10, read: false, calc: 'rima:' + q[0] }); })(), 58)).join(''), 7); });
  const N = X.nth([['IL CANE HA UN OSSO,', 'LO SEPPELLISCE NEL', 'FOSSO', 'PRATO', 'CORTILE'], ['IL TOPO CON IL PANE', 'SALUTA LE', 'RANE', 'OCHE', 'STELLE'], ['LA MELA SUL PIATTO', 'LA MANGIA IL', 'GATTO', 'TOPO', 'CANE'], ['LA BARCA SUL MARE', 'VUOLE', 'NAVIGARE', 'DORMIRE', 'CORRERE'], ['NEL VASO UNA ROSA', 'SI SENTE', 'CURIOSA', 'FELICE', 'STANCA']], v);
  h += sec('Finisci la filastrocca nuova: quale parola fa rima?', () => { X.readAloud('Versi da leggere', N[0] + ' ' + N[1] + ' …'); const o = X.place(rng, N[2], N.slice(3), (v + 1) % 3); return X.cream(X.col(say(N[0], 21) + say(N[1] + ' …', 21), 2), W, 82, 'padding:0 18px;') + `<div style="height:8px"></div>` + X.pick(o.opts, o.right, { h: 44, minW: 150, fs: 19, gap: 12, read: false, calc: 'finale:' + N[2] }); });
  h += sec('Scrivi due parole che fanno rima.', () => P.quadEmpty(17));
  h += sec('Disegna la tua rima.', () => box(110));
  X.note('Ogni coppia che suona uguale alla fine va bene: per esempio MANO e PIANO.');
  return h;
};

/* ------------------------------------------------------------------ G2-651 groups of words */
const GRUPPI = { frutta: w('mela pera uva banana limone fragola'), mobili: w('letto sedia tavolo armadio'), animali: w('cane gatto mucca gallina topo coniglio'), verdura: w('carota zucca patata cipolla'), vestiti: w('gonna giacca calzino cappello maglione') };
const INTRUSO = [[w('mela pera uva'), 'cane'], [w('letto sedia tavolo'), 'banana'], [w('cane gatto mucca'), 'sedia'], [w('gonna giacca maglione'), 'topo'], [w('carota zucca patata'), 'letto'], [w('gatto topo coniglio'), 'limone'], [w('banana limone fragola'), 'calzino'], [w('sedia armadio letto'), 'gallina']];
const DOPPI = [['pesce', 'animale', 'cibo', 'si indossa', 'Il pesce nuota ed è un animale; si può anche mangiare.'], ['gallina', 'animale', 'ha le ali', 'frutto', 'La gallina è un animale e ha le ali.'], ['mela', 'frutto', 'rotonda', 'animale', 'La mela è un frutto ed è rotonda.'], ['palla', 'gioco', 'rotonda', 'cibo', 'La palla è un gioco ed è rotonda.'], ['cappello', 'si indossa', 'sta in testa', 'cibo', 'Il cappello si indossa e sta in testa.'], ['banana', 'frutto', 'gialla', 'si indossa', 'La banana è un frutto ed è gialla.'], ['cuscino', 'morbido', 'sta sul letto', 'frutto', 'Il cuscino è morbido e sta sul letto.']];
const insieme = ({ level, v }, rng) => {
  let h = '';
  if (level === 1) {
    const g = X.nth([['frutta', 'mobili', 'animali'], ['frutta', 'vestiti', 'animali'], ['verdura', 'mobili', 'animali'], ['frutta', 'mobili', 'vestiti'], ['verdura', 'vestiti', 'mobili']], v);
    const big = [0, 1, 2].map((i) => (i + v) % 3).find((i) => GRUPPI[g[i]].length > 4) || 0; // one group has a fourth picture
    h += sec('Guarda la figura. A quale gruppo appartiene? Cerchia.', () => P.stanze(rng, g, g.flatMap((k, i) => V(GRUPPI[k], 3, v, k).map((q) => [q, i])).slice(0, 9).concat([[GRUPPI[g[big]].find((q) => !V(GRUPPI[g[big]], 3, v, g[big]).includes(q)), big]]), { pics: true, h: 76, sz: 50, minW: 54, hs: 15 }));
    h += sec('Quale figura non va bene con le altre? Cerchiala.', () => { const l = V(INTRUSO, 2, v, 'i'), pos = X.positions(rng, 2, 4); return X.row(l.map((q, i) => P.rowOf(i, () => P.ppick(rng, q[1], q[0], pos[i], { sz: 44, gap: 4, minW: 54, calc: 'intruso:' + q[1] }), 74, H2, 'justify-content:space-between')).join(''), 10); });
    const PERCHE = { cane: 'Il cane|un animale', banana: 'La banana|un frutto', sedia: 'La sedia|un mobile', topo: 'Il topo|un animale', letto: 'Il letto|un mobile', limone: 'Il limone|un frutto', calzino: 'Il calzino|un vestito', gallina: 'La gallina|un animale' }, [chi, che] = PERCHE[V(INTRUSO, 2, v, 'i')[0][1]].split('|');
    X.note(`Diciamo sempre perché: «${chi} non va bene, perché è ${che}».`);
    return h;
  }
  if (level === 2) {
    const food = GRUPPI.frutta.concat(GRUPPI.verdura), no = GRUPPI.mobili.concat(GRUPPI.animali.slice(0, 2), GRUPPI.vestiti), a = V(food, 4, v, 'f'), b2 = V(no, 4, v, 'n');
    h += sec('Quali figure sono cibi? Cerchiale.', () => P.picMulti(rng, a, b2, { sz: 62, gap: 4, calc: 'cibi' }));
    const rule = X.nth([['Quali hanno le zampe?', w('cane gatto mucca gallina topo coniglio'), w('mela gonna carota limone cappello giacca')], ['Quali si possono indossare?', w('gonna giacca cappello maglione'), w('mela cane letto topo carota sedia')], ['Quali vivono in acqua?', w('pesce balena delfino polpo'), w('gatto mela sedia gallina gonna mucca')], ['Quali hanno le ruote?', w('auto bicicletta treno trattore'), w('barca letto cane mela tavolo sedia')], ['Quali sanno volare?', w('ape farfalla gufo coccinella'), w('cane mela sedia mucca pesce topo')]], v);
    h += sec(rule[0] + ' Cerchiale.', () => P.picMulti(rng, V(rule[1], 4, v, 'r1'), V(rule[2], 4, v, 'r2'), { sz: 62, gap: 4, calc: 'regola:' + /zampe|indossare|acqua|ruote|volare/.exec(rule[0])[0] }));
    h += sec('Quale parola non va bene con le altre? Cerchiala.', () => { const l = V(INTRUSO, 4, v, 'w'), pos = X.positions(rng, 4, 4); return X.col(l.map((q, i) => P.rowOf(i, () => P.wpick(rng, q[1], q[0], pos[i], { fs: 20, h: 38, minW: 128, gap: 12, calc: 'intruso:' + q[1] }), 56)).join(''), 6); });
    h += sec('Guarda la prima riga dell’esercizio 3. Come si chiama il gruppo?', () => P.righe(1));
    const riga1 = V(INTRUSO, 4, v, 'w')[0][0][0], nomi = { frutta: ['frutta', 'cose da mangiare'], mobili: ['mobili', 'cose della casa'], animali: ['animali', 'esseri viventi'], verdura: ['verdura', 'cose da mangiare'], vestiti: ['vestiti', 'cose che si indossano'] }[Object.keys(GRUPPI).find((g) => GRUPPI[g].includes(riga1))];
    X.note(`Per il nome del gruppo valgono parole diverse, per esempio «${nomi[0]}» oppure «${nomi[1]}».`);
    return h;
  }
  const l = V(DOPPI, 3, v, 'd');
  h += sec('Due parole vanno bene per la figura. Cerchiale.', () => { P.say(l.map((q) => q[0])); return X.col(l.map((q, i) => P.rowOf(i, () => pc(q[0], 62) + `<div style="width:14px"></div>` + X.multi(X.unpat(rng, [[q[1], true], [q[2], true], [q[3], false]], (z) => z[1]).map((z) => ({ text: z[0], right: z[1] })), { h: 42, minW: 132, fs: 19, gap: 12, wrap: false, calc: 'due:' + q[0] }), 84)).join(''), 7); });
  h += sec('Scrivi perché va bene in due gruppi. Scegli una figura.', () => P.righe(2));
  h += sec('Fai tu un gruppo di tre parole e scrivi il suo nome.', () => P.righe(2));
  X.note('Per esempio: ' + l.map((q) => q[4]).join(' '));
  return h;
};

/* ------------------------------------------------------------------ G1-582 feelings and senses */
const EMO = { felice: 'emotions/happy', triste: 'emotions/sad', arrabbiato: 'emotions/angry', spaventato: 'emotions/scared', stanco: 'emotions/tired', sorpreso: 'emotions/surprised' };
const TESTI = [
  { t: 'Il primo giorno', es: '«le mani sudate», «Gli fa male la pancia»', p: 'zaino', l: ['Mattia ha le mani sudate.', 'Gli fa male la pancia e guarda la porta.', 'Ginevra sorride e gli dà la mano.', 'Ora Mattia ride con lei.'], a: ['Come sta Mattia all’inizio?', 'Ha paura.', 'È arrabbiato.', 'Ha sonno.'], b: ['Chi lo aiuta?', 'Ginevra', 'la maestra', 'il papà'], c: ['Come sta alla fine?', 'È felice.', 'È triste.', 'È stanco.'] },
  { t: 'Il temporale', es: '«si nasconde sotto la coperta»', p: 'nuvola', l: ['Fuori tuona forte.', 'Omar si nasconde sotto la coperta.', 'La nonna canta piano.', 'Omar chiude gli occhi e dorme.'], a: ['Come sta Omar all’inizio?', 'Ha paura.', 'È felice.', 'Ha fame.'], b: ['Che cosa fa la nonna?', 'canta', 'dorme', 'corre'], c: ['Come sta alla fine?', 'È tranquillo.', 'È arrabbiato.', 'È triste.'] },
  { t: 'La torre', es: '«batte i piedi e urla»', p: 'cubo', l: ['Sara fa una torre alta.', 'Il fratello corre e la torre cade.', 'Sara batte i piedi e urla.', 'Poi fanno una torre insieme.'], a: ['Come sta Sara quando la torre cade?', 'È arrabbiata.', 'È contenta.', 'Ha sonno.'], b: ['Chi fa cadere la torre?', 'il fratello', 'il gatto', 'la mamma'], c: ['Che cosa fanno alla fine?', 'una torre nuova', 'una torta', 'una gara'] },
  { t: 'Il pacco', es: '«apre gli occhi e la bocca», «ride»', p: 'pacco', l: ['Davanti alla porta c’è un pacco.', 'Leo apre gli occhi e la bocca.', '«È per me?» chiede.', 'Dentro c’è un libro e Leo ride.'], a: ['Come sta Leo quando vede il pacco?', 'È sorpreso.', 'È triste.', 'È stanco.'], b: ['Che cosa c’è nel pacco?', 'un libro', 'una palla', 'un gatto'], c: ['Come sta alla fine?', 'È felice.', 'Ha paura.', 'È arrabbiato.'] },
  { t: 'Il pesce rosso', es: '«non gioca», «Una lacrima cade»', p: 'pesce', l: ['Il pesce di Emma non c’è più.', 'Emma non gioca e guarda la vasca.', 'Una lacrima cade sul tavolo.', 'Luca si siede vicino a lei.'], a: ['Come sta Emma?', 'È triste.', 'È felice.', 'Ha fame.'], b: ['Chi si siede vicino a Emma?', 'Luca', 'il papà', 'la maestra'], c: ['Che cosa guarda Emma?', 'la vasca', 'la finestra', 'un libro'] }];
const SENSI = [['cuscino', 'morbido', 'duro', 'salato'], ['limone', 'aspro', 'rumoroso', 'morbido'], ['sale', 'salato', 'dolce', 'rumoroso'], ['tamburo', 'rumoroso', 'dolce', 'aspro'], ['miele', 'dolce', 'salato', 'ruvido'], ['gelato', 'freddo', 'caldo', 'rumoroso'], ['fuoco', 'caldo', 'freddo', 'morbido'], ['riccio', 'pungente', 'liscio', 'dolce']];
const SEGNI = [['Batte i piedi e stringe i pugni.', 'arrabbiato', 'felice', 'stanco'], ['Sbadiglia e chiude gli occhi.', 'stanco', 'arrabbiato', 'sorpreso'], ['Ride e salta.', 'felice', 'triste', 'spaventato'], ['Piange piano in un angolo.', 'triste', 'felice', 'sorpreso'], ['Trema e si nasconde.', 'spaventato', 'felice', 'stanco'], ['Apre la bocca e dice: «Oh!»', 'sorpreso', 'triste', 'stanco']];
const sento = ({ level, v }, rng) => {
  let h = '';
  if (level === 1) {
    h += sec('Come sta? Cerchia la parola giusta.', () => { const l = V(Object.keys(EMO), 6, v, 'e'), pos = X.positions(rng, 6, 2), near = { sorpreso: 'spaventato', spaventato: 'sorpreso' }; X.names(l); return X.grid(l.map((q, i) => P.rowOf(i, () => pc(EMO[q], 60) + P.wpick(rng, q, [V(Object.keys(EMO).filter((z) => z !== q && z !== near[q] && !(q === 'triste' && z === 'stanco') && !(q === 'stanco' && z === 'triste') && !(q === 'arrabbiato' && z === 'spaventato') && !(q === 'spaventato' && z === 'arrabbiato')), 1, v + i, 'x' + q)[0]], pos[i], { fs: 17, h: 38, minW: 88, pad: 8, gap: 6, calc: 'come:' + q }), 82, H2)), 2, 8); });
    h += sec('Com’è? Immagina di toccare, assaggiare, ascoltare. Cerchia.', () => P.chips(rng, V(SENSI, 4, v, 's'), { n: 2, h: 82, fs: 18, minW: 84, sz: 58, calc: 'senso' }));
    h += sec('E tu, come stai adesso? Disegna la tua faccia.', () => X.row(`<span data-dk-box data-lc-open="1" style="display:block;width:112px;height:112px;border:2.5px solid ${T.teal};border-radius:50%;box-sizing:border-box;background:#FFFFFF"></span>` + X.col(X.t('Oggi sono', 21) + P.riga([], { w: 480 }), 6), 24));
    X.note('Tutte le emozioni vanno bene. Chi non vuole dire come sta, può passare.');
    return h;
  }
  if (level === 2) {
    const Q = X.nth(TESTI, v);
    h += sec('Leggi il testo.', () => P.testo(Q.l, { t: Q.t, fs: 21, lh: 33, p: Q.p, sz: 96 }));
    h += sec('Rispondi: cerchia.', () => P.domande(rng, [Q.a, Q.b, Q.c], { h: 88, gap: 7 }));
    h += sec('Quali parole del testo ti dicono come sta? Copiale.', () => P.righe(1));
    X.note('Nel testo l’emozione non ha il suo nome: la capiamo dal corpo e da quello che si fa.'); X.note(`Esercizio 3, per esempio: ${Q.es}.`);
    return h;
  }
  const l = V(SEGNI, 4, v, 'g');
  h += sec('Leggi che cosa fa il bambino. Come sta? Cerchia.', () => X.col((() => { const pos = X.positions(rng, 4, 3); return l.map((q, i) => { const n = X.num(i); return X.card(X.col(X.row(n + X.t(q[0], 20), 10) + `<div style="padding-left:30px">${P.wpick(rng, q[1], q.slice(2), pos[i], { fs: 18, h: 36, minW: 110, calc: 'corpo:' + q[1] })}</div>`, 5), W, 86, 'padding:0 12px;'); }); })().join(''), 7));
  const e = X.nth(w('arrabbiato felice stanco spaventato triste'), v);
  h += sec(`Che cosa fa il corpo quando sei ${e}? Scrivi.`, () => X.row(pc(EMO[e], 76) + P.righe(2, { w: W - 94 }), 14));
  h += sec('Quando sto male, che cosa mi aiuta? Disegna o scrivi.', () => box(104));
  X.note('Le risposte sono libere, per esempio: «Stringo i pugni», «Sorrido», «Mi stropiccio gli occhi».');
  return h;
};

/* ------------------------------------------------------------------ K-530 the alphabet */
const ALF = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', STR = 'JKWXY';
const NOMI = 'a, bi, ci, di, e, effe, gi, acca, i, i lunga, cappa, elle, emme, enne, o, pi, cu, erre, esse, ti, u, vu, vu doppia, ics, ipsilon, zeta';
/** the wagons: a letter or an empty wagon to fill */
const vagone = (ch, hide, sz = 62) => { const c = STR.includes(ch) ? T.coral : T.teal, inner = `<svg xmlns="http://www.w3.org/2000/svg" width="${sz}" height="66" viewBox="0 0 62 66" style="position:absolute;left:0;top:0"><path d="M0 48 H62" stroke="${T.inkSoft}" stroke-width="3"/><rect x="4" y="6" width="54" height="42" rx="7" fill="${T.white}" stroke="${c}" stroke-width="3"/><circle cx="18" cy="55" r="7" fill="${c}"/><circle cx="44" cy="55" r="7" fill="${c}"/></svg>`; const body = `<div style="position:relative;width:${sz}px;height:66px">${inner}${hide ? '' : `<span class="no-t" style="position:absolute;left:0;top:11px;width:${sz}px;text-align:center;font-size:26px;line-height:32px;color:${T.ink}">${ch}</span>`}</div>`; if (!hide) return `<div data-dk-box data-lc-open="1">${body}</div>`; const lb = X.nextLab(); X.page().keys.push([lb, ch, '']); return `<div data-c3-item="${lb}" data-c3-key="${ch}" data-no-calc="vagone:${ch}"><div data-dk-box data-lc-open="1">${body}</div></div>`; };
const treno = ({ level, v }, rng) => {
  let h = '';
  const train = (hide) => X.col([0, 9, 18].map((a) => X.row([...ALF].slice(a, a + 9).map((c) => vagone(c, hide.includes(c), 72)).join(''), 2)).join(''), 8);
  if (level === 1) {
    const hide = X.vuoro([...'BDEGHLMNOPQRSTU'], 7, v, 'h');
    h += sec('Il treno dell’alfabeto: scrivi le lettere che mancano.', () => { X.readAloud('Nomi delle lettere', NOMI); return train(hide); });
    h += sec('Nei vagoni arancioni ci sono le lettere straniere. Ripassale.', () => P.quadri(w('J K W X Y').flatMap((c) => [{ ch: c }, { ch: c, mode: 'trace' }, null])));
    h += sec('Quale lettera viene dopo? Cerchia.', () => { const l = V([...'ABCDELMNOPQRST'], 6, v, 'd'), pos = X.positions(rng, 6, 3); return X.grid(l.map((c, i) => P.rowOf(i, () => X.snd(c, 28) + (() => { const at = ALF.indexOf(c), nx = ALF[at + 1], pv = ALF[(at + 25) % 26], ot = ALF[(at + 3) % 26], o = X.place(rng, nx, [pv, ot], pos[i]); return X.pick(o.opts, o.right, { h: 36, minW: 38, fs: 19, pad: 4, gap: 4, calc: 'dopo:' + c }); })(), 64, (W - 20) / 3, 'justify-content:space-between')), 3, 8); });
    h += sec('Scrivi la prima lettera del tuo nome. Poi scrivi la lettera che viene dopo nell’alfabeto.', () => P.quadEmpty(17));
    X.note('L’alfabeto italiano ha 21 lettere; con J, K, W, X, Y sono 26.');
    return h;
  }
  if (level === 2) {
    const s = V([...'BCDEFGMNOPQRST'], 8, v, 's');
    h += sec('Quale lettera sta prima? Quale sta dopo? Scrivile.', () => X.grid(s.map((c, i) => P.rowOf(i, () => { const at = ALF.indexOf(c); return `<div style="flex:1 1 auto"></div>` + X.ans(ALF[at - 1], { w: 52, h: 48, calc: 'prima:' + c }) + X.snd(c, 32) + X.ans(ALF[at + 1], { w: 52, h: 48, calc: 'dopo:' + c }) + `<div style="flex:1 1 auto"></div>`; }, 78, H2)), 2, 8));
    const q = V(w('ABC CDE EFG GHI LMN MNO NOP OPQ QRS RST STU TUV'), 4, v, 'o'), pos = X.positions(rng, 4, 3);
    h += sec('Quale fila è in ordine alfabetico? Cerchiala.', () => X.col(q.map((z, i) => P.rowOf(i, () => { const [a, b2, c] = [...z], sp = (t) => t.join('  '), o = X.place(rng, sp([a, b2, c]), [sp([b2, a, c]), sp([c, b2, a])], pos[i]); return X.pick(o.opts, o.right, { h: 40, minW: 150, fs: 20, gap: 16, calc: 'fila:' + z }); }, 58)).join(''), 7));
    X.note('Chi si blocca riparte dalla A e canta l’alfabeto a bassa voce.');
    return h;
  }
  const W3 = V([w('ape luna sole'), w('banana dado mela'), w('casa fiore topo'), w('gatto mela uva'), w('elefante limone rosa'), w('albero pera zaino'), w('cane lupo volpe'), w('foca orso tigre')], 4, v, 'w');
  h += sec('Quale parola viene per prima nell’alfabeto? Cerchia la figura.', () => { const pos = X.positions(rng, 4, 3); return X.grid(W3.map((q, i) => P.rowOf(i, () => P.ppick(rng, q[0], q.slice(1), pos[i], { sz: 60, gap: 10, calc: 'primo:' + q.join('-') }), 90, H2)), 2, 8); });
  const N = V([w('ALI EMMA LUCA'), w('BEA DIEGO NINA'), w('ANNA LEO SARA'), w('CARLO MEI OMAR'), w('ELENA IVO TITO'), w('AISHA MARCO SOFIA')], 2, v, 'n');
  h += sec('Metti i nomi in ordine alfabetico: scrivi 1, 2, 3.', () => X.col(N.map((q, i) => { let o = rng.shuffle(q.slice()); for (let k = 0; k < 20 && o.join() === q.join(); k++) o = rng.shuffle(q.slice()); return P.rowOf(i, () => o.map((z) => X.row(X.ans(String(q.indexOf(z) + 1), { w: 42, h: 40, calc: 'posto:' + z + ':' + q.join('-') }) + say(z, 20, { style: 'width:120px' }), 9)).join(''), 64, W, 'justify-content:space-around'); }).join(''), 7));
  h += sec('Scrivi i nomi di tre compagni in ordine alfabetico.', () => P.writeLines(3));
  X.note('Guardiamo la prima lettera. Se è uguale, guardiamo la seconda.');
  return h;
};

const PAGES = {
  'G1-679': { stage: 5, short: 'le regole per parlare e ascoltare', fn: regole, aim: ['Conosce le regole per parlare insieme e guarda come è andata.', 'Riconosce che cosa aiuta una conversazione.', 'Sceglie parole gentili e propone una regola per la classe.'], hint: ['Le regole restano appese nel cerchio della conversazione.', 'Rifacciamo una scena in due modi: con la regola e senza.', 'Dopo una settimana guardiamo quale regola ci riesce già.'] },
  'G1-964': { stage: 5, short: 'seduti bene, la matita in mano', fn: posa, aim: ['Riconosce una buona posizione per scrivere e la prova.', 'Mette il foglio nel verso giusto per la sua mano e scrive leggero.', 'Controlla da sé come sta seduto mentre scrive.'], hint: ['Un minuto di ginnastica delle dita prima di ogni pagina.', 'Chi scrive con la sinistra siede a sinistra del compagno.', 'Un segnale della classe ricorda la posizione, senza parole.'] },
  'G1-002': { stage: 5, short: 'facciamo la conta', fn: conta, aim: ['Ripete una conta a tempo e sente la rima.', 'Usa la conta: una parola, un bambino.', 'Cambia le parole di una conta e mantiene la rima.'], hint: ['Ogni bambino chiede a casa una conta e la insegna alla classe, in qualunque lingua.', 'Usiamo la conta per scegliere chi comincia un gioco.', 'Raccogliamo le conte inventate in un cartellone.'] },
  'G1-003': { stage: 5, short: 'indovina indovinello', fn: indovina, aim: ['Ascolta un indovinello e trova la risposta.', 'Trova la risposta e il suo primo suono.', 'Sceglie indizi e inventa un indovinello.'], hint: ['Un indovinello al giorno prima della merenda.', 'Chi indovina spiega quale parola lo ha aiutato.', 'Facciamo una scatola con i disegni segreti.'] },
  'G1-736': { stage: 5, short: 'leggo e recito una filastrocca', fn: recito, aim: ['Ripete una filastrocca e trova le parole in rima.', 'Completa i versi con la parola che fa rima.', 'Trova nuove rime e finisce una filastrocca.'], hint: ['Recitiamo piano, forte, come un gigante, come un topo.', 'Un gesto per ogni riga aiuta la memoria.', 'Portiamo la filastrocca a casa e la recitiamo a chi vogliamo.'] },
  'G2-651': { stage: 15, lisa: w('frutta mobili verdura'), short: 'metto insieme le parole', fn: insieme, aim: ['Mette le figure nel loro gruppo e trova quella che non c’entra.', 'Raggruppa le cose con regole diverse.', 'Capisce che una parola può stare in due gruppi e spiega perché.'], hint: ['Giochiamo con gli oggetti dell’astuccio: quanti gruppi troviamo?', 'Un bambino fa un gruppo, gli altri indovinano la regola.', 'La spiegazione conta più della risposta.'] },
  'G1-582': { stage: 15, lisa: ['oh'], short: 'parole per dire come sto', fn: sento, aim: ['Conosce parole per le emozioni e per i sensi.', 'Capisce da un testo come si sente un bambino.', 'Collega i segni del corpo alle emozioni e ne scrive uno.'], hint: ['Facciamo le facce allo specchio e diciamo la parola.', 'Chiediamo: da che cosa lo hai capito?', 'Un angolo tranquillo in aula per chi ne ha bisogno.'] },
  'K-530': { stage: 16, short: 'il treno dell’alfabeto', fn: treno, aim: ['Conosce l’ordine delle lettere e scrive quelle che mancano.', 'Sa quale lettera viene prima e quale dopo.', 'Mette parole e nomi in ordine alfabetico.'], hint: ['Cantiamo l’alfabeto con i nomi italiani delle lettere.', 'In fila per ordine alfabetico: chi c’è dopo di me?', 'Cerchiamo il nostro nome nell’elenco della classe.'] },
};
for (const M of Object.values(PAGES)) if (M.lisa) M.lisa = M.lisa.map((q) => q.toLowerCase());
module.exports = { PAGES, build: P.builder(PAGES), CONTE, IND, FIL, TESTI, SEGNI, chiTocca, ALF };
