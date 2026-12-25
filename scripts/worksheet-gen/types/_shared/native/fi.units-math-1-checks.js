/** Kartoitusten kortit: matematiikka ja ajattelutaidot, 1. luokka (2026-12-25). Moottori: _fi-check-kit.js, tehtävät: _fi-units-math-1-checks-data.js.
 *  Tarinakortit tulevat arkeilta; niiden sanat korjataan täällä vain kartoituksiin (tarkastajan huomiot 2026-12-25): sitruunat ja muut etelän
 *  hedelmät ostetaan, niitä ei kerätä eikä löydetä, ja kahden laatikon tarina kysyy ”vähemmän sinisessä”. Arkit pysyvät ennallaan. */
'use strict';
const POIMITAAN = /^(?:mustik|karhunvatuk|vadel|mansik|karviais|omen|päärynä|luumu|kirsik|viinimarj|herukk|puoluk|lakk|käp|kiv|sien|terho|leht|kuk|simpuk|perun|porkkan|hern)/;
function sanat(h) {
  const m = /(?:kerää|löytää) \d+ (\p{L}+)/u.exec(h);
  let t = m && !POIMITAAN.test(m[1]) ? h.replace(/keräävät/g, 'ostavat').replace(/kerää|löytää/g, 'ostaa').replace(/löytänyt/g, 'ostanut').replace(/löysi/g, 'osti') : h;
  t = t.replace(/(Kuinka monta \p{L}+) enemmän punaisessa laatikossa on\?/gu, '$1 vähemmän sinisessä laatikossa on?');
  return t;
}
const osiin = (html, alku, f) => { const p = html.split(alku); return p[0] + p.slice(1).map((x) => f(alku + x)).join(''); };
/** the cards of a story sheet with their words put right; `merkki` marks the kind (rulings kindOnly: 'fikind') */
const tarina = (alku, merkki) => ({ chain(spec) {
  const own = typeof spec.checkPage === 'function' ? spec.checkPage : null;
  return { checkPage(args, ctx) {
    const a = args || {}, x = ctx || {}, r = own ? own.call(this, a, x) : this.build(a, x.answerKey ? Object.assign({}, x, { check: false }) : x);
    if (String(a.locale || 'en').slice(0, 2) !== 'fi' || !r || !r.bodyHtml) return r;
    if (!r.bodyHtml.includes(alku)) throw new Error('fi.units-math-1-checks ' + spec.id + ': no ' + alku + ' on the page');
    return Object.assign({}, r, { bodyHtml: osiin(r.bodyHtml, alku, (s) => { const t = sanat(s); return merkki ? 'data-lcs-fikind="' + merkki(t) + '" ' + t : t; }) });
  } };
} });
const P = 'data-lcs-problem ', S = 'data-lcs-story="';
module.exports = Object.assign(require('./_fi-check-kit.js').batch(require('./_fi-units-math-1-checks-data.js')), {
  'G1-240': tarina(P), 'G1-213': tarina(P), 'G1-511': tarina(P, (t) => (/vähemmän/.test(t) ? 'vahemman' : 'enemman')),
  'G1-567': tarina(S), 'G1-568': tarina(S, (t) => (/^data-lcs-story="add/.test(t) ? 'tuli' : 'lahti')),
});
