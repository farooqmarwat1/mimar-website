import Link from "@/components/ui/Link";
import { BlogArticleList } from "@/components/blog/BlogCatalog";
import { breadcrumbJsonLd, itemListJsonLd, jsonLdScript, personJsonLd } from "@/lib/seo";
import { siteUrl } from "@/lib/site-url";
import { AUTHORS, authorPath, type AuthorSlug } from "@/lib/authors";
import { localeHref, type Locale } from "@/i18n/config";
import { articleCountAr, blogUi } from "@/lib/ar/blog-ui";

// Wording for the author pages. The Arabic avoids gendered forms (see src/lib/authors.ts).
const ui = {
  en: {
    eyebrow: "Blog team",
    written: (name: string) => `Articles by ${name}`,
    reviewed: (name: string) => `Articles reviewed by ${name}`,
    count: (n: number) => `${n} articles`,
  },
  ar: {
    eyebrow: "فريق المدونة",
    written: (name: string) => `مقالات ${name}`,
    reviewed: (name: string) => `مقالات بمراجعة ${name}`,
    count: (n: number) => articleCountAr(n),
  },
} as const;

/**
 * An author page (/authors/<slug>/ and /ar/authors/<slug>/), opened from the byline under an
 * article's title. It reuses the blog category page's layout: name as the H1, role, bio, then the
 * articles the person wrote (or, for the reviewer, reviewed). ProfilePage + Person structured data.
 */
export default function AuthorView({ slug, lang = "en", articles }: { slug: AuthorSlug; lang?: Locale; articles: { path: string; title: string }[] }) {
  const author = AUTHORS[slug];
  const copy = ui[lang];
  const blog = blogUi(lang);
  const href = (path: string) => localeHref(lang, path);
  const listHeading = author.writes ? copy.written(author.name[lang]) : copy.reviewed(author.name[lang]);

  return (
    <div className="pb-24 pt-32 md:pb-32 md:pt-40">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript([
          {
            "@context": "https://schema.org",
            "@type": "ProfilePage",
            url: siteUrl(href(authorPath(slug))),
            inLanguage: lang === "ar" ? "ar" : "en-US",
            mainEntity: { ...personJsonLd(slug, lang), description: author.bio[lang].join(" ") },
          },
          breadcrumbJsonLd([
            { name: blog.home, path: href("/") },
            { name: blog.blog, path: href("/blog") },
            { name: author.name[lang], path: href(authorPath(slug)) },
          ]),
          itemListJsonLd(listHeading, articles.map((article) => ({ name: article.title, path: href(article.path) }))),
        ])}
      />

      <header className="container-page">
        <p className="eyebrow mb-6 text-muted">
          <Link href={href("/blog")} className="hover:text-accent">{blog.breadcrumbBlog}</Link> / {copy.eyebrow}
        </p>
        <h1 className="index-heading">
          <span className="text-ink">{author.name[lang]}</span>
        </h1>
        <p className="eyebrow mt-6 text-accent">{author.role[lang]}</p>
        <div className="mt-8 grid max-w-2xl gap-4">
          {author.bio[lang].map((paragraph) => (
            <p key={paragraph} className="section-body">{paragraph}</p>
          ))}
        </div>
      </header>

      <section className="container-page mt-20" aria-labelledby="author-articles-heading">
        <div className="mb-10 flex items-end justify-between gap-5 border-t border-line pt-8">
          <h2 id="author-articles-heading" className="section-heading">{listHeading}</h2>
          <span className="eyebrow text-muted">{copy.count(articles.length)}</span>
        </div>
        <BlogArticleList articles={articles} lang={lang} />
      </section>
    </div>
  );
}
