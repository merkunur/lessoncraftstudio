/**
 * reader-book.js — the readers of the Daily Teaching System (Part 8): one mini-book = one sheet folded twice.
 *
 * Books, word list and gate live in scripts/readers/ (books.<loc>.js, gate.js). A book that does not pass the gate
 * is never built: build() runs the gate on the book it prints and throws.
 *
 *   mode 'first'   a decodable mini-book: cover with the title and a line for the child's name as illustrator; three
 *                  pages with the text and an empty frame. NO picture: the child reads, then draws what the page says
 *                  (no picture can give a word away).
 *   mode 'theme'   a picture reader: cover with the title and a library picture; three pages, each a picture and its
 *                  sentence. `bw: true` prints the line-art drawings of the same pictures (to colour); a book has that
 *                  version only when EVERY picture has its line-art drawing.
 *   mode 'talk'    the companion page of any book: the whole text once more in large type, the new sounds and warm-up
 *                  words (decodable books), the book's words by kind, two or three questions for the adult, boxes to
 *                  tick for each reading, and the teacher's line.
 *
 * The fold is the one of the Mini Coloring Booklet (K-516, types/_shared/coloring-page.js): top left page 3, top
 * right page 2 (both upside down), bottom left page 4, bottom right the cover; verify() asserts '3u,2u,4,1'.
 * A page's text breaks where the book says (" | "): a line never wraps by itself, and no word stands alone on a line.
 * A unit = a book (unitAxis); a language without books of the series has no unit and the type refuses it.
 *
 * THE BOOKLET (2026-12-13, batch E2: picture readers about Levels G to I, a cover and SEVEN pages; gate.js LEVELS `pages`).
 * Two sheets, each laid out and folded EXACTLY as the mini-book (portrait, the same four panels, the same type sizes,
 * the same picture-above-text page): fold the top half back, then the left half back. Sheet 2 is then tucked inside
 * sheet 1, spine to spine (no cut, no scissors; a staple on the spine is optional). Panels, as on the mini-book (top
 * left and top right upside down):
 *   sheet 1 (the outside):  top left 7, top right 2, bottom left 8, bottom right 1 (the cover)   verify: '7u,2u,8,1'
 *   sheet 2 (the inside):   top left 5, top right 4, bottom left 6, bottom right 3               verify: '5u,4u,6,3'
 * Folded and nested, the book reads: cover 1; open it: 2 | 3; turn: 4 | 5; turn: 6 | 7; the back: 8. Page 8 is the
 * back of the booklet, as page 4 is the back of the mini-book. Sheet 2 prints as the PDF's second page (an extra page
 * with its own heading); the page's instruction says how to fold and nest (BOOKLET_UI). Read and Talk of a booklet is two
 * pages too: the story and the questions on the first, the words of the book on the second (seven pages of text do not
 * leave room for them). A book of three pages builds exactly as before.
 */
'use strict';
const path = require('path');
const fs = require('fs');
const tokens = require('../../primitives/_tokens.js');
const { fileUri } = require('../../lib/b2-common.js');
const { manifest } = require('../../image-cache/resolve.js');
const colourArt = require('../../lib/colour-art.js');

const READERS = path.join(__dirname, '..', '..', '..', 'readers');
const booksOf = (loc) => { const f = path.join(READERS, 'books.' + loc + '.js'); return fs.existsSync(f) ? require(f) : []; };
// the gate of the book's language: gate.<loc>.js where a language reads by its own rules (German: by rule from its scope), else gate.js (English)
const gateOf = (loc) => { const f = path.join(READERS, 'gate.' + loc + '.js'); return require(fs.existsSync(f) ? f : path.join(READERS, 'gate.js')); };
const lexOf = (loc) => JSON.parse(fs.readFileSync(path.join(READERS, 'lexicon.' + loc + '.json'), 'utf8'));
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const INK = tokens.color.ink, TEAL = tokens.color.teal, SOFT = tokens.color.inkSoft, CORAL = tokens.color.coral, GRID = tokens.color.grid;
const DISPLAY = `'Baloo 2',cursive`, BODY = `'Nunito',sans-serif`;
const MAX_LINE = 22;   // letters and spaces a printed line of a page may hold at 22 px or more in a 300 px column
const linesOf = (text) => text.split('|').map((x) => x.trim());
// a book may name the line-art drawing itself (`bw`: a theme, or 'theme/noun' where the colour picture is a drawing of our
// own that the library has under another name, or a line drawing of our own, 'sachunterricht/<name>-linje', 2026-12-23),
// where the twin of the colour picture is not the clearer one
const bwNoun = (p) => (p.bw && p.bw.includes('/') ? p.bw.split('/')[1] : p.noun);
const twin = (p) => { const th = manifest().themes; if (p.bw) { const t = p.bw.split('/')[0]; return (th[t] && th[t].nouns[bwNoun(p)]) || (p.bw.includes('/') && ownArt(t, bwNoun(p))) ? t : undefined; } return Object.keys(th).find((t) => t.toLowerCase() === (p.theme + ' bw').toLowerCase() && th[t].nouns[p.noun]); };

/** SILENT LETTERS (2026-12-21, French): a gate with `mute(book, lex)` names the letters of each word that are not heard
 *  ({ word: [positions] }); they print grey, on paper and on screen (interactive-page-turn.js), as French CP books print
 *  them. A gate without `mute` prints its text as before. */
const greyed = (mute, grey) => (s) => (mute ? String(s).split(/([^\s!?.,:;()«»…’-]+)/).map((x) => { const at = mute[x.toLowerCase()]; return at ? [...x].map((c, k) => (at.includes(k) ? `<span style="color:${grey}" data-lcs-mute>${esc(c)}</span>` : esc(c))).join('') : esc(x); }).join('') : esc(s));

/** SYLLABLE HYPHENS (2026-12-24, Finnish): a gate with `syllables(book, lex)` says how the pages print («Kis-sa nä-kee», by the stage or
 *  level of the book) and how a word chip of the companion page prints; the book itself holds plain text. The story on the companion page is
 *  always plain: the child reads the book in syllables, then the same text as ordinary text. A gate without `syllables` prints as before. */
const NO_SYLLABLES = { text: (t) => t, chip: (w) => w };
/** CAPITALS (2026-12-28, Italian; Portuguese may use it): the first books of a country that begins in stampato maiuscolo / letra bastão. A gate with
 *  `caps(book)` says for which books (by stage or level); the book holds ordinary text and the engine prints everything the CHILD reads in capitals:
 *  cover title, pages, the story and the word chips of the companion page, the screen. The page's heading, the questions and the teacher's line stay in
 *  ordinary type. Capitals are wider: a line holds at most CAPS_LINE characters. A gate without `caps` prints as before. */
const CAPS_LINE = 18, CAPS_EM = 0.73;
const capsOf = (gate, b, loc) => (gate.caps && gate.caps(b) ? (s) => String(s).toLocaleUpperCase(loc) : null);

