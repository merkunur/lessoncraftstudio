/**
 * _it-world-3-kit.js: the kit of the Italian pages of science and history of the classe terza (batch it-world-3, Daily Teaching System,
 * 2026-12-31). Page, dealing of copies and parts are those of the batches it-world-1 and it-world-2s (required, never changed). A child of
 * class 3 reads a text of several sentences alone and answers in full sentences, so four parts are added: buchi = a text with gaps and a
 * word box, aperte = several short questions, each with its own writing lines, linea = events (letters) to put on a time line. The right answer of a question takes another place in every copy that prints the question again.
 */
'use strict';
const D = require('./_it-world-3-disegni.js');
const K1 = require('./_it-world-1-kit.js');
const K2 = require('./_it-world-2s-kit.js');
const { S } = K1, { W, K, esc } = S;
const SOLO = 'I bambini leggono e scrivono da soli; una parola nuova si spiega insieme.';
/** names that keep their capital inside a key, where a first letter is made small */
const NOMI = 'Ötzi Uruk Egitto Nilo Tigri Eufrate Mediterraneo Mesopotamia Sumeri Egizi Fenici Ebrei Cretesi Creta Cnosso Tiro Mozia Cartagine Gerusalemme Bibbia Greci Romani Camuni Valcamonica Sardegna Sicilia Puglia Toscana Lombardia Italia Francia Africa Roma Napoli Verona Lipari Etna Stromboli Vesuvio Terra Sole Luna Marte Venere Paglicci Lascaux Fumane Levanzo Isernia Ciro Bolca Homo Leonardo Omar Emma Sofia Mattia Jurij Franco Samantha Paleolitico Neolitico Gutenberg Cina Comune Natale Minotauro Alpi INGV Gagarin Malerba Guidoni Cristoforetti'.split(' ');
/** words that are names in one sense and common words in another keep what the page prints */
const CASI = ['sole', 'terra', 'luna', 'comune'];
/** 'type|level' -> how many draws are left out before a deal (the same places in too many copies) */
const SALTA = {};
/** pages of open tasks only: their pairs of tasks turn at different speeds, so that the five copies are five */
/** 'type|level|copy' -> questions whose right answer moves on once more there (rule 73) */
const GIRA = { 'G3-924|1|4': ['La volpe'], 'G3-886|1|5': ['Che cosa fa l’olio nell’acqua?'], 'G3-732|1|5': ['Dove si trova la bici?'], 'G3-233|2|4': ['Com’è fatto il toro?'] };
const DIVERSI = new Set(['G3-119|3', 'G3-607|3', 'G3-735|3', 'G3-861|3', 'G3-231|3', 'G3-188|3', 'G3-259|3', 'G3-736|3']), GIRI = [[0, 1, 0, 1, 0], [0, 0, 1, 1, 1], [0, 0, 1, 0, 0]];
/** the writing lines a task asks for: one for each question and for each sentence that is asked (rule 78) */
const QUANTE = { due: 2, tre: 3, quattro: 4, cinque: 5 }, frasi = (h) => { const t = String(h).toLowerCase().replace(/«[^»]*»/g, '«»'), m = [...t.matchAll(/(?<!\p{L})(un titolo e )?(due|tre|quattro|cinque) (?:\p{L}+ )?(?:frasi|domande|regole|motivi|idee|cose|vantaggi)(?!\p{L})/gu)].map((x) => QUANTE[x[2]] + (x[1] ? 1 : 0)); return Math.max(1, /(?<!\p{L})un[oa]? \p{L}+ e un[oa]? \p{L}+/u.test(t.replace(/’/g, 'a ')) && /scrivi/.test(t) ? 2 : 1, (t.match(/\?/g) || []).length, ...m); };
const copie = (ctx) => [1, 2, 3, 4, 5].map((v) => ({ ...ctx, variant: v, seedVariant: v }));
/** the width of a text, word by word, and the lines it needs; a gap is a word of its own */
function righe(tok, w, fs) { let n = 1, x = 0; const sp = 0.26 * fs; for (const q of tok) { const l = q.gap ? q.gap : S.em(q) * fs * 1.03; if (x && x + sp + l > w) { n++; x = l; } else x += (x ? sp : 0) + l; } return n; }
function extra(c, id = '') {
  K2.extra(c, id); const skip = () => { for (let i = SALTA[`${id}|${c.lv}`] || 0; i > 0; i--) c.key(); };
  /** a page that would be too full gives up a line: true or false first, then a question, a row to sort, a writing line (RIDUCI) */
  const giu = (k, n, lo) => Math.max(Math.min(n, lo), n - ((c.meno || {})[k] || 0)), vf = c.vf, tri = c.tri, ecris = c.ecris;
  /** rule 83: never one sentence alone. Two sentences: one true and one false in four copies (V-F and F-V twice each), both the same in the fifth copy, which copy and which answer
   *  differ from type to type. Three where the page has room (RIDUCI tries it first): every order with both answers in it. */
  c.vf = (h, y, n, k, o) => { const m = k > 2 ? giu('vf', k, 2) : (c.meno || {}).tre && y.length > 1 && n.length > 1 ? 3 : 2; if (m > 2) return vf(h, y, n, m, o);
    const z = [...`${id}|${c.lv}`].reduce((a, x) => (a * 31 + x.charCodeAt(0)) % 9973, 7), v = (c.no - 1) % 5, due = (z >> 3) % 2, uguale = z % 5, seat = v === uguale ? [due, due] : [[0, 1], [1, 0], [1, 0], [0, 1]][(v - (v > uguale ? 1 : 0) + (z >> 4)) % 4], T = [y, n].map((L, j) => S.B.makeRng(`it3|vf|${id}|${c.lv}|${j}`).shuffle(L.slice())), at = (j) => T[j].splice((j ? v + Math.floor(v / 3) : v) % T[j].length, 1)[0]; /* no two copies with the same two sentences */
    const R = seat.map((j) => [at(j), j === 0]), t = S.tf(h, R, { labels: ['V', 'F'] }), q = tri(h, ['V', 'F'], [0, 1].map((j) => R.filter((x) => x[1] === (j === 0)).map((x) => x[0])), 2, { seat: { rows: [seat], first: 1 }, min: 40, max: 72, figMax: 64, ...o });
    return { ...q, kind: t.kind, key: t.key, words: t.words }; };
  c.tri = (h, cols, pools, n, o) => tri(h, cols, pools, giu('tri', n, 3), o);
  /** as in batch it-world-2s, with a width for each column (cw as a list); a table with nothing to write in has no number */
  c.tab = (h, head, rows, { min = 44, max = 60, cw = 0, cle = '' } = {}) => {
    const n = rows.length, C = head.length - 1, ws = head.slice(1).map((_, j) => (Array.isArray(cw) ? cw[j] : cw || Math.min(150, Math.floor(420 / C)))), lw = W - 32 - ws.reduce((x, y) => x + y, 0), hh = Math.max(...head.map((x, i) => S.est(x, (i ? ws[i - 1] : lw) - 6, 16))) * 20 + 10, m = Math.max(min, ...rows.map((r) => Math.max(Array.isArray(r[0]) && r[0][0] ? 54 : 0, S.est(Array.isArray(r[0]) ? r[0][1] : r[0], lw - (Array.isArray(r[0]) && r[0][0] ? 66 : 6)) * 22 + 12, ...r.slice(1).map((x, j) => (typeof x === 'string' ? S.est(x, ws[j] - 8, 16) * 20 + 12 : 0)))));
    let i = 0; const cell = (x, w) => (x && x.v ? `<div data-w2-vuota="1" style="width:${w - 30}px;height:30px;border-bottom:2px solid #8A8378"></div>` : x && typeof x === 'object' ? `<div data-c3-item="t${++i}" data-c3-key="${esc(x.k)}" class="s1-numbox" data-dk-box data-s1-num="1" style="width:${x.w || Math.min(w - 14, 64)}px;height:36px"></div>` : `<div class="w1-cap" data-dk-box style="width:${w - 6}px">${esc(x)}</div>`);
    const A = rows.flatMap((r) => { const l = (Array.isArray(r[0]) ? r[0][1] : r[0]).replace(/\.$/, ''); return r.slice(1).map((x, j) => (x && typeof x === 'object' && !x.v ? (l === '°C' ? `${head[j + 1]}: ${x.k} °C` : `${l}${C > 1 ? ', ' + head[j + 1] : ''}${C === 1 && /\?$/.test(l) ? '' : ':'} ${x.k}`) : null)).filter(Boolean); });
    return { kind: 'tab', h, plain: !rows.some((r) => r.some((x) => x && typeof x === 'object' && !Array.isArray(x))), min: hh + n * (m + 5), max: hh + n * (max + 5), w: n, key: cle || A.join(' · ') || (rows.some((r) => r.some((x) => x && x.v)) ? 'misure personali' : ''), words: rows.map((r) => r.map((x) => (Array.isArray(x) ? x[1] : x && x.k !== undefined ? '>' + x.k : x && x.v ? '' : x)).join(' ')),
      body: (px) => { i = 0; const rh = Math.floor((px - hh) / n) - 5; return `<div><div style="display:flex;align-items:center;padding:0 16px;height:${hh}px;flex-shrink:0">${head.map((x, j) => `<div class="w1-cap" data-dk-box style="width:${j ? ws[j - 1] : lw}px;color:#1A6A5C;font-size:16px${j ? '' : ';text-align:left'}">${esc(x)}</div>`).join('')}</div>` + rows.map((r) => K.card(`<div style="display:flex;align-items:center;gap:10px;width:${lw}px">${Array.isArray(r[0]) && r[0][0] ? S.fig(c.fig(r[0][0]), Math.min(rh - 4, 74)) : ''}${S.flexSent(Array.isArray(r[0]) ? r[0][1] : r[0])}</div>` + r.slice(1).map((x, j) => `<div style="width:${ws[j]}px;display:flex;justify-content:center;align-items:center">${cell(x, ws[j])}</div>`).join(''), '100%', rh, '', 'display:flex;align-items:center;padding:0 14px;margin-bottom:5px;flex-shrink:0;')).join('') + '</div>'; } };
  };
  /** a part that may be left out when the page is full */
  c.forse = (part) => ((c.meno || {}).forse ? null : part);
  /** one large drawing of BIG by its name and argument */
  const grand = c.grand; c.grand = (h, name, vb, a, o) => grand(h, name, vb, typeof a === 'function' ? a : () => D.BIG[name](a), o); const g0 = c.grand; c.grand = (...x) => ({ ...g0(...x), plain: true });
  c.ecris = (h, n = 2, start = '', key = '') => { const k0 = giu('ecris', n, /tre frasi|tre cose/.test(h) ? 3 : /due |, .*:/.test(h) || (c.meno || {}).ecris < 2 ? 2 : 1), k = Math.max(k0, frasi(h)); return { ...ecris(h, k, start, key), rifai: (m) => ({ ...ecris(h, k + m, start, key) }) }; };
  /** questions with one right answer: in the copies that print a question again its right answer moves on; the answers stand side by side as far as they fit */
  c.q = (h, pool, n0, o = {}) => { const n = giu('q', n0, 1), key = c.key(), idx = pool.map((_, i) => i), of = (ctx) => S.take(idx, Math.min(n, pool.length), ctx, key), got = of(c.ctx), all = copie(c.ctx).map(of), binario = n > 1 && pool.length > 2 && new Set(pool.flatMap((x) => [x[1], ...x[2]])).size === 2, kk = o.k || 1 + Math.min(...got.map((i) => pool[i][2].length));
    /* the places of the right answers, copy after copy: one page never has them all at one place, a question printed again never keeps its place */
    const H = {}, luoghi = (L, no) => { const m = o.k || 1 + Math.min(...L.map((i) => pool[i][2].length)), r = L.map((i) => { const h = H[i] || [], x = (i * 2 + no) % m; return h.length && h.every((y) => y === x) || (GIRA[`${id}|${c.lv}|${no}`] || []).includes(pool[i][0]) ? (x + 1) % m : x; });
      if (L.length > 1 && new Set(r).size === 1) { const all1 = r[0], n = L.length; let ok = false; for (let t = 0; t < n && !ok; t++) for (let d = 1; d < m && !ok; d++) { const x = n - 1 - t, v = (all1 + d) % m, h = H[L[x]] || []; if (!h.length || h.some((y) => y !== v)) { r[x] = v; ok = true; } } if (!ok) r[n - 1] = (all1 + 1) % m; }
      L.forEach((i, x) => { (H[i] = H[i] || []).push(r[x]); }); return r; };
    if (c.no <= 5) all.slice(0, c.no - 1).forEach((L, x) => luoghi(L, x + 1)); const qui = luoghi(got, c.no);
    const R = got.map((i, x) => { const [q, a, w, f] = pool[i], op = w.slice(0, kk - 1); op.splice(qui[x], 0, a); if (o.fisso) op.sort((u, v) => o.fisso.indexOf(u) - o.fisso.indexOf(v)); else if (binario) op.sort((u, v) => u.localeCompare(v, 'it')); return { q, f: c.fig(f), o: op, r: op.indexOf(a) }; }); return chiedi(h, R, o); };
  /** a text with gaps: '{word}' is a gap; the words stand in a box, in another order; an article before a gap goes into the gap, or it would choose the word */
  const ARTI = /(^|[\s(])((?:un|l|nell|all|dell|dall)’|(?:il|lo|la|i|gli|le|un|uno|una|nel|nella|nello|al|alla|allo|del|della|dello|dei|dal|dalla|sul|sulla) )\{/gi;
  c.buchi = (h, text, { plus = [], fs = 18, lh = 38, w = 0, libero = false } = {}) => {
    const P = [].concat(text).map((p) => p.replace(ARTI, (m, a, b) => `${a}{${b.toLowerCase()}`)), ans = P.flatMap((p) => [...p.matchAll(/\{([^}]+)\}/g)].map((m) => m[1])), gw = w || Math.max(104, Math.ceil(Math.max(...ans.map((a) => S.em(a))) * 19 + 22)), iw = W - 36;
    const lines = P.reduce((a, p) => a + righe(p.replace(/ (?=[,.;:!?»])/g, '').split(' ').map((t) => (/\{/.test(t) ? { gap: gw + 10 + (/\}[^\s]/.test(t) ? 6 : 0) } : t)).reduce((L, t) => { const last = L[L.length - 1]; if (typeof t === 'string' && last && last.open) { if (/\}/.test(t)) last.open = false; return L; } L.push(t); return L; }, []), iw, fs), 0);
    const bank = [...new Set(ans.concat(plus))]; let b = libero ? [] : S.B.makeRng(c.key() + c.no).shuffle(bank.slice()); if (b.length > 1 && b.every((x, i) => x === ans[i])) b.push(b.shift());
    let bl = 1, bx = 74; b.forEach((t) => { const q = S.em(t) * 18 + 34; if (bx + q > W) { bl++; bx = q; } else bx += q; }); const bH = b.length ? bl * 38 + 6 : 0, hh = bH + lines * lh + 18; let i = 0;
    return { kind: 'buchi', h, min: hh, max: hh + 10, w: 0.3, key: ans.map((a, j) => `${j + 1} ${a}`).join(' · '), words: ans,
      body: () => { i = 0; const html = P.map((p) => `<div>${esc(p).replace(/(\S*)\{([^}]+)\}(\S*)/g, (m, da, a, po) => { i++; return `<span style="white-space:nowrap">${da}<span data-c3-item="g${i}" data-c3-key="${a}" data-w3-buco="1" data-dk-box style="display:inline-flex;align-items:flex-end;box-sizing:border-box;width:${gw}px;height:${lh - 8}px;border-bottom:2px solid #6E675B;line-height:14px;font-size:12px;color:#1A6A5C;margin:0 2px"><span style="font-weight:800">${i}</span></span>${po}</span>`; })}</div>`).join('');
        return (b.length ? `<div data-w3-parole="1" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px;min-height:${bH - 6}px;flex-shrink:0">${K.label('Parole:')}${b.map(K.tile).join('')}</div>` : '') + `<div class="w1-read" data-w3-testo="1" data-dk-box style="display:block;flex:1 0 auto;padding:4px 14px 10px;font-size:${fs}px;line-height:${lh}px;background:#FFFFFF">${html}</div>`; } };
  };
  /** short questions with writing lines of their own; rows: [question, model answer, lines] */
  c.aperte = (h, rows0, { w = 0 } = {}) => { void w; const rows = rows0.map(([q, a, n = 1]) => [q, a, Math.max(n, frasi(q))]); const one = rows.length === 1, bw = W - (one ? 0 : 0), H = rows.map(([q, , n = 1]) => S.est(q, W - 40, 17) * 22 + n * 51 + 3), sum = H.reduce((a, b) => a + b, 0) + (rows.length - 1) * 5;
    return { kind: 'aperte', h, min: sum, max: sum + rows.length * 8, w: 0.2, key: rows.map(([q, k], i) => (one ? '' : 'abcdefgh'[i] + ' ') + k).join(' · '), words: rows.map((r) => r[0]),
      body: () => rows.map(([q, k, n = 1], i) => `<div data-w3-domanda="1" data-w3-key="${esc(k)}" style="display:flex;flex-direction:column;gap:2px"><div style="display:flex;align-items:center;gap:8px">${one ? '' : S.letter(i)}${S.flexSent(q)}</div>${K.writeRows(n, bw, 48, 3)}</div>`).join('') }; };
  /** a time line: marks = [[label printed under the line, event | null]]; the child writes the letter of the event */
  c.linea = (h, marks, { fs = 16, cols = 2, sotto = '' } = {}) => {
    const ev = marks.map((m, i) => [m[1], i]).filter((e) => e[0]), ord = S.perm(ev.length, c.ctx, c.key()), L = ord.map((k) => ev[k]), n = marks.length, cw = Math.floor((W - (cols - 1) * 10) / cols), rows = Math.ceil(L.length / cols), rh = Math.max(40, ...L.map(([t]) => S.est(t, cw - 56, 16) * 20 + 12)), lh = 104, mw = Math.floor(W / n), at = {}; L.forEach(([, i], j) => { at[i] = 'abcdefgh'[j]; });
    const giu2 = sotto ? 24 : 0, min = rows * (rh + 6) + lh + giu2;
    return { kind: 'linea', h, min, max: min + 40, w: 1, key: L.map(([t, i], j) => `${'abcdefgh'[j]} ${marks[i][0]}`).join(' · '), words: L.map((e) => e[0]),
      body: (px) => { const gh = Math.max(rh, Math.floor((px - lh - giu2) / rows) - 6); let o = ''; for (let r = 0; r < rows; r++) o += `<div style="display:flex;gap:10px;width:${W}px">` + L.slice(r * cols, (r + 1) * cols).map(([t], j) => K.card(S.letter(r * cols + j) + S.flexSent(t, 'font-size:16px;line-height:20px'), cw, gh, 'data-w3-evento="1"', 'display:flex;align-items:center;gap:10px;padding:0 10px;')).join('') + '</div>';
        return o + `<div data-w3-linea="1" style="position:relative;width:${W}px;height:${lh - 6}px;flex-shrink:0"><svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="24" viewBox="0 0 ${W} 24" style="position:absolute;left:0;top:38px" data-lcs-prim="ns-art"><path d="M6 12 H${W - 14}" stroke="#1A6A5C" stroke-width="4"/><path d="M${W - 16} 4 l13 8 l-13 8 Z" fill="#1A6A5C"/>${marks.map((m, i) => `<path d="M${(i + 0.5) * mw} 3 v18" stroke="#33302B" stroke-width="3"/>`).join('')}</svg>` + marks.map((m, i) => `<div style="position:absolute;left:${i * mw}px;top:0;width:${mw}px;height:${lh - 6}px;display:flex;flex-direction:column;align-items:center">${at[i] ? `<div data-c3-item="l${i + 1}" data-c3-key="${at[i]}" class="s1-numbox" data-dk-box data-s1-num="1" style="width:38px;height:34px"></div>` : '<div style="height:34px"></div>'}<div style="height:28px"></div><div class="w1-cap" data-dk-box style="width:${mw - 4}px;font-size:${fs}px;line-height:18px">${esc(m[0])}</div></div>`).join('') + '</div>' + (sotto ? `<div class="w1-cap" data-dk-box style="width:${W}px;font-size:16px;line-height:20px;height:20px;flex-shrink:0">${esc(sotto)}</div>` : ''); } };
  };
  /** one writing task of the copy: list of [heading, start, model answer] */
  let nl = 0; c.scrivi = (list, n) => { const k = DIVERSI.has(`${id}|${c.lv}`) && list.length === 2 ? nl++ : -1, [h, start, key] = k < 0 ? c.un(list) : list[GIRI[k % 3][(c.no - 1) % 5]]; return c.ecris(h, n, start, key); };
  c.salta = skip;
  return c;
}
/** ask() of the kit below, but answers too long for one line stand on two lines before they stand under one another */
function chiedi(h, rows, { min = 0, max = 124, figMax = 92 } = {}) {
  const n = rows.length, A = rows.map((r) => { const qw = W - 34 - (r.f ? S.figW(r.f, 62) + 12 : 0) - (n > 1 ? 38 : 0); let l = 1, x = 0; r.o.forEach((s) => { const w = S.em(s) * 17.2 + 34; if (x && x + 22 + w > qw) { l++; x = w; } else x += (x ? 22 : 0) + w; }); return { l, need: S.est(r.q, qw) * 22 + l * 30 + 16 }; }), m = Math.max(min, ...A.map((a) => a.need), rows.some((r) => r.f) ? 66 : 0), sum = A.reduce((a, b) => a + Math.max(b.need, min, rows.some((r) => r.f) ? 66 : 0) + 6, 0);
  return { kind: 'ask', h, min: sum, max: n * (Math.max(max, m) + 6), w: n,
    body: (px) => { const more = Math.max(0, (px - sum) / n); return rows.map((r, i) => { const hh = Math.max(A[i].need, min, rows.some((q) => q.f) ? 66 : 0) + more, fs = S.clamp(hh - 10, 54, figMax); return K.card((n > 1 ? S.letter(i) : '') + (r.f ? S.fig(r.f, fs, i) : '') + `<div style="flex:1 1 0;min-width:0;display:flex;flex-direction:column;gap:6px"><div class="s1-sent" data-dk-box>${esc(r.q)}</div><div style="display:flex;gap:4px 22px;flex-wrap:wrap">${r.o.map((s, j) => K.opt(s, j === r.r, '', 24)).join('')}</div></div>`, '100%', 'auto', `data-c3-item="q${i + 1}" data-c3-key="${esc(r.o[r.r])}"`, `flex:0 0 auto;min-height:${Math.floor(hh)}px;display:flex;align-items:center;gap:12px;padding:4px 12px;`); }).join(''); },
    key: rows.map((r, i) => `${n > 1 ? 'abcdefgh'[i] + ' ' : ''}${r.o[r.r]}`).join(' · '), words: rows.map((r) => r.q + '>' + r.o[r.r]) };
}
const RIDUCI = [{ tre: 1 }, {}, { vf: 1 }, { q: 1 }, { vf: 1, q: 1 }, { forse: 1 }, { forse: 1, vf: 1 }, { forse: 1, vf: 1, q: 1 }, { forse: 1, vf: 1, q: 1, tri: 1 }, { forse: 1, vf: 2, q: 1, tri: 1 }, { forse: 1, vf: 2, q: 2, tri: 1 }, { forse: 1, vf: 2, q: 2, tri: 2, ecris: 1 }, { forse: 1, vf: 2, q: 2, tri: 2, ecris: 2 }];
/** what a drawing must show, where a teacher can check it: [heading, words of the key] */
const DISEGNO = [];
function senza(id, lv, o) {
  const P = Array.isArray(o) ? o : o.parts;
  P.filter(Boolean).forEach((q) => { if (q.h && !q.plain && !q.key) { const d = DISEGNO.find((x) => x[0].test(q.h)); q.key = q.kind === 'draw' ? (d ? 'disegno: ' + d[1] : 'disegno personale') : 'scelta personale'; if (process.env.W3_SENZA) console.log(`${id} L${lv} ${q.kind}: ${q.h}`); } if (q.key && ['match', 'order', 'steps', 'sort', 'pick', 'tocca', 'letters'].includes(q.kind)) q.key = maiuscole(q.key, q.words); if (q.key) q.key = q.key.replace(/\.: /g, ': ').replace(/, – /g, ' – ').replace(/\?, /g, '? · ').replace(/(?<!\p{L})([ad])\.C(?!\.)/gu, '$1.C.'); });
  return o;
}
/** the capital of a name comes back where the page itself prints it with a capital */
function maiuscole(k, words) { let t = String(k); for (const n of NOMI) { const small = n[0].toLowerCase() + n.slice(1); if (CASI.includes(small)) { t = t.replace(new RegExp(`(il|la|al|del|della) ${small}(?=:)`, 'gu'), `$1 ${n}`).replace(/sulla luna(?!\p{L})/gu, 'sulla Luna'); continue; } t = t.replace(new RegExp(`(^|[^\\p{L}])${small}(?!\\p{L})`, 'gu'), (m, a) => a + n); } void words; return t; }
/** a page that would stay half empty gets longer writing tasks: one or two lines more, never a blank band */
function righeinpiu(o) {
  const P = (Array.isArray(o) ? o : o.parts).filter(Boolean), pieno = P.reduce((a, q) => a + q.max + (q.h ? Math.max(27, S.est(q.h, 620, 19, false) * 23) + 7 : 0), 0) + (P.length - 1) * 10; let vuoto = 704 - pieno;
  const W_ = P.map((q, i) => i).filter((i) => P[i].rifai), add = {}; for (let t = 0; t < 6 && vuoto > 46 && W_.length; t++) { const i = W_[t % W_.length]; add[i] = (add[i] || 0) + 1; vuoto -= 51; }
  Object.entries(add).forEach(([i, m]) => { P[i] = { ...P[i].rifai(m), key: P[i].key }; });
  return Array.isArray(o) ? P : { ...o, parts: P };
}
function buildPage(p, difficulty, ctx) {
  let r = null, err = null;
  for (const meno of RIDUCI) { try { r = K1.buildPage({ ...p, lv: (lv, c) => { c.meno = meno; return righeinpiu(senza(p.id, lv, p.lv(lv, extra(c, p.id)))); } }, difficulty, ctx); if (process.env.W3_MENO && meno !== RIDUCI[0]) console.log(p.id, difficulty, ctx.variant, JSON.stringify(meno)); break; } catch (e) { if (!/too full/.test(e.message)) throw e; err = e; } }
  if (!r) throw err;
  const da = K1.typo('>' + K1.LES + '<').slice(1, -1);
  r.extraPages.forEach((x) => { x.bodyHtml = x.bodyHtml.replace(da, SOLO); });
  return r;
}
/** the letters check of the kit of class 1; the name of Ötzi is the one foreign letter an Italian book prints */
const IN_PAGE = new Function('return ' + K1.itVerifyInPage.toString().replace('R.textContent, f', "R.textContent.replace(/Ötzi/g, 'Otzi'), f"))();
if (!/Ötzi/.test(IN_PAGE.toString())) throw new Error('it-world-3: the letters check has changed');
const verify = async (page) => [].concat(await S.verify(page), await page.evaluate(IN_PAGE));
module.exports = { ...K1, buildPage, verify, extra, D, SOLO, DISEGNO, SALTA };
