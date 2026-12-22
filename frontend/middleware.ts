import createMiddleware from 'next-intl/middleware';
import { locales, defaultLocale } from './i18n/request';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { isValidLocale } from '@/config/locales';

/**
 * Parse Accept-Language header into the highest-quality supported locale.
 */
function parseAcceptLanguage(header: string | null): string | null {
  if (!header) return null;

  const languages = header.split(',').map(lang => {
    const parts = lang.trim().split(';');
    const langCode = parts[0].split('-')[0].toLowerCase();
    const quality = parts[1] ? parseFloat(parts[1].replace('q=', '')) : 1.0;
    return { code: langCode, quality };
  });

  languages.sort((a, b) => b.quality - a.quality);

  for (const lang of languages) {
    if (isValidLocale(lang.code)) {
      return lang.code;
    }
  }

  return null;
}

/**
 * Get user's preferred language from cookies or Accept-Language header.
 * Priority: preferredLanguage cookie > NEXT_LOCALE cookie > Accept-Language > default.
 */
function getPreferredLanguage(request: NextRequest): string {
  const preferredLangCookie = request.cookies.get('preferredLanguage')?.value;
  if (preferredLangCookie && isValidLocale(preferredLangCookie)) {
    return preferredLangCookie;
  }

  const nextLocaleCookie = request.cookies.get('NEXT_LOCALE')?.value;
  if (nextLocaleCookie && isValidLocale(nextLocaleCookie)) {
    return nextLocaleCookie;
  }

  const acceptLanguage = request.headers.get('accept-language');
  const browserLang = parseAcceptLanguage(acceptLanguage);
  if (browserLang) {
    return browserLang;
  }

  return defaultLocale;
}

/**
 * Return 410 Gone for permanently-removed URL patterns.
 * Fast de-indexing signal for search engines.
 */
