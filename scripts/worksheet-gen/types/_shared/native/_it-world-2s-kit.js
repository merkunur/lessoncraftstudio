/**
 * _it-world-2s-kit.js: the kit of the Italian science pages of the classe seconda (batch it-world-2s, Daily Teaching System, 2026-12-31).
 * Page, dealing of copies and parts are those of batch it-world-1 (_it-world-1-kit.js, required and never changed). The class 2 child
 * reads alone, so there is no STAMPATO MAIUSCOLO, and three parts are added: tab = a printed table with cells to fill, barre = strips of
 * boxes to colour after a number, testo = a reading text of a few sentences. New and borrowed drawings: _it-world-2s-disegni.js.
 */
'use strict';
const D = require('./_it-world-2s-disegni.js');
const K1 = require('./_it-world-1-kit.js');
const { S } = K1, { W, K, esc } = S;
const SOLO = 'I bambini leggono da soli le consegne; una parola difficile si spiega insieme.';

/** 'type|level' -> { question: the copy in which the right answer changes place } (rule 73; the gate looks for more) */
const GIRA = {
  'G1-074|2': { 'Fuori cadono palline di ghiaccio. Che cos’è?': 4 },
  'G2-066|2': { 'Perché fate la prova due volte?': 4 },
  'G2-066|3': { 'Perché cambiate una cosa sola?': 5, 'Dove vive il porcellino di terra?': 4 },
  'G2-067|1': { 'Con che cosa senti tu il profumo di un fiore?': 5 },
  'G2-071|2': { 'Quale vento arriva da sud-ovest?': 3 },
  'G2-071|3': { 'La tramontana viene da nord. Com’è di solito?': 4, 'Che cos’è il vento?': 3 },
  'G2-072|1': { 'Che cosa fa la corrente nel tostapane?': 5 },
  'G2-072|2': { 'Quale oggetto ha bisogno della corrente?': 4 },
  'G2-073|1': { 'La torcia non si accende più. Che cosa fai?': 5 },
  'G2-073|3': { 'Perché a scuola gli esperimenti si fanno con la pila?': 4, 'La pila perde un liquido. Che cosa fai?': 5 },
  'G2-081|1': { 'Come ascolti meglio i suoni del prato?': 5, 'Con che cosa senti se la foglia è liscia?': 5 },
  'G2-118|2': { 'Il cartello dice «divieto di balneazione». Che cosa vuol dire?': 5 },
  'G2-136|1': { 'Quale nuvola ti fa prendere l’ombrello?': 4 },
  'G2-136|2': { 'Che cosa promette il cielo rosso di sera?': 3 },
  'G2-283|2': { 'Piove forte. Su quale suolo resta la pozzanghera?': 4 },
  'G2-585|1': { 'Per un paio di stivali da pioggia': 5 },
  'G2-585|2': { 'Quale materiale asciuga bene il tavolo?': 5, 'Che cosa vuol dire impermeabile?': 4 },
  'G2-585|3': { 'Una pentola tutta di plastica': 5 },
  'G2-600|3': { 'Il frutto ha un guscio duro con dentro tanta aria e cade in mare.': 3 },
  'G2-601|1': { 'Dove abitano le api?': 3 },
  'G2-611|2': { 'La discesa è molto ripida.': 5, 'La palla è finita in strada.': 3 },
  'G2-611|3': { 'Come aiuti un amico che vuole attraversare con il rosso?': 4 },
  'G2-612|3': { 'Un amico ha mal di testa e la pelle rossa. Che cosa fate per prima cosa?': 4, 'Vedi un cane chiuso in un’auto al sole. Che cosa fai?': 3 },
  'G2-682|1': { 'Spingo il bicchiere giù, dritto.': 5, 'Inclino il bicchiere. Escono le bolle.': 5 },
  'G2-682|3': { 'Metto un palloncino dentro una bottiglia e soffio. Non si gonfia. Perché?': 4 },
  'G2-690|2': { 'Rovescio un bicchiere di succo. Che cosa fa il succo?': 3 },
  'G2-691|3': { 'Che cosa sono i granelli bianchi?': 4 },
  'G2-694|1': { 'Il rubinetto gocciola. Che cosa fai?': 4 },
  'G2-694|3': { 'Quando si spegne la luce?': 4 },
  'G2-698|2': { 'Da che cosa comincia ogni catena?': 5 },
  'G2-698|3': { 'La volpe mangia il coniglio. È cattiva?': 4 },
  'G2-699|2': { 'Devo portare le forbici in un’altra classe.': 3 },
  'G2-701|3': { 'Perché cambi una cosa sola alla volta?': 5 },
  'G2-702|1': { 'A che cosa servono i numeri nelle istruzioni?': 4, 'Che cosa leggi per prima cosa?': 5 },
  'G2-744|1': { 'Dov’è andata l’acqua?': 3 },
  'G2-744|3': { 'Che cos’è il vapore?': 4 },
  'G2-746|1': { 'Come sale in casa chi usa la carrozzina?': 5 },
  'G2-800|2': { 'Dove tossisci se non hai un fazzoletto?': 5, 'Quale alimento si fa con microbi utili?': 3, 'Che cosa fai con il fazzoletto usato?': 5 },
  'G2-802|2': { 'Dopo alcuni giorni vedi una macchia rossa. Che cosa fai?': 5 },
  'G2-802|3': { 'La puntura di zanzara prude. Che cosa fai?': 4 },
  'G2-884|2': { 'La minestra fuma ancora.': 3, 'Leggi e la stanza è quasi buia.': 5 },
  'G2-884|3': { 'Mario vede sfocata la lavagna. Che cosa lo aiuta?': 5 },
  'G2-900|2': { 'In classe l’aria è pesante. Che cosa fate?': 5 },
  'G2-900|3': { 'Che cosa deve essere uguale per i due cartoncini?': 4 },
  'G2-902|1': { 'Quale giornata è più fredda?': 4 },
  'G2-902|2': { 'Quale termometro segna la temperatura più bassa?': 4 },
};
/** 'type|level' -> how many draws are left out before the cards to ring are dealt, for the same reason */
const SALTA = { 'G2-742|2': 6, 'G2-696|2': 6 };
/** the parts that only these pages have */
function extra(c, id = '') {
  /** as in batch it-world-1, but in the copies of GIRA the right answer changes place, so that it never sits at one place in all copies */
  c.q = (h, pool, n, o = {}) => { const R = S.Q(pool.map(([q, a, w, f]) => ({ q, a, w, f: c.fig(f) })), n, c.ctx, c.key(), o.k || 0), G = GIRA[`${id}|${c.lv}`] || {}; for (const x of R) if (G[x.q] === c.no) { const j = (x.r + 1) % x.o.length; [x.o[x.r], x.o[j]] = [x.o[j], x.o[x.r]]; x.r = j; } return S.ask(h, R, o); };
  const sc = c.scegli; c.scegli = (...a) => { for (let i = SALTA[`${id}|${c.lv}`] || 0; i > 0; i--) c.key(); return sc(...a); };
  /** head: [corner, column …]; rows: [[label | [fig, label], cell …]]; a cell is a text or { k: answer }: then the child writes it; { v: 1 } is a line for something of the child's own */
  c.tab = (h, head, rows, { min = 44, max = 60, cw = 0, cle = '' } = {}) => {
    const n = rows.length, C = head.length - 1, w = cw || Math.min(150, Math.floor(420 / C)), lw = W - 32 - C * w, hh = Math.max(...head.map((x, i) => S.est(x, (i ? w : lw) - 6, 16))) * 20 + 10, m = Math.max(min, ...rows.map((r) => (Array.isArray(r[0]) ? 54 : 0)));
    let i = 0; const cell = (x) => (x && x.v ? `<div data-w2-vuota="1" style="width:${w - 30}px;height:30px;border-bottom:2px solid #8A8378"></div>` : x && typeof x === 'object' ? `<div data-c3-item="t${++i}" data-c3-key="${esc(x.k)}" class="s1-numbox" data-dk-box data-s1-num="1" style="width:${x.w || Math.min(w - 14, 64)}px;height:36px"></div>` : `<div class="w1-cap" data-dk-box style="width:${w - 6}px">${esc(x)}</div>`);
    const A = rows.flatMap((r) => { const l = (Array.isArray(r[0]) ? r[0][1] : r[0]).replace(/\.$/, ''); return r.slice(1).map((x, j) => (x && typeof x === 'object' && !x.v ? (l === '°C' ? `${head[j + 1]}: ${x.k} °C` : `${l}${C > 1 ? ', ' + head[j + 1] : ''}${C === 1 && /\?$/.test(l) ? '' : ':'} ${x.k}`) : null)).filter(Boolean); });
    return { kind: 'tab', h, min: hh + n * (m + 5), max: hh + n * (max + 5), w: n, key: cle || A.join(' · ') || (rows.some((r) => r.some((x) => x && x.v)) ? 'misure personali' : ''), words: rows.map((r) => r.map((x) => (Array.isArray(x) ? x[1] : x && x.k !== undefined ? '>' + x.k : x && x.v ? '' : x)).join(' ')),
      body: (px) => { i = 0; const rh = Math.floor((px - hh) / n) - 5; return `<div><div style="display:flex;align-items:center;padding:0 16px;height:${hh}px;flex-shrink:0">${head.map((x, j) => `<div class="w1-cap" data-dk-box style="width:${j ? w : lw}px;color:#1A6A5C;font-size:16px${j ? '' : ';text-align:left'}">${esc(x)}</div>`).join('')}</div>` + rows.map((r) => K.card(`<div style="display:flex;align-items:center;gap:10px;width:${lw}px">${Array.isArray(r[0]) && r[0][0] ? S.fig(c.fig(r[0][0]), Math.min(rh - 4, 74)) : ''}${S.flexSent(Array.isArray(r[0]) ? r[0][1] : r[0])}</div>` + r.slice(1).map((x) => `<div style="width:${w}px;display:flex;justify-content:center;align-items:center">${cell(x)}</div>`).join(''), '100%', rh, '', 'display:flex;align-items:center;padding:0 14px;margin-bottom:5px;flex-shrink:0;')).join('') + '</div>'; } };
  };
  /** strips of boxes; rows: [label, how many to colour, printed value]; one box is worth `unit` */
  c.barre = (h, rows, { max = 10, min = 40, top = 52, unit = 'caselle' } = {}) => {
    const n = rows.length, lw = Math.min(250, Math.max(...rows.map((r) => S.em(r[0] + (r[2] ? ' ' + r[2] : '')) * 17.6)) + 14), bw = Math.min(44, Math.floor((W - 30 - lw - 8) / max));
    return { kind: 'barre', h, min: n * (min + 5), max: n * (top + 5), w: n, key: rows.map((r) => `${r[0].replace(/:$/, '')}: ${r[1]} ${r[1] === 1 ? unit.replace(/e$/, 'a').replace(/i$/, 'o') : unit}`).join(' · '), words: rows.map((r) => r[0] + '>' + r[1]),
      body: (px) => { const rh = Math.floor((px - 6) / n) - 5; return '<div>' + rows.map((r, i) => K.card(`<div class="w1-cap" data-dk-box style="width:${lw}px;text-align:left">${esc(r[0])}${r[2] ? ' ' + esc(r[2]) : ''}</div><div data-c3-item="g${i + 1}" data-c3-key="${r[1]}" style="line-height:0"><svg xmlns="http://www.w3.org/2000/svg" width="${bw * max + 4}" height="30" viewBox="0 0 ${bw * max + 4} 30" data-lcs-prim="ns-art" data-w1-barre="${max}">${Array.from({ length: max }, (_, j) => `<rect x="${2 + j * bw}" y="2" width="${bw}" height="26" fill="#FFFFFF" stroke="#8A8378" stroke-width="1.6"/>`).join('')}</svg></div>`, '100%', rh, '', 'display:flex;align-items:center;gap:8px;padding:0 12px;margin-bottom:5px;flex-shrink:0;')).join('') + '</div>'; } };
  };
  /** a text the child reads alone; it has no number of its own */
  c.testo = (h, s, f, o) => ({ ...c.lis(h, s, f, o), plain: true });
  return c;
}
/** what a drawing must show, where a teacher can check it */
const DISEGNO = [[/ragno con le sue zampe/, 'otto zampe'], [/(coccinella|formica) con le sue zampe|Inventa un insetto/, 'sei zampe'], [/conta le zampe/, 'insetto sei zampe, ragno otto, chiocciola nessuna'],
  [/due bicchieri dopo che hai mescolato/, 'con zucchero o sale l’acqua è limpida; quello che non si scioglie sta sul fondo'], [/scatola della prova nuova/, 'metà al buio e metà alla luce, carta umida dappertutto'], [/Colora di giallo il posto dell’aria/, 'bicchiere dritto: giallo dentro il bicchiere, carta asciutta; bicchiere inclinato: bolle, acqua dentro, carta bagnata'],
  [/bicchiere capovolto nell’acqua/, 'aria nel bicchiere, carta asciutta'], [/prima e dopo il filtro/, 'prima acqua marrone con foglie, dopo acqua più chiara'], [/pianta del vaso 3/, 'lunga e pallida'], [/vaso con la pianta più sana/, 'il vaso con luce e acqua'], [/una pianta secca e una verde/, 'quella secca non ha avuto acqua'],
  [/i segni di gesso/, 'i segni stanno intorno all’acqua rimasta'], [/catena con tre anelli/, 'comincia da una pianta, per esempio: erba, lepre, volpe'], [/seme che galleggia/, 'per esempio la noce di cocco'], [/seme che vola/, 'per esempio acero, tarassaco o betulla'], [/animale che porta un seme/, 'per esempio lo scoiattolo con la ghianda'],
  [/macchina semplice della scuola/, 'per esempio la porta (leva), lo scivolo (piano inclinato) o le forbici (due leve)'], [/macchina semplice di casa tua/, 'per esempio l’apribottiglie (leva) o le rotelle di una sedia (ruota)'], [/mucchietto di farina e, accanto/, 'il mucchietto ha la punta, la goccia si allarga']];
/** an exercise whose answer is the child's own says so in the key */
function senza(id, lv, o) {
  const P = Array.isArray(o) ? o : o.parts;
  P.filter((q) => q && q.h && !q.plain && !q.key).forEach((q) => { if (process.env.W2S_SENZA) console.log(id + " L" + lv + " " + q.kind + ": " + q.h); const d = DISEGNO.find((x) => x[0].test(q.h)); q.key = q.kind === 'draw' ? (d ? 'disegno: ' + d[1] : 'disegno personale') : 'scelta personale'; });
  return o;
}
function buildPage(p, difficulty, ctx) {
  const r = K1.buildPage({ ...p, lv: (lv, c) => senza(p.id, lv, p.lv(lv, extra(c, p.id))) }, difficulty, ctx), da = K1.typo('>' + K1.LES + '<').slice(1, -1);
  r.extraPages.forEach((x) => { x.bodyHtml = x.bodyHtml.replace(da, SOLO); });
  return r;
}
module.exports = { ...K1, buildPage, extra, D, SOLO };
