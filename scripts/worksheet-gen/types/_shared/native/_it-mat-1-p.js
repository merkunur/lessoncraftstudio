/** _it-mat-1-p.js: Italian pages for 3 and 4 years (batch it-mat-1): K-713, K-749, K-152, K-796, K-100, K-986, K-781. One act a page, few and big
 *  pictures, nothing to read and nothing to write; the page for the insegnante begins with the game that comes before the sheet. */
'use strict';
const K = require('./_it-mat-1-kit.js'), D = require('./_it-mat-1-disegni.js');
const { T, W, A, rows, look, pic, pOpt, dOpt, spots, pick, mix, seat, draw, flex, colm, say, note, page, scena, rings, ring, cards, NUMS, up, list, thumbs, kid } = K;
const PAGES = {}, V = () => (page().v - 1) % 5 + 1, th = (L) => L[V() - 1], range = (n, f) => Array.from({ length: n }, (_, i) => f(i));
/** big pictures with a ring under each: the child colours what it chooses; every choice is right */
const scegli = (ks, o = {}) => { const c = o.cols || 2, r = Math.ceil(ks.length / c), h = o.h || 690, gap = 12, w = Math.floor((W - (c - 1) * gap) / c), ch = Math.floor((h - (r - 1) * gap) / r), p = Math.min(w - 24, ch - 80, o.max || 230); return `<div data-im-own="1" style="display:grid;grid-template-columns:repeat(${c},${w}px);gap:${gap}px;width:${W}px">${mix(ks).map(([w0, f]) => `<div class="im-o" data-im-thing="${w0}" style="height:${ch}px;flex-direction:column;gap:12px">${f(p)}${ring(46)}</div>`).join('')}</div>`; };
const barn = (i) => `dk:x:barn#${((i % 8) + 8) % 8}`;

/* ------------------------------------------------------------------ K-713 */
const TURNI = [['lo scivolo', 'dk:g:p-rutsj', 'sullo scivolo'], ['l’altalena', 'toys/swing', 'sull’altalena'], ['la bicicletta', 'vehicles/bicycle', 'sulla bicicletta'], ['il tamburo', 'music/drum', 'al tamburo'], ['la palla', 'toys/ball', 'con la palla']];
/** a queue: the first child stands nearest to the thing; rev = the thing stands on the right */
const coda = (L, t, rev, at, h) => { const n = L.length, tw = 128, w = Math.floor((W - 21 - 64 - tw - 54 - n * 9) / n), px = Math.min(w - 10, h - 34), ar = `<div style="${rev ? '' : 'transform:scaleX(-1);'}line-height:0;flex-shrink:0">${D.arr}</div>`, thing = `<div class="im-o" style="width:${tw}px;height:${h - 24}px;flex-shrink:0">${pic(t[1] === 'dk:g:p-rutsj' && rev ? 'dk:g:rutsjebane' : t[1], Math.min(tw - 14, h - 40))}</div>`;
  const kids = L.map((k, j) => `<div class="im-o" ${at === null ? '' : `data-im-opt="bambino ${j + 1}" data-im-right="${j === at ? 1 : 0}"`} style="width:${w}px;height:${h - 24}px;flex-shrink:0">${pic(barn(k), px)}</div>`), a = [thing, ar, ...kids];
  return `<div ${at === null ? 'data-im-task="1"' : `data-im-item="q" data-im-need="1" data-im-fact='{"t":"coda","at":${at}}'`} style="display:flex;align-items:center;gap:9px;line-height:0">${(rev ? a.reverse() : a).join('')}</div>`; };
const POSTO = ['il primo bambino della fila, vicino al gioco', 'il secondo bambino della fila', 'l’ultimo bambino della fila'];
PAGES['K-713'] = {
  mode: 'turni', title: 'Tocca a te, tocca a me: aspetto il mio turno',
  how: {
    1: 'Prima si gioca: seduti in cerchio facciamo rotolare una palla e diciamo ad alta voce «Tocca a te!». Poi guardiamo la fila insieme. La freccia va verso il gioco: chi è più vicino comincia. Il bambino cerchia chi gioca adesso.',
    2: 'Prima si gioca: mettiamo in fila tre orsetti davanti allo scivolo e li facciamo scendere uno alla volta. Poi leggiamo una domanda per riga. Il bambino segue la fila con il dito e cerchia il bambino giusto.',
    3: 'Prima si gioca: chi aspetta in fila si conta ad alta voce. Il bambino indica i bambini che aspettano e colora un tondo per ognuno. In basso disegna che cosa gli piace fare mentre aspetta.',
  },
  need: { 1: 'Una matita colorata e una palla.', 2: 'Una matita colorata e tre pupazzi.', 3: 'Matite colorate.' },
  talk: { 1: 'Che cosa si dice quando si passa il gioco a un altro?', 2: 'Che cosa fai mentre aspetti? È facile o difficile aspettare?', 3: 'Quando aspettiamo il nostro turno qui a scuola?' },
  know: 'A 3 anni un turno deve arrivare presto: file di due o tre bambini bastano. A 4 anni i bambini sanno dire chi viene dopo e chi è l’ultimo. Chi non riesce ad aspettare non ha sbagliato: gli stiamo accanto.',
  fn(lv) {
    const t = th(TURNI), v = V();
    if (lv === 1) { const n = [[2, 3, 2], [2, 2, 3], [3, 2, 2], [2, 3, 3], [3, 3, 2]][v - 1], rev = [[0, 1, 0], [1, 0, 1], [0, 0, 1], [1, 1, 0], [0, 1, 1]][v - 1]; return { html: [rows(n.map((k, i) => ({ say: `${i ? 'Ecco un’altra fila.' : `Questi bambini vogliono andare ${t[2]}.`.replace('andare sulla bicicletta', 'andare in bicicletta').replace('andare al tamburo', 'suonare il tamburo').replace('andare con la palla', 'giocare con la palla')} A chi tocca adesso?`, key: POSTO[0], tail: (w, h) => coda(range(k, (j) => v + i * 5 + j * 3), t, rev[i], 0, h) })), { avail: 690 })] }; }
    if (lv === 2) { const O = [[0, 1, 2], [1, 2, 0], [2, 0, 1], [1, 0, 2], [0, 2, 1]][v - 1]; return { html: [rows(O.map((at, i) => ({ say: `Tutti aspettano ${t[0]}. ${['A chi tocca adesso?', 'A chi tocca subito dopo il primo?', 'A chi tocca per ultimo?'][at]}`, key: POSTO[at], tail: (w, h) => coda(range(3, (j) => v + i * 3 + j * 2), t, (v + i) % 2, at, h) })), { avail: 690 })] }; }
    const n = [[2, 3], [3, 1], [4, 2], [1, 3], [3, 4]][v - 1];
    const r = rows(n.map((k, i) => ({ say: 'Quanti bambini aspettano? Colora un tondo per ognuno.', key: `${k} ${k === 1 ? 'bambino' : 'bambini'}`, tail: (w, h) => colm([coda(range(k, (j) => v + i * 4 + j * 3), t, 0, null, h - 54), rings(k, 5, 40)], 6) })), { avail: 440 });
    say('Che cosa puoi fare mentre aspetti? Disegnalo qui sotto.'); note('Il disegno è libero.');
    return { html: [r, draw(W, 238)] };
  },
};