const ownArt = (theme, noun) => { const t = manifest().themes[theme]; if (t && t.nouns[noun]) return false; try { return !!colourArt.pageArtUri(theme, noun); } catch (e) { return false; } };
const uriOf = (pic) => (ownArt(pic.theme, pic.noun) ? colourArt.pageArtUri(pic.theme, pic.noun) : fileUri(pic.theme, pic.noun));
/** 0 to 9 999 in Finnish words as a teacher writes them: a year in its groups («tuhat yhdeksänsataa viisikymmentäyksi»), a number under a thousand in one word */
const FI_ONES = ['nolla', 'yksi', 'kaksi', 'kolme', 'neljä', 'viisi', 'kuusi', 'seitsemän', 'kahdeksan', 'yhdeksän', 'kymmenen'];
const fiNumber = (n) => {
  if (!Number.isInteger(n) || n < 0 || n > 9999) throw new Error('reader-book: no Finnish reading for the number ' + n);
  const small = (k) => (k <= 10 ? FI_ONES[k] : k < 20 ? FI_ONES[k - 10] + 'toista' : FI_ONES[Math.floor(k / 10)] + 'kymmentä' + (k % 10 ? FI_ONES[k % 10] : ''));
  if (n === 0) return FI_ONES[0];
  const t = Math.floor(n / 1000), h = Math.floor((n % 1000) / 100), r = n % 100;
  return [t ? (t === 1 ? 'tuhat' : FI_ONES[t] + 'tuhatta') : '', h ? (h === 1 ? 'sata' : FI_ONES[h] + 'sataa') : '', r ? small(r) : ''].filter(Boolean).join(t ? ' ' : '');
};
/** the heading of a second sheet: «Vem snarkar? Blad 2 (…)», never «Vem snarkar?: blad 2» (2026-12-21) */
const sheetTitle = (t, title) => (/[?!.…]$/.test(title) ? title + ' ' + t.replace(/^\{T\}\s*:\s*/, '').replace(/^./u, (c) => c.toUpperCase()) : t.replace('{T}', title));
/** the picture a page prints: the colour drawing, or its line-art twin (theme "<name> bw") for the version to colour */
function pictureOf(p, bw, id) {
  const themes = manifest().themes;
  const theme = bw ? twin(p) : p.theme, noun = bw ? bwNoun(p) : p.noun;
  if (bw && !theme) throw new Error(`${id}: no line-art drawing of ${p.theme}/${p.noun} — the book is refused in the version to colour`);
  // (2026-12-21) a page drawing of our own (theme sachunterricht: helmet on the ice, Nordic post and fire service …) is no library file
  if (ownArt(theme, noun)) return { theme, noun };
  if (!themes[theme] || !themes[theme].nouns[noun]) throw new Error(`${id}: no picture ${theme}/${noun} in the library — refused`);
  return { theme, noun };
}
const img = (pic, px, word) => `<img class="ws-icon" src="${uriOf(pic)}" alt="" data-lcs-pic="${esc(word || pic.noun)}" style="width:${px}px;height:${px}px;object-fit:contain">`;

/* The screen version (2026-11-22, kind 'page-turn', emit/interactive-page-turn.js): the book one page at a time, upright,
   with Back and Next; "The end" after the last page opens the page's celebration, which the class reporter records as
   "finished" (PART-9-DESIGN.md §5: a celebration with no Check behind it). No sound (speech is unreliable in six of the
   eleven languages) and nothing to mark: reading is the task. A decodable page shows its sentence alone on screen (the
   frame to draw in is the paper book's). The strings are the books' language only: a language gets them with its books. */
const SCREEN_UI = {
  en: {
    back: 'Back', next: 'Next', end: 'The end', page: 'Page {n} of {total}', cover: 'Cover',
    done: 'You read the whole book!', again: 'Read it again', print: 'Print this book',
    // a decodable book only: the screen's stand-in for the paper's "draw what it says" (reviewer 2026-11-22)
    retell: 'Now tell someone what happened in the book.',
  },
  // German (Part 8.4, 2026-12-09)
  de: {
    back: 'Zurück', next: 'Weiter', end: 'Ende', page: 'Seite {n} von {total}', cover: 'Titelseite',
    done: 'Du hast das ganze Heft gelesen!', again: 'Noch einmal lesen', print: 'Dieses Heft drucken',
    retell: 'Erzähle jetzt jemandem, was im Heft passiert ist.',
  },
  // Swedish (Part 8.4, 2026-12-09)
  sv: {
    back: 'Tillbaka', next: 'Nästa', end: 'Slut', page: 'Sida {n} av {total}', cover: 'Omslag',
    done: 'Du har läst hela boken!', again: 'Läs igen', print: 'Skriv ut boken',
    retell: 'Berätta nu för någon vad som hände i boken.',
  },
  // Norwegian bokmål (2026-12-21)
  no: {
    back: 'Tilbake', next: 'Neste', end: 'Slutt', page: 'Side {n} av {total}', cover: 'Forside',
    done: 'Du har lest hele boka!', again: 'Les igjen', print: 'Skriv ut boka',
    retell: 'Fortell noen hva boka handler om.',
  },
  // Dutch (2026-12-21)
  nl: {
    back: 'Terug', next: 'Volgende', end: 'Einde', page: 'Bladzijde {n} van {total}', cover: 'Voorkant',
    done: 'Je hebt het hele boekje gelezen!', again: 'Nog een keer lezen', print: 'Boekje printen',
    retell: 'Vertel nu aan iemand wat er in het boekje gebeurt.',
  },
  // French (2026-12-21)
  fr: {
    back: 'Retour', next: 'Suivant', end: 'Fin', page: 'Page {n} sur {total}', cover: 'Couverture',
    done: 'Tu as lu tout le livre !', again: 'Relire le livre', print: 'Imprimer le petit livre',
    retell: 'Maintenant, raconte à quelqu’un de quoi parle le livre.',
  },
  // Finnish (2026-12-24)
  fi: {
    back: 'Takaisin', next: 'Seuraava', end: 'Loppu', page: 'Sivu {n}/{total}', cover: 'Kansi',
    done: 'Luit koko kirjan!', again: 'Lue uudelleen', print: 'Tulosta kirja',
    retell: 'Kerro nyt jollekin, mitä kirjassa tapahtui.',
  },
  // Danish (2026-12-28)
  da: {
    back: 'Tilbage', next: 'Næste', end: 'Slut', page: 'Side {n} af {total}', cover: 'Forside',
    done: 'Du har læst hele bogen!', again: 'Læs igen', print: 'Print bogen',
    retell: 'Fortæl nu nogen, hvad der sker i bogen.',
  },
  // Italian (2026-12-28)
  it: {
    back: 'Indietro', next: 'Avanti', end: 'Fine', page: 'Pagina {n} di {total}', cover: 'Copertina',
    done: 'Hai letto tutto il libretto!', again: 'Rileggi', print: 'Stampa il libretto',
    retell: 'Ora racconta a qualcuno che cosa succede nel libretto.',
  },
  // Mexican Spanish (2026-12-28)
  es: {
    back: 'Atrás', next: 'Siguiente', end: 'Fin', page: 'Página {n} de {total}', cover: 'Portada',
    done: '¡Leíste todo el minilibro!', again: 'Leer otra vez', print: 'Imprimir el minilibro',
    retell: 'Ahora cuéntale a alguien qué pasa en el minilibro.',
  },
  // Brazilian Portuguese (2026-12-28)
  pt: {
    back: 'Voltar', next: 'Avançar', end: 'Fim', page: 'Página {n} de {total}', cover: 'Capa',
    done: 'Você leu o livrinho todo!', again: 'Ler de novo', print: 'Imprimir o livrinho',
    retell: 'Agora conte a alguém o que acontece no livrinho.',
  },
};
/* The booklet's paper strings (2026-12-13): the fold-and-nest instruction of the picture reader and of its version to
   colour, the heading of sheet 2, the heading of the second page of Read and Talk. Only a language with booklets has them. */
