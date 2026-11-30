import Link from "@/components/ui/Link";
import Reveal from "@/components/ui/Reveal";
import { isRtl, localeHref, pick, type Locale } from "@/i18n/config";
import { regionList } from "@/lib/regions";
import { localizeRegion } from "@/lib/ar/regions.ar";

/**
 * "Where we deliver": links from a core service page down to the five region
 * pages, with each page's short label as the anchor. Deliverable 5 asks for
 * link equity to flow between the core 3D Visualization page and the regional
 * pages in both directions; the region pages already link up in their market
 * copy (SEO_MIGRATION.md point 38).
 *
 * `compact` is the same block as small buttons for the text column of an article, so the blog
 * pages that get search traffic link to the country pages from their content, not only from
 * the footer (30 Nov 2026: the UAE, Saudi and Pakistan pages were not in Google's index).
 */
export default function RegionLinks({ lang = "en", compact = false }: { lang?: Locale; compact?: boolean }) {
  const arrow = isRtl(lang) ? "←" : "→";
  const regions = regionList.map((region) => localizeRegion(region, lang));
  const heading = pick(lang, "/ Where we deliver 3D visualization", "/ أين نقدّم خدمات التصور ثلاثي الأبعاد");

  if (compact) {
    return (
      <section className="mt-12 border-t border-line pt-8" aria-labelledby="article-regions-heading">
        <h2 id="article-regions-heading" className="eyebrow mb-4 text-muted">{heading}</h2>
        <ul className="flex flex-wrap gap-2">
          {regions.map((region) => (
            <li key={region.path}>
              <Link href={localeHref(lang, region.path)} className="block rounded-full border border-line px-4 py-2 text-sm hover:border-accent hover:text-accent">
                {region.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    );
  }

  return (
    <section className="container-page py-16 md:py-28" aria-labelledby="region-links-heading">
      <Reveal>
        <h2 id="region-links-heading" className="eyebrow mb-10 text-muted">
          {heading}
        </h2>
      </Reveal>
      <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
        {regions.map((region, index) => (
          <li key={region.path}>
            <Reveal delay={(index % 3) * 0.05} className="h-full">
              <Link href={localeHref(lang, region.path)} className="group block h-full border-t border-line pt-5">
                <span className="block text-lg leading-snug transition-colors group-hover:text-accent">
                  {region.label} <span aria-hidden="true">{arrow}</span>
                </span>
                <span className="section-body mt-2 block text-sm">{region.city}</span>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
