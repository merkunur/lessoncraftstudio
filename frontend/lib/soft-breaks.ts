/* Soft breaking points in very long words of headings (owner's finding, 2026-12-27: "Varhaiskasvatussuunnitelman" ran
 * out of its card on /fi/curriculum). The browsers carry no hyphenation for Finnish, so the borders inside a compound
 * are marked here with a soft hyphen: invisible unless the word has to be broken. Visible headings and lesson notes only, never
 * metadata, JSON-LD or an address. The style (overflow-wrap in units.css) catches what this list does not know. */
const SHY = '\u00AD';
const LONG = 15; // letters; a shorter word fits every card
/* the second and third members of the compounds that stand in Finnish titles, as word beginnings */
const FI_HEADS = /(kasvatu[ks]|suunnitelm|suunnittelu|kartoituk?s|kartoituks|kortt|kortit|katsomus|tiedo[nt]|tieto|järjesty[sk]|kirjoitu[sk]|konsonant|päiväkirj|arvoitu[sk]|taido[nt]|taitoj|harjoitu[sk]|lomak|laatik|muunno[ks]|turvallisuu|projekt|tehtäv|taulukk|paik[ak]|palautu[sk]|automaat|generaattor|strategi|diagramm|merk[ik])/giu;

/* number words: kuusisataa|seitsemänkymmentä|seitsemän */
const FI_NUMBERS = /(sataa|kymmentä|kymmenessä|toista)(?=\p{L}{4})/giu;

export function softBreaks(text: string, locale: string): string {
  if (locale !== 'fi') return text;
  return text.replace(/\p{L}+/gu, (w) => (w.length < LONG ? w : w.replace(FI_NUMBERS, '$1' + SHY).replace(FI_HEADS, (m, _g, at: number) => (at >= 4 && w.length - at >= 4 ? SHY + m : m))));
}
