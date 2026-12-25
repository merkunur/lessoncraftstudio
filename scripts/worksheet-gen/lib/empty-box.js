/**
 * lib/empty-box.js (fi-defects, 2026-12-24): the unknown number of a Finnish calculation is an empty box, not a letter. The character □ is
 * not in our fonts (the browser borrows a tiny one), so in the finished page every □ in running text is drawn as a small square; the
 * character stays in the text for a screen reader and for the checks. A page without □ comes back untouched.
 */
'use strict';
const BOX = '<span data-lcs-empty style="display:inline-block;width:.78em;height:.78em;margin:0 .1em;vertical-align:-.08em;box-sizing:border-box;border:.12em solid currentColor;border-radius:.14em;overflow:hidden"><span style="font-size:0;line-height:0">□</span></span>';
const emptyBox = (html) => (html.includes('□') ? html.replace(/>([^<>]*□[^<>]*)</g, (m, t) => '>' + t.split('□').join(BOX) + '<') : html);
module.exports = { emptyBox };
