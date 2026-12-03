import { mediaUrl } from "@/lib/media";
import Image from "next/image";
import Link from "@/components/ui/Link";
import Reveal from "@/components/ui/Reveal";
import AnimatedStatValue from "@/components/ui/AnimatedStatValue";
import ContactCta from "@/components/sections/ContactCta";
import { linkedText } from "@/components/ui/LinkedText";
import FaqSection from "@/components/sections/FaqSection";
import { jsonLdScript } from "@/lib/seo";
import { localizedStats, localizeProjects } from "@/lib/localized-site";
import { regions } from "@/lib/regions";
import { localizeRegion } from "@/lib/ar/regions.ar";
import { projects, siteConfig } from "@/lib/site-config";
import { siteUrl } from "@/lib/site-url";
import { arClass, localizedBreadcrumb } from "@/lib/page-helpers";
import { aboutContent } from "@/content/pages/about-us";
import { getDictionary } from "@/i18n/dictionaries";
import { isRtl, localeHref, localizeDigitsDeep, type Locale } from "@/i18n/config";
import { serviceImageAlt } from "@/lib/service-alt";
import { projectCoverAlt } from "@/lib/project-alt";
import RenderReveal from "@/components/about/RenderReveal";
import RoleShowcase from "@/components/about/RoleShowcase";
import TimelineRail from "@/components/about/TimelineRail";
import { Pic, aboutData, approachPic, serviceImage, teamPics } from "@/components/about/about-data";

