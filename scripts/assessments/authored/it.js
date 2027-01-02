'use strict';
/**
 * Cards written by hand for the Italian placement checks in italiano (classi prima, seconda e terza), 2 January 2027. The cards of the unit checks and of the checks of the year are used up, and a
 * placement check must not ask the same thing a second time. Each step: three tasks in form A, three equally hard ones in form B (the same kinds in the same order), one right answer each, and its
 * place changes. A task never uses a letter or a spelling the class has not met before that step. Model: da.js; engine: kit.js.
 * Key: »placement-path|unit|lesson«. In the answers * stands before the right one; _ is the empty place.
 */
const path = require('path');
const K = require('./kit.js');
const { esc } = K;
const WG = path.join(__dirname, '..', '..', 'worksheet-gen');
const KIT = require(path.join(WG, 'types', '_shared', 'de-check-kit.js'));
const FIG = () => require(path.join(WG, 'types', '_shared', 'native', '_it-units-lit-1-checks-figs.js'));
const INK = '#3A3530', TEAL = '#146B5E', F = "font-family:'Nunito',sans-serif;";
const CSS = `[data-dec] .dp{display:flex;flex-direction:column;gap:8px}[data-dec] .dp-row{display:flex;align-items:center;gap:10px}
[data-dec] .dp-t{${F}font-weight:700;font-size:16.5px;line-height:1.36;color:${INK}}
[data-dec] .dp-box{padding:5px 9px;border:2px solid #C8BFAE;border-radius:12px;background:#FFFDF8;align-self:flex-start;box-sizing:border-box;max-width:100%}
[data-dec] .dp-ord{${F}font-weight:800;font-size:23px;line-height:30px;color:${INK};white-space:nowrap}
[data-dec] .dp-q{${F}font-weight:800;font-size:16px;line-height:1.28;color:${TEAL}}
[data-dec] .dp-gap{display:inline-block;box-sizing:border-box;height:26px;border:2px dashed #B5A88F;border-radius:7px;background:#FFFFFF;vertical-align:middle;margin:0 2px}
[data-dec] .dp-r{display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;height:36px;min-width:34px;padding:0 8px;border:2px solid ${INK};border-radius:7px;background:#FFFFFF;${F}font-weight:800;font-size:21px;color:${INK}}
[data-dec] .dp-w{display:inline-block;box-sizing:border-box;height:38px;border:2px solid #8A8276;border-radius:8px;background:#FFFFFF;vertical-align:middle;white-space:nowrap}
[data-dec] .dp .dec-opts{gap:5px;justify-content:flex-start}[data-dec] .dp .dec-o{min-width:0;padding:4px 10px}[data-dec] .dp .dec-opts.col .dec-o{padding:2px 11px;font-size:17px;line-height:1.25;text-align:left}[data-dec] .dp .dec-opts.col{gap:4px}[data-dec] .dp .dp-s.col .dec-o{font-size:16px;padding:3px 9px}
[data-dec] .dp-b .dec-o{font-size:22px;padding:3px 13px}[data-dec] .dp-p .dec-o{padding:2px 4px;border-radius:12px}
[data-dec] .dp-v{display:flex;align-items:center;gap:14px}[data-dec] .dec-card{padding:10px 0 3px}`;
const die = (m) => { throw new Error('authored/it.js: ' + m); };
const img = (w, px) => FIG().pic(w, px);
const gap = (px) => `<span class="dp-gap" style="width:${px}px"></span>`;
const line = (t, w) => esc(t).replace(/(\S*)_(\S*)/, (m, a, b) => `<span style="white-space:nowrap">${a}${gap(w)}${b}</span>`);

