/**
 * emit/manifest.js — build the publish-contract manifest.json for a rendered
 * printable worksheet instance (schema 1.1, printable_only).
 *
 * Contract notes (verified against scripts/publish-cli/):
 * - exercise_type = the collapsed family key (taxonomy-registered, Gate-1);
 *   generator.app mirrors it (publish.js appConfig fallback + selfMeta).
 * - variant_id = compact lowercase type id ('k002') — slug tail only; gains a
 *   '-N' suffix for variant >1 (the variant axis — N distinct worksheets of one
 *   type+theme+difficulty; v1 unchanged).
 * - exercise_mode: d2 → null (default-mode-emits-null §17.8.5), d1 → 'easy',
 *   d3 → 'hard' (both registered ×11 in axes.exercise-mode).
 * - age_range derives from the catalog id prefix (K/G1/G2/G3) and is emitted
 *   BOTH top-level (substitute.js / og-images / publish.js DB row) and under
 *   metadata (pdf-metadata / republish-seo readers).
 * - theme uses the AXIS-KEY form (spaces → underscores: 'animals bw' →
 *   'animals_bw') so declared theme, exercises[0].image.theme, AND
 *   parseThemeFromImagePath(path) all agree at the §15.16 gate.
 */
'use strict';
const { unitKey } = require('../lib/unit-axis.js');

const SCHEMA_VERSION = '1.1';
const MODE_BY_DIFFICULTY = { 1: 'easy', 2: null, 3: 'hard' };
const AGE_BY_ID_PREFIX = { K: '5-7', G1: '6-8', G2: '7-9', G3: '8-10' };

/** 'animals bw' → 'animals_bw' (taxonomy axes.theme key form). */
function themeAxisKey(cacheTheme) {
  if (!cacheTheme) return null;
  return String(cacheTheme).trim().toLowerCase().replace(/\s+/g, '_');
}

function ageRangeForSpec(spec, locale, band, unitBand) {
  // the unit's OWN band first (2026-12-22: Swedish, Dutch and Norwegian books of årskurs 2 / groep 4 / 2. trinn were titled as first grade)
  if (unitBand && AGE_BY_ID_PREFIX[unitBand]) return AGE_BY_ID_PREFIX[unitBand];
  // a type whose band differs in one language (2026-12-09: the German Lesehefte are Klasse-1 books, the English ones K)
  if (locale && spec.ageRangeByLocale && spec.ageRangeByLocale[locale]) return spec.ageRangeByLocale[locale];
  // a unit with a band of its own (2026-12-13: an English reader of a grade-1 set is a G1 book): that band's age range
  if (band && band !== spec.gradeBand && AGE_BY_ID_PREFIX[band]) return AGE_BY_ID_PREFIX[band];
  const prefix = String(spec.id).split('-')[0];
  const age = AGE_BY_ID_PREFIX[prefix];
  if (!age) throw new Error('manifest: unknown id prefix for ' + spec.id);
  return age;
}

function variantIdForSpec(spec) {
  return String(spec.id).toLowerCase().replace(/-/g, '');
}

/**
 * Scrape the rendered page HTML for image-cache references and resolve them
 * to {noun, vocabKey} via the cache manifest. Captures themes, themes-512,
 * and silhouettes paths (file:// URLs percent-encode spaces).
 */
