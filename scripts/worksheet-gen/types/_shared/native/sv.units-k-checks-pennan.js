/** Kontrollkort till «Pennan på väg» (förskoleklass, 2026-12-22): barnet känner igen linjerna, formerna och riktningarna som bladen
 *  övar. Hur barnet håller pennan och drar linjen ser läraren när det arbetar; det frågar inget kort. Läraren läser allt högt.
 *  Motor och former: _sv-noso-check-kit.js. */
'use strict';
const { batch, Y, P } = require('./_sv-noso-check-kit.js');
const INK = '#3A3530', PEN = '#2F6FD0';
const svg = (inner, w) => ({ w: `(${w})`, html: (px) => `<svg width="${px}" height="${px}" viewBox="0 0 100 100" aria-hidden="true">${inner}</svg>` });
const line = (d, w) => svg(`<path d="${d}" fill="none" stroke="${PEN}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`, w);
const L = {
  ner: line('M50 10 V90', 'streck uppifrån och ner'), sida: line('M10 50 H90', 'streck från sida till sida'), sne: line('M20 86 L80 14', 'snett streck'),
  kryss: line('M18 18 L82 82 M82 18 L18 82', 'kryss'), plus: line('M50 12 V88 M12 50 H88', 'plus'),
  zick: line('M8 68 L22 32 L36 68 L50 32 L64 68 L78 32 L92 68', 'sicksack'), vag: line('M8 50 Q18 26 29 50 T50 50 T71 50 T92 50', 'våg'),
  ring: line('M50 14 A36 36 0 1 0 50.1 14', 'cirkel'), kvadrat: line('M18 18 H82 V82 H18 Z', 'kvadrat'), tri: line('M50 14 L88 84 H12 Z', 'triangel'), romb: line('M50 10 L84 50 L50 90 L16 50 Z', 'romb'),
  spiral: line('M50 50 C50 44 58 44 59 51 C60 61 44 63 41 51 C38 36 62 32 68 49 C73 69 38 76 31 52 C25 26 68 18 78 47 C84 74 52 90 34 82', 'spiral'),
  oglor: line('M6 66 C22 66 36 56 34 38 C32 24 18 26 19 40 C20 58 40 66 54 62 C66 58 68 46 66 36 C64 24 50 26 51 40 C52 58 76 68 94 64', 'öglor'),
  atta: line('M50 50 C38 30 12 28 12 50 C12 72 38 70 50 50 C62 30 88 28 88 50 C88 72 62 70 50 50', 'liggande åtta'),
};
const arrow = (deg, w) => svg(`<g transform="rotate(${deg} 50 50)"><path d="M50 84 V24 M28 44 L50 20 L72 44" fill="none" stroke="#E0701E" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></g>`, w);
const UPP = arrow(0, 'pil uppåt'), NER = arrow(180, 'pil neråt'), HOGER = arrow(90, 'pil åt sidan'), SNED = arrow(45, 'sned pil');
/** en prick, en streckad linje och ett mål */
const way = (dot, w) => svg(`<path d="M20 50 H80" stroke="${INK}" stroke-width="3.4" stroke-dasharray="7 6"/>${dot === 'start' ? '<circle cx="18" cy="50" r="10" fill="#2EAD4B" stroke="#3A3530" stroke-width="2"/>' : ''}<path d="M82 66 V30 L98 37 L82 44" fill="#E53935" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>`, w);
/* bilder där något fattas, och delarna */
const s = (d, f = 'none', w = 3) => `<path d="${d}" fill="${f}" stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const HUS = svg(s('M20 46 H80 V90 H20 Z', '#F2D7A6') + s('M43 90 V64 H57 V90', '#A9744A'), 'huset utan tak');
const BIL = svg(s('M8 66 V50 H24 L36 32 H66 L78 50 H92 V66 Z', '#E5533D') + s('M39 48 L44 38 H60 L66 48 Z', '#CFE9F7'), 'bilen utan hjul');
const BAT = svg(s('M12 64 H88 L76 86 H24 Z', '#C98B4A') + s('M50 64 V14'), 'båten utan segel');
const ANS = svg(`<circle cx="50" cy="50" r="38" fill="#F6CFA8" stroke="${INK}" stroke-width="3"/><circle cx="36" cy="42" r="4.4" fill="${INK}"/><circle cx="64" cy="42" r="4.4" fill="${INK}"/><path d="M50 46 L46 57 H52" fill="none" stroke="${INK}" stroke-width="2.6"/>`, 'ansiktet utan mun');
const KOPP = svg(s('M22 28 H66 V70 Q66 84 52 84 H36 Q22 84 22 70 Z', '#7CC7CF'), 'koppen utan öra');
const BLOM = svg([0, 60, 120, 180, 240, 300].map((a) => `<ellipse cx="50" cy="20" rx="9" ry="13" fill="#D9538A" stroke="${INK}" stroke-width="2" transform="rotate(${a} 50 36)"/>`).join('') + `<circle cx="50" cy="36" r="8" fill="#FBC02D" stroke="${INK}" stroke-width="2"/>`, 'blomman utan stjälk');
const D = { tak: svg(s('M10 66 L50 26 L90 66 Z', '#B5452F'), 'tak'), hjul: svg(`<circle cx="50" cy="50" r="32" fill="#4A4540" stroke="${INK}" stroke-width="3"/><circle cx="50" cy="50" r="13" fill="#D7DBDF" stroke="${INK}" stroke-width="2.4"/>`, 'hjul'), segel: svg(s('M34 84 V12 L78 74 Z', '#FFFFFF'), 'segel'), mun: svg(`<path d="M20 42 Q50 80 80 42" fill="none" stroke="#C0392B" stroke-width="7" stroke-linecap="round"/>`, 'mun'), ora: svg(`<path d="M36 26 Q76 24 76 50 Q76 76 36 74" fill="none" stroke="#2E8C96" stroke-width="10" stroke-linecap="round"/>`, 'handtag'), stjalk: svg(`<path d="M50 8 V94" stroke="#3E8E4E" stroke-width="6" stroke-linecap="round"/><path d="M50 66 Q72 44 84 54 Q74 72 50 72 Z" fill="#6DBB5A" stroke="${INK}" stroke-width="2"/>`, 'stjälk') };

module.exports = batch('units-k-pennan', 'f', {
  'K-387': { items: [
    P('Vilken pil pekar neråt?', [NER, UPP, HOGER]),
    P('Vilken pil pekar uppåt?', [UPP, HOGER, NER]),
    P('Vilken pil pekar snett uppåt?', [SNED, NER, HOGER]),
    P('Vilken bild visar var pennan ska börja?', [way('start', 'linje med en startprick'), way('', 'linje utan startprick')]),
    Y('Pricken visar var pennan börjar.', true, way('start', 'linje med en startprick')),
    Y('Pilen visar åt vilket håll pennan ska gå.', true, HOGER),
    Y('Man börjar där linjen tar slut.', false),
    Y('Pennan följer linjen hela vägen fram.', true),
    Y('Den här pilen pekar neråt.', false, UPP),
    Y('Det viktigaste är att bli klar först.', false),
  ], write: [{ id: 'linjer', prompt: 'Rita ett streck, en sicksack, en våg och en cirkel.' }, { id: 'kryss', prompt: 'Rita ett kryss, en våg, en sicksack och en cirkel.' }] },
  'K-385': { items: [
    P('Vilket streck går rakt ner?', [L.ner, L.sida, L.sne]),
    P('Vilket streck går rakt åt sidan?', [L.sida, L.sne, L.ner]),
    P('Vilket streck går snett?', [L.sne, L.ner, L.sida]),
    P('Vilken bild är ett kryss?', [L.kryss, L.plus, L.ring]),
    P('Vilken bild är ett plus?', [L.plus, L.kryss, L.sne]),
    P('Vilken linje är rak?', [L.sida, L.vag, L.spiral]),
    Y('Den här linjen är rak.', false, L.vag),
    Y('Det här strecket går åt sidan.', true, L.sida),
    Y('Ett kryss har två streck.', true, L.kryss),
    Y('En stege kan man rita med raka streck.', true, 'tools/ladder'),
    Y('En boll kan man rita med bara raka streck.', false, 'toys/ball'),
  ] },
  'K-423': { items: [
    P('Vilken linje är en sicksack?', [L.zick, L.vag, L.sida]),
    P('Vilken linje är en våg?', [L.vag, L.zick, L.oglor]),
    P('Vilken linje har spetsar?', [L.zick, L.vag, L.spiral]),
    P('Vilken linje är mjuk som vattnet i sjön?', [L.vag, L.zick, L.kryss]),
    Y('Den här linjen har spetsar.', true, L.zick),
    Y('Den här linjen är en sicksack.', false, L.vag),
    Y('Vågen går mjukt upp och ner.', true, L.vag),
    Y('Vågen har runda bågar.', true, L.vag),
    Y('Den här linjen är en våg.', false, L.sida),
    Y('Sicksacken är alldeles rund.', false, L.zick),
  ] },
  'K-421': { items: [
    P('Vilken form är rund?', [L.ring, L.kvadrat, L.tri]),
    P('Vilken bild är en triangel?', [L.tri, L.romb, L.ring]),
    P('Vilken bild är en kvadrat?', [L.kvadrat, L.tri, L.ring]),
    P('Vilken form saknar hörn?', [L.ring, L.romb, L.kvadrat]),
    P('Vilken form ser ut som en boll?', [L.ring, L.tri, L.romb]),
    Y('En kvadrat har fyra hörn.', true, L.kvadrat),
    Y('Det här är en cirkel.', false, L.romb),
    Y('En triangel har tre hörn.', true, L.tri),
    Y('En kvadrat är rund.', false, L.kvadrat),
    Y('När man ritar en cirkel kommer pennan tillbaka till pricken där den började.', true, L.ring),
  ] },
  'K-246': { items: [
    P('Vilken bild är en spiral?', [L.spiral, L.ring, L.zick]),
    P('Vilken linje har öglor?', [L.oglor, L.vag, L.zick]),
    P('Vilken bild är en liggande åtta?', [L.atta, L.spiral, L.ring]),
    P('Vilken linje snurrar runt, runt?', [L.spiral, L.sida, L.vag]),
    P('Vilken linje korsar sig själv?', [L.oglor, L.vag, L.sida]),
    Y('Den här linjen korsar sig själv.', true, L.atta),
    Y('Den här linjen har öglor.', false, L.zick),
    Y('Snigelns hus ser ut som en spiral.', true, 'insects and bugs/snail'),
    Y('Den här bilden är en spiral.', false, L.ring),
    Y('Det här är en spiral.', true, L.spiral),
  ] },
  'K-428': { items: [
    P('Vad fattas på huset?', [D.tak, D.hjul, D.mun], HUS),
    P('Vad fattas på bilen?', [D.hjul, D.segel, D.tak], BIL),
    P('Vad fattas på båten?', [D.segel, D.stjalk, D.hjul], BAT),
    P('Vad fattas i ansiktet?', [D.mun, D.ora, D.stjalk], ANS),
    P('Vad fattas på koppen?', [D.ora, D.tak, D.mun], KOPP),
    P('Vad fattas på blomman?', [D.stjalk, D.segel, D.ora], BLOM),
    Y('Cykeln är hel.', true, 'vehicles/bicycle'),
    Y('Bilen är hel.', false, BIL),
    Y('Huset har ett tak.', false, HUS),
    Y('Tröjan är hel.', true, 'clothing/sweater'),
  ] },
});