/** one card. it.v: »*casa|cane|cena« (the answers in the order in which they stand), it.b: the same with pictures, it.skriv: what the child writes */
function carta(it) {
  const raw = String(it.v || it.b || '').split('|').filter(Boolean), ok = raw.filter((x) => x[0] === '*').map((x) => x.slice(1)), all = raw.map((x) => x.replace(/^\*/, ''));
  if (it.skriv ? raw.length : ok.length !== 1 || all.length !== 3 || new Set(all).size !== 3) die('the answers: ' + JSON.stringify(it));
  const W = 189, col = !it.b && (it.col || all.join('').length * 9.6 + all.length * 26 > W), names = [...new Set([it.pic, ...(it.b ? all : [])].filter(Boolean))];
  const at = names.length && !it.tavs ? ` data-lcs-names="${esc(names.join(', '))}"` : '';
  const p = [], box = (a, w) => `<span class="dp-w" data-lcs-answer="${esc(a)}" style="width:${w}px"></span>`, ved = col && it.pic && !it.hul;
  if (it.ruder) p.push(`<div class="dp-row" style="gap:6px">${it.ruder.split('-').map((x) => `<span class="dp-r">${esc(x)}</span>`).join('')}</div>`);
  if (it.ord) p.push(`<div class="dp-ord">${esc(it.ord)}</div>`);
  if (it.skriv && it.hul) p.push(`<div class="dp-row">${img(it.pic, 46)}<span class="dp-ord">${esc(it.hul[0])}${box(it.skriv, 52)}${esc(it.hul[1])}</span></div>`);
  else if (it.skriv && it.pic) p.push(`<div class="dp-row">${img(it.pic, 62)}</div>${box(it.skriv, 178)}`);
  else if (it.pic && !ved) p.push(`<div class="dp-row">${img(it.pic, 58)}${it.hul ? `<span class="dp-ord">${esc(it.hul[0])}${gap(40)}${esc(it.hul[1])}</span>` : ''}</div>`);
  if (it.t) p.push(`<div class="dp-t${it.ram ? ' dp-box' : ''}">${[].concat(it.t).map((l) => `<div>${line(l, it.w || 54)}</div>`).join('')}</div>`);
  if (it.skriv && !it.pic) p.push(box(it.skriv, 150));
  if (it.q) p.push(`<div class="dp-q">${esc(it.q)}</div>`);
  const resp = `<div class="dec-opts${col ? ' col' : ''}${all.some((x) => / /.test(x)) ? ' dp-s' : ''}">${all.map((x) => KIT.opt({ choice: x, ok: x === ok[0], html: it.b ? img(x, 45) : esc(x) })).join('')}</div>`;
  if (raw.length) p.push(ved ? `<div class="dp-v">${img(it.pic, 74)}${resp}</div>` : resp);
  return () => KIT.card(`<div class="dp${it.stor ? ' dp-b' : ''}${it.b ? ' dp-p' : ''}" style="width:${W}px">${p.join('')}</div>`, at);
}
const P = {}, posto = (it) => String(it.v || it.b || '').split('|').findIndex((x) => x[0] === '*');
/** a step: the place of the right answer is not the same in all three tasks, and the row of places is not the same in A and B */
function passo(strada, unit, lezione, instr, A, B, o = {}) {
  for (const l of [A, B]) if (l.length !== 3 || (!l[0].skriv && new Set(l.map(posto)).size < 2)) die(unit + ' ' + lezione + ': three tasks, the right answer in different places');
  if (!A[0].skriv && A.map(posto).join() === B.map(posto).join()) die(unit + ' ' + lezione + ': the right answers stand in the same places in A and B');
  const k = 'placement-' + strada + '|' + unit + '|' + lezione; if (P[k]) die('twice: ' + k);
  P[k] = { cols: 3, instr, css: CSS, A: A.map((x) => carta({ ...o, ...x })), B: B.map((x) => carta({ ...o, ...x })) };
}
const v = (l) => l.map(([pic, x]) => ({ pic, v: x })), h = (l) => l.map(([pic, t, x]) => ({ pic, hul: t.split('_'), v: x })), t = (l) => l.map(([s, x]) => ({ t: s, v: x })), s = (l) => l.map((x) => ({ pic: x.toLowerCase(), skriv: x }));
const b = (l) => l.map(([ord, x]) => ({ ord, b: x })), fr = (l) => l.map((x) => ({ v: x, col: 1 }));

