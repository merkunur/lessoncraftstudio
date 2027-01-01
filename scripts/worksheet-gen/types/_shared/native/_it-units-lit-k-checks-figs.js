/** Figures of the observations of the 5-year-olds and of the first checks of classe prima, i discorsi e le parole / italiano (it-units-lit-k1, 2026-12-31): pictures of the library by their Italian word, the drawings of the
 *  Italian pages for the scuola dell'infanzia, dots for claps, lines and shapes, a name tag. Every drawing is a function: nothing is read when the file loads. */
'use strict';
const kit = () => require('./_it-lit-k-kit.js');
const INK = '#2B2622', OR = '#E8743B', BL = '#2F6FD0';
/** a word of data/literacy/it-lit-k.js, a drawing d:…, or a path theme/file */
const at = (w) => (/^d:|\//.test(w) ? w : kit().D.P(w));
const pic = (w, px = 58) => kit().pic(at(w), px);
const row = (ws, px = 46) => `<div style="display:flex;gap:7px;padding:4px 8px;border:2px solid #C8BFAE;border-radius:12px;background:#FFFDF8;line-height:0">${ws.map((w) => pic(w, px)).join('')}</div>`;
const lead = (w, px = 54) => `<div style="display:inline-flex;padding:4px 8px;border:2px solid #C8BFAE;border-radius:12px;background:#FFFDF8;line-height:0">${pic(w, px)}</div>`;
const dots = (n) => `<svg width="${14 + n * 18}" height="32" viewBox="0 0 ${14 + n * 18} 32" aria-hidden="true">${Array.from({ length: n }, (_, i) => `<circle cx="${16 + i * 18}" cy="16" r="6.6" fill="${OR}"/>`).join('')}</svg>`;
const svg = (inner, w = 58) => `<svg width="${w}" height="${w}" viewBox="0 0 100 100" aria-hidden="true">${inner}</svg>`;
const D = { giu: 'M50 10 V90', piana: 'M8 50 H92', obliqua: 'M20 88 L80 12', croce: 'M50 12 V88 M12 50 H88', denti: 'M6 72 L21 30 L36 72 L51 30 L66 72 L81 30 L94 72', onda: 'M6 50 Q17 22 28 50 T50 50 T72 50 T94 50',
  cerchio: 'M50 14 A36 36 0 1 0 50.1 14', quadrato: 'M17 17 H83 V83 H17 Z', triangolo: 'M50 14 L88 84 H12 Z', spirale: 'M50 50 C50 44 58 44 59 51 C60 61 44 63 41 51 C38 36 62 32 68 49 C73 69 38 76 31 52 C25 26 68 18 78 47 C84 74 52 90 34 82', occhielli: 'M6 66 C22 66 36 56 34 38 C32 24 18 26 19 40 C20 58 40 66 54 62 C66 58 68 46 66 36 C64 24 50 26 51 40 C52 58 76 68 94 64' };
const line = (k) => svg(`<path d="${D[k]}" fill="none" stroke="${BL}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`);
/** a name tag; the name is written by the style sheet (.fkm-w), because it is not an answer */
const tag = (n) => `<span class="fkm-w" data-w="${n}" style="box-sizing:border-box;display:inline-block;padding:0 16px;height:44px;border:2.5px solid ${INK};border-radius:9px;background:#FFF3C4;text-align:center;font:800 27px/39px Nunito,sans-serif;letter-spacing:3px;color:${INK}"></span>`;
module.exports = { pic, row, lead, dots, line, tag };
