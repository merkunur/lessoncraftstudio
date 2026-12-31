/** _it-world-k-corpo.js: Italian pages of the unit «Il mio corpo e i cinque sensi» (itk-sci-corpo), 5 anni. The form of an entry stands in _it-world-k-autunno.js. */
'use strict';
const K = require('./_it-world-k-kit.js'), Z = require('./_it-world-k-parti.js');
const { SV, V, FW, cell, kies, tabel, oordeel, orde, alle, lijn, eigen, teken, vrij, wissel, add } = K, { LIST, p } = Z.libro();

/* ---------------------------------------------------------------- K-001 */
const ART = { cou: 'collo', epaule: 'spalla', coude: 'gomito', poignet: 'polso', genou: 'ginocchio', cheville: 'caviglia' };
const TINTE = [['rosso', '#D9534F'], ['blu', '#4A7BD0'], ['giallo', '#F4C542'], ['verde', '#5FAF5B'], ['arancione', '#F08A3C'], ['viola', '#8E6CC5']];
/** the figure with rings at its joints and the pencils beside it: the insegnante says colour and joint */
const punti = (sets, h) => vrij((env) => {
  const v = SV.noOf(env.ctx), set = sets[(v - 1) % sets.length], order = K.makeRng(`itw|punti|${env.tag}|${v}`).shuffle(set.slice()), n = order.length, col = TINTE.slice(0, n).map((_, i, a) => a[(i + v) % n]);
  const strip = order.map((j, i) => cell(FW.obj('crayon', 60, col[i][1]) + `<span class="vk-dot" data-dk-box style="width:40px;height:40px;flex-shrink:0;background:${col[i][1]}"></span>`, 'height:96px;gap:10px;padding:4px', `data-iwk-punto="${j}"`)).join('');
  return { html: `<div style="display:flex;gap:26px;align-items:center;justify-content:center;width:${V}px;height:${h}px"><div style="line-height:0">${FW.corps(set, Math.floor(h * 0.62), h, [0, 1, 2, 4, 1][(v - 1) % 5])}</div><div style="display:grid;grid-template-columns:1fr;gap:12px;width:180px">${strip}</div></div>`, say: order.map((j, i) => `Colore ${col[i][0]}: ${ART[j]}.`), key: [order.map((j, i) => `${ART[j]}: ${col[i][0]}`).join(' · ')], words: order.map((j, i) => ART[j] + ' ' + col[i][0]) };
});
const PT = { spalla: 'la spalla', gomito: 'il gomito', polso: 'il polso', ginocchio: 'il ginocchio', caviglia: 'la caviglia' };
add(Object.fromEntries(Object.entries(PT).flatMap(([k, w]) => [0, 1, 2, 3, 4].map((v) => [`${k}${v}`, [w, `i:punto#${k}${v}`]]))));
const piega = (lead, say, r, x, v) => ({ lead, say, g: lead, r: r + v, x: x.map((q) => q + v) });
const PIEGA = (v) => [piega('s:a-coudeplie', 'La bambina beve. Dove si piega il suo braccio?', 'gomito', ['ginocchio', 'caviglia'], v), piega('s:a-genouleve', 'La bambina alza una gamba. Dove si piega la gamba alzata?', 'ginocchio', ['gomito', 'polso'], v), piega('s:a-accroupi', 'La bambina si accuccia. Dove si piegano le sue gambe?', 'ginocchio', ['spalla', 'gomito'], v), piega('s:a-mainshanches', 'Il bambino mette le mani sui fianchi. Dove si piegano le sue braccia?', 'gomito', ['ginocchio', 'caviglia'], v)];
const PIEGATO = [['piegato', (px) => FW.obj('ico-plie', px)], ['dritto', (px) => FW.obj('ico-tendu', px)]];
p('K-001', 'articolazioni', 'Gomito, ginocchio, polso: dove si piega il mio corpo?',
  ['Guarda la prima figura. Dove si piega il corpo? Cerchia la figura giusta.', 'Tocca prima il punto su di te. Poi colora il suo cerchio nella figura.', 'È piegato o dritto? Cerchia il segno giusto. In basso disegna un bambino seduto.'],
  'Il bambino piega e stende braccia e gambe, trova su di sé e nella figura gomito, ginocchio, polso, spalla e caviglia e impara a dirne il nome.', 'So dove si piega il mio corpo e dico il nome del punto.',
  {
    weten: 'Dove due ossa si incontrano, il corpo può piegarsi: quel punto si chiama articolazione. Si piegano anche le dita, il collo, le anche e la schiena.', letop: 'Non tutti i corpi si piegano allo stesso modo. Ogni bambino fa i movimenti che può fare, e nessuno viene confrontato con gli altri.',
    lv: [
      { zo: 'Fate prima voi il movimento della figura e toccate il punto che si piega. L’anello arancione segna il punto. Il bambino cerca lo stesso punto nelle tre figure e cerchia quella giusta.',
        b: [(env) => kies({ n: 3, h: 690, picMax: 190, leadW: 200, free: true, dubbel: 2, bank: PIEGA([0, 2, 4, 1, 0][Z.gi(env)]) })(env)], praat: 'Prova a camminare senza piegare le ginocchia. Che cosa succede?' },
      { zo: 'Leggete il colore e la parola. Il bambino tocca il punto su di sé, poi lo colora nella figura. Basta un lato; chi vuole colora anche l’altro.',
        b: [punti([['coude', 'genou', 'poignet', 'cheville'], ['epaule', 'coude', 'genou', 'cheville'], ['epaule', 'poignet', 'genou', 'coude'], ['cou', 'coude', 'poignet', 'genou'], ['epaule', 'poignet', 'genou', 'cheville']], 690)], praat: 'Quale punto pieghi quando bevi? E quando ti allacci le scarpe?' },
      { zo: 'Il bambino fa prima la stessa posa. Poi risponde: il primo segno vuol dire piegato, il secondo dritto. In basso disegna un bambino seduto su una sedia e mostra tutti i punti che si piegano.',
        b: [oordeel({ n: 4, h: 470, tekens: PIEGATO, bank: [{ p: 's:a-coudeplie', ok: true, say: 'Beve un bicchiere d’acqua. Il gomito è piegato o dritto?' }, { p: 's:a-brastendus', ok: false, say: 'Apre le braccia come un aereo. I gomiti sono piegati o dritti?' }, { p: 's:a-genouleve', ok: true, say: 'Alza una gamba. Il ginocchio alzato è piegato o dritto?' }, { p: 's:a-coupdepied', ok: false, say: 'Dà un calcio alla palla. Il ginocchio della gamba che calcia è piegato o dritto?' }, { p: 's:a-accroupi', ok: true, say: 'Si accuccia. Le ginocchia sono piegate o dritte?' }, { p: 's:a-brasenlair', ok: false, say: 'Allunga le mani verso il cielo. I gomiti sono piegati o dritti?' }, { p: 's:a-mainshanches', ok: true, say: 'Ha le mani sui fianchi. I gomiti sono piegati o dritti?' }, { p: 's:a-debout', ok: false, say: 'Sta in piedi. Le ginocchia sono piegate o dritte?' }] }), teken({ h: 200 })],
        praat: 'Quanti punti hai piegato per sederti?' },
    ],
  });

