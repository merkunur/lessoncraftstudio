/**
 * _it-lit-1-frasi.js: first sentences of Italian classe prima (Batch it-lit-1, 2026-12-30): spaces between words, capital letter and full
 * stop, is it a sentence, a sentence for a picture, article + noun + quality, e / è, c'è / ci sono with a room to look at (G1-186).
 * Whatever a sentence says about a picture is true of the drawing; where a child writes freely the page and the teacher page say so.
 */
'use strict';
const P = require('./_it-lit-1-parti.js');
const { X, W, T, sec, pc, H2 } = P;
const { sgap } = require('./_it-lit-1-prime.js');
const V = (l, k, v, s) => X.vuoro(l, k, v, s), w = (s) => s.split(' ');
const glue = (s) => s.replace(/ /g, ''), nWords = (s) => s.replace(/[.?!,]/g, '').split(' ').length;
const line = (s, fs = 24) => X.t(s, fs, { read: false });
/** a hidden key for a task that is done with the pencil on the sentence */
const keyed = (html, key, calc) => { const lb = X.nextLab(); X.page().keys.push([lb, key, '']); return `<div data-c3-item="${lb}" data-c3-key="${P.esc(key)}" data-no-calc="${P.esc(calc)}" style="flex:1 1 auto">${html}</div>`; };
const lane = (key, o = {}) => keyed(P.riga([], { ...o, write: key }), key, o.calc || 'scrivi');

/* ------------------------------------------------------------------ G1-730 spaces */
const FS = ['Il cane dorme.', 'La luna è alta.', 'Le oche sono al lago.', 'La volpe salta.', 'Il gelato è finito.', 'Una rana salta in alto.', 'Il gufo vola di sera.', 'Marco ha due cani.', 'La balena è in mare.', 'Il topo ha fame.', 'Dove sono i dadi?', 'La nave va lontano.', 'Il pane è caldo.', 'Il vaso è vuoto.'];
const BAD = { 'Il cane dorme.': ['Il ca ne dorme.', 'Ilcane dorme.'], 'La luna è alta.': ['La lunaè alta.', 'La lu na è alta.'], 'Il gelato è finito.': ['Il gelatoè finito.', 'Il gela to è finito.'], 'Il gufo vola di sera.': ['Il gu fo vola di sera.', 'Il gufo voladi sera.'], 'La balena è in mare.': ['La balena èin mare.', 'La ba lena è in mare.'], 'Il pane è caldo.': ['Ilpane è caldo.', 'Il pane è cal do.'], 'La nave va lontano.': ['La navevalontano.', 'La nave va lon tano.'], 'Il vaso è vuoto.': ['Il vasoè vuoto.', 'Il va so è vuoto.'] };
const spazi = ({ level, v }, rng) => {
  let h = '';
  if (level === 1) {
    const a = V(FS, 3, v, 'a'), b = P.libere(FS, 3, v, 'b', a.flatMap((s) => s.split(' ').filter((q) => q.length > 3)));
    h += X.cream(X.row(line('Ilsolebrilla.', 22) + `<span class="no-t" data-dk-box style="font-size:20px;line-height:26px;color:${T.teal}">Il | sole | brilla.</span>`, 40, 'justify-content:center;width:100%'), W, 48);
    h += sec('Separa le parole con una linea.', () => X.col(a.map((s, i) => P.rowOf(i, () => keyed(line(glue(s), 26), s.replace(/ /g, ' | '), 'separa:' + s), 62)).join(''), 7));
    h += sec('Leggi. Quante parole ci sono? Scrivi il numero.', () => X.col(b.map((s, i) => P.rowOf(i, () => `<div style="flex:1 1 auto">${X.t(s, 23)}</div>` + X.ans(String(nWords(s)), { w: 48, h: 40, calc: 'parole:' + s }), 58)).join(''), 6));
    h += sec('Leggi e copia. Metti un dito di spazio tra le parole.', () => { const s = P.libere(['Il cane dorme.', 'La volpe salta.', 'Il topo ha fame.', 'Il pane è caldo.', 'Il vaso è vuoto.', 'La luna è alta.'], 1, v, 'c', a.concat(b).flatMap((z) => z.split(' ').filter((q) => q.length > 2)))[0]; return X.t(s, 23) + P.riga([], { write: s }); });
    X.note('Anche «è» è una parola: una lettera sola può essere una parola.');
    return h;
  }
  if (level === 2) {
    const a = V(FS, 5, v, 'd');
    h += sec('Separa le parole con una linea e scrivi quante sono.', () => X.col(a.map((s, i) => P.rowOf(i, () => keyed(line(glue(s), 26), s.replace(/ /g, ' | '), 'separa:' + s) + X.ans(String(nWords(s)), { w: 48, h: 40, calc: 'parole:' + s }), 64)).join(''), 7));
    const l = P.libere(Object.keys(BAD), 2, v, 'e', a.flatMap((s) => s.split(' ').filter((q) => q.length > 3))), pos = X.positions(rng, 2, 3);
    h += sec('Quale frase ha gli spazi giusti? Cerchiala.', () => X.row(l.map((s, i) => { const n = X.num(i), q = X.place(rng, s, BAD[s], pos[i]); return X.card(X.row(n + X.pick(q.opts, q.right, { vertical: true, h: 38, minW: 230, fs: 20, gap: 6, read: false, calc: 'spazi:' + s }), 10), H2, 150, 'padding:0 12px;'); }).join(''), 10));
    return h;
  }
  const a = V(FS.filter((s) => s.length < 24), 3, v, 'f'), k = P.libere(Object.keys(BAD), 1, v, 'g', a.flatMap((s) => s.split(' ').filter((q) => q.length > 2)))[0];
  h += sec('Riscrivi le frasi con gli spazi giusti.', () => X.col(a.map((s, i) => { const n = X.num(i); return X.card(X.col(X.row(n + line(glue(s), 23), 10) + lane(s, { w: 650, calc: 'riscrivi:' + s }), 4), W, 104, 'padding:0 12px;'); }).join(''), 7));
  h += sec('Qui gli spazi sono sbagliati. Riscrivi la frase.', () => X.col(line(BAD[k][0], 23) + lane(k, { calc: 'riscrivi:' + k }), 5));
  h += sec('Scrivi una frase tua. Quante parole ha?', () => P.righe(2));
  X.note('La frase libera va bene se si capisce e se le parole sono separate.');
  return h;
};