/* ================================================= lettere e suoni */
const LS = 'letters-sounds', INIZIA = 'Di’ il nome della figura. Con quale lettera comincia? Cerchiala.', G = { stor: 1 };
passo(LS, 'it1-ita-m-l-s-n', '1:letter-sound-intro#s-e-n-sole-nave', INIZIA, v([['sole', 'M|*S|L'], ['naso', '*N|S|M'], ['luna', 'S|N|*L']]), v([['sedia', 'N|L|*S'], ['nave', 'M|*N|L'], ['mela', '*M|N|S']]), G);
passo(LS, 'it1-ita-r-v-p-t', '1:letter-sound-intro#r-e-v-rana-vaso', INIZIA, v([['rana', 'V|*R|N'], ['vaso', '*V|L|R'], ['rete', 'S|V|*R']]), v([['razzo', '*R|V|M'], ['violino', 'L|R|*V'], ['radio', 'N|*R|V']]), G);
passo(LS, 'it1-ita-r-v-p-t', '1:letter-sound-intro#p-e-t-pane-topo', INIZIA, v([['pane', '*P|T|R'], ['tigre', 'P|V|*T'], ['pera', 'T|*P|N']]), v([['pesce', 'T|*P|V'], ['tulipano', '*T|R|P'], ['pala', 'M|T|*P']]), G);
passo(LS, 'it1-ita-f-d-b-z', '1:letter-sound-intro#f-e-d-foglia-dado', INIZIA, v([['faro', '*F|V|D'], ['dado', 'T|P|*D'], ['foglia', 'V|*F|T']]), v([['fungo', 'D|*F|V'], ['dito', '*D|T|R'], ['forno', 'T|V|*F']]), G);
passo(LS, 'it1-ita-f-d-b-z', '1:letter-sound-intro#b-e-z-barca-zaino', INIZIA, v([['banana', 'P|*B|D'], ['zebra', '*Z|S|B'], ['borsa', 'P|D|*B']]), v([['balena', '*B|P|D'], ['zaino', 'S|B|*Z'], ['bambola', 'D|*B|P']]), G);
passo(LS, 'it1-ita-minuscolo', 'K:letter-identification', 'Di’ il nome della figura. Comincia con b, d o p? Cerchia la lettera.', v([['pecora', 'b|d|*p'], ['balena', '*b|d|p'], ['dito', 'p|*d|b']]), v([['pesce', 'd|*p|b'], ['banana', 'd|p|*b'], ['delfino', '*d|b|p']]), G);
passo(LS, 'it1-ita-c-g', '1:letter-sound-intro#ca-co-cu-chi-che-casa', 'Di’ il nome della figura. Quale pezzo manca? Cerchialo.', h([['carota', '_rota', 'cia|*ca|co'], ['chitarra', '_tarra', '*chi|ci|ca'], ['corona', '_rona', 'cu|cio|*co']]), h([['cane', '_ne', '*ca|cia|cu'], ['chiodo', '_odo', 'co|ci|*chi'], ['cubo', '_bo', 'co|*cu|ciu']]));
passo(LS, 'it1-ita-gn-gli-sc', '1:letter-sound-intro#leggo-con-gn-gli-e-sc', 'Leggi la parola. Quale figura è? Cerchiala.', b([['pigna', 'pino|*pigna|penna'], ['medaglia', 'mela|matita|*medaglia'], ['piscina', '*piscina|pesce|piede']]), b([['ragno', '*ragno|rana|razzo'], ['coniglio', 'conchiglia|*coniglio|corona'], ['scivolo', 'sole|sedia|*scivolo']]));
passo(LS, 'it1-ita-qu-cu', '1:letter-sound-intro#qu-quadro-aquila-cinque', 'Quale pezzo manca? Cerchialo.', [{ pic: 'quaderno', hul: ['', 'derno'], v: 'que|*qua|qui' }, { t: 'Dopo quattro viene cin_.', v: 'qua|qui|*que' }, { pic: 'aquila', hul: ['a', 'la'], v: '*qui|quo|que' }], [{ pic: 'quadro', hul: ['', 'dro'], v: 'quo|qui|*qua' }, { t: 'Ho sei gatti, tu ne hai cin_.', v: '*que|qua|qui' }, { t: 'Oggi il mare è tran_llo.', v: 'que|*qui|quo' }]);