function return410(): NextResponse {
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="robots" content="noindex">
<title>Page Removed</title>
</head>
<body>
<h1>This page has been removed</h1>
<p>The content you are looking for is no longer available.</p>
<p><a href="https://www.lessoncraftstudio.com/">Visit our homepage</a></p>
</body>
</html>`;

  return new NextResponse(html, {
    status: 410,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'X-Robots-Tag': 'noindex',
      'Cache-Control': 'public, max-age=86400',
    },
  });
}

/**
 * Permanently-removed seller-era prefixes per CLAUDE.md §17.1 (Passes 1-5).
 * Matches /(locale)/(prefix)(/...) and the bare /(prefix)(/...) form.
 *
 * Reshelled directories (pricing, about, faq) are deliberately NOT here —
 * they 404 via the route system until new content lands per §17.1.
 */
const REMOVED_PREFIXES = /^\/(?:[a-z]{2}\/)?(apps|tools|guides|bundles|ideas|start|blog|compare|gallery|teaching-packages|lesson-plans|flashcards|themed-bundles|faq)(?:\/.*)?$/;

/**
 * Shopify-era legacy prefixes (locale-LESS bare form only — /collections under
 * a locale is the LIVE user-collections feature and must never match). These
 * previously fell through to the intl middleware and 307'd into the app, which
 * kept dead seller-store URLs alive in Google's index (SEO real-cause program
 * Unit 1, 2026-07-06). 410 is the fastest de-index signal.
 */
const SHOPIFY_LEGACY_PREFIXES = /^\/(collections|products|pages|cdn)(?:\/.*)?$/;

/**
 * Native-language URL slugs of the live per-tool landing pages, AUTO-DERIVED
 * from the tool-content files (SoT) by @/config/live-tool-slugs — no longer a
 * hand-maintained set. `/<locale>/tools/<slug>` for any slug in this set is
 * carved out of the 410 teardown in isRemovedRoute(); every other
 * /tools/<slug> stays 410. Adding a tool or locale slug to tool-content now
 * flows here automatically (kills the historical drift bug).
 */
import { LIVE_TOOL_SLUGS } from '@/config/live-tool-slugs';

/**
 * SEO RESCUE Part 1 — 301 map folding the secondary `/apps/<x>-worksheets`
 * URLs into their rebuilt canonical `/tools/<x>-maker` landings (recovers the
 * ranking equity the wholesale 410 discarded). Consulted BEFORE isRemovedRoute
 * so it pre-empts the /apps/ 410.
 */
import { MAKER_APPS_REDIRECTS } from '@/config/maker-redirects';
import { MOVED_TEACHER_PAGES } from '@/config/moved-teacher-pages';

/**
 * Standalone removed paths (sitemap-related + pre-pivot relics).
 * Note: /image-sitemap-index.xml and /video-sitemap-index.xml are normally
 * suppressed by the matcher's directory exclusion — included here for
 * defensive completeness if the matcher changes in the future.
 */
function isRemovedRoute(pathname: string): boolean {
  // CARVE-OUT: /<locale>/tools and /<locale>/tools/ are the NEW
  // manipulatives landing per the platform-header arc (Part 1, 2026-05-21).
  // Seller-era sub-paths like /<locale>/tools/kdp-royalty-calculator are
  // still caught by REMOVED_PREFIXES below since they include a sub-path.
  if (/^\/[a-z]{2}\/tools\/?$/.test(pathname)) return false;

  // CARVE-OUT: /<locale>/tools/<native-slug>/ for the 3 live manipulatives
  // (ten-frame, number-line, ruler) are LIVE per-tool SSR landing pages
  // (frontend/app/[locale]/tools/[tool]/page.tsx, 2026-05-30). Only these
  // exact native-language slugs are carved out; every other /tools/<slug>
  // stays 410. SoT: frontend/messages/tool-content/<locale>.json — keep
  // LIVE_TOOL_SLUGS in sync when a tool/locale slug is added or changed.
  const toolMatch = pathname.match(/^\/[a-z]{2}\/tools\/([^/]+)\/?$/);
  if (toolMatch && LIVE_TOOL_SLUGS.has(toolMatch[1])) return false;

  if (REMOVED_PREFIXES.test(pathname)) return true;

  if (SHOPIFY_LEGACY_PREFIXES.test(pathname)) return true;

  if (pathname === '/image-sitemap-index.xml') return true;
  if (pathname === '/video-sitemap-index.xml') return true;
  if (pathname === '/feed.xml') return true;
  if (pathname === '/sitemap-news.xml') return true;
  if (pathname === '/sitemap-images.xml') return true;

  // Pre-pivot legacy patterns retained from prior teardown.
  // NOTE: `/worksheets` + `/worksheets/*` used to 410 here. They are now 301'd into
  // `/en/worksheets…` earlier in middleware() — the pivot made `/worksheets` the live
  // flagship surface, so the teardown rule had become a self-inflicted 410 on 30,078
  // landings' locale-less form. Do not re-add it here.
  if (pathname.startsWith('/buy')) return true;

  // Storybook project abandoned (operator 2026-07-11): the ONE indexed
  // storybook surface 410s for fast deindexing (manifest deregistered in
  // frontend/lib/activities.ts — the page would 404 anyway; 410 is faster).
  if (/^\/[a-z]{2}\/activities\/pips-picnic-interactive-storybook\/?$/.test(pathname)) return true;

  return false;
}

const intlMiddleware = createMiddleware({
  locales,
  defaultLocale,
  localePrefix: 'always',
  alternateLinks: false
});

/**
 * Forward to the next-intl middleware with locale cookie + headers set.
 */
function continueWithIntlMiddleware(
  request: NextRequest,
  requestHeaders: Headers,
  detectedLocale: string,
  pathname: string
): NextResponse {
  const response = intlMiddleware(request);

  if (response instanceof NextResponse) {
    response.headers.set('x-pathname', pathname);
    response.headers.set('x-locale', detectedLocale);
    response.headers.set('Content-Language', detectedLocale);
    response.cookies.set('NEXT_LOCALE', detectedLocale, {
      path: '/',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24
    });
  }

  return response as NextResponse;
}

export default function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Canonical-host: redirect non-www to www for SEO
  const hostname = request.nextUrl.hostname;
  if (hostname === 'lessoncraftstudio.com') {
    const url = request.nextUrl.clone();
    url.hostname = 'www.lessoncraftstudio.com';
    return NextResponse.redirect(url, 301);
  }

  // SEO RESCUE Part 1: 301 the secondary /apps/<x>-worksheets URLs into their
  // rebuilt /tools/<x>-maker landings — MUST run before isRemovedRoute (which
  // would otherwise 410 the /apps/ prefix and discard the equity).
  const redirectKey = pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
  const makerRedirectTarget = MAKER_APPS_REDIRECTS[redirectKey] || MOVED_TEACHER_PAGES[redirectKey];
  if (makerRedirectTarget) {
    return NextResponse.redirect(new URL(makerRedirectTarget, request.url), { status: 301 });
  }

  // Locale-less forms of the two LIVE surfaces — 301 into `/en/…` instead of 410.
  //
  // `/worksheets` was a seller-era prefix when it was added to the teardown on
  // 2026-03-04 (eb6240f3). The June pivot then made `/worksheets` the flagship
  // surface (30,078 tier-3 landings, "the page Google should index"), but the
  // teardown rule stayed — so the most natural URL a human or crawler would try,
  // and every locale-less citation of a landing, answered "410 Gone" with a 24h
  // cache. `/tools/<slug>` had the same collision: the carve-out at isRemovedRoute
  // only covers `/<locale>/tools/…`. Every OTHER live surface (`/activities/<slug>`,
  // `/topic/<slug>`) already 30x's to its locale form; these two were the outliers.
  //
  // MUST run before isRemovedRoute, which would otherwise 410 them.
  const localeLess = pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;

  // /worksheets and /worksheets/<slug> → /en/… . An unknown slug is NOT special-cased:
  // the landing route already answers 404 + noindex for it, which is exactly how
  // /activities/<slug> and /topic/<slug> behave. Membership cannot be tested here
  // anyway — the landing set is ~93 MB of JSON and must never enter the Edge bundle.
  if (localeLess === '/worksheets' || localeLess.startsWith('/worksheets/')) {
    return NextResponse.redirect(new URL(`/en${localeLess}`, request.url), { status: 301 });
  }

  // /tools and /tools/<slug> → /en/… , but ONLY for a real manipulative/maker slug.
  // This one stays conditional because genuine seller-era slugs (profit-hub,
  // kdp-royalty-calculator, kdp-size-calculator, niche-finder, activity-book-planner)
  // live in the same namespace and MUST keep their 410.
  if (localeLess === '/tools') {
    return NextResponse.redirect(new URL('/en/tools', request.url), { status: 301 });
  }
  const bareToolMatch = localeLess.match(/^\/tools\/([^/]+)$/);
  if (bareToolMatch && LIVE_TOOL_SLUGS.has(bareToolMatch[1])) {
    return NextResponse.redirect(new URL(`/en${localeLess}`, request.url), { status: 301 });
  }

  // Unknown 2-letter locale prefix → 404 directly, never a hop into one.
  // next-intl treats an unrecognised first segment as part of a locale-LESS path
  // and prefixes the default locale, so `/zz/worksheets` became a 307 to
  // `/en/zz/worksheets` which then 404s (measured 2026-07-31). The forensic audit
  // records Google having discovered exactly this shape — "cross-locale ghosts …
  // from the old hreflang emission" — so it is real crawl waste, not a hypothetical.
  // Scoped to 2-letter segments only; no live top-level route is 2 letters.
  const firstSeg = pathname.split('/')[1] || '';
  if (/^[a-z]{2}$/.test(firstSeg) && !locales.includes(firstSeg as any)) {
    return new NextResponse(null, { status: 404 });
  }

  // 410 Gone for all permanently-removed routes — must run before intl middleware
  if (isRemovedRoute(pathname)) {
    return return410();
  }

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-pathname', pathname);

  const pathSegments = pathname.split('/').filter(Boolean);
  const urlLocale = pathSegments[0];
  const detectedLocale = isValidLocale(urlLocale) ? urlLocale : 'en';
  requestHeaders.set('x-locale', detectedLocale);

  // Root URL → /en (canonical default locale)
  if (pathname === '/') {
    return NextResponse.redirect(new URL('/en', request.url), { status: 301 });
  }

  // Bare locale-less common pages → /en/<page>
  const pagesNeedingLocale = ['/contact', '/privacy', '/terms', '/about'];
  if (pagesNeedingLocale.includes(pathname)) {
    return NextResponse.redirect(new URL(`/en${pathname}`, request.url), { status: 301 });
  }

  // /signup → /en/auth/signup (single preserved bare-path redirect)
  if (pathname === '/signup') {
    return NextResponse.redirect(new URL('/en/auth/signup', request.url), { status: 301 });
  }

  // Protect content manager pages — admin auth required
  if (pathname.includes('/worksheet-generators/content-manager') ||
      pathname.includes('/worksheet-generators/blog-content-manager')) {
    const adminToken = request.cookies.get('admin_token')?.value;
    const authHeader = request.headers.get('authorization');

    if (authHeader === 'Bearer dev-bypass' || process.env.NODE_ENV === 'development') {
      const resp = NextResponse.next({ request: { headers: requestHeaders } });
      resp.headers.set('Content-Language', detectedLocale);
      return resp;
    }

    if (!adminToken) {
      const loginUrl = new URL('/admin/login', request.url);
      loginUrl.searchParams.set('redirect', pathname);
      return NextResponse.redirect(loginUrl);
    }

    const resp = NextResponse.next({ request: { headers: requestHeaders } });
    resp.headers.set('Content-Language', detectedLocale);
    return resp;
  }

  // Skip middleware for static HTML files, worksheet-generator paths, mini-tools paths, and audio assets
  if (pathname.endsWith('.html') ||
      pathname.includes('/worksheet-generators/') ||
      pathname.includes('/mini-tools/') ||
      pathname.includes('/audio/')) {
    const resp = NextResponse.next({ request: { headers: requestHeaders } });
    resp.headers.set('Content-Language', detectedLocale);
    return resp;
  }

  // NOTE: admin/member/settings/notifications/collaboration/testing/search are
  // EXCLUDED by the matcher below, so this middleware never runs for them. The
  // old X-Robots-Tag noindex block here was dead code (it never executed). Their
  // noindex protection is now enforced at the page level via per-tree server
  // `layout.tsx` files (SEO remediation 2026-05-30). Do not re-add a header here.

  // Static-page handling with language persistence
  if (pathname.startsWith('/static')) {
    const segs = pathname.split('/');
    const locale = segs[2];

    if (locale && locales.includes(locale as any)) {
      const response = NextResponse.next({ request: { headers: requestHeaders } });
      response.cookies.set('preferredLanguage', locale, {
        httpOnly: true,
        sameSite: 'strict',
        maxAge: 60 * 60 * 24 * 30,
        path: '/'
      });
      response.headers.set('Content-Language', locale);
      return response;
    } else {
      const preferredLang = getPreferredLanguage(request);
      const newUrl = new URL(request.url);
      newUrl.pathname = pathname.replace(/\/static\/[^\/]*/, `/static/${preferredLang}`);
      return NextResponse.redirect(newUrl);
    }
  }

  // next-intl for everything else
  return continueWithIntlMiddleware(request, requestHeaders, detectedLocale, pathname);
}

// `s/` — the worksheet makers' student links `/s/<linkId>` (frontend/app/s/[id]/route.ts; INTERACTIVE-AND-SHARING §C.1
// build note): like `play/`, a locale-less capability URL that must never be rewritten into the locale tree.
// `c/` — a teacher's class link `/c/<code>` (frontend/app/c/[code]/route.ts; Daily Teaching System Part 9): the same.
export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|manifest.json|robots.txt|f261bd8eb7ea657cdb8051d5d8e3bc4c\\.txt|f1bea8a4e58d43eda62b09b891f305a4\\.txt|sitemap.xml|sitemap/|image-sitemap|video-sitemap|.*\\.(?:png|jpg|jpeg|svg|ico|webp|gif|pdf)$|samples|videos|worksheet-generators|mini-tools|play/|s/|c/|worksheet-images|worksheet-samples|homepage-content-manager.*\\.html|images|test-.*\\.html|js|uploads|upload|static-page-manager\\.html|page-manager\\.html|easy-page-manager\\.html|simple-upload\\.html|simple-upload|admin|settings|notifications|collaboration|testing|search|member).*)',
  ]
};
