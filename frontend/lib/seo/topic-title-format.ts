/**
 * R14c (SEO Part 6): per-locale casing + French elision for the topic-page
 * <title> + <h1>. Mirrors the deck-side rules in
 * scripts/publish-cli/build-seo-head.js composeTitle (segmentCasing 'sentence'
 * + ofTypeElision) so topic titles read naturally in Romance + Dutch:
 *   fr  "Fiches de Addition" → "Fiches d'addition"  (sentence-case + elide)
 *   es  "Hojas de trabajo de Suma" → "…de suma"     (sentence-case)
 *   it  "Schede di Addizione" → "Schede di addizione"
 *   pt  "Atividades de Soma" → "Atividades de soma"
 *   nl  "Werkbladen voor Optellen" → "…voor optellen"
 *   en/de/Nordic: unchanged (cap-first).
 *
 * Casing (lowercasing) is applied ONLY to the exercise-type axis — math/literacy
 * common nouns that are always safe to lowercase mid-sentence. Theme +
 * educational-level topics keep cap-first so proper-noun themes (Halloween,
 * Noël) and acronym levels (CP, CE1, Groep 3) are never mangled. French elision
 * is pure grammar — applied for ANY axis wherever a "de {vowel}" sequence
 * appears, so "Fiches de École" → "Fiches d'École" too.
 */

// Vowel/h set verbatim from build-seo-head.js:198 (h covers "d'Histoire").
const VOWEL_INITIAL = /^[aeiouhàâäéèêëíïîôöòûüù]/i;

// Locales whose deck-side title config uses segmentCasing:'sentence'.
const SENTENCE_CASE_LOCALES = new Set(['fr', 'es', 'it', 'pt', 'nl']);
// Locales with ofTypeElision:true (connector "de" → "d'" before a vowel).
const ELIDE_LOCALES = new Set(['fr']);

/**
 * Names the "worksheets of X" template cannot carry (2026-12-24): "Fiches de les contraires", "Schede di arrotondare i
 * numeri", "Lebensräume der Tiere-Arbeitsblätter", "Labyrinter-arbetsblad" are all wrong. Those read "Les contraires :
 * fiches", "Lebensräume der Tiere: Arbeitsblätter": the same words in the same order, joined correctly. Germanic languages
 * and Finnish: every exercise-type name (a compound needs a joint form the name does not carry). Romance languages and
 * Dutch: a name that starts with an article or a verb. A name that says "worksheet" itself (`own`) stands alone.
 */
const COLON_FORM: Record<string, { word: string; when: RegExp; own: RegExp }> = {
  de: { word: 'Arbeitsblätter', when: /./, own: /bl(a|ä)tt/i },
  sv: { word: 'arbetsblad', when: /./, own: /blad/i },
  no: { word: 'arbeidsark', when: /./, own: /ark\b/i },
  da: { word: 'arbejdsark', when: /./, own: /ark\b/i },
  fi: { word: 'tehtäviä', when: /./, own: /tehtäv/i },
  fr: { word: 'fiches', when: /^(le|la|les|lis|lire|compter|c'est|découper|arrondir|apprendre|flotte|apparier|trier|devine|trouve)\s/i, own: /^fiches?\b/i },
  it: { word: 'schede', when: /^(ritaglia|contare|mi|arrotondare|galleggia|abbina|ordina|indovina|trova)\s/i, own: /^sched[ae]\b/i },
  es: { word: 'hojas de trabajo', when: /^(el|la|los|las|todo|lee|completa|flota|busca|cómo|adivina|encuentra)\s/i, own: /^(fichas?|hojas?)\b/i },
  pt: { word: 'atividades', when: /^(o|a|os|as|pinte|ligue|leia|escreva|quem|tudo|como|complete|adivinhe|encontre|qual)\s/i, own: /^atividades?\b/i },
  nl: { word: 'werkbladen', when: /^(de of|lees|schrijf|dit ben|hij,|zoek|welke|van)\s/i, own: /werkblad/i },
};

function capFirst(s: string): string {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function formatTopicForTitle(locale: string, topic: string, intent?: string): string {
  if (!topic) return topic;
  if (intent === 'exerciseType' && SENTENCE_CASE_LOCALES.has(locale)) {
    return topic.toLocaleLowerCase(locale);
  }
  return capFirst(topic);
}

/**
 * Render a topic title from a next-intl translator + key, applying per-locale
 * casing + French "de {vowel}" → "d'{vowel}" elision. Passing (t, key) lets one
 * helper serve both topicPage.meta.title and topicPage.heading.<intent> (h1).
 */
export function renderTopicTitle(
  locale: string,
  t: (key: string, params: Record<string, string>) => string,
  key: string,
  topic: string,
  intent?: string,
): string {
  const colon = COLON_FORM[locale];
  if (intent === 'exerciseType' && colon && topic && colon.own.test(topic)) return capFirst(topic);
  if (intent === 'exerciseType' && colon && topic && colon.when.test(topic)) {
    const joint = topic.includes(':') ? ' – ' : locale === 'fr' ? '\u00a0: ' : ': ';
    return capFirst(topic) + joint + colon.word;
  }
  const formatted = formatTopicForTitle(locale, topic, intent);
  let out = t(key, { topic: formatted });
  if (ELIDE_LOCALES.has(locale) && VOWEL_INITIAL.test(formatted)) {
    out = out.replace(new RegExp('\\bde (' + escapeRegExp(formatted) + ')', 'g'), "d'$1");
  }
  return out;
}

/**
 * The class or stage inside a sentence (2026-12-24): "pour le CP", "für die 1. Klasse", "1. luokalle". The taxonomy name is a
 * heading ("CP (cours préparatoire)") and reads wrongly after a preposition. Keys: preschool … grade-3.
 */
const LEVEL_IN_SENTENCE: Record<string, [string, string, string, string, string]> = {
  de: ['die Vorschule', 'den Kindergarten', 'die 1. Klasse', 'die 2. Klasse', 'die 3. Klasse'],
  fr: ['la petite et la moyenne section', 'la grande section', 'le CP', 'le CE1', 'le CE2'],
  sv: ['förskolan', 'förskoleklass', 'årskurs 1', 'årskurs 2', 'årskurs 3'],
  no: ['barnehagen (3–5 år)', 'de eldste barna i barnehagen', '1. trinn', '2. trinn', '3. trinn'],
  da: ['børnehaven', 'børnehaveklassen', '1. klasse', '2. klasse', '3. klasse'],
  nl: ['peuters', 'kleuters', 'groep 3', 'groep 4', 'groep 5'],
  fi: ['varhaiskasvatukseen', 'esiopetukseen', '1. luokalle', '2. luokalle', '3. luokalle'],
  it: ['la scuola dell’infanzia (3-5 anni)', 'l’ultimo anno della scuola dell’infanzia', 'la classe prima', 'la classe seconda', 'la classe terza'],
  es: ['preescolar', 'kínder', 'primero de primaria', 'segundo de primaria', 'tercero de primaria'],
  pt: ['a educação infantil (3 a 5 anos)', 'o último ano da educação infantil', 'o 1º ano', 'o 2º ano', 'o 3º ano'],
};
const LEVEL_KEYS = ['preschool', 'kindergarten', 'grade-1', 'grade-2', 'grade-3'];

export function nameInSentence(locale: string, axisKey: string | undefined, name: string): string {
  const i = axisKey ? LEVEL_KEYS.indexOf(axisKey) : -1;
  return (i >= 0 && LEVEL_IN_SENTENCE[locale]?.[i]) || name;
}