/* ------------------------------------------------------------------ K-749 */
const EDI = { ponte: ['il ponte', [['k', 0, 0], ['k', 2, 0], ['l', 0, 1]]], muro: ['il muro', [['k', 0, 0], ['k', 1, 0], ['k', 2, 0], ['l', 0, 1]]], pontealto: ['il ponte alto', [['k', 0, 0], ['k', 2, 0], ['k', 0, 1], ['k', 2, 1], ['l', 0, 2]]], muroalto: ['il muro alto', [['k', 0, 0], ['k', 1, 0], ['k', 2, 0], ['k', 0, 1], ['k', 1, 1], ['k', 2, 1], ['l', 0, 2]]], casetta: ['la casetta', [['k', 0, 0], ['k', 1, 0], ['d', 0, 1]]], scala: ['la scala', [['k', 0, 0], ['k', 1, 0], ['k', 1, 1], ['k', 2, 0], ['k', 2, 1], ['k', 2, 2]]], porta: ['la porta', [['p', 0, 0], ['p', 2, 0], ['l', 0, 2], ['d', 0.5, 3]]], treno: ['la fila', [['k', 0, 0], ['k', 1, 0], ['k', 2, 0], ['k', 3, 0]]] };
PAGES['K-749'] = {
  mode: 'torre-ponte', title: 'Una torre e un ponte: costruiamo con i blocchi',
  how: {
    1: 'Prima si costruisce: una torre alta, una torre bassa e un ponte per le macchinine. Poi guardiamo le figure. Leggiamo una domanda per riga e il bambino cerchia la costruzione giusta.',
    2: 'Prima si costruisce. Poi il bambino tocca i blocchi della figura uno alla volta, li conta ad alta voce e colora un tondo per ogni blocco. I tondi che avanzano restano bianchi.',
    3: 'Il bambino costruisce con blocchi veri quello che vede in alto. Poi inventa una costruzione sua e la disegna. Quando cade, chiediamo: che cosa proviamo adesso?',
  },
  need: { 1: 'Blocchi di legno e una macchinina.', 2: 'Blocchi di legno e una matita colorata.', 3: 'Blocchi di legno e matite colorate.' },
  talk: { 1: 'Come facciamo a fare un ponte più largo?', 2: 'Che cosa succede se togliamo il blocco che sta più in basso?', 3: 'Che cosa hai messo sotto? E sopra?' },
  know: 'A 3 anni si costruisce in altezza e in fila; a 4 anni arrivano i ponti: due blocchi in piedi e uno sopra. Una torre che cade non è un errore, è una prova.',
  fn(lv) {
    const v = V();
    if (lv === 1) {
      const Q = [[[2, 4, 3], 1, 'ponte', [3, 1, 4]], [[2, 4, 3], 1, 'ponte', [2, 3, 1]], [[5, 3, 2], 1, 'pontealto', [4, 5, 2]], [[1, 3, 5], 1, 'ponte', [2, 4, 5]], [[3, 5, 4], 1, 'pontealto', [5, 1, 3]]][v - 1], at = spots(3, 3), two = [0, 1, 0, 1, 1][v - 1], u = 34;
      const T3 = (N, big, i) => { const r = big ? Math.max(...N) : Math.min(...N); return { say: big ? 'Quale torre è la più alta?' : 'Quale torre è la più bassa?', key: `la torre di ${r} ${r === 1 ? 'blocco' : 'blocchi'}`, fact: { t: 'torre', q: big ? 'max' : 'min', N }, opts: seat(r, mix(N.filter((x) => x !== r)), at[i]).map((n) => dOpt(`torre di ${n}`, n === r, (w, h) => D.torri(D.torre(n), Math.min(u, Math.floor((h - 10) / 5.4)), w, h))) }; };
      const muro = Q[2] === 'ponte' ? 'muro' : 'muroalto';
      return { html: [rows([T3(Q[0], true, 0), { say: 'Sotto quale costruzione passa la macchinina?', key: `sotto ${EDI[Q[2]][0]}`, leadW: 110, lead: () => pic('toys/car', 100), fact: { t: 'ponte' }, opts: (two ? [muro, Q[2]] : [Q[2], muro]).map((k) => dOpt(EDI[k][0], k === Q[2], (w, h) => D.torri(EDI[k][1], 48, w, h - 16))) }, T3(Q[3], false, 2)], { avail: 690 })] };
    }
    if (lv === 2) {
      const L = [['torre2', 'treno', 'ponte'], ['ponte', 'torre5', 'casetta'], ['torre3', 'scala', 'porta'], ['pontealto', 'torre2', 'muro'], ['torre4', 'casetta', 'scala']][v - 1];
      return { html: [rows(L.map((k) => { const m = /^torre(\d)/.exec(k), B = m ? D.torre(Number(m[1])) : EDI[k][1], n = B.length; return { say: 'Quanti blocchi ci sono? Colora un tondo per ogni blocco.', key: `${n} blocchi`, fact: { t: 'blocchi', n }, leadW: 230, lead: (w, h) => D.bpic(B, w, Math.min(h, 190)), tail: () => rings(n, 7, 35, 7) }; }), { avail: 690 })] };
    }
    const k = ['ponte', 'scala', 'porta', 'pontealto', 'casetta'][v - 1];
    say('Guarda la figura e costruisci anche tu. Poi disegna una costruzione tutta tua.'); note(`In alto: ${EDI[k][0]}, ${EDI[k][1].length} blocchi. La costruzione inventata è libera.`);
    return { html: [look(D.bpic(EDI[k][1], 560, 290), 320), draw(W, 356)] };
  },
};

