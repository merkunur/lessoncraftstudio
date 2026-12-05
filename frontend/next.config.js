// 2026-12-05: freeze recorder (scripts/ops/freeze-recorder.js) — records what the server is
// doing when it stops answering. Loads only inside the pm2-run `next start` (pm2 sets pm_id;
// builds and the deploy's pre-switch check have none) and only when installed on the server by
// scripts/ops/install-freeze-recorder.sh. NODE_OPTIONS cannot carry it: in pm2 cluster mode the
// app env reaches process.env after Node has started.
if (process.env.pm_id && process.argv.includes('start')) {
  try {
    const recorder = '/usr/local/lib/lcs/freeze-recorder.js';
    if (require('fs').existsSync(recorder)) require(recorder);
  } catch (e) { console.error('freeze recorder not loaded:', e && e.message); }
}

const createNextIntlPlugin = require('next-intl/plugin');

const withNextIntl = createNextIntlPlugin('./i18n/request.ts');

const nextConfig = {
  // 2026-07-06: `output: 'standalone'` REMOVED together with outputFileTracing:false
  // below — standalone's node_modules subset is produced BY the tracer, so without
  // tracing Next emits no standalone dir at all (build #14 proved it). The app now
  // serves via `next start` from a per-release .next copy + symlinked node_modules
  // (deploy.sh next-start release model).
  // 2026-07-06 TERMINAL FIX for the build-killer: nft file-tracing OFF entirely.
  // Three bounding attempts (excludes → tracingRoot → archive-move) all died with
  // "RangeError: Too many elements passed to Promise.all" in @vercel/nft — the
  // compiled server chunks' cwd-relative fs calls defeat nft's static analysis and
  // wildcard the whole frontend/ tree (releases/, .next/, node_modules → millions of
  // trace jobs → 50GB/40-90min → the 2026-07-05 all-day outage). With tracing off,
  // the standalone output no longer bundles a traced node_modules subset; deploy.sh
  // symlinks the release's node_modules to the full checkout instead (same box, same
  // files — tracing only ever existed to slim containerized deploys we don't do).
  outputFileTracing: false,

  // Increase static-page generation timeout. Default 60s is insufficient for
  // sitemap/2.xml (2-axis intersection shard) at non-trivial catalog scale —
  // intersection enumeration runs N²+N DB queries per axis-pair × N locales.
  // Surfaced at 1018-ES-deck wave (native-language-slug commission 2026-05-11).
  // Future scaling-arc commission may refactor sitemap/2.xml to batch queries
  // OR convert to runtime-only route per §A.14.7.
  staticPageGenerationTimeout: 300,

  // Run ESLint only on source directories — NOT on public/ which contains
  // symlinks to /var/www/lcs-media (worksheet-generators, admin) with large HTML files
  eslint: {
    dirs: ['app', 'components', 'lib', 'config', 'i18n', 'hooks', 'types', 'utils'],
  },

  // SEO FIX: Normalize all URLs to no trailing slash
  // Prevents duplicate URLs like /en/apps/addition-worksheets and /en/apps/addition-worksheets/
  trailingSlash: false,

  images: {
    // 2026-11-26 security: in production the optimizer may fetch ONLY from our own site
    // (measured: every /_next/image source is www.lessoncraftstudio.com or a relative path).
    // 'localhost' let it be pointed at any local service on the server; dev keeps it.
    domains: process.env.NODE_ENV === 'production'
      ? ['lessoncraftstudio.com', 'www.lessoncraftstudio.com']
      : ['localhost', 'lessoncraftstudio.com', 'www.lessoncraftstudio.com'],
    unoptimized: false,
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    // 2026-11-26 security: AVIF removed — the official workaround for GHSA-2xp9-vwfh-vxw4
    // (critical RCE in the image optimizer when AVIF is processed; Next 14 gets no fix).
    // The root (libheif inside sharp) is also fixed by sharp >= 0.35.5. WebP only.
    formats: ['image/webp'],
    // 2026-07-06 broken-thumbnails fix: deck thumbnails are immutable per
    // slug-version, but the default 60s TTL forced constant sharp re-encodes
    // and made every repeat view re-hit /_next/image at the origin (which the
    // per-IP nginx rate limit then 429'd). 31 days lets browsers/CDN cache.
    minimumCacheTTL: 2678400,
  },

  // Increase file upload size limit
  experimental: {
    serverActions: {
      bodySizeLimit: '10mb',
    },
    // 2026-07-05 build incident: a truly-cold `next build` of this app needs >51GB heap
    // (an app-graph property — reproduced across Node 18 AND 22, warm caches hide it).
    // webpackBuildWorker runs the compile in a worker process (keeps the main process
    // light; NOTE: killing a build must also kill the jest-worker processChild).
    // (webpackMemoryOptimizations was tried and REMOVED — not supported by Next 14.2.18,
    // "Unrecognized key"; it exists only in later Next versions.)
    webpackBuildWorker: true,
    // 2026-07-06 THE named build-killer: @vercel/nft output-file-tracing died with
    // "RangeError: Too many elements passed to Promise.all" (build #11, Node 22 — the
    // first build to SURFACE the error instead of silently OOMing). nft statically
    // follows landing-content.ts's fs.readFileSync candidates (incl. the absolute
    // /opt/lessoncraftstudio fallback) and tries to inventory the 93MB seo-landing JSON
    // + the symlinked media trees (image library, 28k deck dirs, 30k static landings)
    // → millions of trace jobs → 50GB/hours/OOM. Standalone does NOT need any of these
    // traced: the runtime fs-loader reads from the git checkout via its absolute path,
    // and nginx serves all media/public trees directly (deploy.sh copies public/ itself).
    outputFileTracingExcludes: {
      '*': [
        'content/seo-landing/**',
        'public/**',
        '.next/**',
        'node_modules/@swc/core-linux-x64-gnu/**',
        'node_modules/@swc/core-linux-x64-musl/**',
      ],
    },
    // 2026-07-06 the excludes above filter AFTER nft's walk — they cannot stop the walk
    // itself from exploding. outputFileTracingRoot DOES bound the walk: any file whose
    // real path resolves OUTSIDE this root is pruned. This cuts (a) the public/ symlinks
    // that resolve into /var/www/lcs-media on the server (~300k files: 28k deck dirs,
    // 30k static landings, image libraries — broken symlinks on the PC, which is exactly
    // why the PC traced fine), and (b) the repo-root fs candidates in lib/studio
    // (process.cwd()/.. -> /opt/lessoncraftstudio/**). Runtime is unaffected: those
    // paths are read via fs at request time from the live filesystem, never from the
    // standalone bundle.
    outputFileTracingRoot: __dirname,
  },

  // Security Headers for Production
  async headers() {
    return [
      {
        // Apply security headers to all routes
        source: '/:path*',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on'
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload'
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block'
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin'
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()'
          },
        ],
      },
      {
        // SEO 2026-06-20: the mini-tool engine HTML (`/mini-tools/<engine>-activity.html`,
        // manipulatives, etc.) is loaded ONLY inside same-origin iframes on the
        // `/[locale]/activities/<slug>` + `/[locale]/tools/<slug>` pages — those Next
        // routes are the canonical, fully-indexed ranking surfaces. The engine files
        // are thin embedded widgets with a static English <title> regardless of
        // ?lang, and are reachable standalone (200, crawlable). Keep them OUT of the
        // index so they don't surface as thin/wrong-language pages; the host page
        // ranks. (Textbook iframe-widget treatment; opposite of the deck PDFs, which
        // are standalone content and stay indexable.)
        source: '/mini-tools/:path*.html',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex'
          },
        ],
      },
    ];
  },

  // ALL redirects are handled in middleware.ts for O(1) Map lookups.
  // /worksheet-generators/* is served directly by nginx and bypasses
  // Next.js entirely, so adding redirects here for that subtree has no
  // effect — internal links use the spaced filenames verbatim
  // (percent-encoded at emission).
  async redirects() {
    return [];
  },
};

module.exports = withNextIntl(nextConfig);