/* ================================================= dai suoni alle parole */
const LE = 'blending-decoding', R = (l) => l.map(([ruder, x]) => ({ ruder, v: x }));
passo(LE, 'it1-ita-m-l-s-n', '1:word-families-syllable-reading', 'Unisci i due suoni. Quale sillaba nasce? Cerchiala.', R([['M-E', '*ME|MA|LE'], ['L-O', 'LA|MO|*LO'], ['L-I', 'LE|*LI|MI']]), R([['M-O', 'LO|*MO|MI'], ['L-A', '*LA|MA|LE'], ['M-I', 'LI|ME|*MI']]));
passo(LE, 'it1-ita-m-l-s-n', 'K:word-picture-match', 'Leggi la parola. Quale figura è? Cerchiala.', b([['SOLE', '*sole|mela|nave'], ['NASO', 'mano|*naso|nido'], ['LIMONE', 'melone|lana|*limone']]), b([['LUNA', 'lana|sole|*luna'], ['MANO', '*mano|naso|mela'], ['ISOLA', 'sole|*isola|sedia']]));
passo(LE, 'it1-ita-minuscolo', '1:letter-sound-intro#sillabe-che-si-chiudono-al-on', 'Di’ il nome della figura. Quale pezzo manca? Cerchialo.', h([['albero', '_bero', '*al|la|ar'], ['barca', '_ca', 'bra|ba|*bar'], ['dente', '_te', 'de|*den|ned']]), h([['orso', '_so', 'ro|*or|ol'], ['ponte', '_te', '*pon|po|pno'], ['porta', '_ta', 'pro|po|*por']]));
passo(LE, 'it1-ita-doppie', '1:tuli-tuuli-tulli', 'Guarda la figura. Quale parola è la sua? Cerchiala.', v([['letto', 'latte|*letto|leto'], ['gonna', '*gonna|gona|gomma'], ['nota', 'notte|nuota|*nota']]), v([['tonno', '*tonno|tono|tondo'], ['nonno', 'nono|nonna|*nonno'], ['pala', 'palla|*pala|palo']]), { col: 1 });
passo(LE, 'it1-ita-gruppi', '1:word-families-syllable-reading#leggi-a-pezzi-e-trova-il', 'Leggi la parola a pezzi. Quale figura è? Cerchiala.', b([['trat-to-re', 'treno|*trattore|tartaruga'], ['gran-chio', '*granchio|grillo|gatto'], ['fra-go-la', 'foglia|farfalla|*fragola']]), b([['trom-ba', '*tromba|treno|tonno'], ['bru-co', 'barca|cubo|*bruco'], ['stel-la', 'sedia|*stella|strega']]));
const rt = (txt, q, x) => ({ t: txt, ram: 1, q, v: x, col: 1 });
passo(LE, 'it1-ita-leggere-storie', '1:story-key-details', 'Leggi la storia e la domanda. Cerchia la risposta.', [
  rt('Leo è un cane nero. Oggi dorme sul tappeto. Il gatto lo guarda dal letto.', 'Dove dorme Leo?', 'sul letto|*sul tappeto|in giardino'),
  rt('Sara ha perso un guanto. Lo cerca nello zaino e sotto la sedia. Il guanto è in tasca!', 'Dove era il guanto?', '*in tasca|nello zaino|sotto la sedia'),
  rt('Piove. Nino prende l’ombrello blu. La mamma prende quello rosso.', 'Chi ha l’ombrello rosso?', 'Nino|il nonno|*la mamma')], [
  rt('Mia è una gatta grigia. Oggi gioca in cucina. Il cane dorme in giardino.', 'Dove gioca Mia?', '*in cucina|in giardino|sul tetto'),
  rt('Ugo ha perso un libro. Lo cerca sul banco e sotto il letto. Il libro è a scuola!', 'Dove era il libro?', 'sul banco|sotto il letto|*a scuola'),
  rt('È una bella giornata. Anna porta la palla. Il papà porta i panini.', 'Chi porta i panini?', 'Anna|*il papà|la nonna')]);
const mo = (ord, x) => ({ ord, v: x, col: 1 });
passo(LE, 'it2-ita-ripartiamo', '2:word-monsters', 'Leggi la parola lunga a pezzi. Che cosa vuol dire? Cerchia la frase giusta.', [
  mo('attaccapanni', 'Ci cuoci la pasta.|*Ci appendi la giacca.|Ci dormi di notte.'), mo('frigorifero', '*Tiene freddi i cibi.|Lava i piatti.|Scalda la casa.'), mo('annaffiatoio', 'Serve per tagliare.|Serve per disegnare.|*Serve per dare acqua ai fiori.')], [
  mo('portaombrelli', '*Ci metti gli ombrelli.|Ci metti il pane.|Ci metti i pesci.'), mo('lavastoviglie', 'Asciuga i capelli.|Cuce i vestiti.|*Lava i piatti.'), mo('cannocchiale', 'Serve per cucinare.|*Serve per vedere lontano.|Serve per scrivere.')]);
passo(LE, 'it2-ita-racconti', '2:questions-on-and-between-lines', 'Leggi e rispondi. A volte la risposta è scritta, a volte la devi capire da solo.', [
  rt('Elia apre la porta. Ha i capelli bagnati e le scarpe piene di fango. «Non avevo l’ombrello!» dice.', 'Che tempo fa fuori?', 'C’è il sole.|*Piove.|Nevica.'),
  rt('Sul tavolo c’è una torta con otto candeline. Tutti cantano per Giada.', 'Quanti anni compie Giada?', 'sette|nove|*otto'),
  rt('Il cane sente un tuono. Corre sotto il letto e trema.', 'Come si sente il cane?', '*Ha paura.|Ha fame.|È felice.')], [
  rt('Irene entra in casa. Ha le guance rosse e la sciarpa bianca di neve. «Che freddo!» dice.', 'In quale stagione siamo?', '*in inverno|in estate|in primavera'),
  rt('Nel cortile giocano a palla sei bambini. Poi arriva anche Dario con la bici.', 'Con che cosa arriva Dario?', 'con la palla|*con la bici|con il cane'),
  rt('Lia guarda la valigia pronta. Conta i giorni sul calendario, poi salta e ride.', 'Come si sente Lia?', 'È arrabbiata.|È stanca.|*È felice.')]);
