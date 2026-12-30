/** _da-world-2s-read.js: reads a finished page of batch da-world-2s into its tasks, rows, pictures, answers and marks (the reader of the sister batch fi-world-1: the same kit). */
'use strict';
const R = require('./_fi-world-1-read.js');
const read = (html, extra) => { const p = R.read(html.replace(/data-da1-ring=/g, 'data-fi1-ring='), extra); p.id = String(p.root.attr('data-dk') || '').toUpperCase().match(/(?:K|G[123])-\d+$/)?.[0] || ''; return p; };
module.exports = { ...R, read };