// Pictures for the page (owner request, 1 Dec 2026: less wall of text). Project renders use each
// project's own cover and alt text.
const marketProject: Record<string, string> = { pakistan: "faisal-town-ii", uae: "aark-residences", saudiArabia: "nana-222", usa: "nomi-downtown", middleEast: "amerat-park" };
export default function AboutView({ lang = "en" }: { lang?: Locale }) {
  const c = localizeDigitsDeep(aboutContent[lang], lang);
  const dict = getDictionary(lang);
  const stats = localizedStats(lang);
  const rtl = isRtl(lang);
  // Eyebrow lines: the "/ " prefix is decoration, not part of the text read aloud.
  const label = (text: string) => <><span aria-hidden="true">/ </span>{text.replace(/^\/\s*/, "")}</>;
  // The home page's section head: eyebrow, two-line heading (the second line in accent), one paragraph.
  const header = ({ eyebrow, title, accent, body }: { eyebrow?: string; title: string; accent?: string; body?: string }) => (
    <div className="mx-auto max-w-4xl text-center">
      {eyebrow && <Reveal><p className="eyebrow text-muted mb-6">{label(eyebrow)}</p></Reveal>}
      <Reveal delay={0.05}>
        <h2 className="section-heading mx-auto">
          <span className="block text-balance">{title}</span>{" "}
          {accent && <span className="block text-balance text-accent">{accent}</span>}
        </h2>
      </Reveal>
      {body && <Reveal delay={0.1}><p className="section-body mx-auto mt-6 max-w-xl">{linkedText(body, lang)}</p></Reveal>}
    </div>
  );
  const markets = c.where.flatMap((row) => (regions[row.region] ? [{ ...row, page: localizeRegion(regions[row.region], lang) }] : []));
  const pageUrl = siteUrl(localeHref(lang, "/about-us"));
  const { services, expoYears, timelineYears } = aboutData(lang);
  const alt = (ar: string, en: string) => (rtl ? ar : en);
  // A project render with its own alt text, filling its frame.
  const shot = (slug: string, sizes: string) => {
    const found = projects.find((project) => project.slug === slug);
    if (!found) return null;
    const project = localizeProjects([found], lang)[0];
    return <Image src={project.cover} alt={projectCoverAlt(project, lang)} fill quality={85} sizes={sizes} className="object-cover" />;
  };

  return <div>
    <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript([
      localizedBreadcrumb(lang, [{ name: c.breadcrumbHome, path: "/" }, { name: c.breadcrumbName, path: "/about-us" }]),
      // AboutPage about the site-wide Organization (same @id), adding the founding facts the page states.
      // The site-wide Organization block itself is the SEO team's and stays untouched (src/lib/seo.ts).
      {
        "@context": "https://schema.org",
        "@type": "AboutPage",
        "@id": `${pageUrl}#about`,
        url: pageUrl,
        // Metadata keeps Western digits (ARABIC.md), so the raw copy, not the digit-localized `c`.
        name: aboutContent[lang].title,
        description: aboutContent[lang].description,
        inLanguage: lang,
        isPartOf: { "@id": `${siteConfig.url}/#website` },
        mainEntity: {
          "@type": "Organization",
          "@id": `${siteConfig.url}/#organization`,
          name: siteConfig.name,
          legalName: siteConfig.legalName,
          foundingDate: siteConfig.foundingDate,
          foundingLocation: { "@type": "Place", name: siteConfig.foundingLocation },
          founder: { "@type": "Person", name: "Naqi Ejaz", jobTitle: "Founder" },
        },
      },
    ])} />

    <section className="relative h-[100svh] min-h-[32rem] overflow-hidden bg-ink text-paper md:h-screen md:min-h-[38rem]">
      <video autoPlay muted loop playsInline preload="metadata" className="absolute inset-0 h-full w-full object-cover" aria-label={c.heroAriaLabel}>
        <source src={mediaUrl("/about/about-us-animation.mp4")} type="video/mp4" />
      </video>
      <div className={`absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-transparent${arClass(lang, "rtl:bg-gradient-to-l")}`} />
      <div className="container-page relative flex h-full items-end pb-14 pt-32 md:pb-16">
        <div className="w-full">
          <Reveal><p className="eyebrow mb-8 text-paper/65">{c.heroEyebrow}</p></Reveal>
          <Reveal delay={0.05}>
            <h1 className={`max-w-5xl break-words text-[clamp(3rem,13vw,8rem)] font-medium uppercase leading-[.82] tracking-[-.065em]${arClass(lang, "rtl:leading-[1.2]")}`}>{c.heroTitle}</h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-10 max-w-xl text-lg leading-snug text-paper/90 md:text-xl">{c.heroSubtitle}</p>
          </Reveal>
          <Reveal delay={0.15}><Link href={localeHref(lang, "/contact")} data-quote="about-hero" className="button-pill mt-10 text-paper">{dict.common.requestQuote}</Link></Reveal>
        </div>
      </div>
    </section>

    <section className="container-page py-12 md:py-16">
      <div className="grid items-center gap-8 md:grid-cols-[1.15fr_1fr] md:gap-14">
        <Reveal>
          <p aria-hidden="true" className="select-none bg-cover bg-center bg-clip-text text-[clamp(7rem,21vw,19rem)] font-bold leading-[.82] tracking-[-.06em] text-transparent rtl:leading-[1.15]" style={{ backgroundImage: "url(/projects/catalog/abuja/image-4.webp)" }}>{localizeDigitsDeep("2019", lang)}</p>
        </Reveal>
        <div>
          <Reveal delay={0.05}><p className="eyebrow text-muted">{c.aboutEyebrow}</p></Reveal>
          <Reveal delay={0.08}>
            <h2 className="section-heading mt-6">
              {/* The space keeps the two lines apart in the heading text ("And Visualization", not "AndVisualization"). */}
              <span className="block text-balance">{c.aboutHeading1}</span>{" "}
              <span className="block text-balance text-accent">{c.aboutHeading2}</span>
            </h2>
          </Reveal>
          <Reveal delay={0.12}><p className="section-body mt-6 max-w-lg">{linkedText(c.aboutBody, lang)}</p></Reveal>
        </div>
      </div>
    </section>

    <section className="container-page py-12 md:py-16">
      <div className="mx-auto grid max-w-6xl gap-10 border-y border-line py-12 text-center md:grid-cols-2 md:gap-16 md:py-14">
        {[[c.missionHeading, c.missionBody], [c.visionHeading, c.visionBody]].map(([heading, body], index) => (
          <Reveal key={heading} delay={index * 0.08}>
            <h2 className="section-heading">{heading}</h2>
            <p className="section-body mx-auto mt-5 max-w-md">{body}</p>
          </Reveal>
        ))}
      </div>
    </section>

    <section className="container-page grid gap-10 py-12 md:py-16 md:grid-cols-2 md:items-center">
      <Reveal><div className="max-w-xl"><p className="eyebrow text-muted mb-6">{label(c.founderEyebrow)}</p><h2 className={`text-[clamp(4rem,7vw,7rem)] font-medium uppercase leading-[.82] tracking-[-.06em]${arClass(lang, "rtl:leading-[1.2]")}`}>{c.founderFirst}{" "}<br /><span className="text-accent">{c.founderLast}</span></h2><blockquote className="mt-10 text-2xl leading-tight tracking-[-.03em] md:text-3xl">{c.founderQuote}</blockquote><p className="section-body mt-6 max-w-lg">{c.founderBio}</p><Link href={localeHref(lang, "/contact")} className="button-pill mt-10 text-ink">{c.founderCta}</Link></div></Reveal>
      <Reveal delay={0.08} className="motion-media relative h-[28rem] self-end sm:h-[34rem] md:h-[36rem]"><Image src="/about/naqi-ejaz-final.png" alt={c.founderAlt} fill sizes="(max-width: 768px) 100vw, 50vw" quality={90} className="object-contain object-bottom" /></Reveal>
    </section>

    <section className="container-page py-12 md:py-16">
      <div className="mx-auto grid max-w-7xl grid-cols-2 lg:grid-cols-6">
        {stats.map((stat, index) => (
          <Reveal key={stat.label} delay={index * 0.05} className="flex flex-col items-center justify-center border-b border-line px-4 py-5 text-center even:border-s lg:col-span-1 lg:border-b-0 lg:border-s-0 lg:border-e lg:px-5 lg:py-3 lg:last:border-e-0">
            <p className="text-[clamp(2.5rem,4.5vw,5rem)] leading-none tracking-[-.05em] text-accent"><AnimatedStatValue value={stat.value} locale={lang} /></p>
            <p className="eyebrow mt-5 flex min-h-10 max-w-32 items-start justify-center text-muted">{stat.label}</p>
          </Reveal>
        ))}
      </div>
    </section>

    {/* Team: pick a role, its picture and description open beside it */}
    <section className="container-page py-12 md:py-16">
      {header({ eyebrow: c.teamEyebrow, title: c.teamHeading1, accent: c.teamHeading2, body: c.teamBodyShort })}
      <div className="mt-10 md:mt-16">
        <RoleShowcase
          items={c.teamRows.map(([role, body], index) => ({
            key: String(index),
            role,
            body: linkedText(body, lang),
            image: <Pic src={teamPics[index].src} alt={alt(teamPics[index].ar, teamPics[index].en)} sizes="(max-width: 768px) 100vw, 50vw" className={`object-cover ${teamPics[index].fit ?? ""}`} />,
          }))}
        />
      </div>
      <div className="mt-10 flex justify-center"><Link href={localeHref(lang, "/about-us/studio")} className="button-pill text-ink">{c.exploreStudio}</Link></div>
    </section>

    <section className="container-page py-12 md:py-16">
      {header({ eyebrow: c.approachEyebrow, title: c.approachHeading1, accent: c.approachHeading2, body: c.approachBody })}
      <Reveal delay={0.1} className="mt-10 md:mt-16">
        <RenderReveal
          ariaLabel={c.approachHeading2}
          labels={c.approachSlider}
          model={<Pic src={approachPic.src} alt="" sizes="100vw" />}
          render={<Pic src={approachPic.src} alt={alt(approachPic.ar, approachPic.en)} sizes="100vw" />}
        />
      </Reveal>
    </section>

    {/* Where we work: one line per market, linking its region page (sheet D1: the studio's markets in the body copy). */}
    <section className="container-page py-12 md:py-16">
      {header({ eyebrow: c.whereEyebrow, title: c.whereHeading1, accent: c.whereHeading2, body: c.whereBody })}
      <div className="mt-10 border-t border-line md:mt-16">
        {markets.map((market, index) => (
          <Reveal key={market.region} delay={Math.min(index * 0.04, 0.16)}>
            <div className="motion-row grid gap-4 border-b border-line py-5 md:grid-cols-[16rem_1fr_auto] md:items-center md:gap-8">
              <div className="relative aspect-video overflow-hidden bg-ink/5">{shot(marketProject[market.region], "(max-width: 768px) 100vw, 16rem")}</div>
              <div>
                <h3 className="eyebrow">{market.label}</h3>
                <p className="section-body mt-2 max-w-2xl">{linkedText(market.body, lang)}</p>
              </div>
              <Link href={localeHref(lang, market.page.path)} className="button-pill text-ink">{market.page.h1}</Link>
            </div>
          </Reveal>
        ))}
      </div>
    </section>

    {/* Awards as a ledger, expos as year rows of chips */}
    <section className="container-page py-12 md:py-16">
      {header({ title: c.recognitionHeading1, accent: c.recognitionHeading2 })}
      <Reveal delay={0.05}><p className="eyebrow mb-5 mt-10 md:mt-16 text-muted">{label(c.awardsHeading)}</p></Reveal>
      <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
        {c.awards.map((award, index) => (
          <Reveal key={award} delay={index * 0.05} className="border-t-2 border-t-accent bg-paper p-5 md:p-6">
            <p className="text-base leading-snug">{award}</p>
          </Reveal>
        ))}
      </div>
      <Reveal delay={0.05}><p className="eyebrow mb-5 mt-10 text-muted">{label(c.participationsHeading)}</p></Reveal>
      <div className="border-b border-line">
        {expoYears.map((group, index) => (
          <Reveal key={group.year} delay={Math.min(index * 0.05, 0.15)}>
            <div className="grid gap-4 border-t border-line py-6 md:grid-cols-[9rem_1fr] md:gap-8">
              <p className="text-4xl leading-none tracking-[-.04em] text-accent">{group.year}</p>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => <li key={item} className="rounded-full border border-line px-4 py-2 text-sm leading-snug">{item}</li>)}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>

    {/* Timeline on a centre rail */}
    <section className="container-page py-12 md:py-16">
      <div className="mx-auto max-w-4xl text-center">
        <Reveal><p className="eyebrow mb-6 text-muted">{label(c.timelineEyebrow)}</p></Reveal>
        <Reveal delay={0.05}>
          <h2 className="section-heading">
            <span className="block text-balance">{c.timelineHeading1}</span>{" "}
            <span className="block text-balance text-accent">{c.timelineHeading2}</span>
          </h2>
        </Reveal>
      </div>
      <TimelineRail groups={timelineYears} />
    </section>

    {/* Testimonials */}
    <section>
      <div className="container-page py-12 md:py-16">
        {header({ eyebrow: c.testimonialsEyebrow, title: c.testimonialsHeading })}
        <div className="mt-10 md:mt-16 grid gap-x-12 gap-y-10 md:grid-cols-2">
          {c.testimonials.map(([quote, person], index) => (
            <Reveal key={person} delay={index * 0.05}>
              <blockquote>
                <span aria-hidden="true" className="block text-6xl leading-none text-accent">{c.openQuote}</span>
                <p className="-mt-1 text-xl leading-tight tracking-[-.02em] md:text-2xl">{quote}</p>
                <footer className="eyebrow mt-6 text-muted">{person}</footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    {/* Services: panels that open on hover */}
    <section className="container-page py-12 md:py-16">
      {header({ eyebrow: c.whatWeDoEyebrow, title: c.whatWeDoHeading1, accent: c.whatWeDoHeading2 })}
      <div className="mt-10 md:mt-16 flex flex-col gap-2 md:h-[30rem] md:flex-row">
        {services.map((service) => (
          <Link key={service.href} href={localeHref(lang, service.href)} className="group relative block min-h-[15rem] overflow-hidden bg-ink text-paper transition-[flex-grow] duration-700 md:min-h-0 md:flex-1 md:hover:flex-[2.6] md:focus-visible:flex-[2.6]">
            <Image src={serviceImage[service.href]} alt={serviceImageAlt(service.href.split("/").pop() ?? "", service.name, lang)} fill quality={90} sizes="(max-width: 768px) 100vw, 40vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/5" />
            <div className="absolute inset-x-0 bottom-0 p-5">
              <h3 className="text-xl leading-tight">{service.name}</h3>
              <p className="mt-2 max-w-xs text-sm leading-snug text-paper/80 md:max-h-0 md:overflow-hidden md:opacity-0 md:transition-all md:duration-500 md:group-hover:max-h-24 md:group-hover:opacity-100 md:group-focus-visible:max-h-24 md:group-focus-visible:opacity-100">{service.body}</p>
            </div>
          </Link>
        ))}
      </div>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Link href={localeHref(lang, "/services")} className="button-pill text-ink">{c.allServices}</Link>
        <Link href={localeHref(lang, "/projects")} className="button-pill text-ink">{c.seeProjects}</Link>
      </div>
    </section>

    {/* The shared FAQ and closing block, held to the same spacing as the sections above */}
    <div className="[&>section]:py-12! md:[&>section]:py-16! [&_h2.mb-12]:mb-10! md:[&_h2.mb-12]:mb-16!">
      <FaqSection items={c.faqs} lang={lang} dict={dict} eyebrow={c.faqEyebrow} heading={c.faqHeading} />
      <ContactCta lang={lang} dict={dict} content={c.cta} />
    </div>
  </div>;
}
