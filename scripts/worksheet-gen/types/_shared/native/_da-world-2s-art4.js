/**
 * _da-world-2s-art4.js: drawings of the fix round of 30 December 2026: the candle in its candlestick, the coins of Danmarks Nationalbank
 * (1, 2 and 5 kr. in white metal with a hole in the middle, 10 and 20 kr. in yellow metal without), bitter herbs on a plate, New Year at
 * midnight, and the wise men at a house (Matthew 2,11 says a house, not a stable).
 */
'use strict';
const D = require('./_da-world-2s-art.js');
const { NO } = D;
const { rot, kid, A } = NO;
const { R, E, L, F, G, TX, OUT } = A;
const { RED, GREEN, DG, TEAL, CORAL, GOLD, WOOD, DW, BLUE } = D.C;
const { kappe } = require('./_no-world-2-art.js');
const { OWN, SC } = D.mine;

/** a coin with its number; the small ones have a round hole, and the ground shows through it */
const hul = (x, y, r, n) => E(x, y, r, r, '#C9D1D8', 2) + E(x, y, r * 0.84, r * 0.84, 'none', 1) + E(x, y, r * 0.21, r * 0.21, '#FFFFFF', 1.8) + TX(x, y - r * 0.27, n, r * 0.68, '#3F4954') + L(`M${x - r * 0.42},${y + r * 0.52} q${r * 0.42},${r * 0.24} ${r * 0.84},0`, '#7E8791', 1.6);
const gul = (x, y, r, n) => E(x, y, r, r, '#E8B84A', 2) + E(x, y, r * 0.84, r * 0.84, 'none', 1) + TX(x, y + r * 0.3, n, r * 0.86, '#6B4E10');
Object.assign(OWN, {
  lysestage: () => E(50, 26, 24, 24, '#FFF3C4', 0) + F('M50,8 Q61,22 50,33 Q39,22 50,8 Z', '#F4A63A', 1.8) + F('M50,18 Q55,25 50,31 Q45,25 50,18 Z', '#FFE58A', 0) + L('M50,33 L50,38', OUT, 2) + R(43, 37, 14, 30, '#FFFDF4', 2, 2) + R(38, 64, 24, 7, GOLD, 2, 2) + R(46, 71, 8, 9, GOLD, 0, 2) + F('M28,90 Q30,79 50,79 Q70,79 72,90 Z', GOLD, 2) + L('M6,91 L94,91', DW, 3),
  penge: () => rot(48, 28, -6, R(-42, -21, 84, 42, '#B9D6AE', 3, 2.2) + E(18, 0, 14, 15, '#E3F0DC', 1.4) + L('M10,6 q8,-12 16,0', '#5E8F55', 2) + TX(-20, 7, '200', 19, '#2F5D2C') + L('M-36,14 q8,-5 16,0 t16,0', '#5E8F55', 1.6)) + gul(26, 74, 21, '20') + hul(72, 74, 19, '1'),
  moenter: () => hul(35, 40, 31, '5') + gul(76, 74, 21, '10') + hul(80, 22, 16, '1'),
  bitter: () => E(50, 66, 42, 20, '#FFFFFF', 2.2) + E(50, 65, 32, 13, '#F2F4F5', 1.2) + F('M22,64 Q14,44 30,34 Q34,24 44,32 Q54,26 56,40 Q62,54 48,66 Q36,74 22,64 Z', '#8CC46A', 2) + L('M42,66 Q38,50 40,36 M39,54 L28,46 M39,58 L52,48 M39,46 L33,38', '#4E8B3C', 1.8) + F('M54,70 Q70,58 84,46 L89,52 Q78,68 62,77 Z', '#F0E2C2', 2) + L('M66,63 l4,4 M74,56 l4,4', '#C2A877', 1.6) + F('M84,46 Q84,34 90,28 Q93,38 89,52 Z', '#6FAF52', 1.8),
  /* the same children then and now: only heads and arms, so that they are read at 44 px */
  synger: () => R(2, 2, 96, 96, '#F6EDF6', 8, 1.6) + kid(0, 30, { y: 96, mood: 'open' }) + kid(1, 68, { y: 96, mood: 'open' }) + L('M47,22 L47,8 L58,5 L58,19', OUT, 2.6) + E(44, 22, 3.8, 3, OUT, 0) + E(55, 19, 3.8, 3, OUT, 0),
  leger: () => R(2, 2, 96, 96, '#DFF0DA', 8, 1.6) + kid(3, 26, { y: 96, mood: 'open', ra: [10, -6, 15, -20] }) + kid(2, 74, { y: 96, mood: 'open', la: [-10, -6, -15, -20] }) + E(50, 16, 10, 10, RED, 2) + L('M41,12 Q50,18 59,12 M50,6 L50,26', '#FFFFFF', 1.6),
  gravsten: () => F('M26,84 L26,34 Q26,10 50,10 Q74,10 74,34 L74,84 Z', '#B9BFC6', 2.4) + L('M38,36 L62,36 M38,46 L62,46', '#7E8791', 2.4) + R(4, 82, 92, 8, GREEN, 3, 1.8) + L('M11,60 Q18,46 25,60', OUT, 1.8) + R(9, 60, 18, 22, '#FFF3C4', 2, 2) + R(7, 57, 22, 5, '#3F4A56', 1, 1.4) + R(7, 79, 22, 5, '#3F4A56', 1, 1.4) + F('M18,65 Q22,71 18,76 Q14,71 18,65 Z', '#F4A63A', 1.2) + [[78, 66, CORAL], [87, 72, GOLD], [80, 78, '#8E6BB8']].map(([x, y, c]) => L(`M${x},${y} L${x},84`, DG, 2) + E(x, y, 5, 5, c, 1.4) + E(x, y, 1.8, 1.8, '#FFFDF4', 0)).join(''),
  nytaar: () => R(2, 2, 96, 96, '#2B3A5C', 8, 2) + E(42, 46, 30, 30, '#FFFDF4', 2.6) + Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return L(`M${(42 + 24 * Math.sin(a)).toFixed(1)},${(46 - 24 * Math.cos(a)).toFixed(1)} L${(42 + 27.5 * Math.sin(a)).toFixed(1)},${(46 - 27.5 * Math.cos(a)).toFixed(1)}`, OUT, 2); }).join('') + L('M42,46 L42,29', OUT, 4) + L('M42,46 L42,22', RED, 2.4) + E(42, 46, 2.4, 2.4, OUT, 0) + F('M66,92 L78,54 L92,90 Q80,96 66,92 Z', CORAL, 2) + E(78, 54, 4, 4, GOLD, 1.4) + E(76, 74, 2.6, 2.6, '#FFFFFF', 0) + E(82, 84, 2.6, 2.6, '#FFFFFF', 0) + L('M8,84 q6,-9 12,0 t12,0 t12,0 t12,0', GOLD, 3) + [[14, 12], [86, 14], [90, 38], [10, 66]].map(([x, y], i) => R(x - 2, y - 2, 5, 5, [GOLD, TEAL, CORAL, TEAL][i], 1, 0)).join(''),
});

