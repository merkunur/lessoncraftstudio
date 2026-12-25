/**
 * _fi-lit-3a-jarjestys.js: where the answers stand (Batch fi-lit-3a, fix round 2026-12-25). One recipe over the five copies of a level:
 * the copies never show the same answers in the same places, and no copy shows a pattern a child can go on by itself.
 * Only the pages built with builder(…, { oma: true }) use it; every other page keeps the order of the page kit.
 *   sarja(n, m)     places 0..m-1 for n rows, balanced             kaksi(a, b)  the order of a rows of one kind and b of the other
 *   avain(n, m)     letters for n rows of a matching task with m letters
 */
'use strict';
const { X } = require('./_fi-lit-2-osat.js');
let AVAIN = '';
/** the page now being built: its id names the recipe */
const sivu = (s) => { AVAIN = s; };
const siemen = (s) => { let h = 2166136261; for (const c of String(s)) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619) >>> 0; } return () => { h = (h + 0x6D2B79F5) >>> 0; let t = Math.imul(h ^ (h >>> 15), 1 | h); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const sekoita = (r, a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const kopio = () => (((Number(X.page().v) || 1) - 1) % 5 + 5) % 5;
const VALMIIT = new Map();
/** five sequences of the candidates that differ from each other as much as they can; the first place moves on */
function viisi(nimi, ehdokkaat) {
  const k = `${AVAIN}|${X.page().lv}|${X.page().sec}|${nimi}`; if (VALMIIT.has(k)) return VALMIIT.get(k);
  const r = siemen(k), L = sekoita(r, ehdokkaat()), ut = [], ero = (a, b) => a.reduce((s, x, i) => s + (x !== b[i] ? 1 : 0), 0);
  while (ut.length < 5) {
    const vapaa = L.filter((x) => !ut.includes(x)); if (!vapaa.length) { ut.push(L[ut.length % L.length]); continue; }
    const arvo = (x) => (ut.length ? Math.min(...ut.map((y) => ero(x, y))) : 0) * 10 - ut.filter((y) => y[0] === x[0]).length * 7 - ut.filter((y) => y[y.length - 1] === x[x.length - 1]).length * 3;
    ut.push(vapaa.slice().sort((a, b) => arvo(b) - arvo(a))[0]);
  }
  VALMIIT.set(k, ut); return ut;
}
/** a row of answers a child can go on without reading: always the same, always changing, two blocks, a long run */
function kaava(q) {
  const n = q.length; if (n < 5) return false; const eri = new Set(q).size; if (eri < 2) return true;
  const runs = q.reduce((a, x, i) => { if (i && x === q[i - 1]) a[a.length - 1]++; else a.push(1); return a; }, []);
  if (Math.max(...runs) > (n > 7 ? 3 : 2) && eri > 1 && Math.max(...runs) > Math.ceil(n / 2)) return true;
  for (let p = 1; p <= Math.min(3, Math.floor(n / 2)); p++) if (q.every((x, i) => i < p || x === q[i - p])) return true;
  return runs.length <= 2 || runs.length === n && eri === 2;
}
const jarjestykset = (a, b) => { const ut = [], q = []; (function go(x, y) { if (!x && !y) { ut.push(q.slice()); return; } if (ut.length > 3000) return; if (x) { q.push(0); go(x - 1, y); q.pop(); } if (y) { q.push(1); go(x, y - 1); q.pop(); } })(a, b); return ut; };
const kaksi = (a, b) => viisi(`k${a},${b}`, () => { const all = jarjestykset(a, b), ok = all.filter((q) => !kaava(q)); return ok.length > 4 ? ok : all; })[kopio()];
function sarja(n, m) {
  return viisi(`s${n},${m}`, () => { if (n === 1) return Array.from({ length: m }, (_, i) => [i]); const r = siemen(`${n},${m}`), S = new Map(); for (let k = 0; k < 4000 && S.size < 400; k++) { const q = sekoita(r, Array.from({ length: Math.ceil(n / m) * m }, (_, i) => i % m)).slice(0, n); if (new Set(q).size < 2 || kaava(q)) continue; if (n >= 4 && m > 2 && (q.every((x, i) => !i || x === (q[i - 1] + 1) % m) || q.every((x, i) => !i || x === (q[i - 1] + m - 1) % m))) continue; S.set(q.join(), q); } return [...S.values()]; })[kopio()];
}
const KOLME = ['BCA', 'CAB', 'ACB', 'BAC', 'CBA'], NELJA = ['BDAC', 'CADB', 'DACB', 'ADBC', 'CBDA'];
const luvut = (s) => [...s].map((c) => c.charCodeAt(0) - 65);
/** the letters of n rows; m = how many letters there are; o.avaimet = the five keys by hand */
function avain(n, m, o = {}) {
  if (o.avaimet) return luvut(o.avaimet[kopio()]);
  const siirto = Math.floor(siemen(`${AVAIN}|${X.page().lv}|${X.page().sec}`)() * 5);
  if (n === m && n === 3) return luvut(KOLME[(kopio() + siirto) % 5]); if (n === m && n === 4) return luvut(NELJA[(kopio() + siirto) % 5]);
  if (n === 1) return [kopio() % m]; if (n === 2 && m === 2) return (kopio() + siirto) % 2 ? [0, 1] : [1, 0];
  return viisi(`a${n},${m}`, () => { const r = siemen(`a${n},${m}`), S = new Map(); for (let k = 0; k < 6000 && S.size < 300; k++) { const q = sekoita(r, Array.from({ length: m }, (_, i) => i)).slice(0, n); if (q.some((x, i) => i > 1 && Math.abs(x - q[i - 1]) === 1 && x - q[i - 1] === q[i - 1] - q[i - 2]) || q.filter((x, i) => x === i).length > 1) continue; S.set(q.join(), q); } return [...S.values()]; })[kopio()];
}
/** rows of two or more kinds in the order of this copy; o.kuviot = five orders by hand, '0110' (0 = the first kind) */
function sekaisin(rng, list, f, o = {}) {
  const lajit = []; for (const x of list) if (!lajit.includes(f(x))) lajit.push(f(x)); lajit.sort((a, b) => String(a).localeCompare(String(b)));
  const R = lajit.map((l) => list.filter((x) => f(x) === l)); if (lajit.length < 2) return o.sama ? list.slice() : rng.shuffle(list.slice());
  if (!o.sama) R.forEach((r, i) => { R[i] = rng.shuffle(r.slice()); });
  let q; if (o.kuviot) q = [...o.kuviot[kopio()]].map(Number);
  else if (lajit.length === 2) { q = kaksi(R[0].length, R[1].length); }
  else q = viisi('m' + R.map((r) => r.length).join(), () => { const r = siemen('m' + R.map((x) => x.length).join()), S = new Map(), all = R.flatMap((x, i) => x.map(() => i)); for (let k = 0; k < 3000 && S.size < 300; k++) { const z = sekoita(r, all); if (all.length > 3 && kaava(z)) continue; S.set(z.join(), z); } return [...S.values()]; })[kopio()];
  const k = lajit.map(() => 0); return q.map((l) => R[l][k[l]++]);
}
module.exports = { sivu, kaksi, sarja, avain, sekaisin, kaava, kopio };