/* ------------------------------------------------------------------ G1-718 capital and stop */
const TX = [['Il gufo vola di sera.', 'La volpe beve al fiume.', 'Le oche sono sul lago.', 'Il pulcino dorme al sole.'], ['Il cane ha sete.', 'Una rana è nel lago.', 'La luna è alta.'], ['Il cielo è sereno.', 'Marco mangia una mela.', 'La pecora bela.', 'Il cane gioca.'], ['La barca va piano.', 'Il vento è debole.', 'Un delfino salta.'], ['Il topo cerca il cibo.', 'Il gufo lo vede.', 'Il topo va via.', 'Ora è in tana.', 'Il gufo aspetta.']];
const RUN = [['Il gufo vola', 'le oche dormono'], ['La volpe è furba', 'il lupo dorme'], ['Il cane dorme', 'la rana nuota'], ['Marco canta', 'Lucia suona'], ['La luna brilla', 'il cielo è sereno'], ['Il vento è forte', 'la barca va veloce'], ['La pecora bela', 'il cane riposa']];
const cap1 = (s) => s.charAt(0).toUpperCase() + s.slice(1), low1 = (s) => s.charAt(0).toLowerCase() + s.slice(1);
const NUM = ['', 'una', 'due', 'tre', 'quattro', 'cinque', 'sei'];
const punto = ({ level, v }, rng) => {
  let h = ''; const tx = X.nth(TX, v);
  if (level === 1) {
    h += P.regola(`La frase comincia con la ${P.b('maiuscola')} e finisce con il ${P.b('punto')}.`, 44);
    h += sec('Cerchia di verde le maiuscole all’inizio e di rosso i punti alla fine.', () => keyed(P.testo(tx, { fs: 23, lh: tx.length < 4 ? 46 : 38, sz: 0 }), tx.map((s) => s[0] + ' … .').join('  '), 'maiuscole'));
    h += sec('Quante frasi ci sono nel testo?', () => X.pick([2, 3, 4, 5, 6].map(String), tx.length - 2, { h: 40, minW: 58, fs: 21, calc: 'frasi' }));
    const l = P.libere(['La nave è lontana.', 'Il vaso è vuoto.', 'Una foca nuota.', 'Il pane è caldo.', 'La casa ha due piani.'], 2, v, 'w', tx.flatMap((z) => z.split(' ').filter((q) => q.length > 3))), pos = X.positions(rng, 2, 3);
    h += sec('Quale frase è scritta bene? Cerchiala.', () => X.row(l.map((s, i) => { const n = X.num(i), q = X.place(rng, s, [low1(s), s.slice(0, -1)], pos[i]); return X.card(X.row(n + X.pick(q.opts, q.right, { vertical: true, h: 40, minW: 220, fs: 20, gap: 8, read: false, calc: 'bene:' + s }), 10), H2, 162, 'padding:0 12px;'); }).join(''), 10));
    h += sec('Copia la prima frase del testo.', () => P.riga([], { write: tx[0] }));
    X.note('I nomi delle persone hanno sempre la maiuscola, anche in mezzo alla frase.');
    return h;
  }
  if (level === 2) {
    const l = V(RUN, 4, v, 'r');
    h += sec('Qui ci sono due frasi attaccate. Dopo quale parola va il punto? Cerchiala.', () => X.col(l.map((q, i) => P.rowOf(i, () => { const ws = (q[0] + ' ' + low1(q[1])).split(' '), at = q[0].split(' ').length - 1; const ws2 = ws.map((z, j) => (j === at + 1 && /^(marco|lucia)$/i.test(z) ? cap1(z) : z)); return X.pick(ws2, at, { h: 40, minW: 40, fs: 21, pad: 9, gap: 6, calc: 'punto:' + q[0], keyText: `dopo «${ws[at]}»` }); }, 60)).join(''), 7));
    h += sec('Scrivi le due frasi della prima riga: maiuscola e punto.', () => X.col(l[0].map((s) => lane(cap1(s) + '.', { calc: 'due:' + s })).join(''), 4));
    h += sec('Che cosa manca? Cerchia: maiuscola o punto.', () => { const m = V(['La nave è lontana.', 'Il vaso è vuoto.', 'Una foca nuota.', 'Il pane è caldo.', 'Il ghiro dorme.'], 4, v, 'm'); return P.stanze(rng, ['maiuscola', 'punto'], m.map((s, i) => [i % 2 ? low1(s) : s.slice(0, -1), i % 2 ? 0 : 1]), { cols: 1, h: 50, minW: 110, hs: 18, gap: 6 }); });
    return h;
  }
  const a = V(['Il gufo vola di sera.', 'La volpe beve al fiume.', 'Le oche sono sul lago.', 'Una rana salta in alto.', 'Il cane dorme al sole.', 'La barca va piano.', 'Il topo cerca il cibo.', 'Marco ha due cani.'], 3, v, 'x');
  h += sec('Riscrivi le frasi con la maiuscola e il punto.', () => X.col(a.map((s, i) => { const n = X.num(i); return X.card(X.col(X.row(n + line(low1(s).slice(0, -1), 23), 10) + lane(s, { w: 650, calc: 'riscrivi:' + s }), 4), W, 104, 'padding:0 12px;'); }).join(''), 7));
  h += sec('Ascolta la voce: punto o punto di domanda? Cerchia.', () => { const nq = 1 + (v % 3), q = X.unpat(rng, V([['Dove vai', 1], ['Chi suona', 1], ['Che ora è', 1], ['Vieni al mare', 1]], nq, v, 'q').concat(V([['La luna è alta', 0], ['Il vaso è vuoto', 0], ['Vado al lago', 0], ['Il pane è caldo', 0]], 4 - nq, v, 'p')), (z) => z[1]); X.readAloud('Da leggere con la voce giusta', q.map(([s, k]) => s + (k ? '?' : '.')).join(' · ')); return X.grid(q.map(([s, k], i) => P.rowOf(i, () => `<div style="flex:1 1 auto">${X.t(s, 21)}</div>` + X.pick(['.', '?'], k, { h: 36, minW: 44, fs: 22, calc: 'segno:' + s }), 56, H2)), 2, 7); });
  h += sec('Scrivi una frase tua con la maiuscola e il punto.', () => P.righe(1));
  X.note('L’ultima frase è libera.');
  return h;
};