/* ------------------------------------------------------------------ K-152 */
const MOV = { panca: ['Cammino sulla panca.', 'dk:s:pm-banc', 'sulla panca', 'camminare sulla panca'], barra: ['Striscio sotto la barra.', 'dk:s:pm-barre', 'sotto la barra', 'strisciare sotto la barra'], tunnel: ['Passo attraverso il tunnel.', 'dk:s:pm-tunnel', 'attraverso il tunnel', 'passare attraverso il tunnel'], cerchio: ['Salto dentro il cerchio.', 'dk:s:pm-cerceaux', 'dentro il cerchio', 'saltare dentro il cerchio'], birillo: ['Giro intorno al birillo.', 'dk:s:pm-plots', 'intorno al birillo', 'girare intorno al birillo'], oltre: ['Salto oltre la panchetta.', 'dk:s:pm-haie', 'oltre la panchetta', 'saltare oltre la panchetta'], rotolo: ['Rotolo sul materassino.', 'dk:s:pm-tapis', 'sul materassino', 'rotolare sul materassino'] };
const PIEDI = { tappeto: ['È morbido e piatto: ci cammino sopra.', 'around the house/rug', 'sul tappeto', 'il tappeto'], cuscino: ['È morbido e gonfio: il piede affonda.', 'around the house/pillow', 'sul cuscino', 'il cuscino'], sabbia: ['Fa il solletico tra le dita dei piedi.', 'summer/sand', 'nella sabbia', 'la sabbia'], corda: ['È lunga e sottile: metto un piede davanti all’altro.', 'camping/rope', 'sulla corda', 'la corda'], erba: ['È verde e solletica i piedi.', 'dk:g:p-graes', 'sull’erba', 'l’erba'], foglie: ['Quando ci cammino, fanno rumore.', 'dk:g:p-blade', 'sulle foglie', 'le foglie'], acqua: ['È bagnata e fresca.', 'dk:g:p-balje', 'nella bacinella con l’acqua', 'la bacinella con l’acqua'], sasso: ['È duro e liscio.', 'dk:g:p-sten', 'sul sasso', 'il sasso'] };
const PERC = [{ D: MOV, a: ['panca', 'barra', 'cerchio'], x: ['birillo', 'tunnel', 'panca'], b: ['panca', 'barra', 'cerchio', 'birillo'], v: ['panca', 'barra', 'cerchio', 'birillo'] }, { D: PIEDI, a: ['cuscino', 'sabbia', 'corda'], x: ['corda', 'sasso', 'tappeto'], b: ['tappeto', 'cuscino', 'sabbia', 'corda'], v: ['tappeto', 'cuscino', 'corda', 'sabbia'] }, { D: MOV, a: ['tunnel', 'birillo', 'rotolo'], x: ['oltre', 'cerchio', 'tunnel'], b: ['tunnel', 'rotolo', 'birillo', 'oltre'], v: ['rotolo', 'tunnel', 'oltre', 'birillo'] }, { D: PIEDI, a: ['acqua', 'foglie', 'erba'], x: ['foglie', 'erba', 'acqua'], b: ['erba', 'foglie', 'acqua', 'sasso'], v: ['foglie', 'erba', 'sasso', 'acqua'] }, { D: MOV, a: ['oltre', 'cerchio', 'barra'], x: ['barra', 'panca', 'oltre'], b: ['oltre', 'tunnel', 'panca', 'cerchio'], v: ['barra', 'oltre', 'rotolo', 'cerchio'] }];
const sc = (q, w, h) => (/^dk:s:/.test(q[1]) ? scena(q[1].slice(3), Math.min(w, h * 1.33), Math.min(h, w * 0.75)) : pic(q[1], Math.min(w, h)));
PAGES['K-152'] = {
  mode: 'percorso', title: 'Il percorso motorio: sopra, sotto, attraverso',
  how: {
    1: 'Prima si fa con il corpo: prepariamo il percorso e diciamo ad alta voce che cosa stiamo facendo. Poi leggiamo una frase per riga. Il bambino guarda le due figure, cerchia quella giusta e la prova con il corpo.',
    2: 'Ritagliamo le quattro carte. Il bambino le mette in fila sui posti con uno, due, tre e quattro punti, come vuole lui. Poi costruiamo il percorso proprio così e lo facciamo. Ogni ordine è giusto.',
    3: 'Il bambino segue la strada con il dito e poi con un colore, e racconta che cosa fa in ogni punto. In basso disegna un percorso inventato da lui.',
  },
  talk: { 1: 'Che cosa ti è piaciuto di più? Che cosa era difficile?', 2: 'Perché hai cominciato da lì?', 3: 'Come può fare il percorso chi non vuole salire o saltare?' },
  fn(lv) {
    const t = th(PERC), F = t.D === PIEDI, at = spots(3, 2);
    const extra = { need: F ? 'Un tappeto, un cuscino, una corda, sabbia in una cassetta, foglie, erba o una bacinella con due dita d’acqua: scegliamo quello che abbiamo. Una matita colorata.' : `Una panca bassa, un tunnel o un tavolo, cerchi, birilli, un materassino. ${lv === 2 ? 'Forbici per l’adulto.' : 'Matite colorate.'}`, know: (F ? 'Prima controlliamo il pavimento e il prato: niente vetri, niente sassi appuntiti, niente insetti. Accanto alla bacinella resta sempre un adulto, e dopo la svuotiamo. Chi non vuole togliere le calze le tiene. ' : 'Un bambino alla volta su ogni attrezzo, un materassino sotto la panca e un adulto nel punto più alto. ') + (F ? 'Per ogni punto c’è anche una strada più facile: accanto alla corda, con le calze, per mano a un amico.' : 'Per ogni punto c’è anche una strada più facile: accanto alla panca, intorno al tunnel, un passo invece di un salto.') };
    if (lv === 1) return { ...extra, html: [rows(t.a.map((k, i) => ({ say: `${t.D[k][0]} Dove sono?`.replace('È morbido', 'È morbido'), key: t.D[k][3], fact: { t: 'mov', k }, opts: seat(k, [t.x[i]], at[i]).map((q) => dOpt(t.D[q][3], q === k, (w, h) => sc(t.D[q], w, h))) })), { avail: 690 })] };
    if (lv === 2) { say('Come lo vuoi, il tuo percorso? Metti le carte in fila.'); note('Ogni ordine è giusto.'); return { ...extra, html: [cards(t.b.map((k) => [t.D[k][3], (w, h) => sc(t.D[k], w, h)]), { open: true })] }; }
    say(`Il percorso va così: ${list(t.v.map((k) => t.D[k][2]))}. Seguilo con un colore. Poi disegna un percorso tuo.`); note('Il percorso disegnato è libero.');
    return { ...extra, html: [D.strada((e) => pic('dk:x:rennen', e), (e) => A.vlag(e - 14), t.v.map((k) => (w, h) => sc(t.D[k], w, h)), 400, V()), draw(W, 290)] };
  },
};

