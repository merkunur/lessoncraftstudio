/**
 * _no-lit-k-sider-e.js: the secret message of the kindergarten (K-857, batch no-lit-k). The secret message maker (G1-539)
 * prints whole sentences for first grade; here a picture of the key stands for one capital letter of two or three short words:
 * the child finds the picture and copies its letter, the adult reads the word aloud.
 */
'use strict';
const K = require('./_no-lit-k-kit.js');
const { SV, W, T } = K;
const { tegn, pickOf } = require('./_no-lit-k-deler.js');
const { P } = require('../../../data/literacy/no-lit-k.js');
/** the pictures of the key; none of them is a word of the messages */
const TEGN = ['sopp', 'eple', 'nøkkel', 'ugle', 'fisk', 'tomat', 'tromme', 'spade', 'paraply', 'banan', 'fly', 'gulrot'];
/** the height of a row on each level */
const ROW = { 1: 266, 2: 174, 3: 126 };
/** the words of five copies a level: each copy has words of its own */
const ORD = {
  1: [['SOL', 'IS'], ['BIL', 'KU'], ['MUS', 'TOG'], ['BOK', 'LUE'], ['HUS', 'SAU']],
  2: [['KATT', 'BOK', 'IS'], ['BALL', 'HUS', 'SKO'], ['HEST', 'SOL', 'KU'], ['KAKE', 'BÅT', 'TOG'], ['LØVE', 'MUS', 'OST']],
  3: [['VI', 'GÅR', 'UT'], ['KOM', 'OG', 'LEK'], ['HEI', 'PÅ', 'DEG'], ['DU', 'ER', 'SNILL'], ['DET', 'ER', 'KAKE']],
};
const picture = (w, px) => `<div data-vk-look="1" data-svk-again="1" style="line-height:0">${K.again(P(w), px)}</div>`;
/** key strip, then one row a word: pictures above empty boxes, the thing itself never beside its word */
function kode(e) {
  const ord = pickOf(ORD[e.lv], e.ctx), bokst = [...new Set(ord.join(''))], rng = SV.makeRng(`nok|kode|${e.lv}|${SV.noOf(e.ctx)}`), vis = rng.shuffle(TEGN.slice()).slice(0, bokst.length), nokkel = Object.fromEntries(rng.shuffle(bokst.slice()).map((b, i) => [b, vis[i]]));
  const rek = Object.entries(nokkel), kw = Math.min(92, Math.floor((W - 24 - (rek.length - 1) * 6) / rek.length)), rowH = ROW[e.lv], s = [0, 104, 82, 62][e.lv], px = [0, 104, 78, 54][e.lv];
  const key = `<div class="vk-row" data-nok-nokkel="1" style="display:flex;justify-content:center;gap:6px;width:${W}px;height:124px;box-sizing:border-box;padding:8px;background:${T.tealSoft};border-radius:14px;flex-shrink:0">${rek.map(([b, w]) => `<div data-dk-box data-nok-tegn="${w}" data-nok-bokstav="${b}" style="width:${kw}px;height:108px;box-sizing:border-box;background:#FFFFFF;border:2px solid #EADFCB;border-radius:10px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px">${picture(w, Math.min(kw - 14, 58))}${K.print(b, 28)}</div>`).join('')}</div>`;
  const rad = (w, i) => `<div class="vk-row" data-nok-ord="${i}" style="display:flex;align-items:center;gap:${e.lv === 3 ? 18 : 10}px;width:${W}px;height:${rowH}px;flex-shrink:0"><div data-dk-box style="width:46px;height:46px;border-radius:50%;border:2.4px solid ${T.ink};display:flex;align-items:center;justify-content:center;flex-shrink:0;background:#FFFFFF"><span style="font-family:'Nunito',sans-serif;font-weight:800;font-size:24px;color:${T.ink}">${i + 1}</span></div>${[...w].map((b) => `<div data-nok-kode="${nokkel[b]}" style="display:flex;flex-direction:column;align-items:center;gap:6px;flex-shrink:0">${picture(nokkel[b], px)}<div data-dk-box style="width:${s}px;height:${s}px;box-sizing:border-box;border:2.4px solid ${T.ink};border-radius:8px;background:#FFFFFF"></div></div>`).join('')}${e.lv < 3 ? `<div data-dk-box style="margin-left:auto;width:${W - 56 - 4 * (s + 10) - 10 + (e.lv === 1 ? s + 10 : 0)}px;height:${rowH - 16}px;box-sizing:border-box;border:2.4px dashed ${T.orange || '#F0784A'};border-radius:12px;padding:6px 10px;font-family:'Nunito',sans-serif;font-weight:700;font-size:15px;color:#6B6257">Tegn ordet</div>` : ''}</div>`;
  const stikk = e.lv < 3 ? ord.slice() : `${ord.join(' ')}${ord[0] === 'KOM' ? '!' : '.'}`;
  return { ord, html: `<div style="display:flex;flex-direction:column;gap:12px;width:${W}px">${key}${ord.map(rad).join('')}</div>`, h: 124 + ord.length * (rowH + 12), fasit: stikk };
}
const HOYDE = { 1: 124 + 2 * (12 + ROW[1]), 2: 124 + 3 * (12 + ROW[2]), 3: 124 + 3 * (12 + ROW[3]) };
const del = (e0) => ({ h: HOYDE[e0.lv], make: (e) => { const k = kode(e); return { html: k.html, say: [], key: k.fasit, namen: '', ord: k.ord }; } });
const FELLES = 'Bokstavene står i nøkkelen, så barnet trenger ikke å kunne dem fra før. Det holder å tegne av formen. Si gjerne lyden: «Dette er S, sss.»';
module.exports = {
  'K-857': {
    mode: 'kode', title: 'Hemmelig beskjed: bilder blir bokstaver', full: 'Barnet løser en hemmelig kode: Hvert bilde står for en bokstav. Det finner bildet i nøkkelen, skriver av bokstaven og får høre hvilket ord som gjemte seg der.', short: 'Finne bokstaven til et bilde og løse en hemmelig kode',
    maal: 'Å oppdage at bokstaver til sammen blir et ord eller en beskjed.', vite: FELLES,
    l: [
      { i: 'Finn bildet øverst. Skriv bokstaven under bildet.', zo: 'Pek på det første bildet i ordet. Hvor er det samme bildet øverst? Barnet skriver av bokstaven. Når ordet er ferdig, leser du det høyt, og barnet tegner det i ruta ved siden av.', etter: 'Skriv navnet ditt med den samme nøkkelen. Hvilke bokstaver mangler?', d: (e) => [del(e)] },
      { i: 'Løs koden. Skriv bokstavene. Hvilke tre ord er det?', zo: 'Barnet finner hvert bilde i nøkkelen og skriver av bokstaven. Les ordene høyt til slutt. Barnet tegner hvert ord i ruta ved siden av.', etter: 'Lag en egen kode for ordet «MOR» med tre nye bilder.', d: (e) => [del(e)] },
      { i: 'Løs koden og finn den hemmelige beskjeden.', t: 'Hemmelig beskjed: hva står det?', zo: 'Nå blir de tre ordene til én beskjed. Barnet finner bokstavene, og du leser beskjeden høyt. Hva vil dere svare?', etter: 'Gjem beskjeden et sted der en venn kan finne den.', d: (e) => [del(e), tegn('Svaret mitt', 130)] },
    ],
  },
};
