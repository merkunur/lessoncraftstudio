/** _it-world-k-inverno.js: Italian pages of the unit «Inverno: tempo, vestiti e ghiaccio» (itk-sci-inverno), 5 anni. A town where it rains, blows and is cold: no page needs snow. The form of an entry stands in _it-world-k-autunno.js. */
'use strict';
const K = require('./_it-world-k-kit.js'), Z = require('./_it-world-k-parti.js');
const { SV, T, V, cell, kies, tabel, orde, alle, teken, wissel, add } = K, { gi } = Z, { LIST, p } = Z.libro();

/* ---------------------------------------------------------------- K-690 */
const PIOVE = 'weather/rainy', CALDO = 'weather/hot', POZZA = 'spring/puddle', GELO = 'g:frost', VENTO = 'x:wind#8';
const cosa = (say, lead, r, x) => ({ say, lead, r, x });
const USCIRE = [
  ['Oggi fa freddo. Che cosa mettono i bambini per uscire?', GELO, ['berretto', 'muffole', 'sciarpa', 'cappotto', 'maglione'], ['sandali', 'costume', 'capSole', 'calzoncini']],
  ['Oggi piove forte. Che cosa mettono o portano i bambini per uscire?', PIOVE, ['impermeabile', 'stivali', 'ombrello', 'maglione'], ['sandali', 'costume', 'capSole', 'calzoncini', 'occhialiSole']],
  ['Oggi fa molto caldo e c’è il sole. Che cosa serve ai bambini per uscire?', CALDO, ['capSole', 'cremaSole', 'borraccia', 'maglietta', 'sandali', 'calzoncini'], ['muffole', 'sciarpa', 'cappotto', 'stivali', 'berretto']],
  ['Oggi soffia un vento freddo. Che cosa mettono i bambini per uscire?', VENTO, ['berretto', 'sciarpa', 'cappotto', 'muffole', 'maglione'], ['sandali', 'capSole', 'calzoncini', 'costume', 'occhialiSole']],
  ['Oggi piove un po’ e fa freddo. Che cosa mettono i bambini per uscire?', PIOVE, ['impermeabile', 'stivali', 'berretto', 'maglione', 'sciarpa'], ['sandali', 'costume', 'capSole', 'occhialiSole', 'calzoncini']]];
const SBAGLIO = [
  ['vento', 0, 'Piove e c’è molto vento. L’ombrello si rovescia! Che cosa è meglio?', 'impermeabile', ['capSole', 'sandali', 'costume'], 'l’impermeabile: con il vento forte lascia le mani libere'],
  ['sole', 2, 'Il sole è molto forte. Che cosa manca sulla testa?', 'capSole', ['berretto', 'sciarpa', 'muffole'], 'il cappello di paglia'],
  ['sandali', 4, 'Piove e i piedi sono bagnati. Che cosa è meglio?', 'stivali', ['capSole', 'costume', 'calzoncini'], 'gli stivali di gomma'],
  ['freddo', 5, 'Fa freddo e il bambino trema. Che cosa gli serve?', 'cappotto', ['costume', 'capSole', 'sandali'], 'il cappotto'],
  ['caldo', 7, 'Fa molto caldo e il bambino suda. Che cosa è meglio?', 'maglietta', ['stivali', 'maglione', 'muffole'], 'la maglietta'],
  ['mani', 6, 'Fa freddo e le mani sono gelate. Che cosa manca?', 'muffole', ['sandali', 'costume', 'calzoncini'], 'le muffole']].map(([k, v, say, r, x, key]) => ({ say, lead: `i:tempo#${k}${v}`, g: k, r, x, key }));