/* ------------------------------------------------------------------ K-796 */
const RIC = [
  { n: 'il pane', s: [['farina nella ciotola', 'dk:g:p-melskaal'], ['impastare', 'dk:g:p-aelte#6'], ['i panini nella teglia', 'dk:g:p-plade#b'], ['i panini sono pronti', 'dk:g:p-fad#b.5']], i: [['farina', 'dk:g:p-melskaal'], ['acqua', 'kitchen tools/pitcher']], c: [['Quanti bicchieri di farina?', 'im:farina', 3, 'bicchieri di farina', 'bicchiere di farina'], ['Quanti bicchieri d’acqua?', 'im:acqua', 1, 'bicchieri d’acqua', 'bicchiere d’acqua']], vig: 'Nella farina c’è il glutine: prima chiediamo alle famiglie. L’impasto crudo non si assaggia. Il forno lo usa solo l’adulto.', k: 'Per l’impasto servono anche un pizzico di sale e un cucchiaino di lievito. L’impasto riposa sotto un panno finché è cresciuto.' },
  { n: 'la macedonia', s: [['lavare la frutta', 'dk:a:fip_pese_hedelmat'], ['l’adulto taglia la frutta', 'dk:g:p-skaer#paere'], ['mescolare', 'dk:a:fip_sekoita'], ['dividere nelle ciotoline', 'dk:a:fip_annokset']], i: [['una banana', 'fruits/banana'], ['una pera', 'fruits/pear']], c: [['Quante pere?', 'fruits/pear', 2, 'pere', 'pera'], ['Quante arance?', 'fruits/orange', 4, 'arance', 'arancia']], vig: 'Il coltello lo usa solo l’adulto. L’uva si taglia sempre in quattro parti per il lungo. Prima chiediamo alle famiglie se ci sono allergie.', k: 'Con il succo di un’arancia la frutta resta chiara e la macedonia è più buona.' },
  { n: 'la purea di mele', s: [['l’adulto taglia le mele', 'dk:g:p-skaer#aeble'], ['cuocere le mele', 'dk:a:m_koka'], ['schiacciare le mele', 'dk:a:m_mosa'], ['assaggiare', 'dk:a:m_smaka']], i: [['una mela', 'fruits/apple'], ['una pentola', 'kitchen tools/pot']], c: [['Quante mele?', 'fruits/apple', 5, 'mele', 'mela'], ['Quanti bicchieri d’acqua?', 'im:acqua', 1, 'bicchieri d’acqua', 'bicchiere d’acqua']], vig: 'Coltello e fornello sono solo dell’adulto. La purea si assaggia quando è fredda. Prima chiediamo alle famiglie se ci sono allergie.', k: 'Le mele crude sono dure; quando cuociono diventano morbide. Facciamole toccare prima e dopo.' },
  { n: 'lo yogurt con le fragole', s: [['lavare le fragole', 'dk:a:fip_rahka1'], ['le fragole nella ciotola', 'dk:g:p-baerskaal'], ['mescolare con lo yogurt', 'dk:a:fip_rahka3'], ['versare nei bicchieri', 'dk:a:fip_rahka4']], i: [['una fragola', 'fruits/strawberry'], ['lo yogurt', 'breakfast/yoghurt']], c: [['Quante fragole?', 'fruits/strawberry', 4, 'fragole', 'fragola'], ['Quanti vasetti di yogurt?', 'breakfast/yoghurt', 2, 'vasetti di yogurt', 'vasetto di yogurt']], vig: 'Latte e fragole possono dare allergia: prima chiediamo alle famiglie. Le fragole grandi si tagliano a pezzetti.', k: 'Lo yogurt bianco diventa rosa a poco a poco: è bello guardarlo mentre si mescola.' },
  { n: 'i biscotti', s: [['farina nella ciotola', 'dk:g:p-melskaal'], ['la palla di pasta', 'dk:g:p-dej'], ['i biscotti nella teglia', 'dk:g:p-plade'], ['i biscotti sono pronti', 'dk:g:p-fad#b.5']], i: [['un uovo', 'im:uovo'], ['il burro', 'dk:x:smor']], c: [['Quante uova?', 'im:uovo', 2, 'uova', 'uovo'], ['Quanti bicchieri di farina?', 'im:farina', 4, 'bicchieri di farina', 'bicchiere di farina']], vig: 'Uova, latte e farina possono dare allergia: prima chiediamo alle famiglie. La pasta cruda non si assaggia. Il forno lo usa solo l’adulto.', k: 'La pasta fredda si lavora meglio: può stare un po’ in frigorifero.' },
];
const NOSERVE = [['una scarpa', 'clothing/shoe'], ['un martello', 'tools/hammer'], ['un libro', 'classroom/book'], ['un berretto', 'winter/hat'], ['una macchinina', 'toys/car'], ['una palla', 'toys/ball'], ['un ombrello', 'accessories/umbrella']];
PAGES['K-796'] = {
  mode: 'ricetta', title: 'La ricetta con i disegni: cuciniamo insieme',
  how: {
    1: 'Prepariamo sul tavolo le cose vere e diciamo i loro nomi. Nelle prime due righe il bambino cerchia quello che serve in cucina. Nell’ultima riga cerchia quello che si fa prima.',
    2: 'Ritagliamo le carte. Il bambino le mette in ordine sui posti con uno, due e tre punti e racconta che cosa si fa. Poi cuciniamo seguendo le carte, una alla volta.',
    3: 'Ritagliamo le quattro carte e le mettiamo in ordine. Poi leggiamo quanto serve: il bambino conta e colora un tondo per ogni cosa. La ricetta si appende in cucina e si segue davvero.',
  },
  talk: { 1: 'Che cosa ti piace cucinare a casa?', 2: 'Che cosa è cambiato mentre cucinavamo?', 3: 'Che profumo senti? È duro o morbido?' },
  fn(lv) {
    const r = th(RIC), v = V(), at = spots(3, 2), extra = { need: lv === 1 ? 'Una matita colorata e gli ingredienti veri.' : 'Forbici per l’adulto, colla e gli ingredienti veri. ' + (lv === 3 ? 'Una matita colorata.' : ''), know: `${r.vig} ${r.k} A 3 anni bastano due figure da mettere in ordine; a 4 anni si contano anche i bicchieri e i pezzi.` };
    if (lv === 1) return { ...extra, html: [rows([...r.i.map((q, i) => ({ say: `Facciamo ${r.n}. Che cosa ci serve?`, key: q[0], fact: { t: 'serve', q: q[0] }, opts: seat(q, [NOSERVE[(v * 2 + i * 3) % 7]], at[i]).map((x) => pOpt(x[1], x[0], x === q, 190)) })), { say: 'Che cosa facciamo prima?', key: r.s[0][0], fact: { t: 'prima' }, opts: seat(r.s[0], [r.s[2]], at[2]).map((x) => dOpt(x[0], x === r.s[0], (w, h) => sc(x, w, h))) }], { avail: 690 })] };
    const C = (n, h) => cards(r.s.slice(0, n).map((q) => [q[0], (w, hh) => (/skaer|aelte/.test(q[1]) ? scena(q[1].slice(3), Math.min(w, hh * 1.33), hh) : pic(q[1], Math.min(w, hh)))]), { h });
    if (lv === 2) { say(`Così facciamo ${r.n}. Che cosa viene prima? E poi? E alla fine?`); return { ...extra, html: [C(3, 690)] }; }
    say(`Così facciamo ${r.n}. Metti le carte in ordine.`); const top = C(4, 430);
    return { ...extra, html: [top, rows(r.c.map((q) => ({ say: q[0] + ' Colora un tondo per ognuno.'.replace('ognuno', q[3] === 'uova' ? 'ogni uovo' : /pere|arance|mele|fragole/.test(q[3]) ? 'ognuna' : 'ognuno'), key: `${q[2]} ${q[q[2] === 1 ? 4 : 3]}`, fact: { t: 'conta', n: q[2] }, leadW: 296, lead: () => flex(range(q[2], () => pic(q[1], 54)), 5), tail: () => rings(q[2], 5, 42, 9) })), { avail: 250 })] };
  },
};

