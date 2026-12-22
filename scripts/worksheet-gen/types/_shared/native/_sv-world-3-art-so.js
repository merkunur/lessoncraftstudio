/**
 * _sv-world-3-art-so.js: the drawings of the SO pages of batch sv-world-3: sources from the past, traffic signs as they look in
 * Sweden (Transportstyrelsen: yellow ground with a red edge for warnings and bans, blue for what you must do), the way of the
 * T-shirt, myths, the ship to America, the Riksdag. OWN 100 x 100, OSC 160 x 120. Read by _sv-world-3-art.js.
 */
'use strict';
const { svSign100 } = require('../../../primitives/road-sign-sv.js');   // the authority's own drawings
function make({ A, B1, drop, water, lady }) {
  const { R, E, L, F, G, TX, person, sun, cloud, spruce, OUT } = A, { kid, big, BIG, LOOKS, C } = B1;
  const { RED, GREEN, DGREEN, TEAL, GOLD, WOOD, GREY, BLUE } = C, SB = '#1F5FAE', SY = '#F8CE2E', SR = '#C8202C';
  const OWN = {
    'k-yxa': () => L('M26,92 L66,22', '#8A6242', 9) + F('M44,14 Q70,6 90,22 Q88,40 72,46 Q58,42 44,30 Z', '#8D97A0', 2.2) + L('M54,20 Q68,18 78,26', '#C6CFD6', 2.4) + L('M56,40 L74,30 M60,44 L78,36', '#B08A5A', 2.6),
    'k-foto': () => `<g transform="rotate(-5 50 50)">${R(12, 18, 76, 64, '#F3E6CC', 2, 2)}${R(19, 25, 62, 50, '#CDB48A', 0, 1.2)}${E(38, 42, 6, 7, '#EFDFC0', 1.2)}${F('M28,74 Q28,52 38,51 Q48,52 48,74 Z', '#6B5238', 1.2)}${E(60, 46, 5, 6, '#EFDFC0', 1.2)}${F('M50,74 Q52,54 60,54 Q69,55 71,74 Z', '#8E7350', 1.2)}</g>`,
    'k-brev': () => R(20, 10, 60, 76, '#F7EBCB', 1, 2) + [24, 34, 44, 54, 64].map((y, i) => L(`M28,${y} q5,-4 10,0 t10,0 t10,0 ${i === 4 ? '' : 't8,0'}`, '#5A4A38', 2)).join('') + F('M46,92 L92,92 L92,64 L46,64 Z', '#EAD7A8', 1.8) + L('M46,64 L69,80 L92,64', OUT, 1.8) + R(80, 67, 9, 10, RED, 0, 1),
    'k-dagbok': () => F('M14,20 L50,28 L86,20 L86,82 L50,90 L14,82 Z', '#8A5A34', 2) + F('M18,18 Q36,14 50,24 L50,84 Q36,76 18,80 Z M82,18 Q64,14 50,24 L50,84 Q64,76 82,80 Z', '#FBF3DF', 1.8) + [32, 42, 52, 62].map((y) => L(`M24,${y} q6,-4 11,0 t9,2 M57,${y + 2} q6,-4 11,0 t8,-1`, '#5A4A38', 1.8)).join(''),
    'k-runsten': () => F('M22,92 Q14,40 34,14 Q52,2 70,16 Q86,42 78,92 Z', '#A7AEB4', 2.2) + L('M32,86 Q24,44 40,24 Q52,14 63,26 Q74,46 68,84', '#C8473F', 8) + L('M32,86 Q24,44 40,24 Q52,14 63,26 Q74,46 68,84', '#E9DCD0', 4.6) + L('M29,72 l5,-3 M28,60 l5,2 M30,48 l5,-3 M34,36 l5,3 M66,38 l5,-3 M70,50 l-5,3 M71,62 l-5,-3 M70,74 l-5,2', '#7A2E28', 1.7) + L('M50,44 L50,70 M40,57 L60,57', '#C8473F', 4),
    's-stopp': () => svSign100('B2'),
    's-vajning': () => svSign100('B1'),
    's-cykelbana': () => svSign100('D4'),
    's-gangbana': () => svSign100('D5'),
    's-forbud': () => svSign100('C10'),
    's-overgang': () => svSign100('B3'),
    's-varning': () => svSign100('A16'),
    hammare: () => R(44, 44, 12, 48, WOOD, 3, 2) + F('M16,16 L84,16 L88,30 L80,46 L20,46 L12,30 Z', '#AEB8C0', 2.4) + L('M24,24 L76,24 M24,38 q6,-8 13,0 t13,0 t13,0 t13,0', '#7A8590', 2.2) + L('M44,58 L56,64 M44,70 L56,76', '#7A5230', 2),
    vingar: () => [1, -1].map((d) => `<g transform="translate(50 50) scale(${d} 1)">${[0, 1, 2, 3, 4, 5].map((i) => `<g transform="rotate(${-34 + i * 21} 4 -8)">${F('M4,-8 Q24,-17 44,-9 Q26,-1 4,-4 Z', i % 2 ? '#FFFFFF' : '#EDE6D8', 1.6)}</g>`).join('')}${L('M4,-26 Q16,-34 30,-32', '#E8B23A', 5)}</g>`).join('') + L('M50,18 L50,74', '#8A6242', 4),
    bomull: () => L('M50,96 Q48,70 50,50 M50,78 Q70,72 78,56', '#7A5A34', 3.4) + F('M50,60 Q30,72 18,60 Q30,50 50,60 Z', GREEN, 1.5) + [[36, 34], [50, 24], [64, 34], [50, 42]].map(([x, y]) => E(x, y, 14, 13, '#FFFFFF', 1.8)).join('') + F('M34,50 Q42,56 50,52 Q58,56 66,50 Q60,64 50,62 Q40,64 34,50 Z', '#B98A52', 1.6) + [[74, 50], [84, 46], [80, 56]].map(([x, y]) => E(x, y, 7.4, 7, '#FFFFFF', 1.5)).join(''),
    garnrulle: () => R(26, 10, 48, 12, WOOD, 3, 2) + R(26, 80, 48, 12, WOOD, 3, 2) + F('M34,22 L66,22 Q74,50 66,80 L34,80 Q26,50 34,22 Z', '#6FA8D8', 2) + [32, 42, 52, 62, 72].map((y) => L(`M31,${y} Q50,${y + 6} 69,${y - 2}`, '#3F78A8', 2)).join('') + L('M66,70 Q84,74 92,92', '#6FA8D8', 2.6),
    tyg: () => F('M12,30 L74,22 L88,70 L26,84 Z', '#6FA8D8', 2) + F('M12,30 Q2,34 8,42 L26,84 Q18,60 12,30 Z', '#4F88B8', 1.7) + L('M24,38 L74,32 M28,50 L78,43 M31,62 L82,55 M35,73 L85,66 M34,28 L46,80 M50,26 L62,77 M64,24 L77,73', '#A9CDEB', 1.6),
    tshirt: () => F('M34,16 Q50,28 66,16 L92,30 L82,50 L72,44 L72,88 L28,88 L28,44 L18,50 L8,30 Z', '#6FA8D8', 2.4) + L('M34,16 Q50,32 66,16', OUT, 2),
    symaskin: () => R(8, 78, 84, 10, WOOD, 2, 2) + F('M20,78 L20,34 Q20,22 34,22 L80,22 L80,46 L68,46 L68,38 L40,38 L40,66 L80,66 L80,78 Z', '#F4F7FA', 2.2) + L('M74,46 L74,64', GREY, 3) + E(20, 38, 9, 9, GREY, 1.8) + R(48, 12, 8, 10, RED, 1, 1.5) + F('M50,66 L94,66 L94,74 L50,74 Z', '#6FA8D8', 1.5),
    second: () => F('M14,40 L86,40 L78,90 L22,90 Z', '#D9B98C', 2.2) + F('M30,42 Q26,22 40,16 Q50,24 60,16 Q74,22 70,42 Z', '#6FA8D8', 1.9) + F('M50,54 Q38,46 38,58 Q38,68 50,78 Q62,68 62,58 Q62,46 50,54 Z', RED, 1.7),
    fartyg: () => F('M6,60 L94,60 L82,84 L18,84 Z', '#33506B', 2) + R(24, 46, 52, 14, '#FFFFFF', 1, 1.8) + R(34, 22, 12, 24, RED, 0, 1.8) + R(56, 22, 12, 24, RED, 0, 1.8) + R(34, 22, 12, 6, OUT, 0, 0) + R(56, 22, 12, 6, OUT, 0, 0) + [[14, 46], [82, 46]].map(([x]) => L(`M${x},60 L${x},20`, OUT, 2)).join('') + L('M2,88 q8,-6 16,0 t16,0 t16,0 t16,0 t16,0 t16,0', '#5B9FC4', 3) + F('M40,20 Q50,8 70,12 Q60,16 56,20 Z', '#B9C0C6', 1),
  };
  const sky = (c = '#E4F2FA') => R(0, 0, 160, 120, c, 0, 0), sea = (y) => water(y), columns = (x, y, w, h, n) => Array.from({ length: n }, (_, i) => R(x + i * (w / (n - 1)) - 3, y, 6, h, '#F7F1E4', 0, 1.2)).join('');
  const table = (x, y, w) => R(x, y, w, 7, WOOD, 1, 1.6) + R(x + 6, y + 7, 6, 26, '#8A6242', 0, 1.3) + R(x + w - 12, y + 7, 6, 26, '#8A6242', 0, 1.3);
  const OSC = {
    // the Riksdag in Stockholm from the water: a wide stone house with columns in the middle
    riksdag: () => sky() + cloud(30, 22, 0.8) + R(12, 50, 136, 46, '#D9C8A6', 0, 1.8) + R(58, 40, 44, 56, '#E8DABA', 0, 1.8) + F('M54,40 L80,26 L106,40 Z', '#C9B58C', 1.7) + columns(63, 48, 34, 32, 5) + [20, 34, 48, 108, 122, 136].map((x) => R(x - 3, 58, 7, 11, '#7FA8C4', 0, 1.1) + R(x - 3, 76, 7, 11, '#7FA8C4', 0, 1.1)).join('') + R(74, 82, 12, 14, '#6B4A32', 0, 1.3) + L('M80,26 L80,10', OUT, 1.8) + R(80, 10, 18, 11, '#2A6EBB', 0, 1.1) + R(85, 10, 3, 11, SY, 0, 0) + R(80, 14, 18, 3, SY, 0, 0) + sea(100),
    // the government: people around a table with papers
    regering: (v) => R(0, 0, 160, 120, '#F3EEE4', 0, 0) + R(0, 92, 160, 28, '#C9A06A', 0, 0) + R(12, 14, 34, 30, '#CDE9F8', 0, 2) + L('M29,14 L29,44', OUT, 1.5) + [28, 62, 98, 132].map((x, i) => person({ ...BIG[(v + i * 2) % BIG.length], x, y: 104, s: 0.86 }).svg).join('') + F('M10,78 L150,78 L156,92 L4,92 Z', WOOD, 1.8) + R(10, 92, 140, 22, '#A9783F', 0, 1.6) + [30, 64, 100, 134].map((x) => F(`M${x - 8},85 L${x + 6},84 L${x + 8},89 L${x - 7},90 Z`, '#FFFFFF', 1)).join(''),
    // the royal castle in Stockholm: a large square house with rows of windows
    slott: () => sky() + cloud(120, 20, 0.8) + R(14, 34, 132, 64, '#D9AE86', 0, 1.9) + R(10, 30, 140, 6, '#C08E66', 0, 1.5) + [0, 1, 2].flatMap((r) => Array.from({ length: 9 }, (_, i) => R(20 + i * 14.2, 42 + r * 17, 7, 10, '#7FA8C4', 0, 1))).join('') + R(72, 80, 16, 18, '#6B4A32', 0, 1.4) + L('M80,30 L80,8', OUT, 1.8) + R(80, 8, 20, 12, '#2A6EBB', 0, 1.1) + R(85.5, 8, 3.4, 12, SY, 0, 0) + R(80, 12.4, 20, 3.4, SY, 0, 0) + R(0, 98, 160, 22, '#C9C2B6', 0, 1.4),
    ikaros: () => sky('#BFE0F2') + sun(132, 22, 14) + sea(92) + F('M0,96 Q14,72 34,80 Q46,86 48,96 Z', '#C9B58C', 1.5) + `<g transform="translate(74 82) rotate(16)">${[1, -1].map((d) => `<g transform="translate(0 -32) scale(${d} 1)">${[0, 1, 2, 3].map((i) => `<g transform="rotate(${-26 + i * 20})">${F('M3,0 Q20,-10 42,-3 Q22,6 3,4 Z', i % 2 ? '#FFFFFF' : '#EDE6D8', 1.4)}</g>`).join('')}</g>`).join('')}${person({ age: 'child', ...LOOKS[0], x: 0, y: 0, s: 0.86, la: [-9, -1, -19, -4], ra: [9, -1, 19, -4], mood: 'open' }).svg}</g>` + [[108, 66], [118, 80], [100, 84]].map(([x, y]) => `<g transform="rotate(38 ${x} ${y})">${F(`M${x - 5},${y} Q${x},${y - 4} ${x + 6},${y} Q${x},${y + 4} ${x - 5},${y} Z`, '#FFFFFF', 1)}</g>`).join(''),
    // two trees on the beach that have become a man and a woman
    askembla: () => sky('#DCEFF9') + sun(20, 20, 9) + sea(76) + F('M0,98 Q60,84 160,96 L160,120 L0,120 Z', '#EBD6A6', 1.4) + [[36, 1], [128, -1]].map(([x, d]) => R(x - 5, 50, 10, 52, '#9A7048', 2, 1.7) + F(`M${x - 24},52 Q${x - 26},26 ${x - 6},24 Q${x + 4},10 ${x + 16},24 Q${x + 30},32 ${x + 22},52 Q${x},62 ${x - 24},52 Z`, d > 0 ? '#7CBF6A' : '#A9CF6A', 1.7)).join('') + big(3, 68, { y: 112, s: 0.9 }) + big(1, 94, { y: 112, s: 0.88 }),
    gaia: () => R(0, 0, 160, 120, '#2F3F6B', 0, 0) + [[14, 14], [40, 8], [70, 18], [104, 8], [140, 16], [26, 34], [122, 34], [150, 44], [56, 32]].map(([x, y]) => E(x, y, 1.7, 1.7, '#FFF3B8', 0)).join('') + F('M0,64 Q36,40 74,56 Q112,36 160,62 L160,120 L0,120 Z', '#7CBF6A', 1.8) + F('M20,120 Q46,84 80,88 Q118,84 140,120 Z', '#A9CF6A', 1.4) + [[30, 70], [122, 66], [140, 78]].map(([x, y]) => spruce(x, y + 12, 0.5)).join('') + F('M62,102 Q74,92 92,100 Q84,110 66,108 Z', '#6FB3DC', 1.2),
    angbat: () => sky() + cloud(28, 20, 0.7) + sea(84) + F('M10,66 L150,66 L136,92 L24,92 Z', '#33506B', 2) + R(38, 52, 84, 14, '#FFFFFF', 1, 1.7) + [54, 86].map((x) => R(x, 24, 14, 28, RED, 0, 1.7) + R(x, 24, 14, 6, OUT, 0, 0)).join('') + F('M62,22 Q74,6 104,10 Q92,16 84,20 Z', '#B9C0C6', 1.1) + L('M24,66 L24,22 M136,66 L136,22', OUT, 2.2) + [36, 50, 64, 78, 92, 106, 120].map((x) => E(x, 76, 3, 3, '#CDE9F8', 1.1)).join('') + F('M0,90 Q20,85 40,90 T80,90 T120,90 T160,90 L160,120 L0,120 Z', '#6FB3DC', 1.3),
    // the one who stops and helps; the others walk past
    samarier: () => sky('#EAF3E0') + sun(140, 18, 9) + F('M0,64 Q50,48 100,60 T160,54 L160,120 L0,120 Z', '#DDC892', 1.3) + F('M0,96 Q80,84 160,92 L160,108 Q80,100 0,112 Z', '#EFE0B8', 1.2) + big(2, 20, { y: 74, s: 0.5, back: true }) + big(5, 144, { y: 72, s: 0.46, back: true }) + `<g transform="translate(88 106) rotate(-70)">${person({ ...BIG[3], x: 0, y: 0, s: 0.74, mood: 'sad' }).svg}</g>` + big(1, 122, { y: 112, s: 0.86, la: [-9, 6, -20, 10], lean: -8 }) + R(138, 100, 14, 11, '#8A6242', 2, 1.4),
    elevrad: (v) => R(0, 0, 160, 120, '#FBF1DF', 0, 0) + R(34, 8, 92, 36, '#3F7A5C', 2, 2.4) + TX(80, 32, 'ELEVRÅD', 15, '#FFFFFF') + R(0, 96, 160, 24, '#D9B98C', 0, 0) + kid(v, 30, { y: 108, s: 0.88 }) + kid(v + 2, 62, { y: 108, s: 0.88, ra: [6, -9, 10, -19] }) + kid(v + 4, 98, { y: 108, s: 0.88 }) + kid(v + 5, 130, { y: 108, s: 0.88 }) + table(14, 84, 132),
  };
  return { OWN, OSC };
}
module.exports = { make };
