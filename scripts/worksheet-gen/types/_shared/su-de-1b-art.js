/**
 * su-de-1b-art.js — the drawings in code of Batch DE-SU-B (German Sachunterricht Klasse 1, 2026-12-16; factory
 * su-de-1b.js): only what no library picture shows. An Adventskranz (a green fir ring with four red candles, n of them
 * lit), an Adventskalender (24 little doors), a calendar sheet (Dezember and the day). Each in its own svg stamped
 * data-s1-icon (the in-page check holds every drawing inside its frame).
 */
'use strict';
const C = { ink: '#3A3530', green: '#3F7D4A', greenLight: '#6FA86A', red: '#C8463A', redDark: '#9E3329', wick: '#3A3530', flame: '#F5B83D', flameIn: '#FFE38A', paper: '#FFFFFF', teal: '#146B5E', cream: '#FBF3E4', door: '#F6D58E', doorEdge: '#B98A3A' };
const f1 = (n) => (Math.round(n * 10) / 10).toString();
const svg = (s, body, name) => `<svg xmlns="http://www.w3.org/2000/svg" width="${f1(s)}" height="${f1(s)}" viewBox="0 0 100 100" style="display:block;overflow:hidden" data-lcs-prim="sk-art" data-s1-icon="${name}">${body}</svg>`;

/** an Adventskranz seen a little from above: four candles, the first `lit` of them burning (left to right) */
function kranz(lit, s = 90) {
  let b = `<ellipse cx="50" cy="70" rx="44" ry="17" fill="${C.green}" stroke="${C.ink}" stroke-width="1.6"/><ellipse cx="50" cy="70" rx="27" ry="8" fill="#FFFFFF" stroke="${C.ink}" stroke-width="1.4"/>`;
  // a few lighter twigs on the ring
  [[14, 66], [24, 80], [40, 84], [62, 84], [78, 79], [87, 67], [72, 60], [30, 60]].forEach(([x, y]) => { b += `<path d="M${x - 5},${y} L${x + 5},${y - 2}" stroke="${C.greenLight}" stroke-width="3" stroke-linecap="round"/>`; });
  [[20, 64], [39, 74], [61, 74], [80, 64]].forEach(([x, y], i) => {
    b += `<rect x="${x - 5}" y="${y - 30}" width="10" height="30" rx="1.5" fill="${C.red}" stroke="${C.redDark}" stroke-width="1.4"/><line x1="${x}" y1="${y - 30}" x2="${x}" y2="${y - 34}" stroke="${C.wick}" stroke-width="1.4"/>`;
    if (i < lit) b += `<path d="M${x},${y - 47} C${x + 6},${y - 40} ${x + 5},${y - 34} ${x},${y - 33} C${x - 5},${y - 34} ${x - 6},${y - 40} ${x},${y - 47} Z" fill="${C.flame}" stroke="#D98E1F" stroke-width="1"/><ellipse cx="${x}" cy="${y - 37}" rx="2" ry="3.4" fill="${C.flameIn}"/>`;
  });
  return svg(s, b, 'kranz-' + lit);
}
/** an Adventskalender: a house front with numbered doors (twelve of the 24 show, big enough to read) */
function kalender(s = 90) {
  let b = `<path d="M8,30 L50,6 L92,30 Z" fill="${C.red}" stroke="${C.ink}" stroke-width="1.6"/><rect x="10" y="30" width="80" height="64" fill="${C.cream}" stroke="${C.ink}" stroke-width="1.6"/>`;
  const order = [7, 19, 3, 12, 24, 1, 15, 9, 22, 5, 17, 11];
  let k = 0;
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
    const x = 13 + c * 19, y = 33 + r * 20;
    b += `<rect x="${x}" y="${y}" width="17" height="18" rx="1.5" fill="${C.door}" stroke="${C.doorEdge}" stroke-width="1"/><text x="${f1(x + 8.5)}" y="${f1(y + 13)}" text-anchor="middle" font-family="Nunito" font-weight="800" font-size="11" fill="${C.ink}">${order[k++]}</text>`;
  }
  return svg(s, b, 'kalender');
}
/** a calendar sheet: the month on a red band, the day big */
function blatt(day, s = 90) {
  const b = `<rect x="14" y="12" width="72" height="80" rx="6" fill="${C.paper}" stroke="${C.ink}" stroke-width="1.8"/><path d="M14,18 A6,6 0 0 1 20,12 L80,12 A6,6 0 0 1 86,18 L86,34 L14,34 Z" fill="${C.red}" stroke="${C.ink}" stroke-width="1.8"/>` +
    `<text x="50" y="29" text-anchor="middle" font-family="Nunito" font-weight="800" font-size="12.5" fill="#FFFFFF">Dezember</text>` +
    `<text x="50" y="78" text-anchor="middle" font-family="Baloo 2" font-weight="700" font-size="40" fill="${C.ink}">${day}</text>` +
    `<circle cx="32" cy="12" r="3" fill="${C.ink}"/><circle cx="68" cy="12" r="3" fill="${C.ink}"/>`;
  return svg(s, b, 'blatt-' + day);
}