/* ------------------------------------------------------------------ K-100 */
const GI = { palla: ['una palla', 'toys/ball'], corda: ['una corda', 'dk:k:hyppynaru'], scatola: ['una scatola di cartone', 'dk:o:cartonboite'], cerchio: ['un cerchio', 'dk:g:p-hula'], blocchi: ['dei blocchi', 'toys/blocks'], tappeto: ['un tappeto', 'around the house/rug'], cesto: ['un cesto', 'around the house/laundry_basket'], birillo: ['un birillo', 'dk:g:p-kegle'], berretto: ['un berretto', 'winter/hat'], torcia: ['una torcia', 'camping/flashlight'], sasso: ['un sasso grande', 'dk:g:p-sten'], amici: ['tre amici', 'dk:g:p-venner'], secchiello: ['un secchiello', 'toys/bucket'], cuscino: ['un cuscino', 'around the house/pillow'], orsetto: ['un orsetto', 'toys/teddy_bear'], mela: ['una mela', 'fruits/apple'] };
const INV = [{ a: ['scatola', 'tappeto', 'palla', 'berretto'], b: ['scatola', 'corda', 'berretto', 'blocchi'], c: ['amici', 'scatola', 'palla'], n: 'la tana nella scatola', leg: 'mettiamo una grande scatola in mezzo alla stanza e aspettiamo. Che cosa diventa? Una tana, una barca, una casa?' }, { a: ['palla', 'cerchio'], b: ['palla', 'cesto', 'cerchio', 'birillo'], c: ['amici', 'cesto', 'palla'], n: 'la palla nel cesto', leg: 'una palla e un cesto: ognuno prova a lanciare come vuole, da vicino o da lontano.' }, { a: ['cesto', 'mela', 'orsetto', 'scatola'], b: ['cesto', 'mela', 'orsetto', 'cuscino'], c: ['amici', 'cesto', 'mela'], n: 'la bottega degli orsetti', leg: 'apriamo una bottega con quello che c’è. Chi vende? Chi compra? Che cosa si dà in cambio?' }, { a: ['birillo', 'corda', 'cerchio', 'sasso'], b: ['sasso', 'corda', 'birillo', 'secchiello'], c: ['amici', 'birillo', 'corda'], n: 'il giro dei birilli', leg: 'usciamo in cortile e scegliamo tre cose. Che gioco si può fare?' }, { a: ['torcia', 'tappeto', 'cuscino', 'orsetto'], b: ['torcia', 'tappeto', 'cuscino', 'scatola'], c: ['amici', 'tappeto', 'torcia'], n: 'gli orsetti nella notte', leg: 'facciamo un po’ di buio e accendiamo una torcia. Dove si nascondono gli orsetti?' }];
PAGES['K-100'] = {
  mode: 'invento-gioco', title: 'Inventiamo un gioco: io scelgo, noi giochiamo',
  how: {
    1: 'Guardiamo le cose e ne diciamo il nome. Il bambino colora il tondo sotto quello con cui vuole giocare. Ogni scelta è giusta. Poi prendiamo le cose vere e giochiamo.',
    2: 'Il bambino colora due tondi e inventa un gioco con le due cose. Lo disegna in basso. L’adulto chiede: chi gioca? che cosa si può fare? E scrive le regole sul retro.',
    3: 'Ritagliamo le carte. Il bambino le mette in fila e spiega il gioco: chi c’è, che cosa si usa prima, che cosa si usa dopo. In basso disegna come finisce il gioco. Poi giochiamo proprio come dice lui.',
  },
  need: { 1: 'Le cose della pagina, o altre che abbiamo in sezione, e una matita colorata.', 2: 'Le cose della pagina e matite colorate.', 3: 'Forbici per l’adulto e matite colorate.' },
  fn(lv) {
    const t = th(INV), S = (k) => [GI[k][0], (p) => pic(GI[k][1], p)];
    const extra = { say: { 1: 'Con che cosa vuoi giocare?', 2: 'Scegli due cose. Che gioco si può fare? Disegnalo.', 3: 'Come si comincia? E poi? Come si finisce?' }[lv], key: 'Ogni scelta e ogni ordine sono giusti.', talk: `Prima del foglio: ${t.leg} Dopo: come si chiama il nostro gioco? Forse «${t.n}». Che cosa non si può fare?`, know: 'A 3 anni ognuno gioca accanto all’altro con le stesse cose. A 4 anni ci si mette d’accordo su una regola e la si cambia, se non funziona. ' + (/corda/.test([...t.a, ...t.b, ...t.c].join()) ? 'La corda non si mette mai intorno al collo o alla vita e dopo si ripone. ' : '') + (/torcia/.test([...t.a].join()) ? 'La torcia ha il vano delle pile chiuso con la vite.' : '') };
    if (lv === 1) return { ...extra, html: [scegli(t.a.map(S), { cols: 2, max: t.a.length > 2 ? 230 : 290 })] };
    if (lv === 2) return { ...extra, html: [scegli(t.b.map(S), { cols: 4, h: 220 }), draw(W, 456)] };
    return { ...extra, html: [cards(t.c.map((k) => [GI[k][0], (w, h) => pic(GI[k][1], Math.min(w, h))]), { open: true, h: 440 }), draw(W, 236)] };
  },
};

