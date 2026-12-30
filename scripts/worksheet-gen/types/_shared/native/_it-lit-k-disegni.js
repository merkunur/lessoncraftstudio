/**
 * _it-lit-k-disegni.js: the drawings of the Italian pages for the last year of the scuola dell'infanzia (batch it-lit-k, Daily Teaching
 * System, 2026-12-30). Scenes and things without words come from the Danish, Finnish, Norwegian and French sister batches; here stand
 * the things that carry words or belong to Italy: the signs of an Italian town, an Italian keyboard, the characters of the tales, and
 * the few pictures the library does not hold. Pure functions; library pictures are read only when a page is built.
 */
'use strict';
const DA = require('./_da-lit-k-art.js');
const { FI, NO, FA, A, T, OUT, sq, pics } = DA;
const { R, E, L, F, circ, f1, wall, yard, ki } = FA;
const { P } = require('../../../data/literacy/it-lit-k.js');
const UNO = require('./_it-lit-1-disegni.js').DRAWN;
const TX = (x, y, s, px, c = OUT, extra = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="'Nunito',sans-serif" font-weight="800" font-size="${px}" fill="${c}"${extra}>${s}</text>`;
/** the children of the batch and the figures of the kit */
const BARN = { Giulia: 'lea', Sofia: 'ines', Tommaso: 'noe', Leonardo: 'malo', Blessing: 'awa', Aisha: 'jeanne', Omar: 'karim' };
const HODE = (n, px) => FA.HEAD(BARN[n], px);

/* ================================================================ signs of an Italian town: words in capitals, official shapes */
const targa = (t, bg, c = '#FFFFFF', px = 21, y = 57) => R(3, 32, 94, 36, bg, 4, 2.4) + TX(50, y, t, px, c);
const SEGNO = {
  farmacia: () => F('M38,4 H62 V22 H80 V44 H62 V62 H38 V44 H20 V22 H38 Z', '#1E9E57', 2.4) + F('M44,11 H56 V29 H73 V37 H56 V55 H44 V37 H27 V29 H44 Z', '#FFFFFF', 0) + R(3, 70, 94, 25, '#FFFFFF', 4, 2.2) + TX(50, 88, 'FARMACIA', 14.6, '#157A42'),
  scuola: () => R(3, 34, 94, 32, '#F6E3A8', 3, 2.4) + TX(50, 57, 'SCUOLA', 19, '#7A3F1D') + L('M10,34 V22 M90,34 V22 M10,66 V78 M90,66 V78', '#9A8F80', 3),
  stop: () => F('M30,4 H70 L96,30 V70 L70,96 H30 L4,70 V30 Z', '#D0202A', 2.4) + F('M32,9 H68 L91,32 V68 L68,91 H32 L9,68 V32 Z', '#FFFFFF', 0) + F('M33,12 H67 L88,33 V67 L67,88 H33 L12,67 V33 Z', '#D0202A', 0) + TX(50, 58.6, 'STOP', 24, '#FFFFFF'),
  bar: () => R(14, 12, 72, 40, '#7A3F1D', 8, 2.4) + TX(50, 42, 'BAR', 27, '#FFF3D6') + F('M32,60 H64 V74 Q62,90 48,90 Q34,90 32,74 Z', '#FFFFFF', 2.4) + `<path d="M64,64 q13,-1 11,9 q-2,9 -13,7" fill="none" stroke="${OUT}" stroke-width="3"/>` + L('M24,94 H72', OUT, 3),
  pane: () => R(8, 18, 84, 64, '#E9B95C', 10, 2.4) + TX(50, 44, 'PANE', 24, '#6B3A12') + F('M24,64 Q24,52 38,52 H64 Q78,52 78,64 Q78,74 64,74 H38 Q24,74 24,64 Z', '#C67B34', 2.2) + L('M38,56 l6,12 M50,56 l6,12 M62,56 l6,12', '#8A4B1A', 2.4),
  uscita: () => R(3, 22, 94, 56, '#1E9E57', 3, 2.4) + TX(50, 71, 'USCITA', 18, '#FFFFFF') + circ(44, 31, 4.4, '#FFFFFF').replace(/stroke="[^"]*"/, 'stroke="none"') + L('M42,37 L38,46 L46,51 M38,46 L31,52 M41,39 L50,43 M41,39 L33,41', '#FFFFFF', 3.6) + L('M62,40 H78 M72,34 L79,40 L72,46', '#FFFFFF', 3.4) + R(15, 28, 13, 25, '#FFFFFF', 1, 0),
  bagno: () => R(10, 6, 80, 88, '#2F6FB0', 6, 2.4) + TX(50, 86, 'BAGNO', 17.6, '#FFFFFF') + '<g fill="#FFFFFF"><circle cx="33" cy="19" r="6"/><path d="M26,28 H40 V48 H37 V66 H29 V48 H26 Z"/><circle cx="67" cy="19" r="6"/><path d="M62,28 H72 L78,50 H71 V66 H63 V50 H56 Z"/></g><path d="M50,14 V66" stroke="#FFFFFF" stroke-width="1.8"/>',
  posta: () => R(6, 12, 88, 76, '#F5C518', 5, 2.4) + TX(50, 40, 'POSTA', 21, '#14438A') + R(26, 50, 48, 30, '#FFFFFF', 2, 2.2) + L('M26,51 L50,68 L74,51', OUT, 2.2),
  bus: () => L('M50,58 V98', '#7C858C', 5) + R(10, 4, 80, 58, '#1F5FA8', 5, 2.4) + TX(50, 30, 'BUS', 24, '#FFFFFF') + R(26, 36, 48, 18, '#FFFFFF', 3, 0) + '<g fill="#1F5FA8"><rect x="30" y="39.5" width="9" height="6"/><rect x="42" y="39.5" width="9" height="6"/><rect x="54" y="39.5" width="9" height="6"/><circle cx="36" cy="54" r="3.6"/><circle cx="63" cy="54" r="3.6"/></g>',
  mercato: () => F('M10,20 H90 L96,40 H4 Z', '#D9534F', 2.4) + F('M27,20 H43 L41,40 H22 Z M57,20 H73 L78,40 H59 Z', '#FFFFFF', 0) + L('M10,20 H90 L96,40 H4 Z', OUT, 2.4) + R(4, 46, 92, 26, '#FFFFFF', 3, 2.2) + TX(50, 65, 'MERCATO', 15.4, '#A3302B') + circ(24, 85, 9, '#D9534F') + circ(50, 85, 9, '#F0A23A') + circ(76, 85, 9, '#7DB36B'),
};
/* ================================================================ things the library does not hold */
const cerchio = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#F2784B" stroke-width="3.4" stroke-dasharray="7 4"/>`;
const vetro = (x, y, w, h, livello, c = '#CDEAF6') => F(`M${x},${y} H${x + w} L${x + w - 5},${y + h} H${x + 5} Z`, '#F4FAFD', 2.2) + (livello ? F(`M${f1(x + 1.4 + (1 - livello) * 3)},${f1(y + h * (1 - livello))} H${f1(x + w - 1.4 - (1 - livello) * 3)} L${x + w - 6},${y + h - 2} H${x + 6} Z`, c, 0) : '');
const corona = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">` + F('M-15,0 L-17,-17 L-8,-8 L0,-20 L8,-8 L17,-17 L15,0 Z', '#F4C542', 1.8) + circ(-17, -18, 2.2, '#D9534F') + circ(0, -21, 2.4, '#4A7BD0') + circ(17, -18, 2.2, '#D9534F') + '</g>';
const adulto = (o) => FA.adulte(o);
/** the head of a grown-up at y: 98, s: .92 stands at about y = 24, that of a child at y: 97, s: .98 at about y = 49 */
const COSA = {
  siepe: () => F('M4,90 V52 Q4,38 16,40 Q20,26 34,32 Q44,20 56,30 Q70,22 78,36 Q96,34 96,52 V90 Z', '#4F9A4B', 2.6) + [[18, 56], [34, 46], [52, 50], [70, 46], [84, 60], [26, 72], [46, 68], [64, 66], [80, 78], [14, 82], [38, 84], [58, 82]].map(([x, y]) => L(`M${x - 5},${y} q5,-7 10,0`, '#2F7033', 2.4)).join('') + L('M2,92 H98', '#B98544', 3),
  re: () => `<path d="M30,48 Q10,96 14,98 H86 Q90,96 70,48 Z" fill="#B3262E" stroke="${OUT}" stroke-width="2"/>` + adulto({ skin: 's2', hair: 'short', hairColor: 'grey', beard: true, top: 'purple', bottomColor: 'navy', x: 50, y: 98, s: 0.84, mood: 'smile' }),
  portaombrelli: () => `<g transform="rotate(-9 44 40)">${L('M44,8 V60', '#7A4A26', 3)}<path d="M44,8 q0,-7 -7,-6 q-5,1 -4,6" fill="none" stroke="#7A4A26" stroke-width="3.4" stroke-linecap="round"/>${F('M36,18 L44,14 L52,18 L49,62 H39 Z', '#D9534F', 1.8)}</g><g transform="rotate(10 60 40)">${L('M60,6 V60', OUT, 3)}<path d="M60,6 q0,-6 6,-5 q5,1 4,6" fill="none" stroke="${OUT}" stroke-width="3.4" stroke-linecap="round"/>${F('M52,17 L60,13 L68,17 L65,62 H55 Z', '#3D8DB5', 1.8)}</g>` + F('M26,48 H76 L71,94 H31 Z', '#C9D3DA', 2.4) + `<ellipse cx="51" cy="48" rx="25" ry="5" fill="none" stroke="${OUT}" stroke-width="2.4"/>` + L('M29,64 H73 M30.6,80 H71.4', '#8B9AA5', 2.6),
  asciugamano: () => L('M8,16 H92', '#9AA7B0', 6) + circ(8, 16, 4.4, '#7C8890') + circ(92, 16, 4.4, '#7C8890') + F('M22,13 Q22,9 27,9 H73 Q78,9 78,13 V82 H22 Z', '#58B4C4', 2.4) + '<path d="M23,60 H77 M23,68 H77" stroke="#FFFFFF" stroke-width="4"/>' + L('M26,82 v8 M34,82 v8 M42,82 v8 M50,82 v8 M58,82 v8 M66,82 v8 M74,82 v8', '#3C93A3', 2.8) + L('M30,20 V54 M70,20 V54', '#3C93A3', 1.6),
  salvagente: () => circ(50, 50, 42, '#FFFFFF').replace(/stroke-width="[^"]*"/, 'stroke-width="2.6"') + [0, 90, 180, 270].map((a) => `<path transform="rotate(${a} 50 50)" d="M36,10.4 A42,42 0 0 1 64,10.4 L57,30.2 A21,21 0 0 0 43,30.2 Z" fill="#F2784B" stroke="${OUT}" stroke-width="1.6"/>`).join('') + circ(50, 50, 20, '#FFFFFF').replace(/stroke-width="[^"]*"/, 'stroke-width="2.6"'),
  portachiavi: () => `<circle cx="50" cy="22" r="16" fill="none" stroke="#9AA7B0" stroke-width="5"/>` + `<g transform="rotate(24 44 36)">${circ(42, 48, 10, '#F4C542')}<circle cx="42" cy="46" r="3.4" fill="#FFFFFF" stroke="${OUT}" stroke-width="1.4"/>${F('M39,57 H45 V88 H39 Z', '#F4C542', 1.8)}${F('M45,74 h7 v5 h-7 Z M45,82 h7 v5 h-7 Z', '#F4C542', 1.6)}</g>` + `<g transform="rotate(-22 58 36)">${F('M60,38 L63.6,48.6 L75,48.8 L66,55.6 L69.2,66.6 L60,60 L50.8,66.6 L54,55.6 L45,48.8 L56.4,48.6 Z', '#D9534F', 1.8)}</g>`,
  valigia: () => `<path d="M36,30 V18 Q36,12 42,12 H58 Q64,12 64,18 V30" fill="none" stroke="#6B4426" stroke-width="5"/>` + R(8, 30, 84, 58, '#B5713A', 7, 2.4) + R(22, 30, 8, 58, '#7D4A22', 0, 1.6) + R(70, 30, 8, 58, '#7D4A22', 0, 1.6) + R(42, 50, 16, 10, '#F4C542', 2, 1.8),
  pianta: () => F('M30,62 H70 L64,94 H36 Z', '#C9693B', 2.4) + R(26, 55, 48, 10, '#D9804F', 2, 2.2) + L('M50,56 V22 M50,46 Q38,42 32,30 M50,42 Q62,38 68,26', '#3C7A3D', 3) + [[50, 16, 0], [30, 24, -40], [70, 20, 40], [38, 42, -80], [64, 40, 80]].map(([x, y, a]) => `<g transform="translate(${x} ${y}) rotate(${a})">${F('M0,12 Q-10,0 0,-13 Q10,0 0,12 Z', '#5FAF5B', 1.8)}</g>`).join(''),
  piantapiede: () => F('M34,92 Q24,86 28,70 Q32,56 26,42 Q22,26 38,24 Q58,20 68,34 Q74,46 66,58 Q60,68 64,80 Q64,96 48,96 Q40,96 34,92 Z', '#F2C39B', 2.4) + [[29, 14, 8.4], [43, 11, 6.2], [54, 13, 5.6], [63, 18, 5.2], [71, 25, 4.6]].map(([x, y, r]) => circ(x, y, r, '#F2C39B')).join('') + F('M36,38 Q48,34 60,42 Q56,52 46,50 Q36,48 36,38 Z M40,78 Q48,72 57,80 Q54,90 47,90 Q41,88 40,78 Z', '#E5A57B', 0),
  spinarosa: () => L('M44,98 Q56,60 48,22', '#3C7A3D', 9) + L('M44,98 Q56,60 48,22', '#5FAF5B', 5.6) + F('M50,72 L72,60 L53,58 Z M46.6,84 L28,72 L50,70 Z', '#8A5A2B', 1.8) + F('M52,48 L70,36 L50,35 Z', '#8A5A2B', 1.8) + `<g transform="translate(26 44) rotate(-50)">${F('M0,16 Q-11,0 0,-15 Q11,0 0,16 Z', '#5FAF5B', 1.8)}</g>` + F('M34,16 Q36,2 48,6 Q62,0 64,16 Q62,28 49,28 Q36,28 34,16 Z', '#D9405A', 2.2) + L('M42,14 Q49,6 56,14 Q52,22 45,18', '#9C2440', 2) + cerchio(64, 59, 15),
  spinapresa: () => `<path d="M50,58 Q50,80 66,84 T96,96" fill="none" stroke="${OUT}" stroke-width="7" stroke-linecap="round"/>` + '<path d="M50,58 Q50,80 66,84 T96,96" fill="none" stroke="#F4F4F2" stroke-width="3.6" stroke-linecap="round"/>' + [36, 50, 64].map((x) => R(x - 2.8, 4, 5.6, 24, '#C9D3DA', 2.4, 1.8)).join('') + F('M24,28 H76 V40 Q76,60 58,62 H42 Q24,60 24,40 Z', '#FFFFFF', 2.6) + L('M34,38 H66', '#C9C2B4', 2.4),
  bicchiererotto: () => `<ellipse cx="50" cy="80" rx="42" ry="12" fill="#CDEAF6" stroke="#7FB8D2" stroke-width="2"/>` + F('M20,74 L30,46 L38,56 L44,42 L50,62 L44,80 Z', '#F4FAFD', 2.2) + F('M58,84 L64,64 L72,72 L80,60 L84,82 Z', '#F4FAFD', 2.2) + F('M50,30 L58,34 L52,42 Z M14,54 L20,60 L12,64 Z M80,38 L87,44 L79,49 Z', '#F4FAFD', 1.8),
  blocchi: () => [[10, 78, '#D9534F', -8], [38, 80, '#F4C542', 10], [70, 78, '#4A7BD0', 6], [24, 58, '#6BB36B', 24], [58, 56, '#8E6CC5', -18]].map(([x, y, c, a]) => `<g transform="rotate(${a} ${x + 9} ${y + 9})">${R(x, y, 18, 18, c, 2, 2)}</g>`).join('') + L('M2,98 H98', '#CDB892', 2.4),
  torrestorta: () => [[41, 80, 0, '#D9534F'], [43, 64, 3, '#F4C542'], [47, 48, 7, '#4A7BD0'], [52, 32, 12, '#6BB36B'], [59, 16, 18, '#8E6CC5']].map(([x, y, a, c]) => `<g transform="rotate(${a} ${x + 8.5} ${y + 8})">${R(x, y, 17, 16.4, c, 1.5, 2)}</g>`).join('') + L('M20,97 H92', '#CDB892', 2.4) + L('M84,22 q8,8 8,18 M90,14 q9,10 9,22', '#F2784B', 2.6),
  cappuccetto: () => F('M33,50 Q20,84 22,95 Q50,101 78,95 Q80,84 67,50 Z', '#C8202C', 2) + ki('lea', { x: 50, y: 97, s: 0.98, top: 'white', bottom: 'skirt', bottomColor: 'blue', mood: 'smile' }) + `<path d="M70,78 Q71,60 80,60 Q89,60 90,78" fill="none" stroke="#8A5A2B" stroke-width="3"/>` + F('M66,78 H94 L90,95 H70 Z', '#D9A860', 2) + L('M68,84 H92 M69,90 H91', '#A8743A', 1.8) + F('M68,78 Q74,70 80,74 Q87,69 92,78 Z', '#FFFFFF', 1.8),
  cenerentola: () => FA.person({ age: 'adult', skin: 's2', hair: 'bun', hairColor: 'blond', top: 'blue', bottom: 'dress', bottomColor: 'blue', x: 40, y: 98, s: 0.9, mood: 'smile' }).svg + `<g transform="translate(76 74)">${F('M-17,2 Q-17,-10 -12,-14 Q-8,-4 4,2 Q16,6 17,12 Q10,16 -2,12 Q-10,9 -13,6 L-13,16 H-16.6 Z', '#D8F0F8', 2)}${L('M-9,-2 Q0,5 10,8', '#FFFFFF', 2)}${L('M12,-10 l0,-8 M8,-14 h8 M-20,-18 v-6 M-23,-21 h6', '#F4C542', 2.2)}</g>`,
  biancaneve: () => FA.person({ age: 'adult', skin: 's1', hair: 'short', hairColor: 'black', top: 'coral', bottom: 'dress', bottomColor: 'white', x: 42, y: 98, s: 0.9, mood: 'smile', ra: [9, -4, 17, -8] }).svg,
  cacciatore: () => adulto({ skin: 's3', hair: 'short', hairColor: 'brown', beard: true, top: 'green', bottomColor: 'khaki', x: 50, y: 98, s: 0.92, mood: 'smile' }),
  gattostivali: () => F('M66,66 Q92,60 86,34 Q84,26 78,30 Q82,50 62,56 Z', '#E8963C', 2.2) + F('M36,48 Q32,80 38,84 H64 Q70,80 65,48 Z', '#E8963C', 2.4) + F('M43,56 Q50,52 58,56 L56,80 H45 Z', '#FBE3C2', 0) + F('M36,76 H49 V90 Q42,96 27,95 Q26,88 36,86 Z M52,76 H65 V86 Q76,88 75,95 Q60,96 52,90 Z', '#8A3B1E', 2.2) + R(33.4, 72, 17, 6, '#A9532C', 2, 1.8) + R(50.6, 72, 17, 6, '#A9532C', 2, 1.8) + F('M34,54 Q22,60 24,68 M66,54 Q78,58 77,66', 'none', 0) + L('M37,54 Q26,60 27,68 M64,54 Q74,60 73,68', OUT, 8.4) + L('M37,54 Q26,60 27,68 M64,54 Q74,60 73,68', '#E8963C', 4.8) + F('M30,34 L30,20 L40,26 Z M70,34 L70,20 L60,26 Z', '#E8963C', 2) + E(50, 37, 21, 16, '#E8963C', 2.4) + F('M22,24 Q50,12 78,24 Q74,30 50,26 Q26,30 22,24 Z', '#2E5AA8', 2.2) + F('M34,21 Q36,4 50,5 Q64,4 66,21 Q50,15 34,21 Z', '#2E5AA8', 2.2) + F('M62,14 Q78,-2 90,8 Q80,16 66,20 Z', '#D9534F', 1.8) + circ(42, 36, 2.8, OUT) + circ(58, 36, 2.8, OUT) + F('M47,41.6 H53 L50,45 Z', '#D9727F', 1.2) + L('M50,45 V47 M44,48 Q47,50 50,47 Q53,50 56,48 M34,42 L22,40 M34,45 L23,48 M66,42 L78,40 M66,45 L77,48', OUT, 1.6),
};
/* after the review of 2026-12-30: a folded paper boat, a green cricket, the ant's little case, the burrow, a pot full to the brim */
Object.assign(COSA, {
  barchettacarta: () => F('M4,78 q8,-8 16,0 t16,0 t16,0 t16,0 t16,0 t14,-2 V94 H4 Z', '#BFE1F2', 0) + F('M50,14 L74,60 H26 Z', '#FFFFFF', 2.4) + F('M50,14 L74,60 H50 Z', '#DCE3E8', 0) + L('M50,14 L74,60 H26 Z M50,14 V60', OUT, 2.2) + F('M6,50 L32,60 H68 L94,50 L78,82 H22 Z', '#FFFFFF', 2.4) + F('M68,60 L94,50 L78,82 Z', '#DCE3E8', 0) + L('M6,50 L32,60 H68 L94,50 L78,82 H22 Z M32,60 L22,82 M68,60 L78,82', OUT, 2.2) + L('M4,84 q8,-8 16,0 t16,0 t16,0 t16,0 t16,0 t12,-2', '#5E9CC4', 3.2),
  grilloverde: () => L('M4,90 H96', '#B9D9A0', 4) + L('M24,40 Q16,16 4,12 M30,38 Q30,14 20,6', OUT, 2.4) + L('M62,60 L78,24 L92,86', OUT, 9) + L('M62,60 L78,24 L92,86', '#4E9A45', 5.4) + F('M36,48 Q66,34 94,66 Q70,76 42,72 Z', '#7CC36B', 2.4) + F('M42,46 Q70,38 94,64 Q70,64 44,60 Z', '#4E9A45', 2) + E(30, 52, 17, 16, '#7CC36B', 2.4) + circ(24, 48, 4.6, '#FFFFFF') + circ(23, 49, 2, OUT) + L('M20,59 Q26,64 32,60', OUT, 2.2) + L('M44,70 L38,88 M56,72 L54,88', OUT, 7) + L('M44,70 L38,88 M56,72 L54,88', '#4E9A45', 3.8),
  valigetta: () => `<path d="M54,52 V44 Q54,38 60,38 H76 Q82,38 82,44 V52" fill="none" stroke="#6B4426" stroke-width="4.4"/>` + R(42, 52, 54, 38, '#D9705A', 5, 2.4) + L('M42,68 H96', '#8F3B2A', 2.2) + R(64, 63, 10, 9, '#F4C542', 1.6, 1.8) + L('M4,92 H98', '#CDB892', 2.6),
  tana: () => F('M2,94 V58 Q18,20 52,18 Q86,20 98,58 V94 Z', '#C79A63', 2.4) + F('M2,58 Q18,20 52,18 Q86,20 98,58 Q84,46 74,50 Q62,38 50,46 Q36,36 26,50 Q14,46 2,58 Z', '#7DB36B', 2.2) + F('M26,94 V74 Q28,52 50,52 Q72,52 74,74 V94 Z', '#4A2F1B', 2.4) + L('M10,72 h7 M84,70 h7 M14,84 h6 M82,86 h6', '#96683A', 2.6) + L('M12,36 q-3,-8 -7,-10 M14,34 q1,-8 5,-11 M86,34 q-1,-8 -5,-11 M88,36 q3,-7 7,-9', '#4F8A3E', 2.6) + L('M2,95 H98', '#96683A', 3),
});
/** a cap drawn on the head: where the head stands is measured on the rendered figure */
const CAPPE = {
  cappuccetto: F('M27,50 Q24,20 50,18 Q76,20 73,50 Q70,66 62,68 Q69,56 67,44 Q64,31 50,31 Q36,31 33,44 Q31,56 38,68 Q30,66 27,50 Z', '#C8202C', 2) + F('M46,68 L40,64 L41,73 Z M54,68 L60,64 L59,73 Z', '#8F1720', 1.4) + circ(50, 68.6, 2.6, '#8F1720'),
  re: corona(50, 19.4, 0.8),
  cacciatore: F('M30,15 Q50,8 70,15 Q68,20 50,17 Q32,20 30,15 Z', '#3F5B34', 1.8) + F('M37,13 Q38,1 50,1.6 Q62,1 63,13 Q50,9 37,13 Z', '#3F5B34', 1.8) + F('M59,9 Q66,-3 73,-1 Q71,8 61,12 Z', '#D9534F', 1.4),
};
const COMPOSTE = {
  porcellini: [['farm animals/pig', 0, 6, 48], ['farm animals/pig', 50, 4, 48], ['farm animals/pig', 24, 48, 50]],
  colloGiraffa: [['zoo animals/giraffe', 6, 2, 94]], colloBottiglia: [['kitchen tools/bottle', 4, 2, 92]], linguaScarpa: [['sachunterricht/gympasko', 2, 4, 96]],
  valigetta: [['insects and bugs/ant', 0, 38, 52]], tana: [['sachunterricht/topo-selvatico', 27, 56, 46]], pentolapiena: [['kitchen tools/pot', 4, 6, 92]], scarpe: [['sachunterricht/gympasko', 0, -6, 62], ['sachunterricht/gympasko', 34, 36, 64]],
  biancaneve: [['fruits/apple', 62, 44, 30]],
  gattopesce: [['animals/cat', 2, 12, 50], ['ocean life/fish', 48, 34, 50]],
};
const SOPRA = { colloGiraffa: cerchio(47, 48, 15), colloBottiglia: cerchio(50, 19, 13), linguaScarpa: cerchio(38, 30, 13), pentolapiena: `<ellipse cx="50" cy="31" rx="33.5" ry="8" fill="#E0A800" stroke="#8C5A2B" stroke-width="1.4"/><path d="M30,30.4 h8 M44,34.6 h8 M58,29.6 h8 M46,27.4 h5 M68,33 h5" stroke="#4E8A3C" stroke-width="2.6" stroke-linecap="round"/><circle cx="40" cy="28.6" r="2.3" fill="#D9661C"/><circle cx="57" cy="34.2" r="2.3" fill="#D9661C"/><circle cx="72" cy="29.6" r="2" fill="#D9661C"/><path d="M38,18 q-5,-6 0,-11 M50,17 q-5,-6 0,-12 M62,18 q-5,-6 0,-11" fill="none" stroke="#8A8276" stroke-width="2.6" stroke-linecap="round"/>` };
const cosa = (id, px) => { const base = (COSA[id] ? COSA[id]() : '') + (CAPPE[id] || ''); const h = COMPOSTE[id] ? pics('it-' + id, px, COMPOSTE[id], base) : sq(px, base); return SOPRA[id] ? h.replace(/<\/div>$/, `<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}" viewBox="0 0 100 100" style="position:absolute;left:0;top:0">${SOPRA[id]}</svg></div>`) : h; };

/* ================================================================ before, while, after: three pictures of one act */
const foglio = (x = 14, y = 22, w = 72, h = 62) => R(x, y, w, h, '#FFFFFF', 1, 2.4);
const sole = (x, y, r, n = 8) => circ(x, y, r, '#F4C542') + Array.from({ length: n }, (_, i) => { const a = i * Math.PI / 4, c = Math.cos(a), s = Math.sin(a); return L(`M${f1(x + c * (r + 4))},${f1(y + s * (r + 4))} L${f1(x + c * (r + 10))},${f1(y + s * (r + 10))}`, '#F0A23A', 3); }).join('');
const pastello = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})">${R(-4, -34, 8, 26, '#F0A23A', 1, 1.8)}${F('M-4,-8 L0,2 L4,-8 Z', '#F6D9A8', 1.8)}</g>`;
const candela = (y = 40) => R(41, y, 18, 92 - y, '#F28CA8', 2, 2.2) + L(`M41,${y + 12} L59,${y + 20} M41,${y + 28} L59,${y + 36}`, '#FFFFFF', 3.4) + L(`M50,${y} V${y - 7}`, OUT, 2.4) + L('M26,94 H74', '#C9B79A', 4);
const cubo = (x, y, c, a = 0) => `<g transform="rotate(${a} ${x + 11} ${y + 11})">${R(x, y, 22, 22, c, 2, 2.2)}</g>`;
const bottiglia = (l) => F('M-9,-30 H9 V-18 Q17,-12 17,0 V34 H-17 V0 Q-17,-12 -9,-18 Z', '#EAF6FB', 2.2) + F(`M-15.6,${34 - 40 * l} H15.6 V32.6 H-15.6 Z`, '#8FCBE6', 0) + R(-10, -35, 20, 7, '#3D8DB5', 1, 1.8);
const palloncino = (r, y) => F(`M50,${y + r * 1.14} l-5,8 h10 Z`, '#C8443C', 1.6) + E(50, y, r, r * 1.14, '#E4605E', 2.2) + `<ellipse cx="${50 - r * 0.36}" cy="${y - r * 0.42}" rx="${f1(r * 0.18)}" ry="${f1(r * 0.3)}" fill="#FFFFFF" opacity=".7"/>`;
const PASSO = {
  taglio1: [foglio(6, 30, 52, 46), [['classroom/scissors', 56, 28, 44]]],
  taglio2: [foglio(4, 34, 66, 48) + L('M37,82 V62', OUT, 2.2) + L('M37,60 V36', '#9AA7B0', 2, ' stroke-dasharray="4 4"'), [['classroom/scissors', 16, 54, 44, 'transform:rotate(-90deg)']]],
  taglio3: [`<g transform="rotate(-9 24 52)">${foglio(4, 28, 34, 48)}</g><g transform="rotate(9 76 52)">${foglio(62, 28, 34, 48)}</g>`, []],
  soffio1: [candela() + F('M50,36 Q38,24 50,6 Q62,24 50,36 Z', '#F4C542', 2) + F('M50,34 Q45,27 50,18 Q55,27 50,34 Z', '#F0782E', 0), []],
  soffio2: [candela() + `<g transform="rotate(46 50 34)">${F('M50,36 Q41,27 50,14 Q59,27 50,36 Z', '#F4C542', 2)}</g>` + L('M4,18 H26 M2,27 H32 M6,36 H28', '#7FB8D2', 3.4) + L('M26,18 l-5,-4 M32,27 l-6,-4 M28,36 l-5,-4', '#7FB8D2', 3), []],
  soffio3: [candela() + L('M50,30 q-8,-7 0,-13 t0,-13', '#9AA7B0', 3.4), []],
  verso1: [`<g transform="translate(28 58)">${bottiglia(0.95)}</g>` + vetro(60, 54, 28, 38, 0) + L('M4,94 H96', '#CDB892', 3), []],
  verso2: [`<g transform="translate(34 30) rotate(112)">${bottiglia(0.5)}</g>` + F('M63.6,38 Q72,42 71,54 V74 H77 V52 Q76,38 66,33 Z', '#8FCBE6', 0) + vetro(60, 54, 28, 38, 0.5, '#8FCBE6') + L('M4,94 H96', '#CDB892', 3), []],
  verso3: [`<g transform="translate(28 58)">${bottiglia(0.35)}</g>` + vetro(60, 54, 28, 38, 0.88, '#8FCBE6') + L('M4,94 H96', '#CDB892', 3), []],
  disegno1: [foglio(6, 14, 68, 72) + pastello(86, 60, 8), []],
  disegno2: [foglio(6, 14, 68, 72) + '<path d="M40,30 A20,20 0 1 0 60,50" fill="none" stroke="#F0A23A" stroke-width="4" stroke-linecap="round"/>' + pastello(60, 49, 32), []],
  disegno3: [foglio(6, 14, 68, 72) + sole(40, 50, 15) + pastello(88, 60, 8), []],
  mangio1: ['', [['fruits/apple', 10, 10, 80]]],
  mangio2: ['', [['fruits/apple', 10, 10, 80]]],
  mangio3: [L('M52,18 Q54,8 60,4', '#7A4A26', 4) + F('M34,20 Q50,14 66,20 Q58,34 57,50 Q58,68 66,82 Q50,90 34,82 Q42,68 43,50 Q42,34 34,20 Z', '#FBF1CF', 2.4) + F('M34,20 Q50,14 66,20 Q64,25 62,28 Q50,24 38,28 Q36,25 34,20 Z M34,82 Q50,90 66,82 Q63,77 61.6,74 Q50,79 38.4,74 Q36,78 34,82 Z', '#D9362E', 1.8) + F('M47,46 q-3,6 1,9 q4,-4 -1,-9 Z M53,50 q-3,6 1,9 q4,-4 -1,-9 Z', '#5F3B20', 0), []],
  gonfio1: [F('M46,86 l4,-10 l4,10 Z', '#C8443C', 1.6) + F('M50,78 Q36,74 38,56 Q40,42 50,42 Q60,42 62,56 Q64,74 50,78 Z', '#E4605E', 2.2) + L('M44,52 Q50,60 56,52 M44,62 Q50,70 56,62', '#B83E3C', 2), []],
  gonfio2: [palloncino(22, 40) + L('M50,96 V82 M44,95 L46,84 M56,95 L54,84', '#7FB8D2', 3.4), []],
  gonfio3: [palloncino(34, 44) + L('M50,91 q5,3 0,6 t2,4', OUT, 1.8), []],
  costruisco1: [cubo(4, 72, '#D9534F', -6) + cubo(38, 72, '#F4C542', 5) + cubo(72, 71, '#4A7BD0', -4) + L('M2,96 H98', '#CDB892', 2.6), []],
  costruisco2: [cubo(38, 72, '#F4C542') + cubo(38, 50, '#D9534F') + cubo(44, 10, '#4A7BD0', 14) + L('M55,36 V46 M50,42 L55,47 L60,42', '#F2784B', 3) + L('M2,96 H98', '#CDB892', 2.6), []],
  costruisco3: [cubo(38, 72, '#F4C542') + cubo(38, 50, '#D9534F') + cubo(38, 28, '#4A7BD0') + L('M2,96 H98', '#CDB892', 2.6), []],
};
const passo = (id, px) => { const [svg0, p] = PASSO[id], h = pics('passo-' + id, px, p, svg0); return id === 'mangio2' ? h.replace(/<\/div>$/, `<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}" viewBox="0 0 100 100" style="position:absolute;left:0;top:0"><path d="M100,26 Q88,24 82,32 Q72,32 70,42 Q62,46 66,55 Q62,64 70,68 Q74,78 84,76 Q92,82 100,78 Z" fill="#FFFFFF"/><path d="M85,31 Q72,32 70,42 Q62,46 66,55 Q62,64 70,68 Q74,75 82,75" fill="none" stroke="#E0A800" stroke-width="3" stroke-linecap="round"/></svg></div>`) : h; };

