/**
 * fi-lit-3b-keys.js: the key patterns of one page and what is wrong with them over the five copies of a level (Batch fi-lit-3b, 2026-12-25).
 * One rule for the tool that chooses the order seeds and for the gate (qa/verify-fi-lit-3b.js). items = itemsOf(body) of the gate.
 */
'use strict';
const inversions = (a) => { let n = 0; for (let i = 0; i < a.length; i++) for (let j = i + 1; j < a.length; j++) if (a[i] > a[j]) n++; return n; };
/** [{ kind, type: 'two' | 'many' | 'place' | 'letters' | 'order' | 'keys', seq }] of one page, blocks in the order they are printed */
function sequences(items) {
  const blocks = []; let last = null;
  for (const it of items) {
    if (it.multi) { last = null; continue; }
    const kind = it.calc.split(':')[0], opts = it.opts.map((o) => o[0]), set = [...opts].sort().join('|');
    let type, val;
    if (kind === 'koble') { type = 'letters'; val = it.key; } else if (it.opts.length) { type = 'opts'; val = it.key; } else if (/^\d+$/.test(it.key)) { type = 'number'; val = Number(it.key); } else { type = 'keys'; val = it.key; }
    const right = it.opts.findIndex((o) => o[1]), letterAgain = last && type === 'letters' && last.type === 'letters' && last.seq.includes(val), numAgain = last && type === 'number' && last.type === 'number' && last.kind === kind && last.seq.includes(val) && /^(orden|a1|a2|b1|b2|b3|kirje|kirjoitus|ohje|uutinen|tyo|osat|vaiheet|jarjestys|jono|ruudut|kuvat|laaja|luotan)$/.test(kind);
    const older = blocks[blocks.length - 2]; if (last && last.kind !== kind && older && older.kind === kind && older.type === type && !(type === 'opts' && !older.sets.has(set))) { older.seq.push(val); older.pos.push(right); continue; }   // two answers in one row: the blocks run side by side
    if (!last || last.kind !== kind || last.type !== type || letterAgain || numAgain) { last = { kind, type, seq: [], pos: [], sets: new Set() }; blocks.push(last); }
    last.seq.push(val); last.pos.push(right); last.sets.add(set);
  }
  return blocks.map((b) => {
    if (b.type === 'opts') { if (b.sets.size === 1 && b.seq.length > 1) return { kind: b.kind, type: [...b.sets][0].split('|').length === 2 ? 'two' : 'many', seq: b.seq }; return { kind: b.kind, type: 'place', seq: b.pos }; }
    if (b.type === 'number') { const s = [...b.seq].sort((x, y) => x - y); return { kind: b.kind, type: b.kind !== 'vuorosanoja' && b.seq.length > 2 && s.every((x, i) => x === i + 1) ? 'order' : 'keys', seq: b.seq }; }
    return { kind: b.kind, type: b.type, seq: b.seq };
  });
}
/** what is wrong when the copies stand beside each other: pages = [sequences of copy 1, copy 2 …] */
function faults(pages) {
  const out = [], n = Math.max(0, ...pages.map((p) => p.length));
  pages.forEach((p, c) => {
    const L = p.filter((b) => b.type === 'letters' && b.seq.length > 2).map((b) => b.seq.join('')); if (new Set(L).size < L.length) out.push(`copy ${c + 1}: two matching tasks with the key ${L[0]}`);
    p.forEach((b) => {
      const s = b.seq, k = s.join(' '), len = s.length;
      if (b.type === 'two' && len >= 5 && s.every((x, i) => !i || x !== s[i - 1])) out.push(`copy ${c + 1}: ${b.kind} takes turns (${k})`);
      if ((b.type === 'two' || b.type === 'many') && s.some((x, i) => i > 2 && x === s[i - 1] && x === s[i - 2] && x === s[i - 3])) out.push(`copy ${c + 1}: ${b.kind} has the same answer four times in a row`);
      if (b.type === 'letters' && len > 2 && k === [...s].sort().join(' ')) out.push(`copy ${c + 1}: ${b.kind} key in the order of the alphabet`);
      if (b.type === 'order' && (len > 3 ? inversions(s) < 3 || s.every((x, i) => x === len - i) : inversions(s) < 1)) out.push(`copy ${c + 1}: ${b.kind} is almost in order (${k})`);
      if (b.type === 'keys' && len > 2 && s.every((x) => x === s[0])) out.push(`copy ${c + 1}: ${b.kind} has the answer ${s[0]} in every row`);
      if (b.type === 'place' && len > 2 && s.every((x) => x === s[0])) out.push(`copy ${c + 1}: ${b.kind} has the right answer in the same place in every row`);
    });
  });
  /* 1-2-2-1 or any row that runs the same way from both ends: once in five copies */
  for (let i = 0; i < n; i++) { const c = pages.map((p, j) => (p[i] && p[i].type === 'two' && p[i].seq.length >= 4 && p[i].seq.join() === [...p[i].seq].reverse().join() ? j + 1 : 0)).filter(Boolean); if (c.length > 1) out.push(`copies ${c.join(', ')}: ${pages[c[0] - 1][i].kind} runs the same way from both ends`); }
  for (let i = 0; i < n; i++) { const m = {}; pages.forEach((p, c) => { const b = p[i]; if (!b) return; if ((b.type === 'two' && b.seq.length < 4) || (b.type === 'keys' && b.seq.length < 3) || (b.type === 'letters' && b.seq.length < 3)) return; const k = `${b.type}:${b.kind}:${b.seq.join(' ')}`; (m[k] = m[k] || []).push(c + 1); });
    for (const [k, c] of Object.entries(m)) { const b = pages[c[0] - 1][i], one = b.type === 'place' && b.seq.length === 1, most = one || (b.type === 'place' && b.seq.length === 2) ? 2 : 1; if (c.length > most) out.push(`copies ${c.join(', ')}: ${k.slice(0, 90)}`); } }
  return out;
}
module.exports = { sequences, faults };