/* ------------------------------------------------------------------ K-986 */
const FE = [{ a: ['rg', 'bv'], b: ['rrb', 'gv'], c: 'rgb' }, { a: ['bg', 'ra'], b: ['bg', 'vvr'], c: 'vag' }, { a: ['vr', 'gl'], b: ['aab', 'rv'], c: 'rrg' }, { a: ['lg', 'br'], b: ['lg', 'bbg'], c: 'bga' }, { a: ['ab', 'vg'], b: ['ggr', 'bl'], c: 'lva' }];
const dire = (s) => s.map((c) => D.COL[c][1]).join(', '), girano = (u, n, da = 0) => range(n, (i) => u[(i + da) % u.length]);
PAGES['K-986'] = {
  mode: 'festone', title: 'Il festone di carnevale: che colore viene adesso?',
  how: {
    1: 'Prima si gioca: infiliamo dischi di carta su un filo e diciamo i colori a tempo. Poi indichiamo le lanterne una alla volta e ci fermiamo alla lanterna bianca. Che colore viene adesso? Il bambino cerchia la lanterna giusta.',
    2: 'Diciamo i colori ad alta voce, da sinistra a destra. Il bambino colora le lanterne bianche, così il festone continua. In ogni fila il ritmo può essere diverso.',
    3: 'In questi festoni si ripetono tre lanterne. Le diciamo a tempo prima di colorare. In basso il bambino inventa il suo festone: due o tre colori che tornano sempre.',
  },
  need: { 1: 'Una matita. Per il gioco: dischi di carta di due colori e uno spago.', 2: 'Matite colorate.', 3: 'Matite colorate.' },
  talk: { 1: 'Come facevi a sapere che colore veniva?', 2: 'Possiamo battere le mani e i piedi nello stesso ordine?', 3: 'Qual è il pezzetto che ritorna sempre?' },
  know: 'A 3 anni il ritmo ha due colori che si alternano. A 4 anni si può ripetere un colore: due rosse e una blu. Va bene anche chi colora dopo averlo sentito dire.',
  fn(lv) {
    const t = th(FE), at = spots(2, 2);
    if (lv === 1) return { html: [rows(t.a.map((u, i) => { const s = girano(u, 5), r = s[4], w = u[1]; return { say: `${up(dire(s.slice(0, 4)))} … Che colore viene adesso?`, key: D.COL[r][1], fact: { t: 'ritmo', u, s: s.slice(0, 4).join('') }, tail: (w0, h) => colm([D.festone([...s.slice(0, 4), null], 570, 98), `<div data-im-item="q" data-im-need="1" style="display:flex;gap:30px">${seat(r, [w], at[i]).map((c) => `<div class="im-o" data-im-opt="${D.COL[c][1]}" data-im-right="${c === r ? 1 : 0}" style="width:170px;height:${h - 150}px">${D.lanterna(c, 118)}</div>`).join('')}</div>`], 20) }; }), { avail: 690 })] };
    if (lv === 2) return { html: [rows(t.b.map((u, i) => { const n = u.length === 3 ? 6 : 7, g = u.length === 3 ? 4 : 4, s = girano(u, n); return { say: `${up(dire(s.slice(0, g + (u.length === 3 ? 1 : 0))))} … Continua tu.`, key: `poi ${dire(s.slice(u.length === 3 ? 5 : 4))}`, fact: { t: 'ritmo', u }, tail: () => D.festone(s.map((c, j) => (j < (u.length === 3 ? 5 : 4) ? c : null)), 580, Math.floor(560 / n) - 6) }; }).concat([0].map(() => { const u = t.b.find((x) => x.length === 2), s = girano(u.split('').reverse().join(''), 7); return { say: `${up(dire(s.slice(0, 4)))} … Continua tu.`, key: `poi ${dire(s.slice(4))}`, fact: { t: 'ritmo', u }, tail: () => D.festone(s.map((c, j) => (j < 4 ? c : null)), 580, 74) }; })), { avail: 690 })] };
    const r = rows([0, 1].map((i) => { const s = girano(t.c, 8, i), g = 5 + i; return { say: `${up(dire(s.slice(0, g)))} … Continua tu.`, key: `poi ${dire(s.slice(g))}`, fact: { t: 'ritmo', u: t.c }, tail: () => D.festone(s.map((c, j) => (j < g ? c : null)), 580, 66) }; }), { avail: 400 });
    say('Adesso inventa il tuo festone.'); note('Il festone inventato è giusto quando lo stesso pezzo torna almeno due volte.');
    return { html: [r, `<div data-im-own="1" class="im-draw" style="width:${W}px;height:276px;align-items:center">${D.festone(range(6, () => null), 640, 100)}</div>`] };
  },
};