/* ------------------------------------------------------------------ G1-501 is it a sentence */
const SI = ['Il cane dorme.', 'La luna è alta.', 'Marco mangia una mela.', 'Il gufo vola.', 'La nave parte.', 'Le oche nuotano.', 'Il topo ha fame.', 'La pecora bela.', 'Il sole scalda.', 'Una rana salta.'], NO = ['il cane sotto', 'la luna e il', 'Marco una mela', 'il gufo di', 'la nave rossa e', 'le oche sul', 'il topo con la', 'una pecora molto', 'il sole nel', 'una rana verde e'];
const HALF = [['Il cane', 'dorme.', 'sotto.', 'rosso.'], ['La nave', 'parte.', 'e la.', 'con il.'], ['Il gufo', 'vola di sera.', 'di notte il.', 'e la luna.'], ['La pecora', 'mangia l’erba.', 'nel prato la.', 'bianca e.'], ['Lucia', 'legge un libro.', 'sul letto.', 'con la.'], ['Il topo', 'ha paura.', 'dentro la.', 'e il gatto.'], ['Le oche', 'nuotano nel lago.', 'sopra il.', 'e le rane.'], ['Il gelato', 'è buono.', 'al limone.', 'con la.']];
const frase = ({ level, v }, rng) => {
  let h = '';
  if (level === 1) {
    h += P.regola(`${P.b('Una frase dice tutto')}: di chi parliamo e che cosa fa o com’è. Il punto da solo non basta.`, 64);
    h += sec('Leggi. È una frase? Cerchia sì o no.', () => { const at = V(SI.map((_, i) => i), 8, v, 'i'); return P.stanze(rng, ['sì', 'no'], at.slice(0, 4).map((i) => [SI[i], 0]).concat(at.slice(4).map((i, j) => [j % 2 ? NO[i] : cap1(NO[i]) + '.', 1])), { cols: 1, h: 52, minW: 60, hs: 18, fs: 22, gap: 6 }); });
    h += sec('Di’ una frase su una cosa della classe. Poi disegnala.', () => `<div class="no-ans" data-dk-box style="width:${W}px;height:110px"></div>`);
    X.note('Leggiamo ad alta voce: se resta in sospeso, non è una frase intera.');
    return h;
  }
  if (level === 2) {
    const l = V(HALF, 6, v, 'h');
    h += sec('Quale pezzo completa la frase? Cerchialo.', () => { const pos = X.positions(rng, 6, 3); return X.col(l.map((q, i) => P.rowOf(i, () => `<div style="width:112px">${X.t(q[0], 22)}</div>` + P.wpick(rng, q[1], q.slice(2), pos[i], { fs: 19, h: 38, minW: 110, calc: 'completa:' + q[0] }), 58)).join(''), 6); });
    h += sec('Scrivi intera la prima frase.', () => P.righe(1, { write: l[0][0] + ' ' + l[0][1] }));
    h += sec('Scegli un’altra frase e scrivila.', () => P.righe(1));
    X.note('Ultimo esercizio: va bene ogni frase intera della prima parte.');
    return h;
  }
  const at = V(NO.map((_, i) => i), 3, v, 'n'), PROVA = { 'il cane sotto': 'Il cane dorme sotto il tavolo.', 'la luna e il': 'La luna e il sole sono nel cielo.', 'Marco una mela': 'Marco mangia una mela.', 'il gufo di': 'Il gufo di notte vola.', 'la nave rossa e': 'La nave rossa e bianca parte.', 'le oche sul': 'Le oche sono sul lago.', 'il topo con la': 'Il topo gioca con la palla.', 'una pecora molto': 'Una pecora molto giovane bela.', 'il sole nel': 'Il sole è nel cielo.', 'una rana verde e': 'Una rana verde e gialla salta.' };
  h += sec('Queste non sono frasi. Aggiungi le parole che mancano e scrivi una frase.', () => X.col(at.map((i, j) => { const n = X.num(j); return X.card(X.col(X.row(n + X.t(NO[i], 22), 10) + P.riga([], { w: 650 }), 4), W, 102, 'padding:0 12px;'); }).join(''), 7));
  const s = V(SI, 6, v, 's');
  h += sec('Quale frase è intera? Cerchiala.', () => { const q = s.slice(0, 2), pos = X.positions(rng, 2, 3), ex = NO.filter((_, i) => !at.includes(i)); const wr = V(ex, 4, v, 'e1').map((z) => cap1(z) + '.'); return X.row(q.map((z, i) => { const n = X.num(i), o = X.place(rng, z, wr.slice(2 * i, 2 * i + 2), pos[i]); return X.card(X.row(n + X.pick(o.opts, o.right, { vertical: true, h: 38, minW: 210, fs: 20, gap: 6, calc: 'intera:' + z }), 10), H2, 150, 'padding:0 12px;'); }).join(''), 10); });
  h += sec('Scrivi una frase intera sul tuo gioco preferito.', () => P.righe(1));
  X.note('Prima parte, per esempio: ' + at.map((i) => PROVA[NO[i]]).join(' '));
  return h;
};

