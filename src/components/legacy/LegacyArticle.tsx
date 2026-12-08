import Image from "next/image";
import Link from "@/components/ui/Link";
import { ArticleCta, KeepReading, articleSidebar } from "@/components/blog/ArticleExtras";
import { splitInlineLinks } from "@/lib/content-blocks";
import { finalInternalPath } from "@/lib/internal-redirects";
import { linkedText } from "@/components/ui/LinkedText";
import RegionLinks from "@/components/regions/RegionLinks";
import type { SiteArticle } from "@/lib/posts";
import { localeHref, localizeDigits, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { blogUi, localizeBlogCategory } from "@/lib/ar/blog-ui";
import { articleCategories, blogCategories } from "@/lib/legacy-seo";
import { RENDER_ALT } from "@/lib/render-alt";
import { ARTICLE_COVERS } from "@/lib/article-images";
import { REVIEWER, authorName, authorPath } from "@/lib/authors";
import { articleService } from "@/lib/article-service";
import { pageWriter } from "@/lib/blog-seo";
import { mediaSrc } from "@/lib/media";

// Inline `[label](/path)` links and `**bold**`. Text with neither is returned as the bare string, so
// its markup is unchanged. Arabic digits are applied to the visible text only, after the links are
// split out: converting the whole string first turned "/vr-360-tours" into a 404 (27 Nov 2026).
// Old link targets go straight to their final URL (src/lib/internal-redirects.ts).
function renderInline(text: string, lang: Locale) {
  const show = (value: string) => (lang === "ar" ? localizeDigits(value, lang) : value);
  const parts = splitInlineLinks(text);
  if (parts.length === 1 && !parts[0].href && !parts[0].bold) return show(text);
  return parts.map((part, index) => {
    const node = part.href ? (
      <Link key={index} href={localeHref(lang, finalInternalPath(part.href))} className="text-accent underline underline-offset-4 hover:no-underline">
        {show(part.text)}
      </Link>
    ) : (
      show(part.text)
    );
    return part.bold ? (
      <strong key={index} className="font-semibold text-ink">
        {node}
      </strong>
    ) : (
      node
    );
  });
}

const ARABIC_LETTER = /[؀-ۿ]/;

/**
 * Text for the page language. Arabic gets Eastern digits, and a block with no
 * Arabic letters at all (a product list, a URL, a phone number) is isolated as
 * LTR so a trailing colon or "+" does not jump to the wrong side of it.
 */
function renderText(text: string, lang: Locale) {
  if (lang !== "ar") return renderInline(text, lang);
  const content = renderInline(text, lang);
  return ARABIC_LETTER.test(text) ? content : <bdi dir="ltr">{content}</bdi>;
}

/**
 * The hero is the post's cover, else the picture supplied for that article (ARTICLE_COVERS), else a
 * clean studio render (the same article always gets the same one). The first image in a migrated
 * article is often a graphic with the title written in it, which cannot sit behind a heading.
 */
const HERO_RENDERS = ["/hero/02-sunset.webp", "/hero/01-aerial.webp", "/hero/02-exterior.webp", "/hero/03-courtyard.webp", "/hero/05-amenity.webp", "/hero/04-lobby.webp"];

function heroImage(page: SiteArticle, lang: Locale) {
  if (page.cover) return { src: page.cover.url, alt: page.cover.alt };
  const supplied = ARTICLE_COVERS[page.path];
  if (supplied) return { src: supplied.src, alt: supplied[lang === "ar" ? "ar" : "en"] };
  const sum = [...page.path].reduce((total, character) => total + character.charCodeAt(0), 0);
  const src = HERO_RENDERS[sum % HERO_RENDERS.length];
  return { src, alt: RENDER_ALT[src][lang === "ar" ? "ar" : "en"] };
}

function formatDate(value: string, lang: Locale) {
  const date = new Date(value.replace(" ", "T"));
  if (Number.isNaN(date.getTime())) return "";
  const text = new Intl.DateTimeFormat(lang === "ar" ? "ar" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(date);
  return localizeDigits(text, lang);
}

/** Link and bold markers removed, for the "In this article" list. */
const plainText = (text: string) => splitInlineLinks(text).map((part) => part.text).join("");

/**
 * Shared article template for preserved legacy content, used by both the
 * root [...legacy] catch-all and /blog/[category] (which needs to render an
 * individual article whenever the segment isn't one of the known category
 * slugs - see that route for why). `lang="ar"` renders the translated
 * article (/ar/...) with RTL-correct bullets and localized chrome.
 *
 * Layout (owner-approved 30 Nov 2026): a short full-width hero with the title,
 * an "In this article" list on the leading side, the text, then more articles
 * and a closing banner. The words of every article are unchanged.
 */
export default function LegacyArticle({ page, lang = "en" }: { page: SiteArticle; lang?: Locale }) {
  const ar = lang === "ar";
  const copy = getDictionary(lang).legacyArticle;
  const ui = blogUi(lang);
  const show = (text: string) => (ar ? localizeDigits(text, lang) : text);
  // Posts written in /admin are filed under one of the four blog categories; the breadcrumb links to its page.
  const category = page.isPost ? blogCategories.find((item) => item.slug === page.categories?.[0]) : undefined;
  const hero = heroImage(page, lang);
  const sections = page.blocks.flatMap((block, index) => (block.type === "h2" ? [{ id: `section-${index}`, label: show(plainText(block.text)) }] : []));
  const words = page.blocks.reduce((total, block) => total + ("text" in block ? block.text.split(/\s+/).filter(Boolean).length : 0), 0);
  const minutes = Math.max(1, Math.round(words / 200));
  const updated = formatDate(page.modified || page.published, lang);
  const writer = pageWriter(page);
  // One link to the service page this article is about (src/lib/article-service.ts).
  const service = articleService({ path: page.path, categories: articleCategories(page) });
  const sidebar = articleSidebar(page, lang);

  // The dark quote box: in the leading column on wide screens, and (same wording) under the intro on phones
  // and tablets, where that column is hidden. `source` names the spot for analytics (data-quote).
  const quoteBox = (source: string, className = "") => (
    <div className={`rounded-2xl bg-ink p-5 text-paper ${className}`.trim()}>
      <p className="text-lg font-medium leading-snug tracking-tight rtl:tracking-normal">{sidebar.title}</p>
      <p className="mt-2 text-sm text-paper/70">{sidebar.body}</p>
      <Link href={localeHref(lang, "/contact")} data-quote={source} className="button-pill mt-4 text-paper">{sidebar.button}</Link>
      {sidebar.link && (
        <Link href={sidebar.link.href} className="mt-4 block text-sm text-paper/80 underline underline-offset-4 hover:text-accent">{sidebar.link.label}</Link>
      )}
    </div>
  );

  const sectionList = (
    <ol className="grid gap-1 border-s border-line">
      {sections.map((section) => (
        <li key={section.id}>
          <a href={`#${section.id}`} className="-ms-px block border-s border-transparent py-1.5 ps-4 text-sm leading-snug text-muted hover:border-accent hover:text-ink">
            {section.label}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <article className="pt-14">
      <header className="relative isolate flex min-h-[27rem] items-end overflow-hidden bg-ink text-paper md:min-h-[34rem] 2xl:min-h-[38rem]">
        <Image src={hero.src} alt={hero.alt} title={page.title} fill priority quality={90} sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/85 via-black/55 to-black/20 rtl:bg-gradient-to-l" />
        <div className="container-page w-full py-9 md:py-12">
          <nav aria-label="Breadcrumb" className="eyebrow text-paper/70">
            <Link href={localeHref(lang, "/")} className="hover:text-accent">{copy.home}</Link> /{" "}
            <Link href={localeHref(lang, "/blog")} className="hover:text-accent">{ui.blog}</Link>
            {category && (
              <>
                {" "}/{" "}
                <Link href={localeHref(lang, `/blog/${category.slug}`)} className="text-paper hover:text-accent">{localizeBlogCategory(category, lang).label}</Link>
              </>
            )}
          </nav>
          <h1
            className={
              ar
                ? "mt-4 max-w-5xl text-[clamp(1.75rem,3.8vw,3.5rem)] font-medium leading-[1.35]"
                : "mt-4 max-w-5xl text-[clamp(1.75rem,3.8vw,4rem)] font-medium leading-[1.1] tracking-[-.035em]"
            }
          >
            {show(page.title)}
          </h1>
          <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-paper/80">
            {/* Byline (1 Dec 2026): the writer, and the General Manager who reviews every article. */}
            <span>
              {copy.by}{" "}
              <Link href={localeHref(lang, authorPath(writer))} rel="author" className="font-medium text-paper underline-offset-4 hover:text-accent hover:underline">
                {authorName(writer, lang)}
              </Link>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {copy.reviewedBy}{" "}
              <Link href={localeHref(lang, authorPath(REVIEWER))} className="font-medium text-paper underline-offset-4 hover:text-accent hover:underline">
                {authorName(REVIEWER, lang)}
              </Link>
            </span>
            {updated && (
              <>
                <span aria-hidden="true">·</span>
                <span>{copy.updated} {updated}</span>
              </>
            )}
            <span aria-hidden="true">·</span>
            <span>{show(String(minutes))} {copy.minRead}</span>
          </p>
        </div>
      </header>

      <div className="container-page mt-10 grid gap-10 lg:mt-14 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16">
        <aside className="hidden lg:block">
          <div className="sticky top-28 grid max-h-[calc(100vh-8rem)] gap-8 overflow-y-auto">
            {sections.length > 0 && (
              <nav aria-label={copy.inThisArticle}>
                <p className="eyebrow mb-4 text-muted">{copy.inThisArticle}</p>
                {sectionList}
              </nav>
            )}
            {quoteBox("article-sidebar")}
          </div>
        </aside>

        <div className="min-w-0 w-full max-w-[56rem] xl:mx-auto">
          {sections.length > 0 && (
            <details className="mb-8 rounded-xl border border-line p-4 lg:hidden">
              <summary className="cursor-pointer text-sm font-medium">{copy.inThisArticle}</summary>
              <div className="mt-3">{sectionList}</div>
            </details>
          )}
          <p className="mb-8 border-s-2 border-accent ps-5 text-lg leading-relaxed text-ink md:text-xl">{show(page.description)}</p>
          {quoteBox("article-sidebar-mobile", "mb-8 lg:hidden")}

          {page.blocks.map((block, index) => {
            if (block.type === "img") {
              return (
                <figure key={`${block.src}-${index}`} className="my-9">
                  <Image
                    src={block.src}
                    alt={block.alt}
                    title={block.alt || undefined}
                    width={block.width ?? 2000}
                    height={block.height ?? 1250}
                    sizes="(max-width: 768px) 100vw, 768px"
                    className="h-auto w-full rounded-xl"
                  />
                </figure>
              );
            }
            if (block.type === "video") {
              return (
                <video
                  key={`${block.src}-${index}`}
                  className="mt-9 h-auto w-full rounded-xl bg-ink/5"
                  controls
                  playsInline
                  poster={block.poster}
                  // metadata rather than none, so a clip with no poster of its
                  // own still shows its first frame instead of a black box.
                  preload="metadata"
                >
                  <source src={mediaSrc(block.src)} />
                </video>
              );
            }
            if (block.type === "embed") {
              return (
                <div key={`${block.id}-${index}`} className="relative mt-9 aspect-video w-full overflow-hidden rounded-xl bg-ink/5">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${block.id}`}
                    title={page.title}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 h-full w-full border-0"
                  />
                </div>
              );
            }
            if (block.type === "h2") return <h2 key={`${block.text}-${index}`} id={`section-${index}`} className="mb-4 mt-12 scroll-mt-28 text-[1.75rem] font-medium leading-tight tracking-[-.025em] first:mt-0 md:text-[2rem] rtl:leading-[1.4] rtl:tracking-normal">{renderText(block.text, lang)}</h2>;
            if (block.type === "h3") return <h3 key={`${block.text}-${index}`} className="mb-3 mt-8 text-xl font-medium leading-snug tracking-tight rtl:tracking-normal">{renderText(block.text, lang)}</h3>;
            if (block.type === "li") return <p key={`${block.text}-${index}`} className="mt-2.5 ms-5 text-[1.0625rem] leading-[1.75] text-ink/80 before:-ms-5 before:me-3 before:text-accent before:content-['•'] rtl:leading-[2]">{renderText(block.text, lang)}</p>;
            return <p key={`${block.text}-${index}`} className="mt-5 text-[1.0625rem] leading-[1.8] text-ink/80 rtl:leading-[2]">{renderText(block.text, lang)}</p>;
          })}
          {page.faq && (
            <section aria-labelledby="article-faq-heading" className="mt-16">
              <h2 id="article-faq-heading" className="mb-6 text-[1.75rem] font-medium tracking-[-.025em] md:text-[2rem] rtl:tracking-normal">{ui.faqHeading}</h2>
              {/* Click-to-open, like the FAQs on the service and region pages. The answers stay in the HTML. */}
              <div className="border-t border-line">
                {page.faq.map((item) => (
                  <details key={item.question} className="motion-row group border-b border-line py-6">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6">
                      <h3 className="text-lg font-normal tracking-tight rtl:tracking-normal">{show(item.question)}</h3>
                      <span aria-hidden="true" className="eyebrow shrink-0 text-muted transition-transform group-open:rotate-45">+</span>
                    </summary>
                    <p className="section-body mt-4">{renderText(item.answer, lang)}</p>
                  </details>
                ))}
              </div>
            </section>
          )}
          {page.related && (
            <section aria-labelledby="article-related-heading" className="mt-16">
              <h2 id="article-related-heading" className="eyebrow mb-4 text-muted">{ui.relatedHeading}</h2>
              <ul className="border-t border-line">
                {page.related.map((item) => (
                  <li key={item.path} className="border-b border-line">
                    <Link href={localeHref(lang, finalInternalPath(item.path))} className="flex items-center justify-between gap-4 py-4 text-lg hover:text-accent">
                      {show(item.label)}
                      <span aria-hidden="true" className="text-accent">{ar ? "↖" : "↗"}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {page.sources && (
            <section aria-labelledby="article-sources-heading" className="mt-16">
              <h2 id="article-sources-heading" className="eyebrow mb-4 text-muted">{ui.sourcesHeading}</h2>
              <ul className="grid gap-2 text-sm text-muted">
                {page.sources.map((source) => (
                  <li key={source.url}>
                    <a href={source.url} target="_blank" rel="noopener noreferrer" className="hover:text-accent hover:underline">
                      {source.title}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {service && (
            <section aria-labelledby="article-service-heading" className="mt-16">
              <h2 id="article-service-heading" className="eyebrow mb-4 text-muted">{copy.relatedService}</h2>
              <Link href={localeHref(lang, service.path)} className="group block border-y border-line py-5 hover:text-accent">
                <span className="flex items-center justify-between gap-4 text-lg">
                  <span className="first-letter:uppercase">{service.label[lang]}</span>
                  <span aria-hidden="true" className="text-accent">{ar ? "↖" : "↗"}</span>
                </span>
                <span className="mt-1 block text-sm text-muted group-hover:text-muted">{service.blurb[lang]}</span>
              </Link>
            </section>
          )}
          <RegionLinks lang={lang} compact />
          <p className="section-body mt-10 max-w-2xl">{linkedText(copy.studioLine, lang)}</p>
          {page.keywords.length > 0 && <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">{show(page.keywords.join(" · "))}</p>}
        </div>
      </div>

      <KeepReading page={page} lang={lang} />
      <ArticleCta page={page} lang={lang} />
    </article>
  );
}