/* ================================================================ the mouth that says rrr */
const MUND = { r: (px) => FI.mond('l', px).replace(/<\/svg>/, () => `<g data-trillo="1">${L('M36,84 q-4,-9 2,-17 M64,84 q4,-9 -2,-17', '#F2784B', 2.6)}</g></svg>`) };
/* ================================================================ covers of invented books: title in capitals for the teacher, picture for the child */
const LIBRI = [
  ['IL RICCIO E LA LUNA', 'forest creatures/hedgehog', '#3F6EA8', 'Anna Fiori'], ['LA BARCA ROSSA', 'toys/boat', '#D9705A', 'Marco Neri'],
];
const parteLibro = { copertina: 'couverture', retro: 'quatrieme', pagine: 'livre', dorso: 'dos' };
const libro = (id, px) => { const [, d, i] = /^(\w+?)(\d)$/.exec(id), b = LIBRI[i]; return NO.zonder(FA.livre(parteLibro[d], { title: b[0], pic: b[1], bg: b[2] }, Math.round(px * 0.84), px)); };

/* ================================================================ an Italian keyboard (QWERTY; È beside P, Ò and À beside L) */
const SVB = require('../sv-b-art.js'), ITK = { Å: 'È', Ö: 'Ò', Ä: 'À' };
const KB_ROWS = SVB.KB_ROWS.map((r) => r.map((b) => ITK[b] || b));
const tastatur = (px) => { const k = SVB.keyboard(px); return { ...k, svg: k.svg.replace(/"[ÅÖÄ]"|>[ÅÖÄ]</g, (m) => m[0] + ITK[m[1]] + m[2]).replace(/"skift"/g, '"Maiusc"').replace(/"mellanslag"/g, '"barra spaziatrice"') }; };

