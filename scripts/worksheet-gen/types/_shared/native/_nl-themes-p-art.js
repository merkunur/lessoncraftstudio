/**
 * _nl-themes-p-art.js: the drawings of the Dutch theme year for peuters and groep 1 (batch nl-themes-p, Daily Teaching System,
 * 2026-12-23), beside those of the Swedish preschool year, the French one (pancake batter, beach, masks) and nl-world-k
 * (Sinterklaas and his ship, the paper lantern on its stick): Sint-Maarten, "Zie ginds komt de stoomboot", "Slaap, kindje,
 * slaap" and five old games of Koningsdag. All names begin with "nlp_"; they join the tables OBJ and SC of the kit.
 * Pieten have a few smudges of soot on the cheek and nothing else. Scenes 160 x 120, things 100 x 100.
 */
'use strict';
const A = require('./_sv-p-themes-art.js');
require('./_fr-units-p-art.js');                     // fr_oeuf, fr_farine, fr_c1 … fr_c4, fr_plage, fr_rossignol, fr_chevreuil, fr_deux
const { uri } = { uri: require('./_fr-world-k-art-base.js').img };
const NW = require('./_nl-world-k-art.js');
const { R, F, G, L, E, OUT, kid, big, rot } = A;
const S = A.SC, O = A.OBJ;
const K8 = (n) => ((Number(n) % 8) + 8) % 8, GOLD = '#F4C542', RED = '#D9534F', WOOD = '#B07A48';
const img = uri, put = (s, x, y, q) => G(x, y, q / 100, s);
const FWD = [8, 4, 16, 3], UP = [7, -7, 9, -17], UPL = [-7, -7, -9, -17];
const lampion = (x, y, q) => put(NW.OBJ.lampion(), x, y, q);
/** a sweet singing mouth is a round one: mood open; two notes above it */
const noten = (x, y, s = 1) => G(x, y, s, L('M0,0 V-12 L8,-14 V-2', OUT, 2) + E(-2.4, 0, 3, 2.2, OUT, 0) + E(5.6, -2, 3, 2.2, OUT, 0));
const nacht = () => R(0, 0, 160, 120, '#2B3A67', 0, 0) + E(20, 18, 8, 8, '#F6E9A8', 0) + E(24, 15, 7, 7, '#2B3A67', 0) + [[52, 12], [84, 20], [132, 10], [148, 28]].map(([x, y]) => E(x, y, 1.4, 1.4, '#FFFFFF', 0)).join('');
const huis = (x, w, h, c) => R(x, 92 - h, w, h, c, 0, 2) + F(`M${x - 3},${92 - h} L${x + w / 2},${92 - h - 18} L${x + w + 3},${92 - h} Z`, '#8A4B3C', 2) + [[0.2, 0.25], [0.6, 0.25]].map(([a, b]) => R(x + w * a, 92 - h + h * b, w * 0.2, h * 0.22, '#FFE9A8', 1, 1.6)).join('') + R(x + w * 0.38, 92 - h * 0.42, w * 0.24, h * 0.42, '#5C7A4E', 1, 1.6);

/* ---------------------------------------------------------------- Sint-Maarten */
S.nlp_maak = (v) => A.room('#F6EBD6') + R(10, 12, 38, 32, '#7E93BE', 1, 2) + L('M29,12 V44 M10,28 H48', '#FFFFFF', 2) + kid(K8(v), 62, { s: 1.15, y: 128, mood: 'smile', coat: 'red', ra: [8, 2, 17, 0], la: [-6, 6, -2, 12] }) + R(20, 90, 124, 9, '#D9B27C', 2, 2.4) + R(28, 99, 7, 21, '#B98545', 0, 1.8) + R(129, 99, 7, 21, '#B98545', 0, 1.8)
  + F('M88,58 H112 V62 H88 Z', '#4A7BD0', 2) + F('M88,62 Q74,74 88,88 L112,88 Q126,74 112,62 Z', '#F7C948', 2.4) + L('M94,62 Q84,74 94,88 M100,62 V88 M106,62 Q116,74 106,88', '#E08A2E', 1.8) + L('M91,58 Q100,46 109,58', OUT, 1.8) + rot(36, 84, -8, R(-9, -3, 18, 8, '#E98AB0', 1, 1.4)) + rot(130, 84, 24, R(-3, -9, 6, 14, '#FFFFFF', 2, 1.6) + R(-3, -12, 6, 4, RED, 1, 1.4));
