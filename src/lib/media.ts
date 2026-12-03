/**
 * Heavy media (every video, and the 360 tours' image tiles) lives on a static Hostinger subdomain instead
 * of in git, because the repo got too big for Hostinger's deploy clone (SEO_MIGRATION.md point 51).
 * The files keep the path they had under public/, so "/hero/hero-section.mp4" is served at
 * https://media.mim.archi/hero/hero-section.mp4.
 *
 * Keep MEDIA_ORIGIN in sync with the constant of the same name in next.config.mjs (redirects and CSP);
 * tests/media-host.test.cjs checks both.
 */
export const MEDIA_ORIGIN = "https://media.mim.archi";

/** Absolute URL on the media host for a path that used to live under public/ (must start with "/"). */
export const mediaUrl = (path: string) => `${MEDIA_ORIGIN}${path}`;

/**
 * A video src as stored in content (migrated articles in legacy-seo.json and Firestore still say
 * "/blog/.../video-1.mp4"): a site-relative video path goes straight to the media host, saving the
 * redirect hop in next.config.mjs. Anything else (full URLs, Firebase Storage, posters) is unchanged.
 */
export const mediaSrc = (src: string) =>
  src.startsWith("/") && !src.startsWith("//") && /\.(?:mp4|webm)(?:[?#].*)?$/i.test(src) ? mediaUrl(src) : src;
