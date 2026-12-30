/**
 * _it-lit-k-officina.js: the catalogue pages of five types that also exist as live makers (batch it-lit-k). The maker page stays as it
 * is (a theme, overrides or slots); the plain call in Italian is ours, put on by officina() in it.lit-k.js.
 */
'use strict';
const K = require('./_it-lit-k-kit.js');
const { NA, D, SV, W, T } = K;
const { scegli, fisso, disegni } = require('./_it-lit-k-parti.js');
const { p, P, SILL } = D;
const LETTER = require('../../../data/tracing/letter-strokes.js');
const S = {};
const n5 = (e) => (SV.noOf(e.ctx) - 1) % 5, cap = (s) => s[0].toUpperCase() + s.slice(1);

/* ================================================================ K-523 il mio nome, STAMPATO MAIUSCOLO tra due righe */
/** the strokes of a text in capitals; the I is one stroke */
const tratti = (text, x, yB, k, dash) => LETTER.textGlyphs(text).items.map((it) => (it.ch === 'I' && it.strokes.length === 3 ? [it.strokes[1]] : it.strokes).map((s) => `<path d="${s.d}" transform="translate(${(x + it.x * k).toFixed(2)} ${(yB - 84 * k).toFixed(2)}) scale(${k.toFixed(4)})" fill="none" stroke="${dash ? '#6E675C' : T.ink}" stroke-width="${((dash ? 2.6 : 4) / k).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${(0.2 / k).toFixed(2)} ${(6 / k).toFixed(2)}"` : ''}/>`).join('')).join('');
const larga = (text) => { const g = LETTER.textGlyphs(text).items, u = g[g.length - 1]; return u.x + (u.ink ? u.ink.x1 : 60); };
/** one writing line for capitals: a rule above, a rule below, nothing between */
const rigo = (h, { testo = '', dash = false, w = W, label = '' } = {}) => { const top = 14, base = h - 12, k = Math.min((base - top) / 84, (w - 24) / (testo ? larga(testo) : 1)); return `<div data-itk-rigo="${testo}" ${testo ? '' : 'data-vk-draw="1"'} data-dk-box style="position:relative;line-height:0;width:${w}px;height:${h}px;flex-shrink:0">${label ? K.small(label, 'position:absolute;right:4px;top:18px;font-size:16px') : ''}${NA.svg(w, h, `0 0 ${w} ${h}`, `<path d="M2,${top} H${w - 2}" stroke="#A9A092" stroke-width="1.6" stroke-dasharray="7 6"/><path d="M2,${base} H${w - 2}" stroke="#5A544B" stroke-width="2.4"/>${testo ? tratti(testo, 12, base, k, dash) : ''}`)}</div>`; };
const BIMBI = [['Sofia', 'SOFIA'], ['Omar', 'OMAR'], ['Giulia', 'GIULIA'], ['Aisha', 'AISHA'], ['Leonardo', 'LEONARDO']];
const esempio = fisso(150, (e) => { const [n, N] = BIMBI[n5(e)]; return `<div class="vk-row" data-itk-esempio="${N}" style="width:${W}px;height:150px;flex-shrink:0;display:flex;align-items:center;gap:16px"><div data-svk-panel="1" style="line-height:0;flex-shrink:0">${NA.HODE(n, 124)}</div><div style="display:flex;flex-direction:column;gap:4px">${rigo(72, { testo: N, w: W - 150 })}${rigo(72, { testo: N, dash: true, w: W - 150 })}</div></div>`; });
const righi = (n, h, etichette = []) => fisso(n * h, () => `<div style="width:${W}px;height:${n * h}px;flex-shrink:0">${Array.from({ length: n }, (_, i) => rigo(h, { label: etichette[i] || '' })).join('')}</div>`);
const GRANDE = 'Il bambino della figura fa vedere come si fa. Sulla riga «Modello» scrivete il nome del bambino in stampato maiuscolo; sulla riga «A puntini» scrivetelo di nuovo a puntini.';
S['K-523'] = {
  mode: 'scrivonome', title: 'Scrivo il mio nome in stampato maiuscolo', full: 'Il bambino guarda il suo nome in stampato maiuscolo, lo ripassa sui puntini e poi lo scrive da solo su righe larghe. Il modello lo scrive l’insegnante: la scheda va bene per ogni nome.', short: 'Ripassare e scrivere il proprio nome in maiuscolo',
  scopo: 'Scrivere il proprio nome per dire «questo è mio».', sapere: 'Scrivete il nome come lo scrive la famiglia, con accenti e apostrofi. Lettere storte, grandi o girate sono normali a cinque anni. Bastano pochi minuti, meglio se servono davvero: per firmare un disegno.',
  l: [
    { i: 'Guarda il tuo nome. Ripassalo sui puntini e poi scrivilo da solo.', zo: GRANDE + ' Il bambino ripassa i puntini e poi scrive da solo.', risposta: 'La grandezza e la forma delle lettere possono cambiare. Conta che ci siano tutte e nello stesso ordine.', dopo: 'Scrivete il nome con il dito nella farina, nella sabbia, sul vetro appannato.', d: [esempio, righi(4, 128, ['Modello', 'A puntini', 'Io', 'Io'])] },
    { i: 'Scrivi il tuo nome tre volte. Cerchia quello che ti piace di più.', zo: GRANDE + ' Il bambino ripassa, scrive tre volte da solo e cerchia il nome che gli piace di più.', risposta: 'Sceglie il bambino. Chiedetegli perché ha scelto proprio quello.', dopo: 'Firmate i disegni della settimana con il nome.', d: [esempio, righi(5, 102, ['Modello', 'A puntini', 'Io', 'Io', 'Io'])] },
    { i: 'Scrivi il tuo nome e poi quello di un amico. Disegnatevi.', t: 'Scrivo il mio nome e quello di un amico', zo: 'I bambini lavorano a coppie, ognuno con il suo cartellino. Il bambino scrive il suo nome senza modello, poi copia dal cartellino il nome dell’amico. Alla fine disegna tutti e due.', risposta: 'I nomi sono giusti se hanno le stesse lettere dei cartellini.', dopo: 'C’è una lettera che sta in tutti e due i nomi?', d: [fisso(110, (e) => { const [a, b] = [BIMBI[n5(e)], BIMBI[(n5(e) + 1) % 5]]; return `<div class="vk-row" style="width:${W}px;height:110px;flex-shrink:0;display:flex;align-items:center;justify-content:space-between">${[a, b].map(([n, N]) => `<div data-itk-esempio="${N}" style="display:flex;align-items:center;gap:8px"><div data-svk-panel="1" style="line-height:0;flex-shrink:0">${NA.HODE(n, 96)}</div>${rigo(66, { testo: N, w: 226 })}</div>`).join('')}</div>`; }), righi(3, 104, ['Io', 'Il mio amico', 'Il mio amico']), disegni(['Io', 'Il mio amico'], 244)] },
  ],
};

/* ================================================================ le rime */
const RIME = Object.fromEntries('cane-pane gatto-piatto mela-candela rana-banana leone-limone stella-padella nave-chiave mano-divano gallo-cavallo torta-porta fiore-cuore dente-serpente palla-farfalla anello-cappello patata-fata bottiglia-conchiglia'.split(' ').map((q) => { const [a, b] = q.split('-'); return [a, [a, b]]; }));
/** eight pairs a copy; pairs that nearly rhyme with each other never meet on one sheet */
const MAZZI = ['cane mela leone stella nave torta fiore gallo', 'rana gatto dente palla anello bottiglia leone nave', 'mano patata mela torta fiore gallo stella bottiglia', 'cane gatto dente palla anello nave leone mela', 'rana gallo stella patata bottiglia torta dente gatto'].map((s) => s.split(' ').map((a) => RIME[a]));
const carte = (n, cols, add) => { const rows = Math.ceil(2 * n / cols), h = Math.floor(684 / rows); return { h: rows * h, make: (e) => {
  const g = MAZZI[(n5(e) + add) % 5].slice(0, n); let ws, t = 0; do { ws = e.rng.shuffle(g.flat()); } while (t++ < 200 && ws.some((w, i) => g.some((q) => q.includes(w) && ((i % cols && q.includes(ws[i - 1])) || (i >= cols && q.includes(ws[i - cols]))))));
  return { html: `<div data-itk-carte="${n}" style="width:${W}px;height:${rows * h}px;flex-shrink:0;display:grid;grid-template-columns:repeat(${cols},1fr);grid-auto-rows:${h}px">${ws.map((w) => `<div data-dk-box data-vk-w="${w}" data-itk-carta="${w}" style="box-sizing:border-box;border:1.8px dashed #8A8276;display:flex;align-items:center;justify-content:center;background:#FFFFFF">${K.pic(P(w), Math.min(h - 26, Math.floor(W / cols) - 26))}</div>`).join('')}</div>`, say: [], key: g.map(([a, b]) => `${cap(a)} – ${b}`).join('\n'), namen: cap(ws.join(', ')) + '.', ord: ws }; } }; };
const FORBICI = ' Per le forbici, aiutate chi ne ha bisogno.';
S['K-537'] = {
  mode: 'memory', title: 'Memory delle rime: gioco a coppie', full: 'I bambini ritagliano le carte, dicono i nomi delle figure e cercano le coppie in rima: gatto e piatto, rana e banana. Prima con le carte scoperte, poi coperte come in un vero memory.', short: 'Trovare le coppie di figure che fanno rima',
  scopo: 'Sentire quando due parole finiscono allo stesso modo.', sapere: 'Due parole fanno rima quando sono uguali dalla vocale dove cade la voce fino alla fine: stella, padella. Se un bambino chiama una figura con un altro nome: «Si può dire. Oggi diciamo…»',
  l: [
    { i: 'Ritaglia le carte. Trova le due figure che fanno rima.', zo: 'Dite insieme i nomi delle figure e ritagliate. Le carte restano scoperte. Il bambino prende una carta, dice la parola a voce alta e cerca quella che fa rima.' + FORBICI, dopo: 'Dite una terza parola in rima, anche inventata.', d: [carte(4, 2, 2)] },
    { i: 'Metti le carte coperte. Girane due: fanno rima? Allora tienile!', zo: 'Dite i nomi e ritagliate. Le carte stanno coperte. Chi gira due carte dice le parole a voce alta e ascolta la fine. Se fanno rima, le tiene; se no, le rimette al loro posto.' + FORBICI, dopo: 'Chi ha vinto dice una parola di una coppia, gli altri dicono la rima.', d: [carte(6, 3, 0)] },
    { i: 'Trova le coppie in rima. Di’ una frase con le due parole.', t: 'Memory delle rime: una frase per ogni coppia', zo: 'Si gioca con le carte coperte. Chi trova una coppia la tiene solo se inventa una frase con tutte e due le parole: «Il gatto è nel piatto.»' + FORBICI, risposta: 'Va bene ogni frase con le due parole, anche buffa.', dopo: 'Disegnate la frase più buffa.', d: [carte(8, 4, 1)] },
  ],
};
/** two that rhyme and the one that does not; the odd word starts with a sound of its own */
const riga3 = (s) => s.split(' ').map((q) => { const w = q.split('-'), x = w[w.length - 1], r = w.slice(0, -1); return { say: null, w, r: p(x), x: r.map((z) => p(z)), must: true, key: `${cap(x)} non fa rima. ${cap(r.slice(0, -1).join(', '))} e ${r[r.length - 1]} fanno rima.` }; });
const INTRUSI = {
  1: riga3('cane-pane-sole stella-padella-mano nave-chiave-topo mela-candela-gatto leone-limone-casa rana-banana-letto gatto-piatto-luna gallo-cavallo-pera torta-porta-nido palla-farfalla-dado'),
  2: riga3('fiore-cuore-naso patata-fata-luna mano-divano-topo dente-serpente-nave anello-cappello-topo bottiglia-conchiglia-mela gatto-piatto-lupo rana-banana-pera torta-porta-mela leone-limone-pesce nave-chiave-sole stella-padella-rana'),
  3: riga3('anello-ombrello-castello-gallo martello-cappello-ombrello-pallone stella-padella-coccinella-farfalla leone-pallone-aquilone-cane rana-banana-campana-luna pulcino-cuscino-pinguino-treno pallone-limone-bottone-sole cuscino-pinguino-cestino-nido castello-martello-coltello-gallo'),
};
const intruso = (lv, n, k) => scegli({ n, k, free: true, picMax: k > 3 ? 116 : 140, bank: INTRUSI[lv].map((q) => ({ ...q, say: `«${q.w.slice().sort((a, b) => a.localeCompare(b, 'it')).join(' – ')}»` })), together: (x, out) => !out.some((o) => o.w.some((z) => x.w.includes(z))) });
S['K-538'] = {
  mode: 'intruso', title: 'Quale non fa rima? Trova l’intruso', full: 'Il bambino dice i nomi delle figure e ascolta come finiscono. Due parole fanno rima, una no: è l’intruso. Alla fine le figure sono quattro e l’intruso suona quasi uguale.', short: 'Trovare la parola che non fa rima con le altre',
  scopo: 'Ascoltare la fine delle parole e accorgersi di quella diversa.', sapere: 'Che due parole comincino allo stesso modo non basta: conta la fine. Dite sempre tutte le parole a voce alta prima di scegliere.',
  l: [
    { i: 'Di’ i nomi delle tre figure. Quale non fa rima? Cerchiala.', zo: 'Dite insieme i nomi delle figure. Poi leggete le parole con calma. Il bambino ascolta la fine e cerchia la figura che non fa rima.', dopo: 'Trovate una terza parola per una delle rime.', d: [intruso(1, 4, 3)] },
    { i: 'Tre figure: due fanno rima. Cerchia l’intruso.', zo: 'Dite i nomi delle figure, poi leggete le parole. In molte righe tutte e tre finiscono con la stessa vocale: il bambino deve ascoltare un pezzo più lungo.', dopo: 'Inventate una riga con un intruso per i compagni.', d: [intruso(2, 5, 3)] },
    { i: 'Quattro figure: tre fanno rima. Cerchia l’intruso.', t: 'Quale non fa rima? Un intruso tra quattro figure', zo: 'Dite i nomi delle quattro figure due volte. L’intruso suona quasi come gli altri. Il bambino spiega perché è l’intruso.', dopo: 'Con le tre parole in rima inventate una filastrocca.', d: [intruso(3, 4, 4)] },
  ],
};

/* ================================================================ K-541 batti le mani */
const SIC = {
  1: 'sole luna mano gatto casa topo palla mela banana matita carota gelato lumaca pulcino'.split(' '),
  2: 'mucca libro letto formica limone patata cavallo farfalla tartaruga elefante pomodoro telefono semaforo castello'.split(' '),
  3: 'bicicletta coccinella pipistrello mongolfiera caramella arcobaleno rinoceronte elicottero pigiama corona trottola porta stella bruco'.split(' '),
};
const cerchi = (n, R = 54) => `<span data-dk-box style="display:block;width:${R}px;height:${R}px;border:2.6px solid ${T.ink};border-radius:50%;background:#FFFFFF;box-sizing:border-box;flex-shrink:0"></span>`.repeat(n);
const batti = (n, max, lv) => ({ n, make: (e) => {
  const got = K.deal(SIC[lv].map((w) => ({ w, a: SILL(w).length })), n, e.ctx, e.tag, (x, out) => out.filter((q) => q.a === x.a).length < Math.ceil(n / 2)), h = Math.floor((e.avail - (n - 1) * 12) / n);
  return { html: `<div style="width:${W}px;height:${e.avail}px;flex-shrink:0;display:flex;flex-direction:column;justify-content:space-between">${got.map(({ w, a }, i) => `<div class="vk-row" data-vk-row="${i + e.first}" data-vk-need="0" data-itk-battiti="${w}:${a}" style="width:${W}px;height:${h}px;flex-shrink:0;display:flex;align-items:center;gap:14px">${SV.num(i + 1 + e.first)}<div style="width:150px;flex-shrink:0;display:flex">${K.leadOf(P(w))(Math.min(120, h - 14))}</div><div style="flex:1 1 0;display:flex;gap:${max > 4 ? 12 : 20}px;justify-content:center">${cerchi(max)}</div><div data-dk-box data-vk-draw="1" style="width:84px;height:${Math.min(84, h - 20)}px;flex:0 0 auto;box-sizing:border-box;background:#FFFFFF;border:2.6px solid ${T.ink};border-radius:12px"></div></div>`).join('')}</div>`, say: [], key: got.map(({ w, a }) => `${cap(SILL(w).join('-'))}: ${K.tel(a)}`), namen: cap(got.map((g) => g.w).join(', ')) + '.', ord: got.map((g) => g.w), rad: n };
} });
const treCaselle = (h) => fisso(h, () => `<div class="vk-row" style="width:${W}px;height:${h}px;flex-shrink:0;display:flex;gap:12px">${[2, 3, 4].map((n) => `<div style="flex:1 1 0;display:flex;flex-direction:column;gap:10px"><div data-itk-tondi="${n}" style="height:44px;display:flex;align-items:center;justify-content:center;gap:8px;flex-shrink:0">${`<span data-dk-box style="display:block;width:30px;height:30px;border-radius:50%;background:#F2784B;border:2.2px solid ${T.ink}"></span>`.repeat(n)}</div><div class="vk-draw" data-dk-box data-vk-draw="1" style="height:${h - 54}px"></div></div>`).join('')}</div>`);
S['K-541'] = {
  mode: 'battiti', title: 'Batti le mani: quante volte?', full: 'Il bambino dice la parola, batte le mani una volta per sillaba, colora un cerchio per ogni battito e prova a scrivere il numero. Alla fine cerca lui parole con due, tre e quattro battiti.', short: 'Battere le sillabe, colorare un cerchio e contare',
  scopo: 'Sentire le sillabe dentro le parole e contarle.', sapere: 'Dite la parola piano ma naturale: gat-to, for-mi-ca. Si può anche saltare o suonare un tamburello. Se il bambino non scrive ancora i numeri, fa delle stanghette.',
  l: [
    { i: 'Batti le mani. Colora un cerchio per ogni battito e scrivi quanti sono.', zo: 'Dite insieme il nome della figura e battete. Il bambino colora tanti cerchi quanti sono i battiti e scrive il numero o fa le stanghette nel riquadro.', dopo: 'Battete i vostri nomi. Chi ne ha di più?', d: [batti(4, 3, 1)] },
    { i: 'Parole corte e lunghe: batti, colora i cerchi e scrivi il numero.', zo: 'Il bambino prova da solo, sottovoce, e poi controllate insieme con le mani. Nel riquadro scrive il numero.', dopo: 'Cercate in sezione una parola con quattro battiti.', d: [batti(5, 4, 2)] },
    { i: 'Batti, colora e scrivi il numero. Disegna cose con 2, 3 e 4 battiti.', t: 'Batti le mani: trovo io le parole', zo: 'Prima due parole da battere. Poi il bambino cerca lui: in ogni riquadro disegna una cosa con tanti battiti quanti sono i tondi in alto.', risposta: 'Per i disegni va bene ogni parola con il numero giusto di battiti. Per esempio: sole, banana, tartaruga.', dopo: 'Mettete i disegni di tutti in tre colonne: due, tre, quattro battiti.', d: [batti(2, 5, 3), treCaselle(400)] },
  ],
};

/* ================================================================ K-535 lo stesso suono */
const SI = { 1: 'sole-sedia mano-mela luna-lumaca foglia-fiore rana-rosa nave-nido pane-pera', 2: 'topo-tavolo pesce-palla dado-dito lupo-libro fungo-farfalla vaso-violino leone-lumaca treno-tamburo', 3: 'pane-pesce mucca-martello letto-lampada nave-nuvola fata-forbici robot-razzo valigia-vaso balena-banana' };
const NO = { 1: 'sole-luna rana-mela foglia-dado mano-topo pera-libro uva-nave tavolo-rosa', 2: 'rana-banana pallone-limone torta-porta stella-padella mano-divano patata-fata palla-farfalla dente-serpente', 3: 'mano-nave foglia-vaso rana-luna topo-dado pera-banana farfalla-valigia nido-mucca dente-tenda' };
const due = (n, lv) => ({ n, make: (e) => {
  const cp = (s) => s.split(' ').map((q) => { const [a, b] = q.split('-'); return { w: q, a, b, say: `${a}, ${b}`, key: `${cap(a)} – ${b}` }; }), pool = [cp(SI[lv]), cp(NO[lv])];
  /* no word twice on a page; over the five copies every pair comes about equally often */
  const { g, c } = K.V5.grp(e.ctx), cinque = K.V5.keep(`due|${e.tag}|${g}`, () => { const seat = K.V5.seats5(n, 2, g, e.tag); for (let t = 0; t < 400; t++) { const r = SV.makeRng(`due|${e.tag}|${g}|${t}`), used = {}, out = seat.map((s) => { const a = []; for (const k of s) { const l = r.shuffle(pool[k].filter((x) => !a.some((y) => [y.x.a, y.x.b].some((z) => z === x.a || z === x.b)))).sort((x, y) => (used[x.w] || 0) - (used[y.w] || 0)); if (!l.length) return null; a.push({ c: k, x: l[0] }); used[l[0].w] = (used[l[0].w] || 0) + 1; } return a; }); if (out.every(Boolean) && Math.max(...Object.values(used)) < 5) return out; } return null; });
  const got = K.scambia(cinque[c], (q) => q.c);
  return { html: SV.table(K.pollice, got.map(({ c, x }) => ({ right: c, w: x.w, lead: K.leadPair(P(x.a), P(x.b)) })), { leadW: 330, avail: e.avail, headH: 112, colPx: 82, first: e.first }), say: got.map(({ x }, i) => `Riga ${i + 1}: ${x.say}`), key: got.map(({ c, x }) => `${x.key}: ${c ? 'no' : 'sì'}`), namen: '', ord: got.map((q) => q.x.w) };
} });
S['K-535'] = {
  mode: 'stessosuono', title: 'Lo stesso suono all’inizio?', full: 'Il bambino dice i nomi di due figure e ascolta come cominciano. Se il primo suono è uguale, colora sotto il pollice in su; se è diverso, sotto il pollice in giù.', short: 'Sentire se due parole cominciano con lo stesso suono',
  scopo: 'Ascoltare il primo suono di due parole e confrontarlo.', sapere: 'Dite il suono, non il nome della lettera: «sss», non «esse». Allungate l’inizio: «sssale, sssapone».',
  l: [
    { i: 'Di’ le due parole. Cominciano con lo stesso suono? Colora sotto sì o no.', zo: 'Dite i nomi delle due figure e allungate il primo suono. Il bambino li ripete. Il pollice in su vuol dire sì, il pollice in giù vuol dire no.', dopo: 'Chi in sezione ha un nome che comincia come il tuo?', d: [due(4, 1)] },
    { i: 'Ascolta solo l’inizio. È lo stesso suono? Colora sotto sì o no.', zo: 'Attenzione: alcune coppie fanno rima, ma cominciano in modo diverso. Conta solo il primo suono.', dopo: 'Dite una coppia che fa rima e una che comincia uguale. Che differenza c’è?', d: [due(5, 2)] },
    { i: 'I suoni si somigliano. È proprio lo stesso? Colora sotto sì o no.', t: 'Lo stesso suono all’inizio? Suoni vicini', zo: 'Alcuni suoni sono vicini: «mmm» e «nnn», «fff» e «vvv». Dite le parole due volte. Per «mmm» e «nnn» aiuta guardare la bocca; per «fff» e «vvv» aiuta una mano sulla gola. Il bambino decide.', dopo: 'Trovate un’altra parola che comincia con «fff» e una con «vvv».', d: [due(6, 3)] },
  ],
};
module.exports = S;