p('K-690', 'vestiti', 'Pronto per ogni tempo: come mi vesto oggi?',
  ['Guarda il tempo. Che cosa serve? Cerchialo.', 'Guarda il tempo. Che cosa serve per uscire? Cerchia quattro figure. In basso disegnati fuori con questo tempo.', 'Che cosa è meglio per questo tempo? Cerchialo e spiega perché.'],
  'Il bambino guarda che tempo fa, sceglie i vestiti e le cose che servono per uscire e spiega perché: pioggia, vento, sole forte, freddo.', 'Guardo il tempo e scelgo che cosa mettere per uscire.',
  {
    weten: 'Con il vento forte l’impermeabile con il cappuccio è più comodo dell’ombrello. D’estate servono il cappello, la crema solare e l’acqua.', letop: 'Se a un bambino manca qualcosa di adatto, parlatene in privato con la famiglia. In sezione i vestiti non si confrontano. Tenete qualche ricambio a scuola.',
    lv: [
      { zo: 'Prima guardate insieme dalla finestra: che tempo fa oggi? Poi leggete la domanda della riga. Il bambino guarda la figura del tempo e cerchia la cosa giusta.',
        b: [kies({ n: 4, k: 2, h: 690, picMax: 150, leadW: 190, bank: [cosa('Piove. Che cosa metti ai piedi?', PIOVE, 'stivali', ['sandali']), cosa('Fa freddo. Che cosa metti in testa?', GELO, 'berretto', ['capSole']), cosa('Il sole è forte. Che cosa metti in testa?', CALDO, 'capSole', ['berretto']), cosa('Soffia un vento freddo. Che cosa metti al collo?', VENTO, 'sciarpa', ['costume']), cosa('Ci sono tante pozzanghere. Che cosa metti ai piedi?', POZZA, 'stivali', ['sandali']), cosa('Fa freddo. Che cosa metti sulle mani?', GELO, 'muffole', ['occhialiSole']), cosa('Fa molto caldo. Che cosa metti nello zaino?', CALDO, 'borraccia', ['sciarpa']), cosa('Piove. Che cosa apri sopra la testa?', PIOVE, 'ombrello', ['maglione']), cosa('Soffia un vento freddo. Che cosa metti sopra il maglione?', VENTO, 'cappotto', ['costume'])] })], praat: 'Che cosa sai infilarti da solo?' },
      { zo: 'Dite che tempo fa e i nomi delle otto figure. Il bambino cerchia le quattro cose che servono. Poi disegna sé stesso fuori con quel tempo.',
        b: [wissel(...USCIRE.map(([say, , ja, nee]) => alle({ need: 4, n: 8, cols: 4, h: 420, vol: true, picMax: 136, say, ja, nee }))), teken({ h: 250, bij: (v) => [USCIRE[(v - 1) % 5][1]] })], key: 'Nel disegno il bambino è vestito per quel tempo.', praat: 'In che ordine ti vesti? Che cosa metti per ultimo?' },
      { zo: 'In ogni riga qualcosa non va bene per il tempo che fa. Il bambino guarda la figura grande, dice che cosa succede e cerchia la cosa che va meglio.',
        b: [kies({ n: 3, h: 690, picMax: 134, leadW: 262, bank: SBAGLIO })], praat: 'Come fai a sapere, la mattina, che tempo fa?' },
    ],
  });

