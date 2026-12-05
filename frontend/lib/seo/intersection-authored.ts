import { getTranslations } from 'next-intl/server';
import { intersectionOverrideAuthored } from '@/lib/seo/topic-overrides';

/**
 * SEO RESCUE Part 2 W1 — single source of truth for "is this 2-axis topic
 * intersection genuinely unique (authored), or thin generic-template?".
 *
 * An intersection page is GENUINELY UNIQUE iff it has authored `topicProse` OR
 * `topicMeta` for the locale, keyed by the §16.7.2 sorted-axis-key convention
 * (`[k1,k2].sort().join('__')`). ~96% of the 17,670 live intersections have
 * NEITHER — they fall to the generic ICU template (`composeIntersectionDescription`)
 * and read as near-duplicates to Google (they dominate the GSC "not indexed"
 * long tail). This predicate gates: (a) the [secondary] route's noindex branch,
 * (b) sitemap shard-2 emission — so the two cannot drift. Authoring a single
 * `topicProse.<sorted>` / `topicMeta.<sorted>` key re-promotes a pair (indexed +
 * back in the sitemap) with NO code change; removing it reverts.
 *
 * Mirrors the miss-detection in the route's getIntersectionProse/getIntersectionMeta
 * (rejects both next-intl miss forms: bare-key and namespaced-path).
 */
// One translator per (locale, namespace) for the life of the process.
// 2026-12-05: the sitemap calls this ~17,700 pairs x 2 namespaces x up to 11 locales, and a
// sitemap route has no React request cache, so every getTranslations() call re-ran the whole
// next-intl config — a deep merge of the 370 KB en.json with the locale file. That froze the
// server for 9-44 s at each background sitemap rebuild (freeze recorder profile, 18:19 UTC:
// 80 % of samples in that merge). Messages only change with a deploy (a new process), so
// keeping the translator is exact. A namespace that fails to load is cached as null (= the
// old catch branch: "not authored via this namespace").
type Translator = Awaited<ReturnType<typeof getTranslations>>;
const translatorCache = new Map<string, Promise<Translator | null>>();
function translatorFor(locale: string, ns: 'topicProse' | 'topicMeta'): Promise<Translator | null> {
  const key = `${locale}\u0000${ns}`;
  let p = translatorCache.get(key);
  if (!p) {
    p = getTranslations({ locale, namespace: ns }).then(
      (t) => t as Translator,
      () => null,
    );
    translatorCache.set(key, p);
  }
  return p;
}

export async function intersectionIsAuthored(
  locale: string,
  axisKey1: string,
  axisKey2: string,
): Promise<boolean> {
  // Demand-keyed override file (topic-seo-overrides content JSON) — the
  // 2026-07 long-tail program authors intersection flips there (server-only
  // fs content, not messages, to avoid RSC flight-payload bloat). Substantive
  // entries (prose/metaDescription) count as authored; title-only do not.
  if (intersectionOverrideAuthored(locale, axisKey1, axisKey2)) return true;
  const sorted = [axisKey1, axisKey2].sort().join('__');
  for (const ns of ['topicProse', 'topicMeta'] as const) {
    try {
      const t = await translatorFor(locale, ns);
      if (!t) continue;
      // has() first — this runs for every (pair × ns × locale) while a sitemap
      // shard renders; a bare t() miss logs a full MISSING_MESSAGE stack each
      // time (2026-09-11: ~38k/hour — the pm2 error log's entire growth).
      if (!t.has(sorted)) continue;
      const v = t(sorted);
      if (v && v !== sorted && v !== `${ns}.${sorted}`) return true;
    } catch {
      // namespace absent for this locale → not authored via this namespace
    }
  }
  return false;
}