/* ---------------------------------------------------------------- K-096 */
const CUORI = { cuore1: ['un cuore: il cuore batte tranquillo', 'i:cuori#1'], cuore2: ['due cuori: il cuore batte un po’ più forte', 'i:cuori#2'], cuore3: ['tre cuori: il cuore batte fortissimo', 'i:cuori#3'] };
add({ ...CUORI, dorme: ['un bambino che dorme', 'a:sover'], leggeLui: ['un bambino che guarda un libro', 'a:lashorna'], sdraiato: ['un bambino sdraiato', 'a:vilar'], corre: ['un bambino che corre', 'w:springa'], salta: ['un bambino che salta la corda', 'a:mRep'], calcio: ['un bambino che gioca a pallone', 'a:fotboll'], balla: ['un bambino che balla', 'a:dansar'], cammina: ['un bambino che cammina', 'k:jalkakaytava'], ascoltaStoria: ['un bambino che ascolta una storia', 'a:saga'], bici: ['un bambino in bicicletta', 'a:cyklar'], arrampica: ['un bambino che si arrampica', 'w:klattra'] });
const chi = (r, x) => ({ say: 'A chi batte più forte il cuore?', g: r, r, x });
const TRE = [['dorme', 'cammina', 'corre'], ['sdraiato', 'cammina', 'salta'], ['leggeLui', 'cammina', 'calcio'], ['ascoltaStoria', 'cammina', 'arrampica'], ['dorme', 'cammina', 'bici']];