/* ---------------------------------------------------------------- K-747 */
const CUB = { sole: ['il cubetto al sole', 's:g-soleil'], termo: ['il cubetto vicino al termosifone caldo', 's:g-radiateur'], calda: ['il cubetto nell’acqua calda', 's:g-chaude'], mano: ['il cubetto nella mano', 's:g-main'], tavolo: ['il cubetto sul tavolo', 'x:isbord'], frigo: ['il cubetto nel frigorifero', 's:g-frigo'], gelo: ['il cubetto nel congelatore', 's:g-congel'] };
const TRE = [['termo', 'tavolo', 'frigo'], ['sole', 'frigo', 'gelo'], ['calda', 'tavolo', 'gelo'], ['mano', 'frigo', 'gelo'], ['calda', 'tavolo', 'frigo'], ['termo', 'tavolo', 'gelo']];
const GHI = ['il ghiaccio', 'x:ijsblok'], POZ = ['solo acqua nel piattino', 'i:pozza'], ACQ = ['acqua nel bicchiere', 'o:verreeau#dissous'], SAB = ['sabbia', 'o:c-sable'];
const DOPO = [['L’acqua del piattino torna nel congelatore. Che cosa trovo domani?', GHI, POZ, 'i:congelatore#piatto'], ['Lascio il cubetto sul tavolo, in sezione. Che cosa trovo domani?', POZ, GHI, 'x:isbord'], ['Verso l’acqua nella vaschetta e la metto nel congelatore. Che cosa trovo domani?', GHI, ACQ, 'i:congelatore#vasca'], ['Lascio il cubetto vicino al termosifone caldo. Che cosa trovo dopo?', POZ, GHI, 's:g-radiateur'], ['L’acqua sta tutta la notte al freddo, nel congelatore. Che cosa diventa?', GHI, ACQ, 'i:congelatore#vasca']];
p('K-747', 'ghiaccio', 'Dove si scioglie prima il ghiaccio?',
  ['È ghiaccio o è acqua? Colora il cerchio.', 'Dove si scioglie prima il ghiaccio? Scrivi 1. Poi scrivi 2 e 3.', 'Metti in ordine: scrivi 1, 2, 3 e 4. Che cosa succede dopo? Cerchialo. Disegna che cosa hai visto.'],
  'Il bambino fa un esperimento con tre cubetti di ghiaccio, indovina dove si sciolgono prima e scopre che il caldo fa acqua e il freddo fa ghiaccio.', 'Scopro dove il ghiaccio si scioglie prima e perché.',
  {
    weten: 'Sopra gli zero gradi il ghiaccio si scioglie e diventa acqua. Nel congelatore l’acqua diventa di nuovo ghiaccio. Il frigorifero è freddo, ma non abbastanza: lì il ghiaccio si scioglie piano piano.', letop: 'L’acqua calda la versa solo l’adulto. Raccogliete subito l’acqua da terra. Non si cammina mai sul ghiaccio di un laghetto.',
    lv: [
      { zo: 'Date a ogni gruppo un cubetto di ghiaccio su un piattino e un po’ d’acqua in un bicchiere: il ghiaccio è duro, l’acqua scorre. Poi il bambino guarda ogni figura e colora il cerchio giusto.',
        b: [tabel({ n: 5, h: 690, headH: 130, colPx: 104, leadW: 180, kop: [['gh', 'ghiaccio', 'x:ijsblok~2'], ['ac', 'acqua', 'weather/raindrop']], bak: [[['i ghiaccioli sul tetto', 'winter/icicle'], CUB.gelo, ['i cubetti nella vaschetta', 'o:bacglacons'], ['i cubetti sul piattino', 'o:troisglacons']].map((t) => ({ t })), [['l’acqua nel bicchiere', 'o:verreeau#dissous'], ['la pozzanghera', 'spring/puddle'], ['l’acqua del rubinetto', 'o:robinet'], ['la pioggia', 'weather/rainy'], ['il mare', 's:pays-mer']].map((t) => ({ t, say: { 'l’acqua nel bicchiere': 'Guarda nel bicchiere.', 'l’acqua del rubinetto': 'Apro il rubinetto.' }[t[0]] }))] })], praat: 'Che cosa succede al cubetto se lo tieni in mano?' },
      { zo: 'Preparate tre cubetti uguali su tre piattini: uno al caldo, uno sul tavolo, uno al freddo. In ogni fila il bambino indovina: dove si scioglie prima? Lì scrive 1. Poi 2. Dove dura di più scrive 3. Alla fine controllate insieme.',
        b: [0, 1, 2].map((q) => orde({ cols: 3, h: 222, nr: true, namen: false, rijen: TRE.slice(0, 5).map((_, i) => ({ say: 'Dove si scioglie prima il ghiaccio? Lì scrivi 1. Dove dura di più scrivi 3.', s: TRE[(i + [0, 1, 3][q]) % 6].map((k) => ({ w: CUB[k][0], p: CUB[k][1] + (q ? '~' + (q + 1) : '') })) })) })), praat: 'Perché d’estate mettiamo la borraccia nella borsa frigo?' },
      { zo: 'Il cubetto intero è il numero 1. Il bambino scrive gli altri numeri. Poi leggete la domanda: che cosa succede dopo? Nel riquadro disegna quello che ha visto nell’esperimento.',
        b: [orde({ cols: 4, h: 220, nr: true, rijen: [[0, 1, 2, 3].map((n) => ({ w: ['il cubetto è intero', 'il cubetto comincia a sciogliersi', 'il cubetto è quasi sciolto', 'resta solo l’acqua'][n], p: `o:fonte#${n + 1}` }))] }), wissel(...DOPO.map(([say, r, x, lead]) => kies({ n: 1, h: 200, picMax: 150, leadW: 210, namen: false, bank: [{ say, lead, r, x: [x, SAB] }] }))), teken({ h: 240 })], key: 'Il disegno mostra che cosa è successo nel vostro esperimento.', praat: 'Che cosa ti ha sorpreso?' },
    ],
  });
module.exports = LIST;