const pr = (txt, q, x) => ({ t: txt, ram: 1, q, v: x, col: 1 });
passo(LE, 'it3-ita-racconto', '3:story-evidence', 'Leggi il testo. Quali parole ti fanno capire la risposta? Cerchiale.', [
  pr('Bruno arrivò per primo in classe. Aveva lo zaino nuovo. Guardava l’orologio ogni momento e si mangiava le unghie.', 'Da che cosa capisci che Bruno è nervoso?', 'È il primo in classe.|Ha lo zaino nuovo.|*Si mangia le unghie.'),
  pr('La nonna mise in tavola la minestra. Tea spostò il piatto con un dito. Fuori passava il tram.', 'Da che cosa capisci che Tea non vuole la minestra?', '*Sposta il piatto.|Passa il tram.|La nonna è a tavola.'),
  pr('La casa in fondo alla via aveva un cancello verde. Le finestre erano rotte e l’erba arrivava alla porta.', 'Da che cosa capisci che non ci abita nessuno?', 'Il cancello è verde.|*Le finestre sono rotte.|È in fondo alla via.')], [
  pr('Ada salì sul palco. Portava un vestito giallo. Le tremavano le mani e non trovava la voce.', 'Da che cosa capisci che Ada è emozionata?', 'Ha un vestito giallo.|*Le tremano le mani.|Sale sul palco.'),
  pr('Il papà raccontava una storia lunga. Nico sbadigliò due volte e chiuse gli occhi. Il gatto era sulla sedia.', 'Da che cosa capisci che Nico ha sonno?', 'La storia è lunga.|Il gatto è sulla sedia.|*Sbadiglia due volte.'),
  pr('Nella capanna c’erano due sedie. Sul tavolo il tè fumava ancora. Alla parete c’era un quadro.', 'Da che cosa capisci che qualcuno è appena uscito?', '*Il tè fuma ancora.|Ci sono due sedie.|C’è un quadro.')]);

