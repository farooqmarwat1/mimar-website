import type { Metadata } from "next";
import type { SiteArticle } from "@/lib/posts";
import { articleJsonLd, breadcrumbJsonLd, buildMetadata, faqJsonLd } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { blocksToPlainText, stripInlineLinks } from "@/lib/content-blocks";
import { articleCategories, blogCategories } from "@/lib/legacy-seo";
import { localeHref } from "@/i18n/config";
import { blogUi, localizeBlogCategory } from "@/lib/ar/blog-ui";
import { ARTICLE_COVERS } from "@/lib/article-images";
import { articleWriter, authorName, authorPath } from "@/lib/authors";
import { siteUrl } from "@/lib/site-url";
import { youtubeVideoInfo } from "@/content/youtube-videos";
import { videoObjectJsonLd } from "@/lib/video-schema";

const isoDate = (date: string) => (date ? `${date.replace(" ", "T")}Z` : undefined);

/**
 * The article's own picture for Open Graph and the Article JSON-LD: the cover of a
 * post written in /admin, else the migrated article's hero picture (ARTICLE_COVERS),
 * else the first image in the body (every migrated WordPress article has one).
 * Without it, migrated articles shared the site-wide OG image and their Article
 * schema had no `image`.
 */
export function articleImage(page: SiteArticle) {
  if (page.cover) {
    return { url: new URL(page.cover.url, siteConfig.url).toString(), alt: page.cover.alt, width: page.cover.width, height: page.cover.height };
  }
  const hero = ARTICLE_COVERS[page.path];
  if (hero) {
    return { url: new URL(hero.src, siteConfig.url).toString(), alt: page.lang === "ar" ? hero.ar : hero.en, width: undefined, height: undefined };
  }
  const first = page.blocks.find((block) => block.type === "img");
  if (first?.type !== "img") return undefined;
  return { url: new URL(first.src, siteConfig.url).toString(), alt: first.alt, width: first.width, height: first.height };
}

/** The writer credited in the byline and the schema (src/lib/authors.ts). */
export const pageWriter = (page: SiteArticle) => articleWriter({ author: page.author, categories: articleCategories(page) });

/**
 * <head> data for an article page in either language. `path` is always the
 * English path; the Arabic page's canonical becomes /ar/..., and the en/ar/x-default
 * pair is only emitted when the other language really exists.
 */
export function blogMetadata(page: SiteArticle): Metadata {
  const found = articleImage(page);
  const writer = pageWriter(page);
  const writerUrl = siteUrl(localeHref(page.lang, authorPath(writer)));
  const metadata = buildMetadata({
    title: page.seoTitle,
    description: page.description,
    path: page.path,
    keywords: page.keywords,
    ogImage: found?.url,
    locale: page.lang,
    hreflang: page.hasAr,
  });
  const image = found
    ? { url: found.url, alt: found.alt, ...(found.width && found.height ? { width: found.width, height: found.height } : {}) }
    : undefined;
  return {
    ...metadata,
    authors: [{ name: authorName(writer, page.lang), url: writerUrl }],
    openGraph: {
      ...metadata.openGraph,
      type: "article",
      publishedTime: isoDate(page.published),
      modifiedTime: isoDate(page.modified),
      authors: [writerUrl],
      ...(image ? { images: [image] } : {}),
    },
    twitter: { card: "summary_large_image", title: page.seoTitle, description: page.description, ...(image ? { images: [image] } : {}) },
  };
}

export function blogPostJsonLd(page: SiteArticle) {
  const imageUrl = page.cover ? new URL(page.cover.url, siteConfig.url).toString() : undefined;
  const category = blogCategories.find((item) => item.slug === page.categories?.[0]);
  const section = category ? localizeBlogCategory(category, page.lang).label : undefined;
  const places = (page.geoTerms ?? []).map((name) => ({ "@type": "Place", name }));
  return {
    ...articleJsonLd({ ...page, image: imageUrl, locale: page.lang, writer: pageWriter(page) }),
    "@type": "BlogPosting",
    image: page.cover
      ? { "@type": "ImageObject", url: imageUrl, contentUrl: imageUrl, caption: page.cover.alt, width: page.cover.width, height: page.cover.height }
      : undefined,
    articleSection: section,
    wordCount: blocksToPlainText(page.blocks).split(/\s+/).filter(Boolean).length,
    // The places the article is written for (local search and answer engines).
    contentLocation: places.length ? places : undefined,
    isAccessibleForFree: true,
    citation: page.sources?.map((source) => ({ "@type": "CreativeWork", name: source.title, url: source.url })),
  };
}

/**
 * A VideoObject for each YouTube video embedded in the article that we hold details for
 * (src/content/youtube-videos.ts), so the article can show up in Google's video results.
 */
export function articleVideoJsonLd(page: SiteArticle) {
  const seen = new Set<string>();
  return page.blocks.flatMap((block) => {
    if (block.type !== "embed" || seen.has(block.id)) return [];
    seen.add(block.id);
    const info = youtubeVideoInfo(block.id);
    const node = info && videoObjectJsonLd(info);
    return node ? [node] : [];
  });
}

/** BreadcrumbList + Article/BlogPosting (+ FAQPage when the Q&A is shown on the page) for an article page. */
export function articleStructuredData(page: SiteArticle) {
  const ui = blogUi(page.lang);
  const href = (path: string) => localeHref(page.lang, path);
  const category = page.isPost ? blogCategories.find((item) => item.slug === page.categories?.[0]) : undefined;
  return [
    breadcrumbJsonLd(
      page.isPost
        ? [
            { name: ui.home, path: href("/") },
            { name: ui.blog, path: href("/blog") },
            // The article's category page, so Google sees the same Blog > Category > Article trail as visitors.
            ...(category ? [{ name: localizeBlogCategory(category, page.lang).label, path: href(`/blog/${category.slug}`) }] : []),
            { name: page.title, path: href(page.path) },
          ]
        : [
            { name: ui.home, path: href("/") },
            { name: page.title, path: href(page.path) },
          ],
    ),
    page.isPost ? blogPostJsonLd(page) : articleJsonLd({ ...page, image: articleImage(page)?.url, locale: page.lang, writer: pageWriter(page) }),
    ...articleVideoJsonLd(page),
    // FAQPage only because the same Q&A is rendered on the page.
    ...(page.faq?.length ? [faqJsonLd(page.faq.map((item) => ({ question: item.question, answer: stripInlineLinks(item.answer) })))] : []),
  ];
}
