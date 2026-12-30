/** _da-world-2n-read.js: reads a finished page of batch da-world-2n into its tasks, rows, pictures, answers and marks (the reader of the sister batch fi-world-1: the same kit). */
'use strict';
const R = require('./_fi-world-1-read.js');
const read = (html, extra) => { const p = R.read(html.replace(/data-da2n-ring=/g, 'data-fi1-ring='), extra); p.id = String(p.root.attr('data-dk') || '').toUpperCase().match(/(?:K|G[123])-\d+$/)?.[0] || '';
  /* a gap in a running text: the row is the whole text with this gap as [?], the others as [_], and the words of the box */
  const G = p.items.filter((it) => it.kind === 'fill' && !it.q), T = [...html.matchAll(/<div class="w1-read"[^>]*><div[^>]*>([\s\S]*?)<\/div><\/div><\/div>/g)].map((m) => m[1]).filter((t) => /data-da2n-gap/.test(t)), box = [...html.matchAll(/data-c3-tile="1">([^<]*)</g)].map((m) => m[1]).sort().join(' '); let n = 0;
  for (const t of T) { const ids = [...t.matchAll(/<span data-c3-item="[^"]*"[^>]*data-da2n-gap[^>]*><\/span>/g)]; ids.forEach((_, i) => { let j = 0; const q = t.replace(/<span data-c3-item="[^"]*"[^>]*data-da2n-gap[^>]*><\/span>/g, () => (j++ === i ? '[?]' : '[_]')).replace(/<[^>]+>/g, ' ').replace(/[\u2060\u00a0]/g, '').replace(/\s+/g, ' ').trim(); if (G[n]) G[n].q = q + ' @' + box; n++; }); }
  if (T.length) p.child = R.read(html.replace(/(<span data-c3-item="[^"]*"[^>]*data-da2n-gap[^>]*>)<\/span>/g, '$1[_]</span>'), extra).child.replace(/\[_\] ([.,!?])/g, '[_]$1');
  return p; };
module.exports = { ...R, read };