const BOOKLET_UI = {
  en: {
    theme: 'Fold each sheet: the top half back, then the left half back. Put sheet 2 inside sheet 1; a staple or a glue dot at the spine keeps the two sheets together. Name the pictures. Then read each page.',
    color: 'Fold each sheet: the top half back, then the left half back. Put sheet 2 inside sheet 1; a staple or a glue dot at the spine keeps the two sheets together. Name the pictures, read each page, and color.',
    sheet2: '{T}: Sheet 2 (it goes inside sheet 1)',
    words: '{T}: The Words of the Book',
  },
  // German (G2c, 2026-12-17: the first German booklets, Lesestufe G and H)
  de: {
    theme: 'Jedes Blatt falten: zuerst die obere Hälfte nach hinten, dann die linke Hälfte nach hinten. Blatt 2 in Blatt 1 legen; eine Heftklammer oder ein Klebepunkt am Falz hält die beiden Blätter zusammen. Die Bilder benennen. Dann Seite für Seite lesen.',
    color: 'Jedes Blatt falten: zuerst die obere Hälfte nach hinten, dann die linke Hälfte nach hinten. Blatt 2 in Blatt 1 legen; eine Heftklammer oder ein Klebepunkt am Falz hält die beiden Blätter zusammen. Die Bilder benennen, jede Seite lesen und ausmalen.',
    sheet2: '{T}: Blatt 2 (kommt in Blatt 1)',
    words: '{T}: Die Wörter des Heftes',
  },
  // Swedish (2026-12-21: nivå G to I)
  sv: {
    theme: 'Vik varje blad: först den övre halvan bakåt, sedan den vänstra halvan bakåt. Lägg blad 2 inuti blad 1 och häfta eller limma i ryggen. Benämn bilderna tillsammans. Läs sedan sida för sida.',
    color: 'Vik varje blad: först den övre halvan bakåt, sedan den vänstra halvan bakåt. Lägg blad 2 inuti blad 1 och häfta eller limma i ryggen. Benämn bilderna, läs varje sida och måla.',
    sheet2: '{T}: blad 2 (läggs inuti blad 1)',
    words: '{T}: orden i boken',
  },
  // Norwegian bokmål (2026-12-21: nivå G to I)
  no: {
    theme: 'Brett hvert ark: først den øverste halvdelen bakover, så den venstre halvdelen bakover. Legg ark 2 inni ark 1; en stift eller litt lim i ryggen holder arkene sammen. Si sammen hva bildene viser. Les så side for side.',
    color: 'Brett hvert ark: først den øverste halvdelen bakover, så den venstre halvdelen bakover. Legg ark 2 inni ark 1; en stift eller litt lim i ryggen holder arkene sammen. Si sammen hva bildene viser, les hver side og fargelegg.',
    sheet2: '{T}: ark 2 (legges inni ark 1)',
    words: '{T}: ordene i boka',
  },
  // French (2026-12-21: niveaux G to I)
  fr: {
    theme: 'Plie chaque feuille : d’abord la moitié du haut vers l’arrière, puis la moitié gauche vers l’arrière. Glisse la feuille 2 dans la feuille 1 et agrafe au milieu. Nommez les images ensemble. Puis lis le livre page par page.',
    color: 'Plie chaque feuille : d’abord la moitié du haut vers l’arrière, puis la moitié gauche vers l’arrière. Glisse la feuille 2 dans la feuille 1 et agrafe au milieu. Nommez les images, lis chaque page et colorie.',
    sheet2: '{T} : feuille\u00a02 (à glisser dans la feuille\u00a01)',
    words: '{T} : les mots du livre',
  },
  // Dutch (2026-12-21: niveau G to I)
  nl: {
    theme: 'Vouw elk blad: eerst de bovenste helft naar achteren, dan de linkerhelft naar achteren. Leg blad 2 in blad 1; een nietje of een beetje lijm in de vouw houdt de bladen bij elkaar. Benoem samen de plaatjes. Lees dan bladzijde voor bladzijde.',
    color: 'Vouw elk blad: eerst de bovenste helft naar achteren, dan de linkerhelft naar achteren. Leg blad 2 in blad 1; een nietje of een beetje lijm in de vouw houdt de bladen bij elkaar. Benoem de plaatjes, lees elke bladzijde en kleur.',
    sheet2: '{T}: blad 2 (komt in blad 1)',
    words: '{T}: de woorden van het boekje',
  },
  // Finnish (2026-12-24: tasot G to I)
  fi: {
    theme: 'Taita kumpikin arkki: ensin yläpuolisko taakse, sitten vasen puolisko taakse. Pujota arkki 2 arkin 1 sisään ja niittaa tai liimaa selästä. Nimetkää kuvat yhdessä. Lue sitten sivu kerrallaan.',
    color: 'Taita kumpikin arkki: ensin yläpuolisko taakse, sitten vasen puolisko taakse. Pujota arkki 2 arkin 1 sisään ja niittaa tai liimaa selästä. Nimetkää kuvat, lue jokainen sivu ja väritä.',
    sheet2: '{T}: arkki 2 (tulee arkin 1 sisään)',
    words: '{T}: kirjan sanat',
  },
  // Danish (2026-12-28: niveau G to I)
  da: {
    theme: 'Fold hvert ark: først den øverste halvdel bagud, så den venstre halvdel bagud. Læg ark 2 ind i ark 1, og hæft eller lim i ryggen. Sæt ord på billederne sammen. Læs så side for side.',
    color: 'Fold hvert ark: først den øverste halvdel bagud, så den venstre halvdel bagud. Læg ark 2 ind i ark 1, og hæft eller lim i ryggen. Sæt ord på billederne sammen, læs hver side, og farvelæg.',
    sheet2: '{T}: ark 2 (lægges ind i ark 1)',
    words: '{T}: ordene i bogen',
  },
  // Italian (2026-12-28: livelli G to I)
  it: {
    theme: 'Piega ogni foglio: prima all’indietro la metà superiore, poi all’indietro la metà sinistra. Metti il foglio 2 dentro il foglio 1 e uniscili sul dorso con un punto metallico o un po’ di colla. Dite insieme che cosa c’è nelle figure. Poi leggi una pagina alla volta.',
    color: 'Piega ogni foglio: prima all’indietro la metà superiore, poi all’indietro la metà sinistra. Metti il foglio 2 dentro il foglio 1 e uniscili sul dorso con un punto metallico o un po’ di colla. Dite insieme che cosa c’è nelle figure, leggi ogni pagina e colora.',
    sheet2: '{T}: foglio 2 (va dentro il foglio 1)',
    words: '{T}: le parole del libretto',
  },
  // Mexican Spanish (2026-12-28: niveles G to I)
  es: {
    theme: 'Dobla cada hoja: primero hacia atrás la mitad de arriba y luego hacia atrás la mitad izquierda. Mete la hoja 2 dentro de la hoja 1 y únelas por el lomo con una grapa o un poco de pegamento. Digan juntos qué hay en las ilustraciones. Luego lee página por página.',
    color: 'Dobla cada hoja: primero hacia atrás la mitad de arriba y luego hacia atrás la mitad izquierda. Mete la hoja 2 dentro de la hoja 1 y únelas por el lomo con una grapa o un poco de pegamento. Digan juntos qué hay en los dibujos, lee cada página y colorea.',
    sheet2: '{T}: hoja 2 (va dentro de la hoja 1)',
    words: '{T}: las palabras del minilibro',
  },
  // Brazilian Portuguese (2026-12-28: níveis G to I)
  pt: {
    theme: 'Dobre cada folha: primeiro a metade de cima para trás, depois a metade da esquerda para trás. Ponha a folha 2 dentro da folha 1 e prenda as duas na dobra com um grampo ou um pouco de cola. Digam juntos o que há nas figuras. Depois leia página por página.',
    color: 'Dobre cada folha: primeiro a metade de cima para trás, depois a metade da esquerda para trás. Ponha a folha 2 dentro da folha 1 e prenda as duas na dobra com um grampo ou um pouco de cola. Digam juntos o que há nas figuras, leia cada página e pinte.',
    sheet2: '{T}: folha 2 (vai dentro da folha 1)',
    words: '{T}: as palavras do livrinho',
  },
};
/* Levels F to I (2026-12-23, six languages): the finger under every word belongs to the first levels (A to E); a child at Level F
   reads in phrases. `mini` = the line of the one-sheet book (Level F; the booklets of G to I have theirs above), `screen` =
   the line of the screen version of F to I. A language without an entry keeps the type's own lines. */
