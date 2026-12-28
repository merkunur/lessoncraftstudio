'use strict';
/**
 * PICTURE MARKS ON LISTENING CARDS (review of the Swedish förskoleklass checks, 2026-12-22). A child who does not read cannot
 * know WHICH card the teacher reads: a statement to judge shows only a tick and a cross. So every card the adult reads carries
 * a small picture in its corner (star, heart, leaf, boat, crown, key), and the adult's words name it: "Sätt fingret på
 * stjärnan. Lyssna: …". The marks run on through the parts of a form, so two neighbours never carry the same one, and a
 * mark is passed over when the card itself speaks of the thing or shows it.
 *
 * Switched on by a list (lists/<loc>.json `listenMark`: a pattern of check ids) and by the language's words in
 * ui.<loc>.json (markSay: "Sätt fingret på {mark}. Lyssna: {text}"; mark_star … mark_key). A language without the pattern
 * comes out as before, to the byte.
 *
 *   SLOT          the place a card leaves for its mark (the kit's ear until the mark is known; the same size)
 *   assign(sections, readsOf)      sets s.marks: one mark id (or null) per card
 *   dress(html, id, reads)         the card with its mark
 *   saysOf(html, reads)            what the adult says before this card
 */
const INK = '#3A3530';
const SHAPE = {
  star: '<path d="M20 5 L24.6 14.7 L35.2 16 L27.4 23.4 L29.4 34 L20 28.8 L10.6 34 L12.6 23.4 L4.8 16 L15.4 14.7 Z" fill="#F6C945"/>',
  heart: '<path d="M20 34 C4 23 4 8 13 8 C17 8 19.4 10.6 20 13 C20.6 10.6 23 8 27 8 C36 8 36 23 20 34 Z" fill="#E4604F"/>',
  leaf: '<path d="M8 33 C6 14 18 6 34 7 C35 24 25 34 11 31 M8 35 C13 24 20 18 27 14" fill="#7DBE6F" stroke-linecap="round"/>',
  boat: '<path d="M5 25 H35 L30 34 H10 Z" fill="#4E8FC7"/><path d="M19 22 V5 L8 22 Z M22 22 V9 L32 22 Z" fill="#FFFFFF"/>',
  crown: '<path d="M6 31 L4.5 12 L13 19.5 L20 7.5 L27 19.5 L35.5 12 L34 31 Z" fill="#F2A541"/>',
  key: '<path d="M20 5 A7.5 7.5 0 1 0 20.01 5 Z M20 10 A2.6 2.6 0 1 1 19.99 10 Z" fill="#B79BD8" fill-rule="evenodd"/><path d="M18 19.5 H22 V24.5 H27 V28 H22 V30.5 H26 V34 H18 Z" fill="#B79BD8"/>',
};
const IDS = Object.keys(SHAPE);
const svg = (id, px) => `<svg width="${px}" height="${px}" viewBox="0 0 40 40" data-ns-markid="${id}" aria-hidden="true" style="display:block"><g stroke="${INK}" stroke-width="2.2" stroke-linejoin="round">${SHAPE[id]}</g></svg>`;
const SLOT = /<span class="ns-mark">[^]*?<\/span>/;
/** the words of a card's own thing, by mark: a card about a boat never carries the boat */
const CLASH = { star: /stjärn|stjern|étoile/i, heart: /hjärt|hjert|cœur/i, leaf: /\blöv|\bblad|\bløv|feuille/i, boat: /båt|segel|bateau|voilier/i, crown: /kron|kung|drottning|couronne/i, key: /nyckel|nycklar|nøkkel|nøkler|\bcl(?:é|ef)s?(?![a-zà-ÿ])/i };
// (nl-math-checks, 2026-12-22) the Dutch words of the same things
const CLASH_NL = { star: /\bster(?:ren)?\b/i, heart: /\bhart(?:en|je|jes)?\b/i, leaf: /\bblad/i, boat: /\bboot|\bboten|zeil/i, crown: /kroon|koning/i, key: /sleutel/i };
for (const k of Object.keys(CLASH_NL)) CLASH[k] = new RegExp(CLASH[k].source + '|' + CLASH_NL[k].source, 'i');
// (da-units-lit-k, 2026-12-28) the Danish words of the same things
const CLASH_DA = { star: /stjerne/i, heart: /hjerte/i, leaf: /\bblad/i, boat: /båd|skib|sejl/i, crown: /krone|konge|dronning/i, key: /nøgle/i };
for (const k of Object.keys(CLASH_DA)) CLASH[k] = new RegExp(CLASH[k].source + '|' + CLASH_DA[k].source, 'i');
// (fi-units-math-k, 2026-12-27) the Finnish words of the same things
const CLASH_FI = { star: /tähti|tähde|tähtiä|tähtien/i, heart: /sydä/i, leaf: /\blehti|\blehde|\blehtiä/i, boat: /\bvene|\blaiva|purje/i, crown: /kruunu|kuninga/i, key: /avai[mn]/i };
for (const k of Object.keys(CLASH_FI)) CLASH[k] = new RegExp(CLASH[k].source + '|' + CLASH_FI[k].source, 'i');
const plain = (h) => h.replace(/<style[^]*?<\/style>/g, ' ').replace(/<(svg|img)[^>]*(?:aria-label|alt)="([^"]*)"[^>]*>/g, ' $2 ').replace(/data-lcs-choice="([^"]*)"/g, '>$1<').replace(/<[^>]+>/g, ' ');
const unesc = (s) => s.replace(/&nbsp;/g, '\u00a0').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const listens = (c, readsOf) => SLOT.test(c.html) || !!readsOf(c);
function assign(sections, readsOf) {
  let at = 0, last = null;
  for (const s of sections) {
    s.marks = s.cards.map((c) => {
      if (!listens(c, readsOf)) return null;
      const words = plain(c.html) + ' ' + (readsOf(c) || '');
      let id = null;
      for (let k = 0; k < IDS.length && !id; k++) { const x = IDS[(at + k) % IDS.length]; if (x !== last && !CLASH[x].test(words)) { id = x; at = (at + k + 1) % IDS.length; } }
      return (last = id);
    });
  }
}
/** a card with the kit's slot carries the mark there; a worksheet's own card in the strip at its left (data-tc-row) */
const dress = (card, id) => ((html) => SLOT.test(html) ? html.replace(SLOT, `<span class="ns-mark">${svg(id, 30)}</span>`)
  : html.replace(/(<[^>]*data-tc-unit="")([^>]*>)/, `$1 data-tc-row=""$2<style>[data-tc-row=""]::before{display:none!important}</style><span style="position:absolute;left:3px;top:50%;margin-top:-15px;line-height:0;z-index:2">${svg(id, 30)}</span>`))(card.replace(/<span class="ws-card-badge"[^>]*>\d*<\/span>/, '').replace(/(<[^>]*data-tc-badge)([^>]*>\s*\d+\s*<)/, '<style>[data-tc-badge][hidden]{display:none!important}</style>$1 hidden$2'));   // (the picture is the card's name: no number beside it)
function saysOf(html, reads) {
  if (reads) return reads;
  const said = [/<div class="n[sc]-s">([^]*?)<\/div>/.exec(html), /<div class="n[sc]-q"[^>]*>[^]*?<\/span><span>([^]*?)<\/span>/.exec(html)].filter(Boolean).map((m) => unesc(m[1]).trim());
  return said.join(' ');
}
module.exports = { IDS, SLOT, svg, assign, dress, saysOf, listens };
