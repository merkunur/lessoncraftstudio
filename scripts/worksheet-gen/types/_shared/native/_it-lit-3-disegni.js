/**
 * _it-lit-3-disegni.js: the few things the picture library does not hold (Batch it-lit-3), drawn in code in its manner: flat colour, one
 * shade, no words. DRAWN[id](size) = an image; the drawings of it-lit-12 and it-lit-23 stand in the same list.
 */
'use strict';
const B = require('./_it-lit-23-disegni.js'), svg = require('./_it-lit-12-disegni.js').svg;
const DRAWN = {
  ...B.DRAWN,
  pallone: (s) => svg(s, '<defs><clipPath id="pal"><circle cx="50" cy="50" r="43"/></clipPath></defs><circle cx="50" cy="50" r="43" fill="#FBFBF7"/><g clip-path="url(#pal)"><polygon points="50.0,35.0 64.3,45.4 58.8,62.1 41.2,62.1 35.7,45.4" fill="#2B3440"/><path d="M50.0 35.0L50.0 21.0" stroke="#2B3440" stroke-width="2.4"/><path d="M50.0 21.0L70.0 22.5L77.6 41.0" fill="none" stroke="#2B3440" stroke-width="2.4"/><polygon points="69.4,23.3 65.0,9.9 76.5,1.6 87.9,9.9 83.5,23.3" fill="#2B3440"/><path d="M64.3 45.4L77.6 41.0" stroke="#2B3440" stroke-width="2.4"/><path d="M77.6 41.0L82.3 60.5L67.0 73.5" fill="none" stroke="#2B3440" stroke-width="2.4"/><polygon points="81.4,60.2 92.8,51.9 104.2,60.2 99.9,73.6 85.7,73.6" fill="#2B3440"/><path d="M58.8 62.1L67.0 73.5" stroke="#2B3440" stroke-width="2.4"/><path d="M67.0 73.5L50.0 84.0L33.0 73.5" fill="none" stroke="#2B3440" stroke-width="2.4"/><polygon points="50.0,83.0 61.4,91.3 57.1,104.7 42.9,104.7 38.6,91.3" fill="#2B3440"/><path d="M41.2 62.1L33.0 73.5" stroke="#2B3440" stroke-width="2.4"/><path d="M33.0 73.5L17.7 60.5L22.4 41.0" fill="none" stroke="#2B3440" stroke-width="2.4"/><polygon points="18.6,60.2 14.3,73.6 0.1,73.6 -4.2,60.2 7.2,51.9" fill="#2B3440"/><path d="M35.7 45.4L22.4 41.0" stroke="#2B3440" stroke-width="2.4"/><path d="M22.4 41.0L30.0 22.5L50.0 21.0" fill="none" stroke="#2B3440" stroke-width="2.4"/><polygon points="30.6,23.3 16.5,23.3 12.1,9.9 23.5,1.6 35.0,9.9" fill="#2B3440"/><path d="M93 50A43 43 0 0 1 50 93A43 43 0 0 1 20 81A50 50 0 0 0 88 30Z" fill="#2B3440" opacity=".12"/></g><circle cx="50" cy="50" r="43" fill="none" stroke="#2B3440" stroke-width="2.6"/>'),
};
module.exports = { ...B, DRAWN, svg };