/* ================================================= parole da riconoscere */
const PR = 'sight-words', MANCA = 'Leggi la frase. Quale parola manca? Cerchiala.';
passo(PR, 'it1-ita-m-l-s-n', '1:tricky-words-said-was-of-could', 'Guarda la figura e leggi. Quale parola manca? Cerchiala.', [{ pic: 'naso', t: '_ NASO', v: '*IL|È|NON' }, { pic: 'mela', t: '_ UNA MELA.', v: 'IL|*È|UN' }, { pic: 'luna', t: '_ È UNA MELA.', v: 'UN|IL|*NON' }], [{ pic: 'sole', t: '_ SOLE', v: 'È|NON|*IL' }, { pic: 'mano', t: '_ UNA MANO.', v: '*È|UN|IL' }, { pic: 'limone', t: '_ È UN MELONE.', v: 'UN|*NON|IL' }]);
passo(PR, 'it1-ita-r-v-p-t', '1:tricky-words-said-was-of-could#parole-da-riconoscere-in-si-con', MANCA, t([['LA NAVE È _ MARE.', '*IN|CON|SÌ'], ['PANE _ OLIO', 'SÌ|*CON|IN'], ['_, È VERO!', 'IN|CON|*SÌ']]), t([['IL PANE È _ TAVOLA.', 'CON|*IN|SÌ'], ['RISO _ PATATE', '*CON|SÌ|IN'], ['_, SONO IO!', 'CON|IN|*SÌ']]));
passo(PR, 'it1-ita-h-accento-apostrofo', '1:accents', MANCA, t([['Il cielo _ sereno.', 'e|*è|ha'], ['Ho un gatto _ un cane.', '*e|è|ha'], ['La mela _ rossa.', 'e|ha|*è']]), t([['Il sole _ caldo.', '*è|e|ha'], ['Compro pane _ latte.', 'ha|è|*e'], ['La torta _ buona.', 'e|*è|ha']]));
passo(PR, 'it1-ita-h-accento-apostrofo', '3:homophones', MANCA, t([['Io _ sete.', 'o|*ho|ha'], ['Vado _ scuola.', '*a|ha|o'], ['I gatti _ fame.', 'anno|ha|*hanno']]), t([['Io _ sonno.', 'ha|o|*ho'], ['Torno _ casa.', 'ha|*a|ho'], ['I bambini _ caldo.', '*hanno|anno|ha']]));
passo(PR, 'it2-ita-h-apostrofo', '3:homophones#hai-o-ai-hanno-o-anno', MANCA, t([['Tu _ una bella voce.', 'ai|ha|*hai'], ['Do il pane _ pesci.', '*ai|hai|hanno'], ['In un _ ci sono dodici mesi.', 'hanno|*anno|hai']]), t([['Tu _ le mani fredde.', '*hai|ai|ha'], ['Scrivo _ nonni.', 'hanno|hai|*ai'], ['Quest’_ imparo a nuotare.', 'hai|*anno|hanno']]));
const BENE = 'Leggi la frase. Quale parola è scritta bene? Cerchiala.';
passo(PR, 'it3-ita-ortografia', '3:spell-common-words', BENE, t([['Grazie, ne ho _.', 'abastanza|*abbastanza|abbastansa'], ['_, è finita la pioggia!', '*Finalmente|Finalmete|Finnalmente'], ['Ne voglio un _.', 'pò|po|*po’']]), t([['Poi, _, è calato il buio.', 'improvisamente|inprovvisamente|*improvvisamente'], ['Sei stato _ bravo!', 'davero|*davvero|davverro'], ['_ il tuo colore preferito?', '*Qual è|Cual è|Quall’è']]), { col: 1 });
passo(PR, 'it3-ita-ortografia', '3:homophones#ce-n-e-l-ha-gliel', MANCA, t([['Il libro? Marco _ già letto.', 'la|*l’ha|là'], ['Di pane _ ancora un po’.', '*ce n’è|c’è n’è|ce ne'], ['La lettera? A Sara _ data ieri.', 'glielo|glie l’o|*gliel’ho']]), t([['La porta? Il vento _ chiusa.', '*l’ha|la|là'], ['Di latte _ un litro.', 'ce ne|*ce n’è|c’è n’è'], ['Il regalo? A Nino _ dato io.', 'glielo|*gliel’ho|glie l’o']]));

/* ================================================= regole per scrivere */
const SC = 'spelling-patterns', SCRIVI = 'Di’ il nome della figura e scrivilo nella casella.';
passo(SC, 'it1-ita-f-d-b-z', '1:spell-picture-words', SCRIVI, s(['DOMINO', 'FARO', 'BANANA']), s(['DIVANO', 'FIORE', 'BALENA']));
passo(SC, 'it1-ita-c-g', '1:dictation', SCRIVI, s(['gufo', 'chiodo', 'girasole']), s(['lago', 'chiave', 'pigiama']));
passo(SC, 'it1-ita-gn-gli-sc', '1:dictation#dettato-parole-con-gn-gli-sc', SCRIVI, s(['montagna', 'medaglia', 'piscina']), s(['lavagna', 'coniglio', 'cuscino']));
const mi = (l) => l.map(([pic, m, w]) => ({ pic, hul: m.split('_'), skriv: w }));
passo(SC, 'it1-ita-qu-cu', '1:dictation#dettato-parole-con-qu-cu-cqu', 'Di’ il nome della figura. Scrivi le lettere che mancano.', mi([['quadro', '_adro', 'qu'], ['scuola', 's_ola', 'cu'], ['acqua', 'a_a', 'cqu']]), mi([['quaderno', '_aderno', 'qu'], ['cuoco', '_oco', 'cu'], ['acquario', 'a_ario', 'cqu']]));
passo(SC, 'it1-ita-doppie', '1:dictation#dettato-parole-con-le-doppie', SCRIVI, s(['palla', 'gatto', 'bocca']), s(['tetto', 'nonno', 'cassa']));
const pl = (l) => l.map(([a, x]) => ({ t: a, skriv: x }));
passo(SC, 'it2-ita-c-g', '2:spelling-rules#il-plurale-con-l-h-lago', 'Da uno a due: scrivi la parola al plurale.', pl([['una barca, due…', 'barche'], ['un fungo, due…', 'funghi'], ['una riga, due…', 'righe']]), pl([['un’oca, due…', 'oche'], ['un ago, due…', 'aghi'], ['una strega, due…', 'streghe']]));
passo(SC, 'it2-ita-h-apostrofo', '2:elision-apostrophe', 'Quale parolina va davanti? Cerchiala.', t([['_ albero', 'un’|*un|una'], ['_ oca', '*un’|un|uno'], ['_ elefante', 'una|un’|*un']]), t([['_ orso', '*un|un’|una'], ['_ isola', 'un|uno|*un’'], ['_ uccello', 'un’|*un|una']]));
passo(SC, 'it3-ita-ortografia', '2:one-sound-several-spellings#zione-e-gione-cie-e-gie', BENE, t([['La mattina faccio _.', 'colazzione|*colazione|collazione'], ['Il ladro è in _.', '*prigione|priggione|priggone'], ['Nel _ c’è una nuvola.', 'celo|ciello|*cielo']]), t([['Aspetto il treno alla _.', '*stazione|stazzione|stasione'], ['Sì, hai _ tu.', 'raggione|raggone|*ragione'], ['Il panda è una _ rara.', 'spece|*specie|speccie']]), { col: 1 });
passo(SC, 'it3-ita-ortografia', '3:plural-nouns', 'Da uno a due: quale plurale è scritto bene? Cerchialo.', t([['una pancia, due…', 'pancie|*pance|panche'], ['una bugia, due…', '*bugie|buge|bughe'], ['una faccia, due…', 'faccie|facche|*facce']]), t([['una torcia, due…', '*torce|torcie|torche'], ['un’allergia, due…', 'allerge|allerghe|*allergie'], ['una pioggia, due…', 'pioggie|*piogge|piogghe']]), { col: 1 });

