/** _it-world-k-luce.js: Italian pages of the unit «Luce, ombre, giorno e notte» (itk-sci-luce), 5 anni. The form of an entry stands in _it-world-k-autunno.js. */
'use strict';
const K = require('./_it-world-k-kit.js'), Z = require('./_it-world-k-parti.js');
const { kies, tabel, klopt, alle, teken, add } = K, { LIST, p } = Z.libro();

/* ---------------------------------------------------------------- K-967 */
const OMBRE = [['forbici', 'x:schaduw#schaar', 'l’ombra delle forbici', 'Ecco le forbici.'], ['chiave', 'x:schaduw#sleutel', 'l’ombra della chiave', 'Ecco la chiave.'], ['bicicletta', 'x:schaduw#fiets', 'l’ombra della bicicletta', 'Ecco la bicicletta.'], ['annaffiaO', 'x:schaduw#gieter', 'l’ombra dell’annaffiatoio', 'Ecco l’annaffiatoio.'], ['ombrello', 'x:schaduw#paraplu', 'l’ombra dell’ombrello', 'Ecco l’ombrello.'], ['cucchiaio', 'x:schaduw#lepel', 'l’ombra del cucchiaio', 'Ecco il cucchiaio.'], ['forchetta', 'x:schaduw#vork', 'l’ombra della forchetta', 'Ecco la forchetta.'], ['anatra', 'x:schaduw#eend', 'l’ombra dell’anatra', 'Ecco l’anatra.'], ['coniglio', 'x:schaduw#konijn', 'l’ombra del coniglio', 'Ecco il coniglio.'], ['martello', 'x:schaduw#hamer', 'l’ombra del martello', 'Ecco il martello.'], ['gatto', 'o:silhouette#chat', 'l’ombra del gatto', 'Ecco il gatto.'], ['pettine', 'x:schaduw#kam', 'l’ombra del pettine', 'Ecco il pettine.'], ['tazza', 'o:silhouette#tasse', 'l’ombra della tazza', 'Ecco la tazza.']];
add({ annaffiaO: ['l’annaffiatoio', 'spring/watering_can'] });
add(Object.fromEntries(OMBRE.map(([k, q, w]) => ['om_' + k, [w, q]])));
const GIOC = [['ours', 'l’orso'], ['canard', 'la paperella'], ['lapin', 'il coniglio di pezza']];
p('K-967', 'ombre', 'Giochi d’ombra con la torcia',
  ['Di chi è l’ombra? Cerchiala.', 'La torcia è vicina o lontana? Com’è l’ombra sul muro? Cerchiala.', 'Dove va l’ombra? Cerchia la figura giusta. Poi disegna un gioco e la sua ombra.'],
  'Il bambino gioca con una torcia e il muro: riconosce le ombre, le fa diventare grandi e piccole e scopre da quale parte va l’ombra.', 'Faccio le ombre con la torcia e scopro come cambiano.',
  {
    zonder: ['palla'],
    weten: 'L’ombra nasce quando qualcosa ferma la luce. Sta sempre dalla parte opposta alla torcia. Più il gioco è vicino alla torcia, più l’ombra sul muro è grande.', letop: 'La torcia non si punta mai negli occhi. Il sole non si guarda mai, nemmeno con gli occhiali da sole. Se un bambino ha paura del buio, resta accanto a un adulto o tiene lui la torcia.',
    lv: [
      { zo: 'Fate buio e provate prima dal vero: una mano, le forbici, una tazza davanti alla torcia. Guardate il bordo dell’ombra: dove ci sono buchi, dove ci sono punte? Il bambino cerchia l’ombra con la stessa forma.',
        b: [kies({ n: 4, h: 690, picMax: 138, leadW: 156, namen: false, bank: OMBRE.map(([k, , , ecco], i) => ({ say: ecco + (k === 'forbici' ? ' Qual è la loro ombra?' : ' Qual è la sua ombra?'), lead: K.pOf(k), r: 'om_' + k, x: [2, 5, 7, 9].map((d) => 'om_' + OMBRE[(i + d) % OMBRE.length][0]).filter((z) => !(/cucchiaio|forchetta/.test(k) && /cucchiaio|forchetta/.test(z))) })) })], praat: 'La tua ombra ha gli occhi? Ha i colori?' },
      { zo: 'Tenete il gioco fermo vicino al muro. Prima mettete la torcia vicina al gioco, poi lontana. Che cosa fa l’ombra? La riga arancione mostra quanto è lontana la torcia. Il bambino cerchia l’ombra giusta.',
        b: [kies({ n: 3, k: 2, h: 690, picMax: 176, leadW: 250, namen: false, bank: GIOC.flatMap(([f, w]) => ['pres', 'loin'].map((d) => { const g = [`un’ombra grande`, `o:mur-ombre#${f}.grande.${d[0]}`], q = [`un’ombra piccola`, `o:mur-ombre#${f}.petite.${d[0]}`]; return { g: f, say: `Guarda ${w}. La torcia è ${d === 'pres' ? 'vicina' : 'lontana'}. Com’è l’ombra sul muro?`, lead: `s:dist-${f}-${d}`, r: d === 'pres' ? g : q, x: [d === 'pres' ? q : g] }; })) })], praat: 'Come fai a fare un’ombra grandissima?' },
      { zo: 'Mettete un gioco sul tavolo e accendete la torcia da una parte. Da quale parte va l’ombra? Spostate la torcia e guardate ancora. Il bambino cerchia la figura dove l’ombra è al posto giusto. Poi disegna un gioco, la torcia e l’ombra.',
        b: [kies({ n: 3, k: 2, h: 470, picMax: 190, namen: false, bank: GIOC.flatMap(([f, w]) => ['g', 'd'].map((d) => ({ g: f, say: `Guarda ${w} e la torcia. In quale figura l’ombra è al posto giusto?`, r: ['l’ombra è dalla parte opposta alla torcia', `s:lampe-${f}-${d}-ok`], x: [['l’ombra è dalla parte della torcia', `s:lampe-${f}-${d}-non`]] }))) }), teken({ h: 220 })], key: 'Nel disegno l’ombra è dalla parte opposta alla torcia.', praat: 'Sai fare un animale con le mani?' },
    ],
  });