p('K-096', 'cuorerespiro', 'Il cuore batte forte: corro, salto e mi riposo',
  ['A chi batte più forte il cuore? Cerchia il bambino.', 'Come batte il cuore? Tira una linea: un cuore tranquillo, due più forte, tre fortissimo.', 'Che cosa aiuta a riposare dopo una corsa? Cerchia tre figure. Poi salta dieci volte e colora i cuori che hai sentito.'],
  'Il bambino mette una mano sul petto, sente il cuore e il respiro prima e dopo una corsa e racconta che cosa è cambiato e che cosa aiuta a riposare.', 'Sento il mio cuore quando corro e quando mi riposo.',
  {
    weten: 'Quando corriamo i muscoli hanno bisogno di più ossigeno. Per questo il cuore batte più in fretta, il respiro è veloce, abbiamo caldo e sudiamo. Dopo qualche minuto di riposo tutto torna tranquillo.', letop: 'Se un bambino ha una malattia del cuore o dei polmoni, o non può correre, scegliete un movimento che va bene per tutti, per esempio con le braccia.',
    lv: [
      { zo: 'State prima in silenzio con una mano sul petto. Poi saltate sul posto e sentite di nuovo. Nella scheda il bambino guarda due bambini in ogni riga e cerchia quello a cui batte più forte il cuore.',
        b: [kies({ n: 3, k: 2, h: 690, picMax: 210, bank: [chi('corre', ['leggeLui', 'dorme']), chi('salta', ['ascoltaStoria', 'sdraiato']), chi('calcio', ['dorme', 'leggeLui']), chi('balla', ['sdraiato', 'ascoltaStoria']), chi('bici', ['ascoltaStoria', 'dorme']), chi('arrampica', ['leggeLui', 'sdraiato'])] })], praat: 'Dove senti battere il cuore, oltre che sul petto?' },
      { zo: 'Fate i tre movimenti: stare tranquilli, camminare, correre o saltare. Ogni volta mettete la mano sul petto. A destra i cuori dicono come batte: uno tranquillo, due un po’ più forte, tre fortissimo. Il bambino tira una linea.',
        b: [wissel(...TRE.map((t) => lijn({ n: 3, h: 690, picMax: 190, noem: true, vast: true, paren: t.map((l, i) => ({ l, r: 'cuore' + (i + 1) })) })))], praat: 'Che cosa fa il respiro quando corri?' },
      { zo: 'Correte sul posto fino a sentire il fiatone. Che cosa fa bene adesso? Il bambino cerchia tre figure. Poi salta dieci volte, mette la mano sul petto e colora uno, due o tre cuori: qui ogni risposta va bene.',
        b: [alle({ need: 3, n: 6, cols: 3, h: 440, picMax: 150, vol: true, say: 'Hai corso tanto. Che cosa ti aiuta a riposare?', ja: [['sedersi su una sedia', 'classroom/chair'], ['bere acqua', 'o:verreeau'], ['respirare piano, con le mani sulla pancia', 'i:respira#2'], ['sdraiarsi', 'a:vilar']], nee: [['mettere il cappotto', 'winter/coat'], ['saltare ancora', 'a:mRep'], ['correre di nuovo', 'w:springa'], ['ballare', 'a:dansar'], ['mettere la sciarpa', 'clothing/scarf']] }), vrij(() => ({ html: `<div style="display:flex;gap:14px;align-items:center;justify-content:center;width:${V}px;height:220px">${K.pic('i:senti#4', 270, 200, K.again)}${[0, 1, 2].map(() => K.svgBox(104, 104, '0 0 100 100', '<path d="M50,84 C4,52 14,12 50,32 C86,12 96,52 50,84 Z" fill="#FFFFFF" stroke="#3A3530" stroke-width="3"/>')).join('')}</div>`, words: ['cuori'] }))],
        key: 'I tre cuori si colorano liberamente.', praat: 'Quanto tempo ci vuole prima che il cuore torni tranquillo?' },
    ],
  });