/* ------------------------------------------------------------------ G1-708 a sentence for the picture */
const PIC = [['ragazza_legge', 'La bambina', 'legge', 'un libro.'], ['bambina_salta', 'La bambina', 'salta', 'in alto.'], ['bambino_corre', 'Il bambino', 'corre', 'sulla pista.'], ['bambino_nuota', 'Il bambino', 'nuota', 'in piscina.'], ['bambina_canta', 'La bambina', 'canta', 'una canzone.'], ['orso_dorme', 'L’orso', 'dorme', 'nella tana.'], ['activities/biking', 'Il bambino', 'va', 'in bicicletta.'], ['activities/soccer', 'La bambina', 'gioca', 'a pallone.']];
const cardsOf = (rng, l) => { let o = rng.shuffle(l.slice()); for (let k = 0; k < 30 && o.join() === l.join(); k++) o = rng.shuffle(l.slice()); return o.map((q) => `<span class="no-chip" data-dk-box data-no-read="1" style="height:36px;padding:0 13px;font-size:20px;line-height:24px">${P.esc(q)}</span>`).join(''); };
const NM = { 'activities/biking': 'un bambino in bicicletta', 'activities/soccer': 'una bambina gioca a pallone' };
const figura = ({ level, v }, rng) => {
  let h = '';
  if (level === 1) {
    const l = V(PIC, 4, v, 'a');
    h += sec('Metti in ordine i cartellini e scrivi la frase.', () => { X.names(l.map((q) => NM[q[0]] || P.nm(q[0]))); return X.col(l.map((q, i) => { const n = X.num(i), s = q.slice(1).join(' '), end = q[3].slice(0, -1); return X.card(X.row(n + pc(q[0], 92) + X.col(X.row(cardsOf(rng, [q[1], q[2], end]), 8) + lane(s, { w: 492, calc: 'ordine:' + s }), 8), 14), W, 124, 'padding:0 12px;'); }).join(''), 8); });
    h += sec('Controlla e colora.', () => P.controllo(['La maiuscola c’è.', 'Gli spazi ci sono.', 'Il punto c’è.']));
    X.note('Il punto non è sul cartellino: lo aggiunge chi scrive.');
    { const alt = { orso_dorme: 'L’orso nella tana dorme.', bambino_nuota: 'Il bambino in piscina nuota.', bambino_corre: 'Il bambino sulla pista corre.' }, k = l.map((q) => q[0]).find((q) => alt[q]); X.note('L’ordine più comune è chi, che cosa fa, dove.' + (k ? ` Va bene anche «${alt[k]}»: la frase comincia con il cartellino che ha la maiuscola.` : ' La frase comincia con il cartellino che ha la maiuscola.')); }
    return h;
  }
  if (level === 2) {
    const l = V(PIC, 4, v, 'b');
    h += sec('Chi è? Che cosa fa? Cerchia due pezzi per ogni figura.', () => { X.names(l.map((q) => NM[q[0]] || P.nm(q[0]))); const p1 = X.positions(rng, 4, 3), p2 = X.positions(rng, 4, 3), who = ['La bambina', 'Il bambino', 'L’orso'], act = PIC.map((q) => q[2] + ' ' + q[3]); return X.col(l.map((q, i) => { const n = X.num(i), a = q[2] + ' ' + q[3], o = X.place(rng, q[1], who.filter((z) => z !== q[1]), p1[i]), r = X.place(rng, a, V(act.filter((z) => z !== a && !(q[0] === 'bambina_salta' && /corre/.test(z)) && !(q[0] === 'activities/soccer' && /corre|salta/.test(z)) && !(q[0] === 'bambino_corre' && /salta/.test(z))), 2, v + i, 'act' + i), p2[i]); return X.card(X.row(n + pc(q[0], 82) + X.col(X.pick(o.opts, o.right, { fs: 18, h: 36, minW: 84, calc: 'chi:' + q[0] }) + X.pick(r.opts, r.right, { fs: 17, h: 36, minW: 84, pad: 9, calc: 'fa:' + q[0] }), 8), 14), W, 106, 'padding:0 12px;'); }).join(''), 7); });
    h += sec('Scrivi le frasi delle prime due figure.', () => X.col(l.slice(0, 2).map((q) => lane(q.slice(1).join(' '), { calc: 'frase:' + q[0] })).join(''), 4));
    X.note('Vanno bene anche altre frasi vere sulla figura, per esempio «Il bambino fa sport.»');
    return h;
  }
  const l = V(PIC, 2, v, 'c');
  h += sec('Guarda la figura e scrivi una frase: chi? che cosa fa? dove?', () => { X.names(l.map((q) => NM[q[0]] || P.nm(q[0]))); return X.col(l.map((q, i) => { const n = X.num(i); return X.card(X.row(n + pc(q[0], 124) + P.righe(2, { w: 478 }), 14), W, 152, 'padding:0 12px;'); }).join(''), 8); });
  h += sec('Parole che possono aiutare: dove?', () => P.leggiInsieme(w('nel_prato sulla_pista in_acqua nella_tana sul_tappeto').map((q) => q.replace('_', ' ')), { fs: 20, h: 44, read: true }));
  h += sec('Rileggi, controlla e colora.', () => P.controllo(['maiuscola', 'spazi', 'punto', 'si capisce']));
  h += sec('Leggi le tue frasi. Quale ti piace di più? Riscrivila.', () => P.righe(1));
  X.note(`Le frasi giuste sono tante. Per esempio: «${l[0].slice(1).join(' ')}» Guardiamo se la frase è vera per la figura.`);
  return h;
};

