import type { ReactNode } from "react";
import Image from "next/image";
import Link from "@/components/ui/Link";
import Reveal from "@/components/ui/Reveal";
import { isRtl, localeHref, localizeDigits, type Locale } from "@/i18n/config";
import type { Segment } from "@/content/pages/architectural-design";
import { projects } from "@/lib/site-config";
import { localizeProjects } from "@/lib/localized-site";
import { projectCoverAlt } from "@/lib/project-alt";

/**
 * Pieces of /services/architectural-design/ that the shared ServiceDetailView
 * does not carry (content plan v3, 1 Dec 2026). Copy lives in
 * src/content/pages/architectural-design.ts; the view mounts these only for
 * that one service.
 */

/**
 * One vertical rhythm for every section of this page: the same space above and below a section,
 * and the same gap (2.5rem) between a section's heading and what follows it.
 */
export const sectionPad = "py-12 md:py-20";
export const sectionPadTop = "pt-12 md:pt-20";
export const sectionPadBottom = "pb-12 md:pb-20";

const linkClass = "underline decoration-accent/50 underline-offset-4 transition-colors hover:text-accent";

/** Eyebrow, then an H2 in two lines (the second in the accent colour), as on the closing call to action. */
export function SectionHeading({
  id,
  eyebrow,
  heading,
  children,
  className = "mb-10",
}: {
  id?: string;
  eyebrow: string;
  heading: readonly [string, string];
  /** A lead paragraph under the heading. */
  children?: ReactNode;
  /** Space under the block; the default is the page's heading-to-content gap. */
  className?: string;
}) {
  return (
    <div className={`max-w-3xl ${className}`}>
      <Reveal><p className="eyebrow text-muted">/ {eyebrow}</p></Reveal>
      <Reveal delay={0.05}>
        <h2 id={id} className="section-heading mt-6">
          <span className="block text-balance">{heading[0]}</span>
          <span className="block text-balance text-accent">{heading[1]}</span>
        </h2>
      </Reveal>
      {children ? <Reveal delay={0.1}><div className="section-body mt-6 max-w-xl">{children}</div></Reveal> : null}
    </div>
  );
}

/** Plain text and inline links. Digits follow the page language. */
export function Segments({ lang, parts }: { lang: Locale; parts: Segment[] }) {
  return (
    <>
      {parts.map((part, index) =>
        typeof part === "string" ? (
          <span key={index}>{localizeDigits(part, lang)}</span>
        ) : (
          <Link key={index} href={localeHref(lang, part.href)} className={linkClass}>{localizeDigits(part.text, lang)}</Link>
        ),
      )}
    </>
  );
}

/** Splits an answer around the first occurrence of each link phrase. */
export function LinkedAnswer({ lang, text, links }: { lang: Locale; text: string; links: { text: string; href: string }[] }) {
  let parts: Segment[] = [text];
  for (const link of links) {
    parts = parts.flatMap((part): Segment[] => {
      if (typeof part !== "string") return [part];
      // The Arabic answers arrive with Arabic digits, so the phrase is looked for in both forms.
      const phrase = part.includes(link.text) ? link.text : localizeDigits(link.text, lang);
      const at = part.indexOf(phrase);
      if (at < 0) return [part];
      return [part.slice(0, at), { text: phrase, href: link.href }, part.slice(at + phrase.length)];
    });
  }
  return <Segments lang={lang} parts={parts} />;
}

/** "Design and 3D together": the order of work as a quiet strip, with links to the 3D services. */
export function OneStudio({
  lang,
  eyebrow,
  heading,
  body,
  steps,
}: {
  lang: Locale;
  eyebrow: string;
  heading: readonly [string, string];
  body: Segment[];
  steps: { label: string; href?: string }[];
}) {
  const arrow = isRtl(lang) ? "←" : "→";
  return (
    <section className={`container-page ${sectionPad}`} aria-labelledby="one-studio-heading">
      <div className="grid gap-8 md:grid-cols-2 md:items-end md:gap-16">
        <SectionHeading id="one-studio-heading" eyebrow={eyebrow} heading={heading} className="" />
        <Reveal delay={0.1}><p className="section-body max-w-md"><Segments lang={lang} parts={body} /></p></Reveal>
      </div>
      <ol className="mt-14 grid gap-y-6 md:mt-20 md:grid-cols-5">
        {steps.map((step, index) => (
          <li key={step.label}>
            <Reveal delay={index * 0.06} className="relative border-t border-line pt-5 md:pe-6">
              <span aria-hidden="true" className="absolute -top-[4px] start-0 h-[7px] w-[7px] rounded-full bg-accent" />
              {step.href ? (
                <Link href={localeHref(lang, step.href)} className="group flex items-start gap-2 leading-snug transition-colors hover:text-accent">
                  <span>{step.label}</span>
                  <span aria-hidden="true" className="text-accent">{arrow}</span>
                </Link>
              ) : (
                <p className="leading-snug">{step.label}</p>
              )}
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}

/** "Who we design for" (or "Who it is for"): one ruled row per sector or client. */
export function Sectors({ lang, eyebrow, heading, items }: { lang: Locale; eyebrow: string; heading: readonly [string, string]; items: [string, string][] }) {
  return (
    <section className={`container-page ${sectionPad}`} aria-labelledby="sectors-heading">
      <SectionHeading id="sectors-heading" eyebrow={eyebrow} heading={heading} />
      <div className="border-b border-line">
        {items.map(([title, text], index) => (
          <Reveal key={title} delay={index * 0.05}>
            <div className="grid gap-2 border-t border-line py-7 md:grid-cols-[1fr_2fr] md:gap-10">
              <h3 className="text-2xl leading-tight tracking-[-.02em]">{localizeDigits(title, lang)}</h3>
              <p className="section-body max-w-xl">{localizeDigits(text, lang)}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/** The other design projects as image cards, same card as the three-project strip, captioned with the work done on each. */
export function MoreProjects({ lang, groups }: { lang: Locale; groups: { label: string; slugs: string[] }[] }) {
  const cards = groups.flatMap((group) =>
    group.slugs
      .map((slug) => projects.find((project) => project.slug === slug))
      .filter((project) => project !== undefined)
      .map((project) => ({ project: localizeProjects([project], lang)[0], role: group.label })),
  );
  return (
    <div className="mt-8 grid gap-8 sm:grid-cols-2 md:grid-cols-3">
      {cards.map(({ project, role }, index) => (
        <Reveal key={project.slug} delay={(index % 3) * 0.06}>
          <Link href={localeHref(lang, `/projects/${project.slug}`)} className="group block">
            <div className="relative aspect-video overflow-hidden bg-ink/5">
              <Image src={project.cover} alt={projectCoverAlt(project, lang)} fill quality={85} sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.025]" />
            </div>
            <div className="mt-4">
              <h3 className="text-base">{project.title}</h3>
              <p className="eyebrow mt-1 text-muted">{role}</p>
            </div>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}