const HUD = ['#D9A47C', '#C98F68', '#B98A5A', '#8F5F3F'], LILLA = '#8E6BB8', DR = D.C.DR;
const VM = [{ c: LILLA, skin: HUD[0], hair: '#E8E3D8', beard: '#E8E3D8', crown: 1 }, { c: TEAL, skin: HUD[3], hair: '#241A14', crown: 1 }, { c: DR, skin: HUD[2], hair: '#3A2A20', beard: '#3A2A20', crown: 1 }];
const lille = (x, y, r = 2) => E(x, y, r, r, '#FFF1B0', 0);
const stor = (x, y, r) => { const p = []; for (let i = 0; i < 16; i++) { const q = i % 2 ? r * 0.42 : i % 4 ? r * 0.9 : r * 1.5, a = i * Math.PI / 8; p.push(`${i ? 'L' : 'M'}${(x + q * Math.sin(a)).toFixed(1)},${(y - q * Math.cos(a)).toFixed(1)}`); } return F(p.join(' ') + ' Z', GOLD, 1.5); };
const gave = (x, y, c) => R(x - 5, y - 7, 10, 8, c, 1, 1.3) + R(x - 6, y - 10, 12, 3.6, GOLD, 1, 1.2);
Object.assign(SC, {
  /* a car waits at a light for cars: three round lamps, the top one red (no walking figure: that light is for people on foot) */
  trafiklys: () => R(0, 0, 160, 120, '#DDF0FA', 0, 0) + R(0, 34, 160, 10, '#CFE5B8', 0, 0) + R(0, 42, 160, 54, '#8D959D', 0, 0) + L('M0,42 L160,42 M0,96 L160,96', OUT, 2) + R(0, 97, 160, 23, '#C9CDC9', 0, 0) + L('M78,46 L78,92', '#FFFFFF', 5) + [100, 128].map((x) => L(`M${x},45 l14,0`, '#FFFFFF', 2)).join('') +
    F('M92,78 L92,66 Q94,62 102,61 L110,48 L136,48 L147,61 Q157,63 157,70 L157,78 Z', BLUE, 2.4) + F('M107,60 L113,52 L122,52 L122,60 Z M126,52 L134,52 L141,60 L126,60 Z', '#EAF6FC', 1.8) + E(106, 79, 7.5, 7.5, '#4C535C', 2.4) + E(143, 79, 7.5, 7.5, '#4C535C', 2.4) + E(106, 79, 2.6, 2.6, '#FFFFFF', 0) + E(143, 79, 2.6, 2.6, '#FFFFFF', 0) + E(94, 68, 2.4, 2.8, GOLD, 1.2) +
    L('M46,110 L46,60', OUT, 6) + L('M46,110 L46,60', '#8D959D', 3) + R(33, 4, 26, 62, '#3B4148', 5, 2.4) + E(46, 15, 8.5, 8.5, '#FF4B3E', 1.8) + E(46, 35, 8.5, 8.5, '#6B5A34', 1.8) + E(46, 55, 8.5, 8.5, '#3F5E4A', 1.8) + L('M63,8 l7,-3 M65,16 l8,0 M63,24 l7,3', '#FF4B3E', 2.6),
  vm4: () => R(0, 0, 160, 120, '#2B3A5C', 0, 0) + F('M0,88 Q40,79 84,87 T160,83 L160,120 L0,120 Z', '#B79F72', 1.4) + [[16, 16], [44, 34], [70, 14]].map(([x, y]) => lille(x, y)).join('') + stor(120, 20, 10) + R(86, 50, 66, 52, '#EAD6AC', 0, 2) + R(82, 46, 74, 7, '#D3B67F', 0, 1.8) + R(94, 64, 16, 14, '#FFE58A', 0, 1.8) + L('M102,64 L102,78', OUT, 1.4) + R(122, 66, 20, 36, WOOD, 0, 1.8) + E(138, 85, 1.6, 1.6, GOLD, 1) + VM.map((o, i) => kappe([16, 38, 60][i], 114, 0.84, { ...o, arm: i === 2 ? 'opp' : undefined })).join(''),
  vm5: () => R(0, 0, 160, 120, '#F3E2C0', 0, 0) + R(0, 96, 160, 24, '#CDA66A', 0, 1.4) + R(98, 10, 36, 30, '#2B3A5C', 0, 2.4) + stor(116, 24, 7) + lille(104, 16, 1.4) + lille(128, 34, 1.4) + R(8, 14, 34, 5, WOOD, 0, 1.4) + F('M13,14 L15,4 L22,4 L24,14 Z', '#B98A48', 1.3) + E(33, 9, 5, 5, '#D79B57', 1.3) + kappe(128, 110, 1.02, { c: '#3F6FB0', skin: HUD[0], scarf: '#DCEBF7', dir: -1, arm: 'fram' }) + E(112, 82, 11, 6.4, '#FFFDF4', 1.6) + E(103, 78, 5, 5, HUD[0], 1.3) + VM.map((o, i) => kappe([18, 42, 66][i], 112, 0.88, { ...o, arm: 'fram' })).join('') + gave(35, 90, RED) + gave(59, 90, TEAL) + gave(83, 90, LILLA),
});
/** the child's own line of time: years on the line, free room above it; where the marks stand is the child's own choice */
D.minlinje = () => { const x = (y) => 34 + y * 73; return R(4, 4, 652, 88, '#FFFFFF', 6, 1.6) + L('M12,108 L640,108', OUT, 4) + F('M636,99 L655,108 L636,117 Z', OUT, 1) + Array.from({ length: 9 }, (_, y) => L(`M${x(y)},100 L${x(y)},116`, OUT, 2.4) + D.TM(x(y), 137, y + ' år', 16)).join(''); };
