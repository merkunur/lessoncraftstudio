#!/usr/bin/env node
/**
 * verify-f-de-3a.js — the gate of Batch DE-3a (Daily Teaching System Stage F, 2026-12-07): the seventeen German
 * Klasse-3 Deutsch pages G3-653 … G3-669 (-ung/-heit/-keit, Präteritum, unregelmäßige Verben, Perfekt, Steigerung,
 * Nomen für Gefühle, Umstellprobe, Prädikat, Subjekt, Komma bei Aufzählungen, Redezeichen, Begleitsatz, Wörterbuch,
 * Grundform, Fremdwörter, Fehlerdetektiv, ver-/vor-).
 *
 *   node qa/verify-f-de-3a.js [--seeds=400] [--quick] [--no-render] [--sweep=N] [--only=G3-653,...] [--no-poison]
 *
 * It never trusts the factory: it holds its OWN reading of the German the pages rest on (every noun of -ung/-heit/-keit,
 * the strong verbs and their Präteritum, Perfekt with haben or sein, every comparative, the subject of every sentence,
 * the Grundform of every word of the texts, the sound of every f/v word, the strategy of every spelling mistake) and
 * DERIVES the rest by rule (the weak verb forms, als or wie, Begleitsatz A or B, the commas of a list, the order of the
 * dictionary), then judges the bank and every built page against it.
 *   1  registry  17 types; l3Mode; onlyLocales ['de'], another locale refuses; German and English title (at most 70
 *                characters; a print title is the title with only invisible joiners added) and an instruction per level in
 *                both; levelSetWords names the tasks and differs between copies
 *   2  bank      the gate's own reading of every fact the closed items rest on; every picture a colour library picture
 *   3  pages     SEEDS seeds a level of every type: every item's key is the gate's own answer; one right option an item;
 *                no picture twice; nothing in no page font; the levels build different pages; enough distinct pages
 *   4  tells     pooled over the seeds: what each place holds, where the right option stands, how the answers split
 *   5  render    every type x level x 2 copies through the print pipeline (lints + the type's verify), then the layout
 *                sweep: every DISTINCT page of seeds 1..SWEEP swapped into the page and judged
 *   6  poisons   every check above spoiled once, each must fail with its own message; each against a clean control
 *
 * By design (not tells; each is the content the page teaches, recorded here so nobody mistakes it):
 *   - G3-660 Stufe 1: the Prädikat of a statement is always the second Satzglied (the rule the page asks for)
 *   - G3-662: the box left empty is always the one before «und» (the comma rule itself)
 *   - G3-655: the memory cards show both forms of every pair (it is a memory game; the writing consolidates the pairs)
 *   - G3-669 Stufe 3: the v-Merkwörter in the box are the reference for the f/v task (a word list to look things up in)
 *   - G3-665 Stufe 1-3: the dictionary page answers the search tasks (the child learns to read a dictionary page)
 */
'use strict';
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const WG = path.join(__dirname, '..');
const cheerio = require(require.resolve('cheerio', { paths: [WG] }));
const { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js'));
const { loadType } = require(path.join(WG, 'lib', 'load-types.js'));
const { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));
const resolve = require(path.join(WG, 'image-cache', 'resolve.js'));
const { PICTURE_REFUSALS } = require(path.join(WG, 'lib', 'picture-refusals.js'));
const B0 = require(path.join(WG, 'data', 'literacy', 'lit-de-3a.js'));

const args = process.argv.slice(2);
const opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const QUICK = args.includes('--quick');
const SEEDS = Number(opt('seeds', QUICK ? 60 : 400));
const SWEEP = Number(opt('sweep', QUICK ? 12 : SEEDS));
const NO_RENDER = args.includes('--no-render');
const NO_POISON = args.includes('--no-poison');
const ONLY = (opt('only', '') || '').split(',').filter(Boolean);
const MODE = { 'G3-653': 'nachsilben', 'G3-654': 'praeteritum', 'G3-655': 'unregelmaessig', 'G3-656': 'perfekt', 'G3-657': 'steigerung',
  'G3-658': 'gefuehle', 'G3-659': 'umstellprobe', 'G3-660': 'praedikat', 'G3-661': 'subjekt', 'G3-662': 'komma', 'G3-663': 'redevorn',
  'G3-664': 'begleitsatz', 'G3-665': 'woerterbuch', 'G3-666': 'grundform', 'G3-667': 'fremdwoerter', 'G3-668': 'fehlerdetektiv', 'G3-669': 'vervor' };
const IDS = Object.keys(MODE).filter((id) => !ONLY.length || ONLY.includes(id));

let pass = 0; const fails = [];
const ok = (c, msg) => { if (c) pass++; else fails.push(msg); };
const norm = (s) => String(s).replace(/[\s⁠]+/g, ' ').trim();
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
/** a whole word of s, Unicode-aware (\b is ASCII-only) */
const hasWord = (s, w) => new RegExp(`(?<!\\p{L})${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?!\\p{L})`, 'u').test(s);
/** every character a page prints is in the page fonts (Baloo 2 / Nunito: Latin, Latin Extended, general punctuation) */
const inFonts = (ch) => { const c = ch.codePointAt(0); return c <= 0x24f || (c >= 0x2000 && c <= 0x206f) || [0x2192, 0x20ac].includes(c); };
const words = (s) => s.split(/\s+/).filter(Boolean);
/** a subject of more than one: «wir», or «Sie» opening a sentence (a lower-case sie or ihr is an object or a possessive) */
const PLURAL_SUBJ = /(?<!\p{L})[Ww]ir(?!\p{L})|(?:^|[.!?] )Sie(?!\p{L})/u;
/** the girl «sie» stands for in each story that has one (the gate's own reading of the three stories) */
const OWN_SHE = { zoo: 'Mia', sportfest: 'Emma', ball: 'Mädchen' };
/** a child's hand: about 13.2 px a letter (Klasse 3, Lineatur 3); a write line holds its answer at this width */
const HAND = 13.2;

/* ================================================================ the gate's own reading of German */
/** G3-653: the noun of every word (the gate's own list) */
const OWN_NOUN = Object.fromEntries(('wohnen Wohnung,zeichnen Zeichnung,warnen Warnung,rechnen Rechnung,meinen Meinung,prüfen Prüfung,öffnen Öffnung,' +
  'ordnen Ordnung,landen Landung,heizen Heizung,üben Übung,lösen Lösung,wandern Wanderung,retten Rettung,einladen Einladung,überraschen Überraschung,' +
  'erzählen Erzählung,leiten Leitung,kreuzen Kreuzung,bestellen Bestellung,krank Krankheit,gesund Gesundheit,frei Freiheit,schön Schönheit,klug Klugheit,' +
  'frech Frechheit,wahr Wahrheit,faul Faulheit,gemein Gemeinheit,freundlich Freundlichkeit,ehrlich Ehrlichkeit,fröhlich Fröhlichkeit,pünktlich Pünktlichkeit,' +
  'höflich Höflichkeit,gemütlich Gemütlichkeit,möglich Möglichkeit,flüssig Flüssigkeit,schwierig Schwierigkeit,dankbar Dankbarkeit,einsam Einsamkeit,' +
  'sparsam Sparsamkeit').split(',').map((x) => x.split(' ')));
/** ... and the rule the page teaches (verb -> -ung; adjective on -lich/-ig/-bar/-sam -> -keit; other adjective -> -heit) */
const ruleSuffix = (w) => (/en$|ern$/.test(w) && !/^(gemein)$/.test(w) ? 'ung' : /(lich|ig|bar|sam)$/.test(w) ? 'keit' : 'heit');
/** G3-655: the strong verbs and their Präteritum (er/sie/es) */
const OWN_STRONG = Object.fromEntries(('gehen ging,sehen sah,kommen kam,laufen lief,schreiben schrieb,finden fand,essen aß,singen sang,trinken trank,fahren fuhr,' +
  'schlafen schlief,rufen rief,lesen las,geben gab,nehmen nahm,springen sprang,schwimmen schwamm,helfen half,fliegen flog,tragen trug,fallen fiel,bleiben blieb,' +
  'liegen lag,sitzen saß,rennen rannte').split(',').map((x) => x.split(' ')));
/** G3-656: Perfekt -> [helper, participle] */
const OWN_PERF = Object.fromEntries(('spielen haben gespielt,malen haben gemalt,bauen haben gebaut,backen haben gebacken,lesen haben gelesen,essen haben gegessen,' +
  'sehen haben gesehen,finden haben gefunden,helfen haben geholfen,schlafen haben geschlafen,singen haben gesungen,kaufen haben gekauft,trinken haben getrunken,' +
  'gehen sein gegangen,kommen sein gekommen,laufen sein gelaufen,springen sein gesprungen,wandern sein gewandert,rennen sein gerannt,reisen sein gereist,' +
  'fallen sein gefallen,fahren sein gefahren').split(',').map((x) => { const [v, a, p] = x.split(' '); return [v, [a, p]]; }));
/** the weak Präteritum (er) by rule: the stem + te */
const weakStem = (v) => v.replace(/e?n$/, '');
const pastOf = (v) => OWN_STRONG[v] || weakStem(v) + 'te';
/** G3-657: Grundstufe -> [Vergleichsstufe, Höchststufe without «am»] */
const OWN_STEIG = Object.fromEntries(('klein kleiner kleinsten,schnell schneller schnellsten,schön schöner schönsten,hell heller hellsten,weich weicher weichsten,' +
  'langsam langsamer langsamsten,lustig lustiger lustigsten,schwer schwerer schwersten,tief tiefer tiefsten,leise leiser leisesten,dünn dünner dünnsten,' +
  'dick dicker dicksten,mutig mutiger mutigsten,ruhig ruhiger ruhigsten,flach flacher flachsten,groß größer größten,lang länger längsten,kurz kürzer kürzesten,' +
  'alt älter ältesten,jung jünger jüngsten,warm wärmer wärmsten,kalt kälter kältesten,stark stärker stärksten,klug klüger klügsten,scharf schärfer schärfsten,' +
  'gut besser besten,viel mehr meisten,hoch höher höchsten,nah näher nächsten').split(',').map((x) => { const [a, b, c] = x.split(' '); return [a, [b, c]]; }));
const OWN_UMLAUT = new Set(['groß', 'lang', 'kurz', 'alt', 'jung', 'warm', 'kalt', 'stark', 'klug', 'scharf']);
const OWN_IRREG = new Set(['gut', 'viel', 'hoch', 'nah']);
/** als or wie, by rule: «so …» / «genauso …» before the gap -> wie; a Vergleichsstufe -> als */
const alsWie = (s) => (/(?<!\p{L})(so|genauso) \p{L}+ ___/u.test(s) ? 'wie' : /\p{L}+er ___/u.test(s) ? 'als' : '?');
/** G3-658: what each situation shows (the gate's own reading) and the face of each feeling */
const OWN_FEEL = {
  'Lea bekommt zum Geburtstag ein Fahrrad. Sie hüpft und lacht.': 'die Freude', 'Tim hat ein Tor geschossen. Er jubelt laut.': 'die Freude',
  'Ben hat seinen Ball verloren. Ben weint.': 'die Traurigkeit', 'Mias beste Freundin zieht weg. Mia weint.': 'die Traurigkeit',
  'Jemand hat Tims Sandburg kaputt gemacht. Tim stampft mit dem Fuß auf.': 'die Wut', 'Ella darf nicht mitspielen. Sie ballt die Fäuste.': 'die Wut',
  'Draußen donnert es laut. Nele versteckt sich unter der Decke.': 'die Angst', 'Ein großer Hund bellt Paul an. Paul fürchtet sich.': 'die Angst',
  'Plötzlich steht Opa vor der Tür. Damit hat Lina nicht gerechnet.': 'die Überraschung', 'Mitten im Sommer fällt Hagel. Sophie staunt.': 'die Überraschung',
  'Nach der langen Wanderung gähnt Jonas.': 'die Müdigkeit', 'Es ist spät am Abend. Hanna fallen die Augen zu.': 'die Müdigkeit' };
/** the word family of each feeling: a situation that holds it names the answer (the review: «Tim ist wütend.») */
const OWN_FEEL_STEM = { 'die Freude': ['freu', 'froh', 'fröh'], 'die Traurigkeit': ['traur'], 'die Wut': ['wut', 'wüt'], 'die Angst': ['angst', 'ängst'], 'die Überraschung': ['überrasch'], 'die Müdigkeit': ['müd'] };
const OWN_FACE = { 'die Freude': 'emotions/happy', 'die Traurigkeit': 'emotions/sad', 'die Wut': 'emotions/angry', 'die Angst': 'emotions/scared', 'die Überraschung': 'emotions/surprised', 'die Müdigkeit': 'emotions/tired' };
/** the nouns of the small-letter sentences (every other word is no noun) */
const OWN_NOUNS = new Set('Bruder Angst Gewitter Geburtstag Schwester Idee Freude Geschenk Mut Freund Baum Streit Wut Glück Oma Brille Müdigkeit Kind Augen Überraschung Paket Buch Hund Schwanz Spiel Enttäuschung'.split(' '));
/** G3-659: what each Satzglied answers */
const OWN_ASKS = { 'am Mittag': 'Wann', 'am Sonntag': 'Wann', 'jeden Morgen': 'Wann', 'nach der Schule': 'Wann', 'am Abend': 'Wann', 'am Freitag': 'Wann', 'im Frühling': 'Wann',
  'am Morgen': 'Wann', 'auf dem Sofa': 'Wo', 'im Garten': 'Wo', 'im Park': 'Wo', 'in der Küche': 'Wo', 'im Bett': 'Wo', 'auf dem Dach': 'Wo', 'in den Zoo': 'Wohin', 'einen Kuchen': 'Was', 'ein Loch': 'Was', 'ein Buch': 'Was', 'ein Nest': 'Was', 'die Hasen': 'Wen' };
