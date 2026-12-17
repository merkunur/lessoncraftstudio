/** K-788 — Meine Lieblingsmedien: Lesen, Hören, Bildschirm (Batch DE-LIT-C2, Daily Teaching System, 2026-12-17; German only). lit-de-c2.js mode 'medienlieblinge'. */
'use strict';
const { makeLitC2Type } = require('../_shared/lit-de-c2.js');
module.exports = makeLitC2Type({
  id: "K-788", slug: "my-favourite-media-reading-listening-screen", mode: "medienlieblinge", band: "K", exerciseType: "picture-sort",
  i18n: { en: { title: "My Favourite Media: Reading, Listening, Screen (German)", instruction: "Look at the four pictures. Tick: reading, listening or screen?" } },
});
