'use strict';
/**
 * Toetskaartjes rekenen groep 2 voor lessen die nl-math-gaps toevoegde (2026-12-22): tijd, meten en het stuk dat past. De bladen van
 * die lessen hebben tekens per rij en een luistervraag, dus de knipper kan er geen kaartjes uit halen. De tekeningen zijn die van de
 * bladen zelf (types/_shared/native/_nl-math-gaps-*.js); wat goed is, wordt hier uitgerekend. Versie A en B zijn even moeilijk en het
 * goede antwoord staat niet steeds op dezelfde plek. Laden: Object.assign(P, require('./nl-math-gaps.js').P) in nl.js.
 */
const path = require('path');
const NAT = path.join(__dirname, '..', '..', 'worksheet-gen', 'types', '_shared', 'native');
const K = require('./kit.js');
const A = require(path.join(NAT, '_nl-math-gaps-art.js')), N = require(path.join(NAT, '_nl-math-gaps-kit.js'));
const { klaps, kleedOp, GEW } = require(path.join(NAT, '_nl-math-gaps-b.js')), { FIG } = require(path.join(NAT, '_nl-math-gaps-c.js')), { lucht, meetrij } = require(path.join(NAT, '_nl-math-gaps-d.js'));
const P = {};
const vak = (html, w, h) => `<span style="display:flex;align-items:center;justify-content:center;width:${w}px;height:${h}px;line-height:0">${html}</span>`;
/** de plek van de grootste (of enige) waarde; twee gelijke = fout in het kaartje */
const top = (l) => { const m = Math.max(...l); if (l.filter((x) => x === m).length !== 1) K.die('twee goede antwoorden: ' + l); return l.indexOf(m); };

/* ------------------------------------------------------------------ dag, week en klok */
const DD = ['ochtend', 'middag', 'avond', 'nacht'];
const dag = (orde) => { if (orde.slice().sort().join() !== '0,1,2,3') K.die('dag ' + orde); return (ctx) => K.card(`<div class="fa-row" style="gap:16px;align-items:flex-start">${orde.map((q) => `<span style="display:flex;flex-direction:column;align-items:center;gap:10px">${vak(lucht(DD[q], 132, 100), 134, 102)}${ctx.box(q + 1)}</span>`).join('')}</div>`); };
P['nlk-tijd|K:my-day'] = { cols: 1, instr: 'Wat komt eerst op een dag? Begin met 1 bij de ochtend. Schrijf dan 2, 3 en 4.', A: [dag([2, 0, 3, 1])], B: [dag([1, 3, 0, 2])] };
const klap = (l, v) => K.choose(l.map((n, i) => ({ name: n + ' klappen', html: `<span style="display:flex;align-items:center;gap:10px;line-height:0">${N.kid(v + 2 * i, 62)}${vak(klaps(n, 28), 144, 88)}</span>` })), top(l), { gap: 18 });
P['nlk-tijd|K:how-long-does-it-take'] = { cols: 1, instr: 'Twee kinderen doen hun jas aan. Elke ster is een klap. Tel. Bij wie duurt het langer? Omcirkel.', A: [klap([7, 10], 3), klap([9, 6], 11)], B: [klap([8, 5], 20), klap([6, 9], 27)] };
const uur = (h, l) => K.choose(l.map((x) => ({ name: x + ':00', html: vak(A.digi(x, 54), 82, 50) })), l.indexOf(h), { gap: 6, one: 1, style: 'padding:3px;min-width:0', fig: () => A.klok(h, 118) });
P['nlk-tijd|K:tell-full-hours'] = { cols: 2, instr: 'Kijk naar de wijzers. Omcirkel de wekker met dezelfde tijd.', A: [uur(3, [4, 3, 9]), uur(8, [2, 7, 8])], B: [uur(10, [10, 9, 4]), uur(5, [11, 5, 6])] };