/* ---------------------------------------------------------------- K-687 */
add({ paneBurro: ['una fetta di pane', 'i:fetta'], coroncina: ['la corona', 'accessories/crown'], cappottoB: ['il cappotto', 'winter/coat'], cerottoB: ['il cerotto', 'i:cerotto'], panca: ['una sedia per sedersi', 'classroom/chair'] });
const SERVE = [['Ha sete. Di che cosa ha bisogno?', 'a:torstig', 'acqua', ['cuscino', 'sciarpa', 'libro']], ['Ha fame. Di che cosa ha bisogno?', 'a:hungrig', 'paneBurro', ['sapone', 'berretto', 'palla']], ['Ha sonno e sbadiglia. Di che cosa ha bisogno?', 'x:moe', 'letto', ['tamburo', 'bicicletta', 'paletta']], ['Ha freddo e trema. Di che cosa ha bisogno?', 'a:fryser', 'cappottoB', ['costume', 'bicchiere', 'secchiello']], ['Ha le mani sporche. Di che cosa ha bisogno?', 'a:smutsiga', 'sapone', ['mela', 'matita', 'casco']]].map(([say, lead, r, x]) => ({ say, lead, r, x }));
p('K-687', 'bisogni', 'Di che cosa ha bisogno il mio corpo?',
  ['Che cosa serve a questo bambino? Cerchialo.', 'Di che cosa ha bisogno il corpo ogni giorno? Cerchia quattro figure.', 'Ascolta: che cosa aiuta? Tira una linea. In basso disegna che cosa fa bene a te.'],
  'Il bambino riconosce quando ha fame, sete, sonno o freddo, dice che cosa serve al suo corpo e lo distingue da quello che gli piace soltanto.', 'Dico di che cosa ha bisogno il mio corpo.',
  {
    letop: 'Non parlate di corpi magri o grassi e non confrontate i bambini. Se un bambino ha spesso fame o sonno, parlatene con calma con la famiglia, non in cerchio.', weten: 'Il corpo ha bisogno di mangiare, bere, dormire, muoversi, stare al caldo e respirare aria pulita. Le caramelle e il tablet possono piacere, ma il corpo ne può fare a meno.',
    lv: [
      { zo: 'Guardate il viso e le mani del bambino della figura. Come sta? Leggete la domanda. Il bambino cerchia la cosa che serve e racconta che cosa succede dopo.', b: [kies({ n: 4, h: 690, picMax: 138, leadW: 180, bank: SERVE })], praat: 'Come ti accorgi che hai sete?' },
      { zo: 'Dite il nome delle figure. Chiedete ogni volta: il corpo ne ha bisogno, o mi piace soltanto? Il bambino cerchia le quattro cose di cui ogni corpo ha bisogno.', b: [alle({ need: 4, n: 9, cols: 3, h: 690, picMax: 150, say: 'Di che cosa ha bisogno ogni corpo, ogni giorno?', ja: ['acqua', 'paneBurro', 'letto', ['muoversi e correre', 'x:rennen']], nee: ['tablet', 'palloncino', 'robot', 'tromba', 'caramella', 'coroncina', 'televisore', 'puzzle'] })], praat: 'Che cosa ti piace, ma puoi farne a meno per un giorno?' },
      { zo: 'Leggete la frase con la voce giusta: assonnata, tremante. Il bambino pensa a che cosa può aiutare e tira una linea. In basso disegna una cosa che fa bene al suo corpo.', b: [lijn({ n: 4, h: 470, picMax: 100, paren: [{ l: ['un bambino assetato', 'a:torstig'], r: 'acqua', say: '«Ho sete.»' }, { l: ['un bambino affamato', 'a:hungrig'], r: 'paneBurro', say: '«Ho fame.»' }, { l: ['un bambino che sbadiglia', 'x:moe'], r: 'letto', say: '«Ho sonno.»' }, { l: ['un bambino che trema', 'a:fryser'], r: 'maglione', say: '«Ho freddo.»' }, { l: ['un bambino con le mani sporche', 'a:smutsiga'], r: 'sapone', say: '«Ho le mani sporche.»' }] }), teken({ h: 200 })], praat: 'A chi lo dici, a scuola, quando hai freddo o hai sete?' },
    ],
  });