/* ------------------------------------------------------------------ K-781 */
const FESTA = [{ k: ['un piatto', 'piatti', 'piatto', 'kitchen tools/plate'], a: [4, 3], b: [[3, 3], [4, 3], [2, 4]], c: [[4, 3], [3, 1], [5, 3]] }, { k: ['un bicchiere', 'bicchieri', 'bicchiere', 'kitchen tools/glass'], a: [3, 2], b: [[4, 3], [3, 3], [5, 4]], c: [[6, 4], [5, 4], [3, 1]] }, { k: ['una tazza', 'tazze', 'tazza', 'kitchen tools/mug'], a: [4, 2], b: [[4, 4], [5, 3], [3, 4]], c: [[4, 1], [6, 5], [4, 2]] }, { k: ['un panino', 'panini', 'panino', 'bakery/bun'], a: [5, 4], b: [[4, 2], [2, 2], [5, 5]], c: [[5, 2], [4, 3], [6, 4]] }, { k: ['un cucchiaio', 'cucchiai', 'cucchiaio', 'kitchen tools/spoon'], a: [4, 1], b: [[5, 5], [3, 4], [4, 2]], c: [[6, 3], [4, 3], [5, 3]] }];
const BEAR = 'toys/teddy_bear';
PAGES['K-781'] = {
  mode: 'festa-orsetti', title: 'Apparecchiamo per la festa: ce n’è per tutti?',
  how: {
    1: 'Prima si gioca: apparecchiamo per gli orsetti con qualcosa in meno sul vassoio. Chi si accorge che manca? Poi guardiamo la pagina: il bambino cerca gli orsetti che non hanno niente e disegna quello che manca nel riquadro vuoto.',
    2: 'Il bambino unisce con il dito un orsetto e una cosa, a due a due. Se ce n’è per tutti, cerchia il pollice in su; se manca qualcosa, cerchia il pollice in giù. Può anche avanzare qualcosa.',
    3: 'Il bambino cerca gli orsetti che sotto non hanno niente e colora un tondo per ognuno. Poi apparecchiamo davvero e andiamo a prendere quello che manca.',
  },
  need: { 1: 'Matite colorate. Per il gioco: orsetti o altri pupazzi, piatti e bicchieri.', 2: 'Una matita colorata.', 3: 'Una matita colorata.' },
  talk: { 1: 'Come ti sei accorto che mancava qualcosa?', 2: 'Che cosa facciamo se non ce n’è per tutti?', 3: 'Quanti ne andiamo a prendere?' },
  know: 'Dare una cosa a ciascuno è il primo passo verso il numero: non serve ancora saper contare. A 3 anni si distribuisce, uno a te, uno a me; a 4 anni si dice quanti ne mancano e si vanno a prendere tutti insieme.',
  fn(lv) {
    const t = th(FESTA), v = V(), [u, pl, s1, p] = t.k;
    if (lv === 1) {
      const [n, m] = t.a, c = n === 4 ? 2 : 3, r = Math.ceil(n / c), w = Math.floor((W - (c - 1) * 12) / c), h = Math.floor((690 - (r - 1) * 12) / r), full = new Set(range(n, (i) => (i * (n === 3 ? 2 : 3) + v) % n).slice(0, m)), a = Math.min(w - 40, Math.floor(h * 0.5));
      say(`Ogni orsetto ha ${u}? Disegna quello che manca.`); note(`${n} orsetti, ${m} ${m === 1 ? s1 : pl}: ne ${n - m === 1 ? 'manca 1' : `mancano ${n - m}`}`);
      return { html: [`<div data-im-task="1" data-im-fact='{"t":"nok","n":${n},"m":${m}}' style="display:flex;flex-wrap:wrap;gap:12px;justify-content:center;width:${W}px">${range(n, (i) => `<div class="im-o" data-im-posto="${full.has(i) ? 1 : 0}" style="width:${w}px;height:${h}px;flex-direction:column;gap:8px">${pic(BEAR, a)}${full.has(i) ? `<div style="height:${h - a - 30}px;display:flex;align-items:center">${pic(p, Math.min(h - a - 34, 130))}</div>` : draw(Math.min(w - 26, h - a), h - a - 34)}</div>`).join('')}</div>`] };
    }
    const two = (a, b, w, h) => { const px = Math.min(Math.floor((h - 8) / 2), Math.floor(w / Math.max(a, b)) - 7); return `<div data-im-fila="${a},${b}" style="display:flex;flex-direction:column;gap:8px;line-height:0;width:${w}px">${[[BEAR, a], [p, b]].map(([q, n]) => `<div style="display:flex;gap:7px">${range(n, () => pic(q, px)).join('')}</div>`).join('')}</div>`; };
    if (lv === 2) return { html: [rows(t.b.map(([a, b]) => ({ say: `C’è ${u} per ogni orsetto?`, key: `${b >= a ? 'sì, pollice in su' : 'no, pollice in giù'} (${a} orsetti, ${b} ${b === 1 ? s1 : pl})`, fact: { t: 'basta', a, b }, leadW: 390, lead: (w, h) => two(a, b, w - 10, h - 10), opts: thumbs(b >= a) })), { avail: 690 })] };
    return { html: [rows(t.c.map(([a, b]) => ({ say: `Quanti orsetti sono senza ${s1}? Colora un tondo per ognuno.`, key: `${a - b} (${a} orsetti, ${b} ${b === 1 ? s1 : pl})`, fact: { t: 'manca', n: a - b, a, b }, leadW: 370, lead: (w, h) => two(a, b, w - 6, h - 10), tail: () => rings(a - b, 4, 44, 9) })), { avail: 690 })] };
  },
};
module.exports = { PAGES };