/* the same child in the same red coat and yellow hat walks, sings and gets something: it is one evening */
S.nlp_loop = (v) => nacht() + huis(6, 34, 38, '#C98A6B') + huis(48, 30, 46, '#D9C08F') + huis(120, 36, 40, '#B5705C') + R(0, 92, 160, 28, '#55617F', 0, 0) + L('M0,92 H160', '#3B4666', 2) + lampion(18, 58, 40) + kid(K8(v), 30, { s: 0.98, y: 114, coat: 'red', hat: 'yellow', ra: UP }) + big([1, 2, 3, 5, 6][K8(v) % 5], 78, { s: 0.94, y: 114, coat: 'purple', hat: 'green', la: [-8, 7, -12, 15], ra: [8, 7, 12, 15] }) + lampion(112, 58, 40) + kid(K8(v + 3), 124, { s: 0.98, y: 114, coat: 'blue', hat: 'red', ra: UP });
S.nlp_zing = (v) => R(0, 0, 160, 120, '#3A4A78', 0, 0) + R(20, 0, 120, 98, '#B5705C', 0, 0) + [10, 26, 42, 58, 74, 90].map((y) => L(`M20,${y} H140`, '#9E5C4B', 1.2)).join('') + R(55, 10, 50, 90, '#FFE9A8', 1, 3) + big(6, 80, { s: 0.88, y: 100, mood: 'smile', la: [-8, 6, -9, 13], ra: [8, 6, 9, 13] }) + R(0, 100, 160, 20, '#55617F', 0, 0) + R(48, 98, 64, 6, '#C9CED6', 1, 1.8) + lampion(18, 58, 36) + kid(K8(v), 28, { s: 1.02, y: 122, back: 1, coat: 'red', hat: 'yellow', ra: UP }) + lampion(118, 58, 36) + kid(K8(v + 3), 130, { s: 1.02, y: 122, back: 1, coat: 'blue', hat: 'red', la: UPL }) + noten(46, 44, 1.1) + noten(116, 34, 1.1);
S.nlp_krijg = (v) => R(0, 0, 160, 120, '#FFF3CF', 0, 0) + R(0, 102, 160, 18, '#C9A77E', 0, 0) + big(6, 44, { s: 1.0, y: 114, mood: 'smile', ra: [9, 5, 26, 3], la: [-8, 7, -4, 14] }) + kid(K8(v), 122, { s: 1.1, y: 114, mood: 'smile', coat: 'red', hat: 'yellow', la: [-8, 4, -15, 6], ra: [6, 7, -4, 13] }) + F('M88,72 L112,72 L109,98 L91,98 Z', '#8E6CC5', 2.2) + L('M91,72 Q100,58 109,72', OUT, 2.4) + E(82, 57, 9, 8.4, '#F2913A', 2.2) + F('M82,49 q5,-6 9,-2 q-4,5 -9,2 Z', '#5FAF5B', 1.4) + L('M88,66 l5,4 M93,62 l6,1', '#F2784B', 2);

