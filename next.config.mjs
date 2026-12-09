// This file is plain JavaScript on purpose. Some hosts (Hostinger shared hosting) run an operating
// system too old for Next's native compiler, so Next falls back to its WebAssembly compiler, which
// cannot load a TypeScript config. Build there with `npm run build:selfhost` (webpack); see
// docs/SELF_HOSTING.md.

// Copy of withTrailingSlash() from src/lib/trailing-slash.ts: a .mjs config cannot import a .ts file.
// tests/next-config.test.cjs fails if the redirects built here ever disagree with the original.
const NO_SLASH_PREFIX = /^\/(?:api|_next|portal|__|admin|\.well-known)(?:\/|$)/;
function withTrailingSlash(href) {
  if (!href.startsWith("/") || href.startsWith("//")) return href;
  const cut = href.search(/[?#]/);
  const path = cut === -1 ? href : href.slice(0, cut);
  const rest = cut === -1 ? "" : href.slice(cut);
  if (path.endsWith("/") || NO_SLASH_PREFIX.test(path)) return href;
  if (path.slice(path.lastIndexOf("/") + 1).includes(".")) return href;
  return `${path}/${rest}`;
}

const isDev = process.env.NODE_ENV !== "production";

// NODE_ENV is "production" for Vercel preview builds too, so it cannot tell a
// preview apart from the real production deployment. VERCEL_ENV can:
// "production" | "preview" | "development". Guard on VERCEL so a self-hosted
// production build (where VERCEL_ENV is undefined) is never noindexed by mistake.
const isNonProductionDeployment = process.env.VERCEL === "1" && process.env.VERCEL_ENV !== "production";

// Google Tag Manager / GA4 (src/components/Analytics.tsx). The origins are only allowed when
// an ID is set, so a build without analytics keeps the stricter policy.
const hasGoogleTags = Boolean(process.env.NEXT_PUBLIC_GTM_ID || process.env.NEXT_PUBLIC_GA_ID);
const googleTags = (...origins) => (hasGoogleTags ? ` ${origins.join(" ")}` : "");

// Static Hostinger subdomain holding every video and the 360 tours' image tiles, at the same path they
// had under public/ (SEO_MIGRATION.md point 51). Keep in sync with MEDIA_ORIGIN in src/lib/media.ts.
const MEDIA_ORIGIN = "https://media.mim.archi";

// Sanity's CDN + Studio API need explicit allowances; keep this list tight
// and update it if new third-party origins (analytics, fonts, etc.) are added.
const csp = [
  "default-src 'self'",
  // Google reCAPTCHA v2 on the public forms (src/components/RecaptchaWidget.tsx) loads its script
  // from www.google.com/recaptcha and www.gstatic.com/recaptcha, and draws the checkbox in a frame
  // from www.google.com or recaptcha.google.com (origins as listed in Google's reCAPTCHA FAQ).
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://www.google.com/recaptcha/ https://www.gstatic.com/recaptcha/${googleTags("https://www.googletagmanager.com")}`,
  "style-src 'self' 'unsafe-inline'",
  // lh3.googleusercontent.com is where drive.google.com/thumbnail redirects
  // to - needed for DriveVideo's poster image (src/components/ui/DriveVideo.tsx).
  // MEDIA_ORIGIN: the Pano2VR tours load their tiles from it as images (and WebXR may fetch them).
  `img-src 'self' data: blob: ${MEDIA_ORIGIN} https://cdn.sanity.io https://drive.google.com https://lh3.googleusercontent.com${googleTags("https://www.googletagmanager.com", "https://*.google-analytics.com")}`,
  // Every <video> plays from MEDIA_ORIGIN (src/lib/media.ts). Without media-src, default-src 'self' blocks it.
  `media-src 'self' blob: ${MEDIA_ORIGIN}`,
  "font-src 'self' data:",
  `connect-src 'self' ${MEDIA_ORIGIN} https://*.api.sanity.io https://*.sanity.io https://www.google.com/recaptcha/${googleTags("https://www.googletagmanager.com", "https://*.google-analytics.com", "https://*.analytics.google.com", "https://*.g.doubleclick.net")}`,
  `frame-src 'self' https://www.youtube.com https://www.youtube-nocookie.com https://drive.google.com https://online.fliphtml5.com https://koalendar.com https://www.canva.com https://www.google.com/recaptcha/ https://recaptcha.google.com/recaptcha/${googleTags("https://www.googletagmanager.com")}`,
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
]
  .join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

// Old mim.archi HMR tour URLs whose Pano2VR files live in public/tours/hmr/{unit}.
const hmrTourUnits = "one-bedroom|two-bedroom|three-bedroom|four-bedroom|penthouse|townhouse";

// Other Pano2VR tours restored from the old site's wp-content/uploads:
// [old URL, folder under public/tours]. Keep in sync with legacyTourPaths in src/app/sitemap.ts.
const legacyTours = [
  ["/tours/aurumone/2-bed-apartment", "aurumone/2-bed-apartment"],
  ["/tours/aurumone/3-bed-apartment", "aurumone/3-bed-apartment"],
  ["/tours/the360residences/one-bed", "the360residences/one-bed"],
  ["/tours/the360residences/two-bed", "the360residences/two-bed"],
  ["/tours/the360residences/loft", "the360residences/loft"],
  ["/ud-courtyard-type-a", "ud-courtyard/type-a"],
  ["/ud-courtyard-type-b", "ud-courtyard/type-b"],
  ["/ud-courtyard-type-c", "ud-courtyard/type-c"],
  ["/ud-courtyard-type-d", "ud-courtyard/type-d"],
  ["/gardenialivings-onebed", "gardenialivings/onebed"],
  ["/gardenialivings-twobed", "gardenialivings/twobed"],
];
// Tour folders the /tours/* catch-all redirect must leave alone so their files still load.
const servedTourFolders = [`hmr/(?:${hmrTourUnits})`, "pandamart", ...legacyTours.map(([, folder]) => folder)].join("|");

// The MIMAR CRM Portal is a separate app on its own Vercel project. It used to
// be wired up by a Cloudflare Worker on the route *mim.archi/portal*, which only
// ran while the mim.archi DNS record was proxied (orange cloud). Pointing the
// record straight at Vercel (DNS only) stopped that Worker and took /portal
// down, so the routing now lives here instead - Vercel to Vercel, no Cloudflare
// hop. Keep these paths reserved: nothing on the main site may use them.
const portalOrigin = "https://mimar-crm-portal.vercel.app";
const portalPathPrefixes = ["portal", "api/v1", "__/auth"];
// Negative lookahead so the main site's security headers skip the portal paths.
// `.*` can match the empty string, so "/" itself still matches this rule.
const nonPortalPaths = `/:path((?!${portalPathPrefixes.join("|")}).*)`;

/** @type {import("next").NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Page URLs end in a slash, exactly like the old WordPress site (/about-us/), so every URL
  // Google already ranks stays the canonical (SEO_MIGRATION.md §0.23). trailingSlash makes Next
  // add the slash to canonical, hreflang and Open Graph URLs. Next's own slash redirect is
  // switched off because it would also hit /portal, /api and /__/auth (proxied to the portal
  // app, which does not use slashes) and would run before redirects(), giving legacy URLs two
  // hops. Instead redirects() below sends legacy URLs straight to the final slash URL, and
  // src/proxy.ts adds the slash to every other page path (one 308). With the built-in redirect off, Next
  // no longer adds the slash to <Link> hrefs either: public pages use src/components/ui/Link.tsx
  // and localeHref(), which add it (src/lib/trailing-slash.ts).
  trailingSlash: true,
  skipTrailingSlashRedirect: true,
  // LOCAL DEVELOPMENT ONLY. When the dev server is reached through a tunnel (VS Code
  // port forwarding / dev tunnels), the browser's Origin ("localhost:3000") differs from
  // the forwarded host, and Next rejects the staff portal's Server Actions as a possible
  // CSRF attempt ("Invalid Server Actions request"). Production keeps the strict
  // same-origin check, so no extra origins are trusted there.
  ...(isDev ? { allowedDevOrigins: ["**.devtunnels.ms"] } : {}),
  // Self-hosting (Hostinger): copy the cron runner into the standalone build, where Hostinger's
  // "Node.js" cron mode runs it with the app's env file (scripts/cron.mjs, docs/SELF_HOSTING.md).
  outputFileTracingIncludes: {
    "/api/cron/*": ["./scripts/cron.mjs"],
  },
  experimental: {
    // Two root layouts (English in app/(site), Arabic in app/ar) leave no single layout to compose a
    // 404 for URLs that match no route, so src/app/global-not-found.tsx renders it (ARABIC.md).
    globalNotFound: true,
    ...(isDev ? { serverActions: { allowedOrigins: ["localhost:3000", "**.devtunnels.ms"] } } : {}),
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "cdn.sanity.io" },
      { protocol: "https", hostname: "drive.google.com", pathname: "/thumbnail" },
      // Blog cover images uploaded in /admin (Firebase Storage download URLs).
      { protocol: "https", hostname: "firebasestorage.googleapis.com", pathname: "/v0/b/**" },
      // The studio's latest Instagram posts on /about-us/studio (src/lib/instagram.ts); Meta serves the pictures
      // from scontent-*.cdninstagram.com or *.fbcdn.net, depending on the account.
      { protocol: "https", hostname: "**.cdninstagram.com" },
      { protocol: "https", hostname: "**.fbcdn.net" },
    ],
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85, 90],
  },
  async headers() {
    return [
      // Portal paths are excluded: the strict CSP (connect-src 'self',
      // frame-ancestors 'none') and X-Frame-Options: DENY break Firebase login,
      // the 3D tours and partner iframe embeds on the portal app.
      { source: nonPortalPaths, headers: securityHeaders },
      // Staff portal: never indexed, never cached by a CDN or browser. Backstop for
      // the robots metadata in src/app/admin/layout.tsx and the robots.txt disallow.
      {
        source: "/admin/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
          { key: "Cache-Control", value: "no-store, max-age=0" },
        ],
      },
      // Keep the Vercel staging URLs out of search while mim.archi serves the old site.
      {
        source: "/:path*",
        has: [{ type: "host", value: ".*\\.vercel\\.app" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      // Hostinger's free test domain (self-hosting trial before the DNS switch). A host rule, not an
      // env flag, so nothing has to be switched off at cutover: mim.archi itself never matches.
      {
        source: "/:path*",
        has: [{ type: "host", value: ".*\\.hostingersite\\.com" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      // The host rules above only cover *.vercel.app and *.hostingersite.com. This covers the same
      // deployments by environment instead, so a preview served from any other
      // hostname (a staging custom domain, a branch alias) is still noindexed.
      // Production builds are untouched, so mim.archi stays indexable.
      ...(isNonProductionDeployment
        ? [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }]
        : []),
    ];
  },
  async redirects() {
    const legacyRedirects = [
      { source: "/our-portfolio", destination: "/projects", permanent: true },
      { source: "/about", destination: "/about-us", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
      // The old /meta hub and /meta/app/edtech are real pages. Other nested legacy
      // /meta paths still need individual content decisions, so keep their redirect.
      { source: "/meta/:path((?!app/edtech/?$).+)", destination: "/services/interactive-services/vr-360-tours", permanent: true },
      { source: "/real-estate-360-tours", destination: "/services/interactive-services/web-tours", permanent: true },
      { source: "/interior-design-services", destination: "/services/architectural-design/interior-design-services", permanent: true },
      // 3d-views and cinematics are real pages again (src/app/services/3d-visualization/[slug]).
      // The flat /services/cinematics URL now redirects to the nested one below.
      { source: "/services/cinematics", destination: "/services/3d-visualization/cinematics", permanent: true },
      { source: "/services/3d-visualization/property-explorer", destination: "/services/interactive-services/property-explorer", permanent: true },
      { source: "/services/3d-visualization/property-explorer-online", destination: "/services/interactive-services/property-explorer", permanent: true },
      // terrain-mapping, 3d-on-plan and 3d-on-construction-site are real pages again
      // (src/app/services/3d-visualization-hamza/*).
      { source: "/services/3d-visualization-hamza", destination: "/services/3d-visualization", permanent: true },
      { source: "/services/3d-visualization-hamza/:path((?!(?:terrain-mapping|3d-on-plan|3d-on-construction-site)/?$).+)", destination: "/services/3d-visualization", permanent: true },
      // Interactive sub-services live under /services/interactive-services, as on the old site.
      { source: "/services/vr-360-tours", destination: "/services/interactive-services/vr-360-tours", permanent: true },
      { source: "/services/web-tours", destination: "/services/interactive-services/web-tours", permanent: true },
      { source: "/services/dual-screen-navigator", destination: "/services/interactive-services/dual-screen-navigator", permanent: true },
      { source: "/services/interactive-prints", destination: "/services/interactive-services/interactive-prints", permanent: true },
      { source: "/services/property-explorer", destination: "/services/interactive-services/property-explorer", permanent: true },
      { source: "/services/smart-home", destination: "/services/interactive-services/smart-home", permanent: true },
      // architectural-design-services, interior-design-services, urban-planning
      // and smart-topography-survey are real pages again
      // (src/app/services/architectural-design/[slug]), and so is
      // smart-topography-survey's child sample-spatial-data
      // (src/lib/legacy-service-pages.ts). The exact smart-topography-survey
      // URL is unmatched here and falls through to the dynamic route; any
      // other nested path still redirects to the parent.
      { source: "/services/architectural-design/smart-topography-survey/:path((?!sample-spatial-data/?$).+)", destination: "/services/architectural-design", permanent: true },
      // tv-commercials-and-advertisements is a real page again.
      // The Digital Marketing, Social Media Marketing, Web Development and SEO sub-pages
      // are real pages too (src/lib/branding-marketing-sub-services.ts).
      { source: "/services/marketing/:path((?!(?:tv-commercials-and-advertisements|digital-marketing|social-media-marketing|web-development|seo)/?$).+)", destination: "/services/marketing", permanent: true },
      // Renamed 2026-08: service slugs/names were realigned to match the
      // pre-migration mim.archi site (see legacy /services/* redirects
      // above) to preserve historical SEO equity. These carry forward the
      // short-lived interim slugs used between the Next.js relaunch and
      // this rename so nothing freshly indexed or linked breaks.
      { source: "/services/3d-rendering", destination: "/services/3d-visualization", permanent: true },
      { source: "/services/animation", destination: "/services/3d-visualization/cinematics", permanent: true },
      { source: "/services/vr-and-360", destination: "/services/interactive-services/vr-360-tours", permanent: true },
      { source: "/services/web-360", destination: "/services/interactive-services/web-tours", permanent: true },
      { source: "/services/dual-screen", destination: "/services/interactive-services/dual-screen-navigator", permanent: true },
      // Old internal links in the migrated WordPress articles (src/content/legacy-seo.json) that
      // returned 404 on 20 Nov 2026 (SEO scope item 2, SEO_MIGRATION.md point 37). The tours are
      // the 360 Residences Pano2VR tours restored under public/tours.
      { source: "/vr-360-tours", destination: "/services/interactive-services/vr-360-tours", permanent: true },
      { source: "/services/3d-visualization/renders", destination: "/services/3d-visualization/3d-views", permanent: true },
      { source: "/1bed", destination: "/tours/the360residences/one-bed", permanent: true },
      { source: "/360-2bed", destination: "/tours/the360residences/two-bed", permanent: true },
      { source: "/profile", destination: "/about-us", permanent: true },
      // The old WordPress /events/ page; SEO_MIGRATION.md §5 maps it to the Expos page.
      { source: "/events", destination: "/expos", permanent: true },
      { source: "/magnetic-field-of-solenoid", destination: "/services/interactive-services/vr-360-tours", permanent: true },
      { source: "/galvanic-cell", destination: "/services/interactive-services/vr-360-tours", permanent: true },
      // Restored 360 tours are served from public/tours/* (see rewrites below);
      // their files must not be caught by this redirect. Every other tour still redirects.
      // /tours/pandamart is a real page again (src/app/(site)/tours/pandamart, the old Unity WebGL
      // player URL with the Search Console impressions); /tours/foodpanda joins it in one hop.
      { source: "/tours/foodpanda", destination: "/tours/pandamart", permanent: true },
      { source: "/tours", destination: "/services/interactive-services/web-tours", permanent: true },
      { source: `/tours/:path((?!(?:${servedTourFolders})(?:/.*)?$).*)`, destination: "/services/interactive-services/web-tours", permanent: true },
      { source: "/book-appointment", destination: "/contact", permanent: true },
      { source: "/cancel-appointment", destination: "/contact", permanent: true },
      { source: "/appointment-cancellation-confirmation", destination: "/contact", permanent: true },
      { source: "/category/services", destination: "/services", permanent: true },
      { source: "/category/3d-visualization", destination: "/blog/3d-visualization", permanent: true },
      { source: "/category/technology", destination: "/blog/real-estate-tech", permanent: true },
      { source: "/category/meta/:path*", destination: "/services/interactive-services/vr-360-tours", permanent: true },
      { source: "/category/blog/real-estate-tech", destination: "/blog/real-estate-tech", permanent: true },
      { source: "/category/blog", destination: "/blog", permanent: true },
      { source: "/blog/top-7-elements-of-interior-design", destination: "/blog/elements-in-interior-design", permanent: true },
      { source: "/blog/best-ways-to-sell-your-real-estate", destination: "/technology/best-ways-to-sell-your-real-estate", permanent: true },
    ];
    const www = [{ type: "host", value: "www.mim.archi" }];
    return [
      // www -> apex in one hop. A page path goes straight to its slash URL: with a single
      // "/:path*" rule, https://www.mim.archi/about-us/ went to https://mim.archi/about-us and
      // then took a second hop to /about-us/. Files and the no-slash paths of NO_SLASH_PREFIX
      // (src/lib/trailing-slash.ts) keep their exact form through the last rule.
      { source: "/", has: www, destination: "https://mim.archi/", permanent: true },
      {
        source: "/:path((?!(?:api|_next|portal|__|admin|\\.well-known)(?:/|$))(?:.*/)?[^/.]+)",
        has: www,
        destination: "https://mim.archi/:path/",
        permanent: true,
      },
      { source: "/:path*", has: www, destination: "https://mim.archi/:path*", permanent: true },
      // Project renders moved from JPG to WebP (same names, 13 Nov 2026). Old .jpg links that
      // search engines or other sites picked up go to the WebP file. A file, so no trailing slash.
      {
        source: "/projects/catalog/:slug/:name.jpg",
        destination: "/projects/catalog/:slug/:name.webp",
        permanent: true,
      },
      // Videos and the 360 tours' image tiles moved out of git to MEDIA_ORIGIN at the same path
      // (SEO_MIGRATION.md point 51). The site links the media host directly (src/lib/media.ts); these
      // catch the old URLs: migrated WordPress articles (legacy-seo.json, Firestore), search engines,
      // and the Pano2VR players, which still request tiles/... next to their own index.html (the tour
      // files are kept byte-for-byte, and the player sets crossOrigin, so the media host sends CORS).
      // Files, so no trailing slash. Temporary (307): a browser must not cache the hop forever in case
      // the media host changes.
      { source: "/:path(.+\\.(?:mp4|webm))", destination: `${MEDIA_ORIGIN}/:path`, permanent: false },
      { source: "/tours/:tilePath(.+/tiles/.+)", destination: `${MEDIA_ORIGIN}/tours/:tilePath`, permanent: false },
      // Each legacy rule twice, with and without the trailing slash, both straight to the final
      // URL (with its slash): one hop either way.
      ...legacyRedirects.flatMap((rule) => {
        const target = { ...rule, destination: withTrailingSlash(rule.destination) };
        return [target, { ...target, source: `${rule.source}/` }];
      }),
      // Every other page path without a slash gets one in src/proxy.ts, not here: these rules
      // match with an optional trailing slash, so a rule here cannot tell /about-us from
      // /about-us/ and loops.
    ];
  },
  async rewrites() {
    return {
      // These must run before the filesystem and before dynamic routes:
      // src/app/[...legacy] sets dynamicParams = false, so an unmatched /portal
      // path would 404 here instead of reaching the portal app.
      beforeFiles: [
        { source: "/portal", destination: `${portalOrigin}/portal` },
        { source: "/portal/:path*", destination: `${portalOrigin}/portal/:path*` },
        // Not covered by the old Cloudflare Worker, which is why portal signup
        // and invite emails were broken on mim.archi.
        { source: "/api/v1/:path*", destination: `${portalOrigin}/api/v1/:path*` },
        { source: "/__/auth/:path*", destination: `${portalOrigin}/__/auth/:path*` },
      ],
      // Returning a bare array behaves exactly like afterFiles, so moving the
      // existing rewrites here keeps their current behaviour unchanged.
      afterFiles: [
        // Pano2VR exports: serve each tour's index.html at the old URL. The page
        // sets <base href> so its relative files resolve without a trailing slash.
        // Requests arrive with the trailing slash (the canonical form); the no-slash form is
        // kept too in case a redirect is ever bypassed.
        { source: `/tours/hmr/:unit(${hmrTourUnits})/`, destination: "/tours/hmr/:unit/index.html" },
        { source: `/tours/hmr/:unit(${hmrTourUnits})`, destination: "/tours/hmr/:unit/index.html" },
        ...legacyTours.flatMap(([source, folder]) => [
          { source: `${source}/`, destination: `/tours/${folder}/index.html` },
          { source, destination: `/tours/${folder}/index.html` },
        ]),
        // The backlinked company profile keeps both old URLs. The file lives at
        // public/storage/... because Vercel's firewall denies /wp-content/* until
        // that rule is relaxed in the Vercel dashboard.
        {
          source: "/wp-content/uploads/2021/11/mimAR-Studios-Company-Profile.pdf",
          destination: "/storage/2021/11/mimAR-Studios-Company-Profile.pdf",
        },
      ],
    };
  },
};

export default nextConfig;