const NO_FINGER_FROM = 'F';
const NO_FINGER = {
  en: { mini: 'Fold the top half back, then fold the left half back to make a little book. Name the pictures. Then read each page.', screen: 'Look at the picture. Then read the page. Tap Next.' },
  de: { mini: 'Falte die obere Hälfte nach hinten, dann die linke Hälfte nach hinten: So entsteht ein kleines Heft. Benennt zuerst zusammen die Bilder. Lies dann Seite für Seite.', screen: 'Benennt zuerst zusammen das Bild. Lies dann die Seite. Tippe danach auf Weiter.' },
  sv: { mini: 'Vik den övre halvan bakåt och sedan den vänstra halvan bakåt, så blir det en liten bok. Benämn bilderna tillsammans först. Läs sedan sida för sida.', screen: 'Säg först tillsammans vad bilden visar. Läs sedan sidan. Tryck på Nästa.' },
  no: { mini: 'Brett den øverste halvdelen bakover, så den venstre. Da får du en liten bok. Si sammen hva bildene viser. Les så side for side.', screen: 'Si først sammen hva bildet viser. Les så siden. Trykk på Neste.' },
  fr: { mini: 'Plie la moitié du haut vers l’arrière, puis la moitié gauche vers l’arrière : voilà un petit livre. Nommez d’abord les images ensemble. Puis lis le livre page par page.', screen: 'Nommez d’abord l’image ensemble. Lis ensuite la page. Puis touche Suivant.' },
  nl: { mini: 'Vouw eerst de bovenste helft naar achteren, dan de linkerhelft. Zo krijg je een klein boekje. Benoem samen de plaatjes. Lees dan bladzijde voor bladzijde.', screen: 'Benoem eerst samen het plaatje. Lees dan de bladzijde. Tik daarna op Volgende.' },
  fi: { mini: 'Taita ensin yläpuolisko taakse ja sitten vasen puolisko taakse, niin saat pienen kirjan. Nimetkää kuvat yhdessä. Lue sitten sivu kerrallaan.', screen: 'Nimetkää kuva ensin yhdessä. Lue sitten sivu. Paina Seuraava.' },
  da: { mini: 'Fold den øverste halvdel bagud og så den venstre halvdel bagud. Så har du en lille bog. Sæt ord på billederne sammen. Læs så side for side.', screen: 'Sæt først ord på billedet sammen. Læs så siden. Tryk på Næste.' },
  it: { mini: 'Piega all’indietro la metà superiore, poi la metà sinistra: ecco un libretto. Dite insieme che cosa c’è nelle figure. Poi leggi una pagina alla volta.', screen: 'Dite insieme che cosa c’è nella figura. Poi leggi la pagina. Tocca Avanti.' },
  es: { mini: 'Dobla hacia atrás la mitad de arriba y luego la mitad izquierda: ¡ya tienes un minilibro! Digan juntos qué hay en cada ilustración. Luego lee página por página.', screen: 'Digan juntos qué hay en la ilustración. Luego lee la página. Toca Siguiente.' },
  pt: { mini: 'Dobre para trás a metade de cima e depois a metade da esquerda: pronto, um livrinho! Digam juntos o que há em cada figura. Depois leia página por página.', screen: 'Digam juntos o que há na figura. Depois leia a página. Toque em Avançar.' },
};
const noFinger = (loc, b, cfg) => (cfg.mode === 'theme' && !cfg.bw && b.level >= NO_FINGER_FROM && NO_FINGER[loc]) || null;
const bookletUi = (loc) => {
  const u = BOOKLET_UI[loc];
  if (!u) throw new Error(`reader-book: no booklet strings for "${loc}" — a language gets them with its first booklet`);
  return u;
};
const screenUi = (loc) => {
  const u = SCREEN_UI[loc];
  if (!u) throw new Error(`reader-book: no screen strings for "${loc}" — a language gets them with its books`);
  return u;
};

