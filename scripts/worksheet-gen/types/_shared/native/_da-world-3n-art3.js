/**
 * _da-world-3n-art3.js: drawings of batch da-world-3n made after the review of 30 December 2026: the brown wood mouse, oil that is poured
 * into water, one used wipe, one used cotton bud, and the Earth with Denmark in the place where it is at six o'clock (light in June,
 * dark in December: at 56 degrees north the lit part of the day is 17 and 7 hours).
 */
'use strict';
const D = require('./_da-world-3n-art.js');
const { R, E, L, F, OUT, OWN, big } = D;

/* skovmus: brown back, whitish belly, large ears, long tail (lex.dk/skovmus) */
const B1 = '#A9713F', B2 = '#F6EFE2', B3 = '#8A5930', EAR = '#E9B7A0';
OWN.skovmus = () => L('M22,74 C6,76 2,60 10,50 C15,44 20,46 19,51', OUT, 5) + L('M22,74 C6,76 2,60 10,50 C15,44 20,46 19,51', '#C99A78', 2.6)
  + E(53, 27, 12, 14, B1, 2) + E(54, 28.5, 7.4, 9.4, EAR, 0)
  + F('M18,78 C10,56 30,42 50,45 C56,38 66,37 74,42 C83,48 91,55 94,60 C94,65 86,67 76,67 C74,76 66,83 52,84 L28,84 C22,84 19,82 18,78 Z', B1, 2)
  + F('M28,83 C27,73 42,70 54,71 C63,71 69,68 74,64 C80,65 88,65 93,61.5 C93,65 86,67 76,67 C74,76 66,83 52,83 Z', B2, 0)
  + L('M31,60 C24,64 22,72 27,79', B3, 2)
  + E(69, 28, 12.5, 14.5, B1, 2) + E(69.6, 29.5, 7.8, 9.8, EAR, 0)
  + E(77, 52, 3.8, 4.2, '#1F1B18', 0) + E(78.2, 50.6, 1.3, 1.3, '#FFFFFF', 0) + E(94, 59.6, 2.8, 2.5, '#D98C86', 1.3)
  + L('M86,61 L97,66 M85,63 L94,71 M87,59 L99,60', '#6B5A4A', 1.1)
  + E(34, 86, 9, 3.6, EAR, 1.6) + E(62, 86, 7, 3.2, EAR, 1.6) + L('M66,72 C70,76 71,80 68,84', OUT, 1.6);

/* olie i vand: a bottle of yellow oil is poured into a glass of water; what happens then is for the child to see */
OWN.oliehaeld = () => F('M22,44 L66,44 L61,94 L27,94 Z', '#F4FAFD', 0) + F('M23.4,58 L64.6,58 L61,94 L27,94 Z', '#BFE0F2', 0) + F('M22,44 L66,44 L61,94 L27,94 Z', 'none', 2.2)
  + '<g transform="rotate(-122 74 20)">' + F('M62,-2 H86 C90,-2 92,1 92,5 V34 H56 V5 C56,1 58,-2 62,-2 Z', '#F2C531', 2) + F('M68,-14 H80 V-2 H68 Z', '#F2C531', 1.8) + F('M57.4,20 H90.6 V32 H57.4 Z', '#FFFFFF', 1.2) + '</g>'
  + L('M43,30 C41,38 42,46 42,57', '#C79A12', 5) + L('M43,30 C41,38 42,46 42,57', '#F2C531', 3.2) + L('M30,64 L33,88', '#FFFFFF', 2.6);

/* one used wipe, crumpled; one used cotton bud with a yellow tip */
OWN.serviet1 = () => F('M10,36 C24,28 34,38 48,30 C60,23 72,32 88,22 C84,36 96,48 88,62 C93,70 88,78 84,86 C68,80 56,90 40,83 C28,79 20,88 8,82 C16,68 4,54 10,36 Z', '#F4F8F7', 2.2)
  + L('M10,36 C22,44 30,42 38,52 C44,60 40,70 40,83 M48,30 C46,40 54,46 62,48 C74,50 80,60 88,62 M62,48 C58,58 64,68 60,78 M88,22 C80,28 76,34 70,36 M20,62 C26,64 28,70 26,77 M74,66 C76,72 74,76 72,79', '#A9BDB9', 2) + E(28, 54, 5.5, 3.6, '#D9C39A', 0) + E(73, 43, 5, 3.2, '#D9C39A', 0) + E(52, 68, 4, 2.6, '#D9C39A', 0);
OWN.vatpind1 = () => L('M22,76 L78,26', OUT, 7) + L('M22,76 L78,26', '#8FC0E0', 4) + '<g transform="rotate(-42 21 77)">' + E(21, 77, 11, 6.4, '#FFFFFF', 2) + '</g><g transform="rotate(-42 79 25)">' + E(79, 25, 11, 6.4, '#EBCB74', 2) + L('M74,23 h8 M75,27 h7', '#C99F3A', 1.4) + '</g>';

/* Denmark on the tilted globe at six o'clock: on the meridian in the middle, 56 degrees north. In the drawings the Sun stands to the
 * left or to the right: the point is then in the light in June and in the dark in December, as Denmark is for most of those days. */
const PRIK = /<ellipse[^>]*fill="#D9483F"[^>]*\/?>(?:<\/ellipse>)?/g, S = Math.sin(56 * Math.PI / 180), DX = S * Math.sin(23.5 * Math.PI / 180), DY = -S * Math.cos(23.5 * Math.PI / 180);
const flyt = (svg, G) => { let i = 0; const s = svg.replace(PRIK, () => { const [x, y, r] = G[i++]; const q = r > 30 && r !== 31 ? 5 : 3; return E(Math.round((x + DX * r) * 10) / 10, Math.round((y + DY * r) * 10) / 10, q, q, '#D9483F', 1.2); }); if (i !== G.length) throw new Error('da-world-3n: the points of Denmark: ' + i); return s; };
/* the arrows lie along the path of the Earth: from June (left) down to September, over to December and up to March */
const PIL = [['M196,184 l-14,-1 l8,11 Z', 190, 179, 14], ['M478,54 l14,1 l-8,-11 Z', 484, 57, 194]].map(([d, x, y, v]) => [F(d, '#8A8273', 0), `<g transform="translate(${x} ${y}) rotate(${v})">` + F('M13,0 L-8,-9 L-4,0 L-8,9 Z', '#4A423A', 0) + '</g>']);
const pile = (svg) => PIL.reduce((s, [old, neu]) => { if (!s.includes(old)) throw new Error('da-world-3n: an arrow of the year is gone'); return s.replace(old, neu); }, svg);
big.aar = { vb: D.fi.big.vuodet.vb, fn: (at) => flyt(pile(D.fi.big.vuodet.fn(at)), [[96, 118, 31], [337, 196, 31], [578, 118, 31], [337, 42, 31]]) };
big.lys = { vb: D.fi.big.valo.vb, fn: (n) => flyt(D.fi.big.valo.fn(n), [[130, 95, 62], [545, 95, 62]]) };