function scrapeImagesUsed(html, cacheManifest) {
  const re = /cache\/(themes(?:-512)?|silhouettes)\/([^/"']+)\/([^/"']+\.(?:webp|png))/g;
  const seen = new Set();
  const out = [];
  let m;
  while ((m = re.exec(html)) !== null) {
    const theme = decodeURIComponent(m[2]);
    const file = decodeURIComponent(m[3]);
    const noun = file.replace(/@3x\.(webp|png)$/i, '').replace(/\.(webp|png)$/i, '');
    const key = theme + '/' + noun;
    if (seen.has(key)) continue;
    seen.add(key);
    const themeEntry = cacheManifest.themes[theme];
    const nounEntry = themeEntry && themeEntry.nouns[noun];
    out.push({
      theme: theme,
      noun: noun,
      vocabKey: (nounEntry && nounEntry.vocabKey) || null,
    });
  }
  return out;
}

/**
 * @param {object} o {spec, cacheTheme (cache form, null for themeless),
 *   difficulty, locale, deckId, generatedAt, strings, imagesUsed
 *   ([{theme, noun, vocabKey}] from scrapeImagesUsed)}
 */
function buildManifest(o) {
  const { spec, difficulty, locale, deckId, generatedAt, strings } = o;
  const variant = o.variant || 1;
  const themeKey = themeAxisKey(o.cacheTheme);
  // the band of the unit, where the type gives each unit its own (spec.gradeBandOfUnit; absent = the type's band)
  const unitBand = (o.unit && typeof spec.gradeBandOfUnit === 'function' && spec.gradeBandOfUnit(o.unit, locale)) || null;
  const band = unitBand || spec.gradeBand;
  const ageRange = ageRangeForSpec(spec, locale, band, unitBand);
  const imagesUsed = o.imagesUsed || [];

  // images_used: clean vocab-resolvable paths (/images/<themeKey>/<noun>.webp)
  // — deck-rich-alt imagePathToVocabKey takes the basename, so the noun (with
  // its trailing-number variant stripped by the composer) is the key surface.
  const imagePaths = imagesUsed.map(function (img) {
    return '/images/' + themeAxisKey(img.theme) + '/' + img.noun + '.webp';
  });
  const vocabulary = imagesUsed
    .map(function (img) { return img.vocabKey; })
    .filter(function (v, i, a) { return v && a.indexOf(v) === i; });

  // exercises[0].image drives the §15.16 theme gate (declared vs primary vs
  // path). Themeless types emit [] — legitimate-null CLEAN.
  const exercises = themeKey && imagePaths.length
    ? [{ image: { path: imagePaths[0], theme: themeKey } }]
    : [];

  const manifest = {
    schema_version: SCHEMA_VERSION,
    printable_only: true,
    deck_id: deckId,
    generated_at: generatedAt,
    generator: {
      app: spec.exerciseType,
      app_version: 'worksheet-gen/1.0',
      bundle_version: null,
    },
    language: locale,
    content_language: null,
    content_language_name: null,
    exercise_type: spec.exerciseType,
    exercise_mode: MODE_BY_DIFFICULTY[difficulty] !== undefined ? MODE_BY_DIFFICULTY[difficulty] : null,
    settings: {
      worksheet_type: spec.id,
      grade_band: band,
      difficulty: difficulty,
    },
    theme: themeKey,
    age_range: ageRange,
    metadata: { age_range: ageRange },
    title: strings ? { [locale]: strings.title } : {},
    images_used: imagePaths,
    vocabulary: vocabulary,
    exercises: exercises,
    assets: {
      html: 'deck.html',
      pdf: 'printable.pdf',
      answer_key_pdf: null,
      thumbnail: 'thumbnail.png',
    },
    content_family_id: null,
    // variant_id is appended BARE to the slug seed (slug.js deriveSeedFromManifest)
    // and (via deck-html.js) drives the "Set N" title/description disambiguator —
    // so variant >1 yields a unique deterministic slug/title/desc, clearing the
    // §17.8.17 uniqueness HALT gates. variant 1 keeps the legacy compact type id.
    // the unit joins the slug tail ONLY when the wave allows (Level Set: many units per type; nt2-G sets unitInSlug:false —
    // one pinned unit per face per locale, and the landing's canonicalDeckSlug is <family>-<id>). The deckId keeps the unit.
    variant_id: (variant > 1 ? variantIdForSpec(spec) + '-' + variant : variantIdForSpec(spec)) + (o.unit && o.unitInSlug !== false ? '-' + unitKey(o.unit) : ''),
    variant: variant,
    seo_trace: null,
  };
  // unit axis (nt20-C): the key exists ONLY when a unit is configured — manifest bytes unchanged otherwise
  if (o.unit) manifest.unit = o.unit;
  // do-not-index marker (Level Set programme, publish-cli/noindex-marker.js):
  // the key exists ONLY for a wave that sets "indexable": false — manifest
  // bytes of every other wave are unchanged.
  if (o.indexable === false) manifest.indexable = false;
  // screen version + answer key (Level Set 2026-09-27): keys exist ONLY for an interactive
  // wave — every other manifest is byte-identical. printable_only stays true: publish-cli's
  // printable path is unchanged, and publish.js places an answer-key.pdf whenever the ZIP has one.
  if (o.interactive) {
    manifest.interactive = { kind: o.interactive.kind };
    // a book read page by page has no answer key (kind 'page-turn', the readers 2026-11-22)
    if (o.interactive.kind !== 'page-turn') manifest.assets.answer_key_pdf = 'answer-key.pdf';
  }
  // Round-trip check (catalog-export.js convention): must JSON-serialize cleanly.
  JSON.parse(JSON.stringify(manifest));
  return manifest;
}

module.exports = {
  buildManifest,
  scrapeImagesUsed,
  themeAxisKey,
  ageRangeForSpec,
  variantIdForSpec,
  MODE_BY_DIFFICULTY,
  SCHEMA_VERSION,
};
