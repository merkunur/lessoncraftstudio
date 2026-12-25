/**
 * _fi-lit-k-viisi.js: how the Finnish pages of batch fi-lit-k share a bank over the FIVE copies of a level (2026-12-24, after the
 * first native review: "copies must differ, no word more than twice in five copies, answers vary over the copies"). The kit of the
 * sister batches deals in pairs; here every copy takes what the copies before it used least, and in no row of a level is the same
 * place or column right in more than three of the five copies. Worked out from copy 1 on, so any copy can be built alone.
 */
'use strict';
const SV = require('./_sv-lit-k-kit.js');
const G = 5, grp = (ctx) => { const v = SV.noOf(ctx) - 1; return { g: Math.floor(v / G), c: v % G }; };
const memo = new Map(), keep = (k, f) => { if (!memo.has(k)) { if (memo.size > 300) memo.clear(); memo.set(k, f()); } return memo.get(k); };
const nm = (x) => JSON.stringify(x);

/** five times n things of the pool (their numbers), each as seldom as the pool allows; need[c](copy) = what a copy takes */
function plan(pool, takes, id, fits, whole) {
  let best = null; const sum = takes.reduce((a, b) => a + b, 0), low = Math.ceil(sum / pool.length);
  for (let t = 0; t < 60; t++) {
    const rng = SV.makeRng(`fi5|${id}|${t}`), used = pool.map(() => 0), out = []; let ok = true;
    for (let c = 0; c < G && ok; c++) {
      let got = null;
      for (let q = 0; q < 12 && !got; q++) {
        const at = rng.shuffle(pool.map((_, i) => i)).sort((a, b) => used[a] - used[b]); if (q > 3) at.unshift(...at.splice(q - 3, 2)); const a = [];
        for (const i of at) { if (a.length === takes[c]) break; if (fits(pool[i], a.map((j) => pool[j]))) a.push(i); }
        if (a.length === takes[c] && whole(a.map((j) => pool[j]))) got = a;
      }
      if (!got) { ok = false; break; }
      got.forEach((i) => { used[i]++; }); out.push(rng.shuffle(got.slice()));
    }
    if (!ok) continue;
    let same = 0; out.forEach((a, i) => out.slice(0, i).forEach((b) => { same = Math.max(same, a.filter((x) => b.includes(x)).length / Math.min(a.length, b.length)); }));
    const s = Math.max(low, ...used) * 10 + same; if (!best || s < best.s) best = { s, out }; if (t > 24 && best.s < low * 10 + 1) break;
  }
  return best && best.out;
}
/** n things of the pool for this copy. fits(x, chosen so far) keeps a page clean, whole(page) says whether the page can be made */
function deal(pool, n, ctx, key, fits = () => true, whole = () => true) {
  const { g, c } = grp(ctx), p = keep(`d|${key}|${g}|${n}|${pool.map(nm).join()}`, () => plan(pool, Array(G).fill(n), `${key}|${g}`, fits, whole));
  if (!p) throw new Error(`fi-lit-k: no five copies of ${n} from ${pool.length} (${key})`);
  return p[c].map((i) => pool[i]);
}
/** five rows of places (or columns): bag(c, rng) gives one; two copies in a row differ in at least half of the rows, no row is the same more than 3 times */
function five(n, id, bag, good, whole = () => true, opposite = null) {
  for (let t = 0; t < 3000; t++) {
    const rng = SV.makeRng(`fi5|${id}|${t}`), out = [];
    for (let c = 0; c < G; c++) { let a = null; for (let q = 0; q < 60 && !a; q++) { const b = c % 2 && opposite ? opposite(out[c - 1]) : rng.shuffle(bag(c, rng)); if (!good(b)) continue; if (c && b.filter((x, i) => x !== out[c - 1][i]).length < Math.ceil(n / 2)) continue; if (c && out.some((o) => o.join() === b.join()) && t < 2600) continue; if (b.some((x, i) => out.filter((o) => o[i] === x).length >= 3)) continue; a = b; } if (!a) break; out.push(a); }
    if (out.length === G && (t >= 2600 || whole(out))) return out;
  }
  return null;
}
/** no three alike in a row, no 1-2-3 run; two columns: not all in one. A-A-B-A, A-B-A-B, B-B-A-B are all right */
const calm = (n, k) => (a) => { for (let i = 2; i < n; i++) { if (a[i] === a[i - 1] && a[i] === a[i - 2]) return false; const d = a[i] - a[i - 1]; if (k > 2 && Math.abs(d) === 1 && d === a[i - 1] - a[i - 2]) return false; } return !(n > 1 && new Set(a).size === 1); };
const turns = (a) => a.filter((x, i) => i && x !== a[i - 1]).length, regular = (a) => turns(a) === a.length - 1 || turns(a) === 1 || a.join() === a.slice().reverse().join();
/** two columns over the five copies: at most one that goes to and fro, at most one that turns once, at most two that can be guessed at all; both columns about as often */
const mixed5 = (n, k) => (out) => k > 2 || n < 4 || (out.filter((a) => turns(a) === n - 1).length < 2 && out.filter((a) => turns(a) === 1).length < 2 && out.filter(regular).length < 3 && Math.abs(out.flat().filter((x) => x === 0).length - n * G / 2) <= 1);
/** how many of each: two columns may share four rows 3 to 1, never more than cap in one */
const bags = (n, k, cap) => (c, rng) => { if (k === 2 && n > 3) { const lo = Math.max(1, Math.floor(n / 2) - (n % 2 ? 0 : 1), n - cap), hi = n - lo, x = rng.int(lo, hi); return Array.from({ length: n }, (_, i) => (i < x ? 0 : 1)); }
  const cs = rng.shuffle(Array.from({ length: k }, (_, i) => i)); return Array.from({ length: n }, (_, i) => cs[n === 3 && k === 3 && i === 2 && c % 2 ? 0 : i % k]); };