/** the harvest in the same cut of soil as the four sowing steps (su-de-k-art sow): a hand pulls a radish out by its
 * leaves, other leaves still in the row (the step looks like its neighbours: no coloured picture that gives it away) */
function ernte(s = 110) {
  const sky = '#DCEBF7', soil = '#8A5A3B', soilDark = '#6B4329', leaf = '#5FA55A', leafDark = '#3F7D4A', skin = '#F2C9A0';
  let b = `<rect x="0" y="0" width="120" height="44" fill="${sky}"/><rect x="0" y="44" width="120" height="56" fill="${soil}"/><line x1="0" y1="44" x2="120" y2="44" stroke="${soilDark}" stroke-width="2"/>`;
  // two radishes still in the row: only their leaves show
  for (const x of [22, 98]) b += `<path d="M${x},44 C${x - 9},30 ${x - 7},24 ${x - 2},28 L${x},44 Z" fill="${leaf}" stroke="${leafDark}" stroke-width="1.3"/><path d="M${x},44 C${x + 9},30 ${x + 7},24 ${x + 2},28 L${x},44 Z" fill="${leaf}" stroke="${leafDark}" stroke-width="1.3"/>`;
  // the pulled radish: red bulb with its thin root, the empty hole below it
  b += `<path d="M50,44 C52,52 68,52 70,44 Z" fill="${soilDark}"/>`;
  b += `<path d="M60,42 L60,50" stroke="#E7D2C0" stroke-width="1.6"/><circle cx="60" cy="34" r="9" fill="#D2344A" stroke="${C.ink}" stroke-width="1.5"/><path d="M56,40 C58,42 62,42 64,40" stroke="#F4F0EA" stroke-width="1.6" fill="none"/>`;
  b += `<path d="M60,26 C52,16 52,8 57,8 L60,26 Z" fill="${leaf}" stroke="${leafDark}" stroke-width="1.3"/><path d="M60,26 C68,16 68,8 63,8 L60,26 Z" fill="${leaf}" stroke="${leafDark}" stroke-width="1.3"/>`;
  // the hand holding the leaves
  b += `<path d="M52,4 C52,-2 70,-2 70,4 L70,14 C70,18 52,18 52,14 Z" fill="${skin}" stroke="${C.ink}" stroke-width="1.5"/><path d="M57,14 L57,10 M61,14 L61,10 M65,14 L65,10" stroke="${C.ink}" stroke-width="1"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${f1(s)}" height="${f1((s * 100) / 120)}" viewBox="0 0 120 100" style="display:block;overflow:hidden" data-lcs-prim="sk-art" data-s1-icon="saeen-ernten" role="img" aria-hidden="true">${b}</svg>`;
}

module.exports = { kranz, kalender, blatt, ernte, C };