/* ------------------------------------------------------------------ G1-057 article, noun, quality */
const AG = [['pomodoro', 'il pomodoro rosso', 'i pomodori rossi', 'i pomodoro rossi', 'il pomodori rossi'], ['limone', 'il limone giallo', 'i limoni gialli', 'il limoni gialli', 'i limoni giallo'], ['mela', 'la mela rossa', 'le mele rosse', 'la mele rosse', 'le mele rossa'], ['fiore', 'il fiore rosso', 'i fiori rossi', 'i fiore rossi', 'il fiori rossi'], ['banana', 'la banana gialla', 'le banane gialle', 'le banane gialla', 'la banana gialle'], ['rosa', 'la rosa rossa', 'le rose rosse', 'la rose rosse', 'le rosa rosse'], ['cuscino', 'il cuscino rosso', 'i cuscini rossi', 'il cuscini rossi', 'i cuscino rossi'], ['fragola', 'la fragola rossa', 'le fragole rosse', 'le fragola rosse', 'la fragole rosse']];
const AG1 = AG, TEXT1 = [['il gatto nero', 'i gatti neri'], ['il topo piccolo', 'i topi piccoli'], ['la casa alta', 'le case alte'], ['il fiore giallo', 'i fiori gialli'], ['la volpe rossa', 'le volpi rosse'], ['la luce accesa', 'le luci accese'], ['il cane bravo', 'i cani bravi'], ['la porta chiusa', 'le porte chiuse']];
const many = (q, n, sz) => `<div style="display:flex;gap:2px;width:128px;justify-content:center">${Array.from({ length: n }, () => pc(q, sz)).join('')}</div>`;
const catena = ({ level, v }, rng) => {
  let h = '';
  if (level === 1) {
    h += P.regola(`Uno: ${P.b('la palla rossa')}. Più di uno: ${P.b('le palle rosse')}.`, 44);
    const l = V(AG1.filter((q) => q[0] !== 'pomodoro'), 5, v, 'a'), n = X.rot([2, 2, 3, 2, 3], v), pos = X.positions(rng, 5, 3);
    h += sec('Quali parole vanno bene per la figura? Cerchia.', () => { P.say(l.map((q) => q[0])); return X.col(l.map((q, i) => P.rowOf(i, () => many(q[0], n[i], 40) + P.wpick(rng, q[2], q.slice(3), pos[i], { fs: 18, h: 38, minW: 130, pad: 8, calc: 'accordo:' + q[0] }), 62)).join(''), 7); });
    const m = P.libere(TEXT1, 4, v, 'b', l.flatMap((q) => [q[1], q[2]]), (q) => q.join(' ').replace(/ross\w|giall\w|\bl[ae]\b|\bil?\b/g, '')); const p2 = X.unpat(rng, m.map((q, i) => [q, i % 2]), (q) => q[1]);
    h += sec('Uno o più di uno? Cerchia.', () => X.grid(p2.map(([q, k], i) => P.rowOf(i, () => `<div style="flex:1 1 auto">${X.t(q[k], 20)}</div>` + X.pick(['uno', 'più'], k, { h: 34, minW: 50, fs: 17, pad: 8, gap: 6, calc: 'quanti:' + q[k] }), 58, H2)), 2, 7));
    return h;
  }
  if (level === 2) {
    const l = V(AG1, 5, v, 'c');
    h += sec('Più di uno: scrivi la lettera che manca alla fine.', () => { P.say(l.map((q) => q[0])); return X.col(l.map((q, i) => P.rowOf(i, () => { const [a, b2, c] = q[2].split(' '); const bx = (e, z) => X.ans(e, { w: 34, h: 38, calc: `fine:${q[2]}:${z}` }); return many(q[0], 2 + (i % 2), 40) + X.row(X.t(a, 24) + `<div style="width:10px"></div>` + line(b2.slice(0, -1)) + bx(b2.slice(-1), 'nome') + `<div style="width:14px"></div>` + line(c.slice(0, -1)) + bx(c.slice(-1), 'qualità'), 2); }, 66)).join(''), 7); });
    h += sec('Quale parola manca? Cerchiala.', () => sgap(rng, P.libere([['', 'I', 'gatti dormono.', 'Il', 'Le'], ['', 'Le', 'case sono alte.', 'La', 'I'], ['I topi sono', 'piccoli', '.', 'piccolo', 'piccole'], ['La volpe è', 'furba', '.', 'furbe', 'furbo'], ['', 'Il', 'cane ha fame.', 'I', 'La'], ['Le porte sono', 'chiuse', '.', 'chiusa', 'chiusi']], 4, v, 'd', []), { wd: 78 }));
    return h;
  }
  const l = V(TEXT1, 4, v, 'e'), dir = X.rot([0, 1, 0, 1], v);
  h += sec('Da uno a più di uno, da più di uno a uno: scrivi le tre parole.', () => X.col(l.map((q, i) => P.rowOf(i, () => `<div style="width:170px">${X.t(q[dir[i]], 21)}</div>` + `<span class="no-t" data-dk-box style="font-size:17px;line-height:22px;width:84px;color:${T.teal}">${dir[i] ? 'uno solo' : 'più di uno'}</span>` + lane(q[1 - dir[i]], { w: 358, calc: 'trasforma:' + q[dir[i]] }), 66)).join(''), 7));
  h += sec('Una parola è sbagliata. Scrivi giuste le tre parole.', () => { const k = P.libere(AG1, 2, v, 'f', l.flat(), (q) => q[1].split(' ')[1]); return X.grid(k.map((q, i) => { const n = X.num(i), bad = q[3 + ((v + i) % 2)]; return X.card(X.col(X.row(n + many(q[0], 2, 40) + line(bad, 19), 6) + lane(q[2], { w: 316, calc: 'correggi:' + bad }), 4), H2, 112, 'padding:0 10px;'); }), 2, 8); });
  h += sec('Scrivi tu tre parole per due cose che vedi in classe.', () => P.righe(2));
  X.note('Per esempio: «le sedie blu», «i libri nuovi». Va bene se le tre parole vanno d’accordo.');
  return h;
};

