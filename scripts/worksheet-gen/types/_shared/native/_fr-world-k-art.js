/** _fr-world-k-art.js: every drawing of batch fr-world-k in one place: things (obj), scenes (scene) and the big drawings of a page. */
'use strict';
const Q = require('./_fr-world-k-art-base.js');
const O1 = require('./_fr-world-k-art-obj1.js'), O2 = require('./_fr-world-k-art-obj2.js'), O3 = require('./_fr-world-k-art-obj3.js'), O4 = require('./_fr-world-k-art-obj4.js');
const S1 = require('./_fr-world-k-art-sc1.js'), S2 = require('./_fr-world-k-art-sc2.js'), S3 = require('./_fr-world-k-art-sc3.js');
const OBJ = { ...O1.O, ...O2.O, ...O3.O, ...O4.O }, SC = { ...S1.SC, ...S2.SC, ...S3.SC };
const obj = (id, px, arg) => { if (!OBJ[id]) throw new Error('fr-world-k-art: no thing ' + id); return `<span data-fwk-obj="${id}${arg === undefined ? '' : ':' + arg}" style="display:inline-block;line-height:0">${Q.svg(px, px, '0 0 100 100', OBJ[id](arg))}</span>`; };
const scene = (id, w, h, v) => { if (!SC[id]) throw new Error('fr-world-k-art: no scene ' + id); return `<div data-swk-scene="${id}:${v === undefined ? '' : v}" style="line-height:0;border-radius:8px;overflow:hidden"><svg xmlns="http://www.w3.org/2000/svg" width="${Math.floor(w)}" height="${Math.floor(h)}" viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice" style="display:block" data-lcs-prim="ns-art">${SC[id](v)}</svg></div>`; };
const { O, HM, HB, VILLE, ...fns } = O3;
module.exports = { ...fns, OBJ, SC, obj, scene };