/* ---------------------------------------------------------------- Zie ginds komt de stoomboot */
const zee = (y) => R(0, y, 160, 120 - y, '#8CC7E8', 0, 0) + L(`M6,${y + 10} q8,-6 16,0 t16,0 M104,${y + 14} q8,-6 16,0 t16,0`, '#FFFFFF', 2.4);
const lucht = () => R(0, 0, 160, 120, '#DCEAF4', 0, 0) + A.cloud(134, 16, 0.7);
/** the deck seen from the side: planks, a white rail, the red funnel */
const dek = (y, o = {}) => (o.pijp === 0 ? '' : R(120, y - 62, 22, 62, '#C8313E', 0, 2.4) + R(120, y - 48, 22, 9, '#FFFFFF', 0, 0) + E(136, y - 72, 10, 7, '#D5DBE0', 1.8) + E(150, y - 82, 9, 6, '#D5DBE0', 1.8)) + F(`M0,${y} L160,${y} L160,120 L0,120 Z`, '#7A3B34', 2.4) + L(`M0,${y + 8} H160`, GOLD, 3) + R(0, y - 5, 160, 6, '#C99763', 0, 1.8);
S.nlp_boot = (v) => NW.SC.sint('boot' + K8(v));
/** Sinterklaas stands on the deck: his figure is cut out of the scene of nl-world-k, seen from near by */
S.nlp_staat = () => `<g transform="scale(1.7391) translate(-32 -6)">${NW.SC.sint('boot0').replace(/nwkwit/g, 'nlpwit')}</g>`;
S.nlp_paard = () => lucht() + zee(72) + dek(96) + `<g transform="rotate(-9 62 60)">${put(NW.OBJ.schimmel().replace(/nwkwit/g, 'nlpwit2'), 16, 6, 88)}</g>` + L('M22,92 q6,-7 12,0 M70,92 q6,-7 12,0 M96,40 q7,4 4,11 M12,40 q-7,4 -4,11', '#F2784B', 3);
S.nlp_wimpel = () => lucht() + zee(80) + dek(100, { pijp: 0 }) + R(24, 12, 5, 84, WOOD, 1, 2) + R(131, 12, 5, 84, WOOD, 1, 2) + L('M27,18 Q80,46 134,18', OUT, 2.4) + [[38, 24, RED], [56, 31, GOLD], [74, 34, '#4A7BD0'], [92, 33, '#5FAF5B'], [110, 28, RED]].map(([x, y, c], i) => rot(x, y, 18 + (i % 2) * 8, F('M-8,0 L8,0 L4,26 Z', c, 2))).join('') + F('M29,54 Q48,46 62,56 T96,54 L94,68 Q76,72 62,68 T29,72 Z', '#F2913A', 2.4) + L('M108,60 q9,-6 18,0 M106,72 q9,-6 18,0', '#9FB4C4', 2.4);

/* ---------------------------------------------------------------- Slaap, kindje, slaap */
S.nlp_slaap = (v) => R(0, 0, 160, 120, '#3E4C7E', 0, 0) + R(98, 10, 44, 38, '#1B2550', 1, 2.4) + E(126, 24, 7, 7, '#F6E9A8', 0) + E(110, 34, 1.4, 1.4, '#FFFFFF', 0) + E(108, 18, 1.4, 1.4, '#FFFFFF', 0) + R(0, 102, 160, 18, '#7A5B45', 0, 0) + R(12, 58, 8, 50, WOOD, 2, 2.2) + R(140, 72, 8, 36, WOOD, 2, 2.2) + R(18, 88, 124, 13, WOOD, 1, 2.2) + A.lie(K8(v), 44, 78, '#8E6CC5', { s: 1 });
const wei = () => R(0, 0, 160, 120, '#D6EEF8', 0, 0) + A.cloud(30, 18, 0.8) + F('M0,66 Q50,54 100,62 T160,58 L160,120 L0,120 Z', '#8CC47A', 0) + [12, 40, 74, 118, 146].map((x, i) => L(`M${x},${112 - (i % 2) * 8} l-3,-8 M${x},${112 - (i % 2) * 8} l0,-10 M${x},${112 - (i % 2) * 8} l3,-8`, '#4E9A4A', 2)).join('');
S.nlp_schaap = () => wei() + schaap(78, 54, 1.2) + L('M0,74 H160 M0,86 H160', OUT, 6) + L('M0,74 H160 M0,86 H160', '#C99763', 3.4) + [14, 146].map((x) => R(x - 4, 66, 8, 32, '#C99763', 1, 2)).join('');
/** a sheep of our own, from the side: the feet are what the song is about */
const schaap = (x, y, s, o = {}) => G(x, y, s, [-20, -8, 12, 24].map((q) => R(q - 4, 14, 8, 20, '#5B5048', 1, 2) + R(q - 5.4, 31, 11, 11, '#FFFFFF', 3, 2.4)).join('') + F('M-34,4 Q-44,-8 -32,-16 Q-32,-30 -16,-27 Q-6,-38 6,-29 Q20,-36 26,-24 Q40,-22 36,-8 Q44,4 32,12 Q24,22 10,17 Q-2,24 -14,17 Q-30,20 -34,4 Z', '#FFFDF4', 2.8) + (o.laag ? G(38, 10, 1, E(0, 0, 11, 15, '#5B5048', 2.4) + E(-11, -7, 7, 4, '#5B5048', 2) + E(3, -3, 2, 2.4, '#FFFFFF', 0) + E(3.4, -2.6, 1.1, 1.4, OUT, 0)) : G(40, -18, 1, E(0, 0, 11, 14, '#5B5048', 2.4) + E(-12, -5, 8, 4, '#5B5048', 2) + E(3, -3, 2.4, 2.8, '#FFFFFF', 0) + E(3.6, -2.6, 1.3, 1.6, OUT, 0) + F('M-10,-10 Q-6,-20 2,-14 Q8,-18 9,-8 Q0,-12 -10,-10 Z', '#FFFDF4', 2))));
S.nlp_voet = () => wei() + schaap(70, 56, 1.35) + L('M36,116 q-7,-3 -9,-9 M120,116 q7,-3 9,-9', '#F2784B', 3);
S.nlp_melk = () => wei() + schaap(58, 62, 1.12, { laag: 1 }) + F('M88,88 L146,88 Q142,110 117,110 Q92,110 88,88 Z', '#4A7BD0', 2.8) + E(117, 88, 29, 7, '#FFFFFF', 2.6) + L('M104,88 q6,-3 12,0 M120,90 q5,-2 9,0', '#B9C7D2', 1.8);

