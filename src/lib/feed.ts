import { localeHref, type Locale } from "@/i18n/config";
import { getBlogEntries, type BlogEntry } from "@/lib/blog-store";
import { stripInvisible } from "@/lib/content-blocks";
import { siteConfig } from "@/lib/site-config";
import { siteUrl } from "@/lib/site-url";

/** Newest articles a feed carries: enough for a crawler to notice every new post. */
export const FEED_SIZE = 50;

export const feedPath = (lang: Locale) => (lang === "ar" ? "/ar/feed.xml" : "/feed.xml");

const channel: Record<Locale, { title: string; description: string }> = {
  en: { title: "Mimar Studios Blog", description: "Articles on architecture, 3D visualization and real estate marketing from Mimar Studios." },
  ar: { title: "مدونة استوديوهات معمار", description: "مقالات استوديوهات معمار في العمارة والتصور ثلاثي الأبعاد والتسويق العقاري." },
};

const escapeXml = (text: string) =>
  stripInvisible(text)
    // Control characters XML 1.0 does not allow at all, escaped or not.
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/** Entry dates are "2026-10-21 08:30:00" in UTC (blog-store.ts). */
const rssDate = (value: string) => new Date(`${value.replace(" ", "T")}Z`).toUTCString();

/** RSS 2.0 of the newest published articles. Arabic lists only articles that have an Arabic version. */
export async function blogFeed(lang: Locale): Promise<Response> {
  const entries: BlogEntry[] = (await getBlogEntries())
    .filter((entry) => lang === "en" || entry.titleAr !== undefined)
    .sort((a, b) => b.published.localeCompare(a.published))
    .slice(0, FEED_SIZE);

  const items = entries.map((entry) => {
    const title = lang === "ar" ? entry.titleAr! : entry.title;
    const description = (lang === "ar" ? entry.descriptionAr : entry.description) ?? "";
    const url = escapeXml(siteUrl(localeHref(lang, entry.path)));
    return [
      "<item>",
      `<title>${escapeXml(title)}</title>`,
      `<link>${url}</link>`,
      `<guid isPermaLink="true">${url}</guid>`,
      `<pubDate>${rssDate(entry.published)}</pubDate>`,
      `<description>${escapeXml(description)}</description>`,
      "</item>",
    ].join("");
  });

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "<channel>",
    `<title>${escapeXml(channel[lang].title)}</title>`,
    `<link>${siteUrl(localeHref(lang, "/blog"))}</link>`,
    `<description>${escapeXml(channel[lang].description)}</description>`,
    `<language>${lang}</language>`,
    // A file, so no trailing slash (site-url.ts).
    `<atom:link href="${siteConfig.url}${feedPath(lang)}" rel="self" type="application/rss+xml"/>`,
    ...items,
    "</channel>",
    "</rss>",
  ].join("\n");

  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