/* ---------------------------------------------------------------- K-703 */
const SO = [['il sasso', 'a:stensol', 'a:stenskugga'], ['la panchina', 'a:banksol', 'a:bankskugga'], ['la sabbia del cortile', 'a:sandsol', 'a:sandskugga'], ['il castello di sabbia', 'x:strandzon#1', 'x:strandzon#0'], ['il cubetto di ghiaccio', 's:g-soleil', 's:g-ombre']];
add({ gelatoS: ['il gelato', 'desserts and sweets/ice_cream'], ciocc: ['la tavoletta di cioccolato', 'At the Supermarket/chocolate_bar'], neonato: ['il neonato', 'x:babypasgeboren'], pannis: ['i panni stesi', 'su/br-varal'], burroS: ['il burro', 'x:smor'], ghiaccS: ['il cubetto di ghiaccio', 'x:ijsblok'] });
p('K-703', 'soleombra', 'Sole o ombra: dove fa più caldo?',
  ['Dove fa più caldo? Cerchia la figura.', 'Al sole o all’ombra? Colora il cerchio.', 'Fa molto caldo. Chi o che cosa sta male al sole? Cerchia tre figure. Poi disegna un posto all’ombra.'],
  'Il bambino sente la differenza tra sole e ombra, scopre che il sole scalda i sassi, la sabbia e l’acqua e sa che cosa va messo all’ombra.', 'Sento dove fa più caldo e so che cosa mettere all’ombra.',
  {
    weten: 'Mettete due bicchieri uguali con la stessa acqua: uno al sole sul davanzale, uno all’ombra. Dopo un’ora l’acqua al sole è più calda.', letop: 'Il sole non si guarda mai. Quando è forte servono cappello, crema solare, acqua e ombra. Toccate prima voi: d’estate metallo, sabbia e scivoli possono scottare. Un bambino o un animale non si lascia mai in un’automobile, nemmeno per poco.',
    lv: [
      { zo: 'In una giornata di sole andate fuori e toccate con la mano un sasso al sole e un sasso all’ombra. Sulla scheda il bambino guarda dove arriva il sole e cerchia il posto più caldo.',
        b: [kies({ n: 3, k: 2, h: 690, picMax: 204, namen: false, bank: SO.slice(0, 4).map(([w, a, b]) => ({ say: `Guarda ${w}. Dov’è più ${/^la /.test(w) ? 'calda' : 'caldo'}?`, r: [w + ' al sole', a], x: [[w + ' all’ombra', b]] })).concat([{ say: 'Ho due cubetti di ghiaccio. Quale si scioglie prima?', r: ['il cubetto al sole', 's:g-soleil'], x: [['il cubetto all’ombra', 's:g-ombre']] }]) })], praat: 'Dove ti siedi in cortile quando fa molto caldo?' },
      { zo: 'Il bambino segue con il dito la luce del sole: arriva fino alla cosa o si ferma sull’albero o sull’ombrellone? Poi colora il cerchio e dice: più caldo o più fresco.',
        b: [tabel({ n: 6, h: 690, headH: 124, colPx: 90, leadW: 180, kop: [['sole', 'al sole', 'o:soleil'], ['ombra', 'all’ombra', 'x:schaduwplek']], bak: [1, 2].map((j) => SO.map((q) => ({ t: [q[0] + (j === 1 ? ' al sole' : ' all’ombra'), q[j]], say: `Guarda ${q[0]}.`, key: j === 1 ? 'più caldo' : 'più fresco' }))) })], praat: 'Oggi pomeriggio l’ombra dell’albero sarà nello stesso posto? Segnatela con il gesso.' },
      { zo: 'Dite i nomi delle sei figure. Chi o che cosa sta male o si rovina se resta al sole forte? Il bambino cerchia tre figure e spiega che cosa succede. Poi disegna un posto all’ombra per la merenda.',
        b: [alle({ need: 3, n: 6, cols: 3, h: 450, picMax: 166, say: 'Chi o che cosa sta male o si rovina al sole forte?', ja: ['gelatoS', 'ciocc', 'cane', 'neonato', 'burroS'], nee: ['pannis', 'sasso', 'secchiello', 'ombrello', 'martello', 'chiave'] }), teken({ h: 230 })], key: 'Il gelato, il burro e il cioccolato si sciolgono; il cane e il neonato hanno troppo caldo. I panni al sole si asciugano.', praat: 'Che cosa fa il cane quando ha caldo?' },
    ],
  });