/** a subject that loses its capital when it moves (an article or a word like it) */
const lowerable = (s) => /^(Der|Die|Das|Ein|Eine|Mein|Meine|Zwei|Unsere)(?!\p{L})/u.test(s);
const lowerStart = (s) => (lowerable(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);
/** G3-660: the infinitive of every finite verb of the frames */
const OWN_INF = Object.fromEntries(('malt malen,bellt bellen,backt backen,schwimmen schwimmen,liest lesen,regnet regnen,repariert reparieren,essen essen,jagt jagen,' +
  'spielt spielen,schreibt schreiben,fallen fallen,lacht lachen,leuchten leuchten,räumt räumen,ruft rufen,steht stehen,kauft kaufen,fängt fangen,macht machen,' +
  'nehmen nehmen,holt holen').split(',').map((x) => x.split(' ')));
const PARTICLES = new Set(['auf', 'an', 'ein', 'zu', 'mit', 'ab']);
const W_WORDS = new Set(['Wann', 'Wo', 'Was', 'Wie', 'Warum', 'Wer', 'Wohin']);
/** G3-661: the subject of each sentence that does not start with it */
const OWN_SUBJ_ELSE = new Set(['der Hahn', 'Tim', 'die Enten', 'Oma', 'Lena', 'der Igel', 'eine Taube', 'mein Bruder', 'der Mond']);
/** the Subjektfrage carries the verb, asked in the singular (Wer asks with er/sie/es): the gate's own forms */
const OWN_ASK3 = { spielen: 'spielt', schlafen: 'schläft', schwimmen: 'schwimmt', laufen: 'läuft', fahren: 'fährt', essen: 'isst', lesen: 'liest', singen: 'singt', fliegen: 'fliegt' };
const ownAsk = (v) => (/t$/.test(v) ? v : OWN_ASK3[v] || '?');
const OWN_PLURAL = new Set(['Die Kinder', 'Lena und Ben', 'Die Vögel', 'Zwei Enten', 'Die Schüler', 'Meine Freundinnen', 'Die Frösche', 'Zwei Katzen']);
/** G3-663: who whispers (a full stop is said, unless the words are a secret) */
const OWN_WHISPER = new Set(['Das Baby schläft.', 'Ich habe ein Geheimnis.']);
const ownSpeechVerb = (s) => (/\?$/.test(s) ? 'fragt' : /!$/.test(s) ? 'ruft' : OWN_WHISPER.has(s) ? 'flüstert' : 'sagt');
const ownFormA = (name, verb, s) => `${name} ${verb}: „${s}“`;
const ownFormB = (name, verb, s) => `„${s.replace(/\.$/, '')}“, ${verb} ${name}.`;
/** G3-664: the verb of the word field each gap takes, by its cue (the gate's own cue table): a question said after the
 *  gap -> fragt; a question said before it and none after -> antwortet; «Pst» / «ins Ohr» -> flüstert; across the
 *  school yard / jumping up -> ruft; «böse» -> schimpft. No cue or two cues is a fault (one right answer); so is an
 *  adverb that names the verb's own manner (the review: «flüstert leise» is a pleonasm that gives the answer away). */
function ownField(s) {
  const [before, after] = s.split('___');
  if (/^ (leise|laut)(?!\p{L})/u.test(after)) return 'a manner adverb at the gap';
  const said = (after.match(/„([^“]*)“/) || [])[1] || '';
  const cues = [];
  if (/\?$/.test(said)) cues.push('fragt');
  else if (/\?“/.test(before)) cues.push('antwortet');
  if (/(?<!\p{L})Pst(?!\p{L})|ins Ohr/u.test(s)) cues.push('flüstert');
  if (/über den Schulhof|springt hoch/.test(s)) cues.push('ruft');
  if (/(?<!\p{L})böse(?!\p{L})/u.test(after)) cues.push('schimpft');
  return cues.length === 1 ? cues[0] : cues.length ? 'two cues (' + cues.join(', ') + ')' : '?';
}
/** a speech that is a question is said with «fragt», and only a question is (bank and page, every Rede item) */
const questionVerbFault = (verb, said) => (/\?$/.test(said) && verb !== 'fragt' ? `the question «${said}» is keyed ${verb}` : !/\?$/.test(said) && verb === 'fragt' ? `«${said}» is no question but keyed fragt` : '');
/** G3-665: the dictionary order (ä = a, ö = o, ü = u, ß = ss; small and capital letters the same) */
const abc = (w) => w.toLowerCase().replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u').replace(/ß/g, 'ss');
/** G3-666: the Grundform of every marked word */
const OWN_BASE = Object.fromEntries(('Blätter Blatt,Bäumen Baum,Kastanien Kastanie,Eicheln Eichel,Hände Hand,Gärten Garten,Äpfel Apfel,Wiesen Wiese,Kühe Kuh,' +
  'Vögel Vogel,Häuser Haus,Dächern Dach,Türen Tür,Fahrräder Fahrrad,Bällen Ball,Bänken Bank,Mütter Mutter,Väter Vater,Zähnen Zahn,Ställen Stall,Kälber Kalb,' +
  'Lämmer Lamm,Hühner Huhn,Körner Korn,Gänse Gans,Felder Feld,Spatzen Spatz,fährt fahren,trägt tragen,hält halten,Räder Rad,läuft laufen,Freundinnen Freundin,' +
  'wartet warten,hängt hängen,Fischen Fisch,isst essen,kocht kochen,schneidet schneiden,Zwiebeln Zwiebel,gibt geben,spült spülen,Gläser Glas,Töpfe Topf,' +
  'lobt loben,ging gehen,kälter kalt,Bäume Baum,fand finden,sah sehen,fiel fallen,Füße Fuß,trank trinken,süßer süß,fuhr fahren,wärmer warm,schwamm schwimmen,' +
  'lag liegen,las lesen,gab geben,Sorten Sorte,nahm nehmen,größte groß,beste gut,kühler kühl,leckerste lecker,rennt rennen,Schaukeln Schaukel,wirft werfen,Bänke Bank,erzählt erzählen,hilft helfen,klingelt klingeln,nimmt nehmen,Hefte Heft').split(',').map((x) => x.split(' ')));
/** G3-667: the language each word comes from, and what you hear (both special spots where a word has two; a sound, never a
 *  spelling: «ein langes i», not «ie») */
const OWN_FREMD = { Pizza: ['Italienisch', 'ts'], Computer: ['Englisch', 'k'], Jeans: ['Englisch', 'dsch und i'], Baby: ['Englisch', 'e und i'],
  Garage: ['Französisch', 'sch'], Toilette: ['Französisch', 'oa'], Klavier: ['Französisch', 'w'], Pullover: ['Englisch', 'w'], Popcorn: ['Englisch', 'k'],
  Orange: ['Französisch', 'sch'], Clown: ['Englisch', 'k und au'], Restaurant: ['Französisch', 'o'], Vulkan: ['Lateinisch', 'w'], Maschine: ['Französisch', 'ein langes i'],
  Theater: ['Griechisch', 't'], Vase: ['Französisch', 'w'] };
/** loanwords the Duden lets you write two ways (Joghurt/Jogurt, Spaghetti/Spagetti): a gap word has one right spelling */
const OWN_TWO_SPELLINGS = new Set(['Joghurt', 'Spaghetti', 'Ketchup', 'Portemonnaie', 'Delphin', 'Panther', 'Thunfisch', 'Mayonnaise', 'Frisör', 'Friseur']);
/** a sound named as letters to write («ie», «ph», «th») is a spelling, not what you hear */
const SPELLING_AS_SOUND = /^(ie|ph|th|ch|gh|ea|ou|ow)$/;
/** G3-668: the strategy that finds a mistake, by rule: only the capital differs -> 1 at a sentence start, else 2; a double
 *  consonant before a vowel -> 4 (in syllables: Was-ser); every other mistake (a doubled end, d/t, g/k, b/p, ä/e, s/ß) -> 5 */
const START_WORDS = new Set('Ich Du Er Sie Es Wir Ihr Das Der Die Den Dem Ein Eine Mein Meine Sein Seine Ihre Am Im Zum Zur Um In Auf Nach Vor Dann Da Dort Später Danach Zuerst Jeden Manchmal Heute Gestern Morgen Plötzlich Endlich Leider Abends Morgens Mittags Als Weil Wenn Und Aber Oder'.split(' '));
/** the Merkwörter with v of the checklist's step 6 (the gate's own list) */
const OWN_MERK = new Set(['Vogel', 'Vater', 'viel', 'vier']);
function ownStep(right, wrong, atStart) {
  if (/[.!?]$/.test(right) && right.slice(0, -1) === wrong) return 3;
  if (OWN_MERK.has(right) && wrong === right.replace(/^V/, 'F').replace(/^v/, 'f')) return 6;
  if (right.toLowerCase() === wrong.toLowerCase()) return atStart ? (START_WORDS.has(right) ? 1 : 'two (a noun at a sentence start: 1 and 2)') : 2;
  const m = right.match(/([bdfglmnprstz])\1/);
  if (m && right.length === wrong.length + 1 && right.replace(m[0], m[1]) === wrong) return /\p{L}/u.test(right.charAt(m.index + 2)) && /[aeiouäöü]/.test(right.charAt(m.index + 2)) ? 4 : 5;
  return 5;
}
/** G3-669: the whole word of every sentence and the first letter of every f/v word */
const OWN_VERVOR = { 'Opa will uns eine Geschichte ___lesen.': 'vorlesen', 'Hast du dein Pausenbrot ___gessen?': 'vergessen', 'Mama hat das Geschenk in buntes Papier ___packt.': 'verpacken',
  'Lea darf in der Musikstunde ein Lied ___singen.': 'vorsingen', 'Im Wald haben wir uns ___laufen.': 'verlaufen', 'Der Bäcker ___kauft frische Brötchen.': 'verkaufen',
  'Der Trainer macht die Übung ___.': 'vormachen', 'Ich ___stehe die Aufgabe nicht.': 'verstehen', 'Tim ___spricht, pünktlich zu sein.': 'versprechen',
  'Kannst du mir das Gedicht ___sagen?': 'vorsagen', 'Wir ___teilen die Kekse an alle Kinder.': 'verteilen', 'Lukas möchte uns sein neues Spiel ___stellen.': 'vorstellen',
  'Am Eingang zeigen wir die Eintrittskarten ___.': 'vorzeigen', 'Ben ___rät das Geheimnis nicht.': 'verraten' };
const OWN_FV = { '_ahren': 'f', 'der _ogel': 'V', 'das _enster': 'F', '_ier Äpfel': 'v', '_allen': 'f', '_erlieren': 'v', 'der _ater': 'V', '_ertig sein': 'f', '_iel Spaß': 'v',
  'die _eder': 'F', 'der _isch': 'F', '_iel Glück': 'v', 'der _uß': 'F', 'das _ell': 'F', 'ein _olles Glas': 'v', '_ünf Kinder': 'f', '_ergessen': 'v', 'die _orsicht': 'V' };
/** refused pictures this batch uses on purpose: the refusal is for an English page that NAMES a pair in the plural
 *  (scissors, pliers, jeans) or for an older drawing; each was opened 2026-12-07 and shows exactly what the German
 *  word with its article says */
const REFUSAL_OK = {
  'classroom|scissors': 'eine Schere: one pair of scissors, singular in German',
  'tools|pliers': 'eine Zange: one pair of pliers, singular in German',
  'clothing|jeans': 'die Jeans: one pair of jeans (the Fremdwort card, no number)',
  'classroom|eraser': 'ein Radiergummi: the overlay drawing is one pink eraser with crumbs, no text',
};
const MERK_EXAMPLES = ['verpacken', 'vorlesen'];
/** G3-666: the box examples (a box example is never a marked word of a text: the child would copy it) */
const GRUND_EXAMPLES = ['Häuser', 'schläft', 'kälter', 'größten'];
/** the order of the answers of two classes on one copy, by kind (the review: answers passed on by position): two copies in a
 *  row never ask in the same order */
const ORDER_KINDS = { perfekt: ['b', 't', 'r'], steigerung: ['a'], begleitsatz: ['a', 'colour'], vervor: ['s', 'f'], woerterbuch: ['g'], subjekt: ['g'], praeteritum: ['s'] };

/* ================================================================ 2. the bank */
function bankFaults(B) {
  const f = [];
  const picOk = (p, why) => {
    const i = p.indexOf('/'); const theme = p.slice(0, i), noun = p.slice(i + 1);
    try { resolve.fileUri(theme, noun); } catch (e) { f.push(`${why}: the picture ${p} is not in the library`); return; }
    if (/ (bw|sw)( \d+)?$/i.test(theme)) f.push(`${why}: ${p} is a black-and-white picture`);
    if (PICTURE_REFUSALS.has(theme + '|' + noun) && !REFUSAL_OK[theme + '|' + noun]) f.push(`${why}: ${p} is a refused picture`);
  };
  // -ung/-heit/-keit: every noun is the gate's, the suffix class follows the rule, the stem stands in the noun
  for (const [cls, list] of Object.entries({ ung: B.NACH.ung, heit: B.NACH.heit, keit: B.NACH.keit })) for (const [w, stem, n] of list) {
    if (OWN_NOUN[w] !== n) f.push(`Nachsilben: ${w} -> ${n} in the bank, ${OWN_NOUN[w]} to the gate`);
    if (ruleSuffix(w) !== cls) f.push(`Nachsilben: ${w} is in the ${cls} list, the rule says -${ruleSuffix(w)}`);
    if (cap(stem) + cls !== n) f.push(`Nachsilben: the stem ${stem} + ${cls} is not ${n}`);
  }
  for (const [w, n, s] of B.NACH.sentences) { if (OWN_NOUN[w] !== n) f.push(`Nachsilben: the sentence noun of ${w} is ${n}, the gate reads ${OWN_NOUN[w]}`); if ((s.match(/___/g) || []).length !== 1) f.push(`Nachsilben: «${s}» has not one gap`); if (hasWord(s, n)) f.push(`Nachsilben: «${s}» names its answer`); }
  // Präteritum: the weak verbs by rule; the texts in the Präsens, their past by rule, every subject singular
  for (const [v, stem] of B.PRAET.verbs) { if (OWN_STRONG[v]) f.push(`Präteritum: ${v} is a strong verb in the weak list`); if (weakStem(v) !== stem) f.push(`Präteritum: the stem of ${v} is ${stem}`); }
  for (const [p, e1, e2] of B.PRAET.persons) { const own = { ich: ['e', 'te'], du: ['st', 'test'], er: ['t', 'te'], wir: ['en', 'ten'] }[p]; if (!own || own[0] !== e1 || own[1] !== e2) f.push(`Präteritum: the endings of ${p} are ${e1}/${e2}`); }
  for (const t of B.PRAET.texts) t.lines.forEach((l, i) => {
    const past = t.past[i], stem = past.replace(/te$/, '');
    if (!/te$/.test(past) || !words(l.replace(/[.,]/g, '')).some((w) => w === stem + 'e' || w === stem + 't')) f.push(`Präteritum: «${l}» has no Präsens of ${past}`);
    if (PLURAL_SUBJ.test(l)) f.push(`Präteritum: «${l}» has a subject of more than one`);
  });
  // unregelmäßig: every pair the gate's; every story verb a pair; the merk examples in no story
  for (const [v, p] of B.UNREG.pairs) if (OWN_STRONG[v] !== p) f.push(`unregelmäßig: ${v} -> ${p} in the bank, ${OWN_STRONG[v]} to the gate`);
  for (const s of B.UNREG.stories) { const vs = [...s.text.matchAll(/\{(\p{L}+)\}/gu)].map((m) => m[1]); for (const v of vs) if (!B.UNREG.pairs.some((p) => p[0] === v)) f.push(`unregelmäßig: ${v} in «${s.title}» is no pair`); for (const x of ['rufen', 'tragen']) if (vs.includes(x)) f.push(`unregelmäßig: the box example ${x} is a gap of «${s.title}»`);
    // «Sie» opening a sentence is the story's girl where the gate knows one; else a subject of more than one
    const she = OWN_SHE[s.id]; const plain = she ? s.text.replace(/(^|[.!?] )Sie(?!\p{L})/gu, '$1SHE') : s.text;
    if (PLURAL_SUBJ.test(plain)) f.push(`unregelmäßig: «${s.title}» has a plural subject`);
    const firstSie = s.text.search(/(?<!\p{L})[Ss]ie(?!\p{L})/u);
    if (firstSie >= 0 && !she) f.push(`unregelmäßig: «${s.title}» says sie and the gate knows no girl in it`);
    if (firstSie >= 0 && she && !(s.text.search(new RegExp(`(?<!\\p{L})${she}(?!\\p{L})`, 'u')) >= 0 && s.text.search(new RegExp(`(?<!\\p{L})${she}(?!\\p{L})`, 'u')) < firstSie)) f.push(`unregelmäßig: «${s.title}» says sie before it names ${she}`);
    // the name once, then «sie» (the review: «Emma … Emma …» in six of eight sentences is a poor model)
    if (she) { const sents = s.text.split(/(?<=[.!?]) /); const named = sents.filter((x) => hasWord(x, she)).length; if (named > Math.ceil(sents.length / 3)) f.push(`unregelmäßig: «${s.title}» names ${she} in ${named} of ${sents.length} sentences`); } }
  // Perfekt: helper and participle the gate's; the sentence holds them; the Präteritum sentence holds the gate's past
  for (const [v, a, p, s, pr] of B.PERF.verbs) {
    const own = OWN_PERF[v]; if (!own || own[0] !== a || own[1] !== p) { f.push(`Perfekt: ${v} -> ${a} ${p} in the bank, ${own ? own.join(' ') : 'unknown'} to the gate`); continue; }
    const aux = a === 'haben' ? 'habe' : 'bin';
    if ((s.match(/(?<!\p{L})(habe|bin)(?!\p{L})/gu) || []).length !== 1 || !hasWord(s, aux) || !hasWord(s, p)) f.push(`Perfekt: «${s}» is not «${aux} … ${p}»`);
    if (pr && !hasWord(pr, pastOf(v))) f.push(`Perfekt: «${pr}» has not the Präteritum ${pastOf(v)}`);
  }
  // Steigerung: every form the gate's; the lists by kind; the stairs; als/wie by rule
  for (const [k, list] of Object.entries({ regular: B.STEIG.regular, umlaut: B.STEIG.umlaut, irregular: B.STEIG.irregular })) for (const [a, c, s] of list) {
    const own = OWN_STEIG[a]; if (!own || own[0] !== c || own[1] !== s) f.push(`Steigerung: ${a} -> ${c}, am ${s} in the bank, ${own ? own.join(', am ') : 'unknown'} to the gate`);
    const kind = OWN_IRREG.has(a) ? 'irregular' : OWN_UMLAUT.has(a) ? 'umlaut' : 'regular'; if (kind !== k) f.push(`Steigerung: ${a} is in ${k}, the gate reads ${kind}`);
  }
  for (const st of B.STEIG.stairs) { st.pics.forEach((p) => picOk(p, `Steigerung: the stairs ${st.adj}`)); if (st.pics.length !== 3 || st.sizes.length !== 3) f.push(`Steigerung: the stairs ${st.adj} have not three steps`);
    const same = st.pics.every((p) => p === st.pics[0]); if (same && st.adj !== 'klein' && !(st.sizes[0] < st.sizes[1] && st.sizes[1] < st.sizes[2])) f.push(`Steigerung: the stairs ${st.adj} do not grow`); if (same && st.adj === 'klein' && !(st.sizes[0] > st.sizes[1] && st.sizes[1] > st.sizes[2])) f.push('Steigerung: the stairs klein do not shrink'); }
  for (const [s, k] of B.STEIG.alsWie) { if (alsWie(s) !== k) f.push(`Steigerung: «${s}» is keyed ${k}, the gate reads ${alsWie(s)}`); }
  // Gefühle: every situation and its noun; the faces; the nouns of the small-letter sentences
  for (const [n, face, sits] of B.GEF.feelings) { if (OWN_FACE[n] !== face) f.push(`Gefühle: ${n} has the face ${face}`); picOk(face, `Gefühle: ${n}`); for (const s of sits) { if (OWN_FEEL[s] !== n) f.push(`Gefühle: «${s}» is keyed ${n}, the gate reads ${OWN_FEEL[s] || 'nothing'}`); const st = (OWN_FEEL_STEM[n] || []).find((x) => s.toLowerCase().includes(x)); if (st) f.push(`Gefühle: «${s}» holds «${st}», the word family of its answer ${n}`); } }
  for (const [s, ns] of B.GEF.lower) { if (s !== s.toLowerCase()) f.push(`Gefühle: «${s}» has a capital`); const own = words(s.replace(/[.,!?]/g, '')).map((w) => cap(w)).filter((w) => OWN_NOUNS.has(w)); if (own.join() !== ns.join()) f.push(`Gefühle: the nouns of «${s}» are ${ns.join(' ')}, the gate reads ${own.join(' ')}`); }
  // Umstellprobe: every question asks for its group with the right question word and names the rest
  for (const { s, q } of B.UMST.four) for (const k of Object.keys(q).map(Number)) if (![2, 3].includes(k) || !/^(Wann|Wo|Wohin) /.test(q[k])) f.push(`Umstellprobe: «${q[k]}» asks for no time or place (an object put in front is marked German)`);
  for (const { s, q } of B.UMST.four) for (const k of [2, 3]) {
    const g = s[k], qw = OWN_ASKS[g], qq = q[k];
    if (!qw || !qq.startsWith(qw + ' ')) f.push(`Umstellprobe: «${qq}» does not ask ${qw || '?'} for «${g}»`);
    if (qq.toLowerCase().includes(g.toLowerCase())) f.push(`Umstellprobe: «${qq}» names its answer`);
    if (!qq.toLowerCase().includes(s[5 - k].toLowerCase()) || !hasWord(qq, s[1])) f.push(`Umstellprobe: «${qq}» does not name the rest of the sentence`);
  }
  // Prädikat: the verb at the place of the Prädikat, the Grundform the gate's
  for (const x of B.PRAED.one) { if (x.p.join() !== '1') f.push(`Prädikat: «${x.f.join(' ')}» has the Prädikat at ${x.p}`); if (OWN_INF[x.f[1]] !== x.g) f.push(`Prädikat: the Grundform of ${x.f[1]} is ${x.g}, the gate reads ${OWN_INF[x.f[1]]}`); }
  for (const x of B.PRAED.two) { const last = x.f.length - 1; if (x.p.join() !== `1,${last}` || !PARTICLES.has(x.f[last])) f.push(`Prädikat: «${x.f.join(' ')}» has not its two parts at ${x.p}`); else if (x.f[last] + OWN_INF[x.f[1]] !== x.g) f.push(`Prädikat: the Grundform of «${x.f.join(' ')}» is ${x.g}, the gate reads ${x.f[last] + OWN_INF[x.f[1]]}`); }
  for (const x of B.PRAED.questions) { const own = W_WORDS.has(x.f[0]) ? 1 : 0; if (x.p[0] !== own) f.push(`Prädikat: «${x.f.join(' ')}» has the Prädikat at ${x.p[0] + 1}, the gate reads ${own + 1}`); }
  // Subjekt: the subject the gate's; agreement by rule
  for (const x of B.SUBJ.first) if (x.s !== 0 || x.p !== 1) f.push(`Subjekt: «${x.f.join(' ')}» is in the subject-first list`);
  for (const x of B.SUBJ.first.concat(B.SUBJ.elsewhere)) { const v = x.f[x.p]; if (ownAsk(v) === '?') f.push(`Subjekt: the gate cannot ask for the subject of «${x.f.join(' ')}» (${v})`); else if ((B.SUBJ.ask && B.SUBJ.ask[v] || v) !== ownAsk(v)) f.push(`Subjekt: the bank asks «Wer oder was ${(B.SUBJ.ask && B.SUBJ.ask[v]) || v}?» for «${x.f.join(' ')}», the gate asks ${ownAsk(v)}`); }
  for (const x of B.SUBJ.elsewhere) { const own = x.f.findIndex((g) => OWN_SUBJ_ELSE.has(g)); if (own !== x.s || x.s === 0) f.push(`Subjekt: the subject of «${x.f.join(' ')}» is ${x.f[x.s]}, the gate reads ${x.f[own] || 'nothing'}`); }
  for (const [s, v, k] of B.SUBJ.agree) { const subj = s.split(' ___')[0]; const own = OWN_PLURAL.has(subj) ? v : weakStem(v) + 't'; if (own !== k) f.push(`Subjekt: «${s}» takes ${k}, the gate reads ${own}`); }
  // Komma: three items at level 1, four or five at 2, three actions at 3; every picture a colour library picture
  for (const [, l] of B.KOMMA.nouns3) if (l.length !== 3) f.push(`Komma: a three-list has ${l.length} items`);
  for (const [, l] of B.KOMMA.nouns45) if (l.length < 4 || l.length > 5) f.push(`Komma: a long list has ${l.length} items`);
  for (const [, l] of B.KOMMA.actions) if (l.length !== 3) f.push(`Komma: an action list has ${l.length} items`);
  for (const c of B.KOMMA.containers) { picOk(c.pic, `Komma: ${c.id}`); for (const [p, w] of c.items) { picOk(p, `Komma: ${c.id}`); if (!/^(ein|eine) /.test(w)) f.push(`Komma: «${w}» has no article`); } if (new Set(c.items.map((x) => x[0])).size !== c.items.length) f.push(`Komma: ${c.id} has a picture twice`); }
  // wörtliche Rede: the verb of every speech by its mark; the A/B sentences; the word field cues
  for (const [v, s] of B.REDE.speech) if (ownSpeechVerb(s) !== v) f.push(`Rede: «${s}» is ${v}, the gate reads ${ownSpeechVerb(s)}`);
  for (const [v, s] of B.REDE.speech.concat(B.REDE.ab.map((x) => [x[1], x[2]]))) { const q = questionVerbFault(v, s); if (q) f.push('Rede: ' + q); }
  for (const [s, k] of B.REDE.field) { const said = (s.split('___')[1].match(/„([^“]*)“/) || [])[1] || ''; const q = questionVerbFault(k, said); if (q) f.push('Rede (word field): ' + q); }
  for (const [n, v, s] of B.REDE.ab) { if (!/[.!?]$/.test(s)) f.push(`Rede: «${s}» has no end mark`); if (!B.REDE.kids.some((k) => k[0] === n)) f.push(`Rede: ${n} is no drawn child`); }
  for (const [s, k] of B.REDE.field) if (ownField(s) !== k) f.push(`Rede: «${s}» takes ${k}, the gate reads ${ownField(s)}`);
  { const cues = B.REDE.field.map(([s]) => ownField(s)); for (const v of ['flüstert', 'ruft', 'schimpft', 'fragt', 'antwortet']) if (cues.filter((x) => x === v).length < 2) f.push(`Rede: the word field has fewer than two gaps for ${v}`); }
  // Wörterbuch: every page in the order of the gate; the between words between the Leitwörter, the outside words outside
  for (const p of B.WB.pages) {
    const e = p.entries.map((x) => x[0]); const lo = abc(e[0]), hi = abc(e[e.length - 1]);
    for (let i = 1; i < e.length; i++) if (!(abc(e[i - 1]) < abc(e[i]))) f.push(`Wörterbuch: ${e[i - 1]} stands before ${e[i]} on page ${p.id}`);
    for (const w of B.WB.between[p.id] || []) { if (!(abc(w) > lo && abc(w) < hi)) f.push(`Wörterbuch: ${w} does not stand between ${e[0]} and ${e[e.length - 1]}`); if (e.includes(w)) f.push(`Wörterbuch: ${w} is printed on page ${p.id}`); }
    for (const w of B.WB.outside[p.id] || []) if (abc(w) > lo && abc(w) < hi) f.push(`Wörterbuch: ${w} stands between ${e[0]} and ${e[e.length - 1]}`);
    for (const [w, info] of p.entries) if (/^[A-ZÄÖÜ]/.test(w) && !/^(der|die|das)(,|$)/.test(info)) f.push(`Wörterbuch: the noun ${w} has no article`);
  }
  { const fl = B.WB.first.map((w) => abc(w)[0]); if (new Set(fl).size !== fl.length) f.push('Wörterbuch: two first-letter words share their first letter'); }
  for (const [i, set] of [[1, B.WB.second], [2, B.WB.third]]) for (const g of set) { const pre = new Set(g.map((w) => abc(w).slice(0, i))); if (pre.size !== 1) f.push(`Wörterbuch: ${g.join(' ')} do not share their first ${i} letters`); const at = g.map((w) => abc(w)[i]); if (new Set(at).size !== at.length) f.push(`Wörterbuch: ${g.join(' ')} share a letter at place ${i + 1}`); }
  // Grundform: every marked word the gate's
  for (const t of B.GRUND.texts) for (const m of t.text.matchAll(/\{([^|}]+)\|([^|}]+)\|([NVPA])\}/g)) {
    if (OWN_BASE[m[1]] !== m[2]) f.push(`Grundform: ${m[1]} -> ${m[2]} in the bank, ${OWN_BASE[m[1]] || 'unknown'} to the gate`);
    if (GRUND_EXAMPLES.includes(m[1])) f.push(`Grundform: the box example ${m[1]} is a marked word of «${t.id}»`);
    // the instruction says the Grundform of a verb ends on -en or -n (klingeln, wandern): every marked verb's does
    if ((m[3] === 'V' || m[3] === 'P') && !/n$/.test(m[2])) f.push(`Grundform: the verb Grundform ${m[2]} does not end on -n`);
  }
  // Fremdwörter: the spot stands at its place; language and sound the gate's; the sentence never names the word
  for (const [w, art, spot, at, snd, lang, pic] of B.FREMD.words) {
    if (w.slice(at, at + spot.length) !== spot) f.push(`Fremdwörter: «${spot}» is not at place ${at + 1} of ${w}`);
    const own = OWN_FREMD[w]; if (!own || own[0] !== lang || own[1] !== snd) f.push(`Fremdwörter: ${w} is ${lang}/${snd} in the bank, ${own ? own.join('/') : 'unknown'} to the gate`);
    if (OWN_TWO_SPELLINGS.has(w)) f.push(`Fremdwörter: ${w} may be written two ways (one gap, two right answers)`);
    if (snd.split(' und ').some((x) => SPELLING_AS_SOUND.test(x))) f.push(`Fremdwörter: ${w} says you hear «${snd}», a spelling`);
    if (pic) picOk(pic, `Fremdwörter: ${w}`);
    const s = B.FREMD.sentences[w]; if (!s || (s.match(/___/g) || []).length !== 1 || hasWord(s, w)) f.push(`Fremdwörter: the sentence of ${w} is not one gap without the word`);
  }
  // Fehlerdetektiv: every mistake in its line, the strategy by the gate's rule
  // every text can give Stufe 2 and 3 their missing full stop (step 3) and their Merkwort (step 6); every step-5 mistake
  // names its reason for the teacher (Schnee + Mann -> die Männer); no two mistakes on one word
  for (const t of B.FEHLER.texts) {
    if (!t.errors.some((e) => e[3] === 3) || !t.errors.some((e) => e[3] === 6)) f.push(`Fehler: ${t.id} has no ${t.errors.some((e) => e[3] === 3) ? 'Merkwort mistake (step 6)' : 'missing full stop (step 3)'}`);
    for (const e of t.errors) if (e[3] === 5 && !e[4]) f.push(`Fehler: ${e[2]} -> ${e[1]} (${t.id}) names no reason`);
  }
  for (const t of B.FEHLER.texts) for (const [li, right, wrong, step] of t.errors) {
    const line = t.lines[li]; if (!hasWord(line, right)) { f.push(`Fehler: «${right}» is not in line ${li + 1} of ${t.id}`); continue; }
    const at = line.indexOf(right); const before = (li === 0 && at === 0) ? '.' : (at === 0 ? t.lines[li - 1].trim().slice(-1) : line.slice(0, at).trim().slice(-1));
    const own = ownStep(right, wrong, before === '.' || before === '!' || before === '?');
    if (own !== step) f.push(`Fehler: ${wrong} -> ${right} (${t.id}) is strategy ${step}, the gate reads ${own}`);
  }
  // ver-/vor-: the built words; the sentences; f/v
  for (const [p, v, w] of B.VERVOR.build) if (p + v !== w) f.push(`ver/vor: ${p} + ${v} is not ${w}`);
  for (const [s, k, w] of B.VERVOR.sentences) { if (OWN_VERVOR[s] !== w || w.slice(0, 3) !== k) f.push(`ver/vor: «${s}» is ${k} (${w}), the gate reads ${OWN_VERVOR[s] || 'unknown'}`); }
  for (const [s, k] of B.VERVOR.fv) if (OWN_FV[s] !== k) f.push(`f/v: «${s}» is ${k}, the gate reads ${OWN_FV[s] || 'unknown'}`);
  return f;
}