/* ---------------------------------------------------------------- K-471 */
/* one and the same person in five ages; v = whose life (x:livet): girls 2 3 4, boys 0 5 */
const DONNA = [2, 3, 4], ETA = { 0: ['un neonato', 'una neonata'], 2: ['un bambino', 'una bambina'], 3: ['un ragazzo', 'una ragazza'], 4: ['un uomo adulto', 'una donna adulta'], 5: ['un uomo anziano', 'una donna anziana'] };
const eta = (i, v) => [ETA[i][DONNA.includes(v) ? 1 : 0], `x:livet#${i}${v}`], VITE = [4, 5, 3, 0, 2], NOMI = { 4: 'Anna', 5: 'Omar', 3: 'Blessing', 0: 'Andrei', 2: 'Aisha' };
const chiE = (say, i, x) => [0, 2, 3, 4, 5].map((v) => ({ g: v, say, r: eta(i, v), x: x.map((q) => eta(q, v)) }));
const DICO = [['«Non cammino ancora. Bevo solo il latte.»', 0, [2, 3, 4]], ['«Ho cinque anni. A scuola gioco con la sabbia.»', 2, [0, 4, 5]], ['«Vado a scuola da sola in bicicletta e ho un grande zaino.»', 3, [0, 2, 5]], ['«Lavoro tutto il giorno: ho costruito questa casetta.»', 4, [0, 2, 5]], ['«Ho i capelli bianchi e racconto com’era una volta.»', 5, [0, 2, 3]]];
const COPPIE = [[0, 3], [2, 4], [1, 4], [0, 4], [2, 3]], MANCA = [[0, 2, null, 4], [2, 3, null, 5], [0, null, 3, 4], [2, null, 4, 5], [0, 2, null, 4]], MR = [3, 4, 2, 3, 3];
p('K-471', 'vitaumana', 'Da neonato a nonno: come si cresce',
  ['Guarda bene. Ascolta la domanda e cerchia la persona giusta.', 'È sempre la stessa persona. Metti in ordine: scrivi 1 sotto la più giovane, poi fino a 5. Disegna te nel riquadro.', 'Chi parla? Cerchialo. Poi guarda la fila: chi manca? Cerchialo.'],
  'Il bambino mette in ordine le età della vita, da neonato ad anziano, e racconta che cosa sa fare una persona quando è piccola, grande o vecchia.', 'Metto in ordine le età della vita, dal neonato al nonno.',
  {
    letop: 'Ogni bambino cresce con il suo ritmo e non si fanno confronti. Se in sezione c’è un bambino che ha perso una persona cara, parlatene prima con la famiglia.',
    weten: 'Le figure di una fila mostrano sempre la stessa persona. Femmine e maschi hanno quasi tutte le parti del corpo uguali. Se un bambino chiede delle parti diverse, l’adulto le chiama con il loro nome, in modo semplice.',
    lv: [
      { zo: 'Portate, se potete, una vostra foto da piccoli. In ogni riga c’è la stessa persona in tre età diverse. Leggete la domanda; il bambino cerchia la figura e dice da che cosa l’ha capito.',
        b: [(env) => { const v = Z.gi(env) + 1, q = [chiE('Quando è più piccola questa persona?', 0, [2, 3, 4, 5]), chiE('Quando ha più anni questa persona?', 5, [0, 2, 3, 4]), chiE('Quando ha cinque anni, come te, questa persona?', 2, [0, 3, 4, 5])]; const w = VITE.slice(v - 1).concat(VITE.slice(0, v - 1)); return kies({ n: 3, h: 690, picMax: 170, namen: false, bank: q.map((l, i) => l.find((z) => z.g === w[i])) })(env); }], praat: 'Che cosa sai fare tu, che un neonato non sa ancora fare?' },
      { zo: VITE.map((v) => `Raccontate: «${NOMI[v]} è nat${DONNA.includes(v) ? 'a' : 'o'} tanti anni fa…». Il bambino cerca la figura più giovane, scrive 1 e va avanti fino a 5. Nel riquadro vuoto disegna sé stesso, poi mostra a quale figura è più vicino di età.`),
        b: [orde({ cols: 3, h: 690, last: true, rijen: VITE.map((v) => [0, 2, 3, 4, 5].map((i) => ({ w: eta(i, v)[0], p: eta(i, v)[1] }))) })], key: 'Nel riquadro vuoto c’è il bambino. Per età sta vicino alla figura numero 2.', praat: 'Che cosa ti piacerebbe saper fare da grande?' },
      { zo: 'Leggete che cosa dice la persona. Chi può essere? Nella fila in basso manca una figura: il bambino dice le età in ordine, scopre chi manca e la cerchia nell’ultima riga.',
        b: [(env) => { const v = Z.gi(env); return kies({ n: 2, h: 330, picMax: 140, free: true, bank: COPPIE[v].map((q, j) => { const [say, r, x] = DICO[q], w = VITE[(v + j + 1) % 5]; const fem = DONNA.includes(w); return { say: fem ? say : say.replace('da sola', 'da solo'), r: eta(r, w), x: x.map((z) => eta(z, w)) }; }) })(env); },
          vrij((env) => { const v = Z.gi(env), w = VITE[v], l = MANCA[v]; return { html: `<div style="display:flex;gap:10px;width:${V}px;height:150px;flex-shrink:0">${l.map((i) => cell(i === null ? '<span class="vk-num" data-dk-box style="width:54px;height:54px;font-size:30px;line-height:30px">?</span>' : K.pic(eta(i, w)[1], 160, 136, K.again), `flex:1 1 0;height:150px;padding:4px${i === null ? ';border-style:dashed' : ''}`, 'data-vk-look="1"')).join('')}</div>`, words: ['fila' + l.join('')], namen: 'Nella fila, da sinistra a destra: ' + l.map((i) => (i === null ? 'un riquadro con il punto di domanda' : eta(i, w)[0])).join(', ') + '.' }; }),
          (env) => { const v = Z.gi(env), w = VITE[v]; return kies({ n: 1, h: 160, picMax: 140, free: true, bank: [{ say: 'Chi manca nella fila?', r: eta(MR[v], w), x: [0, 2, 3, 4, 5].filter((q) => q !== MR[v] && !MANCA[v].includes(q)).concat(MANCA[v].filter((q) => q !== null)).slice(0, 2).map((q) => eta(q, w)) }] })(env); }], praat: 'Che cosa ti racconta una persona anziana che conosci?' },
    ],
  });
module.exports = LIST;
