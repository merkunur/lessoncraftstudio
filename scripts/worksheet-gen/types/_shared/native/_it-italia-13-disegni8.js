/** _it-italia-13-disegni8.js: disegni per stato3, lavoro3, patrimonio3: segni degli stemmi, bandiere UE e ONU, tre cerchi, bottega e fabbrica, pasta, prodotti, cento monete, chi va a piedi. */
'use strict';
module.exports = (D) => {
  const { Q, SC, OWN, BIG, T, M, lawn, sun, bandiera, COLO } = D, { OUT, G, R, E, L, F, r, e, p, l, rot, range, img, kid, big } = Q, tondo = D.tondo;
  const f1 = (x) => Math.round(x * 10) / 10;
  /* ---- il segno che c’è nello stemma, da solo */
  OWN.segno = (k) => e(50, 50, 46, 46, '#FFFDF4', 2.6) + ({
    toro: () => img('farm animals/bull', 14, 16, 72), leone: () => p('M46,44 Q30,14 8,18 Q12,26 18,28 Q12,30 14,36 Q20,38 24,38 Q22,44 28,46 Q38,52 46,50 Z', '#F4C542', 2.2) + l('M44,46 Q32,28 16,22 M42,48 Q32,36 20,33', OUT, 1.4) + img('zoo animals/lion', 24, 18, 66),
    lettere: () => T(50, 60, 'SPQR', 28, '#B5322B'),
    giglio: () => p('M50,14 Q66,34 58,56 H42 Q34,34 50,14 Z', '#D3403C', 2.4) + p('M44,56 Q40,34 24,34 Q14,38 18,50 Q28,46 32,56 Z', '#D3403C', 2.4) + p('M56,56 Q60,34 76,34 Q86,38 82,50 Q72,46 68,56 Z', '#D3403C', 2.4) + r(30, 56, 40, 8, '#D3403C', 2, 2.4) + p('M44,64 H56 L50,84 Z', '#D3403C', 2.4) + p('M36,64 Q34,78 26,78 L42,64 Z M64,64 Q66,78 74,78 L58,64 Z', '#D3403C', 2),
  })[k]();
  const stelle = (cx, cy, R0, q, n = 12) => range(n, (i) => M.STELLA(f1(cx + Math.sin(i * Math.PI * 2 / n) * R0), f1(cy - Math.cos(i * Math.PI * 2 / n) * R0), q, '#F4C542', 0.8));
  const ue = (x, y, w) => r(x, y, w, w * 2 / 3, '#2B4C9B', 0, 2.2) + stelle(x + w / 2, y + w / 3, w * 2 / 9, w / 26);
  const onu = (x, y, w) => { const cx = x + w / 2, cy = y + w / 3, q = w * 0.15; return r(x, y, w, w * 2 / 3, '#5B9BD5', 0, 2.2) + `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(q)}" fill="none" stroke="#FFFFFF" stroke-width="2"/><circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(q * 0.55)}" fill="none" stroke="#FFFFFF" stroke-width="1.4"/>` + l(`M${f1(cx - q)},${f1(cy)} h${f1(2 * q)} M${f1(cx)},${f1(cy - q)} v${f1(2 * q)} M${f1(cx - q * 0.7)},${f1(cy - q * 0.7)} l${f1(q * 1.4)},${f1(q * 1.4)} M${f1(cx + q * 0.7)},${f1(cy - q * 0.7)} l${f1(-q * 1.4)},${f1(q * 1.4)}`, '#FFFFFF', 1.2) + [-1, 1].map((s) => `<path d="M${f1(cx + s * 3)},${f1(cy + q * 1.62)} Q${f1(cx + s * q * 1.9)},${f1(cy + q * 1.1)} ${f1(cx + s * q * 1.5)},${f1(cy - q * 0.8)}" fill="none" stroke="#FFFFFF" stroke-width="2"/>` + range(5, (i) => { const a = 0.35 + i * 0.42, X = cx + s * Math.sin(a) * q * 1.62, Y = cy + Math.cos(a) * q * 1.62; return `<ellipse cx="${f1(X)}" cy="${f1(Y)}" rx="${f1(q * 0.24)}" ry="${f1(q * 0.1)}" transform="rotate(${s > 0 ? -60 - i * 18 : 60 + i * 18} ${f1(X)} ${f1(Y)})" fill="#FFFFFF"/>`; })).join(''); };
  OWN.asta = (k) => r(6, 6, 6, 90, '#A9743A', 2, 2.2) + (k === 'ue' ? ue(12, 12, 84) : k === 'onu' ? onu(12, 12, 84) : bandiera(12, 12, 84, 56, 'vbr'));
  /* ---- tre cerchi, uno dentro l’altro */
  BIG.cerchi = (L3) => ({ vb: [560, 230], svg: `<ellipse cx="280" cy="115" rx="272" ry="108" fill="#DCE6F6" stroke="${OUT}" stroke-width="2.4"/><ellipse cx="280" cy="128" rx="180" ry="82" fill="#E3F0D6" stroke="${OUT}" stroke-width="2.4"/><ellipse cx="280" cy="146" rx="88" ry="50" fill="#FBE8C6" stroke="${OUT}" stroke-width="2.4"/>` + T(280, 34, 'Europa', 20) + T(280, 76, 'Italia', 20) + T(280, 138, 'il mio Comune', 17) + tondo(60, 115, L3[2], 14) + tondo(136, 128, L3[1], 14) + tondo(280, 166, L3[0], 14) });
  /* ---- la scarpa: bottega e fabbrica */
  const scarpa = (x, y, s = 1, c = '#8B5E3C') => G(x, y, s, p('M-14,-10 H-4 Q-2,-3 8,-2 Q15,-1 15,5 H-14 Z', c, 1.8) + r(-15, 5, 31, 4, '#33302B', 1, 1.2) + l('M-3,-7 l4,-2 M0,-4 l4,-2', '#FFFFFF', 1.4));
  SC.bottega = () => R(0, 0, 160, 120, '#F3E4C8', 0, 0) + r(8, 14, 60, 5, '#A9743A', 0, 1.8) + r(8, 38, 60, 5, '#A9743A', 0, 1.8) + scarpa(24, 9, 0.62, '#3F6FC4') + scarpa(50, 9, 0.62, '#B5322B') + scarpa(24, 31, 0.75, '#33302B') + scarpa(50, 31, 0.75) + r(116, 8, 34, 34, '#BFE0F2', 0, 2) + l('M133,8 v34 M116,25 h34', OUT, 1.6) + big(6, 92, { s: 1.05, y: 118 }) + r(26, 78, 104, 8, '#C98F45', 1, 2.2) + r(32, 86, 7, 34, '#A9743A', 0, 1.8) + r(117, 86, 7, 34, '#A9743A', 0, 1.8) + scarpa(70, 69, 1.05) + rot(108, 68, 40, r(-2, -4, 4, 20, '#A9743A', 1, 1.6) + r(-8, -10, 16, 8, '#8FA3B3', 1, 1.8));
  SC.fabbrica = () => R(0, 0, 160, 120, '#E3EAEE', 0, 0) + range(4, (i) => r(8 + i * 38, 8, 28, 18, '#BFE0F2', 0, 1.6)) + r(46, 32, 26, 34, '#8FA3B3', 2, 2.2) + r(54, 66, 10, 12, '#5A6670', 0, 1.8) + e(59, 44, 5, 5, '#D9534F', 1.4) + big(2, 24, { s: 0.92, y: 116 }) + big(3, 104, { s: 0.92, y: 116 }) + big(1, 140, { s: 0.92, y: 116 }) + r(0, 88, 160, 12, '#5A6670', 0, 2) + range(9, (i) => e(9 + i * 18, 94, 4, 4, '#C6C3B8', 1.2)) + range(6, (i) => scarpa(18 + i * 26, 79, 0.72));
  /* ---- la pasta */
  OWN.semola = () => p('M22,30 Q14,60 20,88 H80 Q86,60 78,30 Z', '#EAD8B8', 2.4) + p('M24,30 Q50,18 76,30 Q50,40 24,30 Z', '#F4DE8E', 2.2) + p('M50,50 V82 M50,58 L42,51 M50,58 L58,51 M50,67 L42,60 M50,67 L58,60 M50,76 L42,69 M50,76 L58,69', 'none', 2.4);
  OWN.essiccatoio = () => r(10, 10, 80, 80, '#C6D2D8', 3, 2.6) + range(3, (j) => l(`M16,${22 + j * 24} H84`, OUT, 2) + range(9, (i) => l(`M${20 + i * 7.5},${22 + j * 24} v17`, '#E6B94A', 3.4))) + r(14, 90, 10, 6, '#5A6670', 1, 1.6) + r(76, 90, 10, 6, '#5A6670', 1, 1.6);
  OWN.pacco = () => r(26, 10, 48, 82, '#3F6FA0', 3, 2.6) + r(34, 48, 32, 34, '#FFFFFF', 2, 1.8) + range(6, (i) => l(`M${38 + i * 5},52 v26`, '#E6B94A', 2.8)) + T(50, 34, 'PASTA', 13, '#FFFFFF');
  OWN.penne = () => e(50, 62, 42, 22, '#FFFFFF', 2.4) + [[34, 56, 20], [52, 52, -18], [66, 60, 30], [42, 66, -30], [58, 68, 8]].map(([x, y, a]) => rot(x, y, a, p('M-13,-5 H9 L14,5 H-8 Z', '#E9BE55', 1.8) + l('M-7,0 h15', '#C9962F', 1.2))).join('');
  /* ---- prodotti */
  OWN.parmigiano = () => p('M10,44 Q10,28 50,28 Q90,28 90,44 V68 Q90,84 50,84 Q10,84 10,68 Z', '#D9A84C', 2.6) + e(50, 44, 40, 15, '#F0D48A', 2.4) + p('M50,44 L84,36 Q90,40 90,44 V68 Q88,76 72,81 L50,68 Z', '#FBEFC4', 2.2) + l('M50,44 V68 M50,44 L74,54 V80', OUT, 1.8);
  OWN.piastrella = () => (r(12, 12, 76, 76, '#F4F1EA', 2, 2.8) + p('M50,18 Q62,38 82,50 Q62,62 50,82 Q38,62 18,50 Q38,38 50,18 Z', '#3F6FC4', 2.2) + e(50, 50, 11, 11, '#F4C542', 2) + [[18, 18], [82, 18], [18, 82], [82, 82]].map(([x, y]) => e(x, y, 5, 5, '#3F6FC4', 1.6)).join(''));
  /* ---- cento monete da colorare, dieci per riga */
  BIG.monete = () => ({ vb: [420, 142], svg: range(100, (i) => e(21 + (i % 20) * 19.9, 13 + Math.floor(i / 20) * 29, 9.2, 9.2, '#FFFFFF', 1.6)) });
  /* ---- chi si muove a piedi */
  OWN.piedi = () => G(50, 96, 1, kid(5, 0, { s: 1.32, y: 0 }));
  /* ---- una targa di via */
  OWN.targa = (k) => r(4, 28, 92, 44, '#FFFFFF', 3, 2.6) + r(8, 32, 84, 36, 'none', 2, 1.4) + T(50, 48, 'via', 13) + T(50, 63, k.replace(/_/g, ' '), 13);
  D.sei = () => M.europa({ view: [22, 186, 212, 246], w: 330, mare: '#D5EAF6', base: '#FFFFFF', caselle: [[[121, 228], '1', -46, -30], [[110, 246], '2', -62, 4], [[122.5, 256.5], '3', 22, 12]].map(([at, t, dx, dy]) => ({ at, t, dx, dy })), lab: [[[88, 296], 'Francia', 0, 0, 14], [[156, 240], 'Germania', 0, 0, 14], [[157, 316], 'Italia', 0, 0, 14], [[52, 334], 'Spagna', 0, 22, 13], [[133, 294], 'Svizzera', 0, 2, 11.5], [[180, 283], 'Austria', 0, 4, 12.5], [[196, 240], 'Polonia', 26, -14, 13]] });
};