/* ================================================================ scenes: 300 wide, H high, everything stands on the ground line */
const cielo = (H) => `<rect width="300" height="${f1(H)}" fill="#B9C6D0"/><path d="M0,${f1(H - 40)} Q80,${f1(H - 52)} 160,${f1(H - 40)} T300,${f1(H - 44)} V${f1(H)} H0 Z" fill="#A5C893"/>`;
const pioggia = (H, n = 26) => L(Array.from({ length: n }, (_, i) => { const x = (i * 53) % 300, y = 18 + (i * 37) % Math.max(20, H - 40); return `M${x},${y} l-4,11`; }).join(' '), '#5E9CC4', 2.6);
const tavolo = (x, y, w, H) => R(x, y, w, 8, '#C98F4C', 2, 2) + R(x + 10, y + 8, 8, H - 12 - y - 8, '#A8743A', 0, 1.6) + R(x + w - 18, y + 8, 8, H - 12 - y - 8, '#A8743A', 0, 1.6);
const albero = (x, H, k = 1) => `<g transform="translate(${x} ${f1(H - 12)}) scale(${k})">` + R(-8, -56, 16, 56, '#A8743A', 2, 2.2) + `<path d="M0,-112 C30,-116 46,-98 38,-80 C46,-62 22,-50 0,-56 C-22,-50 -46,-62 -38,-80 C-46,-98 -30,-116 0,-112 Z" fill="#6FB05C" stroke="${OUT}" stroke-width="2.2"/></g>`;
const cono = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><ellipse cx="4" cy="6" rx="24" ry="5" fill="#F7C6CF" stroke="${OUT}" stroke-width="1.4"/><g transform="rotate(152)">${F('M-7,0 H7 L0,-24 Z', '#D9A860', 1.6)}${circ(0, 5, 9, '#F28CA8')}</g></g>`;
Object.assign(NO.SCENE, {
  'it-gelato': (H) => [yard(H) + ki('karim', { x: 112, y: H - 10, s: 1.72, mood: 'sad' }) + cono(186, H - 22, 1.15)],
  'it-cane': (H) => [yard(H) + ki('jeanne', { x: 226, y: H - 10, s: 1.66, turn: -1, mood: 'sad', la: [-7, -7, -4, -15], ra: [7, -7, 4, -15] }), ['animals/dog', 18, H - 104, 98, 'transform:scaleX(-1)'], L(`M126,${f1(H - 86)} l16,-8 M130,${f1(H - 72)} h18 M126,${f1(H - 58)} l16,8`, '#F2784B', 4)],
  'it-pacco': (H) => [wall(H, '#EAF5F2') + ki('ines', { x: 96, y: H - 10, s: 1.72, turn: 1, mood: 'open', la: [-8, -5, -12, -13], ra: [8, -5, 13, -12] }), ['christmas/present', 160, H - 82, 70]],
  'it-palloncino': (H) => [yard(H) + ki('noe', { x: 104, y: H - 10, s: 1.66, mood: 'sad', ra: [8, -8, 13, -17] }), ['Things That Fly/balloon', 190, 4, 58]],
  'it-nuvole': (H) => [cielo(H) + E(60, 20, 40, 15, '#6B7782', 1.6) + E(104, 16, 34, 14, '#5B6670', 1.6) + E(214, 20, 44, 16, '#6B7782', 1.6) + E(256, 14, 30, 12, '#5B6670', 1.6) + ki('jeanne', { x: 150, y: H - 10, s: 1.66, turn: 1, mood: 'smile' })],
  'it-bagnata': (H) => [cielo(H) + E(60, 16, 40, 13, '#6B7782', 1.6) + E(150, 12, 44, 13, '#5B6670', 1.6) + E(240, 16, 44, 13, '#6B7782', 1.6) + E(150, H - 9, 46, 6, '#8FCBE6', 1.4) + ki('jeanne', { x: 150, y: H - 10, s: 1.66, mood: 'sad', la: [-8, 1, -14, 0], ra: [8, 1, 14, 0] }) + pioggia(H) + L(`M112,${f1(H - 58)} v9 M188,${f1(H - 62)} v9 M120,${f1(H - 36)} v9 M181,${f1(H - 38)} v9`, '#5E9CC4', 3.4)],
  'it-pergola': (H) => [yard(H) + pioggia(H, 22) + R(58, H - 92, 6, 82, '#8A5A2B', 0, 1.6) + R(236, H - 92, 6, 82, '#8A5A2B', 0, 1.6) + `<rect x="64" y="${f1(H - 88)}" width="172" height="78" fill="#EAF2DF"/>` + F(`M40,${f1(H - 88)} L150,${f1(H - 122)} L260,${f1(H - 88)} Z`, '#B9553F', 2.2) + ki('ines', { x: 92, y: H - 10, s: 1.02, mood: 'smile', turn: 1 }) + ki('malo', { x: 208, y: H - 10, s: 1.02, mood: 'smile', turn: -1 }) + tavolo(118, H - 40, 64, H), ['bakery/basket', 134, H - 70, 32]],
  'it-picnic': (H) => [cielo(H) + E(60, 16, 40, 13, '#6B7782', 1.6) + E(150, 12, 44, 13, '#5B6670', 1.6) + E(240, 16, 44, 13, '#6B7782', 1.6) + F(`M96,${f1(H - 24)} L204,${f1(H - 24)} L226,${f1(H - 6)} H74 Z`, '#F2F0EA', 2) + L(`M124,${f1(H - 24)} L112,${f1(H - 6)} M150,${f1(H - 24)} V${f1(H - 6)} M176,${f1(H - 24)} L188,${f1(H - 6)}`, '#D9534F', 5) + ki('ines', { x: 50, y: H - 10, s: 1.42, turn: 1, mood: 'sad' }) + ki('malo', { x: 252, y: H - 10, s: 1.42, turn: -1, mood: 'sad' }), ['bakery/basket', 122, H - 66, 54], pioggia(H)],
  'it-pallaalbero': (H) => [yard(H) + albero(196, H, 1), ['toys/ball', 176, H - 112, 34], ki('noe', { x: 60, y: H - 10, s: 1.42, turn: 1, mood: 'sad' }) + ki('awa', { x: 118, y: H - 10, s: 1.42, turn: 1, mood: 'sad' })],
  'it-scala': (H) => [yard(H) + albero(214, H, 1) + `<g transform="translate(170 ${f1(H - 12)}) rotate(12)">${L('M-8,0 V-78 M8,0 V-78', '#A8743A', 4)}${L('M-8,-12 H8 M-8,-28 H8 M-8,-44 H8 M-8,-60 H8', '#A8743A', 3.2)}</g>` + adulto({ x: 128, y: H - 10, s: 1.12, turn: 1, skin: 's2', hair: 'short', hairColor: 'brown', top: 'teal', mood: 'smile', ra: [9, -6, 17, -13] }) + ki('noe', { x: 48, y: H - 10, s: 1.3, turn: 1, mood: 'smile' }), ['toys/ball', 142, H - 108, 28]],
  'it-merenda': (H) => [wall(H, '#EAF5F2') + ki('ines', { x: 72, y: H - 10, s: 1.66, mood: 'sad' }) + ki('malo', { x: 214, y: H - 10, s: 1.66, turn: 1, mood: 'smile', ra: [9, -1, 15, -4] }), ['sachunterricht/brotdose', 242, H - 74, 42], ['classroom/backpack', 98, H - 54, 46]],
  'it-condivide': (H) => [wall(H, '#EAF5F2') + ki('ines', { x: 92, y: H - 10, s: 1.66, turn: 1, mood: 'smile', ra: [9, -1, 17, -4] }) + ki('malo', { x: 208, y: H - 10, s: 1.66, turn: -1, mood: 'smile', la: [-9, -1, -17, -4] }), ['bakery/bread', 112, H - 74, 32], ['bakery/bread', 156, H - 74, 32]],
  'it-tavolata': (H) => [wall(H, '#F9EFDD') + tavolo(20, H - 58, 190, H) + vetro(180, H - 90, 24, 32, 0.85, '#FFFFFF'), ['animals/cat', 96, H - 128, 74], L(`M212,${f1(H - 78)} q9,10 9,22`, '#F2784B', 3)],
  'it-scarpe': (H) => [wall(H, '#EAF5F2') + ki('awa', { x: 110, y: H - 10, s: 1.72, turn: 1, mood: 'smile' }), ['clothing/shoe', 170, H - 58, 52]],
  'it-gelosia': (H) => [wall(H, '#F3EFFA') + ki('malo', { x: 58, y: H - 10, s: 1.55, turn: 1, mood: 'sad' }) + ki('jeanne', { x: 178, y: H - 10, s: 1.55, turn: 1, mood: 'smile' }) + ki('awa', { x: 248, y: H - 10, s: 1.55, turn: -1, mood: 'smile' }), ['toys/ball', 196, H - 42, 32]],
  /** the mitten is small and half under the snow: one has to look for it */
  'it-muffola': (H) => { const [base] = NO.SCENE['hend-votter'](H), i = base.lastIndexOf('<g transform="translate(236'); if (i < 0) throw new Error('it-muffola: the mitten of hend-votter is not where it was'); return [base.slice(0, i) + base.slice(i).replace(/translate\(236 [\d.]+\) rotate\(64\) scale\(1\.1\)/, `translate(236 ${f1(H - 42)}) rotate(24) scale(.62)`) + F(`M196,${f1(H - 12)} Q206,${f1(H - 40)} 228,${f1(H - 36)} Q246,${f1(H - 48)} 262,${f1(H - 34)} Q282,${f1(H - 32)} 288,${f1(H - 12)} Z`, '#FFFFFF', 1.8)]; },
  'it-buio': (H) => NO.SCENE['hend-morkt'](H).map((x, i) => (i ? x : x.slice(0, x.lastIndexOf(ki('awa', { x: 44, y: H - 10, s: 1.36, mood: 'sad' }))) + ki('lea', { x: 44, y: H - 10, s: 1.36, mood: 'sad' }))),
  'it-luce': (H) => NO.SCENE['lost-morkt'](H).map((x, i) => (i ? x : x.slice(0, x.lastIndexOf(ki('awa', { x: 34, y: H - 10, s: 1.36, mood: 'smile' }))) + ki('lea', { x: 34, y: H - 10, s: 1.36, mood: 'smile' }))),
  'it-lupocasa': (H) => [yard(H), ['animals/wolf', 20, H - 104, 94], R(176, H - 76, 94, 66, '#C9604C', 1, 2.2) + F(`M166,${f1(H - 74)} L223,${f1(H - 112)} L280,${f1(H - 74)} Z`, '#6E4A56', 2.2) + R(210, H - 50, 26, 40, '#7A4A26', 1, 2) + circ(230, H - 30, 2.2, '#F4C542')],
});
/** the name of the scene stands on it, so that the gate can see who is drawn */
const scene = (id, w, h) => { const s = /^tre-/.test(id) ? FA.talePanel(id.slice(4), w, h) : FI.scene(id, w, h); return s.slice(0, 200).includes('data-fik-kuva') ? s : s.replace('data-svk-panel="1"', `data-svk-panel="1" data-fik-kuva="${id}"`); };

const pathOf = (w) => (w.includes('=') ? w.slice(w.indexOf('=') + 1).replace(/^art:/, 'sachunterricht/').replace(/__/g, ' ') : P(w));
const DRAWN = {
  ...DA.DRAWN,
  uno: (id, px) => `<div data-svk-panel="1" style="line-height:0;flex-shrink:0">${UNO[id](px)}</div>`,
  it: cosa, segno: (id, px) => sq(px, SEGNO[id]()), passo, libro,
  mond: (id, px) => (MUND[id] || ((q) => FI.mond(id, q)))(px),
  barn: HODE, /** a child who speaks: the bubble stands beside the hair, never over the face */
  taler: (id, px) => `<div data-svk-panel="1" style="position:relative;width:${f1(px * 1.12)}px;height:${px}px;line-height:0;flex-shrink:0"><div style="position:absolute;left:0;bottom:0">${HODE(id, px * 0.74)}</div><div style="position:absolute;right:0;top:0">${FA.svg(px * 0.5, px * 0.42, '0 0 96 80', F('M12,4 H84 Q92,4 92,12 V48 Q92,56 84,56 H36 L8,74 L16,56 H12 Q4,56 4,48 V12 Q4,4 12,4 Z', '#FFFFFF', 3) + L('M22,22 H74 M22,38 H58', '#B9B2A6', 4.6))}</div></div>`,
  fase: (id, px) => FA.step(id, px),
  par: (id, px) => { const [x, y] = id.split('+').map(pathOf), q = Math.round(px * 0.8), im = (z) => (/^d:/.test(z) ? DRAWN[/^d:(\w+)-/.exec(z)[1]](z.replace(/^d:\w+-/, ''), q) : pics('par', q, [[z, 4, 4, 92]], '')); return `<div data-svk-panel="1" style="display:flex;align-items:center;gap:${Math.round(px * 0.06)}px;line-height:0">${im(x)}<span data-dk-box style="font-family:'Nunito',sans-serif;font-weight:800;font-size:${Math.round(px * 0.26)}px;line-height:1;color:${T.ink}">+</span>${im(y)}</div>`; },
};
module.exports = { ...DA, DA, BARN, HODE, SEGNO, PASSO, LIBRI, KB_ROWS, tastatur, DRAWN, scene, SCENE: NO.SCENE, ki, TX, COSA };
void A;
