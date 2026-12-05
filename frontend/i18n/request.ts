import { getRequestConfig } from 'next-intl/server';
import { SUPPORTED_LOCALES, DEFAULT_LOCALE, LOCALE_NAMES, type SupportedLocale } from '@/config/locales';

// Re-export for backward compatibility
export const locales = SUPPORTED_LOCALES;
export type Locale = SupportedLocale;
export const defaultLocale = DEFAULT_LOCALE;
export const localeNames = LOCALE_NAMES;

// Deep-merge two message trees. Keys present in `override` win; keys
// only present in `base` survive. Used so a locale's messages file can
// omit namespaces still being recreated per-language — the EN baseline
// fills the gap rather than rendering raw `t('foo.bar')` keys to the
// user. (Initial use: homepageV3 namespace ships EN-first; other
// locales' commissions add their namespace later — until then they
// render EN, NOT raw keys.)
function deepMerge(base: Record<string, unknown>, override: Record<string, unknown>): Record<string, unknown> {
  const result: Record<string, unknown> = { ...base };
  for (const [key, value] of Object.entries(override)) {
    if (
      value !== null &&
      typeof value === 'object' &&
      !Array.isArray(value) &&
      typeof result[key] === 'object' &&
      result[key] !== null &&
      !Array.isArray(result[key])
    ) {
      result[key] = deepMerge(result[key] as Record<string, unknown>, value as Record<string, unknown>);
    } else {
      result[key] = value;
    }
  }
  return result;
}

// The merged tree per locale, built once per process (2026-12-05). The merge copies the whole
// 370 KB EN tree; React's request cache dedupes it only inside one page render, so code that
// runs outside a render (the sitemap rebuild) re-merged it on every call and froze the server.
// Message files change only with a deploy (a new process), so this is exact. Callers never
// mutate `messages`.
const mergedMessagesCache = new Map<string, Record<string, unknown>>();

export default getRequestConfig(async ({ locale }) => {
  const currentLocale = locale || defaultLocale;

  const baseMessages = (await import(`../messages/${defaultLocale}.json`)).default as Record<string, unknown>;

  if (!locales.includes(currentLocale as SupportedLocale)) {
    return { locale: defaultLocale, messages: baseMessages };
  }

  if (currentLocale === defaultLocale) {
    return { locale: defaultLocale, messages: baseMessages };
  }

  try {
    let merged = mergedMessagesCache.get(currentLocale);
    if (!merged) {
      const localeMessages = (await import(`../messages/${currentLocale}.json`)).default as Record<string, unknown>;
      merged = deepMerge(baseMessages, localeMessages);
      mergedMessagesCache.set(currentLocale, merged);
    }
    return {
      locale: currentLocale,
      messages: merged,
    };
  } catch {
    return { locale: defaultLocale, messages: baseMessages };
  }
});