/* ---------------------------------------------------------------- oude spelletjes van Koningsdag */
/** the string of little flags over the field: orange, and the red, white and blue of the flag */
const veld = () => R(0, 0, 160, 120, '#D6EEF8', 0, 0) + F('M0,58 Q60,50 160,56 L160,120 L0,120 Z', '#9CCB84', 0) + L('M0,6 Q80,26 160,6', OUT, 1.8) + [[14, 9], [38, 13], [62, 16], [86, 16], [110, 14], [134, 10]].map(([x, y], i) => F(`M${x},${y} h12 l-6,13 Z`, ['#F2913A', '#D9534F', '#FFFFFF', '#4A7BD0'][i % 4], 1.6)).join('');
const ZAK = 'M-15,-25 Q-10,-29 -5,-25 Q0,-22 5,-26 Q11,-29 15,-24 Q17,-12 21,-2 Q22,6 14,7 Q0,10 -14,7 Q-22,6 -20,-2 Q-16,-12 -15,-25 Z';
const zak = (x, y, s = 1, w = 2.2) => G(x, y, s, F(ZAK, '#D9B27C', w) + L('M-10,-20 Q-9,-8 -13,2 M2,-19 Q-1,-8 3,3 M11,-20 Q10,-8 15,1', '#B98F58', w * 0.55) + R(-7, -12, 11, 9, '#F2913A', 1, w * 0.5));
S.nlp_zak = (v) => veld() + [44, 112].map((x, i) => kid(K8(v + i * 3), x, { s: 1.12, y: 104 - i * 6, mood: 'smile', la: [-8, 8, -11, 17], ra: [8, 8, 11, 17] }) + zak(x, 104 - i * 6, 1.12)).join('') + L('M30,116 q6,-6 12,0 M100,112 q6,-6 12,0', '#F2784B', 2.8);
const blik = (x, y, c) => R(x - 8, y - 18, 16, 18, c, 1, 2) + E(x, y - 18, 8, 2.4, '#E6EAEE', 1.6) + L(`M${x - 8},${y - 6} H${x + 8}`, '#FFFFFF', 2.4);
const toren = (x, y) => blik(x - 17, y, '#4A7BD0') + blik(x, y, '#F2913A') + blik(x + 17, y, '#5FAF5B') + blik(x - 8.5, y - 18, '#D9534F') + blik(x + 8.5, y - 18, '#F4C542') + blik(x, y - 36, '#8E6CC5');
S.nlp_blik = (v) => veld() + kid(K8(v), 32, { s: 1.15, y: 114, mood: 'smile', ra: UP, la: [-7, 6, -9, 13] }) + E(62, 40, 6.5, 6.5, '#D9534F', 2) + L('M72,44 q6,3 11,8', '#F2784B', 2.6) + R(92, 88, 58, 7, WOOD, 1, 2) + R(97, 95, 6, 21, WOOD, 0, 1.8) + R(139, 95, 6, 21, WOOD, 0, 1.8) + toren(121, 88);
const pieper = (x, y, s = 1) => G(x, y, s, E(0, 0, 8.4, 6.4, '#CBA064', 2) + E(-3, -1, 0.9, 0.9, '#8B6A3A', 0) + E(3, 1.6, 0.9, 0.9, '#8B6A3A', 0));
S.nlp_lepel = (v) => veld() + kid(K8(v + 1), 56, { s: 1.22, y: 116, mood: 'smile', ra: [9, 3, 18, 1], la: [-8, 5, -13, 11] }) + L('M78,66 L104,64', OUT, 5.4) + L('M78,66 L104,64', '#D9DEE3', 3) + E(111, 64, 10, 5.4, '#D9DEE3', 2.2) + pieper(111, 57, 1.15) + L('M20,60 h14 M16,72 h16 M20,84 h14', '#F2784B', 2.8) + R(136, 62, 5, 52, WOOD, 0, 1.8) + F('M141,62 l16,7 l-16,7 Z', '#F2913A', 1.8);
const koek = (x, y, s = 1, w = 2.2) => G(x, y, s, F('M-12,-7 Q-12,-9 -9,-9 H9 Q12,-9 12,-7 V1 Q9,0 8.5,3 Q5,3 5,7 Q3,7 2.5,9 H-9 Q-12,9 -12,6 Z', '#B9783C', w) + F('M-12,-7 Q-12,-9 -9,-9 H9 Q12,-9 12,-7 V-4.5 H-12 Z', '#6E4220', w * 0.6) + L('M-8,1 h2 M-3,4 h2 M1,-1 h2 M-6,6 h1.6 M6,-1 h1.4', '#8F5826', w * 0.6));
S.nlp_koek = (v) => veld() + big(K8(v + 2), 128, { s: 0.98, y: 116, mood: 'smile', la: [-9, -5, -18, -12], ra: [8, 7, 10, 15] }) + L('M20,26 L108,40', OUT, 2.6) + R(15, 22, 6, 92, WOOD, 1, 2) + L('M46,31 V42 M80,36 V42', OUT, 1.8) + koek(46, 49) + koek(80, 49) + kid(K8(v), 46, { s: 0.88, y: 118, mood: 'open', la: [-6, 8, 2, 13], ra: [6, 8, -2, 13] }) + kid(K8(v + 4), 80, { s: 0.88, y: 118, mood: 'open', la: [-6, 8, 2, 13], ra: [6, 8, -2, 13] });
const ringen = (x, y, s, c) => G(x, y, s, `<ellipse cx="0" cy="0" rx="13" ry="5.4" fill="none" stroke="${OUT}" stroke-width="7"/><ellipse cx="0" cy="0" rx="13" ry="5.4" fill="none" stroke="${c}" stroke-width="4"/>`);
S.nlp_ring = (v) => veld() + kid(K8(v + 5), 34, { s: 1.15, y: 114, mood: 'smile', ra: [9, 1, 18, -4], la: [-7, 6, -9, 13] }) + ringen(76, 56, 0.9, '#D9534F') + L('M60,48 q8,-6 15,-3', '#F2784B', 2.6) + E(124, 108, 27, 7, '#C99763', 2.2) + R(120, 62, 8, 44, '#F2913A', 3, 2.2) + ringen(124, 100, 1, '#4A7BD0') + ringen(124, 91, 1, '#5FAF5B');
/* the same ball, the same rope, the same shovel beside the word and in the game */
const voetbal = (x, y, q) => G(x, y, q, G(-50, -50, 1, E(50, 50, 46, 46, '#FFFFFF', 5) + F('M50,32 L67,45 L60,64 L40,64 L33,45 Z', OUT, 0) + L('M50,32 L50,6 M67,45 L92,38 M60,64 L74,86 M40,64 L26,86 M33,45 L8,38', OUT, 4)));
const schep = (x, y, a, q, c = '#4A7BD0') => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${q})">` + R(-4, -44, 8, 52, WOOD, 3, 3) + R(-13, -50, 26, 9, '#F2784B', 4, 3) + F('M-17,6 L17,6 L17,30 Q14,46 0,50 Q-14,46 -17,30 Z', c, 3.4) + L('M0,14 V34', '#FFFFFF', 3) + '</g>';
const grasveld = () => R(0, 0, 160, 120, '#E4F2FA', 0, 0) + F('M0,84 Q40,74 80,83 T160,80 L160,120 L0,120 Z', '#B9DDA0', 0);
S.nlp_voetbal = (v) => grasveld() + L('M118,92 V42 H156 V92', OUT, 6) + L('M118,92 V42 H156 V92', '#FFFFFF', 3.4) + kid(K8(v), 48, { y: 110, s: 1.25, mood: 'smile', rl: [10, 6, 20, 8], la: [-8, 2, -15, -4], ra: [8, 2, 14, 6] }) + voetbal(98, 98, 0.24) + L('M78,100 h8 M76,92 h8', '#F2784B', 2.4);
S.nlp_zand = (v) => grasveld() + F('M22,82 L138,82 L154,114 L6,114 Z', '#EBCB8E', 2) + F('M92,100 Q108,74 126,100 Z', '#D9B26C', 1.8) + kid(K8(v), 50, { y: 108, s: 1.12, mood: 'smile', ra: [9, 5, 21, 5], la: [-7, 6, -9, 13] }) + schep(88, 84, -24, 0.52) + R(4, 108, 152, 8, WOOD, 2, 1.8);
S.nlp_emmer = (v) => veld() + kid(K8(v + 2), 40, { s: 1.15, y: 114, mood: 'smile', ra: [9, 1, 18, -4], la: [-7, 6, -9, 13] }) + E(80, 46, 7.5, 7.5, '#D9534F', 2.2) + L('M64,50 q6,-5 10,-6', '#F2784B', 2.6) + G(124, 86, 1, L('M-19,-20 Q0,-52 19,-20', OUT, 2.6) + F('M-21,-20 L21,-20 L16,24 L-16,24 Z', '#5FAF5B', 2.4) + E(0, -20, 21, 5.4, '#3F8F4B', 2.2));
O.nlp_bal = () => voetbal(50, 50, 0.9);
O.nlp_touw = () => L('M20,34 Q6,96 50,92 Q94,96 80,34', OUT, 7) + L('M20,34 Q6,96 50,92 Q94,96 80,34', '#D9534F', 4) + L('M34,80 Q50,58 66,80 Q50,102 34,80', OUT, 7) + L('M34,80 Q50,58 66,80 Q50,102 34,80', '#D9534F', 4) + R(14, 8, 12, 30, '#F4C542', 5, 2.6) + R(74, 8, 12, 30, '#F4C542', 5, 2.6);
O.nlp_schep = () => schep(50, 50, 28, 0.94);

