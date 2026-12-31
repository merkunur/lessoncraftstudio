/** _it-italia-13-disegni3.js: disegni per it2-soc-tempo e it2-soc-una-volta: linea del tempo, foto di classe del 1955, scavo a strati, pieve, treno a vapore, oggetti. */
'use strict';
module.exports = (D) => {
  const { Q, SC, OWN, BIG, M } = D, { C, OUT, G, R, E, L, F, TX, r, e, p, l, t, range, img } = Q;
  /** lettera in un cerchietto, con una linea fino alla cosa */
  const seg = D.seg3 = (T, x, y, X, Y) => (T ? `<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" stroke="#C0392B" stroke-width="1.6"/><circle cx="${X}" cy="${Y}" r="2.6" fill="#C0392B"/><circle cx="${x}" cy="${y}" r="11" fill="#fff" stroke="${OUT}" stroke-width="1.7"/><text x="${x}" y="${y + 4.8}" text-anchor="middle" font-family="Nunito" font-weight="800" font-size="14" fill="#2B2B2B">${T}</text>` : '');
  const tx = D.tx3 = (x, y, s, z = 14, c = '#2B2B2B', a = 'middle', w = 700) => `<text data-it="1" x="${x}" y="${y}" text-anchor="${a}" font-family="Nunito" font-weight="${w}" font-size="${z}" fill="${c}">${s}</text>`;

  /** BIG.linea({ da, a, passo, ev: [[anno, 'testo' | '', lettera]], h }) : linea del tempo, una tacca = passo anni */
  BIG.linea = ({ da, a, passo = 10, ev = [], anni = true, w = 660 }) => {
    const X = (y) => 26 + (y - da) / (a - da) * (w - 62), y0 = 74; let s = `<path d="M10,${y0} H${w - 10} m-10,-7 l10,7 l-10,7" fill="none" stroke="${OUT}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
    for (let y = da; y <= a; y += passo) s += `<line x1="${X(y)}" y1="${y0 - 7}" x2="${X(y)}" y2="${y0 + 7}" stroke="${OUT}" stroke-width="2.4"/>` + (anni ? tx(X(y), y0 + 25, y, 14.5) : '');
    ev.forEach(([y, T, let_], i) => { const up = i % 2 ? 22 : 22; s += `<line x1="${X(y)}" y1="${y0}" x2="${X(y)}" y2="${up + 10}" stroke="#C0392B" stroke-width="1.8"/><circle cx="${X(y)}" cy="${y0}" r="5" fill="#C0392B"/>` + (let_ ? seg(let_, X(y), up, X(y), y0) : tx(X(y), up + 4, T, 14)); });
    return { vb: [w, 104], svg: s };
  };

  /** foto di classe del 1955: trenta bambine, una maestra, la carta geografica al muro */
  BIG.foto55 = () => {
    const S1 = '#EADCC2', S2 = '#CDB994', S3 = '#8C7552', S4 = '#5C4A33', girl = (x, y, k, i) => `<g transform="translate(${x},${y}) scale(${k})">` + p('M-13,34 Q-13,8 0,8 Q13,8 13,34 Z', '#F8F1E2', 1.6) + `<path d="M-4,9 L0,13 L4,9" fill="none" stroke="${S4}" stroke-width="1.4"/>` + p('M0,13 l-6,-3 v7 z M0,13 l6,-3 v7 z', S3, 1.1) + (i % 2 ? '' : l('M-8.5,1 q-5,6 -4,13 M8.5,1 q5,6 4,13', OUT, 5.4) + l('M-8.5,1 q-5,6 -4,13 M8.5,1 q5,6 4,13', [S4, S3, '#3F3324'][(i * 7) % 3], 3) + p('M-12.5,14 l-3,4 h5 z M12.5,14 l-2,4 h5 z', '#F8F1E2', 1)) + e(0, -3, 9, 10, '#E6CFA9', 1.5) + p(i % 3 === 0 ? 'M-9.5,-2 Q-11,-15 0,-14.5 Q11,-15 9.5,-2 Q5,-9 0,-9 Q-5,-9 -9.5,-2 Z' : i % 3 === 1 ? 'M-9.5,4 Q-13,-15 0,-14.5 Q13,-15 9.5,4 Q9,-7 0,-9 Q-9,-7 -9.5,4 Z' : 'M-9,-3 Q-9,-15 2,-14 Q11,-13 9,-3 Q4,-10 -9,-3 Z', [S4, S3, '#3F3324'][(i * 7) % 3], 1.3) + (i % 2 ? p('M0,-14 l-6,-3.5 v7 z M0,-14 l6,-3.5 v7 z', '#F8F1E2', 1) : '') + e(-3, -3, 1, 1.3, OUT, 0) + e(3, -3, 1, 1.3, OUT, 0) + l('M-2.6,1.6 q2.6,2 5.2,0', OUT, 1.1) + '</g>';
    const m = M.carta({ view: [5.9, 35.3, 19.2, 47.4], w: 330, monteZ: 0, alpi: false, stati: false, mare: '#D9C9A6', italia: '#A98F63', estero: '#C6B48D' });
    let s = `<rect x="2" y="2" width="556" height="256" rx="3" fill="#FBF6EA" stroke="${S3}" stroke-width="2.4"/><rect x="16" y="14" width="528" height="230" fill="${S1}"/><rect x="16" y="186" width="528" height="58" fill="${S2}"/>`;
    s += `<svg x="222" y="18" width="${(82 * m.vb[0] / m.vb[1]).toFixed(1)}" height="82" viewBox="0 0 ${m.vb[0]} ${m.vb[1]}">${m.svg}<rect x="4" y="4" width="${m.vb[0] - 8}" height="${m.vb[1] - 8}" fill="none" stroke="${S4}" stroke-width="10"/></svg>`;
    [0, 1, 2].forEach((row) => { for (let i = 0; i < 10; i++) s += girl(52 + i * 44 + (row % 2) * 20 - 6, 122 + row * 43, 1, i + row * 3); s += `<rect x="24" y="${152 + row * 43}" width="462" height="9" fill="#A98A5C" stroke="${S4}" stroke-width="1.4"/>` + range(6, (i) => `<rect x="${40 + i * 84}" y="${161 + row * 43}" width="7" height="${row === 2 ? 0 : 16}" fill="#8C7552"/>`); });
    s += `<g transform="translate(518,128) scale(1.35)">` + p('M-14,78 L-10,14 Q0,4 10,14 L14,78 Z', '#6B5840', 1.6) + p('M-4,8 L0,16 L4,8 Z', '#F8F1E2', 1.2) + e(0, -4, 9, 10.5, '#E6CFA9', 1.5) + e(0, -17, 6, 5, S4, 1.3) + p('M-9.5,-2 Q-11,-16 0,-15 Q11,-16 9.5,-2 Q5,-9 0,-9 Q-5,-9 -9.5,-2 Z', S4, 1.3) + e(-3, -4, 1, 1.3, OUT, 0) + e(3, -4, 1, 1.3, OUT, 0) + l('M-2.6,1 q2.6,2 5.2,0', OUT, 1.1) + '</g>';
    return { vb: [560, 260], svg: s };
  };

  OWN.tappo = () => p('M18,44 L24,36 L32,40 L41,34 L50,39 L59,34 L68,40 L76,36 L82,44 L78,62 Q50,72 22,62 Z', '#D9534F', 2.6) + e(50, 46, 26, 9, '#EDEFF1', 2.2) + e(50, 46, 17, 5.5, '#C9D3DB', 1.4);
  OWN.moneta50 = () => e(50, 50, 32, 32, '#D3D8DC', 2.8) + e(50, 50, 26, 26, '#E6EAEC', 1.4) + TX(50, 57, '1950', 21);
  OWN.boccalerotto = () => p('M26,26 L36,31 L44,24 L54,33 L62,26 L72,30 Q80,58 66,82 H34 Q20,56 26,26 Z', '#C7793F', 2.8) + l('M73,38 Q92,40 86,56 Q82,68 70,66', '#8C4F26', 5) + l('M29,46 Q49,54 74,46 M28,54 Q49,62 74,54', '#F2DFB8', 2.4) + p('M82,78 l10,2 l-4,10 l-11,-2 z', '#C7793F', 2) + l('M54,33 l-5,12 l6,8', OUT, 1.6);
  OWN.anello = () => e(50, 58, 22, 22, 'none', 6) + e(50, 58, 22, 22, 'none', 0) + `<circle cx="50" cy="58" r="22" fill="none" stroke="#E2B33C" stroke-width="7"/><circle cx="50" cy="58" r="26" fill="none" stroke="${OUT}" stroke-width="2.2"/><circle cx="50" cy="58" r="18" fill="none" stroke="${OUT}" stroke-width="2.2"/>` + p('M50,18 L60,27 L50,37 L40,27 Z', '#4A9FD0', 2.4);
  OWN.biglietto = () => (p('M8,30 H92 V44 Q84,50 92,56 V70 H8 V56 Q16,50 8,44 Z', '#F4D27A', 2.6) + dash('M70,32 V68') + D.T(39, 49, 'MUSEO', 16) + D.T(39, 63, '1 bambino', 10.5) );
  function dash(d) { return `<path d="${d}" fill="none" stroke="${OUT}" stroke-width="1.8" stroke-dasharray="4 4"/>`; }

  /** scavo a strati: at = { tappo:'a', moneta:…, boccale:…, mosaico:… } ; anello = 1|2|3: fra lo strato n e lo strato n+1 */
  BIG.scavo = (at = {}, anello = 0) => {
    const Y = [44, 88, 136, 186], K = ['tappo', 'moneta', 'boccale', 'mosaico'], c = ['#B98B5A', '#A4764A', '#8E633C', '#77512F'], ob = { tappo: OWN.tappo, moneta: OWN.moneta50, boccale: OWN.boccalerotto };
    let s = `<rect x="0" y="0" width="560" height="36" fill="#DDEFFA"/><path d="M0,34 H150 V238 H560 V34" fill="none"/><rect x="0" y="30" width="560" height="212" fill="#C9A57A"/>`;
    s += `<path d="M96,30 H464 V242 H96 Z" fill="#8E633C"/>`;
    K.forEach((k, i) => { const y0 = [30, 76, 122, 172][i], y1 = [76, 122, 172, 242][i]; s += `<path d="M96,${y0} H464 V${y1} H96 Z" fill="${c[i]}" stroke="#4E361F" stroke-width="1.6"/>` + range(9, (j) => `<ellipse cx="${112 + j * 41 + (i % 2) * 15}" cy="${(y0 + y1) / 2 + ((j * 7 + i * 5) % 17) - 8}" rx="${2 + (j % 3)}" ry="1.8" fill="#4E361F" opacity=".35"/>`); const x = [300, 210, 350, 252][i], y = Y[i] + 6; s += k === 'mosaico' ? img('su/mosaico-romano', x - 45, 180, 58) + img('su/mosaico-romano', x + 13, 180, 58) : G(x - 22, y - 16, 0.46, ob[k]()); s += seg(at[k], [150, 410, 150, 410][i], (y0 + y1) / 2, x + (i % 2 ? (k === 'mosaico' ? 66 : 20) : -20), k === 'mosaico' ? 208 : y + 7); });
    s += `<path d="M0,30 H96 M464,30 H560" stroke="#5E9F49" stroke-width="7"/>`;
    if (anello) { const y = [76, 122, 172][anello - 1]; s += G([440, 270, 180][anello - 1], y - 17, 0.34, OWN.anello()); }
    s += Q.big(1, 508, { s: 0.92, y: 236 }) + `<g transform="translate(40,206)"><path d="M0,-40 V8" stroke="#B5803F" stroke-width="5" stroke-linecap="round"/><path d="M-9,6 H9 V20 Q0,32 -9,20 Z" fill="#9AA5AE" stroke="${OUT}" stroke-width="1.8"/></g>`;
    return { vb: [560, 242], svg: s };
  };

  /** pieve di Borgo Olmo: muri di pietra grigia, campanile di mattoni aggiunto dopo, affresco sopra la porta */
  BIG.pieve = (at = {}) => {
    const st = (x, y, w, h, c, c2) => { let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`; for (let j = 0; j * 13 < h - 2; j++) for (let i = -1; i * 26 < w; i++) { const a = Math.max(x, x + i * 26 + (j % 2) * 13), b = Math.min(x + w, x + (i + 1) * 26 + (j % 2) * 13), y2 = Math.min(y + h, y + (j + 1) * 13); if (b - a > 2) s += `<rect x="${a}" y="${y + j * 13}" width="${b - a}" height="${y2 - y - j * 13}" fill="${(i + j) % 3 ? c : c2}" stroke="#6E6656" stroke-width=".9"/>`; } return s + `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${OUT}" stroke-width="2.4"/>`; };
    let s = `<rect x="0" y="0" width="520" height="230" fill="#E1F0F9"/><path d="M0,190 Q130,168 270,184 T520,178 V230 H0 Z" fill="#A9D48C"/>`;
    s += st(330, 44, 58, 160, '#C97A58', '#B96847') + `<path d="M324,44 L359,12 L394,44 Z" fill="#A5533A" stroke="${OUT}" stroke-width="2.4" stroke-linejoin="round"/><path d="M345,82 V64 Q359,48 373,64 V82 Z" fill="#4C4236" stroke="${OUT}" stroke-width="2"/><path d="M352,78 Q353,62 359,62 Q365,62 366,78 Z" fill="#E2B33C" stroke="${OUT}" stroke-width="1.5"/>`;
    s += st(130, 104, 200, 100, '#CFC7B4', '#BDB49F') + `<path d="M118,104 L230,42 L342,104 Z" fill="#B5654A" stroke="${OUT}" stroke-width="2.6" stroke-linejoin="round"/>`;
    s += `<path d="M208,204 V158 H252 V204 Z" fill="#7A4E2A" stroke="${OUT}" stroke-width="2.4"/><path d="M230,158 V204" stroke="${OUT}" stroke-width="1.6"/><path d="M208,158 Q208,130 230,130 Q252,130 252,158 Z" fill="#7FB3CF" stroke="${OUT}" stroke-width="2.4"/><circle cx="230" cy="142" r="5" fill="#F0CDA4" stroke="${OUT}" stroke-width="1.2"/><path d="M221,157 Q222,147 230,147 Q238,147 239,157 Z" fill="#C0392B" stroke="${OUT}" stroke-width="1.2"/>`;
    for (const x of [158, 294]) s += `<path d="M${x},160 V134 Q${x + 4},126 ${x + 8},134 V160 Z" fill="#3A332A" stroke="${OUT}" stroke-width="2"/>`;
    s += Q.oak(62, 206, 1.5) + Q.oak(462, 206, 1.3, '#7FC06B') + `<path d="M196,230 L214,205 H246 L268,230 Z" fill="#E9DDC2" stroke="#B9AB8A" stroke-width="1.5"/>`;
    s += seg(at.porta, 280, 214, 246, 190) + seg(at.campanile, 420, 74, 384, 100) + seg(at.finestra, 112, 134, 160, 150) + seg(at.affresco, 176, 76, 226, 140) + seg(at.muro, 300, 118, 278, 176);
    return { vb: [520, 230], svg: s };
  };

  /** treno a vapore */
  OWN.vapore = () => r(6, 76, 88, 3, '#8A949C', 0, 1.4) + r(18, 40, 46, 22, '#3E4A54', 6, 2.4) + r(60, 26, 24, 36, '#B5453C', 2, 2.4) + r(65, 31, 13, 12, '#CFE6F5', 1, 1.8) + r(56, 22, 32, 5, '#3E4A54', 1, 2) + p('M24,40 L22,24 H34 L32,40 Z', '#3E4A54', 2.2) + e(46, 38, 6, 5, '#E2B33C', 1.8) + r(14, 60, 72, 7, '#B5453C', 1, 2) + p('M14,67 L4,76 H18 Z', '#8A949C', 1.8) + [28, 46].map((x) => e(x, 70, 7, 7, '#E6EAEC', 2.4)).join('') + e(72, 67, 10, 10, '#E6EAEC', 2.4) + l('M28,70 H72', OUT, 2.4) + e(30, 14, 9, 6, '#E6E9EB', 1.6) + e(46, 8, 12, 7, '#F1F3F4', 1.6);
};
