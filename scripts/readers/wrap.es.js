#!/usr/bin/env node
'use strict';
/**
 * Line breaks of the Mexican minilibros: node scripts/readers/wrap.es.js <books file> [--dry]
 * A page whose lines are longer than 22 characters (or whose last line is one word) gets new " | " breaks: after a sentence first, then after a comma, never
 * after a small word (el, de, que …), as few lines as fit, none longer than 22, the last with two words or more. Pages that fit stay as they are.
 * From nivel G on (speech with a raya) every voice, and the narrator after it, begins a line: paragraphs() of gate.es.js.
 */
const fs = require('fs');
const MAX = 22; const SMALL = /^[“¿¡(]*(?:el|la|los|las|un|una|de|del|a|al|en|con|por|para|y|e|o|que|se|me|te|le|lo|su|mi|tu|no|es|su|sus|mis|muy|más|ni|sin)$/i;
function wrap(text, maxLines) {
  const ws = text.replace(/\s*\|\s*/g, ' ').split(' '); let best = null;
  const { ws: pw, starts } = require('./gate.es.js').paragraphsAt(text); const must = new Set(pw.length === ws.length ? starts : []);
  const cost = (i, j) => { for (let k = i + 1; k < j; k++) if (must.has(k)) return Infinity; return cost0(i, j) - (j < ws.length && /^—[a-zá-úñ]/.test(ws[j]) ? 3 : 0) + (j < ws.length && /^—?(?:dice|pregunta|contesta|grita|responde|lee|cuenta|canta|piensa|susurra)$/.test(ws[j - 1]) ? 12 : 0); };
  const cost0 = (i, j) => { const line = ws.slice(i, j).join(' '); const n = [...line].length; if (n > MAX) return Infinity; if (j === ws.length) return j - i < 2 && ws.length > 1 ? Infinity : 0; const w = ws[j - 1]; let c = 10; if (/[.!?…]”?[.,]?$/.test(w)) c -= 7; else if (/[,:;]$/.test(w)) c -= 4; if (SMALL.test(w)) c += 9; if (j - i < 2) c += 5; return c; };
  const go = (i, k, c, cuts) => { if (best && c >= best.c) return; if (i === ws.length) { best = { c, cuts }; return; } if (k === maxLines) return; for (let j = i + 1; j <= ws.length; j++) { const x = cost(i, j); if (x === Infinity) { if ([...ws.slice(i, j).join(' ')].length > MAX) break; continue; } go(j, k + 1, c + x, [...cuts, j]); } };
  go(0, 0, 0, []); if (!best) return null;
  let i = 0; return best.cuts.map((j) => { const l = ws.slice(i, j).join(' '); i = j; return l; }).join(' | ');
}
module.exports = { wrap };
if (require.main === module) {
  const { checkSigns } = require('./gate.es.js');
  const file = process.argv[2]; let src = fs.readFileSync(file, 'utf8'); const books = require(require('path').resolve(file)); let n = 0;
  for (const b of books) for (const t of b.pages) {
    const ls = t.split('|').map((x) => x.trim()); if (ls.every((l) => [...l].length <= MAX) && (ls.length < 2 || ls[ls.length - 1].split(' ').length > 1) && !(b.level >= 'G' && checkSigns(t, 'page', true).some((m) => m.includes('begin a new line')))) continue;
    const room = b.series === 'first' ? (b.stage >= 15 ? 5 : 4) : (b.level >= 'F' ? 5 : 4); const x = wrap(t, room);
    if (!x) { console.log(b.id + ': does not fit: ' + t); continue; } if (!src.includes("'" + t + "'")) { console.log(b.id + ': not found: ' + t); continue; }
    src = src.replace("'" + t + "'", () => "'" + x + "'"); n++;
  }
  if (!process.argv.includes('--dry')) fs.writeFileSync(file, src); console.log(n + ' pages broken anew');
}
