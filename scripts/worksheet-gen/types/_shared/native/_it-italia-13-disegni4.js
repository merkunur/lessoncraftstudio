/** _it-italia-13-disegni4.js: disegni per it2-soc-una-volta: la casa degli anni Sessanta, il baratto. */
'use strict';
module.exports = (D) => {
  const { Q, SC, OWN, BIG } = D, { OUT, G, R, E, L, F, r, e, p, l, range, img, kid, big } = Q, seg = D.seg3;
  /** una cucina con soggiorno verso il 1960: televisore, frigorifero, lavatrice, telefono, radio; i vicini guardano insieme */
  BIG.casa60 = (at = {}) => {
    let s = R(0, 0, 580, 236, '#F6E7C9', 0, 0) + range(24, (i) => `<path d="M${i * 25 + 8},8 V150" stroke="#EBD6AE" stroke-width="5"/>`) + R(0, 160, 580, 76, '#C98F5D', 0, 0) + range(5, (i) => l(`M0,${174 + i * 15} H580`, '#B27A4B', 1.4)) + R(0, 154, 580, 7, '#8C5B34', 0, 1.2);
    s += img('around the house/refrigerator', 4, 62, 112) + img('around the house/washing_machine', 98, 92, 84);
    s += r(196, 104, 72, 60, '#A9713F', 2, 2.2) + r(202, 112, 60, 20, '#BC824D', 1, 1.6) + r(202, 137, 60, 20, '#BC824D', 1, 1.6) + img('su/radio', 206, 52, 54);
    s += r(400, 118, 84, 50, '#A9713F', 2, 2.2) + img('around the house/television', 402, 42, 82);
    s += r(520, 106, 44, 62, '#A9713F', 2, 2.2) + img('around the house/telephone', 518, 62, 50);
    /* seen from behind: they sit in front of the television and look at it; clothes of 1960 */
    const siede = (f, x, s, c, o) => D.lunghe(f(o.v, x, { s, y: 246, back: true, top: c, bottom: o.b || 'pants', bottomColor: o.bc || 'navy', hair: o.hair, hairColor: o.hc }), c) + r(x - 15 * s, 190, 30 * s, 34, '#B9824C', 2, 2) + range(3, (i) => l(`M${x - 8 * s + i * 8 * s},193 v28`, '#7A5230', 1.6));
    s += siede(big, 352, 1, '#6E7B87', { v: 5, hair: 'short', hc: 'grey' }) + siede(kid, 398, 1.25, '#F3E3C3', { v: 1, hair: 'short', hc: 'dark', b: 'shorts' }) + siede(kid, 446, 1.25, '#C9553F', { v: 3, hair: 'braids', hc: 'brown', b: 'skirt', bc: '#C9553F' }) + siede(big, 494, 1, '#5B7F6B', { v: 1, hair: 'bun', hc: 'dark', b: 'skirt', bc: '#5B7F6B' });
    s += seg(at.frigorifero, 30, 34, 52, 74) + seg(at.lavatrice, 140, 60, 140, 104) + seg(at.radio, 196, 34, 216, 80) + seg(at.televisore, 380, 34, 416, 74) + seg(at.telefono, 560, 36, 546, 76);
    return { vb: [580, 236], svg: s };
  };
  /** baratto: al mercato di un villaggio, vestiti di una volta; un sacco di grano in cambio di un vaso */
  SC.baratto = () => D.lawn('#E4F2FA', '#C6DBA2') + F('M0,92 Q80,84 160,92 V120 H0 Z', '#DCC9A1', 1.4)
    + [[30, 66, 34, 24], [124, 64, 38, 26]].map(([x, y, w, h]) => r(x - w / 2, y - h, w, h, '#E9DCC0', 0, 1.8) + p(`M${x - w / 2 - 4},${y - h + 1} L${x},${y - h - 17} L${x + w / 2 + 4},${y - h + 1} Z`, '#B98A4E', 1.8) + r(x - 4, y - 13, 8, 13, '#8B5E3C', 0, 1.3)).join('')
    + r(62, 40, 36, 5, '#C9553F', 1, 1.6) + l('M65,45 V70 M95,45 V70', '#8B5E3C', 2.6) + r(62, 62, 36, 8, '#B07A48', 1, 1.6) + [70, 80, 90].map((x, i) => e(x, 59, 4.2, 3.6, ['#D9534F', '#F4C542', '#6BB36B'][i], 1.2)).join('')
    + D.lunghe(big(0, 32, { s: 0.98, y: 114, top: '#C8A06A', bottom: 'dress', hair: 'short', hairColor: 'brown', skin: 's2', beard: false, toR: [56, 74], over: ({ B, hy }) => r(-B.hip - 3, -B.hipY - 4, B.hip * 2 + 6, 3.4, '#6B4A2A', 1, 1) }), '#C8A06A')
    + D.lunghe(big(1, 128, { s: 0.98, y: 114, top: '#7F9BB0', bottom: 'dress', hair: 'long', hairColor: 'dark', skin: 's3', toL: [104, 74], over: (o) => D.CAPI.faz('#F2E8D2')(o) + r(-o.B.hip - 3, -o.B.hipY - 4, o.B.hip * 2 + 6, 3.4, '#6B4A2A', 1, 1) }), '#7F9BB0')
    + p('M48,94 Q44,78 54,72 L52,66 Q59,62 67,66 L65,72 Q76,78 71,94 Q60,99 48,94 Z', '#E6D3A6', 1.8) + e(59.5, 66.6, 7, 2.6, '#E2B33C', 1.2) + l('M53,72 H66', '#8B5E3C', 1.8) + l('M59,92 V80 M59,84 l-4,-4 M59,84 l4,-4 M59,88 l-4,-4 M59,88 l4,-4', '#C98F27', 1.6)
    + p('M94,66 H108 L105,72 Q115,82 106,95 H96 Q87,82 97,72 Z', '#C9693F', 1.8) + l('M92,82 q3,-4 6,0 t6,0 t6,0', '#F2E1B8', 1.8) + l('M72,104 H92 m-5,-4 l5,4 l-5,4', '#D35427', 2.6) + l('M92,112 H72 m5,-4 l-5,4 l5,4', '#D35427', 2.6);
};