/* ------------------------------------------------------------------ meten, gieten en wegen */
const eerlijk = (ding, n, soorten) => K.choose(soorten.map((s) => ({ name: s, html: vak(meetrij(ding, n, 38, s), n * 38 + 40, 102) })), soorten.indexOf('goed'), { grid: 1, gap: 9 });
P['nlk-meten|K:measure-fair'] = { cols: 1, instr: 'Hoe lang is het? Welke rij blokjes is eerlijk gelegd? Omcirkel.', A: [eerlijk('potlood', 6, ['gat', 'goed', 'over'])], B: [eerlijk('trein', 6, ['over', 'gat', 'goed'])] };
const R0 = (w, h) => Array.from({ length: w * h }, (_, i) => [i % w, Math.floor(i / w)]);
const kleden = (maten, kleur) => K.choose(maten.map(([w, h], i) => ({ name: w * h + ' tegels', html: vak(kleedOp(R0(w, h), kleur[i], 26)(150, 100), 152, 102) })), top(maten.map(([w, h]) => w * h)), { gap: 12, one: 1 });
P['nlk-meten|K:compare-area'] = { cols: 1, instr: 'Tel de tegels. Welk kleed is het grootst? Omcirkel.', A: [kleden([[5, 1], [3, 3], [3, 2]], ['#F2C14E', '#7FB9E6', '#8CC98A'])], B: [kleden([[3, 2], [5, 1], [4, 2]], ['#C3A3DC', '#F09A8C', '#7FB9E6'])] };
const water = (vat, l) => K.choose(l.map((t) => ({ name: Math.round(t * 100) + '% vol', html: vak(A.water(vat, t, 104), 118, 112) })), top(l), { gap: 14, one: 1 });
P['nlk-meten|K:compare-capacity'] = { cols: 1, instr: 'De glazen zijn even groot. In welk glas zit het meeste water? Omcirkel.', A: [water('glas', [0.5, 0.22, 0.85])], B: [water('pot', [0.88, 0.3, 0.55])] };
const ding = (k) => GEW.find((q) => q[1].endsWith(' ' + k)) || K.die('geen ' + k);
const weeg = (l, r, opties) => { const a = ding(l), b = ding(r), w = [a[2], b[2]]; if (Math.max(...w) < 3 * Math.min(...w)) K.die('bijna even zwaar: ' + l + ' ' + r);
  return K.choose(opties.map((k) => K.image(ding(k)[0], k, 62)), top(opties.map((k) => ding(k)[2])), { gap: 18, fig: () => A.weeg(a[0], b[0], w[0] > w[1] ? -1 : 1, { w: 250, h: 142, pic: 58 }) }); };
P['nlk-meten|K:weigh-with-a-balance'] = { cols: 2, instr: 'Kijk naar de balans. Wat is zwaarder? Omcirkel.', A: [weeg('ballon', 'appel', ['appel', 'ballon']), weeg('hamer', 'sok', ['sok', 'hamer'])], B: [weeg('citroen', 'potlood', ['potlood', 'citroen']), weeg('dobbelsteen', 'boek', ['boek', 'dobbelsteen'])] };

/* ------------------------------------------------------------------ vormen: welk stuk past op de lege plek */
const SK = { V: 'het grote vierkant', v: 'het kleine vierkant', R: 'de lange rechthoek', L: 'de rechthoek', D: 'de grote driehoek', d: 'de kleine driehoek', B: 'het trapezium', C: 'de halve cirkel' };
const past = (fig, gat, soorten) => { const F = FIG[fig][1], g = F[gat][0]; if (soorten.filter((s) => s === g).length !== 1) K.die('past ' + fig + ' ' + g); return K.choose(soorten.map((s) => ({ name: SK[s], html: vak(A.stukLos(s, 20), 82, 48) })), soorten.indexOf(g), { gap: 6, one: 1, style: 'padding:4px;min-width:0', fig: () => A.figuur(F, 20, { gap: gat }) }); };
P['nlk-vormen|K:compose-shapes#welk-stuk-past'] = { cols: 2, instr: 'Welk stuk past precies op de lege plek? Omcirkel.', A: [past('huis', 0, ['V', 'D', 'R']), past('boot', 2, ['R', 'C', 'B'])], B: [past('kerk', 3, ['R', 'D', 'L']), past('lamp', 0, ['V', 'C', 'd'])] };
/* ------------------------------------------------------------------ eindtoets groep 2: dezelfde taken met andere uren en dingen */
const JAAR = 'year-k-math-end|';
P[JAAR + 'nlk-tijd|K:tell-full-hours'] = { cols: 2, instr: P['nlk-tijd|K:tell-full-hours'].instr, A: [uur(2, [2, 1, 8]), uur(7, [6, 1, 7])], B: [uur(4, [3, 10, 4]), uur(11, [12, 11, 5])] };
P[JAAR + 'nlk-meten|K:weigh-with-a-balance'] = { cols: 2, instr: P['nlk-meten|K:weigh-with-a-balance'].instr, A: [weeg('aardbei', 'sinaasappel', ['aardbei', 'sinaasappel']), weeg('laarzen', 'gum', ['laarzen', 'gum'])], B: [weeg('wortel', 'aardbei', ['wortel', 'aardbei']), weeg('potlood', 'hamer', ['potlood', 'hamer'])] };
module.exports = { P };