/* ------------------------------------------------------------------ G1-059 e / è */
const EE = [['La mela', 'è', 'rossa.'], ['Mangio pane', 'e', 'olio.'], ['Il nonno', 'è', 'in cucina.'], ['Omar', 'e', 'Giulia giocano.'], ['Il gatto', 'è', 'sul letto.'], ['Il cane', 'e', 'il gatto dormono.'], ['Il sole', 'è', 'giallo.'], ['Compro latte', 'e', 'uova.'], ['La porta', 'è', 'chiusa.'], ['Il treno', 'è', 'lungo.'], ['Prendo penna', 'e', 'quaderno.'], ['Il gelato', 'è', 'freddo.'], ['Canto', 'e', 'ballo.'], ['Sofia', 'è', 'contenta.'], ['Il lupo', 'e', 'la volpe corrono.'], ['La zuppa', 'è', 'calda.']];
const ACC = [['città', 'citta', 'Nella mia ___ c’è un ponte.'], ['caffè', 'caffe', 'La nonna beve il ___.'], ['lunedì', 'lunedi', 'Dopo domenica viene ___.'], ['perché', 'perche', 'Rido ___ sono felice.'], ['più', 'piu', 'Il cane è ___ grande del topo.'], ['così', 'cosi', 'Il disegno è bello ___.'], ['papà', 'papa', 'Il ___ di Omar cucina bene.'], ['giù', 'giu', 'La palla rotola ___.']];
const PIANE = w('mela nave cane pera libro mano sole gatto');
const accento = ({ level, v }, rng) => {
  let h = '';
  if (level === 1) {
    const e = EE.filter((q) => q[1] === 'è' && !/letto|cucina/.test(q.join(' '))).concat([['Il gatto', 'è', 'nero.']]), c = EE.filter((q) => q[1] === 'e');
    h += P.regola(`${P.b('e')} unisce: pane e olio. ${P.b('è')} dice come è, che cosa è: il pane è caldo.`, 44);
    h += sec('Leggi. La parola colorata unisce o dice com’è? Cerchia.', () => { const items = V(e, 4, v, 'a').map((q) => [q, 1]).concat(V(c, 4, v, 'b').map((q) => [q, 0])), o = P.stanzeOrder(rng, items, 2); return X.col(o.map(([q, k], i) => P.rowOf(i, () => { X.page().printed.push(q.join(' ')); return `<div data-dk-box data-no-read="1" class="no-t" style="flex:1 1 auto;font-size:21px;line-height:28px">${P.esc(q[0])} <b style="color:${T.coral}">${q[1]}</b> ${P.esc(q[2])}</div>` + X.pick(['unisce', 'dice com’è'], k, { h: 34, minW: 84, fs: 17, calc: 'e:' + q[0] }); }, 54)).join(''), 6); });
    h += sec('Ripassa e scrivi.', () => X.row(P.riga([{ text: 'e', x: 16 }, { text: 'e', x: 50, mode: 'trace' }, { text: 'e', x: 84, mode: 'trace' }], { w: H2 }) + P.riga([{ text: 'è', x: 16 }, { text: 'è', x: 50, mode: 'trace' }, { text: 'è', x: 84, mode: 'trace' }], { w: H2 }), 10));
    return h;
  }
  if (level === 2) {
    const e = EE.filter((q) => q[1] === 'è'), c = EE.filter((q) => q[1] === 'e'), a = X.unpat(rng, V(e, 4, v, 'c').concat(V(c, 3, v, 'd')).map((q) => ({ q, right: q[1] === 'è' })), (z) => z.right).map((z) => z.q);
    h += sec('e o è? Scrivi la parola che manca.', () => X.col(a.map((q, i) => P.rowOf(i, () => X.row(X.t(q[0], 22) + X.ans(q[1], { w: 44, h: 38, calc: 'eè:' + q[0] }) + X.t(q[2], 22), 8), 56)).join(''), 6));
    const f = P.libere([['Il cane e bianco e nero.', 'Il cane è bianco e nero.'], ['La luna e alta.', 'La luna è alta.'], ['La scuola e grande e bella.', 'La scuola è grande e bella.'], ['Il mare e calmo.', 'Il mare è calmo.']], 2, v, 'f', []);
    h += sec('In ogni frase manca un accento. Riscrivi la frase giusta.', () => X.col(f.map((q, i) => { const n = X.num(i); return X.card(X.col(X.row(n + line(q[0], 21), 10) + lane(q[1], { w: 650, calc: 'accento:' + q[0] }), 3), W, 98, 'padding:0 12px;'); }).join(''), 6));
    return h;
  }
  const l = V(ACC, 5, v, 'g'), pos = X.positions(rng, 5, 2);
  h += sec('La voce è forte alla fine: quale parola è scritta bene? Cerchiala.', () => X.col(l.map((q, i) => P.rowOf(i, () => { const [a, b2] = q[2].split('___'); return `<div style="flex:1 1 auto;display:flex;align-items:center;gap:4px">${X.t(a.trim(), 20)}<span class="no-ans" data-dk-box data-it-gap="1" style="width:74px;height:32px;border-style:dashed;border-width:1.6px"></span>${b2.trim() ? X.t(b2.trim(), 20) : ''}</div>` + P.wpick(rng, q[0], [q[1]], pos[i], { fs: 18, h: 34, minW: 70, read: false, calc: 'accento:' + q[0] }); }, 56)).join(''), 6));
  h += sec('Metti l’accento solo dove serve.', () => { const r = V(ACC.filter((q) => q[0] !== 'papà' && !l.slice(0, 2).includes(q)), 3, v, 'r'), c = X.unpat(rng, r.map((q) => ({ text: q[1], right: true, key: q[0] })).concat(V(PIANE, 3, v, 'p').map((q) => ({ text: q, right: false, key: q }))), (z) => z.right); return keyed(X.row(c.map((z) => X.cream(line(z.text, 23), (W - 50) / 6, 52, 'justify-content:center;')).join(''), 10), c.map((z) => z.key).join(', '), 'metti'); });
  h += sec('Scrivi una frase con è e una frase con e.', () => P.righe(3));
  X.note('Diciamo le parole ad alta voce: la voce forte sull’ultima lettera vuole l’accento. La direzione dell’accento la mostra l’insegnante.');
  return h;
};