/* ---------------------------------------------------------------- K-097 */
const CI = { sole: ['il sole', 'o:soleil'], arco: ['l’arcobaleno', 'weather/rainbow'], rond: ['la rondine', 'birds 2/swallow'], nuv: ['le nuvole', 'weather/cloudy'], stelle: ['le stelle', 'o:stjarnor'], carro: ['le stelle del Grande Carro', 'w:karlavagnen'], luna: ['la luna', 'o:manen'], pip: ['il pipistrello', 'Things That Fly/bat'], cade: ['la stella cadente', 'i:cadente'], aereo: ['l’aereo', 'vehicles/airplane'], mong: ['la mongolfiera', 'Things That Fly/hot_air_balloon'], aqui: ['l’aquilone', 'Things That Fly/kite'], elic: ['l’elicottero', 'Things That Fly/helicopter'], razzo: ['il razzo', 'space/rocket'], pallo: ['il palloncino', 'toys/balloon'] }, cd = (...l) => l.map((k) => ({ t: CI[k] }));
p('K-097', 'cielo', 'Che cosa c’è in cielo? Sole, luna, stelle e aerei',
  ['Quando lo vedi in cielo: di giorno o di notte? Colora il cerchio.', 'Chi l’ha fatto? Colora il primo cerchio per la natura, il secondo per le persone.', 'Ascolta: è vero? Cerchia il pollice. Poi disegna un gruppo di stelle e dagli un nome.'],
  'Il bambino dice che cosa si vede in cielo di giorno e di notte e distingue sole, luna e stelle dalle cose costruite dalle persone.', 'So che cosa si vede in cielo di giorno e di notte.',
  {
    zonder: ['stella', 'luna', 'nuvola'],
    weten: 'Il sole è una stella: è la più vicina a noi, per questo sembra grande. La luna si vede spesso anche di giorno. Le stelle ci sono sempre, ma di giorno la luce del sole le nasconde.', letop: 'Il sole non si guarda mai, nemmeno con gli occhiali da sole.',
    lv: [
      { zo: 'Guardate fuori dalla finestra: che cosa c’è in cielo adesso? Poi il bambino guarda le figure e colora il cerchio sotto il giorno o sotto la notte. Della luna parlate a voce: si vede di notte e a volte anche di giorno.',
        b: [tabel({ n: 4, h: 690, headH: 140, colPx: 108, leadW: 180, kop: [['g', 'di giorno', 'o:ico-apresmidi'], ['n', 'di notte', 'o:ico-nuit']], bak: [cd('sole', 'arco', 'rond', 'aqui'), cd('stelle', 'carro', 'cade', 'pip')] })], praat: 'Che cosa ti piace guardare in cielo?' },
      { zo: 'Il primo segno, la foglia, vuol dire: c’è in natura, nessuno l’ha costruito. Il secondo segno, il martello, vuol dire: l’hanno costruito le persone. Il bambino dice il nome della figura e colora.',
        b: [tabel({ n: 6, h: 690, headH: 124, colPx: 100, leadW: 160, kop: [['nat', 'natura', 'spring/leaf'], ['per', 'persone', 'tools/hammer']], bak: [cd('sole', 'luna', 'stelle', 'nuv', 'arco'), cd('aereo', 'mong', 'aqui', 'elic', 'razzo')] })], praat: 'Che cosa vedi volare sopra la tua scuola?' },
      { zo: 'Leggete ogni frase due volte. Pollice in su: è vero. Pollice in giù: non è vero. In basso il bambino disegna le stelle, le unisce con le linee e dà un nome alla figura.',
        b: [klopt({ n: 4, h: 440, bank: [{ t: 'Il sole è una stella.', ok: true }, { t: 'Le stelle ci sono anche di giorno, ma non si vedono.', ok: true }, { t: 'La luna compare anche di giorno, in certi giorni.', ok: true }, { t: 'Il sole c’è anche quando è dietro le nuvole.', ok: true }, { t: 'Alcune persone hanno camminato sulla luna.', ok: true }, { t: 'La luna è fatta di formaggio.', ok: false, key: 'è fatta di roccia' }, { t: 'Di notte il sole si spegne.', ok: false, key: 'splende dall’altra parte della Terra' }, { t: 'In cielo ci sono solo dieci stelle.', ok: false, key: 'sono moltissime' }, { t: 'La Terra è piatta come un piatto.', ok: false, key: 'è rotonda come una palla' }] }), teken({ h: 240 })], key: 'Il disegno delle stelle è libero.', praat: 'Che cosa porteresti sulla luna?' },
    ],
  });
module.exports = LIST;