/** the places of the right answers */
function spots(n, k, ctx, key) {
  if (n < 3) return SV.spots(n, k, ctx, key);
  const { g, c } = grp(ctx), p = keep(`s|${key}|${g}|${n}|${k}`, () => five(n, `${key}|${g}|at`, bags(n, k, n - 1), calm(n, k), mixed5(n, k)));
  return p ? p[c].slice() : SV.spots(n, k, ctx, key);
}
/** the column of the answer in every row, for all five copies; cap: the most rows one column can fill */
const seats5 = (n, C, g, key, cap = n) => keep(`t|${key}|${g}|${n}|${C}|${cap}`, () => five(n, `${key}|${g}|seat`, C === 2 ? bags(n, 2, cap) : (c) => { const base = Math.floor(n / C), more = n % C, a = Array(C).fill(base); for (let i = 0; i < more; i++) a[(c + i + g) % C]++; return a.flatMap((q, i) => Array(q).fill(i)); }, calm(n, C), mixed5(n, C)));
/** n pictures to number, for the five copies: nothing at its own place, number 1 in as many places as there are, no 1-2-3 side by side */
const orders5 = (n, g, key) => keep(`o|${key}|${g}|${n}`, () => five(n, `${key}|${g}|order`, () => Array.from({ length: n }, (_, i) => i), (a) => a.every((x, i) => x !== i && !(i > 1 && x === a[i - 1] + 1 && x === a[i - 2] + 2)), (out) => new Set(out.map((a) => a.indexOf(0))).size >= Math.min(G, n - 1)));
/** rows for a table: pools[c] = what belongs to column c -> [{ c, x }] */
function sorted(pools, n, ctx, key, opt) {
  const { g, c } = grp(ctx), seat = opt || n < 3 ? null : seats5(n, pools.length, g, key, Math.min(n - 1, ...pools.map((q) => q.length))); if (!seat) return SV.sorted(pools, n, ctx, key, opt);
  const left = pools.map((q, k) => { const takes = seat.map((s) => s.filter((x) => x === k).length), p = keep(`p|${key}|${g}|${k}|${takes}|${q.map(nm).join()}`, () => plan(q, takes, `${key}|${g}|${k}`, () => true, () => true)); if (!p) throw new Error('fi-lit-k: the pool is too small: ' + key); return p[c].map((i) => q[i]); });
  return seat[c].map((k) => ({ c: k, x: left[k].shift() }));
}
module.exports = { grp, deal, spots, sorted, seats5, orders5, plan, keep };