/* ---------------------------------------------------------------- the kitchen */
/** a full cup: the child colours a ring for every cup that goes in */
const beker = (vol, top, lab) => L('M80,44 Q100,44 97,62 Q94,80 76,78', OUT, 10) + L('M80,44 Q100,44 97,62 Q94,80 76,78', '#BFE4F2', 5) + F('M14,26 L82,26 L76,92 Q75,96 70,96 L26,96 Q21,96 20,92 Z', '#EAF6FA', 3) + F('M17,34 L79,34 L74,90 Q73,93 70,93 L26,93 Q23,93 22,90 Z', vol, 0) + top + lab;
const plaatje = (inner) => R(31, 50, 34, 32, '#FFFFFF', 5, 2.2) + inner;
O.nlp_bekerbloem = () => beker('#F1DDB4', F('M16,34 Q24,14 38,18 Q50,4 62,18 Q74,16 80,34 Z', '#F8EACB', 2.6) + [[34, 26], [48, 18], [60, 27], [46, 30]].map(([x, y]) => E(x, y, 1.3, 1.3, '#C9A66B', 0)).join(''), plaatje([[48, 57, 0], [42, 61, -30], [54, 61, 30], [42, 69, -30], [54, 69, 30]].map(([x, y, a]) => rot(x, y, a, E(0, 0, 2.6, 5, '#E9B949', 1.3))).join('') + L('M48,58 V79', '#B98A2B', 1.8)));
O.nlp_bekermelk = () => beker('#FFFFFF', E(48, 34, 31, 5.5, '#FFFFFF', 2.6) + L('M34,34 q7,-3 13,0', '#C7D4DD', 2), R(29, 48, 38, 38, '#DCEBFA', 5, 2.2) + img('At the Supermarket/milk', 31, 50, 34));
O.nlp_olielepel = () => rot(46, 54, -32, R(-46, -4, 56, 8, '#C2CAD1', 4, 2.2) + E(28, 0, 23, 15, '#C2CAD1', 2.4) + E(28, -2, 17, 9.5, '#F4C542', 1.4) + L('M18,-4 q6,-4 13,-3', '#FFF3B8', 2.4)) + F('M70,60 Q79,73 77,79 Q75,85 70,85 Q65,85 63,79 Q61,73 70,60 Z', '#F4C542', 2);
/** two hands of one adult: the left one holds the end of the half apple, the knife stands at the other end */
O.nlp_snij = () => {
  const huid = '#C98B5E', mouw = '#4A7BD0', S2 = (d, c, w) => L(d, OUT, w + 4) + L(d, c, w);
  return R(4, 78, 92, 14, '#D9B27C', 5, 2.6) + F('M24,78 Q18,46 46,46 Q74,46 70,78 Z', '#FBEFC8', 2.8) + L('M24,77 Q18,46 46,46 Q74,46 70,77', '#D9534F', 4.4) + E(47, 66, 2.2, 4, '#6B4426', 0)
    + F('M79,78 Q78,66 90,66 L92,78 Z', '#FBEFC8', 2.2) + L('M80,76 Q79,66 90,66', '#D9534F', 3.4)
    + F('M58,36 L64,34 L66,70 L60,74 Q56,56 58,36 Z', '#E3E8EC', 2.2) + R(57, 14, 9, 22, '#4A3B32', 3, 2)
    + S2('M100,2 L80,18', mouw, 18) + S2('M78,20 L68,24', huid, 12) + S2('M70,19 L58,20 M70,25 L58,27', huid, 4.6)
    + S2('M0,14 L14,38', mouw, 18) + S2('M16,42 L22,50', huid, 13) + S2('M22,48 L31,52 M20,53 L29,58', huid, 4.8);
};

