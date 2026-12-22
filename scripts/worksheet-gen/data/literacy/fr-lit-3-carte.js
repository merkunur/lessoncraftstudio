/**
 * fr-lit-3-carte.js — a simplified map of France (outline, four rivers, towns), drawn from longitudes and latitudes, for the French
 * CE2 page « Je relie le texte, la carte et le graphique » (G3-975, Batch fr-lit-3, 2026-12-22). Coordinates: known points of the
 * coast and the borders; the rivers run through the towns they really cross.
 */
'use strict';
const OUT = [[2.37, 51.04], [1.85, 50.95], [1.6, 50.73], [1.55, 50.2], [1.08, 49.93], [0.15, 49.5], [-0.25, 49.28], [-1.15, 49.37], [-1.26, 49.67], [-1.94, 49.73], [-1.8, 49.38], [-1.6, 48.84], [-1.5, 48.63], [-2.02, 48.65], [-3.0, 48.86], [-3.45, 48.83], [-3.98, 48.73], [-4.77, 48.36], [-4.4, 48.25], [-4.73, 48.04], [-4.37, 47.8], [-3.9, 47.86], [-3.36, 47.7], [-3.1, 47.5], [-2.75, 47.52], [-2.2, 47.27], [-2.1, 46.95], [-1.8, 46.5], [-1.2, 46.15], [-1.03, 45.62], [-1.12, 45.5], [-1.25, 44.65], [-1.3, 44.2], [-1.57, 43.48], [-1.78, 43.37], [-1.3, 43.05], [-0.53, 42.8], [0, 42.69], [0.65, 42.69], [1.45, 42.6], [1.95, 42.43], [2.86, 42.46], [3.17, 42.43], [3.04, 42.7], [3.1, 43.1], [3.5, 43.28], [4.13, 43.53], [4.85, 43.35], [5.35, 43.25], [5.93, 43.08], [6.4, 43.1], [6.68, 43.25], [7.27, 43.69], [7.53, 43.78], [7.65, 44.12], [6.9, 44.42], [6.72, 44.93], [7.1, 45.4], [6.87, 45.83], [6.8, 46.4], [6.1, 46.2], [6.1, 46.55], [6.45, 46.92], [7.0, 47.45], [7.58, 47.58], [7.78, 48.58], [8.2, 48.97], [7.05, 49.12], [6.35, 49.47], [5.8, 49.54], [4.95, 49.8], [4.83, 50.16], [4.1, 49.98], [4.0, 50.33], [3.6, 50.48], [3.1, 50.78]];
const CORSE = [[9.38, 43.0], [9.45, 42.65], [9.55, 42.1], [9.3, 41.6], [9.2, 41.37], [8.8, 41.55], [8.6, 41.9], [8.55, 42.35], [8.75, 42.57], [9.25, 42.73]];
const RIV = {
  'la Seine': [[4.72, 47.49], [4.4, 47.95], [4.07, 48.3], [3.4, 48.5], [2.95, 48.39], [2.35, 48.86], [1.7, 49.0], [1.35, 49.25], [1.1, 49.44], [0.6, 49.38], [0.2, 49.43]],
  'la Loire': [[4.22, 44.84], [3.95, 45.1], [4.25, 45.6], [4.07, 46.04], [3.8, 46.5], [3.16, 46.99], [2.85, 47.4], [2.6, 47.75], [1.9, 47.9], [1.3, 47.58], [0.68, 47.39], [0.0, 47.25], [-0.55, 47.4], [-1.55, 47.21], [-2.17, 47.27]],
  'la Garonne': [[0.7, 42.85], [0.72, 43.1], [1.1, 43.3], [1.44, 43.6], [1.1, 44.0], [0.62, 44.2], [0.1, 44.5], [-0.57, 44.84], [-0.65, 45.1], [-0.8, 45.4], [-1.05, 45.58]],
  'le Rhône': [[6.15, 46.2], [5.8, 45.9], [5.4, 45.8], [4.84, 45.76], [4.8, 45.35], [4.89, 44.93], [4.7, 44.4], [4.8, 43.95], [4.63, 43.68], [4.8, 43.35]],
};
const CIT = { Paris: [2.35, 48.86], Orléans: [1.9, 47.9], Tours: [0.68, 47.39], Nantes: [-1.55, 47.21], Lyon: [4.84, 45.76], Rouen: [1.1, 49.44], Troyes: [4.07, 48.3], Toulouse: [1.44, 43.6], Bordeaux: [-0.57, 44.84], Agen: [0.62, 44.2], Avignon: [4.8, 43.95], Arles: [4.63, 43.68] };
/** which side the name of a town stands on */
const SIDE = { Paris: 'r', Orléans: 'r', Tours: 'b', Nantes: 'b', Lyon: 'r', Rouen: 'l', Troyes: 'r', Toulouse: 'r', Bordeaux: 'r', Agen: 'r', Avignon: 'l', Arles: 'l' };
const RL = { 'la Seine': [0.95, 48.55], 'la Loire': [2.5, 46.75], 'la Garonne': [-0.05, 43.95], 'le Rhône': [3.72, 44.62] };
const W = 330, H = 318, S = 29.4, KX = Math.cos(46.5 * Math.PI / 180);
const px = ([lo, la]) => [(lo + 5.6) * KX * S + 2, (51.35 - la) * S + 6].map((x) => Math.round(x * 10) / 10);
const poly = (l) => l.map((p) => px(p).join(',')).join(' ');
/** svg of the map; o.mask: these river names are shown as « ? » */
function carte(o = {}) {
  const txt = (s, [x, y], a, c, fs, w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="${fs}" font-weight="${w}" fill="${c}" stroke="#FFFFFF" stroke-width="3" paint-order="stroke">${s}</text>`;
  const city = Object.entries(CIT).map(([n, p]) => { const [x, y] = px(p), s = SIDE[n]; return `<circle cx="${x}" cy="${y}" r="3.6" fill="#D9483B" stroke="#FFFFFF" stroke-width="1"/>${txt(n, s === 'r' ? [x + 7, y + 5] : s === 'l' ? [x - 7, y + 4] : [x, y + 17], s === 'r' ? 'start' : s === 'l' ? 'end' : 'middle', '#2B2622', 13)}`; }).join('');
  const sea = [['la Manche', px([-2.7, 50.0]), 'middle'], ['l’océan', px([-4.0, 46.0]), 'middle'], ['Atlantique', px([-4.0, 45.5]), 'middle'], ['la mer', px([5.6, 42.35]), 'middle'], ['Méditerranée', px([5.6, 41.85]), 'middle']];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="display:block;font-family:inherit"><rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="8" fill="#DCEEF8" stroke="#2B2622" stroke-width="1.5"/><polygon points="${poly(OUT)}" fill="#FBF3DC" stroke="#6B5B45" stroke-width="1.8" stroke-linejoin="round"/><polygon points="${poly(CORSE)}" fill="#FBF3DC" stroke="#6B5B45" stroke-width="1.8" stroke-linejoin="round"/>${Object.values(RIV).map((l) => `<polyline points="${poly(l)}" fill="none" stroke="#2F7FC1" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`).join('')}${sea.map(([s, p, a]) => txt(s, p, a, '#2F6A93', 14, 600)).join('')}${city}${Object.entries(RL).map(([n, p]) => txt((o.mask || []).includes(n) ? '?' : n, px(p), 'middle', '#1C5F9A', 13.5, 800)).join('')}</svg>`;
}
module.exports = { carte, RIV, CIT, W, H };