/* ------------------------------------------------------------------ G1-186 c'è, ci sono */
const SG = { torta: 'una torta', vaso: 'un vaso', candela: 'una candela', gatto: 'un gatto', cane: 'un cane', topo: 'un topo', palla: 'una palla', lampada: 'una lampada', orologio: 'un orologio', finestra: 'una finestra', bottiglia: 'una bottiglia', zaino: 'uno zaino', lavagna: 'una lavagna', libro: 'un libro', cappello: 'un cappello', ombrello: 'un ombrello' };
const PL = { mela: 'mele', limone: 'limoni', pera: 'pere', banana: 'banane', arancia: 'arance', tazza: 'tazze', sedia: 'sedie', libro: 'libri', matita: 'matite', banco: 'banchi', zaino: 'zaini' }, NU = ['', 'un', 'due', 'tre', 'quattro'];
const ROOMS = [{ on: ['torta', 'vaso'], fr: ['mela', 3], under: 'gatto', wall: 'orologio' }, { on: ['bottiglia', 'candela'], fr: ['limone', 3], under: 'cane', wall: 'orologio' }, { on: ['vaso', 'candela'], fr: ['pera', 3], under: 'topo', wall: 'orologio' }, { on: ['torta', 'bottiglia'], fr: ['banana', 2], under: 'palla', wall: 'orologio' }, { on: ['candela', 'torta'], fr: ['arancia', 2], under: 'gatto', wall: 'orologio' }];
const at = (html, l, t) => `<div style="position:absolute;left:${l}px;top:${t}px;line-height:0">${html}</div>`;
const room = (items, dump, h = 214) => `<div data-dk-box data-lc-open="1" data-it-scena="1" data-dump="${P.esc(dump)}" style="position:relative;width:${W}px;height:${h}px;border-radius:12px;overflow:hidden;background:${T.tealSoft}"><div style="position:absolute;left:0;top:${h - 62}px;width:${W}px;height:62px;background:${T.creamDeep}"></div>${items.map((q) => at(q[0], q[1], q[2])).join('').replace(/ data-dk-box(="[^"]*")?/g, '')}</div>`; // one drawing: its things may stand on each other
function cucina(R) {
  const it = [[pc('around the house/window', 92), 44, 16], [pc('around the house/curtains', 128), 26, 2], [pc(R.wall, 48), 560, 14], [pc('sedia', 84), 176, 114], [pc('sedia', 84), 456, 114], [pc('tavolo', 182), 268, 30]];
  it.push([pc(R.under, 50), 334, 146]); it.push([pc(R.on[0], 54), 300, 34]); it.push([pc(R.on[1], 54), 366, 34]);
  it.push([pc('cestino', 98), 562, 108]); for (let i = 0; i < R.fr[1]; i++) it.push([pc(R.fr[0], 40), 562 + (R.fr[1] === 3 ? i * 28 : 10 + i * 34), 118 + (i % 2) * 3]);
  return room(it, `cucina: sul tavolo ${SG[R.on[0]]} e ${SG[R.on[1]]}; sotto il tavolo ${SG[R.under]}; nel cesto ${NU[R.fr[1]]} ${PL[R.fr[0]]}; alla finestra due tende; due sedie; sul muro un orologio`);
}
const CLASSES = [{ banchi: 3, libri: 2, zaini: 1, map: 1, no: 'cavallo' }, { banchi: 2, libri: 3, zaini: 2, map: 1, no: 'letto' }, { banchi: 3, libri: 1, zaini: 2, map: 1, no: 'gatto' }, { banchi: 2, libri: 2, zaini: 1, map: 1, no: 'bicicletta' }, { banchi: 3, libri: 3, zaini: 1, map: 1, no: 'cane' }];
const NOART = { cavallo: 'un cavallo', letto: 'un letto', gatto: 'un gatto', bicicletta: 'una bicicletta', cane: 'un cane' };
function classe(R) {
  const it = [[pc('lavagna', 130), 150, 0], [pc('classroom/map', 92), 372, 8], [pc('orologio', 46), 522, 18]], step = R.banchi === 3 ? 190 : 270, x0 = R.banchi === 3 ? 70 : 110;
  for (let i = 0; i < R.banchi; i++) it.push([pc('classroom/desk', 112), x0 + i * step, 98]);
  for (let i = 0; i < R.libri; i++) it.push([pc('libro', 40), x0 + 36 + i * step - (i >= R.banchi ? i * step - 44 : 0), 84]);
  for (let i = 0; i < R.zaini; i++) it.push([pc('zaino', 52), x0 + 122 + i * step, 154]);
  return room(it, `classe: una lavagna; una carta geografica; un orologio; ${NU[R.banchi]} banchi; ${R.libri === 1 ? 'un libro' : NU[R.libri] + ' libri'}; ${R.zaini === 1 ? 'uno zaino' : NU[R.zaini] + ' zaini'}; ${R.no === 'bicicletta' ? 'nessuna' : 'nessun'} ${R.no}`);
}
const ceNe = ({ level, v }, rng) => {
  let h = ''; const R = X.nth(ROOMS, v), pl = `${NU[R.fr[1]]} ${PL[R.fr[0]]}`;
  if (level === 1) {
    h += sec('Guarda la cucina.', () => cucina(R));
    const one = [['Sul tavolo', 'c’è', SG[R.on[0]] + '.', 'ci sono'], ['Sotto il tavolo', 'c’è', SG[R.under] + '.', 'ci sono'], ['Sul muro', 'c’è', SG[R.wall] + '.', 'ci sono']], two = [['Nel cesto', 'ci sono', pl + '.', 'c’è'], ['Alla finestra', 'ci sono', 'due tende.', 'c’è'], ['Vicino al tavolo', 'ci sono', 'due sedie.', 'c’è']];
    const o = X.unpat(rng, one.concat(two).map((q) => ({ q, right: q[1] === 'c’è' })), (z) => z.right).map((z) => z.q);
    h += P.regola(`Una cosa: ${P.b('c’è')}. Più cose: ${P.b('ci sono')}.`, 42);
    h += sec('C’è o ci sono? Cerchia.', () => sgap(rng, o, { n: 2, wd: 80, h: 53 }));
    return h;
  }
  if (level === 2) {
    h += sec('Guarda bene la cucina.', () => cucina(R));
    const fr2 = R.fr[1] === 3 ? 'cinque' : 'quattro', sw = ['torta', 'vaso', 'candela', 'bottiglia'].find((q) => !R.on.includes(q)), other = ['gatto', 'cane', 'topo'].find((q) => q !== R.under);
    const pool = [[`Sul tavolo ci sono ${SG[R.on[0]]} e ${SG[R.on[1]]}.`, true], [`Nel cesto ci sono ${fr2} ${PL[R.fr[0]]}.`, false], [`Sotto il tavolo c’è ${SG[R.under]}.`, true], [`Sul tavolo c’è ${SG[sw]}.`, false], ['Alla finestra ci sono due tende.', true], [`Sotto il tavolo c’è ${SG[other]}.`, false]], pick = X.rot(pool.filter((q) => q[1]), v).slice(0, 2 + (v % 2)).concat(X.rot(pool.filter((q) => !q[1]), v).slice(0, 3 - (v % 2)));
    h += sec('Vero o falso?', () => P.veroTesto(rng, pick, { h: 48, gap: 5 }));
    const bad = [v % 2 ? ['Ci sono un orologio.', 'C’è un orologio.'] : ['Ci sono una finestra.', 'C’è una finestra.'], ['C’è due sedie.', 'Ci sono due sedie.']]; // not told by the sentences above
    h += sec('Qui c’è un errore. Riscrivi la frase giusta.', () => X.col((v % 2 ? bad : bad.slice().reverse()).map((q, i) => P.rowOf(i, () => `<div style="width:206px">${line(q[0], 19)}</div>` + lane(q[1], { w: 412, calc: 'correggi:' + q[0] }), 62)).join(''), 6));
    return h;
  }
  const K = X.nth(CLASSES, v), cnt = (n, a, b2) => (n === 1 ? ['c’è', a] : ['ci sono', `${NU[n]} ${b2}`]);
  h += sec('Guarda la classe.', () => classe(K));
  const it = [['Nella classe', 'c’è', 'una lavagna.'], ['Nella classe', 'non c’è', NOART[K.no] + '.'], ['Nella classe', 'ci sono', `${NU[K.banchi]} banchi.`], ['Sui banchi', ...cnt(K.libri, 'un libro', 'libri')], ['Per terra', ...cnt(K.zaini, 'uno zaino', 'zaini')]].map((q) => [q[0], q[1], q[2].replace(/\.?$/, '.'), ...['c’è', 'ci sono', 'non c’è'].filter((z) => z !== q[1])]).map((q) => (q[0] === 'Sui banchi' && q[1] === 'c’è' ? ['Su un banco', ...q.slice(1)] : q));
  h += sec('C’è, ci sono o non c’è? Cerchia.', () => sgap(rng, rng.shuffle(it.slice(0, 3).concat([it[3 + (v % 2)]])), { wd: 84, h: 52, gap: 6 }));
  h += sec('Scrivi tre frasi sulla figura: una con c’è, una con ci sono, una con non c’è.', () => P.righe(3));
  X.note('Le frasi sono libere: guardiamo se sono vere per la figura. Dopo «non» diciamo la cosa che manca.');
  return h;
};

