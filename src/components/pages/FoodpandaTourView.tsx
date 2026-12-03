import Link from "@/components/ui/Link";
import Reveal from "@/components/ui/Reveal";
import ContactCta from "@/components/sections/ContactCta";
import FaqSection from "@/components/sections/FaqSection";
import { jsonLdScript } from "@/lib/seo";
import { arClass, forwardArrow, localizedBreadcrumb } from "@/lib/page-helpers";
import { foodpandaTourContent, foodpandaUploadDate, foodpandaVideos } from "@/content/pages/foodpanda-tour";
import { siteConfig } from "@/lib/site-config";
import { getDictionary } from "@/i18n/dictionaries";
import { isRtl, localeHref, type Locale } from "@/i18n/config";
import Num from "@/i18n/Num";
import { mediaUrl } from "@/lib/media";

export const FOODPANDA_TOUR_PATH = "/tours/pandamart";
const VIDEO_DIR = "/projects/foodpanda-pandamart";
const abs = (path: string) => new URL(path, siteConfig.url).toString();

const numLabel = (lang: Locale, index: number) =>
  isRtl(lang) ? <Num value={String(index + 1).padStart(2, "0")} locale={lang} /> : String(index + 1).padStart(2, "0");

/** Shared body of /tours/pandamart and /ar/tours/pandamart. */
export function FoodpandaTourView({ lang = "en" }: { lang?: Locale }) {
  const c = foodpandaTourContent[lang];
  const dict = getDictionary(lang);
  const pageUrl = abs(localeHref(lang, FOODPANDA_TOUR_PATH));
  const arrow = forwardArrow(lang);

  const videoObjects = c.experiences.map((experience) => {
    const video = foodpandaVideos[experience.id];
    return {
      "@type": "VideoObject",
      "@id": `${pageUrl}#video-${experience.id}`,
      name: experience.videoName,
      description: experience.videoDescription,
      thumbnailUrl: abs(`${VIDEO_DIR}/${video.file}-poster.jpg`),
      contentUrl: mediaUrl(`${VIDEO_DIR}/${video.file}.mp4`),
      embedUrl: `${pageUrl}#${experience.id}`,
      uploadDate: foodpandaUploadDate,
      duration: video.duration,
      width: video.width,
      height: video.height,
      encodingFormat: "video/mp4",
      inLanguage: lang,
      publisher: { "@id": `${siteConfig.url}/#organization` },
    };
  });

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript([
          localizedBreadcrumb(lang, [
            { name: c.home, path: "/" },
            { name: c.breadcrumbInteractive, path: "/services/interactive-services" },
            { name: c.breadcrumbName, path: FOODPANDA_TOUR_PATH },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": pageUrl,
            url: pageUrl,
            name: c.title,
            description: c.description,
            inLanguage: lang,
            isPartOf: { "@id": `${siteConfig.url}/#website` },
            primaryImageOfPage: abs(`${VIDEO_DIR}/${foodpandaVideos.game.file}-poster.jpg`),
            video: videoObjects.map((video) => ({ "@id": video["@id"] })),
          },
          ...videoObjects.map((video) => ({ "@context": "https://schema.org", ...video })),
        ])}
      />

      <header className="relative isolate flex min-h-[40rem] items-end overflow-hidden bg-ink text-paper md:min-h-[48rem]">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={`${VIDEO_DIR}/${foodpandaVideos.game.file}-poster.jpg`}
          className="absolute inset-0 z-0 h-full w-full object-cover"
          aria-label={c.heroVideoLabel}
        >
          <source src={mediaUrl(`${VIDEO_DIR}/${foodpandaVideos.game.file}.mp4`)} type="video/mp4" />
        </video>
        <div className={`absolute inset-0 z-10 bg-gradient-to-r from-ink/90 via-ink/60 to-ink/10${arClass(lang, "rtl:bg-gradient-to-l")}`} />
        <div className="container-page relative z-20 w-full pb-16 pt-36 md:pb-24 md:pt-44">
          <Reveal><p className="eyebrow text-paper/70">{c.eyebrow}</p></Reveal>
          <Reveal delay={0.05}>
            <h1 className={`mt-8 max-w-5xl break-words text-[clamp(2.4rem,9vw,6.5rem)] font-medium uppercase leading-[.9] tracking-[-.06em]${arClass(lang, "rtl:leading-[1.25]")}`}>
              {c.h1}
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-9 max-w-xl text-lg leading-relaxed text-paper/85 md:text-xl">{c.heroBody}</p>
          </Reveal>
          <Reveal delay={0.15}><Link href="#game" className="button-pill mt-10 text-paper">{c.heroCta}</Link></Reveal>
        </div>
      </header>

      <section className="container-page py-20 md:py-28">
        <div className="grid gap-6 md:grid-cols-[minmax(0,0.4fr)_minmax(0,1fr)] md:gap-16">
          <p className="eyebrow text-muted">{c.introEyebrow}</p>
          <div>
            <h2 className="section-heading">{c.introHeading}<span className="text-accent">{c.introAccent}</span></h2>
            <p className="section-body mt-6 max-w-2xl">{c.introBody}</p>
          </div>
        </div>
      </section>

      {c.experiences.map((experience, index) => {
        const video = foodpandaVideos[experience.id];
        const reverse = index % 2 === 1;
        const square = video.width === video.height;
        return (
          <section key={experience.id} id={experience.id} className="scroll-mt-24 border-t border-line">
            <div className={`container-page grid gap-10 py-16 md:items-center md:gap-16 md:py-24 ${square ? "md:grid-cols-[minmax(0,1fr)_minmax(0,.8fr)]" : "md:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)]"}`}>
              <div className={reverse ? "md:order-2" : undefined}>
                <Reveal><p className="eyebrow text-accent">{experience.eyebrow}</p></Reveal>
                <Reveal delay={0.05}>
                  <h2 className="mt-6 text-3xl font-medium uppercase tracking-[-.04em] md:text-5xl">{experience.title}</h2>
                </Reveal>
                <Reveal delay={0.1}><p className="section-body mt-6 max-w-xl">{experience.description}</p></Reveal>
                <ul className="mt-8 max-w-xl border-t border-line">
                  {experience.points.map((point) => (
                    <li key={point} className="flex gap-3 border-b border-line py-4 text-sm leading-relaxed md:text-base">
                      <span aria-hidden="true" className="text-accent">{arrow}</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Reveal>
                <figure className={reverse ? "md:order-1" : undefined}>
                  <video
                    controls
                    playsInline
                    preload="none"
                    poster={`${VIDEO_DIR}/${video.file}-poster.jpg`}
                    width={video.width}
                    height={video.height}
                    aria-label={experience.videoAlt}
                    className={`w-full bg-ink object-cover ${square ? "mx-auto aspect-square max-w-xl" : "aspect-video"}`}
                  >
                    <source src={mediaUrl(`${VIDEO_DIR}/${video.file}.mp4`)} type="video/mp4" />
                  </video>
                  <figcaption className="eyebrow mt-4 text-muted">{c.watchLabel}: {experience.title}</figcaption>
                </figure>
              </Reveal>
            </div>
          </section>
        );
      })}

      <section className="bg-ink text-paper">
        <div className="container-page py-20 md:py-28">
          <p className="eyebrow text-muted-inverse">{c.whyEyebrow}</p>
          <h2 className="section-heading mt-7">{c.whyPre}<span className="text-accent">{c.whyAccent}</span></h2>
          <div className="mt-12 grid gap-x-12 md:grid-cols-2">
            {c.reasons.map((reason, index) => (
              <article key={reason.title} className="border-t border-line-inverse py-8 md:py-10">
                <p className="eyebrow text-accent">{numLabel(lang, index)}</p>
                <h3 className="mt-6 text-2xl font-medium tracking-[-.03em] md:text-3xl">{reason.title}</h3>
                <p className="mt-5 max-w-xl leading-relaxed text-muted-inverse">{reason.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-20 md:py-28">
        <p className="eyebrow text-muted">{c.relatedEyebrow}</p>
        <h2 className="section-heading mt-7">{c.relatedPre}<span className="text-accent">{c.relatedAccent}</span></h2>
        <div className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {c.related.map((item) => (
            <Link key={item.href} href={localeHref(lang, item.href)} className="group flex min-h-[14rem] flex-col justify-between bg-paper p-7 transition-colors hover:bg-ink hover:text-paper">
              <h3 className="text-xl font-medium uppercase tracking-[-.03em]">{item.title}</h3>
              <div>
                <p className="mb-6 text-sm leading-relaxed text-muted group-hover:text-muted-inverse">{item.description}</p>
                <span aria-hidden="true" className="text-accent">{arrow}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <FaqSection items={c.faqs} lang={lang} dict={dict} eyebrow={c.faqEyebrow} heading={c.faqHeading} />

      <ContactCta lang={lang} dict={dict} />
    </div>
  );
}
