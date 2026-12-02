import { siteUrl } from "@/lib/site-url";
import type { MetadataRoute } from "next";
import { siteConfig, services } from "@/lib/site-config";
import { getProjects } from "@/lib/cms";
import { blogCategories } from "@/lib/legacy-seo";
import { getBlogEntries } from "@/lib/blog-store";
import { interactiveServicesSlug, servicePath } from "@/lib/service-details";
import { architecturalSubServicePath, architecturalSubServiceSlugs } from "@/lib/architectural-sub-services";
import { threeDVisualizationSubServicePath, threeDVisualizationSubServiceSlugs } from "@/lib/three-d-visualization-sub-services";
import { brandingMarketingSubServicePaths } from "@/lib/branding-marketing-sub-services";
import { legacyServicePages } from "@/lib/legacy-service-pages";
import { legacyCategories, legacyCategoryPath } from "@/lib/legacy-categories";
import { regionList } from "@/lib/regions";
import { getOpenJobs } from "@/lib/jobs";
import { localeHref } from "@/i18n/config";
import { AUTHOR_SLUGS, authorPath } from "@/lib/authors";

// Open careers pages and blog articles come from Firestore; admin edits refresh this immediately, hourly is the safety net.
export const revalidate = 3600;

// Other restored Pano2VR tours (see legacyTours in next.config.mjs).
const legacyTourPaths = [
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

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, openJobs, articles] = await Promise.all([getProjects(), getOpenJobs(), getBlogEntries()]);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: siteUrl("/"), changeFrequency: "weekly", priority: 1 },
    { url: siteUrl("/about-us"), changeFrequency: "monthly", priority: 0.8 },
    { url: siteUrl("/about-us/studio"), changeFrequency: "monthly", priority: 0.7 },
    { url: siteUrl("/meta"), changeFrequency: "monthly", priority: 0.7 },
    { url: siteUrl("/projects"), changeFrequency: "weekly", priority: 0.9 },
    { url: siteUrl("/services"), changeFrequency: "monthly", priority: 0.9 },
    { url: siteUrl("/contact"), changeFrequency: "yearly", priority: 0.6 },
    { url: siteUrl("/booking"), changeFrequency: "monthly", priority: 0.6 },
    { url: siteUrl("/blog"), changeFrequency: "weekly", priority: 0.7 },
    { url: siteUrl("/careers"), changeFrequency: "monthly", priority: 0.5 },
    { url: siteUrl("/expos"), changeFrequency: "monthly", priority: 0.5 },
    { url: siteUrl("/privacy-policy"), changeFrequency: "yearly", priority: 0.3 },
    { url: siteUrl("/terms-of-use"), changeFrequency: "yearly", priority: 0.3 },
    { url: siteUrl("/meta/app/edtech"), changeFrequency: "yearly", priority: 0.4 },
    // Next.js page with an Arabic twin (not a static Pano2VR tour): the old Pandamart / Foodpanda tour URL.
    { url: siteUrl("/tours/pandamart"), changeFrequency: "monthly", priority: 0.6 },
    { url: siteUrl("/visualization-proposal"), changeFrequency: "yearly", priority: 0.4 },
    { url: siteUrl("/my-bookings"), changeFrequency: "yearly", priority: 0.3 },
    // HMR 360 tours served from public/tours/hmr (see rewrites in next.config.mjs).
    ...["one-bedroom", "two-bedroom", "three-bedroom", "four-bedroom", "penthouse", "townhouse"].map((unit) => ({
      url: siteUrl(`/tours/hmr/${unit}`),
      changeFrequency: "yearly" as const,
      priority: 0.4,
    })),
    ...legacyTourPaths.map((path) => ({ url: siteUrl(path), changeFrequency: "yearly" as const, priority: 0.4 })),
    ...legacyCategories.map((category) => ({
      url: siteUrl(legacyCategoryPath(category.slug)),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];

  // Only genuinely open roles: closed or expired job pages are noindex and stay out of the sitemap.
  const jobRoutes: MetadataRoute.Sitemap = openJobs.map((job) => ({
    url: siteUrl(`/careers/${job.slug}`),
    lastModified: new Date(job.updatedAt),
    changeFrequency: "weekly",
    priority: 0.5,
  }));

  // Every published article, migrated or written in /admin (drafts, unpublished and deleted ones never appear).
  // The migrated ones keep their original yearly cadence; new posts are refreshed monthly.
  const articleRoutes: MetadataRoute.Sitemap = articles.map((article) => ({
    url: siteUrl(article.path),
    lastModified: new Date(`${article.modified.replace(" ", "T")}Z`),
    changeFrequency: article.legacy ? "yearly" : "monthly",
    priority: 0.6,
  }));

  const blogCategoryRoutes: MetadataRoute.Sitemap = blogCategories.map((c) => ({
    url: siteUrl(`/blog/${c.slug}`),
    changeFrequency: "weekly",
    priority: 0.6,
  }));

  const projectRoutes: MetadataRoute.Sitemap = projects.map((p) => ({
    url: siteUrl(`/projects/${p.slug}`),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const serviceRoutes: MetadataRoute.Sitemap = [...services.map((s) => s.slug), interactiveServicesSlug].map((slug) => ({
    url: siteUrl(servicePath(slug)),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const architecturalSubServiceRoutes: MetadataRoute.Sitemap = architecturalSubServiceSlugs.map((slug) => ({
    url: siteUrl(architecturalSubServicePath(slug)),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const threeDVisualizationSubServiceRoutes: MetadataRoute.Sitemap = threeDVisualizationSubServiceSlugs.map((slug) => ({
    url: siteUrl(threeDVisualizationSubServicePath(slug)),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const brandingMarketingSubServiceRoutes: MetadataRoute.Sitemap = brandingMarketingSubServicePaths.map((path) => ({
    url: siteUrl(path),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const legacyServiceRoutes: MetadataRoute.Sitemap = Object.values(legacyServicePages).map((page) => ({
    url: siteUrl(page.path),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  // Country landing pages. These keep their original WordPress paths but are
  // no longer in legacySeoPages, so they are listed explicitly here.
  const regionRoutes: MetadataRoute.Sitemap = regionList.map((region) => ({
    url: siteUrl(region.path),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  // Blog author pages (src/lib/authors.ts), linked from every article's byline.
  const authorRoutes: MetadataRoute.Sitemap = AUTHOR_SLUGS.map((slug) => ({
    url: siteUrl(authorPath(slug)),
    changeFrequency: "monthly",
    priority: 0.4,
  }));

  const allRoutes = [...staticRoutes, ...jobRoutes, ...articleRoutes, ...blogCategoryRoutes, ...authorRoutes, ...projectRoutes, ...serviceRoutes, ...architecturalSubServiceRoutes, ...threeDVisualizationSubServiceRoutes, ...brandingMarketingSubServiceRoutes, ...legacyServiceRoutes, ...regionRoutes];

  // Some sub-service slugs (e.g. cinematics) exist both in the flat `services`
  // list, for servicePath()-driven surfaces like the contact form and llms.txt,
  // and in their own sub-service route list above - de-dupe by final URL so
  // neither produces a duplicate sitemap entry.
  const seen = new Set<string>();
  const englishRoutes = allRoutes.filter((route) => {
    if (seen.has(route.url)) return false;
    seen.add(route.url);
    return true;
  });

  // Arabic mirror (ARABIC.md): every English page below has an /ar twin, so each
  // pair is listed with hreflang alternates. Not mirrored: roles from Firestore
  // (English only), articles that have no Arabic version yet, and the static Pano2VR tours.
  const englishOnly = new Set<string>([
    ...jobRoutes.map((route) => route.url),
    ...articles.filter((article) => article.titleAr === undefined).map((article) => siteUrl(article.path)),
    ...legacyTourPaths.map((path) => siteUrl(path)),
    ...staticRoutes.filter((route) => route.url.includes("/tours/") && !route.url.includes("/tours/pandamart")).map((route) => route.url),
  ]);
  const arabicUrl = (url: string) => siteUrl(localeHref("ar", url.slice(siteConfig.url.length) || "/"));

  return englishRoutes.flatMap((route) => {
    if (englishOnly.has(route.url)) return [route];
    const ar = arabicUrl(route.url);
    const languages = { en: route.url, ar, "x-default": route.url };
    return [
      { ...route, alternates: { languages } },
      { ...route, url: ar, alternates: { languages } },
    ];
  });
}