const PAGES = {
  'G1-730': { stage: 10, lisa: w('brilla'), short: 'uno spazio tra le parole', fn: spazi, aim: ['Separa le parole di una frase e le conta.', 'Riconosce la frase con gli spazi giusti.', 'Riscrive una frase con gli spazi tra le parole.'], hint: ['Ogni bambino è una parola: tra uno e l’altro lasciamo un passo.', 'Mettiamo un dito, o uno stecchino, tra una parola e l’altra.', 'Leggiamo la frase al compagno: riesce a leggerla?'] },
  'G1-718': { stage: 10, lisa: w('maiuscola aspetta riposa vento brilla'), short: 'maiuscola e punto', fn: punto, aim: ['Trova la maiuscola all’inizio e il punto alla fine della frase.', 'Capisce dove finisce una frase e ne comincia un’altra.', 'Scrive la frase con la maiuscola e il punto.'], hint: ['Al punto ci fermiamo e respiriamo.', 'Un bambino legge, gli altri battono un colpo al punto.', 'Cerchiamo i punti in una pagina del libro di lettura.'] },
  'G1-501': { stage: 14, lisa: ['l’erba'], short: 'è una frase?', fn: frase, aim: ['Distingue una frase da parole che non dicono nulla di completo.', 'Completa una frase con il pezzo che serve.', 'Trasforma parole incomplete in una frase intera.'], hint: ['Diciamo «chi» e «che cosa fa»: ci sono tutti e due?', 'Leggiamo le frasi buffe: perché non funzionano?', 'Raccogliamo le frasi più belle su un cartellone.'] },
  'G1-708': { stage: 14, lisa: w('bicicletta pallone l’orso'), short: 'una frase per la figura', fn: figura, aim: ['Mette in ordine i pezzi e scrive la frase della figura.', 'Dice chi c’è nella figura e che cosa fa.', 'Scrive una frase sua per la figura e la controlla.'], hint: ['Prima diciamo la frase a voce, poi la scriviamo.', 'Mimiamo un’azione: i compagni dicono la frase.', 'Appendiamo le frasi sotto le figure.'] },
  'G1-057': { stage: 13, lisa: w('fragola fragole rosse gialli gialle porta porte bravo bravi'), short: 'articolo, nome e qualità', fn: catena, aim: ['Sceglie articolo, nome e qualità che vanno d’accordo.', 'Scrive la fine giusta del nome e della qualità.', 'Trasforma le tre parole da uno a più di uno e da più di uno a uno.'], hint: ['Tre bambini tengono tre parole: se cambia una, cambiano tutte.', 'Diciamo la catena ad alta voce: l’orecchio aiuta.', 'Cerchiamo in classe una cosa sola e tante cose uguali.'] },
  'G1-059': { stage: 15, short: 'e, è', fn: accento, aim: ['Distingue «e» che unisce da «è» che dice com’è.', 'Scrive e oppure è nella frase giusta.', 'Mette l’accento sulle parole con la voce forte alla fine.'], hint: ['Proviamo a dire «era» al posto di «è»: se funziona, ci vuole l’accento.', 'Un bambino legge, gli altri fanno un segno in aria quando c’è l’accento.', 'Una lista in aula con le parole che finiscono con l’accento.'] },
  'G1-186': { stage: 15, short: 'c’è, ci sono', fn: ceNe, aim: ['Sceglie c’è per una cosa e ci sono per più cose.', 'Capisce se una frase è vera per la figura e corregge gli errori.', 'Scrive frasi con c’è, ci sono e non c’è.'], hint: ['Che cosa c’è nell’astuccio? Lo diciamo con c’è e ci sono.', 'Un bambino dice una frase falsa sull’aula, gli altri la correggono.', 'Disegniamo una stanza e scriviamo che cosa c’è.'] },
};
for (const M of Object.values(PAGES)) if (M.lisa) M.lisa = M.lisa.map((q) => q.toLowerCase());
module.exports = { PAGES, build: P.builder(PAGES), FS, BAD, ROOMS, CLASSES, EE, ACC, AG };
