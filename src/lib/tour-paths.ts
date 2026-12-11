/**
 * The live 360 tours, listed once for the sitemap and for the admin's link check
 * (src/lib/internal-paths.ts). The static Pano2VR exports are served by rewrites in
 * next.config.mjs; /tours/pandamart is a Next.js page with an Arabic twin.
 */

// HMR 360 tours served from public/tours/hmr.
export const hmrTourUnits = ["one-bedroom", "two-bedroom", "three-bedroom", "four-bedroom", "penthouse", "townhouse"];

// Other restored Pano2VR tours (see legacyTours in next.config.mjs).
export const legacyTourPaths = [
  "/tours/aurumone/2-bed-apartment",
  "/tours/aurumone/3-bed-apartment",
  "/tours/the360residences/one-bed",
  "/tours/the360residences/two-bed",
  "/tours/the360residences/loft",
  "/ud-courtyard-type-a",
  "/ud-courtyard-type-b",
  "/ud-courtyard-type-c",
  "/ud-courtyard-type-d",
  "/gardenialivings-onebed",
  "/gardenialivings-twobed",
];

export const pandamartTourPath = "/tours/pandamart";

/** Every tour URL an article may link to. */
export const tourPaths = [pandamartTourPath, ...hmrTourUnits.map((unit) => `/tours/hmr/${unit}`), ...legacyTourPaths];