function makeReaderBook(cfg) {
  // the version to colour exists only for a book whose EVERY picture has its line-art twin (the same drawing)
  const mine = (loc) => booksOf(loc).filter((b) => (cfg.mode === 'talk' ? true : b.series === cfg.mode && (!cfg.bw || [b.cover, ...b.pics].every(twin))));
  return {
    id: cfg.id, slug: cfg.slug, gradeBand: cfg.gradeBand || 'K', ageRangeByLocale: cfg.ageRangeByLocale,
    assetClass: 'icon-placement',
    exerciseType: 'readers',
    themeAxis: { applicable: false },
    unitAxis: {
      applicable: true,
      units: (loc) => mine(loc).map((b) => b.id),
      exemplar: (loc) => (mine(loc)[0] || {}).id,
      tokens: (unit, loc) => { const b = booksOf(loc).find((x) => x.id === unit); const t = b ? b.title : unit; return { U: t, L: t, UNIT: t }; },
    },
    difficulty: { 1: {}, 2: {}, 3: {} },
    i18n: cfg.i18n,
    levelSetWords(m) { return [m.book]; },
    // the grade of one book (2026-12-13, US review): the first grade its set (scope `grades`) or level (LEVELS `grades`)
    // names, K, G1, G2, G3; a set or level that names none (the pilot's, every German and Swedish one) keeps the type's band
    gradeBandOfUnit(unit, locale) {
      const loc = (locale || 'en').slice(0, 2);
      const b = booksOf(loc).find((x) => x.id === unit);
      if (!b) return null;
      const scopeFile = path.join(READERS, 'scope.' + loc + '.js');
      const group = b.series === 'first'
        ? (fs.existsSync(scopeFile) ? require(scopeFile).stages : []).find((s) => s.n === b.stage)
        : (gateOf(loc).LEVELS || {})[b.level];
      const g = group && Array.isArray(group.grades) ? group.grades[0] : null;
      return g == null ? null : ['K', 'G1', 'G2', 'G3'][g] || null;
    },
    // the page title names a BOOK, not a worksheet (emit/deck-html.js)
    noWorksheetWord: true,
    // a booklet (2026-12-13) prints its own instruction (fold each sheet, put sheet 2 inside sheet 1); a mini-book keeps the type's
    ...(cfg.mode === 'theme' ? { copyInstruction: true } : {}),
    // the screen version: the two books a child reads (not the version to colour, not the companion page)
    ...(cfg.mode !== 'talk' && !cfg.bw ? { interactive: { kind: 'page-turn', instructionKey: cfg.mode === 'first' ? 'readFirst' : 'readTheme', ui: screenUi } } : {}),
    // (no 2026-12-23) seoNameFrom: { stage, text }: from that steg on the book has another name ("lydrett" is true to steg 8 only)
    seoName: (title, loc) => {
      const own = cfg.i18n[loc] || cfg.i18n.en, late = own.seoNameFrom, b = late && booksOf(loc).find((x) => x.series === 'first' && x.title === title);
      const text = (b && b.stage >= late.stage ? late.text.replace('{N}', b.stage) : own.seoName) || '{T}';
      // a title with its own end mark takes no colon after it: "Hvilket tre er jeg? Småbok med bilder", not "jeg?: småbok" (2026-12-23)
      return (/[?!…]$/.test(title) ? text.replace(/^\{T\}: (.)/, (m, c) => '{T} ' + c.toUpperCase()) : text).replace('{T}', title);
    },

    // (fi 2026-12-24, native review) a language with `desc` writes its own search description: the book, the grade in its case
    // ("1. luokalle"), what the child does with the page; every other language keeps the composed one (emit/deck-html.js)
    bookDescription: (unit, loc, grade) => {
      const own = cfg.i18n[loc], b = own && own.desc && booksOf(loc).find((x) => x.id === unit); if (!b) return null;
      const text = own.descFrom && b.series === 'first' && b.stage >= own.seoNameFrom.stage ? own.descFrom : own.descBooklet && b.pages.length === 7 ? own.descBooklet : own.desc;
      // (2026-12-30, it-rdr-2b) a search description is at most 170 characters: a long title goes without the last words about the PDF
      const withTail = (t, tail) => ((t + tail).length > 170 ? t : t + tail);
      // (da 2026-12-28) "til børnehaveklassen", "til 1. klasse"
      if (loc === 'da') return withTail(sheetTitle(text, b.title).replace('{G}', String(grade).replace(/^Børnehaveklasse$/, 'børnehaveklassen')).replace('{N}', b.stage).replace('{Q}', { 2: 'to', 3: 'tre', 4: 'fire' }[b.talk.length]), ' PDF til print.');
      // (it 2026-12-28) "per la classe prima"
      if (loc === 'it') return withTail(sheetTitle(text, b.title).replace('{G}', 'la ' + ({ 'Prima elementare': 'classe prima', 'Seconda elementare': 'classe seconda', 'Terza elementare': 'classe terza' }[grade] || grade)).replace('{N}', b.stage).replace('{Q}', { 2: 'due', 3: 'tre', 4: 'quattro' }[b.talk.length]), ' PDF da stampare.');
      // (es 2026-12-28) "para primer grado" (the title says "1.º de primaria")
      if (loc === 'es') return withTail(sheetTitle(text, b.title).replace('{G}', { '1.º de primaria': 'primer grado', '2.º de primaria': 'segundo grado', '3.º de primaria': 'tercer grado' }[grade] || grade).replace('{N}', b.stage).replace('{Q}', { 2: 'dos', 3: 'tres', 4: 'cuatro' }[b.talk.length]), ' PDF para imprimir.');
      // (pt 2026-12-28) "para o 1º ano"
      if (loc === 'pt') return withTail(sheetTitle(text, b.title).replace('{G}', 'o ' + String(grade).toLowerCase().replace(/ do ensino fundamental$/, '')).replace('{N}', b.stage).replace('{Q}', { 2: 'duas', 3: 'três', 4: 'quatro' }[b.talk.length]), ' PDF para imprimir.');
      const t = sheetTitle(text, b.title).replace('{G}', String(grade).replace(/luokka$/, 'luokalle')).replace('{N}', b.stage).replace('{Q}', { 2: 'kaksi', 3: 'kolme', 4: 'neljä' }[b.talk.length]);
      return t + ' Tulostettava PDF.';   // never "free": a download needs an account (2026-12-23)
    },

    build({ locale, unit }, ctx) {
      const loc = (locale || 'en').slice(0, 2);
      const books = mine(loc);
      if (!books.length) throw new Error(`${cfg.id}: no ${cfg.mode === 'talk' ? '' : cfg.mode + ' '}reader in "${loc}" — refused (every language gets its own books)`);
      const b = unit ? books.find((x) => x.id === unit) : books[0];
      if (!b) throw new Error(`${cfg.id}: no book "${unit}" in "${loc}"`);
      const gate = gateOf(loc); const lex = lexOf(loc);
      const mute = gate.mute ? gate.mute(b, lex) : null; const grey = greyed(mute, '#767676'); const greyTeal = greyed(mute, '#5F9489');   // the silent letters (French)
      const problems = gate.checkBook(b, lex);
      if (problems.length) throw new Error(`${cfg.id}: the book ${b.id} does not pass the gate — ${problems.join('; ')}`);
      const caps = capsOf(gate, b, loc), say = caps || ((s) => s); const maxLine = caps ? CAPS_LINE : MAX_LINE;   // (2026-12-28) capitals for the first books
      const syl0 = gate.syllables ? gate.syllables(b, lex) : NO_SYLLABLES; const syl = caps ? { text: (t) => caps(syl0.text(t)), chip: (w) => caps(syl0.chip(w)) } : syl0; const shown = b.pages.map(syl.text);   // the pages as they print
      for (const [i, t] of shown.entries()) for (const ln of linesOf(t)) if ([...ln].length > maxLine) throw new Error(`${cfg.id}: ${b.id} page ${i + 2}: the line "${ln}" holds ${[...ln].length} characters (${maxLine} at most: break it with " | ")`);
      const S = (k) => (cfg.i18n[loc] || cfg.i18n.en)[k] || cfg.i18n.en[k];
      // a booklet: a picture reader of seven pages (Levels G to I; the gate holds the count), two sheets (see the header)
      const booklet = b.pages.length === 7;
      const extra = (ctx && ctx.chromeExtra) || 0;
      const tag = b.series === 'first' ? S('stage').replace('{N}', b.stage).replace('{L}', gate.stageName(b.stage)) : S('level').replace('{N}', b.level);

      if (cfg.mode === 'talk') {
        const w = gate.wordsOf(b, lex);
        // Finnish (native review, 2026-12-25): a number is no word to read by syllables; it stands in a group of its own
        // with its reading in words. A name of several words (`newNames`: Vrouw Maria) is one chip. A lone letter keeps its capital.
        const numbers = loc === 'fi' && w.new ? w.new.filter((x) => /^\d+$/.test(x)) : [];
        if (loc === 'fi' && w.new) {
          w.new = w.new.filter((x) => !numbers.includes(x));
          for (const n of b.newNames || []) { const parts = n.split(' '); const at = w.new.indexOf(parts[0]); if (at >= 0 && parts.every((x) => w.new.includes(x))) { w.new = w.new.filter((x) => !parts.includes(x)); w.new.splice(at, 0, n); } }
        }
        // (a set that names its skill in words, below, shows four warm-up words: its words are long)
        const st = b.series === 'first' && gate.SCOPE ? gate.SCOPE.stages.find((s) => s.n === b.stage) : null;
        const wordy = !!(st && (st.endings || st.syllables || st.contractions || st.prefixes || st.suffixes));
        // Swedish (2026-12-21), the ljudenliga books after the first 60 (they name their own warm-up): "Hjärtord", the school term;
        // from steg 10 on the step is named in words, so "Nytt i steg 13" stands over it, not "Nya bokstäver"
        const svNew = loc === 'sv' && b.series === 'first' && !!b.warm; const svNamed = loc === 'sv' && b.series === 'first' && b.stage >= 10;
        const warm = gate.warmUp(b, lex).slice(0, wordy ? 4 : 6);
        // German from stage 15 and Lesestufe D on (G2a, 2026-12-14): longer words and more of them; the page prints its word
        // chips, its new sounds and its text a size smaller so it stays above the attribution band (every other book: as before)
        // Swedish (2026-12-21): nivå D on, and the ljudenliga books of åk 2 with more text than the first 60 have (142 characters)
        const dense = (loc === 'de' && (b.series === 'first' ? b.stage >= 15 : !['A', 'B', 'C'].includes(b.level))) ||
          (loc === 'sv' && (b.series === 'first' ? b.pages.join('').length > 150 : !['A', 'B', 'C'].includes(b.level))) ||
          // Dutch (2026-12-21): niveau D on, and the leesboekjes from stap 15 on (long words)
          (loc === 'nl' && (b.series === 'first' ? b.stage >= 15 : !['A', 'B', 'C'].includes(b.level))) ||
          // French (2026-12-21): niveau D on, and the decodable books with more text than 130 characters or of étape 15 on
          // Norwegian (2026-12-21): nivå D on, and the småbøker of steg 15 to 17
          (loc === 'no' && (b.series === 'first' ? b.stage >= 15 : !['A', 'B', 'C'].includes(b.level))) ||
          (loc === 'fr' && (b.series === 'first' ? b.stage >= 15 || b.pages.join('').length > 130 : !['A', 'B', 'C'].includes(b.level))) ||
          // Finnish (2026-12-24): taso D on, and the minikirjat of vaihe 11 on (long words, their chips printed in syllables)
          (loc === 'fi' && (b.series === 'first' ? b.stage >= 11 : !['A', 'B', 'C'].includes(b.level))) ||
          // Danish (2026-12-28): niveau D on, and the minibøger of trin 15 to 17
          (loc === 'da' && (b.series === 'first' ? b.stage >= 15 : !['A', 'B', 'C'].includes(b.level))) ||
          // Italian (2026-12-28): livello D on, and the libretti of tappa 14 on or with more than 130 characters (more words, their chips printed in syllables)
          (loc === 'it' && (b.series === 'first' ? b.stage >= 14 || b.pages.join('').length > 130 : !['A', 'B', 'C'].includes(b.level))) ||
          // Mexican Spanish (2026-12-28): the same as Italian
          (loc === 'es' && (b.series === 'first' ? b.stage >= 14 || b.pages.join('').length > 120 : !['A', 'B', 'C'].includes(b.level))) ||
          // Brazilian Portuguese (2026-12-28): the same, and etapas 8 and 9 (syllables of two lines beside whole words)
          (loc === 'pt' && (b.series === 'first' ? b.stage >= 14 || b.stage === 8 || b.stage === 9 || b.pages.join('').length > 120 : !['A', 'B', 'C'].includes(b.level)));
        const fiFirst = (loc === 'fi' || loc === 'it' || loc === 'es' || loc === 'pt') && b.series === 'first';   // Finnish names the letters AND the new kind of syllable, a line each; Italian (2026-12-28) the syllables of its new letters
        const kinds = b.series === 'first' ? [['decodable', S('wSound')], ['heart', svNew ? 'Hjärtord' : S('wHeart')]] : [['new', (w.new && w.new.length === 1 && (cfg.i18n[loc] || {}).wNew1) || S('wNew')], ['picture', S('wPicture')], ['sight', S('wSight')], ['decodable', S((cfg.i18n[loc] || {}).wRead ? 'wRead' : 'wSound')]];
        if (numbers.length) { w.number = numbers; if (!w.new.length) kinds.splice(0, 1, ['number', S(numbers.length === 1 ? 'wNumber1' : 'wNumber')]); }   // beside new words the numbers stand under them, in the same cell
        // French niveau F (three pages of five lines, some forty different words on one sheet): the smallest chips
        const tight = loc === 'fr' && b.level === 'F';
        const chip = (x, kind) => `<span style="display:inline-block;padding:${tight ? '0 7px' : dense ? '1px 9px' : '2px 11px'};margin:${tight ? '1px 2px' : dense ? '2px 3px' : '3px 4px'};border:2px solid ${GRID};border-radius:14px;font:800 ${tight ? 15 : dense ? 16 : 19}px ${BODY};color:${INK};background:#FFFFFF" data-lcs-word="${esc(x)}" data-lcs-kind="${kind}">${grey(syl.chip(x))}</span>`;
        const head = (t) => `<div style="font:700 18px ${DISPLAY};color:${TEAL};margin:0 0 3px">${esc(t)}</div>`;
        // a book with two sentences a page prints its text a size smaller here, so the page keeps room for the questions
        const long = Math.max(...b.pages.map((t) => gate.plain(t).length)) > 34;
        // a set that teaches an ending or two-syllable words names its skill in words, not letters ("endings -s and
        // -es"): that name prints smaller and may wrap, so the warm-up words keep their room (2026-12-13, E2)
        const lines = b.pages.map((t, i) => `<div style="display:flex;align-items:baseline;gap:14px;margin:6px 0"><span style="flex:0 0 26px;height:26px;border-radius:50%;background:${TEAL};color:#FFFFFF;font:700 15px ${DISPLAY};display:inline-flex;align-items:center;justify-content:center">${i + 2}</span>` +
          `<span style="font:800 ${dense ? 19 : long ? 21 : 25}px/1.25 ${BODY};color:${INK}" data-lcs-text="${i + 2}">${(loc === 'es' || loc === 'pt') && gate.usesRaya(b) ? gate.paragraphs(t).map((x) => grey(say(x))).join(' <br>') : grey(say(gate.plain(t)))}</span></div>`).join('');
        const boxes = `<span style="display:inline-flex;align-items:center;gap:8px;font:700 16px ${BODY};color:${INK}" data-lcs-read-boxes>${esc(S('readIt'))}${[1, 2, 3].map(() => `<span style="display:inline-block;width:22px;height:22px;border:2.5px solid ${TEAL};border-radius:6px;background:#FFFFFF"></span>`).join('')}</span>`;
        const first = b.series === 'first'
          ? `<div class="ws-card" style="padding:12px 22px;display:grid;grid-template-columns:auto 1fr;gap:4px 26px;align-items:center" data-lcs-warm>` +
            `<div>${head(svNamed ? 'Nytt i steg ' + b.stage : S('wNewSounds'))}<div style="${fiFirst ? `font:800 22px/1.2 ${BODY};max-width:210px` : wordy || svNamed ?`font:800 22px/1.15 ${BODY};max-width:190px` :`font:800 28px ${BODY};letter-spacing:0.1em`};color:${CORAL}" data-lcs-new-sounds>${gate.stageLines ? (dense && !fiFirst ?gate.stageLines(b.stage).reduce((a, x, i) => (i % 2 ? (a[a.length - 1] += '\u2003' + esc(x), a) : [...a, esc(x)]), []).join('<br>').replace(/-/g, '\u2011') : gate.stageLines(b.stage).map(esc).join("<br>")) : (wordy ? esc(gate.stageName(b.stage)).replace(/-/g, '\u2011') : esc(gate.stageName(b.stage)))}</div></div>` +
            `<div>${head(S('warm'))}<div>${warm.map((x) => chip(x, 'warm')).join('')}</div></div></div>` : '';
        const numberLine = (x) => `<div style="display:flex;align-items:baseline;gap:4px">${chip(x, 'number')}<span style="font:700 16px/1.25 ${BODY};color:${INK}" data-lcs-number-words>${esc(fiNumber(Number(x)))}</span></div>`;
        const present = kinds.filter(([k]) => w[k].length);
        const story = `<div class="ws-card" style="padding:12px 22px" data-lcs-story><div style="display:flex;justify-content:space-between;align-items:baseline">${head(say(b.title))}<span style="font:700 13px ${BODY};color:${SOFT}">${esc(tag)}</span></div>${lines}</div>`;
        const words = `<div class="ws-card" style="padding:12px 22px;${present.length > 2 ? 'display:grid;grid-template-columns:1fr 1fr;gap:4px 20px' : ''}" data-lcs-words>${present.map(([k, label]) => `<div style="margin:3px 0">${head(label)}<div>${k === 'number' ? w[k].map(numberLine).join('') : w[k].map((x) => chip(x, k)).join('')}</div>${k === 'new' && numbers.length ? `<div style="margin-top:8px">${head(S(numbers.length === 1 ? 'wNumber1' : 'wNumber'))}${numbers.map(numberLine).join('')}</div>` : ''}</div>`).join('')}</div>`;
        const talk = `<div class="ws-card" style="padding:12px 22px;flex:1" data-lcs-talk><div style="display:flex;justify-content:space-between;align-items:center">${head(S('talk'))}${boxes}</div>${b.talk.map((q, i) => `<div style="display:flex;gap:10px;margin:${long ? 5 : 8}px 0;font:700 ${long ? 17 : 18}px/1.25 ${BODY};color:${INK}"><span style="color:${CORAL}">${i + 1}.</span><span data-lcs-question>${esc(q)}</span></div>`).join('')}</div>`;
        const note = `<div style="font:600 ${b.note.length > 190 ? 12.5 : 13.5}px/1.3 ${BODY};color:${SOFT};padding:0 6px" data-lcs-teacher-note><b>${esc(S('teacher'))}</b> ${esc(b.note)}</div>`;
        const meta = { book: b.id, series: b.series, stage: b.stage || null, level: b.level || null };
        // a booklet (seven pages of text): the story, the questions and the teacher's line on the page, the words of the
        // book on a second page (2026-12-13)
        if (booklet) {
          const body = `<div style="flex:1;display:flex;flex-direction:column;gap:${long ? 7 : 10}px;width:660px;margin:0 auto" data-ws-content data-lcs-reader-talk="${esc(b.id)}" data-lcs-pages="${b.pages.length}">` + first + story + talk + note + '</div>';
          const second = `<div style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:10px;width:660px;margin:0 auto" data-lcs-reader-words="${esc(b.id)}">${words}</div>`;
          return { bodyHtml: body, extraPages: [{ title: sheetTitle(bookletUi(loc).words, b.title), bodyHtml: second }], meta };
        }
        const body = `<div style="flex:1;display:flex;flex-direction:column;gap:${long ? 7 : 10}px;width:660px;margin:0 auto" data-ws-content data-lcs-reader-talk="${esc(b.id)}">` +
          first + story + words + talk + note + '</div>';
        return { bodyHtml: body, meta };
      }

      // the SCREEN render (render-instance, kind 'page-turn'): one large upright cover, the picture the page shows before
      // its script runs, and the whole book as data on the root (texts as printed, pictures as library files); the
      // runtime draws the pages from that data. Same book, same meta as the paper version (render-instance asserts it).
      if (ctx && ctx.interactive) {
        const coverPic = cfg.mode === 'theme' ? pictureOf(b.cover, false, cfg.id) : null;
        const pics = cfg.mode === 'theme' ? b.pics.map((p) => pictureOf(p, false, cfg.id)) : [];
        // German picture readers from Lesestufe D on (G2a): a page of four lines shows its picture smaller on the screen, so
        // the lines stay in the square card on a phone (gate-screen S4 at 320-412 px); every other page as before
        // (Swedish nivå D on the same, 2026-12-21)
        const screenSmall = (t) => (loc === 'de' || loc === 'sv' || loc === 'nl' || loc === 'fr' || loc === 'fi' || loc === 'da' || loc === 'it' || loc === 'es' || loc === 'pt') && b.series === 'theme' && !['A', 'B', 'C'].includes(b.level) && linesOf(t).length >= 4;
        // Dutch books before the capitals are taught print their cover in small letters (coverLines): the screen cover too
        const screenTitle = loc === 'nl' && b.coverLines ? gate.plain(b.coverLines) : say(b.title);
        const book = {
          id: b.id, title: screenTitle, tag, series: b.series, ...(mute ? { mute } : {}),
          cover: coverPic ? uriOf(coverPic) : null,
          pages: shown.map((t, i) => ({ lines: linesOf(t), pic: pics[i] ? uriOf(pics[i]) : null, word: pics[i] ? b.pics[i].words[0] : null, scale: pics[i] ? (b.pics[i].scale || 1) * (screenSmall(t) ? 0.7 : 1) : 1 })),
        };
        const coverHtml = `<div style="box-sizing:border-box;width:560px;height:560px;margin:0 auto;border:2px solid #E6DCCB;border-radius:22px;background:#FFFFFF;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;padding:30px" data-lcs-screen-cover>` +
          `<div style="font:700 ${[...b.title].length > 14 ? 46 : 56}px/1.1 ${DISPLAY};color:${TEAL};text-align:center">${greyTeal(screenTitle)}</div>` +
          (coverPic ? img(coverPic, 260) : `<div style="font:800 30px ${BODY};color:${CORAL};letter-spacing:0.08em">${esc(gate.stageName(b.stage))}</div>`) +
          `<div style="font:700 18px ${BODY};color:${SOFT}">${esc(tag)}</div></div>`;
        const body = `<div style="flex:1;display:flex;align-items:center;justify-content:center" data-ws-content data-lcs-screen-book="${esc(JSON.stringify(book))}">${coverHtml}</div>`;
        return { bodyHtml: body, ...(noFinger(loc, b, cfg) ? { strings: { screenInstruction: noFinger(loc, b, cfg).screen } } : {}), meta: { book: b.id, series: b.series, stage: b.stage || null, level: b.level || null, ...(cfg.mode === 'theme' ? { pictures: [coverPic, ...pics].map((p) => p.theme + '/' + p.noun) } : { pictures: [] }), texts: shown } };
      }

      const pw = 330, ph = Math.floor((706 - extra) / 2);
      const pageNo = (k) => `<span style="position:absolute;right:10px;bottom:6px;font:700 16px ${DISPLAY};color:${SOFT}" data-lcs-page-no="${k}">${k}</span>`;
      const panel = (inner, k, flip) => `<div style="position:relative;box-sizing:border-box;width:${pw}px;height:${ph}px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:12px 12px 22px;${flip ? 'transform:rotate(180deg);' : ''}" data-lcs-booklet-page="${k}"${flip ? ' data-lcs-upside-down="1"' : ''}>${inner}${pageNo(k)}</div>`;
      // the type size follows the longest line the book sets: a line never wraps by itself
      const sizeOf = (t) => { const longest = Math.max(...linesOf(t).map((l) => [...l].length)); return Math.max(22, Math.min(30, Math.floor(296 / (longest * (caps ? CAPS_EM : 0.6))))); };
      const textH = (t) => Math.ceil(linesOf(t).length * sizeOf(t) * 1.3);
      const sentence = (t, k) => `<div style="font:800 ${sizeOf(t)}px/1.3 ${BODY};color:${INK};text-align:center;word-spacing:0.12em" data-lcs-text="${k}" data-lcs-lines="${linesOf(t).length}">${linesOf(t).map((l) => `<span style="display:block;white-space:nowrap" data-lcs-line>${grey(l)}</span>`).join('')}</div>`;
      const titleHtml = `<div style="font:700 ${[...b.title].length > 14 ? 30 : 36}px/1.1 ${DISPLAY};color:${TEAL};text-align:center" data-lcs-cover-name>${b.coverLines ? linesOf(b.coverLines).map((x) => greyTeal(say(x))).join('<br>') : greyTeal(say(b.title))}</div>`;
      const tagHtml = `<span style="position:absolute;left:10px;bottom:7px;font:700 12.5px ${BODY};color:${SOFT}" data-lcs-book-tag>${esc(tag)}</span>`;
      let pages; let pictures = [];
      if (cfg.mode === 'first') {
        const frame = (k, t) => `<div style="width:${pw - 56}px;height:${ph - 62 - textH(t)}px;border:2.5px dashed ${GRID};border-radius:16px;background:#FFFFFF" data-lcs-draw-frame="${k}"></div>`;
        const by = `<div style="display:flex;align-items:flex-end;gap:8px;font:700 17px ${BODY};color:${INK}" data-lcs-by><span>${esc(S('by'))}</span><span style="display:inline-block;width:150px;border-bottom:2px solid ${SOFT}"></span></div>`;
        pages = { 1: titleHtml + `<div style="width:${pw - 110}px;height:${ph - 210}px;border:2.5px dashed ${GRID};border-radius:16px;background:#FFFFFF" data-lcs-draw-frame="1"></div>` + by + tagHtml };
        shown.forEach((t, i) => { pages[i + 2] = frame(i + 2, t) + sentence(t, i + 2); });
      } else {
        const cover = pictureOf(b.cover, cfg.bw, cfg.id);
        const pics = b.pics.map((p) => pictureOf(p, cfg.bw, cfg.id));
        pictures = [cover, ...pics].map((p) => p.theme + '/' + p.noun);
        pages = { 1: titleHtml + img(cover, Math.min(170, ph - 150)) + tagHtml };
        // a picture is 205 px unless the book scales it (the little mouse, the very big whale); never past its page
        shown.forEach((t, i) => { const room = Math.min(ph - 62 - textH(t), pw - 40); pages[i + 2] = img(pics[i], Math.round(Math.min(room, 205 * (b.pics[i].scale || 1))), b.pics[i].words[0]) + sentence(t, i + 2); });
      }
      // one folded sheet: its four panels (page number, upside down) top left, top right, bottom left, bottom right
      const sheetOf = (order, no) => `<div style="position:relative;display:grid;grid-template-columns:${pw}px ${pw}px;grid-template-rows:${ph}px ${ph}px;border:2px solid #E6DCCB;background:#FFFFFF" data-lcs-booklet${no ? ` data-lcs-sheet="${no}"` : ''} data-lcs-reader="${esc(b.id)}" data-lcs-texts="${esc(JSON.stringify(shown.map((t) => linesOf(t).join(''))))}">` +
        order.map(([k, flip]) => panel(pages[k], k, flip)).join('') +
        `<div style="position:absolute;left:0;right:0;top:${ph - 1}px;border-top:2px dashed ${SOFT}" data-lcs-fold="1"></div>` +
        `<div style="position:absolute;top:0;bottom:0;left:${pw - 1}px;border-left:2px dashed ${SOFT}" data-lcs-fold="2"></div></div>`;
      const meta = { book: b.id, series: b.series, stage: b.stage || null, level: b.level || null, pictures, texts: shown };
      if (booklet) {
        // sheet 1 (outside): 7u 2u / 8 1; sheet 2 (inside, the PDF's second page): 5u 4u / 6 3 — see the header
        const U = bookletUi(loc);
        const body = `<div style="flex:1;display:flex;align-items:center;justify-content:center" data-ws-content data-lcs-pictures="${pictures.length}">${sheetOf([[7, true], [2, true], [8, false], [1, false]], 1)}</div>`;
        const second = `<div style="flex:1;display:flex;align-items:center;justify-content:center" data-lcs-sheet-two>${sheetOf([[5, true], [4, true], [6, false], [3, false]], 2)}</div>`;
        return { bodyHtml: body, extraPages: [{ title: sheetTitle(U.sheet2, b.title), bodyHtml: second }], strings: { instruction: cfg.bw ? U.color : U.theme }, meta };
      }
      const sheet = sheetOf([[3, true], [2, true], [4, false], [1, false]], 0);
      const body = `<div style="flex:1;display:flex;align-items:center;justify-content:center" data-ws-content data-lcs-pictures="${pictures.length}">${sheet}</div>`;
      return { bodyHtml: body, ...(noFinger(loc, b, cfg) ? { strings: { instruction: noFinger(loc, b, cfg).mini } } : {}), meta };
    },

    async verify(page) {
      return page.evaluate((mode) => {
        const fails = [];
        if (mode === 'talk') {
          const root = document.querySelector('[data-lcs-reader-talk]');
          if (!root) return ['no companion page'];
          const nText = Number(root.dataset.lcsPages || 3);   // a booklet says it has seven
          if (document.querySelectorAll('[data-lcs-text]').length !== nText) fails.push('the text has not ' + nText + ' lines');
          const q = document.querySelectorAll('[data-lcs-question]').length; if (q < 2 || q > 3) fails.push(q + ' questions');
          if (!document.querySelectorAll('[data-lcs-word]').length) fails.push('no word list');
          if (!document.querySelector('[data-lcs-teacher-note]')) fails.push('no teacher line');
          if (!document.querySelector('[data-lcs-read-boxes]')) fails.push('no boxes to tick for each reading');
          const warm = [...document.querySelectorAll('[data-lcs-kind="warm"]')].map((x) => x.textContent);
          const inBook = new Set([...document.querySelectorAll('[data-lcs-word]:not([data-lcs-kind="warm"])')].map((x) => x.textContent.toLowerCase()));
          if (document.querySelector('[data-lcs-warm]') && (warm.length < 4 || warm.some((x) => inBook.has(x.toLowerCase())))) fails.push('the warm-up words: ' + warm.length + ' words, or one of them stands in the book');
          const R = document.querySelector('[data-ws-content]').getBoundingClientRect();
          root.querySelectorAll('[data-lcs-text],[data-lcs-question],[data-lcs-word],[data-lcs-teacher-note],[data-lcs-read-boxes]').forEach((x) => { const r = x.getBoundingClientRect(); if (r.left < R.left - 1 || r.right > R.right + 1 || r.bottom > R.bottom + 1) fails.push('text leaves the page: ' + x.textContent.slice(0, 30)); });
          return fails;
        }
        // a mini-book is one sheet; a booklet two, each folded as the mini-book, sheet 2 inside sheet 1 (see the header)
        const sheets = [...document.querySelectorAll('[data-lcs-booklet]')];
        const want = sheets.length === 2 ? ['7u,2u,8,1', '5u,4u,6,3'] : ['3u,2u,4,1'];
        if (sheets.length !== want.length) fails.push(sheets.length + ' sheets');
        sheets.forEach((s, i) => {
          const pages = [...s.querySelectorAll('[data-lcs-booklet-page]')].map((p) => p.dataset.lcsBookletPage + (p.dataset.lcsUpsideDown ? 'u' : ''));
          if (pages.join() !== want[i]) fails.push('the book is not laid out to fold: ' + pages.join());
          if (s.querySelectorAll('[data-lcs-fold]').length !== 2) fails.push('the two fold lines are missing');
        });
        if (sheets.length === 2 && !sheets[1].closest('[data-lcs-extra-page]')) fails.push('sheet 2 is not a page of its own');
        const texts = JSON.parse(document.querySelector('[data-lcs-booklet]').dataset.lcsTexts);
        document.querySelectorAll('[data-lcs-booklet-page]').forEach((p) => {
          const R0 = p.getBoundingClientRect(); const k = p.dataset.lcsBookletPage;
          p.querySelectorAll('img,[data-lcs-line],[data-lcs-cover-name],[data-lcs-draw-frame],[data-lcs-by],[data-lcs-book-tag]').forEach((x) => { const r = x.getBoundingClientRect(); if (r.left < R0.left + 3 || r.right > R0.right - 3 || r.top < R0.top + 3 || r.bottom > R0.bottom - 3) fails.push('page ' + k + ': something leaves the page (' + (x.textContent || x.tagName).slice(0, 24) + ')'); });
          if (k !== '1') {
            const t = p.querySelector('[data-lcs-text]'); if (!t) { fails.push('page ' + k + ' has no text'); return; }
            // (the French page shell ties "est-il" with an invisible word joiner, U+2060)
            if (t.textContent.replace(/\u2060/g, '') !== texts[Number(k) - 2]) fails.push('page ' + k + ' prints another text than the book');
            if (parseFloat(getComputedStyle(t).fontSize) < 22) fails.push('page ' + k + ': the type is smaller than 22 px');
            const lines = [...t.querySelectorAll('[data-lcs-line]')];
            if (lines.length > 1 && lines[lines.length - 1].textContent.trim().split(' ').length < 2) fails.push('page ' + k + ': the last line holds one word alone');
            const has = mode === 'first' ? p.querySelector('[data-lcs-draw-frame]') : p.querySelector('img');
            if (!has) fails.push('page ' + k + (mode === 'first' ? ' has no frame to draw in' : ' has no picture'));
            if (mode === 'first' && p.querySelector('img')) fails.push('page ' + k + ': a decodable page carries a picture');
            if (mode === 'first' && has && has.getBoundingClientRect().height < 110) fails.push('page ' + k + ': the frame to draw in is lower than 110 px');
          }
        });
        const imgs = [...document.querySelectorAll('[data-lcs-booklet] img')];
        if (mode !== 'first' && imgs.length !== texts.length + 1) fails.push(imgs.length + ' pictures (a cover and ' + texts.length + ' pages)');
        if (imgs.some((i) => !i.complete || !i.naturalWidth)) fails.push('a picture did not load');
        return fails;
      }, cfg.mode);
    },
  };
}
module.exports = { makeReaderBook };
