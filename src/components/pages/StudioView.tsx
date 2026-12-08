import Image from "next/image";
import type { ReactNode } from "react";
import Link from "@/components/ui/Link";
import Reveal from "@/components/ui/Reveal";
import ContactCta from "@/components/sections/ContactCta";
import RoleShowcase from "@/components/about/RoleShowcase";
import FilmFrame from "@/components/studio/FilmFrame";
import { Pic } from "@/components/about/about-data";
import { getInstagramPosts } from "@/lib/instagram";
import { jsonLdScript } from "@/lib/seo";
import { mediaUrl } from "@/lib/media";
import { siteConfig } from "@/lib/site-config";
import { siteUrl } from "@/lib/site-url";
import { arClass, localizedBreadcrumb } from "@/lib/page-helpers";
import { studioContent } from "@/content/pages/studio";
import { studioExtras, studioFilmPoster, studioLetteringPic, studioRolePics } from "@/content/pages/studio-extras";
import { getDictionary } from "@/i18n/dictionaries";
import { localeHref, localizeDigitsDeep, type Locale } from "@/i18n/config";

// Shared body of /about-us/studio and /about-us/studio (Arabic: /ar/about-us/studio). Built from the same pieces as the
// About Us page: its hero, centred section heads, the image-filled lettering, the figures row, the team picker with a
// picture, and hairline ledger cards. Square-cornered pictures, as on About.

