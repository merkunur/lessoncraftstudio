#!/usr/bin/env node
'use strict';
/**
 * Line breaks of the Brazilian livrinhos: node scripts/readers/wrap.pt.js <books file> [--dry]
 * A page whose lines are longer than its book allows (22 characters; 18 where the book prints in capitals: etapas 1 to 9, níveis A and B), or whose last
 * line is one word, gets new " | " breaks: after a sentence first, then after a comma, never after a small word (o, a, de, que …), as few lines as fit, the
 * last with two words or more. Pages that fit stay as they are. A travessão stands at the beginning of its line or inside it, never at the end.
 * From nível G on (speech with a travessão) every voice, and the narrator after it, begins a line: paragraphs() of gate.pt.js.
 */
const fs = require('fs');
const LONG = 22; const CAPS = 18; const SMALL = /^[“(]*(?:o|a|os|as|um|uma|de|do|da|dos|das|em|no|na|nos|nas|num|numa|ao|à|com|por|pelo|pela|para|e|ou|que|se|me|lhe|seu|sua|meu|minha|não|é|muito|mais|nem|sem|este|esta|esse|essa)$/i;
function wrap(text, maxLines, MAX = LONG) {
  const ws = text.replace(/\s*\|\s*/g, ' ').split(' '); let best = null;
  const { ws: pw, starts } = require('./gate.pt.js').paragraphsAt(text); const must = new Set(pw.length === ws.length ? starts : []);
  const cost0 = (i, j) => { const line = ws.slice(i, j).join(' '); const n = [...line].length; if (n > MAX || ws[j - 1] === '—' || /^—,/.test(ws[j] || '')) return Infinity; if (j === ws.length) return j - i < 2 && ws.length > 1 ? Infinity : 0; const w = ws[j - 1]; let c = 10; if (/[.!?…]”?[.,]?$/.test(w)) c -= 7; else if (/[,:;]$/.test(w)) c -= 4; if (SMALL.test(w)) c += 9; if (j - i < 2) c += 5; return c; };
  const cost = (i, j) => { for (let k = i + 1; k < j; k++) if (must.has(k)) return Infinity; return cost0(i, j) - (ws[j] === '—' && /^[a-zà-ü]/.test(ws[j + 1] || '') ? 3 : 0) + (j < ws.length && /^(?:diz|pergunta|responde|grita|lê|conta|canta|pensa|sussurra|pede|avisa)$/.test(ws[j - 1]) ? 12 : 0); };
  const go = (i, k, c, cuts) => { if (best && c >= best.c) return; if (i === ws.length) { best = { c, cuts }; return; } if (k === maxLines) return; for (let j = i + 1; j <= ws.length; j++) { const x = cost(i, j); if (x === Infinity) { if ([...ws.slice(i, j).join(' ')].length > MAX) break; continue; } go(j, k + 1, c + x, [...cuts, j]); } };
  go(0, 0, 0, []); if (!best) return null;
  let i = 0; return best.cuts.map((j) => { const l = ws.slice(i, j).join(' '); i = j; return l; }).join(' | ');
}
module.exports = { wrap };
if (require.main === module) {
  const { checkSigns, caps, usesRaya } = require('./gate.pt.js');
  const file = process.argv[2]; let src = fs.readFileSync(file, 'utf8'); const books = require(require('path').resolve(file)); let n = 0;
  for (const b of books) for (const t of b.pages) {
    const MAX = caps(b) ? CAPS : LONG; const ls = t.split('|').map((x) => x.trim());
    if (ls.every((l) => [...l].length <= MAX) && (ls.length < 2 || ls[ls.length - 1].split(' ').length > 1) && !(usesRaya(b) && checkSigns(t, 'page', true).some((m) => /begin a new line|end of a line|stays on the line/.test(m)))) continue;
    const room = b.series === 'first' ? (b.stage >= 15 ? 5 : 4) : (b.level >= 'F' ? 5 : 4); const x = wrap(t, room, MAX);
    if (!x) { console.log(b.id + ': does not fit: ' + t); continue; } if (!src.includes("'" + t + "'")) { console.log(b.id + ': not found: ' + t); continue; }
    src = src.replace("'" + t + "'", () => "'" + x + "'"); n++;
  }
  if (!process.argv.includes('--dry')) fs.writeFileSync(file, src); console.log(n + ' pages broken anew');
}