/* ================================================= scrivere frasi */
const FR = 'sentence-writing', RIGA = 'Quale riga è scritta bene? Cerchiala.';
passo(FR, 'it1-ita-frasi', 'K:capital-letter', 'Quale frase è scritta bene? Guarda l’inizio e la fine. Cerchiala.', fr(['il gatto beve.|*Il gatto beve.|Il gatto beve', '*Oggi piove.|oggi piove.|Oggi piove', 'Lia canta|lia canta.|*Lia canta.']), fr(['*Il cane corre.|il cane corre.|Il cane corre', 'Oggi nevica|oggi nevica.|*Oggi nevica.', 'ugo ride.|*Ugo ride.|Ugo ride']));
const di = (l) => l.map(([x, o]) => ({ t: x, ram: 1, v: o, col: 1 }));
passo(FR, 'it1-ita-frasi', '1:unscramble-sentence#riordina-la-frase', 'Le parole sono in disordine. Quale frase nasce? Cerchiala.', di([['beve · la · pecora', 'Beve pecora la.|*La pecora beve.|Pecora la beve.'], ['sul · miagola · gatto · tetto · il', '*Il gatto miagola sul tetto.|Gatto il tetto sul miagola.|Sul il miagola gatto tetto.'], ['pane · il · Ada · mangia', 'Ada pane il mangia.|Il mangia pane Ada.|*Ada mangia il pane.']]), di([['vola · farfalla · la', '*La farfalla vola.|Farfalla vola la.|Vola farfalla la.'], ['nel · nuota · lago · pesce · il', 'Pesce nel il nuota lago.|Lago il nuota nel pesce.|*Il pesce nuota nel lago.'], ['libro · un · Omar · legge', 'Un Omar libro legge.|*Omar legge un libro.|Libro un legge Omar.']]));
passo(FR, 'it1-ita-scrivo', '1:joining-words', 'Quale parola unisce bene? Cerchiala.', t([['Nino piange _ ha perso la palla.', 'con|*perché|ma'], ['Nina canta _ balla.', '*e|con|di'], ['Il sole splende, _ fa molto freddo.', 'perché|di|*ma']]), t([['Apro l’ombrello _ piove.', '*perché|ma|con'], ['Leo salta _ ride.', 'di|con|*e'], ['Il leone è feroce, _ ha paura del topo.', 'con|*ma|perché']]));
passo(FR, 'it2-ita-frase', '2:sentence-boundaries', RIGA, fr(['La neve cade i bambini giocano.|*La neve cade. I bambini giocano.|La neve cade. i bambini giocano.', '*Il forno è caldo. Il pane cuoce.|Il forno è caldo il pane cuoce.|il forno è caldo. Il pane cuoce.', 'La campana suona usciamo tutti.|La campana suona. usciamo tutti.|*La campana suona. Usciamo tutti.']), fr(['*Il vento soffia. Le foglie volano.|Il vento soffia le foglie volano.|Il vento soffia. le foglie volano.', 'La minestra scotta aspetto un po’.|la minestra scotta. Aspetto un po’.|*La minestra scotta. Aspetto un po’.', 'Il bus arriva. saliamo in fretta.|*Il bus arriva. Saliamo in fretta.|Il bus arriva saliamo in fretta.']));
passo(FR, 'it2-ita-frase', '2:sentence-types', 'Quale segno manca alla fine? Cerchialo.', t([['A che ora parti_', '.|*?|!'], ['Che bello, nevica_', '*!|?|.'], ['Il treno parte alle otto_', '?|!|*.']]), t([['Chi ha preso la matita_', '*?|.|!'], ['Che paura, un ragno_', '.|?|*!'], ['Il gatto ha due anni_', '!|*.|?']]), { stor: 1, w: 24 });
const al = (q, x) => ({ q, v: x, col: 1 });
passo(FR, 'it2-ita-frase', '2:expansion-test', 'Leggi la domanda. Quale frase dice di più? Cerchiala.', [al('Quale frase dice anche dove?', '*Il gatto dorme sul divano.|Il gatto dorme da ieri.|Il gatto dorme tranquillo.'), al('Quale frase dice anche quando?', 'Nina corre veloce.|Nina corre nel parco.|*Nina corre ogni mattina.'), al('Quale frase dice anche come?', 'Il nonno parla in cucina.|*Il nonno parla piano.|Il nonno parla di sera.')], [al('Quale frase dice anche dove?', 'Il cane corre forte.|*Il cane corre in giardino.|Il cane corre di notte.'), al('Quale frase dice anche quando?', '*La nonna canta la sera.|La nonna canta bene.|La nonna canta in bagno.'), al('Quale frase dice anche come?', 'Il treno parte domani.|Il treno parte da Roma.|*Il treno parte lentamente.')]);
passo(FR, 'it3-ita-frase', '3:joining-words', 'Quale parola unisce bene le due frasi? Cerchiala.', t([['Ero stanco, _ sono andato a letto presto.', 'ma|*quindi|perché'], ['Ti telefono _ arrivo a casa.', '*quando|quindi|ma'], ['Ho studiato molto, _ ho sbagliato un esercizio.', 'perché|quindi|*ma']]), t([['Pioveva forte, _ siamo rimasti in casa.', 'perché|ma|*quindi'], ['Mi lavo i denti _ finisco di cenare.', 'ma|*quando|quindi'], ['La valigia è piccola, _ pesa molto.', '*ma|quindi|perché']]));
passo(FR, 'it3-ita-punteggiatura', '3:commas-in-lists', 'Dove vanno le virgole? Cerchia la riga scritta bene.', fr(['Compro uova farina, e zucchero.|*Compro uova, farina e zucchero.|Compro, uova farina e zucchero.', '*Marta, vieni a tavola!|Marta vieni, a tavola!|Marta vieni a, tavola!', 'Ho visto un asino due, capre e un gallo.|Ho visto, un asino due capre e un gallo.|*Ho visto un asino, due capre e un gallo.']), fr(['*Porto guanti, sciarpa e berretto.|Porto, guanti sciarpa e berretto.|Porto guanti sciarpa, e berretto.', 'Papà guarda che, luna!|Papà guarda, che luna!|*Papà, guarda che luna!', 'Mi servono, colla carta e forbici.|*Mi servono colla, carta e forbici.|Mi servono colla carta, e forbici.']));
passo(FR, 'it3-ita-punteggiatura', '3:dialogue-and-description', 'Dove vanno le virgolette? Cerchia la riga scritta bene.', fr(['*Il nonno disse: «Vieni qui!»|«Il nonno disse: Vieni qui!»|Il nonno «disse»: Vieni qui!', '«Ho fame disse Ivo.»|Ho fame «disse Ivo.»|*«Ho fame» disse Ivo.', '«La maestra chiese: Chi manca?»|*La maestra chiese: «Chi manca?»|La maestra «chiese: Chi manca?»']), fr(['«Il re gridò: Aprite!»|*Il re gridò: «Aprite!»|Il re «gridò»: Aprite!', '*«Ho freddo» disse Eva.|«Ho freddo disse Eva.»|Ho freddo «disse Eva.»', '«Il medico chiese: Dove fa male?»|Il medico «chiese: Dove fa male?»|*Il medico chiese: «Dove fa male?»']));

Object.assign(P, require('./it-math.js').P);   // the placement checks in matematica

module.exports = { P };