/* ================================================================ 3. the pages */
function buildPage(t, lv, seed) {
  const b = t.build({ theme: null, difficulty: lv, locale: 'de', unit: null }, { rng: makeRng(instanceSeed({ typeId: t.id, theme: null, difficulty: lv, seedEpoch: 1, variant: seed })), variant: seed, seedVariant: seed });
  return { html: b.bodyHtml, meta: b.meta, extra: b.extraPages || [] };
}
const txt = ($, el) => norm($(el).text());
/** every fault of one built page: each key against the gate's own answer */
function pageFaults(id, lv, built, B = B0) {
  const f = [];
  const mode = MODE[id];
  const $ = cheerio.load(built.html, null, false);
  const X = cheerio.load(built.extra.map((p) => p.bodyHtml).join(''), null, false);
  const P = `${id} L${lv}`;
  const all = norm($.root().text() + ' ' + X.root().text());
  if (/undefined|NaN|\[object|__[A-Z]|\{\p{L}+\}/u.test(all)) f.push(`${P}: a raw placeholder on the page`);
  { const bad = [...all].filter((ch) => !inFonts(ch)); if (bad.length) f.push(`${P}: the sign ${bad[0]} is in no page font`); }
  if (/[«»]/.test(all)) f.push(`${P}: French quotation marks on a German page`);
  const items = $('[data-l3-item]');
  items.each((i, e) => { if (!$(e).attr('data-l3-key')) f.push(`${P}: item ${$(e).attr('data-l3-item')} has no key`); });
  items.each((i, e) => { const o = $(e).find('[data-l3-opt]'); if (o.length && o.filter((j, x) => $(x).attr('data-l3-right') === '1').length !== 1) f.push(`${P}: item ${$(e).attr('data-l3-item')} has not one right option`); });
  // pictures: colour library pictures; none twice (the stairs show one thing at three sizes by design)
  const pics = $('[data-l3-pic]').filter((i, e) => !$(e).closest('[data-l3-stairs],[data-l3-item^="st"]').length).map((i, e) => $(e).attr('data-l3-pic')).get();
  const dup = pics.find((p, i) => pics.indexOf(p) !== i); if (dup) f.push(`${P}: the picture ${dup} twice on the page`);
  for (const p of $('[data-l3-pic]').map((i, e) => $(e).attr('data-l3-pic')).get()) if (/ (bw|sw)( \d+)?\//i.test(p + '/')) f.push(`${P}: a black-and-white picture ${p}`);
  const key = (e) => $(e).attr('data-l3-key');
  const attr = (e, a) => $(e).attr('data-l3-' + a);
  const it = (re) => items.filter((i, e) => re.test(attr(e, 'item'))).toArray();
  // every write line holds its answer in a child's hand (the review: «am schnellsten» on a 3 cm line); open lines span the page
  for (const x of widthFaults(id, lv, $)) f.push(`${P}: ${x}`);
  const rightOpt = (e) => $(e).find('[data-l3-opt][data-l3-right="1"]').attr('data-l3-opt');

  if (mode === 'nachsilben') {
    const allowed = { 1: ['ung'], 2: ['ung', 'heit'], 3: ['ung', 'heit', 'keit'] }[lv];
    for (const e of it(/^[ms]\d/)) { const w = attr(e, 'word'); if (key(e) !== OWN_NOUN[w]) f.push(`${P}: ${w} is keyed ${key(e)}, the gate says ${OWN_NOUN[w]}`); if (!allowed.includes(ruleSuffix(w))) f.push(`${P}: ${w} (-${ruleSuffix(w)}) is above the level`); if ($(e).find('[data-l3-opt]').length && rightOpt(e) !== '-' + ruleSuffix(w)) f.push(`${P}: the right ending of ${w} is ${rightOpt(e)}`); }
    for (const e of it(/^s\d/)) if (hasWord(txt($, e), OWN_NOUN[attr(e, 'word')])) f.push(`${P}: the sentence of ${attr(e, 'word')} names its answer`);
    const ms = it(/^m\d/).map((e) => attr(e, 'word')), ss = it(/^s\d/).map((e) => attr(e, 'word'));
    if (ms.some((w) => ss.includes(w))) f.push(`${P}: a table word is also a sentence word`);
    if (lv >= 2 && new Set(it(/^m\d/).map((e) => ruleSuffix(attr(e, 'word')))).size < allowed.length) f.push(`${P}: the table does not use every ending of its level`);
  }
  if (mode === 'praeteritum') {
    const own = { ich: (v) => [weakStem(v) + 'e', weakStem(v) + 'te'], du: (v) => [weakStem(v) + 'st', weakStem(v) + 'test'], er: (v) => [weakStem(v) + 't', weakStem(v) + 'te'], wir: (v) => [v, weakStem(v) + 'ten'] };
    // the time line runs left to right: gestern (Präteritum) first, in the box and in the table
    const html = $.html(); if (!(html.indexOf('gestern') >= 0 && html.indexOf('gestern') < html.indexOf('heute'))) f.push(`${P}: «heute» stands before «gestern»`);
    for (const e of it(/^t\d/)) { const v = attr(e, 'word'), p = attr(e, 'person'); const o = own[p] ? own[p](v).slice().reverse().join('|') : '?'; if (key(e) !== o) f.push(`${P}: ${p} ${v} is keyed ${key(e)}, the gate says ${o}`); if (lv === 1 && p !== 'ich') f.push(`${P}: a person other than ich at Stufe 1`); }
    for (const e of it(/^s\d/)) { const v = attr(e, 'word'), p = attr(e, 'person'), tm = attr(e, 'time'); const o = own[p] ? own[p](v)[tm === 'past' ? 1 : 0] : '?'; if (key(e) !== o) f.push(`${P}: the sentence ${tm} ${p} ${v} is keyed ${key(e)}, the gate says ${o}`); const head = norm($(e).find('.l3-sent').text()); if (!head.startsWith(tm === 'past' ? 'Gestern ' : 'Heute ')) f.push(`${P}: the sentence of ${v} does not start with ${tm === 'past' ? 'Gestern' : 'Heute'}`); }
    const persons = new Set(it(/^[ts]\d/).map((e) => attr(e, 'person')));
    if (lv === 2 && persons.size < 3) f.push(`${P}: only ${persons.size} persons at Stufe 2`);
    const tv = it(/^t\d/).map((e) => attr(e, 'word')), sv = it(/^s\d/).map((e) => attr(e, 'word'));
    if (tv.some((w) => sv.includes(w))) f.push(`${P}: a table verb is also a sentence verb`);
    if (lv === 3) { const t = B.PRAET.texts.find((x) => x.id === built.meta.text); if (!t) f.push(`${P}: no text`); else if (tv.some((v) => t.past.includes(weakStem(v) + 'te'))) f.push(`${P}: a table verb is a verb of the text`); }
  }
  if (mode === 'unregelmaessig') {
    for (const e of it(/^p\d/)) if (key(e) !== OWN_STRONG[attr(e, 'word')]) f.push(`${P}: ${attr(e, 'word')} is keyed ${key(e)}, the gate says ${OWN_STRONG[attr(e, 'word')]}`);
    const cards = $('[data-l3-card]').map((i, e) => attr(e, 'card')).get();
    for (const e of it(/^p\d/)) if (!cards.includes(attr(e, 'word')) || !cards.includes(OWN_STRONG[attr(e, 'word')])) f.push(`${P}: the pair ${attr(e, 'word')} is not on the cards`);
    for (const x of ['rufen', 'rief', 'tragen', 'trug']) if (cards.includes(x)) f.push(`${P}: the box example ${x} is a card`);
    if (lv >= 2) { const s = B.UNREG.stories.find((x) => x.id === built.meta.story); const vs = s ? [...s.text.matchAll(/\{(\p{L}+)\}/gu)].map((m) => m[1]) : []; const own = vs.map((v) => OWN_STRONG[v]).join('|'); const st = it(/^story$/)[0]; if (!st || key(st) !== own) f.push(`${P}: the story is keyed ${st ? key(st) : 'nothing'}, the gate says ${own}`); for (const v of vs) if (!cards.includes(v)) f.push(`${P}: the story verb ${v} is no card`); }
  }
  if (mode === 'perfekt') {
    for (const e of it(/^[btr]\d/)) { const v = attr(e, 'word'), o = OWN_PERF[v]; if (!o || key(e) !== o.join('|')) f.push(`${P}: ${v} is keyed ${key(e)}, the gate says ${o ? o.join('|') : '?'}`); }
    if (lv === 1) for (const e of it(/^b\d/)) { const v = attr(e, 'word'); const want = OWN_PERF[v] && (OWN_PERF[v][0] === 'haben' ? 'habe' : 'bin'); if (rightOpt(e) !== want) f.push(`${P}: the right helper of ${v} is ${rightOpt(e)}, the gate says ${want}`); if (/(?<!\p{L})(habe|bin)(?!\p{L})/u.test($(e).find('.l3-bubble,[data-l3-bubbletext]').text())) f.push(`${P}: the bubble of ${v} prints its helper`); }
    // Stufe 3 retells in the Perfekt: one sentence with sein a copy (the child decides haben or sein)
    if (lv === 3) { const r = it(/^r\d/).map((e) => (OWN_PERF[attr(e, 'word')] || [])[0]); if (r.filter((a) => a === 'sein').length !== 1) f.push(`${P}: the Perfekt sentences hold ${r.filter((a) => a === 'sein').length} with sein`); }
    for (const e of it(/^t\d/)) { const want = OWN_PERF[attr(e, 'word')] && (OWN_PERF[attr(e, 'word')][0] === 'haben' ? 'habe' : 'bin'); if ($(e).find('[data-l3-opt]').length && rightOpt(e) !== want) f.push(`${P}: the table helper of ${attr(e, 'word')} is ${rightOpt(e)}`); }
  }
  if (mode === 'steigerung') {
    for (const e of it(/^(st|w)\d/)) { const a = attr(e, 'word'), o = OWN_STEIG[a]; if (!o || key(e) !== `${o[0]}|am ${o[1]}`) f.push(`${P}: ${a} is keyed ${key(e)}, the gate says ${o ? o[0] + '|am ' + o[1] : '?'}`); }
    const ws = it(/^w\d/).map((e) => attr(e, 'word'));
    if (lv === 1 && ws.some((a) => OWN_UMLAUT.has(a) || OWN_IRREG.has(a))) f.push(`${P}: an umlaut or irregular adjective at Stufe 1`);
    if (lv === 2 && !ws.some((a) => OWN_UMLAUT.has(a))) f.push(`${P}: no umlaut adjective at Stufe 2`);
    if (lv === 3 && !(ws.includes('gut') && ws.includes('viel'))) f.push(`${P}: Stufe 3 does not practise gut and viel`);
    // an als/wie sentence never prints a form the stairs or the table ask for («schwerer» beside «schwer»)
    const asked = new Set(it(/^(st|w)\d/).flatMap((e) => OWN_STEIG[attr(e, 'word')] || [])); // the Grundstufe stands on the page anyway; a comparative or superlative is an answer
    for (const e of it(/^a\d/)) { const hit = words(txt($, e).replace(/[.,]/g, '')).find((w) => asked.has(w) || asked.has(w.replace(/^am /, ''))); if (hit) f.push(`${P}: «${txt($, e)}» prints ${hit}, a form the page asks for`); }
    if (lv === 3) { const aw = it(/^a\d/).map((e) => key(e)); if (aw.filter((k) => k === 'wie').length !== 1) f.push(`${P}: Stufe 3 has ${aw.filter((k) => k === 'wie').length} so … wie sentences`); }
    const sw = it(/^st\d/).map((e) => attr(e, 'word')); if (ws.some((a) => sw.includes(a))) f.push(`${P}: a table adjective is also on the stairs`);
    for (const e of it(/^a\d/)) { const s = txt($, e).replace(/\s*(?=\s)/, ''); const own = alsWie(B.STEIG.alsWie.find((x) => norm(x[0].replace('___', '')).replace(/\s+/g, ' ') === norm(s).replace(/\s+/g, ' ')) ? B.STEIG.alsWie.find((x) => norm(x[0].replace('___', '')) === norm(s))[0] : s.replace(/ (?=\S+\.$)/, ' ___ ')); if (key(e) !== own) f.push(`${P}: «${s}» is keyed ${key(e)}, the gate says ${own}`); }
  }
  if (mode === 'gefuehle') {
    for (const e of it(/^c\d/)) { const s = attr(e, 'word'); if (key(e) !== OWN_FEEL[s]) f.push(`${P}: «${s}» is keyed ${key(e)}, the gate says ${OWN_FEEL[s]}`); if (attr(e, 'face') !== OWN_FACE[key(e)]) f.push(`${P}: the face of «${s}» is ${attr(e, 'face')}`); }
    const keys = it(/^c\d/).map((e) => key(e)); if (new Set(keys).size !== keys.length) f.push(`${P}: two situations show the same feeling`);
    const store = $('[data-l3-store]').map((i, e) => attr(e, 'store')).get(); for (const k of keys) if (!store.includes(k)) f.push(`${P}: ${k} is not in the Wortspeicher`);
    if (store.length !== keys.length + 2) f.push(`${P}: the Wortspeicher has ${store.length} words for ${keys.length} faces`);
    // the key of a sentence to copy: every capital it needs (the first word, then the nouns)
    for (const e of it(/^l\d/)) { const s = attr(e, 'word'); const ws = words(s.replace(/[.,!?]/g, '')).map(cap); const own = [...new Set([ws[0]].concat(ws.filter((w) => OWN_NOUNS.has(w))))].join('|'); if (key(e) !== own) f.push(`${P}: «${s}» is keyed ${key(e)}, the gate says ${own}`); }
  }
  if (mode === 'umstellprobe') {
    for (const e of it(/^u\d/)) {
      const w = attr(e, 'word');
      if (lv === 1) { const fr = B.UMST.three.find((x) => x.join(' ') === w); const own = fr ? `${cap(fr[2])} ${fr[1]} ${lowerStart(fr[0])}.` : '?'; if (key(e) !== own) f.push(`${P}: «${w}» is keyed ${key(e)}, the gate says ${own}`); }
      else { const fr = B.UMST.four.find((x) => x.s.join(' ') === w); if (!fr) { f.push(`${P}: «${w}» is no sentence of the bank`); continue; } const gs = [lowerStart(fr.s[0])].concat(fr.s.slice(1)).join('|'); if (attr(e, 'groups') !== gs) f.push(`${P}: the groups of «${w}» are ${attr(e, 'groups')}, the gate says ${gs}`);
        if (lv === 3) { const qk = Number(attr(e, 'qk')); const own = cap(fr.s[qk]); if (key(e) !== own) f.push(`${P}: the answer of «${fr.q[qk]}» is keyed ${key(e)}, the gate says ${own}`); if (!txt($, e).includes(fr.q[qk])) f.push(`${P}: the question of «${w}» is not printed`); } }
      // the cut cards hold every word of the sentence, never in the order of the sentence
      const cards = $(e).find('[data-l3-card]').map((i, c) => attr(c, 'card')).get().filter((c) => c !== '.');
      const want = lv === 1 ? B.UMST.three.find((x) => x.join(' ') === w) : (B.UMST.four.find((x) => x.s.join(' ') === w) || {}).s;
      if (want) { const flat = lv === 1 ? want.map((x, i) => (i === 0 ? lowerStart(x) : x)) : words(want.join(' ')).map((x, i) => (i === 0 && lowerable(want[0]) ? x.toLowerCase() : x)); if (cards.length && [...cards].sort().join('|') !== [...flat].sort().join('|')) f.push(`${P}: the cards of «${w}» are not its words`); if (norm(key(e)).replace(/[.]$/, '') === norm(w)) f.push(`${P}: the answer of «${w}» is the sentence itself`); }
    }
  }
  if (mode === 'praedikat') {
    for (const e of it(/^p\d/)) {
      const fr = words(attr(e, 'word')); const kind = attr(e, 'kind');
      const frame = [...B.PRAED.one, ...B.PRAED.two, ...B.PRAED.questions].find((x) => x.f.join(' ') === attr(e, 'word'));
      if (!frame) { f.push(`${P}: «${attr(e, 'word')}» is no frame of the bank`); continue; }
      const last = frame.f.length - 1, isQ = frame.f[last] === '?';
      const ownP = isQ ? (W_WORDS.has(frame.f[0]) ? '1' : frame.p.join()) : PARTICLES.has(frame.f[last]) ? `1,${last}` : '1';
      if (attr(e, 'pred') !== ownP) f.push(`${P}: the Prädikat of «${attr(e, 'word')}» is at ${attr(e, 'pred')}, the gate says ${ownP}`);
      const ownKey = lv === 3 ? String((isQ && !W_WORDS.has(frame.f[0]) ? 0 : 1) + 1) : PARTICLES.has(frame.f[last]) ? frame.f[last] + OWN_INF[frame.f[1]] : OWN_INF[frame.f[1]];
      if (key(e) !== ownKey) f.push(`${P}: «${attr(e, 'word')}» is keyed ${key(e)}, the gate says ${ownKey}`);
      if (lv === 1 && kind !== 'one') f.push(`${P}: a ${kind} Prädikat at Stufe 1`); void fr;
    }
    const rule = it(/^rule$/)[0]; if (lv < 3 && (!rule || key(rule) !== (lv === 1 ? 'zweiten' : 'Ende'))) f.push(`${P}: the rule is keyed ${rule ? key(rule) : 'nothing'}`);
    if (lv === 2) { const ks = it(/^p\d/).map((e) => attr(e, 'kind')); if (!ks.includes('one') || !ks.includes('two')) f.push(`${P}: Stufe 2 does not mix one- and two-part Prädikate`); }
  }
  if (mode === 'subjekt') {
    for (const e of it(/^s\d/)) { const fr = [...B.SUBJ.first, ...B.SUBJ.elsewhere].find((x) => x.f.join(' ') === attr(e, 'word')); if (!fr) { f.push(`${P}: «${attr(e, 'word')}» is no frame`); continue; }
      // the Subjektfrage carries the item's verb (without it «Was?» is answered by the object too)
      const ask = norm($(e).find('[data-l3-ask]').text()), ownQ = `Wer oder was ${ownAsk(fr.f[fr.p])}?`; if (ask !== ownQ) f.push(`${P}: «${attr(e, 'word')}» asks «${ask}», the gate asks «${ownQ}»`); const own = fr.s === 0 ? fr.f[0] : fr.f.find((g) => OWN_SUBJ_ELSE.has(g)); if (key(e) !== own) f.push(`${P}: the subject of «${attr(e, 'word')}» is keyed ${key(e)}, the gate says ${own}`); if (lv === 1 && fr.s !== 0) f.push(`${P}: a subject not in front at Stufe 1`); }
    for (const e of it(/^g\d/)) { const s = attr(e, 'word'), subj = s.split(' ___')[0], v = attr(e, 'base'); const own = OWN_PLURAL.has(subj) ? v : weakStem(v) + 't'; if (key(e) !== own) f.push(`${P}: «${s}» is keyed ${key(e)}, the gate says ${own}`); }
    if (lv >= 2 && !it(/^s\d/).some((e) => !txt($, e).startsWith(key(e)))) f.push(`${P}: every subject stands in front above Stufe 1`);
  }
  if (mode === 'komma') {
    for (const e of it(/^c\d/)) { const n = $(e).find('[data-l3-pic]').length - 1; if (key(e) !== String(n - 2)) f.push(`${P}: the container ${attr(e, 'word')} with ${n} things is keyed ${key(e)} commas`); if (n !== (lv === 1 ? 3 : 4)) f.push(`${P}: the container ${attr(e, 'word')} holds ${n} things`); }
    for (const e of it(/^s\d/)) {
      const bx = $(e).find('[data-l3-box]').map((i, b) => attr(b, 'box')).get(); const t = $(e).find('.l3-text').html() || '';
      const commas = bx.filter((b) => b === 'comma').length;
      if (key(e) !== String(commas) || bx.length - 1 !== commas) f.push(`${P}: «${attr(e, 'word')}» has ${bx.length} boxes, ${commas} commas, keyed ${key(e)}`);
      if (bx[bx.length - 1] !== 'none' || !/data-l3-box="none"[^>]*><\/span> und /.test(t)) f.push(`${P}: the empty box of «${attr(e, 'word')}» is not the one before «und»`);
    }
  }
  if (mode === 'redevorn') {
    for (const e of it(/^r\d/)) { const s = attr(e, 'word'), v = attr(e, 'verb'), n = attr(e, 'name'); if (v !== ownSpeechVerb(s)) f.push(`${P}: «${s}» is ${v}, the gate says ${ownSpeechVerb(s)}`); if (key(e) !== ownFormA(n, v, s)) f.push(`${P}: «${s}» is keyed ${key(e)}, the gate says ${ownFormA(n, v, s)}`);
      const bx = $(e).find('[data-l3-box]').map((i, b) => attr(b, 'box')).get(); if (bx.length && bx.join('') !== `:„${s.slice(-1)}“`) f.push(`${P}: the boxes of «${s}» are ${bx.join(' ')}`);
      if (lv === 1 && !txt($, e).includes(ownFormA(n, v, s))) f.push(`${P}: the trace line of «${s}» is not the whole sentence`); }
    const names = it(/^r\d/).map((e) => attr(e, 'name')); if (new Set(names).size !== names.length) f.push(`${P}: one child speaks twice`);
  }
  if (mode === 'begleitsatz') {
    for (const e of it(/^a\d/)) { const s = attr(e, 'word'); const x = B.REDE.ab.find((y) => y[2] === s); const shown = txt($, e).replace(/A oder B\?.*$/, '').trim(); const own = shown.startsWith('„') ? 'B' : 'A'; if (key(e) !== own) f.push(`${P}: «${shown}» is keyed ${key(e)}, the gate says ${own}`); if (x && shown !== (own === 'A' ? ownFormA(x[0], x[1], s) : ownFormB(x[0], x[1], s))) f.push(`${P}: «${shown}» is not written right`); }
    for (const e of it(/^w\d/)) { const s = attr(e, 'word'); const x = B.REDE.ab.find((y) => y[2] === s); const own = x ? ownFormB(x[0], x[1], s) : '?'; if (key(e) !== own) f.push(`${P}: the rewrite of «${s}» is keyed ${key(e)}, the gate says ${own}`); if (x && !txt($, e).includes(ownFormA(x[0], x[1], s))) f.push(`${P}: the rewrite of «${s}» does not show it with the Begleitsatz in front`); }
    for (const e of it(/^f\d/)) { const s = attr(e, 'word'); if (key(e) !== ownField(s)) f.push(`${P}: «${s}» is keyed ${key(e)}, the gate says ${ownField(s)}`); const q = questionVerbFault(key(e), (s.split('___')[1].match(/„([^“]*)“/) || [])[1] || ''); if (q) f.push(`${P}: ${q}`); }
    // every level shows the Begleitsatz in front (A) and behind (B): in the box, and at Stufe 1 on the page itself
    const pats = $('[data-l3-merk] [data-l3-pattern]').map((i, x) => attr(x, 'pattern')).get(); if (!pats.includes('A') || !pats.includes('B')) f.push(`${P}: the box does not show A and B`);
    if (lv === 1) {
      const col = $('[data-l3-colour]').toArray(); const shownPat = col.map((x) => (txt($, x).startsWith('„') ? 'B' : 'A'));
      col.forEach((x, i) => { if (attr(x, 'pat') !== shownPat[i]) f.push(`${P}: the colour sentence «${txt($, x)}» is marked ${attr(x, 'pat')}`); const y = B.REDE.ab.find((z) => z[2] === attr(x, 'word')); if (y && txt($, x) !== (shownPat[i] === 'A' ? ownFormA(y[0], y[1], y[2]) : ownFormB(y[0], y[1], y[2]))) f.push(`${P}: «${txt($, x)}» is not written right`); });
      if (!shownPat.includes('A') || !shownPat.includes('B')) f.push(`${P}: Stufe 1 colours only ${[...new Set(shownPat)].join('') || 'nothing'}`);
      if (!it(/^w\d/).length) f.push(`${P}: Stufe 1 never puts a Begleitsatz behind`);
    }
    const fk = it(/^f\d/).map((e) => key(e)); if (new Set(fk).size !== fk.length) f.push(`${P}: two gaps take the same word of the word field`);
    const used = [...it(/^a\d/), ...it(/^w\d/)].map((e) => attr(e, 'word')); if (new Set(used).size !== used.length) f.push(`${P}: one sentence twice`);
  }
  if (mode === 'woerterbuch') {
    const pid = $('[data-l3-dict]').attr('data-l3-dict'); const pg = B.WB.pages.find((p) => p.id === pid); if (!pg) { f.push(`${P}: no dictionary page`); return f; }
    const e0 = pg.entries.map((x) => x[0]);
    const shownE = $('[data-l3-entry]').map((i, e) => attr(e, 'entry')).get(); if (shownE.join() !== e0.join()) f.push(`${P}: the dictionary page does not print its entries in order`);
    if ($('[data-l3-guide="first"]').text() !== e0[0] || $('[data-l3-guide="last"]').text() !== e0[e0.length - 1]) f.push(`${P}: the Leitwörter are not the first and the last Stichwort`);
    for (const e of it(/^q\d/)) { const w = attr(e, 'word'), task = attr(e, 'task'), i = e0.indexOf(w), info = (pg.entries[i] || [])[1] || '';
      const own = task === 'article' ? info.split(',')[0] : task === 'plural' ? (info.match(/die (\S+)$/) || [])[1] : task === 'prev' ? e0[i - 1] : task === 'next' ? e0[i + 1] : '?';
      if (i < 0 || key(e) !== own) f.push(`${P}: the task ${task} ${w} is keyed ${key(e)}, the gate says ${own}`); }
    const os = it(/^o\d/); const ow = os.map((e) => attr(e, 'word')); const sorted = [...ow].sort((a, b) => (abc(a) < abc(b) ? -1 : 1));
    for (const e of os) { const own = String(sorted.indexOf(attr(e, 'word')) + 1); if (key(e) !== own) f.push(`${P}: ${attr(e, 'word')} is keyed ${key(e)}, the gate says ${own}`); }
    if (ow.join() === sorted.join()) f.push(`${P}: the words to number already stand in order`);
    const L = lv - 1; if (new Set(ow.map((w) => abc(w).slice(0, L))).size !== 1 || new Set(ow.map((w) => abc(w)[L])).size !== ow.length) f.push(`${P}: the words to number are not decided by letter ${lv}`);
    const lo = abc(e0[0]), hi = abc(e0[e0.length - 1]);
    for (const e of it(/^g\d/)) { const w = attr(e, 'word'); const own = abc(w) > lo && abc(w) < hi ? 'ja' : 'nein'; if (key(e) !== own) f.push(`${P}: ${w} is keyed ${key(e)}, the gate says ${own}`); if (e0.includes(w)) f.push(`${P}: ${w} is printed on the dictionary page`); }
  }
  if (mode === 'grundform') {
    const marked = $('[data-l3-form],[data-l3-mark]').map((i, e) => $(e).text()).get();
    for (const e of it(/^g\d/)) { const w = attr(e, 'word'); if (key(e) !== OWN_BASE[w]) f.push(`${P}: ${w} is keyed ${key(e)}, the gate says ${OWN_BASE[w]}`); if (marked.length && !marked.includes(w)) f.push(`${P}: ${w} is not marked in the text`); }
    const kinds = it(/^g\d/).map((e) => attr(e, 'kind')); const allowed = { 1: ['N'], 2: ['N', 'V'], 3: ['N', 'P', 'A'] }[lv];
    if (kinds.some((k) => !allowed.includes(k))) f.push(`${P}: a word kind above the level (${kinds.join('')})`);
    if (lv === 2 && !kinds.includes('V')) f.push(`${P}: no verb at Stufe 2`);
    if (lv === 3 && (!kinds.includes('P') || !kinds.includes('A'))) f.push(`${P}: Stufe 3 without a Präteritum or an adjective`);
  }
  if (mode === 'fremdwoerter') {
    for (const e of it(/^g\d/)) { const w = attr(e, 'word'), x = B.FREMD.words.find((y) => y[0] === w); if (!x || key(e) !== x[2]) { f.push(`${P}: ${w} is keyed ${key(e)}`); continue; } const shown = txt($, e); if (shown.replace(/\s/g, '') !== (w.slice(0, x[3]) + w.slice(x[3] + x[2].length)).replace(/\s/g, '')) f.push(`${P}: the gap word of ${w} reads «${shown}»`); }
    const cards = $('[data-l3-card]').map((i, e) => attr(e, 'card')).get();
    for (const e of it(/^s\d/)) { const w = key(e); if (!cards.includes(w)) f.push(`${P}: the sentence word ${w} has no card`); if (hasWord(txt($, e), w)) f.push(`${P}: the sentence of ${w} names it`); const s = B.FREMD.sentences[w]; if (!s || norm(txt($, e)) !== norm(s.replace('___', ''))) f.push(`${P}: the sentence of ${w} is not its own`); }
    for (const c of $('[data-l3-card]').toArray()) { const w = attr(c, 'card'), x = B.FREMD.words.find((y) => y[0] === w); if (!x) continue; const tx = txt($, c); if (!tx.includes(`aus dem ${OWN_FREMD[w][0].replace(/sch$/, 'schen')}`) || !tx.includes(`Du hörst ${OWN_FREMD[w][1]}.`)) f.push(`${P}: the card ${w} does not say where it comes from and what you hear`); }
  }
  if (mode === 'fehlerdetektiv') {
    const tz = it(/^text$/)[0]; const t = B.FEHLER.texts.find((x) => x.id === built.meta.text);
    if (!tz || !t) { f.push(`${P}: no text`); return f; }
    const errs = $(tz).find('[data-l3-err]').toArray();
    const n = { 1: 5, 2: 10, 3: 6 }[lv]; if (errs.length !== n) f.push(`${P}: ${errs.length} mistakes, the page promises ${n}`);
    // Stufe 1 practises steps 1, 2, 4, 5; Stufe 2 and 3 hold exactly one missing full stop (3) and one Merkwort (6)
    { const st = errs.map((e) => ownStep(attr(e, 'err'), attr(e, 'wrong'), false)); const n3 = st.filter((x) => x === 3).length, n6 = st.filter((x) => x === 6).length;
      if (lv === 1 ? n3 + n6 > 0 : n3 !== 1 || n6 !== 1) f.push(`${P}: ${n3} missing full stops and ${n6} Merkwort mistakes`); }
    const ownKey = errs.map((e) => { const right = attr(e, 'err'), wrong = attr(e, 'wrong'); const x = t.errors.find((y) => y[1] === right && y[2] === wrong); if (!x) return `${right}:?`; const line = t.lines[x[0]]; const at = line.indexOf(right); const before = (x[0] === 0 && at === 0) ? '.' : (at === 0 ? t.lines[x[0] - 1].trim().slice(-1) : line.slice(0, at).trim().slice(-1)); return `${right}:${ownStep(right, wrong, /[.!?]/.test(before))}`; }).join('|');
    if (key(tz) !== ownKey) f.push(`${P}: the text is keyed ${key(tz)}, the gate says ${ownKey}`);
    for (const e of errs) if ($(e).text() !== attr(e, 'wrong')) f.push(`${P}: the mistake ${attr(e, 'wrong')} is printed «${$(e).text()}»`);
    // the clean text with every printed mistake put right is the bank's text
    const fixed = $(tz).find('[data-l3-tline]').map((i, l) => { const c = $(l).clone(); c.find('[data-l3-err]').each((j, x) => { $(x).replaceWith(attr(x, 'err')); }); return norm(c.text()); }).get();
    if (fixed.join(' ') !== norm(t.lines.join(' '))) f.push(`${P}: the text put right is not the clean text`);
    if (lv === 1) { const per = $(tz).find('[data-l3-tline]').map((i, l) => $(l).find('[data-l3-err]').length).get(); if (per.some((k) => k > 1)) f.push(`${P}: a Stufe-1 line holds two mistakes`); }
    const tp = X('[data-l3-teacherpage]'); if (!tp.length) f.push(`${P}: no teacher page`); else { const tt = norm(tp.text());
      for (const e of errs) { const x = t.errors.find((y) => y[1] === attr(e, 'err') && y[2] === attr(e, 'wrong')); if (x && x[4] && !tt.includes(x[4])) f.push(`${P}: the teacher page does not say why ${x[2]} -> ${x[1]} (${x[4]})`); } for (const e of errs) if (!tt.includes(`${attr(e, 'wrong')} → ${attr(e, 'err')}`)) f.push(`${P}: the teacher page misses ${attr(e, 'wrong')} → ${attr(e, 'err')}`); if (!tt.includes(norm(t.lines.join(' ')))) f.push(`${P}: the teacher page has not the clean text`); }
  }
  if (mode === 'vervor') {
    const built2 = [];
    for (const e of it(/^b\d/)) { const pre = $(e).find('[data-l3-brick="pre"]').text(); const own = pre + attr(e, 'word'); built2.push(own); if (key(e) !== own) f.push(`${P}: ${pre} + ${attr(e, 'word')} is keyed ${key(e)}`); if (MERK_EXAMPLES.includes(own)) f.push(`${P}: the box example ${own} is a build`); }
    for (const e of it(/^s\d/)) { const s = attr(e, 'word'), own = OWN_VERVOR[s]; if (!own || key(e) !== own.slice(0, 3)) f.push(`${P}: «${s}» is keyed ${key(e)}, the gate says ${own ? own.slice(0, 3) : '?'}`); if (built2.includes(own) || MERK_EXAMPLES.includes(own)) f.push(`${P}: the sentence word ${own} stands on the page already`); }
    const merkV = ((norm($('[data-l3-merk]').text()).match(/Merkwörter mit v: ([^.]+)\./) || [])[1] || '').split(/, /).map((w) => w.toLowerCase());
    for (const e of it(/^f\d/)) { const s = attr(e, 'word'); if (key(e) !== OWN_FV[s]) f.push(`${P}: «${s}» is keyed ${key(e)}, the gate says ${OWN_FV[s]}`);
      if (/^v$/i.test(key(e))) { const w = (s.split(' ').find((x) => x.includes('_')) || '').replace('_', 'v').toLowerCase(); if (!/^v(er|or)/.test(w) && !merkV.some((m) => w.startsWith(m))) f.push(`${P}: «${s}» is a v word no rule and no Merkwort on the page covers`); } }
    { const fw = it(/^f\d/).map((e) => attr(e, 'word').split(' ').find((w) => w.includes('_'))); const d = fw.find((w, i) => fw.indexOf(w) !== i); if (d) f.push(`${P}: the f/v word ${d} twice on the page`); }
    const bs = built2.map((w) => w.slice(0, 3)); if (bs.length && (bs.every((x) => x === 'ver') || bs.every((x) => x === 'vor'))) f.push(`${P}: every build has the same prefix`);
  }
  return f;
}
/** the write lines of a page against the answers they hold, in a child's hand (HAND px a letter): an item's lines hold
 *  its answer (each part of a split key on its own line, else the whole answer over all its lines); an open line (no item)
 *  spans at least 600 px */
function widthFaults(id, lv, $) {
  const f = []; const mode = MODE[id];
  const wOf = (w) => Number($(w).find('svg').first().attr('width')) || 0;
  $('[data-l3-write]').filter((i, w) => !$(w).closest('[data-l3-item]').length).each((i, w) => { if (wOf(w) < 600) f.push(`the open write line ${$(w).attr('data-l3-write')} is ${wOf(w)} px`); });
  $('[data-l3-item]').each((i, e) => {
    const rows = $(e).find('[data-l3-write]').toArray(); if (!rows.length) return;
    const ws = rows.map(wOf), k = $(e).attr('data-l3-key') || '', word = $(e).attr('data-l3-word') || '', parts = k.split('|');
    let need;
    if (mode === 'komma') { const list = $(e).attr('data-l3-list') || ''; const start = (B0.KOMMA.containers.find((c) => c.id === word) || {}).start || ''; need = [[list.slice(start.length).trim(), ws.reduce((a, b) => a + b, 0)]]; }
    else if (mode === 'gefuehle' && /^l/.test($(e).attr('data-l3-item'))) need = [[word, ws.reduce((a, b) => a + b, 0)]];
    else if (mode === 'umstellprobe') { const fr = B0.UMST.four.find((x) => x.s.join(' ') === word); const sent = fr ? fr.s.join(' ') + '.' : word + '.'; need = ws.map((w) => [sent, w]); }
    else if (mode === 'perfekt' && /^r/.test($(e).attr('data-l3-item'))) { const v = B0.PERF.verbs.find((x) => x[0] === word); need = [[v ? v[3] : k, ws[0]]]; }
    else if (mode === 'perfekt') need = [[parts[parts.length - 1], ws[0]]];
    else if (mode === 'fremdwoerter') need = [[word, ws[0]]];
    else if (parts.length === rows.length) need = parts.map((x, j) => [x, ws[j]]);
    else need = [[k, ws.reduce((a, b) => a + b, 0)]];
    for (const [ans, w] of need) if (Math.ceil(ans.length * HAND) > w) f.push(`the write line for «${ans}» is ${w} px, a child's hand needs ${Math.ceil(ans.length * HAND)}`);
  });
  return f;
}
/** the answer order of one copy, by kind, for the kinds whose answers are two classes */
function orderOf(id, lv, built) {
  const $ = cheerio.load(built.html, null, false); const out = {};
  for (const k of ORDER_KINDS[MODE[id]] || []) {
    if (MODE[id] === 'perfekt' && k === 'b' && lv > 1) continue; // above Stufe 1 the bubbles PRINT their helper: nothing to pass on
    const seq = k === 'colour' ? $('[data-l3-colour]').map((i, e) => $(e).attr('data-l3-pat')).get()
      : $('[data-l3-item]').filter((i, e) => $(e).attr('data-l3-item').replace(/\d+$/, '') === k).map((i, e) => { const v = $(e).attr('data-l3-key') || ''; return MODE[id] === 'praeteritum' ? $(e).attr('data-l3-time') : MODE[id] === 'perfekt' ? v.split('|')[0] : MODE[id] === 'subjekt' ? (v === $(e).attr('data-l3-base') ? 'P' : 'S') : k === 'b' && MODE[id] === 'vervor' ? v.slice(0, 3) : v.toLowerCase(); }).get();
    if (seq.length >= 2) out[k] = seq.join(',');
  }
  return out;
}
/** two copies in a row (seed s, s+1) never ask in the same order */
const copyOrderFaults = (name, orders) => { const f = []; for (let i = 1; i < orders.length; i++) for (const [k, v] of Object.entries(orders[i])) if (orders[i - 1][k] === v && new Set(v.split(',')).size > 1) f.push(`${name}: copies ${i} and ${i + 1} ask the ${k} answers in the same order (${v})`); return f; };
/** the places of one page: kind#index -> key, the place of the right option, extra pooled values */
function places(id, lv, built) {
  const $ = cheerio.load(built.html, null, false);
  const out = { keysAt: {}, firstRight: [], kinds: {} };
  const kindOf = (item) => item.replace(/\d+$/, '');
  $('[data-l3-item]').each((i, e) => {
    const item = $(e).attr('data-l3-item'), k = kindOf(item); const idx = (item.match(/\d+$/) || [''])[0];
    let v = $(e).attr('data-l3-key');
    // the value that matters per mode (a whole word is no place value; its class is)
    const mode = MODE[id];
    if (mode === 'nachsilben') v = ruleSuffix($(e).attr('data-l3-word'));
    else if (mode === 'praeteritum') v = ($(e).attr('data-l3-time') || '') + ':' + ($(e).attr('data-l3-person') || '');
    else if (mode === 'perfekt') v = (v || '').split('|')[0];
    else if (mode === 'steigerung' && k !== 'a') v = null;
    else if (mode === 'gefuehle') v = k === 'c' ? v : null;
    else if (mode === 'umstellprobe') v = lv === 3 ? $(e).attr('data-l3-qk') : null;
    else if (mode === 'praedikat') v = lv === 3 ? v : $(e).attr('data-l3-kind');
    else if (mode === 'subjekt') v = k === 's' ? $(e).attr('data-l3-subj') : (v === $(e).attr('data-l3-base') ? 'plural' : 'singular');
    else if (mode === 'redevorn') v = $(e).attr('data-l3-verb');
    else if (mode === 'vervor') v = k === 'f' ? v.toLowerCase() : k === 'b' ? (v || '').slice(0, 3) : v;
    else if (['unregelmaessig', 'grundform', 'fremdwoerter', 'fehlerdetektiv'].includes(mode)) v = null;
    else if (mode === 'woerterbuch' && k === 'q') v = $(e).attr('data-l3-task');
    if (v != null && idx !== '') { (out.keysAt[`${k}#${idx}`] = out.keysAt[`${k}#${idx}`] || []).push(String(v)); (out.kinds[k] = out.kinds[k] || []).push(String(v)); }
    const o = $(e).find('[data-l3-opt]').toArray(); if (o.length > 1) out.firstRight.push([o.findIndex((x) => $(x).attr('data-l3-right') === '1'), o.length, k]);
  });
  return out;
}
const share = (arr, v) => arr.filter((x) => x === v).length / Math.max(1, arr.length);
/** kinds whose answers are two classes a child could guess: neither may fill much more than its natural share */
const BINARY = { perfekt: ['b', 't', 'r'], steigerung: ['a'], begleitsatz: ['a'], vervor: ['s', 'f', 'b'], woerterbuch: ['g'], subjekt: ['g'] };
/** the tells of one type x level, from the pooled places */
function tellFaults(name, T, mode) {
  const f = [];
  // a place never holds one answer much more often than the same kind of item holds it anywhere on the page
  // (3.5 standard errors, at least 12 points)
  for (const [at, ks] of Object.entries(T.keysAt)) {
    if (ks.length < 50) continue;
    const kind = at.split('#')[0]; const pool = T.kinds[kind] || [];
    for (const v of new Set(ks)) { const r = share(ks, v), base = share(pool, v), lim = Math.max(0.12, 3.5 * Math.sqrt(base * (1 - base) / ks.length)); if (r - base > lim) f.push(`${name}: place ${at} holds ${v} ${(r * 100).toFixed(0)} % of the time (the item kind: ${(base * 100).toFixed(0)} %)`); }
  }
  // the right option: never mostly at one place
  const byN = {}; T.firstRight.forEach(([i, n, k]) => { (byN[k + n] = byN[k + n] || { n, a: [] }).a.push(i); });
  for (const [g, { n, a }] of Object.entries(byN)) { if (a.length < 50) continue; for (let p = 0; p < n; p++) { const r = share(a, p); if (r > 1 / n + 0.15) f.push(`${name}: in ${g} the right option stands at place ${p + 1} of ${n} ${(r * 100).toFixed(0)} % of the time`); } }
  // a two-class answer never fills much more than three quarters of its kind
  // the Perfekt bubbles above Stufe 1 PRINT their helper (the child underlines it): no answer to guess there
  for (const k of (BINARY[mode] || [])) { if (mode === 'perfekt' && k === 'b' && !/ L1$/.test(name)) continue; const pool = T.kinds[k]; if (!pool || pool.length < 100) continue; for (const v of new Set(pool)) if (share(pool, v) > 0.75) f.push(`${name}: ${(share(pool, v) * 100).toFixed(0)} % of the ${k} answers are ${v}`); }
  return f;
}
/** the structure of a page (zones, the data-l3 attribute names it uses, the task heads it prints), to tell the levels apart */
function structure(html) {
  const $ = cheerio.load(html, null, false);
  const z = $('[data-l3-zone]').map((i, e) => $(e).attr('data-l3-zone')).get().join(',');
  const n = {}; $('*').each((i, e) => { for (const k of Object.keys(e.attribs)) if (/^data-l3/.test(k) && !/level/.test(k)) n[k] = (n[k] || 0) + 1; });
  const heads = $('.l3-head').map((i, e) => norm($(e).text())).get().join('/');
  return z + '|' + Object.keys(n).sort().map((k) => k + n[k]).join(',') + '|' + heads;
}

/** the content a level changes where its layout stays (each level's own assertion in pageFaults holds it): the persons of
 *  the Präteritum table (Stufe 1 ich, Stufe 2 all four), the word kinds of the Grundform (N / N+V / N+Präteritum+Adjektiv) */
function feature(id, html) {
  const $ = cheerio.load(html, null, false);
  if (MODE[id] === 'praeteritum') return [...new Set($('[data-l3-person]').map((i, e) => $(e).attr('data-l3-person')).get())].sort().join('');
  if (MODE[id] === 'steigerung') return [...new Set($('[data-l3-item^="w"]').map((i, e) => { const a = $(e).attr('data-l3-word'); return OWN_IRREG.has(a) ? 'I' : OWN_UMLAUT.has(a) ? 'U' : 'R'; }).get())].sort().join('');
  if (MODE[id] === 'grundform') return [...new Set($('[data-l3-kind]').map((i, e) => $(e).attr('data-l3-kind')).get())].sort().join('');
  return '';
}
(async () => {
  const t0 = Date.now();
  // 1. registry
  const SE = JSON.parse(fs.readFileSync(path.join(WG, 'i18n', 'strings.en.json'), 'utf8')), SD = JSON.parse(fs.readFileSync(path.join(WG, 'i18n', 'strings.de.json'), 'utf8'));
  const LI = JSON.parse(fs.readFileSync(path.join(WG, 'i18n', 'level-instructions.json'), 'utf8'));
  ok(IDS.length === 17 || ONLY.length, `${IDS.length} types, not 17`);
  for (const id of IDS) {
    let t; try { t = loadType(id); } catch (e) { ok(false, `${id}: does not load (${e.message})`); continue; }
    ok(t.l3Mode === MODE[id], `${id}: mode ${t.l3Mode}, the gate expects ${MODE[id]}`);
    ok(JSON.stringify(t.onlyLocales) === '["de"]', `${id}: onlyLocales is ${JSON.stringify(t.onlyLocales)}`);
    let refused = false; try { t.build({ theme: null, difficulty: 2, locale: 'en', unit: null }, { rng: makeRng('en-refusal'), variant: 1, seedVariant: 1 }); } catch (e) { refused = /German only/.test(e.message); }
    ok(refused, `${id}: an English page is built`);
    for (const [S, loc] of [[SE, 'en'], [SD, 'de']]) ok(S[id] && S[id].title && S[id].title.length <= 70 && S[id].instruction, `${id}: the ${loc} title is missing or over 70 characters, or no instruction`);
    if (SD[id] && SD[id].printTitle) ok(SD[id].printTitle.replace(/⁠/g, '') === SD[id].title, `${id}: the print title is not the title with joiners`);
    ok(!/[«»]/.test(JSON.stringify([SD[id], (LI[id] || {})])), `${id}: French quotation marks in the German strings`);
    ok(!/[«»„“]/.test(JSON.stringify([SE[id], Object.values(LI[id] || {}).map((x) => x.en)])), `${id}: German or French quotation marks in the English strings`);
    for (const lv of ['1', '2', '3']) for (const loc of ['en', 'de']) ok(LI[id] && LI[id][lv] && LI[id][lv][loc], `${id}: no ${loc} instruction for level ${lv}`);
    ok(typeof t.levelSetWords === 'function', `${id}: no levelSetWords`);
    for (const lv of [1, 2, 3]) {
      const ws = [1, 2, 3, 4, 5, 6].map((s) => t.levelSetWords(buildPage(t, lv, s).meta).join('|'));
      ok(ws.every(Boolean), `${id} L${lv}: levelSetWords names no task`);
      ok(new Set(ws).size >= 2, `${id} L${lv}: six copies ask the same (levelSetWords)`);
    }
  }
  // 2. the bank
  const bf = bankFaults(B0); bf.forEach((x) => ok(false, 'bank: ' + x)); if (!bf.length) pass++;
  // 3 + 4. pages and tells
  let built = 0;
  const tells = {};
  const allTexts = {};
  for (const id of IDS) {
    const t = loadType(id);
    const lsig = {};
    for (const lv of [1, 2, 3]) {
      const seen = new Set(); const orders = []; const texts = [];
      const T = { keysAt: {}, firstRight: [], kinds: {} };
      for (let s = 1; s <= SEEDS; s++) {
        let b; try { b = buildPage(t, lv, s); } catch (e) { ok(false, `${id} L${lv} seed ${s}: ${e.message}`); continue; }
        built++;
        const pf = pageFaults(id, lv, b); pf.slice(0, 3).forEach((x) => ok(false, `seed ${s}: ${x}`)); if (!pf.length) pass++;
        seen.add(crypto.createHash('sha1').update(b.html + JSON.stringify(b.extra.map((x) => x.bodyHtml))).digest('hex'));
        const pl = places(id, lv, b);
        for (const [k, v] of Object.entries(pl.keysAt)) (T.keysAt[k] = T.keysAt[k] || []).push(...v);
        for (const [k, v] of Object.entries(pl.kinds)) (T.kinds[k] = T.kinds[k] || []).push(...v);
        T.firstRight.push(...pl.firstRight);
        if (s === 1) lsig[lv] = structure(b.html) + '|' + feature(id, b.html);
        orders.push(orderOf(id, lv, b)); if (s <= 2) texts.push(b.meta.text || b.meta.story || '');
      }
      copyOrderFaults(`${id} L${lv}`, orders).slice(0, 3).forEach((x) => ok(false, x));
      if (['praeteritum', 'fehlerdetektiv'].includes(MODE[id]) && (lv === 3 || MODE[id] === 'fehlerdetektiv')) { ok(texts[0] !== texts[1], `${id} L${lv}: copies 1 and 2 print the same text ${texts[0]}`); allTexts[id] = (allTexts[id] || []).concat(texts); }
      ok(seen.size >= Math.min(20, SEEDS), `${id} L${lv}: only ${seen.size} distinct pages`);
      tells[`${id} L${lv}`] = T;
    }
    ok(lsig[1] !== lsig[2] && lsig[2] !== lsig[3] && lsig[1] !== lsig[3], `${id}: two levels build the same kind of page (${[1, 2, 3].map((l) => lsig[l].slice(0, 60)).join(' / ')})`);
  }
  // the Fehlerdetektiv: two copies of the three levels, six texts
  if (allTexts['G3-668']) ok(new Set(allTexts['G3-668']).size === 6, `G3-668: the copies 1 and 2 of the three levels use ${new Set(allTexts['G3-668']).size} texts, not 6`);
  for (const [name, T] of Object.entries(tells)) { const tf = tellFaults(name, T, MODE[name.split(' ')[0]]); tf.forEach((x) => ok(false, x)); if (!tf.length) pass++; }
  console.log(`build: ${built} pages (${SEEDS} seeds a level), ${((Date.now() - t0) / 1000).toFixed(0)} s`);

  // 6. poisons (bank, page, tells), each against its clean control
  let killed = 0, poisons = 0;
  const clean = (name, faults) => { poisons++; if (!faults.length) killed++; ok(!faults.length, `CONTROL ${name} is not clean: ${faults.slice(0, 3).join(' | ')}`); };
  const judge = (name, faults, re) => { poisons++; const hit = faults.some((x) => re.test(x)); if (hit) killed++; ok(hit, `POISON ${name} survived (${faults.slice(0, 2).join(' | ') || 'no fault'})`); };
  if (!NO_POISON) {
    const fresh = () => JSON.parse(JSON.stringify(B0));
    clean('P0 the bank', bankFaults(fresh()));
    const BP = (name, fn, re) => { const b = fresh(); fn(b); judge(name, bankFaults(b), re); };
    BP('P1 a -heit noun on a -keit adjective', (b) => { b.NACH.keit[0] = ['freundlich', 'freundlich', 'Freundlichheit']; }, /freundlich -> Freundlichheit/);
    BP('P2 a sentence that names its noun', (b) => { b.NACH.sentences[0][2] = 'Die Wohnung ist eine neue ___.'; }, /names its answer/);
    BP('P3 a strong verb in the weak list', (b) => { b.PRAET.verbs.push(['singen', 'sing', 'ein Lied']); }, /singen is a strong verb/);
    BP('P4 a text line without its Präsens', (b) => { b.PRAET.texts[0].past[1] = 'kochte'; }, /has no Präsens of kochte/);
    BP('P5 a wrong Präteritum pair', (b) => { b.UNREG.pairs[0] = ['gehen', 'gehte']; }, /gehen -> gehte/);
    BP('P6 the box example in a story', (b) => { b.UNREG.stories[0].text += ' Dann {rufen} er Oma.'; }, /box example rufen/);
    BP('P7 Perfekt with the wrong helper', (b) => { b.PERF.verbs[13][1] = 'haben'; }, /gehen -> haben gegangen/);
    BP('P8 a Präteritum sentence with the wrong past', (b) => { b.PERF.verbs[0][4] = 'Am Samstag spielt ich mit Lea Fußball.'; }, /has not the Präteritum spielte/);
    BP('P9 a comparative without its umlaut', (b) => { b.STEIG.umlaut[0] = ['groß', 'groser', 'grosten']; }, /groß -> groser/);
    BP('P10 als keyed wie', (b) => { b.STEIG.alsWie[0][1] = 'wie'; }, /keyed wie, the gate reads als/);
    BP('P11 a situation keyed to another feeling', (b) => { b.GEF.feelings[0][2][0] = 'Ben hat seinen Ball verloren. Ben weint.'; }, /keyed die Freude, the gate reads die Traurigkeit/);
    BP('P12 a small-letter sentence missing a noun', (b) => { b.GEF.lower[0][1] = ['Bruder', 'Angst']; }, /the nouns of/);
    BP('P13 a question that names its answer', (b) => { b.UMST.four[0].q[3] = 'Wo auf dem Sofa schläft die Katze am Mittag?'; }, /names its answer/);
    BP('P14 a question with the wrong question word', (b) => { b.UMST.four[0].q[2] = 'Wo schläft die Katze auf dem Sofa?'; }, /does not ask Wann/);
    BP('P15 a Grundform of another verb', (b) => { b.PRAED.one[0].g = 'mahlen'; }, /the Grundform of malt is mahlen/);
    BP('P16 a question Prädikat at the wrong place', (b) => { b.PRAED.questions[5].p = [0]; }, /at 1, the gate reads 2/);
    BP('P17 a subject keyed to the object', (b) => { b.SUBJ.elsewhere[1].s = 0; }, /the subject of «Den Ball wirft Tim»/);
    BP('P18 a plural subject with a singular verb', (b) => { b.SUBJ.agree[0][2] = 'spielt'; }, /takes spielt, the gate reads spielen/);
    BP('P19 a picture not in the library', (b) => { b.KOMMA.containers[0].items[0][0] = 'fruits/no_such_fruit'; }, /not in the library/);
    BP('P20 a black-and-white picture', (b) => { b.STEIG.stairs[0].pics[0] = 'animals bw/mouse'; }, /black-and-white|not in the library/);
    BP('P21 a question keyed ruft', (b) => { b.REDE.speech[0][0] = 'ruft'; }, /is ruft, the gate reads fragt/);
    BP('P22 a word field gap keyed to another cue', (b) => { b.REDE.field[0][1] = 'ruft'; }, /takes ruft, the gate reads flüstert/);
    BP('P23 a dictionary page out of order', (b) => { const e = b.WB.pages[0].entries; [e[2], e[3]] = [e[3], e[2]]; }, /stands before .* on page ha/);
    BP('P24 a between word outside the page', (b) => { b.WB.between.ha.push('Igel'); }, /Igel does not stand between/);
    BP('P25 an outside word on the page', (b) => { b.WB.outside.ba.push('Bank'); }, /Bank stands between/);
    BP('P26 a Grundform of the wrong word', (b) => { b.GRUND.texts[0].text = b.GRUND.texts[0].text.replace('{Blätter|Blatt|N}', '{Blätter|Blätte|N}'); }, /Blätter -> Blätte/);
    BP('P27 a special spot at the wrong place', (b) => { b.FREMD.words[0][3] = 3; }, /is not at place 4 of Pizza/);
    BP('P28 a mistake keyed to another strategy', (b) => { b.FEHLER.texts[0].errors[0][3] = 5; }, /Klase -> Klasse \(ausflug\) is strategy 5, the gate reads 4/);
    BP('P34 a noun at a sentence start as a mistake', (b) => { const t = b.FEHLER.texts.find((x) => x.id === 'schwimmbad'); t.lines[3] = 'haben wir Pommes gegessen. Mama hat ein Buch'; t.lines[4] = 'gelesen. Am Abend waren wir sehr müde.'; t.errors.find((x) => x[1] === 'Buch')[0] = 3; }, /mama -> Mama \(schwimmbad\) is strategy 2, the gate reads two/);
    BP('P35 a refused picture outside the list', (b) => { b.KOMMA.containers[0].items[0][0] = 'fruits/clementine'; }, /refused picture/);
    BP('P36 a story with a plural subject', (b) => { b.UNREG.stories[0].text += ' Dann {gehen} wir nach Hause.'; }, /has a plural subject/);
    BP('P29 a mistake word not in its line', (b) => { b.FEHLER.texts[0].errors[0][0] = 3; }, /«Klasse» is not in line 4/);
    BP('P30 a ver sentence keyed vor', (b) => { b.VERVOR.sentences[1][1] = 'vor'; }, /is vor \(vergessen\)/);
    BP('P31 an f/v word keyed wrong', (b) => { b.VERVOR.fv[0][1] = 'v'; }, /«_ahren» is v, the gate reads f/);
    BP('P32 a stair that does not grow', (b) => { b.STEIG.stairs[2].sizes = [1, 0.74, 0.5]; }, /the stairs groß do not grow/);
    BP('P33 a word field with one antwortet', (b) => { b.REDE.field = b.REDE.field.filter((x, i) => i !== 4); }, /fewer than two gaps for antwortet/);
    // the review's classes: each poison must fire, each control (a near miss that is right) must stay clean
    BP('P37 a card that names its feeling', (b) => { b.GEF.feelings[2][2][0] = 'Jemand hat Tims Sandburg kaputt gemacht. Tim ist wütend.'; }, /holds «wüt», the word family of its answer die Wut/);
    BP('P38 a question said with schimpft (word field)', (b) => { b.REDE.field[7] = ['Die Nachbarin ___ böse: „Wer hat den Müll hier liegen lassen?“', 'schimpft']; }, /the question «Wer hat den Müll hier liegen lassen\?» is keyed schimpft/);
    BP('P39 a question said with ruft (A/B)', (b) => { b.REDE.ab[1][1] = 'ruft'; }, /the question «Wo ist die Schere\?» is keyed ruft/);
    BP('P40 flüstert leise', (b) => { b.REDE.field[0][0] = 'Mama ___ leise: „Pst, das Baby schläft.“'; }, /a manner adverb at the gap/);
    BP('P41 a gap with two cues', (b) => { b.REDE.field[1][0] = 'Lisa ___ böse über den Schulhof: „Wartet auf mich!“'; }, /two cues/);
    BP('P42 a Subjektfrage the bank asks with the plural', (b) => { b.SUBJ.ask.spielen = 'spielen'; }, /asks «Wer oder was spielen\?»/);
    BP('P43 a box example marked in a text', (b) => { b.GRUND.texts[1].text = b.GRUND.texts[1].text.replace('alte Häuser', 'alte {Häuser|Haus|N}'); }, /the box example Häuser is a marked word/);
    BP('P44 a verb Grundform without -n', (b) => { b.GRUND.texts[5].text = b.GRUND.texts[5].text.replace('{klingelt|klingeln|V}', '{klingelt|klingel|V}'); }, /klingel does not end on -n|klingelt -> klingel/);
    BP('P45 a loanword with two spellings', (b) => { b.FREMD.words.push(['Joghurt', 'der', 'gh', 2, 'g', 'Türkisch', null]); b.FREMD.sentences.Joghurt = 'Zum Frühstück esse ich ___ mit Honig.'; }, /Joghurt may be written two ways/);
    BP('P46 a sound named as a spelling', (b) => { b.FREMD.words.find((x) => x[0] === 'Maschine')[4] = 'ie'; }, /Maschine says you hear «ie»/);
    BP('P47 a text without a Merkwort mistake', (b) => { const t = b.FEHLER.texts[0]; t.errors = t.errors.filter((e) => e[3] !== 6); }, /ausflug has no Merkwort mistake/);
    BP('P48 a step-5 mistake without its reason', (b) => { b.FEHLER.texts[3].errors.find((e) => e[1] === 'Schneemann').length = 4; }, /Schneeman -> Schneemann \(schneemann\) names no reason/);
    BP('P49 a story that repeats its girl', (b) => { const st = b.UNREG.stories.find((x) => x.id === 'sportfest'); st.text = st.text.replace(/(?<!\p{L})[Ss]ie(?!\p{L})/gu, 'Emma'); }, /names Emma in \d+ of \d+ sentences/);
    BP('P50 sie before the girl is named', (b) => { const st = b.UNREG.stories.find((x) => x.id === 'zoo'); st.text = 'Sie {gehen} los. ' + st.text; }, /says sie before it names Mia/);
    BP('P51 a question that puts the object in front', (b) => { b.UMST.four[1].q[3] = 'Was backt Oma am Sonntag?'; }, /asks for no time or place/);
    BP('P52 a Perfekt verb the gate does not know', (b) => { b.PERF.verbs.push(['schwimmen', 'haben', 'geschwommen', 'Ich habe im See geschwommen.', 'Ich schwamm im See.']); }, /schwimmen -> haben geschwommen/);
    const BC = (name, fn) => { const b = fresh(); fn(b); clean(name, bankFaults(b)); };
    BC('C37 a card that shows the feeling without its word', (b) => { b.GEF.feelings[2][2][0] = 'Jemand hat Tims Sandburg kaputt gemacht. Tim stampft mit dem Fuß auf.'; });
    BC('C38 an answer to a question (a statement after the gap)', (b) => { b.REDE.field[4] = ['Papa fragt: „Hast du Hunger?“ Mia ___: „Ja, sehr!“', 'antwortet']; });
    BC('C40 a gap whose cue is the place, not an adverb', (b) => { b.REDE.field[0][0] = 'Opa ___ mir ins Ohr: „Pst, das Baby schläft.“'; });
    BC('C43 a word that only looks like a box example', (b) => { b.GRUND.texts[1].text = b.GRUND.texts[1].text.replace('{Dächern|Dach|N}', '{Dächern|Dach|N}'); });
    BC('C49 a story that names its girl once', (b) => { const st = b.UNREG.stories.find((x) => x.id === 'sportfest'); st.text = st.text.replace('Beim Sportfest', 'Am Morgen beim Sportfest'); });
    // copy order: two copies in a row in the same order fail; a different order passes
    judge('PO1 two copies in the same order', copyOrderFaults('PO', [{ s: 'ver,vor,ver' }, { s: 'ver,vor,ver' }]), /ask the s answers in the same order/);
    clean('CO1 two copies in different orders', copyOrderFaults('CO', [{ s: 'ver,vor,ver' }, { s: 'vor,ver,ver' }]));
    clean('CO2 a kind with one class only (no order to pass on)', copyOrderFaults('CO', [{ s: 'ver,ver' }, { s: 'ver,ver' }]));
    // page poisons: a real page, spoiled once (each against its clean page)
    const PAGES = [['G3-653', 2], ['G3-654', 2], ['G3-655', 2], ['G3-656', 1], ['G3-657', 1], ['G3-658', 2], ['G3-659', 1], ['G3-659', 3], ['G3-660', 3], ['G3-661', 3],
      ['G3-662', 3], ['G3-663', 2], ['G3-664', 2], ['G3-665', 3], ['G3-666', 3], ['G3-667', 3], ['G3-668', 2], ['G3-669', 3]];
    for (const [id, lv] of PAGES) clean(`PP0 the ${id} L${lv} page`, pageFaults(id, lv, buildPage(loadType(id), lv, 1)));
    const PP = (name, id, lv, fn, re) => { const b = buildPage(loadType(id), lv, 1); fn(b); judge(name, pageFaults(id, lv, b), re); };
    const setKey = (b, item, v) => { b.html = b.html.replace(new RegExp(`(data-l3-item="${item}"[^>]*?data-l3-key=")[^"]*"`), `$1${v}"`); };
    PP('PP1 a noun keyed with the wrong ending', 'G3-653', 2, (b) => setKey(b, 'm0', 'Falschheit'), /is keyed Falschheit/);
    PP('PP2 a right option moved', 'G3-653', 2, (b) => { b.html = b.html.replace(/data-l3-right="1"/, 'data-l3-right="0"'); }, /not one right option/);
    PP('PP3 a Präteritum form keyed wrong', 'G3-654', 2, (b) => setKey(b, 't0', 'x|y'), /is keyed x\|y/);
    PP('PP4 the story keyed with a weak past', 'G3-655', 2, (b) => setKey(b, 'story', 'gehte'), /the story is keyed gehte/);
    PP('PP5 a bubble that prints its helper', 'G3-656', 1, (b) => { b.html = b.html.replace(/<span class="l3-gap"[^>]*data-l3-gapkey="aux"[^>]*><\/span>/, 'habe'); }, /prints its helper/);
    PP('PP6 als keyed wie', 'G3-657', 1, (b) => { const m = /data-l3-item="(a\d)"[^>]*data-l3-key="(\w+)"/.exec(b.html); setKey(b, m[1], m[2] === 'als' ? 'wie' : 'als'); }, /the gate says (als|wie)/);
    PP('PP7 a feeling missing from the Wortspeicher', 'G3-658', 2, (b) => { b.html = b.html.replace(/data-l3-store="[^"]*"/, 'data-l3-store="die Langeweile"'); }, /is not in the Wortspeicher/);
    PP('PP8 a reordered sentence keyed in its old order', 'G3-659', 1, (b) => setKey(b, 'u0', 'Die Sonne scheint am Himmel.'), /is keyed Die Sonne scheint/);
    PP('PP9 a card missing from its sentence', 'G3-659', 1, (b) => { b.html = b.html.replace(/(data-l3-item="u0"[\s\S]*?data-l3-card=")(?!\.)[^"]+"/, '$1Mond"'); }, /are not its words/);
    PP('PP10 a question Prädikat at the wrong place', 'G3-660', 3, (b) => { const m = /data-l3-item="(p\d)"[^>]*data-l3-key="(\d)"/.exec(b.html); setKey(b, m[1], m[2] === '1' ? '2' : '1'); }, /the gate says [12]/);
    PP('PP11 an agreement keyed in the Grundform', 'G3-661', 3, (b) => { const m = /data-l3-item="(g\d)"[^>]*?data-l3-base="(\p{L}+)" data-l3-key="(\p{L}+)"/u.exec(b.html); setKey(b, m[1], m[3] === m[2] ? m[2].replace(/en$/, 't') : m[2]); }, /the gate says/);
    PP('PP12 a comma box before und', 'G3-662', 3, (b) => { b.html = b.html.replace(/data-l3-box="none"/, 'data-l3-box="comma"'); }, /boxes, .* commas|not the one before «und»/);
    PP('PP13 a speech with the wrong verb', 'G3-663', 2, (b) => { b.html = b.html.replace(/data-l3-verb="(\p{L}+)"/u, (m, v) => `data-l3-verb="${v === 'ruft' ? 'sagt' : 'ruft'}"`); }, /the gate says/);
    PP('PP14 a Begleitsatz keyed A where it stands behind', 'G3-664', 2, (b) => { const m = /data-l3-item="(a\d)"[^>]*data-l3-key="([AB])"/.exec(b.html); setKey(b, m[1], m[2] === 'A' ? 'B' : 'A'); }, /the gate says [AB]/);
    PP('PP15 a ja word keyed nein', 'G3-665', 3, (b) => { const m = /data-l3-item="(g\d)"[^>]*data-l3-key="(ja|nein)"/.exec(b.html); setKey(b, m[1], m[2] === 'ja' ? 'nein' : 'ja'); }, /the gate says (ja|nein)/);
    PP('PP16 the words to number already in order', 'G3-665', 3, (b) => { const $ = cheerio.load(b.html, null, false); const os = $('[data-l3-item^="o"]').toArray(); const ws = os.map((e) => $(e).attr('data-l3-word')).sort((x, y) => (abc(x) < abc(y) ? -1 : 1)); os.forEach((e, i) => { $(e).attr('data-l3-word', ws[i]); $(e).attr('data-l3-key', String(i + 1)); }); b.html = $.html(); }, /already stand in order/);
    PP('PP17 a Grundform keyed as the form', 'G3-666', 3, (b) => setKey(b, 'g0', 'ging'), /is keyed ging/);
    PP('PP18 a loanword sentence that names its word', 'G3-667', 3, (b) => { b.html = b.html.replace(/(data-l3-item="s0"[^>]*data-l3-key="(\p{L}+)"[^>]*>)/u, '$1$2 '); }, /names it|is not its own/u);
    PP('PP19 a mistake left out of the teacher page', 'G3-668', 2, (b) => { b.extra = b.extra.map((p) => Object.assign({}, p, { bodyHtml: p.bodyHtml.replace(/(Zeile \d+: )\S+ → \S+/, '$1xx') })); }, /teacher page misses/);
    PP('PP20 a mistake printed right', 'G3-668', 2, (b) => { b.html = b.html.replace(/(data-l3-err="([^"]+)" data-l3-wrong="[^"]+"[^>]*>)[^<]+/, '$1$2'); }, /is printed «/);
    PP('PP21 a sentence word already built', 'G3-669', 3, (b) => { const $ = cheerio.load(b.html, null, false); const s = $('[data-l3-item="s0"]'); const own = OWN_VERVOR[s.attr('data-l3-word')]; const bb = $('[data-l3-item="b0"]'); bb.find('[data-l3-brick="pre"]').text(own.slice(0, 3)); bb.attr('data-l3-word', own.slice(3)); bb.attr('data-l3-key', own); b.html = $.html(); }, /stands on the page already/);
    PP('PP36 one f/v word twice', 'G3-669', 3, (b) => { const $ = cheerio.load(b.html, null, false); const fs2 = $('[data-l3-item^="f"]'); fs2.eq(1).attr('data-l3-word', fs2.eq(0).attr('data-l3-word')); fs2.eq(1).attr('data-l3-key', fs2.eq(0).attr('data-l3-key')); b.html = $.html(); }, /the f\/v word .* twice on the page/);
    PP('PP23 a v word the page does not cover', 'G3-669', 3, (b) => { b.html = b.html.replace(', voll.', '.'); const $ = cheerio.load(b.html, null, false); const f0 = $('[data-l3-item^="f"]').first(); f0.attr('data-l3-word', 'ein _olles Glas'); f0.attr('data-l3-key', 'v'); b.html = $.html(); }, /no rule and no Merkwort on the page covers/);
    PP('PP22 French quotation marks', 'G3-663', 2, (b) => { b.html = b.html.replace('„', '«'); }, /French quotation marks/);
    // write-line width, both ways: a line shrunk below the answer fails; the line at exactly the answer's width passes
    const setW = (b, item, w) => { b.html = b.html.replace(new RegExp(`(data-l3-item="${item}"[\\s\\S]*?<svg[^>]*?width=")\\d+"`), `$1${w}"`); };
    PP('PP24 a Subjekt line too short for its subject', 'G3-661', 1, (b) => setW(b, 's0', 60), /the write line for «.*» is 60 px/);
    { const b = buildPage(loadType('G3-661'), 1, 1); const k = /data-l3-item="s0"[^>]*data-l3-key="([^"]+)"/.exec(b.html)[1]; setW(b, 's0', Math.ceil(k.length * HAND)); clean('PC24 a Subjekt line exactly as wide as its subject', pageFaults('G3-661', 1, b)); }
    PP('PP25 a Höchststufe line too short', 'G3-657', 1, (b) => { b.html = b.html.replace(/(data-l3-write="sup"[^>]*>\s*<svg[^>]*?width=")\d+"/, '$1110"'); }, /the write line for «am .*» is 110 px/);
    PP('PP26 an open line too short', 'G3-654', 3, (b) => { b.html = b.html.replace(/(data-l3-write="line0"[^>]*>\s*<svg[^>]*?width=")\d+"/, '$1300"'); }, /open write line line0 is 300 px/);
    // the Subjektfrage carries the verb, both ways
    PP('PP27 a Subjektfrage without its verb', 'G3-661', 2, (b) => { b.html = b.html.replace(/(<[^>]*data-l3-ask="1"[^>]*>)Wer oder was [^<]+\?/, '$1Wer oder was?'); }, /asks «Wer oder was\?»/);
    PP('PP28 a Subjektfrage in the plural', 'G3-661', 1, (b) => { b.html = b.html.replace(/(<[^>]*data-l3-ask="1"[^>]*>)Wer oder was [^<]+\?/, '$1Wer oder was schlafen?'); }, /asks «Wer oder was schlafen\?»/);
    // a question never keyed with another verb (page)
    PP('PP29 a question gap keyed schimpft', 'G3-664', 1, (b) => { const $ = cheerio.load(b.html, null, false); const f0 = $('[data-l3-item^="f"]').first(); f0.attr('data-l3-word', 'Die Nachbarin ___ böse: „Wer hat den Müll hier liegen lassen?“'); f0.attr('data-l3-key', 'schimpft'); b.html = $.html(); }, /the question «Wer hat den Müll hier liegen lassen\?» is keyed schimpft/);
    // Stufe 1 of G3-664 shows A and B, both ways
    PP('PP30 Stufe 1 colours only A', 'G3-664', 1, (b) => { const $ = cheerio.load(b.html, null, false); $('[data-l3-colour]').each((i, e) => { const y = B0.REDE.ab.find((z) => z[2] === $(e).attr('data-l3-word')); $(e).attr('data-l3-pat', 'A'); $(e).find('.l3-sent').text(ownFormA(y[0], y[1], y[2])); }); b.html = $.html(); }, /Stufe 1 colours only A/);
    PP('PP31 a box without B', 'G3-664', 1, (b) => { b.html = b.html.replace(/data-l3-pattern="B"/, 'data-l3-pattern="A"'); }, /the box does not show A and B/);
    PP('PP32 Stufe 1 without the rewrite', 'G3-664', 1, (b) => { b.html = b.html.replace(/data-l3-item="w0"/, 'data-l3-noitem="w0"'); }, /never puts a Begleitsatz behind/);
    // the Fehlerdetektiv step counts
    PP('PP33 a missing full stop at Stufe 1', 'G3-668', 1, (b) => { b.html = b.html.replace(/data-l3-err="([^".]+)" data-l3-wrong="[^"]+"/, (m, r) => `data-l3-err="${r}." data-l3-wrong="${r}"`); }, /1 missing full stops and 0 Merkwort mistakes/);
    PP('PP34 the teacher page without the reason', 'G3-668', 2, (b) => { b.extra = b.extra.map((p) => Object.assign({}, p, { bodyHtml: p.bodyHtml.replace(/ – [^)]+\)/g, ')') })); }, /does not say why/);
    // an als/wie sentence that prints a form the page asks for
    PP('PP35 als/wie prints an asked form', 'G3-657', 1, (b) => { const $ = cheerio.load(b.html, null, false); const w = $('[data-l3-item^="w"]').first().attr('data-l3-word'); const a0 = $('[data-l3-item^="a"]').first(); a0.find('.l3-sent').first().prepend(OWN_STEIG[w][0] + ' '); b.html = $.html(); }, /prints .*, a form the page asks for/);
    // tell poisons: the pooled places, spoiled once
    const pick = (re) => Object.keys(tells).find((n) => re.test(n));
    const tA = pick(/G3-657 L1/), tR = pick(/G3-653 L2/), tB = pick(/G3-664 L2/);
    if (tA) { clean(`PT0 the tells of ${tA}`, tellFaults(tA, tells[tA], 'steigerung')); const ks = JSON.parse(JSON.stringify(tells[tA].keysAt)); ks['a#0'] = ks['a#0'].map(() => 'wie'); judge('PT1 the first als/wie sentence always wie', tellFaults(tA, Object.assign({}, tells[tA], { keysAt: ks }), 'steigerung'), /place a#0 holds wie/); judge('PT2 nearly every als/wie answer als', tellFaults(tA, Object.assign({}, tells[tA], { kinds: { a: tells[tA].kinds.a.map((v, i) => (i % 10 ? 'als' : v)) } }), 'steigerung'), /of the a answers are als/); }
    if (tR) { clean(`PT3 the tells of ${tR}`, tellFaults(tR, tells[tR], 'nachsilben')); judge('PT4 the right ending always first', tellFaults(tR, Object.assign({}, tells[tR], { firstRight: tells[tR].firstRight.map(([i, n, k]) => [0, n, k]) }), 'nachsilben'), /right option stands at place 1/); }
    if (tB) { clean(`PT5 the tells of ${tB}`, tellFaults(tB, tells[tB], 'begleitsatz')); const ks = JSON.parse(JSON.stringify(tells[tB].keysAt)); ks['a#1'] = ks['a#1'].map(() => 'B'); judge('PT6 the second sentence always B', tellFaults(tB, Object.assign({}, tells[tB], { keysAt: ks }), 'begleitsatz'), /place a#1 holds B/); }
    console.log(`poisons: ${killed}/${poisons} killed`);
  }

  // 5. render
  let swept = 0;
  if (!NO_RENDER) {
    const puppeteer = require(require.resolve('puppeteer', { paths: [WG] }));
    const { renderInstance } = require(path.join(WG, 'render', 'render-instance.js'));
    const OUTD = path.join(require('os').tmpdir(), 'verify-f-de-3a');
    fs.mkdirSync(OUTD, { recursive: true });
    const browser = await puppeteer.launch({ headless: 'new' });
    const page = await browser.newPage();
    const swap = async (html) => { await page.evaluate((h) => { document.querySelector('main.ws-body').innerHTML = h; }, html); await page.evaluate(() => Promise.all([...document.images].map((im) => (im.complete ? 1 : new Promise((r) => { im.onload = im.onerror = r; }))))); await page.evaluate(() => document.fonts.ready.then(() => 1)); };
    try {
      for (const id of IDS) {
        const t = loadType(id);
        for (const lv of [1, 2, 3]) {
          for (let v = 1; v <= (QUICK ? 1 : 2); v++) {
            const strings = withLevelInstruction(resolveStrings(id, 'de', t), id, lv, 'de');
            const base = `${id}-L${lv}-v${v}`;
            let r; try { r = await renderInstance({ type: t, theme: null, difficulty: lv, locale: 'de', strings, variant: v, page, outDir: OUTD, baseName: base }); } catch (e) { ok(false, `${base}: ${e.message}`); continue; }
            const bad = [].concat(r.qa.lints || [], r.qa.verify || []);
            ok(!bad.length, `${base}: ${bad.slice(0, 3).join(' | ')}`);
            for (const x of fs.readdirSync(OUTD).filter((n) => n.startsWith(base))) try { fs.unlinkSync(path.join(OUTD, x)); } catch (e) {}
          }
          // the layout sweep: every distinct page of seeds 1..SWEEP in the rendered page, judged by the type's verify
          const seenS = new Set(); const faults = [];
          for (let s = 1; s <= SWEEP; s++) {
            const b = buildPage(t, lv, s); const h = crypto.createHash('sha1').update(b.html).digest('hex'); if (seenS.has(h)) continue; seenS.add(h);
            await swap(b.html);
            for (const x of await t.verify(page)) faults.push(`seed ${s}: ${x}`);
          }
          swept += seenS.size;
          ok(!faults.length, `${id} L${lv} layout sweep (${seenS.size} distinct): ${faults.slice(0, 4).join(' | ')}`);
        }
        process.stdout.write(id + ' ');
      }
      // render poisons: a page spoiled in the browser must fail its verify
      if (!NO_POISON) {
        let t, base;
        const set = async (id, lv, v) => { t = loadType(id); const strings = withLevelInstruction(resolveStrings(id, 'de', t), id, lv, 'de'); await renderInstance({ type: t, theme: null, difficulty: lv, locale: 'de', strings, variant: v, page, outDir: OUTD, baseName: 'poison-' + id }); base = await page.evaluate(() => document.querySelector('main.ws-body').innerHTML); clean(`PR0 the clean ${id} L${lv} page`, await t.verify(page)); };
        const RP = async (name, fn, re) => { await swap(base); await page.evaluate(fn); judge(name, await t.verify(page), re); };
        await set('G3-662', 1, 1);
        await RP('PR1 a picture shrunk to 20 px', () => { const im = document.querySelector('[data-l3-pic]'); im.style.width = '20px'; im.style.height = '20px'; }, /a picture 20 px wide/);
        await RP('PR2 an empty band', () => { const z = document.querySelectorAll('[data-l3-zone]'); z[z.length - 1].style.marginTop = '260px'; }, /empty band|stack|below the body|under the footer/);
        await RP('PR3 two right options in one item', () => { document.querySelectorAll('[data-l3-item]').forEach((it) => it.querySelectorAll('[data-l3-opt]').forEach((o) => { o.dataset.l3Right = '1'; })); document.querySelector('[data-l3-item]').insertAdjacentHTML('beforeend', '<span data-l3-opt="x" data-l3-right="1"></span><span data-l3-opt="y" data-l3-right="1"></span>'); }, /not one right option/);
        await RP('PR4 an item without its key', () => { document.querySelector('[data-l3-item]').dataset.l3Key = ''; }, /no key/);
        await set('G3-655', 2, 1);
        await RP('PR5 a memory word against its cutting line', () => { const c = document.querySelector('[data-l3-card] .l3-sent'); c.textContent = 'schwimmenschwimmen'; }, /touches its cutting line|too narrow for its word|runs out of its box/);
        await set('G3-659', 1, 1);
        await RP('PR6 a one-line text out of its box', () => { const s = document.querySelector('.l3-head'); s.style.whiteSpace = 'nowrap'; s.textContent += ' und noch viel mehr Worte, die nicht mehr in die Zeile passen und immer weiter und weiter gehen'; }, /runs out of its box/);
        await set('G3-668', 2, 1);
        await RP('PR7 the teacher text below 15 px', () => { document.querySelector('[data-lcs-extra-page] [data-l3-teacher]').style.fontSize = '12px'; }, /below 15 px/);
        await RP('PR8 the teacher page into its footer', () => { document.querySelector('[data-lcs-extra-page] [data-l3-teacherpage]').style.paddingTop = '900px'; }, /runs into its footer/);
        await set('G3-663', 1, 1);
        await RP('PR10 a mark to trace at text size', () => { document.querySelector('[data-l3-trace]').style.fontSize = '18px'; }, /a mark to trace below 30 px/);
        await set('G3-667', 1, 1);
        await RP('PR9 one spot gap narrower than the others', () => { document.querySelector('[data-l3-gapkey="spot"]').style.width = '20px'; }, /gaps have .* px on one page/);
      }
    } finally { await browser.close(); try { fs.rmSync(OUTD, { recursive: true, force: true }); } catch (e) {} }
    console.log(`\nrender + layout sweep: ${swept} distinct pages (seeds 1..${SWEEP})`);
  }
  console.log(`\n${fails.length ? 'FAIL' : 'PASS'} — ${pass} assertions passed, ${fails.length} failed (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  for (const x of fails.slice(0, Number(process.env.GATE_SHOW || 60))) console.log('  ✗ ' + x);
  process.exit(fails.length ? 1 : 0);
})();
