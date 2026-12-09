import Image from "next/image";
import Link from "@/components/ui/Link";
import Reveal from "@/components/ui/Reveal";
import { getDictionary } from "@/i18n/dictionaries";
import { localeHref, localizeDigits, type Locale } from "@/i18n/config";
import { getBlogArticle, getBlogEntries } from "@/lib/blog-store";
import { blogCategories } from "@/lib/legacy-seo";
import type { SiteArticle } from "@/lib/posts";
import { ARTICLE_COVERS, CTA_IMAGES } from "@/lib/article-images";

/** The picture that stands for an article: its cover, else its first image. */
function thumbnail(article: SiteArticle, lang: Locale): { src: string; alt: string } | undefined {
  if (article.cover) return { src: article.cover.url, alt: article.cover.alt };
  const supplied = ARTICLE_COVERS[article.path];
  if (supplied) return { src: supplied.src, alt: supplied[lang === "ar" ? "ar" : "en"] };
  const image = article.blocks.find((block) => block.type === "img");
  return image && image.type === "img" ? { src: image.src, alt: image.alt } : undefined;
}

function ArticleCards({ articles, lang }: { articles: SiteArticle[]; lang: Locale }) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {articles.map((article) => {
        const image = thumbnail(article, lang);
        return (
          <li key={article.path}>
            <Link href={localeHref(lang, article.path)} className="group block">
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-line">
                {image && <Image src={image.src} alt={image.alt} fill quality={85} sizes="(max-width: 640px) 100vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />}
              </div>
              <p className="mt-4 text-lg font-medium leading-snug tracking-tight group-hover:text-accent rtl:tracking-normal">{localizeDigits(article.title, lang)}</p>
              <p className="mt-2 line-clamp-2 text-sm text-muted">{localizeDigits(article.description, lang)}</p>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/**
 * The three newest articles, on the home and country pages, so every new post is linked from pages
 * Google already crawls (1 Dec 2026: none of six recent posts was indexed). Taken off the service pages
 * on 9 Dec 2026 (owner choice). Styled like the other home sections: centred eyebrow and two-line
 * heading, sharp-cornered pictures, a rule above each card's date, and the site's pill button.
 */
export async function LatestArticles({ lang = "en" }: { lang?: Locale }) {
  const copy = getDictionary(lang).legacyArticle;
  const picks = (await getBlogEntries())
    .filter((entry) => lang !== "ar" || entry.titleAr !== undefined)
    .sort((a, b) => b.published.localeCompare(a.published))
    .slice(0, 3);
  const articles = (await Promise.all(picks.map(async (entry) => ({ entry, article: await getBlogArticle(entry.path, lang) }))))
    .filter((item): item is { entry: (typeof picks)[number]; article: SiteArticle } => item.article !== null);
  if (articles.length === 0) return null;
  const date = new Intl.DateTimeFormat(lang === "ar" ? "ar" : "en-GB", { day: "numeric", month: "long", year: "numeric" });

  return (
    <section aria-labelledby="latest-articles-heading" className="container-page section-py">
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <p className="eyebrow text-muted">{copy.latestEyebrow}</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 id="latest-articles-heading" className="section-heading mx-auto mt-6">
            <span className="block">{copy.latestArticles}</span>{" "}
            <span className="block text-accent">{copy.latestAccent}</span>
          </h2>
        </Reveal>
      </div>
      <ul className="mx-auto mt-14 grid max-w-7xl gap-x-8 gap-y-12 sm:grid-cols-2 md:mt-16 lg:grid-cols-3">
        {articles.map(({ entry, article }, index) => {
          const image = thumbnail(article, lang);
          return (
            <li key={article.path}>
              <Reveal delay={(index % 3) * 0.05} className="h-full">
                <Link href={localeHref(lang, article.path)} className="group block h-full">
                  <div className="relative aspect-[4/3] overflow-hidden bg-line">
                    {image && <Image src={image.src} alt={image.alt} fill quality={85} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />}
                  </div>
                  <div className="mt-6 border-t border-line pt-5">
                    <time dateTime={entry.published.slice(0, 10)} className="eyebrow text-muted">{localizeDigits(date.format(new Date(entry.published)), lang)}</time>
                    <h3 className="mt-3 text-xl leading-snug tracking-tight transition-colors group-hover:text-accent rtl:tracking-normal">{localizeDigits(article.title, lang)}</h3>
                    <p className="section-body mt-2 line-clamp-2 text-sm">{localizeDigits(article.description, lang)}</p>
                  </div>
                </Link>
              </Reveal>
            </li>
          );
        })}
      </ul>
      <Reveal className="mt-14 flex justify-center">
        <Link href={localeHref(lang, "/blog")} className="button-pill text-ink">{copy.allArticles}</Link>
      </Reveal>
    </section>
  );
}

/** "Keep reading": three other articles, from the same category first, then the newest. */
export async function KeepReading({ page, lang }: { page: SiteArticle; lang: Locale }) {
  const copy = getDictionary(lang).legacyArticle;
  const entries = (await getBlogEntries()).filter((entry) => entry.path !== page.path && (lang !== "ar" || entry.titleAr !== undefined));
  const shared = (categories: string[]) => (categories.some((slug) => page.categories?.includes(slug)) ? 1 : 0);
  const picks = [...entries].sort((a, b) => shared(b.categories) - shared(a.categories) || b.published.localeCompare(a.published)).slice(0, 3);
  const articles = (await Promise.all(picks.map((entry) => getBlogArticle(entry.path, lang)))).filter((item): item is SiteArticle => item !== null);
  if (articles.length === 0) return null;

  return (
    <section aria-labelledby="keep-reading-heading" className="container-page mt-20">
      <div className="mb-6 flex items-end justify-between gap-4">
        <h2 id="keep-reading-heading" className="text-[1.75rem] font-medium tracking-[-.025em] rtl:tracking-normal">{copy.keepReading}</h2>
        <Link href={localeHref(lang, "/blog")} className="text-sm underline underline-offset-4 hover:text-accent">{copy.allArticles}</Link>
      </div>
      <ArticleCards articles={articles} lang={lang} />
    </section>
  );
}

// The closing banner follows the article's blog category: its own picture and heading (owner choice,
// 30 Nov 2026). Articles in no category get the general one.
type Topic = keyof typeof CTA_IMAGES;

// Extra classes for a banner whose subject is off centre: keep it in the frame on narrow screens,
// and mirror it on Arabic pages so the subject stays clear of the text.
const CTA_IMAGE_CLASS: Partial<Record<Topic, string>> = {
  "vr-real-estate": "object-[73%_50%] md:object-center rtl:-scale-x-100",
};

const isTopic = (value: string | undefined): value is Topic => value !== undefined && value !== "general" && value in CTA_IMAGES;

/** The article's category: the one it is filed under, else the category list or address it belongs to. */
function articleTopic(page: SiteArticle): Topic {
  const listed = blogCategories.find((category) => category.articlePaths.includes(page.path))?.slug;
  return [...(page.categories ?? []), listed, ...page.path.split("/")].find(isTopic) ?? "general";
}

/**
 * Wording of the dark sidebar box. Animation and walkthrough articles get their own (with a link to the
 * cinematics page, which the body text only reaches far down); other articles follow their blog category.
 * 3d-visualization and general articles keep the default "Need renders for your project?".
 */
const ANIMATION_PATH = /animation|walkthrough|cinematic/;

export function articleSidebar(page: SiteArticle, lang: Locale) {
  const copy = getDictionary(lang).legacyArticle;
  const animation = ANIMATION_PATH.test(page.path);
  const topic = articleTopic(page);
  const own = animation ? copy.sidebarTopics.animation : topic in copy.sidebarTopics ? copy.sidebarTopics[topic as keyof typeof copy.sidebarTopics] : undefined;
  return {
    title: own?.title ?? copy.sidebarTitle,
    body: own?.body ?? copy.sidebarBody,
    button: copy.sidebarButton,
    link: animation ? { href: localeHref(lang, "/services/3d-visualization/cinematics"), label: copy.sidebarCinematicsLink } : undefined,
  };
}

/** Closing banner of an article: a render behind the title, the points and the two buttons. */
export function ArticleCta({ page, lang }: { page: SiteArticle; lang: Locale }) {
  const copy = getDictionary(lang).legacyArticle;
  const topic = articleTopic(page);
  const images = CTA_IMAGES[topic];
  // Same picture for an article on every render (and in both languages), varied across articles.
  const hash = [...page.path].reduce((sum, char) => (sum * 31 + char.charCodeAt(0)) >>> 0, 0);
  const image = images[hash % images.length];
  return (
    <section aria-labelledby="article-cta-heading" className="container-page mt-20 pb-20">
      <div className="relative isolate overflow-hidden rounded-3xl bg-ink text-paper">
        <Image src={image.src} alt={image[lang === "ar" ? "ar" : "en"]} fill quality={90} sizes="100vw" className={`-z-10 object-cover ${CTA_IMAGE_CLASS[topic] ?? ""}`} />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(10,12,16,.92)_0%,rgba(10,12,16,.72)_45%,rgba(10,12,16,.2)_100%)] rtl:bg-[linear-gradient(270deg,rgba(10,12,16,.92)_0%,rgba(10,12,16,.72)_45%,rgba(10,12,16,.2)_100%)]" />
        <div className="flex min-h-[28rem] max-w-2xl flex-col justify-center px-6 py-14 md:px-14">
          <p className="eyebrow text-accent">{copy.ctaEyebrow}</p>
          <h2 id="article-cta-heading" className="mt-5 text-4xl font-medium leading-[1.05] tracking-[-.04em] md:text-6xl rtl:leading-[1.3] rtl:tracking-normal">{copy.ctaTitles[topic]}</h2>
          <ul className="mt-6 grid gap-2.5 text-paper/90">
            {copy.ctaPoints.map((point) => (
              <li key={point} className="flex gap-3"><span aria-hidden="true" className="text-accent">•</span>{point}</li>
            ))}
          </ul>
          <div className="mt-9 flex flex-wrap items-center gap-6">
            <Link href={localeHref(lang, "/contact")} data-quote="article-banner" className="button-pill text-paper">{copy.ctaButton}</Link>
            <Link href={localeHref(lang, "/projects")} className="text-sm underline underline-offset-4 hover:text-accent">{copy.ctaProjects}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