/* what each game needs */
O.nlp_zak = () => zak(50, 66, 2.1, 1.4);
O.nlp_blikken = () => G(50, 92, 1.55, toren(0, 0));
O.nlp_lepelpieper = () => L('M8,62 L62,54', OUT, 9) + L('M8,62 L62,54', '#D9DEE3', 5) + E(76, 53, 20, 11, '#D9DEE3', 3) + pieper(76, 40, 2.1);
O.nlp_koek = () => L('M6,14 H94', OUT, 4) + L('M50,14 V38', OUT, 3) + koek(50, 61, 2.7, 1.3);
O.nlp_ringen = () => ringen(50, 74, 2.5, '#D9534F') + ringen(50, 52, 2.5, '#4A7BD0') + ringen(50, 30, 2.5, '#5FAF5B');

/** a mask on a flat stick, for the dressing-up box */
O.nlp_masker = () => R(77, 48, 8, 50, '#D9B27C', 3, 3) + F('M50,30 Q30,12 8,22 Q2,54 24,64 Q42,66 50,50 Q58,66 76,64 Q98,54 92,22 Q70,12 50,30 Z', '#8E6CC5', 3.6) + E(29, 41, 10, 7.4, '#FFFFFF', 3) + E(71, 41, 10, 7.4, '#FFFFFF', 3) + [[14, 30], [86, 30], [50, 40]].map(([x, y]) => E(x, y, 3.2, 3.2, GOLD, 1.8)).join('');
/** a round paper lantern hanging from a cord, 68 x 100 from x = 16; no flame: children carry a small lamp on batteries */
const slinger = (f) => L('M16,6 H84', OUT, 3) + L('M50,6 V20', OUT, 2.6) + R(38, 19, 24, 7, '#4A5A78', 2, 2.6) + F('M38,26 Q14,36 14,54 Q14,72 38,82 L62,82 Q86,72 86,54 Q86,36 62,26 Z'.replace(/14/g, '19').replace(/86/g, '81'), f, 3.2) + L('M41,26 Q31,40 31,54 Q31,68 41,82 M50,26 V82 M59,26 Q69,40 69,54 Q69,68 59,82', OUT, 1.8) + R(38, 82, 24, 6, '#4A5A78', 2, 2.6) + L('M46,88 V96 M50,88 V97 M54,88 V96', OUT, 1.8);

module.exports = { slinger, mask: require('./_fr-units-p-art.js').mask };