export default async function StudioView({ lang = "en" }: { lang?: Locale }) {
  const raw = studioContent[lang];
  const c = localizeDigitsDeep(raw, lang);
  const extra = studioExtras[lang];
  const dict = getDictionary(lang);
  const posts = await getInstagramPosts(6);
  const pageUrl = siteUrl(localeHref(lang, "/about-us/studio"));
  const alt = (src: string) => c.gallery.find((photo) => photo.src === src)?.alt ?? "";
  const formatDay = (iso: string) =>
    new Intl.DateTimeFormat(lang === "ar" ? "ar-u-nu-arab-ca-gregory" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(iso));
  // First line of a post's caption, without hashtags and mentions, as a short title.
  const captionTitle = (caption: string) => {
    const line = caption.split("\n").map((part) => part.replace(/[#@]\S+/g, "").replace(/\s+/g, " ").trim()).find(Boolean) ?? "";
    return line.length > 90 ? `${line.slice(0, 87).trimEnd()}...` : line;
  };
  type Moment = { key: string; src: string; alt: string; title: string; tag?: string; iso?: string; when?: string };
  const moments: Moment[] =
    posts.length >= 6
      ? posts.slice(0, 6).map((post) => {
          const title = captionTitle(post.caption) || extra.momentTitle;
          const iso = post.postedAt ? post.postedAt.slice(0, 10) : undefined;
          return { key: post.id, src: post.image, alt: title, title, iso, when: iso ? formatDay(iso) : undefined };
        })
      : extra.shots.map((shot) => ({ key: shot.src, src: shot.src, alt: alt(shot.src), title: shot.title, tag: shot.tag, iso: shot.iso, when: shot.when }));
  // Section heads carry no running numbers ("/ 01 — CEO message" reads "/ CEO message").
  const eyebrow = (text: string) => text.replace(/[0-9٠-٩]+\s*—\s*/, "");
  // The About page's section head: eyebrow, two-line heading (the second line in accent), one paragraph, centred.
  const head = ({ over, title, accent, body }: { over: string; title: string; accent: ReactNode; body?: string }) => (
    <div className="mx-auto max-w-4xl text-center">
      <Reveal><p className="eyebrow mb-6 text-muted">{eyebrow(over)}</p></Reveal>
      <Reveal delay={0.05}>
        <h2 className="section-heading mx-auto">
          <span className="block text-balance">{title.trim()}</span>{" "}
          <span className="block text-balance text-accent">{accent}</span>
        </h2>
      </Reveal>
      {body && <Reveal delay={0.1}><p className="section-body mx-auto mt-6 max-w-xl">{body}</p></Reveal>}
    </div>
  );

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript([
          localizedBreadcrumb(lang, [
            { name: c.home, path: "/" },
            { name: c.aboutName, path: "/about-us" },
            { name: c.studioName, path: "/about-us/studio" },
          ]),
          // Same pattern as /about-us: an AboutPage about the site-wide Organization (same @id), with the
          // founding facts this page states in its intro. The Organization block itself stays in src/lib/seo.ts.
          {
            "@context": "https://schema.org",
            "@type": "AboutPage",
            "@id": `${pageUrl}#about`,
            url: pageUrl,
            name: studioContent[lang].title,
            inLanguage: lang,
            isPartOf: { "@id": `${siteConfig.url}/#website` },
            mainEntity: {
              "@type": "Organization",
              "@id": `${siteConfig.url}/#organization`,
              name: siteConfig.name,
              foundingDate: siteConfig.foundingDate,
              foundingLocation: { "@type": "Place", name: siteConfig.foundingLocation },
              founder: { "@type": "Person", name: "Naqi Ejaz", jobTitle: "Founder" },
            },
          },
        ])}
      />

      {/* Hero: the same as /about-us. Full-screen film, side gradient, big uppercase title at the left. */}
      <header className="relative h-[100svh] min-h-[32rem] overflow-hidden bg-ink text-paper md:h-screen md:min-h-[38rem]">
        <video autoPlay muted loop playsInline preload="metadata" poster="/about/studio/studio-hero-poster.jpg" aria-label={c.heroVideoLabel} className="absolute inset-0 h-full w-full object-cover">
          {/* Team drone film from the old site's careers page. Both cuts come from the original 4K film: Full HD
              (8.6 MB) for larger screens, 720p (4.6 MB) for phones; the browser takes the first <source> whose media
              query matches. Videos live on the media host, never in public/ (SEO_MIGRATION.md point 51). */}
          <source src={mediaUrl("/about/studio/studio-hero-1080.mp4")} type="video/mp4" media="(min-width: 768px)" />
          <source src={mediaUrl("/about/studio/studio-hero.mp4")} type="video/mp4" />
        </video>
        <div className={`absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-transparent${arClass(lang, "rtl:bg-gradient-to-l")}`} />
        <div className="container-page relative flex h-full items-end pb-14 pt-32 md:pb-16">
          <div className="w-full">
            <Reveal>
              <p className="eyebrow mb-8 text-paper/65">
                <Link href={localeHref(lang, "/about-us")} className="hover:text-accent">{c.eyebrowAbout}</Link>{c.eyebrowStudio}
                <span className="mt-3 block">{c.heroTag}</span>
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className={`max-w-5xl break-words text-[clamp(3rem,13vw,8rem)] font-medium uppercase leading-[.82] tracking-[-.065em]${arClass(lang, "rtl:leading-[1.2]")}`}>{c.heroTitle}</h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-10 max-w-xl text-lg leading-snug text-paper/90 md:text-xl">{c.heroBody}</p>
            </Reveal>
            <Reveal delay={0.15}><Link href="#ceo-message" className="button-pill mt-10 text-paper">{c.heroCta}</Link></Reveal>
          </div>
        </div>
      </header>

      {/* The studio: centred head, then the image-filled lettering beside the facts in words. */}
      <section className="container-page py-12 md:py-16" aria-labelledby="studio-intro-heading">
        <div className="mx-auto max-w-6xl text-center">
          <Reveal><p className="eyebrow mb-6 text-muted">{c.introEyebrow}</p></Reveal>
          <Reveal delay={0.05}>
            <h2 id="studio-intro-heading" className="section-heading">
              <span className="block text-balance">{c.introHeading1.trim()}</span>{" "}
              <span className="block text-balance text-accent">{c.introHeading2}</span>
            </h2>
          </Reveal>
        </div>
        <div className="mt-10 grid items-center gap-8 md:mt-16 md:grid-cols-[1.15fr_1fr] md:gap-14">
          <Reveal>
            <p aria-hidden="true" className={`select-none bg-cover bg-center bg-clip-text text-transparent ${lang === "ar" ? "text-[clamp(6rem,19vw,16rem)] font-bold leading-[1.1]" : "text-[clamp(7rem,16vw,15rem)] font-bold leading-[.9] tracking-[-.06em]"}`} style={{ backgroundImage: `url(${studioLetteringPic})` }}>{lang === "ar" ? "معمار" : "Mimar"}</p>
          </Reveal>
          <div>
            <Reveal delay={0.05}><p className="section-body max-w-lg">{c.introBody1}</p></Reveal>
            <Reveal delay={0.08}><p className="section-body mt-4 max-w-lg">{c.introBody2}</p></Reveal>
            <Reveal delay={0.12}>
              <div className="mt-8 flex flex-wrap gap-3">
                {/* Raw copy, not `c`: digit localization would turn "/3d-…" into Arabic digits in the URL. */}
                {raw.introLinks.map((link) => (
                  <Link key={link.href} href={localeHref(lang, link.href)} className="button-pill text-ink">{link.label}</Link>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* The facts, set like the figures on /about-us: large accent values with a small label. */}
      <section className="container-page py-12 md:py-16">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 lg:flex lg:justify-center">
          {c.introFacts.map((fact, index) => (
            <Reveal key={fact.label} delay={index * 0.05} className="flex flex-col items-center justify-center border-b border-line px-4 py-5 text-center even:border-s lg:flex-none lg:justify-start lg:border-b-0 lg:border-s-0 lg:border-e lg:px-4 lg:py-3 xl:px-10 lg:last:border-e-0">
              <dd className="text-[clamp(1.5rem,2.6vw,2.75rem)] leading-tight tracking-[-.04em] text-accent">{fact.value}</dd>
              <dt className="eyebrow mt-4 text-muted">{fact.label}</dt>
              <dd className="mt-2 max-w-[15rem] text-sm leading-snug text-muted">{fact.detail}</dd>
            </Reveal>
          ))}
        </dl>
      </section>

      {/* CEO message: text one side, the film the other, like the founder block on /about-us. */}
      <section id="ceo-message" className="container-page grid scroll-mt-14 gap-10 py-12 md:grid-cols-2 md:items-center md:gap-14 md:py-16">
        <Reveal>
          <p className="eyebrow mb-6 text-muted">{eyebrow(c.ceoEyebrow)}</p>
          <h2 className="section-heading">
            <span className="block text-balance">{c.ceoHeading1.trim()}</span>{" "}
            <span className="block text-balance text-accent">{c.ceoHeading2}</span>
          </h2>
          <blockquote className="mt-8 border-s-2 border-accent ps-6 text-xl leading-snug tracking-[-.02em] md:text-2xl">
            <p>{c.ceoQuote1}</p>
            <p className="mt-5">{c.ceoQuote2}</p>
          </blockquote>
          <p className="eyebrow mt-6 ps-6 text-muted">{c.ceoName}</p>
        </Reveal>
        <Reveal delay={0.08}>
          <FilmFrame
            corners=""
            videoId="yAIKHczr05o"
            title={raw.videoTitle}
            caption={c.videoCaption}
            playLabel={extra.playFilm}
            poster={<Pic src={studioFilmPoster} alt={alt(studioFilmPoster)} sizes="(max-width: 768px) 100vw, 50vw" />}
          />
        </Reveal>
      </section>

      {/* Team: pick a team, its picture and description open beside it (the same list as /about-us). */}
      <section className="container-page py-12 md:py-16">
        {head({ over: c.peopleEyebrow, title: c.peopleHeading1, accent: c.peopleHeading2, body: c.peopleBody })}
        <div className="mt-10 md:mt-16">
          <RoleShowcase
            items={c.disciplines.map((item, index) => ({
              key: item.number,
              role: item.title,
              body: item.detail,
              image: <Pic src={studioRolePics[index]} alt={alt(studioRolePics[index])} sizes="(max-width: 768px) 100vw, 55vw" />,
            }))}
          />
        </div>
      </section>

      {/* Life at Mimar: hairline ledger cards, each with a label, a short title and the day it happened. When the live feed is connected these
          are the studio's latest posts (new ones appear by themselves, newest first); until then, the picked set.
          Nothing on the page says where they come from. */}
      <section className="container-page py-12 md:py-16">
        {head({ over: c.cultureEyebrow, title: c.cultureHeading1, accent: c.cultureHeading2, body: c.cultureBody1 })}
        <Reveal delay={0.12}><p className="section-body mx-auto mt-4 max-w-xl text-center">{c.cultureBody2}</p></Reveal>
        <ul className="mt-10 grid grid-cols-2 gap-px border border-line bg-line md:mt-16 lg:grid-cols-3">
          {moments.map((moment, index) => (
            <li key={moment.key} className="bg-paper">
              <Reveal delay={Math.min((index % 3) * 0.05, 0.1)}>
                <div className="motion-media relative aspect-[4/3] bg-ink/5">
                  <Image src={moment.src} alt={moment.alt} fill quality={90} sizes="(max-width: 1024px) 50vw, 34vw" className="object-cover" />
                </div>
                <div className="border-t-2 border-t-accent p-4 md:p-5">
                  {moment.tag && <p className="eyebrow text-muted">{moment.tag}</p>}
                  <p className={`${moment.tag ? "mt-2 " : ""}text-base leading-snug md:text-lg`}>{moment.title}</p>
                  {moment.when && <p className="eyebrow mt-3 text-accent"><time dateTime={moment.iso}>{moment.when}</time></p>}
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <div className="[&>section]:py-12! md:[&>section]:py-16!">
        <ContactCta lang={lang} dict={dict} />
      </div>
    </div>
  );
}
